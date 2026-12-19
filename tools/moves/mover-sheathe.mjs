// Drawing and putting away on the move (engine/my-3d2dge.js, section 19k): hero.sheathe() puts the blade away with one
// arm while the legs go on, hero.unsheathe() draws it, hero.sheathed says where it is, and the figure keeps it at the
// left hip or, with stow: 'back', across its back. Each case scripted with no browser, at the engine's own 120 steps a
// second.
//   1. asked for nothing, it is what it was: no word in the rig's state, and the body's path is its own
//   2. putting it away: the action, its moment, the word from then on; the body's path the same to the number
//   3. drawing it: the action, its moment; one of the two takes the other's place
//   4. when it does not: away already, something has the body, its right hand full; cut short before and after its moment
//   5. a game writes sheathed: a hero who starts with it away
//   6. the figure: where the blade is kept (the hip's place is the weapon's drawing's own; the back's), the hand to it
//      and home again, the other arm and the legs left alone; nothing without the natural gait; a figure alone
//   7. random play: no error, no number that is none; the word is the body's own at every step
// Usage: node tools/moves/mover-sheathe.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load('full', { modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), near = (a, b, e = 1e-6) => Math.abs(a - b) <= e, dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const rng = seed => { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

// a yard, 16-unit cells: open floor, a block 24 high (b), deep water (~)
const ROWS = ['........................................', '........................................', '.............bbb................~~~~~~..', '.............bbb................~~~~~~..', '.............bbb................~~~~~~..', '........................................', '........................................', '........................................', '........................................', '........................................'];
const yard = () => new E.TileMap({ rows: ROWS, legend: { b: 1, '~': { floor: 'water', block: true } }, types: { 1: { h: 24 } } });
const JOINTS = ['hipC', 'hipL', 'hipR', 'shC', 'shL', 'shR', 'head', 'elbowL', 'handL', 'kneeL', 'kneeR', 'footL', 'footR', 'elbowR', 'handR', 'bladeDir'];
/** a Mover and its figure, a sword in its hand: go(i, hero, R) the intent of step i (it may call sheathe, unsheathe,
 *  knock); the log has every step: the body, the word, and the figure's joints */
function play({ o = {}, rigO = {}, at = [60, 120], go, steps = 300, gait = true, thing = null }) {
  const map = yard(), hero = new E.Mover(Object.assign({ x: at[0], y: at[1], r: 5 }, o)), rig = new E.Humanoid(Object.assign({ size: 1, build: 'heroic', weapon: 'sword', seed: 3 }, rigO));
  const T = thing ? new E.Body(Object.assign({ x: at[0] + 13, y: at[1] }, thing)) : null, R = { hero, rig, map, T, log: [], nan: 0, err: null };
  try {
    for (let i = 0; i < steps; i++) {
      const c = go(i, hero, R) || {};
      hero.update(DT, map, c); if (T) T.update(DT, map);
      const rs = hero.rigState(gait ? { gait: true } : undefined); rig.update(DT, rs);
      const J = {}; for (const k of JOINTS) if (rig.J[k]) J[k] = rig.J[k].slice();
      if (![hero.x, hero.y, hero.z, hero.vx, hero.vy, hero.vz].every(Number.isFinite) || !Object.values(J).every(p => p.every(Number.isFinite))) R.nan++;
      R.log.push({ i, x: hero.x, y: hero.y, z: hero.z, vx: hero.vx, vy: hero.vy, vz: hero.vz, g: hero.onGround, away: !!hero.sheathed, word: rs.sheathe, act: [rs.act, rs.act2, rs.act3].filter(Boolean).join('+'), sheW: rig._sheW || 0, J, stow: rig._stowAt(rig.J) });
    }
  } catch (e) { R.err = e; }
  R.end = R.log[R.log.length - 1];
  return R;
}
const fine = R => !R.err && !R.nan, why = R => R.err ? String(R.err.stack || R.err).split('\n').slice(0, 2).join(' ') : R.nan ? R.nan + ' steps with a number that is none' : '';
const path = R => R.log.map(l => [l.x, l.y, l.z, l.vx, l.vy, l.vz, l.g].join()).join('|');
const first = (R, f) => { const l = R.log.find(f); return l ? l.i : -1; };
// the weapon as it is drawn: where its grip is and the way it points, in the figure's own frame
const drawn = rig => { const w = rig._weaponDraw('hd', null, { handR: [0, 0, 0] }, (p, f = 0, r = 0, z = 0) => [p[0] + f, p[1] + r, p[2] + z], 1, [], null); return [w.hd, w.bd]; };
// a run the legs are busy in: a walk, a run, a sprint, a jump, a turn
const RUN = i => ({ move: [i > 20 ? 1 : 0, i > 150 && i < 210 ? .6 : 0], sprint: i > 100 && i < 150, jumpPressed: i === 90 || i === 180 });

console.log('\nDrawing and putting away on the move (engine/my-3d2dge.js, section 19k)\n');

console.log('1. asked for nothing, it is what it was');
const PLAIN = play({ go: RUN, steps: 300 });
{
  check('a body that calls neither says no sheathe, and sheathed is not true', fine(PLAIN) && PLAIN.log.every(l => l.word === undefined && !l.away && !l.act), why(PLAIN));
  check('its blade stays in its hand: the figure never puts it away', PLAIN.log.every(l => l.sheW === 0));
}

console.log('\n2. putting it away');
const K = 60, AWAY = play({ go: (i, h, R) => { if (i === K) R.a = h.sheathe(); if (i === K + 5) R.again = h.sheathe(); if (i === K + 100) R.third = h.sheathe(); return RUN(i); }, steps: 300 });
{
  const A = AWAY, m = first(A, l => l.away), over = first(A, l => l.i > K && !l.act);
  check('sheathe() answers the action, and the body does it: an arm of its own', fine(A) && !!A.a && A.a.name === 'sheathe' && A.log[K].act === 'sheathe' && E.ACTIONS.sheathe.mask === 'armR', why(A));
  check('the moment the blade is home, .22 of a second on, sheathed is true and the rig\'s state says sheathe; not before', m >= K + 25 && m <= K + 28 && A.log.every(l => l.away === (l.i >= m) && (l.word === true) === (l.i >= m)), `at step ${m - K} of it`);
  check('the action is over in a little over half a second, and the blade stays away', over >= K + 66 && over <= K + 72 && A.end.away && A.end.word === true, `${over - K} steps`);
  check('the legs go on: the body\'s path is the same to the number as with no call, through a run, a sprint, two jumps and a turn', path(A) === path(PLAIN));
  check('asked again on its way, and once it is away, it answers null', A.again === null && A.third === null);
}

console.log('\n3. drawing it');
const U = 100, OUT = play({ go: (i, h, R) => { if (i === 0) R.none = h.unsheathe(); if (i === 30) h.sheathe(); if (i === U) R.a = h.unsheathe(); if (i === U + 5) R.again = h.unsheathe(); return RUN(i); }, steps: 300 });   // (drawn in the air of the first jump, and done before it lands)
{
  const A = OUT, m = first(A, l => l.i > U && !l.away), over = first(A, l => l.i > U && !l.act);
  check('unsheathe() answers the action; with the blade in its hand, null', fine(A) && A.none === null && !!A.a && A.a.name === 'unsheathe' && A.log[U].act === 'unsheathe' && A.again === null, why(A));
  check('the moment its hand has the hilt, .16 of a second on, sheathed is false and the word is gone', m >= U + 18 && m <= U + 21 && A.log.every(l => l.i < U || (l.away === (l.i < m) && (l.word === true) === (l.i < m))), `at step ${m - U} of it`);
  check('it is over in half a second, in the air of a jump, and the path is the body\'s own', over >= U + 59 && over <= U + 64 && !A.log[over - 1].g && path(A) === path(PLAIN), `${over - U} steps`);
  // one takes the other's place: put away, then drawn before the hand is free
  const B = play({ go: (i, h, R) => { if (i === 30) h.sheathe(); if (i === 30 + 40) R.b = h.unsheathe(); return RUN(i); }, steps: 200 });
  check('drawn again before the hand is free of it: the draw takes the putting away\'s place, and the blade comes out', fine(B) && !!B.b && B.log[72].act === 'unsheathe' && B.log[69].away && !B.end.away && B.end.sheW === 0, why(B));
  const C = play({ go: (i, h, R) => { if (i === 30) h.sheathe(); if (i === 30 + 12) R.b = h.unsheathe(); return RUN(i); }, steps: 200 });
  check('asked to draw before the blade is home, it answers null, and the blade goes home', C.b === null && C.end.away);
}

console.log('\n4. when it does not');
{
  const D = play({ go: (i, h, R) => { if (i === 30) h.knock([h.x + 20, h.y], { down: true }); if (i === 40) R.a = h.sheathe(); return {}; }, steps: 120 });
  check('thrown down, it answers null', fine(D) && D.a === null && !D.end.away, why(D));
  const W = play({ at: [500, 56], go: (i, h, R) => { if (i === 100) R.a = h.sheathe(); R.swim = R.swim || !!h.swimming; return { move: [1, 0] }; }, o: { swim: true }, steps: 140 });
  check('afloat, it answers null', fine(W) && W.swim && W.a === null, why(W));
  const hold = (thing, o, steps = 160) => play({ o: Object.assign({ grab: true }, o), thing, go: (i, h, R) => { if (i === 10) R.took = h.take(R.T); if (i === 90) R.a = h.sheathe(); return {}; }, steps });
  const H1 = hold({ r: 5, h: 10 }), H2 = hold({ r: 6, h: 11, carry: 'arms' }), H3 = hold({ r: 2, h: 8, carry: 'hand' }), H4 = hold({ r: 2, h: 8, carry: 'hand' }, { carrySide: -1 });
  check('a thing over its head, in both arms or in its right hand: null', [H1, H2, H3].every(R => fine(R) && R.took === true && R.a === null && !R.end.away), [H1, H2, H3].map(why).join(' '));
  check('a thing in its left hand leaves the right free: it puts the blade away, and still carries the thing', fine(H4) && H4.took === true && !!H4.a && H4.end.away && H4.hero.holding === H4.T, why(H4));
  const cut = at => play({ go: (i, h, R) => { if (i === 30) h.sheathe(); if (i === 30 + at) h.knock([h.x + 20, h.y], {}); return { move: [1, 0] }; }, steps: 160 });
  const C1 = cut(10), C2 = cut(34);
  check('a hit before its moment ends it with the blade in its hand', fine(C1) && C1.log[45].act === '' && !C1.end.away && C1.end.sheW === 0, why(C1));
  check('a hit after its moment ends it with the blade away', fine(C2) && C2.log[70].act === '' && C2.end.away && C2.end.sheW === 1, why(C2));
  const L = play({ go: (i, h, R) => { if (i === 145) R.a = h.sheathe(); if (h.action) R.took = R.took || h.action.name + ' at ' + i; return RUN(i); }, steps: 300 });
  check('a landing that rolls takes the body, and ends it as anything that does: before its moment the blade is still in its hand', fine(L) && !!L.a && !!L.took && !L.end.away && L.log[200].act === '', `${why(L)}${L.took}`);
}

console.log('\n5. a game writes sheathed');
{
  const S = play({ go: (i, h, R) => { if (i === 0) h.sheathed = true; if (i === 60) R.a = h.unsheathe(); return RUN(i); }, steps: 200 });
  check('a hero who starts with it away: the word from its first step, and the blade at its hip', fine(S) && S.log[0].word === true && S.log[40].sheW === 1, why(S));
  check('and draws it as any other', !!S.a && !S.end.away && S.end.sheW === 0 && S.end.word === undefined);
}

console.log('\n6. the figure');
{
  const still = i => ({}), m = first(AWAY, l => l.away), B = AWAY.log[m - 1], o = AWAY.rig.o, reach = o.armUpper + o.armLower;
  // the hip's place is the weapon's drawing's own
  const hipRig = AWAY.rig, sq = hipRig._stowAt(hipRig.J), dq = drawn(hipRig);
  check('away, the weapon is drawn at the place the section says: the left hip, pointing back and down', AWAY.end.sheW === 1 && dist(sq[0], dq[0]) < 1e-9 && dist(sq[1], dq[1]) < 1e-9 && sq[0][1] < hipRig.J.hipL[1] && sq[1][0] < -.3 && sq[1][2] < -.6, `grip ${sq[0].map(f2).join(', ')}, pointing ${sq[1].map(f2).join(', ')}`);
  const grip = [0, 1, 2].map(k => B.stow[0][k] - B.stow[1][k] * 2), want = dist(B.J.shR, grip) > reach - .01 ? [0, 1, 2].map(k => B.J.shR[k] + (grip[k] - B.J.shR[k]) * (reach - .01) / dist(B.J.shR, grip)) : grip;
  check('at the end of its reach the right hand is at the place, two units short of home, as far as the arm goes, and the blade lies the way it will', dist(B.J.handR, want) < .35 && dist(B.J.bladeDir, B.stow[1]) < .05, `${dist(B.J.handR, want).toFixed(2)} from it; the place is ${f2(dist(B.J.shR, grip))} from the shoulder, the arm ${f1(reach)} long`);
  check('the upper arm and the forearm keep their lengths all the way', AWAY.log.every(l => near(dist(l.J.shR, l.J.elbowR), o.armUpper, .25) && near(dist(l.J.elbowR, l.J.handR), o.armLower, .25)));
  const other = JOINTS.filter(k => !['elbowR', 'handR', 'bladeDir'].includes(k));
  check('the other arm, the chest, the head and the legs are where they would be with no call, at every step', AWAY.log.every((l, i) => other.every(k => dist(l.J[k], PLAIN.log[i].J[k]) < 1e-9)));
  check('the right hand leaves its swing for it, and is back in it a third of a second after', AWAY.log.slice(K + 8, K + 60).every((l, i) => dist(l.J.handR, PLAIN.log[K + 8 + i].J.handR) > .5) && AWAY.log.slice(K + 110).every((l, i) => dist(l.J.handR, PLAIN.log[K + 110 + i].J.handR) < 1e-6));
  // the draw
  const g = first(OUT, l => l.i > U && !l.away), G = OUT.log[g - 1], home = [0, 1, 2].map(k => G.stow[0][k] - G.stow[1][k] * .6), far = Math.max(...OUT.log.slice(g, g + 30).map(l => dist(l.J.handR, l.stow[0])));
  check('drawing, its hand is on the hilt the moment before the blade is its hand\'s, then pulls it out along its own line', dist(G.J.handR, home) < .35 || dist(G.J.shR, home) > reach - .02, `${dist(G.J.handR, home).toFixed(2)} from the hilt, then as far as ${f1(far)} from the place`);
  check('and the blade is back as the hand carries it, the hand in its swing', OUT.end.sheW === 0 && dist(OUT.end.J.handR, PLAIN.end.J.handR) < 1e-6 && dist(OUT.end.J.bladeDir, PLAIN.end.J.bladeDir) < 1e-6);
  // the back
  const BACK = play({ rigO: { stow: 'back' }, go: (i, h, R) => { if (i === K) h.sheathe(); if (i === 180) h.unsheathe(); return RUN(i); }, steps: 300 });
  const bm = first(BACK, l => l.away), BB = BACK.log[bm - 1], mid = BACK.log[150], bq = mid.stow;
  check('stow: \'back\': the grip over the right shoulder, behind it, the blade down across the back to the left hip', fine(BACK) && bq[0][2] > mid.J.shR[2] + 2 && bq[0][0] < mid.J.shR[0] - 2 && bq[0][1] > 0 && bq[1][2] < -.7 && bq[1][1] < -.3 && bq[0][1] + bq[1][1] * 11 < 0, `${why(BACK)}grip ${bq[0].map(f2).join(', ')}, pointing ${bq[1].map(f2).join(', ')}`);
  { const rig = new E.Humanoid({ size: 1, build: 'heroic', weapon: 'sword', seed: 3, stow: 'back' }); for (let i = 0; i < 120; i++) rig.update(DT, { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, facing: 0, gait: true, sheathe: true }); const s = rig._stowAt(rig.J), d = drawn(rig);
    check('and the weapon is drawn there, away', rig._sheW === 1 && dist(s[0], d[0]) < 1e-9 && dist(s[1], d[1]) < 1e-9); }
  check('the hand goes up over the shoulder for it, and the path is still the body\'s own', BB.J.handR[2] > BB.J.shR[2] + 1 && BB.J.handR[0] < BB.J.shR[0] && path(BACK) === path(PLAIN) && BACK.log.every(l => near(dist(l.J.shR, l.J.elbowR), o.armUpper, .25) && near(dist(l.J.elbowR, l.J.handR), o.armLower, .25)), `the hand ${f1(BB.J.handR[2] - BB.J.shR[2])} over the shoulder`);
  check('a figure that keeps it at the hip is drawn as it was, whatever the section adds', (() => { const rig = new E.Humanoid({ size: 1, build: 'heroic', weapon: 'sword', seed: 3 }); for (let i = 0; i < 120; i++) rig.update(DT, { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, facing: 0, gait: true, sheathe: true }); const d = drawn(rig), J = rig.J; return near(d[0][0], J.hipL[0] + 1.2, 1e-6) && near(d[0][1], J.hipL[1] - 1.3, 1e-6) && near(d[0][2], J.hipL[2] + .8, 1e-6); })());
  // without the natural gait the state's sheathe is nothing, and so are these
  const NG = play({ gait: false, go: (i, h, R) => { if (i === K) h.sheathe(); return RUN(i); }, steps: 200 }), NP = play({ gait: false, go: RUN, steps: 200 });
  check('without the natural gait the blade stays in its hand, as with the state\'s sheathe, and the arm is only held from its swing; the body still says where its blade is', fine(NG) && NG.end.away && NG.log.every((l, i) => JOINTS.every(k => dist(l.J[k], NP.log[i].J[k]) < (k === 'elbowR' || k === 'handR' ? 2 : 1e-9)) && l.sheW === 0), why(NG));
  // a figure alone
  { const rig = new E.Humanoid({ size: 1, build: 'heroic', weapon: 'sword', seed: 3 }), st = { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, facing: 0, gait: true }; let seat = 0, grip = 0, moved = 0;
    for (let i = 0; i < 360; i++) { if (i === 60) rig.play('sheathe', { on: { seat: () => { seat++; st.sheathe = true; } } }); if (i === 200) rig.play('unsheathe', { on: { grip: () => { grip++; st.sheathe = false; } } }); rig.update(DT, st); if (i === 84) moved = rig.J.handR[1]; if (i === 150) st.at150 = rig._sheW; }
    check('a figure alone plays the two, and its game\'s state says where the blade is: each moment told once', seat === 1 && grip === 1 && st.at150 === 1 && rig._sheW === 0 && moved < 0, `the hand ${f1(moved)} across at the reach's end`); }
}

console.log('\n7. random play');
{
  const run = seed => { const r = rng(seed), o = { grab: true, swim: true, hitSides: true, breakfall: true, stumble: true, clearance: true, plunge: true }; let bad = '', calls = 0, got = 0, flips = 0, was = false;
    const R = play({ o, rigO: { stow: seed % 2 ? 'back' : undefined }, thing: { r: 2, h: 8, carry: seed % 3 ? 'hand' : 'arms' }, at: [80 + seed * 30, 120], steps: 9000, go: (i, h, R) => {
      if (was !== !!h.sheathed) { flips++; was = !!h.sheathed; }
      if (r() < .02) { calls++; if (h[r() < .5 ? 'sheathe' : 'unsheathe']()) got++; }
      if (r() < .004) h.knock([h.x + r() * 40 - 20, h.y + r() * 40 - 20], { weight: r() });
      if (r() < .004) (h.holding ? h.toss() : h.take(R.T));
      if (r() < .002) h.carrySide = r() < .5 ? -1 : 1;
      if (i % 40 === 0) R.c = { move: [r() * 2 - 1, r() * 2 - 1], sprint: r() < .3, crouch: r() < .15 };
      return Object.assign({ jumpPressed: r() < .02 }, R.c);
    } });
    for (const l of R.log) if ((l.word === true) !== l.away) bad = 'step ' + l.i + ': the word is not the body\'s';
    return { R, bad, calls, got, flips, sig: path(R) };
  };
  const A = [1, 2, 3, 4, 5, 6].map(run), again = run(3);
  check('six runs of 9000 steps, with hits, a thing to carry, water and both places: no error, no number that is none, the word the body\'s own at every step', A.every(a => fine(a.R) && !a.bad), A.map(a => why(a.R) || a.bad).filter(Boolean).join('; ') || `${A.reduce((n, a) => n + a.got, 0)} of ${A.reduce((n, a) => n + a.calls, 0)} calls answered, the blade changed places ${A.reduce((n, a) => n + a.flips, 0)} times`);
  check('the same seed gives the same run', again.sig === A[2].sig);
  check('nothing was warned of along the way', warns.length === 0, warns.slice(0, 2).join(' | '));
}

console.log(problems.length ? `\nmover-sheathe: ${problems.length} FAILED` : '\nmover-sheathe: all passed');
process.exit(problems.length ? 1 : 0);
