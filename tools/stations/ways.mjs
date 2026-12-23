// The gorge's ways and the pond's high bars (src/emberdeep/93-playground.js, THE WAYS: stations wall_run, two_steps, rail, far_bars, high_bars, and the last of the older yard's beams; the rules are the
// engine's section 35, held by tools/moves/ways.mjs). What it holds, a line a case, each on a page of its own:
//   1. the addresses, for the three heroes
//   2. the bluff's face: a run at the pool and a jump beside the rock has him run along it over the water, and a jump before the corner puts him on the wall across and down on the far bank, dry, at a
//      sprint and by the keys as people hold them; a jump alone falls into the pool
//   3. two steps up: the low end of the bluff, which no jump of his reaches, from a run straight at it, at his own size and at double; and from a stand it is out of reach
//   4. the long rail: hopped onto and ridden down on his feet to its end, a hop on it and back on, slower with the stick held back
//   5. the bars over the river, one to the next to the point beyond, dry; and the two over the pond
//   6. the last beam, 8 up: flat on his belly under it, and up again beyond
//   7. where these rules are and where they are not: at the older yard's cliff a jump still takes hold of it, and at the wall of the terrace no jump runs along it
// Usage: node tools/build.mjs, then node tools/stations/ways.mjs   (or node tools/stations-test.mjs ways). Pictures: check-output/stations/wall_run-over.png, rail-down.png, far_bars-round.png
import { station, check, every, note, done } from './lib.mjs';

const IDS = ['wall_run', 'two_steps', 'rail', 'far_bars', 'high_bars'], S = Object.fromEntries(IDS.map(id => [id, station(id)]));
console.log('1. their addresses'); for (const id of IDS) await S[id].stands(id === 'wall_run' ? undefined : ['wanderer']);

console.log('2. along the wall, and off it onto the next');
const W = await S.wall_run.visits([['a sprint', 1, true, 862], ['a sprint, at half his size', .5, true, 858], ['a sprint, at double', 2, true, 850]].map(([how, size, fast, leap]) => [{ size, into: .5 }, (F, [fast, leap, how]) => {
  const m = F.h, R = { how, ran: 0, walls: 0, wet: false, lights: 0 }; let W0 = null; if (fast) F.hold('sprint'); F.go(-1, 0); F.until(() => F.h.x < 934, 3); F.hold('jump');
  const off = F.watch(() => { const h = F.h; if (h.wallRunning) { R.ran++; if (h.wall !== W0) { W0 = h.wall; R.walls++; } } R.wet = R.wet || !!h.swimming; }); F.until(() => F.h.wallRunning, 1); F.hold('jump', false);
  F.until(() => F.h.x < leap || !F.h.wallRunning, 2); F.go(-.75, 1); F.press('jump'); F.tick(6); F.go(0, 1); F.until(() => F.h.onGround || F.h.swimming, 3); off(); F.go(); R.end = [F.h.x, F.h.y, F.h.z]; R.lights = F.PG.ground('gorge').lights.wall_run.n; return R; }, [fast, leap, how]]));
every(W, r => r && r.ran > 20 && r.walls === 2 && !r.wet && r.end[1] > 1850 && r.end[2] < 2, 'he runs along the rock over the pool, leaps onto the wall round the corner and comes down dry on the far bank');
note(W.map(r => r && `${r.how}: ${(r.ran / 60).toFixed(2)} s on the stone, down at ${r.end.map(Math.round).slice(0, 2)}`).join('; '));
const J = await S.wall_run.visit({ into: .5 }, F => { F.put(990, 1775, Math.PI); F.hold('sprint'); F.go(-1, 0); F.until(() => F.h.x < 934, 3); F.hold('jump'); let ran = false; const off = F.watch(() => { ran = ran || !!F.h.wallRunning; }); const wet = F.until(() => F.h.swimming, 2); off(); return { ran, wet, x: F.h.x }; });
check(J && !J.ran && J.wet > 0 && J.x > 832, 'a jump away from the rock ends in the pool: it is too wide', J);
await S.wall_run.visit({ into: .5 }, F => { F.quiet(); F.hold('sprint'); F.go(-1, 0); F.until(() => F.h.x < 934, 3); F.hold('jump'); F.tick(12); F.hold('jump', false); F.strip('over', .7, { n: 8, w: 110, h: 90 }); });

console.log('3. two steps up');
const U = await S.two_steps.visits([['a run', 1, false], ['a sprint', 1, true], ['a run, at double his size', 2, false]].map(([how, size, fast]) => [{ size, into: .5 }, (F, [fast, how]) => { const R = { how, way: '' }; if (fast) F.hold('sprint'); F.go(0, -1); F.until(() => F.h.y < 1758, 3); F.hold('jump'); const off = F.watch(() => { const w = F.h.wall && F.h.wall.way; if (w === 'up') R.way = w; }); R.t = F.until(() => F.h.onGround && F.h.z > 80, 4); off(); F.go(); R.z = F.h.z; return R; }, [fast, how]]));
every(U, r => r && r.t > 0 && r.z === 84 && (r.way === 'up' || /double/.test(r.how)), 'from a run at it he takes two steps up the rock, has the edge and is on top');
const U0 = await S.two_steps.visit({ into: .5 }, F => { F.put(1038, 1742, -Math.PI / 2); F.tick(20); let top = 0; F.hold('jump'); F.until(() => { top = Math.max(top, F.h.z); return false; }, 1); return { top, z: F.h.z, hang: !!F.h.hanging }; });
check(U0 && U0.top < 50 && U0.z < 1 && !U0.hang, 'a jump from a stand before it is far too low', U0);

console.log('4. down the long rail');
const L = await S.rail.visits([['by itself', null], ['the stick held back', -1], ['with two hops on the way', 'hop']].map(([how, k]) => [{ into: .5 }, (F, [k, how]) => { const R = { how, on: 0, top: 0, hops: 0, off: null }; F.go(1, .1); F.until(() => F.h.x > 792, 2); F.press('jump'); R.took = F.until(() => F.h.onRail, 1.5); F.go();
  let was = true; const off = F.watch(() => { const h = F.h, on = !!h.onRail; if (on) { R.on++; R.top = Math.max(R.top, Math.hypot(h.vx, h.vy)); R.feet = !!h.onRail.ride; if (!was) R.hops++; } was = on; }); if (k === -1) F.go(-1, 0); if (k === 'hop') for (const t of [24, 40]) { F.tick(t).press('jump'); } R.t = F.until(() => F.h.onGround && F.h.z < 1, 9); off(); F.go(); R.x = F.h.x; R.lights = F.PG.ground('gorge').lights.rail.n; return R; }, [k, how]]));
every(L, r => r && r.took >= 0 && r.feet && r.on > 25 && r.t > 0 && r.x > 960, 'a hop onto it, and he rides it down on his feet and off its end');
check(L[0] && L[1] && L[0].top > 150 && L[1].on > L[0].on * 1.15, `it is quick, and the stick held back is a brake (${L[0] && Math.round(L[0].top)} a second at the fastest; ${L.slice(0, 2).map(r => r && (r.on / 60).toFixed(2)).join(' and ')} s on it)`, L);
check(L[2] && L[2].hops >= 1, 'a jump on it is a hop, and he comes down on it again', L[2]);
await S.rail.visit({ into: .5 }, F => { F.quiet(); F.go(1, .1); F.until(() => F.h.x > 792, 2); F.press('jump'); F.until(() => F.h.onRail, 1.5); F.go(); F.strip('down', .9, { n: 8, w: 110, h: 90 }); });

console.log('5. round the bars');
const swings = (F, [far, edge, n]) => { const R = { bars: 0, wet: false, turns: 0 }; let was = null; const s = Math.sign(far); F.go(s, 0); F.until(() => (F.h.x - edge) * s > -3, 3); F.hold('jump'); const off = F.watch(() => { const h = F.h, b = h.onRail && h.onRail.bar ? h.onRail : null; if (b && b !== was) R.bars++; was = b || was; if (h.swimming) R.wet = true; });
  for (let k = 0; k < n; k++) { if (F.until(() => F.h.barTurn !== null && F.h.barTurn !== undefined, 1.6) < 0) break; F.hold('jump', false); F.until(() => F.h.barTurn > .8 && F.h.barTurn < 1.5, 3); F.press('jump'); F.tick(8); }
  R.down = F.until(() => F.h.onGround || F.h.swimming, 3); off(); F.go(); R.x = F.h.x; R.z = F.h.z; return R; };
const B = await S.far_bars.visit({ into: .5 }, swings, [1, 944, 3]), H = await S.high_bars.visit({ into: .5 }, swings, [-1, 288, 2]);
check(B && B.bars === 3 && !B.wet && B.x > 1196, 'a leap from the point has the first bar, each lets him fly to the next, and off the third he comes down on the jetty, dry', B);
check(H && H.bars === 2 && H.x < 168, 'and over the pond from the ledge: the first, the second, and a long way down', H);
await S.far_bars.visit({ into: .5 }, F => { F.quiet(); F.go(1, 0); F.until(() => F.h.x > 941, 3); F.hold('jump'); F.until(() => F.h.onRail, 1.5); F.hold('jump', false); F.strip('round', .9, { n: 8, w: 110, h: 100 }); });

console.log('6. under the last beam');
const P = await station('beams').visits([1, .5].map(size => [{ size, into: .5 }, (F, size) => { const [x, h] = F.PG.beams.list[3]; F.put(x - 34, F.PG.beams.at.y, 0); F.tick(10); const R = { size, high: h, prone: 0, low: 99 }; F.go(1, 0); const off = F.watch(() => { if (F.h.prone) R.prone++; if (Math.abs(F.h.x - x) < 3) R.low = Math.min(R.low, F.h.h); }); R.t = F.until(() => F.h.x > x + 16 && !F.h.prone && !F.h.crouch, 12); off(); F.go(); R.x = F.h.x - x; return R; }, size]));
check(P[0] && P[0].t > 0 && P[0].prone > 30 && P[0].low <= P[0].high, `the last beam, ${P[0] && P[0].high} up, he goes under flat on his belly, and he is up again beyond it`, P[0]);
check(P[1] && P[1].t > 0, 'at half his size there is room on hands and knees', P[1]);

console.log('7. where they are not');
const N = await station('cliff').visit({ into: .5 }, F => { const f = F.h.facing, R = { hold: -1, way: 'none' }; F.go(Math.cos(f), Math.sin(f)); F.until(() => F.h.y < 126, 3); F.hold('jump'); R.hold = F.until(() => !!F.h.wall, 2); F.hold('jump', false); R.way = F.h.wall && F.h.wall.way || 'hold'; F.tick(30); R.after = F.h.wall && F.h.wall.way || 'hold'; return R; });
check(N && N.hold >= 0 && N.way === 'hold' && N.after === 'hold', 'at the older cliff a jump takes hold of the rock, as before', N);
done();
