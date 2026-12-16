// The catalogue suite (docs/HANDOFF-52IN1.md, A7): Emberdeep's page and the play file as 52in1 reads them, by its own
// checker (vendor/hub/catalogue-check.mjs, pinned: tools/vendor-hub.mjs), offline, so it runs anywhere Node does.
//   1. vendor/hub/ is the pinned copy of 52in1's files, byte for byte (tools/vendor-hub.mjs --check)
//   2. for each page (examples/emberdeep.html, the Game; index.html, the play file, the engine's Tech demo):
//      - the checker passes it: no ✗ but those only a package can clear (its screenshots: tools/package.mjs, Part L);
//      - every note (!) it gives is one written down below, in ACCEPTED, with why it stays; any other fails, so a new
//        one is looked at (fixed, or written down with its reason, and in the plan);
//      - its name, type and session are what the plan says (Emberdeep a Game that plays sessions since Part C-2: hub:session
//        1, 52in1's client 1.4.0 its first script, parallel for 1 to 4, since Part D a ghost race for 2 to 4, with
//        hub:players 1-4, and since Part F moments for 1 to 4, its eleven hub:moment tags (Part G's keg toss, drowned aqueduct and spire lines the last) read as the checker reads them
//        and as many as the plan says; the play file a Tech demo with none, no client in it);
//      - its lines blocks pass tools/lines.mjs --check (the hub's own checks of a block);
//      - the play file's head is within its budget (tools/play.mjs LIMITS.head, D125: it carries the quarter's lines
//        only); Emberdeep's, which carries every line and will carry 52in1's translations, is held to what 52in1 weighs
//        of a head, its catalogue entry (its tags, the icon apart: 52in1's lib/hub/upload.mjs, entryBytes, within
//        ENTRY_BYTES, 128 KiB), and its file, with a translation in each of 52in1's 79 other languages, to the
//        catalogue's 25 MiB for a game in one file (D154): each language repeats every id and takes about 2 KB for
//        every 1,000 characters of English (AI Hub Languages v1, The block);
//      - it is not marked as standing alone: only the package's copy is (tools/package.mjs, D148)
// Usage: node tools/catalogue-test.mjs   (run node tools/build.mjs first; no browser, no network). Exit code 1 on failure.
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { checkHub } from './vendor-hub.mjs';
import { readMoments } from '../vendor/hub/catalogue-check.mjs';
import { check as linesCheck, readBlock } from './lines.mjs';
import { LIMITS } from './play.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };

/** a page's line (1-based), and every hit of the checker's dialog rule on it (the rule as catalogue-check.mjs SHARED has it) */
const lineOf = (html, n) => html.split('\n')[n - 1] || '';
const DIALOG = /(?:\bwindow\.|(?<![.\w$]))(?:alert|confirm|prompt)\s*\(\s*["'`]/g;
/** the notes the checker gives that stay, each with why: a test of the note's text (and the page's line it names), the
 *  reason. A note not here fails the suite (fix it, or write it here with its reason and in docs/HANDOFF-52IN1.md) */
const ACCEPTED = [
  { pages: ['emberdeep', 'play'], test: t => /navigator\.hid/.test(t),
    why: 'the DualSense module (engine/modules/dualsense.js) opens a controller itself only outside the hub; in 52in1 it never does, and reads window.AIHubSettings.dualsense, as the catalogue says of this engine' },
  // (the note names the file: index.html here, my-3d2dge-vX.Y.Z.html in the package)
  { pages: ['play'], test: (t, html) => { const m = /^[\w.-]+\.html:(\d+) shows a browser dialog/.exec(t); if (!m) return false; const hits = [...lineOf(html, +m[1]).matchAll(DIALOG)].map(h => h.index); const line = lineOf(html, +m[1]); return hits.length > 0 && hits.every(i => /^prompt\s*\(\s*'[a-z0-9]+',/.test(line.slice(i))); },
    why: 'the kits\' own helper prompt(action, words), which names the player\'s key or button for an action (src/starter/00-shell.js, src/starter3d/00-shell.js): no browser dialog, though the checker\'s rule reads one in its name' }
];

const PAGES = [
  { id: 'emberdeep', file: 'examples/emberdeep.html', name: 'Emberdeep', type: 'Game', translated: true, session: { session: '1', client: '1.4.0', sessionMode: 'parallel', sessionPlayers: '1-4', multiplayer: 'parallel 1-4, ghost 2-4, moments 1-4, shared-world co-op 2-4, shared-world versus 2-4, same-screen co-op 2-4, same-screen versus 2-4, split-screen co-op 2, split-screen versus 2', players: '1-4' }, moments: 11 },
  { id: 'play', file: 'index.html', name: 'my-3D2dge', type: 'Tech demo', session: { session: '0', client: null } }
];
const MiB = 1024 * 1024, ENTRY_BYTES = 128 * 1024, PAGE_BYTES = 25 * MiB, LANGUAGES = 79;   // (52in1's upload.mjs, its catalogue's page, its languages but English)
/** a translation's bytes in one language, as 52in1 writes it (compact JSON, UTF-8): each id and its quotes, a plural
 *  line's form names, and 2 bytes a character of English (AI Hub Languages v1: about 2 KB for every 1,000) */
function perLanguage(lines) {
  let n = 0;
  for (const [id, v] of Object.entries(lines)) {
    n += Buffer.byteLength(JSON.stringify(id)) + 2;
    for (const [k, t] of typeof v === 'string' ? [[null, v]] : Object.entries(v)) n += (k ? k.length + 4 : 0) + 2 * [...t].length;
  }
  return n;
}

console.log('1. vendor/hub/: 52in1\'s files as pinned');
{
  const bad = checkHub();
  check('vendor/hub/ holds the pinned session client, harness and checker (tools/vendor-hub.mjs --check)', !bad.length, bad.slice(0, 3).join('; '));
}

console.log('2. the pages, as 52in1\'s checker reads them (offline)');
for (const P of PAGES) {
  const path = join(root, P.file);
  if (!existsSync(path)) { check(P.file + ': built', false, 'not there: run node tools/build.mjs'); continue; }
  const html = readFileSync(path, 'utf8');
  const run = spawnSync(process.execPath, [join(root, 'vendor/hub/catalogue-check.mjs'), path, '--offline', '--json'], { encoding: 'utf8', maxBuffer: 1 << 26 });
  let report = null; try { report = JSON.parse(run.stdout); } catch (e) { check(P.file + ': the checker ran', false, (run.stderr || run.stdout || e.message).trim().slice(0, 300)); continue; }
  const game = report.games[0], all = [...report.problems, ...(game ? game.problems : [])];
  const packageOnly = p => /^no screenshots|^covers\//.test(p.text);
  const errors = all.filter(p => p.level === 'error' && !packageOnly(p)), notes = all.filter(p => p.level !== 'error');
  check(`${P.file}: the checker passes it (${game ? game.checks : 0} checks)`, !!game && !errors.length, errors.map(p => p.text).slice(0, 4).join(' | '));
  for (const n of notes) {
    const a = ACCEPTED.find(A => A.pages.includes(P.id) && A.test(n.text, html));
    check(`${P.file}: the note "${n.text.slice(0, 110)}${n.text.length > 110 ? '…' : ''}"${a ? ' stays: ' + a.why : ''}`, !!a, a ? '' : 'not one written down: fix it, or add it to ACCEPTED with its reason (and to docs/HANDOFF-52IN1.md)');
  }
  const f = game ? game.fields : {};
  const sessionOk = Object.entries(P.session).every(([k, v]) => (f[k] ?? null) === v), says = JSON.stringify(Object.fromEntries(Object.keys(P.session).map(k => [k, f[k] ?? null])));
  check(`${P.file}: on the wall as ${JSON.stringify(f.name)}${f.tagline ? ' — ' + f.tagline : ''}, a ${f.type}, ${says}`, f.name === P.name && f.type === P.type && sessionOk && (f.tagline || '').length <= 60,
    f.name === P.name && f.type === P.type && sessionOk ? '' : `want ${P.name}, a ${P.type}, ${JSON.stringify(P.session)}`);
  if (P.moments !== undefined) {   // (the checker's own reading of hub:moment: its problems are errors above)
    const tags = [...html.slice(0, html.indexOf('</head>')).matchAll(/<meta name="hub:moment" content="([^"]*)">/g)].map(m => m[1]), read = readMoments(tags);
    check(`${P.file}: ${read.moments.length} hub:moment tags read (${read.moments.map(m => m.id).join(', ')}), ${P.moments} as the plan says`, read.moments.length === P.moments && !read.problems.length, read.problems.join('; '));
  }
  const L = linesCheck(html);
  check(`${P.file}: its lines blocks pass tools/lines.mjs --check`, !L.errors.length, L.errors.slice(0, 3).join(' | '));
  const head = Buffer.byteLength(html.slice(0, html.indexOf('</head>')));
  if (!P.translated) check(`${P.file}: its head is ${head.toLocaleString('en-US')} B, within ${LIMITS.head.toLocaleString('en-US')} (D125)`, head <= LIMITS.head);
  else {   // (D154: 52in1 weighs a head's catalogue entry, not its lines; the translations go in the head too)
    const entry = Buffer.byteLength(JSON.stringify(Object.assign({}, f, { icon: undefined }))), B = readBlock(html) || { lines: {} };
    const file = Buffer.byteLength(html), one = perLanguage(B.lines), all = file + LANGUAGES * one, M = n => (n / MiB).toFixed(1) + ' MiB';
    check(`${P.file}: its catalogue entry is ${entry.toLocaleString('en-US')} B, within ${ENTRY_BYTES.toLocaleString('en-US')} (what 52in1 weighs of a head; its head is ${head.toLocaleString('en-US')} B: D154)`, entry <= ENTRY_BYTES);
    check(`${P.file}: ${M(file)}, and with ${LANGUAGES} translations of about ${Math.round(one / 1024)} KB each ${M(all)}, within ${M(PAGE_BYTES)} (a game in one file: D154)`, all <= PAGE_BYTES);
  }
  check(`${P.file}: not marked as standing alone (only the package's copy is: D148)`, !/<meta name="my3d2dge:standalone"/.test(html.slice(0, html.indexOf('</head>'))));
}

console.log(problems.length ? `\n${problems.length} FAILED:\n  ` + problems.join('\n  ') : '\nThe catalogue: all checks passed.');
process.exit(problems.length ? 1 : 0);
