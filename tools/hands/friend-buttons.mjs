// Real first presses in a running fight, a pad's two sticks, and touch with its own attacks on. The second half
// of the use button still belongs to a friend who can be thrown, even after a boss.
import { game, check, done } from './lib.mjs';
const G = await game({ heroes: 2, size: [390, 844], draw: 0 }), { X, ED, h, page } = G, P = X.party, I = X.game.input, f = ED.heroes[1], [x, y] = G.open(5), line = () => P.promptOf(h) || '';
const key = (code, on = true) => page.key(on ? 'keydown' : 'keyup', code), pad = (button = -1, axes = [0, 0, 0, 0]) => {
  pads[0] = { index: 0, id: 'friend test', connected: true, mapping: 'standard', timestamp: 0, axes, buttons: Array.from({ length: 17 }, (_, i) => ({ pressed: button === i, value: button === i ? 1 : 0 })) };
};
const pads = []; Object.defineProperty(page.window.navigator, 'getGamepads', { configurable: true, value: () => pads });
const fresh = (d = 12) => {
  G.clear(); if (f.dead) X.reviveHero(f); f.HFL_up = null; h.bot = null; h.slotQ = null; h.cds = {}; h.dodges = 2; h.inv = 9;
  G.put(h, x, y, 0); G.put(f, x - d, y, 0); I.lastDevice = 'keyboard';
};
const fall = (d = 12) => { fresh(d); P.kill(1); G.put(f, x - d, y, 0); };
const reel = (dx, dy) => { const m = G.foe('husk', x + dx, y + dy); m.reelT = X.game.time + 10; return m; };
for (const mode of ['keys', 'clicks', 'touch', 'pad']) {
  fall(); const m = reel(32, 0); for (let i = 0; i < 7; i++) G.foe(i % 2 ? 'husk' : 'skeleton', x + (i - 3) * 13, y + 31 - i * 1.5);
  const phone = mode === 'touch', controller = mode === 'pad', use = on => controller ? pad(on ? 15 : -1) : phone ? I.hold('interact', on) : key('KeyE', on);
  if (controller) pad(); else if (phone) I.lastDevice = 'touch'; else key('KeyJ');
  await G.step(); const said = line(), verb = X.UI.promptVerb;
  use(true); let seen, grabbed = false; await G.step(125, i => {
    if (!i) seen = h.act?.name; if (phone) I.lastDevice = 'touch'; if (mode === 'clicks' && (i % 15 === 0 || i % 15 === 7)) key('KeyJ', i % 15 === 7);
    if (m.exeBy || h.act?.holds === m) grabbed = true;
  });
  use(false); key('KeyJ', false); await G.step(6);
  check(/Raise/.test(said) && verb === 'Raise' && seen === 'PTY_raise' && !f.dead && !grabbed, mode + ', on the first frame of the prompt the rescue cuts into a fight', [said, verb, seen, f.dead, grabbed]);
  pads.length = 0; I.clear();
}
fall(); const near = reel(0, 20), target = reel(38, 0), ray = X.game.view.groundDirToScreen(1, 0), len = Math.hypot(...ray), axes = [0, 0, ray[0] / len, ray[1] / len];
pad(-1, axes); await G.step(4); const aimed = h.exeCur?.m === target; pad(15, axes); await G.step(30); pad(-1, axes);
check(aimed && h.act?.holds === target && !near.exeBy && f.dead, 'aim with the right stick and the indicated foe takes the press', [aimed, h.act?.name, f.dead]);
await G.step(180); pads.length = 0; I.clear();
fresh(); await G.step(60); const before = line(); X.BUS.emit('bossDown', { m: { boss: true, bosOwnDeath: true } }); await G.step(2);
const after = line(), throws = []; let high = 0; G.hear('friendThrown', e => throws.push(e)); key('KeyE'); await G.step(146, () => { if (h.act?.name === 'THR_friend') high = Math.max(high, f.z); }); key('KeyE', false); await G.step(230);
check(/lift/i.test(before) && /five/i.test(after) && high > 18 && throws.length === 1 && throws[0].h === h && throws[0].f === f && !f.act && X.botWalkable(G.L, f.x, f.y), 'a hold under the victory prompt is still a lift and release is a throw to open floor', [before, after, high, throws.length, f.act?.name]);
fall(); await G.step(2); key('KeyE'); await G.step(25); const began = h.act?.name; key('KeyT'); await G.step(2); key('KeyT', false); key('KeyE', false);
const opened = await G.until(() => !!G.L.portal, 180); if (G.L.portal) { G.L.portal.t = 1; G.put(h, G.L.portal.x, G.L.portal.y); }
const home = await G.until(() => ED.mode === 'town', 430);
check(began === 'PTY_raise' && opened > 0 && home > 0 && !f.dead && !f.act?.FRD && !h.act?.FRD && !h.act?.atUse?.raise, 'the portal breaks the hold and brings them both home on their feet', [began, opened, home, f.dead]);
done();
