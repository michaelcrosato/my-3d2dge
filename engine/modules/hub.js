/*!
my-3D2dge module HUB v0.187.0: 52in1 sessions: a round with up to four players, each on their own device
https://github.com/michaelcrosato/my-3d2dge (MIT License)
Loads after engine/my-3d2dge.js. Needs: no other module.

AI Hub Session Protocol v1 (https://52in1.com/lib/hub/README.md, which wins over this text), over 52in1's own client
(https://52in1.com/lib/hub/session.js; the repository's vendor/hub/session.js), pasted unmodified as the page's first
script. Outside a session every call is safe and does nothing: the game plays as on its own. Times are seconds (the
protocol's are milliseconds).
- E.Hub.preconnect({ modes, seats, card }) can send the hello while the game loads. Optional, once for a real
  52in1 round. These choices stand for the page. The game still joins and says when it is ready.
- const S = E.Hub.join({ game, score, final, state, ... }) at load, before the boot. S.joined:
  a promise of the welcome's info, or null (no session, or no hub within 10 s: play alone). One join a page. Options:
  modes, seats (the head's hub:multiplayer, hub:session-mode and hub:session-players by default); card (true: the
  game's own; Enter, NumpadEnter or Cross answer ready, Triangle or moreKeys' codes more); ready (true: ready() itself
  once welcomed); score() -> n | { score, label }: progress each second of play until a result (parallel and ghost need
  it: without, 0 and a warning); final(why) -> the outcome at time-up when none was sent (default: the last score;
  moments { won: false }; a host: every player tied); state(b) -> this copy's frame (ghost: its player; shared world:
  its input, to the host), world(b) the host's; rate (30, the hub's floor: less is raised); track (how others' frames
  are drawn); lockAfterResult; stopOnEnd (true; false: the loop runs on, input still dead); local ({ seed, mode, play,
  players, moment, limit, card }: a round offline; card: seconds of a card, with join's card).
- The welcome: S.mode, play, moment, attempt, me, players [{ id, name, color, left }], host, isHost, server, seed, limit.
  S.phase: joining, card, countdown, play, grace, over ('off' outside). S.now: seconds of play (< 0 in the 3-2-1,
  -Infinity before start); S.playing.
- S.ready() once, no key (before the welcome it waits). S.answer('ready' | 'more') on the game's own card (never on a
  server).
- S.result({ time | score, won, stats, awards }) once (moments: score, target and label, leave won out for Most,
  time defaults to now; a time of 0 or less is no time).
  S.finish({ standings, scores, won, ... }) the host's, once play has begun (standings made whole). Both -> bool. On
  time-up the game's handlers run, then final() goes if nothing did.
- S.send(data, { to, reliable }) -> bool, ghost and shared world: within the hub's limits, else false. A state or world
  gets b.bytes of JSON (E.Hub.bytes(JSON.stringify(data))), the space in one packet of 1,100 bytes after its stamp and
  number. A state that takes more goes as a beat. Reliable one-offs still have the hub's 16 KB.
- S.drawn(id, x, y, z) in ghost and shared world: call each frame for each player drawn, this copy's own too, where
  the game draws them in the world (z optional). Only the harness listens.
- S.others(area) -> [{ id, name, color, s, age }]: the other players' frames as drawn now, a little behind their
  arrival, in area; S.track(id): a player's E.Hub.Track. S.on(event, fn) -> off: card, start, play, message, frame,
  leave, time-up, end (kept until a handler attaches). S.rng(label) is AIHub.rng(label); E.Hub.rng(label, seed) the
  same numbers anywhere. S.fail(why). S.stats { sent, refused, bytes, late }. E.Hub.session: the page's S.
- With game, every step (game.hook('input'), else a 50 ms timer, or S.tick()) it keeps the clock, sends progress and
  frames (30 a second whatever the frame rate, within the client's bucket), and drops presses before play and after
  the end (held keys stay held). In a session game.live is on and autoPause off. At end the music stops, the sound
  mutes, input clears, game.stop().
- new E.Hub.Pace(perS, cap).due(t): sends owed at t. new E.Hub.Track(o): push(t, s, at), at(t), view(now), lag.

```js hub
const E = My3D2dge, p = new E.Hub.Pace(30); let n = 0;
for (let k = 0; k <= 1440; k++) n += p.due(k / 144);   // ten seconds at 144 Hz: 301 sends, 30 a second
const tr = new E.Hub.Track({ angles: ['f'] }); tr.push(0, { x: 0, f: 3.1 }); tr.push(.5, { x: 10, f: -3.1 });
const s = tr.at(.25), S = E.Hub.join({});
if (E.Hub.active || S.active || n !== 301 || s.x !== 5 || Math.abs(Math.abs(s.f) - Math.PI) > .01) throw new Error('hub');
if (E.Hub.rng('depths', 7)() !== E.rng((7 ^ 0x2c28aadb) >>> 0)()) throw new Error('hub rng');   // fnv1a('depths')
```
Rules: set a round up from S.rng (frames drawn while it waits draw on Math.random a different number of times on each
copy); the world waits for S.playing; in a session no dialog, other page, quit, restart or title; names from the hub
drawn as text, never HTML; send only through S.send.
*/
(function (E) {
'use strict';
if (!E) throw new Error('my-3D2dge module HUB: load engine/my-3d2dge.js first');

/* =============================================================================
 * HUB  a 52in1 session over the hub's client (window.AIHub, its only channel): the round's clock and phases, ready,
 *   progress, one result or finish, time-up answered at once, the end; frames paced on the hub's clock within the
 *   client's and the hub's buckets (mirrored here, so neither ever refuses one); other players' frames drawn behind
 * ========================================================================== */
const ROOT = typeof window !== 'undefined' ? window : globalThis;
const MODES = ['parallel', 'ghost', 'moments', 'shared-world'], ALIAS = { race: 'ghost', 'co-op': 'shared-world', versus: 'shared-world' };
const modeOf = w => { w = String(w == null ? '' : w).trim().toLowerCase(); return MODES.includes(w) ? w : ALIAS[w] || null; };   // (round.js's modeOf)
// the limits a send keeps to: the welcome's (a hub from client 1.3.0 on sends them), else what client 1.5.0 itself keeps
// to before one does (20 a second, bursts of 40, 16 KB) and the bytes the hub's bridge holds a copy to
const LIMITS = { maxBytes: 16384, ratePerS: 20, burst: 40, bytesPerS: 327680, byteBurst: 655360 };
const EVENTS = ['card', 'start', 'play', 'message', 'frame', 'leave', 'time-up', 'end'];
const READY_KEYS = ['Enter', 'NumpadEnter', 'Pad0'], MORE_KEYS = ['Pad3'];   // the card's answers: Enter or Cross, Triangle
const COLORS = ['#e8443a', '#3b82f6', '#22c55e', '#f5b700'];   // the hub's seat colours (a local round's)
const SILENT = 3, EASE = .1, PACKET = 1100, LABEL = 24, ONE_OFFS = 64, RIDE = 8;
const finite = v => typeof v === 'number' && isFinite(v);
const text = v => { try { return JSON.stringify(v); } catch (e) { return undefined; } };   // a message's size is its JSON's length, as the client and the hub measure it
/** the number of UTF-8 bytes in JSON text, for a frame's b.bytes. Most records are ASCII. A pair of surrogates takes
 *  four bytes, two beyond their length here, as does one character of three bytes */
const bytes = s => {
  let n = s.length;
  if (/[^\x00-\x7f]/.test(s)) for (const c of s) { const u = c.codePointAt(0); if (u >= 128) n += u < 2048 ? 1 : 2; }
  return n;
};
const plain = v => { const t = text(v); return t === undefined ? undefined : JSON.parse(t); };
// FNV-1a over a label's UTF-16 units, as the client's rng(label) hashes it
const fnv1a = s => { let h = 2166136261; s = String(s === undefined ? '' : s); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const seedOf = (label, seed = 0) => ((seed >>> 0) ^ fnv1a(label)) >>> 0;
const meta = name => { try { const el = typeof document !== 'undefined' && document.querySelector && document.querySelector('meta[name="' + name + '"]'); const c = el && el.getAttribute('content'); return c ? String(c).trim() : null; } catch (e) { return null; } };
/** the page's online modes: each hub:multiplayer names (parallel, ghost, moments, shared-world) and hub:session-mode's,
 *  first when the other is missing or names moments alone (round.js modesOf: such a game still plays its session tag's
 *  mode), else last. The round checks only that its mode is among those named, so one more is harmless */
function metaModes() {
  const out = [], tag = modeOf(meta('hub:session-mode')), said = String(meta('hub:multiplayer') || '').split(',').map(e => e.trim().split(/\s+/)[0].toLowerCase()).filter(Boolean);
  for (const w of said) { const m = modeOf(w); if (m && !out.includes(m)) out.push(m); }
  if (tag && !out.includes(tag)) { if (said.every(w => w === 'moments')) out.unshift(tag); else out.push(tag); }
  return out;
}
/** the seats hub:session-players gives (MIN-MAX), or null */
function metaSeats() { const n = (String(meta('hub:session-players') || '').match(/\d+/g) || []).map(Number); return n.length ? [n[0], Math.max(n[0], n[1] || n[0])] : null; }

// The play file can ask while the rest of its page is on the way. One set of modes and seats for both paths.
function hello(o) {
  const modes = (o.modes ? [].concat(o.modes) : metaModes()).map(modeOf).filter((m, i, a) => m && a.indexOf(m) === i);
  if (!modes.length) modes.push('parallel');
  const seats = o.seats || metaSeats() || [1, 4];
  return { mode: modes.length === 1 ? modes[0] : modes, seats, card: !!o.card };
}

/** messages owed on a clock, whatever the frame rate: due(t) at t seconds gives how many to send now (0..cap); the first
 *  call is the epoch (one is owed then). A debt past cap is forgiven, counted as sent (a stall never bursts past it) */
class Pace {
  /** new E.Hub.Pace(perS, cap): perS a second; cap: the most one call owes (E.Hub's: half the hub's burst) */
  constructor(perS = 30, cap = 30) {
    /** perS: messages a second; cap: the most one due() gives; sent: counted so far (forgiven ones too); epoch: the first due's t */
    this.perS = perS; this.cap = cap; this.sent = 0; this.epoch = null;
  }
  /** the messages owed at t seconds (0..cap), counted as sent */
  due(t) {
    if (this.epoch === null) { this.epoch = t; this.sent = 0; }
    let owed = Math.floor((t - this.epoch) * this.perS + 1e-9) + 1 - this.sent;
    if (owed > this.cap) { this.sent += owed - this.cap; owed = this.cap; }
    if (owed < 0) owed = 0;
    this.sent += owed; return owed;
  }
  /** a new epoch at the next due() */
  reset() { this.epoch = null; this.sent = 0; return this; }
}

const wrapAng = a => ((a + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
/** a remote thing's frames (another player's), stamped on the hub's clock, which is one timeline on every device: at(t)
 *  reads them at any time, view(now) is what to draw now, a little behind their arrival so a late or lost frame shows
 *  nothing */
class Track {
  /** new E.Hub.Track({ delay, ahead, keep, angles, area, snap, pos, vel }): delay (.1 s) drawn behind the frames' lag;
   *  ahead (.2 s) carried on past the newest; keep (1 s) of frames; angles: fields lerped the short way; area: the field
   *  of a discrete area (never slid between); snap (64): a jump past it is no ease; pos ['x', 'y', 'z'] and vel
   *  ['vx', 'vy']: the fields carried on past the newest */
  constructor(o = {}) {
    /** o: its options; frames: { t, s, n, at } oldest first; lag: the 90th percentile of the last 60 frames' lateness
     *  (s); viewLag: the share a picture waits for (view); last: the newest frame; heard: the hub time the latest arrived */
    this.o = Object.assign({ delay: .1, ahead: .2, keep: 1, angles: [], area: null, snap: 64, pos: ['x', 'y', 'z'], vel: ['vx', 'vy'] }, o);
    this.frames = []; this.lag = this.viewLag = 0; this.last = null; this.heard = -Infinity; this._lags = []; this._v = null;
  }
  /** a frame stamped t (hub seconds) that arrived at `at`, numbered n: out-of-order frames slot in, a duplicate t is
   *  dropped, frames older than keep behind the newest are forgotten; false when dropped */
  push(t, s, at = t, n) {
    const F = this.frames; let i = F.length;
    while (i > 0 && F[i - 1].t > t) i--;
    if (i > 0 && F[i - 1].t === t) return false;
    F.splice(i, 0, { t, s, n, at });
    const newest = F[F.length - 1].t; let cut = 0;
    while (cut < F.length - 1 && F[cut].t < newest - this.o.keep) cut++;
    if (cut) F.splice(0, cut);
    this.last = F[F.length - 1]; if (at > this.heard) this.heard = at;
    const L = this._lags; L.push(at - t); if (L.length > 60) L.shift();
    const q = L.slice().sort((a, b) => a - b); this.lag = q[Math.min(q.length - 1, Math.max(0, Math.ceil(q.length * .9) - 1))];
    // A burst of late messages (a page busy painting a new place) can hold the 90th percentile high for two
    // seconds. Beyond .2 s, draw behind the quick ones (5th percentile) plus one frame if sooner. Never borrow
    // more than the track can carry past its newest frame. A host still has the full lag for steady input.
    this.viewLag = Math.min(this.lag, Math.max(.2, q[Math.floor(q.length * .05)] + 1 / 30, this.lag - this.o.ahead));
    return F[0].t <= t;
  }
  /** the frames read at t: numbers lerped (angles the short way), every other field from the older frame; never across
   *  an area change (the older frame until the newer's time); past the newest, carried on along vel (else the last two
   *  frames' motion) for up to ahead, then held. null with no frames */
  at(t) {
    const F = this.frames; if (!F.length) return null;
    if (t <= F[0].t) return Object.assign({}, F[0].s);
    if (t >= F[F.length - 1].t) return this._ahead(t);
    let i = F.length - 1; while (F[i - 1].t > t) i--;
    const a = F[i - 1], b = F[i], K = this.o.area, out = Object.assign({}, a.s);
    if (K && a.s[K] !== b.s[K]) return out;
    const u = (t - a.t) / (b.t - a.t), A = this.o.angles;
    for (const k in a.s) if (finite(a.s[k]) && finite(b.s[k])) out[k] = A.includes(k) ? wrapAng(a.s[k] + wrapAng(b.s[k] - a.s[k]) * u) : a.s[k] + (b.s[k] - a.s[k]) * u;
    return out;
  }
  _ahead(t) {
    const F = this.frames, z = F[F.length - 1], out = Object.assign({}, z.s), dt = Math.min(t - z.t, this.o.ahead);
    if (dt <= 0) return out;
    const v = this._vel(z.s);
    this.o.pos.forEach((p, i) => { if (finite(out[p]) && v[i]) out[p] += v[i] * dt; });
    return out;
  }
  // each pos field's speed: its vel field, else the newest two frames' motion (within one area)
  _vel(s) {
    const F = this.frames, z = F[F.length - 1], y = F.length > 1 ? F[F.length - 2] : null, K = this.o.area, V = this.o.vel;
    return this.o.pos.map((p, i) => finite(s[V[i]]) ? s[V[i]] : y && z.t > y.t && (!K || y.s[K] === z.s[K]) && finite(y.s[p]) && finite(z.s[p]) ? (z.s[p] - y.s[p]) / (z.t - y.t) : 0);
  }
  /** what to draw now (hub seconds): at(now - viewLag - delay), where the lag it draws behind follows viewLag at a tenth of
   *  time's pace (so it never runs backwards); a late frame that moves it by more than a step's motion is eased in over
   *  .1 s, a jump past snap (a respawn) is not. The same now gives the same answer. null with no frames */
  view(now) {
    if (!this.frames.length) return null;
    const V = this._v, want = Math.max(0, this.viewLag) + this.o.delay;
    if (V && now === V.now) return V.out;
    const d = V && now > V.now ? Math.max(V.d - (now - V.now) * .1, Math.min(V.d + (now - V.now) * .1, want)) : want;
    const raw = this.at(now - d), P = this.o.pos, K = this.o.area;
    let off = P.map(() => 0);
    if (V && now > V.now && (!K || raw[K] === V.raw[K])) {
      const dt = now - V.now, adv = dt - (d - V.d), v = this._vel(raw);
      const dev = P.map((p, i) => finite(raw[p]) && finite(V.raw[p]) ? raw[p] - V.raw[p] - v[i] * adv : 0);
      off = V.off.slice();
      if (Math.hypot(...dev) > Math.hypot(...v.map(x => x * adv)) + 1e-6) dev.forEach((x, i) => { off[i] -= x; });
      const keep = Math.max(0, 1 - dt / EASE); off = off.map(x => x * keep);
      if (Math.hypot(...off) > this.o.snap) off = P.map(() => 0);
    }
    const out = Object.assign({}, raw); P.forEach((p, i) => { if (finite(out[p])) out[p] += off[i]; });
    this._v = { now, d, raw, off, out };
    return out;
  }
  /** the frames numbered after n, in order of n (a host applies each input once); every frame kept with no n */
  since(n) { return this.frames.filter(f => n == null || f.n > n).sort((a, b) => a.n - b.n); }
}

/** a stand-in round played offline (join's local): the welcome at once, start .5 s after ready(), time-up at the limit,
 *  the end after the grace; nothing is posted. With L.card (seconds) and join's card, the round opens with a card
 *  played as the harness plays one, all on E.Hub's own clock (step(now), from Session.tick: never a timer, so a virtual
 *  clock reaches each change on the same frame every run): the first card at ready(); stand-in seat i (1 to n - 1)
 *  ready L.readyAt[i] s after it (1 + 2i); this player's 'ready', and 'more' (10 s more, ready taken back; again, the
 *  ask taken back); paused while more than half ask; starting once the time is up or every seat is ready, the start
 *  .5 s later, then time-up and the end on the same clock. Each change, and each whole second of the countdown, is a
 *  card event */
function localClient(L, ms, later) {
  const H = { active: true, local: true }, on = {}, n = Math.max(1, Math.min(4, (L.players | 0) || 1)), mode = modeOf(L.mode) || 'parallel';
  const emit = (t, a) => { for (const f of (on[t] || []).slice()) f(...a); };
  const info = { me: 0, host: 0, isHost: true, mode, play: L.play || null, moment: L.moment || null, seed: (L.seed >>> 0) || 0, round: 1, limitMs: (finite(L.limit) ? L.limit : 300) * 1000, splash: true, local: true,
    players: Array.from({ length: n }, (_, i) => ({ id: i, name: 'P' + (i + 1), color: COLORS[i] })), limits: { maxBytes: 16384, ratePerS: mode === 'ghost' ? 30 : 60, burst: mode === 'ghost' ? 60 : 120, bytesPerS: 327680, byteBurst: 655360 } };
  let goAt = null, readied = false, over = false, cardOn = false, C = null;
  const grace = mode === 'moments' ? 2000 : 5000, cd = (finite(L.countdown) ? L.countdown : 3) * 1000;
  const end = () => { if (over) return; over = true; emit('end', [{ reason: 'finished', standings: [info.players.map(p => p.id)] }]); };
  // the card (C: its state while it plays, the round's times after it, all on ms()): what it shows, sent when it changed
  const readyAt = i => (L.readyAt && finite(L.readyAt[i]) ? L.readyAt[i] : 1 + 2 * i) * 1000;
  const drain = now => { if (!C.paused && C.startAt === null) C.left = Math.max(0, C.left - (now - C.tick)); C.tick = now; };
  const show = () => {
    C.paused = C.startAt === null && C.asking.size > n / 2;
    const e = { left: C.paused || C.startAt !== null ? null : C.left, paused: C.paused, starting: C.startAt !== null, ready: [...C.ready].sort((a, b) => a - b), asking: C.asking.size, asked: C.asking.has(0) };
    const id = JSON.stringify(Object.assign({}, e, { left: e.left === null ? null : Math.ceil(e.left / 1000) }));   // (whole seconds of left, as the harness counts them)
    if (id !== C.sent) { C.sent = id; emit('card', [e]); }
  };
  Object.assign(H, {
    connect: o => { cardOn = !!(o && o.card) && finite(L.card) && L.card > 0; return Promise.resolve(info); },
    ready() {
      if (readied) return; readied = true;
      if (cardOn) { const t = ms(); C = { at: t, tick: t, left: L.card * 1000, ready: new Set(), asking: new Set(), paused: false, startAt: null, upAt: null, endAt: null, sent: null }; show(); return; }
      later(() => { goAt = ms() + cd; emit('start', [{ in: cd }]); later(() => { if (!over) { emit('time-up', [{ graceMs: grace }]); later(end, grace); } }, cd + info.limitMs); }, 500);
    },
    /** the card's clock (cardOn alone): its countdown, the stand-ins' ready, the start, time-up and the end at now (ms) */
    step(now) {
      if (!C || over) return;
      if (C.startAt === null) {
        drain(now);
        for (let i = 1; i < n; i++) if (!C.ready.has(i) && now - C.at >= readyAt(i)) { C.ready.add(i); C.asking.delete(i); }
        if (C.left <= 0 || C.ready.size >= n) C.startAt = now + 500;
        show(); return;
      }
      if (goAt === null && now >= C.startAt) { goAt = now + cd; C.upAt = goAt + info.limitMs; emit('start', [{ in: cd }]); return; }
      if (goAt !== null && C.endAt === null && now >= C.upAt) { C.endAt = now + grace; emit('time-up', [{ graceMs: grace }]); return; }
      if (C.endAt !== null && now >= C.endAt) end();
    },
    time: () => goAt === null ? -Infinity : ms() - goAt,
    rng: label => E.rng(seedOf(label, info.seed)),
    on(t, f) { const l = on[t] || (on[t] = []); l.push(f); return () => { const i = l.indexOf(f); if (i >= 0) l.splice(i, 1); }; },
    send: () => !over, progress() {}, result() {}, finish() {}, fail() {},
    answer(w) {
      if (!C || C.startAt !== null || over) return;
      drain(ms());
      if (w === 'ready') { C.ready.add(0); C.asking.delete(0); }
      else if (C.asking.has(0)) C.asking.delete(0);
      else { C.asking.add(0); C.ready.delete(0); C.left += 10000; }   // (a new ask: 10 s more, as the harness gives)
      show();
    }
  });
  return H;
}

/** a game's place in a 52in1 session (E.Hub.join makes it: the manual above); inert outside one */
class Session {
  /** (E.Hub.join(o) makes one: o its options, client the hub's or a local round's, or none: inert) */
  constructor(o, client) {
    /** o: join's options; active: in a session or a local round; local: a local round; info: the welcome as it came;
     *  mode, play, moment, attempt, round, me, host, isHost, server, seed: the welcome's; players: [{ id, name, color,
     *  left }] (left: null, or the leave's reason); limit: seconds of play the round may last; limits: the sizes and
     *  rates sends keep to; card: the last card state; timeUp: the grace (s) once time-up came, else 0; reported: a
     *  result or finish was sent; outcome: what it sent; ended: the end's reason; standings: the end's; stats: { sent,
     *  refused, bytes, late }; joined: a promise of the welcome's info, or null */
    this.o = Object.assign({ game: null, modes: null, seats: null, card: false, moreKeys: [], ready: false, score: null, final: null, state: null, world: null,
      rate: 30, track: null, lockAfterResult: false, stopOnEnd: true, keepPause: false, local: null, client: null, now: null, timer: true }, o);
    this.active = false; this.local = false; this.info = null; this.mode = null; this.play = null; this.moment = null; this.attempt = 1; this.round = 0;
    this.me = null; this.host = null; this.isHost = false; this.server = false; this.seed = 0; this.players = []; this.limit = 0; this.limits = null;
    this.card = null; this.timeUp = 0; this.reported = false; this.outcome = null; this.ended = null; this.standings = null;
    this.stats = { sent: 0, refused: 0, bytes: 0, late: 0 };
    this._c = null; this._phase = 'off'; this._h = {}; this._q = {}; this._tracks = new Map(); this._ticked = -Infinity; this._progAt = -Infinity; this._last = null;
    this._n = 0; this._pace = null; this._rate = 0; this._bucket = null; this._ride = []; this._out = []; this._held = new Set(); this._timer = null;
    this.joined = Promise.resolve(null);
    if (client) this._open(client);
  }
  /** 'off' (no session) | 'joining' | 'card' | 'countdown' | 'play' | 'grace' | 'over' */
  get phase() { return this._phase === 'countdown' && this.now >= 0 ? 'play' : this._phase; }
  /** seconds of play on the hub's clock: < 0 in the 3-2-1, -Infinity before start */
  get now() { const c = this._c; return c && c.time ? c.time() / 1000 : -Infinity; }
  /** play has begun and the round is not over (phase play or grace) */
  get playing() { const p = this.phase; return p === 'play' || p === 'grace'; }
  _ms() { return this.o.now ? this.o.now() : typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now(); }
  _later(fn, ms) { return typeof setTimeout === 'function' ? setTimeout(fn, ms) : null; }
  _open(c) {
    const o = this.o, g = o.game;
    this._c = c; this.active = true; this.local = !!c.local; this._phase = 'joining';
    // the hub's clock never waits for one copy: a frame of the harness loses focus all the time
    if (g && !o.keepPause) { this._kept = { live: g.live, pause: g.o.autoPause }; g.live = true; g.o.autoPause = false; }
    // every handler at once, so nothing waits in the client
    c.on('start', e => this._start(e)); c.on('message', (d, from) => this._receive(d, from)); c.on('leave', e => this._leave(e));
    c.on('time-up', e => this._timeUp(e)); c.on('end', e => this._end(e)); c.on('card', e => this._card(e));
    if (g) g.hook('input', () => this.tick());
    this._arm();
    this.joined = Promise.resolve(EARLY && EARLY.client === c ? EARLY.reply : c.connect(hello(o))).then(info => this._welcome(info));
  }
  // the fallback tick: whenever no step ticked for 40 ms (a boot, a stall, a hidden page, no game)
  _arm() {
    if (this.o.timer === false || this._timer || typeof setTimeout !== 'function') return;
    const loop = () => { this._timer = null; if (!this.active || this._phase === 'over') return; if (this._ms() - this._ticked >= 40) this.tick(); this._timer = setTimeout(loop, 50); };
    this._timer = setTimeout(loop, 50);
  }
  _welcome(info) {
    if (!info) {   // no hub after all: play alone
      this.active = false; this._phase = 'off';
      const g = this.o.game, k = this._kept; if (g && k) { g.live = k.live; g.o.autoPause = k.pause; }
      if (this._timer !== null && typeof clearTimeout === 'function') clearTimeout(this._timer); this._timer = null;
      return null;
    }
    this.info = info; this.mode = modeOf(info.mode) || info.mode || null; this.play = info.play || null; this.moment = info.moment || null;
    this.attempt = info.attempt || 1; this.round = info.round || 0; this.me = info.me; this.host = info.host; this.isHost = info.me === info.host;
    this.server = info.server === true; this.seed = info.seed >>> 0; this.limit = (finite(info.limitMs) ? info.limitMs : 0) / 1000;
    this.players = (info.players || []).map(p => ({ id: p.id, name: String(p.name == null ? '' : p.name), color: p.color, left: null }));
    const L = this.limits = {}, W = info.limits || {};
    for (const k in LIMITS) L[k] = Number(W[k]) > 0 ? Number(W[k]) : LIMITS[k];
    this._bucket = { tokens: L.burst, bytes: L.byteBurst, at: this._ms() };   // both start full at the welcome, as the client's and the bridge's do
    if (this.mode === 'ghost' || this.mode === 'shared-world') {
      // the hub asks for 30 a second (README, Between messages): a lower rate is raised to it; a shared world keeps room
      // for one-offs (on a hub too old to send its limits, which asked for no rate, 10 of the client's 20)
      let want = finite(this.o.rate) && this.o.rate > 0 ? this.o.rate : 30;
      if (want < 30) { E.warn('hub-rate', 'E.Hub: the hub asks for 30 frames a second; rate ' + want + ' was raised to 30'); want = 30; }
      const R = L.ratePerS; this._rate = Math.min(want, this.mode === 'ghost' ? R : Math.max(R / 2, R - 10));
      this._pace = new Pace(this._rate, Math.floor(L.burst / 2));
    }
    if ((this.mode === 'parallel' || this.mode === 'ghost') && typeof this.o.score !== 'function') E.warn('hub-score', 'E.Hub: no score() in ' + this.mode + ': the hub\'s scoreboard is told 0 each second (it asks for progress)');
    if (this._phase === 'joining') this._phase = 'card';
    if (this._wantReady) this._sendReady(); else if (this.o.ready) this._readyNext = true;
    return info;
  }
  _sendReady() { if (this._readied) return; this._readied = true; this._wantReady = false; this._c.ready(); }
  /** this copy has loaded: once, with no key; before the welcome it waits for it. false outside a session */
  ready() {
    if (!this.active || this._readied || this.ended) return false;
    if (!this.info) this._wantReady = true; else this._sendReady();
    return true;
  }
  /** on the game's own card (join's card: true), from its first card event until start: 'ready' or 'more' (asked again,
   *  more takes it back); false otherwise, and always on a server (it has no player to answer for) */
  answer(what) {
    if (!this.active || this.server || !this.o.card || !this.card || this._phase !== 'card' || (what !== 'ready' && what !== 'more')) return false;
    this._c.answer(what); return true;
  }
  _card(e) { if (this.ended) return; this.card = e; this._emit('card', e); }
  _start(e) {
    if (this.ended) return;
    this._phase = 'countdown'; this._wantReady = false;
    if (this._pace) this._pace.reset();
    this._emit('start', e);
    this._sync(); this._stream(this._ms());   // the stream's epoch: ghosts are there at GO
  }
  _sync() { if (this._phase === 'countdown' && this.now >= 0) { this._phase = 'play'; this._emit('play'); } }
  _leave(e) {
    const p = this.players.find(q => q.id === e.id);
    if (p && !p.left) p.left = e.reason || 'left';
    this._tracks.delete(e.id); this._emit('leave', { id: e.id, reason: e.reason });
  }
  _timeUp(e) {
    if (this.ended) return;
    this._sync(); this.timeUp = (e && finite(e.graceMs) ? e.graceMs : 5000) / 1000; this._phase = 'grace';
    this._emit('time-up', e);
    if (!this.reported) this._final('time-up');   // in the same task as the hub's time-up: no frame needed
  }
  // the outcome at time-up when the game sent none: final(why), else the default, which always goes
  _final(why) {
    let out = null;
    if (this.o.final) try { out = this.o.final(why); } catch (e) { this._oops('final', e); out = null; }
    if (this.mode === 'shared-world') { if (this.isHost && !(out && this.finish(out))) this.finish({ standings: [this._present()] }); return; }
    if (out && this.result(out)) return;
    this.result(this.mode === 'moments' ? { won: false } : { score: this._score() });
  }
  _score() {
    let v = null; if (typeof this.o.score === 'function') try { v = this.o.score(); } catch (e) { this._oops('score', e); }
    v = v && typeof v === 'object' ? v.score : v;
    return finite(v) ? v : finite(this._last) ? this._last : 0;
  }
  _end(e) {
    if (this._phase === 'over') return;
    this._phase = 'over'; this.ended = (e && e.reason) || 'void'; this.standings = (e && e.standings) || null;
    this._emit('end', { reason: this.ended, standings: this.standings });
    if (this._timer !== null && typeof clearTimeout === 'function') clearTimeout(this._timer); this._timer = null; this._ride = []; this._out = [];
    const g = this.o.game; if (!g) return;
    try { g.audio.stopMusic(0); g.audio.mute(true); } catch (x) { this._oops('end', x); }
    for (const I of g.players) { I.stopRumble(); I.clear(); }
    if (this.o.stopOnEnd !== false) {
      g.stop();
      // a boot still running (no scene yet) starts the loop as it ends, and game.booted settles after that: stopped again
      if (!g.sceneName && g.booted && typeof g.booted.then === 'function') g.booted.then(() => g.stop(), () => {});
    }
  }
  _present() { return this.players.filter(p => !p.left).map(p => p.id); }
  _locked() {
    const p = this.phase;
    return p === 'joining' || p === 'card' || p === 'countdown' || p === 'over' || (this.o.lockAfterResult && this.reported);
  }
  /** one step of the session: the clock, ready, progress, frames, the input lock. join's game ticks it every step
   *  (game.hook('input')), and a 50 ms timer when none did for 40 ms; a page with no game may call it each frame */
  tick() {
    if (!this.active) return;
    const t = this._ms(), g = this.o.game; this._ticked = t;
    if (g) {
      if (this.o.card && this.card && this._phase === 'card') {   // the card's answers: a key's edge
        const H = g.input.held, was = this._held, edge = c => H.has(c) && !was.has(c);
        if (READY_KEYS.some(edge)) this.answer('ready'); else if (MORE_KEYS.concat(this.o.moreKeys || []).some(edge)) this.answer('more');
        this._held = new Set(H);
      }
      // presses dropped, held keys stay held; after the end (a loop left running: stopOnEnd false) every key let go too
      if (this._locked()) for (const I of g.players) { if (this._phase === 'over') I.clear(); else I.consumeAll(); }
    }
    if (this._phase === 'over' || this._phase === 'joining') return;
    if (this._readyNext) { this._readyNext = false; this.ready(); }
    if (this.local && this._c.step) this._c.step(t);   // (a local round's card, start, time-up and end: on this clock)
    this._sync(); this._progress(t); this._stream(t); this._flush(t);
  }
  _progress(t) {
    const m = this.mode;
    if ((m !== 'parallel' && m !== 'ghost') || this._phase !== 'play' || this.reported || this.timeUp || t - this._progAt < 1000) return;
    this._progAt = t;
    let v = 0; if (typeof this.o.score === 'function') try { v = this.o.score(); } catch (e) { this._oops('score', e); v = null; }   // (none: 0, the hub's check asks every copy for progress)
    const score = v && typeof v === 'object' ? v.score : v; if (!finite(score)) return;
    this._last = score; const p = { score };
    if (v && typeof v === 'object' && v.label != null) p.label = String(v.label).slice(0, LABEL);
    this._c.progress(p);
  }
  // the bucket as the client and the hub's bridge see it, refilled to t (ms)
  _fill(t) { const B = this._bucket, L = this.limits, s = Math.max(0, t - B.at) / 1000; B.tokens = Math.min(L.burst, B.tokens + s * L.ratePerS); B.bytes = Math.min(L.byteBurst, B.bytes + s * L.bytesPerS); B.at = t; return B; }
  _take(size, t) { const B = this._fill(t); if (B.tokens < 1 || B.bytes < size) return false; B.tokens -= 1; B.bytes -= size; return true; }
  _post(msg, size, to, reliable, t) {
    if (!this._take(size, t)) { this.stats.refused++; return false; }
    if (!this._c.send(msg, to === null ? { reliable } : { to, reliable })) { this.stats.refused++; return false; }
    this.stats.sent++; this.stats.bytes += size; return true;
  }
  // the frames owed now (ghost: every copy's state; shared world: the host's world to all, each other copy's state to the
  // host), from start until the end. A ghost's one-offs ride in them, in order, as many as the frame has room for (at
  // most 8; one always fits, send() sees to that): b.bytes leaves them room, a state that takes it anyway lets the last
  // wait for the next frame, and the first goes in a beat. Never a frame over maxBytes: the client would refuse it
  _stream(t) {
    const P = this._pace, ph = this._phase;
    if (!P || !(ph === 'countdown' || ph === 'play' || ph === 'grace')) return;
    const owed = P.due(t / 1000); if (!owed) return;
    const o = this.o, ghost = this.mode === 'ghost', L = this.limits, max = L.maxBytes, fits = s => s > 0 && s <= max, sz = v => (text(v) || '').length;
    const fn = ghost ? o.state : this.isHost ? o.world || (this.server ? null : o.state) : o.state, to = !ghost && !this.isHost ? this.host : null;
    for (let k = 0; k < owed; k++) {
      const n = ++this._n, T = Math.round(this.now * 1000), f = { h: 's', t: T, n }, head = sz(f);
      let e = null, ride = 0;   // the bytes the ride adds: ,"e":[ and ] (7) with the first entry, a comma with each next
      if (ghost) for (const r of this._ride) { const add = r.size + (e ? 1 : 7); if ((e && e.length >= RIDE) || head + ride + add > max) break; (e || (e = [])).push(r); ride += add; }
      if (e) this._ride.splice(0, e.length);
      // The packet includes the frame's own JSON and the five characters ,"d": before the state. A ghost with
      // one-offs aboard travels reliably, with room for them to the full message size.
      const room = Math.min(e ? max : Math.min(max, PACKET), Math.floor(this._fill(t).bytes / (owed - k)));
      const b = { bytes: Math.max(0, room - head - 5 - ride), n, t: this.now };
      let d = null; if (fn) try { d = fn(b); } catch (x) { this._oops('state', x); }
      if (d != null) f.d = d;
      if (e) f.e = e.map(r => r.x);
      let size = e ? sz(f) : bytes(text(f) || '');
      if (!fits(size) && 'd' in f && !fits(sz({ h: 's', t: T, n, d }))) {   // the state alone is over (or not JSON): a beat
        delete f.d; size = sz(f);
        if (!this._big) { this._big = true; E.warn('hub-big', 'E.Hub: a frame over ' + max + ' bytes (or not JSON) went as a beat'); }
      }
      while (!fits(size) && e && e.length > 1) { this._ride.unshift(e.pop()); f.e = e.map(r => r.x); size = sz(f); }   // the last wait for the next frame
      if (!fits(size) && e) { delete f.d; size = sz(f); }   // the state and the first one-off are over together: the one-off goes in a beat
      if (!e && size > PACKET) {
        if (!this._packets) { this._packets = true; E.warn('hub-packet', 'E.Hub: an unreliable frame of ' + size + ' bytes would travel as several packets: sent as a beat. Keep state and world within b.bytes'); }
        delete f.d; size = head;
      }
      if (!fits(size)) { this.stats.refused++; continue; }   // (a guard: a one-off of send()'s size fits in a beat)
      if (!this._post(f, size, to, !!e, t) && e) this._ride.unshift(...e);
    }
  }
  // a shared world's one-offs waiting for room: each goes once the bucket keeps the stream's next second in reserve
  _flush(t) {
    while (this._out.length && this._spare(this._out[0][1], t)) { const [m, size, to, rel] = this._out.shift(); this._post(m, size, to, rel, t); }
  }
  _spare(size, t) { const B = this._fill(t); return B.tokens - 1 >= this._rate && B.bytes >= size; }
  /** ghost and shared world: data (JSON, within the hub's size) to every other copy, or o.to's; o.reliable (true) false
   *  for data that may be lost (a shared world's: one packet including the envelope). A ghost's rides in this copy's next frame; a shared world's goes at once when the bucket
   *  keeps the stream's next second, else waits in order (64 at most). The receiver's 'message' gets the data alone */
  send(data, o = {}) {
    const m = this.mode;
    if (!this.active || !this.info || this.ended) return false;
    if (m !== 'ghost' && m !== 'shared-world') { E.warn('hub-send', 'E.Hub: send is for ghost and shared world; in ' + m + ' the copies send nothing'); return false; }
    const d = plain(data), size = (text(data) || '').length;
    if (d === undefined || size > this.limits.maxBytes - 64) { E.warn('hub-size', 'E.Hub: send takes JSON of at most ' + (this.limits.maxBytes - 64) + ' bytes'); return false; }
    const to = o.to == null ? null : o.to;
    if (to !== null && (to === this.me || !Number.isInteger(to) || (to !== this.host && !this.players.some(p => p.id === to)))) return false;
    // (a ghost's entry [to, data] is the data and 7 bytes at most: in a beat beside a frame's head of 50 or less, within maxBytes)
    if (m === 'ghost') { if (this._ride.length >= ONE_OFFS) return false; const x = [to, d]; this._ride.push({ x, size: text(x).length }); return true; }
    const msg = { h: 'm', d }, t = this._ms(), rel = o.reliable !== false, mine = rel ? (text(msg) || '').length : bytes(text(msg));
    if (!rel && mine > PACKET) { E.warn('hub-size', 'E.Hub: an unreliable message must fit in one packet of ' + PACKET + ' bytes'); return false; }
    if (!this._out.length && this._spare(mine, t)) return this._post(msg, mine, to, rel, t);
    if (this._out.length >= ONE_OFFS) return false;
    this._out.push([msg, mine, to, rel]); return true;
  }
  _receive(d, from) {
    if (this.ended) return;
    if (d && typeof d === 'object' && d.h === 's') {   // a frame: its state to the sender's Track, its one-offs to 'message'
      const t = finite(d.t) ? d.t / 1000 : null;
      if (t !== null && d.d !== undefined) {
        const tr = this.track(from), was = tr && tr.last, now = this.now;
        if (tr && tr.push(t, d.d, finite(now) ? now : t, d.n) && was && t < was.t) this.stats.late++;
        this._emit('frame', d.d, from, t, d.n);
      }
      if (Array.isArray(d.e)) for (const x of d.e.slice(0, RIDE)) if (Array.isArray(x) && (x[0] === null || x[0] === this.me)) this._emit('message', x[1], from);
      return;
    }
    this._emit('message', d && typeof d === 'object' && d.h === 'm' ? d.d : d, from);
  }
  /** this copy's result, once: parallel and ghost { time (s, more than 0: lower wins) | score (higher wins), stats,
   *  awards }; moments { won (omit for Most), score, target, label, time (defaults to now) }. false before start, after one, in a shared world, or with no
   *  time or score */
  result(r) {
    if (!this.active || !this.info || this.ended || this.reported || !r || typeof r !== 'object') return false;
    const m = this.mode, f = {};
    if (m === 'shared-world') return this._no('result', 'a shared world\'s host calls finish, not result');
    if (this._phase === 'card') return this._no('early', 'result before start');
    if (m === 'moments') {
      if (r.won !== undefined || !finite(r.score)) f.won = !!r.won;
      f.time = Math.round(Math.max(0, finite(r.time) ? r.time : this.now) * 1000);
      if (finite(r.score)) f.score = r.score;
      if (finite(r.target) && r.target > 0) f.target = r.target;
      if (typeof r.label === 'string') f.label = r.label.slice(0, LABEL);
    }
    else {
      if (finite(r.time) && r.time > 0) f.time = r.time * 1000;   // (a time of 0 or less is no time: the score goes alone)
      if (finite(r.score)) f.score = r.score;
      if (!('time' in f) && !('score' in f)) return this._no('none', 'result needs a time over 0 or a score');
    }
    for (const k of ['stats', 'awards']) if (r[k] !== undefined) { const v = plain(r[k]); if (v !== undefined) f[k] = v; }
    this.reported = true; this.outcome = Object.assign({ type: 'result' }, f); this._c.result(f); return true;
  }
  /** the host's (or server's) outcome in a shared world, once play has begun: { standings: [[ids tied], ...] best first,
   *  scores, won, stats, awards }. Standings are made whole: unknown and repeated ids dropped, every player still here
   *  who is left out placed last. false otherwise */
  finish(r) {
    if (!this.active || !this.info || this.ended || this.reported || !r || typeof r !== 'object' || !this.isHost) return false;
    if (this.mode !== 'shared-world') return this._no('finish', 'finish is a shared world\'s: parallel, ghost and moments call result');
    if (!(this.now >= 0)) return this._no('early', 'finish before play');
    const ids = this.players.map(p => p.id), seen = new Set(), st = [];
    for (const g of Array.isArray(r.standings) ? r.standings : []) {
      const k = (Array.isArray(g) ? g : [g]).filter(id => Number.isInteger(id) && ids.includes(id) && !seen.has(id));
      k.forEach(id => seen.add(id)); if (k.length) st.push(k);
    }
    const miss = this._present().filter(id => !seen.has(id)); if (miss.length) st.push(miss);
    const f = { standings: st };
    if (typeof r.won === 'boolean') f.won = r.won;
    for (const k of ['scores', 'stats', 'awards']) if (r[k] !== undefined) { const v = plain(r[k]); if (v !== undefined) f[k] = v; }
    this.reported = true; this.outcome = Object.assign({ type: 'finish' }, f); this._c.finish(f); return true;
  }
  _no(key, why) { E.warn('hub-' + key, 'E.Hub: ' + why); return false; }
  /** ghost and shared world, each frame: where this copy draws a player, in world units, after any easing. Only the
   *  harness listens. A server has no picture and an older client has no drawn */
  drawn(id, x, y, z) {
    if (this.active && !this.ended && !this.server && (this.mode === 'ghost' || this.mode === 'shared-world') && this._c.drawn) this._c.drawn(id, x, y, z);
  }
  /** a copy's Track (another player's frames, or a shared world's host's), made on first use; null for this copy, a
   *  player gone or none */
  track(id) {
    let tr = this._tracks.get(id); if (tr) return tr;
    const p = this.players.find(q => q.id === id);
    if (id === this.me || id == null || (p ? p.left : id !== this.host)) return null;
    tr = new Track(Object.assign({ delay: .1, area: 'a', angles: ['f', 'braceDir', 'hitFrom', 'joltFrom', 'startleFrom', 'guardHitFrom'], snap: 64 }, this.o.track)); this._tracks.set(id, tr); return tr;
  }
  /** the other players' frames as drawn now (each Track's view), those whose area is `area` (any, when it is
   *  undefined) and heard from in the last 3 s: [{ id, name, color, s, age }] (age: seconds since their last frame) */
  others(area) {
    const out = [], now = this.now; if (!finite(now)) return out;
    for (const p of this.players) {
      const tr = p.id !== this.me && !p.left && this._tracks.get(p.id); if (!tr || !tr.frames.length) continue;
      const age = Math.max(0, now - tr.heard); if (age > SILENT) continue;
      const s = tr.view(now), K = tr.o.area;
      if (area !== undefined && K && s[K] !== area) continue;
      out.push({ id: p.id, name: p.name, color: p.color, s, age });
    }
    return out;
  }
  /** AIHub.rng(label): numbers from the round's seed, the same on every copy whenever drawn */
  rng(label) { return Hub.rng(label, this.seed); }
  /** the seed of AIHub.rng(label), for a game's own stream */
  seedOf(label) { return seedOf(label, this.seed); }
  /** card, start, play (S.now crosses 0), message (data, from), frame (s, from, t, n), leave ({ id, reason }), time-up
   *  ({ graceMs }), end ({ reason, standings }): fn's off; any other name goes to AIHub.on (a newer hub's events). What
   *  came before a handler attached is kept and delivered in order, what comes meanwhile after it (as the client does) */
  on(ev, fn) {
    if (typeof fn !== 'function') return () => {};
    if (!EVENTS.includes(ev)) return this._c && this._c.on ? this._c.on(ev, fn) : () => {};
    const L = this._h[ev] || (this._h[ev] = []), Q = this._q[ev]; L.push(fn);
    if (Q && !Q.flushing) {   // drained on the next task, oldest first; it stays the queue until it is empty
      Q.flushing = true;
      const run = () => { while (Q.length) { if (!L.length) { Q.flushing = false; return; } this._deliver(ev, Q.shift()); } if (this._q[ev] === Q) delete this._q[ev]; };
      if (this._later(run, 0) === null) run();
    }
    return () => { const i = L.indexOf(fn); if (i >= 0) L.splice(i, 1); };
  }
  _emit(ev, ...a) {
    const L = this._h[ev], Q = this._q[ev];
    if (!L || !L.length || Q) { const q = Q || (this._q[ev] = []); if (q.length < 256) q.push(a); return; }
    this._deliver(ev, a);
  }
  _deliver(ev, a) { for (const fn of (this._h[ev] || []).slice()) this._call(fn, ev, a); }
  _call(fn, ev, a) { try { fn(...a); } catch (e) { this._oops(ev, e); } }
  _oops(where, e) { const g = this.o.game; if (g && g.fail) g.fail('E.Hub ' + where, e); else E.warn('hub-' + where, 'E.Hub: ' + where + ': ' + ((e && e.message) || e)); }
  /** the game cannot run here (no WebGL, a failed load): AIHub.fail(why), and the hub skips it */
  fail(why) { if (this.active && this._c && this._c.fail) this._c.fail(String(why == null ? 'error' : why)); }
}

let ONE = null, EARLY = null;
/** E.Hub: 52in1 sessions (the manual above): preconnect(o), join(o), rng(label, seed), seedOf(label, seed), Pace, Track; active (a
 *  getter: the hub's client is in a session now, false again once it stood alone) and session (the page's Session, or
 *  null before join) */
const Hub = {
  /** Send the hello with the same modes, seats and card as join, ahead of the game's boot. True once on a live
   *  52in1 page. The client keeps the welcome and queued messages. No session, input or ready until join. */
  preconnect(o = {}) {
    const client = ROOT.AIHub;
    if (ONE || EARLY || !client || !client.active || typeof client.connect !== 'function') return false;
    EARLY = { client, reply: client.connect(hello(o)) }; return true;
  },
  /** the page's Session, at once (one a page: a second call returns the first and warns); outside a session (no client,
   *  or an inactive one) and with no o.local it is inert. Call it at load, before the game's boot */
  join(o = {}) {
    if (ONE) { E.warn('hub-join', 'E.Hub.join: one join a page; this is the first one\'s Session'); return ONE; }
    const c = o.client || ROOT.AIHub, ms = () => o.now ? o.now() : typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now();
    ONE = new Session(o, c && c.active ? c : o.local ? localClient(o.local, ms, (fn, t) => typeof setTimeout === 'function' ? setTimeout(fn, t) : null) : null);
    return ONE;
  },
  /** AIHub.rng(label)'s numbers for that seed, in or out of a session: E.rng(E.Hub.seedOf(label, seed)) */
  rng(label, seed = 0) { return E.rng(seedOf(label, seed)); },
  /** (seed ^ fnv1a(label)) >>> 0: the seed of rng(label, seed), for a game's own stream */
  seedOf(label, seed = 0) { return seedOf(label, seed); },
  /** the number of UTF-8 bytes in a string of JSON, for a frame's b.bytes */
  bytes: bytes,
  /** new E.Hub.Pace(perS = 30, cap = 30): messages owed on a clock (pace.due(t), pace.reset()) */
  Pace: Pace,
  /** new E.Hub.Track(o): a remote thing's frames, drawn a little behind (track.push(t, s, at, n), at(t), view(now), since(n), lag, last) */
  Track: Track
};
Object.defineProperty(Hub, 'active', { get() { const c = ROOT.AIHub; return !!(c && c.active); } });
Object.defineProperty(Hub, 'session', { get() { return ONE; } });
E.Hub = Hub;
})(typeof My3D2dge !== 'undefined' ? My3D2dge : undefined);
