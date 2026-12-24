// The hook on its line (src/emberdeep/93-playground.js, THE HOOK: station hook, and wherever he takes it; its throw and what comes of it are the engine's section 35, held by tools/moves/ways.mjs). What it holds, a line a
// case, each on a page of its own:
//   1. its address, for the three heroes
//   2. taken and thrown from the north bank: the crate comes over the river and bursts, and mends him if he is hurt; the bell across is rung with a jerk; the ring on its gallows has him over, dry, and the other one back; at
//      three sizes, the mark on the thing beforehand
//   3. at nothing it is thrown and comes back, and an attack held down does not throw by itself
//   4. elsewhere in the yard: a pot into his hands, a slime to his feet and dizzy, a straw man that he goes to, the shieldman's shield off his arm: he is open, a cut lands from before him, and he has it back after a while;
//      the ring up on the bluff has him on top
//   5. a throw cut short leaves everything where it was
// Usage: node tools/build.mjs, then node tools/stations/hook.mjs   (or node tools/stations-test.mjs hook). Pictures: check-output/stations/hook-crate.png, hook-ring.png
import { station, check, every, done } from './lib.mjs';

const S = station('hook');
console.log('1. its address'); await S.stands();
const G = `F => F.PG.ground('gorge').hook`, go = (F, [g, x, y, a, z, n]) => { const H = () => (0, eval)(g)(F); F.PG.ready('hook'); F.put(x, y, a, z || 0).tick(8); const aim = H().aim; F.press('attack'); let by = null; const off = F.watch(() => { by = by || H().by; }); F.tick(n || 130); off(); const h = F.h; return { aim, by, at: [h.x, h.y, h.z], wet: !!h.swimming, words: F.words, crate: H().crate, bell: H().bell.n, over: H().over, opened: H().opened, hearts: F.PG.inYard.hp.n }; };

console.log('2. over the river');
for (const size of [1, .5, 2]) {
  const y = size > 1 ? 1782 : 1784, R = await S.visits([[1264, y, Math.PI / 2], [1336, y, Math.PI / 2], [1300, y, Math.PI / 2], [1322, 1866, -Math.PI / 2]].map(q => [{ size, into: .5 }, go, [G, ...q]])), [c, b, r, back] = R, at = `at size ${size}`;
  check(c && c.aim && c.by === 'yank' && c.opened === 1 && c.crate.gone > 0, `${at}: the crate comes across and bursts before him`, c); check(b && b.aim && b.by === 'yank' && b.bell === 1 && b.at[1] < 1800, `${at}: the bell over there is rung, and he stays where he is`, b);
  check(r && r.aim && r.by === 'reel' && r.over === 1 && r.at[1] > 1856 && !r.wet && r.at[2] < 1, `${at}: the ring has him over`, r); check(back && back.by === 'reel' && back.at[1] < 1792 && !back.wet, `${at}: and the other one back`, back);
}
const M = await S.visit({ into: .5 }, (F, [g, go]) => { F.PG.inYard.hp.n = 1; return (0, eval)('(' + go + ')')(F, [g, 1264, 1784, Math.PI / 2]); }, [G, String(go)]); check(M && M.hearts === 3, 'what was in it mends him', M);

console.log('3. at nothing');
const N = await S.visit({ into: .5 }, (F, g) => { const H = () => (0, eval)(g)(F); F.PG.ready('hook'); F.put(1160, 1762, 0).tick(8); const R = { aim: H().aim, n: 0, by: [] }; let on = false; F.hold('attack'); const off = F.watch(() => { const A = !!H().by; if (A && !on) R.n++; if (A && !R.by.includes(H().by)) R.by.push(H().by); on = A; }); F.tick(200); off(); F.hold('attack', false); R.moved = Math.hypot(F.h.x - 1160, F.h.y - 1762); return R; }, G);
check(N && !N.aim && N.n === 1 && N.by.join() === 'miss' && N.moved < 6, 'with nothing ahead there is no mark; it goes out, falls and comes back, once for a button held', N);

console.log('4. elsewhere');
const P = await S.visit({ into: .5 }, (F, [g, go]) => { const far = p => Math.min(...F.PG.inYard.slimes.map(s => Math.hypot(s.x - p.x, s.y - p.y))), ways = [0, 1, 2, 3].map(k => k * Math.PI / 2), clear = (p, a) => [16, 26, 36, 46, 56, 66].every(d => F.free(p.x + Math.cos(a) * d, p.y + Math.sin(a) * d)), [p, a] = [...F.PG.inYard.pots].sort((a, b) => far(b) - far(a)).flatMap(p => ways.filter(a => clear(p, a)).map(a => [p, a]))[0], R = (0, eval)('(' + go + ')')(F, [g, p.x + Math.cos(a) * 66, p.y + Math.sin(a) * 66, a + Math.PI, 0, 150]); return Object.assign(R, { has: F.h.holding === p, ready: F.PG.inYard.ready }); }, [G, String(go)]); check(P && P.by === 'yank' && P.has, 'a pot comes to him, into his hands', P);
const Z = await S.visit({ into: .5 }, (F, [g, go]) => { F.PG.spot('slimes'); F.tick(10); const s = F.PG.inYard.slimes[0], R = (0, eval)('(' + go + ')')(F, [g, s.x + 60, s.y, Math.PI, 0, 110]); return Object.assign(R, { d: Math.hypot(s.x - F.h.x, s.y - F.h.y), dizzy: s.dizzy }); }, [G, String(go)]); check(Z && Z.by === 'yank' && Z.d < 24 && Z.dizzy > 0, 'a slime is at his feet, and dizzy', Z);
const T = await S.visit({ into: .5 }, (F, [g, go]) => { F.PG.spot('pit'); const s = F.PG.ground('ring').straw[0], n = s.hits, R = (0, eval)('(' + go + ')')(F, [g, s.x + 70, s.y, Math.PI, 0, 110]); return Object.assign(R, { d: Math.hypot(s.x - F.h.x, s.y - F.h.y), hits: F.PG.ground('ring').straw[0].hits - n }); }, [G, String(go)]); check(T && T.by === 'reel' && T.d < 24 && T.hits > 0, 'a straw man on its post stays, and he goes to it', T);
const W = await station('shieldman').visit({ into: .5 }, (F, [g, go]) => { const K = () => F.PG.ground('ring').shieldman, H = () => (0, eval)(g)(F).shield, s = K(), R = (0, eval)('(' + go + ')')(F, [g, s.x - 66, s.y, 0, 0, 90]); Object.assign(R, { bare: H().bare, open: K().open, kite: H().kite }); F.PG.ready('sword'); F.until(() => !K().open, 4); F.fresh(); F.walk(K, () => Math.hypot(K().x - F.h.x, K().y - F.h.y) < 25, 3); F.press('attack'); F.tick(40); R.cut = F.words.includes(F.line('say.bare').toUpperCase()); R.back = F.until(() => !(H().bare > 0), 12); return R; }, [G, String(go)]);
check(W && W.by === 'yank' && W.bare > 0 && W.open && W.kite, 'the shieldman\'s shield is torn off his arm and lies there, and he stands open', W); check(W && W.cut, 'without it a cut lands from before him too', W); check(W && W.back > 0, 'and after a while he has it again', W);
const U = await S.visit({ into: .5 }, go, [G, 975, 1770, -Math.PI / 2 - .3]); check(U && U.by === 'reel' && U.at[2] >= 84, 'the ring up on the bluff has him on top of it', U);

console.log('5. cut short');
const CUT = await S.visits(['struck', 'put away'].map(how => [{ into: .5 }, (F, [g, how]) => { const far = p => Math.min(...F.PG.inYard.slimes.map(s => Math.hypot(s.x - p.x, s.y - p.y))), ways = [0, 1, 2, 3].map(k => k * Math.PI / 2), clear = (p, a) => [16, 26, 36, 46, 56, 66].every(d => F.free(p.x + Math.cos(a) * d, p.y + Math.sin(a) * d)), [p, a] = [...F.PG.inYard.pots].sort((a, b) => far(b) - far(a)).flatMap(p => ways.filter(a => clear(p, a)).map(a => [p, a]))[0]; F.PG.ready('hook'); F.put(p.x + Math.cos(a) * 66, p.y + Math.sin(a) * 66, a + Math.PI).tick(10); F.press('attack'); const bit = F.until(() => !!p.heldBy, 2); F.tick(2); if (how === 'struck') F.h.knock(0, { weight: 'stagger' }); else F.PG.ready('sword'); F.tick(90); return { how, bit, held: !!p.heldBy, z: p.z, his: F.h.holding === p }; }, [G, how]]));
every(CUT, r => r && r.bit >= 0 && !r.held && (r.his || r.z < 1), 'a jar on the line falls to the floor when the throw is cut short, by a blow or by the hook put away', CUT);
const X = await S.visit({ into: .5 }, (F, g) => { const H = () => (0, eval)(g)(F); F.PG.ready('hook'); F.put(1264, 1784, Math.PI / 2).tick(8); F.press('attack'); F.until(() => F.beat === 'fly' || F.beat === 'bite', 2); F.h.knock(0, { weight: 'stagger' }); F.tick(60); return { opened: H().opened, crate: H().crate, solid: F.PG.inYard.map.solids.some(s => s.shape === 'crate' && Math.hypot(s.px - H().crate.home[0], s.py - H().crate.home[1]) < 1), aim: !!H().aim }; }, G);
check(X && !X.opened && X.solid && X.crate.x === X.crate.home[0], 'knocked as it flies, the crate stands where it stood', X);
await S.visit({ into: .5 }, F => { F.quiet(); F.PG.ready('hook'); F.put(1264, 1784, Math.PI / 2).tick(8); F.press('attack'); F.strip('crate', 1.4, { n: 9, w: 170, h: 130, at: [1264, 1822, 10] }); });
await S.visit({ into: .5 }, F => { F.quiet(); F.PG.ready('hook'); F.put(1300, 1784, Math.PI / 2).tick(8); F.press('attack'); F.strip('ring', 1.5, { n: 9, w: 170, h: 130, at: [1300, 1830, 14] }); });
done();
