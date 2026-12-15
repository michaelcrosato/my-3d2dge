// Searches the animation sets (src/mocap/sets/*.js) for the clip a game needs, by the words of each clip's name, tags
// and description. Prints the best matches, clips that hold every word first: the set and the clip's name, its length,
// whether it loops and travels (its root carries the body a fifth of the hip height or more), its tags and what the
// body does; then the commands that show them (tools/anim-strip.mjs), take them into a game's own small set
// (tools/anim-set.mjs) and play them (src/mocap/mocap.js).
// Usage: node tools/anim-find.mjs "sword attack" [--set QUATERNIUS] [--loop | --once] [--travels] [--top 12]
//        node tools/anim-find.mjs --set HERO            (no words: every clip of the set)
//        node tools/anim-find.mjs "wave" --sets mine.js,other.js   (these set files instead of the store)
// Needs no build and no packages.
import { readdirSync, existsSync } from 'node:fs';
import { join, dirname, resolve, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readSet } from './mocap-lib.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..'), dir = join(root, 'src/mocap/sets');
const args = process.argv.slice(2), VALUED = ['set', 'sets', 'top'], FLAGS = ['loop', 'once', 'travels'];
const opt = n => { const i = args.indexOf('--' + n); return i >= 0 ? args[i + 1] : undefined; }, flag = n => args.includes('--' + n);
const USAGE = 'Usage: node tools/anim-find.mjs "words" [--set NAME] [--loop | --once] [--travels] [--top 12] [--sets a.js,b.js]';
const unknown = args.filter(a => a.startsWith('--') && !VALUED.includes(a.slice(2)) && !FLAGS.includes(a.slice(2)));
if (unknown.length) { console.error('anim-find: no option ' + unknown.join(', ') + '. Options: ' + [...VALUED, ...FLAGS].map(o => '--' + o).join(', ') + '\n' + USAGE); process.exit(2); }
const query = args.filter((a, i) => !a.startsWith('--') && !VALUED.includes((args[i - 1] || '').slice(2))).join(' ').trim();
const shown = f => { const r = relative(process.cwd(), f); return r && !r.startsWith('..') ? r.split('\\').join('/') : f; };
const files = opt('sets') ? opt('sets').split(',').map(f => resolve(f.trim())) : existsSync(dir) ? readdirSync(dir).filter(f => f.endsWith('.js')).sort().map(f => join(dir, f)) : [];
if (!files.length) { console.error('anim-find: no animation sets in ' + shown(dir) + ' (--sets a.js,b.js names set files)'); process.exit(1); }
for (const f of files) if (!existsSync(f)) { console.error('anim-find: no file ' + shown(f)); process.exit(1); }

/* every clip of every set: a row */
const rows = [], sets = [];
for (const f of files) {
  const S = readSet(f); sets.push({ name: S.set, file: f, clips: Object.keys(S.clips).length });
  for (const [name, c] of Object.entries(S.clips)) {
    const K = c.keys, go = K[0].root ? Math.max(...K.map(k => Math.hypot(k.root[0] - K[0].root[0], k.root[1] - K[0].root[1]))) : 0;   // (how far its root gets from its start, in hundredths of the hip height)
    rows.push({ set: S.set, file: f, name, dur: c.dur, loop: !!c.loop, travels: go >= 20, go, tags: Array.isArray(c.tags) ? c.tags.join(' ') : c.tags || '', desc: c.desc || '' });
  }
}
if (!query && !opt('set') && !opt('sets') && !FLAGS.some(flag)) {
  console.error(USAGE + '\nThe sets: ' + sets.map(s => `${s.name} (${s.clips} clips, ${shown(s.file)})`).join(', ')); process.exit(2);
}
const want = opt('set'); if (want && !sets.some(s => s.name === want)) { console.error(`anim-find: no set "${want}". Sets: ${sets.map(s => s.name).join(', ')}`); process.exit(1); }

/* the search: a word in a clip's tags counts most (a whole tag more), then its name, then its description */
const plain = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(), words = plain(query).split(' ').filter(Boolean);
const pool = rows.filter(r => (!want || r.set === want) && (!flag('loop') || r.loop) && (!flag('once') || !r.loop) && (!flag('travels') || r.travels));
const hits = pool.map(r => {
  const tags = plain(r.tags).split(' '), name = plain(r.name), desc = plain(r.desc); let n = 0, score = 0;
  for (const w of words) { const s = tags.includes(w) ? 4 : tags.some(t => t.includes(w)) ? 3 : name.includes(w) ? 2 : desc.includes(w) ? 1 : 0; if (s) n++; score += s; }
  return Object.assign(r, { n, score });
}).filter(r => !words.length || r.n).sort((a, b) => b.n - a.n || b.score - a.score || a.set.localeCompare(b.set) || a.name.localeCompare(b.name));
const top = Math.max(1, +(opt('top') || (words.length ? 12 : hits.length)) || 12), list = hits.slice(0, top);
if (!list.length) { console.log(`no clip for "${query}"${want ? ' in ' + want : ''}. Try other words (a clip's tags: idle, walk, run, jump, attack, sword, hurt, death, sit, emote ...), or fewer.`); process.exit(0); }

const wide = Math.max(...list.map(r => (r.set + ':' + r.name).length)) + 2;
for (const r of list) console.log(`${(r.set + ':' + r.name).padEnd(wide)}${r.dur.toFixed(2).padStart(6)} s  ${r.loop ? 'loops' : 'once '}  ${r.travels ? 'travels ' : 'in place'}  [${r.tags}]  ${r.desc}`);
console.log(`\n${list.length} of ${hits.length} ${words.length ? 'matches' : 'clips'}${words.length > 1 && list[list.length - 1].n < words.length ? ' (those with every word first)' : ''}`);

/* what to do with them: the commands, written out for the first match */
const q = s => /^[A-Za-z0-9_:.\/-]+$/.test(s) ? s : '"' + s + '"', first = list[0], same = list.filter(r => r.set === first.set).slice(0, 3), names = same.map(r => r.name).join(',');
console.log(`See them (frames as a picture, and in words):  node tools/anim-strip.mjs ${shown(first.file)} --clips ${q(names)}`);
console.log(`Take them into a game's own small set:         node tools/anim-set.mjs ${shown(first.file)} --clips ${q(names)} --name MINE --out mine.js`);
console.log(`Play one:  load src/mocap/readable.js, src/mocap/mocap.js and the set after the engine, then\n           Mocap.drive(rig, MOCAP.MINE); rig.clips.play('${first.name.replace(/'/g, "\\'")}');   // the header of src/mocap/mocap.js has the rest`);
if (existsSync(join(root, 'tools/cmu.mjs'))) console.log(`More in the repository: all 2,548 takes of the CMU motion capture database, node tools/cmu.mjs ledger ${q(words[0] || 'kick')}   (docs/MOCAP.md)`);
