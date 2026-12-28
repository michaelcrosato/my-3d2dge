// A built page of ours in 52in1's own round, headless: tools/hub-sim.mjs --page (its usage is there). Each copy is the whole
// page in a window of its own (tools/page.mjs: its scripts as the browser runs them, nothing drawn), its parent one of
// 52in1's bridges, and one virtual clock runs the round, the network, every page's timers and every page's frames: so a
// round of four copies plays in seconds, the same for the same seed. This file is the machinery (copies, round, frames);
// what is asked of Emberdeep's shared world is below it.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { open } from './page.mjs';
import { createBridge, createLocalNetwork } from '../vendor/hub/bridge.js';
import { createRound } from '../vendor/hub/round.js';
import { asked, options } from './asked.mjs';
import { planned } from './ed-page.mjs';

const NAMES = ['Red Fox', 'Blue Otter', 'Green Heron', 'Gold Lynx'];
export const rngOf = s => () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const settle = () => new Promise(r => setImmediate(r));

const HEADS = new Map();
const headOf = file => { if (!HEADS.has(file)) HEADS.set(file, [...readFileSync(file, 'utf8').slice(0, 60000).matchAll(/<meta name="([^"]+)" content="([^"]*)">/g)].map(m => [m[1], m[2]])); return HEADS.get(file); };
/** one virtual clock (ms): timers in order of time, the promises they settle run between them */
function clock() {
  const Q = []; let T = 0, id = 0; const dead = new Set();
  const put = x => { let a = 0, b = Q.length; while (a < b) { const m = (a + b) >> 1; if (Q[m].at > x.at) a = m + 1; else b = m; } Q.splice(a, 0, x); };   // (latest first; of one time, the first set is the last in the list)
  const C = { get T() { return T; }, now: () => T, performance: { now: () => T },
    setTimeout: (fn, ms = 0) => { const h = ++id; put({ at: T + Math.max(0, Number(ms) || 0), id: h, fn }); return h; }, clearTimeout: h => { dead.add(h); },
    async advance(ms) { const end = T + ms; let n = 0; while (Q.length && Q[Q.length - 1].at <= end) { const t = Q.pop(); if (dead.delete(t.id)) continue; T = Math.max(T, t.at); t.fn(); if (++n % 4 === 0) await settle(); } T = end; await settle(); } };
  return C;
}

/** a copy of the page: its window's clock kept at the round's (sync), its frames run by hand (frame) */
async function copyOf(C, file, search, toBridge, o = {}) {
  let at = C.T; const c = { alive: true, hidden: false, sent: [] };   // (sent: each message to the others: [its time, its characters, whether it is reliable])
  const parent = { postMessage: m => { const d = JSON.parse(JSON.stringify(m)); if (d.type === 'send') c.sent.push([C.T, Buffer.byteLength(JSON.stringify(d.data === undefined ? null : d.data)), d.reliable !== false]); C.setTimeout(() => { if (c.alive) toBridge(d); }, 0); } };
  // (the head's tags, which the stand-in page leaves out: E.Hub's hello reads its modes and seats there)
  const tag = sel => { const m = /^meta\[name="([^"]+)"\]$/.exec(sel), hit = m && headOf(file).find(([k]) => k === m[1]); return hit ? { getAttribute: k => k === 'content' ? hit[1] : null, setAttribute() {} } : null; };
  const page = c.page = open(file, { search, width: o.width || 960, height: o.height || 600, before: w => { w.parent = parent; vm.runInContext('Math', w).random = rngOf(o.rnd || 1); vm.runInContext('Date', w).now = () => 1.7e12 + C.T; const D = w.document, q0 = D.querySelector; D.querySelector = sel => /^meta\[/.test(sel) ? tag(sel) : q0(sel); } });
  c.sync = () => { const dt = C.T - at; if (dt > 0) { at = C.T; page.clock(dt); } };
  c.deliver = data => { c.sync(); page.window.dispatchEvent(new page.window.Event('message', { source: parent, data, origin: 'null' })); };
  // booting: its own frames (the boot's checks and steps run on them); afterwards a frame is the game's steps, with no drawing
  c.boot = async () => { for (let i = 0; i < 900 && !(page.window.__ed && page.window.__ed.ED.mode === 'hub' && !page.window.__ed.game._fade && page.window.__ed.game.sceneName === 'hub'); i++) { at += 17; page.tick(17); await settle(); } at = C.T; };
  c.ed = () => page.window.__ed;
  return c;
}

/** a round of n copies of the page (and a server's), from hello to its end: { C, cells, coord, status(), record(), until, play, end }. o: { file, search (the page's
 *  query beside the round's), n, hz, seed, scenario, play ('co-op'), latency, jitter, loss, draw: how many ms of a copy's play from one drawn frame of it to the next (DRAWN; 0: none) } */
const DRAWN = 130;   // (on a stand-in canvas nobody sees any of it, but what fails in a draw is an error of the page's here, where it is a red box over half the screen of whoever plays. Often enough for what lasts a sixth of a second)
export async function pageRound(o) {
  const C = clock(), n = o.n, rnd = rngOf(o.seed * 7919 + n * 31 + o.hz), server = o.scenario === 'server';
  const net = createLocalNetwork({ latency: o.latency ?? 150, jitter: o.jitter ?? 50, loss: o.loss ?? .05, random: rngOf(o.seed + o.hz * 13 + n), clock: C }), hubEnd = net.endpoint('hub');
  const players = Array.from({ length: n }, (_, slot) => ({ key: 'p' + slot, slot, name: NAMES[slot] })), cells = [], R = { C, cells, rnd, record: null, status: null };
  const coord = R.coord = createRound({ round: 1, players, hostKey: 'p0', seed: o.seed, gate: true, clock: C, serverKey: server ? 'server' : null, mode: 'shared-world', play: o.play || 'co-op', limitMs: (o.limit || 900) * 1000,
    deliver: (key, m) => hubEnd.send(key, { k: 'h', r: 1, m }), onStatus: s => { R.status = s; }, onEnd: r => { R.record = r; } });
  hubEnd.onMessage((from, env) => { if (env.k === 'c' && env.r === 1) coord.receive(from, env.m); });
  // every page is opened and booted before the clock of the round starts (a real one's boot takes seconds: the hub waits for its hello)
  const list = [...players, ...(server ? [{ key: 'server', slot: null, name: 'Server', server: true }] : [])], early = [];
  for (const p of list) {
    const cell = { ...p, end: net.endpoint(p.key), bridge: null, copy: null, gone: false, stall: 0 }; cells.push(cell);
    const post = m => { if (cell.bridge) cell.bridge.fromGame(m); else early.push([cell, m]); };
    cell.copy = await copyOf(C, o.file, '?aihub=1' + (o.search || ''), post, { ...o, rnd: o.seed * 101 + cells.length }); await cell.copy.boot();
    cell.bridge = createBridge({ key: p.key, round: 1, coordinator: 'hub', step: null, net: cell.end, clock: C, post: msg => { const c = cell.copy; C.setTimeout(() => { if (c.alive) c.deliver(msg); }, 0); }, onProgress() {} });
    cell.end.onMessage((from, env) => cell.bridge.fromNet(from, env));
  }
  for (const [cell, m] of early.splice(0)) cell.bridge.fromGame(m);
  // each copy's frames: hz with a fifth of jitter, the engine's 50 ms cap on one, one of them drawn now and then; cell.before and cell.after look at it
  for (const cell of cells) {
    let last = C.T, bare = 0; const step = 1000 / o.hz, every = o.draw ?? DRAWN;
    const frame = () => {
      if (cell.gone || !cell.copy.alive) return;
      const c = cell.copy, dt = C.T - last; last = C.T; c.sync();
      if (!c.hidden) { if (cell.before) cell.before(dt); c.ed().game.advance(Math.min(dt, 50) / 1000); cell.frames = (cell.frames || 0) + 1; if (every && (bare += dt) >= every) { bare = 0; c.ed().game.advance(0, { draw: true }); } if (cell.after) cell.after(dt); }
      const wait = cell.stall || step * (.8 + .4 * rnd()); cell.stall = 0; C.setTimeout(frame, wait);
    };
    C.setTimeout(frame, step * rnd());
  }
  R.until = async (test, ms, every = 50) => { const end = C.T + ms; while (C.T < end) { if (test()) return true; await C.advance(every); } return !!test(); };
  R.here = () => cells.filter(c => !c.gone); R.host = () => cells.find(c => !c.gone && c.copy.ed().HUB.isHost);
  R.leave = c => { c.gone = true; c.copy.alive = false; c.end.close(); coord.leave(c.key, 'left'); };
  R.all = () => [...(R.status ? R.status.players : []), ...(R.status && R.status.server ? [R.status.server] : [])];
  R.start = async () => { if (!await R.until(() => R.all().length && R.all().every(p => p.hello), 10000)) throw new Error('not every copy said hello'); if (!await R.until(() => R.all().every(p => p.ready), 30000)) throw new Error('not every copy readied'); coord.release(); if (!await R.until(() => R.status.phase === 'playing' || R.record, 20000)) throw new Error('the round did not start'); };
  R.problems = () => [...(R.record ? R.record.issues : R.status ? R.status.issues : []), ...cells.flatMap(c => c.bridge.issues)].map(i => `${i.key}: ${i.problem}`);
  R.errors = c => [...c.copy.page.errors, ...c.copy.ed().game.errors.map(e => e.where + ': ' + e.message)];
  R.said = c => c.copy.page.logs.filter(([, s]) => /^\[AIHub\]|98-net|E\.HubWorld|E\.Hub/.test(s)).map(([, s]) => s);
  return R;
}

/* ---------- Emberdeep's shared world (src/emberdeep/98-net.js), measured ---------- */
const pc = (v, p) => v.length ? v.slice().sort((a, b) => a - b)[Math.max(0, Math.min(v.length - 1, Math.ceil(v.length * p) - 1))] : 0;
const most = v => { let a = 0; for (const x of v) if (x > a) a = x; return a; };
/** watches a round of Emberdeep: what each client draws of every monster and every other hero against where the host had it at the same time of the
 *  hub's clock, how far each moves in a frame, its own hero against the host's as the module measures it, and how its drawn place moves. Returns
 *  { report(): the figures } */
export function watch(R) {
  const past = [], host = R.host(), H = host.copy.ed(), out = new Map();
  const fell = new Map(); H.BUS.on('heroDie', e => { if (e.h.pid !== undefined) fell.set(e.h.pid, H.HUB.now); });   // (from his fall until he has dropped in again: where he lies and where he lands are told, not played)
  const struck = new Map(); H.BUS.on('hurt', e => { if (e.tgt.pid !== undefined) struck.set(e.tgt.pid, H.HUB.now); });   // (a blow's shove is the host's to say: a client hears of it a moment later)
  const at = X => { const m = new Map(), W = X.net.W; for (const f of X.ED.foes) { const id = W.idOf(f); if (id !== null && f.alive) m.set('f' + id, [f.x, f.y, f]); } for (const h of X.ED.heroes) m.set('h' + h.pid, [h.x, h.y, h]); return m; };
  host.before = () => { const t = H.HUB.now; if (H.net.epoch) { past.push({ t, e: H.net.epoch, at: new Map([...at(H)].map(([k, [x, y]]) => [k, [x, y]])) }); while (past.length && past[0].t < t - 3) past.shift(); } };
  const then = (t, e, k) => { let i = past.length - 1; while (i > 0 && past[i].t > t) i--; const a = past[i], b = past[i + 1] || a; if (!a || a.e !== e || a.t > t) return null; const p = a.at.get(k), q = b.at.get(k); if (!p || !q) return null; const u = b.t > a.t ? Math.min(1, (t - a.t) / (b.t - a.t)) : 0; return [p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u]; };
  const path = (t0, t1, e, k) => { let d = 0, w = null; for (const s of past) { if (s.e !== e || s.t < t0 - .05 || s.t > t1 + .05) continue; const p = s.at.get(k); if (!p) continue; if (w) d += Math.hypot(p[0] - w[0], p[1] - w[1]); w = p; } return d; };
  for (const c of R.cells) {
    if (c === host || c.server) continue;
    const X = c.copy.ed(), W = X.net.W, m = { foe: [], hero: [], own: [], free: [], ownStep: [], fix: [], big: [], jumps: [], still: 0, moved: 0, frames: 0, worst: [], far: [] }; out.set(c, m); let was = null, wt = 0, acks = 0, e0 = 0, fixes = 0;
    c.after = dt => {
      if (!W.epoch || X.net.X.told || X.HUB.now < 0) { was = null; return; } if (W.epoch !== e0) { was = null; e0 = W.epoch; m.from = X.HUB.now + .5; } if (X.HUB.now < m.from) return;   // (a place just built is under its fade-in)
      const now = at(X), t = W.now, me = 'h' + X.HUB.me; m.frames++;
      if (W.stats.acks !== acks) { acks = W.stats.acks; if (!X.ED.heroes[0].dead && !(X.HUB.now - fell.get(X.HUB.me) < 5.5)) { m.own.push(W.stats.error); if (!(X.HUB.now - struck.get(X.HUB.me) < 1)) m.free.push(W.stats.error); if (W.stats.error > 12) { const o = X.ED.heroes[0], q = H.ED.heroes.find(h => h.pid === o.pid); m.far.push([X.HUB.now.toFixed(2), W.stats.error.toFixed(1), 'here', (o.act && o.act.name) || (o.dodgeT > 0 ? 'roll' : ''), 'there', q && ((q.act && q.act.name) || (q.dodgeT > 0 ? 'roll' : '')), q && q.hurtT > 0 ? 'hurt' : '']); } } }
      if (W.stats.corrections !== fixes) { const d = Math.hypot(...W.offset()), o = X.ED.heroes[0], q = H.ED.heroes.find(h => h.pid === o.pid), w = h => h ? (h.act && h.act.name) || (h.dodgeT > 0 ? 'roll' : 'feet') : '-'; fixes = W.stats.corrections; m.fix.push(d); if (d > 14) m.big.push([X.HUB.now.toFixed(2), d.toFixed(1), w(o), 'there', w(q), q && q.hurtT > 0 ? 'struck' : '', X.net.X.lag.toFixed(2)]); }   // (how far a correction moved him, drawn away over .1 s)
      for (const [k, [x, y, o]] of now) {
        if (k === me) { const q = was && was.get(k), g = W.offset(); if (q) { const d = Math.hypot(x + g[0] - q[0], y + g[1] - q[1]); m.ownStep.push(d); if (d > 14) m.worst.push(['own', X.HUB.now.toFixed(2), d.toFixed(1), o.act && o.act.name, o.dodgeT > 0]); } now.set(k, [x + g[0], y + g[1], o]); continue; }
        const p = then(t, W.epoch, k); if (p) { const d = Math.hypot(x - p[0], y - p[1]); (k[0] === 'f' ? m.foe : m.hero).push(d); if (d > 12 && m.worst.length < 60) m.worst.push([k, k[0] === 'f' ? o.kind : o.character, t.toFixed(2), d.toFixed(1), o.exeBy ? 'exe' : '', o.act && o.act.name]); }
        const q = was && was.get(k); if (q && p) { const d = Math.hypot(x - q[0], y - q[1]), far = path(wt, t, W.epoch, k); if (d > far + 3 * 240 * dt / 1000 + .5 && !(d > 40 && path(wt - .3, t, W.epoch, k) > d - 12)) { m.jumps.push([k, k[0] === 'f' ? o.kind : o.character, t.toFixed(2), d.toFixed(1), far.toFixed(1)]); } }   // (one that blinks away there is seen to with the next record of it)
      }
      was = new Map([...now].map(([k, [x, y]]) => [k, [x, y]])); wt = t;
    };
  }
  return { out, report: () => Object.fromEntries([...out].map(([c, m]) => [c.key, { frames: m.frames, foe95: +pc(m.foe, .95).toFixed(2), foe99: +pc(m.foe, .99).toFixed(2), foeMax: +most(m.foe).toFixed(1), hero95: +pc(m.hero, .95).toFixed(2), hero99: +pc(m.hero, .99).toFixed(2), own50: +pc(m.own, .5).toFixed(2), own95: +pc(m.own, .95).toFixed(2), own99: +pc(m.own, .99).toFixed(2), free95: +pc(m.free, .95).toFixed(1), free99: +pc(m.free, 1 - Math.max(.01, 20 / Math.max(20, m.free.length))).toFixed(1), fix95: +pc(m.fix, .95).toFixed(1), fix99: +pc(m.fix, .99).toFixed(1), fixes: m.fix.length, snaps: c.copy.ed().net.stats.snaps, ownStep99: +pc(m.ownStep, .99).toFixed(2), ownStepMax: +most(m.ownStep).toFixed(1), jumps: m.jumps.length }])) };
}

/* ---------- what is asked of it: node tools/hub-sim.mjs --page <file> ... ---------- */
let SHOW = '';   // (--show: ',show', the autopilots play all there is: src/emberdeep/93-autopilot.js)
const wide = v => Math.round(v * 10) / 10, secs = t0 => ((Date.now() - t0) / 1000).toFixed(0) + ' s';
/** what the shows of these copies did, by name (93-autopilot.js BOT_SHOW.did) */
const said = list => { const n = {}; for (const X of list) for (const [k, v] of Object.entries(X.hands.show.did)) n[k] = (n[k] || 0) + v; return Object.entries(n).map(([k, v]) => k + ' ' + v).join(', ') || 'nothing'; };
const bare = s => [...new Set(s)].map(x => String(x).replace(/\s+/g, ' ').slice(0, 260));
/** a round of it to its end (or for o.secs of play): its failures and its figures. o.leave: the host leaves after so many seconds of play; o.goes: [a player's number, when]: he does */
async function play(o) {
  const t0 = Date.now(), fails = [], fail = m => fails.push(m), R = await pageRound(o); await R.start(); const W = o.watch === false ? null : watch(R), host = () => R.host(), notes = {}, epochs = new Map(); let left = null;
  const end = R.C.T + (o.secs || 900) * 1000;
  while (R.C.T < end && !R.record) {
    await R.C.advance(250);
    for (const c of R.here()) { const X = c.copy.ed(), P = X.net.X.place; if (P) { const k = P.label + ' ' + P.visit; (epochs.get(k) || epochs.set(k, new Map()).get(k)).set(c.key, P.print); } }
    if (o.leave && !left && host().copy.ed().HUB.now > o.leave) { left = host(); R.leave(left); }
    if (o.goes && !left && host().copy.ed().HUB.now > o.goes[1]) { left = R.cells[o.goes[0]]; R.leave(left); }
    if (o.each) o.each(R);
  }
  const H = (R.host() || R.cells[0]).copy.ed(); notes.ended = R.record ? `${R.record.status} (${R.record.reason})` : 'cut'; notes.at = wide(H.HUB.now);
  for (const [k, m] of epochs) { const p = new Set(m.values()); if (p.size > 1) fail(`${k} was built differently: ${JSON.stringify([...m])}`); if (m.size < R.cells.length && !left) fail(`${k}: only ${[...m.keys()]} went there`); }
  notes.places = epochs.size;
  for (const c of R.cells) {
    const X = c.copy.ed(), S = X.net.stats, e = bare(R.errors(c)), said = bare(R.said(c)).filter(l => !(c === left) && !(left && /host-left|host left/.test(l)));
    const big = c.copy.sent.filter(([, size, reliable]) => !reliable && size > 1100);
    if (big.length) fail(`${c.key}: ${big.length} unreliable packets over 1,100 B, up to ${most(big.map(a => a[1]))} B`);
    if (e.length) fail(`${c.key}: page errors: ${e.slice(0, 3).join(' | ')}`); if (said.length) fail(`${c.key}: said ${said.slice(0, 3).join(' | ')}`);
    if (S.faults || S.bad) fail(`${c.key}: ${S.faults} faults, ${S.bad} bad messages`); if (X.HUB.stats.refused) fail(`${c.key}: ${X.HUB.stats.refused} messages refused`);
  }
  const issues = bare(R.problems()).filter(i => !(left && i.startsWith(left.key))); if (issues.length && !left) fail('protocol problems: ' + issues.slice(0, 4).join('; '));
  if (W) notes.seen = W.report(); if (SHOW) notes.did = said(R.cells.map(c => c.copy.ed())); notes.took = secs(t0); return { R, W, fails, notes, epochs };
}
const MOST = { foe: 6, own: 40, jumps: 5 };   // (a monster's place on a client against the host's then, px at p95; its own hero's error, px at p99, but for the second after a blow, and never by fewer than its twenty worst looks: that is p99 of a round's two thousand, and of the five hundred of one who is soon out of a versus it would be five. One execution, for which his copy has moved him to the monster and the host then says no, is as many; monsters moved further in a frame than they had)
function judge(r, name) { for (const [k, m] of Object.entries(r.notes.seen || {})) { if (!(m.foe95 < MOST.foe)) r.fails.push(`${name} ${k}: monsters ${m.foe95} px from the host's at p95`); if (!(m.free99 < MOST.own)) r.fails.push(`${name} ${k}: its own hero ${m.free99} px from the host's at p99`); if (m.jumps > MOST.jumps) r.fails.push(`${name} ${k}: ${m.jumps} jumps`); } return r; }
/** versus: its rivals' places too */
function judgeVersus(r, name) { for (const [k, m] of Object.entries(r.notes.seen || {})) { if (!(m.foe95 < MOST.foe)) r.fails.push(`${name} ${k}: monsters ${m.foe95} px from the host's at p95`); if (!(m.hero95 < MOST.foe)) r.fails.push(`${name} ${k}: rivals ${m.hero95} px from the host's at p95`); if (!(m.free99 < MOST.own)) r.fails.push(`${name} ${k}: its own hero ${m.free99} px from the host's at p99`); if (m.jumps > MOST.jumps * 2) r.fails.push(`${name} ${k}: ${m.jumps} jumps`); } return r; }
/** a versus round that came to its end: the hub's record, the host's table and every client's say one thing. late: it ended as the hub's own time ran out, where nothing is told any more and each
 *  copy works the table out from what it knew then (98-hub.js, 'time-up'), some .3 s behind the host: what a blow did in that while (a life, a knock-out, who is first of two as near) is not in it */
function sameEnd(r, name, gone = [], late = false) {
  const R = r.R, rec = R.record, bad = m => r.fails.push(`${name}: ${m}`); if (r.notes.ended !== 'played (finished)') { bad(r.notes.ended); return r; }
  const table = c => { const X = c.copy.ed(), o = X.party.PTY.vs && X.party.PTY.vs.over; return o && JSON.stringify([o.why, o.won ? o.won.pid : null, o.rank.map(q => [q.h.pid, q.place, q.ko, q.falls, q.lives])]); }, H = R.host(), T = table(H), o = H.copy.ed().party.PTY.vs.over, ids = R.cells.filter(c => !c.server).map(c => c.slot).filter(i => !gone.includes(i));
  const rows = c => { const q = c.copy.ed().party.PTY.vs.over; return q ? q.rank.map(k => [k.h.pid, k.ko, k.falls, k.lives]).sort((a, b) => a[0] - b[0]) : []; }, near = c => { const a = rows(c), b = rows(H0); return a.length === b.length && a.every((q, i) => q.every((v, k) => Math.abs(v - b[i][k]) <= (k ? 1 : 0))); }, H0 = R.host();
  if (!T) { bad('the host has no table'); return r; } for (const c of R.here()) if (table(c) !== T && !(late && near(c))) bad(`${c.key} ended with ${table(c)}, the host with ${T}`);
  const groups = []; for (const q of o.rank) (groups[q.place] = groups[q.place] || []).push(q.h.pid); const want = JSON.stringify(Object.values(groups).map(g => g.sort((a, b) => a - b))), got = JSON.stringify((rec.standings || []).map(g => g.slice().sort((a, b) => a - b)).filter(g => !g.every(i => gone.includes(i)))); if (got !== want) bad(`standings ${got}, the table's ${want}`);
  if (JSON.stringify(ids.map(i => rec.scores && rec.scores[i])) !== JSON.stringify(ids.map(i => o.rank.find(q => q.h.pid === i).ko))) bad(`scores ${JSON.stringify(rec.scores)} are not the knock-outs`); const falls = R.here().map(c => c.copy.ed().ED.heroes.map(h => [h.pid, h.vs.falls]).sort((a, b) => a[0] - b[0])); if (!late && new Set(falls.map(f => JSON.stringify(f))).size > 1) bad(`falls ${JSON.stringify(falls)}`);
  if (o.why === 'last' && o.rank.filter(q => q.lives > 0).length > 1) bad('several had lives left'); if (!(rec.awards || []).length === !!o.won) bad(`awards ${JSON.stringify(rec.awards)}`);
  r.notes.end = `${o.why === 'last' ? 'to the last life' : 'on time'}, ${o.won ? 'player ' + (o.won.pid + 1) + ' won' : 'a draw'}, knock-outs ${ids.map(i => o.rank.find(q => q.h.pid === i).ko).join(' ')}`; return r;
}
const line = (name, r) => console.log(`${r.fails.length ? 'FAIL ' : 'ok   '} ${name.padEnd(26)} ${r.notes.ended}${r.notes.end ? ' ' + r.notes.end : ''}, ${r.notes.places} place${r.notes.places > 1 ? 's' : ''}, ${r.notes.at} s of play in ${r.notes.took}${r.notes.seen ? '; ' + Object.entries(r.notes.seen).map(([k, m]) => `${k}: monsters ${m.foe95}/${m.foe99} px, heroes ${m.hero95}/${m.hero99}, its own ${m.free95}/${m.free99} (with blows ${m.own99}), ${m.fixes} corrections, ${m.snaps} snaps, ${m.jumps} jumps`).join('; ') : ''}${r.notes.did ? '; its shows: ' + r.notes.did : ''}${r.fails.map(f => '\n        ' + f).join('')}`);

/** hub-sim's --page: the exit code */
export async function main(args) {
  options(['page', 'seed', 'players', 'play', 'secs', 'goal', 'fair', 'react', 'net', 'rounds'], ['--quick', '--census', '--purity', '--replay', '--measure', '--show', '-v']);
  const opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; }, has = k => args.includes('--' + k), file = opt('page'), seed = Number(opt('seed', 7)), t0 = Date.now(), only = opt('players') ? [Number(opt('players'))] : null; let bad = 0;
  const how = asked('play', ['co-op', 'versus'], 'way to play'), vs = how.includes('versus'), co = how.includes('co-op'); SHOW = has('show') ? ',show' : '';   // (both, unless one is asked for)
  const run = async (name, o, test = judge) => { const r = test(await play({ file, hz: 60, seed, search: `&hubtest=bot${SHOW}&hubgoal=2`, scenario: 'standard', ...o }), name) || null; line(name, r); bad += r.fails.length ? 1 : 0; return r; };
  if (has('census')) { if (co) bad += await census(file, seed, Number(opt('secs', 10))); if (vs) bad += await censusVersus(file, seed, Number(opt('secs', 5))); }
  else if (has('purity')) { if (co) bad += await purity(file, seed); if (vs) bad += await purityVersus(file, seed); }
  else if (has('replay')) bad += await replay(file, seed, only ? only[0] : 2, opt('goal', 2), co ? 'co-op' : 'versus');
  else if (has('fair')) bad += await fair(file, seed, Number(opt('fair', 10)), only ? only[0] : 2, Number(opt('react', .25)), opt('net', '150,50,.05').split(',').map(Number));
  else if (has('measure')) { if (co) bad += await measure(file, seed, only || [2, 3, 4], opt('goal', '5')); if (vs) bad += await measureVersus(file, seed, only || [2, 3, 4], Number(opt('rounds', 1))); }
  else {
    const done = (r, name) => { judge(r, name); if (r.notes.ended !== 'played (finished)') r.fails.push(`${name}: ${r.notes.ended}`); else if (!r.R.record.standings || r.R.record.standings.length !== 1) r.fails.push(`${name}: not everyone tied: ${JSON.stringify(r.R.record.standings)}`); return r; };
    if (co) { bad += await shouldered(file, seed, 'co-op'); await run('co-op at 2', { n: 2 }, done); }
    if (vs) { bad += await shouldered(file, seed, 'versus'); await versus(file, seed, has('quick'), run); }
    if (co && !has('quick')) {
      await run('co-op at 3', { n: 3 }, done); await run('co-op at 4', { n: 4 }, done); await run('a server at 2', { n: 2, scenario: 'server' }, done);
      for (const hz of [30, 144]) await run(`co-op at 2, ${hz} Hz`, { n: 2, hz, secs: 40 });
      await run('the host leaves at 3', { n: 3, leave: 8, secs: 20 }, (r, name) => { if (!/host-left/.test(r.notes.ended)) r.fails.push(`${name}: ${r.notes.ended}`); delete r.notes.seen; return r; });
      const a = await play({ file, n: 2, hz: 60, seed, search: `&hubtest=bot${SHOW}&hubgoal=2`, scenario: 'standard', secs: 15 }), b = await play({ file, n: 2, hz: 60, seed, search: `&hubtest=bot${SHOW}&hubgoal=2`, scenario: 'standard', secs: 15 });
      const same = JSON.stringify(a.notes.seen) === JSON.stringify(b.notes.seen); console.log(`${same ? 'ok   ' : 'FAIL '} the same seed gives the same round twice`); bad += same ? 0 : 1;
    }
  }
  console.log(bad ? `\nhub-sim --page: ${bad} failed (${secs(t0)})` : `\nhub-sim --page: all passed (${secs(t0)})`); return bad ? 1 : 0;
}

/** a player's throws over the shoulder, one after another by his own key, as the other's copy draws them, frame for frame. Something is held up over his head and his knees give, so that copy's guess at the way between two records has his feet a hair's breadth
 *  under the floor for ten frames of most: no draw of it may fail (the Proving Grounds' floor tells no kinds of itself apart), and nothing of him may be rubbed out, as it is of one who hangs under a lip (24-moves.js MOV_paintVoid) */
export async function shouldered(file, seed, play, n = 6) {
  const t0 = Date.now(), R = await pageRound({ file, n: 2, hz: 60, seed, search: '&hubgoal=9', scenario: 'standard', play }); await R.start(); await R.C.advance(play === 'versus' ? 4000 : 2500); const [A, B] = R.cells, H = A.copy.ed(), X = B.copy.ed(), h = H.ED.heroes[0], him = () => X.ED.heroes.find(q => q.pid === h.pid), how = [];
  for (const c of R.cells) c.copy.page.window.__edExe.EXE.force = 'over'; H.BUS.on('execute', e => how.push(e.how), 'global'); let low = 0, rubbed = 0; const none = () => {}, g = new Proxy({}, { get: (t, k) => (k === 'clearRect' ? (x, y, w, tall) => { rubbed += w * tall; } : k in t ? t[k] : none), set: (t, k, v) => { t[k] = v; return true; } });
  B.after = () => { const q = him(); if (!(q && q.drawExtra && q.rigState && q.rigState.hold && q.rig.z < 0)) return; low++; X.game.advance(0, { draw: true }); try { q.drawExtra(g, 0, 0, X.game.view); } catch (e) { /* the frame's own draw has said so */ } };   // (every such frame is drawn, and once more on a picture that counts what is rubbed out)
  for (let k = 0; how.filter(q => q === 'over').length < n && k < n * 3; k++) {
    H.ED.foes.length = 0; for (const q of H.ED.heroes) { q.inv = 9; if (q.vs) q.vs.lives = 3; } if (H.party.PTY.vs) H.party.PTY.vs.t = 1; await R.C.advance(700); const a = k * 1.1, m = H.spawnMonster(['husk', 'cultist', 'skeleton'][k % 3], h.x + Math.cos(a) * 30, h.y + Math.sin(a) * 30, { instant: true });
    m.arch = Object.assign(Object.create(m.arch), { ai(q) { q.vx = q.vy = 0; } }); m.ai.aware = true; m.maxHp = 1000; m.hp = 40; m.reelT = H.game.time + 9; await R.C.advance(500); A.copy.sync(); A.copy.page.key('keydown', 'KeyE'); await R.C.advance(80); A.copy.sync(); A.copy.page.key('keyup', 'KeyE'); await R.C.advance(1800);
  }
  const over = how.filter(q => q === 'over').length, e = bare(R.cells.flatMap(c => R.errors(c))), bad = []; if (over < n) bad.push(`only ${over} of ${how.length} finishers were thrown over the shoulder`); if (low < n) bad.push(`his feet were under the floor on the other copy for ${low} frames: this shows nothing`); if (e.length) bad.push('page errors: ' + e.slice(0, 3).join(' | ')); if (rubbed) bad.push(`${rubbed} pixels of him rubbed out as he stands`);
  console.log(`${bad.length ? 'FAIL ' : 'ok   '} ${(play + ', over the shoulder').padEnd(26)} ${over} throws as the other copy draws them, ${low} frames of them with his feet a hair under the floor, in ${secs(t0)}${bad.map(f => '\n        ' + f).join('')}`); return bad.length ? 1 : 0;
}

/** versus: whole rounds at 2, 3 and 4 with every hero the autopilot's, hosted by a server with no player at 2, at 30 and 144 frames a second, cut short by the hub, a player leaving and the host leaving */
async function versus(file, seed, quick, run) {
  const V = { play: 'versus', search: '&hubtest=bot' + SHOW }, whole = gone => (r, name) => sameEnd(judgeVersus(r, name), name, gone);
  await run('versus at 2', { ...V, n: 2 }, whole()); if (quick) return;
  await run('versus at 3', { ...V, n: 3 }, whole()); await run('versus at 4', { ...V, n: 4 }, whole()); await run('versus, a server at 2', { ...V, n: 2, scenario: 'server' }, whole());
  for (const hz of [30, 144]) await run(`versus at 2, ${hz} Hz`, { ...V, n: 2, hz, secs: 40 }, judgeVersus);
  await run('versus, the hub\'s time is up', { ...V, n: 2, limit: 45 }, (r, name) => { delete r.notes.seen; sameEnd(r, name, [], true); if (r.notes.at > 47 || !/on time/.test(r.notes.end || '')) r.fails.push(`${name}: it ended ${r.notes.end} at ${r.notes.at} s`); return r; });
  await run('versus, one leaves at 3', { ...V, n: 3, goes: [2, 20] }, (r, name) => { delete r.notes.seen; return sameEnd(r, name, [2]); });
  await run('versus, the other leaves at 2', { ...V, n: 2, goes: [1, 12], secs: 40 }, (r, name) => { delete r.notes.seen; sameEnd(r, name, [1]); if (r.notes.at > 20) r.fails.push(`${name}: it went on for ${r.notes.at} s`); return r; });
  await run('versus, the host leaves at 3', { ...V, n: 3, leave: 8, secs: 20 }, (r, name) => { if (!/host-left/.test(r.notes.ended)) r.fails.push(`${name}: ${r.notes.ended}`); delete r.notes.seen; return r; });
}

/** a page alone in a round of its own (?hubtest=round,world...: the host's world offline), run by hand: { page, X, run(seconds, each) } */
async function alone(file, search, seed) {
  const C = { T: 0 }, page = open(file, { search, width: 960, height: 600, before: w => { vm.runInContext('Math', w).random = rngOf(seed); vm.runInContext('Date', w).now = () => 1.7e12 + C.T; const D = w.document, q0 = D.querySelector; D.querySelector = sel => /^meta\[/.test(sel) ? null : q0(sel); } });
  for (let i = 0; i < 900 && !(page.window.__ed && ['level', 'proving'].includes(page.window.__ed.ED.mode) && !page.window.__ed.game._fade && page.window.__ed.net.X.place); i++) { C.T += 17; page.tick(17); await settle(); }
  const X = page.window.__ed, run = async (s, each) => { for (let t = 0; t < s; t += 1 / 60) { C.T += 1000 / 60; page.clock(1000 / 60); X.game.advance(1 / 60); if (each) each(); if ((t * 60 | 0) % 30 === 0) await settle(); } };
  return { page, X, run, C };
}

/** every effect, thing, mechanic, monster, affix and legendary power of the game met once: each is filed (98-net.js), or is named here */
async function census(file, seed, play) {
  const effects = new Map(), things = new Map(), mechs = new Map(), allies = new Map(), makers = new Set(), errors = new Set(), shown = []; let bad = 0;
  for (const sd of [seed, seed + 1]) {
    const { page, X, run } = await alone(file, `?hubtest=round,world,bot${SHOW}&hubplayers=3&hubgoal=99&seed=${sd}`, sd); X.net.census(true); const { ED, REG, game } = X;
    const god = () => { for (const h of ED.heroes) { h.inv = Math.max(h.inv, .5); h.ember = h.maxEmber; } };
    for (let d = 1, last = planned(X); d <= last; d++) { game.go('level', { depth: d, round: true }, { fade: 0 }); await run(.5); await run(play, god); }
    // the bestiary: every kind near the heroes, each affix on one, each boss
    game.go('level', { depth: 8, round: true }, { fade: 0 }); await run(.5); const foes = Object.keys(REG.archetypes).filter(k => k !== 'dummy'), affixes = Object.keys(REG.affixes);
    for (let i = 0; i < foes.length; i += 3) { const h = ED.hero; for (const [k, id] of foes.slice(i, i + 3).entries()) if (!REG.archetypes[id].bossBody) X.spawnMonster(id, h.x + 40 * Math.cos(k * 2), h.y + 40 * Math.sin(k * 2), { elite: 2, affixes: [affixes[(i + k) % affixes.length]] }); await run(play / 2, god); for (const m of ED.foes) if (m.alive && Math.hypot(m.x - h.x, m.y - h.y) < 300) m.hp = 1; await run(1, god); }
    // every legendary power on one of them, four each at a time, at a third of his life, among monsters nearly slain
    const powers = Object.keys(REG.powers), low = () => { for (const h of ED.heroes) { h.hp = h.maxHp * .34; h.ember = h.maxEmber; } for (const m of ED.foes) if (!m.boss && m.alive && m.hp > 1) { m.maxHp = 1e4; m.hp = Math.min(m.hp, 1400); } };
    for (let i = 0; i < powers.length; i += 12) { game.go('level', { depth: 2 + i / 12, round: true }, { fade: 0 }); await run(.5); ED.heroes.forEach((h, k) => { h.powers = powers.slice(i + k * 4, i + k * 4 + 4); }); await run(play, low); }
    const r = X.net.census(); for (const [k, n, why] of r.effects) { const e = effects.get(k) || [0, why]; e[0] += n; effects.set(k, e); } for (const [k, ok] of r.things) things.set(k, ok); for (const [k, ok] of r.mechs) mechs.set(k, ok); for (const [k, ok] of r.allies) allies.set(k, ok); if (SHOW) shown.push(X); for (const k of r.makers) makers.add(k); for (const e of [...page.errors, ...game.errors.map(q => q.where + ': ' + q.message)]) errors.add(String(e).slice(0, 300));
  }
  const list = (what, L) => { if (!L.length) return; bad++; console.log(`FAIL  ${what}:\n        ${L.join('\n        ')}`); };
  list('things with no entry in NET_THING', [...things].filter(([, ok]) => !ok).map(([k]) => k)); list('mechanics with no entry in NET_MECH', [...mechs].filter(([, ok]) => !ok).map(([k]) => k)); list('allies with no entry in NET_ALLY', [...allies].filter(([, ok]) => !ok).map(([k]) => k));
  list('effects no maker makes (a maker in NET_MAKERS, or a reason in NET_ALONE)', [...effects].filter(([, [, why]]) => !why).sort((a, b) => b[1][0] - a[1][0]).map(([k, [n]]) => `${n} x ${k}`)); list('page errors', [...errors]);
  console.log(`census${SHOW ? ', its shows: ' + said(shown) : ''}: ${things.size} kinds of thing, ${mechs.size} mechanics, ${allies.size} of ally, ${makers.size} makers, ${effects.size} effects on the host alone: ${[...effects].filter(([, [, why]]) => why).map(([k]) => k).join(', ') || 'none'}`); return bad;
}

/** versus: waves 1 to 20 of the Proving Grounds (two composed bosses among them) with three heroes at each other: every effect filed */
async function censusVersus(file, seed, play) {
  let bad = 0; const { page, X, run } = await alone(file, `?hubtest=round,world,bot${SHOW}&hubplay=versus&hubplayers=3&seed=${seed}`, seed); X.net.census(true); const { ED, game, PROVE } = X, waves = new Set(), bosses = new Set();
  const god = () => { for (const h of ED.heroes) { if (h.hp < h.maxHp * .3) h.hp = h.maxHp; h.ember = h.maxEmber; } X.party.PTY.vs.t = 0; waves.add(PROVE.wave); if (ED.boss) bosses.add(ED.boss.name); };
  for (let w = 1; w <= 20; w++) { for (const m of ED.foes) if (m.alive) X.dealDamage(m, { amount: 1e9, src: null }); await run(.2, god); PROVE.wave = w - 1; PROVE.next = 0; await run(play, god); }
  const r = X.net.census(), loose = r.effects.filter(([, , why]) => !why); if (loose.length) { bad++; console.log(`FAIL  versus, effects no maker makes:\n        ${loose.map(([k, n]) => `${n} x ${k}`).join('\n        ')}`); }
  for (const [what, L] of [['things', r.things], ['mechanics', r.mechs], ['allies', r.allies]]) { const q = L.filter(([, ok]) => !ok); if (q.length) { bad++; console.log(`FAIL  versus, ${what} not filed: ${q.map(([k]) => k)}`); } }
  const errors = [...page.errors, ...game.errors.map(q => q.where + ': ' + q.message)]; if (errors.length) { bad++; console.log('FAIL  versus: ' + errors.slice(0, 3).join(' | ')); } if (waves.size < 20 || bosses.size < 2) { bad++; console.log(`FAIL  versus: only ${waves.size} waves and ${bosses.size} bosses came`); }
  console.log(`census, versus: ${waves.size} waves, ${bosses.size} composed bosses (${[...bosses].join(', ')}), ${r.makers.length} makers, ${r.effects.length} effects on the host alone: ${r.effects.map(([k]) => k).join(', ') || 'none'}`); return bad;
}

/** what a client's own step changes that the host's word never writes */
async function purity(file, seed) {
  let bad = 0;
  for (const [depth, boss] of [[1], [3], [5, true]]) {
    const R = await pageRound({ file, n: 2, hz: 60, seed, search: `&hubtest=bot${SHOW}&hubgoal=9`, scenario: 'standard' }); await R.start(); const H = R.host().copy.ed(); if (depth > 1) { H.game.go('level', { depth, round: true }, { fade: .1 }); }
    await R.C.advance(3000); const X = R.cells[1].copy.ed(), done = X.net.purity(); await R.C.advance(boss ? 60000 : 25000); if (boss && !(H.ED.boss && H.ED.boss.hp < H.ED.boss.maxHp)) console.log('note: the boss was not fought'); const L = done();
    if (L.length) { bad++; console.log(`FAIL  depth ${depth}: changed here and never by the host's word (a field of NET_FOE or NET_THING, or this copy's own: NET_LOCAL):\n        ${L.map(([k, n]) => `${k} (${n})`).join('\n        ')}`); } else console.log(`ok    depth ${depth}: a client's step changes nothing of the host's`);
  }
  return bad;
}

/** the same in versus: the first waves, rivals at each other, and a wave's boss */
async function purityVersus(file, seed) {
  const R = await pageRound({ file, n: 3, hz: 60, seed, play: 'versus', search: '&hubtest=bot' + SHOW, scenario: 'standard' }); await R.start(); const H = R.host().copy.ed(); await R.C.advance(3000);
  const X = R.cells[1].copy.ed(), done = X.net.purity(); await R.C.advance(40000); for (const m of H.ED.foes) if (m.alive) H.dealDamage(m, { amount: 1e9, src: null }); H.PROVE.wave = 9; H.PROVE.next = 0; await R.C.advance(20000); const L = done();
  if (!X.ED.boss) console.log('note: no boss on the client'); if (L.length) console.log(`FAIL  versus: changed here and never by the host's word:\n        ${L.map(([k, n]) => `${k} (${n})`).join('\n        ')}`); else console.log('ok    versus: a client\'s step changes nothing of the host\'s'); return L.length ? 1 : 0;
}

/** a round kept by its host, played again on a page of its own: the same world, number for number */
async function replay(file, seed, n, goal, how = 'co-op') {
  const r = await play({ file, n, hz: 60, seed, play: how, search: `&hubtest=bot,netlog${SHOW}&hubgoal=${goal}`, scenario: 'standard', secs: 90, watch: false }), log = JSON.parse(JSON.stringify(r.R.host().copy.ed().net.log)), S0 = r.R.host().copy.ed().HUB.seed; line(`the round kept, ${n} players`, r); let bad = r.fails.length ? 1 : 0, at = 0, seen = 0;
  const P = await alone(file, `?hubtest=round,world,netlog,replay${SHOW}&hubplay=${how}&hubplayers=${n}&hubgoal=${goal}&seed=${S0}`, seed + 999), T = P.X.net.replays, step = 1 / 120, L2 = () => P.X.net.log;
  T.begin(log[0].steps[0]); L2().length = 0; let gone = null;
  for (let e = 0; e < log.length && !gone; e++) for (let k = 0; k < log[e].steps.length && !gone; k++) {
    const s = log[e].steps[k]; T.step(s); let guard = 0; while (!(L2().length > e && L2()[e].steps.length > k) && guard++ < 400) { P.C.T += step * 1000; P.X.game.advance(step); } at++; if (guard >= 400) { gone = `the world stood still at ${log[e].place}, step ${k}`; break; }
    const h = L2()[e].steps[k][5]; if (s[5]) { seen++; if (h !== s[5]) gone = `${log[e].place}, step ${k} (${s[1]} s): another world (${h}, kept as ${s[5]})`; } if (at % 500 === 0) await settle();
  }
  if (P.page.errors.length) gone = gone || 'page errors: ' + P.page.errors.slice(0, 2).join(' | '); if (gone) { bad++; console.log(`FAIL  played again: ${gone}`); } else console.log(`ok    played again, ${at} steps: the same world at each of ${seen} looks`); return bad;
}

/** whole rounds to their end: how long they take, what they send, how near a client is, by players and depth */
async function measure(file, seed, counts, goal) {
  let bad = 0;
  for (const n of counts) {
    const D = new Map(); let d0 = 0, t0 = 0;
    const each = R => { const c = R.host(), X = c.copy.ed(), d = X.ED.depth; if (d !== d0) { d0 = d; t0 = X.HUB.now; } const q = D.get(d) || D.set(d, { from: t0, to: 0, frames: [], words: 0, n: 0, foes: 0 }).get(d); q.to = X.HUB.now; q.foes = Math.max(q.foes, X.ED.foes.length); for (const [, len, rel] of c.copy.sent.splice(0)) { q.n++; if (rel) q.words += len; else q.frames.push(len); } };
    const r = await play({ file, n, hz: 60, seed, search: `&hubtest=bot${SHOW}&hubgoal=${goal}`, scenario: 'standard', each }); line(`co-op at ${n} to depth ${goal}`, r); if (r.fails.length) bad++;
    for (const [d, q] of D) { const s = Math.max(1, q.to - q.from), sum = q.frames.reduce((a, b) => a + b, 0); console.log(`      depth ${d}: ${wide(s)} s, up to ${q.foes} monsters; frames ${pc(q.frames, .5)} bytes (p99 ${pc(q.frames, .99)}), ${wide(sum / s / 1024)} KB/s, births and words ${wide(q.words / s / 1024)} KB/s, ${wide(q.n / s)} messages a second`); }
    const cl = r.R.cells.find(c => c !== r.R.host() && !c.server); if (cl) { const L = cl.copy.sent, s = r.notes.at; console.log(`      a client: ${pc(L.filter(x => !x[2]).map(x => x[1]), .5)} bytes a frame, ${wide(L.reduce((a, b) => a + b[1], 0) / s / 1024)} KB/s, ${wide(L.length / s)} messages a second; ${cl.copy.ed().HUB.stats.late} frames late of ${cl.copy.ed().net.stats.frames}`); }
  }
  return bad;
}

/** versus to its end: how long it takes, what it sends, how near a client is, by players (rounds: seeds in a row) */
async function measureVersus(file, seed, counts, rounds) {
  let bad = 0;
  for (const n of counts) {
    const at = [];
    for (let k = 0; k < rounds; k++) {
      const q = { frames: [], words: 0, n: 0, foes: 0, most: 0, looks: 0, sec: [] }, each = R => { const c = R.host(), X = c.copy.ed(), L = c.copy.sent.splice(0); q.foes = Math.max(q.foes, X.ED.foes.length); for (const [, len, rel] of L) { q.n++; if (rel) q.words += len; else q.frames.push(len); } if (q.looks++) q.sec.push(L.length); if (q.sec.length > 4) q.sec.shift(); if (q.sec.length === 4) q.most = Math.max(q.most, q.sec.reduce((a, b) => a + b, 0)); };
      const r = sameEnd(await play({ file, n, hz: 60, seed: seed + k, play: 'versus', search: '&hubtest=bot' + SHOW, scenario: 'standard', each }), `versus at ${n}`); line(`versus at ${n}, seed ${seed + k}`, r); if (r.fails.length) bad++; at.push(r.notes.at);
      const s = Math.max(1, r.notes.at), H = r.R.host().copy.ed(), A = H.net.X.ahead, sum = q.frames.reduce((a, b) => a + b, 0), lent = L => { const v = L.filter(x => x > 0); return `${v.length} of ${L.length} (p95 ${pc(v, .95).toFixed(2)}, most ${most(v).toFixed(2)})`; };
      console.log(`      wave ${H.PROVE.wave}, up to ${q.foes} monsters; frames ${pc(q.frames, .5)} bytes (p99 ${pc(q.frames, .99)}), ${wide(sum / s / 1024)} KB/s, births and words ${wide(q.words / s / 1024)} KB/s, ${wide(q.n / s)} messages a second (${q.most} in the fullest)`);
      console.log(`      lent: cooldowns ${lent(A.cd)}, rolls ${lent(A.roll)}, ember ${lent(A.ember)}; ${A.no.length} refused; ${H.net.X.graces} blows dodged by a roll on its way`);
    }
    if (rounds > 1) console.log(`versus at ${n}: median ${pc(at, .5)} s of ${at.join(', ')}`);
  }
  return bad;
}

/** rounds of two (or n) heroes alike, each player's the autopilot's: what the host's own player has over the others, and they over him. react: the seconds a rival's wind-up must have been
 *  seen before the autopilot rolls from it, as a person would need (0: at once, which only the host's own sees in time) */
async function fair(file, seed, rounds, n, react, [latency, jitter, loss]) {
  const T = new Map(), won = new Map(); let bad = 0;
  for (let k = 0; k < rounds; k++) {
    const R = await pageRound({ file, n, hz: 60, seed: seed + k, play: 'versus', search: '&hubtest=bot' + SHOW, scenario: 'standard', latency, jitter, loss }); await R.start(); const H = R.host().copy.ed(), of = h => T.get(h.pid) || T.set(h.pid, { ko: 0, falls: 0, dmg: 0, hits: 0 }).get(h.pid);
    await R.C.advance(1500); for (const c of R.cells) for (const h of c.copy.ed().ED.heroes) if (h.bot) h.bot.react = react;   // (each copy's autopilot is there from its own GO)
    H.BUS.on('hit', e => { const s = e.src && (e.src.pid !== undefined ? e.src : e.src.owner); if (e.tgt.pid !== undefined && s && s.pid !== undefined) { of(s).hits++; of(s).dmg += e.dmg; } });
    await R.until(() => R.record, 400000, 500); const o = H.party.PTY.vs.over; if (!o) { bad++; console.log(`FAIL  seed ${seed + k}: no end`); continue; }
    for (const q of o.rank) { of(q.h).ko += q.ko; of(q.h).falls += q.falls; } const w = o.won ? o.won.pid : -1; won.set(w, (won.get(w) || 0) + 1); console.log(`      seed ${seed + k}: ${o.won ? 'player ' + (w + 1) : 'nobody'} won ${o.why === 'last' ? 'to the last life' : 'on time'}, ${wide(H.HUB.now)} s, knock-outs ${o.rank.slice().sort((a, b) => a.h.pid - b.h.pid).map(q => q.ko).join(' ')}`);
  }
  for (const [p, t] of [...T].sort((a, b) => a[0] - b[0])) console.log(`player ${p + 1}${p ? '' : ' (the host)'}: won ${won.get(p) || 0} of ${rounds}, ${t.ko} knock-outs, ${t.falls} falls, ${t.hits} blows on rivals for ${Math.round(t.dmg)}`);
  return bad;
}
