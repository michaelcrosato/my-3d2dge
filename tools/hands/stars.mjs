// The twelve optional stars. Old routes and the deep are permanent. A guest, a bot and the hero played by hand may own different trees on one page.
import { game, check, done } from './lib.mjs';

const rows = {
  might: ['nt_embergrip', 'nt_crossguard', 'nt_bonebreaker', 'ks_redhand'],
  grace: ['nt_tailwind', 'nt_springheel', 'nt_spurs', 'ks_stormwing'],
  fortune: ['nt_hiddenflask', 'nt_deepspark', 'nt_walltoll', 'ks_giltedge']
};
const all = Object.values(rows).flat(), G = await game(), O = await game({ search: '?moves=off' }), { h, X } = G, { UI } = X;
const board = g => g.X.UI.panels.tree.api, A = board(G), B = board(O), quiet = { quiet: true };
const old = Object.keys(B.N);
check(old.length === 200 && B.count() === old.length && all.every(id => !B.N[id] && !B.path(id) && !B.buy(id)), 'with the moves off only the old stars exist, even for a direct purchase', old.length);
if (!check(A.count() === old.length + all.length && all.every(id => A.N[id]?.hands), 'three roads with twelve stars, each with its own stable id', A.count())) done();
const N = A.N;
for (const [region, ids] of Object.entries(rows)) {
  const paths = ids.map(id => A.path(id));
  check(ids.every((id, i) => N[id].region === region && N[id].type === (i === 3 ? 'keystone' : 'notable') && paths[i]?.length <= 5 && paths[i].at(-1) === id), region + ' is in reach by level six', paths);
  h.pts.passive = paths[3].length - 1;
  check(!A.buy(ids[3]) && !h.tree.length && h.pts.passive === paths[3].length - 1, region + ' takes nothing for an unfinished road');
  h.pts.passive++;
  check(A.buy(ids[3]) === paths[3].length && h.tree.join() === paths[3].join() && !h.pts.passive && !A.buy(ids[3]), region + ' lights its road once, in order', h.tree);
  const r = A.respec('passive', quiet);
  check(r.passive === paths[3].length && h.pts.passive === r.passive && !h.tree.length, region + ' gives every point back');
}
const apart = all.flatMap(id => Object.values(N).filter(n => n.id !== id && Math.hypot(n.x - N[id].x, n.y - N[id].y) < 16).map(n => [id, n.id]));
check(!apart.length, 'the new stars stand clear of every neighbour', apart);
const keep = n => [n.x, n.y, n.depth, n.name, n.stats, n.links.filter(k => !all.includes(k))];
A.ring(2); B.ring(2);
const altered = Object.values(B.N).filter(n => !N[n.id] || JSON.stringify(keep(N[n.id])) !== JSON.stringify(keep(n)) || A.path(n.id)?.join() !== B.path(n.id)?.join());
check(!altered.length && all.every(id => N[id].links.every(k => N[k].links.includes(id) && !N[k].ring)), 'old stars and two whole deep rings keep their places, stats, paths and links', altered.slice(0, 2));
const auto = g => { const a = board(g); g.h.pts.passive = 202; for (let i = 0; i < 3; i++) a.auto(); return g.h.tree; };
const lit = auto(G), other = auto(O);
check(lit.length === 202 && lit.join() === other.join() && lit.every(id => !all.includes(id)) && A.open() === 1, 'autopilot spends through the core and into the first ring, in the old order', lit.slice(-5));
A.respec('passive', quiet);
h.tree = old.filter(id => id !== 'start' && id !== 'ks_glasscannon'); h.pts.passive = 25; X.computeStats(h);
for (const id of all) A.buy(id);
check(A.open() === 0 && h.pts.passive === 13 && all.every(id => h.tree.includes(id)), 'the extra twelve do not open the deep early');
check(A.buy('ks_glasscannon') === 1 && A.open() === 1, 'the last of the old 199 opens it still');
const deep = A.ring(1).ids.find(id => A.path(id)?.length === 1);
check(deep && A.buy(deep) === 1 && A.open() === 1, 'an old spoke reaches the new ring', deep);
X.saveGame();
const saved = X.loadHeroOrNew(h.character);
check(saved.tree.join() === h.tree.join() && saved.pts.passive === h.pts.passive, 'a save keeps the new stars and a lit deep ring in order');
O.X.party.saveHero(h, O.X.characterSaveKey(h.character));
const hidden = O.X.loadHeroOrNew(h.character);
check(hidden.tree.join() === h.tree.join() && saved.pts.passive === hidden.pts.passive && JSON.stringify(saved.stats) === JSON.stringify(hidden.stats), 'turning moves off hides the new stars without forgetting the save or applying a stat');
A.respec('passive', quiet);
for (const [label, at, k] of [['staged', G.ED, 'staged'], ['round', G.ED, 'round'], ['demo', G.ED, 'demo'], ['versus', X.party.PTY, 'vs'], ['bot', h, 'bot']]) {
  const was = at[k]; at[k] = {};
  check(!A.N.ks_redhand && !A.path('ks_redhand') && !A.buy('ks_redhand') && !h.tree.length, label + ' cannot see or buy the new road');
  at[k] = was;
}
done();
