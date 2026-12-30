// A hold's urgent instruction belongs to the hold. A friend breaking it or the Brute slamming him down is not a
// successful escape, but the buttons are his again. Let the normal short fade pass and check the real feed.
import { game, player, check, done } from './lib.mjs';
for (const friend of [false, true]) {
  const G = await game({ depth: 4, heroes: friend ? 2 : 1, draw: 0 }), { h, hs: [, q], X } = G, W = G.page.window;
  player(G, h); X.game.input.lastDevice = 'touch'; X.UI.cardT = 0;
  const [x, y] = G.open(3), m = G.foe('brute', x + 23, y);
  G.put(h, x, y); if (friend) { player(G, q); G.put(q, x + 37, y); }
  await G.step(3); W.__edHold.takes(h, m, 'hug');
  if (!friend) X.game.input.hold('s0', true);
  await G.step(42);
  const n = W.__edUI.feed.top.find(t => t.tip === 'held'), seen = h.act?.name === 'HLD_held' && n?.first;
  if (friend) X.dealDamage(m, { src: q, amount: 5, el: 'phys', kb: 60, ang: Math.PI });
  const off = await G.until(() => h.act?.name !== 'HLD_held', 400), down = h.act?.name === 'down';
  await G.step(48);
  check(seen && off >= 0 && down !== friend && !W.__edUI.feed.top.includes(n) && !W.__edTips.knows(h, 'free'),
    (friend ? 'a friend freed him' : 'a held attack left him to be slammed') + ': the hold instruction goes, no escape learned', [seen, off, down, n]);
}
done();
