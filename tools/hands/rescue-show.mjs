// The show walks the ordinary route from the landing, uses the real handle and takes the released cook back to the working stone.
// As with the other tours strip out the fighting, leave every use and all the scenery. No calls to the rescue or escort in the driver.
import { game, check, done } from './lib.mjs';
const G = await game({ depth: 3, keep: true, draw: 0 }), { ED, h, L, X } = G, s = L.RSC;
if (!check(s && s.kind === 'gibbet', 'a cage on the first crossing')) done();
ED.foes.length = 0; h.inv = 100; L.exit.open = true; X.DEV.god = true;
await G.step(200); ED.staged = { S: { hands: ['delvers'] } };
const events = [];
G.hear('freed', e => { if (e.thing === s.person) events.push('free'); });
G.hear('delverHome', e => { if (e.id === s.id && e.h === h) events.push('home'); });
X.bot(true); h.bot.show = true; h.bot.think = 1e6;
let held = 0, loaded = 0;
let n = 0;
while (n < 60 * 36 && !L.HME_returned && ED.L === L) {
  X.game.advance(1 / 60); G.page.clock(1000 / 60); n++;
  if (h.act?.atUse === s.use) held++;
  if (L.DLV?.carrier === h) loaded++;
}
check(!G.page.window.__edLost.here(h, s.id), 'a staged rescue changes no deeds');
check(n > 0 && held > 40 && loaded > 0 && s.done && L.HME_returned && events.join() === 'free,home',
  'the show walks, winds, takes the cook up and brings the cook home', [n, held, loaded, s.done, L.DLV?.phase, h.x, h.y, events]);
done();
