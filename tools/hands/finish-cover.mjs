// The sarcophagus between the first pack and the eye used to hide both bodies. Its turned
// footprint matters as well as its height. A translucent foe should keep a translucent bar.
import { game, check, done } from './lib.mjs';

const G = await game({ depth: 1, draw: 0, search: '?opening=on' }), { X, L, E, h } = G, g = X.game, r = g.r;
const tomb = L.props.find(p => p.name === 'emberdeep:crypt' && Math.abs(p.x - 682) < 1);
await G.step(180);
if (check(tomb, 'the first tomb is there')) {
  const shape = r.shape;
  const look = async (x, y) => {
    G.put(h, x, y, 0); g.cam.snap = true; await G.step(4);
    let seen;
    r.shape = function (id, sx, sy, z, o) {
      if (sx === tomb.x && sy === tomb.y) seen = o;
      return shape.apply(this, arguments);
    };
    g.advance(0, { draw: true }); r.shape = shape; return seen;
  };
  for (const view of ['iso', 'topdown', 'side']) {
    X.chooseView(view);
    const before = await look(678, 470), after = await look(680, 490);
    const depth = g.view.order(tomb.x, tomb.y) - g.view.order(678, 470);
    check(view === 'side' ? before === tomb.so : before?.alpha < .4 && before.bias < -depth && before.hides === false,
      view + ' leaves the hero clear behind it', [depth, before]);
    check(after === tomb.so && tomb.so.alpha === undefined, view + ' gives the tomb back its ordinary paint as he clears it');
  }
}
X.chooseView('iso');
const m = G.foe('husk', h.x + 18, h.y); m.hp *= .5;
X.OPT.bars = true; await G.step(3);
const veil = G.page.window.__edExe.veils, rect = E.px.rect;
let painted;
E.px.rect = function (c, x, y, w, k, col) {
  if (w === 16 && k === 2 && col === '#3a1a26') painted = c.globalAlpha;
  return rect.apply(this, arguments);
};
veil.set(m, 1); g.advance(0, { draw: true }); const during = painted;
veil.delete(m); painted = null; g.advance(0, { draw: true }); E.px.rect = rect;
check(during > .1 && during < .4 && painted === 1, 'the bar parts with the foreground foe and comes back with it', [during, painted]);
done();
