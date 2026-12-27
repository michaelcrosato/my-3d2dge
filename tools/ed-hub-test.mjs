// Emberdeep's 52in1 round, controlled (git show c90d6af:docs/HANDOFF-52IN1.md, Part C-2; src/emberdeep/98-hub.js): examples/emberdeep.html
// in the scripted hub (tools/fixtures/hub-host.html: 52in1's own bridge and round, no latency, nothing moving but what
// the test does), in Chromium, served from the repository's root.
//   1. straight into the round: each copy opens into depth 1 with no key pressed, readies by itself, and no step of its boot
//      holds it up; the hero's skill point is spent (slot 1 holds a skill)
//   2. the same start: two copies of seed 7 build the same depth 1 (hero included), seed 8 another; ?hubtest=round&seed=7
//      offline builds seed 7's; outside a session the depth's seed is as before ('emberdeep:1:1') and the play file's
//      Emberdeep finds the file's own client, inactive; depth 2 the same on both copies after one of them fought (its combat rolls drawn)
//   3. the countdown: keys and clicks on the card and in the 3-2-1 leave the hero where he was; a key held through it
//      moves him at GO; the depth's card waits whole through the hub's card, for the 3-2-1
//   4. a fall: no death panel; 3 s (the wall clock) later he stands at the depth's entrance, alive, one fall counted, with
//      the potions he had
//   5. nothing leaves: Escape, a lost focus, a hidden page, T and the touch Menu open nothing (the touch bar, turned on,
//      has the bag and the map but no Menu or Portal); nothing is saved
//   6. the finish: a fall in the King's fight, then his fall: one result with a time, stats (one fall) and awards (no
//      Unbroken); after it a dodge is dropped but M still mutes and Escape still closes the bag, and the waystone, awake
//      with no word, takes him nowhere
//   7. time-up: the score goes within 50 ms, as hubScore says, and the banner shows
//   8. the end: nothing sent after it, the sound muted, the loop stopped
//   9. the ghost race (Part D; mode ghost): A draws B's hero as a ghost, his own body, named and coloured as the hub says;
//      while B walks, A's ghost of him moves on every frame and never jumps (at most 4 px a 60th of a second); B sends 30
//      frames a second, each compact; the ghost is in none of A's lists; B gone down to depth 2, A stops drawing him within
//      a second and its chip knows where he is; A gone down too draws him again, and is not pushed standing in him; B
//      falls far off and rises at the entrance: his ghost snaps there, never sliding across; frames mid-swing are compact
//      too; a frame his ghost cannot take hides it and never stops A's world; B's finish shows on A's chip of him (✓).
//      ?hubtest=echo outside a session (the Wanderer, Codex and Dan): the hero's ghost a second behind, his own body,
//      wearing his moves (out of breath: the frame's g, 24-moves.js), and a keg in his hands in its own (g [4, ...], the
//      keg painted between its hands), swimming where he swims (g [1, ...]), and at depth 3 hanging at a lip and on a
//      rope where he was (g [2, ...], [3, ...])
//  10. moments (Part F; mode moments, seed 5, 2 copies: the Cinder King, the brood, the Sundered Bridges): each copy opens
//      straight into the moment's scene, the same set-up on both, its hero the spec's on a vetted stand, the King alone,
//      readied with no key; keys on the card leave him where he was; the 3-2-1 with the moment's goal under it (a
//      screenshot); a fall fails it (won false, its time on the hub's clock) and he stays down; the King's fall clears
//      it (won true) and CLEARED shows; one result a copy; the next moment loads afresh, welcomed with its id; at
//      time-up a moment to survive is cleared by a hero standing, a moment to reach failed; the waystone (0.7 s on it)
//      clears a reach; once done a dodge is dropped, M still mutes; the round ends played with its three moments, no
//      warning, error or problem. Screenshots: check-output/ed-moment-*.png
//   The clocks: a wait that means the game's time (a walk, a swing, the frames after a press) runs on the copy's own
//   (game.real), and a bound on the clocks the copies read (the hub's) or on the copy's own steps, never the test's wall
//   clock: a machine busy with other work (other suites, other worktrees) runs the pages' frames late and few, and the
//   same checks hold. A measure such a machine starved (a walk of B's whose frames reached A too late to draw him by; his
//   descent, A hearing him late) is taken again and says so, and is never a pass
//  11. the card (Part K; 98-hub-card.js): its goal lines the head's tags word for word (a shared world's for each play
//      the head names); nothing before the first card
//      event (an Enter answers nothing; the HUD and the touch buttons hidden from ready, so none flashes before it, for
//      about a second: no card come, both back); the first brings it up on each copy within half a second of the send,
//      measured in the pages (the HUD and the touch buttons hidden again, the title's song); Enter, T (twice), a pad's
//      Cross and Triangle each one answer the hub takes, one post each (E.Hub's); a tap on READY and on MORE TIME, a left
//      click on READY (the game's), never a drag nor a press made before the card; each state as sent (seats ready;
//      paused: the bar held, how many asked where more than this player; starting: both buttons off; asked: Take it
//      back); nothing pressed on it (every key, the pads, the wheel, a pinch) moves the hero or
//      changes the zoom, the settings, the storage or the depth (both copies' fingerprints equal); a frame of it draws on
//      no Math.random and adds no particle, its bodies built afresh too; at start it goes, the HUD back and the depth's
//      card in the 3-2-1; on a phone the touch buttons hide with the HUD while a copy is held before its first card, and
//      come back with it; a round voided on it puts the HUD back; moments: the first moment's card, its goal the
//      moment's, and only it: moment 2's HUD back within about a second of its ready; a shared world (co-op, 3 seats and a
//      server): each seat lines up as the hero its player plays, the same on every copy, the co-op goal and E to raise a
//      friend; a seat left on the card stays in the line; the server's copy shows none and answers nothing; a copy whose
//      card showed and one that had none start the same round;
//      the local round (?hubtest=round,card&hubplayers=3): the stand-ins ready at 3 and 5 s, the start after the starting
//      card with the depth's song; ?moment=ID&hubtest=card and ?hubtest=round,world,card open theirs; no client warning,
//      no error
//  12. the corner under 52in1's own scores (hubPanel, 98-hub.js; D256), which take the taps over the top right of a race: the page
//      knows of them in parallel and ghost, as large as 52in1's stylesheet makes them for that many players, and of none in a
//      shared world, in moments or outside a round; on phones either way up, with 1 to 4 players, and on a laptop and a TV (their
//      stand-in, ?hubtest=round,panel) Bag and Map, or Back over an open bag, the skill buttons and the small map all stand
//      clear of them and of each other, each button a finger's size, a tap on Bag opens it and one on Back closes it; from
//      the right in a left-to-right language, the place's names under them in a right-to-left one
//   --round: only 1 to 8; --ghost: only 9; --moments: only 10; --card: only 11; --corner: only 12 (two of them: both)
//   --card-shots: the card read by eye, from the local round: check-output/ed-hub/card/<n>p-<shape>-<lang>.png at 1 to 4
//      seats (1: asking for more time, paused; 3: this player ready; 2 and 4: seat 1 ready), in English at 960 x 600,
//      640 x 360, 1600 x 900 (keyboard), 390 x 844, 844 x 390 and 667 x 375 (a phone at 3x, touch), with a pad at
//      960 x 600; en-XA, zh-XC and ar-XB at 1, 2 and 4 seats on a laptop and the three phones; zh-XC and ar-XB at 4 on a
//      1366 x 768 laptop and a 1920 x 1080 TV with a pad; a moment's at 2 and a shared world's at 2 to 4 (a character a
//      seat); each with nothing run under its buttons (its layout's over); and the scripted hub's grids of 2 and 4 (its
//      names), host-2p.png and host-4p.png, and co-op's, host-coop-4p.png
//   --measure: the round's length with the autopilot (TUNING.md, The round): ?hubtest=round,bot&seed=S offline, on a
//      virtual clock (performance.now, Date.now and the frames move only as the test steps them, Math.random seeded, no
//      sound: the same seed plays the same run), each seed to the King's fall; the median against hub:session-minutes.
//      --rush: an autopilot that takes each waystone as soon as it is open (the race's other way: farm, or rush)
//   node tools/ed-hub-test.mjs [--round | --ghost | --moments | --card | --corner | --card-shots [--only <pattern>]] [--measure [--seeds 1,2,3,4,5] [--cap 1500] [--rush]] [-v]
//   --languages   also the right-to-left phone layout (ar-XB): off until the owner starts the translation work
//   (run node tools/build.mjs first)
import { chromium } from './browser.mjs';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, mkdirSync } from 'node:fs';
import { join, extname } from 'node:path';
import { root } from './engine-lib.mjs';

const args = process.argv.slice(2), opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const LANGUAGES = args.includes('--languages'), MEASURE = args.includes('--measure'), GHOST = args.includes('--ghost'), MOMENTS = args.includes('--moments'), CARD = args.includes('--card'), SHOTS = args.includes('--card-shots'), CORNER = args.includes('--corner'), ROUND = args.includes('--round'), ONLY = opt('only'), VERBOSE = args.includes('-v'), PAGE = '/examples/emberdeep.html';
if (!existsSync(join(root, 'examples/emberdeep.html'))) { console.error('examples/emberdeep.html is not built: node tools/build.mjs'); process.exit(2); }
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png' };
const server = createServer((req, res) => {
  const file = join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (!file.startsWith(root) || !existsSync(file) || !statSync(file).isFile()) { res.writeHead(404); res.end('not found'); return; }
  res.writeHead(200, { 'content-type': TYPES[extname(file)] || 'application/octet-stream', 'cache-control': 'no-store' }); res.end(readFileSync(file));
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const BASE = 'http://127.0.0.1:' + server.address().port;
mkdirSync(join(root, 'check-output'), { recursive: true });   // (the screenshots: check-output/ed-hub-*.png)
const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
const problems = [], t0 = Date.now();
const check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail && (!ok || VERBOSE) ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const until = async (fn, ms, every = 50) => { const end = Date.now() + ms; for (;;) { const v = await fn().catch(() => null); if (v) return v; if (Date.now() > end) return null; await sleep(every); } };
// a copy's own clock, waited on: until it has stepped secs (game.real: its world's seconds, a pause's too, slow motion's
// slower) from now. A wait that means the game's time (a walk, a swing, the frames after a press) is timed by it, not the
// wall's: a machine busy with other work runs fewer frames in the same wall time. Waited in the copy itself, at the step
// that reaches it (game.hook('input'): no call to the page meanwhile, which a busy one would answer late and only add
// to its load). The stepped seconds, or null if it never did (in ms of the wall)
const played = (f, secs, ms = 30000 + secs * 10000) => ed(f, ([secs, ms]) => new Promise(res => {
  const g = __ed.game, r0 = g.real, end = setTimeout(() => { off(); res(null); }, ms), off = g.hook('input', () => { if (g.real >= r0 + secs) { off(); clearTimeout(end); res(g.real - r0); } });
}), [secs, ms]).catch(() => null);

// every frame: the boot screen's rows as they are written (its steps), and the page's errors; and the presses the test
// makes there (key, click), so a run of them can be made by the copy itself, all in one of its tasks
function watchBoot() {
  window.__bootRows = []; window.__errs = [];
  window.__press = (code, type) => {
    const t = document.activeElement && document.activeElement !== document.documentElement ? document.activeElement : document.body;
    for (const k of type ? [type] : ['keydown', 'keyup']) t.dispatchEvent(new KeyboardEvent(k, { code, key: code.length === 4 && code.startsWith('Key') ? code[3].toLowerCase() : code === 'Space' ? ' ' : code, bubbles: true, cancelable: true }));
  };
  window.__click = () => { const c = document.getElementById('screen'), r = c.getBoundingClientRect(), o = { bubbles: true, cancelable: true, button: 0, pointerId: 1, pointerType: 'mouse', isPrimary: true, clientX: r.x + r.width * .7, clientY: r.y + r.height * .4 };
    c.dispatchEvent(new PointerEvent('pointerdown', o)); c.dispatchEvent(new MouseEvent('mousedown', o)); c.dispatchEvent(new PointerEvent('pointerup', o)); c.dispatchEvent(new MouseEvent('mouseup', o)); };
  addEventListener('error', e => window.__errs.push(e.message));
  // the hub's time-up, as it reaches the copy: was the result sent in the same task, before any frame was drawn?
  // (a listener added after the page's scripts runs after the client's, in the same dispatch: the same task; score is
  // hubScore's there, read then: the copy's bot plays on, and a kill before a later read would move it), and when
  // it reached the copy (one added before them runs before the client's): the copy's own answer is the time between
  if (/[?&]aihub=/.test(location.search)) addEventListener('message', e => { const m = e.data; if (m && m.aihub === 1 && m.type === 'time-up') window.__tu0 = performance.now(); }, true);
  if (/[?&]aihub=/.test(location.search)) addEventListener('DOMContentLoaded',() => addEventListener('message', e => { const m = e.data; if (m && m.aihub === 1 && m.type === 'time-up') { const S = window.My3D2dge && My3D2dge.Hub && My3D2dge.Hub.session; window.__tu = { at: performance.now(), reported: !!(S && S.reported), outcome: S && S.outcome, score: window.__ed && __ed.ED.round ? __ed.hub.score().score : null }; } }));
  new MutationObserver(ms => { for (const m of ms) for (const n of m.addedNodes) if (n.nodeType === 1 && n.parentElement && n.parentElement.classList.contains('e3-sys')) window.__bootRows.push(n.textContent); })
    .observe(document, { childList: true, subtree: true });
}
/** a round in the scripted hub: { tab, frames, close } once every copy is ready (nothing released) */
async function host(seed, n, game = PAGE, mode = 'parallel', o = {}) {
  const context = await browser.newContext({ viewport: o.viewport || { width: n > 1 ? 1280 : 960, height: n > 2 ? 860 : 600 } });
  await context.addInitScript(watchBoot); if (o.init) await context.addInitScript(o.init);
  const tab = await context.newPage(), warnings = [], errors = [];
  tab.on('console', m => { if (m.text().startsWith('[AIHub]')) warnings.push(m.text()); }); tab.on('pageerror', e => errors.push(e.message));
  await tab.goto(`${BASE}/tools/fixtures/hub-host.html?game=${encodeURIComponent(game)}&players=${n}&mode=${mode}&seed=${seed}${o.query || ''}`);
  const ready = await until(() => tab.evaluate(() => window.host && host.ready && host.ready()), 40000, 100);
  const frames = await Promise.all((await tab.$$('iframe')).map(h => h.contentFrame()));
  return { tab, frames, ready: !!ready, warnings, errors, close: () => context.close(),
    posts: i => tab.evaluate(i => host.cells[i].posts.map(m => ({ type: m.type, at: m.at, time: m.time, score: m.score, stats: m.stats, awards: m.awards })), i) };
}
const ed = (f, fn, arg) => f.evaluate(fn, arg);
const key = (f, code, type) => f.evaluate(([code, type]) => window.__press(code, type), [code, type]);   // (a key pressed and let go, or one of the two: watchBoot)
const click = f => f.evaluate(() => window.__click());   // (a click on the screen, right of its middle)
const hero = f => ed(f, () => { const h = __ed.ED.hero; return { x: h.x, y: h.y, act: h.act && h.act.name, dodgeT: h.dodgeT, alive: h.alive, dead: h.dead }; });

async function corner() {
  console.log('12. the corner under 52in1\'s scores');
  const told = [];
  for (const [mode, n, query] of [['parallel', 2, ''], ['ghost', 3, ''], ['shared-world', 2, '&how=co-op'], ['moments', 1, '&moment=rime-deep,keg-toss,brood-warrens']]) {
    const H = await host(5, n, PAGE, mode, { query }), p = await until(() => ed(H.frames[0], () => __ed.HUB.mode && { mode: __ed.HUB.mode, panel: __ed.hub.panel(), pan: !!__ed.UI.frame.pan, iw: innerWidth }), 30000); told.push([mode, n, p]); await H.close();
  }
  const size = (n, iw) => [Math.round(Math.max(176, Math.min(288, iw * .45))), Math.round(29 + 23.2 * n)];   // (.session-board: 11 to 18 rem, 45vw at most; its button's line and one a player)
  check('a race knows of 52in1\'s scores and how large they are; a shared world and moments have none', told.every(([m, n, p]) => p && (m === 'parallel' || m === 'ghost' ? p.panel && p.pan && [p.panel.w, p.panel.h].join() === size(n, p.iw).join() : !p.panel && !p.pan)), JSON.stringify(told));
  const phone = (w, h) => ({ viewport: { width: w, height: h }, deviceScaleFactor: 3, isMobile: true, hasTouch: true }), laptop = (w, h) => ({ viewport: { width: w, height: h } }), bad = [], seen = [];
  for (const [name, S, n, lang] of [['a phone on its side', phone(844, 390), 2], ['the same', phone(844, 390), 4], ['a small one', phone(667, 375), 4], ['a low one', phone(640, 360), 3], ['a phone held upright', phone(390, 844), 2], ['the same', phone(390, 844), 4], ['a laptop', laptop(1000, 640), 2], ['a TV', laptop(1600, 900), 4], ...(LANGUAGES ? [['a phone, right to left', phone(844, 390), 3, 'ar-XB']] : [])]) {   // (a layout in a test language: only with --languages, until the owner starts that work)
    const context = await browser.newContext(S), pg = await context.newPage(), errors = []; pg.on('pageerror', e => errors.push(e.message));
    await pg.goto(`${BASE}${PAGE}?hubtest=round,panel&seed=7&hubplayers=${n}${lang ? '&lang=' + lang : ''}`);
    await until(() => pg.evaluate(() => window.__ed && __ed.HUB.playing && !!__ed.ED.hero), 40000);
    if (S.hasTouch) await pg.evaluate(() => { __ed.CONTROL.touch = 'on'; __ed.applyControls(false); __ed.game.input.lastDevice = 'touch'; __ed.ED.hero.inv = 9; });
    await pg.evaluate(() => { __ed.UI.cardT = 0; }); await sleep(400);   // (the depth's card gone: it holds the corner's things where they always were)
    const look = () => pg.evaluate(() => {
      const box = e => { const r = e.getBoundingClientRect(); return { t: e.textContent.trim(), l: r.left, u: r.top, r: r.right, b: r.bottom }; }, meet = (a, b) => a.l < b.r - 1 && a.r > b.l + 1 && a.u < b.b - 1 && a.b > b.u + 1;
      const G = __ed.game.screen, rc = document.getElementById('screen').getBoundingClientRect(), k = G.S / G.dpr, F = __ed.UI.frame, M = __ed.hub.map(), pan = box(document.getElementById('hub-panel')), out = [];
      const map = { l: rc.left + (M[0] + F.l) * k + G.OX / G.dpr, u: rc.top + (M[1] + F.t) * k + G.OY / G.dpr }; map.r = map.l + M[2] * k; map.b = map.u + M[3] * k;
      const btn = [...document.querySelectorAll('.ed-touch button')].filter(b => b.offsetParent && getComputedStyle(b).visibility !== 'hidden').map(box);
      for (const b of btn) { if (meet(b, pan)) out.push(b.t + ' under the scores'); if (M[2] && !__ed.UI.modal && meet(b, map)) out.push(b.t + ' over the map'); if (b.r - b.l < 43.5 || b.b - b.u < 43.5) out.push(b.t + ' too small'); if (b.l < 0 || b.r > innerWidth) out.push(b.t + ' off the screen'); }
      if (M[2] && meet(map, pan)) out.push('the map under the scores'); if (map.l < 0 || map.b > innerHeight) out.push('the map off the screen');
      return { out, buttons: btn.length, map: !!M[2], left: pan.l < 1 };
    });
    const a = await look(); let t = null;
    if (S.hasTouch) {   // Bag opens under a tap, and Back (the bar's one button then) closes it
      const tap = async act => { const b = await pg.evaluate(act => { const e = document.querySelector(`.ed-touch-bar [data-act="${act}"]`), r = e && e.getBoundingClientRect(); return r && [r.left + r.width / 2, r.top + r.height / 2]; }, act); if (b) await pg.touchscreen.tap(b[0], b[1]); await sleep(350); };
      await tap('bag'); const open = await pg.evaluate(() => __ed.UI.isOpen('inventory')), over = await look(); await tap('pause'); t = { open, over: over.out, closed: !(await pg.evaluate(() => __ed.UI.modal)) };
    }
    seen.push(`${name} ${S.viewport.width}x${S.viewport.height}, ${n}: ${a.buttons} buttons${a.map ? '' : ', no small map'}`);
    if (a.out.length || (S.hasTouch && (!t.open || !t.closed || t.over.length || a.buttons < 4)) || a.left !== (lang === 'ar-XB') || errors.length) bad.push(JSON.stringify([name, S.viewport, n, a, t, errors.slice(0, 2)]));
    await context.close();
  }
  check(`the buttons and the small map clear of the scores and of each other, Bag and Back under a finger, at ${seen.length} sizes`, !bad.length, bad.length ? bad.join(' | ') : seen.join('; '));
}

async function controlled() {
  console.log('1. straight into the round; 2. the same start; 3. the countdown (seed 7, 2 copies)');
  const A = await host(7, 2), [f0, f1] = A.frames;
  check('the scripted hub readies both copies', A.ready);
  const s0 = await Promise.all(A.frames.map(f => ed(f, () => ({ scene: __ed.game.sceneName, mode: __ed.ED.mode, depth: __ed.ED.depth, hero: __ed.ED.hero && __ed.ED.hero.character, phase: __ed.HUB.phase, boot: window.__bootRows.slice(), errs: window.__errs.slice() }))));
  check('each copy opens straight into depth 1 of the round, the Wanderer, with no title', s0.every(s => s.scene === 'level' && s.mode === 'level' && s.depth === 1 && s.hero === 'wanderer' && s.phase === 'card'), JSON.stringify(s0.map(s => [s.scene, s.mode, s.depth, s.hero, s.phase])));
  const readies = await Promise.all([0, 1].map(i => A.posts(i)));
  check('each copy readied once, with no key pressed', readies.every(p => p.filter(m => m.type === 'ready').length === 1), readies.map(p => p.map(m => m.type).join(',')).join(' | '));
  check('no step of the boot held the round up (each copy measures a monster as the first of its kind comes)', s0.every(s => !s.boot.some(r => /^\s+\d/.test(r))), JSON.stringify(s0[0].boot.filter(r => /^\s+\d/.test(r))));
  const kit = await Promise.all(A.frames.map(f => ed(f, () => ({ pts: __ed.ED.hero.pts.skill, slots: __ed.ED.hero.slots.slice() }))));
  check('the hero\'s skill point is spent before the clock runs (slot 1 holds a skill), the same on both copies', kit.every(k => k.pts === 0 && !!k.slots[2]) && JSON.stringify(kit[0]) === JSON.stringify(kit[1]), JSON.stringify(kit));
  const fp = await Promise.all(A.frames.map(f => ed(f, () => __ed.ED.round.fp)));
  check('two copies of seed 7 build the same start (depth 1, its foes and drops, the hero)', fp[0] && fp[0] === fp[1], fp.join(' '));

  // 3. the countdown: on the card, then in the 3-2-1, presses and clicks move nothing; KeyD held through it moves him at GO
  const p0 = await hero(f0);
  for (const c of ['KeyD', 'KeyJ', 'Space', 'KeyT', 'Escape']) await key(f0, c);
  await click(f0); await played(f0, 2.5);   // (a hub's card lasts as long as it does: 52in1's harness holds it 10 s; 2.5 s of the copy's own steps)
  const p1 = await hero(f0);
  // in the 3-2-1, made by the copy itself in its own frames (a busy machine slows every call from here, and a slow one
  // pressed after GO): at its first frame of it, the depth's card read and the presses and a click made; .3 s of its
  // steps later (or just before GO) where he stands read, and KeyD held from there
  await ed(f0, () => { const S = window.__cd = {}, H = __ed.HUB, h = () => { const x = __ed.ED.hero; return { x: x.x, y: x.y, act: x.act && x.act.name, dodgeT: x.dodgeT }; };
    const tick = () => {
      if (S.r0 === undefined) { if (H.phase === 'countdown' && H.now < -1.5) { S.card = { t: +__ed.UI.cardT.toFixed(2), dur: __ed.UI.card && __ed.UI.card.dur, title: __ed.UI.card && __ed.UI.card.title, now: +H.now.toFixed(2) }; for (const c of ['KeyJ', 'Space', 'KeyW']) window.__press(c); window.__click(); S.r0 = __ed.game.real; } }
      else if (__ed.game.real >= S.r0 + .3 || H.now >= -.15) { S.p2 = h(); S.cd = { phase: H.phase, now: H.now, stepped: +(__ed.game.real - S.r0).toFixed(2) }; window.__press('KeyD', 'keydown'); return; }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick); });
  await A.tab.evaluate(() => host.release());
  const S3 = await until(() => ed(f0, () => window.__cd.p2 && window.__cd), 20000), card = S3 ? S3.card : {}, p2 = S3 ? S3.p2 : { x: NaN, y: NaN }, cd = S3 ? S3.cd : { phase: null, now: NaN };
  await until(() => ed(f0, () => __ed.HUB.now > .7), 10000); await played(f0, .2);   // (and .2 s more of his own steps, KeyD still held)
  const p3 = await hero(f0); await key(f0, 'KeyD', 'keyup');
  const still = (a, b) => Math.hypot(a.x - b.x, a.y - b.y) < .01 && !b.act && b.dodgeT <= 0;
  check('on the card, keys and a click leave the hero where he was', still(p0, p1), JSON.stringify([p0, p1]));
  check('in the 3-2-1, keys and a click leave him where he was', still(p0, p2) && cd.now < 0, JSON.stringify([p2, cd.phase, cd.now && cd.now.toFixed(2)]));
  check('KeyD held through the 3-2-1 moves him once it says GO', Math.hypot(p3.x - p0.x, p3.y - p0.y) > 4, `moved ${Math.hypot(p3.x - p0.x, p3.y - p0.y).toFixed(1)} px`);
  check('the depth\'s card waited whole through the hub\'s card: most of it is left in the 3-2-1', !!card.title && card.t > card.dur - .34 - (3 + card.now) - .5, JSON.stringify(card));

  // 2, each depth: copy 0 fights (its combat rolls drawn), then both go down to depth 2
  await ed(f0, () => __ed.bot(true)); await played(f0, 2); await ed(f0, () => __ed.bot(false));
  await ed(f0, () => { for (const m of __ed.ED.foes.filter(m => m.alive && !m.boss).slice(0, 4)) { m.spawnT = 0; __ed.dealDamage(m, { amount: 1e9, var: 0, crit: false, statusChance: 0, src: __ed.ED.hero }); } });   // (their loot rolls draw the combat stream)
  await played(f0, .3);
  const kills = await ed(f0, () => __ed.ED.round.kills);
  await Promise.all(A.frames.map(f => ed(f, () => __ed.descend(2))));
  const d2 = await Promise.all(A.frames.map(f => until(() => ed(f, () => __ed.ED.depth === 2 && __ed.ED.mode === 'level' && __ed.ED.round.fps[2]), 20000)));
  check('depth 2 is the same on both copies after one of them fought', d2[0] && d2[0] === d2[1] && kills > 0, `${d2.join(' ')} (copy 0 slew ${kills})`);

  // 4. a fall (copy 1, depth 2)
  console.log('4. a fall; 5. nothing leaves (copy 1)');
  // (halfway to his rise, 1.5 s on the wall clock as the rise is, read by the copy itself at its first frame past it: a
  // call from here a busy machine held up could come after the rise)
  const L = await ed(f1, () => { const h = __ed.ED.hero; h.inv = 0; h.potions = 1; __ed.dealDamage(h, { amount: 1e9, var: 0, crit: false, statusChance: 0 }); const t = performance.now(); window.__mid = null;
    const tick = () => { if (performance.now() - t < 1500) { requestAnimationFrame(tick); return; } window.__mid = { death: __ed.UI.isOpen('death'), dead: __ed.ED.hero.dead, modal: __ed.UI.modal, after: +((performance.now() - t) / 1000).toFixed(2) }; };
    requestAnimationFrame(tick); return { dead: h.dead, start: __ed.ED.L.start, t, max: h.maxPotions }; });
  const mid = (await until(() => ed(f1, () => window.__mid), 10000)) || {};
  const rose = await until(() => ed(f1, () => __ed.ED.hero.alive && !__ed.ED.hero.dead && { t: performance.now(), x: __ed.ED.hero.x, y: __ed.ED.hero.y, potions: __ed.ED.hero.potions, hp: __ed.ED.hero.hp / __ed.ED.hero.maxHp }), 15000, 20);
  const falls = await ed(f1, () => __ed.ED.round.falls);
  check('a fall opens no death panel, and the world runs on', L.dead && mid.dead === true && !mid.death && !mid.modal, JSON.stringify(mid));
  check('3 s later (the wall clock) he rises at the depth\'s entrance, one fall counted', !!rose && rose.t - L.t >= 2950 && Math.hypot(rose.x - L.start.x, rose.y - L.start.y) < 2 && falls === 1,
    rose ? `after ${((rose.t - L.t) / 1000).toFixed(2)} s at ${(Math.hypot(rose.x - L.start.x, rose.y - L.start.y)).toFixed(1)} px from the entrance, falls ${falls}` : 'he never rose');
  check('he rises with full life and the potions he had (a fall refills none)', !!rose && rose.hp === 1 && rose.potions === 1 && L.max > 1, JSON.stringify([rose && { hp: rose.hp, potions: rose.potions }, L.max]));

  // 5. nothing leaves the round (copy 1, in play); the touch bar turned on (headless Chromium has no coarse pointer)
  // (each press given its time on the copy's own clock: a press no frame read yet would open nothing whatever it did)
  await ed(f1, () => { __ed.CONTROL.touch = 'on'; __ed.applyControls(false); }); await played(f1, .15);
  await key(f1, 'Escape'); await played(f1, .15);
  await ed(f1, () => { dispatchEvent(new Event('blur')); Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange')); delete document.hidden; });
  await key(f1, 'KeyT'); await ed(f1, () => __ed.game.input.press('Act:pause')); await played(f1, .4); await ed(f1, () => __ed.game.input.release('Act:pause'));
  await ed(f1, () => __ed.saveGame()); await played(f1, 1.2);
  const left = await ed(f1, () => { const keys = []; for (let i = 0; i < localStorage.length; i++) keys.push(localStorage.key(i)); return { stack: __ed.UI.stack.map(s => s.id), portal: !!__ed.ED.L.portal, act: __ed.ED.hero.act && __ed.ED.hero.act.name, mode: __ed.ED.mode, scene: __ed.game.sceneName, saves: keys.filter(k => /^my3d2dge:ed:save/.test(k)), bar: [...document.querySelectorAll('.ed-touch-bar [data-act]')].map(b => b.dataset.act) }; });
  check('Escape, a lost focus, a hidden page, T and the touch Menu open nothing, and he stays in the round', !left.stack.length && !left.portal && left.act !== 'portal' && left.mode === 'level' && left.scene === 'level', JSON.stringify(left));
  check('the touch bar has the bag and the map, and no Menu or Portal', left.bar.includes('bag') && left.bar.includes('map') && !left.bar.includes('pause') && !left.bar.includes('portal'), JSON.stringify(left.bar));
  check('nothing is saved (the storage is the hub\'s, and stays empty of saves)', !left.saves.length, left.saves.join(', '));

  // 6. the finish (copy 0): depth 5, the King slain
  console.log('6. the finish (copy 0)');
  await ed(f0, () => __ed.descend(5));
  await until(() => ed(f0, () => __ed.ED.depth === 5 && __ed.ED.mode === 'level' && !!__ed.ED.boss), 20000);
  // a fall in his fight (the King woken, half his life taken, then the hero felled): he keeps his wounds
  await ed(f0, () => { const h = __ed.ED.hero, B = __ed.ED.boss; h.x = B.x - 60; h.y = B.y + 30; h.vx = h.vy = 0; h.inv = 1e9; __ed.game.cam.snap = true; });
  await until(() => ed(f0, () => !__ed.ED.boss.dormant && __ed.ED.boss.woke), 20000);
  await ed(f0, () => { const h = __ed.ED.hero, B = __ed.ED.boss; B.hp = B.maxHp * .5; h.inv = 0; __ed.dealDamage(h, { amount: 1e9, var: 0, crit: false, statusChance: 0, src: B }); });
  const kept = await until(() => ed(f0, () => __ed.ED.hero.alive && !__ed.ED.hero.dead && { B: +(__ed.ED.boss.hp / __ed.ED.boss.maxHp).toFixed(3), falls: __ed.ED.round.falls }), 15000, 50);
  check('a fall in the King\'s fight: he rises, and the King keeps his wounds', !!kept && kept.B <= .5 && kept.falls === 1, JSON.stringify(kept));
  await ed(f0, () => { const B = __ed.ED.boss; B.spawnT = 0; __ed.dealDamage(B, { amount: 1e12, var: 0, crit: false, statusChance: 0, src: __ed.ED.hero }); });
  const res = await until(async () => { const p = await A.posts(0); return p.some(m => m.type === 'result') && p; }, 15000);
  const r0 = res ? res.filter(m => m.type === 'result') : [];
  check('the King\'s fall sends one result: a time, the stats (one fall) and the awards (no Unbroken)', r0.length === 1 && r0[0].time > 0 && r0[0].stats && Object.keys(r0[0].stats).length === 4 && Object.values(r0[0].stats)[2] === 1 && Array.isArray(r0[0].awards) && r0[0].awards.length === 1, JSON.stringify(r0));
  const woke = await ed(f0, () => !!(__ed.ED.L.exit && __ed.ED.L.exit.open && __ed.ED.L.leaving));
  check('his waystone is awake at once, so the depth says nothing of it waking', woke);
  const h0 = await ed(f0, () => { const h = __ed.ED.hero, x = __ed.ED.L.exit; h.dodgeT = 0; return { dodges: h.dodges, exit: x && { x: x.x, y: x.y }, muted: __ed.game.audio.muted }; });
  await key(f0, 'Space'); await played(f0, .25);   // (each press given its time on the copy's own clock)
  const h1 = await ed(f0, () => ({ dodges: __ed.ED.hero.dodges, dodgeT: __ed.ED.hero.dodgeT }));
  check('after the result a press that acts in the world is dropped (Space dodges no more)', h1.dodges === h0.dodges && h1.dodgeT <= 0, JSON.stringify([h0.dodges, h1]));
  await key(f0, 'KeyM'); await played(f0, .15);
  const m1 = await ed(f0, () => __ed.game.audio.muted);
  await key(f0, 'KeyI'); await played(f0, .25);
  const bag = await ed(f0, () => __ed.UI.stack.map(s => s.id));
  await key(f0, 'Escape'); await played(f0, .25);
  const shut = await ed(f0, () => __ed.UI.stack.map(s => s.id));
  await key(f0, 'KeyM'); await played(f0, .15);
  check('after the result M still mutes, and I opens the bag and Escape closes it', m1 !== h0.muted && bag.includes('inventory') && !shut.length, JSON.stringify({ muted: [h0.muted, m1], bag, shut }));
  if (h0.exit) await ed(f0, x => { const h = __ed.ED.hero; h.x = x.x; h.y = x.y; h.vx = h.vy = 0; }, h0.exit);
  await played(f0, 2);
  const after = await ed(f0, () => ({ depth: __ed.ED.depth, scene: __ed.game.sceneName, prompt: __ed.UI.prompt, done: __ed.ED.round.done }));
  check('the King\'s waystone takes him nowhere once he finished', after.depth === 5 && after.scene === 'level' && after.done && !after.prompt, JSON.stringify(after));
  await f0.page().screenshot({ path: join(root, 'check-output/ed-hub-finish.png') }).catch(() => {});
  check('the scripted hub heard no client warning and no error', !A.warnings.length && !A.errors.length, [...A.warnings, ...A.errors].slice(0, 3).join(' | '));
  const issues = await A.tab.evaluate(() => host.issues());
  check('no protocol problems', !issues.length, JSON.stringify(issues).slice(0, 300));
  await A.close();

  // 2: seed 8, and offline, and outside a session
  const B = await host(8, 1), fp8 = await ed(B.frames[0], () => __ed.ED.round.fp); await B.close();
  check('seed 8 builds another start', fp8 && fp8 !== fp[0], `${fp8} against ${fp[0]}`);
  const ctx = await browser.newContext({ viewport: { width: 960, height: 600 } }), pg = await ctx.newPage(), perr = [];
  pg.on('pageerror', e => perr.push(e.message));
  await pg.goto(`${BASE}${PAGE}?hubtest=round&seed=7`);
  const off = await until(() => pg.evaluate(() => window.__ed && __ed.ED.round && __ed.ED.round.fp), 30000);
  check('?hubtest=round&seed=7 offline builds seed 7\'s start', off === fp[0], `${off} against ${fp[0]}`);
  const seen = await until(() => pg.evaluate(() => { const { HUB, ED, game } = __ed, h = ED.hero; if (!h || ED.mode !== 'level' || !(HUB.now < -.5)) return null; const p = game.view.p(h.x, h.y, 0), z = game.zoom || 1; return [Math.round(p[0] - game.cam.x), Math.round(p[1] - game.cam.y), Math.round(game.screen.W), Math.round(game.screen.H), z]; }), 8000);
  check('through the 3-2-1 the camera is on the hero', !!seen && Math.abs(seen[0] - seen[2] / 2) < seen[2] / 6 && Math.abs(seen[1] - seen[3] / 2) < seen[3] / 4, JSON.stringify(seen));
  // the way down is met by every racer three times and more: from the first step on the waystone to the first free step below it takes no step longer than it did before the leap (337 of 1/120 s; each theme's landing: tools/hands/descent.mjs)
  await until(() => pg.evaluate(() => __ed.HUB.now > .3), 15000);
  const way = await pg.evaluate(() => { const X = __ed, ED = X.ED, out = []; X.DEV.god = true; for (let k = 0; k < 3; k++) { const h = ED.hero, e = ED.L.exit, from = ED.depth; ED.foes.length = 0; e.open = true; h.act = null; Object.assign(h, { x: e.x, y: e.y, z: 0, vx: 0, vy: 0 }); let n = 0; while (n < 900 && !(ED.depth === from + 1 && ED.mode === 'level' && !ED.hero.act)) { X.game.advance(1 / 120); n++; } out.push([ED.depth, ED.L.theme.id, n]); } return out; });
  check('in a race the leap, the fall and the landing take no step longer than the cheer and the drop they stand for', way.length === 3 && way.every((w, k) => w[0] === k + 2 && w[2] > 200 && w[2] <= 337), JSON.stringify(way));
  await pg.goto(`${BASE}${PAGE}`);
  const plain = await until(() => pg.evaluate(() => window.__ed && __ed.game.sceneName === 'title' && { tag: __ed.ED.seedTag, round: __ed.ED.round, hub: __ed.HUB.active, client: !!window.AIHub, active: window.AIHub && AIHub.active, same: __ed.recipe(1, 1).seed === __ed.RNG('emberdeep:1:1').int(1, 2e9) }), 30000);
  check('outside a session the depth\'s seed is as before (emberdeep:1:1), no round, the client there and inactive', !!plain && plain.tag === '' && !plain.round && !plain.hub && plain.client && !plain.active && plain.same, JSON.stringify(plain));
  // the start of play, told to 52in1 (hub:play-start): once, when the player's hero is free to act; never on the title, in a clip, by the autopilot or in a round
  await pg.addInitScript(() => { window.__played = []; window.addEventListener('52in1:playing', e => { const X = window.__ed, h = X.ED.hero; window.__played.push({ mode: X.ED.mode, act: h.act ? h.act.name : null, z: Math.round(h.z || 0), detail: e.detail === undefined }); }); });
  const plays = () => pg.evaluate(() => window.__played), at = async (url, ready) => { await pg.goto('about:blank'); await pg.goto(`${BASE}${PAGE}${url}`); return until(() => pg.evaluate(ready), 40000); };
  await at('', () => window.__ed && __ed.game.sceneName === 'title'); await sleep(1500); const onTitle = await plays();
  await pg.evaluate(() => __ed.startGame(true)); await until(async () => (await plays()).length > 0, 15000); await sleep(600); const below = await plays();
  await pg.evaluate(() => __ed.goTown()); await until(() => pg.evaluate(() => __ed.ED.mode === 'town' && !__ed.ED.hero.act), 20000); await sleep(600); const inTown = await plays();
  check('the start of play is told once, as the new hero has landed in depth 1 and is free to act: not on the title, nor again in town', !onTitle.length && below.length === 1 && inTown.length === 1 && below[0].mode === 'level' && below[0].act === null && below[0].z === 0 && below[0].detail, JSON.stringify({ onTitle, below, inTown }));
  const none = [];
  for (const [url, ready] of [['?noui=1#scene/molten-throne', () => window.__ed && __ed.ED.staged && __ed.ED.staged.t > 2], ['?hubtest=round&seed=7', () => window.__ed && __ed.HUB.now > 1.5]]) { await at(url, ready); none.push((await plays()).length); }
  await at('#gallery', () => window.__ed && __ed.ED.mode === 'gallery'); await sleep(800); none.push((await plays()).length);
  check('and never in a clip, a round or the gallery', none.join() === '0,0,0', none.join());
  await pg.goto(`${BASE}/index.html`);
  const pf = await until(() => pg.evaluate(() => window.__ed && __ed.game.sceneName === 'title' && { client: typeof window.AIHub, active: !!window.AIHub && AIHub.active, hub: __ed.HUB.active, banner: document.documentElement.outerHTML.includes('aihub' + '-session ') }), 60000);
  check('the play file\'s Emberdeep finds the file\'s own client, inactive outside a round (E.Hub inert), and no second copy in its page (D250)', !!pf && pf.client === 'object' && !pf.active && !pf.hub && !pf.banner, JSON.stringify(pf));
  check('no page error outside the round', !perr.length, perr.slice(0, 3).join(' | '));
  await ctx.close();

  // 7 and 8: time-up and the end (seed 9, 1 copy)
  console.log('7. time-up; 8. the end');
  const C = await host(9, 1), [g] = C.frames;
  await C.tab.evaluate(() => host.release());
  await until(() => ed(g, () => __ed.HUB.now > 1.5), 8000);
  await ed(g, () => __ed.bot(true)); await played(g, 2.5);
  // the copy's frames, each when it began (since the epoch, as the hub's page reads it too): the time-up waits for the one
  // the page's one thread is in when it comes, however long a busy machine makes it. Past 250 ms the copy's own answer
  // (from the time-up reaching it to its result sent, on its clock) is held to the 50 ms all the same: a slow answer
  // lengthens the frame it sits in too, and is never the thread's
  await ed(g, () => { const F = window.__fr = [], f = () => { F.push(performance.timeOrigin + performance.now()); if (F.length < 3000) requestAnimationFrame(f); }; requestAnimationFrame(f); });
  await played(g, .2);
  const up = await C.tab.evaluate(async () => {
    const c = host.cells[0], n = c.posts.length, at = performance.now(); host.timeUp();
    for (let i = 0; i < 2000 && !c.posts.slice(n).some(m => m.type === 'result'); i++) await new Promise(r => setTimeout(r, 5));
    const m = c.posts.slice(n).find(m => m.type === 'result'); return m ? { after: m.at - at, from: performance.timeOrigin + at, to: performance.timeOrigin + m.at, time: m.time, score: m.score, stats: m.stats } : null;
  });
  const frameThen = up ? await ed(g, ([a, b]) => { const F = window.__fr; let most = 0; for (let i = 1; i < F.length; i++) if (F[i] > a && F[i - 1] < b) most = Math.max(most, F[i] - F[i - 1]); return most; }, [up.from, up.to]) : 0;
  if (up) { delete up.from; delete up.to; }
  const sc = await ed(g, () => ({ best: __ed.ED.round.best, timeUp: __ed.ED.round.timeUp, tu: window.__tu, tu0: window.__tu0 })), answer = sc.tu && sc.tu0 !== undefined ? sc.tu.at - sc.tu0 : Infinity;
  check('time-up: the score goes in the same task as the hub\'s time-up (no frame needed), as hubScore says, with no time', !!up && sc.tu && sc.tu.reported === true && up.time === undefined && up.score === sc.tu.score && up.stats,
    JSON.stringify([up, sc]));
  check('time-up: the hub hears it within 50 ms of calling it (250 with the copy drawing: one page, one thread)', !!up && (up.after <= 250 || (answer <= 50 && up.after <= frameThen * 3 + 50)),
    up ? `${up.after.toFixed(1)} ms (the copy's own answer ${answer.toFixed(1)} ms, its longest frame then ${frameThen.toFixed(0)} ms)` : 'no result');
  check('time-up: the round is over for this copy (its banner)', sc.timeUp);
  await g.page().screenshot({ path: join(root, 'check-output/ed-hub-timeup.png') }).catch(() => {});
  const over = await until(() => ed(g, () => __ed.HUB.phase === 'over'), 8000);
  const e0 = await ed(g, () => ({ time: __ed.game.time, muted: __ed.game.audio.muted })), n0 = (await C.posts(0)).length;
  await sleep(1000);
  const e1 = await ed(g, () => ({ time: __ed.game.time })), n1 = (await C.posts(0)).length;
  check('the end: nothing sent after it, the sound muted, the loop stopped', !!over && n1 === n0 && e0.muted && e1.time === e0.time, JSON.stringify({ over: !!over, posts: [n0, n1], e0, e1 }));
  check('no client warning, no error in the time-up round', !C.warnings.length && !C.errors.length, [...C.warnings, ...C.errors].slice(0, 3).join(' | '));
  await C.close();
}

// ---------- 9. the ghost race (Part D): two copies of seed 11 in ghost, and ?hubtest=echo's ghost of each character ----------
async function ghosts() {
  console.log('9. the ghost race (seed 11, 2 copies in ghost)');
  const A = await host(11, 2, PAGE, 'ghost'), [fa, fb] = A.frames;
  check('the scripted hub readies both copies of a ghost race', A.ready);
  await A.tab.evaluate(() => host.release());
  await until(() => ed(fa, () => __ed.HUB.now > .3), 8000);
  const g0 = await until(() => ed(fa, () => { const g = __ed.hub.ghosts(); return g.length === 1 && Object.assign({}, g[0], { gh: undefined, own: __ed.ED.hero.rig.constructor.name, depth: __ed.ED.depth }); }), 3000);
  check('A draws B\'s hero as a ghost on depth 1, his own body, named and coloured as the hub says', !!g0 && g0.id === 1 && g0.character === 'wanderer' && g0.body === g0.own && g0.name === 'Blue Otter' && g0.a === '1' && g0.fade === 1, JSON.stringify(g0));
  const drawn = await Promise.all([fa, fb].map(f => ed(f, () => {
    const got = [], h = __ed.ED.hero; AIHub.drawnTo((...a) => got.push(a));
    try { __ed.game.advance(0, { draw: true }); } finally { AIHub.drawnTo(null); }
    const g = __ed.hub.ghosts()[0];
    return { got, want: [[__ed.HUB.me, h.x, h.y, h.z || 0], g && [g.id, g.x, g.y, g.z || 0]] };
  })));
  check('the harness hears each copy\'s own place and its ghost\'s, once apiece in world coordinates', drawn.every(({ got, want }) => JSON.stringify(got) === JSON.stringify(want)), JSON.stringify(drawn));
  // B walks (each way in turn, so a wall stops him for part of it at most); A records where its ghost of him is drawn,
  // frame by frame, in pixels of the game's picture (world units at the view's zoom: A's camera may drift as it settles)
  // (steadily: from .45 s of his own steps after each key goes down, his turn done, to its key's release or a wall; a turn
  // itself moves him faster for a moment, each axis reaching for its speed on its own). Each walk is 1.1 s of his steps.
  // A's frame is judged by the moment of B's walk it shows: the time on the hub's clock where his own path passes nearest
  // the ghost (A draws him a little behind his frames, and further behind when they come late)
  // B's own hero is recorded the same way on B's screen: two copies share one page's thread here, so each draws 30
  // frames a second or so, and a frame's steps cover the frame before it: B himself moves up to a half again faster
  // from one frame to the next there, his frames reach A in bunches, and A's ghost of him eases out what they say late:
  // it may move a pixel more than he does in a frame, never stand still while he walks
  // A machine busy with other work starves the two pages: a walk whose frames reached A too late to draw him by (his
  // ghost drawn from outside the frames A's Track held then: at the oldest of them, a second behind the newest, or past
  // the newest, carried on and held), or that A or B drew fewer than 3 frames of, says nothing of the ghost and is never
  // counted: the four ways are walked again (four rounds at most) until each has a walk that counts and A has drawn more
  // than 30 frames of steady walking
  const rec = () => { window.__gt = []; __ed.BUS.on('draw', e => { if (!window.__gt) return; const A = __ed.HUB.me === 0, G = A && __ed.hub.ghosts()[0], g = A ? G && G.drawn : __ed.ED.hero, tr = A && __ed.HUB.track(1);
    if (g) window.__gt.push([performance.now(), g.x, g.y, g.z || 0, e.r.view.zoom || 1, A ? G.at : __ed.HUB.now, A ? (tr && tr.last ? tr.last.t : null) : __ed.game.real, A && tr && tr.frames.length ? tr.frames[0].t : null]); }); };
  await ed(fa, rec); await ed(fb, rec);
  const b0 = await hero(fb), walks = [], GA = [], GB = [], KEYS = ['KeyD', 'KeyS', 'KeyA', 'KeyW'];
  // where his own path (B's frames: [.., hub time at 5]) passes nearest the ghost as A drew it (g: x, y at 1 and 2): the
  // moment of it A shows ({ t, off }), looked for among the times of the frames A's Track held then (from the oldest at 7
  // to the newest at 6, and the .2 s it carries on past it), else in the 1.5 s before A's clock (at 5)
  const shows = g => { let best = null; const [x, y] = [g[1], g[2]], lo = g[7] != null ? g[7] - .05 : g[5] - 1.5, hi = g[6] != null ? g[6] + .25 : g[5] + .05;
    for (let j = 1; j < GB.length; j++) { const p = GB[j - 1], q = GB[j]; if (q[5] < lo || p[5] > hi) continue;
      const vx = q[1] - p[1], vy = q[2] - p[2], L = vx * vx + vy * vy, u = L > 1e-9 ? Math.max(0, Math.min(1, ((x - p[1]) * vx + (y - p[2]) * vy) / L)) : 0, off = Math.hypot(p[1] + vx * u - x, p[2] + vy * u - y);
      if (!best || off < best.off - 1e-9) best = { t: p[5] + (q[5] - p[5]) * u, off }; }
    return best; };
  const motion = () => {
    for (const w of walks) {
      const f = GB.find(g => g[5] >= w.t0 && g[6] >= w.r0 + .45); w.a = f ? f[5] : Infinity; w.O = { frames: 0, still: 0, worst: 0 }; w.G = { frames: 0, still: 0, worst: 0 }; w.late = null;
      // (to where a wall stopped him, if one did before the key's release: from there he stands, on both screens, and A's
      // ghost of him with him, the moment it shows the one he got there)
      const F = GB.filter(g => g[5] >= w.a && g[5] <= w.t1), z = F.at(-1); let j = F.length - 1;
      while (j > 0 && Math.hypot(F[j - 1][1] - z[1], F[j - 1][2] - z[2], F[j - 1][3] - z[3]) < .05) j--;
      w.b = j < F.length - 1 ? F[Math.max(0, j - 1)][5] : w.t1;
    }
    const inWalk = (a, b) => walks.find(w => a >= w.a && b <= w.b), one = (S, d, dt, zoom) => { S.frames++; if (d < .05) S.still++; S.worst = Math.max(S.worst, d * zoom * (1 / 60) / Math.max(dt, 1 / 60)); };
    for (let i = 1; i < GB.length; i++) { const w = inWalk(GB[i - 1][5], GB[i][5]), dt = (GB[i][0] - GB[i - 1][0]) / 1000; if (w && dt > 0) one(w.O, Math.hypot(GB[i][1] - GB[i - 1][1], GB[i][2] - GB[i - 1][2], GB[i][3] - GB[i - 1][3]), dt, GB[i][4]); }
    let frames = 0, path = 0, prev = GA.length ? shows(GA[0]) : null;
    for (let i = 1; i < GA.length; i++) {
      const g = GA[i], dt = (g[0] - GA[i - 1][0]) / 1000, d = Math.hypot(g[1] - GA[i - 1][1], g[2] - GA[i - 1][2], g[3] - GA[i - 1][3]), s = shows(g), p = prev; prev = s;
      if (dt <= 0) continue;
      frames++; path += d;
      const w = p && s && inWalk(p.t, s.t); if (!w) continue;
      one(w.G, d, dt, g[4]);
      const held = g[7] != null && s.t < g[7] + .02, past = g[6] != null && s.t > g[6] + .05;
      if (!w.late && (held || past)) w.late = held ? `drawn at the oldest frame A kept, ${(g[6] - g[7]).toFixed(2)} s behind the newest` : `drawn past his newest frame, ${(g[5] - g[6]).toFixed(2)} s old`;
    }
    for (const w of walks) w.fed = !w.late && w.G.frames >= 3 && w.O.frames >= 3;
    const fed = walks.filter(w => w.fed), sum = (k, f) => fed.reduce((a, w) => f(a, w[k]), 0);
    const G = { frames, path, steady: sum('G', (a, S) => a + S.frames), still: sum('G', (a, S) => a + S.still), worst: sum('G', (a, S) => Math.max(a, S.worst)) };
    const O = { steady: sum('O', (a, S) => a + S.frames), still: sum('O', (a, S) => a + S.still), worst: sum('O', (a, S) => Math.max(a, S.worst)) };
    return { G, O, keys: new Set(fed.map(w => w.k)) };
  };
  // (each walk made by B's copy itself: the key down, 1.1 s of his steps, the key up, his clocks read as it goes)
  const walk = k => ed(fb, k => new Promise(res => {
    const g = __ed.game, H = __ed.HUB; window.__press(k, 'keydown'); const w = { t0: H.now, r0: g.real };
    const off = g.hook('input', () => { if (g.real >= w.r0 + 1.1) { off(); w.t1 = H.now; window.__press(k, 'keyup'); res(w); } });
  }), k);
  let M = null;
  for (let round = 1; round <= 4; round++) {   // (every round the four ways, so he comes back from the wall he reached)
    for (const k of KEYS) walks.push(Object.assign({ k, round }, await walk(k)));
    // A's ghost of him come to rest where he stopped (it shows all of the walks), then the frames both drew
    await until(async () => { const b = await hero(fb); return ed(fa, b => { const G = __ed.hub.ghosts()[0]; return !!G && Math.hypot(G.x - b.x, G.y - b.y) < 1; }, b); }, 10000, 50);
    await played(fa, .1);
    GA.push(...await ed(fa, () => window.__gt.splice(0))); GB.push(...await ed(fb, () => window.__gt.splice(0)));
    M = motion();
    if (M.keys.size === 4 && M.G.steady > 30) break;
  }
  const b1 = await hero(fb), { G, O } = M, again = walks.filter(w => !w.fed).map(w => `${w.k.slice(3)} in round ${w.round} (${w.late || `${w.G.frames} frames on A, ${w.O.frames} on B`})`);
  // (a busy machine draws a frame in fifty twice, and one a little late: neither is seen. A frame of his lost and jumped
  // over would be 6 px, a ghost that waits for each of his 30 a second would stand still every other frame)
  check('B\'s ghost on A moves on every frame and never jumps while B walks steadily (at most about 4 px a 60th of a second, or a pixel and a half more than B himself on his own screen; still on one frame in fifty at most)', M.keys.size === 4 && G.steady > 30 && G.path > 80 && G.still <= O.still + Math.ceil(G.steady / 50) && (G.worst <= 4 || G.worst <= O.worst + 1.5),
    `${G.frames} frames drawn (${G.steady} while he walked steadily, ${G.still} standing still; B himself ${O.still}), the most in a 60th of a second ${G.worst.toFixed(2)} px (B himself on his screen: ${O.worst.toFixed(2)}), ${G.path.toFixed(0)} world units walked (B: ${Math.hypot(b1.x - b0.x, b1.y - b0.y).toFixed(0)} from where he began)` +
    `; ${walks.length} walks${again.length ? `, ${again.length} starved and not counted: ${again.join(', ')}` : ''}${M.keys.size < 4 ? `; no walk fed ${KEYS.filter(k => !M.keys.has(k)).map(k => k.slice(3)).join(', ')} (the machine too busy: starved, not passed)` : ''}`);
  // B swings (his basic attack, his first skill, his second slot: a skill's own spec travels as its fields, the largest
  // frames), then the frames: about 30 a second, compact
  for (const [k, secs] of [['KeyJ', .6], ['Digit1', .9], ['KeyL', .8]]) { await key(fb, k); await played(fb, secs); }   // (each swing's time on B's own clock)
  const sends = await A.tab.evaluate(() => host.cells[1].posts.filter(m => m.type === 'send').map(m => ({ at: m.at, size: JSON.stringify(m.data && m.data.d).length, swing: !!(m.data && m.data.d && m.data.d.m !== undefined) })));
  const last = sends.filter(m => m.at >= sends.at(-1).at - 3000), rate = (last.length - 1) / ((last.at(-1).at - last[0].at) / 1000), big = Math.max(...sends.map(m => m.size)), mean = sends.reduce((a, m) => a + m.size, 0) / sends.length;
  const sw = sends.filter(m => m.swing), swBig = Math.max(0, ...sw.map(m => m.size)), walkBig = Math.max(0, ...sends.filter(m => !m.swing).map(m => m.size));
  check('B sends its hero about 30 times a second, each frame compact, mid-swing too (at most 600 B: well under the hub\'s 16 KB and a packet\'s 1,100 B)', rate >= 27 && rate <= 33 && sw.length >= 5 && big <= 600 && mean <= 200,
    `${rate.toFixed(1)} a second, ${mean.toFixed(0)} B on average, ${big} B at most; ${sw.length} frames mid-swing, the largest ${swBig} B (the others at most ${walkBig} B)`);
  // a frame B's body cannot take (another build's, or a page someone changed: here A's Humanoid throws on a field of it)
  // hides that ghost for a moment and never stops A's world; frames it can take bring the ghost back
  await ed(fa, () => { const H = My3D2dge.Humanoid.prototype, u = H.update; window.__huUpdate = u; H.update = function (dt, s) { if (s && s.boom === 1) throw new Error('a field no body here takes'); return u.apply(this, arguments); }; });
  await ed(fb, () => { const S = __ed.HUB, f0 = S.o.state; window.__state = f0; S.o.state = b => { const f = f0(b); return f && Object.assign(f, { boom: 1 }); }; });
  const w0 = await ed(fa, () => ({ t: __ed.ED.t, faults: __ed.hub.ghostStats().faults }));
  await played(fa, 1.2);   // (1.2 s of A's own steps: its world, ED.t, steps .8 s of it at least unless the ghost stopped it)
  const w1 = await ed(fa, () => ({ t: __ed.ED.t, faults: __ed.hub.ghostStats().faults, shown: __ed.hub.ghosts().length, errors: __ed.game.errors.length }));
  await ed(fb, () => { __ed.HUB.o.state = window.__state; });
  const w2 = await until(() => ed(fa, () => __ed.hub.ghosts().length === 1 && { faults: __ed.hub.ghostStats().faults }), 10000, 50);
  await ed(fa, () => { My3D2dge.Humanoid.prototype.update = window.__huUpdate; });
  check('a frame B\'s ghost cannot take hides it and never stops A\'s world (no error, the world steps on); good frames bring it back', w1.faults > w0.faults && w1.shown === 0 && w1.errors === 0 && w1.t - w0.t > .8 && !!w2,
    JSON.stringify({ faults: [w0.faults, w1.faults, w2 && w2.faults], shown: w1.shown, errors: w1.errors, stepped: +(w1.t - w0.t).toFixed(2), back: !!w2 }));
  // nothing in A's world is a ghost: nothing hits it, nothing it blocks
  const touch = await ed(fa, () => { const G = __ed.hub.ghosts(), ED = __ed.ED, all = ED.foes.concat(ED.allies, ED.corpses); return { ghosts: G.length, inWorld: G.filter(g => all.includes(g.gh) || all.some(u => u.rig === g.gh.rig)).length, allies: ED.allies.length }; });
  check('the ghost is no one in A\'s world (not in ED.foes, ED.allies or ED.corpses)', touch.ghosts === 1 && touch.inWorld === 0, JSON.stringify(touch));
  // B goes down to depth 2: A stops drawing him within a second, its chip says where he is. The second is the hub's
  // clock as the two copies read it, from B's first frame on depth 2 (his depth built first: his own work, however long
  // a busy machine makes it) to A's first frame without him. A that heard his frames late then (its Track's lag past
  // .4 s) or drew none for .25 s before it was starved, its measure no answer: B climbs back to depth 1 and goes down
  // again (twice at most), and a starved one is never a pass
  const d0 = await ed(fa, () => __ed.hub.ghostStats().draws), tries = [];
  await ed(fa, () => { __ed.BUS.on('draw', () => { const D = window.__desc; if (!D || D.gone) return; const tr = __ed.HUB.track(1); if (__ed.hub.ghosts().length) D.had = __ed.HUB.now; else D.gone = { t: __ed.HUB.now, lag: tr ? tr.lag : 0, since: __ed.HUB.now - D.had }; }); });
  await ed(fb, () => { __ed.BUS.on('draw', () => { if (window.__on2 === null && __ed.ED.depth === 2 && __ed.ED.mode === 'level') window.__on2 = __ed.HUB.now; }); });
  for (let i = 0; i < 3; i++) {
    if (i) {   // (back up to depth 1, drawn there again by A)
      await ed(fb, () => __ed.descend(1));
      await until(() => ed(fa, () => __ed.hub.ghosts().length === 1 && __ed.hub.ghosts()[0].a === '1'), 20000, 50);
    }
    await ed(fa, () => { window.__desc = { had: __ed.HUB.now, gone: null }; }); await ed(fb, () => { window.__on2 = null; });
    await ed(fb, () => __ed.descend(2));
    const on2 = await until(() => ed(fb, () => window.__on2), 20000, 20), gone = await until(() => ed(fa, () => window.__desc.gone), 10000, 20);
    const T = { on2, gone, after: on2 && gone ? gone.t - on2 : null }; T.starved = !!gone && T.after > 1 && (gone.lag > .4 || gone.since > .25); tries.push(T);
    if (!T.starved) break;
  }
  await ed(fa, () => { window.__desc = null; });
  await until(() => ed(fb, () => __ed.ED.depth === 2 && __ed.ED.mode === 'level'), 8000);
  await played(fa, .3);
  const d1 = await ed(fa, () => __ed.hub.ghostStats().draws); await played(fa, 1);   // (a second of A's own frames: none with a ghost on depth 1)
  const d2 = await ed(fa, () => ({ draws: __ed.hub.ghostStats().draws, his: (() => { const tr = __ed.HUB.track(1), L = tr && tr.last; return L && L.s.a; })() }));
  const D = tries.at(-1), say = T => T.after === null ? (T.on2 ? 'A still drew him 10 s after he reached depth 2' : 'he never reached depth 2')
    : `${T.after.toFixed(2)} s from his first frame on depth 2 to A's first without him (the hub's clock)${T.starved ? `: starved (A's lag ${T.gone.lag.toFixed(2)} s, no frame for ${T.gone.since.toFixed(2)} s), so again` : ''}`;
  check('B gone down to depth 2: A stops drawing him within a second of frames, and draws no ghost on depth 1 after', D.after !== null && D.after <= 1 && !D.starved && d2.draws === d1 && d2.his === '2',
    `${tries.map(say).join('; ')}; frames with a ghost ${d0} -> ${d1} -> ${d2.draws}; his newest frame's area ${JSON.stringify(d2.his)}`);
  await f0Shot(fa, 'ed-hub-ghost-chips');
  // A follows: B's ghost is there on depth 2 (both dropped in at its entrance); A's hero overlaps it and is not pushed
  await ed(fa, () => __ed.descend(2));
  const back = await until(() => ed(fa, () => __ed.ED.depth === 2 && __ed.ED.mode === 'level' && __ed.hub.ghosts().length === 1 && !__ed.ED.hero.act && __ed.ED.hero.z === 0 && __ed.hub.ghosts()[0]), 20000, 50);
  const p0 = await hero(fa); await played(fa, .6); const p1 = await hero(fa);   // (.6 s of A's own steps)
  const sp = await ed(fa, () => { const g = __ed.hub.ghosts()[0], h = __ed.ED.hero; return g && { a: g.a, apart: Math.hypot(g.x - h.x, g.y - h.y) }; });
  check('A on depth 2 draws B again; standing where B\'s ghost stands, A\'s hero is not pushed', !!back && !!sp && sp.a === '2' && Math.hypot(p1.x - p0.x, p1.y - p0.y) < .01, JSON.stringify({ sp, moved: Math.hypot(p1.x - p0.x, p1.y - p0.y) }));
  await f0Shot(fa, 'ed-hub-ghost-depth2');
  // B falls far from the entrance and rises there: A's ghost of him snaps from where he lay to the entrance (a rise is a
  // new place in his frames' area), never sliding across the depth
  await ed(fa, () => { window.__gt = null; window.__gr = []; __ed.BUS.on('draw', () => { const g = __ed.hub.ghosts()[0]; if (g && g.drawn) window.__gr.push([g.drawn.x, g.drawn.y, g.a]); }); });
  const fell = await ed(fb, () => { const ED = __ed.ED, h = ED.hero, S = ED.L.start, m = ED.foes.filter(m => m.alive).map(m => [m, Math.hypot(m.x - S.x, m.y - S.y)]).filter(([, d]) => d > 80).sort((a, b) => a[1] - b[1])[0];
    if (!m) return null; h.x = m[0].x; h.y = m[0].y; h.vx = h.vy = 0; h.inv = 0; __ed.dealDamage(h, { amount: 1e9, var: 0, crit: false, statusChance: 0 }); return { x: h.x, y: h.y, start: { x: S.x, y: S.y } }; });
  const risen = fell && await until(() => ed(fb, () => __ed.ED.hero.alive && !__ed.ED.hero.dead && __ed.ED.round.falls === 1), 15000, 50);
  // (until A draws him in his new place, however far behind its frames are, then .3 s more of A's own steps)
  if (risen) { await until(() => ed(fa, () => { const g = window.__gr; return g.length > 1 && g.at(-1)[2] !== g[0][2]; }), 10000, 50); await played(fa, .3); }
  const trail = await ed(fa, () => window.__gr.splice(0));
  const between = fell ? trail.filter(([x, y]) => { const A = fell, B = fell.start, L = Math.hypot(B.x - A.x, B.y - A.y), u = ((x - A.x) * (B.x - A.x) + (y - A.y) * (B.y - A.y)) / (L * L), off = Math.abs((x - A.x) * (B.y - A.y) - (y - A.y) * (B.x - A.x)) / L;
    return u > .1 && u < .9 && off < 10; }) : [];
  const areas = [...new Set(trail.map(t => t[2]))];
  check('B falls far off and rises at the entrance: A\'s ghost of him snaps there, never sliding across (each a new place in his area)', !!fell && !!risen && !between.length && areas.length >= 2 && areas.at(-1) !== areas[0],
    fell ? `he fell ${Math.hypot(fell.x - fell.start.x, fell.y - fell.start.y).toFixed(0)} from the entrance; areas ${areas.join(' -> ')}; ${trail.length} frames drawn, ${between.length} on the way between` : 'no foe far enough to fall beside');
  // B finishes (depth 5, the King slain): A's chip of him says so (✓), and his own chip too; A's says the depth it is on
  await ed(fb, () => __ed.descend(5));
  await until(() => ed(fb, () => __ed.ED.depth === 5 && __ed.ED.mode === 'level' && !!__ed.ED.boss), 20000);
  await ed(fb, () => { const B = __ed.ED.boss; B.spawnT = 0; __ed.dealDamage(B, { amount: 1e12, var: 0, crit: false, statusChance: 0, src: __ed.ED.hero }); });
  const done = await until(() => ed(fa, () => { const m = __ed.hub.marks(); return m[1] === '✓' && m; }), 10000, 50), mb = await ed(fb, () => __ed.hub.marks());
  check('B finished: A\'s chip of him says so (✓), B\'s own too; A\'s says its depth', !!done && done[0] === '▼2' && mb[1] === '✓', JSON.stringify({ A: done, B: mb }));
  await f0Shot(fa, 'ed-hub-ghost-done');
  check('the ghost round heard no client warning and no error, and the hub no protocol problem', !A.warnings.length && !A.errors.length && !(await A.tab.evaluate(() => host.issues())).length, [...A.warnings, ...A.errors].slice(0, 3).join(' | '));
  await A.close();

  // ?hubtest=echo outside a session: the hero's own frames a second behind, as each character's own body
  for (const c of ['wanderer', 'codex', 'dan']) {
    const ctx = await browser.newContext({ viewport: { width: 960, height: 600 } }), pg = await ctx.newPage(), perr = [];
    pg.on('pageerror', e => perr.push(e.message));
    await pg.goto(`${BASE}${PAGE}?hubtest=echo&character=${c}#depth-1`);
    await until(() => pg.evaluate(() => window.__ed && __ed.ED.mode === 'level' && __ed.ED.hero && !__ed.ED.hero.act), 30000);
    await pg.evaluate(() => { const h = __ed.ED.hero; h.x += 1; });
    await pg.keyboard.down('KeyD'); await played(pg, 1.2); await pg.keyboard.up('KeyD'); await played(pg, .4);   // (the echo runs on the world's clock: so does the walk)
    const e = await pg.evaluate(() => { const g = __ed.hub.ghosts()[0], h = __ed.ED.hero; return { hub: __ed.HUB.active, n: __ed.hub.ghosts().length, character: g && g.character, body: g && g.body, own: h.rig.constructor.name, behind: g ? +Math.hypot(g.x - h.x, g.y - h.y).toFixed(1) : null, drawn: !!(g && g.drawn), name: g && g.name, inWorld: g ? __ed.ED.foes.concat(__ed.ED.allies).includes(g.gh) : null }; });
    await pg.screenshot({ path: join(root, `check-output/ed-hub-echo-${c}.png`) }).catch(() => {});
    check(`?hubtest=echo (${c}): his ghost a second behind him, drawn as his own body, in no list of the world`, !e.hub && e.n === 1 && e.character === c && e.body === e.own && e.drawn && e.behind > 10 && !e.inWorld && !perr.length, JSON.stringify(e) + (perr.length ? ' ' + perr.slice(0, 2).join(' | ') : ''));
    // the ghost wears his moves (Part G, 24-moves.js): out of breath, the frame says so (g: [6]) and the ghost's head
    // comes down as his own did
    const stand = await pg.evaluate(() => { const g = __ed.hub.ghosts()[0]; return g && g.gh.rig.J.head[2]; });
    await pg.evaluate(() => { const h = __ed.ED.hero; h.dodges = 0; h.dodgeRe = 30; });
    await played(pg, 2.2);
    const p = await pg.evaluate(() => { const g = __ed.hub.ghosts()[0], h = __ed.ED.hero, f = __ed.hub.frame(); return { g: f && f.g, pant: !!h.rigState.pant, own: +h.rig.J.head[2].toFixed(2), ghost: g ? +g.gh.rig.J.head[2].toFixed(2) : null }; });
    await pg.evaluate(() => { const h = __ed.ED.hero; h.dodges = h.maxDodge; h.dodgeRe = 0; });
    check(`?hubtest=echo (${c}): his ghost wears his moves (out of breath: the frame's g [6], its head down as his)`, p.pant && Array.isArray(p.g) && p.g[0] === 6 && p.ghost !== null && Math.abs(p.ghost - p.own) < 2 && p.ghost < stand - 1.5, JSON.stringify(Object.assign({ stand: stand && +stand.toFixed(2) }, p)));
    // a keg in his hands (G-2): the frame's g [4, ...], his ghost a second behind holds it (its state's hold) and its
    // painting has the keg (24-moves.js MOV_paintHeld: the keg's own picture, opaque over most of its rectangle)
    await pg.evaluate(() => { __ed.ED.foes.splice(0); __ed.DEV.god = true; return __ed.MOV.stage('carry'); });
    const kg = await until(() => pg.evaluate(() => { const g = __ed.hub.ghosts()[0]; return !!(g && g.keg); }), 8000) && await pg.evaluate(() => {
      const g = __ed.hub.ghosts()[0], f = __ed.hub.frame(), h = __ed.ED.hero; let opaque = 0, n = 0;
      if (g && g.keg && g.cv) { const [x, y, w, hh] = g.keg, d = g.cv.getContext('2d').getImageData(x, y, w, hh).data; for (let i = 3; i < d.length; i += 4) { n++; if (d[i] > 0) opaque++; } }
      return { g: f && f.g, carry: !!(h.act && h.act.name === 'MOV_carry'), hold: !!(g && g.rs && g.rs.hold), keg: g && g.keg, share: n ? +(opaque / n).toFixed(2) : 0 };
    });
    check(`?hubtest=echo (${c}): a keg in his hands, his ghost carries it (the frame's g [4, ...], its state's hold, the keg painted in its hands)`, !!kg && kg.carry && Array.isArray(kg.g) && kg.g[0] === 4 && kg.hold && !!kg.keg && kg.share >= .3, JSON.stringify(kg));
    // swimming (G-3): water dug about him (the keg goes down on the floor he stood on last), the frame's g [1, stroke],
    // and a second on his ghost swims too, its hips down in the water as his
    await pg.evaluate(() => { const h = __ed.ED.hero, m = __ed.ED.L.map, cx = Math.floor(h.x / 16), cy = Math.floor(h.y / 16); window.__hip = __ed.hub.ghosts()[0].gh.rig.worldOffset(__ed.hub.ghosts()[0].gh.rig.J.hipC)[2]; for (let y = cy - 2; y <= cy + 2; y++) for (let x = cx - 2; x <= cx + 2; x++) if (m.walkable(x, y)) m.setFloor(x, y, 'deep', true); });
    const sw = await until(() => pg.evaluate(() => { const g = __ed.hub.ghosts()[0]; return !!(g && g.rs && g.rs.swim); }), 8000) && (await played(pg, .6), await pg.evaluate(() => {
      const g = __ed.hub.ghosts()[0], f = __ed.hub.frame(), h = __ed.ED.hero, z = r => +r.worldOffset(r.J.hipC)[2].toFixed(1);
      return { g: f && f.g, swim: !!(h.act && h.act.name === 'MOV_swim'), afloat: !!(g && g.rs && g.rs.afloat), room: !!(g && g.rs && Array.isArray(g.rs.room)), own: z(h.rig), ghost: g ? z(g.gh.rig) : null, stood: +window.__hip.toFixed(1) };
    }));
    check(`?hubtest=echo (${c}): he swims, and his ghost swims after him (the frame's g [1, ...], its state's swim, its hips down in the water)`, !!sw && sw.swim && Array.isArray(sw.g) && sw.g[0] === 1 && sw.afloat && sw.room && Math.abs(sw.ghost - sw.own) < 2 && sw.ghost < sw.stood - 2 && !perr.length, JSON.stringify(sw) + (perr.length ? ' ' + perr.slice(0, 2).join(' | ') : ''));
    await pg.screenshot({ path: join(root, `check-output/ed-hub-swim-${c}.png`) }).catch(() => {});
    // over the void (G-4, depth 3): he catches a lip and swings a rope, and his ghost does a second after him: the frame's
    // g [2, how high the lip is over his feet] and [3, the angle], its hands where his were, no shadow of its own rope's
    await pg.evaluate(() => __ed.descend(3)); await until(() => pg.evaluate(() => __ed.ED.depth === 3 && __ed.ED.hero && !__ed.ED.hero.act && __ed.ED.hero.z === 0 && __ed.ED.L.MOV), 30000); await played(pg, 1.2);
    const vo = await pg.evaluate(() => { __ed.ED.foes.splice(0); __ed.DEV.god = true; window.__v = { own: {}, ghost: {}, bad: 0 };
      __ed.BUS.on('draw', () => { const V = window.__v, h = __ed.ED.hero, g = __ed.hub.ghosts()[0], f = __ed.hub.frame(), a = h.act && h.act.name, grip = r => r.hand('L')[2] - (r.z || 0);
        if (a === 'MOV_hang' && h.act.part === 'hang' && h.act.t > .5) V.own.hang = [f.g, +grip(h.rig).toFixed(1)]; if (a === 'MOV_rope' && h.act.part === 'swing' && h.act.t > .5) V.own.swing = [f.g, +grip(h.rig).toFixed(1)];
        if (g && g.rs) { if (g.rs.hang && g.z < -8 && g.z <= (V.ghost.hang || [0, 0, 0])[2]) V.ghost.hang = [+g.rs.hangZ.toFixed(1), +grip(g.gh.rig).toFixed(1), +g.z.toFixed(1)]; if (g.rs.swing !== undefined) V.ghost.swing = [Math.max((V.ghost.swing || [-9])[0], g.rs.swing), +grip(g.gh.rig).toFixed(1), !__ed.ED.L.MOV.ropes.some(r => r.by && r.by !== h)]; } });
      return [__ed.MOV.stage('ledge')]; });
    await played(pg, 1.9); vo.push(await pg.evaluate(() => __ed.MOV.stage('rope'))); await until(() => pg.evaluate(() => !!(window.__v.ghost.swing && window.__v.ghost.swing[0] > .1)), 8000); const V = await pg.evaluate(() => window.__v);
    check(`?hubtest=echo (${c}): he hangs at a lip and swings a rope, his ghost after him (the frame's g [2, ...] and [3, ...], its hands at the lip and on the rope as his)`, vo.every(Boolean) && V.own.hang && V.own.hang[0][0] === 2 && V.own.swing && V.own.swing[0][0] === 3 && V.ghost.hang && Math.abs(V.ghost.hang[1] - V.own.hang[1]) < 2 && V.ghost.hang[2] < -15 && V.ghost.swing && V.ghost.swing[0] > .1 && Math.abs(V.ghost.swing[1] - V.own.swing[1]) < 3 && V.ghost.swing[2] && !perr.length, JSON.stringify([vo, V]) + (perr.length ? ' ' + perr.slice(0, 2).join(' | ') : ''));
    await pg.screenshot({ path: join(root, `check-output/ed-hub-void-${c}.png`) }).catch(() => {});
    await ctx.close();
  }
}
const f0Shot = (f, name) => f.page().screenshot({ path: join(root, `check-output/${name}.png`) }).catch(() => {});

// ---------- 10. moments (Part F): a round of three, two copies, step by step ----------
async function moments() {
  const IDS = ['molten-throne', 'brood-warrens', 'sundered-bridges'];
  console.log('10. moments (seed 5, 2 copies: ' + IDS.join(', ') + ')');
  const A = await host(5, 2, PAGE, 'moments', { query: '&moment=' + IDS.join(',') });
  check('the scripted hub readies both copies of the first moment', A.ready);
  const frames = async () => Promise.all((await A.tab.$$('iframe')).map(h => h.contentFrame()));
  const shot = (f, name) => A.tab.screenshot({ path: join(root, `check-output/${name}.png`) }).catch(() => {});   // (the hub's page: both copies side by side)
  const results = i => A.tab.evaluate(i => host.cells[i].posts.filter(m => m.type === 'result').map(m => ({ won: m.won, time: m.time, score: m.score, target: m.target, label: m.label })), i);
  const state = f => ed(f, () => { const c = __ed.ED.staged, h = __ed.ED.hero, R = __ed.ED.round; return { scene: __ed.game.sceneName, id: c && c.id, moment: c && c.moment, fp: c && c.fp, stand: !!(c && c.stands && c.stands.some(q => Math.abs(q.x - h.x) < .5 && Math.abs(q.y - h.y) < .5)), level: h.level, character: h.character, foes: __ed.ED.foes.length, boss: !!__ed.ED.boss, phase: __ed.HUB.phase, now: __ed.HUB.now, round: R && { moment: R.moment, done: R.done, won: R.won, at: R.at }, x: h.x, y: h.y, dead: h.dead, errs: window.__errs.slice() }; });
  // the Cinder King: the same set-up on both copies, readied with no key; the card and the 3-2-1 hold him
  let [fa, fb] = await frames(); let a = await state(fa), b = await state(fb);
  check('each copy opens straight into the Cinder King\'s moment (its scene, no title), the spec\'s hero (the Wanderer, level 7) on a vetted stand, the King alone', [a, b].every(s => s.scene === 'scene' && s.id === 'molten-throne' && s.moment && s.round.moment === 'molten-throne' && s.character === 'wanderer' && s.level === 7 && s.stand && s.foes === 1 && s.boss && s.phase === 'card'), JSON.stringify([a, b]));
  check('both copies set it up the same (seed 5)', a.fp && a.fp === b.fp, a.fp + ' ' + b.fp);
  for (const c of ['KeyD', 'KeyJ', 'Space']) await key(fa, c);
  await played(fa, .6); const a1 = await state(fa);   // (.6 s of its own steps)
  check('on the card, keys leave him where he was', Math.hypot(a1.x - a.x, a1.y - a.y) < .01, JSON.stringify([a.x, a.y, a1.x, a1.y]));
  await A.tab.evaluate(() => host.release());
  await until(() => ed(fa, () => __ed.HUB.phase === 'countdown' && __ed.HUB.now > -2.4), 8000);
  await shot(fa, 'ed-moment-cue');
  await until(() => ed(fa, () => __ed.HUB.now > .5), 6000);
  await shot(fa, 'ed-moment-go');
  // A falls: failed, at the hub's clock; he stays down. B slays the King: cleared. Its time is the hub's clock as A read
  // it between the blow (t0) and the first frame A drew with the result in (t1), and that frame within half a second of
  // A's own steps of the blow (ran: the steps its engine ran, each counted by game.hook('input'), of game.o.step: unscaled,
  // so the fall's slow motion slows game.real and never this): however late a busy machine let that frame come, never a
  // time it did not read, nor a result the game itself held back
  const t0 = await ed(fa, () => { const h = __ed.ED.hero, B = __ed.ED.boss, R = __ed.ED.round, g = __ed.game, at = { t0: __ed.HUB.now, t1: null, ran: 0 }; window.__fall = at;
    const off = g.hook('input', () => { at.ran += g.o.step; });
    __ed.BUS.on('draw', () => { if (at.t1 === null && R.done) { at.t1 = __ed.HUB.now; off(); } });
    h.inv = 0; __ed.dealDamage(h, { src: B, amount: h.hp * 20, var: 0, crit: false }); return at.t0; });
  await played(fa, 3.8); a = await state(fa);   // (B still fights: the moment goes on)
  const ra = await results(0), fall = await ed(fa, () => window.__fall), rt = ra[0] && ra[0].time / 1000;
  check('A\'s fall fails it: one result, won false, its time on the hub\'s clock', ra.length === 1 && ra[0].won === false && fall.t1 !== null && rt >= fall.t0 - .001 && rt <= fall.t1 + .001 && fall.ran <= .5,
    JSON.stringify({ results: ra, blow: +t0.toFixed(3), drawn: fall.t1 === null ? null : +fall.t1.toFixed(3), stepped: +fall.ran.toFixed(3) }));
  check('a fall in a moment rises no more, 3.8 s on (no death panel either)', a.dead && a.round.done && a.round.won === false && a.scene === 'scene' && !(await ed(fa, () => __ed.UI.stack.length)), JSON.stringify(a));
  await shot(fa, 'ed-moment-failed');
  await ed(fb, () => { const h = __ed.ED.hero, B = __ed.ED.boss; __ed.dealDamage(B, { src: h, amount: B.hp * 10, var: 0, crit: false }); });
  await until(() => ed(fb, () => __ed.ED.round.done), 10000);
  await shot(fb, 'ed-moment-done');
  const rb = await results(1);
  check('B slays the King: one result, won true', rb.length === 1 && rb[0].won === true && rb[0].time > 0, JSON.stringify(rb));
  check('the spent life of the boss is scored on both copies, the last point only for its death',
    ra[0]?.target === 100 && ra[0]?.score >= 0 && ra[0].score < 100 && rb[0]?.score === 100 && rb[0]?.target === 100 && !!rb[0].label && ra[0].label === rb[0].label, JSON.stringify({ ra, rb }));
  // the brood: loaded afresh, welcomed with its id; time-up with him standing clears a moment to survive
  await until(async () => { const f = await frames(); const s = await ed(f[0], () => __ed.ED.round && __ed.ED.round.moment).catch(() => null); return s === 'brood-warrens'; }, 20000, 200);
  [fa, fb] = await frames();
  await until(() => ed(fa, () => __ed.HUB.now > .5), 20000, 100);
  a = await state(fa); b = await state(fb);
  check('the next moment loads afresh on both copies, welcomed with its id (the brood), the same set-up, and starts once its cue is over', [a, b].every(s => s.id === 'brood-warrens' && s.round.moment === 'brood-warrens' && !s.round.done && s.phase === 'play') && a.fp === b.fp, JSON.stringify([a, b].map(s => [s.id, s.phase, s.fp])));
  await ed(fa, () => { __ed.ED.hero.inv = 1e9; }); await ed(fb, () => { __ed.ED.hero.inv = 1e9; });   // (standing through it)
  const p0 = await A.tab.evaluate(() => host.cells.map(c => c.posts.filter(m => m.type === 'result').length));
  await A.tab.evaluate(() => host.timeUpMoment());
  await until(() => A.tab.evaluate(n => host.cells.every((c, i) => c.posts.filter(m => m.type === 'result').length > n[i]), p0), 10000, 20);
  await shot(fa, 'ed-moment-survived');
  const rs = (await Promise.all(p0.map((_, i) => results(i)))).map((a, i) => a.slice(p0[i]));
  check('time-up: a moment to survive is cleared by a hero who stands (one result each, won true)', rs.every(r => r.length === 1 && r[0].won === true), JSON.stringify(rs));
  check('when the hub calls time early, both scores count the seconds actually survived against the full goal', rs.every(([r]) => r?.target === 30 && r.label && r.label === rs[0][0].label && r.score >= 0 && Math.abs(r.score - r.time / 1000) <= 1), JSON.stringify(rs));
  // the Sundered Bridges: A takes the waystone, B is still on his way at time-up (failed); once done a dodge is dropped
  await until(async () => { const f = await frames(); const s = await ed(f[0], () => __ed.ED.round && __ed.ED.round.moment).catch(() => null); return s === 'sundered-bridges'; }, 20000, 200);
  [fa, fb] = await frames();
  await until(() => ed(fa, () => __ed.HUB.now > .5), 20000, 100);
  await shot(fa, 'ed-moment-reach');
  const p1 = await A.tab.evaluate(() => host.cells.map(c => c.posts.filter(m => m.type === 'result').length));
  await ed(fa, () => { const h = __ed.ED.hero, e = __ed.ED.L.exit; h.x = e.x; h.y = e.y; h.vx = h.vy = 0; h.inv = 1e9; });
  await until(() => ed(fa, () => __ed.ED.round.done), 10000);   // (.7 s of its own steps on the waystone)
  const ar = await ed(fa, () => ({ won: __ed.ED.round.won, at: __ed.ED.round.at }));
  check('A on the waystone for 0.7 s clears a moment to reach', ar.won === true, JSON.stringify(ar));
  await sleep(300); await shot(fa, 'ed-moment-cleared');
  const d0 = await hero(fa); await key(fa, 'Space'); await played(fa, .3); const d1 = await hero(fa);   // (each press given its time on A's own clock)
  const m0 = await ed(fa, () => __ed.game.audio.muted); await key(fa, 'KeyM'); await played(fa, .15); const m1 = await ed(fa, () => __ed.game.audio.muted);
  check('once done a dodge is dropped and M still mutes', !(d1.dodgeT > d0.dodgeT) && d1.act !== 'dodge' && m1 !== m0, JSON.stringify({ d0, d1, m0, m1 }));
  await A.tab.evaluate(() => host.timeUpMoment());
  const over = await until(() => A.tab.evaluate(() => host.done), 15000, 50);
  const r2 = await A.tab.evaluate(n => host.cells.map((c, i) => c.posts.filter(m => m.type === 'result').slice(n[i]).map(m => m.won)), p1);
  check('time-up: B, still on his way, failed it (one result); A had cleared it before (one result)', r2[0].length === 1 && r2[0][0] === true && r2[1].length === 1 && r2[1][0] === false, JSON.stringify(r2));
  const rec = await A.tab.evaluate(() => host.record && { status: host.record.status, moments: (host.record.moments || []).map(m => m.id || m.moment), n: (host.record.moments || []).length });
  check('the round ends played, with its three moments', !!over && rec && rec.status === 'played' && rec.n === 3, JSON.stringify(rec));
  const issues = await A.tab.evaluate(() => host.issues()), errs = await Promise.all((await frames()).map(f => ed(f, () => window.__errs.slice()).catch(() => [])));
  check('no client warning, no error, no protocol problem in the round of moments', !A.warnings.length && !A.errors.length && !issues.length && errs.every(e => !e.length), JSON.stringify({ warnings: A.warnings.slice(0, 2), errors: A.errors.slice(0, 2), issues: issues.slice(0, 2), errs }));
  await A.close();
}

// ---------- 11. the card (Part K; 98-hub-card.js): through the scripted hub, the local round ----------
// (pads from window.__pads: a test fills it, as E's attract test does; a synthetic pointer is no active pointer, so the
// engine's setPointerCapture on its press would throw where a finger's never does: let go of that alone)
function padStub() {
  window.__pads = []; Object.defineProperty(navigator, 'getGamepads', { configurable: true, value: () => window.__pads });
  for (const k of ['setPointerCapture', 'releasePointerCapture']) { const f = Element.prototype[k]; Element.prototype[k] = function (id) { try { return f.call(this, id); } catch (e) { if (!e || e.name !== 'NotFoundError') throw e; } }; }
}
/** a phone's coarse pointer (the touch buttons on from the start, as Emberdeep's 'auto' has them), and each frame while
 *  the card or its hold is on: whether the copy is held, the card up, the touch buttons shown, the HUD hidden */
function holdWatch() {
  const mm = window.matchMedia.bind(window), off = () => {};
  window.matchMedia = q => /any-pointer:\s*coarse/.test(q) ? { matches: true, media: q, onchange: null, addEventListener: off, removeEventListener: off, addListener: off, removeListener: off, dispatchEvent: () => false } : mm(q);
  window.__holdLog = [];
  const step = () => { try { const e = window.__ed; if (e && e.hub && e.hub.card && e.HUB.phase === 'card') { const c = e.hub.card(); if (c.shown.hold !== null) window.__holdLog.push({ held: c.held, up: c.up, touch: !!document.querySelector('.ed-touch'), hide: e.UI.hideHud }); } } catch (err) { /* not booted yet */ }
    if (window.__holdLog.length < 2000) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
const CARD0 = { left: 10000, paused: false, starting: false, ready: [], asking: 0, asked: false };
const cardOf = f => ed(f, () => __ed.hub.card());
const answersOf = (A, i) => A.tab.evaluate(i => ({ took: host.cells[i].answers.map(a => a.what), sent: host.cells[i].posts.filter(m => m.type === 'answer').map(m => m.answer) }), i);
/** a key held 150 ms (E.Hub reads a key's edge as the game steps, as a player's press is: the harness's poke holds 120 ms) */
// seconds a copy may hold its HUD back for a card that never comes: the game lets go at the first frame after one, which on a
// busy machine can be two more in coming; a hold that never ends still fails (the waits give up at five)
const HELD = 4;
const hold = async (f, code, ms = 150) => { await key(f, code, 'keydown'); await sleep(ms); await key(f, code, 'keyup'); await sleep(100); };
/** a pad's button held 150 ms */
const padHold = async (f, b, ms = 150) => {
  const set = b => ed(f, b => { const B = Array.from({ length: 17 }, (_, i) => ({ pressed: i === b, value: i === b ? 1 : 0, touched: i === b })); window.__pads = [{ index: 0, id: 'test pad', connected: true, mapping: 'standard', axes: [0, 0, 0, 0], buttons: B, timestamp: performance.now() }]; }, b);
  await set(b); await sleep(ms); await set(-1); await sleep(100);
};
/** a pointer event on the canvas (client CSS px) */
const ptr = (f, type, o) => ed(f, ([type, o]) => { const c = document.getElementById('screen'); c.dispatchEvent(new PointerEvent(type, Object.assign({ bubbles: true, cancelable: true, button: 0, buttons: type === 'pointerup' ? 0 : 1, isPrimary: true }, o))); }, [type, o]);
const tapAt = async (f, at, id, type = 'touch', to = null) => {
  await ptr(f, 'pointerdown', { pointerId: id, pointerType: type, clientX: at[0], clientY: at[1] }); await sleep(60);
  if (to) { await ptr(f, 'pointermove', { pointerId: id, pointerType: type, clientX: to[0], clientY: to[1] }); await sleep(40); }
  await ptr(f, 'pointerup', { pointerId: id, pointerType: type, clientX: (to || at)[0], clientY: (to || at)[1] }); await sleep(250);
};
const buttonAt = (st, answer) => { const b = st.buttons.find(b => b.answer === answer); return b && [b.cx, b.cy]; };
/** what the card may not change: the hero's place, the zoom and view, the settings, the storage, the depth's start */
const roundSnap = f => ed(f, () => { const h = __ed.ED.hero, ls = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); ls[k] = localStorage.getItem(k); }
  return { x: +h.x.toFixed(3), y: +h.y.toFixed(3), z: +(h.z || 0).toFixed(3), zoom: __ed.game.zoom, view: __ed.game.baseView.id, yaw: __ed.game.yaw || 0, opt: JSON.stringify(__ed.OPT), ls: JSON.stringify(ls), fp: __ed.hub.fingerprint(), stack: __ed.UI.stack.length }; });

async function card() {
  console.log('11. the card (seed 13, 2 copies in parallel)');
  // how to win: each of the card's goal lines is its head tag, word for word, where the head has the tag (the card and the wall never drift)
  const linesOf = f => JSON.parse(readFileSync(join(root, 'src/emberdeep/' + f), 'utf8')).lines, LN = Object.assign(linesOf('98-hub-card.lines.json'), linesOf('98-net.lines.json')), HEAD = readFileSync(join(root, 'examples/emberdeep.html'), 'utf8').slice(0, 600000);
  const tag = k => (new RegExp('<meta name="' + k + '" content="([^"]*)">').exec(HEAD) || [])[1], plays = [...new Set((tag('hub:multiplayer') || '').split(',').map(m => (/^\s*shared-world ([a-z-]+)/.exec(m) || [])[1]).filter(Boolean))];
  const goals = [['lineup.goal.descent', 'hub:session-goal'], ['lineup.goal.challenges', 'hub:session-goal-moments'], ...plays.map(w => ['net.goal.' + w.replace(/-/g, '_'), 'hub:session-goal-' + w])];
  check(`the card's goal lines are the head's tags word for word (${goals.map(g => g[1]).join(', ')}), and it names each way a shared world is played`, plays.length >= 1 && goals.every(([id, k]) => LN[id] && LN[id] === tag(k)) && plays.every(w => LN['lineup.mode.' + w.replace(/-/g, '_')]), JSON.stringify(goals.map(([id, k]) => [id, LN[id], tag(k)])));
  const A = await host(13, 2, PAGE, 'parallel', { init: padStub }), [f0, f1] = A.frames;
  check('the scripted hub readies both copies (the hello says card: true)', A.ready && (await A.tab.evaluate(() => host.round.seats().every(s => s.caps && s.caps.card === true))));
  // (a) before any card event: nothing up; each copy held from its ready (the HUD and the touch buttons hidden, the world
  // dimmed: none flashes before the card) a second at most, then, no card come, as before (the HUD and the touch buttons
  // back: a round that gets none, a moment after the first, an older hub); an Enter answers nothing. Both copies on touch,
  // the touch buttons on (headless Chromium has no coarse pointer), so their buttons are laid out alike
  const a0 = await Promise.all(A.frames.map(f => ed(f, () => { __ed.CONTROL.touch = 'on'; __ed.applyControls(false); __ed.game.input.lastDevice = 'touch'; return { st: __ed.hub.card(), touch: !!document.querySelector('.ed-touch'), hide: __ed.UI.hideHud }; })));
  await hold(f0, 'Enter'); await sleep(200);
  const pre = await answersOf(A, 0);
  await until(async () => (await Promise.all(A.frames.map(cardOf))).every(s => s.shown.holdOff !== null), 5000, 50); await sleep(200);
  const a1 = await Promise.all(A.frames.map(f => ed(f, () => ({ st: __ed.hub.card(), touch: !!document.querySelector('.ed-touch'), hide: __ed.UI.hideHud }))));
  const heldFor = a1.map(c => c.st.shown.holdOff === null || c.st.shown.hold === null ? null : +(c.st.shown.holdOff - c.st.shown.hold).toFixed(2)), touch0 = a1[1].touch;
  check(`(a) before the first card event: no card on either copy; each held from its ready (the HUD hidden, the world dimmed${a0.some(c => c.st.held) ? ', the touch buttons hidden' : ''}) for about a second (${heldFor.join(', ')} s), then the HUD and the touch buttons back; an Enter answers nothing`,
    a0.every(c => !c.st.up && c.st.shown.cards === 0 && (!c.st.held || (c.hide && !c.touch))) && a1.every(c => !c.st.up && !c.st.held && c.st.shown.holdFrames > 0 && c.hide === false && c.touch) && heldFor.every(d => d !== null && d >= 1 && d < HELD) && !pre.took.length && !pre.sent.length,
    JSON.stringify({ a0: a0.map(c => ({ held: c.st.held, hide: c.hide, touch: c.touch })), a1: a1.map(c => ({ held: c.st.held, hide: c.hide, touch: c.touch, holdFrames: c.st.shown.holdFrames })), heldFor, pre }));
  // the first card to copy 0; a finger lands on copy 1 where READY will be, before its card
  const sent0 = await A.tab.evaluate(s => host.card(0, s), CARD0);
  const up0 = await until(async () => { const s = await cardOf(f0); return s.up && s.buttons.length === 2 && s; }, 3000, 30);
  const R = up0 && buttonAt(up0, 'ready');
  if (R) await ptr(f1, 'pointerdown', { pointerId: 21, pointerType: 'touch', clientX: R[0], clientY: R[1] });
  // (the time from the send to the card's event on copy 1, both read in the pages: the same clock, no polling in it)
  const sent1 = await A.tab.evaluate(s => { const at = performance.timeOrigin + performance.now(); return { at, n: host.cardAll(s) }; }, CARD0), n1 = sent1.n;
  const up1 = await until(async () => { const s = await cardOf(f1); return s.up && s; }, 3000, 20);
  const within = up1 ? Math.round(await ed(f1, () => performance.timeOrigin + __ed.hub.card().shown.first * 1000) - sent1.at) : null;
  await sleep(150);
  const b = await Promise.all(A.frames.map(f => ed(f, () => ({ st: __ed.hub.card(), hide: __ed.UI.hideHud, touch: !!document.querySelector('.ed-touch'), song: !!(__ed.game.audio.song && __ed.game.audio.song.src === __ed.REG.songs.title) }))));
  check(`(b) the first card event brings the card up on each copy (copy 1 ${within} ms after the send, at most 500): the HUD and the touch buttons hidden again, the title's song`, sent0 && n1 === 2 && !!up1 && within !== null && within <= 500 && touch0 && b.every(c => c.st.up && c.hide && !c.touch && c.st.shown.frames > 0 && c.song),
    JSON.stringify({ sent0, n1, within, touch0, copies: b.map(c => ({ up: c.st.up, hide: c.hide, touch: c.touch, frames: c.st.shown.frames, song: c.song })) }));
  if (R) await ptr(f1, 'pointerup', { pointerId: 21, pointerType: 'touch', clientX: R[0], clientY: R[1] }); await sleep(300);
  const early = await answersOf(A, 1);
  check('(d) a press made before the card and lifted on READY after it answers nothing', !!R && !early.took.length && !early.sent.length, JSON.stringify({ R, early }));
  // (c) the keys and the pads, copy 0: Enter, T, T again, Cross, Triangle (E.Hub's: one answer each, one post each)
  for (const k of ['Enter', 'KeyT', 'KeyT']) await hold(f0, k);
  await padHold(f0, 0); await padHold(f0, 3); await sleep(300);
  const c0 = await answersOf(A, 0);
  check('(c) Enter, T, T again, a pad\'s Cross and Triangle: ready, more, more, ready, more, one post each', c0.took.join() === 'ready,more,more,ready,more' && c0.sent.join() === c0.took.join(), JSON.stringify(c0));
  // (d) taps (copy 1, touch): READY, MORE TIME; a 20 px drag on READY nothing; a left click on READY
  const s1 = await cardOf(f1), RR = buttonAt(s1, 'ready'), MM = buttonAt(s1, 'more');
  await tapAt(f1, RR, 22); await tapAt(f1, MM, 23); await tapAt(f1, RR, 24, 'touch', [RR[0] + 20, RR[1]]);
  const mid = await answersOf(A, 1);
  await tapAt(f1, RR, 1, 'mouse');
  const d1 = await answersOf(A, 1), taps = (await cardOf(f1)).taps;
  check('(d) taps on copy 1: READY gives ready, MORE TIME more, a 20 px drag nothing, a left click on READY ready; one post each', mid.took.join() === 'ready,more' && d1.took.join() === 'ready,more,ready' && d1.sent.join() === d1.took.join() && taps === 3,
    JSON.stringify({ mid, d1, taps, buttons: s1.buttons }));
  // (e) each state as sent
  // (read once every copy has heard the event and drawn three frames of it, however long a busy machine takes)
  const show = async st => {
    const was = (await Promise.all(A.frames.map(cardOf))).map(c => c.shown.cards); await A.tab.evaluate(s => host.cardAll(s), st);
    const at = await until(async () => { const C = await Promise.all(A.frames.map(cardOf)); return C.every((c, i) => c.shown.cards > was[i]) && C.map(c => c.shown.frames); }, 10000, 20);
    await until(async () => (await Promise.all(A.frames.map(cardOf))).every((c, i) => !at || c.shown.frames >= at[i] + 3), 10000, 20); await sleep(150); return Promise.all(A.frames.map(cardOf));
  };
  const e1 = await show(Object.assign({}, CARD0, { left: 9000, ready: [0, 1] })), e2 = await show(Object.assign({}, CARD0, { left: null, paused: true, asking: 2, asked: true }));
  const e2b = await show(Object.assign({}, CARD0, { left: null, paused: true, asking: 1, asked: true })), e3 = await show(Object.assign({}, CARD0, { left: null, starting: true }));
  const e4 = await show(Object.assign({}, CARD0, { left: 8000, asking: 2, asked: true }));
  check('(e) each state shows as sent: both seats ready (READY dimmed: You\'re ready); paused (the bar held where it stood; under it how many asked, none where only this player did); starting (both buttons off); asked (Take it back, You asked)',
    e1.every(s => s.seats.every(q => q.ready) && s.says.ready === 'lineup.button.readied' && s.says.time === 'lineup.starts_in') && e2.every(s => s.paused && s.left === null && s.says.time === 'lineup.paused' && s.says.ask === 'lineup.asking' && s.layout.bar < .95)
    && e2b.every(s => s.says.time === 'lineup.paused' && !s.says.ask) && e3.every(s => s.starting && s.says.time === 'lineup.starting' && s.seats.every(q => q.pose === 'ready') && s.buttons.length === 2 && s.buttons.every(q => q.off))
    && e4.every(s => s.asked && s.says.more === 'lineup.button.take_back' && s.says.ask === 'lineup.asked' && s.buttons.some(q => q.answer === 'more' && !q.off)),
    JSON.stringify([e1, e2, e2b, e3, e4].map(E => E.map(s => ({ says: s.says, bar: s.layout && s.layout.bar, off: s.buttons.map(q => q.off), ready: s.seats.map(q => q.ready + ':' + q.pose) })))));
  await A.tab.evaluate(s => host.cardAll(s), CARD0); await sleep(200);
  await f0.page().screenshot({ path: join(root, 'check-output/ed-hub-card.png') }).catch(() => {});
  // (f) nothing pressed on the card changes the round: every key, the pads, the wheel, a pinch (copy 0)
  const before = await Promise.all(A.frames.map(roundSnap));
  for (const k of ['Enter', 'KeyT', 'Space', 'KeyW', 'KeyD', 'KeyJ', 'Digit1', 'KeyQ', 'KeyE', 'KeyI', 'KeyK', 'KeyM', 'KeyH', 'KeyV', 'Equal', 'Minus', 'BracketLeft', 'Digit0', 'Tab', 'Escape']) await hold(f0, k, 130);
  for (const p of [0, 3, 1, 2, 9]) await padHold(f0, p, 130);
  for (const dy of [-100, -100, 100]) { await ed(f0, dy => document.getElementById('screen').dispatchEvent(new WheelEvent('wheel', { deltaY: dy, bubbles: true, cancelable: true })), dy); await sleep(200); }
  const pinch = (t, id, x) => ed(f0, ([t, id, x]) => { const c = document.getElementById('screen'), r = c.getBoundingClientRect(); c.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true, pointerId: id, pointerType: 'touch', isPrimary: id === 11, button: 0, buttons: t === 'pointerup' ? 0 : 1, clientX: r.x + r.width / 2 + x, clientY: r.y + r.height * .4 })); }, [t, id, x]);
  await pinch('pointerdown', 11, -20); await pinch('pointerdown', 12, 20);
  for (let k = 1; k <= 10; k++) { await pinch('pointermove', 11, -20 - 9 * k); await pinch('pointermove', 12, 20 + 9 * k); await sleep(40); }
  await pinch('pointerup', 11, -110); await pinch('pointerup', 12, 110); await sleep(500);
  const after = await Promise.all(A.frames.map(roundSnap)), same = (a, b) => ['x', 'y', 'z', 'zoom', 'view', 'yaw', 'opt', 'ls', 'fp', 'stack'].filter(k => a[k] !== b[k]);
  const changed = after.map((a, i) => same(before[i], a)), stillUp = (await cardOf(f0)).up;
  check('(f) nothing pressed on the card changes the round: every key, the pads, the wheel and a pinch leave the hero, the zoom, the view, the settings, the storage and the depth as they were (both copies\' fingerprints equal)',
    changed.every(c => !c.length) && after[0].fp === after[1].fp && stillUp, JSON.stringify({ changed, fp: after.map(a => a.fp), zoom: after.map(a => a.zoom), stillUp }));
  // (g) a frame of the card draws on no Math.random and adds no particle, its bodies built afresh too
  const g = await ed(f0, () => {
    const was = Math.random, add = __ed.game.particles.add, E = My3D2dge, cv = E.ctx2d(E.mkCanvas(320, 180)); let err = null;
    Math.random = () => { throw new Error('Math.random on the card'); }; __ed.game.particles.add = () => { throw new Error('a particle on the card'); };
    try { for (let i = 0; i < 120; i++) __ed.hub.cardFrame(cv, 320, 180, { fresh: i === 0 }); } catch (e) { err = e.message; } finally { Math.random = was; __ed.game.particles.add = add; }
    return { err, faults: __ed.hub.card().faults };
  });
  check('(g) 120 frames of the card (its bodies built afresh in the first) draw on no Math.random and add no particle', !g.err && !g.faults, JSON.stringify(g));
  // (h) the start: the card goes, the HUD as it was, the touch buttons back, the depth's card in the 3-2-1
  await A.tab.evaluate(() => host.release());
  const h = await until(() => ed(f0, () => __ed.HUB.phase === 'countdown' && __ed.HUB.now < -1.5 && { st: __ed.hub.card(), hide: __ed.UI.hideHud, card: __ed.UI.card && __ed.UI.card.title, cardT: __ed.UI.cardT, dur: __ed.UI.card && __ed.UI.card.dur, now: __ed.HUB.now }), 6000, 30);
  const h1 = await until(() => ed(f1, () => __ed.HUB.phase !== 'card' && { up: __ed.hub.card().up, hide: __ed.UI.hideHud, touch: !!document.querySelector('.ed-touch') }), 6000, 30);
  check('(h) at start the card goes: the HUD as it was, the touch buttons back, the depth\'s card shown whole in the 3-2-1', !!h && !h.st.up && h.hide === false && !!h.card && h.cardT > h.dur - .34 - (3 + h.now) - .5 && h.st.shown.start !== null && !!h1 && !h1.up && h1.hide === false && h1.touch,
    JSON.stringify({ h, h1 }));
  const fA = await until(() => ed(f0, () => __ed.HUB.now > .3), 6000);
  check('the card round heard no client warning and no error, and the hub no protocol problem; no card fault', !!fA && !A.warnings.length && !A.errors.length && !(await A.tab.evaluate(() => host.issues())).length && !(await cardOf(f0)).faults && !(await cardOf(f1)).faults,
    [...A.warnings, ...A.errors].slice(0, 3).join(' | ') + JSON.stringify(await A.tab.evaluate(() => host.issues())));
  await A.close();

  // (a') on a phone (the touch buttons on from the start): while each copy is held before its first card, its touch
  // buttons hide with the HUD (from the step after the one the hold began on), and come back with it after its second
  const V = await host(17, 2, PAGE, 'parallel', { init: holdWatch }), [v0] = V.frames;
  await until(async () => (await Promise.all(V.frames.map(cardOf))).every(s => s.shown.holdOff !== null), 5000, 50); await sleep(300);
  const logs = await Promise.all(V.frames.map(f => ed(f, () => window.__holdLog.slice()))), held = logs.map(L => L.filter(q => q.held && !q.up));
  const back = await Promise.all(V.frames.map(f => ed(f, () => ({ touch: !!document.querySelector('.ed-touch'), hide: __ed.UI.hideHud }))));
  check(`(a') on a phone, each copy held before its first card (${held.map(h => h.length).join(', ')} frames) hides its touch buttons with the HUD, and both are back after`,
    held.some(h => h.some(q => !q.touch && q.hide)) && held.every(h => h.slice(1).every(q => !q.touch && q.hide)) && back.every(a => a.touch && a.hide === false),
    JSON.stringify({ held: held.map(h => h.slice(0, 4).concat(h.length > 4 ? ['...'] : [])), back }));
  // (h') a round voided on the card: the HUD put back
  await V.tab.evaluate(s => host.cardAll(s), CARD0); await until(() => ed(v0, () => __ed.hub.card().up), 3000, 30);
  await V.tab.evaluate(() => host.leave(1)); await sleep(300); await V.tab.evaluate(() => host.round.abort('skipped'));
  const vd = await until(() => ed(v0, () => __ed.HUB.phase === 'over' && { up: __ed.hub.card().up, hide: __ed.UI.hideHud, ended: __ed.HUB.ended }), 4000, 30);
  check('(h\') a round voided on the card (the other copy gone, the round ended): the card goes and the HUD is put back', !!vd && !vd.up && vd.hide === false && !V.errors.length, JSON.stringify(vd));
  await V.close();

  // (i) moments: the first moment's card, its goal the moment's own (its count filled); moment 2 has none (the hub's cue is over it)
  {
    const M = await host(19, 2, PAGE, 'moments', { query: '&moment=powder-vaults,brood-warrens,sundered-bridges', init: holdWatch });
    await M.tab.evaluate(s => host.cardAll(s), CARD0);
    const m1 = await until(async () => { const C = await Promise.all(M.frames.map(cardOf)); return C.every(c => c.up && c.says.time) && C; }, 4000, 30);
    const g1 = await ed(M.frames[0], () => [__ed.hub.momentGoal('powder-vaults'), __ed.HUB.moment, __ed.UI.hideHud, __ed.game.sceneName]); await sleep(300); await f0Shot(M.frames[0], 'ed-hub-card-moment');
    check('(i) moments: moment 1\'s card on both copies: the round\'s goal and the moment\'s own under it, its count filled', !!m1 && m1.every(c => c.says.goal === 2 && c.says.goals[1].includes(g1[0]) && /6/.test(g1[0]) && (c.says.kind === undefined || c.says.kind === 'lineup.mode.moments') && !c.faults) && g1[1] === 'powder-vaults' && g1[2] === true, JSON.stringify({ m1: m1 && m1.map(c => c.says), g1 }));
    await M.tab.evaluate(() => host.release());
    await until(() => M.tab.evaluate(() => host.status && host.status.phase === 'playing'), 15000, 100);
    await until(() => ed(M.frames[0], () => __ed.HUB.now > .2), 8000); const hud1 = await ed(M.frames[0], () => __ed.UI.hideHud);
    await M.tab.evaluate(() => host.timeUpMoment());
    const step = await until(() => M.tab.evaluate(() => host.status && host.status.step === 1 && host.ready()), 30000, 100);
    const F2 = await Promise.all((await M.tab.$$('iframe')).map(x => x.contentFrame()));
    await M.tab.evaluate(() => host.release());
    let seen = false; for (let k = 0; k < 60; k++) { const u = await Promise.all(F2.map(f => ed(f, () => __ed.hub.card().up).catch(() => false))); seen = seen || u.some(Boolean); if (await ed(F2[0], () => __ed.HUB.now > 0).catch(() => false)) break; await sleep(150); }
    // (its hold, the HUD hidden from its ready, let go within about a second of frames with no card, or at the start: the HUD under the hub's cue as before)
    const h2 = await Promise.all(F2.map(f => ed(f, () => ({ shown: __ed.hub.card().shown, hide: __ed.UI.hideHud, touch: !!document.querySelector('.ed-touch') })).catch(() => null))), heldFor2 = h2.map(h => h && h.shown.hold !== null && h.shown.holdOff !== null ? +(h.shown.holdOff - h.shown.hold).toFixed(2) : null);
    check(`(i) moment 2 has no card through its cue and 3-2-1 (the hub sends none after the first), its HUD and touch buttons back within about a second of its ready (${heldFor2.join(', ')} s)`, hud1 === false && !!step && !seen && h2.every(h => h && h.shown.cards === 0 && h.shown.frames === 0 && h.hide === false && h.touch) && heldFor2.every(d => d !== null && d < HELD) && !M.errors.length && !M.warnings.length, JSON.stringify({ hud1, step, seen, h2, errors: M.errors.slice(0, 2) }));
    await M.close();
  }
  // (j) a shared world, co-op: each seat lines up as the hero its player plays, the same on every copy; the co-op goal and E
  // to raise a friend; a seat left on the card keeps its place and its hero; a server's copy draws no card and answers nothing.
  // Copy 2 gets no card (as an older hub): it starts the same world as the two that had theirs
  {
    const S = await host(23, 3, PAGE, 'shared-world', { query: '&how=co-op&scenario=server', viewport: { width: 1280, height: 1290 } }), fs = S.frames[3];
    const sent = await S.tab.evaluate(s => [0, 1, 3].map(i => host.card(i, s)), CARD0);
    const ups = await until(async () => { const C = await Promise.all(S.frames.slice(0, 2).map(cardOf)); return C.every(c => c.up && c.seats.every(q => q.pose)) && C; }, 4000, 30); await sleep(300); await f0Shot(S.frames[0], 'ed-hub-card-coop');
    const who = await Promise.all(S.frames.map(f => ed(f, () => __ed.ED.heroes.map(h => [h.pid, h.character]).sort((a, b) => a[0] - b[0]).map(q => q.join(':')).join())));
    check(`(j) co-op: each seat on the card is the hero its player plays, the same on every copy and the host's (${who[0]}); its goal and E to raise a friend`, !!ups && new Set(who).size === 1 && ups.every((c, i) => c.seats.map(q => q.id + ':' + q.character).join() === who[0] && new Set(c.seats.map(q => q.character)).size === 3 && c.seats.filter(q => q.me).map(q => q.id).join() === String(i) && c.says.howto === 'net.howto.co_op' && c.says.goals[0] === tag('hub:session-goal-co-op') && !c.faults),
      JSON.stringify({ ups: ups && ups.map(c => ({ says: c.says, seats: c.seats.map(q => [q.id, q.character, q.me]) })), who }));
    await hold(fs, 'Enter'); await hold(fs, 'KeyT'); await sleep(200);
    const sv = await ed(fs, () => ({ st: __ed.hub.card(), hide: __ed.UI.hideHud })), ans = await answersOf(S, 3);
    check('(j) its server: its card event draws nothing, Enter and T answer nothing, the HUD untouched', sent.every(Boolean) && sv.st.server && sv.st.shown.frames === 0 && sv.st.shown.holdFrames === 0 && !sv.st.up && !sv.hide && !ans.sent.length, JSON.stringify({ sent, sv, ans }));
    await S.tab.evaluate(() => host.leave(1)); await sleep(700);
    const gone = await cardOf(S.frames[0]), q1 = gone.seats.find(q => q.id === 1) || {};
    check('(j) a player who leaves on the card: his seat keeps its place and its hero, kneeling, the others as they were', gone.up && gone.seats.length === 3 && q1.left && q1.pose === 'kneel' && q1.character === (who[0].split(',')[1] || '').slice(2) && !gone.faults, JSON.stringify(gone.seats));
    await S.tab.evaluate(() => host.release());
    const left = [S.frames[0], S.frames[2], fs], go = await until(async () => { const R = await Promise.all(left.map(f => ed(f, () => __ed.HUB.now > .3 && { print: __ed.net.X.place && __ed.net.X.place.print, hide: __ed.UI.hideHud, up: __ed.hub.card().up, n: __ed.ED.heroes.length, epoch: __ed.net.epoch }))); return R.every(Boolean) && R; }, 12000, 60);
    check('(j) at start the card is gone, and the copy that had a card, the one that had none and the server play one world', !!go && go.every(g => !g.up && !g.hide && g.n === 2 && g.epoch === 1) && new Set(go.map(g => g.print)).size === 1 && !S.errors.length && !S.warnings.length && !(await S.tab.evaluate(() => host.issues())).filter(i => i.key !== 'p1').length, JSON.stringify({ go, errors: S.errors.slice(0, 2), warnings: S.warnings.slice(0, 2), issues: await S.tab.evaluate(() => host.issues()) }));
    await S.close();
  }

  // (j') a shared world, versus: every seat the trial Wanderer, its goal, "E use" as in the race; the start's 3-2-1 the hub's
  {
    const S = await host(24, 2, PAGE, 'shared-world', { query: '&how=versus', viewport: { width: 1280, height: 860 } });
    await S.tab.evaluate(s => [0, 1].map(i => host.card(i, s)), CARD0);
    const ups = await until(async () => { const C = await Promise.all(S.frames.map(cardOf)); return C.every(c => c.up && c.seats.every(q => q.pose)) && C; }, 4000, 30); await sleep(300); await f0Shot(S.frames[0], 'ed-hub-card-versus');
    const at = await Promise.all(S.frames.map(f => ed(f, () => ({ mode: __ed.ED.mode, hide: __ed.UI.hideHud, song: __ed.hub.card().shown.hold !== null }))));
    check('(j) versus: every seat on the card the trial Wanderer, its goal, no line of its own for the use key; the Proving Grounds held and bare behind it', !!ups && ups.every((c, i) => c.seats.length === 2 && c.seats.every(q => q.character === 'wanderer') && c.seats.filter(q => q.me).map(q => q.id).join() === String(i) && c.says.goals[0] === tag('hub:session-goal-versus') && c.says.howto !== 'net.howto.co_op' && !c.faults) && at.every(a => a.mode === 'proving' && a.hide && a.song),
      JSON.stringify({ ups: ups && ups.map(c => ({ says: c.says, seats: c.seats.map(q => [q.id, q.character, q.me]) })), at }));
    await S.tab.evaluate(() => host.release());
    const go = await until(async () => { const C = await Promise.all(S.frames.map(f => ed(f, () => __ed.HUB.now > .5 && { hide: __ed.UI.hideHud, up: __ed.hub.card().up, vs: !!(__ed.party && __ed.party.PTY.vs) }))); return C.every(Boolean) && C; }, 9000, 50);
    check('(j) versus: at GO the card is gone and the HUD back on both copies', !!go && go.every(c => !c.hide && !c.up && c.vs) && !S.errors.length && !S.warnings.length, JSON.stringify({ go, errors: S.errors.slice(0, 2), warnings: S.warnings.slice(0, 2) }));
    await S.close();
  }
  // (k) the local round: ?hubtest=round,card&hubplayers=3, served directly
  const ctx = await browser.newContext({ viewport: { width: 960, height: 600 } }), pg = await ctx.newPage(), perr = [], warn = [];
  pg.on('pageerror', e => perr.push(e.message)); pg.on('console', m => { if (m.text().startsWith('[AIHub]') || /98-hub-card/.test(m.text())) warn.push(m.text()); });
  await pg.goto(`${BASE}${PAGE}?hubtest=round,card&hubplayers=3&seed=1`);
  await until(() => pg.evaluate(() => window.__ed && __ed.hub.card().up), 40000, 50);
  const seen = []; let last = '';
  for (let k = 0; k < 90; k++) {
    const s = await pg.evaluate(() => { const c = __ed.hub.card(); return { t: +(performance.now() / 1000 - c.shown.first).toFixed(2), ready: c.ready.join(), starting: c.starting }; });
    if (s.ready !== last) { seen.push(s); last = s.ready; }
    if (s.ready === '1,2') break; await sleep(80);
  }
  await pg.keyboard.down('Enter'); await sleep(150); await pg.keyboard.up('Enter');
  const go = await until(() => pg.evaluate(() => __ed.HUB.phase === 'countdown' && { up: __ed.hub.card().up, hide: __ed.UI.hideHud, song: (() => { const A = __ed.game.audio, m = __ed.ED.L.theme.music || 'deep', want = __ed.REG.songs[m] || My3D2dge.songs[m]; return !!(A.song && A.song.src === want); })() }), 4000, 30);
  const one = seen.find(s => s.ready === '1'), two = seen.find(s => s.ready === '1,2');
  check('(k) the local round: the stand-ins ready at 3 s and 5 s; Enter, then the start, the card gone and the depth\'s song', !!one && Math.abs(one.t - 3) <= .35 && !!two && Math.abs(two.t - 5) <= .35 && !!go && !go.up && go.hide === false && go.song,
    JSON.stringify({ seen, go }));
  for (const [q, want] of [['?moment=sundered-bridges&hubtest=round,card&hubplayers=2&seed=2', { mode: 'moments', chars: 'wanderer,wanderer', goal: 2 }], ['?hubtest=round,world,card&hubplayers=4&seed=3', { mode: 'shared-world', chars: 'wanderer,codex,dan,wanderer', goal: 1 }]]) {
    await pg.goto(`${BASE}${PAGE}${q}`);
    const c = await until(() => pg.evaluate(() => { const c = window.__ed && __ed.hub.card(); return c && c.up && c.ready.includes(1) && c; }), 40000, 50), own = c && await pg.evaluate(() => __ed.ED.hero.character);
    await pg.keyboard.down('Enter'); await sleep(150); await pg.keyboard.up('Enter');
    const g = await until(() => pg.evaluate(() => __ed.HUB.phase === 'play' && { up: __ed.hub.card().up, hide: __ed.UI.hideHud }), 12000, 30);
    check(`(k) ${q}: its card offline, a seat's hero each, then its start`, !!c && c.mode === want.mode && c.seats.map(s => s.character || own).join() === want.chars && c.says.goal === want.goal && !c.faults && !!g && !g.up && g.hide === false, JSON.stringify({ seats: c && c.seats, says: c && c.says, g }));
  }
  check('(l) no client warning, no card warning and no page error in the local rounds', !perr.length && !warn.length, [...perr, ...warn].slice(0, 3).join(' | '));
  await ctx.close();
}

// ---------- --card-shots: the card to read by eye ----------
async function cardShots() {
  const out = join(root, 'check-output/ed-hub/card'); mkdirSync(out, { recursive: true });
  const SH = { '960x600': { viewport: { width: 960, height: 600 } }, '640x360': { viewport: { width: 640, height: 360 } }, '1600x900': { viewport: { width: 1600, height: 900 } },
    '390x844': { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true }, '844x390': { viewport: { width: 844, height: 390 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true },
    '667x375': { viewport: { width: 667, height: 375 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true }, '1920x1080': { viewport: { width: 1920, height: 1080 } }, '1366x768': { viewport: { width: 1366, height: 768 } } };
  const runs = [], WORLD = '?hubtest=round,world,card', MOMENT = '?moment=powder-vaults&hubtest=round,card';
  for (const n of [1, 2, 3, 4]) for (const sh of ['960x600', '640x360', '1600x900', '390x844', '844x390', '667x375']) runs.push({ lang: 'en', n, sh });
  for (const n of [2, 4]) runs.push({ lang: 'en', n, sh: '960x600', pad: true });
  for (const lang of ['en-XA', 'zh-XC', 'ar-XB']) for (const n of [1, 2, 4]) for (const sh of ['960x600', '390x844', '844x390', '667x375']) runs.push({ lang, n, sh });
  for (const lang of ['zh-XC', 'ar-XB']) runs.push({ lang, n: 4, sh: '960x600', pad: true }, { lang, n: 4, sh: '1366x768' }, { lang, n: 4, sh: '1920x1080', pad: true });
  for (const sh of ['960x600', '390x844', '844x390', '667x375']) runs.push({ lang: 'en', n: 2, sh, q: MOMENT, kind: 'moment' });
  for (const n of [2, 3, 4]) for (const sh of ['960x600', '640x360', '390x844', '844x390', '667x375', '1920x1080']) runs.push({ lang: 'en', n, sh, q: WORLD, kind: 'coop' });
  runs.push({ lang: 'en', n: 4, sh: '960x600', q: WORLD, kind: 'coop', pad: true }); for (const lang of ['en-XA', 'zh-XC', 'ar-XB']) for (const sh of ['960x600', '390x844', '667x375']) runs.push({ lang, n: 4, sh, q: WORLD, kind: 'coop' });
  for (const [n, sh] of [[2, '960x600'], [4, '960x600'], [4, '390x844'], [4, '844x390'], [4, '667x375'], [4, '1920x1080']]) runs.push({ lang: 'en', n, sh, q: WORLD + '&hubplay=versus', kind: 'versus' });
  console.log(`--card-shots: ${runs.length} from the local round, and the scripted hub's grids, into ${out}`);
  for (const R of runs) {
    const ctx = await browser.newContext(SH[R.sh]), pg = await ctx.newPage(), errs = [];
    pg.on('pageerror', e => errs.push(e.message)); pg.on('console', m => { if (m.type() === 'error' || /98-hub-card|\[AIHub\]/.test(m.text())) errs.push(m.text()); });
    const name = `${R.kind ? R.kind + '-' : ''}${R.n}p-${R.sh}-${R.lang}${R.pad ? '-pad' : ''}.png`; if (ONLY && !new RegExp(ONLY).test(name)) { await ctx.close(); continue; }
    try {
      await pg.goto(`${BASE}${PAGE}${R.q || '?hubtest=round,card'}&hubplayers=${R.n}&seed=1${R.lang === 'en' ? '' : '&lang=' + R.lang}`);
      await until(() => pg.evaluate(() => window.__ed && __ed.hub.card().up), 40000, 50);
      if (R.pad) await pg.evaluate(() => { __ed.game.input.lastDevice = 'gamepad'; });
      if (R.n === 1) { await sleep(700); await pg.keyboard.down('KeyT'); await sleep(150); await pg.keyboard.up('KeyT'); }   // (asking for more time: paused, the hero sits)
      if (R.n === 3) { await sleep(700); await pg.keyboard.down('Enter'); await sleep(150); await pg.keyboard.up('Enter'); }   // (this player ready)
      if (R.pad || R.n === 1 || R.n === 3) await pg.evaluate(dev => { if (dev) __ed.game.input.lastDevice = dev; }, R.pad ? 'gamepad' : SH[R.sh].hasTouch ? 'touch' : null);
      await until(() => pg.evaluate(() => { const c = __ed.hub.card(); return performance.now() / 1000 - c.shown.first >= 3.7; }), 8000, 40);
      const st = await pg.evaluate(() => __ed.hub.card());
      await pg.screenshot({ path: join(out, name) });
      const ok = st.up && !st.faults && !errs.length && !!st.layout && st.layout.over === 0, Ly = st.layout || {};
      check(`${name}: ${st.says.time}, ready [${st.ready.join(', ')}], poses ${st.seats.map(s => s.pose).join(' ')}, heroes ${Ly.sc}x (step ${Ly.step}), legend rows ${st.says.legend} of ${Ly.legendAll}, nothing under the buttons, buttons ${st.says.ready} / ${st.says.more}`, ok, [...errs.slice(0, 2), JSON.stringify(Ly)].join(' | '));
    } catch (e) { check(`${name}: could not be taken`, false, String(e.message || e).split('\n')[0]); }
    await ctx.close();
  }
  // the scripted hub's grids of 2 and 4, its names (Red Fox, Blue Otter, Green Heron, Gold Lynx), seat 1 ready
  for (const [n, mode, name] of [[2, 'parallel', 'host-2p'], [4, 'parallel', 'host-4p'], [4, 'shared-world', 'host-coop-4p']]) {
    if (ONLY && !new RegExp(ONLY).test(name)) continue;
    const A = await host(29, n, PAGE, mode, { viewport: { width: 1280, height: 860 }, query: mode === 'shared-world' ? '&how=co-op' : '' });
    await A.tab.evaluate(s => host.cardAll(s), Object.assign({}, CARD0, { left: 20000, ready: [1] })); await sleep(2500);
    await A.tab.screenshot({ path: join(out, name + '.png') });
    const st = await Promise.all(A.frames.map(cardOf));
    check(`${name}.png: every copy's card up, the hub's names (${st[0].seats.map(s => s.name).join(', ')})`, st.every(s => s.up && !s.faults) && !A.errors.length && !A.warnings.length, [...A.errors, ...A.warnings].slice(0, 2).join(' | '));
    await A.close();
  }
}

// ---------- --measure: the round's length with the autopilot, a virtual clock, seed by seed ----------
// (filmstrip's repeatable clock: time moves only as the test steps it, Math.random seeded, no sound, no controller, no GPU)
const repeatable = seed => {
  let rnd = seed >>> 0, now = 1000, id = 0;
  const due = new Map(), fixed = (obj, key, value) => Object.defineProperty(obj, key, { value, configurable: true, writable: true });
  Math.random = () => { rnd = (rnd + 0x6D2B79F5) >>> 0; let t = rnd; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  fixed(performance, 'now', () => now); Date.now = () => 1.7e12 + now;
  window.requestAnimationFrame = f => { due.set(++id, f); return id; }; window.cancelAnimationFrame = i => { due.delete(i); };
  fixed(navigator, 'getGamepads', () => []); fixed(navigator, 'gpu', undefined);
  window.AudioContext = window.webkitAudioContext = undefined;
  window.__vt = { frame(n = 1) { for (let i = 0; i < n; i++) { now += 1000 / 60; const run = [...due.values()]; due.clear(); for (const f of run) f(now); } }, step(ms) { now += ms; } };
};
async function measure() {
  const SEEDS = opt('seeds', '1,2,3,4,5').split(',').map(Number), CAP = +opt('cap', 1500), RUSH = args.includes('--rush'), out = [];
  const minutes = +(/<meta name="hub:session-minutes" content="([\d.]+)">/.exec(readFileSync(join(root, 'examples/emberdeep.html'), 'utf8')) || [])[1];
  console.log(`--measure: the autopilot's round${RUSH ? ', rushing (each waystone as soon as it is open)' : ''}, seeds ${SEEDS.join(', ')} (a virtual clock: wall seconds are the hub's, game seconds the world's)`);
  for (const seed of SEEDS) {
    const context = await browser.newContext({ viewport: { width: 960, height: 600 } });
    await context.addInitScript(repeatable, seed);
    const page = await context.newPage(), errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(`${BASE}${PAGE}?hubtest=round,bot&seed=${seed}`);
    // the boot and depth 1, frame by frame, to its ready; then the local round's start (.5 s later on the real clock),
    // with no frame meanwhile, so GO lands on the same frame every run
    let fp = null; for (let i = 0; i < 2000 && !fp; i++) fp = await page.evaluate(() => { window.__vt.frame(); return window.__ed && __ed.ED.round && __ed.ED.round.fp; });
    await until(() => page.evaluate(() => __ed.HUB.phase === 'countdown'), 5000, 20);
    const res = await page.evaluate(([CAP, RUSH]) => {
      const g = __ed.game, ED = __ed.ED, BUS = __ed.BUS, H = __ed.HUB, M = { enter: {}, falls: [] };
      BUS.on('levelStart', e => { M.enter[e.L.depth] = +H.now.toFixed(1); }); BUS.on('heroDie', () => M.falls.push(ED.depth));
      g.stop(); const steps = Math.round(CAP * 120);
      for (let i = 0; i < steps && !ED.round.done; i++) {
        window.__vt.step(1000 / 120); g.advance(1 / 120);
        const h = ED.hero, L0 = ED.L; if (RUSH && h && h.bot && L0 && L0.exit && L0.exit.open) h.bot.total = 1e9;   // (the autopilot leaves once alive foes <= total x .4)
      }
      const h = ED.hero; return { done: ED.round.done && !ED.round.timeUp, wall: +H.now.toFixed(1), at: +ED.round.at.toFixed(1), game: +ED.round.game.toFixed(1), falls: ED.round.falls, fallsAt: M.falls, kills: ED.round.kills, level: h.level, depth: ED.depth, enter: M.enter, reported: H.outcome, errors: g.errors.slice(0, 2).map(e => e.where + ': ' + e.message) };
    }, [CAP, RUSH]);
    res.seed = seed; res.fp = fp; res.pageErrors = errors.slice(0, 2); out.push(res);
    const mmss = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
    console.log(`  seed ${seed}: ${res.done ? 'the King falls at ' + mmss(res.at) + ` (${res.at} s; ${res.game} s of game time)` : `not done in ${CAP} s (depth ${res.depth})`}, level ${res.level}, ${res.kills} kills, ${res.falls} fall${res.falls === 1 ? '' : 's'}${res.falls ? ' (depth ' + res.fallsAt.join(', ') + ')' : ''}; depths entered at ${Object.entries(res.enter).map(([d, t]) => d + ': ' + t + ' s').join(', ')}${res.errors.length || errors.length ? '; ERRORS ' + JSON.stringify([res.errors, errors]) : ''}`);
    await context.close();
  }
  const times = out.filter(r => r.done).map(r => r.at).sort((a, b) => a - b), med = times.length ? times[Math.floor((times.length - 1) / 2)] / 2 + times[Math.ceil((times.length - 1) / 2)] / 2 : NaN;
  console.log(`\n  ${times.length} of ${out.length} beat the King; median ${(med / 60).toFixed(2)} min (${med.toFixed(0)} s), slowest ${times.length ? (times.at(-1) / 60).toFixed(2) : '-'} min`);
  console.log(`  hub:session-minutes by the rule (the median x 1.2, the hub's clock): ${(med * 1.2 / 60).toFixed(1)}; the head says ${minutes}, so the hub's limit is ${Math.min(15, minutes * 1.5)} min`);
  check('every seed\'s autopilot beats the King with no error', times.length === out.length && out.every(r => !r.errors.length && !r.pageErrors.length), JSON.stringify(out.map(r => [r.seed, r.done, r.errors, r.pageErrors])));
  check(`the slowest run fits the hub's limit (${Math.min(15, minutes * 1.5)} min)`, times.length && times.at(-1) <= Math.min(15, minutes * 1.5) * 60);
}

try { if (MEASURE) await measure(); else if (SHOTS) await cardShots(); else { const only = ROUND || GHOST || MOMENTS || CARD || CORNER; if (!only || ROUND) await controlled(); if (!only || GHOST) await ghosts(); if (!only || MOMENTS) await moments(); if (!only || CARD) await card(); if (!only || CORNER) await corner(); } }
catch (e) { problems.push('the test stopped: ' + (e.stack || e.message)); console.log('  FAIL the test stopped: ' + (e.stack || e.message).split('\n').slice(0, 4).join('\n')); }
finally { await browser.close(); server.close(); }
console.log(problems.length ? `\ned-hub-test: ${problems.length} FAILED in ${((Date.now() - t0) / 1000).toFixed(0)} s:\n  ` + problems.join('\n  ') : `\ned-hub-test: all checks passed in ${((Date.now() - t0) / 1000).toFixed(0)} s`);
process.exit(problems.length ? 1 : 0);
