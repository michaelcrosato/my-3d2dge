// The package for 52in1 (docs/HANDOFF-52IN1.md, Part L; 52in1's AI Hub Catalogue v1, "The package" and "The
// screenshots"): after a build, the folder 52in1's importer takes in (pnpm ingest, the owner's to run: Part M), laid out
// as the hub is:
//   examples/PACKAGE/
//     games/emberdeep-vX.Y.Z.html    examples/emberdeep.html, stamped (tools/stamp.mjs) and marked as standing alone:
//                                    <meta name="my3d2dge:standalone" content="1"> before its </head> (A5, D148)
//     covers/emberdeep/0.jpg 1.jpg 2.jpg
//     games/my-3d2dge-vX.Y.Z.html    index.html (the play file), stamped
//     covers/my-3d2dge/0.jpg 1.jpg 2.jpg
// X.Y.Z is package.json's version (a name ending in a version makes a build of the game named without it, its slug; but
// 52in1's importer never adds a build to a game already on the wall: the plan's Part M says how a build there is replaced).
// The stamp is '<commit> <the commit's date>', so one commit packaged on any day gives the same games byte for byte.
// The covers (Playwright, Chromium): a 960 x 720 window at device scale 2, a baseline JPEG at quality 90 (1920 x 1440),
// in English (?lang=en, locale en-US), outside a session, a fresh context each (no storage), on tools/filmstrip.mjs's
// repeatable clock (seed 1: two runs give the same frames), served from the package (each page from games/, as 52in1
// serves it): 0.jpg the title as it opens, 3.6 s in (before the attract mode's 10 s); then moments of play: a staged
// scene under ?noui (only the picture: src/emberdeep/91-attract.js), opened by its deep link #scene/<id> and taken at
// the second GAMES names (at: read off the frames around the clip's own shot, REG.scene[id].shot, where the subject
// stands clear, not behind a pillar or in a flash), or a place of the Lantern Quarter by its route (#museum) with the
// HUD hidden by the player's own key (H), 2 s after the boot. Emberdeep: the Cinder King's throne and the Proving
// Grounds; the play file (whose home is Emberdeep: it passes #scene/ and #museum on): the Hall of the Road (the museum of
// the games that led to Emberdeep, the engine's own place) and the Codex at depth 9. When a clip changes, read its
// frames again and choose its second anew.
// Each is taken once the boot screen is gone, its boot settled with no error, and no error in the console; then each
// strip is held to 52in1's checker (stripProblems: 1920 x 1440, baseline, quality 90 exactly, three different, and
// 54,000 B or more: its "very little in it" fails here too) and to two of its own: each frame decoded in the page to a
// 64 x 48 luminance has a standard deviation over 12 (not blank), and every two frames of a strip differ by more than 6
// levels on average (no two alike). Then read every frame before the package is handed in.
// Where it may write: a folder under check-output/ (a trial; the default, and the suite's check-output/package), or
// examples/PACKAGE, the hand-in, which only --check writes: it deletes the old one first, builds the new one in
// check-output/package-handin and moves it to examples/PACKAGE only when every check has passed (a failed run leaves no
// package there, and its own in check-output/package-handin to look at). Nothing else: it starts by deleting the folder.
// examples/PACKAGE is git-ignored (.gitignore): the repository keeps no binary files, and the covers are JPEGs, so they
// are written, never committed; the doctrine check reads only what git sees (tracked files and untracked ones not
// ignored), .ignore keeps examples/ out of searches, tools/stamp.mjs lists examples/ without going into its folders, and
// the build deletes only dist/handoff: it never cleans or rewrites the package. So a rebuild or a new version leaves
// the package of the build before it in place until this tool runs again (each run says so when it finds one): hand
// in only what a --check run has just written.
// Before it writes:
//   - the built pages are current: each page's engine version (const E = { version: ...) is package.json's, and each
//     still carries the build's placeholder (a repository stamped by npm run stamp is not packaged);
//   - for the hand-in (--check, examples/PACKAGE), a clean tree: git status shows no change under engine/, src/,
//     tools/, vendor/, package.json, examples/emberdeep.html or index.html, so the pages are the committed build of
//     committed sources; --force packages anyway, stamped '<commit>-dirty'. A trial under check-output/ never refuses:
//     a dirty tree is stamped '<commit>-dirty'.
// Then, with
//   --test   the suite (tools/test-run.mjs 'package'): node tools/catalogue-test.mjs --package <out>, offline (each game
//            held to its page as 52in1's checker reads the package, the covers counting), and the covers' own checks
//   --check  every check of the plan's L3 (Part L), as the catalogue's "Checks" asks before a package is handed in:
//            0. the covers as above, and their checks (as --test)
//            1. the pin is current: 52in1's live lib/hub/ files (session client, harness, checker) are the ones
//               vendor/hub/ pins (read over the network, nothing written; a difference means the standards moved:
//               re-pin with node tools/vendor-hub.mjs --update in a version of its own, read what changed, start again)
//            2. the checker against the wall: node tools/catalogue-test.mjs --package <out> --online (--library
//               <games.json>: a copy of it), every note written down; and the checker's own list, as 52in1 prints it
//            3. the harness: node tools/hub-test.mjs <the package's Emberdeep> --no-fixture: every online mode its head
//               names at hub-check's counts on the poor network, the host leaving, a server, its client pristine, the
//               page on its own, and the finish (two autopilots to depth 1's waystone)
//            4. a browser: each game fills the window at 1600 x 900, 2100 x 900 and 1200 x 900 (and follows a resize
//               between them), at 390 x 844 and 844 x 390 on a phone (device scale 3, touch): the canvas the whole
//               viewport (to half a pixel), the picture's offset OX and OY 0 or less (the picture may overfill by a
//               pixel: W = ceil(width / S)); the three test languages: Emberdeep by node tools/ed-lang-test.mjs <its copy>,
//               the play file's title, #quarter and ?list in ?lang=en-XA, zh-XC and ar-XB (the language shown, E.lang.code
//               and <html lang>; E.lang.dir right to left in ar-XB, as the game draws it: the page's own dir stays, for
//               52in1's languages standard sets it only in a layout built to mirror; the list, which is English, keeping
//               ?lang= on every link), and its title read by node tools/ed-lang-test.mjs <its copy> --screens title
//               (Emberdeep's title with its seven entries, at the three sizes); no console error anywhere. Screenshots in
//               check-output/package-check/ (fill/, lang/, ed-lang/, play-lang/), to be read
//            5. the attract mode: node tools/ed-attract-test.mjs --page <the package's Emberdeep>
//            6. the size: 25 MiB a file (the checker), Emberdeep with 79 translations within it and the play file within
//               tools/play.mjs LIMITS (catalogue-test, in 2)
//            Each check's output is in check-output/package-check/<check>.log; a summary at the end. About 25 minutes.
// Usage: node tools/package.mjs [--out <dir>] [--test | --check [--library <games.json>]] [--no-covers] [--force]
//   (run node tools/build.mjs first; --out defaults to check-output/package, and with --check to examples/PACKAGE; a
//   --check with --out under check-output/ is a trial of every check). The hand-in, from a clean main:
//   node tools/build.mjs && node tools/package.mjs --check
// Exit code 1 when it refuses or a check fails. It never publishes: handing the package in is the owner's (Part M).
import { readFileSync, writeFileSync, existsSync, mkdirSync, rmSync, statSync, renameSync, readdirSync, createWriteStream } from 'node:fs';
import { join, dirname, resolve, relative, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync, spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { createHash } from 'node:crypto';
import { stampOf, stampText, PLACEHOLDER } from './stamp.mjs';
import { repeatable } from './filmstrip.mjs';
import { HUB } from './vendor-hub.mjs';
import { jpegInfo, stripProblems, slugOf } from '../vendor/hub/catalogue-check.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2), opt = k => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : null; }, has = k => args.includes('--' + k);
const TEST = has('test'), CHECK = has('check'), FORCE = has('force'), COVERS = !has('no-covers'), LIBRARY = opt('library') ? resolve(opt('library')) : null;
const HANDIN = join(root, 'examples', 'PACKAGE'), TRIALS = join(root, 'check-output'), DEST = opt('out') ? resolve(opt('out')) : CHECK ? HANDIN : join(TRIALS, 'package');
const STAGE = join(TRIALS, 'package-handin'), OUT = DEST === HANDIN ? STAGE : DEST;   // (the hand-in is built here, and moved to examples/PACKAGE once every check has passed)
const CHECKS = join(TRIALS, 'package-check');   // (what --check writes beside the package: a package holds games/ and covers/ alone)
const VERSION = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')).version, rel = p => { const r = relative(root, p).split(sep).join('/'); return r.startsWith('..') ? p : r; };
const stop = m => { console.error('package: ' + m); process.exit(1); };
const MiB = 1024 * 1024, KB = n => (n / 1024).toFixed(1) + ' KB';

/** the games: each one's slug, the built page it is made from, whether its copy stands alone, and its covers: 0 the title
 *  as it opens; then a staged scene under ?noui (a clip of src/emberdeep/91-reel.js) at its second, at (else the clip's
 *  own shot), or a house of the Lantern Quarter by its route (#museum), the HUD hidden by the player's key (H) */
const GAMES = [
  { slug: 'emberdeep', from: 'examples/emberdeep.html', standalone: true, shots: [{ title: true },
    { scene: 'molten-throne', at: 20 },     // (the King whole, his flaming sweep at the hero, the throne behind: at 14 he stands see-through, the hero behind him)
    { scene: 'proving-grounds', at: 15 }] },   // (the Frost Nova round the hero in the pack: at 16 he stands idle between waves)
  { slug: 'my-3d2dge', from: 'index.html', standalone: false, shots: [{ title: true },
    { route: 'museum', hide: 'KeyH' },      // (the Hall of the Road: its exhibits and Wren, the curator; the place that is the engine's own)
    { scene: 'codex', at: 5 }] }            // (the Codex in flight over a fight: at 12 the frame's lower half is an empty floor)
].map(G => ({ ...G, file: `${G.slug}-v${VERSION}.html` }));
const TITLE_FRAMES = 216, ROUTE_FRAMES = 120;   // (3.6 s on the title: its fade-in done, before the attract mode's 10 s; 2 s in a room)

/* ---------- 1. where, and whether the build is the one to package ---------- */
if (TEST && CHECK) stop('--test or --check, not both');
const mine = d => d.startsWith(TRIALS + sep) && d !== CHECKS && d !== STAGE && !CHECKS.startsWith(d + sep) && !d.startsWith(CHECKS + sep) && !STAGE.startsWith(d + sep) && !d.startsWith(STAGE + sep);
if (DEST !== HANDIN && !mine(DEST))
  stop(`it writes only a folder under check-output/ (a trial) or, with --check, examples/PACKAGE (the hand-in), not ${rel(DEST) || DEST}: it starts by deleting the folder`);
if (DEST === HANDIN && !CHECK) stop('examples/PACKAGE is the hand-in, which only --check writes (once every check has passed): a trial goes under check-output/ (the default, check-output/package)');
for (const G of GAMES) {
  const f = join(root, G.from);
  if (!existsSync(f)) stop(`${G.from} is not built: run node tools/build.mjs`);
  const html = readFileSync(f, 'utf8'), v = (/const E = \{ version: '([^']+)'/.exec(html) || [])[1];
  if (v !== VERSION) stop(`${G.from} is the build of ${v || 'no version'}, package.json says ${VERSION}: run node tools/build.mjs`);
  if (!html.includes(PLACEHOLDER)) stop(`${G.from} carries no ${PLACEHOLDER} placeholder (stamped in the repository?): run node tools/build.mjs`);
}
const git = (...a) => { try { return execFileSync('git', a, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(); } catch (e) { return null; } };
const commit = git('rev-parse', 'HEAD') || 'unknown', date = git('show', '-s', '--format=%cs', 'HEAD') || new Date().toISOString().slice(0, 10);
const changed = git('status', '--porcelain', '--', 'engine', 'src', 'tools', 'vendor', 'package.json', 'examples/emberdeep.html', 'index.html');
const dirty = changed === null || changed !== '';
if (dirty && DEST === HANDIN && !FORCE)
  stop(`the tree is not committed (${changed === null ? 'not a git checkout' : changed.split('\n').slice(0, 5).map(l => l.trim()).join(', ') + (changed.split('\n').length > 5 ? ', ...' : '')}): a package to hand in is the committed build of committed sources. Commit, rebuild and run again; or --force (stamped ${commit.slice(0, 7)}-dirty); or a trial: --out check-output/package`);
const stamp = stampOf({ commit, date, dirty });

/* ---------- 2. the games ---------- */
{ // (a package of another build waiting in examples/PACKAGE is not this one: said, and left, but by the hand-in)
  const old = existsSync(join(HANDIN, 'games')) ? readdirSync(join(HANDIN, 'games')).filter(f => !f.endsWith(`-v${VERSION}.html`)) : [];
  if (old.length && DEST !== HANDIN) console.log(`package: note: examples/PACKAGE holds another build's package (${old.join(', ')}), not v${VERSION}'s: only a --check run writes the one to hand in`);
}
if (DEST === HANDIN) rmSync(HANDIN, { recursive: true, force: true });   // (the old hand-in goes first: after a failed run there is none)
rmSync(OUT, { recursive: true, force: true });
mkdirSync(join(OUT, 'games'), { recursive: true });
const results = [], ok = (what, pass, detail) => { results.push({ what, pass, detail }); console.log(`  ${pass ? 'ok  ' : 'FAIL'} ${what}${detail ? ': ' + detail : ''}`); };
console.log(`package: ${rel(OUT)}${DEST === HANDIN ? ' (the hand-in: moved to examples/PACKAGE once every check has passed)' : ''}, v${VERSION}, stamped ${stamp}${dirty ? ' (the tree is not committed)' : ''}`);
for (const G of GAMES) {
  let { text, n } = stampText(readFileSync(join(root, G.from), 'utf8'), stamp);
  const head = text.indexOf('</head>');
  if (head < 0) stop(`${G.from} has no </head>`);
  if (G.standalone) text = text.slice(0, head) + '<meta name="my3d2dge:standalone" content="1">\n' + text.slice(head);   // (A5's flag, D148: 57-quarter.js reads it)
  writeFileSync(join(OUT, 'games', G.file), text);
  const { slug, version } = slugOf(G.file.replace(/\.html$/, ''));
  console.log(`  games/${G.file}: ${(Buffer.byteLength(text) / MiB).toFixed(2)} MiB, from ${G.from}, ${n} placeholder${n === 1 ? '' : 's'} stamped${G.standalone ? ', marked as standing alone' : ''}; on the wall ${slug}, build ${version}`);
  if (slug !== G.slug || version !== VERSION) stop(`games/${G.file} would be ${slug} ${version} on the wall, not ${G.slug} ${VERSION}`);
}

/* ---------- a server for the package, and a browser ---------- */
const TYPES = { '.html': 'text/html; charset=utf-8', '.jpg': 'image/jpeg', '.js': 'text/javascript', '.json': 'application/json' };
/** a static server rooted at dir (the package: each page from games/, as 52in1 serves it) */
async function serve(dir) {
  const server = createServer((req, res) => {
    const path = decodeURIComponent(new URL(req.url, 'http://x').pathname), f = join(dir, path);
    if (path === '/favicon.ico') { res.writeHead(204); res.end(); return; }
    if (!f.startsWith(dir + sep) || !existsSync(f) || !statSync(f).isFile()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'content-type': TYPES[extname(f)] || 'application/octet-stream', 'cache-control': 'no-store' }); res.end(readFileSync(f));
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  return { server, base: 'http://127.0.0.1:' + server.address().port };
}
let chromium = null, browser = null;
const launch = async () => {
  if (!browser) { ({ chromium } = await import('./browser.mjs')); browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--autoplay-policy=no-user-gesture-required'] }); }
  return browser;
};
/** a fresh context and page (no storage) with every console error and page error collected in page.errors */
async function open(o) {
  const ctx = await (await launch()).newContext({ locale: 'en-US', ...o }), page = await ctx.newPage();
  page.errors = [];
  page.on('pageerror', e => page.errors.push('page error: ' + e.message));
  page.on('console', m => { if (m.type() === 'error') page.errors.push('console: ' + m.text()); });
  page.ctx = ctx;
  return page;
}
/** in the page: the boot screen gone, the boot settled (and how), the game's place: { gone, settled, bootError, mode, scene, inside, hud, staged, t, shots, clips } */
const where = page => page.evaluate(() => {
  const g = window.My3D2dge && My3D2dge.current, b = document.getElementById('e3-boot'), X = window.__ed;
  if (g && g.booted && !window.__pk) { window.__pk = { settled: false }; g.booted.then(() => { window.__pk.settled = true; }); }
  const c = X && X.ED.staged;
  return { gone: !!g && (!b || b.hidden || b.style.display === 'none'), settled: !!(window.__pk && window.__pk.settled), bootError: g && g.bootError ? String(g.bootError.message || g.bootError) : null,
    mode: X ? X.ED.mode : null, scene: g ? g.sceneName : null, inside: X && X.ED.L ? X.ED.L.inside || null : null, hud: X ? !X.UI.hideHud : null, staged: c ? c.id : null, t: c ? c.t : null, clips: X ? Object.keys(X.REG.scene).filter(id => X.REG.scene[id].clip) : [], shots: X ? Object.fromEntries(Object.keys(X.REG.scene).map(id => [id, X.REG.scene[id].shot])) : {} };
});

/* ---------- 3. the covers ---------- */
const frames = {};   // slug -> Map(name -> bytes)
if (COVERS) {
  console.log('the covers: 960 x 720 at device scale 2, JPEG quality 90, ?lang=en, the repeatable clock (seed 1)');
  const { server, base } = await serve(OUT);
  try {
    for (const G of GAMES) {
      mkdirSync(join(OUT, 'covers', G.slug), { recursive: true });
      frames[G.slug] = new Map();
      for (const [i, S] of G.shots.entries()) {
        const name = i + '.jpg', page = await open({ viewport: { width: 960, height: 720 }, deviceScaleFactor: 2 });
        await page.addInitScript(repeatable, [1, 60]);
        const url = `${base}/games/${G.file}?lang=en${S.scene ? '&noui=1#scene/' + S.scene : S.route ? '#' + S.route : ''}`;
        await page.goto(url);
        // the game stepped 6 frames at a time until its boot has settled and the shot's moment has come (counted in its
        // own frames, so every run takes the same frame); then the boot screen's fade, which the browser runs on its own
        // clock (0.4 s), waited out without a step
        let w = null, frame = 0, held = 0, why = '', hid = false;
        const second = () => S.at !== undefined ? S.at : w && w.shots[S.scene], room = () => w.mode === 'town' && w.inside === S.route;
        for (; frame < 60 * 120; frame += 6) {   // (two minutes of the game's time at most)
          await page.evaluate(n => window.__film && window.__film.tick(n), 6);
          w = await where(page);
          if (w.bootError || page.errors.length) break;
          if (!w.settled) continue;
          if (S.title) { if (w.mode === 'title' && !w.staged && (held += 6) >= TITLE_FRAMES) break; }
          else if (S.route) {
            if (!room()) continue;
            if (S.hide && !hid) { await page.keyboard.down(S.hide); await page.evaluate(n => window.__film.tick(n), 2); await page.keyboard.up(S.hide); hid = true; }   // (the player's own key: Hide HUD)
            if ((held += 6) >= ROUTE_FRAMES) break;
          } else {
            if (!w.clips.includes(S.scene)) { why = `${S.scene} is no clip of the page (its clips: ${w.clips.join(', ')})`; break; }
            if (w.staged === S.scene && w.t >= second()) break;
          }
        }
        await page.waitForFunction(() => { const b = document.getElementById('e3-boot'); return !b || b.hidden || b.style.display === 'none'; }, null, { timeout: 15000, polling: 100 }).catch(() => {});
        w = await where(page);
        const want = S.title ? `the title, ${(TITLE_FRAMES / 60).toFixed(1)} s in` : S.route ? `#${S.route}, ${(ROUTE_FRAMES / 60).toFixed(1)} s in${S.hide ? ', the HUD hidden (' + S.hide + ')' : ''}` : `${S.scene} at ${second()} s${S.at !== undefined ? ' (its shot ' + (w && w.shots[S.scene]) + ')' : ''}`;
        const there = w && w.gone && w.settled && !w.bootError && !why && (S.title ? w.mode === 'title' && !w.staged && held >= TITLE_FRAMES
          : S.route ? room() && held >= ROUTE_FRAMES && (!S.hide || w.hud === false) : w.staged === S.scene && w.t >= second());
        if (there && !page.errors.length) {
          const jpg = await page.screenshot({ type: 'jpeg', quality: 90 });
          writeFileSync(join(OUT, 'covers', G.slug, name), jpg);
          frames[G.slug].set(name, jpg);
        }
        ok(`covers/${G.slug}/${name}: ${want} (${url.slice(base.length)})`, there && !page.errors.length,
          there && !page.errors.length ? `${KB(frames[G.slug].get(name).length)}, frame ${frame}` : why || (page.errors.slice(0, 3).join(' | ') || JSON.stringify(w && { gone: w.gone, settled: w.settled, bootError: w.bootError, mode: w.mode, scene: w.scene, inside: w.inside, hud: w.hud, staged: w.staged, t: w.t })));
        await page.ctx.close();
      }
    }
  } finally { server.close(); }
  // 52in1's checker on each strip (any problem fails, its size warning too), then each frame's light and how the frames differ
  const page = await open({ viewport: { width: 200, height: 200 } });
  for (const G of GAMES) {
    const strip = frames[G.slug];
    if (strip.size < 3) continue;
    const probs = stripProblems(strip, `covers/${G.slug}`, { big: true });
    ok(`covers/${G.slug}: 52in1's checker (1920 x 1440, baseline, quality 90, three different, 54,000 B or more)`, !probs.length, probs.map(p => p.text).join(' | ') ||
      [...strip].map(([n, b]) => { const j = jpegInfo(b); return `${n} ${j.width}x${j.height} q${j.quality}${j.exact ? '' : '?'}${j.progressive ? ' progressive' : ''} ${KB(b.length)}`; }).join(', '));
    const lum = await page.evaluate(async urls => Promise.all(urls.map(u => new Promise((res, rej) => {
      const img = new Image(); img.onerror = () => rej(new Error('not decoded'));
      img.onload = () => { const c = document.createElement('canvas'); c.width = 64; c.height = 48; const x = c.getContext('2d'); x.drawImage(img, 0, 0, 64, 48); const d = x.getImageData(0, 0, 64, 48).data, out = [];
        for (let i = 0; i < d.length; i += 4) out.push(.299 * d[i] + .587 * d[i + 1] + .114 * d[i + 2]); res(out); };
      img.src = u;
    }))), [...strip.values()].map(b => 'data:image/jpeg;base64,' + b.toString('base64')));
    const names = [...strip.keys()], stat = l => { const m = l.reduce((a, b) => a + b, 0) / l.length; return { mean: m, sd: Math.sqrt(l.reduce((a, b) => a + (b - m) ** 2, 0) / l.length) }; };
    names.forEach((n, i) => { const s = stat(lum[i]); ok(`covers/${G.slug}/${n}: not blank (luminance ${s.mean.toFixed(1)}, its spread ${s.sd.toFixed(1)} over 12)`, s.sd > 12); });
    for (let a = 0; a < names.length; a++) for (let b = a + 1; b < names.length; b++) {
      const d = lum[a].reduce((s, v, k) => s + Math.abs(v - lum[b][k]), 0) / lum[a].length;
      ok(`covers/${G.slug}: ${names[a]} and ${names[b]} differ (a mean of ${d.toFixed(1)} levels, over 6)`, d > 6);
    }
  }
  await page.ctx.close();
}

/* ---------- 4. the checks ---------- */
mkdirSync(CHECKS, { recursive: true });
/** a tool of the repository's, its output shown and kept in check-output/package-check/<log>.log: its exit code */
function run(log, cmd, a) {
  console.log(`\n$ ${[cmd, ...a].join(' ')}`);
  const out = createWriteStream(join(CHECKS, log + '.log'));
  return new Promise(done => {
    const p = spawn(cmd, a, { cwd: root, stdio: ['ignore', 'pipe', 'pipe'] });
    for (const s of [p.stdout, p.stderr]) s.on('data', d => { process.stdout.write(d); out.write(d); });
    p.on('close', code => { out.end(); done(code); });
  });
}
const node = process.execPath, ember = rel(join(OUT, 'games', GAMES[0].file)), play = rel(join(OUT, 'games', GAMES[1].file)), offline = TEST || !CHECK;
if (TEST || CHECK) {
  if (CHECK) {   // 1. the pin is current (read, never written)
    const differ = [];
    for (const [name, pin] of Object.entries(HUB.PINS)) {
      try { const r = await fetch(HUB.source + name, { signal: AbortSignal.timeout(30000) }); if (!r.ok) throw new Error(r.status + ' ' + r.statusText); if (createHash('sha256').update(Buffer.from(await r.arrayBuffer())).digest('hex') !== pin) differ.push(name); }
      catch (e) { differ.push(name + ' (' + e.message + ')'); }
    }
    ok(`52in1's live lib/hub/ files are the ones vendor/hub/ pins (${HUB.source}, client ${HUB.client})`, !differ.length, differ.length ? differ.join(', ') + ': the standards moved: re-pin (node tools/vendor-hub.mjs --update) in a version of its own, read what changed, and start again' : '');
  }
  // 2. the checker: each game held to its page (catalogue-test), then the checker's own list as 52in1 prints it
  const where2 = offline ? [] : LIBRARY ? ['--library', LIBRARY] : ['--online'];
  ok(`node tools/catalogue-test.mjs --package ${rel(OUT)} ${where2.join(' ') || '(offline)'}`, await run('catalogue', node, ['tools/catalogue-test.mjs', '--package', rel(OUT), ...where2]) === 0);
  await run('checker', node, ['vendor/hub/catalogue-check.mjs', rel(OUT), ...(offline ? ['--offline'] : LIBRARY ? ['--library', LIBRARY] : [])]);   // (its verdict is catalogue-test's to judge: printed to be read and pasted)
}
if (CHECK) {
  // 4. a browser: the window filled at every shape, the play file's test languages (Emberdeep's: ed-lang-test, below)
  const { server, base } = await serve(OUT);
  mkdirSync(join(CHECKS, 'fill'), { recursive: true }); mkdirSync(join(CHECKS, 'lang'), { recursive: true });
  const boot = async page => {   // (the boot settled, its screen gone; then a moment of play)
    await page.waitForFunction(() => { const g = window.My3D2dge && My3D2dge.current, b = document.getElementById('e3-boot');
      if (g && g.booted && !window.__pk) { window.__pk = { settled: false }; g.booted.then(() => { window.__pk.settled = true; }); }
      return !!(g && g.screen && window.__pk && window.__pk.settled && (!b || b.hidden || b.style.display === 'none')); }, null, { timeout: 90000, polling: 200 });
    await page.waitForTimeout(1500);
  };
  const filled = page => page.evaluate(() => { const s = My3D2dge.current.screen, r = s.canvas.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height, vw: innerWidth, vh: innerHeight, OX: s.OX, OY: s.OY, S: s.S, W: s.W, H: s.H }; });
  const fills = f => Math.abs(f.x) <= .5 && Math.abs(f.y) <= .5 && Math.abs(f.w - f.vw) <= .5 && Math.abs(f.h - f.vh) <= .5 && f.OX <= 0 && f.OY <= 0;
  const says = f => `canvas ${f.w}x${f.h} at ${f.x},${f.y} in ${f.vw}x${f.vh}; ${f.W}x${f.H} at ${f.S}x, OX ${f.OX}, OY ${f.OY}`;
  try {
    for (const G of GAMES) {
      for (const [w, h, phone] of [[1600, 900], [2100, 900], [1200, 900], [390, 844, true], [844, 390, true]]) {
        const page = await open(phone ? { viewport: { width: w, height: h }, deviceScaleFactor: 3, isMobile: true, hasTouch: true } : { viewport: { width: w, height: h } });
        let f = null;
        try { await page.goto(`${base}/games/${G.file}?lang=en`); await boot(page); f = await filled(page); await page.screenshot({ path: join(CHECKS, 'fill', `${G.slug}-${w}x${h}.png`) }); } catch (e) { page.errors.push(e.message.split('\n')[0]); }
        ok(`${G.slug} fills ${w} x ${h}${phone ? ' (a phone, 3x, touch)' : ''}, no error`, !!f && fills(f) && !page.errors.length, f ? says(f) + (page.errors.length ? '; ' + page.errors.slice(0, 2).join(' | ') : '') : page.errors.join(' | '));
        if (w === 1600) for (const [w2, h2] of [[2100, 900], [1200, 900], [1600, 900]]) {   // (it follows a resize)
          await page.setViewportSize({ width: w2, height: h2 }); await page.waitForTimeout(700);
          const f2 = await filled(page).catch(e => null);
          ok(`${G.slug} follows a resize from 1600 x 900 to ${w2} x ${h2}`, !!f2 && fills(f2) && !page.errors.length, f2 ? says(f2) : 'no screen');
        }
        await page.ctx.close();
      }
    }
    const P = GAMES[1];
    for (const code of ['en-XA', 'zh-XC', 'ar-XB']) for (const [route, search, hash] of [['title', `?lang=${code}`, ''], ['quarter', `?lang=${code}`, '#quarter'], ['list', `?list&lang=${code}`, '']]) {
      const page = await open({ viewport: { width: 1280, height: 720 } });
      let r = null;
      try {
        await page.goto(`${base}/games/${P.file}${search}${hash}`);
        if (route === 'list') { await page.waitForFunction(() => document.querySelectorAll('a[href]').length > 10, null, { timeout: 60000 }); await page.waitForTimeout(1000); } else await boot(page);
        r = await page.evaluate(code => ({ lang: window.My3D2dge && My3D2dge.lang ? My3D2dge.lang.code : null, dir: window.My3D2dge && My3D2dge.lang ? My3D2dge.lang.dir : null, html: document.documentElement.lang, scene: window.My3D2dge && My3D2dge.current ? My3D2dge.current.sceneName : null,
          links: [...document.querySelectorAll('a[href]')].map(a => a.getAttribute('href')).filter(h => !/^(#|https?:|mailto:)/.test(h)), kept: [...document.querySelectorAll('a[href]')].map(a => a.getAttribute('href')).filter(h => !/^(#|https?:|mailto:)/.test(h)).every(h => h.includes('lang=' + code)) }), code);
        await page.screenshot({ path: join(CHECKS, 'lang', `${code}-${route}.png`) });
      } catch (e) { page.errors.push(e.message.split('\n')[0]); }
      const good = !!r && !page.errors.length && (route === 'list' ? r.links.length > 0 && r.kept : r.lang === code && r.html === code && r.dir === (code === 'ar-XB' ? 'rtl' : 'ltr') && (route !== 'quarter' || r.scene === 'town'));
      ok(`the play file's ${route} in ${code}${route === 'list' ? ' (the list, English: its links keep ?lang=)' : ''}${code === 'ar-XB' && route !== 'list' ? ', right to left' : ''}, no error`, good,
        r ? `${route === 'list' ? r.links.length + ' links, ' + (r.kept ? 'each with lang=' + code : 'not each with lang=' + code + ': ' + r.links.filter(h => !h.includes('lang=' + code)).slice(0, 3).join(', ')) : 'E.lang.code ' + r.lang + ', E.lang.dir ' + r.dir + ', <html lang> ' + r.html + ', scene ' + r.scene}${page.errors.length ? '; ' + page.errors.slice(0, 2).join(' | ') : ''}` : page.errors.join(' | '));
      await page.ctx.close();
    }
  } finally { server.close(); }
  if (browser) { await browser.close(); browser = null; }
  ok(`node tools/ed-lang-test.mjs ${ember} (Emberdeep in the three test languages)`, await run('ed-lang', node, ['tools/ed-lang-test.mjs', ember, '--out', rel(join(CHECKS, 'ed-lang'))]) === 0);
  ok(`node tools/ed-lang-test.mjs ${play} --screens title (the play file's title, its seven entries, in the three test languages)`, await run('play-lang', node, ['tools/ed-lang-test.mjs', play, '--screens', 'title', '--out', rel(join(CHECKS, 'play-lang'))]) === 0);
  // 5. the attract mode; 3. the harness, last (the longest)
  ok(`node tools/ed-attract-test.mjs --page ${ember}`, await run('ed-attract', node, ['tools/ed-attract-test.mjs', '--page', ember]) === 0);
  ok(`node tools/hub-test.mjs ${ember} --no-fixture (every mode its head names, the finish)`, await run('hub', node, ['tools/hub-test.mjs', ember, '--no-fixture']) === 0);
}
if (browser) await browser.close();

/* ---------- the report (and the hand-in moved into place once every check has passed) ---------- */
const failed = results.filter(r => !r.pass), moved = DEST === HANDIN && !failed.length && results.length > 0;
if (moved) renameSync(OUT, HANDIN);
const AT = moved ? HANDIN : OUT;
console.log(`\nthe package ${rel(AT)} (v${VERSION}, stamped ${stamp}):`);
for (const G of GAMES) {
  const f = join(AT, 'games', G.file);
  console.log(`  games/${G.file}  ${(statSync(f).size / MiB).toFixed(2)} MiB (25 MiB a file), ${G.slug} build ${VERSION}`);
  for (const n of ['0.jpg', '1.jpg', '2.jpg']) { const c = join(AT, 'covers', G.slug, n); if (existsSync(c)) console.log(`  covers/${G.slug}/${n}  ${KB(statSync(c).size)}`); }
}
if (TEST || CHECK) console.log(`  (the checks' output: ${rel(CHECKS)}/*.log)`);
console.log(failed.length ? `\n${failed.length} of ${results.length} FAILED:\n  ` + failed.map(r => r.what + (r.detail ? ': ' + r.detail : '')).join('\n  ') + (DEST === HANDIN ? `\nexamples/PACKAGE not written: the package that failed is in ${rel(OUT)}` : '')
  : results.length ? `\npackage: all ${results.length} checks passed${moved ? ', and the package is in examples/PACKAGE' : ''}${COVERS ? '. Read every cover before it is handed in' : ''}.` : '\npackage: written, nothing checked (--test, --check).');
process.exit(failed.length ? 1 : 0);
