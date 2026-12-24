// Emberdeep's attract mode in Chromium (src/emberdeep/91-attract.js, 91-reel.js; git show c90d6af:docs/HANDOFF-52IN1.md, Part E, E6), as
// my-game-matrix's attr-10s-v3 asks and a filming tool (my-ai-marketing tools/footage/capture.mjs) uses it. Each page
// runs on a virtual clock with Math.random seeded (tools/filmstrip.mjs's repeatable, its --seed, imported), and
// navigator.getGamepads gives window.__pads, which a run fills:
//   1. the page's source names window.attract; its clips are the registry's, in order
//   2. each clip's play() from the title resolves by itself in 15 to 36 seconds, its first frames lit about as its
//      third to fifth seconds are (no drop-in from the dark above the depth); two clips each from #depth-2 and #town;
//      from inside another clip (5 s into clip i, play(i + 1)) clip i resolves 'replaced' at once and clip i + 1 starts
//      as it does from the title (its fingerprint)
//   3. a name that is no clip rejects; a play() asked for as soon as the page is there, before its first frame, starts its clip
//   4. idle: 9.5 s on the title starts nothing, 10.5 s starts the first clip and the next follows it; with CHARACTER
//      open nothing after 15 s
//   5. input ends it, each in a run of its own from the loop: an unbound key (KeyX), a bound one (KeyW), the mouse
//      moved 10 CSS px (2 px does not), a click, the wheel, a pad's button 0, its left stick, a tap: the title after
//      its fade, play()'s promise 'input', ED.hero the same object, DEV, DIFF, TUNE, OPT and the boss scars as they
//      were, the storage byte for byte; the press swallowed (a click held through the fade, let go over CONTINUE: the
//      title a second later)
//   6. real time, the processor slowed 4 times: molten-throne and shuddering-descent resolve within 38 wall seconds
//   7. ?noui in molten-throne, proving-grounds and lantern-quarter: no element visible but the canvas and the ones
//      holding it (the touch buttons on), the cursor none, no text drawn in an overlay from its second 1 to 7 (with
//      some drawn there without ?noui, and on the title with it); frame 240 of molten-throne with and without ?noui:
//      the life orb and the skill bar differ and the minimap's frame is gone (screenshots with --shots <dir>, to be read)
//   8. in a local 52in1 round (?hubtest=round&seed=1) play() rejects (once Emberdeep plays sessions: 98-hub.js)
// Run after node tools/build.mjs. node tools/ed-attract-test.mjs [--page <emberdeep.html>] [--only <clip>] [--shots <dir>]
// [--skip 2,6]. --page plays another copy of the page (the package's, tools/package.mjs --check); examples/emberdeep.html
// when none is named.
import { chromium } from './browser.mjs';
import { mkdirSync, readFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { repeatable } from './filmstrip.mjs';

const args = process.argv.slice(2), opt = n => { const i = args.indexOf('--' + n); return i >= 0 ? args[i + 1] : null; };
const FILE = resolve(opt('page') || 'examples/emberdeep.html'), URL0 = pathToFileURL(FILE).href, ONLY = opt('only'), SHOTS = opt('shots') ? resolve(opt('shots')) : null, SKIP = new Set((opt('skip') || '').split(',').filter(Boolean));
if (SHOTS) mkdirSync(SHOTS, { recursive: true });
const VIEW = { width: 1280, height: 720 };
const t00 = Date.now(), fails = [];
const check = (ok, what, more) => { console.log((ok ? 'ok   ' : 'FAIL ') + what + (ok || !more ? '' : ': ' + more)); if (!ok) fails.push(what); };

// installed before the page's scripts: tools/filmstrip.mjs's repeatable (a clock that moves only when __film.tick() runs
// frames of 1/60 s, a seeded Math.random, no sound, no GPU lighting, pads from window.__pads)

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--autoplay-policy=no-user-gesture-required'] });
/** a page of Emberdeep: virtual time (but o.real), seeded; o.touch a touch screen's context; booted unless o.noboot */
async function openPage(o = {}) {
  const ctx = await browser.newContext({ viewport: VIEW, hasTouch: !!o.touch, isMobile: false });
  const page = await ctx.newPage(); page.errors = [];
  page.on('pageerror', e => page.errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') page.errors.push(m.text()); if (m.type() === 'warning' && /scene:|while the scene/.test(m.text())) page.errors.push(m.text()); });
  if (!o.real) await page.addInitScript(repeatable, [o.seed || 1, 60]);
  await page.goto(URL0 + (o.search || '') + (o.hash || ''));
  page.ctx = ctx;
  if (!o.noboot) await boot(page, o.real);
  return page;
}
async function boot(page, real) {
  for (let i = 0; i < 600; i++) {
    const ok = await page.evaluate(real => { if (!real) window.__film.tick(4); return !!(window.__ed && window.__ed.game.sceneName && window.__ed.ED.mode); }, !!real);
    if (ok) return;
    if (real) await page.waitForTimeout(50);
  }
  throw new Error('no boot');
}
const close = async page => { await page.ctx.close(); };
/** run seconds of virtual time (frames of 1/60 s) */
const tick = (page, secs) => page.evaluate(n => { window.__film.tick(n); }, Math.round(secs * 60));
const vnow = page => page.evaluate(() => performance.now() / 1000);
/** play(id): its result lands in window.__res */
const play = (page, id) => page.evaluate(id => { const w = window, by = w.__resBy = w.__resBy || {}; w.__res = null; w.attract.play(id).then(v => { w.__res = by[id] = v; }, e => { w.__res = by[id] = { thrown: String(e && e.message || e) }; }); }, id);
/** step half a second at a time until play()'s promise settles (or max seconds): [its result, the virtual seconds taken] */
async function until(page, max = 40) {
  const t0 = await vnow(page);
  for (let i = 0; i < max * 2; i++) { const r = await page.evaluate(() => window.__res); if (r) return [r, (await vnow(page)) - t0]; await tick(page, .5); }
  return [await page.evaluate(() => window.__res), (await vnow(page)) - t0];
}
/** the mean light of the screen's buffer (game pixels, Rec. 601 luma, 0 to 1) */
const luma = page => page.evaluate(() => { const b = window.__ed.game.screen.buf, d = b.getContext('2d').getImageData(0, 0, b.width, b.height).data; let s = 0; for (let i = 0; i < d.length; i += 4) s += .299 * d[i] + .587 * d[i + 1] + .114 * d[i + 2]; return s / (d.length / 4) / 255; });
const state = page => page.evaluate(() => { const X = window.__ed, c = X.ED.staged; return { mode: X.ED.mode, scene: X.game.sceneName, staged: c ? c.id : null, fp: c ? c.fp : null, t: c ? +c.t.toFixed(2) : null }; });
/** what the borrow must put back, as text: DEV, DIFF, TUNE, OPT, the scars, the storage */
const digest = page => page.evaluate(() => { const X = window.__ed, s = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); s[k] = localStorage.getItem(k); }
  return JSON.stringify({ dev: X.DEV, diff: X.DIFF, tune: X.TUNE, opt: X.OPT, scars: X.BOSS_SCARS, store: Object.keys(s).sort().map(k => [k, s[k]]), hero: X.ED.hero === window.__hero0 }); });

const html = readFileSync(FILE, 'utf8');
// (the scenes with a clip, in the registry's order, read from the page's own script up to the next def: a scene may be a
// moment alone, Part G's keg toss, and is no clip)
const CLIPS = (() => { const out = []; for (const x of html.matchAll(/def\(['"]scene['"], ?['"]([a-z0-9-]+)['"]/g)) { const rest = html.slice(x.index + 1), end = rest.search(/\bdef\(['"]/), body = end < 0 ? rest : rest.slice(0, end); if (/\bclip: ?\{/.test(body)) out.push(x[1]); } return out; })();
// ---------- 1. window.attract ----------
{
  const page = await openPage();
  const r = await page.evaluate(() => ({ clips: window.attract.clips.slice(), frozen: Object.isFrozen(window.attract.clips), reg: Object.keys(window.__ed.REG.scene).filter(id => window.__ed.REG.scene[id].clip) }));
  check(/window\.attract\b/.test(html) && r.clips.join() === r.reg.join() && r.clips.join() === CLIPS.join() && r.frozen && r.clips.length >= 12, 'the page names window.attract; its ' + r.clips.length + ' clips are the registry\'s, in order: ' + r.clips.join(', '));
  // ---------- 3. an unknown name; a play() before the first frame ----------
  await play(page, 'nowhere'); await tick(page, .1);
  const rj = await page.evaluate(() => window.__res);
  check(rj && /no clip "nowhere"/.test(rj.thrown || ''), 'play() of a name that is no clip rejects', JSON.stringify(rj));
  await close(page);
  const p2 = await openPage({ noboot: true });
  const first = await p2.evaluate(() => window.__ed.game.time === 0);
  await play(p2, CLIPS[2]);
  await boot(p2); await tick(p2, .2);
  const s2 = await state(p2);
  check(first && s2.staged === CLIPS[2], 'a play() asked for before the first frame starts its clip', JSON.stringify({ first, s2 }));
  check(!p2.errors.length, 'no errors so far', p2.errors.slice(0, 3).join(' | '));
  await close(p2);
}
// ---------- 2. each clip from the title, from a depth, from the town, from inside another clip ----------
const REF = {};
if (!SKIP.has('2')) {
  const list = ONLY ? ONLY.split(',') : CLIPS;
  const page = await openPage({ seed: 2 });
  for (const id of list) {
    await play(page, id); await tick(page, .1);
    const s = await state(page); REF[id] = s.fp;
    // (the light of its first frames against the median of five frames from 3 to 5 s: a flash in one frame doesn't count)
    const lum0 = await luma(page), later = []; await tick(page, 2.9); for (let k = 0; k < 5; k++) { later.push(await luma(page)); await tick(page, .5); }
    const lumN = later.sort((a, b) => a - b)[2];
    const [r, secs0] = await until(page, 36), secs = secs0 + 5.5;
    check(s.staged === id && r && ['time', 'stairs', 'boss'].includes(r.how) && secs >= 15 && secs <= 36, `${id} from the title: ${r && r.how} in ${secs.toFixed(1)} s (${r && r.secs} on its wall clock)`, JSON.stringify({ s, r }));
    check(lum0 >= lumN * .7, `${id}: its first frames lit as its third to fifth seconds (mean light ${lum0.toFixed(3)}, and ${lumN.toFixed(3)} the median then)`);
    await page.keyboard.press('KeyX'); await tick(page, .6);   // (back to the title: the next clip from there)
    const back = await state(page);
    if (back.mode !== 'title') check(false, id + ': a key brings the title back', JSON.stringify(back));
  }
  check(!page.errors.length, 'no errors in the clips from the title', page.errors.slice(0, 3).join(' | '));
  await close(page);
  for (const [hash, two] of [['#depth-2', [CLIPS[0], CLIPS[3]]], ['#town', [CLIPS[1], CLIPS[4]]]]) {
    for (const id of two) {
      if (ONLY && !ONLY.split(',').includes(id)) continue;
      const p = await openPage({ hash, seed: 3 }); await tick(p, 3);
      const m0 = (await state(p)).mode;
      await play(p, id); await tick(p, .1);
      const s = await state(p); const [r, secs] = await until(p, 40);
      check(s.staged === id && (!REF[id] || s.fp === REF[id]) && r && ['time', 'stairs', 'boss'].includes(r.how) && secs <= 36, `${id} from ${hash} (${m0}): ${r && r.how} in ${secs.toFixed(1)} s, the same start as from the title`, JSON.stringify({ s, ref: REF[id], r }));
      check(!p.errors.length, `no errors (${id} from ${hash})`, p.errors.slice(0, 3).join(' | '));
      await close(p);
    }
  }
  const p = await openPage({ seed: 4 }); let ok = true; const notes = [];
  await play(p, list[0]); await tick(p, .1);
  for (let i = 0; i + 1 < list.length; i++) {
    await tick(p, 5);
    await play(p, list[i + 1]); await tick(p, 2 / 60);
    const s = await state(p), old = await p.evaluate(id => window.__resBy[id], list[i]);
    if (!(old && old.how === 'replaced' && s.staged === list[i + 1] && (!REF[list[i + 1]] || s.fp === REF[list[i + 1]]))) { ok = false; notes.push(list[i] + ' then ' + list[i + 1] + ': ' + JSON.stringify({ old, s, ref: REF[list[i + 1]] })); }
  }
  check(ok, 'from inside another clip (5 s in, play the next): it ends replaced at once, the next starts as from the title', notes.join('; '));
  check(!p.errors.length, 'no errors from clip to clip', p.errors.slice(0, 3).join(' | '));
  await close(p);
}
// ---------- 4. idle ----------
if (!SKIP.has('4')) {
  const page = await openPage({ seed: 5 });
  await tick(page, 9.5); const a = await state(page);
  await tick(page, 1); const b = await state(page);
  const firstLen = await page.evaluate(id => window.__ed.REG.scene[id].clip.secs, CLIPS[0]);
  await tick(page, firstLen + 1.5); const c = await state(page);
  check(a.mode === 'title' && !a.staged && b.staged === CLIPS[0] && c.staged === CLIPS[1], '9.5 s idle on the title starts nothing, 10.5 s the first clip, and the next follows it', JSON.stringify({ a, b, c }));
  await page.keyboard.press('KeyX'); await tick(page, .6);
  await page.evaluate(() => window.__ed.UI.open('characters')); await tick(page, 15);
  const d = await state(page);
  check(d.mode === 'title' && !d.staged, 'with the character select open nothing starts after 15 s', JSON.stringify(d));
  check(!page.errors.length, 'no errors idling', page.errors.slice(0, 3).join(' | '));
  await close(page);
}
// ---------- 5. input ends it ----------
const INPUTS = [
  ['an unbound key (KeyX)', async p => p.keyboard.press('KeyX')],
  ['a bound key (KeyW)', async p => p.keyboard.press('KeyW')],
  ['the mouse moved 10 px (2 px does not end it)', async p => { await p.mouse.move(642, 400); await tick(p, .2); const s = await state(p); if (!s.staged) return 'ended by 2 px'; await p.mouse.move(650, 400); }],
  ['a click (held through the fade, let go over CONTINUE)', async p => { await p.mouse.down(); await tick(p, .6); await p.mouse.up(); await tick(p, 1); }],
  ['the wheel', async p => p.mouse.wheel(0, 120)],
  ['a pad\'s button 0', async p => p.evaluate(() => { const b = Array.from({ length: 17 }, (_, i) => ({ pressed: i === 0, value: i === 0 ? 1 : 0, touched: i === 0 })); window.__pads = [{ index: 0, id: 'test pad', connected: true, mapping: 'standard', axes: [0, 0, 0, 0], buttons: b, timestamp: 1 }]; })],
  ['a pad\'s left stick', async p => p.evaluate(() => { const b = Array.from({ length: 17 }, () => ({ pressed: false, value: 0, touched: false })); window.__pads = [{ index: 0, id: 'test pad', connected: true, mapping: 'standard', axes: [.8, 0, 0, 0], buttons: b, timestamp: 1 }]; })],
  ['a tap', async p => p.touchscreen.tap(640, 360), true]
];
if (!SKIP.has('5')) for (const [what, act, touch] of INPUTS) {
  const page = await openPage({ seed: 6, touch: !!touch });
  // the player's own state on the title: a save (so CONTINUE shows), a knob, an override, a difficulty, a scar, an option
  await page.evaluate(() => { const X = window.__ed; X.ED.hero = X.newHero(); X.saveGame(); window.__hero0 = X.ED.hero; X.tuneSet('baseLife', 120); X.ovrSet('archetypes.husk.hp', 40); X.DIFF.foeHp = 2; X.BOSS_SCARS[5] = 1; X.OPT.numbers = false; });
  const cont = await page.evaluate(() => { const X = window.__ed, s = X.game.screen, r = X.UI.hot[0]; if (!r) return null; const a = s.clientToScreen(0, 0), b = s.clientToScreen(100, 100), kx = (b[0] - a[0]) / 100, ky = (b[1] - a[1]) / 100; return [(r.x + r.w / 2 + s.ix - a[0]) / kx, (r.y + r.h / 2 + s.iy - a[1]) / ky]; });
  await tick(page, .3);
  if (!touch) await page.mouse.move(cont ? cont[0] : 640, cont ? cont[1] : 400);
  await tick(page, .2);
  if (!touch && what.startsWith('the mouse')) { await page.mouse.move(640, 400); await tick(page, .1); }
  const d0 = await digest(page);
  await tick(page, 10.6); await play(page, CLIPS[1]); await tick(page, 2);
  const s0 = await state(page);
  const note = await act(page); await tick(page, .7);
  const r = await page.evaluate(() => window.__res), s = await state(page), d1 = await digest(page);
  if (what.startsWith('a click')) { await tick(page, 1); }
  const s2 = await state(page);
  check(!note && s0.staged === CLIPS[1] && r && r.how === 'input' && s.mode === 'title' && !s.staged && s2.mode === 'title' && d1 === d0 && JSON.parse(d1).hero,
    `${what} ends it: the title, play() resolved 'input', the hero, switches, difficulty, tuning, options, scars and storage as they were${what.startsWith('a click') ? ', and the click let go over CONTINUE does nothing' : ''}`,
    note || JSON.stringify({ s0, r, s, s2, same: d1 === d0, diff: d1 === d0 ? null : Object.keys(JSON.parse(d0)).filter(k => JSON.stringify(JSON.parse(d0)[k]) !== JSON.stringify(JSON.parse(d1)[k])) }));
  check(!page.errors.length, 'no errors (' + what + ')', page.errors.slice(0, 3).join(' | '));
  await close(page);
}
// ---------- 6. real time, the processor slowed 4 times ----------
if (!SKIP.has('6')) for (const id of ['molten-throne', 'shuddering-descent']) {
  const page = await openPage({ real: true });
  const cdp = await page.ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  const t0 = Date.now(); await play(page, id);
  let r = null; while (!r && Date.now() - t0 < 45000) { await page.waitForTimeout(250); r = await page.evaluate(() => window.__res); }
  const wall = (Date.now() - t0) / 1000, fps = await page.evaluate(() => window.__ed.game.fps);
  check(r && wall <= 38, `${id} in real time, the processor slowed 4 times: ${r && r.how} in ${wall.toFixed(1)} wall s (${fps} fps)`, JSON.stringify(r));
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
  await close(page);
}
// ---------- 7. ?noui ----------
const COUNT = () => { const X = window.__ed, r = X.game.r, E = window.My3D2dge, C = window.__count = { on: 0, n: 0 };
  const ov = r.overlay.bind(r); r.overlay = fn => ov((...a) => { C.on++; try { return fn(...a); } finally { C.on--; } });
  const t0 = E.font.text, t1 = E.font.title; E.font.text = (...a) => { if (C.on) C.n++; return t0.apply(E.font, a); }; E.font.title = (...a) => { if (C.on) C.n++; return t1.apply(E.font, a); }; };
/** the screen's buffer (game pixels) as RGBA, its size, and where the minimap is in it */
const buffer = page => page.evaluate(() => { const g = window.__ed.game, b = g.screen.buf, c = b.getContext('2d'); return { w: b.width, h: b.height, map: window.__ed.hub.map(), d: Array.from(c.getImageData(0, 0, b.width, b.height).data) }; });
if (!SKIP.has('7')) for (const id of ['molten-throne', 'proving-grounds', 'lantern-quarter']) {
  if (ONLY && !ONLY.split(',').includes(id)) continue;
  const runs = {};
  for (const noui of [true, false]) {
    const page = await openPage({ seed: 9, touch: true, search: noui ? '?noui=1' : '' });
    await page.evaluate(COUNT);
    await tick(page, 1);
    const title = await page.evaluate(() => window.__count.n);
    await play(page, id); await tick(page, 1); await page.evaluate(() => { window.__count.n = 0; }); await tick(page, 3);
    // (the boot screen is put away on the browser's own clock, .4 s after play has begun. The game's five seconds here are over in one of its, stepped in one go: without this the look came before that timer had its turn)
    await page.waitForFunction(() => { const b = document.getElementById('e3-boot'); return !b || b.hidden; }, null, { timeout: 15000, polling: 50 });
    const vis = await page.evaluate(() => { const cv = document.getElementById('screen'), up = new Set(); for (let e = cv; e; e = e.parentElement) up.add(e); const out = [];
      for (const e of document.body.querySelectorAll('*')) { if (up.has(e) || ['SCRIPT', 'STYLE', 'TEMPLATE'].includes(e.tagName)) continue; const r = e.getBoundingClientRect(), cs = getComputedStyle(e); if (r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && +cs.opacity > 0) out.push(e.tagName + (e.id ? '#' + e.id : '') + (e.className && typeof e.className === 'string' ? '.' + e.className.split(' ')[0] : '')); }
      return { out: out.slice(0, 6), n: out.length, cursor: getComputedStyle(cv).cursor }; });
    if (SHOTS) await page.screenshot({ path: join(SHOTS, `${id}${noui ? '-noui' : ''}.png`) });
    await tick(page, 3);
    const n = await page.evaluate(() => window.__count.n);
    runs[noui] = { title, n, vis };
    check(!page.errors.length, `no errors (${id}${noui ? ', ?noui' : ''})`, page.errors.slice(0, 3).join(' | '));
    await close(page);
  }
  const N = runs[true], Y = runs[false];
  check(N.vis.n === 0 && N.vis.cursor === 'none', `${id} with ?noui: no element visible but the canvas (the touch buttons hidden), the cursor none`, JSON.stringify(N.vis));
  check(Y.vis.n > 0, `${id} without ?noui: the touch buttons show`, JSON.stringify(Y.vis));
  check(N.n === 0 && Y.n > 0 && N.title > 0, `${id}: no text in an overlay from second 1 to 7 with ?noui (${Y.n} without it; the title with it: ${N.title})`, JSON.stringify({ noui: N.n, ui: Y.n, title: N.title }));
  if (id === 'molten-throne') {   // (the HUD where it stands with no touch buttons: two more runs, the same seed and clock, 7 s in)
    for (const noui of [true, false]) { const page = await openPage({ seed: 9, search: noui ? '?noui=1' : '' }); await tick(page, 1); await play(page, id); await tick(page, 7); runs[noui].buf = await buffer(page); if (SHOTS) await page.screenshot({ path: join(SHOTS, `${id}-7s${noui ? '-noui' : ''}.png`) }); await close(page); }
    const W = N.buf.w, H = N.buf.h, cx = Math.round(W / 2), rects = { orb: [12, H - 32, 20, 20], bar: [cx - 58, H - 22, 116, 14] }, out = {};
    for (const [k, [x0, y0, w, h]] of Object.entries(rects)) { let d = 0; for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) { const i = (y * W + x) * 4; if (Math.abs(N.buf.d[i] - Y.buf.d[i]) + Math.abs(N.buf.d[i + 1] - Y.buf.d[i + 1]) + Math.abs(N.buf.d[i + 2] - Y.buf.d[i + 2]) > 24) d++; } out[k] = +(d / (w * h)).toFixed(2); }
    // (the two runs part ways once the words go, ?noui drawing no floating word: the world under the HUD is not the same
    // picture. The minimap by its frame, of one colour all round: its panel is as dark as the walls behind it may be)
    const at = (B, x, y) => { const i = (y * W + x) * 4; return B.d[i] + ',' + B.d[i + 1] + ',' + B.d[i + 2]; }, [mx, my, mw, mh] = Y.buf.map, edge = []; for (let x = mx; x < mx + mw; x++) edge.push([x, my], [x, my + mh - 1]); for (let y = my + 1; y < my + mh - 1; y++) edge.push([mx, y], [mx + mw - 1, y]);
    const off = [0, 1, 2], ring = (B, c) => Math.max(...off.flatMap(dx => off.map(dy => edge.filter(([x, y]) => at(B, x + dx, y + dy) === c).length / edge.length)));   // (the picture is two pixels wider and taller than the screen, and stands in it by the camera's fraction)
    const [has, c0] = off.map(dy => at(Y.buf, mx + 20, my + dy)).map(c => [ring(Y.buf, c), c]).sort((a, b) => b[0] - a[0])[0]; out.map = +(has - ring(N.buf, c0)).toFixed(2);
    check(N.buf.w === Y.buf.w && out.orb >= .9 && out.bar >= .9 && out.map >= .9, 'molten-throne at 7 s with and without ?noui: the life orb and the skill bar differ (share of pixels), and the minimap\'s frame goes (share of it)', JSON.stringify(out));
    console.log('     (shares: ' + JSON.stringify(out) + ')');
  }
}
// ---------- 8. a local 52in1 round ----------
if (!SKIP.has('8')) {
  const page = await openPage({ seed: 1, search: '?hubtest=round&seed=1' });
  const inHub = await page.evaluate(() => !!(window.My3D2dge.Hub && window.My3D2dge.Hub.session && window.My3D2dge.Hub.session.active));
  if (!inHub) console.log('skip 8: Emberdeep plays no 52in1 round on this build (98-hub.js, Part C-2)');
  else { await play(page, CLIPS[0]); await tick(page, .2); const r = await page.evaluate(() => window.__res); check(r && r.thrown, 'in a local 52in1 round play() rejects', JSON.stringify(r)); }
  await close(page);
}
await browser.close();
console.log(`${fails.length ? 'FAILED: ' + fails.length : 'all passed'} in ${Math.round((Date.now() - t00) / 1000)} s`);
process.exit(fails.length ? 1 : 0);
