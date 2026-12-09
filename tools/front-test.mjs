// The play file's Waystone Hall (src/front; docs/HANDOFF-FRONT.md section 5): the front door index.html opens on, run on
// the engine over the Labs list it carries (D123, D124). Each group names the part that added it:
//   1. build shape (A1): one readable engine in the file; its head, the file and the hall's part within their limits
//      (tools/play.mjs LIMITS); the run and late parts named, the motion capture's once each; the Labs page untouched by
//      the play build's directives; labsLines refusing a duplicate, a brace and an empty field
//   2. routes untouched (A1): a page the file carries (?play=...) runs no hall code and shows no bar; ?play=nope says so
//      with nothing of the hall's; ?list is the list with no engine
//   3. the dark launch (A1, flipped in A5): while the home is the list (<!-- @play-boot list -->) the root is the list,
//      with no engine, and #hall runs the hall; once it is the hall, the root runs it and #list shows the list over it
//   4. the fallback (A1): a hall that throws, one that never draws and one that throws in its first draw fall back to the
//      list (its links reached by Tab); one opened in a background tab (emulated: headless Chromium never hides a page;
//      its frames held and its timers stopped) counts no time until it is shown; one whose address turns to #list
//      before it runs starts in the list view and stays (Back to the hall, L and Escape; a menu left open over the hall
//      closed on the way; one tapped while the file loads stays at the list's top), and one that throws in its first
//      draw falls back only once the hall shows; a late part that throws only warns
// It serves the repository as tools/labs-test.mjs does (tools/routes.json) and opens the file from disk; CHROMIUM_PATH
// picks a browser. FRONT_TIMING=report (tools/test-run.mjs --all sets it) prints the timings the later groups take and
// never fails on them. Usage: node tools/front-test.mjs (run node tools/build.mjs first). Exit code 1 on a failure.
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFileSync, writeFileSync, existsSync, statSync, mkdirSync } from 'node:fs';
import { resolve, join, extname } from 'node:path';
import { pathToFileURL } from 'node:url';
import { LIMITS } from './play.mjs';
import { labsLines } from './lines.mjs';

const root = resolve('.'), out = join(root, 'check-output/front-test'); mkdirSync(out, { recursive: true });
const failures = [], fail = m => { failures.push(m); console.log('  FAIL ' + m); }, ok = m => console.log('  ok   ' + m);
const check = (cond, good, bad) => cond ? ok(good) : fail(bad || good);

/* a static server with tools/routes.json's rewrites (tools/labs-test.mjs's) */
const rules = JSON.parse(readFileSync(join(root, 'tools/routes.json'), 'utf8')).rewrites.map(r => ({
  re: new RegExp('^' + r.source.split(/(:\w+\([^)]+\))/).map((part, i) => i % 2 ? part.replace(/:(\w+)\(([^)]+)\)/, '(?<$1>$2)') : part.replace(/\./g, '\\.').replace(/:(\w+)(?![\w>])/g, '(?<$1>[^/]+)')).join('') + '$'),
  to: r.destination,
}));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png' };
// /front-slow: the play file, its bytes up to its late parts (the hall has run by then) sent at once and the rest held
// until the test calls release(): a page still loading after the hall started
let release = () => {};
const server = createServer((req, res) => {
  let path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (path === '/front-slow') {
    const all = readFileSync(join(root, 'index.html')), cut = all.indexOf('data-file="src/mocap/readable.js"');
    res.writeHead(200, { 'content-type': TYPES['.html'] }); res.write(all.subarray(0, cut)); release = () => res.end(all.subarray(cut)); return;
  }
  for (const r of rules) { const m = path.match(r.re); if (m) { path = r.to.replace(/:(\w+)/g, (_, k) => m.groups[k]); break; } }
  const file = join(root, path);
  if (!file.startsWith(root) || !existsSync(file) || !statSync(file).isFile()) { res.writeHead(404); res.end('not found'); return; }
  res.writeHead(200, { 'content-type': TYPES[extname(file)] || 'application/octet-stream' });
  res.end(readFileSync(file));
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const SITE = 'http://127.0.0.1:' + server.address().port;

const html = readFileSync(join(root, 'index.html'), 'utf8'), PLAY = pathToFileURL(join(root, 'index.html')).href;
const LABS = JSON.parse(readFileSync(join(root, 'src/labs.json'), 'utf8'));
const LINKS = LABS.sections.reduce((n, S) => n + S.entries.reduce((m, L) => m + 1 + L.links.filter(([, add]) => !/[?&]set=library\b/.test(add)).length, 0), 0);   // (the CMU library's link isn't carried)
const HOME = (/<!-- @play-boot (\w+) -->/.exec(readFileSync(join(root, 'src/labs.template.html'), 'utf8')) || [])[1] || 'list';
const ENGINE_BANNER = '/* ---- inlined from engine/my-3d2dge.js ---- */';

console.log('1. build shape');
{
  check(html.split(ENGINE_BANNER).length - 1 === 1, 'one readable engine in the file (its exact banner once)', `the readable engine's banner is in the file ${html.split(ENGINE_BANNER).length - 1} times, not once`);
  const head = Buffer.byteLength(html.slice(0, html.indexOf('</head>'))), size = Buffer.byteLength(html);
  check(head <= LIMITS.head, `the head is ${head.toLocaleString('en-US')} B, within ${LIMITS.head.toLocaleString('en-US')}`, `the head is ${head} B, past ${LIMITS.head}`);
  check(size <= LIMITS.file, `the file is ${size.toLocaleString('en-US')} B, within ${LIMITS.file.toLocaleString('en-US')}`, `the file is ${size} B, past ${LIMITS.file}`);
  const parts = [...html.matchAll(/<script type="text\/plain" data-part="(\w+)"([^>]*)>([\s\S]*?)<\/script>/g)].map(m => ({ hash: m[1], file: (/data-file="([^"]+)"/.exec(m[2]) || [])[1] || null, late: /\bdata-late\b/.test(m[2]), bytes: Buffer.byteLength(m[3]) }));
  const own = parts.filter(p => p.file), hall = own.find(p => p.file === 'src/front');
  check(!!hall && hall.bytes <= LIMITS.part, `the hall's part is ${hall ? hall.bytes.toLocaleString('en-US') : '?'} B, within ${LIMITS.part.toLocaleString('en-US')}`, `the hall's part (data-file="src/front") is ${hall ? hall.bytes + ' B, past ' + LIMITS.part : 'missing'}`);
  const want = ['engine/my-3d2dge.js', 'src/front', 'src/mocap/readable.js', 'src/mocap/mocap.js', 'src/mocap/sets/hero.js'];
  check(JSON.stringify(own.map(p => p.file)) === JSON.stringify(want) && own.filter(p => p.late).map(p => p.file).join() === want.slice(2).join(),
    'the run parts (the engine, the hall) and the late ones (the motion capture) named, once each, in order', 'the run and late parts are ' + JSON.stringify(own.map(p => p.file + (p.late ? ' (late)' : ''))) + ', not ' + JSON.stringify(want));
  check(parts.length === 9, `${parts.length} data-part elements (the 8 shared at v0.108.11 and the hall's)`, `${parts.length} data-part elements, not 9: a shared part unshared? (tools/play.mjs SHARE)`);
  const labs = readFileSync(join(root, 'examples/labs.html'), 'utf8'), stray = ['@play', 'front-bar', 'game-lines'].filter(s => labs.includes(s));
  check(!stray.length, 'the Labs page (examples/labs.html) holds nothing of the play build\'s', 'examples/labs.html holds ' + stray.join(', '));
  const base = { sections: [{ id: 'kits', title: 'Kits', entries: [{ title: 'One', page: 'a', what: 'A.', links: [] }] }] };
  const throws = fx => { try { labsLines(fx); return false; } catch (e) { return true; } };
  const dup = JSON.parse(JSON.stringify(base)); dup.sections[0].entries.push({ title: 'One', page: 'b', what: 'B.', links: [] });
  const brace = JSON.parse(JSON.stringify(base)); brace.sections[0].entries[0].what = 'A {count}.';
  const empty = JSON.parse(JSON.stringify(base)); empty.sections[0].entries[0].what = '';
  check(!throws(base) && throws(dup) && throws(brace) && throws(empty), 'labsLines refuses a duplicate title, a brace and an empty field (and takes a good list)',
    `labsLines: a good list ${throws(base) ? 'throws' : 'passes'}, a duplicate ${throws(dup) ? 'throws' : 'passes'}, a brace ${throws(brace) ? 'throws' : 'passes'}, an empty field ${throws(empty) ? 'throws' : 'passes'}`);
}

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
/** a page with its errors collected (page errors, and console errors: the engine reports its own with console.error) */
async function open(url, { init, viewport = { width: 1280, height: 800 }, wait } = {}) {
  const ctx = await browser.newContext({ viewport }), p = await ctx.newPage(), errors = [];
  if (init) await p.addInitScript(init);
  p.on('pageerror', e => errors.push(String(e))); p.on('console', m => { if (m.type() === 'error' && !/\/favicon\.ico$/.test(m.location().url || '')) errors.push('console: ' + m.text()); });   // (a served page's favicon is the browser's ask, not the page's)
  await p.goto(url, wait ? { waitUntil: wait } : undefined);   // (wait: 'commit' for a page still loading)
  return { p, ctx, errors };
}
const state = p => p.evaluate(() => {
  const shown = sel => { const e = document.querySelector(sel); return !!e && getComputedStyle(e).display !== 'none'; };
  return { front: document.documentElement.classList.contains('front'), listview: document.documentElement.classList.contains('listview'), hall: !!window.__front, engine: !!window.My3D2dge,
    bar: shown('#front-bar'), stage: shown('#front-stage'), boot: !!document.getElementById('e3-boot'), err: !!document.getElementById('my3d2dge-error'), main: shown('main'),
    links: document.querySelectorAll('#list a').length, h1: (document.querySelector('h1') || {}).textContent || null, frames: window.__front ? window.__front.frames : null,
    failed: !!(window.__play && window.__play.failed), current: window.My3D2dge && My3D2dge.current ? (My3D2dge.current.o.canvas && My3D2dge.current.o.canvas.id) || '(none)' : null };
});

console.log('2. routes untouched');
for (const [route, own] of [['?play=arena', () => window.__game && My3D2dge.current === window.__game.game], ['?play=emberdeep', () => window.__ed && My3D2dge.current === window.__ed.game],
  ['?play=2d#rpg', () => window.__game && My3D2dge.current === window.__game.game], ['?play=3d#horror', () => !!(window.My3D2dge && My3D2dge.current)]]) {
  const { p, ctx, errors } = await open(PLAY + route);
  await p.waitForFunction(own, null, { timeout: 30000 }).catch(() => {});
  const t0 = Date.now(); let st;
  do { st = await state(p); if (st.front || st.hall || st.bar) break; await p.waitForTimeout(250); } while (Date.now() - t0 < 2000);   // (its first 2 s)
  const mine = await p.evaluate(own);
  check(!st.front && !st.hall && !st.bar && mine && st.current !== 'front-screen' && !errors.length, `${route}: its own game (${st.current}), no hall, no bar`,
    `${route}: ${JSON.stringify({ front: st.front, hall: st.hall, bar: st.bar, ownGame: mine, canvas: st.current })}${errors.length ? ' errors: ' + errors.slice(0, 3).join(' | ') : ''}`);
  await ctx.close();
}
{
  const { p, ctx, errors } = await open(PLAY + '?play=nope');
  await p.waitForTimeout(600);
  const st = await state(p), missing = await p.evaluate(() => { const e = document.querySelector('.missing'); return e && getComputedStyle(e).display !== 'none' ? e.textContent : null; });
  check(missing && !st.boot && !st.bar && !st.stage && !st.hall && !errors.length, '?play=nope: the missing notice, and no splash, bar, canvas or hall',
    `?play=nope: ${JSON.stringify({ missing, boot: st.boot, bar: st.bar, stage: st.stage, hall: st.hall })}${errors.length ? ' errors: ' + errors.join(' | ') : ''}`);
  await ctx.close();
}
{
  const { p, ctx, errors } = await open(PLAY + '?list');
  await p.waitForTimeout(1500);
  const st = await state(p);
  check(!st.engine && !st.front && !st.bar && st.links === LINKS && !errors.length, `?list: the list (${st.links} links), no engine`, `?list: ${JSON.stringify(st)}${errors.length ? ' errors: ' + errors.join(' | ') : ''}`);
  await ctx.close();
}

console.log(`3. the dark launch (the home: ${HOME === 'hall' ? 'the Waystone Hall' : 'the Labs list'})`);
const hallRuns = p => p.waitForFunction(() => window.__front && __front.frames > 2, null, { timeout: 20000 }).then(() => true, () => false);
for (const [where, base] of [['file', PLAY], ['served', SITE + '/']]) {
  if (HOME === 'list') {
    const { p, ctx, errors } = await open(base);
    await p.waitForTimeout(1500);
    const st = await state(p);
    check(!st.engine && !st.front && !st.bar && st.main && st.links === LINKS && st.h1 === 'my-3D2dge' && !errors.length, `the root (${where}): the list, no engine`, `the root (${where}): ${JSON.stringify(st)}${errors.length ? ' errors: ' + errors.join(' | ') : ''}`);
    await ctx.close();
  } else {
    const { p, ctx, errors } = await open(base + '#list');
    const ran = await hallRuns(p) || await p.evaluate(() => !!(window.__front && __front.game.sceneName === 'list'));
    const st = await state(p);
    check(ran && st.listview && !st.front && st.main && st.links === LINKS && !errors.length, `#list (${where}): the list over the hall`, `#list (${where}): ${JSON.stringify(st)}${errors.length ? ' errors: ' + errors.join(' | ') : ''}`);
    await ctx.close();
  }
  const { p, ctx, errors } = await open(base + (HOME === 'list' ? '#hall' : ''));
  const ran = await hallRuns(p), st = await state(p), same = await p.evaluate(() => !!window.__front && My3D2dge.current === __front.game);
  check(ran && st.front && st.bar && !st.main && same && !st.failed && !errors.length, `${HOME === 'list' ? '#hall' : 'the root'} (${where}): the hall runs (${st.frames} frames)`, `${HOME === 'list' ? '#hall' : 'the root'} (${where}): ${JSON.stringify(st)}${errors.length ? ' errors: ' + errors.join(' | ') : ''}`);
  await ctx.close();
}

console.log('4. the fallback');
// copies of the file with the hall's part changed (check-output/front-test/), each opened at #hall
const hallPart = /(<script type="text\/plain" data-part="\w+" data-file="src\/front">)([\s\S]*?)(<\/script>)/;
const copy = (name, fn) => {
  const m = hallPart.exec(html); if (!m) { fail('the file has no hall part (data-file="src/front")'); return null; }
  const body = fn(m[2]); if (body === null) { fail(name + ': the hall part no longer holds the code this copy changes'); return null; }
  const f = join(out, name + '.html'); writeFileSync(f, html.slice(0, m.index) + m[1] + body + m[3] + html.slice(m.index + m[0].length)); return pathToFileURL(f).href + '#hall';
};
// when the page was parsed, and when it fell back (the bootstrap's __play.fail says so in the console)
const CLOCK = `document.addEventListener('DOMContentLoaded', () => { window.__dcl = performance.now(); });
  { const w = console.warn; console.warn = (...a) => { if (/fell back to the list/.test(String(a[0])) && window.__off === undefined) window.__off = performance.now(); return w.apply(console, a); }; }`;
// a background tab, shown 5 s after the page is parsed: the page says it is hidden, its animation frames wait, and its
// intervals stop (as a browser throttles or freezes a hidden tab's timers); once shown, each interval ticks first, the
// whole time hidden behind it, and then the held frames run
const HIDDEN = `{ let hidden = true; const held = [], ticks = new Set(), raf = window.requestAnimationFrame.bind(window), si = window.setInterval.bind(window), ci = window.clearInterval.bind(window);
  Object.defineProperty(Document.prototype, 'visibilityState', { configurable: true, get() { return hidden ? 'hidden' : 'visible'; } });
  Object.defineProperty(Document.prototype, 'hidden', { configurable: true, get() { return hidden; } });
  window.requestAnimationFrame = cb => { if (!hidden) return raf(cb); held.push(cb); return -held.length; };
  window.setInterval = (cb, ms, ...a) => { const f = () => cb(...a), id = si(() => { if (!hidden) f(); }, ms); f.id = id; ticks.add(f); return id; };
  window.clearInterval = id => { for (const f of ticks) if (f.id === id) ticks.delete(f); ci(id); };
  document.addEventListener('DOMContentLoaded', () => setTimeout(() => { hidden = false; window.__shown = performance.now(); for (const f of [...ticks]) f(); const t = performance.now(); for (const cb of held.splice(0)) cb(t); document.dispatchEvent(new Event('visibilitychange')); }, 5000)); }`;
/** after a fallback the list is the page's: Tab reaches its first link, and Enter opens it */
async function tabToList(p, name) {
  for (let i = 0; i < 60; i++) {
    await p.keyboard.press('Tab');
    if (await p.evaluate(() => document.activeElement === document.querySelector('#list a'))) {
      await Promise.all([p.waitForURL(u => /[?&]play=/.test(u), { timeout: 10000 }).catch(() => {}), p.keyboard.press('Enter')]);
      return check(/[?&]play=/.test(p.url()), `${name}: Tab reaches the list's first link, and Enter opens it`, `${name}: Enter on the list's first link stayed at ${p.url()}`);
    }
  }
  fail(`${name}: Tab never reached the list's first link`);
}
const fellBack = st => !st.front && st.main && !st.boot && !st.err && st.failed;
{
  const url = copy('throws', () => 'throw new Error(1)');
  if (url) {
    const { p, ctx } = await open(url, { init: CLOCK });
    await p.waitForFunction(() => window.__dcl !== undefined, null, { timeout: 30000 });
    const t = await p.evaluate(() => [window.__dcl, window.__off]), st = await state(p);
    check(fellBack(st) && t[1] !== undefined && t[1] - t[0] <= 200, `a hall that throws: back to the list ${Math.round(t[1] - t[0])} ms from DOMContentLoaded`, `a hall that throws: ${JSON.stringify({ st, dcl: t[0], off: t[1] })}`);
    await tabToList(p, 'a hall that throws'); await ctx.close();
  }
}
const NEVER = () => 'window.__front = { frames: 0 };';   // (it starts nothing: no game, no frame)
{
  const url = copy('never-draws', NEVER);
  if (url) {
    const { p, ctx } = await open(url, { init: CLOCK });
    await p.waitForFunction(() => window.__off !== undefined, null, { timeout: 15000 }).catch(() => {});
    const t = await p.evaluate(() => [window.__dcl, window.__off]), st = await state(p);
    check(fellBack(st) && t[1] - t[0] <= 3500, `a hall that never draws: back to the list ${Math.round(t[1] - t[0])} ms from DOMContentLoaded`, `a hall that never draws: ${JSON.stringify({ st, dcl: t[0], off: t[1] })}`);
    await tabToList(p, 'a hall that never draws'); await ctx.close();
  }
}
{
  const url = copy('throws-in-draw', b => b.includes('drawWorld(r); drawHero(r);') ? b.replace('drawWorld(r); drawHero(r);', "throw new Error('the first draw');") : null);
  if (url) {
    const { p, ctx } = await open(url, { init: CLOCK });
    await p.waitForFunction(() => window.__off !== undefined, null, { timeout: 15000 }).catch(() => {});
    await p.waitForTimeout(800);
    const st = await state(p);
    check(fellBack(st), 'a hall that throws in its first draw: back to the list, with no error panel', `a hall that throws in its first draw: ${JSON.stringify(st)}`);
    await tabToList(p, 'a hall that throws in its first draw'); await ctx.close();
  }
}
{
  const { p, ctx, errors } = await open(PLAY + '#hall', { init: CLOCK + '\n' + HIDDEN });
  await p.waitForFunction(() => window.__dcl !== undefined, null, { timeout: 30000 });
  await p.waitForFunction(() => performance.now() > window.__dcl + 9000, null, { timeout: 20000, polling: 250 });
  const st = await state(p);
  check(st.front && !st.failed && st.frames > 0 && !errors.length, `a hall opened in a background tab: no fallback while hidden, and ${st.frames} frames once shown`, `a hall opened hidden: ${JSON.stringify(st)}${errors.length ? ' errors: ' + errors.join(' | ') : ''}`);
  await ctx.close();
}
{
  const url = copy('never-draws', NEVER);
  if (url) {
    const { p, ctx } = await open(url, { init: CLOCK + '\n' + HIDDEN });
    await p.waitForFunction(() => window.__off !== undefined, null, { timeout: 20000 }).catch(() => {});
    const t = await p.evaluate(() => [window.__shown, window.__off]), st = await state(p), after = t[1] - t[0];
    check(fellBack(st) && after >= 2500 && after <= 4500, `a hall that never draws, opened hidden: back to the list ${Math.round(after)} ms after it was shown`, `a hall that never draws, opened hidden: ${JSON.stringify({ st, shown: t[0], off: t[1] })}`);
    await tabToList(p, 'a hall that never draws, opened hidden'); await ctx.close();
  }
}
// the address turned to #list before the hall runs (as a tap on the bar's Every page during the load does)
const LISTFIRST = `new MutationObserver((m, o) => { if (document.getElementById('front-bar')) { o.disconnect(); history.replaceState(null, '', '#list'); window.dispatchEvent(new HashChangeEvent('hashchange')); } }).observe(document, { childList: true, subtree: true });`;
{
  // a hall that starts in the list view (the address turned to #list before the hall ran, as a tap on the bar's Every
  // page during the load does): it draws only the list scene, and the watchdog must not take that for a dead hall
  const { p, ctx, errors } = await open(PLAY + '#hall', { init: CLOCK + '\n' + LISTFIRST });
  await p.waitForFunction(() => window.__dcl !== undefined, null, { timeout: 30000 });
  await p.waitForFunction(() => performance.now() > window.__dcl + 4500, null, { timeout: 20000, polling: 250 });
  const st = await state(p), scene = await p.evaluate(() => window.__front && __front.game.sceneName);
  check(st.listview && !st.front && st.main && !st.failed && scene === 'list' && !errors.length, 'a hall started at #list: the list over it, no fallback 4.5 s on', `a hall started at #list: ${JSON.stringify({ st, scene })}${errors.length ? ' errors: ' + errors.join(' | ') : ''}`);
  // the list view: the bar's Every page reads Back to the hall, no corner button of the hall's shows over the list, and
  // the bar never covers the list's own jump bar, scrolled or not
  const lv = await p.evaluate(async () => {
    const b = document.getElementById('front-list'), c = document.getElementById('e3-corner'), r = () => [document.getElementById('front-bar').getBoundingClientRect(), document.getElementById('jump').getBoundingClientRect()];
    const over = ([a, n]) => a.bottom > n.top + 1 && a.top < n.bottom - 1 && a.right > n.left && a.left < n.right;
    const top = over(r()); document.documentElement.style.scrollBehavior = 'auto'; document.getElementById('kits').scrollIntoView(); await new Promise(f => requestAnimationFrame(() => requestAnimationFrame(f)));
    const sh = window.__front && __front.game.shell && __front.game.shell.root;
    return { text: b.textContent.trim(), href: b.getAttribute('href'), corner: !!c && getComputedStyle(c).display !== 'none', shell: !!sh && getComputedStyle(sh).display !== 'none', top, scrolled: over(r()) };
  });
  check(lv.text === 'Back to the hall' && lv.href === '#hall' && !lv.corner && !lv.shell && !lv.top && !lv.scrolled, 'the list view: Back to the hall in the bar, none of the hall\'s corner button or HUD, the jump bar uncovered', `the list view: ${JSON.stringify(lv)}`);
  await p.click('#front-list');
  const back = await hallRuns(p), st2 = await state(p), label = await p.evaluate(() => [document.getElementById('front-list').textContent.trim(), location.hash]);
  check(back && st2.front && !st2.listview && !st2.failed && label[0] === 'Every page' && label[1] === '#hall', `a hall started at #list: Back to the hall brings the hall (${st2.frames} frames), the bar's Every page again`, `a hall started at #list, then Back to the hall: ${JSON.stringify({ st2, label })}`);
  await p.keyboard.press('l'); await p.waitForFunction(() => document.documentElement.classList.contains('listview'), null, { timeout: 5000 }).catch(() => {});
  const atTop = await p.evaluate(() => [Math.round(scrollY), Math.round(document.getElementById('front-bar').getBoundingClientRect().top), document.documentElement.classList.contains('listview') && location.hash === '#list' && __front.game.sceneName === 'list']);
  check(atTop[2] && atTop[0] === 0 && atTop[1] >= 0, 'L opens the list view at its top, the bar in sight', `L: the list view ${atTop[2]}, scrolled to ${atTop[0]}, the bar at ${atTop[1]}`);
  await p.keyboard.press('Escape'); await p.waitForFunction(() => document.documentElement.classList.contains('front'), null, { timeout: 5000 }).catch(() => {});
  const st3 = await state(p), hash3 = await p.evaluate(() => location.hash);
  check(atTop[2] && st3.front && !st3.listview && !st3.failed && hash3 !== '#list', 'the hall: L shows the list, and Escape brings the hall back', `the hall, L then Escape: ${JSON.stringify({ list: atTop[2], st3, hash3 })}`);
  // a menu open over the hall closes on the way to the list: one Escape there brings the hall back
  await p.keyboard.press('p'); await p.waitForFunction(() => __front.game.shell && __front.game.shell.screen === 'pause', null, { timeout: 5000 }).catch(() => {});
  const paused = await p.evaluate(() => __front.game.shell.screen);
  await p.click('#front-list'); await p.waitForFunction(() => document.documentElement.classList.contains('listview'), null, { timeout: 5000 }).catch(() => {});
  const inList = await p.evaluate(() => [__front.game.sceneName, __front.game.shell.screen, __front.game.paused]);
  await p.keyboard.press('Escape'); await p.waitForFunction(() => document.documentElement.classList.contains('front'), null, { timeout: 5000 }).catch(() => {});
  const st4 = await state(p);
  check(paused === 'pause' && inList[0] === 'list' && inList[1] === null && !inList[2] && st4.front && !st4.listview, 'the pause menu open, Every page: the menu closes, and one Escape in the list brings the hall back', `the pause menu, then Every page, then Escape: ${JSON.stringify({ paused, inList, st4 })}`);
  await ctx.close();
}
{
  // Every page tapped while the file still loads: the list view stays at its top once the load ends (the browser then
  // scrolls to the address's #list, which the list view's own CSS keeps at the top)
  const { p, ctx, errors } = await open(SITE + '/front-slow#hall', { wait: 'commit' });
  const ran = await p.waitForFunction(() => window.__front && document.readyState === 'loading', null, { timeout: 20000 }).then(() => true, () => false);
  if (ran) await p.click('#front-list');
  release();
  await p.waitForFunction(() => document.readyState === 'complete', null, { timeout: 30000 }).catch(() => {}); await p.waitForTimeout(1500);
  const lv = await p.evaluate(() => [document.documentElement.classList.contains('listview'), Math.round(scrollY), Math.round(document.getElementById('front-bar').getBoundingClientRect().top)]);
  check(ran && lv[0] && lv[1] === 0 && lv[2] >= 0 && !errors.length, 'Every page tapped while the file loads: the list view, at its top once the load ends', `Every page during the load: ${JSON.stringify({ ran, lv })}${errors.length ? ' errors: ' + errors.join(' | ') : ''}`);
  await ctx.close();
}
{
  // a hall that throws in its first draw, started in the list view: no fallback while the list shows (its time is not
  // the hall's), then Back to the hall: its first frame of the hall guarded, back to the list for good
  const url = copy('throws-in-draw', b => b.includes('drawWorld(r); drawHero(r);') ? b.replace('drawWorld(r); drawHero(r);', "throw new Error('the first draw');") : null);
  if (url) {
    const { p, ctx } = await open(url, { init: CLOCK + '\n' + LISTFIRST });
    await p.waitForFunction(() => window.__dcl !== undefined, null, { timeout: 30000 });
    await p.waitForFunction(() => performance.now() > window.__dcl + 4500, null, { timeout: 20000, polling: 250 });
    const st = await state(p);
    await p.click('#front-list');
    await p.waitForFunction(() => window.__off !== undefined, null, { timeout: 8000 }).catch(() => {}); await p.waitForTimeout(800);
    const st2 = await state(p);
    check(st.listview && !st.failed && fellBack(st2), 'a hall that throws in its first draw, started at #list: the list, then Back to the hall falls back to the list with no error panel', `a hall that throws in its first draw, started at #list: ${JSON.stringify({ st, st2 })}`);
    await ctx.close();
  }
}
{
  // a late part that throws: a warning, and the hall goes on (no error panel, no console error, no fallback)
  const LATETHROWS = `{ let P; Object.defineProperty(window, '__play', { configurable: true, get() { return P; }, set(v) { P = v; const part = v.part; v.part = f => f === v.late[0] ? "throw new Error('a late part that throws')" : part(f); } }); }
    { const w = console.warn; window.__warned = []; console.warn = (...a) => { window.__warned.push(String(a[0])); return w.apply(console, a); }; }`;
  const { p, ctx, errors } = await open(PLAY + '#hall', { init: CLOCK + '\n' + LATETHROWS });
  const ran = await hallRuns(p); await p.waitForTimeout(1500);
  const st = await state(p), warned = await p.evaluate(() => window.__warned.filter(w => /could not run/.test(w)));
  check(ran && st.front && !st.failed && !st.err && warned.length === 1 && !errors.length, `a late part that throws: one warning (${warned[0]}), the hall goes on with no error panel`, `a late part that throws: ${JSON.stringify({ st, warned })}${errors.length ? ' errors: ' + errors.join(' | ') : ''}`);
  await ctx.close();
}

await browser.close(); server.close();
console.log(failures.length ? `front check FAILED: ${failures.length} failure(s)` : 'front check passed');
process.exit(failures.length ? 1 : 0);
