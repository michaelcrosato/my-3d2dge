// Work done with both hands, and animals stroked, coaxed and carried (engine section 32). Headless.
//   1. each tool's stroke: struck once, at its time; its head comes down on the spot it was told, on every build and size, left-handed too, near and far, low and high; both hands on the wood; nothing through the floor
//   2. a tap is one stroke, held it goes on, let go it plays the one it is in out; a blow that lands ends it before it strikes; he steps up to a spot and back from it, never into a wall; fewer pulls are fewer words
//   3. a turnip pulled up: it comes a little at each pull, is in his hands from give on, he goes back a step and no further than there is floor; what a Mover takes stays with it. A tree shaken
//   4. an animal stroked: his palm is on its coat all the way, of a cat and of a horse, from either side; the animal is told; for how long; when he refuses. Coaxed till the stick is pushed. One in the crook of his arm, at a run
//   5. a tool of the game's own; the manual's own examples; numbers that are none; the same twice; steps of 0 and of 1 s
// Usage: node tools/moves/tools.mjs   (exit code 1 on failure)
import { load } from '../engine-lib.mjs';

const warns = [], E = load({ modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } }), bad = [], DT = 1 / 60, f1 = v => v.toFixed(1), dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const check = (name, ok, saw = '') => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${saw !== '' ? ': ' + saw : ''}`); if (!ok) bad.push(name); };
const map = new E.TileMap({ rows: Array.from({ length: 30 }, (_, r) => (r === 5 ? '#'.repeat(30) : '.'.repeat(30))), legend: { '.': 0, '#': 1 }, types: { 1: { h: 40 } } }), still = { move: [0, 0] };
const TOOLS = ['hoe', 'pick', 'spade', 'axe', 'hammer', 'scythe', 'net'], pen = () => new Proxy({ _no: 1, _r: { _infoCol() {} } }, { get: (t, k) => (k in t ? t[k] : (...a) => { for (const v of a) if (typeof v === 'number' && !Number.isFinite(v)) throw new Error('drawn with a number that is none: ' + String(k)); }) });
const man = (o = {}, at = {}) => { const h = new E.Mover({ x: 200, y: 200, r: 5, ...o }); Object.assign(h, at); h.update(DT, map, still); return h; };

console.log('1. the strokes');
{
  const off = [], when = [], loose = [], low = [], stands = [];
  for (const n of TOOLS) {
    const T = E.TOOLS[n], at = T.beats.reduce((s, [b, d]) => (s.done || b === 'stick' ? { ...s, done: true } : { t: s.t + d }), { t: 0 }).t;
    for (const [tag, o] of [['heroic', { build: 'heroic' }], ['bulky', { build: 'bulky' }], ['chibi', { build: 'chibi' }], ['skeleton', { build: 'skeleton' }], ['left-handed', { build: 'heroic', lefty: true }], ['.6', { size: .6 }], ['1.6', { size: 1.6 }]]) for (const far of [.75, 1, 1.3, 2]) {
      const k = o.size || 1, a = .7, b = { x: 50, y: 50, z: 0, r: 5, facing: a - 1 }; if (k !== 1) b.size = k; const S = [50 + Math.cos(a) * T.reach * k * far, 50 + Math.sin(a) * T.reach * k * far, (T.high || 0) * k], rig = new E.Humanoid({ seed: 2, ...o }); let hits = 0, t = 0, seen = false; const A = new E.Action(n, { body: b, at: S, on: { struck() { hits++; when.push([n, A.t - A.beats[0][1] - at]); } } });
      while (A.update(DT) && t++ < 400) {
        rig.update(DT, A.rigState({ frame: far !== 1 })); const J = rig.J; for (const j of ['handL', 'handR', 'footL', 'footR', 'kneeL', 'kneeR', 'elbowL', 'elbowR']) if (!(J[j][2] > -.01)) low.push(`${n} ${tag} ${j} ${A.beat}`);
        if (hits && !seen) { seen = true; const h = rig.heldAt('head'); if (n !== 'scythe' && !(h && dist(h, S) / k < 1)) off.push(`${n} ${tag} ${far}: ${h && h.map(f1)} for ${S.map(f1)}`); }
        if (A.beat === 'stick' && A._bu > .9 && !o.lefty) { const w = rig._tool; for (const q of ['handR', 'handL']) { const v = J[q].map((c, i) => c - w.n[i]), s = v[0] * w.w[0] + v[1] * w.w[1] + v[2] * w.w[2], d = Math.hypot(...v.map((c, i) => c - w.w[i] * s)); if (!(d < 1.2)) loose.push(`${n} ${tag} ${far} ${q} ${f1(d)}`); } }
      }
      if (hits !== 1) off.push(`${n} ${tag} ${far}: struck ${hits} times`); if (Math.abs(Math.hypot(b.x - S[0], b.y - S[1]) / k / T.reach - 1) > .2 && n !== 'spade') stands.push(`${n} ${tag} ${far}`);
    }
  }
  check('the head of every tool comes down on its spot, on seven figures, from four distances', !off.length, off.slice(0, 3).join('; ')); check('once, as its table has it', when.every(([, d]) => d > -1e-6 && d < 2 * DT), when.filter(([, d]) => !(d > -1e-6 && d < 2 * DT)).slice(0, 3).join('; '));
  check('both hands are on the wood while it is in', !loose.length, loose.slice(0, 4).join('; ')); check('no hand, knee or foot goes through the floor', !low.length, low.slice(0, 3).join('; ')); check('he stands within its reach, however far the spot was', !stands.length, stands.slice(0, 3).join('; '));
  // the scythe goes through its spot: before it and after it on either side of him
  const T = E.TOOLS.scythe, rig = new E.Humanoid({ build: 'heroic' }), b = { x: 0, y: 0, z: 0, r: 5, facing: 0 }, A = new E.Action('scythe', { body: b, at: [T.reach, 0, 1] }); let right = 0, left = 0, near = 99; while (A.update(DT)) { rig.update(DT, A.rigState()); const h = rig.heldAt('head'); if (['strike', 'stick'].includes(A.beat)) { right = Math.max(right, h[1]); left = Math.min(left, h[1]); near = Math.min(near, dist(h, [T.reach, 0, 1])); } } check('the scythe goes from his right through its spot to his left', right > 8 && left < -8 && near < 2.5, [right, left, near].map(f1).join(', '));
  // an axe goes round into a trunk, and down onto a log
  const way = z => { const r = new E.Humanoid({ build: 'heroic' }), B = new E.Action('axe', { body: { x: 0, y: 0, z: 0, r: 5, facing: 0 }, at: [15, 0, z] }); let side = 0; while (B.update(DT)) { r.update(DT, B.rigState()); if (B.beat === 'strike') side = Math.max(side, Math.abs(r.heldAt('head')[1])); } return side; }; check('an axe comes from the side into what stands, and from over his head onto what lies', way(9) > 6 && way(2) < 3, `${f1(way(9))} and ${f1(way(2))} aside`);
  const s = new E.Humanoid({ weapon: 'sword' }), C = new E.Action('hoe', { body: { x: 0, y: 0, z: 0, r: 5, facing: 0 } }); for (let i = 0; i < 25; i++) { C.update(DT); s.update(DT, C.rigState()); } check('his sword is at his hip meanwhile, and what he holds is the hoe', s._sheW > .9 && (s._held || []).some(h => h.id === 'hoe')); s.update(DT, { heldR: 'axe' }); check('carried over a shoulder it has its head too', !!s.heldAt('head') && s.heldAt('head')[2] > 15);
}

console.log('2. pressed, held, struck, walled in');
{
  const go = (name, o, each = () => {}, n = 400) => { const h = man(o.body, o.from), A = h.play(name, { at: o.at, ...o.o }); let i = 0; for (; i < n && h.action; i++) { each(h, A, i); h.update(DT, map, still); } return { h, A, t: i * DT }; };
  let n = 0; const on = { struck: () => n++ }; go('hoe', { at: [215, 200, 0], o: { loop: true, on } }, (h, A, i) => { if (i === 1) A.finish(); }); const tap = n; n = 0; const held = go('hoe', { at: [215, 200, 0], o: { loop: true, on } }, (h, A, i) => { if (i === 150) A.finish(); }); check('a tap is one stroke, held it goes on, and the last is played out', tap === 1 && n === 3 && held.A.finished, `${tap}, ${n} in ${held.t.toFixed(2)} s`);
  n = 0; const hit = go('axe', { at: [215, 200, 9], o: { on } }, (h, A, i) => { if (i === 14) h.knock(1); }); check('a blow that lands on him ends it: nothing is struck', n === 0 && hit.A.done && !hit.A.finished);
  const back = go('axe', { at: [208, 200, 9] }), up = go('axe', { at: [235, 200, 9] }), not = go('axe', { at: [300, 200, 9] }); check('too near he steps back, too far he comes', back.h.x < 197 && up.h.x > 212 && Math.abs(not.h.x - 230) < 1, [back, up, not].map(q => f1(q.h.x)).join(', '));
  const wall = go('hoe', { from: { y: 106 }, at: [200, 112, 0], o: { on } }); check('with a wall behind him he steps back no further than it', wall.h.y > 100.9 && wall.h.y < 102, f1(wall.h.y));
  const S = [0, 1 / 60, 1, .25].map(dt => { const A = new E.Action('pick', { body: { x: 0, y: 0, z: 0, facing: 0 }, at: [14, 0, 0] }), r = new E.Humanoid(); let k = 0; do { r.update(dt, A.rigState()); } while (A.update(dt) && k++ < 200); return Object.values(r.J).every(p => !p || !p.slice || p.every(Number.isFinite)); }); check('steps of 0, of a quarter and of a whole second leave every joint a number', S.every(Boolean));
  const side = new E.Platformer({ x: 100, z: 0, w: 10, h: 30 }), P = new E.Action('spade', { body: side, at: { x: 90, y: side.y || 0, z: 0 } }); const r = new E.Humanoid(); while (P.update(DT)) r.update(DT, P.rigState()); check('the side views\' body digs too, turned to it', side.facing === -1 && Number.isFinite(side.x) && Number.isFinite(side.y || 0), `${side.facing}`);
}

console.log('3. pulled up, shaken');
{
  const h = man({ grab: true }), t = new E.Body({ x: 207, y: 200, r: 3, h: 6 }); t.z = -3; let pulls = 0, gave = 0, z = [], outs = [], hands = 0; const A = h.play('pullUp', { other: t, take: true, on: { pulled: () => { pulls++; z.push(t.z); }, give: () => { gave++; outs.push(A.out); } } }), r = new E.Humanoid({ build: 'heroic' });
  while (!A.done) { h.update(DT, map, still); if (A.done) break; r.update(DT, h.rigState({ frame: true })); if (A.beat === 'show') hands = Math.max(hands, Math.min(...['L', 'R'].map(s => 9 - dist(r.hand(s), [t.x, t.y, t.z + 3])))); } check('three pulls and it comes, a little higher at each', pulls === 3 && gave === 1 && z[0] < z[1] && z[1] < z[2], z.map(f1).join(', '));
  check('he goes back a step with it, it is before his face in both hands, and stays with him', Math.abs(h.x - 191) < .5 && hands > 6.5 && h.holding === t && t.heldBy === h && A.out === 1, `${f1(h.x)}, ${f1(9 - hands)} off his hands`);
  const n = [1, 2].map(pulls => { let k = 0; const h = man(), A = h.play('pullUp', { at: [207, 200, 0], pulls, on: { pulled: () => k++ } }); let i = 0; while (h.action && i++ < 400) h.update(DT, map, still); return [k, i * DT]; }); check('one pull or two are as many words, and sooner over', n[0][0] === 1 && n[1][0] === 2 && n[0][1] < n[1][1] - .3 && n[1][1] < 2.4, n.map(q => q[1].toFixed(2)).join(', '));
  const w = man({}, { y: 105 }); w.play('pullUp', { at: [200, 112, 0], back: 30 }); while (w.action) w.update(DT, map, still); check('no further back than there is floor', w.y > 100.9, f1(w.y));
  const tall = z => { const r = new E.Humanoid({ build: 'heroic' }), A = new E.Action('pullUp', { body: { x: 0, y: 0, z: 0, facing: 0 }, at: [7, 0, z], top: 0 }); for (let i = 0; i < 17; i++) { A.update(DT); r.update(DT, A.rigState()); } return r.J.head[2]; }; check('he bends as low as he must: to a turnip, hardly to a pole', tall(0) < 16 && tall(14) > 21, `${f1(tall(0))} and ${f1(tall(14))}`);
  let k = 0, lo = 0, hi = 0; const q = man(), S = q.play('shakeIt', { at: [211, 200, 0], on: { shook: () => k++ } }); while (q.action) { q.update(DT, map, still); lo = Math.min(lo, S.sway); hi = Math.max(hi, S.sway); } check('a tree is shaken three times, to and fro', k === 3 && lo < -.95 && hi > .95);
}

console.log('4. animals');
{
  for (const [kind, o] of [['cat', {}], ['hound', {}], ['hen', {}], ['sheep', { young: true }], ['horse', {}], ['cow', {}]]) for (const side of [1, -1]) {
    const h = man(), v = new E.Beast({ kind, seed: 3, ...o }), r = new E.Humanoid({ build: 'heroic' }), f = Math.PI / 2 * side; v.update(0, { x: 222, y: 200, z: 0, facing: f }); const A = h.pet(v); let far = 0, told = 0, n = 0, low = 99; if (!A) { check(`a ${kind} is stroked`, false, 'he will not'); continue; }
    while (h.action && n++ < 600) { h.update(DT, map, still); if (!h.action) break; v.update(DT, A.otherState()); r.update(DT, h.rigState({ frame: true })); if (A.beat === 'stroke' && A._bu > .08 && A._bu < .72) { const palm = r.hand(A.side < 0 ? 'L' : 'R'), on = v.stroke(h, E.ease.inOut(A._bu / .74)); far = Math.max(far, dist(palm, on)); told = Math.max(told, v._W.petted ? v._W.petted.w : 0); low = Math.min(low, r.J.head[2]); } }
    check(`a ${o.young ? 'lamb' : kind}, from its ${side > 0 ? 'left' : 'right'}: his palm is on its coat, and it is told`, far < 2.4 && told === 1 && A.finished && (A.tall ? low > 25 : low < 21), `${f1(far)} off at the most, his head at ${f1(low)}`);
  }
  const h = man(), dog = { x: 215, y: 205, z: 0, facing: 0 }, no = [h.pet(null), h.pet({ x: 400, y: 200, z: 0 }), h.pet({ x: 210, y: 200, z: 40 })]; check('none for no animal, one far off or one over his head', no.every(q => q === null)); const A = h.pet(dog, { loop: true }); let i = 0; for (; i < 500 && h.action; i++) { if (i === 400) A.finish(); h.update(DT, map, still); } check('one with no figure of a beast is stroked too, and till he is told to stop', i > 400 && A.finished); h.knock(1); check('not while he is reeling', h.pet(dog) === null);
  const B = man(), lamp = new E.Body({ x: 205, y: 200, r: 2, h: 6, carry: 'hand' }); const g = man({ grab: true }); g.take(lamp); for (let i = 0; i < 40; i++) g.update(DT, map, still); const L = g.pet(dog); check('with a lantern in one hand he strokes with the other', !!L && L.side === -1 && g.holding === lamp, `${L && L.side}`);
  const c = B.play('coax'); for (let i = 0; i < 100; i++) B.update(DT, map, still); const on = !c.done; for (let i = 0; i < 40; i++) B.update(DT, map, { move: [1, 0] }); check('he holds his hand out till the stick is pushed', on && c.done);
  const m = man({ grab: true }), hen = new E.Body({ x: 208, y: 200, r: 3, h: 8, carry: 'cradle' }), v = new E.Beast({ kind: 'hen', seed: 1 }), r = new E.Humanoid({ weapon: 'sword' }); m.take(hen); for (let i = 0; i < 140; i++) { m.update(DT, map, { move: i > 50 ? [1, 0] : [0, 0], sprint: i > 60 }); r.update(DT, m.rigState({ frame: true })); v.update(DT, E.cradled(m, hen).its); }
  const Q = E.cradled(m, hen); check('a hen on his arm at a run: where E.cradled says, at his chest, and told that she is held', m.vx > 100 && dist([hen.x, hen.y, hen.z], [Q.x, Q.y, Q.z]) < 1e-9 && hen.z > 12 && hen.z < 17 && v._W.held.w === 1 && m.rigState().carryCradle === -1, `${f1(m.vx)} a second, ${f1(hen.z)} up`);
  { const near = Math.min(dist(r.hand('L'), [hen.x, hen.y, hen.z]), dist(r.hand('R'), [hen.x, hen.y, hen.z + 6])); check('and his hands are about her', near < 6, f1(near)); } for (let i = 0; i < 60; i++) m.update(DT, map, { move: [0, 0], crouch: i === 5 }); check('crouch sets her down', !m.holding && hen.z === 0);
}

console.log('5. of one\'s own, and nonsense');
{
  const at = (p, a, i, b, j) => p.map((v, k) => v + a[k] * i + b[k] * j); E.tool('rake', { ...E.TOOLS.hoe, long: 23, reach: 17, head(w, K) { for (const i of [-2, -1, 0, 1, 2]) w.rod(at(K.n, K.x, i, K.b, 0), at(K.n, K.x, i, K.b, 2.4), .5, '#8a92a4', .2); } });
  const h = man(), r = new E.Humanoid(); let n = 0, p = null; h.play('rake', { at: [218, 200, 0], on: { struck: () => n++ } }); while (h.action) { h.update(DT, map, still); r.update(DT, h.rigState()); r.draw(pen(), 40, 40, E.VIEWS.iso); if (n && !p) p = r.heldAt('head'); } check('a rake of the game\'s own is worked as the engine\'s are, and the hoe is the hoe still', n === 1 && dist(p, [218, 200, 0]) < 1 && E.TOOLS.hoe.reach === 15 && E.TOOLS.hoe.id === 'hoe');
  const says = f => { try { f(); return ''; } catch (e) { return e.message; } }; check('a table with a slip in it says so', /beats, long and reach/.test(says(() => E.tool('x', {}))) && /name a beat "lft"/.test(says(() => E.tool('x', { ...E.TOOLS.hoe, poses: { lft: {} } }))) && /\{ other \}/.test(says(() => new E.Action('pet', { body: { x: 0, y: 0, z: 0 } }))));
  const odd = [NaN, Infinity, -5, null, 'x', 1e9, true], slips = []; for (const k of ['at', 'pulls', 'back', 'top', 'deep', 'wide', 'high', 'time', 'map']) for (const v of odd) for (const name of ['hoe', 'pullUp', 'shakeIt', 'pet']) { if (k === 'map' && (v === true || v === 'x' || typeof v === 'number')) continue; const b = { x: 0, y: 0, z: 0, r: 5, facing: 0 }, o = { x: 9, y: 0, z: 0 }, r = new E.Humanoid(), q = k === 'at' && typeof v === 'number' ? [v, 0, v] : v; try { const A = new E.Action(name, { body: b, other: o, [k]: q }); for (let i = 0; i < 60; i++) { A.update(.05); r.update(.05, A.rigState()); } if (![b.x, b.y, b.z, b.facing, o.x, o.y, o.z].every(Number.isFinite) || !r.J.handR.every(Number.isFinite)) slips.push(`${name} ${k} ${v}`); } catch (e) { slips.push(`${name} ${k} ${v}: ${e.message}`); } } check('an option that is no number is as one left out', !slips.length, slips.slice(0, 4).join('; '));
  const run = () => { const h = man(), r = new E.Humanoid({ seed: 4 }), out = []; h.play('scythe', { at: [214, 203, 1], loop: true }); for (let i = 0; i < 150; i++) { h.update(DT, map, still); r.update(DT, h.rigState()); out.push(r.J.handR.join()); } return out.join('|'); }; check('the same twice', run() === run());
}
check('no warning from the engine', !warns.length, warns.slice(0, 2).join('; '));
console.log(bad.length ? `\ntools: FAILED ${bad.length}: ${bad.join('; ')}` : '\ntools: all passed'); process.exit(bad.length ? 1 : 0);
