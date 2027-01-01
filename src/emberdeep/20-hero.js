/* =============================================================================
 * THE HERO  (the stress test's swordsman: teal tunic, red cape, dark hair)
 * One action at a time (a skill's swing, a leap, a cast, a stagger). An ACTION is
 *   { name, t, update(dt) -> keep going?, rig: { fields merged into rig.update }, moveK (movement while busy, 0..1),
 *     cancel: true (a dodge may cut it short), face: angle | null (hold this facing), z (lift for leaps), ghost,
 *     free: true in the follow-through (a skill may start; moving ends it unless moveCancel: false), hold (a channel),
 *     end(swapped): puts back what the action took (a keg, a blade, a rope); called however it ends, and for every hero as a place is left }
 * What others need to know of an action it says itself, by a flag, so that nobody goes by its name (a new action works with the leash, the
 * water, a shared world, the clips and the autopilot as it stands):
 *   collide: false  he is held over the void or on a way of his own: no wall and no lip moves him, no portal is opened from it
 *   placed: true    his place is the action's own work, the walls as they are (a launch, a drop-in, an execution). Of either (actPlaced) the leash, the
 *                   water and a shared world's correction let him be
 *   leash(dx, dy)   placed as he is, the party's leash holds him all the same (86-party.js: one screen has them all) and says here by how much it has put him back: whom he has hold of comes with him (EXE_tied, 23-executions.js)
 *   swims: true     he is in deep water; arrives: true: he drops in; felled: true: he has been knocked off his feet
 *   frail: true     any blow ends it, however light (a held use, the raise: 17-hands.js); without it only a heavy one (heroReact); interrupt: false: not
 *                   even that, only one that knocks him off his feet
 *   slots: true     a slot's press goes to the action (it reads h.slotQ: a keg is thrown, he comes up from a lip), never to the skill; outs(i): of one that
 *                   another skill may go off out of (a guard, a shield ridden): slot i's does so now, true if it has
 *   use(h)          what the use button does in it: [the prompt's line, its word, the press (null: it is held)], or null: nothing now
 *   holds           what he has in his hands (a keg, a foe); aims(h): where it would go: [x, y]
 *   keepsPose: true a panel in town holds him where he was, even through a change of clothes (his hands on a hammer, a mug or another's hand)
 *   takes(hit, amt) what a blow on him meets first (a foe held up before a bone, a guard): what is left of amt for him, 0 for nothing
 *   tall: true      he is on or over another body: in a steep view he is drawn as high off the floor as figures are tall there (MOV_drawZ; foeTall is a monster's)
 *   clear: true     whoever stands before him and what he holds, as the screen has it, is seen through meanwhile (a finisher, a throw: EXE_clears, 23-executions.js)
 *   fresh: true     while it is free a key pressed now starts a skill, one that is only held down does not (a finisher from its blow on: 23-executions.js)
 *   unsaid: true    its prompt is for the touch Use button alone, and no line stands at the foot of the screen (the foe itself, a ring on the floor say it)
 *   atUse, k        the use he is at (17-hands.js), and how far he has come with it (0..1); toUse: the one he has pressed for, before that is a tap or a hold
 *   dodges: s       it is a dodge, as a roll is, for so many seconds more (24b-step-and-blade.js; heroDodges): over .1 a blow it carries him through is a perfect
 *                   one, over 0 what a roll breaks as it goes through, it breaks. A roll itself is no action: h.dodgeT says the same of it
 *   through: true   he goes between whoever stands in his way: no foe is shoved by him (updateFoes), so none is herded along before him
 *   dives(h)        may a skill's press be a dive out of it now (24b): an arc, a rope, a line
 * and since: when it began (the world's clock, startAction's): a press that has waited longer was not made in it
 * A skill press that finds him busy waits in a one-deep queue (h.slotQ) for half a second.
 * Skills return actions (see 25-skills-core.js). Gear changes the rig: colors, helm, armor, cape, blade.
 * Its words are lines (20-hero.lines.json: hero.*; DESIGN.md, Words).
 * ============================================================================= */
const HERO_LOOK = {   // the classic look: every piece of gear may override parts of it
  outfit: 'tunic', hair: 'short', sleeves: 'short', armor: false, hat: null, weapon: 'sword', bladeLen: 11, cape: { len: 6, width: 5, seg: 2.5 },
  colors: { skin: '#f1c7a0', hair: '#2e2230', cloth: '#2f8f86', pants: '#3b3552', boot: '#6a4128', belt: '#e0a84a', cape: '#c8452f', capeIn: '#7a2622', metal: '#dce8f1', metalDk: '#7f93ab', hilt: '#e8b04e', glove: null, trim: null }
};
// The same defaults fill in the fields an older slot did not yet have, even when packing a guest's
// inventory without bringing that hero into play (18a-saves.js).
function heroStart(profile) {
  return { pts: { skill: 1, passive: 0 }, gear: {}, bag: [],
    skills: Object.fromEntries(profile.skills.map(id => [id, { rank: 1 }])), slots: profile.skills.concat([null, null, null, null, null, null]).slice(0, 6) };
}
function makeHero(save, identity = CHAR.selected) {
  const character = characterId(save ? save.character || identity : identity), profile = CHARACTERS[character];   // (18-characters.js)
  const h = {
    character,
    team: 'hero', x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, r: profile.r || 4.5, facing: -Math.PI / 2, aim: -Math.PI / 2, alive: true, st: {}, res: {}, armor: 0, head: profile.head || 26, mass: 1.6,
    level: 1, xp: 0, gold: 0, ...heroStart(profile),
    tree: [], potions: 3, potionT: 0, healT: 0, healRate: 0, act: null, cds: {}, inv: 0, hurtT: 0, flash: 0, dodges: 2, dodgeT: 0, dodgeRe: 0, dodgeDir: 0, buffs: [], powers: [],
    dead: false, deadT: 0, lastGhost: 0, idleT: 0, cheerT: 0, stats: {}, maxDepth: 1, unlocked: [1], seenMech: [], kills: 0
  };
  if (save) Object.assign(h, save, { st: {}, act: null, cds: {}, buffs: [], alive: true, dead: false });
  h.character = character;
  if (profile.init) profile.init(h);
  h.react = heroReact; h.onDie = heroDie; h.onDodgedHit = heroDodgedHit; h.onBeforeHit = heroBeforeHit;
  h.hp = undefined; h.ember = undefined;
  computeStats(h); h.hp = h.maxHp; h.ember = h.maxEmber; h.potions = Math.min(h.potions, h.maxPotions); h.dodges = h.maxDodge;
  dressHero(h);
  return h;
}
/** the look from gear: each item's `look` merges over the classic look (and over the character's own, its spec's `look`) */
function heroLook(h) {
  const L0 = JSON.parse(JSON.stringify(HERO_LOOK)), own = characterOf(h).look;
  if (own) for (const k in own) if (k === 'colors') Object.assign(L0.colors, own.colors); else L0[k] = JSON.parse(JSON.stringify(own[k]));
  for (const slot of ['legs', 'boots', 'gloves', 'chest', 'cloak', 'helm', 'weapon']) {
    const it = h.gear[slot]; if (!it || !it.look) continue;
    const lk = it.look;
    for (const k in lk) if (k === 'colors') { const c = Object.assign({}, lk.colors); if (slot !== 'weapon' && c.metal) { c.plate = c.plate || c.metal; delete c.metal; delete c.metalDk; } Object.assign(L0.colors, c); } else if (k !== 'glow' && k !== 'smear') L0[k] = lk[k];
  }
  const w = h.gear.weapon; L0.el = w && w.el || 'phys';
  return L0;
}
/** What must keep its grip through a talk, a panel or a change of clothes in town (townLife, 90-scenes). */
function heroKeepsPose(h) { return ED.mode === 'town' && !MOV.off && ED.heroes.includes(h) && (h.act?.keepsPose || (ED.L && TRO_inHand(ED.L, h))); }
function dressHero(h) {
  const lk = heroLook(h), old = h.rig;
  h.look = lk;
  const rig = charRig(h, lk);   // the character's body (18-characters.js): a Humanoid dressed from his gear by default
  if (old && old.constructor === rig.constructor && heroKeepsPose(h)) {
    // A temper or a swap in the bag: put the new clothes on the posed body. The weapon stays at his hip if it was there.
    const hidden = h.act?.sheath; if (hidden) MOV_sheathe(h, h.act, false);
    old.o = rig.o; old.C = rig.C;
    if (hidden) MOV_sheathe(h, h.act, true);
  } else {
    h.rig = rig; if (old) rig.update(0, { x: h.x, y: h.y, z: h.z, facing: h.facing });
  }
  const w = h.gear.weapon; h.smear = (w && w.look && w.look.smear) || EL(lk.el).smear;
}

/* ---------- actions ---------- */
function startAction(h, act) {
  if (h.act && h.act.end) h.act.end(true);
  act.t = 0; act.since = game.time; h.act = act; return act;
}
function endAction(h) { if (h.act && h.act.end) h.act.end(false); h.act = null; }
/** is his place the work of his action a (flags collide, placed) */
const actPlaced = a => !!a && (a.collide === false || !!a.placed);

/* ---------- xp, levels, gold ---------- */
function gainXp(h, n) {
  if (!h.alive) return;
  n *= (1 + (h.stats.xpGain || 0) / 100) * DIFF.xp;
  h.xp += n;
  let up = 0;
  while (h.xp >= SCALE.xpNeed(h.level)) {
    if (up >= 50) { h.xp = SCALE.xpNeed(h.level) - 1; break; }   // (a safety net: no kill is worth more than 50 levels)
    h.xp -= SCALE.xpNeed(h.level); h.level++; h.pts.skill += TUNE.skillPts; h.pts.passive += TUNE.passivePts; up++;
    computeStats(h);
    BUS.emit('heroLevel', { lvl: h.level, h });
  }
  // a level-up is a second wind, not a free full heal (every boss gave two or three levels, so the depth after it began
  // at full life): a third of his life back and a full ember pool, once however many levels the kill gave
  if (up) { h.hp = Math.min(h.maxHp, h.hp + h.maxHp * TUNE.levelHeal); h.ember = h.maxEmber; levelUpFx(h, up); SAV_changed(h); }
}
/**
 * The level-up: he throws his arms up (cheer, shouting) inside a column of golden light that shoots up from his feet
 * and thins toward the top, motes spiral up around him, two rings roll out and "LEVEL n" pops out BESIDE him (over his
 * head it sat on the notice feed and hid him). It is short (under a second): fights go on through it.
 * The column is three faint additive shafts (never a solid bar: he must stay visible inside it), sized by the zoom.
 */
function levelUpFx(h, up = 1) {
  sfx('powerup'); if (!heroSeat(h)) notify(levelUpText(h.level, up, up), '#ffe070', 3, { lv: { lvl: h.level, sk: up, pa: up } });   // (lv: the feed folds level-ups from it; a seat's level pops beside him and his plate marks his points)
  h.cheerT = .75; P.glints(h.x, h.y, 16, 10, '#ffe070', 18); P.ring(h.x, h.y, 4, 34, '#ffe070', .4);
  const sd = game.view.screenDirToGround(1, 0), sl = Math.hypot(sd[0], sd[1]) || 1;   // the ground direction that reads as screen-right
  P.text(h.x + sd[0] / sl * 20, h.y + sd[1] / sl * 20, (h.head || 26) * .7, CAPS(TX('hero.level', { level: NUM(h.level) })), '#ffe070', { bounce: true });
  let ring2 = false;
  FX.visual(.85, (r, u) => {
    const zm = r.view.zoom || 1, grow = E.ease.outCubic(Math.min(1, u * 6)), a = u < .15 ? 1 : 1 - (u - .15) / .85, x0 = h.x, y0 = h.y;
    r.queue(x0, y0, 0, g => {
      const [x, y] = r.w(x0, y0, 0), [, ty] = r.w(x0, y0, 70 * grow), H = y - ty; if (H < 1) return;
      px.glow(g, 1);
      for (const [w, c, k] of [[5.5, '#ff9a3a', .1], [3.2, '#ffd36a', .16], [1.1, '#fff6d0', .3]]) {   // wide and faint to narrow and bright
        const W = Math.max(1, Math.round(w * zm));
        for (let i = 0; i < 5; i++) { const b0 = Math.round(ty + H * i / 5), b1 = Math.round(ty + H * (i + 1) / 5); px.blend(g, a * k * (.25 + .75 * i / 4), 'add', () => px.rect(g, x - W, b0, 2 * W, b1 - b0, c)); }   // it thins toward the top
      }
      r.glowDisc(g, x, y, 6 * zm * grow, '#ffd36a', .2 * a * a);
    }, { emissive: true, bias: -.6 });
    L.add(x0, y0, 20, 110, 1.3 * a, { color: '#ffd36a' });
  }, (f, dt) => {
    if (f.t < .55 && Math.random() < dt * 40) { const an = f.t * 9 + Math.random() * .6, rr = 7 + Math.random() * 3; P.add({ kind: 'ember', x: h.x + Math.cos(an) * rr, y: h.y + Math.sin(an) * rr, z: 2 + Math.random() * 6, vx: -Math.sin(an) * 18, vy: Math.cos(an) * 18, vz: 45 + Math.random() * 25, drag: 1.2, max: .8, color: Math.random() < .5 ? '#ffe070' : '#fff6d0' }); }   // motes spiral up around him
    if (!ring2 && f.t > .18) { ring2 = true; P.ring(h.x, h.y, 3, 50, '#fff0b0', .45); P.glints(h.x, h.y, 30, 8, '#fff6d0', 14); }
  });
}
/** the level-up's notice: 'LEVEL 7  •  +1 SKILL POINT  +1 PASSIVE POINT' for hero level lvl and the skill and passive
 *  points it gave (none: the level alone). The notice feed (60-ui-core.js) folds level-ups into one line with it, from the
 *  notice's lv ({ lvl, sk, pa }), never from its text. A count's sign is in its value ({points}: '+1', one run right to
 *  left), its plural form from count */
const levelUpText = (lvl, sk, pa) => CAPS(TX('hero.level', { level: NUM(lvl) }) + (sk || pa ? '  •  ' + TX('hero.points.skill', { count: sk, points: '+' + E.lang.num(sk) }) + '  ' + TX('hero.points.passive', { count: pa, points: '+' + E.lang.num(pa) }) : ''));
function gainGold(h, n) { h.gold += n; BUS.emit('gold', { n, h }); }

/* ---------- getting hurt ---------- */
// every hit shows: a flash, a wince and a stagger; big hits (kb >= 200 or a slam) knock him down for a moment
function heroReact(hit) {
  const h = this;
  h.hurtT = .22; h.flash = .06; h.inv = Math.max(h.inv, TUNE.hurtInv); h.hitN = clamp(.35 + 4 * (hit.dmg || 0) / (h.maxHp || 1), .35, 1); h.hitT = .3;
  const ang = hit.ang !== undefined ? hit.ang : (hit.src ? angTo(hit.src, h) : 0);
  h.hitA = ang + Math.PI;
  if (hit.ang !== undefined || hit.src) knock(h, ang, hit.kb === 0 ? 0 : Math.min(260, (hit.kb || 60) + 60), 0);   // a sourceless hit (lava, a trap tick) has no direction to shove him in
  game.freeze(.05); shake(3); P.sparks(h.x, h.y, 12, 10, ang + Math.PI, { color: '#ff7a6a' });
  sfx('hurt', { vol: .6 });
  if (hit.hold && HLD_takes(h, hit.src, hit.hold)) { /* (it has him in its arms: 34a-holds.js) */ }
  else if ((hit.kb || 0) >= 200 || hit.knockdown) knockDown(h, hit.knockdown === 'long' || (hit.src && hit.src.boss) ? .9 : .45);   // a quick fall from trash, a long one from bosses
  else if (h.act && h.act.cancel !== false && h.act.interrupt !== false && (hit.dmg || 0) > h.maxHp * .12) endAction(h);
  BUS.emit('hurt', { tgt: h, hit, dmg: hit.dmg });
}
/** knocked flat: he turns to the blow and falls back from it ('down'), lies a moment, gets up (invulnerable while
 *  down). The body holds that facing on the floor (it no longer swings round after the cursor). A quick fall: the body
 *  hits the floor in ~0.16 s, lies until t, then gets up through the engine's get-up (E.ACTIONS.getUp: he sits up, comes
 *  to one knee and stands, ~0.45 s), and from 60% of t a dodge cuts it short: a tech roll straight off the floor. (A full
 *  second flat from a trash monster read as sluggish.) The hero's moves (24-moves.js): the blow throws him off his feet,
 *  a short hop with the shove (MOV_hop, TUNE.knockHop), and once he is up he blinks, untouchable for TUNE.hurtInv
 *  (MOV_mercy); a move that keeps him off the floor takes the blow as a flinch (noDown). With ?moves=off: as before */
function knockDown(h, t = .45) {
  if (h.act && h.act.noDown) return;   // (afloat or hanging: a flinch only: 24-moves.js)
  if (!MOV.off) { heroKnocked(h, t); return; }   // (by the side he was struck on: 24d-hero-falls.js)
  const f = h.hitA !== undefined ? h.hitA : h.facing; h.facing = f;
  let up = null, z = 0, vz = MOV_hop(h);   // (thrown off his feet: the hop's speed; 0 with ?moves=off, or with a low wall along the shove)
  startAction(h, { name: 'down', felled: true, cancel: false, moveK: 0, face: f, z: 0, rig: { down: 1 }, update(dt) {
    this.t += dt; this.cancel = this.t >= t * .6; h.inv = Math.max(h.inv, .2);
    if (vz || z > 0) { vz -= 520 * TUNE.gravity * dt; z = Math.max(0, z + vz * dt); if (!z) vz = 0; this.z = z; this.rig = { down: 1, hurt: z > 0 }; }   // (in the air he flinches; down, flat)
    if (this.t < t) return true;
    if (!up) { up = new E.Action('getUp', { body: h, speed: 1.8 }); up.update(.22 / 1.8); }   // (he already lies flat: from its 'sit')
    const going = up.update(dt); this.rig = up.rigState(); if (!going) MOV_mercy(h); return going;
  } });
}
/** the killing blow has weight: a long hard stop, a red flash, a heavy shake, then the world crawls (slow motion for a
 *  second) while the camera pushes in on him as he staggers, his knees give and he topples. The body stays in view
 *  (drawHero no longer fades it) under the YOU DIED panel. In a party only the last hero's fall stops the world (and the
 *  camera, which holds everyone, never pushes in): DESIGN.md, Several heroes */
function heroDie(hit, st) {
  const h = this; heroDiesBy(h, hit || {}, st);   // (how he goes down, and lies: 24d-hero-falls.js)
  if (h.act) endAction(h); h.dead = true; h.deadT = 0; h.deadAt = wallClock(); h.act = null; h.vz = h.lies && h.lies.thrown ? h.vz : Math.min(0, h.vz || 0); h.dodgeT = 0; h.slotQ = null;   // killed in the air (a leap, a roll): he falls from there
  P.bits(h.x, h.y, 8, 20, [h.look.colors.cloth, h.look.colors.cape, h.look.colors.skin]);
  P.sparks(h.x, h.y, 14, 18, h.hitA !== undefined ? h.hitA + Math.PI : null, { color: '#ff6a5a', hot: '#fff0d0' }); P.ring(h.x, h.y, 3, 30, '#ff6a5a', .45);
  sfx('die'); sfx('thud', { vol: .7, pitch: .6 });
  h.deathZ = 0;
  const last = PTY_lastDown(h), party = ED.heroes.length > 1;   // (with friends still standing the music and the world go on: he can be raised, 86-party.js)
  if (last) A.music(null);
  if (!ED.demo && last && !ED.net) {   // (online the world waits for nobody's fall: 98-net.js)
    HITSTOP.hard(.07); shake(7); game.flash('#ff3a2a', .22, .55); slowMo(.3, 1.4, 'death');   // (the stop is game time: under the slow motion it holds ~0.25 s)
    if (!party) h.deathZ = game.zoom;   // the push-in starts from wherever the player had the camera (a party's frame keeps the zoom)
  }
  if (!last) BUS.emit('heroFall', { h, hit });
  BUS.emit('heroDie', { h, hit });
}
/** is he in the first moments of a dodge, when a blow that goes through him or past him is a perfect one: of a roll, or of an action that stands for one (its flag dodges); fresh 0: in one at all */
const heroDodges = (h, fresh = .1) => h.dodgeT > fresh || (!!h.act && h.act.dodges > fresh);
/** evasion: a chance to sidestep a hit entirely */
function heroBeforeHit(hit, amt) {
  const a = this.act; if (a && a.takes && !((amt = a.takes(hit, amt)) > 0)) return 0; if (this.SHD_on && !((amt = SHD_stops(this, hit, amt)) > 0)) return 0;   // (what he does, then a Bulwark's shield on his arm: 31a-taken-shield.js)
  const ev = (this.stats.dodge || 0) / 100;
  if (ev > 0 && Math.random() < Math.min(.6, ev)) { P.text(this.x, this.y, 30, CAPS(TX('hero.evade')), '#bff6ff'); return 0; }
  return amt;
}
function heroDodgedHit(hit) {
  const h = this;
  if (heroDodges(h) && !h.perfectT && hit.src && hit.src.team === 'foe') {   // dodged right through a strike: time slows for everyone else
    h.perfectT = 1.1 * TUNE.perfectSlow; if (TUNE.perfectSlow > 0) slowMo(.35, 1.1 * TUNE.perfectSlow, 'perfect'); sfx('warp', { vol: .6 }); heroNote(h, CAPS(TX('hero.perfect_dodge')), '#8fe3ff', 1.5);
    P.ring(h.x, h.y, 4, 40, '#8fe3ff', .4); if (!PTY_quiet('perfect')) game.flash('#8fe3ff', .15, .5);   // (a flash is the whole screen's: a party sees his ring)
    BUS.emit('perfectDodge', { h, hit });
  }
}
/**
 * The near miss: a blow that goes off in the first moments of a roll, where he stood when he rolled (or within ~16
 * units of it, or of where he is now), is a perfect dodge too, though it never touches him: rolling AWAY from a blow is
 * what most players do, and it used to count for nothing. gap(x, y) = how far a point is outside the blow's reach
 * (<= 0: inside it). Called for monster swings (the melee AI's m.atk, from the hero's own step), every hostile telegraph
 * as it fires and hostile bolts that fly past (10-combat.js), and any module's BUS.emit('foeStrike', { src, x, y, r })
 * for attacks of its own.
 */
function heroNearMiss(src, gap) { for (const h of ED.heroes) heroNearMissOf(h, src, gap); }   // (each hero: a blow near two rolling heroes is a near miss for both)
/** the near miss for one hero (a shot that flew past him: 10-combat.js) */
function heroNearMissOf(h, src, gap) {
  if (!h || !h.alive || !heroDodges(h) || h.perfectT) return;
  if (Math.min(gap(h.x, h.y), h.dodgeX === undefined ? 99 : gap(h.dodgeX, h.dodgeY)) - h.r > 16) return;
  heroDodgedHit.call(h, { src: src && src.team ? src : { team: 'foe' }, near: true });
}
BUS.on('foeStrike', e => { if (ED.heroes.length && e) heroNearMiss(e.src, (x, y) => Math.hypot(e.x - x, e.y - y) - (e.r || 0)); }, 'global');
/** the melee AI's swings (m.atk, an E.Attack) that turn active near him while he rolls: a blow's reach is its body plus
 *  a dozen units, within its swing arc */
function heroNearSwings(h) {
  eachEnemy('hero', h.x, h.y, 90, m => {
    const A = m.atk; if (!A || A.phase !== 'active' || A.t > .12 || A._near) return; A._near = true;
    heroNearMiss(m, (x, y) => Math.abs(E.angDiff(m.facing, Math.atan2(y - m.y, x - m.x))) < 1.5 ? Math.hypot(x - m.x, y - m.y) - m.r - 12 * (m.scale || 1) : 99);
  });
}

/* ---------- the per-step controller ---------- */
// Each playable identity supplies movement and dodge timing (18-characters.js).
// The aim: the mouse, the right stick (a DualSense's gyro fine-tunes it: 97-rumble.js DS_aim), else the way he runs.
// The aim assist (Controls: a controller's and the keyboard's, CONTROL.aimAssist; on touch the player's Touch assists,
// input.assist): standing still he turns to the foe nearest ahead, and targeted skills take it. On touch the aim also
// leans, while he runs, onto the foe nearest the way he runs (E.assist.aim). A mouse aims where it points
/** from the side the mouse has no depth: over a foe (or a rival) it means him, wherever he stands into the picture or out of it, the one nearest his line first; over nobody the point of the line under it, m */
function sideAim(h, m) {
  const v = game.view, I = heroKeys(h); if (!v.isSide || !m || !I) return m; const V0 = SPL.on ? game.viewports[SPL_viewOf(h)] : null, o = V0 ? SPL_offset(V0) : [game.screen.ix, game.screen.iy], p = UI_hud(I.mouse.cx, I.mouse.cy); let best = null, bd = 1e9;
  for (const f of ED.foes.filter(aimable).concat(rivalsOf(h))) { const q = v.p(f.x, f.y, f.z || 0), s = v.scale, dx = Math.abs(q[0] - p[0] - o[0]), up = q[1] - p[1] - o[1], d = Math.abs(f.y - h.y) + dx; if (dx < (f.r || 6) * s + 9 && up > -6 && up < 34 * s && d < bd && game.r.shows(f.x, f.y, f.z || 0, 16, V0 ? V0.cut : undefined)) { bd = d; best = f; } }   // (V0.cut: his own half's line on a split screen; the renderer's is the last one drawn)
  return best ? [best.x, best.y] : m;
}
function heroAim(h, dt = 1 / 60) {
  const inp = heroInput(h), view = game.view;   // h.bot: the autopilot drives a virtual input (93-autopilot.js); a seat his player's (19-heroes.js)
  const mv = h.picks ? [0, 0] : inp.move(), md = inp.worldMove ? inp.worldMove.slice() : view.screenDirToGround(mv[0], mv[1]), soft = RST_softly(h); if (soft < 1) { md[0] *= soft; md[1] *= soft; } const mlen = Math.hypot(md[0], md[1]);   // (picks: he picks on the wheel of feelings by the way he pushes: 89-feelings.js. soft: he creeps, by a key: 33a-at-rest.js)
  const touch = !h.bot && inp.lastDevice === 'touch', assist = h.bot || (touch ? inp.assist : CONTROL.aimAssist);
  let aimA = null, tgt = null;
  if (inp.aimSource === 'bot' && inp.aimAt) { tgt = inp.aimAt; aimA = Math.atan2(tgt[1] - h.y, tgt[0] - h.x); }
  else if (inp.aimSource === 'mouse') { const m = sideAim(h, SPL.on ? SPL_mouseGround(h) : game.mouseGround()); if (m) { tgt = m; if (Math.hypot(m[0] - h.x, m[1] - h.y) > 3) aimA = Math.atan2(m[1] - h.y, m[0] - h.x); } }
  else if (inp.aimSource === 'pad' && inp.padAim) { const a = h.bot || heroSeat(h) ? inp.padAim : DS_aim(dt, inp.padAim), d = view.screenDirToGround(a[0], a[1]); aimA = Math.atan2(d[1], d[0]); }
  if (!h.bot && !heroSeat(h) && !h.net && !(inp.aimSource === 'pad' && inp.padAim)) DS_aim(0, null);   // (the gyro's fine-tune starts over with the next push of the stick; it is player 1's alone)
  if (aimA === null && mlen > .1) {
    let dx = md[0], dy = md[1];
    if (touch && inp.assist) [dx, dy] = E.assist.aim(h.x, h.y, dx, dy, ED.foes.filter(aimable).concat(rivalsOf(h)), { cone: .6, range: 160 });   // (touch assist: running at a foe aims at it)
    aimA = Math.atan2(dy, dx);
  }
  if (aimA !== null) h.aim = aimA;
  if (!tgt) { const nearest = !assist ? null : nearestEnemy('hero', h.x + Math.cos(h.aim) * 40, h.y + Math.sin(h.aim) * 40, 70); tgt = nearest ? [nearest.x, nearest.y] : [h.x + Math.cos(h.aim) * 60, h.y + Math.sin(h.aim) * 60]; }
  if (!h.bot && assist && inp.aimSource !== 'mouse' && !inp.padAim && mlen < .1) h.aim = Math.atan2(tgt[1] - h.y, tgt[0] - h.x);
  h.tx = tgt[0]; h.ty = tgt[1];
  return { md, mlen };
}
/** the touch standard's hack-and-slash assist (docs/CONTROLS.md): on touch, with Touch assists on (input.assist), the
 *  basic attack swings by itself at a foe in reach, so a thumb stays free for the skills and the dodge. Only a free basic
 *  skill (Blade Dance, Codex's Quillshot, Dan's Reap: the autopilot's own test), never in town, never while a skill
 *  button is held, held back while the stick pulls away from the foe (kiting stays the player's), and never at one a
 *  takedown or an execution would take (one unaware of him, one reeling within USE's reach: those stay the player's). A controller, the
 *  keyboard and the mouse play as before */
function heroAutoBasic(h, md, mlen) {
  if (RTN_pending(h)) return;   // (41b-return.js: leave the catch to the player, whose own attack button can still take it away)
  const i = h.slots.findIndex(id => id && REG.skills[id] && REG.skills[id].kind === 'basic' && !REG.skills[id].cost); if (i < 0) return;
  const id = h.slots[i], S = REG.skills[id], reach = (S.tags || []).includes('proj') ? (S.range || 140) : 22;
  const m = nearestEnemy('hero', h.x, h.y, reach + 30); if (!m || (m.team !== 'foe' && !PTY.vs) || Math.hypot(m.x - h.x, m.y - h.y) - (m.r || 0) > reach) return;
  if (mlen > .1 && md[0] * (m.x - h.x) + md[1] * (m.y - h.y) <= 0) return;
  if (h.act && !h.act.free && h.act.skill !== id) return;
  const k = m.arch ? exeKind(h, m) : null; if ((m.arch && m.arch.takedown && !m.alarmed) || RST_still(m) || (k && (m.boss || EXE_within(h, m, EXE_reach(h, k, m))))) return;   // (one unaware of him, or reeling within USE's reach: a takedown or an execution is the player's, as is a kneeling boss at any range)
  h.aim = angTo(h, m); useSlot(h, i, true);
}
function updateHero(h, dt, o = {}) {
  const inp = heroInput(h), town = !!o.town; SPL.at = h;   // (a split: his shakes are his view's, 88-split.js)
  const profile = characterOf(h), dodgeTime = profile.dodgeTime * TUNE.dodgeTime; STB_step(h, dt);
  if (h.perfectT > 0 && (h.perfectT -= dt / Math.max(.2, game.timeScale)) <= 0) h.perfectT = 0;
  // witch time: after a perfect dodge the world crawls but he keeps close to his own pace (his clock runs fast)
  if (h.perfectT > 0 && game.timeScale < 1 && !h.dead) dt *= Math.min(3, .85 / Math.max(.2, game.timeScale));
  h.inv -= dt; h.hurtT -= dt; h.hitT -= dt; h.flash -= dt; h.cheerT -= dt; h.potionT -= dt;
  for (const k in h.cds) if ((h.cds[k] -= dt) <= 0) delete h.cds[k];
  for (let i = h.buffs.length - 1; i >= 0; i--) if ((h.buffs[i].t -= dt) <= 0) { h.buffs.splice(i, 1); computeStats(h); }
  tickStatus(h, dt);
  if (h.dead) {   // he falls from wherever death found him (mid-leap, mid-roll), then crumples
    h.deadT += dt;
    if (h.deathZ) game.setZoom(h.deathZ * (1 + .3 * E.ease.outCubic(Math.min(1, h.deadT / 1.3))));   // the camera leans in on the fall (a new world entry resets the zoom)
    if (h.z > 0) { h.vz -= 520 * TUNE.gravity * dt; h.z = Math.max(0, h.z + h.vz * dt); if (!h.z) { h.vz = 0; P.dust(h.x, h.y, 0, 6, { speed: 40 }); sfx('thud', { vol: .5 }); } }
    if (FRD_crawl(h, dt)) return;   // (with somebody still standing, his own elbows or a friend's hand: 86a-friends.js)
    const w = MOV_drowned(h), D = w ? null : heroLies(h, dt);   // (slain in deep water he lies in it: 24-moves.js; D: as what slew him has him go down, 24d-hero-falls.js)
    h.rig.update(w ? dt * w.k : dt, h.rigState = Object.assign({ x: h.x, y: h.y, z: h.z, facing: h.facing, pose: h.z > 1 ? null : 'die', air: h.z > 1, hurt: h.z > 1, expr: 'wince' }, D, w && w.rig)); return;
  }
  heroRises(h);
  // regeneration, heal over time (potions)
  const s = h.stats;
  h.hp = Math.min(h.maxHp, h.hp + (s.lifeRegen || 0) * dt + (h.healT > 0 ? h.healRate * dt : 0)); h.healT -= dt;
  h.ember = Math.min(h.maxEmber, h.ember + (TRS_dry(h) ? 0 : s.emberRegen || 0) * dt);
  if (h.dodges < h.maxDodge && (h.dodgeRe -= dt * (1 + (s.dodgeCd || 0) / 100)) <= 0) { h.dodges++; h.dodgeRe = TUNE.dodgeRecharge; }
  const { md, mlen } = heroAim(h, dt), sp = statusSpeed(h);
  // dodge: a quick low dash with invulnerability; it carries him over chasms (he is briefly airborne), or what the room makes of it:
  // over a low wall, off a tall one, along the ice, and a hop back with the stick let go (24b-step-and-blade.js, STB_dodge). A press he cannot
  // honour yet (mid-roll, mid-leap, mid-dash) is kept for a moment and rolls the instant he can: nothing is swallowed
  const escort = DLV_carry(h);
  if (escort) { h.dodgeQ = 0; if (inp.buffered('dodge', .12)) { inp.consume('dodge'); DLV_busy(h, escort); } }
  const canDodge = !escort && h.dodges > 0 && h.dodgeT <= 0 && sp > 0 && (!h.act || h.act.cancel !== false);
  if (!escort && inp.buffered('dodge', .12) && !canDodge && h.dodges > 0) { inp.consume('dodge'); h.dodgeQ = .35; h.dodgeQT = game.time; }   // (a roll pressed mid-roll chains)
  if (!(h.act && h.act.cancel === false) || game.time - (h.dodgeQT || 0) > 1.2) h.dodgeQ = (h.dodgeQ || 0) - dt;   // it waits out a leap or a fall
  if ((inp.buffered('dodge', .12) || h.dodgeQ > 0) && canDodge) {
    const told = h.NET_roll; inp.consume('dodge'); h.dodgeQ = 0; h.slotQ = null;   // (a skill still waiting in the queue gives way to the roll. told: what another device's player says it was: 98-net.js)
    const push = mlen > .1, a = push ? Math.atan2(md[1], md[0]) : h.aim;
    const was = h.act; if (was) endAction(h);
    h.dodgeX = h.x; h.dodgeY = h.y; const way = STB_dodge(h, a, push, told, was); h.dodgeDir = way === null ? a : way; if (way === null) { h.dodgeT = dodgeTime; h.facing = a; h.inv = Math.max(h.inv, dodgeTime + .04); }
    h.dodges--; if (h.dodgeRe <= 0) h.dodgeRe = TUNE.dodgeRecharge;
    P.dust(h.x, h.y, 0, 6, { speed: 40 }); P.ring(h.x, h.y, 3, 14, '#bff6ff', .25); h.rig.kick(-3); sfx('whoosh', { vol: .7 });
    BUS.emit('dodge', { h });
  }
  // skills: the six slots (in town the swing is harmless, and E / click on a person talks instead). A press is
  // buffered; a key HELD keeps the skill going (Diablo style: hold to keep attacking or casting), quietly (no
  // 'not enough ember' spam), and never restarts a channel (its own hold logic runs it)
  // A tap that lands while a longer swing is still busy (a spin, a cleave's wind-up, a leap) is not dropped: it waits in
  // a one-deep queue (the newest press wins) and goes off the moment the action is free, for up to half a second
  if (!town || o.canAct) {
    const fresh = [];
    for (let i = 0; i < 6; i++) if (inp.buffered(SLOT_ACTS[i], .16)) { fresh[i] = true; if (h.exeCur && BRD_strikes(h, i)) { inp.consume(SLOT_ACTS[i]); break; } if (useSlot(h, i)) { inp.consume(SLOT_ACTS[i]); h.slotQ = null; } else if (h.act) { inp.consume(SLOT_ACTS[i]); h.slotQ = { i, t: .5, at: game.time }; } }
    // (it waits out a locked action, a leap in the air, like the dodge's queue, for up to 1.2 s; and it runs before the
    // held keys: a held attack must not starve a tapped skill. Down on the floor or in a fall it is a blow of its own: STB_press, 24b)
    if (h.slotQ && STB_press(h)) h.slotQ = null;
    const q = h.slotQ; if (q && ((h.act && h.act.cancel === false ? 0 : q.t -= dt) < 0 || game.time - q.at > 1.2 || useSlot(h, q.i) || !h.act)) h.slotQ = null;
    for (let i = 0; i < 6; i++) if (!fresh[i] && inp.down(SLOT_ACTS[i]) && !(h.act && h.act.hold) && h.dodgeT <= 0) useSlot(h, i, true);
    if (!h.bot && !town && inp.assist && h.dodgeT <= 0 && !(h.act && h.act.hold) && !SLOT_ACTS.some(a => inp.down(a))) heroAutoBasic(h, md, mlen);
  } else h.slotQ = null;
  // hold-to-channel skills keep running while the key is down
  if (h.act && h.act.hold && !inp.down(SLOT_ACTS[h.act.slot])) h.act.release = true;
  if (inp.pressed('potion')) drinkPotion(h);
  // the current action
  if (h.act) { const k = h.act.speed || 1; if (!h.act.update(dt * k * sp, h)) endAction(h); }
  // moving cuts a recovery short: once an action is free (its follow-through), a push on the stick ends it and he runs
  // at once (combo skills pick their chain up again on the next press). Not a channel, not a locked action, and not an
  // action that says moveCancel: false (a thrown sword still in flight)
  if (h.act && h.act.free && mlen > .1 && h.act.cancel !== false && !h.act.hold && h.act.moveCancel !== false && h.dodgeT <= 0) endAction(h);
  // 'strike': any action whose rig attack enters its active phase (a combo swing, a skill's own attack), once per swing
  { const act = h.act, st = act && act.rig && act.rig.attack, ph = st ? st.phase : null;
    if (act && h.alive && ph === 'active' && act._strikePh !== 'active') BUS.emit('strike', { h, act, spec: st.spec });
    if (act) act._strikePh = ph; }
  const act = h.act;
  if (heroDodges(h) && !h.perfectT) heroNearSwings(h);
  // movement
  if (h.dodgeT > 0) {
    h.dodgeT -= dt; const u = 1 - h.dodgeT / dodgeTime, v = profile.dodgeSpeed * TUNE.dodgeSpeed * h.speedMul * (1 - .5 * u * u);
    h.vx = Math.cos(h.dodgeDir) * v; h.vy = Math.sin(h.dodgeDir) * v; h.z = Math.sin(Math.min(1, u) * Math.PI) * 3 + 2.1;
  } else {
    const slow = act ? (act.moveK === undefined ? .3 : act.moveK) : 1, acc = (h.hurtT > 0 ? 300 : profile.acceleration * TUNE.heroAccel) * dt * (h.traction === undefined ? 1 : h.traction), top = profile.speed * TUNE.heroRun * h.speedMul * sp * (h.speedK === undefined ? 1 : h.speedK) * STB_run(h, dt, md, mlen);   // (a long clear run is a sprint: 24b)
    h.vx = approach(h.vx, md[0] * top * slow, acc); h.vy = approach(h.vy, md[1] * top * slow, acc);
    h.z = act && act.z !== undefined ? act.z : 0;
  }
  // facing: an action may hold it; otherwise turn toward the aim (a quick turn toward a hit when staggered)
  if (act && act.face !== undefined && act.face !== null) h.facing = E.approachAng(h.facing, act.face, dt * 30);
  else if (h.dodgeT > 0) h.facing = h.dodgeDir;
  else if (h.hurtT > 0 && !act && !heroFronts(h)) h.facing = E.approachAng(h.facing, h.hitA, dt * 30);
  else h.facing = E.approachAng(h.facing, h.aim, dt * (act ? 10 : 16));
  const wasX = h.x, wasY = h.y;
  h.x += h.vx * dt * (sp || 0); h.y += h.vy * dt * (sp || 0);
  if (h.drift) { h.x += h.drift[0] * dt; h.y += h.drift[1] * dt; }
  h.traction = undefined; h.speedK = undefined; h.drift = null;   // mechanics set these every step (ice, mud, wind)
  const bx = h.x, by = h.y; if (!(act && act.collide === false) && !MOV_catch(h)) collideUnit(h, MOV_wet(ED.L));   // (an action that owns his place, collide: false, is never pushed; come down on the void he catches the lip; deep water is open to him: 24-moves.js)
  // a wall or a solid thing pushed him back: drop the part of his velocity that points into it, so running into a wall
  // stands him still (no sprint in place, no footsteps) and running along one slides him with a walking gait
  const cx = h.x - bx, cy = h.y - by, cl = Math.hypot(cx, cy);
  if (cl > 1e-3 && h.dodgeT <= 0) { const nx = cx / cl, ny = cy / cl, vn = h.vx * nx + h.vy * ny; if (vn < 0) { h.vx -= vn * nx; h.vy -= vn * ny; } }
  h.idleT = Math.hypot(h.x - wasX, h.y - wasY) > .05 || act ? 0 : h.idleT + dt;
  // the rig: the action's fields over the locomotion state
  const low = clamp(1 - h.hp / h.maxHp / .35, 0, 1);   // how badly hurt he is (0 above a third of his life)
  const rs = { x: h.x, y: h.y, z: h.z, vx: h.vx, vy: h.vy, facing: h.facing, dash: h.dodgeT > 0, hurt: h.hurtT > 0 && !(act && act.rig && act.rig.attack), expr: h.hurtT > 0 ? 'wince' : h.cheerT > 0 ? 'shout' : low > .4 && (game.time + h.x * .01) % 2.8 < .5 ? 'wince' : null };
  if (act && act.rig) Object.assign(rs, act.rig); else if (STB_fast(h) && h.dodgeT <= 0) rs.sprint = rs.gait = true;   // (24b: a sprint in the engine's natural gait, both arms in it)
  heroStruck(h, rs); heroCuts(h, rs);   // (the side a blow came from: 24d-hero-falls.js; at one that lies on the floor he strikes down: 30-foe-falls.js)
  if (!act && h.cheerT > .3 && mlen < .1) rs.pose = 'cheer';
  else if (!act && town && h.idleT > 6) rs.pose = 'hips';   // waiting in town: hands on hips
  // wounded: he hunches and leans as life runs low; idle in a level, he checks his blade now and then
  h.rig.o.hunch = low * .3; h.rig.o.lean = low * .12;
  if (!act && !town && h.idleT > 5 && h.idleT % 9 < 1.4 && !rs.pose) { rs.pose = 'block'; rs.expr = null; }
  RST_creeps(h, rs);   // (near a pack at rest that has not heard him he goes low: 33a-at-rest.js)
  if (town && !MOV.off && (ED.L.emberhold || ED.L.inside === 'tavern')) TRO_carry(h, rs, dt);   // (a Warden’s token goes up as he comes out of the stone, 57e)
  heroManner(h, rs, dt, !!act || h.dodgeT > 0 || !!rs.carryTrophy);   // (a nod, a fist for a level, loot put away: 96-hero-manners.js)
  MOV_lively(h, rs, dt, town, mlen, !!act || h.dodgeT > 0 || !!h.MAN || !!rs.carryTrophy);   // idles, an edge, a beam, out of breath: keys for his body only (24-moves.js; none while an action or a roll has him)
  heroAils(h, rs, dt, md, mlen);   // (what ails him, and what the place does to him: 24e-hero-ails.js)
  // the dodge is the rig's forward roll (state flip: a somersault about the hips, the cape and hair turned with it)
  if (h.dodgeT > 0 && !profile.ownLayers) rs.flip = 1 - h.dodgeT / dodgeTime;
  for (const M of HERO_LEFT) if (M.state) M.state(h, rs);   // (what he carries in his left hand says so of itself: its row, below)
  if (escort) DLV_body(h, escort, rs);
  h.rigState = rs;   // (what the body was told this step: a 52in1 ghost race sends it to the other copies, 98-hub.js hubFrame)
  if (sp === 0) { if (!h.st.freeze || !MOV.off) h.rig.update(dt, rs); }   // (in the ice his body is held as it was caught by a word of its own)
  else h.rig.update(dt * (h.st.chill ? .8 : 1), rs);
  if (profile.ownLayers) return;   // a body that animates its own dodge, potion and wounds (Codex) gets none of the layers below
  if (escort) h.drinkK = rs.drinkRight || 0;   // (the other hand stays on the traveller's knee or in the child's: 54f)
  else if (!(sp === 0 && h.st.freeze)) heroLeftArm(h, dt, rs, rs.pose || h.hurtT > 0 ? 0 : low);   // (the flask, a wound: whose his left arm is, below. A pose or a flinch has the hand; frozen solid, the rig keeps last step's joints and nothing may be added twice)
  // footsteps on the gait: one soft step each time a foot comes down
  const ph = Math.floor(h.rig.phase / Math.PI); if (ph !== h.stepPh) { h.stepPh = ph; if (Math.hypot(h.vx, h.vy) > 30 && h.z < 1 && !(act && act.quiet)) sfx('step', { vol: .35 }); }   // (none afloat: quiet, 24-moves.js)
  if (MOV_capeFree(h, rs, dt, h.rig) && !(rs.frozen > 0) && h.dodgeT <= 0 && !(act && act.rig && act.rig.attack && act.rig.attack.phase === 'active')) settleCape(h.rig, dt, h.hurtT > 0 ? 1 : clamp(1 - Math.hypot(h.vx, h.vy) / 60, 0, 1));   // (not while a move's pose bends him; afloat it lies along his back: 24-moves.js)
}
/** push a unit out of walls and solid things (braziers, pylons, kegs). A unit that is knocked back, airborne or
 *  flying may cross blocked floor (pits, deep water): that is how monsters get knocked into chasms. map: the map as it
 *  meets it (the hero's, its deep water open to him: 24-moves.js MOV_wet); the level's without */
const _probe = { x: 0, y: 0, r: 0, z: 0, step: 2 };
function collideUnit(u, map) {
  const L0 = ED.L; if (!L0 || !L0.map) return; const x0 = u.x, y0 = u.y;
  const flies = u.team === 'foe' && u.air;   // (thrown or launched it goes over what stands lower than it is, a low wall, a keg, and never over the level's rock but by a pad's arc: FOE_ROCK, foeOver, 30-foe-acts.js)
  if (u.team === 'foe' && (u.kbT > 0 || u.air || u.canFly || u.z > 2)) { _probe.x = u.x; _probe.y = u.y; _probe.r = u.r; _probe.z = Math.max(u.z || 0, 4.5); if (flies && !(u.act && u.act.spec.over)) _probe.z = Math.min(_probe.z, FOE_ROCK - 2); L0.map.collide(_probe); u.x = _probe.x; u.y = _probe.y; }
  else (map || L0.map).collide(u);
  if (L0.things) for (const t of L0.things) if (t.solid && !t.dead) { const dx = u.x - t.x, dy = u.y - t.y, m = u.r + t.r; if (dx >= m || dx <= -m || dy >= m || dy <= -m) continue; const d = Math.sqrt(dx * dx + dy * dy); if (d < m && d > .001 && !(flies && foeOver(u, t))) { u.x = t.x + dx / d * m; u.y = t.y + dy / d * m; } }
  if (u.easeT > game.time) { const dx = u.x - x0, dy = u.y - y0, d = Math.hypot(dx, dy); if (d > 3 && MOV_deep(L0, x0, y0)) { u.x = x0 + dx / d * 3; u.y = y0 + dy / d * 3; } }   // (a foe that has just come down in deep water makes for the bank: it is not put there in one step)
}
/** after a spin, lunge or knockback the cape keeps its swing: draw it back toward hanging (from the stress test) */
function settleCape(rig, dt, w) {
  if (!rig.capeL || !rig.o.cape) return;
  const k = Math.min(1, dt * 16 * w), fx = Math.cos(rig.facing), fy = Math.sin(rig.facing), seg = rig.o.cape.seg || 2.5;
  for (const ch of [rig.capeL, rig.capeR]) ch.forEach((n, i) => {
    n.x = lerp(n.x, ch[0].x - fx * i * .5, k); n.y = lerp(n.y, ch[0].y - fy * i * .5, k); n.z = lerp(n.z, ch[0].z - i * seg * rig.o.size, k);
    n.px = lerp(n.px, n.x, k); n.py = lerp(n.py, n.y, k); n.pz = lerp(n.pz, n.z, k);
  });
}
/* ---------- whose his left arm is ----------
 * The Wanderer fights with his right; his left is free, and once the rig has posed him several things want it: the flask, the pain of a wound, whatever he carries in
 * it. They have one owner. What wants the arm says so and bends nothing itself:
 *     def('leftArm', 'lantern', { rank: 30, rate: [8, 6], want: (h, s) => (s.hang || s.hold ? null : s.lantern ? 1 : 0), pose: (h, s, J, o) => [[J.shL[0] + 5, J.shL[1] - 3, J.shL[2] - 2], [-.4, -1, -.2]] });
 *   rank    who has it where two want it: the higher, laid over the lower as it comes and off it as it goes (a wound 10, what he carries 30, a guard 60, the flask 90)
 *   want    (h, s, low) => how much of it, 0 to 1; null: none, and it is gone in .03 s (his hands are needed: a roll, a lip, a keg). s: the state his rig was
 *           told, a ghost's and another player's too, so what it goes by stands there (a key of its own); low: how badly hurt he is
 *   rate    how fast it comes and goes, by the second: [in, out] or one number; ease: the curve of it (E.ease.inOut)
 *   state   (h, s): what goes with it in the state his rig is told, written into s before he is posed (the thing the engine draws in that hand: s.off = 'lantern'); left out: whoever has it says it
 *   pose    (h, s, J, o, k, low) => [where his hand goes, the way his elbow points], in his own frame (ahead, to his right, up). J: his joints, which it may move
 *           first; o: his rig's options; k: how much of it shows
 * A hand a skill has is let go of (a blow of the left or of both, pose 'cast'): in .03 s, and by the blow's strike to the last bit, so what leaves it leaves from
 * where it would have.
 *   heroLeftOf(h)          whose it is now: an id, 'skill', or null (his own)
 *   heroLeftShare(h, id)   how much of it is id's, 0 to 1: a lantern hangs at his belt while the flask has the hand
 * The bodies of their own move their own arms: the same key of the state is the word of a row (def('moves', 'lantern', { state: { lantern: 1 }, gives: 'hand', codex, dan, held }):
 * 18-characters.js, one row a move), which also shows it on the other screens, in the checks and in the gallery, his arm by this. What the engine has him hold in that
 * hand goes where the arm goes. Called once a step after the rig's, for him, a ghost (98-hub.js hubPose) and another player's hero; heroPosed: outside play. */
const HERO_LEFT = [];   // what may want it, the lowest rank first
REG_ON.leftArm = M => { const was = HERO_LEFT.findIndex(q => q.id === M.id); if (was >= 0) HERO_LEFT.splice(was, 1); let i = HERO_LEFT.length; while (i > 0 && HERO_LEFT[i - 1].rank > M.rank) i--; HERO_LEFT.splice(i, 0, M); };
function heroLeftArm(h, dt, s, low) {
  const { J, o } = h.rig, A = h.leftArm || (h.leftArm = { w: {}, k: {}, skill: false }), at = s.attack; if (!J.shL || !J.head) return;
  A.skill = s.pose === 'cast' || !!(at && at.spec && (at.spec.hand === 'L' || at.spec.hand === 'both')); let hand = null, way = null;
  for (const M of HERO_LEFT) {
    const to = A.skill ? null : M.want(h, s, low), was = A.w[M.id] || 0, R = M.rate, w = A.w[M.id] = A.skill && at && at.phase === 'active' ? 0 : approach(was, to || 0, dt * (to === null ? 30 : R.length ? R[to > was ? 0 : 1] : R)), k = A.k[M.id] = (M.ease || E.ease.inOut)(w);
    if (k < .01) continue; if (!hand) { hand = J.handL; way = E.V3.norm(E.V3.sub(J.elbowL, E.V3.lerp(J.shL, hand, .5))); }   // (his own: what the rig has it do)
    const [p, e] = M.pose(h, s, J, o, k, low); hand = E.V3.lerp(hand, p, k); way = E.V3.lerp(way, e, Math.min(1, 3 * k));
  }
  if (hand) [J.elbowL, J.handL] = E.ik3(J.shL, hand, o.armUpper, o.armLower, way);
  h.drinkK = A.k.flask;
}
/** one step of a hero's body in state s outside play (checkRig, the character sheet, the gallery's POSES reel): the body's own, then whose his left arm is, as updateHero and hubPose have
 *  them; own: his character has layers of his own (ownLayers) */
const HERO_POSED = new WeakMap();   // (body -> the stand-in hero his left arm's owner reads: nothing drunk, no wound)
function heroPosed(rig, dt, s, own = false) { rig.update(dt, s); if (own || !(rig instanceof E.Humanoid)) return; let h = HERO_POSED.get(rig); if (!h) HERO_POSED.set(rig, h = { rig, potionT: 0, dodgeT: 0, act: null, dead: false }); heroLeftArm(h, dt, s, 0); }
function heroLeftShare(h, id) { const A = h.leftArm; let n = 0; if (A && !A.skill) for (const M of HERO_LEFT) { n *= 1 - (A.k[M.id] || 0); if (M.id === id) n = A.k[id] || 0; } return n; }
function heroLeftOf(h) { if (h.leftArm && h.leftArm.skill) return 'skill'; let who = null, n = .5; for (const M of HERO_LEFT) { const k = heroLeftShare(h, M.id); if (k >= n) { n = k; who = M.id; } } return who; }
// the flask, over any other animation: up to his mouth, held there while he drinks, and down (he can keep moving and fighting; its curve is the drink's own, so it follows that)
def('leftArm', 'flask', { rank: 90, rate: 16, ease: k => k,
  want(h) { if (h.dodgeT > 0) return null; if (!(h.potionT > 0)) return 0; const u = 1 - h.potionT / .8; return u < .25 ? E.ease.outQuad(u / .25) : u > .8 ? 1 - E.ease.inQuad((u - .8) / .2) : 1; },
  pose: (h, s, J, o) => [[J.head[0] + o.headR * .9, J.head[1] - .6, J.head[2] - o.headR * .45], [-.2, -1, -.4]] });
// a wound: below about a third of his life his free hand presses his left side, and his shoulders and head heave with quick, ragged breaths, deeper the closer he is to death. Any
// action, the roll and the flask take the hand back, and so does whatever is in it
const HERO_HEAVE = { shL: 1, shR: 1, shC: 1, head: 1.2, elbowR: .8, handR: .6 };
def('leftArm', 'wound', { rank: 10, rate: [2.5, 6], want: (h, s, low) => (h.act || h.dodgeT > 0 ? null : !(h.potionT > 0) && !h.dead && low > .1 && !h.rig.o.off && !s.off ? 1 : 0),
  pose(h, s, J, o, k, low) {
    const heave = Math.sin(game.time * (5 + 2 * low)) * (.25 + .35 * low) * k;   // ragged breathing: the upper body rises and sinks
    for (const n in HERO_HEAVE) if (J[n]) J[n] = [J[n][0], J[n][1], J[n][2] + heave * HERO_HEAVE[n]];
    return [[J.hipC[0] + .9, J.hipC[1] - o.hipHalf * 1.3, J.hipC[2] + o.torso * .36], [-.5, -1, -.3]];
  } });
function drawFlask(h, g, ox, oy, view) {
  if (characterOf(h).ownLayers) return;   // (its own body shows the drink)
  if (!(h.potionT > 0) || !h.drinkK) return;
  const hand = h.rigState?.drinkRight ? h.rig.J.handR : h.rig.J.handL;
  const [x, y, dep] = rigScreen(h.rig, hand, ox, oy, view), hd = rigScreen(h.rig, h.rig.J.head, ox, oy, view)[2], z = view.zoom || 1, tilt = h.drinkK;
  if (dep < hd - .5 && Math.hypot(x - rigScreen(h.rig, h.rig.J.head, ox, oy, view)[0], 0) < 4 * z) return;   // hidden behind his head when he faces away
  px.rect(g, x - 1 * z, y - (4 + tilt) * z, 2 * z, 2 * z, '#c8b890'); px.disc(g, x, y - 1 * z, 2.4 * z, '#6a1a2a'); px.disc(g, x, y - 1 * z, 1.8 * z, '#e03a4a'); px.dot(g, x - 1, y - 2 * z, '#ffc0c8');
}
function drinkPotion(h) {
  if (h.potions <= 0 || h.potionT > 0 || h.dead) { if (h.potions <= 0) heroNote(h, CAPS(TX('hero.no_potions')), '#ff8a7a', 1.2); return; }
  h.potions--; h.potionT = .8;
  const heal = h.maxHp * TUNE.potionHeal * (1 + (h.stats.potionHeal || 0) / 100);
  h.hp = Math.min(h.maxHp, h.hp + heal * .35); h.healT = 1.5; h.healRate = heal * .65 / 1.5;
  padSfx('heal'); P.glints(h.x, h.y, 14, 10, '#ff6a7a', 14); P.ring(h.x, h.y, 2, 16, '#ff8a9a', .35);   // (a DualSense's speaker plays it, where the player has it on)
  BUS.emit('potion', { h, heal });
}
/** is the hero standing still and free (for pickups, talk prompts) */
const heroFree = h => h.alive && !h.act && h.dodgeT <= 0;

/** his x-ray: behind a wall, a pillar, a statue, a brazier or a body in the crowd, a checkered cyan silhouette with a solid
 *  pale outline shows where he is (the checker alone read as a faint dither on busy timber and in packs) */
const HERO_XRAY = { color: '#8fe3ff', outline: '#e8fdff', actors: true };
/** while he has somebody in his hands (clear, above): his outline alone, so that the one before him is not painted over with him */
const HERO_XLINE = { color: 'rgba(0,0,0,0)', outline: '#e8fdff', actors: true };
/** afterimages: the dodge leaves blue ones; an action with a ghost color (a lunge, a leap) leaves its own. owner: h keeps
 *  every copy sorted behind the live body (a roll away from the camera left its trail in front of him: a cyan blob) */
function actGhost(h, dodging) {
  if (dodging) return { color: '#62d8ff', life: .2, alpha: .42, owner: h };
  if (h.act && h.act.ghost && game.time - h.lastGhost > .04) { h.lastGhost = game.time; return h.act.dodges === undefined ? { color: h.act.ghost, life: .25, owner: h } : { color: h.act.ghost, life: .2, alpha: .34, owner: h }; }   // (a dodge that is an action: as faint as a roll's)
  return null;
}
function drawHero(h, r) {
  if (!h.rig || (h.act && h.act.armSeat && ED.L.arm && ED.L.arm.match === h.act.armSeat)) return;   // (Varr's table is drawn together, 57c-arm.js)
  const t = game.time, view = r.view, gz = ED.L && ED.L.map ? ED.L.map.groundAt(h.x, h.y, h.r, h.z) : 0, flat = !!(h.act ? h.act.noShadow : h.rigState && h.rigState.swim) || ((h.holdK > .5 ? h.holdZ : h.lipZ) > gz + 1 && MOV_tall(view) > 1.01);   // (flat: no shadow under him, lying in deep water: 24-moves.js, and the gallery's swim; nor hanging from a lip in a steep view, his figure drawn down from it: MOV_drawZ)
  const lean = h.rigState && (h.rigState.push || h.rigState.pull) && h.rig.J && h.rig.J.hipC ? h.rig.worldOffset([h.rig.J.hipC[0], h.rig.J.hipC[1], 0]) : null, sx = h.x + (lean ? lean[0] : 0), sy = h.y + (lean ? lean[1] : 0);   // (leaning into a block or back from it, his shadow under his hips: the playground's crates)
  const W = DWN_look(h, view, r);   // (half in the light, or gone into it: the way down, a portal, the line whoever blinks goes by: 58-way-down.js)
  if (!h.dead && !flat && !(W && W.bare)) r.shadow(sx, sy, 5.5, .55, undefined, gz);
  const seen = !r.viewport || r.visible(h.x, h.y, h.z || 0), ghost = seen && h.dodgeT > 0 && t - h.lastGhost > .04; if (ghost) h.lastGhost = t;   // (an afterimage is left once: in a split by the first view that shows him)
  const V = W ? W.view : view, dz = MOV_drawZ(h, view), fl = h.flash > 0 ? ['#ffe6d8', .3] : W && W.mix > 0 ? [W.color, W.mix] : heroCharred(h) || (ailIce(h) > 0 ? null : statusTint(h));
  const lay = foeAslant(h, V, heroDowned(h) && !flat); if (h.dead && h.lies && !(h.z > 1) && !flat && h.lies.t > .3) foeLiesShadow(h, r, 1, lay);   // (one who lies, turned a little where his head would point straight up the screen: 30-foe-falls.js)
  if (!(W && W.alpha === 0) && !HLD_joined(h, r)) WYS_actor(r, h, dz, (g, ox, oy) => { ailThrough(h, () => { if (!DLV_two(h, g, ox, oy, lay) && !CHG_two(h, g, ox, oy, lay)) h.rig.draw(g, ox, oy, lay); }); if (W && W.cut) W.cut(g, ox, oy, dz); drawFlask(h, g, ox, oy, lay); if (h.drawExtra) h.drawExtra(g, ox, oy, lay); if (h.dead && h.lies && h.lies.ice) FAL_iced(g, ox, oy, Math.ceil(26 * (view.scale || 1.5)), h.lies); },
    { xray: h.act && h.act.clear || DLV_carry(h) ? HERO_XLINE : HERO_XRAY, alpha: (h.dead ? 1 : h.fade !== undefined ? h.fade : MOV_alpha(h)) * (W ? W.alpha : 1), bias: (h.act && h.act.over) || h.drawBias || 0, flash: fl && fl[0], flashMix: fl && fl[1], outlineColor: h.flash > 0 ? '#fff4e6' : undefined, ghost: seen ? actGhost(h, ghost) : null });   // (gone into it he is not drawn at all: his outline would show through a wall before him)
  h.rig.drawSmear(r, (h.act && h.act.smear) || h.smear);
  if (h.act && h.act.draw) h.act.draw(r);
  // his own light: h.lightR / h.lightI let mechanics (the dark) and gear change it
  if (view.isSide && L.ambient > .8) return;   // (by day, from the side, it would be a disc on the sky behind him; only his light comes after this)
  if (r.gpu) { L.add(h.x, h.y, 18, h.lightR || 84, h.lightI === undefined ? .6 : h.lightI * .7, { color: '#c9c2ec' }); if (!flat && !(W && W.bare)) L.caster(h.x, h.y, 3.2, 24); } else L.add(h.x, h.y, 10, h.lightR || 92, h.lightI === undefined ? .85 : h.lightI, { color: '#fff0d8' });
  // high up (a leap, a flip, an arc) his pixels lie over floor or a wall's top that his light at his feet does not reach (lights are measured on the ground under each pixel): a small one goes with him (on the way down that has one of its own: DWN_lit)
  if (h.z > 12 && seen && !r.gpu && !W) { const p = view.p(h.x, h.y, h.z + 13), q = view.inv ? view.toGround(p[0], p[1]) : [h.x, h.y]; L.add(q[0], q[1], 0, 58, .55 * clamp((h.z - 12) / 14, 0, 1) * (h.lightI === undefined ? 1 : Math.min(1, h.lightI)), { color: '#fff0d8' }); }
}
