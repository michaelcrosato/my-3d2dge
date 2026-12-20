/**
 * bridge.js — the hub's end of one game frame in a session.
 *
 * A game speaks the AI Hub Session Protocol over postMessage (lib/hub/README.md).
 * The bridge checks every message, enforces the limits, and routes it: control
 * messages (hello, ready, result, finish, error) to whoever coordinates the
 * round (lib/hub/round.js), game traffic straight to the other players, and a
 * game's answers on its own card to the page that holds it. What
 * comes back from the network is checked again before it reaches the game
 * (the sender, the size, and each player's rate, with room for the network
 * bunching their sends up: INBOUND), and anything from another round is
 * dropped, so a slow packet can never land in the next game. In a round of moments each moment is a frame of its own,
 * with a bridge of its own (`step`): its messages to the coordinator carry the
 * step, and the coordinator's for another step are dropped. A round can change
 * hands (the session's host left, and the next one carries it on): `follow()`
 * points the bridge at its new coordinator, and says again what the old one
 * may never have passed on.
 *
 * The network is anything with `send(toKey, envelope, {reliable})`: the
 * simulated one below (harness, tests), a BroadcastChannel between tabs, or a
 * WebRTC mesh. Envelopes:
 *   {k:'c', r, m}       to the coordinator: a message from this game
 *   {k:'h', r, m}       from the coordinator: welcome, start, leave, time-up, end
 *   {k:'g', r, f, d}    game traffic from player id f
 *   {k:'p', r, f, d}    player id f's progress, {score, label}, for the scoreboard
 */

/**
 * What a game sends within (lib/hub/README.md, `send()` and `message`). The owner's standard of 2026-11-30: at most
 * 60 messages a second, bursts of 120, and at most 320 KB a second with bursts of 640 KB (`bytesPerS`, `byteBurst`:
 * what 20 messages a second and bursts of 40 of 16 KB came to before, so the higher rate never lets a copy send more
 * than it could, nor less); and in a ghost race or a shared world, at least 30 a second while the round plays
 * (`leastPerS`, which the harness measures). A ghost race sends within GHOST's rate instead of these 60 (`rateFor`).
 * Clients from 1.3.0 take the size, the rate and the burst from the welcome; the bytes are the bridge's alone to hold
 * a copy to, and the least is the harness's to check.
 */
export const LIMITS = Object.freeze({
  maxBytes: 16_384,
  ratePerS: 60,
  burst: 120,
  bytesPerS: 327_680,
  byteBurst: 655_360,
  leastPerS: 30,
  queueMessages: 64,
  queueBytes: 262_144,
  /**
   * progress() reaches the hub about once a second. Two closer than this are a
   * report delivered late (a long task in the game) or a client misbehaving:
   * the later is dropped, and the next report, a second on, has the newest score.
   */
  progressMs: 250,
  label: 24,
});

/**
 * A ghost race's rate, the owner's of 2026-11-30: its copies only show each other's players, who touch nothing, so
 * 30 messages a second is the most a copy sends as well as the least, with bursts of 60. It keeps a full field of 25
 * racing through Ranked's relay (cloudflare/world/match.js) to about 750 messages a second in, inside what one match
 * takes. Every other mode sends within LIMITS' 60.
 */
export const GHOST = Object.freeze({ ratePerS: 30, burst: 60 });

/** The message rate and burst a copy sends within in `mode`: GHOST's in a ghost race, LIMITS' in any other. */
export const rateFor = (mode) => (mode === 'ghost' ? GHOST : LIMITS);

/**
 * What a game takes from each other player: twice the rate a game may send
 * at, and a burst of ten seconds of its sends, since a reliable link that
 * stalls a few seconds (an ICE restart) hands over all it held at once. Past
 * it, or over LIMITS.maxBytes, a message is dropped and counted.
 */
export const INBOUND = Object.freeze({
  ratePerS: LIMITS.ratePerS * 2,
  burst: LIMITS.burst + LIMITS.ratePerS * 10,
  // The same in bytes: a page that bypasses its bridge can push into another game no more than twice the most an
  // honest copy sends, with the same ten seconds of room; Ranked's relay holds a player to it too (world/match.js).
  bytesPerS: LIMITS.bytesPerS * 2,
  byteBurst: LIMITS.byteBurst + LIMITS.bytesPerS * 10,
});

/** INBOUND at a ghost race's rate: twice its 30 a second, and its burst plus ten seconds of its sends; the same bytes. */
export const GHOST_INBOUND = Object.freeze({
  ratePerS: GHOST.ratePerS * 2,
  burst: GHOST.burst + GHOST.ratePerS * 10,
  bytesPerS: INBOUND.bytesPerS,
  byteBurst: INBOUND.byteBurst,
});

/** What a game, or Ranked's relay, takes from each other player in `mode`: GHOST_INBOUND in a ghost race, else INBOUND. */
export const inboundFor = (mode) => (mode === 'ghost' ? GHOST_INBOUND : INBOUND);

/** The length of `data` as JSON, as a game's send is measured; Infinity for anything that is not JSON. */
function jsonLength(data) {
  try {
    return (JSON.stringify(data ?? null) ?? '').length;
  } catch {
    return Infinity;
  }
}

const FROM_GAME = new Set(['hello', 'ready', 'send', 'result', 'finish', 'error', 'progress', 'fullscreen', 'answer']);

/** A progress report, checked: a finite score and an optional short label. Null when it is not one. */
export function cleanProgress(p) {
  if (!p || typeof p !== 'object') return null;
  // A number, or text that is one: never null, '', true or [], which Number() would make 0 or 1.
  const score = typeof p.score === 'number' || (typeof p.score === 'string' && p.score.trim() !== '') ? Number(p.score) : NaN;
  if (!Number.isFinite(score)) return null;
  const label = typeof p.label === 'string' ? p.label.trim().slice(0, LIMITS.label) : '';
  return label ? { score, label } : { score };
}

/**
 * @param {object} o
 * @param {string} o.key              this player's key in the session
 * @param {number} o.round
 * @param {string} o.coordinator      key of whoever runs round.js
 * @param {(msg:object) => void} o.post            to the game frame
 * @param {{send:Function}} o.net
 * @param {{now:()=>number}} [o.clock]             the coordinator's time, as seen here
 * @param {(issue:{key:string, problem:string}) => void} [o.onIssue]
 * @param {(id:number, progress:{score:number, label?:string}) => void} [o.onProgress]   a player's
 *        progress, this one's included, for the hub's scoreboard; it never reaches the games
 * @param {(on:boolean) => void} [o.onFullscreen]   the game asked for fullscreen (or out of it): the
 *        hub's page takes it, so the hub's own cards stay over the game
 * @param {(what:'ready'|'more') => void} [o.onAnswer]   this player answered on the game's own card
 * @param {number|null} [o.step]     in a round of moments, the moment this frame plays (from 0)
 */
export function createBridge({ key, round, coordinator, post, net, clock = Date, onIssue = () => {}, onProgress = () => {}, onFullscreen = () => {}, onAnswer = () => {}, step = null }) {
  let welcomed = false;
  let ended = false;
  let started = false;
  let helloSent = false;
  let ownsCard = false;
  let readySent = false;
  /** The game's own card has been on screen (the page sent it a `card`): its answers count from then. */
  let cardShown = false;
  let me = null;
  let keys = [];
  const gone = new Set();
  /** The last hello and result this game sent, said again to a new coordinator (follow). */
  let lastHello = null;
  let lastResult = null;
  /** The coordinator's kind of message from a key that is not this round's coordinator: kept a moment, in case the round is changing hands. */
  const stray = [];
  // What the round said before this frame's game said hello: a frame still loading (about:blank, after a
  // reload whose page was sent the round again) would lose it, so it waits for the hello, in order.
  const waiting = [];
  // This frame's game, by a name of its own: a page that reloads its game says hello from a new one (round.js).
  const inst = Math.random().toString(36).slice(2, 10).padEnd(6, '0');
  const queue = [];
  let queuedBytes = 0;
  /** The rate this game sends within, and takes from each other player at: its mode's, from the welcome on. */
  let rate = LIMITS;
  let allowance = INBOUND;
  let tokens = LIMITS.burst;
  let byteTokens = LIMITS.byteBurst;
  let refilled = clock.now();
  let progressAt = -Infinity;
  const issues = [];
  const stats = { sent: 0, received: 0, bytesSent: 0, dropped: 0 };
  /** Each other player's bucket for the traffic they send this game (`allowance`), by player id. */
  const inbound = new Map();

  const toGame = (msg) => post({ aihub: 1, ...msg });
  const moment = Number.isInteger(step) ? step : null;
  const toHub = (m) => net.send(coordinator, { k: 'c', r: round, m: moment === null ? m : { ...m, step: moment } }, { reliable: true });
  const issue = (problem) => {
    const entry = { key, problem };
    issues.push(entry);
    onIssue(entry);
  };

  function fromGame(msg) {
    if (!msg || msg.aihub !== 1) return;
    if (!FROM_GAME.has(msg.type)) return issue(`unknown message type ${JSON.stringify(msg.type)}`);
    if (msg.type === 'fullscreen') return onFullscreen(msg.on === true);
    if (ended && msg.type !== 'error') return;
    switch (msg.type) {
      case 'hello':
        if (helloSent) return;
        helloSent = true;
        ownsCard = msg.card === true;
        lastHello = { type: 'hello', v: msg.v, client: String(msg.client || ''), mode: msg.mode ?? null, seats: msg.seats ?? null, card: ownsCard, inst };
        toHub(lastHello);
        for (const [from, env] of waiting.splice(0)) fromNet(from, env);
        return;
      case 'ready':
        if (!welcomed) return issue('ready before welcome');
        readySent = true;
        return toHub({ type: 'ready' });
      case 'answer':
        if (!ownsCard) return issue('answer without its own card: connect({ card: true })');
        // Until the first card, the last round's results, rating, guess and reveal are over the game: a press there is for them.
        if (!welcomed || started || !cardShown) return;
        if (msg.answer !== 'ready' && msg.answer !== 'more') return issue(`answer ${JSON.stringify(msg.answer)} is not ready or more`);
        return onAnswer(msg.answer);
      case 'result':
        if (!welcomed) return issue('result before welcome');
        // A challenge's result says whether its player reached the goal (won), the score that reaches it (target) and
        // what the score counts (label).
        lastResult = {
          type: 'result',
          time: msg.time,
          score: msg.score,
          target: msg.target,
          stats: msg.stats,
          awards: msg.awards,
          ...(typeof msg.won === 'boolean' ? { won: msg.won } : {}),
          ...(typeof msg.label === 'string' ? { label: msg.label } : {}),
        };
        return toHub(lastResult);
      case 'finish':
        if (!welcomed) return issue('finish before welcome');
        return toHub({ type: 'finish', standings: msg.standings, scores: msg.scores, won: msg.won, stats: msg.stats, awards: msg.awards });
      case 'error':
        return toHub({ type: 'error', message: String(msg.message || '').slice(0, 500), fatal: msg.fatal === true });
      case 'send':
        return sendGame(msg);
      case 'progress':
        return sendProgress(msg);
    }
  }

  /** Progress goes to this hub's scoreboard and to every other player's, never to a game. */
  function sendProgress(msg) {
    if (!welcomed) return issue('progress before welcome');
    const p = cleanProgress(msg);
    if (!p) return issue('progress needs a finite score');
    const now = clock.now();
    if (now - progressAt < LIMITS.progressMs) {
      stats.dropped++;
      return;
    }
    progressAt = now;
    onProgress(me, p);
    const envelope = { k: 'p', r: round, f: me, d: p };
    for (const target of keys.filter((k, id) => id !== me && !gone.has(id))) net.send(target, envelope, { reliable: false });
  }

  function sendGame(msg) {
    if (!welcomed) return issue('send before welcome');
    let text;
    try {
      text = JSON.stringify(msg.data);
    } catch {
      return issue('send: data is not JSON');
    }
    if (text === undefined) return issue('send: no data');
    if (text.length > LIMITS.maxBytes) {
      stats.dropped++;
      return issue(`send: ${text.length} bytes is over the ${LIMITS.maxBytes}-byte limit`);
    }
    const now = clock.now();
    const elapsed = Math.max(0, now - refilled) / 1000;
    tokens = Math.min(rate.burst, tokens + elapsed * rate.ratePerS);
    byteTokens = Math.min(LIMITS.byteBurst, byteTokens + elapsed * LIMITS.bytesPerS);
    refilled = now;
    if (tokens < 1) {
      stats.dropped++;
      return issue(`send: over ${rate.ratePerS} messages a second`);
    }
    if (byteTokens < text.length) {
      stats.dropped++;
      return issue(`send: over ${LIMITS.bytesPerS} bytes a second`);
    }
    tokens -= 1;
    byteTokens -= text.length;
    let targets;
    if (msg.to === undefined || msg.to === null) {
      targets = keys.filter((k, id) => id !== me && !gone.has(id));
    } else {
      if (!Number.isInteger(msg.to) || msg.to < 0 || msg.to >= keys.length || msg.to === me) {
        return issue(`send: no player ${JSON.stringify(msg.to)} to send to`);
      }
      if (gone.has(msg.to)) return;
      targets = [keys[msg.to]];
    }
    const reliable = msg.reliable !== false;
    const envelope = { k: 'g', r: round, f: me, d: JSON.parse(text) };
    for (const target of targets) net.send(target, envelope, { reliable });
    stats.sent++;
    stats.bytesSent += text.length;
  }

  /** Whether player `id` may hand this game one more message of `size` bytes now (`allowance`), and if so, spent. */
  function takes(id, size) {
    const now = clock.now();
    const b = inbound.get(id) ?? { tokens: allowance.burst, bytes: allowance.byteBurst, at: now };
    const elapsed = Math.max(0, now - b.at) / 1000;
    b.tokens = Math.min(allowance.burst, b.tokens + elapsed * allowance.ratePerS);
    b.bytes = Math.min(allowance.byteBurst, b.bytes + elapsed * allowance.bytesPerS);
    b.at = now;
    inbound.set(id, b);
    if (b.tokens < 1 || b.bytes < size) return false;
    b.tokens -= 1;
    b.bytes -= size;
    return true;
  }

  function deliverGame(fromKey, env) {
    if (ended || gone.has(env.f)) return;
    if (keys[env.f] !== fromKey) return issue(`traffic from ${fromKey} claims to be player ${env.f}`);
    // The limits a game sends within, again on the way in: a page that floods the others' games is not passed on.
    const size = jsonLength(env.d);
    if (size > LIMITS.maxBytes || !takes(env.f, size)) {
      stats.dropped++;
      return;
    }
    stats.received++;
    toGame({ type: 'message', from: env.f, data: env.d });
  }

  function fromNet(fromKey, env) {
    if (!env || env.r !== round) return;
    if (env.k === 'p') {
      const p = cleanProgress(env.d);
      if (welcomed && !ended && p && keys[env.f] === fromKey && !gone.has(env.f)) onProgress(env.f, p);
      return;
    }
    if (env.k === 'g') {
      if (welcomed) return deliverGame(fromKey, env);
      const size = jsonLength(env.d);
      if (size > LIMITS.maxBytes || queue.length >= LIMITS.queueMessages || queuedBytes + size > LIMITS.queueBytes) {
        stats.dropped++;
        return;
      }
      queue.push([fromKey, env]);
      queuedBytes += size;
      return;
    }
    if (env.k !== 'h' || !env.m) return;
    // In a round of moments, what the coordinator says to another moment's frame is not for this one.
    if (moment !== null && env.m.step !== moment) return;
    if (fromKey !== coordinator) {
      if (stray.length < 32) stray.push([fromKey, env]);
      return;
    }
    if (!helloSent) {
      if (waiting.length < 32) waiting.push([fromKey, env]);
      return;
    }
    const m = env.m;
    switch (m.type) {
      case 'welcome': {
        if (welcomed) return;
        welcomed = true;
        me = m.me;
        keys = Array.isArray(m.keys) ? m.keys : [];
        // The round's mode sets the rate: a ghost race's 30 a second (GHOST), every other mode's 60.
        rate = rateFor(m.mode);
        allowance = inboundFor(m.mode);
        tokens = rate.burst;
        const { keys: _keys, round: _round, step: _step, ...rest } = m;
        // The limits ride in the welcome, so a client of 1.3.0 or later follows whatever this hub enforces.
        toGame({ ...rest, round, limits: { maxBytes: LIMITS.maxBytes, ratePerS: rate.ratePerS, burst: rate.burst, bytesPerS: LIMITS.bytesPerS, byteBurst: LIMITS.byteBurst } });
        for (const [k, e] of queue.splice(0)) deliverGame(k, e);
        queuedBytes = 0;
        return;
      }
      case 'start':
        // Once: a round carried on by a new coordinator starts again any game that missed it.
        if (started) return;
        started = true;
        return toGame({ type: 'start', in: Math.round(m.at - clock.now()) });
      case 'leave':
        if (gone.has(m.id)) return;
        gone.add(m.id);
        return toGame({ type: 'leave', id: m.id, reason: m.reason });
      case 'time-up':
        return toGame({ type: 'time-up', graceMs: m.graceMs });
      case 'end':
        ended = true;
        return toGame({ type: 'end', reason: m.reason, ...(m.standings ? { standings: m.standings } : {}) });
    }
  }

  function resend() {
    if (ended) return;
    if (lastHello) toHub(lastHello);
    if (readySent && !started) toHub({ type: 'ready' });
    if (lastResult) toHub(lastResult);
  }

  return {
    key,
    round,
    step: moment,
    fromGame,
    fromNet,
    /** The game's own card, while it is on: { left, paused, starting, ready, asking, asked } (lib/hub/README.md, "The card"). */
    card(state) {
      if (!ownsCard || !welcomed || started || ended) return;
      cardShown = true;
      toGame({ type: 'card', ...state });
    },
    /**
     * The round changed hands: from now on this game's messages go to `next`,
     * and only its messages count. The hello, the ready and the result are
     * said again, in case the old coordinator never passed them on (the new
     * one ignores what it already has), and what `next` sent before this
     * bridge heard of it arrives now.
     */
    follow(next) {
      if (!next || next === coordinator) return;
      coordinator = next;
      for (const [from, env] of stray.splice(0)) if (from === next) fromNet(from, env);
      resend();
    },
    /**
     * Say again what the coordinator may not have heard (its socket was down when it was first said, and the
     * night keeps nothing for a socket that is not open): the hello, the ready before the start, the result.
     * It ignores what it already has.
     */
    resend,
    get saidHello() {
      return helloSent;
    },
    /** Whether the round has welcomed this frame's game: a game opened afresh after its run stood is never welcomed. */
    get welcomed() {
      return welcomed;
    },
    get saidReady() {
      return readySent;
    },
    get saidResult() {
      return Boolean(lastResult);
    },
    get coordinator() {
      return coordinator;
    },
    /** The page holding this frame was hidden or shown: the coordinator watches the host's. */
    visibility(hidden) {
      if (helloSent && !ended) toHub({ type: 'vis', hidden: !!hidden });
    },
    issues,
    stats,
    get me() {
      return me;
    },
    get ended() {
      return ended;
    },
    /** The game shows its own card, and has loaded: the hub's card steps aside for it. */
    get showsCard() {
      return ownsCard && readySent && !ended;
    },
  };
}

/**
 * Wire a bridge to an iframe: only messages from that frame's window count.
 * Returns a function that unhooks it.
 */
export function attachFrame(frame, onMessage) {
  const listener = (event) => {
    if (event.source !== frame.contentWindow) return;
    // A creator's upload is heard only from its own origin, which its frame names (assets/js/ui/player.js).
    if (frame.dataset?.origin && event.origin !== frame.dataset.origin) return;
    if (!event.data || event.data.aihub !== 1) return;
    onMessage(event.data);
  };
  addEventListener('message', listener);
  return () => removeEventListener('message', listener);
}

/** Post to a frame. The games may be served from anywhere, and nothing here is secret; an upload's frame only at its own origin. */
export const postTo = (frame) => (msg) => frame.contentWindow?.postMessage(msg, frame.dataset?.origin || '*');

/**
 * A simulated network for the harness and tests: one-way latency with jitter,
 * and loss for unreliable messages. Reliable messages stay in order per pair,
 * as a WebRTC ordered channel would keep them. `onDeliver(from, to, ms)` hears
 * of each message as it arrives, with how long it took (the harness's readout).
 */
export function createLocalNetwork({ latency = 0, jitter = 0, loss = 0, random = Math.random, clock = globalThis, onDeliver = null } = {}) {
  const endpoints = new Map();
  const pairs = new Map(); // "from\0to" -> reliable messages waiting, in send order
  const now = () => (clock.performance?.now ? clock.performance.now() : Date.now());
  const settings = { latency, jitter, loss };

  const deliver = (from, to, target, copy, sent) => {
    if (endpoints.get(to) !== target) return;
    for (const fn of target.listeners) fn(from, copy);
    onDeliver?.(from, to, now() - sent);
  };

  /** Reliable traffic leaves each pair's queue strictly in order, never before its time. */
  function drain(pair) {
    const q = pairs.get(pair);
    q.timer = null;
    while (q.items.length && q.items[0].at <= now() + 0.5) {
      const { from, to, target, copy, sent } = q.items.shift();
      deliver(from, to, target, copy, sent);
    }
    if (q.items.length) q.timer = clock.setTimeout(() => drain(pair), Math.max(1, Math.ceil(q.items[0].at - now())));
  }

  function endpoint(key) {
    const listeners = new Set();
    const self = {
      key,
      send(to, env, { reliable = true } = {}) {
        const target = endpoints.get(to);
        if (!target || !endpoints.has(key)) return;
        if (!reliable && random() < settings.loss) return;
        const copy = JSON.parse(JSON.stringify(env));
        const sent = now();
        const delay = to === key ? 0 : Math.max(0, settings.latency + (random() * 2 - 1) * settings.jitter);
        if (!reliable) {
          clock.setTimeout(() => deliver(key, to, target, copy, sent), delay);
          return;
        }
        const pair = `${key}\u0000${to}`;
        if (!pairs.has(pair)) pairs.set(pair, { items: [], timer: null });
        const q = pairs.get(pair);
        const last = q.items.at(-1)?.at ?? 0;
        q.items.push({ at: Math.max(sent + delay, last), from: key, to, target, copy, sent });
        if (!q.timer) q.timer = clock.setTimeout(() => drain(pair), Math.ceil(delay));
      },
      onMessage(fn) {
        listeners.add(fn);
        return () => listeners.delete(fn);
      },
      close() {
        endpoints.delete(key);
      },
      listeners,
    };
    endpoints.set(key, self);
    return self;
  }

  return { endpoint, settings };
}
