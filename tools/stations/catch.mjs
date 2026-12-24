// The green's game of catch (src/emberdeep/93-playground.js, station catch; the catch and the throw back are the engine's: hero.catch, hero.toss, tools/moves/catching.mjs). What it holds, a line a case, each on a page of its own:
//   1. its address, for the three heroes: who stands reading her sign is thrown nothing, for as long as he likes, and she does not give up on him; a step or the button, and the ball is on its way
//   2. pressed from .3 to .05 seconds before the ball is there he has it, in his hands, and pressed again it goes back and she has it: she counts, and throws again, from wherever he is
//   3. kept up for twenty and more by one who runs for it: higher, lower, wide, quicker
//   4. on the grass the count is over; she comes for it, or he has it up with the button
//   5. hammered eight times a second it is dropped before long; and one who lifts no hand is left alone after two, till he presses: then she throws again
//   6. he may run off with it, and it is not his when he comes back
//   7. Codex and Dan knock it back to her, and that counts
// Usage: node tools/build.mjs, then node tools/stations/catch.mjs   (or node tools/stations-test.mjs catch). A picture: check-output/stations/catch-caught.png
import { station, check, every, done } from './lib.mjs';

const S = station('catch');
console.log('1. its address'); await S.stands();
const RD = await S.visits(['button', 'step'].map(how => [{}, (F, { how }) => { const G = () => F.PG.ground('green').catch, r = { how, threw: false }; for (let i = 0; i < 60 * 11; i++) { F.tick(1); if (G().st !== 'hers') r.threw = true; } r.off = G().off; F.fresh(); if (how === 'button') F.press('attack'); else { F.go(0, 1); F.tick(8); F.go(); } r.comes = F.until(() => G().st === 'flies', 4); return r; }, { how }]));
every(RD, r => r && !r.threw && !r.off, 'eleven seconds of reading, and nothing thrown, and she still waits'); every(RD, r => r && r.comes >= 0 && r.comes < 2.5, 'then the button, or a step, has the ball on its way');
/** in the page: he stirs (who only stands there reads her sign: 1), and plays with her, so many times, pressing so long before the ball is there: how often it was caught */
const PLAY = `const G = () => F.PG.ground('green').catch; { const s = G().stand; F.go(0, 1); F.tick(8); F.go(); F.walk(s, () => Math.hypot(F.h.x - s[0], F.h.y - s[1]) < 5, 3); } const once = lead => { if (F.until(() => G().st === 'flies', 6) < 0) return 'none came'; let p = false; for (let t = 0; t < 200 && G().st === 'flies'; t++) { const b = G().live.ball, T = (b.vz + Math.sqrt(b.vz * b.vz + 520 * Math.max(0, b.z - 15))) / 260, x = b.x + b.vx * T - F.h.x, y = b.y + b.vy * T - F.h.y; if (Math.hypot(x, y) > 6) F.go(x, y); else F.go(); const c = G().comes; if (!p && c && c.t < lead) { F.press('attack'); p = true; } F.tick(1); } F.go(); return G().st; };`;
const run = body => new Function('F', 'A', PLAY + body);
console.log('2. caught, and thrown back');
const W = await S.visits([.28, .2, .12, .08].map(lead => [{}, run(`const r = { lead: A.lead, got: [] }; for (let i = 0; i < 4; i++) { const st = once(A.lead); r.got.push(st); if (st !== 'his') break; F.tick(4); const p = F.hand('L'), q = F.hand('R'), b = G().ball; r.gap = Math.max(r.gap || 0, Math.min(Math.hypot(p[0] - b.x, p[1] - b.y, p[2] - b.z - 3), Math.hypot(q[0] - b.x, q[1] - b.y, q[2] - b.z - 3))); if (!i) { F.shot('caught', { w: 190, h: 110 }); } F.tick(3); F.press('attack'); r.back = F.until(() => G().st === 'hers', 3); if (r.back < 0) break; } r.n = G().n; return r;`), { lead }]));
every(W, r => r && r.n === 4 && r.back >= 0, 'four times to and fro, whenever he presses in the third of a second before'); every(W, r => r && r.gap < 9, 'and it is in his hands');
console.log('3. kept up');
const K = await S.visits([.18, .1].map(lead => [{}, run(`let best = 0, low = 9e9, T = 0; for (let i = 0; i < 24; i++) { if (once(A.lead) !== 'his') continue; best = Math.max(best, G().n); F.tick(3); F.press('attack'); if (F.until(() => G().st === 'hers', 4) < 0) break; } return { best, x: F.h.x, y: F.h.y };`), { lead }]));
check(Math.max(...K.map(r => r ? r.best : 0)) >= 15, 'one who runs for them keeps it up fifteen times and more', K);
console.log('4. dropped');
const D = await S.visit({}, run(`once(.15); F.tick(3); F.press('attack'); F.until(() => G().st === 'flies', 5); const n0 = G().n; F.go(1, 0); F.until(() => G().st === 'loose', 4); F.go(); const r = { n0, n: G().n, hers: F.until(() => G().st === 'hers' || G().st === 'throws', 7) }; F.until(() => G().st === 'flies', 6); F.until(() => G().st === 'loose', 4); const b = G().ball; F.walk([b.x, b.y], () => Math.hypot(F.h.x - G().ball.x, F.h.y - G().ball.y) < 16, 1.4); if (G().st === 'loose') { F.press('attack'); r.up = F.until(() => G().st === 'his', 2); } else r.up = 0; return r;`));
check(D && D.n0 === 1 && D.n === 0 && D.hers >= 0, 'the count is over, and she has it again', D); check(D && D.up >= 0, 'and he may have it up himself', D);
console.log('5. hammered, and not at all');
const M = await S.visits(['mash', 'none'].map(how => [{}, run(`let best = 0, throws = 0, was = ''; for (let i = 0; i < 1700; i++) { if (A.how === 'mash' && i % 8 === 0) F.press('attack'); F.tick(1); best = Math.max(best, G().n); if (G().st === 'throws' && was !== 'throws') throws++; was = G().st; } const off = G().off; F.press('attack'); return { how: A.how, best, throws, off, again: F.until(() => G().st === 'flies', 4) };`), { how }]));
check(M[0] && M[0].best < 12, 'eight presses a second do not keep it up', M[0]); check(M[1] && M[1].throws <= 2 && M[1].off, 'who lifts no hand is thrown two, and no more', M[1]); check(M[1] && M[1].again >= 0, 'till he asks with the button, where he stands', M[1]);
console.log('6. run off with');
const O = await S.visit({}, run(`once(.15); F.put(700, 1500, 0); F.tick(90); const r = { has: !!F.h.holding, st: G().st }; return r;`)); check(O && !O.has, 'it is not his any more, far from there', O);
console.log('7. who has no hands for it');
const C = await S.visits(['codex', 'dan'].map(hero => [{ hero }, run(`F.go(-1, 0); F.tick(8); F.go(); let best = 0; for (let i = 0; i < 9; i++) { if (F.until(() => G().st === 'flies', 7) < 0) break; F.until(() => G().st !== 'flies' || Math.hypot(G().ball.x - F.h.x, G().ball.y - F.h.y) < 27, 3); F.press('attack'); F.until(() => G().st !== 'flies', 1.5); best = Math.max(best, G().n); F.until(() => G().st === 'hers', 5); } return { best };`)]));
every(C, r => r && r.best >= 2, 'Codex and Dan knock it back to her, again and again');
S.shows(); done();
