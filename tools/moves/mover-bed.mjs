// A bed (engine/my-3d2dge.js: section 19z, a seat with lie): walked up to its side, sat on its edge, then lain down along its
// top on his back, as a body knocked down lies, and up again as the get-up gets him up (docs/HANDOFF-EVERYDAY.md, B7). Each case
// scripted with no browser, at the engine's own 120 steps a second.
//   1. asked for nothing, it is what it was: on a seat with no lie the rig's state never says down
//   2. lain on: from beside the bed he walks to its side, turns his back to it and sits on its edge, then lies down along it:
//      on his back (down 1), his feet toward its foot and his head on the pillow, on its top, his hips where the seat says
//   3. never through it: from the middle of its foot, on his way to its side he never walks through the bed: round its corner
//   4. up again: stand() sits him up along it and onto its edge (down through .45 to none), and a step forward off it, on the side
//      he came to; a jump press does the same, and a hit throws him off it
//   5. from the other side: he lies down from there and gets up there
//   6. the same run twice
//   7. as the review found them: hit while lying, thrown from beside the bed; asked from the side against a wall, he goes round to
//      the other; not with a thing in his hands, nor one taken lying there; seated while he turns onto it, never upright on it, and
//      no pop as his feet go up onto it; a low bed's edge holds still
// Usage: node tools/moves/mover-bed.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load({ modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail !== undefined && detail !== '' ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, PI = Math.PI, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2);
/** the engine's bed at (200, 200), its head to the north (facing south), and a body at a spot by it with its figure */
function room(at = [222, 214], o = {}) {
  const map = new E.TileMap({ rows: Array(30).fill('.'.repeat(40)) }), bed = map.solid('bed', 200, 200, 0, { facing: PI / 2 });
  const seat = E.seat(Object.assign({ on: bed, at: [0, 1, 7.5], legs: 7, lie: true, reach: 30 }, o)), m = new E.Mover({ x: at[0], y: at[1], r: 5, facing: PI }), rig = new E.Humanoid({ seed: 5 });
  const S = { map, bed, seat, m, rig, log: [] }; S.step = (n = 1, c = {}) => { for (let i = 0; i < n; i++) { m.update(DT, map, c); const s = m.rigState({ frame: true }); rig.update(DT, s); S.log.push({ s, seating: m.seating, x: m.x, y: m.y, z: m.z, f: m.facing, head: rig.J.head && rig.J.head.slice(), hip: rig.J.hipC && rig.J.hipC.slice() }); } return S; };
  S.step(10); return S;
}
const box = (S, e) => { const b = S.bed, lx = (e.x - b.x) * b.c + (e.y - b.y) * b.s, ly = -(e.x - b.x) * b.s + (e.y - b.y) * b.c; return [lx, ly]; };

console.log('1. asked for nothing, it is what it was');
{ const S = room(undefined, { lie: undefined, front: true }); S.m.sit(S.seat); S.step(300); check('on a seat with no lie the rig\'s state never says down', !!S.m.seated && S.log.every(e => !e.s.down)); }

console.log('2. lain on');
{
  const S = room(), took = S.m.sit(S.seat); S.step(400); const seen = [...new Set(S.log.map(e => e.seating))], last = S.log[S.log.length - 1], P = E.pointOn(S.bed, [0, 1, 7.5]);
  check('from beside the bed: he walks to its side, sits on its edge, and lies down', took && seen.filter(Boolean).join() === 'walk,in,lie' && !S.m.seating, seen.join(' '));
  const sat = S.log.find(e => e.seating === 'lie'), [sx] = box(S, sat);
  check('he sat on its edge facing out, his back to it', Math.abs(sx) > 5 && Math.abs(sx) < 8.6 && Math.abs(Math.cos(sat.f - PI / 2)) < .2 && Math.sign(Math.cos(sat.f)) === Math.sign(sx), `${f1(sx)} across, facing ${f2(sat.f)}`);
  check('lying: on his back (down 1), his feet toward its foot, on its top, his hips where the seat says', last.s.down === 1 && Math.abs(Math.sin(last.f) - 1) < .02 && Math.abs(S.m.z - 7.5) < .1 && Math.hypot(S.m.x - P[0], S.m.y - P[1]) < .5, `down ${last.s.down}, facing ${f2(last.f)}, z ${f1(S.m.z)}, ${f1(Math.hypot(S.m.x - P[0], S.m.y - P[1]))} off`);
  const h = S.rig.J.head, hp = S.rig.J.hipC, wy = q => q[1];
  const wh = S.rig.hand ? null : null, fl = S.m.facing, hw = (q) => [S.m.x + q[0] * Math.cos(fl) - q[1] * Math.sin(fl), S.m.y + q[0] * Math.sin(fl) + q[1] * Math.cos(fl)], hW = h && hw(h), pW = hp && hw(hp);
  check('the figure lies along it, its head toward the pillow (the bed\'s head, north)', !!h && !!hp && Math.abs(h[2] - hp[2]) < 4 && pW[1] - hW[1] > 6, h && hp ? `head ${f1(h[2])} up, hips ${f1(hp[2])} up; the head ${f1(pW[1] - hW[1])} north of the hips` : 'no joints');
  const S2 = room([200, 234]); S2.m.sit(S2.seat); let n = 0, low = 0; for (let i = 0; i < 400; i++) { S2.step(); const e = S2.log[S2.log.length - 1], [lx, ly] = box(S2, e); if (Math.abs(lx) < 8.5 + 4 && Math.abs(ly) < 15 + 4) { n++; if (e.z < 4 && (e.seating === 'walk' || !e.seating) && Math.abs(lx) < 8.5 + 4 && Math.abs(ly) < 15 + 4) low++; } }
  console.log('3. never through it');
  const pass = S2.log.some(e => e.seating === 'walk' && box(S2, e)[1] > 15);
  check('from the middle of its foot, on his way to its side he never walks through the bed: he goes round its corner', low === 0 && pass && S2.m.seated && !S2.m.seating, `${low} steps in it, of ${n} by it; past its end ${pass}`);
}

console.log('4. up again');
{
  const S = room(); S.m.sit(S.seat); S.step(400); S.log.length = 0; const up = S.m.stand(); S.step(300); const seen = [...new Set(S.log.map(e => e.seating))], dn = S.log.map(e => e.s.down || 0);
  const mid = dn.findIndex(d => d > .3 && d < .6), [lx] = box(S, S.log[S.log.length - 1]);
  check('stand(): he sits up along it, onto its edge, and steps off it on the side he came to', up && seen.filter(Boolean).join() === 'rise,out' && !S.m.seated && mid > 0 && lx > 8.5 + 4, `${seen.join(' ')}; sat up at step ${mid}; ${f1(lx)} across`);
  check('down goes from 1 through .45 to none', dn[0] > .9 && dn.some(d => Math.abs(d - .45) < .1) && dn[dn.length - 1] === 0);
  const J = room(); J.m.sit(J.seat); J.step(400); J.step(2, { jumpPressed: true, jump: true }); J.step(300); check('a jump press gets him up the same way', !J.m.seated && J.log.some(e => e.seating === 'rise'));
  const K = room(); K.m.sit(K.seat); K.step(400); K.m.knock({ x: K.m.x - 30, y: K.m.y }); K.step(5); check('a hit throws him off it', !K.m.seated && !K.m.rigState().down === !K.m.downed);
}

console.log('5. from the other side');
{ const S = room([178, 214]); S.m.sit(S.seat); S.step(400); const lay = !S.m.seating && S.m.rigState().down === 1; S.m.stand(); S.step(300); const [lx] = box(S, S.log[S.log.length - 1]); check('from the bed\'s other side he lies down, and gets up there', lay && !S.m.seated && lx < -(8.5 + 4), `${f1(lx)} across`); }

console.log('7. as the review found them');
{
  const inBed = (S, m) => { const [lx, ly] = box(S, m); return Math.abs(lx) < 8.5 + 4 && Math.abs(ly) < 15 + 4 && m.z < 13; };
  const K = room(); K.m.sit(K.seat); K.step(400); K.m.knock({ x: K.m.x - 30, y: K.m.y }); let kin = 0; for (let i = 0; i < 60; i++) { K.step(); if (inBed(K, K.m)) kin++; }
  check('hit while he lies there, he is thrown from beside the bed, not from inside it', !K.m.seated && kin === 0, `${kin} steps in it`);
  const rows = Array(30).fill('.'.repeat(40)); for (let r = 0; r < 30; r++) rows[r] = '.'.repeat(13) + '#' + '.'.repeat(26);   // (a wall at x 208 to 224: against the bed's east side)
  const map = new E.TileMap({ rows, legend: { '#': 1 }, types: { 1: { h: 40 } } }), bed = map.solid('bed', 199, 200, 0, { facing: PI / 2 }), seat = E.seat({ on: bed, at: [0, 1, 7.5], legs: 7, lie: true, reach: 30 }), m = new E.Mover({ x: 202, y: 226, r: 5, facing: -PI / 2 });
  for (let i = 0; i < 10; i++) m.update(DT, map, {}); const took = m.sit(seat); for (let i = 0; i < 500; i++) m.update(DT, map, {}); const lx = (m.x - bed.x) * bed.c + (m.y - bed.y) * bed.s;
  check('asked from the side against a wall, he goes to the other side and lies down', took && !!m.seated && !m.seating && m.rigState().down === 1, `seated ${!!m.seated}, seating ${m.seating}`);
  const H = room(), jug = Object.assign(new E.Body({ x: H.m.x, y: H.m.y + 6, r: 3, gravity: 700 }), { h: 8, carry: 'hand' }); H.m.grab = true; H.m.facing = PI / 2; H.step(5); H.m.take(jug); H.step(90);
  check('not with a thing in his hands', !!H.m.holding && !H.m.sit(H.seat));
  const L = room(); L.m.sit(L.seat); let stoodUp = 0, sat = 0; for (let i = 0; i < 400; i++) { L.step(); const e = L.log[L.log.length - 1]; if (e.seating === 'lie') { if (e.s.down) { if (e.s.down < .44) stoodUp++; } else if (e.s.seat) sat++; else stoodUp++; } }
  check('lying down, he turns onto it seated, then is down along it: never upright on it', stoodUp === 0 && sat > 10, `${sat} steps seated, ${stoodUp} upright`);
  E.SHAPES.btMat = E.SHAPES.btMat || { mats: { w: 'linen' }, parts: [['box', 'w', [0, 0, 0], [17, 30, 8]]] };
  const map2 = new E.TileMap({ rows: Array(30).fill('.'.repeat(40)) }), mat = map2.solid('btMat', 200, 200, 0, { facing: PI / 2 }), s2 = E.seat({ on: mat, at: [0, 1, 8], legs: 7, lie: true, reach: 30 }), b2 = new E.Mover({ x: 222, y: 214, r: 5, facing: PI });
  for (let i = 0; i < 10; i++) b2.update(DT, map2, {}); b2.sit(s2); let jump = 0, lx0 = null; for (let i = 0; i < 500; i++) { b2.update(DT, map2, {}); if (b2.seating === 'lie' || b2.seating === 'rise') { const lx2 = (b2.x - 200); if (lx0 !== null) jump = Math.max(jump, Math.abs(lx2 - lx0)); lx0 = lx2; } if (i === 300) b2.stand(); }
  check('on a low bed (a mattress), the edge holds still as he lies down and gets up', jump < .5, `${f2(jump)} in a step at the most`);
}

{
  const S = room(); S.m.sit(S.seat); let jump = 0, last = null; for (let i = 0; i < 400; i++) { S.step(); const h = S.rig.J.head && S.rig.J.head[2] + S.m.z; if (last !== null && S.m.seating) jump = Math.max(jump, Math.abs(h - last)); last = h; }
  S.m.stand(); last = null; for (let i = 0; i < 300; i++) { S.step(); const h = S.rig.J.head && S.rig.J.head[2] + S.m.z; if (last !== null && S.m.seating) jump = Math.max(jump, Math.abs(h - last)); last = h; }
  check('lying down and getting up, the figure\'s head moves smoothly: no pop as the feet go up onto the bed', jump < 1.5, `${f2(jump)} in a step at the most`);
  const T = room(); T.m.grab = true; T.m.sit(T.seat); T.step(400); const jug = Object.assign(new E.Body({ x: T.m.x + 6, y: T.m.y, z: 7.5, r: 3, gravity: 0 }), { h: 8, carry: 'hand' });
  check('lying there, his hands take nothing', !T.m.take(jug) && !T.m.holding);
}

console.log('6. the same run twice');
{ const run = () => { const S = room(); S.m.sit(S.seat); S.step(400); S.m.stand(); S.step(200); return S.log.map(e => [e.x, e.y, e.z, e.f].map(v => v.toFixed(3)).join(',')).join(' '); }; check('the same run twice', run() === run()); }

if (warns.length) check('the engine said nothing in the console', false, warns.slice(0, 3).join(' | '));
console.log(problems.length ? `\n${problems.length} failed` : '\nall passed');
process.exit(problems.length ? 1 : 0);
