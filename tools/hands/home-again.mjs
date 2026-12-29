// They know who is missing. The cook is embraced on the first visit, the fourth place stays, and a show never writes a rescue to a save.
import { game, check, done } from './lib.mjs';
const G = await game({ at: 'town', keep: true, draw: 0 }), { X, h, ED, page } = G, L = page.window.__edLost;
if (!check(!!L?.here, 'a book of the lost')) done();
const room = async (inside, x, y) => {
  const l = G.L; X.goTown({ inside }); await G.until(() => G.L !== l, 300); G.put(h, x, y, -1.5);
  h.bot = null; await G.step(8); return G.L;
};
const saved = () => X.loadHeroOrNew(h.character).deeds?.delvers || 0;
h.newcomer = undefined; h.deeds = { d: 15, n: 0, b: [] };
{
  const l = await room('tavern', 126, 117), W = l.TVN;
  await G.until(() => W.who.mira.bubble, 400);
  check(W.seats.length === 3 && /Ketta/i.test(W.who.mira.bubble?.text), 'Mira asks about the missing cook before the first rescue', W.who.mira.bubble);
}
for (const view of ['iso', 'topdown', 'side']) {
  X.game.setView(view); h.deeds.delvers = h.deeds.welcome = 1;
  const l = await room('tavern', 132, 117), W = l.HME_house, a = l.TVN.who.mira, b = W.folk[0];
  let together = 0, news = false, clear = false;
  await G.step(880, i => {
    if (i % 115 === 0) X.game.advance(0, { draw: true });
    if (W.pair?.beat === 'hold' && a.duo === b.duo && a.duo && Math.hypot(a.x - b.x, a.y - b.y) < 14) together++;
    if (a.bubble && /Ketta/.test(a.bubble.text)) news = true;
    if (W.told && !a.duo && !b.duo && b.HME_job && Math.hypot(b.x - 128, b.y - 64) < 3 && Math.abs(b.x - a.x) > 15) clear = true;
  });
  check(together > 55 && news && clear && !h.deeds.welcome && saved() === 1, view + ': the two cooks walk into an embrace, let go, and go back to work', [together, news, clear, h.deeds.welcome, b.x]);
  const next = await room('tavern', 129, 112);
  await G.step(192);
  check(!next.HME_house.told && next.TVN.seats.length === 4 && next.HME_house.folk[0].S.name === 'KETTA', 'a new visit still has Ketta and her supper, the first welcome spent');
}
{
  h.deeds.delvers = 127;
  const l = await room(undefined, 450, 315);
  await G.step(200);
  const seen = [];
  for (const id of ['ilsa', 'pip', 'harrow', 'seren', 'finch', 'cobb', 'bram']) {
    const n = l.npcs.find(p => p.id === id);
    G.put(h, n.x + 15, n.y); await G.step(32);
    for (const q of l.npcs) if (q.bubble) seen.push(q.bubble.text);
  }
  check(l.HME_house.home === 127 && !l.HME_house.asked && !seen.some(s => /Tarn/i.test(s)), 'the last name stays unsaid');
}
{
  const old = G.L; h.deeds.delvers = 0; X.game.go('level', { depth: 4 }, { fade: 0 }); await G.until(() => G.L !== old, 200);
  X.bot(true); h.bot.show = true; const before = saved();
  check(L.home(G.L, 1, h) && G.L.HME_returned && !L.here(h, 1) && saved() === before, 'the show can reach the stone without rescuing someone in a real save');
  X.bot(false);
}
{
  const Q = await game({ depth: 4, keep: true, heroes: 2, draw: 0 }), [a, b] = Q.hs, book = Q.page.window.__edLost;
  Q.hand(a); Q.hand(b); a.deeds = b.deeds = undefined;
  check(book.home(Q.L, 1, b) && book.here(a, 1) && book.here(b, 1) && a.deeds !== b.deeds, 'a guest can bring somebody home for both, in separate records');
  const old = Q.L; Q.X.game.go('level', { depth: 6 }, { fade: 0 }); await Q.until(() => Q.L !== old, 300);
  check(book.with(a, 1) && book.with(b, 1) && !book.with(a, 3), 'the mapmaker helps both members of the party');
}
done();
