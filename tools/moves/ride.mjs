// The riding suite (engine/my-3d2dge.js, section 21g: map.moveSolid, and body.riding on E.Body and E.Mover): a solid
// shape that moves (a raft, a lift, a turntable) and the bodies of the ground views that stand on it, each case
// scripted with no browser, at the engine's own 120 steps a second.
//   The map:
//   1. map.moveSolid: the solid placed anew as map.solid placed it, the same object; what is left out stays; { facing }
//      turns it; moved; the map's version stays; ground, height and walls read it where it is
//   1b. a solid nowhere near a point is passed over early, and that changes no answer: height, ground and push as its own box says them, round solids of
//      many sizes and turns, at their corners too
//   A plain body (E.Body):
//   2. carried along: at the same spot of a raft that goes straight and round a path, on the ground every step
//   3. up and down at any speed: a lift at 60 and at 600 a second, down faster than a fall
//   4. round: a turntable takes it round its middle, with its facing and its speed; a shape that swings round its
//      placing point
//   5. what is not carried: a body in the air over it, on the floor beside it (pushed), under a high one, in someone's
//      hands, on another solid
//   6. riding: the solid under its feet, on a still one too; null on the floor, in the air, off its edge
//   7. the speed kept in the air: a hop off a moving raft comes down on the spot it left; none off a still one; none
//      off a solid put somewhere else at once
//   The ground views' hero (E.Mover):
//   8. standing: at rest on a moving raft, the figure as on a still one
//   9. walking: over a moving raft as over a still one; on a turntable its facing turns with it
//  10. jumping: straight up comes down on the same spot, as high as ever; steered in the air as off a still one
//  11. off the edge: it falls with the raft's speed and the raft goes on without it
//  12. the last safe spot: never on a solid that moves; respawn() takes it back to firm ground
//  13. a lift: no fall is counted for a ride down, and a fall off a raised lift counts from where it stood
//  14. deep water: on a low raft it is in no hazard, and off its edge it is; a swimmer rides dry, swims, and boards
//  15. in a moving solid's way: pushed aside, never inside it and not carried
//  16. a roll on a moving raft goes as on a still one, and stops at a wall the raft passes
//  17. its hands: a thing on the raft rides, is carried over the head, and rides again set down
//  18. the figure: every joint a number on a raft that moves, rises and turns
//   Both:
//  19. a game that moves no solid goes as it did: the same run with map.moveSolid called and the solids left in place
//  20. random input on rafts, lifts and turntables over land and water, with every option on: no error, no number that
//      isn't one, riding always the solid under the feet; the same seed gives the same run
// Usage: node tools/moves/ride.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load({ modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), near = (a, b, e = 1e-6) => Math.abs(a - b) <= e;
const rng = seed => { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const first = (R, f) => R.log.find(f), last = R => R.log[R.log.length - 1];

// the test's own shapes: a low raft (48 square, 2 high), a lift's deck (8 high), a plank to turn (60 by 20), an arm that
// swings round its placing point, a block too high to step onto
E.SHAPES.raft = { parts: [['box', 'oak', [0, 0, 0], [48, 48, 2]]] };
E.SHAPES.deck = { parts: [['box', 'oak', [0, 0, 0], [48, 48, 8]]] };
E.SHAPES.plank = { parts: [['box', 'oak', [0, 0, 0], [60, 20, 8]]] };
E.SHAPES.arm = { parts: [['box', 'oak', [30, 0, 0], [40, 12, 6]]] };
E.SHAPES.block = { parts: [['box', 'oak', [0, 0, 0], [32, 32, 24]]] };

const TYPES = { 1: { h: 48 } }, LEGEND = { '#': 1, '@': 'hero', '~': { floor: 'water', block: true } };
const flat = (w = 40, h = 30) => new E.TileMap({ w, h });
const rows = (mid, n = 9, w = 40) => Array.from({ length: n }, (_, i) => (i === (n >> 1) ? mid : mid.replace('@', '.')).padEnd(w, '.'));
const LAKE = rows('..@..' + '~'.repeat(25));          // firm ground to x 80, deep water from x 80 to 480, y 0 to 144; the hero at (40, 72)
const WALLED = rows('..@.........#');                 // a wall 48 high at x 192 to 208
const tiles = r => new E.TileMap({ rows: r, legend: LEGEND, types: TYPES });

console.log('\nMoving solids and their riders (engine/my-3d2dge.js, section 21g)\n');

// ---------------------------------------------------------------------------------------------------------------
console.log('1. map.moveSolid');
{
  const map = flat(), v0 = map.version, o = { facing: 0 }, s = map.solid('plank', 100, 80, 0, o), v1 = map.version;
  o.facing = 1;   // (the caller's own object, changed afterwards)
  check('map.solid keeps how it was placed: where, its options (a copy), moved false', s.px === 100 && s.py === 80 && s.o.facing === 0 && s.moved === false && v1 === v0 + 1);
  check('moved to where it stands, it has not moved', map.moveSolid(s, 100, 80, 0) === s && s.moved === false && map.moveSolid(s) === s && s.moved === false);
  const r = map.moveSolid(s, 160, 120, 10), B = E.shapeBox('plank', 160, 120, 10, { facing: 0 });
  check('map.moveSolid places it anew: the same object, its box that of E.shapeBox, moved true', r === s && ['x', 'y', 'z', 'top', 'hx', 'hy', 'c', 's'].every(k => s[k] === B[k]) && s.px === 160 && s.py === 120 && s.moved === true && map.solids.length === 1 && map.solids[0] === s);
  check("the map's version stays as it was (no wall cache, flow field or swimmer's map is made again for a move)", map.version === v1);
  map.moveSolid(s, undefined, undefined, 20); const zOnly = s.px === 160 && s.py === 120 && s.z === 20 && s.top === 28;
  map.moveSolid(s, 200); const xOnly = s.px === 200 && s.py === 120 && s.z === 20;
  map.moveSolid(s, undefined, 90); check('x, y and z left out stay as they were', zOnly && xOnly && s.px === 200 && s.py === 90 && s.z === 20);
  map.moveSolid(s, undefined, undefined, 0, { facing: Math.PI / 2 }); const B2 = E.shapeBox('plank', 200, 90, 0, { facing: Math.PI / 2 });
  check('{ facing } turns it and is kept with its placement', s.o.facing === Math.PI / 2 && s.c === B2.c && s.s === B2.s && s.hx === 30 && s.hy === 10 && near(s.c, 1) && near(s.s, 0));
  const hit = (x, y, z) => { const b = { x, y, z, r: 5, h: 20, step: 2 }; return map.collide(b) && (b.x !== x || b.y !== y); };
  check('the map reads it where it is: ground and height on it, none where it was', map.groundAt(200, 90, 3, 30, 2) === 8 && map.heightAt(200, 90) === 8 && map.groundAt(100, 80, 3, 30, 2) === 0 && map.heightAt(160, 120) === 0);
  check('and its walls: a body in its side is pushed out, one where it was is not', hit(226, 90, 0) && !hit(100, 80, 0) && !hit(160, 120, 0));
  const junk = { x: 1 };
  check('nothing, or what is no solid of a map: no error and no change', map.moveSolid(null, 1, 2) === null && map.moveSolid(undefined) === undefined && map.moveSolid(junk, 5, 5) === junk && junk.x === 1 && warns.length === 0, warns[0]);
}

console.log('1b. what is near a solid, and what is not');
{
  const R = rng(77), wrong = []; let on = 0, off = 0, edge = 0;
  E.SHAPES.rideBar = { params: { w: 8, d: 2 }, make: ({ w, d }) => [['box', 'oak', [0, 0, 0], [w, d, 12]]] };
  for (let i = 0; i < 60; i++) {
    const map = flat(), w = 2 + R() * 60, d = 2 + R() * 40, a = R() * Math.PI * 2, s = map.solid('rideBar', 200, 200, 0, { facing: a, params: { w, d } });
    for (let j = 0; j < 120; j++) {
      const r = j % 3 ? R() * 12 : 0, corner = j % 4 === 0, lx0 = corner ? Math.sign(R() - .5) * (s.hx + R() * r) : (R() - .5) * 90, ly0 = corner ? Math.sign(R() - .5) * (s.hy + R() * r) : (R() - .5) * 70, x = s.x + lx0 * s.c - ly0 * s.s, y = s.y + lx0 * s.s + ly0 * s.c;
      const dist = Math.hypot(Math.max(0, Math.abs(lx0) - s.hx), Math.max(0, Math.abs(ly0) - s.hy)), ground = dist < Math.max(.01, r * .6) ? s.top : 0, high = dist < .01 ? s.top : 0, b = { x, y, z: 0, h: 20, r: Math.max(.5, r) }, hit = map.collide(b);
      if (Math.abs(dist - Math.max(.01, r * .6)) > 1e-6 && map.groundAt(x, y, r, 50) !== ground) wrong.push(`ground at ${f1(lx0)}, ${f1(ly0)} of ${f1(w)} by ${f1(d)}`);
      if (Math.abs(dist - .01) > 1e-6 && map.heightAt(x, y) !== high) wrong.push(`height at ${f1(lx0)}, ${f1(ly0)}`);
      if (Math.abs(dist - Math.max(.5, r)) > 1e-6 && hit !== dist < Math.max(.5, r)) wrong.push(`push at ${f1(lx0)}, ${f1(ly0)} (${f2(dist)} off, radius ${f1(r)})`);
      if (ground) on++; else off++; if (corner) edge++;
    }
  }
  check('round 60 boxes of many sizes and turns the map says of 7200 points what each box does', wrong.length === 0 && on > 800 && off > 800 && edge > 1000, `${on} on it, ${off} off it, ${edge} at a corner${wrong.length ? '; ' + wrong.length + ' wrong: ' + wrong.slice(0, 3).join(' | ') : ''}`);
  delete E.SHAPES.rideBar;
}

// ---------------------------------------------------------------------------------------------------------------
// a plain body
// ---------------------------------------------------------------------------------------------------------------
/** a body on a solid: move(i, s, map, R) moves the solid before the body's update; off: where on it the body stands,
 *  from its middle; act(i, b, s, R) acts on the body before its update. R.log has every step */
function ride({ shape = 'raft', at = [100, 100, 0], o, body = {}, off = [0, 0], move, act, steps, map = flat() }) {
  const s = map.solid(shape, at[0], at[1], at[2], o), b = new E.Body(Object.assign({ x: s.x + off[0], y: s.y + off[1], z: s.top, r: 5 }, body));
  const R = { map, s, b, log: [], nan: 0 };
  b.update(DT, map);
  for (let i = 0; i < steps; i++) {
    if (move) move(i, s, map, R);
    if (act) act(i, b, s, R);
    b.update(DT, map);
    if (![b.x, b.y, b.z, b.vx, b.vy, b.vz].every(Number.isFinite)) R.nan++;
    R.log.push({ i, x: b.x, y: b.y, z: b.z, ox: b.x - s.x, oy: b.y - s.y, g: b.onGround, landed: b.landed, r: b.riding, top: s.top, sx: s.x, sy: s.y });
  }
  return R;
}
const onIt = (R, ox, oy, e = 1e-6) => R.log.every(l => near(l.ox, ox, e) && near(l.oy, oy, e) && l.g && !l.landed && l.r === R.s && l.z === l.top);

console.log('2. a body carried along');
{
  const A = ride({ off: [10, -6], move: (i, s, map) => map.moveSolid(s, s.px + .5, s.py + .25), steps: 240 });
  check('a body on a raft that moves goes with it: the same spot of it every step, on the ground, never landing anew', onIt(A, 10, -6) && A.nan === 0 && near(last(A).x, 230) && near(last(A).y, 154), `it ends at (${f1(last(A).x)}, ${f1(last(A).y)})`);
  check('riding is the raft, and its own speed stays 0', A.b.riding === A.s && A.b.vx === 0 && A.b.vy === 0 && A.b.vz === 0);
  const P = ride({ off: [-12, 15], move: (i, s, map) => map.moveSolid(s, 200 + Math.sin(i / 40) * 90, 200 + Math.cos(i / 25) * 60), steps: 900 });
  check('round a winding path, fast and slow: still the same spot', onIt(P, -12, 15, 1e-6), `it ends ${f2(last(P).ox)}, ${f2(last(P).oy)} from the middle`);
  const S = ride({ off: [10, -6], steps: 240 });
  check('on a raft that stays where it is, it stays', S.log.every(l => l.x === 110 && l.y === 94 && l.z === 2 && l.g && !l.landed && l.r === S.s));
  const far = ride({ off: [5, 5], move: (i, s, map) => { if (i === 30) map.moveSolid(s, 400, 300); }, steps: 60 });
  check('a raft put somewhere else at once takes its rider there', onIt(far, 5, 5) && last(far).x === 405 && last(far).y === 305);
}

console.log('3. up and down');
{
  const up = ride({ shape: 'deck', move: (i, s, map) => map.moveSolid(s, undefined, undefined, s.z + .5), steps: 120 });
  check('a lift rising 60 a second: its rider is on its top every step, on the ground', onIt(up, 0, 0) && last(up).z === 68, `it ends at height ${f1(last(up).z)}`);
  const fast = ride({ shape: 'deck', move: (i, s, map) => map.moveSolid(s, undefined, undefined, s.z + 5), steps: 60 });
  check('rising 600 a second (5 a step, more than a step up): still on its top, not pushed off its side', onIt(fast, 0, 0) && last(fast).z === 308);
  const down = ride({ shape: 'deck', at: [100, 100, 300], move: (i, s, map) => map.moveSolid(s, undefined, undefined, s.z - 5), steps: 60 });
  check('going down 600 a second, faster than it could fall: it stays on, never in the air', onIt(down, 0, 0) && last(down).z === 8 && down.b.vz === 0);
  const wave = ride({ shape: 'deck', off: [14, 3], move: (i, s, map) => map.moveSolid(s, 100 + i * .3, 100, 40 + Math.sin(i / 15) * 40), steps: 600 });
  check('up, down and along at once: the same spot of it throughout', onIt(wave, 14, 3));
}

console.log('4. round');
{
  const N = 480, T = ride({ shape: 'plank', off: [20, 0], o: { facing: Math.PI / 2 }, body: { facing: 0 }, move: (i, s, map) => map.moveSolid(s, undefined, undefined, undefined, { facing: Math.PI / 2 + (i + 1) * Math.PI * 2 / N }), steps: N });
  const rad = T.log.every(l => near(Math.hypot(l.ox, l.oy), 20, 1e-6) && l.g && !l.landed && l.r === T.s), q = T.log[N / 4 - 1], h = T.log[N / 2 - 1];
  check('a turntable takes its rider round its middle: the same distance out, a quarter and a half turn on time', rad && near(q.ox, 0, 1e-6) && near(q.oy, 20, 1e-6) && near(h.ox, -20, 1e-6) && near(h.oy, 0, 1e-6), `a quarter turn: ${f2(q.ox)}, ${f2(q.oy)}`);
  check('after a whole turn it is where it began, and its facing has gone round with it', near(last(T).ox, 20, 1e-6) && near(last(T).oy, 0, 1e-6) && near(T.b.facing, Math.PI * 2, 1e-6), `facing ${f2(T.b.facing)}`);
  const V = ride({ shape: 'plank', o: { facing: Math.PI / 2 }, body: { vx: 10, vy: 0 }, move: (i, s, map) => { if (i === 0) map.moveSolid(s, undefined, undefined, undefined, { facing: Math.PI }); }, steps: 1 });
  check('its speed turns with it: 10 along x is 10 along y after a quarter turn', near(V.b.vx, 0, 1e-6) && near(V.b.vy, 10, 1e-6));
  const A = ride({ shape: 'arm', o: { facing: Math.PI / 2 }, move: (i, s, map) => map.moveSolid(s, undefined, undefined, undefined, { facing: Math.PI / 2 + (i + 1) * Math.PI / 240 }), steps: 120 });
  check('a shape that swings round its placing point takes its rider along the arc', onIt(A, 0, 0) && near(last(A).x, 100, 1e-6) && near(last(A).y, 130, 1e-6), `it ends at (${f1(last(A).x)}, ${f1(last(A).y)})`);
  const no = ride({ shape: 'plank', body: { facing: 'east' }, move: (i, s, map) => map.moveSolid(s, undefined, undefined, undefined, { facing: 1 + i * .01 }), steps: 50 });
  check('a facing that is no number is left alone', no.b.facing === 'east' && no.nan === 0 && no.log.every(l => l.r === no.s));
}

console.log('5. what is not carried');
{
  const air = ride({ body: { onGround: false, gravity: 0 }, move: (i, s, map) => map.moveSolid(s, s.px + .5, s.py), steps: 30 });
  air.b.z = 30;
  const A = ride({ body: { onGround: false, gravity: 0, z: 30 }, move: (i, s, map) => map.moveSolid(s, s.px + .5, s.py), steps: 120 });
  check('a body in the air over it stays where it is', A.log.every(l => l.x === 100 && l.y === 100 && l.z === 30 && l.r === null));
  // on the floor in a deck's way: the deck (8 high, more than a step) pushes it ahead
  const map = flat(), s = map.solid('deck', 100, 100, 0), b = new E.Body({ x: 100 + 24 + 12, y: 100, r: 5 }); let inside = 0, rode = 0;
  for (let i = 0; i < 240; i++) { map.moveSolid(s, s.px + .5, s.py); b.update(DT, map); if (Math.abs(b.x - s.x) < 24 + 5 - .01 && Math.abs(b.y - s.y) < 24) inside++; if (b.riding) rode++; }
  check('a body on the floor in its way is pushed ahead of it: never inside it, not riding', inside === 0 && rode === 0 && b.z === 0 && near(b.x, s.x + 29, .01), `it ends ${f1(b.x - s.x)} from the middle`);
  // under a high one
  const m2 = flat(), hi = m2.solid('deck', 60, 100, 40), u = new E.Body({ x: 100, y: 100, r: 5, h: 32 }); let moved = 0;
  for (let i = 0; i < 240; i++) { m2.moveSolid(hi, hi.px + .5, hi.py); u.update(DT, m2); if (u.x !== 100 || u.y !== 100 || u.z !== 0 || u.riding) moved++; }
  check('one that stands under a solid passing overhead is not touched', moved === 0);
  // in someone's hands
  const H = ride({ move: (i, s, map) => map.moveSolid(s, s.px + .5, s.py), act: (i, b) => { if (i === 10) b.heldBy = {}; }, steps: 60 });
  check('a body in someone\'s hands is left to its carrier: it stays behind, and rides nothing', near(H.log[9].ox, 0) && last(H).x === H.log[10].x && H.b.riding === null, `it ends ${f1(last(H).ox)} from the middle`);
  // on another solid
  const m3 = flat(), a = m3.solid('raft', 100, 100, 0), c = m3.solid('raft', 100, 200, 0), w = new E.Body({ x: 100, y: 200, z: 2, r: 5 }); let off = 0;
  for (let i = 0; i < 120; i++) { m3.moveSolid(a, a.px + .5, a.py); w.update(DT, m3); if (w.x !== 100 || w.y !== 200 || w.riding !== c) off++; }
  check('one on another solid, which stays, stays', off === 0);
}

console.log('6. riding');
{
  const map = flat(), s = map.solid('deck', 100, 100, 0), t = map.solid('deck', 148, 100, 0), b = new E.Body({ x: 100, y: 100, z: 8, r: 5 });
  check('a new body rides nothing', b.riding === null && new E.Body().riding === null && 'riding' in new E.Body());
  b.update(DT, map); const on = b.riding === s && s.moved === false;
  check('on a solid that never moves, riding is that solid', on);
  b.x = 127; b.update(DT, map); const edge = b.riding;
  b.x = 140; b.update(DT, map);
  check('over the seam of two, the one under its middle; then the next', edge === t || edge === s ? (b.riding === t) : false, `at the seam ${edge === s ? 'the first' : edge === t ? 'the second' : edge}`);
  b.push(0, 0, 120); b.update(DT, map); const up = b.riding;
  for (let i = 0; i < 200 && !b.onGround; i++) b.update(DT, map);
  check('in the air it rides nothing; down on it again it does', up === null && b.riding === t);
  b.x = 300; b.update(DT, map); for (let i = 0; i < 60; i++) b.update(DT, map);
  check('on the floor it rides nothing', b.riding === null && b.z === 0 && b.onGround);
  const f = new E.Body({ x: 100, y: 100, z: 8, r: 5, vy: 60 }); let leftAt = -1;
  for (let i = 0; i < 120; i++) { f.update(DT, map); if (leftAt < 0 && !f.riding) leftAt = i; }
  const g = new E.Body({ x: 100, y: 100, z: 8, r: 5 }); g.update(DT, map); g.update(DT, null);
  check('walked off its edge, null from the step it leaves; stepped with no map, null', leftAt > 0 && f.riding === null && g.riding === null, `it left at step ${leftAt}`);
  const m0 = flat(), p = new E.Body({ x: 50, y: 50 }); for (let i = 0; i < 10; i++) p.update(DT, m0);
  check('on a map with no solids nothing is kept on the body but riding: null', p.riding === null && p._rdP === undefined && p._rdV === undefined && p._rdL === undefined);
}

console.log('7. the speed kept in the air');
{
  const go = (i, s, map) => map.moveSolid(s, s.px + .4, s.py + .2);
  const J = ride({ off: [6, -4], move: go, act: (i, b) => { if (i === 20) b.push(0, 0, 150); }, steps: 200 });
  const airborne = J.log.filter(l => !l.g), back = J.log.find(l => l.i > 20 && l.g);
  check('a hop off a moving raft keeps the raft\'s speed: over the same spot all the way up and down', airborne.length > 40 && airborne.every(l => near(l.ox, 6, 1e-6) && near(l.oy, -4, 1e-6) && l.r === null), `${airborne.length} steps in the air`);
  check('it comes down on the spot it left, rides again and goes on with the raft', !!back && back.landed && back.r === J.s && near(last(J).ox, 6, 1e-6) && near(last(J).oy, -4, 1e-6) && last(J).r === J.s);
  check('its own speed was 0 throughout: the drift is the raft\'s, not the body\'s', J.b.vx === 0 && J.b.vy === 0);
  const S = ride({ off: [6, -4], act: (i, b) => { if (i === 20) b.push(0, 0, 150); }, steps: 200 });
  check('a hop off a still raft goes straight up and down', S.log.every(l => l.x === 106 && l.y === 96));
  const stop = ride({ off: [0, 0], move: (i, s, map) => { if (i <= 20) go(i, s, map); }, act: (i, b) => { if (i === 20) b.push(0, 0, 150); }, steps: 200 });
  const landed = stop.log.find(l => l.i > 20 && l.g);
  check('the raft stops under a body in the air: the body goes on as it left, then stands still', !!landed && landed.ox > 15 && near(last(stop).x, landed.x) && near(last(stop).y, landed.y), landed && `it lands ${f1(landed.ox)} on from where it stood`);
  const tele = ride({ off: [0, 0], move: (i, s, map) => { if (i === 20) map.moveSolid(s, 400, 300); }, act: (i, b) => { if (i === 20) b.push(0, 0, 150); }, steps: 200 });
  check('a hop on the step the raft is put somewhere else: taken there, and no speed kept', tele.log.slice(20).every(l => l.x === 400 && l.y === 300) && last(tele).r === tele.s);
  const T = ride({ shape: 'plank', off: [25, 0], o: { facing: Math.PI / 2 }, move: (i, s, map) => map.moveSolid(s, undefined, undefined, undefined, { facing: Math.PI / 2 + (i + 1) * Math.PI / 120 }), act: (i, b) => { if (i === 59) b.push(0, 0, 150); }, steps: 61 });
  const v = T.b._rdV;   // (after a quarter turn at half a turn a second, 25 out: the rim's speed is 25 * pi)
  check('off a turntable it leaves along the rim, at the rim\'s speed', !!v && near(Math.hypot(v[0], v[1]), 25 * Math.PI, .5) && v[0] < -70 && Math.abs(v[1]) < 3, v && `speed ${f1(Math.hypot(v[0], v[1]))}`);
}

// ---------------------------------------------------------------------------------------------------------------
// the ground views' hero
// ---------------------------------------------------------------------------------------------------------------
/** a hero and solids: set(map, R) places the solids and returns them; move(i, S, map, R) moves them before the hero's
 *  update; go(i, hero, R) gives step i's intent (and may call the hero's verbs); things step after the hero */
function sim({ map = flat(), o = {}, at, set, move, go, steps, each, things = [], rigged = true }) {
  const R = { map, log: [], nan: 0, acts: [] }, S = R.S = set ? set(map, R) : [], s = S[0];
  const sp = map.spawns && map.spawns.find(q => q.tag === 'hero'), p = at || (sp ? [sp.x, sp.y, 0] : [s.x, s.y, s.top]);
  const hero = R.hero = new E.Mover(Object.assign({ x: p[0], y: p[1], z: p[2] || 0, r: 5 }, o)), rig = R.rig = new E.Humanoid({ build: 'heroic', hair: 'ponytail', seed: 7 });
  R.things = things; let act = null;
  hero.update(DT, map, {}); for (const t of things) t.update(DT, map, {});   // (they stand where they were put, before anything moves)
  for (let i = 0; i < steps; i++) {
    if (move) move(i, S, map, R);
    const c = go ? go(i, hero, R) || {} : {};
    hero.update(DT, map, c);
    for (const t of things) t.update(DT, map, {});
    const rs = hero.rigState(); if (rigged) rig.update(DT, rs);
    const a = hero.action ? hero.action.name : null; if (a !== act) { if (a) R.acts.push(a); act = a; }
    if (![hero.x, hero.y, hero.z, hero.vx, hero.vy, hero.vz, hero.facing].every(Number.isFinite)) R.nan++;
    if (rigged) for (const k in rig.J) if (!rig.J[k].every(Number.isFinite)) R.nan++;
    R.log.push({ i, x: hero.x, y: hero.y, z: hero.z, ox: s ? hero.x - s.x : 0, oy: s ? hero.y - s.y : 0, v: Math.hypot(hero.vx, hero.vy), vz: hero.vz, g: hero.onGround, r: hero.riding, haz: hero.inHazard, hurt: hero.hurt, fell: hero.fell, act: a, sw: hero.swimming, facing: hero.facing, rs, safe: hero.lastSafe && [hero.lastSafe.x, hero.lastSafe.y, hero.lastSafe.z], top: s ? s.top : 0 });
    if (each) each(i, hero, R);
  }
  return R;
}
const raftAt = (x, y, z = 0, shape = 'raft', o) => map => [map.solid(shape, x, y, z, o)];
const drift = (dx, dy) => (i, S, map) => map.moveSolid(S[0], S[0].px + dx, S[0].py + dy);
const east = { move: [1, 0] };

console.log('8. the hero, standing');
{
  const M = sim({ set: raftAt(100, 100), move: drift(.4, .2), steps: 600 }), S = sim({ set: raftAt(100, 100), steps: 600 });
  check('a hero on a moving raft stands on the same spot of it, on the ground, riding it', M.log.every(l => near(l.ox, 0) && near(l.oy, 0) && l.g && l.r === M.S[0] && l.z === 2) && M.nan === 0, `it ends at (${f1(last(M).x)}, ${f1(last(M).y)})`);
  check('it is at rest: no speed, no fall, no hurt, no hazard, no action', M.log.every(l => l.v === 0 && l.vz === 0 && !l.fell && !l.hurt && !l.haz && !l.act));
  const same = M.log.every((l, i) => { const a = Object.assign({}, l.rs, { x: 0, y: 0 }), b = Object.assign({}, S.log[i].rs, { x: 0, y: 0 }); return JSON.stringify(a) === JSON.stringify(b); });
  check('the figure is told what it is told on a still raft (but for where it is): it stands, it does not walk', same);
  const J = k => JSON.stringify(Object.keys(k.rig.J).map(n => k.rig.J[n].map((v, i) => i < 2 ? 0 : +v.toFixed(6))));
  check('with lively on too, it stands as on a still one', (() => { const a = sim({ o: { lively: true }, set: raftAt(100, 100), move: drift(.4, .2), steps: 400 }), b = sim({ o: { lively: true }, set: raftAt(100, 100), steps: 400 }); return a.nan === 0 && a.log.every((l, i) => near(l.ox, b.log[i].ox) && near(l.oy, b.log[i].oy) && l.act === b.log[i].act && l.rs.pose === b.log[i].rs.pose); })());
}

console.log('9. walking');
{
  const go = i => i < 30 ? east : i < 60 ? { move: [0, 1] } : i < 80 ? { move: [-1, -1] } : {};
  const M = sim({ set: raftAt(100, 100), move: drift(.4, .2), go, steps: 140 }), S = sim({ set: raftAt(100, 100), go, steps: 140 });
  check('it walks over a moving raft as over a still one: the same path across it, at the same speed', M.log.every((l, i) => near(l.ox, S.log[i].ox, 1e-6) && near(l.oy, S.log[i].oy, 1e-6) && near(l.v, S.log[i].v, 1e-9) && l.g && l.r === M.S[0]), `it ends ${f1(last(M).ox)}, ${f1(last(M).oy)} from the middle (${f1(last(S).ox)}, ${f1(last(S).oy)} on the still one)`);
  check('its speed is its own: 85 over the raft, whatever the raft does', near(M.log[29].v, 85, 1e-6) && M.log[29].ox > 14);
  const T = sim({ at: [120, 100, 8], set: raftAt(100, 100, 0, 'plank', { facing: Math.PI / 2 }), move: (i, S, map) => map.moveSolid(S[0], undefined, undefined, undefined, { facing: Math.PI / 2 + (i + 1) * Math.PI / 240 }), steps: 120 });
  check('on a turntable it goes round, and its facing turns with it: a quarter turn', near(last(T).ox, 0, 1e-6) && near(last(T).oy, 20, 1e-6) && near(last(T).facing, Math.PI / 2, 1e-6) && T.log.every(l => l.r === T.S[0] && l.v < 1e-9), `facing ${f2(last(T).facing)}`);
  const W = sim({ at: [100, 100, 8], set: raftAt(100, 100, 0, 'plank', { facing: Math.PI / 2 }), move: (i, S, map) => map.moveSolid(S[0], undefined, undefined, undefined, { facing: Math.PI / 2 + (i + 1) * Math.PI / 480 }), go: i => i < 20 ? east : {}, steps: 200 });
  check('it walks on a turntable too: out from the middle, then round with it', W.nan === 0 && W.log.every(l => l.g && l.r === W.S[0]) && Math.hypot(last(W).ox, last(W).oy) > 8 && near(Math.hypot(last(W).ox, last(W).oy), Math.hypot(W.log[60].ox, W.log[60].oy), 1e-6));
}

console.log('10. jumping');
{
  const jump = i => ({ jumpPressed: i === 20 });
  const M = sim({ set: raftAt(100, 100), move: drift(.4, .2), go: jump, steps: 220 }), S = sim({ set: raftAt(100, 100), go: jump, steps: 220 });
  const air = M.log.filter(l => !l.g), down = M.log.find(l => l.i > 20 && l.g);
  check('a jump straight up on a moving raft stays over the spot it left, and comes down on it', air.length > 60 && air.every(l => near(l.ox, 0, 1e-6) && near(l.oy, 0, 1e-6)) && !!down && down.r === M.S[0] && near(last(M).ox, 0, 1e-6), `${air.length} steps in the air`);
  check('it is the jump it ever was: as high and as long as on a still raft, and no fall is counted', M.log.every((l, i) => near(l.z, S.log[i].z, 1e-9) && l.g === S.log[i].g && l.fell === S.log[i].fell && !l.hurt));
  const steer = i => ({ jumpPressed: i === 20, move: i >= 20 && i < 50 ? [1, 0] : [0, 0] });
  const M2 = sim({ set: raftAt(100, 100), move: drift(.4, .2), go: steer, steps: 220 }), S2 = sim({ set: raftAt(100, 100), go: steer, steps: 220 });
  check('steered in the air, it goes over the raft as it would over a still one', M2.log.every((l, i) => near(l.ox, S2.log[i].ox, 1e-6) && near(l.oy, S2.log[i].oy, 1e-6) && near(l.z, S2.log[i].z, 1e-9)), `it lands ${f1(last(M2).ox)} from the middle (${f1(last(S2).ox)} on the still one)`);
  const L = sim({ at: [60, 100, 0], set: raftAt(140, 100), move: drift(-.2, 0), go: i => ({ move: i < 85 ? [1, 0] : [0, 0], jumpPressed: i === 60 }), steps: 400, each: (i, h, R) => { if (h.riding && !R.on) R.on = i; } });
  const mid = L.log[L.on || 0];
  check('it jumps from the floor onto a raft coming its way and rides it from there', !!L.on && L.on > 100 && L.log.slice(L.on).every(l => l.r === L.S[0] && near(l.ox, mid.ox, 1e-6)) && last(L).x < mid.x - 40, `on it from step ${L.on}, ${f1(mid.ox)} from its middle`);
}

console.log('11. off the edge');
{
  const M = sim({ set: raftAt(100, 100), move: drift(0, .4), go: () => east, steps: 150 });
  const off = first(M, l => !l.r), fall = M.log.filter(l => !l.g), land = M.log.find(l => l.i > off.i && l.g);
  check('walked off the edge of a raft, it rides it no more from that step', !!off && off.ox > 24 && off.ox < 31 && M.log.slice(off.i).every(l => l.r === null), off && `it left ${f1(off.ox)} from the middle`);
  check('while it falls it keeps the raft\'s speed: abreast of where it left', fall.length > 3 && fall.every(l => near(l.oy, 0, 1e-6)), `${fall.length} steps of fall`);
  check('down on the floor it is on its own, and the raft goes on without it', !!land && land.z === 0 && last(M).oy < -10 && near(last(M).y, land.y, 1e-6), `the raft is ${f1(-last(M).oy)} on`);
}

console.log('12. the last safe spot');
{
  const M = sim({ at: [60, 100, 0], set: raftAt(110, 100), move: (i, S, map) => { if (i >= 100) map.moveSolid(S[0], S[0].px + .4, S[0].py); }, go: i => i < 70 ? east : {}, steps: 400 });
  const on = first(M, l => l.r), before = M.log[on.i - 1];
  check('it walks onto a raft that has yet to move: its last safe spot follows it there', !!on && on.i < 100 && near(M.log[99].safe[0], M.log[99].x) && M.log[99].safe[2] === 2, `on it at step ${on.i}`);
  const riding = M.log.slice(100);
  check('once the raft leaves, the last safe spot is the one before it boarded: firm ground, and no more are taken', riding.every(l => l.r && l.safe[0] === before.safe[0] && l.safe[1] === before.safe[1] && l.safe[2] === 0) && before.safe[0] < 87 && last(M).x - before.safe[0] > 100, `the spot is at x ${f1(before.safe[0])}, ${f1(last(M).x - before.safe[0])} behind`);
  M.hero.respawn(); check('respawn() takes it back to that ground', near(M.hero.x, before.safe[0]) && M.hero.z === 0);
  // one that has moved: firm ground only
  const N = sim({ at: [60, 100, 0], set: raftAt(110, 100), move: drift(0, 0), go: i => i === 0 ? {} : i < 70 ? east : {}, steps: 300, each: (i, h, R) => { if (i === 0) R.map.moveSolid(R.S[0], 111, 100); if (i === 200) { R.back = h.respawn(); R.at = [h.x, h.y, h.z]; } } });
  const onN = first(N, l => l.r), groundSpot = N.log[onN.i - 1].safe;
  check('onto a raft that has moved before: the last safe spot stays on the firm ground it left', !!onN && N.log.slice(onN.i, 200).every(l => l.safe[0] === groundSpot[0] && l.safe[2] === 0) && groundSpot[0] < 87, `the spot is at x ${f1(groundSpot[0])}`);
  check('respawn() takes it back there, off the raft', near(N.at[0], groundSpot[0]) && N.at[2] === 0 && last(N).r === null && last(N).g && last(N).z === 0);
  const F = sim({ set: raftAt(100, 100), move: drift(.4, 0), steps: 60 });
  check('a hero that begins on a raft which then leaves has no safe spot, and respawn() leaves it where it is', F.hero.lastSafe === null && (F.hero.respawn(), near(F.hero.x - F.S[0].x, 0) && F.hero.z === 2));
  const K = sim({ set: raftAt(100, 100, 0, 'deck'), go: i => i < 10 ? east : {}, steps: 60 });
  check('on a solid that never moves the last safe spot is taken as ever', !!last(K).safe && near(last(K).safe[0], last(K).x) && last(K).safe[2] === 8);
}

console.log('13. a lift');
{
  const D = sim({ set: raftAt(100, 100, 200, 'deck'), move: (i, S, map) => { if (i < 100) map.moveSolid(S[0], undefined, undefined, S[0].z - 2); }, steps: 200 });
  check('a ride 200 down on a lift is no fall: on its top throughout, nothing counted, not hurt', D.log.every(l => l.z === l.top && l.g && l.fell === 0 && !l.hurt && l.r === D.S[0]) && last(D).z === 8);
  const O = sim({ set: raftAt(100, 100, 200, 'deck'), move: (i, S, map) => { if (i < 100) map.moveSolid(S[0], undefined, undefined, S[0].z - 2); }, go: i => i >= 120 ? east : {}, steps: 260 });
  const land = O.log.find(l => l.i > 120 && l.g && !l.r);
  check('stepping off it at the bottom is a step 8 down, not the 200 it rode', !!land && land.fell <= 8.01 && !O.log.some(l => l.hurt), land && `fell ${f1(land.fell)}`);
  const U = sim({ set: raftAt(100, 100, 0, 'deck'), move: (i, S, map) => { if (i < 100) map.moveSolid(S[0], undefined, undefined, S[0].z + 1); }, go: i => i >= 120 ? east : {}, steps: 300 });
  const hit = U.log.find(l => l.i > 120 && l.g && !l.r);
  check('a fall off a lift that took it 100 up counts from up there: it hurts', !!hit && near(hit.fell, 108, .01) && hit.hurt, hit && `fell ${f1(hit.fell)}`);
  const J = sim({ set: raftAt(100, 100, 0, 'deck'), move: (i, S, map) => map.moveSolid(S[0], undefined, undefined, 20 + Math.sin(i / 30) * 10), go: i => ({ jumpPressed: i % 90 === 45 }), steps: 900 });
  check('jumping on a lift that goes gently up and down: it lands on it each time, unhurt', J.nan === 0 && !J.log.some(l => l.hurt || l.haz) && J.log.filter(l => l.g).every(l => l.r === J.S[0] && near(l.z, l.top, 1e-9)) && J.log.filter(l => !l.g).length > 200);
}

console.log('14. deep water');
{
  const cross = (i, S, map) => map.moveSolid(S[0], Math.min(470, S[0].px + .5), S[0].py);
  const R = sim({ map: tiles(LAKE), set: raftAt(88, 72), move: (i, S, map) => { if (i >= 60) cross(i, S, map); }, go: i => i < 45 || i >= 850 ? east : {}, steps: 980 });
  const on = first(R, l => l.r), bank = R.log[on.i - 1].safe, over = R.log.filter(l => l.x > 90 && l.x < 446), far = last(R);
  check('it boards a low raft that lies against the bank', !!on && on.x < 64 && R.log[59].r === R.S[0] && R.log[59].z === 2 && near(R.log[59].safe[0], R.log[59].x), `aboard at x ${f1(on.x)}`);
  check('and crosses the lake on it: in no hazard, at rest, its feet dry', over.length > 700 && over.every(l => !l.haz && l.r === R.S[0] && l.g && l.z === 2 && l.v === 0) && R.nan === 0, `${over.length} steps over deep water`);
  check('all the way over, its last safe spot is the bank it left', over.every(l => l.safe[0] === bank[0] && l.safe[2] === 0) && bank[0] < 64, `x ${f1(bank[0])}`);
  check('it walks off onto the far bank, and its safe spot is there from then on', !far.r && far.z === 0 && far.x > 500 && !R.log.some(l => l.haz) && near(far.safe[0], far.x), `it ends at x ${f1(far.x)}`);
  const still = sim({ map: tiles(LAKE), at: [200, 72, 2], set: raftAt(200, 72), steps: 60 });
  check('on a low raft that lies still over deep water it is in no hazard either', still.log.every(l => !l.haz && l.r === still.S[0]));
  const off = sim({ map: tiles(LAKE), at: [200, 72, 2], set: raftAt(200, 72), move: drift(.2, 0), go: i => i >= 30 ? { move: [0, 1] } : {}, steps: 200 });
  const wet = first(off, l => l.haz), left = first(off, l => !l.r);
  check('off its edge into the water, it is in the hazard at once', !!wet && !!left && wet.i - left.i <= 2 && wet.i > 30 && !off.log.slice(0, left.i).some(l => l.haz), wet && left && `${wet.i - left.i} step(s) after it left`);
  off.hero.respawn(); check('and respawn() has no raft to go back to: only firm ground counts', off.hero.lastSafe === null || off.hero.lastSafe === undefined || off.hero.lastSafe.x < 80);
  // a swimmer
  const sw = sim({ map: tiles(LAKE), o: { swim: true }, at: [200, 72, 2], set: raftAt(200, 72), move: (i, S, map) => { if (i < 40 || i >= 450) map.moveSolid(S[0], S[0].px + .2, S[0].py); }, go: i => i >= 40 && i < 120 ? { move: [0, 1] } : i >= 200 && i < 330 ? { move: [0, -1] } : {}, steps: 700 });
  const dry = sw.log.slice(0, 40), swam = sw.log.filter(l => l.sw), again = sw.log.find(l => l.i > 200 && l.r), end = sw.log.slice(460);
  check('a swimmer rides the raft dry, and swims when it steps off: no hazard to it', dry.every(l => !l.sw && l.r && near(l.ox, 0)) && swam.length > 50 && swam.every(l => !l.r && l.z === 0) && !sw.log.some(l => l.haz), `${swam.length} steps of swimming`);
  check('it climbs back aboard out of the water, and the raft takes it on', !!again && !again.sw && again.z === 2 && end.every(l => l.r === sw.S[0] && !l.sw && near(l.ox, end[0].ox, 1e-6) && near(l.oy, end[0].oy, 1e-6)) && last(sw).x - end[0].x > 40, again && `aboard again at step ${again.i}`);
}

console.log('15. in a moving solid\'s way');
{
  let inside = 0, rode = 0;
  const P = sim({ at: [150, 100, 0], set: raftAt(100, 100, 0, 'block'), move: drift(.5, 0), steps: 240, each: (i, h, R) => { const s = R.S[0]; if (Math.abs(h.x - s.x) < 16 + 5 - .01 && Math.abs(h.y - s.y) < 16) inside++; if (h.riding) rode++; } });
  check('a block that comes at a hero standing in its way pushes it ahead: never inside it, not riding', inside === 0 && rode === 0 && last(P).z === 0 && near(last(P).ox, 21, .01) && P.nan === 0, `it ends ${f1(last(P).ox)} from the middle`);
  const U = sim({ at: [150, 100, 0], set: raftAt(100, 100, 0, 'raft'), move: drift(.5, 0), steps: 240 });
  const on = first(U, l => l.r);
  check('a low raft that slides under its feet takes it up and along', !!on && last(U).r === U.S[0] && last(U).z === 2 && near(last(U).ox, on.ox, 1e-6), on && `aboard at step ${on.i}`);
}

console.log('16. a roll');
{
  const go = (i, h, R) => { if (i === 10) R.a = h.dodge(0, 20); };
  const M = sim({ set: raftAt(100, 100), move: drift(.3, .4), go, steps: 140 }), S = sim({ set: raftAt(100, 100), go, steps: 140 });
  check('a roll on a moving raft goes as on a still one: the same way across it, step for step', !!M.a && M.acts.join() === 'roll' && M.log.every((l, i) => near(l.ox, S.log[i].ox, 1e-6) && near(l.oy, S.log[i].oy, 1e-6) && l.act === S.log[i].act && near(l.z, S.log[i].z)), `it ends ${f1(last(M).ox)} from the middle (${f1(last(S).ox)} on the still one)`);
  check('and it rides on when the roll is over', last(M).r === M.S[0] && last(M).g && !last(M).act && near(last(M).ox, 20, 1e-6));
  const L = sim({ set: raftAt(100, 100, 100, 'deck'), move: (i, S, map) => map.moveSolid(S[0], S[0].px + .3, undefined, S[0].z - .5), go, steps: 140 });
  check('on a lift going down and along, too: it ends on its top', L.acts.join() === 'roll' && L.log.every(l => near(l.z, l.top, 1e-9)) && last(L).r === L.S[0] && near(last(L).ox, 20, 1e-6));
  // a raft that passes a wall: the roll is toward the wall, and stops at it where the hero now is
  const W = sim({ map: tiles(WALLED), at: [150, 30, 2], set: raftAt(150, 30), move: drift(0, .35), go: (i, h, R) => { if (i === 10) R.a = h.dodge(0, 40); }, steps: 140 });
  check('a roll toward a wall the raft is passing stops at the wall', !!W.a && W.log.every(l => l.x <= 192 - 5 + .01) && W.log.some(l => l.x > 186) && W.nan === 0, `it gets to x ${f1(Math.max(...W.log.map(l => l.x)))}`);
}

console.log('17. its hands');
{
  const crate = new E.Body({ x: 112, y: 100, z: 2, r: 4, h: 10 });
  const G = sim({ o: { grab: true }, set: raftAt(100, 100), move: drift(.3, .1), things: [crate], go: (i, h, R) => { if (i === 30) R.took = h.take(crate, 20); if (i === 200) R.put = h.putDown(); }, steps: 400, each: (i, h, R) => { (R.c || (R.c = [])).push({ ox: crate.x - R.S[0].x, oy: crate.y - R.S[0].y, z: crate.z, r: crate.riding, held: crate.heldBy }); } });
  const c = G.c;
  check('a thing on the raft rides it as the hero does', c.slice(0, 30).every(l => near(l.ox, 12, 1e-6) && near(l.oy, 0, 1e-6) && l.r === G.S[0]));
  check('taken up, it is the hero\'s to carry: over the head, riding nothing, and the hero still rides', G.took === true && c.slice(120, 200).every(l => l.held === G.hero && l.r === null && l.z > 20 && Math.abs(l.ox) < 2) && G.log.slice(30, 200).every(l => l.r === G.S[0] && near(l.ox, 0, 1e-6)));
  const end = c[c.length - 1];
  check('set down, it rides the raft again', !!G.put && !end.held && end.r === G.S[0] && near(end.z, 2) && near(end.ox, c[c.length - 50].ox, 1e-6), `it ends ${f1(end.ox)}, ${f1(end.oy)} from the middle`);
}

console.log('18. the figure');
{
  const go = (i, h, R) => { const s = R.S[0], dx = s.x - h.x, dy = s.y - h.y, d = Math.hypot(dx, dy); return { move: d > 12 ? [dx / d, dy / d] : i % 200 < 20 ? [Math.cos(i), Math.sin(i)] : [0, 0], jumpPressed: i % 170 === 100 }; };
  const R = sim({ o: { lively: true, acrobatics: true }, set: raftAt(100, 100, 0, 'deck', { facing: Math.PI / 2 }), move: (i, S, map) => map.moveSolid(S[0], 100 + Math.sin(i / 50) * 40, 100 + i * .1, 20 + Math.sin(i / 30) * 8, { facing: Math.PI / 2 + i * .01 }), go, steps: 1500 });
  const rode = R.log.filter(l => l.r).length, air = R.log.filter(l => !l.g).length;
  check('on a deck that moves, rises and turns at once, walking and jumping on it: every number of the body and every joint a number', R.nan === 0 && R.log.every(l => Number.isFinite(l.ox + l.oy + l.z + l.facing)) && rode > 800 && air > 200, `${rode} of 1500 steps riding, ${air} in the air`);
  check('riding is the deck on every step it stands on it, and nothing on the others', R.log.every(l => l.r ? l.r === R.S[0] && l.g && near(l.z, l.top, 1e-9) : !l.g) && !R.log.some(l => l.hurt || l.haz), (() => { const w = R.log.find(l => l.r ? !(l.g && near(l.z, l.top, 1e-9)) : l.g), h = R.log.find(l => l.hurt || l.haz); return w ? `step ${w.i}: height ${f2(w.z)}, top ${f2(w.top)}` : h ? `hurt or in a hazard at step ${h.i}, fell ${f1(h.fell)}` : ''; })());
}

// ---------------------------------------------------------------------------------------------------------------
console.log('19. a game that moves no solid');
{
  const OPT = { lively: true, acrobatics: true, grab: true, swim: true, ledge: true, climb: true };
  const play = (seed, touch) => {
    const rnd = rng(seed), map = tiles(rows('..@....~~~~....#....', 11, 30)), S = [map.solid('crate', 70, 60, 0), map.solid('table', 180, 100, 0, { facing: 1 }), map.solid('deck', 130, 120, 0), map.solid('raft', 136, 88, 0)];
    const h = new E.Mover(Object.assign({ x: 40, y: 88, r: 5 }, OPT)), b = new E.Body({ x: 130, y: 120, z: 8, r: 4, friction: 3 }), out = [];
    let c = {};
    for (let i = 0; i < 4000; i++) {
      if (i % 20 === 0) c = { move: [rnd() * 2 - 1, rnd() * 2 - 1], sprint: rnd() < .3, crouch: rnd() < .1 };
      const ctl = Object.assign({}, c, { jumpPressed: rnd() < .03 });
      if (touch) for (const s of S) map.moveSolid(s, s.px, s.py, s.z, { facing: s.o.facing });
      if (rnd() < .01) b.push(rnd() * 60 - 30, rnd() * 60 - 30, rnd() < .3 ? 80 : 0);
      if (h.inHazard) h.respawn();
      h.update(DT, map, ctl); b.update(DT, map);
      out.push([h.x, h.y, h.z, h.vx, h.vy, h.vz, h.facing, h.onGround, h.inHazard, h.hurt, h.fell, h.action ? h.action.name : '', h.swimming, h.lastSafe && h.lastSafe.x, h.lastSafe && h.lastSafe.y, S.indexOf(h.riding), b.x, b.y, b.z, S.indexOf(b.riding)].join());
    }
    return { out, S, rode: out.filter(l => +l.split(',')[15] >= 0).length };
  };
  let same = true, rode = 0, moved = false;
  for (const seed of [1, 2, 3, 4, 5, 6]) { const a = play(seed, false), b = play(seed, true); if (a.out.join('|') !== b.out.join('|')) same = false; rode += a.rode; if (b.S.some(s => s.moved)) moved = true; }
  check('six runs of 4000 steps among solids, with map.moveSolid called each step and the solids left where they are: state for state the same', same && !moved && rode > 200, `${rode} steps on a solid`);
}

console.log('20. random play');
{
  const play = seed => {
    const rnd = rng(seed), map = tiles(rows('..@....~~~~~~~~....#....', 13, 34)), OPT = { lively: true, acrobatics: true, grab: true, swim: seed % 2 === 0, ledge: true, climb: true };
    const S = [map.solid('raft', 100, 104, 0), map.solid('deck', 60, 150, 0), map.solid('plank', 330, 100, 0, { facing: 0 }), map.solid('block', 300, 40, 0), map.solid('raft', 200, 60, 0)];
    const h = new E.Mover(Object.assign({ x: 40, y: 104, r: 5 }, OPT)), rig = new E.Humanoid({ build: 'heroic', seed: 3 }), things = [new E.Body({ x: 100, y: 104, z: 2, r: 4, h: 10, friction: 4 }), new E.Body({ x: 330, y: 100, z: 8, r: 4, h: 10, friction: 4 })];
    const R = { nan: 0, bad: [], rode: 0, air: 0, wet: 0, sum: 0, err: null, took: 0, back: 0, acts: 0, thing: 0 };
    let c = {}, goal = null;
    try {
      for (let i = 0; i < 6000; i++) {
        const t = i * DT;
        map.moveSolid(S[0], 100 + (1 - Math.cos(t * .5)) * 90, 104);
        map.moveSolid(S[1], undefined, undefined, 30 + Math.sin(t * 1.3) * 30);
        map.moveSolid(S[2], undefined, undefined, undefined, { facing: t * .8 });
        map.moveSolid(S[3], 300 + Math.sin(t) * 40, 40 + Math.sin(t * .7) * 10);
        map.moveSolid(S[4], 200 + Math.sin(t * 2) * 30, 60 + Math.cos(t * 2) * 30, undefined, { facing: t });
        if (i % 40 === 0) { goal = rnd() < .6 ? S[Math.floor(rnd() * S.length)] : null; c = { move: [rnd() * 2 - 1, rnd() * 2 - 1], sprint: rnd() < .3, crouch: rnd() < .1 }; }
        if (goal) { const dx = goal.x - h.x, dy = goal.y - h.y, d = Math.hypot(dx, dy); c.move = d > 6 ? [dx / d, dy / d] : [0, 0]; }
        const ctl = Object.assign({}, c, { jumpPressed: rnd() < .008 });
        if (rnd() < .01) { const th = things[rnd() < .5 ? 0 : 1]; if (h.holding) h.toss(); else if (h.take(th, 14)) R.took++; }
        if (rnd() < .004 && h.dodge(rnd() * 6.28, 10 + rnd() * 30)) R.acts++;
        if (h.inHazard || h.hurt) { h.respawn(); R.back++; }
        h.update(DT, map, ctl);
        for (const th of things) { th.update(DT, map); if (th.z < -1 || !Number.isFinite(th.x + th.y + th.z)) R.nan++; if (th.riding) R.thing++; }
        rig.update(DT, h.rigState());
        if (![h.x, h.y, h.z, h.vx, h.vy, h.vz, h.facing].every(Number.isFinite)) R.nan++;
        for (const k in rig.J) if (!rig.J[k].every(Number.isFinite)) R.nan++;
        for (const b of [h, ...things]) {
          const s = b.riding;
          if (s) { const ox = b.x - s.x, oy = b.y - s.y, lx = ox * s.c + oy * s.s, ly = -ox * s.s + oy * s.c; if (!b.onGround || Math.abs(b.z - s.top) > .01 || Math.abs(lx) > s.hx + b.r || Math.abs(ly) > s.hy + b.r || !S.includes(s) || b.heldBy) R.bad.push([i, b === h ? 'hero' : 'thing', f1(lx), f1(ly), f1(b.z - s.top)].join(' ')); }
        }
        if (h.riding) R.rode++; if (!h.onGround) R.air++; if (h.swimming) R.wet++;
        R.sum += h.x * 3 + h.y * 5 + h.z * 7 + things[0].x;
      }
    } catch (e) { R.err = e; }
    return R;
  };
  const seeds = [11, 12, 13, 14, 15, 16, 17, 18], runs = seeds.map(play), tot = k => runs.reduce((a, r) => a + r[k], 0);
  check('eight runs of 6000 steps on two rafts, a lift, a turntable and a block that roams, over land and water: no error', runs.every(r => !r.err), String((runs.find(r => r.err) || {}).err && runs.find(r => r.err).err.stack));
  check('no number that isn\'t one, in the bodies or the figure', tot('nan') === 0, `${tot('nan')}`);
  check('riding is always the solid under the feet: on the ground, at its top, within its edge, in no one\'s hands', runs.every(r => r.bad.length === 0), runs.map(r => r.bad[0]).filter(Boolean).slice(0, 3).join(' | '));
  check('the runs did ride, jump, swim, roll, carry and come back from a hazard', tot('rode') > 5000 && tot('air') > 1000 && tot('wet') > 100 && tot('took') > 3 && tot('acts') > 10 && tot('back') > 3 && tot('thing') > 1000, `${tot('rode')} steps riding, ${tot('air')} in the air, ${tot('wet')} swimming, ${tot('took')} takes, ${tot('acts')} rolls, ${tot('back')} respawns, ${tot('thing')} steps a thing rode`);
  const again = play(13);
  check('the same seed gives the same run', again.sum === runs[2].sum && again.rode === runs[2].rode);
  check('the engine warned of nothing in the whole suite', warns.length === 0, warns.slice(0, 2).join(' | '));
}

console.log(problems.length ? `\n${problems.length} problem(s):\n  ` + problems.join('\n  ') : '\nride ok');
process.exit(problems.length ? 1 : 0);
