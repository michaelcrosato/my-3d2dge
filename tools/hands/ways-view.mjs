// The real camera and the actor's own canvas at close zoom. The hands stay on the iron as the feet, the end of the tail or the folio pass over them.
// A short split must follow only its own hero. In a tall view the ordinary follow needs no help. Leave the camera at the player's setting, even after a cut.
import { game, check, done } from './lib.mjs';

function points(r, v) {
  const C = v, out = [];
  for (const j of ['head', 'handL', 'handR', 'hipC', 'footL', 'footR', 'hockL', 'hockR', 'crest', 'tipL', 'tipR', 'tail5']) if (r.J[j]) out.push(C.p(...r.worldOffset(r.J[j])));
  return out;
}
for (const [width, height, count, zoom, cases] of [
  [844, 390, 1, 2.5, [['dan', 'topdown', 'plunge'], ['codex', 'topdown', 'ride'], ['codex', 'iso', 'bars'], ['wanderer', 'side', 'bars']]],
  [640, 360, 1, 2.5, [['codex', 'topdown', 'bars'], ['dan', 'side', 'plunge'], ['codex', 'iso', 'ring']]],
  [1280, 720, 1, 2.5, [['dan', 'iso', 'plunge'], ['wanderer', 'topdown', 'bars'], ['codex', 'side', 'ride'], ['dan', 'side', 'bars']]],
  [1280, 720, 2, 2.5, [['dan', 'topdown', 'bars'], ['codex', 'topdown', 'ride'], ['wanderer', 'side', 'ring']]],
  [1280, 720, 4, 2.5, [['dan', 'side', 'bars'], ['dan', 'topdown', 'plunge'], ['wanderer', 'iso', 'bars']]],
  [1280, 720, 1, 1.25, [['dan', 'topdown', 'bars'], ['codex', 'topdown', 'ride']]]
]) {
  const G = await game({ depth: 13, heroes: count, size: [width, height], draw: 0 }), { X, L, E, ED, page } = G, g = X.game, W = page.window;
  X.OPT.zoom = zoom; X.UI.cardT = 0; if (count > 1) X.party.split(true);
  const bank = L.WYS.find(q => q.kind === 'bars').ends, [x, y] = G.open(3);
  for (const [who, view, move] of cases) {
    G.clear(); g.setView(view); g.setZoom(zoom);
    const h = ED.hero = ED.heroes[0] = X.newHero(who), I = G.hand(h), r = h.rig, ride = move === 'ride', dive = move === 'plunge', ring = move === 'ring';
    const crossing = bank[dive ? 1 : 0], to = ring ? L.HK_rings[1] : ride ? { x: x + 45, y } : crossing.to, from = ring ? to.from : ride ? { x: x - 40, y } : crossing.from;
    G.put(h, from.x, from.y, Math.atan2(to.y - from.y, to.x - from.x)); I.aimAt = [to.x, to.y]; h.inv = 99;
    for (const [j, other] of G.hs.slice(1).entries()) G.put(other, from.x, from.y + j * 4);
    if (ring || ride) { W.__edArts.learn(h, 'hook'); h.slots[2] = 'hook'; h.ART_new = null; h.ember = h.maxEmber; }
    if (ride) { const m = G.foe('brute', to.x, to.y); m.facing = Math.PI; W.__edFoe.foeAct(m, { name: 'dazed', dur: 4 }); }
    g.cam.snap = true; await G.step(60);
    const port = count > 1 ? g.viewports[0] : null, cam = port?.cam || g.cam, H = port?.h || g.H, B = port?.w || g.W, v = g.view, C = E.charView(v);
    const lag = g.cam.smooth, other = count > 1 ? g.viewports[1].cam : null, draw = r.draw, seen = new Set();
    let ink = Infinity, side = Infinity, top = Infinity, low = Infinity, crown = Infinity, jump = 0, last = cam.y, alone = true, shots = 0;
    r.draw = function (c, a, b, view, ...args) {
      if (c.canvas.width === 256 && c.canvas.height === 256) {
        shots++;
        for (const [u, w] of points(r, E.charView(view))) ink = Math.min(ink, a + u, b + w, 256 - a - u, 256 - b - w);
      }
      return draw.call(this, c, a, b, view, ...args);
    };
    if (ride || ring) G.press(h, 's2'); else { if (dive) G.hold(h, 'interact'); W.__edWays.go(h, crossing); }
    await G.step(390, i => {
      if (i === 0) I._p = {};
      if (dive && i === 146) G.hold(h, 'interact', false);
      if (ride && i === 124) check(h.act?.pair?.hooked && !h.act?.use?.()?.[1], 'the leap is still guarded as the line takes him up');
      if (ride && i === 195) {
        check(h.act?.pair?.E0?.phase === 'on' && !!h.act.use?.()?.[1], 'the leap is offered once, counting the cast as part of the climb');
        G.press(h, 'interact');
      }
      if (ride && i === 197) I._p = {};
      const a = h.act; if (!a) return;
      seen.add(a.name); if (a.beat) seen.add(a.beat);
      if (other && other.smooth !== lag) alone = false;
      const tall = a.tall === undefined ? a.collide === false : a.tall, [x, y] = v.p(h.x, h.y, h.z * (tall ? C.bz / v.bz : 1));
      jump = Math.max(jump, Math.abs(cam.y - last)); last = cam.y;
      let j = 0;
      for (const [dx, dy] of points(r, C)) {
        const u = x + dx - cam.x, w = y + dy - cam.y;
        side = Math.min(side, u, B - u); top = Math.min(top, w); low = Math.min(low, H - w); if (!j++) crown = Math.min(crown, w);
      }
      if (a.beat === 'bar3' && Math.abs(a.rig.wayBar - Math.PI) < .14 || (a.name === 'HK_cast' && i === 28) || (ride && a.name === 'HLD_rides' && i === 166)) g.advance(0, { draw: true });
    });
    r.draw = draw;
    const desc = [who, move, view, width + '×' + height, count, zoom + '×'].join(' '), all = [side, top, low, crown, ink, jump].map(n => Math.round(n * 10) / 10);
    const went = seen.has(ride ? 'HLD_rides' : ring ? 'HK_cast' : 'bar3') && (!dive || seen.has('STB_dive'));
    check(went && !h.act && top > 4 && side > 6 && low > 3 && crown > 10 && jump < 20 && alone && g.cam.smooth === lag, desc + ' stays in its own picture and gives the camera back', [all, [...seen], alone, lag, g.cam.smooth]);
    check(shots && ink > 4, desc + ' fits the outline canvas', [shots, ink]);
  }
}
done();
