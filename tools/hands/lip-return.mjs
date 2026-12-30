// The last hit of a throw into the void makes a falling body untouchable. A hand on a ledge
// ends that fall, including on a saved depth while the party visits Emberhold.
import { game, check, done, tap } from './lib.mjs';

for (const [elite, home] of [[1, false], [0, true], [2, true]]) {
  const G = await game({ depth: 3, search: '?character=codex&view=topdown', draw: 0, keep: true });
  const { X, ED, h, L } = G, F = G.page.window.__edFoe;
  if (home) X.TUNE.lipCatch = 1;
  await G.step(150); G.clear(); G.put(h, 571, 370, -1.62);
  const m = G.foe('skeleton', 569, 349, { mind: true, hp: 34, elite, affixes: [] });
  m.hp = 5.5; m.reelT = X.game.time + 3; await G.step(3);
  h.bot.input.aimAt = [569, 349]; await tap(G, h);
  const hang = await G.until(() => m.act?.name === 'fingers', 350), act = m.act;
  if (!check(hang > 0 && m.EXE_F?.id === 'edge', 'the skeleton catches the lip after the edge finish', [hang, m.EXE_F?.id])) continue;
  check(!m.untargetable, 'its hanging fingers can be struck again');
  if (home) {
    await G.step(42);
    L.portal = { x: h.x, y: h.y, t: 1 };
    const toTown = await G.until(() => ED.mode === 'town' && !h.act && !h.DWN_shy && G.L.portal, 700);
    if (!check(toTown > 0, 'the party is in town', [toTown, ED.mode])) continue;
    G.put(h, G.L.portal.x, G.L.portal.y);
    const back = await G.until(() => G.L === L, 450);
    if (!check(back > 0 && ED.foes.includes(m) && m.act === act && m.z < 0, 'on return its hands are still on the same lip', [back, m.act?.name, m.z])) continue;
  }
  let below = false;
  await G.step(600, () => {
    if (m.z < 0 && m.atk) below = true;
    if (!m.alive || (elite && !m.act)) return false;
  });
  check(!below, 'it never swings from under the ground');
  if (!elite) { check(!m.alive, 'the ordinary skeleton slips and falls'); continue; }
  check(m.alive && !m.act && m.z === 0 && F.aimable(m), 'a climber reaches solid floor, alive and targetable', [m.z, m.act?.name, m.untargetable]);
  G.hold(h, 's0');
  await G.step(420, () => { h.bot.input.aimAt = [m.x, m.y]; if (!m.alive) return false; });
  check(!m.alive, 'ordinary quills can kill the climber', [m.hp, h.hp]);
}
done();
