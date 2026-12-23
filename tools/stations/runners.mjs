// The runners (src/emberdeep/93-playground.js, station runners: a board, a sledge and a pair of skates off a rack between the slide's hill and the rink; how they go is the engine's section 35, held by
// tools/moves/ways.mjs; the rack itself by tools/stations/racks.mjs). What it holds, a line a case, each on a page of its own:
//   1. its address, for the three heroes
//   2. the board: under his feet by the attack button at the top of the hill and up again by the same, faster than he runs down it, and what he has it says how it is worked
//   3. the sledge: down the ice slope and out over the rink, sitting; and from the hill its ladder goes up, by the keys held straight down it in the turned view and in a straight one, over the lip before that and through all of its lights
//   4. the skates: nothing on the grass, on his feet by themselves on the ice, a spin by the attack button, off again as he leaves it
//   5. they are on his back and his hands are his own: the ladder up the hill is climbed with the board on it
//   6. met flat out, a wall throws him off
// Usage: node tools/build.mjs, then node tools/stations/runners.mjs   (or node tools/stations-test.mjs runners). Pictures: check-output/stations/runners-board.png, runners-sledge.png, runners-skates.png
import { station, check, every, note, done } from './lib.mjs';

const S = station('runners');
console.log('1. its address'); await S.stands();

console.log('2. the board');
const B = await S.visits([1, .5, 2].map(size => [{ size, into: .5 }, (F, size) => {
  F.PG.ready('board'); F.put(1000, 30, Math.PI / 2, 96).tick(10); const R = { size, off: F.h.underfoot, top: 0 }; F.press('attack'); F.tick(4); R.on = F.h.underfoot; F.go(0, 1); const off = F.watch(() => { R.top = Math.max(R.top, Math.hypot(F.h.vx, F.h.vy)); }); R.down = F.until(() => F.h.z < 1 && F.h.y > 104, 5); off(); R.still = F.h.underfoot; F.press('attack'); F.tick(3); R.up = F.h.underfoot; F.go(); return R; }, size]));
every(B, r => r && !r.off && r.on === 'board' && r.down > 0 && r.still === 'board' && !r.up && r.top > 120, 'under his feet by a press at the top, down the hill on it, and up again by a press');
note(B.map(r => r && `size ${r.size}: ${Math.round(r.top)} a second`).join(', '));
const how = await S.visit({ into: .5 }, F => { const said = () => [1, 2, 3].map(n => F.line('howto.thing.board.' + n)); F.PG.ready('board'); F.put(1000, 30, Math.PI / 2, 96).tick(20); return { line: F.PG.hands.line, of: said() }; });
const bare = s => s.replace(/\[[^\]]*\]/g, '').replace(/[^a-z ]/gi, '').trim().toUpperCase(); check(how && !!how.line && how.of.some(s => bare(s).endsWith(bare(how.line))), 'at the top with it, the foot of the screen says how it is worked', how);

console.log('3. the sledge');
const G = await S.visit({ into: .5 }, F => { F.PG.ready('sledge'); F.put(1176, 24, Math.PI / 2, 32).tick(10); F.press('attack'); F.go(0, 1); let top = 0, ice = false; const off = F.watch(() => { top = Math.max(top, Math.hypot(F.h.vx, F.h.vy)); ice = ice || F.h.grip < .5; }); const out = F.until(() => F.h.y > 250, 5); off(); F.go(); return { on: F.h.underfoot, top, ice, out }; });
check(G && G.on === 'sledge' && G.top > 150 && G.ice && G.out > 0, 'he runs with it, leaps on, and it goes down the slope and far out over the rink', G);

const D = await S.visits(['iso', 'brawler'].flatMap(view => [1064, 1080].map(x => [{ view, into: .5 }, (F, x) => { F.PG.ready('sledge'); F.put(x, 34, Math.PI / 2, 96).tick(20); F.press('attack').tick(3); F.keys(0, 1); let n = 0, air = 0; const off = F.watch(() => { n = Math.max(n, F.PG.ground('gorge').lights.sledge.n); if (F.h.y > 160 && F.h.y < 200) air = Math.max(air, F.h.z); }); F.until(() => F.h.y > 215, 5); off(); F.keys(); return { x, n, air, on: F.h.underfoot, words: F.words }; }, x])));
every(D, r => r && r.n === 7 && r.air > 12 && r.on === 'sledge', 'and from the top of the ladder\'s hill straight down, off the lip and through all seven of its lights');

console.log('4. the skates');
const K = await S.visit({ into: .5 }, F => { F.PG.ready('skates'); F.tick(10); const R = { grass: F.h.underfoot }; F.press('attack').tick(4); R.still = F.h.underfoot; F.put(1140, 186, 0).tick(8); F.go(1, 0); R.on = F.until(() => F.h.underfoot === 'skates', 2); F.tick(50); R.v = Math.hypot(F.h.vx, F.h.vy); F.go(); const at = () => { const p = F.hand('R'); return Math.atan2(p[1] - F.h.y, p[0] - F.h.x); }; let turned = 0, was = at(); F.press('attack'); const off = F.watch(() => { const a = at(); turned += Math.abs(F.E.angDiff(was, a)); was = a; }); F.tick(80); off(); R.turned = turned / Math.PI / 2; F.go(-1, 0); R.off = F.until(() => !F.h.underfoot, 6); F.go(); R.words = F.words; return R; });
check(K && !K.grass && !K.still, 'on the grass they stay round his neck, and the button does nothing', K);
check(K && K.on >= 0 && K.v > 60, 'on the ice they are on his feet, and he goes by strokes', K); check(K && K.turned > 2, `a press there is a spin (${K && K.turned.toFixed(1)} times round)`, K); check(K && K.off > 0, 'and off the ice they are off his feet', K);

console.log('5. his hands are his own');
const L = await S.visit({ into: .5 }, F => { F.PG.ready('board'); F.put(1130, 40, Math.PI).tick(10); F.go(-1, 0); F.until(() => F.h.onLadder, 3); F.go(0, -1); const top = F.until(() => F.h.onGround && F.h.z > 90, 8); F.go(); return { top, z: F.h.z, ready: F.PG.inYard.ready }; });
check(L && L.top > 0 && L.ready === 'board', 'up the ladder to the top of the hill with the board on his back', L);

console.log('6. a wall');
const W = await S.visit({ into: .5 }, F => { F.PG.ready('sledge'); F.put(1176, 24, Math.PI / 2, 32).tick(10); F.press('attack'); F.go(.45, 1); let hit = 0; const off = F.watch(() => { hit = Math.max(hit, F.h.rideHit || 0); }); const t = F.until(() => F.h.downed, 6); off(); F.go(); return { t, hit, on: F.h.underfoot }; });
note(`met at ${W && Math.round(W.hit)} a second`); check(W && (W.t < 0 || (W.hit > 105 && !W.on)), 'what stops him flat out puts him off it and on the ground', W);
await S.visit({ into: .5 }, F => { F.quiet(); F.PG.ready('board'); F.put(1000, 30, Math.PI / 2, 96).tick(8); F.press('attack'); F.go(0, 1); F.tick(14); F.strip('board', .9, { n: 7, w: 100, h: 90 }); F.go(); });
await S.visit({ into: .5 }, F => { F.quiet(); F.PG.ready('sledge'); F.put(1176, 24, Math.PI / 2, 32).tick(8); F.press('attack'); F.go(0, 1); F.tick(10); F.strip('sledge', 1.1, { n: 7, w: 100, h: 90 }); F.go(); });
await S.visit({ into: .5 }, F => { F.quiet(); F.PG.ready('skates'); F.put(1140, 200, 0).tick(8); F.go(1, .2); F.tick(40); F.strip('skates', 1.1, { n: 7, w: 100, h: 90 }); F.go(); });
done();
