// Eating and drinking (engine/my-3d2dge.js, section 11i: drink and eat, two of the gestures' tables, and the pose key
// they are made with, fromHead of section 11f): every case on rigs and bodies with no browser, at the engine's own
// 120 steps a second.
//   1. off until one is played: a state has no new word, and a figure that has made one is afterwards as one that never did
//   2. the drink: the hand before the mouth, the head tipped back and the hand up with it, the elbow out and high;
//      on every build, at any size, with either hand, whichever way the head is turned
//   3. the bite: the hand at the mouth, the head down to it, then the hand at the chest while the head chews
//   4. the moments: swig and bite, once each, and how long each takes; cut short before its moment, none
//   5. beside other actions: a gesture's, a lantern's, a blow's, a hit's
//   6. on bodies: their state's words, another screen's figure, the walk under it, a crouch, a body that is busy
//   7. what is drawn: other than the body's own in every view while one shows, and the same as it once it is over
// Usage: node tools/moves/eat-drink.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load('full', { modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail !== undefined && detail !== '' ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, S = { x: 0, y: 0, z: 0, vx: 0, vy: 0, facing: 0 }, TWO = ['drink', 'eat'], BUILDS = ['heroic', 'chibi', 'bulky', 'skeleton'];
const f2 = v => (+v).toFixed(2), sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], len = v => Math.hypot(v[0], v[1], v[2]), dist = (a, b) => len(sub(a, b));
const mk = o => new E.Humanoid(Object.assign({ build: 'heroic', seed: 7 }, o));
const run = (r, n, s = {}) => { for (let i = 0; i < n; i++) r.update(DT, Object.assign({}, S, typeof s === 'function' ? s(i) : s)); return r; };
const far = (a, b, K = Object.keys(a.J)) => Math.max(...K.map(k => a.J[k] && b.J[k] ? dist(a.J[k], b.J[k]) : 0));
const LEGS = ['hipC', 'hipL', 'hipR', 'kneeL', 'kneeR', 'footL', 'footR'];
const whole = r => Math.max(...[['shL', 'elbowL', r.o.armUpper], ['elbowL', 'handL', r.o.armLower], ['shR', 'elbowR', r.o.armUpper], ['elbowR', 'handR', r.o.armLower]].map(([a, b, l]) => Math.abs(dist(r.J[a], r.J[b]) - l)));
// a figure that stood half a second, played one and is n steps into it (and one beside it that played nothing)
const at = (name, n, o = {}, s = {}, po = {}) => { const r = run(mk(o), 60, s), b = run(mk(o), 60 + n, s), A = r.play(name, po); run(r, n, s); return { r, b, A }; };
// where the mouth is: on the head's front, under its middle, turned as the head is turned (the figure's own frame)
const mouth = r => { const R = r.o.headR, y = r.headYaw || 0, p = r.headPitch || 0, f = .9 * Math.cos(p) + .45 * Math.sin(p); return [r.J.head[0] + R * f * Math.cos(y), r.J.head[1] + R * f * Math.sin(y), r.J.head[2] + R * (.9 * Math.sin(p) - .45 * Math.cos(p))]; };
// a hand from the mouth, in head radii; an elbow from its own shoulder, in upper arms: [ahead, out to its own side, up]
const toMouth = (r, n) => dist(r.J['hand' + n], mouth(r)) / r.o.headR;
const elbow = (r, n) => { const d = sub(r.J['elbow' + n], r.J['sh' + n]), L = r.o.armUpper; return [d[0] / L, d[1] / L * (n === 'L' ? -1 : 1), d[2] / L]; };
// an arm's shape: its elbow and hand from its own shoulder (what a lean moves along with the shoulder and leaves as it was)
const arm = (r, n) => [...sub(r.J['elbow' + n], r.J['sh' + n]), ...sub(r.J['hand' + n], r.J['sh' + n])], same = (a, b) => Math.max(...a.map((v, i) => Math.abs(v - b[i])));
const pen = () => { const calls = [], st = {}; return new Proxy(st, { get: (t, k) => k === 'calls' ? calls : k in t ? t[k] : (...a) => { calls.push({ k, a, c: t.fillStyle }); } }); };
const drawn = (rig, view) => { const g = pen(); rig.draw(g, 200, 200, view); return g.calls.map(c => c.k + '(' + c.a.map(v => typeof v === 'number' ? +v.toFixed(3) : v).join(',') + ')' + c.c).join(';'); };
const secs = n => E.ACTIONS[n].beats.reduce((a, b) => a + b[1], 0), steps = (n, beat) => { let t = 0; for (const b of E.ACTIONS[n].beats) { t += b[1]; if (b[0] === beat) break; } return Math.floor(t * 120 - 1e-6); };   // (the last step of that beat)

console.log('1. off until one is played');
{
  const map = new E.TileMap({ rows: Array(20).fill('.'.repeat(60)) }), h = new E.Mover({ x: 160, y: 160 }); for (let i = 0; i < 30; i++) h.update(DT, map, {});
  check('a body that plays none says no word of one', !Object.keys(h.rigState()).some(k => /^act/.test(k)) && h.doing === null);
  check('the engine has the two, as tables and as actions: of the rank work, the upper body\'s, the left hand\'s, ended by a crouch', TWO.every(n => E.GESTURES[n] && E.ACTIONS[n] && E.ACTIONS[n].rank === 'work' && E.ACTIONS[n].mask === 'upper' && E.ACTIONS[n].side === -1 && E.ACTIONS[n].until === 'crouch' && typeof E.ACTIONS[n].pose === 'function'), TWO.map(n => n + ' ' + f2(secs(n))).join(', '));
  check('a drink is 1.16 seconds (lift, swig, lower) and a bite 1.4 (lift, bite, chew, lower)', Math.abs(secs('drink') - 1.16) < 1e-9 && Math.abs(secs('eat') - 1.4) < 1e-9 && E.ACTIONS.drink.beats.map(b => b[0]).join() === 'lift,swig,lower' && E.ACTIONS.eat.beats.map(b => b[0]).join() === 'lift,bite,chew,lower');
  let worst = 0, pic = true;
  for (const n of TWO) { const { r, b, A } = at(n, 0); run(r, 240); run(b, 240); if (!A.done) A.cancel(); run(r, 160); run(b, 160); worst = Math.max(worst, far(r, b)); if (drawn(r, E.VIEWS.iso) !== drawn(b, E.VIEWS.iso)) pic = false; }
  check('a figure that has made one is afterwards as one that never did: its joints and its drawing', worst < 1e-9 && pic, `${worst.toExponential(1)} apart`);
}

console.log('2. the drink');
for (const build of BUILDS) for (const size of [1, 1.6]) {
  const o = { build, size }, tag = `${build} x${size}`;
  { const { r, b } = at('drink', steps('drink', 'lift'), o), d = toMouth(r, 'L'), e = elbow(r, 'L');
    check(`${tag}: lifted, the left hand is before the mouth, within half a head, its elbow out to the side and not behind the shoulder; the head is as it was, the right arm and the legs left alone`, d < .5 && r.J.handL[0] > mouth(r)[0] && e[1] > -.05 && e[0] > 0 && Math.abs(r.headPitch || 0) < .05 && far(r, b, ['elbowR', 'handR', 'shR', ...LEGS]) < 1e-9 && whole(r) < .02, `${f2(d)} head radii; elbow ${e.map(f2).join(', ')}`); }
  { const { r, b } = at('drink', steps('drink', 'swig'), o), d = toMouth(r, 'L'), e = elbow(r, 'L'), up = (r.J.handL[2] - b.J.head[2]) / r.o.headR, wide = -r.J.elbowL[1] / -r.J.shL[1];
    check(`${tag}: at the swig's end the head is tipped back, the hand has gone up with the mouth and is still within half a head of it, and the elbow is out past the shoulder and over half an upper arm above it`, (r.headPitch || 0) > .4 && d < .5 && up > -.1 && wide > 1.04 && e[2] > .5 && r.J.shC[0] < b.J.shC[0] - .2 * r.o.headR && same(arm(r, 'R'), arm(b, 'R')) < 1e-9 && far(r, b, LEGS) < 1e-9 && whole(r) < .02, `head ${f2(r.headPitch)}; hand ${f2(d)} head radii from the mouth, ${f2(up)} over the head's middle; elbow ${f2(wide)} shoulders wide, ${f2(e[2])} up`); }
}
{ const { r, b } = at('drink', steps('drink', 'swig'), {}, {}, { side: 1 }), q = at('drink', steps('drink', 'swig')).r;
  check('with the right hand (side 1) the right arm drinks, the mirror of the left\'s about the head, and the left arm keeps its shape', toMouth(r, 'R') < .5 && Math.abs(r.J.handR[1] - r.J.head[1] + q.J.handL[1] - q.J.head[1]) < 1e-9 && Math.abs(r.J.handR[2] - q.J.handL[2]) < 1e-9 && Math.abs(r.J.elbowR[1] - r.J.head[1] + q.J.elbowL[1] - q.J.head[1]) < 1e-9 && same(arm(r, 'L'), arm(b, 'L')) < 1e-9, f2(toMouth(r, 'R'))); }
{ let m = 0; for (const n of TWO) for (const facing of [0, 1.3, -2.4, Math.PI]) { const a = at(n, 45).r, b = at(n, 45, {}, { facing, x: 40, y: -12 }).r; m = Math.max(m, far(a, b)); }
  check('whichever way it faces and wherever it stands, the pose is the same in its own frame', m < 1e-9, m.toExponential(1)); }
{ // the head turned to a side by the state's lookAt: the lift has no head of its own, so the hand goes to the mouth where it is
  const look = { lookAt: { yaw: .7, pitch: 0 } }, { r } = at('drink', steps('drink', 'lift'), {}, look), d = toMouth(r, 'L'), ahead = at('drink', steps('drink', 'lift')).r;
  check('the head turned to a side as it lifts: the hand goes to the mouth where it now is, not to where it was', Math.abs((r.headYaw || 0) - .7) < .1 && d < .5 && r.J.handL[1] > ahead.J.handL[1] + .3 * r.o.headR, `the head ${f2(r.headYaw)} to its right; the hand ${f2(d)} head radii from the mouth, ${f2((r.J.handL[1] - ahead.J.handL[1]) / r.o.headR)} to the right of where it goes with the head ahead`); }
{ let jump = 0, L = 0; for (const n of TWO) { const { r } = at(n, 0); L = r.o.armUpper + r.o.armLower; let last = r.J.handL; for (let i = 0; i < 200; i++) { run(r, 1); jump = Math.max(jump, dist(r.J.handL, last)); last = r.J.handL; } }
  check('each goes up and comes back with no jump of the hand (never a seventh of an arm in a step)', jump < L / 7, `${f2(jump)} of an arm ${f2(L)} long`); }

console.log('3. the bite');
for (const build of BUILDS) for (const size of [1, 1.6]) {
  const o = { build, size }, tag = `${build} x${size}`;
  { const { r, b } = at('eat', steps('eat', 'bite'), o), d = toMouth(r, 'L'), e = elbow(r, 'L');
    check(`${tag}: at the bite the head has come down to the hand, which is at the mouth within a third of a head; the chest leans to it, the elbow stays under the swig's, the right arm keeps its shape and the legs are left alone`, (r.headPitch || 0) < -.15 && d < .34 && r.J.shC[0] > b.J.shC[0] + .15 * r.o.headR && e[2] < .35 && same(arm(r, 'R'), arm(b, 'R')) < 1e-9 && far(r, b, LEGS) < 1e-9 && whole(r) < .02, `head ${f2(r.headPitch)}; hand ${f2(d)} head radii from the mouth; elbow ${f2(e[2])} up`); }
  { const { r, b } = at('eat', steps('eat', 'chew') - 2, o), h = r.J.handL;
    check(`${tag}: chewing, the hand is down before the chest: under the shoulders, over the hips, ahead of them`, h[2] < r.J.shC[2] && h[2] > r.J.hipC[2] && h[0] > r.J.shC[0] + .2 * (r.o.armUpper + r.o.armLower) && toMouth(r, 'L') > 1 && far(r, b, LEGS) < 1e-9 && whole(r) < .02, `${f2(toMouth(r, 'L'))} head radii from the mouth`); }
}
{ const { r, A } = at('eat', steps('eat', 'bite')); const low0 = r.headPitch, tr = []; while (A.beat !== 'lower' && !A.done) { run(r, 1); if (A.beat === 'chew') tr.push(r.headPitch); }
  const iUp = tr.findIndex(p => p > -.06), iDown = tr.findIndex((p, i) => i > iUp && p < -.15), iUp2 = tr.findIndex((p, i) => i > iDown && p > -.06);
  check('through the chew the head comes up from the bite, nods down once more by a sixth of a radian, and is up again as the hand goes away', low0 < -.15 && iUp > 0 && iDown > iUp && iUp2 > iDown, `the bite ${f2(low0)}; up at step ${iUp} of the chew, down ${f2(Math.min(...tr.slice(iUp)))} at ${iDown}, up at ${iUp2} of ${tr.length}`); }
{ const { r, b } = at('eat', steps('eat', 'bite'), {}, {}, { side: 1 });
  check('with the right hand (side 1) the right arm eats, and the left keeps its shape', toMouth(r, 'R') < .34 && same(arm(r, 'L'), arm(b, 'L')) < 1e-9, f2(toMouth(r, 'R'))); }

console.log('4. the moments');
{
  for (const [n, beat] of [['drink', 'swig'], ['eat', 'bite']]) {
    const r = run(mk(), 60), log = []; let i = 0; const A = r.play(n, { on: { [beat]: () => log.push(i), end: () => log.push('end ' + i) } }); for (i = 1; i <= 220 && !A.done; i++) run(r, 1);
    const first = Math.round(E.ACTIONS[n].beats[0][1] * 120), all = Math.round(secs(n) * 120), d = toMouth(mk(), 'L');
    check(`${n}: on.${beat} is called once, as the hand comes to the mouth (${f2(E.ACTIONS[n].beats[0][1])} s in), and its end once, ${f2(secs(n))} s in, by itself`, log.length === 2 && Math.abs(log[0] - first) <= 1 && log[1] === 'end ' + (i - 1) && Math.abs(i - 1 - all) <= 1 && A.finished, log.join(', ') + `; over at step ${i - 1}` + (d ? '' : ''));
  }
  for (const [n, beat] of [['drink', 'swig'], ['eat', 'bite']]) {
    const r = run(mk(), 60), log = []; const A = r.play(n, { on: { [beat]: () => log.push(beat), end: () => log.push('end') } }); run(r, 15); A.cancel(); run(r, 200);
    check(`${n} cut short before its moment: on.${beat} is never called (the flask is as full, the bread as whole), and the hand goes back down`, !log.includes(beat) && toMouth(r, 'L') > 2 && !A.finished, log.join(', '));
  }
  { const r = run(mk(), 60), log = []; const A = r.play('drink', { on: { swig: () => log.push('swig') } }); run(r, 60); A.cancel(); run(r, 200); check('cut short after its moment: it was called once, and is not called again', log.join() === 'swig'); }
  { const r = run(mk(), 60), log = []; const A = r.play('drink', { on: { swig: () => log.push('first') } }); run(r, 20); const B = r.play('drink', { on: { swig: () => log.push('second') } }); run(r, 150);
    check('played again while it goes on it begins again, as any of its own rank takes its place: the first is over unfinished, its swig never told, and the second\'s is', !!A && !!B && B !== A && A.done && !A.finished && B.finished && log.join() === 'second', log.join()); }
}

console.log('5. beside other actions');
{
  E.ACTIONS.lamp = { beats: [['a', 9]], mask: 'armL', until: null, pose: J => { J.handL = [7, -4, 20]; J.elbowL = [4, -6, 17]; } };
  E.ACTIONS.struck = { beats: [['a', 2]], rank: 'hit', until: null, pose: J => { J.handR = [2, 3, 12]; } };
  { const r = run(mk(), 60), P = r.play('point'), D = r.play('drink'); check('a gesture gives way to it, and does not take its place while it goes on (nor a no: the head is its own)', !!D && P.done && r.play('point') === null && r.play('shrug') === null && r.play('no') === null && !D.done); }
  { const r = run(mk(), 60), L = r.play('lamp'), D = r.play('drink'); run(r, 40); check('a lantern held in the left hand as a gesture gives way to the drink', !!L && !!D && L.done && !D.done && toMouth(r, 'L') < .6); }
  { const r = run(mk(), 60), L = r.play('lamp', { rank: 'move' }), D = r.play('drink'), R = r.play('drink', { rank: 'hit' }); check('a lantern held with a higher rank does not, until the play is given a higher one still', !!L && D === null && !!R && L.done); }
  { const r = run(mk(), 60), D = r.play('drink'); run(r, 10, { attack: E.move('slash', .2) }); check('a blow ends the drink, whose arms it wants', D.done); }
  { const r = run(mk(), 60); r.play('eat'); run(r, 30); run(r, 5, { hurt: 1 }); check('a hit ends a bite', !r.does('eat')); }
  { const r = run(mk(), 60); r.play('struck'); check('and neither begins on a figure that is struck', r.play('drink') === null && r.play('eat') === null); }
}

console.log('6. on bodies');
{
  const map = new E.TileMap({ rows: Array(20).fill('.'.repeat(160)) }), hero = (x = 160) => new E.Mover({ x, y: 160 }), go = (h, n, c = {}) => { for (let i = 0; i < n; i++) h.update(DT, map, c); return h; };
  { const h = go(hero(), 10); let n = 0; const A = h.play('drink', { on: { swig: () => n++ } }), s = h.rigState(); go(h, 150);
    check('a body: its state names the drink and its left hand, the swig is told once, and it is free again 1.16 seconds on', !!A && s.act === 'drink' && s.actSide === -1 && n === 1 && h.doing === null, `${s.act}, side ${s.actSide}; ${n}`); }
  { const h = go(hero(), 10), far2 = run(mk(), 60), near = run(mk(), 60); h.play('eat'); for (let i = 0; i < 50; i++) { h.update(DT, map, {}); far2.update(DT, JSON.parse(JSON.stringify(h.rigState()))); near.update(DT, h.rigState()); }
    check('another screen, given the state alone as text, shows the same figure', far(far2, near) < 1e-9 && toMouth(near, 'L') < .6); }
  { const h = go(hero(), 120, { move: [1, 0] }), v = h.vx; h.play('drink'); go(h, 60, { move: [1, 0] }); check('it walks on under a drink at its own speed', !!h.does('drink') && Math.abs(h.vx - v) < .5 && v > 20, `${f2(v)}, ${f2(h.vx)}`); }
  { const h = go(hero(), 10); let n = 0; h.play('drink', { on: { swig: () => n++ } }); go(h, 12); go(h, 4, { crouch: true }); const ended = !h.does('drink'); go(h, 150); check('a crouch ends it, and before the swig nothing was drunk', ended && n === 0); }
  { const h = go(hero(), 10, { crouch: true }), A = h.play('eat'); go(h, 20, { crouch: true }); check('a crouch held since before it began does not end it: he eats crouched', !!A && !!h.does('eat')); }
  { const h = go(hero(), 10); h.stun = .5; check('a body that is stunned begins neither', h.play('drink') === null && h.play('eat') === null); }
  { const h = go(hero(), 10), A = h.play('drink', { side: 1 }), near = run(mk(), 60); for (let i = 0; i < steps('drink', 'swig'); i++) { h.update(DT, map, {}); near.update(DT, h.rigState()); }
    check('{ side: 1 } on a body: its state has no word of the left hand, and its figure drinks with the right', !!A && A.side === 1 && h.rigState().actSide === undefined && toMouth(near, 'R') < .5 && toMouth(near, 'L') > 2, `${f2(toMouth(near, 'R'))}, ${f2(toMouth(near, 'L'))}`); }
}

console.log('7. what is drawn');
{
  let other = true, same2 = true; const names = [];
  for (const v of Object.keys(E.VIEWS)) for (const n of TWO) { const { r, b, A } = at(n, 45); if (drawn(r, E.VIEWS[v]) === drawn(b, E.VIEWS[v])) { other = false; names.push(v + ' ' + n); } if (!A.done) A.cancel(); run(r, 400); run(b, 400); if (drawn(r, E.VIEWS[v]) !== drawn(b, E.VIEWS[v])) { same2 = false; names.push(v + ' ' + n + ' after'); } }
  check(`in each of the ${Object.keys(E.VIEWS).length} views each of the two draws another figure than the body's own while it shows, and the same once it is over`, other && same2, names.join(', '));
  let bad = 0; for (const build of BUILDS) for (const n of TWO) for (const side of [-1, 1]) { const { r } = at(n, 0, { build }, {}, { side }); for (let i = 0; i < 200; i++) { run(r, 1); if (!Object.values(r.J).every(p => !p || !p.every || p.every(Number.isFinite))) bad++; } }
  check('never a number that is none, on any build, with either hand, at any step of either', bad === 0, String(bad));
  { const a = at('drink', 70).r, b = at('drink', 70).r; check('the same steps, the same figure', JSON.stringify(a.J) === JSON.stringify(b.J)); }
}
check('the engine said nothing in its console through all of it', warns.length === 0, warns.slice(0, 3).join(' | '));

console.log(problems.length ? `\nFAILED: ${problems.length} check(s)\n  ` + problems.join('\n  ') : '\nok: eating and drinking');
process.exit(problems.length ? 1 : 0);
