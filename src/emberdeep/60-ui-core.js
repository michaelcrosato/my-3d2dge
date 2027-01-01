/* =============================================================================
 * UI: the HUD, a small immediate-mode widget kit, panels (pause, settings, death, waystone, bag) and tooltips
 * Everything is pixel art drawn in r.overlay (screen pixels). Widgets register hot rectangles while they draw;
 * the next update resolves clicks against them. A PANEL is UI.def(id, { title, modal, w, h, open(data), close(),
 * update(dt), draw(g, x, y, w, h) }) and UI.open(id, data) shows it; Esc closes the top one. Modal panels
 * pause the level (the town keeps living behind them).
 * Its words are lines (60-ui-core.lines.json: hud.* the HUD, ui.* the tables Settings shows, pause.*, death.*,
 * waystone.*, card.* the level card; DESIGN.md, Words); UI_dec, UI_time and UI_fit below are the number, clock and
 * room helpers the windows of 61 to 64 use too (00-core's TXCAPS the capitals one).
 * ============================================================================= */
const UI = {
  mouse: { x: -99, y: -99, cx: 0, cy: 0, down: false, active: false, wheel: 0, finger: false, id: null, x0: 0, y0: 0, far: Infinity, up: null },
  panels: {}, stack: [], hot: [], nextHot: [], tip: null, drag: null, tap: null, hotItem: null, focus: 0, keyNav: false, keyT: -1e9, cardT: 0, card: null, hudLeftW: 0, barTop: undefined,
  /* the HUD's frame on a phone (screen pixels): l t r b keep it out of the notch, the status bar and the home bar, and
     b lifts the HUD bar over the touch buttons on a screen held upright; barB is how far down the touch buttons at the
     top reach (the minimap, the boss bar and the notices go under them). HUD_layout in 61-controls sets them */
  frame: { l: 0, t: 0, r: 0, b: 0, barB: 0, barL: 0, actL: 0, actR: 0, actT: 0, pan: null, midB: 0, barT: 0 }, hotO: null,   // (pan: 52in1's scores over a corner of a race's round, { l, r, b } in the frame; midB: where the middle starts under them on a screen held upright; barT: the top of the buttons there)
  who: null,   // the hero whose panel is open, null for player 1's (UI_openFor; cleared as the last panel closes: UI_hero, UI_in)
  by: null,    // the input of a player who has the panel open before he has a hero (he chooses one: 85-join.js), else null
  def(id, spec) { spec.id = id; this.panels[id] = spec; return spec; },
  top() { return this.stack.length ? this.panels[this.stack[this.stack.length - 1].id] : null; },
  isOpen(id) { return this.stack.some(s => s.id === id); },
  get modal() { return this.stack.some(s => this.panels[s.id] && this.panels[s.id].modal !== false); },
  open(id, data) { if (HUB.active && (id === 'pause' || id === 'death' || id === 'settings')) return;   // (nothing leaves a 52in1 round: Esc, Options, a lost focus and a fall open none of them, 98-hub.js)
    const P0 = this.panels[id]; if (!P0) return; if (this.isOpen(id)) return this.close(id); const K = UI_in(); this.stack.push({ id, data }); this.focus = 0; this.keyNav = K.lastDevice === 'gamepad' || performance.now() - this.keyT < 250; if (P0.open) P0.open(data); sfx('select'); K.clear(); BUS.emit('panel', { id, h: UI_hero() }); },   // (heard by the tips: whoever has opened his bag is not told of it, 94-tips.js)
  close(id) { const i = id ? this.stack.findIndex(s => s.id === id) : this.stack.length - 1; if (i < 0) return; const K = UI_in(), s = this.stack.splice(i, 1)[0], P0 = this.panels[s.id]; if (!this.stack.length) this.who = null; if (P0 && P0.close) P0.close(s.data); this.focus = 0; sfx('cancel', { vol: .5 }); K.clear(); },
  closeAll() { while (this.stack.length) this.close(); },
  data(id) { const s = this.stack.find(q => q.id === id); return s && s.data; }
};
/** the hero whose panel is open (its owner: UI.who, else player 1's), and his player's keys: a panel reads them for its
 *  rows, its tabs and its pages, and its words name them (keyLabel's default, 61-controls.js); the pointer and touch stay
 *  player 1's (DESIGN.md, Several heroes). An owner whose controller is gone lends his panel to another player (JOIN_hand) */
function UI_hero() { return UI.who || ED.hero; }
function UI_in() { const h = UI_hero(), K = UI.by || (h && !h.net && heroKeys(h)) || game.input; return UI.stack.length && ED.heroes.length > 1 && !ED.net && JOIN_lost(K) ? JOIN_hand(K) : K; }   // (h.net: a player of another device, whose panels are his own copy's)
/** open a panel for hero h: he owns it while it is open (with none open; a refused open leaves no owner). Player 1's is
 *  UI.open */
function UI_openFor(h, id, data) {
  const none = !UI.stack.length; if (none) UI.who = heroSeat(h) ? h : null;
  UI.open(id, data); if (none && !UI.stack.length) UI.who = null;
}
/** ?noui while a scene plays (91-attract.js): only the picture, no word over it (the HUD hides with UI.hideHud; the
 *  labels, bubbles, plaques and the talk box ask this). The title as it opens keeps everything */
function UI_bare() { return NOUI && !!ED.staged; }
/* ---------- words: the helpers every window uses (00-core's TX, CAPS, NUM, fmt and pct are the rest) ---------- */
/** v with d decimals in the player's language (3.5, 3,5 in German), never grouped: a regeneration, a cooldown */
const UI_dec = (v, d = 1) => E.lang.num(+v || 0, { minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: false });
/** a clock of seconds, as m:ss in the player's digits (3:07) */
const UI_time = v => NUM(Math.floor(v / 60)) + ':' + E.lang.num(Math.floor(v % 60), { minimumIntegerDigits: 2, useGrouping: false });
/** s cut a whole letter at a time (E.lang.pieces: a Hindi letter or an emoji is one) until s + tail fits in w pixels
 *  (font options o), three letters kept at least, a '.' where it was cut: a name too long for its column. A value
 *  isolated in a right-to-left line (E.t's U+2068 ... U+2069) and cut keeps its closing mark */
function UI_fit(s, w, o, tail = '') {
  const L = E.lang.pieces(String(s), 'grapheme'); let cut = false;
  while (L.length > 3 && E.font.width(L.join('') + tail, o) > w) { L.pop(); cut = true; }
  if (!cut) return String(s);
  const out = L.join('').replace(/\s+$/, '') + '.', open = out.split('\u2068').length - out.split('\u2069').length;
  return out + '\u2069'.repeat(Math.max(0, open));
}
/** As few rows as will hold the line, nearly equal in length. A prompt (one per hero) or notice keeps its rows until
 *  its words or the available room change. A level card already keeps its whole layout. */
const UI_wrapped = new WeakMap();
function UI_rows(s, w, owner) {
  const last = owner && UI_wrapped.get(owner); if (last && last.s === s && last.w === w) return last.rows;
  let rows = E.font.wrap(s, w);
  if (rows.length > 1) {
    let lo = w * .4, hi = w;
    while (hi - lo > 3) { const mid = (lo + hi) / 2; if (E.font.wrap(s, mid).length <= rows.length) hi = mid; else lo = mid; }
    rows = E.font.wrap(s, Math.ceil(hi));
  }
  if (owner) UI_wrapped.set(owner, { s, w, rows }); return rows;
}
/* ---------- room: the HUD and the windows are laid out in the pixel font's rows (9 px, 5 in the tiny one); a language
   the device's font draws (E.lang.big: Chinese, Arabic ...) has taller rows (section 6b), and a language whose words run
   right to left starts a box's rows at its right edge. Each helper gives the English exactly as it was ---------- */
/** the pixels a row of text gains in this language over the pixel font's own (o: the text's options; 0 in English) */
function UI_up(o) { o = typeof o === 'number' ? { scale: o } : o || {}; if (!E.lang.big) return 0; const sc = Math.max(1, Math.round(o.scale || 1)); return E.font.height(1, o) - ((o.font || E.font.default) === 'tiny' ? 5 : 9) * sc; }
/** a step of n pixels from one row to the next (counted in the pixel font), here at least the taller row and a pixel of
 *  the English gap (the device's letters keep their own room above and below) */
function UI_lh(n, o) { o = typeof o === 'number' ? { scale: o } : o || {}; if (!E.lang.big) return n; const rows = E.font.height(1, o), sc = Math.max(1, Math.round(o.scale || 1)), r0 = ((o.font || E.font.default) === 'tiny' ? 5 : 9) * sc; return Math.max(n, rows + Math.min(sc, n - r0)); }
/** where a row of the HUD's small labels that ends at the screen's foot H is drawn: at y, higher by its growth where the
 *  letters are taller and two pixels clear of the edge (a TV's normal font: Arabic's hang under their row) */
const UI_rise = (y, H) => E.lang.big ? Math.min(y - UI_up(UI_tf()), H - 2 - E.font.height(1, UI_tf())) : y;
/** half a row's growth: a text drawn that much higher keeps its row's middle where the English row had it */
function UI_mid(o) { return Math.floor(UI_up(o) / 2); }
/** a box n pixels tall round one row of text, grown in this language to hold it (and a pixel over and under) */
function UI_bh(n, o) { return E.lang.big ? Math.max(n, E.font.height(1, o) + 2) : n; }
/** about where the pixel font's letters start in a row of this language (the device's taller rows set them lower): an
 *  icon beside a number or a word keeps to them (0 in English) */
function UI_px(o) { return E.lang.big ? UI_mid(o) + 1 : 0; }
/** how much higher to draw s (o: its options) so a text the pixel font draws whole (a number, a key's letter) keeps its
 *  English place in this language's taller row: its row grows, its letters don't (0 in English) */
function UI_nm(s, o) { return E.lang.big && E.font.covers(String(s), o) ? UI_px(o) : 0; }
/** how tall a big number or word s stands at scale k, with its depth: the 3-2-1 and GO (the pixel font's digits keep their
 *  English height in a language of taller letters: UI_nm raises them to their place) */
const HUD_numH = (s, k) => (E.font.covers(s) ? 9 * k : E.font.height(1, { scale: k })) + Math.ceil(k / 2) + 3;
/** where a row of text sits in a box at y, h tall: the pixel font's capitals in its middle, as English has it, or the
 *  whole taller row in its middle */
function UI_ty(y, h, o) { return y + Math.round((h - (E.lang.big ? E.font.height(1, o) : ((o && o.font) === 'tiny' ? 5 : 7) * ((o && o.scale) || 1))) / 2); }
/** a row the game wrapped itself (E.font.wrap), in a box from x, w wide: [x, options] to draw it from the box's left
 *  edge, or in a right-to-left language from its right edge (E.font.text's own wrap does the same) */
function UI_rtl(x, w, o) { return E.lang.dir === 'rtl' && (!o || !o.align || o.align === 'left') ? [x + w, Object.assign({}, o, { align: 'right' })] : [x, o || {}]; }
/** the column the k-th of n things laid side by side stands in, counted from the left: k, or in a right-to-left language
 *  from the right, where a reader starts */
const UI_col = (k, n) => E.lang.dir === 'rtl' ? n - 1 - k : k;
/** the arrow before a line that leads on, and before one that leads back: the way the language reads */
const UI_ON = E.lang.dir === 'rtl' ? '◂ ' : '▸ ', UI_BACK = E.lang.dir === 'rtl' ? '▸ ' : '◂ ';
/** open panel P0's rectangle on a screen W x H, [x, y, w, h]: in its middle, or where it says, clear of the touch bar's Back
 *  where it fits (drawPanels) */
function UI_panelAt(P0, W, H) {
  const w = typeof P0.w === 'function' ? P0.w(W, H) : Math.min(P0.w || 240, W - 8), h = typeof P0.h === 'function' ? P0.h(W, H) : Math.min(P0.h || 180, H - 8);
  const x = P0.x !== undefined ? (typeof P0.x === 'function' ? P0.x(W, w) : P0.x) : Math.round((W - w) / 2), bb = TOUCH.el ? UI.frame.barB + 2 : 0;
  let y = P0.y !== undefined ? P0.y : Math.round((H - h) / 2); if (P0.y === undefined && y < bb && bb + h <= H) y = bb;
  return [x, y, w, h];
}
/** the open panels' rectangles (the modal ones), worked out once a step: what drawPanels draws over the HUD */
const UI_OVER = { at: -1, n: 0, W: 0, H: 0, list: [] };
function UI_over() {
  const O = UI_OVER, W = game.W, H = game.H, n = UI.stack.length; if (O.at === game.real && O.n === n && O.W === W && O.H === H) return O.list;
  Object.assign(O, { at: game.real, n, W, H }); return O.list = UI.stack.map(q => UI.panels[q.id]).filter(P0 => P0 && P0.modal !== false).map(P0 => UI_panelAt(P0, W, H));
}
/** would an open panel cover part of the rectangle x, y (w x h, in the HUD's frame) and not all of it */
function UI_cut(x, y, w, h) {
  if (!UI.stack.length) return false;
  const o = UI.hotO || [0, 0], x0 = x + o[0], y0 = y + o[1];
  return UI_over().some(([X, Y, W, H]) => x0 < X + W && x0 + w > X && y0 < Y + H && y0 + h > Y && !(x0 >= X && y0 >= Y && x0 + w <= X + W && y0 + h <= Y + H));
}
/** a word of the HUD: E.font.text, but left out whole while an open panel would cover part of it, so none shows half under
 *  one or a sliver past its edge; and in a split's view while the card once over every view would stand over it (SPL_once).
 *  Every word of the HUD (the plates', the scores', a 52in1 round's) is drawn with it */
function UI_say(g, s, x, y, c, o = {}) {
  const once = SPL.inView && SPL_once();
  if (UI.stack.length || once) {
    const t = String(s), w = E.font.width(t, o), fl = o.font === 'tiny' ? 5 : 7, own = !E.lang.big || E.font.covers(t, o), x0 = o.align === 'center' ? x - w / 2 : o.align === 'right' ? x - w : x;
    const B = own ? [x0, y + UI_px(o), w, fl + (/[gjpqy,;()[\]]/.test(t) ? 2 : 0)] : [x0 - 1, y - 1, w + 2, E.font.height(1, o) + 2], O = UI.hotO || [0, 0];
    if (UI_cut(...B) || (once && B[0] + O[0] < once[2] && B[0] + O[0] + B[2] > once[0] && B[1] + O[1] < once[3] && B[1] + O[1] + B[3] > once[1])) return null;   // (its letters, where the pixel font draws them; else its row and a pixel round it)
  }
  return E.font.text(g, s, x, y, c, o);
}
/** hints in a line ('Click: equip', 'Drag: move' ...), joined by '  \u2022  ' into rows no wider than w (a hint too wide alone
 *  wrapped): one row where they fit, as English has them */
function UI_hintRows(parts, w, o, sep = '  •  ') {
  const rows = []; let cur = '';
  for (const p of parts.filter(Boolean)) {
    const t = cur ? cur + sep + p : p;
    if (!cur || E.font.width(t, o) <= w) { cur = t; continue; }
    rows.push(cur); cur = p;
  }
  if (cur) rows.push(cur);
  return rows.flatMap(r => E.font.width(r, o) <= w ? [r] : E.font.wrap(r, w, o));
}
canvas.setAttribute('aria-label', TX('ui.canvas'));   // (the page's own, in the template, is the English until now)
/* the mouse in screen pixels (the canvas scale and letterbox undone). A panel opened from the keyboard starts in key navigation.
   UI.mouse is the pointer that presses, followed by its own id from its press to its lift: a mouse, or a finger that
   isn't steering the stick. While it is down no other pointer moves it or lets it go (the stick's thumb landing or
   lifting, a second finger, a touch button let go), so a press, its drag and its tap are that finger's alone. id: its
   pointer; finger: what pressed, so a press decides by it, whatever was used last; x0 y0: where it landed (CSS px); far:
   the most it has wandered from there, every move and its lift counted; up: where it lifted (screen px; null: cancelled) */
addEventListener('keydown', e => {
  UI.keyT = performance.now();
  // A page key can be up again before PRG_treeUpdate sees the press. Remember it for that step alone.
  if (!e.repeat && UI.top()?.id === 'tree' && PRG_V.sum && PRG_V.sumMore) PRG_V.pageKey = e.code === 'PageUp' || e.code === 'PageDown' ? e.code : null;
});
/** does pointer event e move UI.mouse: a mouse while no finger presses, or the finger that presses (never the stick's) */
const UI_mine = e => e.pointerType === 'mouse' ? !(UI.mouse.down && UI.mouse.id !== e.pointerId) : UI.mouse.down && e.pointerId === UI.mouse.id;
canvas.addEventListener('pointermove', e => { const M = UI.mouse; if (!UI_mine(e)) return; M.cx = e.clientX; M.cy = e.clientY; M.active = true; UI.keyNav = false; if (M.down) M.far = Math.max(M.far, Math.hypot(e.clientX - M.x0, e.clientY - M.y0)); });
canvas.addEventListener('pointerdown', e => {
  const M = UI.mouse, stick = e.pointerType !== 'mouse' && game.input.stickOn && e.pointerId === game.input.stickId;   // (the engine's listener, first, has started the stick for a finger on open ground)
  if (stick || (M.down && e.pointerId !== M.id && !e.isPrimary)) return;   // the stick's thumb steers; a finger landing while another presses presses nothing (two are the tree's pinch). A primary pointer (a mouse, a touch with no other finger down) always presses
  if (M.down && e.button === 0 && e.pointerId !== M.id) game.input.release('Act:click');   // (it takes the press from one whose lift never came: that one's touch press lets go, so this one's is a press; its tap is gone with its id, UI_tapped)
  M.cx = e.clientX; M.cy = e.clientY; M.finger = e.pointerType !== 'mouse';
  if (e.button === 0) Object.assign(M, { down: true, id: e.pointerId, x0: e.clientX, y0: e.clientY, far: 0, up: null });
});
/** the pointer that presses lifts (cancel: the browser took it, never a tap): UI.mouse lets go, a finger's touch press
 *  (61-controls) with it. Any other pointer's lift is none of its business */
function UI_lift(e, cancel) {
  const M = UI.mouse; if (!M.down || e.pointerId !== M.id || (e.pointerType === 'mouse' && e.button !== 0)) return;   // (a mouse's other button let go while the left is held: still pressed)
  M.far = cancel ? Infinity : Math.max(M.far, Math.hypot(e.clientX - M.x0, e.clientY - M.y0)); M.up = cancel ? null : UI_hud(e.clientX, e.clientY);
  M.down = false; UI.drag = null;
  if (e.pointerType !== 'mouse') { M.lift = true; game.input.release('Act:click'); }   // (a finger has no hover: once the step has taken its tap, the pointer leaves, updateUI)
}
addEventListener('pointerup', e => UI_lift(e, false));
addEventListener('pointercancel', e => UI_lift(e, true));
canvas.addEventListener('wheel', e => { UI.mouse.wheel += Math.sign(e.deltaY); }, { passive: true });
/** a page point (CSS px) in the HUD's screen pixels [x, y] */
function UI_hud(cx, cy) { const sc = game.screen, p = sc.clientToScreen(cx, cy); return [p[0] - sc.ix, p[1] - sc.iy]; }
function mouseHUD() { const p = UI_hud(UI.mouse.cx, UI.mouse.cy); UI.mouse.x = p[0]; UI.mouse.y = p[1]; return UI.mouse; }
/** the press made by pointer id (UI.mouse.id as it pressed) lifted where it landed: it was that pointer's own (no other
 *  has pressed since), it is up, and it never wandered 12 CSS px from where it landed, every move and its lift counted.
 *  The engine's tap (input.clicked()), but its own finger's alone: another finger landing, steering or lifting meanwhile
 *  changes nothing, and a flick, however quick, is never one */
const UI_tapped = id => UI.mouse.id === id && !UI.mouse.down && UI.mouse.far < 12;
/** register a hot rectangle (inside draw). o: { click, rclick, tip: lines | () => lines, drag(mx, my), key, aiming() } */
function hot(x, y, w, h, o) { if ((UI.hudPass || UI.underPass) && UI.modal) return false;   // under a modal panel the HUD and the panels below it are display only
  if (UI.hotO) { x += UI.hotO[0]; y += UI.hotO[1]; }   // drawn inside the HUD's frame: the rectangle in screen pixels
  const V = SPL.on && game.r.viewport; if (V) { const x1 = Math.min(x + w, V.x + V.w), y1 = Math.min(y + h, V.y + V.h); x = Math.max(x, V.x); y = Math.max(y, V.y); w = x1 - x; h = y1 - y; if (w <= 0 || h <= 0) return false; if (heroSeat(SPL_heroAt(V.i))) { if (!o.tip) return false; o = { tip: o.tip, label: o.label, aiming: o.aiming }; } }   // (a split's view: what it shows of it. Over another player's the mouse, which is player 1's, reads and presses nothing: he aims there)
  UI.nextHot.push(Object.assign({ x, y, w, h }, o)); const m = UI.mouse; return m.x >= x && m.x < x + w && m.y >= y && m.y < y + h; }
/** the screen is held upright (a phone in portrait): panels lay out for it */
const UI_tall = () => game.H > game.W * 1.3;
/** a screen read from a sofa (a window 1,600 CSS px wide or more: a TV, a big monitor), as Settings' own large type
 *  takes it: text a player must read (tooltips, totals, the HUD's numbers and labels) is drawn in the normal font there,
 *  not the 3 x 5 tiny one; tf(o) adds { font: 'tiny' } to a text's options only off a TV */
let UI_wide = null; game.screen.listeners.push(() => { UI_wide = null; });   // (asked thirty times a frame, and a browser looks its page over each time: read once a size)
const UI_tv = () => UI_wide === null ? (UI_wide = typeof innerWidth === 'number' && innerWidth >= 1600) : UI_wide, UI_tf = (o = {}) => UI_tv() ? o : Object.assign({}, o, { font: 'tiny' });
/** UI_tf for a text s with only w pixels: the normal font on a TV where s fits in w, else the tiny one */
const UI_tfit = (s, w, o = {}) => UI_tv() && E.font.width(s) <= w ? o : Object.assign({}, o, { font: 'tiny' });
/** the skill slots' keys in a line under the slots (on a TV, where a slot's corner is too small for LMB in the normal
 *  font): each centred at mid(i) in the normal font, but one too wide to keep 2 px clear of its neighbours and inside
 *  x0..x1 (a slot rebound to Shift beside Ctrl) the tiny one there, so no two run together. Returns each key's options */
function UI_keyFonts(keys, mid, x0, x1) {
  const n = keys.length, kf = keys.map(() => ({})), kw = i => E.font.width(keys[i], kf[i]);
  for (let pass = 0, hit = true; hit && pass < n; pass++) {
    hit = false;
    for (let b = 0; b <= n; b++) {   // the room between key b - 1 and key b (x0 before the first, x1 after the last)
      const a = b - 1, L = a < 0 ? x0 - 1 : mid(a) + kw(a) / 2 + 1, R = b >= n ? x1 + 1 : mid(b) - kw(b) / 2 - 1;
      if (L > R) { const j = a < 0 ? b : b >= n ? a : kw(a) >= kw(b) ? a : b; if (!kf[j].font) { kf[j] = { font: 'tiny' }; hit = true; } }
    }
  }
  return kf;
}
/** how many game pixels make a finger's target (44 CSS pixels) on this screen */
const UI_finger = () => { const sc = game.screen; return Math.ceil(44 * (sc.dpr || 1) / (sc.S || 1)); };
const inRect = (m, r0) => m.x >= r0.x && m.x < r0.x + r0.w && m.y >= r0.y && m.y < r0.y + r0.h;
/** A mouse aims through a skill slot in a fight. Ask at both hover and press: a foe may wake between two draws.
 *  A finger still has its tap, including the first tap after using the mouse or a controller. */
const UI_overHot = (m, r) => inRect(m, r) && (m.finger || !r.aiming || !r.aiming());
/** run every step before the world: clicks, drags, Esc, the panel's own update. Returns true when the world should wait */
function updateUI(dt) {
  const inp = game.input, K = UI_in(), m = mouseHUD();   // (inp: player 1's pointer, touch and swipes; K: the panel owner's keys)
  syncTouchControls();
  if (UI.top() && UI.top().grabs && UI.top().grabs()) { UI.top().update(dt); return true; }   // (it waits for a key to be chosen: that press is nothing else's, 61-controls.js)
  UI.cardT -= dt; UI.updAt = performance.now();
  NT_pull(); NT_age(dt); RUN_step(dt);
  // a hero's stash is fitted once (an old save's, or none): its items' uids stay above every new item's (42-inventory)
  for (let k = 0; k < ED.heroes.length; k++) { const h0 = ED.heroes[k], seen = k ? h0.stashSeen : UI.stashSeen; if (h0.stash !== seen && typeof LOT_stash === 'function' && !ED.demo) { LOT_stash(h0); if (k) h0.stashSeen = h0.stash; else UI.stashSeen = h0.stash; } }
  let over = null; for (let i = UI.hot.length - 1; i >= 0; i--) if (UI_overHot(m, UI.hot[i])) { over = UI.hot[i]; break; }   // the topmost rect (panels draw after the HUD)
  if (UI.drag && UI.mouse.down) UI.drag(m.x, m.y);
  // a rect that acts (click, drag, right click) takes the mouse buttons; one that only shows a tooltip (the orbs, the minimap,
  // buff and element icons) lets the swing through, so aiming at a monster behind the HUD still attacks
  const acts = !!over && !!(over.click || over.drag || over.rclick), pc = inp.pressed('click'), prc = inp.pressed('rclick');   // (a press in a hit-stop's step, where updateUI doesn't run, is the first step's after it: the engine keeps it)
  // under a finger a rect's click waits for its tap (UI.tap): the finger that pressed (its own pointer: another landing,
  // steering or lifting meanwhile changes nothing) lifts inside the rect it pressed, never having wandered 12 CSS px from
  // where it landed (UI_tapped), the same panel on top. So no flick, in any direction and however quick, presses what it
  // began on (a pause row, a depth, a button, a tab, the points chip): it goes on to do what a flick does. The rect is
  // judged as it was pressed, so one the finger's own layout has redrawn since still takes its tap (a mouse's or a pad's
  // six skill slots that a finger's SKILL BAR replaces, a loot tab grown a finger tall). The press itself decides
  // (UI.mouse.finger), not the device used last; a mouse acts on the press as before
  if (pc) { if (acts) { if (over.drag) { if (UI.mouse.down) UI.drag = over.drag; over.drag(m.x, m.y); } if (over.click) { if (UI.mouse.finger) UI.tap = { r: over, id: UI.mouse.id, top: UI.top() }; else over.click(); } inp.suppressCode('Mouse0'); } else if (UI.modal) inp.suppressCode('Mouse0'); }
  const tp = UI.tap; if (tp && !(UI.mouse.down && UI.mouse.id === tp.id)) {   // (its own pointer lifted, or another took the press)
    UI.tap = null; const r = tp.r, u = UI.mouse.up, same = over && over.x === r.x && over.y === r.y && over.w === r.w && over.h === r.h;
    if (UI_tapped(tp.id) && u && inRect({ x: u[0], y: u[1] }, r) && UI.top() === tp.top) ((same && over.click) || r.click)();   // (the rect as drawn now where it is unchanged, else as pressed: the loot panels' own press may be drawn over it since)
  }
  if (prc) { if (over && over.rclick) { over.rclick(); inp.suppressCode('Mouse2'); } else if (UI.modal || acts) inp.suppressCode('Mouse2'); }
  if (acts || (over && UI.modal)) { inp.suppressCode('Mouse0'); inp.suppressCode('Mouse2'); }
  const P0 = UI.top(); let sw = inp.swipe();
  // a flick on a loot panel, in any direction, is never a press however fast (the finger may lift before a step sees it
  // move): a button, a tab, a parcel or a grid's cell it began on doesn't act; an item it began on is a drag only where it
  // ends on a place an item goes (a worn slot, the counter that sells, the anvil, a stash tab, but not the rail's tabs on
  // its side, which stand beside the bag where a flick that turns the page ends), and is otherwise let go where it was,
  // never clicked nor dropped on the ground, while the flick turns the page or does nothing
  const LP = sw && P0 && LOT_UI.active && LOT_UI.press;
  if (LP && !LP.it) LP.moved = true;
  else if (LP) {
    if (LOT_UI.targets.some(t => (t.kind === 'slot' || t.kind === 'sell' || t.kind === 'anvil' || (t.kind === 'stashTab' && !t.rail)) && LOT_in(UI.mouse, t.x, t.y, t.w, t.h))) { LP.moved = true; inp.swipe(true); sw = null; }
    else { LOT_UI.press = null; if (!(P0.flicks && P0.flicks(sw.dir))) { inp.swipe(true); sw = null; } }
  }
  // ○ (Esc) backs out one layer: a panel's back() takes it first (a skill waiting for its slot, the tree's totals, a
  // sale waiting to be confirmed), then the panel closes. Death has no way back: it asks for a choice
  if (K.pressed('pause') && !(P0 && K.pressed('cancel'))) { if (P0) UI.close();   // (Options closes a panel whole; Esc, pause and cancel at once, backs out a layer as ○ does)
    else if (ED.mode === 'level' || ED.mode === 'town' || ED.mode === 'proving') UI.open('pause'); else if (ED.mode === 'gallery') game.go('title'); }
  else if (P0 && K.pressed('cancel')) { if (!(P0.back && P0.back())) UI.close(); }
  // a flick sideways on a touch screen takes the panel away the same way (not the tree, which pans by dragging, nor an
  // item being dragged out of the bag, nor death, nor a panel in pages that has a page that way: flicks(dir), and its
  // update turns to it)
  else if (P0 && sw && (sw.dir === 'left' || sw.dir === 'right') && P0.id !== 'death' && P0.id !== 'tree' && !(LOT_UI.press && LOT_UI.press.it) && !UI.drag && !(P0.flicks && P0.flicks(sw.dir))) { inp.swipe(true); if (!(P0.back && P0.back())) UI.close(); }
  else if (P0 && P0.update) P0.update(dt, UI.stack[UI.stack.length - 1].data);
  else if (!P0 && sw && NT_swipe(sw)) inp.swipe(true);
  // panel hotkeys (toggle); L2 R2 step between the bag, the skills and the passives while one of them is open (how a
  // controller reaches Skills and Passives without the menu)
  if (ED.mode === 'level' || ED.mode === 'town' || ED.mode === 'proving') {
    for (const [act, id] of [['bag', 'inventory'], ['skills', 'skills'], ['tree', 'tree']]) if (K.pressed(act) && UI.panels[id] && !(P0 && P0.captureKeys)) { if (UI.isOpen(id)) UI.close(id); else { const who = UI_hero(); if (P0 && P0.modal !== false && !P0.hotkeyPanel) UI.closeAll(); UI_openFor(who, id); } }   // (who: a guest's panel gives way to another of his)
    const top = UI.top(), ring = ['inventory', 'skills', 'tree'], k = top ? ring.indexOf(top.id) : -1, d = k < 0 ? 0 : K.pressed('panelNext') ? 1 : K.pressed('panelPrev') ? -1 : 0;
    if (d && top === P0) { const who = UI_hero(); UI.close(); UI_openFor(who, ring[(k + d + 3) % 3]); UI.keyNav = true; }
    if (!UI.top() && ED.heroes.length > 1) JOIN_panelKeys();   // (the other players' own keys for their own panels: 85-join.js)
  }
  if (UI.mouse.wheel && P0 && P0.wheel) P0.wheel(UI.mouse.wheel);
  UI.mouse.wheel = 0;
  // a finger has lifted: the pointer goes once its tap has been taken, so a touch leaves no hover (no tooltip stays)
  if (UI.mouse.lift && !UI.mouse.down) { UI.mouse.lift = false; UI.mouse.cx = UI.mouse.cy = -1e5; UI.mouse.x = UI.mouse.y = -99; }
  return (UI.modal && !ED.net) || (DEV.paused && !DEV.steps);   // (a shared world waits for no player: 98-net.js)
}
/** a panel's page step: L1 / R1 (Tab next, Shift + Tab back), or a flick on a DualSense's touchpad (left: the next
 *  page). -1, 0 or 1. (Shift is the roll's by default; a panel is modal, so it rolls nobody, and if the player moved the
 *  roll off Shift, Shift + Tab is a plain Tab) */
function pageStep() {
  const inp = UI_in(), s = DS ? DS.swipe() : null, shift = inp.held.has('ShiftLeft') || inp.held.has('ShiftRight');
  if (inp.pressed('pageNext')) return shift && inp.held.has('Tab') ? -1 : 1;
  return s === 'left' ? 1 : inp.pressed('pagePrev') || s === 'right' ? -1 : 0;
}
/* ---------- widgets (call inside an overlay) ---------- */
const PANEL_BG = ['#1c1830', '#100c1c'], PANEL_BORDER = '#8a7aa8', GOLD = '#ffd36a';
function panelBox(g, x, y, w, h, title) {
  E.ui.box(g, x, y, w, h, { bg: PANEL_BG, border: PANEL_BORDER });
  px.rect(g, x + 3, y + 3, w - 6, 1, '#3a3050');
  if (title) { E.font.title(g, title, x + w / 2, y + 5 - UI_mid(), { scale: 1, colors: ['#fff6c8', '#ffd36a', '#e07a2a'], depth: 1, align: 'center' }); px.rect(g, x + 8, y + 15, w - 16, 1, '#4a3a60'); }
}
function button(g, x, y, w, h, label, onClick, o = {}) {
  const m = UI.mouse, focusMe = o.focus, over = hot(x, y, w, h, { label, click: o.disabled ? null : () => { sfx('confirm', { vol: .6 }); onClick(); }, tip: o.tip });
  const lit = !o.disabled && ((over && !UI.keyNav) || focusMe), c = o.color || '#3a3058';   // under key navigation a resting mouse lights nothing: one highlight
  E.ui.box(g, x, y, w, h, { bg: o.disabled ? '#242030' : lit ? E.shade(c, .25) : c, border: lit ? GOLD : o.active ? '#bff6ff' : '#6a5a88', shadow: false });
  const f = E.font.width(label) > w - 4 && E.font.width(label, { font: 'tiny' }) <= w - 4 ? { font: 'tiny' } : {};   // (a word too long for the button in the normal font: the small one, where that holds it)
  E.font.text(g, label, x + w / 2, UI_ty(y, h, f), o.disabled ? '#6a6488' : lit ? '#fff6d8' : '#e8e0f8', Object.assign({ align: 'center', outline: false, shadow: '#05040a' }, f));
  void m; return over;
}
/** a tooltip box of lines [{ t, c, big, sep }] near (x, y), on screen and above o.bottom if given.
 *  On a TV it may take half the screen's width
 *  (a long line wraps less, so the box is shorter and reads from a sofa); everywhere it wraps, never cuts */
function tipBox(g, lines, x, y, o = {}) {
  if (!lines || !lines.length) return;
  lines = lines.flatMap(l => { if (!l.t || l.t.indexOf('{') < 0) return [l]; const t = keyText(l.t); return t ? [Object.assign({}, l, { t })] : []; });   // ({key:action} for the device in use; a hint with none goes)
  if (!lines.length) return;
  const W0 = o.w || Math.min(o.maxW || (UI_tv() ? Math.max(190, Math.floor(game.W / 2) - 4) : 190), Math.max(...lines.map(l => E.font.width(l.t || '') + 10)));   // (o.maxW: room it must keep to)
  const wrapped = []; for (const l of lines) { if (l.sep) { wrapped.push(l); continue; } for (const t of E.font.wrap(l.t || '', W0 - 10)) wrapped.push({ t, c: l.c, big: l.big }); }
  const H0 = wrapped.reduce((a, l) => a + (l.sep ? 5 : UI_lh(9)), 0) + 8, W = game.W, H = Math.min(game.H, o.bottom ?? game.H);
  let bx = Math.round(x + 10), by = Math.round(y + 8); if (bx + W0 > W - 2) bx = Math.round(x - W0 - 6); if (by + H0 > H - 2) by = H - H0 - 2; if (by < 2) by = 2; if (bx < 2) bx = 2;
  // A quote must leave the price and the control for accepting it visible, including with no pointer.
  if (o.avoid) {
    const [l, t, w, h] = o.avoid;
    if (l + w + 5 + W0 <= W) bx = l + w + 3;
    else if (l >= W0 + 5) bx = l - W0 - 3;
    else {
      bx = clamp(Math.round(l + (w - W0) / 2), 2, W - W0 - 2);
      by = t >= H0 + 5 ? t - H0 - 3 : Math.min(t + h + 3, H - H0 - 2);
    }
  }
  E.ui.box(g, bx, by, W0, H0, { bg: ['#1a1428', '#0c0818'], border: o.border || '#6a5a88', shadow: '#000000' });
  let yy = by + 4;
  for (const l of wrapped) { if (l.sep) { px.rect(g, bx + 6, yy + 2, W0 - 12, 1, '#3a3050'); yy += 5; continue; } const [rx, ro] = UI_rtl(bx + 5, W0 - 10, { outline: false, shadow: '#05040a' }); E.font.text(g, l.t, rx, yy, l.c || '#e8e0f8', ro); yy += UI_lh(9); }
  if (o.avoid) return [bx, by, W0, H0];
}

/* ---------- the HUD ---------- */
function orb(g, cx, cy, R, frac, col, dark) {
  const t = E.tones(col);
  px.disc(g, cx, cy, R + 2, '#0c0818'); px.disc(g, cx, cy, R + 1, '#5a4a38'); px.disc(g, cx, cy, R, dark);
  const top = cy + R - Math.round(frac * R * 2), wob = Math.sin(game.real * 3) * 1;
  for (let y = Math.max(cy - R, Math.floor(top + wob)); y <= cy + R; y++) { const hw = Math.floor(Math.sqrt(Math.max(0, R * R - (y - cy) * (y - cy)))); px.rect(g, cx - hw, y, hw * 2 + 1, 1, y < top + wob + 1.5 ? t.hi : y > cy + R * .4 ? t.sh : t.base); }
  px.blend(g, .5, 'add', () => { px.disc(g, cx - R * .35, cy - R * .4, R * .28, '#ffffff'); });
  px.dot(g, cx - R * .45, cy - R * .5, '#ffffff');
}
/* ---------- small painted glyphs for buffs and statuses ----------
 * 8 x 8 pixel art, one digit per pixel: 1 deep (outline), 2 shade, 3 base, 4 light, 5 highlight (the tones of the
 * buff's or the status's own color). Baked once per color into a tiny canvas. */
const UI_GLYPHS = {
  sword: ['......45', '.....453', '....453.', '.1.453..', '..143...', '..31....', '.3.21...', '3.......'],
  shield: ['.111111.', '14444441', '14355341', '14355341', '14333341', '.143341.', '..1431..', '...11...'],
  crack: ['.111111.', '14441441', '14414341', '14143341', '14413341', '.141341.', '..1431..', '...11...'],
  heart: ['.11.11..', '1451331.', '1433331.', '1333321.', '.13321..', '..121...', '...1....', '........'],
  up: ['...44...', '..4554..', '.45..54.', '45.44.54', '..4554..', '.45..54.', '45....54', '........'],
  right: ['4...4...', '54..54..', '.54..54.', '..55..55', '.54..54.', '54..54..', '4...4...', '........'],
  down: ['...44...', '...44...', '...44...', '4..44..4', '54.44.45', '.544445.', '..5445..', '...55...'],
  flame: ['...4....', '...44...', '..434.4.', '.4334.4.', '.435434.', '43355334', '.325523.', '..2222..'],
  flake: ['...4....', '.4.5.4..', '..454...', '4455544.', '..454...', '.4.5.4..', '...4....', '........'],
  bolt: ['....445.', '...453..', '..453...', '.4555554', '...3554.', '...454..', '..454...', '..4.....'],
  eye: ['........', '..1111..', '.144441.', '14311341', '14311341', '.144441.', '..1111..', '........'],
  drop: ['...1....', '..141...', '..1431..', '.145331.', '.143331.', '.133321.', '..1221..', '...11...'],
  stars: ['.4......', '454..4..', '.4..454.', '.....4..', '..4.....', '.454....', '..4..4..', '....454.'],
  skull: ['..1111..', '.144441.', '14444441', '14144141', '14444441', '.144441.', '.141141.', '..1111..'],
  burst: ['3..44..3', '.4.44.4.', '..4554..', '44555544', '44555544', '..4554..', '.4.44.4.', '3..44..3'],
  coin: ['..1111..', '.145541.', '15433421', '14315321', '14315321', '14333321', '.142231.', '..1111..']
};
const UI_STATUS_GLYPH = { burn: 'flame', chill: 'flake', freeze: 'flake', shock: 'bolt', curse: 'eye', poison: 'drop', bleed: 'drop', stun: 'stars', fear: 'skull', slow: 'down', haste: 'up', vuln: 'crack' };
const UI_STATUS_TIP = { burn: TX('hud.status.burn'), chill: TX('hud.status.chill'), freeze: TX('hud.status.freeze'), shock: TX('hud.status.shock'), curse: TX('hud.status.curse'), poison: TX('hud.status.poison'),
  bleed: TX('hud.status.bleed'), stun: TX('hud.status.stun'), fear: TX('hud.status.fear'), slow: TX('hud.status.slow'), haste: TX('hud.status.haste'), vuln: TX('hud.status.vuln') };
// buffs that name their own look (a legendary power's, a keystone's) and the mechanics that grant one
const UI_BUFF_GLYPH = { overload: 'bolt', phoenix: 'flame', warmth: 'flame', frenzy: 'drop', ward: 'shield', rally: 'up' }, UI_BUFF_MECH = { MKB_rush: 'bloodrush', 'mka-ward': 'wards' };
const UI_glyphCv = new Map();
function UI_glyph(g, id, x, y, c, s = 1) {
  const G = UI_GLYPHS[id]; if (!G) return;
  const key = id + c; let cv = UI_glyphCv.get(key);
  if (!cv) {
    cv = E.mkCanvas(8, 8); const cg = E.ctx2d(cv), t = E.tones(c), P = [null, t.deep, t.sh, t.base, t.lt, t.hi];
    G.forEach((row, j) => { for (let i = 0; i < row.length; i++) { const k = row.charCodeAt(i) - 48; if (k > 0 && k < 6) px.rect(cg, i, j, 1, 1, P[k]); } });
    if (UI_glyphCv.size > 200) UI_glyphCv.clear(); UI_glyphCv.set(key, cv);
  }
  if (s === 1) g.drawImage(cv, Math.round(x), Math.round(y)); else g.drawImage(cv, Math.round(x), Math.round(y), 8 * s, 8 * s);
}
/** a buff's picture: its own icon(g, x, y, s), its skill's icon, its mechanic's icon, or a glyph for what it gives */
function buffGlyph(b) {
  if (b.glyph && UI_GLYPHS[b.glyph]) return b.glyph; if (UI_BUFF_GLYPH[b.id]) return UI_BUFF_GLYPH[b.id];
  const s = b.stats || {}, has = (...k) => k.some(q => s[q]);
  return has('moreDmg', 'incDmg', 'dmgPct', 'dmgFlat', 'crit', 'critDmg') ? 'sword' : has('atkSpeed', 'castSpeed') ? 'up' : has('moveSpeed') ? 'right' : has('armor', 'armorPct', 'resAll', 'dodge') ? 'shield' : has('lifeRegen', 'life', 'lifePct', 'leech') ? 'heart' : 'stars';
}
function buffPaint(g, b, x, y) {
  if (typeof b.icon === 'function') return b.icon(g, x + 1, y + 1, .75);
  if (REG.skills[b.id] && typeof drawSkillIcon === 'function') return drawSkillIcon(g, b.id, x + 1, y + 1, .75);
  const M = REG.mechanics[b.mech || UI_BUFF_MECH[b.id]]; if (M && M.icon) return M.icon(g, x + 1, y + 1, .75);
  UI_glyph(g, buffGlyph(b), x + 3, y + 3, b.color || '#8affc8');
}
/** a 14 px icon with a timer: the dark sweep of the skill bar grows down from the top as the time runs out (a refresh
 *  starts it over), the frame blinks in the last second and a half, stacks show at the corner */
function drawTimedIcon(g, x, y, c, bg, o, stacks, paint) {
  const S = 14, T = o.t || 0; if (!(o._uiMax > 0) || T > (o._uiLast || 0) + .02) o._uiMax = T; o._uiLast = T;
  const blink = T < 1.5 && T < 999 && Math.floor(game.real * 8) % 2;
  E.ui.box(g, x, y, S, S, { bg, border: blink ? '#ffffff' : c, shadow: false, gradient: false });
  paint();
  if (T < 999 && o._uiMax > 0) { const k = Math.round((S - 2) * (1 - clamp(T / o._uiMax, 0, 1))); if (k > 0) px.blend(g, .62, 'normal', () => px.rect(g, x + 1, y + 1, S - 2, k, '#05040a')); }
  if (stacks > 1) { const f = UI_tfit(NUM(stacks), S - 2, { align: 'right', outline: '#0c0818' }); UI_say(g, NUM(stacks), x + S, y + S - (f.font ? 5 : 7), '#ffffff', f); }   // (the normal font on a TV)
}
/** the HUD, in sections that share what they work out (HUD_of): a hero's own (his orbs, skills and points; his buffs; his
 *  prompt) and the world's, once (where they are; the pick-ups, the minimap, the way out, the boss; the depth's card).
 *  Alone every section is his, on the whole screen, in the order it always had. Two heroes on a screen wide enough have
 *  half of it each (HUD_heroes); a hero without a HUD of his own has a plate (PTY_plates, 86-party.js). In a split each
 *  view has its own hero's (SPL_drawHUD, 88-split.js) */
function drawHUD(r) {
  if (r.viewport) return SPL_drawHUD(r);
  const H = HUD_heroes(r), pass = (h, fn) => HUD_pass(r, h, fn);
  if (H.length < 2) { const h = H[0]; if (h) pass(null, (g, f) => { const c = HUD_of(f, h), P = HUD_pan(); c.dy = P && P.l <= 0 ? P.b : 0; HUD_vitals(g, f, h, c); HUD_down(g, c.dy, () => HUD_place(g, f, h, c)); HUD_buffs(g, f, h, c); HUD_world(g, f, h, c); HUD_prompt(g, f, h, c); HUD_card(g, f, h, c); }); }
  else {
    let c0 = null; UI.promptShown = false;
    H.forEach((h, k) => pass(h, (g, f) => { const c = HUD_of(f, h, true); HUD_vitals(g, f, h, c); if (!k) { HUD_place(g, f, h, c); c0 = c; } HUD_buffs(g, f, h, c); HUD_prompt(g, f, h, c); UI.overBar = Math.min(UI.overBar, c0.over); UI.barTop = Math.min(UI.barTop, c0.by); }));   // (what stands over the bars keeps over the higher of the two)
    pass(null, (g, f) => { const c = Object.assign({}, c0, { W: f.W, H: f.H, cx: Math.round(f.W / 2) }); HUD_world(g, f, H[0], c); HUD_card(g, f, H[0], c); });
  }
  if (ED.heroes.length > 1) PTY_plates(r);
}
/** the heroes whose whole HUD a view draws: player 1's; two on one screen each a half of it, where a half holds a HUD (240
 *  game pixels) and no touch buttons share it; every other hero of a party has a plate. In a split each view's own, where
 *  the view is large enough (SPL_size) */
const HUD_ONE = [null], HUD_NONE = [];
function HUD_heroes(r) {
  HUD_ONE[0] = ED.hero; if (ED.net) return HUD_ONE[0] && !HUD_ONE[0].net ? HUD_ONE : HUD_NONE;   // (online this copy's own hero; a server has none, so every hero has a plate)
  if (ED.heroes.length < 2) return HUD_ONE;
  PTY.stats.branches++; if (r.viewport) { HUD_ONE[0] = SPL_heroAt(r.viewport.i); return SPL_size(r.viewport).hud ? HUD_ONE : HUD_NONE; }
  return ED.heroes.length === 2 && !TOUCH.el && HUD_halfW(r) >= 240 ? ED.heroes : HUD_ONE;
}
const HUD_halfW = r => Math.floor((r.W - UI.frame.l - UI.frame.r) / 2);
/** how many pixels LV or the gold lacks beside the skill bar on a 320-pixel screen (between the potions' key and the bar, its
 *  keys under it; between the bar and the ember orb): 0 in English, whose words are the shorter */
function HUD_words() {
  const f = UI_tf(), K = f.font || 'normal'; if (HUD_words.k === K) return HUD_words.n;
  const lv = E.font.width(CAPS(TX('hud.lv', { level: NUM(8) })), f), gold = E.font.width(TXCAPS('hud.gold', null, { gold: '88.8K' }), f), [l0, g0] = f.font ? [15, 39] : [21, 53];   // (l0, g0: the English ones')
  HUD_words.k = K; return HUD_words.n = E.lang.big ? Math.max(30, lv - 17, gold - 48) : lv > l0 || gold > g0 ? Math.max(0, lv - 17, gold - 48) : 0;   // (30: taller letters want a 376 view: a pad's key stands over LV, and the keys under the bar beside it)
}
/** is a hero's HUD drawn narrow (HUD_of's half): two share the screen, or his view of a split is under 316 wide (a screen's
 *  320, less what stands between two views), or too narrow for this language's LV and gold beside the bar, as the English
 *  stand there (HUD_words) */
const HUD_narrow = r => r.viewport ? SPL_size(r.viewport).w < 316 + 2 * HUD_words() : HUD_heroes(r).length > 1;
/** has the line of his points no room beside his own count (the Codex's pages, Dan's brood), which then stands over the ember
 *  orb: where two share the screen, and in a split's view under 400 wide */
const HUD_tight = r => r.viewport ? SPL_size(r.viewport).w < 400 : HUD_heroes(r).length > 1;
/** draw inside the HUD's frame (UI.frame): the canvas moves to its corner and the renderer it gets back is the frame's
 *  size, so everything placed against an edge (the orbs, the skill bar, the place names, the minimap) lands inside it.
 *  h: the hero whose HUD it is: his half of the frame where two share the screen (player 1's the left one). In a split
 *  the frame is the view's own */
function HUD_in(g, r, h) {
  if (r.viewport) return SPL_in(g, r);
  const F = UI.frame, two = !!h && HUD_heroes(r).length > 1; if (!two && !F.l && !F.t && !F.r && !F.b) return r;
  const w = two ? HUD_halfW(r) : r.W - F.l - F.r, x0 = F.l + (two && heroSeat(h) ? w : 0);
  g.save(); g.translate(x0, F.t); UI.hotO = [x0, F.t];
  const f = Object.create(r);
  Object.defineProperties(f, { W: { value: w }, H: { value: r.H - F.t - F.b }, w: { value: (x, y, z) => { const q = r.w(x, y, z); return [q[0] - x0, q[1] - F.t]; } } });
  return f;
}
/** a part of the HUD, drawn by fn(g, f) in its frame f (h: whose half, HUD_in; what a part outside drawHUD draws with: the
 *  scores, a 52in1 round's, the counts beside a hero's orbs) */
function HUD_pass(r, h, fn) { r.overlay(g => { UI.hudPass = true; SPL.inView = !!r.viewport; const f = HUD_in(g, r, h); try { fn(g, f); } finally { HUD_out(g); UI.hudPass = SPL.inView = false; } }); }
function HUD_out(g) { if (UI.hotO) { g.restore(); if (SPL.on) px.reset(g); UI.hotO = null; } }   // (a split's frame has many: the colour the canvas kept is the one it had before)
/** how far the touch buttons at the top reach into the frame (and versus' scores under them, where those take rows of their
 *  own: UI.vsDown): the minimap, the boss bar and the notices start below. In a split, of the view they stand over (the scores
 *  only of a stack's top one: side by side they stand under the maps, SPL_top). On a screen held upright with 52in1's
 *  scores over a corner (F.midB), what is in the middle starts under the scores, wherever the buttons are */
function HUD_under() {
  const F = UI.frame, v = SPL.on && game.r.viewport; if (v && (v.y > 0 || v.x + v.w <= F.barL)) return 0;
  return F.barB > 0 ? Math.max(0, Math.ceil(F.midB || F.barB - F.t) + 1) + (PTY.vs && (!SPL.on || SPL.layout === 'rows') ? UI.vsDown || 0 : 0) : 0;
}
/** 52in1's scores over a corner of a race's round ({ l, r, b } in the frame: hubPanel, 98-hub.js), or null: none, or a depth's
 *  card is up (it says the place itself and wants the room; the hub's scores come a second after GO) */
const HUD_pan = () => UI.frame.pan && !(UI.card && UI.cardT > 0) ? UI.frame.pan : null;
/** where the small map stands in a frame W wide: [x, y, w, h], in its top right corner, under the touch buttons at the top and
 *  52in1's scores (HUD_pan); where that would reach down to the grid of skill buttons, beside the grid, or on a screen so small
 *  that it would stand at the hero's side, nowhere (w and h 0: the Map button shows the large one) */
function HUD_map(W) {
  const F = UI.frame, P = HUD_pan(), u = F.midB ? Math.ceil(F.barB - F.t) + 1 : HUD_under(), y = 4 + (P && P.r >= W - 1 ? Math.max(u, P.b) : u), gl = F.actL - F.l;
  const beside = P && y > 4 + u && F.actT > 0 && gl > W / 2 && y + 55 > F.actT - F.t, none = beside && gl - 78 < W / 2 + 50;
  return none ? [W - 78, y, 0, 0] : [beside ? gl - 78 : W - 78, y, 74, 54];
}
/** [left, right]: how far what stands in the middle of the screen's top, h tall at height y, may reach: between l (the place's
 *  names) and the small map (map: false where none is drawn), beside 52in1's scores at either corner, the buttons under them
 *  (F.midB) and the names pushed down by them (a right-to-left language) */
function HUD_gap(W, y, l = 4, map = true, h = 12) {
  const F = UI.frame, P = HUD_pan(), M = map ? HUD_map(W) : null, at = P && y < P.b + 2, right = at && P.r >= W - 1, names = P && P.l <= 0 && y + h > P.b && y < P.b + 42 + UI_up();
  return [Math.max(l, at && !right ? P.r + 4 : 0, names ? 11 + (UI.hudLeftW || 0) : 0), Math.min(W - 4, M && M[2] && y < M[1] + M[3] + 4 && y + h > M[1] ? M[0] - 6 : W, right ? P.l - 4 : W, F.midB && y < F.barB - F.t + 2 && y + h > F.barT - F.t ? F.barL - F.l - 4 : W)];
}
/** what a hero's HUD sections share, in his frame r: its size (W, H, cx its middle), tv and ty (below), his keys (I: none
 *  for a bot's seat), whether they are a finger's (touch), the slots' keys and how they stand, the skill bar's top (by),
 *  the line over it and its points (over), how far the place names reach (leftW), and the ends of the elements' and the
 *  buffs' rows (mx, bxx, their y byy). half: he has half the screen: the bar moves right where it would sit on his potions
 *  (mid: its middle), his level goes under them and his gold over his life orb (goldR, goldY: its right end and its top,
 *  which his prompt keeps clear of). view: a split's view and what it has room for (SPL_size), else undefined */
function HUD_of(r, h, half = false) {
    // on a TV the labels a player reads (the orbs' numbers, the potion key, LV, the gold, the points, the timer, the
    // exit's distance, a cooldown, the slots' keys) are in the normal font (UI_tf); ty lifts each by a pixel so it keeps
    // its middle (the normal font is 7 rows to the tiny one's 5). Elsewhere they stay tiny, where they were. The slots'
    // keys go under the slots there (LMB is too wide for a slot's corner), so the bar rises 9 px over them (kb). A window
    // too narrow for the potions' key, LV, that bar and the gold in one line (under 356 game px: a 4:3 one) keeps them in
    // the slots' corners, as it had them. A key too wide for a corner (a language's longer name for a mouse button), or
    // any in a language whose taller letters would cover the icon (E.lang.big), goes under the slots too, in the tiny font
    // off a TV; one that would touch the key before it takes a second row, and the bar rises over every row
    const W = r.W, H = r.H, cx = Math.round(W / 2), tv = UI_tv(), ty = tv ? 1 : 0, I = heroKeys(h), touch = !!I && ctlDevice(I) === 'touch', keys = touch || !I ? [] : SLOT_ACTS.map((a, i) => slotKey(i, true, I));
    const SW = 18, cbf = tv && keys.every(k => E.font.width(k) + 3 <= SW - 4) ? {} : { font: 'tiny' }, corner = !E.lang.big && keys.every(k => E.font.width(k, cbf) + 3 <= SW - 4);
    const kb = keys.length > 0 && ((tv && W >= 356) || !corner), gap = kb ? 4 : 2, n = 6, bw = n * SW + (n - 1) * gap + 4, bx = half ? clamp(cx - Math.round(bw / 2), 76, W - 43 - bw) : cx - Math.round(bw / 2), mid = half ? bx + Math.round(bw / 2) : cx;   // (a TV's keys under the slots: 2 px more between them)
    const km = i => bx + i * (SW + gap) + (i >= 2 ? 4 : 0) + SW / 2, kf = !kb ? [] : tv ? UI_keyFonts(keys, km, bx - 3, bx + bw + 3) : keys.map(() => ({ font: 'tiny' })), krow = [], ends = [];
    if (kb) keys.forEach((k, i) => { const w = E.font.width(k, kf[i]), l = km(i) - w / 2; let q = 0; while (ends[q] !== undefined && l < ends[q] + 2) q++; ends[q] = l + w; krow[i] = q; });
    const kbH = kb ? Math.max(1, ends.length) * UI_lh(9) : 0, by = H - 24 - kbH; UI.barTop = by;   // (UI.barTop: the skill bar's top, which a moment's goal keeps above: 98-hub.js)
    return { W, H, cx, tv, ty, I, touch, half, keys, SW, cbf, kb, gap, n, bw, bx, mid, km, kf, krow, kbH, by, over: by - 26, leftW: 0, mx: 5, bxx: 5, byy: 26 };
}
/** a hero's own: the orbs, the potions, the skill bar, his level and experience, his points to spend, his gold */
function HUD_vitals(g, r, h, c) {
    const { W, H, tv, ty, I, touch, half, keys, SW, cbf, kb, gap, n, bw, bx, km, kf, krow, by } = c, cx = c.mid;
    // orbs
    const OR = 17;
    orb(g, 22, H - 22, OR, h.hp / h.maxHp, h.st.poison ? '#6ac03a' : '#d8303a', '#2a0c14');
    orb(g, W - 22, H - 22, OR, h.ember / h.maxEmber, '#ff8a2a', '#2a1408');
    if (hot(22 - OR, H - 22 - OR, OR * 2, OR * 2, { tip: () => [{ t: TX('hud.life', { now: fmt(Math.ceil(h.hp)), max: fmt(h.maxHp) }), c: '#ff8a8a' }, { t: TX('hud.life.regen', { amount: UI_dec(h.stats.lifeRegen || 0) }), c: '#c8c0d8' }] })) {}
    if (hot(W - 22 - OR, H - 22 - OR, OR * 2, OR * 2, { tip: () => [{ t: TX('hud.ember', { now: NUM(Math.floor(h.ember)), max: NUM(h.maxEmber) }), c: '#ffb070' }, { t: TX('hud.ember.about', { skill: REG.skills.blade ? REG.skills.blade.name : '' }), c: '#c8c0d8' }] })) {}
    UI_say(g, fmt(Math.ceil(h.hp)), 22, H - 25 - ty - UI_mid(UI_tf()), '#ffffff', UI_tf({ align: 'center', outline: '#0c0818' }));
    UI_say(g, NUM(Math.floor(h.ember)), W - 22, H - 25 - ty - UI_mid(UI_tf()), '#ffffff', UI_tf({ align: 'center', outline: '#0c0818' }));
    // potions beside the life orb, with their key or button (none on touch: the Potion button says it)
    const ps = half ? Math.min(7, (bx - 53) / h.maxPotions) : 7, yp = H - 12 - (!half || PTY.vs ? 0 : E.lang.big ? 10 : HUD_words() ? 4 : 0);   // (a half's potions stand closer where he carries many, and higher over a level whose word is taller, or longer, than the English)
    for (let i = 0; i < h.maxPotions; i++) { const x = 44 + Math.round(i * ps), y = yp, full = i < h.potions; px.rect(g, x + 1, y - 7, 2, 2, full ? '#c8b890' : '#4a4050'); px.disc(g, x + 2, y - 2, 2.6, full ? '#e03a4a' : '#2a2030'); if (full) px.dot(g, x + 1, y - 3, '#ffc0c8'); }
    if (!touch && I) { const s = keyLabel('potion', true, undefined, I), x = 44 + Math.round(h.maxPotions * ps) + 2, f = half ? UI_tfit(s, bx - 3 - x, { outline: '#0c0818' }) : UI_tf({ outline: '#0c0818' }); UI_say(g, s, x, yp - 1 - (f.font ? 0 : ty) - UI_mid(UI_tf()), '#9a90b0', f); }
    // skill bar (SW, gap, bw, bx above)
    // the slots' keys: a badge in a slot's corner, tiny (on a TV too narrow for kb the normal font when every badge fits a
    // corner: a pad's □ R1 R2); on a TV (kb) a line under the slots, each key centred under its slot in the normal font
    // (UI_keyFonts), clear of the LV and the gold beside the bar
    const bf = cbf, bh = bf.font ? 7 : 9, aiming = () => inFight(h) || (heroSeat(h) && inFight(ED.heroes[0]));   // (the mouse is player one's, even over a second player's bar)
    for (let i = 0; i < n; i++) {
      const x = bx + i * (SW + gap) + (i >= 2 ? 4 : 0), y = by, id = h.slots[i], S = id && REG.skills[id];
      E.ui.box(g, x - 1, y - 1, SW + 2, SW + 2, { bg: '#141020', border: h.cdWarn && h.cdWarn.slot === i && h.cdWarn.t > 0 ? '#ff5a5a' : h.act && h.act.slot === i ? GOLD : '#5a4a70', shadow: false, gradient: false });
      if (S) {
        drawSkillIcon(g, id, x + 1, y + 1, 1);
        const cd = h.cds[id], full = S.cd ? skillCd(h, S) : 0;
        if (cd > 0 && full) { const k = Math.round(16 * cd / full), s = cd >= 1 ? NUM(Math.ceil(cd)) : UI_dec(cd), cf = tv && E.font.width(s) <= 16 ? {} : { font: 'tiny' }; px.blend(g, .7, 'normal', () => px.rect(g, x + 1, y + 1, 16, k, '#05040a')); UI_say(g, s, x + 9, y + (cf.font ? 6 : 2) - UI_mid(cf), '#ffffff', Object.assign({ align: 'center', outline: '#0c0818' }, cf)); }
        else if (h.ember < skillCost(h, S)) px.blend(g, .5, 'normal', () => px.rect(g, x + 1, y + 1, 16, 16, '#101848'));
      }
      if (kb) UI_say(g, keys[i], km(i), y + SW + 2 + (kf[i].font ? 1 : 0) + krow[i] * UI_lh(9), '#c8c0d8', Object.assign({ align: 'center', outline: '#0c0818' }, kf[i]));
      else if (!touch && I) { const slotLabel = keys[i], kw = E.font.width(slotLabel, bf) + 3; px.rect(g, x + SW - kw, y + SW - bh + 1, kw + 1, bh, '#0c0818'); UI_say(g, slotLabel, x + SW - kw + 2, y + SW - bh + 2, '#c8c0d8', Object.assign({ outline: false }, bf)); }   // (a touch button names its skill)
      ART_sign(g, r, h, i, x, y, SW, touch || !I ? '' : keys[i]);   // (an art he has just read, until he has used it: 28a-arts.js)
      hot(x, y, SW, SW, { aiming, tip: S ? () => skillTip(h, id) : () => [{ t: TX('hud.slot.empty'), c: '#9a90b0' }, { t: TX('hud.slot.assign'), c: '#c8c0d8' }], click: touch ? null : () => { if (UI.panels.skills) UI_openFor(h, 'skills', { slot: i }); } });
    }
    // on touch the bar is ONE target a finger's height (44 CSS px), not six 18 px squares: a tap opens the Skills panel for
    // the slot nearest it (a near miss arms the next slot, which the panel changes in a tap). Its top (t0) is where the
    // points chip's own target begins, over it
    const t0 = touch ? Math.min(by - 1, H - Math.max(UI_finger(), SW + 2)) : by - 1;
    if (touch) {
      const ox = UI.hotO ? UI.hotO[0] : 0, mid = i => bx + i * (SW + gap) + (i >= 2 ? 4 : 0) + SW / 2;
      hot(bx - 2, t0, bw + 4, H - t0, { aiming, label: 'SKILL BAR' /* not words: the tests' handle on it, never shown */, click: () => { if (!UI.panels.skills) return; const mx = UI.mouse.x - ox; let k = 0; for (let i = 1; i < n; i++) if (Math.abs(mid(i) - mx) < Math.abs(mid(k) - mx)) k = i; UI.open('skills', { slot: k }); } });
    }
    if (h.cdWarn) h.cdWarn.t -= 1 / 60;
    // dodge charges over the bar, xp bar under it
    for (let i = 0; i < h.maxDodge; i++) { const x = cx - (h.maxDodge * 6) / 2 + i * 6, full = i < h.dodges; px.rect(g, x, by - 6, 4, 2, full ? '#8fe3ff' : '#2a3040'); }
    const need = SCALE.xpNeed(h.level), xw = bw;
    const xf = Math.round((xw - 2) * clamp(h.xp / need, 0, 1)); px.rect(g, bx, H - 4, xw, 4, '#0c0818'); px.rect(g, bx + 1, H - 3, xw - 2, 2, '#2a1e40');   // the xp bar: a 2 px fill with a lit top edge, and quarter ticks
    if (xf > 0) { px.rect(g, bx + 1, H - 3, xf, 2, '#8a5ae0'); px.rect(g, bx + 1, H - 3, xf, 1, '#c8a8ff'); px.dot(g, bx + xf, H - 3, '#ffffff'); }
    for (let q = 1; q < 4; q++) px.dot(g, bx + 1 + Math.round((xw - 2) * q / 4), H - 2, '#0c0818');
    if (!touch) hot(bx, H - 5, xw, 5, { tip: () => [{ t: TX('hud.level', { level: NUM(h.level) }), c: GOLD }, { t: TX('hud.xp', { now: fmt(h.xp), need: fmt(need) }), c: '#c8b0ff' }] });
    const lv = CAPS(TX('hud.lv', { level: NUM(h.level) })), lf = half ? UI_tfit(lv, bx - 56, { outline: '#0c0818' }) : UI_tf({ align: 'right', outline: '#0c0818' });
    if (PTY.vs) VS_pips(g, half ? 44 : bx - 4 - VS_pipsW(h), H - 8, h);   // (in versus his lives, in his level's place: everyone's is the same)
    else UI_say(g, lv, half ? 44 : bx - 4, UI_rise(H - 8 - (lf.font ? 0 : ty), H), '#c8b0ff', lf);   // (a half's under the potions)
    // the reminder only names a pool that can still buy something (every skill at max rank, or the whole tree taken,
    // and the points just wait): PRG_canSpend (28-progression) answers, asked again when the points or the level change
    const [skN, paN] = HUD_points(h);
    UI.chipLift = 0; let chipTop = null, more = 0;   // (how far the chip rose over the bar's target on touch, and the top of its own: the prompt and the quick lines stand over both)
    if (skN + paN > 0 && !ART_caps(h)) {   // '2 SKILL POINTS (K)', '1 PASSIVE POINT (P)', '2 SKILL POINTS + 1 PASSIVE POINT (K / P)'; a controller has no key for
      // them: the menu's button; on touch the line is a chip a tap opens the panel from
      const blink = Math.floor(game.real * 2) % 2, sk = skN, pa = paN, dev = I ? ctlDevice(I) : '', K = I ? keyLabel('skills', true, undefined, I) : '', Pk = I ? keyLabel('tree', true, undefined, I) : '';
      const keys = touch ? '' : K || Pk ? (sk && pa ? ' (' + [K, Pk].filter(Boolean).join(' / ') + ')' : sk && K ? ' (' + K + ')' : pa && Pk ? ' (' + Pk + ')' : '') : dev === 'gamepad' ? ' (' + keyLabel('pause', true, undefined, I) + ')' : '';
      const pts = [sk && TX('hud.points.skill', { count: sk }), pa && TX('hud.points.passive', { count: pa })].filter(Boolean).join(' + ');   // (two counted things, two lines)
      const s = CAPS(pts) + keys, pf = c.view ? UI_tfit(s, W - 92) : half ? UI_tfit(s, W - 6) : UI_tf(), sw0 = E.font.width(s, pf);   // (the keys after it are the engine's labels, as they are)
      // on touch the chip and its target sit wholly over the bar's finger-tall target (t0), which reaches higher than the
      // bar's drawing where a finger is more than 27 game pixels (a phone held upright): the chip rises by that much
      const lift = UI.chipLift = touch ? Math.max(0, by - 3 - t0) : 0, cy0 = by - lift, up = UI_up(UI_tf()), pad = touch ? 4 : 0, at0 = PTY_beside(c, sw0 + 2 * pad, cy0 - 15 - ty * 2 - up - pad);   // (up: the row's growth in a language of taller letters, the chip's box growing upward with it; at: its middle, the bar's or right of a party's plates)
      // (a half's, where the letters are taller: between his gold over the life orb and the count of his pages or his brood
      // over the other, and beside the touch buttons, which the taller line reaches; the two kinds of points a row each where
      // one won't hold both)
      const tight = half && E.lang.big, own = h.character === 'codex' || h.character === 'dan', Q = (E.lang.big && c.clear) || [0, W], l0 = Q[0] + (tight ? 17 + E.font.width(fmt(h.gold), UI_tf()) : 2) + pad, l1 = Math.min(W - (!tight ? 2 : own ? 58 : 3), Q[1]) - pad, two = tight && sk && pa && sw0 > l1 - l0;
      const part = (n, id, k) => CAPS(TX(id, { count: n })) + (k && !touch ? ' (' + k + ')' : ''), lines = two ? [part(sk, 'hud.points.skill', K), part(pa, 'hud.points.passive', Pk)] : [s], wide = Math.max(...lines.map(l => E.font.width(l, pf))), at = half ? clamp(at0, Math.min(l0 + wide / 2, W / 2), Math.max(l0 + wide / 2, l1 - wide / 2)) : at0; more = (lines.length - 1) * UI_lh(9, pf);
      const chip = [at - wide / 2 - 4, cy0 - 18 - ty * 2 - up - more, wide + 8, 10 + ty * 2 + up + more], cut = touch && UI_cut(...chip);   // (its box goes with its words: UI_say)
      if (touch && !cut) E.ui.box(g, ...chip, { bg: '#1c1430', border: blink ? GOLD : '#8a6a30', shadow: false, gradient: false });
      if (!cut) lines.forEach((l, i) => UI_say(g, l, at, cy0 - 15 - ty * 2 - up - (lines.length - 1 - i) * UI_lh(9, pf), blink ? GOLD : '#e0a040', Object.assign({ align: 'center', outline: '#0c0818' }, pf)));
      // a tap opens where the points go (a mouse's click there swings, as before). The chip is a short line, so its
      // target is a finger's (44 CSS px) square or more, reaching up from the top of the bar's: never over the bar
      if (touch) { const F = Math.max(UI_finger(), 16), fw = Math.max(wide + 8, F), fh = Math.max(F, chip[3] + 5); chipTop = cy0 - 3 - fh; hot(Math.round(at - fw / 2), chipTop, fw, fh, { label: 'POINTS' /* not words: the tests' handle on it, never shown */, click: () => { if (UI.panels.skills) UI.open(sk ? 'skills' : 'tree'); } }); }
    }
    UI.overBar = by - 26 - UI.chipLift - UI_up(UI_tf()) - UI_up() - more;   // the line over all that: the interaction prompt, then the quick notices over it (each row's growth where the letters are taller)
    if (!MOV.off && !touch && I && ART_caps(h)) UI.overBar = Math.min(UI.overBar, by - 23 - UI_lh(11));   // (at the top of its bounce the new key's rim is 23 px above the slot: ART_sign)
    if (chipTop !== null) UI.overBar = Math.min(UI.overBar, chipTop - UI_lh(10));   // (on touch, over the chip's finger-tall target too; a flick that sweeps a notice away from its edge never opens Skills: the chip acts on a tap, UI.tap)
    c.over = UI.overBar;
    if (half) { const y = c.goldY = H - 48 - ty - UI_up(UI_tf()); c.goldR = 13 + E.font.width(fmt(h.gold), UI_tf()); px.ell(g, 8, H - 46, 2.5, 2.5, '#b88a1a'); px.ell(g, 8, H - 46, 1.6, 1.8, '#ffd23a'); UI_say(g, fmt(h.gold), 13, y, GOLD, UI_tf({ outline: '#0c0818' })); }   // (a coin and the count, over his life orb: no room for the word)
    else UI_say(g, TXCAPS('hud.gold', null, { gold: fmt(h.gold) }), W - 44, UI_rise(H - 9 - ty, H), GOLD, UI_tf({ align: 'right', outline: '#0c0818' }));
}
/** the skill and passive points h can still put somewhere: [skill, passive] (PRG_canSpend, 28-progression, asked again
 *  when his points or his level change, and every two seconds) */
const HUD_cs = new WeakMap();
function HUD_points(h) {
  if (typeof PRG_canSpend !== 'function') return [h.pts.skill, h.pts.passive];
  const ck = h.pts.skill + ':' + h.pts.passive + ':' + h.level; let q = HUD_cs.get(h);
  if (!q || q.ck !== ck || game.real - q.t >= 2) HUD_cs.set(h, q = { ck, t: game.real, cs: PRG_canSpend(h) });
  return [q.cs && !q.cs.skill ? 0 : h.pts.skill, q.cs && !q.cs.passive ? 0 : h.pts.passive];
}
/** fn drawn dy lower, its hot spots with it */
function HUD_down(g, dy, fn) {
  if (!dy) return fn();
  const O = UI.hotO; g.save(); g.translate(0, dy); UI.hotO = [O ? O[0] : 0, (O ? O[1] : 0) + dy];
  try { fn(); } finally { g.restore(); px.reset(g); UI.hotO = O; }
}
/** top left: where they are, the depth's clock and best time (player 1's), the level's elements */
function HUD_place(g, r, h, c) {
    const L0 = ED.L; let leftW = 0;   // how far the place names reach (the boss bar keeps clear of them)
    const x0 = c.view ? 10 + E.font.width(seatName(h)) : 5; if (c.view) UI_say(g, seatName(h), 5, 4, seatColor(h), { shadow: '#05040a', outline: false });   // (a split's view: whose it is)
    if (L0 && !PTY.vs && L0.kind !== 'playground') {   // (versus has its scores there: 87-versus.js; the playground its band, 93-playground.js)
      const dl = CAPS(L0.kind === 'town' ? TX('hud.town') : TX('hud.depth', { depth: NUM(L0.depth) })), nm = (L0.kind === 'town' ? L0.where : L0.name) || '';   // (where: the town's own words, or a house of the quarter's)
      UI_say(g, dl, x0, 4, GOLD, { shadow: '#05040a', outline: false });
      UI_say(g, nm, 5, 13 + UI_up(), '#c8c0d8', { shadow: '#05040a', outline: false });
      leftW = Math.max(x0 - 5 + E.font.width(dl), E.font.width(nm));
      if (L0.kind === 'level' && !ED.round) {   // the speedrunner's clock: this depth's time, and the best (a 52in1 round's clock is its own: 98-hub.js)
        const tm = L0.t || 0, best = h.best && h.best[L0.depth], cs = UI_time(tm) + (best ? '  ' + TX('hud.best', { time: UI_time(best) }) : '');
        UI_say(g, cs, x0 + E.font.width(dl) + 5, 4, best && tm > best ? '#9a90b0' : '#8fe3ff', UI_tf({ shadow: '#05040a', outline: false }));
        leftW = Math.max(leftW, x0 + E.font.width(dl) + E.font.width(cs, UI_tf()));
      }
      let mx = 5; const iy = 24 + UI_up();   // (the icons' row, under the two names)
      for (const id of L0.mechs || []) { const M = REG.mechanics[id]; if (!M) continue; E.ui.box(g, mx, iy, 14, 14, { bg: '#1a1428', border: M.color || '#8a7aa8', shadow: false, gradient: false }); if (M.icon) M.icon(g, mx + 1, iy + 1, .75); hot(mx, iy, 14, 14, { tip: [{ t: M.name, c: M.color || GOLD }, { t: M.tip || '', c: '#c8c0d8' }] }); mx += 16; }
      c.mx = mx;
    }
    c.leftW = c.view ? Math.max(leftW, x0 - 10) : leftW;
}
/** under it, his buffs, then what afflicts him: painted icons with the skill bar's dark sweep for the time that has run out
 *  (the second of two heroes on one screen: over his life orb, the top of his half being the boss's and the notices') */
function HUD_buffs(g, r, h, c) {
    const L0 = ED.L; if (!L0) return;
    const under = c.half && !c.view && heroSeat(h) > 0; let bxx = 5; const byy = c.byy = under ? r.H - 65 : ((L0.mechs && L0.mechs.length) || (c.view && PTY.vs) ? 42 : 26) + UI_up() + (c.dy || 0);   // (under the elements' row; in a split of versus, under the scores between two views)
      for (const b of h.buffs) { drawTimedIcon(g, bxx, byy, b.color || '#8affc8', '#141020', b, b.n, () => buffPaint(g, b, bxx, byy)); hot(bxx, byy, 14, 14, { tip: () => [{ t: b.name, c: b.color }, { t: b.t > 999 ? TX('hud.buff.lasting') : TX('hud.secs', { secs: NUM(Math.ceil(b.t)) }), c: '#c8c0d8' }].concat(TRS_note(b), Object.keys(b.stats || {}).map(k => ({ t: statText(k, b.stats[k]), c: '#8ab4ff' }))) }); bxx += 16; }
      for (const id in h.st) { const S = REG.statuses[id], s = h.st[id]; if (!S) continue; drawTimedIcon(g, bxx, byy, S.color, '#1a0c14', s, s.n, () => UI_glyph(g, UI_STATUS_GLYPH[id] || 'skull', bxx + 3, byy + 3, S.color)); hot(bxx, byy, 14, 14, { tip: () => [{ t: S.name, c: S.color }, { t: (s.t > 0 ? TX('hud.secs', { secs: UI_dec(s.t) }) : '') + (s.n > 1 ? '  •  ' + TX('hud.stacks', { count: s.n }) : ''), c: '#c8c0d8' }].concat(UI_STATUS_TIP[id] ? [{ t: UI_STATUS_TIP[id], c: '#ff9a9a' }] : []) }); bxx += 16; }
    c.bxx = bxx;
}
/** the world's: the pick-ups, the minimap, the way out once seen, the boss's bar */
function HUD_world(g, r, h, c) {
    const L0 = ED.L, { W, H, cx, tv, ty, kbH, leftW, mx, bxx, byy } = c, own = !c.view || !heroSeat(h), map = !c.view || c.view.map;   // (own: the pick-ups are player 1's; map: a split's small view shows none, but his key's large one)
    if (L0) {
      // the pickup log under the buffs' row; the notice column keeps clear of all of it (and of the minimap)
      const py = byy + (bxx > 5 ? 19 : 2), pw = own && NT_drawPicks(g, 6, py, tv ? 150 : 110, !c.view && ED.heroes.length > 2 ? Math.floor((PTY_platesTop(r) - py) / UI_lh(9)) : 5);   // (a TV's normal-font names take a wider column; three plates or two leave the log what is over them)
      UI.feedL = Math.max(mx, bxx, pw ? pw + 10 : 0, 118);
      if (L0.kind !== 'playground' && (map || (!UI.modal && (heroKeys(h) || PTY_NONE).down('map')))) drawMinimap(g, r, L0, h, h.dead && ED.heroes.length > 1 && !c.view ? standing()[0] || h : h);   // (a fallen player 1's shows where his friends are; a view stays on its own hero)
    }
    // an arrow at the screen edge toward the exit once it has been seen (and is off screen)
    if (L0 && L0.exit && L0.kind === 'level' && L0.seen[Math.floor(L0.exit.y / T16) * L0.w + Math.floor(L0.exit.x / T16)]) {
      const [ex, ey] = r.w(L0.exit.x, L0.exit.y, 10), m = 14;
      if (ex < m || ex > W - m || ey < m || ey > H - m) {
        // (on a TV the arrow and its larger label keep clear of what always sits in the corners: above the HUD bar and the
        // orbs, below the place names and the minimap)
        // (and where the letters are taller, its label as tall as theirs)
        const big = tv || E.lang.big, mb = big ? 44 + kbH : m, mt = big ? HUD_map(W)[1] + 58 : m, dx = ex - cx, dy = ey - H / 2, k = Math.min((W / 2 - m) / Math.abs(dx || 1e-3), (H / 2 - (dy > 0 ? mb : mt)) / Math.abs(dy || 1e-3)), ax = cx + dx * k, P = HUD_pan(), ay0 = H / 2 + dy * k, ay = P && ay0 < P.b + 8 && ax > P.l - 8 && ax < P.r + 8 ? P.b + 10 : ay0, a = Math.atan2(dy, dx), c = L0.exit.open ? '#6fd6cc' : '#8a7a9a';
        px.poly(g, [[ax + Math.cos(a) * 6, ay + Math.sin(a) * 6], [ax + Math.cos(a + 2.4) * 5, ay + Math.sin(a + 2.4) * 5], [ax + Math.cos(a - 2.4) * 5, ay + Math.sin(a - 2.4) * 5]], c);
        const near = (!c.view && nearestHero(L0.exit.x, L0.exit.y)) || h, dd = Math.round(Math.hypot(L0.exit.x - near.x, L0.exit.y - near.y) / T16), ad = big ? 13 : 9;   // (the wider normal-font label sits further back from the arrow)
        UI_say(g, TX('hud.exit', { dist: NUM(dd) }), ax - Math.cos(a) * ad, ay - Math.sin(a) * ad - 2 - ty - UI_mid(UI_tf()), c, UI_tf({ align: 'center', outline: '#0c0818' }));
      }
    }
    UI.hudLeftW = leftW;   // (what else sits in that gap keeps clear of them too: a 52in1 round's chips, 98-hub.js)
    // boss bar: in the gap between the place names (top left) and the minimap (top right), centered when it can be
    const B = ED.boss;
    if (B && B.alive && !B.dormant) {
      const S = HUD_strip(W, H), y = S?.boss ? 3 : 8 + HUD_under();
      const [lx, rx] = S?.boss ? [S.l, S.r] : HUD_gap(W, y, L0 ? 5 + leftW + 6 : 4, !!L0 && map, 18), w = Math.max(60, Math.min(220, rx - lx)), x = Math.round(clamp(cx - w / 2, lx, Math.max(lx, rx - w))), mid = x + w / 2;
      let nm = CAPS(B.title ? TX('hud.boss', { name: B.name, title: B.title }) : B.name), tiny = false;
      const room = S?.boss ? w - 2 : w + 20;
      if (E.font.width(nm) > room) nm = CAPS(B.name); if (E.font.width(nm) > room) tiny = true;
      if (S?.boss) px.blend(g, .85, 'normal', () => px.rect(g, x - 1, y - 1, w + 2, 10, '#0c0818'));
      UI_say(g, nm, mid, tiny ? y + 2 : y, '#ff9a6a', { align: 'center', shadow: '#05040a', outline: false, font: tiny ? 'tiny' : undefined });
      const yb = E.lang.big ? (tiny ? y + 2 : y) + E.font.height(1, { font: tiny ? 'tiny' : undefined }) + 1 : y + 10;   // (the bar under the name's row: lower where the letters are taller)
      E.ui.bar(g, x, yb, w, 6, B.hp / B.maxHp, '#d8303a');
      const ph = (B.bossDef.phases || []).slice(1); for (const p of ph) px.rect(g, x + Math.round(w * p.at), yb, 1, 6, '#ffd36a'); BRD_bar(g, x, yb + 6, w, B);
    }
    // the notices are drawn after the panels (drawNoticeFeed); the HUD tells it where the left column ends
    UI.hudDrawn = true;
}
/** The sign over a foe and the ring under a throw speak for themselves, on a plate as well as on a full HUD. */
const HUD_line = h => !MOV.off && (h.exeCur || h.act?.unsaid) ? null : promptOf(h);
/** What every seat has done at the waystone goes once across the foot of the screen, even with player one down or
 *  every view too small for a skill bar. Keep the prompts themselves for the use buttons and the shared world. */
const HUD_cleared = () => ED.heroes.length > 1 && ED.L && clearedNow(ED.L);
function HUD_result(r) {
  const s = HUD_cleared(); if (!s || UI.modal || UI.hideHud || talk.open || ED.heroes[0].net) return;
  HUD_pass(r, null, (g, f) => {
    const y = SPL.on ? f.H - (game.viewports.some(v => SPL_size(v).hud) ? 62 : 44) : UI.overBar;
    HUD_prompt(g, f, ED.heroes[0], { W: f.W, H: f.H, mid: Math.round(f.W / 2), over: y, result: s });
  });
}
/** his interaction prompt, over his skill bar (not under a panel or a conversation: '[E] Talk to ILSA' while Ilsa is
 *  talking reads as a bug), named with his own keys; a fallen hero's says a friend can raise him, or in versus when he is back */
function HUD_prompt(g, r, h, c) {
    if (!c.result && HUD_cleared()) return;
    const down = !c.result && h.dead && ED.heroes.length > 1 && !PTY_down(), line = c.result || (down ? (PTY.vs ? VS_says(h) : TX('party.wait')) : HUD_line(h)), show = !!line && !!(c.result || c.I) && !UI.modal && !(typeof talk !== 'undefined' && talk.open);
    UI.promptShown = show || (heroSeat(h) > 0 && UI.promptShown);   // (the quick notices keep over it: either half's)
    if (!show) return;
    // (a line wider than its room, a half or the part of a view beside the touch buttons, on as many rows as it needs)
    const s = c.result || promptText(line, c.I), F = UI.frame, grid = c.view ? c.clear : SPL_clear({ x: F.l, y: F.t, w: c.W, h: c.H }), K = grid || [0, c.W];
    // A second row would stand beside the plates. On a left-handed phone those start just beyond the buttons.
    if (!c.view && !c.half && !SPL.on && ED.heroes.length > 1 && (c.over < c.H - 52 || E.font.width(s) > K[1] - K[0] - 6)) K[0] += PTY_right();
    const room = Math.max(32, K[1] - K[0] - 6), R = UI_rows(s, room, h), w = Math.max(...R.map(l => E.font.width(l))), st = UI_lh(10); let x = clamp(c.mid, K[0] + 3 + w / 2, Math.max(K[0] + 3 + w / 2, K[1] - 3 - w / 2));
    if (c.half) { const L0 = c.goldR + 4 + w / 2, R0 = Math.min(c.W, K[1]) - 3 - w / 2; if (L0 <= R0) x = Math.max(x, L0); else { x = clamp(x, w / 2 + 3, Math.max(w / 2 + 3, R0)); UI.overBar = c.over = Math.min(c.over, c.goldY - st); } }   // (a half's gold stands at the line's left: beside it, or over it where the half is too narrow for both)
    if ((c.half || (c.view && HUD_tight(r))) && (h.character === 'codex' || h.character === 'dan') && x + w / 2 > c.W - 46) UI.overBar = c.over = Math.min(c.over, c.H - 62 - st);   // (his pages or his brood stand at its right)
    if (!MOV.off && c.touch && UI_tall() && r.view.id === 'side') {   // (held upright, the touch grid lifts this line across his face. Leave room above him for whoever is calling to him, too)
      const [hx, feet] = r.w(h.x, h.y, MOV_drawZ(h, r.view)), head = feet + E.charView(r.view).p(0, 0, Math.max(34, h.head || 0))[1], over = Math.floor(head - 5 * st);
      if (Math.abs(hx - x) < w / 2 + 16 && c.over + st >= head && c.over - R.length * st <= feet && over - R.length * st > HUD_under() + 60) UI.overBar = c.over = over;
    }
    R.forEach((l, i) => UI_say(g, l, x, c.over - (R.length - 1 - i) * st, down ? '#ff9a8a' : '#ffffff', { align: 'center', shadow: '#05040a', outline: '#0c0818' }));   // ('[E] Talk to Bram', '[L3] ...'; on touch the Use button says it)
    if (R.length > 1) UI.overBar = c.over = c.over - (R.length - 1) * st;
}
/** how far down the middle of the screen's top is taken where the letters are taller: versus' clock and scores, a 52in1
 *  round's clock and seats (0 in English, where the level card stands under them as it is) */
const HUD_tops = () => !E.lang.big || SPL.on ? 0 : PTY.vs ? 27 + UI_up() + VS_under() + (UI.vsDown || 0) : ED.round ? Math.max(0, HUB_G.band - UI.frame.t) : 0;
/** In a depth on a phone held sideways the room between the place's name and the menu is free. Keep rules and notices
 *  up there, clear of the hero and the signs over a hold. A timed round has its clock there, a split its own layout. */
function HUD_strip(W, H) {
  const F = UI.frame;
  if (!F.actT || ED.mode !== 'level' || ED.round || ED.staged || SPL.on || E.lang.big) return null;
  const l = 11 + (UI.hudLeftW || 0), map = HUD_map(W)[0] - 5, r = Math.min(F.barL - F.l - 4, map);
  // A second row under the menu is at eye level on a tall mount. Use the first row
  // whenever the place and the menu leave room for the name and both bars.
  const boss = ED.boss?.alive && !ED.boss.dormant && r - l >= 118 && !(UI.cardT > 0);
  return { l, r, map, boss, head: Math.round(H / 2 - 43 * (game.view.zoom || 1)) };
}
/** the level card: name, depth, the new element (not under a panel: over one the notices' band shows everything) */
function HUD_card(g, r, h, c) {
  if (!UI.card || !(UI.cardT > 0) || UI.modal || (c.view && (PTY.vs || SPL_cardOver())) || (ED.round && ED.round.done)) return;   // (a split's: once over every view: VS_over, SPL_hud; none under a 52in1 round's last word)
  // In profile he enters through the strip itself. Bring the title in just behind his head, on its own clock as before.
  let clear = 1;
  if (r.view.isSide && HUD_strip(c.W, c.H)) for (const q of ED.heroes) if (q.act?.name === 'dropin') {
    const head = r.w(q.x, q.y, MOV_drawZ(q, r.view))[1] + E.charView(r.view).p(0, 0, Math.max(q.head || 0, 36))[1];
    clear = Math.min(clear, clamp((head - 32) / 24, 0, 1));
  }
  if (!clear) { UI.cardBox = null; return; }
  if (!c.view) UI.card.keep = ED.heroes.length > HUD_heroes(r).length ? [PTY_right(), PTY_platesTop(r)] : null;   // (a party's plates at the left: its rules keep off them)
  const K = c.clear;   // (the part of a view beside the touch buttons)
  drawLevelCard(g, K ? K[1] - K[0] : c.W, c.H, K ? Math.round((K[0] + K[1]) / 2) : c.cx, c.view ? SPL_card(UI.card, c) : UI.card, clear);
}

/** the level card: the depth, the name, the new element and its rule. A composed depth's mech may carry lines (one
 *  rule per element and how they combine: levelCardInfo in 50-levels-core writes them), strings or { t, name, c }.
 *  Each gets its own rows, an element's name (name, or before a ':') picked out in its color, whole lines only (one that
 *  won't fit goes: the HUD's element icons have every rule in full); seven rows' height at most, so the band ends near
 *  the top of the hero's head (fewer, taller rows where the letters are taller), and over the prompt's line. The
 *  elements' icons lead the heading. c.I: whose keys its rules name (a split's view: its player's). c.low: a split's low
 *  view: the name once in small letters, its rows closer, right under the place names, so the hero still shows. c.top: its
 *  title's place (versus' card, once over a split's views). c.keep: [x, y], the plates' right side and the top of the
 *  highest: the rules that would run under them stand right of them */
function drawLevelCard(g, W, H, cx, c, clear = 1) {
  const a = clamp(Math.min(UI.cardT, (c.dur - UI.cardT) * 3), 0, clear);
  px.blend(g, a, 'normal', () => {
    // where it stands: under the minimap when the touch buttons push it down; where its rules won't fit there, beside the
    // minimap, as narrow as clears it (at: its top y, the width it may take wm, its title's scale, the rows' growth d1 d2,
    // the rows it keeps to nMax and the rows down to the prompt's line, UI.overBar: a short screen's, nRoom)
    const T0 = CAPS(c.title || ''), rh = UI_lh(9), M = c.mech, S = HUD_strip(W, H); let lo = !!c.low;   // (lo: the name once in small letters, its rows closer)
    const floor = S ? S.head : ED.round && E.lang.big && !c.low && !c.top ? Math.max(UI.overBar || 0, (UI.barTop || 0) - 45) : UI.overBar;   // (in a 52in1 round no prompt shows while it counts: the 3-2-1 in its small size, and a moment's goal, are all that stands under its rows)
    const at = (y, wm) => { const sc = !lo && E.font.width(T0, { scale: 2 }) <= Math.min(W, wm) - ('low' in c && E.lang.big ? 44 : 16) ? 2 : 1, d1 = UI_up({ scale: sc }) - (lo ? 8 : 0), d2 = d1 + UI_up(), r0y = y + 32 + d2, nRoom = UI.overBar === undefined ? 7 : Math.floor((floor - 4 - r0y) / rh); return { y, lo, wm: Math.min(W, wm), sc, d1, d2, nRoom, nMax: Math.max(1, Math.min(Math.floor((63 - d2) / rh), nRoom)) }; };   // (long composed names drop to one scale on narrow screens; what is under the title moves down by its row's growth, where the letters are taller; d2: the rows' start moved down by the heading's growth too; nMax: the rows that end where seven English rows end, near the top of the hero's head)
    const low = c.low || c.top ? 0 : HUD_tops() && HUD_tops() + 12 + UI_up();   // (what stands at the top in the middle, taller where the letters are: the line over the title starts under it)
    const key = W + ':' + H + ':' + ctlDevice(c.I) + ':' + (HUD_under() + VS_under()) + ':' + low + ':' + (c.keep || '') + ':' + (c.top || 0) + ':' + Math.round(UI.overBar || 0) + (S ? ':' + S.l + ':' + S.r + ':' + S.head : '');   // (worked out again for another screen or another device: its {key:} tags)
    // rows wrap to balanced widths (no word left alone on a row), cut at whole sentences; worked out once per card
    // (every line whole, on as many rows as it takes, the rules before the tip: the card keeps to nMax rows where they fit
    // there, as English has them; else it takes the rows down to the prompt's line, then the screen's width, so no rule
    // is ever cut or left out)
    const layout = (n, ww) => {
      const bal = s => UI_rows(s, ww), rows = [], lines = Array.isArray(M.lines) ? M.lines.filter(Boolean) : null;
      if (lines && lines.length) {
        const body = [], mids = M.ids || [];
        lines.forEach((l, li) => {
          // the head picked out in color: the element's name the line gives ({ t, name, c }: levelCardInfo), with the colon
          // after it, where t opens with it; else the words before its first ':' (the together line's, gold). A line of text
          // takes the color of the card's li-th element (levelCardInfo writes them in the order of M.ids): its words are
          // never read to find which element it is
          const o = typeof l === 'object', s = keyText(o ? l.t || '' : l, c.I), nm = o && (l.head || l.name), k = s.indexOf(':');
          const head = nm ? (s.startsWith(nm) ? nm + (/^ ?[:：]/.exec(s.slice(nm.length)) || [''])[0] : '') : k > 0 && E.font.width(s.slice(0, k + 1)) < ww / 2 ? s.slice(0, k + 1) : '', q = head && REG.mechanics[mids[li]];
          body.push(bal(s).map((t, i) => ({ t, c: '#e8e0f8', head: i === 0 && head && t.startsWith(head) ? head : '', hc: (o && l.c) || (q && q.color) || GOLD })));   // (a line's rows together: the card keeps whole lines)
        });
        const nb = body.flat().length, tr = M.tip ? bal(keyText(M.tip, c.I)) : [];
        if (nb + tr.length <= n) for (const t of tr) rows.push({ t, c: '#b8b0d0' });
        for (const ln of body) { if (rows.length + ln.length > n) break; rows.push(...ln); }
        return { rows, ww, all: rows.length === nb + tr.length };
      }
      const tr = bal(keyText(M.tip || '', c.I)); if (tr.length <= n) for (const t of tr) rows.push({ t, c: '#e8e0f8' });
      return { rows, ww, all: tr.length <= n };
    };
    if (!c._rows || c._rowsK !== key) {
      const fit = P => { const w0 = Math.min(M.lines ? 340 : 300, W - 30, P.wm - 16); let R = layout(P.nMax, w0); for (const [n, w] of [[P.nRoom, w0], [P.nRoom, P.wm - 16]]) { if (R.all) break; const q = layout(Math.max(1, n), w); if (q.all || q.rows.length > R.rows.length) R = q; } return R; };
      let P = S ? at(2, Math.max(64, S.r - S.l)) : at(c.low ? 18 + HUD_under() : c.top || Math.round(Math.max(H * .16 + VS_under(), low, HUD_under() ? HUD_under() + 72 : 0)), W), R = M ? fit(P) : { rows: [], ww: 0, all: true };
      if (M && !S && !R.all && !c.low && !c.top && HUD_under() > 0) { const P2 = at(Math.round(Math.max(H * .16, low)), 2 * (W - 82 - cx)), R2 = fit(P2); if (R2.all || R2.rows.length > R.rows.length) { P = P2; R = R2; } }
      // (no room for its rules under what a round has at the top: the name small, as a split's low view has it)
      if (M && !R.all && !lo && !c.top && low) { lo = true; const P3 = at(low - 16 - UI_up(), W), R3 = fit(P3); if (R3.all || R3.rows.length > R.rows.length) { P = P3; R = R3; } lo = false; }
      // (beside the plates, where its words would run under them: as wide as it was, or as the room there, which ends before
      // the touch buttons it reaches down to)
      c._rowsX = cx; const K = c.keep;
      if (S) {
        P.cx = c._rowsX = Math.round((S.l + S.r) / 2);
        if (M && !R.all) { lo = true; P = at(2, P.wm); P.cx = c._rowsX; R = fit(P); }
        // The place and depth are already at the left. For the longest rules use the space below the place, next to
        // the element icons. If the extra width under Menu saves more rows than it costs, use that too.
        if (!R.all || E.font.width(T0) > S.r - S.l - 8) {
          P.bare = true; P.d1 = -15;
          if (M) {
            const beside = 12 + 16 * (M.ids || ED.L.mechs || []).length, under = Math.max(24, HUD_under() + 2);
            const place = (l, r, y) => { const q = layout(Infinity, Math.max(48, r - l - 16)); return { x: Math.round((l + r) / 2), y, end: y + q.rows.length * rh, q }; };
            const a = place(beside, S.r, 24), b = place(under >= 40 ? 5 : beside, S.map, under), pick = b.end < a.end ? b : a;
            R = pick.q; c._rowsX = pick.x; P.d2 = pick.y - P.y - 32;
          }
        }
        R.ww = Math.max(0, ...R.rows.map(l => E.font.width(l.t)));   // (the shade only as wide as the writing)
      } else if (K && R.rows.length && P.y + 33 + P.d2 + R.rows.length * rh > K[1] && cx - Math.max(...R.rows.map(l => E.font.width(l.t))) / 2 < K[0] - 5) {   // (K[0]: 4 clear of them)
        const F = UI.frame, act = TOUCH.el && F.actT > 0 && F.actL - F.l > cx && P.y + 33 + P.d2 + R.rows.length * rh > F.actT - F.t, ends = act ? F.actL - F.l : W, fits = w => R.ww > w ? layout(Math.max(1, P.nRoom), w) : R;
        let q = fits(ends - K[0] - 20), x1 = ends; if (!q.all && act) { q = fits(W - K[0] - 20); x1 = W; }
        if (q.all) { R = q; c._rowsX = Math.min(Math.round(K[0] + 8 + R.ww / 2), x1 - 4 - R.ww / 2); }
      }
      c._rows = R.rows; c._rowsW = R.ww; c.rowsAt = P; c._rowsK = key;
    }
    const P = c.rowsAt, y = P.y, sc = P.sc, d1 = P.d1, d2 = P.d2, Wc = P.wm, rx = c._rowsX;   // (Wc: the width the heading keeps to; rx: the rules' middle)
    if (S) cx = P.cx;
    const hb = Math.max(E.font.width(T0, { scale: sc }), M ? c._rowsW : 0) / 2 + 8, late = c.after ? clamp((c.dur - UI.cardT - c.after) * 4, 0, 1) : 1;   // (late: how far its rules are there: showCard's after)
    UI.cardBox = { a, x0: cx - hb, x1: Math.max(cx, rx) + hb, y0: y - 14 - UI_up(), y1: M ? y + 33 + d2 + (late > 0 ? c._rows.length * rh : 0) : y + 20 + d1 };   // (what it covers, and how solid: the names of things on the floor dim under it, drawDrops)
    if (S) {
      const tb = P.bare ? 0 : E.font.width(T0, { scale: sc }) / 2 + 2, rb = c._rowsW / 2 + 8;
      Object.assign(UI.cardBox, { x0: Math.min(cx - tb, rx - rb), x1: Math.max(cx + tb, rx + rb), y0: y });
    }
    if (!P.lo && !S) E.font.text(g, c.sub || '', cx, y - 12 - UI_up(), '#c8c0d8', { align: 'center', shadow: '#05040a', outline: false });
    if (!P.bare) E.font.title(g, T0, cx, y + (sc === 1 && !(S && P.lo) ? 5 : 0), { scale: sc, colors: ['#fff6c8', '#ffd36a', '#e07a2a'], depth: sc, align: 'center' });
    if (!M) return;
    const rows = c._rows, ww = c._rowsW;
    if (rows.length && late > 0) px.blend(g, .5 * late, 'normal', () => px.rect(g, rx - ww / 2 - 8, y + 30 + d2, ww + 16, rows.length * rh + 3, '#05030c'));   // a dark band: the rules read over any floor
    // the heading, led by the elements' icons (all of a combination's)
    const mn = String(M.name || '');
    let hd = CAPS(M.plain ? mn : M.combo ? TX('card.new_combo', { name: mn }) : TX('card.new', { name: mn })); if (E.font.width(hd) > Wc - 40) hd = CAPS(mn);
    const ids = (M.ids || (M.combo && ED.L && ED.L.mechs) || [M.id]).filter(id => REG.mechanics[id] && REG.mechanics[id].icon), iw = ids.length ? ids.length * 14 + 2 : 0, hw = E.font.width(hd, E.font.width(hd) > Wc - 40 - iw ? { font: 'tiny' } : undefined), x0 = Math.round((!S && rx > cx ? Math.max(cx, Math.min(rx, c.keep[0] + (hw + iw) / 2)) : cx) - (hw + iw) / 2);
    const iy = y + 18 + d1 + UI_mid();
    if (!S || hw + iw <= S.r - S.l) {   // (every element of a long combination is also named in colour on its own row)
      ids.forEach((id, i) => { const Q = REG.mechanics[id]; E.ui.box(g, x0 + i * 14, iy, 13, 13, { bg: '#1a1428', border: Q.color || PANEL_BORDER, shadow: false, gradient: false }); Q.icon(g, x0 + i * 14 + 1, iy + 1, .7); });
      E.font.text(g, hd, x0 + iw, y + 22 + d1, M.color || GOLD, { shadow: '#05040a', outline: '#0c0818', font: hw < E.font.width(hd) ? 'tiny' : undefined });
    }
    if (late > 0) px.blend(g, late, 'normal', () => rows.forEach((l, i) => {
      const yy = y + 32 + d2 + i * rh;
      if (!l.head) return E.font.text(g, l.t, rx, yy, l.c, { align: 'center', shadow: '#05040a', outline: false });
      // the head in its color, then the rest; right to left the head leads from the right
      const tw = E.font.width(l.t), lx = Math.round(rx - tw / 2), rest = l.t.slice(l.head.length), hw0 = E.font.width(l.head);
      if (E.lang.dir === 'rtl') { E.font.text(g, l.head, lx + tw, yy, l.hc, { shadow: '#05040a', outline: false, align: 'right' }); E.font.text(g, rest, lx + tw - hw0 - 1, yy, l.c, { shadow: '#05040a', outline: false, align: 'right' }); return; }
      E.font.text(g, l.head, lx, yy, l.hc, { shadow: '#05040a', outline: false }); E.font.text(g, rest, lx + hw0 + 1, yy, l.c, { shadow: '#05040a', outline: false });
    }));
  });
}
/* ---------- the notice feed ----------
 * notify() (00-core) pushes lines onto `notes`; the UI takes each one as it is pushed and sorts it, so no line ever
 * sits on the fight, a title, a panel's body or a tooltip:
 *  - PICKUPS (the item names BUS 'pickup' has just named) go to a small log at the left, under the buff row;
 *  - QUICK feedback (1.6 s or less: NOT ENOUGH EMBER, NO POTIONS, BAG FULL) sits just over the skill bar, where the
 *    eye already is when a skill fails;
 *  - everything else (level-ups, legendary drops, a boss slain, tips) is a column of at most four lines at the top,
 *    under the boss bar, well clear of the hero. It holds (its lines wait, their clocks stopped) while a level card or
 *    a boss's name card is up, so no title is ever talked over, and while a hero leaps into a waystone, who turns over
 *    right there; a queue past four lines hurries the oldest out;
 *  - a tip about the very moment (first: 94-tips.js, 2) stands before all of them and alone, while they wait;
 *  - a line that repeats merges with the live one ('BAG FULL  x3'), and level-ups fold into one line;
 *  - over a panel every line moves to a band above the panel (over its title strip when there is no room), never
 *    over its body and always under its tooltips; the death screen shows none.
 * Long lines wrap to the column; the column ghosts while the mouse is over it (a loot label under it stays readable). */
const NT = { top: [], quick: [], picks: [], named: [], holdT: 0, drawAt: 0 };
const NT_TOP = 4;
/** A hero's news, coins and collar stay with the game they came from. */
function NT_title() {
  notes.length = NT.top.length = NT.quick.length = NT.picks.length = NT.named.length = 0;
  NT.rect = NT.qRect = null; NT.holdT = NT.shown = 0;
}
BUS.on('pickup', e => { if (e && e.item && !heroSeat(e.h)) NT.named.push({ name: e.item.name, it: e.item, t: game.real }); });
BUS.on('bossWake', () => { NT.holdT = game.real + 3.9; });   // the boss's name card (36-bosses draws it for 3.8 s)
BUS.on('heroDie', e => { if (!PTY_lastDown(e && e.h)) return; NT.top.length = 0; NT.quick.length = 0; });   // nothing stale greets him in town (a party's last fall: while a friend stands the notices go on)
/** sort one new line into the feed. notify() pushes onto the core's `notes`, which keeps only six: the feed takes each
 *  line the moment it is pushed instead (a boss kill's burst of level-ups, drops and pickups loses nothing) */
notes.push = function (...a) { for (const n of a) NT_route(n); return this.length; };
function NT_pull() { while (notes.length) NT_route(notes.shift()); if (NT.named.length) NT.named = NT.named.filter(q => game.real - q.t < 1); }
function NT_route(n) {
  if (!n || UI.isOpen('death')) return;
  {
    const e = { text: String(n.text), color: n.color, t: 0, dur: n.dur || 3, n: 1 }; if (n.tip) { e.tip = n.tip; e.first = !!n.first; }   // (first: it stands before all the others and alone, about this very moment: 94-tips.js)
    if (n.art) e.art = n.art;   // (the sign of this reading alone: ART_slot takes its line back as soon as he has chosen)
    const k = NT.named.findIndex(q => q.name === e.text);
    if (k >= 0) {   // an item he just picked up: the pickup log (the same name twice counts)
      const it = NT.named.splice(k, 1)[0].it, same = NT.picks.find(q => q.text === e.text && q.t < q.dur - .6);
      if (same) { same.n++; same.t = Math.min(same.t, .2); } else { NT.picks.push({ text: e.text, color: e.color, t: 0, dur: 3.4, n: 1, it }); if (NT.picks.length > 6) NT.picks.shift(); }
      return;
    }
    const same = NT.top.find(q => q.text === e.text && q.art === e.art) || NT.quick.find(q => q.text === e.text && q.art === e.art);
    if (same) { same.n++; same.t = Math.min(same.t, .2); same.dur = Math.max(same.dur, e.dur); return; }
    // a level-up carries its numbers ({ lv: { lvl, sk, pa } }: 20-hero's levelUpFx), never read back from its words
    const lv = n.lv ? Object.assign({}, n.lv) : null, prev = lv && NT.top.find(q => q.lv);
    if (prev) {   // level-ups fold: one line with the newest level and every point they gave (in the hero's own words: levelUpText)
      const L0 = prev.lv; L0.lvl = lv.lvl; L0.sk += lv.sk; L0.pa += lv.pa;
      prev.text = L0.sk || L0.pa ? levelUpText(L0.lvl, L0.sk, L0.pa) : e.text;
      prev.t = Math.min(prev.t, .2); prev.dur = Math.max(prev.dur, e.dur); return;
    }
    if (lv) e.lv = lv;
    if (e.dur <= 1.6) { NT.quick.push(e); if (NT.quick.length > 2) NT.quick.shift(); }
    else if (e.first) NT.top.unshift(e); else { NT.top.push(e); if (NT.top.length > 12) NT.top.splice(NT.top[0].first ? 1 : 0, 1); }
  }
}
/** The top notices wait during a title or the tavern's conversation. On a fast first trip
 * home the whole controls legend would otherwise sit across Mira's first lines. */
const NT_card = () => !UI.modal && (UI.cardT > 0 || game.real < NT.holdT || !!ED.L?.TVN?.news);
/** A leap into a waystone's ring turns over where the notices stand. In a split the shared column can
 *  cover the last blow too. Fade it out on the pair's clock and let the news wait for the landing. */
const NT_clear = () => {
  if (!UI.modal) for (const h of ED.heroes) {
    const a = h.act; if (!a) continue;
    if (a.name === 'leapin') return clamp(1 - a.t / .15, 0, .99);
    if (SPL.on && a.name === 'execute' && a.holds?.boss && a.x) return clamp(1 - a.x.A.t / .15, 0, .99);
  }
  return 1;
};
/** do they wait, their clocks stopped: under a card, and while somebody leaps (what is said as he does is first seen when he is down) */
const NT_held = () => NT_card() || NT_clear() < 1;
// Give him the whole line after the sign has faded, even if somebody had Skills open meanwhile.
const NT_waiting = n => n.art && (n.art.t < ART_FLY.over || UI.isOpen('skills')) && ED.heroes.some(h => h.ART_new === n.art);
function NT_age(dt) {
  const held = NT_held(), tick = (list, n) => { for (let i = 0; i < list.length; i++) if (i < n && !NT_waiting(list[i])) list[i].t += dt; for (let i = list.length - 1; i >= 0; i--) if (list[i].t > list[i].dur) list.splice(i, 1); };
  if (UI.modal) tick(NT.top, NT.top.length);   // over a panel only the newest shows: the rest runs out unseen
  else if (!held) { const n = NT.top[0] && NT.top[0].first ? 1 : NT.shown || 1, q = NT.top[0]; if (q && !q.first && NT.top.length - n > 3) q.dur = Math.min(q.dur, Math.max(q.t + .5, 1.5)); tick(NT.top, n); }   // a long queue hurries the oldest line out
  tick(NT.quick, 2); tick(NT.picks, 6);
}
const NT_alpha = n => n.art && (n.art.t < ART_FLY.over || UI.isOpen('skills')) ? 0 : n.t < .15 ? n.t / .15 : n.t > n.dur - .5 ? (n.dur - n.t) / .5 : 1;
/** one row of the feed, centred at x; a notice's words, as often as it came */
const NT_line = (g, s, x, y, c, a) => px.blend(g, a, 'normal', () => E.font.text(g, s, x, y, c, { align: 'center', shadow: '#05040a', outline: '#0c0818' }));
const NT_label = n => keyText(n.text, game.input) + (n.n > 1 ? '  x' + NUM(n.n) : '');   // ({key:action} filled now, for the device in use now: player 1's, whoever has a panel open)
/** the feed, drawn after the panels and before every tooltip. rect: the top modal panel's [x, y, w, h], or null */
function drawNoticeFeed(g, W, H, rect, hud) {
  NT_pull();
  const now = performance.now(); if (now - (UI.updAt || 0) > 120) { const dt = clamp((now - (NT.drawAt || now)) / 1000, 0, .1); UI.cardT -= dt; NT_age(dt); }   // a scene without updateUI (the attract mode) still ages its lines
  NT.drawAt = now;
  if (UI.isOpen('death')) return;
  const cx = Math.round(W / 2), line = (...a) => NT_line(g, ...a), label = NT_label;
  NT.rect = null; if (!SPL.on || rect) NT.qRect = null;   // (a split's quick lines have been drawn, in player 1's view)
  if (rect) {   // over a panel: whole notices in a band above it, the newest last; where the newest won't fit there, it
    // alone over the panel's foot where it has a hint line there (a shop's, the bag's, the passive tree's: the title says
    // where he is) and no finger's chosen item has its actions there (LOT_popped), else over its title strip; the band as
    // wide as the line or the strip (less the name on a guest's panel: JOIN_tag), so no piece of either shows round it
    const list = NT.top.concat(NT.quick).filter(n => NT_alpha(n) > 0).sort((a, b) => b.t - a.t);   // oldest first: the newest is last
    if (!list.length) return;
    const full = rect[1] <= 1 && rect[3] >= H - 2, ft = full || (typeof LOT_UI !== 'undefined' && LOT_UI.P === UI.top() && LOT_UI.footTop != null && !LOT_popped()), st = UI_lh(11), top = TOUCH.el ? Math.max(3, (UI.frame.barB || 0) + 1) : 3, room = Math.floor((rect[1] - top) / st), sw = full ? W : ft ? rect[2] - 4 : rect[2] - (UI.who ? 56 : 34);   // (top: under the touch buttons, where they show)
    const rowsOf = (n, w) => E.font.wrap(label(n), w).map(s => ({ s, n }));
    let keep = [];
    if (room >= 1) for (let i = list.length - 1; i >= 0; i--) { const R = rowsOf(list[i], Math.min(W - 16, 320)); if (keep.length + R.length > room) break; keep = R.concat(keep); }
    const above = keep.length > 0; if (!above) keep = rowsOf(list[list.length - 1], sw - 16);
    // (more rows than the title strip holds would stand over the panel's own: under the panel, where the screen has room
    // there, else at its left, under the place's names and icons)
    const wide = !above && !ft && keep.length > 1 ? rowsOf(list[list.length - 1], Math.min(W - 16, 320)) : [], y2 = rect[1] + rect[3] + 4, below = wide.length > 0 && y2 + wide.length * st <= H, beside = wide.length > 0 && !below && rect[0] >= 120; if (below) keep = wide; else if (beside) keep = rowsOf(list[list.length - 1], rect[0] - 20);
    const y0 = below ? y2 : beside ? Math.max(rect[1] + 2, 44 + UI_up()) : above ? rect[1] - 2 - keep.length * st : ft ? rect[1] + rect[3] - 12 - UI_up() - (keep.length - 1) * st : rect[1] + 4;
    const bx = above || below || full ? cx : beside ? Math.round(rect[0] / 2) : Math.round(rect[0] + rect[2] / 2);   // (over the foot or the strip: the panel's middle)
    // (one band under every row, as tall as they are: above, the screen's width, the HUD's top row under it hidden a moment, not cut)
    const bw = above || below ? W : beside ? rect[0] - 4 : sw, bh = (keep.length - 1) * st + Math.max(UI_lh(11), E.lang.big ? E.font.height(1) + 4 : 0);
    px.blend(g, Math.max(...keep.map(r0 => NT_alpha(r0.n))), 'normal', () => px.rect(g, Math.round(bx - bw / 2), y0 - 2, bw, bh, '#05030c'));
    keep.forEach((r0, i) => line(r0.s, bx, y0 + i * st, r0.n.color, NT_alpha(r0.n)));
    return;
  }
  if (!hud) {   // a scene without the HUD (the title, the gallery): the old place, a third of the way down
    let y = Math.round(H * .3);
    for (const n of NT.top.slice(0, NT_TOP).concat(NT.quick)) for (const s of E.font.wrap(label(n), W - 20)) { line(s, cx, y, n.color, NT_alpha(n)); y += UI_lh(10); }
    return;
  }
  // the column at the top: between the left column (place, elements, buffs, pickups) and the minimap (in a split across
  // the views, in the middle, under what stands at their tops: SPL_feed)
  if (!NT_card() && NT_clear() > 0) {
    // (L0 R0: the left column's end and the minimap's width; on a phone on its side the grid of skill buttons too, on
    // the hand's side, where it reaches up beside the column: UI.frame.actL, actR, actT, HUD_layout)
    const F = UI.frame, grid = TOUCH.el && F.actT > 0 && F.actT < 28 + UI_up() + HUD_under() + 5 * UI_lh(10) + 8, gr = grid && F.actL - F.l > W / 2, [gl, gg] = HUD_gap(W, 28 + UI_up() + HUD_under(), 4, true, 5 * UI_lh(10));
    const S = HUD_strip(W, H), L0 = S ? Math.max(118, S.l) : Math.max(UI.feedL || 118, gl, grid && !gr ? F.actR - F.l + 4 : 0), R0 = S ? W - S.r : Math.max(W - gg - 2, gr ? W - (F.actL - F.l) + 4 : 0);
    const SF = SPL.on ? SPL_feed(W) : null, ww = SF ? SF.w : clamp(W - L0 - R0 - 8, S ? 48 : 110, 300), fx = SF ? SF.x : Math.round(clamp((L0 + W - R0) / 2, ww / 2 + 4, W - ww / 2 - 4)), m = UI.mouse, rows = [];
    let shown = 0;   // whole lines, three rows above the arrows of a hold on a phone, five elsewhere. The rest wait.
    for (const n of NT.top.slice(0, NT_TOP)) { const L = UI_rows(label(n), ww, n); if (shown && (NT.top[0].first || rows.length + L.length > (S ? 3 : 5))) break; shown++; const a = NT_alpha(n) * NT_clear(); for (const s of L) rows.push({ s, n, a }); }
    NT.shown = shown;
    const st = UI_lh(10), y0 = SF ? SF.y : S ? S.boss ? 28 : 4 : 28 + UI_up() + HUD_under() + VS_under(), o0 = UI.hotO || [0, 0], mx = m.x - o0[0], my = m.y - o0[1], ghost = rows.length && mx > fx - ww / 2 - 4 && mx < fx + ww / 2 + 4 && my > y0 - 3 && my < y0 + rows.length * st + 2 ? .3 : 1;
    rows.forEach((r0, i) => { if (r0.a > 0) line(r0.s, fx, y0 + i * st, r0.n.color, r0.a * ghost); });
    if (rows.length) NT.rect = [fx - ww / 2 - 8 + o0[0], y0 - 8 + o0[1], ww + 16, rows.length * st + 16];   // (where a flick sweeps it away: screen pixels)
  }
  if (!SPL.on) NT_drawQuick(g, cx, H);
}
/** the quick feedback over the skill bar (above the interaction prompt when one shows), centred at cx: player 1's, so in a
 *  split it stands in his view */
function NT_drawQuick(g, cx, H) {
  NT.qRect = null; let qy = (UI.overBar !== undefined ? UI.overBar : H - 50) - (UI.promptShown ? UI_lh(11) : 0); const qs = UI_lh(10), qy1 = qy + qs, o1 = UI.hotO || [0, 0];
  for (let i = NT.quick.length - 1; i >= 0; i--) { const n = NT.quick[i], a = NT_alpha(n); if (a <= 0) continue; NT_line(g, NT_label(n), cx, qy, n.color, a); qy -= qs; }
  if (qy < qy1 - qs) NT.qRect = [cx - 90 + o1[0], qy + 4 + o1[1], 180, qy1 - qy + 4];
}
/** a flick on a touch screen sweeps a notice away: up or sideways over the notice column empties it, over the quick lines
 *  above the skill bar empties those; up over the level card (or a boss's name card) puts the card away. Returns true
 *  when it took the flick */
function NT_swipe(sw) {
  const inR = r0 => r0 && sw.x >= r0[0] && sw.x < r0[0] + r0[2] && sw.y >= r0[1] && sw.y < r0[1] + r0[3];
  if (sw.dir === 'down') return false;
  if (inR(NT.rect)) { NT.top.length = 0; return true; }
  if (inR(NT.qRect)) { NT.quick.length = 0; return true; }
  const W = game.W, H = game.H;
  if (sw.dir === 'up' && (UI.cardT > 0 || game.real < NT.holdT) && sw.y < H * .55 && sw.x > W * .15 && sw.x < W * .85) { UI.cardT = Math.min(UI.cardT, 0); NT.holdT = 0; BUS.emit('cardAway', {}); return true; }
  return false;
}
/** the pickup log: the items he just picked up, under the buff row. They slide in from the left in their rarity's
 *  color and fade out; names are cut to the column (tiny, but the normal font on a TV: UI_tf) */
function NT_drawPicks(g, x, y, maxW, rows = 5) {
  const f = UI_tf(), gy = (f.font ? 0 : 1) + UI_mid(f), step = UI_lh(f.font ? 8 : 9, f);   // (the gem keeps to the middle of the taller line)
  let yy = y, w = 0;
  if (rows > 0) for (const q of NT.picks.slice(-Math.min(5, rows))) {
    const a = NT_alpha(q); if (a <= 0) continue;
    const sx = x - Math.round((1 - E.ease.outCubic(Math.min(1, q.t / .22))) * 12), c = q.color || '#e8e0f8', dk = E.shade(c, -.55);
    const tail = q.n > 1 ? ' x' + NUM(q.n) : '', s = UI_fit(CAPS(q.text), maxW - 8, f, tail);
    px.blend(g, a, 'normal', () => {
      const gt = yy + gy;
      px.rect(g, sx + 1, gt, 3, 5, '#0c0818'); px.rect(g, sx, gt + 1, 5, 3, '#0c0818'); px.rect(g, sx + 2, gt + 1, 1, 3, c); px.rect(g, sx + 1, gt + 2, 3, 1, c); px.dot(g, sx + 2, gt + 2, q.it && q.it.rarity >= 3 ? '#ffffff' : dk);   // a rarity gem
      UI_say(g, s + tail, sx + 7, yy, c, Object.assign({ outline: '#0c0818' }, f));
    });
    w = Math.max(w, 7 + E.font.width(s + tail, f)); yy += step;
  }
  return w;
}
/** a skill's tag (S.tags: 'melee', 'aoe') as the player reads it: 28-progression's word for it (skillTagName: its
 *  skills.tag.* lines), else the tag itself (a page built without the skills panel) */
const UI_tag = t => typeof skillTagName === 'function' ? skillTagName(t) : t;
function skillTip(h, id) {
  const S = REG.skills[id], k = h.skills[id] || {}, rank = skillRank(h, id), rune = k.rune && S.runes && S.runes.find(q => q.id === k.rune);
  const tags = (S.tags || []).map(UI_tag).concat(S.el && S.el !== 'phys' ? [EL(S.el).name] : []);
  const out = [{ t: S.name + '  •  ' + TX('hud.skill.rank', { rank: NUM(rank) }), c: GOLD, big: true }, { t: E.lang.list(tags, { type: 'unit', style: 'short' }), c: '#9a90b0' }];
  const cost = skillCost(h, S); if (cost) out.push({ t: TX('hud.skill.cost', { cost: NUM(cost) }), c: '#ffb070' }); if (S.gen) out.push({ t: TX('hud.skill.gen', { gen: NUM(S.gen) }), c: '#ffb070' }); if (S.cd) out.push({ t: TX('hud.skill.cd', { time: TX('hud.secs', { secs: UI_dec(skillCd(h, S)) }) }), c: '#8fe3ff' });
  out.push({ t: typeof S.desc === 'function' ? S.desc(rank, k.rune) : S.desc || '', c: '#e8e0f8' });
  if (rune) out.push({ t: TX('hud.skill.rune', { rune: rune.name, desc: rune.desc }), c: '#ff9a4a' });
  if (typeof PRG_skillExtra === 'function') out.push(...PRG_skillExtra(h, id));   // mastery and rune tiers past rank 5
  return out;
}
/** the minimap: explored floor, walls, the exit, monsters nearby, the hero. It is drawn through the camera's own
 *  projection (flattened to the ground), so it turns and tilts with the view like Diablo's automap; from the side, where the
 *  ground is a line, from above, with that line across it */
const MAP_VIEW = new E.View('map', 'Map' /* not words: a view's name, never shown */, 0, 75, 1.5);
function drawMinimap(g, r, L0, who, h = who, part = null) {   // (who: whose map key; h: who stands in its middle; part: [x, y, w, h], the part of the screen it fills, with nobody's own middle: a split's spare corner)
  const big = !part && (ED.heroes.length > 1 && !r.viewport ? playerKeys().some(K => K.down('map')) : (heroKeys(who) || PTY_NONE).down('map')) && !UI.modal, yb = Math.max(25 + HUD_under(), HUD_pan() ? HUD_pan().b + 4 : 0);   // (d-pad ↑ walks a panel's list: not the map then)
  if (!part && !big && !HUD_map(r.W)[2]) return;
  const [x0, y0, W0, H0] = part || (big ? [r.viewport ? 8 : 30, yb, r.W - (r.viewport ? 16 : 60), r.H - 25 - yb] : HUD_map(r.W)), v = r.view.isSide ? MAP_VIEW : r.view, k = (big || part ? 3.2 : 1.3) / (T16 * v.scale / (v.zoom || 1)) * T16 / T16;
  const hp0 = v.p(h.x, h.y, 0), cxm = x0 + W0 / 2, cym = y0 + H0 / 2;
  const M = (wx, wy) => { const q = v.p(wx, wy, 0); return [cxm + (q[0] - hp0[0]) * k, cym + (q[1] - hp0[1]) * k]; };
  const inside = ([sx, sy]) => sx >= x0 && sy >= y0 && sx < x0 + W0 - 1 && sy < y0 + H0 - 1;
  px.blend(g, big ? .85 : .7, 'normal', () => px.rect(g, x0, y0, W0, H0, '#08060e'));
  // the explored map is rendered once into a cached image in minimap space (rebuilt when new ground is seen or the
  // camera turns), then blitted around the hero: a few hundred polygons once, not every frame
  const key = v.id + ':' + v.yawDeg + ':' + v.pitchDeg + ':' + k.toFixed(4), c = SPL.on ? SPL_map(L0, key) : L0._mm || (L0._mm = {});   // (a split shows it at several sizes at once: an image each)
  if (c.key !== key || (c.v !== L0.seenV && game.real - (c.t || 0) > .3)) {
    const map = L0.map, W = L0.w * T16, H = L0.h * T16; let bx0 = 1e9, by0 = 1e9, bx1 = -1e9, by1 = -1e9;
    for (const [x, y] of [[0, 0], [W, 0], [0, H], [W, H]]) { const q = v.p(x, y, 0); bx0 = Math.min(bx0, q[0] * k); bx1 = Math.max(bx1, q[0] * k); by0 = Math.min(by0, q[1] * k); by1 = Math.max(by1, q[1] * k); }
    const cw = Math.ceil(bx1 - bx0) + 4, ch = Math.ceil(by1 - by0) + 4;
    if (!c.cv || c.cv.width !== cw || c.cv.height !== ch) { c.cv = E.mkCanvas(cw, ch); c.g = E.ctx2d(c.cv); }
    const cg = c.g; cg.clearRect(0, 0, cw, ch); cg._c = null;
    const P0 = (x, y) => { const q = v.p(x, y, 0); return [q[0] * k - bx0 + 2, q[1] * k - by0 + 2]; };
    const floorAt = (cx, cy) => map.cell(cx, cy) === 0 && !(map.floorTags && map.floorTags[cy * L0.w + cx] === 'pit');
    for (let cy = 0; cy < L0.h; cy++) for (let cx = 0; cx < L0.w; cx++) {
      const i = cy * L0.w + cx; if (!L0.seen[i]) continue;
      const cell = L0.cells[i], tag = map.floorTags && map.floorTags[i]; let col;
      if (cell) { if (!(floorAt(cx + 1, cy) || floorAt(cx - 1, cy) || floorAt(cx, cy + 1) || floorAt(cx, cy - 1))) continue; col = cell === 1 ? '#9a8ab8' : '#7a6a98'; }   // only walls that face a floor
      else if (tag === 'pit') continue;
      else col = tag === 'water' || tag === 'deep' ? '#3a6aa8' : tag === 'ice' ? '#8ab0d0' : tag === 'lava' ? '#b84a1a' : tag === 'rail' ? '#8c8a98' : tag === 'gear' ? '#8a6a38' : tag === 'runner' ? '#6e2c3a' : '#3e3458';   // (a line to ride, a floor that turns, a nave's cloth: 52-layouts.js)
      px.poly(cg, [P0(cx * T16, cy * T16), P0(cx * T16 + T16, cy * T16), P0(cx * T16 + T16, cy * T16 + T16), P0(cx * T16, cy * T16 + T16)], col);
    }
    Object.assign(c, { key, v: L0.seenV, t: game.real, ox: bx0 - 2, oy: by0 - 2 });
  }
  // blit: the hero's minimap position at the panel center, clipped to the panel
  const hx = hp0[0] * k - c.ox, hy = hp0[1] * k - c.oy, sx0 = Math.max(0, Math.round(hx - W0 / 2 + 1)), sy0 = Math.max(0, Math.round(hy - H0 / 2 + 1));
  const dx0 = Math.round(cxm - (hx - sx0)), dy0 = Math.round(cym - (hy - sy0)), bw = Math.min(c.cv.width - sx0, x0 + W0 - 1 - dx0), bh = Math.min(c.cv.height - sy0, y0 + H0 - 1 - dy0);
  if (bw > 0 && bh > 0) g.drawImage(c.cv, sx0, sy0, bw, bh, dx0, dy0, bw, bh);
  const seenAt = (x, y) => L0.seen[Math.floor(y / T16) * L0.w + Math.floor(x / T16)];
  if (v === MAP_VIEW && !part) for (let x = x0 + 2; x < x0 + W0 - 2; x += 4) px.rect(g, x, cym, 2, 1, '#8a7ab0');   // (the line the picture is cut at)
  if (L0.exit && seenAt(L0.exit.x, L0.exit.y)) { const q = M(L0.exit.x, L0.exit.y); if (inside(q)) px.rect(g, q[0] - 1, q[1] - 1, 3, 3, L0.exit.open ? '#6fd6cc' : '#8a7a9a'); }
  if (L0.waystone) { const q = M(L0.waystone.x, L0.waystone.y); if (inside(q)) px.rect(g, q[0] - 1, q[1] - 1, 3, 3, '#6fd6cc'); }
  if (L0.portal) { const q = M(L0.portal.x, L0.portal.y); if (inside(q)) px.rect(g, q[0] - 1, q[1] - 1, 3, 3, '#8ab4ff'); }
  for (const t of L0.things) if (t.mapColor && !t.dead && !t.hidden && seenAt(t.x, t.y)) { const q = M(t.x, t.y); if (inside(q)) px.dot(g, q[0], q[1], t.mapColor); }
  for (const m of ED.foes) { if (!m.alive || m.TRN_post || Math.hypot(m.x - h.x, m.y - h.y) > 200) continue; const q = M(m.x, m.y); if (inside(q)) px.dot(g, q[0], q[1], m.boss ? '#ff5a3a' : m.elite ? '#ffd36a' : '#d8303a'); }
  if (L0.npcs) for (const n of L0.npcs) { const q = M(n.x, n.y); if (inside(q)) px.dot(g, q[0], q[1], '#ffd36a'); }
  BUS.emit('minimap', { g, at: M, inside, big, mid: h });   // (dots of its own: a 52in1 ghost race's other players, 98-hub.js)
  if (!part) { px.rect(g, cxm - 1, cym - 1, 3, 3, '#ffffff'); px.dot(g, cxm, cym, ED.heroes.length > 1 ? seatColor(h) : '#2f8f86'); }   // (in a party each hero in his seat's colour: the others' in 86-party.js)
  px.rect(g, x0, y0, W0, 1, '#5a4a70'); px.rect(g, x0, y0 + H0 - 1, W0, 1, '#5a4a70'); px.rect(g, x0, y0, 1, H0, '#5a4a70'); px.rect(g, x0 + W0 - 1, y0, 1, H0, '#5a4a70');
  if (!big && !part) hot(x0, y0, W0, H0, { tip: () => [{ t: TX('hud.map'), c: GOLD }, { t: TX('hud.map.hold'), c: '#c8c0d8' }] });
}
/** mark what the hero has seen (a radius around him). The last cell swept is kept so a hero standing still costs
 *  nothing: player 1's (and a place's) on the level, each seat's own (UI_SEEN) */
const UI_SEEN = new WeakMap();
function reveal(L0, h, rad = 9) {
  const cx = Math.floor(h.x / T16), cy = Math.floor(h.y / T16);
  if (heroSeat(h)) { let c = UI_SEEN.get(h); if (!c || c.L !== L0) UI_SEEN.set(h, c = { L: L0, x: null, y: null }); if (cx === c.x && cy === c.y) return; c.x = cx; c.y = cy; }
  else { if (cx === L0._rvx && cy === L0._rvy) return; L0._rvx = cx; L0._rvy = cy; }
  for (let y = cy - rad; y <= cy + rad; y++) for (let x = cx - rad; x <= cx + rad; x++) if (x >= 0 && y >= 0 && x < L0.w && y < L0.h && (x - cx) * (x - cx) + (y - cy) * (y - cy) <= rad * rad) { const i = y * L0.w + x; if (!L0.seen[i]) { L0.seen[i] = 1; L0.seenV = (L0.seenV || 0) + 1; } }
}
/** draw the open panels and the tooltip (after the HUD) */
function drawPanels(r) {
  r.overlay(g => {
    let rect = null;   // the top modal panel's rectangle: the notices keep off it
    for (const s of UI.stack) {
      const P0 = UI.panels[s.id]; if (!P0) continue;
      const top = s === UI.stack[UI.stack.length - 1];
      if (P0.modal !== false && top && P0.dim !== false) px.blend(g, .45, 'normal', () => px.rect(g, 0, 0, r.W, r.H, '#05030c'));
      const [x, y, w, h] = UI_panelAt(P0, r.W, r.H);
      UI.underPass = !top;   // a panel under the top one takes no clicks (a click in a gap of the top panel must not reach the one below)
      if (P0.modal !== false) rect = [x, y, w, h];
      try {
        if (P0.box !== false) panelBox(g, x, y, w, h, P0.title);
        P0.draw(g, x, y, w, h, s.data);
        if (P0.box !== false && !TOUCH.el) button(g, x + w - 14, y + 3, 11, 11, 'x', () => UI.close(s.id), { color: '#4a2a3a' });   // (touch buttons showing: their Back closes it, and a flick)
        if (top && UI.who) JOIN_tag(g, x, y);   // (whose it is)
      } finally { UI.underPass = false; }
    }
    // the notices: over the panels (never on their bodies) and under every tooltip, which draws after them (an
    // item's tooltip is queued by its panel, the core tooltip comes next)
    if (rect || !UI.hideHud) { const f = !rect && UI.hudDrawn ? HUD_in(g, r) : r; try { drawNoticeFeed(g, f.W, f.H, rect, UI.hudDrawn); } finally { if (f !== r) HUD_out(g); } } UI.hudDrawn = false;
    // tooltip: the hovered hot rect's tip (last registered wins: the topmost)
    const m = UI.mouse; let tipR = null;
    for (const r0 of UI.nextHot) if (r0.tip && UI_overHot(m, r0)) tipR = r0;
    if (tipR) tipBox(g, typeof tipR.tip === 'function' ? tipR.tip() : tipR.tip, m.x, m.y, { border: tipR.tipBorder });
    UI.hot = UI.nextHot; UI.nextHot = [];
  });
}
/** the level card for dur seconds; after: its rules come only so long after its name (a depth's: once he has landed, so that they do not lie over his fall) */
function showCard(title, sub, mech, dur = 5, after = 0) { UI.card = { title, sub, mech, dur, after }; UI.cardT = dur; }
/** A reader keeps the whole time. A fight or a blow on this screen clears the depth's card at once. The opening's short
 *  title, the shows and the timed rounds have their own clocks. In a shared world each player looks after their own card. */
const HUD_reading = () => UI.cardT > 0 && ED.mode === 'level' && !ED.L?.rec?.stage && !ED.staged && (!ED.round || (!ED.round.moment && !ED.round.done && HUB.playing));
BUS.on('step', () => { if (HUD_reading() && ED.heroes.some(h => h.alive && !h.net && inFight(h, 100))) UI.cardT = 0; }, 'global');
BUS.on('hurt', e => { if (HUD_reading() && isHero(e.tgt) && !e.tgt.net) UI.cardT = 0; }, 'global');

/* ---------- panels: pause, death, waystone (Settings, the window for everything, is 64-menu.js) ---------- */
function pauseItems() {
  if (ED.mode === 'playground') return PG.pauseRows();   // (the playground's own rows: 93-playground.js)
  if (heroSeat(UI_hero())) return JOIN_pauseItems(UI_hero());   // (another player's: his own panels, and the way out)
  const here = UI.stack[UI.stack.length - 1], leave = here && here.unsaved > game.real;
  return [[CAPS(TX('pause.resume')), () => UI.close('pause')], [CAPS(TX('pause.inventory')), () => UI.open('inventory')], [CAPS(TX('pause.skills')), () => UI.open('skills')], [CAPS(TX('pause.passives')), () => UI.open('tree')],
    [CAPS(TX('pause.settings')), () => UI.open('settings')], [CAPS(TX('pause.tools')), () => UI.open('settings', { tab: 'tools' })], FS.can() ? [CAPS(FS.on() ? TX('pause.fullscreen_off') : TX('pause.fullscreen')), () => FS.toggle()] : null,
    ED.mode === 'level' ? [CAPS(TX('pause.portal')), () => { const h = UI_hero(); UI.closeAll(); openTownPortal(h); }] : null,
    [CAPS(leave ? TX('pause.unsaved') : TX('pause.quit')), () => {
      if (SAV_playing() && !saveGame() && !leave) { here.unsaved = game.real + 4; sfx('cancel'); return; }
      UI.closeAll(); game.go('title');
    }]].filter(Boolean);
}
/** a menu row's height: 16 game pixels, a finger's (44 CSS px) on a screen held upright; tall enough for its words
 *  where the letters are taller (UI_bh) */
const UI_rowH = () => UI_bh(UI_tall() ? clamp(UI_finger(), 16, 60) : 16);
/** the pause menu's rows: a finger tall held upright (UI_rowH) and, with the touch buttons up, on a screen on its side too,
 *  where its n rows go in two columns (the first half, then the rest) if one is taller than the screen: [row height,
 *  rows a column]. The playground's menu, which has more rows than the game's, goes in two on any screen on its side */
const PAUSE_lost = () => E.lang.big && ED.heroes.length > 1 && JOIN_padGone() ? 5 : 0;   // (why his pause opened by itself, under the rows: room for its taller row)
const PAUSE_gap = () => E.lang.big ? 1 : 2;   // (between the rows: a pixel less where the letters are taller, so the panel leaves a notice's row above it)
const PAUSE_rows = (n, H = game.H) => { const side = !!TOUCH.el && !UI_tall(), rh = side ? UI_bh(clamp(UI_finger(), 16, 60)) : UI_rowH(); return [rh, (side || (ED.mode === 'playground' && !UI_tall())) && 36 + n * (rh + PAUSE_gap()) > H - 8 ? Math.ceil(n / 2) : n]; };   // (the playground's rows are more than the game's: two columns there by the keys and a pad too)
UI.def('pause', { title: CAPS(TX('pause.title')), w: (W, H) => UI_tall() ? Math.min(W - 8, 260) : PAUSE_rows(pauseItems().length, H)[1] < pauseItems().length ? Math.min(W - 8, 300) : 180, h: (W, H) => { const [rh, k] = PAUSE_rows(pauseItems().length, H); return Math.min(H - 8, 36 + k * (rh + PAUSE_gap()) + PAUSE_lost()); }, draw(g, x, y, w) {
  const items = pauseItems(), [rh, k] = PAUSE_rows(items.length), cw = k < items.length ? Math.floor((w - 30) / 2) : w - 24;   // (two columns: 6 px between them)
  if (ED.heroes.length > 1) JOIN_padNote(g, x + w / 2, y + 34 + k * (rh + PAUSE_gap()) + PAUSE_lost());
  items.forEach(([label, fn], i) => { if (button(g, x + 12 + (k < items.length && UI_col(i < k ? 0 : 1, 2) ? cw + 6 : 0), y + 20 + (i % k) * (rh + PAUSE_gap()), cw, rh, label, fn, { focus: UI.keyNav && UI.focus === i }) && !UI.keyNav) UI.focus = i; });   // (the mouse moves the focus: the keys and a pad go on from the row it rests on)
}, update() {
  const items = pauseItems(), n = items.length, k = PAUSE_rows(n)[1], inp = UI_in();
  if (k < n && (inp.repeat('menuLeft') || inp.repeat('menuRight'))) { UI.focus = UI.focus >= k ? UI.focus - k : Math.min(n - 1, UI.focus + k); UI.keyNav = true; sfx('select', { vol: .4 }); }   // (two columns: left and right cross between them)
  menuKeys(n, i => items[i][1]());
} });
/** up / down / confirm over a panel's list of n entries */
function menuKeys(n, pick) {
  const inp = UI_in();
  if (inp.repeat('menuUp')) { UI.focus = (UI.focus + n - 1) % n; UI.keyNav = true; sfx('select', { vol: .4 }); }
  if (inp.repeat('menuDown')) { UI.focus = (UI.focus + 1) % n; UI.keyNav = true; sfx('select', { vol: .4 }); }
  if (UI.keyNav && inp.pressed('confirm')) { inp.consumeAll(); pick(UI.focus); }
}
// [key, label, what it does, which way is easier: +1 when more is easier (hero, xp, loot), -1 for the monsters]
const DIFF_ROWS = [['heroDmg', TX('ui.diff.hero_dmg.name'), TX('ui.diff.hero_dmg.about'), 1], ['heroHp', TX('ui.diff.hero_hp.name'), TX('ui.diff.hero_hp.about'), 1], ['heroSpeed', TX('ui.diff.hero_speed.name'), TX('ui.diff.hero_speed.about'), 1],
  ['foeDmg', TX('ui.diff.foe_dmg.name'), TX('ui.diff.foe_dmg.about'), -1], ['foeHp', TX('ui.diff.foe_hp.name'), TX('ui.diff.foe_hp.about'), -1], ['foeSpeed', TX('ui.diff.foe_speed.name'), TX('ui.diff.foe_speed.about'), -1],
  ['density', TX('ui.diff.density.name'), TX('ui.diff.density.about'), -1], ['xp', TX('ui.diff.xp.name'), TX('ui.diff.xp.about'), 1], ['loot', TX('ui.diff.loot.name'), TX('ui.diff.loot.about'), 1]];
/** set one difficulty value and make it felt at once: stats recompute, living monsters take the new life and speed */
function setDiff(k, v) {
  const was = DIFF[k] || 1; v = +clamp(v, .25, 4).toFixed(2); if (v === was) return; DIFF[k] = v; saveOpts(); saveGame();   // the difficulty belongs to this campaign, other settings to this device
  const q = v / was;
  if (k === 'foeHp') for (const m of ED.foes) if (m.alive && m.maxHp) { m.maxHp *= q; m.hp *= q; }
  for (const h of ED.heroes) computeStats(h);
}
/* the views Emberdeep plays in, in V's order (the owner's three, 2026-12-23) */
const VIEW_IDS = ['iso', 'topdown', 'side'];
const VIEW_TIPS = { iso: TX('ui.view.iso'), topdown: TX('ui.view.topdown'), side: TX('ui.view.side') };
/** look from another view (an id of VIEW_IDS), kept with the options: Settings > Graphics and the V key (which names it) */
function chooseView(id) { game.setView(id); OPT.view = game.baseView.id; saveOpts(); }
const settingsReset = () => { for (const k in DIFF_DEFAULT) setDiff(k, DIFF_DEFAULT[k]); };
/* ---------- the descent's record, for the death screen: from leaving town (or entering the Proving Grounds) ----------
 * the last hits he took (who, which element, how hard), the killing blow, and the run: time, kills, loot, gold, levels */
const RUN = { mode: null, stale: true, t: 0, kills: 0, items: 0, legends: 0, gold: 0, levels: 0, depths: 0, hits: [], killer: null, focus: 0, anim: 0, cv: null, view: null };
function RUN_reset(mode) { Object.assign(RUN, { mode, stale: false, t: 0, kills: 0, items: 0, legends: 0, gold: 0, levels: 0, depths: 0, hits: [], killer: null }); }
function RUN_step(dt) {
  const md = ED.mode; if (ED.demo) return;
  if (md === 'level' || md === 'proving') { if (RUN.stale || RUN.mode !== md) RUN_reset(md); if (ED.heroes.some(h => h.alive) && !UI.modal) RUN.t += dt; }   // (while any hero stands)
  else RUN.stale = true;
}
/** who dealt a hit: a monster's full name (a rare's own name, a champion's affix), a status for damage over time */
function RUN_who(hit) {
  const s = hit.src;
  if (s && s.team === 'hero') return TX('death.yourself');
  if (s && s.name) return s.name; if (hit.srcName) return hit.srcName;
  if (hit.tags && hit.tags.includes('dot')) { const st = REG.statuses[EL(hit.el).status]; return st ? st.name : EL(hit.el).name; }
  return s && s.kind ? cap(String(s.kind)) : TX('death.deep');   // (a thing with a kind and no name: its id, a last resort no hit has needed yet)
}
BUS.on('levelStart', () => { if (ED.demo) return; if (RUN.stale || RUN.mode !== 'level') RUN_reset('level'); RUN.depths++; });
BUS.on('kill', e => { if (!ED.demo && e.tgt && e.tgt.team === 'foe') RUN.kills++; });
// the run's finds, gold and levels are player 1's (his death panel): a seat's are his own (heroSeat); the blows and the
// fall are those of the hero who fell last
BUS.on('pickup', e => { if (!ED.demo && e && e.item && !heroSeat(e.h)) { RUN.items++; if (e.item.rarity >= 3) RUN.legends++; } });
BUS.on('gold', e => { if (!ED.demo && e && e.n > 0 && !heroSeat(e.h)) RUN.gold += e.n; });
BUS.on('heroLevel', e => { if (!ED.demo && !heroSeat(e && e.h)) RUN.levels++; });
BUS.on('hurt', e => { if (ED.demo || !e.hit) return; RUN.hits.push({ name: RUN_who(e.hit), el: e.hit.el || 'phys', dmg: e.dmg || e.hit.dmg || e.hit.amount || 0, hit: e.hit, h: e.tgt }); const own = RUN.hits.filter(q => q.h === e.tgt); if (own.length > 5) RUN.hits.splice(RUN.hits.indexOf(own[0]), 1); });   // (the last five each hero took: the report shows those of the one who fell last)
BUS.on('heroDie', e => {
  if (ED.demo || !PTY_lastDown(e && e.h)) return; const hit = (e && e.hit) || {}, s = hit.src;   // (a party's report tells its last fall)
  RUN.killer = { h: e && e.h, name: RUN_who(hit), el: hit.el || 'phys', dmg: hit.dmg || hit.amount || 0, m: s && s.team === 'foe' ? s : null, dot: !!(hit.tags && hit.tags.includes('dot')) };
  RUN.hits = RUN.hits.filter(q => q.hit !== e.hit && q.h === e.h);   // the killing blow may have been felt first: it is not 'before'
  RUN.anim = 0; RUN.paid = null;
});
/** the killer's likeness: its own rig (or blob, or body) drawn into a small canvas with the in-game outline, in the
 *  glow of the element that killed him. It turns to the camera and gloats (a humanoid cheers); anything else gets a skull */
function RUN_portrait(g, x, y, S, K) {
  const e = EL(K ? K.el : 'phys'), m = K && K.m;
  E.ui.box(g, x, y, S, S, { bg: ['#2a1422', '#0a0610'], border: '#8a3a4a', shadow: false });
  px.blend(g, .22 + .06 * Math.sin(game.real * 2.5), 'add', () => { px.disc(g, x + S / 2, y + S * .66, S * .34, e.color); px.disc(g, x + S / 2, y + S * .66, S * .2, e.light); });
  px.blend(g, .6, 'normal', () => px.ell(g, x + S / 2, y + S - 6, S * .26, 2.5, '#05030a'));
  const body = m && (m.rig || m.blob || m.body);
  if (!body) { UI_glyph(g, 'skull', x + S / 2 - 12, y + S / 2 - 13, e.light, 3); return; }
  const w = S - 2; if (!RUN.cv || RUN.cv.w !== w) { const cv = E.mkCanvas(w, w), out = E.mkCanvas(w, w); RUN.cv = { w, cv, g: E.ctx2d(cv), out, og: E.ctx2d(out) }; }
  const C = RUN.cv, V = RUN.view || (RUN.view = new E.View('portrait', 'Killer' /* not words: a view's name, never shown */, 0, 16, 1, 1)), tall = (m.head || 28) * (m.scale || 1) + 10;
  V.set(0, 16, clamp((S - 8) / tall, .35, 2), 1);
  C.g.clearRect(0, 0, w, w);
  try { if (m.rig) m.rig.draw(C.g, w / 2, w - 5, V); else if (m.blob) m.blob.draw(C.g, w / 2, w - 5, V); else m.body.draw(C.g, w / 2, w - 5, V, m); } catch (err) { void err; }
  C.og.clearRect(0, 0, w, w); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) C.og.drawImage(C.cv, dx, dy);
  C.og.globalCompositeOperation = 'source-in'; C.og.fillStyle = '#0c0818'; C.og.fillRect(0, 0, w, w); C.og.globalCompositeOperation = 'source-over'; C.og.drawImage(C.cv, 0, 0);
  g.drawImage(C.out, x + 1, y + 1);
}
/** where the second button goes: the depth itself if the waystone remembers it, else the nearest remembered one above */
const RUN_retryDepth = h => { const L = waystoneDepths(h).filter(d => d <= Math.max(1, ED.depth || 1)); return L.length ? Math.max(...L) : 1; };
/** The coins he keeps after a fall, rounded down. The report gives the difference. */
const RUN_kept = gold => Math.floor(gold * .9);
function RUN_leave(retry) {
  // The destination closes the panel and raises the party. Closing it here gives the old fight one more step to strike them.
  if (RUN.paid != null) return;   // (one choice per fall, even if the click and the key come together)
  RUN.focus = retry ? 1 : 0;   // (a finger has no hover to light its button before the fade)
  const h = ED.hero, before = h.gold; for (const q of ED.heroes) q.gold = RUN_kept(q.gold);
  RUN.paid = before - h.gold; saveGame();   // (player 1's loss stays on the report as it fades, even when it is zero)
  if (!retry) goTown(); else if (ED.mode === 'proving') game.go('proving'); else descend(RUN_retryDepth(h));
}
/* the death screen reads from a sofa and on a phone: on a TV, on a touch screen and held upright its words are all in the
   normal font (the tiny one only where a line cannot fit), the panel is wider, and its two choices are a finger's height
   (44 CSS px) on a touch screen. Held upright it has a layout of its own: a bigger portrait, the killer's name and the
   numbers at twice the size, and the choices one under the other across the panel. A laptop's stays as it was */
const DTH_touch = () => ctlDevice() === 'touch';   // (the device in use: a mouse on a touchscreen laptop keeps its layout)
const DTH_big = () => UI_tv() || UI_tall() || DTH_touch();
/** the choices' height: a finger's on a touch screen, else a menu row's */
const DTH_rh = () => UI_bh(DTH_touch() ? Math.max(UI_finger(), 16) : UI_rowH() - 1);
UI.def('death', { title: CAPS(TX('death.title')), w: W => Math.min(W - 8, UI_tall() ? 420 : DTH_big() ? 360 : 290),
  h: (W, H) => Math.min(H - 8, (UI_tall() ? 216 + 2 * DTH_rh() : DTH_big() ? 140 + DTH_rh() : 144 + UI_rowH()) + (E.lang.big ? 64 : 0)),   // (taller where the letters are: E.lang.big)
  open() { RUN.focus = 0; },
  update(dt) {
    const inp = game.input, K = RUN.killer, m = K && K.m;
    if (inp.repeat('menuLeft') || inp.repeat('menuRight') || inp.repeat('menuUp') || inp.repeat('menuDown')) { RUN.focus = 1 - RUN.focus; UI.keyNav = true; sfx('select', { vol: .4 }); }
    if (inp.pressed('confirm')) { inp.consumeAll(); RUN_leave(RUN.focus === 1); return; }
    // the killer turns to the camera and gloats over him (the level itself stands still behind the panel)
    RUN.anim += dt; if (m && m.rig && m.rig.update && m.rig.J) m.rig.update(dt, { x: m.x, y: m.y, z: 0, vx: 0, vy: 0, facing: E.approachAng(m.rig.facing || 0, Math.PI / 2 + .45, dt * 5), pose: RUN.anim % 4 < 1.6 ? 'cheer' : 'hips', expr: RUN.anim % 4 < 1.6 ? 'shout' : 'smile' });
  },
  draw(g, x, y, w, hh) {
    const h = ED.hero, K = RUN.killer || { name: TX('death.deep'), el: 'phys', dmg: 0 }, e = EL(K.el), tiny = { font: 'tiny', outline: false }, m = K.m;
    // big: every line in the normal font (f; step: a line's height); tall: the upright layout. A laptop draws as before
    const tall = UI_tall(), big = tall || DTH_big(), f = big ? { outline: false } : tiny, step = big ? 9 : 8, fit = (s, mw) => E.font.width(s, f) <= mw ? f : tiny;
    // who: the portrait, the name (in its rank's color), a champion's or a rare's affixes, and the blow
    const PS = tall ? 64 : 46, py0 = y + (tall ? 22 : 20), px0 = x + 10, tx = px0 + PS + 8, tw = x + w - 10 - tx;
    RUN_portrait(g, px0, py0, PS, K);
    // (right to left the words beside the portrait run from their column's right edge, the element's chip leading them: R)
    const rtl = E.lang.dir === 'rtl', R = (s, xx, yy, c, o, ww = tw) => { const [lx, lo] = rtl ? [tx + ww - (xx - tx), Object.assign({}, o, { align: 'right' })] : [xx, o]; E.font.text(g, s, lx, yy, c, lo); };
    R(CAPS(TX('death.slain_by')), tx, py0 + 1, '#9a7080', f);
    const nc = m ? (m.boss ? '#ff9a6a' : m.elite === 2 ? GOLD : m.elite ? '#9ab8ff' : '#f0e8f8') : e.light, nm = String(K.name);
    let ly = py0 + (big ? 10 : 9) + UI_up(f);   // (each row lower by the rows above's growth where the letters are taller: UI_up, UI_lh)
    if (tall && E.font.width(nm, { scale: 2 }) <= tw) { R(nm, tx, ly, nc, { shadow: '#05040a', outline: false, scale: 2 }); ly += 18 + UI_up(2); }   // (upright: the name at twice the size where it fits)
    else if (tall) for (const l of E.font.wrap(nm, tw)) { R(l, tx, ly, nc, { shadow: '#05040a', outline: false }); ly += UI_lh(9); }
    else { R(nm, tx, ly, nc, { shadow: '#05040a', outline: false, font: E.font.width(nm) > tw ? 'tiny' : undefined }); ly = E.lang.big ? ly + UI_lh(10) : y + 40; }
    if (tall) ly += 1;
    const aff = m && (m.affixes || []).map(id => REG.affixes[id] && REG.affixes[id].name).filter(Boolean);
    if (aff && aff.length) { const s = CAPS(aff.join('  •  ')); R(s, tx, ly, '#c8a8d8', fit(s, tw)); ly += UI_lh(step, f); }
    const fell = K.h || h, share = fell && fell.maxHp ? Math.round(K.dmg / fell.maxHp * 100) : 0;
    const bp = K.dot ? [CAPS(TX('death.worn', { name: String(K.name) }))] : [TXCAPS('death.blow', { element: e.name }, { amount: fmt(Math.round(K.dmg)) })]
      .concat(share >= 100 ? [CAPS(TX('death.blow.all'))] : share >= 40 ? [CAPS(TX('death.blow.share', { share: pct(share) }))] : []), blow = bp.join('  ');
    // the blow: one line where it fits (a laptop's, as before); else the share of his life on a line of its own, and a
    // part still too wide wraps, rather than shrink or run past the panel
    const bl = E.font.width(blow, f) <= tw - 8 ? [blow] : (bp.length > 1 ? bp : [blow]).flatMap(p => E.font.width(p, f) <= tw - 8 || (!big && E.font.width(p, tiny) <= tw - 8) ? [p] : E.font.wrap(p, tw - 8, f));
    const chx = rtl ? tx + tw - 5 : tx; px.rect(g, chx, ly + 1 + UI_mid(f), 5, 5, e.dark); px.rect(g, chx, ly + 1 + UI_mid(f), 5, 1, e.light); px.rect(g, chx + 1, ly + 2 + UI_mid(f), 3, 3, e.color);   // the element chip
    for (const l of bl) { R(l, tx + 8, ly + (big ? 0 : 1), e.light, fit(l, tw - 8)); ly += UI_lh(9, f); }
    // The last three before the final blow. Keep the hardest of another's blows even if it came a little earlier. Give
    // it the space of an older number or two if need be. The name and portrait above still show who finished the fight.
    const prev = RUN.hits.slice(-3).reverse(), heavy = K.dmg > 0 && RUN.hits.reduce((a, q) => q.name !== K.name && q.dmg >= K.dmg * 2 && (!a || q.dmg >= a.dmg) ? q : a, null);
    if (heavy && !prev.includes(heavy)) prev[prev.length - 1] = heavy;
    if (prev.length && ly < py0 + PS - (big ? 6 : 0) + (tall ? 18 : 0)) {
      const bf = CAPS(TX('death.before')); let hx = tx; R(bf, hx, ly, '#6a6488', f); hx += E.font.width(bf, f) + (big ? 5 : 3);
      const gap = big ? 9 : 7, end = x + w - 8, named = heavy && CAPS(TX('death.before.by', { amount: fmt(Math.round(heavy.dmg)), name: heavy.name })), nf = named && fit(named, end - hx);
      let keep = named ? E.font.width(named, nf) + gap : 0;
      for (const q of prev) {
        const who = q === heavy, sf = who ? nf : f, s = who ? UI_fit(named, end - hx, sf) : TX('death.before.hit', { amount: fmt(Math.round(q.dmg)), element: EL(q.el).short }), sw = E.font.width(s, sf);
        if (who) keep = 0; else if (hx + sw + keep > end) continue;
        R(s, hx, ly, EL(q.el).color, sf); hx += sw + gap;
      }
      ly += UI_lh(step, f);
    }
    // the descent in numbers: three across, the name over the number and what it means beside it (upright: under it)
    const sy = tall ? Math.max(py0 + PS, ly) + 9 : Math.max(y + 72, ly + 4); px.rect(g, x + 8, sy - 3, w - 16, 1, '#4a3a60');
    const cw = Math.floor((w - 16) / 3), pv = ED.mode === 'proving';
    // The arena has waves, no depth to set a record on. A second label beside its name would run into the time.
    const cells = [[TX('death.depth'), pv ? CAPS(TX('death.proving')) : NUM(ED.depth), pv ? '' : h && h.maxDepth > ED.depth ? TX('death.deepest', { depth: NUM(h.maxDepth) }) : TX('death.your_deepest')],
      [TX('death.time'), UI_time(RUN.t), RUN.depths > 1 ? TX('death.depths', { count: RUN.depths }) : ''], [TX('death.kills'), fmt(RUN.kills), ''],
      [TX('death.loot'), fmt(RUN.items), RUN.legends ? TX('death.legendary', { count: RUN.legends }) : ''], [TX('death.gold'), ISO('+' + fmt(RUN.gold)), ''], [TX('death.levels'), ISO('+' + NUM(RUN.levels)), h ? TX('death.now', { level: NUM(h.level) }) : '']];
    cells.forEach(([k, v, sub], i) => {
      const up = UI_up(f) + (tall ? UI_up(2) + UI_up() : UI_up()), cy0 = sy + 2 + Math.floor(i / 3) * ((tall ? 40 : big ? 22 : 21) + up), vy = cy0 + (big ? 9 : 7) + UI_up(f), cx0 = x + 10 + UI_col(i % 3, 3) * cw;   // (up: a cell's rows' growth)
      const C = (s, dx, yy, c, o) => rtl ? E.font.text(g, s, cx0 + cw - 4 - dx, yy, c, Object.assign({}, o, { align: 'right' })) : E.font.text(g, s, cx0 + dx, yy, c, o);   // (dx: from the cell's left, or right to left from its right edge)
      C(CAPS(k), 0, cy0, '#8a80a8', f);
      if (tall) { const vs = E.font.width(v, { scale: 2 }) <= cw - 6 ? 2 : 1; C(v, 0, vy, '#fff6d8', { shadow: '#05040a', outline: false, scale: vs }); if (sub) C(CAPS(sub), 0, vy + 17 + UI_up(vs), '#6a6488', fit(CAPS(sub), cw - 6)); return; }
      C(v, 0, vy, '#fff6d8', { shadow: '#05040a', outline: false });
      if (sub) { const S = CAPS(sub), sx = E.font.width(v) + 4, sf = big ? fit(S, cw - 4 - sx) : tiny; C(S, sx, vy + (sf.font && !E.lang.big ? 2 : 0), '#6a6488', sf); }   // (tiny where it cannot fit: bottoms aligned)
    });
    // the price, and the way back (upright: the two choices one under the other, across the panel)
    const rh = DTH_rh(), by = y + hh - 7 - (tall ? rh * 2 + 6 : rh), gold = h ? h.gold : 0, drop = TXCAPS('death.drop', null, { gold: fmt(RUN.paid ?? (gold - RUN_kept(gold))) });
    let price = CAPS(TX('death.carried')) + ' ' + drop;
    if (!big) UI_hintRows([CAPS(TX('death.carried')), drop], w - 20, tiny, ' ').forEach((l, i, a) => E.font.text(g, l, x + w / 2, by - 10 - UI_up(tiny) - (a.length - 1 - i) * UI_lh(7, tiny), '#9a90b0', { align: 'center', font: 'tiny', outline: false }));   // (one line, or a sentence a line where they don't fit)
    else { const L = E.font.wrap(price, w - 20); if (!tall && L.length > 1) price = drop; (tall ? L : [price]).forEach((l, i, a) => E.font.text(g, l, x + w / 2, by - 11 - UI_up() - (a.length - 1 - i) * UI_lh(9), '#9a90b0', { align: 'center', outline: false })); }
    const bw = tall ? w - 20 : Math.floor((w - 26) / 2), rd = h ? RUN_retryDepth(h) : 1;
    [[CAPS(TX('death.return')), false], [CAPS(pv ? TX('death.try_again') : TX('death.waystone', { depth: NUM(rd) })), true]].forEach(([label, retry], i) => {
      const over = button(g, x + 10 + (tall ? 0 : UI_col(i, 2) * (bw + 6)), by + (tall ? i * (rh + 6) : 0), bw, rh, label, () => RUN_leave(retry), { focus: RUN.focus === i, color: i ? '#3a2a4a' : undefined,
        tip: i ? () => [{ t: pv ? TX('death.try_again') : TX('death.retry'), c: GOLD }, { t: pv ? TX('death.retry.proving') : TX('death.retry.about', { depth: NUM(rd) }), c: '#c8c0d8' }] : null });
      if (over && !UI.keyNav) RUN.focus = i;   // the mouse moves the one highlight, the keys move it back
    });
  } });
/* the waystone's list: the panel is as tall as its depths need (it scrolls past ten). ONE row is lit: the focus, which
   the keys move and the mouse moves too (hovering a row makes it the focus), and the list scrolls only to keep it in view.
   With the touch buttons up every row is a finger tall, held either way, and the panel takes the screen's height on its
   side; under a finger a row acts on a tap (UI.tap: it lifts where it pressed), so no flick descends, and a finger dragged
   up or down scrolls the list, the touch buttons up or hidden (Settings, Controls) */
const WAY = { top: 0, rows: 1, press: null };
/** a row's step and its button: a finger's with the touch buttons up, else a menu row's (UI_rowH: a finger's held upright) */
const WAY_rows = () => { if (!TOUCH.el) { const b = UI_bh(UI_rowH() - 2); return [b + 3, b]; } const F = UI_bh(Math.max(UI_finger(), 16)); return [F + 3, F]; };   // (a button tall enough for its row of words: UI_bh)
/** a finger on a row: its press, then the drag that scrolls the list (more than 6 px and it is no tap, as the loot
 *  panels' grids and Skills' list: the core's tap, UI.tap, is dropped, so a finger that scrolled a row under it in less
 *  than a tap's 12 CSS px, the rows a menu's height, never descends to it). A mouse's press is no finger's: it clicks the
 *  row as it lands */
const WAY_press = (mx, my) => {
  if (!UI.mouse.finger) return;
  const P = WAY.press; if (!P) { WAY.press = { x: mx, y: my, s: WAY.top, moved: 0 }; return; }
  P.moved = Math.max(P.moved, Math.abs(mx - P.x) + Math.abs(my - P.y)); if (P.moved <= 6) return;
  UI.tap = null;   // (a drag now: its lift descends nowhere)
  const n = ED.hero ? waystoneDepths(ED.hero).length : 1; WAY.top = clamp(Math.round(P.s - (my - P.y) / WAY_rows()[0]), 0, Math.max(0, n - WAY.rows));
  UI.focus = clamp(UI.focus || 0, WAY.top, WAY.top + WAY.rows - 1);   // (the focus stays in view, so the list stays where the finger left it)
};
UI.def('waystone', { title: CAPS(TX('waystone.title')), w: W => UI_tall() ? Math.min(W - 8, 300) : 220, h: (W, H) => Math.min(H - 8, UI_tall() ? H * .7 : TOUCH.el ? H : 200, 52 + (UI_tv() ? 4 : 0) + Math.min(10, ED.hero ? waystoneDepths(ED.hero).length : 4) * WAY_rows()[0]), open() { WAY.top = 0; WAY.press = null; }, draw(g, x, y, w, h) {
  const [rs, rb] = WAY_rows();   // (a row's step and its button)
  const sf = UI_tf({ align: 'center', outline: false }), sl = UI_lh(sf.font ? 7 : 9, sf);   // (the line under the title: the normal font on a TV, the panel 4 px taller for it)
  const hero = ED.hero, list = waystoneDepths(hero), sub = E.font.wrap(TX('waystone.about'), w - 16, sf);   // (every row of it: a longer language's third pushes the list down, which scrolls)
  sub.forEach((l, i) => E.font.text(g, l, x + w / 2, y + 19 + i * sl, '#9a90b0', sf));
  const top = y + 21 + sub.length * sl, rows = Math.max(1, Math.floor((y + h - 6 - top) / rs)), f = clamp(UI.focus || 0, 0, list.length - 1);
  WAY.top = clamp(f < WAY.top ? f : f > WAY.top + rows - 1 ? f - rows + 1 : WAY.top, 0, Math.max(0, list.length - rows)); const start = WAY.top; WAY.rows = rows;
  list.slice(start, start + rows).forEach((d, i) => { const k = start + i, rec = recipe(d, 0), l = UI_fit(TXCAPS('waystone.depth', { depth: NUM(d) }, { name: rec.name }), w - 28), go = () => { const h = UI_hero(); UI.closeAll(); DWN_from(d, h); };   // (UI_fit: a long name cut to the button)
    if (button(g, x + 12, top + i * rs, w - 24, rb, l, go, { focus: f === k, active: d === hero.maxDepth }) && !UI.keyNav) UI.focus = k;
    hot(x + 12, top + i * rs, w - 24, rb, { label: l, drag: WAY_press, click: () => { sfx('confirm', { vol: .6 }); go(); } }); });   // (over the button, whatever was used last and whether the touch buttons show: a finger's press scrolls, its tap descends; a mouse's press clicks it, as the button's)
  if (list.length > rows) { const th = Math.max(6, Math.round((rows * rs - 3) * rows / list.length)), ty = top + Math.round((rows * rs - 3 - th) * start / Math.max(1, list.length - rows)); px.rect(g, x + w - 8, top, 2, rows * rs - 3, '#1c1830'); px.rect(g, x + w - 8, ty, 2, th, '#8a7aa8'); }
}, update() {
  const list = waystoneDepths(ED.hero);
  if (WAY.press && !UI.mouse.down) WAY.press = null;   // (the finger lifted: a tap descends in the core, UI.tap)
  menuKeys(list.length, i => { const h = UI_hero(); UI.closeAll(); DWN_from(list[i], h); });
},
  wheel(d) { const n = waystoneDepths(ED.hero).length; UI.focus = clamp((UI.focus || 0) + Math.sign(d), 0, n - 1); UI.keyNav = true; } });
function waystoneDepths(h) { const s = new Set([1]); for (let d = 5; d <= h.maxDepth; d += 5) s.add(d); s.add(h.maxDepth); if (ED.savedLevel) s.delete(0); return [...s].sort((a, b) => b - a); }
/* the UI's state for tests and tools: window.__edUI.notify('TEXT', '#fff', 3), .feed (the sorted notices), .run */
window.__edUI = { notify: (t, c, d) => notify(t, c, d), showCard: (a, b, c, d) => showCard(a, b, c, d), feed: NT, run: RUN, glyphs: UI_GLYPHS };
