// node tools/move-film.mjs weights --only road,thread --measure
// A real crossing and a real wake. A pack on the marked stones, and the Brute's real charge along the same line.
const heavy = () => window.__edHeavy;
const hand = (F, side) => {
  const p = F.post, u = p.use.k; if (u < .16 || u > .96) return null;
  const [x, y, z] = F.hand(side), a = p.dir, c = Math.cos(a), s = Math.sin(a), d = -p.r + Math.tan(p.lean) * z, w = (y - p.y) * c - (x - p.x) * s;
  return [p.x + c * d - s * w, p.y + s * d + c * w, z];
};
const pillar = {
  size: '226x182', still: true, frames: 16, secs: 1.85, press: [[.12, 'interact', 1.2]],
  look: F => [...heavy().point(F.post, F.a, 15), 28],
  touch: { L: F => hand(F, 'L'), R: F => hand(F, 'R') },
  numbers: F => ({ tilt: Math.round(F.post.lean * 180 / Math.PI) })
};
function field(F, bait) {
  const L = F.ED.L;
  F.clear().quiet(); L.things.length = L.HND.uses.length = 0; L.HVY = []; L.mechs.length = 0;
  F.open(6); const t = F.post = heavy().pillar(L, F.h.x, F.h.y, F.a);
  for (const p of L.props) if (F.off(t, p) < 100) p.hidden = true;
  F.put(...heavy().point(t, F.a, bait ? 52 : -17), F.a + (bait ? Math.PI : 0));
  for (let i = 0; i < (bait ? 2 : 8); i++) {
    const m = F.foe(i % 3 ? 'husk' : 'skeleton', 0, 0, { hp: 45 });
    [m.x, m.y] = heavy().point(t, F.a, 17 + 12 * (i >> 1), i % 2 ? 7 : -7);
  }
  if (bait) {
    const b = F.foe('brute', 0, 0, { hp: 400, mind: true }); [b.x, b.y] = heavy().point(t, F.a, -64);
    Object.assign(b.ai, { slamCd: 99, hugCd: 99, heftCd: 99, chargeCd: 0 });
  }
  F.tick(4);
}
const silk = {
  at: 'depth-10', size: '224x204', frames: 18, secs: 2, still: true,
  set(F) {
    const L = F.ED.L, t = F.thread = L.HVY_silk;
    F.ED.foes = F.ED.foes.filter(m => m.boss);
    F.put(t.x, t.y + 16, -Math.PI / 2).quiet().tick(5);
  },
  look: F => [F.thread.x + 15, F.thread.y - 18, 31],
  numbers: F => ({ height: Math.round(F.ED.boss.bstLift) })
};
export default [
  { ...pillar, name: 'road', at: 'depth-3', about: 'a road on end over the dark', set(F) {
    F.clear().quiet(); const t = F.post = F.ED.L.HVY[0]; F.a = t.dir;
    F.put(...heavy().point(t, F.a, -17), F.a).tick(5);
  } },
  { ...pillar, name: 'pack', at: 'depth-10', about: 'two heaves against the stone and eight foes under it', set: F => field(F, false) },
  { ...pillar, name: 'bait', at: 'depth-10', about: 'he steps out of the way of the Brute and the Brute strikes the pillar', set: F => field(F, true), press: [[.58, 'go', 0, 1], [.95, 'go', 0, 0]], secs: 2.3, frames: 20 },
  { ...silk, name: 'thread', about: 'two pulls and the Mother is spent before she has struck a blow', press: [[.1, 'interact', 1.35]] },
  { ...silk, name: 'loose', about: 'one pull, the thread slips and she wakes', press: [[.1, 'interact', .74]] }
];
