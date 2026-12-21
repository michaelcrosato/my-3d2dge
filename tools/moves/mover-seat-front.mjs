// A seat on the floor, sat on from its front (engine/my-3d2dge.js: section 19z, a seat's front): a chair, a bench, a
// stool is walked up to, turned from and sat back onto, never passed through (docs/HANDOFF-EVERYDAY.md, A3). Each case
// scripted with no browser, at the engine's own 120 steps a second.
//   1. asked for nothing, it is what it was: a seat with no front still swings him on from where he stands, a hop and
//      all; seating says nothing new
//   2. from before it: he walks to its front, turns his back to it and sits, no hop, facing as it faces
//   3. from behind it and beside it: round its side, never inside it or anything else, and then as from before it; the
//      side he is on, or the other where that one is shut
//   4. no way to its front (a table before it): he gives up after a while and stands where he got to, the seat free
//   5. on the way: the stick pushed anew, a jump or a crouch takes him off the walk, the seat free; a stick held since
//      the sit was asked waits; stand() ends the walk; a hit ends it
//   6. getting up from it: a step forward, to its front
//   7. the figure: walking on the way (its feet go), seated at the end, every joint a number
//   8. random sits and stands at a chair and a bench among a table and walls: never inside a solid while walking, every
//      number a number, the same run twice
//   9. seats not in the middle of their solid, or not facing as it does: a bench's two seats each from behind it (round its
//      nearer end), a seat facing along its bench, a seat whose point is ahead of its box's middle walked up to from before
//      it (straight in, no detour), a seat on a raft he stands on (he stays on it)
//  10. a seat that moves: the way goes with it, and he swings onto it from just before it
//  11. what he has on the way: a light thing in his hand rides at his hand, not at his lap; a doing the seat can't show
//      (of the whole body) is let go of when the sit is asked, and he walks; beside it with his side shut, round its back
//  12. from as far off as the use button offers it (E.Use on its own numbers): pressed on the prompt's first step at a
//      run, from four sides, he goes to it and sits, at half the size and at twice it too; from the same way off a seat
//      with no front is too far; and across a gap he stops at the edge of it, never over it
// Usage: node tools/moves/mover-seat-front.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load({ modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail !== undefined && detail !== '' ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, PI = Math.PI, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), turnOff = (a, b) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));
/** open ground, a chair at (200, 200) facing south (its back to the north), and its seat; o: more of the seat's; walls: '#' cells of the map */
function room(o = {}, rows) {
  const map = new E.TileMap({ rows: rows || Array(30).fill('.'.repeat(40)), legend: { '#': 1 }, types: { 1: { h: 40 } } }), sol = map.solid('chair', 200, 200, 0, { facing: PI / 2 });
  return { map, sol, seat: E.seat(Object.assign({ on: sol, at: [0, 0, 8.5], legs: 8.5, front: true }, o)) };
}
/** a body at `at`, stood a few steps, asked to sit, then n steps of ctl (a function of the step, or one control): what it did */
function sitFrom(R, at, n = 360, ctl = {}, mo = {}) {
  const m = new E.Mover(Object.assign({ x: at[0], y: at[1], r: 5 }, mo)); for (let i = 0; i < 5; i++) m.update(DT, R.map, {});
  const took = m.sit(R.seat), out = { m, took, inside: 0, sat: -1, hop: 0, walked: false, way: [] };
  for (let i = 0; i < n; i++) {
    m.update(DT, R.map, typeof ctl === 'function' ? ctl(i, m) : ctl);
    if (m.seating === 'walk') { out.walked = true; if (R.map.collide({ x: m.x, y: m.y, r: m.r - .6, z: m.z })) out.inside++; out.way.push([m.x, m.y]); }
    if (m.seating === 'in') out.hop = Math.max(out.hop, m.z - Math.max(0, 0));
    if (m.seated && !m.seating && out.sat < 0) out.sat = i;
  }
  return out;
}

console.log('1. asked for nothing, it is what it was');
{
  const R = room({ front: undefined }), o = sitFrom(R, [200, 183]);
  check('a seat with no front swings him on from where he stands, from behind it', o.took && !o.walked && o.sat > 0 && o.sat < 60);
  check('with its hop, as before', o.hop > 2, `up ${f1(o.hop)}`);
  check('seating says only what it said', ['in', null].includes(o.m.seating) && !o.m.seating);
}

console.log('2. from before it');
{
  const R = room(), o = sitFrom(R, [200, 218]);
  check('he walks to its front, turns his back to it and sits', o.took && o.walked && !!o.m.seated && !o.m.seating && Math.hypot(o.m.x - 200, o.m.y - 200) < .01, `after ${f2(o.sat / 120)} s`);
  check('facing as it faces, no hop', turnOff(o.m.facing, PI / 2) < .01 && o.hop < .3, `facing ${f2(o.m.facing)}, up ${f2(o.hop)}`);
}

console.log('3. from behind it and beside it');
for (const [name, at] of [['behind', [200, 183]], ['behind and to its left', [191, 186]], ['beside it', [216, 198]], ['beside it, farther back', [-1, -1]]]) {
  const from = at[0] < 0 ? [214, 188] : at, R = room(), o = sitFrom(R, from), sideOK = from[1] > 195 || o.way.some(([x]) => Math.abs(x - 200) > 9);   // (from behind it he goes out past its side)
  check(`from ${name}: round its side and in, never inside it`, o.took && o.walked && !!o.m.seated && !o.m.seating && o.inside === 0 && sideOK, `after ${f2(o.sat / 120)} s, ${o.inside} steps inside`);
}
{
  const rows = Array.from({ length: 30 }, (_, r) => r === 12 ? '.'.repeat(13) + '#' + '.'.repeat(26) : '.'.repeat(40));   // (a wall cell at column 13, row 12: east of the chair)
  const R = room({}, rows), o = sitFrom(R, [204, 184]), west = o.way.some(([x]) => x < 196);
  check('the side he is on shut by a wall, he goes round the other', !!o.m.seated && west && o.inside === 0, `went west ${west}`);
}

console.log('4. no way to its front');
{
  const R = room(); R.map.solid('table', 200, 215, 0); const o = sitFrom(R, [200, 183], 360);
  check('a table before it: he gives up after a while, stands where he got to, the seat free', o.took && !o.m.seated && !R.seat.rider && o.m.onGround && o.inside === 0, `seated ${!!o.m.seated}`);
}

console.log('5. on the way');
{
  const go = ctl => { const R = room(), o = sitFrom(R, [200, 183], 240, ctl); return [o, R]; };
  const [a, Ra] = go(i => (i === 20 ? { move: [1, 0] } : i > 20 && i < 60 ? { move: [1, 0] } : {}));
  check('the stick pushed anew takes him off the walk, the seat free', !a.m.seated && !Ra.seat.rider && a.m.x > 214);
  const [b] = go(i => (i === 20 ? { jumpPressed: true, jump: true } : {})); check('a jump takes him off it', !b.m.seated);
  const [c] = go(i => (i === 20 ? { crouch: true } : {})); check('a crouch takes him off it', !c.m.seated);
  const R = room(), m = new E.Mover({ x: 200, y: 183, r: 5 }); for (let i = 0; i < 5; i++) m.update(DT, R.map, { move: [0, 1] }); m.sit(R.seat); for (let i = 0; i < 240; i++) m.update(DT, R.map, i < 100 ? { move: [0, 1] } : {});
  check('a stick held since the sit was asked waits, and he sits', !!m.seated && !m.seating);
  const S = room(), n = new E.Mover({ x: 200, y: 183, r: 5 }); n.sit(S.seat); for (let i = 0; i < 20; i++) n.update(DT, S.map, {}); const st = n.stand(); for (let i = 0; i < 60; i++) n.update(DT, S.map, {});
  check('stand() ends the walk where he is', st && !n.seated && !S.seat.rider);
  const H = room(), h = new E.Mover({ x: 200, y: 183, r: 5 }); h.sit(H.seat); for (let i = 0; i < 20; i++) h.update(DT, H.map, {}); h.knock(130, 0, { from: [h.x + 10, h.y] }); for (let i = 0; i < 60; i++) h.update(DT, H.map, {});
  check('a hit ends it', !h.seated && !H.seat.rider);
}

console.log('6. getting up from it');
{
  const R = room(), o = sitFrom(R, [200, 218]); o.m.stand(); for (let i = 0; i < 90; i++) o.m.update(DT, R.map, {});
  check('a step forward, to its front', !o.m.seated && Math.abs(o.m.x - 200) < 1 && o.m.y > 207 && o.m.y < 214, `at ${f1(o.m.x)}, ${f1(o.m.y)}`);
}

console.log('7. the figure');
{
  const R = room(), m = new E.Mover({ x: 200, y: 183, r: 5 }), rig = new E.Humanoid({ seed: 7 }); for (let i = 0; i < 5; i++) m.update(DT, R.map, {}); m.sit(R.seat);
  let walk = 0, bad = 0, seatW = 0;
  for (let i = 0; i < 300; i++) { m.update(DT, R.map, {}); const s = m.rigState({ frame: true }); rig.update(DT, s); if (m.seating === 'walk' && Math.hypot(s.vx, s.vy) > 10 && !s.seat) walk++; if (s.seat) seatW++; if (!Object.values(rig.J).every(p => !p || !p.every || p.every(Number.isFinite))) bad++; }
  check('on the way he walks (the state says his speed and no seat); seated at the end', walk > 20 && seatW > 60 && rig.J.hipC[2] < 11, `${walk} steps walking, hips ${f1(rig.J.hipC[2])}`);
  check('every joint a number', bad === 0);
}

console.log('8. random sits and stands');
{
  const run = seed => {
    let s = seed; const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648, out = [];
    const rows = Array.from({ length: 30 }, (_, r) => r === 9 ? '.'.repeat(8) + '#'.repeat(10) + '.'.repeat(22) : '.'.repeat(40));
    const R = room({}, rows); R.map.solid('table', 200, 222, 0); const bench = R.map.solid('bench', 260, 190, 0, { facing: PI / 2 }), bs = E.seat({ on: bench, at: [0, 0, 8.5], legs: 8.5, front: true });
    const m = new E.Mover({ x: 230, y: 230, r: 5 }); let c = {}, inside = 0, bad = 0;
    for (let i = 0; i < 3000; i++) {
      if (i % 40 === 0) c = rnd() < .5 ? {} : { move: [rnd() * 2 - 1, rnd() * 2 - 1], jumpPressed: rnd() < .05 };
      if (rnd() < .02) m.sit(rnd() < .5 ? R.seat : bs); if (rnd() < .01) m.stand(); if (rnd() < .002) m.knock(130, 0, { from: [m.x + 10, m.y] });
      m.update(DT, R.map, c); if (m.seating === 'walk' && R.map.collide({ x: m.x, y: m.y, r: m.r - .6, z: m.z })) inside++;
      if (![m.x, m.y, m.z, m.vx, m.vy, m.facing].every(Number.isFinite)) bad++; if (i % 250 === 0) out.push([m.x, m.y, m.z].map(v => v.toFixed(3)).join(','));
    }
    return { inside, bad, trace: out.join(' ') };
  };
  const a = run(3), b = run(3);
  check('never inside a solid while walking to a seat, every number a number', a.inside === 0 && a.bad === 0, `${a.inside} inside, ${a.bad} bad`);
  check('the same run twice', a.trace === b.trace);
}

console.log('9. seats not in the middle of their solid');
{
  for (const off of [-9, 9]) {   // (a bench's two seats: from behind each, round the nearer end)
    const R = room({ at: [off, 0, 8.5] }, null); R.map.solids.splice(R.map.solids.indexOf(R.sol), 1); const sol = R.map.solid('bench', 200, 200, 0); R.seat.on = sol; R.sol = sol;
    const P = E.pointOn(sol, [off, 0, 8.5]), o = sitFrom(R, [P[0], 186], 480), far = o.way.reduce((a, [x]) => Math.max(a, Math.abs(x - P[0])), 0);
    check(`a bench's seat ${off} off its middle, from behind it: round its nearer end, never inside it`, !!o.m.seated && !o.m.seating && o.inside === 0 && far < 16, `${o.inside} inside, ${f1(far)} out at most`);
  }
  for (const turn of [PI / 2, -PI / 2]) {   // (a seat facing along its bench: its front is the bench's end)
    const R = room({ facing: turn }, null); R.map.solids.splice(R.map.solids.indexOf(R.sol), 1); const sol = R.map.solid('bench', 200, 200, 0); R.seat.on = sol; R.sol = sol;
    let n = 0; for (const at of [[200, 186], [186, 200], [214, 200], [200, 214]]) { const o = sitFrom(R, at, 480); if (o.m.seated && !o.m.seating && o.inside === 0) n++; o.m.stand(); R.seat.rider = null; }
    check(`a seat facing ${f2(turn)} off its bench: sat on from all four sides`, n === 4, `${n} of 4`);
  }
  {   // (the seat's point ahead of its box's middle: walked up to from before it he goes straight in)
    const R = room({ at: [0, 2.6, 8.5] }), m = new E.Mover({ x: 200, y: 204.5 + 5.2, r: 5 });   // (the chair's front at 204.5, its seat's point at 202.6: he stands against its front) for (let i = 0; i < 5; i++) m.update(DT, R.map, {});
    m.sit(R.seat); const way = (m._seWy || []).length, far = []; for (let i = 0; i < 240; i++) { m.update(DT, R.map, {}); far.push(Math.hypot(m.x - 200, m.y - 202.6)); }
    check('a seat ahead of its box\'s middle, from just before it: straight in, no detour', !!m.seated && way <= 1 && Math.max(...far) < 15, `${way} points, ${f1(Math.max(...far))} away at most`);
  }
  {   // (a seat on a raft he stands on: its front is the seat's own, not the raft's edge)
    const map = new E.TileMap({ rows: Array(30).fill('.'.repeat(40)) }), raft = map.solid('plate', 200, 200, 0, { scale: 5 }), seat = E.seat({ on: raft, at: [0, 0, (raft.top + 8.5) / 5], legs: 8.5, front: true });   // (its point scaled with the raft)
    let low = Infinity, n = 0; for (const at of [[200, 215], [200, 190], [215, 200]]) {
      const m = new E.Mover({ x: at[0], y: at[1], z: raft.top, r: 5 }); for (let i = 0; i < 5; i++) m.update(DT, map, {}); m.sit(seat);
      for (let i = 0; i < 360; i++) { m.update(DT, map, {}); low = Math.min(low, m.z); } if (m.seated && !m.seating) n++; seat.rider = null;
    }
    check('a seat on a raft he stands on: sat on from three sides, and he never walks off it', n === 3 && low >= raft.top - .01, `${n} of 3, lowest ${f1(low)} on a top of ${f1(raft.top)}`);
  }
}

console.log('10. a seat that moves');
for (const v of [15, 30]) {
  const R = room(), m = new E.Mover({ x: 200, y: 183, r: 5 }); for (let i = 0; i < 5; i++) m.update(DT, R.map, {}); m.sit(R.seat); let from = null, was = m.seating;
  for (let i = 0; i < 480 && !(m.seated && !m.seating); i++) { R.map.moveSolid(R.sol, R.sol.px + v * DT, R.sol.py); m.update(DT, R.map, {}); if (was === 'walk' && m.seating === 'in') { const P = E.pointOn(R.sol, [0, 0, 8.5]); from = Math.hypot(m._seFrom[0] - P[0], m._seFrom[1] - P[1]); } was = m.seating; }
  check(`a chair moving at ${v} a second: the way goes with it, and he swings on from just before it`, !!m.seated && from !== null && from < 15, `swung ${from === null ? '-' : f1(from)}`);
}

console.log('11. what he has on the way');
{
  const R = room(), m = new E.Mover({ x: 200, y: 180, r: 5, grab: true, facing: -PI / 2 }), jug = Object.assign(new E.Body({ x: 200, y: 172, r: 3, gravity: 700 }), { h: 8, carry: 'hand' });
  for (let i = 0; i < 5; i++) { m.update(DT, R.map, {}); jug.update(DT, R.map); }
  const took = m.take(jug); for (let i = 0; i < 90; i++) m.update(DT, R.map, {}); const stand = m.holding ? m.holding.z - m.z : NaN;
  m.sit(R.seat); let low = Infinity; for (let i = 0; i < 200 && m.seating === 'walk'; i++) { m.update(DT, R.map, {}); if (m.holding && m.seating === 'walk') low = Math.min(low, m.holding.z - m.z); }
  check('a light thing in his hand rides at his hand on the way, not at his lap', took && Number.isFinite(stand) && low > stand - 1, `${f1(stand)} up standing, ${f1(low)} at the lowest on the way`);
}
{
  E.gesture('pgStretchAll', { beats: [{ t: .4, pose: { armL: [0, 0, 1] } }], stay: true });
  const R = room(), m = new E.Mover({ x: 200, y: 183, r: 5 }); for (let i = 0; i < 5; i++) m.update(DT, R.map, {});
  const played = !!m.play('pgStretchAll'); m.sit(R.seat); for (let i = 0; i < 360; i++) m.update(DT, R.map, {});
  check('a doing of the whole body the seat can\'t show is let go of when the sit is asked, and he walks and sits', played && !!m.seated && !m.seating && !m.doing, `seated ${!!m.seated}, still doing it ${!!m.doing}`);
}
{
  const rows = Array.from({ length: 30 }, (_, r) => r === 13 ? '.'.repeat(13) + '#' + '.'.repeat(26) : '.'.repeat(40));   // (a wall cell shutting the corner before the chair on its east side)
  let n = 0, inside = 0; for (const at of [[210, 196], [211, 200], [213, 200]]) { const R = room({}, rows), o = sitFrom(R, at, 480); if (o.m.seated && !o.m.seating) n++; inside += o.inside; }
  { const map = new E.TileMap({ rows: Array.from({ length: 30 }, (_, y) => '.'.repeat(11) + (y === 10 ? '#' : '.') + '.'.repeat(28)), legend: { '#': 1 }, types: { 1: { h: 40 } } }), sol = map.solid('chair', 200, 200, 0, { facing: PI / 2 }), seat = E.seat({ on: sol, at: [0, 0, 8.5], legs: 8.5, front: true }), m = new E.Mover({ x: 198, y: 172, r: 5, facing: PI / 2 }); m.update(DT, map, {});
    const on = m.sit(seat); for (let i = 0; i < 700 && !(m.seated && !m.seating); i++) m.update(DT, map, {});
    check('from behind it, a wall where he would go aside on the nearer side: round the other', on && !!m.seated && !m.seating, `${m.seated ? 'seated' : 'gave up'} at ${f1(m.x)}, ${f1(m.y)}`); }
  check('beside it, the corner before him shut: round its back to the other side, never through it', n === 3 && inside === 0, `${n} of 3, ${inside} steps inside`);
}

console.log('12. from as far off as the use button offers it');
{
  const game = { input: { clock: 0, hit: false, pressed() { return this.hit; }, label: () => 'E' } }, got = [];
  for (const [o, size] of [[{ front: true }], [{ front: true }, .5], [{ front: true }, 2], [{ tuck: true }], [{}]]) for (const [dx, dy] of [[0, 90], [90, 0], [0, -90], [-90, 0]]) {
    const map = new E.TileMap({ rows: Array(30).fill('.'.repeat(40)) }), sol = map.solid('chair', 240, 240, 0, { facing: PI / 2 }), seat = E.seat(Object.assign({ on: sol, at: [0, 0, 8.5], legs: 8.5 }, o)), m = new E.Mover(Object.assign({ x: 240 + dx, y: 240 + dy, r: 5 * (size || 1), facing: Math.atan2(-dy, -dx) }, size ? { size } : null)), use = new E.Use(game);
    let off = 0, took = null; const go = { move: [-dx / 90, -dy / 90], sprint: true };
    for (let i = 0; i < 400 && took === null; i++) { game.input.hit = false; use.update(DT, m, [seat]); if (use.thing) { game.input.hit = true; const hit = use.update(DT, m, [seat]); off = Math.hypot(m.x - seat.x, m.y - seat.y); took = !!hit && m.sit(hit); } m.update(DT, map, took === null ? go : {}); }
    for (let i = 0; i < 480 && took && !(m.seated && !m.seating); i++) m.update(DT, map, {});
    got.push([o.front || o.tuck ? 1 : 0, took, !!m.seated && !m.seating, off]);
  }
  const W = got.filter(g => g[0]), H = got.filter(g => !g[0]);
  check('pressed on the prompt\'s first step at a sprint, he goes to a seat he walks to and sits, from every side', W.length === 16 && W.every(g => g[1] && g[2]) && W.some(g => g[3] > 22), `${W.filter(g => g[1] && g[2]).length} of ${W.length}, from up to ${f1(Math.max(...W.map(g => g[3])))} off`);
  { const map = new E.TileMap({ rows: Array.from({ length: 30 }, (_, y) => (y === 14 ? '.' : '#').repeat(40)), legend: { '#': 1 }, types: { 1: { h: 60 } } }), sol = map.solid('chair', 240, 216, 60, { facing: 0 }), seat = E.seat({ on: sol, at: [0, 0, 8.5], legs: 8.5, front: true }), m = new E.Mover({ x: 240, y: 247, z: 60, r: 5, facing: 0 }); m.update(DT, map, {});
    const on = m.sit(seat); let low = 1e9; for (let i = 0; i < 480; i++) { m.update(DT, map, {}); low = Math.min(low, m.z); }
    check('a gap between them: he stops at its edge, and never goes over it', on && low > 59 && !m.seated && m.onGround, `lowest ${f1(low)}, at ${f1(m.x)}, ${f1(m.y)}`); }
  { const map = new E.TileMap({ rows: Array(30).fill('.'.repeat(40)) }), sol = map.solid('chair', 260, 240, 0, { facing: 0 }), seat = E.seat({ on: sol, at: [0, 0, 8.5], legs: 8.5, front: true }), m = new E.Mover({ x: 90, y: 236, r: 5, facing: 0, accel: 260 }); let on = false;
    for (let i = 0; i < 400 && !on; i++) { m.update(DT, map, { move: [1, 0], sprint: true }); if (m.x > 212) on = m.sit(seat); } for (let i = 0; i < 700 && !(m.seated && !m.seating); i++) m.update(DT, map, {});
    check('from behind it at a full sprint, he runs on, turns, and still goes round to it', on && !!m.seated && !m.seating, `${m.seated ? 'seated' : 'gave up'} at ${f1(m.x)}, ${f1(m.y)}`); }
  check('from as far off a seat he swings onto is out of his reach still', H.every(g => g[1] === false) && Math.min(...H.map(g => g[3])) > 21, `from ${f1(Math.min(...H.map(g => g[3])))}`);
}
if (warns.length) check('the engine said nothing in the console', false, warns.slice(0, 3).join(' | '));
console.log(problems.length ? `\n${problems.length} failed` : '\nall passed');
process.exit(problems.length ? 1 : 0);
