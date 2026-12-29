// A first press and a short one, then what the player sees on a phone at the landing and at the first climb.
import { game, check, done, tap } from './lib.mjs';
for (const depth of [3, 8, 10]) {
  const G = await game({ depth, draw: 0, keep: true, size: [390, 844], search: '?character=dan&view=side' });
  const { h, L, ED, X, E } = G, W = G.page.window, R = W.__edHeavy;
  const t = depth === 10 ? L.HVY_silk : depth === 3 ? L.HVY[0] : L.BWD.find(t => t.kind === 'BWD_door');
  const [x, y] = depth === 10 ? [t.x, t.y + 10] : depth === 3 ? R.point(t, t.dir, -18) : W.__edTimber.at(t, 11);
  ED.foes = ED.foes.filter(m => m.boss || t.q?.foes.includes(m));
  await G.until(() => !h.act); h.inv = 99; G.put(h, x, y, Math.atan2(t.y - y, t.x - x));
  X.game.cam.snap = true; G.hand(h).lastDevice = 'touch'; await G.step(5);
  const first = X.UI.prompt;
  if (depth === 3) { await tap(G, h); await G.step(27); } else { h.HND_early = X.game.time; await G.step(2); }
  check(t.use === h.HND_u && h.HND_early > 0 && first === X.UI.prompt && /hold/i.test(first), depth + ': an early release never says Hold twice', [first, X.UI.prompt, h.HND_early]);
  if (depth !== 10) continue;
  const labels = [], title = E.font.title, text = E.font.text;
  try {
    E.font.title = (ctx, s, ...a) => { if (/brood mother/i.test(s)) labels.push('card'); return title.call(E.font, ctx, s, ...a); };
    E.font.text = (ctx, s, ...a) => { if (/brood mother/i.test(s)) labels.push('line'); return text.call(E.font, ctx, s, ...a); };
    G.hold(h, 'interact'); await G.step(1); h.bot.input._p = {};
    await G.until(() => h.HND_u?.id === 'ride', 260); G.hold(h, 'interact', false);
    await G.step(4); await tap(G, h); await G.step(48); X.game.advance(1 / 120, { draw: true });
    check(h.act?.name === 'HLD_rides' && labels.includes('line') && !labels.includes('card'), 'her name remains on the bar, the entrance title keeps off the first climb', [h.act?.name, labels]);
  } finally { E.font.title = title; E.font.text = text; }
}
done();
