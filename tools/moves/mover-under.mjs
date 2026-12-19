// Under the water (engine/my-3d2dge.js, section 19i: E.Mover's swimUnder): where the map's water has a depth (section
// 13e) the ground views' body swims under the surface. Each case scripted with no browser, at the engine's own 120
// steps a second, in a pool with a deep end (48), a shoal (14) and banks.
//   1. asked for nothing, it is what it was: without swimUnder the crouch button does nothing afloat, whatever the
//      water's depth; with it, in water with no depth, the same run number for number
//   2. going under: crouch held, afloat over water deep enough; the rig is told swim with no afloat, and swimPitch
//   3. under: steered as at the surface; crouch held down, jump held up, a jump press a stroke, neither a slow rise
//   4. the bed and the shallows: no deeper than the bed; a shoal and a bank are walls to what swims below them; a bed
//      that shelves is swum up along
//   5. coming up: afloat again at the surface, with a splash, and the surface's own rules after
//   6. its breath: counted under, whole again at the surface, and out of it the body is in hazard; none given, none kept
//   7. with plunge: feet first or in a dive it goes under by how fast it came down and comes up; a belly flop does not
//   8. a hit under water is a flinch, and it stays in the water
//   9. what ends it: respawn(), the switch turned off, the water gone
//  10. with every option on, random play in the pool: no error, no number that is none, never under a bank or in the
//      bed; the same seed, the same run
//  11. the map's solids, at its depth: under a raft that is its height over it; a wall at its depth and at the
//      surface; under it, no further up than its underside; a sunken thing is a wall, and its top a bed; swimH
// Usage: node tools/moves/mover-under.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load('full', { modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), near = (a, b, e = 1e-6) => Math.abs(a - b) <= e;
const rng = seed => { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

// the pool, 16-unit cells: a bank (columns 0 to 7, with a wall 64 high at its top by the water), the deep end (8 to 19),
// a shoal (20 to 23) and the far bank. Y is the row the body swims along
const Y = 104, DEEP = 48, SHOAL = 14, SLOW = 42.5;
const ROWS = Array.from({ length: 13 }, (_, y) => (y < 2 ? '......##' : '........') + '~'.repeat(12) + '----' + '........');
const pool = (o = {}) => new E.TileMap(Object.assign({ rows: ROWS, legend: { '#': 1, '~': { floor: 'water', block: true }, '-': { floor: 'water', block: true, depth: SHOAL } }, types: { 1: { h: 64 } }, depth: { water: DEEP } }, o));
const UNDER = { swim: true, swimUnder: true };
/** a Mover in the pool: go(i, hero) the intent of step i; each(i, hero, R) before step i (the game's own calls). The log
 *  has every step */
function play({ o = UNDER, at = [200, Y], z = 0, go = () => ({}), each, steps = 300, map = pool() }) {
  const hero = new E.Mover(Object.assign({ x: at[0], y: at[1], z, r: 5 }, o)), R = { hero, map, log: [], nan: 0, err: null, bad: '' };
  try {
    for (let i = 0; i < steps; i++) {
      if (each) each(i, hero, R);
      hero.update(DT, map, go(i, hero) || {});
      const rs = hero.rigState();
      if (![hero.x, hero.y, hero.z, hero.vx, hero.vy, hero.vz, hero.facing].every(Number.isFinite) || !Object.values(rs).every(q => typeof q !== 'number' || Number.isFinite(q))) R.nan++;
      if (!R.bad && hero.z < 0) {   // under the surface: in water it swims, no deeper than its bed, and clear of everything shallower
        const T = map.T, top = (cx, cy) => map.cell(cx, cy) !== 0 ? 1e9 : map.floorAt((cx + .5) * T, (cy + .5) * T) === 'water' ? -map.depthAt((cx + .5) * T, (cy + .5) * T) : 0;
        const cx0 = Math.floor(hero.x / T), cy0 = Math.floor(hero.y / T);
        if (!hero.swimming) R.bad = `step ${i}: below the water's level and not swimming (z ${f1(hero.z)})`;
        else if (hero.z < top(cx0, cy0) - .01) R.bad = `step ${i}: in the bed: z ${f1(hero.z)} where the bed is at ${top(cx0, cy0)}`;
        else for (let cy = Math.floor((hero.y - hero.r) / T); cy <= Math.floor((hero.y + hero.r) / T); cy++) for (let cx = Math.floor((hero.x - hero.r) / T); cx <= Math.floor((hero.x + hero.r) / T); cx++) {
          const t = top(cx, cy); if (t <= hero.z + 2.01) continue;
          const nx = Math.min(Math.max(hero.x, cx * T), cx * T + T), ny = Math.min(Math.max(hero.y, cy * T), cy * T + T);
          if (Math.hypot(hero.x - nx, hero.y - ny) < hero.r - .6) R.bad = `step ${i}: at ${f1(hero.x)}, ${f1(hero.y)}, ${f1(-hero.z)} under, inside what is only ${f1(-t)} deep`;
        }
      }
      R.log.push({ i, x: hero.x, y: hero.y, z: hero.z, vz: hero.vz, sp: Math.hypot(hero.vx, hero.vy), sw: !!hero.swimming, under: hero.underwater || 0, g: hero.onGround, spl: hero.splash || 0, haz: !!hero.inHazard, br: hero.breathLeft, pl: hero.plunging || null, flop: !!hero.flopped, act: hero.action ? hero.action.name : null, rs });
    }
  } catch (e) { R.err = e; }
  R.end = R.log[R.log.length - 1];
  return R;
}
const sig = R => R.log.map(l => [l.x, l.y, l.z, l.vz, l.sw, l.g, Object.keys(l.rs).join('+')].join()).join('|');
const fine = R => !R.err && !R.nan && !R.bad, why = R => R.err ? String(R.err.stack || R.err).split('\n').slice(0, 2).join(' ') : R.nan ? R.nan + ' steps with a number that is none' : R.bad;
const HOLD = (from, to, c) => i => i >= from && i < to ? c : {};

console.log('\nUnder the water: the ground views\' body swims under the surface where the water has a depth (section 19i)\n');

console.log('1. asked for nothing, it is what it was');
{
  const script = i => ({ move: [Math.cos(i / 130), Math.sin(i / 90) * .5], sprint: i % 400 < 150, crouch: i % 300 > 120, jumpPressed: i % 700 === 650, jump: i % 500 > 400 });
  const A = play({ o: { swim: true }, go: script, steps: 1500, map: pool({ depth: null, legend: { '#': 1, '~': { floor: 'water', block: true }, '-': { floor: 'water', block: true } } }) });
  const B = play({ o: { swim: true }, go: script, steps: 1500 });
  check('without swimUnder the crouch button does nothing afloat, whatever the water\'s depth: the same run', fine(B) && sig(A) === sig(B) && B.log.every(l => l.z >= 0 && l.under === 0 && l.rs.swimPitch === undefined) && B.log.some(l => l.sw), why(B));
  const C = play({ go: script, steps: 1500, map: pool({ depth: null, legend: { '#': 1, '~': { floor: 'water', block: true }, '-': { floor: 'water', block: true } } }) });
  check('with it, in water with no depth: the same run, number for number', fine(C) && sig(A) === sig(C), why(C));
  const D = play({ at: [60, Y], go: i => ({ move: [Math.cos(i / 40), Math.sin(i / 55)], crouch: i % 200 > 100, jumpPressed: i % 90 === 5 }), steps: 900, o: { swim: true } });
  const F = play({ at: [60, Y], go: i => ({ move: [Math.cos(i / 40), Math.sin(i / 55)], crouch: i % 200 > 100, jumpPressed: i % 90 === 5 }), steps: 900 });
  check('and ashore it is the body it was', fine(F) && sig(D) === sig(F) && F.log.every(l => !l.sw), why(F));
}

console.log('\n2. going under');
{
  const A = play({ go: HOLD(30, 150, { crouch: true }), steps: 150 }), k = A.log.findIndex(l => l.z < 0);
  check('afloat over deep water, the crouch button held takes it under', fine(A) && A.log[29].z === 0 && A.log[29].rs.afloat === true && k >= 30 && k <= 31 && A.end.z < -30 && A.end.sw && A.end.g, why(A) || `under from step ${k}; ${f1(-A.end.z)} under a second on`);
  check('underwater is how far, and hero.z is that far below the water\'s level', A.log.every(l => near(l.under, Math.max(0, -l.z))) && A.end.under > 30);
  check('it sinks at four fifths of its swim: 34 a second', near(A.end.vz, -SLOW * .8, .01) && near(A.log[149].z - A.log[148].z, -SLOW * .8 * DT, 1e-6), `${f1(A.end.vz)}`);
  const u = A.log.slice(k + 30);
  check('the rig is told swim with no afloat, its depth, and swimPitch: down', u.every(l => l.rs.swim === true && l.rs.afloat === undefined && l.rs.air === false && l.rs.z === l.z && l.rs.vz === l.vz && l.rs.swimPitch < -1) && A.log[29].rs.swimPitch === undefined, `swimPitch ${f2(A.end.rs.swimPitch)}`);
  const S = play({ at: [350, Y], go: HOLD(30, 200, { crouch: true }), steps: 200 });
  check('over the shoal, 14 deep, the same', S.end.sw && near(S.end.z, -SHOAL, .01), `${f1(S.end.z)}`);
  const N = play({ at: [200, Y], go: HOLD(30, 200, { crouch: true }), steps: 200, map: pool({ depth: { water: 6 } }) });
  check('in water less than 8 deep it stays at the surface', fine(N) && N.log.every(l => l.z === 0 && l.under === 0) && N.end.sw);
  const P = play({ go: HOLD(30, 45, { crouch: true }), steps: 200 });
  check('a short touch of the button is a dip: under, and up again by itself', P.log[44].z < 0 && P.end.z === 0 && Math.min(...P.log.map(l => l.z)) > -6, `${f2(-Math.min(...P.log.map(l => l.z)))} under at most`);
  const Sh = play({ at: [131, Y], go: HOLD(30, 200, { crouch: true }), steps: 200 });
  check('with the bank under a part of it, it stays at the surface: all of it has to be over deep water', fine(Sh) && Sh.log.every(l => l.z === 0 && l.spl === 0 || l.i < 3) && Sh.end.sw, why(Sh));
}

console.log('\n3. under');
{
  const flat = play({ o: { swim: true }, go: () => ({ move: [1, 0] }), steps: 200, at: [150, Y] }), A = play({ go: i => ({ move: [1, 0], crouch: true }), steps: 200, at: [150, Y] });
  check('the stick steers it at the surface\'s own pace', fine(A) && near(A.end.sp, flat.end.sp, 1e-9) && near(A.end.x, flat.end.x, 1e-6) && A.end.z < -40, `${f1(A.end.sp)} a second, ${f1(A.end.x - 150)} along`);
  const fast = play({ go: i => ({ move: [1, 0], crouch: true, sprint: true }), steps: 200, at: [150, Y] });
  check('and sprint at its quick swim', fast.end.sp > A.end.sp * 1.4 && fast.end.z < -40);
  const D = play({ go: () => ({ crouch: true }), steps: 400 });
  check('crouch held swims down to the bed and no deeper', fine(D) && near(D.end.z, -DEEP, 1e-9) && D.end.vz === 0 && D.log.every(l => l.z >= -DEEP - 1e-9), why(D) || `${f1(D.end.z)}`);
  const R1 = play({ go: HOLD(0, 300, { crouch: true }), steps: 420 }), r = R1.log[400];
  check('with neither button it rises slowly: half its swim', near(r.vz, SLOW * .5, .01) && r.z > -DEEP && r.rs.swimPitch > 1, `${f1(r.vz)} a second`);
  const U = play({ go: i => i < 300 ? { crouch: true } : { jump: true }, steps: 420 }), uu = U.log[400];
  check('jump held swims up, faster: nine tenths of its swim', near(uu.vz, SLOW * .9, .01) && uu.z > r.z + 5 && uu.sw, `${f1(uu.vz)} a second`);
  const K = play({ go: i => i < 300 ? { crouch: true } : { jumpPressed: i === 300 }, steps: 420 });
  check('a jump press is a stroke, a kick upward that dies away to the slow rise, and no hop off the surface', near(K.log[300].vz, SLOW * 2.2 - 320 * DT, .01) && K.log[330].vz < K.log[300].vz && near(K.log[419].vz, SLOW * .5, .01) && K.log[419].z > R1.log[419].z + 5 && K.log.slice(300).every(l => l.sw && l.z <= 0 && l.g), `${f1(K.log[300].vz)} a second at once; ${f1(K.log[419].z - R1.log[419].z)} higher a second on than without`);
  const Dn = play({ go: i => ({ crouch: true, jump: true }), steps: 200 });
  check('both held: down', Dn.end.z < -40);
  const T = play({ go: i => i < 200 ? { crouch: true } : { move: [0, 1], crouch: true }, steps: 420 });
  check('it turns under water as it does afloat, and the rig lies level along the bed', T.end.y > Y + 20 && Math.abs(T.end.rs.swimPitch) < .01 && near(T.end.z, -DEEP, 1e-9) && T.end.rs.stroke > .5, `stroke ${f2(T.end.rs.stroke)}`);
  const pitch = play({ go: i => ({ move: [1, 0], crouch: i < 150 }), steps: 260, at: [150, Y] });
  check('swimPitch is the way it goes: down as it dives, up as it rises, between -1.3 and 1.3', pitch.log[140].rs.swimPitch < -.5 && pitch.log[140].rs.swimPitch > -.8 && pitch.log[250].rs.swimPitch > .3 && pitch.log[250].rs.swimPitch < .6 && pitch.log.every(l => l.rs.swimPitch === undefined || Math.abs(l.rs.swimPitch) <= 1.3), `${f2(pitch.log[140].rs.swimPitch)}, ${f2(pitch.log[250].rs.swimPitch)}`);
  const an = play({ o: Object.assign({ analog: true }, UNDER), go: i => ({ move: [.7, 0], crouch: i < 200 }), steps: 500, at: [150, Y] });
  check('an analog body the same', fine(an) && Math.min(...an.log.map(l => l.z)) < -40 && an.end.z === 0, why(an));
}

console.log('\n4. the bed and the shallows');
{
  // 30 under, swimming at the shoal (its bed at 14): a wall. From x 320 on the water is 14 deep
  const A = play({ go: i => i < 110 ? { crouch: true } : { move: [1, 0], crouch: true }, steps: 900, at: [280, Y] });
  check('a shoal is a wall to what swims below its bed: it stops at the shoal\'s edge', fine(A) && near(A.end.x, 320 - 5, .01) && near(A.end.z, -DEEP, 1e-9) && A.end.sp < 1, why(A) || `at x ${f1(A.end.x)}, ${f1(-A.end.z)} under`);
  const B = play({ go: i => i < 40 ? { crouch: true } : { move: [1, 0], crouch: i % 30 < 14 }, steps: 900, at: [280, Y] }), over = B.log.filter(l => l.x > 325 && l.z < 0);
  check('above its bed it swims on over the shoal, and no deeper there than 14', fine(B) && B.end.x > 340 && over.length > 20 && over.every(l => l.z >= -SHOAL - 1e-9), why(B) || `to x ${f1(B.end.x)}; ${over.length} steps under water over the shoal`);
  const C = play({ go: i => i < 110 ? { crouch: true } : { move: [-1, 0], crouch: true }, steps: 900, at: [170, Y] });
  check('a bank is a wall to it: under water it stops at the pool\'s side, and does not come out', fine(C) && near(C.end.x, 128 + 5, .01) && C.end.sw && near(C.end.z, -DEEP, 1e-9), why(C) || `at x ${f1(C.end.x)}`);
  const C2 = play({ o: { swim: true }, go: () => ({ move: [-1, 0] }), steps: 900, at: [170, Y] });
  check('at the surface it walks out onto that bank, as it did', !C2.end.sw && C2.end.x < 128);
  const Dg = play({ go: i => i < 110 ? { crouch: true } : { move: [-1, .6], crouch: true }, steps: 600, at: [170, Y] });
  check('it slides along the pool\'s side', fine(Dg) && near(Dg.end.x, 133, .01) && Dg.end.y > Y + 30, why(Dg) || `to y ${f1(Dg.end.y)}`);
  // a bed that shelves: 48, 46, 44 ... a step of 2 a cell, from column 12 on
  const shelf = pool(); for (let cx = 12; cx < 20; cx++) for (let cy = 0; cy < 13; cy++) shelf.setDepth(cx, cy, DEEP - (cx - 11) * 2);
  const F = play({ map: shelf, go: i => i < 110 ? { crouch: true } : { move: [1, 0], crouch: true }, steps: 800, at: [150, Y] });
  check('a bed that rises by 2 a cell it swims up along', fine(F) && F.end.x > 300 && near(F.end.z, -(DEEP - 16), .01), why(F) || `to x ${f1(F.end.x)}, on the bed at ${f1(-F.end.z)} under`);
  const step = pool(); for (let cx = 14; cx < 20; cx++) for (let cy = 0; cy < 13; cy++) step.setDepth(cx, cy, DEEP - 6);
  const G = play({ map: step, go: i => i < 110 ? { crouch: true } : { move: [1, 0], crouch: true }, steps: 800, at: [150, Y] });
  check('a step of 6 in the bed stops it on the bed', fine(G) && near(G.end.x, 14 * 16 - 5, .01), why(G) || `at x ${f1(G.end.x)}`);
  const walls = play({ go: i => i < 110 ? { crouch: true } : { move: [0, -1], crouch: true }, steps: 1200, at: [160, 60] });
  check('the map\'s edge stops it under water as it does afloat', fine(walls) && walls.end.y >= 5 - .01 && walls.end.sw, why(walls) || `y ${f1(walls.end.y)}`);
}

console.log('\n5. coming up');
{
  const A = play({ go: HOLD(0, 100, { crouch: true }), steps: 400 }), k = A.log.findIndex((l, i) => i > 100 && l.z === 0);
  check('at the surface it is afloat again: underwater 0, the rig told afloat, no swimPitch', fine(A) && k > 100 && A.log[k].under === 0 && A.log[k].rs.afloat === true && A.log[k].rs.swimPitch === undefined && A.log[k - 1].z < 0 && A.log.slice(k).every(l => l.z === 0 && l.sw), why(A) || `up at step ${k}`);
  check('with a splash on that step', A.log[k].spl === .5 && A.log[k - 1].spl === 0 && A.log[k + 1].spl === 0);
  const H = play({ go: i => i < 100 ? { crouch: true } : i < 330 ? {} : { jumpPressed: i === 330 }, steps: 400 });
  check('and a jump press there is the hop off the surface it was', H.log[329].z === 0 && Math.max(...H.log.slice(330).map(l => l.z)) > 3);
  const O = play({ go: i => i < 60 ? { crouch: true } : { move: [-1, 0] }, steps: 700, at: [150, Y] });
  check('up, it swims to the bank and walks out', fine(O) && !O.end.sw && O.end.x < 120 && O.end.z === 0, why(O) || `x ${f1(O.end.x)}`);
}

console.log('\n6. its breath');
{
  const A = play({ o: Object.assign({ breathMax: 4 }, UNDER), go: i => i >= 60 && i < 180 ? { crouch: true } : {}, steps: 420 }), k = A.log.findIndex((l, i) => i > 180 && l.z === 0);
  check('breathMax: 4 is four seconds of breath: counted while it is under', fine(A) && A.log[59].br === 4 && near(A.log[179].br, 4 - 120 * DT, 1e-6) && !A.log.some(l => l.haz), why(A) || `${f2(A.log[179].br)} left after a second`);
  check('and whole again the step it is at the surface', k > 180 && A.log[k - 1].br < 3 && A.log[k].br === 4 && A.end.br === 4, `up at step ${k} with ${f2(A.log[k - 1].br)} left`);
  const B = play({ o: Object.assign({ breathMax: 1 }, UNDER), go: () => ({ crouch: true }), steps: 200 }), h = B.log.findIndex(l => l.haz);
  check('out of breath it is in hazard, as a swimmer out of stamina is', h >= 118 && h <= 122 && B.log[h].br === 0 && !B.log[h - 1].haz, `at step ${h}`);
  const C = play({ go: () => ({ crouch: true }), steps: 3000 });
  check('with none given it stays as long as it likes, and keeps no count', fine(C) && !C.log.some(l => l.haz) && C.end.br === undefined && near(C.end.z, -DEEP, 1e-9), why(C));
  const T = play({ o: Object.assign({ tire: { swim: 40 }, staminaMax: 100 }, UNDER), go: () => ({ crouch: true }), steps: 400 });
  check('its stamina is spent under water as afloat (tire.swim), and out of it the body is in hazard', T.log.some(l => l.haz) && T.log.findIndex(l => l.haz) > 250);
}

console.log('\n7. with plunge');
{
  const PL = Object.assign({ plunge: true }, UNDER);
  // a running jump off the bank, feet first
  const A = play({ o: PL, at: [100, Y], go: i => ({ move: [1, 0], sprint: true, jumpPressed: i === 20 }), steps: 400 }), k = A.log.findIndex(l => l.pl), deep = Math.min(...A.log.map(l => l.z)), up = A.log.findIndex((l, i) => i > k && l.z === 0 && l.sw);
  check('a running jump in, feet first: under it goes, by how fast it came down, and up again by itself', fine(A) && k > 20 && A.log[k].pl === 'feet' && A.log[k].z < 0 && deep < -5 && deep > -20 && up > k && up - k < 150 && A.end.z === 0 && A.end.sw, why(A) || `${f1(-deep)} under at the deepest, up ${up - k} steps on`);
  const A0 = play({ o: { swim: true, plunge: true }, at: [100, Y], go: i => ({ move: [1, 0], sprint: true, jumpPressed: i === 20 }), steps: 400 });
  check('without swimUnder the same jump is the plunge it was, at the surface', A0.log.some(l => l.pl === 'feet') && A0.log.every(l => l.z >= 0));
  check('it does not steer or stroke until the plunge is over, as before', A.log.filter(l => l.pl).every((l, n, a) => n === 0 || Math.abs(l.sp) <= a[n - 1].sp + 1e-6));
  // off the wall 64 high by the water: faster, deeper
  const W = play({ o: PL, at: [120, 16], z: 64, go: () => ({ move: [1, 0] }), steps: 500 }), kw = W.log.findIndex(l => l.pl), dw = Math.min(...W.log.map(l => l.z));
  check('from higher it goes deeper', fine(W) && kw > 0 && W.log[kw].pl === 'feet' && dw < deep - 3 && dw > -DEEP && W.end.z === 0, why(W) || `${f1(-dw)} under at the deepest`);
  const cr = play({ o: PL, at: [120, 16], z: 64, go: i => ({ move: [1, 0], crouch: true }), steps: 500 });
  check('crouch held through it, it stays under and swims down when the plunge is over', fine(cr) && cr.end.z < dw - 5 && cr.end.sw, why(cr) || `${f1(-cr.end.z)} under`);
  // a dive: the acrobatics' own, off the wall (steep) and off the bank at a run (flat: a belly flop)
  const AC = Object.assign({ acrobatics: true }, PL);
  const D = play({ o: AC, at: [118, 16], z: 64, go: () => ({ move: [1, 0], sprint: true }), each: (i, h) => { if (!h.onGround && !h.swimming && !h.trick && i < 200) h.dive(); }, steps: 500 }), kd = D.log.findIndex(l => l.pl), dd = Math.min(...D.log.map(l => l.z));
  check('a steep dive goes under and keeps its way, and comes up further on', fine(D) && kd > 0 && D.log[kd].pl === 'dive' && dd < -5 && D.log[kd + 30].sp > 60 && D.log[kd + 30].z < 0 && D.log.some(l => l.i > kd && l.sw && l.z === 0 && l.x > D.log[kd].x + 60), why(D) || (kd < 0 ? 'no plunge' : `${D.log[kd].pl}, ${f1(-dd)} under at the deepest`));
  let dove = false;
  const F = play({ o: AC, at: [80, Y], go: () => ({ move: [1, 0], sprint: true }), each: (i, h) => { if (!dove && h.onGround && h.x > 112) { h.dive(); dove = true; } }, steps: 300 }), kf = F.log.findIndex(l => l.pl);
  check('a belly flop stays at the surface', fine(F) && kf > 0 && F.log[kf].pl === 'flop' && F.log[kf].flop && F.log.every(l => l.z >= 0), why(F) || (kf < 0 ? 'no plunge' : F.log[kf].pl));
  const Sh = play({ o: PL, at: [120, 16], z: 64, go: () => ({ move: [1, 0] }), steps: 500, map: pool({ depth: { water: 6 } }) });
  check('into water too shallow to go under, the plunge is at the surface', Sh.log.some(l => l.pl === 'feet') && Sh.log.every(l => l.z >= 0));
  const Bd = play({ o: PL, at: [120, 16], z: 64, go: () => ({ move: [1, 0] }), steps: 500, map: pool({ depth: { water: 10 } }) }), db = Math.min(...Bd.log.map(l => l.z));
  check('into water 10 deep it stops at the bed', fine(Bd) && near(db, -10, 1e-9) && Bd.end.z === 0, why(Bd) || `${f1(-db)}`);
}

console.log('\n8. a hit under water');
{
  const A = play({ go: () => ({ move: [1, 0], crouch: true }), each: (i, h, R) => { if (i === 150) R.hit = h.knock(0, {}); if (i === 151) R.hard = h.knock(0, { down: true, force: true }); }, steps: 400, at: [150, Y] });
  check('is the flinch a hit afloat is: no knockdown, and it stays in the water', fine(A) && A.hit === true && A.log[150].rs.hurt === true && A.log.every(l => l.sw || l.i < 5) && !A.log.some(l => l.rs.down || l.rs.downed) && A.log[150].z < 0, why(A));
  const k = A.log.findIndex((l, i) => i > 150 && !l.rs.hurt);
  check('it drifts up through the flinch, its buttons unread, and swims down again after', A.log[k - 1].vz > 0 && k > 160 && A.end.vz <= 0 && A.end.z < A.log[k].z, `the flinch ${k - 150} steps`);
}

console.log('\n9. what ends it');
{
  const A = play({ go: i => i < 150 ? { move: [1, 0] } : { crouch: true }, each: (i, h, R) => { if (i === 400) { h.respawn(); R.rs = h.rigState(); } }, steps: 460, at: [100, Y] });
  check('respawn() takes it back ashore, and nothing of the water is left on it', fine(A) && A.log[399].z < -40 && !A.rs.swim && A.rs.swimPitch === undefined && !A.log[400].sw && A.log[400].under === 0 && A.log[400].z === 0 && A.end.x < 128, why(A) || `at x ${f1(A.end.x)}`);
  const B = play({ go: () => ({ crouch: true }), each: (i, h) => { if (i === 200) h.swimUnder = false; }, steps: 260 });
  check('the switch turned off: at the surface on the next step, afloat as it was', fine(B) && B.log[199].z < -40 && B.log[200].z === 0 && B.log[200].under === 0 && B.log[200].rs.afloat === true && B.end.sw && B.end.z === 0, why(B));
  const C = play({ go: () => ({ crouch: true }), each: (i, h, R) => { if (i === 200) for (let cx = 8; cx < 24; cx++) for (let cy = 0; cy < 13; cy++) R.map.setFloor(cx, cy, 'grass', false); }, steps: 260 });
  check('the water gone from the map: it stands on the floor there', fine(C) && !C.end.sw && C.end.z === 0 && C.end.under === 0, why(C));
  const D = play({ go: () => ({ crouch: true }), each: (i, h, R) => { if (i === 200) for (let cx = 8; cx < 24; cx++) for (let cy = 0; cy < 13; cy++) R.map.setDepth(cx, cy, 20); }, steps: 260 });
  check('the bed raised under it: it is on the bed where the bed now is', fine(D) && near(D.log[200].z, -20, 1e-9) && D.end.sw, why(D) || `${f1(D.log[200].z)}`);
}

console.log('\n10. with every option on, random play in the pool');
{
  const run = seed => {
    const rnd = rng(seed); let c = {}, n = [0, 0, 0, 0];
    const R = play({ at: [140 + rnd() * 150, 40 + rnd() * 120], steps: 9000, o: { swim: true, swimUnder: true, plunge: true, breathMax: seed % 2 ? 6 : 0, clearance: true, crawl: seed % 2 === 0, climbAny: seed % 4 === 1, glide: true, acrobatics: true, grab: true, lively: true, ledge: true, analog: seed % 3 === 0, bonk: true, airSteer: true, landBySpeed: true, walkOff: true, traction: true, brace: true, gripSlip: true, kickOff: true, stumble: true, hotGround: true, breakfall: true, hitSides: true, cut: .45, staminaMax: 100 },
      go: (i, h) => { if (i % 25 === 0) { const a = rnd() * 6.283, m = rnd() < .15 ? 0 : 1; c = { move: [Math.cos(a) * m, Math.sin(a) * m], sprint: rnd() < .4, crouch: rnd() < .5, jump: rnd() < .4, jumpPressed: rnd() < .3 }; } else c = Object.assign({}, c, { jumpPressed: rnd() < .02 }); return c; },
      each: (i, h) => { const r = rnd(); if (r < .003) h.knock(rnd() * 6.283, { weight: rnd(), force: rnd() < .2 }); else if (r < .006) h.dodge(rnd() < .5 ? undefined : rnd() * 6.283); else if (r < .008 && h.dive) h.dive(); if (h.inHazard) { h.respawn(); n[3]++; } } });
    let bad = '';
    R.log.forEach(l => { if (l.z < 0) n[0]++; if (l.pl) n[1]++; if (l.z === 0 && l.sw) n[2]++; if (!bad && !(l.z <= 0 || !l.sw) ) bad = `step ${l.i}: swimming above the water (z ${l.z})`; if (!bad && !(l.under >= 0 && l.under <= DEEP + 1e-6 && near(l.under, l.sw ? Math.max(0, -l.z) : 0, 1e-9) && (l.rs.swimPitch === undefined || (Math.abs(l.rs.swimPitch) <= 1.3 && l.z < 0 && l.rs.afloat === undefined)) && (l.br === undefined || (l.br >= 0 && l.br <= 6)))) bad = `step ${l.i}: under ${l.under} at z ${l.z}, swimPitch ${l.rs.swimPitch}, breath ${l.br}`; });
    return { R, bad, n, sig: R.log.filter((l, i) => i % 40 === 0).map(l => [l.x, l.y, l.z, l.sw, l.act].join()).join('|') };
  };
  let ok = true, detail = '', tot = [0, 0, 0, 0];
  for (const seed of [1, 2, 3, 4, 5, 6, 9, 10]) { const A = run(seed); A.n.forEach((v, k) => { tot[k] += v; }); if (!fine(A.R) || A.bad) { ok = false; detail = detail || `seed ${seed}: ${why(A.R) || A.bad}`; } }
  check('eight runs of 9000 steps: no error, no number that is none, never under a bank, in the bed or over the water; its words in bounds', ok && tot[0] > 2000 && tot[2] > 2000, detail || `${tot[0]} steps under water, ${tot[2]} afloat, ${tot[1]} in a plunge, ${tot[3]} times out of breath or stamina`);
  check('the same seed gives the same run', run(7).sig === run(7).sig);
}

console.log('\n11. the map\'s solids, at its depth');
{
  // a raft, 32 square and 4 thick, afloat in the deep end (x 248 to 280); a chest of the same size, 16 high, on the bed
  E.SHAPES.uwRaft = { parts: [['box', 'oak', [0, 0, 0], [32, 32, 4]]] }; E.SHAPES.uwChest = { parts: [['box', 'oak', [0, 0, 0], [32, 32, 16]]] };
  const raft = () => { const m = pool(); m.solid('uwRaft', 264, Y, 0); return m; }, chest = () => { const m = pool(); m.solid('uwChest', 264, Y, -DEEP); return m; };
  const at = d => (i, h) => ({ move: [1, 0], crouch: (h.underwater || 0) < d }), edge = 264 - 16 - 5;   // (at: east, as deep as d; edge: where a wall of either stops its middle)
  const span = (R, a, b) => R.log.filter(l => l.x > a && l.x < b);
  const A = play({ map: raft(), at: [150, Y], go: at(40), steps: 500 }), under = span(A, 248, 280);
  check('40 under, it swims under a raft afloat', !A.err && !A.nan && !A.bad && A.end.x > 290 && under.length > 30 && under.every(l => l.sw && l.under > 30), A.bad || `at x ${f1(A.end.x)} after ${A.log.length} steps, ${f1(Math.min(...under.map(l => l.under)))} under at the least beneath it`);
  const B = play({ map: raft(), at: [150, Y], go: () => ({ move: [1, 0] }), steps: 500 }), C = play({ map: raft(), at: [150, Y], go: at(6), steps: 500 });
  check('afloat the raft is the wall it was, and 6 under, less than its own height, it is a wall too', near(B.end.x, edge, .6) && B.log.every(l => l.under === 0) && near(C.end.x, edge, .6) && C.log.slice(200).every(l => l.under > 2 && l.under < 11), `stopped at x ${f1(B.end.x)} afloat and ${f1(C.end.x)} at ${f1(C.end.under)} under`);
  const D = play({ map: raft(), at: [150, Y], go: (i, h) => (h.x < 262 ? at(30)(i, h) : i < 520 ? { jump: true } : { move: [1, 0], jump: true }), steps: 800 }), held = D.log.filter(l => l.i >= 400 && l.i < 520), out = D.log.find(l => l.i > 520 && l.under === 0);
  check('under the raft with jump held it comes up no further than its underside, 12 under, and breaks the surface once it is out', !D.err && !D.bad && held.length === 120 && held.every(l => near(l.under, 12, .01) && Math.abs(l.x - 264) < 16) && !!out && out.x > 280, D.bad || `held ${f1(held[0].under)} under at x ${f1(held[0].x)}; up at x ${out ? f1(out.x) : 'never'}`);
  const F = play({ map: chest(), at: [150, Y], go: at(40), steps: 500 }), G = play({ map: chest(), at: [150, Y], go: at(20), steps: 500 });
  check('a chest on the bed, 16 high: 40 under it is a wall, and 20 under it swims over it', near(F.end.x, edge, .6) && F.end.under > 34 && G.end.x > 290, `stopped at x ${f1(F.end.x)}; over it to x ${f1(G.end.x)}`);
  const H = play({ map: chest(), at: [264, Y], go: () => ({ crouch: true }), steps: 400 }), I = play({ at: [264, Y], go: () => ({ crouch: true }), steps: 400 });
  check('and going down over it, its top is the bed: 32 under, where the pool\'s own bed is 48', near(H.end.under, DEEP - 16, .01) && near(I.end.under, DEEP, .01), `${f1(H.end.under)} and ${f1(I.end.under)}`);
  const J = play({ map: raft(), o: Object.assign({ swimH: 4 }, UNDER), at: [150, Y], go: at(6), steps: 500 });
  check('swimH is how tall it lies: at 4, it passes under the raft 6 under', !J.bad && J.end.x > 290, `at x ${f1(J.end.x)}`);
  const K = play({ map: raft(), at: [150, Y], go: at(40), steps: 500 }), L = play({ at: [150, Y], go: at(40), steps: 500 });
  check('and under it the swim is the swim it is in open water, step for step', K.log.every((l, i) => l.x === L.log[i].x && l.z === L.log[i].z && l.sp === L.log[i].sp));
  check('the map has its solids again after each step', A.map.solids.length === 1 && Object.prototype.hasOwnProperty.call(A.map, 'solids') && A.hero._sw && !Object.prototype.hasOwnProperty.call(A.hero._sw.m, 'solids'));
}

check('nothing was warned of along the way', warns.length === 0, warns[0]);
console.log(problems.length ? `\nmover-under: ${problems.length} FAILED\n  ${problems.join('\n  ')}` : '\nmover-under: all passed');
process.exit(problems.length ? 1 : 0);
