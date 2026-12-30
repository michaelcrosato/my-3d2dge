// Quick rounds begin right in the action. Probe the actual drawn lettering at GO on a laptop and both ways round on a phone.
// The first opponent, the key over the knee and the space for the lift must all be readable.
import { game, check, done } from './lib.mjs';

for (const [id, w, h] of [['over-the-brink', 1280, 720], ['over-the-brink', 390, 844], ['break-the-crown', 1280, 720], ['break-the-crown', 844, 390], ['rime-sprint', 1280, 720]]) {
  const G = await game({ at: 'title', keep: true, draw: 0, size: [w, h], search: '?moment=' + id + '&seed=1&limit=' + (id === 'over-the-brink' ? 12 : 15) });
  const { X, ED, E } = G, g = X.game;
  await G.until(() => X.HUB.now >= .29, 1440);
  const title = E.font.title, text = E.font.text;
  let go, name = false, clock, goal, hint;
  E.font.title = function (ctx, s, x, y, o) {
    if (s === 'GO') go = [y, y + 9 * o.scale + Math.ceil(o.scale / 2)];
    if (s === 'THE CINDER KING') name = true;
    return title.apply(this, arguments);
  };
  E.font.text = function (ctx, s, x, y) {
    if (s === 'STRIKE UNTIL HE KNEELS') hint = y;
    if (/^0:\d\d\./.test(s)) clock = y;
    if (s === X.hub.momentGoal(id).toUpperCase()) goal = y;
    return text.apply(this, arguments);
  };
  try { g.advance(1 / 120, { draw: true }); G.page.clock(1000 / 120); }
  finally { E.font.title = title; E.font.text = text; }
  const tag = id + ' ' + w + '×' + h, q = G.h;
  const where = (m, z) => g.r.w(m.x, m.y, z)[1] - X.UI.frame.t;
  check(go && clock >= 0 && go[0] > clock + 10 && go[1] < where(q, q.head) &&
    goal > where(q, q.z) && goal < X.UI.barTop, tag + ' gives the hero the middle of the screen',
    { go, clock, goal, head: where(q, q.head), foot: where(q, q.z), bar: X.UI.barTop });
  if (ED.boss) {
    const crown = where(ED.boss, ED.boss.head);
    check(!name && crown >= 20, tag + ' keeps the crown below the boss bar and names him once', [name, crown]);
    check(hint + 10 < crown || hint > where(ED.boss, ED.boss.z), tag + ' keeps the instruction off the King’s face', [hint, crown]);
  }
}
done();
