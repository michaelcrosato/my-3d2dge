// A back too low to hang from (34a-holds.js HLD_lowBack). The vault follows the moving seat, keeps both grips and reaches it on the same beat.
// In particular the Wyrm can turn under him before he has his hands on it. Codex used to change sides by 34 units in one step and go 30 below the floor.
import { game, tap, check, done } from './lib.mjs';

for (const who of ['codex', 'dan', 'wanderer']) {
  const G = await game({ depth: 5, draw: 0, search: '?character=' + who }), { X, h } = G, B = G.page.window.__edGiants, [x, y] = G.open(7);
  await G.until(() => !h.act, 600);
  for (const body of ['wyrm', 'broodmother']) {
    G.clear(); G.put(h, x, y, 0); h.inv = 99;
    const b = X.spawnBoss(body, x + 30, y, { level: 8 }); Object.assign(b, { dormant: false, introT: 0, woke: true, bosSlept: true, bosWoke: true, patT: 99, x: x + 30, y, facing: 0, untargetable: false, hz: 14, hp: b.maxHp * .68 });
    b.ai.aware = true; b.bst.introDone = true; b.bst.intro = -1; if (body === 'wyrm') b.body.rig.reset(b.x, b.y, 14, 0, 'line');
    await G.step(33); B.spends(b); await G.step(48); await tap(G, h);
    let low = Infinity, high = 0, leap = 0, on = -1, grips = 0, miss = 0, gap = 0, prev = [h.x, h.y, h.z];
    await G.step(180, i => {
      const a = h.act, p = a && a.pair, r = p && p.E0; if (!r) return false;
      low = Math.min(low, h.z); leap = Math.max(leap, Math.hypot(h.x - prev[0], h.y - prev[1], h.z - prev[2])); prev = [h.x, h.y, h.z];
      if (r.phase === 'on') { if (on < 0) on = i; gap = Math.max(gap, Math.abs(h.z + a.rig.seat - p.seat()[2])); return; }
      high = Math.max(high, h.z);
      if (r.action && r.action.beat === 'strike') for (const hand of ['L', 'R']) {
        const q = h.rig.hand(hand), target = 'hand' + hand; grips++; miss = Math.max(miss, Math.hypot(...['X', 'Y', 'Z'].map((k, j) => q[j] - a.rig[target + k])));
      }
    });
    check(low >= 0 && high > 8 && leap < 5, `${who} vaults onto ${body}, clear of the floor and without a jump sideways`, [low, high, leap]);
    check(on === (body === 'wyrm' ? 107 : 105) && grips >= 30 && miss < 1 && gap < .01, 'both hands find the grips, then the seat, on the same steps', [on, grips, miss, gap]);
    G.press(h, 'dodge'); await G.until(() => !h.act, 400); check(!h.act && !h.z, 'and off it onto his feet', [h.act && h.act.name, h.z]);
  }
}
done();
