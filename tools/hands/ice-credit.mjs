// A second body that slides on the ice still belongs to the blow that set the first one moving.
// Keep the ordinary damage and experience, without giving a proc Wall Toll or Gilt Edge of its own.
import { game, check, done } from './lib.mjs';

const G = await game({ draw: 0, search: '?mechs=ice' }), { h, X, ED, L } = G;
const { foeCrash } = G.page.window.__edFoe, ice = X.REG.mechanics.ice, [x, y] = G.open(5);
const tree = X.UI.panels.tree.api, hits = [], crashes = [];
X.UI.who = h; h.pts.passive = 30;
for (const n of Object.values(tree.N)) if (n.hands) tree.buy(n.id);
X.UI.who = null;
G.hear('hit', e => hits.push(e)); G.hear('crashed', e => crashes.push(e));

for (const indirect of [true, false]) {
  G.clear(); G.put(h, x - 50, y); const first = G.foe('husk', x, y), next = G.foe('husk', x + 14, y);
  await G.step(32); hits.length = crashes.length = 0;
  X.dealDamage(first, X.heroHit(h, 1, { extra: { proc: indirect } }));
  next.x = first.x + first.r + next.r + 1; next.y = first.y;
  first.vx = 280; first.vy = 0; first._mkaSlide = 1;
  ice.update(L, 1 / 60);
  const bowled = hits.find(e => e.tgt === next);
  check(next._mkaBowl === first && bowled?.src === h && next.hp < next.maxHp && !!bowled.hit.indirect === indirect,
    'the next skater takes the hit with the original credit', [indirect, next.vx, next.hp, bowled?.hit.indirect]);
  // Put the wall in the second skater’s path. Let the ice deliver the slam itself.
  const u = Math.floor(x / 16) + 3, v = Math.floor(y / 16);
  L.map.set(u, v, 1); next.x = u * 16 - next.r - 1; next.y = y; first._mkaSlide = 0;
  ice.update(L, 1 / 60); L.map.set(u, v, 0);
  const wall = crashes.find(e => e.m === next && e.into === 'wall'), paid = ED.drops.some(d => d.kind === 'gold');
  const fired = ED.fx.some(f => f.kind === 'bolt' && f.src === h);
  check(wall?.h === h && wall.indirect === indirect && paid === !indirect && fired === !indirect,
    indirect ? 'the wall gives no reward to a proc' : 'a direct blow still earns the gold and the shards', [wall?.indirect, paid, fired, next.vx]);
}

G.clear(); G.put(h, x, y); const a = G.foe('husk', x + 18, y), b = G.foe('husk', x + 32, y);
await G.step(32); hits.length = 0;
const same = X.heroHit(h, 1);
foeCrash(a, { into: 'floor', by: h, indirect: true, own: () => same, round: [34, () => same] });
check([a, b].every(m => hits.some(e => e.tgt === m && e.hit.indirect)) && !same.indirect,
  'both body and splash are marked without changing the maker’s hit');
const keg = G.thing('keg', x - 18, y);
foeCrash(a, { into: 'thing', by: h, who: keg, indirect: true, hit: () => same });
check(keg.src === h && keg.indirect && !same.tags.includes('body'), 'the tag reaches the fuse and leaves the original hit alone');
const shock = { src: a, amount: 5, kb: 0, el: 'phys', tags: ['mechanic'] };
h.inv = 0;
foeCrash(a, { into: 'floor', indirect: true, heroes: [34, () => shock] });
check(hits.some(e => e.tgt === h && e.hit.indirect) && !shock.indirect, 'a shock to the hero keeps the same origin');
done();
