// The label of the room's prize has to clear both bodies, on the frame of release and while the item flies.
// In profile the run out of a north cell must not cross behind the person holding the gate up.
import { game, check, done } from './lib.mjs';
for (const depth of [3, 7]) {
  const G = await game({ depth, keep: true, draw: 0, search: '?view=side', size: [1280, 720] }), { ED, X, L, h } = G, S = G.page.window.__edRescue, s = L.RSC;
  if (!check(s && s.fixture, 'an occupied ' + (depth === 3 ? 'cage' : 'cell'))) continue;
  const g = X.game, n = s.person;
  ED.foes.length = 0; X.UI.cardT = 0; G.put(h, ...S.stand(s), s.a); g.cam.snap = true;
  await G.step(80); G.hold(h, 'interact');
  let apart = Infinity, crossing = 0, saysGate = false;
  await G.until(() => {
    if (n.st === 1) {
      crossing++; apart = Math.min(apart, Math.abs(n.x - h.x));
      if (h.act?.gate && !s.use.text(h).includes(n.S.name)) saysGate = true;
    }
    return s.done;
  }, 500);
  G.hold(h, 'interact', false);
  if (depth === 7) {
    check(crossing > 10 && apart > 7, 'in profile Sere passes a clear shoulder', [crossing, apart]);
    check(!saysGate, 'the prompt names Sere until she is out');
  }
  const d = L.DLV; await G.until(() => ED.drops.some(t => t.kind === 'item'), 30);
  if (!check(!!d && ED.drops.some(t => t.kind === 'item'), 'the same reward is already in the air')) continue;
  for (const view of ['side', 'iso', 'topdown']) {
    g.setView(view); g.cam.snap = true; let count = 0, over = 0;
    for (let i = 0; i < 3; i++) {
      await G.step(3); g.advance(0, { draw: true });
      for (const t of ED.drops) if (t.lab) {
        const [x, y, w, height] = t.lab; count++;
        for (const b of [d, h]) {
          const [u, v] = g.r.w(b.x, b.y, 0), scale = g.view.zoom || 1, tall = G.E.charView(g.view).bz / g.view.bz;
          const top = g.r.w(b.x, b.y, (b.z + b.head + 7) * tall)[1];
          if (x < u + 9 * scale && x + w > u - 9 * scale && y + height > top && y < v) over++;
        }
      }
    }
    check(count > 0 && !over, view + ' names the reward away from both figures', [count, over]);
  }
}
done();
