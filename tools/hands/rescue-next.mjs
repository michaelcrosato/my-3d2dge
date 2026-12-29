// Immediately after the bar in depth 7. The next press at his natural landing belongs to the person he just let out.
import { game, check, done, tap } from './lib.mjs';
for (const walk of [false, true]) {
  const G = await game({ depth: 7, keep: true, draw: 0, heroes: walk ? 2 : 1 }), { X, ED, L } = G;
  const h = walk ? G.hs[1] : G.h, s = L.RSC, S = G.page.window.__edRescue;
  if (!check(s?.kind === 'cell', 'the first cell')) done();
  ED.foes.length = 0; G.put(h, ...S.stand(s), s.a);
  if (walk) G.put(G.h, h.x + 28, h.y);
  await G.step(35); await tap(G, h);
  await G.until(() => s.done && !h.act && X.hands.useOf(h), 350);
  const d = L.DLV;
  if (!check(d && X.hands.useOf(h) === d.use, 'he steps back from the grate and Sere has the next press', [s.done, X.UI.prompt])) continue;
  check(s.by === h && d.owner === h, 'the traveller recognises the one who raised the bars, even in the second seat');
  if (walk) {
    G.push(h, 1, 0);
    const took = await G.until(() => X.hands.useOf(h) === s.use, 34); G.push(h, 0, 0);
    check(took > 0 && !d.carrier, 'one step away from her gives the grate its use back', [took, X.UI.prompt]);
  } else {
    await tap(G, h);
    check(d.carrier === h && h.act?.delver === d && !h.act?.gate, 'a second tap without moving takes Sere up', h.act?.name);
  }
}
done();
