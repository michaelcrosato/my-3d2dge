/* ---------- the list view's pad (A1 made the view: its scene, follow() and to() in 99-start.js, its keys LIST_KEYS) ----------
 * The keys and the mouse use the list as a web page (Tab, Enter, the arrows and Space are the browser's). A pad has
 * none of those, so its d-pad up and down focus the previous or the next link (the bar's, the jump bar's and the
 * list's, in the page's order), scrolled to, and ✕ follows the focused one; ○ goes back to the hall. Each has an
 * action of its own, never start or pause, to which the engine adds its menu's keys */
/** the links the pad steps through: the bar's, then the page's own (the jump bar's and the list's) */
const listLinks = () => [...document.querySelectorAll('#front-bar a, main a')].filter(a => a.offsetParent !== null);
/** step the focus to the previous (-1) or next (1) link, round the page */
function listStep(d) {
  const all = listLinks(); if (!all.length) return;
  const i = all.indexOf(document.activeElement), a = all[i < 0 ? (d > 0 ? 0 : all.length - 1) : (i + d + all.length) % all.length];
  a.focus({ preventScroll: true }); if (a.scrollIntoView) a.scrollIntoView({ block: 'center' });
}
/** the pad, each step of the list scene */
function listPad() {
  const I = game.input;
  if (I.pressed('prev')) listStep(-1);
  if (I.pressed('next')) listStep(1);
  if (I.pressed('follow')) { const a = document.activeElement; if (a && a.tagName === 'A' && listLinks().includes(a)) a.click(); }
}
