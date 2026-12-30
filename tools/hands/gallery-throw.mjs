// The last thing past the Gallery title is often a flailing hand. Follow every joint of the
// throw, from the overhead hold to the first collision and on to the ground.
import { game, check, done } from './lib.mjs';

for (const [who, touch] of [['wanderer'], ['codex'], ['dan'], ['codex', true]]) {
  const G = await game({ at: 'gallery/moves/hurl', search: '?character=' + who, size: touch ? [507, 234] : [1280, 720], keep: true, draw: 0 });
  const { X, E, h } = G, { GAL, game: g } = X;
  if (touch) { X.CONTROL.touch = 'on'; X.applyControls(false); await G.step(2); }
  for (const view of ['iso', 'topdown', 'side']) {
    // The stand-in page has no button layout. Put the menu where a landscape phone's bar ends.
    g.setView(view); if (touch) X.UI.frame.barB = 32;
    X.galReset(); g.advance(0, { draw: true });
    const m = GAL.mon, R = m.rig, v = g.view, V = E.charView(v), z = g.zoom;
    let high = Infinity, low = Infinity, side = Infinity, lift = 0, flight = 0, last = null, jump = 0;
    await G.step(420, () => {
      const k = m.act?.name;
      if (k === 'aloft') lift++;
      else if (k === 'hurled') flight++;
      else if (flight) return false;
      else if (k !== 'grabbed') return;
      if (last !== null) jump = Math.max(jump, Math.abs(g.cam.y - last));
      last = g.cam.y;
      const [x, y] = v.p(m.x, m.y, m.z * V.bz / v.bz);
      for (const j of ['head', 'shC', 'hipC', 'handL', 'handR', 'elbowL', 'elbowR', 'kneeL', 'kneeR', 'footL', 'footR']) {
        const [dx, dy] = V.p(...R.worldOffset(R.J[j])), u = x + dx - g.cam.x, w = y + dy - g.cam.y;
        high = Math.min(high, w - GAL.roof); low = Math.min(low, g.H - GAL.foot - w); side = Math.min(side, u, g.W - u);
      }
      low = Math.min(low, g.H - GAL.foot - (v.p(h.x, h.y, h.z)[1] - g.cam.y));
    });
    check(h.character === who && m.kind === 'husk' && lift > 20 && flight > 20 && high > 5 && low > 3 && side > 6 && jump < 5 && z === g.zoom && (!touch || GAL.roof > 70),
      who + ' throws clear of both Gallery bands in ' + view + (touch ? ' with the touch menu' : ''), { lift, flight, high, low, side, jump, roof: GAL.roof });
  }
}
done();
