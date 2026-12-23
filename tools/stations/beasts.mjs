// The farm's beasts (src/emberdeep/93-playground.js: THE BEASTS), the street's dog and the horse of the range: each a figure of the engine's with a mind of its own. What it holds, a line a case, each on a page of its own:
//   1. its address, for the three heroes: his reset point, its sign, its how-to
//   2. stroked: walked up to from three sides at three sizes, the use key on the first frame its prompt shows: his palm lies on its coat, a tap is two strokes, three strokes make a friend; and by Codex and by Dan
//   3. pressed again while he strokes it: a hen on his arm (and set down, and thrown, on her feet), the cow and the pig sat on, the hound rolled over; with a hen on it he comes down slowly from a jump
//   4. shy: a hen and a sheep keep off a drawn sword and off who runs at them, and not off who has put it away; a friend minds neither. A cut frightens, and nobody is hurt; the cock comes for who made a hen cry
//   5. fed: a handful of oats is run for and eaten, so is what lies on his palm; an apple is given; a worm is dug up for the hens
//      a hen that has eaten well lays an egg: he takes it up; left by him it hatches, and the chick follows him; thrown it is broken
//   6. they live: over two minutes with nobody by, each does three things or more, keeps to its ground, and none walks through a fence; the chicks stay by their mother
//   7. they know him: the cat comes to who stands still, and not to who goes to her; the hound brings back the stick; those who know him come to a beckon, and lie down by him on the grass
//   8. at dusk (the fair's lantern) each goes home and sleeps, and the cock crows as it is light
//   9. the horse: at a walk, a canter and a gallop, over a bale at a gallop, stroked at its neck and not mounted from there; the street's dog, stroked, goes with him
// Usage: node tools/build.mjs, then node tools/stations/beasts.mjs   (or node tools/stations-test.mjs beasts)
import { station, check, every, done } from './lib.mjs';

const S = station('beasts');
/** in the page: one of the farm's put somewhere at rest, for so long, and with o.alone all the others out of the way */
const SET = `(id, x, y, o = {}) => { if (o.alone) for (const q of F.PG.make.farm.herd) if (q.id !== id) Object.assign(q, { x: 1010, y: 1236, z: 0, does: 'stand', left: 60, met: 1, fright: 0, leap: null, lead: () => ({ to: null, say: {} }) }); return Object.assign(F.PG.make.farm.of[id], { x, y, z: 0, vx: 0, vy: 0, v: 0, does: 'stand', left: 60, fright: 0, met: 1, goes: false, wary: 0, lead: null }, o); }`;
const with_ = fn => new Function('return ' + String(fn).replace('SET', SET))();

console.log('1. its address'); await S.stands();

console.log('2. stroked');
const W = await S.walkUps({ to: with_(F => { const set = SET, b = set('nutmeg', 826, 1052, { facing: .6, alone: true }); F.PG.ready('away'); return [b.x, b.y]; }), from: ['e', 's', 'sw'], far: 40, prompt: 'stroke' }, F => {
  const fm = F.PG.make.farm, n = fm.strokes; F.until(() => fm.strokes > n, 3); const A = F.h.action, b = A && A.other, C = b && b.rig.stroke(F.h, .5, A.tall), d = b ? Math.min(...['L', 'R'].map(k => F.off(F.hand(k), C))) : 99; const over = F.until(() => !F.act, 4); return { who: b && b.id, d, over, strokes: fm.strokes - n, trust: b ? b.trust : 0 };
});
every(W, w => w.prompt >= 0 && w.who === 'nutmeg' && w.strokes === 2 && w.over > 0 && w.trust > .6 && w.trust < 1, 'he goes to its side, strokes it twice, and is up again');
every(W, w => w.d < 9 * Math.max(1, w.size), 'his hand is at its back');
const F3 = await S.visit({}, with_(F => { const set = SET, b = set('daisy', 950, 1190, { alone: true }); F.PG.ready('away'); F.put(930, 1200, 0).tick(10); F.press('interact').hold('interact'); const t = F.until(() => b.trust >= 1, 6); F.hold('interact', false).tick(60); return { t, said: F.words.slice(-2), hearts: F.PG.ground('beasts').hearts }; }));
check(F3 && F3.t > 1 && F3.t < 5 && F3.said.some(w => /DAISY/.test(w)), 'held, the button goes on, and at the third stroke it is his friend and named', F3);
for (const hero of ['codex', 'dan']) { const C = await S.visit({ hero }, with_(F => { const set = SET, b = set('dot', 850, 1062, { alone: true }); F.put(832, 1068, 0).tick(10); const asked = F.prompt; F.press('interact'); const act = F.until(() => F.act === 'pet', 2), s0 = F.PG.make.farm.strokes; const t = F.until(() => F.PG.make.farm.strokes > s0, 3); return { asked, act, t, over: F.until(() => !F.act, 5) }; })); check(C && C.asked === 'stroke' && C.act >= 0 && C.t >= 0 && C.over >= 0, `${hero} strokes a hen`, C); }

console.log('3. on his arm, on its back, over on its own');
const A = await S.visit({}, with_(F => {
  const set = SET, b = set('dot', 850, 1062, { alone: true }), fm = F.PG.make.farm, o = {}; F.PG.ready('away'); F.put(832, 1068, 0).tick(8); F.press('interact').tick(70); o.next = F.prompt; F.press('interact'); o.up = F.until(() => F.h.holding === b, 3); F.tick(30); const H = F.hand('L'), q = F.hand('R'); o.near = Math.min(Math.hypot(b.x - H[0], b.y - H[1], b.z - H[2]), Math.hypot(b.x - q[0], b.y - q[1], b.z - q[2])); o.down = F.prompt;
  F.press('jump').hold('jump'); let t = 0, vz = 0; F.until(() => { t++; vz = Math.min(vz, F.h.vz || 0); return t > 8 && F.h.onGround; }, 4); F.hold('jump', false); o.flight = t / 60; o.fall = vz; F.tick(30); F.press('interact').tick(40); o.set = !F.h.holding && b.onGround && Math.hypot(b.x - F.h.x, b.y - F.h.y) < 30;
  Object.assign(b, { x: F.h.x + 18, y: F.h.y, does: 'stand', left: 9, fright: 0 }); F.tick(4).press('interact').tick(70).press('interact'); F.until(() => F.h.holding === b, 3); F.tick(20); F.press('attack'); let high = 0; F.until(() => { high = Math.max(high, b.z); return !F.h.holding && b.onGround && high > 3; }, 3); o.thrown = [high, b.trust, !!b.gone]; return o;
}));
check(A && A.next === 'take_up' && A.up >= 0 && A.near < 12 && A.down === 'put_down' && A.set, 'a second press has the hen on his arm, and the button sets her down', A);
check(A && A.flight > .9 && A.fall > -60, 'with her on it and the jump held he comes down slowly', A && [A.flight, A.fall]); check(A && A.thrown[0] > 3 && A.thrown[1] > .5, 'thrown, she comes down on her feet, and is none the worse', A && A.thrown);
const R = await S.visit({}, with_(F => {
  const set = SET, o = {}, fm = F.PG.make.farm, ride = (id, x, y) => { const b = set(id, x, y, { facing: 0, alone: true }); F.PG.ready('away'); F.put(x, y + 24, -1.57).tick(8); F.press('interact').tick(75); const next = F.prompt; F.press('interact'); const on = F.until(() => F.h.seated && !F.h.seating, 3); return { b, next, on }; };
  const c = ride('buttercup', 960, 1160), x0 = c.b.x; o.cow = [c.next, c.on]; F.go(-1, 0).tick(260).go(); o.went = x0 - c.b.x; const J = F.joint('hipC'); o.sat = J[2] - c.b.z; F.press('interact').tick(70); o.off = !F.h.seated; const p = ride('truffle', 780, 1236); o.pig = [p.next, p.on]; o.thrown = F.until(() => !F.h.seated, 9); return o;
}));
check(R && R.cow[0] === 'ride_on' && R.cow[1] >= 0 && R.went > 20 && R.sat > 18 && R.off, 'the cow carries him where the stick points, and lets him off', R); check(R && R.pig[1] >= 0 && R.thrown > 3 && R.thrown < 8, 'the pig does not: in a few seconds he is off again', R && R.thrown);

console.log('4. shy, and not');
const Y = await S.visit({}, with_(F => {
  const set = SET, fm = F.PG.make.farm, o = {}, near = (ready, id, trust, run) => { const b = set(id, 850, 1050, { trust, range: 'farm', alone: true }); F.PG.ready(ready); F.put(810, 1050, 0).tick(90); Object.assign(b, { x: 850, y: 1050, fright: 0, does: 'stand', left: 60 }); let least = 99, fled = 0; F.go(1, 0); if (!run) F.hold('walk'); for (let i = 0; i < (run ? 50 : 70); i++) { F.tick(1); least = Math.min(least, Math.hypot(b.x - F.h.x, b.y - F.h.y)); fled = Math.max(fled, b.x - 850); } F.go().hold('walk', false).tick(40); return [least, fled]; };
  o.sword = near('sword', 'pepper', 0); o.away = near('away', 'pepper', 0); o.friend = near('sword', 'pepper', 1); o.run = near('away', 'mabel', 0, true); o.sheep = near('sword', 'mabel', 0);
  { const b = set('nutmeg', 850, 1050, { alone: true }), c = set('captain', 800, 1070, { lead: null, trust: 0 }); F.PG.ready('sword'); F.put(832, 1050, 0).tick(6); b.x = 850; b.y = 1050; const s0 = F.PG.state(); F.press('attack').tick(30); o.cut = [b.fright, b.x, c.cross]; let hurt = 0; const w = F.watch(() => { if (F.h.stun > 0 || (F.h.action && /knock|hurt|flinch/.test(F.h.action.name || ''))) hurt++; }); F.tick(60 * 9); w(); o.cock = [c.pecks, c.cross]; o.whole = !!fm.herd.find(q => q === b) && b.onGround; }
  return o;
}));
check(Y && Y.sword[1] > 12 && Y.sheep[1] > 12, 'a hen and a sheep keep off his drawn sword', Y); check(Y && Y.away[0] < 14 && Y.friend[0] < 14, 'and let him near with it put away, or as a friend', Y); check(Y && Y.run[1] > 15, 'who runs at one frightens it', Y && Y.run);
check(Y && Y.cut[0] > 0 && Y.whole && Y.cut[2] > 5 && Y.cock[0] >= 1 && Y.cock[0] <= 3 && !(Y.cock[1] > 0), 'a cut near a hen only frightens her, and the cock is after him for it, three pecks at the most', Y && [Y.cut, Y.cock]);

console.log('5. fed');
const E5 = await S.visit({}, with_(F => {
  const fm = F.PG.make.farm, o = {}; F.PG.ready('oats'); F.put(812, 1062, 2.6).tick(20); F.press('attack'); o.lie = F.until(() => fm.feed.length > 0, 3); const n = fm.feed.reduce((s, f) => s + f.left, 0); F.tick(60 * 7); o.eaten = n - fm.feed.reduce((s, f) => s + f.left, 0); const b = fm.of.dot; Object.assign(b, { x: F.h.x + 34, y: F.h.y, fright: 0 }); F.press('attack').hold('attack'); o.down = F.until(() => F.act === 'coax', 2); const k = fm.fromHand; o.palm = F.until(() => fm.fromHand > k + 1, 9); F.hold('attack', false).tick(200); o.up = F.act;
  F.PG.ready('hoe'); F.put(800, 1128, 0).tick(20); let worm = 0; for (let i = 0; i < 6 && !worm; i++) { F.press('attack').tick(90); worm = fm.feed.some(f => f.kind === 'worm') ? 1 : 0; } o.worm = worm; o.hen = F.until(() => !fm.feed.some(f => f.kind === 'worm'), 14); return o;
}));
check(E5 && E5.lie >= 0 && E5.eaten >= 3, 'a handful of oats is eaten off the ground', E5); check(E5 && E5.down >= 0 && E5.palm > 0 && E5.up === '', 'and held out low, off his palm', E5); check(E5 && E5.worm && E5.hen > 0, 'the hoe turns up a worm, and a hen has it', E5);

const EG = await S.visit({}, with_(F => {
  const set = SET, fm = F.PG.make.farm, o = {}, b = set('nutmeg', 850, 1050, { alone: true, fed: 3 }); F.PG.ready('away'); F.put(820, 1056, 0).tick(10); o.laid = F.until(() => fm.eggs.length > 0, 8); b.x = 1000; b.y = 1200; b.lead = () => ({ to: null, say: {} }); const e = fm.eggs[0], n = fm.herd.length; F.walk(() => [e.x, e.y], () => F.prompt === 'egg', 4); F.press('interact'); o.has = F.until(() => F.h.holding === e, 3); F.tick(60 * 20); o.keeps = fm.herd.length === n; F.press('interact').tick(30); o.hatch = F.until(() => fm.hatched > 0, 20); o.said = F.words.slice(-1); const c = fm.herd[fm.herd.length - 1]; o.his = c.his; F.go(0, 1).tick(80).go().tick(90); o.near = Math.hypot(c.x - F.h.x, c.y - F.h.y); o.walked = F.h.y;
  Object.assign(b, { lead: null, fed: 3, x: F.h.x + 20, y: F.h.y, does: null }); F.until(() => fm.eggs.length > 0, 9); const q = fm.eggs[0]; F.walk(() => [q.x, q.y], () => F.prompt === 'egg', 4); F.press('interact'); F.until(() => F.h.holding === q, 3); F.tick(20).press('attack'); o.broke = F.until(() => fm.splats.length > 0, 3); o.eggs = fm.eggs.length; return o;
}));
check(EG && EG.laid > 2 && EG.has >= 0 && EG.keeps, 'a hen that has eaten well lays an egg, and in his hand it keeps', EG); check(EG && EG.hatch > 5 && EG.his && EG.near < 60, 'left on the grass beside him it hatches, and the chick goes after him', EG); check(EG && EG.broke >= 0 && EG.eggs === 0, 'thrown, it is broken', EG);

console.log('6. two minutes of their own');
const L = await S.visit({}, F => {
  const fm = F.PG.make.farm, seen = {}, out = [], map = F.PG.inYard.map; F.put(700, 1100, 0).tick(5); for (const b of fm.herd) seen[b.id] = new Set(); const rng = { farm: [715, 1000, 1045, 1275], yard: [730, 1005, 900, 1095], paddock: [896, 1088, 1040, 1248], sty: [732, 1200, 806, 1266], wall: [985, 945, 1040, 975] };
  for (let i = 0; i < 1200; i++) { F.tick(6); F.h.x = 700; F.h.y = 1100; for (const b of fm.herd) { if (b.does) seen[b.id].add(b.does); const q = rng[b.range]; if (q && (b.x < q[0] || b.x > q[2] || b.y < q[1] || b.y > q[3])) out.push(b.id + ' ' + Math.round(b.x) + ',' + Math.round(b.y)); if (b.range !== 'wall' && b.onGround && map.collide({ x: b.x, y: b.y, z: b.z, r: b.r * .5, h: b.h, step: 3 })) out.push(b.id + ' in something'); } }
  const D = fm.of.dot, far = ['chick1', 'chick2', 'chick3', 'chick4'].map(id => Math.hypot(fm.of[id].x - D.x, fm.of[id].y - D.y)); return { few: Object.entries(seen).filter(([id, s]) => s.size < 3).map(([id, s]) => id + ': ' + [...s].join()), out: [...new Set(out)].slice(0, 6), n: out.length, far };
});
check(L && !L.few.length, 'each has three things or more to do', L && L.few); check(L && L.n < 6, 'each keeps to its ground, and walks through nothing', L && L.out); check(L && L.far.every(d => d < 60), 'the chicks are about their mother', L && L.far);

console.log('7. they know him');
const K = await S.visit({}, with_(F => {
  const fm = F.PG.make.farm, c = fm.of.marmalade, h = fm.of.bramble, o = {}; F.PG.ready('away'); h.met = 1; F.put(985, 982, -.7).tick(5); o.cat = F.until(() => c.z < 1 && Math.hypot(c.x - F.h.x, c.y - F.h.y) < 24, 9);
  Object.assign(c, { x: c.home[0], y: c.home[1], z: 12, with: 0, calm: 0, leap: null }); F.put(985, 990, -1); let went = 0; for (let i = 0; i < 90; i++) { F.go(Math.sin(i / 5), i % 30 < 15 ? .4 : -.4).tick(1); if (c.z < 6) went++; } F.go(); o.ran = went; F.tick(60 * 3);
  F.put(fm.stick.x - 30, fm.stick.y + 8, 0); F.walk(() => [fm.stick.x, fm.stick.y], () => F.prompt === 'stick', 4); F.press('interact'); o.has = F.until(() => F.h.holding === fm.stick, 3); F.h.facing = 0; F.tick(20).press('attack'); o.flew = F.until(() => !F.h.holding, 2); o.back = F.until(() => fm.fetched > 0, 14); o.at = Math.hypot(fm.stick.x - F.h.x, fm.stick.y - F.h.y);
  F.tick(60); for (const id of ['buttercup', 'dot', 'truffle']) fm.of[id].trust = 1; F.put(860, 1080, 0).tick(20); F.h.play('beckon'); F.tick(60 * 8); o.came = ['buttercup', 'dot', 'truffle'].map(id => Math.hypot(fm.of[id].x - F.h.x, fm.of[id].y - F.h.y)); F.h.play('sitDown'); F.tick(60 * 6); o.lies = ['buttercup', 'dot', 'truffle'].filter(id => fm.of[id].P && fm.of[id].P.say.lie).length; return o;
}));
check(K && K.cat > 1 && K.cat < 8, 'the cat comes down to who stands still', K); check(K && K.ran < 20, 'and not to who goes to and fro before her', K && K.ran); check(K && K.has >= 0 && K.back > 0 && K.at < 40, 'the hound brings back the stick', K); check(K && K.came.every(d => d < 60), 'his friends come as he beckons', K && K.came); check(K && K.lies >= 2, 'and lie down by him on the grass', K && K.lies);

console.log('8. dusk');
const D8 = await S.visit({}, F => { const fm = F.PG.make.farm; F.PG.ready('lantern'); F.put(826, 1100, 1.57).tick(20); F.press('attack').tick(60 * 14); const asleep = fm.herd.filter(b => b.P && b.P.say.sleep).length, home = fm.herd.every(b => Math.hypot(b.x - (b.bed || b.home)[0], b.y - (b.bed || b.home)[1]) < 12), n = fm.herd.length; F.PG.ready('away'); let crows = 0; const w = F.watch(() => { if (fm.of.captain.does === 'crow') crows++; }); F.tick(60 * 5); w(); return { asleep, home, n, crows, up: fm.herd.filter(b => b.P && b.P.say.sleep).length, sky: F.PG.ground('fair').stand.sky.dusk }; });
check(D8 && D8.asleep >= D8.n - 1 && D8.home, 'under his lantern each goes home and sleeps', D8); check(D8 && D8.crows > 0 && D8.sky < .05 && D8.up < 5, 'and as it is light again the cock crows', D8);

console.log('9. the horse, and the street\'s dog');
const H = station('horse'), G = await H.visit({}, F => {
  const o = {}, R = () => F.PG.ground('range').rides.horse; F.PG.ground('range').put('horse', 1120, 846, 0); F.put(1118, 866, -1.57).tick(6); o.ask = F.prompt; F.press('interact'); o.on = F.until(() => F.h.seated && !F.h.seating, 3); F.go(1, 0).hold('walk').tick(40); o.walk = R().g; F.hold('walk', false).tick(45); o.canter = R().g; F.go().tick(90);
  F.PG.ground('range').put('horse', 1120, 846, 0); F.tick(5).go(1, 0).hold('sprint'); let high = 0, hips = 99; F.until(() => { const b = F.PG.make.farm && F.PG.ground('range').rides.horse; high = Math.max(high, F.h.z); return F.h.x > 1330; }, 6); o.gallop = high; o.said = F.words.slice(-2); F.go().hold('sprint', false).tick(80).press('interact').tick(80); o.off = !F.h.seated;
  F.PG.spot('horse'); F.tick(10); F.PG.ready('away'); const q = R(); F.put(q.x + 22 * Math.cos(q.a) - 14 * Math.sin(q.a), q.y + 22 * Math.sin(q.a) + 14 * Math.cos(q.a), q.a - 1.57).tick(30); o.neck = F.prompt; F.press('interact').tick(60); o.pet = F.act; return o;
});
check(G && G.ask === 'horse' && G.on >= 0 && G.walk === 'walk' && G.canter === 'canter' && G.off, 'he rides it at a walk and at a canter, and gets off', G); check(G && G.gallop > 8, 'at a gallop it takes a bale in its stride', G); check(G && G.neck === 'stroke' && G.pet === 'pet', 'at its neck he strokes it, and does not get on', G);
const ST = await station('lookback').visit({}, F => { const d = F.PG.make.dog, o = {}; F.PG.ready('away'); F.put(d.x + 26, d.y + 8, Math.PI).tick(5); d.trust = 1; F.tick(30); F.go(1, 0).hold('walk').tick(150).go().hold('walk', false).tick(90); o.d = Math.hypot(d.x - F.h.x, d.y - F.h.y); o.st = d.st; return o; });
check(ST && ST.d < 60, 'the street\'s dog, once it knows him, goes with him', ST);
await S.visit({}, with_(F => { const set = SET; set('daisy', 860, 1062); F.PG.ready('away'); F.put(838, 1070, 0).tick(8).press('interact').hold('interact').tick(50); F.shot('stroked', { w: 150, h: 110, scale: 4 }); }));
done();
