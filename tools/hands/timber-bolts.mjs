// A Quillshot near either end of an overturned table. A shot high, wide, or parallel to the face, and a fast one sent back across it.
import { game, check, done, tap } from './lib.mjs';
const G = await game({ at: 'proving', draw: 0, search: '?character=codex' }), { L, X, ED, h } = G;
const T = G.page.window.__edTimber, [x, y] = G.open(4); h.inv = 99;
async function stand() {
  G.clear(); L.BWD = []; G.hand(h); h.cds = {}; h.slotQ = null; h.combos = undefined;
  const t = T.table(L, x, y, 0); G.put(h, x - 24, y + 15, 0); await G.step(4);
  await tap(G, h); await G.step(132);
  check(t.st === 2 && t.cover && t.hittable, 'Codex gets the boards up from the end');
  return t;
}
for (const n of [-1, 1]) {
  const t = await stand(), x0 = t.x, y0 = t.y;
  for (const off of [25 * n, 15 * n]) {
    G.put(h, x0 - 50, y0 + off, 0); h.cds = {}; h.slotQ = null; h.combos = undefined;
    G.hand(h).aimAt = [x0, y0 + off]; await G.step(3); G.press(h, 's0');
    const prior = new Set(ED.fx); let bolt;   // the miss may still be in flight
    await G.step(62, () => { bolt ||= ED.fx.find(f => f.kind === 'bolt' && f.team === 'hero' && !prior.has(f)); });
    const hit = off === 15 * n;
    check(bolt && bolt.hitSet.has(t) === hit && (hit ? t.st === 3 && t.x > x0 && t.by === h : t.st === 2 && t.x === x0),
      'Quillshot at ' + off + (hit ? ' drives it through' : ' misses the end'), [t.st, t.x - x0, bolt?.hitSet.has(t)]);
  }
}
{
  const t = await stand(), cast = o => X.FX.bolt({ team: 'hero', src: h, x: t.x + 25, y: t.y + 14, ang: Math.PI, z: 11, speed: 6000, life: .5, r: 1, ...o });
  const high = cast({ z: 44 }), beside = cast({ x: t.x - 5, y: t.y - 24, ang: Math.PI / 2, speed: 300 });
  await G.step(27);
  check(!high.hitSet.has(t) && !beside.hitSet.has(t) && t.st === 2, 'high over the wood and along the long face both miss');
  const quick = cast({}); await G.step(3);
  check(quick.hitSet.has(t) && t.st === 3 && t.v < 0, 'one step across the whole plank hits from the other side');
}
done();
