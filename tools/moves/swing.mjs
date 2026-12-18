// The swinging suite (engine/my-3d2dge.js, section 17n: an E.Mover hangs from a point on a rope and swings: a
// grapple's hook, a ring, a vine), each case scripted with no browser, at the engine's own 120 steps a second.
//   The rope:
//   1. taking hold: swingFrom gives the rope (the point, its length now, the length it reels to); what it refuses;
//      what it lets go of to take hold; which way it faces
//   2. a weight on a rope: hung at rest it stays; let go from the side it swings, the rope's length held, no higher
//      than it began; its speed under the point and its period are a pendulum's; in any direction
//   3. the stick pumps it: with the swing it builds, against it it dies, sideways it turns; swingPump
//   Letting go:
//   4. a jump press lets go with its speed and a hop, a crouch press without, release(up) is the game's own; flung,
//      it keeps its speed until it lands, the stick steering and braking; a fall is counted from where it let go
//   5. the ground under a swing ends it; a wall stops it and the rope goes on holding; a rope it cannot follow lets go
//   On its feet:
//   6. it walks as ever as far as the rope lets it, and is held back at its end; a jump on a slack rope keeps it;
//      keep: true keeps a rope that held it in the air; off a ledge it swings
//   7. reeling: a shorter len hoists it, from the side it is drawn along first; a longer one pays out; swingReel;
//      a len that is no length is ignored
//   8. a point the game moves takes it along; one gone too far lets go
//   Others:
//   9. on the rope it does not twirl, pick up, stomp, slam or catch a ledge; let go, it does again: a ledge catches
//      it, a twirl off the hop is a spin jump
//  10. what ends it: a hit, a hazard, a respawn, being picked up, an action, the water (a rope kept tied too),
//      stamina (tire.swing)
//  11. the figure: swing in the rig's state, every joint a number, the body in line with the rope whichever way it
//      faces, its hands at the rope's end; on its feet it is drawn as ever
//   All of it:
//  12. a game with no rope goes as it did: the same run with the part left out
//  13. random input and ropes among walls, plateaus and water with every option on: no error, no number that isn't
//      one, never in a wall, never further from the point than the rope allows; the same seed gives the same run
// Usage: node tools/moves/swing.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load('full', { modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, HZ = 33, G = 700, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), f3 = v => (+v).toFixed(3), near = (a, b, e = 1e-6) => Math.abs(a - b) <= e;
const rng = seed => { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const last = R => R.log[R.log.length - 1], first = (R, f) => R.log.find(f), maxOf = (R, f) => R.log.reduce((m, l) => Math.max(m, f(l)), -Infinity), minOf = (R, f) => R.log.reduce((m, l) => Math.min(m, f(l)), Infinity);

// maps of 16-unit cells: '#' a wall 48 high, 'P' a plateau 60 up, '~' deep water (blocked floor)
const TYPES = { 1: { h: 48 }, 2: { h: 60 } }, LEGEND = { '#': 1, P: 2, '~': { floor: 'water', block: true } };
const flat = (w = 40, h = 20) => new E.TileMap({ w, h });
const tiles = rows => new E.TileMap({ rows, legend: LEGEND, types: TYPES });
const lane = (mid, n = 13, w = 40) => tiles(Array.from({ length: n }, () => mid.padEnd(w, '.')));   // every row the same: what is in the way lies right across it
// is the body's middle inside a wall that stands over its feet, or off the map?
const inWall = (map, b) => { const c = map.cell(Math.floor(b.x / map.T), Math.floor(b.y / map.T)); return c < 0 || (c > 0 && map.types[c].h > b.z + 2.01); };

/** a hero and a rope: at [x, y, z] (air: off its feet), take [x, y, z, len] is the rope it takes before the first
 *  step; go(i, hero, R) gives the intent of step i; each(l, hero, R) sees every step. R.log has every step */
function play({ map = flat(), at = [100, 100, 0], air = false, o = {}, take, v, go = () => ({}), steps = 240, each, rig: rigO, face }) {
  const hero = new E.Mover(Object.assign({ x: at[0], y: at[1], z: at[2] || 0, r: 5 }, o)), rig = rigO === false ? null : new E.Humanoid(Object.assign({ seed: 7 }, rigO));
  if (air) hero.onGround = false; if (v) { hero.vx = v[0]; hero.vy = v[1]; hero.vz = v[2] || 0; } if (face !== undefined) hero.facing = face;
  const R = { map, hero, rig, log: [], nan: 0, err: null, took: take ? hero.swingFrom(...take) : null, wall: 0 };
  try {
    for (let i = 0; i < steps; i++) {
      const c = go(i, hero, R);
      hero.update(DT, map, c || {});
      const S = hero.swinging, rs = hero.rigState(); if (rig) rig.update(DT, rs);
      if (![hero.x, hero.y, hero.z, hero.vx, hero.vy, hero.vz, hero.facing].every(Number.isFinite) || (S && ![S.x, S.y, S.z, S.L].every(Number.isFinite))) R.nan++;
      if (rig) for (const k in rig.J) { const q = rig.J[k]; if (q && !(Number.isFinite(q[0]) && Number.isFinite(q[1]) && Number.isFinite(q[2]))) R.nan++; }
      if (!hero.action && inWall(map, hero)) R.wall++;   // (an action, a hop down or a climb, passes through an edge)
      const l = { i, x: hero.x, y: hero.y, z: hero.z, vx: hero.vx, vy: hero.vy, vz: hero.vz, sp: Math.hypot(hero.vx, hero.vy), g: hero.onGround, f: hero.facing, sw: !!S, L: S ? S.L : 0, taut: !!S && S.taut, d: S ? Math.hypot(hero.x - S.x, hero.y - S.y, hero.z + (hero.swingZ === undefined ? HZ : hero.swingZ) - S.z) : 0, fell: hero.fell, hurt: hero.hurt, landed: hero.landed, rs };
      if (each) each(l, hero, R); R.log.push(l);
    }
  } catch (e) { R.err = e; }
  return R;
}
const fine = R => !R.err && R.nan === 0 && R.wall === 0 && warns.length === 0;
const why = R => R.err ? String(R.err.stack || R.err).slice(0, 300) : R.nan ? `${R.nan} numbers that are none` : R.wall ? `${R.wall} steps in a wall` : warns[0] || '';
// a rope straight overhead: the hero hung at rest under (100, 100), its feet at z, the rope L long
const hung = (L = 50, z = 40, more = {}) => Object.assign({ at: [100, 100, z], air: true, take: [100, 100, z + HZ + L] }, more);
// let go from the side: its hands level with the point, L to its west (or along dir)
const level = (L = 40, zP = 140, dir = [1, 0], more = {}) => Object.assign({ at: [200 - dir[0] * L, 100 - dir[1] * L, zP - HZ], air: true, take: [200, 100, zP] }, more);

console.log('\nSwinging: a mover hangs from a point and swings (engine/my-3d2dge.js, section 17n)\n');

// ---------------------------------------------------------------------------------------------------------------
console.log('1. taking hold');
{
  const h = new E.Mover({ x: 100, y: 100, z: 40, r: 5 }); h.onGround = false;
  check('a mover has no rope until it takes one: swinging is null, release() false', h.swinging === null && h.release() === false && Object.keys(h).includes('swinging'));
  const ok = h.swingFrom(130, 100, 113), S = h.swinging;
  check('swingFrom(x, y, z) takes hold: true, and swinging is the point and the rope, as long as from the point to its hands', ok === true && !!S && S.x === 130 && S.y === 100 && S.z === 113 && near(S.L, 50) && near(S.len, 50) && S.taut === false, S && JSON.stringify(S));
  check('its hands are swingZ over its feet (33; a body with swingZ: 43 holds it 10 higher)', (() => { const b = new E.Mover({ x: 100, y: 100, z: 40, swingZ: 43 }); b.onGround = false; b.swingFrom(130, 100, 123); return near(b.swinging.L, 50); })());
  const g = new E.Mover({ x: 100, y: 100, z: 0 }); g.swingFrom(100, 100, 113, 30);
  check('a length given is the length it reels to: the rope starts as long as it is', near(g.swinging.L, 80) && g.swinging.len === 30, JSON.stringify(g.swinging));
  const lens = [0, -5, NaN, undefined, null, 'x', 1].map(n => { const b = new E.Mover({ x: 100, y: 100, z: 0 }); b.swingFrom(100, 100, 113, n); return b.swinging.len; });
  check('a length that is none (0, below 0, no number) is the rope as it is; one too short is 4', lens.slice(0, 6).every(n => near(n, 80)) && lens[6] === 4, lens.join(' '));
  const z0 = new E.Mover({ x: 100, y: 100, z: 0 }); z0.swingFrom(100, 100, HZ);
  check('taken at the point itself, the rope is 4 long', near(z0.swinging.L, 4));
  const bad = [[NaN, 100, 100], [100, Infinity, 100], [100, 100, undefined], ['a', 100, 100], []].map(a => { const b = new E.Mover({ x: 100, y: 100, z: 0 }); return [b.swingFrom(...a), b.swinging]; });
  check('a point that is no place is refused: false, and no rope', bad.every(r => r[0] === false && r[1] === null));
  const no = (set, o) => { const b = new E.Mover(Object.assign({ x: 100, y: 100, z: 0, r: 5 }, o)); set(b); return b.swingFrom(100, 100, 120) === false && b.swinging === null; };
  check('refused while carried, in an action, knocked, down, in a hazard or afloat', no(b => { b.heldBy = {}; }) && no(b => { b.dodge(); }) && no(b => { b.knock({ x: 90, y: 100 }); }, { hits: true }) && no(b => { b.downed = true; }) && no(b => { b.inHazard = true; }) && no(b => { b.swimming = true; }));
  h.swingFrom(60, 90, 150, 20);
  check('a second rope replaces the first', h.swinging !== S && h.swinging.x === 60 && h.swinging.len === 20);
  check('release() lets go: true, then false; swinging is null again', h.release() === true && h.swinging === null && h.release() === false);
  // which way it faces
  const fc = (v, at) => { const b = new E.Mover({ x: 100, y: 100, z: 40, facing: 1 }); b.onGround = false; b.vx = v[0]; b.vy = v[1]; b.swingFrom(at[0], at[1], 130); return b.facing; };
  check('at rest it turns to face the point; moving, the way it goes; right under the point it faces as it did', near(fc([0, 0], [100, 60]), -Math.PI / 2) && near(fc([0, 0], [60, 100]), Math.PI) && near(fc([0, 90], [60, 100]), Math.PI / 2) && near(fc([0, 0], [100, 100]), 1), [fc([0, 0], [100, 60]), fc([0, 90], [60, 100]), fc([0, 0], [100, 100])].map(f2).join(' '));
  // what it lets go of
  const c = new E.Mover({ x: 100, y: 100, z: 0, r: 5, grab: true }), thing = new E.Body({ x: 104, y: 100, r: 3, h: 6 });
  const tookIt = c.take(thing, 12); for (let i = 0; i < 90; i++) c.update(DT, flat(), {});
  const held = c.holding === thing, sw = c.swingFrom(100, 100, 120);
  check('it takes both hands: what it carries is let go', tookIt && held && sw && c.holding === null && !thing.heldBy, `took ${tookIt}, held ${held}, rope ${sw}, holding ${c.holding}`);
  const w = new E.Mover({ x: 100, y: 100, z: 30, r: 5, glide: true, climbAny: true }); w.onGround = false; w.gliding = true; w.crouch = true; w.wall = { nx: 1, ny: 0 }; w.hanging = { x: 1 };
  check('a glide, a hold on a wall or a ledge and a crouch end as it takes hold', w.swingFrom(100, 100, 120) && w.gliding === false && w.wall === null && w.hanging === null && w.crouch === false);
}

// ---------------------------------------------------------------------------------------------------------------
console.log('2. a weight on a rope');
{
  const R0 = play(hung(50, 40, { steps: 480 })), e = last(R0);
  check('hung straight under the point it stays there, still, off its feet, the rope tight', fine(R0) && R0.log.every(l => l.sw && !l.g && near(l.x, 100) && near(l.y, 100) && near(l.z, 40, 1e-6) && l.taut) && near(e.vz, 0, 1e-6), why(R0) || `${f3(e.x)}, ${f3(e.z)}`);
  const R = play(level(40, 140, [1, 0], { steps: 1200 })), z0 = 140 - HZ, tight = R.log.filter(l => l.taut);
  check('let go from the side, level with the point: it swings, and the rope keeps its length to a millionth', fine(R) && R.log.every(l => l.sw && !l.g) && tight.length > 1100 && tight.every(l => near(l.d, 40, 1e-6)) && R.log.every(l => l.d <= 40 + 1e-6), why(R) || `${tight.length} tight steps, longest ${maxOf(R, l => l.d).toFixed(7)}`);
  const xs = R.log.map(l => l.x), far = Math.max(...xs), lows = minOf(R, l => l.z);
  check('down under the point and up the far side, nearly as high (the air takes a little)', near(lows, z0 - 40, .01) && far > 200 + 36 && far < 240 && maxOf(R, l => l.z) <= z0 + 1e-6, `lowest ${f2(lows)}, furthest ${f1(far)}`);
  const under = R.log.find(l => l.x >= 200), vWant = Math.sqrt(2 * G * 40);
  check('its speed under the point is what the fall gives (the root of 2 g L, less what the air takes)', under && under.sp < vWant && under.sp > vWant * .88 && Math.abs(under.vz) < 12, under && `${f1(under.sp)} of ${f1(vWant)}`);
  // each swing a little lower than the last
  const tops = []; for (let i = 1; i < R.log.length - 1; i++) { const a = R.log[i - 1], b = R.log[i], c = R.log[i + 1]; if (b.z >= a.z && b.z > c.z) tops.push(b.z); }
  check('each swing ends a little lower than the one before: it never gains height by itself', tops.length >= 10 && tops.every((t, k) => k === 0 || t < tops[k - 1]) && tops[0] > z0 - 14 && tops[tops.length - 1] > z0 - 40, tops.map(f1).join(' '));
  const en = R.log.map(l => G * l.z + (l.vx * l.vx + l.vy * l.vy + l.vz * l.vz) / 2), e0 = G * z0;
  check('nor energy: at no step more than it began with', en.every(v => v <= e0 + G * .05), `most ${f1(Math.max(...en) - e0)} over`);
  // a small swing's period
  const P = play(hung(60, 40, { at: [94, 100, 40 + 60 - Math.sqrt(3600 - 36)], steps: 1200 })), cr = []; for (let i = 1; i < P.log.length; i++) if (P.log[i - 1].x < 100 && P.log[i].x >= 100) cr.push(i);
  const per = (cr[cr.length - 1] - cr[0]) / (cr.length - 1) * DT, want = 2 * Math.PI * Math.sqrt(60 / G);
  check("a small swing keeps a pendulum's time: 2 pi root(L / g)", fine(P) && cr.length >= 5 && near(per, want, want * .02), `${f3(per)} s of ${f3(want)}`);
  // any direction: it stays in its plane
  const dirs = [[0, 1], [0, -1], [-1, 0], [Math.SQRT1_2, Math.SQRT1_2], [-.6, .8]].map(d => { const Q = play(level(40, 140, d, { steps: 600 })); return fine(Q) && Q.log.every(l => l.sw && Math.abs((l.x - 200) * d[1] - (l.y - 100) * d[0]) < 1e-6) && maxOf(Q, l => (l.x - 200) * d[0] + (l.y - 100) * d[1]) > 36; });
  check('toward any side alike: north, south, west, on a slant, and always in the one plane', dirs.every(Boolean), dirs.join(' '));
  const Z = play(level(40, 140, [1, 0], { steps: 3, go: (i, h) => { if (i === 1) h.update(0, R.map, {}); return {}; } }));
  check('a step of no time changes nothing', fine(Z) && near(Z.log[2].x, R.log[2].x, 1e-12) && near(Z.log[2].z, R.log[2].z, 1e-12));
}

// ---------------------------------------------------------------------------------------------------------------
console.log('3. the stick pumps it');
{
  const ang = l => Math.atan2(Math.hypot(l.x - 100, l.y - 100), 123 - l.z - HZ), withIt = (i, h) => ({ move: [i < 5 || h.vx >= 0 ? 1 : -1, 0] });
  const R = play(hung(50, 40, { steps: 1440, go: withIt })), a2 = Math.max(...R.log.slice(0, 240).map(ang)), a4 = Math.max(...R.log.slice(0, 480).map(ang)), a12 = Math.max(...R.log.map(ang));
  check('the stick held the way it swings builds the swing from nothing: half a radian in 2 s, most of one in 4', fine(R) && R.log.every(l => l.sw) && a2 > .5 && a4 > .85 && a12 > 1.2, why(R) || `${f2(a2)} at 2 s, ${f2(a4)} at 4 s, ${f2(a12)} at most`);
  check('but never over the top: its hands stay under the point', R.log.every(l => l.z + HZ < 123 - 4), `highest ${f1(maxOf(R, l => l.z + HZ))} of 123`);
  const still = play(hung(50, 40, { steps: 240, go: () => ({ move: [1, 0] }) })), lean = last(still);
  check('held one way it hangs to that side and swings about there', fine(still) && lean.sw && maxOf(still, l => l.x) > 108 && minOf(still, l => l.x) > 99.9 && near(last(play(hung(50, 40, { steps: 1800, go: () => ({ move: [1, 0] }) }))).x, 100 + 50 * Math.sin(Math.atan2(130 * Math.cos(.18), G)), 3), `to ${f1(maxOf(still, l => l.x))}`);
  const free = play(level(40, 140, [1, 0], { steps: 480 })), against = play(level(40, 140, [1, 0], { steps: 480, go: (i, h) => ({ move: [h.vx >= 0 ? -1 : 1, 0] }) }));
  const amp = Q => Math.max(...Q.log.slice(360).map(l => Math.abs(l.x - 200)));
  check('held against the swing it dies down', fine(against) && amp(against) < amp(free) * .5, `${f1(amp(against))} against ${f1(amp(free))} left alone`);
  const none = play(level(40, 140, [1, 0], { steps: 480, o: { swingPump: 0 }, go: withIt })), big = play(hung(50, 40, { steps: 240, o: { swingPump: 260 }, go: withIt }));
  check('swingPump: 0 leaves the swing to itself; a bigger one builds it faster', fine(none) && none.log.every((l, i) => near(l.x, free.log[i].x, 1e-9) && near(l.z, free.log[i].z, 1e-9)) && Math.max(...big.log.map(ang)) > a2 * 1.4, `${f2(Math.max(...big.log.map(ang)))} with 260`);
  const side = play(level(40, 140, [1, 0], { steps: 360, go: () => ({ move: [0, 1] }) }));
  check('held across the swing it turns it: the body leaves its line', fine(side) && side.log.every(l => l.sw) && maxOf(side, l => l.y) > 108, `to y ${f1(maxOf(side, l => l.y))}`);
  check('and it turns to face the way the stick points, at its own turning speed', near(last(side).f, Math.PI / 2, .01) && near(last(R).f, 0, .01) || near(Math.abs(last(R).f), Math.PI, .01), `${f2(last(side).f)}, ${f2(last(R).f)}`);
  const soft = play(hung(50, 40, { steps: 240, go: () => ({ move: [.5, 0] }) }));
  check('a stick half over pumps half as hard', fine(soft) && near((maxOf(soft, l => l.x) - 100) / (maxOf(still, l => l.x) - 100), .5, .05), `${f1(maxOf(soft, l => l.x))} against ${f1(maxOf(still, l => l.x))}`);
}

// ---------------------------------------------------------------------------------------------------------------
console.log('4. letting go');
{
  // down from the side, a press as it rises past x 218
  const rel = (c, o = {}, more = {}) => { let at = -1; return Object.assign(play(level(40, 140, [1, 0], Object.assign({ steps: 600, o, go: (i, h) => { if (at < 0 && h.swinging && h.x > 218 && h.vx > 0) { at = i; return typeof c === 'function' ? c(h) : c; } return more.after && at >= 0 ? more.after(i - at, h) : {}; } }, more.play))), { at: () => at }); };
  const J = rel({ jumpPressed: true }), a = J.at(), b = J.log[a - 1], l = J.log[a];
  check('a jump press lets go on that step: no rope, the speed it had, and a hop of half a jump on top', fine(J) && a > 0 && b.sw && !l.sw && near(l.vx, b.vx, 1e-9) && near(l.vy, 0) && near(l.vz, b.vz + 110 - G * DT, 1e-6), why(J) || (a > 0 ? `${f1(b.vx)}, ${f1(b.vz)} to ${f1(l.vx)}, ${f1(l.vz)}` : 'no press'));
  const H0 = rel({ jumpPressed: true }, { swingHop: 0 }), H2 = rel({ jumpPressed: true }, { swingHop: 200 });
  check('swingHop is the hop: 0 gives none, 200 a big one', near(H0.log[H0.at()].vz, H0.log[H0.at() - 1].vz - G * DT, 1e-6) && near(H2.log[H2.at()].vz, H2.log[H2.at() - 1].vz + 200 - G * DT, 1e-6));
  const C = rel({ crouch: true }, { acrobatics: true }), cl = C.log[C.at()];
  check('a crouch press lets go with no hop, and is no crouch and no slam', fine(C) && !cl.sw && near(cl.vx, C.log[C.at() - 1].vx, 1e-9) && near(cl.vz, C.log[C.at() - 1].vz - G * DT, 1e-6) && C.hero.crouch === false && C.log.slice(C.at()).every(q => !q.rs.slam && !q.rs.crouch), why(C));
  const Rl = rel(h => { h.release(50); return {}; }), rl = Rl.log[Rl.at()];
  check("release(up) is the game's own: the speed kept, up added", fine(Rl) && !rl.sw && near(rl.vx, Rl.log[Rl.at() - 1].vx, 1) && near(rl.vz, Rl.log[Rl.at() - 1].vz + 50, 12), `${f1(rl.vx)}, ${f1(rl.vz)}`);
  // flung: its speed is its own until it lands
  const land = J.log.findIndex((q, i) => i > a && q.g), fly = J.log.slice(a, land);
  check('flung, it keeps that speed over the ground until it lands, the stick let go', land > a + 40 && fly.every(q => near(q.vx, l.vx, 1e-9) && q.vy === 0), `${fly.length} steps at ${f1(l.vx)}`);
  const plain = play({ at: [l.x, l.y, l.z], air: true, v: [l.vx, 0, l.vz], steps: 60 });
  check('where a body merely in the air slows down', plain.log[40].vx < l.vx - 60 && near(J.log[a + 41].vx, l.vx, 1e-9), `${f1(plain.log[40].vx)} against ${f1(J.log[a + 41].vx)}`);
  const Bk = rel({ jumpPressed: true }, {}, { after: () => ({ move: [-1, 0] }) }), bk = Bk.log.slice(Bk.at() + 1, Bk.at() + 31);
  check('the stick held back brakes it, at the air’s rate', bk.every((q, k) => k === 0 || q.vx < bk[k - 1].vx) && near(bk[29].vx, Bk.log[Bk.at()].vx - 260 * 30 * DT, 1), `${f1(Bk.log[Bk.at()].vx)} to ${f1(bk[29].vx)}`);
  const Sd = rel({ jumpPressed: true }, {}, { after: () => ({ move: [0, 1] }) }), s0 = Sd.log[Sd.at()].sp, sd = Sd.log.slice(Sd.at() + 1).filter(q => !q.g);
  check('held across it steers: it turns, and gets no faster for it', sd.length > 40 && sd.every(q => q.sp <= s0 + 1e-6) && sd[40].vy > 60, `${f1(s0)} then ${f1(sd[40].sp)}, ${f1(sd[40].vy)} across`);
  const slow = play(hung(50, 60, { steps: 200, go: i => i === 0 ? { jumpPressed: true } : { move: [1, 0] } })), sl = slow.log.filter(q => !q.g);
  check('let go with next to no speed, the stick gives it up to a run and no more', fine(slow) && !slow.log[0].sw && sl.length > 30 && Math.max(...sl.map(q => q.sp)) <= 85 + 1e-6 && sl[sl.length - 1].sp > 80, `${f1(Math.max(...sl.map(q => q.sp)))}`);
  const after = J.log.slice(land, land + 90);
  check('landed, it is on its feet as ever: with no stick it comes to a stop', after.every(q => q.g) && last(J).sp === 0 && last(J).g && !J.hero.swinging, `${f1(last(J).sp)}`);
  // a fall is counted from where it let go
  const Hi = (() => { let at = -1; const Q = play(level(40, 300, [1, 0], { steps: 900, go: (i, h) => { if (at < 0 && h.swinging && h.x >= 199 && h.vx > 0) { at = i; return { crouch: true }; } return {}; } })); Q.at = at; return Q; })();
  const hl = Hi.log.find(q => q.i > Hi.at && q.g), zr = Hi.log[Hi.at].z;
  check('a fall is counted from where it let go, not from where the swing began', fine(Hi) && !!hl && near(hl.fell, zr, 3) && zr < 300 - HZ - 38 && hl.hurt === true, hl && `fell ${f1(hl.fell)} from ${f1(zr)}`);
  const G2 = (() => { let at = -1; return Object.assign(play(level(40, 200, [1, 0], { steps: 400, o: { glide: true }, go: (i, h) => { if (at < 0 && h.swinging && h.x > 218 && h.vx > 0) { at = i; return { jumpPressed: true }; } return at >= 0 && i === at + 12 ? { jumpPressed: true } : {}; }, each: (l, h) => { l.gl = h.gliding; } })), { at: () => at }); })();
  const gl = G2.log.slice(G2.at() + 13).filter(q => !q.g);
  check('a glide opened in the air takes over from the fling: it flies as a glide does, slowing with no stick', fine(G2) && G2.at() > 0 && gl.length > 60 && gl.slice(0, 60).every(q => q.gl) && near(gl[60].sp, G2.log[G2.at() + 11].sp - 260 * 61 * DT, 3) && G2.log[G2.at() + 11].sp > 100, G2.at() > 0 && gl.length > 60 ? `${f1(G2.log[G2.at() + 11].sp)} then ${f1(gl[60].sp)}` : 'no glide');
}

// ---------------------------------------------------------------------------------------------------------------
console.log('5. the ground and walls');
{
  const R = play({ at: [60, 100, 37], air: true, take: [100, 100, 70], steps: 300 }), ld = R.log.find(l => l.g);
  check('a swing that comes down to the ground ends there: it lands on its feet, unhurt, the rope let go', fine(R) && !!ld && ld.z === 0 && ld.x > 80 && ld.x < 100 && !ld.sw && !ld.hurt && R.log.slice(0, ld.i).every(l => l.sw) && R.hero.swinging === null, why(R) || (ld ? `at ${f1(ld.x)} on step ${ld.i}` : 'never landed'));
  check('and it goes on with the speed it came down with', !!ld && R.log[ld.i + 1].vx > 100 && R.log[ld.i + 1].g, ld && f1(R.log[ld.i + 1].vx));
  // a wall across the swing's far side: its face at x 160
  const map = lane('..........#'), W = play({ map, at: [90, 104, 57], air: true, take: [130, 104, 90], steps: 900 });
  check('a wall stops it: never into it, and the rope goes on holding', fine(W) && maxOf(W, l => l.x) <= 155 + 1e-6 && maxOf(W, l => l.x) > 154.9 && W.log.every(l => l.sw && l.d <= 40 + 1e-6), why(W) || `to ${f3(maxOf(W, l => l.x))}`);
  const hit = W.log.findIndex(l => l.x > 154.9), back = W.log.slice(hit).find(l => l.x < 120);
  check('it swings back from the wall', !!back, back && `at step ${back.i}`);
  // a low point moves away over the wall: the body cannot follow, and the rope cannot lift it over the top
  const A = play({ map, at: [150, 104, 7], air: true, take: [150, 104, 60], steps: 240, go: (i, h) => { if (h.swinging) h.swinging.x += .5; return {}; } }), off = A.log.find(l => !l.sw);
  check('a rope the wall keeps it from following lets go, once it is 12 past its length', fine(A) && !!off && off.i > 40 && A.log[off.i - 1].d > 20 + 11 && A.log[off.i - 1].d < 20 + 13 && maxOf(A, l => l.x) <= 155 + 1e-6 && A.log.slice(0, off.i).every(l => l.z < 46), why(A) || (off ? `step ${off.i}, ${f1(A.log[off.i - 1].d)} from the point` : 'never let go'));
  const Ov = play({ map, at: [150, 104, 20], air: true, take: [150, 104, 93], steps: 240, go: (i, h) => { if (h.swinging) h.swinging.x += .5; return {}; } });
  check('a point high enough draws it up the wall and over the top instead', fine(Ov) && Ov.log.every(l => l.sw) && last(Ov).x > 200 && Ov.log.some(l => near(l.x, 155, 1e-6) && l.z > 30), why(Ov) || `to ${f1(last(Ov).x)}`);
}

// ---------------------------------------------------------------------------------------------------------------
console.log('6. on its feet');
{
  const Rr = Math.sqrt(60 * 60 - 47 * 47), tether = (go, steps = 360, o = {}, more = {}) => play(Object.assign({ at: [100, 100, 0], take: [100, 100, 80, 60], steps, go, o }, more));
  const E1 = tether(() => ({ move: [1, 0] })), e = last(E1);
  check('it walks as far as the rope lets it and is held there: the rope tight, its feet down, no speed outward', fine(E1) && E1.took && E1.log.every(l => l.sw && l.g) && near(e.x, 100 + Rr, .02) && e.taut && near(e.vx, 0, 1e-6) && maxOf(E1, l => l.x) <= 100 + Rr + .02, why(E1) || `${f2(e.x)} of ${f2(100 + Rr)}`);
  const twin = play({ at: [100, 100, 0], steps: 40, go: () => ({ move: [1, 0] }) });
  check('inside the rope it walks as ever: step for step with a body that has none', E1.log.slice(0, 40).every((l, i) => l.x === twin.log[i].x && l.vx === twin.log[i].vx && !l.taut));
  const Ar = tether(i => ({ move: i < 200 ? [1, 0] : [0, 1] }), 560), ar = last(Ar);
  check("at the rope's end it walks round the point: the rope lets it go along, not out", fine(Ar) && ar.y > 120 && Ar.log.slice(200).every(l => l.sw && l.g && Math.hypot(l.x - 100, l.y - 100) <= Rr + .02) && near(Math.hypot(ar.x - 100, ar.y - 100), Rr, .5), `to ${f1(ar.x)}, ${f1(ar.y)}`);
  const Ju = tether(i => i === 10 ? { jumpPressed: true } : {}, 200), jt = play({ at: [100, 100, 0], steps: 200, go: i => i === 10 ? { jumpPressed: true } : {} });
  check('a jump on a slack rope is its own jump, as high as ever, and it lands with the rope still in hand', fine(Ju) && near(maxOf(Ju, l => l.z), maxOf(jt, l => l.z), 1e-6) && maxOf(Ju, l => l.z) > 30 && last(Ju).g && Ju.log.every(l => l.sw && !l.taut), `${f1(maxOf(Ju, l => l.z))} of ${f1(maxOf(jt, l => l.z))}`);
  const Jr = tether(i => i === 10 ? { jumpPressed: true, move: [1, 0] } : { move: [1, 0] }, 200), jr = play({ at: [100, 100, 0], steps: 200, go: i => i === 10 ? { jumpPressed: true, move: [1, 0] } : { move: [1, 0] } });
  check('a running jump inside the rope steers in the air as ever', fine(Jr) && Jr.log.slice(0, 30).every((l, i) => near(l.x, jr.log[i].x, 1e-6)));
  const Jo = tether(i => i === 300 ? { jumpPressed: true, move: [1, 0] } : { move: [1, 0] }, 480), ld = Jo.log.find(l => l.i > 300 && l.g);
  check("a jump at the rope's end, held outward: the rope holds it in the air, and its feet coming down let the rope go", fine(Jo) && !!ld && Jo.log.slice(301, ld.i).some(l => l.taut) && !ld.sw && Jo.log.slice(301, ld.i).every(l => l.d <= 60 + 1e-6), ld && `landed step ${ld.i} at ${f1(ld.x)}`);
  const Jk = tether((i, h) => { if (i === 0) h.swinging.keep = true; return i === 300 ? { jumpPressed: true, move: [1, 0] } : { move: [1, 0] }; }, 600);
  check('swinging.keep = true keeps it tied when its feet come down', fine(Jk) && Jk.log.every(l => l.sw) && Jk.log.slice(301, 380).some(l => l.taut && !l.g) && last(Jk).g && near(last(Jk).x, 100 + Rr, .05), `${f2(last(Jk).x)}`);
  check('on its feet the rope takes no stamina and no input: a crouch is a crouch', (() => { const Q = tether(i => i === 5 ? { crouch: true } : {}, 60, { staminaMax: 50, tire: { swing: 40 } }); return fine(Q) && Q.hero.crouch === true && Q.hero.stamina === 50 && last(Q).sw; })());
  // off a plateau with a rope in hand: a point out over the low ground
  const map = lane('PPPPPP'), Lg = play({ map, at: [80, 104, 60], take: [130, 104, 133], steps: 600, go: (i, h) => ({ move: h.onGround && h.swinging ? [1, 0] : [0, 0] }) });
  const offAt = Lg.log.findIndex(l => !l.g), air = Lg.log.slice(offAt).filter(l => l.sw && !l.g);
  check('walking off a ledge with the rope in hand, it drops until the rope is tight and swings out under the point', fine(Lg) && Lg.took && offAt > 5 && air.length > 100 && air.some(l => l.taut) && maxOf(Lg, l => l.x) > 150 && air.every(l => l.d <= Lg.log[0].L + 1e-6), why(Lg) || `off at step ${offAt}, out to ${f1(maxOf(Lg, l => l.x))}`);
  const Far = tether((i, h) => { if (i === 30) { h.x += 70; } return {}; }, 60);
  check("set down far past the rope's end by the game, the rope is let go", fine(Far) && !last(Far).sw && Far.log[29].sw);
}

// ---------------------------------------------------------------------------------------------------------------
console.log('7. reeling');
{
  const up = (o = {}, len = 40, steps = 360) => play({ at: [100, 100, 0], take: [100, 100, 113, len], steps, o });
  const H = up(), off = H.log.findIndex(l => !l.g), top = last(H);
  check('a rope reeled shorter than the point is high hoists it: straight up at swingReel (60), to hang at the new length', fine(H) && off >= 0 && off < 3 && H.log.every(l => l.sw && near(l.x, 100) && near(l.y, 100)) && near(H.log[40].z, 20, 1.5) && near(top.z, 40, .05) && top.sp + Math.abs(top.vz) < 1 && near(top.L, 40) && !top.g, why(H) || `z ${f1(H.log[40].z)} at 40 steps, ${f2(top.z)} at the end`);
  const H2 = up({ swingReel: 120 });
  check('swingReel: 120 hoists twice as fast', fine(H2) && near(H2.log[20].z, 20, 2) && near(last(H2).z, 40, .05), `${f1(H2.log[20].z)} at 20 steps`);
  // from the side: drawn along the ground, then up
  const S = play({ at: [40, 100, 0], take: [100, 100, 99, 30], steps: 600 }), lift = S.log.findIndex(l => !l.g), gr = S.log.slice(0, lift);
  check('from the side it is drawn along the ground toward the point first, at a run at most, turning to face it', fine(S) && lift > 30 && gr.every((l, i) => l.sw && (i === 0 || l.x >= gr[i - 1].x - 1e-9) && l.vx <= 85 + 1e-6) && gr[gr.length - 1].x > 85 && near(gr[gr.length - 1].f, 0, .01) && gr.slice(10).every(l => l.vx > 30), why(S) || `lifted at step ${lift}, x ${lift > 0 ? f1(gr[gr.length - 1].x) : '?'}`);
  check('then lifted, to swing under the point on the short rope', S.log.slice(lift).every(l => l.sw && !l.g) && near(last(S).L, 30) && S.log.slice(lift + 240).every(l => near(l.d, 30, 1e-6) || !l.taut) && last(S).z > 30, `z ${f1(last(S).z)}`);
  // paying out
  const Lo = play(hung(40, 40, { steps: 240, go: (i, h) => { if (i === 0) h.swinging.len = 90; return {}; } })), dn = Lo.log.find(l => l.g);
  check('a longer len pays the rope out and lowers it; its feet down, the rope is let go', fine(Lo) && !!dn && near(dn.i, 80, 4) && dn.z === 0 && !dn.sw && !dn.hurt && Lo.log.slice(0, dn.i).every((l, i) => l.sw && (i === 0 || l.z < Lo.log[i - 1].z + 1e-9)), dn && `down at step ${dn.i}`);
  const Lk = play(hung(40, 40, { steps: 240, go: (i, h) => { if (i === 0) { h.swinging.len = 90; h.swinging.keep = true; } return {}; } }));
  check('kept, the rope goes on paying out to its length', fine(Lk) && last(Lk).sw && last(Lk).g && near(last(Lk).L, 90));
  const Cl = play(level(60, 160, [1, 0], { steps: 480, go: (i, h) => { if (i === 60) h.swinging.len = 30; return {}; } }));
  check('a len changed in mid swing is a climb up the rope: it reels in as it swings', fine(Cl) && near(Cl.log[59].L, 60) && near(Cl.log[90].L, 60 - 31 * .5) && near(last(Cl).L, 30) && Cl.log.every(l => l.sw && l.d <= l.L + .51), `${f1(Cl.log[90].L)} at step 90`);
  const junk = [NaN, 0, -20, undefined, 'x', null].map(v => { const Q = play(hung(50, 40, { steps: 30, go: (i, h) => { if (i === 0) h.swinging.len = v; return {}; } })); return fine(Q) && near(last(Q).L, 50) && near(last(Q).z, 40, 1e-6); });
  check('a len that is no length leaves the rope as it is', junk.every(Boolean), junk.join(' '));
}

// ---------------------------------------------------------------------------------------------------------------
console.log('8. a point the game moves');
{
  const M = play(hung(50, 40, { steps: 360, go: (i, h) => { if (h.swinging && i < 240) h.swinging.x += .25; return {}; } }));
  check('moved along, it takes the body with it, trailing on the rope', fine(M) && M.log.every(l => l.sw && l.d <= 50 + .26) && near(M.hero.swinging.x, 160) && last(M).x > 140 && M.log[239].x < 160, why(M) || `the point at ${f1(M.hero.swinging.x)}, the body at ${f1(last(M).x)}`);
  const U = play(hung(50, 40, { steps: 240, go: (i, h) => { if (h.swinging && i < 120) h.swinging.z += 1 / 3; return {}; } }));
  check('raised, it lifts the body', fine(U) && last(U).sw && near(last(U).z, 80, .5), `${f1(last(U).z)}`);
  const T = play(hung(50, 40, { steps: 60, go: (i, h) => { if (i === 30) h.swinging.x += 100; return {}; } })), t = T.log[30];
  check('gone further than the rope and 12 in one go, the rope is let go and the body falls', fine(T) && T.log[29].sw && !t.sw && last(T).z < 40 && near(last(T).x, 100, 1e-6));
  const N = play(hung(50, 40, { steps: 40, go: (i, h) => { if (i === 30) h.swinging.x = NaN; return {}; }, rig: false }));
  check('a point written as no number lets go rather than spoil the body', !N.err && !N.hero.swinging && [N.hero.x, N.hero.y, N.hero.z, N.hero.vx, N.hero.vz].every(Number.isFinite), `${N.hero.x}, ${N.hero.z}`);
}

// ---------------------------------------------------------------------------------------------------------------
console.log('9. what it does not do on the rope');
{
  const all = { acrobatics: true, grab: true, ledge: true, glide: true, lively: true };
  const Tw = play(level(40, 140, [1, 0], { steps: 240, o: all, go: i => ({ twirlPressed: i % 20 === 5 }) }));
  check('a twirl press does nothing, and twirl() is false', fine(Tw) && Tw.log.every(l => l.sw && !Tw.hero.twirling && !l.rs.twirl) && Tw.hero.twirl() === false, why(Tw));
  const thing = new E.Body({ x: 100, y: 100, z: 30, r: 3, h: 6 }), Tk = play(hung(50, 40, { steps: 30, o: all, go: (i, h, R) => { R.t = R.t || h.take(thing, 40); return {}; } }));
  check('take() is false: its hands are full of rope', fine(Tk) && !Tk.t && !Tk.hero.holding);
  // lowered onto a head: no stomp; dropped onto it: a stomp
  const head = { x: 100, y: 100, z: 0, r: 6, h: 14 }, St = play(hung(30, 40, { steps: 120, o: all, go: (i, h, R) => { if (i === 0) h.swinging.len = 60; R.s = R.s || h.stomp(head); return {}; } })), Sf = play({ at: [100, 100, 40], air: true, o: all, steps: 120, go: (i, h, R) => { R.s = R.s || h.stomp(head); return {}; } });
  check('lowered onto a head it does not stomp it, where a body dropped onto it does', fine(St) && !St.s && !!Sf.s && last(St).sw, `${St.s} and ${Sf.s}`);
  const Ac = play(level(40, 200, [1, 0], { steps: 100, o: all, go: i => ({ crouch: i === 40 }) })), Aj = play(level(40, 200, [1, 0], { steps: 100, o: all, go: i => ({ jumpPressed: i === 40 }) }));
  check('a crouch press is no ground pound and a jump press no glide: each just lets go', fine(Ac) && fine(Aj) && !Ac.log[40].sw && !Aj.log[40].sw && Ac.log.every(l => !l.rs.slam) && !Ac.hero.trick && Aj.hero.gliding === false && Aj.log.slice(40, 60).every(l => !l.rs.hang));
  const Ah = play(level(40, 200, [1, 0], { steps: 100, o: all, go: i => ({ crouch: i >= 40 && i < 55 }), each: (l, h) => { l.trick = h.trick; } }));   // (a button is down for longer than a step)
  check('nor is the crouch that lets go when it is still held down on the steps after', fine(Ah) && !Ah.log[40].sw && Ah.log.every(l => !l.rs.slam && l.trick !== 'slam'), `tricks: ${[...new Set(Ah.log.map(l => l.trick).filter(Boolean))].join(', ') || 'none'}`);
  check('dive() is false on the rope', (() => { const Q = play(level(40, 200, [1, 0], { steps: 30, o: all, go: (i, h, R) => { if (i === 20) R.dv = h.dive(); return {}; } })); return fine(Q) && Q.dv === false && last(Q).sw; })());
  // a wall with its top in reach across the swing: no catch on the rope, a catch once it has let go
  const map = lane('..........#'), Lg = play({ map, at: [100, 104, 62], air: true, take: [130, 104, 95], steps: 400, o: all });
  check('swung against a wall whose top is in reach, it does not catch the ledge', fine(Lg) && Lg.log.every(l => l.sw && !Lg.hero.hanging) && maxOf(Lg, l => l.x) > 154.9, why(Lg) || `to ${f1(maxOf(Lg, l => l.x))}`);
  let at = -1; const Lr = play({ map, at: [100, 104, 52], air: true, take: [130, 104, 85], steps: 400, o: all, go: (i, h) => { if (at < 0 && h.swinging && h.x > 146 && h.vx > 0) { at = i; return { crouch: true }; } return {}; }, each: (l, h) => { l.hang = !!h.hanging; } });
  const cat = Lr.log.find(l => l.hang);
  check('let go just short of it, the ledge catches it: a swing into a ledge hang', fine(Lr) && at > 0 && !!cat && cat.i > at && cat.i < at + 60 && !cat.sw && last(Lr).hang, why(Lr) || (cat ? `let go at step ${at}, hung at ${cat.i}` : `let go at ${at}, no catch`));
  // the hop is a jump: a twirl off it is a spin jump
  let a2 = -1; const Sp = play(level(40, 200, [1, 0], { steps: 300, o: all, go: (i, h) => { if (a2 < 0 && h.swinging && h.x > 205 && h.vx > 0) { a2 = i; return { jumpPressed: true }; } return { twirlPressed: a2 >= 0 && i === a2 + 4 }; }, each: (l, h) => { l.tw = h.twirling; } }));
  check('a twirl pressed just after the hop is a spin jump', fine(Sp) && a2 > 0 && Sp.log.slice(a2 + 4, a2 + 12).some(l => l.tw === 'jump'), `${Sp.log.slice(a2 + 4, a2 + 12).map(l => l.tw).filter(Boolean)[0]}`);
  const Lv = play(hung(50, 40, { steps: 1200, o: { lively: true } }));
  check('a lively hero plays no idle reaction hanging there', fine(Lv) && Lv.log.every(l => l.sw && l.rs.swing === 0 && !l.rs.pose && !l.rs.look));
}

// ---------------------------------------------------------------------------------------------------------------
console.log('10. what ends it');
{
  const end = (act, o = {}, more = {}) => play(level(40, 140, [1, 0], Object.assign({ steps: 120, o, go: (i, h, R) => { if (i === 40) R.r = act(h); return {}; } }, more)));
  const K = end(h => h.knock({ x: h.x - 10, y: h.y }), { hits: true });
  check('a hit knocks it off the rope: knock is true, the rope gone on the next step, and it flinches', fine(K) && K.r === true && K.log[39].sw && !K.log[40].sw && K.log[40].rs.hurt !== undefined || (K.r === true && !K.log[40].sw && K.hero.swinging === null), why(K));
  const Hz = end(h => { h.inHazard = true; }), Rs = end(h => { h.respawn(); }), Hb = end(h => { h.heldBy = { x: 0, y: 0, z: 0 }; }), Pl = end(h => { h.play('roll', { dir: [1, 0] }); });
  check('so do a hazard, a respawn, being picked up and an action begun', [Hz, Rs, Hb, Pl].every(Q => !Q.err && Q.log[39].sw && !Q.log[40].sw && Q.hero.swinging === null), [Hz, Rs, Hb, Pl].map(Q => Q.err ? String(Q.err).slice(0, 80) : Q.log[40].sw).join(' '));
  // lowered into deep water
  const sea = lane('....~~~~~~~~'), Wa = play({ map: sea, at: [130, 104, 40], air: true, take: [130, 104, 113], o: { swim: true }, steps: 400, go: (i, h) => { if (i === 0) h.swinging.len = 120; return {}; }, each: (l, h) => { l.swim = h.swimming; } }), wet = Wa.log.find(l => l.swim);
  check('lowered into deep water, a swimmer lets go and swims', fine(Wa) && !!wet && !wet.sw && Wa.log.slice(0, wet.i).every(l => l.sw) && last(Wa).swim && !Wa.hero.swinging, why(Wa) || (wet ? `afloat at step ${wet.i}` : 'never afloat'));
  // a rope the game keeps tied (keep) is gone all the same, in the very step it is afloat
  const Ws = play({ map: sea, at: [130, 104, 40], air: true, take: [130, 104, 113], o: { swim: true }, steps: 400, go: (i, h) => { if (i === 0) { h.swinging.len = 120; h.swinging.keep = true; } return {}; }, each: (l, h) => { l.swim = h.swimming; } }), in2 = Ws.log.find(l => l.swim);
  check('a rope kept tied lets go too, in the step it is afloat: never on the rope and swimming', fine(Ws) && !!in2 && Ws.log.every(l => !(l.sw && l.swim)) && Ws.log.slice(0, in2.i).every(l => l.sw) && last(Ws).swim, why(Ws) || (in2 ? `afloat at step ${in2.i}${Ws.log.some(l => l.sw && l.swim) ? ', the rope still in hand' : ''}` : 'never afloat'));
  // stamina
  const St = play(hung(50, 40, { steps: 360, o: { staminaMax: 100, tire: { swing: 50 } }, each: (l, h) => { l.st = h.stamina; } })), out = St.log.find(l => !l.sw);
  check('tire.swing is stamina a second on the rope: out of it, it lets go', fine(St) && !!out && near(out.i, 240, 2) && near(St.log[119].st, 50, .5) && St.hero.exhausted === true, out && `let go at step ${out.i}`);
  const S0 = play(hung(50, 40, { steps: 360, o: { staminaMax: 100 }, each: (l, h) => { l.st = h.stamina; } }));
  check('by default the rope takes none', fine(S0) && last(S0).sw && last(S0).st === 100);
  const Dg = play({ at: [100, 100, 0], take: [100, 100, 80, 60], steps: 60, go: (i, h, R) => { if (i === 10) R.r = h.dodge([1, 0]); return {}; } });
  check('on its feet with a rope in hand it may dodge, and the roll lets the rope go', fine(Dg) && !!Dg.r && Dg.log[9].sw && !Dg.log[10].sw);
}

// ---------------------------------------------------------------------------------------------------------------
console.log('11. the figure');
{
  const R = play(level(40, 140, [1, 0], { steps: 600, each: (l, h, Q) => { const a = Q.rig.hand('R'), b = Q.rig.hand('L'), ft = Q.rig.worldOffset(Q.rig.J.footL); l.hand = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]; l.foot = [h.x + ft[0], h.y + ft[1], h.z + ft[2]]; } }));
  const rs = R.log[300].rs;
  check("on the rope the rig's state is the swing: swing (an angle), not in the air, no speed of its own", fine(R) && R.log.every(l => typeof l.rs.swing === 'number' && l.rs.air === false && l.rs.vx === 0 && l.rs.vy === 0 && l.rs.vz === 0 && l.rs.x === l.x && l.rs.z === l.z && l.rs.facing === l.f), why(R) || JSON.stringify(rs));
  const under = R.log.find(l => Math.abs(l.x - 200) < .5);
  check('the angle is 0 under the point, and toward a quarter turn out at the side, never more than 1.5', Math.abs(under.rs.swing) < .03 && Math.abs(R.log[0].rs.swing) > 1.4 && R.log.every(l => Math.abs(l.rs.swing) <= 1.5));
  check('its sign is the side it hangs on, as it faces: behind the point as it comes down, ahead of it going up', R.log[10].rs.swing < 0 && R.log[10].f === 0 && R.log.find(l => l.x > 220).rs.swing > 0);
  // the body in line with the rope: from the point through its hands to its feet (after the pose has settled)
  const inLine = Q => Q.log.slice(30).filter(l => l.sw && l.taut).map(l => { const S = Q.hero.swinging || { x: 200, y: 100, z: 140 }, a = [l.hand[0] - 200, l.hand[1] - 100, l.hand[2] - 140], b = [l.foot[0] - l.hand[0], l.foot[1] - l.hand[1], l.foot[2] - l.hand[2]], la = Math.hypot(...a), lb = Math.hypot(...b); return (a[0] * b[0] + a[1] * b[1] + a[2] * b[2]) / (la * lb); });
  const li = inLine(R);
  check('the body lies in line with the rope: point, hands, feet', li.length > 500 && Math.min(...li) > .93, `least ${f3(Math.min(...li))}`);
  check("its hands are at the rope's end: within 3 of where the body holds it", R.log.slice(30).every(l => Math.hypot(l.hand[0] - l.x, l.hand[1] - l.y, l.hand[2] - l.z - HZ) < 3), `furthest ${f2(Math.max(...R.log.slice(30).map(l => Math.hypot(l.hand[0] - l.x, l.hand[1] - l.y, l.hand[2] - l.z - HZ))))}`);
  const back = play(level(40, 140, [1, 0], { steps: 600, go: (i, h) => { if (i === 0) h.facing = Math.PI; return {}; }, each: (l, h, Q) => { const a = Q.rig.hand('R'), b = Q.rig.hand('L'), ft = Q.rig.worldOffset(Q.rig.J.footL); l.hand = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]; l.foot = [h.x + ft[0], h.y + ft[1], h.z + ft[2]]; } })), lb = inLine(back);
  check('facing the other way it swings backward, in line all the same, the angle turned round', fine(back) && back.log.every(l => near(Math.abs(l.f), Math.PI)) && Math.min(...lb) > .93 && back.log[10].rs.swing > 0, `least ${f3(Math.min(...lb))}`);
  const big = play({ at: [200, 50, 160 - 66], air: true, take: [200, 100, 160], steps: 300, o: { swingZ: 66 }, rig: { size: 2 }, each: (l, h, Q) => { const a = Q.rig.hand('R'); l.hz = a[2] - h.z; } });
  check('a rig twice the size holds the rope twice as high: swingZ 66 puts the rope in its hands', fine(big) && big.log.every(l => l.sw && l.rs.swing !== undefined) && big.log.slice(30).every(l => near(l.hz, 66, 3)), `${f1(minOf(big, l => l.i < 30 ? 66 : l.hz))} to ${f1(maxOf(big, l => l.i < 30 ? 66 : l.hz))}`);
  const G0 = play({ at: [100, 100, 0], take: [100, 100, 80, 60], steps: 200, go: () => ({ move: [1, 0] }) });
  check('on its feet it is drawn as ever: no swing in the state, walking', fine(G0) && G0.log.every(l => l.rs.swing === undefined) && G0.log[20].rs.vx > 40);
  check('the same holds for the other builds and a lively hero: every joint a number', ['heroic', 'chibi', 'bulky', 'skeleton'].every(b => fine(play(level(40, 140, [.6, .8], { steps: 300, rig: { build: b }, o: { lively: true }, go: (i, h) => ({ move: [h.vx >= 0 ? 1 : -1, 0] }) })))));
}

// ---------------------------------------------------------------------------------------------------------------
// random play: a world of walls, a plateau and deep water; ropes taken at random points, let go at random
const WORLD = ['########################################', '#......................................#', '#......................................#', '#.......#..............PPPP............#', '#.......#..........~~~~PPPP............#', '#..................~~~~PPPP............#', '#..................~~~~................#', '#......................................#', '#....PPPPPP........................##..#', '#....PPPPPP........................##..#', '#....PPPPPP.........##.................#', '#......................................#', '#.............~~~......................#', '#.............~~~......................#', '#......................................#', '########################################'];
function wander(seed, steps, o = {}, strip = false) {
  const r = rng(seed), map = tiles(WORLD);
  const hero = new E.Mover(Object.assign({ x: 120, y: 216, r: 5, acrobatics: true, grab: true, lively: true, hits: true, swim: true, ledge: true, glide: true, climbAny: true, staminaMax: 100 }, o)), rig = new E.Humanoid({ seed: 5 });
  if (strip) for (const k of ['_sgFrom', '_sgOff', '_sgStep', '_sgPost', '_sgFling', '_sgRig', '_sgSteer']) hero[k] = undefined;   // (as in a kit whose game never swings)
  const thing = new E.Body({ x: 150, y: 216, r: 3, h: 6, friction: 6 });
  let mv = [0, 0], crouch = false, left = 0, sum = 0, bad = '', swung = 0, air = 0, takes = 0, lets = 0, was = false;
  for (let i = 0; i < steps && !bad; i++) {
    if (left-- <= 0) { left = 10 + (r() * 140 | 0); const a = (r() * 8 | 0) * Math.PI / 4 + (r() < .3 ? r() - .5 : 0), m = r(); mv = m < .15 ? [0, 0] : [Math.cos(a) * (m < .3 ? .4 : 1), Math.sin(a) * (m < .3 ? .4 : 1)]; crouch = r() < .05; }
    const c = { move: mv, crouch, sprint: r() < .2, jumpPressed: r() < .012, twirlPressed: r() < .004 };
    const q = r(), q2 = r(), q3 = r(), q4 = r(), q5 = r();
    if (q < .006 && !strip) { const far = 20 + q2 * 70, an = q3 * Math.PI * 2, len = q4 < .3 ? 20 + q5 * 60 : undefined; if (hero.swingFrom(hero.x + Math.cos(an) * far * .7, hero.y + Math.sin(an) * far * .7, hero.z + HZ + 10 + q5 * 60, len)) { takes++; if (q4 > .85) hero.swinging.keep = true; } }
    else if (q < .0075 && !strip) { if (hero.release(q2 < .5 ? 0 : 120)) lets++; }
    else if (q < .009 && hero.swinging) { hero.swinging.len = 10 + q2 * 90; }
    else if (q < .012 && hero.swinging) { hero.swinging.x += (q2 - .5) * 16; hero.swinging.z += (q3 - .5) * 10; }
    if (r() < .001) hero.knock({ x: hero.x + r() - .5, y: hero.y + r() - .5 }, { force: 40 + r() * 60 });
    if (r() < .002) hero.take(thing, 12);
    if (hero.holding && r() < .01) hero.toss();
    if (hero.inHazard && r() < .05) hero.respawn();
    const S0 = hero.swinging, d0 = S0 ? Math.hypot(hero.x - S0.x, hero.y - S0.y, hero.z + HZ - S0.z) : 0;
    try { hero.update(DT, map, c); if (!thing.heldBy) thing.update(DT, map); rig.update(DT, hero.rigState()); } catch (e) { bad = `step ${i}: ${String(e.stack || e).slice(0, 300)}`; break; }
    const S = hero.swinging;
    if (S) { swung++; if (!hero.onGround) air++; }
    if (![hero.x, hero.y, hero.z, hero.vx, hero.vy, hero.vz, hero.facing, hero.stamina].every(Number.isFinite) || (S && ![S.x, S.y, S.z, S.L, S.len].every(Number.isFinite))) bad = `step ${i}: a number of the body's is none`;
    for (const k in rig.J) { const p = rig.J[k]; if (p && !(Number.isFinite(p[0]) && Number.isFinite(p[1]) && Number.isFinite(p[2]))) bad = `step ${i}: joint ${k} is no number`; }
    if (!hero.heldBy && !hero.action && inWall(map, hero)) bad = `step ${i}: in a wall at (${f1(hero.x)}, ${f1(hero.y)}, ${f1(hero.z)})`;
    if (S && S === S0 && !hero.onGround) { const d = Math.hypot(hero.x - S.x, hero.y - S.y, hero.z + HZ - S.z); if (d > Math.max(S.L, d0) + 1e-6 && d > S.L + 12.5) bad = `step ${i}: ${f2(d)} from the point on a rope ${f2(S.L)} long`; }
    if (S && (hero.heldBy || hero.swimming || hero.hanging || hero.wall || hero.holding)) bad = `step ${i}: on the rope and ${hero.heldBy ? 'carried' : hero.swimming ? 'afloat' : hero.hanging ? 'on a ledge' : hero.wall ? 'on a wall' : 'carrying'}`;
    if (S && !hero.onGround && (hero.twirling || ((S.taut || S._w) && (hero.gliding || hero.trick)))) bad = `step ${i}: on the rope in the air and ${hero.gliding ? 'gliding' : hero.trick ? 'in a trick' : 'twirling'}`;
    sum = (sum * 31 + Math.round(hero.x * 1000) + Math.round(hero.y * 1000) * 7 + Math.round(hero.z * 1000) * 3) % 2147483647;
  }
  return { bad, sum, swung, air, takes, lets, hero, line: () => [hero.x, hero.y, hero.z, hero.vx, hero.vy, hero.vz, hero.facing, hero.onGround, hero.stamina].join(' ') };
}

console.log('12. a game with no rope goes as it did');
{
  // the same random input: a body that never takes a rope, and its twin with the part left out (a copy without its section)
  const A = wander(11, 15000, {}, true), h = new E.Mover({ x: 0, y: 0 }); for (const k of ['_sgFrom', '_sgOff', '_sgStep', '_sgPost', '_sgFling', '_sgRig', '_sgSteer']) h[k] = undefined;
  check('with the part left out a body runs, and swingFrom and release are false', !A.bad && h.swingFrom(0, 0, 50) === false && h.release() === false && h.swinging === null, A.bad);
  const never = (() => { const r1 = wander(11, 15000, {}, true); return r1.sum === A.sum && r1.line() === A.line(); })();
  check('the same run twice', never);
  // a body with the part in that never calls it: the very same run
  const r = rng(11), B = (() => { const map = tiles(WORLD), a = new E.Mover({ x: 120, y: 216, r: 5, acrobatics: true, grab: true, lively: true, hits: true, swim: true, ledge: true, glide: true, climbAny: true, staminaMax: 100 }), b = new E.Mover({ x: 120, y: 216, r: 5, acrobatics: true, grab: true, lively: true, hits: true, swim: true, ledge: true, glide: true, climbAny: true, staminaMax: 100 }); for (const k of ['_sgFrom', '_sgOff', '_sgStep', '_sgPost', '_sgFling', '_sgRig', '_sgSteer']) b[k] = undefined;
    let mv = [0, 0], left = 0, diff = -1;
    for (let i = 0; i < 15000 && diff < 0; i++) { if (left-- <= 0) { left = 10 + (r() * 140 | 0); const an = (r() * 8 | 0) * Math.PI / 4, m = r(); mv = m < .15 ? [0, 0] : [Math.cos(an), Math.sin(an)]; } const c = { move: mv, crouch: r() < .01, sprint: r() < .2, jumpPressed: r() < .012, twirlPressed: r() < .004 }; if (r() < .001) { const f = { x: a.x + r() - .5, y: a.y + r() - .5 }; a.knock(f); b.knock(f); } if (a.inHazard && r() < .05) { a.respawn(); b.respawn(); } a.update(DT, map, c); b.update(DT, map, c); const ra = JSON.stringify(a.rigState()), rb = JSON.stringify(b.rigState()); if (a.x !== b.x || a.y !== b.y || a.z !== b.z || a.vx !== b.vx || a.vz !== b.vz || a.facing !== b.facing || a.stamina !== b.stamina || ra !== rb || a.swinging !== null) diff = i; }
    return diff; })();
  check('and a body with the part in that never takes a rope goes step for step with one without it, state for state', B < 0, `differs at step ${B}`);
}

console.log('13. random play');
{
  const runs = [21, 22, 23].map(seed => wander(seed, 20000)), sw = runs.reduce((t, R) => t + R.swung, 0), air = runs.reduce((t, R) => t + R.air, 0), tk = runs.reduce((t, R) => t + R.takes, 0);
  check('three runs of 20000 steps, every option on, ropes taken, reeled, moved and let go at random: no error, every number one, never in a wall, never off the rope’s end', runs.every(R => !R.bad) && warns.length === 0, runs.map(R => R.bad).filter(Boolean)[0] || warns[0] || `${tk} ropes taken, ${sw} steps on one, ${air} of them in the air`);
  check('and it did swing: hundreds of ropes, thousands of steps in the air on one', tk > 200 && air > 3000 && sw > air, `${tk} ropes, ${sw} steps, ${air} in the air`);
  const again = wander(21, 20000);
  check('the same seed gives the same run', again.sum === runs[0].sum && again.line() === runs[0].line());
}

console.log(problems.length ? `\n${problems.length} FAILED:\n  ` + problems.join('\n  ') : '\nSwinging: all checks passed.');
process.exit(problems.length ? 1 : 0);
