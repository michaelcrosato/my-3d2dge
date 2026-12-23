// Held high (engine/my-3d2dge.js, section 19j's carry: 'high' and 'trophy', and mover.raise): a torch, a lantern, a flag up over the head on a
// straight arm at every gait, eased up and down; a cup in both hands. Each case scripted with no browser.
//   1. asked for nothing: a thing carried in one hand is carried as it was, to the number, and says no word of it
//   2. up as soon as it is taken, in the time it says; the hand of the figure at the thing's foot, standing, walking, running, in a crouch, in the air,
//      with either hand, at any size
//   3. raise: up, down, the other way; what it answers; a thing in both arms, over the head, or none
//   4. down at the waist on hands and knees, while it is picked up and set down, and up again; on a chair; let go of
//   5. a trophy: both arms, every gait and the jump, up out of the lift with no way down between; a crouch sets it down
//   6. held: the figure draws it, on the right side, once it is up off the floor
//   7. at random, with all of them: no error, no number that is none; the same seed, the same run
// Usage: node tools/moves/mover-high.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load({ modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail !== undefined && detail !== '' ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, f2 = v => (+v).toFixed(2), map = () => new E.TileMap({ rows: Array(20).fill('.'.repeat(200)) });
const rng = seed => { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
/** a Mover that takes a thing before it: go(i, hero, thing) the intent of step i; its figure along; the log has every step */
function play({ o = {}, thing = {}, go = () => ({}), steps = 240, size = 1, rig = {} }) {
  const m = map(), h = new E.Mover(Object.assign({ x: 200, y: 160, r: 5, h: 32 * size, grab: true }, o)), T = new E.Body(Object.assign({ x: 206 + 6 * size, y: 160, z: 0, r: 2, h: 8, carry: 'high' }, thing)), r = new E.Humanoid(Object.assign({ build: 'heroic', size, seed: 3, weapon: null }, rig)), log = [];
  for (let i = 0; i < steps; i++) { if (i === 10) h.take(T); h.update(DT, m, go(i, h, T) || {}); T.update(DT, m); const s = h.rigState(); r.update(DT, s); const S = h.carrySide < 0 ? 'L' : 'R', p = r.hand(S); log.push({ raised: h.raised || 0, s, lift: h.lifting, held: h.holding === T, gap: Math.hypot(p[0] - T.x, p[1] - T.y, p[2] - T.z), up: T.z - h.z, sp: Math.hypot(h.vx, h.vy), z: h.z, hand: r.J['hand' + S][2] - r.J['sh' + S][2], other: r.J[S === 'L' ? 'handR' : 'handL'][2] - r.J['sh' + (S === 'L' ? 'R' : 'L')][2] }); }
  return { h, T, r, log, end: log[log.length - 1] };
}
const L = r => r.o.armUpper + r.o.armLower;

console.log('1. asked for nothing');
{
  const go = i => ({ move: i > 40 ? [1, .3] : [0, 0], sprint: i > 140, crouch: i > 200 }), a = play({ thing: { carry: 'hand' }, go }), b = play({ thing: { carry: 'hand' }, go: (i, h) => { if (i === 5) h.raise(true); return go(i); } });
  check('a thing in one hand rides at the side as it did, with no word of an arm held high', a.log.every(l => !l.raised && !('carryHigh' in l.s) && !('heldR' in l.s)) && a.end.s.carryHand === 1 && a.end.up < 13 && a.end.hand < 0, `${f2(a.end.up)} up`);
  check('and raise with nothing in the hand is nothing', JSON.stringify(a.log) === JSON.stringify(b.log) && new E.Mover({ x: 0, y: 0 }).raise(true) === false);
}

console.log('2. up, and where it is');
for (const [n, o] of Object.entries({ stand: {}, walk: { go: i => ({ move: i > 60 ? [.5, 0] : [0, 0] }) }, run: { go: i => ({ move: i > 60 ? [1, 0] : [0, 0] }) }, sprint: { go: i => ({ move: i > 60 ? [1, 0] : [0, 0], sprint: true }) }, crouch: { go: i => ({ crouch: i > 60 }) }, 'the left hand': { o: { carrySide: -1 } }, 'twice as big': { size: 2, o: { r: 9 } }, 'half as big': { size: .5, o: { r: 3 }, thing: { h: 4 } } })) {
  const R = play(o), k = o.size || 1, sd = (o.o || {}).carrySide < 0 ? -1 : 1;
  check(`${n}: the arm straight up, the thing's foot at the hand`, R.end.raised === 1 && R.end.held && R.end.hand > .9 * L(R.r) && R.end.gap < (n === 'sprint' ? 4.5 : 3.2) * k && R.end.s.carryHigh === sd, `${f2(R.end.hand / L(R.r))} of an arm, ${f2(R.end.gap)} from the hand, carryHigh ${R.end.s.carryHigh}`);
}
{ const R = play({}), i0 = R.log.findIndex(l => l.held && !l.lift), i1 = R.log.findIndex(l => l.raised === 1), low = R.log.slice(0, i0).every(l => l.raised === 0); let jump = 0; for (let i = i0 + 1; i < R.log.length; i++) jump = Math.max(jump, Math.abs(R.log[i].up - R.log[i - 1].up)); check('it is picked up as any light thing, and goes up in .28 of a second with no jump', low && Math.abs((i1 - i0) / 120 - .28) < .02 && jump < 1.6, `${f2((i1 - i0) / 120)} s, ${f2(jump)} in a step at the most`);
  let worst = 0; for (const l of R.log.slice(i0 + 8)) worst = Math.max(worst, l.gap); check('all the way up it is at the hand', worst < 4.2, `${f2(worst)} at the most`); }
{ const R = play({ o: { raiseTime: .6 } }), i0 = R.log.findIndex(l => l.held && !l.lift), i1 = R.log.findIndex(l => l.raised === 1), H = play({ o: { highZ: 28, handZ: 13.5 } }); check('raiseTime and highZ are the body\'s to say', Math.abs((i1 - i0) / 120 - .6) < .02 && H.end.up > 25 && H.end.up < 28.5, `${f2((i1 - i0) / 120)} s, ${f2(H.end.up)} up`); }
{ const R = play({ go: i => ({ move: [1, 0], sprint: i > 100, jumpPressed: i === 160 }), steps: 200 }), v = R.log[99].sp, w = R.log[158].sp, F = play({ thing: { carry: 'hand' }, go: i => ({ move: [1, 0], sprint: i > 100 }), steps: 200 }); check('every gait is free with it, and the jump', Math.abs(v - F.log[99].sp) < 1e-9 && Math.abs(w - F.log[158].sp) < 1e-9 && R.log.slice(160).some(l => l.z > 20) && R.end.held && R.end.raised === 1, `${f2(v)}, ${f2(w)} a second`); }

console.log('3. raise');
{
  const said = [], R = play({ thing: { carry: 'hand' }, steps: 420, go: (i, h) => { if (i === 60) said.push(h.raise(true)); if (i === 160) said.push(h.raise(false)); if (i === 260) said.push(h.raise()); if (i === 360) said.push(h.raise()); return {}; } }), at = i => R.log[i];
  check('up, down, and the other way each time, with any thing in one hand', said.join() === 'true,true,true,true' && at(59).raised === 0 && at(110).raised === 1 && at(210).raised === 0 && at(310).raised === 1 && at(410).raised === 0 && at(110).hand > 0 && at(210).hand < 0 && !('carryHigh' in at(210).s), [59, 110, 210, 310, 410].map(i => at(i).raised).join());
  { const J = R.log.map(l => l.hand); let m = 0; for (let i = 50; i < 420; i++) m = Math.max(m, Math.abs(J[i] - J[i - 1])); check('the arm eases both ways', m < 1.4, `${f2(m)} in a step at the most`); }
  const no = c => { let q = null; play({ thing: { carry: c }, go: (i, h) => { if (i === 100) q = h.raise(true); return {}; } }); return q; }; check('a thing in both arms, one over the head and a trophy are not raised by it', no('arms') === false && no(undefined) === false && no('trophy') === false);
}

console.log('4. down, and up again');
{
  const R = play({ o: { crawl: true, crawlSpeed: 20 }, steps: 420, go: i => ({ crouch: i > 100 && i < 260, move: i > 120 ? [.5, 0] : [0, 0] }) }); check('on hands and knees it is at the ground in the hand, and goes up as he stands', R.log[240].raised === 0 && R.log[240].up < 2 && !('carryHigh' in R.log[240].s) && R.end.raised === 1 && R.end.hand > 0, `${f2(R.log[240].up)} then ${f2(R.end.up)} up`);
  const P = play({ go: (i, h) => { if (i === 120) h.putDown(); return {}; } }), Q = play({ go: (i, h) => { if (i === 120) h.toss(); return {}; } }); check('set down, thrown: gone from the hand, and none of it left in the state', [P, Q].every(q => !q.end.held && q.h.raised === 0 && !('carryHigh' in q.end.s)) && P.T.z < .01 && Math.max(...[P, Q].flatMap(q => q.log.slice(200).map(l => l.hand))) < 0, `${P.T.z}, ${f2(Q.T.x - 200)} off`);
  const C = play({ steps: 300, go: (i, h) => { if (i === 90) h.sit({ at: [h.x, h.y, 7], facing: 0 }); return {}; } }); check('he sits down with it up, and it is at his hand there', !!C.h.seated && C.end.raised === 1 && C.end.gap < 4 && C.end.hand > .8 * L(C.r), `${f2(C.end.gap)} from the hand`);
}

console.log('5. a trophy');
{
  const R = play({ thing: { carry: 'trophy', r: 4 }, steps: 300, go: i => ({ move: i > 60 ? [1, 0] : [0, 0], sprint: i > 120, jumpPressed: i === 200 }) }), F = play({ thing: { carry: 'hand' }, steps: 300, go: i => ({ move: i > 60 ? [1, 0] : [0, 0], sprint: i > 120 }) });
  check('both arms straight up under it, at a run, a sprint and in a jump', R.end.s.carryTrophy === 1 && R.end.hand > .88 * L(R.r) && R.end.other > .88 * L(R.r) && Math.abs(R.log[118].sp - F.log[118].sp) < 1e-9 && Math.abs(R.log[190].sp - F.log[190].sp) < 1e-9 && R.log.slice(200).some(l => l.z > 20) && R.log[190].gap < 6, `${f2(R.log[190].sp)} a second, ${f2(R.log[190].gap)} from the hand`);
  { const P = play({ thing: { carry: 'trophy', held: 'trophy', r: 4 } }), i0 = P.log.findIndex(l => l.held && !l.lift); let top = -9, dip = 0; for (const l of P.log.slice(i0 - 12)) { top = Math.max(top, l.hand); dip = Math.max(dip, top - l.hand); } check('out of the lift the hands go on up with it, and never down again before his face', dip < .8, `${f2(dip)} down at the most`); }
  const D = play({ thing: { carry: 'trophy', r: 4 }, steps: 260, go: i => ({ crouch: i > 120 && i < 126 }) }); check('a crouch sets it down', !D.end.held && D.T.z < .01 && !('carryTrophy' in D.end.s));
}

console.log('6. drawn by the figure');
{
  const R = play({ thing: { held: 'torch' } }), i0 = R.log.findIndex(l => l.held && !l.lift), l = play({ thing: { held: 'lantern' }, o: { carrySide: -1 } }), t = play({ thing: { carry: 'trophy', held: 'trophy' } }), c = play({ thing: { held: 'torch' }, o: { crawl: true }, go: i => ({ crouch: i > 90 }) });
  check('its held is said for the hand that has it, from when it is up off the floor', R.log.slice(10, i0).every(q => !('heldR' in q.s)) && R.log.slice(i0).every(q => q.s.heldR === 'torch') && l.end.s.heldL === 'lantern' && !('heldR' in l.end.s) && t.end.s.heldR === 'trophy' && c.end.s.heldR === 'torch' && !('carryHigh' in c.end.s), `from step ${i0}`);
  const p = R.r.heldAt('flame'); check('and the figure holds it: its flame is over his head', p && p[2] > 36, p && p.map(f2).join());
}

console.log('7. at random');
{
  const run = seed => { const q = rng(seed), m = map(), h = new E.Mover({ x: 400, y: 160, r: 5, grab: true, crawl: true, climb: true, swim: true, acrobatics: true, lively: true, analog: seed % 2 === 0, stumble: true, carrySide: seed % 3 ? 1 : -1 }), T = ['high', 'trophy', 'hand', 'high'].map((c, k) => new E.Body({ x: 420 + k * 20, y: 150, r: 2, h: 8, carry: c, held: ['torch', 'trophy', null, 'flag'][k] })), r = new E.Humanoid({ seed, size: 1 }); let c = {}, nan = 0, n = 0, sig = '';
    for (let i = 0; i < 7000; i++) { if (i % 30 === 0) { const a = q() * 6.283, k = q() < .2 ? 0 : 1; c = { move: [Math.cos(a) * k, Math.sin(a) * k], sprint: q() < .3, crouch: q() < .2, jumpPressed: q() < .3 }; } const d = q(); if (d < .01) { if (h.holding) { if (q() < .3) h.toss(); else if (q() < .3) h.putDown(); else h.raise(q() < .3 ? undefined : q() < .5); } else { const t = T[Math.floor(q() * 4)]; if (!t.thrown) { t.x = h.x + 9; t.y = h.y; t.z = h.z; t.vx = t.vy = t.vz = 0; h.take(t); } } } else if (d < .013) h.knock(q() * 6, { weight: q() }); else if (d < .016) h.play(['joy', 'laugh', 'talk', 'sitDown', 'aloft'][Math.floor(q() * 5)]);
      h.update(DT, m, c); c = Object.assign({}, c, { jumpPressed: false }); for (const t of T) t.update(DT, m); const s = h.rigState(); r.update(DT, s); if (![h.x, h.y, h.z, h.raised || 0, ...T.flatMap(t => [t.x, t.y, t.z])].every(Number.isFinite) || !Object.values(r.J).every(p => !p || !p.every || p.every(Number.isFinite)) || (h.raised || 0) < 0 || h.raised > 1) nan++; if (s.carryHigh || s.carryTrophy) n++; if (i % 50 === 0) sig += [h.x, h.y, h.raised].map(v => (+v || 0).toFixed(3)).join() + ';'; if (Math.abs(h.x - 1600) > 1500) h.x = 400; } return { nan, n, sig }; };
  let nan = 0, n = 0, err = ''; try { for (let s = 1; s <= 6; s++) { const R = run(s); nan += R.nan; n += R.n; } } catch (e) { err = String(e.stack).split('\n').slice(0, 3).join(' '); }
  check('six runs of 7000 steps: no error, no number that is none, no arm past its end', !err && nan === 0 && n > 2500, err || `${n} steps with one held up`); check('the same seed gives the same run', !err && run(7).sig === run(7).sig);
}
check('the engine said nothing in its console through all of it', warns.length === 0, warns.slice(0, 3).join(' | '));

console.log(problems.length ? `\nFAILED: ${problems.length} check(s)\n  ` + problems.join('\n  ') : '\nok: held high');
process.exit(problems.length ? 1 : 0);
