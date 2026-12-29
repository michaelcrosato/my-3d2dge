// A thrown Eye lands, rolls and bounces. One release, a crash at the floor and another at the wall.
// An eye bowled by a power can still knock another along. Neither collision is another hand's attack.
import { game, check, tap, done } from './lib.mjs';
const G = await game({ depth: 5, draw: 0 }), { X, ED, page } = G, [x, y] = G.open(8), M = G.L.map;
const thrown = [], crashes = [], hits = [];
G.hear('hurled', e => thrown.push(e));
G.hear('crashed', e => crashes.push(e));
G.hear('hit', e => { if (e.hit.cx) hits.push(e); });
const crash = 'cx.crashed.surge.storm.1', launch = 'cx.hurled.surge.fire.1';
const fresh = () => {
  G.clear(); const h = ED.hero = ED.heroes[0] = X.newHero('wanderer');
  G.hand(h); G.put(h, x, y, 0); h.bot.input.aimAt = [x + 84, y];
  thrown.length = crashes.length = hits.length = 0;
  X.equip(h, X.makeItem({ slot: 'legs', power: crash, rarity: 3, ilvl: 22 }));
  X.equip(h, X.makeItem({ slot: 'ring', power: launch, rarity: 3, ilvl: 22 }));
  return h;
};
const wall = k => { for (let j = -2; j <= 2; j++) M.set(Math.floor(x / 16) + 7, Math.floor(y / 16) + j, k); };
async function heave(h) {
  const m = G.foe('eye', x + 20, y);
  m.hp = m.maxHp * .05; m.reelT = X.game.time + 9;
  await G.step(8); G.hold(h, 'interact'); await G.step(1); h.bot.input._p.interact = false;
  await G.until(() => h.act?.part === 'up', 132); G.hold(h, 'interact', false);
  return m;
}
{
  const h = fresh(); wall(1);
  X.equip(h, X.makeItem({ slot: 'weapon', power: 'slingfire', rarity: 3, ilvl: 22 }));
  const by = G.foe('husk', x + 90, y + 19, { hp: 5000 }), m = await heave(h);
  await G.until(() => m.act?.name === 'bowled' && m.vx < 0, 320);
  const strikes = crashes.filter(e => e.m === m && e.h === h && !e.indirect);
  check(thrown.length === 1 && thrown[0].m === m && m.vx < 0 && strikes.map(s => s.into).join() === 'floor,wall',
    'the flight becomes a roll and reverses at the wall without earning a second throw', [thrown.length, strikes.map(s => s.into)]);
  check([crash, launch].every(id => h.buffs.some(b => b.id === 'cx:' + id)) && hits.filter(e => e.tgt === by && e.hit.el === 'fire').length === 1,
    'the throw, the crash and one Slingfire burst all belong to the thrower');
  wall(0);
}
{
  const h = fresh();
  X.equip(h, X.makeItem({ slot: 'amulet', power: 'cx.opened.nova.fire.1', rarity: 3, ilvl: 22 }));
  page.window.__edTreasure.put(x + 20, y, 'plain', Math.PI);
  const a = G.foe('eye', x + 50, y), b = G.foe('eye', x + 80, y + 12);
  await G.step(10); for (const m of [a, b]) page.window.__edFalls.foeFloor(m, { lie: 'back' }); await G.step(60);
  await tap(G, h, 's0'); await G.step(99);
  check(hits.some(e => e.tgt === a) && [a, b].every(m => crashes.some(e => e.m === m && e.indirect)),
    'a nova from a chest bowls one eye into the next and both remember the source', crashes.map(e => [e.into, e.indirect]));
  check(!h.buffs.some(b => b.id === 'cx:' + launch || b.id === 'cx:' + crash), 'neither body pays a power for that chain');
}
{
  // The first bloater pops into a second one. Even the second bounce against a wall remembers the nova.
  const h = fresh(); wall(1);
  X.equip(h, X.makeItem({ slot: 'amulet', power: 'cx.opened.nova.fire.1', rarity: 3, ilvl: 22 }));
  page.window.__edTreasure.put(x + 20, y, 'plain', Math.PI);
  const a = G.foe('bloater', x + 50, y), b = G.foe('bloater', x + 80, y);
  await G.step(10); a.ai.swell = b.ai.swell = .2;
  await tap(G, h, 's0'); await G.step(135);
  const bumps = crashes.filter(e => e.m === b && e.into === 'wall');
  check(a.MON_popped && bumps.length && bumps.every(e => e.indirect) && !h.buffs.some(q => q.id === 'cx:' + crash),
    'the burst keeps its origin through a second bloater and the wall', [a.MON_popped, bumps.map(e => e.indirect)]);
}
{
  const h = fresh(), m = G.foe('eye', x + 50, y, { hp: 1000 });
  page.window.__edBeasts.bowl(m, 0, 130, h, true);
  X.dealDamage(m, { src: h, amount: 1, crit: false, ang: 0, kb: 190, tags: ['melee'] });
  await G.until(() => crashes.some(e => e.m === m && e.into === 'wall'), 160);
  check(crashes.some(e => !e.indirect && e.m === m) && h.buffs.some(q => q.id === 'cx:' + crash),
    'a fresh blow from the player can redirect a roll and earn the next crash');
}
done();
