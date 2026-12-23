// The tower's rope and the room behind its loading door (src/emberdeep/93-playground.js, station tower_rope; the rope, the bound off the wall and the kick are the engine's section 35: tools/moves/ways.mjs). What it holds,
// a line a case, each on a page of its own:
//   1. its address, for the three heroes
//   2. walked up to on the roof at his own size, half and double, the use key on the first frame its prompt shows: he is over the edge with his feet on the wall, and the stick lets him down to the grass
//   3. with the door before his feet a jump is the kick: the leaves burst, and he stands in the room; a jump anywhere else on the wall is a bound off it and back
//   4. in the room the use button rings the tower's bell, and the stick has him out of it and down
//   5. Codex and Dan are offered no rope
// Usage: node tools/build.mjs, then node tools/stations/rope.mjs   (or node tools/stations-test.mjs rope). A picture: check-output/stations/tower_rope-kick.png
import { station, check, every, done } from './lib.mjs';

const S = station('tower_rope');
console.log('1. its address'); await S.stands();

console.log('2. over the edge');
const W = (await S.visits([1, .5, 2].map(size => [{ size, into: .5 }, (F, size) => [['north', 464, 66], ['north-west', 440, 76], ['north-east', 488, 76]].map(([from, x, y]) => {   // (up on the roof, where the library puts nobody)
  F.spot('tower_rope').tick(6); F.put(x, y, 0, 100).tick(10); const T = F.PG.ground('ways').tower_rope.tie.ring, w = { size, from, prompt: F.walk([T[0], T[1]], () => F.prompt === 'rope_down', 3) }; F.press('interact'); w.on = F.until(() => F.h.roping, 3); w.z0 = F.h.z; F.tick(40); F.hold('down'); w.down = F.until(() => F.h.onGround && F.h.z < 2, 12); F.hold('down', false); w.y = F.h.y; return w; }), size]))).flatMap(r => r || []);
every(W, w => w.prompt >= 0 && w.on >= 0 && w.z0 > 60, 'pressed as the prompt shows, he is on the rope over the edge');
every(W, w => w.down > 0 && w.y > 112, 'and the stick lets it run, down to the grass');

console.log('3. the kick');
const down = `(F, z) => { F.walk([464, 103], () => F.prompt === 'rope_down', 3); F.press('interact'); F.until(() => F.h.roping, 3); F.tick(20); F.hold('down'); F.until(() => F.h.z < z, 9); F.hold('down', false); F.tick(6); }`;
const K = await S.visits([1, .5, 2].map(size => [{ size }, (F, down) => { (0, eval)(down)(F, 56); const R0 = F.PG.ground('ways').tower_rope, z = F.h.z; F.press('jump'); const inn = F.until(() => F.h.onGround && F.h.y < 112, 3), R = F.PG.ground('ways').tower_rope; return { z, door: R0.at, inn, kicks: R.kicks, shut: R.shut, y: F.h.y, h: F.h.z, words: F.words }; }, down]));
every(K.slice(0, 2), r => r && r.inn > 0 && r.kicks === 1 && !r.shut && Math.abs(r.h - 50) < 2 && r.y < 112, 'before the door a jump swings him out and in through it, feet first, and he stands in the room');
check(K[2] && K[2].kicks === 1 && !K[2].shut && K[2].inn < 0 && K[2].y > 112, 'twice his size he bursts it open, and is too big for it', K[2]);
const B = await S.visit({}, (F, down) => { (0, eval)(down)(F, 88); let out = 0; F.press('jump'); const off = F.watch(() => { out = Math.max(out, F.h.y); }); F.tick(70); off(); return { out, on: !!F.h.roping, kicks: F.PG.ground('ways').tower_rope.kicks, z: F.h.z }; }, down);
check(B && B.on && !B.kicks && B.out > 126, 'over the door it is a bound off the wall and back to it', B);

console.log('4. in the room');
const R = await S.visit({}, (F, down) => { (0, eval)(down)(F, 56); F.press('jump'); F.until(() => F.h.onGround && F.h.y < 112, 3); F.tick(20); const at = F.prompt; F.press('interact'); const rung = F.until(() => F.PG.ground('ways').tower_rope.rung > 0, 3); F.until(() => !F.act, 2); F.go(0, 1); const out = F.until(() => F.h.onGround && F.h.z < 2, 4); F.go(); return { at, rung, out, y: F.h.y }; }, down);
check(R && R.at === 'ring_tower' && R.rung > 0, 'a cord hangs there, and the use button rings the bell over him', R); check(R && R.out > 0 && R.y > 112, 'and he steps out of the door and is down on the grass', R);

console.log('5. who has no hands for it');
const N = await S.visits(['codex', 'dan'].map(hero => [{ hero }, (F) => { const seen = new Set(), off = F.watch(() => seen.add(F.prompt)); F.go(0, 1).tick(24).go().press('interact').tick(50); off(); return { seen: [...seen].filter(Boolean), roping: !!F.h.roping }; }]));
every(N, r => r && !r.seen.includes('rope_down') && !r.roping, 'Codex and Dan are offered no rope');
await S.visit({}, (F, down) => { F.quiet(); (0, eval)(down)(F, 56); F.press('jump'); F.strip('kick', 1.1, { n: 9, w: 100, h: 110 }); }, down);
done();
