// Reading and examining (engine/my-3d2dge.js, section 19w: two more of the gestures' tables of section 11f, each played
// as an action of section 11c): every case on a figure or a body with no browser, at the engine's own 120 steps a second.
//   1. off until one is played: the two tables are there, a body that plays neither says no word, and a figure that
//      has played one is afterwards as one that never did
//   2. read, where it goes: both hands out before the chest, under the shoulders and wide of them, the chest bent over
//      it and the head down, the legs left alone, on every build and at any size
//   3. read, how it goes: its eyes go down the page once, then it holds until it is let go; let go, it is the body's
//      own again
//   4. examine, where it goes: the side's hand up before the chin, in to the body's middle, the head down to it; the
//      other arm and the legs left alone; with either hand
//   5. examine, how it goes: through the turn the hand rocks and the head goes with it; over in 1.95 s
//   6. on a body: its state's words, another screen's figure, the walk under it at half its speed, and what lets go:
//      a jump, a crouch, a hit, a move; a gesture does not take its place
//   7. every joint stays a number, both through, on every build
//   8. sweeping (C3): both hands on one handle (the line through them its shaft), the left over the right, its head on the floor
//      before him going to one side and the other over and over, the legs his
//      own, on every build; on a body on the walk at half its speed until let go; a jump lets go of it
// Usage: node tools/moves/read-examine.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load({ modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail !== undefined && detail !== '' ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, S = { x: 0, y: 0, z: 0, vx: 0, vy: 0, facing: 0 }, BUILDS = ['heroic', 'chibi', 'bulky', 'skeleton'];
const f2 = v => (+v).toFixed(2), sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], len = v => Math.hypot(v[0], v[1], v[2]), dist = (a, b) => len(sub(a, b));
const mk = o => new E.Humanoid(Object.assign({ build: 'heroic', seed: 7 }, o));
const run = (r, n, s = {}) => { for (let i = 0; i < n; i++) r.update(DT, Object.assign({}, S, typeof s === 'function' ? s(i) : s)); return r; };
const far = (a, b, K = Object.keys(a.J)) => Math.max(...K.map(k => a.J[k] && b.J[k] ? dist(a.J[k], b.J[k]) : 0));
const LEGS = ['hipC', 'hipL', 'hipR', 'kneeL', 'kneeR', 'footL', 'footR'], num = r => Object.values(r.J).every(p => !p || !p.every || p.every(Number.isFinite));
// both arms at their own lengths
const whole = r => Math.max(...[['shL', 'elbowL', r.o.armUpper], ['elbowL', 'handL', r.o.armLower], ['shR', 'elbowR', r.o.armUpper], ['elbowR', 'handR', r.o.armLower]].map(([a, b, l]) => Math.abs(dist(r.J[a], r.J[b]) - l)));
// a figure that stood half a second, played one and is n steps into it (and one beside it that played nothing)
const at = (name, n, o = {}, po = {}) => { const r = run(mk(o), 60), b = run(mk(o), 60 + n), A = r.play(name, po); run(r, n); return { r, b, A }; };
const ground = () => new E.TileMap({ rows: Array(20).fill('.'.repeat(60)) });

console.log('1. off until one is played');
{
  const h = new E.Mover({ x: 160, y: 160 }), map = ground(); for (let i = 0; i < 30; i++) h.update(DT, map, {});
  check('the engine has the two, as tables and as actions of the rank work, of the upper body', ['read', 'examine'].every(n => E.GESTURES[n] && E.ACTIONS[n] && E.ACTIONS[n].rank === 'work' && E.ACTIONS[n].mask === 'upper' && typeof E.ACTIONS[n].pose === 'function') && E.ACTIONS.read.stay === true && !E.ACTIONS.examine.stay);
  check('a body that plays neither says no word of one', !Object.keys(h.rigState()).some(k => /^act/.test(k)) && h.doing === null);
  let worst = 0, head = 0;
  for (const n of ['read', 'examine']) { const { r, b, A } = at(n, 0); run(r, 420); run(b, 420); if (!A.done) A.cancel(); run(r, 120); run(b, 120); worst = Math.max(worst, far(r, b)); head = Math.max(head, Math.abs(r.headYaw || 0), Math.abs(r.headPitch || 0)); }
  check('a figure that has played one is afterwards as one that never did: its joints and its head', worst < 1e-9 && head < 1e-6, `${worst.toExponential(1)} apart, the head ${f2(head)}`);
}

console.log('2. read, where it goes');
for (const build of BUILDS) for (const size of [1, 1.6]) {
  const { r, b } = at('read', 90, { build, size }), L = r.o.armUpper + r.o.armLower, R = sub(r.J.handR, r.J.shR), Lf = sub(r.J.handL, r.J.shL), tag = `${build} x${size}`;
  check(`${tag}: both hands are out before the chest, under the shoulders and wide of them, as a mirror`, R[0] > .4 * L && Lf[0] > .4 * L && R[2] < 0 && R[2] > -.4 * L && R[1] > .1 * L && Lf[1] < -.1 * L && Math.abs(R[0] - Lf[0]) < 1e-6 && Math.abs(R[1] + Lf[1]) < 1e-6 && Math.abs(R[2] - Lf[2]) < 1e-6 && whole(r) < .02, `each hand ${f2(R[0] / L)} of an arm ahead, ${f2(R[1] / L)} out, ${f2(-R[2] / L)} down`);
  check(`${tag}: the elbows are down, the chest bent over it and the head down to it, the legs left alone`, r.J.elbowR[2] < r.J.handR[2] && r.J.elbowL[2] < r.J.handL[2] && r.J.shC[0] > b.J.shC[0] + .3 * r.o.headR && r.headPitch < -.5 && far(r, b, LEGS) < 1e-9, `the head ${f2(r.headPitch)}`);
}
{ let m = 0; for (const n of ['read', 'examine']) for (const facing of [1.3, -2.4, Math.PI]) { const a = at(n, 70).r, b2 = run(mk(), 60, { facing, x: 40, y: -12 }); b2.play(n); run(b2, 70, { facing, x: 40, y: -12 }); m = Math.max(m, far(a, b2)); }
  check('whichever way it faces and wherever it stands, the pose is the same in its own frame', m < 1e-9, m.toExponential(1)); }

console.log('3. read, how it goes');
{
  const { r, b, A } = at('read', 0); const yaw = [], pit = []; for (let i = 0; i < 480; i++) { run(r, 1); run(b, 1); yaw.push(r.headYaw); pit.push(r.headPitch); }
  const hi = Math.max(...yaw.slice(36, 330)), lo = Math.min(...yaw.slice(36, 330));
  check('its eyes go down the page once: the head to one side and the other, kept down', hi > .1 && lo < -.1 && pit.slice(60, 480).every(p => p < -.5), `${f2(hi)} and ${f2(lo)}`);
  check('then it holds: four seconds on it still reads, its head still', !A.done && Math.abs(yaw[479]) < .001 && Math.abs(yaw[479] - yaw[440]) < 1e-4 && far(r, b, ['handL', 'handR']) > 3);
  A.cancel(); run(r, 90); run(b, 90);
  check('let go, it is the body\'s own again', A.done && far(r, b) < 1e-6 && Math.abs(r.headPitch) < 1e-3, far(r, b).toExponential(1));
}

console.log('4. examine, where it goes');
for (const build of BUILDS) for (const size of [1, 1.6]) {
  const { r, b } = at('examine', 40, { build, size }), L = r.o.armUpper + r.o.armLower, R = sub(r.J.handR, r.J.shR), tag = `${build} x${size}`;
  check(`${tag}: the right hand is up before the chin, in toward the body's middle, the elbow down`, R[0] > .35 * L && R[0] < .65 * L && R[2] > 0 && r.J.handR[2] < r.J.head[2] + r.o.headR && R[1] < -.15 * L && r.J.handR[1] > r.J.shC[1] - .1 * L && r.J.elbowR[2] < r.J.handR[2] && whole(r) < .02, `${f2(R[0] / L)} of an arm ahead, ${f2(R[2] / L)} up, ${f2(-R[1] / L)} in`);
  check(`${tag}: the head is down to it; the other arm and the legs are left alone`, Math.abs(r.headYaw) < .03 && r.headPitch < -.08 && far(r, b, ['elbowL', 'handL', ...LEGS]) < 1e-9, `the head ${f2(r.headYaw)}, ${f2(r.headPitch)}`);
}
{ const a = at('examine', 40).r, l = at('examine', 40, {}, { side: -1 }).r, c = a.J.shC[1];
  check('with the left hand it is the mirror of it', Math.abs(a.J.handR[0] - l.J.handL[0]) < .05 && Math.abs((a.J.handR[1] - c) + (l.J.handL[1] - c)) < .05 && Math.abs(a.J.handR[2] - l.J.handL[2]) < .05 && Math.abs(a.headYaw + l.headYaw) < .03 && Math.abs(a.headPitch - l.headPitch) < .01 && far(a, l, ['kneeL', 'kneeR', 'footL', 'footR']) < 1e-9, `the right hand ${a.J.handR.map(f2)}, the left ${l.J.handL.map(f2)}`); }

console.log('5. examine, how it goes');
{
  const { r, b, A } = at('examine', 0); const H = [], Y = []; let doneAt = -1; for (let i = 0; i < 300; i++) { run(r, 1); run(b, 1); H.push(r.J.handR.slice()); Y.push(r.headYaw); if (doneAt < 0 && A.done) doneAt = i; }
  const turn = H.slice(40, 190), span = Math.max(...turn.map(p => p[1])) - Math.min(...turn.map(p => p[1])), yspan = Math.max(...Y.slice(40, 190)) - Math.min(...Y.slice(40, 190));
  let flips = 0; for (let i = 41, s = 0; i < 190; i++) { const d = Math.sign(H[i][1] - H[i - 1][1]); if (d && s && d !== s) flips++; if (d) s = d; }
  check('through the turn the hand rocks, one way and the other, twice, and the head goes with it', span > .1 * (r.o.armUpper + r.o.armLower) && flips >= 3 && flips <= 5 && yspan > .12, `${f2(span)} from side to side, ${flips} turns of it, the head ${f2(yspan)}`);
  check('it is over in 1.95 s, and the figure is as it was', doneAt >= 232 && doneAt <= 236 && far(r, b) < 1e-6, `${((doneAt + 1) / 120).toFixed(2)} s`);
}

console.log('6. on a body');
{
  const map = ground(), mkB = () => { const h = new E.Mover({ x: 160, y: 160 }); for (let i = 0; i < 30; i++) h.update(DT, map, {}); return h; };
  { const h = mkB(), A = h.play('read'); for (let i = 0; i < 60; i++) h.update(DT, map, {}); const rs = h.rigState(), far2 = mk(), own = mk(); for (let i = 0; i < 90; i++) { h.update(DT, map, {}); far2.update(DT, h.rigState()); own.update(DT, Object.assign({}, h.rigState(), { act: undefined, actN: undefined })); }
    check('its state says what it does, and a figure on another screen, given that state, reads too', !!A && rs.act === 'read' && 'actN' in rs && h.doing === A && far2.J.handR[0] > own.J.handR[0] + 3 && far2.headPitch < -.5, `act ${rs.act}`); }
  { const h = mkB(), free = mkB(); h.play('read'); let v = 0, v0 = 0; for (let i = 0; i < 120; i++) { h.update(DT, map, { move: [1, 0] }); free.update(DT, map, { move: [1, 0] }); } v = Math.hypot(h.vx, h.vy); v0 = Math.hypot(free.vx, free.vy); const still = !!h.doing; h.doing.cancel(); for (let i = 0; i < 60; i++) h.update(DT, map, { move: [1, 0] });
    check('it reads on the walk, at half its speed, and at its own again once it is let go', still && Math.abs(v - v0 * .5) < .5 && Math.abs(Math.hypot(h.vx, h.vy) - v0) < .5, `${f2(v)} of ${f2(v0)}`); }
  { const h = mkB(); h.play('read'); for (let i = 0; i < 40; i++) h.update(DT, map, {}); const was = !!h.doing; h.update(DT, map, { jumpPressed: true, jump: true }); for (let i = 0; i < 5; i++) h.update(DT, map, { jump: true }); check('a jump lets go of it', was && !h.doing && !h.onGround); }
  { const h = mkB(); h.play('examine'); for (let i = 0; i < 40; i++) h.update(DT, map, {}); const was = !!h.doing; for (let i = 0; i < 6; i++) h.update(DT, map, { crouch: true, crouchPressed: i === 0 }); check('a crouch lets go of it', was && !h.doing); }
  { const h = mkB(); h.play('read'); for (let i = 0; i < 40; i++) h.update(DT, map, {}); const was = !!h.doing; h.knock({ x: 100, y: 160 }); h.update(DT, map, {}); check('a hit ends it', was && !h.doing); }
  { const h = mkB(), A = h.play('read'); for (let i = 0; i < 40; i++) h.update(DT, map, {}); const g = h.play('shrug'), stillA = h.doing === A; const mv = h.play('roll'); h.update(DT, map, {});
    check('a gesture does not take its place; a move does', g === null && stillA && !!mv && h.doing !== A && A.done); }
  { const h = mkB(), A = h.play('shrug'); for (let i = 0; i < 10; i++) h.update(DT, map, {}); const R = h.play('examine'); check('and it takes a gesture\'s place', !!A && !!R && h.doing === R); }
}

console.log('7. every joint stays a number');
{
  let ok = true, n = 0; for (const build of BUILDS) for (const name of ['read', 'examine']) for (const side of [1, -1]) { const r = run(mk({ build }), 30); r.play(name, { side }); for (let i = 0; i < 330; i++) { run(r, 1, { vx: i > 100 && i < 200 ? 60 : 0 }); if (!num(r) || !Number.isFinite(r.headYaw || 0) || !Number.isFinite(r.headPitch || 0) || whole(r) > .05) ok = false; n++; } }
  check('both through, with either hand, standing and on the walk, on every build: every joint a number and every arm its own length', ok, `${n} steps`);
}

console.log('8. sweeping (C3)');
{
  check('the table is there, of the rank work, looped', !!E.GESTURES.sweep && E.ACTIONS.sweep && E.ACTIONS.sweep.rank === 'work' && E.ACTIONS.sweep.loop === true);
  // the broom: its shaft the line through both hands, the left over the right, and its head where that line meets the floor (the figure's own frame: forward, right, up)
  const broom = r => { const L = r.J.handL, R = r.J.handR, dz = L[2] - R[2]; if (!(dz > .5)) return null; const k = R[2] / dz; return [R[0] + (R[0] - L[0]) * k, R[1] + (R[1] - L[1]) * k]; };
  for (const build of BUILDS) { const { r, b } = at('sweep', 40, { build }); let gap = 0, side = [], ahead = [99, -99], off = 0, legs = 0, bad = 0; for (let i = 0; i < 360; i++) { run(r, 1); run(b, 1); const L = r.J.handL, R = r.J.handR, h = broom(r); if (i > 120) gap = Math.max(gap, dist(L, R)); if (i > 60) { if (!h) off++; else { side.push(h[1] - r.J.hipC[1]); ahead = [Math.min(ahead[0], h[0]), Math.max(ahead[1], h[0])]; } } legs = Math.max(legs, far(r, b, LEGS)); bad = Math.max(bad, whole(r)); }
    const sw = Math.max(...side) - Math.min(...side), turns = side.reduce((n, v, i) => n + (i > 1 && (side[i - 1] - side[i - 2]) * (v - side[i - 1]) < 0 ? 1 : 0), 0), sz = r.o.size || 1;
    check(`${build}: both hands on one handle, the left over the right, its head on the floor before him going to one side and the other, over and over; the legs its own`, !off && ahead[0] > 4 * sz && ahead[1] < 20 * sz && Math.max(...side.map(Math.abs)) < 12 * sz && gap < r.o.armLower * 1.5 && sw > 5 * sz && turns >= 5 && legs < 1e-6 && bad < .05, `the broom's head ${f2(ahead[0])} to ${f2(ahead[1])} ahead, ${f2(Math.min(...side))} to ${f2(Math.max(...side))} to the side, ${turns} turns; the hands ${f2(gap)} apart at the most (a forearm ${f2(r.o.armLower)})${off ? `, ${off} steps level` : ''}; legs ${legs.toExponential(1)}, arms off ${bad.toExponential(1)}`); }
  { const { r } = at('sweep', 40); let over = 0, n = 0, along = 0; for (let i = 0; i < 360; i++) { run(r, 1); if (i < 60) continue; n++; if (r.J.handL[2] > r.J.handR[2]) over++; const h = broom(r), side = h ? h[1] - r.J.hipC[1] : 0; if (Math.abs(side) > 1 && Math.sign(side) === Math.sign(r.headYaw || 0)) along++; }
    check('the left hand over the right all through, and the head turned the way the broom goes', over === n && along > n * .5, `${over} of ${n} steps the left over, the head with the broom ${along}`); }
  const map = ground(), mkB = () => { const h = new E.Mover({ x: 160, y: 160 }); for (let i = 0; i < 30; i++) h.update(DT, map, {}); return h; };
  { const h = mkB(), free = mkB(), A = h.play('sweep'); for (let i = 0; i < 360; i++) { h.update(DT, map, { move: [1, 0] }); free.update(DT, map, { move: [1, 0] }); } const v = Math.hypot(h.vx, h.vy), v0 = Math.hypot(free.vx, free.vy), still = h.doing === A && !A.done; A.cancel(); for (let i = 0; i < 60; i++) h.update(DT, map, { move: [1, 0] });
    check('on a body it sweeps on the walk at half its speed, until it is let go', still && Math.abs(v - v0 * .5) < .5 && Math.abs(Math.hypot(h.vx, h.vy) - v0) < .5, `${f2(v)} of ${f2(v0)}`); }
  { const h = mkB(); h.play('sweep'); for (let i = 0; i < 40; i++) h.update(DT, map, {}); const was = !!h.doing; h.update(DT, map, { jumpPressed: true, jump: true }); for (let i = 0; i < 5; i++) h.update(DT, map, { jump: true }); check('a jump lets go of it', was && !h.doing); }
}

check('no warning from the engine', warns.length === 0, warns.slice(0, 3).join(' | '));
if (problems.length) { console.log(`\nread-examine: ${problems.length} problem(s)`); for (const p of problems) console.log('  - ' + p); process.exit(1); }
console.log('\nread-examine: all passed');
