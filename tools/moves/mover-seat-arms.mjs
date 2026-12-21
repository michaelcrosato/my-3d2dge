// The arms free while seated (engine/my-3d2dge.js: section 19z's ITS ARMS, and section 11c's under, the seat's pose
// that lesser actions are laid over): a seated body drinks, eats, reads, examines, gives, points, shrugs and nods, its
// legs the seat's (docs/HANDOFF-EVERYDAY.md, A1). Each case scripted with no browser, at the engine's own 120 steps a
// second.
//   1. asked for nothing, it is what it was: a seated body that plays nothing has its hands in its lap, and a standing
//      one's actions are as they were (posed from the body's own joints, not from a seat it is not on)
//   2. each action on a seat: what it moves moves, and the arm's shape from its shoulder is the standing body's at the
//      same moment; the hand at the mouth for a drink and a bite; both hands before the chest for a book; the head
//      tipped, turned or down; the hips, the knees and the feet where the seat has them throughout
//   3. after it: the hands back in the lap, the legs never moved; a figure alone (rig.play) the same on a seated state,
//      its legs the seat's; an action begun standing and sat down with is posed from the seat from then on; one cut
//      short over the seat lets go over its own out, as standing
//   4. where the seat holds its hands (the reins, a wheel): what moves a hand answers null and the hands stay on their
//      points, a nod goes on; sat down on one with a book in hand, the book is let go of; with one hand held, the other
//      is free; a whole body's action under the seat's rank answers null, ranked by its entry whatever the play says,
//      one of the rank 'move' starts; a gesture with a mask of the rank 'move' answers null; stepping off, nothing is
//      refused
//   5. off the seat mid-action: stand() and it reads on, standing, no joint leaping as the seat lets go; a jump press
//      gets it off as stand() does, and the next jump lets go of the book; a hit throws it off and ends the drink
//   6. every build and size: the drink meets the mouth seated
//   7. on a cart that drives and turns: the bite at the mouth all the while, every joint a number
// Usage: node tools/moves/mover-seat-arms.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load({ modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail !== undefined && detail !== '' ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, f2 = v => (+v).toFixed(2), sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dist = (a, b) => Math.hypot(...sub(a, b));
const LEGS = ['hipC', 'hipL', 'hipR', 'kneeL', 'kneeR', 'footL', 'footR'], BUILDS = ['heroic', 'chibi', 'bulky', 'skeleton'];
const ground = () => new E.TileMap({ rows: Array(24).fill('.'.repeat(40)) });
// where the mouth is (eat-drink.mjs's): on the head's front, under its middle, turned as the head is turned
const mouth = r => { const R = r.o.headR, y = r.headYaw || 0, p = r.headPitch || 0, f = .9 * Math.cos(p) + .45 * Math.sin(p); return [r.J.head[0] + R * f * Math.cos(y), r.J.head[1] + R * f * Math.sin(y), r.J.head[2] + R * (-.45 * Math.cos(p) + .9 * Math.sin(p))]; };
const toMouth = (r, n = 'L') => dist(r.J['hand' + n], mouth(r)) / r.o.headR;
// an arm's shape: its elbow and hand from its own shoulder, in the figure's own frame
const arm = (r, n) => [...sub(r.J['elbow' + n], r.J['sh' + n]), ...sub(r.J['hand' + n], r.J['sh' + n])], apart = (a, b) => Math.max(...a.map((v, i) => Math.abs(v - b[i])));
const finite = r => Object.values(r.J).every(p => !p || !p.every || p.every(Number.isFinite));
/** a body and its figure, stood a few steps and then, with seat, sat on it for three quarters of a second */
function rider(seat, o = {}, ro = {}) {
  const map = ground(), m = new E.Mover(Object.assign({ x: 200, y: 200, r: 5 }, o)), rig = new E.Humanoid(Object.assign({ seed: 7 }, ro));
  const step = (n = 1, ctl = {}) => { for (let i = 0; i < n; i++) { m.update(DT, map, ctl); rig.update(DT, m.rigState({ frame: true })); } };
  step(5); const took = seat ? m.sit(seat) : null; step(90); return { map, m, rig, step, took };
}
const bench = () => ({ at: [212, 200, 7] });
const ACTS = { drink: 'L', eat: 'L', read: 'both', examine: 'R', give: 'R', point: 'R', shrug: 'both', handsUp: 'both' };

console.log('1. asked for nothing, it is what it was');
{
  const W = rider(bench()), hp = W.rig.J.hipC, kn = W.rig.J.kneeL, hl = W.rig.J.handL;
  check('a seated body that plays nothing has its hands in its lap, over its thighs', W.took && hl[2] > Math.min(hp[2], kn[2]) && hl[2] < Math.max(hp[2], kn[2]) + 3 && hl[0] > hp[0] - 1, `hand ${hl.map(f2).join(', ')}`);
  const A = rider(null), B = rider(null); A.m.play('drink'); B.rig.play('drink'); let most = 0;
  for (let i = 0; i < 100; i++) { A.step(); B.m.update(DT, B.map, {}); B.rig.update(DT, Object.assign(B.m.rigState({ frame: true }))); most = Math.max(most, apart(arm(A.rig, 'L'), arm(B.rig, 'L'))); }
  check('standing, a drink on the body and one on the figure alone are the same picture', most < .05, `${f2(most)} apart at most`);
}

console.log('2. each action on a seat');
for (const [name, hand] of Object.entries(ACTS)) {
  const S = rider(bench()), T = rider(null), legs0 = LEGS.map(k => S.rig.J[k].slice()), lapL = S.rig.J.handL.slice(), lapR = S.rig.J.handR.slice(), A = S.m.play(name); T.m.play(name);
  let moved = 0, legs = 0, shape = 9, best = 9, pitch = 0, both = 0;
  for (let i = 0; i < 150; i++) {
    S.step(); T.step(); legs = Math.max(legs, ...LEGS.map((k, j) => dist(S.rig.J[k], legs0[j])));
    const n = hand === 'R' ? 'R' : 'L'; moved = Math.max(moved, dist(S.rig.J['hand' + n], n === 'L' ? lapL : lapR)); both = Math.max(both, Math.min(dist(S.rig.J.handL, lapL), dist(S.rig.J.handR, lapR)));
    if (i > 40 && i < 90) shape = Math.min(shape, apart(arm(S.rig, n), arm(T.rig, n)));
    best = Math.min(best, toMouth(S.rig)); pitch = Math.max(pitch, Math.abs(S.rig.headPitch || 0));
  }
  check(`${name}: it plays on the seat, the seat keeps him, and the arm moves`, !!A && !!S.m.seated && moved > 5 && (hand !== 'both' || both > 5), `the hand ${f2(moved)} from the lap${hand === 'both' ? `, the other ${f2(both)}` : ''}`);
  check(`${name}: the arm's shape from its shoulder is a standing body's at the same moment`, shape < 1.2, `${f2(shape)} apart`);
  check(`${name}: the hips, the knees and the feet stay where the seat has them`, legs < .05, `${f2(legs)} at most`);
  if (name === 'drink' || name === 'eat') check(`${name}: the hand at the mouth, the head ${name === 'drink' ? 'tipped back' : 'down to it'}`, best < .5 && pitch > .15, `${f2(best)} head radii, the head ${f2(pitch)}`);
  if (name === 'read') check('read: both hands before the chest, the head down to them', S.rig.J.handL[0] > S.rig.J.shC[0] + 2 && S.rig.J.handR[0] > S.rig.J.shC[0] + 2 && S.rig.J.handL[2] < S.rig.J.shC[2] && (S.rig.headPitch || 0) < -.3, `hands ${f2(S.rig.J.handL[0] - S.rig.J.shC[0])} ahead, the head ${f2(S.rig.headPitch || 0)}`);
}
{
  const S = rider(bench()); S.m.play('no'); let yaw = 0; for (let i = 0; i < 120; i++) { S.step(); yaw = Math.max(yaw, Math.abs(S.rig.headYaw || 0)); }
  check('no: the head goes to one side and the other on the seat', yaw > .5, `${f2(yaw)} radians`);
}

console.log('3. after it');
{
  const S = rider(bench()), lap = S.rig.J.handL.slice(), legs0 = LEGS.map(k => S.rig.J[k].slice()); S.m.play('drink'); S.step(240);
  check('once the drink is over the hand is back in the lap', dist(S.rig.J.handL, lap) < .1 && !S.m.doing, `${f2(dist(S.rig.J.handL, lap))} off`);
  check('and the legs never moved', Math.max(...LEGS.map((k, j) => dist(S.rig.J[k], legs0[j]))) < .05);
  const F = new E.Humanoid({ seed: 7 }), st = { x: 0, y: 0, z: 0, vx: 0, vy: 0, facing: 0, seat: 7 }; for (let i = 0; i < 60; i++) F.update(DT, st); const lapF = F.J.handR.slice(); const P = F.play('point'); let out = 0;
  for (let i = 0; i < 70; i++) { F.update(DT, st); out = Math.max(out, F.J.handR[0] - F.J.shR[0]); }
  check('a figure alone, its state seated, shows a point played on it (rig.play)', !!P && out > F.o.armUpper + F.o.armLower * .6 && dist(F.J.handR, lapF) > 5, `the hand ${f2(out)} ahead of its shoulder`);
  const G = new E.Humanoid({ seed: 7 }); for (let i = 0; i < 60; i++) G.update(DT, st); const legsG = LEGS.map(k => G.J[k].slice()); G.play('point'); let legG = 0; for (let i = 0; i < 70; i++) { G.update(DT, st); legG = Math.max(legG, ...LEGS.map((k, j) => dist(G.J[k], legsG[j]))); }
  check('and its hips, knees and feet stay the seat\'s', legG < .05, `${f2(legG)} at most`);
  const R = rider(null); R.m.play('read'); R.step(30); const pts = () => ['shC', 'head', 'handL', 'elbowL'].map(k => R.rig.J[k].slice()); let jump = 0, was = pts(), long = 0; R.m.sit(bench());
  for (let i = 0; i < 120; i++) { R.step(); const now = pts(); jump = Math.max(jump, ...now.map((p, j) => dist(p, was[j]))); long = Math.max(long, dist(R.rig.J.shC, R.rig.J.hipC)); was = now; } const sh = R.rig.J.shC, hl = R.rig.J.handL;
  check('sitting down mid-read nothing leaps and the trunk keeps its length: the book goes down with the seat', jump < 1.5 && long < R.rig.o.torso + 1, `${f2(jump)} a step at most, the trunk ${f2(long)} at most`);
  check('a book opened standing and sat down with is read from the seat: before the seated chest, the head down', !!R.m.seated && !!R.m.does('read') && hl[0] > sh[0] + 3 && hl[2] < sh[2] && sh[2] - R.rig.J.hipC[2] < R.rig.o.torso + .5 && (R.rig.headPitch || 0) < -.3, `hands ${f2(hl[0] - sh[0])} ahead and ${f2(sh[2] - hl[2])} under the shoulders`);
  const wasFrame = E.style.frame; E.style.frame = false;
  const C = rider(bench()); C.m.play('shrug'); C.step(60); let cut = 0, prev = C.rig.J.handL.slice(); C.m.play('no'); for (let i = 0; i < 60; i++) { C.step(); cut = Math.max(cut, dist(C.rig.J.handL, prev)); prev = C.rig.J.handL.slice(); }
  const T = rider(null); T.m.play('shrug'); T.step(60); let cutT = 0, prevT = T.rig.J.handL.slice(); T.m.play('no'); for (let i = 0; i < 60; i++) { T.step(); cutT = Math.max(cutT, dist(T.rig.J.handL, prevT)); prevT = T.rig.J.handL.slice(); }
  E.style.frame = wasFrame;
  check('a shrug cut short over the seat lets go over its out, as standing (no hand leaping to the lap)', cut < Math.max(2.5, cutT * 1.6), `${f2(cut)} a step at most seated, ${f2(cutT)} standing`);
}

console.log('4. where the seat holds its hands');
{
  const reins = () => Object.assign(bench(), { hands: [[6, 3, 16], [6, -3, 16]] }), S = rider(reins()), hl = S.rig.J.handL.slice(), hr = S.rig.J.handR.slice();
  check('on a seat with hands a drink answers null, and so do a book and a point', S.m.play('drink') === null && S.m.play('read') === null && S.m.play('point') === null && !S.m.doing);
  const N = S.m.play('no'); let yaw = 0; for (let i = 0; i < 120; i++) { S.step(); yaw = Math.max(yaw, Math.abs(S.rig.headYaw || 0)); }
  check('a nod or a no goes on, the hands on their points', !!N && yaw > .5 && dist(S.rig.J.handL, hl) < .5 && dist(S.rig.J.handR, hr) < .5, `${f2(yaw)} radians, the hands ${f2(dist(S.rig.J.handL, hl))} and ${f2(dist(S.rig.J.handR, hr))} off`);
  const Rd = rider(null); Rd.m.play('read'); Rd.step(30); Rd.m.sit(reins()); Rd.step(60);
  check('sat down on it with a book in hand, the book is let go of', !!Rd.m.seated && !Rd.m.does('read'));
  const one = Object.assign(bench(), { hands: [null, [6, -3, 16]] }), O = rider(one);
  check('with one hand held the other is free: a hand given with the left plays, a point with the right does not', !!O.m.play('give', { side: -1 }) && O.m.play('point') === null);
  const B = rider(bench()); E.ACTIONS.pgSitWave = { beats: [['go', .5]], pose(J) { J.hipC = [J.hipC[0], J.hipC[1], J.hipC[2] + 1]; } }; E.ACTIONS.pgSitMove = Object.assign({}, E.ACTIONS.pgSitWave, { rank: 'move' }); E.gesture('pgWaveMove', { beats: [['up', .3]], mask: 'arm', rank: 'move', poses: { up: { hand: [.2, .3, .9] } } });
  check('a whole body\'s action under the seat\'s rank answers null on a seat, whatever rank the play gives it; one of the rank \'move\' starts', B.m.play('pgSitWave') === null && B.m.play('pgSitWave', { rank: 'move' }) === null && !!B.m.play('pgSitMove') && !!B.m.seated);
  const B2 = rider(bench()); check('a gesture with a mask of the rank \'move\', which would take the seat away, answers null', B2.m.play('pgWaveMove') === null && !!B2.m.seated);
  delete E.ACTIONS.pgSitWave; delete E.ACTIONS.pgSitMove; delete E.ACTIONS.pgWaveMove; delete E.GESTURES.pgWaveMove;
  const Off = rider(reins()); Off.m.stand(); Off.step(2); check('stepping off the seat nothing is refused', Off.m.seating === 'out' && !!Off.m.play('drink'));
}

console.log('5. off the seat mid-action');
{
  const S = rider(bench()); S.m.play('read'); S.step(60); const lp = () => ['shC', 'head', 'handL'].map(k => S.rig.J[k].slice()); let leap = 0, was = lp(); S.m.stand(); for (let i = 0; i < 120; i++) { S.step(); const now = lp(); leap = Math.max(leap, ...now.map((p, j) => dist(p, was[j]))); was = now; }
  check('stand() and it reads on, standing beside the seat, its hands before its chest', !S.m.seated && !!S.m.does('read') && S.rig.J.handL[0] > S.rig.J.shC[0] + 2 && finite(S.rig), `seated ${!!S.m.seated}, reading ${!!S.m.does('read')}`);
  check('and nothing leaps as the seat lets go: the shoulders, the head and the hands go up with the hips', leap < 1.5, `${f2(leap)} a step at most`);
  const J = rider(bench()); J.m.play('read'); J.step(60); J.step(2, { jumpPressed: true, jump: true }); J.step(60); const on = !J.m.seated && !!J.m.does('read'); J.step(2, { jumpPressed: true, jump: true }); J.step(30);
  check('a jump press gets it off the seat as stand() does, reading on (no jump was made); the next jump lets go of the book', on && !J.m.does('read'));
  const H = rider(bench()); H.m.play('drink'); H.step(30); H.m.knock(160, 0, { from: [150, 200] }); H.step(2);
  check('a hit throws it off the seat and ends the drink', !H.m.seated && !H.m.does('drink'));
}

console.log('6. every build and size');
{
  const out = [];
  for (const build of BUILDS) for (const size of [.6, 1, 1.5]) { const S = rider(bench(), { size }, { build, size }); S.m.play('drink'); let best = 9; for (let i = 0; i < 130; i++) { S.step(); best = Math.min(best, toMouth(S.rig)); } out.push([build + ' ' + size, best, finite(S.rig)]); }
  check('the drink meets the mouth seated, on every build at every size', out.every(([, b, ok]) => b < .6 && ok), out.map(([n, b]) => `${n} ${f2(b)}`).join(', '));
}

console.log('7. on a cart that drives and turns');
{
  E.SHAPES.saCart = { about: 'a cart, for the seat\'s arms', mats: { w: 'oak' }, parts: [['box', 'w', [0, 0, 0], [16, 30, 6]]] };
  const map = ground(), sol = map.solid('saCart', 300, 200, 0, { facing: 0 }), seat = { on: sol, at: [0, -4, 13] }, m = new E.Mover({ x: 296, y: 214, r: 5 }), rig = new E.Humanoid({ seed: 7 });
  for (let i = 0; i < 5; i++) m.update(DT, map, {}); m.sit(seat); for (let i = 0; i < 60; i++) { m.update(DT, map, {}); rig.update(DT, m.rigState({ frame: true })); }
  let a = 0, v = 0, x = 300, y = 200, best = 9, bad = 0;
  for (let i = 0; i < 600; i++) {
    if (i % 170 === 0) m.play('eat'); v = Math.min(90, v + 220 * DT); a += (i > 200 && i < 400 ? 1.2 : 0) * DT; x += Math.cos(a) * v * DT; y += Math.sin(a) * v * DT; map.moveSolid(sol, x, y, 0, { facing: a });
    m.update(DT, map, {}); rig.update(DT, m.rigState({ frame: true })); if (!finite(rig)) bad++; if (m.does('eat') && m.doing.beat === 'bite') best = Math.min(best, toMouth(rig));
  }
  check('driven and turned, each bite comes to the mouth', best < .6 && !!m.seated, `${f2(best)} head radii`);
  check('every joint stays a number', bad === 0, `${bad} steps`);
}

if (warns.length) check('the engine said nothing in the console', false, warns.slice(0, 3).join(' | '));
console.log(problems.length ? `\n${problems.length} failed` : '\nall passed');
process.exit(problems.length ? 1 : 0);
