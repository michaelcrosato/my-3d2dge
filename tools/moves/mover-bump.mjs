// Bumping into people (engine/my-3d2dge.js: E.Mover's bump, section 19t): the ground views' body does not walk through
// the people in its way. It bumps a shoulder, slips past and walks on. Each case scripted with no browser, at the
// engine's own 120 steps a second.
//   1. asked for nothing, it is what it was: a body whose game never calls bump has no word of it, and a call for a
//      thing out of reach changes nothing, step for step
//   2. the bump: run into someone standing, bump() is true on the one step it first touches them and bumped is them
//      until its next step; it is out of them at once, they are not moved, and it is past them and at its speed again
//      a moment later than on open ground: half a step aside, the walk going on
//   3. which side: someone to its right is passed on the left and bumping is 1, to its left -1; met dead on it passes
//      on its own right, whichever way it heads; the rig's state says bump, 1 or -1, never 0, until bumpTime after the
//      last touch
//   4. at any pace: a walk, a run and a sprint all get by, and none is left standing
//   5. its numbers: the first touch keeps bumpKeep of its speed (.85; keep in the call; 1 keeps it all), the rest of
//      the way round takes none, and round them it is never under .6 of what it kept; bumpTime is how long the
//      shoulder stays turned in
//   6. what it does not bump: a thing over its head or under its feet, one it jumps over, what it holds and what
//      holds it, nothing while it is in an action or knocked, nothing that is not there, and nothing a hair out of reach
//   7. it gives way: someone who walks into it moves it along and is not slowed; two bodies that each bump the other
//      both step aside and pass
//   8. walls: with a wall on one side of them it goes round the other, the stick held as it was; with nearly room
//      enough it brushes by; with a wall on both sides it stands; it is never in a wall
//   9. the figure: E.ACTIONS.bump moves its arms, its shoulders and its head and leaves its legs alone, a mirror of
//      itself on the other side, and every joint stays a number
//  10. random input among people standing and walking, with walls: every number a number, never in a wall, never
//      left inside anyone (down from a jump onto them it is out a step at a time), the same run twice
// Usage: node tools/moves/mover-bump.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load('full', { modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), EAST = [1, 0], WEST = [-1, 0], NORTH = [0, -1], SOUTH = [0, 1];
/** open ground 40 cells by 24 (640 by 384); wall: a wall 90 high along row 10 (y 160 to 176) */
const ground = (wall) => new E.TileMap({ rows: Array.from({ length: 24 }, (_, r) => wall && r === 10 ? '#'.repeat(40) : '.'.repeat(40)), legend: { '#': 1 }, types: { 1: { h: 90 } } });
const someone = (x = 200, y = 200, o) => Object.assign({ x, y, r: 5 }, o);
/** a body sent one way past someone: what the pass was. o: the body's options; ctl: its intent; call: bump's own o */
function pass({ at = [150, 200], dir = EAST, o = {}, T = someone(), ctl = {}, steps = 260, map = ground(), call, face } = {}) {
  const m = new E.Mover(Object.assign({ x: at[0], y: at[1], r: 5 }, o)); if (face !== undefined) m.facing = face;
  const R = { m, T, first: -1, trues: 0, minD: 1e9, least: 1e9, before: 0, after: 0, lastTouch: -1, end: -1, side: 0, word: [], cost: 0, slowest: 1e9, bumpedAt: [], log: [] }, t0 = [T.x, T.y];
  for (let i = 0; i < steps; i++) {
    m.update(DT, map, Object.assign({ move: dir }, ctl));
    const d0 = Math.hypot(m.x - T.x, m.y - T.y), s0 = Math.hypot(m.vx, m.vy), b = m.bump(T, call), d1 = Math.hypot(m.x - T.x, m.y - T.y), s1 = Math.hypot(m.vx, m.vy);
    if (b) { R.trues++; if (R.first < 0) { R.first = i; R.before = s0; R.after = s1; } }
    if (d0 < m.r + T.r) { if (R.first >= 0 && !b) { R.cost = Math.max(R.cost, s0 - s1); if (s1 !== s0) R.slowest = Math.min(R.slowest, s1); } R.lastTouch = i; }
    if (m.bumped) R.bumpedAt.push(i);
    if (R.first >= 0) R.minD = Math.min(R.minD, d1);
    if (R.first >= 0 && i < R.first + 90) R.least = Math.min(R.least, s1);
    if (m.bumping) { R.side = m.bumping; R.end = i; }
    const rs = m.rigState(); if ('bump' in rs) R.word.push(rs.bump); if (!!m.bumping !== ('bump' in rs) || (m.bumping && rs.bump !== m.bumping)) R.wordOff = i;
    R.log.push({ i, x: m.x, y: m.y, sp: s1 });
  }
  R.moved = Math.hypot(T.x - t0[0], T.y - t0[1]);
  R.to = (along, v) => { const k = R.log.find(q => along(q) >= v); return k ? k.i : -1; };
  return R;
}

console.log('1. asked for nothing, it is what it was');
{
  const map = ground(true), a = new E.Mover({ x: 100, y: 240, r: 5 }), b = new E.Mover({ x: 100, y: 240, r: 5 }), far = someone(100, 40); let s = 11, same = true, any = false; const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; let c = {};
  for (let i = 0; i < 6000; i++) {
    if (i % 30 === 0) { const g = rnd() * 6.283; c = { move: rnd() < .15 ? [0, 0] : [Math.cos(g), Math.sin(g)], sprint: rnd() < .3, jumpPressed: rnd() < .2, jump: rnd() < .5 }; } else c.jumpPressed = false;
    a.update(DT, map, c); b.update(DT, map, c); if (b.bump(far)) any = true;
    if (a.x !== b.x || a.y !== b.y || a.z !== b.z || a.vx !== b.vx || a.vy !== b.vy || a.vz !== b.vz || a.facing !== b.facing) same = false;
  }
  const rs = a.rigState();
  check('a body whose game never calls bump: bumping and bumped are not set, and its rig state has no word of it', !a.bumping && !a.bumped && !('bump' in rs), `bumping ${a.bumping}, bumped ${a.bumped}`);
  check('a call for someone out of reach changes nothing: 6000 steps of random input, step for step the same body', same && !any && !b.bumping && !b.bumped);
}

console.log('2. the bump');
{
  const free = pass({ T: someone(200, 40) }), R = pass({ at: [150, 197] }), tf = free.to(q => q.x, 260), tr = R.to(q => q.x, 260), E2 = R.log[R.log.length - 1];
  check('run into someone standing: bump() is true on one step, the step it first touches them', R.trues === 1 && R.first > 0, `${R.trues} time(s), at step ${R.first}`);
  check('bumped is them from that step until its next', R.bumpedAt.length === 1 && R.bumpedAt[0] === R.first, `said on steps ${R.bumpedAt.join(', ')}`);
  check('it is out of them at once: after a call it is never nearer than the two of them are wide', R.minD >= 10 - 1e-9, `nearest ${R.minD.toFixed(4)}`);
  check('they are not moved', R.moved === 0);
  check('it is past them a moment later than on open ground', tr > 0 && tr - tf >= 0 && tr - tf <= 20, `to x 260 in ${tr} steps, ${tf} on open ground`);
  check('its walk goes on: it never falls under half its speed', R.least >= 42.5 && R.before > 84, `${f1(R.before)} before, least ${f1(R.least)}`);
  check('half a step aside: it passes a shoulder off them and no wider', Math.min(...R.log.map(q => q.y)) >= 189.5 && Math.min(...R.log.map(q => q.y)) <= 190.5, `its y from 197 to ${f1(Math.min(...R.log.map(q => q.y)))}`);
  check('and it is at its run again, heading the way it was', E2.sp > 84.9 && Math.abs(R.m.vy) < .5 && R.m.vx > 84, `${f1(R.m.vx)}, ${f1(R.m.vy)}`);
}

console.log('3. which side');
{
  const r = pass({ at: [150, 197] }), l = pass({ at: [150, 203] }), d = pass(), at200 = R => R.log.find(q => q.x >= 200);
  check('someone to its right: bumping is 1 and it passes on the left', r.side === 1 && at200(r).y < 191, `bumping ${r.side}, y ${f1(at200(r).y)} as it passes`);
  check('someone to its left: bumping is -1 and it passes on the right', l.side === -1 && at200(l).y > 209, `bumping ${l.side}, y ${f1(at200(l).y)}`);
  check('met dead on it passes on its own right, and they are on its left', d.side === -1 && at200(d).y > 209 && d.trues === 1, `bumping ${d.side}, y ${f1(at200(d).y)}`);
  const w = pass({ at: [250, 200], dir: WEST, face: Math.PI }), n = pass({ at: [200, 250], dir: NORTH, face: -Math.PI / 2 }), s = pass({ at: [200, 150], dir: SOUTH, face: Math.PI / 2 });
  const wy = w.log.find(q => q.x <= 200), nx = n.log.find(q => q.y <= 200), sx = s.log.find(q => q.y >= 200);
  check('heading west, north or south it is the same: dead on, round by its own right', w.side === -1 && wy && wy.y < 191 && n.side === -1 && nx && nx.x > 209 && s.side === -1 && sx && sx.x < 191, `west y ${wy && f1(wy.y)}, north x ${nx && f1(nx.x)}, south x ${sx && f1(sx.x)}`);
  check('the rig\'s state says bump, 1 or -1 and never 0, on the steps bumping is set and on no other', [r, l, d, w].every(R => R.wordOff === undefined && R.word.length > 20 && R.word.every(v => v === R.side)), `${r.word.length}, ${l.word.length}, ${d.word.length}, ${w.word.length} steps`);
  check('until bumpTime (.2 s) after the last touch', [r, l, d].every(R => R.end - R.lastTouch >= 23 && R.end - R.lastTouch <= 25) && !d.m.bumping, `${r.end - r.lastTouch}, ${l.end - l.lastTouch}, ${d.end - d.lastTouch} steps after`);
}

console.log('4. at any pace');
{
  const out = [];
  for (const [name, o, ctl, top] of [['a walk', { run: 50 }, {}, 50], ['a run', {}, {}, 85], ['a sprint', {}, { sprint: true }, 125]]) for (const off of [0, 2, -6]) {
    const free = pass({ o, ctl, T: someone(200, 40), steps: 420 }), R = pass({ at: [150, 200 + off], o, ctl, steps: 420 }), late = R.to(q => q.x, 260) - free.to(q => q.x, 260);
    out.push({ name, off, ok: R.trues === 1 && free.to(q => q.x, 260) > 0 && R.to(q => q.x, 260) > 0 && late <= 36 && R.least >= top * .5 && R.minD >= 10 - 1e-9, late, least: R.least });
  }
  for (const name of ['a walk', 'a run', 'a sprint']) { const g = out.filter(q => q.name === name); check(`${name} gets by, dead on and to either side, and is never left standing`, g.every(q => q.ok), g.map(q => `off ${q.off}: ${q.late} steps late, least speed ${f1(q.least)}`).join('; ')); }
}

console.log('5. its numbers');
{
  const d = pass(), k1 = pass({ call: { keep: 1 } }), k5 = pass({ call: { keep: .5 } }), b5 = pass({ o: { bumpKeep: .5 } }), t1 = pass({ o: { bumpTime: 1 }, steps: 400 });
  check('the first touch keeps bumpKeep of its speed: .85', Math.abs(d.after / d.before - .85) < 1e-9, `${f2(d.before)} to ${f2(d.after)}`);
  check('keep in the call: 1 keeps it all, .5 a half; bumpKeep on the body is the same', Math.abs(k1.after - k1.before) < 1e-9 && Math.abs(k5.after / k5.before - .5) < 1e-9 && Math.abs(b5.after / b5.before - .5) < 1e-9, `${f2(k1.after)}, ${f2(k5.after)}, ${f2(b5.after)} of ${f2(d.before)}`);
  check('the rest of the way round takes none of it: a later touch turns its speed', [d, k1, k5].every(R => R.cost < 1e-9), `${d.cost.toExponential(1)}`);
  { const w = pass({ o: { run: 50 }, steps: 420 }); check('and round them it is never under .6 of what it kept, the stick pulling it into them all the while', w.slowest < 1e9 && Math.abs(w.slowest - w.after * .6) < 1e-6 && w.least >= w.after * .6 - 1e-6, `a walk kept ${f1(w.after)} of ${f1(w.before)}, and was held at ${f1(w.slowest)}`); }
  check('bumpTime: 1 keeps the shoulder in a second after the last touch', t1.end - t1.lastTouch >= 119 && t1.end - t1.lastTouch <= 121, `${t1.end - t1.lastTouch} steps`);
}

console.log('6. what it does not bump');
{
  const free = pass({ T: someone(200, 40) }), fx = free.m.x, none = R => R.trues === 0 && !R.side && R.m.x === fx && R.m.y === 200;
  const over = pass({ T: someone(200, 200, { z: 32, h: 20 }) }), under = pass({ T: someone(200, 200, { z: -40, h: 28 }) }), low = pass({ T: someone(200, 200, { z: 31.9, h: 20 }) });
  check('a thing over its head or under its feet: it walks on as if nothing were there', none(over) && none(under), `over: ${over.trues}, under: ${under.trues}`);
  check('one a hair lower than its head is bumped', low.trues === 1);
  { const map = ground(), m = new E.Mover({ x: 170, y: 200, r: 5 }), T = someone(200, 200, { h: 10 }); let n = 0, air = 0; for (let i = 0; i < 150; i++) { m.update(DT, map, { move: EAST, jump: i > 5 && i < 40, jumpPressed: i === 6 }); if (m.bump(T)) n++; if (!m.onGround && Math.abs(m.x - 200) < 10) air++; } check('a low thing it jumps over is not bumped', n === 0 && air > 5 && m.x > 215, `${air} steps in the air over it, at x ${f1(m.x)}`); }
  { const T = someone(), R = (() => { const map = ground(), m = new E.Mover({ x: 150, y: 200, r: 5 }); m.holding = T; let n = 0; for (let i = 0; i < 200; i++) { m.update(DT, map, { move: EAST }); T.x = m.x + 4; T.y = m.y; if (m.bump(T)) n++; } return [n, m]; })(); check('what it holds is not bumped', R[0] === 0 && !R[1].bumping); }
  { const map = ground(), m = new E.Mover({ x: 150, y: 200, r: 5 }), T = someone(190, 200); T.heldBy = m; let n = 0; for (let i = 0; i < 100; i++) { m.update(DT, map, { move: EAST }); if (m.bump(T)) n++; } check('nor a thing that says it holds it', n === 0 && m.x > 200); }
  { const map = ground(), m = new E.Mover({ x: 150, y: 200, r: 5 }), tw = new E.Mover({ x: 150, y: 200, r: 5 }), T = someone(196, 200); let n = 0, acted = 0, same = true; for (let i = 0; i < 70; i++) { const c = { move: EAST }; m.update(DT, map, c); tw.update(DT, map, c); if (i === 20) { m.play('roll'); tw.play('roll'); } if (m.action) { acted++; if (m.bump(T)) n++; if (m.x !== tw.x || m.y !== tw.y || m.vx !== tw.vx) same = false; } } check('in an action it bumps nothing: a roll goes through as it would with no call', acted > 20 && n === 0 && same, `${acted} steps of the roll`); }
  { const map = ground(), m = new E.Mover({ x: 185, y: 200, r: 5 }), tw = new E.Mover({ x: 185, y: 200, r: 5 }), T = someone(197, 200); let n = 0, st = 0, same = true; m.knock({ x: 100, y: 200 }); tw.knock({ x: 100, y: 200 }); for (let i = 0; i < 30; i++) { m.update(DT, map, {}); tw.update(DT, map, {}); if (m.stun > 0 || m.downed || !m.onGround) { st++; if (m.bump(T)) n++; if (m.x !== tw.x || m.y !== tw.y) same = false; } } check('knocked it bumps nothing', st > 5 && n === 0 && same, `${st} steps`); }
  { const m = new E.Mover({ x: 150, y: 200, r: 5 }); m.update(DT, ground(), {}); check('nothing, and itself, are no one', m.bump(null) === false && m.bump(undefined) === false && m.bump(m) === false && !m.bumping); }
  { const map = ground(), m = new E.Mover({ x: 150, y: 200, r: 5 }), T = someone(150, 210.01); m.update(DT, map, {}); const a = m.bump(T); T.y = 209.99; const b = m.bump(T); check('a hair out of reach it is not bumped, a hair in it is', a === false && b === true && Math.abs(Math.hypot(m.x - T.x, m.y - T.y) - 10) < 1e-9, `${a}, ${b}`); }
}

console.log('7. it gives way');
{
  { const map = ground(), m = new E.Mover({ x: 150, y: 200, r: 5 }), T = someone(130, 200); let n = 0, minD = 1e9; for (let i = 0; i < 360; i++) { T.x += 30 * DT; m.update(DT, map, {}); if (m.bump(T)) n++; if (i > 90) minD = Math.min(minD, Math.hypot(m.x - T.x, m.y - T.y)); }
    check('someone who walks into it from behind moves it along before them, and is not slowed', n === 1 && Math.abs(T.x - 220) < 1e-6 && minD >= 10 - 1e-6 && m.x >= T.x + 10 - 1e-6, `they are at ${f1(T.x)}, it at ${f1(m.x)}, ${n} bump`); }
  { const map = ground(), a = new E.Mover({ x: 150, y: 200, r: 5 }), b = new E.Mover({ x: 250, y: 200, r: 5 }); b.facing = Math.PI; let na = 0, nb = 0, minD = 1e9, ta = -1, tb = -1;
    for (let i = 0; i < 320; i++) { a.update(DT, map, { move: EAST }); b.update(DT, map, { move: WEST }); if (a.bump(b)) na++; if (b.bump(a)) nb++; minD = Math.min(minD, Math.hypot(a.x - b.x, a.y - b.y)); if (ta < 0 && a.x >= 260) ta = i; if (tb < 0 && b.x <= 140) tb = i; }
    check('two bodies that each bump the other both step aside, each to its own right, and pass', na >= 1 && nb >= 1 && ta > 0 && tb > 0 && ta < 220 && tb < 220 && minD > 8 && a.y > 200 && b.y < 200, `past in ${ta} and ${tb} steps, nearest ${f2(minD)}, y ${f1(a.y)} and ${f1(b.y)}`); }
}

console.log('8. walls');
{
  // the wall's south face is y 176: it walks east along it, its side to the wall, and someone stands gap off the wall
  const along = (gap, rows) => { const map = rows ? new E.TileMap({ rows, legend: { '#': 1 }, types: { 1: { h: 90 } } }) : ground(true), m = new E.Mover({ x: 150, y: rows ? 184 : 181.2, r: 5 }), T = someone(200, rows ? 184 : 181 + gap), R = { m, T, inWall: 0, deep: 0, n: 0, to: -1, y: 0 };
    for (let i = 0; i < 300; i++) { m.update(DT, map, { move: EAST }); if (m.bump(T)) R.n++; if (map.collide({ x: m.x, y: m.y, r: m.r - .01, z: m.z })) R.inWall++; R.deep = Math.max(R.deep, 10 - Math.hypot(m.x - T.x, m.y - T.y)); if (R.to < 0 && m.x >= 260) R.to = i; if (Math.abs(m.x - 200) < .6) R.y = m.y; } return R; };
  const open = pass({ at: [150, 181.2], T: someone(200, 40), map: ground(true) }).to(q => q.x, 260), g = [0, 2, 4, 6, 8].map(k => along(k)), nine = along(9);
  check('a wall on one side of them: it goes round the other, the stick held straight on, and is never in the wall or in them', g.every(R => R.n === 1 && R.inWall === 0 && R.deep < .2 && R.to > 0 && R.to <= open + 70 && R.y > R.T.y + 9.7), g.map((R, i) => `${i * 2} off the wall: past in ${R.to} steps`).join('; ') + `; ${open} on open ground`);
  check('with nearly room enough between them and the wall it brushes by, a hair into them and not into the wall', nine.n === 1 && nine.inWall === 0 && nine.deep > .5 && nine.deep <= 1.2 && nine.to > 0 && nine.to <= open + 12 && nine.y < 182, `${f2(nine.deep)} into them, past in ${nine.to} steps`);
  // a passage one cell wide (y 176 to 192) and someone in the middle of it: no way round
  const hall = along(0, Array.from({ length: 24 }, (_, r) => r === 10 || r === 12 ? '#'.repeat(40) : '.'.repeat(40)));
  check('a wall on both sides of them: it stands before them, in no wall and not in them', hall.n === 1 && hall.inWall === 0 && hall.deep < .2 && hall.to < 0 && hall.m.x < 190.2 && Math.hypot(hall.m.vx, hall.m.vy) < 8, `at x ${f1(hall.m.x)}, speed ${f1(Math.hypot(hall.m.vx, hall.m.vy))}`);
}

console.log('9. the figure');
{
  const fig = side => { const rig = new E.Humanoid({ seed: 7 }), st = Object.assign({ x: 0, y: 0, z: 0, facing: 0, speed: 0, ground: true }, side ? { bump: side } : {}); for (let i = 0; i < 60; i++) rig.update(DT, st); return rig; };
  const a = fig(0), r = fig(1), l = fig(-1), dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]), num = rig => Object.values(rig.J).every(p => !p || !p.every || p.every(Number.isFinite));
  check('E.ACTIONS.bump is there, an action of the upper body that stays while the word is said', !!E.ACTIONS.bump && E.ACTIONS.bump.mask === 'upper' && E.ACTIONS.bump.stay === true && typeof E.ACTIONS.bump.word === 'function');
  check('it brings both hands up before the chest', dist(a.J.handR, r.J.handR) > 3 && dist(a.J.handL, r.J.handL) > 3 && r.J.handR[2] > a.J.handR[2] + 3 && r.J.handL[2] > a.J.handL[2] + 3 && r.J.handR[0] > a.J.handR[0] + 1 && r.J.handL[0] > a.J.handL[0] + 1, `its right hand from ${a.J.handR.map(f1)} to ${r.J.handR.map(f1)}, its left from ${a.J.handL.map(f1)} to ${r.J.handL.map(f1)}`);
  check('its head is ducked a little and inclined to them, its chest leant away', r.J.head[1] > a.J.head[1] + .3 && r.J.head[2] < a.J.head[2] - .3 && r.J.shC[1] < a.J.shC[1] - .5, `head ${a.J.head.map(f1)} to ${r.J.head.map(f1)}`);
  check('the near shoulder is turned in and forward, the far one back', r.J.shR[0] > a.J.shR[0] + 1 && r.J.shL[0] < a.J.shL[0] - 1, `right shoulder forward by ${f1(r.J.shR[0] - a.J.shR[0])}, left back by ${f1(a.J.shL[0] - r.J.shL[0])}`);
  check('its legs are its own', ['hipL', 'hipR', 'kneeL', 'kneeR', 'footL', 'footR'].every(j => dist(a.J[j], r.J[j]) < 1e-9));
  { const c = a.J.shC[1];   // (the figure's own middle line as it stands)
    check('to its left it is the mirror of it', ['hand', 'elbow', 'sh'].every(j => Math.abs(r.J[j + 'R'][0] - l.J[j + 'L'][0]) < .05 && Math.abs((r.J[j + 'R'][1] - c) + (l.J[j + 'L'][1] - c)) < .05 && Math.abs(r.J[j + 'R'][2] - l.J[j + 'L'][2]) < .05 && Math.abs(r.J[j + 'L'][0] - l.J[j + 'R'][0]) < .05) && Math.abs((r.J.head[1] - c) + (l.J.head[1] - c)) < .05, `right hand ${r.J.handR.map(f1)}, its mirror ${l.J.handL.map(f1)}`); }
  check('every joint is a number', num(a) && num(r) && num(l));
}

console.log('10. random input among people, with walls');
{
  const run = seed => {
    // walls along rows 4 and 19, and a block in the middle; six people standing, two walking back and forth
    const rows = Array.from({ length: 24 }, (_, r) => r === 4 || r === 19 ? '#'.repeat(40) : r >= 10 && r <= 12 ? '.'.repeat(18) + '###' + '.'.repeat(19) : '.'.repeat(40)), map = new E.TileMap({ rows, legend: { '#': 1 }, types: { 1: { h: 90 } } });
    const P = [[120, 120], [200, 150], [420, 130], [150, 250], [380, 260], [500, 200]].map(p => someone(p[0], p[1])), W = [{ x: 100, y: 200, r: 5, v: 40, a: 100, b: 260 }, { x: 560, y: 150, r: 5, v: -55, a: 330, b: 600 }];
    const m = new E.Mover({ x: 60, y: 200, r: 5 }), rig = new E.Humanoid({ seed: 7 }), out = []; let s = seed, c = {}, bad = 0, inside = 0, deep = 0, bumps = 0, wordy = 0, on = 0;
    const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
    for (let i = 0; i < 24000; i++) {
      if (i % 90 === 0) { const g = rnd() * 6.283, to = P.concat(W)[Math.floor(rnd() * 8)], aim = rnd() < .65 ? Math.atan2(to.y - m.y, to.x - m.x) : g; c = { move: rnd() < .1 ? [0, 0] : [Math.cos(aim), Math.sin(aim)], sprint: rnd() < .3, jumpPressed: rnd() < .12, jump: rnd() < .5, crouch: rnd() < .08 }; } else c.jumpPressed = false;
      for (const w of W) { w.x += w.v * DT; if (w.x < w.a || w.x > w.b) w.v = -w.v; }
      m.update(DT, map, c); for (const p of P) if (m.bump(p)) bumps++; for (const w of W) if (m.bump(w)) bumps++;
      const rs = m.rigState(); rig.update(DT, rs); if (rs.bump) wordy++;
      if (![m.x, m.y, m.z, m.vx, m.vy, m.vz, m.facing].every(Number.isFinite) || !Object.values(rs).every(q => typeof q !== 'number' || Number.isFinite(q)) || !Object.values(rig.J).every(p => !p || !p.every || p.every(Number.isFinite))) bad++;
      if (map.collide({ x: m.x, y: m.y, r: m.r - .05, z: m.z })) inside++;
      on = m.onGround && !m.action && !(m.stun > 0) && !m.downed ? on + 1 : 0;   // (it comes down from a jump where it will: then it is out of them a step at a time, 1.5 a step)
      if (on > 8) for (const p of P) if (Math.hypot(m.x - p.x, m.y - p.y) < 10 - 1.6) deep++;
      if (i % 400 === 0) out.push(m.x.toFixed(6), m.y.toFixed(6), m.z.toFixed(6), m.bumping || 0);
    }
    return { bad, inside, deep, bumps, wordy, sig: out.join(',') };
  };
  const a = run(5), b = run(5), c = run(77);
  check('every number stays a number, the figure\'s joints too', a.bad === 0 && c.bad === 0, `${a.bad}, ${c.bad}`);
  check('it is never in a wall', a.inside === 0 && c.inside === 0, `${a.inside}, ${c.inside} steps`);
  check('it is never left inside anyone standing: down from a jump onto them it is out within eight steps', a.deep === 0 && c.deep === 0, `${a.deep}, ${c.deep} steps`);
  check('it bumped into them, and its rig said so', a.bumps >= 20 && c.bumps >= 20 && a.wordy > 500 && c.wordy > 500, `${a.bumps} and ${c.bumps} bumps, ${a.wordy} and ${c.wordy} steps of the word`);
  check('the same run twice is the same run', a.sig === b.sig && a.sig !== c.sig);
}

check('no warning from the engine', warns.length === 0, warns.slice(0, 3).join(' | '));
if (problems.length) { console.log(`\nmover-bump: ${problems.length} problem(s)`); for (const p of problems) console.log('  - ' + p); process.exit(1); }
console.log('\nmover-bump: all passed');
