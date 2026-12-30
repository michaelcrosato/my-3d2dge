// A hero right under the King's sword should still see him named at the roar. Another foe, an attack in the
// entrance itself or the first real step of the fight clears the band. The ordinary combat rules keep working.
import { game, check, done } from './lib.mjs';

for (const other of [false, true]) {
  const G = await game({ depth: 5, keep: true, draw: 0 }), { X, ED, E, h } = G, g = X.game;
  await G.step(200);
  const m = ED.boss, names = [], title = E.font.title;
  ED.foes.splice(0, ED.foes.length, m); h.inv = 30;
  let box;
  E.font.title = function (g, s, x, y, o) {
    names.push(s); if (s === m.name.toUpperCase()) box = { x, w: E.font.width(s, o) };
    return title.apply(this, arguments);
  };
  const shown = () => { names.length = 0; g.advance(0, { draw: true }); return names.includes(m.name.toUpperCase()); };
  G.put(h, m.x, m.y + 42, -Math.PI / 2);
  const t = await G.until(() => m.bosIntro?.roared, 400);
  const close = Math.hypot(h.x - m.x, h.y - m.y);
  check(t >= 0 && m.bosIntro.kind === 'wake' && m.introT > 0 && close < 90 && shown(), 'the King is named on waking even at close range', [t, close, m.introT, names]);
  await G.step(48);
  check(m.introT > 0 && shown(), 'the name stays through the roar', [m.introT, names]);
  const hx = g.r.w(h.x, h.y, h.z)[0];
  check(box && Math.abs(hx - box.x) > box.w / 2 + 8, 'the King’s name stands clear of the hero as the flames push back', { hx, box });
  if (other) {
    const foe = G.foe('husk', h.x + 28, h.y); foe.spawnT = 0; foe.ai.aware = true;
    check(m.introT > 0 && !shown(), 'another foe in reach gives him a fight before the King can', [m.introT, names]);
  } else {
    await G.until(() => m.introT <= 0, 300);
    check(m.introT <= 0 && !shown(), 'the name clears as the King can fight', [m.introT, names]);
  }
}
// The Brood Mother, like the Wyrm, can do harm before her intro timer has run out.
{
  const G = await game({ depth: 10, keep: true, draw: 0 }), { X, ED, E, h } = G;
  await G.step(200);
  const m = ED.boss, names = [], title = E.font.title;
  ED.foes.splice(0, ED.foes.length, m); h.inv = 30;
  G.put(h, m.x, m.y + 27, -Math.PI / 2);
  await G.until(() => m.bosIntro?.roared, 400); await G.step(12);
  E.font.title = function (g, s) { names.push(s); return title.apply(this, arguments); };
  X.game.advance(0, { draw: true });
  check(m.bst.landed && m.bosIntro?.roared && m.introT > 0 && !names.includes(m.name.toUpperCase()), 'the Mother’s landing has already started the fight', [m.introT, names]);
}
done();
