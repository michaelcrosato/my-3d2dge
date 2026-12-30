// Read the first frame, and keep reading when a pack bunches up. Two nearly level foes used to
// exchange their key every step (23-executions.js) and the number came up underneath it (10-combat.js).
import { game, check, done } from './lib.mjs';

const G = await game({ depth: 1, draw: 0 }), { X, h } = G, [x, y] = G.open(5);
for (const view of ['iso', 'topdown', 'side']) {
  X.game.setView(view); G.clear(); G.put(h, x, y, 0);
  const m = G.foe('husk', x + 25, y, { hp: 100 }); m.hp = 15;
  X.dealDamage(m, { src: h, amount: 3, crit: false, var: 0, kb: 23, ang: 0, tags: ['melee'] });
  await G.step(2);
  const number = m.numQ?.p, sx = q => X.game.view.p(q.x, q.y, 0)[0], gap = number && Math.abs(sx(m) - sx(number));
  check(h.exeCur?.m === m && gap >= 19, view + ' leaves the number beside the first key', gap);
}
X.game.setView('iso'); G.clear(); G.put(h, x, y, 0);
const a = G.foe('husk', x + 23, y - 10), b = G.foe('husk', x + 24, y + 10);
a.hp = b.hp = 1; a.reelT = b.reelT = X.game.time + 2;
await G.step(3); const first = h.exeCur?.m, seen = new Set();
await G.step(46, i => { seen.add(h.exeCur?.m); a.x = x + 24 + (i % 2 ? .5 : -.5); });
check(first === a && seen.size === 1 && seen.has(a), 'two knees passing one another by half a unit keep one key', seen.size);
a.x = x + 25; h.bot.input.aimAt = [b.x, b.y]; await G.step(2);
check(h.exeCur?.m === b, 'a deliberate aim at the nearer one can still take it');
b.x = x + 64; await G.step();
check(h.exeCur?.m === a, 'as soon as it is out of reach the sign moves');
{
  G.clear(); G.put(h, x, y, 0); G.hand(h);
  const m = G.foe('husk', x + 66, y); m.hp = 1; m.reelT = X.game.time + 2;
  const end = m.reelT; await G.step(72); const past = !h.exeCur && !m.act?.noHit;
  m.x = x + 22; await G.step(4); const read = h.exeCur?.m === m && m.act?.noHit;
  await G.step(70); m.x = x + 66; await G.step(4); m.x = x + 22; await G.step(4);
  check(past && read && h.exeCur?.m === m && !m.act?.noHit && m.reelT === end, 'going down out of sight gives one chance when the key appears, even if he steps away and back', [past, read, m.act?.noHit]);
}
{
  G.clear(); G.put(h, x, y, 0); const m = G.foe('husk', x + 35, y); m.hp = 1; m.reelT = X.game.time + 2; m.vx = 140; m.kbT = .25;
  let flashed = 0; await G.step(72, () => { if (h.exeCur) flashed++; });
  check(!flashed && m.x - h.x > 46, 'a knee still sliding well out of reach does not flash its key on the way by', [flashed, m.x - h.x]);
}
done();
