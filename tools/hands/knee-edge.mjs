// On a phone Codex can offer a finish out of sight, or under Revision. Look at the cap and arrow
// actually painted on the first frame, with the controls on either side and across a split.
import { game, check, done, tap } from './lib.mjs';

function sign(G) {
  const { X, E } = G, g = X.game, r = g.r, { rect, poly } = E.px, overlay = r.overlay;
  let over = false; const caps = [], arrows = [];
  r.overlay = fn => overlay.call(r, c => { over = true; try { fn(c); } finally { over = false; } });
  E.px.rect = function (c, x, y, w, k, col) {
    if (over && (col === '#fff2d0' && k === 9 || col === '#ffc46a' && w === 15 && k === 11))
      caps.push([x - 2, y - 3, x + w + 2, y + k + 3, r.viewport?.i]);
    return rect.apply(this, arguments);
  };
  E.px.poly = function (c, p, col) {
    if (over && col === '#ff8a4a' && p.length === 3) arrows.push(p);
    return poly.apply(this, arguments);
  };
  try { g.advance(0, { draw: true }); } finally { E.px.rect = rect; E.px.poly = poly; r.overlay = overlay; }
  return { caps, arrows };
}
const away = ([x, y, u, v], [a, b, c, d]) => u <= a || x >= c || v <= b || y >= d;
const inside = ([x, y, u, v], V) => x >= V.x && u <= V.x + V.w && y >= V.y && v <= V.y + V.h;
const box = ([x, y, w, h]) => [x, y, x + w, y + h];
function points([[l, k], [r, j], [u, v]], a, b) {
  return (u - (l + r) / 2) * (a - u) + (v - (k + j) / 2) * (b - v) > 0;
}
const G = await game({ draw: 0, size: [480, 270], search: '?character=codex&view=topdown' });
const { X, h } = G, g = X.game, F = X.UI.frame, [x, y] = G.open(5);
await G.until(() => !h.act); X.UI.cardT = 0;
// 640 by 360 at browser scale 3. HUD_layout converts its two touch areas to 480 by 270 game pixels.
Object.assign(F, { barL: 327, barB: 39, actT: 112 });
G.page.window.__edUI.notify('A FOE NEAR ITS END SINKS TO ITS KNEES', '#ffb04a', 5);
for (const [view, left, angle, zoom] of [
  ['topdown', false, -1.54, 1.25], ['topdown', false, -.85, 1.25], ['topdown', false, .4, 1.25],
  ['topdown', false, 1.54, 1.25], ['side', true, Math.PI, 1.25], ['iso', false, -.5, 1.25], ['topdown', true, 0, 2.5]
]) {
  Object.assign(F, left ? { actL: 6, actR: 122 } : { actL: 358, actR: 474 });
  G.clear(); X.chooseView(view); X.OPT.zoom = zoom; g.setZoom(zoom);
  const dx = 47 * Math.cos(angle), dy = 47 * Math.sin(angle);
  G.put(h, x - dx, y - dy, angle); g.cam.snap = true;
  const m = G.foe('husk', x + dx, y + dy); m.hp = 1; m.reelT = g.time + 2;
  await G.step(2); g.input.lastDevice = 'touch';
  const { caps, arrows } = sign(G), t = G.page.window.__edUI.feed.rect, [a, b] = g.r.w(m.x, m.y, 0);
  const bad = [[F.actL, F.actT, F.actR, g.H], [F.barL, 0, g.W, F.barB], box(X.hub.map()), [0, g.H - 47, g.W, g.H]];
  if (t) bad.push(box(t));
  const clear = q => inside(q, { x: 0, y: 0, w: g.W, h: g.H }) && bad.every(B => away(q, B));
  const aimed = arrows.length === 1 && arrows[0].every(([u, v]) => clear([u, v, u, v])) && points(arrows[0], a, b);
  check(h.exeCur?.m === m && caps.length === 1 && clear(caps[0]) && aimed,
    [view, zoom, angle, left ? 'left' : 'right'].join(' ') + ' leaves the whole sign pointing to the foe', { caps, arrows, bad, a, b });
}
const last = h.exeCur?.m; await tap(G, h); await G.step(180);
check(last && !last.alive, 'the same press takes the one the sign pointed at');
{
  G.clear(); X.chooseView('side'); X.OPT.zoom = 1.25; g.setZoom(1.25); G.put(h, x, y, 0); g.cam.snap = true;
  const m = G.foe('husk', x + 25, y); m.hp = 1; m.reelT = g.time + 2;
  await G.step(80); g.input.lastDevice = 'keyboard';
  const s = sign(G), [a, b] = g.r.w(m.x, m.y, G.page.window.__edExe.crown(m, g.view) + 5);
  const bounce = g.reduceMotion ? 0 : Math.round(Math.abs(Math.sin(g.time * 5)) * 2);
  check(h.exeCur?.m === m && s.caps.length === 1 && s.arrows.length === 1 && s.arrows[0][2][0] === a && s.arrows[0][2][1] === b + 3 - bounce,
    'an ordinary key keeps its place and bounce over the kneeling foe', { s, a, b, bounce });
}
{
  const P = await game({ draw: 0, size: [1280, 720], heroes: 2, search: '?view=topdown' });
  const { X, hs } = P, [x, y] = P.open(5), g = X.game;
  await P.until(() => hs.every(q => !q.act)); X.UI.cardT = 0;
  const guest = h => { h.input = P.hand(h); h.input.lastDevice = 'gamepad'; h.input.label = a => a === 'interact' ? 'L3' : 'R'; };
  guest(hs[1]); X.party.split(true);
  hs.forEach((q, i) => P.put(q, x - 45, y + 20 - 20 * i, -Math.PI / 2)); g.cam.snap = true;
  const m = P.foe('husk', x + 45, y); m.hp = 1; m.reelT = g.time + 2;
  await P.step(4);
  const { caps, arrows } = sign(P), v = X.party.views().find(t => t.seat === 1);
  check(!hs[0].exeCur && hs[1].exeCur?.m === m && caps.length === 1 && caps[0][4] === 1 && inside(caps[0], v) &&
    arrows.length === 1 && arrows[0].every(([a, b]) => inside([a, b, a, b], v)), 'only the second view shows its L3 and arrow', { caps, arrows, v });
  X.party.split(false);
  for (let n = 2; n <= 4; n++) {
    if (n > 2) { X.party.add({ character: 'dan' }); guest(hs[n - 1]); }
    P.clear(); hs.forEach((q, i) => P.put(q, x - 18 + 12 * i, y + 20, -Math.PI / 2));
    g.cam.snap = true; X.OPT.zoom = 2.5; g.setZoom(2.5);
    const m = P.foe('husk', x, y - 20); m.hp = 1; m.reelT = g.time + 2;
    await P.step(4); g.input.lastDevice = 'touch';
    const s = sign(P), V = { x: 0, y: 0, w: g.W, h: g.H };
    check(s.caps.length === n && s.arrows.length === 1 && hs.every(q => q.exeCur?.m === m) &&
      s.caps.every((p, i) => inside(p, V) && (!i || s.caps[i - 1][2] < p[0])), n + ' share one arrow and room for the touch blade and every pad', s);
  }
}
done();
