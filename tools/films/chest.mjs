// The chests of a depth (src/emberdeep/54-treasure.js, 54a-mimic.js) for tools/move-film.mjs, him two steps before one, its front to him: kicked open by the use key; split by his
// blade; its irons struck off, three blows of the chain; a cursed one and what comes up out of the floor; one that bites, reached into, and the same struck first.
// Usage: node tools/move-film.mjs chest --only kick,bitten [--sides 4] [--measure]
const clear = F => { const L = F.ED.L; L.things.length = 0; if (L.HND) L.HND.uses.length = 0; L.TRS = null; for (const p of L.props) if (Math.hypot(p.x - F.h.x, p.y - F.h.y) < 110) p.hidden = true; };
const put = (F, what, d = 21) => { clear(F); return (F.box = window.__edTreasure.put(F.h.x + Math.cos(F.a) * d, F.h.y + Math.sin(F.a) * d, what, F.a + Math.PI + .3)); };
const lid = F => ({ foot: F.off(F.foot('R') || F.hand('R'), [F.box.x, F.box.y, 9]) - 6 }), base = { at: 'depth-1', size: '150x124', still: true, look: F => [(F.h.x + F.box.x) / 2, (F.h.y + F.box.y) / 2, 14] };
const wide = { size: '190x130', look: F => [F.x0 + Math.cos(F.a) * 36, F.y0 + Math.sin(F.a) * 36, 14] }, lash = F => { F.clear(); F.open(5); F.put(F.h.x - Math.cos(F.a) * 36, F.h.y - Math.sin(F.a) * 36); clear(F); F.h.hp = F.h.maxHp = 1e6; F.x0 = F.h.x; F.y0 = F.h.y; const m = F.foe('mimic', 74, 0, { mind: true, hp: 1e6 }); m.ai.state = 'lash'; m.ai.t = .5; m.ai.way = m.facing = F.a + Math.PI; m.ai.shot = false; F.box = m; F.X.FX.telegraph({ shape: 'line', x: m.x, y: m.y, ang: m.ai.way, len: 92, w: 8, dur: .5, owner: m }); };   // (the line on the floor its mind would have laid)
export default [
  Object.assign({ name: 'kick', about: 'the use key: his boot under the lid', set: F => put(F, 'plain'), press: [[.1, 'interact']], secs: 1, frames: 14, numbers: lid }, base),
  Object.assign({ name: 'split', about: 'a blow splits it', set: F => put(F, 'plain', 22), press: [[.1, 's0']], secs: 1, frames: 14 }, base),
  Object.assign({ name: 'irons', about: 'irons: a blow takes one off', set: F => put(F, 'barred', 21), press: [[.05, 's0'], [.4, 's0'], [.8, 's0'], [1.2, 's0']], secs: 2, frames: 16 }, base),
  Object.assign({ name: 'curse', about: 'a cursed one is answered', set: F => put(F, 'cursed'), press: [[.1, 'interact']], secs: 2, frames: 16 }, base, { size: '200x160', hero: 'wanderer' }),
  Object.assign({ name: 'bitten', about: 'reached into, it bites', set: F => put(F, 'bites'), press: [[.1, 'interact']], secs: 1.7, frames: 16 }, base),
  Object.assign({ name: 'struck', about: 'struck first, it is dazed', set: F => put(F, 'bites', 22), press: [[.1, 's0']], secs: 1.6, frames: 14 }, base),
  // the monster itself, its face to him: hops at him and snaps; its tongue along the line on the floor
  Object.assign({ name: 'maw', about: 'it hops up and snaps', set: F => { clear(F); F.god(); const m = F.foe('mimic', 58, 0, { mind: true, hp: 1e6 }); m.cool = .1; F.box = m; }, press: [], secs: 2.4, frames: 16 }, base, { hero: 'wanderer', size: '190x130', look: F => [F.h.x + Math.cos(F.a) * 26, F.h.y + Math.sin(F.a) * 26, 14] }),
  Object.assign({ name: 'tongue', about: 'its tongue hauls him in, and it bites', set: lash, press: [], secs: 1.7, frames: 16 }, base, wide),
  Object.assign({ name: 'loose', about: 'a roll tears him loose from it', set: lash, press: [[.72, 'go', -1, 0], [.74, 'dodge'], [1, 'go']], secs: 1.7, frames: 16 }, base, wide)
];
