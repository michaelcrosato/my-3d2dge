/* =============================================================================
 * MUSIC MADE BY HAND  four instruments somebody can be seen to play (the engine's actions lute, pipe, drum and horn: its section 29), heard as what they are, and a song that has a part
 * written for each. Who takes one up plays the song that is on, in it: his notes are the song's own, laid on the music's clock with the rest of it, so he can come in on no wrong beat and in no
 * wrong key, whatever the device's sound lags; what the synthesizer had of that part steps back for as long as he plays, and is there again when he stops.
 *   the instruments   voices of the synthesizer (A.instrument), a wave as any other: for a song's track, or for sfx({ wave: 'mus_lute1', freq: 'D4', dur: 1, vol: .3 })
 *     mus_lute1 to mus_lute4   a course of a lute, two strings of gut a hair out of tune, plucked near the bridge. Four of them, a hundredth of a second after one another: four at once are a
 *                    stroke down over the strings. It is a string worked out (a pluck going round in a line as long as the string, a little of its edge lost at each turn), not a wave that fades
 *     mus_pipe       a wooden pipe blown across its lip: a tone nearly pure, breath in it, and a chiff as each note begins
 *     mus_drum       a tabor, a skin over a hoop with a gut across it: the skin's own tones, which are no harmonics, falling a little as it is let go. A low note (D3) is the middle of it, a high one its rim
 *     mus_horn       an ox's horn: blown up to its note from below, brighter the harder it is blown. mus_horn, the sound: one call of 1.3 seconds, a fifth below and then up
 *   parts             a song's: { lute: { in: [its tracks], out: { track: what is left of it } }, ... }, each of its tracks named, with on: false: silent till they are asked for. chords: what it stands on, a name a bar (MUS_CHORDS)
 *   the people who hear it   ppl_cheer, ppl_hey (one shout, all at once), ppl_ooh, ppl_aww, ppl_laugh, ppl_claps (one clap of a good many hands: played on the beat): seven voices each, men's, women's and
 *                    children's, made as a voice is (a buzz sent through the hollows of a mouth that goes from one vowel to the next). For sfxAt, from where they stand
 *                    And three things a body does as it hears it (E.gesture, on anyone with x, y and z): swayAlong, its weight from foot to foot on the beat; clapAlong, a clap over its head on
 *                    each; feelFor, a hand to the heart and the head bowed
 *   musicPart(id, on)     an instrument of the song playing taken up (on: true), or put down: true where the song has a part for it. None of its notes is worked out before that; 'soon': he has
 *                    it in his hands and will play in a moment (the notes are laid out an instant ahead)
 *   musicReady(id)        one more of its strings (or skins) worked out: once a step while he takes it in hand, so that no first note waits for it; true once all of them are, and where there is no sound
 *   musicSolo(id, beat, k)  with no such song on: the notes that one beat of the fair's has for it, now, played by itself (beat: which one, counted on; k: a beat's seconds). His hands say when
 *   musicCall(k = 1)      the horn's one call, now, on the note the bar stands on, as loud as k of it. Its handle: stop(fade) where he breaks it off
 *   musicFlourish(id, k)  a stroke more of it, now, in tune with the bar the song is in: over the strings and up, three taps and a blow, a run up; k 0 to 1, how bold
 *   musicChord()      the five notes, low to high, that the bar being played stands on, or null: where there is no song, or one that says nothing of it
 * def('songs', 'fair'): the fair's in the playground, 116 beats a minute, which is what the engine's dances are made for: the town's own tune, danced.
 * Everything here is heard; nothing of play hangs on it. The noise in a string and in a breath is worked out from numbers of its own (E.rng), never the game's. No words. Private names start with MUS_.
 * ============================================================================= */
const MUS_on = {}, MUS_made = new Map();
/** a part's note while nobody plays it: it is not worked out at all (bus: where the note would go: a track's of the song. What is played by itself, an sfx, goes elsewhere) */
const MUS_idle = (id, bus) => !MUS_on[id] && !!A.song && A.song.tracks.some(t => t.gain === bus);
/** a sound worked out sample by sample, once for each pitch and length: make(rate, n, noise) -> its samples */
function MUS_buffer(c, key, secs, make) {
  const k = key + ':' + c.sampleRate; let b = MUS_made.get(k); if (b) return b;
  const n = Math.round(secs * c.sampleRate), R = E.rng(0x5EED + key.length * 977), d = make(c.sampleRate, n, () => R() * 2 - 1); b = c.createBuffer(1, n, c.sampleRate); b.getChannelData(0).set(d); MUS_made.set(k, b); return b;
}
/** air: a second and a half of noise, for a breath */
const MUS_air = c => MUS_buffer(c, 'air', 1.5, (rate, n, noise) => { const d = new Float32Array(n); for (let i = 0; i < n; i++) d[i] = noise(); return d; });
/** played at t into bus, as loud as vol, let go of at end over out seconds; quick: so many times faster, and higher */
function MUS_play(c, bus, t, buffer, vol, end, out = .08, quick = 1) {
  const s = c.createBufferSource(), g = c.createGain(); s.buffer = buffer; s.playbackRate.value = quick; g.gain.setValueAtTime(vol, t); if (end < buffer.duration / quick) { g.gain.setValueAtTime(vol, t + end); g.gain.linearRampToValueAtTime(0, t + end + out); }
  s.connect(g); g.connect(bus); s.start(t); s.stop(t + Math.min(buffer.duration / quick, end + out) + .01);
}
/** a string: a pluck (noise, its edge taken off, less itself a seventh of the string further on: the place it was plucked at) sent round and round in a line one turn of the note long, an average
 *  of two neighbours at each turn, so its high tones die first; two of them a hair apart, and the bowl of the body under it */
function MUS_string(rate, n, noise, f) {
  const out = new Float32Array(n), long = Math.min(2.6, 1.1 + 160 / f);   // (long: the seconds until a string has died away: a low one longer)
  for (const cents of [-2.5, 3]) {
    const hz = f * Math.pow(2, cents / 1200), P = rate / hz - .5, N = Math.floor(P), fr = P - N, L = new Float32Array(N + 2), raw = new Float32Array(N + 2), at = Math.max(1, Math.round(N / 7)), g = Math.pow(.001, 1 / (hz * long)), soft = Math.min(.8, .42 + f / 2400); let lp = 0, was = 0, i = 0;
    for (let k = 0; k <= N; k++) { lp += (noise() - lp) * (1 - soft * .55); raw[k] = lp; } for (let k = 0; k <= N; k++) L[k] = raw[k] - .9 * raw[(k + at) % (N + 1)];
    for (let k = 0; k < n; k++) { const j = (i + 1) % (N + 1), v = L[j] * (1 - fr) + L[i] * fr, y = g * (.5 * v + .5 * was); was = v; out[k] += v * .5; L[i] = y; i = j; }   // (L[i]: written a turn of the line ago, L[j] a sample less)
  }
  let a = 0, b = 0, top = 0; const w = 2 * Math.PI * 185 / rate, r = .9965, c1 = 2 * r * Math.cos(w); for (let k = 0; k < n; k++) { const y = out[k] * .012 + c1 * a - r * r * b; b = a; a = y; out[k] += y * .5; const e = Math.min(1, (n - k) / (rate * .12), k / 24); out[k] *= e; if (Math.abs(out[k]) > top) top = Math.abs(out[k]); }
  for (let k = 0; k < n; k++) out[k] /= top || 1; return out;
}
const MUS_GUT = [98, 146.8, 220, 329.6, 493.9];   // (the lute's five courses, Hz: a note is played on the nearest, stopped or slack, as a hand would: five strings to work out and no more)
for (let i = 1; i <= 4; i++) A.instrument('mus_lute' + i, (c, bus, t, f, dur, vol) => {
  if (MUS_idle('lute', bus)) return; const F = MUS_GUT.reduce((a, b) => (Math.abs(Math.log2(b / f)) < Math.abs(Math.log2(a / f)) ? b : a)), quick = f / F, long = Math.min(1.05, 1.05 / quick);
  MUS_play(c, bus, t + (i - 1) * .011, MUS_buffer(c, 'string' + F, 1.05, (rate, n, noise) => MUS_string(rate, n, noise, F)), vol, long, .02, quick); });
let MUS_wood = null;   // (the pipe's wave, and whose it is)
/** the pipe: its tone (nearly all of it the note itself), wavering a little once it stands, and the breath, a band of noise round the note, most of it as the note begins */
A.instrument('mus_pipe', (c, bus, t, f, dur, vol) => {
  if (MUS_idle('pipe', bus)) return; if (!MUS_wood || MUS_wood[0] !== c) MUS_wood = [c, c.createPeriodicWave(Float32Array.of(0, 0, 0, 0, 0, 0), Float32Array.of(0, 1, .14, .1, .035, .025))];
  const end = t + Math.max(.09, dur), g = c.createGain(), o = c.createOscillator(), lfo = c.createOscillator(), lg = c.createGain();
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol * .8, t + .028); g.gain.linearRampToValueAtTime(vol, t + .09); g.gain.setValueAtTime(vol, Math.max(t + .091, end - .05)); g.gain.linearRampToValueAtTime(0, end);
  o.setPeriodicWave(MUS_wood[1]); o.frequency.setValueAtTime(f * .972, t); o.frequency.exponentialRampToValueAtTime(f, t + .045); lfo.frequency.value = 5.2; lg.gain.setValueAtTime(0, t); lg.gain.setValueAtTime(0, t + .12); lg.gain.linearRampToValueAtTime(f * .006, t + .3);
  lfo.connect(lg); lg.connect(o.frequency); o.connect(g); g.connect(bus);
  const s = c.createBufferSource(), b = c.createBiquadFilter(), bg = c.createGain(); s.buffer = MUS_air(c); s.loop = true; b.type = 'bandpass'; b.Q.value = 2.2; b.frequency.setValueAtTime(f * 2.1, t); bg.gain.setValueAtTime(0, t); bg.gain.linearRampToValueAtTime(vol * 1.1, t + .012); bg.gain.exponentialRampToValueAtTime(vol * .16, t + .07); bg.gain.setValueAtTime(vol * .16, Math.max(t + .071, end - .04)); bg.gain.linearRampToValueAtTime(0, end);
  s.connect(b); b.connect(bg); bg.connect(bus); for (const q of [o, lfo]) { q.start(t); q.stop(end + .02); } s.start(t, (f % 1)); s.stop(end + .02);
});
/** the tabor: the tones of a round skin (1, 1.59, 2.14, 2.3, 2.65, 2.92, 3.5 of its lowest), each dying sooner the higher it is, all of them a little sharp as it is struck; the stick, and the gut that buzzes on the skin. rim: 0 its middle, 1 its edge */
function MUS_skin(rate, n, noise, f, rim) {
  const out = new Float32Array(n), dies = d => Math.exp(-1 / (rate * d)), M = [[1, 1 - .75 * rim, .24], [1.59, .5 + .3 * rim, .17], [2.14, .32 + .35 * rim, .13], [2.3, .2 + .3 * rim, .11], [2.65, .16 + .35 * rim, .09], [2.92, .1 + .3 * rim, .075], [3.5, .05 + .3 * rim, .06]], hum = new Float32Array(n), slack = dies(.028); let hp = 0, was = 0, lp = 0, top = 0, stick = 1.5, gut = .16 + .16 * rim;
  for (const [m, a0, d] of M) { const by = dies(d * (1 - .35 * rim)), w = 2 * Math.PI * f * m / rate; let a = a0, ph = 0, bend = .11; for (let k = 0; k < n; k++) { ph += w * (1 + bend); bend *= slack; hum[k] += a * Math.sin(ph); a *= by; } }
  const s1 = dies(.006), s2 = dies(.06 + .02 * rim), wb = 4 * Math.PI * f / rate;
  for (let k = 0; k < n; k++) {
    const x = noise(); hp = .86 * (hp + x - was); was = x; lp += (x - lp) * .3; const v = hum[k] + lp * stick + hp * gut * (.7 + .3 * Math.sin(wb * k)); stick *= s1; gut *= s2; out[k] = v * Math.min(1, k / 12, (n - k) / (rate * .02)); top = Math.max(top, Math.abs(out[k]));
  }
  for (let k = 0; k < n; k++) out[k] /= top || 1; return out;
}
const MUS_drum = (c, f) => { const rim = f > 190 ? 1 : 0, F = Math.round(rim ? f * .82 : f * .9); return MUS_buffer(c, 'skin' + F + (rim ? 'r' : ''), .36, (rate, n, noise) => MUS_skin(rate, n, noise, F, rim)); };
A.instrument('mus_drum', (c, bus, t, f, dur, vol) => { if (!MUS_idle('drum', bus)) MUS_play(c, bus, t, MUS_drum(c, f), vol, .36); });
/** the horn: a saw's edge let through as far as it is blown, from the fifth under its note up to it; its own two hollows; and it trembles as the breath runs out */
A.instrument('mus_horn', (c, bus, t, f, dur, vol) => {
  const end = t + dur, o = c.createOscillator(), o2 = c.createOscillator(), F = c.createBiquadFilter(), B = c.createBiquadFilter(), bg = c.createGain(), g = c.createGain(), lfo = c.createOscillator(), lg = c.createGain(), up = dur > .8 ? t + .24 : t + .03, lo = dur > .8 ? f / 1.5 : f * .94;
  o.type = 'sawtooth'; o2.type = 'sawtooth'; o.frequency.setValueAtTime(lo * .93, t); o2.frequency.setValueAtTime(lo * .932, t); for (const [q, k] of [[o, 1], [o2, 1.004]]) { q.frequency.linearRampToValueAtTime(lo * k, t + .05); if (up > t + .06) q.frequency.setValueAtTime(lo * k, up - .035); q.frequency.exponentialRampToValueAtTime(f * k, up + .03); q.frequency.setValueAtTime(f * k, Math.max(up + .031, end - .12)); q.frequency.linearRampToValueAtTime(f * k * .955, end + .1); }
  F.type = 'lowpass'; F.Q.value = 3; F.frequency.setValueAtTime(f * 1.2, t); F.frequency.linearRampToValueAtTime(f * 2.6, t + .08); F.frequency.setValueAtTime(f * 2.4, Math.max(t + .081, up - .03)); F.frequency.linearRampToValueAtTime(f * 5.5, up + .12); F.frequency.linearRampToValueAtTime(f * 4, end - .15); F.frequency.linearRampToValueAtTime(f * 1.1, end + .1);
  B.type = 'bandpass'; B.Q.value = 1.4; B.frequency.setValueAtTime(760, t); bg.gain.value = .55; const v = vol * .34; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * .62, t + .05); g.gain.setValueAtTime(v * .6, Math.max(t + .051, up - .02)); g.gain.linearRampToValueAtTime(v, up + .08); g.gain.linearRampToValueAtTime(v * .8, end - .12); g.gain.linearRampToValueAtTime(0, end + .1);
  lfo.frequency.value = 6; lg.gain.setValueAtTime(0, t); lg.gain.setValueAtTime(0, t + dur * .45); lg.gain.linearRampToValueAtTime(f * .009, end - .1); lfo.connect(lg); lg.connect(o.frequency); lg.connect(o2.frequency);
  for (const q of [o, o2]) { q.connect(F); q.start(t); q.stop(end + .12); } F.connect(g); F.connect(B); B.connect(bg); bg.connect(g); g.connect(bus); lfo.start(t); lfo.stop(end + .12);
});
for (const [id, wave, freq, dur, vol] of [['mus_horn', 'mus_horn', 'D4', 1.35, .3], ['mus_lute', 'mus_lute1', 'D4', 1, .3], ['mus_pipe', 'mus_pipe', 'D5', .3, .27], ['mus_drum', 'mus_drum', 'D3', .4, .5]]) A.define(id, { wave, freq, dur, vol });   // (a note of each, by its name)

/** the chords a song of parts names, each its five notes, low to high, as a lute has them under the hand */
const MUS_CHORDS = { D: ['D3', 'A3', 'D4', 'F#4', 'A4'], Bm: ['B2', 'F#3', 'B3', 'D4', 'F#4'], G: ['G2', 'D3', 'B3', 'D4', 'G4'], A: ['A2', 'E3', 'A3', 'C#4', 'E4'], Em: ['E3', 'B3', 'E4', 'G4', 'B4'] };
/** the song that plays, where it has parts */
const MUS_song = () => { const S = A.song && !A.song.ended ? A.song.src : null; return S && S.parts ? S : null; };
function musicPart(id, on) {
  MUS_on[id] = !!on; const S = MUS_song(), P = S && S.parts[id]; if (!P || on === 'soon') return !!P;
  for (const t of P.in) A.layer(t, on ? 1 : 0, on ? .05 : .14); for (const t in P.out || {}) A.layer(t, on ? P.out[t] : 1, .22); return true;
}
const MUS_need = { lute: MUS_GUT.map(f => c => MUS_buffer(c, 'string' + f, 1.05, (rate, n, noise) => MUS_string(rate, n, noise, f))), drum: ['D3', 'A3'].map(n => c => MUS_drum(c, E.note(n))), pipe: [MUS_air], horn: [MUS_air] }, MUS_got = {};
function musicReady(id) { const L = MUS_need[id], n = MUS_got[id] || 0; if (!L || n >= L.length || !A.ready) return true; L[n](A.ctx); MUS_got[id] = n + 1; return n + 1 >= L.length; }
function musicSolo(id, beat, k = .52) {
  const S = REG.songs.fair, V = []; for (const t of S.tracks) if (S.parts[id].in.includes(t.name)) { const N = t.tokens || (t.tokens = t.notes.replace(/\|/g, ' ').trim().split(/\s+/)); for (let i = 0; i < 4; i++) { const at = beat * 4 + i, n = N[at % N.length]; if (n === '.' || n === '-') continue; let l = 1; while (l < 8 && N[(at + l) % N.length] === '-') l++; V.push({ wave: t.wave, freq: n, delay: i * k / 4, dur: l * k / 4 * .9, vol: t.vol }); } }
  if (V.length) A.sfx(V, { vary: 0 });
}
function musicChord() { const S = MUS_song(), C = S && S.chords; return C ? MUS_CHORDS[C[Math.floor(A.pos.at / ((S.steps || 4) * 4)) % C.length]] : null; }
const musicCall = (k = 1) => { const C = musicChord() || MUS_CHORDS.D; return k > .02 ? A.sfx({ wave: 'mus_horn', freq: C[0].replace(/\d/, d => +d + 1), dur: 1.3, vol: .3 * k }, { pan: 0, vary: 0 }) : null; };
function musicFlourish(id, k = 1) {
  const C = musicChord() || MUS_CHORDS.D, at = (wave, freq, delay, vol, dur = .3) => ({ wave, freq, delay, vol: vol * (.6 + .4 * k), dur }), up = n => n.replace(/\d/, d => +d + 1);
  const L = { lute: [...C.map((n, i) => at('mus_lute1', n, i * .017, .2)), at('mus_lute1', up(C[2]), .13, .17), at('mus_lute1', up(C[3]), .16, .17)], drum: [at('mus_drum', 'A3', 0, .2), at('mus_drum', 'A3', .065, .17), at('mus_drum', 'A3', .13, .2), at('mus_drum', 'D3', .2, .4)],
    pipe: [C[2], C[3], C[4], up(C[2])].map((n, i) => at('mus_pipe', up(n), i * .062, .12, i < 3 ? .07 : .22)) }[id]; if (!L) return;
  A.sfx(L, { vary: 0 });
}

/* The fair's song. Its first half is the town's (70-audio.js) at a walk that has become a skip, on the same four chords; the second goes up over them. Steps are sixteenths, a bar to a bar line */
{ const CH = ['D', 'Bm' /* not words: a chord */, 'G', 'A', 'D', 'G', 'A', 'D'], bars = f => CH.map((c, i) => f(MUS_CHORDS[c], i)).join(' | '), beats = i => bars(C => `${C[i]} . . . ${C[i]} . . . ${C[i]} . . . ${C[i]} . . .`), halves = i => bars(C => `. . ${C[i]} . . . ${C[i]} . . . ${C[i]} . . . ${C[i]} .`);
  const tune = 'D5 - F#5 - A5 - F#5 - G5 F#5 E5 - F#5 - D5 - | D5 - B4 - D5 - F#5 - E5 D5 C#5 - B4 - - - | B4 - D5 - G5 - B5 - A5 G5 F#5 - G5 - E5 - | C#5 - E5 - A5 - G5 - F#5 E5 D5 - E5 - - - | A5 - F#5 A5 D6 - A5 - F#5 - A5 - F#5 - D5 - | B5 - G5 B5 D6 - B5 - G5 - B5 - G5 - D5 - | A5 - E5 A5 C#6 - A5 - G5 F#5 E5 - F#5 - E5 - | F#5 - E5 D5 E5 - A4 - D5 - - - D5 - . .';
  def('songs', 'fair', { bpm: 116, steps: 4, chords: CH, tracks: [
    { name: 'tune', wave: 'pulse', vol: .085, notes: tune },
    { name: 'bass', wave: 'triangle', vol: .26, notes: bars(C => `${C[0]} - . . ${C[1]} - . . ${C[0]} - . . ${C[1]} - . .`) },
    { name: 'chords', wave: 'square', vol: .032, notes: bars(C => `. . ${C[3]} ${C[4]} . . ${C[3]} ${C[4]} . . ${C[3]} ${C[4]} . . ${C[3]} ${C[4]}`) },
    { name: 'drums', wave: 'drums', vol: .07, notes: 'k . h . s . h . k . h h s . h .' },
    { name: 'lute1', wave: 'mus_lute1', vol: .3, on: false, notes: bars(C => `${C[0]} . . . . . . . ${C[1]} . . . . . . .`) },
    { name: 'lute2', wave: 'mus_lute2', vol: .22, on: false, notes: beats(2) }, { name: 'lute3', wave: 'mus_lute3', vol: .22, on: false, notes: beats(3) }, { name: 'lute4', wave: 'mus_lute4', vol: .24, on: false, notes: beats(4) },
    { name: 'lute5', wave: 'mus_lute1', vol: .17, on: false, notes: halves(4) }, { name: 'lute6', wave: 'mus_lute2', vol: .13, on: false, notes: halves(3) },
    { name: 'pipe', wave: 'mus_pipe', vol: .27, on: false, notes: tune },
    { name: 'drum1', wave: 'mus_drum', vol: .75, on: false, notes: 'D3 . . . D3 . . . D3 . . . D3 . . .' }, { name: 'drum2', wave: 'mus_drum', vol: .4, on: false, notes: '. . A3 . . . A3 . . . A3 . . . A3 .' }],
  parts: { lute: { in: ['lute1', 'lute2', 'lute3', 'lute4', 'lute5', 'lute6'], out: { chords: 0, tune: .7 } }, pipe: { in: ['pipe'], out: { tune: .12 } }, drum: { in: ['drum1', 'drum2'], out: { drums: .25 } }, horn: { in: [], out: {} } } }); }

/* ---------- the people who hear it ---------- */
const MUS_MOUTH = { a: [760, 1250, 2600], o: [480, 860, 2500], u: [330, 760, 2350], e: [530, 1850, 2550], i: [300, 2250, 3000] };   // (the three hollows of a mouth, Hz, at each vowel)
const MUS_dice = E.rng(0x70F1), MUS_WHO = [118, 236, 330, 142, 262, 390, 104];   // (seven of them, their own pitches: a man, a woman, a child ...)
/** a sound of the people's, all at once and no two times alike: each voice a buzz sent through the three hollows of a mouth. list(i, r): what the i-th does (r: 0 to 1, its own dice): { at: when it begins, f: [[seconds, times
 *  its own pitch], ...], v: [[seconds, the vowel its mouth has come to], ...], a: [[seconds, how loud], ...] }; breath: how much air goes with it */
const MUS_people = (id, secs, vol, breath, list) => {
  A.instrument(id, (c, bus, t, f, dur, loud) => {
    const quick = f / 440, go = (P, K, by, t0) => K.forEach(([s, v], i) => (i ? P.linearRampToValueAtTime(v * by, t0 + s / quick) : P.setValueAtTime(v * by, t0 + s / quick)));
    MUS_WHO.forEach((hz, i) => {
      const V = list(i, MUS_dice()), t0 = t + V.at, end = t0 + V.a[V.a.length - 1][0] / quick + .02, o = c.createOscillator(), g = c.createGain(), tall = hz > 300 ? 1.22 : hz > 200 ? 1.12 : 1;   // (tall: a child's mouth is smaller, and its hollows higher)
      o.type = 'sawtooth'; go(o.frequency, V.f, hz * quick, t0); go(g.gain, V.a, loud, t0); o.connect(g);
      for (const j of [0, 1, 2]) { const b = c.createBiquadFilter(), w = c.createGain(); b.type = 'bandpass'; b.Q.value = [5, 7, 8][j]; go(b.frequency, V.v.map(([s, m]) => [s, MUS_MOUTH[m][j]]), tall, t0); w.gain.value = [1, 1.1, .8][j]; g.connect(b); b.connect(w); w.connect(bus); }
      o.start(t0); o.stop(end);
    });
    const s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(); s.buffer = MUS_air(c); s.loop = true; b.type = 'bandpass'; b.Q.value = .9; b.frequency.value = 1700; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(loud * breath, t + secs * .2); g.gain.linearRampToValueAtTime(0, t + secs * .95); s.connect(b); b.connect(g); g.connect(bus); s.start(t, MUS_dice()); s.stop(t + secs);
  });
  A.define(id, { wave: id, freq: 440, dur: secs, vol });
};
MUS_people('ppl_cheer', 1.35, .066, .5, (i, r) => ({ at: .16 * r, f: [[0, 1.1], [.16, 1.9 + .3 * r], [.5, 2 + .3 * r], [1.1, 1.35]], v: i % 3 ? [[0, 'i'], [.09, 'e'], [.26, 'a'], [1.1, 'a']] : [[0, 'u'], [.4, 'u'], [.8, 'o'], [1.1, 'o']], a: [[0, 0], [.05, .8], [.3, 1], [.75, .8], [1.12, 0]] }));
MUS_people('ppl_hey', .34, .074, .8, (i, r) => ({ at: .022 * r, f: [[0, 1.7], [.05, 2], [.26, 1.5]], v: [[0, 'e'], [.1, 'e'], [.24, 'i']], a: [[0, .25], [.03, 1], [.14, .9], [.29, 0]] }));
MUS_people('ppl_ooh', 1.05, .058, .4, (i, r) => ({ at: .14 * r, f: [[0, 1.1], [.3, 1.5 + .12 * r], [.9, 1.05]], v: [[0, 'u'], [.3, 'o'], [.8, 'u']], a: [[0, 0], [.16, .9], [.4, 1], [.88, 0]] }));
MUS_people('ppl_aww', 1.05, .06, .3, (i, r) => ({ at: .12 * r, f: [[0, 1.45], [.25, 1.4], [.9, .95 + .1 * r]], v: [[0, 'a'], [.3, 'o'], [.9, 'o']], a: [[0, 0], [.1, .9], [.4, .9], [.9, 0]] }));
MUS_people('ppl_laugh', 1.2, .066, .5, (i, r) => { const q = .165 + .02 * r, K = [[0, 0]]; for (let k = 0; k < 6; k++) K.push([k * q + .02, 1 - .12 * k], [k * q + q * .55, .9 - .12 * k], [k * q + q * .8, .04]); return { at: .07 * r, f: [[0, 1.9], [1, 1.25]], v: i % 2 ? [[0, 'a'], [1, 'a']] : [[0, 'e'], [1, 'a']], a: K }; });
A.define('ppl_claps', [[1350, 0, .45], [980, .008, .45], [1750, .013, .33], [1180, .022, .4], [840, .034, .3]].map(([freq, delay, vol]) => ({ wave: 'noise', freq, to: freq * .7, dur: .05, vol, q: 2.6, delay })));   // (a good many hands, one clap of theirs within a thirtieth of a second)
// what a body does as it hears it, on the music's beat (the engine's gestures of the whole body: its section 11f)
E.gesture('swayAlong', { time: 'beat', bpm: 116, beats: [['side', 1]], loop: true, turnabout: true, fade: .25, out: .25, walk: 0, stow: true, poses: { side: { hips: [0, .16, -.03], bend: [.02, -.16, .1], handR: [.16, .14, -.9], handL: [.1, .2, -.88], head: [-.12, .08], footL: [0, -.03, .03], face: 'smile' } }, sway: { side: { times: .5, hips: [0, 0, -.03] } } });
E.gesture('clapAlong', { time: 'beat', bpm: 116, beats: [['open', .5], ['clap', .5]], loop: true, fade: .2, out: .2, walk: 0, stow: true, cues: { claps: ['open'] }, poses: { open: { hips: [0, 0, .01], shrug: .8, hands: [.2, .3, .82], elbows: [0, 1, -.1], head: [0, .16], face: 'smile' }, clap: { hips: [0, 0, -.09], bend: [.04, 0, 0], shrug: 1, hands: 'over', elbows: [0, 1, 0], head: [0, .1], face: 'smile', ease: 'inQuad' } } });   // (claps: as the hands have met)
E.gesture('feelFor', { beats: [['to', .35], ['held', 1.3], ['down', .4]], stow: true, poses: { to: { hips: [-.03, .06, -.02], bend: [.2, .08, 0], handR: 'heart', handL: [.1, .08, -.92], head: [.12, -.32] }, held: 'to' }, sway: { held: { times: 1, head: [.1, 0] } } });
