// When the hero chooses a waiting traveller at the last moment, the stone must let them finish the lift.
// Walking past without a press must still take the party down on time.
import { game, check, done, tap } from './lib.mjs';
for (const mode of ['first', 'again', 'past']) {
  const pair = mode === 'again', G = await game({ depth: 4, heroes: pair ? 2 : 1, draw: 0, search: '?character=dan&view=side' });
  const { X, L, hs } = G, h = hs.at(-1), id = pair ? 5 : 0, [x, y] = G.open(3), events = [];
  Object.assign(L.exit, { x, y, open: true }); G.put(h, x + 17, y, Math.PI);
  if (pair) { X.party.split(true); G.put(hs[0], x - 9, y); }
  const d = G.page.window.__edDelvers.free(L, id, h, { x: x + 5, y, facing: 0 });
  G.hear('delverHome', () => events.push('home')); G.hear('levelClear', () => events.push('clear'));
  await G.step(3);
  if (pair) {
    await tap(G, h); await G.until(() => d.phase === 'walk', 170); G.put(h, x + 17, y, Math.PI); await G.step(4);
    await tap(G, h); await G.until(() => d.phase === 'free', 100);
    check(!d.first && !d.carrier && !L.HME_returned, 'Tovi is waiting beside the stone');
  }
  G.put(h, x + (pair ? 11 : 0), y, Math.PI); await G.step(66);
  if (mode === 'past') {
    const took = await G.until(() => L.leaving, 40);
    check(took > 0 && took <= 19 && !L.HME_returned && events.join() === 'clear', 'no press, the usual time and no unearned rescue', [took, events]); continue;
  }
  const offered = X.hands.useOf(h) === d.use;
  await tap(G, h); const began = d.phase === 'lift' && h.act?.delver === d;
  const took = await G.until(() => L.leaving, 200);
  if (pair) check(G.page.window.__edUI.feed.top.some(n => n.text.includes('is safe in Emberhold')), 'both screens get the guest’s safe return in the notice feed');
  check(offered && began && took > 18 && events.join() === 'home,clear' && hs.every(q => G.page.window.__edLost.here(q, id)),
    pair ? 'a last press to take the child’s hand counts for both players' : 'the greeting and first lift count before the descent',
    [offered, began, took, events, d.phase, h.x - x, d.x - x]);
}
done();
