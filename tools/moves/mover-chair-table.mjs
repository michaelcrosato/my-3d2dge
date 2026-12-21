// The chair at a table (engine/my-3d2dge.js: section 19z, a seat's tuck): he takes the chair's back in both hands and
// steps back, and it slides out; he steps in from its side and sits, and it goes in under him; getting up is the same
// backward (docs/HANDOFF-EVERYDAY.md, B1). Each case scripted with no browser, at the engine's own 120 steps a second.
//   1. asked for nothing, it is what it was: a chair with no tuck is a seat as before
//   2. sitting: walked to behind the chair, both hands on its back (the figure told them), it comes out as he steps
//      back, by its tuck; round to its side and in, never inside anything; then the chair goes in under him, to where
//      it stood, he on it facing the table
//   3. getting up: the chair out with him on it, he steps off to its side, turns and pushes it in with both hands; with
//      the stick held he goes at once and it stays out; sat on again while it is out, it is not pulled again
//   4. a hit throws him off and leaves the chair where it is; a jump press gets him up as stand() does
//   5. a number is its own tuck; scaled by the body's size; a game that puts the chair back (map.moveSolid) has it in
//   6. random sits and stands at two chairs at a table: never inside a solid while walking, every number a number,
//      a chair never further out than its tuck, the same run twice
//   7. as the review found them: behind it already, it is pulled once; his left hand on the back's left; a chair half out
//      goes in from where it is, and he sits still after; a heavy thing taken while he pulls leaves him on his feet and
//      the chair where it is; a wall behind him: as far back as there is room, never into it; a chair the game has put at
//      another table is pulled from there; his feet step back with the chair
// Usage: node tools/moves/mover-chair-table.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load({ modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail !== undefined && detail !== '' ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, PI = Math.PI, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), turnOff = (a, b) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));
/** a table at (200, 213.5) and a chair north of it at (200, 200) facing south, toward it; o: more of the seat's */
function room(o = {}) {
  const map = new E.TileMap({ rows: Array(30).fill('.'.repeat(40)) }), table = map.solid('table', 200, 213.5, 0), sol = map.solid('chair', 200, 200, 0, { facing: PI / 2 });
  return { map, table, sol, seat: E.seat(Object.assign({ on: sol, at: [0, 0, 8.5], legs: 8.5, tuck: true }, o)) };
}
/** a body at `at` asked to sit, run n steps with its figure, and what happened */
function go(R, at, n = 480, ctl = {}, mo = {}) {
  const m = new E.Mover(Object.assign({ x: at[0], y: at[1], r: 5 }, mo)), rig = new E.Humanoid({ seed: 7 }); for (let i = 0; i < 5; i++) m.update(DT, R.map, {});
  const took = m.sit(R.seat), out = { m, rig, took, seen: [], inside: 0, hands: 0, pull: [], minY: 999 };
  out.step = (k, c = ctl) => { for (let i = 0; i < k; i++) { m.update(DT, R.map, typeof c === 'function' ? c(i, m) : c); const s = m.rigState({ frame: true }); rig.update(DT, s);
    if (String(m.seating) !== out.seen[out.seen.length - 1]) out.seen.push(String(m.seating)); if (m.seating === 'walk' && R.map.collide({ x: m.x, y: m.y, r: m.r - .6, z: m.z })) out.inside++;
    if ((m.seating === 'pull' || m.seating === 'push') && s.handL > .5 && s.handR > .5) out.hands++; if (m.seating === 'pull') out.pull.push([m.y, R.sol.py]); } return out; };
  return out.step(n);
}

console.log('1. asked for nothing, it is what it was');
{
  const R = room({ tuck: undefined }), o = go(R, [214, 196]);
  check('a chair with no tuck is a seat as before: swung onto, and it stays where it stands', o.took && !!o.m.seated && o.seen.join() === 'in,null' && R.sol.py === 200, o.seen.join(' '));
}

console.log('2. sitting');
{
  const R = room(), o = go(R, [200, 183]);
  check('walked to behind it, he pulls it out, goes round to its side and in, and it goes in under him', o.took && o.seen.join() === 'walk,pull,walk,in,tuckIn,null' && !!o.m.seated, o.seen.join(' '));
  check('both hands on its back as he pulls, the figure told them', o.hands > 30, `${o.hands} steps`);
  const p = o.pull, first = p[0], last = p[p.length - 1];
  check('it comes out by its tuck as he steps back with it', Math.abs((first[1] - last[1]) - 9) < .5 && Math.abs((first[0] - last[0]) - 9) < .8, `the chair ${f1(first[1] - last[1])}, he ${f1(first[0] - last[0])}`);
  check('never inside anything on the way', o.inside === 0);
  check('the chair back where it stood, he on it, facing the table', Math.abs(R.sol.py - 200) < 1e-6 && Math.abs(o.m.y - 200) < .01 && turnOff(o.m.facing, PI / 2) < .01, `the chair at ${f2(R.sol.py)}`);
}

console.log('3. getting up');
{
  const R = room(), o = go(R, [200, 183]); o.seen.length = 0; o.hands = 0; o.m.stand(); o.step(300);
  check('the chair out with him on it, off to its side, and pushed in with both hands', o.seen.join() === 'tuckOut,out,push,null' && !o.m.seated && Math.abs(R.sol.py - 200) < 1e-6 && o.hands > 30, `${o.seen.join(' ')}; the chair at ${f2(R.sol.py)}`);
  check('he stands beside it, clear of it and of the table', Math.abs(o.m.x - 200) > 9 && !R.map.collide({ x: o.m.x, y: o.m.y, r: 4.4, z: 0 }), `at ${f1(o.m.x)}, ${f1(o.m.y)}`);
  const S = room(), q = go(S, [200, 183]); q.m.stand(); q.step(240, { move: [1, 0] });
  check('with the stick held he goes at once, and it stays out', !q.m.seated && Math.abs(S.sol.py - 191) < .01 && q.m.x > 230, `the chair at ${f2(S.sol.py)}`);
  Object.assign(q.m, { x: 214, y: 186, vx: 0, vy: 0 }); q.step(5, {}); q.seen.length = 0; q.m.sit(S.seat); q.step(480, {});
  check('sat on again while it is out, it is not pulled again, and goes in under him', !q.seen.includes('pull') && !!q.m.seated && Math.abs(S.sol.py - 200) < 1e-6, q.seen.join(' '));
}

console.log('4. a hit, a jump');
{
  const R = room(), o = go(R, [200, 183], 140); const was = R.sol.py; o.m.knock(130, 0, { from: [o.m.x + 10, o.m.y] }); o.step(60);
  check('a hit throws him off and leaves the chair where it is', !o.m.seated && R.sol.py === was && !R.seat.rider, `the chair at ${f1(R.sol.py)}`);
  const S = room(), q = go(S, [200, 183]); q.seen.length = 0; q.step(2, { jumpPressed: true, jump: true }); q.step(300, {});
  check('a jump press gets him up as stand() does', q.seen.join() === 'tuckOut,out,push,null' && !q.m.seated, q.seen.join(' '));
}

console.log('5. its own tuck');
{
  const R = room({ tuck: 12 }); R.map.solids.splice(R.map.solids.indexOf(R.table), 1); R.table = R.map.solid('table', 200, 216, 0); const o = go(R, [200, 180], 520), p = o.pull;
  check('a number is its own tuck', Math.abs((p[0][1] - p[p.length - 1][1]) - 12) < .5 && !!o.m.seated, `${f1(p[0][1] - p[p.length - 1][1])}`);
  const B = room(), big = go(B, [200, 176], 520, {}, { size: 1.5 }), q = big.pull;
  check('scaled by the body\'s size', q.length > 0 && Math.abs((q[0][1] - q[q.length - 1][1]) - 13.5) < .6, `${q.length ? f1(q[0][1] - q[q.length - 1][1]) : '-'} out for a body half again as big`);
}
{
  const R = room(), o = go(R, [214, 196]); o.m.stand(); o.step(240, i => (i < 120 ? { move: [1, 0] } : {}));   // (up with the stick held: it stays out)
  const was = R.sol.py; R.map.moveSolid(R.sol, 200, 200); const n = go(R, [200, 180], 520);
  check('a game that puts it back with map.moveSolid has it in: pulled out again the next time', was < 195 && n.seen.includes('pull') && !!n.m.seated && Math.abs(R.sol.py - 200) < .01, `out at ${f1(was)}, then ${n.seen.join(' ')}`);
}

console.log('6. random sits and stands');
{
  const run = seed => {
    let s = seed; const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648, out = [];
    const R = room(), sol2 = R.map.solid('chair', 200, 227, 0, { facing: -PI / 2 }), seat2 = E.seat({ on: sol2, at: [0, 0, 8.5], legs: 8.5, tuck: true }), m = new E.Mover({ x: 230, y: 213, r: 5 });
    let c = {}, inside = 0, bad = 0, far = 0;
    for (let i = 0; i < 3600; i++) {
      if (i % 40 === 0) c = rnd() < .6 ? {} : { move: [rnd() * 2 - 1, rnd() * 2 - 1], jumpPressed: rnd() < .05 };
      if (rnd() < .015) m.sit(rnd() < .5 ? R.seat : seat2); if (rnd() < .008) m.stand(); if (rnd() < .002) m.knock(130, 0, { from: [m.x + 10, m.y] });
      m.update(DT, R.map, c); if (m.seating === 'walk' && R.map.collide({ x: m.x, y: m.y, r: m.r - .6, z: m.z })) inside++;
      if (![m.x, m.y, m.z, R.sol.py, sol2.py].every(Number.isFinite)) bad++; if (Math.abs(R.sol.py - 200) > 9.01 || Math.abs(sol2.py - 227) > 9.01) far++;
      if (i % 300 === 0) out.push([m.x, m.y, m.z, R.sol.py, sol2.py].map(v => v.toFixed(3)).join(','));
    }
    return { inside, bad, far, trace: out.join(' ') };
  };
  const a = run(4), b = run(4);
  check('never inside a solid while walking, every number a number, a chair never further out than its tuck', a.inside === 0 && a.bad === 0 && a.far === 0, `${a.inside} inside, ${a.bad} bad, ${a.far} too far`);
  check('the same run twice', a.trace === b.trace);
}

console.log('7. as the review found them');
{
  const R = room(), o = go(R, [200, 189.5], 520); check('behind it already: it is pulled once', o.seen.join(' ') === 'pull walk in tuckIn null', o.seen.join(' '));
  const B = room(), b = go(B, [200, 180], 60), m = b.m; let lr = null; b.step(80, (i, mm) => { if (mm.seating === 'pull' && lr === null) { const L = b.rig.hand('L'), Rr = b.rig.hand('R'), f = PI / 2, lx = -Math.sin(f), ly = Math.cos(f); lr = [(L[0] - m.x) * lx + (L[1] - m.y) * ly, (Rr[0] - m.x) * lx + (Rr[1] - m.y) * ly]; } return {}; });
  check('his left hand on the back\'s left, his right on its right: no arms crossed', !!lr && lr[0] < -1 && lr[1] > 1, lr ? `${f1(lr[0])} and ${f1(lr[1])} to his right (facing south, his left is west)` : 'no pull seen');
  const H = room(), h = go(H, [200, 180], 1); let n = 0; h.step(400, (i, mm) => { if (mm.seating === 'pull' && ++n === 45) mm.stand(); return {}; }); const half = H.sol.py;
  const h2 = go(H, [214, 196], 1); let jump = 0, last = H.sol.py, lean = 0, rideY = 0, seatedAt = -1; h2.step(400, (i, mm) => { const d = Math.abs(H.sol.py - last); last = H.sol.py; if (mm.seating === 'tuckIn' && i > 1) jump = Math.max(jump, d); if (mm.seated && !mm.seating) { if (seatedAt < 0) seatedAt = i; const s = mm.rigState({ frame: true }); lean = Math.max(lean, Math.abs(s.seatLean || 0)); rideY = Math.max(rideY, Math.abs(s.rideY || 0)); } return {}; });
  check('a chair half out goes in from where it is, no jump with him on it', half > 191.5 && half < 199 && jump < 1 && !!h2.m.seated, `left at ${f1(half)}, the most in a step ${f2(jump)}`);
  check('and he sits still after: no lurch as if the chair were a ride', lean < .02 && rideY < 1, `lean ${f2(lean)}, rideY ${f1(rideY)}`);
  const T = room(), t = go(T, [200, 180], 1, {}, { grab: true }); let took = false, at = null; t.step(300, (i, mm) => { if (mm.seating === 'pull' && !took) { took = true; const sack = Object.assign(new E.Body({ x: mm.x, y: mm.y - 3, r: 4, gravity: 700 }), { h: 10, carry: 'arms' }); mm.take(sack); at = T.sol.py; } return {}; });
  check('a heavy thing taken while he pulls: on his feet, in nothing, the chair where it is', took && !t.m.seated && !T.map.collide({ x: t.m.x, y: t.m.y, r: 4.4, z: t.m.z }) && Math.abs(T.sol.py - at) < 2, `at ${f1(t.m.x)}, ${f1(t.m.y)}, the chair at ${f1(T.sol.py)}`);
  const rows = Array.from({ length: 30 }, (_, r) => r === 10 ? '#'.repeat(40) : '.'.repeat(40));   // (a wall row: its south face at y 176)
  const map = new E.TileMap({ rows, legend: { '#': 1 }, types: { 1: { h: 40 } } }), tb = map.solid('table', 200, 208.5, 0), ch = map.solid('chair', 200, 195, 0, { facing: PI / 2 }), W = { map, table: tb, sol: ch, seat: E.seat({ on: ch, at: [0, 0, 8.5], legs: 8.5, tuck: true }) };
  const w = go(W, [200, 183], 1); let inWall = 0; w.step(520, (i, mm) => { if (mm.seating === 'pull' && map.collide({ x: mm.x, y: mm.y, r: mm.r - .6, z: mm.z })) inWall++; return {}; });
  check('a wall behind him: back as far as there is room, never into it, and he sits', inWall === 0 && !!w.m.seated, `${inWall} steps in the wall, the chair ${f1(195 - ch.py)} out`);
  const M = room(), m1 = go(M, [214, 196]); m1.m.stand(); m1.step(200); M.map.moveSolid(M.sol, 260, 200); M.map.solids.splice(M.map.solids.indexOf(M.table), 1); M.table = M.map.solid('table', 260, 213.5, 0);
  const m2 = go(M, [260, 180], 1); let far = 0; m2.step(520, () => { far = Math.max(far, Math.abs(M.sol.px - 260)); return {}; });
  check('a chair the game has put at another table is pulled from there, not back to the first', far < 1 && !!m2.m.seated && m2.seen.includes('pull'), `${f1(far)} off, ${m2.seen.join(' ')}`);
  const F = room(), fo = go(F, [200, 180], 1); let sp = 0; fo.step(300, (i, mm) => { if (mm.seating === 'pull') { const s = mm.rigState({ frame: true }); sp = Math.max(sp, Math.hypot(s.vx, s.vy)); } return {}; });
  check('his feet step back with the chair: the figure is told his speed', sp > 5, `${f1(sp)} a second at the most`);
}

if (warns.length) check('the engine said nothing in the console', false, warns.slice(0, 3).join(' | '));
console.log(problems.length ? `\n${problems.length} failed` : '\nall passed');
process.exit(problems.length ? 1 : 0);
