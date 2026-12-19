// Hand to hand (engine/my-3d2dge.js, section 11h: give, receive, offer and accept, four of the gestures' tables, and
// E.handOver, which plays a pair of them and says the moment the thing changes hands): every case on rigs and bodies
// with no browser, at the engine's own 120 steps a second.
//   1. off until one is played: a state has no new word, and a figure that has made one is afterwards as one that never did
//   2. the four, where each puts the hands, on every build, at any size, with either hand
//   3. two who look at one another reach toward one another, and their hands meet an arm and a half apart
//   4. E.handOver: the moment, once, while the giver's hand is out; with both arms; and when either cannot start
//   5. cut short: before the moment the thing stays the giver's, after it the taker has it
//   6. beside other actions: the other arm's, a gesture's, a blow's, a hit's
//   7. on bodies: their state's words, another screen's figure, the walk under it, a body that is busy
//   8. what is drawn: other than the body's own in every view while one shows, and the same as it once it is over
// Usage: node tools/moves/handover.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load('full', { modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail !== undefined && detail !== '' ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, S = { x: 0, y: 0, z: 0, vx: 0, vy: 0, facing: 0 }, FOUR = ['give', 'receive', 'offer', 'accept'], BUILDS = ['heroic', 'chibi', 'bulky', 'skeleton'];
const f2 = v => (+v).toFixed(2), sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], len = v => Math.hypot(v[0], v[1], v[2]), dist = (a, b) => len(sub(a, b));
const mk = o => new E.Humanoid(Object.assign({ build: 'heroic', seed: 7 }, o));
const run = (r, n, s = {}) => { for (let i = 0; i < n; i++) r.update(DT, Object.assign({}, S, typeof s === 'function' ? s(i) : s)); return r; };
const far = (a, b, K = Object.keys(a.J)) => Math.max(...K.map(k => a.J[k] && b.J[k] ? dist(a.J[k], b.J[k]) : 0));
const LEGS = ['hipC', 'hipL', 'hipR', 'kneeL', 'kneeR', 'footL', 'footR'], armOf = r => r.o.armUpper + r.o.armLower;
const whole = r => Math.max(...[['shL', 'elbowL', r.o.armUpper], ['elbowL', 'handL', r.o.armLower], ['shR', 'elbowR', r.o.armUpper], ['elbowR', 'handR', r.o.armLower]].map(([a, b, l]) => Math.abs(dist(r.J[a], r.J[b]) - l)));
// a figure that stood half a second, played one and is n steps into it (and one beside it that played nothing)
const at = (name, n, o = {}, s = {}, po = {}) => { const r = run(mk(o), 60, s), b = run(mk(o), 60 + n, s), A = r.play(name, po); run(r, n, s); return { r, b, A }; };
// a hand from its own shoulder, in arm lengths: [ahead, out to its own side, up]
const hand = (r, n) => { const d = sub(r.J['hand' + n], r.J['sh' + n]), L = armOf(r); return [d[0] / L, d[1] / L * (n === 'L' ? -1 : 1), d[2] / L]; };
const pen = () => { const calls = [], st = {}; return new Proxy(st, { get: (t, k) => k === 'calls' ? calls : k in t ? t[k] : (...a) => { calls.push({ k, a, c: t.fillStyle }); } }); };
const drawn = (rig, view) => { const g = pen(); rig.draw(g, 200, 200, view); return g.calls.map(c => c.k + '(' + c.a.map(v => typeof v === 'number' ? +v.toFixed(3) : v).join(',') + ')' + c.c).join(';'); };
const secs = n => E.ACTIONS[n].beats.reduce((a, b) => a + b[1], 0);

console.log('1. off until one is played');
{
  const map = new E.TileMap({ rows: Array(20).fill('.'.repeat(60)) }), h = new E.Mover({ x: 160, y: 160 }); for (let i = 0; i < 30; i++) h.update(DT, map, {});
  check('a body that plays none says no word of one', !Object.keys(h.rigState()).some(k => /^act/.test(k)) && h.doing === null);
  check('the engine has the four, as tables and as actions of the rank work, and E.handOver', FOUR.every(n => E.GESTURES[n] && E.ACTIONS[n] && E.ACTIONS[n].rank === 'work' && typeof E.ACTIONS[n].pose === 'function') && typeof E.handOver === 'function', FOUR.map(n => n + ' ' + f2(secs(n))).join(', '));
  let worst = 0, pic = true;
  for (const n of FOUR) { const { r, b, A } = at(n, 0); run(r, 200); run(b, 200); if (!A.done) A.cancel(); run(r, 120); run(b, 120); worst = Math.max(worst, far(r, b)); if (drawn(r, E.VIEWS.iso) !== drawn(b, E.VIEWS.iso)) pic = false; }
  check('a figure that has made one is afterwards as one that never did: its joints and its drawing', worst < 1e-9 && pic, `${worst.toExponential(1)} apart`);
}

console.log('2. the four, where each goes');
for (const build of BUILDS) for (const size of [1, 1.6]) {
  const o = { build, size }, tag = `${build} x${size}`;
  { const { r, b } = at('give', 50, o), h = hand(r, 'R');
    check(`${tag}: give holds the right hand out ahead, four fifths of an arm, a third of one in toward the chest's middle and a little under the shoulder, the left arm and the legs left alone`, Math.abs(h[0] - .8) < .02 && Math.abs(h[1] + .33) < .02 && Math.abs(h[2] + .1) < .02 && r.J.handR[2] > r.J.hipC[2] && far(r, b, ['elbowL', 'handL', ...LEGS, 'head', 'shL', 'shR']) < 1e-9 && whole(r) < .02, h.map(f2).join(', ')); }
  { const { r, b, A } = at('receive', 40, o), h = hand(r, 'R'), beat = A.beat; run(r, 44); run(b, 44); const d = hand(r, 'R'), beat2 = A.beat;
    check(`${tag}: receive has the hand out as far as give's while it takes, then draws it in to the chest`, beat === 'take' && Math.abs(h[0] - .8) < .02 && beat2 === 'draw' && d[0] < .36 && d[0] > .2 && d[1] < -.15 && r.J.handR[2] > r.J.hipC[2] && r.J.handR[2] < r.J.shR[2] && far(r, b, ['elbowL', 'handL', ...LEGS]) < 1e-9 && whole(r) < .02, `out ${f2(h[0])}, in ${d.map(f2).join(', ')}`); }
  { const { r, b } = at('offer', 60, o), R = hand(r, 'R'), L = hand(r, 'L');
    check(`${tag}: offer holds both hands out ahead, the same on either side, the chest leant to it, the legs left alone`, Math.abs(R[0] - .72) < .02 && Math.abs(R[0] - L[0]) < 1e-6 && Math.abs(R[1] - L[1]) < 1e-6 && Math.abs(R[2] - L[2]) < 1e-6 && r.J.shC[0] > b.J.shC[0] + .5 && far(r, b, LEGS) < 1e-9 && whole(r) < .02, R.map(f2).join(', ')); }
  { const { r, b, A } = at('accept', 104, o), R = hand(r, 'R'), L = hand(r, 'L');
    check(`${tag}: accept draws both hands in to the belly, under the chest and over the hips`, A.beat === 'draw' && R[0] < .4 && R[0] > .25 && Math.abs(R[0] - L[0]) < 1e-6 && r.J.handR[2] < r.J.shC[2] - .2 * armOf(r) && r.J.handR[2] > r.J.hipC[2] - 1e-9 && far(r, b, LEGS) < 1e-9 && whole(r) < .02, R.map(f2).join(', ')); }
}
{ const { r, b } = at('give', 50, {}, {}, { side: -1 }), h = hand(r, 'L'), q = at('receive', 40, {}, {}, { side: -1 }), h2 = hand(q.r, 'L');
  check('with the left hand (side -1) the left arm gives and receives, and the right is left alone', Math.abs(h[0] - .8) < .02 && Math.abs(h[1] + .33) < .02 && Math.abs(h2[0] - .8) < .02 && far(r, b, ['elbowR', 'handR']) < 1e-9 && far(q.r, q.b, ['elbowR', 'handR']) < 1e-9, h.map(f2).join(', ')); }
{ let m = 0; for (const n of FOUR) for (const facing of [0, 1.3, -2.4, Math.PI]) { const a = at(n, 45).r, b = at(n, 45, {}, { facing, x: 40, y: -12 }).r; m = Math.max(m, far(a, b)); }
  check('whichever way it faces and wherever it stands, the pose is the same in its own frame', m < 1e-9, m.toExponential(1)); }
{ let jump = 0; for (const n of FOUR) { const { r } = at(n, 0); let last = r.J.handR; for (let i = 0; i < 200; i++) { run(r, 1); jump = Math.max(jump, dist(r.J.handR, last)); last = r.J.handR; } }
  check('each goes out and comes back with no jump of the hand', jump < 1.5, f2(jump)); }

console.log('3. two who look at one another');
{
  // a figure's joint in the world: it stands at (x, y) facing f
  const world = (r, s, k) => { const p = r.J[k], c = Math.cos(s.facing), n = Math.sin(s.facing); return [s.x + p[0] * c - p[1] * n, s.y + p[0] * n + p[1] * c, p[2]]; };
  const pair = (gap, names, sides, size2 = 1, off = 0) => {
    const a = mk(), b = mk({ size: size2 }), L = armOf(a), sa = { x: 0, y: 0, z: 0, vx: 0, vy: 0, facing: 0 }, sb = { x: gap * L, y: off * L, z: 0, vx: 0, vy: 0, facing: Math.PI };
    const st = (me, other, r) => Object.assign({}, me, { lookAt: { x: other.x, y: other.y, z: 0, h: 26 * (r === a ? size2 : 1) } });
    for (let i = 0; i < 60; i++) { a.update(DT, st(sa, sb, a)); b.update(DT, st(sb, sa, b)); }
    a.play(names[0], { side: sides[0] }); b.play(names[1], { side: sides[1] });
    for (let i = 0; i < 40; i++) { a.update(DT, st(sa, sb, a)); b.update(DT, st(sb, sa, b)); }
    const ka = 'hand' + (sides[0] < 0 ? 'L' : 'R'), kb = 'hand' + (sides[1] < 0 ? 'L' : 'R');
    return { d: dist(world(a, sa, ka), world(b, sb, kb)) / L, a, b, L };
  };
  { const p = pair(1.45, ['give', 'receive'], [1, 1]); check('face to face an arm and a half apart, the giver\'s right hand and the taker\'s right are within a sixth of an arm of one another as it is taken', p.d < .167, `${f2(p.d)} of an arm`); }
  { const p = pair(1.45, ['give', 'receive'], [1, -1]); check('and the taker\'s left hand meets it as near', p.d < .167, `${f2(p.d)} of an arm`); }
  { const p = pair(1.45, ['give', 'receive'], [1, 1], 1, .5), q = pair(1.45, ['give', 'receive'], [1, 1], 1, 0); check('the taker half an arm to one side: each looks at the other, and the arms turn with the heads', Math.abs(p.a.headYaw) > .2 && p.d < q.d + .35, `${f2(p.d)} of an arm, the head turned ${f2(p.a.headYaw)}`); }
  { const p = pair(3, ['give', 'receive'], [1, 1]); check('three arms apart the hands do not meet: standing them close is the game\'s', p.d > 1.2, `${f2(p.d)} of an arm`); }
  { const p = pair(1.5, ['offer', 'accept'], [1, 1]); const w = (r, s, k) => world(r, s, k); check('offer and accept: all four hands out toward one another', p.a.J.handR[0] > .6 * p.L && p.a.J.handL[0] > .6 * p.L && p.b.J.handR[0] > .6 * p.L && p.b.J.handL[0] > .6 * p.L); }
}

console.log('4. E.handOver: the moment');
{
  const two = () => [run(mk(), 60), run(mk(), 60)];
  { const [a, b] = two(); let at = -1, n = 0, beat = '', out = 0, got = null; const P = E.handOver(a, b, { pass: (A, B) => { n++; got = [A.name, B.name]; } }); for (let i = 1; i <= 160; i++) { const was = n; run(a, 1); run(b, 1); if (n > was) { at = i; beat = P[0].beat; out = hand(a, 'R')[0]; } }
    check('it plays give on one and receive on the other and calls pass once, a quarter of a second in, while the giver\'s hand is held out', !!P && P[0].name === 'give' && P[1].name === 'receive' && n === 1 && Math.abs(at - 30) <= 1 && beat === 'hold' && out > .78, `${n} call(s), step ${at}, the giver in "${beat}" with its hand ${f2(out)} of an arm out; given ${got}`);
    check('and both are over by themselves, give in under a second, receive too', P[0].done && P[1].done && P[0].finished && P[1].finished && secs('give') < 1 && secs('receive') < 1); }
  { const [a, b] = two(); let at = -1, out = 0, beat = ''; const P = E.handOver(a, b, { arms: true, pass: () => { at = 0; } }); for (let i = 1; i <= 200 && at <= 0; i++) { run(a, 1); run(b, 1); if (at === 0) { at = i; out = hand(a, 'R')[0]; beat = P[0].beat; } }
    check('with arms: true it is offer and accept, and the moment is a third of a second in, the giver\'s arms held out', P[0].name === 'offer' && P[1].name === 'accept' && Math.abs(at - 42) <= 1 && beat === 'hold' && out > .7, `step ${at}, "${beat}", ${f2(out)}`); }
  { const [a, b] = two(); const P = E.handOver(a, b, { side: -1, takerSide: -1 }); run(a, 30); run(b, 30); check('side and takerSide choose each one\'s hand', P[0].side === -1 && P[1].side === -1 && hand(a, 'L')[0] > .7 && hand(b, 'L')[0] > .7 && hand(a, 'R')[0] < .2); }
  { const [a, b] = two(); const P = E.handOver(a, b); run(a, 120); run(b, 120); check('with no pass it only plays the pair', !!P && P[0].done && P[1].done); }
  E.ACTIONS.struck = { beats: [['a', 2]], rank: 'hit', until: null, pose: J => { J.handR = [2, 3, 12]; } };
  { const [a, b] = two(); b.play('struck'); let n = 0; const P = E.handOver(a, b, { pass: () => n++ }); run(a, 60); run(b, 60); check('the taker cannot start (something of a higher rank has it): null, the giver plays nothing, and pass is never called', P === null && a.does('give') === null && hand(a, 'R')[0] < .2 && n === 0); }
  { const [a, b] = two(); a.play('struck'); let n = 0; const P = E.handOver(a, b, { pass: () => n++ }); run(a, 60); run(b, 60); check('the giver cannot start: null, and the taker plays nothing', P === null && b.does('receive') === null && n === 0); }
}

console.log('5. cut short');
{
  const two = () => [run(mk(), 60), run(mk(), 60)];
  { const [a, b] = two(); let n = 0; const P = E.handOver(a, b, { pass: () => n++ }); run(a, 10); run(b, 10); P[0].cancel(); run(a, 120); run(b, 120); check('the giver cut short before the moment: pass is never called, though the taker\'s hand goes out and back', n === 0 && P[1].done); }
  { const [a, b] = two(); let n = 0; const P = E.handOver(a, b, { pass: () => n++ }); run(a, 10); run(b, 10); P[1].cancel(); run(a, 120); run(b, 120); check('the taker cut short before the moment: pass is never called, and the give goes back by itself', n === 0 && P[0].done && P[0].finished); }
  { const [a, b] = two(); let n = 0; const P = E.handOver(a, b, { pass: () => n++ }); run(a, 44); run(b, 44); P[0].cancel(); P[1].cancel(); run(a, 100); run(b, 100); check('either cut short after the moment: it was called once, and is not called again', n === 1); }
  { const [a, b] = two(); let n = 0; E.handOver(a, b, { pass: () => n++ }); run(a, 10); run(b, 10); run(a, 5, { hurt: 1 }); run(b, 120); check('a hit on the giver before the moment ends its give, and the thing stays its own', n === 0 && a.does('give') === null); }
}

console.log('6. beside other actions');
{
  E.ACTIONS.lamp = { beats: [['a', 9]], mask: 'armL', until: null, pose: J => { J.handL = [7, -4, 20]; J.elbowL = [4, -6, 17]; } };
  { const r = run(mk(), 60), L = r.play('lamp'), G = r.play('give'); run(r, 40); check('a lantern in the left hand stays while the right gives', !!L && !!G && !L.done && !G.done && r.J.handL[0] > 5 && hand(r, 'R')[0] > .7); }
  { const r = run(mk(), 60), L = r.play('lamp'), O = r.play('offer'); check('offer wants both arms: it takes the lantern\'s place, work for work', !!O && L.done); }
  { const r = run(mk(), 60), P = r.play('point'), G = r.play('give'); check('a gesture gives way to it, and does not take its place', !!G && P.done && r.play('point') === null && r.play('shrug') === null); }
  { const r = run(mk(), 60), G = r.play('give'), N = r.play('no'); run(r, 20); check('a no goes on beside it: the head is not its own', !!N && !G.done && !N.done); }
  { const r = run(mk(), 60), G = r.play('give'); run(r, 10, { attack: E.move('slash', .2) }); check('a blow ends the give, whose hand it wants', G.done); }
  { const r = run(mk(), 60); r.play('accept'); run(r, 30); run(r, 5, { hurt: 1 }); check('a hit ends accept', !r.does('accept')); }
}

console.log('7. on bodies');
{
  const map = new E.TileMap({ rows: Array(20).fill('.'.repeat(160)) }), hero = (x = 160) => new E.Mover({ x, y: 160 }), go = (h, n, c = {}) => { for (let i = 0; i < n; i++) h.update(DT, map, c); return h; };
  { const a = go(hero(), 10), b = go(hero(178), 10); let n = 0; const P = E.handOver(a, b, { pass: () => n++ }), sa = a.rigState(), sb = b.rigState(); for (let i = 0; i < 120; i++) { a.update(DT, map, {}); b.update(DT, map, {}); }
    check('two bodies: each state names its own, pass is called once, and both are free again a second on', !!P && sa.act === 'give' && sb.act === 'receive' && n === 1 && a.doing === null && b.doing === null, `${sa.act}, ${sb.act}; ${n}`); }
  { const h = go(hero(), 10), far2 = run(mk(), 60), near = run(mk(), 60); h.play('offer'); for (let i = 0; i < 50; i++) { h.update(DT, map, {}); far2.update(DT, JSON.parse(JSON.stringify(h.rigState()))); near.update(DT, h.rigState()); }
    check('another screen, given the state alone as text, shows the same figure', far(far2, near) < 1e-9 && hand(near, 'R')[0] > .6); }
  { const h = go(hero(), 120, { move: [1, 0] }), v = h.vx; h.play('give'); go(h, 40, { move: [1, 0] }); check('it walks on under a give at its own speed: handing a thing over in passing is the game\'s to allow', !!h.does('give') && Math.abs(h.vx - v) < .5, `${f2(v)}, ${f2(h.vx)}`); }
  { const a = go(hero(), 10), b = go(hero(178), 10); b.stun = .5; let n = 0; const P = E.handOver(a, b, { pass: () => n++ }); go(a, 60); check('a taker that is stunned cannot take: null, and the giver\'s hand stays down', P === null && a.doing === null && n === 0); }
  { const a = go(hero(), 10), r = run(mk(), 30), b = go(hero(178), 10); let n = 0; const P = E.handOver(a, r, { pass: () => n++ }); for (let i = 0; i < 60; i++) { a.update(DT, map, {}); run(r, 1); } check('a body gives to a figure that has no body (a villager drawn by the game): the same call', !!P && n === 1); }
}

console.log('8. what is drawn');
{
  let other = true, same = true; const names = [];
  for (const v of Object.keys(E.VIEWS)) for (const n of FOUR) { const { r, b, A } = at(n, 45); if (drawn(r, E.VIEWS[v]) === drawn(b, E.VIEWS[v])) { other = false; names.push(v + ' ' + n); } if (!A.done) A.cancel(); run(r, 400); run(b, 400); if (drawn(r, E.VIEWS[v]) !== drawn(b, E.VIEWS[v])) { same = false; names.push(v + ' ' + n + ' after'); } }
  check(`in each of the ${Object.keys(E.VIEWS).length} views each of the four draws another figure than the body's own while it shows, and the same once it is over`, other && same, names.join(', '));
  let bad = 0; for (const build of BUILDS) for (const n of FOUR) { const { r } = at(n, 0, { build }); for (let i = 0; i < 200; i++) { run(r, 1); if (!Object.values(r.J).every(p => !p || !p.every || p.every(Number.isFinite))) bad++; } }
  check('never a number that is none, on any build, at any step of any of them', bad === 0, String(bad));
  { const a = at('accept', 70).r, b = at('accept', 70).r; check('the same steps, the same figure', JSON.stringify(a.J) === JSON.stringify(b.J)); }
}
check('the engine said nothing in its console through all of it', warns.length === 0, warns.slice(0, 3).join(' | '));

console.log(problems.length ? `\nFAILED: ${problems.length} check(s)\n  ` + problems.join('\n  ') : '\nok: hand to hand');
process.exit(problems.length ? 1 : 0);
