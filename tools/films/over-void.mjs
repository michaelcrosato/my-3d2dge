// The actual placements, in either direction. The worn steps, where his boots strike and how he comes off them. Watch the wrists on each grip and where the blade comes down.
// node tools/move-film.mjs over-void --only wall --measure
const take = (F, kind, back = false, pack = false) => {
  F.clear(); F.quiet();
  const q = F.ED.L.WYS.find(q => q.kind === kind), v = q.ends[back ? 1 : 0], { x, y } = v.from;
  F.a = v.a; F.v = v; F.put(x, y);
  if (pack) for (const [d, j] of [[0, 0], [7, 10], [9, -12], [20, 0]]) {
    const a = v.to.x + v.c * d - v.s * j, b = v.to.y + v.s * d + v.c * j;
    if (F.X.botWalkable(F.ED.L, a, b)) F.foe(d ? 'husk' : 'bonethrower', v.d + d, j);
  }
  F.h.inv = 8; F.tick(8);
};
const wall = { at: 'depth-13', size: '222x144', secs: 1.15, frames: 14, press: [[.09, 'interact']], look: F => [F.h.x, F.h.y, 13] };
const bars = { at: 'depth-13', size: '184x166', secs: 2.44, frames: 22, press: [[.09, 'interact']], look: F => [F.h.x, F.h.y, 27],
  numbers(F) {
    const A = F.h.act;
    if (!A?.v || !/^bar/.test(F.beat)) return {};
    const b = F.v.bars[A.bar];
    const gap = arm => { const p = F.hand(arm); return Math.hypot((p[0] - b[0]) * F.v.c + (p[1] - b[1]) * F.v.s, p[2] - b[2]).toFixed(1); };
    return { left: gap('L'), right: gap('R') };
  } };
export default [
  { ...wall, name: 'wall', about: 'the steps in the rock', set: F => take(F, 'wall', false, true) },
  { ...wall, at: 'depth-3', name: 'home', about: 'the short way back', set: F => take(F, 'wall', true) },
  { ...bars, name: 'bars', about: 'hand to hand, once round the last', set: F => take(F, 'bars') },
  { ...bars, name: 'plunge', about: 'a plunge into the pack', set: F => take(F, 'bars', true, true), press: [[.09, 'interact', 1.45]], secs: 2.9 }
];
