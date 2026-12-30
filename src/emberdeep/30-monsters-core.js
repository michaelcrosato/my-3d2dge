/* =============================================================================
 * MONSTERS: the runtime, the shared AI, elite affixes, packs, and the stress test's crowd
 * An ARCHETYPE is def('archetypes', id, {
 *   name, tags, minDepth, weight, el (natural element), hp, dmg, speed, r, xp, head, mass, armor, res: { fire: .5 },
 *   body: 'humanoid' | 'blob' | 'wisp' | (m) => custom body { update(dt, m), draw(g, ox, oy, view), kind, bare(m, still) } (its pose what it asks foeWears for: 30-foe-acts.js, 2),
 *   rig: Humanoid options, blob: Blob options, palettes: [colors, ...] (one is picked and hue-shifted per depth),
 *   ai: an id in REG.ai ('melee', 'pouncer', 'orb', ...) or (m, dt) => {},
 *   attacks: [{ move: 'claw', over: { ... }, dmg: 1, wind: 2 (x the move's wind), kind: 'melee' }]  (melee AI),
 *   shot: { every, speed, dmg, look, spread, n } (ranged AIs), onSpawn(m), update(m, dt), onDie(m, hit), draw(m, r)
 * })
 * A MONSTER is a unit (see 10-combat.js) plus { arch, kind, level, elite: 0 | 1 champion | 2 rare | 3 boss, affixes,
 * pal, rig | blob | body, build: the kind of its body ('rig', 'blob', 'crawler', 'worm', 'eye', 'wisp'), ai: {}, atk, cool, spawnT, name,
 * act: what has hold of its body (30-foe-acts.js) }.
 * A MIND is def('ai', id, { update(m, dt), stops(m, a): whatever it keeps of what it was about, cleared as an act takes it (a: foeStops) }), or the update itself with a stops of its own.
 * An ELITE AFFIX is def('affixes', id, { name, color, minDepth, apply(m), update(m, dt), onHit(m, tgt, hit), onDie(m), draw(m, r) }).
 * Names are lines (30-monsters-core.lines.json; DESIGN.md, Words): a kind's monster.<id>.name, an affix's affix.<id>.name,
 * and the patterns that join them (a champion's, a rare's, a deep pack's).
 * ============================================================================= */
const MOVE_FIX = {   // monster takes on E.MOVES (from the stress test), so each reads at game size
  claw: { plane: 'side', a0: 1.5, a1: -1.2, reach: 7, crouch: .5, lean: .45, hold: .45 },
  slash: { a0: 2.1, z0: 1, twist: 1.8, crouch: .4 },
  hook: { a1: -1, reach: 6.6, lunge: .8, lean: .1, twist: 2.4, hold: .12 },
  haymaker: { hold: .55 },
  bash: { reach: 6, hop: 1.8, lean: .6, crouch: .5 },
  overhead: { a0: 2.4 - TAU, a1: -1.25 - TAU, twist: 0 }
};
/** a monster attack spec: the move with the monster's fixes, a slower telegraphed wind-up and a longer recovery. The
 *  wind-up never drops under .36 s (.42 s for heavy bodies, mass 2+): long enough to see the red arc grow and roll */
function foeSpec(a, arch) {
  const sp = new E.Attack(a.move, Object.assign({}, MOVE_FIX[a.move] || {}, a.over || {})).spec;
  return Object.assign(sp, { wind: TUNE.windUp * Math.max(arch && (arch.mass || 1) >= 2 ? .42 : .36, sp.wind * (a.wind || 2.2)), recover: sp.recover + (a.recover === undefined ? .14 : a.recover) });
}
const strikePt = (rig, spec) => rig.o.weapon && spec.blade !== 0 && spec.hand !== 'L' ? rig.tip() : rig.hand(spec.hand === 'L' ? 'L' : 'R');
/** measure each attack once on a spare rig: how far its strike reaches and where the monster should stand for it. Its first
 *  spawn does it, or measureNext before that. The rig has a seed of its own, so it takes none of the game's random numbers
 *  and it is all the same when a kind is measured */
function measureAttacks(arch) {
  if (arch._measured || !arch.attacks) return; arch._measured = true;
  const size = (arch.rig && arch.rig.size) || 1;
  for (const a of arch.attacks) {
    a.spec = foeSpec(a, arch);
    if (arch.body !== 'humanoid' && arch.body !== undefined) { a.reach = a.reach || 14; a.stand = a.stand || 12; continue; }
    const rig = new E.Humanoid(Object.assign({ seed: 1 }, arch.rig)); let far = 0, head = 0;
    for (let u = 0; u <= 1; u += .1) { rig.update(1, { x: 0, y: 0, stance: arch.stance, attack: { spec: a.spec, phase: 'active', u } }); far = Math.max(far, strikePt(rig, a.spec)[0]); head = Math.max(head, rig.head()[0]); }
    a.reach = far; a.stand = Math.max(far + 4.5 - 1.5, head + 8.5 * size);
  }
}

/** one more kind measured, thirty a second once the game (its title or play) has run for one, until all have been: so none is left
 *  for its first spawn in the middle of a fight, and the game's start waits for none */
let TO_MEASURE = null, MEASURE_AT = 1;
function measureNext() {
  if (game.time < MEASURE_AT) return; if (!TO_MEASURE) TO_MEASURE = Object.values(REG.archetypes);
  MEASURE_AT = TO_MEASURE.length ? game.time + 1 / 30 : Infinity;
  for (let a; (a = TO_MEASURE.pop());) if (a.attacks && !a._measured) { measureAttacks(a); return; }
}
BUS.on('step', measureNext, 'global');

/* ---------- making monsters ---------- */
/** a rare's name (monsters.elite.name, '{name} {epithet}': Gorak the Hollow): a made-up name of two syllables (a, b),
 *  kept as written in every language, and an epithet (c: its lines) */
const ELITE_NAMES = { a: ['Gor', 'Vel', 'Mor', 'Kra', 'Ash', 'Bal', 'Dra', 'Esk', 'Fen', 'Grim', 'Hul', 'Ith', 'Kel', 'Lor', 'Nak', 'Ov', 'Rath', 'Sul', 'Thar', 'Ul', 'Vor', 'Zer'], b: ['ak', 'eth', 'grim', 'moth', 'rak', 'vel', 'zul', 'dor', 'gash', 'mir', 'nok', 'rus', 'thul', 'ven', 'xis'],   // (not words: the syllables of a made-up name, kept as written)
  c: Array.from({ length: 14 }, (_, i) => i + 1).map(n => 'monsters.elite.epithet_' + n) };
function eliteName(R) { const name = R.pick(ELITE_NAMES.a) + R.pick(ELITE_NAMES.b); return TX('monsters.elite.name', { name, epithet: TX(R.pick(ELITE_NAMES.c)) }); }
/** the palette for a monster: one of the archetype's, hue-shifted for deep levels and tinted by element */
function foePalette(arch, R, depth, el) {
  const base = arch.palettes ? R.pick(arch.palettes) : {};
  const L0 = ED.L, deg = L0 && L0.hue ? L0.hue * .6 : 0;
  let pal = shiftPal(base, deg);
  if (el && el !== 'phys' && arch.elTint !== false) { const e = EL(el); for (const k of arch.elKeys || ['cloth', 'cape', 'base', 'eye']) if (pal[k]) pal[k] = E.mix(pal[k], e.color, .45); pal.eyeGlow = e.light; }
  return pal;
}
function spawnMonster(id, x, y, o = {}) {
  const arch = REG.archetypes[id]; if (!arch) { E.warn('ed:arch:' + id, 'EMBERDEEP: no archetype "' + id + '"'); return null; }
  measureAttacks(arch);
  const depth = o.level || ED.depth || 1, R = o.rng || rnd, elite = o.elite || 0, el = o.el || arch.el || 'phys';
  const eK = (b, k) => 1 + (b - 1) * k;   // (Tuning scales an elite's extra life and damage)
  const hpK = SCALE.foeHp(depth) * DIFF.foeHp * eK([1, 2.6, 4.2, 1][elite], TUNE.eliteHp) * (o.hpMul || 1) * partyK(TUNE.coopLife), dmgK = SCALE.foeDmg(depth) * eK([1, 1.25, 1.45, 1][elite], TUNE.eliteDmg) * (o.dmgMul || 1);
  const m = {
    team: 'foe', arch, kind: id, name: arch.name, x, y, z: 0, vx: 0, vy: 0, vz: 0, r: arch.r || 5, alive: true, spawnT: o.instant ? 0 : .6, facing: R() * TAU,
    st: {}, res: Object.assign({}, arch.res || {}), armor: (arch.armor || 0) * (1 + depth * TUNE.foeArmorGrowth), head: arch.head || 28, mass: arch.mass || 1,
    level: depth, el, elite, affixes: [], dmg: arch.dmg * dmgK, speed: (arch.speed || 30) * (1 + Math.min(TUNE.foeSpeedCap, depth * TUNE.foeSpeedGrowth)) * (.9 + R() * .2),   // (DIFF.foeSpeed runs its whole clock: updateFoes)
    xp: (arch.xp || 10) * SCALE.foeXp(depth) * [1, 3, 6, 25][elite], ai: {}, atk: null, cool: R() * 1.5, next: 0, flash: 0, ph: R() * TAU, tok: false, kbT: 0, stunT: 0, owed: 0, rest: (ED.foes.length + 1) & 7, act: null,   // (rest: a step of its own each, so that no step has to pose them all: animFoe)
    canFly: !!arch.flies, scale: o.scale || (elite === 2 ? 1.12 : 1)
  };
  m.maxHp = m.hp = Math.round(arch.hp * hpK);
  if (el !== 'phys') m.res[el] = Math.max(m.res[el] || 0, .4);
  m.pal = o.pal || foePalette(arch, R, depth, el);
  makeBody(m, o);
  m.react = foeReact; m.onDie = foeDie;
  if (!elite && o.affixes) for (const id2 of o.affixes) addAffix(m, id2);   // deep packs: normal monsters that share an affix
  if (elite) {
    m.name = o.name || (elite === 2 ? eliteName(R) : arch.name);
    const pool = Object.values(REG.affixes).filter(a => (a.minDepth || 1) <= depth && (!a.ok || a.ok(arch)));
    const ids = o.affixes || (elite === 3 ? [] : R.shuffle(pool.slice()).slice(0, elite === 2 ? Math.max(0, Math.min(3, 1 + Math.floor(depth / 6)) + TUNE.eliteAffixes) : 1).map(a => a.id));   // bosses bring their own tricks
    for (const id2 of ids) addAffix(m, id2);
    if (elite === 1) m.name = REG.affixes[m.affixes[0]] ? TX('monsters.champion.name', { affix: REG.affixes[m.affixes[0]].name, monster: arch.name }) : arch.name;
  }
  if (arch.onSpawn) arch.onSpawn(m, o);
  ED.foes.push(m); BUS.emit('spawn', { m });
  return m;
}
function addAffix(m, id) { const a = REG.affixes[id]; if (!a || m.affixes.includes(id)) return; m.affixes.push(id); if (a.apply) a.apply(m); }
function makeBody(m, o) {
  const arch = m.arch, b = arch.body || 'humanoid';
  if (typeof b === 'function') { m.body = b(m, o); m.build = m.body.kind || 'body'; return; }
  m.build = b === 'humanoid' ? 'rig' : b;
  if (b === 'humanoid') {
    const ro = Object.assign({}, arch.rig || {}, { colors: Object.assign({}, (arch.rig && arch.rig.colors) || {}, m.pal), size: ((arch.rig && arch.rig.size) || 1) * m.scale });
    if (m.pal.eyeGlow) ro.eyeGlow = m.pal.eyeGlow;
    if (arch.cape === true) ro.cape = { len: 5, width: 4, seg: 2.3 };
    m.rig = new E.Humanoid(ro); m.rig.update(0, { x: m.x, y: m.y, facing: m.facing }); return;
  }
  if (b === 'blob') { m.blob = new E.Blob(Object.assign({ R: 6.2, face: 'front' }, arch.blob || {}, o.blob || {}, { colors: Object.assign({}, (arch.blob && arch.blob.colors) || {}, m.pal) })); m.blob.scale = m.scale; BHD_jelly(m); return; }
  if (b === 'wisp') BHD_wispBody(m);
}

/* ---------- reactions and death ---------- */
function foeReact(hit) {
  const m = this;
  // the hit flash. A boss or an elite takes many light hits a second, and a full-body flash on each hid its palette under a
  // white strobe: every hit flares only its outline (rimT), and the whole body flashes (briefly) only on a crit or a blow
  // worth 3% of its life, at most every .22 s
  if (m.boss || m.elite) { m.rimT = .08; if ((hit.crit || (hit.dmg || 0) > m.maxHp * .03) && game.time - (m.flashAt || -9) > .22) { m.flashAt = game.time; m.flash = hit.crit ? .07 : .05; } }
  else m.flash = hit.crit ? .09 : .06;
  const a = m.act, stag = m.boss || m.arch.stagger === false || (a && a.noFlinch) ? 0 : 1;   // (what has hold of it may keep it from flinching: 30-foe-acts.js)
  if (!MOV.off) beastBraced(m); if (stag && (hit.kb || 0) > 20) { knock(m, hit.ang !== undefined ? hit.ang : angTo(hit.src || m, m), hit.kb, hit.up || 0); m.kbT = .25; }
  if (stag && !m.st.freeze) {
    // poise: a hit with weight (or a stun) staggers, but at most 3 times a second (2 for an elite), so a flurry of
    // light hits can't pin a monster forever; every hit still makes it flinch
    if ((hit.kb || 0) > 20 || hit.stun) {
      if (game.time - (m.stagT0 || -9) > 1) { m.stagT0 = game.time; m.stagN = 0; }
      if (m.stagN++ < (m.elite ? 2 : 3)) {
        m.stunT = Math.max(m.stunT || 0, hit.kb > 150 ? .3 : .18);
        if (m.atk && m.atk.phase === 'wind' && (hit.kb || 0) > 60) { m.atk = null; m.cool = .4; }   // a solid hit interrupts a wind-up (and frees its turn)
      }
    }
    if (m.rig) m.rig.kick(2.5); else if (m.blob) m.blob.kick(5); else if (m.body && m.body.kick) m.body.kick(3);
  }
  if (m.arch.react && !(a && a.noMind)) m.arch.react(m, hit);
  if (a && m.act === a) { const f = a.struck || a.spec.struck; if (f) f.call(a, hit, m, a); }
  if (stag) foeFelled(m, hit);   // (a blow heavy for its weight lays it flat: 30-foe-falls.js)
  for (const id of m.affixes) { const A0 = REG.affixes[id]; if (A0 && A0.onHurt) A0.onHurt(m, hit); }
}
function foeDie(hit, st) {
  const m = this; m.lies = foeDiesBy(m, hit, st) || undefined;   // (how it dies, and lies: 30-foe-falls.js)
  endFoeAct(m, 'dead'); m.deadT = 0; m.atk = null;
  // an overkill (a hit far bigger than the life left) throws the body: it flies back, spinning into its fall. The throw
  // sets the speed along the blow (the hit's own knockback is already in vx, vy: it is topped up, never stacked), and a
  // corpse never flies faster than 150 (a few tiles, so the fall happens on screen, not off it)
  if (hit && hit.dmg > m.maxHp * .45 && !m.boss && !m.canFly && hit.ang !== undefined) {
    const c = Math.cos(hit.ang), s = Math.sin(hit.ang), k = Math.min(150, 90 + hit.dmg / m.maxHp * 25) / Math.sqrt(Math.max(1, m.mass || 1)), along = m.vx * c + m.vy * s;
    if (along < k) { m.vx += c * (k - along); m.vy += s * (k - along); }
    m.vz = Math.max(m.vz || 0, 55 + Math.random() * 35); m.z = Math.max(m.z, .5);
  }
  foeSent(m, hit || {}); if (m.lies && m.lies.ice) FAL_freeze(m);
  if (!m.boss && !(m.lies && m.lies.way)) { const v = Math.hypot(m.vx, m.vy), cap = (m.canFly ? 80 : 150) / Math.sqrt(Math.max(1, m.mass || 1)); if (v > cap) { m.vx *= cap / v; m.vy *= cap / v; } }   // a flyer drops out of the air (it is not thrown)
  if (hit && hit.noGore || m.noGore) {}
  else if (m.rig) P.bits(m.x, m.y, 8, 6, [m.rig.C.skin, m.rig.C.cloth, m.rig.C.boot]);
  else if (m.blob) { const c = m.blob.C; P.bits(m.x, m.y, m.z + 6, 12, [c.base, c.lt, c.dk]); P.ring(m.x, m.y, 3, 22, c.lt, .3); }
  for (const id of m.affixes) { const a = REG.affixes[id]; if (a && a.onDie) a.onDie(m, hit); }
  if (m.arch.onDie) m.arch.onDie(m, hit);
  ED.stats.kills++;
  if (!PTY.vs) for (const q of ED.heroes) gainXp(q, ED.heroes.length > 1 ? m.xp * TUNE.coopXp : m.xp);   // (every hero shares a kill's XP; gainXp passes the fallen by; none in versus)
  const kh = heroOf(hit && hit.src) || ED.hero; if (kh) kh.kills = (kh.kills || 0) + 1;   // (the kill counts for the hero who made it; with no hero behind the blow, player 1's)
  if (m.elite) { sfx('explode', { vol: .4 }); P.glints(m.x, m.y, 16, 10, m.elite === 2 ? '#ffd36a' : '#6a9aff'); }
}

/* ---------- shared AI helpers ---------- */
const AI = {
  tokens: 0, nextTurn: 0, shotNext: 0,
  /** the hero this monster acts on (DESIGN.md, Several heroes). With one hero, him, fallen or not (as every AI read
   *  player 1's). With several: its mark (m.tgt) while he stands and is no more than 1.3 times as far as the nearest
   *  standing hero (or for half a second after it was chosen: m.tgtT), else the nearest standing hero, ties to the lower
   *  seat; none standing, player 1's. No randomness */
  target(m) {
    const H = ED.heroes; if (H.length < 2) return H[0] || null;
    PTY.stats.branches++;
    const hunted = ED.L?.DLV && DLV_mark(m, ED.L.DLV); if (hunted) return (m.tgt = hunted);
    let best = null, bd = Infinity; for (const h of H) { if (!h.alive || h.dead) continue; const d = d2(h.x, h.y, m.x, m.y); if (d < bd) { bd = d; best = h; } }
    if (!best) return H[0];
    const t = m.tgt;
    if (t && t !== best && t.alive && !t.dead && H.includes(t) && (game.time < (m.tgtT || 0) || d2(t.x, t.y, m.x, m.y) <= bd * 1.69)) return t;
    if (t !== best) { m.tgt = best; m.tgtT = game.time + .5; }
    return best;
  },
  /** the hero AI.target last chose for m, read without choosing (a draw reads this: a choice is the step's) */
  mark(m) { const H = ED.heroes; return H.length < 2 || !m.tgt || !H.includes(m.tgt) ? H[0] || null : m.tgt; },
  maxAttackers: () => Math.round(Math.min(8, 3 + Math.floor((ED.depth || 1) / 4)) * TUNE.maxAttackers * partyK(TUNE.coopTokens)),
  /** a monster's own blow lands on every standing hero it reaches, its mark or not: fn(h) for each one test(h) takes;
   *  returns how many. done: a Set of the heroes this blow has struck, each once (a charge, a dive). With one hero, him
   *  while he stands, as every blow tested its mark */
  strike(test, fn, done) { let n = 0; for (const h of standing()) { if ((done && done.has(h)) || !test(h)) continue; if (done) done.add(h); n++; fn(h); } if (ED.allies.length) HOU_swept(test, SPL.at); return n; },   // (and a hound that stands there: 54c-hound.js)
  /** attack turns: a few monsters attack at once, each new wind-up a moment after the last, so every hit has a readable author */
  takeTurn(m) { if (AI.tokens >= AI.maxAttackers() || game.time < AI.nextTurn || !ED.heroes.some(h => h.alive)) return false; AI.tokens++; AI.nextTurn = game.time + .22 * TUNE.turnGap * (.7 + Math.random() * .6) / DIFF.foeSpeed; return true; },
  /** walk direction toward a point around walls (the level's flow field toward the hero; straight when close and in the
   *  open, so a monster round a corner follows the field instead of pressing into the wall) */
  steer(m, tx, ty) { const dx = tx - m.x, dy = ty - m.y, d = Math.hypot(dx, dy) || 1, fl = ED.L && ED.L.flow; if (!fl || d < 20 || (d < 64 && AI.clear(m, tx, ty))) return [dx / d, dy / d]; return fl.dir(m.x, m.y, tx, ty); },
  /** an open line from a monster to a point (cached a moment per monster: map.los walks the line) */
  clear(m, tx, ty) { const a = m.ai || (m.ai = {}); if (game.time < (a.clrT || 0) && Math.abs(tx - a.clrX) + Math.abs(ty - a.clrY) < 12) return a.clr; a.clrT = game.time + .2 + Math.random() * .1; a.clrX = tx; a.clrY = ty; const map = ED.L && ED.L.map; return (a.clr = !map || map.los(m.x, m.y, tx, ty)); },
  /** is the hero close enough (and seen) for this monster to wake and chase? */
  aware(m, rad = 150) {
    rad *= TUNE.sight; const H = ED.heroes, one = H.length < 2;
    if (one ? !H[0] || !H[0].alive : !H.some(q => q.alive && !q.dead)) return false; if (m.ai.aware) return true;
    for (const h of H) {   // (each standing hero: the first it sees is its mark)
      if (!one && (!h.alive || h.dead)) continue;
      const d = Math.hypot(h.x - m.x, h.y - m.y);
      if (d < rad * TRS_hush(h) && (d < 60 || !ED.L || !ED.L.map || ED.L.map.los(m.x, m.y, h.x, h.y))) {   // it sees him: the whole pack wakes, and says so
        m.ai.aware = true; if (!one) { m.tgt = h; m.tgtT = game.time + .5; } for (const o of ED.foes) if (o.pack === m.pack && m.pack) o.ai.aware = true;
        if (game.time - (AI.alertT || -9) > .6) { AI.alertT = game.time; P.text(m.x, m.y, (m.z || 0) + (m.head || 24) * (m.scale || 1) + 8, '!', m.elite ? '#ffd36a' : '#ff6a5a', { scale: 2 }); sfx('blip', { vol: .5, pitch: .7 }); }
        break;
      }
    }
    return m.ai.aware;
  },
  face(m, a, dt, k = 6) { m.facing = E.approachAng(m.facing, a, dt * k); },
  move(m, dir, dt, k = 1) { const sp = m.speed * k * statusSpeed(m) * (m.speedK === undefined ? 1 : m.speedK), acc = (m.stunT > 0 || m.kbT > 0 ? 120 : 500) * dt * (m.traction === undefined ? 1 : m.traction); m.vx = approach(m.vx, dir[0] * sp, acc); m.vy = approach(m.vy, dir[1] * sp, acc); },
  /** idle wander near home until the hero comes */
  idle(m, dt) {
    const a = m.ai; a.wt = (a.wt || 0) - dt;
    if (a.wt <= 0) { a.wt = 1.5 + Math.random() * 3; const an = Math.random() * TAU, d = Math.random() < .5 ? 0 : 10 + Math.random() * 24; a.wx = (m.homeX || m.x) + Math.cos(an) * d; a.wy = (m.homeY || m.y) + Math.sin(an) * d; }
    const dx = (a.wx || m.x) - m.x, dy = (a.wy || m.y) - m.y, d = Math.hypot(dx, dy);
    if (d > 3) { AI.move(m, [dx / d, dy / d], dt, .35); AI.face(m, Math.atan2(dy, dx), dt, 4); } else AI.move(m, [0, 0], dt);
  }
};

/* ---- melee (humanoids): wait in a ring around the hero, take turns, wind up with a red arc, lunge, strike ---- */
def('ai', 'melee', { update(m, dt) {
  const h = AI.target(m), arch = m.arch, dx = h.x - m.x, dy = h.y - m.y, d = Math.hypot(dx, dy) || 1, toH = Math.atan2(dy, dx), A = m.atk;
  const at = arch.attacks[m.next] || arch.attacks[0], stand = Math.max(at.stand * m.scale, m.r + h.r + 5);
  let mv = [0, 0];
  m.cool -= dt;
  if (!AI.aware(m)) { AI.idle(m, dt); return; }
  if (m.stunT <= 0) {
    if (A) {
      if (A.phase === 'wind') { AI.face(m, toH, dt, 2.5); if (Math.abs(d - stand) > 1) { const s = Math.sign(d - stand); mv = [dx / d * s, dy / d * s]; } }
      if (A.update(dt * statusSpeed(m)) === 'active' && d > stand) { const v = Math.min(70, Math.sqrt(1000 * (d - stand))); m.vx += Math.cos(m.facing) * v; m.vy += Math.sin(m.facing) * v; }
      A.hits(standing(), t => E.inArc(m, m.facing, t, stand - h.r + 1 + (at.extraReach || 0), at.half || 1.1), t => { if (dealDamage(t, { src: m, amount: m.dmg * (at.dmg || 1), el: at.el || m.el, kb: at.kb || 80, ang: t === h ? toH : angTo(m, t), knockdown: at.knockdown })) { P.impact(...strikePt(m.rig || { tip: () => [m.x, m.y, 10], hand: () => [m.x, m.y, 10], o: {} }, A.spec), 6, '#ffb08a'); onFoeHit(m, t); } });   // (every hero in its arc)
      if (A.phase === 'active' && ED.allies.length) HOU_swept(t => E.inArc(m, m.facing, t, stand - h.r + 1 + (at.extraReach || 0), at.half || 1.1), m);
      if (at.onActive && A.phase === 'active' && !A._fired) { A._fired = true; at.onActive(m, A); }
      if (!A.busy) { m.atk = null; m.cool = (at.cool || .8) + Math.random(); m.next = (Math.random() * arch.attacks.length) | 0; }
    } else if (!h.dead) {
      // no turn yet: circle just outside contact distance, facing the hero. Waiters on the camera side stand further back
      const v = game.view, front = Math.max(0, -(dx * v.fx + dy * v.fy) / d) * Math.cos(v.pitch), ring = stand + 8 + 18 * front;
      const sway = Math.sin(game.time * .9 + m.ph);
      mv = d > ring + 3 ? AI.steer(m, h.x, h.y) : d < ring - 3 ? [-dx / d * .5, -dy / d * .5] : [-dy / d * .4 * sway, dx / d * .4 * sway];
      AI.face(m, d > ring + 3 ? Math.atan2(mv[1], mv[0]) : toH + sway * .25, dt, 5);
      if (d < ring + 6 && m.cool <= -1.5 * front && AI.takeTurn(m)) { m.atk = new E.Attack(at.spec); m.atk.start(); }
    }
  }
  AI.move(m, mv, dt);
} });

/* ---- pouncer (slimes): hop to a ring around the hero; with a turn, squash and shiver, then pounce ---- */
const SLIME_G = 480, HOP = { vz: 150, air: 2 * 150 / 480 }, POUNCE = { vz: 85, air: 2 * 85 / 480 }, SLIME_RING = 34;
def('ai', 'pouncer', { stops(m) { const a = m.ai; if (a.state) { a.state = 'idle'; a.t = .6; } }, update(m, dt) {
  const h = AI.target(m), a = m.ai; let dx = h.x - m.x, dy = h.y - m.y, d = Math.hypot(dx, dy) || 1;
  if (!a.state) { a.state = 'idle'; a.t = Math.random(); }
  const awake = AI.aware(m, 130);
  if (m.z <= 0 && m.vz <= 0) {
    m.vx = approach(m.vx, 0, 400 * dt); m.vy = approach(m.vy, 0, 400 * dt);
    if (m.stunT <= 0 && statusSpeed(m) > 0) {
      a.t -= dt * statusSpeed(m);
      if (a.state === 'wind') { m.blob.kick((Math.random() - .5) * 3); m.facing = Math.atan2(dy, dx); }
      if (a.state === 'idle' && a.t <= 0) {
        const turn = awake && Math.abs(d - SLIME_RING) < 8 && AI.takeTurn(m);
        a.state = turn ? 'wind' : 'crouch'; a.t = turn ? .5 : .28; m.facing = Math.atan2(dy, dx);
        if (turn) { m.tok = true; FX.telegraph({ shape: 'arc', x: m.x, y: m.y, r: d - h.r, ang: m.facing, half: .6, dur: .5, owner: m }); }
      } else if ((a.state === 'crouch' || a.state === 'wind') && a.t <= 0) {
        const pounce = a.state === 'wind', jump = pounce ? POUNCE : HOP, out = awake && !pounce && d < SLIME_RING;
        const dir = !awake ? [Math.cos(m.ph + game.time), Math.sin(m.ph + game.time)] : pounce ? [dx, dy] : out ? [-dx, -dy] : AI.steer(m, h.x, h.y), l = Math.hypot(dir[0], dir[1]) || 1;
        const len = pounce ? d - m.r - h.r + 3 : awake ? Math.min(Math.abs(d - SLIME_RING), 44) : 16;
        if (len < 4) { a.state = 'idle'; a.t = .3; }
        else { a.state = pounce ? 'pounce' : 'air'; m.vz = jump.vz; const sp = len / jump.air * Math.max(.5, statusSpeed(m)); m.vx = dir[0] / l * sp; m.vy = dir[1] / l * sp; m.blob.kick(pounce ? 6 : 4.5); }
      }
    }
  }
  if (m.z > 0 || m.vz > 0) { m.vz -= SLIME_G * TUNE.gravity * dt; m.z += m.vz * dt; if (m.z <= 0) { m.z = 0; m.vz = 0; const rest = a.state === 'pounce' ? 1.1 : .45; a.state = 'idle'; a.t = rest + Math.random() * .6; m.blob.kick(-5); m.tok = false; } }
  dx = h.x - m.x; dy = h.y - m.y; d = Math.hypot(dx, dy) || 1;
  // (its touch reaches a unit past where a hero's body holds it off, updateFoes: nearer than that it never gets)
  if (m.z < 6 && a.state === 'pounce' && AI.strike(q => Math.hypot(q.x - m.x, q.y - m.y) < m.r + q.r + 3, q => { if (dealDamage(q, { src: m, amount: m.dmg, el: m.el, kb: 90, ang: angTo(m, q) })) onFoeHit(m, q); })) { a.state = 'air'; m.vx *= -.7; m.vy *= -.7; m.vz = Math.max(m.vz, 90); }
  a.flap = approach(a.flap || 0, m.z > 0 ? 1 : 0, dt * 5);
  const low = a.state === 'crouch' || a.state === 'wind';
  m.blobState = { squash: a.state === 'wind' ? -.42 : low ? -.32 : m.z > 0 ? clamp(m.vz / 600, -.2, .28) : 0, look: [dx, dy], squint: low, flap: a.flap };
} });

/* ---- orb (wisps): hover at range, circle the hero, charge and shoot ---- */
/** A wisp out over the chasm can fire all day at a swordsman who cannot follow. Let it cross the lip
 * for the next charge, then turn out into its old circle. Leave a bolt already charging alone.
 * Only the host chooses its course in a shared world. Its flight, height and charge travel as before. */
function ORB_bank(m, h, dt, every) {
  const a = m.ai;
  if (MOV.off || !TUNE.wispBank || PTY.vs || ED.staged || (ED.round && !ED.net) || !h.alive) {
    if (a.bank || a.over || a.swoop) a.over = a.bank = a.swoop = 0;
    return false;
  }
  // A moving hero can circle an island faster than the wisp. After two shot intervals let it fire anyway.
  if (a.bank > 0) return (a.bank -= dt) > 0;
  if (!foeOverVoid(m)) { if (a.over) a.over = 0; return false; }
  a.over = (a.over || 0) + dt;
  if (a.over < TUNE.wispBank || a.fire > every || a.charge > 0) return false;
  a.over = 0; a.bank = 2 * every; ORB_spot(m, h); MOV.applied = true;
  return true;
}
/** Aim for a hand's breadth beyond the lip. At a narrow edge arc to a shoulder instead of sailing
 * straight through the hero. Prefer the side it already circles on. Keep that bearing as the hero moves. */
function ORB_spot(m, h) {
  const a = m.ai, at = angTo(h, m), step = a.orbit * Math.PI / 4;
  a.arcX = a.arcY = 0;
  for (const turn of [0, 1, -1, 2, -2, 3, -3, 4]) {
    const x = Math.cos(at + turn * step) * T16, y = Math.sin(at + turn * step) * T16;
    if (botWalkable(ED.L, h.x + x, h.y + y) && ED.L.map.los(h.x, h.y, h.x + x, h.y + y)) { a.arcX = x; a.arcY = y; break; }
  }
}
def('ai', 'orb', { stops(m) { m.ai.charge = 0; m.ai.low = true; m.ai.bank = m.ai.over = 0; }, update(m, dt) {
  const h = AI.target(m), a = m.ai, dx = h.x - m.x, dy = h.y - m.y, d = Math.hypot(dx, dy) || 1, sh = m.arch.shot || {};
  a.t = (a.t || Math.random() * 9) + dt; if (a.orbit === undefined) { a.orbit = Math.random() < .5 ? 1 : -1; a.fire = 1 + Math.random() * 2; }
  let ax = 0, ay = 0, inward = false, bank = false;
  const see = AI.clear(m, h.x, h.y);
  if (AI.aware(m, 170) && m.stunT <= 0) {
    if (!see && ED.L && ED.L.flow) { const s = ED.L.flow.dir(m.x, m.y, h.x, h.y); ax = s[0] * 60; ay = s[1] * 60; }   // a wall between: float round it (the level's flow field), never hover pinned behind it
    else if (see && ORB_bank(m, h, dt, sh.every || 2.5)) {
      // Coast as the sword comes within reach. Over a gap, seek solid floor before winding up.
      bank = true; inward = d > T16 * 1.5 || foeOverVoid(m);
      if (!botWalkable(ED.L, h.x + a.arcX, h.y + a.arcY)) ORB_spot(m, h);
      const x = dx + a.arcX, y = dy + a.arcY, span = Math.hypot(x, y), walk = 60 / Math.max(T16, span);
      const slow = clamp(2 - span / T16, 0, 2);
      ax = x * walk - m.vx * slow; ay = y * walk - m.vy * slow;
    } else { const want = d > (sh.far || 110) ? 1 : d < (sh.near || 70) ? -1 : 0; ax = dx / d * want * 60 + (-dy / d) * a.orbit * 34; ay = dy / d * want * 60 + (dx / d) * a.orbit * 34; }
  }
  const k = statusSpeed(m) * m.speed / 30;
  m.vx += (ax * k - m.vx * 1.6) * dt; m.vy += (ay * k - m.vy * 1.6) * dt;
  // A shallow dip into the last stride. Rise with the light as the bolt forms.
  if (bank || a.swoop) a.swoop = approach(a.swoop || 0, bank && !(a.charge > 0) ? m.r : 0, 16 * dt);
  const hov = (m.arch.hover || 20) + Math.sin(a.t * 2) * 3 - (a.swoop || 0); if (a.low) { m.z = approach(m.z, hov, 60 * dt); a.low = m.z !== hov; } else m.z = hov;   // (low: an act has had it, off a pad or on the floor, and it climbs back to its height)
  if (m.ai.aware && h.alive && m.stunT <= 0 && d < 180 && statusSpeed(m) > 0 && (see || a.charge > 0)) {
    if (a.charge > 0) { a.charge -= dt; if (a.charge <= 0) { const n = sh.n || 1; for (let i = 0; i < n; i++) { const an = Math.atan2(dy, dx) + (n > 1 ? (i / (n - 1) - .5) * (sh.spread || .5) : 0); FX.bolt({ team: 'foe', src: m, x: m.x, y: m.y, z: m.z, ang: an, speed: sh.speed || 95, life: 3, r: 3, el: m.el === 'phys' ? 'void' : m.el, hit: { amount: m.dmg * (sh.dmg || .8), kb: 60 }, look: Object.assign({ kind: 'orb', size: 1.6 }, sh.look || {}), light: 30 }); } sfx('shoot', { vol: .35, pitch: .7 }); a.fire = (sh.every || 2.5) + Math.random() * 2; if (a.bank) a.bank = 0; } }
    else { a.fire -= dt; if (!inward && a.fire <= 0 && game.time >= AI.shotNext) { a.charge = .6; AI.shotNext = game.time + (.14 + Math.random() * .1) / DIFF.foeSpeed; } }   // a swarm's shots come one after another, never as one volley
  }
} });

/** when a monster's hit lands on the hero: its affixes react (vampiric heals, burning ignites...) */
function onFoeHit(m, tgt) { for (const id of m.affixes) { const a = REG.affixes[id]; if (a && a.onHit) a.onHit(m, tgt); } if (m.arch.onHit) m.arch.onHit(m, tgt); }

/* ---------- the per-step monster update ---------- */
function updateFoes(dt) {
  const list = ED.foes;
  for (let i = list.length - 1; i >= 0; i--) if (!list[i].alive) ED.corpses.push(list.splice(i, 1)[0]);
  GRID.build(list);
  AI.tokens = 0; for (const m of list) if (m.atk || m.tok || (m.ai && m.ai.state === 'wind')) AI.tokens++;
  const dt0 = dt; let held = false;
  for (const m of list) {
    // the monster's clock (foeClock): a mechanic may slow it (time wells), the Monster speed slider runs every monster
    // faster or slower: its walk, wind-ups, swings, cooldowns and boss patterns. Its statuses and flashes keep world time
    const tk = m.timeK === undefined ? 1 : m.timeK; dt = dt0 * foeClock(m); SPL.at = m;
    if (m.act && RST_away(m)) continue;   // (it is at rest, further off than any picture shows: it has no step at all, 33a-at-rest.js)
    m.flash -= dt0; m.rimT = (m.rimT || 0) - dt0; m.stunT -= dt; m.kbT -= dt;
    if (m.spawnT > 0) { m.spawnT -= dt; continue; }
    tickStatus(m, dt0 * tk); if (!m.alive) continue;
    // what has hold of its body (30-foe-acts.js) has its step first, and says what of the rest of this one is left it
    if (m.act) { if (m.boss && m.act.noMind && !m.dormant) bossPhase(m); if (m.act) foeActStep(m, dt); if (!m.alive) continue; }
    const a = m.act, still = !!a && a.noMind; if (a && a.placed) { held = true; continue; }   // (its place is another's: below, once everybody has moved. still: something has hold of it, and its speed was seen to there)
    // launched into the air (uppercuts, explosions): a ballistic arc, no thinking until it lands. A slime's hop and what has wings are their own mind's to carry, for as long as an act leaves them one
    if (!(a && a.noFall) && (m.air || (m.z > 0 && (still || (!m.canFly && m.arch.ai !== 'pouncer')) && !(m.boss && m.pat) && !m.leaping))) {
      foeFlies(m, dt); continue;
    }
    // over a pit with nothing under the feet: it falls (the chasm mechanic stages its own fall when it runs the level)
    if (foeOverPit(m) && m.z <= 0 && !m.air && !(a && a.noFall) && !(ED.L.mechs || []).includes('chasm') && (m.fallT > 0 || !HNB_catches(ED.L, m))) {   // (one with hands may catch the lip: 48b-hands-b.js; HNB_dark: from how far under it one falls who hung there)
      if (m.act) endFoeAct(m, 'fell'); if (!(m.fallT > 0)) HNB_sinks(m);
      m.fallT = (m.fallT || 0) + dt; m.z = (m.HNB_dark || 0) - m.fallT * m.fallT * 260; m.fade = clamp(1 - m.fallT * 2, 0, 1); m.vx *= .9; m.vy *= .9;
      if (m.fallT > .5) { m.noLoot = false; killUnit(m, { src: foeCredit(m), amount: m.hp, el: 'phys', tags: ['fall'] }); m.gone = true; }
      continue;
    }
    const frozen = m.st.freeze || m.st.stun;
    if (still) { if (m.boss && m.arch.update) m.arch.update(m, dt); }   // (a boss's own body and its arena go on)
    else if (!frozen) {
      if (m.st.fear) { const h = AI.target(m), a = Math.atan2(m.y - h.y, m.x - h.x); AI.move(m, [Math.cos(a), Math.sin(a)], dt, .8); AI.face(m, a, dt, 8); }
      else { const ai = typeof m.arch.ai === 'function' ? { update: m.arch.ai } : REG.ai[m.arch.ai || 'melee']; if (ai) ai.update(m, dt); }
      if (m.arch.update) m.arch.update(m, dt);
      for (const id of m.affixes) { const a = REG.affixes[id]; if (a && a.update) a.update(m, dt); }
    } else { const dmp = Math.exp(-6 * dt * (m.traction === undefined ? 1 : m.traction)); m.vx *= dmp; m.vy *= dmp; ailFalls(m, dt); }   // frozen on ice: it glides; off the floor it comes down (30-foe-ails.js)
    m.x += m.vx * dt; m.y += m.vy * dt;
    if (m.drift) { m.x += m.drift[0] * dt; m.y += m.drift[1] * dt; }
    m.traction = undefined; m.speedK = undefined; m.drift = null;   // set by mechanics every step (ice, mud, wind)
    collideUnit(m);
    // kept out of every hero, but for one well over it (a leap, an arc: his feet near the top of its head, and higher than a roll takes him, 5.1), one who goes between them (through: 20-hero.js), and where its act says no hand shoves it.
    // One he comes down on, or that comes down on him, is put aside in some steps, not in one (easeT)
    if (!(a && a.noPush)) for (const h of ED.heroes) if (h.alive && !(h.act && h.act.through)) {
      const R = ((m.atk && m.atk.phase !== 'wind' && m.atk.spec) ? Math.max(m.r + h.r - 1, 6) : m.r + h.r + 2) * foeRoom(m); const dx = m.x - h.x, dy = m.y - h.y; if (dx >= R || dx <= -R || dy >= R || dy <= -R) continue;
      const dd = Math.sqrt(dx * dx + dy * dy); if (!(dd < R && dd > .01) || m.canFly) continue; if ((h.z || 0) >= Math.max(foeTop(m) - 5, 6)) { m.easeT = game.time + .12; continue; }
      const k = m.easeT > game.time ? Math.min(R, dd + 240 * dt0) : R; m.x = h.x + dx / dd * k; m.y = h.y + dy / dd * k;
    }
    animFoe(m, dt);
  }
  if (held) foesInHands(list, dt0);
  separate(list, dt0);
}
/** is there nothing but the void under foe m; foeOverPit: and it falls in (a flyer and a boss mind no pit) */
const foeOverVoid = m => !!ED.L && !!ED.L.map.floorTags && ED.L.map.floorAt(m.x, m.y) === 'pit', foeOverPit = m => !m.canFly && !m.boss && foeOverVoid(m);
/** a step of a foe in the air: an arc, what it comes down on (a low wall, a keg: it hops off, foeOffTop), the floor, walls, its body */
function foeFlies(m, dt) {
  const on = foeFallsOn(m, dt), M = ED.L && ED.L.map; foeArc(m, dt);
  if (M) { m.x = clamp(m.x, 1, M.w * M.T - 1); m.y = clamp(m.y, 1, M.h * M.T - 1); }   // (at the map's edge there is the void, and it comes down in that)
  if (on) foeOffTop(m, on); if (m.z <= 0) foeLands(m); collideUnit(m); animFoe(m, dt);
}
/** a foe in the air comes down: on its feet, staggered, a hard fall with a hop, and what has hold of it hears of it (land). Over the void there is nothing to come down on: it falls on, whoever
 *  sent it there credited (the shove that would set it back on the edge had run out by then, so a foe launched over the void came back from it), and one with wings has them again */
function foeLands(m) {
  const a = m.act, v = m.vz, own = !m.air && !m.rig && !MOV.off, land = a && (a.land || a.spec.land); m.z = 0; m.air = false; m.vz = 0; m.easeT = game.time + .12; m.hops = 0;
  if (foeOverPit(m)) { m.kbT = Math.max(m.kbT, .05); if (a) endFoeAct(m, 'fell'); return; }
  if (a && m.canFly && foeOverVoid(m)) { endFoeAct(m, 'flew'); return; }
  if (v < -140 && !own) { m.vz = -v * .25; m.air = true; }
  if (foeInWater(m.x, m.y)) P.ring(m.x, m.y, 2, 12, MOV_WATER[0], .35); else P.dust(m.x, m.y, 0, 5); if (m.rig) m.rig.kick(-4); m.stunT = Math.max(m.stunT, .35); if (land) land.call(a, m, a); else if (!a && !own) foeCameDown(m, v);   // (own: a spider's own leap. Nobody has sent it up, and it lands on its feet)
  if (m.RST && !m.air && !m.act) RST_rose(m);   // (a short flight ends on its feet before this step's blasts)
}
/** how fast a unit's clock runs against the world's: a monster's (time wells, the Monster speed slider), 1 for the rest.
 *  Effects a monster owns (its telegraphs, its shots) can run on it, so a warning always fills as its wind-up does */
const foeClock = u => u && u.team === 'foe' ? (u.timeK === undefined ? 1 : u.timeK) * DIFF.foeSpeed : 1;
/** pose the body in what it wears (foeWears, 30-foe-acts.js). A figure that only stands or walks is posed every other
 *  step, for both (half of a crowd each step): sixty poses a second is what a screen shows, and nothing in play reads one. In a
 *  blow, a cast, the air or a stagger every step counts: where its hand is, is where the blow lands and the bolt leaves.
 *  Further off than a picture shows (foeFar) it is posed every eighth, with the time it is owed.
 *  Frozen solid it keeps the pose it was caught in, whatever it would wear; what an act does with it tips it over as it is, as stiff as a board (its word down: lifted overhead it lies across) */
function animFoe(m, dt) {
  const vis = !OPT.lod || isVisible(m);
  if (m.st.freeze) { if (m.act && m.rig && vis) { const w = foeWears(m); m.rig.downW = approach(m.rig.downW || 0, w.down || 0, dt * 6); if (m.AIL && m.AIL.i) w.down = Math.max(w.down || 0, 1e-4); m.rig.update(0, w); } else if (!MOV.off && !m.act) AIL_statue(m, dt, vis); return; }
  if (m.AIL && m.AIL.i) AIL_thaws(m, vis);   // (out of the ice again: 30-foe-ails.js)
  if (m.rig) {
    if (!vis) return;
    const a = m.act, falls = FAL_thins(m) || AIL_thins(m), calm = falls || (!m.boss && !m.air && !m.atk && !m.sp && (a ? a.rank < 4 : !(m.stunT > 0)));   // (what is done to it, from rank 4 up, every step; what it does by itself, every other; one that falls, rises or turns over in the air every other too, and where twenty and more do at once, or ail, fewer: 30-foe-falls.js, 30-foe-ails.js. Who rests, or is far off, a good deal fewer: 33a-at-rest.js)
    dt += m.owed || 0; m.owed = 0; if (calm && (m.rest = ((m.rest | 0) + 1) % (falls || Math.max(RST_thins(m) || 0, foeFar(m) ? 8 : 2)))) { m.owed = dt; return; }
    m.rig.update(dt * (m.st.chill ? .75 : 1), foeWears(m));
  } else if (m.blob) m.blob.update(dt, foeWears(m));
  else if (m.body && m.body.update) m.body.update(dt, m);   // (a beast's body asks foeWears itself: 33-beasts.js)
}
/** is foe m further from every hero than a picture shows (300: at the game's own zoom at the most the end of a phone held upright does, zoomed out as far as it goes the corners of any). By how far off it is and never by who sees
 *  it: how a body is posed says where its bolt leaves and when its foot comes down, so a small window, the views of a split screen and a session played back have one world */
const foeFar = m => { const H = ED.heroes; for (const h of H) { const dx = h.x - m.x, dy = h.y - m.y; if (dx * dx + dy * dy < 9e4) return false; } return H.length > 0; };
const isVisible = m => { if (SPL.on) return SPL_sees(m); const s = game.view.p(m.x, m.y, 0), vx = s[0] - game.cam.x, vy = s[1] - game.cam.y; return vx > -80 && vx < game.screen.W + 80 && vy > -60 && vy < game.screen.H + 140; };
function separate(list) {
  const G = GRID;
  for (const e of list) {
    if (!e.alive || e.air || (e.act && e.act.noPush)) continue;
    const cx = (e.x / G.C) | 0, cy = (e.y / G.C) | 0, own = foeRoom(e);
    for (let oy = -1; oy <= 1; oy++) for (let ox = -1; ox <= 1; ox++) {
      const a = G.m.get(G.key(cx + ox, cy + oy)); if (!a) continue;
      for (const b of a) { if (b === e || b.air || (b.act && b.act.noPush)) continue; const dx = e.x - b.x, dy = e.y - b.y, mm = (e.r + b.r + 2) * Math.min(own, foeRoom(b)); if (dx >= mm || dx <= -mm || dy >= mm || dy <= -mm) continue; const d = Math.sqrt(dx * dx + dy * dy); if (d < mm && d > .01) { const k = (mm - d) / d * .5 * (b.mass || 1) / ((e.mass || 1) + (b.mass || 1)) * 2; e.x += dx * k; e.y += dy * k; } }
    }
  }
}
const DEAD_T = 1.6, POP_T = .35;
function updateCorpses(dt) {
  const C = ED.corpses, cap = PERF.low ? 60 : 160; for (let i = 0; C.length > cap && i < C.length;) { if (corpseKept(C[i])) i++; else C.splice(i, 1); }
  for (let i = C.length - 1; i >= 0; i--) {
    const m = C[i]; m.deadT += dt; m.flash -= dt;
    if (m.deadT > corpseLife(m) || m.gone) { C.splice(i, 1); continue; }
    if (m.EXE_x && EXE_falls(m, dt)) continue;   // (a finisher's, on its way down: 23-executions.js)
    if (m.lies && m.lies.way && (!m.lies.bones || m.MON_dying)) { beastLies(m, dt); continue; }   // (a beast, by its own way: 33a-beasts-by-hand.js)
    if (m.lies && m.lies.bones) { FAL_bonesStep(m, dt); continue; } if (m.lies && m.lies.still && !(m.vx || m.vy || m.z)) continue;   // (it lies there, and costs nothing: 30-foe-falls.js)
    const airborne = m.z > 0;
    if (!airborne) { const k = 480 * dt / (Math.hypot(m.vx, m.vy) || 1); m.vx = approach(m.vx, 0, Math.abs(m.vx) * k); m.vy = approach(m.vy, 0, Math.abs(m.vy) * k); }   // a body skids to a stop along its line
    m.x += m.vx * dt; m.y += m.vy * dt;
    if (airborne) { m.vz = (m.vz || 0) - 520 * dt; m.z = Math.max(0, m.z + m.vz * dt); if (m.z === 0) { P.dust(m.x, m.y, 0, 5); if (m.rig) m.rig.kick(-4); } }
    collideUnit(m);
    // the topple: the rig's own 'die' drops the body flat in a sixth of a second once the knees give (.45 s), a snap on a
    // big body. It falls like a tree instead (slow, then faster), the heavier the slower: 'down' eases in over T seconds
    // (the rig's own die clock, so a death that holds a boss on its knees keeps it there)
    if (m.lies) foeLiesStep(m, dt);
    else if (m.rig) { const T = .26 * Math.sqrt(m.rig.o.size || 1), u = ((m.rig.dieT || 0) + dt - .45) / T; m.rig.update(dt, { x: m.x, y: m.y, z: m.z, facing: m.facing, pose: 'die', down: u <= 0 ? 0 : Math.min(1, u * u) }); }
    else if (m.blob) { m.z = Math.max(0, m.z - 80 * dt); m.blob.update(dt, { squash: -.42, squint: true, flap: 0 }); if (m.EXE_flat !== undefined && m.z <= 1) { if (!m.flatT) EXE_goo(m); m.flatT = (m.flatT || 0) + dt; } }   // (a splat: trodden on, or burst as it came down: 23a-finishers.js)
    else if (m.body && m.body.update) m.body.update(dt, m);
  }
}

/* ---------- drawing ---------- */
const FLASH = '#ffe6d8', FLASH_LINE = '#fff4e6', CLAW_SMEAR = ['#ffffff', '#ffd6c8', '#ff7a5a', '#b8302a'];
function foeAlpha(m) { return !m.alive ? clamp(m.arch.body === 'wisp' && !m.lies ? 1 - m.deadT / POP_T : (corpseLife(m) - m.deadT) * 2, 0, 1) : m.spawnT > 0 ? clamp(1 - m.spawnT / .6, .05, 1) : m.fade !== undefined ? m.fade : 1; }
/** what a monster's body shows this frame: [flash color, mix, outline color]. The hit flash (brief, and throttled on bosses
 *  and elites: see foeReact), else its strongest status as a gentle tint (statusTint); a boss or an elite struck by a light
 *  blow flares only its outline, so its own colors always show. Custom bodies (33-beasts) draw with it too */
function foeTint(m) {
  const pg = MOV.off ? 0 : EXE_paged(m); if (pg > 0) return ['#f2e2b4', .9 * pg, pg > .3 ? '#181629' : undefined];   // (turned to paper and ink: 23a-finishers.js)
  const t = m.flash > 0 ? [FLASH, m.boss ? .26 : .3] : m.alive && !(ailIce(m) > 0) ? statusTint(m) : null;   // (what is in the ice is drawn through it: 30-foe-ails.js)
  const oc = m.flash > 0 || (m.alive && m.rimT > 0) ? FLASH_LINE : m.act && m.act.name === 'reeling' ? (Math.sin(game.time * 7 + m.ph) > 0 ? '#ffb04a' : '#9a4a1e') : m.act && m.act.name === 'flipped' && m.act.u < .55 ? (Math.sin(game.time * 9 + m.ph) > 0 ? '#ffe27a' : '#8a6a2a') : m.HLD_use && HLD_open(m) ? (Math.sin(game.time * 7 + m.ph) > 0 ? HLD_RIDE : '#3f7a34') : m.elite && m.alive ? (m.elite === 2 ? '#5a3a10' : '#18204a') : undefined;
  return [t && t[0], t ? t[1] : 0, oc];
}
/** is foe m up on somebody's hands, or thrown from them, or on the way down from a finisher: in a steep view, where figures are drawn taller than the world, it is as high over the floor as they are tall */
const foeTall = m => !MOV.off && m.z > 0 && (!!m.EXE_x || (!!m.act && (m.act.rank >= 6 || m.act.name === 'hurled' || m.act.name === 'thrown')));
/** how high its top is over the floor as it is drawn now, for what hangs over it (its life bar, the key): on its knees, across somebody's hands, flung or down it is not where it would stand, and in a steep view it is as
 *  high as figures are drawn there */
function foeCrown(m, view) {
  const a = m.act, s = m.scale || 1; if (!a || MOV.off) return (m.z || 0) + (m.head || 28) * s; const h = HLD_whom(m);   // (h: who is up on it, or in its arms: over his head, not across his face)
  if (m.BRD && !m.rig) {
    const z = Math.max(foeTop(m), BRD_peak(m), h ? h.rig.head()[2] + 5 : 0);
    if (!h || a.name !== 'ridden' || !(view.bz < 0 && MOV_tall(view) > 1.01)) return z;
    // A low beast keeps the world's height. Its rider is drawn taller and sits away from its centre, particularly far back on the Wyrm.
    // Clear the actual head and hands with the grip marks and their key, including the distance from that seat up the screen.
    const V = E.charView(view), y = view.p(h.x - m.x, h.y - m.y, MOV_drawZ(h, view))[1];
    const top = (joint, margin) => V.p(...h.rig.worldOffset(h.rig.J[joint]))[1] - margin * view.scale;
    return Math.max(z, (y + Math.min(top('head', 5), top('handL', 4), top('handR', 4))) / view.bz);
  }
  return (!m.rig ? Math.max(foeTop(m), h ? h.rig.head()[2] + 5 : 0) : a.name === 'reeling' && a.u < .9 ? 19 * (m.rig.o.size || 1) : Math.max(m.z || 0, m.rig.head()[2], h ? h.rig.head()[2] : 0) + 5) * MOV_tall(view);
}
/** its top for what shows through it (r.actor's): one a hero has hold of, or that goes down under his hands, hides him from nobody (the two are one picture, and his silhouette over it, HERO_XRAY, spoils that), but
 *  where it stands straight before him, as tall as he, and he would be gone (his outline shows him there: HERO_XLINE); nor does one that is seen through meanwhile (EXE_clears: he shows as he is), nor what lies dead at his feet */
function foeVeils(m) {
  if (MOV.off) return undefined; if (EXE_veils.has(m) || (!m.alive && !m.EXE_x)) return -99; if (!m.EXE_x && !(m.act && m.act.rank >= 6)) return undefined;
  const h = m.EXE_x ? m.EXE_x.h : m.act.by, v = game.view; if (h && !((m.z || 0) > 8) && foeTop(m) > (h.head || 26) - 3) { const q = v.p(m.x - h.x, m.y - h.y, 0), z = v.zoom || 1; if (q[1] > 0 && Math.abs(q[0]) < 5 * z) return undefined; } return -99;
}
function drawFoe(m, r) {
  if (CHG_shown(m)) return;   // (in his picture who has it on his shoulder: 28a-arts.js)
  if (m.gone && !MOV.off) return; const k = foeTall(m) ? MOV_tall(r.view) : 1; if (k < 1.01) { drawFoeAt(m, r); return; } const z = m.z; m.z = z * k; try { drawFoeAt(m, r); } finally { m.z = z; }   // (as it is drawn, wherever its body's own draw asks. gone: slain where no body is left, in the fire or the dark: it stood there whole for a frame more)
}
/** foe m's figure, as small as Codex's folio has made it (pg: 23a-finishers.js) */
function foeFigure(m, g, ox, oy, view, pg) { if (HLD_one(m, g, ox, oy, view)) return; const o = m.rig.o, s = o.size; if (pg > 0) o.size = s * (1 - .84 * pg); try { m.rig.draw(g, ox, oy, view); if (m.drawExtra) m.drawExtra(g, ox, oy, view); } finally { o.size = s; } }
function drawFoeAt(m, r) {
  const thin = DWN_thinOf(m), alpha = (thin > 0 && !m.arch.draw && m.arch.body !== 'wisp' ? (thin > .93 ? 0 : 1) : foeAlpha(m)) * EXE_veil(m), s = m.scale || 1, view = thin > 0 ? DWN_thin(r.view, thin) : r.view, z = m.z < 0 ? m.z * MOV_tall(r.view) : m.z || HNB_low(m);   // (thin: drawn into a line of light as it blinks: 58-way-down.js. z: as it is drawn: under a lip on its body's own scale, 24-moves.js; on planks that give as low as they do, 48b-hands-b.js)
  if (!r.visible(m.x, m.y, m.z, 60 * s, 40 * s, 110 * s)) { r.game.stats.culled++; return; }
  if (m.lies && !m.alive && m.rig) { foeLiesDraw(m, r, alpha); return; } if (m.lies && !m.alive && m.lies.way) { if (m.lies.bones) FAL_drawBones(m, r, alpha); else beastLiesDraw(m, r, alpha); return; }
  if (thin > 0) DWN_line(r, m.x, m.y, m.z, thin, m.MON_bl ? m.MON_bl.color : EL(m.el).color, (m.head || 24) * s);
  if (m.arch.draw) { m.arch.draw(m, r, alpha); return; }
  const flat = EXE_flatNow(m); if (flat !== null) { EXE_splat(m, r, alpha, flat); return; }
  const pg = MOV.off ? 0 : EXE_paged(m);
  let [fl, fm, oc] = foeTint(m); if (fl && m.act && HLD_whom(m)) fm *= .4;   // (the hero who is drawn with it is not the one who was struck)
  if (thin > 0) { fl = '#ffffff'; fm = clamp(thin * 1.5 - .1, 0, .95); }
  const outline = OPT.outlines !== false && !(PERF.low && !m.elite && !m.boss);   // the governor drops ordinary outlines when frames run long
  const sunk = foeSunk(m), lay = m.rig ? foeAslant(m, view, !!m.act && m.act.name === 'floored') : view; if (sunk || m.z < 0) { /* (it stands in a hole, not on the floor: FAL_holes, 30-foe-falls.js; or hangs under a lip) */ } else if (m.lying && m.lying !== 'seat' && m.rig) foeLiesShadow(m, r, alpha, lay); else r.shadow(m.x, m.y, (m.r + 1) * s * (m.z > 0 ? Math.max(.4, 1 - m.z * .02) : 1), .5 * alpha);
  if (m.alive && m.elite) r.decal(() => { const c = m.elite === 2 ? '#ffc040' : m.elite === 3 ? '#ff5a3a' : '#6a9aff'; r.groundRing(m.x, m.y, m.r * s + 4, c, .6 + .3 * Math.sin(game.time * 5)); }, { emissive: .6 });
  const A0 = m.alive && m.atk && m.atk.busy ? m.atk : null, kept = !fl && !sunk && FAL.many > FAL.crowd && FAL_falls(m) ? FAL_every() / 2 : fl ? 1 : ailKept(m);
  if (A0 && A0.phase === 'wind' && m.arch.attacks) { const at = m.arch.attacks[m.next] || m.arch.attacks[0]; telegraphArc(r, m, A0.u, (at.reach || 12) * s + (at.extraReach || 0), at.half || .8); }
  if (r.gpu) L.caster(m.x, m.y, 3.2 * s, 22 * s); const own = !!sunk || m.z < 0;   // (what of it is under the floor, in the earth, in the water or under a lip, is rubbed out of its picture: so that has to be its own, and never the frame: r.actor's)
  if (m.rig) WYS_actor(r, m, z, (g, ox, oy) => ailThrough(m, () => { foeFigure(m, g, ox, oy, lay, pg); if (sunk) foeRubbed(g, ox, oy, view, m); }), { own, every: kept, key: m, flash: fl, flashMix: fm, alpha, outline: outline || !!fl || oc === FLASH_LINE, outlineColor: oc, rim: outline, top: foeVeils(m), xray: m.act && HLD_whom(m) ? HERO_XLINE : undefined });
  else if (m.blob) r.actor(m.x, m.y, z, (g, ox, oy) => ailThrough(m, () => { m.blob.draw(g, ox, oy, view); if (m.drawExtra) m.drawExtra(g, ox, oy, view); }), { own, every: kept, key: m, flash: fl, flashMix: fm, alpha, outline: outline || !!fl || oc === FLASH_LINE, outlineColor: oc, rim: outline, top: foeVeils(m) });
  else if (m.arch.body === 'wisp') r.actor(m.x, m.y, m.z, (g, ox, oy) => ailThrough(m, () => drawWisp(g, ox, oy, m, r)), { rim: false, alpha, emissive: ailIce(m) < 1 ? 1 : false, outline, outlineColor: m.wisp && m.act ? oc : undefined });   // (its light is out while it is in the ice)
  else if (m.body) r.actor(m.x, m.y, z, (g, ox, oy) => m.body.draw(g, ox, oy, view, m), { flash: fl, flashMix: fm, alpha, outline: outline || !!fl || oc === FLASH_LINE, outlineColor: oc, rim: outline, top: foeVeils(m) });
  if (A0 && m.rig) m.rig.drawSmear(r, m.el !== 'phys' ? EL(m.el).smear.slice().reverse() : CLAW_SMEAR);
  for (const id of m.affixes) { const a = REG.affixes[id]; if (a && a.draw && m.alive) a.draw(m, r); }
  if (m.glow && m.alive) L.add(m.x, m.y, m.z + 10, m.glow[1] || 50, .7, { color: m.glow[0] });
}
/**
 * is a glow at world (x, y, z) in the open, or hidden behind a wall standing in front of it on screen? The emissive
 * pass draws glowing items again after the lighting, over everything (walls too), so eyes and orbs would shine through
 * rock. Glows use { emissive: foeGlowSeen(...) }: hidden ones stay in the depth-sorted pass, where the wall covers them.
 * It walks the floor toward the camera along the glow's own screen column (a few cells at most) and asks whether a
 * wall's top (at its drawn height: walls in front of a floor are cut down to stubs) rises over the glow.
 */
function foeGlowSeen(x, y, z) {
  const map = ED.L && ED.L.map, v = game.view; if (!map || !map.types || v.isTop) return true;
  let ux = -v.ay, uy = v.ax; const l = Math.hypot(ux, uy) || 1; ux /= l; uy /= l;
  let g = v.bx * ux + v.by * uy; if (g < 0) { ux = -ux; uy = -uy; g = -g; }   // the floor direction that runs down the screen
  if (g < .05 || v.bz >= 0) return true;
  const reach = Math.min(90, -v.bz * Math.max(0, 50 - z) / g), T = map.T || 16;
  for (let s = 5; s <= reach; s += 5) {
    const cx = Math.floor((x + ux * s) / T), cy = Math.floor((y + uy * s) / T), c = map.cell(cx, cy); if (c === 0) continue; if (c < 0 || !map.types[c]) return true;
    const h = map.isFront && map.isFront(cx, cy, v) ? (map.types[c].cutH || 6) : map.types[c].h;
    if (g * s < -v.bz * (h - z)) return false;
  }
  return true;
}
/** the red wind-up arc on the floor that grows toward the target */
function telegraphArc(r, m, u, reach, half = .8) {
  r.decal(() => r.groundArc(m.x, m.y, m.r * .6, m.r * .6 + (reach - m.r * .6) * u, m.facing - half, m.facing + half, GRD_warns(r, m, 'arc') ? HLD_COLOR[0] : '#ff4a3a', .25 + .45 * u), { emissive: .2 + .35 * u });   // (in pink where it is a blow that no guard stops, for whoever has one: 28b-guard.js)
}
function drawWisp(g, ox, oy, m, r) {
  const a = m.ai, e = EL(m.el === 'phys' ? 'void' : m.el), k = !m.alive ? 1 + m.deadT / POP_T * 1.8 : a.charge > 0 ? 1 + (1 - a.charge / .6) * .8 : 1, zm = r.view.zoom || 1; if (m.wisp && m.wisp.on) { BHD_flame(g, ox, oy, m, r, k); return; }   // (something ails it: 33a-beasts-by-hand.js)
  if (ailIce(m) < 1) r.glowDisc(g, ox, oy, 7 * k * zm, e.dark, .55);
  px.disc(g, ox, oy, 3.2 * k * zm, m.flash > 0 ? '#ffffff' : e.color); px.disc(g, ox - .5, oy - .5, 1.8 * k * zm, e.light);
  for (let i = 0; i < 3; i++) { const an = (a.t || 0) * 4 + i * TAU / 3; px.dot(g, ox + Math.cos(an) * 6 * k * zm, oy + Math.sin(an) * 3 * k * zm, e.light); }
}
/** health bars and names over damaged or elite monsters (screen space) */
function drawFoeBars(r, signs) {
  if (!OPT.bars) return;
  r.overlay(g => {
    // A rare can drift between the eye and the key over a different foe. Fit both the gold name and
    // its life bar round the sign as actually drawn, including a key pulled in from the edge.
    const clear = (x, y, half, height) => {
      const past = up => {
        let t = y;
        for (let i = 0; i < signs.length; i++) {
          const b = signs.find(q => x + half > q[0] && x - half < q[2] && t + height > q[1] && t - 1 < q[3]);
          if (!b) break;
          t = up ? b[1] - height - 1 : b[3] + 1;
        }
        return t;
      };
      const high = past(true);
      // An arrow at the upper edge has no room on top. Fit the name immediately below it.
      return high < y && high <= (r.viewport ? SPL_size(r.viewport).y : UI.frame.t) ? past(false) : high;
    };
    const names = [], nf = UI_tf({ align: 'center', outline: '#0c0818' }), ls = nf.font ? 8 : 10;
    for (const m of ED.foes) {
      if (!m.alive || m.spawnT > 0 || m.boss || (!m.elite && m.hp >= m.maxHp) || m.falling || m.z < -8 || (m.act && m.act.name === 'sinks')) continue;   // (none over one that falls, hangs from a lip or goes under: whatever life it has left, the dark has it, and its bar would stand there with nobody under it)
      if (!r.visible(m.x, m.y, m.z, 20, 20, 40) || !r.shows(m.x, m.y, m.z)) continue;
      const [x, base] = r.w(m.x, m.y, foeCrown(m, r.view) + 4), w = m.elite ? 26 : 16;
      const named = m.elite === 2 && !(!MOV.off && m.act && (HLD_whom(m) || m.act.name === 'reeling' || HLD_open(m)));
      let y = m.act && (m.act.RTN || m.act.by) ? RTN_bar(m, r, x, base, w) : base;
      if (signs.length) {
        // Keep the two together as the rare dances past. A plain bar may sit just below the arrow.
        if (named) y = clear(x, y - ls - 1, Math.max(w / 2 + 1, E.font.width(m.name, nf) / 2 + 2), ls + 4) + ls + 1;
        else {
          for (const b of signs) if (x + w / 2 + 1 > b[0] && x - w / 2 - 1 < b[2] && b[3] >= y && b[3] - y <= 4) y = b[3] + 1;
          y = clear(x, y, w / 2 + 1, 3);
        }
      }
      // The crowd in front gives way to a grip. Its bars and rare names must give way with it.
      const alpha = g.globalAlpha, veil = EXE_veil(m);
      if (veil < 1) g.globalAlpha = alpha * veil;
      px.rect(g, x - w / 2 - 1, y - 1, w + 2, 4, '#0c0818'); px.rect(g, x - w / 2, y, w, 2, '#3a1a26'); px.rect(g, x - w / 2, y, Math.max(0, Math.round(w * m.hp / m.maxHp)), 2, m.elite === 2 ? '#ffb040' : m.elite ? '#6a9aff' : '#e0463c');
      if (veil < 1) g.globalAlpha = alpha;
      if (named) names.push({ m, x, y: y - 9, veil });   // rares only (a champion pack reads by its blue bars; its names crowded the fight), and not where the use button's key hangs over it, or his hold on it who is up there: it lay across them
    }
    // names never pile up: bottom to top on screen, a name that would overlap one already placed moves up a line (a few
    // at most), and a copy of a name already shown there (an illusionist's decoys) is left out: one name per group. Tiny,
    // or the normal font on a TV (its lines 10 px apart, not 8, the first 2 px higher: it keeps clear of the life bar)
    names.sort((a, b) => b.y - a.y); const placed = [];
    for (const n of names) {
      const hw = E.font.width(n.m.name, nf) / 2 + 2, hit = y => placed.find(p => Math.abs(p.x - n.x) < p.hw + hw && Math.abs(p.y - y) < ls);
      let y = n.y - (nf.font ? 0 : 2), p = hit(y); if (p && p.name === n.m.name) continue;
      for (let k = 0; k < 3 && p; k++) { y = clear(n.x, p.y - ls, hw, ls); p = hit(y); }
      placed.push({ x: n.x, y, hw, name: n.m.name });
      const alpha = g.globalAlpha; if (n.veil < 1) g.globalAlpha = alpha * n.veil;
      E.font.text(g, n.m.name, n.x, y, n.m.elite === 2 ? '#ffd36a' : '#9ab8ff', nf);
      if (n.veil < 1) g.globalAlpha = alpha;
    }
  });
}

/* ---------- packs ---------- */
/** pick from the level's pool by weight: pool is [archetype ids] */
function pickArch(pool, R, depth) { const opts = pool.map(id => REG.archetypes[id]).filter(a => a && (a.minDepth || 1) <= Math.max(depth, 1) + 2 && !a.noPack); return opts.length ? R.weighted(opts, a => a.weight || 10).id : 'husk'; }
/**
 * a pack around (x, y): n monsters of one or two kinds from the pool, maybe led by a champion group or a rare.
 * o: { pool, n, elite: 0 | 1 | 2, R, radius, kinds }
 */
function spawnPack(x, y, o = {}) {
  const R = o.rng || rnd, depth = ED.depth || 1, pool = o.pool || ['husk', 'skeleton', 'slime', 'wisp'], packId = ++spawnPack.n;
  const main = o.kind || pickArch(pool, R, depth), other = R.chance(.45) ? pickArch(pool, R, depth) : main, herd = REG.archetypes[main].herd, second = herd || REG.archetypes[other].herd ? main : other;   // (herd: [least, most]: it goes with its own kind alone, so many of them: 34-fangs.js)
  const n = o.n || (herd ? R.int(herd[0], herd[1]) : Math.max(1, Math.round((4 + R.int(0, 4)) * DIFF.density * TUNE.packSize))), out = [], rad = o.radius || 26;
  const place = () => { for (let k = 0; k < 12; k++) { const a = R() * TAU, d = R() * rad, px0 = x + Math.cos(a) * d, py0 = y + Math.sin(a) * d; if (ED.L && ED.L.map && !ED.L.map.walkable(Math.floor(px0 / 16), Math.floor(py0 / 16))) continue; return [px0, py0]; } return [x, y]; };
  const affixes = o.elite === 1 ? R.shuffle(Object.values(REG.affixes).filter(a => (a.minDepth || 1) <= depth && (!a.ok || a.ok(REG.archetypes[main])))).slice(0, 1).map(a => a.id) : null;
  const mod = o.mod || {};   // pack variants from deep recipes: { scale, hpMul, dmgMul, speedMul, prefix, affix }
  if (o.elite === 2) { const [px0, py0] = place(); const m = spawnMonster(main, px0, py0, { elite: 2, rng: R, instant: o.instant, el: o.el }); if (m) { m.pack = packId; out.push(m); } }
  for (let i = 0; i < n * (mod.count || 1); i++) {
    const [px0, py0] = place(), champ = o.elite === 1 && i < 3 + (R() * 2 | 0);
    const m = spawnMonster(i % 3 === 2 ? second : main, px0, py0, { elite: champ ? 1 : 0, affixes: champ ? affixes : !champ && mod.affix && (!REG.affixes[mod.affix].ok || REG.affixes[mod.affix].ok(REG.archetypes[i % 3 === 2 ? second : main])) ? [mod.affix] : null, rng: R, instant: o.instant, el: o.el, scale: mod.scale, hpMul: mod.hpMul, dmgMul: mod.dmgMul });
    if (m) { m.pack = packId; m.homeX = px0; m.homeY = py0; out.push(m); if (champ && !out.some(q => q.packLead)) m.packLead = true; if (mod.speedMul) m.speed *= mod.speedMul; if (mod.prefix && !champ) m.name = TX('monsters.variant.name', { variant: mod.prefix, monster: m.name }); if (mod.scale && mod.scale > 1) m.mass *= mod.scale * mod.scale; }
  }
  return out;
}
spawnPack.n = 0;

/* ---------- the stress test's crowd: husks, skeletons, knights, slimes and wisps ---------- */
const HUSK_COLORS = [
  { skin: '#8fa38a', hair: '#3a3f38', cloth: '#5b4a3c', pants: '#3d3530', boot: '#2c2622', belt: '#7a6a4a', cape: '#4a3a5a', capeIn: '#2c2236' },
  { skin: '#9a9a7a', hair: '#403a30', cloth: '#4a5a4c', pants: '#35302c', boot: '#2a2420', belt: '#6a5a3a', cape: '#5a3a30', capeIn: '#32201a' },
  { skin: '#7f9a9a', hair: '#303a3f', cloth: '#5a4a5a', pants: '#302a36', boot: '#221e26', belt: '#6a6a7a', cape: '#3a4a5a', capeIn: '#202a36' }
];
def('archetypes', 'husk', { name: TX('monster.husk.name'), tags: ['undead', 'melee'], minDepth: 1, weight: 14, hp: 30, dmg: 9, speed: 29, r: 5, xp: 9, head: 28,
  rig: { weapon: null, hunch: .4, lean: .18, stride: 5, swing: 2.5, speedRef: 40, armLower: 5.6, headR: 3.2, eyeGlow: '#ff6a3d' }, palettes: HUSK_COLORS,
  ai: 'melee', attacks: [{ move: 'claw', dmg: 1 }, { move: 'haymaker', dmg: 1.3, kb: 140 }, { move: 'hook', dmg: 1 }] });
def('archetypes', 'skeleton', { name: TX('monster.skeleton.name'), tags: ['undead', 'melee'], minDepth: 1, weight: 12, hp: 24, dmg: 10, speed: 34, r: 5, xp: 10, head: 28,
  rig: { build: 'skeleton', bladeLen: 9 }, palettes: [
    { bone: '#d8cfb4', cloth: '#2c2434', belt: '#5a4a38', metal: '#b3b8c0', metalDk: '#636872', hilt: '#6a5038', cape: '#3a3040', capeIn: '#1e1826' },
    { bone: '#c2c7ae', cloth: '#26303a', belt: '#4a4034', metal: '#8f9a96', metalDk: '#525a58', hilt: '#5a4430', cape: '#2a3a3a', capeIn: '#161e20' }], elKeys: ['cloth'],
  ai: 'melee', attacks: [{ move: 'slash' }, { move: 'overhead', dmg: 1.3 }, { move: 'thrust' }] });
def('archetypes', 'knight', { name: TX('monster.knight.name'), tags: ['undead', 'melee', 'armored'], minDepth: 2, weight: 7, hp: 56, dmg: 14, speed: 22, r: 6, xp: 18, head: 30, mass: 2, armor: 12, stance: 'ready',
  rig: { build: 'bulky', armor: true, sleeves: 'long', hat: { style: 'helmet', color: '#737c90' }, speedRef: 45 },
  palettes: ['#7a2e34', '#2e4a78', '#3f5a3a'].map(t => ({ cloth: t, pants: '#34303c', boot: '#2a2630', belt: '#6a5030', trim: '#d0a85a', metal: '#b9c1cf', metalDk: '#687488', skin: '#d6a58a', hair: '#3a2a22', cape: E.shade(t, -.2), capeIn: E.shade(t, -.45) })),
  ai: 'melee', attacks: [{ move: 'overhead', dmg: 1.3, kb: 160 }, { move: 'bash', dmg: 1, kb: 200 }, { move: 'thrust' }] });
const SLIME_PARTS = [{}, {}, { horns: true }, { ears: 'cat' }, { wings: true }];
def('archetypes', 'slime', { name: TX('monster.slime.name'), tags: ['beast'], minDepth: 1, weight: 10, hp: 20, dmg: 7, speed: 30, r: 6, xp: 7, head: 16, body: 'blob', ai: 'pouncer',
  blob: { R: 6.2 }, palettes: [{ dk: '#6d2658', base: '#c95f9a', lt: '#f5a3cc' }, { dk: '#1e5a3a', base: '#4fb86a', lt: '#b8f0c0' }, { dk: '#1e4a86', base: '#4f98e0', lt: '#b8dcff' }], elKeys: ['base', 'lt'],
  onSpawn(m, o) { if (!o.blob) Object.assign(m.blob.o, rnd.pick(SLIME_PARTS)); } });
def('archetypes', 'wisp', { name: TX('monster.wisp.name'), tags: ['spirit', 'ranged'], minDepth: 1, weight: 7, hp: 14, dmg: 8, speed: 30, r: 5, xp: 8, head: 10, body: 'wisp', ai: 'orb', flies: true, el: 'void', stagger: true,
  shot: { every: 2.5, speed: 95, dmg: .9 } });

/* ---------- a few elite affixes (more live in the monster content files) ---------- */
def('affixes', 'hasted', { name: TX('affix.hasted.name'), color: '#8affc8', minDepth: 1, apply(m) { m.speed *= 1.45; }, update(m, dt) { if (Math.random() < dt * 6) P.add({ kind: 'dust', x: m.x, y: m.y, z: 2, vz: 6, max: .3, size: 1.2, color: '#8affc8' }); } });
def('affixes', 'stoneskin', { name: TX('affix.stoneskin.name'), color: '#b8b0a0', minDepth: 2, apply(m) { m.armor += 40 + m.level * 6; m.mass *= 2; m.dmgTaken = .7; } });
def('affixes', 'vampiric', { name: TX('affix.vampiric.name'), color: '#d83a5a', minDepth: 3, onHit(m) { m.hp = Math.min(m.maxHp, m.hp + m.maxHp * .08); P.glints(m.x, m.y, 18, 3, '#ff5a7a'); } });
