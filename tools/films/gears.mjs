// The bar over a gear. Its first turn, its return and what becomes of the pack.
// Usage: node tools/move-film.mjs gears --measure [--only wind|back|fling]
const W = () => window.__edGears, S = () => W().train();
let hub;
function set(F, i, side, crowd) {
  F.quiet(); F.clear(); hub = S().axles[i];
  const a = hub.WHL.angle + Math.round(F.a / W().K.pitch) * W().K.pitch, dir = side * hub.g.way, [x, y] = W().point(hub, a, dir);
  F.put(x + Math.sin(a) * dir * 6, y - Math.cos(a) * dir * 6, a + dir * W().K.pitch);
  if (crowd) for (let j = 0; j < 8; j++) {
    const b = .4 + j * Math.PI / 4, d = hub.g.rad * (j % 2 ? .69 : .57), m = F.X.spawnMonster(['husk', 'skeleton', 'monk', 'slime'][j % 4], hub.x + Math.cos(b) * d, hub.y + Math.sin(b) * d, { instant: true });
    m.arch = Object.assign(Object.create(m.arch), { ai() {} }); m.ai.aware = true; m.hp = m.maxHp = 1e4;
  }
  F.tick(4); if (F.X.hands.useOf(F.h) !== hub.use) throw Error('no bar in reach');
}
const hand = side => F => { const a = F.h.act; return a?.name === 'WHL_walk' && a.grip >= 1 && a.part !== 'off' ? W().point(hub, a.angle, a.dir, side) : null; };
const spec = { at: 'depth-9', size: '198x182', secs: 1.45, frames: 12, touch: { L: hand(-1), R: hand(1) }, look: F => [hub.x * .65 + F.h.x * .35, hub.y * .65 + F.h.y * .35, 12], numbers: F => ({ rim: Math.round(F.X.TUNE.gearSpeed + S().extra), air: F.ED.foes.filter(m => m.air).length }) };
export default [
  { ...spec, name: 'wind', about: 'the first grip, a hard push, then the bar goes with him', set: F => set(F, 1, 1), press: [[.05, 'interact', 1.16]] },
  { ...spec, name: 'back', about: 'from the other side the works turn back', set: F => set(F, 2, -1), press: [[.05, 'interact', 1.16]] },
  { ...spec, name: 'fling', about: 'at the middle gear, a run sends the pack flying', size: '240x210', secs: 1.7, frames: 10, set: F => set(F, 0, 1, true), press: [[.05, 'interact', 1.2], [.45, 'go', 1, 0], [1, 'go']] }
];
