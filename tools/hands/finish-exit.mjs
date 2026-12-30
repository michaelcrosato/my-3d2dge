// A pounce at Ketta's waystone brought the whole party down before Dan could get away.
// Keep steering back the instant the grip closes. Then walk in by choice.
import { game, check, done, tap } from './lib.mjs';

for (const [hero, foe, seats = 1, portal = false] of [
  ['dan', 'husk'], ['wanderer', 'husk'], ['codex', 'skeleton'], ['dan', 'husk', 2], ['dan', 'husk', 1, true]
]) {
  const G = await game({ depth: 3, heroes: seats, search: '?character=' + hero, draw: 0 }), { h, X, L } = G;
  await G.step(200);
  const [x, y] = portal ? G.open(3) : [L.exit.x, L.exit.y], label = hero + (portal ? ' at a portal' : seats > 1 ? ' with a friend' : ' at the waystone');
  if (portal) L.portal = { x, y, t: 1 };
  if (seats > 1) G.put(G.hs[1], x - 8, y - 6, 0);
  G.put(h, x - 6, y + 14, -1.13);
  const m = G.foe(foe, x + 5, y - 8);
  m.hp = m.maxHp * .1; m.reelT = X.game.time + 9; await G.step(25);
  const dist = () => Math.hypot(h.x - x, h.y - y);
  check(dist() > 12 && h.exeCur?.m === m, label + ' gets a finish outside the ring', [dist(), !!h.exeCur]);
  await tap(G, h, 'interact', 7);
  let pulled = false, clock = 0;
  await G.step(245, i => {
    if (i === 42) G.push(h, -.35, .92);
    if (h.act?.name === 'execute' && dist() < (portal ? 9 : 12)) { pulled = true; clock = Math.max(clock, L.exitT || 0); }
    if (G.L !== L || L.leaving || h.act?.name === 'portalin' || (!h.act && dist() > 25)) return false;
  });
  G.push(h, 0, 0);
  if (!check(pulled && !m.alive && !clock && G.L === L && !L.leaving && !h.act && dist() > 25, label + ' finishes across the ring and walks away', [pulled, m.alive, clock, L.leaving, h.act?.name, dist()])) continue;
  // From a standstill the stick still takes him straight through.
  await G.step(22); G.push(h, (x - h.x) / dist(), (y - h.y) / dist());
  const on = await G.until(() => dist() < 6 || h.act?.name === 'portalin', 100); G.push(h, 0, 0);
  const went = await G.until(() => h.act?.name === (portal ? 'portalin' : 'leapin'), 115);
  check(on >= 0 && went >= 0, label + ' can walk back in and go', [on, went, dist(), h.act?.name]);
}
done();
