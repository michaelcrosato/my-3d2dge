// The hub's own round, headless (Node, no browser, seconds): 52in1's round (vendor/hub/round.js, gated as the hub's card
// gates it), one of its bridges (vendor/hub/bridge.js) a copy and its simulated network at hub-check's poor settings
// (150 ± 50 ms, 5% of unreliable messages lost), all on one virtual clock. Each copy is a context of its own (its own
// Math, which the client seeds) running what a page in a session runs: 52in1's client (vendor/hub/session.js), the engine
// and E.Hub (engine/modules/hub.js), then the fixture's dot game (tools/fixtures/hub.html's script), stepped at 20, 60 or
// 144 Hz with jitter and a 300 to 400 ms stall now and then (a stalled copy's timers and messages wait for it). The test
// plays the harness's part (vendor/hub/harness.html's conformance run): hello, ready with no key, the card released, a
// player removed (the host, or the last of three or more), a window of play, time-up. Per run it fails on:
//   - the round not ending played (a shared world whose host left: void, host-left), any problem the round or a bridge
//     logged, any [AIHub] line a client printed, a copy not told of the end;
//   - ghost and shared world: a copy sending under 29 messages a second over the 4 s window (a stall in it caught up),
//     anything E.Hub refused, a Track's lag (90th percentile) at 250 ms or more after 2.5 s with no stall; ghost: a dot
//     running round its ring at a steady speed, drawn on another copy for 300 frames, that stands still on a frame or
//     moves more than three frames' travel in one; every copy hearing another's one-offs (the fixture's two of 9 KB every
//     two seconds, riding in its frames) fewer than four, or out of turn, or with one missing;
//   - parallel and ghost: a copy with no progress; every mode but a shared world: not one result a copy, one before the
//     start, or one at time-up that missed the grace; moments: three moments, each copy's cleared or failed.
// The matrix is hub-check's (parallel 1, 2 and the host leaving at 2; ghost 2, 3, 4 and the host leaving at 3; moments 1,
// 2 and the host leaving at 2; shared world 2, 3, 4, the host leaving at 3 and hosted by a server at 2), each at 20, 60
// and 144 Hz, on the full engine and the agent edition.
//   node tools/hub-sim.mjs [--edition full|agent] [--hz 60] [--mode ghost] [--players 3] [--seed 7] [-v]
import vm from 'node:vm';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createBridge, createLocalNetwork } from '../vendor/hub/bridge.js';
import { createRound, createMoments, parseMoments, pickMoments, momentSeed, SELF_REPORTED, TIMINGS } from '../vendor/hub/round.js';
import { engineSource, root } from './engine-lib.mjs';

const args = process.argv.slice(2), opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const VERBOSE = args.includes('-v'), SEED = Number(opt('seed', 7)) >>> 0, PLAY_MS = 8000;   // (hub-check plays play=8000)
const EDITIONS = opt('edition') ? [opt('edition')] : ['full', 'agent'], HZ = (opt('hz') || '20,60,144').split(',').map(Number);
const NAMES = ['Red Fox', 'Blue Otter', 'Green Heron', 'Gold Lynx'], ARROWS = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'];
const SPEED = 60;   // the fixture's dot: 60 px a second round its ring (R 60 at a radian a second)

// what each copy runs: the client, the engine and the module, the fixture's game (compiled once, run in each context)
const FIXTURE = readFileSync(join(root, 'tools/fixtures/hub.html'), 'utf8');
const HEAD = [...FIXTURE.matchAll(/<meta name="(hub:[^"]+)" content="([^"]*)">/g)].map(m => [m[1], m[2]]);
const GAME = new vm.Script(/<script id="dot">([\s\S]*?)<\/script>/.exec(FIXTURE)[1], { filename: 'tools/fixtures/hub.html' });
const CLIENT = new vm.Script(readFileSync(join(root, 'vendor/hub/session.js'), 'utf8'), { filename: 'vendor/hub/session.js' });
const ENGINE = Object.fromEntries(['full', 'agent'].map(ed => [ed, new vm.Script(engineSource(ed, []), { filename: ed + ' engine' })]));
// the module, given the fixture's head: the copies have no document (the engine runs headless), so the head's tags reach
// E.Hub through a stand-in that only the module sees (its code is run as written, inside a function whose argument it is)
const HUB = new vm.Script('(function (document) {\n' + readFileSync(join(root, 'engine/modules/hub.js'), 'utf8') + '\n})(__hubHead);', { filename: 'engine/modules/hub.js' });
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
function copyOf(sim, ed, search, toBridge) {
  const c = { alive: true, busy: 0, lines: [], listeners: [], posts: [], frames: 0, onFrame: null, dead: new Set() };
  let hid = 0;
  const later = (fn, ms) => { const h = ++hid, go = () => { if (c.dead.has(h) || !c.alive) return; if (sim.C.T < c.busy) return sim.C.setTimeout(go, c.busy - sim.C.T); fn(); }; sim.C.setTimeout(go, ms); return h; };
  const parent = { postMessage: msg => { const m = JSON.parse(JSON.stringify(msg)); c.posts.push({ at: sim.C.T, ...m }); sim.C.setTimeout(() => c.alive && toBridge(m), 0); } };
  const say = (...a) => c.lines.push(a.map(String).join(' '));
  const sb = { console: { log: say, warn: say, error: say, info() {}, debug() {} }, parent, performance: { now: () => sim.C.T }, setTimeout: later, clearTimeout: h => c.dead.add(h),
    location: { search, pathname: '/tools/fixtures/hub.html', hash: '' }, addEventListener: (t, fn) => { if (t === 'message') c.listeners.push(fn); }, removeEventListener() {}, __hubHead: HEAD_DOC };
  sb.window = sb; vm.createContext(sb);
  for (const s of [CLIENT, ENGINE[ed], HUB, GAME]) s.runInContext(sb);
  c.sb = sb; c.fx = sb.__hubFixture; c.S = c.fx.S;
  c.deliver = msg => later(() => { for (const fn of c.listeners.slice()) fn({ source: parent, data: msg, origin: 'null' }); }, 0);
  c.press = code => { c.fx.game.input.press(code); later(() => c.fx.game.input.release(code), 120); };
  // its frames: hz with a fifth of jitter, the engine's 50 ms cap on a frame, a stall when one is due (sim.stallAt)
  c.run = (hz, rnd, stallAt) => {
    let last = sim.C.T;
    const frame = () => {
      if (!c.alive) return;
      const dt = sim.C.T - last; last = sim.C.T; c.fx.game.advance(Math.min(dt, 50) / 1000); c.frames++;
      if (c.onFrame) c.onFrame(dt);
      let next = 1000 / hz * (.8 + .4 * rnd());
      if (stallAt.length && sim.C.T >= stallAt[0]) { stallAt.shift(); next = 300 + 100 * rnd(); c.busy = sim.C.T + next; }
      sim.C.setTimeout(frame, next);
    };
    sim.C.setTimeout(frame, 1000 / hz * rnd());
  };
  return c;
}

/** one round: { ed, mode, n, scenario, hz } -> its failures (strings) */
async function round({ ed, mode, n, scenario, hz }) {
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
    cell.copy = copyOf(sim, ed, '?aihub=1' + (seeded ? '&aihub-seed=' + (s === null ? SEED : momentSeed(SEED, s)) : ''), m => bridge.fromGame(m));
    cell.copy.run(hz, rnd, cell.stalls);
  };
  const common = { round: 1, players, hostKey: 'p0', seed: SEED, gate: true, clock: C,
    deliver: (key, m) => hubEnd.send(key, { k: 'h', r: 1, m }),
    onStatus: s => { status = s; if (picked.length && cells.length && s.step !== step && s.phase !== 'ended') { step = s.step; for (const c of cells) if (!c.gone) mount(c, s.step); } },
    onEnd: r => { record = r; } };
  const coord = mode === 'moments' ? createMoments({ ...common, moments: picked }) : createRound({ ...common, serverKey: server ? 'server' : null, mode, play: mode === 'shared-world' ? 'co-op' : null, limitMs: TIMINGS.maxRoundMs });
  hubEnd.onMessage((from, env) => { if (env.k === 'c' && env.r === 1) coord.receive(from, env.m); });
  for (const p of [...players, ...(server ? [{ key: 'server', slot: null, name: 'Server', server: true }] : [])]) {
    const cell = { ...p, end: net.endpoint(p.key), bridge: null, copy: null, sent: 0, received: 0, past: [], progress: [], lines: [], posts: [], gone: false, stalls: [20 + 150 * rnd()] };
    // (a stall as it boots, over before its welcome is read: a copy stalled when the hub's start reaches it starts its clock
    // that much late, the client's own way, and its Tracks' lag shows it)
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
      if (!await until(() => mine() && mine().every(p => p.hello || p.out), TIMINGS.helloMs + TIMINGS.momentCueMs + 1000)) { fail(`moment ${s + 1}: not every copy said hello`); break; }
      await until(() => here().every(c => c.copy.S.moment === m.id), 10000);
      if (!here().every(c => c.copy.S.moment === m.id && c.copy.S.mode === 'moments')) fail(`moment ${s + 1}: the welcome did not name it`);
      if (!await until(() => mine() && mine().every(p => p.ready || p.out), 20000)) fail(`moment ${s + 1}: not ready with no key`);
      if (!s) coord.release();
      if (!await until(() => record || status.step !== s || ['countdown', 'playing', 'grace'].includes(status.phase), TIMINGS.momentCueMs + TIMINGS.loadGraceMs)) { fail(`moment ${s + 1}: never started`); break; }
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
const PLAN = [['parallel', 1], ['parallel', 2], ['parallel', 2, 'host-leave'], ['ghost', 2], ['ghost', 3], ['ghost', 4], ['ghost', 3, 'host-leave'],
  ['moments', 1], ['moments', 2], ['moments', 2, 'host-leave'], ['shared-world', 2], ['shared-world', 3], ['shared-world', 4], ['shared-world', 3, 'host-leave'], ['shared-world', 2, 'server']]
  .filter(([m, n]) => (!opt('mode') || m === opt('mode')) && (!opt('players') || n === Number(opt('players'))));
const t0 = Date.now(), bad = []; let runs = 0;
for (const ed of EDITIONS) for (const hz of HZ) for (const [mode, n, scenario = 'standard'] of PLAN) {
  const t = Date.now(), { fails, notes } = await round({ ed, mode, n, scenario, hz }); runs++;
  const label = `${ed.padEnd(5)} ${String(hz).padStart(3)} Hz  ${mode.padEnd(12)} ${n}  ${scenario.padEnd(10)}`;
  if (fails.length) { bad.push(label); console.log(`FAIL  ${label}  ${JSON.stringify(notes)}\n        ${fails.join('\n        ')}`); }
  else if (VERBOSE) console.log(`ok    ${label}  ${((Date.now() - t) / 1000).toFixed(1)} s  ${JSON.stringify(notes)}`);
}
console.log(bad.length ? `\nhub-sim: ${bad.length} of ${runs} rounds failed (${((Date.now() - t0) / 1000).toFixed(0)} s)` : `\nhub-sim: all ${runs} rounds passed (${((Date.now() - t0) / 1000).toFixed(0)} s): 52in1's round, bridges and client with E.Hub and the fixture, ${EDITIONS.join(' and ')} edition${EDITIONS.length > 1 ? 's' : ''} at ${HZ.join(', ')} Hz`);
process.exit(bad.length ? 1 : 0);
