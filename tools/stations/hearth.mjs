// The hearth of the cottage (src/emberdeep/93-playground.js, station hearth; the fixture and the hand's work are the engine's: tools/moves/mover-light.mjs): a pile of logs
// that the use key lights and puts out. A thing used by a prompt: copy this for one. What it holds, a line a case, each on a page of its own:
//   1. its address, for the three heroes: his reset point, its sign, its how-to
//   2. walked up to from every side there is (the wall is behind it), at his own size, half and double, the use key on the first frame its prompt shows: the logs are lit
//      within half a second by a hand that comes down to them, the prompt is then the one that puts them out, and it does
//   3. Codex and Dan have no hand for it: no prompt, however near they walk, and the key leaves it dark
// Usage: node tools/build.mjs, then node tools/stations/hearth.mjs   (or node tools/stations-test.mjs hearth). A picture: check-output/stations/hearth-lit.png
import { station, check, every, done } from './lib.mjs';

const S = station('hearth');
console.log('1. its address'); await S.stands();

console.log('2. walked up to, and pressed on the frame its prompt shows');
const W = await S.walkUps({ to: F => F.PG.ground('cottage').hearth, from: ['s', 'se', 'sw'], prompt: 'light_fire' }, (F, w) => {
  const H = F.PG.ground('cottage').hearth, logs = [H.x, H.y, 4]; let hand = 99; const off = F.watch(() => { hand = Math.min(hand, F.near(logs)); });
  const lit = F.until(() => H.on, 2); off(); const up = F.until(() => !F.act, 2); F.tick(4);
  const then = F.walk(H, () => F.prompt === 'out_fire', 2); F.press('interact'); return { lit, hand, up, then, out: F.until(() => !H.on, 2), last: F.until(() => !F.act, 2) };   // (at double size he lit it from further off than he reaches when he stands again: a step nearer)
});
every(W, w => w.prompt >= 0 && w.lit > 0 && w.lit < .5, 'the logs are lit half a second after the press at the most');
every(W, w => w.hand < 5, 'by a hand that comes down to them');
every(W, w => w.up >= 0 && w.then >= 0 && w.out > 0 && w.last >= 0, 'the prompt is then the one that puts them out, and the press does');

console.log('3. who has no hand for it');
const N = await S.visits(['codex', 'dan'].map(hero => [{ hero }, F => { const H = F.PG.ground('cottage').hearth, seen = new Set(), off = F.watch(() => seen.add(F.prompt)); F.go(0, -1).tick(60).go().press('interact').tick(60); off(); return { seen: [...seen].filter(Boolean), on: H.on, off: F.off(F.h, H) }; }]));
every(N, r => r && !r.seen.length && !r.on && r.off < 24, 'Codex and Dan stand before it and are offered nothing, and it stays dark');
await S.visit({}, F => { F.go(0, -1); F.until(() => F.prompt === 'light_fire', 3); F.go().press('interact').strip('lit', .8, { n: 8, w: 90, h: 84 }); });
done();
