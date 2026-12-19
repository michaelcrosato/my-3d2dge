// Setting down (engine/my-3d2dge.js: E.Mover's setDown, section 19y, with its hands of section 17f): the ground
// views' body sets what it carries on a table or a shelf ahead, at its height, and lowers its load to the floor.
// Each case scripted with no browser, at the engine's own 120 steps a second.
//   1. off by default: at a table a body without setDown turns and sets its thing on the floor behind it, in a
//      quarter of a second, as it did
//   2. a table ahead: the thing ends on its top, its middle on the table, the body facing as it did and standing
//      still; lifting is true while the load goes, and the rig's state says hold all the way down
//   3. how high: up to setDownTop over its feet and no higher; a heavy thing in both arms no higher than 8 over its
//      belly; a low kerb ahead is a top too
//   4. the spot: a little off the table the thing goes further in, so its middle is on the top; too far off, the
//      floor ahead; a wall ahead, the floor behind; no room at all, it keeps the thing
//   5. lowered: the load's time is by how far it goes, between .2 and .6 s: longest from over its head to the floor;
//      setDownTime is the body's
//   6. a solid for a table (section 21g): its top takes the thing, and the thing rests there
//   7. crouch with its hands full sets a thing on the table as putDown() does; grab: { down: false } leaves crouch out
//   8. there and back: a thing set on a table is taken from it again, carried and set on the floor
//   9. the figure: lowering to the floor its hips go down and its hands low; at a table it stays up; every joint a
//      number, with each way of carrying
//  10. random input among tables, shelves and walls, taking, setting down and throwing at random: every number a
//      number, a thing never set higher than its reach or inside a wall, the same run twice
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
  check('things were set down, some of them on a top', a.sets > 40 && c.sets > 40 && a.ups > 3 && c.ups > 3, `${a.sets} and ${c.sets} times, ${a.ups} and ${c.ups} on a top`);
  check('never higher than its reach', a.high === 0 && c.high === 0);
  check('and never into a wall', a.inside === 0 && c.inside === 0, `${a.inside}, ${c.inside}`);
  check('the same run twice is the same run', a.sig === b.sig && a.sig !== c.sig);
}

check('no warning from the engine', warns.length === 0, warns.slice(0, 3).join(' | '));
if (problems.length) { console.log(`\nmover-setdown: ${problems.length} problem(s)`); for (const p of problems) console.log('  - ' + p); process.exit(1); }
console.log('\nmover-setdown: all passed');
