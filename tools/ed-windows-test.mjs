// Emberdeep's windows as a player finds them, in Chromium: the title's menu and what is on it, the character select, and Settings by the mouse, by a finger and by the keys, on
// every shape of screen. What the pages change is held by the suites of those things (ed-controls-test.mjs: bindings and Tools; ed-tune-test.mjs: the tuning).
// Usage: node tools/ed-windows-test.mjs [--only title,select,mouse,touch,shapes]   (the parts run beside each other, each on a page of its own: about half a minute)
//   title    its items in the owner's order (2026-12-23), with a save and without one; each window it opens, and Esc back out of it
//   select   turning from hero to hero, BEGIN, CONTINUE, START OVER (only by a second press; going elsewhere takes it back), GALLERY; leaving it changes nothing
//   mouse    the hover, a click on a row, a bar held, a number typed, the pages, the wheel, the window that steps aside for a change of the picture, the search (what a player calls by another word is found too), the cross
//   touch    the same under a finger: a tap, a bar slid along, a scroll that begins on a bar, the search's field, a flick
//   shapes   every page and tab at seven sizes, a phone upright and on its side among them: every row can be brought into view, and all that acts is on the screen (a finger tall by touch)
// Run node tools/build.mjs first. Pictures go to check-output/windows. Exit code 1 on any failure.
import { mkdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { asked, options } from './asked.mjs';
import { chromium } from './browser.mjs';
import { settled, windows } from './ed-windows.mjs';

options(['only', 'page']); const PARTS = ['title', 'select', 'mouse', 'touch', 'shapes'], ONLY = asked('only', PARTS), at = process.argv.indexOf('--page');
const URL0 = pathToFileURL(resolve(at > 0 ? process.argv[at + 1] : 'examples/emberdeep.html')).href, OUT = resolve('check-output/windows'); mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined }); let failed = 0, passed = 0;
const check = (ok, what, more) => { if (ok) passed++; else failed++; console.log((ok ? '  ok   ' : '  FAIL ') + what + (ok || more === undefined ? '' : '  ' + JSON.stringify(more).slice(0, 700))); };
const S = '__ed.UI.panels.settings.api', PHONE = { isMobile: true, hasTouch: true, deviceScaleFactor: 3 };
/** a page of the game: at (what follows the #), the size, by touch or not; ready once its place is there */
async function visit(at, w = 1280, h = 720, o = {}) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, ...o }), page = await ctx.newPage(), errors = []; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(URL0 + (at ? '#' + at : '')); await page.waitForFunction(at => window.__ed && (at ? __ed.ED.L : __ed.ED.mode === 'title') && __ed.UI.hot.length, at, { timeout: 60000 }); await settled(page, at ? 1500 : 500);
  return { page, W: windows(page, { touch: !!o.hasTouch }), ev: (f, a) => page.evaluate(f, a), key: async c => { await page.keyboard.press(c); await settled(page, 90); }, shot: n => page.screenshot({ path: OUT + '/' + n + '.png' }), end: async what => { check(!errors.length, what + ': no page error', errors.slice(0, 3)); await ctx.close(); } };
}
/** the title's items, as they are drawn (its other places to press have no name) */
const items = V => V.ev(() => __ed.UI.hot.map(h => h.label).filter(Boolean)), top = V => V.ev(() => (__ed.UI.top() || {}).id || null);

async function title() {
  console.log('title: its menu'); const MENU = ['NEW GAME', 'PROVING GROUNDS', 'PLAYGROUND', 'MULTIPLAYER', 'GALLERY', 'SETTINGS'];
  const V = await visit(''); let L = await items(V); check(L.join() === MENU.join(), 'with no save: ' + MENU.join(', '), L); await V.shot('title-new');
  for (const [name, id] of [['NEW GAME', 'characters'], ['MULTIPLAYER', 'join'], ['SETTINGS', 'settings']]) { await V.W.press(name); const open = await top(V); await V.key('Escape'); check(open === id && await top(V) === null && await V.ev(() => __ed.ED.mode) === 'title', name + ' opens its window, and Esc is back on the title', [open, await top(V)]); }
  await V.W.begin('Wanderer'); await V.page.waitForFunction(() => __ed.ED.mode === 'level' && __ed.ED.L); await V.ev(() => { __ed.saveGame(); __ed.game.go('title'); }); await V.page.waitForFunction(() => __ed.ED.mode === 'title'); await settled(V.page, 500);
  L = await items(V); check(L.join() === ['CONTINUE', ...MENU].join(), 'with a save CONTINUE stands first', L); await V.shot('title-saved');
  await V.W.press('PLAYGROUND'); check(await V.page.waitForFunction(() => __ed.ED.mode === 'playground', null, { timeout: 20000 }).then(() => true, () => false), 'PLAYGROUND goes there'); await V.end('the title');
}

async function select() {
  console.log('select: who plays'); const V = await visit(''), acts = () => V.ev(() => __ed.UI.panels.characters.api.acts()), lit = () => V.ev(() => __ed.UI.panels.characters.api.CHS.id), kept = () => V.ev(() => [__ed.CHAR.selected, __ed.ED.titleHero.character]);
  await V.key('Enter'); check(await top(V) === 'characters' && await lit() === 'wanderer' && (await acts()).join() === 'BEGIN,GALLERY', 'Enter on NEW GAME: the hero there is, who has no game yet, can begin or be looked at', [await top(V), await lit(), await acts()]);
  await V.key('ArrowRight'); const a = await lit(); await V.key('ArrowRight'); const b = await lit(); await V.key('ArrowRight'); const c = await lit(); check([a, b, c].join() === 'codex,dan,wanderer', 'the arrows turn from hero to hero, round and round', [a, b, c]);
  await V.key('ArrowLeft'); await V.shot('select-dan'); await V.key('Escape'); check((await kept()).join() === 'wanderer,wanderer' && await top(V) === null, 'looked at and left: nobody else plays', await kept());
  await V.W.press('NEW GAME'); await V.W.press('Codex'); check(await lit() === 'codex', 'a click on a card lights it'); await V.key('Enter');
  check(await V.page.waitForFunction(() => __ed.ED.mode === 'level' && __ed.ED.hero.character === 'codex' && __ed.ED.depth === 1, null, { timeout: 20000 }).then(() => true, () => false), 'Enter begins with him, in depth 1');
  await V.ev(() => { __ed.ED.hero.gold = 4321; __ed.saveGame(); __ed.game.go('title'); }); await V.page.waitForFunction(() => __ed.ED.mode === 'title'); await settled(V.page, 500);
  await V.W.press('NEW GAME'); check((await acts()).join() === 'CONTINUE,START OVER,GALLERY', 'a hero with a game goes on with it, or starts over', await acts()); await V.shot('select-saved');
  const gold = () => V.ev(() => (My3D2dge.store.get(__ed.characterSaveKey('codex')) || {}).gold), OVER = /^SURE|\?|LEVEL/i; await V.W.press('START OVER'); const sure = (await acts())[1]; check(sure !== 'START OVER' && OVER.test(sure) && await gold() === 4321, 'START OVER asks first: ' + sure, [sure, await gold()]);
  await V.key('Escape'); check((await acts())[1] === 'START OVER' && await top(V) === 'characters', 'Esc takes that back, and stays'); await V.W.press('START OVER'); await V.W.press('Dan'); await V.W.press('Codex'); check((await acts())[1] === 'START OVER' && await gold() === 4321, 'so does looking at another hero');
  await V.W.press('CONTINUE'); check(await V.page.waitForFunction(() => __ed.ED.hero && __ed.ED.hero.character === 'codex' && __ed.ED.hero.gold === 4321 && ['town', 'level'].includes(__ed.ED.mode), null, { timeout: 20000 }).then(() => true, () => false), 'CONTINUE: his game, his gold');
  await V.ev(() => __ed.game.go('title')); await V.page.waitForFunction(() => __ed.ED.mode === 'title'); await settled(V.page, 500); await V.W.begin('Codex', { over: true }); check(await V.page.waitForFunction(() => __ed.ED.mode === 'level' && __ed.ED.hero.character === 'codex' && __ed.ED.hero.gold < 4321, null, { timeout: 20000 }).then(() => true, () => false), 'and a second press starts over');
  await V.ev(() => __ed.game.go('title')); await V.page.waitForFunction(() => __ed.ED.mode === 'title'); await settled(V.page, 500); await V.W.press('NEW GAME'); await V.W.press('Dan'); await V.W.press('GALLERY'); check(await V.page.waitForFunction(() => __ed.ED.mode === 'gallery' && __ed.ED.hero.character === 'dan', null, { timeout: 20000 }).then(() => true, () => false), 'GALLERY shows the hero of the card'); await V.end('the select');
}

async function mouse() {
  console.log('mouse: Settings'); const V = await visit('town'), { page, W, ev } = V, go = async (name, dx = 0, dy = 0) => { const p = await W.spot(name); await page.mouse.move(p[0] + dx, p[1] + dy); await settled(page, 60); return p; };
  await page.mouse.move(640, 300); await W.open('sound'); await go('Mute'); check(await W.focus() === 'Mute', 'the hover puts the focus on a row', await W.focus());
  const by = await W.spot('Music'); await ev(([x, y]) => { const R = __ed.UI.panels.settings.api.MENU.R; __ed.game.screen.canvas.dispatchEvent(new PointerEvent('pointermove', { clientX: x, clientY: y, pointerType: 'mouse', pointerId: 1, isPrimary: true, bubbles: true })); R.go(R.list.find(r => r.label === 'Mute').id); }, by); await settled(page);
  const kept = await W.focus(); await page.mouse.move(by[0] + 4, by[1]); await settled(page); check(kept === 'Mute' && await W.focus() === 'Music', 'a row gone to in the very frame the mouse came to rest over another keeps the focus, till the mouse moves', [kept, await W.focus()]);
  await W.press('Mute'); const on = await W.value('Mute'); await W.press('Mute'); check(on && !await W.value('Mute'), 'a click on its row turns a switch, and again');
  const w = await ev(() => { const h = __ed.UI.hot.find(q => q.label === 'Music bar'), sc = __ed.game.screen; return h.w * sc.S / sc.dpr; }), p = await go('Music bar'); await page.mouse.down(); await page.mouse.move(p[0] + w * .25, p[1], { steps: 4 }); await settled(page, 60); const mid = await W.value('Music'); await page.mouse.move(p[0] + w, p[1], { steps: 4 }); await settled(page, 60); const end = await W.value('Music'); await page.mouse.up(); check(mid > .65 && mid < .85 && end === 1, 'a bar follows the mouse that holds it, to its end and no further', [mid, end]);
  await W.type('Music', 35); const over = await W.value('Music'); await W.press('Music value'); await page.keyboard.press('ControlOrMeta+a'); await page.keyboard.type('.35'); await page.mouse.click(300, 650); await settled(page); check(over === 1 && Math.abs(await W.value('Music') - .35) < 1e-9, 'a number typed over its value: 35 is its end, 1; and a press elsewhere keeps what was typed', [over, await W.value('Music')]);
  await W.press('Graphics'); check(await W.page() === 'graphics', 'a page chosen in the list'); const y0 = await ev(S + '.MENU.R.y'); await page.mouse.move(760, 400); await page.mouse.wheel(0, 100); await page.mouse.wheel(0, 100); await settled(page); const y1 = await ev(S + '.MENU.R.y'); await page.mouse.wheel(0, -200); await page.mouse.wheel(0, -200); await settled(page); check(y1 > y0 + 20 && await ev(S + '.MENU.R.y') < y1, 'the wheel scrolls the rows, down and up', [y0, y1]);
  const v = await ev(() => __ed.game.baseView.id === 'topdown' ? 'Isometric' : 'Top-down'); await W.show('View'); const q = await go('View: ' + v); await page.mouse.click(...q); await settled(page, 60); const peek = await ev(S + '.MENU.peek'); await page.mouse.move(q[0] + 40, q[1] + 60); await settled(page); check(peek > 0 && await ev(S + '.MENU.peek') <= 0 && await W.value('View') === await ev(() => __ed.game.baseView.id), 'a view chosen: the window steps aside for it, and is back as the mouse moves on', peek);
  await page.keyboard.press('/'); await settled(page); await page.keyboard.type('shake'); await settled(page); const found = (await W.rows()).filter(r => r.kind !== 'head').map(r => r.label); await V.shot('settings-search'); await V.key('Enter'); await V.key('Escape'); check(found.includes('Screen shake') && await ev(S + '.MENU.find') === '' && await top(V) === 'settings', '/ searches every page, and Esc ends the search first', found);
  const GREET = 'Wave, cheer, dance: with nothing to use', ASKS = [['execute', 'Execution threshold'], ['emote', GREET], ['hug', GREET], ['grab', 'Grip on a foe'], ['dog', 'How long the hound holds one'], ['dogs', 'How long the hound holds one'], ['rumble', 'Vibration'], ['fps', 'Frame rate'], ['god mode', 'Invulnerable'], ['hp', 'Hero life'], ['shattering', 'Shattering threshold'], ['zoom camera', 'Camera zoom'], ['controls', 'Controls'], ['keybind', 'Controls'], ['travel', 'Tools › Travel']];
  const miss = await ev(q => q.filter(([w, want]) => !__ed.UI.panels.settings.api.find(w).some(r => r.label === want)), ASKS), OURS = JSON.parse(readFileSync('src/emberdeep/64-menu.lines.json', 'utf8')).lines['menu.search.also'].split(';').flatMap(s => s.split(':')[1].split(',').map(w => w.trim()));
  const none = await ev(q => q.filter(w => __ed.UI.panels.settings.api.find(w).length < 2), OURS); await ev(() => __ed.UI.panels.settings.api.find('')); check(!miss.length && !none.length, 'what a player calls by another word is found as well, an Advanced number and a whole page too, and the game has a row for every word that stands for one', [miss, none]);
  await W.press('x'); check(await top(V) === null, 'the cross shuts it'); await V.end('the mouse');
}

async function touch() {
  console.log('touch: Settings under a finger'); const V = await visit('town', 390, 844, PHONE), { page, W, ev } = V, cdp = await page.context().newCDPSession(page), T = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y]) => ({ x, y })) });
  const drag = async ([x, y], dx, dy, n = 8, ms = 20) => { await T('touchStart', [[x, y]]); for (let i = 1; i <= n; i++) { await T('touchMove', [[x + dx * i / n, y + dy * i / n]]); await page.waitForTimeout(ms); } await settled(page, 40); };
  await page.touchscreen.tap(200, 300); await settled(page); await W.shut(); await W.open('sound'); await W.press('Mute'); check(await W.value('Mute') === true, 'a tap turns a switch'); await W.press('Mute');
  const p = await W.spot('Music bar'), was = await W.value('Music'); await drag(p, 48, 0); const slid = await W.value('Music'); await T('touchEnd', []); await settled(page); check(slid > was + .1 && await top(V) === 'settings', 'a finger slides along a bar, and that is no flick', [was, slid]);
  await W.open('graphics'); await W.show('Camera smoothing'); const q = await W.spot('Camera smoothing'), y = await ev(S + '.MENU.R.y'), v = await W.value('Camera smoothing'); await drag([q[0] + 60, q[1]], 0, -112); await T('touchEnd', []); await settled(page); check(await ev(S + '.MENU.R.y') > y + 30 && await W.value('Camera smoothing') === v, 'a finger that goes up from a bar scrolls, and changes nothing', [y, await ev(S + '.MENU.R.y'), v, await W.value('Camera smoothing')]);
  await W.press('Find a setting'); check(await ev(() => document.activeElement && document.activeElement.id) === 'ed-type', 'the search\'s field takes the finger itself, so a phone brings its keyboard'); await page.keyboard.type('zoom'); await settled(page); check((await W.rows()).some(r => r.label === 'Camera zoom'), 'and finds'); await page.keyboard.press('Enter'); await settled(page);
  for (let n = 0; n < 4 && await ev(S + '.MENU.find'); n++) { await Promise.all([T('touchStart', [[120, 500]]), ...[1, 2, 3, 4].map(i => T('touchMove', [[120 + i * 40, 500]])), T('touchEnd', [])]); await settled(page, 200); }   // (sent in one go: a hand that waits for each answer is too slow for a flick on a busy machine; and again, should it still be)
  check(await top(V) !== 'settings' || await ev(S + '.MENU.find') === '', 'a flick sideways backs out'); await V.end('the finger');
}

/** every page and tab of Settings on one screen: each row in turn brought into view, and all that acts there inside the screen */
async function shape([name, w, h, o = {}]) {
  const V = await visit('town', w, h, o); if (o.hasTouch) { await V.page.touchscreen.tap(w / 2, h / 2); await settled(V.page); await V.W.shut(); } await V.W.open('graphics');
  const r = await V.ev(async touch => {
    const X = __ed, A = X.UI.panels.settings.api, R = A.MENU.R, sc = X.game.screen, k = sc.S / sc.dpr, frame = () => new Promise(f => requestAnimationFrame(() => requestAnimationFrame(f))), bad = []; let rows = 0, pages = 0;
    for (const p of A.pages()) for (const t of A.tabs(p).length ? A.tabs(p) : [null]) {
      const at = t ? p + '/' + t : p; pages++; A.go(at); await frame(); const L = A.shown(), out = X.UI.hot.filter(q => q.label && (q.click || q.drag) && (q.x < 0 || q.y < 0 || q.x + q.w > X.game.W || q.y + q.h > X.game.H)); if (out.length) bad.push(at + ': off the screen: ' + out.map(q => q.label).slice(0, 4).join(', '));
      if (touch) { const [, ry, , rh] = L.rows, small = X.UI.hot.filter(q => q.click && q.label && !/ (before|after|value)$/.test(q.label) && q.h * k < 42 && !(q.y <= ry + 1 || q.y + q.h >= ry + rh - 1)); if (small.length) bad.push(at + ': under a finger\'s height: ' + small.map(q => q.label + ' ' + Math.round(q.h * k)).slice(0, 4).join(', ')); }
      if (L.rows[3] < 40 || L.rows[2] < 90) bad.push(at + ': no room for its rows: ' + L.rows);
      const list = A.rows().filter(q => !['head', 'note', 'info'].includes(q.kind)), some = list.length > 24 ? list.filter((q, i) => i % Math.ceil(list.length / 24) === 0 || i === list.length - 1) : list;   // (a tuning tab has a hundred: every few, and the last)
      for (const q of some) { rows++; A.MENU.nav = false; R.go(q.id, 0); await frame(); const name = q.items ? q.items[0].label : q.label, H = X.UI.hot.filter(u => u.label === name || (u.label || '').startsWith(name + ':')), [fx, fy, fw, fh] = A.shown().rows; if (!H.some(u => u.y >= fy - 2 && u.y + Math.min(u.h, 12) <= fy + fh + 2 && u.x >= fx - 2 && u.x + u.w <= fx + fw + 8)) bad.push(at + ': ' + name + ' does not come into view'); if (R.now() && R.now().id !== q.id) bad.push(at + ': the focus is not on ' + name); }
    }
    A.go('graphics'); return { bad, rows, pages, W: X.game.W, H: X.game.H };
  }, !!o.hasTouch);
  await settled(V.page); await V.shot('shape-' + name); check(!r.bad.length, `${name}, ${w} × ${h} (${r.W} × ${r.H} of the game's): ${r.pages} pages, ${r.rows} rows brought into view`, r.bad.slice(0, 8)); await V.end(name);
}
async function shapes() {
  console.log('shapes: every page on every screen'); const L = [['window', 1280, 720], ['tall', 1475, 1880], ['tv', 1920, 1080], ['small', 1024, 768], ['phone-upright', 390, 844, PHONE], ['phone-side', 844, 390, PHONE], ['little-phone', 320, 568, { ...PHONE, deviceScaleFactor: 2 }]];
  await Promise.all([0, 1, 2].map(async () => { for (let s; (s = L.shift());) await shape(s); }));
}

const t0 = Date.now(), RUN = { title, select, mouse, touch, shapes };
try { await Promise.all(ONLY.map(n => RUN[n]().catch(e => { failed++; console.log(`  FAIL ${n}: ${String(e && e.stack || e).slice(0, 900)}`); }))); } finally { await browser.close(); }
console.log(failed ? `ed-windows: ${failed} of ${failed + passed} FAILED` : `ed-windows ok: ${passed} checks in ${((Date.now() - t0) / 1000).toFixed(0)} s`); process.exit(failed ? 1 : 0);
