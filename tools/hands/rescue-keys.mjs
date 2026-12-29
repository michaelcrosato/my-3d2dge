// Put the press on the first live prompt. A held attack is not a fresh attack, a stroke already queued before the press is not a new command.
import { game, check, done, player } from './lib.mjs';
for (const [hero, device] of [['wanderer', 'keyboard'], ['codex', 'gamepad'], ['dan', 'touch']]) {
  const phone = device === 'touch', G = await game({ depth: 4, search: '?character=' + hero + (phone ? '&view=side' : ''), size: phone ? [390, 844] : [1280, 720], keep: true, draw: 0 });
  const { X, ED, h, L } = G, s = L.RSC;
  if (!check(s?.kind === 'beam', hero + ' finds Penn')) continue;
  ED.foes.length = 0; h.inv = 99;
  const pad = { id: 'test pad', index: 0, connected: true, mapping: 'standard', timestamp: 0, axes: [0, 0, 0, 0], buttons: Array.from({ length: 17 }, () => ({ pressed: false, value: 0 })) };
  const [x, y] = G.page.window.__edRescue.stand(s);
  if (device === 'gamepad') G.page.window.navigator.getGamepads = () => [pad];
  player(G, h);
  const key = (a, down) => {
    if (phone) X.game.input.hold(a, down);
    else if (device === 'gamepad') { const b = pad.buttons[a === 'interact' ? 15 : 2]; b.pressed = down; b.value = +down; pad.timestamp++; }
    else G.page.key(down ? 'keydown' : 'keyup', a === 'interact' ? 'KeyE' : 'KeyJ');
  };
  await G.until(() => !h.act); X.UI.cardT = 0;
  if (phone) X.game.input.lastDevice = 'touch';
  G.put(h, x, y, s.a); key('s0', true); await G.step(18);
  if (device === 'keyboard') { key('s0', false); await G.step(2); key('s0', true); await G.step(2); }
  const swing = h.act?.skill, first = await G.until(() => X.hands.useOf(h) === s.use, 100);
  check(swing && first >= 0 && !s.done, device + ' offers the beam during an attack', [swing, first, h.act?.name, X.UI.prompt]);
  key('interact', true); await G.step(1);
  check(h.act?.atUse === s.use && !h.slotQ, device + ' takes the beam on that press', [h.act?.name, h.slotQ?.i]);
  await G.until(() => s.done, 180);
  key('interact', false); key('s0', false);
  check(s.done && L.DLV?.id === 1, device + ' through to release with the attack still held', [s.k, h.act?.name]);
}
done();
