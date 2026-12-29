// A bad bank, a blow on a standing hero, a companion's own choice, and a real victory in the Cinder King's hall.
import { game, check, done } from './lib.mjs';
const G = await game({ heroes: 2, draw: 0 }), { X, h, ED } = G, P = X.party, f = G.hs[1], [x, y] = G.open(), M = G.L.map, cx = Math.floor(x / 16), cy = Math.floor(y / 16), c = (cy * M.w) + cx + 1;
const down = () => {
  if (f.dead) X.reviveHero(f); f.HFL_up = null;
  G.put(h, x, y, 0); G.put(f, x + 12, y, Math.PI); P.kill(1); G.put(f, x + 12, y, Math.PI);
};
const was = M.floorTags?.[c], stood = M.blocked[c];
for (const tag of ['deep', 'pit']) {
  down(); M.floorTags ||= []; M.floorTags[c] = tag; M.blocked[c] = 1;
  await G.step(3); const line = P.promptOf(h); G.hold(h, 'interact'); let joined = false;
  await G.step(115, () => { if (f.rigState?.handR > .95 && h.rigState?.handR > .95) joined = true; });
  G.hold(h, 'interact', false);
  check(/Raise/.test(line || '') && f.alive && !f.dead && joined && X.botWalkable(G.L, f.x, f.y) && X.botWalkable(G.L, h.x, h.y),
    'a fall over ' + tag + ', raised onto the bank where the friend stands', [line, f.dead, joined, G.floor(h.x, h.y), G.floor(f.x, f.y)]);
  M.floorTags[c] = was; M.blocked[c] = stood; await G.step(5);
}
down(); await G.step(2); G.hold(h, 'interact'); await G.step(64); const up = f.rig.head()[2], held = f.rigState?.handR > .9;
G.hold(h, 'interact', false); await G.step(3); const early = f.rig.head()[2]; await G.step(54);
check(held && f.dead && early > up - 4 && f.rig.head()[2] < up - 3 && f.rigState?.fallen, 'let go late, the weight settles back onto the floor', [held, up, early, f.rig.head()[2]]);
P.remove(1); const bot = P.add({ character: 'dan' }); G.put(bot, x, y, 0); G.put(h, x + 13, y, Math.PI); P.kill(0); G.put(h, x + 13, y, Math.PI);
const raised = []; G.hear('heroRaise', e => raised.push(e)); const took = await G.until(() => !h.dead, 320);
check(took > 0 && raised.length === 1 && raised[0].by === bot && raised[0].pulled, 'a bot will still raise a friend, even as it steps back with the weight', [took, raised.length, bot.act?.name]);
G.hand(bot); X.game.go('level', { depth: 5 }, { fade: 0 }); await G.until(() => ED.depth === 5 && ED.boss, 360);
const boss = ED.boss; for (const q of ED.heroes) q.inv = 1e5; G.put(h, boss.x, boss.y + 65); G.put(bot, boss.x + 12, boss.y + 65);
await G.step(30); boss.hp = 1; X.dealDamage(boss, { src: h, amount: 1e9, el: 'phys', tags: ['execute'] });
const won = await G.until(() => G.L.FRD, 360); for (const m of ED.foes) m.alive = false;
const [ax, ay] = G.open(2); G.put(h, ax, ay, 0); G.put(bot, ax + 12, ay, Math.PI);
const first = await G.until(() => /five/i.test(P.promptOf(h) || ''), 120); G.press(h, 'interact'); await G.step(); const which = h.act?.toUse?.of;
const struck = await G.until(() => !!G.L.FRD?.length, 390);   // (the King’s own slow motion is still running)
check(!boss.alive && won >= 0 && first > 0 && which === bot && struck > 0, 'the King really falls, then a first tap beside a friend starts the high five', [boss.alive, won, first, struck, h.act?.name, P.promptOf(h)]);
done();
