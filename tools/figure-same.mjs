// Is the figure (E.Humanoid) the same, bit for bit, as an older engine's, and the body (E.Mover) that drives it? Two engines side by side in Node: the same seeded
// figures driven through the same states, and after every step each joint, the cape, the hair, the weapon's trail, hand(),
// tip() and the numbers a game reads compared exactly, on one step in 13 every other field too; and pictures, and the pose
// a portrait leaves behind (not the portrait's own picture: its canvas is a browser's). For a change to the poser that must not show (docs/HANDOFF-MOVES.md, Part B): what stands behind a switch, with the switch off.
//   1. rows    the states of tools/figure-states.mjs, in and out of idle, at two facings
//   2. pairs   every state cut into every other part way through its ease: the order the weights are laid on
//   3. mixed   random mixes of states, odd steps (0, 1/480 ... 1 s), teleports, kicks, landings, drawings, portraits
//   4. whole   attacks from wind-up to recovery and into the next, a brake to a stand, uneven ground, every E.ACTIONS,
//              a Mover at random play, every clip of the yard's set over the figure (Mocap.drive), masked and faded
//   5. bodies  an E.Mover of each engine, with any of the switches both have, at the same random play over the same ground: every public field, and
//              every word its rigState says. (A rule of its own that is new must be off till it is asked for; a branch that changes one on purpose reads here what)
// A difference names the figure, the state, the step and the first number that is not the same. What it cannot see: what
// only a browser draws, and a state key that list has not (add it there with the item that brings it).
// Usage: node tools/figure-same.mjs [--with <commit | file>] [--part rows,pairs,mixed,whole,bodies] [--list]
//   --with    the older engine: a commit (its engine/my-3d2dge.js), or a file. Without it, where this branch left main
// No browser, no build. Exit code 1 on a difference.
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, resolve } from 'node:path';
import vm from 'node:vm';
import { root, CORE } from './engine-lib.mjs';
import { SoftCanvas } from './soft-canvas.mjs';
import { STATES, FIGURES } from './figure-states.mjs';

const PARTS = ['rows', 'pairs', 'mixed', 'whole', 'bodies'], TAU = Math.PI * 2, quiet = { log() {}, warn() {}, error() {}, info() {} };
const random = seed => () => { seed = (seed + 0x6D2B79F5) >>> 0; let t = seed; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const git = (...a) => execFileSync('git', ['-C', root, ...a], { encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'pipe'] });

/** an engine from its source, with the clip code and the yard's clips, as a page's scripts would load them. Its
 *  Math.random is seeded and counted: a draw more or less shifts every later one of a game */
function engine(src, name, mocap) {
  const M = Object.create(null); for (const k of Object.getOwnPropertyNames(Math)) M[k] = Math[k];
  const r = random(5); let draws = 0; M.random = () => { draws++; return r(); };
  const ctx = { console: quiet, Math: M }; ctx.window = ctx; vm.createContext(ctx);
  vm.runInContext(src, ctx, { filename: name });
  for (const f of ['src/mocap/readable.js', 'src/mocap/mocap.js', 'src/mocap/sets/yard.js']) vm.runInContext(mocap && f.endsWith('/mocap.js') ? mocap : readFileSync(join(root, f), 'utf8'), ctx, { filename: f });
  const E = ctx.My3D2dge;
  // a game's own weapon and poses: one that moves joints in place, one that reads the figure
  if (E.Humanoid.weapon) E.Humanoid.weapon('same_pole', { length: rig => 14 + rig.o.size, rest: [.3, .5, .8] });
  if (E.Humanoid.pose) E.Humanoid.pose('same_own', (J, w, rig) => { J.handL[2] += 3 * w; J.head[0] += .4 * w; J.kneeR = J.kneeR.map((v, i) => v + (i === 1 ? w : 0)); });
  if (E.Humanoid.pose) E.Humanoid.pose('same_read', (J, w, rig) => { const h = rig.hand('R'); J.handL = J.handL.map((v, i) => v + (J.handR[i] - v) * w * .5); J.elbowL[2] += w * Math.sin(rig.t) * .1 + (h[2] > 1e9 ? 1 : 0); });
  return { E, Mocap: ctx.Mocap, MOCAP: ctx.MOCAP, draws: () => draws };
}

// ---- the comparison: the numbers a game, a drawing or the next step reads, flat; and now and then every field both have
const JOINTS = ['hipL', 'hipR', 'kneeL', 'kneeR', 'footL', 'footR', 'hipC', 'shC', 'shL', 'shR', 'head', 'elbowL', 'elbowR', 'handL', 'handR', 'bladeDir'];
const NUMS = ['t', 'phase', 'hurtW', 'downW', 'dieT', 'atkZ', 'reach', 'spin', 'sq', 'sqV', 'blink', 'facing', 'x', 'y', 'z', 'headYaw', 'headPitch', 'lunge', 'hop'];
const A = new Float64Array(1200), B = new Float64Array(1200), bA = Buffer.from(A.buffer), bB = Buffer.from(B.buffer);
function flat(rig, out) {
  let n = 0; const J = rig.J; const p = v => { out[n++] = v[0]; out[n++] = v[1]; out[n++] = v[2]; };
  for (const k of JOINTS) p(J[k]); for (const k of NUMS) out[n++] = rig[k] === undefined ? -777 : rig[k];
  p(rig.hand('R')); p(rig.hand('L')); p(rig.tip()); p(rig.head());
  for (const strand of [rig.capeL, rig.capeR, rig.hairPts || rig._hairPts]) if (strand) for (const c of strand) { out[n++] = c.x; out[n++] = c.y; out[n++] = c.z; out[n++] = c.px; out[n++] = c.py; out[n++] = c.pz; }
  for (const t of rig.trail || []) { p(t.b); p(t.t); p(t.o); out[n++] = t.age; out[n++] = t.w; }
  return n;
}
/** the first difference of two values, as a path and the two, or null (SKIP: keys left out). A field only the new engine
 *  has is its own; one it no longer sets is a difference */
function diff(a, b, path = '', depth = 0, seen = new Set()) {
  if (Object.is(a, b) || typeof a === 'function' || typeof b === 'function') return null;
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return `${path}: ${String(a)} here, ${String(b)} before`;
  if (depth > 5 || seen.has(a)) return null; seen.add(a);
  for (const k of Object.keys(b)) if (!(k in a) && !skip(k) && b[k] !== undefined) return `${path ? path + '.' : ''}${k}: gone here`;
  for (const k of Object.keys(a)) { if (!(k in b) || skip(k)) continue; const d = diff(a[k], b[k], path ? path + '.' + k : k, depth + 1, seen); if (d) return d; }
  return null;
}
const SKIP = new Set(['o', 'C', 'clips', 'mocap', 'lastView', '_ops', '_wetP', '_pv', '_pcs', '_unroll']);   // (options, drawing buffers, the clip's own data; the cloth's put-back list holds nodes, compared as cape and hair)
const skip = k => SKIP.has(k) || k.startsWith('_sl');   // (_sl...: the action slot's own lists, section 11c; what it lays is in the joints)
const sameNames = (a, b) => diff(a.J, b.J, 'J') || diff(a, b);

if (isMainThread) {
  const args = process.argv.slice(2), opt = k => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : undefined; };
  const parts = (opt('--part') || PARTS.join()).split(','), here = readFileSync(join(root, CORE), 'utf8');
  for (const p of parts) if (!PARTS.includes(p)) { console.error(`no part "${p}" (there are: ${PARTS.join(', ')})`); process.exit(2); }
  if (args.includes('--list')) { const { E } = engine(here, CORE); console.log(STATES(E).map(s => s[0]).join(', ')); process.exit(0); }
  let name = opt('--with'), before, mocap = null;   // (mocap: the clip player of that commit; a file's is this checkout's)
  if (name && existsSync(name)) before = readFileSync(resolve(name), 'utf8');
  else { name = name || git('merge-base', 'HEAD', 'origin/main').trim(); before = git('show', `${name}:${CORE}`); mocap = git('show', `${name}:src/mocap/mocap.js`); name = name.slice(0, 12); }
  const t0 = performance.now(), jobs = parts.flatMap(p => p === 'pairs' ? [0, 1, 2, 3, 4, 5].map(k => [p, k, 6]) : p === 'mixed' ? [0, 1].map(k => [p, k, 2]) : p === 'bodies' ? [0, 1, 2, 3, 4, 5].map(k => [p, k, 6]) : [[p, 0, 1]]);
  console.log(`${CORE} against ${name}${here === before ? ' (the same file: this proves only that the check runs)' : ''}`);
  const res = await Promise.all(jobs.map(job => new Promise((ok, no) => { const w = new Worker(fileURLToPath(import.meta.url), { workerData: { job, here, before, mocap } }); w.on('message', ok); w.on('error', no); })));
  let bad = 0;
  for (const p of parts) { const R = res.filter(r => r.part === p), n = R.reduce((a, r) => a + r.steps, 0), pics = R.reduce((a, r) => a + r.pics, 0), B = R.flatMap(r => r.bad); bad += B.length; console.log(`  ${B.length ? 'FAIL' : 'ok  '} ${p.padEnd(6)} ${n} steps${pics ? `, ${pics} pictures` : ''}${B.length ? `: ${B.length} difference${B.length > 1 ? 's' : ''}` : ': the same, bit for bit'}`); for (const b of B.slice(0, 6)) console.log('         ' + b); }
  console.log(`${bad ? 'NOT the same' : parts.join() === 'bodies' ? 'the same body' : 'the same figure'}, ${((performance.now() - t0) / 1000).toFixed(1)} s`);
  process.exit(bad ? 1 : 0);
} else {
  const { job: [part, share, of], here, before, mocap } = workerData, N = engine(here, 'now'), O = engine(before, 'before', mocap), figs = FIGURES;
  // (words the other engine has not yet, a row that says the word it needs where that is a blow's, an action or a blow that is new: its figure cannot show them, so there is nothing to compare)
  const words = E => ['mass' in E.Mover.prototype && ['mass', 'size'], E.SKINS && ['skin'], E.Humanoid.offs && ['off', 'parryBy', 'guardN', 'aimGun', 'fights', 'leanOut', 'leanUp', 'board'], E.Humanoid.things && ['carryHigh', 'carryTrophy', 'heldR', 'heldL', 'actThing'], E.Action.prototype.finish.length > 0 && ['ringAt'], Object.keys(E.AILMENTS || {}), Object.keys(E.ACTIONS || {})].flat().filter(Boolean), had = new Set(words(O.E)), since = words(N.E).filter(k => !had.has(k)), none = (kind, id) => !!id && !!N.E[kind][id] && !O.E[kind][id];
  const WAYS = !!N.E.cord && !O.E.cord, onLevel = s => (WAYS && s.board && (s.grade || s.camber) ? { ...s, grade: 0, camber: 0 } : s);   // (against an engine from before section 35 three pictures are others on purpose: crawling on his belly a blade lies along him, where it lay across his face; a push on a board that is cut short dies away, where he leapt out of it; and a board on a hill lies on the hill, and his feet with it, where they stood level: there the two are given no hill)
  const fresh = s => since.some(k => k in s) || none('ACTIONS', s.act) || none('MOVES', s.attack && s.attack.spec && s.attack.spec.name) || (WAYS && (s.crawl === true || s.boardPush > 0)), told = E => STATES(E).filter(([, st, word]) => (!word || !!O.E.ACTIONS[word] || !!O.E.MOVES[word]) && !fresh(st(0))), SO = told(O.E), SN = told(N.E).filter(([n]) => SO.some(([m]) => m === n));
  const bad = []; let steps = 0, pics = 0, gone = false;
  const cv = [new SoftCanvas(120, 120), new SoftCanvas(120, 120)], VIEWS = ['iso', 'side', 'topdown'];
  const pair = (o, ...s) => { const seed = s.length ? s[0] : 7, mk = E => new E.Humanoid(Object.assign({ seed, outfit: 'shirt' }, o, o.cape && typeof o.cape === 'object' ? { cape: Object.assign({}, o.cape) } : {})); return [mk(N.E), mk(O.E)]; };
  const say = (where, what) => { gone = true; if (bad.length < 40) bad.push(`${where}: ${what}`); };
  const base = { x: 0, y: 0, z: 0, vx: 0, vy: 0 };
  /** compare the two figures now: what is read, and (deep) every field both have */
  const same = ([a, b], where, deep) => {
    const n = flat(a, A), m = flat(b, B); steps++;
    for (let i = 0; i < n; i++) if (!Number.isFinite(A[i])) { say(where, `a number that is none (place ${i})`); return false; }
    if (n !== m || bA.compare(bB, 0, n * 8, 0, n * 8)) { say(where, sameNames(a, b) || 'hand(), tip() or head() differ'); return false; }
    if (deep) { const d = diff(a, b); if (d) { say(where, d); return false; } }
    return true;
  };
  const step = (P, dt, i, sN, sO, more, where) => { P[0].update(dt, Object.assign({}, base, sN(i), more)); P[1].update(dt, Object.assign({}, base, sO(i), more)); return same(P, where, steps % 13 === 0); };
  const draw = (P, v, where) => { const g = P.map((r, k) => { cv[k].clear(); cv[k]._c = undefined; r.draw(cv[k], 60, 90, (k ? O : N).E.VIEWS[v]); return Buffer.from(cv[k].data); }); pics++; if (g[0].compare(g[1])) say(where, `its picture (${v})`); };
  const portrait = (P, where) => { P.forEach((r, k) => r.drawPortrait && r.drawPortrait(cv[k], 10, 10, 40)); same(P, where + ', after its portrait', true); };

  if (part === 'rows') for (const [fn, o] of figs) for (const facing of [0, 2.2]) for (let q = 0; q < SN.length; q++) {
    const P = pair(o, 3 + q), w = `${fn}, ${SN[q][0]}`; gone = false;
    for (let i = 0; i < 70 && !gone; i++) { const on = i >= 4 && i < 50; step(P, i % 3 ? 1 / 120 : 1 / 60, i, on ? SN[q][1] : SN[0][1], on ? SO[q][1] : SO[0][1], { facing, ...(on && SN[q][1](i).facing !== undefined ? { facing: SN[q][1](i).facing } : {}) }, `${w}, step ${i}`); if (i === 30 && facing) draw(P, VIEWS[q % VIEWS.length], w); if (i === 40 && facing) portrait(P, w); }
  }
  if (part === 'pairs') {   // (each state laid over each other while the first still eases, on one figure after another)
    let k = 0; for (let a = 0; a < SN.length; a++) { if (a % of !== share) continue; const [fn, o] = figs[(a + share) % figs.length], P = pair(o, a + 1); gone = false;
      for (let b = 0; b < SN.length && !gone; b++) { for (let i = 0; i < 4 && !gone; i++) step(P, i % 2 ? 1 / 60 : 1 / 120, k++, SN[a][1], SO[a][1], { facing: .4 }, `${fn}, ${SN[a][0]} (before ${SN[b][0]})`); for (let i = 0; i < 3 && !gone; i++) step(P, 1 / 60, k++, SN[b][1], SO[b][1], { facing: .4 }, `${fn}, ${SN[a][0]} into ${SN[b][0]}, step ${i}`); } }
  }
  if (part === 'mixed') for (let f = 0; f < figs.length; f++) for (let run = 0; run < 4; run++) {
    if ((f * 4 + run) % of !== share) continue;
    const r = random(f * 100 + run), [fn, o] = figs[f], style = run === 3, P = pair(Object.assign({}, o, style ? { gait: undefined } : {}), run === 2 ? undefined : f + 9); gone = false;
    if (style) N.E.style.gait = O.E.style.gait = true;
    let on = [0], x = 0, y = 0, z = 0, fa = 0, big = 0;
    for (let i = 0; i < 1400 && !gone; i++) {
      if (r() < .06) on = Array.from({ length: 1 + (r() * 3 | 0) }, () => r() * SN.length | 0);
      const dt = r() < .9 ? (r() < .5 ? 1 / 120 : 1 / 60) : [0, 1 / 240, 1 / 10, 1 / 480, 1 / 144, big++ < 6 ? .25 : 1 / 60, big < 6 ? 1 : 1 / 90][r() * 7 | 0];
      if (r() < .004) { x += 400; } else { x += r() - .3; y += r() - .5; } if (r() < .01) z = r() < .5 ? 0 : r() * 12; fa += (r() - .5) * .3;
      if (r() < .01) { const v = r() * 3 - 1.5; P.forEach(q => q.kick(v)); } if (r() < .01) { const v = r() * 1.6; P.forEach(q => q.land(v)); }
      const mix = L => j => onLevel(Object.assign({}, ...on.map(q => L[q][1](j)))), where = `${fn}, run ${run}, step ${i} (${on.map(q => SN[q][0]).join(' + ')})`;
      step(P, dt, i, mix(SN), mix(SO), { x, y, z, facing: fa }, where);
      if (!gone && r() < .03) draw(P, VIEWS[r() * VIEWS.length | 0], where); if (!gone && r() < .01) portrait(P, where);
      if (!gone && r() < .01) { P.forEach(q => q.solvePose()); same(P, where + ', solved again', true); }
    }
    if (style) N.E.style.gait = O.E.style.gait = false;
    if (N.draws() !== O.draws()) say(`${fn}, run ${run}`, `${N.draws()} draws of Math.random here, ${O.draws()} before`);
  }
  if (part === 'whole') {
    const moves = Object.keys(N.E.MOVES).filter(m => O.E.MOVES[m]);   // (those both engines have)
    for (const [fn, o] of figs) {
      let P = pair(o, 21); gone = false;   // every blow whole, and cut into the next one's wind-up
      for (const m of moves) for (const [ph, n, cut] of [['wind', 8], ['active', 7], ['recover', 12, m.length % 3]]) for (let i = 0; i < n - (cut || 0) * 3 && !gone; i++) step(P, 1 / 60, i, () => ({ attack: N.E.move(m, i / (n - 1), ph) }), () => ({ attack: O.E.move(m, i / (n - 1), ph) }), { facing: 1 }, `${fn}, ${m}, ${ph} ${i}`);
      if (!gone) draw(P, 'iso', fn + ', after its blows');
      // braking to a stand, at four paces, at once, and told of it only once it stands (dec -1); up and down uneven ground, through the air and back
      for (const dec of [90, 245, 300, 2000, 1e9, -1]) { P = pair(Object.assign({}, o, { gait: true }), 22); gone = false; let v = 85, x = 0; for (let i = 0; i < 260 && !gone; i++) { if (i > 90) v = dec < 0 ? 0 : Math.max(0, v - dec / 120); x += v / 120; const s = () => ({ vx: v, halt: i > (dec < 0 ? 95 + figs.findIndex(q => q[0] === fn) * 3 : 90), air: i > 200 && i < 215, vz: 60 }); step(P, 1 / 120, i, s, s, { x }, `${fn}, braking at ${dec}, step ${i}`); } }
      P = pair(o, 23); gone = false; let x = 0; const g = (a, b) => 3 * Math.floor(a / 14) % 12 + (b > 6 ? 40 : 0);
      for (let i = 0; i < 500 && !gone; i++) { const v = i % 160 < 110 ? 50 : 0; x += v / 60; const air = i % 90 > 80, low = i % 125 > 100, s = () => ({ vx: v, air, vz: 20, ground: g, gait: i > 250, crawl: low ? 'knees' : undefined }); step(P, i % 11 ? 1 / 60 : 0, i, s, s, { x, y: i % 70 / 10, z: g(x, 0) + (air ? 4 : 0) }, `${fn}, uneven ground, step ${i}`); }
      if (N.Mocap && N.MOCAP) {   // every clip over the figure, whole and masked, part faded, over a walk, a hit and a fall
        const set = N.MOCAP.YARD, setO = O.MOCAP.YARD; P = pair(o, 24); gone = false; N.Mocap.drive(P[0], set); O.Mocap.drive(P[1], setO);
        let c = 0; for (const name of Object.keys(set.clips || {})) { if (gone) break; c++; const op = () => Object.assign({ fade: .1, out: .15 }, c % 3 ? {} : { mask: 'upper' }); P.forEach(q => q.clips.play(name, op()));
          for (let i = 0; i < 36 && !gone; i++) { const s = () => i < 12 ? { vx: 50, lookAt: [20, 9, 30] } : i < 20 ? { hurt: true } : i < 26 ? { down: 1 } : c % 2 ? { pose: 'kneel' } : {}; if (i === 30) P.forEach(q => q.clips.stop(.1)); step(P, 1 / 60, i, s, s, { facing: .7 }, `${fn}, clip ${name}, step ${i}`); if (i === 15 && !gone && !(c % 5)) portrait(P, `${fn}, clip ${name}`); } }
        if (!c && !bad.length) say(fn, 'no clips to play: the set has changed its shape');
      }
    }
    const OTHER = N.E.lieBy && !O.E.lieBy ? ['getUp', 'lifted'] : [];   // (against an engine from before section 25: getting up has a new picture on purpose, and a play that takes the feet off the ground makes no step of them)
    const alone = (E, n) => { try { const r = new E.Humanoid({ seed: 1 }), b = { x: 0, y: 0, z: 0, r: 5, facing: 0 }; r.play(E.ACTIONS[n]); for (let i = 0; i < 9; i++) r.update(1 / 60, { ...b, vx: 0, vy: 0 }); return true; } catch (e) { return !!E.ACTIONS[n].at; } };   // (one the older engine cannot play by itself, a word that wants its value, is not asked)
    for (const name of Object.keys(N.E.ACTIONS).filter(n => O.E.ACTIONS[n] && !OTHER.includes(n) && alone(O.E, n))) for (const [fn, o] of figs.slice(0, 3)) {   // the engine's own actions, in the states they give (one engine's, to both)
      const P = pair(o, 31), V = pair(o, 32), b = { x: 0, y: 0, z: name === 'hopDown' ? 40 : 0, r: 5, facing: 0 }, v = { x: 12, y: 0, z: 0, r: 5, facing: 0 }; let A1; try { A1 = new N.E.Action(name, { body: b, other: v, and: { x: 12, y: 14, z: 0, r: 5, facing: 0 }, to: name === 'climbUp' ? { x: 14, y: 0, z: 40, facing: 0, edge: [8, 0] } : { x: 30, y: 0, z: 0 }, at: [9, 0, 14], bars: [[14, 0, 40], [34, 0, 40]], out: [-1, 0], wall: { x: 14, y: 0, nx: -1, ny: 0, top: 60, bottom: 0, facing: 0 }, bars: [[12, 0, 30], [24, 0, 30]] }); } catch (e) { say(fn, `E.ACTIONS.${name} is not played: ${e.message}`); break; } gone = false; if (fresh(A1.rigState())) continue;   // (at, out: the door a knock is on; wall: the one a flip is off; bars: those he swings along)
      for (let i = 0; i < 200 && !gone; i++) { const on = A1.update(1 / 60), st = A1.rigState(), vs = A1.otherState(); step(P, 1 / 60, i, () => st, () => st, {}, `${fn}, E.ACTIONS.${name}, step ${i}`); if (!gone && Object.keys(vs).length > 5) step(V, 1 / 60, i, () => vs, () => vs, {}, `${fn}, whom ${name} is done to, step ${i}`); if (!on && i > 90) break; }
    }
    const rows = ['..........................', '....aa......T....~~~~.....', '....aa......T....~~~~.....', '.....................T....', '..bb........cccc..........', '..bb........cccc......a...', '..........................'];
    const map = new N.E.TileMap({ rows, legend: { '.': 0, a: { h: 14 }, b: { h: 30 }, c: { h: 48 }, T: { h: 70 }, '~': { floor: 'water', blocked: true } } });
    for (let seed = 1; seed <= 4; seed++) {   // a body at random play: what it sends, to both figures
      const r = random(seed * 77), m = new N.E.Mover({ x: 40, y: 56, analog: seed % 2 === 0, lively: true, acrobatics: true, ledge: true, grab: true, swim: true, crawl: seed > 2, glide: seed === 3, climbAny: seed === 4, staminaMax: 60, wade: true, fidgetWait: .3 }), [fn, o] = figs[seed], P = pair(o, 40 + seed); gone = false; let c = { move: [0, 0] };
      const box = { x: 60, y: 60, z: 0, r: 5, h: 10 };
      for (let i = 0; i < 3600 && !gone; i++) { if (i % 24 === 0) { const a = r() * TAU, k = r(); c = { move: k < .3 ? [0, 0] : [Math.cos(a) * k, Math.sin(a) * k], sprint: r() < .3, crouch: r() < .12 }; } c.jumpPressed = r() < .02; c.divePressed = r() < .006; c.twirlPressed = r() < .004;
        if (r() < .004) m.knock(r() * TAU, { down: r() < .4 && !OTHER.length }); if (r() < .004) m.dodge(r() * TAU); if (r() < .01) m.holding ? m.toss() : m.take(box, 60); if (m.inHazard) m.respawn(); m.update(1 / 120, map, c); const st = m.rigState(); step(P, 1 / 120, i, () => st, () => st, {}, `${fn}, a Mover at play (${seed}), step ${i} (${m.action ? m.action.name : m.trick || m.fidget || 'free'})`); if (i % 400 === 399 && !gone) draw(P, VIEWS[i % VIEWS.length], `a Mover at play (${seed})`); }
    }
  }
  if (part === 'bodies') {
    const SWITCHES = ['acrobatics', 'aim', 'airSteer', 'analog', 'bonk', 'brace', 'breakfall', 'clearance', 'climbAny', 'cover', 'crawl', 'crouchSlide', 'forces', 'glide', 'grab', 'gripSlip', 'guard', 'hillSlide', 'hitSides', 'hotGround', 'landBySpeed', 'ledge', 'lively', 'plunge', 'riseRunning', 'rollOn', 'setDown', 'shove', 'sidle', 'stairs', 'stumble', 'swim', 'swimUnder', 'traction', 'walkOff'];
    const rows = Array.from({ length: 30 }, (_, r) => r === 4 ? '#'.repeat(40) : r === 14 ? '....##....' + '#'.repeat(10) + '....' + 'l'.repeat(10) + '.'.repeat(6) : r === 20 || r === 21 ? '..kk......~~~~~~....' + '.'.repeat(20) : '.'.repeat(40)), legend = { '.': 0, '#': 1, l: 2, k: 3, '~': { floor: 'water', blocked: true } }, types = { 1: { h: 90 }, 2: { h: 20 }, 3: { h: 12 } };
    const told = m => { const o = {}; for (const k of Object.keys(m)) if (k[0] !== '_' && ['number', 'boolean', 'string'].includes(typeof m[k])) o[k] = m[k]; return o; }, apart = (a, b) => [...new Set([...Object.keys(a), ...Object.keys(b)])].filter(k => JSON.stringify(a[k]) !== JSON.stringify(b[k])).map(k => k + ': ' + JSON.stringify(a[k]) + ' here, ' + JSON.stringify(b[k]) + ' before');
    const LOW = N.E.lieBy && !O.E.lieBy ? ['lying', 'lie', 'lowHit', 'crouch', 'crawl'] : [], less = o => { if (!LOW.length) return o; const q = { ...o }; for (const k of LOW) delete q[k]; if (q.act === 'getUp') for (const k in q) if (/^act|^lowUp$/.test(k)) delete q[k]; if (q.actN > 1e6) q.actN = Math.round((q.actN % 1e6) * 1e6) / 1e6; return q; };   // (section 25, for every body: a hit that finds him low leaves him low, the side he lies on is said, and the getting up has a picture of its own, so it is counted among the plays (actN's millions). An engine from before it says neither, so against that one these are passed over)
    for (let run = 0; run < 240; run++) {
      if (run % of !== share) continue; const r = random(run * 131 + 7), o = { x: 100 + r() * 420, y: 90 + r() * 330, r: 5 }; for (const k of SWITCHES) if (r() < .4) o[k] = true;
      if (o.guard && r() < .5) o.guardPose = r() < .5 ? 'guard' : 'block'; if (o.aim && r() < .4) o.aimPose = 'throw'; if (r() < .2) o.staminaMax = 60; if (r() < .3) o.cut = .45; if (r() < .2) o.size = r() < .5 ? .7 : 1.5; if (run % 4 === 0) Object.assign(o, { x: 188 + r() * 24, y: 326 + r() * 12 }, r() < .6 ? { aim: true } : {});   // (one in four by a seat)
      const W = [N, O].map(({ E }) => { const map = new E.TileMap({ rows, legend, types }), m = new E.Mover(Object.assign({}, o)); return { E, map, m, box: { x: 300, y: 300, z: 0, r: 4, h: 8 }, seats: [E.seat({ at: [200, 320, 14], legs: 7, astride: true, hands: [[208, 317, 20], [208, 323, 20]] }), E.seat({ at: [420, 300, 9], legs: 7 })] }; });
      let c = { move: [0, 0] }, at = null; gone = false; const where = i => 'a body with ' + SWITCHES.filter(k => o[k]).concat(o.guardPose || [], o.aimPose || []).join(' ') + ', run ' + run + ', step ' + i;
      for (let i = 0; i < 420 && !gone; i++) {
        if (i % 20 === 0) { const a = r() * TAU, k = r(); c = { move: k < .25 ? [0, 0] : [Math.cos(a) * Math.min(1, k + .4), Math.sin(a) * Math.min(1, k + .4)], sprint: r() < .4, block: r() < .4, aim: r() < .4, crouch: r() < .25, jump: r() < .3 }; at = r() < .5 ? [r() * 640, r() * 400, r() * 30] : null; }
        const dt = r() < .96 ? r() < .5 ? 1 / 60 : 1 / 120 : [0, 1 / 30, .1][r() * 3 | 0], jump = r() < .02, dive = r() < .01, ev = r(), k = r(), q = r();
        for (const { E, map, m, box, seats } of W) {
          m.aimAt = at; if (ev < (run % 4 === 0 ? .02 : .006)) m.sit(seats[q < .7 ? 0 : 1]); else if (ev < .024) m.stand(); else if (ev < .034) m.knock({ x: m.x + Math.cos(k * TAU) * 10, y: m.y + Math.sin(k * TAU) * 10 }, { weight: q }); else if (ev < .044) m.play(['wave', 'drink', 'point', 'examine', 'read'][k * 5 | 0]); else if (ev < .05) m.holding ? m.toss() : m.take(box, 60); else if (ev < .054) m.dodge(k * TAU); if (m.inHazard) m.respawn();
          m.update(dt, map, { ...c, move: c.move.slice(), jumpPressed: jump, divePressed: dive });
        }
        // (a field the older engine has not, and that says false, is nothing said: a rule's own cue, switched off)
        steps++; const [A1, B1] = W.map(({ m }) => told(m)), [A2, B2] = W.map(({ m }) => m.rigState({ gait: true, frame: run % 2 === 0 })), d = apart(less(Object.fromEntries(Object.entries(A1).filter(([k, v]) => v !== false || k in B1))), less(B1)).concat(apart(less(A2), less(B2)).map(t => 'the word ' + t)); if (d.length) say(where(i), d.slice(0, 5).join('; '));
      }
      if (N.draws() !== O.draws()) { say(where('the last'), N.draws() + ' draws of Math.random here, ' + O.draws() + ' before'); break; }
    }
  }
  parentPort.postMessage({ part, steps, pics, bad });
}
