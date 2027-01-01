/* =============================================================================
 * INVENTORY AND SHOPS: the bag and paper doll (I), Cobb's shop, Harrow's forge and Seren's altar
 * Pixel-art panels in the style of 60-ui-core.js, built on its kit (UI.def, hot, button, panelBox, tipBox):
 *   inventory  the 10 slots around a live view of the hero's own rig (it turns slowly, reacts when gear changes and
 *              can be turned by dragging); the bag; rich tooltips that compare with what is worn; click equips, drag
 *              moves, right-click drops (or sells while a shop is open); a character sheet in short pages (offense,
 *              skills, defense, resistances, fortune, bonuses, powers), one stat a row, turned with the tabs
 *   vendor     Cobb: a stock that rerolls every town visit (scaled to the deepest depth), buy, sell, buy back, gamble
 *   smith      Harrow: reforge (reroll every affix), temper (raise the item level), salvage (on a worn rare, set a salvaged power)
 *   mystic     Seren: enchant (reroll one affix, D4 style), transmute (raise the rarity), imprint (a salvaged
 *              legendary's power onto another item), respec
 *   stash      the chest in Emberhold: four tabs of forty, plus the materials and the essences salvage gives
 * Crafting costs gold AND materials (Iron Scrap, Rune Dust, Ember Cores), so salvaging is not selling.
 * Mouse and keyboard: arrows move a focus over everything (the mouse's hover moves it too), Enter uses, Backspace (or
 * Delete) sells or drops, Tab switches tabs, Esc closes. A controller: the d-pad or the stick moves the focus, ✕ uses,
 * □ sells, salvages or drops, L1 R1 switch tabs, ○ backs out (a sale waiting to be confirmed, then the panel). Every
 * hint and footer names the keys of the device in use (LOT_hints, LOT_foot). Held upright (a phone) each shop stacks its
 * counter over the bag at a finger's size (LOT_tallFit), or, on a phone too short or narrow for that, splits into pages
 * under finger-tall tabs (LOT_pageTabs); a touch screen on its side keeps the landscape layout where it holds a finger
 * (LOT_F), and otherwise has the same pages laid out across, their tabs down a rail at the right (LOT_wide, LOT_rail); on
 * a TV what a player reads is in the normal font (LOT_rf).
 * Menus animate in real time (performance.now), so slow motion never slows them. Private names start with LOT_.
 * Its words are lines (42-inventory.lines.json; DESIGN.md, Words): bag.* (the bag, the paper doll, the character sheet),
 * vendor.*, smith.*, mystic.* (each shop and its keeper's talk) and stash.*. A label is sized by its text (E.font.width),
 * never by its letters: a tab or a button no narrower than it was, and wider where a language needs it.
 * ============================================================================= */
const LOT_UI = {
  active: false,        // is the panel being drawn the top one (only the top one registers clicks)
  press: null,          // a press on an item: { key, it, x0, y0, moved, finger (a finger pressed), pid (its pointer, UI.mouse.id), click(), drop(target) }
  targets: [],          // drop targets drawn this frame: { x, y, w, h, kind: 'bag' | 'slot' | 'sell' | 'anvil' | 'stash' | 'stashTab', i, slot, tab, rail }
  nav: [], navLast: [], focus: null,   // keyboard focus: spatial navigation over everything focusable
  tip: null, panelRect: [0, 0, 0, 0], tab: 'bag', statPage: 0, statN: 0,   // (the character sheet's page, how many it has)
  doll: null, dollView: null, fx: [], last: 0, rdt: 0, goldAt: null, slotAt: {}, confirm: null, confirmT: 0, cv: {},
  pick: null, pickAt: null, pickSeen: false,   // a finger's chosen item (its key) and where it was drawn: its actions pop up under it (LOT_itemCell, LOT_end)
  gear: false, sc: {}, grids: [], gridsLast: [], pg: false   // in pages (LOT_pageTabs): the bag's GEAR page is up; the scrolling grids' first rows, the grids drawn this frame and last; a paged panel is drawing
};
/* the panels are registered once the whole script has run: UI lives in 60-ui-core.js, which loads after this file */
const LOT_PANELS = {};
queueMicrotask(() => { for (const id in LOT_PANELS) UI.def(id, LOT_PANELS[id]); });
const LOT_hot = (x, y, w, h, o) => LOT_UI.active ? hot(x, y, w, h, o) : false;
const LOT_in = (m, x, y, w, h) => m.x >= x && m.x < x + w && m.y >= y && m.y < y + h;
/** everything the keyboard can reach registers itself while it draws; returns true when focused */
function LOT_nav(key, x, y, w, h, o = {}) {
  if (!LOT_UI.active || !key) return false; LOT_UI.nav.push(Object.assign({ key, x, y, w, h }, o));
  if (!UI.keyNav && UI.mouse.active && LOT_in(UI.mouse, x, y, w, h)) LOT_UI.focus = key;   // the mouse's hover moves the one focus: keys and a pad go on from there
  return UI.keyNav && LOT_UI.focus === key;
}
/** a button that respects the panel stack and the keyboard focus (the core button, drawn passively when not on top). Under
 *  a finger it acts when the finger lifts (LOT_act), so a flick that begins on it presses nothing */
function LOT_btn(g, x, y, w, h, label, fn, o = {}) {
  const focus = LOT_nav('btn:' + (o.key || label), x, y, w, h, { act: o.disabled ? null : fn });
  if (LOT_UI.active) {
    const r = button(g, x, y, w, h, label, fn, Object.assign({}, o, { focus: focus || o.focus }));
    if (LOT_lifts() && !o.disabled) {
      const k = 'btn:' + (o.key || label), tap = () => { sfx('confirm', { vol: .6 }); fn(); };
      hot(x, y, w, h, o.scroll ? { drag: LOT_scrollPress(o.scroll, k, tap) } : LOT_act(k, tap));
    }
    return r;
  }
  E.ui.box(g, x, y, w, h, { bg: o.disabled ? '#242030' : o.color || '#3a3058', border: o.active ? '#bff6ff' : '#6a5a88', shadow: false });
  E.font.text(g, label, x + w / 2, UI_ty(y, h), o.disabled ? '#6a6488' : '#e8e0f8', { align: 'center', outline: false, shadow: '#05040a' }); return false;
}
/** a tab on top of a panel area */
function LOT_tabBtn(g, x, y, w, label, on, fn, key, th = 12) {   // (th: its height; a finger's on a touch screen)
  const over = LOT_hot(x, y, w, th, LOT_act('tab:' + key, () => { if (!on) { sfx('select', { vol: .4 }); fn(); } })), focus = LOT_nav('tab:' + key, x, y, w, th, { act: fn }), lit = (over && !UI.keyNav) || focus;
  E.ui.box(g, x, y, w, on ? th + 1 : th, { bg: on ? ['#3a3058', '#241c3a'] : lit ? '#2a2440' : '#18142a', border: on ? GOLD : lit ? '#c8b8e8' : '#4a3a60', shadow: false });
  const o = LOT_rf(label, w - 4, { align: 'center' });   // (the normal font on a TV and held upright, where it fits)
  E.font.text(g, label, x + w / 2, UI_ty(y, th, o), on ? '#fff6d8' : lit ? '#e8e0f8' : '#8a80a8', o);
}
/** a tab's or a button's width for its label: w0 (its width in the layout), or wider where the label needs it (the tiny
 *  font's width off a TV and held upright, as LOT_rf draws it; the normal one's on a button) */
const LOT_tabW = (s, w0) => Math.max(w0, E.font.width(s, { font: 'tiny' }) + 6), LOT_btnW = (s, w0) => Math.max(w0, E.font.width(s) + 8);
/** a line a player must read: the normal font on a TV (UI_tv) and held upright, the tiny 3 x 5 one elsewhere and
 *  wherever the normal one would not fit in w (o: the text's other options) */
const LOT_rf = (s, w, o = {}) => Object.assign({ outline: false }, o, (UI_tv() || UI_tall()) && E.font.width(s) <= w ? {} : { font: 'tiny' });
/** a panel's footer on a TV: in the normal font, the hints that won't fit in w dropped from its end (each footer names the
 *  most needed first: a pad's ○ BACK goes before its ✕). Elsewhere the footer as it is */
const LOT_footTV = (s, w) => { if (!UI_tv()) return s; const P = s.split('  •  '); while (P.length > 1 && E.font.width(P.join('  •  ')) > w) P.pop(); return P.join('  •  '); };
/** the footer's growth where the letters are taller: each panel's foot line (y + hh - 10) rises by it, and what is over
 *  the foot with it */
const LOT_fu = () => UI_up({ font: 'tiny' });
/** a panel's footer fs (its hints joined by '  •  ') centred in the panel at x, w wide, on the line foot + dy in o's font:
 *  one row where it fits (as English has it), else its hints on as many rows as they need, the last on that line.
 *  Returns the first row's top */
function LOT_footRows(g, x, w, foot, fs, o, dy = 1) {
  const R = UI_hintRows(fs.split('  •  '), w - 14, o), st = UI_lh(o.font ? 7 : 9, o), y1 = foot + dy;
  if (!LOT_popped()) R.forEach((r, i) => E.font.text(g, r, x + w / 2, y1 - (R.length - 1 - i) * st, '#5a5478', o));   // (a finger's chosen item: its actions take the hints' place, LOT_end)
  const top = y1 - (R.length - 1) * st; if (LOT_UI.active && LOT_UI.P) { LOT_UI.P._footX = top < y1 ? y1 - top : 0; LOT_UI.footTop = top; }   // (what is over it keeps clear of its rows: LOT_footX, the pop-up)
  return top;
}
/** a finger has chosen an item in the panel drawing now: its actions show along the panel's foot (LOT_end), in place of
 *  the footer's hints */
const LOT_popped = () => !!(LOT_UI.active && LOT_UI.pickSeen && LOT_UI.pick && LOT_UI.pickAt && ctlDevice() === 'touch' && !(LOT_UI.press && LOT_UI.press.moved));
/** the row of those actions' buttons while they show (LOT_popped): { x, y, w, h } across the panel's middle, its foot 4 px
 *  over the panel's, each button bw wide (as wide as its word, and a margin) and 6 apart, labels its words; else null.
 *  What is drawn beside it keeps clear of it (LOT_powers) */
function LOT_popRow() {
  const K = LOT_UI.pickAt; if (!K || !LOT_popped()) return null;
  const labels = [K.verbs[0], K.verbs[1] && K.alt ? K.verbs[1] : null].filter(Boolean), h = LOT_popH(), bw = Math.max(54, h * 2, ...labels.map(l => E.font.width(l) + 8)), w = labels.length * (bw + 6) - 6;
  const [px0, py0, pw, ph] = LOT_UI.panelRect;
  return { x: Math.round(px0 + pw / 2 - w / 2), y: py0 + ph - 4 - h, w, h, bw, labels };
}
/** where a finger's touch screen keeps the panel's content over the strip a chosen item's actions take at its foot
 *  (LOT_end): T, a finger's size where fingers press it (0: no strip, as with a mouse) */
const LOT_popTop = (y, hh, T) => T ? y + hh - 7 - LOT_popH() : 1e9;
/** the pixels the open panel's footer took over its one row, the last time it drew (where a language's longer hints
 *  wrap): what is over the foot keeps clear of them (0 in English, where one row holds them) */
const LOT_footX = () => { const P = UI.top(); return (P && P._footX) || 0; };
/** a price on a TV, in the normal font: the first wording that fits room (8,348, then 8.3K, 455K, 1.2M; the tooltip has it
 *  whole); off a TV as it always was */
const LOT_tvGold = (n, room) => { if (!UI_tv() || n < 1000) return fmt(n); const N = v => E.lang.num(v, { useGrouping: false }), k = [fmt(n), N(Math.round(n / 100) / 10) + 'K', N(Math.round(n / 1000)) + 'K'].concat(n >= 1e6 ? [N(Math.round(n / 1e5) / 10) + 'M', N(Math.round(n / 1e6)) + 'M'] : []); return k.find(q => E.font.width(q) <= room) || k[k.length - 1]; };   // (the units stay as written, as fmt's)
/* ---------- a finger's size: the shops on a phone ----------
 * Held upright (UI_tall) a shop stacks its counter (Cobb's stock, Harrow's anvil, Seren's altar, the chest's tabs) over
 * the bag, every cell, tab and button a finger wide (UI_finger: 44 CSS px), with a strip at its foot for a finger's item
 * pop-up (LOT_end), so the pop-up never covers a cell. The panel is as tall as that takes. Where the stack is taller than
 * the phone, or eight finger-wide columns are wider than it, the panel goes into pages instead (LOT_pageTabs), still a
 * finger's size: never a smaller finger, never the landscape layout. On its side with the touch buttons showing, the
 * landscape layout stays and takes a finger's size where that holds one (LOT_F), or goes into pages (LOT_wide). A mouse,
 * the keys and a pad on a landscape screen without them meet neither: theirs is the landscape layout as it was */
const LOT_popH = () => clamp(UI_finger(), 14, 48);   // the pop-up's buttons
const LOT_F = () => TOUCH.el && ctlDevice() === 'touch' && !UI_tall() ? clamp(UI_finger(), 0, 30) : 0;   // (the device in use: a mouse on a touchscreen laptop keeps its layout)
const LOT_footR = () => 17 + LOT_popH() + LOT_fu() + LOT_footX();   // what a panel held upright keeps free at its foot: the pop-up and the hint line (its rows)
const LOT_bagCS = (T, w) => clamp(Math.floor(w / 8), 16, T + 2);
/** the bag block's height at finger T (LOT_shopBag): what he wears in two rows of five (worn), or a label line; the bag 8 x 5 */
const LOT_bagH = (T, w, worn) => (worn ? 2 * T + 4 : 10) + 5 * LOT_bagCS(T, w);
/** a panel held upright: its finger T, its height, and whether it goes into pages (the stack is taller than the room, or
 *  the bag's eight columns would be narrower than a finger). need(T, w): the height its stack takes at finger T, content w
 *  wide. In pages the panel takes the whole room. With the touch buttons up, the room is below their bar, so the bar's
 *  Back never lands on the panel's top corner */
function LOT_tallFit(W, H, need) {
  const w = Math.min(W - 8, 480) - 14, room = H - 8 - (TOUCH.el ? Math.max(0, (UI.frame.barB || 0) - 2) : 0), T = clamp(UI_finger(), 22, 64);
  const n = Math.ceil(need(T, w)), paged = n > room + 2 || Math.floor(w / 8) < T;
  return { T, h: Math.min(H - 8, paged ? room : n), paged };
}
/** the upright fit of a panel's stack (paged: in pages), or null: not held upright */
const LOT_tallOf = (need, W = game.W, H = game.H) => UI_tall() ? LOT_tallFit(W, H, need) : null;
/** is the shop id (LOT_NEED) in pages on this screen: held upright (LOT_tallOf), or on its side (LOT_wide) */
const LOT_paged = id => { const f = LOT_tallOf(LOT_NEED[id]); return f ? f.paged : !!LOT_wide(id); };
/* ---------- pages on a phone on its side ----------
 * With the touch buttons up on a screen on its side, a panel keeps its landscape layout where every target of it holds a
 * finger (LOT_WIDE: its cells, slots, tabs, buttons and parcels, the sheet's lines a finger tall); where one would not (the
 * cells fit to a narrow width, or a finger wider than the layout's 30), it goes into the upright pages, laid out for a
 * short, wide panel: the panel takes the whole height and up to 560 px across, its page tabs stand down a rail at its
 * right from under the touch bar's Back (LOT_rail; beside Back on a screen too short for that, LOT_railAt), and each page
 * is arranged across. GEAR: the slots in two rows of five over his numbers, the doll beside; BAG: the grid in ten columns,
 * the gold, the count and SORT on the rail (under the grid where the rail has no room); Cobb's counter
 * in nine columns under his portrait; ANVIL and ALTAR: under the portrait the anvil or the altar on the left (and what he
 * has to pay with), the services on the right; the altar's lines in two columns where one won't hold them; a shop's bag with what he wears in one row of
 * ten over it. The pages, their turns, the pop-up at the foot and the scrolling are the upright ones'. The touch buttons
 * decide it, not the device in use, so a pad or the keys on that phone keep the pages (L1 R1 and Tab turn them) */
/** what each panel's landscape layout gives its smallest target at finger F (LOT_F's: 30 at most) on a panel w x hh, the
 *  sums as its draw does them, and its widest and tallest box; 0 where its stack would not fit the height */
const LOT_wideBag = (F, rw, room) => Math.max(16, Math.min(LOT_bagCS(F, rw), Math.floor(room / 5)));   // (LOT_shopBag's eight by five, rw wide)
const LOT_WIDE = {
  inventory: [500, 272, (F, w, hh) => {   // the slots, the bag's cells, the tabs and SORT; under the tabs the bag, SORT, or three lines of the sheet a finger tall
    const big = hh >= 226, SS = Math.max(hh >= 256 ? 25 : big ? 22 : 20, 5 * F + 4 * (big ? 3 : 2) + 63 <= hh - 11 ? F : 0), c = Math.floor((w - 31 - 2 * SS - clamp(Math.round(w * .19), 64, 96)) / 10), CS = Math.max(clamp(c, 16, 26), Math.min(F, c));
    return 37 + 2 * F + 4 * CS <= hh && 63 + 5 * F <= hh ? Math.min(SS, CS, F) : 0;
  }],
  vendor: [480, 262, (F, w, hh) => {   // the tabs, the stock (its three rows showing), the parcels, the bag
    const lw = Math.floor((w - 22) * .5), th = Math.max(12, F), ah = hh - 77 - th, CS = clamp(Math.floor((lw - 8) / 6), 16, Math.max(26, Math.min(F + 2, Math.floor((ah - 6) / 3) - 8)));
    return Math.floor((ah - 6) / (CS + 8)) >= 3 ? Math.min(th, CS - 1, Math.floor((lw - 10) / 5) - 2, Math.max(30, F), LOT_wideBag(F, w - 22 - lw, hh - 43)) : 0;
  }],
  smith: [480, 262, (F, w, hh) => hh >= 130 + 3 * F ? Math.min(F, LOT_wideBag(F, w - 22 - Math.floor((w - 22) * .5), hh - 35 - 2 * F)) : 0],   // what he wears, the services, the bag
  mystic: [480, 262, (F, w, hh) => hh >= 6 * F + 55 && 61 + (hh >= 226 ? 40 : 34) + 13 + 3 * F <= hh - 10 ? Math.min(F, LOT_wideBag(F, w - 22 - Math.floor((w - 22) * .5), hh - 35 - 2 * F)) : 0],   // (and five lines to enchant)
  stash: [480, 262, (F, w, hh) => {   // the tabs beside the chest, its grid, the bag
    const lw = Math.floor((w - 22) * .5), th = Math.max(12, F);
    return Math.min(th, Math.floor((lw - 54) / 4), clamp(Math.min(Math.floor(lw / 8), Math.floor((hh - 56 - th) / 5)), 14, Math.max(26, F + 2)), LOT_wideBag(F, w - 22 - lw, hh - 43));
  }]
};
/** a screen on its side with the touch buttons up: the finger T where panel id goes into pages on it (its landscape
 *  layout's smallest target is below a finger), else 0 */
function LOT_wide(id, W = game.W, H = game.H) {
  if (!TOUCH.el || UI_tall()) return 0;
  const T = UI_finger(), [wm, hm, least] = LOT_WIDE[id];
  return least(Math.min(T, 30), Math.min(W - 8, wm), Math.min(H - 8, hm) - LOT_wideG(id)) < T ? T : 0;
}
/** what the rows of panel id's landscape layout add to its height where the letters are taller (the footer, the keeper's
 *  header or the chest's lines, the readout, a row or two between): its sums above leave that much less room (0 in English) */
const LOT_wideG = id => !E.lang.big ? 0 : LOT_fu() + 2 * UI_up() + (id === 'inventory' ? LOT_readG(52 + clamp(Math.round(Math.min(game.W - 8, 500) * .19), 64, 96)) : id === 'stash' ? 2 * UI_up() : LOT_hdH(id, 220) - 42);
/** a panel in pages on its side: its width (up to 560: ten finger-wide columns beside the rail) and its rail's (a finger,
 *  and room for CHARACTER in the tiny font) */
const LOT_wideW = W => Math.min(W - 8, 560), LOT_railW = T => Math.max(T, 44, LOT_railWords());
/** the widest of the rails' page tabs' words in the tiny font, and a tab's margin: CHARACTER's 44 in English, wider in a
 *  language whose words are (worked out once: the language is the page's for its life) */
function LOT_railWords() {
  if (LOT_railWords.w === undefined) LOT_railWords.w = Math.max(...['bag.tab.gear', 'bag.tab.bag', 'bag.tab.character', 'vendor.tab.buy', 'vendor.tab.buyback', 'vendor.tab.gamble', 'smith.tab.anvil', 'mystic.tab.altar', 'mystic.tab.imprint', 'mystic.tab.enchant'].map(id => E.font.width(CAPS(TX(id)), { font: 'tiny' }) + 8));
  return LOT_railWords.w;
}
/** where the rail of n page tabs stands on a panel x, y (w x hh) in pages on its side: down its right, from under the touch
 *  bar's Back where Back stands over the panel's corner (so it never lands on a tab). Where the tabs and ex pixels under
 *  them (the gold, SORT) would run past the panel's foot there (a short screen: a phone with its browser's bars showing),
 *  it stands left of Back from under the title instead, and where they would still run past it, in two columns or more.
 *  Returns { x (its left), y0, rows (a column's tabs), RW (a tab's width), ex (ex fits under the last tab) }: a page's
 *  content ends 6 px left of x */
function LOT_railAt(x, y, w, hh, T, n, ex = 0) {
  const RW = LOT_railW(T), F = UI.frame, foot = y + hh - 12 - LOT_fu(), top = y + 19, under = !!TOUCH.el && F.barB + 2 > top && F.barL < x + w, end = (y0, k) => y0 + k * (T + 2) - 2;
  let y0 = under ? F.barB + 2 : top, r = x + w - 7;
  if (under && end(y0, n) + ex > foot) { y0 = top; r = Math.min(r, F.barL - 2); }
  const rows = clamp(Math.floor((foot - y0 + 2) / (T + 2)), 1, n), cols = Math.ceil(n / rows);
  return { x: r - cols * RW - (cols - 1) * 2, y0, rows, RW, ex: end(y0, n - (cols - 1) * rows) + ex <= foot };
}
/** the page tabs down the rail (LOT_railAt's RL), each a finger tall, a column after another; names, cur, go, keys as
 *  LOT_pageTabs. Returns each tab's [x, y, w, h] (the stash's are drop targets too) */
function LOT_rail(g, RL, T, names, cur, go, keys) {
  const { x, y0, rows, RW } = RL;
  return names.map((s, i) => { const tx = x + Math.floor(i / rows) * (RW + 2), ty = y0 + (i % rows) * (T + 2); LOT_tabBtn(g, tx, ty, RW, s, i === cur, () => { LOT_UI.press = null; go(i); }, keys[i], T); return [tx, ty, RW, T]; });
}
/** a paged panel's tabs: across its top under the title (held upright), or down the rail (RL, LOT_railAt: on its side).
 *  Returns each tab's [x, y, w, h] */
const LOT_tabs = (g, x, y, w, T, RL, ...a) => RL ? LOT_rail(g, RL, T, ...a) : LOT_pageTabs(g, x + 7, y + 19, w - 14, T, ...a);
/* ---------- pages: a phone held upright that the stack does not fit ----------
 * The panel splits into pages under a row of finger-tall tabs (GEAR | BAG | CHARACTER; BUY | BUY BACK | GAMBLE | BAG at
 * Cobb's: a shop's own tabs join the row). A tap on a tab turns to it; L1 R1 (Tab, the touchpad) go round them as the
 * tabs they join did; a flick sideways goes to the next one, and past the first or the last takes the panel away, as a
 * flick does on every panel (updateUI asks the panel first: flicks(dir)). Whatever an action needs is on its page, so
 * every action still works: a tap on an item pops its actions up at the panel's foot (LOT_end). A grid narrower than
 * eight fingers flows into as many finger-wide columns as fit (LOT_grid); one taller than its page scrolls a row at a
 * time under a dragging finger, and a press acts only when it lifts where it pressed (LOT_scrollPress) */
/** the row of page tabs across the top: names[i] for page i, cur the one shown, go(i) turns to it, keys[i] its focus
 *  key. Returns each tab's [x, y, w, h] (the stash's are drop targets too) */
function LOT_pageTabs(g, x, y, w, T, names, cur, go, keys) {
  const n = names.length, tw = Math.floor((w - 2 * (n - 1)) / n);
  return names.map((s, i) => { const tx = x + i * (tw + 2); LOT_tabBtn(g, tx, y, tw, s, i === cur, () => { LOT_UI.press = null; go(i); }, keys[i], T); return [tx, y, tw, T]; });
}
/** step a paged panel's pages: n of them, cur shown, d one way or the other. wrap: L1 R1 go round; a flick does not (false
 *  past the ends, where the core takes the panel away). dry: only whether it would */
function LOT_turn(n, cur, d, wrap, go, dry) {
  let i = cur + d; if (wrap) i = (i + n) % n; else if (i < 0 || i >= n) return false;
  if (!dry) { LOT_letGo(); go(i); sfx('select', { vol: .4 }); } return true;
}
/** a page turns: an item (or a grid) under a finger still down is let go where it was, and stays let go (the core's drag
 *  would press it again), so nothing is dropped or moved by a turn mid-drag (Tab, L1 R1) */
const LOT_letGo = () => { LOT_UI.press = null; UI.drag = null; };
/** a paged panel's flick, before LOT_update: turn(d, wrap, dry) turns its pages; an item pressed under the finger is let
 *  go, not dropped. One past the ends is left to the core (it takes the panel away) */
function LOT_flickPage(turn) { const inp = game.input, sw = inp.swipe(); if (sw && (sw.dir === 'left' || sw.dir === 'right') && turn(sw.dir === 'left' ? 1 : -1, false)) inp.swipe(true); }
const LOT_flicks = (turn, dir) => (dir === 'left' || dir === 'right') && turn(dir === 'left' ? 1 : -1, false, true);
/** a grid of n cells laid out on a page w wide from y down to bottom, a finger T a cell at least: as many columns as fit
 *  (mc at most: eight, ten on a phone on its side), rows following. Where they are taller than the room it shows the rows
 *  that fit, from LOT_UI.sc[name], and keeps room at its right for the scroll bar. pre: its cells' keys ('bag:'), so a
 *  pad's focus scrolls it. Returns { cols, S, rows, vis, r0, max, x0 (its left, inside w), sc (the scroller its cells
 *  press, or null) } */
function LOT_grid(name, pre, n, w, T, y, bottom, mc = 8) {
  let cols = clamp(Math.floor(w / T), 1, mc), S = clamp(Math.floor(w / cols), T, T + 2);
  const room = Math.max(T, bottom - y), rows0 = Math.ceil(n / cols);
  if (rows0 * S > room) { S = T; if (rows0 * S > room && w - cols * S < 5 && cols > 1) cols--; }   // (scrolling: a finger's cells, and room for the bar)
  const rows = Math.ceil(n / cols), vis = clamp(Math.floor(room / S), 1, rows), max = rows - vis, r0 = LOT_UI.sc[name] = clamp(LOT_UI.sc[name] || 0, 0, max);
  const G = { name, pre, n, cols, S, rows, vis, r0, max, y, x0: Math.floor((w - cols * S - (max ? 5 : 0)) / 2) };
  G.sc = max ? G : null; if (max && LOT_UI.active) LOT_UI.grids.push(G);
  return G;
}
/** a scrolling grid's bar at its right (x: the grid's right edge): where it is, how much of it shows */
function LOT_gridBar(g, G, x) {
  const y = G.y, tr = G.vis * G.S - 2, th = Math.max(10, Math.round(tr * G.vis / G.rows)), ty = y + 1 + Math.round((tr - th) * G.r0 / G.max);
  px.rect(g, x + 2, y + 1, 2, tr, '#1c1830'); px.rect(g, x + 2, ty, 2, th, '#8a7aa8'); px.dot(g, x + 2, ty, '#c8b8e8');
}
/** a press on a scrolling grid's cell (G.sc): the grid follows a dragging finger a row at a time; a press that barely
 *  moved (6 px) is a tap and does click when it lifts (LOT_release), one that moved never acts (as PRG_listPress) */
const LOT_scrollPress = (G, key, click) => (mx, my) => {
  const P = LOT_UI.press; if (!P || P.key !== key) { LOT_UI.press = { key, x0: mx, y0: my, moved: false, click, r0: G.r0, far: 0, finger: UI.mouse.finger, pid: UI.mouse.id }; return; }
  P.far = Math.max(P.far, Math.abs(mx - P.x0) + Math.abs(my - P.y0)); if (P.far > 6) { P.moved = true; if (G.name === 'ess') LOT_unpledge(); LOT_UI.sc[G.name] = clamp(Math.round(P.r0 - (my - P.y0) / G.S), 0, G.max); }
};
/** under a finger a tab, a button, a parcel and the pop-up act when the finger lifts where it pressed, not as it lands,
 *  so a flick that begins on one, in any direction, turns the page or closes the panel and presses nothing: no flick pays
 *  for a reforge or a gamble (LOT_release asks its own finger's tap too, UI_tapped, and updateUI marks a flick's press
 *  moved). Drawn after another device, the click a finger presses waits for its tap in the core (UI.tap). LOT_act(key,
 *  fn): the hot rectangle's action either way */
const LOT_lifts = () => ctlDevice() === 'touch';
const LOT_tapPress = (key, act) => (mx, my) => {
  const P = LOT_UI.press; if (!P || P.key !== key) { LOT_UI.press = { key, x0: mx, y0: my, moved: false, click: act, far: 0, finger: UI.mouse.finger, pid: UI.mouse.id }; return; }
  P.far = Math.max(P.far, Math.abs(mx - P.x0) + Math.abs(my - P.y0)); if (P.far > 6) P.moved = true;
};
const LOT_act = (key, fn) => LOT_lifts() ? { drag: LOT_tapPress(key, fn) } : { click: fn };
/** the wheel over a scrolling grid moves it a row (true: it took the wheel) */
function LOT_gridWheel(d) { const m = UI.mouse, G = (LOT_UI.gridsLast || []).find(q => q.at && LOT_in(m, ...q.at)); if (!G || !d) return false; if (G.name === 'ess') LOT_unpledge(); LOT_UI.sc[G.name] = clamp(G.r0 + Math.sign(d), 0, G.max); return true; }
/** what each shop's stack takes held upright: the title, the shopkeeper, the counter, the bag, the foot */
const LOT_NEED = {
  vendor: (T, w) => 19 + LOT_hdH('vendor', w) + T + 4 + LOT_vendA(T, w) + 6 + LOT_bagH(T, w, false) + LOT_footR(),   // (LOT_hdH: the keeper's header, 42 in English)
  smith: (T, w) => 19 + LOT_hdH('smith', w) + 66 + 3 + 18 + 3 * (T + 3) + 3 + LOT_bagH(T, w, true) + LOT_footR(),
  mystic: (T, w) => 19 + LOT_hdH('mystic', w) + 44 + 4 + 3 * (T + 3) + 3 + Math.max(LOT_bagH(T, w, true), 12 + 6 * (T + 2) + 4) + LOT_footR(),   // (the altar's lines take the bag's place)
  stash: (T, w) => 19 + 40 + 2 * UI_up() + LOT_keptX(w) + T + 3 + 5 * LOT_bagCS(T, w) + 8 + LOT_bagH(T, w, false) + LOT_footR()   // (LOT_keptX: the chest's line on a second row)
};
/** Cobb's counter held upright: three rows of stock with their prices, or the parcels and a gamble's reveal */
const LOT_vendA = (T, w) => Math.max(3 * (clamp(Math.floor((w - 8) / 6), 16, T + 2) + 12) + 6, 2 * (T + 3) + 72);
function LOT_begin(P, x, y, w, h) {
  LOT_UI.active = UI.top() === P; if (!LOT_UI.active) return;
  LOT_UI.P = P; LOT_UI.footTop = null; LOT_UI.offer = null;
  LOT_UI.targets = []; LOT_UI.nav = []; LOT_UI.tip = null; LOT_UI.panelRect = [x, y, w, h]; LOT_UI.pickSeen = false; LOT_UI.grids = []; LOT_UI.pg = false;   // (the core keeps the HUD and the panels below display only)
}
/** after a panel draws: the dragged item under the mouse, sparkles and coins, and the tooltip (drawn last, over everything) */
function LOT_end(g) {
  if (!LOT_UI.active) return;
  LOT_UI.navLast = LOT_UI.nav; LOT_UI.gridsLast = LOT_UI.grids;
  const P = LOT_UI.press, m = UI.mouse;
  if (P && P.moved && P.it) { px.blend(g, .5, 'normal', () => px.ell(g, m.x + 1, m.y + 9, 7, 2, '#05030c')); drawItemIconEx(g, P.it, m.x - 8, m.y - 10, 1); }
  for (const f of LOT_UI.fx) {
    if (f.t < 0) continue;
    if (f.kind === 'coin') { px.ell(g, f.x, f.y + 1, 2.4, 1.6, '#8a6a1a'); px.ell(g, f.x, f.y, 2.4, 1.6, '#ffd23a'); px.dot(g, f.x - 1, f.y - 1, '#fff6c0'); }
    else if (f.kind === 'text') { const a = clamp(Math.min(f.t / .08, (f.max - f.t) / .45), 0, 1); px.blend(g, a, 'normal', () => E.font.text(g, f.s, f.x, f.y, f.c, UI_tf({ align: 'center', outline: '#0c0818' }))); }   // (what a salvage gave: the normal font on a TV)
    else { const k = 1 - f.t / f.max, R = Math.round(k * 2.5); px.rect(g, f.x - R, f.y, R * 2 + 1, 1, f.c); px.rect(g, f.x, f.y - R, 1, R * 2 + 1, f.c); px.dot(g, f.x, f.y, '#ffffff'); }
  }
  // a finger's chosen item: its actions as buttons along the panel's foot, drawn over everything; the tooltip keeps above them
  if (!LOT_UI.pickSeen || ctlDevice() !== 'touch') { LOT_UI.pick = null; LOT_UI.pickAt = null; }
  const q = LOT_UI.offer;
  if (q && !LOT_UI.pick && !(P && P.moved)) {
    q.box = tipBox(g, q.lines, q.at[0], q.at[1], { avoid: q.at, border: '#ffb070' });
    // Dismiss the note on a tap. Do not buy the power or reforge the boots underneath it.
    if (q.box && LOT_lifts()) hot(...q.box, LOT_act('seal', LOT_unpledge));
  }
  const K = LOT_UI.pickAt, row = LOT_popRow();   // (at the panel's foot, in the hints' place)
  const T = LOT_UI.tip;
  if (T && T.it && !(P && P.moved)) game.r.overlay(g2 => LOT_drawTip(g2, T.it, m.x, m.y, Object.assign({ anchor: T.anchor, floor: row ? row.y - 2 : 0 }, T.o)));
  if (row) {   // (their rects take taps now, over the cells)
    const { y: by, h: bh, bw } = row, rs = [];
    let bx = row.x;
    row.labels.forEach((label, i) => { const fn = i ? K.alt : K.act; hot(bx, by, bw, bh, Object.assign({ label }, LOT_act('pop:' + label, () => { sfx('confirm', { vol: .6 }); LOT_UI.pick = null; fn(); }))); rs.push([bx, label]); bx += bw + 6; });
    game.r.overlay(g2 => { for (const [x0, label] of rs) { E.ui.box(g2, x0, by, bw, bh, { bg: '#4a3a1a', border: GOLD, shadow: false }); E.font.text(g2, label, x0 + bw / 2, UI_ty(by, bh), '#fff6d8', { align: 'center', outline: false, shadow: '#05040a' }); } });
  }
}
/** the shared per-step work of every loot panel: real-time clock, press release, keyboard, sparkles, dialogue, the doll */
/** a wheel's page step, one a gesture: a trackpad's swipe sends a wheel every frame for half a second or more, and turns
 *  one page; a mouse's notches a quarter of a second apart turn one each. -1, 0 or 1 */
function LOT_wheelStep(d) { const g = LOT_UI.wheelGap; LOT_UI.wheelGap = 0; return g == null || g >= .25 ? (d > 0 ? 1 : -1) : 0; }
function LOT_update(o = {}) {
  const now = performance.now(); LOT_UI.rdt = clamp((now - (LOT_UI.last || now)) / 1000, 0, .05); LOT_UI.last = now;
  const dt = LOT_UI.rdt, h = UI_hero();
  LOT_UI.wheelGap = (LOT_UI.wheelGap == null ? 9 : LOT_UI.wheelGap) + dt;   // (LOT_wheelStep: the time since the wheel last moved)
  LOT_release(); LOT_navUpdate(o);
  for (let i = LOT_UI.fx.length - 1; i >= 0; i--) {
    const f = LOT_UI.fx[i]; f.t += dt; if (f.t < 0) continue;
    if (f.kind === 'coin') {
      if (f.t < .22) { f.x += f.vx * dt; f.y += f.vy * dt; f.vy += 300 * dt; }
      else { const G0 = LOT_UI.goldAt || [f.x, f.y], k = Math.min(1, dt * 12); f.x = lerp(f.x, G0[0], k); f.y = lerp(f.y, G0[1], k); if (Math.hypot(f.x - G0[0], f.y - G0[1]) < 3) { LOT_UI.fx.splice(i, 1); if (Math.random() < .5) sfx('coin', { vol: .15, pitch: 1.3 + Math.random() * .4 }); continue; } }
    } else if (f.kind === 'text') f.y -= 14 * dt;
    else { f.x += f.vx * dt; f.y += f.vy * dt; f.vy += 60 * dt; f.vx *= .95; }
    if (f.t > f.max + (f.kind === 'coin' ? 1 : 0)) LOT_UI.fx.splice(i, 1);
  }
  if (LOT_UI.confirmT > 0 && (LOT_UI.confirmT -= dt) <= 0) LOT_UI.confirm = null;
  if (h) LOT_dollUpdate(h, dt);
  LOT_sayUpdate(dt);
}
/** a burst of sparkles in screen pixels (equips, reforges, reveals) */
function LOT_burst(x, y, c, n = 10) { for (let i = 0; i < n; i++) { const a = Math.random() * TAU, sp = 20 + Math.random() * 55; LOT_UI.fx.push({ kind: 'spark', x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 25, t: 0, max: .45 + Math.random() * .4, c }); } }
/** a line that floats up from a spot and fades ('+3 SCRAP  +1 DUST') */
function LOT_float(x, y, s, c = '#e8e0f8') { LOT_UI.fx.push({ kind: 'text', x, y, s, c, t: 0, max: 1.6 }); }
/** coins that pop out of a cell and fly into the gold counter */
function LOT_coins(x, y, n) { const k = Math.min(9, 2 + Math.floor(Math.log10(n + 1) * 2)); for (let i = 0; i < k; i++) LOT_UI.fx.push({ kind: 'coin', x: x + (Math.random() - .5) * 8, y: y + (Math.random() - .5) * 6, vx: (Math.random() - .5) * 70, vy: -50 - Math.random() * 50, t: -i * .035, max: .9 }); }

/* ---------- presses, drags and drops ---------- */
function LOT_pressFn(o) {
  return (mx, my) => { const P = LOT_UI.press; if (!P || P.key !== o.key) LOT_UI.press = Object.assign({ x0: mx, y0: my, moved: false, finger: UI.mouse.finger, pid: UI.mouse.id }, o); else if (!P.moved && Math.hypot(mx - P.x0, my - P.y0) > 3) P.moved = true; };
}
/** the press let go: one that stayed put clicks (a finger's only on its own tap, UI_tapped: lifted within 12 CSS px of
 *  where it landed, every move counted, so a whip that lifts before a step sees it move presses nothing, and another
 *  finger landing or lifting meanwhile takes nothing away), one that moved drops where it is */
function LOT_release() {
  const P = LOT_UI.press; if (!P || UI.mouse.down) return;
  LOT_UI.press = null;
  if (!P.moved) { if (P.click && (!P.finger || UI_tapped(P.pid))) P.click(); return; }
  const m = UI.mouse, T = LOT_UI.targets.slice().reverse().find(t => LOT_in(m, t.x, t.y, t.w, t.h)) || null;
  if (P.drop) P.drop(T);
}
/** arrows move the focus to the nearest thing that way; Enter uses it, Backspace does its second action */
function LOT_navUpdate(o = {}) {
  const inp = UI_in(), N = LOT_UI.navLast; if (!N.length) return;
  let cur = N.find(n => n.key === LOT_UI.focus);
  for (const [a, dx, dy] of [['left', -1, 0], ['right', 1, 0], ['up', 0, -1], ['down', 0, 1]]) {
    if (!inp.repeat('menu' + capId(a)) || (o.noVertical && dy)) continue;
    if (!cur || !UI.keyNav) { UI.keyNav = true; cur = cur || N.find(n => n.it) || N[0]; LOT_UI.focus = cur.key; continue; }
    // a scrolling grid's edge row (in pages): the grid moves a row and the focus goes with it
    const G = dy && LOT_UI.gridsLast.find(q => cur.key.startsWith(q.pre)), gi = G ? +cur.key.slice(G.pre.length) : -1, gr = Math.floor(gi / (G ? G.cols : 1));
    if (G && gr === (dy > 0 ? G.r0 + G.vis - 1 : G.r0) && gr + dy >= 0 && gr + dy < G.rows) { LOT_UI.sc[G.name] = G.r0 + dy; LOT_UI.focus = G.pre + Math.min(G.n - 1, gi + dy * G.cols); sfx('select', { vol: .25 }); continue; }
    const cx = cur.x + cur.w / 2, cy = cur.y + cur.h / 2; let best = null, bd = 1e9;
    for (const n of N) { if (n === cur) continue; const nx = n.x + n.w / 2 - cx, ny = n.y + n.h / 2 - cy, along = nx * dx + ny * dy; if (along <= 2) continue; const d = along + Math.abs(nx * dy - ny * dx) * 2.4; if (d < bd) { bd = d; best = n; } }
    if (best) { LOT_UI.focus = best.key; sfx('select', { vol: .25 }); }
  }
  if (UI.keyNav && cur) { if (inp.pressed('confirm') && cur.act) { inp.consumeAll(); cur.act(); } else if (inp.pressed('alt') && cur.alt) cur.alt(); }   // (□ / Backspace: the second action; ○ backs out)
}
const LOT_fits = (it, slot) => !!it && (it.slot === slot || (it.slot === 'ring' && slot === 'ring2'));
const LOT_worn = (h, it) => SLOTS.find(s => h.gear[s] === it) || null;
const LOT_shopOpen = () => ['vendor', 'smith', 'mystic'].find(id => UI.isOpen(id)) || null;

/* ---------- what items do ---------- */
function LOT_equip(h, it, slot) {
  if (!it) return; slot = slot || LOT_slotFor(h, it); if (!LOT_fits(it, slot)) return;
  equip(h, it, slot); it._new = false; SAV_changed(h);
  const at = UI.top() === UI.panels.inventory && LOT_UI.slotAt[slot]; if (at) LOT_burst(at[0], at[1], RARITY[it.rarity].color, it.rarity >= 3 ? 16 : 9);
  if (it.rarity >= 3) sfx('powerup', { vol: .35, pitch: 1.4 });
}
function LOT_unequip(h, slot, at) {
  const it = h.gear[slot]; if (!it) return;
  if (h.bag.length >= BAG_MAX) { notify(CAPS(TX('bag.full')), '#ff8a7a', 1.2); sfx('cancel', { vol: .4 }); return; }
  unequip(h, slot); sfx('pickup', { vol: .35, pitch: .8 });
  if (at !== undefined) LOT_moveBag(h, it, at); else SAV_changed(h);
}
function LOT_moveBag(h, it, j) { const i = h.bag.indexOf(it); if (i < 0) return; h.bag.splice(i, 1); h.bag.splice(Math.min(j, h.bag.length), 0, it); SAV_changed(h); sfx('select', { vol: .3 }); }
function LOT_take(h, it) {   // take an item out of the bag or off the hero
  const i = h.bag.indexOf(it); if (i >= 0) { h.bag.splice(i, 1); return true; }
  const s = LOT_worn(h, it); if (!s) return false; delete h.gear[s]; refreshPowers(h); computeStats(h); dressHero(h); return true;
}
/** drop an item at his feet (it will not be picked up again by itself: click its label) */
function LOT_dropGround(h, it) {
  if (!LOT_take(h, it)) return;
  const a = h.facing + (Math.random() - .5) * .8;
  ED.drops.push({ kind: 'item', item: it, x: h.x + Math.cos(a) * 8, y: h.y + Math.sin(a) * 8, z: 10, vx: Math.cos(a) * 45, vy: Math.sin(a) * 45, vz: 90, t: 0, rest: false, bounces: 0, noAuto: true });
  sfx('whoosh', { vol: .4 });
  SAV_changed(h); notify(CAPS(it.rarity < OPT.labels ? TXS(['bag.dropped', { name: it.name }], 'bag.dropped_hidden') : TX('bag.dropped', { name: it.name })), '#9a90b0', 1.8);
}
/** sell to the open shop: rares and better ask twice */
function LOT_sell(h, it, at, verb = 'sell') {
  if (!it) return false;
  if (it.rarity >= 2 && LOT_UI.confirm !== it.uid) { LOT_UI.confirm = it.uid; LOT_UI.confirmT = 2.5; notify(CAPS(TX(verb === 'salvage' ? 'smith.confirm' : 'vendor.confirm', { name: it.name })), '#ffd36a', 2.2); sfx('select', { vol: .5 }); return false; }
  if (!LOT_take(h, it)) return false;
  LOT_UI.confirm = null; h.gold += it.value; LOT_SHOP.buyback.unshift(it); if (LOT_SHOP.buyback.length > 12) LOT_SHOP.buyback.pop();
  SAV_changed(h); if (at) LOT_coins(at[0] + 8, at[1] + 8, it.value);
  sfx('coin', { vol: .5 }); LOT_say(LOT_shopOpen() || 'vendor', verb === 'salvage' ? 'salvage' : 'sell');
  return true;
}
/** ○ (Esc) in a loot panel backs out one layer before the panel closes: a sale or a salvage waiting to be confirmed */
function LOT_back() { if (LOT_UI.pick) { LOT_UI.pick = null; return true; } if (LOT_UI.confirm === null) return false; LOT_UI.confirm = null; LOT_UI.confirmT = 0; sfx('cancel', { vol: .4 }); return true; }
function LOT_sort(h) { h.bag.sort((a, b) => SLOTS.indexOf(a.slot) - SLOTS.indexOf(b.slot) || b.rarity - a.rarity || b.ilvl - a.ilvl || b.value - a.value); SAV_changed(h); sfx('select'); }

/* ---------- item cells (bag, slots, stock), with hover, focus, drag, drop highlights and the tooltip ---------- */
/** o: { key, target, click, alt(it), drop(T), accept(it), cmp, sel, dim, tipO, price, seam (1: the cell also owns the 1 px
 *  seam to its right and below), sc (its grid scrolls, LOT_grid: a press drags the grid, not the item) } */
function LOT_itemCell(g, x, y, S, it, o = {}) {
  const P = LOT_UI.press, dragging = !!(P && P.moved && it && P.it === it), HS = S + (o.seam || 0);
  if (LOT_UI.active && o.target) LOT_UI.targets.push(Object.assign({ x, y, w: HS, h: HS }, o.target));
  // on touch (o.verbs: its first and second action's words) a tap chooses the item first: its tooltip stays, with its
  // actions as buttons under it (LOT_end), and a second tap does the first (a finger has no hover and no right button).
  // What pressed decides (UI.mouse.finger), not the device used last: a finger's first tap after a mouse chooses too
  const pick = !!(it && o.click && o.verbs && LOT_UI.active && ctlDevice() === 'touch'), picked = pick && LOT_UI.pick === o.key;
  const click = it && o.click && o.verbs && LOT_UI.active ? () => { if (!UI.mouse.finger) return o.click(); if (LOT_UI.pick !== o.key) { LOT_UI.pick = o.key; sfx('select', { vol: .4 }); return; } LOT_UI.pick = null; o.click(); } : o.click;
  if (picked) { LOT_UI.pickAt = { x, y, S, verbs: o.verbs, act: o.click, alt: o.alt ? () => o.alt(it) : null }; LOT_UI.pickSeen = true; }
  const rc = it && o.alt ? () => o.alt(it) : null, over = LOT_hot(x, y, HS, HS, o.sc ? { drag: LOT_scrollPress(o.sc, o.key, it ? click : null), rclick: rc } : it ? { drag: LOT_pressFn({ key: o.key, it, click, drop: o.drop }), rclick: rc } : {});
  const focus = LOT_nav(o.key, x, y, S, S, { it, act: it ? o.click : null, alt: rc });
  const hov = over && !UI.keyNav, dropping = P && P.moved && P.it && hov && P.it !== it, ok = dropping && (!o.accept || o.accept(P.it));
  LOT_cell(g, x, y, S, dragging ? null : it, { hover: hov, focus: focus || picked, sel: o.sel, dim: o.dim, good: dropping && ok, bad: dropping && !ok });
  if (dragging) drawItemIconEx(g, it, x + Math.floor((S - 16) / 2), y + Math.floor((S - 16) / 2), 1, { alpha: .25, anim: false });
  if (!it) return hov;
  if (it._new && (hov || focus)) it._new = false;
  if (it._new) { const k = Math.floor(performance.now() / 250) % 2; px.rect(g, x + S - 4, y + 2, 2, 2, k ? '#fff6c0' : GOLD); }
  if (o.cmp && UI_hero() && !dragging) { const up = LOT_compare(UI_hero(), it).up; if (up > 0) { px.rect(g, x + 2, y + S - 4, 3, 1, '#4ae04a'); px.dot(g, x + 3, y + S - 5, '#8aff8a'); } else if (up < 0) { px.rect(g, x + 2, y + S - 5, 3, 1, '#e04a4a'); px.dot(g, x + 3, y + S - 4, '#ff7a6a'); } }
  if ((hov || focus || picked) && !(P && P.moved)) LOT_UI.tip = { it, anchor: [x, y, S, S], o: typeof o.tipO === 'function' ? o.tipO(it) : o.tipO || {} };
  return hov;
}
/** an item's two actions in a word each, for the touch pop-up (LOT_hints says them in full) */
function LOT_verbs(kind) {
  const shop = LOT_shopOpen();
  const V = id => CAPS(TX('bag.verb.' + id)), two = shop ? V('sell') : V('drop');
  return kind === 'worn' ? [V('take_off'), two] : kind === 'smith' ? [V('to_anvil'), V('salvage')] : kind === 'mystic' ? [V('to_altar'), null] : kind === 'stash' ? [V('store'), V('wear')] : kind === 'stashed' ? [V('take'), V('wear')] : [V('equip'), two];
}
/** a paper-doll slot: the rarity frame, or a dark silhouette of what goes there */
function LOT_slotCell(g, x, y, S, slot, h, o = {}) {
  const it = h.gear[slot]; LOT_UI.slotAt[slot] = [x + S / 2, y + S / 2];
  const hov = LOT_itemCell(g, x, y, S, it, Object.assign({ key: 'slot:' + slot, target: { kind: 'slot', slot }, accept: q => LOT_fits(q, slot) || (LOT_worn(h, q) && LOT_fits(q, slot)),
    click: () => LOT_unequip(h, slot), alt: q => LOT_itemAlt(h, q, [x, y]), drop: T => LOT_dropWorn(h, slot, T), verbs: LOT_verbs('worn'), tipO: { equipped: true, hint: LOT_hints(h, 'worn') } }, o));
  if (!it) {
    drawItemIconEx(g, LOT_ghost(slot), x + Math.floor((S - 16) / 2), y + Math.floor((S - 16) / 2), 1, { alpha: .7, anim: false });
    if (hov && !(LOT_UI.press && LOT_UI.press.moved)) LOT_hot(x, y, S, S, { tip: [{ t: SLOT_NAMES[slot], c: GOLD }, { t: TX(ctlDevice() === 'gamepad' ? 'bag.slot_empty.pad' : ctlDevice() === 'touch' ? 'bag.slot_empty.touch' : 'bag.slot_empty.mouse'), c: '#c8c0d8' }] });
  }
}
/** the bag: cols x rows cells of S pixels. mode: { kind: 'inv' | 'vendor' | 'smith' | 'mystic', sel, select(it) }. G: in
 *  pages, its grid (LOT_grid): the BAG_MAX cells flow into its columns, the rows from its first shown (r0) */
function LOT_bagGrid(g, x, y, cols, rows, S, h, mode, G = null) {
  if (LOT_UI.active) LOT_UI.targets.push({ x, y, w: cols * S, h: rows * S, kind: 'bag', i: h.bag.length });   // anywhere on the grid: the end of the bag
  const i0 = G ? G.r0 * cols : 0, n = G ? Math.min(cols * rows, BAG_MAX - i0) : cols * rows, sc = G && G.sc; if (sc) sc.at = [x, y, cols * S, rows * S];
  for (let k = 0; k < n; k++) {
    const i = i0 + k, it = h.bag[i], cx = x + (k % cols) * S, cy = y + Math.floor(k / cols) * S;
    LOT_itemCell(g, cx, cy, S - 1, it, { key: 'bag:' + i, target: { kind: 'bag', i }, cmp: true, sel: mode.sel && mode.sel === it, seam: 1, sc,
      click: () => mode.select ? mode.select(it) : LOT_equip(h, it), alt: q => LOT_itemAlt(h, q, [cx, cy], mode), drop: T => LOT_dropBag(h, it, T, mode), verbs: LOT_verbs(mode.kind), tipO: { hint: LOT_hints(h, mode.kind, !!sc) } });
  }
}
/** the second action on an item: sell (a shop is open), salvage (the smith), or drop it on the ground */
function LOT_itemAlt(h, it, at, mode = {}) {
  const shop = LOT_shopOpen();
  if (mode.kind === 'stash') return LOT_equip(h, it);   // at the stash a right-click wears it (a click stores it)
  if (mode.kind === 'smith' || shop === 'smith') return LOT_salvage(h, it, at);
  if (shop) return LOT_sell(h, it, at);
  if (UI.isOpen('stash')) return LOT_toStash(h, it);   // the bag opened over the stash: a right-click stores it
  LOT_dropGround(h, it);
}
function LOT_dropBag(h, it, T, mode) {
  if (!T) { const [px0, py0, pw, ph] = LOT_UI.panelRect, m = UI.mouse; if (mode.kind === 'inv' && !LOT_in(m, px0, py0, pw, ph)) { if (LOT_shopOpen()) LOT_sell(h, it, null); else LOT_dropGround(h, it); } return; }
  if (T.kind === 'bag') LOT_moveBag(h, it, T.i);
  else if (T.kind === 'slot') { if (LOT_fits(it, T.slot)) LOT_equip(h, it, T.slot); else { notify(CAPS(TX('bag.wrong_slot', { slot: SLOT_NAMES[it.slot] })), '#ff9a7a', 1.2); sfx('cancel', { vol: .4 }); } }
  else if (T.kind === 'sell') { if (mode.kind === 'smith') LOT_salvage(h, it, [T.x + T.w / 2, T.y + 10]); else LOT_sell(h, it, [T.x + T.w / 2, T.y + 10]); }
  else if (T.kind === 'anvil' && mode.select) mode.select(it);
  else if (T.kind === 'stash') LOT_toStash(h, it, T.tab, T.i);
  else if (T.kind === 'stashTab') LOT_toStash(h, it, T.tab);
}
function LOT_dropWorn(h, slot, T) {
  const it = h.gear[slot]; if (!it) return;
  if (!T) { const [px0, py0, pw, ph] = LOT_UI.panelRect; if (!LOT_in(UI.mouse, px0, py0, pw, ph)) LOT_dropGround(h, it); return; }
  if (T.kind === 'bag') LOT_unequip(h, slot, T.i);
  else if (T.kind === 'slot' && T.slot !== slot && LOT_fits(it, T.slot)) { const o2 = h.gear[T.slot]; h.gear[T.slot] = it; if (o2) h.gear[slot] = o2; else delete h.gear[slot]; refreshPowers(h); computeStats(h); dressHero(h); sfx('pickup', { vol: .4 }); }
  else if (T.kind === 'sell') LOT_sell(h, it, [T.x + T.w / 2, T.y + 10]);
  else if (T.kind === 'anvil' && LOT_SMITH.select) LOT_SMITH.select(it);
}
/** an action's words in a hint (bag.act.<id>): what a click, a button or a tap does to an item */
const LOT_actWord = id => TX('bag.act.' + id);
/** an item's hint lines under its tooltip: what the first and the second action do, in the words of the device in use
 *  (the mouse's click and right-click; a controller's buttons; a finger's tap and drag: none where a drag scrolls, sc) */
function LOT_hints(h, kind, sc) {
  const shop = LOT_shopOpen(), c = '#8a80a8', dev = ctlDevice(), A = LOT_actWord, one = A({ worn: 'take_off', smith: 'anvil', mystic: 'altar', stash: 'stash', stashed: 'bag' }[kind] || 'equip');
  const two = kind === 'smith' ? A('salvage') : kind === 'mystic' ? null : kind === 'stash' ? A('equip') : kind === 'stashed' ? A('wear_store') : shop ? A('sell') : kind === 'worn' ? A('drop') : A('drop_ground');
  const L = (id, action) => keyText(CAPS(TX(id, { action }))), drag = act => '  •  ' + L('bag.hint.drag', A(act));   // (keyText: a tooltip's hint is drawn as it is)
  if (dev === 'gamepad') return [{ t: L('bag.hint.pad', one), c }].concat(two ? [{ t: L('bag.hint.pad_alt', two), c }] : []);
  if (dev === 'touch') return [{ t: L('bag.hint.tap', one) + (kind === 'smith' || kind === 'mystic' || sc ? '' : drag('move')), c }];   // (the buttons under it say both actions)
  return [{ t: L('bag.hint.click', one) + (kind === 'smith' || kind === 'mystic' ? '' : drag(kind === 'stash' || kind === 'stashed' ? 'place' : 'move')), c }].concat(two ? [{ t: L('bag.hint.rclick', two), c }] : []);
}
/** a panel's footer: the mouse's words, a controller's (its buttons) or a finger's, whichever is in use; '' for none */
function LOT_foot(mouse, pad, touch) { const d = ctlDevice(); return keyText(d === 'gamepad' ? pad : d === 'touch' ? touch : mouse); }
/** gold with a coin, and where flying coins go */
function LOT_gold(g, x, y, h, align = 'left') {
  const s = fmt(h.gold), w = E.font.width(s) + 9, x0 = align === 'right' ? x - w : x;
  LOT_coin(g, x0, y + UI_px()); E.font.text(g, s, x0 + 8, y, GOLD, { outline: false, shadow: '#05040a' }); LOT_UI.goldAt = [x0 + 3, y + 3 + UI_px()];
  LOT_hot(x0, y - 1, w, UI_lh(9), { tip: [{ t: TX('bag.gold', { gold: fmt(h.gold) }), c: GOLD }, { t: TX('bag.gold_where'), c: '#c8c0d8' }] });
}

/* =============================================================================
 * THE PAPER DOLL: the hero's own look on a private rig, turning slowly on a rune circle
 * ============================================================================= */
const LOT_JOINT = { helm: 'head', amulet: 'shC', chest: 'shC', cloak: 'shC', gloves: 'handR', legs: 'kneeR', boots: 'footR', ring: 'handL', ring2: 'handL', weapon: 'tip' };
function LOT_dollRig(h) {
  const D = LOT_UI.doll || (LOT_UI.doll = { rig: null, sig: '', face: Math.PI / 2 + .5, t: 0, anim: null, spin: 0, user: 0, parts: [], ox: 0, oy: 0 });
  const sig = SLOTS.map(s => h.gear[s] ? h.gear[s].uid : 0).join(',');
  if (D.sig !== sig || D.character !== h.character) {
    const lk = heroLook(h), was = D.sig ? D.sig.split(',') : null, now = sig.split(',');
    D.rig = charRig(h, lk);
    D.character = h.character;
    D.rig.update(0, { x: 0, y: 0, z: 0, facing: D.face });
    const w = h.gear.weapon; D.smear = (w && w.look && w.look.smear) || EL(lk.el).smear;
    if (was) { const i = SLOTS.findIndex((s, k) => was[k] !== now[k]); if (i >= 0) LOT_dollReact(D, SLOTS[i], h.gear[SLOTS[i]]); }
    D.sig = sig;
  }
  return D;
}
/** gear changed: the figure shows it off (a flourish with a new weapon, a cheer for a helm, a twirl for a cloak...) */
function LOT_dollReact(D, slot, it) {
  if (!it) { D.anim = { pose: null, expr: 'wince', t: .5 }; return; }
  if (slot === 'weapon') { const staff = it.look && it.look.weapon === 'staff', a = new E.Attack(staff ? 'cast' : 'spin'); a.start(); D.anim = { atk: a, t: 1.2, expr: 'shout' }; sfx(staff ? 'charge' : 'swing', { vol: .4 }); }
  else if (slot === 'cloak') { D.spin = TAU; D.anim = { t: .7, expr: 'smile' }; sfx('whoosh', { vol: .35 }); }
  else if (slot === 'boots') { D.anim = { hop: 0, t: .5, expr: 'smile' }; D.rig.kick(-5); }
  else if (['helm', 'amulet', 'ring', 'ring2'].includes(slot)) D.anim = { pose: 'cheer', t: 1, expr: 'smile' };
  else D.anim = { pose: 'hips', t: 1.3, expr: 'smile' };
  if (UI.top() === UI.panels.inventory) D.burst = { slot, c: RARITY[it.rarity].color, n: it.rarity >= 3 ? 18 : 10 };
}
function LOT_dollUpdate(h, dt) {
  const D = LOT_dollRig(h), A = D.anim; D.t += dt;
  if (D.user > 0) D.user -= dt; else D.face = E.approachAng(D.face, Math.PI / 2 + Math.sin(D.t * .42) * 1.05, dt * 1.2);
  let turn = 0; if (D.spin > 0) { D.spin = Math.max(0, D.spin - dt * TAU / .6); turn = D.spin; }
  const st = { x: 0, y: 0, z: 0, vx: 0, vy: 0, facing: D.face + turn, pose: null, expr: null };
  if (A) {
    A.t -= dt;
    if (A.atk) { A.atk.update(dt); st.attack = A.atk.state; }
    if (A.pose) st.pose = A.pose; if (A.expr) st.expr = A.expr;
    if (A.hop !== undefined) { A.hop += dt; const u = clamp(A.hop / .45, 0, 1); st.z = Math.sin(u * Math.PI) * 5; st.air = u < .9; }
    if (A.t <= 0 && !(A.atk && A.atk.busy)) D.anim = null;
  }
  D.rig.update(dt, st);
  if (!st.attack && !turn) settleCape(D.rig, dt, .35);
  for (let i = D.parts.length - 1; i >= 0; i--) { const p = D.parts[i]; p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy -= 10 * dt; if (p.t > p.max) D.parts.splice(i, 1); }
  if (Math.random() < dt * 3) D.parts.push({ x: (Math.random() - .5) * 40, y: -Math.random() * 20, vx: (Math.random() - .5) * 3, vy: -6 - Math.random() * 6, t: 0, max: 2 + Math.random() * 2, c: '#8a7ab8', mote: true });
}
/** an offscreen canvas pair (art + outline), kept per use and resized when needed */
function LOT_canvas(key, w, h) {
  let c = LOT_UI.cv[key];
  if (!c || c.w !== w || c.h !== h) { const cv = E.mkCanvas(w, h), out = E.mkCanvas(w, h); c = LOT_UI.cv[key] = { w, h, cv, g: E.ctx2d(cv), out, og: E.ctx2d(out) }; }
  return c;
}
function LOT_dollDraw(g, x, y, w, h, hero) {
  const D = LOT_dollRig(hero), rig = D.rig, sc = clamp((h - 18) / (characterOf(hero).dollHeight || 31), 1.2, 3.3), V = LOT_UI.dollView || (LOT_UI.dollView = new E.View('portrait', 'Doll', 0, 16, 2, 1));   // (not words: a view's own label)
  V.set(0, 16, sc, 1);
  // the alcove: a dark niche, a shaft of light, a rune circle on the floor
  E.ui.box(g, x, y, w, h, { bg: ['#1c1634', '#07050c'], border: '#3a3050', shadow: false });
  const cx = x + Math.round(w / 2), fy = y + h - 12, t = performance.now() / 1000;
  px.blend(g, .1, 'add', () => { px.poly(g, [[cx - w * .18, y + 2], [cx + w * .18, y + 2], [cx + w * .36, fy], [cx - w * .36, fy]], '#8a7ab8'); px.poly(g, [[cx - w * .08, y + 2], [cx + w * .08, y + 2], [cx + w * .2, fy], [cx - w * .2, fy]], '#b8a8e8'); });
  px.ell(g, cx, fy, w * .44, 5.5, '#120e20'); px.ell(g, cx, fy - 1, w * .42, 4.5, '#1a1430');
  for (let i = 0; i < 28; i++) { const a = i / 28 * TAU + t * .35, xx = cx + Math.cos(a) * w * .38, yy = fy + Math.sin(a) * 3.9; px.dot(g, xx, yy, i % 4 === 0 ? '#6fd6cc' : i % 2 ? '#2f8f86' : '#1f5f5a'); }
  px.blend(g, .22 + .08 * Math.sin(t * 1.7), 'add', () => px.ell(g, cx, fy, w * .26, 3, '#4fe0cc'));
  px.blend(g, .55, 'normal', () => px.ell(g, cx, fy, 9 * sc / 2.6, 2.4, '#05040a'));
  for (const p of D.parts) if (p.mote) { const a = Math.min(1, p.t, p.max - p.t); if (a > 0) px.blend(g, .5 * a, 'add', () => px.dot(g, cx + p.x, fy - 20 + p.y, p.c)); }
  // the figure, drawn into its own canvas so it gets the in-game outline
  const C = LOT_canvas('doll', w, h), ox = Math.round(w / 2), oy = h - 12;
  C.g.clearRect(0, 0, w, h); rig.draw(C.g, ox, oy, V);
  C.og.clearRect(0, 0, w, h); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) C.og.drawImage(C.cv, dx, dy);
  C.og.globalCompositeOperation = 'source-in'; C.og.fillStyle = '#0c0818'; C.og.fillRect(0, 0, w, h); C.og.globalCompositeOperation = 'source-over'; C.og.drawImage(C.cv, 0, 0);
  g.drawImage(C.out, x, y);
  // the swing ribbon of a flourish, along the rig's real blade path
  const T = rig.trail, P0 = q => { const s = V.p(q[0], q[1], q[2]); return [x + ox + s[0], y + oy + s[1]]; }, sm = D.smear || LOT_STRESS_SMEAR;
  for (let i = 0; i < T.length - 1; i++) { const a = T[i], b = T[i + 1], f = 1 - b.age / .14, u = (i + 1) / T.length; px.polyDither(g, [P0(a.b), P0(a.t), P0(b.t), P0(b.b)], sm[u > .85 ? 1 : u > .5 ? 2 : 3], (.3 + .6 * u) * clamp(f, 0, 1)); }
  // a gear change: sparkles where the piece sits on the body
  if (D.burst) { const b = D.burst, j = LOT_JOINT[b.slot], w0 = j === 'tip' ? (() => { const q = rig.tip(); return [q[0] - rig.x, q[1] - rig.y, q[2] - rig.z]; })() : rig.worldOffset(rig.J[j] || rig.J.shC), s = V.p(w0[0], w0[1], w0[2]); LOT_burst(x + ox + s[0], y + oy + s[1], b.c, b.n); D.burst = null; }
  // drag to turn him around
  const over = LOT_hot(x, y, w, h, { drag: mx => { if (D.dragX !== undefined && UI.mouse.down) D.face -= (mx - D.dragX) * .045; D.dragX = mx; D.user = 3; }, tip: [{ t: TX('bag.doll.turn'), c: '#c8c0d8' }] });
  if (!UI.mouse.down) D.dragX = undefined;
  const lv = CAPS(TX('bag.level', { level: NUM(hero.level) }));
  E.font.text(g, lv, cx, y + 4, over ? '#fff6d8' : GOLD, UI_tfit(lv, w - 4, { align: 'center', outline: '#0c0818' }));   // (the normal font on a TV)
}
/** numbers as the sheet writes them, in the player's digits: one decimal (2.5), a signed whole percent (+12%, -3%, +0%) */
const LOT_n1 = v => E.lang.num(+v.toFixed(1), { minimumFractionDigits: 1, maximumFractionDigits: 1, useGrouping: false });
const LOT_sgn = v => E.lang.num((Math.round(v) || 0) / 100, { style: 'percent', maximumFractionDigits: 0, useGrouping: false, signDisplay: v >= 0 ? 'always' : 'auto' });
/** under the doll: level and experience, life, damage, armor, resistances, speeds. Tiny, three to a line; on a TV in the
 *  normal font, two to a line (three won't fit the doll's column), so one line more (the column has room under it) */
/** the readout's lines at w wide, each from its top: y2 life and damage, yA armor (beside them off a TV), y3 the
 *  resistances, y4 the critical chance and the speeds, y5 the running speed where the three won't fit a line (two: a
 *  language's longer words); h: its height. A line of numbers alone keeps the pixel font's step in any language with its
 *  digits; a line of words is taller where the letters are */
function LOT_readAt(w) {
  const K = w + ':' + UI_tv(); if (LOT_readAt.k === K) return LOT_readAt.v;
  const tv = UI_tv(), tiny = { font: 'tiny' }, xf = tv ? {} : tiny, num = E.font.covers(NUM(1234567890)) ? n => n : n => UI_lh(n), W3 = [pct(99), LOT_sgn(99), LOT_sgn(99)].map((p, i) => CAPS(TX(['bag.readout.crit', 'bag.readout.atk', 'bag.readout.run'][i], { pct: p })));
  const y2 = UI_lh(tv ? 10 : 9, xf), yA = tv ? y2 + num(10) : y2, y3 = yA + (tv ? UI_lh(10) : num(10)), y4 = y3 + num(tv ? 10 : 9), two = !tv && W3.some(q => E.font.width(q, tiny) + 2 > Math.floor(w / 3)), y5 = two ? y4 + UI_lh(9, tiny) : y4;
  LOT_readAt.k = K; return LOT_readAt.v = { y2, yA, y3, y4, y5, two, h: y5 + E.font.height(1, xf) };
}
/** what that is over the English readout's height (0 in English) */
const LOT_readG = w => LOT_readAt(w).h - (UI_tv() ? 49 : 33);
function LOT_readout(g, x, y, w, h) {
  const need = SCALE.xpNeed(h.level), tv = UI_tv(), tiny = { font: 'tiny', outline: false }, pw = LOT_power(h), io = tv ? 1 : 0;   // (io: the icons and the bar drop to the normal font's middle)
  const tf = (s, room) => UI_tfit(s, room, { outline: false }), ty = f => tv && f.font ? 1 : 0;   // (a number too wide for its place on a TV: the tiny one, in the line's middle)
  const xp = CAPS(TX('bag.readout.xp')), xf = tv ? { outline: false } : tiny;
  E.font.text(g, xp, x, y, '#b88aff', xf);
  const xl = Math.max(tv ? 14 : 12, E.font.width(xp, xf) + 2), bx = x + xl, bw = w - xl, by = y + io + UI_px(xf); px.rect(g, bx, by, bw, 5, '#0c0818'); px.rect(g, bx + 1, by + 1, Math.round((bw - 2) * clamp(h.xp / need, 0, 1)), 3, '#b88aff'); px.rect(g, bx + 1, by + 1, Math.round((bw - 2) * clamp(h.xp / need, 0, 1)), 1, '#e0c8ff');   // (UI_px: beside the letters in a taller row)
  LOT_hot(bx, by - 1, bw, 7, { tip: [{ t: TX('bag.level', { level: NUM(h.level) }), c: GOLD }, { t: TX('bag.readout.experience', { xp: fmt(h.xp), need: fmt(need) }), c: '#c8b0ff' }] });
  // life (a heart), damage (a sword), armor (a shield): a third of the line each, or on a TV life and damage, then armor
  // and the critical chance
  // (the lines' places: LOT_readAt; a number keeps its English place in its taller row, UI_nm, beside its icon)
  const at = LOT_readAt(w), third = Math.floor(w / 3), half = Math.floor(w / 2), cw2 = tv ? half : third, y2 = y + at.y2, yA = y + at.yA, lh = at.y3 - at.yA - (tv ? 1 : 2);
  const sx = x + cw2, ax = tv ? x : x + third * 2, iy = y2 + io, ia = yA + io, num = (s, nx, ny, c) => { const f = tf(s, (nx < x + cw2 ? x + cw2 - 2 : x + w) - nx); E.font.text(g, s, nx, ny + ty(f) - UI_nm(s, f), c, f); };   // (to the next stat's place or the line's end)
  E.font.text(g, '♥', x, y2 - 1 + io, '#ff5a6a', { outline: false }); num(fmt(h.maxHp), x + 8, y2, '#ffb0b0');
  px.line(g, sx, iy + 5, sx + 5, iy, '#dce8f1'); px.line(g, sx, iy + 3, sx + 2, iy + 5, '#e8b04e'); num(fmt(pw), sx + 8, y2, '#fff2c4');
  px.poly(g, [[ax, ia], [ax + 5, ia], [ax + 5, ia + 3], [ax + 2.5, ia + 5.5], [ax, ia + 3]], '#8a94a8'); px.rect(g, ax + 1, ia + 1, 2, 2, '#c8d0e0'); num(fmt(h.armor), ax + 8, yA, '#c8d0e0');
  LOT_hot(x, y2 - 1, cw2 - 2, lh, { tip: [{ t: TX('bag.readout.life', { life: fmt(Math.ceil(h.hp)), max: fmt(h.maxHp) }), c: '#ff8a8a' }, { t: TX('bag.readout.regen', { amount: LOT_n1(h.stats.lifeRegen || 0) }), c: '#c8c0d8' }] });
  LOT_hot(sx, y2 - 1, cw2 - 2, lh, { tip: [{ t: TX('bag.readout.damage', { amount: LOT_n1(pw) }), c: '#fff2c4' }, { t: TX('bag.sheet.rating.desc'), c: '#c8c0d8' }] });
  LOT_hot(ax, yA - 1, cw2 - 2, lh, { tip: [{ t: TX('bag.readout.armor', { amount: NUM(Math.round(h.armor)) }), c: '#c8d0e0' }, { t: TX('bag.readout.armor_desc'), c: '#c8c0d8' }] });
  // resistances: five chips in their element colors
  const y3 = y + at.y3, cw = Math.floor(w / 5);
  ['fire', 'frost', 'storm', 'void', 'venom'].forEach((el, i) => {
    const e = EL(el), v = Math.round(h.res[el] * 100), cx0 = x + i * cw, cy = y3 + io, f = tv ? tf(String(v), cw - 8) : tiny;
    px.rect(g, cx0, cy, 5, 5, e.dark); px.rect(g, cx0, cy, 5, 1, e.light); px.rect(g, cx0 + 1, cy + 1, 3, 3, e.color);
    E.font.text(g, String(v), cx0 + 7, y3 + ty(f) - UI_nm(String(v), f), v >= 75 ? '#ffffff' : v > 0 ? e.light : '#6a6488', f);
    LOT_hot(cx0, y3 - 1, cw - 1, at.y4 - at.y3 - (tv ? 1 : 2), { tip: [{ t: TX('bag.readout.resist', { element: e.name, pct: pct(v) }), c: e.light }, { t: TX('bag.readout.resist_cap'), c: '#c8c0d8' }] });
  });
  // the critical chance (on a TV beside the armor), the attack and running speeds
  const y4 = y + at.y4, two = tv || at.two, cs = CAPS(TX('bag.readout.crit', { pct: pct(h.critChance * 100) }));
  if (tv) num(cs, x + half, yA, '#ffd23a'); else E.font.text(g, cs, x, y4, '#ffd23a', tiny);
  num(CAPS(TX('bag.readout.atk', { pct: LOT_sgn((h.atkMul / DIFF.heroSpeed - 1) * 100) })), tv ? x : x + (two ? half : third), y4, '#e8e0f8');
  num(CAPS(TX('bag.readout.run', { pct: LOT_sgn((h.speedMul / DIFF.heroSpeed - 1) * 100) })), tv ? x + half : two ? x : x + third * 2, y + at.y5, '#8fe3ff');
}

/* ---------- the character sheet: short pages, one stat a row in the normal font ----------
 * Offense, skills, defense, resistances, fortune, every bonus his level, gear and passives add up to, and his legendary
 * powers: a page each (one longer than the panel holds is split), turned by the tab keys as the bag's tabs are (L1 R1,
 * Tab: the bag is one more page of the same ring), by the wheel, or by the arrows at the page's head (a click, a tap).
 * The line in focus (the keys, a pad, the mouse's hover, a touch) says what it means under the list. Held upright the
 * lines are drawn twice the size, so they read on a phone; on a TV the normal font reads from a sofa */
function LOT_statPages(h) {
  // a row: its name and what it means are lines (bag.sheet.<id>.name and .desc), its value a number in the player's digits
  const s = h.stats, pages = [], page = id => { const rows = []; pages.push({ name: TX('bag.sheet.page.' + id), rows }); return (t, v, d, vc = '#ffffff') => rows.push({ t, v: String(v), d, vc }); };
  const w = h.gear.weapon, el = (w && w.el) || 'phys', staff = !!(w && w.look && w.look.weapon === 'staff'), hit = heroHit(h, 1, { el, tags: staff ? ['spell'] : ['melee', 'attack'] }).amount;
  const sgn = LOT_sgn, N = id => TX('bag.sheet.' + id + '.name'), D = id => TX('bag.sheet.' + id + '.desc'), pc1 = v => E.lang.num(+v.toFixed(1) / 100, { style: 'percent', minimumFractionDigits: 1, maximumFractionDigits: 1, useGrouping: false });
  let a = page('offense');
  a(N('weapon'), w ? TX('bag.sheet.weapon.value', { damage: w.dmg ? fmt(w.dmg[0]) + '-' + fmt(w.dmg[1]) : '-', element: EL(el).name }) : TX('bag.sheet.weapon.none'), D('weapon'), EL(el).light);
  a(N(staff ? 'spell_hit' : 'weapon_hit'), NUM(Math.round(hit * .88)) + '-' + NUM(Math.round(hit * 1.12)), D('hit'));
  a(N('rating'), LOT_n1(LOT_power(h)), D('rating'), '#fff2c4');
  a(N('crit'), pc1(h.critChance * 100), D('crit'), '#ffd23a');
  a(N('crit_dmg'), 'x' + E.lang.num(+h.critMul.toFixed(2), { minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: false }), D('crit_dmg'), '#ffd23a');
  a(N('atk_speed'), sgn((h.atkMul / DIFF.heroSpeed - 1) * 100), D('atk_speed'));   // (the gear's share)
  a(N('cast_speed'), sgn((h.castMul / DIFF.heroSpeed - 1) * 100), D('cast_speed'));
  a = page('skills');
  a(N('ember'), ISO(NUM(Math.floor(h.ember)) + ' / ' + NUM(h.maxEmber)), D('ember'), '#ffb070');
  a(N('ember_regen'), LOT_n1(s.emberRegen || 0), D('ember_regen'), '#ffb070');
  a(N('cdr'), pct(s.cdr || 0), D('cdr'));
  a(N('area'), sgn(s.area || 0), D('area'));
  a(N('projectiles'), ISO('+' + NUM(Math.round(s.projectiles || 0))), D('projectiles'));
  a(N('status'), sgn((h.statusMul - 1) * 100), D('status'));
  a = page('defense');
  a(N('life'), ISO(fmt(Math.ceil(h.hp)) + ' / ' + fmt(h.maxHp)), D('life'), '#ffb0b0');
  a(N('life_regen'), LOT_n1(s.lifeRegen || 0), D('life_regen'), '#ffb0b0');
  const ref = 10 * SCALE.foeDmg(Math.max(1, h.maxDepth || 1)), red = clamp(h.armor / (h.armor + 5 * ref + 30), 0, .75);
  a(N('armor'), NUM(Math.round(h.armor)) + ' (' + ISO('-' + pct(red * 100)) + ')', D('armor'), '#c8d0e0');
  a(N('evade'), pct(Math.min(60, Math.round(s.dodge || 0))), D('evade'));
  a(N('dodges'), NUM(h.maxDodge), D('dodges'));
  a(N('potions'), NUM(h.maxPotions) + (s.potionHeal ? ' (' + sgn(s.potionHeal) + ')' : ''), s.potionHeal ? TX('bag.sheet.potions.desc_heal') : D('potions'));
  if (s.thorns) a(N('thorns'), NUM(Math.round(s.thorns)), D('thorns'));
  a = page('resistances');
  for (const e of ['fire', 'frost', 'storm', 'void', 'venom']) a(EL(e).name, pct(h.res[e] * 100), TX('bag.sheet.resist.desc', { element: EL(e).name }), EL(e).light);
  a = page('fortune');
  a(N('move_speed'), sgn((h.speedMul / DIFF.heroSpeed - 1) * 100), D('move_speed'), '#8fe3ff');
  a(N('gold_find'), sgn(s.goldFind || 0), D('gold_find'), GOLD); a(N('magic_find'), sgn(s.magicFind || 0), D('magic_find'), '#8ab4ff');
  a(N('xp_gain'), sgn(s.xpGain || 0), D('xp_gain'), '#c8b0ff'); a(N('pickup'), sgn(s.pickup || 0), D('pickup'));
  a = page('bonuses');   // every line: its name on the left, its number on the right ('+12%'), as statText writes them apart
  for (const k of Object.keys(STATS).concat(Object.keys(s).filter(k => !STATS[k]))) if (s[k]) { const [t, v] = LOT_statParts(k, Math.round(s[k] * 10) / 10); a(t, v, D('bonuses'), '#8ab4ff'); }
  if (h.powers.length) { a = page('powers'); for (const id of h.powers) { const p = powerSpec(id); if (p) a(p.name, '', LOT_powerText(p), '#ffb070'); } }
  return pages.filter(P => P.rows.length);
}
/** a stat as the BONUSES page shows it, [its name, its value]: statText's number ('+12%', '+2.5', '+12.3K') and its
 *  stat's name (STATS, a skill's for +n to a skill), made apart from the data, never read back out of statText's words */
function LOT_statParts(k, v) {
  if (k.startsWith('rank:')) { const S = REG.skills[k.slice(5)]; return [cap(S ? S.name : k.slice(5)), ISO((v < 0 ? '' : '+') + NUM(v))]; }
  const d = STATS[k]; if (!d) return [statText(k, v), ''];
  const dec = Math.abs(v) < 10 && v % 1 ? 1 : 0, n = Math.abs(v) >= 1e4 ? null : dec ? +v.toFixed(1) : Math.round(v);
  const val = d.f === 'pct' || d.f === 'pctd' ? E.lang.num((n === null ? v : n) / 100, { style: 'percent', minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: false, signDisplay: v < 0 ? 'auto' : 'always' })
    : (v < 0 ? '' : '+') + (n === null ? fmt(v) : E.lang.num(n, { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: false }));
  return [k === 'allSkills' ? TX('bag.sheet.all_skills.name') : cap(d.name), ISO(val)];   // (a signed number the code draws itself: one isolated run)
}
/** the pages as drawn: one longer than capOf(page) lines is split into pages of so many ('BONUSES 2 OF 3'; n: the lines its
 *  pages hold) */
function LOT_statSplit(pages, capOf) {
  const out = [];
  for (const P of pages) { const n = capOf(P), k = Math.ceil(P.rows.length / n); for (let i = 0; i < k; i++) out.push({ name: CAPS(k > 1 ? TX('bag.sheet.page_of', { page: P.name, n: NUM(i + 1), pages: NUM(k) }) : P.name), n, rows: P.rows.slice(i * n, i * n + n) }); }
  return out;
}
/** turn the bag panel's pages: ring (L1 R1, Tab) goes round the bag and every page of the character sheet; the arrows
 *  and the wheel go round the sheet's pages alone. gear: in pages (LOT_invPaged) the ring holds the GEAR page too, before
 *  the bag */
function LOT_statTurn(d, ring, gear) {
  if (!UI_hero()) return;
  const n = LOT_UI.statN || LOT_statSplit(LOT_statPages(UI_hero()), () => 7).length, i = LOT_UI.tab === 'bag' ? (d > 0 ? 0 : n - 1) : LOT_UI.statPage + d;
  if (gear && LOT_UI.gear) { LOT_UI.gear = false; if (d > 0) LOT_UI.tab = 'bag'; else { LOT_UI.tab = 'stats'; LOT_UI.statPage = n - 1; } }   // (GEAR's neighbours: the bag, and the sheet's last page)
  else if (gear && ((LOT_UI.tab === 'bag' && d < 0) || (LOT_UI.tab !== 'bag' && i >= n))) LOT_UI.gear = true;
  else if (ring && (i < 0 || i >= n)) LOT_UI.tab = 'bag'; else { LOT_UI.tab = 'stats'; LOT_UI.statPage = (i + n) % n; if (!/^(stat:|btn:stat)/.test(LOT_UI.focus || '')) LOT_UI.focus = 'stat:0'; }   // (the keys and a pad go on from its first line)
  sfx('select', { vol: .4 });
}
/** a line in the character sheet's text, at scale 2 where it fits in w (held upright), else 1 */
const LOT_sc = (big, w, ...ss) => big && ss.reduce((a, s) => a + E.font.width(s, { scale: 2 }), 0) <= w ? 2 : 1;
function LOT_drawStats(g, x, y, w, h, hero, T = 0, fT = false, bot = 1e9) {
  // T: a finger's arrows (a touch screen), and lines as tall as seven fit (up to a finger), so a touch finds the line it
  // means (a touch shows what it means and does nothing else); held upright the lines are drawn twice the size. fT (in
  // pages): every line a finger tall, the pages shorter. bot: the top of what stands over the sheet's foot (held upright,
  // a finger's chosen item's buttons: LOT_popRow): the lines, the pages and what the line in focus means stay as they
  // are, and that shows while all of it is over bot
  // (where the letters are taller each line is tall enough for its words, and seven may be fewer. What a line means has
  // the rows its longest needs, so none of it is ever cut. Right to left a line's name stands at the right, its value at
  // the left: rtl)
  const big = UI_tall(), rtl = E.lang.dir === 'rtl', AH = Math.max(UI_bh(14), T), all = LOT_statPages(hero), hint = LOT_foot(CAPS(TX('bag.sheet.hint.mouse')), CAPS(TX('bag.sheet.hint.pad')), CAPS(TX('bag.sheet.hint.touch')));
  const det0 = big ? 40 : 22, detOf = P0 => Math.max(det0, LOT_detRows(P0, hint, w - 16) * UI_lh(9) + (E.lang.big ? 6 : 4)), rh0 = big ? UI_bh(22, 2) + (E.lang.big ? 4 : 0) : UI_bh(T ? 15 : 16), rh = fT ? T : T ? clamp(Math.floor((h - AH - 6 - det0) / 7), rh0, Math.max(T, rh0)) : rh0;
  const capOf = P0 => clamp(Math.floor((h - AH - 6 - detOf(P0)) / rh), 3, 7), pages = LOT_statSplit(all, capOf);   // (seven lines at most: short pages)
  const n = LOT_UI.statN = pages.length, pi = LOT_UI.statPage = clamp(LOT_UI.statPage, 0, n - 1), P = pages[pi], cap = P.n;
  E.ui.box(g, x, y, w, h, { bg: ['#120e20', '#0a0812'], border: '#3a3050', shadow: false });
  LOT_hot(x, y, w, h, {});
  // the head: ◂ the page's name and its number ▸
  const AW = Math.max(16, T), sh = { outline: false, shadow: '#05040a' }, at = sc => Object.assign({ scale: sc }, sh);
  for (const [d, ax, s] of [[-1, x + 2, '◂'], [1, x + w - 2 - AW, '▸']]) {
    LOT_btn(g, ax, y + 2, AW, AH, '', () => LOT_statTurn(d), { key: d < 0 ? 'statPrev' : 'statNext', color: '#241c3a' });
    const o = at(big ? 2 : 1); E.font.text(g, s, ax + AW / 2, UI_ty(y + 2, AH, o), GOLD, Object.assign({ align: 'center' }, o));
  }
  const num = (pi + 1) + '/' + n, ns = LOT_sc(big, w - 2 * AW - 20, P.name), nw = E.font.width(P.name, { scale: ns }), nf = UI_tf({ outline: false }), cw = E.font.width(num, nf), nx = x + Math.round((w - nw - cw - 6) / 2), ny = UI_ty(y + 2, AH, at(ns));
  const nb = E.lang.big ? E.font.height(1, at(ns)) - E.font.height(1, nf) - (ns > 1 ? 3 : 0) : 7 * ns - (nf.font ? 5 : 7);   // (the number's foot on the name's)
  E.font.text(g, P.name, rtl ? nx + cw + 6 : nx, ny, GOLD, at(ns)); E.font.text(g, num, rtl ? nx : nx + nw + 6, ny + nb, '#6a6488', nf);   // (its number in the normal font on a TV)
  // the lines: the name on the left, the value on the right, the line in focus lit
  const ry0 = y + AH + 6; let det = null;
  if ((LOT_UI.focus || '').startsWith('stat:') && +LOT_UI.focus.slice(5) >= P.rows.length) LOT_UI.focus = 'stat:' + (P.rows.length - 1);   // (a shorter page: the last line)
  P.rows.forEach((r, i) => {
    const ry = ry0 + i * rh, key = 'stat:' + i, kf = LOT_nav(key, x + 2, ry, w - 4, rh), on = LOT_UI.focus === key;
    if (i % 2) px.rect(g, x + 2, ry, w - 4, rh, '#100c1c');
    if (on) { px.rect(g, x + 2, ry, w - 4, rh, kf ? '#2a2246' : '#1e1834'); px.rect(g, rtl ? x + w - 4 : x + 2, ry, 2, rh, GOLD); det = r; }
    const o = at(LOT_sc(big, w - 24, r.t, r.v)), ty = UI_ty(ry, rh, o), end = Object.assign({ align: 'right' }, o), [nx0, no] = UI_rtl(x + 8, w - 16, o);
    E.font.text(g, r.t, nx0, ty, on ? '#fff6d8' : r.v ? '#c8c0d8' : r.vc, no);
    if (r.v) E.font.text(g, r.v, rtl ? x + 8 : x + w - 8, ty, r.vc, rtl ? o : end);
  });
  // under them: what the line in focus means (or how to choose one)
  const dy = ry0 + cap * rh + 3, dh = y + h - dy - 3; px.rect(g, x + 6, dy - 2, w - 12, 1, '#3a3050');
  const text = det ? det.d : hint, c = det ? '#c8c0d8' : '#6a6488';
  if (!text) return;
  let k = big ? 2 : 1, st = UI_lh(9 * k, k), lines = E.font.wrap(text, w - 16, { scale: k });
  if (k > 1 && lines.length * st > dh) { k = 1; st = UI_lh(9); lines = E.font.wrap(text, w - 16); }
  const th = (lines.length - 1) * st + E.font.height(1, { scale: k }), ty = Math.min(dy + 2, y + h - 2 - th);   // (its last row clear of the box's foot)
  if (bot - 2 < y + h && ty + th > bot - 2) return;   // (over the buttons: all its rows as they are, 2 px over them, or none)
  const [lx, lo] = UI_rtl(x + 8, w - 16, at(k)); lines.forEach((l, i) => E.font.text(g, l, lx, ty + i * st, c, lo));
}
/** the most rows any line of the sheet's page P needs for what it means, w wide (and the hint in its place): worked out
 *  once for the words it has */
const LOT_DET = new Map();
function LOT_detRows(P, hint, w) {
  const D = P.rows.map(r => r.d).concat(hint).filter(Boolean), K = w + ':' + D.join('|'); let n = LOT_DET.get(K);
  if (n === undefined) { if (LOT_DET.size > 60) LOT_DET.clear(); LOT_DET.set(K, n = Math.max(1, ...[...new Set(D)].map(d => E.font.wrap(d, w).length))); }
  return n;
}

/* =============================================================================
 * THE INVENTORY PANEL
 * ============================================================================= */
const LOT_LEFT = ['helm', 'chest', 'gloves', 'legs', 'boots'], LOT_RIGHT = ['amulet', 'cloak', 'weapon', 'ring', 'ring2'];
/* held upright (a phone), the bag goes under the doll in eight columns, every cell, slot, tab and button a finger wide
   (44 CSS px: UI_finger), and the panel grows to hold it */
/** the bag held upright: its stack at finger T (what he wears, the doll, the tabs, the bag, the foot); a phone too short
 *  for it (a phone's browser with its bars showing), or too narrow for eight finger-wide columns, has it in pages */
const LOT_invNeed = (T, w) => 133 + 12 * T + LOT_readG(w) + (E.lang.big ? LOT_fu() + UI_lh(8, { font: 'tiny' }) - 8 + UI_lh(10) - 10 : 0);   // (where the letters are taller the foot's line and the powers' two rows take more)
const LOT_invPg = () => { const f = LOT_tallOf(LOT_invNeed); return f ? f.paged : !!LOT_wide('inventory'); };   // (on its side: LOT_wide)
/** in pages: GEAR, BAG, CHARACTER (the tabs 0, 1, 2); L1 R1 and a flick go round GEAR, the bag and the sheet's every page
 *  (LOT_statTurn's ring, with GEAR in it) */
const LOT_invPage = () => LOT_UI.gear ? 0 : LOT_UI.tab === 'bag' ? 1 : 2;
function LOT_invTurn(d, wrap, dry) {
  const n = LOT_UI.statN || 1, at = LOT_UI.gear ? 0 : LOT_UI.tab === 'bag' ? 1 : 2 + clamp(LOT_UI.statPage, 0, n - 1);
  return LOT_turn(2 + n, at, d, wrap, () => LOT_statTurn(d, true, true), dry);
}
LOT_PANELS.inventory = { title: CAPS(TX('bag.title')), w: (W, H) => LOT_wide('inventory', W, H) ? LOT_wideW(W) : Math.min(W - 8, 500), h: (W, H) => { const f = LOT_tallOf(LOT_invNeed, W, H); return Math.min(H - 8, f ? f.h : LOT_wide('inventory', W, H) ? H : 272); },
  open() { LOT_UI.focus = null; LOT_UI.press = null; LOT_UI.sc = {}; },
  close() { LOT_UI.press = null; LOT_UI.confirm = null; },
  back: () => LOT_back(),
  flicks(dir) { return LOT_invPg() && LOT_flicks(LOT_invTurn, dir); },
  update() {
    const pgd = LOT_invPg(); if (pgd) LOT_flickPage(LOT_invTurn);
    LOT_update();
    const pg = pageStep(); if (pg) { if (pgd) LOT_letGo(); LOT_statTurn(pg, true, pgd); }   // (L1 R1, Tab: the bag, then each page of the character sheet, round again; in pages GEAR too, and what is under a finger let go)
  },
  wheel(d) { if (LOT_gridWheel(d) || LOT_UI.tab !== 'stats' || (LOT_UI.gear && LOT_invPg())) return; const s = LOT_wheelStep(d), i = LOT_UI.statPage + s; if (s && i >= 0 && i < (LOT_UI.statN || 1)) LOT_statTurn(s); },   // (the wheel stops at the first and last page)
  draw(g, x, y, w, hh) {
    const h = UI_hero(); if (!h) return;
    LOT_begin(this, x, y, w, hh);
    const fit = LOT_tallOf(LOT_invNeed), wT = !fit && LOT_wide('inventory');
    if (fit && fit.paged && hh >= fit.h - 2) return LOT_invPaged(g, x, y, w, hh, h, fit.T);
    if (wT) return LOT_invPaged(g, x, y, w, hh, h, wT, true);   // (on its side, where the layout below would not hold a finger)
    const tall = !!fit && hh >= fit.h - 2, T = fit ? fit.T : clamp(UI_finger(), 22, 64), top = y + 19, pad = 7, big = hh >= 226, gap = tall ? 4 : big ? 3 : 2;
    const F = !tall && TOUCH.el && ctlDevice() === 'touch' ? clamp(UI_finger(), 0, 30) : 0, SS = tall ? T : Math.max(hh >= 256 ? 25 : big ? 22 : 20, 5 * F + 4 * gap + 63 <= hh - 11 ? F : 0), colH = 5 * SS + 4 * gap;   // (touch buttons showing: slots and cells a finger wide, where they fit)
    const dw = tall ? w - 2 * pad - 2 * SS - 8 : clamp(Math.round(w * .19), 64, 96), lx = x + pad, dx = lx + SS + 4, rx0 = dx + dw + 4;
    LOT_dollDraw(g, dx, top, dw, colH, h);
    LOT_LEFT.forEach((s, i) => LOT_slotCell(g, lx, top + i * (SS + gap), SS, s, h));
    LOT_RIGHT.forEach((s, i) => LOT_slotCell(g, rx0, top + i * (SS + gap), SS, s, h));
    LOT_readout(g, lx, top + colH + 5, rx0 + SS - lx, h);
    // the right column (under the doll, held upright): tabs, then the bag (or the character sheet)
    const cx0 = tall ? lx : rx0 + SS + 9, cw = tall ? w - 2 * pad : x + w - pad - cx0, ty = tall ? top + colH + 46 + LOT_readG(cw) : top, tw = tall ? 2 : 1;
    const th = UI_bh(tall ? T : Math.max(12, F));   // (a finger's, on a touch screen; tall enough for its words, UI_bh)
    const tb0 = CAPS(TX('bag.tab.bag')), tb1 = CAPS(TX('bag.tab.character')), tw0 = LOT_tabW(tb0, 38 * tw), tw1 = LOT_tabW(tb1, 62 * tw), tkx = cx0 + tw0 + tw1 + 4 * tw + 2;   // (each tab as wide as it was, or as its word needs)
    LOT_tabBtn(g, cx0, ty, tw0, tb0, LOT_UI.tab === 'bag', () => { LOT_UI.tab = 'bag'; }, 'bag', th);
    LOT_tabBtn(g, cx0 + tw0 + 2 * tw, ty, tw1, tb1, LOT_UI.tab === 'stats', () => { LOT_UI.tab = 'stats'; }, 'stats', th);
    const tk = LOT_foot(keyLabel('pageNext', true), keyLabel('pagePrev', true) + ' ' + keyLabel('pageNext', true), ''), tkf = UI_tfit(tk, cx0 + cw - tkx, { outline: false });   // (the tab keys: Tab, L1 R1; the normal font on a TV)
    E.font.text(g, tk, tkx, UI_ty(ty, th, tkf), '#4a4468', tkf);
    const gy = ty + th + 3, foot = y + hh - 11 - LOT_fu(), pf = Math.min(foot - LOT_footX(), LOT_UI.pick && LOT_UI.pickAt ? LOT_popTop(y, hh, F) : 1e9);   // (pf: the foot of what is under the tabs, over the footer's rows and, while a finger's chosen item shows its actions at the foot, over them: LOT_end)
    // held upright a finger's chosen item's buttons (LOT_popRow, known once its cell is drawn) stand in the hints' row,
    // beside the powers and under the sheet's foot: the list keeps left of them and may reach their foot; the sheet keeps
    // its lines and pages, and what the line in focus means shows over the buttons where it all fits, else waits for them
    if (LOT_UI.tab === 'bag') {
      const cols = tall ? 8 : 10, rows = tall ? 5 : 4, CS = tall ? clamp(Math.floor(cw / cols), 16, T + 2) : Math.max(clamp(Math.floor(cw / cols), 16, 26), Math.min(F, Math.floor(cw / cols))), gx = cx0 + Math.floor((cw - CS * cols) / 2);
      LOT_bagGrid(g, gx, gy, cols, rows, CS, h, { kind: 'inv' });
      const by = gy + rows * CS + 4;
      const so = CAPS(TX('bag.sort')), sw = LOT_btnW(so, tall ? 76 : F ? 48 : 38), sh = UI_bh(tall ? T : Math.max(12, F));   // (SORT a finger's size on a touch screen)
      LOT_gold(g, gx, by + 2, h);
      E.font.text(g, ISO(NUM(h.bag.length) + ' / ' + NUM(BAG_MAX)), gx + cols * CS - sw - 6, by + 2, h.bag.length >= BAG_MAX ? '#ff8a7a' : '#9a90b0', { align: 'right', outline: false });
      LOT_btn(g, gx + cols * CS - sw, by, sw, sh, so, () => LOT_sort(h), { key: 'sort' });
      const row = tall && LOT_popRow(); LOT_powers(g, gx, by + sh + 5, cols * CS, row ? y + hh - 3 : pf, h, row || null);
    } else { const row = tall && LOT_popRow(); LOT_drawStats(g, cx0, gy, cw, pf - gy - 2, h, tall ? T : F, !tall && F > 0, row ? row.y : 1e9); }   // (a touch screen on its side: every line a finger tall, the pages shorter)
    LOT_invFoot(g, x, w, foot, false);
    LOT_end(g);
  } };
/** the powers he wears, from py down to foot, pw wide (a line on what they are while he has none). pop: the row of a
 *  finger's chosen item's buttons where it stands beside the list (LOT_popRow: held upright, in the hints' row at the
 *  foot): a row of the list that meets it ends before it, a name's shadow a pixel clear of it. A name too wide for its
 *  row (as English has it) takes rows of its own, whole words in the normal font, else in the tiny one (the heading's:
 *  one row where it holds it), else broken where it must; never cut, never past the foot. A name with no row left is
 *  the character sheet's (its POWERS page), as are the rest; one too long for the rows left gives the next a try. The
 *  heading shows with a name under it, or not at all */
function LOT_powers(g, gx, py, pw, foot, h, pop) {
  // (right to left the list runs from its right edge: laid out as if from the left, the buttons' row turned round with it,
  // then each name and its dot drawn on the other side: say, from)
  const rtl = E.lang.dir === 'rtl', from = (x, w) => rtl ? 2 * gx + pw - x - w : x, say = (s, x, y, c, o) => E.font.text(g, s, rtl && !o.wrap ? 2 * gx + pw - x : from(x, o.wrap || 0), y, c, rtl && !o.wrap ? Object.assign({ align: 'right' }, o) : o);
  if (pop && rtl) pop = Object.assign({}, pop, { x: 2 * gx + pw - pop.x - pop.w });
  const edge = (y0, y1, e) => pop && y0 < pop.y + pop.h && y1 > pop.y ? Math.min(e, pop.x - 2) : e;   // (where the words of a row from y0 to y1 end at most: e, or short of the buttons, a name's shadow a pixel clear of them)
  const to = E.lang.big ? 0 : 1, ink = o => E.font.height(1, o) + (o.font ? to : 0);   // (a tiny row a pixel down in a normal one, its capitals in their middle; its height)
  // s in o from x, y: its rows, as wide as the edge of every row they span lets them (one where it fits): { R, w, lh,
  // bot, whole (no word broken) }
  const lay = (s, o, x, y, e) => {
    const lh = E.font.lineHeight(o), at = w => E.font.width(s, o) <= w ? [s] : E.font.wrap(s, w, o);
    let w = edge(y, y + ink(o), e) - x, R = at(w); const w2 = edge(y, y + (R.length - 1) * lh + ink(o), e) - x; if (w2 < w) { w = w2; R = at(w); }
    return { R, w, lh, bot: y + (R.length - 1) * lh + ink(o), whole: s.split(' ').every(t => E.font.width(t, o) <= w) };
  };
  if (!h.powers.length && py < foot - UI_lh(8)) {   // (its row clear of the footer's: UI_lh)   // (what they are, where all of it fits above the foot's line: else the heading alone)
    const s = TX('bag.powers.what'), t = CAPS(TX('bag.powers.none')), tf = UI_tfit(t, edge(py, py + UI_lh(9), gx + pw) - gx, { outline: false }), H = lay(t, tf, gx, py, gx + pw);
    if (H.R.length < 2 || H.bot <= foot) {
      say(t, gx, py, '#6a6488', H.R.length > 1 ? Object.assign({ wrap: H.w }, tf) : tf);
      const sy = H.bot - ink(tf) + UI_lh(9), L = lay(s, { outline: false }, gx, sy, gx + pw);
      if (sy + UI_lh(7) - UI_lh(9) + UI_lh(9) * L.R.length <= foot) say(s, gx, sy, '#4a4468', { outline: false, wrap: L.w });
    }
  }
  if (!h.powers.length || py >= foot - UI_lh(8)) return;
  const so = { outline: false, shadow: '#05040a' }, tiny = Object.assign({ font: 'tiny' }, so), eN = gx + pw - 4;   // (eN: a name and the gap after it end at the list's edge)
  const lp = CAPS(TX('bag.powers.title')), lf = UI_tfit(lp, edge(py, py + UI_lh(9), gx + pw) - gx, { outline: false }), H = lay(lp, lf, gx, py, gx + pw);   // (the normal font on a TV)
  // where power p's name goes from x, y: { x, y, o (its font), L (its rows, where it takes more than one), tw (its width
  // with its dot and the gap after it) }, or null: no room for it there
  const place = (p, x, y) => {
    const wN = E.font.width(p.name, so); if (y + ink(so) > foot) return null;   // (a row of the list where it has one)
    if (x + 6 + wN <= edge(y, y + ink(so), eN)) return { x, y, o: so, L: null, tw: wN + 10 };
    if (x > gx) return null;   // (else on a row of its own)
    for (const [o, whole] of [[so, true], [tiny, true], [so, false], [tiny, false]]) {
      const L = lay(p.name, o, x + 6, y, eN); if ((whole && !L.whole) || L.bot > foot) continue;
      return { x, y, o, L: L.R.length > 1 ? L : null, tw: (L.R.length > 1 ? L.w : E.font.width(p.name, o)) + 10 };
    }
    return null;
  };
  const at = []; let x = gx, y = H.bot - ink(lf) + UI_lh(lf.font ? 8 : 10, lf);
  for (const p of h.powers.map(powerSpec).filter(Boolean)) {
    const q = place(p, x, y) || (x > gx && place(p, gx, y + UI_lh(10)));   // (on this row, or the next)
    if (!q) { if ((x > gx ? y + UI_lh(10) : y) + ink(so) > foot) break; continue; }   // (no row left: the list ends, as English always had it; a row too short for it: the next name tries)
    at.push([p, q]); if (q.L) { x = gx; y = q.L.bot - ink(q.o) + UI_lh(10); } else { x = q.x + q.tw + 4; y = q.y; }   // (the next name after it, or under its last row)
  }
  if (!at.length || (H.R.length > 1 && H.bot > foot)) return;
  say(lp, gx, py, '#9a90b0', H.R.length > 1 ? Object.assign({ wrap: H.w }, lf) : lf);
  for (const [p, { x, y, o, L, tw }] of at) {
    const hh = L ? L.bot - y + 1 : UI_lh(10), hw = Math.min(tw, edge(y - 1, y - 1 + hh, 1e9) + 2 - x), dx = from(x, 3), over = LOT_hot(from(x, hw), y - 1, hw, hh, { tip: [{ t: p.name, c: '#ffb070' }, { t: LOT_powerText(p), c: '#ff9a4a' }] });   // (its target short of the buttons too)
    px.rect(g, dx, y + 2 + UI_mid(), 3, 3, '#ff8a2a'); px.dot(g, dx + 1, y + 2 + UI_mid(), '#fff0a0');
    say(p.name, x + 6, y + (o.font ? to : 0), over ? '#fff0c8' : '#ffb070', L ? Object.assign({ wrap: L.w }, o) : o);
  }
}
/** the bag panel's footer: what each device does (pg: in pages, where a flick turns the page and a drag scrolls) */
function LOT_invFoot(g, x, w, foot, pg) {
  const shop = LOT_shopOpen();
  const name = shop && LOT_npcName(shop), F = (...a) => CAPS(TXS(...a));   // (a footer is its hints, a line each, joined as segments: LOT_footTV drops the last that won't fit)
  const fs = LOT_footTV(shop ? LOT_foot(F(['bag.foot.sell_to.mouse', { name }]), F(['bag.foot.sell_to.pad', { name }], 'bag.foot.back'), pg ? F('bag.foot.tap_sell', 'bag.foot.swipe') : F('bag.foot.tap_sell', ['bag.foot.drag_sell.touch', { name }]))
    : LOT_foot(F('bag.foot.equip.mouse', 'bag.foot.move.mouse', 'bag.foot.drop.mouse', 'bag.foot.close.mouse'), F('bag.foot.equip.pad', 'bag.foot.drop.pad', 'bag.foot.tabs', 'bag.foot.skills.pad', 'bag.foot.back'), pg ? F('bag.foot.tap_item', 'bag.foot.swipe') : F('bag.foot.tap_item', 'bag.foot.move.touch')), w - 14), ff = UI_tfit(fs, w - 14, { align: 'center', outline: false });   // (the normal font on a TV)
  LOT_footRows(g, x, w, foot, fs, ff, ff.font ? 2 : 1);
}
/** the bag held upright on a short or narrow phone, in three pages under finger-tall tabs. GEAR: the doll between what he
 *  wears, his numbers under it and his powers where they fit; BAG: the bag in as many finger-wide columns as fit (it
 *  scrolls where it is taller than the page), the gold and SORT; CHARACTER: the sheet, every line a finger tall. wide:
 *  a phone on its side (LOT_wide), the tabs down the rail: GEAR has what he wears in two rows of five over his numbers and
 *  powers, the doll beside them; BAG has ten columns, the gold, the count and SORT on the rail under the tabs (under the
 *  grid where the rail has no room: LOT_railAt) */
function LOT_invPaged(g, x, y, w, hh, h, T, wide = false) {
  LOT_UI.pg = true; const pad = 7, cx0 = x + pad, RL = wide && LOT_railAt(x, y, w, hh, T, 3, 27 + T), cw = wide ? RL.x - x - 13 : w - 2 * pad, foot = y + hh - 11 - LOT_fu(), bot = y + hh - LOT_footR(), pi = LOT_invPage(), y0 = wide ? y + 20 : y + 23 + T;
  const R = LOT_tabs(g, x, y, w, T, RL, ['bag.tab.gear', 'bag.tab.bag', 'bag.tab.character'].map(id => CAPS(TX(id))), pi, i => { LOT_UI.gear = !i; if (i) LOT_UI.tab = i === 1 ? 'bag' : 'stats'; }, ['gear', 'bag', 'stats']);
  if (pi === 0 && wide) {
    const gw = 5 * T + 12;
    LOT_LEFT.concat(LOT_RIGHT).forEach((s, i) => LOT_slotCell(g, cx0 + (i % 5) * (T + 3), y0 + Math.floor(i / 5) * (T + 3), T, s, h));
    LOT_readout(g, cx0, y0 + 2 * T + 8, gw, h);
    LOT_powers(g, cx0, y0 + 2 * T + 46 + LOT_readG(gw), gw, bot, h);
    LOT_dollDraw(g, cx0 + gw + 8, y0, cw - gw - 8, bot - y0, h);
  } else if (pi === 0) {   // (the slots' gaps take what the page has spare, up to 12 px)
    const gap = clamp(Math.floor((bot - y0 - 5 * T - 38 - LOT_readG(cw)) / 4), 1, 12), colH = 5 * T + 4 * gap, dx = cx0 + T + 4, dw = cw - 2 * T - 8, rx0 = dx + dw + 4;
    LOT_dollDraw(g, dx, y0, dw, colH, h);
    LOT_LEFT.forEach((s, i) => LOT_slotCell(g, cx0, y0 + i * (T + gap), T, s, h));
    LOT_RIGHT.forEach((s, i) => LOT_slotCell(g, rx0, y0 + i * (T + gap), T, s, h));
    LOT_readout(g, cx0, y0 + colH + 5, cw, h);
    LOT_powers(g, cx0, y0 + colH + 43 + LOT_readG(cw), cw, bot, h);
  } else if (pi === 1) {
    const side = wide && RL.ex, G = LOT_grid('bag:inv', 'bag:', BAG_MAX, cw, T, y0, side ? bot : bot - T - 4, wide ? 10 : 8), gx = cx0 + G.x0, gw = G.cols * G.S, by = y0 + G.vis * G.S + 4, sw = LOT_btnW(CAPS(TX('bag.sort')), 76), nc = h.bag.length >= BAG_MAX ? '#ff8a7a' : '#9a90b0';
    LOT_bagGrid(g, gx, y0, G.cols, G.vis, G.S, h, { kind: 'inv' }, G); if (G.max) LOT_gridBar(g, G, gx + gw);
    if (side) {   // (the gold, the count and SORT down the rail, under the tabs, where they fit: else under the bag, as upright)
      const [rx, ry] = R[2], sy = ry + T + 6, cy = sy + UI_lh(10);   // (a row's step each, grown where the letters are taller)
      LOT_gold(g, rx, sy, h); E.font.text(g, ISO(NUM(h.bag.length) + ' / ' + NUM(BAG_MAX)), rx, cy, nc, { outline: false });
      LOT_btn(g, rx, cy + UI_lh(11), RL.RW, T, CAPS(TX('bag.sort')), () => LOT_sort(h), { key: 'sort' });
    } else {
      LOT_gold(g, gx, by + 2, h);
      E.font.text(g, ISO(NUM(h.bag.length) + ' / ' + NUM(BAG_MAX)), gx + gw - sw - 6, by + 2, nc, { align: 'right', outline: false });
      LOT_btn(g, gx + gw - sw, by, sw, T, CAPS(TX('bag.sort')), () => LOT_sort(h), { key: 'sort' });
    }
  } else LOT_drawStats(g, cx0, y0, cw, foot - LOT_footX() - y0 - 2, h, T, true);
  LOT_invFoot(g, x, w, foot, true);
  LOT_end(g);
}

/* =============================================================================
 * THE SHOPKEEPERS: portraits that talk, lines of dialogue, and prices
 * ============================================================================= */
const LOT_NPC = {
  vendor: { name: CAPS(TX('town.cobb.name')), title: TX('vendor.keeper'), bg: '#2a2014', border: '#c8a060',   // (the keepers' names as the town spells them: shown where a shop opens without its keeper)
    rig: { build: 'bulky', weapon: null, outfit: 'coat', sleeves: 'long', hat: { style: 'cap', color: '#6a4a2a' }, colors: { skin: '#e8b890', hair: '#8a8078', cloth: '#b89a5a', coat: '#6a3a2a', pants: '#3a3028', boot: '#4a3020', belt: '#c8a040', trim: '#e8c860' } } },
  smith: { name: CAPS(TX('town.harrow.name')), title: TX('smith.keeper'), bg: '#2a1810', border: '#ff9a4a',
    rig: { build: 'bulky', weapon: null, outfit: 'tunic', sleeves: 'none', hair: 'short', colors: { skin: '#c88a64', hair: '#2a1a14', cloth: '#5a3a2a', pants: '#2a2428', boot: '#2a1c14', belt: '#8a6a3a', trim: '#3a2418' } } },
  mystic: { name: CAPS(TX('town.seren.name')), title: TX('mystic.keeper'), bg: '#1c1430', border: '#b070ff',
    rig: { build: 'heroic', weapon: null, outfit: 'robe', sleeves: 'long', hair: 'long', face: { eyes: 'big' }, colors: { skin: '#f0d0c0', hair: '#e8e0f8', cloth: '#4a2a7a', pants: '#2a1a4a', boot: '#2a1a3a', belt: '#c890ff', trim: '#e8c8ff', iris: '#8a4ae0' } } }
};
/* what each keeper says, by moment: how many lines it has (<svc>.say.<moment>_1, _2...: 42-inventory.lines.json) */
const LOT_LINES = {
  vendor: { greet: 4, buy: 3, sell: 3, buyback: 1, gamble: 3, lucky: 2, poor: 2, full: 1 },
  smith: { press: 1, bind: 1, set: 1, nocore: 1, greet: 3, reforge: 3, temper: 2, salvage: 3, essence: 2, unique: 1, max: 1, poor: 1, pick: 1, mats: 2 },
  mystic: { greet: 3, enchant: 2, chosen: 2, transmute: 2, respec: 2, confirm: 1, unique: 1, poor: 1, pick: 1, mats: 2, nocore: 1, imprint: 2, noess: 1, rare: 1 }
};
/* the balloon types whole letters (E.lang.pieces), at the English line's pace: 45 a second of the original's letters */
const LOT_SAY = { svc: null, id: '', text: '', n: 0, rate: 45, t: 0 };
const LOT_SAYID = { vendor: (k, i) => 'vendor.say.' + k + '_' + i, smith: (k, i) => 'smith.say.' + k + '_' + i, mystic: (k, i) => 'mystic.say.' + k + '_' + i };
function LOT_say(svc, kind) {
  const n0 = LOT_LINES[svc] && LOT_LINES[svc][kind]; if (!n0) return;
  const L0 = Array.from({ length: n0 }, (_, i) => LOT_SAYID[svc](kind, i + 1)); let id = rnd.pick(L0); if (L0.length > 1 && id === LOT_SAY.id) id = rnd.pick(L0);
  const text = TX(id), n = E.lang.letters(text);
  Object.assign(LOT_SAY, { svc, id, text, n, rate: 45 * n / (E.lang.sourceLength(text) || n || 1), t: 0 });
}
const LOT_typed = () => Math.floor(LOT_SAY.t * LOT_SAY.rate);
function LOT_sayUpdate(dt) { LOT_SAY.t += dt; for (const k in LOT_NPC) { const r = LOT_NPC[k]._rig; if (r) r.update(dt, { x: 0, y: 0, facing: Math.PI / 2, expr: LOT_SAY.svc === k && LOT_typed() >= LOT_SAY.n ? 'smile' : null }); } }
const LOT_npcOf = svc => { const d = UI.data(svc); return d && d.npc ? d.npc : null; };
function LOT_npcName(svc) { const n = LOT_npcOf(svc); return (n && n.S && n.S.name) || LOT_NPC[svc].name; }
function LOT_npcRig(svc) { const n = LOT_npcOf(svc); if (n && n.rig) return n.rig; const D = LOT_NPC[svc]; if (!D._rig) { D._rig = new E.Humanoid(Object.assign({}, D.rig, { colors: Object.assign({}, D.rig.colors) })); D._rig.update(0, { x: 0, y: 0, facing: Math.PI / 2 }); } return D._rig; }
/** the shopkeeper's balloon at lw wide (his header's width): its rows, their step, its height, and the header's height
 *  hd: 42 in English (the portrait, the name, a balloon of up to three rows), taller where its rows need it (a longer
 *  language's fourth row; where the letters are taller, three taller rows' room at least, so what is under it stays put
 *  as he talks) */
function LOT_balloon(svc, lw) {
  const bw = lw - 41, text = LOT_SAY.svc === svc ? LOT_SAY.text : '', lines = E.font.wrap(text, bw - 8), lh = UI_lh(9), bh = Math.max(20, Math.max(lines.length, E.lang.big ? 3 : 0) * lh + 5);
  return { text, lines, lh, bh, hd: Math.max(42, 10 + UI_up() + bh) };
}
const LOT_hdH = (svc, lw) => LOT_balloon(svc, lw).hd;
/** the shopkeeper's portrait, name and a speech balloon that types its line (the mouth moves while it types) */
function LOT_npcHeader(g, x, y, w, svc) {
  const D = LOT_NPC[svc], n = LOT_npcOf(svc), rig = LOT_npcRig(svc), name = LOT_npcName(svc), title = (n && n.S && n.S.title) || D.title, PS = 34;
  const typing = LOT_SAY.svc === svc && LOT_typed() < LOT_SAY.n; rig._talk = typing;
  rig.drawPortrait(g, x + 2, y + 2, PS, { zoom: 2.3, turn: .45, bg: D.bg, border: D.border });
  const nx = x + PS + 9; E.font.text(g, name, nx, y, GOLD, { outline: false, shadow: '#05040a' });
  const tt = CAPS(title || ''), tf = UI_tfit(tt, x + w - nx - E.font.width(name) - 5, { outline: false }); E.font.text(g, tt, nx + E.font.width(name) + 5, y + (tf.font && !E.lang.big ? 2 : 0), '#9a90b0', tf);   // (the normal font on a TV)
  const bx = nx - 2, by = y + 9 + UI_up(), bw = x + w - bx, { text, lines, lh, bh } = LOT_balloon(svc, w);   // (every row of the line: the header grows for a fourth, LOT_balloon)
  E.ui.box(g, bx, by, bw, bh, { bg: ['#f4ecdc', '#d8ccb4'], border: '#3a2a3a', shadow: false });
  px.poly(g, [[bx + 1, by + 5], [bx - 4, by + 8], [bx + 1, by + 11]], '#3a2a3a'); px.poly(g, [[bx + 2, by + 6], [bx - 1, by + 8], [bx + 2, by + 10]], '#ece2d0');
  let left = LOT_typed();
  lines.forEach((l, i) => { const P = E.lang.pieces(l, 'grapheme'), s = P.slice(0, Math.max(0, left)).join(''); left -= P.length + 1; const [rx, ro] = UI_rtl(bx + 4, bw - 8, { outline: false }); if (s) E.font.text(g, s, rx, by + 3 + i * lh, '#2a1a2a', ro); });   // (right to left from the balloon's right edge)
  if (!typing && text && Math.floor(performance.now() / 400) % 2) px.rect(g, bx + bw - 7, by + bh - 5, 3, 2, '#6a5a6a');
}
/* prices follow the items' own value curve (itemValue), so no service turns a profit when the result is sold:
   tempering always costs more than the sell value it adds, and a gamble costs more than a gamble is worth on average
   (about 4x a common's value: 43% common, 35% magic, 17% rare, 5% legendary or unique) */
const LOT_COST = {
  buy: it => Math.round(it.value * 4),
  reforge: it => Math.round(it.value * 1.5 + 25 * SCALE.gold(it.ilvl)),
  temper: (it, to) => Math.round(Math.max((to - it.ilvl) * (8 + it.value * .12) * Math.sqrt(SCALE.gold(to)), (itemValue(to, it.rarity) - it.value) * 1.1)),
  enchant: it => Math.round((20 * SCALE.gold(it.ilvl) + it.value * .6) * (1 + (it.enchants || 0) * .35)),
  transmute: it => Math.round(it.rarity === 0 ? 10 + it.value * 3 : 60 * SCALE.gold(it.ilvl) + it.value * 4),
  gamble: (slot, d) => Math.round((slot === 'weapon' ? 9 : slot === 'amulet' ? 8 : slot === 'ring' ? 7 : 6) * itemValue(d, 0)),
  respec: h => Math.round(15 * h.level * (1 + h.level * .08))
};
for (const k in LOT_COST) { const f = LOT_COST[k]; LOT_COST[k] = (...a) => { const v = f(...a); return TUNE.prices === 1 ? v : Math.round(v * TUNE.prices); }; }   // (Tuning's Shop prices)
/** pay or complain: true if the gold was taken */
/** something of a shopkeeper's is his: bought, mended, changed. It is handed to him as the panel shuts (56b-town-life.js, 1) */
const LOT_served = (h, svc, it) => BUS.emit('served' /* not words */, { h, svc, it });
function LOT_pay(h, n, svc) { if (h.gold < n) { LOT_say(svc, 'poor'); sfx('cancel', { vol: .5 }); return false; } h.gold -= n; return true; }

/* =============================================================================
 * MATERIALS: salvage breaks items into them and crafting spends them with the gold, so salvaging is not selling.
 * They live in the stash (h.stash.mats, saved with it); a legendary's power comes out as an ESSENCE (h.stash.ess)
 * that Seren can imprint on another item of a slot it fits (Diablo IV's aspects). Yields grow a step every 20 item
 * levels, so deep salvage keeps up with deep crafting.
 * ============================================================================= */
const LOT_MATS = {
  scrap: { name: TX('stash.mat.scrap.name'), color: '#b8bcc8', desc: TX('stash.mat.scrap.desc') },
  dust: { name: TX('stash.mat.dust.name'), color: '#8ab4ff', desc: TX('stash.mat.dust.desc') },
  core: { name: TX('stash.mat.core.name'), color: '#ff9a3a', desc: TX('stash.mat.core.desc') }
};
const LOT_MAT_IDS = ['scrap', 'dust', 'core'];
/** what crafting costs besides gold */
const LOT_MATCOST = {
  reforge: it => ({ scrap: 1 + it.rarity, dust: it.rarity }),
  temper: (it, to) => ({ scrap: clamp(Math.ceil((to - it.ilvl) / 2), 1, 24) }),
  enchant: it => ({ dust: 1 + (it.enchants || 0) }),
  transmute: it => ({ dust: it.rarity === 0 ? 1 : 3 }),
  imprint: () => ({ core: 2 })
};
LOT_COST.imprint = it => Math.round(40 * SCALE.gold(it.ilvl) + it.value * 2);
/** what an item breaks into: { scrap, dust, core, ess (a power id or null) } */
function LOT_yield(it) {
  const k = 1 + Math.floor((it.ilvl || 1) / 20), r = it.rarity, pw = powerSpec(it.power);
  return { scrap: [1, 2, 2, 3, 3][r] * k, dust: [0, 1, 2, 3, 3][r] * k, core: r === 3 ? 1 + (it.ilvl >= 40 ? 1 : 0) : r === 4 ? 2 : 0,
    ess: pw && (r === 3 || (r === 4 && pw.slots && pw.slots.length)) ? pw.id : null };   // (a unique-only power stays with its unique)
}
const LOT_yieldText = y => CAPS(LOT_MAT_IDS.filter(k => y[k]).map(k => TX('stash.mat.' + k + '.gain', { count: y[k], gain: '+' + E.lang.num(y[k]) })).concat(y.ess ? [TX('stash.mat.essence_gain')] : []).join('  '));
/** a material's 7 px icon: stacked ingots, a glittering heap of dust, a faceted core that glows */
function LOT_matIcon(g, id, x, y) {
  if (id === 'ess') { const t = E.tones('#ffb070'); px.blend(g, .4, 'add', () => px.disc(g, x + 3.5, y + 4, 3.5, '#ff8a2a')); px.disc(g, x + 3.5, y + 4.5, 2.4, t.sh); px.disc(g, x + 3.2, y + 4, 1.6, t.base); px.dot(g, x + 3, y + 3, t.hi); px.dot(g, x + 5, y + 1, t.lt); px.dot(g, x + 4, y, t.hi); return; }
  const t = E.tones(LOT_MATS[id].color);
  if (id === 'scrap') { px.rect(g, x, y + 4, 7, 3, t.deep); px.rect(g, x + 1, y + 4, 5, 1, t.lt); px.rect(g, x + 1, y + 5, 5, 1, t.sh); px.rect(g, x + 1, y + 1, 5, 3, t.deep); px.rect(g, x + 2, y + 1, 3, 1, t.hi); px.rect(g, x + 2, y + 2, 3, 1, t.base); }
  else if (id === 'dust') { px.ell(g, x + 3.5, y + 5.2, 3.5, 1.9, t.deep); px.ell(g, x + 3.5, y + 4.6, 2.8, 1.6, t.sh); px.ell(g, x + 3.2, y + 4.2, 1.8, 1.1, t.base); const k = Math.floor(performance.now() / 300) % 3; px.dot(g, x + [2, 4, 5][k], y + [3, 2, 4][k], t.hi); px.dot(g, x + 3, y + 1, t.lt); }
  else { px.blend(g, .35, 'add', () => px.disc(g, x + 3.5, y + 3.5, 4, t.base)); px.poly(g, [[x + 3.5, y], [x + 7, y + 3.5], [x + 3.5, y + 7], [x, y + 3.5]], t.deep); px.poly(g, [[x + 3.5, y + 1], [x + 6, y + 3.5], [x + 3.5, y + 6], [x + 1, y + 3.5]], t.base); px.rect(g, x + 2, y + 3, 2, 1, t.hi); px.dot(g, x + 3, y + 2, '#ffffff'); }
}
/** how many essences he holds */
const LOT_essN = h => Object.values(LOT_stash(h).ess).reduce((a, n) => a + n, 0);
/** the materials in a row (icon, count), each with its tooltip; align 'right' ends the row at x. Returns its width */
function LOT_matsRow(g, x, y, h, align = 'left') {
  const S = LOT_stash(h), items = LOT_MAT_IDS.map(k => [k, S.mats[k] || 0]).concat([['ess', LOT_essN(h)]]), f = UI_tv() || UI_tall() ? { outline: false } : { font: 'tiny', outline: false };   // (the counts in the normal font on a TV and held upright)
  const ws = items.map(([, n]) => 9 + E.font.width(fmt(n), f) + 4), W0 = ws.reduce((a, b) => a + b, 0);
  let xx = align === 'right' ? x - W0 : x;
  items.forEach(([k, n], i) => {
    LOT_matIcon(g, k, xx, y - 1 + UI_px(f)); E.font.text(g, fmt(n), xx + 9, y - (f.font ? 0 : 1), n ? '#e8e0f8' : '#5a5478', f);
    const tip = k === 'ess' ? [{ t: TX('stash.essences') + '  ' + NUM(n), c: '#ffb070' }, { t: TX('stash.essences_desc'), c: '#c8c0d8' }].concat(Object.entries(S.ess).filter(([, c]) => c > 0).slice(0, 8).map(([id, c]) => ({ t: (powerSpec(id) ? powerSpec(id).name : id) + (c > 1 ? '  x' + NUM(c) : ''), c: '#ff9a4a' })))
      : [{ t: LOT_MATS[k].name + '  ' + fmt(n), c: LOT_MATS[k].color }, { t: LOT_MATS[k].desc, c: '#c8c0d8' }];
    LOT_hot(xx - 1, y - 2, ws[i], UI_lh(9, f), { tip }); xx += ws[i];
  });
  return W0;
}
/** what he has to pay with: the gold, then the materials, in a row from x (on a phone on its side, under the anvil or the
 *  altar: the BAG page, which has them too, is a page away) */
function LOT_wallet(g, x, y, h) { LOT_gold(g, x, y, h); LOT_matsRow(g, x + E.font.width(fmt(h.gold)) + 16, y + 1, h); }
/** can he pay gold and materials? say why not (the NPC's line) */
function LOT_afford(h, gold, need, svc, quiet) {
  const S = LOT_stash(h), short = LOT_MAT_IDS.filter(k => (need[k] || 0) > (S.mats[k] || 0));
  if (h.gold < gold) { if (!quiet) { LOT_say(svc, 'poor'); sfx('cancel', { vol: .5 }); } return false; }
  if (short.length) { if (!quiet) { LOT_say(svc, short.includes('core') ? 'nocore' : 'mats'); sfx('cancel', { vol: .5 }); } return false; }
  return true;
}
function LOT_payAll(h, gold, need, svc) { if (!LOT_afford(h, gold, need, svc)) return false; const S = LOT_stash(h); h.gold -= gold; for (const k of LOT_MAT_IDS) if (need[k]) S.mats[k] -= need[k]; return true; }
/** a crafting button: the verb at the left, the price at the right (gold, then each material, red where he is short).
 *  label: a wording, or several from the longest: the first that keeps clear of the price (a narrow column: a phone on its
 *  side, a tablet). o.tail: text kept whole after the label, which then gives way to the price (a name, shortened) */
function LOT_costBtn(g, x, y, w, BH, label, gold, need, h, fn, o = {}) {
  const hover = LOT_btn(g, x, y, w, BH, '', fn, o.offer ? { ...o, tip: null } : o);
  if (o.offer && LOT_UI.active && (LOT_lifts() ? o.active : UI.keyNav ? LOT_UI.focus === 'btn:' + o.key : hover)) {
    LOT_UI.offer = { lines: o.tip, at: [x, y, w, BH] };
  }
  const S = LOT_stash(h), dis = o.disabled, ty = UI_ty(y, BH), cost = !dis || o.showCost, io = UI_px();   // (io: where the pixel font's letters start in a taller row: the icons beside them)
  let xx = x + w - 5; const f = UI_tv() || UI_tall() ? { outline: false } : { font: 'tiny', outline: false }, fy = ty + (f.font && !E.lang.big ? 1 : 0);   // (the price in the normal font on a TV and held upright)
  // where the price begins (as it is drawn below, from the right), and the wording that ends 3 px short of it
  let px0 = xx; if (cost) { if (need && need.ess && o.gain) px0 -= 12; for (const k of LOT_MAT_IDS) if (need && need[k]) px0 -= E.font.width(ISO((o.gain ? '+' : '') + NUM(need[k])), f) + 13; if (gold) px0 -= E.font.width(fmt(gold), f) + 6; }
  const L = [].concat(label), tl = o.tail || '', fit = 'tail' in o, room = px0 - 3 - x - 5 - E.font.width(tl);
  const lb = (L.find(q => E.font.width(q) <= room) || (fit ? LOT_fit(L[L.length - 1], room) : L[L.length - 1])) + tl;
  E.font.text(g, lb, x + 5, ty, dis ? '#6a6488' : '#e8e0f8', { outline: false, shadow: '#05040a' });
  if (!cost) return;
  if (need && need.ess && o.gain) { xx -= 7; LOT_matIcon(g, 'ess', xx, ty + io); xx -= 5; }
  for (const k of LOT_MAT_IDS.slice().reverse()) if (need && need[k]) { const s = ISO((o.gain ? '+' : '') + NUM(need[k])), sw = E.font.width(s, f); xx -= sw; E.font.text(g, s, xx, fy, o.gain ? '#a8f0b0' : (S.mats[k] || 0) >= need[k] ? '#e8e0f8' : '#ff7a6a', f); xx -= 9; LOT_matIcon(g, k, xx, ty + io); xx -= 4; }   // (a gain's sign in its run, right to left: ISO)
  if (gold) { const s = fmt(gold), sw = E.font.width(s, f); xx -= sw; E.font.text(g, s, xx, fy, h.gold >= gold ? GOLD : '#ff7a6a', f); xx -= 6; LOT_coin(g, xx, ty + 1 + io, true); }
}
// Essences of the same element and effect can have different triggers and ranks.
const LOT_essName = p => p.rank ? TX('smith.ess_rank', { rank: NUM(p.rank), power: p.name }) : p.name;
const LOT_pledged = (id, it, h, gold) => {
  const q = LOT_UI.confirm;
  return q?.seal === id && q.it === it && q.h === h && q.gold === gold ? q : null;
};
function LOT_pledge(id, it, h, gold) {
  LOT_UI.confirm = { seal: id, it, h, gold }; LOT_UI.confirmT = 0;   // no reading against the clock
}
function LOT_unpledge() { if (LOT_UI.confirm?.seal) LOT_UI.confirm = null; }
/** salvage at the forge: materials (and a legendary's essence), never gold; rares and better ask twice */
function LOT_salvage(h, it, at) {
  if (!it || LOT_worn(h, it)) return false;
  if (it.rarity >= 2 && LOT_UI.confirm !== it.uid) { LOT_UI.confirm = it.uid; LOT_UI.confirmT = 2.5; notify(CAPS(TX('smith.confirm', { name: it.name })), '#ffd36a', 2.2); sfx('select', { vol: .5 }); return false; }
  if (!LOT_take(h, it)) return false;
  LOT_UI.confirm = null; const y = LOT_yield(it), S = LOT_stash(h);
  for (const k of LOT_MAT_IDS) if (y[k]) S.mats[k] = (S.mats[k] || 0) + y[k];
  if (y.ess) S.ess[y.ess] = (S.ess[y.ess] || 0) + 1;
  SAV_changed(h);
  if (at) { LOT_float(at[0] + 8, at[1] - 2, LOT_yieldText(y), y.ess ? '#ffb070' : '#d8e0f0'); LOT_burst(at[0] + 8, at[1] + 8, '#c8ccd8', 8); if (y.dust) LOT_burst(at[0] + 8, at[1] + 8, '#8ab4ff', 5); if (y.core) LOT_burst(at[0] + 8, at[1] + 8, '#ff9a3a', 8); }
  sfx('clang', { vol: .45, pitch: 1.2 }); if (y.ess) sfx('chime', { vol: .5 }); LOT_say('smith', y.ess && powerSpec(y.ess).hands && BLT_here() ? 'press' : y.ess ? 'essence' : 'salvage');
  return true;
}
/** the right-hand column every shop shares. Each block is labelled from above: 'WORN' over the worn row (the smith and
 *  the mystic work on those too), then 'YOUR BAG n/40' over the bag; the gold (and the materials, where crafting
 *  spends them) sits at the right of the first line. T: a finger's size (held upright, or a touch screen on its side):
 *  what he wears in two rows of five, with the gold, the materials and the bag's count beside them, and every cell a
 *  finger wide. pg (in pages: the bag is a page of its own): the gold (and the materials) on the first line, the bag in as
 *  many finger-wide columns as fit, scrolling where it is taller than the page (LOT_grid). pg 'wide' (a phone on its
 *  side): up to ten columns, and what he wears in one row of ten, the bag's count at its end, where that fits the width.
 *  Returns the bag's foot */
function LOT_shopBag(g, x, y, w, bottom, h, mode, worn, mats, T = 0, pg = false) {
  const F = UI.frame, xr = TOUCH.el && F.barB > y - 2 && F.barL > x && x + w > F.barL - 4 ? F.barL - 4 : x + w;   // (the gold's right edge, clear of the touch bar's Back over the panel's top corner)
  const cnt = NUM(h.bag.length) + '/' + NUM(BAG_MAX), cc = h.bag.length >= BAG_MAX ? '#ff8a7a' : '#6a6488', yb = CAPS(TX('bag.your_bag')), wn = CAPS(TX('bag.worn'));
  const lu = UI_up(LOT_rf(yb + ' ' + cnt, w / 2)), bagLabel = yy => { const o = LOT_rf(yb + ' ' + cnt, w / 2); E.font.text(g, yb, x, yy, '#9a90b0', o); E.font.text(g, cnt, x + (o.font ? Math.max(38, E.font.width(yb, o) + 6) : E.font.width(yb + ' ') + 3), yy, cc, o); };
  const wornCell = (s, cx, cy, S) => { const it = h.gear[s]; LOT_itemCell(g, cx, cy, S - 1, it, { key: 'worn:' + s, sel: mode.sel && mode.sel === it, seam: 1, click: () => mode.select(it), alt: null, drop: T => { if (T && T.kind === 'anvil') mode.select(it); }, tipO: { equipped: true, hint: [LOT_hints(h, mode.kind)[0]] } }); if (!it) drawItemIconEx(g, LOT_ghost(s), cx + Math.floor((S - 17) / 2), cy + Math.floor((S - 17) / 2), 1, { alpha: .35, anim: false }); };
  let gy = y + 9 + lu;   // (lu: the label's row's growth where the letters are taller)
  if (pg) {   // a page of its own: the gold and the materials at the right of the first line, then what he wears (two rows of five, the bag's count beside) or the bag's label
    LOT_gold(g, xr, y, h, 'right'); if (mats) LOT_matsRow(g, xr - E.font.width(fmt(h.gold)) - 14, y + 1, h, 'right');
    const one = pg === 'wide' && 10 * T + 24 <= w;   // (on its side: what he wears in one row of ten, where it fits)
    if (worn && one) {
      E.font.text(g, wn, x, y + 1, '#9a90b0', LOT_rf(wn, 30));
      SLOTS.forEach((s, i) => wornCell(s, x + i * T, y + 11, T));
      const tf = { font: 'tiny', outline: false, align: 'right' }, ly = y + 11 + Math.round((T - 5) / 2), cw = E.font.width(cnt, tf), lab = [yb, CAPS(TX('bag.tab.bag'))].find(q => E.font.width(q, tf) + 4 + cw <= w - 10 * T - 4);
      E.font.text(g, cnt, x + w, ly, cc, tf); if (lab) E.font.text(g, lab, x + w - cw - 4, ly, '#9a90b0', tf);
      gy = y + 15 + T;
    } else if (worn) {
      E.font.text(g, wn, x, y + 1, '#9a90b0', LOT_rf(wn, 30));
      SLOTS.forEach((s, i) => wornCell(s, x + (i % 5) * T, y + 11 + Math.floor(i / 5) * T, T));
      const ix = x + 5 * T + 6, bo = LOT_rf(yb + ' ' + cnt, x + w - ix), cw = E.font.width(cnt, bo), ly = y + 11 + 2 * T - (bo.font ? 7 : 9);
      E.font.text(g, cnt, x + w, ly, cc, Object.assign({ align: 'right' }, bo)); E.font.text(g, yb, x + w - cw - (bo.font ? 4 : 6), ly, '#9a90b0', Object.assign({ align: 'right' }, bo));
      gy = y + 15 + 2 * T;
    } else { bagLabel(y + 1); gy = y + 11 + lu; }
    const G = LOT_grid('bag:' + mode.kind, 'bag:', BAG_MAX, w, T, gy, bottom, pg === 'wide' ? 10 : 8), gx = x + G.x0;
    LOT_bagGrid(g, gx, gy, G.cols, G.vis, G.S, h, mode, G); if (G.max) LOT_gridBar(g, G, gx + G.cols * G.S);
    return gy + G.vis * G.S;
  }
  if (T && worn) {   // a finger's: two rows of five, and beside them the gold, the materials and the bag's count
    SLOTS.forEach((s, i) => wornCell(s, x + (i % 5) * T, y + Math.floor(i / 5) * T, T));
    const ix = x + 5 * T + 6, bo = LOT_rf(yb + ' ' + cnt, x + w - ix), cw = E.font.width(cnt, bo), ly = y + 2 * T - (bo.font ? 7 : 9);
    E.font.text(g, wn, ix, y + 1, '#9a90b0', LOT_rf(wn, 30)); LOT_gold(g, xr, y + 1, h, 'right');
    if (mats) LOT_matsRow(g, x + w, y + T - 3, h, 'right');
    E.font.text(g, cnt, x + w, ly, cc, Object.assign({ align: 'right' }, bo)); E.font.text(g, yb, x + w - cw - (bo.font ? 4 : 6), ly, '#9a90b0', Object.assign({ align: 'right' }, bo));
    gy = y + 2 * T + 4;
  } else {
    LOT_gold(g, xr, y - 1, h, 'right');
    if (mats) LOT_matsRow(g, xr - E.font.width(fmt(h.gold)) - 14, y, h, 'right');
    if (worn) {
      E.font.text(g, wn, x, y, '#9a90b0', LOT_rf(wn, 30));
      const WS = clamp(Math.floor(w / 10), 14, 19);
      SLOTS.forEach((s, i) => wornCell(s, x + i * WS, gy, WS));
      gy += WS + 3; px.rect(g, x, gy, w, 1, '#3a3050'); gy += 3;   // a rule between what he wears and what he carries
      bagLabel(gy); gy += 9 + lu;
    } else { bagLabel(y); if (T) gy = y + 10 + lu; }
  }
  const cols = 8, rows = 5, CS = T ? Math.max(16, Math.min(LOT_bagCS(T, w), Math.floor((bottom - gy) / rows))) : clamp(Math.min(Math.floor(w / cols), Math.floor((bottom - gy) / rows)), 14, 24);
  LOT_bagGrid(g, x + Math.floor((w - CS * cols) / 2), gy, cols, rows, CS, h, mode);
  return gy + rows * CS;
}

/* =============================================================================
 * COBB'S WARES (vendor): buy, sell, buy back, gamble
 * ============================================================================= */
const LOT_SHOP = { stock: [], forL: null, buyback: [], tab: 'buy', reveal: null, page: 0 };   // (page: in pages, 1 while the bag is up)
const LOT_GAMBLE = ['weapon', 'helm', 'chest', 'gloves', 'legs', 'boots', 'cloak', 'amulet', 'ring'];
/** a new stock every time Emberhold is built (every visit), scaled to the deepest depth reached */
function LOT_restock(h) {
  if (LOT_SHOP.forL === ED.L && LOT_SHOP.stock.length) return;
  const d = Math.max(1, h.maxDepth || 1); LOT_SHOP.stock = []; LOT_SHOP.buyback = []; LOT_SHOP.forL = ED.L;
  for (let i = 0; i < 18; i++) { const q = rnd(), rar = d >= 3 && q < .05 ? 3 : q < .3 ? 2 : q < .85 ? 1 : 0; LOT_SHOP.stock.push(makeItem({ ilvl: Math.max(1, d + rnd.int(-1, 1)), rarity: rar })); }
  LOT_SHOP.stock.sort((a, b) => SLOTS.indexOf(a.slot) - SLOTS.indexOf(b.slot) || b.rarity - a.rarity);
}
function LOT_buy(h, it, list, price, at, j) {
  if (!it || !list.includes(it)) return;
  if (h.bag.length >= BAG_MAX) { LOT_say('vendor', 'full'); sfx('cancel', { vol: .5 }); return; }
  if (!LOT_pay(h, price, 'vendor')) return;
  list.splice(list.indexOf(it), 1); h.bag.push(it); it._new = true; if (j !== undefined) LOT_moveBag(h, it, j);
  sfx('coin', { vol: .6, pitch: .8 }); LOT_say('vendor', list === LOT_SHOP.buyback ? 'buyback' : 'buy'); LOT_served(h, 'vendor', it); if (at) LOT_burst(at[0] + 10, at[1] + 10, RARITY[it.rarity].color, 10);
}
function LOT_gamble(h, slot, at) {
  const d = Math.max(1, h.maxDepth || 1);
  if (h.bag.length >= BAG_MAX) { LOT_say('vendor', 'full'); sfx('cancel', { vol: .5 }); return; }
  if (!LOT_pay(h, LOT_COST.gamble(slot, d), 'vendor')) return;
  const it = makeItem({ slot, ilvl: d, rarity: rollRarity(d, rnd, (h.stats.magicFind || 0) + 60, .4) }); h.bag.push(it); it._new = true;
  LOT_SHOP.reveal = { it, t: 0 }; LOT_say('vendor', it.rarity >= 3 ? 'lucky' : 'gamble'); LOT_served(h, 'vendor', it);
  sfx(it.rarity === 4 ? 'secret' : it.rarity === 3 ? 'powerup' : it.rarity === 2 ? 'key' : 'pickup', { vol: .6 }); if (at) LOT_burst(at[0], at[1], RARITY[it.rarity].color, 6 + it.rarity * 5);
}
/** Cobb's in pages (LOT_pageTabs): his three tabs and the bag, BUY | BUY BACK | GAMBLE | BAG; L1 R1 go round the four as
 *  they went round his three */
const LOT_VTABS = ['buy', 'buyback', 'gamble'];
const LOT_vendPage = () => LOT_SHOP.page ? 3 : LOT_VTABS.indexOf(LOT_SHOP.tab);
const LOT_vendGo = i => { LOT_SHOP.page = i === 3 ? 1 : 0; if (i < 3 && LOT_SHOP.tab !== LOT_VTABS[i]) { LOT_SHOP.tab = LOT_VTABS[i]; if (i === 2) LOT_say('vendor', 'gamble'); } };
const LOT_vendTurn = (d, wrap, dry) => LOT_turn(4, LOT_vendPage(), d, wrap, LOT_vendGo, dry);
LOT_PANELS.vendor = { get title() { return CAPS(TX('vendor.title', { name: LOT_npcName('vendor') })); }, hotkeyPanel: true, w: (W, H) => LOT_wide('vendor', W, H) ? LOT_wideW(W) : Math.min(W - 8, 480), h: (W, H) => { const f = LOT_tallOf(LOT_NEED.vendor, W, H); return f ? f.h : Math.min(H - 8, LOT_wide('vendor', W, H) ? H : 262); },
  open() { LOT_SHOP.tab = 'buy'; LOT_SHOP.page = 0; LOT_SHOP.reveal = null; LOT_UI.focus = null; LOT_UI.press = null; LOT_UI.sc = {}; if (UI_hero()) LOT_restock(UI_hero()); LOT_say('vendor', 'greet'); },
  close() { LOT_UI.press = null; const r = LOT_npcRig('vendor'); if (r) r._talk = false; },
  back: () => LOT_back(),
  flicks(dir) { return LOT_paged('vendor') && LOT_flicks(LOT_vendTurn, dir); },
  update() {
    const pgd = LOT_paged('vendor'); if (pgd) LOT_flickPage(LOT_vendTurn);
    LOT_update(); if (LOT_SHOP.reveal) LOT_SHOP.reveal.t += LOT_UI.rdt; const pg = pageStep();
    if (pg && pgd) LOT_vendTurn(pg, true); else if (pg) { const T0 = LOT_VTABS; LOT_SHOP.tab = T0[(T0.indexOf(LOT_SHOP.tab) + pg + 3) % 3]; sfx('select', { vol: .4 }); }
  },
  wheel(d) { LOT_gridWheel(d); },
  draw(g, x, y, w, hh) {
    const h = UI_hero(); if (!h) return; LOT_begin(this, x, y, w, hh); LOT_restock(h);
    // held upright the counter (tabs, stock) stands over the bag, full width; T: a finger's size (upright, or touch)
    const fit = LOT_tallOf(LOT_NEED.vendor), wT = !fit && LOT_wide('vendor'); if (fit && fit.paged) return LOT_vendorPaged(g, x, y, w, hh, h, fit.T);
    if (wT) return LOT_vendorPaged(g, x, y, w, hh, h, wT, true);   // (on its side, where the layout below would not hold a finger)
    const tall = !!fit, T = fit ? fit.T : LOT_F(), pad = 7, top = y + 19, foot = y + hh - 10 - LOT_fu();
    const lw = tall ? w - pad * 2 : Math.floor((w - pad * 2 - 8) * .5), rx = tall ? x + pad : x + pad + lw + 8, rw = x + w - pad - rx;
    LOT_npcHeader(g, x + pad, top, lw, 'vendor');
    const ty = top + LOT_hdH('vendor', lw), T0 = LOT_SHOP.tab, th = UI_bh(Math.max(12, T)), tb = tall || UI_tv() ? Math.floor((lw - 4) / 3) : 0;   // (held upright and on a TV: three even tabs across, room for the normal font)
    const [l0, l1, l2] = LOT_VTABS.map(k => CAPS(TX('vendor.tab.' + k))), w0 = tb || LOT_tabW(l0, 34), w1 = tb || LOT_tabW(l1, 50), w2 = tb || LOT_tabW(l2, 44);   // (as wide as they were, or as their words need)
    LOT_tabBtn(g, x + pad, ty, w0, l0, T0 === 'buy', () => { LOT_SHOP.tab = 'buy'; }, 'buy', th);
    LOT_tabBtn(g, x + pad + w0 + 2, ty, w1, l1, T0 === 'buyback', () => { LOT_SHOP.tab = 'buyback'; }, 'buyback', th);
    LOT_tabBtn(g, x + pad + w0 + w1 + 4, ty, w2, l2, T0 === 'gamble', () => { LOT_SHOP.tab = 'gamble'; LOT_say('vendor', 'gamble'); }, 'gamble', th);
    const ay = ty + th + 4, ah = tall ? LOT_vendA(T, lw) : foot - ay - 2 - LOT_footX();
    if (LOT_UI.active) LOT_UI.targets.push({ x: x + pad, y: ay, w: lw, h: ah, kind: 'sell' });   // drag an item here to sell it
    E.ui.box(g, x + pad, ay, lw, ah, { bg: ['#16122a', '#0a0812'], border: '#3a3050', shadow: false });
    if (T0 === 'gamble') LOT_gambleArea(g, x + pad, ay, lw, ah, h, T); else LOT_stock(g, x + pad, ay, lw, ah, h, T, tall || UI_tv());
    LOT_shopBag(g, rx, tall ? ay + ah + 6 : top, rw, tall ? y + hh - LOT_footR() : Math.min(foot - 4 - LOT_footX(), LOT_popTop(y, hh, T)), h, { kind: 'vendor' }, false, false, T);
    LOT_vendFoot(g, x, w, foot);
    LOT_end(g);
  } };
/** Cobb's footer: what each device does */
function LOT_vendFoot(g, x, w, foot) {
  const F = (...a) => CAPS(TXS(...a)), fs = LOT_footTV(LOT_foot(F('vendor.foot.buy.mouse', ['vendor.foot.sell.mouse', { name: LOT_npcName('vendor') }], 'vendor.foot.tabs.mouse'), F('vendor.foot.buy.pad', 'vendor.foot.sell.pad', 'bag.foot.tabs', 'bag.foot.back'), F('vendor.foot.buy.touch', 'vendor.foot.sell.touch')), w - 14);   // (a TV: the normal font, the hints that won't fit dropped)
  LOT_footRows(g, x, w, foot, fs, LOT_rf(fs, w - 14, { align: 'center' }));
}
/** Cobb's stock (buy) or what he sells back, in the counter's box at bx, ay: cols to a row (six; nine on a phone on its
 *  side), each with its price under it (big: the normal font on a TV and held upright, where it fits its column) */
function LOT_stock(g, bx, ay, lw, ah, h, T, big, cols = 6) {
  const T0 = LOT_SHOP.tab, list = T0 === 'buy' ? LOT_SHOP.stock : LOT_SHOP.buyback, PW = Math.floor((lw - 8) / cols), CS = clamp(PW, 16, T ? Math.max(26, Math.min(T + 2, Math.floor((ah - 6) / Math.ceil(18 / cols)) - (big ? 12 : 8))) : E.lang.big || LOT_footX() ? clamp(Math.floor((ah - 6) / Math.ceil(18 / cols)) - (big ? 12 : 8), 16, 26) : 26), pitch = big ? PW : CS;   // (a finger's cell, but never so big the stock's rows (its 18: three of six, two of nine) don't fit)
  const rh = CS + (big ? 12 : 8), rows = Math.max(1, Math.floor((ah - 6) / rh)), gx = bx + Math.floor((lw - pitch * cols + pitch - CS) / 2);
  if (!list.length) { const s = CAPS(TX(T0 === 'buy' ? 'vendor.sold_out' : 'vendor.none_sold')); E.font.text(g, s, bx + lw / 2, ay + ah / 2 - 3, '#6a6488', LOT_rf(s, lw - 8, { align: 'center' })); }
  for (let i = 0; i < Math.min(list.length, cols * rows); i++) {
    const it = list[i], cx = gx + (i % cols) * pitch, cy = ay + 4 + Math.floor(i / cols) * rh, price = T0 === 'buy' ? LOT_COST.buy(it) : it.value, can = h.gold >= price;
    LOT_itemCell(g, cx, cy, CS - 1, it, { key: 'stock:' + i, cmp: true, dim: !can, click: () => LOT_buy(h, it, list, price, [cx, cy]), alt: () => LOT_buy(h, it, list, price, [cx, cy]),
      drop: T => { if (T && T.kind === 'bag') LOT_buy(h, it, list, price, [cx, cy], T.i); },
      tipO: { price: { t: CAPS(TX(T0 === 'buy' ? 'vendor.price.buy' : 'vendor.price.buyback', { gold: fmt(price) })), c: can ? GOLD : '#ff7a6a' }, hint: [{ t: LOT_foot(CAPS(TX('vendor.hint.mouse')), CAPS(TX('vendor.hint.pad')), CAPS(TX('vendor.hint.touch'))), c: '#8a80a8' }] } });
    const ps = LOT_tvGold(price, pitch - 9), pf = LOT_rf(ps, pitch - 9), pw0 = E.font.width(ps, pf) + 6, px0 = cx + Math.max(CS - pitch, Math.floor((CS - 1 - pw0) / 2)), py = cy + CS + (pf.font ? 1 : 2);   // (on a TV 8.3K or 455K where the whole price won't fit: the tooltip has it whole)
    LOT_coin(g, px0, py + (pf.font ? 0 : 1), true); E.font.text(g, ps, px0 + 6, py - UI_nm(ps, pf), can ? GOLD : '#a04a4a', pf);   // (a number keeps its place in a taller row: UI_nm)
  }
}
/** Cobb's in pages: BUY, BUY BACK and GAMBLE are the counter (his portrait over it), BAG the bag, where a tap on an item
 *  pops up SELL; the counter has no pop-up, so it runs down to the hint line. wide: a phone on its side (LOT_wide), the
 *  tabs down the rail, the stock in nine columns (two rows) */
function LOT_vendorPaged(g, x, y, w, hh, h, T, wide = false) {
  LOT_UI.pg = true; const pad = 7, x0 = x + pad, RL = wide && LOT_railAt(x, y, w, hh, T, 4, 15), lw = wide ? RL.x - x - 13 : w - 2 * pad, foot = y + hh - 10 - LOT_fu(), y0 = wide ? y + 20 : y + 23 + T, pi = LOT_vendPage();
  const R = LOT_tabs(g, x, y, w, T, RL, LOT_VTABS.map(k => CAPS(TX('vendor.tab.' + k))).concat(CAPS(TX('bag.tab.bag'))), pi, LOT_vendGo, ['buy', 'buyback', 'gamble', 'vbag']);
  if (pi === 3) LOT_shopBag(g, x0, y0, lw, y + hh - LOT_footR(), h, { kind: 'vendor' }, false, false, T, wide ? 'wide' : true);
  else {
    if (wide && RL.ex) LOT_gold(g, R[3][0], R[3][1] + T + 6, h);   // (on its side his prices have the gold beside them, on the rail; where it won't fit there, at the right of his name)
    else if (wide) LOT_gold(g, x0 + lw, y0, h, 'right');
    LOT_npcHeader(g, x0, y0, lw, 'vendor');
    const ay = y0 + LOT_hdH('vendor', lw), ah = foot - 3 - ay;
    if (LOT_UI.active) LOT_UI.targets.push({ x: x0, y: ay, w: lw, h: ah, kind: 'sell' });
    E.ui.box(g, x0, ay, lw, ah, { bg: ['#16122a', '#0a0812'], border: '#3a3050', shadow: false });
    if (pi === 2) LOT_gambleArea(g, x0, ay, lw, ah, h, T); else LOT_stock(g, x0, ay, lw, ah, h, T, !wide, wide ? 9 : 6);
  }
  LOT_vendFoot(g, x, w, foot);
  LOT_end(g);
}
/** the gamble tab: a mystery parcel for each kind of item, and the reveal when one is opened */
function LOT_gambleArea(g, x, y, w, h, hero, T = 0) {   // (T: a finger, the parcels as tall)
  const d = Math.max(1, hero.maxDepth || 1), cols = 5, bw = Math.floor((w - 10) / cols), bh = Math.max(30, T), R = LOT_SHOP.reveal;
  LOT_GAMBLE.forEach((s, i) => {
    const bx = x + 5 + (i % cols) * bw + (i >= cols ? Math.floor(bw / 2) : 0), by = y + 5 + Math.floor(i / cols) * (bh + 3), cost = LOT_COST.gamble(s, d), can = hero.gold >= cost;
    const over = LOT_hot(bx, by, bw - 2, bh, Object.assign(LOT_act('gam:' + s, () => LOT_gamble(hero, s, [bx + bw / 2, by + 10])), { tip: [{ t: TX('vendor.gamble.' + s + '.title'), c: GOLD }, { t: TX('vendor.gamble.' + s + '.pay', { gold: fmt(cost), depth: NUM(d) }) + ' ' + TX('vendor.gamble.odds'), c: '#c8c0d8' }] }));
    const focus = LOT_nav('gam:' + s, bx, by, bw - 2, bh, { act: () => LOT_gamble(hero, s, [bx + bw / 2, by + 10]) }), lit = (over && !UI.keyNav) || focus;
    E.ui.box(g, bx, by, bw - 2, bh, { bg: lit ? ['#3a2e20', '#1e160e'] : ['#2a2018', '#140e0a'], border: lit ? GOLD : '#6a5030', shadow: false });
    // a parcel tied with string, the silhouette of what might be inside
    const pxx = bx + Math.floor((bw - 2) / 2) - 8, pyy = by + 3; drawItemIconEx(g, LOT_ghost(s), pxx, pyy, 1, { alpha: .6, anim: false });
    E.font.text(g, '?', pxx + 13, pyy - 1 - UI_nm('?', { font: 'tiny' }), lit ? '#fff6d8' : '#c8a060', { font: 'tiny', outline: '#0c0818' });
    const cs = LOT_tvGold(cost, bw - 16), cf = LOT_rf(cs, bw - 16); LOT_coin(g, bx + 3, by + bh - 8); E.font.text(g, cs, bx + 11, by + bh - (cf.font ? 8 : 9) - UI_nm(cs, cf), can ? GOLD : '#a04a4a', cf);
  });
  if (R && R.t < 2.2) {   // the reveal: the parcel bursts and the item spins in, framed in its rarity
    const cx = x + w / 2, cy = y + 5 + 2 * (bh + 3) + Math.max(18, (h - 2 * (bh + 3) - 8) / 2), u = clamp(R.t / .45, 0, 1), it = R.it, rc = RARITY[it.rarity].color, a = R.t > 1.8 ? (2.2 - R.t) / .4 : 1;
    px.blend(g, .3 * a * u, 'add', () => { for (let i = 0; i < 12; i++) { const an = i / 12 * TAU + R.t * .7, L0 = 26 + 6 * Math.sin(R.t * 4 + i); px.poly(g, [[cx, cy], [cx + Math.cos(an - .11) * L0, cy + Math.sin(an - .11) * L0 * .8], [cx + Math.cos(an + .11) * L0, cy + Math.sin(an + .11) * L0 * .8]], i % 2 || it.rarity < 2 ? rc : '#ffffff'); } });
    px.blend(g, .35 * a, 'add', () => px.disc(g, cx, cy, 16 * u + 4, rc));
    const sx = Math.max(1, Math.round(Math.abs(Math.cos((1 - u) * Math.PI * 1.5)) * 18));
    px.blend(g, a, 'normal', () => { E.ui.box(g, cx - sx, cy - 18, sx * 2, 36, { bg: ['#241c34', '#0c0818'], border: (LOT_RAR[it.rarity] || LOT_RAR[0]).bd, shadow: false }); if (u >= 1) drawItemIconEx(g, it, cx - 16, cy - 16, 2); });
    if (u >= 1) E.font.text(g, it.name, cx, cy + 21, rc, { align: 'center', outline: '#0c0818' });
  }
}

/* =============================================================================
 * HARROW'S FORGE (smith): reforge, temper, salvage
 * ============================================================================= */
const LOT_SMITH = { sel: null, flash: 0, select: null, page: 0 };   // (page: in pages, 1 while the bag is up)
const LOT_owned = (h, it) => !!it && (h.bag.includes(it) || !!LOT_worn(h, it));
/** after changing an item: if he wears it, his stats, powers and look follow */
function LOT_refit(h, it) { LOT_unpledge(); if (LOT_worn(h, it)) { refreshPowers(h); computeStats(h); dressHero(h); } LOT_CMP.clear(); }
function LOT_reforge(h, it) {
  const fresh = makeItem({ base: it.base, rarity: it.rarity, ilvl: it.ilvl, power: it.power, grade: it.grade, R: rnd });
  it.affixes = fresh.affixes; if (it.rarity === 1) { it.nm = fresh.nm; delete it.nameId; delete it.nmo; } delete it.enchIdx; it.enchants = 0;   // (a magic item takes the fresh one's name: nm, its naming, and loses a name of its own)
  if (it.slot === 'weapon') {
    it.el = fresh.el; const fc = (fresh.look && fresh.look.colors) || {}, bc = ((REG.itemBases[it.base] || {}).look || {}).colors || {};
    it.look.colors = it.look.colors || {}; for (const k of ['metal', 'metalDk', 'orb']) { const v = fc[k] || bc[k]; if (v) it.look.colors[k] = v; else delete it.look.colors[k]; }
  }
  LOT_refit(h, it);
}
function LOT_temper(h, it, to) {
  if (to <= it.ilvl) return;
  rescaleItem(it, to);   // (40-loot-core: base, implicits and every line keep their tier position and roll, hybrids too)
  it.ilvl = to; it.value = itemValue(to, it.rarity);   // the same gold curve as a fresh drop of that level
  LOT_refit(h, it); TRN_paid(h, it);   // (the price and the temper are his already, even if he passes the hammer by)
}
LOT_PANELS.smith = { get title() { return CAPS(TX('smith.title', { name: LOT_npcName('smith') })); }, hotkeyPanel: true, w: (W, H) => LOT_wide('smith', W, H) ? LOT_wideW(W) : Math.min(W - 8, 480), h: (W, H) => { const f = LOT_tallOf(LOT_NEED.smith, W, H); return f ? f.h : Math.min(H - 8, LOT_wide('smith', W, H) ? H : 262); },
  open() { LOT_SMITH.sel = null; LOT_SMITH.page = 0; LOT_UI.focus = null; LOT_UI.press = null; LOT_UI.sc = {}; LOT_SMITH.select = it => { if (!it) return; LOT_unpledge(); LOT_SMITH.sel = it; LOT_SMITH.flash = .15; sfx('select', { vol: .5 }); }; LOT_say('smith', 'greet'); },
  close() { LOT_UI.press = null; LOT_unpledge(); const r = LOT_npcRig('smith'); if (r) r._talk = false; },
  back() { if (LOT_back()) return true; if (LOT_SMITH.sel) { LOT_SMITH.sel = null; sfx('cancel', { vol: .4 }); return true; } return false; },   // (○: the item off the anvil, then away)
  flicks(dir) { return LOT_paged('smith') && LOT_flicks(LOT_smithTurn, dir); },
  update() {
    const pgd = LOT_paged('smith'); if (pgd) LOT_flickPage(LOT_smithTurn);
    LOT_update(); LOT_SMITH.flash = Math.max(0, LOT_SMITH.flash - LOT_UI.rdt);
    const pg = pgd && pageStep(); if (pg) LOT_smithTurn(pg, true);   // (in pages L1 R1 turn them: the forge has no tabs of its own)
  },
  wheel(d) { LOT_gridWheel(d); },
  draw(g, x, y, w, hh) {
    const h = UI_hero(); if (!h) return; LOT_begin(this, x, y, w, hh);
    if (LOT_SMITH.sel && !LOT_owned(h, LOT_SMITH.sel)) LOT_SMITH.sel = null;
    // held upright the anvil and its three services stand over the bag, full width; T: a finger's size (upright, or touch)
    const fit = LOT_tallOf(LOT_NEED.smith), wT = !fit && LOT_wide('smith'); if (fit && fit.paged) return LOT_smithPaged(g, x, y, w, hh, h, fit.T);
    if (wT) return LOT_smithPaged(g, x, y, w, hh, h, wT, true);   // (on its side, where the layout below would not hold a finger)
    const tall = !!fit, T = fit ? fit.T : LOT_F(), pad = 7, top = y + 19, foot = y + hh - 10 - LOT_fu(), it = LOT_SMITH.sel;
    const lw = tall ? w - pad * 2 : Math.floor((w - pad * 2 - 8) * .5), rx = tall ? x + pad : x + pad + lw + 8, rw = x + w - pad - rx;
    LOT_npcHeader(g, x + pad, top, lw, 'smith');
    // the anvil (a touch screen on its side: lower, so the three services fit a finger's size under it)
    const ay = top + LOT_hdH('smith', lw), BH = UI_bh(Math.max(13, T)), ah0 = tall ? 66 : T ? clamp(hh - 98 - 3 * Math.max(13, T), 32, 44) : hh >= 250 ? 66 : hh >= 226 ? 58 : 52;   // (on its side the anvil gives up what the three finger-tall buttons and the foot's line need)
    const ah = tall || !(E.lang.big || LOT_footX()) ? ah0 : Math.min(ah0, Math.max(32, foot - 2 - LOT_footX() - ay - 30 - 3 * BH));   // (and, where a taller header and footer leave less, what the name and the three services over the foot's rows need)
    const by = LOT_forge(g, x + pad, ay, lw, ah, h, T, tall ? 58 : 30);
    LOT_shopBag(g, rx, tall ? by + BH + 4 : top, rw, tall ? y + hh - LOT_footR() : Math.min(foot - (T ? 2 : 4) - LOT_footX(), LOT_popTop(y, hh, T)), h, { kind: 'smith', sel: it, select: LOT_SMITH.select }, true, true, T);
    LOT_smithFoot(g, x, w, foot);
    LOT_end(g);
  } };
/** the forge's footer: what each device does */
function LOT_smithFoot(g, x, w, foot) {
  const F = (...a) => CAPS(TXS(...a)), fs = LOT_footTV(LOT_foot(F('smith.foot.anvil.mouse', 'smith.foot.salvage.mouse'), F('smith.foot.anvil.pad', 'smith.foot.salvage.pad', 'bag.foot.back'), F('smith.foot.tap.touch')), w - 14);   // (a TV: the normal font, the hints that won't fit dropped)
  LOT_footRows(g, x, w, foot, fs, LOT_rf(fs, w - 14, { align: 'center' }));
}
/** Harrow's forge in pages: ANVIL (his portrait, the anvil, the three services) and BAG (what he wears and the bag: an item
 *  put on the anvil brings the ANVIL page back, and a tap on the empty anvil turns to the bag). wide: a phone on its side
 *  (LOT_wide), the tabs down the rail; ANVIL has his portrait across the top, under it the anvil on the left, the item's
 *  name and the three services on the right */
const LOT_smithTurn = (d, wrap, dry) => LOT_turn(2, LOT_SMITH.page || 0, d, wrap, i => { LOT_SMITH.page = i; }, dry);
function LOT_smithPaged(g, x, y, w, hh, h, T, wide = false) {
  LOT_UI.pg = true; const pad = 7, x0 = x + pad, RL = wide && LOT_railAt(x, y, w, hh, T, 2), lw = wide ? RL.x - x - 13 : w - 2 * pad, foot = y + hh - 10 - LOT_fu(), y0 = wide ? y + 20 : y + 23 + T, it = LOT_SMITH.sel, pi = LOT_SMITH.page || 0;
  LOT_tabs(g, x, y, w, T, RL, [CAPS(TX('smith.tab.anvil')), CAPS(TX('bag.tab.bag'))], pi, i => { LOT_SMITH.page = i; }, ['anvil', 'mbag']);
  if (pi) LOT_shopBag(g, x0, y0, lw, y + hh - LOT_footR(), h, { kind: 'smith', sel: it, select: q => { LOT_SMITH.select(q); if (q) LOT_SMITH.page = 0; } }, true, true, T, wide ? 'wide' : true);
  else if (wide) {   // (his portrait across the top, the anvil under it on the left and what he has to pay with, the services beside)
    const aw = Math.floor((lw - 8) / 2), ay = y0 + LOT_hdH('smith', lw), ah = clamp(foot - 3 - ay, 40, 66), sw = lw - aw - 8;
    LOT_npcHeader(g, x0, y0, lw, 'smith');
    if (!it) LOT_hot(x0, ay, aw, ah, LOT_act('anvil', () => { LOT_SMITH.page = 1; sfx('select', { vol: .4 }); }));
    LOT_forge(g, x0, ay, aw, ah, h, T, Math.floor(sw / 6), [x0 + aw + 8, ay, sw]);
    LOT_wallet(g, x0, ay + ah + 6, h);
  } else {   // (the anvil as tall as the page spares, up to its own 66)
    LOT_npcHeader(g, x0, y0, lw, 'smith');
    const ay = y0 + LOT_hdH('smith', lw), ah = clamp(foot - 3 - ay - 21 - 3 * (T + 3), 40, 66);
    if (!it) LOT_hot(x0, ay, lw, ah, LOT_act('anvil', () => { LOT_SMITH.page = 1; sfx('select', { vol: .4 }); }));
    LOT_forge(g, x0, ay, lw, ah, h, T, Math.floor(lw / 6));
  }
  LOT_smithFoot(g, x, w, foot);
  LOT_end(g);
}
/** the anvil at bx, ay (lw x ah): the forge glows behind it and the chosen item floats over it; under it (or sv: [x, y, w],
 *  beside it on a phone on its side) the item's name (nc letters' room at most: nc x 6 px) and the three services, BH = a finger T tall
 *  (13 at least). Returns the last service's y */
function LOT_forge(g, bx, ay, lw, ah, h, T, nc, sv) {
  const it = LOT_SMITH.sel, t = performance.now() / 1000, cx = bx + Math.round(lw / 2);
  if (LOT_UI.active) LOT_UI.targets.push({ x: bx, y: ay, w: lw, h: ah, kind: 'anvil' });
  E.ui.box(g, bx, ay, lw, ah, { bg: ['#2a1810', '#0c0806'], border: '#5a3a2a', shadow: false });
  const [icx, icy] = LOT_forgeScene(g, bx, ay, lw, ah, t);
  if (it) {
    const bob = Math.round(Math.sin(t * 2.2) * 1.5), ix = icx - 16, iy = Math.max(ay + 2, icy - 14) + bob;
    px.blend(g, .3, 'add', () => px.ell(g, icx, iy + 16, 14, 12, RARITY[it.rarity].color));
    drawItemIconEx(g, it, ix, iy, 2);
    if (LOT_SMITH.flash > 0) px.blend(g, LOT_SMITH.flash / .15, 'add', () => px.ell(g, icx, iy + 16, 16, 16, '#fff0c0'));
    const over = LOT_hot(ix, iy, 32, 32, {}); if (over && !UI.keyNav) LOT_UI.tip = { it, anchor: [ix, iy, 32, 32], o: { equipped: !!LOT_worn(h, it), compare: false } };
  } else {   // (kept inside the box, on a TV and in a narrow one: the anvil stands left of its middle; on two rows where one won't hold it)
    const s = CAPS(TX('smith.pick')), f = LOT_rf(s, lw - 8, { align: 'center', outline: '#0c0806' }), L = E.font.width(s, f) <= lw - 8 ? [s] : E.font.wrap(s, lw - 8, f);
    const hy = E.lang.big && L.length < 2 && ah < 50 && !sv ? ay + ah + 3 : ay + 8;   // (where the letters are taller and the anvil low, in the empty row of the item's name under it: over the coals it would not read)
    L.forEach((l, i) => { const hw = E.font.width(l, f) / 2; E.font.text(g, l, clamp(icx, bx + 4 + hw, bx + lw - 4 - hw), hy + i * UI_lh(7, f), '#c89a6a', f); });
  }
  // the name and the three services
  const [sx, sy, sw] = sv || [bx, ay + ah + 3, lw], scx = sv ? sx + Math.round(sw / 2) : cx;
  let by = sy;
  if (it && E.lang.big) {   // (one taller row in the two small ones' place: the name, cut where it must, and what it is beside it; right to left the name at the right)
    const lv = CAPS(TX('smith.level', { level: NUM(it.ilvl) }) + (LOT_worn(h, it) ? '  •  ' + TX('bag.worn') : '')), lf = LOT_rf(lv, sw), lw1 = E.font.width(lv, lf), nm = LOT_fit(it.name, sw - lw1 - 12), nw = E.font.width(nm), x0 = Math.round(scx - (nw + 8 + lw1) / 2), far = E.lang.dir === 'rtl';
    E.font.text(g, nm, far ? x0 + lw1 + 8 : x0, by, RARITY[it.rarity].color, { outline: false, shadow: '#05040a' }); E.font.text(g, lv, far ? x0 : x0 + nw + 8, by, '#8a80a8', lf);
  } else if (it) { const lv = CAPS(TX('smith.level', { level: NUM(it.ilvl) }) + (LOT_worn(h, it) ? '  •  ' + TX('bag.worn') : '')); E.font.text(g, LOT_fit(it.name, Math.min(sw, nc * 6)), scx, by, RARITY[it.rarity].color, { align: 'center', outline: false, shadow: '#05040a' }); E.font.text(g, lv, scx, by + 9, '#8a80a8', LOT_rf(lv, sw, { align: 'center' })); }
  by += 18;
  const bw = sw, d = Math.max(1, h.maxDepth || 1), uniq = it && it.rarity === 4, BH = UI_bh(Math.max(13, T));
  const rc = it && !uniq && it.rarity >= 1 ? LOT_COST.reforge(it) : 0, tc = it && it.ilvl < d ? LOT_COST.temper(it, d) : 0, rm = it ? LOT_MATCOST.reforge(it) : null, tm = it && it.ilvl < d ? LOT_MATCOST.temper(it, d) : null;
  LOT_costBtn(g, sx, by, bw, BH, CAPS(TX(it && uniq ? 'smith.reforge.unique' : it && it.rarity < 1 ? 'smith.reforge.common' : 'smith.reforge')), rc, rm, h, () => {
    if (!it) return LOT_say('smith', 'pick'); if (uniq) return LOT_say('smith', 'unique'); if (it.rarity < 1) return;
    if (!LOT_payAll(h, rc, rm, 'smith')) return; LOT_reforge(h, it); LOT_forgeFx(icx, icy, it); LOT_say('smith', 'reforge'); LOT_served(h, 'smith', it);
  }, { key: 'reforge', disabled: !it || uniq || it.rarity < 1, tip: [{ t: TX('smith.reforge'), c: GOLD }, { t: TX('smith.reforge.desc'), c: '#c8c0d8' }] });
  by += BH + 3;
  LOT_costBtn(g, sx, by, bw, BH, CAPS(it ? TX(it.ilvl >= d ? 'smith.temper.at' : 'smith.temper.to', { depth: NUM(d) }) : TX('smith.temper')), tc, tm, h, () => {
    if (!it) return LOT_say('smith', 'pick'); if (it.ilvl >= d) return LOT_say('smith', 'max');
    if (!LOT_payAll(h, tc, tm, 'smith')) return; LOT_temper(h, it, d); LOT_forgeFx(icx, icy, it); LOT_say('smith', 'temper'); LOT_served(h, 'smith', it);
  }, { key: 'temper', disabled: !it || it.ilvl >= d, tip: [{ t: TX('smith.temper'), c: GOLD }, { t: TX('smith.temper.desc', { depth: NUM(d) }), c: '#c8c0d8' }] });
  by += BH + 3;
  const worn = it && LOT_worn(h, it), yl = it && !worn ? LOT_yield(it) : null;
  // Worn gear never breaks down. Here the same salvage control works the other way, setting a power in
  // an empty rare. Harrow offers the first fitting hands essence. Seren lets you choose or replace one.
  const id = worn && it.rarity === 2 && BLT_here() && LOT_essFor(h, it).find(([key]) => powerSpec(key).hands)?.[0];
  const power = id && powerSpec(id), gold = id ? LOT_COST.imprint(it) : 0, again = id && LOT_pledged(id, it, h, gold);
  const SV = k => CAPS(TX(k));
  const label = id ? CAPS(TX(again ? 'smith.seal' : 'smith.bind', { power: LOT_essName(power) })) : worn ? SV('smith.salvage.worn') :
    yl?.ess ? [SV('smith.salvage.essence'), SV('smith.salvage.ess'), SV('smith.salvage')] : SV('smith.salvage');
  const tip = id ? [{ t: LOT_essName(power), c: GOLD }, { t: power.desc, c: '#ff9a4a' }, { t: TX('smith.bind.desc'), c: '#c8c0d8' }] :
    [{ t: TX('smith.salvage'), c: GOLD }, { t: TX('smith.salvage.desc'), c: '#c8c0d8' }];
  LOT_costBtn(g, sx, by, bw, BH, label, gold, id ? LOT_MATCOST.imprint(it) : yl, h, () => {
    if (!it) return LOT_say('smith', 'pick');
    if (id) {
      if (it !== LOT_SMITH.sel || it.rarity !== 2 || !LOT_worn(h, it) || !LOT_afford(h, gold, LOT_MATCOST.imprint(it), 'smith')) return;
      if (!again || again !== LOT_UI.confirm) {
        LOT_pledge(id, it, h, gold); LOT_say('smith', 'bind'); return;
      }
      LOT_UI.confirm = null;
      if (!LOT_imprint(h, it, id, 'smith', gold)) return;
      LOT_forgeFx(icx, icy, it); LOT_say('smith', 'set'); LOT_served(h, 'smith', it); return;
    }
    if (!worn && LOT_salvage(h, it, [icx - 8, icy])) { LOT_SMITH.sel = null; LOT_forgeFx(icx, icy, it); }
  }, { key: 'salvage', disabled: !it || !!worn && !id, color: id ? '#573619' : '#4a2a2a', offer: !!id, active: !!again, gain: !id, tail: '', tip });
  return by;
}
/** an anvil in pixel art (k = size): a stepped foot, a waist, a horned body with a lit top */
function LOT_anvil(g, cx, by, k = 1) {
  const t = E.tones('#6e6c80'), X = v => cx + v * k, Y = v => by + v * k;
  px.poly(g, [[X(-11), Y(0)], [X(11), Y(0)], [X(7), Y(-5)], [X(-7), Y(-5)]], t.deep); px.rect(g, X(-7), Y(-5), 14 * k, 1, t.sh);
  px.rect(g, X(-4), Y(-10), 8 * k, 5 * k, t.sh); px.rect(g, X(-4), Y(-10), 2 * k, 5 * k, t.base);
  px.poly(g, [[X(-22), Y(-15)], [X(-8), Y(-11)], [X(13), Y(-11)], [X(13), Y(-18)], [X(-10), Y(-18)], [X(-17), Y(-17)]], t.base);
  px.poly(g, [[X(-8), Y(-11)], [X(13), Y(-11)], [X(13), Y(-13)], [X(-8), Y(-13)]], t.sh);
  px.rect(g, X(-10), Y(-18), 23 * k, 2, t.lt); px.rect(g, X(-6), Y(-18), 10 * k, 1, t.hi); px.dot(g, X(-22), Y(-15), t.hi); px.rect(g, X(12), Y(-18), 1, 7 * k, '#c8703a');
  px.rect(g, X(3), Y(-10), 1, 5 * k, '#a85a30'); px.rect(g, X(7), Y(-5), 1, 5 * k, '#a85a30');   // the forge's light on the far edges
}
/** Harrow's forge: a brick wall, the forge mouth with breathing coals, the anvil, his hammer, embers rising */
function LOT_forgeScene(g, x, y, w, h, t) {
  const fy = y + h - 5, br = E.tones('#4a2a22');
  for (let row = 0; row * 6 < h - 16; row++) for (let col = -1; col * 12 < w; col++) {
    const bx = x + 2 + col * 12 + (row % 2) * 6, by = y + 2 + row * 6; if (bx < x + 2 || bx + 11 > x + w - 2) continue;
    px.rect(g, bx, by, 11, 5, row % 3 ? br.deep : '#2a1812'); px.rect(g, bx, by, 11, 1, br.sh);
  }
  const mx = x + w - 30, my = y + 8;   // the forge mouth: a dark arch full of coals
  px.poly(g, [[mx - 16, fy - 8], [mx - 16, my + 10], [mx - 10, my + 3], [mx, my], [mx + 10, my + 3], [mx + 16, my + 10], [mx + 16, fy - 8]], '#120806');
  px.blend(g, .5 + .15 * Math.sin(t * 3), 'add', () => px.ell(g, mx, fy - 13, 13, 7, '#c8401a'));
  for (let i = 0; i < 9; i++) { const cx = mx - 11 + (i % 5) * 5.5 + (i > 4 ? 2.7 : 0), cy = fy - 12 - (i > 4 ? 3 : 0), k = .5 + .5 * Math.sin(t * (2 + i * .7) + i); px.disc(g, cx, cy, 2, k > .6 ? '#ffd070' : '#ff7a2a'); px.dot(g, cx - 1, cy - 1, k > .8 ? '#fff6c0' : '#ffb040'); }
  px.rect(g, mx - 17, fy - 9, 34, 3, '#3a2a28'); px.rect(g, mx - 17, fy - 9, 34, 1, '#5a4440');
  px.blend(g, .22 + .08 * Math.sin(t * 3), 'add', () => { px.ell(g, x + w * .45, fy - 3, w * .42, 9, '#ff6a1a'); px.ell(g, mx, fy - 8, 22, 12, '#ff9a3a'); });
  for (let i = 0; i < 6; i++) { const u = (t * .45 + i * .17) % 1, ex = mx - 8 + ((i * 37) % 17) + Math.sin(t * 2 + i) * 3, ey = fy - 14 - u * (h - 18); if (ey > y + 2) px.blend(g, 1 - u, 'add', () => px.dot(g, ex, ey, u < .3 ? '#fff0b0' : '#ff8a3a')); }
  const ax = x + Math.round(w * .38); LOT_anvil(g, ax, fy, 1.25);
  px.line(g, ax + 20, fy, ax + 27, fy - 19, '#5a3620', 2); px.rect(g, ax + 23, fy - 23, 9, 5, '#5a5a6a'); px.rect(g, ax + 23, fy - 23, 9, 1, '#9a9aaa');   // his hammer against the anvil
  return [ax - 4, fy - 30];
}
/** sparks off the anvil and a ring of the hammer */
function LOT_forgeFx(x, y, it) { LOT_burst(x, y, '#ffb040', 16); LOT_burst(x, y, RARITY[it.rarity].color, 8); LOT_SMITH.flash = .15; sfx('clang', { vol: .6 }); sfx('hit', { vol: .3, pitch: .7 }); }

/* =============================================================================
 * SEREN'S ALTAR (mystic): enchant one affix, transmute the rarity, respec
 * ============================================================================= */
const LOT_MYST = { sel: null, ench: null, imp: false, respecT: 0, select: null, page: 0 };   // (page: in pages, 1 while the bag or the lines are up)
/** the essences that fit an item's slot: [[power id, count]] */
const LOT_essFor = (h, it) => { const slot = it.slot === 'ring2' ? 'ring' : it.slot; return Object.entries(LOT_stash(h).ess).filter(([id, n]) => n > 0 && powerFits(id, slot)); };   // (powerFits: composed powers too)
/** bind a power to a rare or a legendary: it becomes (or stays) legendary with that power, its affixes kept */
function LOT_imprint(h, it, id, svc, price) {
  const S = LOT_stash(h);
  if (!it || !(S.ess[id] > 0) || (it.rarity !== 2 && it.rarity !== 3) || !powerFits(id, it.slot)) return false;
  // A held press may outlast the selection. Recheck ownership and cost before taking either payment.
  if (svc && (UI_hero() !== h || !UI.isOpen(svc) || !LOT_owned(h, it) || price !== LOT_COST.imprint(it) ||
      !LOT_payAll(h, price, LOT_MATCOST.imprint(it), svc))) return false;
  S.ess[id]--; if (S.ess[id] <= 0) delete S.ess[id];
  it.power = id; it.rarity = 3; nameItem(it, rnd); it.value = itemValue(it.ilvl, 3); if (it.look) tintLegend(it, rnd);
  LOT_refit(h, it); return true;
}
/** two new affixes the chosen line could become (never a stat the item already has) */
function LOT_enchantOptions(it, idx) {
  const slot = it.slot === 'ring2' ? 'ring' : it.slot, cur = it.affixes[idx], taken = new Set(it.affixes.filter((a, i) => i !== idx).flatMap(a => [(REG.itemAffixes[a.id] || {}).stat || a.stat].concat((a.also || []).map(b => b.stat))));   // (a hybrid's second stat is taken too)
  const opts = Object.values(REG.itemAffixes).filter(A => !taken.has(A.stat) && !(A.also || []).some(([b]) => REG.itemAffixes[b] && taken.has(REG.itemAffixes[b].stat)) && A.id !== cur.id && (A.minIlvl || 1) <= it.ilvl && A.slots.includes(slot)), out = [];
  while (out.length < 2 && opts.length) { const A = rnd.weighted(opts, a => a.weight || 10); opts.splice(opts.indexOf(A), 1); out.push(rollAffix(A, it.ilvl, rnd)); }
  return out;
}
function LOT_transmute(h, it) {
  if (it.rarity >= 2) return;
  const to = it.rarity + 1, [n0, n1] = RARITY[to].n, want = rnd.int(n0, n1), taken = new Set(it.affixes.flatMap(a => [(REG.itemAffixes[a.id] || {}).stat || a.stat].concat((a.also || []).map(b => b.stat)))), slot = it.slot === 'ring2' ? 'ring' : it.slot;
  while (it.affixes.length < want) {
    const kind = it.affixes.length % 2 ? 'suffix' : 'prefix', opts = Object.values(REG.itemAffixes).filter(A => !taken.has(A.stat) && !(A.also || []).some(([b]) => REG.itemAffixes[b] && taken.has(REG.itemAffixes[b].stat)) && (A.minIlvl || 1) <= it.ilvl && A.slots.includes(slot) && (to < 2 || A.kind === kind || rnd() < .3));
    if (!opts.length) break; const A = rnd.weighted(opts, a => a.weight || 10); taken.add(A.stat); it.affixes.push(rollAffix(A, it.ilvl, rnd));
  }
  it.rarity = to; nameItem(it, rnd); it.value = itemValue(it.ilvl, to);
  if (to >= 2 && it.slot === 'weapon' && it.el === 'phys') { const ea = it.affixes.find(a => /^inc(Fire|Frost|Storm|Void|Venom)$/.test(a.stat)); if (ea) it.el = ea.stat.slice(3).toLowerCase(); }
  if (to >= 2 && it.look) tintLegend(it, rnd);
  LOT_refit(h, it);
}
/** give back every skill and passive point (respecHero from the skills module when it exists) */
function LOT_respec(h) {
  if (typeof respecHero === 'function') { respecHero(h); computeStats(h); return true; }
  let sk = 0; for (const id in h.skills) { const k = h.skills[id], keep = PRG_FREE(h, id); sk += Math.max(0, (k.rank || 0) - keep); k.rank = Math.min(k.rank || 0, keep); k.rune = null; }
  h.slots = h.slots.map(id => id && h.skills[id] && h.skills[id].rank > 0 ? id : null);
  h.pts.skill += sk; if (Array.isArray(h.tree)) { h.pts.passive += h.tree.length; h.tree = []; }
  computeStats(h); notify(CAPS(TX('mystic.respec.done')), '#c890ff', 2.5);
}
LOT_PANELS.mystic = { get title() { return CAPS(TX('mystic.title', { name: LOT_npcName('mystic') })); }, hotkeyPanel: true, w: (W, H) => LOT_wide('mystic', W, H) ? LOT_wideW(W) : Math.min(W - 8, 480), h: (W, H) => { const f = LOT_tallOf(LOT_NEED.mystic, W, H); return f ? f.h : Math.min(H - 8, LOT_wide('mystic', W, H) ? H : 262); },
  open() { LOT_MYST.sel = null; LOT_MYST.ench = null; LOT_MYST.imp = false; LOT_MYST.page = 0; LOT_UI.focus = null; LOT_UI.press = null; LOT_UI.sc = {}; LOT_MYST.select = it => { if (!it || LOT_MYST.ench) return; LOT_unpledge(); LOT_MYST.sel = it; LOT_MYST.imp = false; LOT_UI.sc.ess = 0; sfx('select', { vol: .5 }); }; LOT_say('mystic', 'greet'); },
  close() { LOT_UI.press = null; LOT_unpledge(); const r = LOT_npcRig('mystic'); if (r) r._talk = false; },
  back() { if (LOT_back()) return true; if (LOT_MYST.ench) { LOT_MYST.ench = null; sfx('cancel', { vol: .4 }); return true; } if (LOT_MYST.sel) { LOT_MYST.sel = null; LOT_MYST.imp = false; sfx('cancel', { vol: .4 }); return true; } return false; },
  flicks(dir) { return LOT_paged('mystic') && LOT_flicks(LOT_mystTurn, dir); },
  update() {
    const pgd = LOT_paged('mystic'); if (pgd) LOT_flickPage(LOT_mystTurn);
    LOT_update(); LOT_MYST.respecT = Math.max(0, LOT_MYST.respecT - LOT_UI.rdt);
    const pg = pgd && pageStep(); if (pg) LOT_mystTurn(pg, true);   // (in pages L1 R1 turn them: the altar has no tabs of its own)
  },
  wheel(d) { LOT_gridWheel(d); },
  draw(g, x, y, w, hh) {
    const h = UI_hero(); if (!h) return; LOT_begin(this, x, y, w, hh);
    if (LOT_MYST.sel && !LOT_owned(h, LOT_MYST.sel)) { LOT_MYST.sel = null; LOT_MYST.ench = null; LOT_MYST.imp = false; }
    // T: a finger's size (held upright, or a touch screen on its side): the altar and its three services come first, and
    // while an item is on the altar its lines (or the essences) take the bag's place; '◂ YOUR BAG' (or ○) brings it back
    const fit = LOT_tallOf(LOT_NEED.mystic), wT = !fit && LOT_wide('mystic'); if (fit && fit.paged) return LOT_mystPaged(g, x, y, w, hh, h, fit.T);
    if (wT) return LOT_mystPaged(g, x, y, w, hh, h, wT, true);   // (on its side, where the layout below would not hold a finger)
    const tall = !!fit, T = fit ? fit.T : LOT_F(), pad = 7, top = y + 19, foot = y + hh - 10 - LOT_fu(), it = LOT_MYST.sel;
    const lw = tall ? w - pad * 2 : Math.floor((w - pad * 2 - 8) * .5), rx = tall ? x + pad : x + pad + lw + 8, rw = x + w - pad - rx;
    LOT_npcHeader(g, x + pad, top, lw, 'mystic');
    const ay = top + LOT_hdH('mystic', lw), ah = (tall ? 44 : hh >= 226 ? 40 : 34) + 2 * UI_up(), ax = x + pad,   /* (the altar's words' rows grow where the letters are taller) */ BH = UI_bh(Math.max(13, T)), by = T ? ay + ah + 4 : foot - 3 * (BH + 3);   // (transmute, imprint and respec: at the foot of the column, or (a finger's) under the altar)
    const L = T || (E.lang.big && foot - 3 * (BH + 3) - ay - ah - 4 < 6 * UI_lh(12) + UI_lh(8) ? UI_bh(13) : 0);   // (L: where the letters are taller and leave the item's lines no room under the altar, they take the bag's place with a mouse too, in rows as tall as their words)
    const [ox, oy] = LOT_altar(g, ax, ay, lw, ah, h, T, by, undefined, undefined, undefined, L);
    // the item's lines: under the altar (landscape), or in the bag's place (a finger's); the bag beside, or under
    const mode = { kind: 'mystic', sel: it, select: LOT_MYST.select };
    if (!T && L && it) { LOT_altarLines(g, rx, top, rw, foot - 4 - LOT_footX(), it, h, ox, oy, L); }
    else if (!T) { if (it) LOT_altarLines(g, ax, ay + ah + 3, lw, foot - 3 * (BH + 3) - 1, it, h, ox, oy, 0); LOT_shopBag(g, rx, top, rw, foot - 4 - LOT_footX(), h, mode, true, true); }
    else { const ry = tall ? by + 3 * (BH + 3) + 1 : top, rb = tall ? y + hh - LOT_footR() : Math.min(foot - 2 - LOT_footX(), LOT_popTop(y, hh, T)); if (it) LOT_altarLines(g, rx, ry, rw, rb, it, h, ox, oy, T); else LOT_shopBag(g, rx, ry, rw, rb, h, mode, true, true, T); }
    LOT_mystFoot(g, x, w, foot, it, T);
    LOT_end(g);
  } };
/** the altar's footer: what each device does (a finger's, with an item on the altar: what its lines do) */
function LOT_mystFoot(g, x, w, foot, it, T) {
  const F = (...a) => CAPS(TXS(...a)), fs = LOT_footTV(LOT_foot(F('mystic.foot.altar.mouse'), F('mystic.foot.altar.pad', 'bag.foot.back'), it && T ? (LOT_MYST.imp ? F(BLT_here() ? 'mystic.foot.preview' : 'mystic.foot.imprint.touch') : F('mystic.foot.enchant.touch', 'mystic.foot.another.touch')) : F('mystic.foot.tap.touch')), w - 14);   // (a TV: the normal font, the hints that won't fit dropped)
  LOT_footRows(g, x, w, foot, fs, LOT_rf(fs, w - 14, { align: 'center' }));
}
/** Seren's altar in pages: ALTAR (her portrait, the altar, its three services) and the bag, whose page holds the lines of
 *  what lies on the altar while something does (ENCHANT; IMPRINT while she waits for a power), as the bag's place does
 *  in the stack. An item put on the altar brings the ALTAR page back, IMPRINT turns to its powers, a tap on the empty
 *  altar turns to the bag. wide: a phone on its side (LOT_wide), the tabs down the rail; ALTAR has her portrait across
 *  the top, under it the altar on the left, its three services on the right, and the lines go in two columns where one
 *  won't hold them */
const LOT_mystTurn = (d, wrap, dry) => LOT_turn(2, LOT_MYST.page || 0, d, wrap, i => { LOT_MYST.page = i; }, dry);
function LOT_mystPaged(g, x, y, w, hh, h, T, wide = false) {
  LOT_UI.pg = true; const pad = 7, x0 = x + pad, RL = wide && LOT_railAt(x, y, w, hh, T, 2), lw = wide ? RL.x - x - 13 : w - 2 * pad, foot = y + hh - 10 - LOT_fu(), y0 = wide ? y + 20 : y + 23 + T, it = LOT_MYST.sel, pi = LOT_MYST.page || 0, ay = y0 + LOT_hdH('mystic', lw), ox = x0 + 22, oy = ay + 22;
  const aw = wide ? Math.floor((lw - 8) * .45) : lw;   // (the altar's width: on its side the services stand beside it, under her portrait, with room for TRANSMUTE (RARE IS THE LIMIT))
  LOT_tabs(g, x, y, w, T, RL, [CAPS(TX('mystic.tab.altar')), CAPS(TX(LOT_MYST.imp ? 'mystic.tab.imprint' : it ? 'mystic.tab.enchant' : 'bag.tab.bag'))], pi, i => { LOT_MYST.page = i; }, ['altar', 'mbag']);
  if (pi && it) LOT_altarLines(g, x0, y0, lw, foot - 3, it, h, ox, oy, T, wide);
  else if (pi) LOT_shopBag(g, x0, y0, lw, y + hh - LOT_footR(), h, { kind: 'mystic', sel: it, select: q => { LOT_MYST.select(q); if (q && LOT_MYST.sel === q) LOT_MYST.page = 0; } }, true, true, T, wide ? 'wide' : true);
  else {
    LOT_npcHeader(g, x0, y0, lw, 'mystic');
    if (!it) LOT_hot(x0, ay, aw, 44, LOT_act('altar', () => { LOT_MYST.page = 1; sfx('select', { vol: .4 }); }));
    LOT_altar(g, x0, ay, aw, 44, h, T, wide ? ay : ay + 48, () => { if (LOT_MYST.imp) LOT_MYST.page = 1; }, wide ? x0 + aw + 8 : x0, wide ? lw - aw - 8 : lw);
    if (wide) LOT_wallet(g, x0, ay + 50, h);
  }
  LOT_mystFoot(g, x, w, foot, it, T);
  LOT_end(g);
}
/** the altar at ax, ay (lw x ah): a void orb that breathes, runes turning around it, the item floating in its light; its
 *  three services (transmute, imprint, respec) from by down, BH = a finger T tall (13 at least), bw wide from bx (under
 *  it; beside it on a phone on its side). onImp: after IMPRINT is pressed. Returns the orb's [x, y] */
function LOT_altar(g, ax, ay, lw, ah, h, T, by, onImp, bx = ax, bw = lw, beside = T) {   // (beside: its lines stand in the bag's place)
  const it = LOT_MYST.sel, t = performance.now() / 1000, BH = UI_bh(Math.max(13, T));
  if (LOT_UI.active) LOT_UI.targets.push({ x: ax, y: ay, w: lw, h: ah, kind: 'anvil' });
  E.ui.box(g, ax, ay, lw, ah, { bg: ['#1a1030', '#08060e'], border: '#4a2a6a', shadow: false });
  const ox = ax + 22, oy = ay + ah / 2, pul = .5 + .5 * Math.sin(t * 2);
  px.blend(g, .25 + .15 * pul, 'add', () => px.disc(g, ox, oy, 15, '#6a30c0'));
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + t * .7; px.dot(g, ox + Math.cos(a) * 16, oy + Math.sin(a) * 6 + 8, i % 2 ? '#c890ff' : '#6a4a90'); }
  px.poly(g, [[ox - 8, ay + ah - 3], [ox + 8, ay + ah - 3], [ox + 5, ay + ah - 10], [ox - 5, ay + ah - 10]], '#3a2a4a'); px.rect(g, ox - 5, ay + ah - 10, 10, 1, '#6a5a7a');
  if (it) {
    const iy = ay + 4 + Math.round(Math.sin(t * 2.4) * 1.5); drawItemIconEx(g, it, ox - 16, iy, 2);
    const over = LOT_hot(ox - 16, iy, 32, 32, {}); if (over && !UI.keyNav) LOT_UI.tip = { it, anchor: [ox - 16, iy, 32, 32], o: { equipped: !!LOT_worn(h, it), compare: false } };
    const RN = CAPS(RARITY[it.rarity].name), nl = E.font.wrap(it.name, lw - 50), rw = lw - 48, sl = UI_lh(9), IL = CAPS(TX('mystic.level', { level: NUM(it.ilvl) })), LV = CAPS(TX('bag.level', { level: NUM(it.ilvl) }));
    const rl = [RN + '  •  ' + IL, RN + ' • ' + IL, RN + ' • ' + LV].find(q => E.font.width(q, UI_tv() ? {} : LOT_rf(q, rw)) <= rw) || (UI_tv() ? RN : LV);   // (shorter where it won't fit: on a TV in the normal font, else in the font it is drawn in; a narrow altar on its side)
    nl.forEach((l, i) => { const [lx, lo] = UI_rtl(ax + 44, lw - 50, { outline: false, shadow: '#05040a' }); E.font.text(g, l, lx, ay + 5 + i * sl, RARITY[it.rarity].color, lo); });   // (every row of the name: right to left from the altar's right edge)
    E.font.text(g, rl, ax + 44, ay + 7 + nl.length * sl, '#8a80a8', LOT_rf(rl, rw));
  } else {
    px.blend(g, .7, 'add', () => px.disc(g, ox, oy, 6, '#b070ff')); px.disc(g, ox, oy, 3, '#ecd8ff');
    const s = CAPS(TX('mystic.place')), L = UI_tv() ? E.font.wrap(s, lw - 48) : E.font.width(s, { font: 'tiny' }) <= lw - 48 ? [s] : E.font.wrap(s, lw - 48, { font: 'tiny' });   // (on a TV the normal font, on more lines where one won't do; a narrow altar too)
    L.forEach((l, i) => { const f = LOT_rf(l, lw - 48), st = UI_lh(9, f), [lx, lo] = UI_rtl(ax + 44, lw - 48, f); E.font.text(g, l, lx, oy - 3 - Math.round((L.length - 1) * st / 2) - UI_mid(f) + i * st, '#8a6aa8', lo); });   // (in the orb's middle; right to left from the altar's right edge)
  }
  const tcost = it && it.rarity < 2 ? LOT_COST.transmute(it) : 0, tm = it && it.rarity < 2 ? LOT_MATCOST.transmute(it) : null, rcost = LOT_COST.respec(h);
  LOT_costBtn(g, bx, by, bw, BH, CAPS(it ? (it.rarity >= 2 ? TX('mystic.transmute.limit') : TX('mystic.transmute.to', { rarity: RARITY[it.rarity + 1].name })) : TX('mystic.transmute')), tcost, tm, h, () => {
    if (!it) return LOT_say('mystic', 'pick'); if (it.rarity >= 2 || LOT_MYST.ench) return; if (!LOT_payAll(h, tcost, tm, 'mystic')) return;
    LOT_transmute(h, it); LOT_burst(ox, oy, RARITY[it.rarity].color, 18); sfx('powerup', { vol: .5 }); LOT_say('mystic', 'transmute'); LOT_served(h, 'mystic', it);
  }, { key: 'transmute', disabled: !it || it.rarity >= 2 || !!LOT_MYST.ench, color: '#3a2458', tip: [{ t: TX('mystic.transmute'), c: '#c890ff' }, { t: TX('mystic.transmute.desc'), c: '#c8c0d8' }] });
  const canImp = it && it.rarity >= 2 && it.rarity < 4 && !LOT_MYST.ench, nEss = it ? LOT_essFor(h, it).length : 0;
  LOT_btn(g, bx, by + BH + 3, bw, BH, CAPS(it && it.rarity === 4 ? TX('mystic.imprint.unique') : it && it.rarity < 2 ? TX('mystic.imprint.rare') : LOT_MYST.imp ? TX(beside ? 'mystic.imprint.choose' : 'mystic.imprint.choose_above') : it ? TX('mystic.imprint.fits', { count: nEss }) : TX('mystic.imprint')), () => {
    if (!it) return LOT_say('mystic', 'pick'); if (it.rarity === 4) return LOT_say('mystic', 'unique'); if (it.rarity < 2) return LOT_say('mystic', 'rare'); if (LOT_MYST.ench) return;
    if (!nEss) return LOT_say('mystic', 'noess'); LOT_unpledge(); LOT_MYST.imp = !LOT_MYST.imp; sfx('warp', { vol: .35 }); if (onImp) onImp();
  }, { key: 'imprint', disabled: !canImp, color: '#3a2430', active: LOT_MYST.imp, tip: [{ t: TX('mystic.imprint.tip'), c: '#ffb070' }, { t: TX('mystic.imprint.desc'), c: '#c8c0d8' }] });
  const pts = Object.entries(h.skills).reduce((a, [id, k]) => a + Math.max(0, (k.rank || 0) - PRG_FREE(h, id)), 0) + (Array.isArray(h.tree) ? h.tree.length : 0);   // what a respec would give back (nothing: no charge)
  LOT_btn(g, bx, by + 2 * (BH + 3), bw, BH, CAPS(TX(LOT_MYST.respecT > 0 ? 'mystic.respec.confirm' : 'mystic.respec.all', { gold: fmt(rcost) })), () => {
    if (pts <= 0) return; if (LOT_MYST.respecT <= 0) { LOT_MYST.respecT = 3; LOT_say('mystic', 'confirm'); return; }
    if (!LOT_pay(h, rcost, 'mystic')) return; LOT_MYST.respecT = 0; LOT_respec(h); LOT_burst(ox, oy, '#ecd8ff', 20); sfx('warp', { vol: .6 }); LOT_say('mystic', 'respec');
  }, { key: 'respec', disabled: pts <= 0, color: LOT_MYST.respecT > 0 ? '#5a2a3a' : '#2a2040', tip: [{ t: TX('mystic.respec'), c: '#c890ff' }, { t: TX('mystic.respec.desc'), c: '#c8c0d8' }] });
  return [ox, oy];
}
/** the altar's lines, from ly down to bottom: the essences to imprint, the enchant's choice, or the item's affixes to
 *  enchant (after the first, only that line may change again), one a row. T: a finger's rows, and a button at the foot
 *  that takes the item off the altar (the bag comes back) or leaves the essences. wide (a phone on its side): the lines
 *  in two columns where one won't hold them all */
function LOT_altarLines(g, ax, ly, lw, bottom, it, h, ox, oy, T = 0, wide = false) {
  const lastY = T ? bottom - T - 4 : bottom, tf = (s, o) => LOT_rf(s, lw - 4, o);
  // the line over them, in c: on as many rows as it needs, from the side the language starts from; returns the rows' growth
  // over the English one's
  const head = (s, c, dy = 0, w = lw - 4) => { const o = tf(s), R = E.font.width(s, o) <= w || !E.lang.big ? [s] : E.font.wrap(s, w, o), st = UI_lh(9, o), [lx, lo] = UI_rtl(ax + 2, lw - 4, o); R.forEach((l, i) => E.font.text(g, l, lx, ly + dy + i * st, c, lo)); return UI_up(o) + (R.length - 1) * st; };
  // where line i of n goes, from y down in rows rh tall: one a row, or (wide) two columns where one won't hold them. cw:
  // a line's width, mc: the letters a finger's row of it holds
  const rows = (n, y, rh) => {
    const gap = T ? 2 : 1, two = wide && n * (rh + gap) - gap > lastY - y, cw = two ? Math.floor((lw - 4) / 2) : lw, per = two ? Math.ceil(n / 2) : n;
    return { cw, bottom: y + per * (rh + gap) - gap, mc: T ? Math.floor((cw - 16) / 6) : 0, at: i => [ax + (i >= per ? cw + 4 : 0), y + (i % per) * (rh + gap)] };
  };
  if (LOT_MYST.imp) {
    const list = LOT_essFor(h, it), ic = LOT_COST.imprint(it), im = LOT_MATCOST.imprint(it), rh = T || UI_bh(12), up = head(CAPS(TX('mystic.imprint')), '#ffb070');
    if (!T) { const cn = CAPS(TX('mystic.cancel')), cw = LOT_btnW(cn, 44); LOT_btn(g, ax + lw - cw, ly - 2, cw, UI_bh(10), cn, () => { LOT_unpledge(); LOT_MYST.imp = false; }, { key: 'impx', color: '#2a2040' }); }
    ly += (T ? 12 : 9) + up;
    if (!list.length) { const s = CAPS(TX('mystic.no_essence', { slot: SLOT_NAMES[it.slot] })), o = tf('', {}); const [lx, lo] = UI_rtl(ax + 2, lw - 4, o); E.font.wrap(s, lw - 4, o).forEach((l, i) => E.font.text(g, l, lx, ly + 2 + i * UI_lh(o.font ? 8 : 9, o), '#8a80a8', lo)); }
    // Every rank of every trigger can be in the stash at once. Once full, use the bag's scrolling
    // and focus rules for one broad column. A flick through the list can never buy a power.
    const L = rows(list.length, ly, rh), gap = T ? 2 : 1;
    const G = L.bottom > lastY && list.length ? LOT_grid('ess', 'btn:ess', list.length, lw, rh + gap, ly, lastY + gap, 1) : null;
    if (G?.max) { G.at = [ax, ly, lw, G.vis * G.S]; LOT_gridBar(g, G, ax + lw - 5); }
    list.forEach(([id, n], i) => {
      if (G && (i < G.r0 || i >= G.r0 + G.vis)) return;
      const p = powerSpec(id), [bx, by] = G ? [ax, ly + (i - G.r0) * G.S] : L.at(i);
      const name = LOT_essName(p), touch = BLT_here() && LOT_lifts(), again = touch && LOT_pledged(id, it, h, ic);
      LOT_costBtn(g, bx, by, G ? lw - 6 : L.cw, rh, again ? TX('smith.seal', { power: name }) : name, ic, im, h, () => {
        if (it !== LOT_MYST.sel || !LOT_MYST.imp) return;
        // A finger cannot hover. Let it compare any two rows without spending the second essence.
        if (BLT_here() && LOT_lifts() && (!again || again !== LOT_UI.confirm)) { LOT_pledge(id, it, h, ic); return; }
        LOT_unpledge(); if (!LOT_imprint(h, it, id, 'mystic', ic)) return;
        LOT_MYST.imp = false; LOT_burst(ox, oy, '#ff9a3a', 20); LOT_burst(ox, oy, '#fff0a0', 10); sfx('powerup', { vol: .55 }); LOT_say('mystic', 'imprint'); LOT_served(h, 'mystic', it);
      }, { key: 'ess' + i, scroll: G, offer: true, active: !!again, color: '#3a2430', tail: n > 1 ? ' x' + NUM(n) : '', tip: [{ t: name, c: '#ffb070' }, { t: p.desc, c: '#ff9a4a' }, { t: TX(again ? 'mystic.imprint.again' : 'mystic.imprint.this'), c: '#c8c0d8' }] });   // (tail: kept whole after a name that gives way)
    });
  } else if (LOT_MYST.ench) {
    const E0 = LOT_MYST.ench, rh = T || UI_bh(11), opts = [E0.cur].concat(E0.opts); ly += (T ? 12 : 8) + head(CAPS(TX('mystic.choose')), '#c890ff');
    const L = rows(opts.length, ly, rh);
    opts.forEach((a, i) => {
      const rt = LOT_rangeText(it, a), keep = n => i ? n : TXCAPS('mystic.keep', {}, { line: n }), tail = rt ? '  ' + rt : '', room = L.cw - 10 - E.font.width(tail);   // the roll's range always shows: the name gives way
      let base = keep(affixText(a)); if (E.font.width(base) > room) base = keep(LOT_fit(affixText(a), room - E.font.width(keep(''))));
      const label = base + tail, [bx, by] = L.at(i);
      if (by + rh > lastY) return;
      LOT_btn(g, bx, by, L.cw, rh, label, () => { it.affixes[E0.idx] = a; it.enchIdx = E0.idx; it.enchants = (it.enchants || 0) + 1; if (it.rarity === 1) nameItem(it, rnd); LOT_MYST.ench = null; LOT_refit(h, it); LOT_burst(ox, oy, '#c890ff', 14); sfx('chime', { vol: .5 }); LOT_say('mystic', 'chosen'); LOT_served(h, 'mystic', it); },
        { key: 'opt' + i, color: i ? '#3a2458' : '#2a2438' });
    });
  } else if (it.rarity === 4) head(CAPS(TX('mystic.enchant.unique')), '#8a80a8', 2);
  else if (!it.affixes.length) head(CAPS(TX('mystic.enchant.none')), '#8a80a8', 2);
  else {
    const cost = LOT_COST.enchant(it), em = LOT_MATCOST.enchant(it), S = LOT_stash(h), s0 = CAPS(TX('mystic.enchant.cost', { gold: fmt(cost), count: em.dust, dust: '+' + E.lang.num(em.dust) })), rh = T || UI_bh(11);
    const s = UI_tv() && E.font.width(s0) > lw - 4 ? CAPS(TX('mystic.enchant.cost_short', { gold: fmt(cost), count: em.dust, dust: '+' + E.lang.num(em.dust) })) : s0;   // (shorter on a TV, in the normal font)
    ly += (T ? 12 : 8) + head(s, h.gold >= cost && (S.mats.dust || 0) >= em.dust ? '#c890ff' : '#c87a8a');
    const L = rows(it.affixes.length, ly, rh);
    it.affixes.forEach((a, i) => {
      const [bx, by] = L.at(i); if (by + rh > lastY) return; const locked = it.enchIdx !== undefined && it.enchIdx !== i, mk = locked ? '' : UI_ON, label = statText(a.stat, a.v);
      LOT_btn(g, bx, by, L.cw, rh, mk + LOT_fit(label, L.cw - 10 - E.font.width(mk)), () => {
        if (locked) return; if (!LOT_payAll(h, cost, em, 'mystic')) return; LOT_MYST.ench = { idx: i, cur: a, opts: LOT_enchantOptions(it, i) }; LOT_burst(ox, oy, '#b070ff', 10); sfx('warp', { vol: .4 }); LOT_say('mystic', 'enchant');
      }, { key: 'aff' + i, disabled: locked, color: '#2a2040', tip: locked ? [{ t: TX('mystic.enchant.locked'), c: '#9a90b0' }, { t: TX('mystic.enchant.locked_desc'), c: '#c8c0d8' }] : [{ t: TX('mystic.enchant.tip', { gold: fmt(cost), count: em.dust }), c: '#c890ff' }, { t: TX('mystic.enchant.desc'), c: '#c8c0d8' }] });
    });
  }
  // a finger's way back: the essences give way to the lines, the lines to the bag (none while a choice is open: it is paid)
  if (T && !LOT_MYST.ench) LOT_btn(g, ax, bottom - T, lw, T, UI_BACK + CAPS(TX(LOT_MYST.imp ? 'mystic.cancel' : 'bag.your_bag')), () => { if (LOT_MYST.imp) { LOT_unpledge(); LOT_MYST.imp = false; } else LOT_MYST.sel = null; }, { key: LOT_MYST.imp ? 'impx' : 'mbag', color: '#2a2040' });
}

/* =============================================================================
 * THE STASH: the chest in Emberhold (56-town opens it: UI.open('stash')). Four tabs of forty, kept in h.stash with the
 * materials and essences (saved: 'stash' is a save key). A click moves an item between the bag and the stash (shift
 * too), a drag places it on a cell or a tab, a right-click wears it. Old saves (no stash, or a bare list) are fitted.
 * ============================================================================= */
const LOT_STASH_TABS = 4, LOT_STASH_N = 40, LOT_ST = { tab: 0, openT: 0, bump: 0, motes: [] }, LOT_STASH_OK = new WeakSet();
/** the stash, made whole: { tabs: [4 x 40 cells, null when empty], mats: {}, ess: {} }. Items kept there get uids
 *  above every new one (the save's own uid scan only knows the bag and the gear) */
function LOT_stash(h) {
  let S = h.stash;
  if (S && LOT_STASH_OK.has(S)) return S;
  if (Array.isArray(S)) { const items = S.filter(Boolean); S = { tabs: [] }; for (let i = 0; i < items.length; i += LOT_STASH_N) S.tabs.push(items.slice(i, i + LOT_STASH_N)); }
  if (!S || typeof S !== 'object') S = {};
  if (!Array.isArray(S.tabs)) S.tabs = [];
  while (S.tabs.length < LOT_STASH_TABS) S.tabs.push([]);
  let mx = 0;
  for (const T of S.tabs) for (let i = 0; i < LOT_STASH_N; i++) { if (!T[i]) T[i] = null; else { itemNamed(T[i]); if (typeof T[i].uid === 'number') mx = Math.max(mx, T[i].uid); } }   // (itemNamed: a save's item takes its name getter)
  if (mx >= itemUid) itemUid = mx + 1;
  S.mats = S.mats && typeof S.mats === 'object' ? S.mats : {}; S.ess = S.ess && typeof S.ess === 'object' ? S.ess : {};
  h.stash = S; LOT_STASH_OK.add(S); return S;
}
const LOT_stashFree = (S, t) => S.tabs[t].indexOf(null);
const LOT_stashCount = (S, t) => S.tabs[t].reduce((a, q) => a + (q ? 1 : 0), 0);
/** from the bag (or off him, into an empty cell) into the stash: tab t, cell i (or the first free cell of t, then of the
 *  other tabs). A filled cell swaps: its item goes into the bag where this one was */
function LOT_toStash(h, it, t = LOT_ST.tab, i) {
  const S = LOT_stash(h); if (!it) return false;
  let tt = t, j = i;
  if (j === undefined) { j = LOT_stashFree(S, tt); for (let k = 1; j < 0 && k < LOT_STASH_TABS; k++) { tt = (t + k) % LOT_STASH_TABS; j = LOT_stashFree(S, tt); } }
  if (j < 0) { notify(CAPS(TX('stash.full')), '#ff8a7a', 1.4); sfx('cancel', { vol: .4 }); return false; }
  const bi = h.bag.indexOf(it), prev = S.tabs[tt][j]; if (prev === it) return false;
  if (bi < 0 && (prev || !LOT_worn(h, it))) return false;
  if (!LOT_take(h, it)) return false;
  S.tabs[tt][j] = it; it._new = false; if (prev) { h.bag.splice(Math.min(bi, h.bag.length), 0, prev); prev._new = true; }
  if (tt !== LOT_ST.tab) LOT_ST.tabFlash = { t: tt, k: .6 };
  LOT_ST.bump = .35; SAV_changed(h); sfx('pickup', { vol: .4, pitch: .85 }); return true;
}
/** from the stash into the bag (at bag index j, or the end). A full bag swaps with the item at j */
function LOT_fromStash(h, t, i, j) {
  const S = LOT_stash(h), it = S.tabs[t][i]; if (!it) return false;
  if (h.bag.length >= BAG_MAX) {
    if (j !== undefined && h.bag[j]) { const o = h.bag[j]; h.bag[j] = it; S.tabs[t][i] = o; SAV_changed(h); sfx('pickup', { vol: .4 }); LOT_ST.bump = .35; return true; }
    notify(CAPS(TX('bag.full')), '#ff8a7a', 1.2); sfx('cancel', { vol: .4 }); return false;
  }
  S.tabs[t][i] = null; h.bag.push(it); if (j !== undefined) LOT_moveBag(h, it, j); else { SAV_changed(h); sfx('pickup', { vol: .4, pitch: 1.1 }); }
  LOT_ST.bump = .35; return true;
}
/** a stashed item straight onto him; what it replaces takes its cell */
function LOT_stashWear(h, t, i, slot) {
  const S = LOT_stash(h), it = S.tabs[t][i]; if (!it) return; slot = slot || LOT_slotFor(h, it);
  if (!LOT_fits(it, slot)) { notify(CAPS(TX('bag.wrong_slot', { slot: SLOT_NAMES[it.slot] })), '#ff9a7a', 1.2); return; }
  const old = h.gear[slot]; h.gear[slot] = it; S.tabs[t][i] = old || null; it._new = false; SAV_changed(h);
  refreshPowers(h); computeStats(h); dressHero(h); sfx('pickup', { vol: .5 }); if (it.rarity >= 3) sfx('powerup', { vol: .35, pitch: 1.4 });
}
function LOT_stashDrop(h, t, i, T) {
  const S = LOT_stash(h), it = S.tabs[t][i]; if (!it || !T) return;
  if (T.kind === 'bag') LOT_fromStash(h, t, i, T.i);
  else if (T.kind === 'stash') { const o = S.tabs[T.tab][T.i]; S.tabs[T.tab][T.i] = it; S.tabs[t][i] = o || null; sfx('select', { vol: .3 }); }
  else if (T.kind === 'stashTab' && T.tab !== t) { const j = LOT_stashFree(S, T.tab); if (j < 0) { notify(CAPS(TX('stash.tab_full')), '#ff8a7a', 1.2); return; } S.tabs[T.tab][j] = it; S.tabs[t][i] = null; LOT_ST.tabFlash = { t: T.tab, k: .6 }; sfx('pickup', { vol: .4, pitch: .85 }); }
  else if (T.kind === 'slot') LOT_stashWear(h, t, i, T.slot);
  if (T.kind === 'stash' || T.kind === 'stashTab') SAV_changed(h);
}
/** the chest: dark planks, iron bands and corners, a brass lock. The lid swings back on its hinge (a little overshoot)
 *  and shows its inside; the mouth is dark and full of gold that catches a warm light; motes rise out of it. It hops
 *  when something goes in or out */
function LOT_chestDraw(g, x, y, open) {
  const W = 34, wood = E.tones('#7a4a2e'), iron = E.tones('#5e6072'), brass = E.tones('#d8a040'), bx = x, BH = 13, by = y + 17, o = clamp(open, 0, 1.25), hinge = by - 4;
  if (o < .12) {   // shut: the lid's top and its front face
    px.rect(g, bx - 1, by - 9, W + 2, 10, wood.deep); px.rect(g, bx, by - 8, W, 2, wood.lt); px.rect(g, bx, by - 6, W, 5, wood.base); px.rect(g, bx, by - 2, W, 1, wood.sh);
    for (const q of [5, W - 8]) { px.rect(g, bx + q, by - 9, 3, 10, iron.sh); px.rect(g, bx + q, by - 9, 1, 10, iron.lt); }
  } else {
    const lh = Math.round(3 + 10 * Math.min(1, o)), top = hinge - lh - Math.round(Math.max(0, o - 1) * 8);
    px.blend(g, .28 * Math.min(1, o), 'add', () => px.poly(g, [[bx + 4, hinge], [bx + W - 4, hinge], [bx + W + 3, top - 7], [bx - 3, top - 7]], '#ffb040'));   // light pouring up behind the lid
    px.rect(g, bx - 1, top, W + 2, hinge - top + 1, wood.deep); px.rect(g, bx, top + 1, W, hinge - top - 1, wood.sh);   // the lid's inside
    for (let yy = top + 3; yy < hinge - 1; yy += 3) px.rect(g, bx, yy, W, 1, wood.deep);
    for (const q of [5, W - 8]) px.rect(g, bx + q, top, 3, hinge - top + 1, iron.deep);
    px.rect(g, bx - 1, top, W + 2, 1, wood.lt);   // its edge catches the light
    px.rect(g, bx, hinge, W, by - hinge, '#160a06');   // the mouth, and the hoard in it
    for (let i = 0; i < 9; i++) { const cx = bx + 3 + i * 3.4, k = (Math.floor(performance.now() / 180) + i * 5) % 11; px.rect(g, cx, by - 2 - (i % 2), 2, 1, i % 3 ? '#e8a830' : '#ffd23a'); if (k === 0) px.dot(g, cx, by - 3 - (i % 2), '#fffbe0'); }
    px.blend(g, .35 * Math.min(1, o), 'add', () => px.rect(g, bx + 1, hinge, W - 2, by - hinge, '#ff9a2a'));
  }
  // the body: planks, bands, corners, the lock
  px.rect(g, bx - 1, by, W + 2, BH + 1, wood.deep); px.rect(g, bx, by + 1, W, BH - 1, wood.base); px.rect(g, bx, by + 1, W, 1, wood.lt);
  for (const r of [5, 9]) px.rect(g, bx, by + r, W, 1, wood.sh);
  for (const q of [5, W - 8]) { px.rect(g, bx + q, by, 3, BH + 1, iron.sh); px.rect(g, bx + q, by, 1, BH + 1, iron.lt); px.dot(g, bx + q + 1, by + 3, iron.hi); px.dot(g, bx + q + 1, by + BH - 3, iron.hi); }
  for (const cx of [bx - 1, bx + W - 2]) { px.rect(g, cx, by + BH - 2, 3, 3, iron.base); px.dot(g, cx + 1, by + BH - 2, iron.hi); }
  const lk = bx + W / 2 - 2; px.rect(g, lk, by, 5, 6, brass.deep); px.rect(g, lk + 1, by + 1, 3, 4, brass.base); px.dot(g, lk + 1, by + 1, brass.hi); px.rect(g, lk + 2, by + 3, 1, 2, '#2a1808');
  // motes rising out of it
  for (const m of LOT_ST.motes) { const a = Math.min(1, m.t * 3, (m.max - m.t) * 2) * Math.min(1, o); if (a > 0) px.blend(g, a, 'add', () => px.dot(g, bx + W / 2 + m.x, hinge - m.y, m.c)); }
}
LOT_PANELS.stash = { title: CAPS(TX('stash.title')), hotkeyPanel: true, w: (W, H) => LOT_wide('stash', W, H) ? LOT_wideW(W) : Math.min(W - 8, 480), h: (W, H) => { const f = LOT_tallOf(LOT_NEED.stash, W, H); return f ? f.h : Math.min(H - 8, LOT_wide('stash', W, H) ? H : 262); },
  open() { LOT_UI.focus = null; LOT_UI.press = null; LOT_UI.sc = {}; LOT_ST.page = 0; LOT_ST.openT = 0; LOT_ST.motes.length = 0; if (UI_hero()) LOT_stash(UI_hero()); sfx('door', { vol: .4 }); },
  close() { LOT_UI.press = null; if (typeof saveGame === 'function') saveGame(); },   // what went in is kept, even if the tab closes now
  back: () => LOT_back(),
  flicks(dir) { return LOT_paged('stash') && LOT_flicks(LOT_stashTurn, dir); },
  update() {
    const pgd = LOT_paged('stash'); if (pgd) LOT_flickPage(LOT_stashTurn);
    LOT_update(); const dt = LOT_UI.rdt; LOT_ST.openT += dt; LOT_ST.bump = Math.max(0, LOT_ST.bump - dt); if (LOT_ST.tabFlash) LOT_ST.tabFlash.k -= dt;
    if (Math.random() < dt * 6) LOT_ST.motes.push({ x: (Math.random() - .5) * 22, y: 0, vy: 8 + Math.random() * 10, t: 0, max: .8 + Math.random() * .8, c: Math.random() < .3 ? '#fff0b0' : '#ffb040' });
    for (let i = LOT_ST.motes.length - 1; i >= 0; i--) { const m = LOT_ST.motes[i]; m.t += dt; m.y += m.vy * dt; m.x += Math.sin(m.t * 5 + i) * 4 * dt; if (m.t > m.max) LOT_ST.motes.splice(i, 1); }
    const pg = pageStep(); if (pg && pgd) LOT_stashTurn(pg, true); else if (pg) { LOT_ST.tab = (LOT_ST.tab + pg + LOT_STASH_TABS) % LOT_STASH_TABS; sfx('select', { vol: .4 }); }   // (L1 R1, Tab; in pages the bag is one more)
  },
  wheel(d) { if (LOT_gridWheel(d)) return; const s = LOT_wheelStep(d); if (!s) return; if (LOT_paged('stash')) { LOT_stashTurn(s, true); return; } LOT_ST.tab = (LOT_ST.tab + s + LOT_STASH_TABS) % LOT_STASH_TABS; sfx('select', { vol: .3 }); },
  draw(g, x, y, w, hh) {
    const h = UI_hero(); if (!h) return; LOT_begin(this, x, y, w, hh);
    // held upright the chest and its tabs stand over the bag, full width; T: a finger's size (upright, or a touch screen,
    // where on its side the tabs go beside the chest so its grid keeps a finger's cells)
    const fit = LOT_tallOf(LOT_NEED.stash), wT = !fit && LOT_wide('stash'); if (fit && fit.paged) return LOT_stashPaged(g, x, y, w, hh, h, fit.T);
    if (wT) return LOT_stashPaged(g, x, y, w, hh, h, wT, true);   // (on its side, where the layout below would not hold a finger)
    const tall = !!fit, T = fit ? fit.T : LOT_F(), side = T && !tall;
    const S = LOT_stash(h), pad = 7, top = y + 19, lw = tall ? w - pad * 2 : Math.floor((w - pad * 2 - 8) * .5), rx = tall ? x + pad : x + pad + lw + 8, rw = x + w - pad - rx, foot = y + hh - 10 - LOT_fu();
    const nx = LOT_chestHead(g, x + pad, top, lw, h, side), fx = LOT_footX();   // (fx: the footer's rows over its one)
    // the tabs (an item dragged onto one goes into it): under the chest, or beside it on a touch screen on its side
    const th = UI_bh(Math.max(12, T)), ty = side ? top + 21 + UI_up() : top + 40 + 2 * UI_up() + LOT_keptX(lw), tx0 = side ? nx : x + pad, tw = Math.floor((x + pad + lw - tx0 - 6) / LOT_STASH_TABS);
    for (let t = 0; t < LOT_STASH_TABS; t++) {
      const tx = tx0 + t * (tw + 2), n = LOT_stashCount(S, t);
      if (LOT_UI.active) LOT_UI.targets.push({ x: tx, y: ty, w: tw, h: th, kind: 'stashTab', tab: t });
      LOT_tabBtn(g, tx, ty, tw, ROMAN(t + 1) + '  ' + NUM(n), LOT_ST.tab === t, () => { LOT_ST.tab = t; }, 'st' + t, th);
      LOT_tabFlash(g, t, tx, ty, tw, th);
    }
    // the grid of the open tab
    const gy = ty + th + 3, cols = 8, rows = LOT_STASH_N / cols, CS = tall ? LOT_bagCS(T, lw) : clamp(Math.min(Math.floor(lw / cols), Math.floor((foot - 3 - fx - gy) / rows)), 14, T ? Math.max(26, T + 2) : 26), gx = x + pad + Math.floor((lw - CS * cols) / 2);
    LOT_stashCells(g, gx, gy, cols, rows, CS, h);
    // the bag, on the right (under the chest held upright): a click stores
    LOT_shopBag(g, rx, tall ? gy + rows * CS + 8 : top, rw, tall ? y + hh - LOT_footR() : Math.min(foot - 4 - fx, LOT_popTop(y, hh, T)), h, { kind: 'stash', select: it => LOT_toStash(h, it) }, false, false, T);
    LOT_stashFoot(g, x, w, foot, false);
    LOT_end(g);
  } };
/** the stash's footer: what each device does (pg: in pages, where a drag scrolls, so a finger's says nothing of placing) */
function LOT_stashFoot(g, x, w, foot, pg) {
  const F = (...a) => CAPS(TXS(...a)), fs = LOT_footTV(LOT_foot(F('stash.foot.move.mouse', 'stash.foot.place', 'stash.foot.wear.mouse', 'stash.foot.next.mouse'), F('stash.foot.move.pad', 'stash.foot.wear.pad', 'bag.foot.tabs'), pg ? F('stash.foot.tap.touch') : F('stash.foot.tap.touch', 'stash.foot.place')), w - 14);   // (a TV: the normal font, the hints that won't fit dropped)
  LOT_footRows(g, x, w, foot, fs, LOT_rf(fs, w - 14, { align: 'center' }));
}
/** the chest at x, top (it opens, it hops when something goes in or out), its name, what it holds and the materials, in
 *  lw. side: a touch screen on its side, two lines. Returns where its words begin */
function LOT_chestHead(g, x, top, lw, h, side) {
  const S = LOT_stash(h), u = clamp(LOT_ST.openT / .45, 0, 1), open = clamp(E.ease.outBack(u) + Math.sin(Math.min(1, LOT_ST.bump / .35) * Math.PI) * .25, 0, 1.2);
  E.ui.box(g, x, top, 42, 36, { bg: ['#2a1c14', '#0e0806'], border: '#5a4030', shadow: false });
  LOT_chestDraw(g, x + 4, top + 3, open);
  const up = UI_up(), nx = x + 48, total = S.tabs.reduce((a, q, t) => a + LOT_stashCount(S, t), 0), kept = NUM(total) + ' / ' + NUM(LOT_STASH_TABS * LOT_STASH_N), my = side ? top + 11 + up : top + 21 + 2 * up, ts = CAPS(TX('stash.head'));   // (up: each row's growth where the letters are taller)
  E.font.text(g, ts, nx, top + 1, GOLD, { outline: false, shadow: '#05040a' });
  if (side) E.font.text(g, kept, nx + E.font.width(ts) + 6, top + (E.lang.big ? 1 : 2), '#8a80a8', { font: 'tiny', outline: false });
  else { const [R, f, st] = LOT_keptRows(lw); R.forEach((s, i) => E.font.text(g, s, nx, top + 11 + up + i * st, '#8a80a8', f)); }   // (shorter on a TV, in the normal font; elsewhere on a second row where one won't hold it)
  const my2 = side ? my : my + LOT_keptX(lw), ma = CAPS(TX('stash.materials')), mo = LOT_rf(ma, 60); E.font.text(g, ma, nx, my2, '#9a90b0', mo); LOT_matsRow(g, nx + (mo.font ? Math.max(40, E.font.width(ma, mo) + 4) : E.font.width(ma) + 6), my2, h);
  return nx;
}
/** the chest's line under its name (lw: the head's width; its words from 48 px in): what it holds and that it keeps it
 *  safe, in rows no wider than its room ([rows, font, step]). On a TV in the normal font, the safe words shorter or gone
 *  where they won't fit; elsewhere one row where it fits (as English has it), else two */
function LOT_keptRows(lw) {
  const S = UI_hero() ? LOT_stash(UI_hero()) : null, total = S ? S.tabs.reduce((a, q, t) => a + LOT_stashCount(S, t), 0) : 0, kept = NUM(total) + ' / ' + NUM(LOT_STASH_TABS * LOT_STASH_N), rw0 = lw - 48 + 6, K = CAPS(TX('stash.kept', { kept }));   // (its room: to the bag's column, less 2 px)
  if (UI_tv()) { const s = [K + '  •  ' + CAPS(TX('stash.safe')), K + '  •  ' + CAPS(TX('stash.safe_short')), K].find(q => E.font.width(q) <= rw0 - 6) || kept, f = LOT_rf(s, rw0 - 6); return [[s], f, UI_lh(9, f)]; }   // (on a TV as it was: the column's own width)
  const f = LOT_rf(K + '  •  ' + CAPS(TX('stash.safe')), rw0); return [UI_hintRows([K, CAPS(TX('stash.safe'))], rw0, f), f, UI_lh(f.font ? 7 : 9, f)];
}
/** the pixels the chest's line takes over its one row (0 where one holds it, as in English) */
const LOT_keptX = lw => { const [R, , st] = LOT_keptRows(lw); return (R.length - 1) * st; };
/** a tab that just took an item (LOT_toStash into another tab) glows a moment */
function LOT_tabFlash(g, t, tx, ty, tw, th) { const F = LOT_ST.tabFlash; if (F && F.t === t && F.k > 0) px.blend(g, F.k, 'add', () => px.rect(g, tx + 1, ty + 1, tw - 2, th - 2, '#ffd36a')); }
/** the open tab's cells in their frame, cols x rows of CS from gx, gy. G: in pages, its grid (LOT_grid): the forty flow
 *  into its columns, the rows from its first shown */
function LOT_stashCells(g, gx, gy, cols, rows, CS, h, G = null) {
  const S = LOT_stash(h), T0 = LOT_ST.tab, i0 = G ? G.r0 * cols : 0, n = Math.min(cols * rows, LOT_STASH_N - i0), sc = G && G.sc; if (sc) sc.at = [gx, gy, cols * CS, rows * CS];
  E.ui.box(g, gx - 2, gy - 2, CS * cols + 3, CS * rows + 3, { bg: ['#1a1410', '#0a0806'], border: '#3a2c20', shadow: false });
  for (let k = 0; k < n; k++) {
    const i = i0 + k, it = S.tabs[T0][i], cx = gx + (k % cols) * CS, cy = gy + Math.floor(k / cols) * CS;
    LOT_itemCell(g, cx, cy, CS - 1, it, { key: 'stash:' + T0 + ':' + i, target: { kind: 'stash', tab: T0, i }, cmp: true, seam: 1, sc,
      click: () => LOT_fromStash(h, T0, i), alt: () => LOT_stashWear(h, T0, i), drop: T => LOT_stashDrop(h, T0, i, T), verbs: LOT_verbs('stashed'), tipO: { hint: LOT_hints(h, 'stashed', !!sc) } });
  }
}
/** the stash in pages: its four tabs and the bag, I | II | III | IV | BAG (each tab a drop target still); L1 R1 go round
 *  the five as they went round the four. A tab's page: the chest over its forty cells; BAG: a tap on an item pops up
 *  STORE (into the tab shown last). wide: a phone on its side (LOT_wide), the tabs down the rail, the cells in ten
 *  columns */
const LOT_stashPage = () => LOT_ST.page ? 4 : LOT_ST.tab;
const LOT_stashGo = i => { LOT_ST.page = i === 4 ? 1 : 0; if (i < 4) LOT_ST.tab = i; };
const LOT_stashTurn = (d, wrap, dry) => LOT_turn(5, LOT_stashPage(), d, wrap, LOT_stashGo, dry);
function LOT_stashPaged(g, x, y, w, hh, h, T, wide = false) {
  LOT_UI.pg = true; const S = LOT_stash(h), pad = 7, x0 = x + pad, RL = wide && LOT_railAt(x, y, w, hh, T, 5), lw = wide ? RL.x - x - 13 : w - 2 * pad, foot = y + hh - 10 - LOT_fu(), bot = y + hh - LOT_footR(), y0 = wide ? y + 20 : y + 23 + T, pi = LOT_stashPage();
  const tabs = LOT_tabs(g, x, y, w, T, RL, [0, 1, 2, 3].map(t => ROMAN(t + 1) + '  ' + NUM(LOT_stashCount(S, t))).concat(CAPS(TX('bag.tab.bag'))), pi, LOT_stashGo, ['st0', 'st1', 'st2', 'st3', 'sbag']);
  tabs.slice(0, LOT_STASH_TABS).forEach(([tx, ty, tw, th], t) => { if (LOT_UI.active) LOT_UI.targets.push({ x: tx, y: ty, w: tw, h: th, kind: 'stashTab', tab: t, rail: wide }); LOT_tabFlash(g, t, tx, ty, tw, th); });   // (rail: beside the bag, no place a flick drops an item: updateUI)
  if (pi === 4) LOT_shopBag(g, x0, y0, lw, bot, h, { kind: 'stash', select: it => LOT_toStash(h, it) }, false, false, T, wide ? 'wide' : true);
  else {
    LOT_chestHead(g, x0, y0, lw, h, false);
    const gy = y0 + 42 + 2 * UI_up() + LOT_keptX(lw), G = LOT_grid('stash', 'stash:' + LOT_ST.tab + ':', LOT_STASH_N, lw, T, gy, bot, wide ? 10 : 8), gx = x0 + G.x0;
    LOT_stashCells(g, gx, gy, G.cols, G.vis, G.S, h, G); if (G.max) LOT_gridBar(g, G, gx + G.cols * G.S);
  }
  LOT_stashFoot(g, x, w, foot, true);
  LOT_end(g);
}

/* the loot panels' state for tests and tools (window.__edLoot is started in 41-loot.js) */
Object.assign(window.__edLoot, { ui: LOT_UI, shop: LOT_SHOP, smith: LOT_SMITH, mystic: LOT_MYST, stashUI: LOT_ST, stash: () => LOT_stash(ED.hero), toStash: (it, t, i) => LOT_toStash(ED.hero, it, t, i), fromStash: (t, i, j) => LOT_fromStash(ED.hero, t, i, j), salvage: it => LOT_salvage(ED.hero, it), yield: LOT_yield, imprint: (it, id) => LOT_imprint(ED.hero, it, id),
  /** put on a legendary with power id, or the unique id: __edLoot.wear('emberwheel') */
  wear(id) { const h = ED.hero, d = Math.max(1, h.maxDepth || 1), pw = REG.powers[id], it = REG.uniques[id] ? makeItem({ unique: id, ilvl: d }) : pw ? makeItem({ rarity: 3, power: id, slot: (pw.slots && pw.slots[0]) || 'weapon', ilvl: d }) : null; if (!it) return null; h.bag.push(it); equip(h, it, LOT_slotFor(h, it)); return it.name; } });
