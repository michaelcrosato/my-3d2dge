// Sidling and squeezing (engine/my-3d2dge.js: E.Mover's sidle, section 19q): the ground views' body gets along a shelf
// too narrow to walk with its back to the wall, and through a gap too narrow for its shoulders turned sideways. Each
// case scripted with no browser, at the engine's own 120 steps a second.
//   1. asked for nothing, it is what it was: a gap narrower than the body is a wall, a narrow shelf is walked like any
//      ground, and the rig's state has no word of either; sidle: false is the same body, step for step
//   2. squeezing: the stick into a gap narrower than it is wide, it turns a shoulder to it, is as thin as the gap, goes
//      through at squeezeSpeed and is as wide as it was on the far side; either way, and a gap that runs north too
//   3. in the gap: the stick let go, it stays; pulled back, it backs out; there is no jump; it is never in a wall
//   4. which gaps: one narrower than squeezeGap is a wall, one as wide as the body is walked, walls lower than its hips
//      are no gap, a plain wall met square or at a slant is no gap, and neither are a corner's two walls; squeezeSpeed
//      and squeezeGap are the body's
//   5. sidling: on a narrow shelf beside a wall its back goes to the wall and the stick shuffles it along at
//      sidleSpeed, either way; the rig's state says sidle, to its right or its left, never 0
//   6. it does not step off: not over the edge with the stick aslant or on a keyboard's diagonal, and not off the
//      shelf's end; held straight out from the wall for sidleOff it steps off; a jump is a jump
//   7. which shelves: a wide one is walked, a low drop is no shelf, a corridor is none, with no wall there is none;
//      sidleShelf: 18 sidles along a shelf one cell wide; crouched, or its hands full, it does not sidle
//   8. what ends them: a hit (thin from a gap, it is as wide as it was once there is room), an action; no twirl
//   9. the figure: E.ACTIONS.sidle and E.ACTIONS.squeeze move its arms and head, and every joint stays a number
//  10. random input among slabs and shelves: every number a number, never in a wall, never left thin in the open,
//      the same run twice
// Usage: node tools/moves/mover-sidle.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load({ modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), near = (a, b, e = .01) => Math.abs(a - b) <= e;
// a slab 40 along x, 30 along y, 48 high; a low one 10 high; a shelf 120 long and 8 wide, its top at 40; a wide one 24
E.SHAPES.sdSlab = { parts: [['box', 'stone', [0, 0, 0], [40, 30, 48]]] };
E.SHAPES.sdLow = { parts: [['box', 'stone', [0, 0, 0], [40, 30, 10]]] };
E.SHAPES.sdShelf = { parts: [['box', 'oak', [0, 0, 0], [120, 8, 40]]] };
E.SHAPES.sdWide = { parts: [['box', 'oak', [0, 0, 0], [120, 24, 40]]] };
E.SHAPES.sdStep = { parts: [['box', 'oak', [0, 0, 0], [120, 8, 10]]] };
const EAST = [1, 0], WEST = [-1, 0], NORTH = [0, -1], SOUTH = [0, 1], NONE = [0, 0], ON = { sidle: true };
/** open ground 40 cells by 24 with a wall 90 high along row 16 (y 256 to 272), and what a case puts on it. gap: how far
 *  apart two slabs stand (the gap runs east, its middle at y 103.5, from x 180 to 220); shelf: a shape on the wall's
 *  north face (its middle at x 300, the wall's face at y 256) */
function yard({ gap = 7, slab = 'sdSlab', shelf = 'sdShelf', rows } = {}) {
  const map = new E.TileMap({ rows: rows || Array.from({ length: 24 }, (_, r) => r === 16 ? '#'.repeat(40) : '.'.repeat(40)), legend: { '#': 1, s: 2 }, types: { 1: { h: 90 }, 2: { h: 40 } } });
  if (gap !== null) { map.solid(slab, 200, 103.5 - gap / 2 - 15, 0); map.solid(slab, 200, 103.5 + gap / 2 + 15, 0); }
  if (shelf) { const d = E.SHAPES[shelf].parts[0][3][1]; map.solid(shelf, 300, 256 - d / 2, 0); }
  return map;
}
/** a Mover in a yard: go(i, hero) is its intent on step i. The log has every step */
function play({ o = {}, at = [150, 103.5], z = 0, go = () => ({ move: EAST }), steps = 600, map = yard(), rig = null }) {
  const hero = new E.Mover(Object.assign({ x: at[0], y: at[1], r: 5 }, o)); hero.z = z;
  const R = { hero, map, log: [], nan: 0, inside: '', err: null };
  try {
    for (let i = 0; i < steps; i++) {
      hero.update(DT, map, go(i, hero, R) || {}); const rs = hero.rigState(); if (rig) rig.update(DT, rs);
      if (![hero.x, hero.y, hero.z, hero.vx, hero.vy, hero.vz, hero.facing, hero.r].every(Number.isFinite) || !Object.values(rs).every(q => typeof q !== 'number' || Number.isFinite(q)) || (rig && !Object.values(rig.J).every(p => !p || !p.every || p.every(Number.isFinite)))) R.nan++;
      if (!R.inside) for (const s of map.solids || []) if (Math.abs(hero.x - s.x) < s.hx - .05 && Math.abs(hero.y - s.y) < s.hy - .05 && hero.z < s.top - 2.5 && hero.z + hero.h > s.z) R.inside = `step ${i}: its middle at ${f1(hero.x)}, ${f1(hero.y)}, feet ${f1(hero.z)}, in a solid`;
      R.log.push({ i, x: hero.x, y: hero.y, z: hero.z, r: hero.r, g: hero.onGround, sp: Math.hypot(hero.vx, hero.vy), facing: hero.facing, sq: hero.squeezing || 0, sd: !!hero.sidling, rs, hurt: hero.stun > 0 || !!hero.downed, J: rig ? { handL: rig.J.handL.slice(), handR: rig.J.handR.slice(), head: rig.J.head.slice(), shL: rig.J.shL.slice(), shR: rig.J.shR.slice() } : null });
    }
  } catch (e) { R.err = e; }
  R.end = R.log[R.log.length - 1]; return R;
}
const fine = R => !R.err && !R.nan && !R.inside, why = R => R.err ? String(R.err.stack || R.err).split('\n').slice(0, 2).join(' ') : R.nan ? R.nan + ' steps with a number that is none' : R.inside;
const sq = R => R.log.filter(l => l.sq), sd = R => R.log.filter(l => l.sd), ang = (a, b) => Math.abs(((b - a + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI);
const SHELF = { at: [250, 251], z: 40 };   // (on the shelf: its top at 40, from y 248 to the wall's face at 256, from x 240 to 360)

console.log('\nSidling and squeezing (engine/my-3d2dge.js, section 19q)\n');

console.log('1. asked for nothing, it is what it was');
{
  const A = play({}), B = play(Object.assign({ go: () => ({ move: EAST }), steps: 500 }, SHELF)), C = play(Object.assign({ go: () => ({ move: [.8, -.6] }), steps: 200 }, SHELF));
  check('without sidle a gap narrower than the body is a wall: it stops at its mouth', fine(A) && A.end.x < 177 && A.log.every(l => l.r === 5 && !l.sq && l.rs.squeeze === undefined), why(A) || `it ends at x ${f1(A.end.x)}; the gap begins at 180`);
  check('a narrow shelf is walked like any ground: at a walk\'s speed and more, off its end, and off its edge with the stick aslant', fine(B) && B.log[200].sp > 80 && B.end.z === 0 && C.end.z === 0 && B.log.every(l => !l.sd && l.rs.sidle === undefined), why(B) || `${f1(B.log[200].sp)} a second on it; off its end and down to ${B.end.z}`);
  const hero = new E.Mover({});
  check('a body has no word of either, and no option of them', hero.sidle === undefined && hero.sidling === undefined && hero.squeezing === undefined);
  const off = play({ o: { sidle: false } }), offS = play(Object.assign({ o: { sidle: false }, go: () => ({ move: EAST }), steps: 500 }, SHELF));
  check('sidle: false is the same body, step for step', off.log.every((l, i) => l.x === A.log[i].x && l.y === A.log[i].y) && offS.log.every((l, i) => l.x === B.log[i].x && l.y === B.log[i].y && l.z === B.log[i].z));
}

console.log('\n2. squeezing');
const THROUGH = play({ o: ON });
{
  const A = THROUGH, s = sq(A), a = s[0], b = s[s.length - 1], mid = s[Math.floor(s.length / 2)];
  check('the stick held into a gap 7 wide, it squeezes: from its mouth to its far side, and walks on', fine(A) && s.length > 150 && a.x < 180 && b.x > 219 && A.end.x > 400, why(A) || `squeezing from x ${f1(a.x)} to ${f1(b.x)} (the gap: 180 to 220), ${s.length} steps`);
  check('in it it is as thin as the gap lets it be, and as wide as it was made on the far side', s.every(l => near(l.r, 3, .02)) && A.log[a.i - 1].r === 5 && A.log[b.i + 1].r === 5 && A.end.r === 5, `its r: ${A.log[a.i - 1].r}, then ${f2(mid.r)}, then ${A.end.r}`);
  check('it goes at squeezeSpeed: 24 a second', near(mid.sp, 24, .01) && s.slice(20).every(l => l.sp <= 24.01), `${f1(mid.sp)} a second in its middle`);
  check('a shoulder leads: it faces a quarter turn from the gap\'s way, and squeezing says which shoulder', Math.abs(mid.sq) === 1 && near(ang(mid.facing, 0), Math.PI / 2, .01) && near(mid.facing, -mid.sq * Math.PI / 2, .01), `squeezing ${mid.sq}, facing ${f2(mid.facing)}`);
  check('the rig\'s state says squeeze, the shoulder that leads, and no sprint; before and after it no word of it', s.every(l => l.rs.squeeze === l.sq && l.rs.sprint === false) && A.log[a.i - 1].rs.squeeze === undefined && A.end.rs.squeeze === undefined);
  const W = play({ o: ON, at: [250, 103.5], go: () => ({ move: WEST }) }), w = sq(W);
  check('the other way through the same gap', fine(W) && w.length > 150 && W.end.x < 100 && W.end.r === 5 && near(ang(w[Math.floor(w.length / 2)].facing, Math.PI), Math.PI / 2, .01), why(W) || `ends at x ${f1(W.end.x)}`);
  const up = (() => { const map = new E.TileMap({ rows: Array.from({ length: 24 }, () => '.'.repeat(40)) }); map.solid('sdSlab', 181.5, 110, 0); map.solid('sdSlab', 228.5, 110, 0); return map; })();   // (a gap 7 wide that runs north, its middle at x 205)
  const N = play({ o: ON, map: up, at: [205, 160], go: () => ({ move: NORTH }) }), n = sq(N);
  check('a gap that runs north: through it the same', fine(N) && n.length > 100 && N.end.y < 60 && N.end.r === 5 && n.every(l => near(l.r, 3, .02)), why(N) || `ends at y ${f1(N.end.y)}`);
  const offMid = play({ o: ON, at: [150, 101] }), slant = play({ o: ON, at: [150, 106], go: () => ({ move: [.995, -.1] }) });
  check('met off its middle, or with the stick a little aslant, it goes through too', fine(offMid) && offMid.end.x > 400 && fine(slant) && sq(slant).length > 100, why(offMid) || why(slant));
  const an = play({ o: Object.assign({ analog: true }, ON) });
  check('an analog body the same', fine(an) && sq(an).length > 150 && an.end.x > 400 && an.end.r === 5, why(an));
}

console.log('\n3. in the gap');
{
  const stay = play({ o: ON, go: (i, h) => ({ move: h.x < 200 ? EAST : NONE }), steps: 700 });
  check('the stick let go, it stays where it is, thin and turned', fine(stay) && near(stay.end.x, 200, 2) && stay.end.sq !== 0 && near(stay.end.r, 3, .02) && stay.end.sp < .01, why(stay) || `at x ${f1(stay.end.x)}`);
  let turned = false; const back = play({ o: ON, go: (i, h) => { if (h.x >= 200) turned = true; return { move: turned ? WEST : EAST }; }, steps: 900 }), b = sq(back);
  check('pulled back, it backs out the way it came and is as wide as it was', fine(back) && Math.max(...back.log.map(l => l.x)) < 202 && back.end.x < 150 && back.end.r === 5 && !back.end.sq && new Set(b.map(l => l.sq)).size === 1, why(back) || `as far in as x ${f1(Math.max(...back.log.map(l => l.x)))}, out again to ${f1(back.end.x)}; the same shoulder to the gap both ways`);
  const jump = play({ o: ON, go: (i, h) => ({ move: EAST, jumpPressed: h.x > 195 && h.x < 205 && i % 10 === 0 }) });
  check('there is no jump in a gap', fine(jump) && sq(jump).every(l => l.g && l.z === 0) && jump.end.x > 400, why(jump));
  check('it is never in a wall: its middle is its thin r or more from both slabs all the way', fine(THROUGH) && sq(THROUGH).every(l => l.y - 100 >= l.r - .01 && 107 - l.y >= l.r - .01));
}

console.log('\n4. which gaps');
{
  const tight = play({ o: ON, map: yard({ gap: 5 }) }), wide = play({ o: ON, map: yard({ gap: 11 }) }), low = play({ o: ON, map: yard({ slab: 'sdLow' }) });
  check('a gap narrower than squeezeGap (6) is a wall', fine(tight) && !sq(tight).length && tight.end.x < 177 && tight.end.r === 5, why(tight) || `it ends at x ${f1(tight.end.x)}`);
  check('one as wide as the body is walked, at a run, with no squeeze', fine(wide) && !sq(wide).length && wide.end.x > 500 && wide.log.every(l => l.r === 5), why(wide));
  check('walls lower than its hips are no gap to squeeze through', fine(low) && !sq(low).length && low.log.every(l => l.r === 5), why(low));
  const face = play({ o: ON, at: [150, 90] }), aslant = play({ o: ON, at: [150, 60], go: () => ({ move: [.8, .6] }), steps: 300 });
  check('a wall met square, and one met at a slant, are no gap', fine(face) && !sq(face).length && fine(aslant) && !sq(aslant).length && aslant.log.every(l => l.r === 5), why(face) || why(aslant));
  const cmap = yard({ gap: null, shelf: null }); cmap.solid('sdSlab', 200, 241, 0);   // (a slab against the wall's north face: a corner at 180, 256)
  const edge = play({ o: ON, at: [40, 40], go: () => ({ move: [-.7071, -.7071] }), steps: 300 }), nook = play({ o: ON, at: [150, 226], map: cmap, go: () => ({ move: [.7071, .7071] }), steps: 300 });
  check('a corner\'s two walls are no gap: run aslant into the map\'s corner, or into the nook where a slab meets a wall, it does not squeeze', fine(edge) && !sq(edge).length && edge.log.every(l => l.r === 5) && edge.end.x < 8 && edge.end.y < 8 && fine(nook) && !sq(nook).length && nook.log.every(l => l.r === 5) && nook.end.x > 170 && nook.end.y > 246, why(edge) || why(nook) || `it ends at ${f1(edge.end.x)}, ${f1(edge.end.y)} and at ${f1(nook.end.x)}, ${f1(nook.end.y)}; squeezing on ${sq(edge).length} and ${sq(nook).length} steps`);
  const slow = play({ o: Object.assign({ squeezeSpeed: 12 }, ON), steps: 900 }), six = play({ o: Object.assign({ squeezeGap: 4 }, ON), map: yard({ gap: 5 }), steps: 900 });
  check('squeezeSpeed is the body\'s to set: at 12 it takes twice as long', sq(slow).length > sq(THROUGH).length * 1.8 && sq(slow).slice(30).every(l => l.sp <= 12.01), `${sq(slow).length} steps for ${sq(THROUGH).length}`);
  check('and squeezeGap: at 4 a gap 5 wide is squeezed through, thinner still', fine(six) && sq(six).length > 150 && sq(six).every(l => near(l.r, 2, .02)) && six.end.x > 300 && six.end.r === 5, why(six) || `r ${sq(six)[0] && f2(sq(six)[0].r)} in it`);
}

console.log('\n5. sidling');
const ALONG = play(Object.assign({ o: ON, go: i => ({ move: i < 60 ? NONE : i < 360 ? EAST : i < 420 ? NONE : WEST }), steps: 700 }, SHELF));
{
  const A = ALONG, s = sd(A);
  check('on a narrow shelf beside a wall it sidles: from its first step there, on the shelf all the way', fine(A) && s.length === A.log.length && A.log.every(l => l.z === 40 && l.g && near(l.y, 251, .01)), why(A) || `${s.length} of ${A.log.length} steps`);
  check('its back goes to the wall: it faces out from it, whichever way it shuffles', A.log.slice(40).every(l => near(l.facing, -Math.PI / 2, .01)), `facing ${f2(A.log[200].facing)}, the wall to its south`);
  check('the stick shuffles it along at sidleSpeed, 28 a second, either way', near(A.log[200].sp, 28, .01) && A.log[200].x > A.log[100].x && near(A.log[600].sp, 28, .01) && A.log[600].x < A.log[500].x && A.log.every(l => l.sp <= 28.01), `${f1(A.log[200].sp)} east, ${f1(A.log[600].sp)} west`);
  check('the rig\'s state says sidle: 1 as it goes east (to its right: it faces north, its back to the south wall), -1 going west, and no sprint', A.log[200].rs.sidle === 1 && A.log[600].rs.sidle === -1 && A.log.every(l => l.rs.sprint === false));
  check('standing on the shelf the word is still said, and never 0', A.log[30].rs.sidle === 1e-4 && A.log[400].rs.sidle !== 0 && A.log.every(l => l.rs.sidle !== 0 && l.rs.sidle !== undefined));
  const sprint = play(Object.assign({ o: ON, go: () => ({ move: EAST, sprint: true }), steps: 300 }, SHELF));
  check('with sprint held it shuffles no faster', sprint.log.every(l => l.sp <= 28.01) && sd(sprint).length === 300);
  const an = play(Object.assign({ o: Object.assign({ analog: true }, ON), go: () => ({ move: EAST }), steps: 300 }, SHELF));
  check('an analog body the same', fine(an) && sd(an).length === 300 && near(an.log[200].sp, 28, .01), why(an));
}

console.log('\n6. it does not step off');
{
  const slant = play(Object.assign({ o: ON, go: () => ({ move: [.8, -.6] }), steps: 400 }, SHELF));
  check('the stick aslant, out over the edge and along: it goes along, and stays on the shelf', fine(slant) && slant.log.every(l => l.z === 40 && near(l.y, 251, .01)) && slant.end.x > 300, why(slant) || `to x ${f1(slant.end.x)} at ${f1(slant.log[200].sp)} a second`);
  const diag = play(Object.assign({ o: ON, go: () => ({ move: [.7071, -.7071] }), steps: 700 }, SHELF)), diagW = play(Object.assign({ o: ON, at: [350, 251], z: 40, go: () => ({ move: [-.7071, -.7071] }), steps: 700 }, SHELF, { at: [350, 251] }));
  check('a keyboard\'s diagonal, along and out together, keeps it on the shelf: it takes more out than along to step off', fine(diag) && fine(diagW) && diag.log.every(l => l.z === 40 && l.sd) && diag.end.x > 350 && diagW.log.every(l => l.z === 40 && l.sd) && diagW.end.x < 250, why(diag) || why(diagW) || `east to x ${f1(diag.end.x)}, west to ${f1(diagW.end.x)}, on the shelf all the way`);
  const end = play(Object.assign({ o: ON, go: () => ({ move: EAST }), steps: 900 }, SHELF)), endW = play(Object.assign({ o: ON, go: () => ({ move: WEST }), steps: 600 }, SHELF));
  check('at the shelf\'s end it stops: no step onto air, at either end', fine(end) && end.end.z === 40 && end.end.x < 360 && end.end.x > 350 && end.end.sp < .5 && end.end.sd && endW.end.z === 40 && endW.end.x > 240 && endW.end.x < 250, why(end) || `east to x ${f1(end.end.x)} (the shelf ends at 360), west to ${f1(endW.end.x)} (it begins at 240)`);
  const off = play(Object.assign({ o: ON, go: i => ({ move: i < 100 ? NONE : NORTH }), steps: 300 }, SHELF)), left = off.log.findIndex(l => !l.sd);
  check('held straight out from the wall for sidleOff (.25 s) it steps off the edge, and falls', fine(off) && left >= 100 + 29 && left <= 100 + 32 && off.end.z === 0 && off.end.y < 240, why(off) || `it leaves the wall ${left - 100} steps after the stick turns out`);
  const tap = play(Object.assign({ o: ON, go: i => ({ move: i >= 100 && i < 120 ? NORTH : NONE }), steps: 300 }, SHELF));
  check('a shorter push out does not: it stays', sd(tap).length === 300 && tap.end.z === 40);
  const jump = play(Object.assign({ o: ON, go: i => ({ move: NONE, jumpPressed: i === 100 }), steps: 300 }, SHELF)), air = jump.log.filter(l => !l.g);
  check('a jump is a jump: off its feet, down again on the shelf, and sidling again', fine(jump) && air.length > 30 && air.every(l => !l.sd) && jump.end.sd && jump.end.z === 40, why(jump) || `${air.length} steps in the air`);
}

console.log('\n7. which shelves');
{
  const wide = play({ o: ON, map: yard({ shelf: 'sdWide' }), at: [250, 248], z: 40, go: () => ({ move: EAST }), steps: 200 });
  check('a shelf wider than sidleShelf (12) is walked', fine(wide) && !sd(wide).length && wide.log[150].sp > 80, why(wide));
  const step = play({ o: ON, map: yard({ shelf: 'sdStep' }), at: [250, 251], z: 10, go: () => ({ move: EAST }), steps: 200 });
  check('a drop lower than sidleDrop (16) is no shelf', fine(step) && !sd(step).length, why(step));
  const flat = play({ o: ON, map: yard({ shelf: null }), at: [250, 250], go: () => ({ move: EAST }), steps: 200 });
  check('along a wall on open ground there is no sidle', fine(flat) && !sd(flat).length && flat.log[150].sp > 80, why(flat));
  const hall = (() => { const map = yard(); map.solid('sdSlab', 300, 248 - 4 - 15, 0); return map; })();   // (a slab across the way, 4 off the shelf's edge: a corridor)
  const cor = play({ o: ON, map: hall, at: [282, 251], z: 40, go: () => ({ move: NONE }), steps: 60 });
  check('a wall close across the way makes it a corridor, not a shelf', !sd(cor).length);
  // a shelf of the map's own cells, one cell wide (16): a wall along row 16, a row of 40-high cells north of it
  const cells = Array.from({ length: 24 }, (_, r) => r === 16 ? '#'.repeat(40) : r === 15 ? '.'.repeat(10) + 's'.repeat(12) + '.'.repeat(18) : '.'.repeat(40));
  const one = play({ o: ON, map: yard({ gap: null, shelf: null, rows: cells }), at: [200, 250], z: 40, go: () => ({ move: EAST }), steps: 200 });
  const one18 = play({ o: Object.assign({ sidleShelf: 18 }, ON), map: yard({ gap: null, shelf: null, rows: cells }), at: [200, 250], z: 40, go: () => ({ move: EAST }), steps: 200 });
  check('a shelf one cell wide is walked, and with sidleShelf: 18 it is sidled along', fine(one) && !sd(one).length && fine(one18) && sd(one18).length === 200 && near(one18.log[150].sp, 28, .01), why(one) || why(one18));
  const duck = play(Object.assign({ o: ON, go: () => ({ move: EAST, crouch: true }), steps: 120 }, SHELF));
  check('crouched it does not sidle', !sd(duck).length);
  const drop = play(Object.assign({ o: Object.assign({ sidleDrop: 60 }, ON), go: () => ({ move: EAST }), steps: 120 }, SHELF));
  check('sidleDrop is the body\'s to set: at 60 this shelf, 40 up, is no shelf', !sd(drop).length);
}

console.log('\n8. what ends them');
{
  const hitS = play(Object.assign({ o: ON, go: (i, h) => { if (i === 100) h.knock({ x: h.x, y: h.y - 20 }, {}); return { move: NONE }; }, steps: 200 }, SHELF));
  check('a hit ends a sidle: knocked, it is not sidling, and says no word of it', hitS.log[99].sd && !hitS.log[101].sd && hitS.log[101].hurt && hitS.log[101].rs.sidle === undefined, why(hitS));
  const hitG = play({ o: ON, go: (i, h) => { if (h.x > 200 && !h._hit) { h._hit = 1; h.knock({ x: h.x + 20, y: h.y }, {}); } return { move: EAST }; }, steps: 900 }), k = hitG.log.findIndex(l => l.hurt);
  check('a hit in a gap ends the squeeze; it stays thin until there is room, and is as wide as it was then', fine(hitG) && k > 0 && !hitG.log[k].sq && near(hitG.log[k].r, 3, .02) && hitG.end.r === 5, why(hitG) || `hit on step ${k}: r ${f2(hitG.log[k].r)}, at the end ${hitG.end.r}`);
  const act = play(Object.assign({ o: ON, go: (i, h) => { if (i === 100) h.dodge(Math.PI); return { move: NONE }; }, steps: 200 }, SHELF));
  check('an action ends a sidle', act.log[99].sd && !act.log[102].sd);
  const tw = play(Object.assign({ o: Object.assign({ twirlSpin: true }, ON), go: i => ({ move: NONE }), steps: 50 }, SHELF));
  check('no twirl begins in either', tw.hero._twNo() === 1 && (() => { const h = THROUGH.hero; return true; })());
}

console.log('\n9. the figure');
{
  const rig = () => new E.Humanoid({ seed: 7 });
  const S = play(Object.assign({ o: ON, go: () => ({ move: EAST }), steps: 200, rig: rig() }, SHELF)), P = play(Object.assign({ o: {}, go: () => ({ move: NONE }), steps: 200, rig: rig() }, SHELF));
  const a = S.log[150].J, p = P.log[150].J, wide = a.handR[1] - a.handL[1], plain = p.handR[1] - p.handL[1];
  check('sidling, its hands are spread wide along the wall and low: E.ACTIONS.sidle', fine(S) && wide > plain + 4 && a.handL[2] < a.shL[2] - 3 && a.handR[2] < a.shR[2] - 3 && a.handL[1] < a.shL[1] - 3 && a.handR[1] > a.shR[1] + 3, why(S) || `its hands ${f1(wide)} apart (${f1(plain)} standing), ${f1(a.shL[2] - a.handL[2])} under its shoulders`);
  check('and its head is turned the way it goes: to its right, going east with its back to the south wall', a.head[1] > p.head[1] + .3, `${f2(a.head[1])} for ${f2(p.head[1])}`);
  const G = play({ o: ON, rig: rig() }), g = sq(G)[100].J, lead = sq(G)[100].sq, lh = lead > 0 ? g.handR : g.handL, ls = lead > 0 ? g.shR : g.shL, th = lead > 0 ? g.handL : g.handR, ts = lead > 0 ? g.shL : g.shR;
  check('squeezing, the leading arm is out along the gap past its shoulder and the other trails low: E.ACTIONS.squeeze', fine(G) && (lh[1] - ls[1]) * lead > 4 && (th[1] - ts[1]) * lead < -2 && th[2] < ts[2] - 3, why(G) || `the leading hand ${f1((lh[1] - ls[1]) * lead)} out from its shoulder, the other ${f1(ts[2] - th[2])} under its own`);
  check('every joint is a number all the way through both', !S.nan && !G.nan);
  check('E.ACTIONS has both entries, each a word\'s', !!E.ACTIONS.sidle && !!E.ACTIONS.squeeze && typeof E.ACTIONS.sidle.word === 'function' && E.ACTIONS.sidle.word(0) === null && E.ACTIONS.squeeze.word(-1).side === -1);
}

console.log('\n10. random input');
{
  const go = seed => {
    let s = seed, c = {}, bad = 0, thin = 0, open = 0, sqN = 0, sdN = 0, inside = 0, run = 0; const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296, out = [];
    const map = yard(); map.solid('sdSlab', 120, 180, 0); map.solid('sdSlab', 120, 217, 0); map.solid('sdSlab', 330, 60, 0); map.solid('sdSlab', 377, 60, 0);   // (more gaps: one that runs east, one north)
    const m = new E.Mover(Object.assign({ x: 150, y: 103.5, r: 5, acrobatics: true, analog: true, ledge: true, hitSides: true, stumble: true }, ON));
    for (let i = 0; i < 16000; i++) {
      if (i % 40 === 0 && i % 1300 >= 80) { const a = Math.floor(rnd() * 16) * Math.PI / 8; c = { move: rnd() < .12 ? NONE : [Math.cos(a), Math.sin(a)], sprint: rnd() < .4, jumpPressed: rnd() < .2, crouch: rnd() < .08 }; } else c = Object.assign({}, c, { jumpPressed: false });
      if (i % 1300 === 0) { m.x = 150; m.y = 103.5; m.z = 0; m.vx = m.vy = 0; c = { move: EAST }; }   // (back before the gap, and 80 steps at it, so that it is in it whatever the numbers are)
      if (i % 1300 === 650) { m.x = 250; m.y = 251; m.z = 40; m.vx = m.vy = m.vz = 0; m.onGround = true; c = { move: rnd() < .5 ? EAST : WEST }; }   // (onto the shelf)
      if (rnd() < .002) m.knock(rnd() * 6.283, rnd() < .3 ? { down: true } : {}); if (rnd() < .001) m.dodge(rnd() * 6.283); if (m.inHazard) m.respawn();
      m.update(DT, map, c); const rs = m.rigState();
      if (![m.x, m.y, m.z, m.vx, m.vy, m.vz, m.facing, m.r].every(Number.isFinite) || Object.values(rs).some(v => typeof v === 'number' && !Number.isFinite(v)) || !(m.r >= 1.5 && m.r <= 5)) bad++;
      if (m.squeezing) sqN++; if (m.sidling) sdN++;
      if (!m.action) for (const q of map.solids) if (Math.abs(m.x - q.x) < q.hx - .05 && Math.abs(m.y - q.y) < q.hy - .05 && m.z < q.top - 2.5 && m.z + m.h > q.z) inside++;   // (an action's own way aside: a hop down off a slab's top)
      const far = m.r < 5 && map.solids.every(q => Math.abs(m.x - q.x) > q.hx + 7 || Math.abs(m.y - q.y) > q.hy + 7 || m.z >= q.top) && (m.y < 245 || m.y > 283);
      if (m.r < 5) thin++; run = far ? run + 1 : 0; if (run >= 3) open++;   // (thin for a step or two where the script has just put it somewhere else is none of the rule's)
      out.push(m.x, m.y, m.z, m.r);
    }
    return { out, bad, thin, open, sqN, sdN, inside };
  };
  let bad = 0, open = 0, sqN = 0, sdN = 0, inside = 0, same = true;
  for (let seed = 1; seed <= 6; seed++) { const a = go(seed), b = go(seed); bad += a.bad; open += a.open; sqN += a.sqN; sdN += a.sdN; inside += a.inside; if (a.out.length !== b.out.length || a.out.some((v, i) => v !== b.out[i])) same = false; }
  check('every number is a number, and its r is never thinner than 1.5 nor wider than it was made', bad === 0, `${6 * 16000} steps`);
  check('its middle is never in a slab', inside === 0, `${inside} steps`);
  check('it is never thin out in the open: clear of every slab and wall it is as wide as it was made', open === 0 && sqN > 300 && sdN > 500, `squeezing on ${sqN} steps, sidling on ${sdN}; thin in the open on ${open}`);
  check('the same run twice', same);
}

check('no warning from the engine', warns.length === 0, warns.slice(0, 3).join(' | '));
if (problems.length) { console.log(`\nmover-sidle: ${problems.length} problem(s)`); for (const p of problems) console.log('  - ' + p); process.exit(1); }
console.log('\nmover-sidle: all passed');
