// How a foe goes down (src/emberdeep/30-foe-falls.js) for tools/move-film.mjs: slain by each thing that slays, laid flat by a heavy blow and up again, sent up into the air, and out of
// the floor. Look at: does what killed it show without a colour, does it lie as it fell, does it get up as a body does, is it clear who lies there alive.
// Usage: node tools/move-film.mjs falls [--only fire,floor-back] [--hero wanderer] [--view iso]
let m = null;
const ONE = { at: 'depth-1', foes: [], size: '150x110', hero: ['wanderer'], secs: 1.7, frames: 14, look: F => { const q = m || F.h; return [q.x, q.y, 0]; } };
/** he looks up the picture, with open floor before him and nothing standing about */
const stand = F => { F.X.OPT.fullLight = true; F.a = Math.PI; F.h.facing = F.h.aim = F.a; F.ED.L.props = F.ED.L.props.filter(p => Math.hypot(p.x - F.h.x, p.y - F.h.y) > 110); F.h.x += 20; };
/** a foe `ahead` of him, facing him turned by `face`, struck at .1 s by a blow of these fields (its way: away from him) */
const blow = (kind, o, { face = 0, hp = 30, ahead = 30, more } = {}) => ({ ...ONE, set(F) { stand(F); m = F.foe(kind, ahead, 0, { hp }); m.facing += face; if (more) more(F); }, args: { o }, each(F, t) { if (t >= .1 && !m.FILM) { m.FILM = true; const h = F.h; F.X.dealDamage(m, Object.assign({ src: h, amount: 60, el: 'phys', kb: 70, ang: Math.atan2(m.y - h.y, m.x - h.x), crit: false, noNumber: true, tags: ['melee'] }, o)); } } });
const slain = (name, kind, o, more) => ({ name, about: `a ${kind} slain: ${name}`, ...blow(kind, o, more) }), alive = (name, kind, o, more) => ({ name, about: `a ${kind}: ${name}`, ...blow(kind, Object.assign({ amount: 1 }, o), Object.assign({ hp: 1e4 }, more)), secs: 1.9 });
const small = { amount: 12, kb: 70 };
export default [
  slain('front', 'husk', small, { hp: 5, more: F => { m.maxHp = 60; } }), slain('behind', 'husk', small, { hp: 5, face: Math.PI, more: F => { m.maxHp = 60; } }), slain('side', 'knight', small, { hp: 5, face: Math.PI / 2, more: F => { m.maxHp = 60; } }),
  slain('great', 'husk', { kb: 220 }), slain('blast', 'husk', { el: 'fire', kb: 200, up: 110, tags: ['aoe', 'blast'] }), slain('fire', 'husk', { el: 'fire' }), slain('frost', 'husk', { el: 'frost' }), slain('storm', 'husk', { el: 'storm' }), slain('venom', 'husk', { el: 'venom' }),
  slain('bones', 'skeleton', small, { hp: 5, more: F => { m.maxHp = 60; } }), slain('bones-blast', 'skeleton', { el: 'fire', kb: 200, up: 110, tags: ['aoe', 'blast'] }), slain('bones-storm', 'skeleton', { el: 'storm' }), slain('brute', 'brute', { kb: 220 }),
  alive('floor-back', 'husk', { kb: 200 }), alive('floor-face', 'husk', { kb: 200 }, { face: Math.PI }), alive('floor-side', 'husk', { kb: 200 }, { face: Math.PI / 2 }), alive('launched', 'husk', { kb: 120, up: 170 }), alive('launched-low', 'knight', { kb: 250, up: 105 }),
  { ...ONE, name: 'rise-sword', about: 'a skeleton comes up, its sword first', frames: 18, secs: 1.4, set(F) { stand(F); m = null; }, look: F => [F.h.x - 34, F.h.y, 0], each(F, t) { if (m) return; m = F.X.spawnMonster('skeleton', F.h.x - 34, F.h.y, { level: 1 }); m.facing = Math.PI * .75; m.arch = Object.assign(Object.create(m.arch), { ai: () => {} }); } },
  { ...ONE, name: 'rise', frames: 18, about: 'the undead come up out of the floor', secs: 1.4, set(F) { stand(F); m = null; }, look: F => [F.h.x - 34, F.h.y, 0], each(F, t) { if (m) return; m = F.X.spawnMonster('husk', F.h.x - 34, F.h.y, { level: 1 }); m.facing = 0; m.arch = Object.assign(Object.create(m.arch), { ai: () => {} }); } },
  // one lies before him and nobody stands there: he strikes down at it; it is jolted where it lies, and slain there it stays
  { ...ONE, name: 'at-the-fallen', about: 'he cuts at one that lies there', secs: 1.3, frames: 16, set(F) { stand(F); m = F.foe('husk', 20, 0, { hp: 40 }); __edFalls.foeFloor(m, { lie: 'back' }); m.act.c = .45; m.act.len = 9; F.tick(40); }, press: [[.05, 's0'], [.4, 's0'], [.7, 's0']], look: F => [F.h.x - 10, F.h.y, 0] },
  // the blade's three cuts among eight who live through them: the third lays them flat all round him, and they come again
  { name: 'crowd', about: 'eight husks round him, laid flat by the third cut', at: 'proving', foes: [], size: '240x150', hero: ['wanderer'], secs: 2.6, frames: 18, still: true, set(F) { F.X.OPT.fullLight = true; m = null; F.crowd(8); for (const q of F.ED.foes) q.hp = q.maxHp = 200; }, press: [[.05, 's0'], [.35, 's0'], [.65, 's0']] },
  { name: 'crowd-dark', about: 'the same in the depth\'s own light', at: 'depth-1', foes: [], size: '200x130', hero: ['wanderer'], secs: 2.6, frames: 18, still: true, set(F) { m = null; F.crowd(8); for (const q of F.ED.foes) q.hp = q.maxHp = 200; }, press: [[.05, 's0'], [.35, 's0'], [.65, 's0']] }
];
