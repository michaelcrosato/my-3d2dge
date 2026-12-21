// Stairs, ready to use (engine/my-3d2dge.js: map.stairs and the core library's stairs, section 21g and 21f; E.Mover's
// stairs): a flight of a house's risers placed in a map, and a body that walks up and down it on its feet, each foot on
// the step it stands on (docs/HANDOFF-EVERYDAY.md, A4). Each case scripted with no browser, at the engine's own 120
// steps a second.
//   1. asked for nothing, it is what it was: a body with no stairs keeps its step (2) and no stepDown, so a riser of 3
//      stops it, and its figure is told no ground
//   2. the flight: map.stairs places a solid per step, each a riser higher and a tread on, climbing the way it faces;
//      the map's height steps up along it; n, rise, tread, w, scale and facing are its own; the shape draws
//   3. with stairs: up the flight at a walk with no stop and no fall, to its top; down again on its feet all the way;
//      at a run too; its step and stepDown at least the riser, and a number for another riser
//   4. the figure: told the ground, each foot that is down stands on the step under it, never in it
//   5. random walking on and off a flight with a landing: every number a number, never inside a step, the same run twice
//   6. risers that are no round number, and a flight on a floor at no round height: up and down each on its feet (a
//      step's top, summed from its parts, may be a rounding over its riser)
//   7. lively: a flight one cell wide is no beam: no arms held out on it, up or down; a beam still is one
// Usage: node tools/moves/mover-stairs.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load({ modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail !== undefined && detail !== '' ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, PI = Math.PI, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2);
const ground = () => new E.TileMap({ rows: Array(30).fill('.'.repeat(40)) });
/** a flight climbing north from (200, 240), and a landing at its top (a solid as high as its last step) */
function flight(o = {}, landing = true) {
  const map = ground(), F = map.stairs(200, 240, 0, Object.assign({ facing: -PI / 2 }, o));
  if (landing) { E.SHAPES.stLanding = E.SHAPES.stLanding || { about: 'a landing, for the stairs\' tests', mats: { w: 'oak' }, params: { h: 18 }, make: ({ h }) => [['box', 'w', [0, 0, 0], [40, 30, h]]] }; map.solid('stLanding', 200, 240 - F.n * F.tread - 15, 0, { params: { h: F.top } }); }
  return { map, F };
}
/** a body at the flight's foot walked by ctl(m) n steps, and what it did */
function walk(S, mo, n, ctl) {
  const m = new E.Mover(Object.assign({ x: 200, y: 256, r: 5, facing: -PI / 2 }, mo)), rig = new E.Humanoid({ seed: 7 }), R = { m, rig, air: 0, slow: 999, inside: 0, top: 0, feet: [] };
  for (let i = 0; i < n; i++) {
    const c = ctl(m, i); m.update(DT, S.map, c); const s = m.rigState({ frame: true }); rig.update(DT, s); R.s = s;
    if (!m.onGround) R.air++; if (Math.hypot(c.move ? c.move[0] : 0, c.move ? c.move[1] : 0) > .1 && i > 30 && m.y < 240 && m.y > 212) R.slow = Math.min(R.slow, Math.hypot(m.vx, m.vy));
    if (m.onGround && m.z < S.map.heightAt(m.x, m.y) - .5) R.inside++;   // (standing lower than the step under its middle: in it)
    R.top = Math.max(R.top, m.z);
    if (i % 3 === 0) for (const f of ['footL', 'footR']) { const w = rig.worldOffset(rig.J[f]), x = m.x + w[0], y = m.y + w[1], g = S.map.heightAt(x, y); R.feet.push([m.z + w[2] - g, Math.abs(g - m.z)]); }
  }
  return R;
}

console.log('1. asked for nothing, it is what it was');
{
  const S = flight(), R = walk(S, {}, 240, () => ({ move: [0, -.4] }));
  check('a body with no stairs keeps its step and no stepDown, and the first riser stops it', R.m.step === 2 && R.m.stepDown === undefined && R.m.y > 240 && R.top === 0, `at y ${f1(R.m.y)}`);
  check('and its figure is told no ground', !('ground' in R.s));
}

console.log('2. the flight');
{
  const { map, F } = flight({}, false);
  check('a solid per step, each a riser higher, from the foot up', F.steps.length === 6 && F.steps.every((s, i) => Math.abs(s.top - (i + 1) * 3) < 1e-9) && map.solids.length === 6 && F.top === 18 && F.rise === 3 && F.tread === 5, F.steps.map(s => s.top).join(' '));
  check('climbing the way it faces: each step farther north by a tread', F.steps.every((s, i) => i === 0 || Math.abs(F.steps[i - 1].y - s.y - 5) < .3), F.steps.map(s => f1(s.y)).join(' '));
  check('the map\'s height steps up along it', [237.5, 232.5, 227.5, 222.5, 217.5, 212.5].map(y => map.heightAt(200, y)).join() === '3,6,9,12,15,18');
  const g = ground(), G = g.stairs(100, 100, 0, { n: 4, rise: 4, tread: 6, w: 12, facing: 0, scale: 1.5 });
  check('n, rise, tread and w are its own; scaled and turned east', G.steps.length === 4 && Math.abs(G.top - 24) < 1e-9 && Math.abs(G.rise - 6) < 1e-9 && G.steps[3].x > G.steps[0].x + 20 && Math.abs(G.steps[0].hx * 2 - 18) < .7, `top ${f1(G.top)}, x ${G.steps.map(s => f1(s.x)).join(' ')}`);
  check('the core library has it, drawn from its params', !!E.SHAPES.stairs && E.SHAPES.stairs.make({ n: 3, rise: 3, tread: 5, w: 16, from: 0 }).length === 6 && E.SHAPES.stairs.make({ n: 3, rise: 3, tread: 5, w: 16, from: 2 }).length === 2);
}

console.log('3. with stairs');
{
  const S = flight(), R = walk(S, { stairs: true }, 420, m => ({ move: m.y > 213 ? [0, -.4] : [0, 0] }));
  check('up the flight at a walk to its top, with no fall', R.m.z === 18 && R.air === 0 && R.inside === 0, `at ${f1(R.m.y)}, up ${f1(R.m.z)}, ${R.air} steps in the air`);
  check('and no stop on the way', R.slow > R.m.walk * .7, `${f1(R.slow)} a second at the slowest, its walk ${R.m.walk}`);
  check('its step and stepDown made the riser (a hair over it)', R.m.step >= 3 && R.m.step < 3.01 && R.m.stepDown === R.m.step, `${R.m.step}, ${R.m.stepDown}`);
  const D = walk(S, { stairs: true, y: 205, z: 18 }, 400, m => ({ move: m.y < 250 ? [0, .4] : [0, 0] }));
  check('down again on its feet all the way', D.m.z === 0 && D.air === 0 && D.m.y > 249, `at ${f1(D.m.y)}, ${D.air} steps in the air`);
  const Run = walk(S, { stairs: true }, 300, m => ({ move: m.y > 213 ? [0, -1] : [0, 0] }));
  check('and at a run', Run.m.z === 18 && Run.air === 0, `${Run.air} steps in the air`);
  const S4 = flight({ rise: 4 }), F4 = walk(S4, { stairs: 4 }, 420, m => ({ move: m.y > 213 ? [0, -.4] : [0, 0] }));
  check('a number is another riser: up a flight of risers of 4', F4.m.z === 24 && F4.air === 0 && F4.m.step >= 4 && F4.m.step < 4.01, `up ${f1(F4.m.z)}`);
  const big = walk(S, { stairs: true, step: 6 }, 10, () => ({}));
  check('a step it had higher stays', big.m.step === 6 && big.m.stepDown >= 3 && big.m.stepDown < 3.01);
}

console.log('4. the figure');
{
  const S = flight(), R = walk(S, { stairs: true }, 420, m => ({ move: m.y > 213 ? [0, -.4] : [0, 0] }));
  const down = R.feet.filter(([dz]) => dz < 1), under = R.feet.filter(([dz]) => dz < -.8);
  check('told the ground, its feet stand on the steps: never in one', 'ground' in R.s && under.length === 0 && down.length > 40, `${down.length} feet down, ${under.length} in a step`);
  const off = walk(S, { stairs: true }, 60, () => ({})), off2 = walk(S, { stairs: true }, 1, () => ({}));
  check('a game\'s own ground wins', (() => { const m = off.m, own = () => 0; const s = m.rigState({ ground: own }); return s.ground === own; })() && !!off2);
}

console.log('5. random walking');
{
  const run = seed => {
    let s = seed; const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648, out = [];
    const S = flight(), m = new E.Mover({ x: 200, y: 256, r: 5, stairs: true }); let c = {}, bad = 0, inside = 0;
    for (let i = 0; i < 3000; i++) {
      if (i % 30 === 0) c = { move: [rnd() * 2 - 1, rnd() * 2 - 1], jumpPressed: rnd() < .05, sprint: rnd() < .2 };
      m.update(DT, S.map, c); if (![m.x, m.y, m.z, m.vx, m.vy].every(Number.isFinite)) bad++; if (m.onGround && m.z < S.map.heightAt(m.x, m.y) - .5) inside++;
      if (i % 250 === 0) out.push([m.x, m.y, m.z].map(v => v.toFixed(3)).join(','));
    }
    return { bad, inside, trace: out.join(' ') };
  };
  const a = run(5), b = run(5);
  check('every number a number, never inside a step', a.bad === 0 && a.inside === 0, `${a.bad} bad, ${a.inside} inside`);
  check('the same run twice', a.trace === b.trace);
}

if (warns.length) check('the engine said nothing in the console', false, warns.slice(0, 3).join(' | '));
console.log('6. risers that are no round number');
{
  const up = (o, mo, z0 = 0) => {
    const map = ground(); if (z0) { E.SHAPES.stFloor = E.SHAPES.stFloor || { about: 'a raised floor, for the stairs\' tests', mats: { w: 'oak' }, params: { h: 1 }, make: ({ h }) => [['box', 'w', [0, 0, 0], [400, 400, h]]] }; map.solid('stFloor', 200, 240, 0, { params: { h: z0 } }); }
    const F = map.stairs(200, 240, z0, Object.assign({ facing: -PI / 2 }, o)), S = { map, F }, top = 240 - F.n * F.tread + 1.5;
    const U = walk(S, Object.assign({ z: z0 }, mo), 600, m => ({ move: m.y > top ? [0, -.4] : [0, 0] })), D = walk(S, Object.assign({ y: top, z: F.top }, mo), 600, m => ({ move: m.y < 250 ? [0, .4] : [0, 0] }));
    return [F, U, D];
  };
  for (const [name, o, mo, z0] of [['risers of 2.7', { rise: 2.7 }, F => ({ stairs: F.rise })], ['risers of 3.7', { rise: 3.7 }, F => ({ stairs: F.rise })], ['scaled 1.2', { scale: 1.2 }, F => ({ stairs: F.rise })], ['scaled .9', { scale: .9 }, () => ({ stairs: true })], ['on a floor .7 high', {}, () => ({ stairs: true }), .7], ['on a floor 16.2 high', {}, () => ({ stairs: true }), 16.2]]) {
    const F0 = ground().stairs(0, 0, 0, Object.assign({ facing: -PI / 2 }, o)), [F, U, D] = up(o, mo(F0), z0 || 0);
    check(`${name}: up to the top and down again, on its feet all the way`, Math.abs(U.m.z - F.top) < 1e-6 && U.air === 0 && Math.abs(D.m.z - (z0 || 0)) < 1e-6 && D.air === 0, `up ${f2(U.m.z)} of ${f2(F.top)} (${U.air} in the air), down to ${f2(D.m.z)} (${D.air} in the air)`);
  }
}

console.log('7. lively');
{
  const S = flight(), bal = R => R.m._bal || 0;
  const U = walk(S, { stairs: true, lively: true }, 420, (m, i) => { if (m.balancing) m._bal = (m._bal || 0) + 1; return { move: m.y > 213 ? [0, -.4] : [0, 0] }; });
  const D = walk(S, { stairs: true, lively: true, y: 205, z: 18 }, 400, m => { if (m.balancing) m._bal = (m._bal || 0) + 1; return { move: m.y < 250 ? [0, .4] : [0, 0] }; });
  check('a flight one cell wide is no beam: no arms held out on it, up or down', U.m.z === 18 && bal(U) === 0 && bal(D) === 0, `${bal(U)} steps up, ${bal(D)} down`);
  const map = ground(); E.SHAPES.stBeam = E.SHAPES.stBeam || { about: 'a beam, for the stairs\' tests', mats: { w: 'oak' }, params: {}, make: () => [['box', 'w', [0, 0, 0], [16, 120, 12]]] }; map.solid('stBeam', 200, 200, 0);
  const m = new E.Mover({ x: 200, y: 250, z: 12, r: 5, lively: true, stairs: true }); let n = 0; for (let i = 0; i < 200; i++) { m.update(DT, map, { move: [0, -.4] }); if (m.balancing) n++; }
  check('a beam still is one', n > 20, `${n} steps balancing`);
}

console.log(problems.length ? `\n${problems.length} failed` : '\nall passed');
process.exit(problems.length ? 1 : 0);
