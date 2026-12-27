// The hub's own round, headless (Node, no browser, seconds): 52in1's round (vendor/hub/round.js, gated as the hub's
// card gates it), one of its bridges (vendor/hub/bridge.js) a copy and its simulated network at hub-check's poor
// settings (150 ± 50 ms, 5% of unreliable messages lost), all on one virtual clock. Each copy is a context of its own
// (its own Math, which the client seeds) running what a page in a session runs: 52in1's client (vendor/hub/session.js),
// the engine and E.Hub (engine/modules/hub.js) with E.HubWorld after it (hub-world.js), then the fixture's dot game
// (tools/fixtures/hub.html's script), stepped at 20, 60 or 144 Hz with jitter and a 300 to 400 ms stall now and then (a
// stalled copy's timers and messages wait for it). The test plays the harness's part (vendor/hub/harness.html's
// conformance run): hello, ready with no key, the card released, a player removed (the host, or the last of three or
// more), a window of play, time-up. Per run it fails on:
//   - the round not ending played (a shared world whose host left: void, host-left), any problem the round or a bridge
//     logged, any [AIHub] line a client printed, a copy not told of the end;
//   - ghost and shared world: a copy sending under 29 messages a second over the 4 s window (a stall in it caught up),
//     anything E.Hub refused, a Track's lag (90th percentile) at 250 ms or more after 2.5 s with no stall; ghost: a dot
//     running round its ring at a steady speed, drawn on another copy for 300 frames, that stands still on a frame or
//     moves more than three frames' travel in one; every copy hearing another's one-offs (the fixture's two of 9 KB every
//     two seconds, riding in its frames) fewer than four, or out of turn, or with one missing;
//   - parallel and ghost: a copy with no progress; every mode but a shared world: not one result a copy, one before the
//     start, or one at time-up that missed the grace; moments: three moments, each copy's cleared or failed;
//   - a shared world (E.HubWorld, co-op and versus): over three seconds of keys held and tapped and two of none, another
//     dot or mote drawn more than 4 px (95th percentile) from where the host had it at the same time of the hub's clock,
//     or moving over three frames' travel in one; a client's own dot more than 6 px (p95) from the host's, as it measures
//     it; then, at rest, a dot in another place than the host's, a press not counted once there, a word of the host's
//     (one a half second, one of 20 KB every four, one to each alone) or a client's message lost, twice or out of turn, a
//     spark not gone when the host's was, the second place not taken up, a fault or a malformed message on any copy; a
//     finish not the world's (co-op won, versus by tags); and the same seed giving other numbers the second time.
// The matrix is hub-check's (parallel 1, 2 and the host leaving at 2; ghost 2, 3, 4 and the host leaving at 3; moments
// 1, 2 and the host leaving at 2; a shared world co-op and versus, each at 2, 3, 4, the host leaving at 3 and hosted by
// a server at 2), each at 20, 60 and 144 Hz.
//   node tools/hub-sim.mjs [--hz 60] [--mode ghost] [--players 3] [--seed 7] [-v]
// With --page, a built page of ours in the same round instead: Emberdeep, each copy the whole game played by its autopilot
// (tools/hub-page.mjs, which holds these checks; the page must be built: node tools/build.mjs):
//   --page examples/emberdeep.html [--quick] [--play co-op|versus] [--seed 7]   its shared world (co-op to depth 2; versus to its end: both, unless one is asked for): every copy builds each place
//                     alike and goes there; a client's monsters within 6 px of the host's (p95) at the same time of the
//                     hub's clock, none moved further in a frame than it had; its own hero within 40 px (p99) of the
//                     host's but for the second after a blow; no error (every copy draws a frame now and then, on a stand-in
//                     canvas), no fault, nothing refused, the finish everyone's. First one player's throws over the shoulder
//                     as the other's copy draws them, every frame.
//                     At 2 (--quick: that alone, a minute for both), 3, 4, a server at 2, 30 and 144 Hz, the host leaving at 3, twice
//                     the same. Versus too: the hub's time running out, another leaving at 3 and at 2;
//                     and at its end the hub's record, the host's table and every client's one and the same
//   --page ... --show   with any of these: the autopilots play all there is (what hands find in a depth, kegs, ropes: src/emberdeep/93-autopilot.js), and what they did is said
//   --page ... --census [--secs 10]   every effect, kind of thing, mechanic and ally the world makes at each planned depth and from each monster
//                     is filed for the other copies (98-net.js: NET_MAKERS, NET_THING, NET_MECH, NET_ALLY; a part files its own: 17-hands.js netFile), or said to show on the host's alone
//   --page ... --purity    what a client's own step changes of the host's world that the host's word never writes
//   --page ... --replay [--play versus] [--players 2] [--goal 2]   a round as its host kept it (?hubtest=netlog) plays again to the same world
//   --page ... --measure [--play versus] [--players 4] [--goal 5] [--rounds 1]   whole rounds at 2, 3 and 4: how long, what is sent, how near (rounds: of versus)
//   --page ... --fair 10 [--players 2] [--react .25] [--net 150,50,.05]   that many rounds of versus between heroes alike: who wins, the host's own player or the others. react: how long
//                     the autopilot must have seen a rival wind up before it rolls from it (a person's eye; 0, at once, only the host's own sees in time); net: the way's delay, its jitter (ms) and the share lost
import vm from 'node:vm';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createBridge, createLocalNetwork } from '../vendor/hub/bridge.js';
import { createRound, createMoments, parseMoments, pickMoments, momentSeed, SELF_REPORTED, TIMINGS } from '../vendor/hub/round.js';
import { engineSource, root } from './engine-lib.mjs';
import { asked, options, refuse } from './asked.mjs';

const args = process.argv.slice(2), opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
if (args.includes('--page')) process.exit(await (await import('./hub-page.mjs')).main(args));
options(['hz', 'mode', 'players', 'seed'], ['-v']);   // (a mode, an option or a way to play there is none of ends the run: tools/asked.mjs)
const VERBOSE = args.includes('-v'), SEED = Number(opt('seed', 7)) >>> 0, PLAY_MS = 8000;   // (hub-check plays play=8000)
const HZ = (opt('hz') || '20,60,144').split(',').map(Number);
const NAMES = ['Red Fox', 'Blue Otter', 'Green Heron', 'Gold Lynx'], ARROWS = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'];
const SPEED = 60;   // the fixture's dot: 60 px a second round its ring (R 60 at a radian a second)

// what each copy runs: the client, the engine and the module, the fixture's game (compiled once, run in each context)
const FIXTURE = readFileSync(join(root, 'tools/fixtures/hub.html'), 'utf8');
const HEAD = [...FIXTURE.matchAll(/<meta name="(hub:[^"]+)" content="([^"]*)">/g)].map(m => [m[1], m[2]]);
const GAME = new vm.Script(/<script id="dot">([\s\S]*?)<\/script>/.exec(FIXTURE)[1], { filename: 'tools/fixtures/hub.html' });
const CLIENT = new vm.Script(readFileSync(join(root, 'vendor/hub/session.js'), 'utf8'), { filename: 'vendor/hub/session.js' });
const ENGINE = new vm.Script(engineSource([]), { filename: 'engine' });
// the module, given the fixture's head: the copies have no document (the engine runs headless), so the head's tags reach
// E.Hub through a stand-in that only the module sees (its code is run as written, inside a function whose argument it is)
const HUB = new vm.Script('(function (document) {\n' + readFileSync(join(root, 'engine/modules/hub.js'), 'utf8') + '\n})(__hubHead);', { filename: 'engine/modules/hub.js' });
const HUBWORLD = new vm.Script(readFileSync(join(root, 'engine/modules/hub-world.js'), 'utf8'), { filename: 'engine/modules/hub-world.js' });
const HEAD_DOC = { querySelector: q => { const m = /name="([^"]+)"/.exec(q), hit = m && HEAD.find(([k]) => k === m[1]); return hit ? { getAttribute: () => hit[1] } : null; } };
const MOMENTS = parseMoments(HEAD.filter(([k]) => k === 'hub:moment').map(([, v]) => v)).moments;
const rngOf = s => () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

/** one virtual clock: timers in a heap by time, and the promises they settle run between them (connect() resolves
 *  through one, and the game readies in its then) */
function clock() {
  const heap = [], dead = new Set(); let T = 0, id = 0;
  const less = (a, b) => a.at < b.at || (a.at === b.at && a.id < b.id);
  const push = x => { heap.push(x); let i = heap.length - 1; while (i) { const p = (i - 1) >> 1; if (!less(heap[i], heap[p])) break; [heap[i], heap[p]] = [heap[p], heap[i]]; i = p; } };
  const pop = () => { const top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; let i = 0; for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < heap.length && less(heap[l], heap[m])) m = l; if (r < heap.length && less(heap[r], heap[m])) m = r; if (m === i) break; [heap[i], heap[m]] = [heap[m], heap[i]]; i = m; } } return top; };
  const C = {
    get T() { return T; }, now: () => T, performance: { now: () => T },
    setTimeout: (fn, ms = 0) => { const h = ++id; push({ at: T + Math.max(0, Number(ms) || 0), id: h, fn }); return h; },
    clearTimeout: h => { dead.add(h); },
    async advance(ms) {
      const end = T + ms;
      for (;;) {
        await new Promise(r => setImmediate(r));
        while (heap.length && dead.has(heap[0].id)) dead.delete(pop().id);
        if (!heap.length || heap[0].at > end) break;
        const t = pop(); T = Math.max(T, t.at); t.fn();
      }
      T = end; await new Promise(r => setImmediate(r));
    }
  };
  return C;
}

/** a copy: a page in a session in a context of its own. Its timers and the messages to it wait while it stalls */
function copyOf(sim, search, toBridge) {
  const c = { alive: true, busy: 0, lines: [], listeners: [], posts: [], frames: 0, onFrame: null, before: null, dead: new Set() };
  let hid = 0;
  const later = (fn, ms) => { const h = ++hid, go = () => { if (c.dead.has(h) || !c.alive) return; if (sim.C.T < c.busy) return sim.C.setTimeout(go, c.busy - sim.C.T); fn(); }; sim.C.setTimeout(go, ms); return h; };
  const parent = { postMessage: msg => { const m = JSON.parse(JSON.stringify(msg)); c.posts.push({ at: sim.C.T, ...m }); sim.C.setTimeout(() => c.alive && toBridge(m), 0); } };
  const say = (...a) => c.lines.push(a.map(String).join(' '));
  const sb = { console: { log: say, warn: say, error: say, info() {}, debug() {} }, parent, performance: { now: () => sim.C.T }, setTimeout: later, clearTimeout: h => c.dead.add(h),
    location: { search, pathname: '/tools/fixtures/hub.html', hash: '' }, addEventListener: (t, fn) => { if (t === 'message') c.listeners.push(fn); }, removeEventListener() {}, __hubHead: HEAD_DOC };
  sb.window = sb; vm.createContext(sb);
  for (const s of [CLIENT, ENGINE, HUB, HUBWORLD, GAME]) s.runInContext(sb);
  c.sb = sb; c.fx = sb.__hubFixture; c.S = c.fx.S;
  // The 1.5 client measures how long start waited in this page's queue by Date.now() - posted. Give the page
  // the bridge's date at post time and let it advance on the same virtual clock as the queue, stalls included.
  c.deliver = msg => {
    if (msg.type === 'start' && Number.isFinite(msg.posted)) { const epoch = msg.posted - Math.floor(sim.C.T); vm.runInContext('Date', sb).now = () => epoch + Math.floor(sim.C.T); }
    return later(() => { for (const fn of c.listeners.slice()) fn({ source: parent, data: msg, origin: 'null' }); }, 0);
  };
  c.press = (code, ms = 120) => { c.fx.game.input.press(code); later(() => c.fx.game.input.release(code), ms); };
  // its frames: hz with a fifth of jitter, the engine's 50 ms cap on a frame, a stall when one is due (sim.stallAt)
  c.run = (hz, rnd, stallAt) => {
    let last = sim.C.T;
    const frame = () => {
      if (!c.alive) return;
      const dt = sim.C.T - last; last = sim.C.T; if (c.before) c.before(); c.fx.game.advance(Math.min(dt, 50) / 1000); c.frames++;
      if (c.onFrame) c.onFrame(dt);
      let next = 1000 / hz * (.8 + .4 * rnd());
      if (stallAt.length && sim.C.T >= stallAt[0]) { stallAt.shift(); next = 300 + 100 * rnd(); c.busy = sim.C.T + next; }
      sim.C.setTimeout(frame, next);
    };
    sim.C.setTimeout(frame, 1000 / hz * rnd());
  };
  return c;
}

/** a shared world measured (E.HubWorld, the fixture's): three seconds of keys held and tapped, then two with none. What
 *  each client drew of every other dot and mote against where the host had it at the same time of the hub's clock; how far
 *  its own dot was from the host's, as it measures it; and at rest, what each copy counted */
async function world({ C, here, rnd, hz, fail, notes }) {
  const copies = here(), host = copies.find(c => c.copy.S.isHost), clients = copies.filter(c => c !== host), H = host.copy.fx.world, past = [], far = [], own = [], steps = [], ownSteps = [], off = [], p95 = v => v.length ? v.slice().sort((a, b) => a - b)[Math.ceil(v.length * .95) - 1] : 0;
  const things = w => [...w.dots.map(d => ['dot ' + d.id, d.x, d.y]), ...w.motes.map((m, i) => ['mote ' + i, m.x, m.y])];
  host.copy.before = () => past.push({ t: host.copy.S.now, at: new Map(things(H).map(([k, x, y]) => [k, [x, y]])) });   // (as its frames say it: the world before the step they go in)
  const then = (t, k) => { let i = past.length - 1; while (i > 0 && past[i].t > t) i--; const a = past[i], b = past[i + 1] || a, p = a.at.get(k), q = b.at.get(k); if (!p || !q || a.t > t) return null; const u = b.t > a.t ? (t - a.t) / (b.t - a.t) : 0; return [p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u]; };
  for (const c of clients) {
    const { W, world: w, S } = c.copy.fx, mine = 'dot ' + S.me; let acks = W.stats.acks, drawn = null, at = W.now; c.drawn = [];
    c.copy.onFrame = dt => {
      if (W.stats.acks !== acks) { acks = W.stats.acks; own.push(W.stats.error); }
      const now = new Map(things(w).map(([k, x, y]) => { const o = k === mine ? W.offset() : [0, 0]; return [k, [x + o[0], y + o[1]]]; }));
      if (drawn) for (const [k, p] of now) { const q = drawn.get(k); if (q) (k === mine ? ownSteps : steps).push(Math.hypot(p[0] - q[0], p[1] - q[1]) / (SPEED * Math.max(dt / 1000, 1 / hz, W.now - at))); }   // (at 144 Hz a frame runs no step or two: what its view's clock moved)
      off.push(Math.hypot(...W.offset()));
      drawn = now; at = W.now; c.drawn.push({ t: W.now, now });
    };
  }
  const end = C.T + 3000;
  while (C.T < end) { for (const c of copies) if (!c.server && rnd() < .3) c.copy.press(rnd() < .2 ? 'KeyZ' : ARROWS[Math.floor(rnd() * 4)], rnd() < .5 ? 120 : 700); await C.advance(150); }
  await C.advance(2000);
  host.copy.before = null; for (const c of clients) { c.copy.onFrame = null; for (const { t, now } of c.drawn) for (const [k, p] of now) { if (k === 'dot ' + c.copy.S.me) continue; const q = then(t, k); if (q) far.push(Math.hypot(p[0] - q[0], p[1] - q[1])); } }
  notes.world = { seen: +p95(far).toFixed(2), seenMost: +Math.max(0, ...far).toFixed(1), own: +p95(own).toFixed(2), ownMost: +Math.max(0, ...own).toFixed(1), step: +Math.max(0, ...steps).toFixed(2), ownStep: +Math.max(0, ...ownSteps).toFixed(2), off: +p95(off).toFixed(2), corrections: clients.map(c => c.copy.fx.W.stats.corrections).join(' '), snaps: clients.map(c => c.copy.fx.W.stats.snaps).join(' ') };
  const N = notes.world; if (!far.length || !own.length) fail('a shared world: nothing measured');
  if (N.seen > 4) fail(`a shared world drawn ${N.seen} px (p95) from where the host had it`);
  if (N.step > 3 || N.ownStep > 4) fail(`a shared world drawn jumping: ${N.step} frames' travel in one, its own dot ${N.ownStep}`);
  if (N.own > 6) fail(`a client's own dot ${N.own} px (p95) from the host's`);
  for (const c of copies) {   // at rest: the same dots, every press counted once, every word once and in order, nothing thrown or malformed
    const w = c.copy.fx.world, W = c.copy.fx.W, S = c.copy.S, me = S.me, who = c.key;
    if (w.faults.length || W.stats.faults || W.stats.bad) fail(`${who}: ${W.stats.faults} faults, ${W.stats.bad} bad messages: ${w.faults.slice(0, 2).join('; ')}`);
    if (c === host) continue;
    if (W.epoch !== 2 || w.place !== 2) fail(`${who}: in place ${w.place}, epoch ${W.epoch}, not the host's second`);
    for (const d of H.dots) { const q = w.dots.find(x => x.id === d.id), off = q ? Math.hypot(q.x - d.x, q.y - d.y) : Infinity; if (off > (d.id === me ? 3.2 : .1) || q.hits !== d.hits) fail(`${who}: at rest dot ${d.id} is ${off.toFixed(2)} px off, tagged ${q && q.hits} (${d.hits})`); }
    if (w.dots.length !== H.dots.length) fail(`${who}: ${w.dots.length} dots of ${H.dots.length}`);
    if (!c.server && w.taps[me].join() !== H.taps[me].join()) fail(`${who}: its presses ${w.taps[me]} reached the host as ${H.taps[me]}`);
    const words = w.words.filter(x => typeof x === 'number'), mine = w.words.filter(x => typeof x === 'string'), said = H.said[me] || [];
    if (words.length < H.made.word - 2 || words.some((k, i) => k !== i + 1)) fail(`${who}: the host's ${H.made.word} words heard as ${words}`);
    if (mine.length < H.made.yours - 1 || mine.length > H.made.yours || mine.some(x => x !== 'to ' + me)) fail(`${who}: its own words heard as ${mine}`);
    if (said.length < w.made.say - 1 || said.some((k, i) => k !== i + 1)) fail(`${who}: its ${w.made.say} messages heard as ${said}`);
    if (w.pads.length < Math.floor((S.now - .6) / 4) || w.pads.some(n => n !== 20000)) fail(`${who}: the words of 20 KB heard as ${w.pads}`);
    const sparks = w.gone.filter(g => g[0] === 'spark'); if (sparks.length < 4 || sparks.some(g => !(g[2] >= 1.5))) fail(`${who}: sparks gone as ${JSON.stringify(sparks.slice(0, 4))}`);
    if (w.sparks.some(x => !x.id)) fail(`${who}: a spark of its own left in the world`);
  }
  notes.heard = clients.map(c => [c.copy.fx.world.words.length, c.copy.fx.world.pads.length, c.copy.fx.world.swept].join('/')).join(' '); notes.hits = H.dots.map(d => d.hits).join('/');
  notes.bytes = copies.map(c => Math.round((c.copy.S.stats.bytes) / Math.max(1, c.copy.S.now + 3)));
}

/** one round: { mode, play, n, scenario, hz } -> its failures (strings) */
async function round({ mode, play = null, n, scenario, hz }) {
  const C = clock(), sim = { C }, rnd = rngOf(SEED * 7919 + n * 31 + hz), fails = [], fail = m => fails.push(m), notes = {};
  const net = createLocalNetwork({ latency: 150, jitter: 50, loss: .05, random: rngOf(SEED + hz * 13 + n), clock: C });
  const server = scenario === 'server', hubEnd = net.endpoint('hub'), seeded = mode !== 'shared-world';
  const players = Array.from({ length: n }, (_, slot) => ({ key: 'p' + slot, slot, name: NAMES[slot] }));
  const picked = mode === 'moments' ? pickMoments(MOMENTS, SEED) : [];
  let status = null, record = null, step = mode === 'moments' ? 0 : null, startedAt = null;
  const cells = [];
  const mount = (cell, s) => {
    if (cell.bridge) { cell.sent += cell.bridge.stats.sent; cell.received += cell.bridge.stats.received; cell.past.push(...cell.bridge.issues); }
    if (cell.copy) { cell.copy.alive = false; cell.lines.push(...cell.copy.lines); cell.posts.push(...cell.copy.posts); }
    const bridge = cell.bridge = createBridge({ key: cell.key, round: 1, coordinator: 'hub', step: s, net: cell.end, clock: C,
      post: msg => cell.copy && cell.copy.deliver(msg),
      onProgress: (id, p) => { if (id !== bridge.me) return; cell.progress.push({ at: C.T, ...p }); coord.progress(id, p.score); } });
    cell.copy = copyOf(sim, '?aihub=1' + (seeded ? '&aihub-seed=' + (s === null ? SEED : momentSeed(SEED, s)) : ''), m => bridge.fromGame(m));
    cell.copy.run(hz, rnd, cell.stalls);
  };
  const common = { round: 1, players, hostKey: 'p0', seed: SEED, gate: true, clock: C,
    deliver: (key, m) => hubEnd.send(key, { k: 'h', r: 1, m }),
    onStatus: s => { status = s; if (picked.length && cells.length && s.step !== step && s.phase !== 'ended') { step = s.step; for (const c of cells) if (!c.gone) mount(c, s.step); } },
    onEnd: r => { record = r; } };
  const coord = mode === 'moments' ? createMoments({ ...common, moments: picked }) : createRound({ ...common, serverKey: server ? 'server' : null, mode, play, limitMs: TIMINGS.maxRoundMs });
  hubEnd.onMessage((from, env) => { if (env.k === 'c' && env.r === 1) coord.receive(from, env.m); });
  for (const p of [...players, ...(server ? [{ key: 'server', slot: null, name: 'Server', server: true }] : [])]) {
    const cell = { ...p, end: net.endpoint(p.key), bridge: null, copy: null, sent: 0, received: 0, past: [], progress: [], lines: [], posts: [], gone: false, stalls: [20 + 150 * rnd()] };
    // (a stall as it boots, over before its welcome is read)
    cell.end.onMessage((from, env) => cell.bridge && cell.bridge.fromNet(from, env));
    cells.push(cell); mount(cell, step);
  }
  const until = async (test, ms) => { const end = C.T + ms; while (C.T < end) { if (test()) return true; await C.advance(50); } return test(); };
  const copies = () => [...(status ? status.players : []), ...(status && status.server ? [status.server] : [])];
  const here = () => cells.filter(c => !c.gone), sentBy = c => c.sent + (c.bridge ? c.bridge.stats.sent : 0);
  const remove = c => { c.gone = true; c.copy.alive = false; c.end.close(); coord.leave(c.key, 'left'); };
  const randomly = async ms => { const end = C.T + ms; while (C.T < end && !record) { for (const c of here()) if (!c.server) c.copy.press(ARROWS[Math.floor(rnd() * 4)]); await C.advance(150); } };
  const allLines = () => cells.flatMap(c => [...c.lines, ...(c.copy ? c.copy.lines : [])]), allPosts = c => [...c.posts, ...(c.copy ? c.copy.posts : [])];

  if (mode !== 'moments') {
    if (!await until(() => copies().length && copies().every(p => p.hello), TIMINGS.helloMs + 1000)) { fail('not every copy said hello'); return { fails, notes }; }
    const t0 = C.T;
    if (!await until(() => copies().every(p => p.ready), 20000)) { fail('not every copy readied with no key'); return { fails, notes }; }
    notes.readyMs = Math.round(C.T - t0);
    coord.release();
    if (!await until(() => status.phase !== 'loading', 15000)) { fail('the round did not start'); return { fails, notes }; }
    startedAt = C.T;
    await until(() => status.phase === 'playing' || record, TIMINGS.countdownMs + 2000);
    // the stalls: one more a copy, from the 3-2-1's end to a second and a half into the window (none in the ghost's)
    for (const c of cells) c.stalls.push(C.T + 3000 * rnd());
    await randomly(Math.min(1500, PLAY_MS / 4));
    if (seeded && !cells.every(c => c.copy.sb.AIHub.seeded === true)) fail('Math.random not seeded on every copy');
    if (scenario === 'host-leave') remove(cells[0]); else if (n >= 3) remove(cells[n - 1]);
    const from = { at: C.T, sent: new Map(cells.map(c => [c, sentBy(c)])) };
    await randomly(PLAY_MS / 2);
    const secs = (C.T - from.at) / 1000, measured = here().filter(c => from.sent.has(c));
    if (mode !== 'parallel' && !record && measured.length >= 2) {
      const rates = measured.map(c => (sentBy(c) - from.sent.get(c)) / secs); notes.perS = rates.map(r => r.toFixed(1)).join(' ');
      if (rates.some(r => r < 29)) fail(`a copy sent under 29 a second: ${notes.perS}`);
    }
    if (mode === 'parallel' && cells.some(c => sentBy(c))) fail('parallel: game traffic');
    if (mode === 'shared-world' && !record && here().some(c => !sentBy(c) || !(c.received + c.bridge.stats.received))) fail('shared world: traffic not both ways');
    // a quiet stretch (no stall, no key) of 2.5 s at least, after which each Track's lag counts (a copy's own stall makes
    // what came in during it late, for the 60 frames a lag is taken over); ghost: one copy's dot as another draws it, 300
    // of its frames
    const quietFrom = C.T, seen = [], [rx, tx] = here();
    if (mode === 'ghost' && here().length >= 2) rx.copy.onFrame = dt => { const o = rx.copy.S.others(1).find(x => x.id === tx.bridge.me); if (o) seen.push({ x: o.s.x, y: o.s.y, dt }); };
    if (!record && (mode === 'ghost' || mode === 'shared-world')) {
      await until(() => C.T - quietFrom >= 2500 && (mode !== 'ghost' || here().length < 2 || seen.length >= 301), 20000);
      for (const c of here()) for (const p of [...c.copy.S.players, { id: c.copy.S.host }]) {
        const tr = p.id !== c.copy.S.me && !p.left && c.copy.S.track(p.id); if (!tr || !tr.frames.length) continue;
        notes.lag = Math.max(notes.lag || 0, Math.round(tr.lag * 1000));
        if (tr.lag >= .25) fail(`${c.key}: lag ${Math.round(tr.lag * 1000)} ms behind player ${p.id}`);
      }
    }
    if (mode === 'shared-world' && !record) await world({ C, here, rnd, hz, fail, notes });
    if (mode === 'ghost' && here().length >= 2) {
      rx.copy.onFrame = null;
      const d = seen.slice(1, 301).map((s, i) => ({ d: Math.hypot(s.x - seen[i].x, s.y - seen[i].y), dt: s.dt }));
      const still = d.filter(s => s.d < 1e-6).length, jump = d.filter(s => s.d > 3 * SPEED * Math.max(s.dt, 1000 / hz) / 1000).length;
      notes.ghost = `${d.length} frames, ${still} still, ${jump} jumps`;
      if (d.length < 300 || still || jump) fail(`a ghost drawn ${notes.ghost}`);
    }
    for (const c of here()) if (SELF_REPORTED.includes(mode) && !c.progress.length && !allPosts(c).some(m => m.type === 'result')) fail(`${c.key}: no progress`);
    const upAt = C.T; if (!record) coord.timeUp();
    await until(() => record, TIMINGS.graceMs + 2000);
    if (!record) { fail('no end within the grace'); return { fails, notes }; }
    const voidHost = scenario === 'host-leave' && mode === 'shared-world';
    if (voidHost ? !(record.status === 'void' && record.endReason === 'host-left') : record.status !== 'played') fail(`the round ended ${record.status} (${record.reason})`);
    if (mode === 'shared-world' && !voidHost) {
      const out = cells.find(c => !c.gone && c.copy.S.isHost).copy.S.outcome, hits = out.scores;
      if (play === 'co-op' ? out.won !== true || out.standings.length !== 1 : !hits || out.won !== undefined || out.standings.flat().some((id, i, a) => i && hits[id] > hits[a[i - 1]])) fail(`the host's finish: ${JSON.stringify(out)}`);
      if (JSON.stringify(record.standings.slice(0, out.standings.length)) !== JSON.stringify(out.standings)) fail(`the standings ${JSON.stringify(record.standings)} are not the host's ${JSON.stringify(out.standings)}`);   // (the round puts who left after them)
    }
    if (server && !(record.hostId === cells.find(c => c.server).bridge.me && sentBy(cells.find(c => c.server)))) fail('the server did not run the world');
    if (SELF_REPORTED.includes(mode)) for (const c of here()) {
      const res = allPosts(c).filter(m => m.type === 'result'), id = c.bridge.me;
      if (res.length !== 1) fail(`${c.key}: ${res.length} results`);
      else if (res[0].at < startedAt) fail(`${c.key}: a result before the start`);
      else if (res[0].at >= upAt && res[0].at - upAt > TIMINGS.graceMs) fail(`${c.key}: its time-up result missed the grace`);
      if (record.results && record.results[id] && record.results[id].fallback) fail(`${c.key}: ranked by its progress, no result reached the round`);
    }
  } else {
    for (let s = 0; s < picked.length; s++) {
      const m = picked[s], mine = () => status && status.step === s ? status.players : null;
      if (!await until(() => mine() && mine().every(p => p.hello || p.out), TIMINGS.helloMs + TIMINGS.momentFlashMs + 1000)) { fail(`moment ${s + 1}: not every copy said hello`); break; }
      await until(() => here().every(c => c.copy.S.moment === m.id), 10000);
      if (!here().every(c => c.copy.S.moment === m.id && c.copy.S.mode === 'moments')) fail(`moment ${s + 1}: the welcome did not name it`);
      if (!await until(() => mine() && mine().every(p => p.ready || p.out), 20000)) fail(`moment ${s + 1}: not ready with no key`);
      if (!s) coord.release();
      if (!await until(() => record || status.step !== s || ['countdown', 'playing', 'grace'].includes(status.phase), TIMINGS.momentFlashMs + TIMINGS.loadGraceMs)) { fail(`moment ${s + 1}: never started`); break; }
      if (!s) startedAt = C.T;
      if (!s && !here().every(c => c.copy.sb.AIHub.seeded === true)) fail('moments: Math.random not seeded');
      await until(() => status.step !== s || status.phase === 'playing' || record, TIMINGS.countdownMs + 2000);
      const end = C.T + Math.min(PLAY_MS, m.seconds * 1000 + 500);
      while (C.T < end && status.step === s && !record) {
        for (const c of here()) c.copy.press(ARROWS[Math.floor(rnd() * 4)]);
        if (!s && scenario === 'host-leave' && !cells[0].gone && C.T > end - Math.min(PLAY_MS, m.seconds * 1000) / 2) remove(cells[0]);
        await C.advance(150);
      }
      if (status.step === s && !record) coord.timeUpMoment();
      await until(() => record || status.step !== s, TIMINGS.momentGraceMs + 2000);
      const played = (status.played || [])[s] || (record && record.moments && record.moments[s]), ids = here().map(c => players.findIndex(p => p.key === c.key));
      if (!(played && played.status === 'played' && ids.every(id => typeof (played.results[id] || {}).won === 'boolean'))) fail(`moment ${s + 1} (${m.id}): not every copy reported cleared or failed`);
      else (notes.moments = notes.moments || []).push(m.id + ' ' + ids.map(id => played.results[id].won ? 'cleared' : 'failed').join('/'));
    }
    await until(() => record, 5000);
    if (!record || record.status !== 'played' || (record.moments || []).length !== picked.length) fail(`the round ended ${record ? record.status + ' with ' + (record.moments || []).length + ' moments' : 'never'}`);
    if (cells.some(c => sentBy(c))) fail('moments: game traffic');
  }
  await C.advance(300);   // (the harness's wait: every bridge has heard the end; a copy in a stall hears it when it ends)
  for (const c of here()) if (!c.bridge.ended) fail(`${c.key}: its bridge not told the round ended`);
  await until(() => here().every(c => c.copy.S.phase === 'over'), 1000);
  for (const c of here()) {
    if (c.copy.S.phase !== 'over') fail(`${c.key}: E.Hub not told the round ended`);
    if (c.copy.S.stats.refused) fail(`${c.key}: E.Hub refused ${c.copy.S.stats.refused} sends`);
    // ghost: the fixture's one-offs (two of 9 KB every two seconds, riding in the frames) from every copy still here,
    // each heard once and in order (0, 1, 2, ...): none lost, none over 16 KB, none out of turn
    if (mode === 'ghost') for (const p of here()) if (p !== c) {
      const h = c.copy.fx.heard[p.bridge.me] || [];
      if (h.length < 4 || h.some((k, i) => k !== i)) fail(`${c.key}: the one-offs of player ${p.bridge.me} heard as [${h.slice(0, 12)}${h.length > 12 ? ', ...' : ''}]`);
      else notes.oneOffs = Math.min(notes.oneOffs || Infinity, h.length);
    }
  }
  const issues = [...(record ? record.issues : status ? status.issues : []), ...cells.flatMap(c => [...c.past, ...(c.bridge ? c.bridge.issues : [])])];
  if (issues.length) fail('protocol problems: ' + [...new Set(issues.map(i => `${i.key}: ${i.problem}`))].slice(0, 4).join('; '));
  const warned = allLines().filter(l => l.startsWith('[AIHub]'));
  if (warned.length) fail('client warnings: ' + [...new Set(warned)].slice(0, 3).join(' | '));
  notes.ended = record && `${record.status} (${record.reason})`;
  return { fails, notes };
}

// the matrix: hub-check's plan for the fixture's head (its counts and host-leave rule; the server once, at 2)
const CELLS = [['parallel', 1], ['parallel', 2], ['parallel', 2, 'host-leave'], ['ghost', 2], ['ghost', 3], ['ghost', 4], ['ghost', 3, 'host-leave'],
  ['moments', 1], ['moments', 2], ['moments', 2, 'host-leave'], ...['co-op', 'versus'].flatMap(play => [[2], [3], [4], [3, 'host-leave'], [2, 'server']].map(r => ['shared-world', ...r, ...(r.length < 2 ? ['standard'] : []), play]))];
const MODES = asked('mode', [...new Set(CELLS.map(c => c[0]))], 'mode'), PLAN = CELLS.filter(([m, n]) => MODES.includes(m) && (!opt('players') || n === Number(opt('players'))));
if (!PLAN.length || !HZ.every(h => h >= 1)) refuse(`no round of it: ${MODES.map(m => `${m} is played by ${[...new Set(CELLS.filter(c => c[0] === m).map(c => c[1]))].join(', ')}`).join('; ')}; --hz is frames a second`);
const t0 = Date.now(), bad = []; let runs = 0, again = false;
for (const hz of HZ) for (const [mode, n, scenario = 'standard', play = null] of PLAN) {
  const t = Date.now(), { fails, notes } = await round({ mode, play, n, scenario, hz }); runs++;
  if (mode === 'shared-world' && scenario === 'standard' && !again) {   // (the first, once more)
    again = true; const twice = await round({ mode, play, n, scenario, hz });
    if (JSON.stringify(twice.notes) !== JSON.stringify(notes)) fails.push(`the same seed gave other numbers: ${JSON.stringify(twice.notes)}`);
  }
  const label = `${String(hz).padStart(3)} Hz  ${(play || mode).padEnd(12)} ${n}  ${scenario.padEnd(10)}`;
  if (fails.length) { bad.push(label); console.log(`FAIL  ${label}  ${JSON.stringify(notes)}\n        ${fails.join('\n        ')}`); }
  else if (VERBOSE) console.log(`ok    ${label}  ${((Date.now() - t) / 1000).toFixed(1)} s  ${JSON.stringify(notes)}`);
}
console.log(bad.length ? `\nhub-sim: ${bad.length} of ${runs} rounds failed (${((Date.now() - t0) / 1000).toFixed(0)} s)` : `\nhub-sim: all ${runs} rounds passed (${((Date.now() - t0) / 1000).toFixed(0)} s): 52in1's round, bridges and client with E.Hub and the fixture at ${HZ.join(', ')} Hz`);
process.exit(bad.length ? 1 : 0);
