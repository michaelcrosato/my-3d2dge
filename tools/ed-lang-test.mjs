// Emberdeep in the three test languages (B5 of git show c90d6af:docs/HANDOFF-52IN1.md; AI Hub Languages v1, "Testing with three test
// languages"; the engine makes them from the page's own lines: section 6b, docs/LANGUAGES.md). For each of ?lang=en-XA,
// zh-XC and ar-XB, at a laptop's size (1280 x 720), a phone held upright (390 x 844 at 3x, touch) and on its side (844 x
// 390) and a TV's (1920 x 1080: its small words are in the normal font), it walks Emberdeep's screens on one page: the boot
// screen, the title and its Language window, Settings (each page but the developer's Tools and Tuning; Controls' three), the
// character menu, Emberhold (arriving, its notices, a word with Pip, Cobb's, Harrow's and Seren's shops, each also with its
// counter in use: the gamble, an item on the anvil and on the altar, the powers to imprint; the stash, the waystone),
// depths 1, 3 and 5 (each level card; the Cinder King woken), the HUD with a level-up's notices, the bag and its
// legendary's tooltip (a finger's tap on a phone), in four places of its row, every page of the character sheet, the skills
// (and its page scrolled to its end), the passive tree, the pause menu, the death panel, the gallery (its skills, bosses and
// objects reels), and last the card before a 52in1 round (a local round of four, ?hubtest=round,card&hubplayers=4: the
// seats' names are the hub's, no lines; nothing of it run under its buttons) and a shared world's (its own goal and
// controls). Then, on a page of its own, the play file's title (play-title: index.html, whose home is Emberdeep's title
// with its longer menu: To check; with a save, its longest), where the page walked is examples/emberdeep.html
// and the play file is built (asked for anywhere else, --screens play-title fails). Two small phones on their side, for
// their tightest screens alone (SIZE_ONLY): 667 x 375 the titles and the cards, 640 x 360 the bag, its tooltip and the sheet.
// Beside the walk, on pages of their own (TOGETHER), playing together and 52in1's rounds: the PLAY TOGETHER lobby (alone, with
// a second player, four ready, versus), versus for two and four on one screen and split (the card under 3-2-1, the play, KO and
// BACK IN, the result), a party of two to four on one screen and split (the level card, the play, a friend fallen and raising
// him, player 1 down, the waystone's wait), a guest's pause and bag, the town's prompts over two heads, Controls' player page,
// a drop-in choosing his hero, a lost controller; the round's HUD (3-2-1, the play, the count to the rise, the last minute,
// the finish), a ghost race's names and marks, a shared world's co-op and versus, a moment's goal, progress, CLEARED and FAILED
// (one to blow up, one a boss), and the cards of a ghost race, of moments and of versus. These pages keep their own clock and
// seeded chance (&still=1: T.tick), so a run shows the same frames as the last, and their pads are the test's (HANDS).
// Each screen is saved as check-output/ed-lang/<lang>/<size>-<screen>.png, and what it found in
// check-output/ed-lang/report.json.
// It reads what each screen shows: every text the game draws in a frame (E.font.text and E.font.title: where it lands,
// the panel it is drawn in, the E.ui.box under it, the overlay pass or the world's; the rows E.font.wrap gives the game;
// each run of the device's font, its ink measured as fillText draws it) and every text of the page's HTML (Settings, the
// character and Language windows, the boot screen, the touch buttons), and holds it to its language:
//   every language  no page or game error; no {blank} or {key:action} left unfilled, no line's id shown in its place;
//                   no words past the screen, past the panel they are drawn in or past the box drawn round them (the
//                   last box drawn before it under where it starts, whose texts it is: every text between the two
//                   starts in that box too; a pixel clear of its border), nor an HTML text cut off at its box's side;
//                   no words partly under a box of their panel drawn after them or a control drawn after them (a
//                   title's button over its subtitle), or across the edge of one not their own (E.ui.box, and the
//                   overlay's solid px.rect: a bag's cells), or under a touch button; no line cut
//                   short with '..', no wrap with some rows drawn and not all, no level card without its rule: what
//                   en-XA's longer lines and zh-XC's taller ones find first. A window that scrolls (rect, clip) hides
//                   what is outside it. No two texts of the overlay (the HUD, the notices, a panel) over each other: rows
//                   a counted number of pixels apart, where the device's font needs lineHeight(), or two in one place (a
//                   text a filled box drawn after it hides, the HUD under a panel, is not seen and overlaps nothing); nor two headings
//                   side by side less than 2 pixels apart (the gap the game keeps between two keys' names: UI_keyFonts). No
//                   word of the HUD half under an open panel (UI_say leaves it out whole), or under a party's plate, or
//                   cut at the edge of its view of a split screen; nor, in a race's round, under 52in1's own scores over the
//                   corner (their stand-in, ?hubtest=round,panel: 98-hub.js hubPanel). On the title (both pages'): the
//                   logo's letters and their depth clear of the line under it, and on a touch screen every button at least
//                   44 CSS px each way (docs/CONTROLS-TOUCH.md rule 9)
//   en-XA  every word a line: bracketed, or a row of one (accented), but for B5's exemptions (the logo EMBERDEEP and the
//          version line, a language's own name in the Language window, Cobb's signpost and the EMBERHOLD painted by the
//          road (scenery, 56-town.js), the Tuning and Tools pages (not visited), the Gallery's Objects reel's shape ids and
//          its description, the asset store's own), numbers and their units, a pad's own button names and roman numerals,
//          and the boot screen's system check (E.diagnose's report: debug text, out of the lines; the steps under it count);
//          and no ']' cut off: every '[' drawn finds its ']' later in the screen's frames (a line cut short, or a box's
//          rows dropped, loses it), and every ']' its '[' (rows dropped from a line's start)
//   zh-XC  no '?' or U+FFFD where a line's letters are, no letter the device's fonts lack (an empty box: each letter drawn
//          is checked against the browser's missing-glyph box)
//   ar-XB  the page right to left (E.lang.dir, <html lang>); every run of the device's font drawn right to left; a box's
//          rows starting at its right edge (E.font.text's wrap and E.Dialog do; rows the game wraps with E.font.wrap and
//          then draws from the left do not); every open HTML window rtl and every text in the HTML running right to left;
//          no number or key turned round (a sign before its number, a count over a count, isolated keys side by side)
// At the end the distinct problems: one a text and a check, with the screens it showed on (the HUD's show on most).
// Usage: node tools/ed-lang-test.mjs [page.html] [--lang en-XA,zh-XC] [--size desktop,tv,upright,side] [--screens title,bag]
//        [--out check-output/ed-lang] [--dump]   (run node tools/build.mjs first; CHROMIUM_PATH picks a browser). --screens
//        reads those (the screens they stand on are walked; --screens play-title the play file's title alone); --dump
//        writes what each screen drew beside its screenshot (<screen>.json: the texts, boxes, rows, runs and HTML read);
//        --size takes any other size too, in CSS pixels (1920x1080; 640x360@3t: 3 device pixels each, touch).
//        Twelve to sixteen minutes for all (a size or a language alone, its share).
// The page is served from the repository on a local port, a fresh browser context for each language and size (its own
// storage: a new hero). Exit code 1 on a failure; each FAIL line names its screenshot.
import { chromium } from './browser.mjs';
import { createServer } from 'node:http';
import { readFileSync, writeFileSync, existsSync, statSync, mkdirSync } from 'node:fs';
import { join, dirname, extname, resolve, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { flips } from './lines.mjs';   // (what turns round right to left: a sign before its number, a count over a count, values side by side; ed-words --ids holds every line to it)

const root = join(dirname(fileURLToPath(import.meta.url)), '..'), T0 = Date.now();
const args = process.argv.slice(2), opt = (n, d) => { const i = args.indexOf('--' + n); return i >= 0 ? args[i + 1] : d; };
const VALUED = ['--lang', '--size', '--screens', '--out'], file = args.find((a, i) => !a.startsWith('--') && !VALUED.includes(args[i - 1])) || 'examples/emberdeep.html';
const LANGS = opt('lang', 'en-XA,zh-XC,ar-XB').split(','), OUT = resolve(opt('out', 'check-output/ed-lang')), ONLY = opt('screens', '') ? opt('screens').split(',') : null;
const SIZES = {
  desktop: { viewport: { width: 1280, height: 720 } },
  upright: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true },
  side: { viewport: { width: 844, height: 390 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true },
  tv: { viewport: { width: 1920, height: 1080 } },
  'side-small': { viewport: { width: 667, height: 375 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true },
  'side-low': { viewport: { width: 640, height: 360 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true }
};
const SIZE_ONLY = { 'side-small': ['title', 'play-title', 'card', 'card-coop', 'card-moments', 'card-versus'], 'side-low': ['bag', 'bag-tooltip', 'sheet'] };   // (a size for those screens alone: the title's, the card's and the bag's tightest fit)
const SIZE_IDS = opt('size', Object.keys(SIZES).join(',')).split(',');
for (const id of SIZE_IDS) { const m = /^(\d+)x(\d+)(?:@([\d.]+)(t?))?$/.exec(id); if (m) SIZES[id] = Object.assign({ viewport: { width: +m[1], height: +m[2] } }, m[3] ? { deviceScaleFactor: +m[3], isMobile: !!m[4], hasTouch: !!m[4] } : {}); }   // (a size asked for by its pixels)
const DUMP = args.includes('--dump');
if (!existsSync(resolve(file))) { console.error(`no ${file}: run node tools/build.mjs first`); process.exit(2); }

const failures = [], ok = m => console.log('  ok   ' + m), fail = m => { failures.push(m); console.log('  FAIL ' + m); };

/* ---------- the page, served ---------- */
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png' };
const server = createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname), f = join(root, path);
  if (path === '/favicon.ico') { res.writeHead(204); res.end(); return; }
  if (!f.startsWith(root) || !existsSync(f) || !statSync(f).isFile()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'content-type': TYPES[extname(f)] || 'application/octet-stream' }); res.end(readFileSync(f));
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const URL0 = `http://127.0.0.1:${server.address().port}/${relative(root, resolve(file)).split('\\').join('/')}`;
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--autoplay-policy=no-user-gesture-required'] });

/* ---------- in the page, before its scripts: what is drawn, where, and in what ---------- */
function instrument() {
  // the pages of playing together (&still=1: TOGETHER): the game's frames and its clock move only as the test steps them
  // (__LT.tick), Math.random seeded, so a fight stands where it was; stand-in controllers on every page (window.testPads)
  const STILL = /[?&]still=1/.test(location.search); window.testPads = []; Object.defineProperty(navigator, 'getGamepads', { value: () => window.testPads, configurable: true });
  let vt = 1000;
  if (STILL) {
    window.requestAnimationFrame = f => { const g = window.My3D2dge && window.My3D2dge.current; if (g && g._booting) setTimeout(() => f(performance.now()), 0); return 0; };
    Object.defineProperty(performance, 'now', { value: () => vt, configurable: true }); Date.now = () => 1.7e12 + vt; window.AudioContext = window.webkitAudioContext = undefined;
    let q = 1; Math.random = () => { q = (q + 0x6D2B79F5) >>> 0; let t = q; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }
  const L = window.__LT = { on: false, depth: 0, inText: 0, inBox: 0, seq: 0, ov: 0, og: 0, ogN: 0, panel: null, rec: null, frame: 0, ink: null, tc: new Map(), none: null };
  const RTL = /[\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFC]/;
  // a rectangle in the canvas's own pixels (the context's translation and scale applied: a HUD drawn inside a phone's safe frame)
  const rect = (g, x, y, w, h) => { let a = 1, d = 1, e = 0, f = 0; try { const m = g.getTransform(); a = m.a; d = m.d; e = m.e; f = m.f; } catch (err) { /* a stand-in context */ } return [e + x * a, f + y * d, w * a, h * d]; };
  // the window a context draws in: a rect() then clip() (a scroll view's, the skills page's), kept by save and restore.
  // What is drawn outside it is hidden (scrolled away, still there: a line's ']' there still closes its '['); what is
  // drawn across its edge shows the part inside
  const CL = new WeakMap(), cs = g => { let s = CL.get(g); if (!s) CL.set(g, s = { c: null, p: null, k: [] }); return s; };
  const isect = (a, b) => { const x = Math.max(a[0], b[0]), y = Math.max(a[1], b[1]); return [x, y, Math.min(a[0] + a[2], b[0] + b[2]) - x, Math.min(a[1] + a[3], b[1] + b[3]) - y]; };
  const seenIn = (g, R) => { const s = CL.get(g), c = s && s.c; if (!c) return { r: R, hidden: false }; const v = isect(R, c); return v[2] <= 0 || v[3] <= 0 ? { r: R, hidden: true } : { r: v, hidden: false, cut: v[2] < R[2] || v[3] < R[3] }; };
  for (const C of [window.CanvasRenderingContext2D, window.OffscreenCanvasRenderingContext2D].filter(Boolean)) {
    const P = C.prototype, sv = P.save, rs = P.restore, bp = P.beginPath, rc = P.rect, cl = P.clip;
    P.save = function () { const s = cs(this); s.k.push(s.c); return sv.apply(this, arguments); };
    P.restore = function () { const s = cs(this); if (s.k.length) s.c = s.k.pop(); return rs.apply(this, arguments); };
    P.beginPath = function () { cs(this).p = null; return bp.apply(this, arguments); };
    P.rect = function (x, y, w, h) { const s = cs(this); s.p = s.p === null ? rect(this, x, y, w, h) : false; return rc.apply(this, arguments); };
    P.clip = function () { const s = cs(this); if (s.p) s.c = s.c ? isect(s.c, s.p) : s.p; return cl.apply(this, arguments); };
  }
  // the canvas drawn on: the game's screen (its visible pixels are game.W x game.H) or another (a portrait, a cache)
  const canvasOf = g => { const c = g && g.canvas, G = window.My3D2dge && window.My3D2dge.current, main = !!(G && G.screen && c === G.screen.buf); return { main, cw: main ? G.W : c ? c.width : 0, ch: main ? G.H : c ? c.height : 0 }; };
  const viewOf = () => { const R = window.__ed && window.__ed.game.r; return R && R.viewport ? R.viewport.i : -1; };   // (which view of a split is drawing, -1 the whole screen)
  // the pixel font's sizes (section 6: rows above the baseline, rows below it, the gap between lines), for where its letters'
  // ink lies in a taller line
  const FM = { normal: [7, 2, 1], tiny: [5, 0, 2] };
  const note = (g, s, x, y, o, res, title, ink) => {
    if (o === null || o === undefined || o === false || typeof o === 'string') o = {}; else if (typeof o === 'number') o = { scale: o };
    s = String(s); const w = (res && res.w) || 0, h = (res && res.h) || 0, al = o.align || 'left', E = window.My3D2dge;
    let x0 = al === 'center' ? x - w / 2 : al === 'right' ? x - w : x;
    if (o.wrap && RTL.test(s) && al === 'left') x0 = x + o.wrap - w;   // (right to left in a box: from its right edge, as E.font.text draws it)
    let [X, Y, W, H] = rect(g, x0, y, w, h);
    // where the ink is, top to bottom: in a language the device's font draws (zh-XC, ar-XB) every line is taller and the
    // pixel font's letters sit lower in it; the device's letters are measured as they are drawn (their ascent and descent)
    if (E.lang.big) {
      const [fh, fd, gap] = FM[(o.font || E.font.default) === 'tiny' ? 'tiny' : 'normal'], sc = Math.max(1, Math.round(o.scale || (title ? 3 : 1)));
      const ds = Math.max(12, Math.round((fh + fd) * sc * 1.2)), asc = Math.max(fh * sc, Math.ceil(ds * .9)), rows = asc + Math.max(fd * sc, Math.ceil(ds * .3));
      const lh = rows + (o.lineGap === undefined ? gap : o.lineGap) * sc, n = Math.max(1, Math.round((h - rows) / lh) + 1), top = asc - fh * sc;
      let y0 = Infinity, y1 = -Infinity;
      if ([...s].some(ch => ch.trim() && E.font.covers(ch, o))) { const [, a0, , b0] = rect(g, 0, y + top, 0, (n - 1) * lh + (fh + fd) * sc); y0 = a0; y1 = a0 + b0; }
      for (const q of ink || []) { y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[3]); }
      if (y1 > y0) { Y = y0; H = y1 - y0; }
    }
    const [ax, ay] = rect(g, al === 'center' ? x : al === 'right' ? x - 1 : x + 1, y + 1, 0, 0), C = canvasOf(g), V = seenIn(g, [X, Y, W, H]); [X, Y, W, H] = V.r;
    const UI = window.__ed && window.__ed.UI, PL = window.__ed && window.__ed.game.particles;
    const pt = !!(PL && PL.list.some(p => p.kind === 'text' && p.text === s));   // (a word floating up from someone in the world: a particle's, as LEVEL 6 over the hero)
    L.rec.texts.push({ s, x: X, y: Y, w: W, h: H, ax, ay, main: C.main, cw: C.cw, ch: C.ch, panel: L.panel, ov: L.ov > 0, og: L.og, pt, hud: !!(UI && UI.hudPass), v: viewOf(), align: al, wrap: !!o.wrap, title, sc: title ? Math.max(1, Math.round(o.scale || 3)) : 0, hidden: V.hidden, clipped: !!V.cut, frame: L.frame, i: L.rec.texts.length, q: ++L.seq });
  };
  const hook = E => {
    const F = E && E.font; if (!F || F.__lt) return; F.__lt = true;
    const t0 = F.text, ti0 = F.title, w0 = F.wrap;
    // (the device font's runs a text draws are measured as they go: L.ink; a title's own texts feed its)
    F.text = function (g, s, x, y, c, o) {
      const ink0 = L.ink, mine = !L.depth; if (mine) L.ink = [];
      L.inText++; let res, ink; try { res = t0.apply(this, arguments); } finally { L.inText--; ink = L.ink; if (mine) L.ink = ink0; }
      if (L.on && !L.depth && !L.inText) note(g, s, x, y, o, res, false, ink);
      return res;
    };
    F.title = function (g, s, x, y, o) {
      const ink0 = L.ink; L.ink = [];
      L.depth++; let res, ink; try { res = ti0.apply(this, arguments); } finally { L.depth--; ink = L.ink; L.ink = ink0; }
      if (L.on && !L.depth) note(g, s, x, y, Object.assign({}, o, { wrap: 0 }), res, true, ink);
      return res;
    };
    F.wrap = function (s, maxW, o) { const out = w0.apply(this, arguments); if (L.on && !L.inText && !L.depth && out.length > 1) L.rec.wraps.push({ rows: out.map(String), frame: L.frame, i: L.rec.texts.length }); return out; };
    const b0 = E.ui && E.ui.box;
    // (op: the box is filled, so what was drawn under it before is hidden: a see-through one, alpha under .9, is not)
    if (b0) E.ui.box = function (g, x, y, w, h, o) {
      if (L.on) { const V = seenIn(g, rect(g, x, y, w, h)), [X, Y, W, H] = V.r; L.rec.boxes.push({ x: X, y: Y, w: W, h: H, hidden: V.hidden, q: ++L.seq, i: L.rec.texts.length, frame: L.frame, main: canvasOf(g).main, panel: L.panel ? L.panel.id : null, og: L.og, op: !(o && (o.bg === null || o.bg === false || (o.alpha !== undefined && o.alpha < .9))) }); }
      L.inBox++; try { return b0.apply(this, arguments); } finally { L.inBox--; }
    };
    // the solid rectangles of the overlay drawn with px.rect (a bag's cell, a slot's square, a band), 6 px or more each
    // way: what a text may run into or under (a box's own are its box's)
    const r0 = E.px && E.px.rect;
    if (r0) E.px.rect = function (g, x, y, w, h) {
      if (L.on && L.ov > 0 && !L.inBox && !L.inText && !L.depth && g && Math.abs(w) >= 6 && Math.abs(h) >= 6) { const V = seenIn(g, rect(g, x, y, w, h)), [X, Y, W, H] = V.r; L.rec.rects.push({ x: X, y: Y, w: W, h: H, hidden: V.hidden, q: ++L.seq, i: L.rec.texts.length, frame: L.frame, main: canvasOf(g).main, panel: L.panel ? L.panel.id : null, og: L.og, v: viewOf(), hud: !!(window.__ed && window.__ed.UI.hudPass), a: g.globalAlpha }); }
      return r0.apply(this, arguments);
    };
  };
  let E0; Object.defineProperty(window, 'My3D2dge', { configurable: true, get() { return E0; }, set(E) { E0 = E; hook(E); } });
  for (const C of [window.CanvasRenderingContext2D, window.OffscreenCanvasRenderingContext2D].filter(Boolean)) {
    const f0 = C.prototype.fillText;
    C.prototype.fillText = function (s, x, y) {
      if (L.on) L.rec.fills.push({ s: String(s), dir: this.direction, align: this.textAlign, frame: L.frame });
      if (L.on && L.ink) try { const m = this.measureText(s), T = this.getTransform(); L.ink.push([T.e + (x - m.actualBoundingBoxLeft) * T.a, T.f + (y - m.actualBoundingBoxAscent) * T.d, T.e + (x + m.actualBoundingBoxRight) * T.a, T.f + (y + m.actualBoundingBoxDescent) * T.d]); } catch (e) { /* no measure */ }
      return f0.apply(this, arguments);
    };
  }
  // each panel's draw knows its rectangle: the texts drawn inside it are held to it
  L.wrapPanels = () => {
    const UI = window.__ed && window.__ed.UI; if (!UI) return;
    for (const id in UI.panels) {
      const P = UI.panels[id]; if (typeof P.draw !== 'function' || P.draw.__lt) continue;
      const d0 = P.draw, w = function (g, x, y, ww, hh) { const prev = L.panel; if (L.on) { const [X, Y, W, H] = rect(g, x, y, ww, hh); L.panel = { id, x: X, y: Y, w: W, h: H }; L.rec.panels.push(Object.assign({ q: ++L.seq, frame: L.frame, modal: P.modal !== false }, L.panel)); } try { return d0.apply(this, arguments); } finally { L.panel = prev; } };
      w.__lt = true; P.draw = w;
    }
  };
  // the overlay pass (the HUD, the panels, the cards, the labels over the world) told from the world's own (a sign painted on
  // a wall goes off the screen with the wall); each overlay a number in the order it was asked for (og), so a label the
  // world put over someone's head (asked for before the HUD's) is told from the HUD, the panels and the notices
  L.wrapOverlay = () => {
    const R = window.__ed && window.__ed.game.r; if (!R || R.__lt) return; R.__lt = true;
    const o0 = R.overlay; R.overlay = function (fn) { const id = ++L.ogN; return o0.call(this, function () { const p = L.og; L.ov++; L.og = id; try { return fn.apply(this, arguments); } finally { L.ov--; L.og = p; } }); };
  };
  // (a level card works its rows out once: worked out again in the frames read, so its wraps are read)
  L.begin = () => { L.wrapPanels(); L.wrapOverlay(); L.rec = { texts: [], boxes: [], rects: [], wraps: [], fills: [], panels: [] }; L.frame = 0; const UI = window.__ed && window.__ed.UI; for (const c of UI && UI.card ? [UI.card, UI.card.once, ...(UI.card.views || [])] : []) if (c) c._rows = null; };
  /** one frame drawn and read (the game's own step and draw, as quarter-test's) */
  L.step = () => { L.wrapPanels(); L.on = true; L.frame++; vt += 1000 / 60; try { window.__ed.game.advance(1 / 60, { draw: true }); } finally { L.on = false; } };
  /** n steps of a still page, or as many as it takes until f(), the last two drawn (what a frame lays out from the one
   *  before is settled), and one in thirty (a 52in1 round counts from its first frame drawn). Whether f came true */
  L.tick = (n, f) => {
    const one = o => { vt += 1000 / 60; window.__ed.game.advance(1 / 60, o); }; let hit = false;
    for (let i = 0; i < n - 2 && !hit; i++) { one(i % 30 === 9 ? { draw: true } : undefined); hit = !!f && !!f(); }
    one({ draw: true }); one({ draw: true }); return hit;
  };
  /** a letter the device's fonts lack draws as the browser's missing-glyph box: compare it with letters no font has */
  L.missing = ch => {
    if (L.tc.has(ch)) return L.tc.get(ch);
    const c = L.tcv || (L.tcv = document.createElement('canvas')); c.width = c.height = 40;
    const g = c.getContext('2d', { willReadFrequently: true });
    const sig = s => { g.clearRect(0, 0, 40, 40); g.font = '28px sans-serif'; g.textBaseline = 'top'; g.fillStyle = '#000'; g.fillText(s, 4, 4); const d = g.getImageData(0, 0, 40, 40).data; let h = 0; for (let i = 3; i < d.length; i += 4) h = (h * 31 + d[i]) | 0; return h + ':' + g.measureText(s).width.toFixed(1); };
    if (!L.none) L.none = new Set(['\u{10FFFD}', '\u{F0001}', '\u{E0F3}'].map(sig));
    const m = L.none.has(sig(ch)); L.tc.set(ch, m); return m;
  };
  /** what the screen showed: the frames' record, the page's HTML text, the letters drawn that no font has */
  L.end = (o = {}) => {
    const rec = L.rec, E = window.My3D2dge, dom = [], vis = el => (el.checkVisibility ? el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }) : !!el.offsetParent);
    // the sides that cut a text off: a box that hides what overflows it (one that scrolls sideways, Settings' page list on a
    // phone, keeps it a swipe away), and the window
    const clipX = el => { let l = 0, r = innerWidth; for (let a = el; a && a !== document.documentElement; a = a.parentElement) { const cs = getComputedStyle(a); if (cs.overflowX === 'auto' || cs.overflowX === 'scroll') return [-Infinity, Infinity]; if (cs.overflowX === 'hidden' || cs.overflowX === 'clip') { const b = a.getBoundingClientRect(); l = Math.max(l, b.left + a.clientLeft); r = Math.min(r, b.left + a.clientLeft + a.clientWidth); } } return [l, r]; };
    const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
    while ((n = tw.nextNode())) {
      const t = n.textContent, el = n.parentElement; if (!t.trim() || !el || /^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE|OPTION)$/.test(el.tagName) || !vis(el) || (!o.boot && el.closest('#e3-boot.out'))) continue;   // (the boot screen fading away: read once, as it showed)
      const r = document.createRange(); r.selectNodeContents(n); const rs = [...r.getClientRects()].filter(q => q.width > 0 && q.height > 0); if (!rs.length) continue;
      const [cl, cr] = clipX(el), cut = rs.some(q => q.left < cl - 1 || q.right > cr + 1);
      dom.push({ s: t.trim(), dir: getComputedStyle(el).direction, cut, where: el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).join('.') : ''), lang: el.closest('[lang]') && el.closest('[lang]').getAttribute('lang'), own: !!el.closest('.ed-langs'), sys: !!el.closest('#e3-boot .e3-sys'), dialog: !!el.closest('dialog') });
    }
    for (const el of document.querySelectorAll('input[placeholder]')) if (vis(el) && !el.value) dom.push({ s: el.placeholder, dir: getComputedStyle(el).direction, cut: false, where: 'input placeholder', dialog: !!el.closest('dialog') });
    for (const el of document.querySelectorAll('select')) if (vis(el) && el.selectedOptions[0]) dom.push({ s: el.selectedOptions[0].textContent.trim(), dir: getComputedStyle(el).direction, cut: false, where: 'select', dialog: !!el.closest('dialog') });
    const dialogs = [...document.querySelectorAll('dialog[open]')].map(d => ({ dir: d.getAttribute('dir'), cdir: getComputedStyle(d).direction, cls: d.className }));
    const letters = new Set(); for (const s of rec.fills.map(f => f.s).concat(dom.map(d => d.s))) for (const ch of s) if (ch.codePointAt(0) > 0x7e && !/[\s\p{Cf}\p{M}]/u.test(ch)) letters.add(ch);
    const missing = [...letters].filter(ch => L.missing(ch));
    // the touch buttons over the canvas, in the canvas's pixels (the game's screen: clientToScreen, less its inset)
    const sc = E.current && E.current.screen, toG = (cx, cy) => { const p = sc.clientToScreen(cx, cy); return [p[0] - sc.ix, p[1] - sc.iy]; };
    const touch = sc ? [...document.querySelectorAll('.ed-touch button, #hub-panel')].filter(vis).map(el => { const r = el.getBoundingClientRect(), [x0, y0] = toG(r.left, r.top), [x1, y1] = toG(r.right, r.bottom); return { x: x0, y: y0, w: x1 - x0, h: y1 - y0, s: el.textContent.trim() }; }).filter(r => r.w > 0 && r.h > 0) : [];
    const G = E.current, UI = window.__ed && window.__ed.UI, cd = UI && UI.card && UI.cardT > 0 && !UI.modal && !UI.hideHud && UI.card.mech ? [UI.card, UI.card.once, ...(UI.card.views || [])].filter(c => c && c._rows).map(c => ({ title: c.title, rows: c._rows.length })).sort((a, b) => a.rows - b.rows)[0] || null : null;   // (a level card drawn with a rule to show, in a split the one of any view with the fewest rows: it hides with the HUD, under a 52in1 round's own card too)
    // (what takes a press in the last frame drawn: a button, a cell, a finger's pop-up)
    const ctl = UI && UI.hot ? UI.hot.filter(r => r.click || r.drag || r.rclick).map(r => ({ x: r.x, y: r.y, w: r.w, h: r.h })) : [];
    const css = sc ? (sc.S || 1) / (sc.dpr || devicePixelRatio || 1) : 1;   // (CSS pixels a game pixel: a finger's 44 measured in them)
    return Object.assign(rec, { dom, dialogs, missing, card: cd, touch, ctl, css, frames: L.frame, W: G.W, H: G.H, lang: E.lang.code, dir: E.lang.dir, htmlLang: document.documentElement.lang, scene: G.sceneName, exit: E.t('hud.exit', { dist: '7' }).replace('7', '#'), errors: G.errors.map(e => (e.where || '') + ': ' + e.message), shapes: Object.keys(E.SHAPES), clips: Object.values(window.MOCAP || {}).flatMap(S => Object.keys(S.clips || {})), clipWords: Object.entries(window.MOCAP || {}).flatMap(([k, S]) => [k, S.title || '', ...Object.entries(S.clips || {}).flatMap(([n, c]) => [n, (c && c.desc) || ''])]).join(' '), seats: window.__ed && window.__ed.hub && window.__ed.hub.card ? window.__ed.hub.card().seats.map(q => String(q.name)) : [], cardFit: window.__ed && window.__ed.hub && window.__ed.hub.card && window.__ed.hub.card().up ? window.__ed.hub.card().layout : null });
  };
}

/* ---------- the checks ---------- */
const ACC = /[áéíóúñçÁÉÍÓÚÑÇ·]/;
const PADS = /^((A|B|X|Y|LB|RB|LT|RT|LS|RS|L1|R1|L2|R2|L3|R3|ZL|ZR|View|Menu|Create|Options|Guide|PS|[✕○□△+−↑↓←→]) ?(\/ ?)?)+$/;   // (a gamepad's own button names, as its makers print them: lines-scan's)
const SCENERY = new Set(['EMBERDEEP', 'COBB', 'EMBERHOLD']);   // (the logo; the names painted on the art: Cobb's signpost, Emberhold's by the road)
const VERSION = /^V?\d+\.\d+\.\d+\b/i;
// the boot screen's system check (E.diagnose's report, section 10c: the screen, the canvas, the GPU, sound, storage and
// input, as a bug report reads them): debug text, which stays out of the lines (AI Hub Languages, What stays out). The
// game's own steps listed under it are lines, and checked
const DIAG = /^(Engine|System|Screen|Canvas|GPU|Sound|Storage|Input)\s/;
/** the words of s that are no line's: what is left once every bracketed line is taken out, if it carries no accent (a
 *  row of a long line has its accents but not both brackets), but numbers, units, pad buttons and roman numerals */
function plainWords(s, exempt) {
  s = String(s).replace(/[\u2066-\u2069]/g, '');
  if (SCENERY.has(s.trim()) || VERSION.test(s.trim()) || (exempt && exempt.has(s.trim().toLowerCase()))) return [];
  let t = s, prev; do { prev = t; t = t.replace(/\[[^[\]]*\]/g, ' '); } while (t !== prev);
  if (ACC.test(t)) return [];
  return (t.match(/\p{L}[\p{L}'’-]*/gu) || []).filter(w => /[A-Za-z]{3}/.test(w) && !/^[IVXLC]+$/.test(w) && !PADS.test(w) && !SCENERY.has(w));
}
/** the brackets that find no partner in the screen's frames, in draw order (rows of one line are drawn one after
 *  another): a '[' whose ']' never comes (a line cut short, or a box's rows dropped from its end), and a ']' whose '['
 *  never came (rows dropped from its start: a notice that keeps its last row) */
function brackets(texts) {
  const stack = [], lone = [];
  for (const T of texts) for (const ch of T.s) { if (ch === '[') stack.push(T); else if (ch === ']') { if (stack.length) stack.pop(); else lone.push(T); } }
  return { open: [...new Set(stack.map(T => T.s))], lone: [...new Set(lone.map(T => T.s))] };
}
const inside = (T, R, tol = 1) => T.x >= R.x - tol && T.y >= R.y - tol && T.x + T.w <= R.x + R.w + tol && T.y + T.h <= R.y + R.h + tol;
/** inside a box's frame: a pixel clear of its 1 px border each side (a label on the border, or past it, merges with
 *  the next one's), a pixel's slack up and down (where the device draws the letters, their ink is measured) */
const framed = (T, B) => T.x >= B.x + 1 - .01 && T.x + T.w <= B.x + B.w - 1 + .01 && T.y >= B.y - 1 && T.y + T.h <= B.y + B.h + 1;
/** two rectangles share more than a pixel each way */
const meet = (A, B) => Math.min(A.x + A.w, B.x + B.w) - Math.max(A.x, B.x) > 1 && Math.min(A.y + A.h, B.y + B.h) - Math.max(A.y, B.y) > 1;
const short = s => JSON.stringify(s.length > 70 ? s.slice(0, 67) + '...' : s);
const ID_SHOWN = /^(?!x\d+\.\d+$)[a-z][a-z0-9_]*(\.[a-z0-9_]+)+$/;   // (not the sheet's critical damage, x1.71)

/** every check of one screen: its problems, each { check, items: [{ k, d }] } (k: the text, to group a problem the screens
 *  share; d: the text and where it was) */
function problems(rec, lang, screen) {
  const out = [], add = (check, list) => {
    const items = [], seen = new Set();
    for (const x of list) { const [k, d] = Array.isArray(x) ? x : [x, x]; if (!seen.has(d)) { seen.add(d); items.push({ k, d }); } }
    if (items.length) out.push({ check, items });
  };
  const at = T => `${Math.round(T.x)},${Math.round(T.y)} ${Math.round(T.w)}x${Math.round(T.h)}`;
  // what the screen shows: under an open HTML window (Settings, the character and Language windows) the game's screen is
  // covered, its texts not read (a canvas of the window's own, the character's preview, is)
  const drawn = rec.texts.filter(T => T.s.trim() && !(rec.dialogs.length && T.main)), texts = drawn.filter(T => !T.hidden);   // (hidden: scrolled out of its window)
  const objects = screen === 'gallery-objects' ? new Set(rec.shapes.map(s => s.toLowerCase())) : screen === 'gallery-clips' ? new Set(rec.clips.map(s => s.toLowerCase())) : null;   // (the Clips reel's: the captured clips' names, as the sets write them)
  const exempt = rec.seats && rec.seats.length ? new Set((rec.seats || []).map(s => s.toLowerCase())) : objects;   // (the card's seats: the hub's names, drawn as text, no lines)
  add('page or game errors', rec.errors.concat(rec.pageErrors || []));
  if (rec.lang !== lang) add('the wrong language', [`the page is in ${rec.lang}, not ${lang}`]);
  // every language: blanks and tags filled, no id in a line's place
  add('a {blank} or {key:action} left unfilled', texts.map(T => T.s).concat(rec.dom.map(d => d.s)).filter(s => /\{(key:)?\w+\}/.test(s)).map(short));
  add('a line\'s id shown in its place (a line missing)', texts.map(T => T.s.trim()).concat(rec.dom.map(d => d.s)).filter(s => ID_SHOWN.test(s)).map(short));
  // every language: nothing past the screen, its panel, or the box round it; nothing cut off at the side of its HTML box
  const room = lang === 'en-XA' ? ' (a \']\' cut off)' : lang === 'zh-XC' ? ' (text running off)' : '';
  const scenery = T => SCENERY.has(T.s.trim()) && !T.panel;   // (painted on the world: it goes off the screen with it)
  const seen = T => T.x < T.cw && T.y < T.ch && T.x + T.w > 0 && T.y + T.h > 0;   // (a text wholly off the screen is no text cut: a bubble over someone out of view)
  // the box a text is drawn in: the last one drawn before it, in the same panel (or none) and the same overlay, under the
  // point it starts at, whose texts it is: every text drawn between that box and this one starts inside it too (a box's
  // own texts follow it; a box drawn earlier by something else, a bubble the level card passes over, is not the card's)
  const at0 = (T, B) => T.ax >= B.x && T.ax < B.x + B.w && T.ay >= B.y && T.ay < B.y + B.h;
  const boxOf = T => {
    for (let k = rec.boxes.length - 1; k >= 0; k--) {
      const B = rec.boxes[k]; if (B.frame !== T.frame || B.i > T.i || B.main !== T.main || B.og !== T.og || (B.panel || null) !== (T.panel ? T.panel.id : null) || !at0(T, B)) continue;
      if (rec.texts.slice(B.i, T.i).every(U => U.frame !== T.frame || !String(U.s).trim() || at0(U, B))) return B;
    }
    return null;
  };
  // a text hidden under a filled box drawn after it (the HUD under a panel, a tooltip, the talk box): not seen, so it
  // overlaps nothing
  const covered = T => rec.boxes.some(B => B.op && B.frame === T.frame && B.main === T.main && B.q > T.q && T.x >= B.x - 1 && T.y >= B.y - 1 && T.x + T.w <= B.x + B.w + 1 && T.y + T.h <= B.y + B.h + 1);
  // (words only: a number or a note's ♪ over the world at the screen's edge, a damage number, is cut in any language)
  // (and a text whose own box the edge cuts too is a bubble over someone at the edge of the view: it goes with him)
  const off = R => R.x < -1 || R.y < -1 || R.x + R.w > R.cw + 1 || R.y + R.h > R.ch + 1;
  // (a label over someone in the world, a name over his head, his bubble or a word floating up from him, moves with him:
  // the overlays asked for before the HUD's, or a particle's)
  // (in a split each view's own: v)
  const hudOg = new Map(), vk = T => T.frame + ':' + T.v; for (const T of rec.texts) if (T.hud) hudOg.set(vk(T), Math.max(T.og, hudOg.get(vk(T)) || 0));
  const world = T => T.pt || (!T.hud && hudOg.has(vk(T)) && T.og < hudOg.get(vk(T)));
  // (such a label is excused where its box is cut by the edge too, or where what it labels is off the screen: its anchor,
  // a name over an item on the ground at the edge of the view; or it is centred over him and he stands at the side of it)
  const gone = T => T.ax < 0 || T.ay < 0 || T.ax >= T.cw || T.ay >= T.ch;
  add('past the screen' + room, texts.filter(T => T.ov && /\p{L}/u.test(T.s) && !scenery(T) && T.w > 0 && seen(T) && off(T) && !(world(T) && (gone(T) || (T.align === 'center' && T.y >= 0 && T.y + T.h <= T.ch) || (boxOf(T) && off(Object.assign({ cw: T.cw, ch: T.ch }, boxOf(T)))))))
    .map(T => [short(T.s), `${short(T.s)} (${at(T)} on ${T.cw}x${T.ch})`]));
  add('past its panel' + room, texts.filter(T => T.panel && T.main && !inside(T, T.panel, 2))
    .map(T => [`${short(T.s)} in ${T.panel.id}`, `${short(T.s)} in ${T.panel.id} (${at(T)}; the panel ${at(T.panel)})`]));
  add('past the box drawn round it' + room, texts.filter(T => T.w > 0 && !(T.title && SCENERY.has(T.s.trim()))).map(T => [T, boxOf(T)]).filter(([T, B]) => B && !framed(T, B))
    .map(([T, B]) => [`${short(T.s)}${T.panel ? ' in ' + T.panel.id : ''}`, `${short(T.s)}${T.panel ? ' in ' + T.panel.id : ''} (${at(T)} in a box ${at(B)})`]));
  // a text running into a box that is not its own: partly under a filled box of its panel drawn after it (a button over a
  // hint line, the bag's cells over the chest's line) or under a control drawn after it over the panel (a pop-up), or drawn across the edge of one drawn before it (a hint over the
  // grid's last row). Only part of it shows, or it runs over what another box holds. (A window over the HUD, a tooltip
  // over a panel: another panel's, or none's)
  // (a rectangle a panel paints before any of its words, half its width or more, is its background: the passive tree's sky
  // in bands; a see-through one, under .8, is not solid either)
  const pw = R => { const T = rec.texts.find(U => U.panel && U.panel.id === R.panel); return T ? T.panel.w : R.main ? rec.W : 0; };
  const bg = R => R.w >= pw(R) * .5 && !rec.texts.some(T => T.frame === R.frame && T.i < R.i && (T.panel ? T.panel.id : null) === R.panel && T.og === R.og);
  const solid = rec.boxes.filter(B => B.op && !B.hidden).concat((rec.rects || []).filter(R => R.a >= .8 && !R.hidden && !bg(R))), pid = T => T.panel ? T.panel.id : null;
  // (a box that is a control, a button or a finger's pop-up: a press's rect where it is drawn, in the last frame)
  const ctl = B => B.frame === rec.frames && (rec.ctl || []).some(r => Math.abs(r.x - B.x) <= 1 && Math.abs(r.y - B.y) <= 1 && Math.abs(r.w - B.w) <= 1 && Math.abs(r.h - B.h) <= 1);
  // (the way to the exit wanders round the screen's edge with it, over what stands there, as it does in any language)
  const exit = T => T.hud && !T.panel && T.s.replace(/\d+/, '#') === rec.exit;
  const wordy = texts.filter(T => !exit(T) && T.ov && T.main && T.w > 0 && T.h > 0 && /[\p{L}\d]/u.test(T.s) && !scenery(T)), under = [], across = [];
  for (const T of wordy) {
    const own = boxOf(T), mine = B => B.frame === T.frame && B.main && B.og === T.og && (B.panel || null) === pid(T) && meet(T, B) && !inside(T, B, 1);
    const U = solid.find(B => B.q > T.q && (T.panel ? mine(B) || (B.frame === T.frame && B.main && meet(T, B) && !inside(T, B, 1) && ctl(B))   // (or a control of any overlay over it: a finger's pop-up over a hint)
      : mine(B) && ctl(B)));   // (a text in no panel: a control its own overlay draws after it, a title's button over its subtitle; a window over the HUD hides what it covers)
    if (U) { under.push([`${short(T.s)}${T.panel ? ' in ' + T.panel.id : ''}`, `${short(T.s)}${T.panel ? ' in ' + T.panel.id : ''} (${at(T)} under ${at(U)})`]); continue; }
    const onTop = B => solid.some(S => S.frame === T.frame && S.main && S.og === T.og && S.q > B.q && S.q < T.q && inside(T, S, 1));   // (a key's badge over an icon's corner: the text is on the badge)
    const A = !(T.hud && !T.panel && /^[\d.,]+$/.test(T.s)) && solid.find(B => B !== own && B.i <= T.i && B.q < T.q && mine(B) && !inside(B, T, 0) && !(own && inside(own, B, 0)) && !onTop(B));   // (not its own box, nor one round its own: a panel's; nor a skill's seconds over its dark sweep)
    if (A) across.push([`${short(T.s)}${T.panel ? ' in ' + T.panel.id : ''}`, `${short(T.s)}${T.panel ? ' in ' + T.panel.id : ''} (${at(T)} across ${at(A)})`]);
  }
  add('partly under a box drawn after it' + room, under);
  // a word of the HUD half under an open panel: hidden whole there, or clear of it (UI_say, 60-ui-core.js)
  // (the pixel font's letters: its row less the two a tail hangs in, where none does)
  const ink = T => T.h === 9 && !/[gjpqy,;()[\]çÇ]/.test(T.s) ? Object.assign({}, T, { h: 7 }) : T;
  add('a word of the HUD half under a panel', wordy.filter(T => !T.panel && !world(T)).flatMap(T => { const P = rec.panels.find(q => q.modal && q.frame === T.frame && q.q > T.q && meet(ink(T), q) && !inside(ink(T), q, 1)); return P ? [[`${short(T.s)} under ${P.id}`, `${short(T.s)} under ${P.id} (${at(T)}; the panel ${at(P)})`]] : []; }));
  // a word of the overlay (the HUD, a panel, a notice) under a touch button (the HTML over the canvas): hidden there
  add('under a touch button' + room, wordy.filter(T => !world(T)).flatMap(T => { const B = (rec.touch || []).find(R => meet(T, R)); return B ? [[`${short(T.s)}${T.panel ? ' in ' + T.panel.id : ''}`, `${short(T.s)}${T.panel ? ' in ' + T.panel.id : ''} (${at(T)} under the button ${short(B.s)} ${at(B)})`]] : []; }));
  add('drawn across the edge of a box not its own' + room, across);
  // a word of the HUD under a plate (or another block of the HUD drawn after it: another overlay's), or cut by its view's
  // edge in a split
  const plates = (rec.rects || []).filter(R => R.hud && R.a >= .7 && R.w >= 60 && R.h >= 18);
  add('a word of the HUD under a plate', wordy.filter(T => !T.panel && !world(T)).flatMap(T => { const P = plates.find(R => R.frame === T.frame && R.main && R.v === T.v && R.og !== T.og && R.q > T.q && meet(T, R)); return P ? [[short(T.s), `${short(T.s)} (${at(T)} under ${at(P)})`]] : []; }));
  add('a word of the HUD cut at its view\'s edge' + room, texts.filter(T => T.hud && T.clipped && !T.panel && T.main && /\p{L}/u.test(T.s)).map(T => [short(T.s), `${short(T.s)} (${at(T)} in view ${T.v})`]));
  // a line the game cut short itself: '..' where it cut (PRG_clip), or in Chinese a '.' after a letter (UI_fit: the
  // language's own stop is '。')
  add('a line cut short (\'..\')', texts.filter(T => /[^.]\.\.\u2069*$/.test(T.s.trim()) || (lang === 'zh-XC' && /[\u3400-\u9fff]\.\u2069*$/.test(T.s.trim()))).map(T => `${short(T.s)}${T.panel ? ' in ' + T.panel.id : ''}`));
  // the rows the game wrapped itself (E.font.wrap): some drawn, some not (its first or its last among those drawn). A
  // wrap only measured draws none
  // (a text wrapped at several widths, a balanced card's rows tried narrower, is shown whole where one of them is)
  const bare = q => String(q).replace(/[\u2066-\u2069\u200e\u200f\u061c]/g, '').trim();   // (a row drawn with its isolates' marks closed or trimmed is the same row)
  const wrapOn = W0 => { const later = drawn.filter(T => T.frame === W0.frame && T.i >= W0.i).map(T => bare(T.s)); return W0.rows.map(r => later.includes(bare(r))); }, wkey = W0 => bare(W0.rows.join('')).replace(/\s+/g, '');
  const whole = new Set(rec.wraps.filter(W0 => wrapOn(W0).every(Boolean)).map(wkey));
  add('a line\'s rows dropped (some of its wrapped rows drawn)', rec.wraps.map(W0 => {
    if (whole.has(wkey(W0))) return null;
    const on = wrapOn(W0), n = on.filter(Boolean).length;
    return n && n < W0.rows.length && (on[0] || on[on.length - 1]) ? `${short(W0.rows.join(' / '))} (${W0.rows.map((r, i) => on[i] ? 'drawn' : 'dropped').join(', ')})` : null;
  }).filter(Boolean));
  // a level card up with its rule but no row of it (the dark band empty)
  if (rec.card && !rec.card.rows) add('a level card without its rule (an empty band)', [short(String(rec.card.title || ''))]);
  if (screen.startsWith('card') && (!rec.cardFit || rec.cardFit.over > 0)) add('the round\'s card run under its buttons (or not laid out)', [JSON.stringify(rec.cardFit)]);
  add('cut off at the side of its HTML box' + room, rec.dom.filter(d => d.cut).map(d => `${short(d.s)} in ${d.where}`));
  // the title (Emberdeep's, and the play file's with its longest menu): the logo's capitals, their outline and their depth
  // clear of the line under it (where the letters are taller the pixel font's sit lower in their row: the logo is drawn
  // higher), and under a finger every button of it a finger's size (docs/CONTROLS-TOUCH.md rule 9: 44 CSS px, not shrunk
  // to fit, rule 10)
  if (screen === 'title' || screen === 'play-title') {
    const logo = texts.find(T => T.title && T.s.trim() === 'EMBERDEEP' && !T.panel), sub = logo && rec.texts[logo.i + 1];
    const ink = logo && { x: logo.x - 1, y: logo.y - 1, w: logo.w + 4, h: 7 * logo.sc + 4 }, sx = sub && Math.min(ink.x + ink.w, sub.x + sub.w) - Math.max(ink.x, sub.x), sy = sub && Math.min(ink.y + ink.h, sub.y + sub.h) - Math.max(ink.y, sub.y);
    if (sub && sub.frame === logo.frame && sx > 0 && sy > 0) add('the logo over the line under it' + room, [[short(sub.s), `${short(sub.s)} (${at(sub)} under the logo's letters, ${at(ink)})`]]);
    if (rec.touchy) add('a button under a finger smaller than 44 CSS px', rec.ctl.filter(R => Math.min(R.w, R.h) * rec.css < 44 - .01).map(R => [`a button ${(Math.min(R.w, R.h) * rec.css).toFixed(1)} CSS px`, `${at(R)}: ${(Math.min(R.w, R.h) * rec.css).toFixed(1)} CSS px (a game pixel ${rec.css.toFixed(2)})`]));
  }
  // two texts over each other (the HUD, the panels, the notices, the cards: the overlay's): rows laid a counted number
  // of pixels apart, where lineHeight() is taller
  // (a label over someone in the world, a name over his head, his bubble or a word floating up from him, moves with him:
  // it may pass under the HUD, a notice or another's, as it does in any language; its own rows are held to each other)
  // (two views' words never meet; what is drawn once over every view is held to each one's)
  // (where they meet hidden under a filled box drawn between the two, a tooltip over a notice, the later one shows alone)
  const hides = rec.boxes.filter(B => B.op && !B.hidden).concat((rec.rects || []).filter(R => R.a >= .8 && !R.hidden));   // (a notice's band over the HUD too)
  // (and two headings side by side, each centred over its own column, with no gap to tell them apart)
  const over = [], touch = [], P = texts.filter(T => T.ov && T.main && T.w > 0 && T.h > 0 && !T.title && !exit(T) && !covered(T));
  for (let a = 0; a < P.length; a++) for (let b = a + 1; b < P.length; b++) {
    const A = P[a], B = P[b]; if (A.frame !== B.frame || (A.v !== B.v && A.v >= 0 && B.v >= 0) || A.s === B.s || (world(A) && world(B) && Math.abs(A.x + A.w / 2 - B.x - B.w / 2) > 4) || (A.panel && A.panel.id) !== (B.panel && B.panel.id) || (A.og !== B.og && (world(A) || world(B)))) continue;
    const x0 = Math.max(A.x, B.x), y0 = Math.max(A.y, B.y), ox = Math.min(A.x + A.w, B.x + B.w) - x0, oy = Math.min(A.y + A.h, B.y + B.h) - y0;
    if (Math.round(-ox) < 2 && ox <= 2 && Math.abs(A.y - B.y) <= 2 && A.align === 'center' && B.align === 'center' && !world(A) && !world(B)) touch.push(`${short(A.s)} and ${short(B.s)} (${-Math.round(ox)} pixels apart)${A.panel ? ' in ' + A.panel.id : ''}`);
    if (!(ox > 2 && oy > 2)) continue;
    const I = { x: x0, y: y0, w: ox, h: oy }, [E0, L0] = A.q < B.q ? [A, B] : [B, A];
    if (hides.some(S => S.frame === A.frame && S.main && S.q > E0.q && S.q < L0.q && inside(I, S, 1))) continue;
    over.push(`${short(A.s)} and ${short(B.s)}${A.panel ? ' in ' + A.panel.id : ''}`);
  }
  add('two texts over each other', over);
  add('two headings of one row less than 2 pixels apart', touch);
  if (lang === 'en-XA') {
    // (the Objects reel's description is the asset store's own, in English: dev.gallery.object, developer text; the Clips reel's
    // a clip's own, dev.gallery.clip)
    const own = screen === 'gallery-clips' ? new Set((rec.clipWords.match(/\p{L}[\p{L}'’-]*/gu) || []).map(w => w.toLowerCase())) : null;   // (the sets' own words: their titles, the clips' names and descriptions)
    add('drawn, not a line (no brackets)', texts.filter(T => !(objects && (T.s.includes('r.shape(') || T.s.includes('rig.clips.play('))) && plainWords(T.s, exempt).filter(w => !(own && own.has(w.toLowerCase()))).length).map(T => `${short(T.s)}${T.panel ? ' in ' + T.panel.id : ''}`));
    add('in the HTML, not a line (no brackets)', rec.dom.filter(d => !d.own && !(d.sys && DIAG.test(d.s)) && plainWords(d.s).length).map(d => `${short(d.s)} in ${d.where}`));
    const BR = brackets(drawn);
    add('a \'[\' whose \']\' is never drawn (a line cut short, or a box\'s rows dropped)', BR.open.map(short));
    add('a \']\' whose \'[\' was never drawn (a line\'s first rows dropped)', BR.lone.map(short));
    add('in the HTML, a \'[\' with no \']\'', rec.dom.filter(d => d.s.includes('[') && d.s.lastIndexOf(']') < d.s.lastIndexOf('[')).map(d => `${short(d.s)} in ${d.where}`));
  }
  if (lang === 'zh-XC') {
    // (a '?' in English words is a word that is no line: en-XA's to find; here a line's letters drawn as '?')
    // (nor the gamble's mark, a lone '?' over each parcel)
    const glyphQ = s => /[?�]/.test(s) && !/[A-Za-z]{3}/.test(s);
    add('a \'?\' or U+FFFD drawn', texts.map(T => T.s).filter(s => s !== '?').concat(rec.fills.map(f => f.s)).filter(glyphQ).map(short));
    add('in the HTML, a \'?\' or U+FFFD', rec.dom.filter(d => glyphQ(d.s)).map(d => `${short(d.s)} in ${d.where}`));
    add('letters no font on this device has (empty boxes)', rec.missing.map(ch => `${ch} U+${ch.codePointAt(0).toString(16).toUpperCase()}`));
  }
  if (lang === 'ar-XB') {
    if (rec.dir !== 'rtl' || rec.htmlLang !== 'ar-XB') add('the page not right to left', [`E.lang.dir ${rec.dir}, <html lang> ${rec.htmlLang}`]);
    const RTL = /[֐-ࣿיִ-﷿ﹰ-ﻼ]/;
    add('the device\'s font drew right-to-left letters left to right', rec.fills.filter(f => RTL.test(f.s) && f.dir !== 'rtl').map(f => short(f.s)));
    // the rows the game wrapped itself (E.font.wrap) and drew from the left edge: a right-to-left box's rows start at its right
    const lefty = [];
    for (const W0 of rec.wraps) {
      if (W0.rows.filter(r => RTL.test(r)).length < 2) continue;
      const drawn = texts.filter(T => T.frame === W0.frame && T.i >= W0.i && W0.rows.includes(T.s));
      const rows = drawn.filter(T => !T.wrap && T.align === 'left'), xs = new Set(rows.map(T => Math.round(T.x)));
      if (rows.length >= 2 && xs.size === 1 && new Set(rows.map(T => Math.round(T.w))).size > 1) lefty.push(short(rows[0].s) + (rows[0].panel ? ' in ' + rows[0].panel.id : ''));
    }
    add('a box\'s rows drawn from its left edge (right to left, rows start at the right)', lefty);
    add('an HTML window not right to left', rec.dialogs.filter(d => d.cdir !== 'rtl').map(d => `dialog.${d.cls} (dir ${d.dir})`));
    add('HTML text with right-to-left letters running left to right', rec.dom.filter(d => !d.own && RTL.test(d.s) && d.dir !== 'rtl').map(d => `${short(d.s)} in ${d.where}`));
    // numbers and keys right to left: what bidi turns round where nothing isolates it (the device's runs, and the HTML)
    add('a number or a key turned round right to left', rec.fills.filter(f => f.dir === 'rtl').concat(rec.dom.filter(d => d.dir === 'rtl')).flatMap(f => flips(f.s).map(w => `${short(f.s)}: ${w}${f.where ? ' in ' + f.where : ''}`)));
  }
  return out;
}
const line = P => `${P.check}: ${P.items.slice(0, 5).map(i => i.d).join(', ')}${P.items.length > 5 ? ` (and ${P.items.length - 5} more)` : ''}`;

/* ---------- the screens: what each does in the page before it is read ---------- */
const ev = (page, fn, arg) => page.evaluate(fn, arg);
const advance = (page, s) => ev(page, s => window.__ed.game.advance(s), s);
const scene = (page, name) => page.waitForFunction(n => window.__ed && window.__ed.game.sceneName === n && window.__ed.ED.L, name, { timeout: 30000 });
const closeAll = page => ev(page, () => { const e = window.__ed; e.UI.closeAll(); });
const open = (id, data) => async page => { await closeAll(page); await ev(page, ([id, data]) => window.__ed.UI.open(id, data), [id, data || null]); await page.waitForTimeout(150); };
// a townsperson in reach, and what using him does (his shop, or a word with him: the town's own prompt)
const visit = id => async page => {
  await closeAll(page);
  const shop = await ev(page, id => { const e = window.__ed, n = e.ED.L.npcs.find(q => q.S.id === id), h = e.ED.hero; h.x = n.x; h.y = n.y + 14; h.vx = h.vy = 0; e.game.advance(2 / 60); if (e.UI.promptFn) e.UI.promptFn(); e.game.advance(.4); return !!n.S.service; }, id);
  await page.waitForTimeout(shop ? 2500 : 100);   // (a shop's greeting types itself out on the wall clock: 42-inventory's LOT_update)
};
/** Pip's box: the next page (when next: false at the last, the box kept open), then the rest of it at once, so a frame
 *  reads a whole page and the screenshot the last */
const TALK = next => {
  const e = window.__ed, n = e.ED.L.npcs.find(q => q.S.id === 'pip'), D = e.talk, tap = () => { e.game.input.tap('interact'); e.game.advance(2 / 60); };
  if (!n || !n.talking || !D) return false; if (next) { if (D.i >= D.pages.length - 1) return false; tap(); } if (n.talking && D.typing) tap(); return !!n.talking;
};
/** the bag's hero, the same every run: what he wears and carries made one by one by the game's own item makers from one
 *  seed (a depth's drops, the shops' stock and the notices are chance, and none of it reaches the bag). He wears the
 *  uniques whose powers have the longest names (the Broodmother's Bite, the Crown of the Deep, the Warden's Ward: the
 *  powers list under the bag) and rares; his bag holds Frenzy on the helm of the widest name (a power whose line carries
 *  signed numbers; its tooltip set against the Crown of the Deep he wears), the unique of the widest name, a rare, a
 *  magic and a plain item. The panel opens on the bag, nothing chosen */
const BAG = () => {
  const e = window.__ed, h = e.ED.hero, R = e.RNG('ed-lang-bag'), F = window.My3D2dge.font, B = e.REG.itemBases, Q = e.REG.uniques;
  const widest = (ids, name) => ids.reduce((a, b) => F.width(name(b)) > F.width(name(a)) ? b : a), mk = o => e.makeItem(Object.assign({ ilvl: 12, R }, o));
  for (const s of Object.keys(h.gear)) delete h.gear[s]; h.bag.length = 0;
  for (const it of ['broodfang', 'deepcrown', 'warden'].map(unique => mk({ unique })).concat(['chest', 'gloves', 'legs', 'boots', 'amulet', 'ring', 'ring'].map(slot => mk({ rarity: 2, slot })))) { h.bag.push(it); e.equip(h, it); }
  h.bag.push(mk({ rarity: 3, power: 'frenzy', base: widest(Object.keys(B).filter(id => B[id].slot === 'helm'), id => B[id].name) }), mk({ unique: widest(Object.keys(Q), id => Q[id].name) }), ...[2, 1, 0].map(rarity => mk({ rarity })));
  h.gold = 48250; e.computeStats(h); h.hp = h.maxHp; h.ember = h.maxEmber; h.potions = h.maxPotions;
  Object.assign(window.__edLoot.ui, { tab: 'bag', gear: false, statPage: 0, pick: null, pickAt: null });
};
/** the bag's third item (a rare: BAG) on the anvil or the altar, its keeper's words said */
const shopItem = id => async page => {
  await ev(page, BAG); await open(id)(page); await page.waitForTimeout(2500);
  await ev(page, id => { const e = window.__ed, L = window.__edLoot, S = L.stash(); Object.assign(S.mats, { scrap: 99, dust: 40 }); L[id].select(e.ED.hero.bag[2]); L[id].page = id === 'mystic' ? 1 : 0; }, id); await page.waitForTimeout(100);
};
/** the bag's Frenzy moved to cell k (plain items before it), and its tooltip up: the mouse over it, or a finger's tap */
async function tipAt(page, k) {
  const at = await ev(page, k => {
    const e = window.__ed, b = e.ED.hero.bag, L = window.__edLoot, i = b.findIndex(it => it && it.power === 'frenzy'); if (i < 0) return null;
    const it = b.splice(i, 1)[0]; while (b.length < k) b.push(e.makeItem({ ilvl: 12, rarity: 0, R: e.RNG('ed-lang-tip' + b.length) })); b.splice(k, 0, it); L.ui.pick = null; e.game.advance(2 / 60, { draw: true });
    const c = (L.ui.targets || []).find(q => q.kind === 'bag' && q.i === k); if (!c) return null;
    const sc = e.game.screen, a = sc.clientToScreen(0, 0), z = sc.clientToScreen(100, 100), kx = (z[0] - a[0]) / 100, ky = (z[1] - a[1]) / 100; return [(c.x + c.w / 2 + sc.ix - a[0]) / kx, (c.y + c.h / 2 + sc.iy - a[1]) / ky];
  }, k);
  if (!at) throw new Error('no Frenzy in the bag');
  if (page.touchy) { await page.touchscreen.tap(at[0], at[1]); await page.waitForTimeout(250); }
  else { await page.mouse.move(at[0], at[1]); await page.waitForTimeout(150); }
  if (!(await ev(page, touch => { const U = window.__edLoot.ui; return U.tip && U.tip.it && U.tip.it.power === 'frenzy' && (!touch || !!(U.pick && U.pickAt)); }, page.touchy))) throw new Error('Frenzy\'s tooltip (and on a touch screen its buttons) not showing');
}
const SETTINGS = ['graphics', 'sound', 'interface', 'controls', 'difficulty', 'help'];
async function cardUp(page, test) {
  const lang = new URL(page.url()).searchParams.get('lang') || 'en';
  await page.goto(URL0 + '?lang=' + lang + '&hubtest=' + test + '&hubplayers=4&seed=1');
  await page.waitForFunction(() => { const b = document.getElementById('e3-boot'); return window.__LT && window.__ed && window.__ed.hub && (!b || b.hidden || getComputedStyle(b).display === 'none' || b.classList.contains('out')) && window.__ed.hub.card().up; }, null, { timeout: 60000 });
  await page.waitForFunction(() => window.__ed.hub.card().ready.includes(1), null, { timeout: 10000 }); await page.waitForTimeout(1300);
}
const SCREENS = [
  ['title', async page => { await scene(page, 'title'); await advance(page, .3); }],
  ['language', open('languages')],
  ...SETTINGS.map(tab => ['settings-' + tab, open('settings', { tab })]),
  ...['keys', 'pad', 'touch'].map((p, i) => ['settings-controls-' + p, async page => { await open('settings', { tab: 'controls' })(page); await ev(page, i => { const b = document.querySelectorAll('dialog[open] .ed-ctl-tabs button')[i]; if (b) b.click(); }, i); await page.waitForTimeout(100); }]),
  ['characters', open('characters')],
  ['town-arrival', async page => { await closeAll(page); await ev(page, () => window.__ed.startGame(true)); await scene(page, 'town'); await advance(page, 1.2); }],
  ['town', async page => { await advance(page, 4); }],
  // a word with Pip: the box's pages one after another, each shown whole (interact: the rest of a page at once, then the
  // next page); the box closed after
  ['talk', async page => { await visit('pip')(page); await ev(page, TALK, false); }, { frames: 8, between: page => ev(page, TALK, true) }],
  // the shops (Pip's box closed first, its pages tapped through), the stash and the waystone
  ['vendor', async page => { await ev(page, () => { const e = window.__ed, n = e.ED.L.npcs.find(q => q.talking); for (let k = 0; k < 20 && n && n.talking; k++) { e.game.input.tap('interact'); e.game.advance(2 / 60); } }); await visit('cobb')(page); }],
  ['vendor-gamble', async page => { await ev(page, BAG); await open('vendor')(page); await ev(page, () => { const L = window.__edLoot; L.shop.tab = 'gamble'; L.shop.page = 0; }); await page.waitForTimeout(2500); }],
  ['smith', visit('harrow')], ['mystic', visit('seren')],
  // an item on the anvil, and on the altar (its lines to enchant, then the powers to imprint): the bag's rare hood
  ['smith-item', shopItem('smith')], ['mystic-item', shopItem('mystic')],
  ['mystic-powers', async page => { await shopItem('mystic')(page); await ev(page, () => { const e = window.__ed, L = window.__edLoot, S = L.stash(); for (const id of Object.keys(e.REG.powers)) S.ess[id] = 2; S.mats.core = 3; L.mystic.imp = true; }); await page.waitForTimeout(100); }],
  ['stash', open('stash')], ['waystone', open('waystone')],
  ['depth-1', async page => { await closeAll(page); await ev(page, () => window.__ed.descend(1)); await scene(page, 'level'); await advance(page, 1.2); }],
  // (the level card gone first: while it shows the notices wait, so the level-up's would not be in the HUD's column)
  ['notices', async page => { await ev(page, () => { const e = window.__ed, h = e.ED.hero; e.ED.foes.length = 0; h.inv = 99; for (let k = 0; k < 40 && e.UI.cardT > 0; k++) e.game.advance(.25); h.inv = 0; e.gainXp(h, 5000); }); await advance(page, .3); }],
  // (the panel's game time run on under it till every notice is gone: a tip, a level-up's line)
  ['bag', async page => { await ev(page, BAG); await open('inventory')(page); await advance(page, 8); }],
  // an item's tooltip: the mouse over the bag's Frenzy (its power, its affixes and what it would replace: the longest
  // tooltip), on a touch screen a finger's tap on it (its actions' buttons at the panel's foot and its tooltip, the device
  // in use staying touch). Neither showing is a screen not reached
  ['bag-tooltip', async page => { if (!(await ev(page, () => window.__ed.UI.isOpen('inventory')))) { await open('inventory')(page); await page.waitForTimeout(100); } await tipAt(page, 0); },
    { frames: 4, between: async (page, f) => { await tipAt(page, 3 * f); return true; } }],   // (then with it in the row's fourth, seventh and tenth cell: the tooltip elsewhere on the screen, clear of a touch bar's Back)
  // the character sheet: every page of it in turn (a line in focus, so what it means shows under them), then its first with
  // none in focus (the hint in its place)
  ['sheet', async page => { await ev(page, BAG); await open('inventory')(page); await ev(page, () => { const U = window.__edLoot.ui; U.tab = 'stats'; U.statPage = 0; U.focus = 'stat:0'; }); await advance(page, 8); },
    { frames: 24, between: page => ev(page, () => { const U = window.__edLoot.ui; if (U.focus === null) return false; if (U.statPage < U.statN - 1) { U.statPage++; U.focus = 'stat:0'; } else { U.statPage = 0; U.focus = null; } return true; }) }],
  ['skills', open('skills')],
  // the skill's page scrolled to its end, where it holds more than it shows (a language of taller letters on a short screen)
  ['skills-end', async page => { await ev(page, () => { const K = window.__ed.UI.panels.skills.api.K; K.pageS = 1e9; }); await advance(page, .1); }],
  ['tree', open('tree')], ['pause', open('pause')],
  ['depth-3', async page => { await closeAll(page); await ev(page, () => window.__ed.descend(3)); await scene(page, 'level'); await advance(page, 1.2); }],
  ['depth-5', async page => { await closeAll(page); await ev(page, () => window.__ed.descend(5)); await scene(page, 'level'); await advance(page, 1.2); }],
  // the Cinder King woken: the hero walks into his arena (his name's card and the boss's bar)
  ['boss', async page => { await ev(page, () => { const e = window.__ed, B = e.ED.boss, h = e.ED.hero; if (!B) return; h.x = B.x; h.y = B.y + 90; h.vx = h.vy = 0; h.inv = 3; e.game.advance(2 / 60); }); await advance(page, 1.4); }],   // (a moment's grace, as a dodge gives: the Tools' invulnerable would write over play)
  ['death', async page => { await ev(page, () => { const e = window.__ed, h = e.ED.hero; h.inv = 0; h.ghost = false; e.dealDamage(h, { amount: 1e9, var: 0, el: 'fire', src: e.ED.boss || null }); for (let k = 0; k < 60 && !e.UI.isOpen('death'); k++) e.game.advance(.25); }); await advance(page, .5); await page.waitForTimeout(100); }],   // (the fall plays in slow motion: the panel waits for it)
  ['gallery', async page => { await closeAll(page); await ev(page, () => window.__ed.game.go('gallery')); await scene(page, 'gallery'); await advance(page, .6); }],
  ['gallery-bosses', async page => { await ev(page, () => { window.__ed.galOpen('bosses'); window.__ed.galReset(); }); await advance(page, .4); }],
  ['gallery-objects', async page => { await ev(page, () => { window.__ed.galOpen('objects'); window.__ed.galReset(); }); await advance(page, .4); }],
  // the Gallery's own two reels and the playground (93-playground.js): its places, a clip, the yard in either version with
  // its band, and the side course (each on a page of the gallery's; leaving the playground gives the gallery back)
  ['gallery-playground', async page => { await ev(page, () => { window.__ed.galOpen('playground'); window.__ed.galReset(); }); await advance(page, .4); }],
  ['gallery-clips', async page => { await ev(page, () => { window.__ed.galOpen('clips', 'yard:victory'); window.__ed.galReset(); }); await advance(page, .4); }],
  ['playground', async page => { await ev(page, () => window.__ed.game.go('playground', { place: 'yard', version: 'new' })); await scene(page, 'playground'); await advance(page, .8); }],
  ['playground-chest', async page => { await ev(page, () => { const Y = window.__ed.PG.inYard, c = Y.chest; Object.assign(Y.mover, { x: c.x, y: c.y + (c.hy || 5) + 9, z: 0, vx: 0, vy: 0, facing: -Math.PI / 2 }); }); await advance(page, .5); }],
  ['playground-station', async page => { await ev(page, () => Object.assign(window.__ed.PG.inYard.mover, { x: 23 * 16 + 8, y: 22 * 16 + 30, z: 0, vx: 0, vy: 0 })); await advance(page, .5); }],
  ['playground-menu', async page => { await ev(page, () => window.__ed.UI.open('pause')); await advance(page, .3); }],
  ['playground-help', async page => { await ev(page, () => window.__ed.UI.open('settings', { tab: 'help' })); await advance(page, .5); }],
  ['playground-game', async page => { await closeAll(page); await ev(page, () => window.__ed.PG.version('game')); await advance(page, .8); }],
  ['playground-side', async page => { await ev(page, () => window.__ed.game.go('playside', { place: 'side' })); await scene(page, 'playside'); await advance(page, .8); }],
  // a 52in1 round's own card (98-hub-card.js), last: the page again as a local round of four with its card (the init script
  // puts __LT back), its card up, seat 1 ready and done cheering; then a shared world's, co-op
  ['card', page => cardUp(page, 'round,card')],
  ['card-coop', page => cardUp(page, 'round,world,card')]
];

/* ---------- playing together, and 52in1's rounds: pages of their own, standing still between the test's steps ---------- */
/** what their screens use, in the page: the party's handle (window.__ed.party) and a few hands */
const HANDS = () => {
  const X = window.__ed, Y = X.party, ED = X.ED, tick = window.__LT.tick;
  const T = window.T = { X, Y, ED, tick,
    until: (n, f) => { if (!tick(n, f)) throw new Error('not in ' + n + ' steps: ' + String(f).slice(0, 80)); },
    // a stand-in controller i: its buttons held
    pad: (i, ...on) => { window.testPads[i] = { index: i, id: 'test pad ' + i, connected: true, mapping: 'standard', timestamp: 0, axes: [0, 0, 0, 0], buttons: Array.from({ length: 17 }, (_, k) => ({ pressed: on.includes(k), value: on.includes(k) ? 1 : 0 })) }; },
    tap: (i, b) => { T.pad(i); tick(2); T.pad(i, b); tick(2); T.pad(i); tick(2); },
    // seat k played by a controller's labels, standing still
    hand: k => { const h = ED.heroes[k], keys = { interact: 'L3', potion: 'L2', s0: '□', s1: '△', s2: '○', s3: 'L1', s4: 'R1', s5: 'R2' }; h.bot = null; h.input = Object.assign(Y.makeInput(), { lastDevice: 'gamepad', name: 'P' + (k + 1), map: X.game.input.map, bound: () => true, label: a => keys[a] || 'R3', held: new Set(), suppressCode() {}, consumeAll() {}, rumble() {} }); },
    hands: () => { for (let k = 1; k < ED.heroes.length; k++) T.hand(k); },
    put: (k, x, y) => { const h = ED.heroes[k]; h.x = h.PTY_x = x; h.y = h.PTY_y = y; h.vx = h.vy = 0; h.act = null; },
    // the middle of the widest open floor, the foes gone, everyone up and round it, w apart
    calm: w => {
      for (const m of ED.foes) m.alive = false; ED.foes.length = 0; ED.boss = null; X.UI.cardT = 0; const L = ED.L, S = 16; let at = L.__open || [L.start.x, L.start.y], most = -1;
      if (!L.__open) for (let cy = 3; cy < L.h - 3; cy++) for (let cx = 3; cx < L.w - 3; cx++) { let n = 0; for (; n < 7; n++) { let ok = true; for (let a = 0; a < 16 && ok; a++) ok = X.botWalkable(L, (cx + .5) * S + Math.cos(a * Math.PI / 8) * n * S, (cy + .5) * S + Math.sin(a * Math.PI / 8) * n * S); if (!ok) break; } if (n > most) { most = n; at = [(cx + .5) * S, (cy + .5) * S]; } }
      L.__open = at;
      ED.heroes.forEach((h, k) => { if (!h.alive) X.reviveHero(h); h.inv = 0; h.z = 0; h.pts.skill = k + 1; h.pts.passive = 1; h.gold = 48250; h.potions = h.maxPotions; T.put(k, at[0] + (k % 2 ? w : -w), at[1] + (k > 1 ? w * .7 : -w * .7)); }); T.hands(); tick(40);
    },
    // a party of n at depth d, on one screen or split
    party: (n, split, d) => { X.UI.closeAll(); if (Y.PTY.vs) { X.game.go('title'); T.until(300, () => ED.mode === 'title'); } if (ED.heroes.length > 1) Y.end(); if (ED.mode !== 'level') { X.startGame(true); T.until(300, () => ED.mode === 'town'); tick(30); } for (let k = 1; k < n; k++) Y.add({ character: ['codex', 'dan', 'wanderer'][k - 1] }); Y.split(!!split); X.descend(d); tick(100); T.hands(); },
    versus: (n, split) => { X.UI.closeAll(); Y.PTY.view = split ? 'split' : 'same'; Y.versus.start(['wanderer', 'codex', 'dan', 'codex'].slice(0, n).map(id => ({ id }))); T.until(200, () => ED.mode === 'proving' && Y.PTY.vs.ready < 2.6); T.hands(); tick(4); },
    fell: k => { ED.heroes[k].inv = 0; Y.kill(k); },
    panel: (k, id) => { X.UI.closeAll(); X.UI.who = k ? ED.heroes[k] : null; X.UI.open(id); X.UI.mouse.x = X.UI.mouse.y = -1e4; tick(8); },
    // a round on the test's clock: to its 3-2-1, to GO and secs after it
    count: () => T.until(4000, () => X.HUB.phase === 'countdown' && X.HUB.now > -2.4), play: secs => { T.until(4000, () => X.HUB.now > secs); tick(2); },
    // player 1's fall, by a blow
    down: () => { const h = ED.hero; h.inv = 0; X.dealDamage(h, { amount: 1e9, var: 0, crit: false, statusChance: 0 }); tick(40); }
  };
};
const act = (fn, arg) => page => ev(page, fn, arg);   // (a screen made by a function in the page)
/** the screens of versus for n heroes: the card and the 3-2-1, the fight, one out for a moment, the result */
const VERSUS = (n, split) => { const q = `versus-${split ? 'split-' : ''}${n}`; return [
  [q + '-count', act(([n, split]) => { T.versus(n, split); }, [n, split])],
  [q, act(() => { T.until(400, () => T.Y.PTY.vs.ready <= 0); T.tick(260); T.Y.PTY.vs.t = T.X.TUNE.vsTime - 8; T.tick(3); })],
  [q + '-fallen', act(() => { T.Y.PTY.vs.t = 40; T.fell(1); T.tick(30); T.fell(0); T.tick(30); })],
  [q + '-result', act(() => { const H = T.ED.heroes; T.tick(400); H.forEach((h, k) => { h.vs.lives = 1; h.vs.ko = 11 - k; h.vs.falls = k; }); for (let k = 1; k < H.length; k++) { T.fell(k); T.tick(4); } T.until(900, () => T.X.UI.isOpen('versus')); T.tick(90); })]]; };
/** the screens of a party of n: the depth's card (its rules once for each view), in play with points to spend and its
 *  notices, a friend fallen beside player 1 (the prompt to raise him), player 1 fallen, the waystone waiting */
const PARTY = (n, split) => { const q = `party-${split ? 'split-' : ''}${n}`; return [
  [q + '-card', act(([n, split]) => { T.party(n, split, 3); }, [n, split])],
  [q, act(() => { T.calm(30); for (const h of T.ED.heroes) T.X.gainXp(h, 5000); T.tick(30); })],
  [q + '-fallen', act(() => { T.calm(8); T.tick(200); T.fell(1); T.tick(60); })],
  [q + '-down', act(() => { T.Y.raise(1); T.tick(100); T.calm(8); T.fell(0); T.tick(90); })],
  [q + '-waits', act(() => { T.Y.raise(0); T.tick(100); T.calm(8); const e = T.ED.L.exit; e.open = true; T.put(0, e.x, e.y); for (let k = 1; k < T.ED.heroes.length; k++) T.put(k, e.x + 50, e.y + 12 + 9 * k); T.tick(240); })]]; };
/** what three or four of them show that two do not: a fall, and its raising, is the same */
const few = ([q]) => !/-(fallen|down)$/.test(q);
/** a round without a card starts half a second after its place stands, on the browser's own clock: then its 3-2-1 */
const begun = async page => { for (let i = 0; i < 100; i++) { if (await ev(page, () => { T.tick(2); return T.X.HUB.phase !== 'card'; })) return; await page.waitForTimeout(50); } throw new Error('the round never started'); };
const ROUND = [['count', async page => { await begun(page); await ev(page, () => { T.count(); T.tick(2); }); }], ['', act(() => { T.play(6); })], ['rising', act(() => { T.down(); })]];
const named = (id, list) => list.map(([q, go]) => [q ? id + '-' + q : id, go]);
/** the pages: their query, and their screens in order */
const TOGETHER = [
  ['', [
    // the lobby (PLAY TOGETHER): player 1 alone, one who has yet to say he is ready, four ready, then MODE and VIEW turned
    ['lobby', act(() => { T.tick(20); T.X.UI.open('join'); T.X.UI.mouse.x = -1e4; T.tick(6); })], ['lobby-2', act(() => { T.tap(0, 9); T.tick(60); })],
    ['lobby-4', act(() => { T.tap(1, 9); T.tap(2, 9); for (const i of [0, 1, 2]) T.tap(i, 0); T.tick(90); })], ['lobby-versus', act(() => { const C = T.Y.JOIN.chosen; C.mode = 'versus'; C.view = 'split'; T.tick(10); C.mode = 'coop'; C.view = 'same'; T.tick(2); C.mode = 'versus'; C.view = 'split'; T.tick(2); })],
    ...VERSUS(2), ...VERSUS(4).filter(few), ...VERSUS(2, true), ...VERSUS(4, true).filter(few),
    ...PARTY(2), ...PARTY(4).filter(few),
    // another player's pause and bag, his name on them; a newcomer's choice of hero; the shops' prompts over the guests' heads
    ['party-pause', act(() => { T.calm(20); T.panel(1, 'pause'); })], ['party-bag', act(() => { T.panel(1, 'inventory'); })],
    ['party-town', act(() => { T.X.UI.closeAll(); T.X.goTown({ arrive: 'waystone' }); T.tick(260); T.hands(); const n = T.ED.L.npcs.find(q => q.S.service === 'smith'); T.put(1, n.x + 4, n.y + 14); T.tick(30); })],
    ...PARTY(2, true), ...PARTY(3, true).filter(few), ...PARTY(4, true).filter(few)
  ]],
  // a player joined beside player 1, from the lobby into play: his page of Settings' Controls (by a controller's buttons),
  // a newcomer's choice of hero, and his pause when his controller is gone
  ['', [['controls-player', act(() => { T.tick(20); T.X.UI.open('join'); T.tick(4); T.tap(0, 9); T.tap(0, 0); const s = window.My3D2dge.lang.upper(window.My3D2dge.t('join.start')); T.X.UI.hot.find(q => q.label === s && q.click).click(); T.until(200, () => T.ED.mode === 'town'); T.tick(200); T.X.UI.open('settings', { tab: 'controls' }); T.tick(2); const b = document.querySelectorAll('dialog[open] .ed-ctl-tabs button'); if (b.length < 4) throw new Error('no page for player 2'); b[b.length - 1].click(); T.tick(2); })],
    ['join-hero', act(() => { T.X.UI.closeAll(); T.tick(4); T.tap(1, 9); T.until(60, () => T.X.UI.isOpen('join-pick')); T.tick(30); })], ['pad-lost', act(() => { T.X.UI.closeAll(); T.tick(10); window.testPads[0] = null; T.until(120, () => T.X.UI.isOpen('pause')); T.tick(40); })]]],
  // 52in1's rounds offline (?hubtest): the race of four (the 3-2-1 over the depth's card; its clock and chips; a fall; the
  // last minute; the finish), raced against ghosts, a world shared by three in co-op and by four in versus, two moments
  ['&hubtest=round,panel&hubplayers=4', named('round', [...ROUND, ['late', act(() => { T.tick(260); T.X.HUB.limit = T.X.HUB.now + 30; T.ED.hero.inv = 9; T.tick(2); })], ['finish', act(() => { T.X.HUB.limit = 600; T.X.descend(5); T.tick(420); const B = T.ED.boss; B.spawnT = 0; T.X.dealDamage(B, { amount: 1e12, var: 0, crit: false, statusChance: 0, src: T.ED.hero }); T.until(400, () => T.ED.round.done); T.tick(30); })]])],
  ['&hubtest=round,echo,panel&hubplayers=4', named('ghosts', [['', async page => { await begun(page); await ev(page, () => {   // (as a hub's race: names of twelve letters, each with its depth or its ✓)
    const H = T.X.HUB; H.mode = 'ghost'; H.players.forEach((p, i) => { p.name = ['Maximiliana', 'Wolfgang_99', 'Sir Reginald', 'Anneliese K.'][i]; }); H.track = id => ({ last: { s: { a: String(id + 1), ok: id === 2 ? 1 : 0 } }, heard: H.now, view: () => null });
    T.play(6); const h = T.ED.hero, way = h.x > T.ED.L.w * 8 ? -1 : 1; for (const m of T.ED.foes) m.alive = false; T.ED.foes.length = 0; for (let i = 0; i < 70; i++) { h.x += 1.1 * way; T.tick(3); } }); }]])],
  ['&hubtest=round,world&hubplayers=3&hubplay=co-op', named('world', [...ROUND, ['waits', act(() => { T.tick(300); const e = T.ED.L.exit, H = T.ED.heroes; e.open = true; for (const m of T.ED.foes) m.alive = false; T.ED.foes.length = 0; T.put(0, e.x, e.y); for (let k = 1; k < H.length; k++) T.put(k, e.x + 60, e.y + 20 * k); T.tick(160); })]])],
  ['&hubtest=round,world&hubplayers=4&hubplay=versus', named('world-versus', [ROUND[0], ['', act(() => { T.play(6); })], ['rising', act(() => { T.fell(1); T.tick(20); T.fell(0); T.tick(30); })]])],
  ...[['powder-vaults', 'moment'], ['molten-throne', 'moment-boss']].map(([id, q]) => ['&moment=' + id + '&hubtest=round&hubplayers=3', named(q, [ROUND[0], ['', act(() => { T.play(2.5); })], ['failed', act(() => { T.down(); })]])]),
  ['&moment=molten-throne&hubtest=round&hubplayers=3', named('moment', [['cleared', async page => { await begun(page); await ev(page, () => { T.play(3); const B = T.ED.boss; B.spawnT = 0; T.X.dealDamage(B, { amount: 1e12, var: 0, crit: false, statusChance: 0, src: T.ED.hero }); T.until(200, () => T.ED.round.done); T.tick(30); }); }]])],
  // the card before a round (98-hub-card.js) in the modes the two above leave: a ghost race's, the moments' and versus'
  ...[['card-ghost', '&hubtest=round,card,echo&hubplayers=4'], ['card-moments', '&moment=powder-vaults&hubtest=card&hubplayers=3'], ['card-versus', '&hubtest=round,world,card&hubplayers=4&hubplay=versus']]
    .map(([q, query]) => [query, [[q, act(() => { T.until(2000, () => T.X.hub.card().up && T.X.hub.card().ready.length > 0); T.tick(90); })]]])
];

// what a screen stands on: the screens walked through before it (a place, the bag's items and the hero's level, the skills
// panel open, Pip's box closed before a shop)
const TOWN = ['talk', 'vendor', 'vendor-gamble', 'smith', 'mystic', 'smith-item', 'mystic-item', 'mystic-powers', 'stash', 'waystone', 'town'], ON = { 'town-arrival': ['title'], 'depth-1': ['town-arrival'], notices: ['depth-1'], bag: ['notices'], 'bag-tooltip': ['bag'], sheet: ['notices'], skills: ['notices'], 'skills-end': ['skills'], tree: ['notices'], pause: ['notices'],
  'depth-3': ['notices'], 'depth-5': ['notices'], boss: ['depth-5'], death: ['boss'], gallery: ['town-arrival'], 'gallery-bosses': ['gallery'], 'gallery-objects': ['gallery'], 'gallery-playground': ['gallery'], 'gallery-clips': ['gallery'], playground: ['gallery'], 'playground-chest': ['playground'], 'playground-station': ['playground'], 'playground-menu': ['playground'], 'playground-help': ['playground'], 'playground-game': ['playground'], 'playground-side': ['gallery'] };
for (const q of TOWN) ON[q] = ['town-arrival'];
/** every screen of list, and those they stand on */
const walked = list => { const out = new Set(), add = q => { if (!out.has(q)) { out.add(q); (ON[q] || []).forEach(add); } }; list.forEach(add); return out; };

/* ---------- each language at each size: the screens in order, on one page ---------- */
// (and the play file's title, play-title: index.html, whose home is Emberdeep's title with the play file's longer menu,
// D139, read with a save, its longest: CONTINUE too; read where the page walked is Emberdeep's own and the play file is
// built, on a page of its own)
const PLAY = relative(root, resolve(file)).split('\\').join('/') === 'examples/emberdeep.html' && existsSync(join(root, 'index.html')) ? `http://127.0.0.1:${server.address().port}/index.html` : null;
const results = [];
if (ONLY && ONLY.includes('play-title') && !PLAY) fail(`play-title: the play file's title is read where the page walked is examples/emberdeep.html and index.html is built (here ${file}${existsSync(join(root, 'index.html')) ? '' : ', no index.html'})`);
const playTitle = async page => {
  await SCREENS[0][1](page);
  const saved = await ev(page, () => { const e = window.__ed; e.ED.hero = e.ED.titleHero; e.saveGame(); return !!window.My3D2dge.store.get(e.characterSaveKey(), null); });
  if (!saved) throw new Error('no save made for the title\'s CONTINUE');
  await advance(page, .1);
};
/** a page at size S in lang, instrumented, its game up and its boot screen gone (read first where boot); more: the rest of its query */
async function load(S, url, lang, sid, boot, more = '') {
  const ctx = await browser.newContext(S), page = await ctx.newPage(), pageErrors = []; page.touchy = !!S.hasTouch;
  page.on('pageerror', e => pageErrors.push('page error: ' + (e && e.message || e)));
  page.on('console', m => { if (m.type() === 'error') pageErrors.push(m.text()); });
  await page.addInitScript(instrument);
  await page.goto(url + '?lang=' + lang + more);
  await page.waitForFunction(() => window.__ed && window.__ed.game && window.__LT, null, { timeout: 60000 });
  // the boot screen (the engine's, section 10c: Emberdeep's lines, the system's checks) as it shows, then gone
  if (boot) {
    const shot = join(OUT, lang, `${sid}-boot.png`), rel = relative(root, shot);
    const rec = await ev(page, () => { window.__LT.begin(); return window.__LT.end({ boot: true }); }); rec.pageErrors = pageErrors.splice(0);
    await page.screenshot({ path: shot });
    const P = problems(rec, lang, 'boot'); results.push({ lang, size: sid, screen: 'boot', shot: rel, problems: P });
    if (P.length) for (const p of P) fail(`${lang} ${sid} boot: ${line(p)}  [${rel}]`); else ok(`${lang} ${sid} boot: ${rec.dom.length} texts in the HTML  [${rel}]`);
  }
  await page.evaluate(() => Promise.race([window.__ed.game.booted, new Promise(r => setTimeout(r, 30000))]));
  if (more) await ev(page, () => { const b = document.getElementById('e3-boot'); if (b) b.remove(); });   // (a still page's boot screen fades on a clock that stands)
  else await page.waitForFunction(() => { const b = document.getElementById('e3-boot'); return !b || b.hidden || getComputedStyle(b).display === 'none' || b.classList.contains('out'); }, null, { timeout: 30000 }).catch(() => {});
  return { ctx, page, pageErrors };
}
/** a screen: go, its frames read and its screenshot taken, then what it shows held to its language (want: where it was asked for) */
async function read(page, S, lang, sid, name, go, o, pageErrors, want = true) {
  const shot = join(OUT, lang, `${sid}-${name}.png`), rel = relative(root, shot);
  try {
    if (!page.touchy && name !== 'bag-tooltip') { await page.mouse.move(S.viewport.width - 2, S.viewport.height / 2); await ev(page, () => { const m = window.__ed.UI.mouse; m.x = m.y = -1e4; }); }   // (a resting mouse's tooltip would cover the next screen)
    await go(page);
    await ev(page, () => window.__LT.begin());
    for (let f = 0; f < (o.frames || 1); f++) { if (f && o.between && !(await o.between(page, f))) break; await ev(page, () => window.__LT.step()); }
    const rec = await ev(page, () => window.__LT.end());
    rec.pageErrors = pageErrors.splice(0); rec.touchy = page.touchy;
    await page.screenshot({ path: shot });
    if (!want) return;
    const P = problems(rec, lang, name);
    results.push({ lang, size: sid, screen: name, shot: rel, problems: P, texts: rec.texts.length, dom: rec.dom.length });
    if (DUMP) writeFileSync(shot.replace(/\.png$/, '.json'), JSON.stringify({ texts: rec.texts, boxes: rec.boxes, rects: rec.rects, touch: rec.touch, wraps: rec.wraps, fills: rec.fills.slice(0, 400), dom: rec.dom, dialogs: rec.dialogs, missing: rec.missing }, null, 1));
    if (P.length) for (const p of P) fail(`${lang} ${sid} ${name}: ${line(p)}  [${rel}]`);
    else ok(`${lang} ${sid} ${name}: ${rec.texts.length} texts drawn, ${rec.dom.length} in the HTML  [${rel}]`);
  } catch (e) {
    await page.screenshot({ path: shot }).catch(() => {});
    fail(`${lang} ${sid} ${name}: could not be reached (${String(e && e.message || e).split('\n')[0]})  [${rel}]`);
  }
}
for (const lang of LANGS) {
  mkdirSync(join(OUT, lang), { recursive: true });
  for (const sid of SIZE_IDS) {
    const S = SIZES[sid]; if (!S) { console.error('no size ' + sid); continue; }
    console.log(`\n${lang}, ${sid} (${S.viewport.width} x ${S.viewport.height}${S.deviceScaleFactor ? ' at ' + S.deviceScaleFactor + 'x, touch' : ''})`);
    const only = SIZE_ONLY[sid] ? SIZE_ONLY[sid].filter(q => !ONLY || ONLY.includes(q)) : ONLY, mine = only ? only.filter(q => q === 'boot' || SCREENS.some(s => s[0] === q)) : null;
    // the walk, the pages of playing together and the play file's title, each on pages of its own, side by side
    const walk = async () => {
      if (mine && !mine.length) return;
      const { ctx, page, pageErrors } = await load(S, URL0, lang, sid, !only || only.includes('boot')), way = mine && walked(mine); let left = mine ? mine.filter(q => q !== 'boot').length : -1;
      for (const [name, go, o = {}] of SCREENS) {
        if (left === 0) break;   // (the walk ends with the last screen asked for)
        if (way && !way.has(name)) continue;
        await read(page, S, lang, sid, name, go, o, pageErrors, !mine || mine.includes(name)); if (mine && mine.includes(name)) left--;
      }
      await ctx.close();
    };
    const together = async () => {
      for (const [query, list] of TOGETHER) {
        const last = only ? Math.max(...list.map((q, i) => only.includes(q[0]) ? i : -1)) : list.length - 1; if (last < 0) continue;
        let P0 = null;
        try {
          P0 = await load(S, URL0, lang, sid, false, '&still=1&seed=1' + query); await ev(P0.page, HANDS);
          for (const [name, go] of list.slice(0, last + 1)) await read(P0.page, S, lang, sid, name, go, {}, P0.pageErrors, !only || only.includes(name));
        } catch (e) { fail(`${lang} ${sid} ${list[0][0]}: its page could not be reached (${String(e && e.message || e).split('\n')[0]})`); }
        if (P0) await P0.ctx.close();
      }
    };
    const playFile = async () => {
      if (!PLAY || (only && !only.includes('play-title'))) return;
      let P0 = null;
      try { P0 = await load(S, PLAY, lang, sid, false); await read(P0.page, S, lang, sid, 'play-title', playTitle, {}, P0.pageErrors); }
      catch (e) { fail(`${lang} ${sid} play-title: could not be reached (${String(e && e.message || e).split('\n')[0]})`); }
      if (P0) await P0.ctx.close();
    };
    await Promise.all([walk(), together(), playFile()]);
  }
}
await browser.close(); server.close();
// the distinct problems: one a text and a check, with the screens it showed on (the HUD's is on every screen with the HUD)
const groups = new Map();
for (const R of results) for (const P of R.problems) for (const it of P.items) {
  const key = R.lang + '\u0000' + P.check + '\u0000' + it.k, G = groups.get(key) || { lang: R.lang, check: P.check, text: it.k, where: it.d, on: [], shot: R.shot };
  if (!G.on.includes(R.size + ' ' + R.screen)) G.on.push(R.size + ' ' + R.screen); groups.set(key, G);
}
const distinct = [...groups.values()].sort((a, b) => LANGS.indexOf(a.lang) - LANGS.indexOf(b.lang) || a.check.localeCompare(b.check) || b.on.length - a.on.length);
writeFileSync(join(OUT, 'report.json'), JSON.stringify({ page: file, langs: LANGS, sizes: SIZE_IDS, screens: results.map(R => ({ lang: R.lang, size: R.size, screen: R.screen, shot: R.shot, problems: R.problems.length })), distinct }, null, 1));
if (distinct.length) {
  console.log(`\nthe distinct problems (${distinct.length}; each with the screens it showed on; ${relative(root, join(OUT, 'report.json'))} has them all):`);
  for (const G of distinct) console.log(`  ${G.lang} | ${G.check}: ${G.where}\n      on ${G.on.length > 6 ? G.on.slice(0, 6).join(', ') + ` and ${G.on.length - 6} more` : G.on.join(', ')}  [${G.shot}]`);
}
const secs = Math.round((Date.now() - T0) / 1000);
console.log(failures.length ? `\nFAILED ${failures.length} in ${secs} s: ${distinct.length} distinct problems (screens in ${relative(root, OUT)})` : `\nall passed in ${secs} s: ${results.length} screens in ${LANGS.join(', ')} (${relative(root, OUT)})`);
process.exit(failures.length ? 1 : 0);
