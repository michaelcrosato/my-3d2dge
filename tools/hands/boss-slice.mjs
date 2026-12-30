// A King going over in depth can have his feet a full tile in front of the rider. A high wall
// on the slice through that rider used to make both figures vanish, though the head was on screen.
import { game, check, done, tap } from './lib.mjs';

const G = await game({ depth: 5, draw: 0, size: [1280, 720], search: '?view=side&character=dan' });
const { X, E, h, ED, L } = G, g = X.game, B = G.page.window.__edGiants, H = G.page.window.__edHold;
await G.until(() => !h.act, 500); G.clear(); X.OPT.zoom = 2.5; g.setZoom(2.5); X.UI.cardT = 0;
const [x, y] = G.open(7), m = ED.boss = X.spawnBoss('cinderking', x, y, { level: 8 });
Object.assign(m, { dormant: false, introT: 0, woke: true, bosSlept: true, bosWoke: true, patT: 99, x, y, facing: -Math.PI / 2, untargetable: false, hp: m.maxHp * .68 });
G.put(h, x, y + 30, -Math.PI / 2); h.inv = 99; m.ai.aware = true; g.cam.snap = true;
await G.step(60); B.spends(m); await G.step(36); await tap(G, h);
if (check(await G.until(() => h.act?.pair?.E0?.phase === 'on', 300) >= 0, 'Dan climbs the King')) {
  B.topples(h.act.pair, -Math.PI / 2);
  const time = await G.until(() => m.y - h.y > 18 && h.act?.name === 'BRD_atop', 300);
  if (check(time > 0, 'the back is a tile behind the feet', [time, m.y, h.y])) {
    // A wall in the cut row, as by the pillars of the throne room.
    const i = Math.floor(m.x / 16), j = Math.floor((h.y + 1) / 16);
    L.map.set(i, j, 1);
    let drew = 0, depth = null;
    const r = g.r, actor = r.actor;
    r.actor = function (a, b, z, fn, o) {
      if (o?.key !== m) return actor.apply(this, arguments);
      depth = this.view.order(a, b, z) + (o.bias || 0);
      return actor.call(this, a, b, z, (...args) => { drew++; return fn(...args); }, o);
    };
    g.advance(0, { draw: true }); r.actor = actor;
    check(H.joined(h, r) && !r.shows(m.x, m.y, m.z) && drew > 0, 'the rider stays in the picture over a wall at the King’s feet', [drew, r.cut, h.y, m.y, depth]);
    check(Math.abs(depth - g.view.order(m.x, m.y, m.z)) < 1e-6, 'the cut leaves their depth order alone');
  }
}
// Probe the physical offset on a separate figure. Turning the drawing to the eye should
// still help its silhouette but never move the support used by the next gameplay step.
const rig = new E.Humanoid({ size: 1.6, cheat: .6 });
rig.update(1 / 60, { x, y, z: 0, facing: 0 });
const p = [10, 3, 0], world = () => rig.worldOffset(p, { physical: true });
const before = world();
rig.draw(g.r.ctx, 100, 120, g.view);
const after = world(), picture = rig.worldOffset(p);
check(Math.hypot(...after.map((n, k) => n - before[k])) < 1e-6 && Math.hypot(...picture.map((n, k) => n - before[k])) > 1,
  'the contact in play stays put when the drawing turns to the eye', [before, after, picture]);
done();
