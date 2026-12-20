// Cover and peeking (engine/my-3d2dge.js: E.Mover's cover, section 19s): the ground views' body puts its back to a wall,
// goes down on its heels behind a low one, leans out past the wall's end, looks over low cover and vaults it. Each case
// scripted with no browser, at the engine's own 120 steps a second.
//   1. asked for nothing, it is what it was: pushed into a wall it only stands there, and no word is said;
//      cover: false is the same body, step for step
//   2. taking it: the stick held square into a wall for coverAfter; not sooner, not aslant (coverArc: how far off square is still into it), not at a sprint; 'tall' and
//      'low' by the wall's height, down on its heels behind a low one; a lower wall is no cover; the numbers are the
//      body's; hero.takeCover() at a wall in reach
//   3. in cover: its back to the wall, flush against it; the stick shuffles it along at coverSpeed, either way, as far
//      as the wall runs: it stops at the wall's end, all of it behind the wall; a keyboard's diagonals shuffle on
//   4. peeking round the end: the stick held on leans it out, to its own right or left; peekAt is past the corner; the
//      body does not move; let go, it is back
//   5. looking over low cover: the stick toward the wall, once let go; it turns to the wall and its crouch is off while
//      it looks; not behind a tall wall; let go, it is down again
//   6. leaving: the stick held out from the wall, hero.leaveCover(); a jump vaults low cover where there is floor
//      beyond, and is the body's own elsewhere
//   7. what ends it: a hit, an action, the wall going; no twirl begins in it
//   8. sight (E.sees): behind low cover a guard beyond the wall does not see it, where it sees a body that stands
//      there; looking over, it is seen; from peekAt the guard round the corner can be seen
//   9. the figure: E.ACTIONS.cover, E.ACTIONS.peek and E.ACTIONS.peekUp move it, and every joint stays a number
//  10. random input among tall and low walls: every number a number, never in a wall, never left in cover's crouch out
//      of cover, the same run twice
// Usage: node tools/moves/mover-cover.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load({ modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, PI = Math.PI, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), near = (a, b, e = .01) => Math.abs(a - b) <= e;
const EAST = [1, 0], WEST = [-1, 0], NORTH = [0, -1], SOUTH = [0, 1], NONE = [0, 0], ON = { cover: true };
/** open ground 40 cells by 22 (16 units a cell) with, along row 14 (y 224 to 240): a wall 90 high from column 10 to 19 (x 160
 *  to 320), and a low one, 22 high, from column 24 to 33 (x 384 to 544). A body south of them meets their south faces at
 *  y 240. o.low: the low wall's height; o.behind: a wall 90 high along row 13 too, right behind the low one */
function yard({ low = 22, behind = false } = {}) {
  const rows = Array.from({ length: 22 }, (_, r) => r === 14 ? '.'.repeat(10) + '#'.repeat(10) + '....' + 'l'.repeat(10) + '.'.repeat(6) : r === 13 && behind ? '.'.repeat(24) + '#'.repeat(10) + '.'.repeat(6) : '.'.repeat(40));
  return new E.TileMap({ rows, legend: { '#': 1, l: 2 }, types: { 1: { h: 90 }, 2: { h: low } } });
}
const TALL = [240, 252], LOW = [464, 252], FACE = 240;   // (where a case starts before each wall, and the faces' y)
/** a Mover in a yard: go(i, hero) is its intent on step i. The log has every step */
function play({ o = ON, at = TALL, go = () => ({ move: NORTH }), steps = 200, map = yard(), rig = null }) {
  const hero = new E.Mover(Object.assign({ x: at[0], y: at[1], r: 5 }, o)); hero.facing = -PI / 2;
  const R = { hero, map, log: [], nan: 0, inWall: '', err: null };
  try {
    for (let i = 0; i < steps; i++) {
      hero.update(DT, map, go(i, hero, R) || {}); const rs = hero.rigState(); if (rig) rig.update(DT, rs);
      if (![hero.x, hero.y, hero.z, hero.vx, hero.vy, hero.vz, hero.facing].every(Number.isFinite) || !Object.values(rs).every(q => typeof q !== 'number' || Number.isFinite(q)) || (hero.peekAt && !hero.peekAt.every(Number.isFinite)) || (rig && !Object.values(rig.J).every(p => !p || !p.every || p.every(Number.isFinite)))) R.nan++;
      if (!R.inWall && map.heightAt(hero.x, hero.y) > hero.z + 2 && !hero.action) R.inWall = `step ${i}: its middle at ${f1(hero.x)}, ${f1(hero.y)}, feet ${f1(hero.z)}, in a wall`;
      R.log.push({ i, x: hero.x, y: hero.y, z: hero.z, g: hero.onGround, sp: Math.hypot(hero.vx, hero.vy), facing: hero.facing, cv: hero.inCover || null, pk: hero.peeking || null, at: hero.peekAt ? hero.peekAt.slice() : null, cr: !!hero.crouch, act: hero.action ? hero.action.name : null, rs, hurt: hero.stun > 0 || !!hero.downed,
        J: rig ? { head: rig.J.head.slice(), hipC: rig.J.hipC.slice(), shC: rig.J.shC.slice(), shL: rig.J.shL.slice(), shR: rig.J.shR.slice(), handL: rig.J.handL.slice(), handR: rig.J.handR.slice(), kneeL: rig.J.kneeL.slice() } : null });
    }
  } catch (e) { R.err = e; }
  R.end = R.log[R.log.length - 1]; R.in = R.log.findIndex(l => l.cv); return R;
}
const fine = R => !R.err && !R.nan && !R.inWall, why = R => R.err ? String(R.err.stack || R.err).split('\n').slice(0, 2).join(' ') : R.nan ? R.nan + ' steps with a number that is none' : R.inWall;
const ang = (a, b) => Math.abs(((b - a + PI) % (2 * PI) + 2 * PI) % (2 * PI) - PI);
// the stick north until it is in cover and a moment more, let go for a moment, then `then(k, hero)`, k counted from there
const cov = (then, rest = 20) => { let t0 = -1; return (i, h) => { if (t0 < 0) { if (h.inCover) t0 = i; return { move: NORTH }; } const k = i - t0; return k < 10 ? { move: NORTH } : k < 10 + rest ? { move: NONE } : then(k - 10 - rest, h) || { move: NONE }; }; };

console.log('\nCover and peeking (engine/my-3d2dge.js, section 19s)\n');

console.log('1. asked for nothing, it is what it was');
{
  const A = play({ o: {}, steps: 300 }), B = play({ o: {}, at: LOW, steps: 300 });
  check('without cover a body pushed into a wall stands at it, facing it: no cover, and no word of it', fine(A) && near(A.end.y, FACE + 5, .3) && ang(A.end.facing, -PI / 2) < .01 && A.log.every(l => !l.cv && !l.pk && l.rs.cover === undefined && l.rs.peek === undefined && l.rs.peekUp === undefined) && B.log.every(l => !l.cv && !l.cr), why(A) || `it ends at y ${f1(A.end.y)}`);
  const hero = new E.Mover({});
  check('a body has no word of it, and no option of it', hero.cover === undefined && hero.inCover === undefined && hero.peeking === undefined && hero.peekAt === undefined);
  const off = play({ o: { cover: false }, steps: 300 }), offB = play({ o: { cover: false }, at: LOW, steps: 300 });
  check('cover: false is the same body, step for step', off.log.every((l, i) => l.x === A.log[i].x && l.y === A.log[i].y && l.facing === A.log[i].facing) && offB.log.every((l, i) => l.y === B.log[i].y && l.cr === B.log[i].cr));
  check('takeCover() and leaveCover() on a body without it do nothing', (() => { const R = play({ o: {}, go: (i, h) => { if (i === 100) h.takeCover(); if (i === 150) h.leaveCover(); return { move: NORTH }; }, steps: 300 }); return fine(R) && R.log.every((l, i) => l.y === A.log[i].y && !l.cv); })());
}

console.log('\n2. taking it');
{
  const A = play({}), at = A.log.findIndex(l => near(l.y, FACE + 5, .3));
  check('the stick held square into a wall for coverAfter, .25 of a second: its back goes to the wall', fine(A) && A.in > 0 && near((A.in - at) * DT, .25, .03) && A.end.cv === 'tall', why(A) || `at the wall on step ${at}, in cover on step ${A.in}`);
  check('it faces out from the wall, flush against it, and stands still', ang(A.end.facing, PI / 2) < .01 && near(A.end.y, FACE + 5.2, .01) && A.end.sp === 0, `facing ${f2(A.end.facing)}, ${f2(A.end.y - FACE)} from the face`);
  check('the rig\'s state says cover: tall, and nothing of a peek', A.end.rs.cover === 'tall' && A.end.rs.peek === undefined && A.end.rs.peekUp === undefined && A.end.rs.crouch !== true && A.log.slice(0, A.in).every(l => l.rs.cover === undefined));
  const B = play({ at: LOW });
  check('behind a wall lower than coverTall (32) it is low cover: down on its heels, its crouch on', fine(B) && B.end.cv === 'low' && B.end.cr && B.end.rs.cover === 'low' && B.end.rs.crouch === true && ang(B.end.facing, PI / 2) < .01, why(B));
  const knee = play({ at: LOW, map: yard({ low: 12 }), steps: 300 });
  check('a wall lower than coverLow (18) is no cover', fine(knee) && knee.log.every(l => !l.cv && !l.cr));
  const brief = play({ go: i => ({ move: i < 30 ? NORTH : NONE }), steps: 200 }), aslant = play({ go: () => ({ move: [.75, -.66] }), steps: 200 }), fast = play({ go: () => ({ move: NORTH, sprint: true }), steps: 200 });
  check('a shorter push is none: let go before the quarter second it stands where it was', brief.log.every(l => !l.cv));
  check('a wall met more than 40 degrees off square is none: it slides along it', fine(aslant) && aslant.log.every(l => !l.cv) && aslant.end.x > TALL[0] + 20, why(aslant) || `it ends at x ${f1(aslant.end.x)}`);
  check('at a sprint it takes none', fast.log.every(l => !l.cv));
  // an isometric view's up key: 45 degrees to every wall (coverArc)
  const D = Math.SQRT1_2, up = go => play({ o: { cover: true, ...go }, go: () => ({ move: [-D, -D] }), steps: 200 }), key = up({}), keyed = up({ coverArc: .9 }), flat = play({ o: { cover: true, coverArc: .9 }, go: () => ({ move: [.9, -.436] }), steps: 200 });
  check('the stick 45 degrees off square takes none, and with coverArc .9 it does, flush against the wall; 64 degrees off it slides along it still', fine(key) && key.log.every(l => !l.cv) && fine(keyed) && keyed.in > 0 && near(keyed.log[keyed.in].y, FACE + 5.2, .01) && ang(keyed.end.facing, PI / 2) < .01 && fine(flat) && flat.log.every(l => !l.cv), why(keyed) || `in cover on step ${keyed.in}`);
  const slow = play({ o: { cover: true, coverAfter: .6 }, steps: 300 }), never = play({ o: { cover: true, coverAfter: Infinity }, steps: 300 });
  check('coverAfter is the body\'s: at .6 it takes that long, and at Infinity the stick takes none', near((slow.in - at) * DT, .6, .03) && never.log.every(l => !l.cv), `${f2((slow.in - at) * DT)} s`);
  const lowT = play({ o: { cover: true, coverTall: 20 }, at: LOW }), lowL = play({ o: { cover: true, coverLow: 30 }, at: LOW, steps: 300 });
  check('coverTall and coverLow too: with coverTall 20 the 22 wall is tall cover, with coverLow 30 it is none', lowT.end.cv === 'tall' && !lowT.end.cr && lowL.log.every(l => !l.cv));
  // a button for it: walked to the wall with coverAfter off, then asked; and asked out in the open
  const ask = play({ o: { cover: true, coverAfter: Infinity }, go: (i, h) => { if (i === 100) h.takeCover(); return { move: i < 60 ? NORTH : NONE }; }, steps: 200 });
  check('hero.takeCover() takes it at once at a wall it stands at', fine(ask) && !ask.log[100].cv === false && ask.log[99].cv === null && ask.log[100].cv === 'tall' && ang(ask.end.facing, PI / 2) < .01, why(ask) || `on step ${ask.in}`);
  const side = play({ o: { cover: true, coverAfter: Infinity }, at: [240, 247], go: (i, h) => { if (i === 30) { h.facing = 0; } if (i === 40) h.takeCover(); return { move: NONE }; }, steps: 120 });
  check('with the wall beside it, or behind it, the same', side.log[40].cv === 'tall' && ang(side.end.facing, PI / 2) < .01);
  const far = play({ o: { cover: true, coverAfter: Infinity }, at: [240, 262], go: (i, h) => { if (i === 40) h.takeCover(); return { move: NONE }; }, steps: 120 });
  check('out of reach of any wall (coverReach, 3) it takes none', far.log.every(l => !l.cv));
}

console.log('\n3. in cover');
{
  const W = play({ go: cov(() => ({ move: WEST })), steps: 500 }), Ea = play({ go: cov(() => ({ move: EAST })), steps: 560 });
  const mid = W.log.filter(l => l.cv && l.x < TALL[0] - 5 && l.x > 180);
  check('the stick along the wall shuffles it at coverSpeed, 30 a second, either way', fine(W) && fine(Ea) && mid.length > 60 && mid.every(l => near(l.sp, 30, .01)) && Ea.log.filter(l => l.cv && l.x > TALL[0] + 5 && l.x < 300).every(l => near(l.sp, 30, .01)), why(W) || why(Ea));
  check('its back stays to the wall and it stays flush against it', mid.every(l => ang(l.facing, PI / 2) < .01 && near(l.y, FACE + 5.2, .05)));
  check('at the wall\'s end it stops, all of it still behind the wall: its middle its own width from the end', near(W.end.x, 160 + 5.5, .3) && near(Ea.end.x, 320 - 5.5, .3) && W.end.cv === 'tall' && Ea.end.cv === 'tall', `west to x ${f1(W.end.x)} (the wall begins at 160), east to ${f1(Ea.end.x)} (it ends at 320)`);
  const sp = play({ go: cov(() => ({ move: WEST, sprint: true })), steps: 300 });
  check('with sprint held it shuffles no faster, and the rig is told no sprint', sp.log.filter(l => l.cv).every(l => l.sp <= 30.01 && l.rs.sprint === false));
  const fastS = play({ o: { cover: true, coverSpeed: 15 }, go: cov(() => ({ move: WEST })), steps: 300 });
  check('coverSpeed is the body\'s', fastS.log.filter(l => l.cv).every(l => l.sp <= 15.01) && fastS.end.x < TALL[0] - 15);
  const L = play({ at: LOW, go: cov(() => ({ move: WEST })), steps: 560 });
  check('behind low cover the same, down on its heels all the way', fine(L) && near(L.end.x, 384 + 5.5, .3) && L.log.filter(l => l.cv).every(l => l.cr && l.cv === 'low'), why(L) || `it ends at x ${f1(L.end.x)}`);
  // a keyboard's diagonals: along with out, and along with toward the wall (.707 each way)
  const dOut = play({ go: cov(() => ({ move: [-.7071, .7071] })), steps: 400 }), dIn = play({ at: LOW, go: cov(() => ({ move: [-.7071, -.7071] })), steps: 400 });
  check('a keyboard\'s diagonal, along and out together, shuffles on: it takes more out than along to leave', fine(dOut) && dOut.end.cv === 'tall' && dOut.end.x < TALL[0] - 30 && dOut.log.slice(dOut.in).every(l => l.cv), why(dOut) || `it ends at x ${f1(dOut.end.x)}, in cover: ${dOut.end.cv}`);
  check('and along with toward the wall, behind low cover: it shuffles on, and does not rise to look over', fine(dIn) && dIn.end.cv === 'low' && dIn.end.x < LOW[0] - 30 && dIn.log.every(l => l.pk !== 'over'), why(dIn) || `it ends at x ${f1(dIn.end.x)}`);
  const an = play({ o: { cover: true, analog: true }, go: cov(() => ({ move: WEST })), steps: 560 });
  check('an analog body the same', fine(an) && near(an.end.x, 160 + 5.5, .3) && an.end.cv === 'tall', why(an) || `it ends at x ${f1(an.end.x)}`);
}

console.log('\n4. peeking round the end');
{
  // west along the tall wall to its end and on: facing south, west is to its right
  const W = play({ go: cov(k => ({ move: k < 420 ? WEST : NONE })), steps: 640 }), p0 = W.log.findIndex(l => l.pk), p1 = W.log.findIndex(l => l.i > p0 && !l.pk), P = W.log.slice(p0, p1).find(l => l.rs.peek === 1);   // (P: leant all the way out)
  check('the stick held on past the wall\'s end leans it out: peeking is right (its own right, facing out), going west along a wall to its north', fine(W) && p0 > 0 && W.log.slice(p0, p1).every(l => l.pk === 'right'), why(W) || `from step ${p0} to ${p1}`);
  check('peekAt is where its eyes are: past the corner, at the height of its eyes', P && P.at && P.at[0] < 160 - 2 && near(P.at[1], P.y, .01) && near(P.at[2], 30, .01), P && P.at ? `at x ${f1(P.at[0])}; the wall ends at 160, its middle is at ${f1(P.x)}` : 'none');
  check('the body does not move while it peeks', W.log.slice(p0, p1).every(l => near(l.x, W.log[p0].x, .05) && l.sp < .5));
  check('the rig\'s state says peek, how far out to its right, and never 0', W.log.slice(p0, p1).every(l => l.rs.peek > .5 && l.rs.peek <= 1 && l.rs.cover === 'tall') && W.log.filter(l => l.cv && !l.rs.peek).every(l => l.rs.peek === undefined));
  check('let go, it is back behind the wall: no peek, no peekAt, and no word of it soon after', W.end.cv === 'tall' && !W.end.pk && W.end.at === null && W.end.rs.peek === undefined);
  const Ea = play({ go: cov(() => ({ move: EAST })), steps: 640 });
  check('east to the other end it peeks to its left, and peekAt is past that corner', Ea.end.pk === 'left' && Ea.end.at[0] > 320 + 2 && Ea.end.rs.peek < -.5, Ea.end.at ? `at x ${f1(Ea.end.at[0])}; the wall ends at 320` : 'none');
  const L = play({ at: LOW, go: cov(() => ({ move: WEST })), steps: 640 });
  check('from behind low cover the same, its eyes at a crouch\'s height', L.end.pk === 'right' && L.end.cv === 'low' && L.end.cr && L.end.at[0] < 384 - 2 && near(L.end.at[2], 16.5, .01), L.end.at ? `at x ${f1(L.end.at[0])}, ${f1(L.end.at[2])} up` : 'none');
  const R9 = play({ o: { cover: true, peekReach: 14 }, go: cov(() => ({ move: WEST })), steps: 640 });
  check('peekReach is the body\'s', near(R9.end.at[0], R9.end.x - 14, .05));
}

console.log('\n5. looking over low cover');
{
  const O = play({ at: LOW, go: cov(k => ({ move: k < 120 ? NORTH : NONE })), steps: 400 }), o0 = O.log.findIndex(l => l.pk), o1 = O.log.findIndex(l => l.i > o0 && !l.pk), P = O.log.slice(o0, o1).reduce((m, l) => l.rs.peekUp >= m.rs.peekUp ? l : m);   // (P: risen all the way, and turned)
  check('behind low cover the stick held toward the wall raises it to look over: peeking is over', fine(O) && o0 > 0 && O.log.slice(o0, o1).every(l => l.pk === 'over' && l.cv === 'low'), why(O) || `from step ${o0} to ${o1}`);
  check('it turns to the wall, and its crouch is off while it looks', P && ang(P.facing, -PI / 2) < .01 && O.log.slice(o0, o1).every(l => !l.cr));
  check('peekAt is over the wall: its eyes a little above the wall\'s top, no higher than it stands', P && P.at && near(P.at[2], 26, .2) && P.at[1] < P.y, P && P.at ? `${f1(P.at[2])} up over a wall 22 high` : 'none');
  check('the rig\'s state says peekUp, how far it has risen, and that it is on its heels still', O.log.slice(o0, o1).every(l => l.rs.peekUp > .3 && l.rs.peekUp <= 1 && l.rs.crouch === true && l.rs.peek === undefined));
  check('let go, it is down again: its back to the wall, its crouch on', O.end.cv === 'low' && !O.end.pk && O.end.cr && ang(O.end.facing, PI / 2) < .01 && O.end.rs.peekUp === undefined);
  const held = play({ at: LOW, go: () => ({ move: NORTH }), steps: 400 });
  check('the stick that took cover raises nothing while it is still held: it has to be let go first', held.in > 0 && held.log.every(l => !l.pk) && held.end.cr);
  const T = play({ go: cov(() => ({ move: NORTH })), steps: 400 });
  check('behind a tall wall the stick toward the wall does nothing', T.log.every(l => !l.pk) && T.end.cv === 'tall' && ang(T.end.facing, PI / 2) < .01);
  const hi = play({ at: LOW, map: yard({ low: 30 }), go: cov(() => ({ move: NORTH })), steps: 400 });
  check('over a higher wall it rises further, and never higher than it stands', hi.end.pk === 'over' && near(hi.end.at[2], 30, .01) && hi.end.rs.peekUp > P.rs.peekUp, hi.end.at ? `${f1(hi.end.at[2])} up over a wall 30 high` : 'none');
}

console.log('\n6. leaving');
{
  const A = play({ go: cov(() => ({ move: SOUTH })), steps: 300 }), out = A.log.findIndex(l => l.i > A.in && !l.cv);
  check('the stick held out from the wall leaves it at once, and it walks away', fine(A) && out > 0 && out - A.in <= 32 && A.end.y > FACE + 30 && A.end.rs.cover === undefined, why(A) || `out on step ${out}, in on ${A.in}`);
  const B = play({ at: LOW, go: cov(() => ({ move: SOUTH })), steps: 300 });
  check('out of low cover its crouch is off again', fine(B) && !B.end.cv && !B.end.cr && B.end.y > FACE + 30, why(B));
  const C = play({ go: (i, h) => { if (i === 150) h.leaveCover(); return { move: i < 80 ? NORTH : NONE }; }, steps: 220 });
  check('hero.leaveCover() the same', C.log[149].cv === 'tall' && !C.log[150].cv && !C.end.cv);
  const re = play({ go: (i, h) => { if (i === 150) h.leaveCover(); return { move: NORTH }; }, steps: 260 }), back = re.log.findIndex(l => l.i > 150 && l.cv);
  check('out of cover the stick does not take it again for a moment (.3 of a second, and the quarter second after)', back > 150 + 60 && back < 150 + 72, `back in on step ${back}`);
  // a jump
  const V = play({ at: LOW, go: cov(k => ({ jumpPressed: k === 0 })), steps: 400 }), v0 = V.log.findIndex(l => l.act === 'vault');
  check('a jump press behind low cover vaults it: the vault action, and it stands beyond the wall', fine(V) && v0 > 0 && !V.log[v0].cv && V.end.y < 224 - 4 && V.end.g && !V.end.act && !V.end.cr, why(V) || `it ends at y ${f1(V.end.y)}; the wall is from 224 to 240`);
  const NV = play({ at: LOW, map: yard({ behind: true }), go: cov(k => ({ jumpPressed: k === 0 })), steps: 400 });
  check('with no floor beyond it there is no vault: the jump is the body\'s own, and it is out of cover', fine(NV) && NV.log.every(l => l.act !== 'vault') && !NV.end.cv && NV.end.y > 240 && NV.log.some(l => !l.g), why(NV));
  const HV = play({ at: LOW, map: yard({ low: 30 }), go: cov(k => ({ jumpPressed: k === 0 })), steps: 400 });
  check('nor over cover higher than coverVault (26)', HV.log.every(l => l.act !== 'vault') && !HV.end.cv && HV.end.y > 240);
  const TJ = play({ o: { cover: true, climb: false }, go: cov(k => ({ jumpPressed: k === 0 })), steps: 300 });
  check('behind a tall wall a jump is the body\'s own too', fine(TJ) && !TJ.end.cv && TJ.log.some(l => !l.g) && TJ.log.every(l => l.act !== 'vault'), why(TJ));
}

console.log('\n7. what ends it');
{
  const hit = play({ go: (i, h) => { if (i === 150) h.knock({ x: h.x, y: h.y + 20 }, {}); return { move: i < 80 ? NORTH : NONE }; }, steps: 260 });
  check('a hit ends it: knocked, it is not in cover and says no word of it', hit.log[149].cv === 'tall' && !hit.log[151].cv && hit.log[151].hurt && hit.log[151].rs.cover === undefined);
  const hitL = play({ at: LOW, go: (i, h) => { if (i === 150) h.knock({ x: h.x, y: h.y + 20 }, {}); return { move: i < 80 ? NORTH : NONE }; }, steps: 400 });
  check('a hit behind low cover leaves it standing when it is over: the crouch was cover\'s', hitL.log[149].cr && !hitL.end.cv && !hitL.end.cr && !hitL.end.hurt);
  const act = play({ go: (i, h) => { if (i === 150) h.dodge(PI / 2); return { move: i < 80 ? NORTH : NONE }; }, steps: 260 });
  check('an action ends it', act.log[149].cv === 'tall' && !act.log[152].cv);
  const gone = play({ go: (i, h, R) => { if (i === 150) R.map.set(15, 14, 0); return { move: i < 80 ? NORTH : NONE }; }, steps: 260 });
  check('the wall going ends it (map.set)', gone.log[149].cv === 'tall' && !gone.log[152].cv && !gone.end.cv);
  const tw = play({ o: { cover: true, twirlSpin: true }, go: i => ({ move: i < 80 ? NORTH : NONE }), steps: 150 });
  check('no twirl begins in it', tw.end.cv === 'tall' && !!tw.hero._twNo());
}

console.log('\n8. sight');
{
  // a guard north of the low wall, looking south at it; the body south of the wall, at it
  const guard = { x: 464, y: 170, z: 0, r: 5, facing: PI / 2 };
  const stand = play({ o: {}, at: LOW, steps: 120 }), low = play({ at: LOW, steps: 200 }), over = play({ at: LOW, go: cov(() => ({ move: NORTH })), steps: 300 });
  const see = R => E.sees(guard, R.hero, { map: R.map, range: 200 });
  check('a guard beyond a low wall sees a body that stands at it, and not one in cover behind it', see(stand).seen && !see(low).seen, `standing: exposure ${f2(see(stand).exposure)}; in cover: ${f2(see(low).exposure)}`);
  check('looking over, it is seen', over.end.pk === 'over' && see(over).seen, `exposure ${f2(see(over).exposure)}`);
  // round the corner of the tall wall: a guard north-west of its west end, out of sight of a body at the wall; from peekAt it is in sight
  const g2 = { x: 130, y: 200, z: 0, r: 5 }, P = play({ go: cov(() => ({ move: WEST })), steps: 640 }), eye = { x: P.end.at[0], y: P.end.at[1], z: P.hero.z, r: 1, facing: Math.atan2(g2.y - P.end.at[1], g2.x - P.end.at[0]) }, own = { x: P.hero.x, y: P.hero.y, z: P.hero.z, r: 5, facing: Math.atan2(g2.y - P.hero.y, g2.x - P.hero.x) };
  check('from where it stands in cover it does not see a guard round the corner; from peekAt it does', P.end.pk === 'right' && !E.sees(own, g2, { map: P.map, range: 200 }).seen && E.sees(eye, g2, { map: P.map, range: 200 }).seen);
}

console.log('\n9. the figure');
{
  const rig = () => new E.Humanoid({ seed: 7 });
  const plain = play({ o: {}, at: [240, 300], go: () => ({ move: NONE }), steps: 120, rig: rig() }), crouch = play({ o: {}, at: [240, 300], go: () => ({ move: NONE, crouch: true }), steps: 120, rig: rig() });
  const T = play({ steps: 200, rig: rig() }), L = play({ at: LOW, steps: 200, rig: rig() }), p = plain.end.J, c = crouch.end.J, t = T.end.J, l = L.end.J;
  check('against a tall wall its back is flat to it and its arms are down along it: E.ACTIONS.cover', fine(T) && t.shC[0] < p.shC[0] - .5 && t.handL[2] < t.shL[2] - 6 && t.handR[2] < t.shR[2] - 6 && t.handL[0] < p.handL[0], why(T) || `its shoulders ${f1(p.shC[0] - t.shC[0])} back, its hands ${f1(t.shL[2] - t.handL[2])} under them`);
  check('behind low cover it is down on its heels: its head well under a crouch\'s, its knees up before it, its hands on them', fine(L) && l.head[2] < c.head[2] - 3 && l.hipC[2] < 4 && l.kneeL[2] > l.hipC[2] + 1 && Math.hypot(l.handL[0] - l.kneeL[0], l.handL[2] - l.kneeL[2]) < 2.5, why(L) || `its head at ${f1(l.head[2])} (${f1(c.head[2])} crouched, ${f1(p.head[2])} standing)`);
  const PR = play({ go: cov(() => ({ move: WEST })), steps: 640, rig: rig() }), PL = play({ go: cov(() => ({ move: EAST })), steps: 640, rig: rig() }), r = PR.end.J, q = PL.end.J;
  check('peeking, its head and a shoulder lean out a long way, the head furthest: E.ACTIONS.peek', fine(PR) && r.head[1] - r.hipC[1] > 6 && r.shC[1] - r.hipC[1] > 3 && r.head[1] > r.shC[1] + 2 && r.shR[2] < r.shL[2] - 1, why(PR) || `its head ${f1(r.head[1] - r.hipC[1])} out to its right of its hips, its shoulders ${f1(r.shC[1] - r.hipC[1])}`);
  check('to its left the same, mirrored', near(q.head[1] - q.hipC[1], -(r.head[1] - r.hipC[1]), .3) && q.shL[2] < q.shR[2] - 1);
  const U = play({ at: LOW, go: cov(() => ({ move: NORTH })), steps: 400, rig: rig() }), UH = play({ at: LOW, map: yard({ low: 30 }), go: cov(() => ({ move: NORTH })), steps: 400, rig: rig() }), u = U.end.J, uh = UH.end.J;
  check('looking over, it has risen off its heels, its hands up before its chest: E.ACTIONS.peekUp', fine(U) && u.head[2] > l.head[2] + 3 && u.handL[0] > u.shL[0] + 1.5 && u.handL[2] > u.shL[2] - 3, why(U) || `its head at ${f1(u.head[2])}, on its heels at ${f1(l.head[2])}`);
  check('and further over a higher wall', uh.head[2] > u.head[2] + .5, `${f1(uh.head[2])} for ${f1(u.head[2])}`);
  check('every joint is a number all the way through all of them', !T.nan && !L.nan && !PR.nan && !PL.nan && !U.nan && !UH.nan);
  const A = E.ACTIONS;
  check('E.ACTIONS has the three entries, each a word\'s, and cover gives way to a peek', !!A.cover && !!A.peek && !!A.peekUp && A.cover.word('tall', {}).side === 1 && A.cover.word('low', {}).side === -1 && A.cover.word('tall', { peek: .5 }) === null && A.cover.word(true, {}) === null && A.peek.word(0, {}) === null && A.peek.word(-1, { cover: 'low' }).side === -1 && A.peekUp.word(0) === null);
}

console.log('\n10. random input');
{
  const go = seed => {
    let s = seed, c = {}, bad = 0, inside = 0, cvN = 0, pkN = 0, stuck = 0; const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296, out = [];
    const map = yard(), m = new E.Mover(Object.assign({ x: 240, y: 252, r: 5, acrobatics: true, analog: true, ledge: true, hitSides: true, stumble: true, sidle: true }, ON));
    for (let i = 0; i < 16000; i++) {
      if (i % 50 === 0) { const a = Math.floor(rnd() * 8) * PI / 4; c = { move: rnd() < .15 ? NONE : [Math.cos(a), Math.sin(a)], sprint: rnd() < .25, jumpPressed: rnd() < .12 }; } else c = Object.assign({}, c, { jumpPressed: false });
      if (i % 900 === 0) { m.x = 200 + rnd() * 80; m.y = 250; m.z = 0; m.vx = m.vy = 0; c = { move: NORTH }; }   // (back before the tall wall)
      if (i % 900 === 450) { m.x = 420 + rnd() * 80; m.y = 250; m.z = 0; m.vx = m.vy = 0; c = { move: NORTH }; }   // (before the low one)
      if (rnd() < .0015) m.knock(rnd() * 6.283, rnd() < .3 ? { down: true } : {}); if (rnd() < .001) m.dodge(rnd() * 6.283); if (rnd() < .001) m.takeCover(); if (rnd() < .001) m.leaveCover(); if (m.inHazard) m.respawn();
      m.update(DT, map, c); const rs = m.rigState();
      if (![m.x, m.y, m.z, m.vx, m.vy, m.vz, m.facing].every(Number.isFinite) || Object.values(rs).some(v => typeof v === 'number' && !Number.isFinite(v)) || (m.peekAt && !m.peekAt.every(Number.isFinite)) || (rs.peek !== undefined && !(Math.abs(rs.peek) > 0 && Math.abs(rs.peek) <= 1)) || (rs.peekUp !== undefined && !(rs.peekUp > 0 && rs.peekUp <= 1))) bad++;
      if (m.inCover) cvN++; if (m.peeking) pkN++;
      if (!m.action && m.onGround && map.heightAt(m.x, m.y) > m.z + 2) inside++;
      if (!m.inCover && m.crouch && m.onGround && !m.action && !(m.stun > 0) && !m.downed) stuck++;   // (this script never asks for a crouch: one out of cover would be cover's, left on)
      if (!!m.inCover !== (rs.cover !== undefined) && !m.action) bad++;
      out.push(m.x, m.y, m.z, m.facing);
    }
    return { out, bad, inside, cvN, pkN, stuck };
  };
  let bad = 0, inside = 0, cvN = 0, pkN = 0, stuck = 0, same = true;
  for (let seed = 1; seed <= 6; seed++) { const a = go(seed), b = go(seed); bad += a.bad; inside += a.inside; cvN += a.cvN; pkN += a.pkN; stuck += a.stuck; if (a.out.length !== b.out.length || a.out.some((v, i) => v !== b.out[i])) same = false; }
  check('every number is a number, and the rig\'s words are in their bounds and said only in cover', bad === 0, `${6 * 16000} steps`);
  check('its middle is never in a wall', inside === 0, `${inside} steps`);
  check('out of cover it is never left in cover\'s crouch', stuck === 0 && cvN > 3000 && pkN > 30, `in cover on ${cvN} steps, peeking on ${pkN}; crouched out of cover on ${stuck}`);
  check('the same run twice', same);
}

check('no warning from the engine', warns.length === 0, warns.slice(0, 3).join(' | '));
if (problems.length) { console.log(`\nmover-cover: ${problems.length} problem(s)`); for (const p of problems) console.log('  - ' + p); process.exit(1); }
console.log('\nmover-cover: all passed');
