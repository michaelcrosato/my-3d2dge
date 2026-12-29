// Hands words live in the player's pool only. Test the actual candidate lists AND how many draws a kit takes,
// even after a long run populated the cache of composed powers. No saved random output.
// node tools/hands/build-drops.mjs [--file page]
import { game, check, done } from './lib.mjs';
const G = await game({ depth: 4, draw: 0 }), { X, h, ED, page } = G, L = page.window.__edLoot;
const power = id => L.powerSpec(id), word = id => !!power(id)?.hands;
const names = ['slingfire', 'stonebound', 'prismguard', 'wingshear', 'frostlock', 'dreadrider'];
const one = ['homeward', 'bloodknot'], verbs = ['finished', 'hurled', 'crashed', 'parried', 'vaulted', 'opened', 'mounted'];
const expected = [...names, ...one, ...verbs];
const slots = ['weapon', 'boots', 'gloves', 'helm', 'ring', 'amulet', 'legs', 'cloak', 'chest'];
const roll = (kit = false) => {
  const R = X.RNG('the same armour'), pick = R.pick, pool = new Set(), drawn = new Set(), gear = [];
  R.pick = list => {
    if (list[0] && typeof list[0] === 'object') for (const q of list) if (q?.hands) pool.add(q.id);
    return pick(list);
  };
  for (let i = 0; i < 240; i++) {
    const it = X.makeItem({ ilvl: 19 + i % 27, slot: slots[i % slots.length], rarity: i % 4 ? 3 : 4, R, kit });
    if (word(it.power)) drawn.add(it.power.startsWith('cx.') ? 'composed' : it.unique ? 'unique' : 'named');
    gear.push([it.base, it.rarity, it.power, it.dmg, it.el, it.affixes]);
  }
  return { pool, drawn, same: JSON.stringify([gear, R()]) };
};
const first = roll(true), ordinary = roll();
check(expected.every(id => ordinary.pool.has(id)), 'every new power, unique and trigger can be chosen by ordinary loot', [...ordinary.pool]);
check(ordinary.drawn.size === 3 && first.same !== ordinary.same, 'the player can find all three sorts of gear', [...ordinary.drawn]);
check(!first.pool.size && !first.drawn.size, 'a trial kit sees none of them');
const old = (mode, obj, k, v) => {
  const was = obj[k]; let q;
  try { obj[k] = v; q = roll(); } finally { obj[k] = was; }
  check(!q.pool.size && !q.drawn.size && q.same === first.same, mode + ' rolls the same kit and leaves the same next draw');
};
old('moves off', X.MOV, 'off', true);
old('a local versus match', X.party.PTY, 'vs', {});
old('a clip', ED, 'staged', { moment: false });
old('a moment', ED, 'staged', { moment: true });
old('a round', ED, 'round', {});
for (const id of one) {
  const it = X.makeItem({ ilvl: 28, unique: id });
  check(it?.unique === id && it.rarity === 4 && word(it.power) && !L.yield(it).ess, id + ' stays unique when salvaged');
}
for (const id of names) {
  const p = power(id), slot = p?.slots?.[0];
  if (!slot) { check(false, id + ' has a slot'); continue; }
  const fit = X.makeItem({ slot, ilvl: 29, rarity: 2 }), other = slots.find(s => !p.slots.includes(s));
  const wrong = X.makeItem({ slot: other, ilvl: 29, rarity: 2 }), s = L.stash(); s.ess[id] = 1;
  check(!L.imprint(wrong, id) && s.ess[id] === 1 && L.imprint(fit, id) && fit.power === id && !s.ess[id],
    id + ' passes only to a slot that can take it');
}
const moved = verbs.flatMap(t => Object.keys(L.cx.E).flatMap(e =>
  Object.keys(X.REG.elements).map(el => power(['cx', t, e, el, 3].join('.')))));
check(moved.length >= 420 && moved.every(p => p?.hands && p.rank === 3 && p.name && p.desc && !/undefined|\{/.test(p.name + p.desc)), 'the seven verbs make a complete phrase with every element and effect');
check(new Set(moved.map(p => p?.name)).size === moved.length, 'even matching elements and effects have distinct names across triggers');
check(!h.powers.some(word), 'trying a word at a shop never equips the display stock');
done();
