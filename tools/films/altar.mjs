// An altar's boon, a camp's fire and a great find (src/emberdeep/54b-altars.js, 54-treasure.js) for tools/move-film.mjs: he kneels and the candles catch; he goes down by a fire that burns, and by one he must light first;
// he holds up the first legendary of a depth. Usage: node tools/move-film.mjs altar --only vow,fire [--sides 4] [--measure]
const clear = F => { const L = F.ED.L; L.things.length = 0; if (L.HND) L.HND.uses.length = 0; L.TRS = null; for (const p of L.props) if (Math.hypot(p.x - F.h.x, p.y - F.h.y) < 110) p.hidden = true; }, at = (F, d) => [F.h.x + Math.cos(F.a) * d, F.h.y + Math.sin(F.a) * d];
const base = { at: 'depth-2', size: '150x130', still: true, look: F => (F.box ? [(F.h.x + F.box.x) / 2, (F.h.y + F.box.y) / 2, 14] : [F.h.x, F.h.y, 20]) };
export default [
  Object.assign({ name: 'vow', about: 'a boon for this depth, on his knee', set: F => { clear(F); F.box = window.__edTreasure.altar(...at(F, 24), 'storm', F.a + Math.PI); }, press: [[.1, 'interact']], secs: 1.4, frames: 14 }, base),
  Object.assign({ name: 'fire', about: 'rest by a fire', set: F => { clear(F); F.h.hp = F.h.maxHp * .3; F.h.potions = 0; F.box = window.__edTreasure.fire(...at(F, 17)); }, press: [[.1, 'interact'], [1.7, 'go', -1, 0]], secs: 2.2, frames: 16 }, base),
  Object.assign({ name: 'ashes', about: 'a cold fire lit first', set: F => { clear(F); F.h.hp = F.h.maxHp * .3; F.h.potions = 0; F.box = window.__edTreasure.fire(...at(F, 17), false); }, press: [[.1, 'interact']], secs: 2.6, frames: 16 }, base),
  Object.assign({ name: 'find', about: 'a great find held up', set: F => { clear(F); F.X.dealDamage; const T = window.__edTreasure, it = F.X.makeItem({ ilvl: 3, rarity: 4 }); F.at && 0; F.find = it; T.raise(F.h, it); }, press: [[.6, 'go', 1, 0], [1, 'go']], secs: 1.5, frames: 14 }, base)
];
