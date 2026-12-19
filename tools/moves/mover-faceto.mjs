// Turning to face (engine/my-3d2dge.js, section 19m): hero.faceTo(thing) turns the ground views' body to a thing from
// where it stands: its head first, then its shoulders, then two steps of its feet; any input takes over at once. Each
// case scripted with no browser, at the engine's own 120 steps a second.
//   1. asked for nothing, it is what it was
//   2. the order: the head at once, the shoulders .12 of a second on, the feet from .3 in two steps; faced
//   3. a thing a little to a side turns no feet; faceNear
//   4. it goes on facing: a thing that moves is followed, and the feet step round again
//   5. any input takes over at once; what takes the body ends it; faceTo(null)
//   6. called on the move, it waits until it stands; called again with the same thing, it goes on
//   7. the figure: the head first; the chest, the arms and the head turned about the hips, the legs left alone
//   8. random play: no error, no number that is none; the words only while it lasts
// Usage: node tools/moves/mover-faceto.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load('full', { modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), near = (a, b, e = 1e-6) => Math.abs(a - b) <= e, deg = r => (r * 180 / Math.PI).toFixed(0), dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const rng = seed => { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const wrap = a => ((a + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;

const yard = () => new E.TileMap({ rows: Array.from({ length: 20 }, () => '.'.repeat(30)) });
const X = 240, Y = 160, at = (a, d = 40) => ({ x: X + Math.cos(a) * d, y: Y + Math.sin(a) * d, z: 0, h: 30 });
/** a Mover standing at the yard's middle, facing +x: go(i, hero, R) the intent of step i (it may call faceTo, knock).
 *  The log has every step */
function play({ o = {}, go = () => ({}), steps = 240, rig = null }) {
  const map = yard(), hero = new E.Mover(Object.assign({ x: X, y: Y, r: 5 }, o)), R = { hero, map, log: [], nan: 0, err: null };
  try {
    for (let i = 0; i < steps; i++) {
      hero.update(DT, map, go(i, hero, R) || {});
      const rs = hero.rigState(rig ? { gait: true } : undefined); if (rig) rig.update(DT, rs);
      if (![hero.x, hero.y, hero.z, hero.vx, hero.vy, hero.facing].every(Number.isFinite) || (rs.faceTo !== undefined && !Number.isFinite(rs.faceTo)) || (rig && !Object.values(rig.J).every(p => !p || !p.every || p.every(Number.isFinite)))) R.nan++;
      R.log.push({ i, x: hero.x, y: hero.y, facing: hero.facing, sp: Math.hypot(hero.vx, hero.vy), to: hero.facingTo || null, faced: !!hero.faced, look: rs.lookAt, word: rs.faceTo, yaw: rig ? rig.headYaw || 0 : 0, J: rig ? Object.fromEntries(Object.entries(rig.J).filter(e => e[1] && e[1].slice).map(e => [e[0], e[1].slice()])) : null });
    }
  } catch (e) { R.err = e; }
  R.end = R.log[R.log.length - 1];
  return R;
}
const fine = R => !R.err && !R.nan, why = R => R.err ? String(R.err.stack || R.err).split('\n').slice(0, 2).join(' ') : R.nan ? R.nan + ' steps with a number that is none ' : '';
const K = 20, call = thing => (i, h, R) => { if (i === K) R.got = h.faceTo(thing); };

console.log('\nTurning to face (engine/my-3d2dge.js, section 19m)\n');

console.log('1. asked for nothing, it is what it was');
{
  const A = play({});
  check('a body that never calls faceTo says neither word, and faces as it did', fine(A) && A.log.every(l => l.look === undefined && l.word === undefined && l.facing === 0 && !l.to && !l.faced), why(A));
}

console.log('\n2. the order');
const SIDE = at(1.9), TURN = play({ go: call(SIDE) });
{
  const A = TURN, w0 = A.log.find(l => l.word !== undefined), f0 = A.log.find(l => l.facing !== 0), done = A.log.find(l => l.faced), half = A.log[K + Math.round((.3 + .19) / DT)];
  check('faceTo answers the thing, and its head is on it from that step', fine(A) && A.got === SIDE && A.log[K].look === SIDE && A.log[K].to === SIDE && A.log[K - 1].look === undefined, why(A));
  check('its shoulders follow .12 of a second on, not before', !!w0 && near(w0.i - K, .12 / DT, 2) && w0.word > 0, `at step ${w0 ? w0.i - K : '?'} of it`);
  check('its feet .3 of a second on, not before: by then the shoulders are well round', !!f0 && near(f0.i - K, .3 / DT, 2) && A.log[f0.i - 1].word > .9, `at step ${f0 ? f0.i - K : '?'}, the shoulders' word at ${deg(A.log[f0.i - 1].word)} degrees`);
  check('in two steps, half the way each, with a moment between them', near(half.facing, 1.9 / 2, .02) && near(A.log[half.i - 3].facing, half.facing, 1e-9) && near(A.log[half.i + 2].facing, half.facing, 1e-9), `${deg(half.facing)} degrees of ${deg(1.9)} half way through`);
  check('faced is true once its feet have come round, .68 of a second after the call, and it faces the thing', !!done && near(done.i - K, .68 / DT, 3) && near(done.facing, 1.9, 1e-6) && A.log.slice(K, done.i).every(l => !l.faced), `at step ${done ? done.i - K : '?'}, facing ${deg(done ? done.facing : 0)}`);
  check('the word is where the thing is from its feet, as far as its shoulders have followed: it rises, then falls as the feet come round, to nothing', Math.max(...A.log.map(l => l.word || 0)) > 1.4 && A.end.word === undefined && A.log.every(l => l.word === undefined || (l.word > 0 && l.word <= 1.9 + 1e-6)), `to ${deg(Math.max(...A.log.map(l => l.word || 0)))} degrees`);
  const L = play({ go: call(at(-2.6)) });
  check('to its left the same, the other way: the word below nothing, the feet round to it', fine(L) && L.end.faced && near(L.end.facing, -2.6, 1e-6) && Math.min(...L.log.map(l => l.word || 0)) < -1.4, why(L));
  const B = play({ go: call(at(Math.PI)) });
  check('a thing right behind it is turned to as well', fine(B) && B.end.faced && near(Math.abs(wrap(B.end.facing)), Math.PI, 1e-6), why(B));
}

console.log('\n3. a thing a little to a side');
{
  const A = play({ go: call(at(.4)) }), done = A.log.find(l => l.faced);
  check('less than faceNear, .5 radians, to a side: no feet; its head and shoulders turn to it, and faced is true .3 of a second on', fine(A) && A.log.every(l => l.facing === 0) && !!done && near(done.i - K, .3 / DT, 2) && near(A.end.word, .4, .01) && A.end.look, why(A) || `faced at step ${done ? done.i - K : '?'}, the word ${f2(A.end.word)}`);
  const B = play({ o: { faceNear: .2 }, go: call(at(.4)) }), C = play({ o: { faceNear: 2.5 }, go: call(at(1.9)) });
  check('faceNear is the game\'s to set', fine(B) && fine(C) && near(B.end.facing, .4, 1e-6) && C.end.facing === 0 && C.end.faced, why(B) + why(C));
}

console.log('\n4. it goes on facing');
{
  const T = at(1.2), A = play({ go: (i, h, R) => { if (i === K) h.faceTo(T); if (i > 140 && i <= 200) { const a = 1.2 + (i - 140) / 60 * .3; T.x = X + Math.cos(a) * 40; T.y = Y + Math.sin(a) * 40; } if (i > 260 && i <= 330) { const a = 1.5 + (i - 260) / 70 * .9; T.x = X + Math.cos(a) * 40; T.y = Y + Math.sin(a) * 40; } }, steps: 460 });
  check('a thing that moves a little is followed by its head and shoulders, its feet where they were', fine(A) && near(A.log[240].facing, 1.2, 1e-6) && near(A.log[240].word, .3, .02) && A.log[240].faced, why(A) || `the word ${f2(A.log[240].word || 0)}`);
  const again = A.log.find(l => l.i > 260 && !l.faced);
  check('one that moves well to a side turns its feet again, and it is faced once more: its feet near enough, its head and shoulders the rest of the way', !!again && again.i < 300 && A.end.faced && A.end.facing > 2 && Math.abs(2.4 - A.end.facing) < .5 && near(A.end.word || 0, 2.4 - A.end.facing, .02), `stepping again from step ${again ? again.i : '?'}, its feet to ${deg(A.end.facing)} degrees of ${deg(2.4)}, the word ${deg(A.end.word || 0)}`);
}

console.log('\n5. what ends it');
{
  for (const [name, c] of [['the stick', { move: [0, -1] }], ['a jump', { jumpPressed: true }], ['a crouch', { crouch: true }], ['a sprint', { sprint: true }]]) {
    const A = play({ go: (i, h, R) => { if (i === K) h.faceTo(SIDE); return i === K + 50 ? c : {}; } }), l = A.log[K + 50];
    check(name + ' takes over at once: the turn is over on that step, where its feet were', fine(A) && A.log[K + 49].to === SIDE && !l.to && l.look === undefined && l.word === undefined && !A.end.to && !A.end.faced, why(A));
  }
  const H = play({ go: (i, h, R) => { if (i === K) h.faceTo(SIDE); if (i === K + 50) h.knock([h.x + 20, h.y], {}); } });
  check('a hit ends it', fine(H) && H.log[K + 49].to === SIDE && !H.log[K + 51].to && !H.end.to, why(H));
  const N = play({ go: (i, h, R) => { if (i === K) h.faceTo(SIDE); if (i === K + 120) R.n = h.faceTo(null); } });
  check('faceTo(null) lets it go: it answers null, the words are gone, and it stands as it had turned', fine(N) && N.n === null && N.log[K + 119].faced && !N.end.to && !N.end.faced && N.end.look === undefined && near(N.end.facing, 1.9, 1e-6), why(N));
}

console.log('\n6. on the move, and called again');
{
  const A = play({ go: (i, h, R) => { if (i === 60) h.faceTo(at(1.9, 200)); return i < 60 ? { move: [1, 0] } : {}; }, steps: 300 }), stop = A.log.find(l => l.i > 60 && l.sp <= 12), f0 = A.log.find(l => l.i > 60 && Math.abs(l.facing) > 1e-9);
  check('called on the move, it waits until it stands: its feet turn .3 of a second after it has all but stopped', fine(A) && A.log[60].sp > 60 && !!stop && !!f0 && near(f0.i - stop.i, .3 / DT, 3) && A.end.faced, why(A) || `it stood at step ${stop ? stop.i : '?'}, its feet turned from ${f0 ? f0.i : '?'}`);
  const B = play({ go: (i, h, R) => { if (i >= K) h.faceTo(SIDE); } });
  check('called again every step with the same thing, it goes on as it was: the same turn, step for step', fine(B) && B.log.every((l, i) => l.facing === TURN.log[i].facing && l.word === TURN.log[i].word && l.faced === TURN.log[i].faced), why(B));
  const P = play({ go: call([X + Math.cos(1.9) * 40, Y + Math.sin(1.9) * 40]) });
  check('a point [x, y] is turned to as a thing is, its head to a point at its own head\'s height', fine(P) && P.end.faced && near(P.end.facing, 1.9, 1e-6) && Array.isArray(P.log[K].look) && P.log[K].look.length === 3, why(P));
}

console.log('\n7. the figure');
{
  const mk = () => new E.Humanoid({ size: 1, build: 'heroic', weapon: null, seed: 3 }), A = play({ go: call(SIDE), rig: mk() }), B = play({ rig: mk() });
  const h1 = A.log[K + 12], w0 = A.log.find(l => l.word !== undefined);
  check('its head turns first: a tenth of a second on it is well round, its shoulders not yet', fine(A) && h1.yaw > .2 && h1.word === undefined && w0.i > h1.i, why(A) || `the head ${deg(h1.yaw)} degrees round at step 12`);
  const m = A.log[K + 34], b = B.log[K + 34], ang = J => Math.atan2(J.shR[0] - J.shL[0], J.shR[1] - J.shL[1]), tw = -(ang(m.J) - ang(b.J)), want = Math.min(m.word * .5, .6);
  check('then its shoulders, about its hips: half as far as the word says, .6 radians at the most', near(tw, want, .06) && want > .5, `${deg(tw)} degrees for a word of ${deg(m.word)}`);
  check('its arms go with them, each its own length; its hips and its legs are left where they were', ['hipC', 'hipL', 'hipR', 'kneeL', 'kneeR', 'footL', 'footR'].every(k => dist(m.J[k], b.J[k]) < 1e-9) && near(dist(m.J.shR, m.J.elbowR), dist(b.J.shR, b.J.elbowR), 1e-6) && near(dist(m.J.elbowL, m.J.handL), dist(b.J.elbowL, b.J.handL), 1e-6) && dist(m.J.handR, b.J.handR) > 1);
  check('E.ACTIONS.faceTo is the pose: the upper body, by a word of its own', !!E.ACTIONS.faceTo && E.ACTIONS.faceTo.mask === 'upper' && typeof E.ACTIONS.faceTo.word === 'function');
  check('round, its shoulders are square over its feet again', A.end.faced && Math.abs(ang(A.end.J) - ang(B.end.J)) < .02);
}

console.log('\n8. random play');
{
  const run = seed => { const r = rng(seed), T = at(1), things = [T, at(-2, 60), [X + 50, Y - 30]]; let c = {}, bad = '', n = 0, facedN = 0;
    const R = play({ o: { acrobatics: true, hitSides: true, stumble: true, lively: true, crouchSlide: true }, steps: 9000, rig: new E.Humanoid({ size: 1, weapon: 'sword', seed }), go: (i, h) => {
      if (i % 50 === 0) c = r() < .55 ? {} : { move: [r() * 2 - 1, r() * 2 - 1], sprint: r() < .4, crouch: r() < .2 };
      if (r() < .02) h.faceTo(r() < .15 ? null : things[Math.floor(r() * 3)]);
      if (r() < .003) h.knock([h.x + r() * 40 - 20, h.y + r() * 40 - 20], { weight: r() });
      if (r() < .01) { const a = r() * 6.283; T.x = X + Math.cos(a) * 60; T.y = Y + Math.sin(a) * 60; }
      if (h.facingTo) n++; if (h.faced) { facedN++; if (!h.facingTo) bad = bad || 'step ' + i + ': faced with nothing to face'; }
      return Object.assign({ jumpPressed: r() < .004 }, c);
    } });
    for (const l of R.log) if (!l.to && l.word !== undefined) bad = bad || 'step ' + l.i + ': the word with no thing';
    return { R, bad, n, facedN, sig: R.log.map(l => [l.x, l.y, l.facing, l.faced, l.word].join()).join('|') };
  };
  const A = [1, 2, 3, 4, 5, 6].map(run), again = run(3);
  check('six runs of 9000 steps, with input, hits and things that move: no error, no number that is none, the words only while it lasts', A.every(a => fine(a.R) && !a.bad), A.map(a => why(a.R) || a.bad).filter(Boolean).join('; ') || `${A.reduce((s, a) => s + a.n, 0)} steps turning or turned, ${A.reduce((s, a) => s + a.facedN, 0)} of them faced`);
  check('it came round in every one of them', A.every(a => a.facedN > 20), A.map(a => a.facedN).join(', '));
  check('the same seed gives the same run', again.sig === A[2].sig);
  check('nothing was warned of along the way', warns.length === 0, warns.slice(0, 2).join(' | '));
}

console.log(problems.length ? `\nmover-faceto: ${problems.length} FAILED` : '\nmover-faceto: all passed');
process.exit(problems.length ? 1 : 0);
