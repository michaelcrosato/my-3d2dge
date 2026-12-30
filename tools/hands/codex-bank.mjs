// In depth 3, Codex could reach someone on the opposite bank with the quill. Taking
// the key there interrupted the grab to catch the lip instead, leaving the husk alive.
import { game, player, check, done } from './lib.mjs';

const G = await game({ depth: 3, search: '?character=codex', draw: 0 }), { X, h, L } = G, use = player(G, h);
const firm = (x, y) => X.botWalkable(L, x, y) && !['bridge', 'span'].includes(G.floor(x, y));
let bank;
G.find((x, y) => {
  if (!firm(x, y)) return false;
  for (const [u, v] of [[16, 0], [0, 16], [-16, 0], [0, -16]]) {
    const safe = i => firm(x + u * i, y + v * i), pit = i => G.floor(x + u * i, y + v * i) === 'pit' && !L.map.solidAt(x + u * i, y + v * i);
    if (safe(-1) && pit(1) && pit(2) && pit(3) && safe(4) && safe(5) && L.map.los(x - u, y - v, x + 4 * u, y + 4 * v)) {
      bank = [x - u, y - v, u, v]; return true;
    }
  }
  return false;
});
if (!check(bank, 'two banks in sight, 80 from the hero to the husk')) done();
const [x, y, u, v] = bank;
G.put(h, x, y, Math.atan2(v, u));
const m = G.foe('husk', x + u * 5, y + v * 5); m.hp = 1; m.reelT = X.game.time + 2;
await G.step(12); const sign = !!h.exeCur, did = new Set(), step = () => { if (h.act) did.add(h.act.name); };
use(true); await G.step(7, step); use(false); await G.step(8, step);
check(!sign && !h.act && !did.has('THR_grab') && !did.has('MOV_hang') && !m.exeBy && firm(h.x, h.y), 'no key, no grab, and a press cannot send Codex into the chasm', [sign, [...did]]);
await G.step(158, () => { X.game.input.lastDevice = 'touch'; step(); });
check(X.game.input.assist && did.has('cx_quill') && !m.alive && Math.hypot(h.x - x, h.y - y) < 4, 'touch still sends the quill across from this bank', [[...did], m.hp]);
done();
