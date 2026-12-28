// The hook crosses a drop, never the bars of a shut room. A falling grate or a fresh wall cuts an existing thread on the way, before a body can travel through it.
import { game, tap, check, done } from './lib.mjs';

const G = await game({ depth: 5, heroes: 2, draw: 0 }), { X, L, ED } = G, [x, y] = G.open(8), W = G.page.window, K = W.__edHook, gates = W.__edGates;
const cells = [-1, 0, 1].map(i => [Math.floor(x / 16) + 3, Math.floor(y / 16) + i]);
const floor = wall => X.hands.changeFloor(L, cells.map(([cx, cy]) => ({ cx, cy, wall, block: false })), { force: true });
async function set(kind) {
  G.clear(); floor(0);
  const h = ED.heroes[0] = ED.hero = X.newHero('wanderer'), f = ED.heroes[1] = X.newHero('codex');
  G.put(h, x, y, 0); G.put(f, x - 15, y + 31, 0);
  G.hand(h); G.hand(f); W.__edArts.learn(h, 'hook'); h.slots[2] = 'hook'; h.ART_new = null; h.ember = 100; h.cds = {}; h.bot.input.aimAt = [x + 89, y];
  let m;
  if (kind === 'friend') {
    m = f; G.put(f, x + 89, y);
    for (const dy of [-19, 19]) G.foe('husk', x + 88, y + dy);
  } else if (kind === 'keg') m = G.thing('keg', x + 89, y);
  else if (kind === 'pot') m = G.thing(W.__edTreasure.fragile({ name: 'pot', x: x + 89, y, o: {} }, 'coin'));
  else m = G.foe(kind, x + 89, y);
  await G.step(3);
  return { h, m };
}
for (const kind of ['husk', 'brute', 'friend', 'keg', 'pot']) {
  const { h, m } = await set(kind), t = gates.gate(L, cells, 'W', { fast: true });
  await G.step(3);
  const marks = () => K.marks(h).map(q => q.p);
  const sight = L.map.ray(h, m, { eye: 14, target: 14 }).clear;
  check(sight && gates.shut(t) && !marks().includes(m), kind + ' seen through the closed grate cannot be hooked through it');
  gates.opens(t); await G.step(74);
  check(!gates.shut(t) && marks()[0] === m, 'the raised grate lets the line through to ' + kind);
  await tap(G, h, 's2');
  const bite = await G.until(() => h.act?.part === 'bite', 120);
  await G.step(145);
  check(bite > 0 && (kind === 'pot' ? h.act?.name === 'HK_carry' : Math.hypot(h.x - m.x, h.y - m.y) < 26), 'the pull through the open gate works for ' + kind);
}
for (const kind of ['husk', 'brute', 'friend', 'keg', 'pot']) for (const part of ['bite', 'tug']) {
  const { h, m } = await set(kind);
  if (kind === 'keg') m.onHit({ src: h });
  await tap(G, h, 's2');
  const caught = await G.until(() => h.act?.part === part, 140); await G.step(3);
  if (part === 'bite') gates.gate(L, cells, 'W'); else floor(1);
  await G.step(kind === 'keg' ? 39 : 141);
  check(caught > 0 && !h.act && h.x < x + 35 && m.x > x + 59 && !m.act?.by && !m.heldBy && !m.hidden && !m.p?.hidden && !m.HK_pin && (kind !== 'keg' || (m.fuse > 0 && !m.dead)),
    'a barrier that closes during the ' + part + ' leaves ' + kind + ' on its own side and the line free', [caught, h.x - x, m.x - x, h.act?.name, m.act?.name]);
}
// Aim either way through a real falling grate. Its lowest bar meets the line just after the bite.
for (const [side, dx, dy] of [['W', 1, 0], ['E', -1, 0], ['N', 0, 1], ['S', 0, -1]]) {
  const { h, m } = await set('husk'), x0 = Math.floor(x / 16), y0 = Math.floor(y / 16);
  G.put(m, x + dx * 89, y + dy * 89); h.bot.input.aimAt = [m.x, m.y]; h.aim = h.facing = Math.atan2(dy, dx);
  const row = [-1, 0, 1].map(i => [x0 + dx * 3 + dy * i, y0 + dy * 3 + dx * i]), t = gates.gate(L, row, side, { up: true });
  await G.step(5); await tap(G, h, 's2'); await G.step(24);
  gates.drops(t);
  const bite = await G.until(() => h.act?.part === 'bite', 90);
  await G.step(110);
  check(bite > 0 && gates.shut(t) && !h.act && !m.act?.by && (m.x - x) * dx + (m.y - y) * dy > 59 && m.hp === m.maxHp,
    'the falling grate cuts a taut line from ' + side, [bite, m.x - x, m.y - y, h.act?.name, m.act?.name]);
  X.hands.changeFloor(L, row.map(([cx, cy]) => ({ cx, cy, block: false })), { force: true });
}
// A bar can land with the hero already over the sill. His feet must slide to its nearer face. Choosing the nearer *endpoint* would carry him clear through.
for (const kind of ['brute', 'friend']) {
  const { h, m } = await set(kind), u = kind === 'brute' ? h : m, t = gates.gate(L, cells, 'W', { up: true }), dx = kind === 'brute' ? -1 : 1;
  const sill = (cells[0][0] + .5) * 16;
  await tap(G, h, 's2'); await G.step(kind === 'brute' ? 48 : 46);
  gates.drops(t); const n = await G.until(() => gates.shut(t), 40), at = u.x;
  await G.step(60);
  check(n > 0 && (at - sill) * dx > 0 && Math.abs(at - sill) < 8 && (u.x - sill) * dx >= 8 && Math.abs(u.x - at) < 17 && !u.act && u.z === 0,
    'a pull stopping over the sill leaves the hero on the nearer face of the gate (' + kind + ')', [n, at - sill, u.x - sill, u.act?.name]);
}
check(!G.errs().length, 'no faults', G.errs().slice(0, 3));
done();
