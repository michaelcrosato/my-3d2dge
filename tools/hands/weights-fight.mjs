// One danger down a line. A real charge, a pack, a hero under the stone, a hero who rolls, a wall, and a press under attack (48e-heavy.js).
import { game, check, done } from './lib.mjs';

const G = await game({ depth: 10, draw: 0 }), { X, ED, h, L } = G, H = G.page.window.__edHeavy, [x, y] = G.open(6);
await G.until(() => !h.act);
const clear = () => {
  G.clear(); L.HVY = []; L.HVY_silk = null; L.mechs.length = 0; G.hand(h); G.put(h, x + 48, y, Math.PI); h.st = {}; h.inv = 0; h.hp = h.maxHp; h.dodgeT = 0; h.hurtT = 0;
  return H.pillar(L, x, y, 0);
};
{
  const t = clear(), b = G.foe('brute', x - 65, y, { mind: true }), pack = G.foe('husk', x + 28, y + 4), safe = G.foe('husk', x + 35, y - 26), hits = [];
  Object.assign(b.ai, { slamCd: 99, hugCd: 99, heftCd: 99, chargeCd: 0 });
  G.hear('hit', e => { if (e.hit.tags?.includes('body')) hits.push(e.tgt); });
  await G.until(() => b.sp?.kind === 'charge', 35); const warned = b.sp?.kind;
  await G.until(() => t.st === 1, 200); const stunned = b.act?.name, hp = h.hp;
  await G.until(() => t.st === 2, 220); await G.step(8);
  check(warned === 'charge' && stunned === 'dazed' && t.st === 2 && Math.abs(t.dir) < .1 && h.hp < hp, 'the Brute takes the bait, reels, and his charge brings it down along his line, on the hero', [warned, stunned, t.st, t.dir, hp, h.hp]);
  check([b, pack].every(q => hits.filter(m => q === m).length === 1) && !hits.includes(safe), 'one hit each on the Brute and the pack before it, none off the line', hits.map(m => m.kind));
}
{
  const t = clear(), had = h.dodges; H.drive(t, null, 0, h); await G.step(37); G.push(h, -1, 0); G.press(h, 'dodge'); await G.step(27); G.push(h, 0, 0);
  check(t.st === 2 && h.hp === h.maxHp && had > h.dodges, 'the mark leaves time to roll under it', [t.st, h.hp, h.maxHp, h.dodgeT]);
}
{
  const t = clear(), far = G.foe('husk', x + 54, y), close = G.foe('husk', x + 16, y);
  const wall = { cx: Math.floor(x / 16) + 2, cy: Math.floor(y / 16), wall: 1 }; X.hands.changeFloor(L, [wall], { force: true });
  H.drive(t, null, 0, h); await G.until(() => t.st === 2, 220);
  check(t.length < 32 && close.hp < close.maxHp && far.hp === far.maxHp, 'a wall breaks its fall before the second foe', [t.length, close.hp, far.hp]);
  X.hands.changeFloor(L, [{ ...wall, wall: 0 }], { force: true });
}
{
  const t = clear(), m = G.foe('husk', x - 9, y - 59); m.ai.aware = false;
  G.put(h, x - 18, y); G.hold(h, 's0'); await G.step(12); G.hold(h, 'interact'); await G.step(33);
  check(m.ai.aware && h.act?.atUse === t.use && t.lean > 0, 'his hands give up a held attack for the stone, and its first scrape wakes a foe', [m.ai.aware, h.act?.name, t.lean]);
  await G.until(() => t.st === 2, 230);
  check(t.st === 2, 'the attack still held did not take the work out of his hands', t.st);
}
for (const pattern of ['charge', 'scuttle']) {
  const t = clear(), b = X.spawnBoss('broodmother', x - 65, y, { level: 10 });
  Object.assign(b, { woke: true, bosWoke: true, introT: 0, untargetable: false, facing: 0, patT: 99 });
  b.bst.introDone = true; b.pat = X.REG.patterns[pattern].start(b);
  await G.until(() => t.st === 1, 230);
  check(t.st === 1 && b.act?.name === 'spent' && Math.abs(t.dir) < .31, pattern + ' still gives the opening of a boss that hit a wall', [t.st, b.act?.name, b.x, b.y, t.dir]);
}
done();
