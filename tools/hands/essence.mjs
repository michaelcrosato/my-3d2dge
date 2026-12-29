// A worn rare gives the salvage control a use, without breaking anything on the hero. Seren can reach the last
// of the powers that fit. Exercise the callbacks actually painted by both panels, the payment and the saved item.
// node tools/hands/essence.mjs [--file path]
import { game, check, done } from './lib.mjs';

const G = await game({ at: 'town' }), { X, h, page } = G, shop = page.window.__edLoot, { UI, MOV } = X;
const stash = shop.stash(), draw = () => G.step(12), action = key => shop.ui.navLast.find(q => q.key === 'btn:' + key)?.act;
const press = async key => { const f = action(key); if (f) f(); await draw(); };
const open = async (where, it) => { UI.closeAll(); UI.open(where); shop[where].select(it); await draw(); };
const rare = () => {
  const it = X.makeItem({ base: 'shoes', rarity: 2, ilvl: 17 });
  h.bag.push(it); X.equip(h, it); return it;
};
h.maxDepth = 32; h.gold = 100000; stash.mats.core = 12;

// The altar used to stop drawing at the last visible row. No choice below it could ever be made.
const large = rare(), ids = Array.from({ length: 24 }, (_, i) => 'cx.slay.nova.fire.' + (i + 1));
for (const id of ids) stash.ess[id] = 1;
await open('mystic', large); await press('imprint');
const grid = () => shop.ui.gridsLast.find(q => q.name === 'ess');
const g = grid();
check(g?.max > 0 && action('ess0') && !action('ess23'), 'the long list scrolls, starting at its first choice');
if (g) {
  const wheel = async () => {
    const r = grid().at; UI.mouse.x = r[0] + 5; UI.mouse.y = r[1] + 4;
    UI.panels.mystic.wheel(1); await draw();
  };
  await wheel();
  check(grid()?.r0 === 1 && large.rarity === 2 && h.gold === 100000, 'a wheel notch turns the list without paying');
  for (let i = 1; i < g.max; i++) await wheel();
  check(grid()?.r0 === g.max && action('ess23') && !action('ess0'), 'the last essence is within reach', [grid()?.r0, g.max, shop.ui.navLast.map(n => n.key)]);
  await press('ess23');
  check(large.power === ids[23] && !stash.ess[ids[23]] && stash.ess[ids[0]] && stash.mats.core === 10, 'the last choice is the one bound and paid for');
}
UI.closeAll(); stash.ess = {};
const newPower = 'stonebound', spec = shop.powerSpec(newPower);
check(spec?.hands && spec.slots.includes('boots'), 'a wall finisher power for boots is in the pool');
if (!spec) done();

const donor = X.makeItem({ base: 'shoes', rarity: 3, power: newPower, ilvl: 16 }); h.bag.push(donor);
const it = rare(), old = JSON.stringify(it.affixes), spent = () => [h.gold, stash.mats.core, stash.ess[newPower]].join('/');
await open('smith', donor); await press('salvage');
check(h.bag.includes(donor) && !stash.ess[newPower], 'a first press on the legendary asks before salvaging');
await press('salvage');
check(!h.bag.includes(donor) && stash.ess[newPower] === 1, 'Harrow recovers one usable essence');
const cores = stash.mats.core, gold = h.gold;
stash.mats.core = 0; shop.smith.select(it); await draw(); await press('salvage');
check(!shop.ui.confirm && !it.power && spent() === [gold, 0, 1].join('/'), 'a short purse keeps both boots and power');
stash.mats.core = cores; const before = spent(); await press('salvage');
check(shop.ui.confirm?.seal === newPower && spent() === before && !it.power, 'the price and power need a second deliberate press');
UI.panels.smith.back(); await draw();
check(!shop.ui.confirm && shop.smith.sel === it && spent() === before, 'Back cancels the binding');
await press('salvage');
const stale = action('salvage');
shop.smith.select(h.gear.weapon); if (stale) stale();
check(spent() === before && it.rarity === 2 && !it.power, 'changing the item cancels a pending press');
shop.smith.select(it); await draw(); await press('salvage'); await press('salvage');
check(h.gear.boots === it && it.rarity === 3 && h.powers.includes(newPower) && JSON.stringify(it.affixes) === old,
  'the original boots and all their lines, now legendary and working');
check(h.gold < gold && stash.mats.core === cores - 2 && !stash.ess[newPower] && !action('salvage'), 'one essence, two cores and gold, no salvage of worn gear');
const cost = gold - h.gold;
UI.closeAll(); X.saveGame();
const loaded = X.loadHeroOrNew(h.character);
check(loaded.gear.boots?.power === newPower && loaded.powers.includes(newPower), 'the new power comes back from the save');

const q = rare(); stash.ess[newPower] = 1; await open('mystic', q); await press('imprint');
const oldClick = action('ess0'), held = spent(); delete stash.ess[newPower]; if (oldClick) oldClick();
check(!q.power && h.gold === gold - cost && stash.mats.core === cores - 2, 'a stale choice at the altar never spends gold or cores');
stash.ess[newPower] = 1; await draw(); await press('ess0');
check(q.power === newPower && h.gold === gold - cost * 2 && stash.mats.core === cores - 4 && !stash.ess[newPower], 'Seren binds the same power for the same price', held);

const u = rare(); stash.ess[newPower] = 1; MOV.off = true;
await open('smith', u);
check(!action('salvage') && !shop.imprint(u, newPower) && stash.ess[newPower] === 1, 'with moves off, neither shop offers a new binding');
MOV.off = false; UI.closeAll();
// Without a hover the player must see a power before spending, and tapping the explanation cannot
// press another item through it. Even if the cursor was left over the panel, the price must remain visible.
{
  const familiar = 'cx.slay.nova.fire.1';
  stash.ess = { [newPower]: 1, [familiar]: 1 };
  await open('mystic', u);
  const input = X.party.UI_in(), device = input.lastDevice; input.lastDevice = 'touch'; await draw();
  await press('imprint'); const funds = spent(); await press('ess0');
  const offer = shop.ui.offer;
  check(offer?.box && spent() === funds && !u.power && shop.ui.confirm?.it === u, 'a first tap only shows the power');
  if (offer?.box) {
    const [x, y, w, height] = offer.box, [l, t, width, size] = offer.at;
    check(x + w <= l || l + width <= x || y + height <= t || t + size <= y, 'the quote clears both the price and the choice');
    const found = UI.hot.slice().reverse().find(r => x + w / 2 >= r.x && x + w / 2 < r.x + r.w &&
      y + height / 2 >= r.y && y + height / 2 < r.y + r.h);
    check(found?.drag && found.x === x && found.y === y && found.w === w && found.h === height, 'the note takes the tap, even above another service');
    if (found?.drag) { found.drag(x + 2, y + 3); await draw(); }
    check(!shop.ui.confirm && !u.power && !shop.ui.offer && spent() === funds, 'the quoted price and the items survive dismissal');
    await press('ess0'); await press('ess1');
    check(!u.power && spent() === funds && stash.ess[familiar] === 1 && shop.ui.confirm?.seal === familiar,
      'a tap on an older power beside a new one still only compares');
    await press('ess0'); await press('ess0');
    check(u.power === newPower && !stash.ess[newPower], 'a deliberate second tap binds the chosen power');
  }
  input.lastDevice = device; UI.closeAll();
}
const byHand = Object.values(shop.cx.T).filter(t => t.hands);
for (const t of byHand) {
  const id = 'cx.' + t.id + '.nova.fire.2', p = shop.powerSpec(id);
  const fitted = X.makeItem({ rarity: 2, ilvl: 26, slot: t.slots[0] });
  stash.ess[id] = 1;
  check(p?.hands && p.name.includes(t.short) && !p.desc.includes('undefined') && shop.imprint(fitted, id) &&
    shop.yield(fitted).ess === id && !stash.ess[id], t.id + ': the same word on the item, in salvage and for imprinting');
}
check(byHand.length === 7, 'all seven triggers can pass through the shops');
done();
