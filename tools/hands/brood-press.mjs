// A press in the skill buffer can still hatch a kill a beat later. The notice is per press,
// never a count of the idle steps between it and the catch.
import { game, check, done } from './lib.mjs';
for (const [key, skill] of [['Digit2', 'dan_hatch'], ['Digit4', 'dan_burst']]) {
  const G = await game({ search: '?character=dan', draw: 0 }), { h, X } = G;
  h.bot = null; X.UI.cardT = 0; await G.step(180);
  const feed = G.page.window.__edUI.feed, notes = () => [...feed.quick, ...feed.top].filter(q => q.text.includes('NO RIPE BROOD')).reduce((a, q) => a + q.n, 0);
  const press = async (n = 2) => { G.page.key('keydown', key); await G.step(n); G.page.key('keyup', key); };
  const ember = h.ember;
  await press(); await G.step(26);
  check(notes() === 1 && !h.cds[skill] && h.ember === ember, skill + ' says why once, at no cost', [notes(), h.ember, h.cds[skill]]);
  await press(60); await G.step(2);
  check(notes() === 2, skill + ' counts the next press once however long it lasts', notes());
  feed.quick.length = feed.top.length = 0;
  G.page.key('keydown', 'Digit3'); await G.step(12); G.page.key('keyup', 'Digit3');
  await press(); const queued = h.slots[h.slotQ?.i]; await G.step(70);
  check(queued === skill && notes() === 1, skill + ' pressed in Frenzy speaks once when it gets its turn', [queued, notes()]);
  await press(); await G.step(4); h.brood = 1; await G.step(4);
  check(h.act?.skill === skill && h.cds[skill] > 0, skill + ' still takes the newly ripe brood inside the buffer', [h.act?.name, h.slots]);
}
done();
