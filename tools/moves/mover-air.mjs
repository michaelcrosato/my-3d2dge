// Steering in the air (engine/my-3d2dge.js: E.Mover's airSteer, section 17t): the ground views' body keeps its speed in
// the air and steers by what it committed to, each case scripted with no browser, at the engine's own 120 steps a second.
//   1. asked for nothing, it is what it was: a sprint's jump slows to a run's, the stick let go stops it in the air,
//      its facing follows the stick at once, and its rig's state has no word of steering
//   2. it keeps its speed: a sprint's jump lands at a sprint's speed and farther on; a run's at a run's; from a stand
//      the stick takes it to a run's speed and no faster; the air never adds to the faster of the two
//   3. let go, it flies on: slowed by airDrag alone (0: not at all; a great deal: it stops, and never turns back)
//   4. the stick pulled back brakes it at airAccel and takes it the other way, no faster than a run
//   5. the stick across its flight bends it and keeps its speed, to either hand alike
//   6. its facing comes round at airTurn, not at once: a half turn of the stick is done by the landing
//   7. the rig's state says steer: where the stick points from the way it faces, + toward its right hand, dying away as
//      it comes round; no word of it on the ground, with no stick, or without airSteer
//   8. by commitment (acrobatics): the third jump bends less than a jump; a long jump, a backflip and a wall kick fly
//      as they do without airSteer, step for step; a dive, which does not steer without it, turns a little and its
//      heading follows; a pound goes straight down and says nothing of steering
//   9. as ever: a leap over a gap lands where it did, step for step
//  10. game time: the same flight at 120 and at 240 steps a second comes down in the same place
//  11. an analog body the same: a sprint's jump keeps its speed, and a body locked onto a thing keeps its face to it
//  12. with the bonk (bonk: true, section 17s): a sprint's jump still has a sprint's speed at a wall, and bonks off it
//  13. random input: every number a number, the air never speeds it up past a run or what it had, the same run twice
// Usage: node tools/moves/mover-air.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load('full', { modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), near = (a, b, e = .01) => Math.abs(a - b) <= e;
const TYPES = { 1: { h: 48 }, 2: { h: 12 }, 3: { h: 24 } }, LEGEND = { '#': 1, a: 2, b: 3 };
const W = 80, row = (s = '') => s + '.'.repeat(W - s.length), FIELD = Array.from({ length: 40 }, () => row());
const field = (r0, ...mid) => FIELD.map((r, i) => mid[i - r0] !== undefined ? row(mid[i - r0]) : r);
const mapOf = rows => new E.TileMap({ rows, legend: LEGEND, types: TYPES }), FLAT = mapOf(FIELD);
const bodyOf = (o = {}) => new E.Mover(Object.assign({ x: 200, y: 320, r: 5 }, o));
const same = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]);
const ON = { airSteer: true }, EAST = [1, 0], SOUTH = [0, 1], NORTH = [0, -1], WEST = [-1, 0], NONE = [0, 0];
const speed = m => Math.hypot(m.vx, m.vy), heading = m => Math.atan2(m.vy, m.vx);
/** a jump out of a run-up: `lead` steps of the run-up's intent, a jump, then `air` (an intent, or (n, m) => one) until
 *  it lands. Gives what it left with, each step of its flight and where it came down */
function fly(o, air, { lead = 120, runUp = { move: EAST, sprint: true }, map = FLAT, dt = DT, jumpWith = null } = {}) {
  const m = bodyOf(o), R = { m, v0: 0, sp: [], head: [], face: [], steer: [], pos: [], t: 0, vEnd: 0, hEnd: 0, dx: 0, dy: 0 };
  for (let i = 0; i < Math.round(lead * DT / dt); i++) m.update(dt, map, runUp);
  const x0 = m.x, y0 = m.y; R.v0 = speed(m);
  m.update(dt, map, Object.assign({}, jumpWith || runUp, { jumpPressed: true }));
  for (let n = 1; !m.onGround && n < 4000; n++) {
    m.update(dt, map, typeof air === 'function' ? air(n, m) : air); R.t = (n + 1) * dt; if (m.onGround) break;
    R.sp.push(speed(m)); R.head.push(heading(m)); R.face.push(m.facing); R.steer.push(m.rigState().steer); R.pos.push(m.x, m.y, m.z);
    R.vEnd = speed(m); R.hEnd = heading(m);
  }
  R.dx = m.x - x0; R.dy = m.y - y0; return R;
}
const RUN = { runUp: { move: EAST } }, STAND = { lead: 5, runUp: { move: NONE } };

console.log('1. asked for nothing');
{
  const a = fly({}, { move: EAST, sprint: true }), b = fly({}, { move: NONE }, RUN), c = fly({}, { move: SOUTH }, RUN);
  check('a sprint\'s jump slows to a run\'s in the air, as ever', near(a.v0, 125) && near(a.vEnd, 85), `it leaves at ${f1(a.v0)} and lands at ${f1(a.vEnd)}, ${f1(a.dx)} on`);
  check('with the stick let go it stops in the air, as ever', near(b.vEnd, 0) && b.dx < 20, `it lands at ${f1(b.vEnd)}, ${f1(b.dx)} on`);
  check('its facing follows the stick at once, as ever', c.face[11] > 1.3, `${f2(c.face[11])} after a tenth of a second (the stick at ${f2(Math.PI / 2)}; it turns at 14 radians a second)`);
  check('and its rig\'s state has no word of steering', c.steer.every(v => v === undefined) && !('steer' in bodyOf().rigState()) && bodyOf().airSteer === undefined);
  const off = fly({ airSteer: false }, { move: SOUTH }, RUN);
  check('airSteer: false is the same body, step for step', same(off.pos, c.pos));
}

console.log('2. it keeps its speed');
{
  const a = fly(ON, { move: EAST, sprint: true }), a0 = fly({}, { move: EAST, sprint: true });
  check('a sprint\'s jump lands at a sprint\'s speed', near(a.v0, 125) && near(a.vEnd, 125, .01) && a.sp.every(v => v <= 125 + 1e-6), `it leaves at ${f1(a.v0)} and lands at ${f1(a.vEnd)}`);
  check('and farther on than without airSteer, in the same time', a.dx > a0.dx + 15 && near(a.t, a0.t, 1e-9), `${f1(a.dx)} on for ${f1(a0.dx)}, ${f2(a.t)} s in the air`);
  const b = fly(ON, { move: EAST }, RUN), b0 = fly({}, { move: EAST }, RUN);
  check('a run\'s jump is the jump it was, step for step', same(b.pos, b0.pos) && near(b.vEnd, 85), `it lands at ${f1(b.vEnd)}, ${f1(b.dx)} on`);
  const c = fly(ON, { move: EAST }, STAND), c0 = fly({}, { move: EAST }, STAND);
  check('from a stand the stick takes it to a run\'s speed and no faster, as it did', near(c.vEnd, 85) && c.sp.every(v => v <= 85 + 1e-6) && same(c.pos, c0.pos), `it lands at ${f1(c.vEnd)}, ${f1(c.dx)} on`);
  const d = fly(ON, { move: [.4, 0] }, RUN);
  check('the stick eased off does not slow it: only the stick pulled back does', near(d.vEnd, 85), `half a stick on: it lands at ${f1(d.vEnd)}`);
  const e = fly(ON, (n) => ({ move: n < 20 ? EAST : SOUTH }), {});
  check('a sprint\'s speed turned aside is a sprint\'s speed still', e.sp.every(v => near(v, 125, 1e-6)) && Math.abs(e.hEnd) > .5, `${f1(e.vEnd)} at the landing, its flight bent ${f2(e.hEnd)}`);
}

console.log('3. let go, it flies on');
{
  const a = fly(ON, { move: NONE }, RUN), want = 85 - 65 * (a.t - 2 * DT);
  check('slowed by airDrag alone', near(a.vEnd, want, 1.2) && a.dx > 35 && a.sp.every((v, i) => i === 0 || v <= a.sp[i - 1] + 1e-9), `it lands at ${f1(a.vEnd)} (85, less 65 a second for ${f2(a.t)} s: ${f1(want)}), ${f1(a.dx)} on`);
  const b = fly(Object.assign({ airDrag: 0 }, ON), { move: NONE }, RUN);
  check('airDrag: 0 keeps all of it', near(b.vEnd, 85, 1e-6) && near(b.dx, 85 * b.t, 1.5), `it lands at ${f1(b.vEnd)}, ${f1(b.dx)} on`);
  const c = fly(Object.assign({ airDrag: 4000 }, ON), { move: NONE }, RUN);
  check('a great deal of it stops it, and never turns it back', near(c.vEnd, 0) && c.dx >= 0 && c.dx < 8 && !c.sp.some(Number.isNaN), `it lands at ${f1(c.vEnd)}, ${f1(c.dx)} on`);
  check('its heading is kept as it slows', a.head.every(h => near(h, 0, 1e-9)));
}

console.log('4. the stick pulled back');
{
  const a = fly(ON, { move: WEST }, RUN), k = Math.round(.2 / DT);
  check('brakes it at airAccel', near(a.sp[k], 85 - 260 * (k + 1) * DT, 3), `${f1(a.sp[k])} after a fifth of a second (85, less 260 a second)`);
  check('and takes it the other way, no faster than a run', near(Math.abs(a.hEnd), Math.PI, 1e-6) && a.vEnd > 40 && a.vEnd <= 85 + 1e-6, `it lands going back at ${f1(a.vEnd)}, ${f1(a.dx)} from where it jumped`);
  const b = fly(ON, { move: WEST }), b0 = fly({}, { move: WEST });
  check('out of a sprint the same: it brakes from a sprint\'s speed', b.sp[k] < 125 - 40 && b.sp[k] > 125 - 60, `${f1(b.sp[k])} after a fifth of a second; without airSteer ${f1(b0.sp[k])}`);
}

console.log('5. the stick across its flight');
{
  const s = fly(ON, { move: SOUTH }, RUN), n = fly(ON, { move: NORTH }, RUN), old = fly({}, { move: SOUTH }, RUN);
  check('bends it and keeps its speed', s.sp.every(v => near(v, 85, 1e-6)) && s.hEnd > 1 && s.hEnd < Math.PI / 2, `85 all the way; its flight has turned ${f2(s.hEnd)} toward the stick by the landing`);
  check('quickly at first, less as it lines up', s.head[20] - s.head[0] > s.head[60] - s.head[40] + .05, `${f2(s.head[20] - s.head[0])} in its first sixth of a second, ${f2(s.head[60] - s.head[40])} in its third`);
  check('to either hand alike', near(n.hEnd, -s.hEnd, 1e-9) && near(n.dy, -s.dy, 1e-6) && near(n.dx, s.dx, 1e-6), `${f1(s.dx)} on and ${f1(s.dy)} aside, and ${f1(n.dx)} on and ${f1(n.dy)}`);
  check('it carries farther through the turn than without airSteer', Math.hypot(s.dx, s.dy) > Math.hypot(old.dx, old.dy) + 8, `${f1(Math.hypot(s.dx, s.dy))} from the jump for ${f1(Math.hypot(old.dx, old.dy))}`);
}

console.log('6. its facing');
{
  const s = fly(ON, { move: SOUTH }, RUN), k = Math.round(.1 / DT);
  check('comes round at airTurn, not at once', near(s.face[k], 6 * (k + 1) * DT, .01) && near(s.face[s.face.length - 1], Math.PI / 2, 1e-6), `${f2(s.face[k])} after a tenth of a second (6 radians a second), ${f2(s.face[s.face.length - 1])} at the landing`);
  const slow = fly(Object.assign({ airTurn: 3 }, ON), { move: SOUTH }, RUN);
  check('airTurn sets how fast', near(slow.face[k], 3 * (k + 1) * DT, .01), `at 3: ${f2(slow.face[k])} after a tenth of a second`);
  const back = fly(ON, { move: WEST }, RUN), last = back.face[back.face.length - 1], half = back.face[Math.round(.26 / DT)];
  check('a half turn of the stick is done by the landing: it lands facing the way out', near(Math.abs(last), Math.PI, .02) && Math.abs(half) > 1.3 && Math.abs(half) < 1.8, `halfway round (${f2(Math.abs(half))}) after a quarter of a second, ${f2(Math.abs(last))} at the landing`);
  const g = bodyOf(ON); for (let i = 0; i < 60; i++) g.update(DT, FLAT, { move: EAST }); for (let i = 0; i < 12; i++) g.update(DT, FLAT, { move: SOUTH });
  check('on the ground it turns as fast as ever', g.onGround && g.facing > 1.3, `${f2(g.facing)} after a tenth of a second`);
}

console.log('7. the rig\'s state');
{
  const s = fly(ON, { move: SOUTH }, RUN), n = fly(ON, { move: NORTH }, RUN);
  const un = v => v === 1e-4 ? 0 : v;   // (straight ahead is said as .0001: a 0 is not sent to another screen)
  check('steer is where the stick points from the way it faces', s.steer.every((v, i) => near(un(v), Math.PI / 2 - s.face[i], 1e-9)), `${f2(s.steer[0])} at first, ${f2(s.steer[12])} a tenth of a second on, ${f2(s.steer[s.steer.length - 1])} at the landing`);
  check('+ toward its right hand: facing east, the stick down the screen is +, up the screen -', s.steer[0] > 1.4 && n.steer[0] < -1.4 && near(n.steer[0], -s.steer[0], 1e-9), `${f2(s.steer[0])} and ${f2(n.steer[0])}`);
  check('it dies away as the body comes round', s.steer.every((v, i) => i === 0 || Math.abs(un(v)) <= Math.abs(un(s.steer[i - 1])) + 1e-9) && near(un(s.steer[s.steer.length - 1]), 0, 1e-6));
  const ahead = fly(ON, { move: EAST }, RUN), none = fly(ON, { move: NONE }, RUN);
  check('the stick straight on says .0001, never 0 (which another screen is not sent), and let go nothing', ahead.steer.length > 20 && ahead.steer.every(v => v === 1e-4) && s.steer.every(v => v !== 0) && none.steer.every(v => v === undefined));
  const g = bodyOf(ON); for (let i = 0; i < 30; i++) g.update(DT, FLAT, { move: SOUTH });
  check('on the ground there is no word of it', g.onGround && !('steer' in g.rigState()));
  check('a value fit for a state: a number, within a half turn', s.steer.concat(n.steer).every(v => Number.isFinite(v) && Math.abs(v) <= Math.PI + 1e-9));
}

console.log('8. by commitment');
{
  const AC = { acrobatics: true }, ACON = { acrobatics: true, airSteer: true };
  // a script, then the stick across from the first step the body is in `trick`: how far its flight bends in `n` steps
  const bend = (o, script, trick, n = 30, across = SOUTH) => {
    const m = bodyOf(o); let at = -1, h0 = 0, sp0 = 0, h1 = null, sp1 = 0, pos = [], said = [];
    for (let i = 0; i < 900 && h1 === null; i++) {
      const c = at < 0 ? script(i, m) : Object.assign({}, script(i, m), { move: across, jumpPressed: false, crouch: false });
      m.update(DT, FLAT, c);
      if (at < 0 && (trick ? m.trick === trick : !m.onGround)) { at = i; h0 = heading(m); sp0 = speed(m); }
      if (at >= 0) { pos.push(m.x, m.y, m.z); said.push(m.rigState().steer); if (i === at + n || m.onGround) { h1 = angle(h0, heading(m)); sp1 = speed(m); } }
    }
    return { at, turned: h1, sp0, sp1, pos, said, m };
  };
  const angle = (a, b) => ((b - a + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
  const jump = i => ({ move: EAST, jumpPressed: i === 60 });
  const chain = (i, m) => ({ move: EAST, jumpPressed: i === 60 || (i > 60 && m.onGround && m._t !== i && !!(m._t = i)) });
  const long = i => ({ move: EAST, crouch: i >= 70 && i < 75, jumpPressed: i === 73 });
  const backflip = i => ({ crouch: i >= 30 && i < 45, jumpPressed: i === 40 });
  const one = bend(ACON, jump, null), three = bend(ACON, chain, 'triple'), far = bend(ACON, long, 'long'), far0 = bend(AC, long, 'long');
  check('the third jump bends less than a jump', three.at > 0 && three.turned > .1 && three.turned < one.turned * .8, `in a quarter of a second a jump's flight turns ${f2(one.turned)}, the third jump's ${f2(three.turned)}`);
  check('a long jump less still: as little as without airSteer, and it leaves at its whole speed', far.at > 0 && far.turned > .02 && far.turned < three.turned * .5 && near(far.turned, far0.turned, .01) && near(far.sp0, 85 * 1.9, 1e-6) && near(far.sp1, far.sp0, 1e-6), `${f2(far.turned)} (${f2(far0.turned)} without), at ${f1(far.sp0)} all the way`);
  const bf = bend(ACON, backflip, 'backflip'), bf0 = bend(AC, backflip, 'backflip');
  check('a backflip steers as it does without airSteer, and leaves at its whole speed', bf.at > 0 && near(bf.turned, bf0.turned, .06) && Math.abs(bf.turned) > .2 && near(bf.sp0, 42.5, 1e-6), `its flight turns ${f2(bf.turned)} (${f2(bf0.turned)} without), at ${f1(bf.sp0)}`);
  // a wall kick: a jump at a wall, and a jump press against it in the air
  const WALL = mapOf(field(12, ...Array(16).fill('.'.repeat(16) + '####'))), kick = o => {
    const m = bodyOf(Object.assign({ x: 200, y: 320 }, o)), pos = []; let kicked = false;
    for (let i = 0; i < 300; i++) { m.update(DT, WALL, { move: kicked ? SOUTH : EAST, jumpPressed: i === 40 || (!kicked && !m.onGround && m.hitWall && m.vz < 120) }); if (m.trick === 'wallkick') kicked = true; if (kicked) pos.push(m.x, m.y, m.z); }
    return { kicked, pos };
  };
  const wk = kick(ACON), wk0 = kick(AC);
  check('a wall kick flies as it does without airSteer, step for step', wk.kicked && wk0.kicked && same(wk.pos, wk0.pos));
  // a dive: thrown flat out from a run; the stick across it
  const dive = (o, across) => { const m = bodyOf(o), R = { head: [], sp: [], face: [], said: [] }; for (let i = 0; i < 60; i++) m.update(DT, FLAT, { move: EAST }); m.dive(); for (let i = 0; i < 200 && (i === 0 || m.trick === 'dive'); i++) { m.update(DT, FLAT, { move: across }); if (m.trick === 'dive') { R.head.push(heading(m)); R.sp.push(speed(m)); R.face.push(m.facing); R.said.push(m.rigState().steer); } } return R; };
  const d0 = dive(AC, SOUTH), d1 = dive(ACON, SOUTH), d2 = dive(ACON, NORTH), end = a => a[a.length - 1];
  check('a dive does not steer without airSteer', d0.head.every(h => h === 0) && d0.head.length > 20, `${d0.head.length} steps flat out, its heading ${f2(end(d0.head))}`);
  check('with it, it turns a little, keeps its speed, and its heading follows its flight', end(d1.head) > .04 && end(d1.head) < .3 && d1.sp.every(v => near(v, d1.sp[0], 1e-6)) && d1.face.every((f, i) => near(f, d1.head[i], 1e-9)) && near(end(d2.head), -end(d1.head), 1e-9), `${f2(end(d1.head))} by its landing, at ${f1(end(d1.sp))} all the way; to the other hand ${f2(end(d2.head))}`);
  check('a dive bends far less than a jump', end(d1.head) < one.turned * .35, `${f2(end(d1.head))} for a jump's ${f2(one.turned)}`);
  // a pound: crouch pressed in the air
  const pound = o => { const m = bodyOf(o), pos = [], said = []; let on = false; for (let i = 0; i < 200; i++) { m.update(DT, FLAT, { move: on ? SOUTH : NONE, jumpPressed: i === 10, crouch: i >= 40 && i < 44 }); if (m.trick === 'slam') { on = true; if (!m.onGround) { pos.push(m.x, m.y); said.push(m.rigState().steer); } } } return { pos, said }; };
  const p = pound(ACON);
  check('a pound goes straight down, the stick or not, and says nothing of steering', p.pos.length > 10 && p.pos.every((v, i) => v === p.pos[i % 2]) && p.said.every(v => v === undefined), `${p.pos.length / 2} steps of it at (${f1(p.pos[0])}, ${f1(p.pos[1])})`);
  check('the shares are the table\'s, and a game may change them', E.Mover.STEER.long === .3 && E.Mover.STEER.dive === .15 && E.Mover.STEER.slam === 0 && bodyOf(ON)._asK() === 1 && bodyOf(ON)._asK('triple') === .6);
}

console.log('9. as ever');
{
  // two tops 12 high, 40 apart: a jump at the edge leaps for the far one, the stick thrown across as it flies
  const GAP = mapOf(field(16, ...Array(8).fill('a'.repeat(13) + '...' + 'a'.repeat(12)))), far = 16 * 16;
  const leap = o => { let leapt = false; const m = bodyOf(Object.assign({ x: 150, y: 320, z: 12 }, o)), pos = []; for (let i = 0; i < 240; i++) { m.update(DT, GAP, { move: leapt ? SOUTH : EAST, jumpPressed: !m._p && m.x > 13 * 16 - 9 && !!(m._p = i) }); if (m._leap) leapt = true; pos.push(m.x, m.y, m.z, m.facing); } return { leapt, pos, m }; };
  const a = leap({}), b = leap(ON);
  check('a leap over a gap lands where it did, step for step, whatever the stick does', a.leapt && b.leapt && same(a.pos, b.pos) && b.m.x > far && b.m.z === 12, `at x ${f1(b.m.x)} (the far top starts at ${far})`);
}

console.log('10. game time');
{
  const at = (dt, air, opt) => fly(ON, air, Object.assign({ dt }, opt));
  const cases = [[{ move: SOUTH, sprint: true }, {}], [{ move: NONE }, RUN], [{ move: WEST }, RUN]];
  const d = cases.map(([air, opt]) => { const a = at(DT, air, opt), b = at(DT / 2, air, opt); return Math.hypot(a.dx - b.dx, a.dy - b.dy); });
  check('the same flight at 120 and at 240 steps a second comes down in the same place', d.every(v => v < 1.5), `apart by ${d.map(f2).join(', ')}`);
}

console.log('11. an analog body');
{
  const AN = { analog: true, airSteer: true }, a = fly(AN, { move: EAST, sprint: 1 }, { runUp: { move: EAST, sprint: 1 }, lead: 240 }), a0 = fly({ analog: true }, { move: EAST, sprint: 1 }, { runUp: { move: EAST, sprint: 1 }, lead: 240 });
  check('a sprint\'s jump keeps its speed', a.v0 > 110 && near(a.vEnd, a.v0, .01) && a0.vEnd < a0.v0 - 20, `it leaves at ${f1(a.v0)} and lands at ${f1(a.vEnd)}; without airSteer at ${f1(a0.vEnd)}`);
  const s = fly(AN, { move: SOUTH }, { runUp: { move: EAST }, lead: 240 }), k = Math.round(.1 / DT);
  check('its facing comes round at airTurn too, and its state says steer', near(s.face[k] - s.face[0], 6 * k * DT, .08) && s.steer[0] > 1.3 && s.steer.every(Number.isFinite), `${f2(s.face[k] - s.face[0])} in a tenth of a second, steer ${f2(s.steer[0])} at first`);
  const L = { x: 400, y: 320 }, lk = fly(Object.assign({ lock: L }, AN), { move: SOUTH }, { runUp: { move: EAST }, lead: 120 });
  check('locked onto a thing it keeps its face to it in the air, and steer is the stick from there', lk.face.every((f, i) => near(f, Math.atan2(L.y - lk.pos[i * 3 + 1], L.x - lk.pos[i * 3]), .12)) && lk.steer[lk.steer.length - 1] > 1, `facing ${f2(lk.face[lk.face.length - 1])} at the landing, steer ${f2(lk.steer[lk.steer.length - 1])}`);
}

console.log('12. with the bonk');
{
  // a wall 100 high across its way; a jump out of a sprint 40 short of it
  const WALL = new E.TileMap({ rows: FIELD.map(() => row('.'.repeat(30) + '####')), legend: { '#': 1 }, types: { 1: { h: 100 } } }), face = 30 * 16 - 5;
  const into = o => { const m = bodyOf(Object.assign({ x: face - 40 - 125, y: 320 }, o)); let jumped = -1, said = null, sp = 0; for (let i = 0; i < 300; i++) { const jp = jumped < 0 && m.x >= face - 40; if (jp) jumped = i; const was = speed(m); m.update(DT, WALL, { move: EAST, sprint: true, jumpPressed: jp }); if (m.bonking && !said) { said = m.bonking; sp = was; } } return { said, sp, m }; };
  const a = into({ bonk: true, airSteer: true }), b = into({ bonk: true });
  check('a sprint\'s jump into a wall still has a sprint\'s speed there, and bonks off it', a.said === 'back' && near(a.sp, 125, .01), `it meets the wall at ${f1(a.sp)} and is thrown back`);
  check('without airSteer it has slowed to a run\'s by then, and only stops, as it did', b.said === null && near(b.m.x, face, .01), `it stops at the wall (x ${f1(b.m.x)})`);
}

console.log('13. random input');
{
  const rows = field(8, ...Array(10).fill('.'.repeat(8) + 'aaaa' + '....' + 'bbbb' + '..' + 'aa' + '......' + '####'));
  const once = (seed, o, watch) => {
    let s = seed; const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; let c = {}, bad = 0, sum = 0, fast = 0, said = 0;
    const m = bodyOf(Object.assign({ x: 60, y: 200 }, o)), map = mapOf(rows);
    for (let i = 0; i < 20000; i++) {
      if (i % 20 === 0) { const a = rnd() * 6.283; c = { move: rnd() < .2 ? [0, 0] : [Math.cos(a), Math.sin(a)], jumpPressed: rnd() < .5, sprint: rnd() < .5, crouch: rnd() < .08 }; } else c = Object.assign({}, c, { jumpPressed: false });
      const air = !m.onGround, sp = speed(m); m.update(DT, map, c);
      if (watch && air && !m.onGround && speed(m) > Math.max(sp, m.run) + 1e-6) fast++;
      const st = m.rigState().steer; if (st !== undefined) { said++; if (!Number.isFinite(st) || m.onGround) bad++; }
      if (![m.x, m.y, m.z, m.vx, m.vy, m.vz, m.facing].every(Number.isFinite)) bad++; sum = (sum * 31 + Math.round(m.x * 100) + Math.round(m.y * 100) * 7 + Math.round(m.z * 100) * 13) % 2147483647;
      if (m.inHazard) m.respawn();
    }
    return { bad, sum, fast, said };
  };
  for (const [o, watch] of [[{ airSteer: true }, true], [{ airSteer: true, analog: true, ledge: true }, false], [{ airSteer: true, acrobatics: true, climbAny: true, glide: true, staminaMax: 100, lively: true }, false], [{ airSteer: true, acrobatics: true, analog: true, cut: .45, grab: true, swim: true }, false]]) {
    const a = once(5, o, watch), b = once(5, o, watch);
    check(`${JSON.stringify(o)}: 20000 steps`, !a.bad && a.sum === b.sum && !a.fast && a.said > 200, `numbers that are none ${a.bad}, the same run twice ${a.sum === b.sum}${watch ? `, steps the air sped it up past a run or what it had ${a.fast}` : ''}, steps its state said steer ${a.said}`);
  }
}

check('the engine warned of nothing', !warns.length, warns.slice(0, 3).join(' | '));
console.log(problems.length ? `\nmover-air: ${problems.length} FAILED\n  ` + problems.join('\n  ') : '\nmover-air: all passed');
process.exit(problems.length ? 1 : 0);
