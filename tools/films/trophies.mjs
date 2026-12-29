// node tools/move-film.mjs trophies --measure
// From a Warden with the prize; up to the empty shield and on to the peg. Look at both palms and the last frame of the handover.
function enter(F, wall, inside) {
  const L = F.ED.L;
  Object.assign(F.h, { newcomer: undefined, maxDepth: 11, tips: ['feel'], deeds: { d: 6, b: [5, 10], n: 1, wall } });
  F.X.goTown(inside ? { inside: 'tavern' } : { arrive: 'portal' });
  if (F.until(() => F.ED.L !== L && F.ED.mode === 'town', 4) < 0) throw Error('No way home');
  F.X.UI.card = null; F.X.UI.cardT = 0;
}
export default [
  { name: 'home', about: 'The two hands under the prize as he comes home', at: 'town', secs: 1.65, frames: 9, size: '164x156',
    set(F) { enter(F, [2, 1, 0, 0], false); }, press: [[1.04, 'go', -1, .4], [1.57, 'go']] },
  { name: 'peg', about: 'Hang the crown, set it straight and let go', at: 'town', secs: 1.25, frames: 9, size: '160x154',
    set(F) { enter(F, [1, 2, 2, 2], true); const p = F.ED.L.TRO_pegs[0]; F.put(p.x - 9, p.y + 15, -1.1); F.tick(36); },
    press: [[.09, 'interact'], [1.09, 'go', 0, 1]], each(F, t) { if (t > .94 && F.h.deeds.wall[0] !== 2) throw Error('The crown did not stay'); } }
];
