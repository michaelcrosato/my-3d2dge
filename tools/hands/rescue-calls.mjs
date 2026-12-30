// The cage rises under the map. Measure the real speech box on the way up, with a guest elsewhere in a split too.
import { game, check, done } from './lib.mjs';
const G = await game({ depth: 3, keep: true, draw: 0, size: [1280, 720] }), { X, E, ED, L, h } = G, s = L.RSC, g = X.game;
ED.foes.length = 0; X.UI.cardT = 0; X.OPT.zoom = 2; G.put(h, ...G.page.window.__edRescue.stand(s), s.a); g.cam.snap = true;
await G.step(72); G.hold(h, 'interact'); await G.step(38);
const box = E.ui.box, seen = [], notices = G.page.window.__edUI;
notices.feed.top.length = 0; notices.notify(E.t('tip.roll.dodge'), '#fff', 4);
E.ui.box = function(g, x, y, w, h, o) { if (o?.bg === '#f0e8d8') seen.push([x, y, w, h]); return box.apply(this, arguments); };
try {
  for (const split of [false, true]) {
    if (split) {
      const p = X.party.add({ character: 'codex' }); G.hand(p);
      G.put(p, ...G.find((x, y) => Math.abs(x - s.x) > 380 && X.botWalkable(L, x, y))); X.party.split(true);
    }
    for (const view of ['iso', 'topdown', 'side']) {
      g.setView(view); g.setZoom(2); g.cam.snap = true; seen.length = 0; g.advance(1 / 120, { draw: true });
      const v = split ? X.party.views().find(v => !v.seat) : { x: 0, y: 0, w: g.W, h: g.H, map: true };
      const tip = notices.feed.rect;
      const fits = ([x, y, w, h]) => x >= v.x && y >= v.y && x + w <= v.x + v.w && y + h <= v.y + v.h &&
        (!v.map || x + w < v.x + v.w - 78 || y > v.y + 58) && tip && y >= tip[1] + tip[3] - 8;
      check(seen.length === 1 && seen.every(fits), view + ' hears Ketta clear of the map and tip' + (split ? ' on the rescuer’s half only' : ''), [seen, v, tip]);
    }
  }
  // The second seat is off to the north-east. Its arrow and trailing P2 must
  // stay clear even as the speaker approaches the right edge on the way up.
  const text = E.font.text, marks = [], n = s.person, start = [n.x, n.y];
  notices.feed.top.length = 0; X.OPT.zoom = 1.5;
  g.setView('topdown'); g.setZoom(1.5); g.cam.snap = true; await G.step(4);
  E.font.text = function (ctx, word, x, y) {
    if (word === 'P2' && g.r.viewport?.i === 0) { const m = ctx.getTransform(); marks.push([x + m.e, y + m.f]); }
    return text.apply(this, arguments);
  };
  try {
    for (const [rise, north] of [[0, 170], [20, 225], [40, 300]]) {
      const v = g.view, [dx, dy] = v.toGround(40, -rise), [a, b] = v.toGround(400, -north);
      n.x = start[0] + dx; n.y = start[1] + dy; G.put(G.hs[1], h.x + a, h.y + b);
      seen.length = marks.length = 0; g.advance(0, { draw: true });
      const clear = ([x, y, w, t]) => marks.every(([u, v]) => u + 7 <= x || u - 7 >= x + w || v + 6 <= y || v >= y + t);
      check(marks.length && seen.length === 1 && clear(seen[0]), 'the seat marker misses the rising call at ' + rise, [marks, seen]);
    }
  } finally { E.font.text = text; }
} finally { E.ui.box = box; }
done();
