// Starting with a real landing, the show finds the beam, takes up Penn and reaches the actual stone.
// Keep the room and the full route. The quiet take leaves the packs out and the hero's save alone.
import { game, check, done } from './lib.mjs';
const G = await game({ depth: 4, keep: true, draw: 0 }), { X, ED, h, L } = G;
if (!check(L.RSC?.kind === 'beam', 'the first visit to depth four has the beam')) done();
ED.foes.length = ED.corpses.length = 0; ED.boss = null; X.DEV.god = true;
await G.until(() => !h.act && !h.z); await G.step(24);
ED.staged = { S: { hands: ['delvers'] } };
const before = h.deeds?.delvers, events = [];
G.hear('delverHome', e => events.push(e)); X.bot(true); h.bot.show = true; h.bot.think = Infinity;
let freed = 0, carried = 0, arrived = 0;
await G.step(3200, i => {
  if (L.RSC.done && !freed) freed = i + 1;
  if (L.DLV?.carrier === h && L.DLV.phase === 'walk' && !carried) carried = i + 1;
  if (L.HME_returned) { arrived = i + 1; return false; }
});
check(freed && carried > freed && arrived > carried && Math.hypot(h.x - L.exit.x, h.y - L.exit.y) <= 13, 'the show plays the whole rescue through its own virtual buttons', [freed, carried, arrived, h.act?.name]);
check(events.length === 1 && events[0].id === 1 && events[0].h === h && h.deeds?.delvers === before, 'one safe arrival, without a change to the saved roster');
done();
