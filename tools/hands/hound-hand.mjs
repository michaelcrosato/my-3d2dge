// A first-visit bridge with just one dry corner, a guest leaving a call and three hands
// trying to stroke the same dog from one spot. The collar must always belong to a hero here.
import { game, player, check, done } from './lib.mjs';
for (const pit of [true, false]) {
  const G = await game({ depth: 3, heroes: 2, keep: true, draw: 0, search: '?view=topdown' });
  const { X, ED, L } = G, t = L.HOU.stray, [a, b] = G.hs, by = pit ? a : b;
  X.party.split(true); ED.foes.length = 0; for (const m of t.foes) m.alive = false;
  await G.step(220);
  const [x, y] = pit ? [603.5, 495.75] : G.open(3);
  if (pit) {
    const face = Math.atan2(455.32 - y, 584 - x);
    G.put(a, x, y, face); G.put(t, 584, 455.32, face + Math.PI);
    check(G.floor(x + 19 * Math.cos(face), y + 19 * Math.sin(face)) === 'pit', 'its usual place would be in the air');
  } else { G.put(a, x - 44, y, 0); G.put(b, x, y, 0); G.put(t, x + 18, y, Math.PI); }
  t.freeT = 1.6;
  const use = player(G, by), won = [];
  G.hear('hound', e => won.push(e.h)); await G.step(3);
  check(X.hands.useOf(by) === t.use, 'the stray offers its hand prompt');
  use(true); await G.step(6); use(false);
  check(t.st === 2 && by.act?.name === 'HOU_coax', 'one press starts the call');
  if (!pit) {
    X.party.remove(1); await G.step(85);
    if (!check(!t.dead && t.st === 1 && !t.by && !b.hound && !won.length, 'a departed caller leaves the stray free', [t.st, t.dead, b.hound, won.length])) continue;
    G.put(t, x + 18, y, Math.PI); G.put(a, x, y, 0);
    const again = player(G, a); await G.step(8); again(true); await G.step(6); again(false);
  }
  let sniff = false, wet = false, stroked = false;
  await G.step(445, () => {
    if (t.sniffT > 0) { sniff = true; if (!X.botWalkable(L, t.x, t.y)) wet = true; }
    if (a.rigState?.act === 'pet') stroked = true;
  });
  check(sniff && !wet && stroked && !!a.hound && won.length === 1 && won[0] === a,
    'a sniff on dry ground, a stroke and one new friend', [pit, sniff, wet, stroked, t.st, won.length, a.act?.name]);
}
{
  const G = await game({ depth: 3, heroes: 3, draw: 0 }), { X, ED } = G, [x, y] = G.open(4);
  await G.step(200);
  G.h.hound = { n: 3, c: 0 };
  const d = G.page.window.__edHound.ally(G.h, { x, y, facing: 0 }), use = G.hs.map(h => player(G, h));
  d.at = 'heel'; d.stillT = 12;
  G.hs.forEach((h, i) => G.put(h, x - 17 + i * 17, y + 16, -Math.PI / 2));
  await G.step(120); d.at = 'heel'; d.mood = 'sit'; d.x = x; d.y = y; d.vx = d.vy = 0; d.stillT = 12;
  await G.step(4);
  check(G.hs.every(h => X.hands.useOf(h) === d.use), 'all three players can reach the dog', G.hs.map(h => X.party.promptOf(h)));
  use.forEach(key => key(true)); await G.step(3); use.forEach(key => key(false));
  const pets = ED.heroes.filter(h => h.act?.name === 'HOU_pets');
  check(pets.length === 1 && d.use.who === pets[0], 'only one of the simultaneous presses takes the pet spot', G.hs.map(h => h.act?.name));
  await G.until(() => !d.use.who, 660); check(!d.use.who, 'the next hand can have it after the stroke');
}
done();
