/*!
my-3D2dge module HUB-WORLD v0.187.0: one world for up to four players over a 52in1 session: the host's copy runs it, every other shows and plays it
https://github.com/michaelcrosato/my-3d2dge (MIT License)
Loads after engine/my-3d2dge.js. Needs: hub.

A shared world (co-op, versus) on E.Hub: the host (or a server with no player) steps the world; the others send their
player's input, predict him, and draw the rest a little behind. Inert outside a shared world. Times are seconds.
- const W = E.HubWorld.join(S, { game, kinds, input, avatar, places }), S from E.Hub.join({ game, world: b => W.world(b),
  state: b => W.state(b) }). With no game, call W.tick(dt) each step, after S.tick().
- kinds: { name: {...} }, the same on every copy. list() -> the game's own live array; id(o): an id of the game's own (a
  player's things: his), else numbered; skip(o): scenery, never counted.
  The host's: pack(o) -> its record, a flat JSON array or object (no key i), small enough to fit in one packet with its
  id, kind and the frame's header. Sent when it changes, twice more, then each refresh (1); born(o) -> what makes it
  (null: not sent); why(o): its death's data; prio(o) (1): its weight when a frame is full; first: true: before the
  others, save one record past stale (.25 s), the longest waiting.
  A client's: make(id, data) -> o; apply(o, rec, dt, rate): the record as it was at W.now (lerp, angles: its fields that
  move; area: one never slid across; rate(k): k's change a second); gone(o, why); held(o): in the player's own hand, its
  records wait (1 s at most); local(o): keep it, though the world has none.
- input: { actions: ['jump', ...] (30), of() -> the input to read (game.input), extra() -> more (an aim), steady }.
  W.input(id) reads as game.input does (pressed, buffered, down, move ...): on the host any player's, each press once, its
  extra from another copy (check it; {} until he is in this place); on a client its own player's. steady: play the
  guest's frames at their original spacing, even through several steps in one paint. With an avatar it is on
  by default, buffering up to the view lag plus one stream frame. Without one it is off. Set false for immediate delivery.
- avatar: { kind, get() -> o, at(rec) -> [x, y], put(o, x, y), snap(o), loose(o) }: a client's own predicted thing,
  its id S.me, moved by what it is off the host's (put: within its walls); draw it W.offset() off, gliding.
  loose: in a leap: none. W.moved(dx, dy, age): the host's shove.
- places: true: every copy builds the same place; the host then calls W.declare(label, data), a client on 'epoch' builds
  and calls W.adopt(): the lists number alike, in order; what stood is never sent.
- W.event(type, data, { to }): the host's, once, in order, at its time. W.send(data): a client's, to the host. W.on(name,
  fn): epoch ({ label, data }), event (type, data), message (data, from), leave ({ id }), fault (where, error).
- W.active, host, server, client, now (the time a client draws), stats; W.get(kind, id), idOf(o), known(o), ref(o),
  deref(v); E.HubWorld.plain(v, W.ref): v as JSON, things as refs.

```js hubworld
const E = My3D2dge, game = new E.Game({ headless: true }), dots = [{ id: 0, x: 100, y: 100 }], sparks = [];
const S = E.Hub.join({ game, modes: 'shared-world', ready: true, world: b => W.world(b), state: b => W.state(b) });
const W = E.HubWorld.join(S, { game, kinds: {
  dot: { list: () => dots, id: d => d.id, pack: d => [d.x, d.y], lerp: [0, 1], apply: (d, r) => { [d.x, d.y] = r; } },
  spark: { list: () => sparks, born: s => [s.x, s.y], make: (id, [x, y]) => ({ x, y, t: 0 }) } },
  input: { actions: ['left', 'right', 'up', 'down', 'jump'], of: () => game.input },
  avatar: { kind: 'dot', get: () => dots.find(d => d.id === S.me) } });
S.joined.then(i => { if (i) dots.splice(0, 1, ...i.players.map(p => ({ id: p.id, x: 100 + 20 * p.id, y: 100 }))); });
W.on('leave', e => { if (W.host) dots.splice(dots.findIndex(d => d.id === e.id), 1); });
const walk = (d, I, dt) => {
  const m = I.move(); d.x += m[0] * 60 * dt; d.y += m[1] * 60 * dt;
  if (I.pressed('jump')) sparks.push({ x: d.x, y: d.y, t: 0 });      // (a client's own is swept: the host's comes)
};
game.start({ update(dt) {
  if (S.active && !S.playing) return;
  for (const d of dots) if (!S.active || W.host || d.id === S.me) walk(d, W.input(d.id) || game.input, dt);
  for (const s of sparks.slice()) if ((s.t += dt) > 1 && !W.client) sparks.splice(sparks.indexOf(s), 1);
  W.apply(dt); W.sweep(); W.correct(dt);                             // a client's: nothing on a host, or alone
}, draw() {} });
game.input.hold('right'); game.advance(1); game.input.tap('jump'); game.advance(.1);
if (W.active || Math.abs(dots[0].x - 166) > 1 || sparks.length !== 1 || W.offset()[0] !== 0) throw new Error('alone');
```
Rules: a client decides nothing: no damage, score or pick-up; W.sweep() takes back what it spawns. The world waits for
S.playing and for no player (no pause, slow motion or menu stops it). Only the host calls S.finish.
*/
(function (E) {
'use strict';
if (!E || !E.Hub) throw new Error('my-3D2dge module HUB-WORLD: load engine/my-3d2dge.js and engine/modules/hub.js first');

/* =============================================================================
 * HUB-WORLD  a shared world over E.Hub. Records (each thing's state as it stands, whole) go in the 30 unreliable frames a
 *   second, so a lost one only waits for the next that carries its thing; births, deaths, events and places go in
 *   reliable batches, 15 a second at most, stamped, and a client applies them at their own time on its view clock.
 *   Nothing is acknowledged but each client's last input, with how long ago it was applied: that says what to compare the
 *   host's place for his avatar with.
 *   World frame:  { w: epoch, k: { pid: [n, ms] }, r: { kind: [[id, ...rec] | { i: id, ...rec }] } }
 *   Event batch:  { w, s: serial, e: [[ms, 'b', kind, id, data] | [ms, 'x', kind, id, why] | [ms, 'g', type, data] |
 *                 [ms, 'w', label, data]] } (ms null: before the start); one item over 15,000 characters in parts,
 *                 { w, s, c: [part, parts], x: its text }
 *   Input frame:  { w: the place it is from, i: held bits, p: [press counts there, mod 256], ...extra }; a client's
 *                 one-off: { w, s, m: data }
 * ========================================================================== */
const FRAME = 1 / 30, AHEAD = .2, EASE = .1, SNAP = 64;   // the stream's step; carried on past the newest; a jump drawn away over; past it, none
const DEAD = 3, SETTLE = 5, LOG = 1.5;                    // the avatar: an error under it is left, the median of so many taken, its places kept (s)
const SILENT = .5, HOLD = 1, ORPHAN = 1, HIDDEN = .2;     // a quiet player's keys let go; held and unborn records wait; a host with no step for so long is hidden
const MOMENT = .005;                                      // two stamps this near are one moment's (frames owed in one tick, a birth and its record)
const BATCH = 15000, SOON = 8192, PART = 7000, SEEN = 256, ACTS = 30, MOST_WAIT = 90;
const finite = v => typeof v === 'number' && isFinite(v);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
// A paint can cost several steps. Absorb ordinary jitter at a tenth of a step. Below the rate
// the simulation can keep up with, gain the excess over two stream frames gradually. Only a
// real gap between ticks calls for an immediate cut, never the sum of many small delays.
function streamTime(at, dt, now, want, resumed) {
  if (resumed || !finite(at) || now < 0) return want;
  const next = at + dt, late = Math.max(0, want - next - 2 * FRAME);
  const gain = Math.min(3, .1 + late / (2 * FRAME));
  return Math.min(now, clamp(want, next - dt * .1, next + dt * gain));
}
const text = v => { try { return JSON.stringify(v); } catch (e) { return undefined; } };
const own = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
const thing = v => v !== null && typeof v === 'object';
const idOk = id => Number.isInteger(id) || (typeof id === 'string' && id.length > 0 && id.length <= 64);
const wrapAng = a => ((a + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
const median = v => { const s = v.slice().sort((a, b) => a - b), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };

/* a player's input as the world reads it (W.input(id)): fed the frames' held bits and press counts, then stepped once an
 * update as the engine's Input is: pressed for the step, buffered until consumed or its window passes, and a tap that came
 * and went between two frames down for the step it is pressed. n: the newest frame's number (null before one), extra: its
 * extras; the world's own: at (its time when that frame was applied), frames (those waiting for the next step), heard and
 * heardAt (when one last came: the hub's clock, the world's), bits (what is held), place (the one it plays in), feed and
 * step. A frame sent from another place, its copy not here yet, is as no input */
class NetInput {
  constructor(actions) {
    this.actions = actions; this.n = null; this.extra = {}; this.clock = 0; this.at = 0; this.frames = []; this.heard = -Infinity; this.heardAt = 0; this.bits = 0; this.place = 0;
    this._i = new Map(actions.map((a, i) => [a, i])); this._counts = actions.map(() => 0); this._due = actions.map(() => 0);
    this._down = new Set(); this._up = new Set(); this._now = new Set(); this._off = new Set(); this._pt = {}; this._used = {}; this._rk = {};
  }
  feed(n, s, at, place) {
    const { w, i: bits, p, ...extra } = s, here = (w || 0) === place;
    this.n = n; this.at = at; this.bits = here && Number.isInteger(bits) && bits >= 0 ? bits : 0; this.extra = here ? extra : {};
    if (!here) return;
    if (this.place !== place) { this.place = place; this._counts.fill(0); this._due.fill(0); }   // (each place's presses are counted from 0)
    if (Array.isArray(p)) this.actions.forEach((a, i) => { if (Number.isInteger(p[i])) { this._due[i] += (p[i] - this._counts[i]) & 255; this._counts[i] = p[i] & 255; } });   // (a lost frame's presses are in the next one's counts)
  }
  step(dt) {
    this.clock += dt; this._off.clear(); this._now.clear();
    const now = new Set();
    this.actions.forEach((a, i) => {
      if (this._due[i] > 0) { this._due[i]--; this._now.add(a); this._pt[a] = this.clock; this._used[a] = false; this._rk[a] = -1; }
      if (this._now.has(a) || Math.floor(this.bits / 2 ** i) % 2) now.add(a);
    });
    this._up = new Set([...this._down].filter(a => !now.has(a))); this._down = now;
  }
  _has(a) { if (!this._i.has(a)) E.warn('hub-world-action-' + a, 'E.HubWorld: the action "' + a + '" is not among join\'s input.actions: ' + this.actions.join(', ')); return !this._off.has(a); }
  down(a) { return this._has(a) && this._down.has(a); }
  pressed(a) { return this._has(a) && this._now.has(a); }
  released(a) { return this._up.has(a); }
  buffered(a, win = .15) { return this._has(a) && this._pt[a] !== undefined && !this._used[a] && this.clock - this._pt[a] <= win; }
  consume(a) { this._used[a] = true; }
  repeat(a, delay = .3, rate = .08) {
    if (this.pressed(a)) return true;
    if (!this.down(a) || this._pt[a] === undefined) return false;
    const t = this.clock - this._pt[a]; if (t < delay) return false;
    const k = Math.floor((t - delay) / rate); if (k === this._rk[a]) return false;
    this._rk[a] = k; return true;
  }
  // from left, right, up and down when join's actions name them (a stick's is the game's to send: extra)
  move() { const d = a => this._i.has(a) && this.down(a) ? 1 : 0, x = d('right') - d('left'), y = d('down') - d('up'), k = x && y ? Math.SQRT1_2 : 1; return [x * k, y * k]; }
  press(a) { const i = this._i.get(a); if (i !== undefined) this._due[i]++; }
  suppress(a) { this.consume(a); this._off.add(a); }
  consumeAll() { for (const a of this.actions) this._used[a] = true; this._now.clear(); this._due.fill(0); }
  clear() { this.consumeAll(); this.bits = 0; this._down.clear(); this._up.clear(); this._pt = {}; }
  label() { return ''; }
  rumble() {}
  stopRumble() {}
}

/** one world for every player of a 52in1 shared-world round (the manual above; E.HubWorld.join makes it) */
class HubWorld {
  /** the page's world on S, an E.Hub session: E.HubWorld.join(S, { game, kinds, input, avatar, places, frame, most, tail,
   *  stale, delay }); frame (1,150): the bytes a world frame fills, most (2,300) what it may reach for records that
   *  waited longer than stale (.25 s), both capped by the room in one packet (b.bytes); tail (2): how many more
   *  frames carry a record after its last change; delay (one stream frame with an avatar, .1 s otherwise):
   *  how far a client draws behind the host's lag. input.steady (true with an avatar): each frame of
   *  a player's is read as long after it was sent as nearly every one of his takes to come, so he moves there as he did
   *  on his own copy; avatar.loose(o): true while an action (a leap, a roll) has him: where he is then says when it
   *  began, no error of place, and what is left is mended after it */
  static join(S, o) { return new HubWorld(S, o); }
  /** v's JSON part, for a birth's or an event's data: numbers to a thousandth, functions and what is not finite left out
   *  (null in an array), depth 4, the first 64 of an array, 512 objects in all; ref(o) -> what stands for a thing (W.ref), or null */
  static plain(v, ref = null) {
    let left = 512;
    const go = (x, depth) => {
      if (x === null || typeof x === 'string' || typeof x === 'boolean') return x;
      if (typeof x === 'number') return isFinite(x) ? Math.round(x * 1000) / 1000 : undefined;
      if (typeof x !== 'object') return undefined;
      const r = ref ? ref(x) : null; if (r) return r;
      if (depth <= 0 || --left <= 0) return undefined;
      if (Array.isArray(x) || ArrayBuffer.isView(x)) return Array.prototype.slice.call(x, 0, 64).map(y => { const z = go(y, depth - 1); return z === undefined ? null : z; });
      const out = {}; for (const k of Object.keys(x)) { const z = go(x[k], depth - 1); if (z !== undefined) out[k] = z; }
      return out;
    };
    return go(v, 4);
  }
  /** (E.HubWorld.join(S, o) makes one) */
  constructor(S, o = {}) {
    /** S: the E.Hub session it plays on; o: join's options */
    this.S = S; this.o = Object.assign({ game: null, kinds: {}, input: null, avatar: null, places: false, frame: 1150, most: 2300, tail: 2, stale: .25, delay: o.avatar ? FRAME : .1 }, o);
    /** the place the world is in: 0 until the first declare (the host's) or adopt (a client's), then one more each */
    this.epoch = 0;
    /** the hub's time a client's view is at: behind S.now by the host's lag and delay, never running back (-Infinity
     *  before the host's first frame) */
    this.now = -Infinity;
    /** what it counted: frames (world frames, made or taken), records (sent or taken), births, deaths, events, messages;
     *  acks, error (the avatar's last one measured, px), corrections and snaps; wait (the longest a record waited for
     *  room, s); bad (what came that was no such message) and faults (the game's callbacks that threw) */
    this.stats = { frames: 0, records: 0, births: 0, deaths: 0, events: 0, messages: 0, acks: 0, error: 0, corrections: 0, snaps: 0, wait: 0, bad: 0, faults: 0 };
    this.ref = this.ref.bind(this);   // (handed to plain)
    const A = this.o.avatar, I = this.o.input;
    this._kinds = Object.keys(this.o.kinds).map(name => { const k = this.o.kinds[name], lerp = k.lerp || [], angles = k.angles || []; return { name, tag: E.Hub.bytes(text(name)) + 3, o: k, lerp, angles, keys: lerp.concat(angles.filter(a => !lerp.includes(a))), first: !!k.first || !!(A && A.kind === name), next: 1, ids: new Map(), things: new Map(), tracks: new Map() }; });
    if (I && I.actions.length > ACTS) E.warn('hub-world-actions', 'E.HubWorld: input.actions takes ' + ACTS + ' at most; the rest are left out');
    this._acts = I ? I.actions.slice(0, ACTS) : [];
    this._h = {}; this._hooked = this._hidden = this._driving = false; this._t = 0; this._ticked = -Infinity; this._inputs = new Map(); this._inbox = [];
    this._out = []; this._bytes = 0; this._serial = 0; this._frames = 0; this._flushed = 0;                                              // the host's batches
    this._ev = []; this._told = null; this._later = []; this._seen = new Map(); this._parts = new Map(); this._tidy = 0; this._br = null; this._brK = null;   // a client's view
    this._bits = 0; this._counts = this._acts.map(() => 0); this._was = this._acts.map(() => false); this._extra = {}; this._sent = [];           // its player's input
    this._log = []; this._acks = []; this._errs = []; this._place = null; this._off = [0, 0]; this._shoves = [];                       // its avatar
    this._rate = k => { const B = this._br; if (!B) return 0; const a = B[0][k], b = B[1][k]; return finite(a) && finite(b) ? (this._brK.angles.includes(k) ? wrapAng(b - a) : b - a) / B[2] : 0; };
    if (!S || !S.active) return;
    const g = this.o.game;
    S.on('frame', (s, from, t, n) => this._frame(s, from, t, n)); S.on('message', (d, from) => this._hear(d, from));
    S.on('leave', e => { this._inputs.delete(e.id); this._emit('leave', e); });
    if (g) { this._hooked = true; g.hook('input', dt => this._tick(dt)); }   // (after E.Hub's own, which joined first)
    if (g && typeof setTimeout === 'function') {   // (a hidden tab's frames stop, its timers do not)
      const loop = () => { if (S.ended || !S.active) return; this._wake(); setTimeout(loop, 250); }; setTimeout(loop, 250);
    }
  }
  /** true in a shared-world round: from the welcome to the end */
  get active() { const S = this.S; return !!(S && S.active && S.info && !S.ended && S.mode === 'shared-world'); }
  /** this copy runs the world (a server too) */
  get host() { return this.active && this.S.isHost; }
  /** this copy runs the world with no player of its own */
  get server() { return this.active && this.S.server; }
  /** this copy shows the host's world */
  get client() { return this.active && !this.S.isHost; }
  /** W.on(name, fn) -> off: epoch ({ label, data, epoch }: a client's, a new place to build and adopt), event (type, data),
   *  message (data, from: the host's, a client's W.send), leave ({ id, reason }), fault (where, error) */
  on(name, fn) { const L = this._h[name] || (this._h[name] = []); L.push(fn); return () => { const i = L.indexOf(fn); if (i >= 0) L.splice(i, 1); }; }
  _emit(name, ...a) { for (const fn of (this._h[name] || []).slice()) try { fn(...a); } catch (e) { if (name !== 'fault') this._fault("on '" + name + "'", e); } }
  _fault(where, e) { this.stats.faults++; E.warn('hub-world-' + where, 'E.HubWorld: ' + where + ': ' + ((e && e.message) || e)); this._emit('fault', where, e); }
  _call(K, name, ...a) { try { return K.o[name](...a); } catch (e) { this._fault(K.name + '.' + name, e); return undefined; } }
  _list(K) { const L = this._call(K, 'list'); return Array.isArray(L) ? L : []; }
  _kind(name) { return this._kinds.find(K => K.name === name) || null; }
  // the world is open: with places, once one is declared or adopted
  get _open() { return this.epoch > 0 || !this.o.places; }

  /* ---- each step ---- */
  /** one step's bookkeeping: the inputs applied, what is due sent, a client's view clock. game.hook runs it; with no
   *  game it is called each step, right after S.tick() */
  tick(dt) { if (!this._hooked) this._tick(dt); }
  _tick(dt) {
    if (!this.active) return;
    if (!this._driving) this._hidden = false;
    const S = this.S, now = S.now; this._resumed = now - this._ticked > HIDDEN; this._ticked = now;
    if (this._acts.length && !S.server) { this._sample(); const me = this._input(S.me); me.feed(me.n === null ? 0 : me.n + 1, this._said(this._bits), this._t, this.epoch); me.step(dt); }
    if (S.isHost) {
      for (const p of S.players) if (p.id !== S.me && !p.left) this._listen(this._input(p.id), now, dt);
      for (const [d, from] of this._inbox.splice(0)) { this.stats.messages++; this._emit('message', d, from); }
      if (this._out.length && (this._frames - this._flushed >= 2 || this._bytes >= SOON || !finite(now))) this._flush();
    } else {
      const tr = S.track(S.host);
      if (tr && tr.frames.length && finite(now)) {
        const want = now - Math.max(0, tr.viewLag) - this.o.delay;
        this.now = Math.max(this.now, streamTime(this.now, dt, now, want, this._resumed));
        // A guest can only send input for the new place after adopting it. If its declaration is next,
        // go straight to that cut, never past an older event or ahead of the host.
        const q = this._ev[0];
        if (this.o.avatar && this.epoch && !this._told && q && q.w > this.epoch && q.e[1] === 'w' && q.t <= now) this.now = Math.max(this.now, q.t);
      }
      this._run(true);
    }
    this._t += dt;   // (the world's time: what this step will have moved it by, when next it is read)
  }
  _input(id) { let I = this._inputs.get(id); if (!I) { this._inputs.set(id, I = new NetInput(this._acts)); I.id = id; I.through = -Infinity; } return I; }
  // a player's frames, each applied once in order of its number: one overtaken on the way is dropped (the next one's counts
  // had its presses); his keys let go once he is silent, by the hub's clock and the world's (a stall here is no silence of his)
  _listen(I, now, dt) {
    const q = this._ripe(I, now, dt).sort((a, b) => a.n - b.n);
    if (q.length) { I.heard = now; I.heardAt = this._t; }
    for (const f of q) if (I.n === null || f.n > I.n) I.feed(f.n, f.s, this._t, this.epoch);
    if (I.bits && now - I.heard > SILENT && this._t - I.heardAt > SILENT) I.bits = 0;
    I.step(dt);
  }
  // a player's frames that are due: all of them, or with input.steady those sent as long ago as nearly every one of his takes to
  // come, so the world moves him as his own copy did, a steady while later, whatever each took on its way
  _ripe(I, now, dt) {
    const input = this.o.input;
    if (!input || !(input.steady ?? this.o.avatar) || this._hidden) { I.through = -Infinity; return I.frames.splice(0); }
    const tr = this.S.track(I.id);
    // A burst of late packets stays in the lag sample for two seconds. A predicted player should
    // not keep paying for that whole burst once timely frames are coming again (Track.viewLag).
    const lag = tr ? Math.max(0, this.o.avatar ? Math.min(tr.lag, tr.viewLag + FRAME) : tr.lag) : 0;
    I.through = streamTime(I.through, dt, now, now - lag, this._resumed);
    const q = I.frames.filter(f => !(f.t > I.through)); I.frames = I.frames.filter(f => f.t > I.through); return q;
  }
  // a host no step has run on for a while is in a hidden tab: its world goes on from this timer and, so that it moves as
  // often as they come, from the others' frames
  _wake() {
    const g = this.o.game, now = this.S.now, gap = now - this._ticked;
    if (!this.host || this._driving || !finite(now)) return;
    if (!finite(this._ticked)) { this._ticked = now; return; }   // (hidden since before the start)
    if (gap < (this._hidden ? FRAME / 2 : HIDDEN)) return;
    this._hidden = this._driving = true;
    try { g.advance(Math.min(1, gap)); } catch (e) { this._fault('advance', e); } finally { this._driving = false; }
  }
  _frame(s, from, t, n) {
    if (!this.active) return;
    if (!thing(s) || Array.isArray(s)) { this.stats.bad++; return; }
    if (!this.S.isHost) { if (from === this.S.host) this._take(s, t); return; }
    if (from === this.S.me || !Number.isInteger(n) || !this.S.players.some(p => p.id === from && !p.left)) return;
    const q = this._input(from).frames; q.push({ n, s, t }); if (q.length > MOST_WAIT) q.shift();
    if (this._hidden) this._wake();
  }
  // a one-off: the host's batches to a client, a client's message to the host; one heard twice is dropped by its serial
  _hear(d, from) {
    if (!this.active || !thing(d) || !Number.isInteger(d.s)) return;   // (the game's own S.send: not this world's)
    const S = this.S, host = S.isHost;
    if (host ? !('m' in d) || !S.players.some(p => p.id === from) : from !== S.host || !Number.isInteger(d.w)) return;
    let seen = this._seen.get(from); if (!seen) this._seen.set(from, seen = new Set());
    if (seen.has(d.s)) return;
    seen.add(d.s); if (seen.size > SEEN) seen.delete(seen.values().next().value);
    if (host) this._inbox.push([d.m, from]);
    else if (Array.isArray(d.e)) this._batch(d.w, d.s, d.e);
    else if (Array.isArray(d.c) && typeof d.x === 'string') this._part(d);
    else this.stats.bad++;
  }

  /* ---- the host ---- */
  /** the host's world frame (E.Hub.join's world): { w, k, r }, the records that changed, by priority within the bytes b
   *  leaves; null when even the header has no room, or on any other copy */
  world(b = {}) {
    if (!this.host) return null;
    const t = finite(b.t) ? b.t : this.S.now, max = finite(b.bytes) ? b.bytes : 16000, o = this.o, k = {}, r = Object.create(null), first = [], due = [];
    for (const [id, I] of this._inputs) if (id !== this.S.me && I.n !== null) k[id] = [I.n, Math.round((this._t - I.at) * 1000)];
    const f = { w: this.epoch, k, r };
    let used = E.Hub.bytes(text(f)), comma = 0, oldest = null;
    if (used > max) return null;
    this._frames++; this.stats.frames++; if (!this._open) return f;
    // An input ack beside an older place would make a client correct its own hero to the wrong step.
    const miss = ({ K, T }) => { if (o.avatar && K.name === o.avatar.kind && own(k, T.id)) { delete k[T.id]; used = E.Hub.bytes(text(f)); } };
    // Pay for "kind":[] once, on putting its first record, not on looking at each candidate before the sort.
    const put = (d, limit) => {
      const { K, T, rec } = d, group = r[K.name], size = d.size + (group ? 1 : comma + K.tag);
      if (used + size > limit) return false;
      (group || (r[K.name] = [])).push(Array.isArray(rec) ? [T.id, ...rec] : Object.assign({}, rec, { i: T.id }));
      used += size; comma = 1; T.wait = 0; T.tail--; T.order = ++this.stats.records; this.stats.wait = Math.max(this.stats.wait, t - T.due); T.due = null; T.sent = t;
      return true;
    };
    for (const K of this._kinds) {
      this._scan(K);
      if (!K.o.pack) continue;
      for (const T of K.things.values()) {
        if (T.mute || t - T.sent < MOMENT) continue;   // (of the frames owed in one tick, the next carries what this one had no room for)
        const rec = this._call(K, 'pack', T.o), s = thing(rec) ? text(rec) : undefined; if (s === undefined) continue;
        if (s !== T.text) { T.text = s; T.tail = o.tail + 1; }
        if (T.tail <= 0 && t - T.sent < (K.o.refresh || 1)) continue;
        if (T.due === null) T.due = t;
        // The id costs its own JSON and a comma unless [] or {}; an object also takes "i":.
        const d = { K, T, rec, size: E.Hub.bytes(s) + T.idSize + (Array.isArray(rec) ? 0 : 4) + (s.length > 2 ? 1 : 0) };
        if (used + K.tag + d.size > max) { miss(d); E.warn('hub-record-' + K.name, 'E.HubWorld: a ' + K.name + ' record cannot fit in a packet by itself: shorten its pack'); continue; }
        if (t - T.due > o.stale && (!oldest || T.due < oldest.T.due)) oldest = d;
        if (K.first) first.push(d); else { const p = K.o.prio ? this._call(K, 'prio', T.o) : 1; T.wait += finite(p) && p > 0 ? p : 0; due.push(d); }
      }
    }
    // No bigger packet for a record forever too large to go behind all the players. Give the oldest one a turn.
    // If even the players cannot all go together, send those who missed a frame first next time. Break a tie
    // in the order they went last time, so the same seat is never the one always at the back.
    if (oldest) put(oldest, max);
    first.sort((a, b) => a.T.due - b.T.due || a.T.order - b.T.order);
    for (const d of first) if (d !== oldest && !put(d, max)) miss(d);
    due.sort((x, y) => y.T.wait - x.T.wait);
    const soft = Math.min(o.frame, max), hard = Math.min(Math.max(o.frame, o.most), max); let alone = !oldest || oldest.K.first;
    for (const d of due) {
      if (d !== oldest && put(d, t - d.T.due > o.stale ? (alone ? max : hard) : soft)) alone = false;
    }
    return f;
  }
  // a kind's list against what was known of it: a new object's birth, a missing one's death (an id the game uses again: both)
  _scan(K) {
    const here = new Set();
    for (const o of this._list(K).slice()) {
      if (!thing(o) || (K.o.skip && this._call(K, 'skip', o))) continue;
      let id = K.o.id ? this._call(K, 'id', o) : K.ids.get(o); if (K.o.id && !idOk(id)) continue;
      if (here.has(id)) { E.warn('hub-world-id-' + K.name, 'E.HubWorld: two things of the kind ' + K.name + ' have the id ' + id + '; the second is not sent'); continue; }
      const T = id === undefined ? null : K.things.get(id);
      if (T && T.o !== o) this._bury(K, T);
      if (!T || T.o !== o) id = this._enter(K, o, id, false);
      here.add(id);
    }
    for (const T of [...K.things.values()]) if (!here.has(T.id)) this._bury(K, T);
  }
  _enter(K, o, id, known) {
    if (id === undefined) id = K.next++;
    const T = { id, idSize: E.Hub.bytes(text(id)), o, text: null, tail: 0, sent: -Infinity, due: null, wait: 0, order: 0, mute: false }; K.things.set(id, T); K.ids.set(o, id);
    if (known) return id;
    const d = K.o.born ? this._call(K, 'born', o) : undefined;
    if (d === undefined || d === null) T.mute = !!K.o.born || !K.o.id;   // (a client could not make it: it is this copy's alone; one with an id of the game's own each copy has by itself)
    else if (this._say(null, 'b', K.name, id, d)) this.stats.births++; else T.mute = true;
    return id;
  }
  _bury(K, T) {
    K.things.delete(T.id); K.ids.delete(T.o); if (T.mute) return;
    const why = K.o.why ? this._call(K, 'why', T.o) : undefined;
    this._say(null, 'x', K.name, T.id, why === undefined ? null : why); this.stats.deaths++;
  }
  // an item for the next batch, as it stands now, stamped with the hub's time; false when it is not JSON
  _say(to, ...item) {
    const t = this.S.now, s = text([finite(t) ? Math.round(t * 1000) : null, ...item]);
    if (s === undefined) { this._fault('data of ' + item.slice(0, 2).join(' '), new Error('not JSON')); return false; }
    this._out.push({ w: this.epoch, to, s, part: 0 }); this._bytes += s.length; return true;
  }
  // what waits, in batches: one to everybody (and one to each player an event names) an epoch, under BATCH each; what E.Hub
  // has no room for now stays, in order
  _flush() {
    const S = this.S, Q = this._out; this._flushed = this._frames;
    while (Q.length) {
      const { w, to } = Q[0], rel = to === null ? {} : { to };
      if (to !== null && !S.players.some(p => p.id === to && !p.left)) { this._out = Q.filter(q => q.to !== to); this._bytes = this._out.reduce((n, q) => n + q.s.length, 0); return this._out.length ? this._flush() : undefined; }
      if (Q[0].s.length > BATCH) {   // one item over a message's size: its text in parts
        const q = Q[0], n = Math.ceil(q.s.length / PART);
        for (; q.part < n; q.part++) if (!S.send({ w, s: this._serial + 1, c: [q.part, n], x: q.s.slice(q.part * PART, (q.part + 1) * PART) }, rel)) return; else this._serial++;
        Q.shift(); this._bytes -= q.s.length; continue;
      }
      const go = []; let n = 0;
      for (const q of Q) { if (q.w !== w || q.to !== to) continue; if (n + q.s.length > BATCH) break; go.push(q); n += q.s.length + 1; }
      if (!S.send({ w, s: this._serial + 1, e: go.map(q => JSON.parse(q.s)) }, rel)) return;
      this._serial++; for (const q of go) { Q.splice(Q.indexOf(q), 1); this._bytes -= q.s.length; }
    }
  }
  /** the host is in a new place, as every copy will build it: the ids start again, each list numbered in its order as it
   *  stands now (nothing of it is sent), and the clients get 'epoch' ({ label, data, epoch }) at its time. false on any other
   *  copy and before the welcome */
  declare(label, data = null) {
    if (!this.host) return false;
    this.epoch++; this._number((K, o, id) => this._enter(K, o, id, true));
    return this._say(null, 'w', String(label), data === undefined ? null : data);
  }
  // a place begun: what was pressed and held in the last is none here, the lists numbered
  _number(enter) {
    this._counts.fill(0); for (const I of this._inputs.values()) { I.clear(); I.extra = {}; }
    for (const K of this._kinds) {
      K.next = 1; K.ids.clear(); K.things.clear(); K.tracks.clear();
      for (const o of this._list(K)) {
        if (!thing(o) || (K.o.skip && this._call(K, 'skip', o))) continue;
        const id = K.o.id ? this._call(K, 'id', o) : undefined; if (K.o.id && !idOk(id)) continue;
        enter(K, o, id);
      }
    }
  }
  /** the host's word to every client, or to one player: W.event(type, data, { to }): each gets 'event' (type, data) once, in
   *  order, when its view reaches the time it was said. false on any other copy, or when data is not JSON */
  event(type, data = null, { to = null } = {}) {
    if (!this.host || (to !== null && (to === this.S.me || !this.S.players.some(p => p.id === to && !p.left)))) return false;
    const ok = this._say(to, 'g', String(type), data === undefined ? null : data); if (ok) this.stats.events++;
    return ok;
  }
  /** a player's input, shaped as game.input: pressed, buffered(a, win), consume, down, released, repeat, move() (from left,
   *  right, up and down when the actions name them), suppress, consumeAll, press, clear; label() '', rumble() nothing; n
   *  (its newest frame's number, null before one) and extra (what its copy's extra() gave: check it). On the host every
   *  player's; on a client its own player's, else null */
  input(id) { return this.active && (id === this.S.me ? !this.S.server : this.S.isHost && this.S.players.some(p => p.id === id)) ? this._input(id) : null; }

  /* ---- a client ---- */
  // this copy's own player, read: the held bits, and a count more for each press (a pressed(a) that was not there before)
  _sample() {
    const I = this.o.input; let of = null, bits = 0;
    try {
      of = I.of();
      this._acts.forEach((a, i) => { const p = !!(of && of.pressed(a)); if (p && !this._was[i]) this._counts[i] = (this._counts[i] + 1) & 255; this._was[i] = p; if (of && of.down(a)) bits += 2 ** i; });
      this._bits = bits; const x = I.extra ? I.extra() : null; this._extra = thing(x) && !Array.isArray(x) ? x : {};
    } catch (e) { this._fault('input', e); }
  }
  // an input frame: the place it is from, the held bits, the presses counted there, the game's extras
  _said(bits) { return Object.assign({}, this._extra, { w: this.epoch, i: bits, p: this._counts.slice() }); }
  /** a client's input frame (E.Hub.join's state): { w, i, p, ...extra }; null on a host and outside a shared world */
  state(b = {}) {
    if (!this.client) return null;
    if (this._acts.length) this._sample();
    this._sent.push({ n: b.n, t: this._t }); if (this._sent.length > MOST_WAIT) this._sent.shift();
    return this._said(this.S.now - this._ticked > SILENT ? 0 : this._bits);   // (a hidden tab: no step reads the keys, so none is held)
  }
  /** a client's word to the host, reliable and in order: the host gets 'message' (data, from). false on a host, with no
   *  session, over 16 KB or with no room (64 waiting) */
  send(data) {
    if (!this.client || !this.S.send({ w: this.epoch, s: this._serial + 1, m: data === undefined ? null : data }, { to: this.S.host })) return false;
    this._serial++; this.stats.messages++; return true;
  }
  // a world frame: each record to its thing's track; one of a place not adopted yet waits for it
  _take(s, t) {
    if (!Number.isInteger(s.w) || !finite(t)) { this.stats.bad++; return; }
    if (s.w > this.epoch) { this._later.push([s, t]); if (this._later.length > MOST_WAIT) this._later.shift(); return; }
    if (s.w < this.epoch) return;
    this.stats.frames++;
    if (thing(s.r)) for (const name of Object.keys(s.r)) {
      const K = this._kind(name); if (!K || !Array.isArray(s.r[name])) { this.stats.bad++; continue; }
      for (const e of s.r[name]) this._record(K, e, t);
    }
    const k = thing(s.k) && own(s.k, this.S.me) ? s.k[this.S.me] : null, P = this._place;
    if (Array.isArray(k) && Number.isInteger(k[0]) && finite(k[1]) && P && t >= P.t) { this._acks.push({ n: k[0], ms: k[1], x: P.x, y: P.y }); if (this._acks.length > MOST_WAIT) this._acks.shift(); }
  }
  _record(K, e, t) {
    let id, r; if (Array.isArray(e)) { id = e[0]; r = e.slice(1); } else if (thing(e)) ({ i: id, ...r } = e);
    if (!idOk(id)) { this.stats.bad++; return; }
    this.stats.records++;
    const A = this.o.avatar;
    if (A && A.kind === K.name && id === this.S.me) {   // the avatar's: never applied, only compared (correct)
      let p = null; try { p = A.at ? A.at(r) : Array.isArray(r) ? r : [r.x, r.y]; } catch (x) { this._fault('avatar.at', x); }
      if (p && finite(p[0]) && finite(p[1]) && (!this._place || t >= this._place.t)) this._place = { x: p[0], y: p[1], t };
      return;
    }
    let tr = K.tracks.get(id); if (!tr) { if (K.tracks.size >= 4096) return; K.tracks.set(id, tr = { S: [], rev: 0, heard: 0 }); }
    const L = tr.S, same = (a, b) => K.keys.every(k => a[k] === b[k]); let i = L.length; tr.heard = this._t;
    while (i > 0 && L[i - 1].t > t) i--;
    if ((i > 0 && L[i - 1].t === t) || (i === 0 && L.length && L[0].t <= this.now)) return;   // (the same moment again, or one older than any drawn now)
    L.splice(i, 0, { t, r, rest: i > 0 && same(L[i - 1].r, r) }); if (L[i + 1]) L[i + 1].rest = same(r, L[i + 1].r);   // (rest: it had stopped there)
    if (L.length > MOST_WAIT) L.shift();
    tr.rev++;
  }
  _batch(w, s, items) {
    if (w < this.epoch) return;
    const Q = this._ev;
    items.forEach((e, i) => {
      const t = Array.isArray(e) ? (e[0] === null ? -Infinity : finite(e[0]) ? e[0] / 1000 - MOMENT : NaN) : NaN, op = Array.isArray(e) ? e[1] : '';
      if (Number.isNaN(t) || !['b', 'x', 'g', 'w'].includes(op)) { this.stats.bad++; return; }
      let j = Q.length; while (j > 0 && (Q[j - 1].w > w || (Q[j - 1].w === w && (Q[j - 1].t > t || (Q[j - 1].t === t && Q[j - 1].s > s))))) j--;
      Q.splice(j, 0, { w, s, t, e });
      if (op === 'x' && w === this.epoch) { const K = this._kind(e[2]), T = K && K.things.get(e[3]); if (T && t < T.end) T.end = t; }   // (its records from then on are another's, that took its id)
    });
  }
  _part(d) {
    const [i, n] = d.c, P = this._parts; if (!Number.isInteger(i) || !Number.isInteger(n) || i < 0 || i >= n || n > 1024) { this.stats.bad++; return; }
    const at = d.s - i, p = P.get(at) || { got: 0, x: [] }; P.set(at, p);
    if (p.x[i] === undefined) { p.x[i] = d.x; p.got++; }
    if (p.got < n) { if (P.size > 16) P.delete(P.keys().next().value); return; }
    P.delete(at); let e; try { e = JSON.parse(p.x.join('')); } catch (x) { this.stats.bad++; return; }
    this._batch(d.w, d.s, [e]);
  }
  // what is due at W.now, in order; a new place is told once, and what came after it waits for adopt. place: only up to a
  // new place (a tick's: the game may hold its world, and apply, until it is there)
  _run(place) {
    const Q = this._ev;
    if (place) { const q = this._told ? null : Q.find(x => x.w > this.epoch && x.e[1] === 'w'); if (!q || !(q.t <= this.now)) return; }
    while (Q.length && this.active) {
      const q = Q[0], e = q.e;
      if (q.w >= this.epoch && (!(q.t <= this.now) || (q.w > this.epoch && (this._told || e[1] !== 'w')))) return;
      Q.shift(); if (q.w < this.epoch) continue;
      if (q.w > this.epoch) { this._told = { w: q.w, t: q.t }; this._emit('epoch', { label: e[2], data: e[3] === undefined ? null : e[3], epoch: q.w }); if (place) return; continue; }
      if (e[1] === 'g') { this.stats.events++; this._emit('event', e[2], e[3] === undefined ? null : e[3]); continue; }
      if (e[1] === 'w') continue;
      const K = this._kind(e[2]); if (!K || !idOk(e[3])) { this.stats.bad++; continue; }
      if (e[1] === 'b') this._birth(K, e[3], e[4], q.t); else this._death(K, e[3], e[4], q.t);
    }
  }
  _thing(id, o, from) { return { id, o, from, end: Infinity, rev: -1, at: -Infinity, raw: null, out: null, br: null, off: null, held: null, waits: false, floor: -Infinity }; }
  _birth(K, id, data, t) {
    const was = K.things.get(id); if (was && was.o) this._death(K, id, 'replaced', t);
    const o = K.o.make ? this._call(K, 'make', id, data) : null, T = this._thing(id, thing(o) ? o : null, t), x = this._ev.find(q => q.w === this.epoch && q.e[1] === 'x' && q.e[2] === K.name && q.e[3] === id);
    if (x) T.end = x.t;
    K.things.set(id, T); this.stats.births++; if (!T.o) return;   // (made into nothing: its records and its death are passed over)
    K.ids.set(o, id); const L = this._list(K); if (!L.includes(o)) L.push(o); this._first(K, id, o, t);
  }
  // a thing as built, or as born, is its own first record: it goes from there to the one that comes, however late
  _first(K, id, o, t) {
    if (!K.keys.length || !K.o.pack || (this.o.avatar && this.o.avatar.kind === K.name && id === this.S.me)) return;
    const r = this._call(K, 'pack', o), tr = K.tracks.get(id), S = tr ? tr.S : []; if (!finite(t)) t = 0; if (!thing(r) || (S.length && S[0].t <= t)) return;
    S.unshift({ t, r, rest: false }); if (tr) tr.rev++; else K.tracks.set(id, { S, rev: 0, heard: this._t });
  }
  _death(K, id, why, t) {
    const T = K.things.get(id), tr = K.tracks.get(id), L = this._list(K); K.things.delete(id); this.stats.deaths++;
    if (tr) { tr.S = tr.S.filter(s => s.t >= t); tr.rev++; if (!tr.S.length) K.tracks.delete(id); }
    const o = K.o.id ? L.find(x => thing(x) && this._call(K, 'id', x) === id) : T && T.o; if (!o) return;
    K.ids.delete(o); const i = L.indexOf(o); if (i < 0) return;   // (this copy's own step ended it already)
    L.splice(i, 1); if (K.o.gone) this._call(K, 'gone', o, why);
  }
  /** a client, once the place 'epoch' named is built as the host built it: its lists numbered as the host's were, in their
   *  order, and what waited for it taken up. false when no place waits */
  adopt() {
    const told = this._told; if (!this.client || !told) return false;
    this.epoch = told.w; this._told = null; this._place = null; this._log.length = this._acks.length = this._errs.length = 0; this._off = [0, 0]; this._shoves.length = 0;
    this._number((K, o, id) => { if (K.o.local && !K.o.id && this._call(K, 'local', o)) return; if (id === undefined) id = K.next++; K.ids.set(o, id); K.things.set(id, this._thing(id, o, told.t)); this._first(K, id, o, told.t);
    });
    for (const q of this._ev) if (q.w === this.epoch && q.e[1] === 'x') { const K = this._kind(q.e[2]), T = K && K.things.get(q.e[3]); if (T && q.t < T.end) T.end = q.t; }
    for (const [s, t] of this._later.splice(0)) if (s.w >= this.epoch) this._take(s, t);
    return true;
  }
  /** a client's step, after its own hero's: what is due at W.now (births, deaths, events), then every thing's record as it
   *  was then, given to its kind's apply */
  apply(dt) {
    if (!this.client) return;
    this._run(false);
    if (!this._open || this._told) return;
    const A = this.o.avatar, me = this.S.me;
    for (const K of this._kinds) {
      if (K.o.id) for (const o of this._list(K)) {   // (an id of the game's own: whatever object has it now)
        const id = thing(o) ? this._call(K, 'id', o) : undefined; if (!idOk(id)) continue;
        const T = K.things.get(id); if (T) T.o = o; else K.things.set(id, this._thing(id, o, -Infinity));
      }
      if (K.o.apply) for (const T of [...K.things.values()]) if (T.o && !(A && A.kind === K.name && T.id === me)) this._show(K, T, dt);
    }
    if (this._t - this._tidy > ORPHAN) { this._tidy = this._t; for (const K of this._kinds) for (const [id, tr] of K.tracks) if (!(K.things.get(id) || {}).o && this._t - tr.heard > ORPHAN) K.tracks.delete(id); }
  }
  _show(K, T, dt) {
    const tr = K.tracks.get(T.id); if (!tr || !tr.S.length) return;
    const L = tr.S, held = !!(K.o.held && this._call(K, 'held', T.o));
    if (!held) T.held = null; else if (T.held === null) T.held = this._t;
    if (held && this._t - T.held < HOLD) { T.waits = true; return; }
    if (T.waits) { T.waits = false; T.floor = L[L.length - 1].t; T.raw = T.out = T.off = null; }   // (let go: from the newest on, never back to where the view is)
    const now = Math.max(this.now, T.floor);
    if (!T.out || now !== T.at || tr.rev !== T.rev) {
      // frames that came since may say it was elsewhere at the last time drawn (it had been carried on past the newest): what
      // they change is drawn away over EASE, field by field, but for a jump
      const was = T.raw && tr.rev !== T.rev ? this._at(K, L, T, T.at) : null, raw = this._at(K, L, T, now), area = K.o.area; if (!raw) return;
      const keep = Math.max(0, 1 - (now - T.at) / EASE);
      if (area !== undefined && T.raw && (raw[area] || 0) !== (T.raw[area] || 0)) T.off = null;
      else if (was) K.keys.forEach((k, i) => { const a = K.angles.includes(k), d = finite(T.raw[k]) && finite(was[k]) ? (a ? wrapAng(T.raw[k] - was[k]) : T.raw[k] - was[k]) : 0; if (Math.abs(d) > 1e-6 && (a || Math.abs(d) <= SNAP)) (T.off || (T.off = K.keys.map(() => 0)))[i] += d; });
      T.raw = raw; T.out = raw;
      if (T.off) {
        T.out = Array.isArray(raw) ? raw.slice() : Object.assign({}, raw); T.off = T.off.map(x => x * keep);
        K.keys.forEach((k, i) => { if (finite(raw[k])) T.out[k] = K.angles.includes(k) ? wrapAng(raw[k] + T.off[i]) : raw[k] + T.off[i]; });
        if (T.off.every(x => Math.abs(x) < 1e-3)) T.off = null;
      }
      T.at = now; T.rev = tr.rev; T.br = this._br;
      while (L.length > 2 && L[1].t <= now) L.shift();
    }
    this._br = T.br; this._brK = K; this._call(K, 'apply', T.o, T.out, dt, this._rate);
  }
  // a thing's record at a time: lerped between the two round it; one that had stopped stands until it set off for the record
  // that says it moved; past the newest it goes on as it was going for AHEAD. null before its first. (_br: what it moved between)
  _at(K, L, T, now) {
    this._br = null; let i = L.length; while (i > 0 && (L[i - 1].t > now || L[i - 1].t >= T.end)) i--;
    const a = L[i - 1]; if (!a || a.t < T.from) return null;
    const out = Array.isArray(a.r) ? a.r.slice() : Object.assign({}, a.r), G = K.o.area, b = L[i] && L[i].t < T.end ? L[i] : null, z = i > 1 && L[i - 2].t >= T.from ? L[i - 2] : null;
    const p = b ? a : z, q = b || a; if (!p || (G !== undefined && (p.r[G] || 0) !== (q.r[G] || 0)) || (!b && a.rest)) return out;
    // Take the real interval between two known records. When predicting past the last,
    // two sends bunched together after a slow paint still represent at least one stream step.
    const gap = q.t - p.t; let span = b ? gap : Math.max(gap, FRAME);
    if (p.rest && gap > 1.5 * FRAME) {   // (how long before that record it set off: as long as its next stretch says that took, a frame where it stood again at once or nothing says yet; past the newest, or where records come seldom, as long as one may have waited)
      const c = b && L[i + 1] && L[i + 1].t < T.end && (G === undefined || (L[i + 1].r[G] || 0) === (b.r[G] || 0)) ? L[i + 1] : null, far = (m, n) => Math.hypot(...K.lerp.map(k => finite(m.r[k]) && finite(n.r[k]) ? n.r[k] - m.r[k] : 0)), next = c ? far(q, c) : 0;
      span = next > 0 ? clamp(far(p, q) / next * (c.t - q.t), FRAME, gap) : b && !(c && c.t - q.t > 1.5 * FRAME) ? FRAME : Math.min(gap, this.o.stale);
    }
    const u = b ? (now - (q.t - span)) / span : 1 + Math.min(now - q.t, AHEAD) / span;
    if (u <= 0) return out;
    if (b || now <= a.t + AHEAD) this._br = [p.r, q.r, span];
    for (const k of K.keys) { const x = p.r[k], y = q.r[k]; if (finite(x) && finite(y)) out[k] = K.angles.includes(k) ? wrapAng(x + wrapAng(y - x) * u) : x + (y - x) * u; }
    return out;
  }
  /** a client, after apply: what its own step added to the lists and the world knows nothing of is taken out again, its
   *  kind's gone(o, 'swept') told; scenery (skip) and what local(o) keeps stay. How many went */
  sweep() {
    if (!this.client || !this._open || this._told) return 0;
    let n = 0;
    for (const K of this._kinds) {
      const L = this._list(K);
      for (const o of L.slice()) {
        if (!thing(o) || (K.o.id ? idOk(this._call(K, 'id', o)) : K.ids.has(o)) || (K.o.skip && this._call(K, 'skip', o)) || (K.o.local && this._call(K, 'local', o))) continue;
        const i = L.indexOf(o); if (i < 0) continue;
        L.splice(i, 1); n++; if (K.o.gone) this._call(K, 'gone', o, 'swept');
      }
    }
    return n;
  }
  /** a client, last in its step: the host's place for the avatar against where this copy had it at the same moment of its
   *  input. The median of the last few errors (the way's jitter is no error) over 3 px goes on its x, y at once and on every
   *  place kept, so it is never measured twice; past 64 px, or while avatar.snap(o), the newest one as it is */
  correct(dt) {
    const A = this.o.avatar; if (!this.client || !A) return;
    const keep = Math.max(0, 1 - dt / EASE), acks = this._acks.splice(0), L = this._log, R = this._errs; this._off = this._off.map(v => Math.abs(v * keep) < 1e-3 ? 0 : v * keep);
    let o = null, snap = false, loose = false, e = null; try { o = A.get(); snap = !!(o && A.snap && A.snap(o)); loose = !!(o && A.loose && A.loose(o)); } catch (x) { this._fault('avatar', x); }
    if (!thing(o) || !finite(o.x) || !finite(o.y)) { L.length = R.length = 0; this._off = [0, 0]; return; }
    L.push({ t: this._t, x: o.x, y: o.y, loose }); while (L[0].t < this._t - LOG) L.shift();
    for (const k of acks) {
      const f = this._sent.find(x => x.n === k.n), p = f && this._logged(f.t + k.ms / 1000); if (!p || p[2]) continue;   // (p[2]: an action carried it then, avatar.loose)
      e = [k.x - p[0], k.y - p[1]]; R.push(e); if (R.length > SETTLE) R.shift();
      this.stats.acks++; this.stats.error = Math.hypot(e[0], e[1]);
    }
    if (!e) return;
    const jump = snap || Math.hypot(e[0], e[1]) > SNAP;
    if (!jump) { if (R.length < 3) return; e = [median(R.map(x => x[0])), median(R.map(x => x[1]))]; }
    if (Math.hypot(e[0], e[1]) < DEAD) return;
    const x0 = o.x, y0 = o.y; try { if (A.put) A.put(o, x0 + e[0], y0 + e[1]); else { o.x += e[0]; o.y += e[1]; } } catch (x) { this._fault('avatar.put', x); }
    e = [o.x - x0, o.y - y0]; if (!finite(e[0]) || !finite(e[1])) { o.x = x0; o.y = y0; return; }   // (what the game's own walls let it go: that is what is mended, kept and drawn away)
    if (!e[0] && !e[1]) return; for (const p of L) { p.x += e[0]; p.y += e[1]; }
    if (jump) { R.length = 0; this._off = [0, 0]; this.stats.snaps++; } else { this._errs = R.map(x => [x[0] - e[0], x[1] - e[1]]); this._off = [this._off[0] - e[0], this._off[1] - e[1]]; this.stats.corrections++; }
  }
  /** a client's: the host has shoved the avatar by [dx, dy] (a blow's: so told by the game), over so many seconds, from age
   *  seconds ago. It is there at once (avatar.put), as it is on the host by now, its places since then with it, so it is no
   *  error; and it is drawn going there, slowing down, from now on (W.offset()) */
  moved(dx, dy, age = 0, over = .25) {
    const A = this.o.avatar, o = this.client && A && A.get(), ease = u => { const v = clamp(u, 0, 1); return v * (2 - v); }; if (!thing(o) || !finite(dx) || !finite(dy)) return;
    const x = o.x, y = o.y; if (A.put) A.put(o, x + dx, y + dy); else { o.x += dx; o.y += dy; } const X = o.x - x, Y = o.y - y, from = this._t - age;
    for (const p of this._log) if (p.t > from) { const k = ease((p.t - from) / over); p.x += X * k; p.y += Y * k; }
    this._shoves.push({ x: X, y: Y, t: this._t, over }); if (this._shoves.length > 8) this._shoves.shift();
  }
  // where the avatar was at a time of the world's on this copy
  _logged(t) {
    const L = this._log; let i = L.length - 1; if (!(t >= L[0].t - 1e-6) || t > L[i].t + FRAME) return null;
    while (i > 0 && L[i].t > t) i--;
    const a = L[i], b = L[i + 1]; if (!b) return [a.x, a.y, a.loose];
    const u = clamp((t - a.t) / (b.t - a.t), 0, 1); return [a.x + (b.x - a.x) * u, a.y + (b.y - a.y) * u, a.loose || b.loose];
  }
  /** [dx, dy]: added to the avatar where it is drawn (and to what follows it), so a correction glides in .1 s; [0, 0] on
   *  any other copy */
  offset() {
    let [x, y] = this._off; for (const s of this._shoves) { const u = Math.max(0, 1 - (this._t - s.t) / s.over); x -= s.x * u * u; y -= s.y * u * u; } return [x, y];
  }

  /* ---- things by name ---- */
  _find(o) {
    const fresh = this.host && this._open;   // (a host's thing made this step is counted in as it is named, its birth said before what names it)
    if (thing(o)) for (const K of this._kinds) {
      let id = K.o.id ? undefined : K.ids.get(o);
      if (id === undefined && (K.o.id || fresh) && this._list(K).includes(o)) id = K.o.id ? this._call(K, 'id', o) : K.o.skip && this._call(K, 'skip', o) ? undefined : this._enter(K, o, undefined, false);
      if (idOk(id) && !(K.things.get(id) || {}).mute) return [K.name, id];
    }
    return null;
  }
  /** the thing of a kind with that id, or null */
  get(kind, id) {
    const K = this._kind(kind), T = K && K.things.get(id); if (!K) return null;
    if (K.o.id) return this._list(K).find(o => thing(o) && this._call(K, 'id', o) === id) || null;
    return (T && T.o) || null;
  }
  /** a thing's id in the world (in the first kind whose list has it), or null when the world does not know it */
  idOf(o) { const f = this._find(o); return f ? f[1] : null; }
  /** whether the world knows it: on a client, false for what its own step just made */
  known(o) { return this._find(o) !== null; }
  /** what stands for a thing in an event's or a birth's data: { '@': [kind, id] }, the same thing on every copy through
   *  deref; null for what the world does not know (made to be handed on: E.HubWorld.plain(v, W.ref)) */
  ref(o) { const f = this._find(o); return f ? { '@': f } : null; }
  /** v with every ref in it turned back into this copy's thing (null when it is gone) */
  deref(v) {
    if (!thing(v)) return v;
    if (Array.isArray(v)) return v.map(x => this.deref(x));
    const r = v['@']; if (Array.isArray(r)) return this.get(r[0], r[1]);
    const out = {}; for (const k of Object.keys(v)) out[k] = this.deref(v[k]);
    return out;
  }
}
E.HubWorld = HubWorld;
})(typeof My3D2dge !== 'undefined' ? My3D2dge : undefined);
