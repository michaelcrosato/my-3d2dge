// One journey through the actual depths. No room is rebuilt for these checks, no helper acts in place of the player's press.
import { game, check, done, tap } from './lib.mjs';
const story = [[3, 'gibbet'], [4, 'beam'], [6, 'ice'], [7, 'cell'], [8, 'camp'], [10, 'silk'], [11, 'lip'], [12, 'chain']];
const G = await game({ depth: 3, keep: true, draw: 0 }), { X, ED, h } = G, S = G.page.window.__edRescue;
if (!check(S && G.L.RSC, 'there is somebody to bring home by the third depth')) done();
const go = async (d, visit = 1) => {
  const old = G.L; h.visits[d] = visit - 1; X.game.go('level', { depth: d }, { fade: 0 });
  if (await G.until(() => G.L !== old, 300) < 0) throw Error('depth ' + d);
  G.hand(h); await G.step(2); return G.L.RSC;
};
for (const [id, [d, kind]] of story.entries()) {
  const s = id ? await go(d) : G.L.RSC, { L } = G;
  if (!check(s && s.id === id && s.kind === kind && L.HND.uses.includes(s.use), d + ' has the ' + kind, [s?.id, s?.kind])) continue;
  const p = S.stand(s), w = G.page.window.__edTreasure.way(L);
  check(w.off(...p) >= 0 && X.botWalkable(L, ...p), 'a walking route reaches both the rescue and the stone', p);
  ED.foes.length = 0; h.inv = 999; G.put(h, ...p, s.a); await G.step(16);
  const freed = []; G.hear('freed', e => { if (e.thing === s.person) freed.push(e.by); });
  if (!check(X.hands.useOf(h) === s.use, 'the person has the use button', X.hands.useOf(h)?.thing?.kind)) continue;
  if (s.use.hold) {
    await tap(G, h, 'interact', 35); await G.step(85);
    check(!L.DLV && !s.done && !freed.length && X.hands.useOf(h) === s.use, 'an unfinished hold can be tried again');
  }
  await tap(G, h, 'interact', s.use.hold ? 360 : 0, () => !s.done);
  await G.until(() => s.done, 350);
  check(freed.length === 1 && freed[0] === h && s.done && L.DLV?.id === id && L.DLV.rig === s.rig && s.person.hidden,
    'one release, the same person, the same rescuer', [freed.length, s.done, L.DLV?.id, s.person.hidden]);
  check(!L.HME_returned && !G.page.window.__edLost.here(h, id) && !!L.DLV && X.botWalkable(L, L.DLV.x, L.DLV.y), 'free on solid ground, still to be brought home');
}
done();
