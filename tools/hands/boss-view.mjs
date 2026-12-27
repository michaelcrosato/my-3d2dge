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
// From the floor, from a ride, and from a fallen boss. Even on the way back down he can go out through the top, flipping towards the far wall.
// Measure what was drawn, including the height of a person's body under him in the steeper view (MOV_drawZ). Leave room for the crown and both hands.
for (const [view, cases, party = 1, zoom] of [
  ['side', [['cinderking', 'floor'], ['broodmother', 'floor'], ['cinderking', 'ride']]],
  ['iso', [['cinderking', 'floor'], ['broodmother', 'floor'], ['wyrm', 'ride']]],
  ['topdown', [['reaver', 'floor'], ['broodmother', 'ride'], ['cinderking', 'atop'], ['wyrm', 'atop']]],
  ['side', [['broodmother', 'floor'], ['cinderking', 'ride']], 1, 2.5], ['topdown', [['reaver', 'floor']], 1, 2],
  ['side', [['broodmother', 'floor']], 2], ['topdown', [['reaver', 'floor']], 2],
  ['side', [['reaver', 'floor'], ['cinderking', 'ride']], 4]
]) {
  const split = party === 4, G = await game({ depth: 5, draw: 0, heroes: party, size: split ? [900, 520] : [1280, 720], search: '?character=codex&view=' + view }), { X, ED, E, h } = G, g = X.game, B = G.page.window.__edGiants, [x, y] = G.open(8);
  await G.until(() => !h.act, 800); X.UI.cardT = 0; if (split) X.party.split(true); if (zoom) g.setZoom(zoom);
  for (const [body, from] of cases) {
    G.clear(); G.put(h, x, y, 0); h.inv = 99; G.hand(h);
    for (const [i, friend] of G.hs.slice(1).entries()) { G.hand(friend); friend.inv = 99; G.put(friend, x - 128, y + 16 * i, 0); }
    const camera = split ? g.viewports[0].cam : g.cam, room = split ? g.viewports[0].h : g.H;
    const floor = from === 'floor', id = body === 'reaver' ? B.compose(20, body, 'film_reaver') : body, b = X.spawnBoss(id, x + 30, y, { level: 8 }), phase = floor ? 2 : 0;
    Object.assign(b, { dormant: false, introT: 0, woke: true, bosSlept: true, bosWoke: true, patT: 99, x: x + 30, y, facing: floor ? Math.PI : 0, untargetable: false, phase, bosPh: phase, hz: 14, hp: b.maxHp * (floor ? .05 : .68) });
    b.BRD.had = phase; b.ai.aware = true; if (b.bst) { b.bst.introDone = true; b.bst.intro = -1; } if (body === 'wyrm') b.body.rig.reset(b.x, b.y, 14, b.facing, 'line');
    ED.L.things.length = 0; await G.step(60);
    if (floor) { X.dealDamage(b, { src: h, amount: b.maxHp, el: 'phys', kb: 0, crit: false, var: 0 }); await G.step(80); }
    else { B.spends(b); await G.step(36); }
    G.press(h, 'interact'); let head = Infinity, hands = Infinity, feet = 0, climbed = false, ended = false, last = null, prev = null, jump = 0;
    await G.step(900, () => {
      const a = h.act, p = a && a.pair;
      if (!floor && !climbed && p && p.kind === 'ride' && p.E0.phase === 'on') { climbed = true; if (from === 'atop') { B.topples(p); return; } }
      if (!floor && climbed && !ended && (from === 'ride' || (a && a.landed))) { ended = true; b.phase = b.BRD.had = 2; b.hp = 2; G.press(h, 's0'); }
      if (!a) return !last;
      if (a.name === 'execute') last = a.x && a.x.m;
      if (a.name !== 'execute' && !(a.holds && a.holds.rig)) return;
      const v = g.view, V = E.charView(v), R = h.rig, z = h.z * (a.tall ? V.bz / v.bz : 1), foot = v.p(h.x, h.y, z)[1] - camera.y, at = q => foot + V.p(q[0] - R.x, q[1] - R.y, q[2] - R.z)[1];
      if (prev !== null) jump = Math.max(jump, Math.abs(foot - prev)); prev = foot; head = Math.min(head, at(R.head())); hands = Math.min(hands, at(R.hand('L')), at(R.hand('R'))); feet = Math.max(feet, foot);
    });
    check(last === b && !b.alive && !h.act && head >= (split ? 12 : 40) && hands >= (split ? 4 : 32) && feet < room - 10 && jump < 34, `${body} from ${from}, ${view}, ${party} player(s)${zoom ? ' at ' + zoom + 'x' : ''}: head and hands under the bar, feet in frame`, [head, hands, feet, jump, last === b, b.alive, h.act && h.act.name]);
    await G.step(250);
  }
}
done();
