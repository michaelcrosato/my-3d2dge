// Throw on a deep legendary (41a-hand-powers.js). A thing counts as it leaves the hand or blade, once.
// A flight back, a hand interrupted, a blow that knocks the light out of it and a set-down are not throws.
import { game, check, done, near, tap } from './lib.mjs';
const G = await game({ keep: true, draw: 0 }), { X, ED, L } = G, W = G.page.window, S = W.__edShield, Q = W.__edLight;
const [x, y] = G.open(4), events = [], power = 'cx.hurled.wave.storm.1';
const light = Q.lights().find(q => q.what === 'torch');
const waves = () => ED.fx.filter(f => f.kind === 'wave' && f.hit?.cx);
G.hear('hurled', e => events.push(e));
function fresh(id = 'wanderer', art) {
  G.clear(); X.MOV.flying.length = events.length = 0;
  const h = ED.hero = ED.heroes[0] = X.newHero(id); G.put(h, x, y, 0); G.hand(h).aimAt = [x + 62, y - 10];
  X.equip(h, X.makeItem({ slot: 'ring', ilvl: 16, rarity: 3, power }));
  if (art) { W.__edArts.learn(h, art); h.slots[2] = art; h.ART_new = null; h.ember = 100; }
  return h;
}
async function leaves(h, thing, what, key = 'interact', hold = 0) {
  const waiting = !events.length && !waves().length;
  await tap(G, h, key, hold); await G.until(() => events.length, 46);
  const [e] = events, [f] = waves();
  check(waiting && events.length === 1 && e.h === h && e.by === h && e.thing === thing && waves().length === 1 && f.src === h &&
    near(f.x, e.x) && near(f.y, e.y) && near(f.ang, e.ang) && Math.hypot(f.x - x, f.y - y) < 30 && Math.abs(f.ang) < .5,
    what + ' starts one wave from the release, in the way it goes', [events.length, waves().length, e?.thing?.kind, f && [f.x - x, f.y - y, f.ang]]);
}
{
  const h = fresh(), k = G.thing('keg', x + 10, y); await G.step(5); await tap(G, h); await G.step(56);
  check(k.heldBy === h, 'a keg in his hands'); await leaves(h, k, 'a keg');
  check(X.MOV.flying.filter(f => f.k === k).length === 1, 'only one keg in flight');
}
{
  const h = fresh(), k = G.thing('keg', x + 10, y); await G.step(5); await tap(G, h); await G.step(56);
  await tap(G, h, 'dodge'); await G.step(24);
  check(!k.heldBy && k.solid && !events.length && !waves().length, 'roll, and the keg is set down');
}
{
  const h = fresh('codex'); X.equip(h, X.makeItem({ unique: 'homeward', ilvl: 9 }));
  const t = S.make(L, { x, y, n: 2 }); S.wears(h, t); await G.step(70); await leaves(h, t, 'the shield');
  await G.step(240); check(h.SHD_on === t && events.length === 1, 'no second throw when the same shield comes back');
}
for (const how of ['down', 'lost', 'throw']) {
  const h = fresh('dan'); light.st = 0; light.fuel = 1; light.x = x; light.y = y; light.z = 0; L.things.push(light); L.HND.uses.push(light.use);
  Q.takes(h, light); await G.step(55);
  if (how === 'throw') { await leaves(h, light, 'the brand', 'interact', 44); check(light.fl?.hard, 'the brand is in flight'); }
  else {
    if (how === 'down') await tap(G, h); else Q.knocked(h, .4);
    await G.step(12); check(light.fl && !light.fl.hard && !events.length && !waves().length, 'no throw when the brand is ' + how);
  }
  await G.step(100);
}
{
  const h = fresh('dan', 'hook'), t = G.thing(W.__edTreasure.fragile({ name: 'pot', x: x + 56, y, o: {} }, 'coin'));
  h.bot.input.aimAt = [t.x, t.y]; await G.step(5); await tap(G, h, 's2'); await G.until(() => h.act?.name === 'HK_carry', 145);
  check(h.act?.piece?.p === t && t.heldBy === h, 'a pot brought in by the Silk Hook');
  await leaves(h, t, 'the pot', 's0'); await G.step(105); check(t.dead && events.length === 1, 'the pot breaks without a second throw');
}
for (const what of ['keg', 'skull', 'coal']) {
  const h = fresh('wanderer', 'batter'); let t;
  if (what === 'keg') t = G.thing('keg', x + 20, y);
  if (what === 'skull') {
    const m = G.foe('skeleton', x + 20, y, { hp: 1 }); X.dealDamage(m, { src: h, el: 'phys', amount: 300, kb: 0, var: 0 }); await G.step(155);
    t = m.lies.parts.find(p => p.kind === 'skull'); Object.assign(t, { x: x + 18, y, z: 0, lies: true, vx: 0, vy: 0, vz: 0 });
  }
  if (what === 'coal') h.skills.batter.rune = 'fungo';
  await G.step(5); await tap(G, h, 's2'); await G.step(43);
  check(events.length === 1 && events[0].how === 'bat' && (t ? events[0].thing === t : events[0].thing?.kind === 'coal') && waves().length === 1, 'one throw for a batted ' + what, [events.length, waves().length]);
}
done();
