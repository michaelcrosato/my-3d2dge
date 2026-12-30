// Which stone hides a hand, which piece of scenery gives way, and whose side cut it is. The same depth seen twice must never step a fall.
import { game, check, done } from './lib.mjs';

const G = await game({ depth: 10, keep: true, heroes: 2, draw: 0 }), { hs: [h, other], L, X, E } = G, g = X.game, H = G.page.window.__edHeavy;
const shroom = L.things.find(q => q.deco === 'shroom'), [x, y] = G.open(5);
function picture(t, view, seat = 0, zoom = 1.25) {
  g.setView(view); g.setZoom(zoom);
  const v = g.view, calls = [], cut = v.isSide ? G.hs[seat].y + 1 : null;
  t.draw({ view: v, viewport: { i: seat }, cut, visible: () => true, shows: () => true, shadow() {}, decal() {},
    w: (a, b, c) => v.p(a - x, b - y, c), queue(a, b, c, fn, o = {}) { calls.push({ y: b, fn, o, order: v.order(a, b, c) + (o.bias || 0) }); } });
  return { calls, cut, post: calls.find(q => q.o.top === t.tall && t.tall) };
}
const silk = L.HVY_silk; G.put(h, silk.x, silk.y + 10);
const cap = picture(shroom, 'side').calls;
check(cap.length >= 2 && cap.every(q => q.o.gives), 'the mushroom and its halo in another hall give way to the side cut');
G.ED.foes = [G.ED.boss]; await G.until(() => h.HND_u === silk.use, 20);
const over = () => picture(silk, 'side').calls.some(q => q.o.gives && q.order > g.view.order(h.x, h.y));
X.UI.cardT = 3;
const loop = over(); G.hold(h, 'interact'); await G.step(36);
check(X.UI.cardT <= 0, 'the first pull has already cleared the entrance card', X.UI.cardT);
check(loop && h.act?.atUse === silk.use && over(), 'the loose loop and then the grip are visible edge on');
G.hold(h, 'interact', false); await G.step(6);
G.clear(); const t = H.pillar(L, x, y);
G.put(h, x - 15.4, y, 0); G.put(other, x + 16, y, Math.PI);
function thins(seat, zoom) {
  const post = picture(t, 'iso', seat, zoom).post, blend = E.px.blend;
  let thin = false;
  try {
    E.px.blend = (g, a, ...rest) => { if (a > 0 && a < 1) thin = true; return blend(g, a, ...rest); };
    post.fn(g.r.ctx);
  } finally { E.px.blend = blend; }
  return thin;
}
for (const z of [1.25, 2.5]) check(thins(0, z) && !thins(1, z), 'only the view from behind the stone sees through it at ' + z + '×');
// Knocked back in the last hall. Though too far to push, the guest can disappear
// behind the capital as well as the lower drums in the isometric view.
G.put(other, x - 47.17, y - 43.36, 0);
for (const z of [1.25, 1.5, 2.5]) {
  const behind = picture(t, 'iso', 1, z).post;
  check(behind.order < g.view.order(other.x, other.y), 'the tall pillar leaves a distant guest visible at ' + z + '×', behind.order);
}
G.put(other, x - 106, y - 106, 0);
check(picture(t, 'iso', 1).post.order > g.view.order(other.x, other.y), 'the pillar keeps its place when he clears the top');
G.put(other, x + 16, y, Math.PI);
G.hold(h, 'interact'); await G.step(36);
const pusher = picture(t, 'iso').post, watcher = picture(t, 'iso', 1).post;
check(h.act?.atUse === t.use && pusher.order < g.view.order(h.x, h.y) && watcher.order > g.view.order(h.x, h.y), 'the near knuckles read over the edge in the pusher’s view alone');
G.hold(h, 'interact', false); await G.step(10);
G.put(h, x + 25, y - 18); G.put(other, x + 25, y - 95);
H.drive(t, null, Math.PI / 3, h); await G.step(40);
const before = [t.fall, t.lean], near = picture(t, 'side'), far = picture(t, 'side', 1);
check(t.st === 1 && near.post.o.solid && near.post.o.gives && near.post.y <= near.cut && near.calls.some(q => q.o.emissive && q.y <= near.cut),
  'the falling stone masks the distant wall’s glow and stays with its warning at the near cut', [t.st, near.post.y, near.cut]);
check(far.post.o.gives && far.post.y > far.cut + 24 && t.fall === before[0] && t.lean === before[1], 'the other side still cuts away distant stone without stepping it');
async function beacon(d) {
  const e = L.exit, r = g.r, queue = r.queue;
  G.put(h, e.x, e.y - d); G.put(other, h.x + 6, h.y); g.cam.snap = true; await G.step(4);
  let gives;
  try {
    r.queue = function (a, b, z, fn, o) {
      if (a === e.x && b === e.y && !z && o?.emissive) gives = !!o.gives;
      return queue.call(r, a, b, z, fn, o);
    };
    g.advance(0, { draw: true });
  } finally { r.queue = queue; }
  return gives;
}
check(await beacon(64) === true && await beacon(8) === false, 'the crystal directly in front gives way only beyond the cut');
done();
