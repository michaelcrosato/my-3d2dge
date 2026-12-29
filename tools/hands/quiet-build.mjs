// At a real sleeping camp a held lid is still a quiet choice, even with a full set of opening powers.
// node tools/hands/quiet-build.mjs [--file path]
import { game, check, tap, done } from './lib.mjs';
const G = await game({ depth: 1, draw: 0 }), { X, ED, page } = G, W = page.window, R = W.__edRest, TR = W.__edTreasure;
const [x, y] = G.open(4), opened = [], hits = [];
G.hear('opened', e => opened.push(e)); G.hear('hit', e => hits.push(e));
await G.step(200); G.clear(); ED.L.RST = null;
const h = ED.hero = ED.heroes[0] = X.newHero('wanderer'); G.hand(h); h.inv = 1000;
const surge = 'cx.opened.surge.fire.1';
for (const [slot, power] of [['helm', 'frostlock'], ['ring', 'cx.opened.chain.fire.1'], ['gloves', 'cx.opened.volley.fire.1'],
  ['amulet', 'cx.opened.strikes.fire.1'], ['ring2', surge]]) {
  X.equip(h, X.makeItem({ slot: slot === 'ring2' ? 'ring' : slot, rarity: 3, ilvl: 16, power }), slot);
}
h.potions = 0; h.pts.passive = 20; X.UI.panels.tree.api.buy('nt_hiddenflask'); X.UI.panels.tree.api.buy('ks_giltedge');
const group = Array.from({ length: 6 }, (_, i) => X.spawnMonster('husk', x + i, y, { instant: true, level: 1 }));
for (const m of group) m.pack = 77;
if (!check(R.lay(group, 'beds'), 'the sleeping pack has its beds')) done();
const camp = R.of(ED.L).packs[0];
for (const m of camp.all) if (!R.sleeps(m)) m.alive = false;
let lid;
outer: for (const d of [65, 70, 75]) for (let a = 0; a < 6.2; a += .28) {
  const u = camp.x + Math.cos(a) * d, v = camp.y + Math.sin(a) * d;
  if (TR.free(ED.L, u, v, 16) !== true) continue;
  lid = TR.put(u, v, 'plain', a); G.put(h, u + 13 * Math.cos(a), v + 13 * Math.sin(a), a + Math.PI); break outer;
}
await G.step(18); await tap(G, h, 'interact', 150);
check(lid?.lifted && opened.length === 1 && opened[0].thing === lid && opened[0].h === h, 'the player actually lifted a lid at the camp');
check(!camp.st && !camp.all.some(m => m.st.freeze) && !hits.length, 'no weapon or freeze breaks the silence');
check(h.potions === 1 && h.buffs.some(b => b.id === 'cx:' + surge), 'Hidden Flask and the personal buff still work');
await G.step(140);
check(!camp.st && !hits.length, 'no late bolt or echo wakes the sleepers');
const L = W.__edLoot, list = Object.keys(L.cx.E), ready = name => !!L.cx.T.opened.test(opened[0], h, { e: name });
check(list.filter(ready).join() === 'surge', 'only the surge answers a lifted lid');
check(list.every(e => /force a chest/i.test(L.powerSpec('cx.opened.' + e + '.fire.1').desc) === (e !== 'surge')),
  'each inscription says which way of opening it counts');
done();
