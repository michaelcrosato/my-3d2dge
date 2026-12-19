// Is the figure (E.Humanoid) the same, bit for bit, as an older engine's? Two engines side by side in Node: the same seeded
// figures driven through the same states, and after every step each joint, the cape, the hair, the weapon's trail, hand(),
// tip() and the numbers a game reads compared exactly, on one step in 13 every other field too; and pictures, and the pose
// a portrait leaves behind (not the portrait's own picture: its canvas is a browser's). For a change to the poser that must not show (docs/HANDOFF-MOVES.md, Part B): what stands behind a switch, with the switch off.
//   1. rows    every state there is (STATES below), in and out of idle, at two facings
//   2. pairs   every state cut into every other part way through its ease: the order the weights are laid on
//   3. mixed   random mixes of states, odd steps (0, 1/480 ... 1 s), teleports, kicks, landings, drawings, portraits
//   4. whole   attacks from wind-up to recovery and into the next, a brake to a stand, uneven ground, every E.ACTIONS,
//              a Mover at random play, every clip of the hero's set over the figure (Mocap.drive), masked and faded
// A difference names the figure, the state, the step and the first number that is not the same. What it cannot see: what
// only a browser draws, and a state key this list has not (add it to STATES with the item that brings it).
// Usage: node tools/figure-same.mjs [--with <commit | file>] [--agent] [--part rows,pairs,mixed,whole] [--list]
//   --with    the older engine: a commit (its engine/my-3d2dge.js), or a file. Without it, where this branch left main
//   --agent   the agent edition instead, against its own older self
// No browser, no build. Exit code 1 on a difference.
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, resolve } from 'node:path';
import vm from 'node:vm';
import { root, EDITIONS } from './engine-lib.mjs';
import { SoftCanvas } from './soft-canvas.mjs';

const PARTS = ['rows', 'pairs', 'mixed', 'whole'], TAU = Math.PI * 2, quiet = { log() {}, warn() {}, error() {}, info() {} };
const random = seed => () => { seed = (seed + 0x6D2B79F5) >>> 0; let t = seed; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const git = (...a) => execFileSync('git', ['-C', root, ...a], { encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'pipe'] });

/** an engine from its source, with the clip code and the hero's clips, as a page's scripts would load them. Its
 *  Math.random is seeded and counted: a draw more or less shifts every later one of a game */
function engine(src, name) {
  const M = Object.create(null); for (const k of Object.getOwnPropertyNames(Math)) M[k] = Math[k];
  const r = random(5); let draws = 0; M.random = () => { draws++; return r(); };
  const ctx = { console: quiet, Math: M }; ctx.window = ctx; vm.createContext(ctx);
  vm.runInContext(src, ctx, { filename: name });
  for (const f of ['src/mocap/readable.js', 'src/mocap/mocap.js', 'src/mocap/sets/hero.js']) vm.runInContext(readFileSync(join(root, f), 'utf8'), ctx, { filename: f });
  const E = ctx.My3D2dge;
  // a game's own weapon and poses: one that moves joints in place, one that reads the figure
  if (E.Humanoid.weapon) E.Humanoid.weapon('same_pole', { length: rig => 14 + rig.o.size, rest: [.3, .5, .8] });
  if (E.Humanoid.pose) E.Humanoid.pose('same_own', (J, w, rig) => { J.handL[2] += 3 * w; J.head[0] += .4 * w; J.kneeR = J.kneeR.map((v, i) => v + (i === 1 ? w : 0)); });
  if (E.Humanoid.pose) E.Humanoid.pose('same_read', (J, w, rig) => { const h = rig.hand('R'); J.handL = J.handL.map((v, i) => v + (J.handR[i] - v) * w * .5); J.elbowL[2] += w * Math.sin(rig.t) * .1 + (h[2] > 1e9 ? 1 : 0); });
  return { E, Mocap: ctx.Mocap, MOCAP: ctx.MOCAP, draws: () => draws };
}

/** every state a figure can be asked for: [label, i => state] (i: the step, for the ones that move). Made for each engine
 *  apart (E.move keeps its specs, and the figure tells a new blow by its spec) */
function STATES(E, full) {
  const other = Object.assign(new E.Humanoid({ seed: 1 }), { x: 30, y: 12, z: 6 });   // (someone to look at)
  const at = (n, o) => [n, () => o], ground = (x, y) => 2 * Math.round(x / 9) + (y > 4 ? 30 : 0), out = [
    at('idle', {}), at('walk', { vx: 30 }), at('run', { vx: 80, vy: 10 }), at('run back', { vx: -60 }), at('sidestep', { vy: 45 }), at('run in place', { run: .8 }), at('NaN speed', { vx: NaN, vy: 20 }),
    at('dash', { dash: true, vx: 220 }), at('rise', { air: true, z: 10, vz: 150, vx: 60 }), at('fall', { air: true, z: 20, vz: -160, vx: 60 }), at('hurt', { hurt: true, expr: 'wince' }), at('hurt run', { hurt: true, vx: 60 }),
    at('down', { down: 1 }), at('half down', { down: .5, hurt: true }), at('pose down', { pose: 'down' }), at('die', { pose: 'die', expr: 'wince' }), at('die hurt', { pose: 'die', hurt: true }),
    ...['cheer', 'cast', 'guard', 'kneel', 'crouch', 'wave', 'hips', 'block', 'same_own', 'same_read'].map(p => at('pose ' + p, { pose: p })), at('pose no such', { pose: 'no such' }), at('wave run', { pose: 'wave', vx: 50 }), at('guard run', { pose: 'guard', vx: 50 }),
    at('stance guard', { stance: 'guard', vx: 40 }), at('stance ready', { stance: 'ready', vx: 40 }), at('ready dash', { stance: 'ready', dash: true }), at('point', { point: true, aim: .5 }), at('point down', { point: true, aim: -.6, vx: 30 }), at('ladder', { climb: true, vz: 40 }), at('ladder down', { climb: true, vz: -30, vx: 12 }),
    ...['slash', 'overhead', 'thrust', 'jab', 'hook', 'uppercut', 'kick', 'spin'].filter(m => E.MOVES[m]).flatMap(m => ['wind', 'active', 'recover'].map(ph => [`${m} ${ph}`, i => ({ attack: E.move(m, (i % 16) / 15, ph), vx: m === 'thrust' ? 40 : 0 })])),
    ...[['old slash', { a0: 1.7, a1: -1.9, z0: 12, z1: 8, reach: 8 }], ['old kick', { kick: true, a0: .6, a1: -.4, z0: 6, z1: 12, reach: 9 }], ['two hands', { a0: 1.2, a1: -1.2, z0: 10, z1: 9, hand: 'both', hop: 4, crouch: .6, lunge: 4, r0: 4, r1: 9 }], ['left side', { a0: -1, a1: 1, z0: 1, z1: 0, rel: true, hand: 'L', blade: 0, plane: 'side', twist: 2, hold: .6 }], ['side spin', { a0: 0, a1: 1, spin: true, plane: 'side', reach: 7 }], ['left blade', { a0: -1.2, a1: 1.3, z0: 11, z1: 8, reach: 8, hand: 'L' }], ['long blade', { a0: 1.5, a1: -1.5, z0: 10, reach: 7, blade: 17 }], ['bare kick', { kick: true, a0: .5, a1: -.3, z0: 5, z1: 11, reach: 8, blade: 0 }]]
      .flatMap(([n, spec]) => ['wind', 'active', 'recover'].map(phase => [`${n} ${phase}`, i => ({ attack: { spec, phase, u: (i % 12) / 11 } })])),
  ];
  if (!full) return out;
  return out.concat([
    at('sneak', { crouch: true, vx: 25 }), at('crouch', { crouch: true }), at('sprint', { sprint: true, vx: 120 }), at('gait walk', { gait: true, vx: 30 }), at('gait run', { gait: true, vx: 85 }), at('gait sprint', { gait: true, sprint: true, vx: 120, lean: .2, bank: .3 }), at('no gait', { gait: false, vx: 50 }),
    at('gait rise', { gait: true, air: true, vz: 160, z: 9 }), at('gait fall', { gait: true, air: true, vz: -170, z: 9 }), ['gait turning', i => ({ gait: true, facing: i * .09 })], at('lean back', { lean: -.5 }), at('bank', { bank: -.4, vx: 60 }), at('tired', { gait: true, tired: 1, vx: 60 }), at('limp', { gait: true, limp: 1, vx: 40 }), at('limp still', { gait: true, limp: .8 }),
    at('wade', { gait: true, wade: 5, vx: 40 }), at('wade still', { gait: true, wade: 4 }), ['halt', i => ({ gait: true, halt: true, vx: Math.max(0, 70 - i * 4) })], at('ground', { gait: true, ground, vx: 40 }), at('ground still', { ground }), at('ground crawl', { crawl: 'knees', ground, vx: 15 }),
    at('hang', { hang: true, hangZ: 27 }), at('hang no height', { hang: true }), at('shimmy right', { hang: true, hangZ: 30, shimmy: 1 }), at('shimmy left', { hang: true, hangZ: 30, shimmy: -.5 }), at('pole', { pole: 6, vz: 30 }), at('pole slide', { pole: true, poleSlide: true, vz: -80 }), at('swing', { swing: .7 }), at('swing back', { swing: -.5, swingMove: false, vx: 100 }), at('bars', { swing: 0, swingMove: true }), at('rail', { swing: .1, swingMove: 34 }), at('rail back', { swing: 0, swingMove: -20 }),
    at('swim', { swim: true, stroke: .4 }), at('afloat', { swim: true, afloat: true, stroke: .9, vx: 40 }), at('afloat near', { swim: true, afloat: true, room: [8, 30] }), at('afloat backed', { swim: true, afloat: true, room: [undefined, 6] }), at('crawl', { crawl: true, vx: 18 }), at('knees', { crawl: 'knees', vx: 18 }), at('knees still', { crawl: 'knees' }),
    at('dive', { dive: .4, air: true }), at('dive down', { dive: -.9, air: true }), at('dive true', { dive: true }), at('slide', { slide: true, vx: 90 }), at('slam', { slam: true, air: true }), at('leap', { leap: true, air: true, vz: 60, vx: 150 }), at('leap falling', { leap: true, air: true, vz: -200, vx: 150 }), at('reach', { reach: true, air: true }), at('skid', { skid: true, vx: 40 }), at('gait skid', { skid: true, vx: 40, gait: true }), at('spring', { spring: .8, air: true }),
    ['flip', i => ({ flip: (i % 40) / 40, air: true })], ['flip back', i => ({ flip: -(i % 40) / 40, aerial: true, tuck: .6, air: true })], ['flip twist', i => ({ flip: (i % 30) / 30, aerial: true, tuck: .3, spin: 3 * (1 - (i % 30) / 30) })], at('spin', { spin: 1.1 }), at('twirl', { pose: 'twirl', spin: .5 }), at('tilt', { tilt: .6, roll: .3 }), at('tilt gait', { tilt: -.4, gait: true, vx: 50 }),
    at('push', { push: 5, run: .4 }), at('push low', { push: 6, gripZ: 12 }), at('push true', { push: true }), at('pull', { pull: 8, gripZ: 14 }), at('pull high', { pull: true }), at('wallslide', { wallslide: 4.5 }), at('wallslide gait', { wallslide: true, gait: true }),
    at('teeter', { teeter: 1, expr: 'shout' }), at('teeter back', { teeter: -1 }), at('look', { look: true }), at('stretch', { stretch: 1 }), at('stretch half', { stretch: .4 }), at('tap', { pose: 'hips', tap: true }), at('sit', { sit: true }), at('doze', { sit: true, doze: true }), at('balance', { balance: true, vx: 20 }), at('perched', { crouch: true, balance: true }), at('pant', { pant: true }), at('flail', { flail: 1, air: true, vz: -300 }), at('flail ground', { flail: 1 }),
    at('carry', { hold: [.5, 30, 5, 12] }), at('lift low', { hold: [7, 1, 5, 12] }), at('lift mid', { hold: [4, 12, 3, 8], vx: 20 }), ['toss', i => ({ hold: [.5, 30, 5, 12], toss: (i % 24) / 23 })], ['toss air', i => ({ toss: (i % 24) / 23, air: true })], at('sheathe', { gait: true, sheathe: true }), at('land soft', { land: .4 }), at('land', { land: 1 }), at('land hard', { land: 1.5, vx: 40 }), at('land run', { land: .4, gait: true, vx: 85 }),
    at('look at point', { lookAt: [30, 20, 40] }), at('look way', { lookAt: [0, 1] }), at('look behind', { lookAt: [-40, 3, 10] }), at('look yaw', { lookAt: { yaw: .8, pitch: -.4 } }), at('look glance', { lookAt: { yaw: .5, _cam: true } }), at('look camera', { lookAt: 'camera' }), at('look thing', { lookAt: { x: 20, y: -30, z: 4, h: 20 }, gait: true, vx: 30 }), at('look NaN', { lookAt: { x: NaN, y: 1 } }), at('look tilt', { lookAt: { yaw: 1 }, tilt: .3 }), at('look null', { lookAt: null }),
    // moves told they are off, and values at their ends
    at('moves off', { dive: false, swing: null, hold: [], pole: null }), at('dive null', { dive: null, pole: false }), ['flip plain', i => ({ flip: (i % 40) / 40, aerial: true, air: true })], at('flip past', { flip: 1.2 }), at('flip at its end', { flip: -1 }), at('roll', { roll: .4 }), at('wallslide far', { wallslide: 8 }), at('shimmy fast', { hang: true, hangZ: 30, shimmy: 2 }),
    at('limp, no gait', { gait: false, limp: 1, vx: 30 }), at('wade, no gait', { gait: false, wade: 5, vx: 30 }), at('tiptoe on steps', { gait: true, ground, vx: 8 }), at('tiptoe', { gait: true, vx: 5 }), at('afloat between', { swim: true, afloat: true, room: [22, 6] }), at('look up', { lookAt: { pitch: .45 } }), at('look at someone', { lookAt: other }), at('look overhead', { lookAt: [1.2, .5, 60] }),
    at('own flip', { pose: 'same_own', flip: .4 }), at('hang slash', { hang: true, hangZ: 28, attack: E.move('slash', .4, 'active') }), at('hurt carry', { hurt: true, hold: [.5, 30, 5, 12] }), at('swim hurt', { swim: true, afloat: true, hurt: true }), at('kneel slash', { pose: 'kneel', attack: E.move('slash', .6, 'active') }), at('gait slash', { gait: true, vx: 60, attack: E.move('slash', .3, 'active') }), at('sneak point', { crouch: true, point: true }), at('climb hurt', { climb: true, vz: 20, hurt: true }),
  ]);
}

/** the figures: builds, sizes, weapons, a cape and long hair (both, each alone, neither), the gait as an option, a swing's plane, none of them plain */
const FIGURES = full => [
  ['chibi', { build: 'chibi', cape: { len: 6 }, hair: 'long' }], ['heroic, gait', { build: 'heroic', weapon: 'gun', cape: true, hair: full ? { style: 'ponytail', len: 7 } : 'ponytail', gait: full }], ['bulky 1.3', { build: 'bulky', weapon: 'staff', size: 1.3, cape: { len: 9, width: 1.4 }, swingPlane: 'side', hunch: .15 }],
  [full ? 'skeleton .8, gait' : 'chibi .8', { build: full ? 'skeleton' : 'chibi', weapon: null, size: .8, gait: full, lean: .06 }], ['heroic 1.5, gait, bare hands', { build: 'heroic', weapon: null, size: 1.5, hair: 'long', gait: full, cheat: 0 }], ['own weapon', { build: 'heroic', weapon: full ? 'same_pole' : 'sword', swingPlane: 'ground', outfit: 'robe', hat: 'crown', hair: 'ponytail', hipZ: 13 }]];

// ---- the comparison: the numbers a game, a drawing or the next step reads, flat; and now and then every field both have
const JOINTS = ['hipL', 'hipR', 'kneeL', 'kneeR', 'footL', 'footR', 'hipC', 'shC', 'shL', 'shR', 'head', 'elbowL', 'elbowR', 'handL', 'handR', 'bladeDir'];
const NUMS = ['t', 'phase', 'hurtW', 'downW', 'dieT', 'atkZ', 'reach', 'spin', 'sq', 'sqV', 'blink', 'facing', 'x', 'y', 'z', 'headYaw', 'headPitch', 'lunge', 'hop'];
const A = new Float64Array(1200), B = new Float64Array(1200), bA = Buffer.from(A.buffer), bB = Buffer.from(B.buffer);
function flat(rig, out) {
  let n = 0; const J = rig.J; const p = v => { out[n++] = v[0]; out[n++] = v[1]; out[n++] = v[2]; };
  for (const k of JOINTS) p(J[k]); for (const k of NUMS) out[n++] = rig[k] === undefined ? -777 : rig[k];
  p(rig.hand('R')); p(rig.hand('L')); p(rig.tip()); p(rig.head());
  for (const k of ['capeL', 'capeR', '_hairPts', 'hairPts']) if (rig[k]) for (const c of rig[k]) { out[n++] = c.x; out[n++] = c.y; out[n++] = c.z; out[n++] = c.px; out[n++] = c.py; out[n++] = c.pz; }
  for (const t of rig.trail || []) { p(t.b); p(t.t); p(t.o); out[n++] = t.age; out[n++] = t.w; }
  return n;
}
/** the first difference of two values, as a path and the two, or null (SKIP: keys left out). A field only the new engine
 *  has is its own; one it no longer sets is a difference */
function diff(a, b, path = '', depth = 0, seen = new Set()) {
  if (Object.is(a, b) || typeof a === 'function' || typeof b === 'function') return null;
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return `${path}: ${String(a)} here, ${String(b)} before`;
  if (depth > 5 || seen.has(a)) return null; seen.add(a);
  for (const k of Object.keys(b)) if (!(k in a) && !SKIP.has(k) && b[k] !== undefined) return `${path ? path + '.' : ''}${k}: gone here`;
  for (const k of Object.keys(a)) { if (!(k in b) || SKIP.has(k)) continue; const d = diff(a[k], b[k], path ? path + '.' + k : k, depth + 1, seen); if (d) return d; }
  return null;
}
const SKIP = new Set(['o', 'C', 'clips', 'mocap', 'lastView', '_ops', '_wetP', '_pv', '_pcs', '_unroll']);   // (options, drawing buffers, the clip's own data; the cloth's put-back list holds nodes, compared as cape and hair)
const sameNames = (a, b) => diff(a.J, b.J, 'J') || diff(a, b);

if (isMainThread) {
  const args = process.argv.slice(2), opt = k => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : undefined; };
  const ed = args.includes('--agent') ? 'agent' : 'full', file = EDITIONS[ed], parts = (opt('--part') || PARTS.join()).split(','), here = readFileSync(join(root, file), 'utf8');
  for (const p of parts) if (!PARTS.includes(p)) { console.error(`no part "${p}" (there are: ${PARTS.join(', ')})`); process.exit(2); }
  if (args.includes('--list')) { const { E } = engine(here, file); console.log(STATES(E, ed === 'full').map(s => s[0]).join(', ')); process.exit(0); }
  let name = opt('--with'), before;
  if (name && existsSync(name)) before = readFileSync(resolve(name), 'utf8');
  else { name = name || git('merge-base', 'HEAD', 'origin/main').trim(); before = git('show', `${name}:${file}`); name = name.slice(0, 12); }
  const t0 = performance.now(), jobs = parts.flatMap(p => p === 'pairs' ? [0, 1, 2, 3, 4, 5].map(k => [p, k, 6]) : p === 'mixed' ? [0, 1].map(k => [p, k, 2]) : [[p, 0, 1]]);
  console.log(`${file} against ${name}${here === before ? ' (the same file: this proves only that the check runs)' : ''}`);
  const res = await Promise.all(jobs.map(job => new Promise((ok, no) => { const w = new Worker(fileURLToPath(import.meta.url), { workerData: { job, ed, here, before } }); w.on('message', ok); w.on('error', no); })));
  let bad = 0;
  for (const p of parts) { const R = res.filter(r => r.part === p), n = R.reduce((a, r) => a + r.steps, 0), pics = R.reduce((a, r) => a + r.pics, 0), B = R.flatMap(r => r.bad); bad += B.length; console.log(`  ${B.length ? 'FAIL' : 'ok  '} ${p.padEnd(6)} ${n} steps${pics ? `, ${pics} pictures` : ''}${B.length ? `: ${B.length} difference${B.length > 1 ? 's' : ''}` : ': the same, bit for bit'}`); for (const b of B.slice(0, 6)) console.log('         ' + b); }
  console.log(`${bad ? 'NOT the same' : 'the same figure'}, ${((performance.now() - t0) / 1000).toFixed(1)} s`);
  process.exit(bad ? 1 : 0);
} else {
  const { job: [part, share, of], ed, here, before } = workerData, full = ed === 'full', N = engine(here, 'now'), O = engine(before, 'before'), SN = STATES(N.E, full), SO = STATES(O.E, full), figs = FIGURES(full);
  const bad = []; let steps = 0, pics = 0, gone = false;
  const cv = [new SoftCanvas(120, 120), new SoftCanvas(120, 120)], VIEWS = ['iso', 'side', 'topdown', 'threequarter', 'brawler'];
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
    for (let i = 0; i < 70 && !gone; i++) { const on = i >= 4 && i < 50; step(P, i % 3 ? 1 / 120 : 1 / 60, i, on ? SN[q][1] : SN[0][1], on ? SO[q][1] : SO[0][1], { facing, ...(on && SN[q][1](i).facing !== undefined ? { facing: SN[q][1](i).facing } : {}) }, `${w}, step ${i}`); if (i === 30 && facing) draw(P, VIEWS[q % 5], w); if (i === 40 && facing) portrait(P, w); }
  }
  if (part === 'pairs') {   // (each state laid over each other while the first still eases, on one figure after another)
    let k = 0; for (let a = 0; a < SN.length; a++) { if (a % of !== share) continue; const [fn, o] = figs[(a + share) % figs.length], P = pair(o, a + 1); gone = false;
      for (let b = 0; b < SN.length && !gone; b++) { for (let i = 0; i < 4 && !gone; i++) step(P, i % 2 ? 1 / 60 : 1 / 120, k++, SN[a][1], SO[a][1], { facing: .4 }, `${fn}, ${SN[a][0]} (before ${SN[b][0]})`); for (let i = 0; i < 3 && !gone; i++) step(P, 1 / 60, k++, SN[b][1], SO[b][1], { facing: .4 }, `${fn}, ${SN[a][0]} into ${SN[b][0]}, step ${i}`); } }
  }
  if (part === 'mixed') for (let f = 0; f < figs.length; f++) for (let run = 0; run < 4; run++) {
    if ((f * 4 + run) % of !== share) continue;
    const r = random(f * 100 + run), [fn, o] = figs[f], style = full && run === 3, P = pair(Object.assign({}, o, style ? { gait: undefined } : {}), run === 2 ? undefined : f + 9); gone = false;
    if (style) N.E.style.gait = O.E.style.gait = true;
    let on = [0], x = 0, y = 0, z = 0, fa = 0, big = 0;
    for (let i = 0; i < 1400 && !gone; i++) {
      if (r() < .06) on = Array.from({ length: 1 + (r() * 3 | 0) }, () => r() * SN.length | 0);
      const dt = r() < .9 ? (r() < .5 ? 1 / 120 : 1 / 60) : [0, 1 / 240, 1 / 10, 1 / 480, 1 / 144, big++ < 6 ? .25 : 1 / 60, big < 6 ? 1 : 1 / 90][r() * 7 | 0];
      if (r() < .004) { x += 400; } else { x += r() - .3; y += r() - .5; } if (r() < .01) z = r() < .5 ? 0 : r() * 12; fa += (r() - .5) * .3;
      if (r() < .01) { const v = r() * 3 - 1.5; P.forEach(q => q.kick(v)); } if (r() < .01 && full) { const v = r() * 1.6; P.forEach(q => q.land(v)); }
      const mix = L => j => Object.assign({}, ...on.map(q => L[q][1](j))), where = `${fn}, run ${run}, step ${i} (${on.map(q => SN[q][0]).join(' + ')})`;
      step(P, dt, i, mix(SN), mix(SO), { x, y, z, facing: fa }, where);
      if (!gone && r() < .03) draw(P, VIEWS[r() * 5 | 0], where); if (!gone && r() < .01) portrait(P, where);
      if (!gone && r() < .01) { P.forEach(q => q.solvePose()); same(P, where + ', solved again', true); }
    }
    if (style) N.E.style.gait = O.E.style.gait = false;
    if (N.draws() !== O.draws()) say(`${fn}, run ${run}`, `${N.draws()} draws of Math.random here, ${O.draws()} before`);
  }
  if (part === 'whole') {
    const moves = Object.keys(N.E.MOVES);
    for (const [fn, o] of figs) {
      let P = pair(o, 21); gone = false;   // every blow whole, and cut into the next one's wind-up
      for (const m of moves) for (const [ph, n, cut] of [['wind', 8], ['active', 7], ['recover', 12, m.length % 3]]) for (let i = 0; i < n - (cut || 0) * 3 && !gone; i++) step(P, 1 / 60, i, () => ({ attack: N.E.move(m, i / (n - 1), ph) }), () => ({ attack: O.E.move(m, i / (n - 1), ph) }), { facing: 1 }, `${fn}, ${m}, ${ph} ${i}`);
      if (!gone) draw(P, 'iso', fn + ', after its blows');
      if (full) {   // braking to a stand, at four paces, at once, and told of it only once it stands (dec -1); up and down uneven ground, through the air and back
        for (const dec of [90, 245, 300, 2000, 1e9, -1]) { P = pair(Object.assign({}, o, { gait: true }), 22); gone = false; let v = 85, x = 0; for (let i = 0; i < 260 && !gone; i++) { if (i > 90) v = dec < 0 ? 0 : Math.max(0, v - dec / 120); x += v / 120; const s = () => ({ vx: v, halt: i > (dec < 0 ? 95 + figs.findIndex(q => q[0] === fn) * 3 : 90), air: i > 200 && i < 215, vz: 60 }); step(P, 1 / 120, i, s, s, { x }, `${fn}, braking at ${dec}, step ${i}`); } }
        P = pair(o, 23); gone = false; let x = 0; const g = (a, b) => 3 * Math.floor(a / 14) % 12 + (b > 6 ? 40 : 0);
        for (let i = 0; i < 500 && !gone; i++) { const v = i % 160 < 110 ? 50 : 0; x += v / 60; const air = i % 90 > 80, low = i % 125 > 100, s = () => ({ vx: v, air, vz: 20, ground: g, gait: i > 250, crawl: low ? 'knees' : undefined }); step(P, i % 11 ? 1 / 60 : 0, i, s, s, { x, y: i % 70 / 10, z: g(x, 0) + (air ? 4 : 0) }, `${fn}, uneven ground, step ${i}`); }
      }
      if (N.Mocap && N.MOCAP) {   // every clip over the figure, whole and masked, part faded, over a walk, a hit and a fall
        const set = N.MOCAP.HERO || Object.values(N.MOCAP)[0], setO = O.MOCAP.HERO || Object.values(O.MOCAP)[0]; P = pair(o, 24); gone = false; N.Mocap.drive(P[0], set); O.Mocap.drive(P[1], setO);
        let c = 0; for (const name of Object.keys(set.clips || {})) { if (gone) break; c++; const op = () => Object.assign({ fade: .1, out: .15 }, c % 3 ? {} : { mask: 'upper' }); P.forEach(q => q.clips.play(name, op()));
          for (let i = 0; i < 36 && !gone; i++) { const s = () => i < 12 ? { vx: 50, lookAt: [20, 9, 30] } : i < 20 ? { hurt: true } : i < 26 ? { down: 1 } : c % 2 ? { pose: 'kneel' } : {}; if (i === 30) P.forEach(q => q.clips.stop(.1)); step(P, 1 / 60, i, s, s, { facing: .7 }, `${fn}, clip ${name}, step ${i}`); if (i === 15 && !gone && full && !(c % 5)) portrait(P, `${fn}, clip ${name}`); } }
        if (!c && !bad.length) say(fn, 'no clips to play: the set has changed its shape');
      }
    }
    if (full) {
      for (const name of Object.keys(N.E.ACTIONS)) for (const [fn, o] of figs.slice(0, 3)) {   // the engine's own actions, in the states they give (one engine's, to both)
        const P = pair(o, 31), V = pair(o, 32), b = { x: 0, y: 0, z: name === 'hopDown' ? 40 : 0, r: 5, facing: 0 }, v = { x: 12, y: 0, z: 0, r: 5, facing: 0 }, A1 = new N.E.Action(name, { body: b, other: v, to: name === 'climbUp' ? { x: 14, y: 0, z: 40, facing: 0, edge: [8, 0] } : { x: 30, y: 0, z: 0 } }); gone = false;
        for (let i = 0; i < 200 && !gone; i++) { const on = A1.update(1 / 60), st = A1.rigState(), vs = A1.otherState(); step(P, 1 / 60, i, () => st, () => st, {}, `${fn}, E.ACTIONS.${name}, step ${i}`); if (!gone && name === 'takedown') step(V, 1 / 60, i, () => vs, () => vs, {}, `${fn}, taken down, step ${i}`); if (!on && i > 90) break; }
      }
      const rows = ['..........................', '....aa......T....~~~~.....', '....aa......T....~~~~.....', '.....................T....', '..bb........cccc..........', '..bb........cccc......a...', '..........................'];
      const map = new N.E.TileMap({ rows, legend: { '.': 0, a: { h: 14 }, b: { h: 30 }, c: { h: 48 }, T: { h: 70 }, '~': { floor: 'water', blocked: true } } });
      for (let seed = 1; seed <= 4; seed++) {   // a body at random play: what it sends, to both figures
        const r = random(seed * 77), m = new N.E.Mover({ x: 40, y: 56, analog: seed % 2 === 0, lively: true, acrobatics: true, ledge: true, grab: true, swim: true, crawl: seed > 2, glide: seed === 3, climbAny: seed === 4, staminaMax: 60, wade: true, fidgetWait: .3 }), [fn, o] = figs[seed], P = pair(o, 40 + seed); gone = false; let c = { move: [0, 0] };
        const box = { x: 60, y: 60, z: 0, r: 5, h: 10 };
        for (let i = 0; i < 3600 && !gone; i++) { if (i % 24 === 0) { const a = r() * TAU, k = r(); c = { move: k < .3 ? [0, 0] : [Math.cos(a) * k, Math.sin(a) * k], sprint: r() < .3, crouch: r() < .12 }; } c.jumpPressed = r() < .02; c.divePressed = r() < .006; c.twirlPressed = r() < .004;
          if (r() < .004) m.knock(r() * TAU, { down: r() < .4 }); if (r() < .004) m.dodge(r() * TAU); if (r() < .01) m.holding ? m.toss() : m.take(box, 60); if (m.inHazard) m.respawn(); m.update(1 / 120, map, c); const st = m.rigState(); step(P, 1 / 120, i, () => st, () => st, {}, `${fn}, a Mover at play (${seed}), step ${i} (${m.action ? m.action.name : m.trick || m.fidget || 'free'})`); if (i % 400 === 399 && !gone) draw(P, VIEWS[i % 5], `a Mover at play (${seed})`); }
      }
    }
  }
  parentPort.postMessage({ part, steps, pics, bad });
}
