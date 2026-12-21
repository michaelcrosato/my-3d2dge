// Down through a hatch and up out of it (engine/my-3d2dge.js: section 24, a hatch with hole; section 19b's ladders): a hatch in
// a raised floor, open, is a way down: feet first onto the ladder under it, and up again head first over its top onto the floor
// (docs/HANDOFF-EVERYDAY.md, B8). Each case scripted with no browser, at the engine's own 120 steps a second.
//   1. asked for nothing, it is what it was: a hatch with no hole keeps its solid open or shut
//   2. shut: its solid is in the map, its top its lid's (flush), so he walks over it as over the floor: no way down
//   3. open: its solid is out of the map; from the floor beside it, the stick held out over the gap, he turns round and steps
//      down onto the ladder, feet first, climbs down it and stands at its foot under the floor
//   4. up: the stick into the ladder climbs it, and at its top he goes over onto the floor, head first, standing on it
//   5. shut again, its solid is back; set() does the same
//   6. the same run twice
//   7. as the review found them: placed open, its way down is open at once; moved by map.moveSolid, shut it stays floor and
//      the map's version stays
// Usage: node tools/moves/mover-hatch.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load({ modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail !== undefined && detail !== '' ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, PI = Math.PI, f1 = v => (+v).toFixed(1);
E.SHAPES.htSlab = { mats: { w: 'oak' }, parts: [['box', 'w', [0, 0, 0], [32, 80, 18]]] }; E.SHAPES.htStrip = { mats: { w: 'oak' }, parts: [['box', 'w', [0, 0, 0], [16, 32, 18]]] };
/** a floor 18 up from x 160 to 240 and y 160 to 240 with a gap 16 square at (200, 200), a hatch over the gap, a ladder in it
 *  against its south side, and a body on the floor south of the gap facing it */
function loft(o = {}, at = [200, 222, 18]) {
  const map = new E.TileMap({ rows: Array(30).fill('.'.repeat(30)) });
  map.solid('htSlab', 176, 200, 0); map.solid('htSlab', 224, 200, 0); map.solid('htStrip', 200, 176, 0); map.solid('htStrip', 200, 224, 0);
  const F = map.fixture('hatch', 200, 200, 18, Object.assign({ facing: PI / 2, hole: true }, o)), lad = { x: 200, y: 206.5, z: 0, h: 18, face: -PI / 2 };
  const m = new E.Mover({ x: at[0], y: at[1], z: at[2], r: 5, facing: -PI / 2, ladders: [lad] }); m.groundZ = at[2];
  const S = { map, F, m, lad, log: [] }; S.step = (n = 1, c = {}) => { for (let i = 0; i < n; i++) { F.update(DT, [m]); lad.over = F.on; m.update(DT, map, typeof c === 'function' ? c(i) : c); S.log.push({ x: m.x, y: m.y, z: m.z, lad: !!m.onLadder, f: m.facing, st: m.rigState({ frame: true }) }); } return S; };
  S.step(10); return S;
}

console.log('1. asked for nothing, it is what it was');
{ const S = loft({ hole: undefined }); S.F.set(1); S.step(5); check('a hatch with no hole keeps its solid, open or shut', S.map.solids.includes(S.F.solid)); }

console.log('2. shut');
{ const S = loft(); let low = 99; S.step(90, { move: [0, -1] }); for (const e of S.log) low = Math.min(low, e.z); check('shut: its solid is in the map and its top is its lid\'s, so he walks over it as over the floor: no way down', S.map.solids.includes(S.F.solid) && low > 17.5 && !S.m.onLadder && S.m.y < 192 && Math.abs(S.F.solid.top - 19.6) < .01, `lowest ${f1(low)}, at ${f1(S.m.y)}, its top ${f1(S.F.solid.top)}`); }

console.log('3. open');
{
  const S = loft(); S.F.set(1); S.step(5); check('open: its solid is out of the map', !S.map.solids.includes(S.F.solid));
  S.log.length = 0; S.step(60, { move: [0, -1] }); const ons = S.log.filter(e => e.lad), on = ons[Math.min(ons.length - 1, 30)];
  check('the stick held out over the gap: he turns round and steps down onto the ladder, feet first', !!on && Math.abs(Math.sin(on.f) - 1) < .3, on ? `facing ${f1(on.f)}` : 'never on it');
  S.step(240, { move: [0, -1] }); check('he climbs down it and stands at its foot under the floor', !S.m.onLadder && S.m.z < .5 && Math.abs(S.m.y - 202) < 6, `z ${f1(S.m.z)}, at ${f1(S.m.y)}`);
}

console.log('4. up');
{
  const S = loft(); S.F.set(1); S.step(5); S.step(300, { move: [0, -1] }); S.log.length = 0; S.step(400, () => (S.m.z > 17.5 && !S.m.onLadder ? {} : { move: [0, 1] })); const up = S.log.some(e => e.lad);
  check('the stick into the ladder climbs it, and at its top he goes over onto the floor, head first', up && !S.m.onLadder && S.m.z > 17.5 && S.m.y > 208, `z ${f1(S.m.z)}, at ${f1(S.m.y)}`);
}

console.log('5. shut again');
{ const S = loft(); S.F.set(1); S.step(5); S.F.work({ to: 0 }); S.step(120); const back = S.map.solids.includes(S.F.solid); S.F.set(1); const out = !S.map.solids.includes(S.F.solid); S.F.set(0); check('shut again its solid is back; set() does the same', back && out && S.map.solids.includes(S.F.solid) && S.map.solids.filter(s => s === S.F.solid).length === 1); }

console.log('7. as the review found them');
{ const map = new E.TileMap({ rows: Array(30).fill('.'.repeat(30)) }), F = map.fixture('hatch', 200, 200, 18, { facing: PI / 2, hole: true, at: 1 }); check('placed open, its way down is open at once, before any step', F.on && !map.solids.includes(F.solid)); }
{ // and as the verify pass found it: a hatch with hole that a game moves (map.moveSolid, a deck's or a raft's) is floor shut whichever goes first, and the map's version stays
  for (const first of ['moveSolid', 'update']) { const map = new E.TileMap({ rows: Array(30).fill('.'.repeat(30)) }), F = map.fixture('hatch', 200, 200, 18, { facing: PI / 2, hole: true }), v0 = map.version; let worst = 0;
    for (let i = 0; i < 120; i++) { const mv = () => map.moveSolid(F.solid, 200 + i * .1, 200); if (first === 'moveSolid') { mv(); F.update(DT, []); } else { F.update(DT, []); mv(); } worst = Math.max(worst, Math.abs(F.solid.top - 19.6)); }
    check(`moved by map.moveSolid (${first} first): shut it stays floor, its top its lid's, and the map's version stays`, worst < .01 && map.version === v0, `${f1(worst)} off at the most, ${map.version - v0} versions`); }
}

console.log('6. the same run twice');
{ const run = () => { const S = loft(); S.F.set(1); S.step(5); S.step(300, { move: [0, -1] }); S.step(300, () => (S.m.z > 17.5 && !S.m.onLadder ? {} : { move: [0, 1] })); return S.log.map(e => [e.x, e.y, e.z].map(v => v.toFixed(3)).join(',')).join(' '); }; check('the same run twice', run() === run()); }

if (warns.length) check('the engine said nothing in the console', false, warns.slice(0, 3).join(' | '));
console.log(problems.length ? `\n${problems.length} failed` : '\nall passed');
process.exit(problems.length ? 1 : 0);
