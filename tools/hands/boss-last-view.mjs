// A guest looking away as the King kneels. With a close camera, following the aim used to lose
// the whole leap over the right edge or behind the map. The blow itself must keep its partner:
// even when the King's feet are far below the picture his crown can be right in the middle.
import { game, player, check, done } from './lib.mjs';

for (const [width, height, seats, view, dx, dy] of [
  [960, 540, 2, 'side', -60, -20], [1280, 720, 2, 'side', -33, -56], [1280, 720, 1, 'side', -60, -20],
  [960, 540, 3, 'iso', -45, -40], [1280, 720, 4, 'topdown', 60, 0]
]) {
  const G = await game({ depth: 5, heroes: seats, size: [width, height], search: '?view=' + view + (seats === 1 ? '&character=codex' : ''), draw: 0 });
  const { X, E, ED, hs } = G, { game: g, party } = X, h = hs.at(-1), [x, y] = G.open(7);
  await G.until(() => hs.every(q => !q.act), 800);
  X.OPT.zoom = 2.5; X.UI.cardT = 0; party.split(true);
  for (const [i, f] of hs.entries()) { G.put(f, x - 112, y + i * 16, 0); f.inv = 90; }
  G.put(h, x + dx, y + dy, view === 'side' ? Math.PI : Math.atan2(dy, dx));
  const use = seats > 1 ? player(G, h) : on => G.hold(h, 'interact', on);
  if (seats === 1) h.bot.input.aimAt = [x - 160, h.y];
  // No entrance here. Its name card would hold the notices by itself.
  const m = ED.boss = X.spawnBoss('cinderking', x, y, { level: 8, dormant: true });
  Object.assign(m, { dormant: false, introT: 0, woke: true, bosSlept: true, bosWoke: true, patT: 99, x, y, facing: Math.PI, untargetable: false, phase: 2, bosPh: 2, hp: m.maxHp * .04 });
  m.BRD.had = 2; m.ai.aware = true; ED.L.things.length = 0;
  g.cam.snap = true; await G.step(80);
  const p = g.viewports.at(-1) || { cam: g.cam, w: g.W, h: g.H }, c = p.cam, other = g.viewports[0]?.cam, floor = other?.y, map = !other || party.views().at(-1).map;
  const at = (x, y, z = 0) => { const q = g.view.p(x, y, z); return [q[0] - c.x, q[1] - c.y]; };
  const smooth = c.smooth, zoom = g.zoom, V = E.charView(g.view), draw = m.rig.draw;
  const desc = [h.character, view, width, seats > 1 ? seats + ' seats' : 'solo'].join(' ');
  check(g.viewports.length === (seats > 1 ? seats : 0) && zoom === (seats > 2 ? 2 : 2.5), desc + ' at the closest zoom', [g.viewports.length, zoom]);
  let frames = 0, jump = 0, high = Infinity, side = Infinity, low = Infinity, clear = true, inside = 0, seen = 0, shift = 0;
  m.rig.draw = function (...args) { if (g.r.viewport?.i === p.i) seen++; return draw.apply(this, args); };
  X.dealDamage(m, { src: h, amount: m.maxHp, el: 'phys', kb: 0, crit: false, var: 0 });
  await G.step(40);
  const ui = G.page.window.__edUI, feed = ui.feed;
  if (other) { feed.top.length = 0; ui.notify('P2 CONTROLS', '#fff', 4); }
  const line = feed.top[0]; let quiet = true;
  let cx = c.x, cy = c.y;
  use(true);
  await G.step(600, i => {
    if (i === 7) use(false);
    if (h.act?.name !== 'execute') return !frames;
    frames++;
    jump = Math.max(jump, Math.hypot(c.x - cx, c.y - cy)); cx = c.x; cy = c.y;
    if (other) shift = Math.max(shift, Math.abs(other.y - floor));
    const R = h.rig, [u, w] = at(h.x, h.y, h.z * V.bz / g.view.bz);
    for (const q of [R.head(), R.hand('L'), R.hand('R')]) {
      const [ox, oy] = V.p(q[0] - R.x, q[1] - R.y, q[2] - R.z), a = u + ox, b = w + oy;
      high = Math.min(high, b); side = Math.min(side, a, p.w - a); low = Math.min(low, p.h - b);
      if (map && a > p.w - 90 && b < 70) clear = false;
    }
    if (!m.alive && m.EXE_x && inside < 4 && !(i % 8)) {
      const [a, b] = at(m.x, m.y), [ox, oy] = V.p(...m.rig.worldOffset(m.rig.J.head));
      if (a + ox > 0 && a + ox < p.w && b + oy > 0 && b + oy < p.h) {
        inside++; g.advance(0, { draw: true }); if (other) quiet &&= !feed.rect && line.t < .03;
      }
    }
  });
  m.rig.draw = draw; await G.step(20); g.advance(0, { draw: true });
  check(frames > 100 && !m.alive && !h.act && high > 28 && side > 10 && low > 4 && clear && jump < 20,
    desc + ' keeps head and hands clear throughout the last blow', { frames, high, side, low, clear, jump });
  check(inside > 0 && inside === seen, desc + ' still draws the King under the blow', [inside, seen]);
  if (other) check(quiet && feed.rect && feed.top.includes(line) && line.t > .03 && line.t < .3, desc + ' saves the shared notices and their time for the landing', [quiet, feed.rect, line.t]);
  check((view !== 'side' || shift < .01) && c.smooth === smooth && g.zoom === zoom && X.OPT.zoom === 2.5,
    desc + ' restores the camera without moving a friend’s floor', [shift, smooth, c.smooth, zoom, g.zoom]);
}
done();
