// A depth keeps its foes when the party steps through a portal. Its clock starts again. What was over stays over,
// and another freeze answers every fresh press, even in the first seconds after getting back.
import { game, player, check, done, near } from './lib.mjs';

const G = await game({ depth: 10, seed: 3, heroes: 3, draw: 0 }), { X, ED, L, hs, h } = G, A = G.page.window.__edAil, says = m => G.page.window.__edFoe.foeWears(m);
const press = hs.map(q => player(G, q)), shake = async () => {
  for (const q of hs) for (let i = 0; i < 3; i++) X.REG.statuses.chill.apply(q, 3);
  const shook = hs.map(() => 0), took = hs.map(() => 0);
  await G.step(90, i => {
    hs.forEach((q, j) => {
      if (q.rigState.struggled) shook[j]++;
      if (q.st.freeze) { if (i % 10 === 0) press[j](true); }
      else if (!took[j]) took[j] = i + 1;
      if (i % 10 === 2) press[j](false);
    });
  });
  return [shook, took];
};
const { x, y } = L.start, clear = q => !q.rigState.ailHauls && !q.rigState.thrownOpen && !q.rigState.coughing && !q.rigState.shocked;
await G.step(420);
const web = G.find((a, b) => G.floor(a, b) === 'web' && X.botWalkable(L, a, b));
G.put(h, ...web); await G.step(6); check(h.rigState.ailHauls, 'the web takes hold');
G.put(h, x, y); await G.step(50);
const first = await shake();
check(first[0].every(n => n === 4) && first[1].every(n => n < 40), 'all three shake free on four presses', first);
const m = G.foe('husk', x + 50, y), other = G.foe('husk', x + 30, y);
for (const q of [...hs, m]) { A.bag(q).cough = ED.t; X.REG.statuses.shock.apply(q); }
await G.step(3); check(hs.every(q => q.rigState.coughing && q.rigState.shocked) && says(m).shocked, 'steam and lightning catch the party and the foe');
await G.step(48); check(hs.every(clear), 'off the web, thawed and done coughing before leaving');
G.page.key('keydown', 'KeyT'); await G.step(2); G.page.key('keyup', 'KeyT'); await G.until(() => L.portal?.t > .65, 250);
const iced = G.foe('husk', x - 50, y);
iced.st.freeze = { t: 1.2 }; X.dealDamage(iced, { src: h, amount: 1, el: 'phys', var: 0, crit: false });
const b = A.bag(m); b.silk = b.pool = ED.t - 1; b.wet = 5;
X.game.reduceMotion = true;   // a single jolt, no later twitches
for (const q of hs) X.REG.statuses.shock.apply(q);
A.bag(other).wet = 5; A.bag(h).slipAt = ED.t - 2;
X.REG.statuses.burn.apply(h, 2); const burn = h.st.burn;
let jumped = 0;
G.hear('levelEnd', () => { X.dealDamage(other, { src: h, amount: 1, el: 'storm', var: 0, crit: false }); jumped = A.AIL.arcs.length; });
G.put(h, L.portal.x, L.portal.y);
await G.until(() => ED.mode === 'town', 240); await G.step(170);
check(ED.mode === 'town' && hs.every(q => clear(q) && q.st.shock), 'no silk, cough, jolt or second thaw on the paving, though the shock still has time to run');
check(h.st.burn === burn && burn.t > 0 && burn.t < 3 && h.hp < h.maxHp, 'a living traveller still has only the time left of a real burn');
check(jumped === 1 && !A.AIL.arcs.length, 'a leap of lightning cannot follow anyone through the door', [jumped, A.AIL.arcs.length]);
const pt = ED.L.portal; G.put(h, pt.x, pt.y); await G.until(() => ED.mode === 'level', 240);
const s = says(m);
check(ED.L === L && ED.foes.includes(m) && !s.shocked && !s.coughing && !s.blinded && s.pose !== 'ailSilk' && s.wet > 0 && near(A.ailWet(m), 5, .3), 'the very same foe resumes wet, without the old shock, cough or silk', [s.pose, s.shocked, s.coughing, s.blinded, s.wet, A.ailWet(m)]);
check(says(iced).frozen > 0 && !says(iced).hurt, 'a frozen foe keeps the time left in the ice without flinching again');
await G.step(180);
check(hs.every(clear), 'the return to the depth brings none of the spent poses back');
const next = await shake();
check(JSON.stringify(first) === JSON.stringify(next), 'the same presses shake all three free in exactly the same time', [first, next]);
const cell = Math.floor(y / 16) * L.w + Math.floor(x / 16); L.map.floorTags[cell] = 'ice';
G.put(h, x, y); G.hand(h); h.vx = 100; G.push(h, -1, 0); await G.step(2);
check(h.rigState.slip > 0, 'a sharp turn on ice can slip again');

// A final press in this depth is at exactly zero by the next clock. It still counts for the brief gap between tugs.
G.push(h, 0, 0); h.st.freeze = { t: .6 }; G.press(h, 'interact'); await G.step(1);
const last = h.rigState.struggled, ice = h.st.freeze, unhook = X.game.hook('enter', () => G.press(h, 'interact'));
X.goTown(); await G.until(() => ED.mode === 'town', 180); unhook();
const firstStep = h.rigState.struggled; G.hand(h); await G.step(5); G.press(h, 'interact'); await G.step(1);
check(last && !firstStep && h.st.freeze === ice && h.rigState.struggled, 'a press on departure counts once, and the next one counts as soon as the gap is over', [last, firstStep, h.st.freeze?.t, h.AIL.tug, ED.t]);
done();
