// node tools/move-film.mjs keepsakes --measure
// Coming home, then going down with what they gave him. All three heroes, in each of the views.
function visit(F, where, welcome = 0) {
  const { ED, X, h } = F, old = ED.L;
  Object.assign(h, { newcomer: undefined, maxDepth: 16, gold: 100, tips: ['feel'], deeds: { d: 16, b: [5, 10, 15], n: 3, delvers: 255, welcome, calls: 1 } });
  if (where === 'road') X.descend(4); else X.goTown(where === 'bar' ? { inside: 'tavern' } : {});
  if (F.until(() => ED.L !== old && !F.act, 5) < 0) throw Error('Still waiting for the stone');
  F.tick(24); X.UI.card = null; X.UI.cardT = 0;
}
export default [
  { name: 'again', about: 'Mira recognises Ketta. They meet behind the counter', at: 'town', size: '228x184', frames: 11, secs: 4.8,
    set(F) { visit(F, 'bar', 1); F.put(132, 117, -1.55); F.tick(20); },
    look() { return [108, 89, 0]; }, numbers(F) { const w = F.ED.L.HME_house; return { hug: w.pair?.beat || (w.told ? 'over' : 'soon') }; } },
  { name: 'loaf', about: 'A hot crust from the new cook', at: 'town', size: '165x148', frames: 9, secs: 1.72,
    set(F) { visit(F, 'bar'); const s = F.ED.L.TVN.seats.find(s => s.id === 'loaf'); F.put(s.x, s.y + 8, -1.55); F.tick(6); },
    press: [[.11, 'interact']], each(F, t) { if (t > 1.55 && F.h.supper !== 'loaf') throw Error('No bread'); } },
  { name: 'race', about: 'Tovi tries to keep up with Pip', at: 'town', size: '269x216', frames: 9, secs: 4.8,
    set(F) { visit(F, 'square', 32); F.put(390, 403, -1.55); },
    look(F) { const n = F.ED.L.HME_house.folk.find(n => n.HME === 5); return [(n.x + F.h.x) / 2, (n.y + F.h.y) / 2, 0]; } },
  { name: 'first', about: 'An arrow from behind and the glint of Vey’s lamp', at: 'town', size: '216x164', frames: 9, secs: .84,
    set(F) { visit(F, 'road'); F.clear(); F.open(6); F.quiet(); F.h.inv = 90; F.foe('husk', 74, 0, { hp: 250, mind: true }); },
    look(F) { return [F.h.x + 18, F.h.y, 0]; } }
];
