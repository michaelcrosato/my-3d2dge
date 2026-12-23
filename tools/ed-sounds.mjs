// Emberdeep's sounds, measured and drawn: whoever makes one here cannot hear it, so each is played by the engine's own
// synthesizer into a sound card made of numbers (tools/soft-audio.mjs: no browser), and what an ear would say of it is
// read off: how loud, how much of it is left over the music, how long, how sharp, how like another. node tools/build.mjs
// first (it reads the built page).
//   node tools/ed-sounds.mjs                        every sound the page has, the loudest first (no music: --music for that too)
//   node tools/ed-sounds.mjs hnd_grip hnd_blade     these: names, or the beginnings of names
//     --with thud,clang     and these beside them, marked in blue: the neighbours a new sound is judged by
//     --pairs 12            the pairs most alike: each of these against every sound of the page
//     --out sheet.png       a picture: what the ear gets of each, low at the bottom, time to the right (.9 s), brighter is
//                           louder, and its wave under it; its four numbers are phon, small, sharp and len
//     --wav <dir>           a file of each, for somebody who can listen
//     --vol .6 --pitch .8   as the game would play it so
//     --file <page>         another built page (examples/emberdeep.html)
//   node tools/ed-sounds.mjs --check                the suite: the hands' set (src/emberdeep/71-hands.js) held to its header:
//     1. the names there are the names DESIGN.md's part (Hands: sounds and events) gives, no more and no fewer
//     2. each sounds, at the pitches it is played at (.6 to 1.5), and ends by itself within a second
//     3. each as loud as its kind: under an explosion, and not drowned by the music of a depth at the volumes a new player
//        has; still there out of a phone's loudspeaker, never near the top of what one takes; none that hisses more than the
//        game's blades do but glass, coins and paper
//     4. no two of them alike, nor like one of the game's that is heard beside them
//     5. the instruments somebody plays (src/emberdeep/72-music.js): each is in tune at the notes the fair's song has for it, over by itself, and none like another; and the people who
//        hear them: there out of a phone's loudspeaker, and not as loud as a boom
// Reading the numbers. phon: alone, at full volume; 10 more is twice as loud, 2 or 3 the least one notices. Half of all the
// game's calls come out under 62; a step 45, slash2 58, thud 59, punch 61, kick 66, clang 67, hit 69, explode 69 at the most,
// boom 73. music: what is left of it over a depth's song (deep), which is what a player gets: as the game plays them a step
// 25 (the music has it), whoosh 36, blip and thud 40, punch 44, slash2 49, pickup 53, clang and explode 54, hit 56. A sound that
// is drowned wants to be brighter before it is louder: the songs leave room above 1.5 kHz. Alike: 0 the same; slash and slash2
// .06, swing and whoosh .12, punch and kick .14: one kind of sound to a player; jump and jump2 .21, thud and bump .30: two.
// (The numbers are of 2026-12-22.)
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { apart, HOP, measure, over, synth, wav } from './soft-audio.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..'), args = process.argv.slice(2), opt = (k, d) => { const i = args.indexOf('--' + k); return i < 0 ? d : args.splice(i, 2)[1]; }, flag = k => { const i = args.indexOf('--' + k); return i >= 0 && !!args.splice(i, 1); };
const FILE = resolve(root, opt('file', 'examples/emberdeep.html')), CHECK = flag('check'), WITH = (opt('with', '') || '').split(',').filter(Boolean), PAIRS = +opt('pairs', 0), OUT = opt('out'), WAV = opt('wav'), MUSIC = flag('music'), HOW = { vol: +opt('vol', 1), pitch: +opt('pitch', 1) };
const S = await synth(FILE), M = new Map(), all = S.names;
const heard = n => { if (!M.has(n)) M.set(n, measure(S.play(n, HOW))); return M.get(n); };
let bed = null; const left = n => { bed = bed || S.bed(S.page.window.__ed.REG.songs.deep, 13); const m = heard(n); if (m.music === undefined) m.music = over(S.play(n, { ...HOW, as: 'player', secs: 1.3 }), bed, 48000, 11); return m.music; };   // (a depth's song, at the volumes a new player has)
const f = (v, n, w) => v.toFixed(n).padStart(w);

if (CHECK) {
  let fails = 0; const t0 = Date.now(), ok = (c, what, detail) => { if (!c) fails++; console.log(`  ${c ? 'ok  ' : 'FAIL'} ${what}${!c && detail !== undefined ? ': ' + detail : ''}`); };
  const mine = all.filter(n => /^hnd_/.test(n)), row = n => { const m = heard(n); return `${n} (${m.phon.toFixed(0)} phon, ${m.small.toFixed(0)} on a phone, sharp ${m.sharp.toFixed(1)}, ${m.len.toFixed(2)} s, peak ${m.peak.toFixed(2)})`; }, bad = fn => mine.filter(fn);
  const part = /### Hands: sounds and events\n([\s\S]*?)\n- \*\*They are as loud/.exec(readFileSync(join(root, 'src/emberdeep/DESIGN.md'), 'utf8')), told = part ? [...part[1].matchAll(/`([a-z_ ]+)`/g)].flatMap(m => m[1].split(' ')).filter(n => n !== 'hnd_').map(n => 'hnd_' + n) : [];
  const off = [...mine.filter(n => !told.includes(n)).map(n => n + ' is not in DESIGN.md'), ...told.filter(n => !mine.includes(n)).map(n => n + ' is in DESIGN.md alone')]; ok(mine.length > 40 && !off.length, `${mine.length} sounds of hands, by the names DESIGN.md gives`, off.join('; '));
  const wrong = []; for (const n of mine) for (const pitch of [.6, 1.5]) { const x = S.play(n, { pitch, secs: 1.5 }); let p = 0, late = 0; x.forEach((v, i) => { const a = Math.abs(v); if (a > p) p = a; if (i > 48000 && a > late) late = a; }); if (!(p > .003)) wrong.push(`${n} at ${pitch}: nothing`); if (late > 1e-4) wrong.push(`${n} at ${pitch}: still sounding after a second`); }
  ok(!wrong.length, 'each sounds at .6 and at 1.5 of its pitch, and is over within a second', wrong.join('; ')); const long = bad(n => heard(n).len > .95 || heard(n).len < .04); ok(!long.length, 'each is a moment, not a tune (.04 to .95 s)', long.map(row).join('; '));
  const top = Math.min(heard('explode').phon, heard('boom').phon), loud = bad(n => heard(n).phon >= top), drowned = bad(n => left(n) < 36.5); ok(!loud.length, `none as loud as an explosion (${top.toFixed(0)} phon)`, loud.map(row).join('; ')); ok(!drowned.length, `none drowned by a depth's music (thud, as it is mostly played: ${over(S.play('thud', { vol: .5, as: 'player', secs: 1.3 }), bed, 48000, 11).toFixed(0)} phon left of it)`, drowned.map(n => `${n} (${left(n).toFixed(0)} left)`).join('; '));
  const deaf = bad(n => heard(n).small < 48 || heard(n).phon - heard(n).small > 10); ok(!deaf.length, `each is still there out of a phone's loudspeaker (thud: ${heard('thud').small.toFixed(0)} of its ${heard('thud').phon.toFixed(0)})`, deaf.map(row).join('; ')); const near = bad(n => heard(n).peak > .4); ok(!near.length, 'none near the top of what a loudspeaker takes', near.map(row).join('; '));
  const BRIGHT = ['hnd_burst_glass', 'hnd_coins', 'hnd_page'], edge = heard('slash2').sharp + .15, sharp = bad(n => heard(n).sharp > (BRIGHT.includes(n) ? 3.8 : edge)); ok(!sharp.length, `none sharper than a blade through the air (${edge.toFixed(1)}), but glass, coins and paper`, sharp.map(row).join('; '));
  const BESIDE = ['thud', 'crack', 'bump', 'clang', 'hit', 'kick', 'punch', 'slash', 'slash2', 'swing', 'whoosh', 'hurt', 'door', 'explode', 'boom', 'bst_bite', 'freeze', 'chime', 'coin', 'secret', 'pickup', 'monRise', 'bos_rumble'], alike = []; let least = [1];
  mine.forEach((a, i) => { for (const b of [...mine.slice(i + 1), ...BESIDE]) { const d = apart(heard(a), heard(b)); if (d < least[0]) least = [d, a, b]; if (d < .2) alike.push(`${a} and ${b} (${d.toFixed(2)})`); } }); ok(!alike.length, `no two alike, nor like one of the ${BESIDE.length} heard beside them (the nearest: ${least[1]} and ${least[2]}, ${least[0].toFixed(2)})`, alike.join('; '));
  const NOTES = { mus_lute1: ['D3', 'F#3', 'B3', 'D4', 'A4'], mus_pipe: ['A4', 'D5', 'G5', 'D6'], mus_horn: ['D4', 'A3'] }, hz = n => { const m = /^([A-G])(#?)(\d)$/.exec(n); return 440 * Math.pow(2, ({ C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1]] + (m[2] ? 1 : 0) + 12 * (+m[3] + 1) - 69) / 12); }, sour = [];
  for (const [wave, notes] of Object.entries(NOTES)) for (const freq of notes) { const m = measure(S.play({ wave, freq, dur: wave === 'mus_horn' ? 1.3 : .6, vol: .3 })), at = m.pitch && m.pitch[1]; if (!(Math.abs(at / hz(freq) - 1) < .02)) sour.push(`${wave} ${freq}: ${at ? at.toFixed(0) : 'no pitch'} for ${hz(freq).toFixed(0)}`); if (m.len > 1.7) sour.push(`${wave} ${freq}: ${m.len.toFixed(2)} s`); }
  ok(!sour.length, 'a lute, a pipe and a horn are in tune at the notes they are given, and die away', sour.join('; '));
  const FOUR = ['mus_lute', 'mus_pipe', 'mus_drum', 'mus_horn'], same = FOUR.flatMap((a, i) => FOUR.slice(i + 1).map(b => [a, b, apart(heard(a), heard(b))])).filter(q => q[2] < .25); ok(!same.length, 'and with a drum they are four, none like another', same.map(q => `${q[0]} and ${q[1]} (${q[2].toFixed(2)})`).join('; '));
  const PPL = all.filter(n => /^ppl_/.test(n)), off5 = PPL.filter(n => heard(n).small < 58 || heard(n).phon >= heard('boom').phon + 1 || heard(n).peak > .4); ok(PPL.length === 6 && !off5.length, `the ${PPL.length} sounds of a crowd are there out of a phone's loudspeaker, and none is as loud as a boom (${heard('boom').phon.toFixed(0)} phon)`, off5.map(row).join('; '));
  console.log(fails ? `ed-sounds: FAILED (${fails})` : `ed-sounds: all passed (${((Date.now() - t0) / 1000).toFixed(1)} s)`); process.exit(fails ? 1 : 0);
}

const unknown = [...args.filter(a => !all.some(n => n.startsWith(a))), ...WITH.filter(n => !all.includes(n))]; if (unknown.length) { console.error(`ed-sounds: no sound ${unknown.join(', ')} in ${FILE}. It has: ${all.join(' ')}`); process.exit(2); }
const mine = args.length ? all.filter(n => args.some(a => n === a || n.startsWith(a))) : all, names = [...mine, ...WITH.filter(n => !mine.includes(n))], show = args.length ? names : names.slice().sort((a, b) => heard(b).phon - heard(a).phon);
const SONG = MUSIC || args.length > 0; console.log('sound'.padEnd(20) + ` phon${SONG ? ' music' : ''} small sharp   len  rise    hz  tone  peak  pitch`); for (const n of show) { const m = heard(n); console.log(n.padEnd(20), f(m.phon, 0, 4), ...(SONG ? [f(left(n), 0, 5)] : []), f(m.small, 0, 5), f(m.sharp, 1, 5), f(m.len, 2, 5), f(m.rise, 2, 5), f(m.hz, 0, 5), f(m.tone, 1, 5), f(m.peak, 2, 5), ' ' + m.pitch.map(p => p ? p.toFixed(0) : '-').join(' > ')); }
if (PAIRS) { const L = []; mine.forEach((a, i) => { for (const b of all) if (b !== a && !(mine.indexOf(b) > -1 && mine.indexOf(b) < i)) L.push([apart(heard(a), heard(b)), a, b]); }); L.sort((x, y) => x[0] - y[0]); console.log('\nmost alike (0 the same, .14 one kind of sound, .2 and over two):'); for (const [d, a, b] of L.slice(0, PAIRS)) console.log(`  ${d.toFixed(2)}  ${a}  ${b}`); }
if (WAV) { mkdirSync(WAV, { recursive: true }); for (const n of names) { const x = S.play(n, HOW); writeFileSync(join(WAV, n + '.wav'), wav(x.slice(0, Math.round((heard(n).len + .1) * 48000)))); } console.log(`\n${names.length} files in ${WAV}`); }
if (OUT) {
  const { SoftCanvas, png } = await import('./soft-canvas.mjs'), pw = Math.round(.9 / HOP), ph = 48, cw = pw + 8, ch = ph + 38, cols = Math.min(6, Math.max(2, Math.ceil(Math.sqrt(names.length / 2)))), c = new SoftCanvas(cols * cw + 4, Math.ceil(names.length / cols) * ch + 4, '#14121c'), T = S.E.font;
  const RAMP = [[20, 18, 34], [66, 30, 104], [170, 50, 96], [240, 130, 50], [255, 240, 170]], heat = v => { const k = Math.min(.9999, Math.max(0, v)) * 4, i = k | 0; return RAMP[i].map((q, j) => Math.round(q + (RAMP[i + 1][j] - q) * (k - i))); };
  names.forEach((n, i) => {
    const x = 4 + (i % cols) * cw, y = 4 + Math.floor(i / cols) * ch, m = heard(n), w = S.play(n, HOW); c.fillStyle = '#1e1b2a'; c.fillRect(x, y, pw, ch - 4);
    T.text(c, n, x + 2, y + 2, WITH.includes(n) ? '#8fd0ff' : '#ffe0a0', {}); T.text(c, `${m.phon.toFixed(0)} ${m.small.toFixed(0)} ${m.sharp.toFixed(1)} ${m.len.toFixed(2)}`, x + 2, y + 12, '#9a94b0', { font: 'tiny' });
    for (let k = 0; k < pw; k++) { const F = m.ear[k]; if (F) for (let b = 0; b < 24; b++) { c.fillStyle = heat(Math.sqrt(F[b] / 2.6)); c.fillRect(x + k, y + 19 + (23 - b) * 2, 1, 2); } let p = 0; const a = Math.round(k * HOP * 48000); for (let j = 0; j < HOP * 48000; j++) p = Math.max(p, Math.abs(w[a + j] || 0)); const h = Math.min(13, Math.max(1, Math.round(p * 40))); c.fillStyle = '#6fd6cc'; if (p > .001) c.fillRect(x + k, y + 19 + ph + 14 - h, 1, h); }
  });
  writeFileSync(OUT, png(c, 2)); console.log(`\n${OUT}: ${names.length} sounds`);
}
process.exit(0);
