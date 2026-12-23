// The green's two holes (src/emberdeep/93-playground.js, station hole; the strokes are the engine's: E.TOOLS.club and putter, tools/moves/catching.mjs). What it holds, a line a case, each on a page of its own:
//   1. its address, for the three heroes
//   2. one button plays it: pressed anywhere it runs him to the ball and stands him to it, held and let go it is the stroke; the bar's little flag is as far as the hole, so let go there, stroke after stroke, he holes out at both ends, and his best is kept
//   3. the head of the club is at the ball as it goes
//   4. the stick turns the line; the use button leaves the ball, and so does the stick pushed on his way to it
//   5. a ball over the wall comes back to where it was struck from, a stroke lost
//   6. any other blow moves it too, a little way: Codex and Dan
// Usage: node tools/build.mjs, then node tools/stations/hole.mjs   (or node tools/stations-test.mjs hole). A picture: check-output/stations/hole-struck.png
import { station, check, every, done } from './lib.mjs';

const S = station('hole');
console.log('1. its address'); await S.stands();
const TAKES = `const G = () => F.PG.ground('green').hole, L = G().live, h = G().bag; F.walk(h, () => F.prompt === 'clubs', 4); F.press('interact'); F.until(() => F.PG.inYard.ready === 'clubs', 2); F.tick(10); const stroke = need => { F.press('attack'); if (F.until(() => G().ph === 'stand', 9) < 0) return 'no stance'; F.tick(6); F.hold('attack'); if (F.until(() => G().ph === 'wind', 1) < 0) return 'no swing'; F.until(() => G().k >= Math.min(.98, need === undefined ? G().need : need), 3); F.hold('attack', false); return F.until(() => G().ph === 'watch', 2) < 0 ? 'not struck' : ''; };`;
const run = body => new Function('F', 'A', TAKES + body);
console.log('2. out, and home');
const O = await S.visit({}, run(`L.live = 1; const out = [], zero = () => { const w = G().wind; w[0] = w[1] = 0; }; for (let i = 0; i < 16 && out.length < 2; i++) { zero(); const hole = G().hole, n = G().strokes, bad = stroke(); if (bad) return { bad, i, out }; if (F.until(() => /lies|in/.test(G().ball.st), 10) < 0) return { bad: 'never still', out }; if (G().ball.st === 'in') { out.push([hole, G().last]); F.until(() => G().ball.st === 'lies' && G().hole !== hole, 8); } F.until(() => G().ph === 'off', 3); } return { out, words: F.words.join('/') };`));
check(O && O.out && O.out.length === 2 && O.out[0][0] !== O.out[1][0] && O.out.every(q => q[1] <= 5), 'let go at the flag he is in the cup at both ends, in five strokes at the most each', O);
console.log('3. the stroke');
const K = await S.visits([1, .5, 2].map(size => [{ size }, run(`const bad = stroke(.5); if (bad) return { size: A.size, bad }; const b = L.from, p = F.hand('R'); F.shot('struck', { w: 180, h: 110 }); return { size: A.size, club: G().club, hands: Math.hypot(p[0] - b[0], p[1] - b[1]) / A.size, act: F.act, goes: G().ball.st };`), { size }]));
every(K, r => r && !r.bad && r.act === 'club' && r.goes === 'air' && r.hands < 13, 'the ball goes as the club comes to it, at his own size, half and double');
console.log('4. the line');
const N = await S.visit({}, run(`F.press('attack'); F.until(() => G().ph === 'stand', 9); F.tick(4); const a = G().aim, at = [F.h.x, F.h.y]; F.go(0, 1); F.tick(30); F.go(); const b = G().aim; F.tick(20); const r = { turned: b - a, prompt: F.prompt }; F.press('interact'); F.tick(4); r.ph = G().ph; F.go(1, 0); F.tick(30); F.go(); r.walks = Math.hypot(F.h.x - at[0], F.h.y - at[1]); F.walk([F.h.x + 90, F.h.y - 20], () => false, 1.2); F.press('attack'); F.tick(12); r.go = G().ph; F.go(1, 0); F.tick(30); F.go(); r.left = G().ph; return r;`));
check(N && N.turned > .1 && N.prompt === 'leave_ball' && N.ph === 'off' && N.walks > 15, 'the stick turns the line, and the use button leaves the ball', N); check(N && N.go === 'go' && N.left === 'off', 'and the stick has him off his way to it', N);
console.log('5. over the wall');
const V = await S.visit({}, run(`const from = [G().ball.x, G().ball.y]; F.press('attack'); F.until(() => G().ph === 'stand', 9); F.go(0, -1); F.until(() => G().aim < -1.4, 8); F.go(); F.tick(4); F.hold('attack'); F.until(() => G().k > .9, 3); F.hold('attack', false); F.until(() => G().ph === 'watch', 2); F.until(() => G().ball.st === 'lies', 9); return { off: Math.hypot(G().ball.x - from[0], G().ball.y - from[1]), strokes: G().strokes, said: F.words.includes(F.line('say.over_wall')) };`));
check(V && V.off < 12 && V.strokes === 2 && V.said, 'it lies where it was struck from, and that is a stroke more', V);
console.log('6. with whatever he has');
const C = await S.visits(['codex', 'dan'].map(hero => [{ hero }, F => { const G = () => F.PG.ground('green').hole, b = G().ball, x = b.x; F.walk([b.x - 34, b.y], () => Math.hypot(F.h.x - b.x + 34, F.h.y - b.y) < 5, 5); F.walk([b.x - 15, b.y], () => F.h.x > b.x - 19, 2); F.tick(6); F.press('attack'); F.tick(30); F.until(() => G().ball.st === 'lies', 6); return { went: G().ball.x - x, strokes: G().strokes }; }]));
every(C, r => r && r.went > 20 && r.strokes === 1, 'Codex and Dan send it on the way they hit it');
done();
