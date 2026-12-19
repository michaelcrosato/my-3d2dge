// What a body or a figure does for a while: an entry of E.ACTIONS, hero.play, rig.play, a word of the state (engine section 11c;
// both editions, the Mover's half on the full one). Headless.
// Usage: node tools/moves/act.mjs   (exit code 1 on failure)
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { join } from 'node:path';
import { root, EDITIONS } from '../engine-lib.mjs';

const bad = [], check = (name, ok, saw = '') => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${saw !== '' ? ': ' + saw : ''}`); if (!ok) bad.push(name); };
const ALL = ['hipC', 'shC', 'head', 'hipL', 'hipR', 'kneeL', 'kneeR', 'footL', 'footR', 'shL', 'shR', 'elbowL', 'elbowR', 'handL', 'handR', 'bladeDir'], LEGS = ['hipC', 'hipL', 'hipR', 'kneeL', 'kneeR', 'footL', 'footR'], DT = 1 / 120;
const dist = (p, q) => Math.hypot(...p.map((v, i) => v - q[i])), far = (a, b, keys = ALL) => Math.max(...keys.map(k => dist(a.J[k], b.J[k])));
const world = r => ALL.filter(k => k !== 'bladeDir').map(k => [r.x, r.y, r.z].map((v, i) => v + r._w(r.J[k])[i])), leap = (a, b) => Math.max(...a.map((p, i) => dist(p, b[i])));
const throws = (fn, ...words) => { try { fn(); return false; } catch (e) { return words.every(w => e.message.includes(w)); } };
for (const ed of ['full', 'agent']) {
  const warned = [], ctx = { console: { log() {}, warn: (...a) => warned.push(a.join(' ')), error() {} } }; ctx.window = ctx; vm.createContext(ctx);
  for (const f of [EDITIONS[ed], 'src/mocap/readable.js', 'src/mocap/mocap.js', 'src/mocap/sets/hero.js']) vm.runInContext(readFileSync(join(root, f), 'utf8'), ctx, { filename: f });
  const E = ctx.My3D2dge, { Mocap, MOCAP } = ctx, A = E.ACTIONS, full = ed === 'full', base = { x: 0, y: 0, z: 0, vx: 0, vy: 0, facing: 0 };
  console.log(full ? 'the full engine' : 'the agent edition');
  const rig = o => new E.Humanoid({ seed: 3, build: 'heroic', ...o }), run = (r, n, s, dt = DT) => { for (let i = 0; i < n; i++) r.update(dt, typeof s === 'function' ? s(i) : s); return r; };
  // entries to play with: the two hands up, one arm out, a bow from the waist, a turn on the spot
  const up = (J, w, r, M) => { const z = r.o.hipZ + r.o.torso + 4 + 3 * M.all; J.handL = [2, -3, z]; J.handR = [2, 3, z]; J.elbowL = [1, -4, z - 3]; J.elbowR = [1, 4, z - 3]; J.bladeDir = [0, 0, 1]; };
  A.up = { beats: [['raise', .2], ['hold', .4], ['lower', .2]], mask: 'upper', pose: up };
  A.latch = { beats: [['reach', .2], ['turn', .2], ['let', .2]], mask: 'arm', cancel: ['let'], until: 'move', pose: (J, w, r, M) => { const S = M.side < 0 ? 'L' : 'R'; J['hand' + S] = [7, M.side * 3, 14]; J['elbow' + S] = [3, M.side * 5, 13]; }, contacts: [{ limb: 'hand', on: ['turn'], at: [10, 5, 14] }] };
  A.bow = { beats: [['down', .3], ['up', .3]], pose: J => { for (const k of ['shC', 'shL', 'shR', 'head', 'elbowL', 'elbowR', 'handL', 'handR']) J[k] = [J[k][0] + 5, J[k][1], J[k][2] - 4]; J.hipC = [J.hipC[0] - 2, J.hipC[1], J.hipC[2] - 1]; } };
  A.whirl = { beats: [['whirl', .6]], pose: (J, w, r, M) => { r.spin = 3 * M.u; J.handL = [0, -9, 14]; J.handR = [0, 9, 14]; } };
  A.slump = { word: true, beats: [['back', .3], ['sit', .4], ['shake', .4]], rank: 'hit', fade: .05, instead: ['hurt', 'crouch'], pose: (J, w, r, M) => { J.head = [J.head[0] + (M.beat === 'back' ? -2 : 2), M.beat === 'shake' ? Math.sin(M.u * 12) * 2 : 0, J.head[2] - 2 * M.all]; } };

  // 1. an entry with a slip
  check('a slip in an entry is said in plain words when it is played', throws(() => rig().play({ beats: [['a', 1]], mask: 'uper' }), 'mask', 'uper', 'upper') && throws(() => rig().play({ beats: [['a', 1]], rank: 'big' }), 'rank', 'gesture') && throws(() => rig().play({ beats: [['a', 1]], until: 'walk' }), 'until', 'move')
    && throws(() => rig().play({ beats: [['a', 1]], contacts: [{ limb: 'hand', on: ['b'], at: [0, 0, 0] }] }), 'contact', '"b"', ': a') && throws(() => rig().play('up', { on: { hol: () => {} } }), '"hol"', 'raise, hold, lower, end') && throws(() => rig().play('nothing'), 'nothing', 'latch') && throws(() => rig().play({ beats: [['a', 1]], pose: 'no such' }), 'pose'));
  // 2. what it moves, and what it leaves
  { const go = { ...base, vx: 70 }, a = run(rig(), 60, go), b = run(rig(), 60, go); a.play('up'); run(a, 40, go); run(b, 40, go);
    check('with a mask the legs are exactly the walk\'s, and the arms are its own', far(a, b, LEGS) === 0 && far(a, b, ['handL', 'handR']) > 5);
    const c = run(rig(), 60, go), d = run(rig(), 60, go), e = run(rig(), 60, go); c.play('latch', { side: -1, until: null }); d.play('latch', { until: null }); run(c, 40, go); run(d, 40, go); run(e, 40, go);
    check('one arm, either: the other hand, the head and the legs stay the body\'s', far(c, e, [...LEGS, 'shC', 'head', 'handR', 'bladeDir']) === 0 && far(d, e, [...LEGS, 'shC', 'head', 'handL']) === 0 && dist(c.J.handL, e.J.handL) > 3 && dist(d.J.handR, e.J.handR) > 3); }
  // 3. nothing jumps, and no limb stretches
  { let most = 0, limb = 0, still = 0; const o = rig().o;
    for (const gait of [false, true]) for (const seq of [['up', 'latch', 'bow', 'whirl'], ['whirl', 'bow', 'up', 'latch'], ['latch', 'whirl', 'bow', 'up'], ['bow', 'up', 'whirl', 'latch']]) {
      const r = run(rig(), 60, { ...base, gait }); let last = world(r); for (let i = 0; i < 200; i++) {
        if (i < 60 && i % 5 === 0) r.play(seq[i / 5 % 4], { rank: 'gesture', until: null }) || (r.action && r.action.cancel()); r.update(DT, { ...base, gait }); const now = world(r); most = Math.max(most, leap(last, now)); last = now;
        for (const [a, b, L] of [['shL', 'elbowL', o.armUpper], ['elbowL', 'handL', o.armLower], ['shR', 'elbowR', o.armUpper], ['elbowR', 'handR', o.armLower], ['hipL', 'kneeL', o.legUpper], ['kneeR', 'footR', o.legLower]]) limb = Math.max(limb, dist(r.J[a], r.J[b]) - L);
      }
      const q = run(rig(), 60 + 200, { ...base, gait }); still = Math.max(still, far(r, q));
    }
    check('twelve actions pressed in half a second, one over the other: no joint jumps, no limb is longer than it is, and it ends as it would have stood', most < 8 && limb < .4 && still < .001, `${most.toFixed(1)} units in a step, ${limb.toFixed(2)} over a limb's length, ${still.toFixed(3)} left at the end`); }
  // 4. a shot and a blow are never moved by it
  { let hand = 0, seen = 0; for (const [n, act] of [['a blow', i => ({ attack: E.move('slash', (i % 40) / 40, i < 40 ? 'wind' : i < 80 ? 'active' : 'recover') })], ['an aim', () => ({ point: true, aim: .3 })], ['a cast', () => ({ pose: 'cast' })]]) for (const w of [{ act: 'bow', actBeat: 'down', actU: .9 }, { act: 'whirl', actBeat: 'whirl', actU: .7 }, { act: 'up', actBeat: 'hold', actU: .5 }, { slump: 'sit' }]) {
      const a = run(rig({ weapon: 'staff' }), 60, { ...base, ...w, hurt: false }), b = run(rig({ weapon: 'staff' }), 60, { ...base }); for (let i = 0; i < 110; i++) { a.update(DT, { ...base, ...act(i), ...w }); b.update(DT, { ...base, ...act(i) }); hand = Math.max(hand, dist(a.hand('R'), b.hand('R')), dist(a.hand('L'), b.hand('L')), dist(a.tip(), b.tip())); seen = Math.max(seen, far(a, b)); } }
    check('during a blow, an aim or a cast hand() and tip() are the body\'s own to the bit, whatever is shown over it', hand < 1e-9 && seen > 4, `${hand} off, with ${seen.toFixed(1)} shown`); }
  // 5. its own action gives way to a blow, to the walk, to what the body does
  { const r = run(rig(), 20, base), t = (o, s, n = 3, name = 'up') => { r.snap(base); const P = r.play(name, o); run(r, 10, base); run(r, n, { ...base, ...s }); const on = r.action === P && !P.done; return on; };
    check('its own action ends for a blow of the hand it uses, not for the other hand\'s; one of the whole body ends as the body walks', !t({}, { attack: E.move('slash', .2) }) && t({ side: -1, until: null }, { attack: E.move('slash', .2) }, 3, 'latch') && !t({ until: null }, { attack: E.move('slash', .2) }, 3, 'latch') && t({}, { vx: 60 }) && !t({}, { vx: 60 }, 3, 'bow') && t({ until: null }, { vx: 60 }, 3, 'bow') && !t({}, { act: 'bow', actBeat: 'down', actU: .5 }) && t({ rank: 'move' }, { act: 'bow', actBeat: 'down', actU: .5 }) && !t({}, { slump: 'sit' }));
    r.snap(base); const p = r.play('latch'), q = r.play('up'); run(r, 60, base); const late = r.play('up');
    check('what plays gives way to its own rank in a beat it may be cut short in, and to a higher one at once', !!p && q === null && !!late && p.done && !p.finished && !!r.play('bow', { rank: 'move' }) && late.done); }
  // 6. its moments are told, once each, and its end however it ends
  { const told = (o, n, then) => { const l = [], r = rig(), P = r.play('up', { ...o, on: { raise: () => l.push('raise'), hold: () => l.push('hold'), lower: () => l.push('lower'), end: a => l.push(a.finished ? 'end' : 'cut') } }); for (let i = 0; i < n; i++) { r.update(DT, base); if (then && i === then[0]) then[1](r, P); } return l.join(' '); };
    const got = [told({}, 110), told({ reverse: true }, 110), told({ speed: 400 }, 3), told({ loop: true }, 200), told({}, 60, [50, (r, P) => { P.cancel(); P.cancel(); }]), told({}, 60, [50, r => r.snap(base)]), told({}, 60, [50, r => r.play('bow')]), told({ stay: true }, 200)];
    check('each beat is told once as it begins, in order, and the end once, cut short or not', JSON.stringify(got) === JSON.stringify(['raise hold lower end', 'lower hold raise end', 'raise hold lower end', 'raise hold lower raise hold lower raise', 'raise hold cut', 'raise hold cut', 'raise hold cut', 'raise hold lower']), got.join(' | ')); }
  // 7. what a hand holds, and when
  { const P = new E.Action('latch', { body: { x: 0, y: 0, z: 0 }, side: -1 }), w = []; for (let i = 0; i < 72; i++) { P.update(DT); const c = P.contacts(); w.push(c.length ? +c[0].w.toFixed(2) : 0); if (c.length && (c[0].limb !== 'handL' || c[0].x !== 10 || c[0].z !== 14)) w.push(NaN); }
    check('a contact is whole through its beats, rises before them and falls after, on the hand it uses', w.length === 72 && w[5] === 0 && w[17] > .4 && w[17] < .6 && w.slice(24, 47).every(v => v === 1) && w[53] > .4 && w[53] < .6 && w[65] === 0 && P.done, [w[5], w[17], w[30], w[53], w[65]].join(' ')); }
  // 8. a word of the state: a rule's pose
  { const a = run(rig(), 30, base), b = run(rig(), 30, base); run(a, 30, { ...base, slump: 'sit', hurt: true, crouch: true }); const bent = a.hurtW; run(a, 5, { ...base, slump: 'shake' }); const on = a._slN && a._slN.beat; run(a, 40, base); run(b, 75, base);
    check('a word of the state shows its entry, at the beat it names, in place of today\'s stand-ins, and lets go with the word', bent === 0 && on === 'shake' && far(a, b) < 1e-9);
    const c = rig(), c0 = rig(), low = (w, v) => { c0.t = c.t; c0.snap(base); c.snap({ ...base, [w]: v }); return +(c0.J.head[2] - c.J.head[2]).toFixed(2); }, nod = { word: v => v, beats: [['a', .2], ['b', .4]], pose: (J, w, r, M) => { J.head = [J.head[0], M.side, J.head[2] - 2 * M.all]; } };
    A.countUp = nod; A.countDown = { ...nod, word: v => 1 - v }; A.handWord = { ...nod, word: v => ({ side: v }) }; A.plain = { ...nod, word: true };
    const run1 = (v, n) => { c0.t = c.t; c0.snap(base); c.snap(base); run(c0, n, base); run(c, n, { ...base, plain: v }); return +(c0.J.head[2] - c.J.head[2]).toFixed(2); };
    check('what a word counts is the entry\'s to say: up, down, or a side; true (1 on another screen) runs it from its start', low('countUp', .5) === 1 && low('countUp', 1) === 2 && low('countDown', .25) === 1.5 && low('countDown', 1) === 0 && low('plain', 1) === 0 && Math.abs(run1(true, 36) - 1) < .06 && run1(1, 36) === run1(true, 36) && (low('handWord', -1), c.J.head[1] === -1) && (low('handWord', 1), c.J.head[1] === 1), [low('countUp', .5), low('countDown', .25), run1(1, 36)].join(' '));
    const n = warned.length; run(rig(), 3, { ...base, slump: 'fly' }); run(rig(), 3, { ...base, act: 'unknown', actBeat: 'x' }); check('a beat or an action this copy has not is passed over, with one word in the console', warned.length === n + 2, warned.slice(n).join(' | ').slice(0, 160)); }
  // 9. a clip under the same contract
  { const name = Object.keys(MOCAP.HERO.clips).find(k => !/Loop/.test(k) && !MOCAP.HERO.clips[k].travel), lib = Mocap.load(MOCAP.HERO); A.clip1 = Mocap.action(MOCAP.HERO, name, { until: null, stay: true }); A.clipArm = Mocap.action(MOCAP.HERO, name, { mask: 'armL', beats: [['a', .2], ['b', .3]], until: null });
    const a = Mocap.drive(run(rig(), 5, base), MOCAP.HERO), b = run(rig(), 5, base); a.clips.play(name, { fade: 0, hold: true }); b.play('clip1', { fade: 0 }); let w = 0; for (let i = 0; i < 30; i++) { a.update(DT, base); b.update(DT, base); w = Math.max(w, far(a, b, ALL.slice(0, -1)), Math.abs(a.spin - b.spin), Math.abs(a.downW - b.downW)); }
    // (the blade apart: a held sword hangs from the body's own pose, which the player's clip tips down with it and an entry leaves alone)
    check('a clip made an entry is the clip, joint for joint, on a figure that has no clip player', w < 1e-6, `${name}: ${w.toExponential(1)} off`);
    const go = { ...base, vx: 70 }, c = run(rig(), 60, go), d = run(rig(), 60, go); const P = c.play('clipArm'); run(c, 30, go); run(d, 30, go); check('and it takes a mask, beats and everything else an entry may say', far(c, d, [...LEGS, 'head', 'handR']) === 0 && dist(c.J.handL, d.J.handL) > .5 && Math.abs(P.duration - .5) < 1e-9 && P.beat === 'b');
    // the frame: a clip of the whole body never has the body for good
    const loop = Object.keys(MOCAP.HERO.clips).find(k => /Loop/.test(k) && !lib.clip(k).keys[0].root), play = (frame, o, s, st = {}) => { const r = Mocap.drive(rig({ frame }), MOCAP.HERO); if (o) r.clips.play(loop, o); run(r, 30, { ...base, ...st }); run(r, 40, { ...base, ...st, ...s }); const on = r.clips.playing; run(r, 30, { ...base, ...st }); return [on, r.clips.playing]; };
    check('with the frame on a clip of the whole body lets go as the body walks, strikes or casts; with it off, masked, held or told never to, it plays on', !play(true, {}, { vx: 60 })[0] && !play(true, {}, { attack: E.move('slash', .3) })[0] && !play(true, {}, { pose: 'cast' })[0] && play(false, {}, { vx: 60 })[0] && play(true, { mask: 'upper' }, { vx: 60 })[0] && play(true, { until: null }, { vx: 60 })[0] && play(true, { hold: true }, { vx: 60 })[0]);
    const named = play(true, null, { vx: 60 }, { clip: loop }); check('one the state names comes back as the body stands again', !named[0] && named[1]); }
  // 10. the figure emptied at once
  { const r = run(rig(), 40, base); r.play('up'); run(r, 30, base); r.snap(base); const n = rig(); n.t = r.t; n.phase = r.phase; n.snap(base); const gone = far(r, n), st = { ...base, act: 'up', actBeat: 'hold', actU: 1 }; r.snap(st); const l = run(rig(), 400, st); check('snap leaves nothing of it, and shows one the state names whole', gone < 1e-9 && r.action === null && far(r, l, ['handL', 'handR', 'elbowL', 'bladeDir']) < .3, `${gone} and ${far(r, l, ['handL', 'handR', 'elbowL', 'bladeDir']).toFixed(3)} off`); }
  if (!full) { check('the agent edition has no moves of the body, and its table is there for a game\'s own', Object.keys(A).every(k => !A[k].at) && throws(() => new E.Mover({}), 'full engine')); continue; }

  // 11. on a body: a Mover does it under its own step
  const map = new E.TileMap({ rows: Array(20).fill('.'.repeat(120)) }), hero = o => new E.Mover({ x: 160, y: 160, ...o }), go = (h, n, c) => { for (let i = 0; i < n; i++) h.update(DT, map, typeof c === 'function' ? c(i) : c); return h; };
  { const h = go(hero(), 60, { move: [1, 0] }), v = h.vx, P = h.play('latch', { side: -1 }); go(h, 10, { move: [1, 0] }); const on = h.doing === P && h.action === null && Math.abs(h.vx - v) < 1e-6; go(h, 50, { move: [1, 0] });
    check('an action with a mask leaves the body to its own step; a stick held since before ends it only in the beat it may be cut short in', on && h.doing === null && P.done && !P.finished && P.beat === 'let', [on, P.beat].join(' '));
    A.halfway = { ...A.latch, walk: .5, until: undefined }; for (const o of [{}, { analog: true }]) { const k = go(hero(o), 200, { move: [1, 0] }), w = k.vx, keep = [k.run, k.walk, k.sprintSpeed, k.sneak]; k.play('halfway', { speed: .4 }); go(k, 120, { move: [1, 0] }); const half = k.vx / w; go(k, 200, { move: [1, 0] }); check(`walk: the share of its speed it keeps${o.analog ? ', an analog body too' : ''}, and all of it again after`, Math.abs(half - .5) < .06 && Math.abs(k.vx - w) < 1 && keep.every((q, i) => q === [k.run, k.walk, k.sprintSpeed, k.sneak][i]), half.toFixed(2)); } }
  { const h = go(hero(), 60, { move: [1, 0] }); h.play('bow'); go(h, 30, { move: [1, 0] }); const x = h.x; go(h, 20, { move: [1, 0] }); const stood = h.x === x && !!h.doing; go(h, 1, { move: [0, 0], jumpPressed: true }); go(h, 1, {});
    check('one of the whole body: it stands to it, and a jump ends it', stood && h.doing === null && !h.onGround);
    const ends = (o, fn) => { const k = go(hero(o), 30, {}), l = [], P = k.play('latch', { on: { end: a => l.push(a.finished) } }); go(k, 5, {}); fn(k); go(k, 3, {}); return k.doing === null && P.done && l.join() === 'false'; };
    check('a hit, a roll, a respawn and an action of the way end it, and each says so once', ends({}, k => k.knock({ x: 9, y: 0 })) && ends({}, k => k.dodge(0)) && ends({}, k => k.respawn()) && ends({}, k => k.play('roll', {})) && go(hero(), 9, {}).play('roll') !== null && (k => (k.play('roll'), k.play('latch') === null))(go(hero(), 9, {})));
    const s = go(hero(), 30, {}); s.play('latch', { side: -1 }); go(s, 24, {}); const st = s.rigState(), a = run(rig(), 30, base), b = run(rig(), 30, base), st2 = JSON.parse(JSON.stringify(st)); run(a, 30, st); run(b, 30, st2);
    check('its state names the action and its moment in plain words and numbers, so another screen shows the same figure', st.act === 'latch' && st.actBeat === s.doing.beat && st.actU === s.doing._bu && st.actSide === -1 && far(a, b) === 0 && dist(a.J.handL, run(rig(), 60, base).J.handL) > 3);
    A.no = { ...A.latch, may: (b, o) => !!o.yes }; check('may says no: play answers null', s.play('no') === null && !!go(hero(), 9, {}).play('no', { yes: true })); }
  { const n = {}; for (const k of ['climbUp', 'climbJump', 'vault', 'hopDown', 'roll', 'getUp', 'takedown']) n[k] = A[k] && typeof A[k].at; check('the moves of the body are where they were, and none is shown any other way', Object.values(n).every(t => t === 'function') && !('act' in go(hero(), 9, {}).rigState()) && (h => (h.play('roll'), go(h, 9, {}), !('act' in h.rigState())))(go(hero(), 9, {}))); }
}
console.log(bad.length ? `\nFAILED: ${bad.length} check(s)\n  ` + bad.join('\n  ') : '\nok: an action is an action');
process.exit(bad.length ? 1 : 0);
