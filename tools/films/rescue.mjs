// node tools/move-film.mjs rescue --measure
// First visits in the real depths. The barracks keep their sleeping pack.
const grip = (F, side) => {
  const s = F.s, n = s.person, h = F.h, v = h.rigState, key = 'hand' + side, j = side === 'L' ? -1 : 1;
  if (s.done || !h.act || h.act.atUse !== s.use) return null;
  if (s.kind === 'beam' && window.__edRescue.beam(s.k).grip > .99) {
    const [x, y, z] = window.__edRescue.load(s), a = s.a;
    return [x - Math.sin(a) * 4.6 * j, y + Math.cos(a) * 4.6 * j, z];
  }
  if (s.kind === 'lip' && s.k >= .33 && s.k < .78) return n.rig.hand(side === 'L' ? 'R' : 'L');
  if (v && v[key] > .99) return ['X', 'Y', 'Z'].map(k => v[key + k]);
  if (s.kind === 'gibbet' && h.act.k >= .11) {
    const a = s.fixture.turn * 2 * Math.PI;
    return window.__edRescue.at(s, 4.2 * Math.sin(a), 2.4 * j, 14 + 4.2 * Math.cos(a));
  }
  if (s.kind === 'cell' && h.act.k > .1 && h.act.k < .53) {
    const along = (h.y - s.y) * Math.cos(s.a) - (h.x - s.x) * Math.sin(s.a);
    return window.__edRescue.at(s, 0, along + 5 * j, s.fixture.z + 2.7);
  }
  return null;
};
const scene = (name, depth, about, secs = 1.55) => ({
  name, about, at: 'depth-' + depth, size: depth === 3 ? '244x184' : '168x142', still: true, secs, frames: 14,
  set(F) {
    const s = F.s = F.ED.L.RSC;
    if (s.kind === 'camp') F.ED.foes = F.ED.foes.filter(m => s.camp?.all.includes(m));
    else F.clear();
    F.put(...window.__edRescue.stand(s), s.a).quiet().tick(36);
  },
  look: F => window.__edRescue.at(F.s, F.s.kind === 'gibbet' ? 18 : -3, 0, F.s.kind === 'gibbet' ? 22 : F.s.kind === 'lip' ? 5 : 14),
  touch: { L: F => grip(F, 'L'), R: F => grip(F, 'R') },
  numbers(F) {
    const s = F.s, pick = s.kind === 'ice' && s.held && window.__edRescue.pick(s);
    return pick && Math.abs((s.k * 2 % 1) - .64) < .03 ? { pick: pick.contact } : { freed: s.done ? 1 : 0 };
  },
  press: [[.15, 'interact', 2.2]]
});
export default [
  scene('gibbet', 3, 'Wind Ketta ashore', 2.8),
  scene('beam', 4, 'Penn under a fallen timber'),
  scene('ice', 6, 'Two cracks for Gant'),
  scene('cell', 7, 'Sere under the grate', 1.9),
  scene('camp', 8, 'Untie Kitt while they sleep'),
  scene('silk', 10, 'Wake Tovi under the silk'),
  scene('lip', 11, 'Catch both of Vey’s hands'),
  scene('chain', 12, 'Twist the shackle off Tarn')
];
