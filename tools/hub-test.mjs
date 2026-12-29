// 52in1's session harness as a suite (Chromium): vendor/hub/harness.html?auto=1 plays a page in every online mode its
// head names, as 52in1's hub-check runs it on a game joining the wall (scripts/hub-check.mjs, copied here where it
// matters): served from the repository's root by a static server (the harness and the page share an origin), at
// hub-check's counts (parallel and moments at 1 and 2 players, ghost and a shared world at 2, 3 and 4; once more with
// the host leaving, at 2 or 3; a shared world, for each way it is played, once more at 2 hosted by a copy with no
// player, &scenario=server, and with seat 1 hosting), each on its poor network (&latency=150&jitter=50&loss=5&upload=3&play=8000; &momentMinimum=5 and
// &sendMinimum=30, a new page's). A run fails on any of the harness's checks (window.__hubCheck), on a console line
// starting [AIHub] (the client's warnings) and on an error in the harness's page; and here also on a copy whose E.Hub
// refused a send (S.stats.refused), or two players left in a shared world or ghost race without a picture of one another
// (AIHub.drawn), and at 4 players on a copy not ready within 12 s of the round (in a round of
// moments, of each moment: the harness allows 20), and in a ghost race on a copy of a page that counts its ghosts
// (Emberdeep's __ed.hub.ghostStats) that never drew the n - 1 others at once, and in a shared world run by E.HubWorld
// (the fixture's, or a page's __ed.net) on a client that took no record or no birth of the host's world, or any copy
// that counted a fault or a malformed message, and on a page that draws its own card and says so (Emberdeep's
// __ed.hub.card) on a player's copy that never drew it once its first card event came, or a server's copy that drew one
// (not in moments: the frames read at the end are the last moment's). Per page: its client is exactly one copy, 52in1's 1.6.0 byte for byte
// (pasted, or loaded from vendor/hub/session.js); and the page on its own, as hub-check opens it (Enter and Space
// pressed: no error, AIHub there and inactive, Math.random not seeded, something drawn). With the fixture, one round
// more in the scripted hub (tools/fixtures/hub-host.html): ghost at 2, driven step by step. A round of each kind, then
// every challenge singly (&scenario=every), as the hub does. A page's own moments
// (hub:moment) are each played at least once besides the rounds the hub would deal it: three a round at 1 player in the head's order
// (&moment=a,b,c; the last round wraps to the first). The fixture with its own card (hub.html?card=1: E.Hub answers
// Enter, Cross, T and Triangle) plays parallel at 2, ghost at 4, moments at 2 and co-op hosted by a server, where the
// harness checks "its own card: Enter answers Ready" (--quick: parallel at 2).
//   node tools/hub-test.mjs [page ...] [--quick] [--players 2,3] [--mode ghost] [--no-fixture] [--finish] [--long] [-v]
// First the fixture (tools/fixtures/hub.html, a dot in every mode), as it is and with
// its own card, then the pages named (a path from the repository's root, its query kept); when none is, the play file
// (index.html, whose home is Emberdeep: the game 52in1 has, D250), and the short plan of --quick on Emberdeep's own page
// (examples/emberdeep.html), which is the same game in a page of its own.
// --quick: the fixture's parallel at 1, ghost at 2 and co-op and versus at 2, another
// page's parallel at 1 and 2, ghost at 2 and moments at 1 (the hub's deal): about six minutes with both pages; with
// no flag the whole plan, and Emberdeep's finish: about twenty-five minutes. CHROMIUM_PATH picks a browser.
// The play file once more, in the scripted hub: a home that cannot start tells the hub, which skips the copy, and never
// falls back to its list as it does on its own (tools/play.mjs, the bootstrap).
// Emberdeep's finish (--finish, or the whole plan): a round of 2 on the poor network with the autopilot on at GO and the
// Descent ending at depth 1 (?hubtest=bot&hubgoal=1), long enough for the bot however busy the machine (&play=960000&
// limit=600: with auto=1 the harness calls time-up after 1.5 s + play/2, whatever the limit; the round ends once both
// copies finish, in one to three minutes on a quiet machine, but the autopilot plays on its game's own clock, which a
// busy one slows), played with a timed result from each copy (each copy's own seconds stepped in the detail). --long
// (alone): the whole Descent at 1 player (&play=1300000&limit=900), its time printed beside hub:session-minutes. Both
// play the Emberdeep named (index.html, examples/emberdeep.html, or a package's games/my-3d2dge-vX.Y.Z.html:
// tools/package.mjs --check), else index.html.
import { chromium } from './browser.mjs';
import { createServer } from 'node:http';
import { createHash } from 'node:crypto';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';
import { modesOf, isOnline, parseMoments, pickChallenges, kindsOf, everyChallenge, SELF_REPORTED } from '../vendor/hub/round.js';
import { root } from './engine-lib.mjs';

const args = process.argv.slice(2), opt = k => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : null; };
const QUICK = args.includes('--quick'), VERBOSE = args.includes('-v'), ASKED = opt('players'), ONLY = opt('mode'), LONG = args.includes('--long');
const FIXTURE = '/tools/fixtures/hub.html', PLAY = '/index.html', EMBERDEEP = '/examples/emberdeep.html', NAMED = args.filter((a, i) => !a.startsWith('-') && !['--players', '--mode'].includes(args[i - 1])).map(p => p.startsWith('/') ? p : '/' + p);
const PAGES = LONG ? [] : [...(args.includes('--no-fixture') ? [] : [FIXTURE, FIXTURE + '?card=1']), ...(NAMED.length ? NAMED : [PLAY, EMBERDEEP])];   // (the module's own proof first, then the pages named, else the play file and Emberdeep's page)
// the Emberdeep the finish plays: the one named (the repository's pages, or a package's copy), else the play file
const isPlay = page => /^\/(?:index|.+\/games\/my-3d2dge-v[\d.]+)\.html$/.test(page.split(/[?#]/)[0]), isEmberdeep = page => isPlay(page) || page.split(/[?#]/)[0] === EMBERDEEP, ED_PAGE = NAMED.find(isEmberdeep) || PLAY;
const short = page => QUICK || (!NAMED.length && page === EMBERDEEP);   // (the play file has the whole plan of the two)
const FINISH = !LONG && PAGES.includes(ED_PAGE) && !ONLY && !ASKED && (args.includes('--finish') || !QUICK);
const PAGE_MS = 300000, READY_AT_4 = 12;
// 52in1's released clients, banner to last line with LF endings (52in1's scripts/lib/hub-client.mjs RELEASES; the one
// pinned in vendor/hub/VERSION.json), and where a pasted copy starts and ends. Written in two parts, so this file never
// holds the banner a page's copy is found by
const RELEASES = { '1.6.0': '998cc6ee7ebdd6e0d7efa25f66fc533c8303d82ffa9e4a5ec55f9f3890af825a' };
const BANNER = '/*! aihub' + '-session ', CLIENT_END = "})(typeof window !== 'undefined' ? window : globalThis);";

/** the copies of the client in a text: [{ version, pristine }] (52in1's findClients) */
function clientsIn(text) {
  const out = []; let from = 0;
  for (;;) {
    const start = text.indexOf(BANNER, from); if (start < 0) break;
    const close = text.indexOf(CLIENT_END, start), version = (/^\d+\.\d+\.\d+/.exec(text.slice(start + BANNER.length)) || [])[0] || null;
    if (close < 0) { out.push({ version, pristine: false }); break; }
    const end = close + CLIENT_END.length, hash = createHash('sha256').update(text.slice(start, end).replace(/\r\n/g, '\n')).digest('hex');
    out.push({ version, pristine: !!version && RELEASES[version] === hash }); from = end;
  }
  return out;
}
const fileOf = page => join(root, decodeURIComponent(new URL(page, 'http://x').pathname).replace(/^\//, ''));
/** the page's client: exactly one copy, pristine; pasted in the page, or (a fixture) its first script's src */
function clientCheck(page) {
  const file = fileOf(page), html = readFileSync(file, 'utf8'), pasted = clientsIn(html), first = /<script\b([^>]*)>/i.exec(html), src = first && /\bsrc="([^"]+)"/.exec(first[1]);
  const copies = pasted.length || !src ? pasted : clientsIn(readFileSync(join(file, '..', src[1]), 'utf8'));
  const how = pasted.length || !src ? 'pasted' : 'loaded from ' + src[1];
  return { name: 'its session client is one copy of 52in1\'s, unmodified', pass: copies.length === 1 && copies[0].pristine, detail: copies.length === 1 ? `${copies[0].version} ${how}${copies[0].pristine ? '' : ', edited'}` : `${copies.length} copies` };
}
/** the head's hub: tags, as the harness reads them */
function headOf(page) {
  const html = readFileSync(fileOf(page), 'utf8'), head = html.slice(0, Math.max(0, html.search(/<\/head>/i))), metas = [];
  for (const m of head.matchAll(/<meta\b([^>]*)>/gi)) { const a = {}; for (const x of m[1].matchAll(/([\w:-]+)="([^"]*)"/g)) a[x[1]] = x[2]; if (a.name) metas.push([a.name, a.content || '']); }
  const one = k => (metas.find(([n]) => n === k) || [])[1] ?? null;
  return { session: one('hub:session'), sessionMode: one('hub:session-mode'), sessionPlayers: one('hub:session-players'), multiplayer: one('hub:multiplayer'), players: one('hub:players'), minutes: one('hub:session-minutes'),
    tags: (one('hub:tags') || '').split(',').map(t => t.trim()).filter(Boolean), moments: metas.filter(([n]) => n === 'hub:moment').map(([, c]) => c),
    ...Object.fromEntries(['short', 'medium', 'long'].map(k => [k, metas.filter(([n]) => n === 'hub:' + k).map(([, c]) => c)])) };
}
/** hub-check's plan for a page: each online mode at its counts, the host leaving, a server once for each shared world's play */
function planOf(page) {
  const head = headOf(page), modes = modesOf(head).filter(isOnline), plan = [];
  for (const m of modes) {
    if (ONLY && m.where !== ONLY) continue;
    const counts = (ASKED || (m.where === 'parallel' || m.where === 'moments' ? '1,2' : '1,2,3,4')).split(',').map(Number).filter(n => n >= 1 && n <= 4 && (ASKED || (n >= m.seats[0] && n <= m.seats[1])));
    // The first kind the page offers, as the hub deals it. The older moments over 15 s are dealt singly as short challenges.
    const kinds = m.where === 'moments' ? kindsOf(head) : [];
    const deal = seed => m.where === 'moments' && !page.startsWith(FIXTURE) ? { dealt: true, moment: pickChallenges(head, seed, kinds.slice(0, 1)).map(x => x.id).join(',') } : {};
    for (const n of counts) plan.push({ mode: m, n, scenario: 'standard', ...deal(n) });
    const leaving = Math.max(2, Math.min(3, Math.max(...counts, 0)));
    if (ASKED || leaving <= m.seats[1]) plan.push({ mode: m, n: leaving, scenario: 'host-leave', ...deal(3) });
    if (!SELF_REPORTED.includes(m.where) && (ASKED || (m.seats[0] <= 2 && m.seats[1] >= 2))) plan.push({ mode: m, n: 2, scenario: 'server' });
    if (m.where === 'shared-world' && (ASKED || leaving <= m.seats[1])) plan.push({ mode: m, n: leaving, scenario: 'standard', host: 1 });
    if (m.where === 'moments' && !ASKED) {
      for (const kind of kinds.slice(1)) plan.push({ mode: m, n: Math.min(2, m.seats[1]), scenario: 'standard', kind });
      const all = everyChallenge(head).map(c => c.id);
      for (let i = 0; i < all.length; i += 12) plan.push({ mode: m, n: m.seats[0], scenario: 'every', moment: all.slice(i, i + 12).join(',') });
    }
    // a page's own moments (not the fixture's): every one played at least once, three a round in the head's order at 1
    // player (the round wraps to the first), on top of the hub's deals
    const ids = m.where === 'moments' && !page.startsWith(FIXTURE) ? parseMoments(head.moments).moments.map(x => x.id) : [];
    for (let i = 0; i < ids.length && !ASKED; i += 3) plan.push({ mode: m, n: 1, scenario: 'standard', moment: [0, 1, 2].map(k => ids[(i + k) % ids.length]).join(',') });
  }
  const quick = r => r.scenario === 'standard' && (page.startsWith(FIXTURE) ? (r.mode.where === 'parallel' && r.n === 1) || (r.mode.where === 'ghost' && r.n === 2) || (r.mode.where === 'shared-world' && r.n === 2)
    : (r.mode.where === 'parallel' && r.n <= 2) || (r.mode.where === 'ghost' && r.n === 2) || (r.mode.where === 'moments' && r.n === 1 && r.dealt));
  // the fixture with its own card: the card in each kind of round (a shared world's server shows none), not every count again
  const card = r => (r.scenario === 'standard' && ((r.mode.where === 'parallel' && r.n === 2) || (!QUICK && ((r.mode.where === 'ghost' && r.n === 4) || (r.mode.where === 'moments' && r.n === 2))))) || (!QUICK && r.scenario === 'server' && r.mode.play === 'co-op');
  if (page.startsWith(FIXTURE) && /[?&]card=1\b/.test(page)) return plan.filter(card);
  return short(page) ? plan.filter(quick) : plan;
}

// hub-check's watch(), run in every frame before its own scripts: a session's page is watched for dialogs and sockets
function watch() {
  if (!/[?&]aihub=/.test(location.search)) return;
  const seen = (window.__hubViolations = []);
  for (const name of ['alert', 'confirm', 'prompt', 'open']) window[name] = () => { seen.push(`${name}() called`); return name === 'confirm' ? false : null; };
  for (const name of ['WebSocket', 'RTCPeerConnection', 'EventSource']) {
    const Original = window[name]; if (!Original) continue;
    window[name] = function (...a) { seen.push(`${name} opened in a session (${String(a[0]).slice(0, 80)})`); return new Original(...a); };
  }
  addEventListener('error', e => seen.push(`error: ${e.message}`));
  addEventListener('unhandledrejection', e => seen.push(`unhandled rejection: ${(e.reason && e.reason.message) || e.reason}`));
}

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.json': 'application/json', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.wasm': 'application/wasm' };
const server = createServer((req, res) => {
  const file = join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (!file.startsWith(root) || !existsSync(file) || !statSync(file).isFile()) { res.writeHead(404); res.end('not found'); return; }
  res.writeHead(200, { 'content-type': TYPES[extname(file)] || 'application/octet-stream', 'cache-control': 'no-store' }); res.end(readFileSync(file));
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const BASE = 'http://127.0.0.1:' + server.address().port;
const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
const results = [], t0 = Date.now();
const say = (pass, label, checks) => {
  results.push({ pass, label });
  console.log(`${pass ? 'PASS' : 'FAIL'}  ${label}`);
  for (const c of checks) if (!c.pass || VERBOSE) console.log(`        ${c.pass ? '✓' : '✗'} ${c.name}${c.detail && (!c.pass || VERBOSE) ? ' — ' + c.detail : ''}`);
};

/** one harness run: its checks, with this suite's; o: { play (ms, 8000), limit (s, the hub's), timed (every copy's result
 *  must be a time: Emberdeep's finish) } */
async function harness(page, { mode, n, scenario, moment, host, kind }, o = {}) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 860 } });
  await context.addInitScript(watch);
  const tab = await context.newPage(), pageErrors = [], warnings = [], notes = [];
  tab.on('pageerror', e => pageErrors.push(e.message));
  tab.on('console', m => { const t = m.text(); if (t.startsWith('[AIHub]')) warnings.push(t); else if (t.startsWith('my-3D2dge: E.Hub')) notes.push(t); });
  const play = o.play || 8000, waitMs = Math.max(PAGE_MS, play / 2 + 120000) + (scenario === 'every' ? moment.split(',').length * 60000 : 0);
  const query = { game: page, players: n, latency: 150, jitter: 50, loss: 5, upload: 3, strict: 1, auto: 1, scenario, play, ...(o.limit ? { limit: o.limit } : {}), mode: mode.where, ...(mode.play ? { how: mode.play } : {}), ...(host ? { host } : {}), ...(kind ? { kind } : {}), ...(mode.where === 'moments' ? { momentMinimum: 5, ...(moment ? { moment } : {}) } : { sendMinimum: 30 }) };
  const started = Date.now();
  await tab.goto(`${BASE}/vendor/hub/harness.html?${new URLSearchParams(query)}`);
  const finished = await tab.waitForSelector('body[data-complete="true"]', { timeout: waitMs }).then(() => true, () => false);
  const report = (await tab.evaluate(() => window.__hubCheck).catch(() => null)) || { pass: false, checks: [], log: [] };
  if (!finished) report.checks.push({ name: `the harness finished within ${waitMs / 1000} s`, pass: false, detail: 'stopped after: ' + ((report.checks.at(-1) || {}).name || 'nothing') });
  // every frame still there: what its E.Hub refused, and how it saw the round
  // (card: a page that draws its own card and says so, Emberdeep's __ed.hub.card; read with window.__ed, so a page with none,
  // the fixture, gives null rather than a ReferenceError that would drop its whole record)
  const frames = await Promise.all(tab.frames().filter(f => f !== tab.mainFrame()).map(f => f.evaluate(() => { const H = window.My3D2dge && My3D2dge.Hub, S = H && H.session, G = window.__ed && __ed.hub && __ed.hub.ghostStats, W = (window.__ed && __ed.net) || (window.__hubFixture && __hubFixture.W), C = window.__ed && window.__ed.hub && window.__ed.hub.card ? window.__ed.hub.card() : null; return S ? { mode: S.mode, me: S.me, phase: S.phase, ended: S.ended, stats: S.stats, outcome: S.outcome, ghosts: G ? G() : null, world: S.mode === 'shared-world' && W ? { host: S.isHost, epoch: W.epoch, ...W.stats } : null, card: C && { shown: C.shown, server: C.server, faults: C.faults }, real: window.__ed ? __ed.game.real : null } : null; }).catch(() => null)));
  const seen = frames.filter(Boolean), refused = seen.filter(s => s.stats.refused);
  const extra = [
    { name: 'no client warnings (oversized or too many sends, misuse)', pass: !warnings.length, detail: [...new Set(warnings)].slice(0, 4).join('; ') },
    { name: 'harness page has no errors', pass: !pageErrors.length, detail: pageErrors.join('; ') },
    { name: 'E.Hub refused no send on any copy', pass: !refused.length && seen.length > 0, detail: seen.map(s => `p${s.me}: sent ${s.stats.sent}, refused ${s.stats.refused}, ${s.phase}`).join('; ') || 'no copy\'s E.Hub found' }
  ];
  if ((mode.where === 'ghost' || mode.where === 'shared-world') && n >= 2 && (scenario !== 'host-leave' || (mode.where === 'ghost' && n > 2))) {
    const pictures = report.smooth?.pictures || [];
    extra.push({ name: 'the harness heard where the players were drawn, each on the other copies too', pass: pictures.length > 0 && pictures.every(p => p.seen > 0),
      detail: pictures.map(p => `${p.viewer} saw ${p.owner} on ${p.seen} frames`).join(', ') || 'no motion reports' });
  }
  const drew = seen.filter(s => s.ghosts);   // (a page that draws its ghosts and says so: Emberdeep's __ed.hub.ghostStats)
  if (mode.where === 'ghost' && drew.length) extra.push({ name: 'every copy drew the others as ghosts on its depth, all at once', pass: drew.length === seen.length && drew.every(s => s.ghosts.most >= n - 1 && s.ghosts.draws > 0),
    detail: drew.map(s => `p${s.me}: ${s.ghosts.most} at once, ${s.ghosts.draws} frames drawn with ghosts`).join('; ') });
  // a page that draws its own card (Emberdeep's): every player's copy drew it once its first card event came, the server's
  // none (not in moments: the frames read at the end are the last moment's, which has no card)
  const carded = seen.filter(s => s.card);
  if (carded.length && mode.where !== 'moments') extra.push({ name: 'every player\'s copy drew its own card once its first card event came, a server\'s none', pass: carded.length === seen.length && carded.every(s => s.card.server ? s.card.shown.frames === 0 : s.card.shown.cards > 0 && s.card.shown.frames > 0 && !s.card.faults),
    detail: carded.map(s => `p${s.me}${s.card.server ? ' (server)' : ''}: ${s.card.shown.cards} card events, ${s.card.shown.frames} frames drawn${s.card.faults ? ', ' + s.card.faults + ' faults' : ''}`).join('; ') });
  const worlds = seen.filter(s => s.world);
  if (worlds.length) extra.push({ name: 'every copy is in the host\'s world: each client took its records and births, no fault, nothing malformed', pass: worlds.length === seen.length && worlds.every(({ world: w }) => !w.faults && !w.bad && (w.host || (w.frames > 60 && w.records > Math.min(100, w.frames / 2) && (w.births > 0 || !worlds.some(({ world: q }) => q.host && q.births > 3))))),   // (a client draws .3 s behind, so one or two made as the round ends are still on their way; and what no copy made, none can have taken: Emberdeep's heroes' own skills are each copy's to make. Its records: a hundred, or one for every two frames it took where the round was short of that: a host that leaves halfway on a slow machine steps its world fewer times, so less of it changes: GitHub's machines gave 99 and 82 records in 119 and 116 frames, D264)
    detail: worlds.map(({ me, world: w }) => `p${me}${w.host ? ' (host)' : ''}: place ${w.epoch}, ${w.frames} frames, ${w.records} records, ${w.births} births, ${w.deaths} deaths${w.host ? '' : `, ${w.corrections} corrections, ${w.snaps} snaps`}, ${w.faults} faults, ${w.bad} bad`).join('; ') });
  if (n === 4) {   // ready within 12 s of the round at 4 players, from the harness's log; in a round of moments, of each moment's start (the page loads afresh for each: the harness logs "moment 2 of 3" as the next begins)
    const at = l => Number((/^\s*([\d.]+)\s/.exec(l) || [])[1]), log = report.log || [], round = log.find(l => / round \d+: /.test(l)), ready = log.filter(l => /→ hub: ready$/.test(l));
    let late = round && ready.length ? Math.max(...ready.map(at)) - at(round) : Infinity;
    if (round && ready.length && mode.where === 'moments') { let from = at(round); late = -Infinity; for (const l of log.slice(log.indexOf(round))) { if (/ moment \d+ of \d+: /.test(l)) from = at(l); else if (/→ hub: ready$/.test(l)) late = Math.max(late, at(l) - from); } }
    extra.push({ name: `every copy ready within ${READY_AT_4} s${mode.where === 'moments' ? ' of each moment' : ''} at 4 players`, pass: late <= READY_AT_4, detail: Number.isFinite(late) ? late.toFixed(1) + ' s' : 'no ready in the log' });
  }
  if (o.timed) extra.push({ name: `every copy's result is a time (it finished)`, pass: seen.length === n && seen.every(s => s.outcome && s.outcome.time > 0), detail: seen.map(s => `p${s.me}: ${s.outcome ? (s.outcome.time > 0 ? (s.outcome.time / 1000).toFixed(1) + ' s' : 'score ' + s.outcome.score) : 'none'}${s.real !== null ? ` (its game stepped ${s.real.toFixed(0)} s in all)` : ''}`).join('; ') });
  if (notes.length) extra.push({ name: 'E.Hub\'s own notes (not failures)', pass: true, detail: [...new Set(notes)].slice(0, 3).join('; ') });
  await context.close();
  const checks = [...report.checks, ...extra];
  return { pass: report.pass && finished && extra.every(c => c.pass), checks, secs: (Date.now() - started) / 1000 };
}

/** the page on its own, as hub-check's stillWorks opens it */
let blank = null;
async function alone(page) {
  if (blank === null) { const c = await browser.newContext({ viewport: { width: 1280, height: 800 } }), t = await c.newPage(); await t.setContent('<body style="margin:0;background:#000"></body>'); blank = (await t.screenshot({ type: 'png' })).length; await c.close(); }
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } }); await context.addInitScript(watch);
  const tab = await context.newPage(), errors = [];
  tab.on('pageerror', e => errors.push(e.message));
  await tab.goto(BASE + page, { timeout: 60000 }).catch(e => errors.push('the page did not open: ' + e.message.split('\n')[0]));
  await tab.waitForTimeout(2500);
  for (const key of ['Enter', 'Space', 'Enter', 'Space']) { await tab.keyboard.press(key).catch(() => {}); await tab.waitForTimeout(500); }
  await tab.waitForTimeout(2000);
  const hub = await tab.evaluate(() => window.AIHub ? { active: window.AIHub.active, seeded: window.AIHub.seeded, session: !!(window.My3D2dge && My3D2dge.Hub && My3D2dge.Hub.session && My3D2dge.Hub.session.active) } : null).catch(() => null);
  const bytes = (await tab.screenshot({ type: 'png' }).catch(() => Buffer.alloc(0))).length;
  await context.close();
  return [
    { name: 'on its own: the session client is there and inactive (E.Hub too)', pass: !!hub && hub.active === false && !hub.session, detail: JSON.stringify(hub) },
    { name: 'on its own: Math.random is left alone', pass: !!hub && hub.seeded !== true, detail: JSON.stringify(hub) },
    { name: 'on its own: it draws its screen', pass: bytes > blank + 1200, detail: `${bytes} bytes of screenshot, a blank screen is ${blank}` },
    { name: 'on its own: no errors', pass: !errors.length, detail: errors.slice(0, 3).join('; ') }
  ];
}

/** the scripted hub (tools/fixtures/hub-host.html) with the fixture: a ghost round of two, step by step */
async function scripted() {
  const context = await browser.newContext({ viewport: { width: 1280, height: 860 } }), tab = await context.newPage(), warnings = [], errors = [];
  tab.on('console', m => { if (m.text().startsWith('[AIHub]')) warnings.push(m.text()); }); tab.on('pageerror', e => errors.push(e.message));
  await tab.goto(`${BASE}/tools/fixtures/hub-host.html?game=${encodeURIComponent(FIXTURE)}&players=2&mode=ghost&latency=60&jitter=20`);
  const wait = (fn, ms) => tab.waitForFunction(fn, null, { timeout: ms, polling: 100 }).then(() => true, () => false);
  const ready = await wait(() => window.host && window.host.ready && window.host.ready(), 20000);
  await tab.evaluate(() => host.release());
  const playing = await wait(() => host.status && host.status.phase === 'playing', 10000);
  const before = await tab.evaluate(() => host.cells.map(c => c.posts.filter(m => m.type === 'send').length)); await tab.waitForTimeout(3000);
  const after = await tab.evaluate(() => host.cells.map(c => c.posts.filter(m => m.type === 'send').length));
  const ghosts = await Promise.all(tab.frames().filter(f => f !== tab.mainFrame()).map(f => f.evaluate(() => My3D2dge.Hub.session.others(1).length).catch(() => -1)));
  await tab.evaluate(() => host.timeUp());
  const done = await wait(() => host.done, 10000);
  const out = await tab.evaluate(() => ({ status: host.record && host.record.status, issues: host.issues(), results: host.cells.map(c => c.posts.filter(m => m.type === 'result').length), progress: host.cells.map(c => c.posts.filter(m => m.type === 'progress').length) }));
  await context.close();
  const perS = after.map((a, i) => (a - before[i]) / 3);
  return [
    { name: 'the scripted hub readies both copies with no key and starts them', pass: ready && playing },
    { name: 'each copy sends its dot about 30 times a second, and draws the other\'s', pass: perS.every(r => r >= 27 && r <= 33) && ghosts.every(g => g === 1), detail: `${perS.map(r => r.toFixed(1)).join(' ')} a second; ghosts drawn ${ghosts.join(' ')}` },
    { name: 'time-up: one result from each, the round played, no problem, no client warning, no error', pass: done && out.status === 'played' && out.results.every(r => r === 1) && out.progress.every(p => p > 0) && !out.issues.length && !warnings.length && !errors.length, detail: JSON.stringify({ ...out, warnings: warnings.slice(0, 2), errors }) }
  ];
}

/** the play file in the scripted hub, two copies whose home cannot start: each tells the hub once (a fatal error: the hub
 *  skips the copy), and neither goes to the list, which is no round's (D250) */
async function broken(page) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 860 } });
  await context.addInitScript(() => { if (/[?&]aihub=/.test(location.search)) Object.defineProperty(window, '__ed', { configurable: true, set() { throw new Error('a broken Emberdeep (the test)'); }, get() { return undefined; } }); });
  const tab = await context.newPage();
  await tab.goto(`${BASE}/tools/fixtures/hub-host.html?game=${encodeURIComponent(page)}&players=2&mode=parallel&latency=0&jitter=0`);
  const told = await tab.waitForFunction(() => window.host && host.cells.every(c => c.posts.some(m => m.type === 'error')), null, { timeout: 30000, polling: 100 }).then(() => true, () => false);
  await tab.waitForTimeout(1500);   // (long enough for a page that goes to its list to have gone)
  const out = await tab.evaluate(() => ({ errors: host.cells.map(c => c.posts.filter(m => m.type === 'error').map(m => ({ message: m.message, fatal: m.fatal }))), seats: host.status && host.status.players.map(p => p.out) }));
  const at = await Promise.all(tab.frames().filter(f => f !== tab.mainFrame()).map(f => f.evaluate(() => location.search + ' ' + !!document.querySelector('#line article')).catch(e => String(e.message || e))));
  await context.close();
  return [
    { name: 'each copy tells the hub its home did not start, once, as a failure it cannot play on from', pass: told && out.errors.every(E => E.filter(m => m.fatal && /Emberdeep did not start/.test(m.message)).length === 1), detail: JSON.stringify(out.errors) },
    { name: 'the hub has both out of the round, and neither went to the list', pass: !!out.seats && out.seats.every(Boolean) && at.length === 2 && at.every(s => /aihub=1/.test(s) && !/[?&]list\b/.test(s) && / false$/.test(s)), detail: JSON.stringify({ seats: out.seats, at }) }
  ];
}

try {
  for (const page of PAGES) {
    const client = clientCheck(page); say(client.pass, `${page}  its client`, [client]);
    for (const run of planOf(page)) {
      const r = await harness(page, run);
      say(r.pass, `${page}  ${run.mode.key}  ${run.n} player${run.n > 1 ? 's' : ''}  ${run.scenario}${run.host ? ' host ' + run.host : ''}${run.kind ? ' ' + run.kind : ''}${run.moment ? '  ' + run.moment : ''}  (${r.secs.toFixed(0)} s)`, r.checks);
    }
    const a = await alone(page); say(a.every(c => c.pass), `${page}  on its own`, a);
    if (isPlay(page) && !ONLY) { const b = await broken(page); say(b.every(c => c.pass), `${page}  in the scripted hub, its home broken`, b); }
  }
  if (FINISH || LONG) {   // Emberdeep's Descent played to its end by the autopilot (D158: ?hubtest=bot, ?hubgoal=N)
    const mode = planOf(ED_PAGE).map(r => r.mode).find(m => m.where === 'parallel'), q = ED_PAGE.includes('?') ? '&' : '?';
    const run = LONG ? { page: ED_PAGE + q + 'hubtest=bot', n: 1, play: 1300000, limit: 900, label: 'the whole Descent, 1 player' } : { page: ED_PAGE + q + 'hubtest=bot&hubgoal=1', n: 2, play: 960000, limit: 600, label: 'the finish (depth 1), 2 players' };
    const r = await harness(run.page, { mode, n: run.n, scenario: 'standard' }, { play: run.play, limit: run.limit, timed: true });
    say(r.pass, `${run.page}  ${mode.key}  ${run.label}  (${r.secs.toFixed(0)} s)`, r.checks);
    if (LONG) { const t = r.checks.find(c => /result is a time/.test(c.name)), mins = headOf(ED_PAGE).minutes; console.log(`        the Descent: ${t ? t.detail : '?'}; hub:session-minutes ${mins}`); }
  }
  if (PAGES.some(p => p.startsWith(FIXTURE)) && !ONLY) { const s = await scripted(); say(s.every(c => c.pass), `${FIXTURE}  in the scripted hub (tools/fixtures/hub-host.html): ghost, 2 players`, s); }
} finally {
  await browser.close(); server.close();
}
const failed = results.filter(r => !r.pass);
console.log(`\nhub-test: ${failed.length ? failed.length + ' of ' + results.length + ' failed' : 'all ' + results.length + ' passed'} in ${((Date.now() - t0) / 1000).toFixed(0)} s`);
process.exit(failed.length ? 1 : 0);
