// A candle and a hearth (engine/my-3d2dge.js: section 24, the fixtures candle and hearth): lit and put out by a hand to the
// wick or the logs, a press that latches (docs/HANDOFF-EVERYDAY.md, B6). The light is the game's. Each case scripted with no
// browser, at the engine's own 120 steps a second.
//   1. a candle on a table: a press of his hand at the wick lights it (on), and stays lit; another puts it out; the hand at
//      the wick's height; the shape has a flame only while lit
//   2. a hearth against a wall: his hand down to the logs, low (the knees give), lights it; another puts it out; a flame
//      only while lit
//   3. hands full: with a light thing in one hand the free hand lights it; with both arms full, not
//   4. the same run twice
//   5. as the review found them: a body that minds its head walks up to a table with a candle on it on its feet, not on
//      hands and knees (a thing standing on another is no ceiling); the candle is not reached across the table
// Usage: node tools/moves/mover-light.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load({ modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail !== undefined && detail !== '' ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, PI = Math.PI, f1 = v => (+v).toFixed(1);
/** a fixture at (200, 200, z) facing south and a body before it, with its figure */
function at(id, z, my) {
  const map = new E.TileMap({ rows: Array(30).fill('.'.repeat(40)) }); if (z) map.solid('table', 200, 200, 0);
  const F = map.fixture(id, 200, 200 + (z ? 3 : 0), z, { facing: PI / 2 }), m = new E.Mover({ x: 200, y: my, r: 5, facing: -PI / 2 }), rig = new E.Humanoid({ seed: 7 });
  const S = { map, F, m, rig, log: [] }; S.step = (n = 1) => { for (let i = 0; i < n; i++) { F.update(DT, [m]); m.update(DT, map, {}); const s = m.rigState({ frame: true }); rig.update(DT, s); S.log.push({ d: m.doing && m.doing.name, s, L: rig.hand('L'), R: rig.hand('R'), z: m.z, hip: rig.J.hipC ? rig.J.hipC[2] : 0 }); } return S; };
  S.step(10); return S;
}
const flame = (id, t) => E.SHAPES[id].make({ t }).some(p => p[1] === 'f');
const handAt = S => { const e = S.log.filter(e => e.s.handL > .5 || e.s.handR > .5); return e.length ? e.reduce((a, x) => Math.min(a, (x.s.handL > .5 ? x.L : x.R)[2] - x.z), 99) : NaN; };

console.log('1. a candle on a table');
{
  const S = at('candle', 12, 211), go = S.m.operate(S.F); S.step(90); const h = S.log.filter(e => e.s.handL > .5 || e.s.handR > .5).reduce((a, x) => Math.max(a, (x.s.handL > .5 ? x.L : x.R)[2] - x.z), -99);
  check('a press of his hand at the wick lights it, and it stays lit', go && S.F.on && S.F.at === 1 && S.log.some(e => e.d === 'opPress'), `on ${S.F.on}`);
  check('the hand at the wick\'s height', h > 22 && h < 27, `${f1(h)} up, the wick at 24.6`);
  S.step(60); check('lit still, a while after', S.F.on);
  S.m.operate(S.F); S.step(90); check('another press puts it out', !S.F.on && S.F.at === 0);
  check('the shape has a flame only while lit', flame('candle', 1) && !flame('candle', 0));
}

console.log('2. a hearth against a wall');
{
  const S = at('hearth', 0, 214), go = S.m.operate(S.F); S.step(100); const h = handAt(S), hip = Math.min(...S.log.map(e => e.hip));
  check('his hand down to the logs lights it', go && S.F.on, `on ${S.F.on}`);
  check('low: the hand near the bed, the knees giving', h < 7 && hip < S.rig.o.hipZ - 1.5, `the hand ${f1(h)} up, the hips ${f1(hip)} of ${f1(S.rig.o.hipZ)}`);
  S.m.operate(S.F); S.step(100); check('another press puts it out', !S.F.on);
  check('a flame only while lit', flame('hearth', 1) && !flame('hearth', 0));
}

console.log('3. hands full');
{
  const take = (S, carry) => { const t = Object.assign(new E.Body({ x: S.m.x, y: S.m.y + 6, r: 3, gravity: 700 }), { h: 8, carry }); S.m.grab = true; S.m.facing = PI / 2; S.step(5); S.m.take(t); S.step(90); S.m.facing = -PI / 2; S.step(10); };
  const A = at('candle', 12, 211); take(A, 'hand'); const ok = A.m.operate(A.F); A.step(90); check('with a light thing in one hand the free hand lights it', !!A.m.holding && ok && A.F.on);
  const B = at('candle', 12, 211); take(B, 'arms'); check('with both arms full, not', !!B.m.holding && !B.m.canOperate(B.F));
}

console.log('4. the same run twice');
{
  const run = () => { const S = at('hearth', 0, 214); S.m.operate(S.F); S.step(100); return S.log.map(e => [e.L[0], e.L[2], e.R[2]].map(v => v.toFixed(4)).join(',')).join(' '); };
  check('the same run twice', run() === run());
}

console.log('5. as the review found them');
{
  const map = new E.TileMap({ rows: Array(30).fill('.'.repeat(40)) }); map.solid('table', 200, 200, 0); const F = map.fixture('candle', 200, 204, 12, { facing: PI / 2 });
  const m = new E.Mover({ x: 200, y: 230, r: 5, facing: -PI / 2, crawl: true, clearance: true }); let crawl = 0; for (let i = 0; i < 200; i++) { m.update(DT, map, { move: [0, -1] }); if (m.crawling || m.crouch) crawl++; }
  check('a body that minds its head walks up to the table on its feet: the candle on it is no ceiling', crawl === 0 && m.y < 214, `${crawl} steps low, at ${f1(m.y)}`);
  const n = new E.Mover({ x: 200, y: 188, r: 5, facing: PI / 2 }); for (let i = 0; i < 5; i++) n.update(DT, map, {});
  check('nor is the candle reached across the table', !F.within(n) && !n.canOperate(F));
}

if (warns.length) check('the engine said nothing in the console', false, warns.slice(0, 3).join(' | '));
console.log(problems.length ? `\n${problems.length} failed` : '\nall passed');
process.exit(problems.length ? 1 : 0);
