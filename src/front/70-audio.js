/* ---------- the sound (src/front/DESIGN.md, Lights and sound): Emberdeep's, never before a gesture ----------
 * Four of Emberdeep's sounds and its title song, copied (src/emberdeep/70-audio.js:7, :8, :9, :13 and :39-42): the
 * portal as the hall carries the Wanderer off (leaving for a page, a jump from the waystone), the clang of a hit, the
 * thud of a landing, the chime of a rune or a fire lit. They are Emberdeep's own, not the engine's presets, so the hall
 * defines them (game.audio.sfx only warns at a name it doesn't know); and the song goes to game.audio.music as the
 * object, as Emberdeep's playSong passes it (:44): music('title') would play the engine's own title song (E.songs.title,
 * bpm 112), not Emberdeep's (bpm 70). Nothing sounds before a gesture: the hall keeps its own flag, set by the first
 * pointerdown, keydown or touchstart (the events the engine wakes its sound on; a pad's press is none of them), and until
 * then calls nothing of game.audio, which makes its AudioContext at the first call, and a context may run with no gesture
 * at all (headless Chromium's does; so may a frame that lets sound play). The song starts at that gesture, in the hall
 * (a song started earlier would begin part way through: it keeps time on game.real), and stops while the list shows.
 * 52in1's music and effects volumes reach it through the engine's sound */

/** the sounds the hall plays, Emberdeep's (src/emberdeep/70-audio.js:7, :8, :9, :13) */
const SOUNDS = {
  portal: { wave: 'sine', freq: 180, to: 900, dur: .7, vol: .3, vib: [9, .08] },
  clang: [{ wave: 'square', freq: 1250, to: 1150, dur: .16, vol: .14 }, { wave: 'triangle', freq: 2500, dur: .25, vol: .1 }, { wave: 'noise', freq: 3000, dur: .05, vol: .2 }],
  thud: [{ wave: 'sine', freq: 90, to: 40, dur: .2, vol: .55 }, { wave: 'noise', freq: 400, to: 100, dur: .12, vol: .3, filter: 'lowpass' }],
  chime: { wave: 'triangle', freq: 1320, arp: [0, 7, 12], step: .06, dur: .4, vol: .2 }
};
/** Emberdeep's title song (src/emberdeep/70-audio.js:39-42), as its object */
const SONG = { bpm: 70, steps: 4, tracks: [
  { wave: 'pulse', vol: .09, notes: 'A4 - - - - - - - E5 - - - - - D5 - | C5 - - - - - B4 - A4 - - - - - - - | F4 - - - - - - - C5 - - - - - B4 - | A4 - - - G#4 - - - A4 - - - - - - -' },
  { wave: 'triangle', vol: .3, notes: 'A2 - - - - - - - A2 - - - - - - - | F2 - - - - - - - F2 - - - - - - - | D2 - - - - - - - D2 - - - - - - - | E2 - - - - - - - E2 - - - - - - -' },
  { wave: 'square', vol: .03, notes: 'A3 C4 E4 A4 E4 C4 A3 C4 A3 C4 E4 A4 E4 C4 A3 C4 | F3 A3 C4 F4 C4 A3 F3 A3 F3 A3 C4 F4 C4 A3 F3 A3 | D3 F3 A3 D4 A3 F3 D3 F3 D3 F3 A3 D4 A3 F3 D3 F3 | E3 G#3 B3 E4 B3 G#3 E3 G#3 E3 G#3 B3 E4 B3 G#3 E3 G#3' } ] };
/** on: a gesture has come (key, click or tap), so the hall may sound */
const SOUND = { on: false };
/** play one of the hall's sounds (SOUNDS), once a gesture has come; before it, nothing */
function sound(name, o) { if (SOUND.on && !PLAY.failed) game.audio.sfx(name, o); }
/** the song as the scene wants it: Emberdeep's title song in the hall (from its start, unless it plays already), none
 *  elsewhere; before a gesture, nothing */
function songFor(hall) {
  if (!SOUND.on || PLAY.failed) return;
  if (hall) game.audio.music(SONG); else if (game.audio.song) game.audio.stopMusic(.4);
}
/** the first gesture: the sounds defined, and the song if the hall shows */
function unlock() {
  if (SOUND.on || PLAY.failed) return;
  SOUND.on = true;
  for (const k in SOUNDS) game.audio.define(k, SOUNDS[k]);
  songFor(game.sceneName === 'hall');
}
for (const ev of ['pointerdown', 'keydown', 'touchstart']) addEventListener(ev, unlock, { capture: true, passive: true });
