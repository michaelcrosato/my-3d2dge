// The exit sparkles every time it is painted. Extra pictures used to spend the pack's
// random draws. Run Dan through the same opening twice, with and without the extra frames.
import { game, check, done } from './lib.mjs';
const play = async paint => {
  const G = await game({ depth: 1, keep: true, seed: 959, draw: 0, search: '?opening=on&character=dan&view=side', size: [960, 640] });
  const { X, h, ED } = G, I = h.bot.input, track = [];
  const at = u => [u.x, u.y, u.z, u.hp, u.act?.name];
  await G.step(440, i => {
    if (i === 145) G.push(h, .96, -.25);
    if (i === 208) G.press(h, 'interact');
    if (i === 214) I._p.interact = false;
    if (i === 307) G.push(h, 1, .04);
    if (i === 374) G.push(h, 0, 0);
    I.aimAt = [665, 450]; I._d.s0 = i >= 240; I._p.s0 = i === 240;
    if (paint && i % 30 === 0) X.game.advance(0, { draw: true });
    if (i % 20 === 0 || i === 439) track.push(JSON.stringify([at(h), ED.foes.map(at)]));
  });
  return track;
};
const first = await play(false), more = await play(true), difference = first.findIndex((s, i) => s !== more[i]);
check(difference < 0, 'the same fight at every sample, how often the stone shines changes nothing', difference);
done();
