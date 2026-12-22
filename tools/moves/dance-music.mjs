// Dance and music (engine/my-3d2dge.js, section 29: the dances and the players, tables of section 11f to the music's beat; two hand in
// hand; water, seed and a bucketful; the things a figure holds in its hands), every case with no browser.
//   1. off until one is played: no word more in a state, nothing drawn, and a figure that has danced and played is as one that never did
//   2. the dances: each on its beats, both sides alike, in step with a song, the hips and the feet at work, a kick and a leap where they are
//   3. two hand in hand: their hands on one point, feet that stay where they stand, a twirl under a lifted hand, turn about; the end of a
//      phrase; two of different sizes, near and far; a Mover and any { x, y, z }
//   4. the music: a cue on each note, the hands at the instrument on every build, on the way and on a chair
//   5. what flies: its cues, the spout and the bucket's mouth where the drawing has them, the arm's arc
//   6. the things: each drawn in every view, in either hand, gone when it is not said; the weapon at the hip; one of a game's own
// Usage: node tools/moves/dance-music.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load({ modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail !== undefined && detail !== '' ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, S = { x: 0, y: 0, z: 0, vx: 0, vy: 0, facing: 0 }, BUILDS = ['heroic', 'chibi', 'bulky', 'skeleton'], DANCES = ['groove', 'jig', 'whirl', 'hopak'], PLAY = ['lute', 'pipe', 'drum', 'horn'], WORK = ['pour', 'scatter', 'douse'];
const THINGS = ['lute', 'pipe', 'drum', 'horn', 'can', 'bag', 'bucket', 'mug', 'torch', 'lantern', 'flag', 'umbrella', 'trophy', 'gem'];
const f2 = v => (+v).toFixed(2), sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dist = (a, b) => Math.hypot(...sub(a, b));
const mk = o => new E.Humanoid(Object.assign({ build: 'heroic', seed: 7, weapon: null }, o));
const run = (r, n, s = {}) => { for (let i = 0; i < n; i++) r.update(DT, Object.assign({}, S, typeof s === 'function' ? s(i) : s)); return r; };
const far = (a, b, K = Object.keys(a.J)) => Math.max(...K.map(k => a.J[k] && b.J[k] ? dist(a.J[k], b.J[k]) : 0));
const pen = () => { const calls = [], st = {}; return new Proxy(st, { get: (t, k) => k === 'calls' ? calls : k in t ? t[k] : typeof k === 'string' && k[0] === '_' ? undefined : (...a) => { calls.push({ k, a, c: t.fillStyle }); } }); };
const drawn = (rig, view) => { const g = pen(); rig.draw(g, 200, 200, view); return g.calls.map(c => c.k + '(' + c.a.map(v => typeof v === 'number' ? +v.toFixed(3) : v).join(',') + ')' + c.c).join(';'); };
const song = (bpm, beat = 0) => ({ pos: { beat, bpm, playing: true } }), map = () => new E.TileMap({ rows: Array(24).fill('.'.repeat(120)) });

console.log('1. off until one is played');
{
  const h = new E.Mover({ x: 160, y: 160 }); for (let i = 0; i < 30; i++) h.update(DT, map(), {});
  check('a body that does none says no word of one', !Object.keys(h.rigState()).some(k => /^(act|held|ring|carry)/.test(k)), Object.keys(h.rigState()).join(' '));
  check('the engine has them: four dances, four that play, three that throw, a round for two, fourteen things', [...DANCES, ...PLAY, ...WORK].every(n => E.GESTURES[n] && E.ACTIONS[n]) && !!E.ACTIONS.round && THINGS.every(t => typeof E.Humanoid.things[t].draw === 'function') && Object.keys(E.Humanoid.things).length === THINGS.length);
  let worst = 0, pic = true; for (const n of [...DANCES, ...PLAY, ...WORK]) { const r = run(mk(), 60), b = run(mk(), 60), A = r.play(n); run(r, 300); run(b, 300); A.cancel(); run(r, 120); run(b, 120); worst = Math.max(worst, far(r, b)); pic = pic && drawn(r, E.VIEWS.iso) === drawn(b, E.VIEWS.iso) && !r._held; }
  check('a figure that has danced and played is afterwards as one that never did', worst < 1e-9 && pic, worst.toExponential(1));
}

console.log('2. the dances');
for (const n of DANCES) {
  const e = E.ACTIONS[n], beats = e.beats.reduce((a, b) => a + b[1], 0), M = song(140, .3), r = run(mk(), 60), b = run(mk(), 60), A = new E.Action(n, { body: { x: 0, y: 0, z: 0 }, audio: M }), N = Math.round(beats * 2 * 60 / 140 * 120), log = []; let off = 0;
  for (let i = 0; i < N * 2 + 60; i++) { M.pos.beat += DT * 140 / 60; A.update(DT); r.update(DT, Object.assign({}, S, A.rigState())); if (i > 60) { const at = A.beats.slice(0, A._i).reduce((a, q) => a + q[1], 0) + A._bu * A.beats[A._i][1]; off = Math.max(off, Math.abs(((at - M.pos.beat) % beats + beats * 1.5) % beats - beats / 2)); log.push([r.J.hipC[1], Math.max(r.J.footL[2], r.J.footR[2]), Math.min(r.J.footL[2], r.J.footR[2]), r.J.handL[2], r.J.handR[2]]); } }
  const R = k => [Math.min(...log.map(l => l[k])), Math.max(...log.map(l => l[k]))], hips = R(0), foot = R(1), air = R(2), L = R(3), H = R(4);
  check(`${n}: ${beats} beat${beats > 1 ? 's' : ''} of the music, in step with it to the end of the song`, e.time === 'beat' && Number.isInteger(beats) && off < .02, `${off.toFixed(3)} off at the most`);
  check(`${n}: the feet leave the floor in turn, ${n === 'groove' || n === 'jig' ? 'the hands go up in turn, as high the one as the other' : n === 'whirl' ? 'the weight goes from side to side, a foot up as he spins' : 'a kick and a leap with both off it'}`, foot[1] > .8 && (n === 'groove' ? hips[1] > 2 && hips[0] < -2 && Math.abs(hips[0] + hips[1]) < .6 : n === 'jig' ? air[1] > 1 && Math.abs(L[1] - H[1]) < 1.5 && L[1] > 30 : n === 'whirl' ? hips[1] > 1.5 && hips[0] < -1.5 && foot[1] > 4 : air[1] > 8), `hips ${hips.map(f2)}, a foot ${f2(foot[1])} up, both ${f2(air[1])}`);
}
{ const r = run(mk(), 60), spins = []; r.play('whirl'); let sum = 0, last = r.spin; for (let i = 0; i < 500; i++) { run(r, 1); sum += Math.atan2(Math.sin(r.spin - last), Math.cos(r.spin - last)); last = r.spin; spins.push(sum); } check('the whirl goes all the way round, to its right, each time', Math.abs(spins[Math.round(4 * 60 / 116 * 120) - 1] - 2 * Math.PI) < .2 && spins[Math.round(8 * 60 / 116 * 120) - 1] > 12, f2(spins[Math.round(4 * 60 / 116 * 120) - 1])); }
{ let kicks = 0; const A = new E.Action('hopak', { body: { x: 0, y: 0, z: 0 }, on: { kick: () => kicks++ } }); for (let i = 0; i < 8 * 60 / 124 * 120 - 2; i++) A.update(DT); check('its cue is heard at each of the four kicks', kicks === 4, String(kicks)); }
{ const h = new E.Mover({ x: 160, y: 160 }), m = map(), go = (n, c) => { for (let i = 0; i < n; i++) h.update(DT, m, c); }; go(10, {}); h.play('jig'); go(200, {}); const on = !!h.does('jig') && h.vx === 0; go(2, { move: [1, 0] }); const off = !h.does('jig'); h.play('groove'); const A = h.does('groove'); go(60, {}); A.finish(); go(80, {}); check('a body dances on the spot till the stick has it go, or it is let go at the end of a round', on && off && A.finished && !h.does('groove')); }

console.log('3. two hand in hand');
{
  const pair = ({ ba = 'heroic', bb = 'heroic', gap = 24, sa = 1, sb = 1, mover = false, frame = false, o = {}, finish = 0, secs = 12 }) => {
    const a = mover ? new E.Mover({ x: 200, y: 160, h: 32 * sa }) : { x: 200, y: 160, z: 0, facing: 0, h: 32 * sa }, b = { x: 200 + gap, y: 160, z: 0, facing: Math.PI, h: 32 * sb }, ra = mk({ build: ba, size: sa, weapon: 'sword' }), rb = mk({ build: bb, size: sb, seed: 3 }), m = map(), W = { hands: 0, twirl: 9, slide: 0, leap: 0, spins: [0, 0], said: [], apart: [], n: 0, nan: 0 }, on = {};
    const still = p => ({ x: p.x, y: p.y, z: 0, vx: 0, vy: 0, facing: p.facing, frame, gait: frame }); for (let i = 0; i < 60; i++) { ra.update(DT, still(a)); rb.update(DT, still(b)); } for (const k of ['meet', 'round', 'raise', 'twirl', 'part', 'end']) on[k] = () => W.said.push(k);
    const A = E.together(a, b, 'round', Object.assign({ on }, o)); W.A = A; let prev = null; const at = r => Object.fromEntries(['handL', 'handR', 'footL', 'footR', 'head', 'shC', 'hipC'].map(k => [k, r.worldOffset(r.J[k]).map((v, i) => v + [r.x, r.y, r.z][i])]));
    for (let i = 0; i < secs * 120; i++) {
      if (finish && i === Math.round(finish * 120)) A.finish(); if (mover) a.update(DT, m, {}); else if (!A.done) A.update(DT); if (A.done) { W.end = W.end || i / 120; if (i / 120 > W.end + .5) break; }
      const sa = mover ? Object.assign(a.rigState(), { frame, gait: frame }) : A.done ? still(a) : Object.assign({ frame, gait: frame }, A.rigState()), sb = A.done ? still(b) : Object.assign({ frame, gait: frame }, A.otherState()); ra.update(DT, sa); rb.update(DT, sb); const N = [at(ra), at(rb)]; W.n++; if (![...Object.values(N[0]), ...Object.values(N[1])].flat().every(Number.isFinite)) W.nan++;
      if (!A.done && A.beat === 'round' && A._bu > .15) { W.hands = Math.max(W.hands, dist(N[0].handL, N[1].handR), dist(N[0].handR, N[1].handL)); W.apart.push(Math.hypot(a.x - b.x, a.y - b.y)); }
      if (!A.done && A.beat === 'twirl' && A._bu > .25 && A._bu < .55) { const w = sa.spin ? 0 : 1; W.twirl = Math.min(W.twirl, Math.max(N[w].handL[2], N[w].handR[2]) - N[w].head[2]); W.spins[w]++; }
      if (prev) for (const k of [0, 1]) for (const q in N[k]) { const d = dist(N[k][q], prev[k][q]); W.leap = Math.max(W.leap, d); if (!A.done && A.beat === 'round' && A._bu > .1 && /foot/.test(q) && N[k][q][2] < .3 && prev[k][q][2] < .3) W.slide = Math.max(W.slide, d); } prev = N;
    }
    return Object.assign(W, { a, b, ra, rb });
  };
  for (const [n, o] of Object.entries({ heroic: {}, chibi: { ba: 'chibi', bb: 'chibi' }, 'a bulky man and a skeleton': { ba: 'bulky', bb: 'skeleton' }, 'with the frame\'s switch': { frame: true }, 'a Mover': { mover: true } })) { const W = pair(Object.assign({ o: { loop: 2 } }, o));
    check(`${n}: hand in hand all the way round, each foot where it stands, each of them twirled once under a hand held over the head, and no leap`, W.hands < .05 && W.slide < .32 && W.twirl > 1.5 && W.spins[0] > 5 && W.spins[1] > 5 && W.leap < 2.4 && !W.nan && W.said.join(' ') === 'meet round raise twirl round raise twirl part end', `the hands ${f2(W.hands)} apart, a standing foot ${f2(W.slide)} a step, a hand ${f2(W.twirl)} over the head, the most in a step ${f2(W.leap)}`); }
  { const W = pair({ o: { loop: 2 } }), d = Math.hypot(W.a.x - W.b.x, W.a.y - W.b.y), mid = [(W.a.x + W.b.x) / 2, (W.a.y + W.b.y) / 2]; check('two phrases are three times round: each ends on his own side of the middle they danced about, a step further off', Math.abs(mid[0] - 212) < .01 && Math.abs(mid[1] - 160) < .01 && W.a.x < W.b.x && d > 24 && d < 28 && Math.abs(W.a.facing === undefined ? 0 : W.b.facing % (2 * Math.PI)) > 3, `${f2(d)} apart`); }
  { const W = pair({ finish: 1.2 }), V = pair({ finish: 5, mover: true }); check('let go, they dance the phrase out and bow: in the first, in the second', W.said.join(' ') === 'meet round raise twirl part end' && V.said.join(' ') === 'meet round raise twirl round raise twirl part end' && W.A.finished, `${f2(W.end)} s, ${f2(V.end)} s`); }
  { const W = pair({ sb: .6, o: { loop: 2 } }), V = pair({ gap: 90, o: { loop: 1 } }), U = pair({ gap: 3, o: { loop: 1 } }), T = pair({ o: { gap: 20, loop: 1, at: [300, 200] } }); check('a small one is the one that twirls, both times, their hands still joined', W.spins[0] === 0 && W.spins[1] > 10 && W.hands < .05 && W.slide < .32, `${f2(W.hands)} apart`);
    check('from far off and from close up they come to the same ring', [V, U].every(q => q.leap < 3 && q.hands < .05 && Math.abs(Math.max(...q.apart) - 14.6) < .1), `${f2(Math.max(...V.apart))}, ${f2(Math.max(...U.apart))}`); check('at and gap: about the point they are told, as far apart as they are told', Math.abs((T.a.x + T.b.x) / 2 - 300) < .01 && Math.abs(Math.max(...T.apart) - 20) < .1 && T.slide < .4, f2(Math.max(...T.apart))); }
  { const a = { x: 0, y: 0, z: 0, facing: 0 }, b = { x: 20, y: 0, z: 0, facing: 0 }, M = song(126, 3.4), A = E.together(a, b, 'round', { audio: M }); let off = 0; for (let i = 0; i < 900; i++) { M.pos.beat += DT * 126 / 60; A.update(DT); if (i > 400 && A.beat === 'round') { const v = A._bu * 6 - M.pos.beat; off = Math.max(off, Math.abs(v - Math.round(v))); } } check('in step with the song', off < .02, off.toFixed(3)); }
  { const a = { x: 0, y: 0, z: 0, facing: 0 }, b = { x: 20, y: 0, z: 0, facing: 0 }, A = E.together(a, b); for (let i = 0; i < 200; i++) A.update(DT); const s = A.rigState(), o = A.otherState(), flat = Object.values(o).every(v => typeof v !== 'object'); A.cancel(); const was = [a.x, b.x]; A.update(DT); check('the other\'s figure is told in plain words, as his own is; cancelled they stand where they are', s.act === 'round' && o.act === 'round' && o.actSide === -1 && o.ring > 7 && flat && A.done && a.x === was[0] && b.x === was[1], Object.keys(o).join(' ')); }
  let said = ''; try { new E.Action('round', { body: { x: 0, y: 0 } }); } catch (e) { said = e.message; } check('alone it says what it needs', said.includes('{ other }'), said);
  { E.ACTIONS.push2 = { beats: [['a', .1]], at: A => ({ x: A.start.x, y: A.start.y, z: 0, state: {}, other: { x: 9, y: 0, z: 0, state: { stance: 'ready' } } }), pose() {} }; const A = new E.Action('push2', { body: { x: 0, y: 0, z: 0 }, other: { x: 9, y: 0, z: 0 } }); A.update(DT); check('one of a game\'s own that moves two and does not say both: the other\'s words are what they were', !('act' in A.otherState()) && A.otherState().stance === 'ready'); delete E.ACTIONS.push2; }
}

console.log('4. the music');
for (const n of PLAY) {
  const e = E.ACTIONS[n], M = song(120, 0); let notes = 0, beat = 0; const A = new E.Action(n, { body: { x: 0, y: 0, z: 0 }, audio: M, loop: true, on: { note: () => notes++, ...(e.cues.beat ? { beat: () => beat++ } : {}) } }); for (let i = 0; i < 120 * 6; i++) { M.pos.beat += DT * 2; A.update(DT); }
  const want = { lute: [20, 26], drum: [20, 26], pipe: [9, 13], horn: [4, 6] }[n]; check(`${n}: a cue on each note${e.cues.beat ? ' and one on each beat' : ''}`, notes >= want[0] && notes <= want[1] && (!e.cues.beat || (beat >= 9 && beat <= 13)), `${notes} notes${e.cues.beat ? ', ' + beat + ' beats' : ''} in twelve beats`);
  let bad = []; for (const build of BUILDS) { const r = run(mk({ build }), 60); r.play(n); let least = 9e9, most = 0; run(r, 70); for (let i = 0; i < (n === 'horn' ? 100 : 200); i++) { run(r, 1); const J = r.J, d = n === 'lute' ? J.handL[1] < J.shL[1] && J.handL[0] > J.hipC[0] + 3 && dist(J.handR, J.hipC) < 9 : n === 'drum' ? J.handL[0] > J.hipC[0] + 3 && J.handR[0] > J.hipC[0] + 3 : dist(J[n === 'pipe' ? 'handL' : 'handR'], J.head) < r.o.headR * 2.6; if (!d) bad.push(build + ' ' + i); least = Math.min(least, J.handR[2]); most = Math.max(most, J.handR[2]); } if (n !== 'horn' && n !== 'pipe' && most - least < 1.2) bad.push(build + ' still ' + f2(most - least)); if (!r._held || r._held[0].id !== n) bad.push(build + ' no ' + n); }
  check(`${n}: the hands are at it on every build, and the ${n} in them`, !bad.length, bad.slice(0, 3).join(', '));
}
{ const h = new E.Mover({ x: 160, y: 160 }), m = map(), r = run(mk(), 30), b = run(mk(), 30), go = (n, c) => { for (let i = 0; i < n; i++) { h.update(DT, m, c); r.update(DT, h.rigState()); } }; go(10, {}); h.play('lute'); go(200, { move: [1, 0] }); const v = h.vx, on = !!h.does('lute'); go(60, { crouch: true }); const off = !h.does('lute'); h.crouch = false; go(30, {}); h.sit({ at: [h.x, h.y, 7], facing: 0 }); go(80, {}); const A = h.play('drum'); go(60, {}); check('he plays as he walks, at half his pace, and on a chair; a crouch puts it away', on && Math.abs(v - h.run / 2) < 1 && off && !!A && !!h.seated && !!h.does('drum') && r.J.hipC[2] < 13 && r._held[0].id === 'drum', `${f2(v)} a second, seated ${!!h.seated}`); void b; }

console.log('5. what flies');
{
  const heard = (n, cue, o = {}) => { const r = run(mk(), 60), at = []; const A = r.play(n, Object.assign({ on: { [cue]: A => at.push([A.t, A.beat, r.hand('R'), r.heldAt(n === 'pour' ? 'spout' : 'mouth'), r.J.handR.slice()]) } }, o)); return { r, A, at }; };
  { const { r, at } = heard('pour', 'flows'); let lo = 9, hi = -9, z = 0; for (let i = 0; i < 500; i++) { run(r, 1); const p = r.heldAt('spout'); if (r.action && r.action.beat !== 'tip' && i > 60) { lo = Math.min(lo, p[1]); hi = Math.max(hi, p[1]); z = Math.max(z, p[2]); } } check('the can: a cue as each sweep out begins, the spout low before him and swept from side to side', at.length === 3 && at.every(a => a[1] === 'out') && hi - lo > 6 && z < 13 && z > 1, `${at.length} sweeps, ${f2(hi - lo)} wide, the spout ${f2(z)} up at the most`); }
  { const { r, at } = heard('scatter', 'flies'), ang = []; for (let i = 0; i < 130; i++) { const was = r.action && r.action.beat; run(r, 1); if (was === 'cast') { const d = sub(r.hand('R'), r.worldOffset(r.J.shR)); ang.push(Math.atan2(d[1], d[0])); } } check('the seed: one cue, the arm out ahead then, and from there it goes round to his right through the beat, flat', at.length === 1 && at[0][1] === 'cast' && Math.abs(ang[0]) < .45 && ang[ang.length - 1] - ang[0] > 1 && at[0][4][2] > r.o.hipZ - 1, `from ${f2(ang[0])} to ${f2(ang[ang.length - 1])}`); }
  { const { r, at } = heard('douse', 'flies'); run(r, 140); const p = at[0]; check('the bucket: one cue, its mouth out ahead of him at the height of his chest', at.length === 1 && p[1] === 'throw' && p[3][0] > 7 && p[3][2] > 11, p && p[3].map(f2).join()); }
  { const r = run(mk(), 60); check('a point of what he does not hold is none', r.heldAt('spout') === null); run(r, 10, { heldR: 'torch' }); const p = r.heldAt('flame'), h = r.hand('R'); check('the flame of a torch is over the hand that has it, in the world', p && p[2] - h[2] > 5 && Math.hypot(p[0] - h[0], p[1] - h[1]) < 2 && r.heldAt('spout') === null, p && p.map(f2).join()); }
}

console.log('6. the things');
{
  let none = [], same = []; for (const t of THINGS) for (const v of Object.keys(E.VIEWS)) for (const side of ['heldR', 'heldL']) { const r = run(mk(), 60, { [side]: t }), b = run(mk(), 60); if (drawn(r, E.VIEWS[v]) === drawn(b, E.VIEWS[v])) none.push(`${t} ${v} ${side}`); run(r, 60); run(b, 60); if (drawn(r, E.VIEWS[v]) !== drawn(b, E.VIEWS[v]) || r._held) same.push(`${t} ${v} ${side}`); }
  check('each is drawn in every view, in either hand, and gone when the state says it no more', !none.length && !same.length, [...none, ...same].slice(0, 4).join(', '));
  { const o = { weapon: 'sword' }, r = run(mk(o), 60, { heldR: 'torch' }), l = run(mk(o), 60, { heldL: 'torch' }), p = run(mk(o), 60); p.play('lute'); run(p, 60); check('the weapon goes to the hip for what is in the right hand or in both, and stays for the left', r._sheW > .9 && p._sheW > .9 && !(l._sheW > 0), [r, p, l].map(q => f2(q._sheW || 0)).join()); }
  { let got = null; E.Humanoid.thing('fan', { draw(w) { got = w; const v = [0, 0, 1]; w.rod(w.hand, [w.hand[0], w.hand[1], w.hand[2] + 3], .6, '#6a4128'); w.plate(w.ring(w.hand, [0, 3, 0], [0, 0, 3], 10), '#d8b060', .2, '#8a5a34'); void v; }, points: { rim: w => [w.hand[0], w.hand[1], w.hand[2] + 3] } }); const r = run(mk(), 40, { heldL: 'fan' }), b = run(mk(), 40), d = drawn(r, E.VIEWS.iso) !== drawn(b, E.VIEWS.iso), p = r.heldAt('rim'); check('one of a game\'s own: its draw is told the hand that has it, and its points are places in the world', d && got.side === -1 && got.hand === r.J.handL && got.m === null && p[2] > r.hand('L')[2] + 2.9, p.map(f2).join()); delete E.Humanoid.things.fan; }
  { const n = warns.length; run(mk(), 5, { heldR: 'sceptre' }); check('one that is none is said once, by name', warns.length === n + 1 && warns[n].includes('"sceptre"'), warns[n]); warns.length = n; }
  { const r = run(mk({ colors: { flag: '#112233', umbrella: '#223311', gem: '#331122' } }), 5); check('its colors for the flag, the umbrella and the gem are colors it knows', !!r && warns.length === 0, warns[0]); }
  let nan = 0; for (const t of THINGS) for (const build of BUILDS) { const r = mk({ build }); for (let i = 0; i < 90; i++) { run(r, 1, { heldR: t, carryHigh: i / 90, vx: i, gait: true }); if (i % 30 === 0 && drawn(r, E.VIEWS.iso).includes('NaN')) nan++; } } check('no number that is none in any of the drawings, held anywhere', nan === 0, String(nan));
}
check('the engine said nothing in its console through all of it', warns.length === 0, warns.slice(0, 3).join(' | '));

console.log(problems.length ? `\nFAILED: ${problems.length} check(s)\n  ` + problems.join('\n  ') : '\nok: dance and music');
process.exit(problems.length ? 1 : 0);
