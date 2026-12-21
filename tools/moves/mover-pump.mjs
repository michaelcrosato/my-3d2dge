// A hand pump (engine/my-3d2dge.js: section 24, the fixture pump: a crank with no hub, its hand the handle's end): its handle
// raised and lowered by one hand, a stroke a press, and held it goes on (docs/HANDOFF-EVERYDAY.md, C4). Each case scripted with no
// browser, at the engine's own 120 steps a second.
//   1. asked for nothing, it is what it was: the crank it had is as it was
//   2. a stroke: one press is a stroke, the hand on the handle's end going down and up again, a quarter of its way
//   3. held, it goes on: pressed again as a stroke ends, the next follows with no stop
//   4. the shape's handle goes up and down with it
//   5. the same run twice
//   6. as the review found them: held, it goes on past the end of its way, back the other way; its handle in a bounded
//      number of pictures
//   7. as the audit found it: gripping it, his hand is on the handle's end (where the fixture says it is), above the pivot
//      while the drawn handle is up and below it while it is down
// Usage: node tools/moves/mover-pump.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load({ modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail !== undefined && detail !== '' ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, PI = Math.PI, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2);
/** a pump at (200, 200) facing south, and a body before it facing it, with its figure */
function yard(id = 'pump') {
  const map = new E.TileMap({ rows: Array(30).fill('.'.repeat(40)) }), F = map.fixture(id, 200, 200, 0, { facing: PI / 2 }), m = new E.Mover({ x: 200, y: 214, r: 5, facing: -PI / 2 }), rig = new E.Humanoid({ weapon: null, seed: 3 });
  const S = { map, F, m, rig, log: [] }; S.step = (n = 1, c = {}) => { for (let i = 0; i < n; i++) { F.update(DT, [m]); m.update(DT, map, typeof c === 'function' ? c(i) : c); const s = m.rigState({ frame: true }); rig.update(DT, s); const h = s.handL > .5 ? rig.hand('L') : s.handR > .5 ? rig.hand('R') : null; S.log.push({ at: F.at, d: m.doing && m.doing.name, h, z: m.z }); } return S; };
  S.step(20); return S;
}

console.log('1. asked for nothing, it is what it was');
{ const C = E.FIXTURES.crank; check('the crank it had is as it was', C && C.way === 'crank' && C.hub && C.turns === 3); }

console.log('2. a stroke');
{
  const S = yard(), go = S.m.operate(S.F); S.step(240); const on = S.log.filter(e => e.d === 'opCrank' && e.h), zs = on.map(e => e.h[2] - e.z), lo = Math.min(...zs), hi = Math.max(...zs);
  check('a pump: one press, one stroke: a quarter of its way', !!E.FIXTURES.pump && go && Math.abs(S.F.at - .25) < .01, `at ${f2(S.F.at)}`);
  const turns = zs.reduce((n, v, i) => n + (i > 1 && (zs[i - 1] - zs[i - 2]) * (v - zs[i - 1]) < 0 ? 1 : 0), 0);
  check('his hand on the handle\'s end, down and up again', on.length > 30 && hi - lo > 6 && turns >= 1, `${on.length} steps, the hand ${f1(lo)} to ${f1(hi)} up, ${turns} turn(s)`);
}

console.log('3. held, it goes on');
{ const S = yard(); S.m.operate(S.F); let stops = 0, run = false, most = 0; for (let i = 0; i < 480; i++) { if (S.m.canOperate(S.F)) S.m.operate(S.F); S.step(); const e = S.log[S.log.length - 1]; most = Math.max(most, e.at); if (e.d === 'opCrank') run = true; else if (run) stops++; } check('pressed again as each stroke ends, the next follows with no stop: four strokes, its whole way', most > .99 && stops < 3, `as far as ${f2(most)}, ${stops} steps stopped`); }

console.log('4. the shape\'s handle');
{ const a = t => E.FIXTURES.pump.params(t, { turns: 4 }).a; check('the shape\'s handle goes up and down with it', a(0) > 20 && a(1 / 8) < -20 && a(1 / 4) > 20, `${f1(a(0))}, ${f1(a(1 / 8))}, ${f1(a(1 / 4))} degrees`); }

console.log('6. as the review found them');
{ const S = yard(); S.m.operate(S.F); let strokes = 0, last = 0, stops = 0, run = false; for (let i = 0; i < 1000; i++) { if (S.m.canOperate(S.F)) S.m.operate(S.F, { again: true }); else if (!S.m.operating) S.m.operate(S.F); S.step(); const k = Math.round(S.F.at * 4); if (k !== last) { strokes++; last = k; } const e = S.log[S.log.length - 1]; if (e.d === 'opCrank') run = true; else if (run) stops++; }
  check('held, it goes on past the end of its way, back the other way: stroke after stroke', strokes >= 8 && stops < 10, `${strokes} strokes, ${stops} steps stopped`); }
{ const P = E.FIXTURES.pump, keys = new Set(); for (let i = 0; i <= 400; i++) keys.add(JSON.stringify(P.params(i / 400, { turns: 4 }))); check('its handle is drawn in a bounded number of pictures', keys.size <= 64, `${keys.size} pictures`); }

console.log('7. as the audit found it');
{ const S = yard(), P = E.FIXTURES.pump; S.m.operate(S.F); let n = 0, worst = 0, wrong = 0;
  for (let i = 0; i < 1000; i++) { if (S.m.canOperate(S.F)) S.m.operate(S.F, { again: true }); else if (!S.m.operating) S.m.operate(S.F); S.step(); const s = S.m.rigState({ frame: true }), w = Math.max(s.handL || 0, s.handR || 0);
    if (!(S.m.doing && S.m.doing.name === 'opCrank' && w > .99)) continue; const h = S.rig.hand(s.handL >= s.handR ? 'L' : 'R'), at = E.pointOn(S.F.solid, P.hand(S.F.at, S.F)), pv = E.pointOn(S.F.solid, [0, -1, 17.4]), a = P.params(S.F.at, S.F).a;
    n++; worst = Math.max(worst, Math.hypot(h[0] - at[0], h[1] - at[1], h[2] - at[2])); if ((a > 5 && h[2] <= pv[2]) || (a < -5 && h[2] >= pv[2])) wrong++; }
  check('gripping it, his hand is on the handle\'s end, above the pivot while the drawn handle is up and below it while it is down', n > 300 && worst < 1 && wrong === 0, `${n} steps gripped, ${f2(worst)} off at the most, ${wrong} on the wrong side`); }

console.log('5. the same run twice');
{ const run = () => { const S = yard(); S.m.operate(S.F); S.step(200); return S.log.map(e => [e.at, e.h ? e.h[2] : 0].map(v => (+v).toFixed(4)).join(',')).join(' '); }; check('the same run twice', run() === run()); }

if (warns.length) check('the engine said nothing in the console', false, warns.slice(0, 3).join(' | '));
console.log(problems.length ? `\n${problems.length} failed` : '\nall passed');
process.exit(problems.length ? 1 : 0);
