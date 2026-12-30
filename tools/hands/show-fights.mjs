// The hands moments at their own controls, without the pilot. ed-reel-test also follows the flight and both
// rides in the clips, plays out every round (bot and idle), checks the clock, a fall and the result at the hub.
import { game, check, done, player } from './lib.mjs';

async function trial(id, limit) {
  const G = await game({ at: 'title', keep: true, draw: 0, size: [390, 844], search: '?moment=' + id + '&limit=' + limit + '&seed=1' });
  if (!check(G.X.REG.scene[id]?.moment, id + ' is playable')) done();
  await G.until(() => G.ED.staged?.fp);
  G.use = player(G, G.h);   // key E. Give a touch screen the same presses on the button itself below.
  await G.until(() => G.X.HUB.now > .3);
  return G;
}

// The result can come between the world's step and the next draw. Afterward the pack keeps moving
// while the player can no longer act, even if the game offers a different foe in reach.
async function noUse(G, label) {
  const { h, X: { UI } } = G;
  let saw;
  const look = () => { if (h.exeCur || h.HND_u || UI.prompt || UI.promptVerb || UI.promptFn) saw ||= [h.exeCur?.kind, h.HND_u?.id, UI.prompt, UI.promptVerb]; };
  look(); await G.step(180, look);
  check(G.ED.round.done && !saw, label + ' leaves no key or touch prompt from the first result frame on', saw);
}

// A tap at the first knee can even take two foes together. Neither is one hit by a throw.
{
  const G = await trial('over-the-brink', 12), c = G.ED.staged;
  let finish = 0;
  G.hear('execute', e => { if (e.h === G.h) finish++; });
  G.use(true); await G.step(7); G.use(false); await G.step(210);
  check(finish && !c.bowled && !G.ED.round.done, 'a tap executes and scores nothing', [finish, c.bowled]);
}

// A real hold and release. The assisted throw can hit one of these twice, once on the way and once at rest.
// The lifted monster and the same one twice must never advance the score.
for (const dev of ['keyboard', 'gamepad', 'touch']) {
  const G = await trial('over-the-brink', 12), { h, X } = G, c = G.ED.staged, I = X.game.input;
  const touch = () => { if (dev === 'touch') I.lastDevice = 'touch'; }, seen = new Set();
  let hold = G.use;
  if (dev === 'touch') hold = down => I.hold('interact', down);
  if (dev === 'gamepad') {
    const pad = { id: 'Standard Gamepad', connected: true, index: 0, mapping: 'standard', timestamp: 1, axes: [0, 0, 0, 0], buttons: Array.from({ length: 18 }, () => ({ value: 0, pressed: false })) };
    G.page.window.navigator.getGamepads = () => [pad];
    hold = down => { pad.buttons[10] = { value: +down, pressed: down, touched: down }; pad.timestamp++; };
    await G.step(3);
  }
  let flight = null, up = false;
  G.hear('hurled', e => { if (e.by === h) flight = e.m; });
  G.hear('hit', e => { if (flight && e.src === h && e.tgt !== flight && e.hit.tags?.includes('body')) seen.add(e.tgt); });
  check(h.exeCur?.kind === 'finish' && X.UI.promptVerb === 'Execute', dev + ' offers the knee before the throw');
  touch(); hold(true);
  await G.step(105, () => { touch(); if (h.act?.part === 'up') up = true; });
  check(up && !flight && !c.bowled && I.lastDevice === dev, dev + ' holds to lift without throwing or scoring', I.lastDevice);
  hold(false); await G.step(200, () => { touch(); return !G.ED.round.done; });
  const r = X.HUB.outcome;
  check(flight && seen.size === c.bowled && seen.size >= 3 && r?.won && r.score === 3, dev + ' releases into the pack, once per foe however hard the landing', [seen.size, c.bowled, r]);
  await noUse(G, dev + ' victory');
}

// Fight with the basic attack held. Leap off after one wound or stay for the whole ride.
for (const leap of [true, false]) {
  const G = await trial('break-the-crown', 9), { X, h, ED } = G, c = ED.staged, b = c.boss, g = X.game, I = g.input;
  let climbed = false, score, off = false, canLeap = false;
  G.hear('leaptOff', e => { if (e.on === b && e.h === h) off = true; });
  await G.step(1200, () => {
    if (ED.round.done) return false;
    const dx = b.x - h.x, dy = b.y - h.y, d = Math.hypot(dx, dy);
    I.hold('move', !climbed && d > 24 ? g.view.groundDirToScreen(dx / d, dy / d) : false);
    I.hold('s0', !score && (climbed || d < 34));
    if (!climbed && h.HND_u?.of === b) { check(c.climb === 0, 'the King on one knee is worth nothing yet'); I.tap('interact'); climbed = true; }
    if (X.UI.promptVerb === 'Leap') canLeap = true;
    if (leap && !score && c.climb === 2) { score = c.climb; I.tap('dodge'); }
  });
  const r = X.HUB.outcome;
  if (leap) check(off && score === 2 && !r?.won && r?.score === 2 && r.target === 4, 'one climb, one wound and an early leap keep two of four points', [off, score, r]);
  else check(canLeap && h.act?.name === 'BRD_atop' && r?.won && r.score === 4, 'he could leap but rode the King down', [canLeap, h.act?.name, r]);
  await noUse(G, leap ? 'time up' : 'victory on the King');
}
done();
