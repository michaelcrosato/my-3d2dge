// The Mother's own light, a real book, the first cast and its homecoming. The mark and the skill work where the reader actually ends up. The first visits of the earlier arts are in arts-first.mjs.
import { game, tap, check, done } from './lib.mjs';
const tome = G => G.L.things.find(t => t.kind === 'ART_tome' && t.art === 'hook' && !t.dead && !t.hidden);
async function hall(id, heroes = 1, visit = 1) {
  const G = await game({ depth: 10, keep: true, heroes, visit, search: '?character=' + id, draw: 0 });
  for (const h of G.hs) { G.hand(h); h.inv = 99; h.ember = h.maxEmber; }
  return G;
}
async function strike(G) {
  const b = G.ED.boss; G.put(G.h, b.x, b.y + 70); await G.step(20);
  b.hp = 1; G.X.dealDamage(b, { src: G.h, amount: 1e9, el: 'phys', tags: ['execute'] });
  return G.L.things.some(t => t.kind === 'LIE_embers' && t.q.art === 'hook');
}
for (const [id, visit, n] of [['wanderer', 1, 1], ['codex', 2, 1], ['dan', 1, 1], ['wanderer', 3, 2]]) {
  const G = await hall(id, n, visit), { ED, X, L } = G, W = G.page.window, A = W.__edArts, K = W.__edHook, h = G.hs[n - 1], boss = ED.boss;
  if (n > 1) A.learn(G.h, 'hook');
  const story = W.__edLie.says(h, 'hook');
  check(!tome(G) && !A.knows(h, 'hook') && /Brood Mother/i.test(story) && /tenth/i.test(story), 'the panel tells ' + h.character + ' under whose light to look', story);
  check(await strike(G) && !tome(G), 'her light appears at her fall, before the book');
  const first = await G.until(() => !!tome(G), 1200), t = tome(G);
  const c = L.things.find(p => p.kind === 'bosschest'), ring = L.HK_rings?.find(p => p.book === t);
  check(first > 0 && t && Math.hypot(t.x - boss.x, t.y - boss.y) < 195 && (!c || Math.hypot(t.x - c.x, t.y - c.y) >= 38) && ring && X.botWalkable(L, ring.x, ring.y),
    'one book near the fallen Mother, clear of her chest, with a ring to practise on', [first, !!c, t?.x, ring?.x]);
  if (!t || !ring) continue;
  const clear = (from, to) => Math.min(...Array.from({ length: 81 }, (_, i) => Math.hypot(L.exit.x - from.x - (to.x - from.x) * i / 80, L.exit.y - from.y - (to.y - from.y) * i / 80)));
  if (n === 1) check(clear(h, t) > 12 && clear(t, ring) > 12, 'no walk through the waking waystone to reach the book or the ring', [clear(h, t), clear(t, ring)]);
  if (n > 1) { check(!t.use.can(G.h) && t.use.can(h), 'the guest still has a page of their own'); G.put(G.h, t.x - 27, t.y - 20, 0); }
  ED.foes.length = 0; const full = h.slots.every(Boolean), old = h.slots.join();
  G.put(h, t.x + Math.cos(t.facing) * 15, t.y + Math.sin(t.facing) * 15, t.facing + Math.PI); await G.step(20);
  const offered = X.hands.useOf(h) === t.use;
  await tap(G, h); await G.step(144);
  check(offered && A.knows(h, 'hook') && (full ? h.slots.join() === old : h.slots.includes('hook')) && h.ART_new?.id === 'hook',
    'a tap reads the page without displacing a single skill', [offered, h.slots, h.ART_new, X.party.promptOf(h)]);
  if (full) { X.UI.who = h; X.UI.open('skills'); await G.step(8); X.UI.panels.skills.api.assign(2, 'hook'); X.UI.closeAll(); }
  const slot = h.slots.indexOf('hook'); if (slot < 0) { check(false, 'the guest can select the art from Skills'); continue; }
  h.bot.input.aimAt = [ring.x, ring.y]; await G.step(4);
  const mark = K.marks(h)[0]; await tap(G, h, 's' + slot);
  let high = 0; await G.step(164, () => { high = Math.max(high, h.z); });
  check(mark?.p === ring && high > 20 && Math.hypot(h.x - ring.x, h.y - ring.y) < 6 && !h.ART_new && !h.act && X.botWalkable(L, h.x, h.y),
    'the first press from the page carries the reader to the ring and clears the bouncing key', [mark?.kind, high, h.x, h.y, ring.x, ring.y, h.act?.name]);
}
// At the shortest legal reach the practice ring still works from either side of the page.
for (const id of ['wanderer', 'codex', 'dan']) {
  const G = await hall(id), { h, X, L } = G;
  X.TUNE.hookReach = 48; await strike(G); await G.until(() => !!tome(G), 1200);
  const t = tome(G), ring = L.HK_rings?.find(q => q.book === t);
  if (!ring) { check(false, id + ' finds a ring on a short thread'); continue; }
  G.ED.foes.length = 0; const seen = [];
  for (const a of [t.facing, t.facing + Math.PI]) {
    G.put(h, t.x + 15 * Math.cos(a), t.y + 15 * Math.sin(a), a + Math.PI);
    h.bot.input.aimAt = [ring.x, ring.y]; await G.step(6);
    seen.push(G.page.window.__edHook.marks(h)[0]?.p === ring);
  }
  check(seen.every(Boolean), id + ' can aim at the first ring from either side with reach at its minimum', seen);
}
{
  const G = await hall('wanderer'); G.page.window.__edArts.learn(G.h, 'hook');
  check(!await strike(G), 'where everybody knows it, only the Mother’s own reward');
  await G.step(840); check(!tome(G), 'no second book on the floor');
}
done();
