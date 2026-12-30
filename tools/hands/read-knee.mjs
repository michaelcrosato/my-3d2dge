// The sign over a kneeling foe (23-executions.js). His next blow used to take it away before a player
// could read it. This is a little time to choose, even when another shot is already on its way.
import { game, player, check, done } from './lib.mjs';

const G = await game({ depth: 1, draw: 0 }), { X, h } = G, F = G.page.window.__edFoe, [x, y] = G.open(5);
const key = (code, down) => G.page.key(down ? 'keydown' : 'keyup', code);
const hit = (m, amount, more) => X.dealDamage(m, { src: h, el: 'phys', amount, var: 0, crit: false, kb: 0, tags: ['melee'], ...more });
async function knee(dx = 20) {
  G.clear(); G.put(h, x, y, 0); h.slotQ = null; h.cds = {}; h.st = {}; h.dodgeT = 0; X.game.timeScale = 1;
  const m = G.foe('husk', x + dx, y, { hp: 100 }); m.facing = Math.PI; m.hp = 2; hit(m, 1, { kb: 23, ang: 0 });
  await G.until(() => m.act?.name === 'reeling', 12);
  return m;
}
const use = player(G, h);
check(X.TUNE.exeGrace === .5, 'the first half second of the reel is his to decide', X.TUNE.exeGrace);

for (const clicks of [false, true]) for (const lift of [false, true]) {
  const m = await knee(), first = h.exeCur?.m === m; let seen = 0, struck = 0, sent = 0, up = false;
  G.hear('execute', e => { if (e.h === h && e.m === m) struck++; });
  G.hear('hurled', e => { if (e.h === h && e.m === m) sent++; });
  key('KeyJ', true);
  await G.step(44, i => {
    if (h.exeCur?.m === m) seen++;
    if (clicks && (i % 15 === 7 || i % 15 === 14)) key('KeyJ', i % 15 === 14);
  });
  const ready = m.alive && h.exeCur?.m === m, swing = h.act?.skill;
  use(true); await G.step(6); if (clicks) key('KeyJ', false);
  if (lift) { await G.step(96); up = m.act?.name === 'aloft'; }
  use(false); await G.step(28); key('KeyJ', false); await G.step(197);
  check(first && ready && seen === 44 && swing && !m.alive && (lift ? up && sent === 1 && struck === 0 : struck === 1 && sent === 0),
    'attack ' + (clicks ? 'pressed eight times a second' : 'held') + ', a third of a second to see it, then ' + (lift ? 'a hold and release' : 'a tap'), [first, seen, ready, swing, struck, sent, up]);
}
{
  const m = await knee(), far = G.foe('husk', x + 55, y), contacts = [];
  m.st.burn = { t: 3, p: 45, src: h }; m.st.stun = { t: 1.5 };
  X.FX.bolt({ src: h, x, y, ang: 0, speed: 180, hit: { amount: 42 }, onHit: (p, q) => contacts.push(q) });
  const until = m.reelT;
  await G.step(50);
  check(m.alive && m.hp === 1 && m.act?.noHit && !F.aimable(m) && !hit(m, 50) && contacts.length === 1 && contacts[0] === far && m.reelT === until, 'burn waits, attack and bolt pass it by, the bolt hits the next foe only', [m.hp, m.act?.name, contacts.length]);
  await G.step(20); check(!m.alive, 'even stunned it gets just the same time, and then the fire can kill it', m.hp);
}
{
  const m = await knee(33), body = G.foe('skeleton', x + 12, y);
  const a = F.flingFoe(body, { by: h, ang: 0, up: 35, speed: 170 });
  await G.step(40); check(a.met.has(m) && !m.alive, 'a body thrown through it still knocks it down', [a.left, m.hp]);
}
{
  const m = await knee(34), body = G.foe('skeleton', x + 14, y);
  F.flingFoe(body, { by: h, ang: 0, up: 13, speed: 55, hits: { foe: null } });
  await G.step(30); check(!m.alive, 'the impact as that body lands beside it still reaches it', m.hp);
}
{
  G.clear(); G.put(h, x, y, 0); const m = G.foe('husk', x + 22, y, { hp: 100 });
  G.page.window.__edFalls.foeFloor(m, { lie: 'back' }); m.reelT = X.game.time + 2; await G.step(4);
  const first = m.act?.name === 'floored' && h.exeCur?.m === m && !hit(m, 500, { tags: ['blast'] });
  await G.step(70); const open = F.aimable(m);
  await G.until(() => m.act?.name === 'reeling', 200);
  check(first && open && F.aimable(m) && hit(m, 500, { tags: ['blast'] }) > 0, 'laid flat, then on its knees, it gets one chance to read the key', [first, open, m.act?.name]);
}
{
  X.TUNE.exeGrace = 0; const m = await knee();
  check(m.act?.name === 'reeling' && F.aimable(m) && hit(m, 100) > 0 && !m.alive, 'set to zero, the next blow can take it at once');
  X.TUNE.exeGrace = 1; X.TUNE.exeWindow = .3; const q = await knee();
  await G.step(45); check(!q.act && !h.exeCur && F.aimable(q), 'the time to read it never lengthens a short reel', q.act?.name);
}
{
  X.TUNE.exeWindow = 2; X.TUNE.exeGrace = .5; X.bot(true); h.bot.manual = true;
  const m = await knee();
  check(m.act?.name === 'reeling' && F.aimable(m) && hit(m, 100) > 0, 'a pilot with no player gets the old reel, even under direction');
}
done();
