/* =============================================================================
 * FALLS: how a foe goes down. What kills it says how it dies and how it lies there after; a heavy blow lays it flat, and it gets up again by the way it fell; launched, it turns over
 * in the air and comes down on its back; called up in the middle of a depth it climbs out of the floor. The pictures are the engine's (section 25), the rules are here, the numbers
 * are knobs (01-tune.js, Falls). It is for whoever has a person's body (m.build 'rig'), but for the last, which every kind has its own way in. ?moves=off has none of it.
 *
 * 1. THE DEAD  m.lies = { dieBy, lie, paired }, any of them, says how a foe dies. Whoever slays one with a picture of its own (a finisher, a throw) writes it before the blow; where it is
 *    left out foeDiesBy chooses, as the foe is slain (foeDie):
 *      paired     the name of the pair it was one of (the engine's section 26: act.otherState().paired): it lies exactly as that left it. Read off its act by itself (30-foe-acts.js)
 *      dieBy      how it goes down, a word of the engine's: 'stiff' frozen, or by frost (it lies there in the ice: 2); 'blown' by a blast, and by any burst that throws those round it into the air (a meteor, a
 *                 slam); by the side it was struck on, 'back', 'face', 'left', 'right', where the blow is one that throws a man or lays him flat, whatever element is in it; else 'burnt' fire, 'heap' storm,
 *                 'knees' venom, void, blood and whatever wears it away; and a plain blow by its side
 *      lie        alone (no dieBy): it lies there already, that side of it under it. Said before a throw that it lives through, it is laid down so, and it is forgotten as it gets up
 *    and it works out the rest: from (the side the blow came from: the engine's hitFrom), thrown (a great blow, over 200 or nearly half its life, or one that sends up: it goes over in the air), ice, char, bones,
 *    sunk (slain half out of the floor: 6). Nobody a blow slays goes less far than one it leaves alive (foeSent; tools/hands/sent.mjs holds every skill of the heroes to it), but for foeDie's bound on a corpse.
 *    One that meets a wall on its way goes down the wall and sits at its foot. What lies there already dies where it lies. Bones (a skeleton struck, thrown or shocked) come apart into bones (3).
 *    The dead lie for TUNE.corpseTime, darker than the living and with no life bar, and tell how the fight was fought. Once one is still it is not posed any more and drawn from one kept picture.
 *    A body that would lie with its head straight up the screen is drawn turned a little (foeAslant), or it would seem to stand: the picture alone.
 * 2. ICE  one that died of frost lies there as a statue, drawn in four tones of ice with a dark line round it (FAL_iced; the heroes too). The next blow that reaches it breaks it (it is among what eachThing finds:
 *    FAL.ice; a bolt breaks it and flies on), and the shards cut and chill whoever stands about it (TUNE.iceBurst of a hit, 26 round it): a frozen foe among its pack is a second blow. What was the body is lumps of
 *    ice then, that skid, lie and melt in five seconds (FAL_lumps: bones by another name, 3).
 * 3. BONES  each bone goes its own way from where it was in the body, bounces and lies; whoever walks through them kicks them about.
 * 4. DOWN, AND UP AGAIN  a blow of TUNE.floorKb and more for one of a man's weight (a heavier one by the root of it, a champion by 1.3, a rare by 1.6) throws it off its feet, away from the blow: it lies for
 *    TUNE.floorTime and gets up by the way it fell, .6 s. The act 'floored' (rank 3) has it: no mind, no blow of its own, and whoever walks over it does not shove it (getting up it is put aside by and by). Up
 *    again it is steady for TUNE.floorRest. Whatever staggers staggers as it did. Not a boss, nor one that never staggers, nor one behind its guard or in the middle of a charge.
 *    A HIT MAY SAY SO ITSELF (10-combat.js): fells: true takes a man's weight off its feet however little it shoves, a number one so many times as hard to fell (1.6 a knight's); pins: true with it, where it stands,
 *    under whoever felled it. Codex's pages coming home to him and his last word fell so, and Dan's Pounce the one he lands on.
 *      foeFloor(m, { from | lie, by, landed })   lays it down (from: where the blow came from, the engine's hitFrom); null where it can not
 *      foeWalled(m, ang)      it meets a wall that way, flat on it, slides down and sits; and gets up from there
 *      m.lying                how it lies ('back', 'face', 'left', 'right', 'seat'), null once it gets up: the engine's own word for a body that does (E.pairFor reads it)
 *      foeStands(m)           how much of its height it has now, 1 standing, a third as it lies: its life bar, a mark over its head and whoever steps over it go by that (foeTop, 30-foe-acts.js)
 *    WHAT REACHES ONE THAT LIES  all that comes from above or goes low (a slam, a spin, a burst, a bolt, what burns). A cut at the height of a chest passes over it where that very cut strikes somebody who stands;
 *    where it would find nobody on his feet it is meant for the one on the floor, and he strikes down at it (foeOverIt; heroLow bends his cut, by how far his blow reaches: the action's reach). Struck there it is
 *    jolted; launched, it flies.
 * 5. IN THE AIR  up at 75 or faster it turns over (half a second of flight and more; less, it only goes flat) and comes down flat, floored, for less long: it has been out of the fight already.
 * 6. UP OUT OF THE FLOOR  whatever comes in the middle of a depth (a boss's call, a wave of the Proving Grounds, the dead a cultist raises) no longer fades in (foeComesBy): the undead climb out of the earth
 *    by their hands (TUNE.riseTime), spiders come down on a thread, imps step out of a flame, slimes well up, men step out of smoke; what flies fades in as it did. The act 'rising' (rank 2). Half out it
 *    can be struck: it is a moment to strike first. Slain while the earth has hold of it still, it goes back where it came from, the hole shuts over it and no body lies there (FAL_sinks); a skeleton's bones fly out;
 *    and nothing lays it flat till it is out. (A pack that is there as the level begins stands there.)
 *      foeRises(m, { dur })   m, just made, comes so (dur: the seconds it takes, where its way's own will not do); null where it only fades in
 * On the wire (98-net.js): a floored or a rising foe is an act (its kind, how far, its word lie), and one that is born rising says so with its birth, so that no copy sees it stand there first; a death goes with the
 * foe's going (foeLiesSay, foeLiesPut), broken ice is one of the makers. The holes in the floor, the lumps and the bones every copy works out by itself.
 * Time here is the step's (dt) or the world's own clock (ED.t): game.time runs on while a panel holds the world still, and is good only for when something may be again (floorT).
 * Private names start with FAL_. No words.
 * ============================================================================= */
const FAL = {
  hop: 75,        // launched so fast it comes down flat: a foe of a man's weight; a heavier one is launched less by itself
  up: 1.7,        // how much quicker than the engine's own a foe gets up: .6 s
  down: .42,      // the seconds until it meets the floor (section 25's)
  slide: .62,     // the seconds it takes down a wall
  half: .35,      // how far out of the floor it can be struck
  out: .76,       // and how far it has both its feet out of it: till then the earth has hold of it
  holes: new Map(),   // the holes there are now: whoever comes out of one -> { x, y, S, k: how far it is open, 0 to 1 }
  ice: [],        // the dead that lie in ice: things a blow finds (eachThing, 10-combat.js)
  crowd: 20,      // so many going down, up or over at once are posed thirty times a second and drawn every other picture, twice as many twenty times and every third (many: how many there were a step ago; now: counted this step)
  many: 0, now: 0,
  high: new Set(['slash', 'backslash', 'thrust', 'jab', 'cross', 'hook', 'uppercut', 'haymaker', 'elbow', 'knee', 'kick', 'roundhouse', 'flyingkick', 'sweep']),   // the blows that go at the height of a chest
  frost: '#10243c',   // the line round what is of ice
  dark: { burnt: ['#0b1018', .84], heap: ['#2c2434', .36], venom: ['#2c4a22', .4], void: ['#3a2460', .4], plain: ['#241c30', .3] },   // what the dead are darkened by, and how far
  other: { back: 'face', face: 'back', left: 'right', right: 'left' }
};
const FAL_man = m => m.build === 'rig' && !MOV.off;
/** is foe m on its way down, up or over: in a pose of this part's. FAL_thins: then of how many steps its body is posed at one (0: it is not) */
const FAL_falls = m => (m.act ? m.act.name === 'floored' || m.act.name === 'flipped' || m.act.name === 'rising' : !!m.flew && m.air);
const FAL_every = () => (FAL.many > 2 * FAL.crowd ? 6 : FAL.many > FAL.crowd ? 4 : 2);
function FAL_thins(m) { if (!FAL_falls(m)) return 0; FAL.now++; return FAL_every(); }
/** where hit came from, by the way unit m faces: 0 from in front, + from its right, pi from behind (the engine's hitFrom) */
function foeFrom(m, hit) { const a = hit.ang !== undefined ? hit.ang + Math.PI : hit.src && hit.src.x !== undefined ? angTo(m, hit.src) : m.facing; return E.angDiff(m.facing, a); }

/* ---------- the dead ---------- */
/** does a hit throw a body: a great shove, or up into the air. And does it take one of that mass off its feet (TUNE.floorKb, or the hit says so: fells; k: so many times as hard to fell). Whoever lives through such a blow goes flying or
 *  down flat, so one it slays goes that way too, and as far, whatever it burns or freezes with */
const FAL_throws = hit => (hit.kb || 0) >= 200 || (hit.up || 0) >= 60;
const FAL_fells = (hit, mass, k = 1) => TUNE.floorKb > 0 && Math.max(hit.kb || 0, (+hit.fells || 0) * TUNE.floorKb) >= TUNE.floorKb * Math.sqrt(mass || 1) * k;
/** taken off its feet: a short hop, and it comes down near by. share: how much of the shove it keeps, 1 all of it (over a drop) */
function FAL_hop(m, share) { const w = Math.sqrt(m.mass || 1); if (share < 1) { const k = Math.min(share, 185 / w / (Math.hypot(m.vx, m.vy) || 1)); m.vx *= k; m.vy *= k; } m.vz = Math.max(m.vz || 0, 62 / w); m.z = Math.max(m.z, .5); }
/** the word (the engine's dieBy) for how a body of that mass goes down, slain by hit from there; st: what ailed it. For foes and heroes. A blast is whatever says so, and any burst that throws those round it into the
 *  air (a meteor, a slam, a nova that lifts). A great blow with an element in it throws as any does: what it burnt or froze is seen on the body (el, char) */
function FAL_word(hit, st, from, mass) {
  const el = hit.el || 'phys', T = hit.tags || [], dot = T.includes('dot'), burst = T.includes('blast') || (T.includes('aoe') && (hit.up || 0) >= 60);
  return st.freeze || (el === 'frost' && !dot) ? 'stiff' : burst && mass < 3 ? 'blown' : (FAL_throws(hit) || FAL_fells(hit, mass)) && hit.ang !== undefined && mass < 4 ? E.lieBy(from) : el === 'fire' ? 'burnt' : el === 'storm' ? 'heap' : el !== 'phys' || dot ? 'knees' : E.lieBy(from);
}
/** how foe m dies of hit, st: what ailed it as it did (killUnit): m.lies, where nobody has said so; null for a body that has a death of its own */
function foeDiesBy(m, hit = {}, st = {}) {
  if (!FAL_man(m) || m.bosOwnDeath) return beastDiesBy(m, hit, st);   // (one of the beasts: 33a-beasts-by-hand.js; null for whoever ends some other way)
  const pair = m.act && m.act.rig && m.act.rig.paired, L0 = m.lies || (pair ? { paired: pair } : {}), el = hit.el || 'phys', mass = m.mass || 1, big = FAL_throws(hit) || (hit.dmg || 0) > m.maxHp * .45, deep = foeSunk(m) && m.act.u < FAL.out ? m.act.u : 0;
  L0.from = foeFrom(m, hit); if (L0.paired || L0.dieBy || L0.lie) return L0; MOV.applied = true;
  const by = FAL_word(hit, st, L0.from, mass), struck = by === E.lieBy(L0.from);
  L0.dieBy = by; L0.el = el; if (by === 'stiff') L0.ice = true; if (el === 'fire') L0.char = true; if (struck && big && mass < 4 && !m.boss && hit.ang !== undefined) L0.thrown = true;
  if (m.rig.o.skeleton && !m.boss && (struck || by === 'blown' || by === 'heap')) L0.bones = true;
  if (m.boss && struck) L0.dieBy = 'knees';   // (a giant goes down on its knees first)
  if (deep && !L0.bones) { L0.sunk = deep; L0.ice = L0.thrown = false; }   // (half out of the floor: the earth has it, and it goes back where it came from: FAL_sinks. Bones fly out of the hole)
  return L0;
}
/** the way its body goes as it dies, once foeDie has thrown it: a blast and a great blow send it through the air (long enough to turn over), as far as one they leave alive goes (tools/hands/falls.mjs holds every
 *  skill to it) but not off the screen: foeDie's 150 holds; what kills it where it stands leaves it there, and so does the earth one that is half out of it */
function foeSent(m, hit) {
  if (beastFalls(m, hit)) return;
  const L0 = m.lies, w = Math.sqrt(Math.max(1, m.mass || 1)); if (!L0 || !L0.dieBy || m.canFly) return; if (L0.sunk) { m.vx = m.vy = m.vz = m.z = 0; return; } const up = v => { if (!m.boss) { m.vz = Math.max(m.vz || 0, v / w); m.z = Math.max(m.z, .5); } };
  const speed = v => { const a = hit.ang !== undefined ? hit.ang : m.facing + L0.from + Math.PI; m.vx = Math.cos(a) * v / w; m.vy = Math.sin(a) * v / w; }, some = (a, b) => a + Math.random() * (b - a);
  if (L0.dieBy === 'blown') { speed(Math.max(112, (hit.kb || 0) * 1.05) * some(.9, 1.08)); up(clamp((hit.up || 0) * 1.2, 112, 150) + some(0, 30)); } else if (L0.thrown && !L0.bones) { speed(Math.max(104, Math.hypot(m.vx, m.vy) * w)); up(132 + some(0, 18)); }
  else if (L0.dieBy === E.lieBy(L0.from)) { if (hit.pins && !L0.thrown) m.vx = m.vy = 0; else if (!L0.bones && !L0.thrown && FAL_fells(hit, m.mass)) FAL_hop(m, .95); }
  else if (L0.ice && (FAL_throws(hit) || FAL_fells(hit, m.mass))) { if (m.vz > 0) m.z = Math.max(m.z, .5); else FAL_hop(m, .95); }   // (a statue that is struck so hard flies as it is)
  else { m.vx *= .3; m.vy *= .3; if (m.z < 2) { m.z = 0; m.vz = 0; } }   // (burnt, worn away, its strings cut, frozen where it stands)
}
/** a body with something left to do: no fading, and the oldest of the others goes in its stead when the floor is full */
const corpseKept = m => RST_kept(m) || (!!m.MON_dying && !!m.lies && !!m.lies.way && !m.gone);
/** back through a portal: what else belonged to a body left behind. The ice can be struck again. A bloater kept its own warning, but enterWorld emptied the list that draws and steps it */
function foeLiesBack(m) {
  const L0 = m.lies; if (MOV.off || !L0 || m.gone || L0.dark !== undefined) return;
  if (L0.ice && m.deadT < corpseLife(m) - .5 && !FAL.ice.some(t => !t.dead && t.m === m)) FAL_freeze(m);
  if (m.MON_dying && L0.boom > L0.t && L0.ring && !L0.ring.cancelled) { L0.ring.t = L0.t; addFx(L0.ring); }   // (the same ring, as full as the fuse, still following it)
}
/** how long it lies there (seconds): a person's body for TUNE.corpseTime, the lumps of one that lay in ice till they have melted, any other as its kind says */
function corpseLife(m) { if (corpseKept(m)) return Infinity; if (m.lies && m.lies.melts) return m.lies.broke + m.lies.melts; if (m.lies && m.lies.way) return TUNE.corpseTime; const own = m.arch.body === 'wisp' ? POP_T : m.arch.corpseT; return m.lies && !(own < .5 || own > 20) ? Math.max(own || DEAD_T, TUNE.corpseTime) : own || DEAD_T; }
/** what a slain body is told of its death L0 (m.lies, a hero's h.lies); air: it is in it */
function FAL_words(L0, air) {
  if (L0.says) return L0.says();   // (somebody has it by the heels: 33a-at-rest.js)
  if (L0.own) return { [L0.own]: L0.ownU || 9 }; if (L0.paired) return { paired: L0.paired, pairedU: 1 }; if (!L0.dieBy) return { down: 1, lie: L0.lie || 'back' };
  const s = { pose: 'die', dieBy: L0.dieBy, hitFrom: L0.from, hitK: L0.thrown ? 1 : .7 }; if (air || L0.t < .1) s.hurt = true; if (air) s.air = true;
  if (L0.wall !== undefined) s.splat = clamp(L0.wall / .8, .001, 1); else if (L0.T && air) { s.down = 1; s.lie = L0.over; s.tumble = clamp(L0.t / L0.T, .001, 1); } else if (L0.T) s.dieBy = L0.over; return s;   // (come down out of a tumble it lies as that has laid it)
}
/** one step of a slain person's body, once it has moved: how it goes down, by m.lies; still, nothing of it is worked out again. Not for bones */
function foeLiesStep(m, dt) {
  const L0 = m.lies, rig = m.rig, air = m.z > 0, sp = Math.hypot(m.vx, m.vy); if (L0.sunk) { FAL_sinks(m, L0, dt); return; } if (L0.still && !air && sp < 1) return; L0.still = false;
  if (L0.t === undefined) { L0.t = 0; const g = 520, z = m.z || 0, vz = m.vz || 0, T = air ? (vz + Math.sqrt(vz * vz + 2 * g * z)) / g : 0; if (L0.thrown && T >= .42) { L0.T = T; L0.over = FAL.other[L0.dieBy]; } }
  if (L0.dieBy) FAL_dies(m, L0, dt); L0.t += dt; if (L0.wall !== undefined) { L0.wall += dt; if (L0.wall > .9 && L0.lay === undefined) L0.lay = m.deadT; } else if (sp > 90 && !L0.paired && (air || L0.t < .34)) { if (!L0.ice) FAL_atWall(m, sp); else if (ED.net !== 'client' && FAL_wall(m, m.vx / sp, m.vy / sp)) { foeShatter(m, { ang: Math.atan2(m.vy, m.vx) }); return; } }   // (one in the ice breaks on it)
  FAL.now++; m.owed = (m.owed || 0) + dt; if ((m.rest = ((m.rest | 0) + 1) % FAL_every())) return; if (OPT.lod && !isVisible(m)) { m.owed = Math.min(m.owed, 3); return; }   // (every other step, as the living who only stand, in a crowd every fourth. One nobody sees goes down as he comes to see it)
  const s = Object.assign(FAL_words(L0, air), { x: m.x, y: m.y, z: m.z, facing: m.facing }), slow = 1 / Math.sqrt(Math.max(1, rig.o.size || 1));   // (a big one goes over slower)
  while (m.owed > 1e-6) {
    const d = Math.min(m.owed, .1); m.owed -= d; rig.update(d * slow, s);
    for (const e of rig.events) if (e.type === 'beat') { if (e.beat === 'lands') { sfxBody(m, { hard: L0.thrown || L0.dieBy === 'blown' ? .8 : .45 }); if (L0.dieBy !== 'heap') P.dust(m.x, m.y, 0, 3, { speed: 34, size: 1.1 }); } else if (e.beat === 'lies') L0.lay = m.deadT; }
  }
  if (!air && sp < 1 && m.deadT > (L0.paired || !L0.dieBy ? .4 : L0.lay === undefined ? 3.4 : L0.lay + .5)) { L0.still = true; L0.key = {}; }
}
/** how far out of the floor one still is that was slain half out of it, 0 to 1 (as unearth): it hangs there for a moment, and goes back down */
const FAL_left = L0 => L0.sunk * (1 - E.ease.inQuad(clamp(((L0.t || 0) - .14) / .5, 0, 1)));
/** one step of that: its hand is the last of it, the earth shuts over it (FAL_holes), and no body lies there */
function FAL_sinks(m, L0, dt) {
  FAL_dies(m, L0, dt); L0.t = (L0.t || 0) + dt; const u = FAL_left(L0); if (u < .01) { m.gone = true; P.bits(m.x, m.y, 1, 6, FAL_DIRT); P.dust(m.x, m.y, 0, 3, { speed: 22, size: 1, color: '#5a4a3a' }); sfxAt('hnd_earth', m, { vol: .7, pitch: .75 }); return; }
  if (!OPT.lod || isVisible(m)) m.rig.update(dt, { x: m.x, y: m.y, z: 0, facing: m.facing, unearth: u, hurt: false, expr: 'wince' }); if (Math.random() < dt * 26) P.bits(m.x + (Math.random() - .5) * 12, m.y + (Math.random() - .5) * 7, 1, 1, FAL_DIRT);
}
/** what is seen on a body as it dies, and a while after: it burns, and smokes; lightning crawls over it; the venom froths; the void goes out of it; frost settles on it */
function FAL_dies(m, L0, dt) {
  const t = L0.t || 0, q = () => (Math.random() - .5) * 11, z = (m.z || 0) + (t < .7 ? Math.random() * 20 : 1 + Math.random() * 3), at = n => Math.random() < dt * n;
  if (L0.char) { if (t < 1.1 && at(12)) P.fire(m.x + q(), m.y + q() * .7, z, 1, { size: 1.9, speed: 8 }); if (t > .8 && t < 3 && at(5)) P.smoke(m.x + q(), m.y + q() * .7, 3, 1, { size: 2.2, color: '#4a4048', dark: '#1a1418', light: '#6a6068' }); }
  else if (L0.el === 'storm') { if (t < 1.4 && at(t < .3 ? 34 : 9)) P.sparks(m.x + q(), m.y + q() * .7, z, 3, null, { color: '#ffe45a', hot: '#ffffff' }); }
  else if (L0.el === 'venom') { if (t < 2.2 && at(9)) P.add({ kind: 'dust', x: m.x + q(), y: m.y + q() * .7, z: 2, vz: 9, g: -5, drag: 3, max: .5, size: 1.3, color: '#8ae04a' }); }
  else if (L0.el === 'void') { if (t < 1.8 && at(14)) P.add({ kind: 'ember', x: m.x + q(), y: m.y + q() * .7, z: 2 + Math.random() * 6, vz: 24, drag: 1.5, max: .8, color: '#b070ff' }); }
  if (L0.ice && t === 0) { P.glints(m.x, m.y, 14, 6, '#e8fbff', 12); sfxAt('hnd_ice_take', m, { vol: .7 }); }
}
/** a body on its way meets a wall: its back to it, and down it */
function FAL_atWall(m, sp) {
  const at = FAL_wall(m, m.vx / sp, m.vy / sp); if (!at) return; const L0 = m.lies;
  m.facing = at.ang + Math.PI; m.x = at.x; m.y = at.y; m.vx = m.vy = 0; m.vz = Math.min(0, m.vz || 0); L0.wall = 0; L0.from = 0; sfxBody(m, { into: 'wall', hard: .7 }); P.dust(m.x + Math.cos(at.ang) * 4, m.y + Math.sin(at.ang) * 4, 12, 6, { speed: 34 });
}
/** the wall foe m is about to meet, going (ux, uy): where it stands with its back to it and which way that is; null where there is none taller than its waist */
function FAL_wall(m, ux, uy) {
  const M = ED.L && ED.L.map; if (!M) return null; const S = (m.rig && m.rig.o.size) || 1, high = (x, y) => { const h = M.heightAt(x, y); return h > Math.max(18, (m.z || 0) + 6) && h < 1e6; }, r = m.r + 4; if (!high(m.x + ux * r, m.y + uy * r)) return null;
  let d = 0; while (d < r && !high(m.x + ux * d, m.y + uy * d)) d += 1; let ang = Math.atan2(uy, ux), best = 99;   // (square to it: the way it is nearest)
  for (let k = -3; k <= 3; k++) { const a = Math.atan2(uy, ux) + k * .3; for (let q = 0; q < best && q < r + 3; q++) if (high(m.x + Math.cos(a) * q, m.y + Math.sin(a) * q)) { best = q; ang = a; } }
  return { ang, x: m.x + Math.cos(ang) * (best - 5 * S), y: m.y + Math.sin(ang) * (best - 5 * S) };
}
/** the words there are for it (the engine's section 25), and a pair's by the act it is of. A word off another player's copy that no body knows is not listened to */
const FAL_by = new Set(['back', 'face', 'left', 'right', 'knees', 'stiff', 'burnt', 'wall', 'heap', 'blown', 'flat']), FAL_sides = new Set(['back', 'face', 'left', 'right', 'seat']), FAL_known = w => (w.startsWith('o:') ? w.startsWith('o:BRD_') && Object.hasOwn(E.ACTIONS, w.slice(2)) : w.startsWith('p:') ? Object.hasOwn(E.ACTIONS, w.slice(2).split('.')[0]) : w.startsWith('l:') ? FAL_sides.has(w.slice(2)) : FAL_by.has(w));
/** the dead for a shared world, with their going (netFoeWhy): the word, where it came from, what else is to be seen of it; and on the other copy */
const foeLiesSay = m => { const q = m.lies; return q ? [q.own ? 'o:' + q.own : q.paired ? 'p:' + q.paired : q.dieBy || (q.lie ? 'l:' + q.lie : ''), Math.round((q.from || 0) * 100) / 100, (q.ice ? 1 : 0) | (q.bones ? 2 : 0) | (q.thrown ? 4 : 0) | (q.char ? 8 : 0) | (q.sunk ? 16 : 0), ELEMENT_IDS.indexOf(q.el || 'phys'), ...(q.way ? [BHD_IDS.indexOf(q.way)] : [])] : []; };   // (a beast's fifth: its own way of going, 33a-beasts-by-hand.js)
function foeLiesPut(m, v, hero) {
  const beast = !hero && BHD_is(m); if (!(hero || beast || FAL_man(m)) || typeof v[0] !== 'string' || !FAL_known(v[0])) return; const w = v[0], f = v[2] | 0; MOV.applied = true;
  m.lies = Object.assign({ from: +v[1] || 0, el: ELEMENT_IDS[v[3]] || 'phys', ice: !!(f & 1), bones: !!(f & 2), thrown: !!(f & 4), char: !!(f & 8), sunk: f & 16 ? clamp(m.FAL_came || .5, .1, 1) : 0 }, w.startsWith('o:') ? { own: w.slice(2) } : w.startsWith('p:') ? { paired: w.slice(2) } : w.startsWith('l:') ? { lie: w.slice(2) } : { dieBy: w }, beast ? { as: BHD_IDS[v[4]] } : null); if (beast) beastFalls(m, null);
}

/* ---- as they are drawn ---- */
/** what a slain body is darkened by, and how far by now: it is as it was till it lies, and dims as the life goes out of it */
function FAL_dim(m) {
  const L0 = m.lies, q = L0.char ? FAL.dark.burnt : L0.dieBy === 'heap' ? FAL.dark.heap : L0.el === 'venom' ? FAL.dark.venom : L0.el === 'void' ? FAL.dark.void : FAL.dark.plain;
  return [q[0], q[1] * (L0.still ? 1 : clamp((m.deadT - (L0.char ? .1 : .5)) / .7, 0, 1))];
}
/** the picture just drawn in canvas g, darkened where it is */
function FAL_dark(g, x, y, w, h, col, k) { if (k < .01) return; g.globalCompositeOperation = 'source-atop'; g.globalAlpha = k; px.rect(g, x, y, w, h, col); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; }
/** the view a person's body that lies there, or is on its way down or up, is drawn in. One with its head straight up the screen looks as if it stood (a statue of ice most of all, and a hero as the panel comes): so in the
 *  picture it is turned till it lies aslant, 36 degrees off that way (curled up, its legs drawn in, 58: it would seem to sit), the more the more it lies, so that its fall itself brings it round. The picture alone: every
 *  screen has its own, by its own view, and nothing in play goes by it. The side it is turned to it keeps for as long as it lies (FAL_way). on: false for one that is drawn as it is (in a pair, on its feet): what it was turned
 *  by it is turned back in an eighth of a second */
const FAL_way = new WeakMap(), FAL_views = new WeakMap();
function foeAslant(u, view, on = true) {
  let W = FAL_way.get(u); if ((!on && !W) || MOV.off || view.isSide || !(u.rig instanceof E.Humanoid || (isHero(u) && u.rig.J && u.rig.J.kneeL))) return view;   // (a body with a trunk and legs: Dan's too, a book is seen to lie from everywhere)
  const J = u.rig.J, S = u.rig.o.size || 1, p = u.rig.worldOffset(J.hipC), q = u.rig.worldOffset(J.head), x = q[0] - p[0], y = q[1] - p[1], l = Math.hypot(x, y) || 1, lies = !on ? 0 : clamp((l / S - 7) / 4, 0, 1) * clamp((10.5 - J.hipC[2]) / 4, 0, 1) * clamp(1 - (u.z || 0) / 14, 0, 1); if (!(lies > 0) && !W) return view;
  const f = u.rig.worldOffset(E.V3.lerp(J.footL, J.footR, .5)), legs = ((p[0] - f[0]) * x + (p[1] - f[1]) * y) / l / S, most = lerp(1, .63, clamp((legs - 2) / 7, 0, 1));   // (legs: how far they lie stretched out from it)
  const off = E.angDiff(Math.atan2(-view.fy, -view.fx), Math.atan2(y, x)), key = Math.round(view.yawDeg), near = lies > 0 && Math.abs(off) < most + .5; if (!W) { if (!near) return view; FAL_way.set(u, W = new Map()); }
  let w = W.get(key); if (!w) { if (!near) return view; W.set(key, w = { s: off < 0 ? -1 : 1, at: 0, t: ED.t }); } w.at = E.approach(w.at, near ? Math.max(0, most - w.s * off) * lies : 0, 5 * clamp(ED.t - w.t, 0, .1)); w.t = ED.t;
  const n = Math.round(w.at * 25) * w.s; if (!n) { if (!near) { W.delete(key); if (!W.size) FAL_way.delete(u); } return view; }
  let V = FAL_views.get(view); if (!V) FAL_views.set(view, V = new Map()); let v = V.get(n); if (!v) { V.set(n, v = new E.View(view.id, view.label, view.yawDeg + n / 25 / E.DEG, view.pitchDeg, view.scale, view.zBoost)); v.zoom = view.zoom; v.turned = n / 25; } return v;
}
/** the shadow of one that lies: one under its chest and one under its hips (a round one at the feet says that it stands). lay: the view it is drawn in */
function foeLiesShadow(m, r, alpha, lay = foeAslant(m, r.view)) {
  const J = m.rig.J, S = m.rig.o.size || 1, a = lay.turned || 0, c = Math.cos(a), s = Math.sin(a); for (const p of [J.shC, J.hipC]) { const o = m.rig.worldOffset(p); r.shadow(m.x + o[0] * c - o[1] * s, m.y + o[0] * s + o[1] * c, 4.4 * S, .4 * alpha); }
}
/** a slain person's body: darkened, sorted under whoever stands, with no light of its own; kept as one picture once it is still. (own, here and at the bones: what darkens it and what rubs it out does so to a picture of its
 *  own. With the outlines off it would be drawn straight into the frame, and the floor with it: r.actor's) */
function foeLiesDraw(m, r, alpha) {
  const L0 = m.lies, view = r.view, S = m.rig.o.size || 1, fl = m.flash > 0; if (L0.bones) { FAL_drawBones(m, r, alpha); return; }
  if (L0.sunk) { r.actor(m.x, m.y, 0, (g, ox, oy) => { m.rig.draw(g, ox, oy, view); if (m.drawExtra) m.drawExtra(g, ox, oy, view); foeRubbed(g, ox, oy, view, m); }, { own: true, flash: fl ? FLASH : undefined, flashMix: .3, alpha, outline: OPT.outlines !== false && !PERF.low, rim: false, top: -99 }); return; }
  const lay = foeAslant(m, view, !L0.paired); if (m.deadT > .3 || L0.paired) foeLiesShadow(m, r, alpha, lay); else r.shadow(m.x, m.y, (m.r + 1) * S, .5 * alpha);
  const [col, k] = FAL_dim(m), n = Math.ceil(24 * S * (view.scale || 1.5));
  // A giant dies on the blow, high above its feet. Keep its figure's room until it is down.
  WYS_actor(r, m, m.z, (g, ox, oy) => { m.rig.draw(g, ox, oy, lay); if (m.drawExtra) m.drawExtra(g, ox, oy, lay); if (L0.ice) FAL_iced(g, ox, oy, n, L0); else FAL_dark(g, ox - n, oy - n, 2 * n, Math.round(1.5 * n), col, k); },
    { own: true, flash: fl ? FLASH : undefined, flashMix: .3, alpha, outline: OPT.outlines !== false && !PERF.low, outlineColor: L0.ice ? FAL.frost : undefined, rim: L0.ice, top: foeVeils(m), bias: m.EXE_x ? 0 : -1, every: fl || m.EXE_x ? 1 : L0.still ? 1e9 : FAL_every() / 2, key: L0.key || m });
}

/* ---------- ice ---------- */
/** the figure just drawn at (ox, oy) of canvas g, n pixels round it, as ice: four tones, by how light each pixel is beside the rest of it (bones are ice too): deep blue in its folds, white where the light falls. L0:
 *  its lies, that keep how light it is in all, so that this is asked once of a body and not of every picture */
function FAL_iced(g, ox, oy, n, L0) {
  const h = Math.round(1.6 * n); let I = null; try { I = g.getImageData(ox - n, oy - n, 2 * n, h); } catch (e) { /* (a page whose canvas may not be read) */ } if (!I || !I.data || !I.data.length) { FAL_dark(g, ox - n, oy - n, 2 * n, h, '#7cc4f0', .7); return; }
  const D = I.data, T = FAL_TONES, light = i => D[i] * .35 + D[i + 1] * .5 + D[i + 2] * .15; if (!L0.mid) { let sum = 0, many = 0; for (let i = 0; i < D.length; i += 4) if (D[i + 3] > 60) { sum += light(i); many++; } L0.mid = clamp(sum / (many || 1), 58, 170); }
  const a = 1.62 * L0.mid, b = 1.12 * L0.mid, d = .72 * L0.mid; for (let i = 0; i < D.length; i += 4) if (D[i + 3] > 60) { const l = light(i), c = T[l > a ? 3 : l > b ? 2 : l > d ? 1 : 0]; D[i] = c[0]; D[i + 1] = c[1]; D[i + 2] = c[2]; }
  g.putImageData(I, ox - n, oy - n);
}
const FAL_TONES = [[58, 116, 178], [104, 178, 232], [166, 226, 255], [244, 253, 255]], FAL_BLUE = ['#3a74b2', '#68b2e8', '#a6e2ff', '#f4fdff'];
/** foe m has died of frost, or in the ice: a blow finds it as it lies there (FAL.ice); a bolt breaks it and flies on (through) */
function FAL_freeze(m) {
  FAL.ice.push({ kind: 'icebody' /* not words */, m, get x() { return m.x; }, get y() { return m.y; }, r: 6, hittable: true, through: true, dead: false, onHit(hit) { if (this.dead || m.deadT < .5) return; this.dead = true; foeShatter(m, hit); } }); if (FAL.ice.length > 40) FAL.ice.shift();
}
/** the statue foe m has become is struck: it breaks, and the shards cut and chill whoever stands about it */
function foeShatter(m, hit = {}) {
  if (m.gone || !m.lies || !m.lies.ice) return; foeShatterFx(m.x, m.y, m.rig ? m.rig.C.cloth : '#7fd8ff', hit.ang !== undefined ? hit.ang : hit.src && hit.src.x !== undefined ? angTo(hit.src, m) : null); const by = heroOf(hit.src) || foeCredit(m); if (!(TUNE.iceBurst > 0)) return;
  eachEnemy('hero', m.x, m.y, 26, u => dealDamage(u, { src: by, amount: flungHit(by, TUNE.iceBurst), el: 'frost', kb: 70, ang: Math.atan2(u.y - m.y, u.x - m.x), statusChance: 1, statusPower: 1, tags: ['aoe', 'shatter'] }));
}
/** the picture of it, for every copy (NET_MAKERS): the body that lay there is lumps of ice now (FAL_lumps); ang: the way the blow went, or null */
function foeShatterFx(x, y, cloth, ang = null) {
  for (const m of ED.corpses) if (m.lies && m.lies.ice && Math.hypot(m.x - x, m.y - y) < 5) FAL_lumps(m, ang);
  for (let i = 0; i < 11; i++) { const a = i * 2.4 + Math.random(), v = 30 + Math.random() * 70; P.add({ kind: 'bit', x: x + Math.cos(a) * 4, y: y + Math.sin(a) * 4, z: 2 + Math.random() * 5, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vz: 50 + Math.random() * 90, g: 420, max: .7 + Math.random() * .5, size: 1.8 + Math.random() * 1.6, color: ['#dff8ff', '#9fdfff', '#6ab8e8', cloth][i % 4] }); }
  P.bits(x, y, 4, 14, ['#ffffff', '#dff8ff', '#9fdfff', cloth]); P.glints(x, y, 6, 7, '#e8fbff', 14); P.ring(x, y, 3, 26, '#bfefff', .3); P.impact(x, y, 6, 8, '#bfefff'); sfxAt('hnd_ice_break', { x, y }); game.freeze(.03); shake(1.6);
}
netFile({ makers: { foeShatterFx: [() => foeShatterFx, f => { foeShatterFx = f; }] }, local: { foe: ['gone'] } });   // (gone: one that lay there has crumbled away here)
/** on a client of a shared world an act of the host's is a stand-in that ends without a word (98-net.js netActPut): what it had of the body goes with it */
function FAL_mirror() { for (const m of ED.foes) if (!m.act) { if (m.lying) m.lying = null; if (m.FAL_came) { m.FAL_came = false; m.fade = undefined; m.untargetable = false; } } }
BUS.on('step', e => { FAL.many = FAL.now; FAL.now = 0; if (ED.net === 'client') FAL_mirror(); FAL_holes(e.dt); if (FAL.ice.length) FAL.ice = FAL.ice.filter(t => !t.dead && !t.m.gone && ED.corpses.includes(t.m) && t.m.deadT < corpseLife(t.m) - .5); }, 'global');

/* ---------- bones ---------- */
const FAL_BONES = [['hipL', 'kneeL', 1.1], ['kneeL', 'footL', 1], ['hipR', 'kneeR', 1.1], ['kneeR', 'footR', 1], ['shL', 'elbowL', .9], ['elbowL', 'handL', .8], ['shR', 'elbowR', .9], ['elbowR', 'handR', .8]];
/** a skeleton comes apart: every bone from where it was in the body, the way the blow sends it (heap: straight down) */
function FAL_break(m) {
  const L0 = m.lies, rig = m.rig, J = rig.J, S = rig.o.size || 1, at = p => { const o = rig.worldOffset(p); return [m.x + o[0], m.y + o[1], (m.z || 0) + Math.max(0, o[2])]; }, drop = L0.dieBy === 'heap', far = L0.dieBy === 'blown', q = (a, b) => a + Math.random() * (b - a), out = [];
  const vx = drop ? 0 : m.vx, vy = drop ? 0 : m.vy, add = (kind, a, b, w) => {
    const A = at(a), B = at(b), c = [0, 1, 2].map(i => (A[i] + B[i]) / 2), d = [0, 1, 2].map(i => (B[i] - A[i]) / 2), hi = clamp(c[2] / 26, 0, 1), k = q(.35, 1.05) * (.55 + .6 * hi), t = q(0, TAU), o = q(0, drop ? 26 : far ? 90 : 44);
    out.push({ kind, x: c[0], y: c[1], z: c[2], l: Math.hypot(d[0], d[1], d[2]), yaw: Math.atan2(d[1], d[0]), tip: Math.atan2(d[2], Math.hypot(d[0], d[1])), w, vx: vx * k + Math.cos(t) * o, vy: vy * k + Math.sin(t) * o, vz: drop ? q(-10, 30) : q(20, far ? 170 : 95), wy: q(-9, 9) * (drop ? .4 : 1), wt: q(-14, 14) * (drop ? .4 : 1) });
  };
  for (const [a, b, w] of FAL_BONES) add('bone', J[a], J[b], w * S); const chest = E.V3.lerp(J.hipC, J.shC, .35); add('ribs', chest, J.shC, 2.4 * S); add('hip', J.hipL, J.hipR, 1.5 * S); add('skull', J.head, J.head, rig.o.headR * S); if (rig.o.weapon && J.bladeDir) add('blade', J.handR, E.V3.add(J.handR, E.V3.mul(J.bladeDir, (rig.o.bladeLen || 10) * .92)), 1.2 * S);
  L0.parts = out; L0.busy = true; m.vx = m.vy = m.vz = m.z = 0; sfxAt('hnd_bones', m, { vol: drop ? .8 : 1 }); P.dust(m.x, m.y, 4, 5, { speed: 30 });
}
/** a body of ice, struck: it is lumps of ice now, its head, its chest in two, its hips and its limbs, each from where it was in the body, thrown out from the middle of it and on the way the blow went (ang, or null),
 *  and they skid as ice does, lie, and melt. They are bones by another name: what a step and a picture of those does, it does with these */
const FAL_LUMPS = [['shC', 'shL', 2.7, .5], ['shC', 'shR', 2.7, .5], ['hipL', 'hipR', 2.4, .3], ['hipL', 'kneeL', 1.7, 0], ['kneeL', 'footL', 1.4, 0], ['hipR', 'kneeR', 1.7, 0], ['kneeR', 'footR', 1.4, 0], ['elbowL', 'handL', 1.3, 0], ['elbowR', 'handR', 1.3, 0]];   // (between which two joints, how thick, and how far toward the hips the first end is drawn)
function FAL_lumps(m, ang) {
  if (!m.rig) { BHD_lumps(m, ang); return; }
  const J = m.rig.J, S = m.rig.o.size || 1, out = [], q = (a, b) => a + Math.random() * (b - a), few = FAL.now > FAL.crowd, at = p => { const o = m.rig.worldOffset(p); return [m.x + o[0], m.y + o[1], Math.max(0, o[2]) + (m.z || 0)]; };
  const add = (a, b, w) => {
    const A = at(a), B = at(b), c = [0, 1, 2].map(i => (A[i] + B[i]) / 2), d = [0, 1, 2].map(i => (B[i] - A[i]) / 2), t = Math.atan2(c[1] - m.y, c[0] - m.x) + q(-.7, .7), v = q(22, 74), on = ang === null ? 0 : q(8, 52);
    out.push({ kind: 'ice', x: c[0], y: c[1], z: c[2] + 1, l: Math.max(w * .8, Math.hypot(d[0], d[1], d[2])), yaw: Math.atan2(d[1], d[0]), tip: 0, w, s: Array.from({ length: 8 }, () => q(.62, 1.12)), vx: Math.cos(t) * v + (ang === null ? 0 : Math.cos(ang) * on), vy: Math.sin(t) * v + (ang === null ? 0 : Math.sin(ang) * on), vz: q(40, 130), wy: q(-8, 8), wt: 0 });
  };
  for (const [a, b, w, k] of few ? FAL_LUMPS.slice(0, 5) : FAL_LUMPS) add(E.V3.lerp(J[a], J.hipC, k), J[b], w * S); add(J.head, J.head, m.rig.o.headR * .95 * S);
  Object.assign(m.lies, { ice: false, bones: true, parts: out, busy: true, key: null, melts: 5.2, broke: m.deadT, still: false }); m.vx = m.vy = m.vz = m.z = 0;
}
/** how much of a lump is left, 1 down to 0: whole for a while, and then it goes faster and faster */
const FAL_melted = m => { const u = clamp((m.deadT - m.lies.broke - 1.5) / (m.lies.melts - 1.7), 0, 1); return 1 - u * u; };
/** one step of them: each flies, bounces and lies; whoever walks through them kicks them about */
function FAL_bonesStep(m, dt) {
  const L0 = m.lies, M = ED.L && ED.L.map, ice = !!L0.melts; if (!L0.parts) FAL_break(m); if (ice) { const k = Math.ceil(FAL_melted(m) * 10); if (k !== L0.left) { L0.left = k; if (!L0.busy) L0.key = {}; } }   // (drawn anew each time a tenth of it has gone)
  if (L0.rest) for (const h of ED.heroes) if (h.alive && (h.z || 0) < 3 && Math.abs(h.x - m.x) < 90 && Math.abs(h.y - m.y) < 90) {   // (rest: they have all lain once. Whichever he comes to then he kicks, though others roll still)
    const v = Math.hypot(h.vx, h.vy); if (v < 40) continue; let n = 0;
    for (const p of L0.parts) if (p.lies && !p.gone && Math.hypot(p.x - h.x, p.y - h.y) < 6) { const a = Math.atan2(p.y - h.y, p.x - h.x), k = .25 + .35 * Math.random(); p.vx = h.vx * k + Math.cos(a) * 18; p.vy = h.vy * k + Math.sin(a) * 18; p.vz = 14 + Math.random() * 26; p.wy = (Math.random() - .5) * 16; p.wt = ice ? 0 : (Math.random() - .5) * 8; p.lies = false; n++; }
    if (n) { L0.busy = true; sfxAt(ice ? 'hnd_ice_take' : 'hnd_bones', m, { vol: .45 }); }
  }
  if (!L0.busy) return;
  let on = false; L0.key = null; for (const p of L0.parts) {
    if (p.gone || (p.lies && !p.vz && !p.vx && !p.vy)) continue; const low = p.kind === 'skull' ? p.w * .85 : p.kind === 'ribs' ? 1.4 : p.kind === 'ice' ? 0 : .6; p.vz -= 520 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.yaw += p.wy * dt; p.tip += p.wt * dt;
    if (M && M.heightAt(p.x, p.y) > p.z + 5) { p.x -= p.vx * dt * 1.5; p.y -= p.vy * dt * 1.5; p.vx *= -.35; p.vy *= -.35; }
    const down = low + (p.kind === 'skull' ? 0 : Math.abs(Math.sin(p.tip)) * p.l * .5); if (p.z <= down) {
      if (M && M.floorAt && M.floorAt(p.x, p.y) === 'pit') { if (p.z < -30) p.gone = true; on = true; continue; } p.z = down; const hit = p.vz < -60; p.vz = hit ? -p.vz * .34 : 0; const k = Math.exp(-(p.kind === 'skull' ? 3.4 : p.kind === 'ice' ? 3.2 : 8) * dt); p.vx *= hit ? .6 : k; p.vy *= hit ? .6 : k; p.wy *= hit ? .6 : k; p.wt *= hit ? .4 : 0;
      if (!hit) { const flat = Math.round(p.tip / Math.PI) * Math.PI; p.tip = approach(p.tip, flat, dt * 9); if (p.kind === 'skull') p.yaw += Math.hypot(p.vx, p.vy) * dt * .1; if (Math.hypot(p.vx, p.vy) < 3 && Math.abs(p.tip - flat) < .01) { p.vx = p.vy = p.wy = 0; p.vz = 0; p.lies = true; continue; } }
    } p.lies = false; on = true;
  }
  let X = 0, Y = 0, n = 0; for (const p of L0.parts) if (!p.gone) { X += p.x; Y += p.y; n++; } if (n && !m.MON_dying) { m.x = X / n; m.y = Y / n; }   // (its place goes with them: what is seen, and who walks through them, is asked of that. A bloater's burst stays where it broke)
  if (!on) { L0.busy = false; L0.rest = true; L0.key = {}; }
}
/** the bones as they lie, or fly: one picture */
function FAL_drawBones(m, r, alpha) {
  const L0 = m.lies; if (!L0.parts) return; if (L0.melts) { FAL_drawLumps(m, r, alpha); return; } const view = r.view, sc = view.scale || 1.5, C = m.rig.C, b = E.tones((C && (C.bone || C.skin)) || '#d8cfb4'), mt = E.tones((C && C.metal) || '#b3b8c0'), k = L0.busy ? clamp((m.deadT - .4) / .8, 0, 1) * .34 : .34;
  const P0 = (p, u, w = 0) => { const c = Math.cos(p.yaw), s = Math.sin(p.yaw), f = Math.cos(p.tip) * p.l * u, v = view.p(p.x - m.x + c * f - s * w, p.y - m.y + s * f + c * w, Math.max(.2, p.z + Math.sin(p.tip) * p.l * u)); return v; };
  for (const p of L0.parts) if (!p.gone && p.kind !== 'bone') r.shadow(p.x, p.y, 2.4, .34 * alpha);
  r.actor(m.x, m.y, 0, (g, ox, oy) => {
    const at = q => [ox + q[0], oy + q[1]], line = (p, u0, u1, col, w, side = 0) => { const A0 = at(P0(p, u0, side)), B = at(P0(p, u1, side)); px.line(g, A0[0], A0[1], B[0], B[1], col, Math.max(1, Math.round(w * sc * .62))); };
    for (const p of L0.parts.filter(q => !q.gone).sort((a, c) => view.p(a.x, a.y, 0)[1] - view.p(c.x, c.y, 0)[1])) {
      if (p.kind === 'skull') { const [X, Y] = at(P0(p, 0)), R = Math.max(2, p.w * sc * .9), e = Math.cos(p.yaw) > 0 ? 1 : -1; px.disc(g, X, Y, R, b.sh); px.disc(g, X - .4 * R * .3, Y - .3 * R, R * .8, b.base); px.disc(g, X - R * .3, Y - R * .45, R * .34, b.lt); px.disc(g, X + e * R * .15, Y + R * .12, R * .27, '#1a1018'); px.disc(g, X + e * R * .75, Y + R * .1, R * .22, '#1a1018'); px.rect(g, X + e * R * .1 - 1, Y + R * .62, Math.max(2, R * .7), Math.max(1, R * .26), b.lt); }
      else if (p.kind === 'ribs') { for (let i = -1; i <= 1; i++) { const A0 = at(P0(p, i * .7, -p.w * .8)), B = at(P0(p, i * .7, p.w * .8)); px.line(g, A0[0], A0[1], B[0], B[1], b.sh, Math.max(1, Math.round(sc * .7))); px.line(g, A0[0], A0[1] - 1, B[0], B[1] - 1, b.lt, 1); } line(p, -1, 1, b.base, 1.2); }
      else if (p.kind === 'blade') { line(p, -1, -.62, '#6a5038', 1.6); line(p, -.62, 1, mt.sh, 1.7); line(p, -.6, 1, mt.lt, .8); }
      else { line(p, -1, 1, b.sh, p.w * 1.7); line(p, -.9, .9, b.lt, p.w * .8); for (const u of [-1, 1]) { const [X, Y] = at(P0(p, u)); px.disc(g, X, Y, Math.max(1, p.w * sc * .52), b.base); } }
    }
    const n = Math.ceil(54 * sc); FAL_dark(g, ox - n, oy - n, 2 * n, 2 * n, FAL.dark.plain[0], k);
  }, { own: true, alpha, outline: OPT.outlines !== false && !PERF.low, rim: false, bias: -1, margin: 110, every: L0.key ? 1e9 : 1, key: L0.key || m });
}

/** the lumps of ice: each a block with its top to the light and its side in the dark, less and less of it, and the floor wet under it */
function FAL_drawLumps(m, r, alpha) {
  const L0 = m.lies, view = r.view, sc = view.scale || 1.5, left = Math.max(.1, (L0.left === undefined ? 10 : L0.left) / 10), k = Math.sqrt(left), up = Math.abs(view.bz || 1);
  if (left < 1) r.decal(() => { for (const p of L0.parts) if (!p.gone) r.groundDisc(p.x, p.y, (p.w + p.l * .5) * (.6 + .7 * (1 - left)), '#16263c', .3 * alpha * Math.min(1, (1 - left) * 3)); });
  for (const p of L0.parts) if (!p.gone && p.z > 1) r.shadow(p.x, p.y, p.w, .3 * alpha);
  r.actor(m.x, m.y, 0, (g, ox, oy) => {
    for (const p of L0.parts.filter(q => !q.gone).sort((a, c) => view.p(a.x, a.y, 0)[1] - view.p(c.x, c.y, 0)[1])) {
      const c = Math.cos(p.yaw), s = Math.sin(p.yaw), at = (u, w, i) => { const v = view.p(p.x - m.x + (c * u * p.l - s * w * p.w) * p.s[i] * k, p.y - m.y + (s * u * p.l + c * w * p.w) * p.s[i] * k, p.z); return [ox + v[0], oy + v[1]]; };
      const foot = [at(-1.1, -.6, 0), at(-.2, -1, 1), at(.8, -.9, 2), at(1.15, 0, 3), at(.7, .9, 4), at(-.3, 1, 5), at(-1.1, .7, 6)], h = Math.max(1, p.w * 1.15 * up * k * p.s[7]), top = foot.map(([X, Y], i) => [X, Y - h * (i % 3 ? 1 : .72)]);
      px.poly(g, foot, FAL_BLUE[0]); for (let i = 0; i < 7; i++) { const j = (i + 1) % 7; px.poly(g, [foot[i], foot[j], top[j], top[i]], FAL_BLUE[(i & 1) && foot[i][1] > foot[j][1] ? 1 : 0]); }
      px.poly(g, top, FAL_BLUE[2]); px.poly(g, [top[0], top[1], top[2], top[6]], FAL_BLUE[3]); if (p.w * k > 1.1) px.line(g, top[3][0], top[3][1], top[5][0], top[5][1], FAL_BLUE[1]);
    }
  }, { alpha, outline: OPT.outlines !== false && !PERF.low, outlineColor: FAL.frost, rim: false, bias: -1, margin: 110, every: L0.key ? 1e9 : 1, key: L0.key || m });
}

/* ---------- down, and up again ---------- */
/** the seconds one lies there: its fall (none where it has come down out of the air), and TUNE.floorTime; against a wall its slide down it */
const FAL_len = (lie, landed) => lie === 'seat' ? FAL.slide + .4 * TUNE.floorTime : (landed ? .22 : FAL.down) + TUNE.floorTime * (landed ? .7 : 1);
/** how the one act a has laid down lies: its own word, on another copy the one that came with it */
const FAL_lie = (m, a) => { const w = (a.rig || m.rigState || NONE_SAID).lie; return FAL_sides.has(w) ? w : 'back'; }, NONE_SAID = {};
/** what one that is laid down wears, by how far it is (u: 0 to .5 it goes down and lies, to 1 it gets up): lie travels with its act, so every copy works it out */
function FAL_wear(m, u, a) {
  const lie = FAL_lie(m, a); if (u >= .5) return { getUp: clamp((u - .5) * 2, .001, 1), hurt: false, expr: 'wince' };
  if (lie === 'seat') return { splat: clamp(u * 2 * FAL_len(lie) / FAL.slide, .001, 1), hurt: false }; return { down: 1, expr: 'wince' };
}
def('foeActs', 'floored', { rank: 3, noMind: true, wear: { rig: FAL_wear, ...Object.fromEntries(['blob', 'crawler', 'worm', 'eye', 'wisp'].map(K => [K, (m, u, a) => BHD_floorWear(m, u, a)])) },
  update(own, m, a, all) {   // (by the step with nothing taken off: one that lies there dazed gets up in its time all the same)
    const dt = m.st.freeze ? 0 : all, tr = m.traction === undefined ? 1 : m.traction; a.c += m.air && a.c > .34 ? 0 : dt;
    if (!m.air) {   // it slides as one that staggers does, not as one held still (foeActStep has slowed it so)
      const k = Math.exp(6 * dt * tr), sp = Math.hypot(m.vx, m.vy) * k, v = Math.max(0, sp - (a.c < .3 ? 120 : 700) * tr * dt); if (sp > .01) { m.vx *= k * v / sp; m.vy *= k * v / sp; } if (v > 60 && Math.random() < dt * 16) P.dust(m.x, m.y, 0, 1, { speed: 18, size: 1 });
    }
    if (a.c < .34 && m.rig && a.rig.lie !== 'seat' && (m.vx || m.vy)) { const v = Math.hypot(m.vx, m.vy), at = v > 90 && FAL_wall(m, m.vx / v, m.vy / v); if (at) { FAL_sit(m, a, at, v); return true; } }   // (still going over: flat against it. Down already, it only slides up to it)
    a.u = a.c < a.len ? .5 * a.c / a.len : .5 + .5 * (a.c - a.len) / (1.02 / FAL.up); a.noPush = a.c > .3 && a.u < .5; a.room = a.u < .5 ? undefined : clamp((a.u - .5) * 2.3, 0, 1); m.lying = a.u < .5 && m.rig ? a.rig.lie : null; return a.u < 1;   // (room: whoever stands on it is put aside by it as it gets up, and it by him, by and by)
  },
  struck(hit, m, a) {   // struck where it lies: jolted (its stagger says so), shoved a little, or sent up into the air
    if (a.u >= .5 || !hit) return; const ang = hit.ang !== undefined ? hit.ang : angTo(hit.src || m, m), w = m.mass || 1;
    if ((hit.up || 0) >= 60 && !m.air) { endFoeAct(m, 'flung' /* not words */); m.vz = hit.up * TUNE.knockUp / Math.sqrt(w); m.z = Math.max(m.z, .5); m.air = true; m.flew = null; return; }
    if (a.noPush) { const k = Math.min(110, (hit.kb || 0) * .45) * TUNE.knockback / w; m.vx += Math.cos(ang) * k; m.vy += Math.sin(ang) * k; }
  },
  end(why, m) { m.lying = null; if (why !== 'done') return; m.lies = undefined; m.floorT = game.time + TUNE.floorRest; m.cool = Math.max(m.cool || 0, .25); foeTold('risen', { m, how: 'hand' }); },
  show(dt, m, a) { if (a.net && m.rig) m.lying = a.u < .5 ? FAL_lie(m, a) : null; const v = m.rig && m.rig.events; if (!v || v === a.heard) return; a.heard = v; for (const e of v) if (e.type === 'beat' && e.beat === 'lands') { sfxBody(m, { hard: .5 }); P.dust(m.x, m.y, 0, 3, { speed: 36, size: 1.1 }); } } });
/** down the wall it has met (at: FAL_wall's), at speed v: the act that has it goes on from there */
function FAL_sit(m, a, at, v) {
  m.facing = at.ang + Math.PI; m.x = at.x; m.y = at.y; m.vx = m.vy = m.vz = 0; m.air = m.z > .5; a.rig = { lie: 'seat' /* not words */ }; a.c = 0; a.u = 0; a.len = FAL_len('seat'); a.noPush = true; m.lying = 'seat';
  foeCrash(m, { into: 'wall', by: foeCredit(m), indirect: HPW_incidental(m), ang: at.ang, speed: v, look(x, y, z) { sfxBody(m, { into: 'wall', hard: .7 }); P.dust(x, y, z, 7, { speed: 36 }); P.bits(x, y, z, 4, SKM_ROCK); shake(1.4); } });
}
/** may foe m be laid flat now (not one the earth has hold of still) */
const foeMay = m => (FAL_man(m) ? !m.canFly : BHD_is(m)) && m.alive && m.hp > 0 && !m.boss && !m.arch.bossBody && m.arch.stagger !== false && !m.st.freeze && !(m.act && m.act.rank >= 3) && !(m.spawnT > 0) && !m.falling && !(foeSunk(m) && m.act.u < FAL.out);
/** how much of its height foe m has now, 1 as it stands, a third as it lies, or what its act says (its row's stands(m, a)): whatever hangs over its head and whoever steps over it goes by that (foeTop, 30-foe-acts.js). By its act alone, so that every copy says the
 *  same, whoever is looking */
function foeStands(m) {
  const a = m.act, n = a && a.name; if (a && a.spec && a.spec.stands) return a.spec.stands(m, a); if (n !== 'floored' && n !== 'rising' && n !== 'flipped') return 1; if (n === 'rising') return foeSunk(m) ? lerp(.15, 1, clamp((a.u - .3) / .6, 0, 1)) : 1;
  const low = FAL_lie(m, a) === 'seat' ? .65 : .32; return a.u < .5 ? lerp(1, low, clamp(a.u * 2 * FAL_len('back') / .4, 0, 1)) : lerp(low, 1, E.ease.inOut(clamp(a.u * 2 - 1, 0, 1)));
}
/** foe m is laid flat, by the side it was struck on (from) or so (lie); landed: it has come down so out of the air. Its act, or null */
function foeFloor(m, o = {}) {
  if (!foeMay(m)) return null; const lie = o.lie || E.lieBy(o.from), a = foeAct(m, { name: 'floored', rig: { lie }, c: o.landed ? .2 : 0, len: FAL_len(lie, o.landed) }); if (!a) return null;
  if (o.landed) a.len += .2; a.len += TUNE.floorTime * (Math.random() - .5) * .6; m.lying = m.rig ? lie : null;   // (each a little longer or shorter: a crowd does not get up as one)
  MOV.applied = true; foeTold('felled', Object.assign({ m, by: o.by || m.hitBy || foeCredit(m) }, lie === 'back' || lie === 'seat' ? null : { lie })); return a;
}
/** foe m, on its way that way (ang), meets a wall: flat on it, down it, sat at its foot */
function foeWalled(m, ang) {
  if (m.act && m.act.name === 'floored') endFoeAct(m, 'act'); if (!foeMay(m)) return null; const at = m.rig && FAL_wall(m, Math.cos(ang), Math.sin(ang)); if (!at) return foeFloor(m, { from: E.angDiff(m.facing, ang + Math.PI), landed: true });
  const a = foeAct(m, { name: 'floored', rig: { lie: 'seat' }, c: 0, len: FAL_len('seat') }); if (!a) return null; m.facing = at.ang + Math.PI; m.x = at.x; m.y = at.y; m.vx = m.vy = m.vz = 0; m.air = m.z > .5; m.lying = 'seat' /* not words */; MOV.applied = true; foeTold('felled', { m, by: foeCredit(m) }); return a;
}
/** a blow has struck foe m (foeReact): heavy for its weight it lays it flat. (One that launches it does that by itself: foeCameDown) */
function foeFelled(m, hit) {
  if (beastAnswers(m, hit)) return; if (!foeMay(m) || m.air || (m.z > 2 && m.rig) || m.sp || game.time < (m.floorT || 0) || m.MON_blockedAt === game.time) return;
  if (!FAL_fells(hit, m.mass, [1, 1.3, 1.6, 9][m.elite || 0])) return;
  if (!foeFloor(m, { from: foeFrom(m, hit), by: hit.src }) || FAL_on(m.x, m.y) === 'ice') return;   // (on ice its feet go from under it, and it slides on, into whoever stands there)
  if (hit.pins) { m.vx = m.vy = 0; return; }   // (it goes down where it stands: whoever felled it is on it)
  FAL_hop(m, FAL_drop(m) ? 1 : .68); m.air = true;   // (off its feet. With a drop ahead it has all of the shove)
}
const FAL_on = (x, y) => ED.L && ED.L.map && ED.L.map.floorAt ? ED.L.map.floorAt(x, y) : null;
/** does the way foe m is thrown lead over a drop, as far as a shove goes */
function FAL_drop(m) { const v = Math.hypot(m.vx, m.vy); if (v < 40) return false; for (let d = 8; d <= Math.min(96, v * .45); d += 8) { const t = FAL_on(m.x + m.vx / v * d, m.y + m.vy / v * d); if (t === 'pit' || t === 'deep') return true; } return false; }
/** foe m has come down out of the air at v, launched and not in anything's hands (foeLands): flat, where it was sent up hard. (By the speed it lands with, not by its picture: nobody may be looking) */
function foeCameDown(m, v) { const F = m.flew, sp = Math.hypot(m.vx, m.vy); m.flew = null; if (-v * Math.sqrt(m.mass || 1) >= FAL.hop * .92) foeFloor(m, { lie: F && Math.abs(ED.t - F.at) < .1 ? F.lie : null, from: sp > 20 ? E.angDiff(m.facing, Math.atan2(-m.vy, -m.vx)) : 0, landed: true }); }
/** does foe m lie flat there, so that a cut at the height of a chest is over it */
const FAL_flat = m => !!m.lying && m.lying !== 'seat' && !m.air;
/** does this blow go over foe m, that lies there: a cut at the height of a chest, where it strikes somebody who stands. Who that is the blow itself says, its cone (CONE, 10-combat.js): a cut that would find nobody on
 *  his feet finds the one on the floor, whatever he meant */
function foeOverIt(m, hit) {
  if (!CONE || !FAL_flat(m)) return false; const h = heroOf(hit.src), at = h && h.act && h.act.rig && h.act.rig.attack; if (!at || !at.spec || at.phase !== 'active' || !FAL.high.has(at.spec.name) || (hit.tags || []).some(t => t === 'aoe' || t === 'proc' || t === 'dot') || heroLow(h, at.spec)) return false;
  const [x, y, a, range, half] = CONE; let up = false; eachEnemy('hero', x, y, range, u => { if (!FAL_flat(u) && inCone(u, x, y, a, half)) up = true; }); return up;
}
/** does hero h, in this blow (its spec), strike down: he cuts at the height of a chest and all that this blow reaches (the action's reach) lies on the floor. Settled once a blow, as he winds up for it */
function heroLow(h, spec) {
  const W = h.FAL_low || (h.FAL_low = {}); if (W.spec === spec && Math.abs(ED.t - W.t) < .6) return W.low; W.spec = spec; W.t = ED.t; W.low = false; if (MOV.off || !FAL.high.has(spec.name)) return false;
  const [range, half] = h.act && h.act.reach ? h.act.reach(spec) : [30, 1.35]; let up = 0, down = 0; eachEnemy('hero', h.x, h.y, range + 2, m => { if (inCone(m, h.x, h.y, h.facing, half)) { if (FAL_flat(m)) down++; else up++; } }); return (W.low = down > 0 && !up);   // (2: the way he steps into it)
}
/** his cut as his body is told it (updateHero): at one on the floor he bends to it and the blade goes low. Its own spec, one for each blow, so that the wind-up and the strike are one swing */
function heroCuts(h, rs) {
  const at = rs.attack; if (!at || !at.spec || MOV.off || !FAL.high.has(at.spec.name) || !heroLow(h, at.spec)) return; const W = h.FAL_low, s = at.spec;
  if (W.of !== s) { W.of = s; W.cut = Object.assign(Object.create(Object.getPrototypeOf(s)), s, { z0: -7, z1: -13, crouch: Math.max(1.3, s.crouch || 0), lean: Math.max(.8, s.lean || 0) }); } rs.attack = Object.assign({}, at, { spec: W.cut });
}
BUS.on('crashed', e => { const m = e.m; if (m && e.into === 'wall' && m.alive && !(m.act && m.act.rank >= 3) && e.speed > 90) foeWalled(m, e.ang); });   // (kicked, or slid over the ice, into one. What was thrown or launched: as its act ends, below)
for (const id of ['thrown', 'launched']) { const S = REG.foeActs[id], was = S.end; S.end = (why, m, a) => { if (was) was(why, m, a); if (!m.alive || !(why === 'floor' || why === 'wall' || why === 'thing')) return; const v = Math.atan2(m.vy, m.vx); if (why === 'wall') foeWalled(m, v + Math.PI); else if (!m.air) foeFloor(m, { lie: m.lies && m.lies.lie, from: E.angDiff(m.facing, v + Math.PI), landed: true }); if (!m.lying) m.lies = undefined; }; }   // (at a wall it has been thrown back a little by then. What its thrower said of how it lies is over as it stands again)

/* ---------- in the air ---------- */
/** the words of a foe that has been launched: over in the air, its limbs loose, to land flat; a short flight only lays it down. Its flight is worked out as it is first seen up there, and anew when it is sent up again */
function FAL_flight(m) {
  let F = m.flew; const vz = m.vz || 0, g = 520 * TUNE.gravity, sp = Math.hypot(m.vx, m.vy);
  if (!F || vz > F.vz + 60 || !(Math.abs(ED.t - F.at) < .3)) { const T = (vz + Math.sqrt(Math.max(0, vz * vz + 2 * g * (m.z || 0)))) / g, by = sp > 20 ? E.lieBy(E.angDiff(m.facing, Math.atan2(-m.vy, -m.vx))) : 'back', k = T >= 1 ? -1 : T >= .46 ? 1 : 0; F = m.flew = { t0: ED.t, T, k, lie: k > 0 ? FAL.other[by] : by, v0: vz * Math.sqrt(m.mass || 1) }; }
  F.vz = vz; F.at = ED.t; if (F.v0 < FAL.hop * .92 && F.T < .46) return null; const s = { down: 1, lie: F.lie, hurt: true, air: true, expr: 'shout' }; if (F.k) s.tumble = F.k * clamp((ED.t - F.t0) * foeClock(m) / F.T, .001, 1); return s;   // (ED.t: the world's own clock, that stands still while a panel holds the world)
}
def('foeWears', 'launched_up', { rank: 15, when: m => m.air && !m.act && FAL_man(m) && !m.st.freeze, rig: FAL_flight });
REG.foeActs.launched.wear = { rig: m => FAL_man(m) ? FAL_flight(m) : null };   // (off a pad: 47-mechanics-b.js)
/** does foe m go over in the air by its own body (then nothing else need turn it round) */
const foeTumbles = m => FAL_man(m);

/* ---------- up out of the floor ---------- */
const FAL_BARE = new Set(['bridge', 'span', 'water', 'deep', 'shallow', 'ice', 'rail', 'lava', 'pit']);   // (floors nobody climbs out of)
/** how foe m comes, in the middle of a depth: 'earth', 'thread', 'flame', 'well', 'smoke', or null: it fades in, as what flies does. By its kind and the floor under it, so every copy says the same */
function foeComesBy(m) {
  if (MOV.off || m.boss || m.canFly || m.arch.bossBody) return null; const tag = FAL_on(m.x, m.y);
  if (m.build === 'rig') return (m.arch.tags || []).includes('undead') && !FAL_BARE.has(tag) ? 'earth' : 'smoke'; if (m.build === 'crawler') return 'thread'; if (m.kind === 'imp') return 'flame'; return m.build === 'blob' ? 'well' : null;
}
const FAL_COMES = { earth: () => TUNE.riseTime, thread: () => .75, flame: () => .5, well: () => .6, smoke: () => .55 };
/** what one that comes has of its body's own fields meanwhile, on every copy: found by nobody till it is half there, and out of its smoke or its flame by and by. Its way */
function FAL_comes(m, a) { const w = foeComesBy(m); m.untargetable = a.u < (w === 'earth' ? FAL.half : .5); if (w === 'smoke' || w === 'flame') m.fade = clamp(a.u * 2.4, .05, 1); m.FAL_came = Math.max(.001, a.u); return w; }
/** foe m as it is first seen, coming so (act a): made in the middle of a frame, it would be drawn standing there, whole, before its body has had a step */
function FAL_first(m, a) {
  if (FAL_comes(m, a) === 'thread') m.z = 64; const w = foeWears(m); if (m.rig) m.rig.update(1e-4, w); else if (m.blob) { m.blob.update(1e-4, w); m.blob.sq = Math.max(-.45, w.squash || 0); m.blob.sqV = 0; } else if (m.body && m.body.update) m.body.update(1e-4, m);
}
def('foeActs', 'rising', { rank: 2, noMind: true, noPush: true, noFall: true,
  wear: {
    rig(m, u) { return foeComesBy(m) === 'earth' ? { unearth: Math.max(.001, u), hurt: false } : { pose: u < .6 ? 'crouch' : null, hurt: false }; },
    blob: (m, u) => { const k = Math.sin(clamp(u * 1.25, 0, 1) * Math.PI) * .3; return { squash: u < .55 ? -.85 + 1.55 * u : k - (u > .8 ? (u - .8) * 1.2 : 0), squint: u < .7, flap: 1 }; },
    crawler: (m, u) => ({ curl: u < .8 ? .9 : (1 - u) * 4.5, dash: u > .85 ? 1 : 0 })
  },
  update(own, m, a) { if (FAL_comes(m, a) === 'thread') m.z = 64 * Math.pow(1 - clamp(a.u / .82, 0, 1), 1.6); m.vx = m.vy = 0; },
  end(why, m, a) { m.fade = undefined; m.untargetable = m.FAL_came = false; if (m.alive && foeComesBy(m) === 'thread' && m.z > 0) m.air = true; if (why === 'done') { m.cool = Math.max(m.cool || 0, .2); foeTold('risen', Object.assign({ m }, foeComesBy(m) === 'earth' ? { how: 'earth' } : null)); } },
  show(dt, m, a) {
    if (a.net) FAL_comes(m, a); const w = foeComesBy(m), S = (m.rig && m.rig.o.size) || m.scale || 1, q = () => (Math.random() - .5) * 13 * S, first = !a.FAL_seen; a.FAL_seen = true;
    if (w === 'earth') {
      if (first) { sfxAt('hnd_earth', m, { vol: .8 }); P.bits(m.x, m.y, 1, 8, FAL_DIRT); P.dust(m.x, m.y, 0, 3, { speed: 34, size: 1, color: '#5a4a3a' }); }
      if (a.u < .72 && Math.random() < dt * 22) P.bits(m.x + q(), m.y + q() * .6, 1, 1, FAL_DIRT); if (a.u > .3 && a.u < .8 && Math.random() < dt * 8) P.dust(m.x + q(), m.y + q() * .6, 0, 1, { speed: 14, size: 1, color: '#5a4a3a' });
      const v = m.rig && m.rig.events; if (v && v !== a.heard) { a.heard = v; for (const e of v) if (e.type === 'beat') { if (e.beat === 'hauls') { sfxAt('hnd_earth', m, { vol: 1, pitch: .85 }); P.bits(m.x, m.y, 2, 9, FAL_DIRT); P.dust(m.x, m.y, 0, 7, { speed: 40, color: '#5a4a3a' }); } else if (e.beat === 'lurches') sfxBody(m, { hard: .15 }); } }
    } else if (w === 'smoke') { if (first) { sfxAt('hnd_whoosh', m, { vol: .4, pitch: .7 }); P.smoke(m.x, m.y, 10, 9, { size: 4, color: '#3a3448', dark: '#1c1826', light: '#5a5268' }); } if (a.u < .6 && Math.random() < dt * 30) P.smoke(m.x + q(), m.y + q() * .6, 4 + Math.random() * 18, 1, { size: 3, color: '#3a3448', dark: '#1c1826', light: '#5a5268' }); }
    else if (w === 'flame') { if (first) { sfxAt('hnd_fire', m, { vol: .7 }); P.fire(m.x, m.y, 4, 10, { size: 4, speed: 20 }); P.ring(m.x, m.y, 2, 16, '#ff8a3a', .3); } if (a.u < .7 && Math.random() < dt * 40) P.fire(m.x + q() * .7, m.y + q() * .5, 2 + Math.random() * 10, 1, { size: 3, speed: 10 }); }
    else if (w === 'well') { if (first) P.ring(m.x, m.y, 2, m.r + 6, m.blob ? m.blob.C.base : '#8ae04a', .35); if (a.u < .6 && Math.random() < dt * 16) P.bits(m.x + q() * .6, m.y + q() * .4, 2, 1, m.blob ? [m.blob.C.base, m.blob.C.lt] : FAL_DIRT); }
  } });
const FAL_DIRT = ['#4a3a2a', '#6a5a44', '#2a2018'];
/** foe m, just made, comes up out of the floor, down on its thread, out of its smoke (foeComesBy says which); dur: seconds. Its act, or null where it only fades in */
function foeRises(m, o = {}) { const w = foeComesBy(m); if (!w) return null; const a = foeAct(m, { name: 'rising', dur: o.dur || FAL_COMES[w]() }); if (!a) return null; m.spawnT = 0; MOV.applied = true; FAL_first(m, a); return a; }
BUS.on('spawn', e => { if (e.m.spawnT > 0 && ED.mode !== 'gallery' && ED.net !== 'client') foeRises(e.m); }, 'global');

/* ---- as it comes: the hole in the floor, and what of the body is under it still; a spider's thread ---- */
const foeSunk = m => !!m.act && m.act.name === 'rising' && m.build === 'rig' && foeComesBy(m) === 'earth';
/** how far out of the floor its body is: as it comes, or as it goes back down, slain */
const FAL_outBy = m => (m.act ? m.act.u : m.lies && m.lies.sunk ? FAL_left(m.lies) : 1);
/** the broken earth for a body of size S in a view: the hole, and the clods of its near rim; baked, a picture for each of eight sizes as it opens and shuts. { hole, rim: canvases, x, y: where its middle is in them, W, H: how wide and how deep it is on the screen } */
const FAL_earth = new Map();
function FAL_hole(view, S, k) {
  const q = Math.max(1, Math.round(k * 8)), th = ED.L && ED.L.map && ED.L.map.types && ED.L.map.types[1], side = (th && th.side) || '#4a3a2a', sc = view.scale || 1.5, flat = Math.max(.4, Math.abs(view.p(0, 1, 0)[1] - view.p(0, 0, 0)[1]) / sc), key = side + ':' + S + ':' + sc.toFixed(2) + ':' + flat.toFixed(2) + ':' + q; let e = FAL_earth.get(key); if (e) return e;
  if (FAL_earth.size > 96) FAL_earth.clear(); const c = E.tones(side), W = 9.5 * S * sc, H = W * flat, u = q / 8, x = Math.ceil(W + 6 * sc), y = Math.ceil(H + 6 * sc), cv = () => { const o = document.createElement('canvas'); o.width = 2 * x; o.height = 2 * y; return o; }, hole = cv(), rim = cv(); let g = hole.getContext('2d');
  px.ell(g, x, y, W * u + 2, H * u + 1.5, c.deep); px.ell(g, x, y, W * u, H * u, '#140e14'); px.ell(g, x, y + 1, W * u * .8, H * u * .7, '#08050a');
  g = rim.getContext('2d'); for (let i = 0; i < 9; i++) { const a = .15 + i / 8 * (Math.PI - .3), X = x + Math.cos(a) * W * u, Y = y + Math.sin(a) * H * u, s = (1.1 + (i * 7 % 3) * .5) * sc * .7 * u; if (s < .6) continue; px.ell(g, X, Y, s * 1.3, s, c.deep); px.ell(g, X - .5, Y - 1, s * .9, s * .65, i % 2 ? c.lt : c.base); }
  FAL_earth.set(key, e = { hole, rim, x, y, W, H }); return e;
}
const FAL_open = u => clamp(u * 9, 0, 1) * clamp((1.02 - u) * 7, 0, 1);
/** the holes that are open, a step: each as far as whoever is in it has it, and when nobody is in it any more (it is up; it was slain, or something has pulled it out) it shuts, in a third of a second. Every copy keeps its own */
function FAL_holes(dt) {
  const H = FAL.holes, on = m => { let q = H.get(m); if (!q) H.set(m, q = { x: m.x, y: m.y, S: m.rig.o.size || 1, k: 0, on: true }); q.k = FAL_open(FAL_outBy(m)); q.on = true; };
  for (const m of ED.foes) if (foeSunk(m)) on(m); for (const m of ED.corpses) if (m.lies && m.lies.sunk && !m.gone) on(m); for (const [m, q] of H) { if (!q.on && (q.k -= dt * 3) <= 0) H.delete(m); q.on = false; }
}
BUS.on('levelEnd', () => FAL.holes.clear(), 'global');
/** what of it is under the floor is rubbed out of its picture, all that is below the near rim of the hole; and the clods of the rim lie before it (after its own drawing, in its canvas: its actor says own) */
function foeRubbed(g, ox, oy, view, m) {
  const u = FAL_outBy(m), S = m.rig.o.size || 1, sc = view.scale || 1.5, gone = clamp((u - .7) / .06, 0, 1); if (gone >= 1) return;   // (both its feet are up by then)
  const e = FAL_hole(view, S, FAL_open(u)), X = Math.round(ox), Y = Math.round(oy + gone * 12 * sc), H = Math.ceil(e.H), w = Math.ceil(30 * S * sc), lo = Math.ceil(46 * S * sc);
  for (let i = 0; i < H; i++) { const q = Math.round(Math.sqrt(1 - i * i / (e.H * e.H)) * e.W); g.clearRect(X - w, Y + i, w - q, 1); g.clearRect(X + q, Y + i, w - q, 1); } g.clearRect(X - w, Y + H, 2 * w, lo - H); g.drawImage(e.rim, X - e.x, Math.round(oy) - e.y);
}
BUS.on('draw', ({ r }) => {   // (the holes in the floor; the thread a spider comes down on)
  for (const q of FAL.holes.values()) if (q.k > 0 && r.visible(q.x, q.y, 0)) r.decal(g => { const [X, Y] = r.w(q.x, q.y, 0), e = FAL_hole(r.view, q.S, q.k); g.drawImage(e.hole, Math.round(X) - e.x, Math.round(Y) - e.y); });
  for (const m of ED.foes) if (m.act && m.act.name === 'rising' && m.build === 'crawler' && r.visible(m.x, m.y, m.z, 20, 20, 120)) { const u = m.act.u; r.queue(m.x, m.y, m.z + 3, g => { const [X, Y] = r.w(m.x, m.y, m.z + 4), [, T0] = r.w(m.x, m.y, m.z + 90); px.blend(g, .75 * clamp((1 - u) * 6, 0, 1), 'normal', () => px.line(g, X, Y, X, T0, '#d8d4e4', 1)); }, { bias: -.2 }); }
}, 'global');
/* a handle for tests and tools */
window.__edFalls = { FAL, foeDiesBy, foeFloor, foeWalled, foeRises, foeComesBy, foeOverIt, heroLow, corpseLife, foeShatter, foeLiesSay, foeLiesPut, foeStands, foeAslant };
