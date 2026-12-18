// The phone test: the starter kits played on an emulated phone (touch, 390 x 844 CSS pixels at 3x, held upright and on its
// side), fast (about a minute), for what a player finds in ten minutes with a real one:
//   1. every kit: a tap on its title entry starts it (the first tap, the one that goes full screen), with no page errors
//   2. shooter: one continuous thumb drag, started anywhere (the right half too), flies the ship from one side of the
//      playfield to the other and back (no lifting the thumb to go on), the page going full screen under the second
//   4. pacing (on the shooter's page): on a 120 Hz screen a frame that won't fit is drawn every other refresh, evenly
//      (game.drawEvery), and a GPU behind (refreshes missed) the same, then each refresh again after a hold; on a virtual
//      clock (deterministic, a minute of play in seconds): the hold's backoff, a display changing its refresh rate while
//      paced, the player's Frame rate (Auto, 60, Full)
//      session: a recorded page (?record=1, the shooter's) saves its session from the pause menu (its frame times: the
//      device's refreshes), and the session replays exactly; replay --pacing reads a session's refreshes
//   6. zoom: none where a slice has it off (the shooter's playfield is the whole screen): a pinch leaves it as it is
//  10. shooter's arcade frame: the vertical stage's last ship lost brings a continue a tap takes; the horizontal stage
//      (#shooter/horizontal) plays; its end brings initials by taps, the table, and a tap goes to the title
//  17. army (tools/fixtures/army.html, the strategy module): 200 units under orders update and draw within the budget
//      (30 ms, the median); r.pick gives what was drawn under a point, front to back; a tap on a unit selects it, a tap
//      on open ground orders it there, a drag pans the camera, a long press and a drag draws a box that selects
//  24. touchless (tools/fixtures/touchless.html: touch: 'never'): no touch buttons, a notice that a controller or a
//      keyboard is needed with Settings (a tap opens them), gone at a key
//  25. menus: the engine's own under a thumb, at least 44 CSS px held either way: E.Menu's rows (the shared GAME OVER, the
//      reference edition's title: its slices are of one family), the Shell's Settings and Controls tabs and sliders.
//      After the keys (a touch laptop, a phone after a keyboard or a pad) the rows are drawn small, and a finger's tap
//      held a moment picks what it pressed on, the rows unchanged under it and a thumb's after it: the reference
//      edition's SHOOTER; a touch laptop's first touch on a bottom dialog's choice answers it, the touch buttons it brings
//      moving nothing from under it. A thumb resting on the stick (the shooter's: a drag from anywhere) holds no new
//      screen: after the keys, at rest on it in play (its press held), GAME OVER comes up a thumb's size, and so do the
//      Shell's Settings in a page of their own; on GAME OVER one that lands on the stick's half and moves past a tap's
//      reach lets the rows grow while it rests, and a slow tap there (held past a long press) still picks the row it
//      pressed on
//  26. the end menu's flicks (stick): GAME OVER (upright and on its side) goes to the title on a sideways flick, not one in
//      its first moment (a dodge mashed as the run ends); a real finger's flick that begins on the stick's half (on
//      RETRY's row there too) backs out of GAME OVER held either way
//  27. the Shell's bands (bands): in every kit with touch buttons, on four phones (320 to 430 wide) held upright and on
//      their side, every touch button shown (those that come and go too), its toast (a title and a line), prompt, tip and
//      tutorial card lie over none of them, nor the corner's, nor one another, on the screen (the tip aside on a phone 320
//      high on its side); under an objective and a status column the toast and the prompt clear them too (but 320 high)
// The cases that stood on the kits D274 took went with them: the brawler's street and its tall zoom, the adventure's
// lighting and the player's zoom there (pinched, kept, from Settings, by the wheel), the RPG's battle and journey, the
// roguelike's walk, the fighter's motions, the sky's buttons and its long menu, the tactics', RTS's, sim's, pinball's and
// artillery's taps, the fighter's mode menu, the stick's half's two columns and its steering in play, the RTS's end menu,
// the platformer's toast over its card and its two thumbs (input.clicked()). The 3D kits hold the columns, GAME OVER's
// flick and the toast over a card (tools/kit3d-test.mjs, 4).
// Usage: node tools/phone-test.mjs [kit ...]   (run node tools/build.mjs first; CHROMIUM_PATH picks a browser). Exit code 1
// on failure. Each check prints what it measured, so a failure says what a player would have seen.
import { chromium } from './browser.mjs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { mkdirSync, readdirSync, writeFileSync } from 'node:fs';

const only = process.argv.slice(2).filter(a => !a.startsWith('--'));
const want = k => !only.length || only.includes(k);
const UP = { width: 390, height: 844 }, SIDE = { width: 844, height: 390 };
// the 2D kits, as the build writes them (dist/kits/my-3d2dge-<id>.html; the 3D ones are tools/kit3d-test.mjs's)
const KITS = readdirSync(resolve('dist/kits')).filter(f => /^my-3d2dge-.+\.html$/.test(f) && !f.startsWith('my-3d2dge-3d-')).map(f => f.slice(10, -5)).sort();
const problems = [], t0 = Date.now();
const check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
/** a kit on a phone: its page, a CDP session (raw touches) and the page's errors */
async function open(kit, vp, hash = kit, init) {
  const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
  if (init) await ctx.addInitScript(init);
  const page = await ctx.newPage(), errors = [];
  page.on('console', m => { if (/DEBUG/.test(m.text())) console.log(m.text()); });
  page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(pathToFileURL(resolve(`dist/kits/my-3d2dge-${kit}.html`)).href + (hash ? '#' + hash : ''));
  await page.waitForFunction(() => window.__game && window.__game.game && window.__game.game.sceneName);
  return { page, ctx, errors, cdp: await ctx.newCDPSession(page) };
}
const ev = (p, fn, arg) => p.evaluate(fn, arg);
const wait = ms => new Promise(r => setTimeout(r, ms));
// a phone turned to another size: the page leaves full screen first, as a player can (the game remembers it left), since
// a window in full screen can't be resized (Chromium 153: "restore it to normal state first"). A kit goes full screen by
// itself when its game starts after a tap (_autoFull), and every page.evaluate Playwright makes counts as one
// (navigator.userActivation), so whether it is when a check turns it depends on the timing
async function turnTo(page, size) {
  await page.evaluate(() => document.fullscreenElement && document.exitFullscreen()).catch(() => {});
  await page.waitForFunction(() => !document.fullscreenElement, null, { timeout: 5000 }).catch(() => {});
  for (let i = 0; ; i++) {   // (the window can stay in full screen a moment after the page left it: set it back to normal)
    try { await page.setViewportSize(size); return; } catch (e) {
      if (i >= 4 || !/normal state/.test(e.message)) throw e;
      const cdp = await page.context().newCDPSession(page), { windowId } = await cdp.send('Browser.getWindowForTarget');
      await cdp.send('Browser.setWindowBounds', { windowId, bounds: { windowState: 'normal' } }).catch(() => {}); await cdp.detach().catch(() => {});
      await new Promise(r => setTimeout(r, 250));
    }
  }
}
/** game (screen) pixels -> CSS pixels on the page */
const toCss = (p, x, y) => ev(p, ([x, y]) => { const S = window.__game.game.screen, rc = S.canvas.getBoundingClientRect(); return [rc.left + (x * S.S + S.OX) / S.dpr, rc.top + (y * S.S + S.OY) / S.dpr]; }, [x, y]);
/** one finger, pressed at the first point, moved through the rest (ms per step), lifted; mid(i) after each move */
async function drag(cdp, pts, ms = 25, mid) {
  const at = (type, q) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: q ? [{ x: q[0], y: q[1], id: 1 }] : [] });
  await at('touchStart', pts[0]); for (const [i, q] of pts.slice(1).entries()) { await at('touchMove', q); await wait(ms); if (mid) await mid(i); } await at('touchEnd');
}
// the page going full screen (or back) under a finger: a phone's first tap asks for it, and the change lands a moment
// later, often in the next drag (HANDOFF-MATRIX 9.2: it ended that drag 3 runs in 4); dispatched at once, every time
const fullscreenChange = p => ev(p, () => document.dispatchEvent(new Event('fullscreenchange')));
/** fingers (one [x, y] each, ids 1, 2, ...) pressed at their first points, moved together through n steps to their last */
async function fingers(cdp, from, to, n = 12, ms = 20) {
  const at = k => from.map((p, i) => ({ x: p[0] + (to[i][0] - p[0]) * k, y: p[1] + (to[i][1] - p[1]) * k, id: i + 1 }));
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: at(0) });
  for (let i = 1; i <= n; i++) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: at(i / n) }); await wait(ms); }
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
}
const line = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]);
/** one finger held still at q (CSS px) for ms, then lifted: a real tap's moment; mid() measured while it is down */
async function hold(cdp, q, ms = 120, mid) {
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: q[0], y: q[1], id: 1 }] }); await wait(ms);
  const m = mid ? await mid() : null; await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); return m;
}
const useKeys = async p => { await p.keyboard.press('ArrowDown'); await wait(100); await p.keyboard.press('ArrowUp'); await wait(400); };   // (the keys: lastDevice keyboard)
/** the E.Menu drawn last on the page, from now on: window.__menu */
const lastMenu = p => ev(p, () => { const M = My3D2dge.Menu.prototype, d0 = M.draw; M.draw = function (r) { window.__menu = this; return d0.call(this, r); }; });

/* 1. a tap on the title's entry starts the kit */
console.log('title: the first tap starts the game');
for (const kit of KITS) {
  if (!want(kit)) continue;
  const { page, ctx, errors } = await open(kit, UP, '');
  await wait(400);
  const b = await ev(page, () => { const m = window.__game.titleMenu._box; return m && [m.x + m.w / 2, m.y + m.rowH / 2]; });
  if (!b) { check(`${kit}: the title menu is drawn`, false, 'no menu box'); await ctx.close(); continue; }
  const [x, y] = await toCss(page, b[0], b[1]); await page.touchscreen.tap(x, y); await wait(700);
  const scene = await ev(page, () => window.__game.game.sceneName);
  check(`${kit}: one tap on its title entry starts it`, scene === kit && !errors.length, `scene ${scene}${errors.length ? ', errors: ' + errors.join(' | ') : ''}`);
  await ctx.close();
}

/* 2. shooter: one drag crosses the playfield, from anywhere */
if (want('shooter')) {
  console.log('shooter: a thumb drag crosses the screen');
  for (const [label, vp] of [['upright', UP], ['on its side', SIDE]]) {
    const { page, ctx, cdp, errors } = await open('shooter', vp);
    await wait(3600);   // past the stage card
    const st = () => ev(page, () => { const s = window.__game.game.scene.state(); return { x: s.ship.x, span: s.span }; });
    // the ship can't be shot down mid-swipe (a respawning ship doesn't steer: that would test the waves, not the thumb)
    const calm = async () => { await page.waitForFunction(() => !(window.__game.game.scene.state().ship.respawn > 0), null, { timeout: 8000 }); await ev(page, () => { window.__game.game.scene.state().ship.inv = 60; }); };
    await calm(); const s0 = await st(), w = vp.width, h = vp.height;
    // started on the right half (the stick's old dead zone), swiped over 72% of the screen to the left without lifting
    await drag(cdp, line([w * .8, h * .55], [w * .08, h * .55], 24)); const s1 = await st();
    await calm(); await drag(cdp, line([w * .25, h * .5], [w * .95, h * .5], 24), 25, i => i === 2 && fullscreenChange(page)); const s2 = await st();   // (a swipe over 70% of the screen, the page going full screen under it)
    const [fa, fb] = s0.span, left = s1.x - (fa + 10), right = (fb - 10) - s2.x;
    check(`shooter ${label}: one drag from the right half flies the ship to the left edge`, left < 4, `ship at ${s1.x.toFixed(0)}, the edge at ${(fa + 10).toFixed(0)}`);
    check(`shooter ${label}: one drag flies it back to the right edge, the page going full screen under the finger`, right < 4 && !errors.length, `ship at ${s2.x.toFixed(0)}, the edge at ${(fb - 10).toFixed(0)}${errors.length ? ', errors: ' + errors.join(' | ') : ''}`);
    await ctx.close();
  }
}

/* 4b. a 120 Hz phone (frames on an 8.33 ms grid, real timers; a late frame waits for the next): a frame that won't fit is
   drawn every other refresh, evenly, instead of at random. (A light frame drawn every refresh is checked on 4c's virtual
   clock: here a busy machine's late timers miss refreshes, which the engine is right to pace) */
if (want('pacing')) {
  console.log('pacing: a 120 Hz screen');
  const ctx = await browser.newContext({ viewport: UP, deviceScaleFactor: 3, isMobile: true, hasTouch: true }), page = await ctx.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.addInitScript(() => {
    const P = 1000 / 120, t0 = performance.now(), q = new Map(); let id = 0;
    const at = () => t0 + Math.ceil((performance.now() - t0 + .01) / P) * P;
    const pump = () => { const v = at() - P, run = [...q.values()]; q.clear(); for (const f of run) f(v); setTimeout(pump, Math.max(0, at() - performance.now())); };
    window.requestAnimationFrame = f => { q.set(++id, f); return id; }; window.cancelAnimationFrame = i => q.delete(i); setTimeout(pump, P);
  });
  await page.goto(pathToFileURL(resolve('dist/kits/my-3d2dge-shooter.html')).href + '#shooter');
  await page.waitForFunction(() => window.__game && window.__game.game && window.__game.game.sceneName === 'shooter');
  // the scene's frame made to cost ms (busy, or nothing: light), then measured over 2 s: the refresh read, every how many
  // refreshes, the gaps. Light first, as a phone's title would be: the engine reads the refresh from frames that fit one, and
  // the scene's own may not on a slow machine (8 to 16 ms on a 4-core cloud box), where busy frames from the start read
  // 60 Hz but for timers that happen to fire early (a 10 ms frame from the first refresh is checked on 4c's virtual clock)
  const run = (ms, pace) => ev(page, ([ms, pace]) => new Promise(res => {
    const g = window.__game.game, d0 = g.__d0 || (g.__d0 = g.scene.draw); g.o.pace = pace;
    g.scene.draw = ms ? r => { const t = performance.now() + ms; while (performance.now() < t); } : () => {};
    const f0 = g.__f0 || (g.__f0 = g._frame.bind(g)), gaps = []; let last = 0;
    g._frame = () => { const now = performance.now(); if (last) gaps.push(now - last); last = now; f0(); };
    setTimeout(() => { const s = gaps.slice(gaps.length >> 1), even = s.filter(x => x > 12 && x < 21).length / s.length; res({ hz: g.hz, every: g.drawEvery, even: Math.round(even * 100) }); }, 2000);
  }), [ms, pace]);
  // (light then heavy, and once more if either reading misses: on a busy machine a window of either can fall to 60 Hz
  // in the browser itself, so the refresh reads 60 or the pacer hasn't chosen yet; one that never reads it fails both)
  let heavy; for (let k = 0; k < 2; k++) { await run(0, undefined); heavy = await run(10, undefined); if (heavy.hz >= 110 && heavy.hz <= 130 && heavy.every === 2 && heavy.even >= 80) break; }
  const off = await run(10, false);
  check('pacing: the screen reads 120 Hz', heavy.hz >= 110 && heavy.hz <= 130, `${heavy.hz} Hz`);
  check('pacing: a 10 ms frame is drawn every other refresh, evenly (16.7 ms apart)', heavy.every === 2 && heavy.even >= 80, `every ${heavy.every}, ${heavy.even}% of gaps 16.7 ms`);
  check('pacing: pace: false draws every refresh', off.every === 1 && !errors.length, `every ${off.every}${errors.length ? ', errors: ' + errors.join(' | ') : ''}`);
  await ctx.close();
}

/* 4c. pacing on a virtual clock (a fresh page: no history from 4b): the test owns performance.now and the display's
   refreshes (__vt.run(ms, hz)), a frame drawn costs vt.cost ms and then its GPU vt.gpu ms (gpu - 3 and gpu + 3 by turns:
   some frames fit a refresh, some don't), a refresh comes when both are free. Deterministic, and faster than real time
   (the scene's drawing stubbed after the first check): a GPU that falls behind (no clock in the page sees it: the refreshes missed are the sign), the hold
   before each refresh is tried again and its backoff, and a display that changes its refresh rate while paced */
if (want('pacing')) {
  console.log('pacing: a virtual clock');
  const ctx = await browser.newContext({ viewport: UP, deviceScaleFactor: 3, isMobile: true, hasTouch: true }), page = await ctx.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.addInitScript(() => {
    let T = 0, V = -10 / 3, busy = 0, id = 0, k = 0; const q = new Map();   // (the first refresh 5 ms after start(): no refresh's gap)
    performance.now = () => T;
    window.requestAnimationFrame = f => { q.set(++id, f); return id; }; window.cancelAnimationFrame = i => q.delete(i);
    const vt = window.__vt = { cost: 1, gpu: 0, draws: [],
      hook(g) { const f0 = g._frame.bind(g); g._frame = () => { vt.draws.push(T); f0(); T += vt.cost; if (vt.gpu) busy = T + vt.gpu + (k++ % 2 ? 3 : -3); }; },
      // ms of refreshes at hz (the refresh grid carries on from the last one); a refresh while the frame before it is
      // still running, or its GPU still drawing, is skipped
      run(ms, hz) { const P = 1000 / hz, end = V + ms; while (V + P <= end + 1e-6) { V += P; if (T > V || V < busy) continue; T = V; const fs = [...q.values()]; q.clear(); for (const f of fs) f(V); } },
      // the same in steps of 50 ms: [ms from now, drawEvery, hz] after each
      watch(ms, hz) { const g = window.__game.game, out = []; for (let t = 50; t <= ms; t += 50) { vt.run(50, hz); out.push([t, g.drawEvery, g.hz]); } return out; },
      // the gaps between frames drawn in the last ms
      gaps(ms) { const d = vt.draws, t0 = d[d.length - 1] - ms, out = []; for (let i = 1; i < d.length; i++) if (d[i - 1] >= t0) out.push(+(d[i] - d[i - 1]).toFixed(2)); return out; } };
  });
  await page.goto(pathToFileURL(resolve('dist/kits/my-3d2dge-shooter.html')).href + '#shooter');
  await page.waitForFunction(() => window.__vt && window.__game && window.__game.game, null, { polling: 50 });
  const vt = (fn, arg) => ev(page, fn, arg);
  // when drawEvery turned 2 in a watch's timeline (ms from its start, to 50 ms; null: never)
  const on = tl => (tl.find(e => e[1] === 2) || [null])[0];
  const even = gs => Math.round(gs.filter(x => Math.abs(x - 16.67) < .1).length / Math.max(1, gs.length) * 100);
  const state = () => vt(() => { const g = window.__game.game; return { scene: g.sceneName, every: g.drawEvery, hz: g.hz, gaps: __vt.gaps(300) }; });
  // a 10 ms frame from the first refresh (which came 5 ms after start(): read as one, 200 Hz until 90 more were)
  await vt(() => { __vt.hook(window.__game.game); __vt.cost = 10; __vt.run(1000, 120); });
  const first = await state();
  check('virtual: a 10 ms frame from the first refresh: every other refresh, the screen read 120 Hz', first.scene === 'shooter' && first.every === 2 && first.hz === 120 && even(first.gaps) === 100, `${first.scene}, every ${first.every}, ${first.hz} Hz, ${even(first.gaps)}% of gaps 16.7 ms`);
  // light frames from then on: every refresh again once the 3 s hold the first frames' missed refreshes started is over
  // (14 s: the hold back to 3 s for the next, below)
  await vt(() => { window.__game.game.scene.draw = () => {}; __vt.cost = 1; __vt.run(14000, 120); });   // (the scene's own drawing off: its cost is vt.cost)
  const start = await state();
  check('virtual: a light frame, its GPU keeping up: every refresh', start.every === 1 && start.hz === 120, `every ${start.every}, ${start.hz} Hz`);
  // a GPU behind: paced within a quarter second, frames evenly 16.7 ms apart, the refresh still read 120 Hz
  const behind = await vt(() => { __vt.gpu = 8; return { tl: __vt.watch(1000, 120), gaps: __vt.gaps(500) }; });
  const b = behind.tl[behind.tl.length - 1];
  check('virtual: a GPU behind is drawn every other refresh within 0.25 s, evenly', on(behind.tl) <= 250 && b[1] === 2 && even(behind.gaps) === 100 && b[2] === 120, `paced at ${on(behind.tl)} ms, every ${b[1]}, ${even(behind.gaps)}% of gaps 16.7 ms, ${b[2]} Hz`);
  // the GPU keeps up again: every refresh after the hold (3 s from pacing), not before
  const back1 = await vt(() => { __vt.gpu = 0; return __vt.watch(5000, 120); });
  const r1 = back1.find(e => e[1] === 1), at1 = r1 ? r1[0] + 1000 - on(behind.tl) : null;   // (the hold's first part spent in behind's watch)
  check('virtual: the GPU keeping up again, every refresh after a 3 s hold', at1 !== null && at1 >= 3000 && at1 <= 3300, `every refresh again ${at1} ms after pacing`);
  // behind again at once: the hold doubles (6 s)
  const twice = await vt(() => { __vt.gpu = 8; const a = __vt.watch(500, 120); __vt.gpu = 0; return { a, b: __vt.watch(8000, 120) }; });
  const r2 = twice.b.find(e => e[1] === 1), at2 = r2 ? r2[0] + 500 - on(twice.a) : null;
  check('virtual: behind again soon after, the hold doubles (6 s)', on(twice.a) !== null && at2 >= 6000 && at2 <= 6300, `paced at ${on(twice.a)} ms, every refresh again ${at2} ms after`);
  // 11 s drawn at each refresh, then behind: the hold is 3 s again
  const reset = await vt(() => { __vt.run(11000, 120); __vt.gpu = 8; const a = __vt.watch(500, 120); __vt.gpu = 0; return { a, b: __vt.watch(8000, 120) }; });
  const r3 = reset.b.find(e => e[1] === 1), at3 = r3 ? r3[0] + 500 - on(reset.a) : null;
  check('virtual: after 10 s at each refresh, the hold is 3 s again', on(reset.a) !== null && at3 >= 3000 && at3 <= 3300, `paced at ${on(reset.a)} ms, every refresh again ${at3} ms after`);
  // paced (a 6 s hold), the display drops to 90 Hz: its refresh is learnt again while paced
  const slower = await vt(() => { __vt.gpu = 8; __vt.watch(500, 120); __vt.gpu = 0; return __vt.watch(2000, 90); });
  const s = slower[slower.length - 1];
  check('virtual: paced, a display that drops to 90 Hz reads 90 Hz within 2 s', s[1] === 2 && s[2] === 90, `every ${s[1]}, ${s[2]} Hz`);
  // still paced, it rises to 144 Hz: read at once (a shorter gap than the refresh read), every other refresh 13.9 ms apart
  const faster = await vt(() => { const tl = __vt.watch(600, 144); return { tl, gaps: __vt.gaps(200) }; });
  const f = faster.tl[faster.tl.length - 1], f13 = faster.gaps.filter(x => Math.abs(x - 13.89) < .1).length / Math.max(1, faster.gaps.length);
  check('virtual: paced, a display that rises to 144 Hz is drawn every other refresh, 13.9 ms apart', f[1] === 2 && f[2] === 144 && f13 === 1, `every ${f[1]}, ${f[2]} Hz, gaps ${[...new Set(faster.gaps)].join(', ')} ms`);
  // the player's Frame rate (Settings, Display) on a 120 Hz screen, past any hold: 60 draws every other refresh with light
  // frames and its GPU keeping up, Full every refresh with its GPU behind, Auto back to the engine's call
  const fr = await vt(() => { const g = window.__game.game, out = {}; __vt.gpu = 0; __vt.run(5000, 120);   // (the 6 s hold from the 90 Hz check over)
    g.settings.set('frameRate', '60'); __vt.run(1000, 120); out.sixty = [g.drawEvery, __vt.gaps(300)];
    g.settings.set('frameRate', 'full'); __vt.gpu = 8; __vt.run(1000, 120); out.full = [g.drawEvery, __vt.gaps(300)];
    g.settings.set('frameRate', 'auto'); __vt.run(1000, 120); out.auto = g.drawEvery; __vt.gpu = 0; return out; });
  check('virtual: Frame rate 60 draws every other refresh of a 120 Hz screen, its frames light', fr.sixty[0] === 2 && even(fr.sixty[1]) === 100, `every ${fr.sixty[0]}, ${even(fr.sixty[1])}% of gaps 16.7 ms`);
  check('virtual: Frame rate Full draws every refresh, its GPU behind; Auto paces it again', fr.full[0] === 1 && fr.full[1].some(x => Math.abs(x - 8.33) < .1) && fr.auto === 2, `every ${fr.full[0]} (gaps ${[...new Set(fr.full[1])].join(', ')} ms), Auto: every ${fr.auto}`);
  // 60 on a screen of exactly 100 Hz: every other refresh; then, still 60, the display drops to 60 Hz: after 90 long gaps
  // in a row the refresh is read afresh (60 Hz, every refresh: not 120 HZ EVERY 2 for good)
  const drop = await vt(() => { const g = window.__game.game, out = {}; __vt.run(5000, 120); g.settings.set('frameRate', '60');
    __vt.run(2000, 100); out.hundred = [g.drawEvery, g.hz]; __vt.run(2000, 120); __vt.run(2500, 60); out.sixty = [g.drawEvery, g.hz, __vt.gaps(300)];
    g.settings.set('frameRate', 'auto'); __vt.run(2000, 120); return out; });
  check('virtual: Frame rate 60 halves a 100 Hz screen too', drop.hundred[0] === 2 && drop.hundred[1] === 100, `every ${drop.hundred[0]}, ${drop.hundred[1]} Hz`);
  check('virtual: at 60, a display that drops to 60 Hz is read afresh: every refresh, 60 Hz', drop.sixty[0] === 1 && drop.sixty[1] === 60 && drop.sixty[2].every(x => Math.abs(x - 16.67) < .1), `every ${drop.sixty[0]}, ${drop.sixty[1]} Hz, gaps ${[...new Set(drop.sixty[2])].join(', ')} ms`);
  // a game made with pace: false, its GPU behind (Auto would pace it): every refresh with Auto, every other one when the
  // player picks 60
  const nopace = await vt(() => { const g = window.__game.game, out = {}; g.o.pace = false; __vt.gpu = 8; __vt.run(1500, 120); out.auto = g.drawEvery;
    g.settings.set('frameRate', '60'); __vt.run(500, 120); out.sixty = g.drawEvery; g.settings.set('frameRate', 'auto'); g.o.pace = undefined; __vt.gpu = 0; return out; });
  check('virtual: pace: false draws every refresh, unless the player picks 60', nopace.auto === 1 && nopace.sixty === 2 && !errors.length, `Auto: every ${nopace.auto}, 60: every ${nopace.sixty}${errors.length ? ', errors: ' + errors.join(' | ') : ''}`);
  await ctx.close();
}

/* 4d. a recorded page (?record=1) saves its session from the pause menu (a phone has no console): its frame times, the
   device's own refreshes, are what a report of choppy play needs */
if (want('session')) {
  console.log('session: saved from the menu');
  const ctx = await browser.newContext({ viewport: SIDE, deviceScaleFactor: 3, isMobile: true, hasTouch: true }), page = await ctx.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.addInitScript(() => { navigator.canShare = () => true; navigator.share = d => d.files[0].text().then(t => { window.__shared = { name: d.files[0].name, frames: JSON.parse(t).frames.length, text: t }; }); });
  await page.goto(pathToFileURL(resolve('dist/kits/my-3d2dge-shooter.html')).href + '?record=1#shooter');
  await page.waitForFunction(() => window.__game && window.__game.game && window.__game.game.sceneName === 'shooter');
  await wait(1000);
  await page.tap('#e3-corner button[aria-label=Menu]'); await wait(300);
  const btns = await ev(page, () => [...document.querySelectorAll('.esh-sh button')].map(b => b.textContent));
  const save = await page.$('.esh-sh button:has-text("Save session")'); if (save) await save.tap();
  await page.waitForFunction(() => window.__shared, null, { timeout: 3000 }).catch(() => {});
  const got = await ev(page, () => window.__shared || null);
  check('session: a recorded page\'s pause menu has Save session; it shares the session, its frame times in it', btns.includes('Save session') && got && /^session-.*\.json$/.test(got.name) && got.frames > 30 && !errors.length, `${btns.join(', ')}; shared ${got ? got.name + ' with ' + got.frames + ' frames' : 'nothing'}${errors.length ? ', errors: ' + errors.join(' | ') : ''}`);
  await ctx.close();
  // the saved session replays exactly, the tap on Save session included (its replay has the button: it lands on it)
  if (got) {
    const dir = resolve('check-output/phone'), f = dir + '/session.json'; mkdirSync(dir, { recursive: true }); writeFileSync(f, got.text);
    let out = '', ok = true; try { out = execFileSync('node', ['tools/replay.mjs', f, '--out', dir + '/replay', '--log', '"screen: " + window.__game.game.shell.screen'], { encoding: 'utf8', timeout: 120000 }); } catch (e) { ok = false; out = (e.stdout || '') + (e.stderr || ''); }
    const last = out.trim().split('\n').filter(l => /match|diverg|missing|threw|played|screen:/i.test(l)).slice(-3).join(' | ');
    check('session: the saved session replays exactly, its last tap on Save session (the menu still open, not Quit\'s question)', ok && /screen: pause/.test(out), last || out.trim().split('\n').slice(-2).join(' | '));
  }
  // replay --pacing reads a session's refreshes: one made up of 3 s begun hidden (a frame a second; only its showing is
  // recorded), 2 s at 120 Hz, 2 s at 60 Hz (adaptive refresh: nothing missed), 5 s hidden, 1 s at 120 Hz and a 2.5 s
  // stall (its 299 missed refreshes over the seconds it took). The hidden time is left out
  const Fs = [0, 1000, 2000], evs = [[3, 'visibilitychange', 'document', 0]], run = (n, p) => { for (let i = 0; i < n; i++) Fs.push(Fs[Fs.length - 1] + p); };
  Fs.push(3000); run(240, 1000 / 120); run(120, 1000 / 60); evs.push([Fs.length, 'visibilitychange', 'document', 1]); Fs.push(Fs[Fs.length - 1] + 5000); evs.push([Fs.length - 1, 'visibilitychange', 'document', 0]);
  run(120, 1000 / 120); Fs.push(Fs[Fs.length - 1] + 2500); run(120, 1000 / 120);
  const sf = resolve('check-output/phone/synthetic-session.json'); mkdirSync(resolve('check-output/phone'), { recursive: true });
  writeFileSync(sf, JSON.stringify({ format: 'my3d2dge-session', v: 1, version: '0', build: 'synthetic', href: '/kits/shooter', ua: 'synthetic', frames: Fs, events: evs }));
  const rep = execFileSync('node', ['tools/replay.mjs', sf, '--pacing'], { encoding: 'utf8' }), cols = rep.split('second by second')[1].split('\n').slice(1).join(' ').trim().split(/\s+/);
  const miss = +(rep.match(/(\d+) refreshes missed/) || [])[1];
  check('session: replay --pacing reads a 60 Hz stretch as nothing missed, leaves hidden time out, spreads a stall over its seconds', miss >= 295 && miss <= 305 && /hidden for 4 gaps/.test(rep) && cols.filter(c => /\/0\/17@60$/.test(c)).length === 2 && cols.filter(c => c === '-').length >= 7 && cols.filter(c => /\/2500$/.test(c)).length === 3, `${miss} missed; ${cols.join(' ')}`);
}

/* 6. zoom: none where a slice has it off (the shooter's playfield is the whole screen: camera: { zoom: false }), a pinch
 * leaving it as it is. (The player's own zoom, pinched, kept, from Settings, by the wheel and tall on an upright phone,
 * stood on two of the kits D274 took) */
if (want('zoom')) {
  console.log('zoom: none where the slice has it off');
  // the shooter's playfield is the whole screen (camera: { zoom: false }): a pinch leaves it as it is
  const sh = await open('shooter', UP); await wait(600);
  await fingers(sh.cdp, [[160, 420], [230, 420]], [[70, 420], [320, 420]]); await wait(400);
  const shz = await ev(sh.page, () => window.__game.game.zoom);
  check('zoom: none where the slice has it off (the shooter)', shz === 1 && !sh.errors.length, `${shz}x${sh.errors.length ? ', errors: ' + sh.errors.join(' | ') : ''}`);
  await sh.ctx.close();
}

/* 10. the shooter's arcade frame */
if (want('shooter')) {
  console.log('shooter: the continue, the horizontal stage, initials by taps, the table');
  const { page, ctx, errors } = await open('shooter', UP); await wait(800);
  const tapAt = async (x, y) => { const [cx, cy] = await toCss(page, x, y); await page.touchscreen.tap(cx, cy); await wait(160); };
  await ev(page, () => window.__game.scenes.shooter.end(3000, true)); await wait(300); await tapAt(120, 200); await wait(300);
  const v = await ev(page, () => { const s = window.__game.scenes.shooter.state(); return { respawn: s.ship.respawn, scene: window.__game.game.sceneName }; });
  check('shooter (touch): the last ship lost brings a continue; a tap takes it and the ship is back', v.scene === 'shooter' && v.respawn === 0 && !errors.length, JSON.stringify(v));
  await page.goto(page.url().replace(/#.*$/, '') + '#shooter/horizontal'); await page.reload(); await page.waitForFunction(() => window.__game && window.__game.game.sceneName === 'shooter-horizontal'); await wait(1500);
  const h0 = await ev(page, () => window.__game.scenes['shooter-horizontal'].state());
  await ev(page, () => window.__game.scenes['shooter-horizontal'].end(4100)); await wait(300);
  const w = await ev(page, () => { const c = window.__game.scenes['shooter-horizontal']; return c.state().ending; });
  const wheel = await ev(page, () => window.__game.scenes['shooter-horizontal'].wheel());
  if (wheel) { await tapAt(wheel.x + wheel.cw / 2, (wheel.up[0] + wheel.up[1]) / 2); for (let k = 0; k < 3; k++) await tapAt(wheel.ok[0] + wheel.ok[2] / 2, wheel.ok[1] + wheel.ok[3] / 2); }
  await wait(200); const h1 = await ev(page, () => window.__game.scenes['shooter-horizontal'].state()); await wait(1100); await tapAt(120, 200); await wait(900);
  const back = await ev(page, () => window.__game.game.sceneName);
  check('shooter (touch): #shooter/horizontal plays; its end brings initials by taps, the table, then the title', h0.x > 0 && w === 'entry' && !!wheel && h1.ending === 'table' && (h1.table[0] || {}).name === 'BAA' && back === 'title' && !errors.length, JSON.stringify({ x: h0.x, w, top: h1.table[0], back }) + (errors.length ? ' errors: ' + errors.join(' | ') : ''));
  await ctx.close();
}

/* 17. army: 200 units in budget; r.pick; a tap selects and orders, a drag pans, a long press and a drag boxes */
if (want('army')) {
  console.log('army: 200 units under orders on a phone');
  const ctx = await browser.newContext({ viewport: SIDE, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
  const page = await ctx.newPage(), errors = [], cdp = await ctx.newCDPSession(page);
  page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errors.push(m.text()); });
  await page.goto(pathToFileURL(resolve('tools/fixtures/army.html')).href);
  await page.waitForFunction(() => window.__fx && window.__fx.game.time > 2);
  const r = await ev(page, () => new Promise(res => {   // 180 frames as the armies march and meet
    const g = window.__fx.game, d = []; let n = 0;
    const tick = () => { d.push(g.stats.renderMs + g.stats.updateMs); if (++n < 180) requestAnimationFrame(tick); else { d.sort((a, b) => a - b); res({ med: d[90], p95: d[171], units: window.__fx.rts.units.filter(u => !u.building).length, drawn: g.stats.actors }); } };
    requestAnimationFrame(tick);
  }));
  check('army: 200 units under orders update and draw within 30 ms a frame (the median)', r.med < 30 && r.units >= 150, `${r.med.toFixed(1)} ms (95% within ${r.p95.toFixed(1)}), ${r.units} units standing, ${r.drawn} drawn`);
  // r.pick: a point on each body drawn picks it; where several overlap, the nearest comes first; open ground picks none
  const p = await ev(page, () => {
    const { game, rts } = window.__fx, R = game.r, S = game.screen, out = { tried: 0, found: 0, stacks: 0, sorted: 0, empty: null };
    for (const u of rts.units.filter(u => !u.building && rts.visible(u))) {   // (the fog hides foes out of sight: not drawn)
      const [sx, sy] = R.w(u.x, u.y, 0); if (sx < 8 || sy < 16 || sx > S.W - 8 || sy > S.H - 4) continue;
      const hit = R.pick(sx, sy - 6); out.tried++; if (hit.includes(u)) out.found++;
      if (hit.length > 1) { out.stacks++; if (hit.every((v, i) => !i || game.view.order(hit[i - 1].x, hit[i - 1].y, 0) >= game.view.order(v.x, v.y, 0))) out.sorted++; }
    }
    for (let y = 10; y < S.H && !out.empty; y += 12) for (let x = 10; x < S.W && !out.empty; x += 12)
      if (rts.units.every(u => Math.hypot(...R.w(u.x, u.y, 0).map((v, i) => v - [x, y][i])) > 40)) out.empty = [x, y, R.pick(x, y).length];
    return out;
  });
  check('army: r.pick gives what was drawn under a point, front to back', p.tried > 50 && p.found === p.tried && p.stacks > 10 && p.sorted === p.stacks && p.empty && p.empty[2] === 0, `${p.found} of ${p.tried} bodies picked; ${p.sorted} of ${p.stacks} overlaps nearest first; open ground ${p.empty ? p.empty[2] + ' picked' : 'not found'}`);
  // a tap on a blue unit selects it; a tap on open ground orders it there. A unit alone under the finger, with 2 pixels
  // to spare all round, and the battle holding still meanwhile (timeScale 0: the steps still read input), so none marches
  // under the finger while the tap travels; the open ground found once it holds still (found before, a march can cross it
  // before the tap), and every body redrawn as it now stands first (an image kept from before, mid-swing, can be wider):
  // frames drawn, not time, since a slow machine draws fewer in a while
  await ev(page, () => { window.__fx.game.timeScale = 0; window.__fx.held = window.__fx.drawn; });
  await page.waitForFunction(() => window.__fx.drawn - window.__fx.held >= 6, null, { timeout: 10000 });
  p.empty = await ev(page, () => { const { game, rts } = window.__fx, R = game.r, S = game.screen;
    for (let y = 10; y < S.H; y += 12) for (let x = 10; x < S.W; x += 12)
      if (rts.units.every(u => Math.hypot(...R.w(u.x, u.y, 0).map((v, i) => v - [x, y][i])) > 40)) return [x, y, R.pick(x, y).length];
    return null; });
  const css = (x, y) => ev(page, ([x, y]) => { const S = window.__fx.game.screen, rc = S.canvas.getBoundingClientRect(); return [rc.left + (x * S.S + S.OX) / S.dpr, rc.top + (y * S.S + S.OY) / S.dpr]; }, [x, y]);
  const one = await ev(page, () => { const { game, rts } = window.__fx, R = game.r, S = game.screen;
    const solo = (u, x, y) => [[0, 0], [-2, 0], [2, 0], [0, -2], [0, 2]].every(([dx, dy]) => { const h = R.pick(x + dx, y + dy); return h.length === 1 && h[0] === u; });
    for (const alone of [true, false]) for (const u of rts.of('blue').filter(u => !u.building)) { const [sx, sy] = R.w(u.x, u.y, 0); if (sx > 20 && sy > 30 && sx < S.W - 20 && sy < S.H - 10 && R.pick(sx, sy - 6)[0] === u && (!alone || solo(u, sx, sy - 6))) return { id: u.id, at: [sx, sy - 6] }; }
    return null; });
  let sel = null, ord = null;
  if (one) {
    const [x, y] = await css(...one.at); await page.touchscreen.tap(x, y); await wait(200);
    sel = await ev(page, () => window.__fx.rts.selected.map(u => u.id));
    const [gx, gy] = await css(p.empty[0], p.empty[1]); await page.touchscreen.tap(gx, gy); await wait(200);
    ord = await ev(page, id => { const u = window.__fx.rts.units.find(u => u.id === id); return u && u.orders[0] ? u.orders[0].kind : null; }, one.id);
  }
  await ev(page, () => { window.__fx.game.timeScale = 1; });
  check('army: a tap on a unit selects it, a tap on open ground orders it there', !!one && !!p.empty && sel.length === 1 && sel[0] === one.id && ord === 'move', one ? `selected ${JSON.stringify(sel)} (tapped ${one.id}), then its order: ${ord}` : 'no unit in front on screen');
  // a long press and a drag draws a box that selects the units inside (before any drag has moved the camera: it eases)
  const box = await ev(page, () => { const { game, rts } = window.__fx, R = game.r, S = game.screen, blue = rts.of('blue').filter(u => !u.building);   // (they hold still for it)
    for (const u of blue) { u.K = Object.assign({}, u.K, { sight: 0 }); } rts.order(blue, 'stop');
    const pts = blue.map(u => R.w(u.x, u.y, 0)).filter(q => q[0] > 12 && q[1] > 12 && q[0] < S.W - 12 && q[1] < S.H - 12);
    if (pts.length < 3) return null; const xs = pts.map(q => q[0]).sort((a, b) => a - b), ys = pts.map(q => q[1]).sort((a, b) => a - b);
    return [xs[0] - 6, ys[0] - 6, xs[xs.length - 1] + 6, ys[ys.length - 1] + 6, pts.length]; });
  let boxed = 0, inside = 0, strays = 0;
  if (box) {
    const [ax, ay] = await css(box[0], box[1]), [bx, by] = await css(box[2], box[3]);
    // (where each unit stood on the screen in the step that selected: the crowd still jostles after it, and on a page slow
    // to answer the measure came far enough after the box to find a unit past its edge, 1 of 58 in a full run)
    await ev(page, () => { const { game, rts } = window.__fx, R = game.r, input = rts.input.bind(rts); let was = rts.selected; window.__boxAt = null;
      rts.input = (...a) => { const r = input(...a); if (rts.selected !== was) { was = rts.selected; window.__boxAt = new Map(rts.units.map(u => [u, R.w(u.x, u.y, 0)])); } return r; }; window.__boxInput = input; });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: ax, y: ay }] }); await wait(600);   // a long press (.45 s), then the drag
    for (const q of line([ax, ay], [bx, by], 10)) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: q[0], y: q[1] }] }); await wait(25); }
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await wait(250);
    // (stopped, the crowd still jostles: a unit at the box's edge may be a few pixels past it, so those well inside must be
    // selected and those selected near it; those inside still standing: a foe may strike one down meanwhile)
    [boxed, inside, strays] = await ev(page, b => { const { game, rts } = window.__fx, R = game.r, S = rts.selected, m = 8, B = window.__boxAt, at = u => (B && B.get(u)) || R.w(u.x, u.y, 0);
      rts.input = window.__boxInput;
      const within = (q, d) => q[0] >= b[0] - d && q[0] <= b[2] + d && q[1] >= b[1] - d && q[1] <= b[3] + d, core = rts.of('blue').filter(u => !u.building && !u.dead && within(at(u), -m));
      return [S.length, core.length, S.filter(u => !within(at(u), m)).length + core.filter(u => !S.includes(u)).length]; }, box);
  }
  check('army: a long press and a drag draws a box that selects the units inside', !!box && inside >= 3 && boxed >= inside && !strays && !errors.length, `${boxed} selected, ${inside} well inside, ${strays} selected outside or left out (${box ? box[4] : 0} at the start)${errors.length ? '; errors: ' + errors.join(' | ') : ''}`);
  // a drag on open ground pans the camera
  const cam0 = await ev(page, () => [window.__fx.game.cam.x, window.__fx.game.cam.y]);
  await drag(cdp, line([SIDE.width * .5, SIDE.height * .8], [SIDE.width * .3, SIDE.height * .55], 12)); await wait(300);
  const cam1 = await ev(page, () => [window.__fx.game.cam.x, window.__fx.game.cam.y]);
  check('army: a drag on open ground pans the camera', Math.hypot(cam1[0] - cam0[0], cam1[1] - cam0[1]) > 20, `the camera moved ${Math.hypot(cam1[0] - cam0[0], cam1[1] - cam0[1]).toFixed(0)} px`);
  mkdirSync(resolve('check-output/phone'), { recursive: true }); await page.screenshot({ path: resolve('check-output/phone', 'army.png') });
  await ctx.close();
}

/* 24. a touchless game (new E.Game({ touch: 'never' })): no touch buttons on a phone, a notice that says a controller or a
 * keyboard is needed with Settings, gone once a key is pressed */
if (want('touchless')) {
  console.log('touchless: a game that never shows touch controls, on a phone');
  const ctx = await browser.newContext({ viewport: UP, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
  const page = await ctx.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(pathToFileURL(resolve('tools/fixtures/touchless.html')).href);
  await page.waitForFunction(() => window.__fx && window.__fx.game.sceneName === 'play'); await wait(400);
  const seen = await ev(page, () => { const n = document.querySelector('[data-sys=need]'), b = n && n.querySelector('button'), q = b && b.getBoundingClientRect();
    return { buttons: [...document.querySelectorAll('[data-sys=touch] button')].filter(b => b.offsetParent).length, shown: !!n && getComputedStyle(n).display !== 'none', text: n ? n.textContent : '', settings: q ? [q.width, q.height] : null }; });
  await page.screenshot({ path: resolve('check-output/phone', 'touchless.png') });
  if (seen.settings) { const b = await page.$('[data-sys=need] button'); await b.tap(); await wait(300); }
  const menu = await ev(page, () => window.__fx.game.shell && window.__fx.game.shell.screen);
  await ev(page, () => window.__fx.game.shell && window.__fx.game.shell.hide()); await page.keyboard.press('KeyX'); await wait(300);
  const gone = await ev(page, () => { const n = document.querySelector('[data-sys=need]'); return !n || getComputedStyle(n).display === 'none'; });
  check('touchless: no touch buttons; "Controller or keyboard required" with Settings (it opens them), gone at a key', !seen.buttons && seen.shown && /Controller or keyboard required/.test(seen.text) && seen.settings && seen.settings[1] >= 44 && menu === 'settings' && gone && !errors.length, JSON.stringify({ ...seen, menu, gone, errors }));
  await ctx.close();
}

/* 25. the engine's menus under a finger: every E.Menu row (the shared GAME OVER, the reference edition's title: its
 * slices are of one family) and the Shell's Settings and Controls tabs and sliders at least 44 CSS px, held either way.
 * (A menu too long for the screen, scrolled by a finger to its last row, stood on a kit D274 took) */
if (want('menus')) {
  console.log('menus: a thumb\'s rows in the engine\'s menus');
  const rowsOf = p => ev(p, () => { const S = window.__game.game.screen, k = S.S / S.dpr; return [...window.__menus].filter(m => m._box).map(m => ({ items: m.items.length, vis: m._box.vis, h: m._box.rowH * k, w: m._box.w * k, top: m._layout().y, bottom: m._layout().y + m._layout().h, H: window.__game.game.H })); });
  const hook = p => ev(p, () => { const M = My3D2dge.Menu.prototype, d0 = M.draw; window.__menus = new Set(); M.draw = function (r) { window.__menus.add(this); return d0.call(this, r); }; });
  for (const [label, vp] of [['upright', UP], ['on its side', SIDE]]) {
    { const { page, ctx, errors } = await open('shooter', vp); await wait(300); await ev(page, () => window.__game.game.go('over', { from: 'shooter' }, { fade: 0 })); await wait(600); await hook(page); await wait(300);
      const m = (await rowsOf(page))[0];
      check(`menus ${label}: GAME OVER's rows a thumb's size`, !!m && m.h >= 44 && m.w >= 44 && !errors.length, m ? `${m.h.toFixed(1)} x ${m.w.toFixed(0)} CSS px` : 'no menu drawn');
      await ctx.close(); }
    { const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 3, isMobile: true, hasTouch: true }), page = await ctx.newPage(), errors = []; page.on('pageerror', e => errors.push(e.message));
      await page.goto(pathToFileURL(resolve('dist/my-3d2dge.html')).href); await page.waitForFunction(() => window.__game && window.__game.game && window.__game.game.sceneName === 'title'); await wait(600);
      const f = await ev(page, () => { const m = window.__game.titleMenu, S = window.__game.game.screen, n = m.items.length, a = m.rowAt(0), z = m.rowAt(n - 1); return { h: a ? a[3] * S.S / S.dpr : 0, rows: n, bottom: z ? z[1] + z[3] : Infinity, H: window.__game.game.H }; });
      check(`menus ${label}: the reference edition's title (one family's slices: an E.Menu): rows a thumb's height, on the screen`, f.h >= 44 && f.bottom <= f.H && !errors.length, `${f.h.toFixed(1)} CSS px, ${f.rows} row(s), the last ending at ${f.bottom} of ${f.H}`);
      await ctx.close(); }
    { const { page, ctx, errors } = await open('shooter', vp); await wait(300); await ev(page, () => window.__game.game.menu()); await wait(300);
      const tapText = async t => { for (const e of await page.$$('.esh button')) if ((await e.textContent()).trim().toLowerCase() === t) { await e.tap(); await wait(300); return true; } return false; };
      const sizes = () => ev(page, () => [...document.querySelectorAll('.esh-tabs button, .esh input[type=range]')].filter(e => e.offsetParent).map(e => { const r = e.getBoundingClientRect(); return [e.textContent.trim() || 'slider', Math.round(r.width), Math.round(r.height)]; }));
      await tapText('settings'); const s = await sizes(); await ev(page, () => window.__game.game.shell.back()); await wait(200); await tapText('controls'); const c = await sizes(); const all = s.concat(c), small = all.filter(e => e[2] < 44);
      // (the shooter's Settings: three tabs, and no slider on its first, Display: its playfield has no camera zoom; Controls:
      // three tabs and two sliders)
      check(`menus ${label}: the Shell's Settings and Controls tabs and sliders a thumb's height`, s.length >= 3 && c.length >= 4 && all.some(e => e[0] === 'slider') && !small.length && !errors.length, small.length ? 'under 44: ' + small.map(e => e.join(' ')).join(', ') : `${all.length} measured (${all.filter(e => e[0] === 'slider').length} sliders), the lowest ${Math.min(...all.map(e => e[2]))} CSS px${errors.length ? '; errors: ' + errors.join(' | ') : ''}`);
      await ctx.close(); }
    { const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 3, isMobile: true, hasTouch: true }), page = await ctx.newPage(), errors = [], cdp = await ctx.newCDPSession(page); page.on('pageerror', e => errors.push(e.message));
      await page.goto(pathToFileURL(resolve('dist/my-3d2dge.html')).href); await page.waitForFunction(() => window.__game && window.__game.game && window.__game.game.sceneName === 'title'); await wait(600); await useKeys(page);
      const f = await ev(page, () => { const m = window.__game.titleMenu, b = m.rowAt(0); window.__picked = []; m.onPick = (i, it) => window.__picked.push(it); return { at: [b[0] + b[2] / 2, b[1] + b[3] / 2], label: m.items[0], h: b[3] }; });
      const under = await hold(cdp, await toCss(page, f.at[0], f.at[1]), 120, () => ev(page, () => window.__game.titleMenu.rowAt(0)[3])); await wait(500);
      const g = await ev(page, () => { const S = window.__game.game.screen; return { picked: window.__picked, h: window.__game.titleMenu.rowAt(0)[3] * S.S / S.dpr }; });
      check(`menus ${label}: after the keys, a finger's tap held on the reference edition's ${f.label} (its title's E.Menu, rows drawn small) picks it; its rows a thumb's after`, under === f.h && g.picked.join() === f.label && g.h >= 44 && !errors.length, `rows ${f.h} px before, ${under} under the finger, ${g.h.toFixed(1)} CSS px after; picked ${g.picked.join() || 'nothing'}${errors.length ? '; errors: ' + errors.join(' | ') : ''}`);
      await ctx.close(); }
    // a thumb resting on the stick holds no layout for a new screen: after the keys, set down on it in play and resting there
    // still (its press held, as a tap's would be; the shooter's stick is a drag from anywhere), GAME OVER comes up meanwhile
    // a thumb's size (a scene entered), and in a page of its own so do the Shell's Settings (a Shell screen opened): nothing
    // on either was under it
    const still = async show => {
      const { page, ctx, errors, cdp } = await open('shooter', vp); await wait(500); await hook(page); await useKeys(page);
      const dev = await ev(page, () => window.__game.game.input.lastDevice), st = [vp.width * .15, vp.height * .75];
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: st[0], y: st[1], id: 1 }] }); await wait(400);
      const s = await ev(page, () => { const I = window.__game.game.input; return { on: I.stickOn, held: !!I._press && I.lastDevice === 'touch' && I.layoutDevice === 'keyboard' }; });   // (the thumb's press holds the keys' layout until the screen is new)
      const got = await show(page);
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await wait(200); await ctx.close();
      return Object.assign(s, got, { dev, errors, said: `the device ${dev}, the stick ${s.on ? 'held' : 'not held'}, the keys' layout ${s.held ? 'held' : 'not held'} under it as the screen comes` + (errors.length ? '; errors: ' + errors.join(' | ') : '') });
    };
    const ov = await still(async page => { await ev(page, () => window.__game.game.go('over', { from: 'shooter' }, { fade: 0 })); await wait(600); const m = (await rowsOf(page))[0]; return { h: m ? m.h : 0 }; });
    check(`menus ${label}: after the keys, a thumb resting still on the stick in play (its press held): GAME OVER's rows come up a thumb's size`, ov.dev === 'keyboard' && ov.on && ov.held && ov.h >= 44 && !ov.errors.length, `${ov.said}; GAME OVER's rows ${ov.h.toFixed(1)} CSS px`);
    const se = await still(async page => { await ev(page, () => window.__game.game.menu('settings')); await wait(400); return { tabs: await ev(page, () => [...document.querySelectorAll('.esh-tabs button, .esh input[type=range]')].filter(e => e.offsetParent).map(e => Math.round(e.getBoundingClientRect().height))) }; });
    check(`menus ${label}: after the keys, a thumb resting still on the stick in play (its press held): the Shell's Settings tabs and sliders come up a thumb's size`, se.dev === 'keyboard' && se.on && se.held && se.tabs.length >= 3 && Math.min(...se.tabs) >= 44 && !se.errors.length, `${se.said}; Settings' ${se.tabs.join(' ')} CSS px`);
    // on GAME OVER, where nothing steers: after the keys a thumb that lands on the stick's half and moves past a tap's reach
    // lets the rows grow while it rests there (it picks nothing as it lifts); a slow tap there, held past a long press on
    // TITLE's row as drawn small, is a tap all the same and picks TITLE (the rows held under it)
    { const { page, ctx, errors, cdp } = await open('shooter', vp); await wait(300); await lastMenu(page);
      await ev(page, () => window.__game.game.go('over', { from: 'shooter' }, { fade: 0 })); await wait(800); await useKeys(page);
      const th0 = await ev(page, () => window.__menu._box.th), a = [vp.width * .12, vp.height * .85];
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: a[0], y: a[1], id: 1 }] }); await wait(100);
      for (let i = 1; i <= 6; i++) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: a[0] + i * 5, y: a[1], id: 1 }] }); await wait(80); }
      await wait(300); const rest = await ev(page, () => { const S = window.__game.game.screen; return window.__menu._box.rowH * S.S / S.dpr; });
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await wait(400);
      const stay = await ev(page, () => window.__game.game.sceneName); await useKeys(page);
      const r = await ev(page, () => ({ th: window.__menu._box.th, row: window.__menu.rowAt(1) })), q = await toCss(page, r.row[0] + 4, r.row[1] + r.row[3] / 2);
      const under = await hold(cdp, q, 600, () => ev(page, () => window.__menu._box.th)); await wait(500);
      const scene = await ev(page, () => window.__game.game.sceneName);
      check(`menus ${label}: on GAME OVER after the keys, a thumb on the stick's half moved past a tap's reach lets the rows grow to a thumb's while it rests, and picks nothing`, th0 === 0 && rest >= 44 && stay === 'over' && !errors.length, `rows ${th0 ? 'a thumb\'s' : 'small'} before, ${rest.toFixed(1)} CSS px while it rests; then ${stay}${errors.length ? '; errors: ' + errors.join(' | ') : ''}`);
      check(`menus ${label}: on GAME OVER after the keys, a slow tap (held .6 s) on TITLE's row on the stick's half picks TITLE, the rows unchanged under it`, r.th === 0 && under === 0 && q[0] < vp.width / 2 && scene === 'title' && !errors.length, `rows ${r.th ? 'a thumb\'s' : 'small'} before and ${under ? 'a thumb\'s' : 'small'} under the finger at ${q.map(Math.round)} CSS px; the scene ${scene}${errors.length ? '; errors: ' + errors.join(' | ') : ''}`);
      await ctx.close(); }
  }
  // a touch laptop (a fine pointer first, the touch buttons only from the first touch): its first touch, held on a bottom
  // dialog's choice, answers that choice: neither the touch buttons it brings nor the thumb's rows move the box under it
  { const ctx = await browser.newContext({ viewport: { width: 1024, height: 896 }, deviceScaleFactor: 1, hasTouch: true }), errors = [];
    await ctx.addInitScript(() => { const mm = window.matchMedia.bind(window); window.matchMedia = q => /\(pointer: coarse\)/.test(q) ? mm('(min-width: 99999px)') : /any-pointer: fine/.test(q) ? mm('(min-width: 0px)') : mm(q); });
    const dir = resolve('check-output/phone'), f = dir + '/laptop-dialog.html'; mkdirSync(dir, { recursive: true });
    writeFileSync(f, `<!doctype html><meta charset="utf-8"><style>html,body{margin:0;height:100%;background:#000;overflow:hidden}#screen{width:100%;height:100%;display:block}</style><canvas id="screen"></canvas><script src="${pathToFileURL(resolve('dist/my-3d2dge.js')).href}"></script><script>
const E = My3D2dge, game = new E.Game({ res: 'snes', menu: false, fullscreen: false }), talk = new E.Dialog(game); window.__said = [];
game.start({ update(dt) { talk.update(dt); }, draw(r) { talk.draw(r); } }); game.input.touchButtons(['jump', 'attack', 'dash']);
talk.say('Which way?', { choices: ['THE NORTH ROAD', 'THE RIVER', 'THE OLD MILL'], onChoice: (i, c) => __said.push(c) }); window.__t = { game, talk };</script>`);
    const page = await ctx.newPage(), cdp = await ctx.newCDPSession(page); page.on('pageerror', e => errors.push(e.message));
    await page.goto(pathToFileURL(f).href); await page.waitForFunction(() => window.__t && __t.talk.open); await wait(500); await ev(page, () => { __t.talk.shown = __t.talk.pageLen; }); await wait(300);
    const b = await ev(page, () => { const S = __t.game.screen, rc = S.canvas.getBoundingClientRect(), at = __t.talk.choiceAt(0); return { dev: __t.game.input.lastDevice, buttons: !!__t.game.input.touchArea(), at, css: [rc.left + (at[0] * S.S + S.OX) / S.dpr, rc.top + (at[1] * S.S + S.OY) / S.dpr] }; });
    const y = await hold(cdp, b.css, 120, () => ev(page, () => ({ buttons: !!__t.game.input.touchArea(), at: __t.talk.choiceAt(0) }))); await wait(400);
    const said = await ev(page, () => __said.join());
    check('menus: a touch laptop\'s first touch, held on a bottom dialog\'s THE NORTH ROAD, answers it (the touch buttons it brings move no choice from under it)', b.dev === 'keyboard' && !b.buttons && y.buttons && y.at[1] === b.at[1] && said === 'THE NORTH ROAD' && !errors.length, `the device ${b.dev}, touch buttons ${b.buttons} -> ${y.buttons}; the choice at y ${b.at[1]} -> ${y.at[1]} under the finger; answered ${said || 'nothing'}${errors.length ? '; errors: ' + errors.join(' | ') : ''}`);
    await ctx.close(); }
}

/* 26. the end menu's flicks: GAME OVER goes to the title on a sideways flick (one in its first moment, a dodge mashed as the
 * run ends, does nothing), and a real finger's flick that begins on the move stick's half backs out of it as one on the
 * other half does. (A kit of four or five touch buttons in two columns right of the middle, the stick's half steering in
 * play and the RTS's end menu stood on kits D274 took; the 3D kits hold the columns and GAME OVER's flick:
 * tools/kit3d-test.mjs, 4) */
if (want('stick')) {
  console.log('the end menu\'s flicks');
  // (the flicks fed to the input on the game's own clock, input.feed('swipe'), so a busy machine's slow fingers neither
  // land in GAME OVER's first moment nor turn a flick into a drag: the gesture itself is the standard test's)
  const swipeAt = (steps, scene) => `const g = window.__game.game, I = g.input; for (let i = 0; i < ${steps}; i++) g.advance(1 / 60); I.feed('swipe', 300, 200, { dir: 'left' }); for (let i = 0; i < 40; i++) g.advance(1 / 60); return g.sceneName`;
  for (const [label, vp] of [['upright', UP], ['on its side', SIDE]]) {
    const { page, ctx, errors } = await open('shooter', vp); await wait(400);
    const early = await ev(page, js => { window.__game.game.go('over', { from: 'shooter' }, { fade: 0 }); return new Function(js)(); }, swipeAt(2));
    const late = await ev(page, js => { window.__game.game.go('over', { from: 'shooter' }, { fade: 0 }); return new Function(js)(); }, swipeAt(40));
    check(`GAME OVER ${label}: a sideways flick goes to the title (not one in its first moment)`, early === 'over' && late === 'title' && !errors.length, `at once: ${early}, after .7 s: ${late}${errors.length ? '; errors: ' + errors.join(' | ') : ''}`);
    await ctx.close();
  }
  // a real finger's flick on the move stick's half: where nothing steers by the stick (a result menu) it backs out as one on
  // the other half does
  const watch = p => ev(p, () => { const I = window.__game.game.input, t0 = I.tick; window.__sw = []; I.tick = function (...a) { const r = t0.apply(this, a); const s = this._swipeAt || this._stickAt; if (s) window.__sw.push((this._swipeAt ? '' : 'stick ') + s.dir); return r; }; });
  for (const [label, vp] of [['upright', UP], ['on its side', SIDE]]) {
    const { page, ctx, errors, cdp } = await open('shooter', vp); await wait(400); await watch(page); await lastMenu(page);
    await ev(page, () => window.__game.game.go('over', { from: 'shooter' }, { fade: 0 })); await wait(1000);
    const row = await ev(page, () => window.__menu.rowAt(0)), a = await toCss(page, row[0] + 4, row[1] + row[3] / 2), from = [Math.max(a[0], vp.width * .15), a[1]];   // (on RETRY's row, on the stick's half)
    await drag(cdp, line(from, [from[0] + vp.width * .3, from[1]], 4), 24); await wait(600);
    const over = await ev(page, () => window.__game.game.sceneName), sw = await ev(page, () => window.__sw.splice(0));
    check(`GAME OVER ${label}: a finger's sideways flick that begins on the stick's half, on RETRY's row, goes to the title and retries nothing`, from[0] < vp.width / 2 && over === 'title' && !errors.length, `from ${from.map(Math.round)} CSS px (RETRY's row from ${Math.round(a[0])}); the scene ${over}; read ${sw.join(', ') || 'no flick'}${errors.length ? '; errors: ' + errors.join(' | ') : ''}`);
    await ctx.close();
  }
}

/* 27. the Shell's bands keep off the touch buttons and off one another: in every kit that has them, on four phones held
 * upright and on their side, every touch button shown (those that come and go too), the Shell's toast (a title and a
 * line), prompt, tip and tutorial card show and lie over none of them, nor the corner's buttons, nor one another, on the
 * screen (a tip under the toast on a screen too short for both waits hidden there; over a card and the prompt on a phone
 * 320 high on its side, it reaches past the top, as it always did), the card never lying under the others (that is for
 * buttons with no room left above them); with a top HUD (an objective, a status column) the toast and the prompt clear it
 * too, but on a phone 320 high on its side, where they never had the room, or where the buttons stand over half the
 * height. (A toast of several lines where the card leaves it no room above stood on the platformer's side 640x360, which
 * D274 took, and on the Stealth kit, D268; the 3D kits hold it: tools/kit3d-test.mjs, 4) */
if (want('bands')) {
  console.log('the Shell\'s bands clear of the touch buttons and of one another');
  const PHONES = [[320, 568], [360, 640], [390, 844], [430, 932]], still = '.esh *{transition:none!important}';   // (where the bands end, not where they slide from)
  const turn = async (page, w, h) => { await turnTo(page, { width: w, height: h }); await page.waitForFunction(up => window.__game.game.screen.portrait === up, h > w, { polling: 'raf', timeout: 5000 }).catch(() => {}); await wait(150); };
  // every touch button shown, the mode's pieces up, a step for the shell to see them (as the game's next one would); what
  // each lies over: the touch buttons, the corner's, another piece, the top HUD (mode 'hud'), the screen's edges
  const bands = mode => {
    const G = window.__game.game, I = G.input, sh = G.shell, R = e => { if (!e || !e.isConnected) return null; const q = e.getBoundingClientRect(), c = getComputedStyle(e); return q.width && q.height && c.display !== 'none' && c.visibility !== 'hidden' ? q : null; };
    const btns = [...document.querySelectorAll('[data-sys=touch] [data-act]')]; if (!btns.length || !sh || !sh.root) return null;
    for (const b of btns) if (b.dataset.act !== 'menu') I.touchSet(b.dataset.act, null, true);
    const E3 = sh._els, all = mode === 'all', top = mode === 'hud', over = [];
    sh.toast('Checkpoint', 'The ledger is yours', 3);
    sh.hud(Object.assign({ prompt: { key: 'E', label: 'Take the ledger' } }, all && { tip: { title: 'Hidden', text: 'Stay in the grass' } },
      top && { objective: { step: '01 / 02', title: 'Steal the ledger', text: 'On the brick roof, past the two guards' }, bars: [{ label: 'Health', value: 3, max: 5, kind: 'pips' }], counts: [['Guards down', 0]] }));
    if (all) sh.tutorial('Climb', 'Walk into a wall to climb it: Space at its face latches on, the stick climbs, Space leaps up'); else sh.tutorial(null);
    sh._step();
    const ov = (q, p) => { const x = Math.min(q.right, p.right) - Math.max(q.left, p.left), y = Math.min(q.bottom, p.bottom) - Math.max(q.top, p.top); return x > .5 && y > .5 ? Math.round(x) + ' x ' + Math.round(y) : null; };
    const at = q => `${Math.round(q.left)},${Math.round(q.top)}..${Math.round(q.right)},${Math.round(q.bottom)}`;
    const pieces = [['toast', E3.toast], ['prompt', E3.pr], ['tip', E3.tip], ['card', E3.tut], ['minimap', E3.mini], ['keys', E3.keys]].map(([k, e]) => [k, R(e)]).filter(p => p[1]);
    const sunk = E3.tip.classList.contains('esh-sunk'), tq = E3.tip.getBoundingClientRect(), toast = R(E3.toast);   // (a tip under the toast: the toast covers it)
    for (const k of ['toast', 'prompt'].concat(all ? ['tip', 'card'] : [])) if (!pieces.some(p => p[0] === k) && !(k === 'tip' && sunk)) over.push(k + ' not shown');
    if (sunk && !(toast && toast.left <= tq.left + .5 && toast.right >= tq.right - .5 && toast.top <= tq.top + .5 && toast.bottom >= tq.bottom - .5)) over.push(`the tip hidden at ${at(tq)} but not under the toast`);
    const targets = btns.concat([...document.querySelectorAll('[data-sys=corner] button')]).filter(R).map(b => [b.dataset.act || b.getAttribute('aria-label'), R(b)]);
    const box = I._touchEl && I._touchEl.getBoundingClientRect(), room = innerHeight > 320 && !(box && box.top < innerHeight / 2);   // (the top HUD cleared but on a phone 320 high, or where the buttons stand over half the height)
    const hud = top && room ? [['the objective', E3.obj], ['the status', E3.vit]].map(([k, e]) => [k, R(e)]).filter(p => p[1]) : [], under = E3.tut.classList.contains('esh-yield');
    if (under) over.push('the card lies under the others');   // (only where the buttons leave it no room: none of the 2D kits)
    pieces.forEach(([k, q], i) => {
      for (const [n, p] of targets.concat(pieces.slice(i + 1), hud)) { const o = ov(q, p); if (o) over.push(`${k} over ${n} ${o}`); }
      if ((k !== 'tip' || innerHeight > 320) && (q.left < -.5 || q.top < -.5 || q.right > innerWidth + .5 || q.bottom > innerHeight + .5)) over.push(`${k} off the screen at ${at(q)}`);   // (but the tip over a card and the prompt on a phone 320 high on its side: it reaches past the top, as it always did)
    });
    sh.tutorial(null); sh.hud({}); return { n: btns.length, over };
  };
  const seen = [];
  for (const kit of KITS) {
    const { page, ctx, errors } = await open(kit, UP); await page.addStyleTag({ content: still }); await wait(300);
    let n = 0; const bad = [];
    for (const [w, h] of PHONES.flatMap(([w, h]) => [[w, h], [h, w]])) for (const mode of ['all', 'hud']) { await turn(page, w, h); const r = await ev(page, bands, mode); if (!r) continue; n = Math.max(n, r.n); if (r.over.length) bad.push(`${w}x${h} ${mode}: ${r.over.join(', ')}`); }
    if (n) { seen.push(kit); check(`bands ${kit}: the toast, prompt, tip and card clear of its ${n} touch buttons, the corner's and one another, and the toast and prompt of a top HUD, held either way`, !bad.length && !errors.length, bad.join('; ') + (errors.length ? ' errors: ' + errors.join(' | ') : '') || 'clear at 8 sizes'); }
    await ctx.close();
  }
  check('bands: the kits with touch buttons measured (the shooter among them)', seen.includes('shooter'), seen.join(' ') || 'none');
}

await browser.close();
console.log(problems.length ? `\nphone test FAILED (${problems.length}):\n  ${problems.join('\n  ')}` : `\nphone test passed in ${((Date.now() - t0) / 1000).toFixed(0)} s`);
process.exit(problems.length ? 1 : 0);
