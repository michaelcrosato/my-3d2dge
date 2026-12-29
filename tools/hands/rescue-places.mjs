// Delvers are a late addition to an existing depth. A different visit or a player who turned off side rooms still has a rescue.
import { game, check, done, tap } from './lib.mjs';
const G = await game({ depth: 3, keep: true, draw: 0 }), { X, ED, h } = G, H = G.page.window.__edLost, S = G.page.window.__edRescue;
if (!check(S && G.L.RSC, 'there is a lost delver')) done();
const go = async (d, visit = 1) => {
  const old = G.L; h.visits[d] = visit - 1; X.game.go('level', { depth: d }, { fade: 0 });
  if (await G.until(() => G.L !== old, 300) < 0) throw Error('depth ' + d);
  await G.step(3); return G.L.RSC;
};
const ways = s => {
  const L = G.L, p = S.stand(s), W = G.page.window.__edTreasure.way(L);
  return X.botWalkable(L, ...p) && W.off(...p) >= 0 && L.HND.uses.includes(s.use) && L.things.includes(s.person);
};
for (const d of [1, 2]) check(!await go(d), 'the opening is undisturbed at ' + d);
X.TUNE.madeRooms = 0;
for (const d of [3, 7, 11, 12]) {
  const s = await go(d, 2);
  check(s && H.cast[s.id].depth === d && ways(s) && !s.fixture, 'no side rooms, still a walking route at ' + d, [s?.kind, s?.id]);
}
X.TUNE.madeRooms = 2;
h.deeds = { delvers: 255 };
for (const [d, page] of [[3, 'gibbet'], [7, 'cell']]) {
  const s = await go(d), q = G.L.RMB.rooms.find(q => q.page === page);
  if (!check(!s && q?.who && (q.cage?.wind || q.gate)?.use, 'all eight home, the old ' + page + ' still has its captive')) continue;
  ED.foes.length = 0; G.hand(h); h.inv = 99;
  const w = q.cage?.wind, p = w ? [w.x + 14 * Math.cos(w.face), w.y + 14 * Math.sin(w.face)] : G.page.window.__edBook.at(q, 0, -24);
  G.put(h, ...p); await G.step(3); await tap(G, h, 'interact', w ? 210 : 0);
  await G.until(() => q.who.st === 4, 600);
  check(q.who.st === 4 && q.who.hidden && !G.L.DLV && !G.L.HME_returned, 'the ordinary captive makes their own way home');
}
h.deeds = { delvers: 255 ^ (1 << 4), below: [0, 0, 0, 0, 8] };
check(!await go(8, 3), 'a captured delver is absent from the depth where they were lost');
const deeper = await go(9);
check(deeper && deeper.id === 4 && ways(deeper), 'the next depth can have them back', [deeper?.kind, deeper?.id]);
h.deeds = { delvers: 255 ^ (1 << 2) };
const late = await go(16);
check(late && late.id === 2 && ways(late), 'a missed rescue on a walking route after the planned depths');
for (const search of ['?moves=off', '?place=off']) {
  const off = await game({ depth: 3, keep: true, draw: 0, search });
  check(!off.L.RSC && !off.L.HND?.placed?.includes('delvers'), search + ' keeps them out');
}
done();
