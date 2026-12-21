// The gestures' suite (engine/my-3d2dge.js, section 11f: a point, a shrug, a "no" and both hands up, each a table played
// as an action of section 11c): every case on a rig or a body with no browser, at the engine's own 120 steps a second.
//   1. off until one is played: a state has no new word, and a figure that has made one is afterwards as one that never did
//   2. the four, where each puts the hands, the shoulders and the head, on every build, at any size, whichever way it faces
//   3. the point goes where the head looks, less far across the chest, and with either hand
//   4. the head: turned by the head turn alone (no joint moves), over the state's own lookAt, and back to it
//   5. how long each takes, the time from the play to the first shift, the one that stays, and letting go
//   6. beside other actions: masks that share no joint, ranks, a blow that wants the hand
//   7. on a body: its state's words, another screen's figure, the walk under it
//   8. a table of a game's own: a held pose by name, a sway, a loop, a hand placed from the head, and its slips said in
//      plain words
//   9. what is drawn: other than the body's own in every view while one shows, and the same as it once it is over
//  10. the greetings (D1): a wave (the hand up beside the head and to and fro), a nod (the head down and up, no arm), a
//      beckon (the hand out at the waist, drawn in and out again), a bow (the chest forward, the hand to it): each where it
//      goes, of the rank gesture, done by itself, and afterwards as one that never made it
// Usage: node tools/moves/gestures.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load({ modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail !== undefined && detail !== '' ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, S = { x: 0, y: 0, z: 0, vx: 0, vy: 0, facing: 0 }, FOUR = ['point', 'shrug', 'no', 'handsUp'], BUILDS = ['heroic', 'chibi', 'bulky', 'skeleton'];
const f2 = v => (+v).toFixed(2), sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], len = v => Math.hypot(v[0], v[1], v[2]), dist = (a, b) => len(sub(a, b));
const mk = o => new E.Humanoid(Object.assign({ build: 'heroic', seed: 7 }, o));
const run = (r, n, s = {}) => { for (let i = 0; i < n; i++) r.update(DT, Object.assign({}, S, typeof s === 'function' ? s(i) : s)); return r; };
const far = (a, b, K = Object.keys(a.J)) => Math.max(...K.map(k => a.J[k] && b.J[k] ? dist(a.J[k], b.J[k]) : 0));
const ARMS = ['elbowL', 'handL', 'elbowR', 'handR'], LEGS = ['hipC', 'hipL', 'hipR', 'kneeL', 'kneeR', 'footL', 'footR'];
// both arms at their own lengths
const whole = r => Math.max(...[['shL', 'elbowL', r.o.armUpper], ['elbowL', 'handL', r.o.armLower], ['shR', 'elbowR', r.o.armUpper], ['elbowR', 'handR', r.o.armLower]].map(([a, b, l]) => Math.abs(dist(r.J[a], r.J[b]) - l)));
// a figure that stood half a second, played a gesture and is n steps into it (and one beside it that played nothing)
const at = (name, n, o = {}, s = {}, po = {}) => { const r = run(mk(o), 60, s), b = run(mk(o), 60 + n, s), A = r.play(name, po); run(r, n, s); return { r, b, A }; };
const pen = () => { const calls = [], st = {}; return new Proxy(st, { get: (t, k) => k === 'calls' ? calls : k in t ? t[k] : (...a) => { calls.push({ k, a, c: t.fillStyle }); } }); };
const drawn = (rig, view) => { const g = pen(); rig.draw(g, 200, 200, view); return g.calls.map(c => c.k + '(' + c.a.map(v => typeof v === 'number' ? +v.toFixed(3) : v).join(',') + ')' + c.c).join(';'); };
const throws = (fn, word) => { try { fn(); return false; } catch (e) { return String(e.message).includes(word); } };

console.log('1. off until one is played');
{
  const map = new E.TileMap({ rows: Array(20).fill('.'.repeat(60)) }), h = new E.Mover({ x: 160, y: 160 }); for (let i = 0; i < 30; i++) h.update(DT, map, {});
  const words = Object.keys(h.rigState());
  check('a body that plays none says no word of one', !words.some(k => /^act/.test(k)) && !('lookAt' in h.rigState()) && h.doing === null, words.join(' '));
  check('the engine has the four, as tables and as actions of the rank gesture', FOUR.every(n => E.GESTURES[n] && E.ACTIONS[n] && E.ACTIONS[n].rank === 'gesture' && typeof E.ACTIONS[n].pose === 'function'), Object.keys(E.GESTURES).join(' '));
  let worst = 0, head = 0, pic = true;
  for (const n of FOUR) { const { r, b, A } = at(n, 0); run(r, 200); run(b, 200); if (!A.done) A.cancel(); run(r, 120); run(b, 120); worst = Math.max(worst, far(r, b)); head = Math.max(head, Math.abs(r.headYaw || 0), Math.abs(r.headPitch || 0)); if (drawn(r, E.VIEWS.iso) !== drawn(b, E.VIEWS.iso)) pic = false; }
  check('a figure that has made one is afterwards as one that never did: its joints, its head and its drawing', worst < 1e-9 && head === 0 && pic, `${worst.toExponential(1)} apart, the head ${f2(head)}`);
}

console.log('2. the four, where each goes');
for (const build of BUILDS) for (const size of [1, 1.6]) {
  const o = { build, size }, tag = `${build} x${size}`;
  { const { r, b } = at('point', 60, o), L = r.o.armUpper + r.o.armLower, d = sub(r.J.handR, r.J.shR);
    check(`${tag}: the point is the right arm straight out ahead at the shoulder's height, the left arm and the legs left alone`, d[0] > .95 * L && Math.abs(d[1]) < .08 * L && Math.abs(d[2]) < .08 * L && far(r, b, ['elbowL', 'handL', ...LEGS, 'head', 'shL', 'shR']) < 1e-9 && whole(r) < .02, `the hand ${f2(d[0] / L)} of an arm ahead of its shoulder`); }
  { const { r, b } = at('shrug', 50, o), up = r.J.shR[2] - b.J.shR[2], out = r.J.handR[1] - r.J.shR[1], outL = r.J.shL[1] - r.J.handL[1];
    check(`${tag}: the shrug lifts both shoulders by nearly two necks, the hands out to either side at the shoulders' height with the elbows under them, the chin up, the legs left alone`, Math.abs(up - 1.8 * r.o.neck) < .02 && Math.abs(r.J.shL[2] - b.J.shL[2] - up) < 1e-9 && out > .55 * (r.o.armUpper + r.o.armLower) && Math.abs(out - outL) < .02 && Math.abs(r.J.handR[2] - r.J.shR[2]) < .1 * (r.o.armUpper + r.o.armLower) && r.J.elbowR[2] < r.J.handR[2] && r.J.elbowR[2] < r.J.shR[2] && r.headPitch > .15 && far(r, b, LEGS) < 1e-9 && whole(r) < .02, `shoulders ${f2(up)} up, hands ${f2(out)} out and ${f2(r.J.handR[2] - r.J.shR[2])} over the shoulder, elbows ${f2(r.J.shR[2] - r.J.elbowR[2])} under it, the chin ${f2(r.headPitch)}`); }
  { const { r, b } = at('no', 30, o), y1 = r.headYaw; run(r, 30); run(b, 30); const y2 = r.headYaw;
    check(`${tag}: the no turns the head to one side and then the other, and moves no joint`, y1 > .4 && y2 < -.4 && far(r, b) < 1e-9, `${f2(y1)} then ${f2(y2)}`); }
  { const { r, b } = at('handsUp', 90, o), top = r.J.head[2];
    check(`${tag}: hands up puts both hands beside the head, above its middle, the elbows out and the chest back, the legs left alone`, r.J.handR[2] > top && r.J.handL[2] > top && r.J.handR[1] > r.J.shR[1] + 2 && r.J.handL[1] < r.J.shL[1] - 2 && r.J.elbowR[1] > r.J.shR[1] + 2 && r.J.shC[0] < b.J.shC[0] - .5 && far(r, b, LEGS) < 1e-9 && whole(r) < .02, `hands ${f2(r.J.handR[2] - top)} over the head's middle`); }
}
{ let m = 0; for (const n of FOUR) for (const facing of [0, 1.3, -2.4, Math.PI]) { const a = at(n, 45).r, b = at(n, 45, {}, { facing, x: 40, y: -12 }).r; m = Math.max(m, far(a, b)); }
  check('whichever way it faces and wherever it stands, the pose is the same in its own frame', m < 1e-9, m.toExponential(1)); }

console.log('3. the point goes where the head looks');
{
  const ang = r => { const d = sub(r.J.handR, r.J.shR); return [Math.atan2(d[1], d[0]), Math.atan2(d[2], Math.hypot(d[0], d[1]))]; }, a0 = ang(at('point', 80).r);
  const look = (L, po) => at('point', 80, {}, { lookAt: L }, po).r;
  { const r = look({ yaw: .9, pitch: .3 }), a = ang(r); check('to its own side the arm turns as far as the head, and up with it', Math.abs(a[0] - a0[0] - r.headYaw) < .03 && Math.abs(a[1] - a0[1] - r.headPitch) < .03 && Math.abs(r.headYaw - .9) < .02 && whole(r) < .02, `the head ${f2(r.headYaw)}, ${f2(r.headPitch)}; the arm ${f2(a[0] - a0[0])}, ${f2(a[1] - a0[1])}`); }
  { const r = look({ yaw: -.9 }), a = ang(r); check('across the chest it turns a third as far', Math.abs(a[0] - a0[0] + .3) < .03 && Math.abs(r.headYaw + .9) < .02, `the head ${f2(r.headYaw)}, the arm ${f2(a[0] - a0[0])}`); }
  { const r = look([0, 1]), a = ang(r); check('a ground direction to its right: as far as a neck turns, and the arm with it', Math.abs(r.headYaw - 1.25) < .02 && Math.abs(a[0] - a0[0] - 1.25) < .04, `${f2(r.headYaw)}, ${f2(a[0] - a0[0])}`); }
  { const r = look({ x: 60, y: -40, z: 0, h: 20 }), a = ang(r); check('a thing ahead and to its left, at its own height: the arm on it within a hand, as far as it turns that way', r.headYaw < -.4 && Math.abs(a[0] - a0[0] - r.headYaw / 3) < .03, `${f2(r.headYaw)}, ${f2(a[0] - a0[0])}`); }
  { const r = look({ yaw: -.9 }, { side: -1 }), b = run(mk(), 140, { lookAt: { yaw: -.9 } }), d = sub(r.J.handL, r.J.shL), L = r.o.armUpper + r.o.armLower;
    check('with the left hand (side -1) the left arm points, as far to its own side as the head, and the right is left alone', Math.abs(Math.atan2(d[1], d[0]) + .9) < .06 && len(d) > .95 * L && far(r, b, ['elbowR', 'handR']) < 1e-9, f2(Math.atan2(d[1], d[0]))); }
  { const r = look(null), a = ang(r); check('lookAt: null holds the head and the arm ahead', r.headYaw === 0 && Math.abs(a[0] - a0[0]) < 1e-9); }
}

console.log('4. the head');
{
  { const { r, b } = at('no', 0); let m = 0, after = 0, lo = 0, hi = 0, turns = 0, was = 0; for (let i = 0; i < 150; i++) { run(r, 1); run(b, 1); if (i < 119) m = Math.max(m, far(r, b)); else after = Math.max(after, far(r, b)); lo = Math.min(lo, r.headYaw); hi = Math.max(hi, r.headYaw); const sg = Math.sign(Math.round(r.headYaw * 5)); if (sg && sg !== was) { turns++; was = sg; } }
    check('the no: twice to each side, a third of a right angle and more, no joint moved at any step of it (its last picture lets go within a twentieth of a unit of the body\'s own), ahead again two thirds of a second after', turns === 4 && hi > .5 && lo < -.5 && hi < 1.25 && m < 1e-9 && after < .05 && run(r, 50).headYaw === 0, `${turns} sides, ${f2(lo)} to ${f2(hi)}; letting go ${after.toFixed(3)}`); }
  { const s = { lookAt: { yaw: .8, pitch: -.3 } }, r = run(mk(), 80, s), y0 = r.headYaw; r.play('no'); let lo = 9; for (let i = 0; i < 120; i++) { run(r, 1, s); lo = Math.min(lo, r.headYaw); } run(r, 80, s);
    check('it wins over the state\'s lookAt while it shows, and the head is back on it after', Math.abs(y0 - .8) < .02 && lo < -.3 && Math.abs(r.headYaw - .8) < .02 && Math.abs(r.headPitch + .3) < .02, `from ${f2(y0)} down to ${f2(lo)}, back to ${f2(r.headYaw)}`); }
  { const s = { lookAt: { yaw: .8 } }, r = run(mk(), 80, s); r.play('point'); run(r, 60, s); check('a gesture with no head of its own leaves the look alone', Math.abs(r.headYaw - .8) < .02); }
  { const r = run(mk(), 60, { down: 1 }); r.play('no'); let m = 0; for (let i = 0; i < 90; i++) { run(r, 1, { down: 1 }); m = Math.max(m, Math.abs(r.headYaw)); } check('lying down the head turn lets go, a gesture\'s as any (and a hit ends one under its rank)', m === 0, f2(m)); }
  { const r = run(mk(), 60); r.play('shrug'); let m = 0; for (let i = 0; i < 400; i++) { run(r, 1); m = Math.max(m, r.headPitch); } check('the shrug\'s chin comes up and goes back', m > .15 && m < .22 && r.headPitch === 0, f2(m)); }
}

console.log('5. how long, how soon, the one that stays');
{
  const secs = n => E.ACTIONS[n].beats.reduce((a, b) => a + b[1], 0);
  check('a point is 1.1 seconds, a shrug .85, a no 1; hands up has no end of its own', Math.abs(secs('point') - 1.1) < 1e-9 && Math.abs(secs('shrug') - .85) < 1e-9 && secs('no') === 1 && E.ACTIONS.handsUp.stay === true, FOUR.map(n => n + ' ' + f2(secs(n))).join(', '));
  for (const [n, k] of [['point', 'handR'], ['shrug', 'handR'], ['handsUp', 'handR']]) { const { r, b } = at(n, 0); let first = 0; for (let i = 1; i <= 30 && !first; i++) { run(r, 1); run(b, 1); if (dist(r.J[k], b.J[k]) > .05) first = i; }
    check(`${n}: the hand has begun to move within five hundredths of a second of the play`, first > 0 && first <= 6, `${first} steps (${Math.round(first / 120 * 1000)} ms)`); }
  { const { r, b } = at('no', 0); let first = 0; for (let i = 1; i <= 30 && !first; i++) { run(r, 1); if (Math.abs(r.headYaw) > .02) first = i; } check('no: the head has begun to turn within five hundredths of a second', first > 0 && first <= 6, `${first} steps`); }
  for (const n of ['point', 'shrug', 'no']) { const { r, A } = at(n, 0), T = secs(n); run(r, Math.round(T * 120) - 2); const on = !A.done; run(r, 4); check(`${n} ends by itself when its beats are through`, on && A.done && A.finished && r.does(n) === null); }
  { const { r, b, A } = at('handsUp', 600), up = r.J.handR[2] - b.J.handR[2]; A.cancel(); let jump = 0, last = r.J.handR; for (let i = 0; i < 60; i++) { run(r, 1); run(b, 1); jump = Math.max(jump, dist(r.J.handR, last)); last = r.J.handR; }
    check('hands up stays for as long as it is not let go, and let go it comes down over a quarter second with no jump', up > 10 && !r.does('handsUp') && far(r, b) < 1e-9 && jump < 1.2, `${f2(up)} up after 5 seconds; the most in a step coming down ${f2(jump)}`); }
  { const { r } = at('point', 0); let jump = 0, last = r.J.handR; for (let i = 0; i < 150; i++) { run(r, 1); jump = Math.max(jump, dist(r.J.handR, last)); last = r.J.handR; } check('the point\'s arm goes out and comes back with no jump', jump < 1.5, f2(jump)); }
}

console.log('6. beside other actions');
{
  E.ACTIONS.lamp = { beats: [['a', 9]], mask: 'armL', until: null, pose: J => { J.handL = [7, -4, 20]; J.elbowL = [4, -6, 17]; } }; E.ACTIONS.dig = { beats: [['a', 9]], mask: 'upper', until: null, pose: J => { J.handR = [6, 3, 12]; } };
  { const r = run(mk(), 60), L = r.play('lamp'), P = r.play('point'), N = r.play('no'); run(r, 40); check('a lantern in the left hand, a point with the right and a no go on together', !!L && !!P && !!N && !L.done && !P.done && !N.done && r.J.handL[0] > 5 && r.J.handR[0] > 9 && Math.abs(r.headYaw) > .2); }
  { const r = run(mk(), 60), L = r.play('lamp'), no = r.play('handsUp'), H = r.play('handsUp', { rank: 'work' }); check('hands up wants both arms: a lantern held as work does not give way to it, until the play gives it that rank', no === null && !!H && L.done && !!r.does('handsUp')); }
  { const r = run(mk(), 60), H = r.play('handsUp'), P = r.play('point'), K = r.play('shrug'); check('one gesture gives way to the next that wants a joint of its own', !!H && !!P && !!K && H.done && P.done && !K.done); }
  { const r = run(mk(), 60), P = r.play('shrug'), D = r.play('dig'); check('work takes a gesture\'s place, and a gesture does not take work\'s', !!D && P.done && r.play('shrug') === null && r.play('no') === null); }
  { const r = run(mk(), 60), P = r.play('point'), N = r.play('no'); run(r, 10, { attack: E.move('slash', .2) }); check('a blow ends the point, whose hand it wants, and not the no', P.done && !N.done); }
  { const r = run(mk(), 60); r.play('handsUp'); run(r, 30); run(r, 5, { hurt: 1 }); check('a hit ends hands up', !r.does('handsUp')); }
}

console.log('7. on a body');
{
  const map = new E.TileMap({ rows: Array(20).fill('.'.repeat(160)) }), hero = () => new E.Mover({ x: 160, y: 160 }), go = (h, n, c = {}) => { for (let i = 0; i < n; i++) h.update(DT, map, c); return h; };
  { const h = go(hero(), 10), A = h.play('shrug'), s = h.rigState(); check('a body plays one, and its state names it', !!A && h.doing === A && s.act === 'shrug' && s.actN >= 1e6, `${s.act} ${s.actN}`); }
  { const h = go(hero(), 10), far2 = run(mk(), 60), near = run(mk(), 60); h.play('handsUp'); for (let i = 0; i < 80; i++) { h.update(DT, map, {}); far2.update(DT, JSON.parse(JSON.stringify(h.rigState()))); near.update(DT, h.rigState()); }
    check('another screen, given the state alone as text, shows the same figure', far(far2, near) < 1e-9 && near.J.handR[2] > near.J.head[2]); }
  { const h = go(hero(), 120, { move: [1, 0] }), v = h.vx; h.play('point'); go(h, 60, { move: [1, 0] }); const v1 = h.vx, on = !!h.does('point'); go(h, 120, { move: [1, 0] }); h.play('handsUp'); go(h, 120, { move: [1, 0] });
    check('it walks on under a point at its own speed, and under hands up at half of it', on && Math.abs(v1 - v) < .5 && Math.abs(h.vx - v / 2) < 1 && !!h.does('handsUp'), `${f2(v)}, ${f2(v1)}, ${f2(h.vx)}`); }
  { const h = go(hero(), 10); h.play('lamp'); const P = h.play('point'), N = h.play('no'), s = h.rigState(); check('three at once on a body, each named in its own place', !!P && !!N && [s.act, s.act2, s.act3].join() === 'lamp,point,no', [s.act, s.act2, s.act3].join()); }
  { const h = go(hero(), 10); h.play('handsUp'); go(h, 30); h.does('handsUp').cancel(); go(h, 2); check('let go on the body, it is no longer doing it', h.does('handsUp') === null && h.doing === null && !('act' in h.rigState())); }
  { const h = go(hero(), 10), r = run(mk(), 30); h.play('point', { side: -1 }); go(h, 60); const s = h.rigState({ lookAt: { yaw: -.8 } }); run(r, 80, () => s); const d = sub(r.J.handL, r.J.shL);
    check('a body\'s point with the left hand, at what the game has it look at', s.actSide === -1 && Math.abs(Math.atan2(d[1], d[0]) + .8) < .06, f2(Math.atan2(d[1], d[0]))); }
}

console.log('8. a table of a game\'s own');
{
  const e = E.gesture('myNod', { beats: [['down', .18], ['up', .22]], mask: 'head', poses: { down: { head: [0, -.6] } } });
  { const r = run(mk(), 60), b = run(mk(), 60), A = r.play('myNod'); let lo = 0, m = 0; for (let i = 0; i < 80; i++) { run(r, 1); run(b, 1); lo = Math.min(lo, r.headPitch); m = Math.max(m, far(r, b)); }
    check('a nod of a game\'s own: kept in E.GESTURES, an action of E.ACTIONS, the head down and up again, no joint moved', E.GESTURES.myNod && E.ACTIONS.myNod === e && e.rank === 'gesture' && !('poses' in e) && A.done && lo < -.3 && m < .05 && run(r, 40).headPitch === 0, f2(lo)); }
  E.gesture('salute', { beats: [['up', .1], ['hold', .3], ['snap', .1], ['down', .1]], mask: 'arm', poses: { up: { hand: [.2, .25, .45], elbow: [0, 1, 0] }, hold: 'up', snap: { hand: [.6, .5, .2] } } });
  { const r = run(mk(), 60), A = r.play('salute'); run(r, 13); const a = r.J.handR.slice(); run(r, 30); const held = dist(a, r.J.handR) < .4 && A.beat === 'hold'; run(r, 17); const c = r.J.handR.slice(); run(r, 16);
    check('a beat named in place of a pose holds that beat\'s pose, the next goes on from it, and a beat with none comes back to the body\'s own', held && dist(a, c) > 2 && A.done && whole(r) < .05, `held within ${f2(dist(a, r.J.handR))}, then ${f2(dist(a, c))} on`); }
  E.gesture('myBeckon', { beats: [['up', .15], ['come', .6], ['down', .15]], mask: 'arm', poses: { up: { hand: [.6, .1, .2] }, come: 'up' }, sway: { come: { hand: [.25, 0, 0], times: 2 } } });
  { const r = run(mk(), 60); r.play('myBeckon'); run(r, 18); const xs = []; for (let i = 0; i < 72; i++) { run(r, 1); xs.push(r.J.handR[0]); } let turns = 0; for (let i = 2; i < xs.length; i++) if ((xs[i] - xs[i - 1]) * (xs[i - 1] - xs[i - 2]) < 0) turns++;
    check('a sway carries the hand to and fro about its pose, as many times as it says', turns === 4 && Math.max(...xs) - Math.min(...xs) > 3, `${turns} turns over ${f2(Math.max(...xs) - Math.min(...xs))}`); }
  E.gesture('fan', { beats: [['a', .3], ['b', .3]], mask: 'arm', loop: true, until: null, poses: { a: { hand: [.5, .3, .1] }, b: { hand: [.5, -.1, .1] } } });
  { const r = run(mk(), 60), A = r.play('fan'); run(r, 36 * 3 + 35); const y1 = r.J.handR[1]; run(r, 36); const y2 = r.J.handR[1]; let jump = 0, last = r.J.handR; for (let i = 0; i < 90; i++) { run(r, 1); jump = Math.max(jump, dist(r.J.handR, last)); last = r.J.handR; }
    check('a loop goes round from its last pose to its first with no jump', !A.done && Math.abs(y1 - y2) > 3 && jump < 1, `${f2(y1)} and ${f2(y2)}; the most in a step ${f2(jump)}`); }
  E.gesture('shade', { beats: [['up', .2], ['hold', .5], ['down', .2]], mask: 'arm', poses: { up: { fromHead: true, hand: [1.05, .3, .35], elbow: [0, 1, 0] }, hold: 'up' } });
  { let worst = 0; for (const build of BUILDS) for (const size of [1, 1.6]) { const r = at('shade', 60, { build, size }).r, R = r.o.headR, d = [0, 1, 2].map(i => (r.J.handR[i] - r.J.head[i]) / R); worst = Math.max(worst, Math.abs(d[0] - 1.05), Math.abs(d[1] - .3), Math.abs(d[2] - .35), whole(r)); }
    const t = at('shade', 60, {}, { lookAt: { yaw: .6, pitch: 0 } }).r, R = t.o.headR, d = [(t.J.handR[0] - t.J.head[0]) / R, (t.J.handR[1] - t.J.head[1]) / R], y = t.headYaw, want = [1.05 * Math.cos(y) - .3 * Math.sin(y), 1.05 * Math.sin(y) + .3 * Math.cos(y)];
    check('fromHead: a pose\'s hand is placed from the head\'s middle in head radii, the same on every build and size (a hand over the eyes), and turns as the head turns', worst < .02 && Math.abs(y - .6) < .1 && Math.abs(d[0] - want[0]) < .02 && Math.abs(d[1] - want[1]) < .02, `${f2(worst)} off at the worst; the head ${f2(y)} to its right, the hand ${d.map(f2).join(', ')} for ${want.map(f2).join(', ')}`); }
  E.gesture('reachUp', { beats: [['up', .2], ['hold', .5]], mask: 'arm', poses: { up: { fromHead: true, hand: [0, .2, 9] }, hold: 'up' } });
  { const r = at('reachUp', 60).r, L = r.o.armUpper + r.o.armLower, d = dist(r.J.handR, r.J.shR); check('and a place out of the arm\'s reach is reached for as far as the arm goes, its limbs whole', d > L * .97 && d < L + .02 && r.J.handR[2] > r.J.head[2] && whole(r) < .05, `${f2(d)} of ${f2(L)}`); }
  { const T = { beats: [['a', .2]], mask: 'head' }, bad = (t, word) => throws(() => E.gesture('mistake', Object.assign({}, T, t)), word);
    check('its slips are said in plain words as it is written: no beats, a beat it has not, a key that is none, a mask that is none', throws(() => E.gesture('mistake', {}), 'needs beats') && bad({ poses: { b: {} } }, 'names a beat "b"') && bad({ poses: { a: { hnad: [0, 0, 0] } } }, '"hnad"') && bad({ mask: 'legs' }, 'mask "legs"') && bad({ poses: { a: 'c' } }, 'none of its beats') && bad({ sway: { a: { elbow: [1, 0, 0] } } }, '"elbow"') && !E.GESTURES.mistake && !E.ACTIONS.mistake);
    check('and a head turned or a hand placed outside its mask', bad({ mask: 'arm', poses: { a: { head: [1, 0] } } }, 'leaves the head out') && bad({ mask: 'armL', sway: { a: { head: [1, 0] } } }, 'leaves the head out') && bad({ poses: { a: { hands: [0, 1, 0] } } }, 'leaves the arms out')); }
  { const was = E.GESTURES.shrug, t = JSON.parse(JSON.stringify(was)); t.poses.up.shrug = 2; E.gesture('shrug', t); const { r, b } = at('shrug', 50), up = r.J.shR[2] - b.J.shR[2]; E.gesture('shrug', was);
    check('one of the engine\'s changed as data (its table through JSON and back) plays the change', Math.abs(up - 2 * r.o.neck) < .02 && E.GESTURES.shrug === was, f2(up)); }
  { const a = at('handsUp', 70).r, b = at('handsUp', 70).r; check('the same steps, the same figure', JSON.stringify(a.J) === JSON.stringify(b.J)); }
}

console.log('9. what is drawn');
{
  let other = true, same = true; const names = [];
  for (const v of Object.keys(E.VIEWS)) for (const n of FOUR) { const { r, b, A } = at(n, n === 'no' ? 30 : 55); if (drawn(r, E.VIEWS[v]) === drawn(b, E.VIEWS[v])) { other = false; names.push(v + ' ' + n); } if (!A.done) A.cancel(); run(r, 400); run(b, 400); if (drawn(r, E.VIEWS[v]) !== drawn(b, E.VIEWS[v])) { same = false; names.push(v + ' ' + n + ' after'); } }
  check(`in each of the ${Object.keys(E.VIEWS).length} views each of the four draws another figure than the body's own while it shows, and the same once it is over`, other && same, names.join(', '));
  let bad = 0; for (const build of BUILDS) for (const n of FOUR) { const { r } = at(n, 0, { build }); for (let i = 0; i < 160; i++) { run(r, 1); if (!Object.values(r.J).every(p => !p || !p.every || p.every(Number.isFinite)) || !Number.isFinite(r.headYaw + r.headPitch)) bad++; } }
  check('never a number that is none, on any build, at any step of any of them', bad === 0, String(bad));
}
check('the engine said nothing in its console through all of it', warns.length === 0, warns.slice(0, 3).join(' | '));

console.log('10. the greetings');
{
  const G = ['wave', 'nod', 'beckon', 'bow'];
  check('the engine has the greetings, tables and actions of the rank gesture', G.every(n => E.GESTURES[n] && E.ACTIONS[n] && E.ACTIONS[n].rank === 'gesture'));
  const side = (name, k, n) => { const { r, b } = at(name, n); return { r, b }; };
  { let hi = -99, sway = []; const { r } = at('wave', 0); for (let i = 0; i < 120; i++) { run(r, 1); hi = Math.max(hi, r.J.handR[2] - r.J.shR[2]); if (i > 40 && i < 120) sway.push(r.J.handR[1]); }
    check('a wave: the hand up beside the head, and to and fro', hi > 2 && Math.max(...sway) - Math.min(...sway) > 1.2, `the hand ${f2(hi)} over the shoulder, ${f2(Math.max(...sway) - Math.min(...sway))} to and fro`); }
  { const { r, b } = at('nod', 0); let dip = 0, arms = 0; for (let i = 0; i < 90; i++) { run(r, 1); run(b, 1); dip = Math.max(dip, (b.J.head[2] - r.J.head[2]) + Math.abs(r.headPitch || 0)); arms = Math.max(arms, far(r, b, ARMS)); }
    check('a nod: the head down and up, the arms not its own', dip > .1 && arms < 1e-6, `the head ${f2(dip)}, the arms ${arms.toExponential(1)}`); }
  { let fwd = [], hz = 99; const { r } = at('beckon', 0); for (let i = 0; i < 160; i++) { run(r, 1); if (i > 30 && i < 140) { fwd.push(r.J.handR[0] - r.J.shR[0]); hz = Math.min(hz, Math.abs(r.J.handR[2] - r.J.hipC[2])); } }
    check('a beckon: the hand out before him at the waist, drawn in and out again', Math.max(...fwd) > 3 && Math.max(...fwd) - Math.min(...fwd) > 1.5 && hz < 6, `out ${f2(Math.max(...fwd))}, drawn in by ${f2(Math.max(...fwd) - Math.min(...fwd))}, the hand ${f2(hz)} off the waist`); }
  { const { r, b } = at('bow', 40); const lean = (r.J.shC[0] - r.J.hipC[0]) - (b.J.shC[0] - b.J.hipC[0]), toChest = dist(r.J.handR, r.J.shC);
    check('a bow: the chest forward, the hand to his chest', lean > 1.5 && toChest < 6, `${f2(lean)} forward, the hand ${f2(toChest)} from the chest`); }
  let worst = 0; for (const n of G) { const { r, b, A } = at(n, 0); run(r, 300); run(b, 300); worst = Math.max(worst, far(r, b)); check(`${n}: done by itself`, A.done); }
  check('and afterwards as one that never made it', worst < 1e-9, worst.toExponential(1));
}

console.log(problems.length ? `\nFAILED: ${problems.length} check(s)\n  ` + problems.join('\n  ') : '\nok: the gestures');
process.exit(problems.length ? 1 : 0);
