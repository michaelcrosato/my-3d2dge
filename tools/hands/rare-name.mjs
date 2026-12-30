// A different wisp can reel right under a gold name, making E read as F. Sweep the rare past
// the sign. Both its name and its remaining life should stay on screen, clear of the key.
import { game, player, check, done } from './lib.mjs';

function picture({ E, X }) {
  const { text } = E.font, { rect } = E.px;
  let cap, life, name;
  E.px.rect = function (canvas, x, y, w, h, c) {
    if (c === '#fff2d0' && h === 9) cap = [x - 1, y - 1, x + w + 1, y + 11];
    if (c === '#ffc46a' && h === 11 && w === 15) cap = [x - 1, y - 3, x + 16, y + 14];
    if (c === '#ffb040' && h === 2 && w === 26) life = [x - 1, y - 1, x + w + 1, y + 3];
    return rect.apply(this, arguments);
  };
  E.font.text = function (canvas, t, x, y, c, o) {
    if (String(t).toUpperCase() === 'THARETH THE HOLLOW') {
      const half = E.font.width(t, o) / 2; name = [x - half, y, x + half, y + (o?.font ? 7 : 9)];
    }
    return text.apply(this, arguments);
  };
  const clear = q => q && q[1] >= 0 && q[3] <= X.game.H && (q[0] >= cap[2] || q[2] <= cap[0] || q[1] >= cap[3] || q[3] <= cap[1]);
  return (missed, at) => {
    cap = life = name = null; X.game.advance(0, { draw: true });
    if (!cap || !clear(name) || !clear(life)) missed.push({ at, cap, life, name });
  };
}
const G = await game({ depth: 3, draw: 0 }), { X, h } = G, [x, y] = G.open(3), look = picture(G);
player(G, h); X.UI.cardT = 0; X.OPT.bars = true; G.put(h, x, y, 0);
for (const view of ['iso', 'topdown', 'side']) {
  G.clear(); X.game.setView(view); X.game.cam.snap = true;
  const m = G.foe('wisp', x + 22, y), other = G.foe('wisp', x + 33, y);
  m.hp = 1; m.reelT = X.game.time + 2; other.elite = 2; other.name = 'Thareth the Hollow';
  await G.step(22); const missed = [];
  for (let z = 0; z <= 62; z += 2) { other.z = z; look(missed, z); }
  check(h.exeCur?.m === m && !missed.length, view + ' keeps the key clear of the other wisp’s name and bar', [missed.length, ...missed.slice(0, 2)]);
}
{
  // An offer pulled down from above a short phone leaves no room over it for the rare.
  const P = await game({ depth: 1, size: [480, 270], draw: 0, search: '?character=codex&view=topdown' }), { X: A, h: hero } = P, [u, v] = P.open(5), read = picture(P);
  await P.until(() => !hero.act); P.clear(); A.UI.cardT = 0; A.OPT.bars = true; P.put(hero, u, v + 47, -Math.PI / 2); A.game.cam.snap = true;
  Object.assign(A.UI.frame, { barL: 327, barB: 39, actT: 112, actL: 358, actR: 474 });
  const m = P.foe('husk', u, v - 47), other = P.foe('husk', u, v - 5), missed = [];
  m.hp = 1; m.reelT = A.game.time + 2; other.elite = 2; other.name = 'Thareth the Hollow';
  await P.step(4); A.game.input.lastDevice = 'touch'; P.page.window.__edUI.feed.top.length = 0;
  for (let d = 34; d <= 68; d += 2) { other.y = hero.y - d; read(missed, d); }
  check(hero.exeCur?.m === m && !missed.length, 'the rare stays on the screen as the key reaches the upper edge', [missed.length, missed[0]]);
}
done();
