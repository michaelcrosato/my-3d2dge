// The actual camera and the Wyrm's full rise, not a film's crop (35a-boss-rides.js BRD_atop; 90-scenes.js camUp).
// Codex is tallest. Through the whole topple its head must clear the life and balance bars (28 pixels) with room for its crown.
import { game, tap, check, done } from './lib.mjs';

for (const [view, turn] of [['side', 0], ['iso', 135], ['topdown', 270]]) {   // (the turn puts the rider on the far side of the neck as it falls)
  const G = await game({ depth: 15, draw: 1, size: [1280, 720], search: '?character=codex&view=' + view }), { X, ED, E, h } = G, g = X.game, B = G.page.window.__edGiants;
  await G.until(() => !h.act && !h.z, 900); await G.step(75); G.clear(); const [x, y] = G.open(6); G.put(h, x, y, 0); X.UI.cardT = 0; h.inv = 99;
  const b = X.spawnBoss('wyrm', x + 30, y, { level: 8 }); Object.assign(b, { dormant: false, introT: 0, woke: true, bosSlept: true, bosWoke: true, patT: 99, x: x + 30, y, facing: 0, untargetable: false, hz: 14, hp: b.maxHp * .68 });
  b.ai.aware = true; b.bst.introDone = true; b.bst.intro = -1; b.body.rig.reset(b.x, b.y, 14, b.facing, 'line'); await G.step(33); B.spends(b); await G.step(38); await tap(G, h);
  const p = h.act && h.act.pair, n = await G.until(() => p && p.E0.phase === 'on', 200); if (!check(n >= 0 && ED.boss === b && g.view.id === view, view + ': on its neck', n)) continue;
  b.facing = turn * Math.PI / 180; B.topples(p, b.facing); let low = Infinity, high = 0;
  await G.step(200, () => { const R = h.rig, [a, b, z] = R.head(), dy = E.charView(g.view).p(a - R.x, b - R.y, z - R.z)[1]; low = Math.min(low, g.r.w(h.x, h.y, h.z)[1] + dy); high = Math.max(high, h.z); });
  check(high > 80 && low >= 42 && h.act && h.act.landed, `${view}: up and down, clear of the bar (${Math.round(low)} pixels from the top)`, [low, high, h.act && h.act.name]);
}
done();
