// The green's pitcher (src/emberdeep/93-playground.js, station pitcher; the bat and the throw are the engine's: E.TOOLS.bat, E.ACTIONS.overarm, tools/moves/catching.mjs). What it holds, a line a case, each on a page of its own:
//   1. its address, for the three heroes: whoever stands reading its sign is thrown nothing
//   2. with the bat he comes to the plate and stands to it by himself, the bat up; and the ball comes, from the pitcher's hand
//   3. when he swings is where it goes: dead on straight and over the wall, early to the north, late to the south, too early or too late not at all; a run is hits one after another, and a miss ends it
//   4. the stick takes him out of his stance, and he may walk off
//   5. hammered eight times a second it is no better than luck: a run of three at the most in half a minute
//   6. a sword has the ball in two halves; Codex and Dan knock it back
// Usage: node tools/build.mjs, then node tools/stations/pitcher.mjs   (or node tools/stations-test.mjs pitcher). A picture: check-output/stations/pitcher-met.png
import { station, check, every, done } from './lib.mjs';

const S = station('pitcher');
console.log('1. its address'); await S.stands();
const R = await S.visit({}, F => { F.tick(300); return F.PG.ground('green').pitcher.st; }); check(R === 'hand', 'and nothing is thrown at who only reads', R);
const TAKES = `const G = () => F.PG.ground('green').pitcher, s = G().stump, p = G().plate; F.walk(s, () => F.prompt === 'bat', 4); F.press('interact'); F.until(() => F.PG.inYard.ready === 'bat', 2); F.tick(10); F.walk([p[0], p[1] - 13], () => Math.hypot(F.h.x - p[0], F.h.y - p[1] + 13) < 7, 4); const stance = F.until(() => G().stance, 3); const swing = e => { F.until(() => G().st === 'hand' || (G().st === 'flies' && G().u < .1), 4); if (F.until(() => G().st === 'flies', 6) < 0) return null; F.until(() => (1 - G().u) * G().T <= .17 + e, 3); F.fresh(); F.press('attack'); F.until(() => G().st !== 'flies', 2); const b = G().ball, r = { e, st: G().st, run: G().run, y0: b.y }; F.tick(24); r.y = G().ball.y - p[1]; r.x = G().ball.x; F.until(() => G().st === 'hand', 9); r.said = F.words.join('/'); return r; };`;
const run = body => new Function('F', 'A', TAKES + body);
console.log('2. and 3. at the plate');
const H = await S.visits([0, .07, -.07, .2, -.2].map(e => [{}, run(`const r = Object.assign({ stance }, swing(A.e)); if (A.e === 0) F.shot('met', { w: 200, h: 120 }); return r;`), { e }]));
every(H, r => r && r.stance >= 0, 'he stands to it by himself'); check(H[0] && H[0].st === 'hit' && H[0].said.includes('OVER THE WALL'), 'dead on: over the wall', H[0]);
check(H[1] && H[2] && H[1].st === 'hit' && H[2].st === 'hit' && H[1].y < -20 && H[2].y > 14, 'early it goes to the north, late to the south', H.slice(1, 3)); every(H.slice(3), r => r && r.st !== 'hit' && r.run === 0, 'and a fifth of a second off it is a miss');
const Q = await S.visit({}, run(`const a = []; for (let i = 0; i < 4; i++) a.push(swing(i === 3 ? .2 : .03).run); return a;`)); check(Q && Q.join() === '1,2,3,0', 'a run is hits one after another, and a miss ends it', Q);
console.log('4. out of it');
const L = await S.visit({}, run(`F.go(1, 0); F.tick(50); F.go(); const x = F.h.x; F.tick(40); return { stance: G().stance, off: F.h.x - p[0], back: Math.abs(F.h.x - x) < 6 };`)); check(L && !L.stance && L.off > 20, 'the stick has him out of his stance, and he walks off', L);
console.log('5. hammered');
const M = await S.visit({}, run(`let best = 0; for (let i = 0; i < 1800; i++) { if (i % 8 === 0) F.press('attack'); F.tick(1); best = Math.max(best, G().run); } return best;`)); check(M !== null && M <= 3, 'eight presses a second make no run worth telling', M);
console.log('6. without a bat');
const C = await S.visits(['wanderer', 'codex', 'dan'].map(hero => [{ hero }, F => { const G = () => F.PG.ground('green').pitcher, p = G().plate; F.walk([p[0] - 6, p[1]], () => Math.hypot(F.h.x - p[0] + 6, F.h.y - p[1]) < 5, 5); F.go(1, 0); F.tick(2); F.go(); let hit = 0; for (let i = 0; i < 6 && !hit; i++) { if (F.until(() => G().st === 'flies', 8) < 0) return null; F.until(() => G().ball.x - F.h.x < 34, 3); F.press('attack'); F.until(() => G().st !== 'flies', 2); hit = G().run; F.until(() => G().st === 'hand', 9); } return { hero: F.hero, hit, said: F.words.join('/') }; }]));
check(C[0] && C[0].hit > 0 && C[0].said.includes('TWO HALVES'), 'the sword has it in two halves', C[0]); every(C.slice(1), r => r && r.hit > 0, 'Codex and Dan knock it back');
done();
