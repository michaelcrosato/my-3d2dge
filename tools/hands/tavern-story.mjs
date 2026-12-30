// Ness speaks from her table. Her words must reach both the diner across the room and the other player's screen.
// Run against the actual bubbles and split views. A point in a rectangle is no help if a map is drawn over it afterwards.
import { game, check, done, tap } from './lib.mjs';
const G = await game({ at: 'town', heroes: 2, size: [1280, 720], search: '?character=codex', draw: 0 });
const { X, E } = G;
G.h.gold = 100; G.h.maxDepth = 10; X.game.setView('topdown');
const old = G.L; X.goTown({ inside: 'tavern' }); await G.until(() => G.L !== old); await G.step(45);
X.party.split(true); G.put(G.h, 70, 99); G.put(G.hs[1], 168, 194);
for (const h of G.hs) G.hand(h);
await G.step(15); await tap(G, G.h);
const n = G.L.TVN.who.ness;
check(await G.until(() => n.bubble && n.bubble.text.includes(X.REG.bosses.broodmother.name), 1250) >= 0, 'the Warden named from across the room');
const box = E.ui.box, words = E.font.text, seen = [], order = [];
const U = G.page.window.__edUI;
U.feed.top.length = 0; U.notify('P2 CONTROLS', '#fff', 3);
const controls = U.feed.top[0];
let over = false;
const record = what => { const v = X.game.r.viewport; if (v) order.push([v.i, what]); };
E.font.text = function(g, s) {
  if (/^P[1-4]$/.test(s)) record('seat');
  if (s === 'P2 CONTROLS') over = true;
  return words.apply(this, arguments);
};
E.ui.box = function(g, x, y, w, h, o) {
  if (o && o.bg === '#f0e8d8') { seen.push([x, y, w, h]); record('story'); }
  return box.apply(this, arguments);
};
try {
  for (const view of ['topdown', 'iso', 'side']) {
    X.game.setView(view); X.game.cam.snap = true; await G.step(4); seen.length = 0;
    X.game.advance(1 / 120, { draw: true });
    const views = X.party.views();
    check(views.length === 2 && views.every(v => seen.some(([x, y, w, h]) => x >= v.x && x + w <= v.x + v.w && y >= v.y && y + h <= v.y + v.h &&
      (x + w < v.x + v.w - 78 || y > v.y + 58))), view + ': room for what she says in both views, clear of both little maps', [seen, views]);
  }
  check(!over && controls.t === 0, 'the legend waits its full turn while Ness speaks on a split', [over, controls.t]);
  X.party.split(false); X.game.cam.snap = true; await G.step(28);
  X.game.advance(1 / 120, { draw: true });
  check(!over && controls.t === 0, 'on one screen too', [over, controls.t]);
  // Two Dans share a view with Ness. The names that tell them apart and the arrow to the other players went over her words.
  for (const character of ['wanderer', 'dan']) { const h = X.party.add({ character }); G.hand(h); G.put(h, 110, 80); }
  X.party.split(true);
  for (const view of ['iso', 'side', 'topdown']) {
    X.game.setView(view); X.game.cam.snap = true; await G.step(10); order.length = 0;
    X.game.advance(1 / 120, { draw: true });
    const last = new Map(order);
    check(last.size === 4 && order.some(a => a[1] === 'seat') && [...last.values()].every(q => q === 'story'), view + ': every view reads the line over the party markers', order);
  }
  await G.until(() => !G.L.TVN.news, 1350); await G.step(40); X.game.advance(1 / 120, { draw: true });
  check(over && controls.t > 0 && controls.t < 1, 'the whole controls notice follows the last voice', [over, controls.t]);
} finally { E.ui.box = box; E.font.text = words; }
done();
