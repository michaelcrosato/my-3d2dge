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
//   8. by a hand as it is (HE IS LED): in the turned view the pair of keys nearest to the way, simply held, a run and a sprint, has the bars, both rails and the wall over the pool; so has a stick fifteen degrees off to either side,
//      in the turned view and in a straight one; pushed forty-five degrees off, the stick is his own and he goes where it says
//   9. Codex and Dan go round a bar with a hand on it all the way, though the pose is a person's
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

console.log('8. by a hand as it is');
// each a run from its reset point (or from beside it), told how it is steered: 'keys', or how many degrees off the way the stick is
const BY = `(F, [steer, sprint]) => { const go = (x, y) => { if (steer === 'keys') return F.keys(x, y); if (!x && !y) return F.go(); const s = F.game.view.groundDirToScreen(x, y), a = Math.atan2(s[1], s[0]) + steer * Math.PI / 180; F.I.hold('move', [Math.cos(a), Math.sin(a)]); return F; }, held = (a, k, on) => (steer === 'keys' ? F.key(k, on) : F.hold(a, on)), jump = on => held('jump', 'Space', on); held('sprint', 'ShiftLeft', sprint); return { go, jump, off: () => { go(0, 0); jump(false); held('sprint', 'ShiftLeft', false); F.keys(); } }; }`;
const bars = (F, [by, how, far, edge, y, z, n]) => { const { go, jump, off } = (0, eval)(by)(F, how), s = Math.sign(far), R = { how: how.join(' '), bars: 0 }; let was = null; if (y !== null) F.put(F.h.x, y, F.h.facing, z).tick(6); go(s, 0); F.until(() => (F.h.x - edge) * s > -3, 3); jump(true); let up = false;
  F.until(() => { const h = F.h, b = h.onRail && h.onRail.bar ? h.onRail : null; if (b && b !== was) { R.bars++; was = b; jump(false); up = false; } if (b && !up && h.barTurn > .8 && h.barTurn < 1.5) { jump(true); up = true; } return h.swimming || h.hanging || (h.onGround && (h.x - edge) * s > 12); }, 12); R.wet = !!F.h.swimming; R.x = F.h.x; off(); return R; };
const HANDS = [['keys', false], ['keys', true], [-15, true], [15, true]], VIEWS = ['iso', 'brawler'];
const FB = await S.far_bars.visits([...HANDS.map(how => [{ view: 'iso', into: .5 }, bars, [BY, how, 1, 944, null, 0]]), ...[1796, 1810, 1842].map(y => [{ view: 'iso', into: .5 }, bars, [BY, ['keys', false], 1, 944, y, 0]]), ...HANDS.slice(2).map(how => [{ view: 'brawler', into: .5 }, bars, [BY, how, 1, 944, null, 0]])]);
every(FB, r => r && r.bars === 3 && !r.wet, 'the river\'s three bars, by the keys from four places on the point and by a stick fifteen degrees off');
const HB = await S.high_bars.visits([...HANDS.map(how => [{ view: 'iso', into: .5 }, bars, [BY, how, -1, 288, null, 52]]), ...[44, 66].map(y => [{ view: 'iso', into: .5 }, bars, [BY, ['keys', false], -1, 288, y, 52]])]); every(HB, r => r && r.bars === 2, 'and the two over the pond');
const hop = (F, [by, how, at, way, z]) => { const { go, jump, off } = (0, eval)(by)(F, how), R = { how: how.join(' ') }; if (at) F.put(at[0], at[1], Math.atan2(way[1], way[0]), at[2]).tick(20); go(...way); const s = [F.h.x, F.h.y]; F.until(() => Math.hypot(F.h.x - s[0], F.h.y - s[1]) > 14, 2); jump(true); F.tick(5); jump(false); R.on = F.until(() => F.h.onRail || (F.h.onGround && F.h.z < z) || F.h.swimming, 3); R.rides = !!(F.h.onRail && F.h.onRail.ride); F.until(() => !F.h.onRail && F.h.onGround, 6); R.x = F.h.x; off(); return R; };
const RL = await S.rail.visits([...HANDS.map(how => [{ view: 'iso', into: .5 }, hop, [BY, how, null, [1, .13], 40]]), ...HANDS.slice(2).map(how => [{ view: 'brawler', into: .5 }, hop, [BY, how, null, [1, .13], 40]])]); every(RL, r => r && r.rides, 'the long rail from its reset point');
const R2 = await station('throw_on').visits(HANDS.flatMap(how => [1692, 1700].map(y => [{ view: 'iso', into: .5 }, hop, [BY, how, [1258, y, 120], [-.13, 1], 60]]))); every(R2, r => r && r.rides, 'and the second one, off the far rock');
const over = (F, [by, how]) => { const { go, jump, off } = (0, eval)(by)(F, how), R = { how: how.join(' '), walls: 0 }; let W0 = null; const see = F.watch(() => { const h = F.h; if (h.wallRunning && h.wall !== W0) { W0 = h.wall; R.walls++; } }); go(-1, 0); F.until(() => F.h.x < 938, 3); jump(true); F.until(() => F.h.wallRunning || F.h.swimming, 2); jump(false); F.until(() => F.h.x < 858 || !F.h.wallRunning, 2); go(-.4, 1); jump(true); F.tick(6); go(0, 1); jump(false); F.until(() => F.h.onGround || F.h.swimming, 3); see(); R.wet = !!F.h.swimming; R.y = F.h.y; off(); return R; };
const WL = await S.wall_run.visits([...VIEWS.concat('threequarter').map(view => [{ view, into: .5 }, over, [BY, ['keys', true]]]), ...VIEWS.flatMap(view => [-15, 15].map(d => [{ view, into: .5 }, over, [BY, [d, true]]]))]); every(WL, r => r && r.walls === 2 && !r.wet && r.y > 1850, 'the wall over the pool and the one round the corner, at a sprint');
const OWN = await S.far_bars.visit({ view: 'iso', into: .5 }, F => { F.put(900, 1800, 0).tick(6); const s = F.game.view.groundDirToScreen(1, 1); F.I.hold('move', s); F.tick(20); const a = Math.atan2(F.h.vy, F.h.vx); F.go(); return a; }); check(Math.abs(OWN - Math.PI / 4) < .06, 'and pushed half way to the side he goes half way to the side', OWN);

console.log('9. whose hands are others');
const O = await S.far_bars.visits(['codex', 'dan'].map(hero => [{ hero, into: .5 }, (F, hero) => { F.go(1, 0); F.until(() => F.h.x > 941, 3); F.hold('jump'); const R = { hero, on: F.until(() => F.h.onRail, 1.5), off: 0, turn: 0 }; F.hold('jump', false); F.tick(14); const b = F.h.onRail; for (let i = 0; i < 70 && F.h.onRail === b; i++) { F.tick(1); R.off = Math.max(R.off, F.near([b.x, F.h.y, b.z])); R.turn = Math.max(R.turn, F.h.barTurn); } return R; }, hero]));
every(O, r => r && r.on >= 0 && r.turn > 6 && r.off < 6, `they have it by a hand all the way round (${O.map(r => r && `${r.hero} ${r.off.toFixed(1)}`).join(', ')} units off it at the most)`);
done();
