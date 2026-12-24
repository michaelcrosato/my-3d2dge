// The other hand, the figure's half (engine/my-3d2dge.js, section 30): what a Humanoid's left hand holds, the weapons that want both, and the pictures that go with them, each by a
// word of its state. The body's rules are mover-off-hand's. Each case scripted with no browser.
//   1. nothing asked, nothing there; with a thing in the left hand the legs, the trunk and the other arm are as they were, at a stand, a walk and a run
//   2. the seven things, drawn in both styles from eight sides in five views; changed on a living figure; a name that is none is said once; one of a game's own, a shield behind him
//      where it belongs there
//   3. on his back while both hands are wanted, and in the hand again after; the state's word wins over the option; the book in his hand is what he reads; knocked out, his arm lies slack
//   4. behind the shield: before his chest, lower when he crouches, his left side ahead; a blow on it drives the arm in and it comes back, and so does each new one;
//      his cape hangs from the shoulders he has there, and is seen through every blow, and over a back that is bent low
//   5. the blows: as long as they say, wound up from where he was seen, the shield and the torch out at arm's length, the two blades across each other; a run's feet stay the run's;
//      with the frame's switch on the foot ahead takes the step
//   6. three parries, three pictures, his trunk its own length in each from any stance; a figure that says none of it has the old one
//   7. the flame's place; out when the game says so and in the water; a lantern hangs and swings
//   8. a gun in both hands: the left on it in every state, across him at a run, along the aim at his shoulder, kicked by a shot; on his back with a hold, and
//      under his trunk there; a crossbow spanned with both hands on its string and its stock before him; the bow's grip is its tip
//   9. from a seat that lets him fight: a blow is seen, and hand() and tip() are where it is seen; to either side low; the shield up, he stays down in it and it stays up; two blades; a
//      light held up; without the word a blow is not seen, as ever
//  10. on a board: side on to his way, his feet on it, a lean to each side, a hop with his soles still on it, the shield under them, and still as the other foot
//      shoves; a blow goes the way he goes
//  11. a left-handed one is the right-handed one in a mirror, in every state there is, and says the world's sides
//  12. a step of 0 half way through anything changes nothing; at random: every number a number, no arm or leg longer than it is, the same twice over; and a copy of the engine without the
//      section runs
// Usage: node tools/moves/off-hand.mjs   (needs no build and no browser). Exit code 1 on failure.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import vm from 'node:vm';
import { load, root, CORE, ownViews } from '../engine-lib.mjs';
import { SoftCanvas } from '../soft-canvas.mjs';
import { STATES } from '../figure-states.mjs';

const warns = [], E = ownViews(load({ modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } }));
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 60, V3 = E.V3, f1 = v => (+v).toFixed(1), f2 = v => (+v).toFixed(2), gap = (a, b) => V3.len(V3.sub(a, b)), T = Math.PI * 2;
/** a figure that has been in a state for a second; o: its options; st: the state, or i => one (v: its speed ahead) */
const step = (rig, st, i, facing = 0) => { const s = Object.assign({ x: 0, y: 0, z: 0, vx: 0, vy: 0, facing, gait: true }, typeof st === 'function' ? st(i) : st); if (s.v) { s.vx = Math.cos(facing) * s.v; s.vy = Math.sin(facing) * s.v; delete s.v; } rig.update(DT, s); return rig; };
const made = (o, st = {}, n = 60, facing = 0) => { const rig = new E.Humanoid(Object.assign({ seed: 4 }, o)); for (let i = 0; i < n; i++) step(rig, st, i, facing); return rig; };
const drawn = (rig, view = 'iso') => { const c = new SoftCanvas(90, 90, '#445566'); rig.draw(c, 45, 70, E.VIEWS[view]); return c.data; };
const differ = (a, b) => { let n = 0; for (let i = 0; i < a.length; i += 4) if (a[i] !== b[i] || a[i + 1] !== b[i + 1] || a[i + 2] !== b[i + 2]) n++; return n; };
/** a blow whole on a figure: fn(rig, t, phase) after each step; pre: the state under it */
const blow = (rig, name, pre = {}, fn = () => {}) => { const at = new E.Attack(name); at.start(); let t = 0; while (at.busy) { step(rig, Object.assign({ attack: at.state }, pre), 0); fn(rig, t, at.phase); at.update(DT); t += DT; } return t; };
/** how many pixels of the figure from that side are a color of its own, a loud one (its cape's, a game's own shield's) */
const loud = (rig, view) => { const d = drawn(rig, view); let n = 0; for (let i = 0; i < d.length; i += 4) if (d[i] > 90 && d[i + 2] > 90 && d[i + 1] < d[i] * .55 && Math.abs(d[i] - d[i + 2]) < 40) n++; return n; }, long = J => gap(J.shC, J.hipC);
const THINGS = ['shield', 'kite', 'buckler', 'blade', 'torch', 'lantern', 'book'], NOT = new Set(['elbowL', 'handL']);

console.log('1. nothing asked');
{
  const a = made({}), all = [['a stand', {}], ['a walk', { v: 35 }], ['a run', { v: 88 }], ['the older walk', { v: 60, gait: false }]];
  check('a figure told nothing has nothing of it: no thing, no flame, no field', a.tip('L') === null && a.flame() === null && a._of === undefined && a.o.off === null);
  const off = []; for (const [n, st] of all) for (const id of THINGS) { const p = made({}, st), q = made({ off: id }, st); for (const k in p.J) if (!NOT.has(k) && gap(p.J[k], q.J[k]) > 1e-9) off.push(`${n}, ${id}: ${k}`); if (gap(p.J.handL, q.J.handL) < .3) off.push(`${n}, ${id}: the arm is not its own`); }
  check('with a thing in the left hand the legs, the trunk and the other arm are as they were', !off.length, off.slice(0, 4).join('; '));
}

console.log('2. the things');
{
  const less = []; for (const style of ['hd', 'classic']) for (const id of THINGS) for (const view of ['iso', 'steep', 'topdown', 'low', 'side']) { let seen = 0; for (let k = 0; k < 8; k++) seen += differ(drawn(made({ style }, {}, 20, k * T / 8), view), drawn(made({ style, off: id }, {}, 20, k * T / 8), view)) > 12 ? 1 : 0; if (seen < 7) less.push(`${style} ${id} ${view}: from ${seen} sides`); }
  check('each is seen in both styles, in every view, from seven sides of eight or more', !less.length, less.join('; '));
  const rig = made({ off: 'shield' }), s = rig.tip('L'); rig.o.off = 'torch'; for (let i = 0; i < 30; i++) step(rig, {}); const t = rig.tip('L'); rig.o.off = null; step(rig, {});
  check('changed on a living figure, and taken away', t[2] - s[2] > 6 && rig.tip('L') === null, `${f1(s[2])} up, then ${f1(t[2])}`);
  const n = warns.length; made({ off: 'shild' }, {}, 3); check('a name that is none leaves the hand empty, and is said once', warns.length === n + 1 && /shild/.test(warns[n]) && /shield/.test(warns[n]), warns[n]); warns.length = n;
  const got = []; E.Humanoid.off('mug', { kind: 'thing', length: 2, rest: { hand: [.5, .1, -.4], dir: [0, 0, 1] }, draw(w) { got.push([w.style, w.at(0, 0).length, w.G.length, w.lit >= 0 && w.lit <= 1]); w.push(w.mid, () => {}); } });
  drawn(made({ off: 'mug' })); check('one of a game\'s own is carried and drawn', got.length === 1 && got[0][0] === 'hd' && got[0][1] >= 3 && got[0][2] === 3 && got[0][3] && made({ off: 'mug' }).J.handL[0] > 3); delete E.Humanoid.offs.mug;
  const mine = top => { E.Humanoid.off('mine', { kind: 'shield', rest: { hand: [.3, .18, -.8] }, draw(w) { w.push(top ? 1e9 : w.mid, () => E.px.poly(w.g, [[-4, 4], [4, 4], [4, -5], [-4, -5]].map(q => w.at(q[0], q[1], .3)), '#ff00ff')); } }); return Array.from({ length: 8 }, (_, k) => loud(made({ off: 'mine' }, {}, 20, k * T / 8))); }, on = mine(true), own = mine(false); delete E.Humanoid.offs.mine;
  check('a shield of a game\'s own is behind him from the sides where it is on the far one', own.filter((n, k) => n < on[k] * .6).length >= 2 && own.filter((n, k) => n > on[k] * .88).length >= 2, `${own.join()} of ${on.join()} pixels`);
}

console.log('3. on his back');
{
  const bad = [], want = { hang: { hang: true, hangZ: 28 }, climb: { climb: true, vz: 30 }, pole: { pole: 6 }, rope: { swing: .3 }, swim: { swim: true, stroke: .3 }, crawl: { crawl: 'knees' }, load: { hold: [.5, 30, 5, 12] }, push: { push: 5 }, 'a point': { handL: 1, handLX: 9, handLY: -4, handLZ: 14 }, 'a book read': { act: 'read', actBeat: 'read' }, 'a drink': { act: 'drink', actBeat: 'swig', actSide: -1 }, work: { pose: 'kneel', work: .4 } };
  const behind = (rig, p) => { const J = rig.J, u = V3.norm(V3.sub(J.shC, J.hipC)), r = V3.norm(V3.sub(J.shR, J.shL)), f = [r[1] * u[2] - r[2] * u[1], r[2] * u[0] - r[0] * u[2], r[0] * u[1] - r[1] * u[0]]; return V3.dot(V3.sub(p, J.hipC), V3.mul(f, -1)); };
  for (const n in want) for (const id of ['shield', 'blade']) { const rig = made({ off: id }, want[n], 40), p = rig.tip('L').map((v, i) => v - [rig.x, rig.y, rig.z][i]), b = Math.abs(behind(rig, p)); if (!(rig._of.k === 1)) bad.push(`${n}, ${id}: in his hand`); for (let i = 0; i < 30; i++) step(rig, {}); if (rig._of.k !== 0) bad.push(`${n}, ${id}: it stays there`); if (id === 'shield' && b < 2) bad.push(`${n}: ${f1(b)} off his spine`); }
  check('hanging, climbing, on a rope, swimming, crawling, loaded, pushing, a hand on a point, reading, drinking with it, working: kept, and back in the hand after', !bad.length, bad.slice(0, 5).join('; '));
  const hands = ['a drink with the right', 'a wave', 'a nod', 'a point'].map((n, i) => made({ off: 'shield' }, [{ act: 'drink', actBeat: 'swig', actSide: 1 }, { act: 'wave', actBeat: 'wave' }, { act: 'nod', actBeat: 'nod' }, { act: 'point', actBeat: 'hold' }][i], 30)._of.k);
  check('and in his hand through what the other does', hands.every(k => k === 0), hands.join());
  check('the state\'s word wins over the option, and null empties the hand', made({ off: 'shield' }, { off: 'torch' }).flame() !== null && made({ off: 'shield' }, { off: null }).tip('L') === null && made({}, { off: 'kite' }).tip('L') !== null);
  const r = made({ off: 'book', weapon: null }), mid = () => V3.lerp(r.J.handL, r.J.handR, .5); r.play('read'); for (let i = 0; i < 40; i++) step(r, {}); const b = V3.sub(r.tip('L'), [r.x, r.y, r.z]); check('told to read he reads the book in his hand: it lies between the two', r._of.k === 0 && gap(b, r.worldOffset(mid())) < 3.5 && gap(r.J.handL, r.J.handR) < 8 && r.J.handR[2] > r.J.hipC[2], `${f1(gap(b, r.worldOffset(mid())))} from their middle`); r.does('read').cancel(); for (let i = 0; i < 40; i++) step(r, {}); const after = gap(r.J.handL, made({ off: 'book', weapon: null }).J.handL); check('and has it in the one again after', after < .8 && gap(r.J.handL, r.J.handR) > 5, f2(after));
  const slack = made({}, { down: 1 }).J.handL[2], up = ['torch', 'lantern', 'book'].map(off => made({ off }, { down: 1 }).J.handL[2] - slack); check('knocked out he holds nothing up: the arm lies as an empty one does', Math.max(...up) < .3, up.map(f1).join(', '));
}

console.log('4. behind the shield');
{
  const G = { pose: 'shield' }, a = made({ off: 'shield' }, G), low = made({ off: 'shield' }, { ...G, crouch: true }), run = made({ off: 'shield' }, { ...G, sprint: true, v: 120 }), t = a.tip('L');
  check('it stands before his chest, his left side ahead of his right', t[0] > 5 && Math.abs(t[1]) < 3 && t[2] > 11 && t[2] < 20 && a.J.shL[0] - a.J.shR[0] > 2 && a.J.footL[0] - a.J.footR[0] > 6, `${t.map(f1).join(', ')}`);
  check('the blade is back and up', a.tip()[2] > a.J.head[2] && a.J.handR[0] < 1, f1(a.tip()[2]));
  check('crouched he is lower behind it, and it covers his chin', low.J.head[2] < a.J.head[2] - 3 && low.tip('L')[2] + 4.6 > low.J.shC[2] + 1, `${f1(a.J.head[2])} to ${f1(low.J.head[2])}`);
  check('rushing, the shoulder goes low behind it and the blade trails', run.J.shC[0] - run.J.hipC[0] > 3 && run.J.shL[0] - run.J.shR[0] > 4 && run.J.bladeDir[0] < -.6);
  const hit = (k, n) => { const r = made({ off: 'shield' }, G), x0 = r.J.handL[0]; let least = 99; for (let i = 0; i < 40; i++) { step(r, { ...G, guardHit: i < 18 ? k : 0, guardN: n }); least = Math.min(least, r.J.handL[0]); } return [x0 - least, Math.abs(r.J.handL[0] - x0)]; }, soft = hit(.3, 1), hard = hit(1, 1);
  check('a blow on it drives the arm in by its weight, and it comes back', soft[0] > .4 && hard[0] > 2 * soft[0] && hard[0] > 2 && hard[1] < .1, `${f1(soft[0])} for .3, ${f1(hard[0])} for 1`);
  const CAPE = { off: 'shield', cape: { len: 6, width: 5, seg: 2.5 }, colors: { cape: '#ff00ff', capeIn: '#ff00ff' } }, hung = q => Math.max(...['L', 'R'].map(k => { const c = q['cape' + k][0], s = q.worldOffset(q.J['sh' + k]); return gap([c.x - q.x, c.y - q.y, c.z - q.z], s); })), off = [G, { ...G, crouch: true }, { ...G, sprint: true, v: 120 }].map(st => hung(made(CAPE, st)));
  check('his cape hangs from the shoulders he has there, standing, low and rushing', Math.max(...off) < 2, off.map(f1).join(', '));
  const BACK = [.75, 1, 1.25, 1.5], least = (k, st, style = 'hd') => { const R = BACK.map(a => made({ ...CAPE, style }, st, 60, a * Math.PI)), was = R.reduce((n, q) => n + loud(q), 0); let low = 9; for (let i = 0; i < 14; i++) { R.forEach((q, j) => step(q, { ...st, guardHit: k, guardN: 1 }, 0, BACK[j] * Math.PI)); low = Math.min(low, R.reduce((n, q) => n + loud(q), 0) / was); } return low; }, kept = [least(.6, G), least(1, G), least(1, { ...G, crouch: true }), least(1, G, 'classic')];
  check('and is seen on his back all through a blow on the shield', kept[0] > .7 && kept[1] > .6 && kept[2] > .6 && kept[3] > .6, kept.map(v => Math.round(v * 100) + '%').join(', '));
  { const over = []; for (const style of ['hd', 'classic']) { const C = { ...CAPE, style, off: null }, sum = f => BACK.reduce((n, a) => n + loud(f(a * Math.PI)), 0), rest = sum(a => made(C, {}, 60, a));
      over.push(sum(a => { const q = made({ ...C, off: 'torch' }, {}, 60, a), at = new E.Attack('torchsweep'); at.start(); for (let i = 0; i < 18; i++) { step(q, { attack: at.state }, 0, a); at.update(DT); } return q; }) / rest, sum(a => made({ ...C, weapon: 'crossbow' }, { act: 'span', actBeat: 'hook', actU: .9 }, 60, a)) / rest); }
    check('and lies over that where it is bent low, by a blow or by a crossbow, in both styles of drawing', over[0] > .87 && over[1] > .95 && over[2] > .87 && over[3] > .95, over.map(v => Math.round(v * 100) + '%').join(', ')); }
  { const J = made({ off: 'shield' }, { ...G, down: 1 }).J, K = made({ off: 'shield' }, { down: 1 }).J; check('told both, a man who is down lies, and does not stand up behind it', Math.max(...['hipC', 'shC', 'head', 'footL', 'footR'].map(k => gap(J[k], K[k]))) < .01, f1(J.head[2])); }
  const r = made({ off: 'shield' }, G), peaks = []; let was = 0, up = false; for (let i = 0; i < 60; i++) { step(r, { ...G, guardHit: .8, guardN: i < 24 ? 1 : 2 }); const j = r._of.j || 0; if (j > was) up = true; else if (up && j < was && was > .3) { peaks.push(i); up = false; } was = j; }
  check('two blows of the same weight, one after the other, are two', peaks.length === 2 && peaks[1] > 24, peaks.join());
}

console.log('5. the blows');
{
  const L = { shieldbash: ['shield', .49], offslash: ['blade', .37], scissor: ['blade', .53], torchthrust: ['torch', .48], torchsweep: ['torch', .57] }, leaps = [], times = [], end = {}, path = {};
  for (const n in L) for (const pre of n === 'shieldbash' ? [{ pose: 'shield' }, {}] : [{}]) {
    const rig = made({ off: L[n][0] }, pre); let was = { ...rig.J }, tw = rig.tip('L'), first = true; path[n] = [];
    const t = blow(rig, n, pre, (r, t, ph) => { if (first) { for (const k of ['handL', 'handR', 'head', 'hipC']) if (gap(was[k], r.J[k]) > 2.6) leaps.push(`${n}: ${k} ${f1(gap(was[k], r.J[k]))} in its first step`); first = false; } const p = r.tip('L'); path[n].push([ph, p, r.tip(), r.hand('L')]); if (ph === 'active') end[n] = [p, r.tip(), r.hand('L'), { footL: r.J.footL.slice() }]; tw = p; }); times.push(Math.abs(t - L[n][1]) < .03 ? '' : `${n} ${f2(t)}`);
  }
  check('each lasts what it says, and winds up from where he was seen', !leaps.length && !times.join(''), leaps.concat(times.filter(Boolean)).join('; '));
  check('the bash drives the shield out ahead, his left foot under it', end.shieldbash[0][0] > 13 && end.shieldbash[3].footL[0] > 6 && Math.abs(end.shieldbash[0][1]) < 2, end.shieldbash[0].map(f1).join(', '));
  check('the left blade goes from his left across to his right', path.offslash.find(q => q[0] === 'active')[1][1] < -5 && end.offslash[0][1] > 4, `${f1(path.offslash.find(q => q[0] === 'active')[1][1])} to ${f1(end.offslash[0][1])}`);
  check('both blades cross before him', end.scissor[0][1] > 1 && end.scissor[1][1] < -1 && end.scissor[0][0] > 8 && end.scissor[1][0] > 8, `${end.scissor[0].map(f1)} and ${end.scissor[1].map(f1)}`);
  check('the torch goes out at a face, and low across the shins, not into the floor', end.torchthrust[0][0] > 14 && end.torchthrust[0][2] > 15 && (z => z < 5 && z > -.5)(Math.min(...path.torchsweep.map(q => q[1][2]))), `${end.torchthrust[0].map(f1)}; ${f1(Math.min(...path.torchsweep.map(q => q[1][2])))} up`);
  const feet = (a, b) => Math.max(gap(a.J.footL, b.J.footL), gap(a.J.footR, b.J.footR)), A = made({ off: 'blade' }, { v: 88 }), B = made({ off: 'blade' }, { v: 88 }), at = new E.Attack('offslash'); at.start(); let far = 0; while (at.busy) { step(A, { v: 88, attack: at.state }); step(B, { v: 88 }); far = Math.max(far, feet(A, B)); at.update(DT); }
  check('on the run his feet are the run\'s', far < 1.2, `${f1(far)} off`);
  const steps = (name, off, dt, pre = {}) => { const S = { x: 0, y: 0, z: 0, vx: 0, vy: 0, facing: 0, gait: true, frame: true, ...pre }, q = made({ off }, { frame: true, ...pre }), at = new E.Attack(name); at.start(); do { q.update(dt, { ...S, attack: at.state }); at.update(dt); } while (at.phase !== 'recover'); q.update(dt, { ...S, attack: at.state }); return Math.max(q.J.footL[0], q.J.footR[0]); }, far5 = [];
  for (const [name, off, least, pre] of [['shieldbash', 'shield', 7], ['shieldbash', 'shield', 7, { pose: 'shield' }], ['torchthrust', 'torch', 6.5], ['scissor', 'blade', 7], ['offslash', 'blade', 4.5], ['torchsweep', 'torch', 4.5]]) for (const dt of [1 / 60, 1 / 120]) { const x = steps(name, off, dt, pre); if (x < least) far5.push(`${name} at 1/${Math.round(1 / dt)}: ${f1(x)}`); }
  check('with the frame\'s switch on, from a stand, the foot ahead has taken its step as the blow lands', !far5.length, far5.join('; '));
  let n = 0; const rib = made({ off: 'torch' }); blow(rib, 'torchsweep', {}, r => { let q = 0; r.drawSmear({ queue: () => { q++; }, view: E.VIEWS.iso }); n = Math.max(n, q); }); check('a ribbon goes with the left hand\'s, and no fist\'s beside it', n === 1 && rib.trail.length === 0, `${n}`);
}

console.log('6. three parries');
{
  const at = (o, more) => { const r = made(o, {}); for (let i = 0; i < 9; i++) step(r, { parry: .02 + i / 21, ...more }); return r.J; }, far = (a, b) => Math.max(gap(a.handL, b.handL), gap(a.handR, b.handR)), S = at({ off: 'shield' }), B = at({}), H = at({ weapon: null }, { parryBy: 'hands' }), O = at({ weapon: null });
  const bent = [], OVER = { stand: {}, crouched: { crouch: true }, 'low behind the shield': { pose: 'shield', crouch: true }, 'on a knee': { pose: 'kneel' }, seated: { seat: 7, astride: true, fights: true }, sneaking: { crouch: true, v: 25 }, 'on a board': { board: true } };
  for (const n in OVER) for (const [o, more] of [[{ off: 'shield' }, {}], [{ weapon: null }, { parryBy: 'hands' }], [{}, {}]]) for (const frame of [true, false]) { const st = { ...OVER[n], frame }, r = made(o, st), l = long(r.J); let d = 0; for (let i = 0; i < 24; i++) { step(r, { ...st, ...more, ...(i < 21 ? { parry: .02 + i / 21.5 } : {}) }); d = Math.max(d, Math.abs(long(r.J) - l)); } if (d > .5) bent.push(`${n}, by ${o.off || (o.weapon === null ? 'hands' : 'blade')}: ${f1(d)}`); }
  check('from any stance his trunk is its own length all through one', !bent.length, bent.slice(0, 6).join('; '));
  check('by a shield, a blade and bare hands: no two alike', far(S, B) > 6 && far(S, H) > 6 && far(B, H) > 6, [far(S, B), far(S, H), far(B, H)].map(f1).join(', '));
  check('the shield is flung wide to his left, the bare hand across to his right, the blade out to its own side', S.handL[1] < -7 && H.handL[1] > 0 && B.handR[1] > 6, [S.handL[1], H.handL[1], B.handR[1]].map(f1).join(', '));
  check('a figure that says none of it has the parry it had', far(O, B) < 1e-9); check('and one with a shield may say another', far(at({ off: 'shield' }, { parryBy: 'blade' }), B) < 1e-9);
  { const p = o => { const r = made(o, { board: true }); for (let i = 0; i < 9; i++) step(r, { board: true, parry: .02 + i / 21 }); return r.J.handL; }; check('nor does he parry with one that is under his feet', gap(p({ off: 'shield' }), p({})) < 1e-9); }
}

console.log('7. the flame');
{
  const r = made({ off: 'torch' }), f = r.flame(), h = r.hand('L'); check('it burns over his hand, out at his left', f[2] > h[2] + 4 && f[1] < -3 && gap(f, h) < 8, f.map(f1).join(', '));
  { const see = (off, colors) => drawn(made({ off, colors }, {}, 20)); check('of another color, where the figure\'s colors say one', differ(see('torch', {}), see('torch', { flame: '#4a90ff' })) > 15 && differ(see('lantern', {}), see('lantern', { flame: '#4a90ff' })) > 3 && differ(see('torch', {}), see('torch')) === 0); }
  r.o.lit = false; check('put out, there is none', r.flame() === null); r.o.lit = true; const w = made({ off: 'torch' }, { swim: true, stroke: .2 }), l = made({ off: 'lantern' }, { swim: true, stroke: .2 }); check('an open one is out in the water, a lantern burns on', w.flame() === null && l.flame() !== null); for (let i = 0; i < 60; i++) step(w, {}); check('and burns again out of it', w.flame() !== null);
  const q = made({ off: 'lantern' }, {}, 90), still = Math.max(...q._of.hang.slice(0, 2).map(Math.abs)); let sw = 0; for (let i = 0; i < 60; i++) { step(q, { v: i < 20 ? 85 : 0 }); sw = Math.max(sw, Math.abs(q._of.hang[0])); } check('a lantern hangs still at a stand and swings as he starts and stops', still < .02 && sw > .15 && q.flame()[2] < q.hand('L')[2], `${f2(still)}, ${f2(sw)}`);
}

console.log('8. in both hands');
{
  const W = E.Humanoid.weapons.rifle, off = [], place = r => { const d = r.J.bladeDir, up = V3.norm(V3.sub([0, 0, 1], V3.mul(d, d[2]))); return gap(r.J.handL, V3.add(r.J.handR, V3.add(V3.mul(d, W.both[0]), V3.mul(up, W.both[1])))); };
  const S = { stand: {}, walk: { v: 35 }, run: { v: 88 }, sprint: { v: 120, sprint: true }, crouch: { crouch: true }, jump: { air: true, vz: 120, z: 5 }, fall: { air: true, vz: -150, z: 5 }, aim: { aimGun: 1 }, 'aim up': { aimGun: 1, aim: .9 }, 'aim down': { aimGun: 1, aim: -.9 }, point: { point: true, aim: .3 }, 'old walk': { v: 60, gait: false }, seat: { seat: 7 }, 'low cover': { cover: 'low' }, 'tall cover': { cover: 'tall' }, 'a peek': { cover: 'tall', peek: 1 }, shot: { aimGun: 1, aimLoose: .1 } };
  for (const n in S) { const d = place(made({ weapon: 'rifle' }, S[n])); if (d > .05) off.push(`${n}: ${f2(d)}`); } check('the left hand is on it in every state', !off.length, off.join('; '));
  { const low = []; for (const weapon of ['rifle', 'crossbow']) for (const cover of ['low', 'tall']) low.push(made({ weapon }, { cover }).tip()[2]); check('waiting in cover it stands up before him, not in the floor', Math.min(...low) > 10, low.map(f1).join(', ')); }
  const run = made({ weapon: 'rifle' }, { v: 88 }), aim = made({ weapon: 'rifle' }, { aimGun: 1, aim: .4 }), t = aim.tip(); check('across his chest at a run, its muzzle up to his left', run.J.bladeDir[1] < -.4 && run.J.bladeDir[2] > .4 && run.J.handR[2] > run.J.hipC[2]);
  check('at his shoulder along the aim', Math.abs(Math.atan2(aim.J.bladeDir[2], Math.hypot(aim.J.bladeDir[0], aim.J.bladeDir[1])) - .4) < .02 && Math.abs(aim.J.bladeDir[1]) < .02 && t[0] > 14, t.map(f1).join(', '));
  const k = made({ weapon: 'rifle' }, { aimGun: 1 }), z = k.tip()[2], x = k.J.shC[0]; let up = 0, back = 0; for (let i = 0; i < 24; i++) { step(k, { aimGun: 1, aimLoose: (i + 1) / 25 }); up = Math.max(up, k.tip()[2] - z); back = Math.max(back, x - k.J.shC[0]); } check('a shot kicks it up and him back, and it settles', up > 2.5 && back > 1.2 && Math.abs(k.tip()[2] - z) < .5, `${f1(up)} up, ${f1(back)} back`);
  const c = made({ weapon: 'rifle' }, { climb: true, vz: 30 }, 40); check('climbing, it is on his back', c._of.wk === 1 && c._sheW === 1 && c.o.stow === undefined);
  // on his back: what it covers of him from in front, by the figure without it
  const over = []; for (const view of ['iso', 'low']) for (const weapon of ['rifle', 'crossbow', 'bow']) for (const deg of [-60, -45, -20, 0, 20, 45, 60]) { const a = (view === 'iso' ? 45 : 90) + deg, p = drawn(made({ weapon }, { sheathe: true }, 60, a * Math.PI / 180), view), q = drawn(made({ weapon: null }, { sheathe: true }, 60, a * Math.PI / 180), view); let n = 0; for (let i = 0; i < p.length; i += 4) if (!(q[i] === 0x44 && q[i + 1] === 0x55 && q[i + 2] === 0x66) && (p[i] !== q[i] || p[i + 1] !== q[i + 1] || p[i + 2] !== q[i + 2])) n++; if (n > 2) over.push(`${weapon}, ${view}, ${deg}: ${n}`); }
  check('put away it is behind his trunk from in front', !over.length, over.slice(0, 5).join('; '));
  // the spanning: the stock's line against his trunk's, and his hands on the string
  const thin = [], slips = [], line = (a, b, c, d) => { let m = 99; for (let i = 0; i <= 20; i++) for (let j = 0; j <= 20; j++) m = Math.min(m, gap(V3.lerp(a, b, i / 20), V3.lerp(c, d, j / 20))); return m; };
  for (const build of ['chibi', 'heroic', 'bulky', 'skeleton']) { const r = made({ weapon: 'crossbow', build }, { empty: true }), A = r.play('span'); let near = 99, slip = 0; for (let i = 0; i < 56; i++) { step(r, { empty: true }); const P = r._of.wp, d = P.d, J = r.J, k = r._of.pull; near = Math.min(near, line(V3.add(P.G, V3.mul(d, -4)), V3.add(P.G, V3.mul(d, 8.6)), J.hipC, J.shC)); if (A.beat === 'hook' || (A.beat === 'pull' && A.u > .02)) { const m = V3.lerp(J.handL, J.handR, .5), at = V3.dot(V3.sub(m, P.G), d); slip = Math.max(slip, Math.abs(at - (6.6 - 5 * k)), Math.abs(gap(J.handL, J.handR) - 3)); } } if (near < r.o.torsoW * .5) thin.push(`${build}: ${f1(near)}`); if (slip > .1) slips.push(`${build}: ${f1(slip)}`); }
  check('a crossbow is spanned with its stock before him, not through him, in every build', !thin.length, thin.join('; ')); check('and both his hands go up with its string', !slips.length, slips.join('; '));
  const b = made({ weapon: 'bow' }, { aimBow: 1 }), g = b.tip(); check('a bow\'s tip is at its grip, out along the aim, and its shield is kept meanwhile', g[0] > 9 && gap(g, b.hand('L')) < 4 && made({ weapon: 'bow', off: 'shield' }, {})._of.k === 1, g.map(f1).join(', '));
  const N = made({ weapon: 'bow' }, { aimBow: 1 }), before = drawn(N); for (let i = 0; i < 3; i++) step(N, { aimBow: 1, aimLoose: .02 + i * .04 }); const gone = differ(before, drawn(N)); for (let i = 0; i < 30; i++) step(N, { aimBow: Math.max(.3, 1 - i * .03) }); check('the arrow is gone with the shot, and none is on the string as the bow comes down', gone > 20 && N._of.shot === true); for (let i = 0; i < 10; i++) step(N, { aimBow: .3 + i * .05 }); check('drawn again, there is one', N._of.shot === false);
  { const got = [], own = (st, n) => { const r = made({ weapon: 'longbow' }, st, n); got.length = 0; drawn(r); return got[0] || []; }; E.Humanoid.weapon('longbow', { left: true, carry: { hand: [.36, .24, -.74], dir: [.3, .12, .94], face: [.95, .1, -.3] }, draw(w) { got.push([w.pull, w.nocked, w.k, V3.sub(w.on(7), w.on(-7)), w.G]); w.push(w.Sp(w.G)[2], () => {}); } });
    const rest = own({}), full = own({ aimBow: 1 }), shot = own({ aimBow: 1, aimLoose: .3 }), away = own({ sheathe: true }); got.length = 0; drawn(new E.Humanoid({ weapon: 'longbow' })); check('a bow of a game\'s own, by the manual: its string, its arrow, and on his back; drawn before its first step too', rest[0] === 0 && !rest[1] && rest[2] === 0 && full[0] > .8 && full[1] && !shot[1] && away[2] === 1 && Math.hypot(...rest[3].slice(0, 2)) > 6 && got.length === 1 && got[0][4].length === 3, `drawn ${f2(full[0])}`); delete E.Humanoid.weapons.longbow; }
  const sum = n => E.ACTIONS[n].beats.reduce((a, q) => a + q[1], 0); check('the two loadings are as long as they say', Math.abs(sum('reload') - 1.08) < 1e-9 && Math.abs(sum('span') - 1.12) < 1e-9);
  const G = made({ weapon: E.Humanoid.weapon('greatsword', { length: 14, both: [-2.6, 0], draw() {} }) && 'greatsword' }), w = []; blow(G, 'slash', {}, r => w.push(gap(r.J.handL, r.J.handR))); check('a game\'s own great sword has both his hands through a blow', Math.max(...w) < 4.5, f1(Math.max(...w))); delete E.Humanoid.weapons.greatsword;
}

console.log('9. from a seat');
{
  const S = { seat: 7, astride: true }, reach = (more, o = {}) => { const r = made(o, S), h0 = r.J.handR; let far = 0, low = 99, same = 0; blow(r, 'slash', { ...S, ...more }, q => { far = Math.max(far, gap(q.J.handR, h0)); low = Math.min(low, q.tip()[2]); same = Math.max(same, gap(V3.sub(q.tip(), [q.x, q.y, q.z]), q.worldOffset(V3.add(q.J.handR, V3.mul(q.J.bladeDir, 11))))); }); return [far, low, same, r]; };
  const no = reach({}), yes = reach({ fights: true }), R = reach({ fights: true, leanOut: 1 }), L = reach({ fights: true, leanOut: -1 });
  check('without the word a blow on a seat is not seen, as ever', no[0] < .5, f1(no[0])); check('with it, it is, and hand() and tip() are where it is seen', yes[0] > 8 && yes[2] < 1e-9, `${f1(yes[0])} from his lap`);
  check('leant out, the blade goes low past the saddle', R[1] < 1 && L[1] < 1, `${f1(R[1])}, ${f1(L[1])} up`);
  const side = d => { const r = made({}, S); let y = 0, z = 99; blow(r, 'slash', { ...S, fights: true, leanOut: d }, (q, t, ph) => { if (ph === 'active') { const l = q.J.shC[1] - q.J.hipC[1]; if (Math.abs(l) > Math.abs(y)) y = l; z = Math.min(z, q.tip()[2] - q.J.hipC[2]); } }); return [y, z]; }, sR = side(1), sL = side(-1), s0 = side(0); check('his trunk over to the side it is told, the blade under his hips', sR[0] > 3.5 && sL[0] < -3.5 && Math.abs(s0[0]) < 2 && sR[1] < -9 && sL[1] < -7 && s0[1] > -7, [sR, sL, s0].map(q => q.map(f1).join(' and ')).join('; '));
  { const G = { ...S, fights: true, pose: 'shield' }, get = (name, off) => { const r = made({ off }, G), h = r.J.hipC[2], x0 = r.tip('L')[0]; let up = 0, least = 99, most = 0, foot = 0; const f0 = r.J.footL; blow(r, name, G, q => { up = Math.max(up, Math.abs(q.J.hipC[2] - h)); foot = Math.max(foot, gap(q.J.footL, f0)); const x = q.tip('L')[0]; least = Math.min(least, x); most = Math.max(most, x - x0); }); for (let i = 0; i < 20; i++) { step(r, G); up = Math.max(up, Math.abs(r.J.hipC[2] - h)); } return { up, least, most, foot }; }, s = get('slash', 'shield'), h = get('shieldbash', 'shield');
    check('with the shield raised there he stays in the saddle through a blow and after it', Math.max(s.up, h.up) < .1 && Math.max(s.foot, h.foot) < .1, `hips ${f1(Math.max(s.up, h.up))}, a foot ${f1(Math.max(s.foot, h.foot))}`); check('it stays before him under a blow of the right hand, and is driven out by a bash', s.least > 6 && h.most > 4, `${f1(s.least)} ahead at the least, ${f1(h.most)} further`); }
  { const r = made({ off: 'blade' }, S), h0 = r.J.handL; let far = 0; blow(r, 'scissor', { ...S, fights: true }, q => { far = Math.max(far, gap(q.J.handL, h0)); }); check('two blades from there are two', far > 8, `the left ${f1(far)} from his lap`); }
  { const r = made({ off: 'torch' }, { seat: 7 }), held = made({ off: 'torch' }, { seat: 7, seatHold: 3, handL: 1, handLX: 7, handLY: -2, handLZ: 12, handR: 1, handRX: 7, handRY: 2, handRZ: 12, frame: true }); check('a light is held up beside him where that hand is his own, and at his belt where the reins have it', r.flame()[2] > r.J.shC[2] + 2 && held._of.k === 1, `${f1(r.flame()[2])} up, his shoulders ${f1(r.J.shC[2])}`); }
  const b = made({ weapon: 'bow' }, { ...S, fights: true, aimBow: 1, aimTurn: -1.6 }), g = b.tip(); check('a bow drawn from it turns to where it is told', g[1] < -8 && Math.abs(g[0]) < 5 && Math.abs(b.J.hipC[2] - made({}, S).J.hipC[2]) < 1e-9, g.map(f1).join(', '));
}

console.log('10. on a board');
{
  const at = (r, p) => r.worldOffset(p), r = made({ off: 'shield' }, { board: true, v: 70 }), sh = V3.sub(at(r, r.J.shL), at(r, r.J.shR)), fl = at(r, r.J.footL), fr = at(r, r.J.footR);
  check('side on, his left foot ahead, knees deep', sh[0] > 5 && Math.abs(sh[1]) < 3 && fl[0] - fr[0] > 10 && r.J.hipC[2] < 9.2 && Math.max(fl[2], fr[2]) < .6, `${sh.map(f1)}; feet ${f1(fl[0])}, ${f1(fr[0])}`);
  const G = made({}, { board: -1, v: 70 }), gl = at(G, G.J.footL), gr = at(G, G.J.footR); check('or his right', gr[0] - gl[0] > 10);
  const lean = q => { const p = made({}, { board: true, boardLean: q, v: 70 }); return at(p, p.J.shC)[1]; }; check('he leans to the right of his way and to its left', lean(1) - lean(0) > 2.5 && lean(0) - lean(-1) > 2.5, [lean(-1), lean(0), lean(1)].map(f1).join(', '));
  check('goofy the same way', (() => { const l = q => { const p = made({}, { board: -1, boardLean: q, v: 70 }); return at(p, p.J.shC)[1]; }; return l(1) - l(-1) > 5; })());
  const hop = made({}, { board: true, v: 70 }); let far = 0; for (let i = 0; i < 24; i++) { step(hop, { board: true, air: true, z: 6, v: 70 }); far = Math.max(far, hop.J.footL[2], hop.J.footR[2]); } let sunk = 99; const rides = made({}, { board: true, v: 70 }).J.hipC[2]; for (let i = 0; i < 40; i++) { step(hop, { board: true, v: 70 }); sunk = Math.min(sunk, hop.J.hipC[2]); } check('in a hop his soles stay on it, and he lands into his knees and is up again', far < .6 && sunk < rides - 1 && Math.abs(hop.J.hipC[2] - rides) < .6, `${f1(far)} off it; ${f1(sunk)} under ${f1(rides)}`);
  const t = r.tip('L'); check('the shield is under his feet', t[2] < 0 && Math.hypot(t[0], t[1]) < 5, t.map(f1).join(', '));
  { let went = 0; const q = made({ off: 'shield' }, { board: true, v: 70 }), t0 = q.tip('L'); for (let i = 0; i <= 30; i++) { step(q, { board: true, v: 70, boardPush: i / 30.5 }); went = Math.max(went, gap(q.tip('L'), t0)); } check('and lies still there while the other foot shoves', went < .4, f1(went)); }
  const s = made({}, { board: true, v: 70 }); let ahead = -99; blow(s, 'slash', { board: true, v: 70 }, (q, x, ph) => { if (ph === 'active') ahead = Math.max(ahead, at(q, V3.add(q.J.handR, V3.mul(q.J.bladeDir, 11)))[0]); }); check('a blow from it goes the way he goes', ahead > 12, f1(ahead));
  check('it has the feet: with the frame\'s switch on none is planted', made({}, { board: true, v: 70, frame: true }).planted.L === null);
}

console.log('11. left-handed');
{
  for (const n of ['same_own', 'same_read']) E.Humanoid.pose(n, () => {}); const no = warns.length, off = [], SIDE = ['bank', 'roll', 'spin', 'camber', 'shimmy', 'steer', 'hotFoot', 'slipHand', 'rideTurn', 'rideY', 'braceDir', 'hitFrom', 'joltFrom', 'leanOut', 'boardLean', 'aimTurn', 'carryHand', 'carryHigh', 'carryCradle', 'carryShoulder', 'toolR', 'wrench', 'rideLean', 'buckDir', 'backBank', 'bucks', 'swats', 'lockY', 'footSide', 'wallRun', 'climbAside', 'skateLean', 'sledgeLean', 'overarm', 'sailBank', 'kickY'], rows = STATES(E).filter(([, s]) => !['lookAt', 'ground', 'handR', 'handL'].some(k => k in s(0)));
  for (const [n, st] of rows) { const o = { seed: 7, off: 'shield', cape: { len: 5 } }, a = new E.Humanoid({ ...o, lefty: true }), b = new E.Humanoid(o); let far = 0; for (let i = 0; i < 24; i++) { const s = { x: 10, y: 4, z: 0, vx: 0, vy: 0, facing: .7, ...st(i) }, m = { ...s, y: -s.y, vy: -s.vy, facing: -s.facing }; for (const k of SIDE) if (typeof m[k] === 'number') m[k] = -m[k]; if (s.act) m.actSide = s.actSide < 0 ? 1 : -1; if (s.heldL || s.heldR) Object.assign(m, { heldL: s.heldR, heldR: s.heldL }); a.update(DT, s); b.update(DT, m); for (const f of [r => r.hand('R'), r => r.hand('L'), r => r.tip(), r => r.head(), r => r.tip('L') || [0, 0, 0], r => r.heldAt('flame') || r.heldAt('spout') || [0, 0, 0]]) { const p = f(a), q = f(b); far = Math.max(far, Math.hypot(p[0] - q[0], p[1] + q[1], p[2] - q[2])); } if (a.facing !== .7 && st(i).facing === undefined) far = 9; } if (far > 1e-9) off.push(`${n}: ${far.toFixed(3)}`); }
  check(`the other one in a mirror, in ${rows.length} states`, !off.length && rows.length > 150, off.slice(0, 4).join('; ')); warns.length = no;
  { class Own extends E.Humanoid { hello() { return this.hand('R')[1]; } } const q = new Own({ lefty: true }); step(q, {}); check('a game\'s own class of figure is still its own', q instanceof Own && q instanceof E.Humanoid && q.hello() < 0); }
  const L = made({ lefty: true, off: 'shield' }); check('his blade is on his left and his shield on his right', L.hand('R')[1] < -3 && L.tip('L')[1] > 3); check('J is his own frame: worldOffset puts a joint of it in the world', gap(L.worldOffset(L.J.handR), L.hand('R')) < 1e-9);
  const h = made({ lefty: true }, { handR: 1, handRX: 9, handRY: 4, handRZ: 14 }), c = h.contacts[0]; check('a point told his right hand is reached by the hand on that side', c.limb === 'handR' && c.off < .2 && Math.abs(c.y - 4) < 1e-9, JSON.stringify(c));
  const p = differ(drawn(made({ lefty: true, off: 'kite' }, {}, 20, Math.PI / 4)), drawn(made({ off: 'kite' }, {}, 20, Math.PI / 4))); check('and it is drawn', p > 60, `${p} pixels are others`);
  L.play('wave', { side: 1 }); for (let i = 0; i < 24; i++) step(L, {}); const right = L.worldOffset(L.J.handL); check('a side said to play is the world\'s: his right hand waves', right[1] > 3 && right[2] > 20, right.map(f1).join(', ')); check('his planted feet and his events are the world\'s', (() => { const q = made({ lefty: true }, { frame: true }); return q.planted.R[1] > 0 && q.planted.L[1] < 0; })());
}

console.log('12. at random');
{
  // a clock that stands still (a foe held by a spell, a frozen frame): half way through each, a step of 0 of the same
  const HALF = { 'a blow on the shield': [{ off: 'shield' }, { pose: 'shield' }, { guardHit: 1, guardN: 1 }], 'the shield going up': [{ off: 'shield' }, {}, { pose: 'shield' }], 'on its way to his back': [{ off: 'shield' }, {}, { hold: [.5, 30, 5, 12] }], 'a rifle on its way there': [{ weapon: 'rifle' }, {}, { climb: true, vz: 30 }], 'a rifle raised': [{ weapon: 'rifle' }, {}, { aimGun: .6 }], 'one thing for another': [{ off: 'shield' }, { off: 'torch' }, {}], 'a lantern swinging': [{ off: 'lantern' }, { v: 85 }, {}], 'a lean on a board': [{ off: 'shield' }, { board: true, v: 70 }, { boardLean: 1 }], 'a push there': [{ off: 'shield' }, { board: true, v: 70 }, { boardPush: .3 }], 'out of cover': [{ weapon: 'bow' }, { cover: 'tall' }, { leanOut: .6, aimBow: 1 }], 'a loading': [{ weapon: 'rifle' }, {}, { act: 'reload', actBeat: 'out', actU: .5 }], 'a book opened': [{ off: 'book', weapon: null }, {}, { act: 'read', actBeat: 'open', actU: .3 }], 'a blow from a seat': [{ off: 'shield' }, { seat: 7, fights: true, pose: 'shield' }, { attack: E.move('slash', .5, 'wind') }], 'a bash': [{ off: 'shield' }, {}, { attack: E.move('shieldbash', .5, 'wind') }] }, moved = [];
  for (const n in HALF) for (const frame of [true, false]) { const [o, pre, st] = HALF[n], r = made(o, { ...pre, frame }), now = { ...pre, frame, ...st }; for (let i = 0; i < 3; i++) step(r, now); const J = { ...r.J }, t = r.tip('L'), s = { x: r.x, y: r.y, z: 0, vx: now.v || 0, vy: 0, facing: 0, gait: true, ...now }; delete s.v; r.update(0, s); let d = t && r.tip('L') ? gap(t, r.tip('L')) : 0; for (const k in J) if (J[k]) d = Math.max(d, gap(J[k], r.J[k])); if (d > 1e-6) moved.push(`${n}: ${f1(d)}`); }
  check('a step of 0 half way through a thing moves nothing', !moved.length, moved.slice(0, 6).join('; '));
  const run = seed => {
    const R = E.rng(seed), pick = a => a[Math.floor(R() * a.length)], out = [], bad = [], o = { seed, build: pick(['chibi', 'heroic', 'bulky', 'skeleton']), weapon: pick(['sword', 'bow', 'rifle', 'crossbow', 'gun', null]), off: pick([...THINGS, null]), size: pick([.8, 1, 1.4]), lefty: R() < .2, cape: { len: 5 } }, rig = new E.Humanoid(o), names = Object.keys(E.MOVES); let s = {}, at = null, x = 0, y = 0, fa = 0;
    for (let i = 0; i < 900; i++) {
      if (i % 20 === 0) { s = { gait: R() < .7, frame: R() < .5, v: pick([0, 0, 30, 88, 120]) }; for (const [k, v] of [['pose', () => pick(['shield', 'shield', 'block', 'kneel', 'cheer'])], ['crouch', () => true], ['sprint', () => true], ['guardHit', () => R()], ['parry', () => R()], ['parryBy', () => pick(['hands', 'shield', 'blade'])], ['aimBow', () => R()], ['aimGun', () => R()], ['aimLoose', () => R()], ['aim', () => R() * 2 - 1], ['aimTurn', () => R() * 6 - 3], ['seat', () => 7], ['fights', () => true], ['leanOut', () => R() * 2 - 1], ['leanUp', () => R()], ['cover', () => pick(['low', 'tall'])], ['board', () => pick([true, -1])], ['boardLean', () => R() * 2 - 1], ['boardPush', () => R()], ['boardLow', () => R()], ['air', () => true], ['climb', () => true], ['swim', () => true], ['hurt', () => true], ['down', () => R()], ['flip', () => R()], ['hold', () => [.5, 30, 5, 12]], ['off', () => pick([...THINGS, null])], ['empty', () => true], ['spin', () => R() * 6]]) if (R() < .13) s[k] = v(); if (R() < .15) { s.act = pick(['reload', 'span', 'wave', 'read']); s.actU = R(); } if (R() < .4) { at = new E.Attack(pick(names)); at.start(); } }
      fa += (R() - .5) * .3; const dt = pick([DT, DT, 1 / 120, 0, .05]), q = { ...s, x, y, z: s.air ? 6 : 0, facing: fa, vx: Math.cos(fa) * s.v, vy: Math.sin(fa) * s.v }; delete q.v; x += q.vx * dt; y += q.vy * dt; if (s.act) q.actBeat = E.ACTIONS[s.act].beats[i % E.ACTIONS[s.act].beats.length][0]; if (at && at.busy) { q.attack = at.state; at.update(dt); } rig.update(dt, q);
      const J = rig.J, P = [rig.hand('L'), rig.tip(), rig.tip('L') || [0, 0, 0], rig.flame() || [0, 0, 0]]; for (const k in J) P.push(J[k]); if (!P.every(p => p.every(Number.isFinite))) { bad.push(`step ${i}: a number that is none`); break; }
      for (const [a, b, c, l, m] of [['shL', 'elbowL', 'handL', 'armUpper', 'armLower'], ['shR', 'elbowR', 'handR', 'armUpper', 'armLower'], ['hipL', 'kneeL', 'footL', 'legUpper', 'legLower'], ['hipR', 'kneeR', 'footR', 'legUpper', 'legLower']]) if (s.gait && rig._gaitW >= 1 && (gap(J[a], J[b]) > rig.o[l] * 1.02 || gap(J[b], J[c]) > rig.o[m] * 1.02)) bad.push(`step ${i}: ${b} ${f2(gap(J[a], J[b]))}, ${c} ${f2(gap(J[b], J[c]))} (${Object.keys(s).join(' ')})`);
      if (i % 37 === 0) drawn(rig, pick(['iso', 'side', 'topdown', 'low'])); out.push(P[0][0] + P[1][1] * 3 + P[2][2] * 7);
    } return { bad, sig: out.join() };
  };
  const bad = []; let same = true; for (let k = 1; k <= 24; k++) { const a = run(k); bad.push(...a.bad.slice(0, 2).map(b => `run ${k}, ${b}`)); if (k <= 4 && run(k).sig !== a.sig) same = false; }
  check('24 runs of every word at once: all numbers, no limb longer than it is', !bad.length, bad.slice(0, 5).join('; ')); check('the same twice', same); check('no warning from the engine', !warns.length, warns.slice(0, 3).join(' | '));
  // the engine with the section taken out of it: the figure and a body with a guard and an aim go on as they were
  const src = readFileSync(join(root, CORE), 'utf8'), bar = '/* =============================================================================\n', a = src.indexOf(bar + ' * 30. THE OTHER HAND'), b = src.indexOf(bar, a + bar.length), said = [], ctx = { console: { log() {}, warn: (...q) => said.push(q.join(' ')), error: (...q) => said.push(q.join(' ')) } }; ctx.window = ctx; vm.createContext(ctx); let err = ''; try { vm.runInContext(src.slice(0, a) + src.slice(b), ctx); const X = ctx.My3D2dge, r = new X.Humanoid({ seed: 1 }), h = new X.Mover({ x: 90, y: 90, guard: true, aim: true, cover: true }), map = new X.TileMap({ rows: Array(12).fill('.'.repeat(12)), legend: {}, types: {} }); for (let i = 0; i < 90; i++) { h.update(DT, map, i < 40 ? { block: true } : { aim: i < 80 }); r.update(DT, h.rigState()); r.draw(new SoftCanvas(40, 40), 20, 30, X.VIEWS.iso); } if (r.tip('L') !== null || r.flame() !== null) err = 'it holds something'; } catch (e) { err = String(e.stack || e).split('\n').slice(0, 2).join(' '); }
  check('a copy without the section runs, its left hand empty', !err && a > 0 && !said.length, err || said[0]);
}

console.log(problems.length ? `\noff-hand: FAILED ${problems.length}\n  ${problems.join('\n  ')}` : '\noff-hand: all passed');
process.exit(problems.length ? 1 : 0);
