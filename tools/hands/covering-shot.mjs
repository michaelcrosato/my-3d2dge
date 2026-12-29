// Sere chooses the line, so her arrow cannot spend the player's chest or ignite the fuse behind their back.
// A blocker moving into the shot matters just as much as one already there. An ordinary arrow can still light a keg.
import { game, check, done } from './lib.mjs';
const G = await game({ depth: 5, draw: 0, search: '?view=side&character=dan' }), { h, L, X, ED } = G;
await G.step(170);
h.deeds = { d: 7, b: [5], n: 1, delvers: 8 };
X.BUS.emit('levelStart', { L });
const gift = L.HME_away?.get(h);
if (!check(!!gift, 'the returning archer')) done();
let hurt = 0;
G.hear('thingHit', () => hurt++);
const x = 424, y = 680, keg = dx => G.thing('keg', x + dx, y);
function mark() {
  G.clear(); G.put(h, x, y, 0); h.inv = 0; h.hp = h.maxHp;
  gift.rest = gift.bolts = hurt = 0; gift.shot = null;
  return G.foe('husk', x + 38, y, { hp: 100 });
}
for (const what of ['keg', 'cursed']) for (const off of [-18, 18]) {
  const foe = mark(), t = what === 'keg' ? keg(off) : G.page.window.__edTreasure.put(x + off, y, what);
  const hp = h.hp; await G.step(77);
  check(t && !hurt && !t.dead && (what === 'keg' ? t.fuse === -1 : !t.st) && h.hp === hp, (what === 'keg' ? 'a keg' : 'a cursed chest') + (off < 0 ? ' behind' : ' ahead') + ' stays untouched', [hurt, h.hp, t.fuse, t.st]);
  if (off > 0) {
    check(!gift.bolts && foe.hp === 100, 'Sere waits for a clear shot');
    G.put(t, x + 18, y + 36); await G.step(40);
  }
  check(gift.bolts === 1 && foe.hp < 100 && !hurt, 'one arrow when the line is clear', [gift.bolts, foe.hp, hurt]);
}
{
  const foe = mark(); await G.step(9); const k = keg(18); await G.step(70);
  check(gift.bolts === 1 && !hurt && !k.dead && k.fuse < 0 && foe.hp === 100, 'a keg in the path of a flying arrow stops the arrow without taking fire', [gift.bolts, hurt, k.fuse, foe.hp]);
}
{
  const foe = mark(); await G.step(8); const other = G.foe('husk', x + 20, y, { hp: 100 });
  other.ai.aware = false; await G.step(43);
  check(gift.bolts === 1 && other.hp === 100 && foe.hp === 100, 'a stray arrow cannot pick a second target');
}
{
  G.clear(); const t = keg(18); hurt = 0;
  X.FX.bolt({ team: 'hero', src: h, x, y, z: 13, ang: 0, speed: 270, life: .54, r: 3, hit: { amount: 1 } });
  await G.step(10);
  check(hurt === 1 && t.fuse > 0, 'a deliberate shot can still light powder', [hurt, t.fuse]);
}
done();
