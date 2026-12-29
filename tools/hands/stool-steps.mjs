// Ketta's fourth stool and two of the original three. Watch the feet in world space through the turn, the bite and the pause.
import { game, check, done } from './lib.mjs';
const G = await game({ at: 'town', heroes: 3, draw: 0 }), { X, hs } = G, old = G.L;
for (const h of hs) Object.assign(h, { deeds: { b: [5], d: 5, n: 1, delvers: 1 }, gold: 100, newcomer: undefined });
X.goTown({ inside: 'tavern' }); await G.until(() => G.L !== old, 300); await G.step(30);
if (!check(G.L.TVN?.seats.length === 4, 'a place at Ketta’s bar for each')) done();
const party = hs.map((h, i) => {
  const seat = G.L.TVN.seats[[3, 0, 2][i]];
  G.put(h, seat.x, seat.y + 8, -1.55); G.hand(h);
  return { h, seat, cheek: h.rig.o.cheat, steps: { L: 0, R: 0 }, plant: {}, drift: 0 };
});
X.game.setView('side'); await G.step(16); for (const h of hs) G.press(h, 'interact');
await G.step(156, k => {
  if (!k) for (const h of hs) h.bot.input._p.interact = false;
  if (k === 43 || k === 57) X.game.advance(0, { draw: true });
  if (!(k % 2)) return;
  for (const q of party) for (const side of ['L', 'R']) {
    const r = q.h.rig, foot = r.J['foot' + side]; if (!foot) continue;
    const [x, y, z] = r.worldOffset(foot), a = r.x + x, b = r.y + y, was = q.plant[side];
    if (z >= .8) { q.plant[side] = null; q.steps[side]++; continue; }
    const drift = was ? was.drift + Math.hypot(was.a - a, was.b - b) : 0;
    q.plant[side] = { a, b, drift }; q.drift = Math.max(q.drift, drift);
  }
});
for (const { h, seat, steps, drift } of party) {
  check(h.supper === seat.id && seat.by === h && h.gold === 100 - X.TUNE.mealGold, h.character + ' sits down on the right stool and pays once', [h.supper, seat.id, h.gold]);
  if (h.character !== 'codex') check(steps.L && steps.R && drift < 2, h.character + ' steps round it on both feet, no sliding into the seat', [steps, drift]);
}
for (const h of hs) G.press(h, 'interact');
await G.step(3);
check(party.every(({ h, seat, cheek }) => !h.act && !seat.by && h.rig.o.cheat === cheek), 'all three can stand up and face the camera normally again');
done();
