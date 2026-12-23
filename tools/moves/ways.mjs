// Ways, the figure and the actions (engine/my-3d2dge.js, section 35): what an E.Humanoid shows for the words of a wall run along and up, a leap aside on it and a slide down it,
// a rope, a bar, a hook thrown, skates, a sledge and a crawl on the belly; and the three actions any object with x, y, z can play: wallRun, bars, hook. Each case scripted with no
// browser. The rules of E.Mover that say these words have a suite of their own: mover-ways.
//   1. the words: false, null, 0 and what is no number are nothing or harmless; each lets go again; a step of no time and one of a second change nothing that is held
//   2. along a wall: the foot on the stone stands there, in every build and size, on either side; nothing of him and no blade in the wall; leant out from it; his feet are told as steps
//   3. up it: a foot and then the other on it, the hands over his head at the end; a leap aside begins and ends as he hangs, and reaches the way it goes
//   4. down it: a hand and the feet at the stone; on a rope: his feet on the wall, off it in a bound and on it again, sat back, the blade put away
//   5. a bar: both hands at it all the way round, whatever his arms are; over it upside down; his cape goes round with him
//   6. the hook: whirled over his head and thrown ahead; the jerk; hand over hand; drawn along the line he points the way he goes
//   7. what slides: strokes to either side in turn, the push word stops them; sat on the sledge, and the leap onto it; what is under him is drawn, by the word alone
//   8. on his belly: as low as eight units, an elbow stands while he goes past it, no part in the floor, the blade along his leg; by the older word too
//   9. a hit is seen in the place of what he does not hold on to; a blow from one of them is his arm's
//  10. wallRun played: from bank to bank along the wall's face, at either hand, in under a second; cut short anywhere, E.bankOf is a floor
//  11. bars played: through every bar's own place, round as often as told, his hands at each; what it must be told
//  12. the hook played: by the masses it is yanked, hauled or draws him; the other goes free till it bites, is where it says after, and is told how to look; nothing dragged through a wall or into a pit; a miss; cut short
//  13. a cord and a hook drawn: queued piece by piece from the hand that is seen to the place
//  14. at random: every word with any value, two at once, any step: no error, no number that is none
// Usage: node tools/moves/ways.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load({ modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail !== undefined && detail !== '' ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, TAU = Math.PI * 2, f2 = v => (+v).toFixed(2), sub = (a, b) => a.map((v, i) => v - b[i]), len = a => Math.hypot(...a), gap = (a, b) => len(sub(a, b)), KEYS = ['hipC', 'shC', 'head', 'hipL', 'hipR', 'kneeL', 'kneeR', 'footL', 'footR', 'shL', 'shR', 'elbowL', 'elbowR', 'handL', 'handR'];
const rng = seed => { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const BUILDS = [{}, { build: 'heroic' }, { build: 'bulky', weapon: null }, { build: 'skeleton' }, { size: .6 }, { size: 1.6, build: 'heroic' }], named = o => [o.build || 'chibi', o.size].filter(Boolean).join(' ');
/** a figure through a state for so many seconds: st(t, i) its words; each(rig, t, i) after every step */
const show = (o, secs, st, each, base = {}) => { const rig = new E.Humanoid(Object.assign({ seed: 3, cape: true }, o)), n = Math.round(secs / DT); for (let i = 0; i < 40; i++) rig.update(DT, { x: 0, y: 0, z: 0, vx: 0, vy: 0, facing: 0, gait: true, ...base }); for (let i = 0; i < n; i++) { rig.update(DT, { x: 0, y: 0, z: 0, vx: 0, vy: 0, facing: 0, gait: true, ...base, ...st(i * DT, i) }); if (each) each(rig, i * DT, i); } return rig; };
const at = (rig, k) => rig.J[k].map(v => v * (rig.o.size || 1)), joints = rig => KEYS.map(k => rig.J[k]), sound = rig => joints(rig).every(p => p.every(Number.isFinite)) && rig.J.bladeDir.every(Number.isFinite), far = (a, b) => Math.max(...KEYS.map(k => gap(a.J[k], b.J[k])));
const WORDS = { wallRun: 1, wallUp: .5, climbAside: .5, wallDrop: true, ropeDown: true, bar: 1, hookThrow: .5, hookPull: .5, hookHaul: 1.5, hookReel: true, skate: true, sledge: true, prone: true, hooked: .5 };

console.log('1. the words');
{
  const plain = show({}, .5, () => ({})), off = [], stay = [], still = [], late = [];
  for (const w in WORDS) {
    for (const v of [false, null, undefined, 0]) if (far(show({}, .5, () => ({ [w]: v })), plain) > 1e-9) off.push(`${w} ${v}`);
    const a = show({}, 1.2, t => (t < .5 ? { [w]: WORDS[w] } : {})), b = show({}, 1.2, () => ({})); if (far(a, b) > .15) stay.push(`${w} ${f2(far(a, b))}`);
    const r = show({}, .5, () => ({ [w]: WORDS[w] })), J = joints(r).map(p => p.slice()), s = { x: 0, y: 0, z: 0, vx: 0, vy: 0, facing: 0, gait: true, [w]: WORDS[w] }; r.update(0, s); if (Math.max(...joints(r).map((p, i) => gap(p, J[i]))) > 1e-6) still.push(w); r.update(1, s); r.update(DT, s); if (!sound(r)) late.push(w);
  }
  check('false, null and nothing are the figure as it was', !off.length, off.join(', ')); check('each lets go: a while after, he stands as one that never did', !stay.length, stay.join(', ')); check('a step of no time moves no joint', !still.length, still.join(', ')); check('and one of a second leaves every number a number', !late.length, late.join(', '));
  const odd = Object.keys(WORDS).flatMap(w => [NaN, 'no such', -3, 1e9, {}].filter(v => { try { return !sound(show({}, .2, () => ({ [w]: v, wallAt: NaN, barR: -1, skateLean: NaN, sledgeLean: 'a', ropeBound: NaN }))); } catch (e) { return true; } }).map(v => `${w} ${JSON.stringify(v)}`)); check('nonsense for any of them throws nothing and leaves no joint that is none', !odd.length, odd.slice(0, 4).join(', ')); check('a bar that is a game\'s own thing is no bar to hang from', far(show({}, .5, () => ({ bar: { w: 20, h: 3 } })), plain) < 1e-9);
}

console.log('2. along a wall');
for (const o of BUILDS) {
  const sz = o.size || 1, D = 6 * sz, V = 120, vz = t => 70 - 160 * t, say = k => t => ({ x: V * t, y: 0, z: 70 * t - 80 * t * t, vx: V, vz: vz(t), air: true, wallRun: k, wallAt: D }), slips = [], into = [], lean = [], steps = [], hand = [];
  for (const k of [-1, 1]) { const was = [null, null]; let held = [0, 0]; show(o, .9, say(k), (r, t) => {
    if (t > .15) { for (const i of [0, 1]) { const f = at(r, i ? 'footR' : 'footL'), w = [r.x + f[0], r.z + f[2]], on = k * f[1] > D - .93 * sz; if (on && was[i] && held[i] > 1) slips.push(Math.hypot(w[0] - was[i][0], w[1] - was[i][1])); held[i] = on ? held[i] + 1 : 0; was[i] = on ? w : null; }
      for (const q of KEYS) into.push(k * at(r, q)[1] - D); if (r.o.weapon) into.push(k * (at(r, 'handR')[1] + r.J.bladeDir[1] * r.o.bladeLen * sz) - D); lean.push(Math.atan2(-k * (r.J.shC[1] - r.J.hipC[1]), r.J.shC[2] - r.J.hipC[2])); if (!r.o.weapon || k < 0) hand.push(D - k * at(r, k < 0 ? 'handL' : 'handR')[1]); }
    for (const e of r.events) if (e.type === 'step' && e.what === 'wall') steps.push([k, e.foot, t]); }, { x: 0 }); }
  const L = steps.filter(s => s[0] < 0), turns = L.every((s, i) => !i || s[1] !== L[i - 1][1]);
  check(`${named(o)}: the foot on the stone stands, nothing of him is in it, and he leans out`, Math.max(...slips) < .4 * sz && Math.max(...into) < .45 * sz && Math.min(...lean) > .4 && Math.max(...lean) < .9 && turns && L.length >= 3 && L.length <= 9 && (!hand.length || Math.max(...hand) < 1.4 * sz), `a foot slips ${f2(Math.max(...slips))} a step at the most, ${f2(Math.max(...into))} into the wall, ${f2(Math.min(...lean))} to ${f2(Math.max(...lean))} radians, ${L.length} steps told${hand.length ? `, the hand ${f2(Math.max(...hand))} off it` : ''}`);
}

console.log('3. up it, and aside');
for (const o of BUILDS) {
  const sz = o.size || 1, D = 6 * sz, foot = [], steps = []; let end = null; show(o, .5, t => ({ z: 100 * sz * t, vz: 100 * sz, air: true, wallUp: Math.max(.01, t / .5), wallAt: D }), (r, t) => { for (const [i, a, b] of [[1, .03, .11], [0, .17, .27]]) if (t > a && t < b) foot.push(Math.abs(at(r, i ? 'footR' : 'footL')[0] - (D - sz))); for (const e of r.events) if (e.what === 'wall') steps.push(e.foot); end = r; });
  check(`${named(o)}: the right foot, then the left on the wall, and both hands up`, Math.max(...foot) < 1.6 * sz && steps.join('') === 'RL' && end.J.handL[2] > end.J.head[2] && end.J.handR[2] > end.J.head[2], `${f2(Math.max(...foot))} off it, steps ${steps.join('')}`);
}
{
  const seen = {}; for (const k of [-1, 1]) { const hold = show({}, .6, () => ({ climbAside: k * 1e-4, climb: true })); show({}, .72, t => ({ climbAside: k * Math.min(1, Math.max(1e-4, (t - .3) / .36)), climb: true }), (r, t) => { if (Math.abs(t - .48) < .004) seen[k] = r.J.handL[1] + r.J.handR[1] + r.J.head[1] * 2 - (r.J.footL[1] + r.J.footR[1]); if (t > .7) seen['end' + k] = far(r, hold); }); }
  check('a leap aside ends as he hung before it, and reaches the way it goes', seen.end1 < 1.2 && seen['end-1'] < 1.2 && seen[1] > 6 && seen[-1] < -6, `${f2(seen.end1)} and ${f2(seen['end-1'])} apart, ${f2(seen[-1])} and ${f2(seen[1])} to the side`);
}

console.log('4. down it, and on a rope');
for (const o of BUILDS) {
  const sz = o.size || 1, D = 6 * sz, s = []; show(o, .6, t => ({ z: 80 - 60 * t, vz: -60, air: true, wallDrop: true, wallAt: D }), (r, t) => { if (t > .2) s.push(Math.max(Math.abs(at(r, 'footL')[0] - D + .8 * sz), Math.abs(at(r, 'footR')[0] - D + .8 * sz), at(r, 'handL')[0] - D - .5 * sz)); });
  const q = { on: [], off: 0, back: [], tilt: 9, sheathed: 1 }; show(o, 1.6, t => ({ z: 90 - 20 * t, vz: -20, air: true, ropeDown: true, wallAt: D, ropeBound: t > .6 && t < 1.1 ? (t - .6) / .5 : 0 }), (r, t) => { const f = Math.min(at(r, 'footL')[0], at(r, 'footR')[0]) - D; if (t > .25 && t < .6) { q.on.push(Math.abs(Math.max(at(r, 'footL')[0], at(r, 'footR')[0]) - D)); q.tilt = Math.min(q.tilt, r.J.hipC[0] - r.J.shC[0]); q.sheathed = Math.min(q.sheathed, r._sheW); } if (t > .8 && t < .9) q.off = Math.min(q.off, f); if (t > 1.3) q.back.push(Math.abs(Math.max(at(r, 'footL')[0], at(r, 'footR')[0]) - D)); });
  check(`${named(o)}: at the stone as he slides; and on the rope, off it in a bound, and back`, Math.max(...s) < 1.6 * sz && Math.max(...q.on) < 1.6 * sz && q.off < -1.2 * sz && Math.max(...q.back) < 1.6 * sz && q.tilt > 1.5 && q.sheathed === 1, `${f2(Math.max(...s))}; ${f2(Math.max(...q.on))} off it, ${f2(q.off)} in the bound, ${f2(Math.max(...q.back))} after; sat back ${f2(q.tilt)}`);
}

console.log('5. round a bar');
for (const o of BUILDS) {
  const sz = o.size || 1, R = 17 * sz, H = 11.6 * sz, off = [], cape = []; let top = null; show(o, 1.6, t => ({ bar: -1 + 6 * t || 1e-4, barR: R, air: true, z: 40 }), (r, t) => { const a = -1 + 6 * t, hz = r.o.hipZ * sz, b = [-R * Math.sin(a), 0, hz + R * Math.cos(a)]; if (t > .15) { for (const k of ['handL', 'handR']) off.push(Math.hypot(at(r, k)[0] - b[0], at(r, k)[2] - b[2])); const c = r.capeL[0], q = at(r, 'shC'); cape.push(Math.hypot(c.x - q[0], c.y - q[1], c.z - 40 - q[2])); } if (Math.abs(a - Math.PI) < .03) top = r.J.footL[2] - r.J.head[2]; void H; });
  const reach = (o.build === 'skeleton' ? 1.6 : 1.1) * sz; check(`${named(o)}: his hands at it all the way, upside down over it, his cape with him`, Math.max(...off) < reach && top > 12 && Math.max(...cape) < 5.5 * sz, `${f2(Math.max(...off))} off it at the most, his feet ${f2(top)} over his head, the cape ${f2(Math.max(...cape))} from his neck`);
}

console.log('6. the hook');
for (const o of [{}, { build: 'heroic' }, { build: 'bulky' }]) {
  const up = [], pull = [], haul = [[], []]; let end = null; show(o, .5, t => ({ hookThrow: Math.max(.01, t / .5) }), (r, t) => { if (t > .1 && t < .22) up.push(r.J.handL[2] - r.J.head[2]); if (t > .45) end = r.J.handL.slice(); }); show(o, .62, t => ({ hookPull: Math.max(.01, t / .62) }), (r, t) => pull.push([t, r.J.handL[0], r.J.shC[0]])); show(o, 1, () => ({ hookHaul: true }), (r, t) => { if (t > .2) { haul[0].push(r.J.handL[0]); haul[1].push(r.J.handR[0]); } });
  const P = t => pull.find(p => p[0] >= t), swing = a => Math.max(...a) - Math.min(...a), both = haul[0].map((v, i) => Math.abs(v - haul[1][i])); check(`${named(o)}: over his head, out ahead, jerked back, and hand over hand`, Math.min(...up) > 1 && end[0] > 9 && P(.12)[1] - P(.3)[1] > 8 && P(.3)[2] < -4 && swing(haul[0]) > 5 && swing(haul[1]) > 5 && Math.max(...both) > 4, `${f2(Math.min(...up))} over it, ${f2(end[0])} ahead, back by ${f2(P(.12)[1] - P(.3)[1])}, pulls of ${f2(swing(haul[0]))}`);
}
{ const a = [[200, 0], [150, 150], [150, -120]].map(([v, vz]) => { const r = show({}, .4, () => ({ hookReel: true, vx: v, vz, air: true, z: 40 })), d = sub(r.J.handL, r.J.footR); return Math.atan2(d[2], d[0]) - Math.atan2(vz, v); }); check('drawn along the line, from his feet to his hand he points the way he goes, or a little over it', a.every(x => x > -.15 && x < .75), a.map(f2).join()); }

console.log('7. what slides under him');
{
  const side = [], rest = []; show({}, 2.6, t => ({ x: 80 * t, vx: 80, skate: true }), (r, t) => { if (t > .3) side.push(r.J.footR[1] - r.J.footL[1] > 6 ? (r.J.footR[0] < r.J.footL[0] ? 'R' : 'L') : ''); }); show({}, 1.4, t => ({ x: 80 * t, vx: 80, skate: true, skatePush: 0 }), (r, t) => { if (t > .4) rest.push(Math.abs(r.J.footR[0] - r.J.footL[0])); });
  const S = side.filter((s, i) => s && s !== side[i - 1]).join(''); check('strokes to the right and to the left in turn; told no push he glides on both', /^(RL)+R?$|^(LR)+L?$/.test(S) && S.length >= 3 && Math.max(...rest) < 3, S);
  const sat = show({}, .6, () => ({ sledge: true, vx: 90 })), run = show({}, .3, t => ({ sledge: true, vx: 80, sledgeOn: .1 + t })), z = []; show({}, .55, t => ({ x: 80 * t, vx: 80, sledge: true, sledgeOn: Math.min(1, t / .55) }), r => z.push(r.J.hipC[2])); check('sat on the sledge with his knees up and both hands on its rope; and he runs with it and leaps on', sat.J.hipC[2] < 6.5 && sat.J.kneeL[2] > sat.J.hipC[2] && gap(sat.J.handL, sat.J.handR) < 4 && run.J.hipC[2] > 8 && Math.max(...z.slice(30)) > 9, `his hips ${f2(sat.J.hipC[2])} up, ${f2(run.J.hipC[2])} as he runs`);
  const px = say => { const g = { calls: 0, fillStyle: '', globalAlpha: 1, globalCompositeOperation: 'source-over', fillRect(x, y, w, h) { this.calls += /b0703a|d8483a|dce8f1/i.test(this.fillStyle) ? w * h : 0; }, drawImage() {}, save() {}, restore() {}, beginPath() {}, rect() {}, clip() {}, fill() {}, stroke() {}, moveTo() {}, lineTo() {}, arc() {}, closePath() {}, canvas: { width: 128, height: 128 } }; const r = show({ weapon: null, cape: false }, .4, () => say); r.draw(g, 64, 90, E.VIEWS.iso); return g.calls; };
  check('the sledge, the blades and the board are drawn; a board said with no deck is the game\'s to draw', px({ sledge: true, vx: 60 }) > 40 && px({ skate: true, vx: 60 }) > 2 && px({ board: true, deck: 'board', vx: 60 }) > 40 && px({ board: true, vx: 60 }) === 0 && px({}) === 0, [px({ sledge: true, vx: 60 }), px({ skate: true, vx: 60 }), px({ board: true, deck: 'board', vx: 60 })].join());
}

console.log('8. on his belly');
for (const o of BUILDS) {
  const sz = o.size || 1, top = [], low = [], high = [], slips = [], held = [0, 0], was = [null, null]; show(o, 2.4, t => ({ x: 16 * sz * t, vx: 16 * sz, prone: 'low', crawl: true }), (r, t) => { if (t < .5) return; top.push(Math.max(...KEYS.map(k => r.J[k][2] + (k === 'head' ? r.o.headR : 0)))); low.push(Math.min(...KEYS.map(k => r.J[k][2]))); for (const i of [0, 1]) { const h = at(r, i ? 'handR' : 'handL'), w = r.x + h[0], on = r.J[i ? 'handR' : 'handL'][2] < .85; if (on && was[i] !== null && held[i] > 2) slips.push(Math.abs(w - was[i])); held[i] = on ? held[i] + 1 : 0; was[i] = on ? w : null; } }); show(o, .8, () => ({ prone: true, crawl: true }), (r, t) => { if (t > .5) high.push(r.J.head[2] + r.o.headR); });
  check(`${named(o)}: no higher than eight, none of him in the floor, his arms stand as he goes by`, Math.max(...top) < 8.05 && Math.min(...low) > -.6 && Math.max(...slips) < .2 * sz && Math.min(...high) > 9, `${f2(Math.max(...top))} high, ${f2(Math.min(...low))} low, a hand slips ${f2(Math.max(...slips))}; ${f2(Math.max(...high))} with his head up`);
}

{   // the older word for it, crawl: true: his blade along him, where it lay across his face
  const by = (a, b, p) => { const d = sub(b, a), u = Math.max(0, Math.min(1, d.reduce((s, v, i) => s + v * (p[i] - a[i]), 0) / d.reduce((s, v) => s + v * v, 0))); return gap(a.map((v, i) => v + d[i] * u), p); }, face = [], low = []; let hip = null;
  show({ weapon: 'sword' }, 1.2, () => ({ crawl: true, vx: 20, gait: false }), (r, t) => { if (t < .4) return; const h = r.hand('R'), e = r.tip(); face.push(by(h, e, [r.J.head[0] + r.o.headR, r.J.head[1], r.J.head[2]])); low.push(e[2]); }, { gait: false }); show({ weapon: 'sword' }, 1, () => ({ crawl: true, vx: 20 }), r => { hip = r._sheW; }); check('crawl: true, as the side views say it: the blade along his side, none of it before his face, and at his hip with the natural walk', Math.min(...face) > 3 && Math.min(...low) > 0 && hip === 1, `${f2(Math.min(...face))} from his face, its point ${f2(Math.min(...low))} up`);
}

console.log('9. a hit, and a blow');
{
  const off = [], arm = []; const HELD = ['ropeDown', 'bar', 'skate', 'sledge', 'prone', 'hooked'], kept = [], dead = []; for (const w in WORDS) if (w !== 'hooked') for (const [n, st] of [['down', { down: 1 }], ['dead', { pose: 'die' }], ['lying', { down: 1, lie: 'face' }]]) { const as = show({}, .6, () => st), b = show({}, .6, () => ({ ...st, [w]: WORDS[w] })); if (far(as, b) > .05) dead.push(`${w} ${n}`); } check('one who is down or dead is seen so, whatever way is still said', !dead.length, dead.join(', ')); for (const w in WORDS) { const own = show({}, .4, () => ({ hurt: true, hitK: .6, hitFrom: 1, air: true })), hit = show({}, .4, () => ({ [w]: WORDS[w], hurt: true, hitK: .6, hitFrom: 1, air: true })); if (HELD.includes(w)) { const as = show({}, .4, () => ({ [w]: WORDS[w], air: true })); if (gap(as.J.hipC, hit.J.hipC) > 2.5 || (w !== 'hooked' && !(gap(as.J.shC, hit.J.shC) > 1.5 && gap(as.J.head, hit.J.head) > 2 && gap(as.J.footL, hit.J.footL) < 1))) kept.push(`${w} ${f2(gap(as.J.hipC, hit.J.hipC))} ${f2(gap(as.J.shC, hit.J.shC))}`); } else if (far(own, hit) > .01) off.push(`${w} ${f2(far(own, hit))}`); }
  check('a hit is seen in the place of what he does not hold on to', !off.length, off.join(', ')); { const on = { board: true, deck: 'board', vx: 90 }, a = show({}, .4, () => on), b = show({}, .4, () => ({ ...on, hurt: true, hitK: .6, hitFrom: 0 })), c = show({}, .4, () => ({ board: true, vx: 90, hurt: true })), d = show({}, .4, () => ({ board: true, vx: 90 })); if (!(b.J.head[1] !== a.J.head[1] && gap(a.J.head, b.J.head) > 2 && far(c, d) < 1e-9)) kept.push('board'); } check('on a rope, a bar, a board, a sledge, his skates and his belly he goes on through it, and it is seen: his shoulders and his head thrown by it', !kept.length, kept.join(', ')); const blow = E.move('slash', .5, 'active'); for (const w of ['wallRun', 'wallDrop', 'skate', 'sledge']) { const a = show({}, .3, t => ({ [w]: WORDS[w], ...(t > .25 ? { attack: blow } : {}) })), b = show({}, .3, () => ({ [w]: WORDS[w] })); if (!(gap(a.J.handR, b.J.handR) > 3 && gap(a.J.hipC, b.J.hipC) < 2.5)) arm.push(w); } check('a blow struck from one is the arm\'s, his body as it was', !arm.length, arm.join(', '));
}

// a body that is no Mover through an action: each step its figure too; the log has where it is and what it is told
const act = (name, o, opt = {}) => { const b = { x: 0, y: 0, z: 0, r: 5, h: 32, facing: 0, ...o.body }, A = new E.Action(name, { ...o, body: b }), rig = new E.Humanoid({ seed: 2, size: o.size || 1 }), log = [], hz = opt.hz || 120, oth = A.other ? new E.Humanoid({ seed: 4, build: 'skeleton' }) : null; let n = 0; while (A.update(1 / hz) && n++ < 2000) { const s = A.rigState({ gait: true }); rig.update(1 / hz, s); const v = A.other ? A.otherState({ gait: true }) : null; if (oth) oth.update(1 / hz, { facing: 0, ...v }); log.push({ t: A.t, beat: A.beat, x: b.x, y: b.y, z: b.z, s, v, o: A.other && { ...A.other }, hook: A.hook && { ...A.hook }, hand: rig.hand('L'), ok: sound(rig) && (!oth || sound(oth)) }); if (opt.each) opt.each(A, rig, oth, log); if (opt.stop && A.t >= opt.stop) break; } return { A, b, rig, log, oth }; };
const jump = R => Math.max(0, ...R.log.map((l, i) => (i ? Math.hypot(l.x - R.log[i - 1].x, l.y - R.log[i - 1].y, l.z - R.log[i - 1].z) : 0))), beats = R => R.log.map(l => l.beat).filter((b, i, a) => b !== a[i - 1]).join(' ');

console.log('10. a wall run played');
for (const [n, k] of [['the wall at his left', -1], ['the wall at his right', 1]]) {
  const W = { x: 50, y: 9 * k, nx: 0, ny: -k }, R = act('wallRun', { to: [104, 0, 0], wall: W }), run = R.log.filter(l => l.beat === 'run'), end = R.b;
  check(`${n}: along its face, ahead of him, and down at the spot`, beats(R) === 'on run off' && run.every(l => Math.abs(Math.abs(l.y - W.y) - 6) < 1e-9 && l.s.actSide === (k < 0 ? -1 : undefined) && l.s.wallAt === 6 && Math.abs(l.s.facing) < 1e-9) && gap([end.x, end.y, end.z], [104, 0, 0]) < 1e-9 && R.A.t < 1.05 && R.A.t > .7 && jump(R) < 3 && Math.max(...run.map(l => l.z)) > 14 && R.log.every(l => l.ok), `${f2(R.A.t)} s, up to ${f2(Math.max(...run.map(l => l.z)))}, ${f2(jump(R))} in a step at the most`);
}
{
  const banks = [], T = { x: 104, y: 0, z: 12 }; for (let s = .05; s < .95; s += .08) { const R = act('wallRun', { to: T, side: 1 }, { stop: s }); R.A.cancel(); const q = E.bankOf(R.A); banks.push((q.x === 0 && q.z === 0 && R.b.x <= 52) || (q.x === 104 && q.z === 12 && R.b.x > 52)); } check('cut short anywhere, the nearer bank is told, a floor', banks.every(Boolean) && banks.length > 9);
  let why = ''; try { act('wallRun', {}); } catch (e) { why = e.message; } check('and with no spot to go to it says what it needs', /needs \{ to \}/.test(why), why); check('NaN for any of its numbers is as left out', act('wallRun', { to: [104, NaN, NaN], speed: NaN, rise: NaN, off: NaN }).log.every(l => l.ok && Number.isFinite(l.x + l.y + l.z)));
}

console.log('11. bars played');
{
  const B = [[44, 0, 46], [100, 0, 46]], near = [], R = act('bars', { bars: B, to: [146, 0, 0] }, { each: (A, rig, o, log) => { const l = log[log.length - 1], m = /^bar(\d)$/.exec(l.beat); if (m && l.t > .1) { const b = B[m[1] - 1], q = ['L', 'R'].map(k => rig.hand(k)); if (log.filter(x => x.beat === l.beat).length > 14) near.push(...q.map(h => Math.hypot(h[0] - b[0], h[2] - b[2]))); } } });
  const turn = n => Math.max(...R.log.filter(l => l.beat === n).map(l => l.s.bar)); check('from bar to bar, once round the last, and down at the spot', beats(R) === 'leap bar1 fly1 bar2 over land' && turn('bar1') < 1.3 && turn('bar2') > TAU && Math.max(...near) < 1.5 && gap([R.b.x, R.b.y, R.b.z], [146, 0, 0]) < 1e-9 && jump(R) < 3.2 && R.log.every(l => l.ok), `${f2(R.A.t)} s, his hands ${f2(Math.max(...near))} off a bar at the most, ${f2(jump(R))} in a step`);
  const spin = act('bars', { bars: [B[0]], to: [90, 0, 0], turns: [2] }), one = act('bars', { bars: [B[0]], to: [90, 0, 0], turns: 0 }); check('as many times round as it is told', Math.max(...spin.log.map(l => l.s.bar || 0)) > 2 * TAU && Math.max(...one.log.map(l => l.s.bar || 0)) < 1.3); let why = ''; try { act('bars', { to: [9, 0, 0] }); } catch (e) { why = e.message; } check('and with none told it says so', /needs \{ bars/.test(why), why);
  const q = act('bars', { bars: B, to: [146, 0, 0] }, { stop: 1 }); q.A.cancel(); check('let go of over the gap, the nearer bank is told', [0, 146].includes(E.bankOf(q.A).x) && E.bankOf(q.A).z === 0);
}

const V3mid = J => J.hipC.map((v, i) => (v + J.shC[i]) / 2);
console.log('12. a hook played');
const foe = (o = {}) => ({ x: 64, y: 0, z: 0, r: 5, h: 32, facing: Math.PI, vx: 0, vy: 0, vz: 0, ...o });
{
  const Y = act('hook', { other: foe({ mass: .5 }) }), H = act('hook', { other: foe() }), P = act('hook', { other: foe({ mass: 3 }) }), last = R => R.log[R.log.length - 1];
  check('one lighter is yanked off its feet and lies sprawling before him', Y.A.by === 'yank' && beats(Y) === 'whirl throw fly bite strike drag recover' && Math.abs(last(Y).o.x - 22) < .5 && last(Y).v.down === 1 && last(Y).v.lie === 'face' && last(Y).v.hooked > .95 && Math.max(...Y.log.map(l => l.o.z)) > 3 && Y.A.t < 1.35 && Y.log.every(l => l.ok && l.x === 0), `${f2(Y.A.t)} s, ${f2(last(Y).o.x)} off, up to ${f2(Math.max(...Y.log.map(l => l.o.z)))} high`);
  check('its like is hauled in on its feet, a pull at a time', H.A.by === 'haul' && beats(H) === 'whirl throw fly bite strike recover' && Math.abs(last(H).o.x - 14) < .5 && H.log.filter(l => l.beat === 'strike').every(l => l.v.hooked === 'held' && l.s.hookHaul > 0) && H.log.every(l => l.o.z === 0 && !l.v.down) && H.A.t < 1.6, `${f2(H.A.t)} s, ${H.A.pulls} pulls`);
  check('and one heavier draws him to it', P.A.by === 'reel' && last(P).o.x === 64 && Math.abs(P.b.x - 50) < .5 && P.log.some(l => l.s.hookReel), f2(P.b.x)); check('no step of any is a leap', [Y, H, P].every(R => jump(R) < 3.5 && R.log.every((l, i) => !i || Math.hypot(l.o.x - R.log[i - 1].o.x, l.o.z - R.log[i - 1].o.z) < 3.2)));
  const free = Y.log.filter(l => /whirl|throw|fly/.test(l.beat)); { const v = foe({ mass: .5 }), A = new E.Action('hook', { body: { x: 0, y: 0, z: 0 }, other: v }); let n = 0; while (A.update(DT) && n++ < 400) if (/whirl|throw|fly/.test(A.beat)) v.y += .3; const d = Math.atan2(v.y, v.x); check('till it bites the other goes on as it likes, and the hook finds it where it is', v.y > 5 && Math.abs(Math.hypot(v.x, v.y) - 22) < 1 && free.every(l => l.v.hooked === undefined) && Math.abs(A.facing - d) < .1, `${f2(v.x)}, ${f2(v.y)}`); }
  const states = R => [...new Set(R.log.map(l => l.hook.state))].join(' '), tip = Y.log.find(l => l.beat === 'bite'); check('the hook is over his head, out, bitten and gone', states(Y) === 'whirl out bit none' && gap([tip.hook.x, tip.hook.y, tip.hook.z], [64, 0, 16]) < .6, states(Y));
  const M = act('hook', { at: [80, 0, 20], len: 50 }), G = act('hook', { at: [62, 0, 54], to: [104, 0, 0] }), A = act('hook', { at: [62, 0, 54] }); check('out of its reach it bites nothing and comes back', M.A.by === 'miss' && beats(M) === 'whirl throw fly back recover' && Math.max(...M.log.map(l => l.hook.x)) < 51 && M.b.x === 0, beats(M));
  check('a ring over a gap draws him to it and lets him go on to the far side', beats(G) === 'whirl throw fly bite strike over recover' && gap([G.b.x, G.b.z], [104, 0]) < 1e-9 && Math.max(...G.log.map(l => l.z)) > 26 && jump(G) < 3.5 && G.log.every(l => l.ok), `${f2(G.A.t)} s`); check('with nothing told beyond it he ends in the air before it', A.A.spec.hold === true && A.b.z > 20 && Math.abs(A.b.x - 55) < 1, `${f2(A.b.x)}, ${f2(A.b.z)} up`);
}
{
  const cells = f => { const m = new E.TileMap({ w: 20, h: 9, types: { 1: { h: 40 } } }); f(m); return m; }, wall = cells(m => { for (let y = 0; y < 9; y++) m.set(4, y, 1); }), pit = cells(m => { for (let y = 0; y < 9; y++) for (const x of [4, 5]) m.setFloor(x, y, 'water', true); }), go = (map, mass, x = 40) => { const v = foe({ x: x + 90, y: 72, mass }); act('hook', { body: { x, y: 72 }, other: v, map }); return v; };
  const w = go(wall, .5), p = go(pit, .5, 60), q = go(cells(() => {}), .5); check('nothing is dragged through a wall, nor left lying in deep water', w.x > 80 + 3 && p.x > 96 && Math.abs(q.x - 62) < .6, `${f2(w.x)} (the wall ends at 80), ${f2(p.x)} (the water at 96), ${f2(q.x)} on open floor`);
  const lump = act('hook', { other: foe({ mass: .3, rig: { o: {} } }), lump: true }), l = lump.log[lump.log.length - 1]; check('a thing comes to his feet, and is not turned about', Math.abs(l.o.x - 9) < .5 && l.v.facing === undefined && Math.abs(l.o.facing - Math.PI) < 1e-9, f2(l.o.x)); let why = ''; try { act('hook', {}); } catch (e) { why = e.message; } check('and with nothing told to throw at it says so', /needs \{ at \}/.test(why), why);
  const bad = []; for (const o of [{ at: [NaN, NaN, NaN] }, { at: [0, 0, 0] }, { other: foe({ x: 0 }) }, { at: [60, 0, 30], speed: NaN, len: NaN, whirl: NaN, near: NaN }, { other: foe({ mass: NaN }), by: 'yank' }, { other: foe({ h: undefined }), by: 'haul' }]) { try { const R = act('hook', o); if (!R.log.every(l => l.ok && Number.isFinite(l.x + l.y + l.z))) bad.push(JSON.stringify(o)); } catch (e) { bad.push(JSON.stringify(o) + e.message); } } check('nonsense leaves every number a number', !bad.length, bad[0]);
}

console.log('13. a cord and a hook drawn');
{
  const Q = [], r = { view: E.VIEWS.threequarter, w(x, y, z = 0) { return this.view.p(x, y, z); }, queue(x, y, z, fn, o) { Q.push([x, y, z, fn, o]); } }, rig = show({}, .3, () => ({ hookThrow: 1 })), lines = [], g = { fillStyle: '', globalAlpha: 1, globalCompositeOperation: 'source-over', fillRect(x, y) { lines.push([x, y]); } };
  rig.draw({ ...g, fillRect() {}, drawImage() {}, canvas: { width: 64, height: 64 } }, 32, 50, r.view); E.cord(r, rig, [60, 0, 30], { sag: 4 }); const n = Q.length; Q.forEach(q => q[3](g)); const h = rig.hand('L'), cv = E.charView(r.view), a = r.w(0, 0, 0), b = cv.p(h[0], h[1], h[2]), first = lines[0], mid = Q[Math.floor(n / 2)]; check('in pieces, each where it hangs, from the hand as it is seen', n >= 6 && n < 12 && Math.hypot(first[0] - a[0] - b[0], first[1] - a[1] - b[1]) < 1.6 && mid[2] < (h[2] + 30) / 2 - 2 && Q.every(q => q.slice(0, 3).every(Number.isFinite)), `${n} pieces`);
  {   // from straight above people are drawn taller than the world: the hook sits where the chest it has is seen, and at a ring where the ring is
    const top = { view: E.VIEWS.topdown, w(x, y, z = 0) { return this.view.p(x, y, z); }, queue(x, y, z, fn) { Q.push(fn); } }, end = o => { const A = new E.Action('hook', { body: { x: 0, y: 0, z: 0 }, ...o }), his = new E.Humanoid({ seed: 2 }), V = o.other, its = V && new E.Humanoid({ seed: 4 }); while (A.beat !== 'strike') { A.update(DT); his.update(DT, A.rigState()); if (its) its.update(DT, { x: V.x, y: V.y, z: 0, facing: Math.PI, ...A.otherState() }); } Q.length = 0; lines.length = 0; E.drawHook(top, his, A.hook); Q[Q.length - 1](g); return [lines[lines.length - 1], its]; }, V = foe(), [p, its] = end({ other: V }), c = its.worldOffset(V3mid(its.J)), cw = E.charView(top.view), f = top.w(V.x, V.y, 0), s = cw.p(c[0], c[1], c[2]), [q] = end({ at: [60, 0, 40] }), ring = top.w(60, 0, 40);
    check('from straight above it is at the chest as that is drawn, and at a ring where the ring is', Math.hypot(p[0] - f[0] - s[0], p[1] - f[1] - s[1]) < 6 && Math.abs(p[1] - f[1]) > 9 && Math.hypot(q[0] - ring[0], q[1] - ring[1]) < 2.5, `${f2(Math.hypot(p[0] - f[0] - s[0], p[1] - f[1] - s[1]))} from it, ${f2(Math.abs(p[1] - f[1]))} up from its feet; ${f2(Math.hypot(q[0] - ring[0], q[1] - ring[1]))} from the ring`);
  }
  Q.length = 0; for (const s of ['whirl', 'out', 'bit', 'back']) E.drawHook(r, rig, { x: 60, y: 0, z: 20, state: s, turn: 2, taut: .4 }); const k = Q.length; E.drawHook(r, rig, null); E.drawHook(r, rig, { state: 'none' }); E.cord(r, [0, 0, 0], [0, 0, 0]); E.cord(r, { x: 0, y: 0 }, [rig, 'both']); check('the hook too, and nothing for none', k > 20 && Q.length > k && Q.length < k + 12, `${k} pieces, ${Q.length - k} more`); let bad = 0; for (const q of Q) { try { q[3](g); } catch (e) { bad++; } } check('and all of it draws', bad === 0 && lines.every(p => p.every(Number.isFinite)));
}

console.log('14. at random');
{
  const R = rng(5), keys = Object.keys(WORDS), more = ['skateLean', 'skatePush', 'skateBrake', 'sledgeLean', 'sledgeOn', 'ropeBound', 'wallAt', 'barR', 'boardLean'], bad = []; let n = 0;
  for (let f = 0; f < 8 && !bad.length; f++) { const rig = new E.Humanoid({ seed: f, ...BUILDS[f % BUILDS.length], cape: true, hair: f % 2 ? 'long' : 'short', off: f % 3 ? null : 'torch', lefty: f === 5 }); let s = {}, x = 0, z = 0; for (let i = 0; i < 2500; i++) { if (R() < .08) { s = { frame: R() < .5, gait: R() < .8, air: R() < .5 }; for (let k = 0; k < 2; k++) s[keys[Math.floor(R() * keys.length)]] = R() < .15 ? true : (R() - .5) * 4; for (let k = 0; k < 3; k++) s[more[Math.floor(R() * more.length)]] = (R() - .3) * 3; if (R() < .1) s.hurt = true; if (R() < .1) s.down = 1; if (R() < .15) s.attack = E.move('slash', R(), 'active'); if (R() < .1) s.board = R() < .5 ? -1 : true; }
    x += R() * 2; z = Math.max(0, z + (R() - .5) * 3); const dt = R() < .9 ? DT : [0, 1 / 30, .2, 1][Math.floor(R() * 4)]; n++; try { rig.update(dt, { x, y: 0, z, vx: 100 * R(), vy: 0, vz: (R() - .5) * 300, facing: R() * .2, ...s }); } catch (e) { bad.push(e.stack.split('\n').slice(0, 2).join(' ')); break; } if (!sound(rig)) { bad.push(JSON.stringify(s)); break; } } }
  check('every word with any value, two at once, any step: no error and no number that is none', !bad.length, bad[0] || `${n} steps`);
}
const odd = warns.filter(w => !/has no beat|no entry/.test(w)); check('the engine said nothing in its console that it should not', !odd.length, odd.slice(0, 3).join(' | '));

console.log(problems.length ? `\nFAILED: ${problems.length} check(s)\n  ` + problems.join('\n  ') : '\nok: ways');
process.exit(problems.length ? 1 : 0);
