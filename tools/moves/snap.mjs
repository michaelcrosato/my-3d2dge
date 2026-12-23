// rig.snap(state): the figure exactly in a state's pose at once, with nothing left of what it did before (engine section 11).
// Headless.
//   1. after a busy life, snapped to each state of figure-same's list, it is a figure just made and snapped the same, in
//      every field it has (a field a later move adds and nobody empties is named here)
//   2. it is the pose of a figure that has held that state for seven seconds, at the same point of its stride
//   3. its clock, its blinks, its random stream and its footsteps go on
//   4. a cast straight out of a calm pose leaves the hand where it does from a stand (D174), standing, walking and running
//   5. the clip player: what played is gone; a clip the state names is on at once and is still the state's afterwards
// Usage: node tools/moves/snap.mjs   (exit code 1 on failure)
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { join } from 'node:path';
import { root, CORE } from '../engine-lib.mjs';
import { STATES } from '../figure-states.mjs';

const bad = [], check = (name, ok, saw = '') => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${saw !== '' ? ': ' + saw : ''}`); if (!ok) bad.push(name); };
const JOINTS = ['hipC', 'shC', 'head', 'hipL', 'hipR', 'kneeL', 'kneeR', 'footL', 'footR', 'shL', 'shR', 'elbowL', 'elbowR', 'handL', 'handR', 'bladeDir'];
const far = (a, b, keys = JOINTS) => Math.max(...keys.map(k => Math.hypot(...a.J[k].map((v, i) => v - b.J[k][i]))));
{
  const ctx = { console: { log() {}, warn() {}, error() {} } }; ctx.window = ctx; vm.createContext(ctx);
  for (const f of [CORE, 'src/mocap/readable.js', 'src/mocap/mocap.js', 'src/mocap/sets/hero.js']) vm.runInContext(readFileSync(join(root, f), 'utf8'), ctx, { filename: f });
  const E = ctx.My3D2dge, { Mocap, MOCAP } = ctx, base = { x: 0, y: 0, z: 0, vx: 0, vy: 0, facing: .4 }, S = STATES(E).filter(([n]) => !/NaN/.test(n));
  const FIG = [{ build: 'heroic', cape: true, hair: 'long', gait: true }, { build: 'chibi', weapon: null, size: 1.3 }], life = (rig, seed) => { let r = seed * 2654435761 >>> 0; const rnd = () => (r = (r * 1103515245 + 12345) % 2147483648) / 2147483648; for (let i = 0; i < 160; i++) { const s = S[rnd() * S.length | 0][1]; for (let k = 0; k < 2; k++) rig.update(1 / 60, Object.assign({}, base, s(i))); if (i % 37 === 5) rig.kick(2); if (i % 41 === 7 && rig.land) rig.land(1.2); } return rig; };
  const same = (a, b, path = '') => { if (Object.is(a, b) || (a == null && b == null) || typeof a === 'function') return null; if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return path || 'itself'; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) { if (['o', 'C', '_rnd', 'clips', 'lastView'].includes(k) && !path) continue; const d = same(a[k], b[k], path ? path + '.' + k : k); if (d) return d; } return null; };
  const left = [], off = []; let n = 0, worst = 0;
  for (const o of FIG) S.forEach(([name, st], q) => {
    const a = life(new E.Humanoid({ ...o, seed: q + 2 }), q + 1), b = new E.Humanoid({ ...o, seed: 1 }), s = Object.assign({}, base, st(3)); n++;
    b.t = a.t; b.phase = a.phase; b.blink = a.blink; a.snap(s); b.snap(s); const d = same(a, b); if (d) left.push(`${name}: ${d}`);
    if (/wind|active|recover|halt|land|flip|toss|die|bonk|stumbling|slip|hotFoot|burning|taunt|offEdge|steer|plunge|under|surface|rungs|climbSlide|slideOn|uphill|downhill|^ice|frozen|thrownOpen|^sick|coughing|^hot$|^wet$|^stuck|from a seat|^act |tumble|^splat$|crumple|up from/.test(name)) return;   // (these are moments, not poses to hold; ice has him as he was when it came; and a cough, a heave, a brow wiped, a shake, a pull at what holds him go round from when they began; a seat begins with getting on)
    // the one that held it really goes over the ground, and ends where the snapped one is, which takes its clock and its stride
    const c = new E.Humanoid({ ...o, seed: 4 }), N = 420, go = i => { const p = { ...s }; p.x = s.x - (s.vx || 0) * (N - 1 - i) / 60; p.y = s.y - (s.vy || 0) * (N - 1 - i) / 60; return p; }; for (let i = 0; i < N; i++) c.update(1 / 60, go(i));
    const d2 = life(new E.Humanoid({ ...o, seed: q + 2 }), q + 1); d2.t = c.t; d2.phase = c.phase; d2.snap(s); for (const k of ['_travPh', '_climbP', '_poP', '_knP', '_hohP', '_shP', '_trnPh', '_slSc', '_slWy', '_frC', '_frS', '_frK']) if (c[k] !== undefined) d2[k] = c[k]; d2.phase = c.phase; d2.update(0, s);
    // (walking over steps: the foot that stands is where it stood; the hips ride on the average of the steps it has walked, and a crawl's hands come down in their own time)
    const steps = c._gf && s.vx, w = steps ? Math.max(0, ...['L', 'R'].filter((k, i) => !c._gfUp[i]).map(k => far(d2, c, ['foot' + k]))) : /^ground crawl/.test(name) ? 0 : far(d2, c); worst = Math.max(worst, /backed/.test(name) ? 0 : w); if (w > (/backed/.test(name) ? .5 : .05) || (steps && far(d2, c, ['hipC']) > 1.5)) off.push(`${name} ${w.toFixed(2)}`);
  });
  check(`after a busy life, snapped to each of ${S.length} states it is a figure just made and snapped the same, in every field`, !left.length, left.slice(0, 5).join('; ') || `${n} snaps`);
  check('and it is the pose of one that has held that state for seven seconds', !off.length, off.slice(0, 8).join('; ') || `within ${worst.toFixed(4)}`);
  // the clock, the blinks, the stream, the footsteps
  const a = new E.Humanoid({ seed: 9, gait: true }), b = new E.Humanoid({ seed: 9, gait: true }), run = { ...base, vx: 70 }; let steps = [0, 0]; const half = r => Math.floor(r.phase / Math.PI);
  for (let i = 0; i < 400; i++) { const h = [half(a), half(b)]; if (i % 30 === 11) a.snap(run); a.update(1 / 60, run); b.update(1 / 60, run); steps[0] += Math.abs(half(a) - h[0]); steps[1] += Math.abs(half(b) - h[1]); }
  check('its clock, its blinks and its random stream go on, and no footstep is lost or sounds twice', a.t === b.t && a.blink === b.blink && Math.abs(steps[0] - steps[1]) <= 1, `${steps.join(' steps against ')}`);
  const w = new E.Humanoid({ seed: 9 }), there = { x: 70, y: -30, z: 12, facing: 2.1 }; for (let i = 0; i < 60; i++) w.update(1 / 60, { ...base, ...there, vx: 60 }); const back = w.snap();
  check('snap() with no state leaves it standing where it is, facing as it did, and returns the figure', back === w && w.x === 70 && w.y === -30 && w.z === 12 && w.facing === 2.1 && far(w, (r => (r.t = w.t, r.phase = w.phase, r.snap({ ...base, ...there })))(new E.Humanoid({ seed: 9 }))) < 1e-9);
  // D174: the hand a cast leaves from, 70 ms in
  const CALM = { teeter: { teeter: 1 }, pant: { pant: true }, stretch: { stretch: 1 }, balance: { balance: true }, sitting: { sit: true } }, got = [], was = [];
  for (const go of [{}, { vx: 40 }, { vx: 85 }]) for (const gait of [false, true]) for (const k in CALM) {
    const hand = (calm, snap) => { const r = new E.Humanoid({ seed: 3, weapon: 'staff', build: 'heroic' }), s = { ...base, ...go, gait }; for (let i = 0; i < 240; i++) r.update(1 / 60, { ...s, ...(calm ? CALM[k] : {}) }); r.phase = 1; r.t = 5; if (snap) r.snap(s); r.phase = 1; for (let i = 0; i < 8; i++) r.update(1 / 120, { ...s, attack: E.move('cast', i / 8 * .3, 'wind') }); return r.hand('R'); };
    const d = (p, q) => Math.hypot(...p.map((v, i) => v - q[i])), plain = hand(false, true); got.push(d(hand(true, true), plain)); was.push(d(hand(true, false), plain));
  }
  check('a cast straight out of a calm pose leaves the hand where it does from none, at a stand, a walk and a run', Math.max(...got) < 1e-9 && Math.max(...was) > 2, `${Math.max(...got).toFixed(4)} off; with no snap up to ${Math.max(...was).toFixed(1)}`);
  // the clip player
  const r = new E.Humanoid({ seed: 5 }); Mocap.drive(r, MOCAP.HERO); const loop = Object.keys(MOCAP.HERO.clips).find(k => /Loop/.test(k)), shot = Object.keys(MOCAP.HERO.clips).find(k => !/Loop/.test(k));
  r.clips.play(shot, { hold: true }); for (let i = 0; i < 40; i++) r.update(1 / 60, base); r.snap(base); const gone = !r.clips.playing && !r.mocap && far(r, (q => (Mocap.drive(q, MOCAP.HERO), q.t = r.t, q.snap(base)))(new E.Humanoid({ seed: 5 }))) < 1e-9;
  r.snap({ ...base, clip: loop }); const on = r.clips.is(loop) && r.clips.w === 1 && r.mocapW === 1 && r.clips.time === 0; for (let i = 0; i < 30; i++) r.update(1 / 60, { ...base, clip: loop }); const on2 = r.clips.is(loop) && Math.abs(r.clips.time - .5 % r.clips.dur) < 1e-6; for (let i = 0; i < 40; i++) r.update(1 / 60, { ...base, clip: null });
  check('a clip that played is gone; one the state names is on at once, runs on from its start, and lets go when the state says so', gone && on && on2 && !r.clips.playing, [gone, on, on2, !r.clips.playing].join());
}
console.log(bad.length ? `\nFAILED: ${bad.length} check(s)\n  ` + bad.join('\n  ') : '\nok: a snap is a snap');
process.exit(bad.length ? 1 : 0);
