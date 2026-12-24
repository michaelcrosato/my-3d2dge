/* =============================================================================
 * ROWS: a list of settings drawn as pixel art, a row each: its name at the left, what changes it at the right, one of them in focus. Settings (64-menu.js) is
 * made of them, and so is any list somebody chooses from. A window owns a list (new Rows()), hands it its rows, and has it drawn and stepped:
 *   R.set(rows)                the rows anew: after a change that adds, takes away or renames one. The focus stays on the row of the same id. What a row says of
 *                              itself (its value, whether it can be used) it is asked as it is drawn, so a change of a value needs no set
 *   R.draw(g, x, y, w, h, lit) the rows that show in that rectangle, and a bar at its right edge where there are more; lit: the keys are here
 *   R.keys(K)                  a step of player K's keys or pad: true where they were for the list, 'left' for a left at a row that has nothing to its left (a window goes back to its list then)
 *   R.step(dt)                 a step of its own: a finger's scroll runs out. R.wheel(d), R.back() (○: a list of choices shut, typing ended), R.go(id) (that row in focus, in view)
 *   R.now()                    the row in focus: a window shows its help
 * A ROW is { kind, id, label, help, keys, off, def, see, ... }. id: its own name in the list (the label, where it has none); help: what it does, words or a function; keys: what does
 * it in play; off(): why it can't be used now (words), or nothing; see: its change shows in the picture behind the window (R.onSee). What a list tells its window: onSee(row), onDone(row) (it has changed),
 * onTake() (the mouse or a finger has put the focus on a row). By kind:
 *   head   a heading                                     note   words over the row's width (tone: 'good', 'bad', 'dim')
 *   flip   on or off: at(), set(on)                      go     does something: go(), a button; with more a row that opens a page
 *   pick   one of options, [[value, word, help]] or a function that gives them: at(), set(value). Side by side where they fit, else ◂ the one ▸, and where they are many
 *          (more than RWS_MANY) a press opens them all
 *   slide  a number from min to max by step: at(), set(v), say(v) (as it is written), def (its mark on the bar, and what the second action puts back), log (a bar of
 *          multipliers, 1 in its middle), tint(v) (the bar's color). Its value can be typed
 *   num    a number with no end: at(), set(v), say(v), def, by(v, d) (the next one that way)
 *   gos    things to do, side by side: items, [{ label, go, off, help }]        chips  switches side by side: options, on(value), flip(value)
 *   bind   an action's keys: caps() (their names), waits() (is a new one being chosen), go(), clear()
 *   info   a name and its value, to read: text(), or caps() (keys)
 * MOUSE a press acts, its hover moves the one focus; the wheel scrolls. A FINGER scrolls the list wherever it lands and presses by a tap; on a bar it slides along it. KEYS and
 * a PAD: up and down go through the rows, left and right change one, the second action puts its default back, ✕ presses. Rows are a finger tall by touch, and on a TV every word
 * is in the normal font. TYP, below, is typing into a picture. Private names start with RWS_; its words are rows.* (60a-rows.lines.json).
 * ============================================================================= */
/** more choices than this open as a list of their own */
const RWS_MANY = 8;
const RWS_thumb = () => TOUCH.el && ctlDevice() === 'touch' ? UI_finger() : 0;
/** how far a finger may wander and still be a tap: a fifth of its own width */
const RWS_still = () => Math.max(3, UI_finger() * .2);
/** a row's height: a line of words with a little air; a finger's by touch */
const RWS_h = () => UI_bh(Math.max(UI_tv() ? 16 : 14, Math.min(RWS_thumb(), 60)));
/** where a row's words stand in it: a pixel over its middle, so that no tail of theirs (g, p) crosses the line round the focus */
const RWS_ty = (y, h, f) => E.lang.big || (f && f.font === 'tiny') ? UI_ty(y, h, f) : y + ((h - 9) >> 1);
const RWS_txt = (g, s, x, y, c, o) => E.font.text(g, s, x, y, c, Object.assign({ outline: false, shadow: '#05040a' }, o));
const RWS_C = { name: '#e8e0f8', lit: '#fff6d8', dim: '#6a6488', soft: '#9a90b0', value: '#ffe2a8', changed: '#8fe3ff', good: '#8affb0', bad: '#ff9a7a', off: '#565070' };
/** what a row gives as words or as a function of now */
const RWS_say = v => typeof v === 'function' ? v() : v;
const RWS_same = (a, b) => a === b || (typeof a === 'number' && typeof b === 'number' && Math.abs(a - b) < 1e-9);
/** is a row's value another than its default */
const RWS_changed = r => r.changed ? !!r.changed() : r.def !== undefined && !!r.at && !RWS_same(r.at(), r.def);
const RWS_off = r => r.off ? r.off() || null : null;
const RWS_opts = r => (typeof r.options === 'function' ? r.options() : r.options).map(o => Array.isArray(o) ? o : [o, String(o)]);
/** v on the slide's own steps, within its ends */
function RWS_snap(r, v) { const dec = (String(r.step).split('.')[1] || '').length; return clamp(+(Math.round((v - r.min) / r.step) * r.step + r.min).toFixed(dec), r.min, r.max); }
/** where v stands on the bar, 0 to 1, and the value that stands at u */
const RWS_u = (r, v) => clamp(r.log ? Math.log(v / r.min) / Math.log(r.max / r.min) : (v - r.min) / (r.max - r.min), 0, 1);
const RWS_v = (r, u) => RWS_snap(r, r.log ? r.min * Math.pow(r.max / r.min, clamp(u, 0, 1)) : r.min + clamp(u, 0, 1) * (r.max - r.min));

/* ---------- small pictures: a switch, an arrow, a key's cap ---------- */
function RWS_switch(g, x, y, on, me, off) {
  const c = off ? '#3a3450' : on ? '#3f9a8e' : '#3a3058', W = 19, H = 9;
  px.rect(g, x + 1, y, W - 2, H, '#0c0818'); px.rect(g, x, y + 1, W, H - 2, '#0c0818'); px.rect(g, x + 1, y + 1, W - 2, H - 2, c); px.rect(g, x + 1, y + 1, W - 2, 1, E.shade(c, -.3));
  const kx = on ? x + W - 9 : x + 1; px.rect(g, kx, y + 1, 8, H - 2, off ? '#565070' : me ? '#fff6d8' : '#c8c0d8'); px.rect(g, kx, y + H - 2, 8, 1, off ? '#403a56' : '#8a80a8'); if (!off) { px.rect(g, kx + 3, y + 3, 1, 3, '#8a80a8'); px.rect(g, kx + 5, y + 3, 1, 3, '#8a80a8'); }
}
/** an arrow at (x, y), its middle: d -1 points left, 1 right */
const RWS_arrow = (g, x, y, d, c) => { for (let i = 0; i < 4; i++) px.rect(g, x + d * (i - 1), y - 3 + i, 1, 7 - 2 * i, c); };
/** a key's name on a cap, h tall; its width */
const RWS_capW = s => E.font.width(s, UI_tf()) + 7;
function RWS_cap(g, s, x, y, h, c = '#d8d0e8') {
  const w = RWS_capW(s), f = UI_tf(), H = Math.min(h, UI_bh(f.font ? 9 : 12, f)), y0 = y + ((h - H) >> 1);
  px.rect(g, x + 1, y0, w - 2, H, '#5a4a78'); px.rect(g, x, y0 + 1, w, H - 2, '#5a4a78'); px.rect(g, x + 1, y0 + 1, w - 2, H - 3, '#241c38'); px.rect(g, x + 1, y0 + H - 2, w - 2, 1, '#3a2e54');
  E.font.text(g, s, x + 4, UI_ty(y0, H - 1, f), c, Object.assign({ outline: false }, f)); return w;
}
/** a small button with a word in it (a choice, a chip, something to do) */
function RWS_box(g, x, y, w, h, s, o = {}) {
  const f = o.f || {}; E.ui.box(g, x, y, w, h, { bg: o.off ? ['#1c1828', '#14101e'] : o.on ? ['#5a4378', '#3a2a54'] : o.me ? ['#40335e', '#281f40'] : ['#2a2440', '#1a152a'], border: o.me ? GOLD : o.on ? '#c8a0ff' : o.off ? '#2c2640' : '#4e4470', shadow: false });
  E.font.text(g, s, x + w / 2, RWS_ty(y, h, f), o.off ? RWS_C.off : o.on || o.me ? RWS_C.lit : '#c8c0d8', Object.assign({ align: 'center', outline: false, shadow: '#05040a' }, f));
}

/* ---------- typing: a picture has no field to type into, so one of the page's own, which nobody sees, holds the words (a phone's keyboard comes up for it, and a paste, an accent, another
 * script work as they do anywhere) and the window draws what it holds, its caret with it. One at a time ---------- */
const TYP = { el: null, o: null, sel: false };
function TYP_field() {
  if (TYP.el) return TYP.el;
  const el = TYP.el = document.createElement('input'); el.id = 'ed-type'; el.type = 'text'; el.autocomplete = 'off'; el.spellcheck = false; el.setAttribute('autocapitalize', 'off'); el.tabIndex = -1;
  el.style.cssText = 'position:absolute;left:0;top:0;width:10px;height:10px;opacity:0;border:0;padding:0;margin:0;background:none;color:transparent;caret-color:transparent;font-size:16px;pointer-events:none';   // (16 px: a phone zooms in on less)
  el.addEventListener('input', () => { if (TYP.o && TYP.o.change) TYP.o.change(el.value); });
  el.addEventListener('keydown', e => {
    if (!TYP.o || e.isComposing) return;
    if (e.key === 'Enter' || e.key === 'Escape' || (TYP.o.leaves && (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Tab'))) { e.preventDefault(); e.stopPropagation(); TYP_end(e.key !== 'Escape'); }
  });
  el.addEventListener('focus', () => { if (!TYP.o && TYP.over) TYP_begin(TYP.over); });   // (a finger on the field itself, which lies over its picture: TYP_over)
  el.addEventListener('blur', () => { if (TYP.o) TYP_end(true); });
  document.getElementById('stage').appendChild(el); return el;
}
/** typing begins: { value, label (for a reader), mode ('decimal': a phone's number keys), change(text) at every letter, done(text), or done(null) where Esc took it back, leaves: up, down and Tab end it too } */
function TYP_begin(o) {
  const el = TYP_field(); if (TYP.o) TYP_end(true);
  TYP.o = o; el.value = o.value || ''; el.inputMode = o.mode || 'text'; el.setAttribute('aria-label', o.label || ''); if (document.activeElement !== el) el.focus({ preventScroll: true }); try { el.setSelectionRange(o.keep ? el.value.length : 0, el.value.length); } catch (e) { /* a field with no selection */ }
}
function TYP_end(ok) { const o = TYP.o, el = TYP.el; if (!o) return; TYP.o = null; const v = el.value; if (document.activeElement === el) el.blur(); if (o.done) o.done(ok ? v : null); }
/** by touch the field lies over its picture (x, y, w, h in screen pixels), so that the finger lands on it and the phone's keyboard comes; o: as TYP_begin's, for when it does. With nothing it goes */
function TYP_over(o, x, y, w, h) {
  TYP.over = o || null; if (!o && !TYP.el) return; const el = TYP_field(), s = el.style;
  if (!o) { if (s.pointerEvents !== 'none') s.pointerEvents = 'none'; return; }
  const sc = game.screen, L = (x * sc.S + sc.OX) / sc.dpr, T = (y * sc.S + sc.OY) / sc.dpr; s.pointerEvents = 'auto'; s.left = L + 'px'; s.top = T + 'px'; s.width = w * sc.S / sc.dpr + 'px'; s.height = h * sc.S / sc.dpr + 'px';
}
/** what is being typed, drawn in w pixels from x: the end of it where it is longer, the caret where it stands, what is chosen on a bar */
function TYP_draw(g, x, y, w, c, o = {}) {
  const el = TYP.el, v = el.value, a = el.selectionStart === null ? v.length : el.selectionStart, b = el.selectionEnd === null ? a : el.selectionEnd, W0 = s => E.font.width(s, o); let from = 0;
  while (from < v.length && W0(v.slice(from, Math.max(b, from + 1))) > w - 3) from++;
  let shown = v.slice(from); while (shown && W0(shown) > w - 2) shown = shown.slice(0, -1);
  const at = i => x + (i <= from ? 0 : W0(v.slice(from, i)) + 1), h = E.font.height(1, o);
  if (b > a) px.rect(g, at(a) - 1, y - 1, Math.max(1, Math.min(at(b), x + w) - at(a) + 1), h, '#5a4378');
  RWS_txt(g, shown, x, y, c, o); if (Math.floor(game.real * 2) % 2 === 0 || b > a) px.rect(g, Math.min(at(b), x + w - 1), y - 1, 1, h, GOLD);
}

/* ---------- the kinds: wide(r, w, R): how much of a row w wide its control takes; draw(...): the control in that much; turn(r, d): left and right; press(r) ---------- */
const RWS_ctl = w => clamp(Math.round(w * .46), 96, 176);
/** the same for a row with a long name: the control gives way to it, down to three fifths of its width */
const RWS_give = (r, w) => { const c = RWS_ctl(w); return Math.max(Math.round(c * .6), Math.min(c, w - E.font.width(r.label) - 15)); };
/** the choices of a pick laid side by side, each its width, or null where they don't fit beside the name */
function RWS_seg(r, w) {
  const O = RWS_opts(r); if (O.length > 6 || r.many) return null; const t = RWS_thumb(), W = O.map(o => Math.max(t, E.font.width(o[1]) + 9)), all = W.reduce((a, b) => a + b + 2, -2);
  return all <= w - Math.min(E.font.width(r.label), w * .4) - 18 ? { O, W, all } : null;
}
function RWS_turnPick(r, d) { const O = RWS_opts(r), i = O.findIndex(o => RWS_same(o[0], r.at())); r.set(O[(Math.max(0, i) + d + (i < 0 && d > 0 ? -1 : 0) + O.length) % O.length][0]); }
const RWS_KIND = {
  flip: {
    wide: () => 25 + Math.max(E.font.width(TX('rows.on')), E.font.width(TX('rows.off'))),
    draw(g, r, x, y, w, h, s) { const on = !!r.at(); RWS_switch(g, x + w - 19, y + ((h - 9) >> 1), on, s.me, s.off); RWS_txt(g, TX(on ? 'rows.on' : 'rows.off'), x + w - 24, RWS_ty(y, h), s.off ? RWS_C.off : on ? '#8fe8da' : RWS_C.soft, { align: 'right' }); },
    turn(r, d) { if (!!r.at() !== d > 0) r.set(d > 0); }, press: r => r.set(!r.at())
  },
  pick: {
    wide(r, w) { const S = RWS_seg(r, w); return S ? S.all : RWS_ctl(w); },
    draw(g, r, x, y, w, h, s) {
      const cur = r.at(), S = RWS_seg(r, s.w);
      if (S) { let at = x; S.O.forEach((o, i) => { const on = RWS_same(o[0], cur); RWS_box(g, at, y + 1, S.W[i], h - 2, o[1], { on, off: s.off }); if (!s.off) s.R.hot(at, y, S.W[i] + 1, h, r, { label: r.label + ': ' + o[1], click: () => { if (!RWS_same(r.at(), o[0])) s.R.does(r, () => r.set(o[0])); }, over: () => { s.R.tip = o[2] || null; } }); at += S.W[i] + 2; }); return; }
      const O = RWS_opts(r), o = O.find(q => RWS_same(q[0], cur)) || O[0], t = Math.max(14, RWS_thumb()), m = y + (h >> 1), c = s.off ? RWS_C.off : s.me ? GOLD : '#7a6e98';
      RWS_arrow(g, x + 5, m, -1, c); RWS_arrow(g, x + w - 6, m, 1, c); const q = UI_fit(o ? o[1] : '', w - 24); RWS_txt(g, q, x + w / 2, RWS_ty(y, h), s.off ? RWS_C.off : s.changed ? RWS_C.changed : RWS_C.value, { align: 'center' });
      if (!s.off) for (const d of [-1, 1]) s.R.hot(d < 0 ? x : x + w - t, y, t, h, r, { label: r.label + (d < 0 ? ' before' /* not words */ : ' after' /* not words: the tests' handles, never shown */), click: () => s.R.does(r, () => RWS_turnPick(r, d)) });
    },
    turn: RWS_turnPick, press(r, R) { if (RWS_opts(r).length > RWS_MANY || r.many) R.openMany(r); else RWS_turnPick(r, 1); }
  },
  slide: {
    wide: (r, w) => RWS_give(r, w),
    draw(g, r, x, y, w, h, s) {
      const v = r.at(), vw = r.vw || 40, bw = w - vw - 5, m = y + (h >> 1), u = RWS_u(r, v), kx = x + Math.round(u * (bw - 1)), c = s.off ? '#3a3450' : r.tint ? r.tint(v) : s.changed ? '#5ab4d0' : '#a07ad8';
      px.rect(g, x, m - 2, bw, 5, '#0c0818'); px.rect(g, x + 1, m - 1, bw - 2, 3, '#2a2240');
      const mid = r.log && r.def !== undefined ? x + Math.round(RWS_u(r, r.def) * (bw - 1)) : x + 1; if (kx > mid) px.rect(g, mid, m - 1, kx - mid, 3, c); else if (r.log) px.rect(g, kx, m - 1, mid - kx, 3, c);
      if (r.def !== undefined) { const d = x + Math.round(RWS_u(r, r.def) * (bw - 1)); px.rect(g, d, m - 4, 1, 2, '#6a5e88'); px.rect(g, d, m + 3, 1, 2, '#6a5e88'); }
      px.rect(g, kx - 2, m - 4, 5, 9, '#0c0818'); px.rect(g, kx - 1, m - 3, 3, 7, s.off ? '#565070' : s.me ? '#fff6d8' : '#c8c0d8');
      const typed = TYP.o && TYP.o.row === r; if (typed) { px.rect(g, x + w - vw, y + 1, vw, h - 2, '#0c0818'); TYP_draw(g, x + w - vw + 3, RWS_ty(y, h), vw - 5, RWS_C.lit); }
      else RWS_txt(g, UI_fit(r.say ? r.say(v) : NUM(v), vw + 2), x + w, RWS_ty(y, h), s.off ? RWS_C.off : r.tint && s.changed ? E.shade(c, .3) : s.changed ? RWS_C.changed : RWS_C.value, { align: 'right' });
      if (s.off) return; const R = s.R, slid = mx => R.does(r, () => r.set(RWS_v(r, (mx - x) / (bw - 1))), true);
      R.hot(x - 4, y, bw + 8, h, r, { label: r.label + ' bar' /* not words: a handle */, drag: (mx, my) => R.slide(r, mx, my, slid), click: () => { if (UI.mouse.finger) slid(UI.mouse.up ? UI.mouse.up[0] : UI.mouse.x); } });
      R.hot(x + w - vw, y, vw + 2, h, r, { label: r.label + ' value' /* not words: a handle */, click: () => R.type(r) });
    },
    turn(r, d, n) { const all = (r.max - r.min) / r.step, by = r.step * Math.max(1, Math.ceil(all / 60)) * (n > 14 ? 3 : 1); r.set(r.log ? RWS_snap(r, r.at() + d * (r.at() < 1 || (d < 0 && r.at() <= 1) ? .05 : r.at() < 2 || (d < 0 && r.at() <= 2) ? .1 : .25)) : RWS_snap(r, r.at() + d * by)); },
    press: (r, R) => R.type(r)
  },
  num: {
    wide: (r, w) => RWS_give(r, w),
    draw(g, r, x, y, w, h, s) {
      const t = Math.max(14, RWS_thumb()), m = y + (h >> 1), c = s.off ? RWS_C.off : s.me ? GOLD : '#7a6e98'; RWS_arrow(g, x + 5, m, -1, c); RWS_arrow(g, x + w - 6, m, 1, c);
      if (TYP.o && TYP.o.row === r) { px.rect(g, x + 14, y + 1, w - 28, h - 2, '#0c0818'); TYP_draw(g, x + 17, RWS_ty(y, h), w - 33, RWS_C.lit); }
      else RWS_txt(g, UI_fit(r.say ? r.say(r.at()) : NUM(r.at()), w - 26), x + w / 2, RWS_ty(y, h), s.off ? RWS_C.off : s.changed ? RWS_C.changed : RWS_C.value, { align: 'center' });
      if (s.off) return; s.R.hot(x + t, y, w - 2 * t, h, r, { label: r.label + ' value' /* not words: a handle */, click: () => s.R.type(r) });
      for (const d of [-1, 1]) s.R.hot(d < 0 ? x : x + w - t, y, t, h, r, { label: r.label + (d < 0 ? ' before' /* not words */ : ' after' /* not words: handles */), click: () => s.R.does(r, () => r.set(r.by(r.at(), d))) });
    },
    turn(r, d, n) { let v = r.at(); for (let i = 0; i < (n > 14 ? 5 : 1); i++) v = r.by(v, d); r.set(v); }, press: (r, R) => R.type(r)
  },
  go: { wide: () => 12, draw(g, r, x, y, w, h, s) { RWS_arrow(g, x + w - 6, y + (h >> 1), 1, s.off ? RWS_C.off : s.me ? GOLD : '#7a6e98'); }, press: r => r.go() },
  bind: {
    wide(r, w) { const C = r.caps(); return Math.min(Math.round(w * .62), r.waits && r.waits() ? E.font.width(TX('rows.press')) + 6 : C.length ? C.reduce((a, s) => a + RWS_capW(s) + 2, 0) : E.font.width(TX('rows.none')) + 4); },
    draw(g, r, x, y, w, h, s) {
      if (r.waits && r.waits()) { RWS_txt(g, TX('rows.press'), x + w, RWS_ty(y, h), Math.sin(game.real * 8) > 0 ? GOLD : '#c8903e', { align: 'right' }); return; }
      const C = r.caps(); if (!C.length) { RWS_txt(g, TX('rows.none'), x + w, RWS_ty(y, h), RWS_C.dim, { align: 'right' }); return; }
      let at = x + w; for (let i = C.length - 1; i >= 0; i--) { at -= RWS_capW(C[i]); if (at < x - 1) break; RWS_cap(g, C[i], at, y, h, s.off ? RWS_C.dim : s.me ? RWS_C.lit : undefined); at -= 2; }
    },
    press: r => r.go()
  },
  info: {
    wide(r, w) { return Math.min(Math.round(w * .66), r.caps ? r.caps().reduce((a, s) => a + RWS_capW(s) + 2, 0) : E.font.width(r.text())); },
    draw(g, r, x, y, w, h) { if (r.caps) RWS_KIND.bind.draw(g, r, x, y, w, h, {}); else { const f = E.font.width(r.text()) <= w + 1 ? {} : { font: 'tiny' }; RWS_txt(g, UI_fit(r.text(), w + 2, f), x + w, RWS_ty(y, h, f), RWS_C.value, Object.assign({ align: 'right' }, f)); } }
  },
  opt: { wide: () => 0, draw() {}, press: r => r.go() }
};
/** what a row has side by side: its things to do, its switches, or the one thing a plain action does; null for every other row */
const RWS_CELLS = {
  gos: r => r.items.map(q => ({ v: q, label: q.label, off: q.off ? q.off() || null : null, go: q.go, help: q.help })), chips: r => RWS_opts(r).map(([v, t, tip]) => ({ v, label: t, on: r.on(v), go: () => r.flip(v), help: tip })),
  go: r => r.more ? null : [{ v: r, label: r.label, off: RWS_off(r), go: r.go }]
};
const RWS_cells = r => RWS_CELLS[r.kind] ? RWS_CELLS[r.kind](r) : null;
const RWS_TAKES = r => r.kind !== 'head' && r.kind !== 'note' && r.kind !== 'info';

class Rows {
  constructor() { Object.assign(this, { list: [], lines: [], at: null, y: 0, v: 0, box: null, hand: null, tip: null, many: null, key: '', tall: 0, seen: false, turned: { id: null, d: 0, n: 0, t: 0 }, onSee: null, onDone: null, onTake: null, still: null }); }
  set(list) { this.list = list.filter(Boolean); for (const r of this.list) if (r.id === undefined) r.id = r.label; this.key = ''; this.many = null; if (!this.now()) this.at = null; }
  /** the row in focus, or null */
  now() { return this.at ? this.list.find(r => r.id === this.at.id && RWS_TAKES(r)) || null : null; }
  /** the cell of it in focus (a row of things side by side), or null */
  cell() { const r = this.now(), C = r && RWS_cells(r); return C ? C[clamp(this.at.i || 0, 0, C.length - 1)] || null : null; }
  /** the help of what is in focus: its cell's, the choice's under the mouse, the row's */
  help() { const r = this.now(), c = this.cell(); if (!r) return ''; const off = c ? c.off : RWS_off(r), h = (c && RWS_say(c.help)) || RWS_say(r.help) || '', o = r.kind === 'pick' && !r.many ? RWS_opts(r).find(q => RWS_same(q[0], r.at())) : null; return [h, this.tip || (o && o[2]), typeof off === 'string' ? off : ''].filter(Boolean).join(' '); }
  first() { const r = this.list.find(RWS_TAKES); this.at = r ? { id: r.id, i: 0 } : null; this.y = 0; this.seen = true; this.rest(); }
  /** that row in focus and in view */
  go(id, i = 0) { if (!this.list.some(r => r.id === id && RWS_TAKES(r))) return false; this.at = { id, i }; this.seen = true; this.rest(); return true; }
  /** the focus has been put somewhere: a mouse that rests over another row leaves it there until it moves (in the page's pixels: in the picture's a mouse at rest wanders by thirds of one as the camera moves) */
  rest() { this.still = [UI.mouse.cx, UI.mouse.cy]; }

  /* ---------- where everything stands ---------- */
  lay(w) {
    const RH = RWS_h(), key = w + ':' + RH + ':' + this.list.length + ':' + UI_tv(); if (key === this.key) return; this.key = key; this.lines = []; let y = 0;
    for (const r of this.list) {
      if (r.kind === 'head') { if (y) y += 5; const h = UI_bh(12); this.lines.push({ r, y, h }); y += h + 1; continue; }
      if (r.kind === 'note') { const f = {}, L = E.font.wrap(RWS_say(r.text), w - 12, f), h = L.length * UI_lh(9) + 5; this.lines.push({ r, y, h, words: L }); y += h; continue; }
      const C = RWS_cells(r); if (C) {
        const t = RWS_thumb(), W = C.map(c => Math.min(w - 8, Math.max(t, E.font.width(c.label) + 13))); let cells = [], x = 4;
        const cut = () => { if (cells.length) { this.lines.push({ r, y, h: RH + 1, cells }); y += RH + 1; } cells = []; x = 4; };
        W.forEach((cw, i) => { if (cells.length && x + cw > w - 4) cut(); cells.push({ i, x, w: cw }); x += cw + 3; }); cut(); y += 2; continue;
      }
      this.lines.push({ r, y, h: RH }); y += RH;
    }
    this.tall = y;
  }
  most() { return Math.max(0, this.tall - (this.box ? this.box[3] : 0)); }
  /** the focus's line scrolled into view, and the heading over it where it is the first under one */
  show() {
    const at = this.at, i = at ? this.lines.findIndex(L => L.r.id === at.id && RWS_TAKES(L.r) && (!L.cells || L.cells.some(c => c.i === at.i))) : -1, H = this.box[3]; if (i < 0) return;
    let k = i; while (k > 0 && !RWS_TAKES(this.lines[k - 1].r) && this.lines[i].y + this.lines[i].h - this.lines[k - 1].y < H * .6) k--;
    const top = this.lines[k].y, bot = this.lines[i].y + this.lines[i].h; if (bot > this.y + H) this.y = bot - H; if (top < this.y) this.y = top;
  }

  /* ---------- drawing ---------- */
  draw(g, x, y, w, h, lit = true) {
    this.box = [x, y, w, h]; this.lay(w - (this.tall > h ? 5 : 0)); const bar = this.tall > h, W = w - (bar ? 5 : 0); if (bar) this.lay(W);
    if (this.seen) { this.show(); this.seen = false; } this.y = clamp(this.y, 0, this.most()); this.tip = null; const S = Math.round(this.y);
    if (!this.many) hot(x, y, w, h, { label: 'rows' /* not words: a handle */, drag: (mx, my) => this.pull(my) });   // (anywhere on it a finger scrolls)
    g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g._c = null;
    try { for (const L of this.lines) if (L.y + L.h > S && L.y < S + h) this.line(g, L, x, y + L.y - S, W, lit && !this.many); } finally { g.restore(); g._c = null; }
    if (bar) { const th = Math.max(10, Math.round(h * h / this.tall)), ty = y + Math.round((h - th) * S / Math.max(1, this.most())); px.rect(g, x + w - 2, y, 2, h, '#1c1830'); px.rect(g, x + w - 2, ty, 2, th, '#8a7aa8'); px.dot(g, x + w - 2, ty, '#c8b8e8');
      if (!RWS_thumb() && !this.many) hot(x + w - 5, y, 6, h, { label: 'scroll' /* not words: a handle */, drag: (mx, my) => { this.y = clamp((my - y - th / 2) / Math.max(1, h - th), 0, 1) * this.most(); } }); }
    if (this.many) this.drawMany(g);
  }
  /** a place that acts, no more of it than shows; over: the mouse is on it. A finger that lands on it scrolls, too */
  hot(x, y, w, h, r, o) {
    const [X, Y, W, H] = this.box, x0 = Math.max(x, X), y0 = Math.max(y, Y), x1 = Math.min(x + w, X + W), y1 = Math.min(y + h, Y + H); if (x1 <= x0 || y1 <= y0 || this.many) return false;
    const over = hot(x0, y0, x1 - x0, y1 - y0, { label: o.label, click: o.click && (() => { this.take(r, o.i); o.click(); }), drag: o.drag || ((mx, my) => this.pull(my)) });
    if (over && UI.mouse.active && !UI.keyNav && !UI.mouse.finger) { if (!this.still || this.still[0] !== UI.mouse.cx || this.still[1] !== UI.mouse.cy) { this.still = null; this.take(r, o.i); } if (o.over) o.over(); } return over;
  }
  take(r, i = 0) { if (!RWS_TAKES(r)) return; this.at = { id: r.id, i }; if (this.onTake) this.onTake(r); }
  line(g, L, x, y, w, lit) {
    const r = L.r, h = L.h - 1, mine = !!this.at && this.at.id === r.id && RWS_TAKES(r), me = mine && lit;
    if (r.kind === 'head') { const s = CAPS(r.label), f = {}, lw = E.font.width(s, f); RWS_txt(g, s, x + 3, RWS_ty(y, h, f), r.color || GOLD, f); px.rect(g, x + lw + 9, y + (h >> 1), Math.max(0, w - lw - 12), 1, '#3a3050'); return; }
    if (r.kind === 'note') { L.words.forEach((s, i) => RWS_txt(g, s, x + 6, y + 1 + i * UI_lh(9), { good: RWS_C.good, bad: RWS_C.bad, dim: RWS_C.dim }[r.tone] || RWS_C.soft)); return; }
    if (L.cells) {
      const C = RWS_cells(r); for (const c of L.cells) { const q = C[c.i]; if (!q) continue; const on = me && (this.at.i || 0) === c.i;
        this.hot(x + c.x, y, c.w + 2, h + 1, r, { label: q.label, i: c.i, click: () => { if (q.off) sfx('cancel', { vol: .4 }); else this.does(r, q.go); } }); RWS_box(g, x + c.x, y + 1, c.w, h - 1, q.label, { on: q.on, me: on, off: q.off }); }
      return;
    }
    const K = RWS_KIND[r.kind], off = RWS_off(r), changed = !off && RWS_changed(r), cw = K.wide(r, w), f = {}, room = w - cw - 15;
    if (RWS_TAKES(r)) this.hot(x, y, w, L.h, r, { label: r.label, click: () => this.press(r) });
    if (me) E.ui.box(g, x, y, w, h, { bg: ['#3a2c58', '#221a38'], border: GOLD, shadow: false }); else { if (mine) px.rect(g, x + 1, y, w - 2, h, '#221a38'); px.rect(g, x + 3, y + h, w - 6, 1, '#221c36'); }
    if (changed) px.rect(g, x + 2, y + 3, 2, h - 6, RWS_C.changed);
    const wide = E.font.width(r.label) > room, F = wide && !UI_tv() && E.font.width(r.label, { font: 'tiny' }) <= room ? { font: 'tiny' } : f;
    RWS_txt(g, UI_fit(r.label, room, F), x + 7, RWS_ty(y, h, F), off ? RWS_C.off : r.kind === 'info' ? '#c8c0d8' : me ? RWS_C.lit : RWS_C.name, F); if (r.mark && r.mark()) px.rect(g, x + 2, y + 3, 2, h - 6, GOLD);
    K.draw(g, r, x + w - cw - 5, y, cw, h, { me, off, changed, R: this, w });
  }

  /* ---------- a row acts ---------- */
  /** fn, a change of row r, with what goes with it: its sound, the window told (onSee: the picture behind it has changed; onDone: anything has) */
  does(r, fn, quiet) { if (!quiet) sfx('select', { vol: .4 }); fn(); if (r.see && this.onSee) this.onSee(r); if (this.onDone) this.onDone(r); }
  press(r) {
    const K = RWS_KIND[r.kind]; if (RWS_off(r)) { sfx('cancel', { vol: .4 }); return; }
    if (r.kind === 'slide' || r.kind === 'num') { if (UI.keyNav && UI_in().lastDevice === 'keyboard') K.press(r, this); return; }   // (a number is typed with a keyboard; a press of the mouse on its name only puts the focus there)
    if (r.kind === 'pick' && (r.many || RWS_opts(r).length > RWS_MANY)) { K.press(r, this); return; }
    this.does(r, () => K.press(r, this));
  }
  /** its default again (the second action: □, Delete) */
  reset() { const r = this.now(); if (!r || RWS_off(r)) return false; if (r.kind === 'bind' && r.clear) { this.does(r, r.clear); return true; } if (r.def === undefined || !r.set || !RWS_changed(r)) return false; this.does(r, () => r.set(r.def)); return true; }
  /** a number typed in place of the bar (a comma is a point; what is no number changes nothing) */
  type(r) {
    if (RWS_off(r)) return; this.take(r); const v = r.at(); sfx('select', { vol: .3 });
    TYP_begin({ row: r, label: r.label, value: String(+(+v).toFixed(4)), mode: 'decimal', done: s => { if (s === null || !s.trim()) return; const n = parseFloat(s.replace(',', '.').replace(/[^\d.eE+-]/g, '')); if (Number.isFinite(n)) this.does(r, () => r.set(r.kind === 'slide' && !r.free ? clamp(n, r.min, r.max) : n)); } });
  }

  /* ---------- a finger, the wheel ---------- */
  pull(my) {
    if (!UI.mouse.finger) return; const P = this.hand; if (!P) { this.hand = { y0: my, y: this.y, last: my, t: game.real, moved: 0, bar: null }; this.v = 0; return; }
    P.moved = Math.max(P.moved, Math.abs(my - P.y0)); if (P.moved <= RWS_still()) return; UI.tap = null; const dt = Math.max(1e-3, game.real - P.t); if (my !== P.last) { this.v = lerp(this.v, (P.last - my) / dt, .5); P.last = my; P.t = game.real; } this.y = clamp(P.y - (my - P.y0), 0, this.most());
  }
  /** on a bar: a mouse slides from its press on; a finger once it has gone along it, else it scrolls */
  slide(r, mx, my, slid) {
    if (!UI.mouse.finger) { slid(mx); return; } const P = this.hand; if (!P) { this.pull(my); this.hand.x0 = mx; return; }
    if (!P.bar && P.moved <= RWS_still() && Math.abs(mx - (P.x0 === undefined ? P.x0 = mx : P.x0)) > RWS_still()) P.bar = r; if (P.bar === r) { UI.tap = null; this.slid = game.real; slid(mx); } else this.pull(my);
  }
  wheel(d) { if (this.many) { this.many.R.wheel(d); return; } this.y = clamp(this.y + d * RWS_h() * 2, 0, this.most()); }
  step(dt) { if (this.many) this.many.R.step(dt); if (this.hand && !UI.mouse.down) { if (this.hand.bar || game.real - this.hand.t > .12) this.v = 0; this.hand = null; } if (!this.hand && Math.abs(this.v) > 6) { this.y = clamp(this.y + this.v * dt, 0, this.most()); this.v *= Math.pow(.03, dt); } }

  /* ---------- the keys and a pad ---------- */
  keys(K) {
    if (TYP.o) return true; if (this.many) return this.many.R.keys(K);
    const up = K.repeat('menuUp'), down = K.repeat('menuDown'); if (up || down) { UI.keyNav = true; this.move(down ? 1 : -1, K.pressed('menuUp') || K.pressed('menuDown')); return true; }
    const r = this.now(), d = K.repeat('menuLeft') ? -1 : K.repeat('menuRight') ? 1 : 0;
    if (d) {
      UI.keyNav = true; if (!r) return d < 0 ? 'left' : true; const C = RWS_cells(r);
      if (C) { const i = (this.at.i || 0) + d; if (i < 0 || i >= C.length) return i < 0 ? 'left' : true; this.at.i = i; this.seen = true; sfx('select', { vol: .3 }); return true; }
      const k = RWS_KIND[r.kind]; if (!k.turn) return d < 0 ? 'left' : true; if (RWS_off(r)) return true; const T = this.turned; T.n = T.id === r.id && T.d === d && game.real - T.t < .2 ? T.n + 1 : 0; Object.assign(T, { id: r.id, d, t: game.real }); this.does(r, () => k.turn(r, d, T.n)); return true;
    }
    if (K.pressed('confirm')) { K.consumeAll(); UI.keyNav = true; const c = this.cell(); if (c) { if (c.off) sfx('cancel', { vol: .4 }); else this.does(r, c.go); } else if (r) this.press(r); return true; }
    if (K.pressed('alt')) { UI.keyNav = true; if (!this.reset()) sfx('cancel', { vol: .3 }); return true; }
    return false;
  }
  /** the focus d rows on; past the last the rest of the page scrolls by, then (a press of its own, not a held key) round to the other end */
  move(d, fresh) {
    const T = this.lines.map((L, i) => ({ L, i })).filter(q => RWS_TAKES(q.L.r)); if (!T.length) { this.y = clamp(this.y + d * RWS_h() * 2, 0, this.most()); return; }
    let k = this.at ? T.findIndex(q => q.L.r.id === this.at.id && (!q.L.cells || q.L.cells.some(c => c.i === (this.at.i || 0)))) : -1; if (k < 0) { this.pointTo(T[d > 0 ? 0 : T.length - 1].L); return; }
    const cur = T[k].L; k += d; if (k < 0 || k >= T.length) { const end = d > 0 ? this.most() : 0; if (Math.abs(this.y - end) > 1) { this.y = clamp(this.y + d * RWS_h() * 2, 0, this.most()); return; } if (!fresh) return; k = (k + T.length) % T.length; }
    const to = T[k].L, mid = cur.cells ? (c => c.x + c.w / 2)(cur.cells.find(c => c.i === (this.at.i || 0))) : null; this.pointTo(to, mid); sfx('select', { vol: .3 });
  }
  pointTo(L, mid = null) { const c = L.cells ? (mid === null ? L.cells[0] : L.cells.reduce((a, b) => Math.abs(b.x + b.w / 2 - mid) < Math.abs(a.x + a.w / 2 - mid) ? b : a)) : null; this.at = { id: L.r.id, i: c ? c.i : 0 }; this.seen = true; }
  /** ○, Esc: what lies over the list goes first */
  back() { if (TYP.o) { TYP_end(false); return true; } if (this.many) { this.many = null; sfx('cancel', { vol: .4 }); return true; } return false; }

  /* ---------- many choices: a list of them over the rows ---------- */
  openMany(r) {
    const R = new Rows(), O = RWS_opts(r), cur = r.at(); sfx('select', { vol: .4 });
    R.set(O.map(([v, t, tip]) => ({ kind: 'opt', id: 'o:' + v, label: t, help: tip, mark: () => RWS_same(v, r.at()), go: () => { this.many = null; r.set(v); } }))); R.go('o:' + cur); R.onDone = () => { if (r.see && this.onSee) this.onSee(r); if (this.onDone) this.onDone(r); }; this.many = { r, R };
  }
  drawMany(g) {
    const [x, y, w, h] = this.box, M = this.many, O = M.R.list, RH = RWS_h(), W = Math.min(w, Math.max(...O.map(o => E.font.width(o.label))) + 28), H = Math.min(h, O.length * RH + 6), L = this.lines.find(l => l.r === M.r || l.r.id === M.r.id), ly = L ? y + L.y - this.y : y, y0 = clamp(Math.round(ly + RH + 1 + H <= y + h ? ly + RH + 1 : ly - H - 1), y, y + h - H);
    hot(x, y, w, h, { label: 'shut' /* not words: a handle */, click: () => { this.many = null; } }); px.blend(g, .5, 'normal', () => px.rect(g, x, y, w, h, '#05030c'));
    E.ui.box(g, x + w - W, y0, W, H, { bg: ['#1c1630', '#0e0a1a'], border: GOLD }); M.R.draw(g, x + w - W + 3, y0 + 3, W - 6, H - 6, true);
  }
}
/** a key of the keyboard where a number is in focus: a digit begins to type it; in an open list of choices a letter goes to the next that begins with it. True where it was for the list R */
function RWS_key(R, e) {
  if (TYP.o || e.ctrlKey || e.metaKey || e.altKey || e.key.length !== 1) return false;
  if (R.many) { const M = R.many.R, k = e.key.toLowerCase(), i = M.list.findIndex(o => M.at && o.id === M.at.id), n = M.list.length; if (!/[\p{L}\d]/u.test(k)) return false; for (let j = 1; j <= n; j++) { const o = M.list[(i + j + n) % n]; if (o.label.toLowerCase().startsWith(k)) { M.go(o.id); UI.keyNav = true; return true; } } return true; }
  const r = R.now(); if (!r || (r.kind !== 'slide' && r.kind !== 'num') || !/[\d.,-]/.test(e.key) || RWS_off(r)) return false;
  R.type(r); if (TYP.o) { TYP.el.value = e.key; TYP.el.setSelectionRange(1, 1); } return true;
}
