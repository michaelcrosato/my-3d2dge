// The green's goal (src/emberdeep/93-playground.js, station keeper; the dive is the engine's: E.ACTIONS.save, tools/moves/catching.mjs). What it holds, a line a case, each on a page of its own:
//   1. its address, for the three heroes: nobody shoots at who only reads
//   2. in its mouth he keeps it: the button, once the ball is on its way, has him at the side it goes to, and it is in his hands; shot after shot, a run; and he throws it back by himself
//   3. too soon or too late it is in the net, and so is it with no button at all; that ends the run, and the ball lies in the net
//   4. the stick held to a side is a dive to that side, before the shot too
//   5. Toby looks at the corner he means, and goes there, for the first four of a run; after them he looks at the other now and then, once in four at the least, and the stick held to the side he steps away from has the ball all the same
//   6. at half his size and double, and Codex and Dan
// Usage: node tools/build.mjs, then node tools/stations/keeper.mjs   (or node tools/stations-test.mjs keeper). A picture: check-output/stations/keeper-dive.png
import { station, check, every, done } from './lib.mjs';

const S = station('keeper');
console.log('1. its address'); await S.stands();
const R = await S.visit({}, F => { F.tick(420); return F.PG.ground('green').keeper.st; }); check(R === 'waits', 'and nobody shoots at who only reads', R);
const IN = `const G = () => F.PG.ground('green').keeper, m = G().mouth; F.walk([m[0] + 26, m[1] + 14], () => Math.hypot(F.h.x - m[0] - 26, F.h.y - m[1] - 14) < 6, 3); F.walk(m, () => Math.hypot(F.h.x - m[0], F.h.y - m[1]) < 4, 3); const shot = (lead, reads) => { if (F.until(() => G().st === 'flies', 8) < 0) return null; const r = { side: G().side, look: G().look, T: G().T }; if (lead > 0) { F.until(() => { const c = G().comes; return !c || c.t < lead; }, 2); if (reads) { F.go(r.side, 0); F.tick(1); } F.press('attack'); if (reads) { F.tick(4); F.go(); } } F.until(() => G().st !== 'flies', 2); r.st = G().st; r.run = G().run; r.x = (F.hand('L')[0] + F.hand('R')[0]) / 2 - m[0]; return r; };`;
const run = body => new Function('F', 'A', IN + body);
console.log('2. kept');
const K = await S.visit({}, run(`const out = []; for (let i = 0; i < 8; i++) { const r = shot(.4, i > 3); out.push(r); if (!i) F.shot('dive', { w: 200, h: 120 }); r.held = F.h.holding === G().live.ball || !!F.h.holding; r.back = F.until(() => G().st === 'waits', 6); } return { out, said: F.words.join('/') };`));
check(K && K.out.every((r, i) => r && r.st === 'saved' && r.run === i + 1), 'four shots, four saves by the button alone, and four more with the stick to the side they go: a run of eight', K); every(K ? K.out : [], r => r && r.x * r.side > 4, 'each time to the side it went'); every(K ? K.out : [], r => r && r.back >= 0, 'and it is back with Toby without a key');
console.log('3. let in');
const L = await S.visits([0, .08, .2, .55].map(lead => [{}, run(`shot(.4); F.until(() => G().st === 'waits', 6); const r = shot(A.lead); F.tick(90); return Object.assign({ lead: A.lead, net: G().net }, r, { run: G().run });`), { lead }]));
every(L.slice(0, 2), r => r && r.st === 'in' && r.run === 0 && r.net === 1, 'no button, or too late: in the net, where the ball lies, and the run is over'); every(L.slice(2), r => r && r.st === 'saved', 'and from two tenths of a second before to more than five it is his');
const E = await S.visit({}, run(`let n = 0; for (let i = 0; i < 6; i++) { const r = shot(.8); if (r && r.st === 'in') n++; F.until(() => G().st === 'waits', 7); } return n;`)); check(E >= 2, 'as soon as he shoots is too soon: he is down before it, and what is not low goes in over him', E);
console.log('4. with the stick');
const D = await S.visits([1, -1].map(way => [{}, run(`F.until(() => G().st === 'aims', 8); F.go(A.way, 0); F.tick(3); F.press('attack'); F.tick(30); F.go(); return { way: A.way, act: F.act, x: F.h.x - m[0] };`), { way }]));
every(D, r => r && r.act === 'save' && r.x * r.way > 8, 'held to a side it is a dive to that side, though no ball is on its way yet');
console.log('5. his eyes');
every(K ? K.out.slice(0, 4) : [], r => r && r.look === r.side, 'the corner he looked at is the one he shot at'); check(K && K.out.slice(4).some(r => r && r.look !== r.side), 'and from the fifth of a run on it is the other one now and then', K && K.out.slice(4).map(r => r && [r.look, r.side]));
console.log('6. the others');
const O = await S.visits([[{ size: .5 }, 'half'], [{ size: 2 }, 'double'], [{ hero: 'codex' }, 'codex'], [{ hero: 'dan' }, 'dan']].map(([o, who]) => [o, run(`let n = 0; for (let i = 0; i < 5; i++) { const r = shot(.4); if (r && r.st === 'saved') n++; F.until(() => G().st === 'waits', 7); } return { who: A.who, n };`), { who }]));
every(O, r => r && r.n >= 3, 'at half his size and at double, and Codex and Dan, three of five at the least');
done();
