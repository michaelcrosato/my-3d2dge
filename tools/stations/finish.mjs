// The yard's partners and skittles (src/emberdeep/93-playground.js, station finish): the use button ends a practice fight by what stands behind the
// partner, or lifts him and throws him. What it holds, a line a case, each on a page of its own:
//   1. its address, for the three heroes: his reset point, its sign, its how-to
//   2. each partner walked up to and tapped: into the wall, into the pool (he comes out of it at his place), at the straw man, two heads together, pinned on his mat; he gets up and is
//      back on his knees where he was; and in the open two running are not the same
//      and he stays on his knees till a hand is on him
//   3. the button held: up over his head he goes, he walks with him, and let go at the skittles he flies: they go down, a line says how many, and stand up again
//   4. the stick pushed away as he has him by the collar, and a press put off: nobody is left hanging in the air
// Usage: node tools/build.mjs, then node tools/stations/finish.mjs   (or node tools/stations-test.mjs finish). Pictures: check-output/stations/finish-wall.png, finish-throw.png
import { station, check, every, done } from './lib.mjs';

const S = station('finish');
console.log('1. its address'); await S.stands();

console.log('2. each by what stands behind him');
const FROM = [[0, 27], [-44, 0], [-40, 0], [-40, -6], [-40, 6], [30, 0]], NAME = ['ram', 'boot', 'boot', 'headsTogether', 'headsTogether', 'pin'];
const W = await S.visits(FROM.map((d, i) => [{}, (F, [i, d]) => {
  const g = () => F.PG.ground('ring').finish, P0 = g().mates[i], home = [P0.x, P0.y]; F.put(home[0] + d[0], home[1] + d[1], Math.atan2(-d[1], -d[0])); F.tick(6); const got = F.walk(home, () => F.prompt === 'finish', 2), straw = g().straw; F.press('interact');
  let wet = false, low = 0; const n = g().n, ended = F.until(() => { const P = g().mates[i]; if (F.map.floorAt(P.x, P.y) === 'deep' && P.st === 'lies') wet = true; return g().n > n && g().last; }, 3), last = g().last; if (i === 0) F.tick(6).shot('wall', { w: 150, h: 120 });
  const back = F.until(() => { const P = g().mates[i]; if (F.map.floorAt(P.x, P.y) === 'deep' && P.st === 'lies') wet = true; return P.st === 'dizzy' && Math.hypot(P.x - home[0], P.y - home[1]) < 1; }, 9); return { i, got, ended, last, back, wet, straw: g().straw - straw, said: F.words.length };
}, [i, d]]));
every(W, w => w.got >= 0 && w.ended > 0 && w.back > 0, 'offered as he comes up, finished, and back on his knees in his place'); every(W, w => w.last === NAME[w.i], 'by the place: the wall, the pool, the straw man, two heads, the mat'); check(W[1] && W[1].wet && W[2] && W[2].straw > 0, 'the pool has the one, the straw man the other', W.map(w => w && [w.wet, w.straw]));
const V = await S.visit({}, F => { const g = () => F.PG.ground('ring').finish, out = []; for (let k = 0; k < 4; k++) { const P = g().mates[2]; F.until(() => g().mates[2].st === 'dizzy', 9); F.put(P.x, P.y - 28, Math.PI / 2); F.tick(6).press('interact'); F.tick(60); out.push(g().last); } return out; });
check(V && V.every((n, i) => !i || n !== V[i - 1]), 'with nothing behind him, never the same twice running', V);

const K = await S.visits([18, 26, 33].map(d => [{}, (F, d) => { const g = () => F.PG.ground('ring').finish, P = g().mates[2], hand = () => Math.min(...['L', 'R'].map(s => { const q = F.hand(s), m = g().mates[2]; return Math.hypot(q[0] - m.x, q[1] - m.y); })); F.put(P.x, P.y - d, Math.PI / 2); F.tick(6); const low = g().mates[2].head; F.press('interact'); let up = null; for (let i = 0; i < 40 && !up; i++) { F.tick(1); if (g().mates[2].head > low + 6) up = [i, +hand().toFixed(1)]; } return { d, low, up }; }, d]));
every(K, k => k.low < 17 && k.up && k.up[1] < 9.5, 'he stays on his knees till a hand is on him, from near and from afar');

console.log('3. held, and let go');
const T = await S.visit({}, F => {
  const g = () => F.PG.ground('ring').finish, P = g().mates[0]; F.put(P.x, P.y + 26, -Math.PI / 2); F.tick(10).hold('interact'); const up = F.until(() => g().mates[0].st === 'held', 2), z = g().mates[0].z, pins = g().at; const [wx, wy] = [pins[0] + 76, pins[1]], walked = F.walk([wx, wy], () => Math.hypot(F.h.x - wx, F.h.y - wy) < 10, 4), with0 = Math.hypot(g().mates[0].x - F.h.x, g().mates[0].y - F.h.y); F.walk(pins, () => Math.abs(F.E.angDiff(F.h.facing, Math.atan2(pins[1] - F.h.y, pins[0] - F.h.x))) < .2, 1); F.tick(4);
  F.fresh(); F.hold('interact', false); F.strip('throw', 1.6, { n: 9, w: 230, h: 120, at: [g().at[0] + 29, g().at[1], 12] }); const down = g().pins, said = F.words.slice(), again = F.until(() => g().pins === 0, 8); return { up, z, walked, with0, thrown: g().thrown, down, said, again, back: F.until(() => g().mates[0].st === 'dizzy', 9), held: !!F.h.holding };
});
check(T && T.up > 0 && T.up < 1.2 && T.z > 20 && T.walked >= 0 && T.with0 < 14, 'held on, he is up over his head, and is walked with', T); check(T && T.thrown === 1 && T.down >= 4 && T.said.some(w => /\d|six/i.test(w)), 'let go he flies at the skittles, down they go, and it says how many', T && [T.thrown, T.down, T.said]); check(T && T.again > 0 && T.back > 0 && !T.held, 'they stand up again, and he is back in his place', T && [T.again, T.back]);

console.log('4. left off');
const L = await S.visit({}, F => { const g = () => F.PG.ground('ring').finish, P = g().mates[0], out = []; for (const how of ['dodge', 'jump', 'put']) { F.until(() => g().mates[0].st === 'dizzy', 9); F.put(P.x, P.y + 26, -Math.PI / 2); F.tick(10).hold('interact').tick(how === 'put' ? 60 : 40); if (how === 'put') F.put(P.x + 40, P.y + 40, 0); else F.press(how); F.tick(4).hold('interact', false).tick(90); const q = g().mates[0]; out.push([how, q.z, q.st, !!F.h.holding, F.until(() => g().mates[0].st === 'dizzy', 9) >= 0]); } return out; });
check(L && L.every(q => q[1] < 1 && !q[3] && q[4]), 'rolled, jumped or put elsewhere with him in his grip: nobody is left in the air, and he goes back to his place', L);
done();
