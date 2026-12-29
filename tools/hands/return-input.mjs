// Codex on a phone. Its basic shot reaches a whole pack even when it stands well outside the other two heroes’ reach.
// An automatic shot cannot take the catch away. The player's own key always can.
import { game, check, done } from './lib.mjs';
import { SoftCanvas } from '../soft-canvas.mjs';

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
  let caught = -1, shot = -1, damaged = false, aim = false, bad = false;
  await G.step(340, i => {
    if (mode === 'a hit' && i === 12) { h.inv = 0; damaged = X.dealDamage(h, { src: foe, amount: 4, crit: false, var: 0, kb: 0, tags: ['proj'] }) > 0; }
    if (mode === 'held' && !i) key('KeyJ', true);
    if (mode === 'eight presses' && (i % 15 === 0 || i % 15 === 7)) key('KeyJ', i % 15 === 0);
    if (h.act?.RTN?.caught && caught < 0) { caught = i; G.foe('husk', h.x - 40, h.y + 24); }
    if (mode === 'touch' && caught >= 0 && !I.down('interact')) {
      if (h.act?.RTN?.caught && X.UI.promptVerb === 'Aim') aim = true;
      if (X.UI.promptVerb === 'Hurl' || /Let go/.test(X.UI.prompt)) bad = true;
    }
    if (h.act?.skill && shot < 0) shot = i;
    if (shot >= 0 && !m.alive) return false;
  });
  if (mode === 'touch') check(I.assist && caught >= 0 && shot > caught, 'touch assists wait for the catch and shoot again after the second throw', [I.assist, caught, shot, h.act?.name, h.act?.part, m.act?.name, m.alive, Math.hypot(foe.x - h.x, foe.y - h.y)]);
  else if (mode === 'a hit') check(damaged && caught < 0 && shot > 12 && !m.act?.RTN, 'an outbound hit frees the hand for automatic shots', [damaged, caught, shot]);
  else check(caught < 0 && shot >= 0 && !m.act?.RTN, mode + ' put the player’s own attack first', [caught, shot]);
  if (mode === 'touch') check(aim && !bad, 'a lifted finger gets Aim through the dip and no order to release', [aim, bad]);
  key('KeyJ', false);
}
// A standard pad through the engine's own polling. Push a stick while holding the rebound and let go on the run.
const pad = { index: 0, id: 'test pad', connected: true, mapping: 'standard', timestamp: 1, axes: [0, 0, 0, 0], buttons: Array.from({ length: 18 }, () => ({ value: 0, pressed: false, touched: false })) };
G.page.window.navigator.getGamepads = () => [pad];
const press = on => Object.assign(pad.buttons[10], { value: on ? 1 : 0, pressed: on, touched: on });
// Like rows.mjs, give checkRig a canvas which retains its pixels. The page's stand-in canvas is always blank.
const canvas = (w, h) => Object.assign(new SoftCanvas(w, h, '#010203'), { getImageData() {
  const data = this.data.slice();
  for (let i = 0; i < data.length; i += 4) if (data[i] === 1 && data[i + 1] === 2 && data[i + 2] === 3) data[i + 3] = 0;
  return { data };
} });
const states = X.CHAR_STATES.filter(([, , , row]) => row?.id?.startsWith('homeward_'));
for (const id of ['wanderer', 'codex', 'dan']) {
  const report = X.checkRig(id, { states, canvas });
  check(states.length === 3 && report.ok, id + ' has the reach, the throw and the shield', [states.length, report.problems]);
  G.clear(); const h = ED.hero = ED.heroes[0] = X.newHero(id); G.put(h, x, y, 0);
  X.equip(h, X.makeItem({ unique: 'homeward', ilvl: 6 })); h.bot = null;
  const m = G.foe('husk', x + 21, y); m.hp = m.maxHp * .1; m.reelT = X.game.time + 9; G.foe('husk', x + 77, y);
  await G.step(12); press(true); await G.until(() => h.act?.part === 'up', 120); press(false);
  await G.until(() => m.act?.RTN?.back, 190);
  const catchAt = await G.until(() => h.act?.RTN?.caught, 115);
  await G.step(6);
  check(!I.down('interact') && X.UI.promptVerb === 'Aim' && /Hold/.test(X.UI.prompt), 'with L3 up, the catch still offers a chance to aim', X.UI.prompt);
  press(true); await G.step(3);
  check(I.down('interact') && X.UI.promptVerb === 'Hurl' && /Let go/.test(X.UI.prompt), 'only a held L3 asks for the release', X.UI.prompt);
  pad.axes[0] = -1; await G.step(100); pad.axes[0] = 0;
  check(I.lastDevice === 'gamepad' && catchAt > 0 && h.act?.part === 'up' && m.act?.by === h && Math.hypot(h.x - x, h.y - y) > 20,
    id + ' catches and runs under the same load with the button held', [catchAt, h.act?.name, I.lastDevice]);
  press(false); await G.step(200); check(!m.alive && !h.act, 'release on the pad gives the last throw', [m.alive, h.act?.name]);
}
done();
