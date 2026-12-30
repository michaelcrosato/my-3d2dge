// A guest's own words and signs, and one last line at the waystone. These are what the font painted, not just what was offered.
import { game, check, done, player } from './lib.mjs';
function plate(G) {
  const { E, X } = G, text = E.font.text, rows = [];
  for (const h of G.hs) {
    player(G, h); if (h !== G.h) Object.assign(h.input, { lastDevice: 'gamepad', label: a => a === 'interact' ? 'L3' : a === 's0' ? '□' : a });
  }
  E.font.text = function (g, t, x, y, c, o) {
    const w = E.font.width(t, o), left = x + (X.UI.hotO?.[0] || 0) - (o?.align === 'center' ? w / 2 : o?.align === 'right' ? w : 0);
    rows.push({ t, x: left, y: y + (X.UI.hotO?.[1] || 0), r: left + w, w }); return text.apply(this, arguments);
  };
  X.UI.cardT = 0;
  return () => { rows.length = 0; X.game.advance(1 / 60, { draw: true }); return rows.slice(); };
}
{
  const G = await game({ depth: 4, heroes: 3, size: [1280,720], draw: 0 }), { X, h, hs: [,p,q] } = G, frame = plate(G);
  const [x, y] = G.open(4); G.put(h, x - 26, y); G.put(p, x + 28, y); G.put(q, x + 37, y + 15);
  G.page.window.__edTreasure.altar(x + 45, y, 'storm'); X.game.cam.snap = true; await G.step(10);
  const line = X.party.says(p), price = () => frame().filter(z => z.t.length > 4 && line.includes(z.t));
  const once = a => a.map(z => z.t).join(' ') === line, free = (a, l, t, r, b) => a.every(z => z.x > r || z.r < l || z.y > b || z.y + 9 < t);
  const feed = G.page.window.__edUI.feed;
  feed.top.length = 0; X.UI.cardT = 3;
  const under = price(), B = X.UI.cardBox;
  check(X.UI.cardT > 0 && B && once(under) && free(under, B.x0, B.y0, B.x1, B.y1), 'the first shared price is clear of the rules while the party reads', [under, B]);
  X.UI.cardT = 0; G.page.window.__edUI.notify('P2 CONTROLS: PRESS THE LEFT STICK TO USE THE ALTAR AND THE RIGHT STICK TO DODGE', '#fff', 3);
  await G.step(24);
  const below = price(), [l, t, w, ht] = feed.rect || [];
  check(feed.rect && once(below) && free(below, l, t, l + w, t + ht), 'the pad reminder and the whole price can be read together', [below, feed.rect]);
  feed.top.length = 0;
  check(X.party.says(q) === line && p.HND_u === q.HND_u && once(price()), 'same altar, same key, the same price once for both guests');
  // Two separate offers can say exactly the same thing. Both still need their own signs.
  G.put(q, x - 38, y); const other = G.page.window.__edTreasure.altar(x - 56, y, 'storm'); await G.step(12);
  const parts = price(), [mx, my,, mh] = X.hub.map();
  check(line.startsWith('[L3] Kneel') && p.HND_u !== q.HND_u && X.party.says(q) === line && parts.map(z => z.t).join(' ') === line + ' ' + line &&
    parts.every((z, i) => z.x >= 0 && z.r < X.game.W && z.w <= X.game.W * .55 && (z.y > my + mh || z.r < mx) && parts.slice(0, i).every(a => Math.abs(z.y - a.y) >= 10 || z.x > a.r || a.x > z.r)),
    'two guests read the price in separate rows clear of the small map', [line, X.party.says(q), parts]);
  other.dead = true; G.clear(); G.put(q, x - 42, y); const m = G.foe('husk', x + 46, y); m.reelT = X.game.time + 4; m.hp = 1;
  await G.step(4); const cap = frame(), say = X.party.says(p);
  check(p.exeCur && /execute/i.test(say) && cap.some(z => z.t === 'L3') && !cap.some(z => /execute/i.test(z.t)), 'the key over the kneeling foe speaks for itself', [say, cap]);
  G.clear(); const brute = G.foe('brute', x + 49, y); p.inv = 0; await G.step(5);
  G.page.window.__edHold.takes(p, brute, 'hug'); await G.step(42);
  const hug = frame(), torn = X.party.says(p);
  check(p.act?.unsaid && /tear free/i.test(torn) && !hug.some(z => /tear free/i.test(z.t)), 'the guest can see the bar and arrows in the hold', [torn, hug]);
}
for (const [n, width, split, fell] of [[2,1280,false,false], [2,1600,false,false], [3,1280,false,true], [4,1280,false,false], [2,1280,true,false], [4,1280,true,false]]) {
  const G = await game({ depth: 4, heroes: n, size: [width,720], draw: 0 }), { X, L } = G, frame = plate(G);
  if (split) X.party.split(true); if (fell) X.party.kill(0);
  L.exit.open = true;
  for (const h of G.hs) if (h.alive) G.put(h, L.exit.x, L.exit.y);
  await G.until(() => L.cleared, 144); await G.step(4);
  const rows = frame().filter(z => /cleared/i.test(z.t));
  check(L.cleared && rows.length === 1 && rows[0].y > X.game.H * .55, n + ' at the stone, ' + width + (split ? ' split' : fell ? ' first player down' : '') + ' says it once at the foot', [L.cleared, rows]);
}
done();
