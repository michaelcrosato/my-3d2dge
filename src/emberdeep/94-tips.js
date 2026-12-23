/* =============================================================================
 * TIPS: one-time hints, each shown once per save (h.tips), at the moment it matters
 * A tip never talks over a title: it waits for the level card to fade, for a boss's name card to pass and for a
 * boss's fall to be seen (its column of light, its chest). A dead hero gets none: the death screen is his.
 * Its words are lines (94-tips.lines.json: tip.<tip's id>.<what it says>, a sentence each; DESIGN.md, Words): TXS joins a
 * tip's sentences as the notice's segments, CAPS sets them in capitals, and a sentence for one device (.mouse .pad .touch)
 * shows on that device only. The tip's own id (h.tips) is a save key, not a line.
 * ============================================================================= */
let TIP_hold = 0;   // game.real until which tips wait (a boss's roar and name card, a boss's fall)
/** tip id (its save key) shows text once per save: a string, or a function that makes it (made only when it shows) */
/** no tip is said now: in the two depths that open the game what is new shows itself (59-opening.js, 3). None is spent, so it comes later */
const tipHush = () => !!(ED.L && ED.L.rec && ED.L.rec.stage);
function tip(id, text, color = '#bff6ff', dur = 5) {
  const h = ED.hero; if (!h || ED.demo || HUB.active || PTY.vs || tipHush() || (h.bot && !ED.demo && BOT_RUN.on) || !h.alive || h.dead) return;   // (a tip put off is not spent: it can come later; none in a 52in1 round, nor in versus)
  h.tips = h.tips || []; if (h.tips.includes(id)) return;
  // a boss that just fell holds them too: its kill hands out the level-ups (and their tip) before 'bossDown' is heard
  const B = ED.boss, fell = B && !B.alive ? 3 - (game.real - (B._tipFellAt || (B._tipFellAt = game.real))) : 0;
  const wait = Math.max(UI.cardT, TIP_hold - game.real, UI.modal ? 1 : 0, fell);
  if (wait > 0) { game.after(wait + .6, () => tip(id, text, color, dur)); return; }   // never over the level card or a boss card, never lost in a panel
  h.tips.push(id); notify(typeof text === 'function' ? text() : text, color, dur);
}
BUS.on('bossWake', () => { TIP_hold = game.real + 4.2; });
BUS.on('bossDown', () => { TIP_hold = Math.max(TIP_hold, game.real + 3); });   // the kill, the column and the chest read first
BUS.on('kill', e => { if (e.tgt && e.tgt.boss && !e.tgt._tipFellAt) e.tgt._tipFellAt = game.real; });   // (the hold above counts from the fall itself)
BUS.on('levelStart', e => {
  const d = e.L.depth, first = d === 1 || d === 3, did = (ED.heroes[0] || {}).OPN_did || {};   // (3: whoever came by the opening's two, where none is said: what he has found out there by himself is left out)
  if (first && !did.dodge) game.after(6.5, () => tip('roll', CAPS(TXS(...['tip.roll.dodge', 'tip.roll.time'].slice(0, ED.heroes.length > 1 ? 1 : 2)))));   // (in a party a perfect dodge slows nobody: PTY_quiet)
  if (first) game.after(14, () => tip('exit', CAPS(TXS(...['tip.exit.waystone', 'tip.exit.portal'].slice(d > 1 ? 1 : 0)))));   // (at the third he has taken two)
  if ((d === 2 || d === 3) && OPT.labels > 0) game.after(20, () => tip('filter', CAPS(TXS('tip.filter.hidden', 'tip.filter.hold', 'tip.filter.touch', 'tip.filter.settings')), '#d8d0c0'));
});
BUS.on('hurt', e => { const h = ED.hero; if (heroSeat(e.tgt)) return; if (h && h.alive && !h.dead && h.hp > 0 && h.hp < h.maxHp * .45 && h.potions > 0) tip('potion', () => CAPS(TXS('tip.potion.drink', 'tip.potion.refill')), '#ff9aa8'); });   // (made when it shows: every hit is heard)
BUS.on('heroLevel', e => { if (!heroSeat(e && e.h)) tip('points', CAPS(TXS('tip.points.spend', 'tip.points.pad', 'tip.points.touch')), '#ffe070', 6); });   // (tips are player 1's: a seat's level, dodge or blow teaches him nothing)
// the loot tips (the bag, a first legendary) live with the loot, in 41-loot.js
BUS.on('spawn', e => { if (e.m.elite === 2 && ED.mode === 'level') game.after(1, () => tip('elite', CAPS(TX('tip.elite')), '#ffd36a')); });
BUS.on('perfectDodge', e => { if (!heroSeat(e && e.h) && ED.heroes.length < 2) tip('perfect', CAPS(TX('tip.perfect')), '#8fe3ff'); });
