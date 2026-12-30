// On rail, on ice and in the wind. The real actions must move the selected hero, meet the pack,
// come down on open floor and relinquish whatever they borrowed before the next item.
import { game, check, done } from './lib.mjs';
for (const [hero, view] of [['wanderer', 'topdown'], ['codex', 'side'], ['dan', 'iso']]) {
  const G = await game({ at: 'gallery/moves/cart', search: '?character=' + hero + '&view=' + view, draw: 0, keep: true });
  const { X, h, ED } = G, { GAL } = X;
  for (const [id, required] of [['cart', ['HNB_ride', 'HNB_thrown', 'tumble']], ['gust-ride', ['HNA_ride', 'hnaRide', 'hnaLand']], ['shield-ride', ['SRD_ride', 'board']]]) {
    X.galOpen('moves', id); X.galReset();
    if (!check(GAL.i > 0, hero + ' can select ' + id)) continue;
    const x = h.x, y = h.y, reached = new Set(), rail = ED.L.things.find(t => t.kind === 'HNB_cart'), hit = [];
    G.hear('hit', e => { if (e.tgt.team === 'foe') hit.push(e.tgt.kind); });
    let seat = 0, d = 0;
    await G.step(650, () => {
      if (h.act) reached.add(h.act.name);
      for (const k of required) if (h.rigState[k]) reached.add(k);
      d = Math.max(d, Math.hypot(h.x - x, h.y - y));
      if (rail?.rider === h && h.rigState.seat && rail.v > 50) seat++;
      if (!h.act && reached.size) return false;
    });
    check(required.every(k => reached.has(k)) && d > 110 && hit.length && !h.act && !h.z && X.botWalkable(ED.L, h.x, h.y) && (!rail || seat > 12),
      hero + ' rides ' + id + ' into the pack and comes down on his feet', { reached: [...reached], d, hit, seat, z: h.z });
    X.galOpen('poses', 'idle'); X.galReset();
    check(!ED.L.things.length && !ED.L.mechs.length && !ED.L.mkaWind && !h.drawExtra && !rail?.rider, 'and he leaves it behind');
  }
}
done();
