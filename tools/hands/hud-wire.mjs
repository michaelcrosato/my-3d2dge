// In a shared depth a friend on the other screen gets in a fight. Only their card should go, whoever hosts the game.
import { check, done, FILE } from './lib.mjs';
import { pageRound } from '../hub-page.mjs';
const R = await pageRound({ file: FILE, n: 2, hz: 60, seed: 11, search: '&hubgoal=9&opening=off', scenario: 'standard' });
await R.start();
const copies = R.cells.map(c => c.copy.ed()), [H, C] = copies, [a, b] = H.ED.heroes, L = H.ED.L;
for (const m of H.ED.foes) m.alive = false;
for (const X of copies) for (const h of X.ED.heroes) { h.bot = null; h.act = null; h.inv = 0; h.z = 0; }
const points = [];
for (let x = 24; x < L.w * 16; x += 16) for (let y = 24; y < L.h * 16; y += 16) if ([0,8,16,24,32].every(d => H.botWalkable(L, x + d, y))) points.push([x, y]);
const ends = [points[0], points.find(([x,y]) => Math.hypot(x - points[0][0], y - points[0][1]) > 160)];
for (const X of copies) for (const h of X.ED.heroes) {
  const [x,y] = ends[h.pid === a.pid ? 0 : 1]; Object.assign(h, { x, y, vx: 0, vy: 0 });
}
await R.C.advance(900);
const cards = () => copies.map(X => X.UI.cardT), read = () => { for (const X of copies) X.UI.cardT = X.UI.card.dur; };
read(); await R.C.advance(150);
check(H.HUB.playing && C.HUB.playing && cards().every(t => t > 2), 'after GO each player has a rule to read', cards());
for (const [i, h] of [a, b].entries()) {
  read();
  const m = H.spawnMonster('husk', h.x + 24, h.y, { instant: true });
  m.ai.aware = true; m.arch = Object.assign(Object.create(m.arch), { ai() {} });
  await R.C.advance(600);
  check(cards()[i] <= 0 && cards()[1 - i] > 1, (i ? 'client' : 'host') + ' in combat leaves the other reader alone', cards());
  m.alive = false; await R.C.advance(500);
}
for (const [i, h] of [a, b].entries()) {
  read(); h.inv = 0; H.dealDamage(h, { src: null, amount: 4, el: 'phys', kb: 0, var: 0 }); await R.C.advance(600);
  check(cards()[i] <= 0 && cards()[1 - i] > 1, 'a hit on the ' + (i ? 'client' : 'host') + ' also clears only that card', cards());
}
const errors = copies.flatMap(X => X.game.errors.map(e => e.where + ': ' + e.message));
check(!errors.length, 'no error on either copy', errors); done();
