// The yard's knee-high block (src/emberdeep/93-playground.js, station vault; the move is the engine's: tools/moves/mover-vault.mjs): run at and jumped, he goes over it by a hand.
// A move made at a station, with no prompt: copy this for one. What it holds, a line a case, each on a page of its own:
//   1. its address, for the three heroes: his reset point, its sign, its how-to
//   2. the jump pressed as he comes up to it, at a run and at a sprint, at his own size, half and double: he vaults, a hand on its top as he goes over, out of it at the speed he
//      came, on his feet beyond it, and its word rises
//   3. from a stand before it the same press is no vault
//   4. Codex and Dan go over it too, in their own way
// Usage: node tools/build.mjs, then node tools/stations/vault.mjs   (or node tools/stations-test.mjs vault). A picture: check-output/stations/vault-over.png
import { station, check, every, done } from './lib.mjs';

const S = station('vault');
console.log('1. its address'); await S.stands();

/** in the page: he comes at the block's south face, sprint or not, and jumps as he is by it; what came of it */
const over = (F, { sprint, size }) => {
  const h = F.h, r = { size, sprint, hand: 0, act: '' }; F.go(0, -1); if (sprint) F.hold('sprint'); r.came = F.until(() => h.y < 304, 3) >= 0; r.fast = Math.hypot(h.vx, h.vy); F.press('jump');
  const off = F.watch(() => { if (F.act === 'vault') { r.act = 'vault'; const top = F.doing.o && F.doing.o.top; if ((F.rig.contacts || []).some(c => /^hand/.test(c.limb) && c.w > .9 && c.off < 1.5 && Math.abs(c.z - top) < 1.5)) r.hand++; } });
  F.until(() => F.act === 'vault', .5); r.took = F.until(() => F.act !== 'vault', 2); r.out = Math.hypot(h.vx, h.vy); F.tick(12); off(); F.go(); return Object.assign(r, { y: h.y, z: h.z, said: F.words.includes(F.line('say.vault')) });
};
console.log('2. run at, and jumped');
const V = await S.visits([1, .5, 2].flatMap(size => [false, true].map(sprint => [{ size }, over, { size, sprint }])));
every(V, r => r && r.came && r.act === 'vault' && r.took > .2 && r.took < 1, 'he vaults it, at a run and at a sprint, at half, his own and double size');
every(V, r => r && r.hand >= 4, 'a hand on its top as he goes over');
every(V, r => r && Math.abs(r.out - r.fast) < 6, 'out of it at the speed he came');
every(V, r => r && r.y < 280 && r.z === 0 && r.said, 'on his feet beyond it, and its word rises');

console.log('3. from a stand');
const T = await S.visit({}, F => { F.put(F.h.x, 298, -Math.PI / 2).tick(20); F.press('jump'); const seen = new Set(), off = F.watch(() => seen.add(F.act)); F.tick(60); off(); return { seen: [...seen], y: F.h.y }; });
check(T && !T.seen.includes('vault'), 'the same press from a stand before it is no vault', T);

console.log('4. Codex and Dan');
every(await S.visits(['codex', 'dan'].map(hero => [{ hero }, over, { size: 1, sprint: false }])), r => r && r.act === 'vault' && r.y < 280 && r.z === 0, 'they go over it too');
await S.visit({}, F => { F.go(0, -1); F.until(() => F.h.y < 304, 3); F.press('jump').strip('over', .6, { n: 8, w: 96, h: 84 }); });
done();
