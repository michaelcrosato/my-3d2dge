// Setting down (engine/my-3d2dge.js: E.Mover's setDown, section 19y, with its hands of section 17f): the ground
// views' body sets what it carries on a table or a shelf ahead, at its height, and lowers its load to the floor.
// Each case scripted with no browser, at the engine's own 120 steps a second.
//   1. off by default: at a table a body without setDown turns and sets its thing on the floor behind it, in a
//      quarter of a second, as it did
//   2. a table ahead: the thing ends on its top, its middle on the table, the body facing as it did and standing
//      still; lifting is true while the load goes, and the rig's state says hold all the way down
//   3. how high: up to setDownTop over its feet and no higher; a heavy thing in both arms no higher than 8 over its
//      belly; a low kerb ahead is a top too
//   4. the spot: a little off the table the thing goes further in, so it is on the top; too far off, the
//      floor ahead; a wall ahead, the floor behind; no room at all, it keeps the thing. Asked for a prompt as if it had
//      walked on (setDownSpot(8)), from all round a table with something on it: wherever a spot is named, walking on
//      finds it. Its foot may hang over a step the body walks down (stepDown), and over no drop
//   5. lowered: the load's time is by how far it goes, between .2 and .6 s: longest from over its head to the floor;
//      setDownTime is the body's
//   6. a solid for a table (section 21g): its top takes the thing, and the thing rests there
//   7. crouch with its hands full sets a thing on the table as putDown() does; grab: { down: false } leaves crouch out
//   8. there and back: a thing set on a table is taken from it again, carried and set on the floor
//   9. the figure: lowering to the floor its hips go down and its hands low; at a table it stays up; every joint a
//      number, with each way of carrying
//  10. random input among tables, shelves and walls, taking, setting down and throwing at random: every number a
//      number, a thing never set higher than its reach or inside a wall, the same run twice
//  11. its whole foot on the top: from every distance and angle the body may stand at, before a wall type's cell, a
//      long table and one turned, the thing stands with none of it over an edge; on a top just wide enough, or narrower than itself, with
//      its middle on the top's, whatever way he faces it; a far spot he steps nearer to, his hands on
//      the thing, and a spot to his side he turns to
//  12. beside what is there: with setDown: { things } one thing after another finds room on a table till it is full,
//      none of them in another, and then the floor, beside what stands there, or stays in its hands; a solid that stands on the
//      table or the floor is in the way as well; a thing carried, in the air or on another level is in nobody's way. A top
//      just wide enough for the thing, or narrower than it, with one there already is as full as any. Asked with every
//      frame (setDownSpot, for a prompt), a full top costs the map a few dozen questions, not thousands
//  13. on a roof: what he sets down at his own level hangs over no edge of it either: beside, behind, or he keeps it. A slope
//      is no edge: on a hill he sets it down, whichever way he faces
//  14. what moves, and what is far: on a raft under way, a turntable and a lift the thing goes where it would at rest, on a
//      table there or on the floor, and he keeps his place; onto a cart that leaves him he comes no faster than he
//      runs; onto a top across a gap he sets it from the edge he stands at, and stays there
// Usage: node tools/moves/mover-setdown.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load({ modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), near = (a, b, e = 1e-9) => Math.abs(a - b) <= e;
E.SHAPES.sdTable = { parts: [['box', 'oak', [0, 0, 0], [20, 20, 14]]] };
/** open ground 40 cells by 24; with h, one cell of that height at column 13 of row 12 (x 208 to 224, y 192 to 208): a
 *  table, a shelf, a wall */
const ground = h => new E.TileMap({ rows: Array.from({ length: 24 }, (_, r) => r === 12 ? '.'.repeat(13) + (h ? 't' : '.') + '.'.repeat(26) : '.'.repeat(40)), legend: { t: 1 }, types: { 1: { h: h || 1 } } });
const LIGHT = { carry: 'hand' }, HEAVY = { carry: 'arms' };
/** a body that has taken a thing and stands dist from the table's face (x 208), facing it; then, on step 0, puts it down */
function at({ h = 16, dist = 0, thing = {}, opts = {}, steps = 120, how = 'call', map } = {}) {
  map = map || ground(h); const m = new E.Mover(Object.assign({ x: 203 - dist, y: 200, r: 5, grab: true, setDown: true }, opts)), T = new E.Body(Object.assign({ x: m.x + 9, y: 200, r: 4, h: 8 }, thing));
  const R = { m, T, map, log: [] }; for (let i = 0; i < 5; i++) m.update(DT, map, {});
  R.took = m.take(T); for (let i = 0; i < 60; i++) m.update(DT, map, {});
  m.x = 203 - dist; m.facing = 0; m.update(DT, map, {}); R.x0 = m.x; R.f0 = m.facing; R.z0 = T.z;
  if (how === 'call') R.put = m.putDown();
  for (let i = 0; i < steps; i++) { m.update(DT, map, how === 'crouch' ? { crouch: i < 3 } : {}); if (!T.heldBy) T.update(DT, map); R.log.push({ i, lift: m.lifting, hold: m.holding, x: m.x, y: m.y, f: m.facing, tx: T.x, ty: T.y, tz: T.z, rs: m.rigState() }); }
  R.n = R.log.findIndex(l => !l.hold); return R;
}

console.log('1. off by default');
{
  const R = at({ opts: { setDown: false } });
  check('at a table a body without setDown sets its thing on the floor behind it', R.put === R.T && R.T.z === 0 && R.T.x < R.m.x - 8 && !R.T.heldBy && near(Math.abs(R.m.facing), Math.PI, 1e-6), `the thing at ${f1(R.T.x)}, ${f1(R.T.z)}; the body at ${f1(R.m.x)}`);
  check('in a quarter of a second', R.n >= 28 && R.n <= 30, `${R.n} steps`);
  const F = at({ h: 0, opts: { setDown: false } });
  check('and on open floor ahead of it, as ever', F.T.z === 0 && F.T.x > F.m.x + 8 && F.n >= 28 && F.n <= 30 && F.m.facing === 0);
}

console.log('2. a table ahead');
{
  const R = at({}), { m, T } = R;
  check('putDown answers the thing, and it ends on the table\'s top', R.put === T && T.z === 16 && !T.heldBy && T.onGround === true, `at ${f1(T.x)}, ${f1(T.y)}, ${f1(T.z)}`);
  check('its middle on the table, and all of it clear of the body', T.x >= 208 && T.x <= 224 && near(T.y, 200, 1e-6) && T.x - m.x >= m.r + T.r);
  check('the body faces as it did and has not moved', m.facing === R.f0 && R.log.every(l => l.x === R.x0 && l.y === 200));
  check('lifting is true while the load goes, and no longer', R.n > 20 && R.log.slice(0, R.n).every(l => l.lift) && R.log.slice(R.n).every(l => !l.lift), `${R.n} steps`);
  const zs = R.log.slice(0, R.n).map(l => l.rs.hold && l.rs.hold[1]);
  check('the rig\'s state says hold with where the thing is, from over its head down to the table', zs.every(z => typeof z === 'number') && zs[0] > 30 && Math.abs(zs[zs.length - 1] - 16) < 1.5 && zs.every((z, i) => i < 3 || z <= zs[i - 1] + 1e-9), `from ${f1(zs[0])} to ${f1(zs[zs.length - 1])}`);
  check('and none of it once the thing stands there', R.log.slice(R.n + 1).every(l => !('hold' in l.rs)));
  for (let i = 0; i < 240; i++) T.update(DT, R.map);
  check('the thing rests on the table', T.z === 16 && T.x >= 208 && near(T.y, 200, 1e-6));
}

console.log('3. how high');
{
  const on = (h, o) => { const R = at(Object.assign({ h }, o)); return { R, up: R.T.z === h && !R.T.heldBy && R.T.x >= 208, floor: R.T.z === 0 && !R.T.heldBy }; };
  check('a top 26 over its feet takes the thing; one at 27 does not, and it goes on the floor behind', on(26).up && on(27).floor && on(27).R.T.x < on(27).R.m.x);
  check('setDownTop is the body\'s: 30 reaches a shelf at 28, 12 no table at 16', on(28, { opts: { setDownTop: 30 } }).up && on(16, { opts: { setDownTop: 12 } }).floor);
  check('a thing in one hand goes up the same', on(24, { thing: LIGHT }).up && on(27, { thing: LIGHT }).floor);
  check('a heavy thing in both arms goes on a table at 16 and at 20, not on one at 22', on(16, { thing: HEAVY }).up && on(20, { thing: HEAVY }).up && on(22, { thing: HEAVY }).floor);
  check('a low kerb ahead is a top too: 4 high, where without the switch it went behind', on(4).up && at({ h: 4, opts: { setDown: false } }).T.x < 203);
  const lvl = at({ h: 2 });
  check('a rise of a step or less is floor, as ever', lvl.T.z === 2 && lvl.T.x > 208 && !lvl.T.heldBy);
}

console.log('4. the spot');
{
  const a = at({ dist: 7 }), b = at({ dist: 12 }), c = at({ h: 90 });
  check('7 off the table, the thing goes further in: its middle is on the top', a.T.z === 16 && a.T.x >= 208 && a.T.x - a.m.x > a.m.r + a.T.r + 1.5 + 1, `the body at ${f1(a.m.x)}, the thing at ${f1(a.T.x)}`);
  check('12 off it, the floor ahead takes it', b.T.z === 0 && b.T.x > b.m.x && b.T.x + b.T.r <= 208 + 1e-6, `the thing at ${f1(b.T.x)}`);
  check('a wall ahead: the floor behind', c.T.z === 0 && c.T.x < c.m.x && !c.T.heldBy);
  const tight = (() => { const map = new E.TileMap({ rows: Array.from({ length: 24 }, (_, r) => r === 12 ? '.'.repeat(11) + '#.#' + '.'.repeat(26) : r === 11 || r === 13 ? '.'.repeat(11) + '###' + '.'.repeat(26) : '.'.repeat(40)), legend: { '#': 1 }, types: { 1: { h: 90 } } }), m = new E.Mover({ x: 200, y: 200, r: 5, grab: true, setDown: true }), T = new E.Body({ x: 200, y: 200, r: 4, h: 8 });
    T.heldBy = m; m.holding = T; m.lifting = false; for (let i = 0; i < 5; i++) m.update(DT, map, {}); return { r: m.putDown(), m, T }; })();
  check('walled in, there is no room: putDown answers null and it keeps the thing', tight.r === null && tight.m.holding === tight.T);
  check('(and none in the air, as ever)', (() => { const R = at({ steps: 0, how: 'none' }); R.m.onGround = false; return R.m.putDown() === null; })());
  // what it is told of a spot a few steps on is so: straight on at a walk, for as long as those steps take, it has one before it. A long table (a solid) with a jug on it, and three cells of wall type with one
  E.SHAPES.sdBoard = { parts: [['box', 'oak', [0, 0, 0], [40, 14, 16]]] }; let told = 0, not = 0;
  for (const solid of [true, false]) for (const r of [3, 5]) for (const x of [-20, -12, -4, 4, 12, 20]) for (const gap of [.05, 2, 5, 8, 11, 14]) for (const f of [-1.3, -.9, -.45, 0, .45, .9, 1.3]) {
    const map = solid ? new E.TileMap({ w: 30, h: 30 }) : new E.TileMap({ rows: Array.from({ length: 30 }, (_, i) => (i === 12 ? '.'.repeat(11) + 'ttt' + '.'.repeat(16) : '.'.repeat(30))), legend: { t: 1 }, types: { 1: { h: 16 } } }); if (solid) map.solid('sdBoard', 200, 200, 0, {});
    const y = solid ? 207 : 208, m = new E.Mover({ x: 200 + x, y: y + 5 + gap, r: 5, facing: -Math.PI / 2 + f, grab: true, setDown: { things: [{ x: 200, y: 200, z: 16, r: 5, h: 8 }] } }), T = new E.Body({ x: 0, y: 0, r, h: 8 }); m.update(DT, map, {}); T.heldBy = m; m.holding = T; m.lifting = false; m.update(DT, map, {});
    if (m.setDownSpot() || !(m.setDownSpot(4) || m.setDownSpot(8))) continue; told++; let got = false; for (let i = 0; i < 24 && !got; i++) { m.vx = Math.cos(m.facing) * 55; m.vy = Math.sin(m.facing) * 55; m.update(DT, map, {}); got = !!m.setDownSpot(); } if (!got) not++;
  }
  check('a spot it is told of a few steps on is there when it has walked them, along the table\'s edge too, and never one to be had from inside the table', told > 60 && not === 0, `${told} told of, ${not} of them not there`);
  const strip = (h, opts) => { const map = new E.TileMap({ rows: Array.from({ length: 24 }, () => '.'.repeat(12) + 's' + '.'.repeat(11)), legend: { s: 1 }, types: { 1: { h } } }), m = new E.Mover({ x: 200, y: 200, z: h, r: 5, facing: Math.PI / 2, grab: true, setDown: true, ...opts }), T = new E.Body({ x: 200, y: 210, z: h, r: 9, h: 14, ...HEAVY }); m.onGround = true; m.groundZ = h; m.update(DT, map, {}); T.heldBy = m; m.holding = T; m.lifting = false; m.update(DT, map, {}); m.putDown(); for (let i = 0; i < 90; i++) { m.update(DT, map, {}); if (!T.heldBy) T.update(DT, map); } return m.holding ? 'kept' : T.z === h ? 'set' : 'fell'; };   // (along a stone step a cell wide, with a boulder wider than it)
  const ways = [strip(3, { step: 3, stepDown: 3 }), strip(3, {}), strip(8, { step: 3, stepDown: 3 })]; check('a boulder wider than a stone step is set on it by a body that walks down such a step, and kept where it would fall off one', ways.join() === 'set,kept,kept', ways.join(', '));
}

console.log('5. lowered');
{
  const time = R => R.n * DT, floor = at({ h: 0 }), table = at({}), shelf = at({ h: 26 }), hand = at({ h: 0, thing: LIGHT }), quick = at({ h: 0, opts: { setDownTime: 0 } }), slow = at({ h: 0, opts: { setDownTime: .4 } });
  check('from over its head to the floor the load takes about .45 s, and the body stands still for it', near(time(floor), .45, .02) && floor.log.slice(0, floor.n).every(l => l.x === floor.x0), f2(time(floor)));
  check('less to a table, least to a shelf at 26: no less than .2 s', time(table) < time(floor) - .08 && time(shelf) < time(table) && time(shelf) >= .2 - DT, `${f2(time(table))}, ${f2(time(shelf))}`);
  check('a thing in its hand is nearer the floor, and sooner there', time(hand) < time(floor) - .1 && hand.T.z === 0, f2(time(hand)));
  check('setDownTime is the body\'s: 0 is the way alone, .4 is the longest, .6 s', near(time(quick), time(floor) - .16, .02) && near(time(slow), .6, .02), `${f2(time(quick))}, ${f2(time(slow))}`);
  const zs = floor.log.slice(0, floor.n).map(l => l.tz);
  check('the load goes down all the way without a jump', zs.every((z, i) => i === 0 || (z <= zs[i - 1] + .2 && zs[i - 1] - z < 2.2)) && zs[zs.length - 1] < 2);
}

console.log('6. a solid for a table');
{
  const map = ground(0), S = map.solid('sdTable', 216, 200, 0), R = at({ map });
  check('a solid\'s top takes the thing', R.put === R.T && near(R.T.z, 14, 1e-6) && R.T.x >= 208 && !R.T.heldBy, `at ${f1(R.T.x)}, ${f1(R.T.z)}`);
  for (let i = 0; i < 240; i++) R.T.update(DT, map);
  check('and the thing rests on it', near(R.T.z, 14, 1e-6) && R.T.onGround === true);
  check('(the solid is where it was put)', S.x === 216 && S.top === 14);
}

console.log('7. crouch with its hands full');
{
  const a = at({ how: 'crouch' }), b = at({ how: 'crouch', opts: { grab: { down: false } } }), c = at({ how: 'crouch', thing: LIGHT });
  check('crouch sets the thing on the table as putDown() does', a.T.z === 16 && !a.T.heldBy && a.T.x >= 208);
  check('grab: { down: false } leaves crouch out of it', b.m.holding === b.T && !!b.T.heldBy);
  check('with a thing in one hand crouch is the crouch, as it was', c.m.holding === c.T && c.m.crouch === false);
}

console.log('8. there and back');
{
  const R = at({}), { m, T, map } = R;
  const took = m.take(T); for (let i = 0; i < 60; i++) m.update(DT, map, {});
  check('a thing set on a table is taken from it again', took === true && m.holding === T && T.z > 30 && !m.lifting);
  for (let i = 0; i < 90; i++) m.update(DT, map, { move: [-1, 0] }); for (let i = 0; i < 20; i++) m.update(DT, map, {});
  const put = m.putDown(); for (let i = 0; i < 90; i++) { m.update(DT, map, {}); if (!T.heldBy) T.update(DT, map); }
  check('carried off and set on the floor', put === T && T.z === 0 && !T.heldBy && T.x < 200, `at ${f1(T.x)}`);
}

console.log('9. the figure');
{
  const fig = o => { const R = at(Object.assign({ steps: 0, how: 'none' }, o)), rig = new E.Humanoid({ seed: 7, weapon: null }); let bad = 0; for (let i = 0; i < 40; i++) { R.m.update(DT, R.map, {}); rig.update(DT, R.m.rigState({ frame: true })); }
    const stand = rig.J.hipC[2]; R.m.putDown(); let low = 1e9, hand = 1e9;
    for (let i = 0; i < 90; i++) { R.m.update(DT, R.map, {}); if (!R.T.heldBy) R.T.update(DT, R.map); rig.update(DT, R.m.rigState({ frame: true })); if (!Object.values(rig.J).every(p => !p || !p.every || p.every(Number.isFinite))) bad++; if (R.m.lifting) { low = Math.min(low, rig.J.hipC[2]); hand = Math.min(hand, rig.J.handR[2], rig.J.handL[2]); } }
    return { stand, low, hand, bad, end: rig.J.hipC[2] }; };
  const floor = fig({ h: 0 }), table = fig({}), shelf = fig({ h: 26 });
  check('lowering to the floor its hips go down and its hands low', floor.stand - floor.low > 1.5 && floor.hand < 9, `the hips ${f1(floor.stand - floor.low)} down, a hand to ${f1(floor.hand)}`);
  check('at a table it stays up, its hands at the table\'s height', table.stand - table.low < (floor.stand - floor.low) * .6 && table.hand > 11, `the hips ${f1(table.stand - table.low)} down, a hand to ${f1(table.hand)}`);
  check('at a shelf its hands stay high', shelf.hand > 18 && shelf.stand - shelf.low < 1, f1(shelf.hand));
  check('and it stands again after each', [floor, table, shelf].every(r => Math.abs(r.end - r.stand) < .6));
  check('every joint is a number, with each way of carrying, at the floor, a table and a shelf', [{}, LIGHT, HEAVY].every(thing => [0, 16, 20].every(h => fig({ h, thing }).bad === 0)));
}

console.log('10. random input among tables, shelves and walls');
{
  const TYPES = { 1: { h: 16 }, 2: { h: 24 }, 3: { h: 27 }, 4: { h: 90 }, 5: { h: 6 } };
  const run = seed => {
    let s = seed; const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
    const rows = Array.from({ length: 24 }, (_, r) => Array.from({ length: 40 }, (_, c) => r > 2 && r < 21 && c > 2 && c < 37 && (r * 7 + c * 13) % 11 === 0 ? '12345'[(r + c) % 5] : '.').join(''));
    const map = new E.TileMap({ rows, legend: { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5 }, types: TYPES }), m = new E.Mover({ x: 320, y: 200, r: 5, grab: true, setDown: true }), rig = new E.Humanoid({ seed: 7, weapon: null });
    const things = [{}, LIGHT, HEAVY, {}].map((o, k) => new E.Body(Object.assign({ x: 300 + k * 14, y: 216, r: 4, h: 8 }, o))), out = []; let c = {}, bad = 0, high = 0, inside = 0, sets = 0, ups = 0, was = null, z0 = 0;
    for (let i = 0; i < 30000; i++) {
      if (i % 70 === 0) { const g = rnd() * 6.283; c = { move: rnd() < .3 ? [0, 0] : [Math.cos(g), Math.sin(g)], jumpPressed: rnd() < .08, jump: rnd() < .5 }; } else c.jumpPressed = false;
      const r1 = rnd(), r2 = rnd();
      if (r1 < .03 && !m.holding && m.onGround) { const t = things[Math.floor(r2 * things.length)]; if (!t.heldBy && Math.hypot(t.x - m.x, t.y - m.y) > 14) { t.x = m.x + Math.cos(m.facing) * 9; t.y = m.y + Math.sin(m.facing) * 9; t.z = m.z; t.vx = t.vy = t.vz = 0; t.thrown = null; } m.take(t); }   // (the thing is brought to it: the run is about setting down)
      else if (r1 < .06 && m.holding && !m.lifting && m.onGround) { was = m.holding; z0 = m.z; if (m.putDown()) sets++; else was = null; }
      else if (r1 > .997 && m.holding) m.toss({ dir: r2 * 6.283 });
      m.update(DT, map, c); for (const t of things) if (!t.heldBy) t.update(DT, map);
      if (was && !was.heldBy) { const up = was.z - z0, top = was.carry === 'arms' ? 20 : 26; if (up > top + 1e-6) high++; if (up > 2) ups++; if (map.collide({ x: was.x, y: was.y, r: was.r - .6, z: was.z })) inside++; was = null; }
      if (m.inHazard) m.respawn();
      const rs = m.rigState({ frame: true }); rig.update(DT, rs);
      if (![m.x, m.y, m.z, m.vx, m.vy, m.vz, m.facing].every(Number.isFinite) || !things.every(t => [t.x, t.y, t.z].every(Number.isFinite)) || !Object.values(rig.J).every(p => !p || !p.every || p.every(Number.isFinite))) bad++;
      if (i % 300 === 0) out.push(m.x.toFixed(5), m.y.toFixed(5), ...things.map(t => t.x.toFixed(4) + ':' + t.z.toFixed(4)));
    }
    return { bad, high, inside, sets, ups, sig: out.join(',') };
  };
  const a = run(5), b = run(5), c = run(61);
  check('every number stays a number, the things\' and the figure\'s too', a.bad === 0 && c.bad === 0, `${a.bad}, ${c.bad}`);
  check('things were set down, some of them on a top', a.sets > 40 && c.sets > 40 && a.ups > 1 && c.ups > 1 && a.ups + c.ups > 12, `${a.sets} and ${c.sets} times, ${a.ups} and ${c.ups} on a top`);
  check('never higher than its reach', a.high === 0 && c.high === 0);
  check('and never into a wall', a.inside === 0 && c.inside === 0, `${a.inside}, ${c.inside}`);
  check('the same run twice is the same run', a.sig === b.sig && a.sig !== c.sig);
}

/** a small stage for 11 and 12: a body at (x, y) facing f with a thing in its hands, which it puts down; steps run till the thing is out of them */
E.SHAPES.sdLong = { parts: [['box', 'oak', [0, 0, 0], [30, 14, 16]]] }; E.SHAPES.sdNarrow = { parts: [['box', 'oak', [0, 0, 0], [40, 6, 16]]] }; E.SHAPES.sdTall = { parts: [['box', 'oak', [0, 0, 0], [8, 8, 30]]] };
const flat = () => new E.TileMap({ w: 30, h: 30 }), top = (map, x, y) => map.groundAt(x, y, 0, 40, 0);
/** put(map, at, f, thing, o): what became of it: { T, m, put, hands: how far his hands were from it at the most as it came down, moved: how far he stepped } */
function put(map, at, f, thing, o = {}, fig = false) {
  const m = new E.Mover({ x: at[0], y: at[1], r: 5, facing: f, grab: true, setDown: true, ...o }), T = new E.Body({ x: at[0] + Math.cos(f) * 8, y: at[1] + Math.sin(f) * 8, r: 4, h: 8, ...thing }), rig = fig ? new E.Humanoid({ seed: 7, weapon: null }) : null; T.h = thing && thing.h || 8;
  m.update(DT, map, {}); T.heldBy = m; m.holding = T; m.lifting = false; for (let i = 0; i < 4; i++) m.update(DT, map, {}); if (rig) for (let i = 0; i < 40; i++) rig.update(DT, m.rigState({ frame: true }));
  const x = m.x, y = m.y, put = m.putDown(); let hands = 0; for (let i = 0; i < 90 && m.holding; i++) { m.update(DT, map, {}); if (!m.holding) break; if (rig) { rig.update(DT, m.rigState({ frame: true })); hands = Math.max(...['handL', 'handR'].map(k => { const J = rig._w(rig.J[k], rig.spin, 0); return Math.max(0, Math.hypot(J[0] + rig.x - T.x, J[1] + rig.y - T.y) - T.r); })); } }
  return { T, m, put, hands, moved: Math.hypot(m.x - x, m.y - y) };
}
/** how far of a thing's foot is over an edge: of 24 points of its rim, those off the top it stands on */
const over = (map, T) => { let n = 0; for (let i = 0; i < 24; i++) if (top(map, T.x + Math.cos(i / 24 * 2 * Math.PI) * T.r * .97, T.y + Math.sin(i / 24 * 2 * Math.PI) * T.r * .97) !== T.z) n++; return n; };

console.log('11. its whole foot on the top');
{
  let n = 0, bad = 0, worst = 0, floor = 0, into = 0;
  for (const [name, f] of [['cell', 0], ['sdLong', 0], ['sdLong', .6], ['sdLong', 1.4]]) for (const r of [3, 5, 6]) for (let k = 0; k < 16; k++) for (const gap of [0, 3, 6, 8]) {
    const map = name === 'cell' ? ground(16) : flat(), c = name === 'cell' ? [216, 200] : [200, 200], a = k / 16 * 2 * Math.PI; if (name !== 'cell') map.solid(name, ...c, 0, { facing: Math.PI / 2 + f });
    const p = { x: c[0] + Math.cos(a) * 40, y: c[1] + Math.sin(a) * 40, r: 5, z: 0 }; let d = 40; while (d > 5 && !map.collide({ ...p, x: c[0] + Math.cos(a) * d, y: c[1] + Math.sin(a) * d })) d -= .25;   // (up against it, from all round)
    const R = put(map, [c[0] + Math.cos(a) * (d + .3 + gap), c[1] + Math.sin(a) * (d + .3 + gap)], a + Math.PI, { r }); if (R.T.z !== 16) { floor++; continue; } n++; const o = over(map, R.T); if (o) { bad++; worst = Math.max(worst, o); } if (Math.hypot(R.T.x - R.m.x, R.T.y - R.m.y) < R.m.r + r - .01) into++;
  }
  check('from as far as it may stand and from all round, before a cell, a table and one turned, no part of it is over an edge', bad === 0 && n > 400, `${bad} of ${n} over an edge${bad ? `, the worst by ${worst} of 24 points` : ''} (${floor} were too far, and went on the floor)`);
  check('and none is in the body', into === 0, `${into}`);
  E.SHAPES.sdShelf = { parts: [['box', 'oak', [0, 0, 0], [24, 11, 16]]] };   // (11 deep)
  const line = (id, r) => { let off = 0, n = 0; for (const gap of [0, 1.5, 3, 4.5, 6]) for (const f of [0, .2, .4]) for (const a of [-.3, 0, .3]) { const map = flat(), S = map.solid(id, 200, 200, 0, { facing: Math.PI / 2 + f }), R = put(map, [200, 203.5 + S.hy + 3 + gap], -Math.PI / 2 + a, { r }); if (R.T.z !== 16) continue; n++; off = Math.max(off, Math.abs(-(R.T.x - 200) * S.s + (R.T.y - 200) * S.c)); } return [n, off]; }, N = line('sdNarrow', 5), W = line('sdShelf', 5.4);
  check('a top narrower than the thing has it on its middle line, and so has one just wide enough for it', N[0] > 30 && N[1] < .8 && W[0] > 30 && W[1] < .8, `6 deep under one 10 across: ${N[0]} set, at the most ${f2(N[1])} off it; 11 under one 10.8: ${W[0]}, ${f2(W[1])}`);
  const map = flat(); map.solid('sdLong', 200, 200, 0, {}); const far = put(map, [200, 218], -Math.PI / 2, { r: 5 }, {}, true), close = put(map, [200, 212.5], -Math.PI / 2, { r: 5 }, {}, true);
  check('set down from far off, the body steps nearer as it lowers it, and its hands go with the thing to the top', far.moved > 2 && far.moved < 8 && far.hands < 2.2 && over(map, far.T) === 0 && close.moved === 0, `${f1(far.moved)} nearer, its hands ${f1(far.hands)} off it at the end; from close up it stands still`);
  const side = put(map, [213, 212.5], -Math.PI / 2, { r: 5 }); check('at the table\'s corner it turns a little to set it whole on the top', side.T.z === 16 && over(map, side.T) === 0 && side.m.facing < -Math.PI / 2 - .05 && side.m.facing > -Math.PI / 2 - .9, `${f2(-Math.PI / 2 - side.m.facing)} round`);
}

console.log('12. beside what is there');
{
  const run = (f, r, at, n = 9) => {   // one after another from one spot, each a body's of its own, all of them the game's things
    const map = flat(); map.solid('sdLong', 200, 200, 0, { facing: Math.PI / 2 + f }); const goods = [], out = { map, goods, on: 0, floor: 0, kept: 0, into: 99, over: 0 };
    for (let i = 0; i < n; i++) { const R = put(map, at, -Math.PI / 2, { r }, { setDown: { things: i % 2 ? goods : () => goods } }); if (!R.put) { out.kept++; continue; } goods.push(R.T); if (R.T.z === 16) { out.on++; out.over += over(map, R.T); } else out.floor++; }
    for (const a of goods) for (const b of goods) if (a !== b && a.z === b.z) out.into = Math.min(out.into, Math.hypot(a.x - b.x, a.y - b.y) - a.r - b.r); return out;
  };
  const A = run(0, 3, [200, 212.5], 14), B = run(0, 4, [200, 214]), C = run(.6, 4, [200, 217]), all = [A, B, C];
  check('one after another they find room on a table, none of them in another', all.every(q => q.into > -.11 && q.over === 0) && A.on >= 5 && B.on === 3 && C.on >= 2, all.map(q => `${q.on} on it, the nearest two ${f1(q.into)} apart`).join('; '));
  check('full, it takes no more: the floor does, beside what stands there, and then they stay in the hands', all.every(q => q.floor >= 3) && B.kept > 0 && C.kept > 0, all.map(q => `${q.floor} on the floor, ${q.kept} kept`).join('; '));
  const map = flat(), S = map.solid('sdLong', 200, 200, 0, {}); map.solid('sdTall', 200, 200, 16, {}); const past = put(map, [200, 212.5], -Math.PI / 2, { r: 3 });
  check('a solid that stands on the table is in the way as well', past.T.z === 16 && Math.abs(past.T.x - 200) > 6.8 && over(map, past.T) === 0, `${f1(past.T.x - 200)} from its middle`);
  const m2 = flat(); m2.solid('sdTall', 200, 200, 0, {}); const by = put(m2, [200, 210], -Math.PI / 2, { r: 4 }); check('and a shelf too high for it is not a place on the floor: the thing goes beside it or behind, not into it', by.T.z === 0 && m2.solids.every(q => Math.hypot(Math.max(0, Math.abs(by.T.x - q.x) - q.hx), Math.max(0, Math.abs(by.T.y - q.y) - q.hy)) > 3.8), `at ${f1(by.T.x - 200)}, ${f1(by.T.y - 200)}`);
  const free = [{ x: 200, y: 202, z: 0, r: 5, h: 8 }, { x: 200, y: 202, z: 16, r: 5, h: 8, heldBy: {} }, { x: 200, y: 202, z: 16, r: 5, h: 8, thrown: {} }, { x: 200, y: 202, z: 40, r: 5, h: 8 }], m3 = flat(); m3.solid('sdLong', 200, 200, 0, {}); const none = put(m3, [200, 212.5], -Math.PI / 2, { r: 5 }, { setDown: { things: free } }), bare = put(m3, [200, 212.5], -Math.PI / 2, { r: 5 });
  check('what lies under the table, what somebody carries, what flies and what is on a shelf above are in nobody\'s way', none.T.x === bare.T.x && none.T.y === bare.T.y && none.T.z === 16);
  // a shelf 11 deep and a thing 10.8 across, whole on its middle line alone; one 8 deep, with its middle on that line: one there already, and the next only where as much of it has room
  E.SHAPES.sdLedge = { parts: [['box', 'oak', [0, 0, 0], [24, 8, 16]]] }; let off = 0, ons = 0;
  for (const id of ['sdShelf', 'sdLedge']) for (let x = -12; x <= 12; x += 3) { const m4 = flat(); m4.solid(id, 200, 200, 0, {}); const one = { x: 200, y: 200, z: 16, r: 5.4, h: 8 }, R = put(m4, [200 + x, 211], -Math.PI / 2, { r: 5.4 }, { setDown: { things: [one] } }); if (R.T.z === 16) { ons++; off = Math.max(off, Math.abs(R.T.y - 200)); } }
  check('a narrow shelf with one on it is full: the next is not squeezed half over its edge', off < .9, `${ons} of 18 went on it, at the most ${f1(off)} off its middle line`);
  const m5 = flat(); m5.solid('sdLong', 200, 200, 0, {}); let asks = 0; const g0 = m5.groundAt; const full = [-12, -2, 8].map(x => ({ x: 200 + x, y: 200, z: 16, r: 5, h: 8 })), H = new E.Body({ x: 200, y: 200, r: 5, h: 8 }), M = new E.Mover({ x: 200, y: 212.5, r: 5, facing: -Math.PI / 2, grab: true, setDown: { things: full } }); M.update(DT, m5, {}); H.heldBy = M; M.holding = H; M.lifting = false; M.update(DT, m5, {});
  m5.groundAt = function (...a) { asks++; return g0.apply(this, a); }; const spot = () => M.setDownSpot && M.setDownSpot(), none5 = spot(), n5 = asks; asks = 0; M.setDown.things = []; const one5 = spot(); check('to ask where it would go costs little, the top full or free', none5 === null && one5 !== null && n5 < 400 && asks < 400, `${n5} and ${asks} heights asked of the map`);
}

console.log('13. on a roof');
{
  const rows = Array.from({ length: 24 }, (_, r) => Array.from({ length: 24 }, (_, c) => (r > 7 && r < 14 && c > 7 && c < 14 ? 't' : '.')).join('')), legend = { t: 1 }, types = { 1: { h: 16 } }; let n = 0, bad = 0, kept = 0;
  for (let k = 0; k < 16; k++) for (const [x, y] of [[132, 132], [170, 132], [218, 170], [176, 218], [216, 216]]) { const map = new E.TileMap({ rows, legend, types }), R = put(map, [x, y], k / 16 * 2 * Math.PI, { r: 5 }, { z: 16 }); if (!R.put) { kept++; continue; } n++; let o = 0; for (let i = 0; i < 24; i++) if (map.groundAt(R.T.x + Math.cos(i / 12 * Math.PI) * 4.85, R.T.y + Math.sin(i / 12 * Math.PI) * 4.85, 0, 18, 0) !== 16) o++; if (o || R.T.z !== 16) bad++; }
  check('from a roof\'s edge and its corners, whichever way he faces, the thing stands whole on the roof', bad === 0 && n > 70 && n + kept === 80, `${bad} of ${n} over its edge, ${kept} kept`);
  const beam = new E.TileMap({ rows: rows.map((r, i) => (i === 10 ? '.'.repeat(4) + 't'.repeat(16) + '.'.repeat(4) : '.'.repeat(24))), legend, types }), A = put(beam, [192, 168], Math.PI / 2, { r: 5 }, { z: 16 }); check('on a wall\'s top a cell wide he sets it down along it', A.T.z === 16 && Math.abs(A.T.y - 168) < 3.1 && Math.abs(A.T.x - 192) > 9, `${f1(A.T.x - 192)}, ${f1(A.T.y - 168)}`);
  // a hill, one up in four, from five places on it and facing sixteen ways
  const hill = new E.TileMap({ rows: Array.from({ length: 24 }, () => '....abcdTTTT............'), legend: { a: 1, b: 2, c: 3, d: 4, T: 5 }, types: { 1: { h: 4, slope: 'e' }, 2: { h: 8, z: 4, slope: 'e' }, 3: { h: 12, z: 8, slope: 'e' }, 4: { h: 16, z: 12, slope: 'e' }, 5: { h: 16 } } }); let set = 0, asked = 0;
  for (const r of [5, 6]) for (let k = 0; k < 16; k++) for (const x of [88, 92, 96, 100, 104]) { asked++; if (put(hill, [x, 200], k / 16 * 2 * Math.PI, { r }, { z: hill.heightAt(x, 200) }).put) set++; }
  check('a slope that goes down under the thing is no edge: on a hill he sets it down, whichever way he faces', set === asked, `${set} of ${asked}`);
}

console.log('14. what moves, and what is far');
{
  E.SHAPES.sdRaft = { parts: [['box', 'oak', [0, 0, 0], [120, 70, 3]]] }; E.SHAPES.sdStand = { parts: [['box', 'oak', [0, 0, 0], [24, 24, 14]]] };
  /** a body on a raft that goes at vx, vy, turns (a second) and rises, with a table 25 ahead of its middle or none: where the thing and he end, in the raft's own place, and his own speed at the most */
  const ride = (vx, vy, turn, vz, table, setDown = true) => {
    const map = new E.TileMap({ w: 120, h: 60 }), raft = map.solid('sdRaft', 900, 400, 0), T = table ? map.solid('sdStand', 925, 400, 3) : null, m = new E.Mover({ x: 904, y: 400, z: 3, r: 5, facing: 0, grab: true, setDown }), H = new E.Body({ x: 895, y: 400, z: 3, r: 4, h: 8 }); let t = 0;
    const step = () => { t += DT; const a = turn * t, x = 900 + vx * t, y = 400 + vy * t, z = vz * t; map.moveSolid(raft, x, y, z, { facing: Math.PI / 2 + a }); if (T) map.moveSolid(T, x + 25 * Math.cos(a), y + 25 * Math.sin(a), z + 3, { facing: Math.PI / 2 + a }); m.update(DT, map, {}); if (!H.heldBy) H.update(DT, map); };
    const own = b => { const x = b.x - raft.x, y = b.y - raft.y; return [x * raft.c + y * raft.s, y * raft.c - x * raft.s, b.z - raft.top]; }; m.onGround = true; m.groundZ = 3; for (let i = 0; i < 5; i++) step(); m.take(H); for (let i = 0; i < 60; i++) step();
    m.facing = turn * t; m.x = raft.x + 4 * raft.c; m.y = raft.y + 4 * raft.s; step(); const at = own(m); m.putDown(); let v = 0; for (let i = 0; i < 120; i++) { step(); v = Math.max(v, Math.hypot(m.vx, m.vy)); } return { thing: own(H), off: Math.hypot(...own(m).map((q, i) => q - at[i])), v };
  };
  for (const [name, table, sd] of [['on a table that rides with him', true, true], ['on the raft\'s floor', false, true], ['and so without setDown', false, false]]) {
    const still = ride(0, 0, 0, 0, table, sd), all = [[60, 0, 0, 0], [-60, 0, 0, 0], [0, -60, 0, 0], [0, 0, .8, 0], [0, 0, 0, 30], [-90, 40, .5, 0]].map(q => ride(...q, table, sd)), far = Math.max(...all.map(q => Math.hypot(...q.thing.map((c, i) => c - still.thing[i]))));
    check(`under way, turning and rising, the thing goes where it would at rest, ${name}`, far < 1.5 && near(still.thing[2], table ? 14 : 0, .01), `at the most ${f1(far)} off it`);
    check('and he keeps his place and runs nowhere', all.every(q => q.off < 1.5 && q.v < 12), `${f1(Math.max(...all.map(q => q.off)))} off it, at ${f1(Math.max(...all.map(q => q.v)))} a second at the most`);
  }
  const map = flat(), cart = map.solid('sdStand', 220, 200, 0), m = new E.Mover({ x: 202, y: 200, r: 5, facing: 0, grab: true, setDown: true }), H = new E.Body({ x: 194, y: 200, r: 4, h: 8 }); m.update(DT, map, {}); m.take(H); for (let i = 0; i < 60; i++) m.update(DT, map, {}); m.facing = 0; m.x = 202; m.update(DT, map, {}); m.putDown(); let v = 0;
  for (let i = 0; i < 150; i++) { map.moveSolid(cart, cart.px + 60 * DT, 200); m.update(DT, map, {}); if (!H.heldBy) H.update(DT, map); v = Math.max(v, Math.hypot(m.vx, m.vy)); } check('onto a cart that drives off he sets it where he meant to, coming after it no faster than he runs', H.z === 14 && over(map, H) === 0 && v > 20 && v <= m.run + m.accel * DT + 1e-6, `at ${f1(v)} a second at the most`);
  let n = 0, fell = 0; for (const r of [4, 5, 7, 9]) for (let k = 0; k < 12; k++) for (const f of [-.3, 0, .3]) {   // a roof 40 high, and across one cell of nothing a top 50 high
    const map = new E.TileMap({ rows: Array(20).fill('aaaaaaaaaa.bbbbbbbbb'), legend: { a: 1, b: 2 }, types: { 1: { h: 40 }, 2: { h: 50 } } }), R = put(map, [161.8 - k * .7, 168], f, { r }, { z: 40 }); if (R.T.z !== 50) continue; n++; for (let i = 0; i < 120; i++) R.m.update(DT, map, {}); if (R.m.z < 39) fell++;
  }
  check('at the edge of a roof, onto a top across a gap: the thing is on it, and he is on his roof still', n > 40 && fell === 0, `${n} set over there, he fell in ${fell}`);
}

check('no warning from the engine', warns.length === 0, warns.slice(0, 3).join(' | '));
if (problems.length) { console.log(`\nmover-setdown: ${problems.length} problem(s)`); for (const p of problems) console.log('  - ' + p); process.exit(1); }
console.log('\nmover-setdown: all passed');
