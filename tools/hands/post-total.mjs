// In the forge yard a ranged shot from between the two lanterns put the score under
// the points notice. A passing conversation can fill the line above it as well.
import { game, player, check, done } from './lib.mjs';
const G = await game({ at: 'town', draw: 0, size: [1280, 720] }), { E, X, h } = G;
const g = X.game, f = G.L.TRN, m = f.m, old = E.font.text;
let rows = [];
E.font.text = function (ctx, s, x, y, color, o) {
  if (/total|skill point|talk to/i.test(s)) rows.push([s, x, y, E.font.width(s, o)]);
  return old.apply(this, arguments);
};
player(G, h); X.UI.cardT = 0; X.OPT.numbers = true; h.pts.skill = 1;
for (const [view, dx, dy] of [['topdown', 6, -52], ['iso', -50, -50], ['side', 39, -13]]) {
  g.setView(view); G.put(h, m.x + dx, m.y + dy, Math.atan2(-dy, -dx));
  g.cam.snap = true; await G.step(12);
  X.dealDamage(m, { src: h, amount: 8, el: 'fire', crit: false, var: 0, tags: ['attack'] });
  X.UI.prompt = '{key:interact} Talk to Bram'; rows = []; g.advance(0, { draw: true });
  const score = rows.find(r => /total/i.test(r[0])), labels = rows.filter(r => r !== score);
  check(f.counts.get(h)?.dmg && score && labels.length >= 2 && score[1] >= score[3] / 2 && score[1] + score[3] / 2 < g.W && score[2] > 0 &&
    labels.every(q => score[2] + 10 <= q[2] || Math.abs(score[1] - q[1]) > (score[3] + q[3]) / 2 + 2),
    view + ' leaves the post total clear of the points and prompt', [rows, g.r.w(m.x, m.y, 0)]);
}
E.font.text = old; done();
