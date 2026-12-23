// Emberhold's people and what a hero does among them (src/emberdeep/56-town.js, 56b-town-life.js, 89-feelings.js, 96-hero-manners.js), for tools/move-film.mjs. Look at: does each stand clear of the others and of him, do the hands say it at
// thirty pixels, is what they hold where their hands are, and is nobody left with a hand up when it is over.
// Usage: node tools/move-film.mjs town [--only first] [--hero wanderer] [--view topdown]
/** he comes home by the portal with these deeds; what was open is shut, and nobody is told anything over it */
const home = (F, o) => { Object.assign(F.h, { newcomer: undefined, maxDepth: 1, tips: ['feel'] }, o); F.X.goTown({ arrive: 'portal' }); F.until(() => F.ED.L.TWL && F.ED.L.TWL.t > .02, 4); F.X.UI.card = null; F.X.UI.cardT = 0; };
const N = (F, id) => F.ED.L.npcs.find(n => n.id === id);
/** him by a person of the town, r away on the side of the picture (right, down), facing him */
const by = (F, id, r = 24, at = [0, 1]) => { const n = N(F, id), v = F.X.game.view, d = v.screenDirToGround(...at), l = Math.hypot(...d) || 1; F.put(n.x + d[0] / l * r, n.y + d[1] / l * r, Math.atan2(-d[1], -d[0])); };
export default [
  { name: 'first', about: 'the first time he comes home: the whole town round him, Pip runs up', at: 'town', secs: 6, frames: 12, size: '330x210', still: true, set(F) { home(F, { newcomer: 1, deeds: undefined }); } },
  { name: 'five', about: 'and the hand that is held up to him, clapped', at: 'town', secs: 1.3, frames: 14, size: '110x90', set(F) { home(F, { newcomer: 1, deeds: undefined }); F.until(() => N(F, 'pip').offers, 8); }, press: [[.05, 'interact']] },
  { name: 'pictures', about: 'what Seren says is drawn', at: 'town', secs: 3, frames: 12, size: '110x130', set(F) { F.tick(40); by(F, 'seren', 30); F.tick(4); window.__edTown.talkTo(N(F, 'seren')); } },
  { name: 'handed', about: 'what he bought is held out to him, and he takes it', at: 'town', secs: 1.1, frames: 12, size: '120x100', set(F) { F.tick(60); by(F, 'harrow', 24); F.tick(8); F.press('interact'); F.tick(20); F.X.BUS.emit('served', { h: F.h, svc: 'smith', it: F.X.makeItem({ base: 'longsword', rarity: 3, ilvl: 4, R: F.X.RNG('film') }) }); F.X.UI.closeAll(); } },
  { name: 'sits', about: 'a bench, and a laugh from it', at: 'town', secs: 2.4, frames: 12, size: '110x90', set(F) { const s = F.ED.L.TWL.seats[2]; F.put(s.x + 9, s.y + 9, s.f + Math.PI); F.tick(30); }, press: [[.05, 'interact'], [2, 'go', 0, 1], [2.3, 'go']], each(F, t) { if (t > .6 && !F.laughed) { F.laughed = true; window.__edFeel.feel(F.h, 'laugh'); } } },
  { name: 'floor', about: 'he dances, Finch plays for him, and two stamps', at: 'town', secs: 4, frames: 12, size: '230x150', set(F) { F.put(300, 330, 1.2); F.tick(20); window.__edFeel.feel(F.h, 'dance'); F.until(() => Math.hypot(N(F, 'finch').x - F.h.x, N(F, 'finch').y - F.h.y) < 80, 9); }, press: [[.8, 's0'], [1.3, 's0']] },
  { name: 'wheel', about: 'the use key held with nothing to use', at: 'town', secs: 1.4, frames: 10, size: '140x120', set(F) { F.put(300, 400, 1.2); F.tick(60); }, press: [[.05, 'interact', .9]], each(F, t) { if (t > .6 && t < .95) window.__edFeel.of(F.h).wheel.i = 0; } },
  { name: 'supper', about: 'Bram at his supper on the terrace, Finch with him', at: 'town', secs: 8, frames: 12, size: '150x120', hero: 'wanderer', set(F) { const b = N(F, 'bram'), S = b.S.steps, k = S.findIndex(s => s.name === 'sup'); b.k = k; b.sT = undefined; [b.x, b.y] = S[k - 1].go; F.put(196, 246, -2); F.tick(240); }, look(F) { const b = N(F, 'bram'); return [b.x + 12, b.y, 0]; } }
];
