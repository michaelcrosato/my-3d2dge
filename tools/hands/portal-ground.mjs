// Press T where the default step ahead ends in rock or in the air. Then walk through, take
// the portal back and check the landing. A repaint cannot hurry the threshold's opening.
import { game, check, done } from './lib.mjs';

for (const [name, depth, at, face, n] of [
  ['wall', 1, [715.5, 88], 0, 1], ['lip', 3, [568, 635.5], Math.PI / 2, 1],
  ['opening wall', 1, [647.38, 480.33], Math.PI, 1], ['crate', 1, null, 0, 1], ['open floor', 1, null, 0, 1], ['pair', 2, null, 0, 2]
]) {
  const G = await game({ depth, heroes: n, draw: 0, search: name === 'opening wall' ? '?view=iso&opening=on' : '?view=topdown' }), { X, ED, L, h } = G;
  G.clear();
  if (n > 1) { X.party.split(true); await G.step(6); check(X.party.views().length === n, 'a split counts only once'); }
  const [x, y] = at || G.open(3), to = [x + Math.cos(face) * 18, y + Math.sin(face) * 18];
  const safe = p => X.botWalkable(L, p.x, p.y) && (!crate || Math.hypot(p.x - crate.x, p.y - crate.y) > 9);
  const crate = name === 'crate' && G.thing({ kind: 'box', x: to[0], y: to[1], r: 6, solid: true });
  if (at) check(!X.botWalkable(L, ...to), name + ' lies a stride ahead');
  G.hs.forEach((q, i) => G.put(q, x, y - i * 25, face)); h.bot.input.aimAt = to;
  G.page.key('keydown', 'KeyT'); await G.step(2); G.page.key('keyup', 'KeyT'); await G.until(() => L.portal, 145);
  const p = L.portal, far = () => Math.hypot(p.x - h.x, p.y - h.y);
  if (!check(p && safe(p) && far() > 9 && far() <= 18.1, name + ' leaves a portal on clear ground', p && [p.x, p.y, far()])) continue;
  if (name === 'open floor') check(Math.hypot(to[0] - p.x, to[1] - p.y) < .01, 'the original cast on open ground', [to, p.x, p.y]);
  const age = p.t;
  for (let i = 0; i < 4; i++) X.game.advance(0, { draw: true });
  check(p.t === age, name + ' can be painted again without changing time', [age, p.t]);
  // The opening takes six tenths at every display rate, including with no intermediate draws.
  await G.step(74);
  if (!check(p.t > .6 && p.t < .66, name + ' opens on the steps of the game', p.t)) continue;
  G.push(h, (p.x - h.x) / far(), (p.y - h.y) / far());
  const met = await G.until(() => h.act?.name === 'portalin', 80); G.push(h, 0, 0);
  const inTown = await G.until(() => ED.mode === 'town' && ED.L?.portal, 250);
  if (!check(met >= 0 && inTown >= 0, name + ' can be entered on foot', [met, inTown, h.x, h.y])) continue;
  await G.step(155); const q = ED.L.portal; G.put(h, q.x, q.y, 0);
  const back = await G.until(() => ED.L === L, 300); let hung = false;
  await G.step(193, () => { if (G.hs.some(u => u.act?.name === 'MOV_hang' || u.falling)) hung = true; });
  check(back >= 0 && !hung && !L.portal && G.hs.every(safe), name + ' returns the party to firm ground without catching the lip', [back, hung, G.hs.map(u => [u.x, u.y, u.act?.name])]);
}
// An impossible cast spends nothing. Clear a path without leaving this visit and try again.
{
  const G = await game({ depth: 1, draw: 0 }), { h, L } = G, [x, y] = G.open(3);
  G.put(h, x, y, 0);
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4;
    G.thing({ kind: 'box', x: x + Math.cos(a) * 13, y: y + Math.sin(a) * 13, r: 6, solid: true });
  }
  const cast = async () => { G.page.key('keydown', 'KeyT'); await G.step(2); G.page.key('keyup', 'KeyT'); await G.step(120); };
  await cast(); check(!L.portal && !h.act, 'boxed in, the cast ends without stranding the only portal');
  G.clear(); await cast(); check(L.portal && G.X.botWalkable(L, L.portal.x, L.portal.y), 'he can cast again as soon as there is room');
}
done();
