// On the far bank (48e-arts-lie.js). A shot within throwing distance can be a long walk away. Once he has read it, the first bone comes from across that gap.
import { game, tap, check, done } from './lib.mjs';
const G = await game({ depth: 1, keep: true, draw: 0 }), { X, ED, h } = G;
async function stand(visit, turn = 0) {
  const was = G.L; h.visits = { 3: visit - 1 }; h.arts = []; delete h.skills.guard; h.slots[2] = null;
  X.game.go('level', { depth: 3 }, { fade: 0 }); await G.until(() => G.L !== was, 60); await G.step(2); G.hand(h); h.inv = 99;
  const q = G.L.LIE?.find(q => q.art === 'guard'), t = q?.made.find(t => t.art === 'guard'); if (!check(t && q.watch, 'a watch over the book on visit ' + visit)) done();
  ED.foes = ED.foes.filter(m => m === q.watch); for (const m of q.foes) if (m !== q.watch) m.alive = false;
  const f = t.facing + turn * Math.PI / 2; G.put(h, t.x + 15 * Math.cos(f), t.y + 15 * Math.sin(f), f + Math.PI); await G.step(8); return q;
}
const read = async () => { await tap(G, h); return (await G.until(() => h.arts.includes('guard'), 130)) > 0; };
const shot = async m => G.until(() => ED.fx.some(o => o.kind === 'bolt' && o.src === m), 400);
// A bot should not leave the route to start a fight at a book the party has not approached.
{
  const q = await stand(1), b = X.party.mind(h);
  X.party.think(h, b, 1 / 60);
  check(q.watch.act?.name === 'guards' && !b.tgt, 'a companion leaves the sentry at its post for the lesson', b.tgt?.kind);
  G.hand(h); const got = await read(); await G.step(45); X.party.think(h, b, 1 / 60);
  check(got && b.tgt === q.watch, 'a companion fights it once the reader has roused it', b.tgt?.kind);
}
for (const [v, turn] of [[82, 0], [126, 0], [126, 1], [126, -1]]) {
  const q = await stand(v, turn), m = q.watch, ok = await read(), dist = Math.hypot(m.x - h.x, m.y - h.y), steps = await shot(m);
  check(ok && m === q.watch && ED.foes.length === 1 && steps > 0, 'one guard and a shot from the bank, turn ' + turn, [v, dist, ED.foes.length, steps]);
}
// The sentry has fallen. Someone else now stands on the old post. The next one must be free and in sight of the reader.
{
  const q = await stand(126), m = q.watch; m.alive = false; ED.foes.length = 0;
  const here = G.foe('husk', ...q.posts[0]), ok = await read(), n = q.watch, gap = Math.hypot(here.x - n.x, here.y - n.y), steps = await shot(n);
  check(ok && n !== m && gap >= here.r + n.r && steps > 0, 'the relief rises on a free bank and throws', [gap, steps]);
}
// No free bank is better than two bodies in one spot.
{
  const q = await stand(76), m = q.watch; m.alive = false; ED.foes.length = 0;
  for (const p of q.posts) G.foe('husk', ...p);
  const ok = await read(); check(ok && ED.foes.every(m => m.kind === 'husk'), 'nothing rises under another foe', ED.foes.map(m => m.kind));
}
done();
