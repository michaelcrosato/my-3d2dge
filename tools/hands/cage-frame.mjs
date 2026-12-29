// The windlass stands at one end and the travelling cage is high over the other. At a close zoom show both.
import { game, check, done } from './lib.mjs';
const G = await game({ depth: 3, keep: true, draw: 0, size: [1280, 720] });
const { X, h, L, ED } = G, S = G.page.window.__edRescue, s = L.RSC, g = X.game;
if (!check(s?.kind === 'gibbet', 'Ketta at the rim')) done();
const p = s.person;
ED.foes.length = 0; X.UI.cardT = 0; G.put(h, ...S.stand(s), s.a);
await G.step(72); G.hold(h, 'interact'); await G.step(40);
for (const zoom of [2, 2.5]) for (const view of ['side', 'iso', 'topdown']) {
  X.OPT.zoom = zoom; g.setView(view); g.setZoom(zoom); g.cam.snap = true; g.advance(1 / 120, { draw: true });
  const [x, y] = g.r.w(p.x, p.y, p.z + 24), [mx, my, mw, mh] = X.hub.map(), [ux, uy] = g.r.w(h.x, h.y, 0);
  check(x > 15 && x + 15 < g.W && y >= 24 && (!mw || x + 15 < mx || y - 15 > my + mh) && ux > 24 && ux < g.W - 24 && uy + 5 < g.H,
    view + ' at ' + zoom + ' shows her face clear of the map and the feet of the one at the crank', [x, y, mx, my, mw, mh, ux, uy]);
}
G.hold(h, 'interact', false); await G.step(40); g.cam.snap = true; g.advance(1 / 120, { draw: true });
const ahead = X.TUNE.camLead * 16;
const [x] = g.r.w(h.x + Math.cos(h.aim) * ahead, h.y + Math.sin(h.aim) * ahead, 8);
check(!s.done && !h.act && Math.abs(x - g.W / 2) < 4 && g.zoom === 2.5, 'letting go gives the hero back the frame at the same zoom', [x, g.W, g.zoom]);
done();
