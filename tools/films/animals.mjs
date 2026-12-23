// The town's animals (src/emberdeep/56a-animals.js) for tools/move-film.mjs: Duchess caught at a walk, carried, put into Pip's arms; the cat asleep by the tavern's door, and stroked.
// Usage: node tools/move-film.mjs animals --only catch,pip,cat [--view iso] [--every 3]
const hen = F => F.ED.L.duchess, cat = F => F.ED.L.things.find(t => t.kind === 'cat'), pip = F => F.ED.L.npcs.find(n => n.id === 'pip'), base = { at: 'town', size: '190x130' };
const stands = (F, x, y, f) => { const c = hen(F); c.x = x; c.y = y; c.st = 'peck'; c.t = 9; c.vx = c.vy = 0; c.face = f; const n = pip(F); n.x = 470; n.y = 380; n.pip = { st: 'pant', t: 9 }; return c; };
export default [
  { ...base, name: 'catch', about: 'he creeps up, and has her', set: F => { stands(F, 430, 400, .4); F.put(408, 392, .3); }, press: [[.1, 'interact'], [1.3, 'go', 1, .4], [2.2, 'go']], secs: 2.8, frames: 20 },
  { ...base, name: 'pip', about: 'into Pip’s arms', set: F => { const c = stands(F, 430, 400, .4); F.put(420, 396, .3); window.__edAnimals.carry(F.h, c); const n = pip(F); n.x = 452; n.y = 406; }, press: [[1, 'interact']], secs: 3.2, frames: 18, look: F => [(F.h.x + pip(F).x) / 2, (F.h.y + pip(F).y) / 2, 10] },
  { ...base, name: 'cat', about: 'the cat, stroked', set: F => { const t = cat(F); F.put(t.x + 15, t.y + 13, 3.8); }, press: [[.3, 'interact']], secs: 3.2, frames: 18, look: F => { const t = cat(F); return [t.x + 8, t.y, 8]; } }
];
