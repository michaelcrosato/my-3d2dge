// Slopes in the ground views (E.TileMap, section 13c; E.Body's step, section 17; E.FlowField, section 14; the Mover's word
// of them, section 17w): a wall type with slope is a hill's cell, each case
// scripted with no browser, at the engine's own 120 steps a second.
//   1. a map with no slope is what it was: no word of one, and the heights it gives
//   2. heights: a slope's top rises to the side it names, in one line; a hill's cells meet with no step; topAt, slopeAt
//   3. a body walks a hill on its feet: up, over and down with no step in the air, at 120 and at 240 steps a second,
//      its feet at the hill's own height
//   4. a hill's flanks and its back stop it like a wall; where a flank is under a step it steps on
//   5. off a hill's head, where it ends in a drop, and off a flank from its top, it falls
//   6. a jump comes down on the slope, at its height there
//   7. sight follows the slope: over the crest it sees, through the hill it does not
//   8. ahead of a body a hill is no ledge, no gap and no drop, and no wall; a flank is a wall and a
//      ledge, gripped at its edge, but for one lower than a ledge, however high the slope goes on behind it
//   9. a flow field goes up and over a hill by its foot and its head, not by its flanks; a block as high has no way up
//  10. a solid shape finds no footing on a slope
//  11. the Mover: it walks, runs and sprints a hill on its feet; its rig's state says grade and camber
//      on a slope and nothing of them on the level; a roll goes up and down the ground; no ledge is climbed and no gap
//      leapt on a hill; a wall at a slope's head is climbed from partway up it, never under the ground
//  12. its block draws in every view, to each side: a top from straight above, flanks from the side
//  13. random input over hills: every number a number, never under the ground, the same run twice
// Usage: node tools/moves/slopes.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load, ownViews } from '../engine-lib.mjs';

const warns = [], quiet = { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) };
const E = ownViews(load({ modules: [], console: quiet }));
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), near = (a, b, e = 1e-6) => Math.abs(a - b) <= e;
const W = 40, row = (s = '') => s + '.'.repeat(W - s.length);
// a hill running east in rows 6 to 12: its foot at x 160, two cells up (0 to 12, 12 to 24), a top of three cells, two
// cells down, its far foot at x 272. Y is the hill's middle row; the row above it (5) and below it (13) are floor
const TYPES = { 1: { h: 12, slope: 'e' }, 2: { h: 24, h0: 12, slope: 'e' }, 3: { h: 24 }, 4: { h: 24, h0: 12, slope: 'w' }, 5: { h: 12, slope: 'w' }, 6: { h: 16, slope: 'n' }, 7: { h: 16, slope: 's' }, 8: { h: 24 } };
const LEGEND = { a: 1, b: 2, P: 3, c: 4, d: 5, n: 6, s: 7, '#': 8, e: 9, f: 10 };
const HILL = Array.from({ length: 20 }, (_, y) => y >= 6 && y <= 12 ? row('.'.repeat(10) + 'ab' + 'PPP' + 'cd') : row()), Y = 152;
const mapOf = (E, rows, types = TYPES) => new E.TileMap({ rows, legend: LEGEND, types });
const hillZ = x => x < 160 ? 0 : x < 192 ? (x - 160) * .75 : x <= 240 ? 24 : x < 272 ? (272 - x) * .75 : 0;
/** push a body along at a set speed: each step's place, and the steps it was in the air */
function push(E, map, o, vx, vy, steps, dt = DT) {
  const b = new E.Body(Object.assign({ x: 120, y: Y, r: 5 }, o)), R = { b, air: 0, off: 0, hit: 0, top: 0 };
  for (let i = 0; i < steps; i++) { b.vx = vx; b.vy = vy; b.update(dt, map); if (!b.onGround) R.air++; if (b.hitWall) R.hit++; R.top = Math.max(R.top, b.z); R.off = Math.max(R.off, Math.abs(b.z - map.heightAt(b.x, b.y))); }
  return R;
}

{
  const hill = mapOf(E, HILL);

  console.log('1. a map with no slope');
  {
    const BOX = { 3: { h: 24 } }, flat = mapOf(E, HILL.map(r => r.replace(/[abcd]/g, 'P')), BOX);
    check('has no word of one, and gives the heights it gave', flat.slopes === false && flat.heightAt(170, Y) === 24 && flat.groundAt(170, Y, 5) === 24 && flat.slopeAt(170, Y).join() === '0,0' && flat.topAt(10, 9, 170, Y) === 24 && flat.heightAt(100, Y) === 0);
    check('and a map with one says so', hill.slopes === true);
    const late = mapOf(E, HILL.map(r => r.replace(/[abcd]/g, 'P')), { 3: { h: 24 } }); const before = late.slopes; late.types[9] = { h: 10, slope: 'e', top: '#888', side: '#666' }; late.set(2, 2, 9);
    check('a slope type put on the map later counts from then', before === false && late.slopes === true && near(late.heightAt(40, 40), 5));
  }

  console.log('2. heights');
  {
    const xs = [150, 160, 164, 176, 184, 191.99, 192, 216, 240, 248, 264, 271, 272, 280];
    check('a hill\'s top rises in one line, and its cells meet with no step', xs.every(x => near(hill.heightAt(x, Y), hillZ(x), .01)), xs.map(x => `${x}: ${f1(hill.heightAt(x, Y))}`).join(' '));
    const four = mapOf(E, [row(), row('.a..d..n..s'), row()]), at = (cx, dx, dy) => four.heightAt(cx * 16 + 8 + dx * 7.99, 24 + dy * 7.99);
    check('each rises to the side it names: east, west, north, south', at(1, 1, 0) > 11.9 && at(1, -1, 0) < .1 && at(4, -1, 0) > 11.9 && at(4, 1, 0) < .1 && at(7, 0, -1) > 15.9 && at(7, 0, 1) < .1 && at(10, 0, 1) > 15.9 && at(10, 0, -1) < .1);
    check('slopeAt is the ground\'s rise over run eastward and southward', four.slopeAt(24, 24).join() === '0.75,0' && four.slopeAt(72, 24).join() === '-0.75,0' && four.slopeAt(120, 24).join() === '0,-1' && four.slopeAt(168, 24).join() === '0,1' && four.slopeAt(8, 24).join() === '0,0');
    check('topAt is a cell\'s top under a point, taken at the cell\'s nearest point', near(hill.topAt(10, 9, 168, Y), 6) && near(hill.topAt(10, 9, 150, Y), 0) && near(hill.topAt(10, 9, 200, Y), 12) && hill.topAt(13, 9, 0, 0) === 24 && hill.topAt(2, 2, 0, 0) === 0 && hill.topAt(-1, 0, 0, 0) === 1e9);
    check('height is still a cell\'s highest point', hill.height(10, 9) === 12 && hill.height(11, 9) === 24);
  }

  console.log('3. a body walks a hill on its feet');
  for (const [name, v, dt] of [['a walk', 50, DT], ['a run', 85, DT], ['a sprint', 125, DT], ['a sprint at 240 steps a second', 125, DT / 2], ['back the other way', -85, DT]]) {
    const R = push(E, hill, v < 0 ? { x: 310 } : {}, v, 0, Math.round(230 / Math.abs(v) / dt), dt);
    check(`${name}: up, over and down with no step in the air, its feet at the hill's height`, R.air === 0 && R.top === 24 && R.off < 1e-9 && (v > 0 ? R.b.x > 300 : R.b.x < 130) && R.b.z === 0 && R.hit === 0, `steps in the air ${R.air}, highest ${f1(R.top)}, off the ground's height by ${R.off.toExponential(1)} at the most`);
  }
  {
    const R = push(E, hill, { x: 170, y: Y, z: hillZ(170) }, 0, 60, 60), steep = mapOf(E, [row(), row('..aPPPPPPP'), row()], { 1: { h: 48, slope: 'e' }, 3: { h: 48 } }), S = push(E, steep, { x: 20, y: 24 }, 85, 0, 120);
    check('along a slope, across its rise, it keeps its height', R.air === 0 && near(R.b.z, hillZ(170)) && R.b.y > 180, `z ${f2(R.b.z)}`);
    check('a steep slope is walked as a gentle one is, at any speed (how steep a hill may be walked is not its matter)', S.air === 0 && S.top > 47.9 && S.off < 1e-9 && push(E, steep, { x: 20, y: 24 }, 400, 0, 12).top > 40, `a rise of 3 to 1: to ${f1(S.top)} up with ${S.air} steps in the air`);
    { // down a steep one, fast: its feet stay on it (a step down it is more than a step)
      const down = mapOf(E, [row(), row('PPPdef'), row()], { 3: { h: 96 }, 5: { h: 96, h0: 48, slope: 'w' }, 9: { h: 48, slope: 'w' }, 10: { h: 0 } }), R = [85, 125, 260].map(v => push(E, down, { x: 40, y: 24, z: 96 }, v, 0, Math.round(60 / v / DT)));
      check('down a steep slope it keeps its feet on it, at a run, a sprint and faster', R.every(r => r.air === 0 && r.off < 1e-9 && r.b.z < 30 && r.hit === 0), `a fall of 3 to 1 at 85, 125 and 260: steps in the air ${R.map(r => r.air).join(', ')}`);
    }
  }

  console.log('4. its flanks and its back');
  {
    const flank = push(E, hill, { x: 184, y: 230 }, 0, -85, 120), foot = push(E, hill, { x: 161.5, y: 230 }, 0, -85, 120), back = push(E, mapOf(E, [row(), row('..a'), row()]), { x: 80, y: 24 }, -85, 0, 120);
    check('a flank stops it where it stands over its step', flank.b.y >= 208 + 5 - 1e-6 && flank.b.z === 0 && flank.hit > 50, `it stands at y ${f1(flank.b.y)} (the flank is at 208, ${f1(hill.heightAt(184, 207))} high there)`);
    check('near the hill\'s foot, where the flank is under a step, it steps on', foot.b.y < 200 && near(foot.b.z, hill.heightAt(foot.b.x, foot.b.y)) && foot.b.z > .5, `on it at y ${f1(foot.b.y)}, ${f2(foot.b.z)} up`);
    check('a slope\'s back stops it', back.b.x >= 48 + 5 - 1e-6 && back.b.z === 0 && back.hit > 50, `it stands at x ${f1(back.b.x)} (the back is at 48)`);
  }

  console.log('5. off a hill');
  {
    const ramp = mapOf(E, [row(), row('..ab'), row()]), R = push(E, ramp, { x: 20, y: 24 }, 85, 0, 200), F = push(E, hill, { x: 216, y: Y, z: 24 }, 0, 85, 150);
    check('off its head, where it ends in a drop, it falls', R.top > 23.9 && R.air > 15 && R.b.z === 0 && R.b.x > 70, `to ${f1(R.top)} up, then ${R.air} steps in the air`);
    check('off its top over a flank it falls', F.air > 15 && F.b.z === 0 && F.b.y > 215, `${F.air} steps in the air`);
  }

  console.log('6. a jump comes down on the slope');
  {
    const b = new E.Body({ x: 150, y: Y, r: 5, gravity: 700 }); b.vz = 220; b.onGround = false; let landed = -1, z = 0;
    for (let i = 0; i < 200 && landed < 0; i++) { b.vx = 60; b.update(DT, hill); if (b.landed) { landed = i; z = b.z; } }
    check('at the hill\'s height there, and on its feet', landed > 20 && z > 3 && near(z, hill.heightAt(b.x, b.y)) && b.onGround, `it lands at x ${f1(b.x)}, ${f2(z)} up`);
  }

  console.log('7. sight');
  {
    const eye = { x: 120, y: Y, z: 0 }, onTop = { x: 216, y: Y, z: 24 }, behind = { x: 300, y: Y, z: 0 };
    const low = hill.ray(eye, onTop, { eye: 2, target: 2 });
    check('over the crest it sees: a guard at the foot sees a body on the top', hill.sight(eye, onTop) && hill.ray(eye, onTop, { eye: 30, target: 22 }).clear);
    check('through the hill it does not: nor a body low on the floor behind it', !hill.sight(eye, behind, { target: 4 }) && hill.sight(eye, behind, { eye: 100, target: 4 }) && !low.clear && near(low.z, hill.heightAt(low.x, low.y), .01) && low.x > 160 && low.x < 192, `a low line meets the slope at x ${f1(low.x)}, ${f1(low.z)} up`);
    check('from the top it sees down both sides', hill.sight(onTop, eye) && hill.sight(onTop, behind));
    check('a jump\'s arc over the crest is clear, and one through the slope is not', hill.arcClear({ x: 150, y: Y, z: 0 }, { x: 200, y: Y, z: 24 }, 20) && !hill.arcClear({ x: 150, y: Y, z: 0 }, { x: 180, y: Y, z: 0 }, 2));
  }

  console.log('8. ahead of a body');
  {
    const foot = { x: 150, y: Y, z: 0, r: 5 }, mid = { x: 176, y: Y, z: 12, r: 5 }, top = { x: 232, y: Y, z: 24, r: 5 }, side = { x: 184, y: 216, z: 0, r: 5 };
    check('a hill is no ledge to climb, from its foot or on it', hill.ledge(foot, 0) === null && hill.ledge(mid, 0) === null && hill.ledge(mid, Math.PI) === null);
    check('no gap to leap and no drop, down it from the top', hill.landing(top, 0) === null && hill.drop(top, 0, { reach: 30 }) === null && hill.drop(mid, Math.PI, { reach: 30 }) === null);
    const L = hill.ledge(side, -Math.PI / 2);
    check('a flank is a ledge to climb, onto the slope at its height there', !!L && near(L.z, hill.heightAt(L.x, L.y)) && L.rise > 10 && L.y < 208, L ? `a rise of ${f1(L.rise)} onto (${f1(L.x)}, ${f1(L.y)})` : 'none');
    // the hill's south flank, under 4 high west of x 165 and going on up east behind its edge: from south of it, looking north and to each side
    const low = [162.5, 162, 161].map(x => hill.ledge({ x, y: 216, z: 0, r: 5 }, -Math.PI / 2)), hi = hill.ledge({ x: 172, y: 216, z: 0, r: 5 }, -Math.PI / 2);
    check('a flank lower than a ledge (4) is none, though the slope goes on up behind its edge; a higher one is gripped at that edge', low.every(q => q === null) && !!hi && near(hi.edge[1], 208, .05), `${low.map(q => q ? `gripped at ${f1(q.edge[0])}, ${f1(q.edge[1])}` : 'none').join('; ')}; ${hi ? `at ${f1(hi.edge[1])}` : 'none'}`);
    const D = hill.drop({ x: 216, y: 200, z: 24, r: 5 }, Math.PI / 2);
    check('and off the top over a flank there is a drop', !!D && near(D.fall, 24), D ? `a fall of ${f1(D.fall)}` : 'none');
    if (hill.wall) {
      const Wl = hill.wall(side, -Math.PI / 2, { reach: 14 });
      check('a hill is no wall ahead; its flank is one, as high as the slope there', hill.wall(foot, 0, { reach: 14 }) === null && hill.wall(mid, 0, { reach: 14 }) === null && hill.wall(top, 0, { reach: 14 }) === null && !!Wl && near(Wl.top, hill.heightAt(184, 207.9), .2) && Wl.ny === 1, Wl ? `the flank's top there ${f1(Wl.top)}` : 'none');
    }
  }

  console.log('9. a flow field');
  {
    const at = (map, o) => { const f = new E.FlowField(map, o); f.update(216, Y); return f; }, i = (cx, cy) => cy * W + cx;
    const f = at(hill), block = at(mapOf(E, HILL.map(r => r.replace(/[abcd]/g, 'P'))));
    check('goes up a hill by its foot and over it', f.d[i(13, 9)] === 0 && f.d[i(11, 9)] === 2 && f.d[i(10, 9)] === 3 && f.d[i(9, 9)] === 4 && f.d[i(17, 9)] === 4 && f.d[i(2, 9)] === 11, `from the west floor ${f.d[i(2, 9)]} cells, from the east ${f.d[i(17, 9)]}`);
    check('not by its flanks: from beside it the way is round to its foot', f.d[i(11, 5)] === f.d[i(9, 5)] + 2 && f.d[i(11, 5)] > 6, `from the floor north of the slope ${f.d[i(11, 5)]} cells`);
    check('a block as high has no way up', block.d[i(2, 9)] > 1e8);
    check('two slopes side by side are linked', f.d[i(10, 8)] === 4 && f.d[i(10, 10)] === 4);
  }

  console.log('10. a solid shape');
  {
    const m = mapOf(E, HILL), s = m.solid('crate', 120, Y, 0);
    check('finds no footing on a slope, at its foot or on its top beside one', m.solidFits(s, 130, Y) === true && m.solidFits(s, 148, Y) === true && m.solidFits(s, 156, Y) === false && m.solidFits(s, 172, Y) === false && m.solidFits(s, 216, Y, 24) === true && m.solidFits(s, 188, Y, 24) === false);
  }

  console.log('11. the Mover');
  const mover = (o, x = 120, y = Y, z = 0) => new E.Mover(Object.assign({ x, y, z, r: 5 }, o));
  for (const [name, ctl, o] of [['a walk', { move: [.5, 0] }, {}], ['a run', { move: [1, 0] }, {}], ['a sprint', { move: [1, 0], sprint: true }, {}], ['an analog body\'s run', { move: [1, 0] }, { analog: true }], ['a body with every part on', { move: [1, 0], sprint: true }, { acrobatics: true, ledge: true, lively: true, analog: true, bonk: true }]]) {
    const m = mover(o); let air = 0, acts = 0, off = 0, top = 0;
    for (let i = 0; i < 700 && m.x < 300; i++) { m.update(DT, hill, ctl); if (!m.onGround) air++; if (m.action) acts++; top = Math.max(top, m.z); off = Math.max(off, Math.abs(m.z - hill.heightAt(m.x, m.y))); }
    check(`${name} goes up, over and down on its feet`, m.x >= 300 && air === 0 && acts === 0 && top === 24 && off < 1e-9 && !m.bonking, `steps in the air ${air}, actions ${acts}, highest ${f1(top)}`);
  }
  {
    const up = mover({}, 150); for (let i = 0; i < 40; i++) up.update(DT, hill, { move: [1, 0] });
    const dn = mover({}, 250, Y, 16.5); for (let i = 0; i < 6; i++) dn.update(DT, hill, { move: [1, 0] });
    const ac = mover({}, 176, Y, 12); for (let i = 0; i < 30; i++) ac.update(DT, hill, { move: [0, 1] });
    const lv = mover({}, 100); for (let i = 0; i < 20; i++) lv.update(DT, hill, { move: [1, 0] });
    const U = up.rigState(), Dn = dn.rigState(), A = ac.rigState(), Lv = lv.rigState();
    check('its rig\'s state says grade: + uphill, - downhill', up.onGround && near(U.grade, .75) && near(U.camber, 0) && dn.onGround && near(Dn.grade, -.75), `${f2(U.grade)} going up, ${f2(Dn.grade)} going down`);
    check('and camber: + where the ground rises toward its right hand', ac.onGround && near(A.grade, 0, 1e-9) && near(A.camber, -.75), `facing south across a hill that rises east (to its left): ${f2(A.camber)}`);
    const jp = mover({}, 170, Y, hillZ(170)); jp.update(DT, hill, { jumpPressed: true }); jp.update(DT, hill, {});
    check('on the level, in the air and on a map with no slope there is no word of either', !('grade' in Lv) && !('camber' in Lv) && !jp.onGround && !('grade' in jp.rigState()) && !('grade' in mover({}, 120).rigState()));
  }
  {
    const rollAt = (x, dir) => { const m = mover({}, x, Y, hillZ(x)); m.update(DT, hill, {}); m.dodge(dir); let off = 0, n = 0; for (let i = 0; i < 120 && (i === 0 || m.action); i++) { m.update(DT, hill, {}); off = Math.max(off, Math.abs(m.z - hill.heightAt(m.x, m.y))); n++; } return { m, off, n }; };
    const u = rollAt(162, 0), d = rollAt(188, Math.PI);
    check('a roll goes up the ground and down it, and ends on its feet on it', u.m.x > 180 && u.off < .01 && u.m.onGround && d.m.x < 172 && d.off < .01 && d.m.onGround, `up: to x ${f1(u.m.x)}, ${f1(u.m.z)} up; down: to x ${f1(d.m.x)}, ${f1(d.m.z)} up; off the ground by ${f2(Math.max(u.off, d.off))} at the most`);
    // a block 40 high at the head of a slope of 16 (x 160 to 176), climbed from partway up it
    const deep = [162, 166, 170].map(x => { const map = new E.TileMap({ rows: HILL.map((r, y) => y >= 6 && y <= 12 ? row('.'.repeat(10) + 'a###') : row()), legend: { a: 1, '#': 2 }, types: { 1: { h: 16, slope: 'e' }, 2: { h: 40 } } }), m = new E.Mover({ x, y: Y, z: x - 160, r: 5 }); let under = 0, act = ''; for (let i = 0; i < 160; i++) { m.update(DT, map, { move: i < 4 ? [1, 0] : [0, 0], jumpPressed: i === 2 }); if (m.action) act = m.action.name; if (m.x < 176) under = Math.max(under, map.heightAt(m.x, m.y) - m.z); } return [act, under, m.z]; });
    check('a wall at a slope\'s head is climbed from partway up the slope, up the ground to it and never under it', deep.every(d => d[0] === 'climbUp' && d[1] < .5 && d[2] === 40), deep.map(d => `${d[0] || 'no climb'}, ${f1(d[1])} under at the most, up at ${d[2]}`).join('; '));
    const j = mover({}, 150); let acts = new Set(), leapt = false; for (let i = 0; i < 200; i++) { j.update(DT, hill, { move: [1, 0], jumpPressed: i === 10 || i === 90 }); if (j.action) acts.add(j.action.name); if (j._leap) leapt = true; }
    check('a jump at a hill\'s foot and one on its top are jumps: no ledge climbed, no gap leapt', ![...acts].some(a => a !== 'roll') && !leapt && j.x > 250, `it ends at x ${f1(j.x)}${acts.size ? ', with a landing ' + [...acts].join() : ''}`);
  }

  console.log('12. its block draws');
  {
    const four = mapOf(E, [row(), row('.a..d..n..s'), row('.aP'), row()], Object.assign({}, TYPES, { 1: { h: 12, slope: 'e', top: '#5a8a3a', side: '#7a5a3a', roof: 'plain' }, 5: { h: 12, slope: 'w', top: '#5a8a3a', side: '#7a5a3a' }, 6: { h: 16, slope: 'n', top: '#5a8a3a', side: '#7a5a3a', face: 'none' }, 7: { h: 16, slope: 's', top: '#5a8a3a', side: '#7a5a3a' }, 3: { h: 24, top: '#888', side: '#666' } }));
    let bad = [], seen = 0;
    for (const name of ['iso', 'steep', 'topdown', 'low']) for (const [cx, cy] of [[1, 1], [4, 1], [7, 1], [10, 1], [1, 2]]) {
      let n = 0, x0 = 1e9, x1 = -1e9; const g = { set fillStyle(v) { this.c = v; }, get fillStyle() { return this.c; }, fillRect(x, y, w) { n += w > 0 ? 1 : 0; x0 = Math.min(x0, x); x1 = Math.max(x1, x + w); } };
      const view = E.VIEWS[name], r = { view, ix: 0, iy: 0, w: (x, y, z) => view.p(x, y, z), _faceMat: () => '#000', _infoCol: () => '#000' };
      try { four._wedge(g, r, cx, cy, four.types[four.cell(cx, cy)]); if (!(n > 5) || !(x1 - x0 > 8)) bad.push(`${name} ${cx},${cy}: ${n} spans`); else seen++; } catch (e) { bad.push(`${name} ${cx},${cy}: ${e.message}`); }
    }
    check('in every view, to each side, beside a wall and alone', !bad.length && seen === 20, bad.slice(0, 3).join('; ') || `${seen} blocks drawn`);
    const k = (name, cx) => { let n = 0; const g = { set fillStyle(v) {}, fillRect() { n++; } }, view = E.VIEWS[name]; four._wedge(g, { view, ix: 0, iy: 0, w: (x, y, z) => view.p(x, y, z), _faceMat: () => '#000', _infoCol: () => '#000' }, cx, 1, four.types[four.cell(cx, 1)]); return n; };
    check('a top with its flanks from the side takes more drawing than its top alone', k('steep', 10) > 0 && k('iso', 1) > 0);
  }

  console.log('13. random input over hills');
  {
    const rows = Array.from({ length: 24 }, (_, y) => y % 8 >= 2 && y % 8 <= 5 ? row('....ab' + 'PP' + 'cd' + '...n....a##' + '..d') : y % 8 === 6 ? row('...........s') : row());
    const once = seed => {
      let s = seed; const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; const map = mapOf(E, rows); let bad = 0, under = 0, sum = 0, hi = 0;
      const m = new E.Mover({ x: 40, y: 40, r: 5, acrobatics: true, ledge: true }); let c = {};
      for (let i = 0; i < 20000; i++) {
        if (i % 20 === 0) { const a = rnd() * 6.283; c = { move: rnd() < .15 ? [0, 0] : [Math.cos(a), Math.sin(a)], jumpPressed: rnd() < .4, sprint: rnd() < .5, crouch: rnd() < .06 }; } else c = Object.assign({}, c, { jumpPressed: false });
        m.update(DT, map, c); if (i % 701 === 0) m.dodge(rnd() * 6.283);
        if (![m.x, m.y, m.z, m.vx, m.vy, m.vz].every(Number.isFinite)) bad++; if (!m.action && !m.hanging && m.z < map.heightAt(m.x, m.y) - 2.5 && map.cell(Math.floor(m.x / 16), Math.floor(m.y / 16)) > 0 && map._slope(Math.floor(m.x / 16), Math.floor(m.y / 16))) under++;
        hi = Math.max(hi, m.onGround ? m.z : 0); sum = (sum * 31 + Math.round(m.x * 100) + Math.round(m.y * 100) * 7 + Math.round(m.z * 100) * 13) % 2147483647; if (m.inHazard) m.respawn();
      }
      return { bad, under, sum, hi };
    };
    const a = once(21), b = once(21);
    check('20000 steps: every number a number, never under a slope\'s top, the same run twice', !a.bad && !a.under && a.sum === b.sum && a.hi >= 16, `numbers that are none ${a.bad}, steps under a slope ${a.under}, the same run twice ${a.sum === b.sum}, the highest it stood ${f1(a.hi)}`);
  }
}

check('the engine warned of nothing', !warns.length, warns.slice(0, 3).join(' | '));
console.log(problems.length ? `\nslopes: ${problems.length} FAILED\n  ` + problems.join('\n  ') : '\nslopes: all passed');
process.exit(problems.length ? 1 : 0);
