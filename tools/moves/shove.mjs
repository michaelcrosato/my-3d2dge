// The shoving suite (engine/my-3d2dge.js, section 17m: an E.Mover with shove pushes and pulls the solid shapes marked
// pushable; section 21g: map.solidFits), each case scripted with no browser, at the engine's own 120 steps a second.
//   The map:
//   1. map.solidFits: free floor; a wall, the map's edge, blocked floor, another solid, a drop and a step up; a turned
//      box; what is left out; it moves nothing
//   A push:
//   2. run at a face: the lean, then the block gives and slides straight at shoveSpeed, the body behind it
//   3. its numbers: shoveDelay, shoveSpeed, a heavy block; from each side; a turned block goes along its own axis
//   4. what ends it: the stick let go or steered off, a jump, a crouch
//   5. what is never shoved: a solid not marked, a low one, one on another floor, at a corner, by a body with no shove,
//      with its hands full, in a twirl
//   6. what stops the block: a wall, the map's edge, blocked floor, another solid, a drop, a step up
//   A pull:
//   7. pull held: it takes hold at once; the stick away drags the block after it, toward it pushes with no wait, with
//      neither it holds on; an input action named pull does the same
//   8. what it takes hold of: the block it faces, within reach; { pull: false } leaves the pull out
//   9. what stops a pull: a wall, blocked floor, a drop or another solid behind the body
//   Whole steps:
//  10. shove: { grid }: a step is the whole of it or none, finished with the stick let go, and alone when the body is
//      knocked off it
//   Others:
//  11. what stands on the block rides it, what stands in its way is pushed along, and the body itself rides nothing
//  12. the figure: push, pull and gripZ in the rig's state, every joint a number, the two poses apart, the hands down to
//      a low block; a lively hero shows no idle reaction with its hands on one
//   All of it:
//  13. a game with no shove goes as it did: a body with shove among solids not marked, and one without among marked ones
//  14. random input among blocks, walls and water with every option on: no error, no number that isn't one, no block
//      ever in a wall, in another or over a drop; the same seed gives the same run
// Usage: node tools/moves/shove.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load('full', { modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), near = (a, b, e = 1e-6) => Math.abs(a - b) <= e;
const rng = seed => { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const last = R => R.log[R.log.length - 1];

// the test's own shapes: a crate (16 square, 14 high), a tall one, a long one, a slab too low to shove, a deck to stand on
E.SHAPES.crate = { parts: [['box', 'oak', [0, 0, 0], [16, 16, 14]]] };
E.SHAPES.tall = { parts: [['box', 'oak', [0, 0, 0], [16, 16, 30]]] };
E.SHAPES.long = { parts: [['box', 'oak', [0, 0, 0], [32, 12, 14]]] };
E.SHAPES.slab = { parts: [['box', 'oak', [0, 0, 0], [16, 16, 2]]] };
E.SHAPES.deck = { parts: [['box', 'oak', [0, 0, 0], [64, 64, 8]]] };

// maps of 16-unit cells: '#' a wall 48 high, 'a' a floor 12 up, 'b' a floor 2 up, '~' deep water (blocked floor)
const TYPES = { 1: { h: 48 }, 2: { h: 12 }, 3: { h: 2 } }, LEGEND = { '#': 1, a: 2, b: 3, '~': { floor: 'water', block: true } };
const flat = (w = 30, h = 20) => new E.TileMap({ w, h });
const tiles = rows => new E.TileMap({ rows, legend: LEGEND, types: TYPES });
const lane = (mid, n = 13, w = 30) => tiles(Array.from({ length: n }, () => mid.padEnd(w, '.')));   // every row the same: what is in the way lies right across it
const crate = (x = 120, y = 104, o) => map => { const s = map.solid(o && o.shape || 'crate', x, y, o && o.z || 0, o && o.facing !== undefined ? { facing: o.facing } : undefined); s.pushable = o && o.pushable !== undefined ? o.pushable : true; return [s]; };

/** a hero and its blocks: go(i, hero, S, R) gives the intent (or an input) of step i; solids(map) places the blocks;
 *  each(l, hero, S, R) sees every step. R.log has every step, R.nan counts numbers that are none */
function play({ map = flat(), solids = crate(), at = [80, 104], o = {}, go = () => ({ move: [1, 0] }), steps = 240, each, rigO, face = 0 }) {
  const S = solids(map), hero = new E.Mover(Object.assign({ x: at[0], y: at[1], z: at[2] || 0, r: 5, facing: face, shove: true }, o)), rig = new E.Humanoid(Object.assign({ build: 'heroic', seed: 7 }, rigO));
  const R = { map, S, s: S[0], hero, rig, log: [], nan: 0, err: null }, v0 = map.version;
  try {
    for (let i = 0; i < steps; i++) {
      const c = go(i, hero, S, R); if (c && c.st) c.st.i = i;
      hero.update(DT, map, c || {});
      const rs = hero.rigState(); rig.update(DT, rs);
      if (![hero.x, hero.y, hero.z, hero.vx, hero.vy, hero.vz, hero.facing, hero.shoveStep].every(Number.isFinite)) R.nan++;
      for (const k in rig.J) { const q = rig.J[k]; if (q && !(Number.isFinite(q[0]) && Number.isFinite(q[1]) && Number.isFinite(q[2]))) R.nan++; }
      const s = S[0], l = { i, x: hero.x, y: hero.y, z: hero.z, vx: hero.vx, vy: hero.vy, g: hero.onGround, f: hero.facing, sh: hero.shoving, pull: hero.pulling, st: hero.shoveStep, bx: s ? s.px : 0, by: s ? s.py : 0, rs };
      if (each) each(l, hero, S, R); R.log.push(l);
    }
  } catch (e) { R.err = e; }
  R.ver = map.version === v0;
  return R;
}
const fine = R => !R.err && R.nan === 0 && warns.length === 0;
const firstSh = R => R.log.findIndex(l => l.sh), firstMove = R => R.log.findIndex(l => l.st > 0);
const mInput = (f, map = { jump: 1, crouch: 1, sprint: 1, pull: 1 }) => { const st = { i: 0 }; return { st, map, move: () => f(st.i).move || [0, 0], down: a => !!f(st.i)[a], pressed: a => !!f(st.i)[a] && !f(st.i - 1)[a] }; };

console.log('\nShoving: a mover pushes and pulls blocks (engine/my-3d2dge.js, sections 17m and 21g)\n');

// ---------------------------------------------------------------------------------------------------------------
console.log('1. map.solidFits');
{
  const map = flat(), s = map.solid('crate', 120, 104, 0), v = map.version;
  check('on free floor a solid fits where it stands and anywhere clear', map.solidFits(s) === true && map.solidFits(s, 200, 150) === true && map.solidFits(s, 200) === true && map.solidFits(s, undefined, 60) === true);
  check('it moves nothing and leaves the map as it was', s.px === 120 && s.py === 104 && s.x === 120 && s.moved === false && map.version === v && map.solids.length === 1);
  check("not over the map's edge: flush with it, yes", map.solidFits(s, 8, 104) === true && map.solidFits(s, 7.9, 104) === false && map.solidFits(s, 120, 8) === true && map.solidFits(s, 120, 7.5) === false && map.solidFits(s, 30 * 16 - 8, 104) === true && map.solidFits(s, 30 * 16 - 7.5, 104) === false && map.solidFits(s, -40, 104) === false);
  const W = lane('..........#'), w = W.solid('crate', 120, 104, 0);   // a wall from x 160 to 176
  check('not in a wall: flush against it, yes', W.solidFits(w, 152, 104) === true && W.solidFits(w, 152.5, 104) === false && W.solidFits(w, 168, 104) === false && W.solidFits(w, 184, 104) === true);
  const L = lane('..........~~'), l = L.solid('crate', 120, 104, 0);   // deep water from x 160 to 192
  check('not over blocked floor (deep water): up to its edge, yes', L.solidFits(l, 152, 104) === true && L.solidFits(l, 153, 104) === false && L.solidFits(l, 176, 104) === false);
  const o = map.solid('crate', 200, 104, 0);
  check('not in another solid: touching it, yes; itself does not count', map.solidFits(s, 184, 104) === true && map.solidFits(s, 185, 104) === false && map.solidFits(s, 200, 104) === false && map.solidFits(s, 200, 120) === true && map.solidFits(o) === true);
  check('nor in the air, over the floor or over another solid: it stands on its floor', map.solidFits(s, 120, 104, 5) === false && map.solidFits(s, 200, 104, 30) === false && map.solidFits(s, 200, 104, 13) === false && map.solidFits(s, 200, 104, 14) === true);
  const P = lane('aaaaaaaaaa....'), p = P.solid('crate', 120, 104, 12);   // a floor 12 up, to x 160
  check('on a raised floor: not out over the drop, not down on the lower floor at that height', P.solidFits(p) === true && P.solidFits(p, 152, 104) === true && P.solidFits(p, 153, 104) === false && P.solidFits(p, 200, 104) === false && P.solidFits(p, 200, 104, 0) === true);
  const T = lane('..........bb..'), t = T.solid('crate', 120, 104, 0);   // a step 2 up from x 160 to 192
  check('not up a step, however low: on it at its height, yes', T.solidFits(t, 152, 104) === true && T.solidFits(t, 153, 104) === false && T.solidFits(t, 176, 104, 2) === true && T.solidFits(t, 176, 104, 0) === false);
  const D = flat(), d = D.solid('deck', 200, 150, 0), c = D.solid('crate', 200, 150, 8);
  check("on another solid's top: all of it on, yes; part of it off, no", D.solidFits(c) === true && D.solidFits(c, 224, 150) === true && D.solidFits(c, 225, 150) === false && D.solidFits(d) === true);
  const q = W.solid('crate', 100, 40, 0, { facing: Math.PI / 4 }), hd = 8 * Math.SQRT2;   // turned an eighth: its corner leads
  check('a turned solid is fitted as it stands: its corner to the wall', W.solidFits(q, 160 - hd - .05, 40) === true && W.solidFits(q, 160 - hd + .2, 40) === false);
  check('{ facing } asks for it turned', W.solidFits(w, 150, 104) === true && W.solidFits(w, 150, 104, 0, { facing: Math.PI / 4 }) === false && W.solidFits(w, 140, 104, 0, { facing: Math.PI / 4 }) === true && w.o.facing === undefined);
  check('nothing, or what is no solid of a map: false, and no error', map.solidFits(null) === false && map.solidFits(undefined, 1, 2) === false && map.solidFits({ x: 1 }) === false && warns.length === 0, warns[0]);
}

// ---------------------------------------------------------------------------------------------------------------
console.log('2. a push');
{
  const R = play({}), a = firstSh(R), m = firstMove(R), s = R.s;
  check('running at a face of the block, it takes it: shoving is the block, from the step it reaches it', fine(R) && a > 0 && R.log[a].sh === s && R.log.slice(a).every(l => l.sh === s) && R.log.slice(0, a).every(l => l.sh === null), R.err ? String(R.err.stack).slice(0, 300) : `step ${a}`);
  check('it leans for shoveDelay (.25 s) and the block stays: 30 steps, the body at rest, shoveStep 0', m - a === 30 && R.log.slice(a, m).every(l => l.bx === 120 && l.st === 0 && l.vx === 0 && l.vy === 0 && l.x === R.log[a].x), `${m - a} steps`);
  const run = R.log.slice(m), gap = l => l.bx - 8 - l.x - 5;
  check('then the block gives: 30 a second, a quarter of a unit a step, in shoveStep', run.every(l => near(l.st, .25, 1e-9)) && near(last(R).bx, 120 + run.length * .25, 1e-6), `${f2(last(R).bx)} after ${run.length} steps`);
  check('straight along its own axis, the body walking behind it at the same speed and the same gap', run.every(l => l.by === 104 && l.y === 104 && near(l.vx, 30, 1e-6) && l.vy === 0 && near(gap(l), gap(R.log[a]), 1e-6)) && gap(R.log[a]) > -.5 && gap(R.log[a]) <= 1.5, `a gap of ${f2(gap(R.log[a]))}`);
  check('on the ground, facing the block, never pulling; the block has moved and the map keeps its version', R.log.slice(a).every(l => l.g && !l.pull && near(Math.cos(l.f), 1, 1e-3)) && s.moved === true && R.ver);
  check('the block is where the map says it is: its walls and its top', R.map.groundAt(s.px, s.py, 3, 30, 2) === 14 && R.map.groundAt(120, 104, 3, 30, 2) === (s.px - 8 > 123 ? 0 : 14));
  const Wk = play({ go: () => ({ move: [.4, 0] }), steps: 400 });
  check('at a walk it pushes as well', fine(Wk) && firstMove(Wk) > 0 && last(Wk).bx > 130 && last(Wk).sh === Wk.s, `the block at ${f1(last(Wk).bx)}`);
}

// ---------------------------------------------------------------------------------------------------------------
console.log('3. its numbers, its sides');
{
  const D0 = play({ o: { shoveDelay: 0 } }), D1 = play({ o: { shoveDelay: 1 }, steps: 300 });
  check('shoveDelay: 0 gives at once, 1 after a second', firstMove(D0) === firstSh(D0) && firstMove(D1) - firstSh(D1) === 120, `${firstMove(D0) - firstSh(D0)} and ${firstMove(D1) - firstSh(D1)} steps`);
  const F = play({ o: { shoveSpeed: 60 } }), H = play({ solids: crate(120, 104, { pushable: .5 }) });
  check('shoveSpeed: 60 is twice as fast; a block with pushable .5 goes at half the speed', F.log.slice(firstMove(F)).every(l => near(l.st, .5, 1e-9) && near(l.vx, 60, 1e-6)) && firstMove(H) > 0 && H.log.slice(firstMove(H)).every(l => near(l.st, .125, 1e-9) && near(l.vx, 15, 1e-6)));
  const side = (at, mv) => play({ at, go: () => ({ move: mv }), face: Math.atan2(mv[1], mv[0]) });
  const Wt = side([160, 104], [-1, 0]), N = side([120, 64], [0, 1]), So = side([120, 144], [0, -1]);
  check('from each side the block goes the way it is pushed', fine(Wt) && fine(N) && fine(So) && last(Wt).bx < 110 && last(Wt).by === 104 && last(N).by > 114 && last(N).bx === 120 && last(So).by < 94 && last(So).bx === 120, `to (${f1(last(Wt).bx)}, ${f1(last(Wt).by)}), (${f1(last(N).bx)}, ${f1(last(N).by)}), (${f1(last(So).bx)}, ${f1(last(So).by)})`);
  const Lg = play({ solids: crate(130, 104, { shape: 'long' }) }), Le = play({ solids: crate(130, 104, { shape: 'long' }), at: [130, 70], go: () => ({ move: [0, 1] }), face: Math.PI / 2 });
  check('a long block by its end and by its side', last(Lg).bx > 135 && last(Lg).by === 104 && last(Le).by > 110 && last(Le).bx === 130);
  // a block turned an eighth: pushed at its lower left face, it goes up and to the right, along its own axis
  const a = Math.PI / 4, T = play({ solids: crate(140, 104, { facing: a }), at: [140 - 30 * Math.cos(a), 104 - 30 * Math.sin(a)], go: () => ({ move: [Math.cos(a), Math.sin(a)] }), face: a });
  const dx = last(T).bx - 140, dy = last(T).by - 104;
  check('a turned block goes along its own axis, the body square to its face', fine(T) && firstMove(T) > 0 && dx > 10 && near(dx, dy, 1e-6) && near(last(T).f, a, 1e-3), `moved (${f1(dx)}, ${f1(dy)})`);
  const O = play({ solids: crate(140, 104, { facing: a }), at: [100, 104] });   // straight at its corner
  check('run at its corner, it is not shoved', fine(O) && O.log.every(l => !l.sh) && last(O).bx === 140);
}

// ---------------------------------------------------------------------------------------------------------------
console.log('4. what ends a push');
{
  const stop = play({ go: i => ({ move: i < 150 ? [1, 0] : [0, 0] }), steps: 260 }), at150 = stop.log[149].bx;
  check('the stick let go: it lets go on that step, the block stays where it is, and the body stops', fine(stop) && stop.log[149].sh === stop.s && stop.log[150].sh === null && stop.log[150].st === 0 && last(stop).bx === at150 && Math.abs(last(stop).vx) < 1e-6, `the block at ${f2(at150)}`);
  const ang = d => play({ go: i => i < 150 ? { move: [1, 0] } : { move: [Math.cos(d * Math.PI / 180), Math.sin(d * Math.PI / 180)] }, steps: 200 });
  const in40 = ang(40), out50 = ang(50);
  check('steered up to 40 degrees off the face it keeps pushing, straight; at 50 it lets go and walks off', in40.log.slice(150).every(l => l.sh && near(l.st, .25, 1e-9) && l.by === 104 && l.y === 104) && out50.log.slice(150).every(l => !l.sh && l.st === 0) && last(out50).bx === out50.log[149].bx && last(out50).y > 105);
  const J = play({ go: i => ({ move: [1, 0], jumpPressed: i === 150 }), steps: 200 });
  check('a jump: it lets go and goes up (a block its height is climbed as any ledge is)', fine(J) && J.log[150].sh === null && J.log.slice(150).every(l => l.st === 0 && !l.sh && l.bx === J.log[149].bx) && Math.max(...J.log.slice(150).map(l => l.z)) > 10, `up to ${f1(Math.max(...J.log.slice(150).map(l => l.z)))}`);
  const Jf = play({ solids: crate(120, 104, { shape: 'tall' }), go: i => ({ move: [1, 0], jumpPressed: i === 150 }), steps: 200, o: { climb: false } });
  check('a body that climbs nothing: it lets go and jumps', fine(Jf) && Jf.log[150].sh === null && Jf.log.slice(151, 160).every(l => !l.g && !l.sh && l.st === 0), `up to ${f1(Math.max(...Jf.log.slice(150).map(l => l.z)))}`);
  const C = play({ go: i => ({ move: [1, 0], crouch: i >= 150 }), steps: 200 });
  check('a crouch: it lets go, and a crouched body shoves nothing', fine(C) && C.log.slice(150).every(l => !l.sh && l.st === 0) && last(C).bx === C.log[149].bx);
  const back = play({ go: i => ({ move: i < 150 ? [1, 0] : i < 200 ? [-1, 0] : [1, 0] }), steps: 400 }), again = back.log.findIndex((l, i) => i >= 200 && l.sh);
  check('walked away and back: it leans anew before the block gives again', again > 200 && back.log.findIndex((l, i) => i >= 200 && l.st > 0) - again === 30 && last(back).bx > back.log[199].bx);
  const K = play({ go: (i, h) => { if (i === 150) h.knock({ x: h.x + 10, y: h.y }, { force: 60 }); return { move: [1, 0] }; }, steps: 200, o: { hits: true } });
  check('a hit: it lets go at once and the block stays where it was', fine(K) && K.log[150].sh === null && K.log.slice(150, 160).every(l => l.st === 0 && l.bx === K.log[149].bx));
}

// ---------------------------------------------------------------------------------------------------------------
console.log('5. what is never shoved');
{
  const still = R => fine(R) && R.log.every(l => !l.sh && l.st === 0 && !l.pull) && last(R).bx === R.log[0].bx && last(R).by === R.log[0].by;
  const N = play({ solids: crate(120, 104, { pushable: false }) }), U = play({ solids: map => [map.solid('crate', 120, 104, 0)] });
  check('a solid not marked pushable is the wall it was: the body stops at it', still(N) && still(U) && last(U).x < 107.1 && last(U).x > 106.5, `the body at ${f2(last(U).x)}`);
  const off = play({ o: { shove: false } }), dflt = play({ o: { shove: undefined } });
  check('a body with no shove does not move a marked one', still(off) && still(dflt) && last(off).x === last(U).x);
  const low = play({ solids: crate(120, 104, { shape: 'slab' }) });
  check('a block low enough to step onto is stepped onto', still(low) && last(low).x > 150);
  const up = play({ map: lane('......aaaaaa'), solids: crate(130, 104, { z: 12 }) });   // the block up on a floor 12 high, the body below at its foot
  check('one on another floor is not reached', still(up));
  const cor = play({ at: [80, 113.5] }), edge = play({ at: [80, 111] });   // its middle past the face's end; just inside it
  check('at a corner, its middle past the end of the face, it shoves nothing; with its middle on the face it does', still(cor) && last(cor).y > 113.5 && firstMove(edge) > 0 && last(edge).by === 104);
  const T = play({ go: (i, h) => { if (i === 30) h.twirl(); return { move: [1, 0] }; }, steps: 70, o: { shoveDelay: 0 } });
  check('in a twirl it shoves nothing', fine(T) && T.log.slice(30, 60).every(l => !l.sh && l.st === 0) && T.log.some((l, i) => i >= 30 && i < 60 && T.hero.twirlTime !== 0));
  const things = [], G = play({ o: { grab: true, shoveDelay: 0 }, at: [60, 104], steps: 300, go: (i, h, S, R) => { if (i === 0) { const b = new E.Body({ x: 72, y: 104, r: 3, h: 6 }); things.push(b); R.thing = b; } things[0].update(DT, R.map); if (i === 20) h.take(things[0], 20); return { move: i < 60 ? [0, 0] : [1, 0] }; } });
  check('with its hands full it shoves nothing', fine(G) && !!G.hero.holding && still(G), G.err ? String(G.err.stack).slice(0, 200) : `holding ${!!G.hero.holding}`);
  const A = play({ go: (i, h) => { if (i === 80) h.z += 0; return { move: [1, 0] }; }, at: [80, 104, 20], steps: 30 });
  check('in the air it shoves nothing', A.log.filter(l => !l.g).every(l => !l.sh));
}

// ---------------------------------------------------------------------------------------------------------------
console.log('6. what stops the block');
{
  // the block is pushed east along a lane until something lies across it: it stops short of it and the body strains
  const stopAt = (name, map, limit, solids = crate(), extra = () => true) => {
    const R = play({ map, solids, steps: 700 }), s = R.s, e = R.log.findIndex((l, i) => i > firstMove(R) && l.st === 0);
    check(name, fine(R) && e > 0 && R.log.slice(e).every(l => l.st === 0 && l.sh === s && l.bx === R.log[e].bx && l.vx === 0 && l.rs.run === .4) && last(R).bx <= limit + 1e-9 && last(R).bx > limit - .26 && R.map.solidFits(s) && extra(R), `the block stops at ${f2(last(R).bx)} (as far as ${limit})`);
    return R;
  };
  stopAt('a wall: flush against it, never in it', lane('..............#'), 224 - 8);
  stopAt("the map's edge", flat(14, 13), 14 * 16 - 8);
  stopAt('blocked floor (deep water): at its edge', lane('..............~~~'), 224 - 8);
  stopAt('another solid: against it, and that one is not moved', flat(), 200 - 16, map => { const a = crate()(map), b = map.solid('crate', 200, 104, 0); b.pushable = true; return [a[0], b]; }, R => R.S[1].px === 200 && R.S[1].moved === false);
  stopAt('a step up, however low', lane('..............bb'), 224 - 8);
  const Sw = play({ map: lane('..............~~~'), steps: 700, o: { swim: true } });
  check('a swimmer shoves no block into the water it may swim in', fine(Sw) && last(Sw).bx === 216 && last(Sw).st === 0 && last(Sw).sh === Sw.s && !Sw.hero.swimming);
  const D = play({ map: lane('aaaaaaaaaaaaaa....'), solids: crate(120, 104, { z: 12 }), at: [80, 104, 12], steps: 700 });   // a floor 12 up, to x 224
  check('a drop: the block stops at the edge and does not go over', fine(D) && firstMove(D) > 0 && last(D).bx <= 216 && last(D).bx > 215.74 && D.s.z === 12 && last(D).st === 0 && last(D).sh === D.s && last(D).z === 12, `at ${f2(last(D).bx)}`);
  const B = stopAt('a wall again', lane('..............#'), 216), R2 = play({ map: B.map, solids: () => B.S, at: [B.hero.x, 104], go: i => ({ move: i < 60 ? [1, 0] : [-1, 0], pull: i >= 60 }), steps: 200 });
  check('and from there it can be pulled back', fine(R2) && last(R2).bx < 200, `to ${f1(last(R2).bx)}`);
}

// ---------------------------------------------------------------------------------------------------------------
console.log('7. a pull');
const AT = [106.5, 104], gapOf = l => l.bx - 8 - l.x - 5;   // at the crate's west face, half a unit off it, facing it
{
  const P = play({ at: AT, go: () => ({ move: [-1, 0], pull: true }), steps: 200 });
  check('pull held and the stick away: it takes hold at once and drags the block after it, 30 a second', fine(P) && P.log.every(l => l.sh === P.s && l.pull === true && near(l.st, .25, 1e-9) && near(l.vx, -30, 1e-6) && l.vy === 0) && near(last(P).bx, 120 - 200 * .25, 1e-6), `the block at ${f2(last(P).bx)}`);
  check('it backs off facing the block, the gap between them as it was, in a straight line', P.log.every(l => near(Math.cos(l.f), 1, 1e-6) && near(gapOf(l), .5, 1e-6) && l.y === 104 && l.by === 104 && l.g) && P.ver);
  const Q = play({ at: AT, go: () => ({ move: [1, 0], pull: true }), steps: 100 });
  check('the stick toward it: it pushes with no wait', fine(Q) && Q.log.every(l => l.sh === Q.s && !l.pull && near(l.st, .25, 1e-9) && near(gapOf(l), .5, 1e-6)) && near(last(Q).bx, 145, 1e-6));
  const Hd = play({ at: AT, go: () => ({ move: [0, 0], pull: true }), steps: 100 }), Sd = play({ at: AT, go: () => ({ move: [0, 1], pull: true }), steps: 100 });
  check('with neither, or the stick along the face: it stands holding on, and nothing moves', fine(Hd) && fine(Sd) && [Hd, Sd].every(R => R.log.every(l => l.sh === R.s && !l.pull && l.st === 0 && l.bx === 120 && l.x === AT[0] && l.y === 104 && l.vx === 0 && l.vy === 0)));
  const Lt = play({ at: AT, go: i => ({ move: [-1, 0], pull: i < 60 }), steps: 120 });
  check('pull let go: it lets go of the block, which stays, and walks away', fine(Lt) && Lt.log[59].sh === Lt.s && Lt.log[60].sh === null && !Lt.log[60].pull && last(Lt).bx === Lt.log[59].bx && last(Lt).x < Lt.log[59].x - 20);
  const Tu = play({ at: AT, go: i => ({ move: i < 80 ? [-1, 0] : i < 160 ? [1, 0] : [-1, 0], pull: true }), steps: 240 });
  check('to and fro without letting go: back, forth and back again, never a wait', fine(Tu) && Tu.log.every(l => l.sh === Tu.s && near(l.st, .25, 1e-9)) && near(Tu.log[79].bx, 100, 1e-6) && near(Tu.log[159].bx, 120, 1e-6) && near(last(Tu).bx, 100, 1e-6) && Tu.log[100].pull === false && last(Tu).pull === true);
  const Hv = play({ at: AT, solids: crate(120, 104, { pushable: .5 }), go: () => ({ move: [-1, 0], pull: true }), steps: 100 });
  check('a heavy block is pulled at its own speed', Hv.log.every(l => near(l.st, .125, 1e-9) && near(l.vx, -15, 1e-6)));
  const inp = mInput(() => ({ move: [-1, 0], pull: true })), In = play({ at: AT, go: () => inp, steps: 100 });
  check('an input action named pull, held, does the same', fine(In) && In.log.every(l => l.sh === In.s && l.pull && near(l.st, .25, 1e-9)) && near(last(In).bx, 95, 1e-6));
  const inp2 = mInput(() => ({ move: [-1, 0], pull: true }), { jump: 1, crouch: 1, sprint: 1 }), I2 = play({ at: AT, go: () => inp2, steps: 100 });
  check('an input with no such action pulls nothing', fine(I2) && I2.log.every(l => !l.sh && !l.pull && l.st === 0) && last(I2).bx === 120 && last(I2).x < 60);
}

// ---------------------------------------------------------------------------------------------------------------
console.log('8. what it takes hold of');
{
  const away = play({ at: AT, face: Math.PI, go: () => ({ move: [-1, 0], pull: true }), steps: 60 });
  check('not a block behind its back: facing away, it walks away', fine(away) && away.log.every(l => !l.sh && l.st === 0) && last(away).bx === 120);
  const turn = play({ at: AT, face: Math.PI, go: () => ({ move: [1, 0], pull: true }), steps: 60 });
  check('the stick toward a block behind it: it turns to it and pushes', fine(turn) && turn.log.every(l => l.sh === turn.s) && last(turn).bx > 130 && near(Math.cos(last(turn).f), 1, 1e-3));
  const r29 = play({ at: [107 - 2.9, 104], go: () => ({ move: [-1, 0], pull: true }), steps: 60 }), r35 = play({ at: [107 - 3.5, 104], go: () => ({ move: [-1, 0], pull: true }), steps: 60 });
  check('within 3 of the face it reaches it, the gap kept; past that it does not', r29.log.every(l => l.sh && near(gapOf(l), 2.9, 1e-6)) && near(last(r29).bx, 105, 1e-6) && r35.log.every(l => !l.sh) && last(r35).bx === 120);
  const run = play({ at: [60, 104], go: () => ({ move: [1, 0], pull: true }), steps: 120 }), a = firstSh(run);
  check('run at it with pull held: it takes it on reaching it and pushes with no wait', fine(run) && a > 0 && run.log[a].st > 0 && run.log.slice(a).every(l => l.sh && near(l.st, .25, 1e-9)));
  const two = play({ at: AT, solids: map => { const a = crate()(map), b = map.solid('crate', 93, 104, 0); b.pushable = true; b.o = b.o || {}; return [a[0], b]; }, face: 0, go: () => ({ move: [0, 0], pull: true }), steps: 30 });
  check('between two blocks it takes the one it faces', fine(two) && two.log.every(l => l.sh === two.S[0]));
  const no = play({ at: AT, o: { shove: { pull: false } }, go: () => ({ move: [-1, 0], pull: true }), steps: 60 }), noP = play({ o: { shove: { pull: false } } });
  check('shove: { pull: false } leaves the pull out, and the push in', fine(no) && no.log.every(l => !l.sh && !l.pull) && last(no).bx === 120 && firstMove(noP) - firstSh(noP) === 30 && last(noP).bx > 150);
  const noPush = play({ at: AT, o: { shove: { pull: false } }, go: () => ({ move: [1, 0], pull: true }), steps: 60 });
  check('and with it out, pull held changes nothing: the push waits as ever', noPush.log.slice(0, 29).every(l => l.sh && l.st === 0) && noPush.log[30].st > 0);
}

// ---------------------------------------------------------------------------------------------------------------
console.log('9. what stops a pull');
{
  // the body backs west with the block until something lies behind it: both stop, the block never against its chest
  const stopAt = (name, map, limit, o = {}) => {
    const R = play(Object.assign({ map, at: [AT[0], 104, o.z || 0], go: () => ({ move: [-1, 0], pull: true }), steps: 500 }, o.z ? { solids: crate(120, 104, { z: o.z }) } : {}, o.solids ? { solids: o.solids } : {}));
    const e = R.log.findIndex(l => l.st === 0);
    check(name, fine(R) && e > 10 && R.log.slice(e).every(l => l.st === 0 && l.sh === R.s && l.pull && l.x === R.log[e].x && l.bx === R.log[e].bx && l.vx === 0) && R.log.every(l => near(gapOf(l), .5, 1e-6) && l.g && l.z === (o.z || 0)) && !R.hero.inHazard && Math.abs(last(R).x - limit) <= .3, `the body stops at ${f2(last(R).x)} (as far as ${limit}), the block at ${f2(last(R).bx)}`);
    return R;
  };
  stopAt('a wall behind the body: it stops with its back to it', lane('...#'), 64 + 5);
  stopAt('blocked floor (deep water) behind it: it stops on the bank', lane('~~~~'), 64 + 5);
  const Sw = play({ map: lane('~~~~'), at: AT, go: () => ({ move: [-1, 0], pull: true }), steps: 500, o: { swim: true } });
  check('a swimmer too: a pull does not back it into the water', fine(Sw) && Math.abs(last(Sw).x - 69) <= .3 && last(Sw).st === 0 && last(Sw).sh === Sw.s && Sw.log.every(l => l.g && l.z === 0) && !Sw.hero.swimming, `it stops at ${f2(last(Sw).x)}`);
  stopAt('a drop behind it: it stops at the edge and does not step off', lane('....aaaaaaaaaaaaaaaa'), 64 + 5, { z: 12 });
  stopAt('another solid behind it', flat(), 78 + 5, { solids: map => { const a = crate()(map); map.solid('crate', 70, 104, 0); return a; } });
  const E2 = stopAt("the map's edge behind it", flat(), 5);
  check('and from there it pushes the block away again', (() => { const R = play({ map: E2.map, solids: () => E2.S, at: [E2.hero.x, 104], go: () => ({ move: [1, 0], pull: true }), steps: 100 }); return fine(R) && near(last(R).bx - R.log[0].bx, 24.75, 1e-6); })());
}

// ---------------------------------------------------------------------------------------------------------------
console.log('10. whole steps');
{
  const g16 = { shove: { grid: 16 } };
  const G = play({ o: g16, go: i => ({ move: i < 80 ? [1, 0] : [0, 0] }), steps: 300 }), m = firstMove(G), e = G.log.findIndex((l, i) => i > m && l.st === 0);
  check('shove: { grid: 16 }: one push is one whole step, finished with the stick let go', fine(G) && m > 0 && m < 80 && e - m === 64 && last(G).bx === 136 && G.log.slice(m, e).every(l => l.sh === G.s && near(l.vx, 30, 1e-6)) && G.log.slice(e + 1).every(l => !l.sh && l.bx === 136), `${e - m} steps, to ${last(G).bx}`);
  check('the body goes with it, the gap as it was', near(gapOf(G.log[e - 1]), gapOf(G.log[m - 1]), 1e-6) && near(G.log[e - 1].x - G.log[m - 1].x, 16, 1e-6));
  const H = play({ o: g16, steps: 400 }), hm = firstMove(H);
  check('the stick held: step after step with no wait between, each ending on its spot', fine(H) && H.log.slice(hm).every(l => near(l.st, .25, 1e-9)) && [64, 128, 192].every(k => near(H.log[hm + k - 1].bx, 120 + k / 4, 1e-9) && H.log[hm + k - 1].bx % 16 === 8));
  const N = play({ o: g16, solids: crate(126, 104), map: lane('.........#'), steps: 300 });   // 10 free before the wall at x 144
  check('a step starts only where the whole of it is free: 10 before a wall, the block does not move at all', fine(N) && firstSh(N) > 0 && N.log.every(l => l.st === 0 && l.bx === 126) && last(N).rs.run === .4);
  const K = play({ o: Object.assign({ hits: true }, g16), go: (i, h) => { if (i === 90) h.knock({ x: h.x + 10, y: h.y }, { force: 60 }); return { move: i < 90 ? [1, 0] : [0, 0] }; }, steps: 300 }), km = firstMove(K), ke = K.log.findIndex((l, i) => i > km && l.st === 0);
  check('the body knocked off mid-step: the block finishes the step alone, on its spot', fine(K) && km < 90 && K.log.slice(90, ke).every(l => l.sh === null && near(l.st, .25, 1e-9)) && ke - km === 64 && last(K).bx === 136 && last(K).x < K.log[89].x, `it ends at ${last(K).bx}, the body at ${f1(last(K).x)}`);
  const J = play({ o: g16, go: i => ({ move: [1, 0], jumpPressed: i === 90, crouch: i === 95 }), steps: 73 + 64 });
  check('a jump or a crouch pressed mid-step does not break it off', fine(J) && J.log[firstMove(J) + 63].bx === 136);
  const P = play({ o: g16, at: AT, go: i => ({ move: i < 10 ? [-1, 0] : [0, 0], pull: i < 10 }), steps: 200 });
  check('a pull is a whole step too: the block 16 back, the body with it, though pull was let go', fine(P) && last(P).bx === 104 && near(P.log[63].x, AT[0] - 16, 1e-6) && last(P).x > AT[0] - 18 && P.log.slice(0, 64).every(l => l.sh === P.s && l.pull && near(Math.cos(l.f), 1, 1e-6)) && !last(P).sh);
  const g32 = play({ o: { shove: { grid: 32 } }, map: lane('............#'), steps: 500 });   // free: 192 - 128 = 64, two steps of 32
  check('grid: 32 by a wall 64 off: two steps and no third', fine(g32) && last(g32).bx === 184 && last(g32).st === 0 && last(g32).sh === g32.s);
  const Hg = play({ o: g16, solids: crate(120, 104, { pushable: .5 }), go: i => ({ move: i < 80 ? [1, 0] : [0, 0] }), steps: 300 });
  check('a heavy block takes its step at its own speed', last(Hg).bx === 136 && Hg.log.filter(l => l.st > 0).length === 128);
}

// ---------------------------------------------------------------------------------------------------------------
console.log('11. riders and bystanders');
{
  const rider = new E.Body({ x: 123, y: 101, z: 14, r: 3 }), by = new E.Body({ x: 150, y: 104, z: 0, r: 3, friction: 6 }); let riding = true, inside = 0, rode = 0;
  const R = play({ steps: 400, each: (l, h, S, R) => { rider.update(DT, R.map); by.update(DT, R.map); if (rider.riding !== S[0] || !near(rider.x - S[0].px, 3, 1e-6) || !near(rider.y - S[0].py, -3, 1e-6) || rider.z !== 14) riding = false; if (by.x - 3 < S[0].px + 8 - .3 && Math.abs(by.y - S[0].py) < 8) inside++; if (h.riding) rode++; } });
  check('what stands on the block rides it: the same spot of it every step', fine(R) && riding && last(R).bx > 190, `the block went to ${f1(last(R).bx)}`);
  check('what stands in its way on the floor is pushed along, never inside it', inside === 0 && by.x > last(R).bx + 8 && by.x < last(R).bx + 13, `the bystander at ${f1(by.x)}, the block's face at ${f1(last(R).bx + 8)}`);
  check('the body that shoves rides nothing', rode === 0 && R.hero.riding === null);
  const on = play({ at: [120, 104, 14], steps: 200 });
  check('standing on the block it shoves nothing: it walks off it', fine(on) && on.log.every(l => !l.sh && l.st === 0) && last(on).bx === 120 && last(on).x > 140 && last(on).z === 0);
  const dk = play({ solids: map => { map.solid('deck', 120, 104, 0); const c = map.solid('crate', 120, 104, 8); c.pushable = true; return [c]; }, at: [100, 104, 8], steps: 400 });
  check("a block on another solid's top is shoved across it and stops at its edge", fine(dk) && near(last(dk).bx, 144, .26) && last(dk).bx <= 144 && dk.s.z === 8 && last(dk).z === 8 && last(dk).sh === dk.s, `at ${f2(last(dk).bx)}`);
}

// ---------------------------------------------------------------------------------------------------------------
console.log('12. the figure');
{
  const keys = l => ['push', 'pull', 'gripZ', 'run'].filter(k => l.rs[k] !== undefined).join(' ');
  const R = play({ go: i => i < 160 ? { move: [1, 0] } : i < 200 ? { move: [0, 0], pull: true } : i < 260 ? { move: [-1, 0], pull: true } : { move: [0, 0] }, steps: 300 }), a = firstSh(R), m = firstMove(R);
  check('leaning: push (how far ahead the face is), gripZ (how high its top), and its feet working in place (run)', keys(R.log[a]) === 'push gripZ run' && near(R.log[a].rs.push, 5 + gapOf(R.log[a]), 1e-6) && R.log[a].rs.gripZ === 14 && R.log[a].rs.run === .4 && R.log[a].rs.facing === 0, keys(R.log[a]));
  check('the block moving: push and gripZ, and it walks', keys(R.log[m + 5]) === 'push gripZ' && near(R.log[m + 5].rs.vx, 30, 1e-6));
  check('holding on: push, standing; pulling: pull; let go: none of them', keys(R.log[190]) === 'push gripZ' && R.log[190].rs.vx === 0 && keys(R.log[230]) === 'pull gripZ' && near(R.log[230].rs.pull, R.log[a].rs.push, 1e-6) && R.log[230].rs.facing === 0 && keys(last(R)) === '');
  const frame = (shape, go, n = 90) => { const P = play({ at: AT, solids: crate(120, 104, { shape }), go, steps: n }), J = P.rig.J; return { P, lean: J.shC[0] - J.hipC[0], hand: Math.max(J.handL[2], J.handR[2]), reach: Math.min(J.handL[0], J.handR[0]), feet: (J.footL[0] + J.footR[0]) / 2 }; };
  const pushT = frame('tall', () => ({ move: [0, 0], pull: true })), pullT = frame('tall', () => ({ move: [-1, 0], pull: true })), free = frame('tall', () => ({ move: [0, 0] }));
  check('the two poses apart: pushing it leans in, pulling it leans back, and both hands are out on the block', fine(pushT.P) && fine(pullT.P) && pushT.lean > 1.5 && pullT.lean < -1.5 && Math.abs(free.lean) < .5 && pushT.reach > 3.5 && pullT.reach > 3.5 && free.reach < 2, `the shoulders ${f1(pushT.lean)} and ${f1(pullT.lean)} ahead of the hips; the hands ${f1(pushT.reach)} and ${f1(pullT.reach)} ahead`);
  const pushC = frame('crate', () => ({ move: [0, 0], pull: true })), pullC = frame('crate', () => ({ move: [-1, 0], pull: true }));
  check('at a low block the hands come down to it: none above its top', pushC.hand <= 14 && pullC.hand <= 14 && pushT.hand > 18 && pullT.hand > 17, `the hands at ${f1(pushC.hand)} and ${f1(pullC.hand)} on a block 14 high, ${f1(pushT.hand)} and ${f1(pullT.hand)} on one 30 high`);
  const rig = new E.Humanoid({ build: 'heroic', seed: 3 }); for (let i = 0; i < 90; i++) rig.update(DT, { x: 0, y: 0, z: 0, vx: 0, vy: 0, facing: 0, pull: 6 });
  check('any game may ask the figure for it: { pull: 6 } leans it back, its hands 6 ahead', rig.J.shC[0] - rig.J.hipC[0] < -1.5 && near(Math.min(rig.J.handL[0], rig.J.handR[0]), 5.7, .8), `the hands ${f1(rig.J.handL[0])} ahead`);
  const idle = new Set(), L = play({ at: AT, o: { lively: true }, go: () => ({ move: [0, 0], pull: true }), steps: 3600, each: (l, h) => { for (const k of ['tap', 'stretch', 'sit', 'doze', 'look', 'teeter', 'pant']) if (l.rs[k]) idle.add(k); if (h.pushing) idle.add('pushing'); } });
  const idle2 = new Set(); play({ at: AT, o: { lively: true }, go: () => ({ move: [0, 0] }), steps: 3600, each: l => { for (const k of ['tap', 'stretch', 'sit', 'doze', 'look']) if (l.rs[k]) idle2.add(k); } });
  check('a lively hero shows no idle reaction with its hands on a block (30 s holding on), as it does standing free', fine(L) && idle.size === 0 && idle2.size > 0 && L.log.every(l => l.rs.push > 0), `holding: ${[...idle].join(' ') || 'none'}; free: ${[...idle2].join(' ')}`);
}

// ---------------------------------------------------------------------------------------------------------------
// a world to wander: walls, deep water, a raised floor with a step to it, and blocks of every kind
const WORLD = ['##############################', '#............................#', '#............................#', '#.......#....................#', '#.......#..........~~~~......#', '#..................~~~~......#', '#..................~~~~......#', '#............................#', '#....bbaaaa..................#', '#....bbaaaa..................#', '#....bbaaaa.........##.......#', '#............................#', '#............................#', '#............................#', '#............................#', '##############################'];
const BLOCKS = map => { const mk = (id, x, y, z, o, p = true) => { const s = map.solid(id, x, y, z, o); s.pushable = p; return s; }; return [mk('crate', 72, 56, 0), mk('crate', 200, 56, 0, undefined, .5), mk('tall', 232, 184, 0), mk('long', 400, 136, 0, { facing: Math.PI / 6 }), mk('crate', 136, 152, 12), mk('crate', 392, 200, 0), mk('long', 280, 40, 0)]; };
/** random play in that world: every option on, a hit now and then; half the time it roams, half it makes for a face of
 *  a block and leans on it or hauls at it. Returns a line that tells the whole run */
function wander(seed, steps, o = {}, marked = true, probe) {
  const r = rng(seed), map = tiles(WORLD), S = BLOCKS(map); if (!marked) for (const s of S) delete s.pushable;
  const hero = new E.Mover(Object.assign({ x: 120, y: 216, r: 5, acrobatics: true, grab: true, lively: true, hits: true, swim: true, ledge: true, twirl: true, staminaMax: 100 }, o)), rig = new E.Humanoid({ build: 'heroic', seed: 5 });
  const things = [new E.Body({ x: 150, y: 216, r: 3, h: 6, friction: 6 }), new E.Body({ x: 72, y: 56, z: 14, r: 3, h: 6, friction: 6 })];
  const at = S.map(s => [s.px, s.py]);
  let mv = [0, 0], pull = false, crouch = false, left = 0, sum = 0, bad = '', shoved = 0, pulled = 0, seek = null;
  for (let i = 0; i < steps && !bad; i++) {
    if (left-- <= 0) {
      left = 10 + (r() * 140 | 0); const a = (r() * 8 | 0) * Math.PI / 4 + (r() < .3 ? r() - .5 : 0), m = r(); mv = m < .12 ? [0, 0] : [Math.cos(a) * (m < .3 ? .4 : 1), Math.sin(a) * (m < .3 ? .4 : 1)]; pull = r() < .45; crouch = r() < .06;
      seek = r() < .55 ? [S[r() * S.length | 0], r() * 4 | 0, r() < .5] : null; if (seek) { left += 120; crouch = false; }
      if (hero.holding && r() < .6) hero.toss();
    }
    if (seek) {   // to the spot before a face of the block, then into it, or away from it with pull held
      const t = seek[0], n = [[1, 0], [-1, 0], [0, 1], [0, -1]][seek[1]], nx = n[0] * t.c - n[1] * t.s, ny = n[0] * t.s + n[1] * t.c, half = (seek[1] < 2 ? t.hx : t.hy) + 6.5, px = t.x + nx * half, py = t.y + ny * half, d = Math.hypot(px - hero.x, py - hero.y);
      mv = d > 1.5 && !hero.shoving ? [(px - hero.x) / d, (py - hero.y) / d] : pull && seek[2] && Math.cos(hero.facing - Math.atan2(-ny, -nx)) > .6 ? [nx, ny] : [-nx, -ny];
    }
    const c = { move: mv, pull, crouch, sprint: r() < .2, jumpPressed: r() < (seek ? .002 : .006), twirlPressed: r() < (seek ? .001 : .004) };
    if (r() < .0015) hero.knock({ x: hero.x + r() - .5, y: hero.y + r() - .5 }, { force: 40 + r() * 60 });
    if (r() < .002) hero.take(things[0], 12);
    hero.update(DT, map, c); for (const t of things) if (!t.heldBy) t.update(DT, map);
    rig.update(DT, hero.rigState());
    if (hero.shoveStep > 0) { shoved++; if (hero.pulling) pulled++; }
    if (![hero.x, hero.y, hero.z, hero.vx, hero.vy, hero.vz, hero.facing, hero.shoveStep].every(Number.isFinite)) bad = `step ${i}: a number of the body's is none`;
    for (const k in rig.J) { const q = rig.J[k]; if (q && !(Number.isFinite(q[0]) && Number.isFinite(q[1]) && Number.isFinite(q[2]))) bad = `step ${i}: joint ${k} is no number`; }
    S.forEach((s, k) => { if ((i === 0 || s.px !== at[k][0] || s.py !== at[k][1]) && !map.solidFits(s)) bad = `step ${i}: the block at (${f1(s.px)}, ${f1(s.py)}) no longer stands free`; at[k] = [s.px, s.py]; });
    if (hero.shoving && !S.includes(hero.shoving)) bad = `step ${i}: shoving what is no block`;
    if (hero.shoving && !hero.shoving.pushable) bad = `step ${i}: shoving a block not marked`;
    if (probe) { const e = probe(i, hero, S, map); if (e) bad = `step ${i}: ${e}`; }
    sum = (sum * 31 + Math.round(hero.x * 1000) + Math.round(hero.y * 1000) * 7 + S.reduce((t, s) => t + Math.round(s.px * 1000) + Math.round(s.py * 1000) * 3, 0)) % 2147483647;
  }
  return { bad, sum, shoved, pulled, moved: S.filter(s => s.moved).length, hero, S, line: () => [hero.x, hero.y, hero.z, hero.vx, hero.vy, hero.vz, hero.facing, hero.onGround, hero.stamina, ...S.map(s => s.px + ',' + s.py)].join(' ') };
}

console.log('13. a game with no shove goes as it did');
{
  // the same random input, the body compared with its twin: its place, its speed, its state, the blocks
  const A = wander(11, 12000, { shove: true }, false), B = wander(11, 12000, {}, false);
  check('a body with shove among solids not marked goes as one without: 12000 random steps the same to the last number', !A.bad && !B.bad && A.sum === B.sum && A.line() === B.line() && A.shoved === 0 && A.moved === 0, A.bad || B.bad || `${A.sum === B.sum ? 'the same' : 'they differ'}`);
  const C = wander(12, 12000, {}, true), D = wander(12, 12000, {}, false);
  check('a body without it among marked ones goes as among solids not marked', !C.bad && !D.bad && C.sum === D.sum && C.line() === D.line() && C.shoved === 0 && C.moved === 0, C.bad || D.bad);
  const m = new E.Mover({ x: 10, y: 10 });
  check('a mover is given the fields at rest: shove false, shoving null, pulling false, shoveStep 0', m.shove === false && m.shoving === null && m.pulling === false && m.shoveStep === 0);
  const bare = new E.Mover({ x: 40, y: 40, shove: true }); let ok = true; try { for (let i = 0; i < 30; i++) bare.update(DT, flat(), { move: [1, 0], pull: true }); bare.update(DT, null, { move: [1, 0] }); bare.update(DT, undefined, {}); } catch (e) { ok = false; }
  check('shove on a map with no solids, and with no map at all: no error, nothing shoved', ok && bare.shoving === null && warns.length === 0, warns[0]);
}

// ---------------------------------------------------------------------------------------------------------------
console.log('14. random play');
{
  const runs = [21, 22, 23].map(seed => wander(seed, 20000, { shove: true })), tot = runs.reduce((t, R) => t + R.shoved, 0), pl = runs.reduce((t, R) => t + R.pulled, 0), mv = runs.reduce((t, R) => t + R.moved, 0);
  check('three runs of 20000 steps, every option on: no error, every number one, every block standing free at every step', runs.every(R => !R.bad) && warns.length === 0, runs.map(R => R.bad).filter(Boolean)[0] || warns[0] || `${tot} steps of a block moving, ${pl} of them a pull, ${mv} blocks moved`);
  check('and the blocks were shoved about: pushed and pulled', tot > 1500 && pl > 200 && mv >= 6, `${tot} steps, ${pl} pulled, ${mv} blocks moved`);
  const again = wander(21, 20000, { shove: true });
  check('the same seed gives the same run', again.sum === runs[0].sum && again.line() === runs[0].line());
  // whole steps: whenever no block is moving, every block is a whole number of steps from where it began
  const P0 = BLOCKS(tiles(WORLD)).map(s => [s.px, s.py, s.c, s.s]);
  const onGrid = (i, h, S) => { if (h.shoveStep > 0) return ''; for (let k = 0; k < S.length; k++) { const dx = S[k].px - P0[k][0], dy = S[k].py - P0[k][1], u = (dx * P0[k][2] + dy * P0[k][3]) / 16, v = (-dx * P0[k][3] + dy * P0[k][2]) / 16; if (Math.abs(u - Math.round(u)) > 1e-6 || Math.abs(v - Math.round(v)) > 1e-6) return `block ${k} rests off its grid, (${f2(dx)}, ${f2(dy)}) from its start`; } return ''; };
  const G = [31, 32].map(seed => wander(seed, 20000, { shove: { grid: 16 } }, true, onGrid)), gt = G.reduce((t, R) => t + R.shoved, 0);
  check('in whole steps (grid: 16), two runs: at rest every block is a whole number of steps from where it began', G.every(R => !R.bad) && gt > 600 && gt % 1 === 0, G.map(R => R.bad).filter(Boolean)[0] || `${gt} steps of a block moving, ${G.reduce((t, R) => t + R.moved, 0)} blocks moved`);
}

console.log(problems.length ? `\n${problems.length} FAILED:\n  ` + problems.join('\n  ') : '\nShoving: all checks passed.');
process.exit(problems.length ? 1 : 0);
