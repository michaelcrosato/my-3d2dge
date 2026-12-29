// Codex on a phone. Its basic shot reaches a whole pack even when it stands well outside the other two heroes’ reach.
// An automatic shot cannot take the catch away. The player's own key always can.
import { game, check, done } from './lib.mjs';

const G = await game({ depth: 5, search: '?character=codex', size: [390, 844], draw: 0 }), { X, ED } = G;
const [x, y] = G.open(8), I = X.game.input, key = (code, down) => G.page.key(down ? 'keydown' : 'keyup', code);
for (const mode of ['touch', 'a hit', 'held', 'eight presses']) {
  G.clear(); const h = ED.hero = ED.heroes[0] = X.newHero('codex'); G.put(h, x, y, 0); h.bot = null;
  X.equip(h, X.makeItem({ unique: 'homeward', ilvl: 8 })); I.lastDevice = 'keyboard'; h.stats.dodge = 0;
  const m = G.foe('husk', x + 22, y), foe = G.foe('husk', x + 80, y);
  m.hp = m.maxHp * .1; m.reelT = X.game.time + 9;
  await G.step(12); key('KeyE', true);
  await G.until(() => h.act?.part === 'up', 120); key('KeyE', false);
  const launched = await G.until(() => m.act?.RTN, 90);
  if (!check(launched >= 0, mode + ' starts with a heave by the use key', [m.act?.name, h.act?.name])) continue;
  const auto = mode === 'touch' || mode === 'a hit'; if (auto) I.lastDevice = 'touch';
  let caught = -1, shot = -1, damaged = false;
  await G.step(340, i => {
    if (mode === 'a hit' && i === 12) { h.inv = 0; damaged = X.dealDamage(h, { src: foe, amount: 4, crit: false, var: 0, kb: 0, tags: ['proj'] }) > 0; }
    if (mode === 'held' && !i) key('KeyJ', true);
    if (mode === 'eight presses' && (i % 15 === 0 || i % 15 === 7)) key('KeyJ', i % 15 === 0);
    if (h.act?.RTN?.caught && caught < 0) { caught = i; G.foe('husk', h.x - 40, h.y + 24); }
    if (h.act?.skill && shot < 0) shot = i;
    if (shot >= 0 && !m.alive) return false;
  });
  if (mode === 'touch') check(I.assist && caught >= 0 && shot > caught, 'touch assists wait for the catch and shoot again after the second throw', [I.assist, caught, shot, h.act?.name, h.act?.part, m.act?.name, m.alive, Math.hypot(foe.x - h.x, foe.y - h.y)]);
  else if (mode === 'a hit') check(damaged && caught < 0 && shot > 12 && !m.act?.RTN, 'an outbound hit frees the hand for automatic shots', [damaged, caught, shot]);
  else check(caught < 0 && shot >= 0 && !m.act?.RTN, mode + ' put the player’s own attack first', [caught, shot]);
  key('KeyJ', false);
}
done();
