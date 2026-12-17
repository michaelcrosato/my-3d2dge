// The catalogue suite (docs/HANDOFF-52IN1.md, A7): Emberdeep's page and the play file as 52in1 reads them, by its own
// checker (vendor/hub/catalogue-check.mjs, pinned: tools/vendor-hub.mjs), offline, so it runs anywhere Node does.
//   1. vendor/hub/ is the pinned copy of 52in1's files, byte for byte (tools/vendor-hub.mjs --check)
//   2. for each page (index.html, the play file: the game 52in1 has, my-3d2dge, its home Emberdeep, D250; and
//      examples/emberdeep.html, the same game in a page of its own, whose template says the tags of both):
//      - the checker passes it: no ✗ but those only a package can clear (its screenshots: tools/package.mjs, Part L);
//      - every note (!) it gives is one written down below, in ACCEPTED, with why it stays; any other fails, so a new
//        one is looked at (fixed, or written down with its reason, and in the plan);
//      - its name, type and session are what the plan says (each a Game that plays sessions: hub:session
//        1, 52in1's client 1.4.0 its first script and its only copy, parallel for 1 to 4, since Part D a ghost race for 2 to 4, with
//        hub:players 1-4, and since Part F moments for 1 to 4, its eleven hub:moment tags (Part G's keg toss, drowned aqueduct and spire lines the last) read as the checker reads them
//        and as many as the plan says), and the play file's tags are Emberdeep's, but for its own words (OWN);
//      - its lines blocks pass tools/lines.mjs --check (the hub's own checks of a block);
//      - the play file's head is within its budget (tools/play.mjs LIMITS.head, D125, 52in1's client left out: it
//        carries the quarter's lines only); Emberdeep's, which carries every line and will carry 52in1's translations, is held to what 52in1 weighs
//        of a head, its catalogue entry (its tags, the icon apart: 52in1's lib/hub/upload.mjs, entryBytes, within
//        ENTRY_BYTES, 128 KiB), and its file, with a translation in each of 52in1's 79 other languages, to the
//        catalogue's 25 MiB for a game in one file (D154): each language repeats every id and takes about 2 KB for
//        every 1,000 characters of English (AI Hub Languages v1, The block);
//      - it is not marked as standing alone (a copy someone publishes without the pages beside it is: D148)
//   With --package <dir> (Part L: a package tools/package.mjs wrote, games/ and covers/), the checker runs once on the
//   folder, as 52in1 runs it on a package, and its one game, my-3d2dge, is held to the play file above, the screenshots
//   counting: no ✗ at all, every note one written down (the covers' "very little in it" among the ones that fail), and
//   the package's own notes too; and the copy is the package's: named <slug>-v<version> (package.json's), stamped (no
//   dev-build left: tools/stamp.mjs), within its budgets (tools/play.mjs LIMITS: its head, and the file). --online
//   compares with the wall (52in1's data/games.json, read over the network: its notes are written down below too),
//   --library <games.json> with a copy of it.
// Usage: node tools/catalogue-test.mjs [--package <dir> [--online | --library <games.json>]]   (run node tools/build.mjs
// first; no browser; no network but --online). Exit code 1 on failure.
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname, resolve, basename, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { checkHub } from './vendor-hub.mjs';
import { readMoments } from '../vendor/hub/catalogue-check.mjs';
import { check as linesCheck, readBlock } from './lines.mjs';
import { LIMITS, headBytes } from './play.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2), opt = k => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : null; };
const PACKAGE = opt('package') ? resolve(opt('package')) : null, LIBRARY = opt('library'), ONLINE = args.includes('--online') || !!LIBRARY;
const VERSION = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')).version;
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };

/** a page's line (1-based), and every hit of the checker's dialog rule on it (the rule as catalogue-check.mjs SHARED has it) */
const lineOf = (html, n) => html.split('\n')[n - 1] || '';
const DIALOG = /(?:\bwindow\.|(?<![.\w$]))(?:alert|confirm|prompt)\s*\(\s*["'`]/g;
/** the notes the checker gives that stay, each with why: a test of the note's text (and the page's line it names), the
 *  reason. A note not here fails the suite (fix it, or write it here with its reason and in docs/HANDOFF-52IN1.md) */
const ACCEPTED = [
  { pages: ['emberdeep', 'play'], test: t => /navigator\.hid/.test(t),
    why: 'the DualSense module (engine/modules/dualsense.js) opens a controller itself only outside the hub; in 52in1 it never does, and reads window.AIHubSettings.dualsense, as the catalogue says of this engine' },
  // (the note names the file: index.html here, games/my-3d2dge-vX.Y.Z.html in the package)
  { pages: ['play'], test: (t, html) => { const m = /^(?:games\/)?[\w.-]+\.html:(\d+) shows a browser dialog/.exec(t); if (!m) return false; const hits = [...lineOf(html, +m[1]).matchAll(DIALOG)].map(h => h.index); const line = lineOf(html, +m[1]); return hits.length > 0 && hits.every(i => /^prompt\s*\(\s*'[a-z0-9]+',/.test(line.slice(i))); },
    why: 'the kits\' own helper prompt(action, words), which names the player\'s key or button for an action (src/starter/00-shell.js, src/starter3d/00-shell.js): no browser dialog, though the checker\'s rule reads one in its name' },
  // online only (--online, --library): the wall's own games, compared (docs/HANDOFF-52IN1.md, A7 and Parts L and M). Not
  // accepted, so they fail: "emberdeep is on the wall as ..." (Emberdeep's own page isn't handed in: D250), and any other
  // namesake
  { pages: ['emberdeep'], test: t => /^the wall already shows a game called "Emberdeep" \(drive-emberdeep-foundry\): this one would show as "Emberdeep \([^"()]+\)"/.test(t),
    why: 'drive-emberdeep-foundry is an early build of this Emberdeep (engine v0.6.0, the depths beneath Emberhold). The owner keeps it for now; this page isn\'t handed in, the play file is (D250)' },
  { pages: ['play'], test: t => t === `my-3d2dge is on the wall as my-3D2dge: this is its build ${VERSION}`,
    why: 'the play file is on the wall as my-3d2dge, one of its Top 52, and pnpm ingest never adds a build to a game on the wall (it would land as my-3d2dge-vX.Y.Z-2.html, a game of its own): this build replaces the one there, its old build and covers taken out first (Part M, D244)' }
];

const PAGES = [
  { id: 'emberdeep', slug: 'emberdeep', file: 'examples/emberdeep.html', name: 'Emberdeep', type: 'Game', translated: true, session: { session: '1', client: '1.4.0', sessionMode: 'parallel', sessionPlayers: '1-4', multiplayer: 'parallel 1-4, ghost 2-4, moments 1-4, shared-world co-op 2-4, shared-world versus 2-4, same-screen co-op 2-4, same-screen versus 2-4, split-screen co-op 2, split-screen versus 2', players: '1-4' }, moments: 11 },
  { id: 'play', slug: 'my-3d2dge', file: 'index.html', name: 'my-3D2dge' }
];
Object.assign(PAGES[1], { type: PAGES[0].type, session: PAGES[0].session, moments: PAGES[0].moments });   // (its home is Emberdeep: it plays what that plays, D250)
const OWN = ['hub:tags'];   // (the play file's own words among its tags: tools/build.mjs PLAY_HUB)
/** a head's hub:* tags, in order: ['hub:type Game', ...], those named in but left out */
const tagsIn = (html, but = []) => [...html.slice(0, html.indexOf('</head>')).matchAll(/<meta name="(hub:[\w-]+)" content="([^"]*)">/g)].filter(m => !but.includes(m[1])).map(m => m[1] + ' ' + m[2]);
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

/** the checker's JSON report on a page or a package (offline unless --online or --library), or null with why */
function checker(target) {
  const run = spawnSync(process.execPath, [join(root, 'vendor/hub/catalogue-check.mjs'), target, ...(ONLINE ? (LIBRARY ? ['--library', resolve(LIBRARY)] : []) : ['--offline']), '--json'], { encoding: 'utf8', maxBuffer: 1 << 26 });
  try { return { report: JSON.parse(run.stdout) }; } catch (e) { return { why: (run.stderr || run.stdout || e.message).trim().slice(0, 300) }; }
}
/** one game of a report held to its page P: where (the file's name in what is printed), html (its text), game (the
 *  report's entry), others (the report's own problems, the package's), pkg (it is the package's copy: the screenshots
 *  count, and it must be named, stamped and marked as the package's) */
function hold(P, where, html, game, others, pkg) {
  const all = [...others, ...(game ? game.problems : [])];
  const packageOnly = p => !pkg && /^no screenshots|^covers\//.test(p.text);
  const errors = all.filter(p => p.level === 'error' && !packageOnly(p)), notes = all.filter(p => p.level !== 'error');
  check(`${where}: the checker passes it (${game ? game.checks : 0} checks${pkg ? ', its screenshots among them' : ''})`, !!game && !errors.length, errors.map(p => p.text).slice(0, 4).join(' | '));
  for (const n of notes) {
    const a = ACCEPTED.find(A => A.pages.includes(P.id) && A.test(n.text, html));
    const taken = !a && P.id === 'emberdeep' && /^emberdeep is on the wall as /.test(n.text);   // (never accepted: D244)
    check(`${where}: the ${n.level === 'note' ? 'note (·)' : 'note'} "${n.text.slice(0, 110)}${n.text.length > 110 ? '…' : ''}"${a ? ' stays: ' + a.why : ''}`, !!a,
      a ? '' : taken ? 'the wall\'s emberdeep is another game: this would be its next build. A renaming call for the owner (D244), never written down here' : 'not one written down: fix it, or add it to ACCEPTED with its reason (and to docs/HANDOFF-52IN1.md)');
  }
  const f = game ? game.fields : {};
  const sessionOk = Object.entries(P.session).every(([k, v]) => (f[k] ?? null) === v), says = JSON.stringify(Object.fromEntries(Object.keys(P.session).map(k => [k, f[k] ?? null])));
  check(`${where}: on the wall as ${JSON.stringify(f.name)}${f.tagline ? ' — ' + f.tagline : ''}, a ${f.type}, ${says}`, f.name === P.name && f.type === P.type && sessionOk && (f.tagline || '').length <= 60,
    f.name === P.name && f.type === P.type && sessionOk ? '' : `want ${P.name}, a ${P.type}, ${JSON.stringify(P.session)}`);
  if (P.moments !== undefined) {   // (the checker's own reading of hub:moment: its problems are errors above)
    const tags = [...html.slice(0, html.indexOf('</head>')).matchAll(/<meta name="hub:moment" content="([^"]*)">/g)].map(m => m[1]), read = readMoments(tags);
    check(`${P.file}: ${read.moments.length} hub:moment tags read (${read.moments.map(m => m.id).join(', ')}), ${P.moments} as the plan says`, read.moments.length === P.moments && !read.problems.length, read.problems.join('; '));
  }
  if (P.id === 'play') {
    const its = tagsIn(html, OWN), home = tagsIn(readFileSync(join(root, PAGES[0].file), 'utf8'), OWN), odd = its.filter(t => !home.includes(t)).concat(home.filter(t => !its.includes(t)));
    check(`${where}: its ${its.length} hub tags are Emberdeep's, in their order (its own: ${OWN.join(', ')})`, its.length > 20 && its.join('\n') === home.join('\n'), odd.slice(0, 4).join(' | '));
  }
  const L = linesCheck(html);
  check(`${where}: its lines blocks pass tools/lines.mjs --check`, !L.errors.length, L.errors.slice(0, 3).join(' | '));
  const head = P.translated ? Buffer.byteLength(html.slice(0, html.indexOf('</head>'))) : headBytes(html), file = Buffer.byteLength(html);
  if (!P.translated) {
    check(`${where}: its head is ${head.toLocaleString('en-US')} B, 52in1's client left out, within ${LIMITS.head.toLocaleString('en-US')} (D125)`, head <= LIMITS.head);
    if (pkg) check(`${where}: ${file.toLocaleString('en-US')} B, within ${LIMITS.file.toLocaleString('en-US')} (tools/play.mjs LIMITS.file)`, file <= LIMITS.file);
  } else {   // (D154: 52in1 weighs a head's catalogue entry, not its lines; the translations go in the head too)
    const entry = Buffer.byteLength(JSON.stringify(Object.assign({}, f, { icon: undefined }))), B = readBlock(html) || { lines: {} };
    const one = perLanguage(B.lines), all = file + LANGUAGES * one, M = n => (n / MiB).toFixed(1) + ' MiB';
    check(`${where}: its catalogue entry is ${entry.toLocaleString('en-US')} B, within ${ENTRY_BYTES.toLocaleString('en-US')} (what 52in1 weighs of a head; its head is ${head.toLocaleString('en-US')} B: D154)`, entry <= ENTRY_BYTES);
    check(`${where}: ${M(file)}, and with ${LANGUAGES} translations of about ${Math.round(one / 1024)} KB each ${M(all)}, within ${M(PAGE_BYTES)} (a game in one file: D154)`, all <= PAGE_BYTES);
  }
  const standalone = /<meta name="my3d2dge:standalone" content="1">/.test(html.slice(0, html.indexOf('</head>')));
  check(`${where}: not marked as standing alone (D148)`, !standalone);
  if (pkg) {
    const left = html.split('dev-build').length - 1;
    check(`${where}: stamped (no dev-build left: tools/stamp.mjs)`, !left, left + ' left');
    check(`${where}: named ${P.slug}-v${VERSION}.html, this build (package.json's version), the wall's ${P.slug}`, basename(where) === `${P.slug}-v${VERSION}.html` && game && game.slug === P.slug && game.version === VERSION, game ? `slug ${game.slug}, version ${game.version}` : '');
  }
}

if (!PACKAGE) {
  console.log(`2. the pages, as 52in1's checker reads them (${ONLINE ? 'compared with the wall' : 'offline'})`);
  for (const P of PAGES) {
    const path = join(root, P.file);
    if (!existsSync(path)) { check(P.file + ': built', false, 'not there: run node tools/build.mjs'); continue; }
    const html = readFileSync(path, 'utf8'), { report, why } = checker(path);
    if (!report) { check(P.file + ': the checker ran', false, why); continue; }
    hold(P, P.file, html, report.games[0], report.problems, false);
  }
} else {
  console.log(`2. the package ${relative(root, PACKAGE) || PACKAGE}, as 52in1's checker reads it (${ONLINE ? 'compared with the wall' : 'offline'}), the screenshots counting`);
  const { report, why } = existsSync(join(PACKAGE, 'games')) ? checker(PACKAGE) : { why: 'no games/ in it: node tools/package.mjs writes one' };
  if (!report) check(`${PACKAGE}: the checker ran`, false, why);
  else {
    if (report.library) console.log('  (' + report.library + ')');
    const own = report.problems;
    check(`the package: no problem of its own (only games/ and covers/, a cover folder for each game)`, !own.length, own.map(p => p.text).slice(0, 4).join(' | '));
    const HANDED = PAGES.filter(P => P.id === 'play');   // (the one game: D250)
    for (const P of HANDED) {
      const game = report.games.find(g => g.slug === P.slug);
      if (!game) { check(`the package holds ${P.slug} (${P.file})`, false, 'games/: ' + report.games.map(g => g.path).join(', ')); continue; }
      hold(P, game.path, readFileSync(join(PACKAGE, game.path), 'utf8'), game, [], true);
    }
    const strangers = report.games.filter(g => !HANDED.some(P => P.slug === g.slug));
    check(`the package holds nothing but ${HANDED.map(P => P.slug).join(' and ')}`, !strangers.length, strangers.map(g => g.path).join(', '));
    check(`the checker's verdict: ${report.ok ? 'every game passes' : 'a game fails'}`, report.ok);
  }
}

console.log(problems.length ? `\n${problems.length} FAILED:\n  ` + problems.join('\n  ') : '\nThe catalogue: all checks passed.');
process.exit(problems.length ? 1 : 0);
