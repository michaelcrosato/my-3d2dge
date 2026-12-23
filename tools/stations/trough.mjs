// The farm's trough (src/emberdeep/93-playground.js, station trough): a hand dipped in it sets rings on its water. It stands before the paddock's fence, so it is also what holds the last steps to a
// thing (goDo, canGoDo) to their word: what is near him and out of his reach is not offered. What it holds, a line a case, each on a page of its own:
//   1. its address, for the three heroes: his reset point, its sign, its how-to
//   2. walked up to from the three sides that are open, at his own size, half and double, the use key on the first frame its prompt shows: a hand is in the water, and a ring runs from it
//   3. from inside the paddock, at the same sizes, the fence between: nothing is offered, on the way or as he stands against it
//   4. asked for on the way and then stopped (a push of the stick aside), it is left, and nothing goes on by itself
// Usage: node tools/build.mjs, then node tools/stations/trough.mjs   (or node tools/stations-test.mjs trough). A picture: check-output/stations/trough-dip.png
import { station, check, every, done } from './lib.mjs';

const S = station('trough'), WATER = F => { const K = F.PG.ground('farm').trough; return [K.x, K.y]; };
console.log('1. its address'); await S.stands();

console.log('2. walked up to, and pressed on the frame its prompt shows');
const W = await S.walkUps({ to: WATER, from: ['n', 'nw', 'e'], far: 64, prompt: 'dip' }, F => {
  const K = F.PG.ground('farm').trough, n = F.PG.ground('farm').dips; let hand = 99; const off = F.watch(() => { const c = (F.rig.contacts || []).find(c => /^hand/.test(c.limb) && c.w > .95); if (c) hand = Math.min(hand, c.off); });
  const wet = F.until(() => F.PG.ground('farm').dips > n, 2.5), rings = F.PG.ground('farm').rings, h = F.h; off(); return { wet, hand, rings, up: F.until(() => !F.act, 2), rim: Math.max(Math.abs(h.x - K.x) - K.hx, Math.abs(h.y - K.y) - K.hy) };
});
every(W, w => w.prompt >= 0 && w.wet > 0 && w.rings >= 1 && w.up >= 0, 'he takes the last steps, a hand is in the water, and a ring runs from it');
every(W, w => w.hand < (w.size < 1 ? 5 : 1.5), 'his hand is where the ring begins');   // (at half his size the rim is as high as his chest: his arm goes as far as it goes)

console.log('3. from inside the paddock');
const B = await S.walkUps({ to: WATER, from: ['s', 'sw', 75], far: 66, prompt: 'dip', secs: 1.6 });
every(B, w => w.prompt < 0 && w.gap > 25, 'through the fence it is not offered');

console.log('4. asked for, and then not');
const N = await S.visit({}, F => { const n = F.PG.ground('farm').dips; F.walk(F.PG.ground('farm').trough, () => F.prompt === 'dip', 3); F.press('interact').tick(4); const on = Math.hypot(F.h.vx, F.h.vy) > 20; F.go(-1, 0).tick(20).go().tick(90); return { on, dips: F.PG.ground('farm').dips - n, v: Math.hypot(F.h.vx, F.h.vy) }; });
check(N && N.on && !N.dips && N.v < 1, 'the stick pushed aside on the way takes him elsewhere, and his hand stays dry', N);
await S.visit({}, F => { F.walk(F.PG.ground('farm').trough, () => F.prompt === 'dip', 3); F.press('interact').strip('dip', 1.3, { n: 10, w: 96, h: 80 }); });
done();
