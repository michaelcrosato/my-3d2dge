// The green's nine pins (src/emberdeep/93-playground.js, station nine_pins; the bowl is the engine's: E.ACTIONS.bowl, tools/moves/catching.mjs). What it holds, a line a case, each on a page of its own:
//   1. its address, for the three heroes
//   2. the ball taken off its stand and bowled: from his hand, not from beside it; pins go over, are counted, and the fallen are drawn up out of the way; the ball comes back, and is in his hand again with no key pressed
//   3. a turn is two balls: after the second every pin stands again
//   4. the button held on, or pressed eight times a second: ball after ball, from the line he chose
//   5. the stick, while the ball rolls, bends its way to that side; his feet stay where they are
//   6. by the middle most of them fall, and by the edge hardly any: his line matters
//   7. Codex and Dan strike it where it lies on the board
// Usage: node tools/build.mjs, then node tools/stations/nine_pins.mjs   (or node tools/stations-test.mjs nine_pins). A picture: check-output/stations/nine_pins-bowled.png
import { station, check, every, done } from './lib.mjs';

const S = station('nine_pins');
console.log('1. its address'); await S.stands();

/** in the page: he takes the ball and stands on the board's foot, so far off its middle */
const TAKES = `const G = () => F.PG.ground('green').nine_pins, L = G().live; { const h = G().home, f = G().foot; F.walk(h, () => F.prompt === 'bowl', 4); F.press('interact'); F.until(() => G().ball.st === 'hand', 2); F.tick(20); F.walk([f[0], f[1] + (A.off || 0)], () => Math.hypot(F.h.x - f[0], F.h.y - f[1] - (A.off || 0)) < 2.5, 4); F.tick(10); }`;
const run = body => new Function('F', 'A', TAKES + body);

console.log('2. bowled');
const B = await S.visit({}, run(`const r = {}; F.press('attack'); r.goes = F.until(() => G().ball.st === 'roll', 2); { const p = F.hand('R'); r.gap = Math.hypot(p[0] - G().ball.x, p[1] - G().ball.y); } F.shot('bowled', { w: 200, h: 110 }); r.face = Math.abs(F.h.facing); r.hit = F.until(() => G().stand < 9, 2); r.count = F.until(() => G().st !== 'ready', 4); r.down = G().down; r.up = F.until(() => L.P.some(p => p.st === 'hangs' || p.z > 15), 2); r.back = F.until(() => G().ball.st === 'hand', 7); r.keys = 0; r.said = F.words.join('/'); return r;`), { off: -2 });
check(B && B.goes > .1 && B.goes < 1 && B.gap < 9 && B.face < .2, 'pressed, it leaves his hand at the bottom of his swing, toward the pins', B);
check(B && B.hit > 0 && B.down > 0 && B.up >= 0, 'pins go over, are counted, and hang out of the way', B); check(B && B.back > 0, 'the ball comes back, and he has it again by himself', B);
console.log('3. two balls to a turn');
const T = await S.visit({}, run(`const seen = []; for (let i = 0; i < 2; i++) { F.press('attack'); F.until(() => G().ball.st === 'roll', 2); F.until(() => G().st !== 'ready', 7); seen.push([G().down, G().st]); F.until(() => G().st === 'ready' && G().ball.st === 'hand' && !F.act, 8); seen.push([G().stand, G().n]); } return seen;`), { off: 5 });
check(T && T[0][0] < 9 && T[1][0] === 9 - T[0][0] && T[1][1] === 1 && T[3][0] === 9 && T[3][1] === 0, 'what he left stands for the second ball, and after it all nine are up again', T);
console.log('4. held, and hammered');
const M = await S.visits(['held', 'mash'].map(how => [{}, run(`let n = 0, last = '', off = 0; const y = F.h.y; if (A.how === 'held') F.hold('attack'); for (let i = 0; i < 60 * 24; i++) { if (A.how === 'mash' && i % 8 === 0) F.press('attack'); F.tick(1); const s = G().ball.st; if (s === 'roll' && last !== 'roll') { n++; off = Math.max(off, Math.abs(F.h.y - y)); } last = s; } F.hold('attack', false); return { how: A.how, n, off };`), { how, off: -3 }]));
every(M, r => r && r.n >= 4 && r.off < 4, 'ball after ball, and always from his own line');
console.log('5. and 6. its way');
const W = await S.visits([[0, 0], [0, 1], [0, -1], [-2, 0], [2, 0], [-15, 0]].map(([off, push]) => [{}, run(`const f = [F.h.x, F.h.y]; F.press('attack'); F.until(() => G().ball.st === 'roll', 2); const y0 = G().ball.y; if (A.push) F.go(0, A.push); let y = y0; F.until(() => { if (G().ball.x < 505) y = G().ball.y; return G().ball.st !== 'roll'; }, 4); F.go(); const moved = Math.hypot(F.h.x - f[0], F.h.y - f[1]); F.until(() => G().st !== 'ready', 5); return { off: A.off, push: A.push, bend: y - y0, moved, down: G().down, gut: F.words.includes(F.line('say.gutter')) };`), { off, push }]));
check(W[1] && W[2] && W[1].bend > 8 && W[2].bend < -8 && Math.abs(W[0].bend) < 2, 'the stick bends it, to the side it is held to', W.slice(0, 3)); every(W.slice(1, 3), r => r.moved < 34, 'and he stays on the board, the stick the ball\'s');
check(W[0] && W[3] && W[4] && W[5] && W[0].down + W[3].down + W[4].down >= 14 && W[5].down < 4, 'by the middle most of them go, and by the edge hardly any', W.map(r => r && [r.off, r.down]));
console.log('7. who has no hand for it');
const C = await S.visits(['codex', 'dan'].map(hero => [{ hero }, F => { const G = () => F.PG.ground('green').nine_pins, b = G().ball; F.walk([b.x - 40, b.y], () => Math.hypot(F.h.x - b.x + 40, F.h.y - b.y) < 4, 5); F.walk([b.x - 16, b.y], () => F.h.x > b.x - 21, 2); F.tick(6); F.press('attack'); const goes = F.until(() => G().ball.st === 'roll', 1.5); F.until(() => G().st !== 'ready', 5); return { goes, down: G().down }; }]));
every(C, r => r && r.goes >= 0 && r.down > 0, 'Codex and Dan strike it where it lies, and pins go over');
done();
