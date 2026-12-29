// One reward per player's choice. A gear effect still lights kegs, and the powder still breaks the next lid,
// but the chain does not become a fresh use of the player's hand on the way.
// node tools/hands/fuses.mjs [--file page]
import { game, check, tap, done } from './lib.mjs';

const G = await game({ depth: 5, draw: 0 }), { X, ED, page } = G, [x, y] = G.open(8), surge = 'cx.opened.surge.void.1';
const lid = d => page.window.__edTreasure.put(x + d, y, 'plain', Math.PI);
for (const why of ['sword', 'gear', 'chain', 'foe', 'friend']) {
  G.clear(); const h = ED.hero = ED.heroes[0] = X.newHero('wanderer'); G.hand(h); G.put(h, x, y, 0);
  for (const [slot, power] of [['amulet', 'cx.opened.nova.fire.1'], ['ring', surge]]) X.equip(h, X.makeItem({ slot, power, rarity: 3, ilvl: 22 }));
  h.pts.passive = 20; X.UI.panels.tree.api.buy('nt_hiddenflask');
  h.potions = 0; h.inv = 100; h.bot.input.aimAt = [x + 86, y];
  const from = why === 'gear' || why === 'chain' ? lid(20) : null, d = from ? 48 : 20;
  const k = G.thing('keg', x + d, y), last = why === 'chain' ? G.thing('keg', x + d + 23, y) : k;
  const to = lid(d + (why === 'chain' ? 50 : 27));
  await G.step(8);
  if (why === 'foe' || why === 'friend') {
    const src = why === 'foe' ? G.foe('husk', x + 90, y) : X.party.add({ character: 'dan' });
    if (why === 'friend') { G.hand(src); G.put(src, x, y - 30, 0); }
    k.onHit({ src, el: 'phys', amount: 30, tags: ['melee'] });
  } else await tap(G, h, 's0');
  await G.step(180);
  const n = why === 'foe' || why === 'friend' ? 0 : 1;
  check(last.dead && to.st && (!from || from.st), why + ' still sets off the powder and opens the far lid');
  check(h.potions === n && Number(h.buffs.some(b => b.id === 'cx:' + surge)) === n, why + ' pays only for an opening of his own', h.potions);
}
done();
