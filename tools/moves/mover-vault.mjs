// The vault as it is seen (engine sections 17b and 11p: with the frame's switch on, E.ACTIONS.vault says overWall): a hand on the wall's top, the trunk over it,
// the legs swung round the other side of that hand and through ahead, and nothing of him goes into the wall. Each case scripted with no browser, at the
// engine's own 120 steps a second, over walls of three heights and three depths, at a run, a sprint, a slant and from a stand (as low cover is vaulted), at four sizes.
//   1. the body goes as it ever did: the same way, the same time, the same speed out of it, with the switch and without it
//   2. from seven hundredths of a second into it no foot, knee, shin or hand is in the wall by more than a unit of his own (measured down from its top, of what is
//      more than half a unit inside its faces); as it was, a foot was 5 to 13 under the top coming down
//   3. a hand is on the wall's top for a tenth of a second and more: rig.contacts says which and where; the left, the one with no weapon in it, or the right (side: 1);
//      let go of half way over, it is not taken hold of again as he lands
//   4. no limb is longer or shorter than it is, and at no step does a joint leap
//   5. told no map, the walls' faces are where a spot a step past the far one says they are
//   6. with the switch off its state has none of these words
// Usage: node tools/moves/mover-vault.mjs [--list]   (needs no build and no browser). Exit code 1 on failure; --list: the shortest holds, the quickest joints, what goes into which wall.
import { load } from '../engine-lib.mjs';

const warns = [], E = load({ modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, W = 320, f1 = v => (+v).toFixed(1), len = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const maps = new Map(), wall = (h, deep) => { const k = h + ' ' + deep; if (!maps.has(k)) maps.set(k, new E.TileMap({ tile: 8, rows: Array.from({ length: 50 }, () => '.'.repeat(W / 8) + '#'.repeat(deep / 8) + '.'.repeat(60)), legend: { '#': 1 }, types: { 1: { h } } })); return maps.get(k); };
const BONES = [['hipL', 'kneeL', 'legUpper'], ['kneeL', 'footL', 'legLower'], ['hipR', 'kneeR', 'legUpper'], ['kneeR', 'footR', 'legLower'], ['shL', 'elbowL', 'armUpper'], ['elbowL', 'handL', 'armLower'], ['shR', 'elbowR', 'armUpper'], ['elbowR', 'handR', 'armLower']];
/** one vault: over a wall h high and deep across, at a pace, jumped at from `at` before it (from a stand: from beside it), and the run out of it. -> every step of it */
function vault({ h = 16, deep = 16, pace = 'run', size = 1, at = 15, frame = true, side, map = true }) {
  const M = wall(h, deep), a = pace === 'slant' ? .5 : 0, stand = pace === 'stand', m = new E.Mover({ x: stand ? W - 5 * size - 1 - at * .05 : 200, y: 200, r: 5, vault: h, analog: true, riseRunning: true, landBySpeed: true, acrobatics: true, size, facing: a }), rig = new E.Humanoid({ seed: 3 }), L = []; let t0 = -1, exit = -1;
  for (let i = 0; i < 260 && !(exit >= 0 && L.length > exit + 20); i++) {
    const go = t0 < 0 && (stand ? i === 20 : m.x > W - at * Math.cos(a));
    if (go) { t0 = i; if (stand || side || !map) { const q = M.ledge(m, a, { rise: h }), to = q && m._beyond(M, q); if (!to) return null; m.play('vault', Object.assign({ to, top: q.z }, map ? { map: M } : null, side ? { side } : null)); } }
    m.update(DT, M, { move: stand ? [0, 0] : [Math.cos(a), Math.sin(a)], sprint: pace === 'sprint', jumpPressed: go && !stand, jump: go }); const s = m.rigState({ frame, gait: true, ground: (x, y) => { const g = M.heightAt(x, y); return Math.abs(g - m.z) < 3 ? g : m.z; } }); rig.update(DT, s);
    const on = !!m.action && m.action.name === 'vault'; if (t0 < 0 || (!on && !L.length)) continue; if (!on && exit < 0) exit = L.length;
    const J = Object.fromEntries(Object.entries(rig.J).map(([k, v]) => [k, v.slice()])), P = { footL: J.footL, footR: J.footR, kneeL: J.kneeL, kneeR: J.kneeR, handL: J.handL, handR: J.handR, shinL: J.footL.map((v, k) => (v + J.kneeL[k]) / 2), shinR: J.footR.map((v, k) => (v + J.kneeR[k]) / 2) }; let into = 0, what = '';
    for (const k in P) { const w = rig.worldOffset(P[k]), x = m.x + w[0], g = M.heightAt(x, m.y + w[1]), d = g > 1 && Math.min(x - W, W + deep - x) > .6 * size ? (g - m.z - w[2]) / size : 0; if (d > into) { into = d; what = k; } }
    L.push({ on, u: on ? m.action.u : 1, x: m.x, y: m.y, z: m.z, sp: Math.hypot(m.vx, m.vy), s, J, into, what, holds: (rig.contacts || []).filter(q => q.w > .9 && q.off < size), size });
  }
  return exit < 0 ? null : { L, exit, steps: L.filter(l => l.on).length, out: L[exit] };
}
const PACES = ['run', 'sprint', 'slant', 'stand'], all = []; for (const size of [.5, 1, 1.5, 2]) for (const h of [10, 16, 26]) for (const deep of [8, 16, 24]) for (const pace of PACES) for (const at of [11, 15]) { if (h === 26 && size < 1 || pace === 'stand' && h >= 30 * size) continue; const o = { size, h, deep, pace, at }, V = vault(o); if (V) all.push({ o, V }); }   // (26 is over the head of a man half his size, and from a stand it is cover he vaults, lower than his chest)
if (process.argv.includes('--list')) {
  const nm = o => `size ${o.size} h ${o.h} deep ${o.deep} ${o.pace} ${o.at}`, held = V => V.L.filter(l => l.on && l.holds.length).length * DT;
  console.log('short holds'); for (const q of all.filter(q => q.o.size >= 1 && q.o.h <= 16).sort((a, b) => held(a.V) - held(b.V)).slice(0, 8)) console.log('  ', nm(q.o), held(q.V).toFixed(3), 'from', (q.V.L.findIndex(l => l.holds.length) * DT).toFixed(3));
  const leaps = all.flatMap(({ o, V }) => V.L.flatMap((l, i) => i ? ['hipC', 'shC', 'head', 'kneeL', 'kneeR', 'footL', 'footR', 'handL', 'handR'].map(k => ({ o, k, i, on: l.on, d: len(l.J[k], V.L[i - 1].J[k]) })) : [])).sort((a, b) => b.d - a.d);
  console.log('leaps'); for (const q of leaps.slice(0, 14)) console.log('  ', nm(q.o), q.k, 'step', q.i, f1(q.d)); console.log('leaps over the yard\'s block'); for (const q of leaps.filter(q => q.o.h === 16 && q.o.deep === 16 && q.o.pace !== 'stand').slice(0, 8)) console.log('  ', nm(q.o), q.k, 'step', q.i, q.on, f1(q.d));
  console.log('into it'); for (const q of all.flatMap(({ o, V }) => V.L.map((l, i) => ({ o, i, on: l.on, d: l.into, what: l.what }))).filter(q => q.i > 5 && q.d > .5).sort((a, b) => b.d - a.d).slice(0, 26)) console.log('  ', nm(q.o), q.what, 'step', q.i, q.on, f1(q.d));
  process.exit(0);
}
const name = o => `size ${o.size}, ${o.h} high, ${o.deep} deep, ${o.pace}`;

console.log('\nA vault as it is seen\n');
console.log('1. the body\'s way');
{
  let off = 0, n = 0; for (const pace of PACES) for (const deep of [8, 16]) { const A = vault({ pace, deep }), B = vault({ pace, deep, frame: false }); n++; if (A.L.length !== B.L.length || A.steps !== B.steps) off = 1e9; else A.L.forEach((l, i) => { off = Math.max(off, Math.hypot(l.x - B.L[i].x, l.y - B.L[i].y, l.z - B.L[i].z), Math.abs(l.sp - B.L[i].sp)); }); }
  check('with the switch and without it the body goes the same way, step by step', n === 8 && off === 0, `${off} off`);
  const R = vault({}), S = vault({ pace: 'sprint' }); check('half a second over, and out of it at the speed it came: 85 at a run, 125 at a sprint', Math.abs(R.steps * DT - .5) < .02 && Math.abs(R.out.sp - 85) < 1 && Math.abs(S.out.sp - 125) < 1, `${f1(R.out.sp)} and ${f1(S.out.sp)}`);
}

console.log('2. clear of the wall');
{
  const worst = (from, to) => all.map(({ o, V }) => { const b = V.L.filter((l, i) => i * DT >= from && i * DT < to).reduce((q, l, i) => l.into > q.into ? l : q, { into: 0 }); return { o, into: b.into, what: b.what, u: b.u }; }).sort((a, b) => b.into - a.into), A = worst(.07, 9), B = worst(0, .07);
  check('from seven hundredths of a second into it, and as he runs on, nothing of him is in the wall', all.length > 150 && A[0].into <= 1, `${all.length} vaults, ${f1(A[0].into)} at the most (${name(A[0].o)}: ${A[0].what || 'nothing'})`);
  const yard = all.filter(q => q.o.h === 16 && q.o.deep === 16 && (q.o.pace === 'run' || q.o.pace === 'sprint')), most = Math.max(...yard.map(q => Math.max(...q.V.L.map(l => l.into)))); check('at a run and a sprint over the yard\'s block, at every size, not at any step', yard.length === 16 && most <= .8, `${f1(most)} at the most`);
  check('before that it is the knee he came with, by a little', B[0].into <= 5, `${f1(B[0].into)} at the most (${name(B[0].o)}: ${B[0].what})`);
}

console.log('3. the hand on it');
{
  const held = V => V.L.filter(l => l.on && l.holds.length), short = all.map(({ o, V }) => ({ o, s: held(V).length * DT })).sort((a, b) => a.s - b.s), his = all.filter(q => q.o.size >= 1 && q.o.h <= 16);
  check('at his own size and over it, a hand is on the top for .1 s and more', his.every(q => held(q.V).length * DT >= .1), `least ${(Math.min(...his.map(q => held(q.V).length)) * DT).toFixed(2)} s`);
  check('and smaller, or over a wall to his chest, it is there too', short[0].s > .02, `least ${short[0].s.toFixed(2)} s (${name(short[0].o)})`);
  const none = { holds: [{ limb: 'none', x: 0, y: 0, z: 0 }] }, V = vault({}), h = (held(V)[0] || none).holds[0], R = vault({ side: 1 }), r = (held(R)[0] || none).holds[0]; check('it is the left one, on the wall\'s top a little in from its near edge; side: 1, the right', h.limb === 'handL' && Math.abs(h.z - 16) < 1 && h.x > W && h.x < W + 8 && h.y < 200 && r.limb === 'handR' && r.y > 200, `${h.limb} at ${[h.x, h.y, h.z].map(f1).join(', ')}; ${r.limb} at ${[r.x, r.y, r.z].map(f1).join(', ')}`);
  const spells = all.map(({ o, V }) => ({ o, n: V.L.filter((l, i) => /handL|handR/.test(Object.keys(l.s).join()) && !(i && /handL|handR/.test(Object.keys(V.L[i - 1].s).join()))).length })), again = spells.filter(q => q.n !== 1); check('and once he has let go of it his hand does not go back to it as he lands', !again.length, again.length ? `${again.length} of ${all.length} vaults: ${name(again[0].o)}, held ${again[0].n} times` : `${all.length} vaults, one hold each`);
  const mid = V.L[Math.round(V.steps * .4)].J, mir = R.L[Math.round(R.steps * .4)].J; check('the legs go round the other side of it', (mid.footL[1] + mid.footR[1]) / 2 > 3 && (mir.footL[1] + mir.footR[1]) / 2 < -3, `the feet ${f1((mid.footL[1] + mid.footR[1]) / 2)} to his right; on the right hand ${f1(-(mir.footL[1] + mir.footR[1]) / 2)} to his left`);
}

console.log('4. the figure');
{
  let limb = 0, leap = 0, at = ''; for (const { o, V } of all) V.L.forEach((l, i) => { for (const [p, q, b] of BONES) limb = Math.max(limb, Math.abs(len(l.J[p], l.J[q]) - new Map([['legUpper', 6], ['legLower', 6], ['armUpper', 4.6], ['armLower', 4.6]]).get(b))); if (i) for (const k of ['hipC', 'shC', 'head', 'kneeL', 'kneeR', 'footL', 'footR', 'handL', 'handR']) { const d = len(l.J[k], V.L[i - 1].J[k]); if (d > leap) { leap = d; at = `${k}, ${name(o)}`; } } });
  check('every limb keeps its length', limb < .05, `${limb.toFixed(3)} off at the most`);
  check('and no joint leaps from one step to the next', leap < 5.6, `${f1(leap)} at the most (${at})`);
}

console.log('5. with no map to ask');
{
  const V = vault({ map: false }), w = V.L[10].s; check('the faces are said all the same, the far one a step short of where it lands', w.wallOut !== undefined && Math.abs(w.wallOut - (W + 16 - V.L[10].x)) < 1.5 && w.wallIn < w.wallOut, `said ${f1(V.L[10].x + w.wallOut)}, it is at ${W + 16}`);
}

console.log('6. with the switch off');
{
  const V = vault({ frame: false }), said = [...new Set(V.L.filter(l => l.on).flatMap(l => Object.keys(l.s)))]; check('its state has none of these words', !said.some(k => /^(overWall|wall(Top|In|Out)|hand[LR])/.test(k)), said.join(' '));
}
check('no warning from the engine', !warns.length, warns[0]);
console.log(problems.length ? `\nmover-vault: ${problems.length} FAILED\n  ${problems.join('\n  ')}` : '\nmover-vault: passed');
process.exit(problems.length ? 1 : 0);
