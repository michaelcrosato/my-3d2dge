// The farm's work (src/emberdeep/93-playground.js: the tools at work, the turnips, the great one, the sword in the stone, the apple tree, what the hound smells out): each tool taken off the shed's
// wall does something to what it is for, by a stroke of the attack button, held stroke after stroke. What it holds, a line a case, each on a page of its own:
//   1. their addresses, for the three heroes: each reset point, its sign, its how-to
//   2. the hoe opens a bed, and what is sown there grows twice the size; the pick splits the rock in five; the axe parts a log a stroke, and the pile grows; the hammer has the fence up; the scythe lays the grass; none of them does it to anything else
//   3. the net takes a butterfly, and five are round his head; it takes a hen, and the cock is cross
//   4. with the spade in his hand the hound leads him to what is buried, and three spadefuls have it out: the bone is the hound's
//      the fence he has hammered up is a fence: he and the pig are stopped by it, and it is gone with its rails
//   5. a turnip comes by as many pulls as it is big; the great one not for him alone, and it says what it wants; with three friends it does, and they stand in line for it. In the isometric view, too, he is seen before it as he pulls, and it never sinks behind its own mound
//   6. the sword in the stone at the third pull, and then it cuts; back in its stone by the same button. There is one of it at a time: none at his hip while it goes up before his face, and none missing after
//   7. the tree shaken: apples fall; one of them is given to the pig off his palm; the fourth time somebody else falls out of it
// Usage: node tools/build.mjs, then node tools/stations/farm-work.mjs   (or node tools/stations-test.mjs farm-work)
import { station, check, done } from './lib.mjs';

const S = station('tools'), IDS = ['tools', 'logs', 'rock', 'stakes', 'meadow', 'hound', 'turnips', 'great', 'king', 'apples'];
console.log('1. their addresses'); for (const id of IDS) await station(id).stands(id === 'tools' ? undefined : ['wanderer']);
/** in the page: the beasts out of the way; a tool in his hand, he before a place, the button held till f() or so many seconds */
const AWAY = `() => F.PG.make.farm.herd.forEach((q, i) => Object.assign(q, { x: 930 + i % 5 * 20, y: 1120 + Math.floor(i / 5) * 24, z: 0, does: 'stand', left: 99, met: 1, leap: null, lead: () => ({ to: null, say: {} }) }))`;
const WORK = `(id, x, y, a, f, secs = 12) => { F.PG.ready(id); F.put(x, y, a).tick(20); const n = F.PG.make.THINGS[id].n; F.press('attack').hold('attack'); const t = F.until(f, secs); F.hold('attack', false); F.until(() => !F.act, 4); F.tick(10); return [t, F.PG.make.THINGS[id].n - n]; }`;
const with_ = fn => new Function('return ' + String(fn).replace('AWAY', AWAY).replace('WORK', WORK))();

console.log('2. each tool at what it is for');
const T = await S.visit({}, with_(F => {
  const away = AWAY, work = WORK, fm = F.PG.make.farm, o = {}, PG = F.PG; away(); const bed = fm.beds[14];
  o.hoe = work('hoe', bed.x - 14, bed.y, 0, () => bed.open > 0, 4); PG.ready('seedbag'); F.put(bed.x - 22, bed.y, 0).tick(20); F.press('attack').tick(80); o.sown = !!bed.seed; o.big = !!bed.big; bed.wet = 1; F.tick(60 * 14); o.grown = bed.grow;
  o.pick = work('pick', 897, 1022, 1.57, () => fm.rocks > 0); o.crystal = F.words.slice(-1); o.axe = work('axe', 772, 1060, Math.PI, () => fm.split >= 3); F.tick(120); o.pile = fm.logs.pile; o.log = fm.logs.on;
  o.hammer = [0, 1, 2].map(i => work('hammer', fm.stakes[i].x, 1236, -1.57, () => fm.stakes[i].n >= 2, 8)); F.tick(30); o.rail = fm.railed; const n0 = fm.tufts.filter(t => t.cut > 0).length; o.scythe = work('scythe', 820, 1226, .6, () => fm.mown > 10, 9); o.laid = fm.tufts.filter(t => t.cut > 0).length - n0;
  const was = JSON.stringify([fm.split, fm.rocks, fm.mown, fm.hoed]); for (const id of ['hoe', 'spade', 'pick', 'axe', 'hammer', 'scythe', 'net']) work(id, 860, 1070, 0, () => false, .4); const now = [fm.split, fm.rocks, fm.mown, fm.hoed]; o.else = [was, JSON.stringify(now)]; return o;
}));
check(T && T.hoe[0] >= 0 && T.sown && T.big && T.grown >= 1, 'the hoe opens a bed, and what is sown there comes up big', T); check(T && T.pick[1] === 5 && /CRYSTAL/.test(T.crystal), 'the pick splits the rock in five strokes, and there is crystal in it', T && [T.pick, T.crystal]);
check(T && T.axe[1] === 3 && T.pile >= 6 && T.log > 0, 'the axe parts a log a stroke, the halves go to the pile, and there is another on the block', T && [T.axe, T.pile, T.log]); check(T && T.hammer.every(h => h[1] === 2) && T.rail === 1, 'the hammer drives each stake in two, and the rails are up', T && [T.hammer, T.rail]);
check(T && T.laid > 10 && T.scythe[1] <= 3, 'the scythe lays a swath a stroke', T && [T.scythe, T.laid]); check(T && T.else[0] === T.else[1], 'on the bare yard none of them does any of that', T && T.else);

const RL = await station('stakes').visit({}, with_(F => {
  const away = AWAY, fm = F.PG.make.farm, o = {}; away(); F.PG.ready('away'); const walk = y => { F.put(758, y, y < 1211 ? 1.57 : -1.57).go(0, y < 1211 ? 1 : -1).tick(60).go(); return F.h.y; }, up = () => { for (const s of fm.stakes) s.n = 2; fm.railed = .01; F.tick(30); };
  o.none = walk(1190); up(); o.him = [walk(1190), walk(1236)]; const b = fm.of.truffle; F.put(700, 1150, 0); Object.assign(b, { x: 760, y: 1230, trust: 0, lead: () => ({ to: [760, 1180], v: 26, near: 2, say: {} }) }); let through = false, was = b.y; F.until(() => { if (was > 1213 && b.y <= 1213 && Math.abs(b.x - 769) < 21) through = true; was = b.y; return b.y < 1184; }, 12); o.pig = [through, b.x, b.y]; F.spot('stakes').tick(20); o.gone = walk(1190); return o;
}));
check(RL && RL.none > 1225 && RL.him[0] < 1211 && RL.him[1] > 1214 && RL.gone > 1225, 'its rails stop him from either side, for as long as they are up', RL); check(RL && !RL.pig[0] && RL.pig[2] < 1190, 'and the pig goes round them', RL && RL.pig);

console.log('3. the net');
const N = await S.visit({}, with_(F => {
  const away = AWAY, fm = F.PG.make.farm, o = {}; away(); F.PG.ready('net'); F.put(840, 1212, 1.4).tick(20); let i = 0; for (; i < 60 && fm.caught < 5; i++) { const L = fm.flit.filter(f => f.st === 'fly').sort((a, b) => Math.hypot(a.x - F.h.x, a.y - F.h.y) - Math.hypot(b.x - F.h.x, b.y - F.h.y)), f = L[0]; if (Math.hypot(f.x - F.h.x, f.y - F.h.y) > 34) { F.put(f.x - 18, f.y - 6, .3).tick(6); } F.h.facing = Math.atan2(f.y - F.h.y, f.x - F.h.x); F.press('attack'); F.until(() => F.act, 1); F.until(() => !F.act, 3); }
  o.tries = i; o.caught = fm.caught; F.tick(60); const W = fm.flit.filter(f => f.st === 'with'); o.crown = W.length; o.round = W.map(f => Math.hypot(f.x - F.h.x, f.y - F.h.y)); o.high = W.map(f => f.z - F.h.z); o.said = F.words.slice(-3);
  const h = fm.of.pepper, c = fm.of.captain; Object.assign(h, { x: 850, y: 1050, lead: null, trust: 0 }); Object.assign(c, { x: 790, y: 1060, lead: null, trust: 0 }); F.put(826, 1052, 0).tick(4); h.x = 850; h.y = 1050; F.press('attack'); o.hen = F.until(() => h.netted > 0, 3); F.tick(60); o.cross = c.cross; return o;
}));
check(N && N.caught === 5 && N.crown >= 5 && N.round.every(d => d < 18) && N.high.every(z => z > 18), 'five butterflies caught go round his head', N); check(N && N.hen >= 0 && N.cross > 0, 'a hen goes into it as well, and the cock is cross with him', N && [N.hen, N.cross]);

console.log('4. what the hound smells');
const B = await S.visit({}, F => {
  const fm = F.PG.make.farm, H = fm.of.bramble, o = {}; H.met = 1; F.PG.ready('spade'); F.put(860, 1080, 0).tick(20); const Q = fm.buried; o.lead = F.until(() => Q.found, 12); o.at = Math.hypot(H.x - Q.x, H.y - Q.y); F.put(Q.x - 14, Q.y + 8, -.5).tick(30); const n = F.PG.make.THINGS.spade.n; F.press('attack').hold('attack'); o.out = F.until(() => fm.dug > 0, 9); o.strokes = F.PG.make.THINGS.spade.n - n; F.hold('attack', false); o.of = fm.finds.map(q => q.of); o.has = F.until(() => !fm.finds.some(q => q.of === 'bone'), 30); o.trust = H.trust; return o;
});
check(B && B.lead > 0 && B.at < 22, 'he goes to where something is buried, and digs there', B); check(B && B.out > 0 && B.strokes === 3 && B.of[0] === 'bone' && B.has > 0 && B.trust > 0, 'three spadefuls have it out, and the bone is his', B);

console.log('5. turnips');
const U = await S.visit({}, with_(F => {
  const away = AWAY, fm = F.PG.make.farm, o = {}; away(); F.PG.ready('away'); o.pulls = [0, 1, 2].map(i => { const t = fm.roots[i]; F.put(t.x0, t.y0 - 26, 1.57).tick(20); F.walk(() => [t.x0, t.y0], () => F.prompt === 'pull_up', 3); let n = 0, was = ''; F.press('interact'); const s = F.until(() => { const b = F.beat; if (b !== was && /^pull/.test(b)) n++; was = b; return t.st === 'gone' || t.out >= 1; }, 6); F.until(() => !F.act, 4); return [t.pulls, n, s > 0]; }); o.n = fm.pulled;
  const G = fm.great, pull = () => { F.put(962, 1264, 0).tick(30); F.walk(() => [1004, 1264], () => F.prompt === 'pull_great', 3); F.press('interact'); }; pull(); F.until(() => G.st === 'hand', 3); F.until(() => G.st !== 'hand', 9); o.alone = [G.st, G.ups, F.words.slice(-2)]; F.tick(200);
  for (const id of ['buttercup', 'truffle', 'daisy']) Object.assign(fm.of[id], { trust: 1, lead: null }); pull(); F.until(() => G.st === 'hand', 13); o.line = G.line.map(b => b.id + (b.set ? '' : '?')); const at = G.line.map(b => Math.hypot(b.x - F.h.x, b.y - F.h.y)); o.order = at.every((d, i) => !i || d > at[i - 1]); o.at = at; F.until(() => G.st === 'air', 9); o.out = G.ups; F.tick(3); o.said = F.said; F.tick(120); o.lies = fm.lain.some(q => q.big === 3); o.eaten = F.until(() => fm.lain.some(q => q.big === 3 && q.feed && q.feed.left < 28), 20); return o;
}));
check(U && U.pulls.every(p => p[0] === p[1] && p[2]) && U.n === 3, 'a turnip comes by its own number of pulls', U); check(U && U.alone[0] === 'in' && U.alone[1] === 0 && U.alone[2].some(w => /WANTS|KNOCKED/.test(w)), 'the great one does not come for him alone', U && U.alone);
check(U && U.alone[2].some(w => /WANTS 3/.test(w)), 'and says how many friends it wants, over the word every fall has', U && U.alone[2]);
check(U && U.line.length === 3 && U.line.every(s => !/\?/.test(s)) && U.order && U.out === 1 && U.lies && U.eaten >= 0, 'with three friends in line behind him it does, and they have it', U && [U.line, U.order, U.at, U.out, U.lies, U.eaten]);

check(U && /OUT IT COMES/.test(U.said), 'and that is what is said of it, though it throws him down', U && U.said);
const GR = await station('great').visit({ view: 'iso' }, with_(F => {   // (how much of the turnip's pink is seen, frame by frame, as it shakes; and is he drawn over it)
  const fm = F.PG.make.farm, o = { pink: [], over: [] }, G = fm.great; F.quiet(); F.PG.ready('away'); for (const q of fm.herd) Object.assign(q, { x: 930, y: 1120, trust: 0, lead: () => ({ to: null, say: {} }) }); F.go(1, 0); F.until(() => F.prompt === 'pull_great', 3); F.tick(6).go().press('interact'); F.until(() => G.st === 'hand' && G.n > 0, 9);
  for (let i = 0; i < 20; i++) { F.tick(1); const c = F.grab({ at: [1004, 1264, 6], w: 60, h: 40 }), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0; for (let k = 0; k < d.length; k += 4) if (d[k] > 150 && d[k] - d[k + 1] > 60 && d[k + 2] - d[k + 1] > 20) n++; o.pink.push(n); o.over.push(F.ED.hero.drawBias > 0); } return o;
}));
check(GR && Math.min(...GR.pink) > 40 && Math.min(...GR.pink) > .75 * Math.max(...GR.pink), 'as it shakes it never sinks behind its own mound', GR && GR.pink); check(GR && GR.over.every(Boolean), 'and he is drawn before it, his hands on its leaves', GR && GR.over);

console.log('6. the sword in the stone');
const K = await station('king').visit({}, F => { const o = {}; F.PG.ready('away'); F.put(866, 984, -.4).tick(20); F.walk(() => [893, 975], () => F.prompt === 'king', 3); let n = 0, was = ''; F.press('interact'); o.t = F.until(() => { const b = F.beat; if (b !== was && /^pull/.test(b)) n++; was = b; return F.PG.inYard.ready === 'king'; }, 6); o.pulls = n; const has = () => F.rig.o.weapon === 'yard:pgKing'; o.early = 0; o.empty = 0; F.until(() => { if (F.act && F.beat !== 'down' && has()) o.early++; return !F.act; }, 3); for (let i = 0; i < 20; i++) { F.tick(1); if (!has() || !F.h || F.h.sheathed) o.empty++; } F.tick(20).press('attack').tick(12); o.cuts = !!F.PG.inYard.blade.busy; F.tick(60); F.walk(() => [893, 975], () => F.prompt === 'hang_back', 3); F.press('interact').tick(70); o.back = F.PG.inYard.ready; return o; });
check(K && K.pulls === 3 && K.t > 1 && K.cuts && K.back === 'away', 'at the third pull it is his, it cuts, and goes back', K); check(K && K.early === 0 && K.empty === 0, 'there is one of it at a time: his figure has it as his arms come down, and not before', K && [K.early, K.empty]);

console.log('7. the apple tree');
const P = await station('apples').visit({}, with_(F => {
  const away = AWAY, fm = F.PG.make.farm, o = {}; away(); F.PG.ready('away'); const n = fm.tree.n; for (let i = 0; i < 4; i++) { F.put(1004, 1030, -1.4).tick(16); F.walk(() => [1010, 1000], () => F.prompt === 'shake', 3); F.press('interact'); F.until(() => F.act === 'shakeIt', 2); F.until(() => !F.act, 4); if (i === 0) { F.tick(60); o.fell = n - fm.tree.n; o.lie = fm.apples.filter(q => q.z < 1).length; o.soot = !!fm.of.soot; } } F.tick(60); o.cat = !!fm.of.soot; o.said = F.words.slice(-4);
  const a = fm.apples.find(q => !(q.gone > 0)); F.put(a.x - 20, a.y + 10, 0); F.walk(() => [a.x, a.y], () => F.prompt === 'apple', 3); F.press('interact'); o.has = F.until(() => F.h.holding === a || (F.h.holding && F.h.holding.feed === 'apple'), 3); const b = fm.of.truffle; Object.assign(b, { x: F.h.x + 24, y: F.h.y + 4, lead: null, trust: 0, does: 'stand' }); F.tick(20); o.ask = F.prompt; F.press('interact'); o.down = F.until(() => F.act === 'coax', 2); o.eaten = F.until(() => !fm.giving, 12); o.trust = b.trust; o.hand = !F.h.holding; return o;
}));
check(P && P.fell >= 1 && P.lie >= 1 && !P.soot, 'shaken, it lets apples fall', P); check(P && P.cat && P.said.some(w => /CAT/.test(w)), 'and the fourth time a black cat', P && P.said); check(P && P.ask === 'feed' && P.down >= 0 && P.eaten > 0 && P.trust >= .5 && P.hand, 'an apple is given to the pig, off his palm', P);
await S.visit({}, with_(F => { const away = AWAY; away(); F.PG.ready('axe'); F.put(772, 1060, Math.PI).tick(20); F.press('attack').hold('attack'); F.strip('axe', 1.6, { n: 8, w: 110, h: 100 }); }));
done();
