// Forces (engine/my-3d2dge.js: E.Mover's forces, section 19n; the map's carry and wind, section 13f): the ground views'
// body is carried by a belt, a current and the wind, and braces against them. Each case scripted with no browser, at
// the engine's own 120 steps a second.
//   1. asked for nothing, it is what it was: without forces a belt and a gale move nothing; with it, on a map with
//      neither, the same run number for number and no word of it
//   2. the map: what a floor carries at by floor tag, by the cell in the legend, one cell's own, a wall's none; the wind as given; the
//      same in the agent edition
//   3. a belt: carried at its speed, standing or walking; the belt's speed goes with it through the air, so a jump
//      on the spot comes down where it stood on the belt and a jump along it is longer; it lands with what it has
//      over the floor it lands on; stepping on and off is a jolt, and a steady belt is no push
//   4. a current: a swimmer is carried at its speed, afloat and under; one that wades at half of it; braced by water;
//      set ashore by it, or wading out, there is no jolt
//   5. the wind: a breeze leans it and moves it not; a gale carries it, less crouched, more in the air, all of it
//      gliding; the lee of a wall; not on a wall and not in the water; a gust comes on and dies away
//   6. the words: force, forceBy, forceDir and carried; the rig's brace, braceBy and braceDir, never 0; the hardest of
//      them is told, and the floor it rides where that pushes harder; a forearm before its face in a gale, and the
//      figure's hand there
//   7. switched off, there is no word of it
//   8. with every option on, random play among belts, a pool that runs and gusts: no error, no number that is none,
//      never in a wall, its words in bounds; the same seed, the same run
// Usage: node tools/moves/mover-forces.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load('full', { modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, PI = Math.PI, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), near = (a, b, e = 1e-6) => Math.abs(a - b) <= e;
const rng = seed => { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

// the yard, 16-unit cells, 60 by 14: open ground; a belt going east at 60 (columns 10 to 19: x 160 to 320); a wall 48
// high (column 30); a pool 48 deep that runs south at 40 (columns 40 to 49), and shallows beside it that run the same way
// (columns 50 to 53). Y is the row the body goes along
const Y = 104, BELT = 60, RUNS = 40;
const ROW = '.'.repeat(10) + '>'.repeat(10) + '.'.repeat(10) + '#' + '.'.repeat(9) + '~'.repeat(10) + ':'.repeat(4) + '.'.repeat(6);
const yard = (o = {}) => new E.TileMap(Object.assign({ rows: Array.from({ length: 14 }, () => ROW), legend: { '#': 1, '>': { floor: 'belt' }, '~': { floor: 'water', block: true }, ':': { floor: 'shallows' } }, types: { 1: { h: 48 } }, depth: { water: 48 }, carry: { belt: [BELT, 0], water: [0, RUNS], shallows: [0, RUNS] } }, o));
const open = (o = {}) => new E.TileMap(Object.assign({ rows: Array.from({ length: 14 }, () => '.'.repeat(60)) }, o));
const ON = { forces: true };
/** a Mover in a map: at [x, y]; go(i, hero) the intent of step i; each(i, hero, map) before step i (the game's own calls,
 *  the wind among them). The log has every step */
function play({ map = yard(), o = ON, at = [100, Y], facing, go = () => ({}), each, steps = 240 }) {
  const hero = new E.Mover(Object.assign({ x: at[0], y: at[1], r: 5 }, o)), R = { hero, map, log: [], nan: 0, err: null, inWall: '' };
  if (facing !== undefined) hero.facing = facing;
  try {
    for (let i = 0; i < steps; i++) {
      if (each) each(i, hero, map);
      hero.update(DT, map, go(i, hero) || {});
      const rs = hero.rigState();
      if (![hero.x, hero.y, hero.z, hero.vx, hero.vy, hero.vz, hero.facing].every(Number.isFinite) || !Object.values(rs).every(q => typeof q !== 'number' || Number.isFinite(q))) R.nan++;
      if (!R.inWall && map.cell(Math.floor(hero.x / map.T), Math.floor(hero.y / map.T)) !== 0 && hero.z < 40 && hero.onGround && !hero.action && !hero.wall && !hero.hanging) R.inWall = `step ${i}: at ${f1(hero.x)}, ${f1(hero.y)}, feet ${f1(hero.z)}`;
      R.log.push({ i, x: hero.x, y: hero.y, z: hero.z, vx: hero.vx, vy: hero.vy, g: hero.onGround, sw: !!hero.swimming, gl: !!hero.gliding, f: hero.force || 0, by: hero.forceBy === undefined ? null : hero.forceBy, dir: hero.forceDir === undefined ? null : hero.forceDir, c: hero.carried ? hero.carried.slice() : [0, 0], lee: hero.lee || 0, rs });
    }
  } catch (e) { R.err = e; }
  R.end = R.log[R.log.length - 1];
  return R;
}
const sig = R => R.log.map(l => [l.x, l.y, l.z, l.vx, l.vy, l.g, l.sw, Object.keys(l.rs).join('+')].join()).join('|');
const fine = R => !R.err && !R.nan && !R.inWall, why = R => R.err ? String(R.err.stack || R.err).split('\n').slice(0, 2).join(' ') : R.nan ? R.nan + ' steps with a number that is none' : R.inWall;
const gale = (wx, wy = 0, from = 0, to = 1e9) => (i, h, map) => { map.wind = i >= from && i < to ? [wx, wy] : null; };
const script = i => ({ move: [Math.cos(i / 90), Math.sin(i / 70)], sprint: i % 300 < 120, crouch: i % 400 > 320, jumpPressed: i % 150 === 40 });

console.log('\nForces: the ground views\' body is carried by a belt, a current and the wind, and braces (sections 13f and 19n)\n');

console.log('1. asked for nothing, it is what it was');
{
  const A = play({ o: {}, at: [200, Y], go: script, steps: 900, each: gale(200) }), B = play({ map: open(), o: {}, at: [200, Y], go: script, steps: 900 });
  check('without forces a belt and a gale move nothing: the run it makes on open ground with still air', !A.err && !A.nan && A.log.every((l, i) => l.x === B.log[i].x && l.y === B.log[i].y && l.z === B.log[i].z) && A.log.every(l => l.rs.brace === undefined && l.rs.faceArm === undefined) && A.hero.force === undefined && A.hero.carried === undefined, why(A));
  const C = play({ map: open(), at: [200, Y], go: script, steps: 900 });
  check('with it, on a map that carries nothing and has no wind: the same run, number for number, and no word of it', fine(C) && sig(C) === sig(B) && C.log.every(l => l.f === 0 && l.by === null && l.dir === null && l.c[0] === 0 && l.c[1] === 0 && l.rs.brace === undefined), why(C));
}

console.log('\n2. the map');
{
  const m = yard(), same = (a, b) => a[0] === b[0] && a[1] === b[1];
  check('what a floor carries at, by floor tag: the belt, the pool and the shallows; none on plain floor, in a wall or off the map', same(m.carryAt(200, Y), [BELT, 0]) && same(m.carryAt(700, Y), [0, RUNS]) && same(m.carryAt(820, Y), [0, RUNS]) && same(m.carryAt(100, Y), [0, 0]) && same(m.carryAt(488, Y), [0, 0]) && same(m.carryAt(-50, Y), [0, 0]) && same(m.carryAt(100, 9000), [0, 0]));
  m.setCarry(2, 2, [0, -30]); m.setCarry(12, 2, [0, 0]);
  check('one cell\'s own: map.setCarry(cx, cy, [vx, vy]); [0, 0] stops a cell of the belt', same(m.carryAt(40, 40), [0, -30]) && same(m.carryAt(200, 40), [0, 0]) && same(m.carryAt(200, 56), [BELT, 0]));
  m.setCarry(12, 2, null); m.setCarry(2, 2, null); m.setCarry(-1, 0, [9, 9]); m.setCarry(0, 99, [9, 9]);
  check('and null gives a cell its floor tag\'s again; a cell off the map is none', same(m.carryAt(200, 40), [BELT, 0]) && same(m.carryAt(40, 40), [0, 0]));
  const L = new E.TileMap({ rows: ['..>>..', '..vv..'], legend: { '>': { floor: 'belt', carry: [50, 0] }, v: { floor: 'belt', carry: [0, 25] } }, carry: { belt: [9, 9] } });
  check('by the cell in the legend, over its floor tag\'s', same(L.carryAt(40, 8), [50, 0]) && same(L.carryAt(40, 24), [0, 25]) && same(L.carryAt(8, 8), [0, 0]));
  const W = new E.TileMap({ rows: ['....'], wind: [-120, 0] });
  check('the wind is the map\'s, as given, and the game\'s to set; a map that names none has none', W.wind[0] === -120 && W.wind[1] === 0 && m.wind === null && m.carry.belt[0] === BELT);
  const A = load('agent', { modules: [], console: { log() {}, warn() {}, error() {} } }), a = new A.TileMap({ rows: ['..>>..'], legend: { '>': { floor: 'belt', carry: [50, 0] } }, carry: { belt: [9, 9] }, wind: [1, 2] });
  a.setCarry(0, 0, [3, 4]);
  check('the agent edition\'s map says the same', same(a.carryAt(40, 8), [50, 0]) && same(a.carryAt(8, 8), [3, 4]) && same(a.carryAt(88, 8), [0, 0]) && a.wind[1] === 2 && a.carry.belt[0] === 9);
}

console.log('\n3. a belt');
{
  const A = play({ at: [200, Y], steps: 120 });
  check('standing on it, it is carried at the belt\'s speed: 60 in a second, its own speed 0', fine(A) && near(A.end.x - 200, BELT, .01) && A.log.every(l => l.vx === 0 && l.c[0] === BELT), why(A) || `${f1(A.end.x - 200)} units`);
  const B = play({ at: [170, Y], go: () => ({ move: [1, 0] }), steps: 100 }), C = play({ map: open(), at: [170, Y], go: () => ({ move: [1, 0] }), steps: 100 });
  check('walking along it, it goes at both speeds: its own, as on any floor, and the belt\'s', B.log.every((l, i) => near(l.vx, C.log[i].vx, 1e-9)) && near(B.end.x - C.end.x, BELT * 100 * DT, .01), `${f1(B.end.x - 170)} units where still ground gave ${f1(C.end.x - 170)}`);
  const D = play({ at: [300, Y], go: () => ({ move: [-1, 0] }), steps: 100 });
  check('and against it, at what is left', near((D.end.x - D.log[40].x) / (59 * DT), BELT - 85, .5), `${f1((D.end.x - D.log[40].x) / (59 * DT))} a second over the ground`);
  // a jump along it, with airSteer (it keeps its speed in the air): the belt's speed goes with it
  const long = () => new E.TileMap({ rows: Array.from({ length: 14 }, () => '>'.repeat(60)), legend: { '>': { floor: 'belt' } }, carry: { belt: [BELT, 0] } });
  // (a hop: the button let go at once, with cut, so it lands on its feet and no roll takes the body)
  const HOP = { forces: true, airSteer: true, cut: .45 };
  const jump = (map, x0 = 100) => { const R = play({ map, o: HOP, at: [x0, Y], go: i => ({ move: [1, 0], jumpPressed: i === 60, jump: i === 60 }), steps: 200 }), up = R.log.findIndex(l => !l.g), dn = R.log.findIndex(l => l.i > up && l.g); return { R, far: R.log[dn].x - R.log[up - 1].x, t: (dn - up) * DT, up, dn }; };
  const J0 = jump(open()), J1 = jump(long());
  check('it leaves a belt with the belt\'s speed, which goes with it through the air over and above its own: a jump along it is longer by the belt\'s speed for as long as it flies', near(J1.t, J0.t, DT) && near(J1.far - J0.far, BELT * J0.t, 1.5) && near(J1.R.log[J1.up + 1].vx, J0.R.log[J0.up + 1].vx, 1e-6) && J1.R.log[J1.up + 1].c[0] === BELT, `${f1(J1.far)} against ${f1(J0.far)} in ${f2(J0.t)} s`);
  // a jump on the spot, the stick let go: a plain body (its air takes the speed the stick does not ask for) and an analog one
  const spot = o => { const R = play({ map: long(), o, at: [100, Y], go: i => ({ jumpPressed: i === 60, jump: i >= 60 && i < 100 }), steps: 260 }), up = R.log.findIndex(l => !l.g), dn = R.log.findIndex(l => l.i > up && l.g); return { R, far: R.log[dn].x - R.log[up].x, t: (dn - up) * DT, up, dn }; };
  const P0 = spot(ON), P1 = spot({ forces: true, analog: true, acrobatics: true });
  check('a jump on the spot comes down where it stood on the belt: the belt\'s speed is not its own for the air to take', fine(P0.R) && fine(P1.R) && P0.t > .4 && near(P0.far, BELT * P0.t, .6) && near(P1.far, BELT * P1.t, .6) && P0.R.log.slice(P0.up, P0.dn).every(l => l.vx === 0 && l.c[0] === BELT), why(P0.R) || why(P1.R) || `${f1(P0.far)} on in ${f2(P0.t)} s, the belt ${f1(BELT * P0.t)}; an analog body ${f1(P1.far)} for ${f1(BELT * P1.t)}`);
  check('and it lands on the belt with no jolt and no speed of its own', P0.R.log.slice(P0.dn + 1, P0.dn + 40).every(l => l.vx === 0 && l.c[0] === BELT && l.f === 0));
  // a jump off the belt's end onto still ground, the stick let go (the yard's belt ends at x 320)
  const Q = play({ at: [300, Y], go: i => ({ jumpPressed: i === 5, jump: i >= 5 && i < 45 }), steps: 200 }), qu = Q.log.findIndex(l => !l.g), qd = Q.log.findIndex(l => l.i > qu && l.g);
  check('off a belt onto still ground it lands with the belt\'s speed as its own, the ground takes it, and nothing jolts', fine(Q) && Q.log[qd].x > 322 && near(Q.log[qd].c[0], BELT, 1e-9) && Q.log[qd + 1].c[0] === 0 && Q.log[qd + 1].vx > BELT - 10 && Q.end.vx === 0 && Q.log.slice(qd).every(l => l.by !== 'belt'), why(Q) || `down at x ${f1(Q.log[qd].x)}, ${f1(Q.log[qd + 1].vx)} a second on the step after, at rest ${f1(Q.end.x - Q.log[qd].x)} on`);
  // a wall across the belt (columns 0 to 11 carry; the wall is column 12, its face at x 192), met in the air
  const walled = new E.TileMap({ rows: Array.from({ length: 14 }, () => '>'.repeat(12) + '#' + '.'.repeat(10)), legend: { '#': 1, '>': { floor: 'belt' } }, types: { 1: { h: 120 } }, carry: { belt: [BELT, 0] } });   // (too high to climb)
  const V = play({ map: walled, at: [160, Y], go: i => ({ jumpPressed: i === 5, jump: i >= 5 && i < 45 }), steps: 200 }), vu = V.log.findIndex(l => !l.g), vd = V.log.findIndex(l => l.i > vu && l.g), hit = V.log.findIndex(l => l.i > vu && l.x >= 187 - .01);
  check('a wall met in the air takes the belt\'s speed from it: it is carried no more, and lands as a body that stood still over the ground', fine(V) && hit > vu && hit < vd - 10 && V.log.slice(hit + 2, vd + 1).every(l => l.c[0] === 0 && near(l.x, 187, .01)) && V.log[vd + 1].vx < -BELT + 10, why(V) || `at the wall on step ${hit}, down on step ${vd}, ${f1(V.log[vd + 1].vx)} a second over the belt the step after`);
  const QW = play({ o: { forces: true, swim: true }, map: new E.TileMap({ rows: Array.from({ length: 14 }, () => '>'.repeat(10) + '~'.repeat(20)), legend: { '>': { floor: 'belt' }, '~': { floor: 'water', block: true } }, depth: { water: 48 }, carry: { belt: [BELT, 0] } }), at: [140, Y], go: i => ({ jumpPressed: i === 5, jump: i >= 5 && i < 45 }), steps: 200 });
  check('and into still water the belt\'s speed does not go on carrying it', fine(QW) && QW.end.sw && QW.log.filter(l => l.sw).slice(1).every(l => l.c[0] === 0), why(QW));
  check('and lands on it with what it has over it: its own speed again, and no roll', J0.R.log[J0.dn + 3].vx > 60 && near(J1.R.log[J1.dn + 3].vx, J0.R.log[J0.dn + 3].vx, 1e-6) && !J1.R.log.some(l => l.rs.act), `${f1(J1.R.log[J1.dn + 3].vx)} against ${f1(J0.R.log[J0.dn + 3].vx)}`);
  // a jump from still ground onto the belt: it lands going backward over it by the belt's speed
  const K = play({ at: [105, Y], o: HOP, go: i => ({ move: [1, 0], jumpPressed: i === 60, jump: i === 60 }), steps: 130 }), up = K.log.findIndex(l => !l.g), dn = K.log.findIndex(l => l.i > up && l.g);
  check('from still ground onto it, it lands slower over the belt by the belt\'s speed, and gets its pace back', K.log[up].x < 160 && K.log[dn].x > 160 && near(K.log[dn + 1].vx - K.log[dn].vx, -BELT, 8) && K.end.vx > K.log[dn + 1].vx + 30, `${f1(K.log[dn].vx)} in the air, ${f1(K.log[dn + 1].vx)} on the belt a step on`);
  // stepping on, riding, stepping off
  const S = play({ at: [130, Y], go: () => ({ move: [1, 0] }), steps: 330 }), on = S.log.findIndex(l => l.x >= 160), off = S.log.findIndex(l => l.x >= 320), pk = S.log.slice(on, on + 30).reduce((m, l) => l.f > m.f ? l : m), pk2 = S.log.slice(off, off + 30).reduce((m, l) => l.f > m.f ? l : m);
  check('stepping on is a jolt: thrown back against the way the belt goes, hard, and it dies away in half a second', S.log.slice(0, on).every(l => l.f === 0) && pk.f > .9 && pk.by === 'belt' && near(Math.abs(pk.dir), PI, 1e-6) && S.log[on + 60].f === 0, `force ${f2(pk.f)} at step ${pk.i - on} after it, the way ${f2(pk.dir)}`);
  check('a belt that goes evenly is no push, and stepping off is a jolt the other way', S.log.slice(on + 60, off).every(l => l.f === 0 && l.rs.brace === undefined) && pk2.f > .9 && pk2.by === 'belt' && near(pk2.dir, 0, 1e-6) && S.end.f === 0, `force ${f2(pk2.f)} off its end, the way ${f2(pk2.dir)}`);
  check('what it does there goes with it: a roll along the belt ends further on by the belt\'s speed', (() => { const roll = m => { const R = play({ map: m, at: [200, Y], each: (i, h) => { if (i === 30) h.dodge(0); }, steps: 150 }); return R; }, a = roll(long()), b = roll(open()); return fine(a) && near((a.end.x - 200) - (b.end.x - 200), BELT * 150 * DT, 1); })());
  const U = play({ at: [200, Y], o: Object.assign({ climbAny: true }, ON), each: (i, h) => { if (i === 10) h.heldBy = { x: 0, y: 0 }; if (i === 70) h.heldBy = null; }, steps: 130 });
  check('in someone\'s hands it is not carried', near(U.log[69].x, U.log[10].x, 1e-9) && U.end.x > U.log[69].x + 20);
}

console.log('\n4. a current');
{
  const SW = { forces: true, swim: true, swimUnder: true };
  const A = play({ o: SW, at: [700, 60], steps: 120 });
  check('a swimmer afloat is carried at the current\'s speed: 40 south in a second, with no stroke of its own', fine(A) && A.end.sw && near(A.end.y - A.log[0].y, RUNS * 119 * DT, .05) && near(A.end.x, 700, .01), why(A) || `${f1(A.end.y - 60)} units south`);
  const B = play({ o: SW, at: [700, 60], go: (i, h) => ({ crouch: (h.underwater || 0) < 20 }), steps: 240 }), u0 = B.log.findIndex(l => l.z < -10);
  check('and under the surface the same', fine(B) && u0 > 0 && B.end.z < -10 && near((B.end.y - B.log[u0].y) / ((B.log.length - 1 - u0) * DT), RUNS, .05), why(B) || `${f1((B.end.y - B.log[u0].y) / ((B.log.length - 1 - u0) * DT))} a second, ${f1(-B.end.z)} under`);
  const C = play({ o: SW, at: [700, 150], go: () => ({ move: [0, -1] }), steps: 240 });
  check('swimming against it, it makes what its stroke has over the current', C.end.vy < -RUNS && near((C.end.y - C.log[120].y) / (119 * DT), C.end.vy + RUNS, .5), `its stroke ${f1(-C.end.vy)}, ${f1(-(C.end.y - C.log[120].y) / (119 * DT))} a second up the pool`);
  check('it is braced by the water, as hard as the current runs against carryFull (80), the way it runs', A.end.by === 'water' && near(A.end.f, RUNS / 80, 1e-9) && near(A.end.dir, PI / 2, 1e-9) && A.end.rs.braceBy === 'water' && near(A.end.rs.brace, .5, 1e-9));
  // set ashore: a channel that runs south at 30 onto sand, and the same through two rows of shallows
  const shore = shal => new E.TileMap({ rows: Array.from({ length: 20 }, (_, r) => '....' + (r >= 2 && r < 10 ? '~~~' : shal && r >= 10 && r < 12 ? ':::' : '...') + '....'), legend: { '~': { floor: 'water', block: true }, ':': { floor: 'shallows' } }, depth: { water: 48 }, carry: { water: [0, 30], shallows: [0, 30] } });
  const ash = shal => { const R = play({ map: shore(shal), o: { forces: true, swim: true, swimUnder: true, analog: true, wade: true }, at: [88, 60], steps: 1400 }); return { R, out: R.log.findIndex((l, i) => i > 0 && !l.sw && R.log[i - 1].sw) }; };
  const A1 = ash(false), A2 = ash(true);
  check('set ashore by the current there is no jolt: from its first dry step nothing pushes it, and no belt is spoken of', !A1.R.err && !A1.R.nan && A1.out > 0 && !A1.R.end.sw && A1.R.log.slice(A1.out + 1).every(l => l.f === 0 && l.by === null && l.rs.brace === undefined), why(A1.R) || `out of the water on step ${A1.out}, at y ${f1(A1.R.end.y)}`);
  check('and wading out through shallows that run the same way: the water pushes it until it is dry, then nothing does', !A2.R.err && !A2.R.nan && A2.out > 0 && A2.R.end.y > 192 && A2.R.log.slice(A2.out + 1).some(l => l.by === 'water') && A2.R.log.slice(A2.out + 1).every(l => l.by !== 'belt') && A2.R.log.slice(-30).every(l => l.f === 0), why(A2.R) || `it ends at y ${f1(A2.R.end.y)}`);
  const D = play({ o: { forces: true, analog: true, wade: true }, at: [824, 60], steps: 240 }), E2 = play({ o: { forces: true }, at: [824, 60], steps: 240 });
  check('a body that wades is carried at half of it, braced by the water; one that does not wade rides it as a belt', D.hero.wading > .9 && near((D.end.y - D.log[120].y) / (119 * DT), RUNS / 2, .05) && D.end.by === 'water' && near(D.end.f, RUNS / 2 / 80, 1e-9) && near((E2.end.y - E2.log[120].y) / (119 * DT), RUNS, .05) && E2.end.f === 0, `${f1((D.end.y - D.log[120].y) / (119 * DT))} and ${f1((E2.end.y - E2.log[120].y) / (119 * DT))} a second`);
}

console.log('\n5. the wind');
{
  // the numbers the manual gives for a crouch: a wind of 180, and one of 120
  const back = (ws, cr) => { const R = play({ map: open(), at: [600, Y], each: gale(-ws), go: () => ({ crouch: cr }), steps: 360 }); return (R.log[239].x - R.end.x) / (120 * DT); };
  check('crouched it holds against twice as much: a wind of 180 carries it at 36 standing and 18 crouched, and one of 120 does not move it crouched', near(back(180, false), 36, .05) && near(back(180, true), 18, .05) && near(back(120, true), 0, 1e-9) && back(120, false) > 17, `${f1(back(180, false))}, ${f1(back(180, true))}, ${f1(back(120, true))}; standing in 120: ${f1(back(120, false))}`);
}
{
  const M = () => open(), rate = (R, a = 120) => (R.end.x - R.log[a].x) / ((R.log.length - 1 - a) * DT);
  const A = play({ map: M(), at: [300, Y], each: gale(50) });
  check('a breeze of 50 does not move it on its feet, and it leans: force .25 by the wind, the way it blows', fine(A) && near(A.end.x, 300, 1e-9) && near(A.end.f, .25, 1e-9) && A.end.by === 'wind' && near(A.end.dir, 0, 1e-9) && A.end.c[0] === 0, why(A));
  const B = play({ map: M(), at: [300, Y], each: gale(200) }), C = play({ map: M(), at: [300, Y], each: gale(200), go: () => ({ crouch: true }) });
  check('a gale of 200 carries it: three tenths of what is over 60 a second, 42; crouched, of what is over 120: 24', near(rate(B), 42, .05) && near(B.end.f, 1, 1e-9) && near(rate(C), 24, .05), `${f1(rate(B))} and ${f1(rate(C))} a second`);
  const D = play({ map: M(), at: [600, Y], each: gale(200), go: () => ({ move: [-1, 0] }) }), D0 = play({ map: M(), at: [600, Y], go: () => ({ move: [-1, 0] }) });
  check('into it, it makes what its legs have over the wind', near(rate(D) - rate(D0), 42, .05), `${f1(-rate(D))} a second where still air gives ${f1(-rate(D0))}`);
  const fly = (W, o) => { const R = play({ map: M(), o: Object.assign({ forces: true, airSteer: true }, o), at: [300, Y], each: gale(W), go: i => ({ jumpPressed: i === 60, jump: i >= 60 }), steps: 200 }), up = R.log.findIndex(l => !l.g), dn = R.log.findIndex(l => l.i > up && l.g); return { R, far: R.log[dn].x - R.log[up].x, t: (dn - up) * DT, top: Math.max(...R.log.slice(up, dn).map(l => l.c[0])) }; };
  const F0 = fly(0), F1 = fly(200);
  check('in the air it is carried at half the wind: a jump on the spot comes down well downwind', near(F0.far, 0, 1e-6) && near(F1.top, 100, .01) && F1.far > 42 * F1.t + 20, `${f1(F1.far)} downwind in ${f2(F1.t)} s`);
  // off a tower 400 high, the glider opened in the fall
  const G = play({ map: new E.TileMap({ rows: Array.from({ length: 14 }, () => '####' + '.'.repeat(76)), legend: { '#': 1 }, types: { 1: { h: 400 } } }), o: { forces: true, glide: true }, at: [50, Y], each: (i, h, m) => { m.wind = [200, 0]; if (i === 0) h.z = 400; }, go: (i, h) => ({ move: [1, 0], jumpPressed: !h.onGround && !h.gliding && i % 10 === 0, jump: true }), steps: 400 }), gl = G.log.filter(l => l.gl);
  check('and gliding at all of it', gl.length > 100 && near(Math.max(...gl.map(l => l.c[0])), 200, .01) && near(gl[gl.length - 1].c[0], 200, .01), `${gl.length} steps gliding, carried ${f1(Math.max(0, ...gl.map(l => l.c[0])))} at the most`);
  // the lee of the wall (x 480 to 496): a west wind, and it stands east of it
  const H = play({ at: [506, Y], each: gale(200) }), I = play({ at: [560, Y], each: gale(200), steps: 60 });
  check('behind a wall as tall as its chest, within 20 upwind, it is in the lee: not moved, and no word of the wind', fine(H) && near(H.end.lee, 1, 1e-9) && near(H.end.x, H.log[30].x, 1e-9) && H.end.f === 0 && H.end.by === null && I.end.lee === 0 && I.end.f === 1, why(H) || `lee ${f2(H.end.lee)}, moved ${f2(H.end.x - H.log[30].x)} after it came on`);
  const J = play({ at: [506, Y], each: gale(200), go: i => (i > 60 ? { move: [1, 0] } : {}), steps: 200 }), out = J.log.find(l => l.i > 60 && l.lee < .5);
  check('walking out of the lee, the wind takes it again', !!out && out.x > 496 + 20 && J.end.f === 1 && J.end.c[0] > 40, out ? `out at x ${f1(out.x)}` : 'never out');
  // not in the water, and not on a wall
  const K = play({ o: { forces: true, swim: true }, at: [700, 60], each: gale(200) });
  check('in the water the wind does not move it: the current alone', K.end.sw && K.log.slice(40).every(l => l.sw && l.c[0] === 0 && near(l.x, K.log[40].x, 1e-9)) && K.end.by === 'water');
  const L = (() => { const map = new E.TileMap({ rows: Array.from({ length: 10 }, () => '....####....'), legend: { '#': 1 }, types: { 1: { h: 80 } } }); let on = -1; const R = play({ map, o: { forces: true, climbAny: true, staminaMax: 100 }, at: [30, 72], steps: 300, go: (i, h) => h.wall ? {} : { move: [1, 0], jumpPressed: i === 20 || (i > 20 && !h.onGround && i % 4 === 0) }, each: (i, h, m) => { m.wind = [0, 200]; if (h.wall && on < 0) on = i; } }); return { R, on }; })();
  check('holding on to a wall it is not moved, and it is not braced', L.on > 0 && !!L.R.hero.wall && L.R.log.slice(L.on + 5).every(l => l.c[0] === 0 && l.c[1] === 0 && near(l.y, L.R.log[L.on + 5].y, 1e-9) && l.f === 0), `on the wall at step ${L.on}`);
  // a gust: it comes on and dies away
  const N = play({ map: M(), at: [300, Y], each: gale(200, 0, 30, 150), steps: 240 });
  check('a gust comes on over an eighth of a second and dies away as fast: no jump in how it is carried', N.log.every((l, i) => i === 0 || Math.abs(l.c[0] - N.log[i - 1].c[0]) <= 320 * DT + 1e-9) && near(N.log[60].c[0], 42, 1e-9) && N.log[149].c[0] === 42 && N.end.c[0] === 0 && N.log[150].f === 0, `${f1(N.log[35].c[0])} five steps in`);
  const O = play({ map: M(), at: [300, Y], each: (i, h, m) => { m.wind = [0, -200]; }, steps: 200 });
  check('whatever way it blows: north, it goes north', near(O.end.x, 300, 1e-6) && O.end.y < Y - 40 && near(O.end.dir, -PI / 2, 1e-9));
}

console.log('\n6. the words');
{
  const A = play({ map: open(), at: [300, Y], facing: PI / 2, each: gale(150) }), s = A.end.rs;
  check('the rig\'s state says brace (force), braceBy and braceDir from the way it faces: a west wind on a body that faces south pushes it to its left', near(s.brace, .75, 1e-9) && s.braceBy === 'wind' && near(s.braceDir, -PI / 2, 1e-9) && near(A.end.f, .75, 1e-9));
  const B = play({ map: open(), at: [300, Y], facing: 0, each: gale(150) });
  check('pushed straight ahead it is told .0001, never 0 (which another screen is not sent)', B.end.rs.braceDir === 1e-4 && B.end.dir === 0);
  // the hardest is told: a current under a gale
  const C = play({ o: { forces: true, analog: true, wade: true }, at: [810, 60], each: gale(200), steps: 90 }), D = play({ o: { forces: true, analog: true, wade: true }, at: [824, 60], each: gale(30) });
  check('the hardest of them is told: wading in a gale the wind, in a breeze the water', C.end.by === 'wind' && C.end.f === 1 && D.end.by === 'water' && near(D.end.f, .25, 1e-9) && near(D.end.rs.braceDir, angOf(D.hero.facing, PI / 2), 1e-9) && C.end.c[0] > 40 && near(C.end.c[1], RUNS / 2, 1e-9));
  // with brace (section 17z): the floor it rides, where that pushes harder
  E.SHAPES.fcRaft = { parts: [['box', 'oak', [0, 0, 0], [48, 48, 4]]] };
  const raft = W => { const map = open(), s = map.solid('fcRaft', 300, Y, 0); return play({ map, o: { forces: true, brace: true }, at: [300, Y], each: (i, h, m) => { m.wind = W; if (i === 0) h.z = 4; m.moveSolid(s, 300 + (i > 60 ? Math.min(i - 60, 40) * 1.2 : 0), Y); }, steps: 75 }); };
  const F = raft([30, 0]), G = raft([200, 0]);
  check('and with brace, the floor it rides is told where that pushes harder than the wind', F.end.rs.braceBy === 'floor' && F.end.rs.brace > .5 && G.end.rs.braceBy === 'wind' && G.end.rs.brace === 1, `${F.end.rs.braceBy} ${f2(F.end.rs.brace)} in a breeze, ${G.end.rs.braceBy} in a gale`);
  // a forearm before its face
  const arm = (o, go, facing = PI, W = 200) => play({ map: open(), o: Object.assign({}, ON, o), at: [300, Y], facing, each: gale(W), go, steps: 120 }).end.rs.faceArm;
  check('facing a gale on its feet, a forearm comes up before its face: faceArm, to 1', near(arm({}, () => ({})), 1, 1e-9) && near(arm({}, () => ({ move: [-1, 0] })), 1, 1e-9));
  check('not with its back to it, nor across it, nor crouched, nor in a wind of .4 or less; half way in one of .55', arm({}, () => ({}), 0) === undefined && arm({}, () => ({}), PI / 2) === undefined && arm({}, () => ({ crouch: true })) === undefined && arm({}, () => ({}), PI, 80) === undefined && near(arm({}, () => ({}), PI, 110), .5, 1e-9));
  // the figure: fed the state, its left hand is before its face
  const fig = W => { const R = play({ map: open(), o: { forces: true, analog: true }, at: [300, Y], facing: PI, each: gale(W), steps: 150 }), rig = new E.Humanoid({ seed: 3, build: 'heroic', weapon: null }); for (const l of R.log) rig.update(DT, Object.assign({ frame: true }, l.rs)); return rig; };
  const calm = fig(0), blown = fig(200), d = r => Math.hypot(r.J.handL[0] - r.J.head[0], r.J.handL[2] - r.J.head[2]), len = r => [Math.hypot(...r.J.elbowL.map((v, i) => v - r.J.shL[i])), Math.hypot(...r.J.handL.map((v, i) => v - r.J.elbowL[i]))];
  check('the figure\'s left hand is up before its face in the gale, its arm as long as it is, and its right arm is left alone by the pose', d(blown) < 6 && blown.J.handL[0] > blown.J.head[0] && d(calm) > 12 && near(len(blown)[0], len(calm)[0], .05) && near(len(blown)[1], len(calm)[1], .05) && !!E.ACTIONS.faceArm && E.ACTIONS.faceArm.mask === 'armL', `its hand ${f1(d(blown))} from its head, ${f1(d(calm))} in still air`);
}

console.log('\n7. switched off, there is no word of it');
{
  const R = play({ map: open(), at: [300, Y], each: (i, h, m) => { m.wind = [200, 0]; if (i === 120) h.forces = false; }, steps: 240 });
  check('the switch turned off: it stops where it is, and its words are gone', R.log[119].f === 1 && R.end.f === 0 && R.end.by === null && R.end.dir === null && R.end.c[0] === 0 && R.end.lee === 0 && R.end.rs.brace === undefined && R.end.rs.faceArm === undefined && near(R.end.x, R.log[120].x, 1e-9));
  const S = play({ map: open(), at: [300, Y], each: (i, h, m) => { m.wind = [200, 0]; if (i === 120) h.forces = false; if (i === 180) h.forces = true; }, steps: 240 });
  check('and on again it is carried again', S.end.f === 1 && S.end.x > S.log[180].x + 10);
}

console.log('\n8. with every option on, random play among belts, a pool that runs and gusts');
{
  const game = seed => {
    const rnd = rng(seed); let c = {}, bad = '';
    const home = seed % 2 ? [100 + rnd() * 300, 40 + rnd() * 140] : [660 + rnd() * 100, 40 + rnd() * 140];   // (half of them begin in the pool)
    const R = play({ at: home, steps: 9000, o: { forces: true, brace: true, swim: true, swimUnder: seed % 2 === 0, plunge: true, analog: seed % 3 === 0, wade: true, acrobatics: true, airSteer: seed % 2 === 1, glide: true, climbAny: true, staminaMax: 100, crawl: true, clearance: true, hitSides: true, breakfall: true, stumble: true, traction: true, grab: true, lively: true, ledge: true, bonk: true, landBySpeed: true, walkOff: true },
      go: i => { if (i % 25 === 0) { const a = rnd() * 6.283, m = rnd() < .2 ? 0 : 1; c = { move: [Math.cos(a) * m, Math.sin(a) * m], sprint: rnd() < .4, crouch: rnd() < .15, jump: rnd() < .5, jumpPressed: rnd() < .35 }; } else c = Object.assign({}, c, { jumpPressed: rnd() < .03 }); return c; },
      each: (i, h, m) => { if (i % 200 === 0) { const a = rnd() * 6.283, w = rnd() < .3 ? 0 : rnd() * 260; m.wind = w ? [Math.cos(a) * w, Math.sin(a) * w] : null; } if (rnd() < .004) h.knock(rnd() * 6.283, { weight: rnd() }); if (h.inHazard && rnd() < .05) h.respawn(); if (h.x < 20 || h.x > 940 || h.y < 20 || h.y > 204) { h.x = home[0]; h.y = home[1]; h.z = 0; } } });
    R.log.forEach(l => { if (bad) return; const s = l.rs;
      if (!(l.f >= 0 && l.f <= 1) || (l.f > 0) !== (l.by !== null) || (l.f > 0) !== (l.dir !== null) || (l.by !== null && !['wind', 'water', 'belt'].includes(l.by))) bad = `step ${l.i}: force ${l.f} by ${l.by}, the way ${l.dir}`;
      else if (s.braceDir === 0 || (s.faceArm !== undefined && !(s.faceArm > 0 && s.faceArm <= 1)) || (s.brace !== undefined && !(s.brace > 0 && s.brace <= 1))) bad = `step ${l.i}: told brace ${s.brace}, braceDir ${s.braceDir}, faceArm ${s.faceArm}`;
      else if (!(l.lee >= 0 && l.lee <= 1) || Math.hypot(l.c[0], l.c[1]) > 330) bad = `step ${l.i}: lee ${l.lee}, carried ${l.c}`; });
    return { R, bad, by: ['wind', 'water', 'belt'].map(k => R.log.filter(l => l.by === k).length), sig: R.log.filter((l, i) => i % 40 === 0).map(l => [l.x, l.y, l.z, l.f, l.by].join()).join('|') };
  };
  let ok = true, detail = '', tot = [0, 0, 0];
  for (const seed of [3, 14, 15, 92, 65, 35]) { const A = game(seed); A.by.forEach((v, k) => { tot[k] += v; }); if (!fine(A.R) || A.bad) { ok = false; detail = detail || `seed ${seed}: ${why(A.R) || A.bad}`; } }
  check('six runs of 9000 steps: no error, no number that is none, never in a wall, its words in bounds', ok && tot.every(v => v > 50), detail || `pushed by the wind on ${tot[0]} steps, by the water on ${tot[1]}, by a belt on ${tot[2]}`);
  check('the same seed gives the same run', game(7).sig === game(7).sig);
}

function angOf(facing, way) { const d = Math.atan2(Math.sin(way - facing), Math.cos(way - facing)); return d || 1e-4; }
check('nothing was warned of along the way', warns.length === 0, warns[0]);
console.log(problems.length ? `\nmover-forces: ${problems.length} FAILED\n  ${problems.join('\n  ')}` : '\nmover-forces: all passed');
process.exit(problems.length ? 1 : 0);
