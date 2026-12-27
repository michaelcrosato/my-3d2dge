// node tools/move-film.mjs arts-lie [--only arts-lie-parry] [--seed 1]
// The real first visits to depths 3, 5, 6. In the wide rows the places as he comes to them. In the close rows he has won the ground at the book. He reads with the use key, chooses slot 3 if all six are full, and plays it.
// Look for a visible sign above the book from across the gap, the path of the same bone both ways, the King's chest and tome side by side, and room to ride back out of the chamber.
const row = (name, depth, about, scene) => ({ name, at: 'depth-' + depth, about, size: '230x156', frames: 9, ...scene });
const atBook = (F, art, away, won) => {
  const L = F.ED.L, q = F.room = L.LIE.find(p => p.art === art), t = F.tome = q.made.find(t => t.art === art);
  if (won) F.ED.foes = F.ED.foes.filter(m => m === q.watch);
  F.a = t.facing; F.put(t.x + Math.cos(F.a) * away, t.y + Math.sin(F.a) * away, F.a + Math.PI); F.h.ember = F.h.maxEmber; F.tick(4);
};
const read = (F, art) => {
  atBook(F, art, 15, true); F.press('interact');
  if (F.until(() => window.__edArts.knows(F.h, art), 2) < 0) throw Error('Could not read ' + art);
  if (F.h.slots[2] !== art) F.X.UI.panels.skills.api.assign(2, art);
  if (F.h.slots[2] !== art) throw Error('Could not equip ' + art);
};
const aim = (F, p) => { const h = F.h; h.aim = Math.atan2(p.y - h.y, p.x - h.x); h.tx = p.x; h.ty = p.y; };
const mid = F => [(F.tome.x + F.h.x) / 2, (F.tome.y + F.h.y) / 2, 18];
const king = F => {
  const b = F.ED.boss; F.god(); F.put(b.x, b.y + 72, -Math.PI / 2); F.tick(20); b.hp = 1; F.X.dealDamage(b, { src: F.h, amount: 1e9, el: 'phys', tags: ['execute'] }); F.fell = b;
};
export default [
  row('rock', 3, 'The path over the chasm', { set(F) { atBook(F, 'guard', 98, false); }, press: [[.12, 'go', -1], [.87, 'go']], look: mid, size: '286x206', frames: 5, secs: 1.2 }),
  row('read', 3, 'One tap to read', { set(F) { atBook(F, 'guard', 17, true); }, press: [[.08, 'interact']], look: mid, size: '162x146', secs: 1.42 }),
  row('parry', 3, 'The first bone, there and back', {
    set(F) {
      read(F, 'guard'); const m = F.room.watch;
      F.watch(() => { aim(F, m); const p = F.ED.fx.find(q => q.kind === 'bolt' && q.team === 'foe' && q.src === m); if (!F.raised && p && Math.hypot(p.x - F.h.x, p.y - F.h.y) <= 26) { F.raised = true; F.hold('s2'); } });
      if (F.until(() => F.ED.fx.some(p => p.kind === 'bolt' && p.team === 'foe' && p.src === m), 5) < 0) throw Error('No shot from the watch');
    }, look: F => [(F.h.x + F.room.watch.homeX) / 2, (F.h.y + F.room.watch.homeY) / 2, 14], size: '274x224', secs: 1.24 }),
  row('embers', 5, 'Where the King fell', { set(F) { king(F); F.tick(162); F.put(F.fell.x, F.fell.y + 14, -Math.PI / 2); F.tick(1); }, look: F => [F.fell.x + 14, F.fell.y - 10, 16], frames: 7, secs: 3.8, size: '304x216' }),
  row('coal', 5, 'One last coal on the page', {
    set(F) { king(F); if (F.until(() => F.ED.L.things.some(t => t.art === 'batter' && t.kind === 'ART_tome'), 8) < 0) throw Error('No book in the embers'); read(F, 'batter'); F.watch(() => aim(F, F.tome)); F.tick(30); },
    press: [[.22, 's2', .37]], look: mid, secs: 1.03 }),
  row('hall', 6, 'A Bulwark at the end of the ice', { set(F) { atBook(F, 'shieldride', 112, false); }, press: [[.12, 'go', -1], [.8, 'go']], look: mid, size: '310x230', frames: 5, secs: 1.2 }),
  row('ride', 6, 'Back through the ranks', {
    set(F) { read(F, 'shieldride'); const to = { x: F.tome.x + Math.cos(F.a) * 180, y: F.tome.y + Math.sin(F.a) * 180 }; F.watch(() => aim(F, to)); F.tick(26); },
    press: [[.15, 's2']], look: F => [F.h.x + Math.cos(F.a) * 30, F.h.y + Math.sin(F.a) * 30, 14], size: '228x184', secs: 1.22 })
];
