// Labs check: the Labs page (examples/labs.html, built from src/labs.json) and the way back to it. It serves the repo with
// the pages' short addresses (tools/routes.json), opens the Labs page at /labs and /labs.html, and opens every link on it: each
// must load (status 200) without a page error. As files on disk, every link must point at a file that exists. The list
// holds together: each next names a page on it, each page of a line says when it was made, and an entry of history (a
// page retired: its card alone) has no page and no link. Each lab's
// "All labs" link and the game's Settings button (Keys & help) must reach the Labs page, and held upright on a phone every lab's
// picture must fill the screen with none of its buttons running off the edge (the Asset Lab, a page: nothing off its side).
// An entry's own link, its heading, opens what the entry names: the Playground's opens the playground in Emberdeep, not the
// game's title (its at: src/labs.json), from the Labs page and from the play file's list.
// The play file (index.html, tools/play.mjs) is the same list with every page inside it, its home at its root Emberdeep
// (D139), which loads nothing from outside the file; ?list is the list with no engine: its links are its own routes;
// each page it carries is the page's own file, letter for letter, but for its links (its way home '?#<its id>', D127);
// and opened from the file every route plays its page (a 3D page's world starts) without a page error, loading nothing
// but the file and the modules it makes. A page's All labs link comes back to its place in Emberdeep's quarter, and the
// game's Every page to the list. It fails (exit code 1) on any of these.
// Usage: node tools/labs-test.mjs        (run node tools/build.mjs first; CHROMIUM_PATH picks a browser)
import { chromium } from './browser.mjs';
import { windows } from './ed-windows.mjs';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { cpus } from 'node:os';
import { resolve, join, extname } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';

const root = resolve('.');
const problems = [];
const fail = m => problems.push(m);

/* a static server with tools/routes.json's rewrites: "/:page(a|b)" patterns, filled into the destination */
const rules = JSON.parse(readFileSync(join(root, 'tools/routes.json'), 'utf8')).rewrites.map(r => ({
  // (a group's own pattern, :file(.+), is kept as it is: only the dots outside groups are literal)
  re: new RegExp('^' + r.source.split(/(:\w+\([^)]+\))/).map((part, i) => i % 2 ? part.replace(/:(\w+)\(([^)]+)\)/, '(?<$1>$2)') : part.replace(/\./g, '\\.').replace(/:(\w+)(?![\w>])/g, '(?<$1>[^/]+)')).join('') + '$'),
  to: r.destination,
}));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png' };
const server = createServer((req, res) => {
  let path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  for (const r of rules) { const m = path.match(r.re); if (m) { path = r.to.replace(/:(\w+)/g, (_, k) => m.groups[k]); break; } }
  const file = join(root, path);
  if (!file.startsWith(root) || !existsSync(file) || !statSync(file).isFile()) { res.writeHead(404); res.end('not found'); return; }
  res.writeHead(200, { 'content-type': TYPES[extname(file)] || 'application/octet-stream' });
  res.end(readFileSync(file));
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const SITE = 'http://127.0.0.1:' + server.address().port;

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
const page = await browser.newPage({ viewport: { width: 1000, height: 700 } });
let errors = [];
page.on('pageerror', e => errors.push(String(e)));
const links = () => page.$$eval('#list a', as => as.map(a => a.href));
const PLAY = pathToFileURL(join(root, 'index.html')).href;   // (the play file, as a file)
/** what a page loads that is neither itself nor made by it */
const strays = (p, to) => p.on('request', q => { const u = q.url(), at = u.split(/[?#]/)[0]; if (!/^(blob|data|about):/.test(u) && at !== PLAY && at !== SITE + '/') to(u); });
/** visits every address on a few tabs side by side (no address needs another), each from a blank page (a link that only changes
 *  the #part would not reload) with its own errors and strays: visit(href, { page, errors, outside }) -> false: not counted */
async function onTabs(list, visit) {
  const left = [...list]; let n = 0;
  await Promise.all(Array.from({ length: Math.max(2, Math.min(4, cpus().length >> 1)) }, async () => {
    const tab = { page: await browser.newPage({ viewport: { width: 1000, height: 700 } }), errors: [], outside: [] };
    tab.page.on('pageerror', e => tab.errors.push(String(e))); strays(tab.page, u => tab.outside.push(u));
    while (left.length) { const href = left.shift(); await tab.page.goto('about:blank'); tab.errors.length = tab.outside.length = 0; if (await visit(href, tab) !== false) n++; }
    await tab.page.close();
  }));
  return n;
}

/* the Labs page on the site, at both its addresses: the same links, and each one loads without an error */
await page.goto(SITE + '/labs');
if (await page.textContent('h1') !== 'Labs') fail('/labs is not the Labs page');
const siteLinks = await links();
const sections = await page.$$eval('h2', hs => hs.map(h => h.textContent));
await page.goto(SITE + '/labs.html');
if (JSON.stringify(await links()) !== JSON.stringify(siteLinks)) fail('/labs.html links differ from /labs');
const labs = JSON.parse(readFileSync(join(root, 'src/labs.json'), 'utf8'));
for (const S of labs.sections) if (!sections.includes(S.title)) fail('section missing: ' + S.title);
// the list's own links: each next (the page a prototype led to) is on the list, each page of a line says when it was made,
// and an entry of history names no page and no link (the Labs page shows its card with none)
const pages = new Set(labs.sections.flatMap(S => S.entries.map(L => L.page)).filter(Boolean));
for (const S of labs.sections) for (const L of S.entries) {
  if (L.next && !pages.has(L.next)) fail(`${L.title}: next is ${L.next}, not a page on the list`);
  if (S.line && !L.made) fail(`${L.title}: a page of the line "${S.title}" with no made`);
  if (L.history ? L.page || (L.links || []).length : !L.page) fail(`${L.title}: ${L.history ? 'history, with a page or a link' : 'no page'}`);
}
const want = labs.sections.reduce((n, S) => n + S.entries.reduce((m, L) => m + (L.history ? 0 : 1 + L.links.length), 0), 0);
if (siteLinks.length !== want) fail(`the Labs page shows ${siteLinks.length} links, src/labs.json has ${want}`);
const opened = await onTabs([...new Set(siteLinks)], async (href, tab) => {
  const r = await tab.page.goto(href);
  if (!r || r.status() !== 200) { fail(`${href.replace(SITE, '')}: status ${r && r.status()}`); return false; }
  await tab.page.waitForTimeout(400);
  for (const e of tab.errors) fail(`${href.replace(SITE, '')}: page error: ${e}`);
});

/* the Labs page as files: every link points at a file that exists */
await page.goto(pathToFileURL(join(root, 'examples/labs.html')).href);
const fileLinks = await links();
if (fileLinks.length !== siteLinks.length) fail('the file copy of the Labs page has a different number of links');
for (const href of fileLinks) {
  const f = fileURLToPath(href.replace(/[?#].*$/, ''));
  if (!existsSync(f)) fail('file link to a missing file: ' + f.replace(root, '.'));
}

/* the play file (index.html, the repository's root): every page inside it (tools/play.mjs), its home Emberdeep (D139),
   the list at ?list and #list. Served at / and as a file, the root boots Emberdeep and loads nothing from outside the
   file; its list's links are its own routes (?play=<id>): the Labs page's, less the CMU library's (not carried) */
const { pages: playPages, prepare } = await import('./play.mjs');
const carried = playPages(root), ids = carried.map(p => p[0]);
const notCarried = siteLinks.filter(h => /[?&]set=library\b/.test(h)).length;
const ED_TITLE = (readFileSync(join(root, 'examples/emberdeep.html'), 'utf8').match(/<title>([^<]*)<\/title>/) || [])[1];   // (Emberdeep's own: the play file's home shows it)
let routes = [], outside = [];
strays(page, u => outside.push(u));
for (const [where, href] of [['served', SITE + '/'], ['file', PLAY]]) {
  outside = [];
  await page.goto(href);
  const up = await page.waitForFunction(() => window.__ed && __ed.game && __ed.game.time > 0, null, { timeout: 30000 }).then(() => true, () => false);
  if (!up || await page.title() !== ED_TITLE) fail(`the play file (${where}) did not boot its home, Emberdeep (${await page.title()})`);
  for (const u of outside) fail(`the play file (${where}) loaded ${u}, outside the file`);
  outside = [];
  await page.goto(href + '?list');
  if (await page.textContent('h1') !== 'my-3D2dge') fail(`the play file's list (${where}, ?list) is not the list`);
  await page.waitForTimeout(400);
  for (const u of outside) fail(`the play file (${where}) loaded ${u}, outside the file`);
  const home = await links();
  if (home.length !== siteLinks.length - notCarried) fail(`the play file (${where}) has ${home.length} links, the Labs page ${siteLinks.length} (${notCarried} not carried)`);
  for (const h of home) { const u = new URL(h); if (!u.searchParams.get('play') || u.pathname !== new URL(href).pathname) fail(`the play file (${where}) links to ${h}, not a route of its own`); }
  if (where === 'file') routes = [...new Set(home)];
}
// ?list: the list, with no engine at all
await page.goto(PLAY + '?list');
if (await page.textContent('h1') !== 'my-3D2dge' || (await links()).length !== siteLinks.length - notCarried || await page.evaluate(() => !!window.My3D2dge)) fail('the play file\'s ?list is not the list alone (no engine)');
await page.goto(PLAY + '?list');
// each page it carries, letter for letter: the page's own file as prepare() makes it (its links routes, its modules inert)
const got = await page.evaluate(() => Object.fromEntries(__play.ids().map(id => [id, __play.page(id)])));
if (JSON.stringify(Object.keys(got)) !== JSON.stringify(ids)) fail(`the play file carries ${Object.keys(got).join(', ')}, not ${ids.join(', ')}`);
for (const [id, f] of carried) if (got[id] !== prepare(readFileSync(join(root, f), 'utf8'), ids, id)) fail(`the play file's ${id} is not ${f} as the play file carries it`);
for (const [id, s] of Object.entries(got)) for (const m of s.matchAll(/(["'])([^"'\s<>]*\.html)([?#][^"'\s]*)?\1/g)) if (!/^https?:/.test(m[2])) fail(`the play file's ${id} links to ${m[2]}, a file it doesn't carry`);
// every route plays its page, from the file: no page error, nothing loaded but the file itself and the modules it makes
const threeD = new Set(ids.filter(id => (got[id] || '').includes('<script type="text/plain" data-lib="')));   // (the pages that carry the 3D engine's libraries)
const titleOf2 = id => ((got[id] || '').match(/<title>([^<]*)<\/title>/) || [, ''])[1].replace(/&amp;/g, '&');
const playRoute = async (href, p = page) => {
  const id = new URL(href).searchParams.get('play');
  if (threeD.has(id)) await p.waitForFunction(() => window.My3D2dge && My3D2dge.World3D && My3D2dge.current, null, { timeout: 30000 }).catch(() => fail(`${href.replace(PLAY, 'index.html')}: the 3D world didn't start`));
  else await p.waitForTimeout(400);
  if (await p.title() !== titleOf2(id)) fail(`${href.replace(PLAY, 'index.html')}: shows "${await p.title()}", not ${id} ("${titleOf2(id)}")`);
};
const played = await onTabs(routes, async (href, tab) => {
  await tab.page.goto(href);
  await playRoute(href, tab.page);
  for (const e of tab.errors) fail(`${href.replace(PLAY, 'index.html')}: page error: ${e}`);
  for (const u of tab.outside) fail(`${href.replace(PLAY, 'index.html')}: loaded ${u}, outside the file`);
});
// each page keeps its own settings (and language): the pages share the play file's path, and the page it
// plays names what each keeps. Vibration off in the shooter's page leaves 3D action's as it was, and is still off after
const settled = () => page.waitForFunction(() => window.My3D2dge && My3D2dge.current && My3D2dge.current.settings, null, { timeout: 30000 });
await page.goto(PLAY + '?play=shooter'); await settled();
const rumble = await page.evaluate(() => My3D2dge.current.settings.rumble);
await page.evaluate(() => My3D2dge.current.settings.set('rumble', 0));
await page.goto(PLAY + '?play=3d-action'); await settled();
const other = await page.evaluate(() => My3D2dge.current.settings.rumble);
await page.goto(PLAY + '?play=shooter'); await settled();
const kept = await page.evaluate(() => My3D2dge.current.settings.rumble);
if (other !== rumble || kept !== 0) fail(`the play file's pages share their settings: vibration turned off in the shooter's page reads ${other} in 3d-action (it should be ${rumble}) and ${kept} back in the shooter's (0)`);
// the editions' old addresses (?play=2d and ?play=3d, retired with the kits D274 took) open the kit their #<slice> names,
// its part too, the rest of the address kept (tools/play.mjs, EDITIONS)
let moved = 0;
for (const [from, to, scene] of [['?play=2d#shooter/horizontal', '?play=shooter#shooter/horizontal', 'shooter-horizontal'], ['?play=3d#shooter', '?play=3d-shooter#shooter', 'shooter'], ['?play=3d', '?play=3d-action', 'title']]) {
  await page.goto('about:blank'); errors = [];
  await page.goto(PLAY + from);
  const at = await page.waitForFunction(scene => window.__game && __game.game && __game.game.sceneName === scene, scene, { timeout: 60000 }).then(() => true, () => false), url = page.url();
  if (!at || !url.endsWith(to) || errors.length) fail(`${from}: opened ${url.replace(PLAY, 'index.html')} at ${await page.evaluate(() => window.__game && __game.game && __game.game.sceneName).catch(() => '?')}, not ${to} at its ${scene} ${errors.slice(0, 2).join(' | ')}`); else moved++;
}
// served from a web address, a 2D and a 3D page play the same
for (const r of ['/?play=emberdeep', '/?play=3d-action#action']) {
  await page.goto('about:blank'); errors = [];
  await page.goto(SITE + r); await playRoute(SITE + r);
  for (const e of errors) fail(`${r} (served): page error: ${e}`);
}
// the way back: a page's All labs link comes back to the play file's home, Emberdeep, at the page's place (?#<page id>:
// the Mocap Lab's stage in the Workshop); the game's Every page button (Settings, Help, About) to the list
await page.goto(PLAY + '?play=mocap-lab');
await Promise.all([page.waitForURL(u => !new URL(u).searchParams.get('play')), page.locator('a.to-labs').click()]);
const back = await page.waitForFunction(() => window.__ed && __ed.ED.L && __ed.ED.L.inside === 'workshop' && __ed.ED.L.places && __ed.ED.L.places.some(p => p.key === 'keep/mocap_lab' && Math.hypot(__ed.ED.hero.x - p.vx, __ed.ED.hero.y - p.vy) < 1), null, { timeout: 30000 }).then(() => true, () => false);
if (!back) fail('?play=mocap-lab: its way back didn\'t reach the Mocap Lab\'s stage in Emberdeep\'s Workshop, the play file\'s home');
await page.goto(PLAY + '?play=emberdeep');
await page.waitForFunction(() => window.__ed && __ed.game && __ed.game.sceneName === 'title'); await windows(page).open('help/about');
await Promise.all([page.waitForURL(u => new URL(u).searchParams.has('list')), windows(page).row('Every page').catch(() => {})]);   // (the page is gone as it is pressed)
if (await page.textContent('h1') !== 'my-3D2dge') fail('?play=emberdeep: its Every page button didn\'t reach the list');

/* an entry's own link, its heading: the Playground's opens the playground in Emberdeep (its at, '#playground': without
   one the link is the page alone, which for Emberdeep is the game's title), on the Labs page and in the play file's list */
for (const [where, list] of [['the Labs page', SITE + '/labs'], ['the play file\'s list', PLAY + '?list']]) {
  await page.goto('about:blank'); await page.goto(list);
  const href = await page.$$eval('#list h3 a', as => (as.find(a => a.firstChild && a.firstChild.textContent === 'Playground') || {}).href || '');
  if (!href) { fail(`${where}: no entry headed Playground`); continue; }
  await page.goto('about:blank'); await page.goto(href);
  const at = await page.waitForFunction(() => window.__ed && __ed.ED && __ed.ED.mode === 'playground' && __ed.game.sceneName === 'playground', null, { timeout: 30000 }).then(() => true, () => false);
  if (!at) fail(`${where}: the Playground's own link (${href.replace(SITE, '').replace(PLAY, 'index.html')}) opened ${await page.evaluate(() => window.__ed && __ed.game ? 'Emberdeep\'s ' + __ed.game.sceneName : 'no game')}, not the playground`);
}

/* the way back: each lab's "All labs" link, and the game's Settings (Help, About) */
const LABS_BACK = ['mocap-lab', 'asset-lab'], LABS_UP = ['mocap-lab'];
for (const lab of LABS_BACK) {
  await page.goto(SITE + '/' + lab);
  const a = page.locator('a.to-labs');
  if (await a.count() !== 1) { fail(lab + ': no All labs link'); continue; }
  await Promise.all([page.waitForURL(/\/labs\.html$/), a.click()]);
  if (await page.textContent('h1') !== 'Labs') fail(lab + ': All labs did not open the Labs page');
}
await page.goto(SITE + '/emberdeep');
await page.waitForFunction(() => window.__ed && __ed.game && __ed.game.sceneName === 'title'); await windows(page).open('help/about');
await Promise.all([page.waitForURL(/\/labs\.html$/), windows(page).row('Every page').catch(() => {})]);
if (await page.textContent('h1') !== 'Labs') fail('the Settings button (Every page) did not open the Labs page');

/* held upright on a phone, every lab's picture fills the screen (the engine's portrait sizing) */
const phone = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
for (const lab of LABS_UP) {
  await phone.goto(SITE + '/' + lab);
  await phone.waitForTimeout(500);
  const fills = await phone.evaluate(() => { const sc = (window.__mocap || window.__game).game.screen; return sc.W * sc.S >= sc.canvas.width - sc.S && sc.H * sc.S >= sc.canvas.height - sc.S; });
  if (!fills) fail(lab + ': the picture does not fill an upright phone');
  const cut = await phone.evaluate(() => [...document.querySelectorAll('.controls button, .top button')].filter(e => { const r = e.getBoundingClientRect(); return r.width && (r.right > innerWidth + 1 || r.left < -1); }).map(e => e.textContent.trim()));
  if (cut.length) fail(lab + ': buttons run off an upright phone: ' + cut.join(', '));
}
// the Asset Lab is a page, not a picture: upright on a phone, nothing runs off its side, and picking an entry draws it
await phone.goto(SITE + '/asset-lab#barrel');
await phone.waitForTimeout(500); await phone.evaluate(() => document.getElementById('grid').scrollIntoView()); await phone.waitForTimeout(500);   // (a tile draws as it comes into view)
const wide = await phone.evaluate(() => ({ over: document.documentElement.scrollWidth - innerWidth, shown: !document.getElementById('pick').hidden && __assets.S.sel.id === 'barrel' && document.getElementById('pickName').textContent.includes('barrel'), tiles: document.querySelectorAll('#grid .tile canvas').length }));   // (the link's own entry: the stage always shows one)
if (wide.over > 1) fail('asset-lab: the page is ' + wide.over + ' pixels wider than an upright phone');
if (!wide.shown || !wide.tiles) fail('asset-lab: #barrel did not show the barrel, or the grid drew nothing: ' + JSON.stringify(wide));

await browser.close();
server.close();
if (problems.length) { console.error('labs check FAILED:\n  ' + problems.join('\n  ')); process.exit(1); }
console.log(`labs check passed: ${siteLinks.length} links (${opened} pages opened on the site, all found as files); the play file: ${ids.length} pages letter for letter, ${played} routes played from the file (${threeD.size} pages in 3D), each page's own settings, ${moved} of the editions' old addresses at their kits, the way back from 2; the way back from ${LABS_BACK.length} labs and the game, ${LABS_UP.length} lab${LABS_UP.length === 1 ? '' : 's'} ${LABS_UP.length === 1 ? 'fills' : 'fill'} an upright phone, ${LABS_UP.length === 1 ? 'its' : 'their'} buttons on screen, the Asset Lab fits one`);
