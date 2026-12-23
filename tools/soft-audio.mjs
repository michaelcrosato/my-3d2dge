// A sound card in plain JavaScript, for hearing the engine's synthesizer in Node with no browser: the part of Web Audio
// that game.audio plays with (engine section 20: oscillators, noise from a buffer, one filter, gains and their ramps, a
// vibrato into a frequency), drawn into a buffer of samples. The engine's own code runs, not a copy of it: the page is
// given this in place of AudioContext, its sfx() is called, and what a loudspeaker would have got is read back. Against
// Chromium's own (an OfflineAudioContext given to the same page, 2026-12-22) Emberdeep's 159 sounds came out within .45 dB,
// but for two whose voices are notes in step (1 dB: how such waves meet is chance in a browser too), and within 1.3 phon by
// measure(). Its noise is the browser's sample for sample. What it leaves out (a stereo pan, a compressor, a delay) is not
// there to be called; a filter or a wave it does not know throws by its name.
// And what an ear would say of the samples, in numbers, since nobody who works here can listen: measure(), over() and apart().
//   import { synth, measure, over, apart, wav } from './soft-audio.mjs';
//   const S = await synth('examples/emberdeep.html'), m = measure(S.play('thud')); m.phon, m.len; apart(m, measure(S.play('crack')))
// new SoftAudio({ rate: 48000 }): a context that is running from the start, its clock (currentTime) where it is put: set it
//   on before a call to have that call heard later (a crank's clicks one after another). render(seconds) -> Float32Array,
//   one channel, everything played so far from 0 on. clear(): nothing played.
// synth(file): a built page opened (tools/page.mjs) with a SoftAudio for its sound: play(name or a recipe, { pitch, vol }).
// measure(samples, rate) -> what it is to an ear:
//   phon    how loud, at its loudest: Zwicker's model (ISO 532 B, a short sound by its two time constants), a full sine taken
//           as FULL dB of sound pressure. 10 more is twice as loud; 2 or 3 is the least one notices between two sounds
//   small   the same out of a phone's loudspeaker, which has next to nothing under 500 Hz: a low thud is hardly there
//   sharp   how much of a hiss it is (Aures' measure, acum): a warm thump .6, a voice 1.5, a blade 2.5, glass 3.6
//   len     seconds until it has died away (45 dB under its loudest moment, or under what is heard at all)
//   rise    seconds until it is at its loudest
//   hz      the middle of where its energy is, by the octave; pitch: [Hz at its start, Hz near its end] where it has one (else 0)
//   tone    0 a noise to 1 a clear note
//   peak    its highest sample (1: full scale: over it a loudspeaker distorts)
//   ear     its picture in the ear, frame by frame (HOP seconds): the loudness in each of 24 bands (for apart and a picture)
// over(samples, bed) -> phon: what is left of it over music that plays (synth's bed(song)): under some 35 the music has it
// apart(a, b) (two measures) -> 0 the same sound to 1 nothing in common, each brought to one loudness first, a slip in time
//   of up to .04 s forgiven: what makes two sounds two is what is left. Emberdeep's slash and slash2 are .06 apart, punch and
//   kick .14, jump and jump2 .21, thud and crack .68. It hears bands and moments, no melody: a buzz and a rush of air in the
//   same bands are nearer to it than to anybody (their tone tells them apart).
// wav(samples, rate) -> a Buffer: a file anyone can listen to.
// Used by tools/ed-sounds.mjs.

const PI2 = Math.PI * 2;

/* ---------- the parts of a graph ----------
 * Every node answers out(n): its first n samples, worked out once (a graph is drawn when everything is in place). A run
 * of silence costs nothing: an answer is { a, d }: the sample it starts at and the samples from there */
const NIL = { a: 0, d: new Float64Array(0) };
/** several answers added up */
function mix(outs) {
  const L = outs.filter(o => o.d.length); if (L.length < 2) return L[0] || NIL;
  const a = Math.min(...L.map(o => o.a)), b = Math.max(...L.map(o => o.a + o.d.length)), d = new Float64Array(b - a);
  for (const o of L) for (let i = 0, k = o.a - a; i < o.d.length; i++, k++) d[k] += o.d[i];
  return { a, d };
}
class Param {
  constructor(c, v) { this.c = c; this.v = v; this.ev = []; this.ins = []; }
  get value() { return this.v; }
  set value(v) { this.v = v; if (!this.ev.length) return; this.setValueAtTime(v, this.c.currentTime); }
  _add(k, v, t, x) { const e = { k, v, t, x }; let i = this.ev.length; while (i && this.ev[i - 1].t > t) i--; this.ev.splice(i, 0, e); return this; }
  setValueAtTime(v, t) { return this._add('set', v, t); }
  linearRampToValueAtTime(v, t) { return this._add('lin', v, t); }
  exponentialRampToValueAtTime(v, t) { if (!(v > 0)) throw new RangeError('exponentialRampToValueAtTime: ' + v); return this._add('exp', v, t); }
  setTargetAtTime(v, t, x) { return this._add('aim', v, t, x); }
  cancelScheduledValues(t) { this.ev = this.ev.filter(e => e.t < t); return this; }
  /** its value at each of n samples from sample a */
  over(a, n) {
    const R = this.c.sampleRate, d = new Float64Array(n), E = this.ev; let i = 0, v0 = this.v, t0 = 0, aim = null;   // (v0 at t0: where the last event left it)
    const at = t => aim ? aim.v + (v0 - aim.v) * Math.exp(-(t - t0) / aim.x) : v0;
    for (let k = 0; k < n; k++) {
      const t = (a + k) / R;
      while (i < E.length && E[i].t <= t) { const e = E[i++]; if (e.k === 'aim') { v0 = at(e.t); aim = e; } else { v0 = e.v; aim = null; } t0 = e.t; }
      const e = E[i]; d[k] = e && e.k === 'lin' ? v0 + (e.v - v0) * (t - t0) / (e.t - t0 || 1) : e && e.k === 'exp' && v0 > 0 ? v0 * Math.pow(e.v / v0, (t - t0) / (e.t - t0 || 1)) : at(t);
    }
    const m = mix(this.ins.map(s => s.out(a + n))); for (let j = Math.max(0, a - m.a); j < m.d.length && m.a + j - a < n; j++) d[m.a + j - a] += m.d[j];
    return d;
  }
}
class Node {
  constructor(c) { this.context = c; this.ins = []; }
  connect(to) { to.ins.push(this); return to; }
  disconnect() { for (const n of this.context._nodes) n.ins = n.ins.filter(x => x !== this); }
  out(n) { if (!this._o || this._n !== n) { this._n = n; this._o = this.draw(n); } return this._o; }
  draw(n) { return mix(this.ins.map(s => s.out(n))); }
}
class Gain extends Node {
  constructor(c) { super(c); this.gain = new Param(c, 1); }
  draw(n) { const m = super.draw(n); if (!m.d.length) return NIL; const g = this.gain.over(m.a, m.d.length), d = new Float64Array(m.d.length); for (let i = 0; i < d.length; i++) d[i] = m.d[i] * g[i]; return { a: m.a, d }; }
}
/** the filter Web Audio's standard writes down, its frequency read anew at every sample */
class Biquad extends Node {
  constructor(c) { super(c); this.type = 'lowpass'; this.frequency = new Param(c, 350); this.Q = new Param(c, 1); }
  draw(n) {
    const m = super.draw(n); if (!m.d.length) return NIL; const R = this.context.sampleRate, f = this.frequency.over(m.a, m.d.length), q = this.Q.v, d = new Float64Array(m.d.length); let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
    for (let i = 0; i < d.length; i++) {
      const w = PI2 * Math.min(f[i], R / 2 - 1) / R, s = Math.sin(w), c = Math.cos(w), al = this.type === 'bandpass' ? s / (2 * q) : s / (2 * Math.pow(10, q / 20)), a0 = 1 + al, x = m.d[i];
      const [b0, b1, b2] = this.type === 'bandpass' ? [al, 0, -al] : this.type === 'highpass' ? [(1 + c) / 2, -(1 + c), (1 + c) / 2] : this.type === 'lowpass' ? [(1 - c) / 2, 1 - c, (1 - c) / 2] : (() => { throw new Error('soft-audio: no filter ' + this.type); })();
      const y = (b0 * x + b1 * x1 + b2 * x2 + 2 * c * y1 - (1 - al) * y2) / a0; x2 = x1; x1 = x; y2 = y1; y1 = y; d[i] = y;
    }
    return { a: m.a, d };
  }
}
class Source extends Node {
  constructor(c) { super(c); this.t0 = null; this.t1 = Infinity; this.onended = null; }
  start(t = 0, off = 0) { this.t0 = Math.max(t, 0); this.off = off; }
  stop(t = 0) { this.t1 = t; }
  span(n) { if (this.t0 === null) return [0, 0]; const R = this.context.sampleRate, a = Math.ceil(this.t0 * R - 1e-6), b = Math.min(n, Math.ceil(this.t1 * R - 1e-6)); return [a, Math.max(0, b - a)]; }
}
class BufferSource extends Source {
  constructor(c) { super(c); this.buffer = null; this.loop = false; this.playbackRate = new Param(c, 1); }
  draw(n) { const [a, l] = this.span(n); if (!l || !this.buffer) return NIL; const B = this.buffer.getChannelData(0), k0 = Math.round(this.off * this.buffer.sampleRate), by = this.playbackRate.v;
    if (by === 1) { const len = this.loop ? l : Math.min(l, B.length - k0), d = new Float64Array(Math.max(0, len)); for (let i = 0; i < d.length; i++) d[i] = B[(k0 + i) % B.length]; return { a, d }; }
    const len = this.loop ? l : Math.min(l, Math.floor((B.length - 1 - k0) / by)), d = new Float64Array(Math.max(0, len)); for (let i = 0; i < d.length; i++) { const p = k0 + i * by, j = Math.floor(p), u = p - j; d[i] = B[j % B.length] * (1 - u) + B[(j + 1) % B.length] * u; } return { a, d }; }   // (played quicker or slower, evenly: a rate that changes as it goes is not looked at)
}
/* a wave is a table of one turn, made of no more overtones than fit under half the rate at the pitch it is played at (a
 * table for each third of an octave), brought to a height of 1 by its fullest one, as browsers do */
const SIZE = 4096, WAVES = {
  sine: n => n === 1 ? [0, 1] : [0, 0], square: n => [0, n & 1 ? 4 / (Math.PI * n) : 0], sawtooth: n => [0, 2 / (Math.PI * n) * (n & 1 ? 1 : -1)], triangle: n => [0, n & 1 ? 8 / (Math.PI * Math.PI * n * n) * ((n >> 1) & 1 ? -1 : 1) : 0]
};
class Wave {
  constructor(of, most = SIZE / 2) { this.of = of; this.most = most; this.t = new Map(); this.k = 1; const top = this.table(most); this.k = 1 / (top.reduce((m, v) => Math.max(m, Math.abs(v)), 0) || 1); this.t.clear(); }
  table(n) {
    n = Math.max(1, Math.min(this.most, n)); let T = this.t.get(n); if (T) return T; T = new Float64Array(SIZE + 1);
    const re = new Float64Array(SIZE), im = new Float64Array(SIZE); for (let h = 1; h <= n && h < SIZE / 2; h++) { const [c, s] = this.of(h); re[h] = c / 2; im[h] = -s / 2; re[SIZE - h] = c / 2; im[SIZE - h] = s / 2; }   // (a sum of c cos + s sin: turned back by one transform)
    for (let i = 0; i < SIZE; i++) im[i] = -im[i]; fft(re, im); for (let i = 0; i < SIZE; i++) T[i] = re[i] * this.k; T[SIZE] = T[0]; this.t.set(n, T); return T;
  }
}
const BASIC = {};
class Oscillator extends Source {
  constructor(c) { super(c); this.type = 'sine'; this.frequency = new Param(c, 440); this.detune = new Param(c, 0); this.wave = null; }
  setPeriodicWave(w) { this.wave = w; this.type = 'custom'; }
  draw(n) {
    const [a, l] = this.span(n); if (!l) return NIL; const R = this.context.sampleRate, W = this.wave || BASIC[this.type] || (BASIC[this.type] = new Wave(WAVES[this.type] || (() => { throw new Error('soft-audio: no wave ' + this.type); })()));
    const f = this.frequency.over(a, l), d = new Float64Array(l); let p = 0, was = -1, T = null;
    for (let i = 0; i < l; i++) { const hz = Math.abs(f[i]), g = Math.ceil(3 * Math.log2(Math.max(1, hz))); if (g !== was) { was = g; T = W.table(Math.floor(R / 2 / Math.pow(2, g / 3))); } const u = p * SIZE, j = u | 0; d[i] = T[j] + (T[j + 1] - T[j]) * (u - j); p += f[i] / R; p -= Math.floor(p); }
    return { a, d };
  }
}
export class SoftAudio {
  constructor({ rate = 48000 } = {}) { this.sampleRate = rate; this.currentTime = 0; this.state = 'running'; this.baseLatency = this.outputLatency = 0; this._nodes = []; this.destination = new Node(this); }
  _n(x) { this._nodes.push(x); return x; }
  createGain() { return this._n(new Gain(this)); }
  createOscillator() { return this._n(new Oscillator(this)); }
  createBufferSource() { return this._n(new BufferSource(this)); }
  createBiquadFilter() { return this._n(new Biquad(this)); }
  createBuffer(ch, n, rate) { const d = Array.from({ length: ch }, () => new Float32Array(n)); return { numberOfChannels: ch, length: n, sampleRate: rate, duration: n / rate, getChannelData: k => d[k] }; }
  createPeriodicWave(re, im) { return new Wave(n => [re[n] || 0, im[n] || 0], re.length - 1); }
  resume() { return Promise.resolve(); }
  suspend() { return Promise.resolve(); }
  close() { return Promise.resolve(); }
  addEventListener() {}
  removeEventListener() {}
  /** nothing played yet, from 0 again: every source is taken out (the game's buses stay as they are) */
  clear() { for (const x of [...this._nodes, this.destination]) { x.ins = x.ins.filter(i => !(i instanceof Source)); x._o = null; } this._nodes = this._nodes.filter(x => !(x instanceof Source)); this.currentTime = 0; }
  render(seconds) { const n = Math.round(seconds * this.sampleRate), o = this.destination.out(n), d = new Float32Array(n); for (let i = 0; i < o.d.length; i++) if (o.a + i < n) d[o.a + i] = o.d[i]; for (const x of [...this._nodes, this.destination]) x._o = null; return d; }
}

/** a built page's own synthesizer, played into a SoftAudio: { names (every named sound it has), play(name or a recipe, { pitch, vol, vary, secs: 2, as }) -> its samples, the
 *  same each time, at full volume (as: 'player', at the volumes a new player has); bed(song, secs: 9) -> { x }: a song's notes at a new player's volume, for over(); A: its
 *  game.audio, E: its engine, ctx: the SoftAudio, page: tools/page.mjs's } */
export async function synth(file, o = {}) {
  const { open } = await import('./page.mjs'); let ctx = null; const page = open(file, Object.assign({ hash: '#depth-1' }, o, { before(w) { w.AudioContext = function () { return ctx = new SoftAudio(); }; if (o.before) o.before(w); } })), E = page.window.My3D2dge;
  for (let i = 0; i < 200 && !(E && E.current && E.current.sceneName); i++) { page.tick(); await null; }
  const A = E.current.audio, had = [A.volume, A.sfxVolume, A.musicVolume]; A.music(null); A.bus('sfx'); if (!ctx) throw new Error('soft-audio: the page opened no sound: ' + page.errors.slice(0, 2).join(' | '));
  const fresh = v => { ctx.clear(); A._last = {}; A._rnd = E.rng(0x51A7E); A.muted = false; [A.volume, A.sfxVolume, A.musicVolume] = v; A.applyVolume(); };
  return { A, E, page, names: Object.keys(A.presets), get ctx() { return ctx; },
    play(name, q = {}) { const { secs = 2, as, ...how } = q; fresh(as === 'player' ? had : [1, 1, 1]); A.sfx(name, Object.assign({ vary: 0 }, how)); return ctx.render(secs); },
    bed(song, secs = 9) { fresh(had); const C = A._clock(song, false, true, 0), bus = A.bus('music'); for (let k = 0, t = 0; t < secs; k++, t += C.spb) for (const tr of C.tracks) A._note(tr, k % C.len % tr.tokens.length, t, C.spb, bus); return { x: ctx.render(secs) }; } };
}

/* ---------- numbers ---------- */
/** a Fourier transform in place (a length that is a power of two) */
export function fft(re, im) {
  const n = re.length; for (let i = 1, j = 0; i < n; i++) { let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; } }
  for (let l = 2; l <= n; l <<= 1) { const h = l >> 1, co = new Float64Array(h), si = new Float64Array(h); for (let k = 0; k < h; k++) { co[k] = Math.cos(PI2 * k / l); si[k] = -Math.sin(PI2 * k / l); } for (let i = 0; i < n; i += l) for (let k = 0; k < h; k++) { const p = i + k, q = p + h, tr = re[q] * co[k] - im[q] * si[k], ti = re[q] * si[k] + im[q] * co[k]; re[q] = re[p] - tr; im[q] = im[p] - ti; re[p] += tr; im[p] += ti; } }
}
/** wav file bytes (16 bit, one channel) */
export function wav(x, rate = 48000) { const b = Buffer.alloc(44 + x.length * 2); b.write('RIFF', 0); b.writeUInt32LE(36 + x.length * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(rate, 24); b.writeUInt32LE(rate * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(x.length * 2, 40); for (let i = 0; i < x.length; i++) b.writeInt16LE(Math.round(Math.max(-1, Math.min(1, x[i])) * 32767), 44 + i * 2); return b; }

/* ---------- an ear ----------
 * Zwicker's loudness (ISO 532 B, its tables as published): the levels of 28 thirds of an octave, the ear's own loss at the low
 * end, 20 critical bands, what a loud band covers of the ones above it, summed to sones along the 24 Bark; then what a short
 * sound loses, by two time constants (3.5 and 70 ms). A tone of 1 kHz at 40 dB is 1 sone and 40 phon; 10 phon more, twice as loud */
export const FULL = 84, HOP = .005;   // (FULL: the sound pressure, dB, a sine of full scale is taken to have at the player's ear; HOP: a frame of the ear's picture, s)
const THIRDS = Array.from({ length: 28 }, (_, i) => 1000 * Math.pow(10, (i - 16) / 10)), RAP = [45, 55, 65, 71, 80, 90, 100, 120], DLL = [[-32, -24, -16, -10, -5, 0, -7, -3, 0, -2, 0], [-29, -22, -15, -10, -4, 0, -7, -2, 0, -2, 0], [-27, -19, -14, -9, -4, 0, -6, -2, 0, -2, 0],
  [-25, -17, -12, -9, -3, 0, -5, -2, 0, -2, 0], [-23, -16, -11, -7, -3, 0, -4, -1, 0, -1, 0], [-20, -14, -10, -6, -3, 0, -4, -1, 0, -1, 0], [-18, -12, -9, -6, -2, 0, -3, -1, 0, -1, 0], [-15, -10, -8, -4, -2, 0, -3, -1, 0, -1, 0]];
const LTQ = [30, 18, 12, 8, 7, 6, 5, 4, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3], A0 = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -.5, -1.6, -3.2, -5.4, -5.6, -4, -1.5, 2, 5, 12], DCB = [-.25, -.6, -.8, -.8, -.5, 0, .5, 1.1, 1.5, 1.7, 1.8, 1.8, 1.7, 1.6, 1.4, 1.2, .8, .5, 0, -.5];
const ZUP = [.9, 1.8, 2.8, 3.5, 4.4, 5.4, 6.6, 7.9, 9.2, 10.6, 12.3, 13.8, 15.2, 16.7, 18.1, 19.3, 20.6, 21.8, 22.7, 23.6, 24], RNS = [21.5, 18, 15.1, 11.5, 9, 6.1, 4.4, 3.1, 2.13, 1.36, .82, .42, .3, .22, .15, .1, .035, 0];
const USL = [[13, 8.2, 6.3, 5.5, 5.5, 5.5, 5.5, 5.5], [9, 7.5, 6, 5.1, 4.5, 4.5, 4.5, 4.5], [7.8, 6.7, 5.6, 4.9, 4.4, 3.9, 3.9, 3.9], [6.2, 5.4, 4.6, 4, 3.5, 3.2, 3.2, 3.2], [4.5, 3.8, 3.6, 3.2, 2.9, 2.7, 2.7, 2.7], [3.7, 3, 2.8, 2.35, 2.2, 2.2, 2.2, 2.2],
  [2.9, 2.3, 2.1, 1.9, 1.8, 1.7, 1.7, 1.7], [2.4, 1.7, 1.5, 1.35, 1.3, 1.3, 1.3, 1.3], [1.95, 1.45, 1.3, 1.15, 1.1, 1.1, 1.1, 1.1], [1.5, 1.2, .94, .86, .82, .82, .82, .82], [.72, .67, .64, .63, .62, .62, .62, .62], [.59, .53, .51, .5, .42, .42, .42, .42],
  [.4, .33, .26, .24, .24, .22, .22, .22], [.27, .21, .2, .18, .17, .17, .17, .17], [.16, .15, .14, .12, .11, .11, .11, .11], [.12, .11, .1, .08, .08, .08, .08, .08], [.09, .08, .07, .06, .06, .06, .06, .05], [.06, .05, .03, .02, .02, .02, .02, .02]];
/** the levels (dB) of the 28 thirds of an octave (25 Hz to 12.5 kHz) -> [sones, the specific loudness in each of 24 Bark] */
export function sones(L) {
  const T = new Float64Array(11); for (let i = 0; i < 11; i++) { let j = 0; while (j < 7 && L[i] > RAP[j] - DLL[j][i]) j++; T[i] = Math.pow(10, .1 * (L[i] + DLL[j][i])); }
  const cb = v => v > 0 ? 10 * Math.log10(v) : -99, low = [cb(T[0] + T[1] + T[2] + T[3] + T[4] + T[5]), cb(T[6] + T[7] + T[8]), cb(T[9] + T[10])], M = new Float64Array(21), S = new Float64Array(24);
  for (let i = 0; i < 20; i++) { const e = (i < 3 ? low[i] : L[i + 8]) - A0[i]; if (e > LTQ[i]) M[i] = Math.max(0, .0635 * Math.pow(10, .025 * LTQ[i]) * (Math.pow(.75 + .25 * Math.pow(10, .1 * (e - DCB[i] - LTQ[i])), .25) - 1)); }
  M[0] *= Math.min(1, .4 + .32 * Math.pow(M[0], .2));
  const lay = (z1, z2, n1, n2) => { for (let z = z1; z < z2 - 1e-9;) { const k = Math.min(23, Math.floor(z + 1e-9)), e = Math.min(z2, k + 1), u = q => n1 + (n2 - n1) * (q - z1) / (z2 - z1); S[k] += (e - z) * (u(z) + u(e)) / 2; z = Math.max(e, z + 1e-6); } };
  let N = 0, z1 = 0, n1 = 0, j = 0;
  for (let i = 0; i < 21; i++) { const up = ZUP[i] + .0001, g = Math.max(0, Math.min(7, i - 1)); do { let z2, n2; if (n1 <= M[i]) { if (n1 < M[i]) { j = 0; while (j < 17 && RNS[j] > M[i]) j++; } z2 = up; n2 = M[i]; N += n2 * (z2 - z1); lay(z1, Math.min(24, z2), n2, n2); }
    else { n2 = Math.max(RNS[j], M[i]); let dz = (n1 - n2) / USL[j][g]; z2 = z1 + dz; if (z2 > up) { z2 = up; dz = z2 - z1; n2 = n1 - dz * USL[j][g]; } N += dz * (n1 + n2) / 2; lay(z1, Math.min(24, z2), n1, n2); }
    while (n2 <= RNS[j] && j < 17) j++; z1 = z2; n1 = n2; } while (z1 < up); }
  return [Math.max(0, N), S];
}
/** sones to phon: 1 is 40, twice as many 10 more */
export const phon = n => n >= 1 ? 40 + 10 * Math.log2(n) : Math.max(0, 40 * Math.pow(n + .0005, .35));
const HANN = {}, hann = n => HANN[n] || (HANN[n] = Float64Array.from({ length: n }, (_, i) => .5 - .5 * Math.cos(PI2 * i / n)));
/** the power in the 28 thirds of an octave in each frame of x (HOP seconds each): the low thirds by a long look every other frame, the high ones by a short one; two
 *  frames to a transform (one its real half, one its other) */
function bands(x, rate) {
  const F = Math.ceil(x.length / rate / HOP) + 24, P = Array.from({ length: F }, () => new Float64Array(28));
  for (const [n, from, to, hop] of [[4096, 0, 13, 2], [1024, 13, 28, 1]]) {
    const w = hann(n), df = rate / n, norm = 4 / (n * n * .375), re = new Float64Array(n), im = new Float64Array(n), B = []; for (let k = from; k < to; k++) { const lo = THIRDS[k] / 1.122 / df, hi = THIRDS[k] * 1.122 / df, L = []; for (let i = Math.max(1, Math.floor(lo)); i <= Math.min(n / 2 - 1, Math.ceil(hi)); i++) { const u = Math.min(hi, i + .5) - Math.max(lo, i - .5); if (u > 0) L.push([i, u]); } B.push(L); }
    const take = (d, f) => { const at = Math.round((f + .5) * HOP * rate) - n / 2, a = Math.max(0, -at), b = Math.min(n, x.length - at); let e = 0; d.fill(0); for (let i = a; i < b; i++) { const v = x[at + i]; if (v) { d[i] = v * w[i]; e += v * v; } } return e > 1e-12; };
    for (let f = 0; f < F; f += 2 * hop) {
      const one = take(re, f), two = take(im, f + hop); if (!one && !two) continue; fft(re, im);
      B.forEach((L, j) => { let p = 0, q = 0; for (const [i, u] of L) { const c = re[i], d = im[i], g = re[n - i], h = im[n - i]; p += u * ((c + g) * (c + g) + (d - h) * (d - h)); q += u * ((d + h) * (d + h) + (g - c) * (g - c)); } for (let o = 0; o < hop; o++) { if (f + o < F) P[f + o][from + j] = p / 4 * norm; if (f + hop + o < F) P[f + hop + o][from + j] = q / 4 * norm; } });
    }
  }
  return P;
}
/** a short sound's loudness as it builds and fades, from the sones of each frame: the most of it */
function builds(N) { const k1 = 1 - Math.exp(-HOP / .0035), k2 = 1 - Math.exp(-HOP / .07), out = []; let a = 0, b = 0; for (const n of N) { a += (n - a) * k1; b += (n - b) * k2; out.push(.47 * a + .53 * b); } return out; }
const PHONE = THIRDS.map(f => -10 * Math.log10(1 + Math.pow(500 / f, 8)));   // (what a phone's loudspeaker leaves of each third)
/** the ear's picture of x: { n: sones as they build up, frame by frame, S: the 24 bands in each frame }; from its bands' power P; cut: dB taken off each third */
function hear(P, cut) { const S = [], n = builds(P.map(p => { const [N, B] = sones(Array.from(p, (v, k) => v > 1e-13 ? 10 * Math.log10(v) + FULL + (cut ? cut[k] : 0) : -60)); S.push(B); return N; })); return { n, S }; }
/** what is left of sound x over a bed that goes on (the music), in phon: both together less the bed alone, band by band, at `at` places of the bed (the middle one). Under some 35 the
 *  music has it (tools/ed-sounds.mjs says how the game's own come out) */
export function over(x, bed, rate = 48000, at = 11) {
  if (!bed.P) bed.P = hear(bands(bed.x, rate)).S; let end = x.length; while (end > 1 && Math.abs(x[end - 1]) < 1e-5) end--; const pre = 20, len = Math.min(end, Math.round(1.1 * rate)), got = [], room = bed.P.length - 60 - Math.ceil(len / rate / HOP) - pre * 2;
  for (let q = 0; q < at; q++) {
    const f0 = 60 + Math.round(room * (q + .5) / at), a = Math.round(f0 * HOP * rate), lead = Math.round(pre * HOP * rate), mix = new Float32Array(len + lead * 2); for (let i = 0; i < mix.length; i++) mix[i] = bed.x[a - lead + i] + (i >= lead && i - lead < len ? x[i - lead] : 0);
    const M = hear(bands(mix, rate)).S, N = []; for (let f = 12; f < M.length - 24 - 12; f++) { const B = bed.P[f0 - pre + f]; let d = 0; for (let k = 0; k < 24; k++) d += Math.max(0, M[f][k] - B[k]); N.push(f < pre - 4 ? 0 : d); } got.push(Math.max(...builds(N)));
  }
  got.sort((a, b) => a - b); return phon(got[at >> 1]);
}
/** a pitch in x from t, w seconds long, by how well it repeats itself: [Hz, how sure: 0 to 1] */
export function pitchAt(x, rate, t, w = .05) {
  const n = Math.min(Math.round(w * rate), x.length), a = Math.max(0, Math.min(x.length - n, Math.round(t * rate))), hi = Math.min(n >> 1, Math.round(rate / 38)), R = []; let e = 0; for (let i = 0; i < n; i++) e += x[a + i] * x[a + i]; if (e < 1e-6) return [0, 0];
  for (let l = 0; l <= hi; l++) { let c = 0, p = 0, q = 0; for (let i = 0; i + l < n; i++) { const u = x[a + i], v = x[a + i + l]; c += u * v; p += u * u; q += v * v; } R.push(c / Math.sqrt(p * q + 1e-12)); }
  let k = 3; while (k < hi && R[k] > .4) k++; let most = 0; for (let l = k; l < hi; l++) most = Math.max(most, R[l]);   // (past the first dip: a lag of nothing repeats too)
  for (let l = k; l < hi; l++) if (R[l] >= most * .94 && R[l] >= R[l - 1] && R[l] >= R[l + 1]) { const u = R[l - 1], v = R[l], y = R[l + 1], d = u - 2 * v + y; return [rate / (l + (d ? .5 * (u - y) / d : 0)), Math.max(0, v)]; }
  return [0, 0];
}
/** what a sound is to an ear (the header says each number) */
export function measure(x, rate = 48000) {
  let peak = 0; for (const v of x) peak = Math.max(peak, Math.abs(v)); const P = bands(x, rate), H = hear(P), top = Math.max(...H.n), at = H.n.indexOf(top); if (!(top > 0)) return { phon: 0, small: 0, sharp: 0, len: 0, rise: 0, hz: 0, pitch: [0, 0], tone: 0, peak, ear: [] };
  // how long: its level (10 ms at a time), not the ear's own afterglow
  const m = Math.round(rate * .01), lev = []; for (let i = 0; i + m <= x.length; i += m) { let s = 0; for (let j = 0; j < m; j++) s += x[i + j] * x[i + j]; lev.push(s / m); } const most = Math.max(...lev), floor = Math.max(most * Math.pow(10, -4.5), 2e-9); let end = lev.length; while (end > 1 && lev[end - 1] < floor) end--; const len = end * .01;
  let s1 = 0, s2 = 0; H.S.forEach((S, f) => { if (f * HOP > len + .02) return; for (let k = 0; k < 24; k++) { const z = k + .5; s1 += S[k]; s2 += S[k] * z * (z < 16 ? 1 : .066 * Math.exp(.171 * z)); } });
  const n = 1 << Math.ceil(Math.log2(Math.max(4096, len * rate))), re = new Float64Array(n), im = new Float64Array(n); for (let i = 0; i < Math.min(n, x.length); i++) re[i] = x[i]; fft(re, im); let e = 0, c = 0; for (let i = 1; i < n / 2; i++) { const f = i * rate / n; if (f < 30 || f > 16000) continue; const p = re[i] * re[i] + im[i] * im[i]; e += p; c += p * Math.log2(f); }
  const w = Math.min(.06, Math.max(.02, len * .4)), p1 = pitchAt(x, rate, Math.min(.012, len * .1), w), p2 = pitchAt(x, rate, len * .55, w), pm = pitchAt(x, rate, Math.max(0, at * HOP - .05), w);
  return { phon: phon(top), small: phon(Math.max(...hear(P, PHONE).n)), sharp: .11 * s2 / s1, len, rise: at * HOP, hz: Math.pow(2, c / e), pitch: [p1[1] > .7 ? p1[0] : 0, p2[1] > .7 ? p2[0] : 0], tone: Math.max(p1[1], p2[1], pm[1]), peak, ear: H.S.slice(0, Math.min(H.S.length, Math.ceil(len / HOP) + 12)) };
}
/** how far apart two sounds are, 0 the same to 1 (the header) */
export function apart(a, b) {
  const pair = E => { const o = []; for (let i = 0; i < E.length; i += 2) { const u = E[i], v = E[i + 1] || u; o.push(u.map((q, k) => Math.sqrt((q + v[k]) / 2))); } return o; }, A = pair(a.ear), B = pair(b.ear), size = E => { let s = 0; for (const f of E) for (const v of f) s += v * v; return Math.sqrt(s) || 1; };
  const sa = size(A), sb = size(B), n = Math.max(A.length, B.length), W = 4, Z = new Float64Array(24), d = (i, j) => { const u = A[i] || Z, v = B[j] || Z; let s = 0; for (let k = 0; k < 24; k++) { const q = u[k] / sa - v[k] / sb; s += q * q; } return s; }; let was = null;
  for (let i = 0; i < n; i++) { const row = new Float64Array(2 * W + 1).fill(Infinity); for (let o = -W; o <= W; o++) { const j = i + o; if (j < 0 || j >= n) continue; let p = i || j ? Infinity : 0; if (was) p = Math.min(p, was[o + W], o < W ? was[o + W + 1] : Infinity); if (o > -W) p = Math.min(p, row[o + W - 1]); row[o + W] = d(i, j) + p; } was = row; }
  return Math.min(1, Math.sqrt(was[W] / 2));
}
