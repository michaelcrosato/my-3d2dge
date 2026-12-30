// A high ride puts the feet below the frame, and the grip and attack key over the boss's name.
// Check the painted marks in the player's view, on top and after the fall.
import { game, check, done, tap } from './lib.mjs';

for (const [hero, view, zoom, party, device] of [
  ['codex', 'side', 2.5, 1, 'keyboard'], ['codex', 'side', 2.5, 2, 'gamepad'], ['dan', 'side', 2.5, 1, 'keyboard'],
  ['wanderer', 'side', 2.5, 1, 'keyboard'], ['dan', 'iso', 2.5, 1, 'keyboard'],
  ['dan', 'iso', 1.25, 1, 'touch'], ['codex', 'topdown', 2.5, 2, 'gamepad']
]) {
  const G = await game({ depth: 5, draw: 0, heroes: party, size: [1280, 720], search: '?character=' + hero + '&view=' + view });
  const { X, E, ED } = G, B = G.page.window.__edGiants, g = X.game, r = g.r, h = G.hs[party - 1], [x, y] = G.open(8);
  await G.until(() => G.hs.every(q => !q.act), 800); X.UI.cardT = 0; X.OPT.zoom = zoom; if (party > 1) X.party.split(true); g.setZoom(zoom);
  for (const q of G.hs) { G.put(q, q === h ? x : x - 75, y, 0); q.inv = 99; }
  const I = party === 1 ? g.input : (h.input = G.hand(h));
  const m = ED.boss = X.spawnBoss('cinderking', x + 30, y, { level: 8 });
  Object.assign(m, { dormant: false, introT: 0, woke: true, bosSlept: true, bosWoke: true, patT: 99, x: x + 30, y, facing: 0, untargetable: false, hp: m.maxHp * .68 });
  m.ai.aware = true; g.cam.snap = true; await G.step(60); B.spends(m); await G.step(36);
  const desc = [hero, device, view, zoom, party].join(' ');
  const see = (name, grip, key) => {
    const rect = E.px.rect, overlay = r.overlay, keys = [], pips = [], bars = [], other = [];
    let over = false;
    r.overlay = fn => overlay.call(r, c => { over = true; try { fn(c); } finally { over = false; } });
    E.px.rect = function (c, x, y, w, k, col) {
      if (over) {
        const v = r.viewport, own = !v || v.i === party - 1;
        if (w === 4 && k === 4 && col === '#a8f070') (own ? pips : other).push([x - 1, y - 1, x + 5, y + 5]);
        if (k === 9 && col === '#fff2d0') (own ? keys : other).push([x - 1, y - 1, x + w + 1, y + 12]);
        if (k === 11 && w === 15 && col === '#ffc46a') (own ? keys : other).push([x - 3, y - 5, x + 18, y + 16]);
        if (own && k === 4 && w >= 60 && y < 64 && col === '#0c0818') bars.push((X.UI.hotO?.[1] || 0) + y + 4);
      }
      return rect.apply(this, arguments);
    };
    try { I.lastDevice = device; g.advance(0, { draw: true }); } finally { E.px.rect = rect; r.overlay = overlay; }
    const v = party === 1 ? { x: 0, y: 0, w: g.W, h: g.H } : g.viewports[party - 1], top = Math.max(...bars);
    const R = h.rig, at = R.head(), [x0, y0] = r.w(h.x, h.y, h.z), [dx, dy] = E.charView(r.view).p(at[0] - R.x, at[1] - R.y, at[2] - R.z);
    // The centre of the mask alone can clear the bar while it covers the halo and clips a horn.
    if (view === 'side' && (R.haloR || R.J.crest)) {
      const V = E.charView(g.view), c = v.cam || g.cam, head = g.view.p(h.x, h.y, h.z)[1] - c.y + v.y + dy;
      const rim = R.haloR ? (R.haloR + 1.7) * V.scale : dy - V.p(...R.worldOffset(R.J.crest))[1];
      check(head - rim > top, desc + ' ' + name + ' leaves the crown below the bar', { head, rim, top });
    }
    const away = name !== 'climb' || keys.every(([a, b, c, d]) => Math.hypot(Math.max(a - x0 - dx, x0 + dx - c, 0), Math.max(b - y0 - dy, y0 + dy - d, 0)) > 4 * r.view.scale);
    const clear = ([a, b, c, d]) => a >= v.x && c <= v.x + v.w && b > top && d < v.y + v.h;
    const gap = keys.every(k => pips.every(p => k[3] < p[1] || p[3] < k[1] || k[2] < p[0] || p[2] < k[0]));
    check(bars.length && pips.length === grip && keys.length === key && !other.length && [...pips, ...keys].every(clear) && gap && away,
      desc + ' ' + name + ' leaves the boss bar and the other view clear', { keys, pips, other, bars, away });
  };
  if (device === 'keyboard') see('climb', 0, 1); await tap(G, h);
  if (!check(await G.until(() => h.act?.pair?.E0?.phase === 'on', 300) >= 0, desc + ' reaches the neck')) continue;
  const p = h.act.pair; await G.step(12); see('first grip', 3, 1);
  await G.step(24); see('before the first stroke', 3, 1);
  B.topples(p, 0); await G.until(() => h.act?.landed, 450); await G.step(12); see('down', 0, 1);
}
// At a distance the name and rule frame its rise. Close up the Wyrm attacks during that very entrance.
{
  const G = await game({ depth: 15, keep: true, draw: 0 }), { ED, X, E, h } = G;
  await G.step(200);
  const m = ED.boss;
  ED.foes.splice(0, ED.foes.length, m); h.inv = 30;
  const titles = [], orig = E.font.title;
  E.font.title = function (g, text) { titles.push(text); return orig.apply(this, arguments); };
  const visible = () => { titles.length = 0; X.game.advance(0, { draw: true }); return titles.includes(m.name.toUpperCase()); };
  G.put(h, m.x - 114, m.y, 0);
  await G.until(() => !m.dormant && m.introT < .96, 300);
  check(visible(), 'give the Wyrm its name as the distant head comes up', [m.introT, titles]);
  G.put(h, m.x - 22, m.y, 0); await G.step(6);
  check(m.introT > 0 && !visible(), 'the name band gives way to the fight, even during the entrance', [m.introT, titles]);
}
done();
