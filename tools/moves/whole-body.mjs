// The whole body speaks (engine/my-3d2dge.js, section 11f's THE WHOLE BODY and FEELINGS AND SIGNS, with section 11c's keep,
// cues, begin, finish and the music's beat, and 19j's arm held high for a figure): every case on a rig or a body with no
// browser.
//   1. off until one is played: a figure that has made any of them is afterwards as one that never did
//   2. what a pose says: a foot nobody names stays where it stands and the hips come down for it, a hop, a turn, a knee down,
//      a seat on the ground, a word for a hand, on every build and size, the limbs at their own lengths
//   3. the engine's own, where each goes: off the floor for joy, the hands together overhead, both knees down, and so on
//   4. no leap: the most any joint goes in a step, out of a stand, out of a run, cut short, let go; no number that is none
//   5. over a walk, a crouch, a seat and sitDown the legs are not its own, and they come and go softly
//   6. keep, loop, cues, begin, finish: the beats an action tells and the figure's events tell, the same ones
//   7. to the music: in step with it from anywhere, all on the same foot, at its own pace with none
//   8. the weapon: at the hip for those whose hands are empty, waved by the others
//   9. on a Mover: what it stands still for, the slide on the knees, another screen's figure from the state alone
//  10. an arm held high (carryHigh, carryTrophy), and the slips in a table, said in plain words
// Usage: node tools/moves/whole-body.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load({ modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail !== undefined && detail !== '' ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, S = { x: 0, y: 0, z: 0, vx: 0, vy: 0, facing: 0 }, BUILDS = ['heroic', 'chibi', 'bulky', 'skeleton'];
const FEEL = ['joy', 'pump', 'laugh', 'grief', 'despair', 'anger', 'help', 'applaud', 'kneeSlide', 'salute', 'toast', 'aloft'], ON = ['sitDown', 'pray', 'wait', 'attend', 'warm', 'talk'], ALL = [...FEEL, ...ON];
const f2 = v => (+v).toFixed(2), sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], len = v => Math.hypot(v[0], v[1], v[2]), dist = (a, b) => len(sub(a, b));
const mk = o => new E.Humanoid(Object.assign({ build: 'heroic', seed: 7, weapon: null }, o));
const run = (r, n, s = {}) => { for (let i = 0; i < n; i++) r.update(DT, Object.assign({}, S, typeof s === 'function' ? s(i) : s)); return r; };
const far = (a, b, K = Object.keys(a.J)) => Math.max(...K.map(k => a.J[k] && b.J[k] ? dist(a.J[k], b.J[k]) : 0));
const LEGS = ['hipC', 'hipL', 'hipR', 'kneeL', 'kneeR', 'footL', 'footR'], LIMBS = [['shL', 'elbowL', 'armUpper'], ['elbowL', 'handL', 'armLower'], ['shR', 'elbowR', 'armUpper'], ['elbowR', 'handR', 'armLower'], ['hipL', 'kneeL', 'legUpper'], ['kneeL', 'footL', 'legLower'], ['hipR', 'kneeR', 'legUpper'], ['kneeR', 'footR', 'legLower']];
// all four limbs at their own lengths
const whole = r => Math.max(...LIMBS.map(([a, b, l]) => Math.abs(dist(r.J[a], r.J[b]) - r.o[l])));
// a figure that stood half a second, played one and is n steps into it (and one beside it that played nothing)
const at = (name, n, o = {}, s = {}, po = {}) => { const r = run(mk(o), 60, s), b = run(mk(o), 60 + n, s), A = r.play(name, Object.assign({ begin: 0 }, po)); run(r, n, s); return { r, b, A }; };
const secs = n => E.ACTIONS[n].beats.reduce((a, b) => a + b[1], 0), when = (n, beat, u = 1) => { let t = 0; for (const [b, d] of E.ACTIONS[n].beats) { if (b === beat) return Math.round((t + d * u) * 120); t += d; } };
const pen = () => { const calls = [], st = {}; return new Proxy(st, { get: (t, k) => k === 'calls' ? calls : k in t ? t[k] : (...a) => { calls.push({ k, a, c: t.fillStyle }); } }); };
const drawn = (rig, view) => { const g = pen(); rig.draw(g, 200, 200, view); return g.calls.map(c => c.k + '(' + c.a.map(v => typeof v === 'number' ? +v.toFixed(3) : v).join(',') + ')' + c.c).join(';'); };
const says = fn => { try { fn(); return ''; } catch (e) { return String(e.message); } };
const map = () => new E.TileMap({ rows: Array(20).fill('.'.repeat(160)) }), go = (h, n, c = {}, m = map()) => { for (let i = 0; i < n; i++) h.update(DT, m, typeof c === 'function' ? c(i) : c); return h; };

console.log('1. off until one is played');
{
  check('the engine has them, tables and actions of the whole body', ALL.every(n => E.GESTURES[n] && E.ACTIONS[n] && typeof E.ACTIONS[n].pose === 'function'), ALL.join(' '));
  let worst = 0, pic = true, who = ''; for (const n of ALL) { const { r, b, A } = at(n, 0); run(r, 420); run(b, 420); if (!A.done) A.cancel(); run(r, 120); run(b, 120); const d = far(r, b); if (d > worst) { worst = d; who = n; } pic = pic && drawn(r, E.VIEWS.iso) === drawn(b, E.VIEWS.iso) && !r.rising; }
  check('a figure that has made one is afterwards as one that never did, its joints and its drawing', worst < 1e-9 && pic, `${worst.toExponential(1)} ${who}`);
  let same = true; for (const v of Object.keys(E.VIEWS)) for (const n of ALL) { const { r, b } = at(n, when(n, E.ACTIONS[n].beats[1][0], .8)); if (drawn(r, E.VIEWS[v]) === drawn(b, E.VIEWS[v])) { same = false; who = v + ' ' + n; } }
  check(`in each of the ${Object.keys(E.VIEWS).length} views each draws another figure than the body's own while it shows`, same, same ? '' : who);
}

console.log('2. what a pose says');
E.gesture('w_low', { beats: [['a', .2], ['b', 1]], poses: { a: { hips: [0, .1, -.3], bend: [.3, 0, 0] }, b: 'a' } });
E.gesture('w_hop', { beats: [['a', .2], ['b', .2], ['c', .2]], poses: { a: { hop: .5 }, b: {}, c: {} } });
E.gesture('w_turn', { beats: [['a', .5], ['b', .5]], loop: true, poses: { a: { turn: 1.5 }, b: { turn: 2 * Math.PI } } });
E.gesture('w_step', { beats: [['a', .3], ['b', .5]], poses: { a: { footL: [.3, .1, 0], footR: [-.2, .1, 0] }, b: 'a' } });
for (const k of ['L', 'R', 'both']) E.gesture('w_kneel' + k, { beats: [['a', .3], ['b', 1]], poses: { a: { kneel: k }, b: 'a' } });
E.gesture('w_sit', { beats: [['a', .3], ['b', 1]], poses: { a: { sit: true }, b: 'a' } });
for (const size of [1, 1.6]) for (const build of BUILDS) {
  const o = { build, size }, tag = `${build} x${size}`, G = r => r.o.legUpper + r.o.legLower;
  { const { r, b } = at('w_low', 80, o), d = b.J.hipC[2] - r.J.hipC[2]; check(`${tag}: hips down three tenths of a leg, a little to the right, both feet where they stood, the trunk forward`, Math.abs(d - .3 * G(r)) < .02 * G(r) && Math.abs(r.J.hipC[1] - b.J.hipC[1] - .1 * G(r)) < .02 * G(r) && far(r, b, ['footL', 'footR']) < 1e-6 && r.J.shC[0] - r.J.hipC[0] > b.J.shC[0] - b.J.hipC[0] + 1.5 && whole(r) < .02, `${f2(d)} of ${f2(G(r))}, the feet ${f2(far(r, b, ['footL', 'footR']))}, the limbs ${f2(whole(r))}`); }
  { const { r, b } = at('w_hop', 24, o), up = r.J.footL[2] - b.J.footL[2]; const { r: q } = at('w_hop', 12, o), { r: e } = at('w_hop', 36, o); check(`${tag}: a hop: both feet off the floor by half a leg at its top, most of the way there half way through, slower down at first, and on the floor again`, Math.abs(up - .5 * G(r)) < .06 * G(r) && q.J.footL[2] - b.J.footL[2] > .6 * up && e.J.footL[2] - b.J.footL[2] > .6 * up && far(at('w_hop', 50, o).r, b, ['footL', 'footR']) < .05, `${f2(up)} of ${f2(G(r))}`); }
  for (const k of ['L', 'R', 'both']) { const { r } = at('w_kneel' + k, 90, o), kn = [r.J.kneeL[2], r.J.kneeR[2]], down = kn.map(z => z < 1.6), ft = [r.J.footL, r.J.footR]; check(`${tag}: kneel ${k}: ${k === 'both' ? 'both knees' : 'that knee'} on the ground${k === 'both' ? ', the hips a thigh over them' : ', the other foot flat ahead'}`, down[0] === (k !== 'R') && down[1] === (k !== 'L') && (k === 'both' || ft[k === 'L' ? 1 : 0][0] > 2) && Math.abs(r.J.hipC[2] - r.o.legUpper) < 1.4 && whole(r) < .05 && ft.every(p => p[2] > -.01), `the knees ${kn.map(f2)}, the hips ${f2(r.J.hipC[2])} of a thigh of ${r.o.legUpper}`); }
  { const { r } = at('w_sit', 90, o); check(`${tag}: sat on the ground: the hips on it, the feet drawn in, the knees out to either side, nothing under the floor`, r.J.hipC[2] < 2.2 && Math.max(r.J.footL[2], r.J.footR[2]) < 1 && r.J.kneeR[1] > 3 && r.J.kneeL[1] < -3 && Math.min(...['footL', 'footR', 'kneeL', 'kneeR', 'handL', 'handR'].map(k => r.J[k][2])) > 0 && whole(r) < .05, `the hips ${f2(r.J.hipC[2])}, the knees ${f2(r.J.kneeL[1])} and ${f2(r.J.kneeR[1])}`); }
}
{ const { r, b } = at('w_turn', 60), a = r.spin - b.spin, { r: q } = at('w_turn', 118); let m = 0, last = null; const t = run(mk(), 60); t.play('w_turn'); for (let i = 0; i < 400; i++) { run(t, 1); if (last !== null) m = Math.max(m, Math.abs(Math.atan2(Math.sin(t.spin - last), Math.cos(t.spin - last)))); last = t.spin; }
  check('a turn: 1.5 to its right, all the way round, and on into the next round with no jump back', Math.abs(a - 1.5) < .02 && Math.abs(q.spin - 2 * Math.PI) < .02 && m < .2, `${f2(a)}, ${f2(q.spin)}; the most in a step ${f2(m)}`); }
{ const r = run(mk(), 60), z = { footL: 0, footR: 0 }, off = []; r.play('w_step'); for (let i = 0; i < 36; i++) { run(r, 1); for (const k in z) z[k] = Math.max(z[k], r.J[k][2]); off.push((r.J.footL[2] > .3 ? 1 : 0) + (r.J.footR[2] > .3 ? 1 : 0)); }
  check('a foot put down elsewhere is lifted on its way, one after the other', z.footL > 1 && z.footR > 1 && Math.max(...off) === 1 && Math.abs(r.J.footL[0] - r.J.footR[0]) > .4 * (r.o.legUpper + r.o.legLower), `${f2(z.footL)} and ${f2(z.footR)} up, ${Math.max(...off)} at a time`); }
{ const WORDS = { hip: r => [r.J.hipR, 3.2], knee: r => [r.J.kneeR, 2.6], belly: r => [r.J.hipC, 6], heart: r => [r.J.shC, 5], back: r => [r.J.hipC, 6], elbow: r => [r.J.elbowL, 3.6], floor: r => [[r.J.hipC[0], r.J.shR[1], 0], 5], head: r => [r.J.head, 4.2], face: r => [r.J.head, 4.4], brow: r => [r.J.head, 3.8], ear: r => [r.J.head, 4.6], mouth: r => [r.J.head, 4.6], palms: r => [r.J.handL, 1.6], over: r => [r.J.handL, 1.6] }; let bad = [], n = 0;
  for (const w in WORDS) { E.gesture('w_hand', { beats: [['a', .2], ['b', 1]], poses: { a: Object.assign({ hands: w }, w === 'floor' ? { sit: true } : w === 'knee' ? { hips: [0, 0, -.2], bend: [.6, 0, 0] } : null), b: 'a' } }); for (const build of BUILDS) { const { r } = at('w_hand', 90, { build }), [p, d] = WORDS[w](r); n++; if (dist(r.J.handR, p) > d || whole(r) > .05) bad.push(`${w} ${build} ${f2(dist(r.J.handR, p))}`); } }
  check('a word for a hand puts it there on every build: hip, knee, belly, heart, back, elbow, floor, head, face, brow, ear, mouth, and the two together before the chest (palms) and over the head (over)', !bad.length && n === 56, bad.join(', ')); }
{ E.gesture('w_side', { beats: [['a', .2], ['b', 1]], poses: { a: { hand: [.2, .9, .2], hips: [0, .2, -.1], bend: [0, .2, .3], footL: [.2, .1, 0], head: [.6, 0] }, b: 'a' } }); const { r, b } = at('w_side', 80), { r: l } = at('w_side', 80, {}, {}, { side: -1 }), by = (q, k, m) => { const d = sub(q.J[k], b.J[k]); return [d[0], d[1] * m, d[2]]; };
  const m = Math.max(...[['footL', 'footR'], ['footR', 'footL'], ['hipC', 'hipC']].map(([x, y]) => dist(by(r, x, 1), by(l, y, -1)))), h = dist(sub(r.J.handR, r.J.shC), sub(l.J.handL, l.J.shC).map((v, i) => i === 1 ? -v : v));
  check('with the left hand (side -1) it is the same in a mirror, the feet, the hips and the head too', m < .01 && h < .6 && Math.abs(r.headYaw + l.headYaw) < .02 && len(by(r, 'footL', 1)) > 2, `${f2(m)} off, the hand ${f2(h)}`); }

console.log('3. the engine\'s own');
for (const build of BUILDS) {
  const o = { build }, up = r => Math.min(r.J.handL[2], r.J.handR[2]) - r.J.head[2];
  { const a = at('joy', when('joy', 'squat'), o), b = at('joy', when('joy', 'leap'), o); check(`${build}: joy: down first, then off the floor with both hands over the head`, a.b.J.hipC[2] - a.r.J.hipC[2] > 1.8 && b.r.J.footL[2] > 5 && b.r.J.footR[2] > 5 && up(b.r) > 3, `down ${f2(a.b.J.hipC[2] - a.r.J.hipC[2])}, the feet ${f2(b.r.J.footL[2])} up, the hands ${f2(up(b.r))} over the head`); }
  { const p = at('pump', when('pump', 'punch'), o).r, h = at('help', when('help', 'out'), o).r, x = at('help', when('help', 'cross'), o).r, c = at('applaud', when('applaud', 'clap'), o).r; check(`${build}: pump one fist, help both arms wide overhead and crossed, applaud the hands together up there`, p.J.handR[2] - p.J.head[2] > 2 && up(h) > 1.4 && h.J.handR[1] - h.J.handL[1] > 14 && up(x) > 2 && x.J.handR[1] - x.J.handL[1] < 3 && dist(c.J.handL, c.J.handR) < 1.6 && up(c) > 2, `apart ${f2(h.J.handR[1] - h.J.handL[1])}, crossed ${f2(x.J.handR[1] - x.J.handL[1])}, clapped ${f2(dist(c.J.handL, c.J.handR))}`); }
  { const g = at('grief', 100, o).r, d = at('despair', 180, o).r, p = at('pray', 130, o).r, k = at('kneeSlide', 60, o).r, R = g.o.headR, knees = r => Math.max(r.J.kneeL[2], r.J.kneeR[2]); check(`${build}: grief has both hands at the face, despair at the head and pray together, both of them on both knees as the slide is`, Math.max(dist(g.J.handL, g.J.head), dist(g.J.handR, g.J.head)) < R * 1.6 && Math.max(dist(d.J.handL, d.J.head), dist(d.J.handR, d.J.head)) < R * 1.4 && dist(p.J.handL, p.J.handR) < 1.8 && [d, p, k].every(r => knees(r) < 1.7) && k.J.shC[0] < k.J.hipC[0] - 1 && up(k) > -1); }
  { const s = at('salute', 60, o).r, t = at('toast', 60, o).r, a = at('aloft', 80, o).r, L = r => r.o.armUpper + r.o.armLower; check(`${build}: the salute's hand at the brow, the toast's raised, the find held up in the left hand and looked at`, dist(s.J.handR, s.J.head) < s.o.headR * 1.45 && s.J.handR[2] > s.J.head[2] && t.J.handR[2] > t.J.shR[2] + .7 * L(t) && a.J.handL[2] > a.J.head[2] + 2 && a.headPitch > .4 && a.J.handR[2] < a.J.shR[2]); }
  { const q = at('sitDown', 150, o).r, w = at('wait', 80, o).r, l = at('attend', 80, o).r, f = at('warm', 80, o).r; check(`${build}: sat on the ground; the arms folded; the hands behind the back; the hands out low before him`, q.J.hipC[2] < 2.2 && w.J.handR[1] < .5 && w.J.handL[1] > -.5 && w.J.handR[0] > w.J.shC[0] && l.J.handR[0] < l.J.hipC[0] && l.J.handL[0] < l.J.hipC[0] && f.J.handR[0] > f.J.hipC[0] + 6 && f.J.handL[0] > f.J.hipC[0] + 6 && f.J.handR[2] < f.J.shR[2]); }
}
{ const { r } = at('talk', 0), seen = { wide: 0, sweep: 0, left: 0 }; for (let i = 0; i < 1150; i++) { run(r, 1); const a = r.J.handR[1] - r.J.shR[1], b = r.J.shL[1] - r.J.handL[1]; if (a > 6 && b > 6) seen.wide++; else if (a > 6) seen.sweep++; else if (b > 6) seen.left++; } check('talking: a sweep of the right arm, both wide, and the next time round a sweep of the left', seen.wide > 40 && seen.sweep > 20 && seen.left > 20, JSON.stringify(seen)); }
{ const begins = new Set(); for (let i = 0; i < 40; i++) begins.add(new E.Action('talk', { body: { x: i * 13, y: i * 7, z: 0 } }).beat); check('and where he stands says with which of the four he begins', [...begins].sort().join() === 'big,insist,tell,weigh', [...begins].join()); }

console.log('4. no leap');
{
  let worst = [0], none = 0; const step = (r, prev) => { const now = {}; for (const k in r.J) if (r.J[k] && r.J[k].length === 3 && k !== 'bladeDir') { const p = r.J[k], c = Math.cos(r.spin), s = Math.sin(r.spin); now[k] = [p[0] * c - p[1] * s, p[0] * s + p[1] * c, p[2]]; if (!p.every(Number.isFinite)) none++; } let m = 0; if (prev) for (const k in now) m = Math.max(m, dist(now[k], prev[k])); return [now, m]; };
  const one = (n, s, end, o = {}) => { const r = run(mk(o), 60, s), A = r.play(n, { begin: 0 }); let p = null, m = 0; const N = Math.round((A.duration + .5) * 120); for (let i = 0; i < N; i++) { if (end && i === end[1]) A[end[0]](); run(r, 1, s); [p, m] = step(r, p); if (m > worst[0]) worst = [m, n, i, end ? end.join(' ') : '', JSON.stringify(s)]; } };
  for (const n of ALL) for (const s of [{}, { gait: true, frame: true }, { vx: 70, gait: true, frame: true }]) { one(n, s); for (const k of [6, 25, 47, 90]) { one(n, s, ['cancel', k]); one(n, s, ['finish', k]); } } for (const n of ALL) for (const build of BUILDS) one(n, {}, null, { build });
  check('the most any joint of any of them goes in a hundred and twentieth of a second, begun, cut short and let go anywhere, standing and running, with the frame\'s switch and without', worst[0] < 4.2 && none === 0, `${f2(worst[0])} (${worst.slice(1).join(' ')})`);
}

console.log('5. whose legs');
{
  const walkers = { 'a run': { vx: 70 }, 'a natural run': { vx: 70, gait: true, frame: true }, 'a crouch': { crouch: true }, 'a chair': { seat: 7 } };
  for (const w in walkers) { let m = 0, arms = 9e9; for (const n of ['joy', 'pump', 'laugh', 'grief', 'wait', 'toast', 'help']) { const s = walkers[w], r = run(mk(), 90, s), b = run(mk(), 90, s); r.play(n); let a = 0; for (let i = 0; i < 90; i++) { run(r, 1, s); run(b, 1, s); m = Math.max(m, far(r, b, LEGS)); a = Math.max(a, far(r, b, ['handR'])); } arms = Math.min(arms, a); } check(`over ${w} the hips and the legs are its own, and the arms are not`, m < 1e-6 && arms > 3, `${f2(m)}, the hand ${f2(arms)} away`); }
  { const r = run(mk(), 90, { vx: 70 }), b = run(mk(), 90, { vx: 70 }); r.play('kneeSlide'); run(r, 60, { vx: 70 }); check('a slide on the knees has them at any speed (legs: true)', r.J.kneeL[2] < 1.7 && r.J.kneeR[2] < 1.7); }
  { const r = run(mk(), 60); r.play('warm'); run(r, 60); const low = r.J.hipC[2]; let m = 0, last = r.J.hipC[2]; for (let i = 0; i < 40; i++) { r.update(DT, Object.assign({}, S, { crouch: false, vx: 30 })); m = Math.max(m, Math.abs(r.J.hipC[2] - last)); last = r.J.hipC[2]; } check('they come and go softly as he walks off and stops', m < .4, `the hips from ${f2(low)}, the most in a step ${f2(m)}`); }
  { const r = run(mk(), 60), A = r.play('sitDown'); run(r, 100); const D = r.play('drink'); run(r, 60); const drank = !!D && !D.done && !A.done && r.J.hipC[2] < 2.2 && r.J.handL[2] > r.J.shC[2] - 4; run(r, 200); const T = r.play('talk'); run(r, 60); const talked = !!T && !T.done && !A.done && r.J.hipC[2] < 2.2; T.cancel(); run(r, 60); check('sat on the ground he drinks and talks, and sits on when that is over', drank && talked && !A.done && r.J.hipC[2] < 2.2, `the hips ${f2(r.J.hipC[2])}`); }
}

console.log('6. round and round, and out of it');
{
  const heard = (n, o = {}, stop) => { const b = { x: 0, y: 0, z: 0 }, said = [], on = {}; for (const [k] of E.ACTIONS[n].beats) on[k] = () => said.push(k); on.end = A => said.push(A.finished ? 'end' : 'cut'); const A = new E.Action(n, Object.assign({ body: b, begin: 0, on }, o)), r = mk(), ev = []; let t = 0; while (!A.done && t < 30) { t += DT; if (stop && t >= stop) A.finish(); A.update(DT); r.update(DT, Object.assign({}, S, A.done ? {} : A.rigState())); for (const e of r.events) if (e.type === 'beat') ev.push(e.beat); } return { said: said.join(' '), ev: ev.join(' '), t }; };
  { const a = heard('sitDown', {}, 1), b = heard('sitDown', {}, .1), c = heard('sitDown', {}, 3.1); check('let go, one that keeps to a part of its way plays its beat out and gets up: from the first round, before it has sat, after several', a.said === 'cross sink sat lean rise end' && b.said === 'cross sink lean rise end' && c.said === 'cross sink sat sat sat lean rise end' && a.t < 2.5, `${a.said} (${f2(a.t)} s) | ${b.said} | ${c.said}`);
    check('and the figure\'s own events tell the same beats', [a, b, c].every(q => q.ev === q.said), [a, b, c].map(q => q.ev).join(' | ')); }
  { const a = heard('wait', {}, .7), b = heard('laugh', { loop: true }, .7), c = heard('laugh'); check('out of the first of two beats it goes straight to its way out; one that goes round once ends by itself', a.said === 'fold stand drop end' && b.said === 'back ha up end' && c.said === 'back ha fold hee up end' && c.ev === c.said, `${a.said} | ${b.said} | ${c.said}`); }
  { const a = heard('help'), b = heard('help', { loop: 2 }), c = heard('applaud'); check('so many times round: help its pair four times, or as the play says; the clap seven', a.said.split('cross').length === 5 && b.said === 'up out cross out cross down end' && c.said.split('clap').length === 8 && Math.abs(a.t - 2.37) < .03, `${f2(a.t)} s | ${b.said}`); }
  { let claps = 0; const A = new E.Action('applaud', { body: { x: 0, y: 0, z: 0 }, on: { claps: () => claps++ } }), r = mk(), near = []; while (!A.done) { const was = claps; A.update(DT); r.update(DT, Object.assign({}, S, A.done ? {} : A.rigState())); if (claps > was && r.J) near.push(dist(r.J.handL, r.J.handR)); } check('a cue is heard as each beat it names begins, the hands together at every clap', claps === 8 && near.every(d => d < 2.2), `${claps}, ${f2(Math.max(...near))} apart at the most`); }
  { const A = new E.Action('wait', { body: { x: 0, y: 0, z: 0 }, begin: 1 }), said = [], B = new E.Action('wait', { body: { x: 0, y: 0, z: 0 }, begin: .33, on: { fold: () => said.push('fold'), stand: () => said.push('stand') } }); B.update(DT); check('begun part way through: at that moment of it, and what is behind it is not told', A.beat === 'stand' && Math.abs(A.t - 1) < 1e-9 && said.join() === 'stand', `${A.beat} ${f2(A.t)}, ${said}`); }
  { const r = run(mk(), 60), A = r.play('sitDown'); run(r, 120); A.cancel(); let m = 0, last = r.J.hipC[2]; for (let i = 0; i < 60; i++) { run(r, 1); m = Math.max(m, Math.abs(r.J.hipC[2] - last)); last = r.J.hipC[2]; } check('cancel is at once, and he is up in a quarter of a second with no jump', A.done && r.J.hipC[2] > 10 && m < 1.2, `${f2(m)} in a step at the most`); }
}

console.log('7. to the music');
{
  E.gesture('w_beat', { time: 'beat', bpm: 100, beats: [['one', 1], ['two', 1]], loop: true, poses: { one: { hips: [0, .2, -.1] }, two: { hips: [0, -.2, -.1] } } }); E.gesture('w_play', { time: 'beat', bpm: 100, beats: [['take', .6], ['down', .5], ['up', .5]], loop: true, keep: ['down', 'up'], poses: { take: { hand: [.5, 0, 0] }, down: { hand: [.5, 0, -.5] }, up: { hand: [.5, 0, 0] } } });
  const song = (bpm = 120, beat = 0) => ({ pos: { beat, bpm, playing: true } }), tick = (M, dt) => { M.pos.beat += dt * M.pos.bpm / 60; };
  const place = (n, M, late, o = {}) => { const A = new E.Action(n, Object.assign({ body: { x: 0, y: 0, z: 0 }, audio: M }, o)); return { A, late }; };
  { const M = song(132, 7.3), L = [0, .37, 1.4, 2.05].map(l => place('w_beat', M, l)); let worst = 0, off = 0; for (let t = 0; t < 6; t += DT) { tick(M, DT); for (const q of L) if (t >= q.late) q.A.update(DT); if (t > 2.1) { const at = L.map(q => q.A.beat === 'one' ? q.A._bu : 1 + q.A._bu); for (const v of at) { const d = Math.abs(((v - M.pos.beat) % 2 + 3) % 2 - 1); worst = Math.max(worst, d); } off++; } }
    check('whoever begins when, they are all at the music\'s own beat, and so on one foot together', worst < .02 && off > 100, `${worst.toFixed(3)} beats off at the worst`); }
  { const M = song(120, .4), A = place('w_beat', M, 0, { begin: 1 }).A; for (let i = 0; i < 90; i++) { tick(M, DT); A.update(DT); } const v = A.beat === 'one' ? A._bu : 1 + A._bu; check('one told to begin a beat ahead is a beat ahead of them', Math.abs(((v - M.pos.beat - 1) % 2 + 3) % 2 - 1) < .02, f2(v - M.pos.beat % 2)); }
  { const M = song(120, .85), said = [], A = place('w_play', M, 0, { on: { down: () => said.push(M.pos.beat % 1) } }).A; let quick = 0, last = 0; for (let i = 0; i < 120 * 8; i++) { tick(M, DT); A.update(DT); const d = (A.t - last) / DT; last = A.t; if (i > 1) quick = Math.max(quick, Math.abs(d - 1.2) / 1.2); } const late = said.slice(4); check('one with a way in comes to its round on a beat and stays on it, never more than six tenths faster or slower', late.length > 8 && late.every(v => Math.min(v, 1 - v) < .02) && quick < .61, `on the beat within ${f2(Math.max(...late.map(v => Math.min(v, 1 - v))))}, ${f2(quick)} off its pace at the most`); }
  { const M = song(90, 0), A = place('w_beat', M, 0).A; for (let i = 0; i < 240; i++) { tick(M, DT); A.update(DT); } M.pos.bpm = 150; M.pos.beat += .3; for (let i = 0; i < 480; i++) { tick(M, DT); A.update(DT); } const v = A.beat === 'one' ? A._bu : 1 + A._bu; check('the song goes over into a faster one: it is in step with that', Math.abs(((v - M.pos.beat) % 2 + 3) % 2 - 1) < .02); }
  { const A = new E.Action('w_beat', { body: { x: 0, y: 0, z: 0 } }), B = new E.Action('w_beat', { body: { x: 0, y: 0, z: 0 }, bpm: 200 }), n = [0, 0], c = ['', '']; for (let i = 0; i < 120 * 6 - 1; i++) [A, B].forEach((q, k) => { q.update(DT); if (q.beat !== c[k]) { n[k]++; c[k] = q.beat; } }); check('with no music each goes at its own pace: ten beats in six seconds at 100, twenty at 200', n[0] === 10 && n[1] === 20 && Math.abs(A.duration - 1.2) < 1e-9, n.join()); }
  { const M = song(120, .5), was = E.current; E.current = { audio: M }; const r = run(mk(), 30), A = r.play('w_beat'); const h = []; for (let i = 0; i < 240; i++) { tick(M, DT); run(r, 1); if (Math.abs(M.pos.beat % 2 - 1) < .01) h.push(r.J.hipC[1]); } const w = mk(); E.ACTIONS.w_word = Object.assign({}, E.ACTIONS.w_beat, { word: true }); for (let i = 0; i < 240; i++) { tick(M, DT); run(w, 1, { w_word: true }); } run(r, 0); E.current = was; delete E.ACTIONS.w_word; check('a figure alone hears the game\'s own music, and so does one that a word of the state sets going', A && h.length > 1 && h.every(v => v > 1.5), h.map(f2).join()); }
  { const M = song(120, 0); M.pos.playing = false; const A = place('w_beat', M, 0).A; for (let i = 0; i < 72; i++) A.update(DT); check('a song that is not playing leaves it its own pace', A.beat === 'one' && Math.abs(A._bu - 1) < .02 || A.beat === 'two' && A._bu < .02, A.beat + ' ' + f2(A._bu)); }
}

console.log('8. the weapon');
{
  const o = { weapon: 'sword' }, hip = r => r._sheW || 0; let empty = [], waved = []; for (const n of ALL) { const { r } = at(n, 40, o); (hip(r) > .9 ? empty : waved).push(n); }
  check('it is at the hip while the hands are empty, and waved by joy, pump, anger, help and the slide', waved.sort().join() === 'aloft,anger,help,joy,kneeSlide,pump', `waved: ${waved.join(' ')}`);
  { const { r, A } = at('salute', 40, o); A.cancel(); let m = 0, last = hip(r); for (let i = 0; i < 60; i++) { run(r, 1); m = Math.max(m, Math.abs(hip(r) - last)); last = hip(r); } check('and it is back in the hand after, over a few steps', hip(r) === 0 && m < .2, f2(m)); }
  { const { r } = at('joy', when('joy', 'leap'), o); check('flung up, the blade points up', r.J.bladeDir[2] > .8, r.J.bladeDir.map(f2).join()); }
}

console.log('9. on a body');
{
  const hero = o => new E.Mover(Object.assign({ x: 160, y: 160 }, o));
  { const h = go(hero(), 30, { move: [1, 0] }), v = []; for (const n of ['laugh', 'grief', 'sitDown']) { h.play(n); go(h, n === 'sitDown' ? 26 : 60, { move: [1, 0] }); v.push(h.vx); if (h.does(n)) h.does(n).cancel(); go(h, 60, { move: [1, 0] }); } const w = go(hero(), 120, { move: [1, 0] }).vx; check('he walks on under a laugh, at half his speed under grief, and stands for a seat on the ground', Math.abs(v[0] - w) < 1 && Math.abs(v[1] - w / 2) < 1.5 && v[2] === 0, v.map(f2).join()); }
  { const h = go(hero(), 120, { move: [1, 0], sprint: false }), x = h.x, v = h.vx; h.play('kneeSlide'); let stood = 0, on = 0; for (let i = 0; i < 200 && h.does('kneeSlide'); i++) { go(h, 1, { move: [1, 0] }); on++; if (!stood && h.vx === 0) stood = i / 120; } const d = h.x - x; check('the slide on his knees: he runs down over a good way, and is up and off again at the stick', v > 80 && d > 20 && d < 45 && stood > .3 && !h.does('kneeSlide') && h.accel === 700 && go(h, 30, { move: [1, 0] }).vx > 60, `${f2(d)} units, stood after ${f2(stood)} s`); }
  { const h = go(hero(), 10); h.play('sitDown'); go(h, 120); const on = !!h.does('sitDown'), d = h.play('drink'); go(h, 20); const over = !!h.does('sitDown') && !!h.does('drink'); go(h, 160); const t = h.play('talk'); go(h, 5); const both = h.does('sitDown') && h.does('talk'); go(h, 3, { move: [1, 0] }); check('sat down on the ground a body drinks and talks there, and the stick gets it up', on && !!d && over && !!t && !!both && !h.does('sitDown')); }
  { const h = go(hero(), 10), near = run(mk(), 60), far2 = run(mk(), 60); let m = 0; h.play('sitDown'); for (let i = 0; i < 700; i++) { h.update(DT, map(), {}); if (i === 150) h.play('talk'); if (i === 400) { h.does('talk').cancel(); h.does('sitDown').finish(); } far2.update(DT, JSON.parse(JSON.stringify(h.rigState()))); near.update(DT, h.rigState()); m = Math.max(m, far(far2, near)); } check('another screen, given the state alone as text, shows the same figure, down, talking and up again', m < 1e-9 && near.J.hipC[2] > 10, m.toExponential(1)); }
  { const h = go(hero(), 10), A = h.play('aloft', { thing: 'gem' }), s = h.rigState(), r = run(mk(), 60); for (let i = 0; i < 60; i++) { go(h, 1); r.update(DT, h.rigState()); } check('a play that says what he holds says it in his state, and he has it in that hand', s.heldL === 'gem' && r._held && r._held[0].id === 'gem' && r._held[0].side === -1, String(s.heldL)); }
}

console.log('10. an arm held high, and the slips');
{
  for (const build of BUILDS) for (const [n, s] of Object.entries({ stand: {}, run: { vx: 70 }, 'natural run': { vx: 70, gait: true, frame: true }, crouch: { crouch: true }, jump: { air: true, vz: 60 } })) {
    const b = run(mk({ build }), 120, s), r = run(mk({ build }), 120, Object.assign({ carryHigh: 1 }, s)), l = run(mk({ build }), 120, Object.assign({ carryHigh: -1 }, s)), t = run(mk({ build }), 120, Object.assign({ carryTrophy: 1 }, s)), L = r.o.armUpper + r.o.armLower, up = (q, k) => q.J['hand' + k][2] - q.J['sh' + k][2];
    const ok = up(r, 'R') > .94 * L && r.J.handR[2] > r.J.head[2] + 1 && far(r, b, [...LEGS, 'handL', 'elbowL', 'shL', 'head']) < 1e-6 && up(l, 'L') > .94 * L && far(l, b, ['handR', 'elbowR']) < 1e-6 && Math.min(up(t, 'L'), up(t, 'R')) > .94 * L && whole(r) < .05;
    if (!ok || n === 'stand') check(`${build}: ${n}: carryHigh has that arm straight up over the head and leaves the rest alone; carryTrophy both`, ok, `${f2(up(r, 'R') / L)}, ${f2(up(l, 'L') / L)}, ${f2(Math.min(up(t, 'L'), up(t, 'R')) / L)} of an arm; the rest ${f2(far(r, b, [...LEGS, 'handL', 'elbowL', 'shL', 'head']))}`);
  }
  { const zs = [0, .25, .5, .75, 1].map(k => run(mk(), 120, { carryHigh: Math.max(.001, k) }).J.handR); let fwd = Math.max(...zs.map(p => p[0])); check('the number is the way up: from the waist, out past the front, up', zs.every((p, i) => !i || p[2] > zs[i - 1][2]) && fwd > 7, zs.map(p => f2(p[2])).join()); }
  { const r = run(mk({ weapon: 'sword' }), 60, { carryHigh: 1, attack: E.move('slash', .5) }), b = run(mk({ weapon: 'sword' }), 60, { attack: E.move('slash', .5) }); check('a blow of the right arm has it meanwhile', far(r, b, ['handR']) < 1e-6); }
  { const r = run(mk({ weapon: 'sword' }), 60, { carryHigh: 1 }), l = run(mk({ weapon: 'sword' }), 60, { carryHigh: -1 }); check('the weapon is at the hip for the right arm, and stays in the hand for the left', r._sheW > .9 && !(l._sheW > 0)); }
  const T = { beats: [['a', .2]] }, bad = (t, word) => says(() => E.gesture('mistake', Object.assign({}, T, t))).includes(word), badA = (e, o, word) => { E.ACTIONS.mistake = Object.assign({ pose() {} }, T, e); return says(() => new E.Action('mistake', Object.assign({ body: { x: 0, y: 0, z: 0 } }, o))).includes(word); };
  check('its slips are said in plain words as it is written: a place that is none, an ease that is none, a mask or an aim beside the whole body, a word it does not know', bad({ poses: { a: { hands: 'nose' } } }, '"nose"') && bad({ poses: { a: { hips: [0, 0, 0], ease: 'soft' } } }, '"soft"') && bad({ mask: 'arm', poses: { a: { hips: [0, 0, 0] } } }, 'is of the whole body') && bad({ poses: { a: { hips: [0, 0, 0], aim: true } } }, 'aim is not') && bad({ poses: { a: { hisp: [0, 0, 0] } } }, '"hisp"'));
  check('and of an entry, as it is played: a keep, a cue and an on that name no beat of it', badA({ keep: 'b' }, {}, 'keep "b"') && badA({ cues: { x: ['c'] } }, {}, 'the cue x') && badA({ cues: { x: ['a'] } }, { on: { y() {} } }, 'on "y"')); delete E.ACTIONS.mistake;
  check('the engine said nothing in its console through all of it', warns.length === 0, warns.slice(0, 3).join(' | '));
}

console.log(problems.length ? `\nFAILED: ${problems.length} check(s)\n  ` + problems.join('\n  ') : '\nok: the whole body speaks');
process.exit(problems.length ? 1 : 0);
