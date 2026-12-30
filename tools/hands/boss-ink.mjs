// At the top of the wheel the rider's head may be on screen and the body that paints him out of room.
// Follow both through the climb and the first lurch. The painted pixels are checked in ed-rider-test.mjs.
import { game, check, done, tap } from './lib.mjs';

for (const [players, cases] of [
  [1, [['wanderer', 'side', 'cinderking'], ['codex', 'side', 'colossus'], ['dan', 'side', 'boneking'], ['codex', 'iso', 'fleshtitan'], ['wanderer', 'topdown', 'reaver']]],
  [2, [['dan', 'iso', 'cinderking', true], ['codex', 'side', 'cinderking']]]
]) {
  const G = await game({ depth: 5, draw: 0, size: [1280, 720], heroes: players }), { X, ED, E } = G, g = X.game, B = G.page.window.__edGiants, [x, y] = G.open(8);
  await G.until(() => !G.h.act, 800); X.UI.cardT = 0; X.OPT.zoom = 2.5; if (players > 1) X.party.split(true);
  for (const [who, view, body, hook = false] of cases) {
    G.clear(); g.setView(view); g.setZoom(2.5);
    const h = ED.hero = ED.heroes[0] = X.newHero(who), I = G.hand(h); G.put(h, hook ? x - 55 : x, y, 0); h.inv = 99;
    if (hook) { G.page.window.__edArts.learn(h, 'hook'); h.ART_new = null; h.slots[2] = 'hook'; h.ember = h.maxEmber; I.aimAt = [x + 30, y]; }
    for (const q of G.hs.slice(1)) { G.put(q, x - 80, y, 0); q.inv = 99; }
    const id = body === 'cinderking' ? body : B.compose(20, body, 'ink_' + body), m = ED.boss = X.spawnBoss(id, x + 30, y, { level: 8 });
    Object.assign(m, { dormant: false, introT: 0, woke: true, bosSlept: true, bosWoke: true, patT: 99, x: x + 30, y, facing: 0, untargetable: false, hp: m.maxHp * .68 });
    m.ai.aware = true; g.cam.snap = true; await G.step(60); B.spends(m); await G.step(36); await tap(G, h, hook ? 's2' : 'interact');
    if (hook) await G.until(() => h.act?.pair?.hooked, 180);
    const R = h.rig, draw = R.draw, port = players > 1 ? g.viewports[0] : null, cam = port?.cam || g.cam;
    let grips = 0, gap = 0, shots = 0, saw = 0, painted = false, ink = Infinity, head = Infinity, high = 0;
    R.draw = function (c, a, b, v, ...args) {
      if (!g.r.viewport?.i) {
        painted = true;
        for (const p of [R.head(), R.hand('L'), R.hand('R')]) {
          const [dx, dy] = E.charView(v).p(p[0] - R.x, p[1] - R.y, p[2] - R.z);
          ink = Math.min(ink, a + dx, b + dy, c.canvas.width - a - dx, c.canvas.height - b - dy);
        }
      }
      return draw.call(this, c, a, b, v, ...args);
    };
    await G.step(360, i => {
      const p = h.act?.pair; if (p?.kind !== 'ride') return;
      const s = h.act.rig;
      if (p.E0.action?.beat === 'strike' && s?.pair === 'mount.armed') for (const hand of ['L', 'R']) {
        const q = R.hand(hand); grips++; gap = Math.max(gap, Math.hypot(...['X', 'Y', 'Z'].map((axis, j) => q[j] - s['hand' + hand + axis])));
      }
      const V = E.charView(g.view), at = R.head(), root = g.view.p(h.x, h.y, h.z * V.bz / g.view.bz);
      head = Math.min(head, root[1] - cam.y + V.p(at[0] - R.x, at[1] - R.y, at[2] - R.z)[1]);
      high = Math.max(high, h.z);
      if (!(i % 20)) { shots++; painted = false; g.advance(0, { draw: true }); if (painted) saw++; }
    });
    R.draw = draw;
    const desc = [who, body, view, players].join(' ') + (hook ? ' by the hook' : '');
    check(h.act?.pair?.E0?.phase === 'on' && !!h.act.pair.hooked === hook && high > 20 && head > 28 && shots > 12, desc + ' climbs and stays under the boss bar', [high, head, shots, h.act?.name]);
    if (body === 'cinderking') check(grips >= 12 && gap < 1, desc + ' catches the armour with both hands before pulling up', [grips, gap]);
    check(saw === shots && shots > 0 && ink > 6, desc + ' has room for the face and both hands on the actor image', [shots, saw, ink]);
    await tap(G, h, 'dodge'); await G.until(() => !h.act, 500);
  }
}
done();
