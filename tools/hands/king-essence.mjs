// A boss chest gives its ordinary loot and, once only, the powers of whoever actually opened it.
// Exercise the foe's real death event, landing and split, then an unclaimed hit and a power hitting for the hero.
import { game, tap, check, done } from './lib.mjs';
const G = await game({ depth: 5, draw: 0, keep: true }), { X, ED, h } = G, boss = ED.boss;
ED.foes = [boss]; G.put(h, boss.x, boss.y + 70, 0); h.inv = 1000;
await G.step(20); boss.hp = 1; X.dealDamage(boss, { src: h, amount: 1e6, el: 'phys', tags: ['execute'] });
const chest = () => G.L.things.find(t => t.kind === 'bosschest');
if (!check(await G.until(() => chest()?.landed, 890) >= 0, 'the King left an unopened chest')) done();
const C = chest(), { x, y } = C, events = [], id = 'cx.opened.surge.fire.1';
G.hear('opened', e => { if (e.what === 'chest') events.push(e); });
X.equip(h, X.makeItem({ slot: 'ring', rarity: 3, ilvl: 16, power: 'frostlock' }));
X.equip(h, X.makeItem({ slot: 'amulet', rarity: 3, ilvl: 16, power: id }));
h.pts.passive = 12; X.UI.panels.tree.api.buy('nt_hiddenflask');
G.put(h, x - 19, y, 0); h.bot.input.aimAt = [x + 9, y]; h.potions = 0;
const close = G.foe('husk', x + 32, y);
await G.step(8); await tap(G, h, 's0'); await G.until(() => C.opened, 126); await G.step(1);
const [e] = events;
check(C.opened && e?.h === h && e.thing === C && e.how === 'split', 'the blow on the real chest belongs to its opener');
check(close.st.freeze && h.buffs.some(b => b.id === 'cx:' + id) && h.potions === 1, 'Frostlock, the surge and Hidden Flask work on that blow');
C.onHit({ src: h });
for (const hit of [{ src: null }, { src: h, tags: ['proc'] }]) {
  const spare = X.party.chest(x, y); spare.landed = true; spare.onHit(hit);
  check(spare.opened, 'the lid still opens without an eligible hand');
}
check(events.length === 1 && h.potions === 1, 'a second blow, a stray hit and a proc cannot pay again');
done();
