// The farm's beasts (src/emberdeep/93-playground.js: THE BEASTS), the street's dog and the horse of the range: each a figure of the engine's with a mind of its own. What it holds, a line a case, each on a page of its own:
//   1. its address, for the three heroes: his reset point, its sign, its how-to
//   2. stroked: walked up to from three sides at three sizes, the use key on the first frame its prompt shows: his palm lies on its coat, a tap is two strokes, three strokes make a friend; and by Codex and by Dan; a low one that looks along the view is not hidden behind him
//   3. pressed again while he strokes it: a hen on his arm (and set down, and thrown, on her feet), the cow and the pig sat on, the hound rolled over; with a hen on it he comes down slowly from a jump
//   4. shy: a hen and a sheep keep off a drawn sword and off who sprints at them, and not off who has put it away and comes at his plain pace, the stick all the way over: he strokes them by a press a quarter of a second after the prompt shows, as a person's hand
//      is; a friend minds neither. A cut frightens, and nobody is hurt; the cock comes for who made a hen cry
//   5. fed: a handful of oats is run for and eaten, so is what lies on his palm; an apple is given; a worm is dug up for the hens
//      a hen that has eaten well lays an egg: he takes it up; left by him it hatches, and the chick follows him; thrown it is broken
//   6. they live: over two minutes with nobody by, each does three things or more, keeps to its ground, and none walks through a fence; the chicks stay by their mother
//   7. they know him: the cat comes to who stands still, and not to who goes to her; the hound brings back the stick; those who know him come to a beckon, and lie down by him on the grass
//      with the stick in the paddock, and on the kennel's roof, he has it too; and he goes with him into the paddock and out
//   8. at dusk (the fair's lantern) each goes home and sleeps, and the cock crows as it is light
//   9. the horse: at a walk, a canter and a gallop, over a bale at a gallop, stroked at its neck and not mounted from there; the street's dog, stroked, goes with him
//  10. away from the farm: a hen carried to the works, the cow ridden there and the hound who came along are drawn, move and have their prompt; and left there they are at home again
//  11. fences: nobody is pushed through one, or into the wall; whoever is outside the paddock is soon in it, from every side; no stroke is offered across it, and one that stands with its head in a corner comes out to him
//  12. from above, what he has on his arm is at his arm
// Usage: node tools/build.mjs, then node tools/stations/beasts.mjs   (or node tools/stations-test.mjs beasts)
import { station, check, every, done } from './lib.mjs';

const S = station('beasts');
/** in the page: one of the farm's put somewhere at rest, for so long, and with o.alone all the others out of the way */
const SET = `(id, x, y, o = {}) => { if (o.alone) for (const q of F.PG.make.farm.herd) if (q.id !== id) Object.assign(q, { x: 1010, y: 1236, z: 0, does: 'stand', left: 60, met: 1, fright: 0, leap: null, lead: () => ({ to: null, say: {} }) }); return Object.assign(F.PG.make.farm.of[id], { x, y, z: 0, vx: 0, vy: 0, v: 0, does: 'stand', left: 60, fright: 0, met: 1, goes: false, wary: 0, lead: null }, o); }`;
const with_ = (fn, what) => new Function('return ' + String(fn).replace('SET', SET).replace('WHAT', JSON.stringify(what)))();

console.log('1. its address'); await S.stands();

console.log('2. stroked');
const W = await S.walkUps({ to: with_(F => { const set = SET, b = set('nutmeg', 826, 1052, { facing: .6, alone: true }); Object.assign(F.PG.make.farm.stick, { x: 700, y: 1010 }); F.PG.ready('away'); return [b.x, b.y]; }), from: ['e', 's', 'sw'], far: 40, prompt: 'stroke' }, F => {
  const fm = F.PG.make.farm, n = fm.strokes; F.until(() => fm.strokes > n, 3); const A = F.h.action, b = A && A.other, C = b && b.rig.stroke(F.h, .5, A.tall), d = b ? Math.min(...['L', 'R'].map(k => F.off(F.hand(k), C))) : 99; const over = F.until(() => !F.act, 4); return { who: b && b.id, d, over, strokes: fm.strokes - n, trust: b ? b.trust : 0 };
});
every(W, w => w.prompt >= 0 && w.who === 'nutmeg' && w.strokes === 2 && w.over > 0 && w.trust > .6 && w.trust < 1, 'he goes to its side, strokes it twice, and is up again');
every(W, w => w.d < 9 * Math.max(1, w.size), 'his hand is at its back');
const F3 = await S.visit({}, with_(F => { const set = SET, b = set('daisy', 950, 1190, { alone: true }); F.PG.ready('away'); F.put(930, 1200, 0).tick(10); F.press('interact').hold('interact'); const t = F.until(() => b.trust >= 1, 6); F.hold('interact', false).tick(60); return { t, said: F.words.slice(-2), hearts: F.PG.ground('beasts').hearts }; }));
check(F3 && F3.t > 1 && F3.t < 5 && F3.said.some(w => /DAISY/.test(w)), 'held, the button goes on, and at the third stroke it is his friend and named', F3);
const FK = await S.visits(['iso', 'topdown'].map(view => [{ view }, with_(F => {   // (it looks at the eye or away from it, and he comes from the eye's side: how far he is then between the two, as he strokes)
  const set = SET, out = []; F.PG.ready('away'); Object.assign(F.PG.make.farm.stick, { x: 700, y: 1010 }); const v = F.game.view, l = Math.hypot(v.fx, v.fy), eye = Math.atan2(v.fy, v.fx);
  for (const id of ['nutmeg', 'button', 'daisy', 'bramble']) for (const f of [0, .3, Math.PI, -2.8]) { const b = set(id, 850, 1160, { alone: true, facing: eye + f, trust: 0, lead: () => ({ to: null, say: {} }) }); b.rig.snap({ x: 850, y: 1160, z: 0, facing: eye + f }); F.put(850 + Math.cos(eye + .4) * 24, 1160 + Math.sin(eye + .4) * 24, eye + .4 + Math.PI).tick(8); F.press('interact'); const n = F.PG.make.farm.strokes; F.until(() => F.PG.make.farm.strokes > n, 3); out.push([id, f, F.act, ((F.h.x - b.x) * v.fx + (F.h.y - b.y) * v.fy) / l]); F.go(1, 0).tick(30).go(); F.until(() => !F.act, 4); F.tick(20); } return out;
})]));
check(FK.every(q => q && q.every(w => w[2] === 'pet' && w[3] < 1)), 'a low one that looks at the eye, or away from it, is not hidden behind him as he strokes it', FK.flat().filter(w => w && !(w[2] === 'pet' && w[3] < 1)));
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
  const set = SET, fm = F.PG.make.farm, o = {}, near = (ready, id, trust, run) => { const b = set(id, 850, 1050, { trust, range: 'farm', alone: true }); F.PG.ready(ready); F.put(810, 1050, 0).tick(90); Object.assign(b, { x: 850, y: 1050, fright: 0, does: 'stand', left: 60 }); let least = 99, fled = 0; F.go(1, 0); if (!run) F.hold('walk'); if (run) F.hold('sprint'); for (let i = 0; i < (run ? 50 : 70); i++) { F.tick(1); least = Math.min(least, Math.hypot(b.x - F.h.x, b.y - F.h.y)); fled = Math.max(fled, b.x - 850); } F.go().hold('walk', false).hold('sprint', false).tick(40); return [least, fled]; };
  o.sword = near('sword', 'pepper', 0); o.away = near('away', 'pepper', 0); o.friend = near('sword', 'pepper', 1); o.run = near('away', 'mabel', 0, true); o.sheep = near('sword', 'mabel', 0);
  { const b = set('nutmeg', 850, 1050, { alone: true }), c = set('captain', 800, 1070, { lead: null, trust: 0 }); F.PG.ready('sword'); F.put(832, 1050, 0).tick(6); b.x = 850; b.y = 1050; const s0 = F.PG.state(); F.press('attack').tick(30); o.cut = [b.fright, b.x, c.cross]; let hurt = 0; const w = F.watch(() => { if (F.h.stun > 0 || (F.h.action && /knock|hurt|flinch/.test(F.h.action.name || ''))) hurt++; }); F.tick(60 * 9); w(); o.cock = [c.pecks, c.cross]; o.whole = !!fm.herd.find(q => q === b) && b.onGround; }
  return o;
}));
check(Y && Y.sword[1] > 12 && Y.sheep[1] > 12, 'a hen and a sheep keep off his drawn sword', Y); check(Y && Y.away[0] < 14 && Y.friend[0] < 14, 'and let him near with it put away, or as a friend', Y); check(Y && Y.run[1] > 15, 'who sprints at one frightens it', Y && Y.run);
check(Y && Y.cut[0] > 0 && Y.whole && Y.cut[2] > 5 && Y.cock[0] >= 1 && Y.cock[0] <= 3 && !(Y.cock[1] > 0), 'a cut near a hen only frightens her, and the cock is after him for it, three pecks at the most', Y && [Y.cut, Y.cock]);

const PACE = await S.visit({}, with_(F => {   // (his fingers are still on the keys for a quarter of a second after the prompt is there)
  const set = SET, fm = F.PG.make.farm, o = {}; for (const [id, x, y, hx, hy] of [['nutmeg', 850, 1055, 800, 1090], ['chick1', 850, 1055, 800, 1090], ['daisy', 960, 1190, 925, 1130], ['fern', 960, 1190, 925, 1130], ['clover', 960, 1190, 925, 1130]]) { const b = set(id, x, y, { alone: true, trust: 0, of: null }); F.PG.ready('away'); F.go().put(hx, hy, 0).tick(10); Object.assign(b, { x, y, fright: 0, does: 'stand', left: 60 }); let was = 0; const t = F.walk(() => [b.x, b.y], () => { was = F.prompt === 'stroke' ? was + 1 : 0; return was >= 15; }, 4, true), v = Math.hypot(F.h.vx, F.h.vy); F.press('interact').go(); o[id] = [t, v, F.until(() => F.act === 'pet', 2), b.fright]; F.go(0, 1).tick(60).go().tick(30); } return o;
}));
check(PACE && Object.values(PACE).every(q => q[0] >= 0 && q[2] >= 0 && !(q[3] > 0)), 'at his plain pace, pressed a quarter of a second after the prompt, he strokes a hen, a chick, a sheep and the calf', PACE);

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
  const fm = F.PG.make.farm, seen = {}, out = [], map = F.PG.inYard.map; F.put(700, 1100, 0).tick(5); for (const b of fm.herd) seen[b.id] = new Set(); const rng = { farm: [715, 1000, 1045, 1275], yard: [730, 994, 900, 1095] /* (round the back of the kennel too) */, paddock: [896, 1088, 1040, 1248], sty: [732, 1200, 806, 1266], wall: [985, 945, 1040, 975] };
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

const FT = await S.visit({}, with_(F => {
  const set = SET, fm = F.PG.make.farm, b = set('bramble', 860, 1195, { alone: true, trust: .5, greet: 0 }), S = fm.stick, o = {}; F.PG.ready('away'); const lie = (x, y, z, hx, hy, bx, by) => { Object.assign(b, { x: bx, y: by, held: 0 }); F.put(hx, hy, 0).tick(3); Object.assign(S, { x, y, z, vx: 0, vy: 0, vz: 0, heldBy: null, thrown: null, mouth: null, mine: false, flew: true, onGround: true, lay: 0 }); const n = fm.fetched; return F.until(() => fm.fetched > n, 14); };
  o.pen = lie(918, 1196, 0, 846, 1190, 860, 1195); o.roof = lie(882, 1021, 17, 830, 1060, 846, 1052); o.back = lie(850, 1190, 0, 930, 1200, 862, 1190);   // (the stick in the paddock, he outside; on the kennel; outside, he in the paddock)
  Object.assign(S, { x: 700, y: 1100, z: 0, mine: false, flew: false }); Object.assign(b, { x: 850, y: 1168, trust: 1, goes: true }); F.put(870, 1168, 0).tick(20); F.go(1, 0).tick(60).go().tick(90); o.in = [b.x > 900, Math.hypot(b.x - F.h.x, b.y - F.h.y)]; F.go(-1, 0).tick(110).go().tick(90); o.out = [b.x < 890, Math.hypot(b.x - F.h.x, b.y - F.h.y)]; return o;
}));
check(FT && FT.pen >= 0 && FT.back >= 0 && FT.roof >= 0, 'the stick is brought out of the paddock and into it, and down off the kennel\'s roof', FT); check(FT && FT.in[0] && FT.in[1] < 50 && FT.out[0] && FT.out[1] < 50, 'and as his friend the hound goes with him into the paddock and out', FT);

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

console.log('10. away from the farm');
const AW = await S.visits([['dot', 'hen'], ['buttercup', 'cow'], ['bramble', 'hound']].map(([id, what]) => [{}, with_(F => {
  const [id, what] = WHAT, set = SET, fm = F.PG.make.farm, b = set(id, 850, 1160, { alone: true, trust: what === 'hound' ? 1 : 0, goes: true, greet: 0 }), o = {}; F.PG.ready('away'); let drawn = 0; const act = b.rig.actor; b.rig.actor = function (...a) { drawn++; return act.apply(this, a); }; const seen = n => { drawn = 0; F.tick(n, true); return drawn; };
  const to = pts => { for (const [x, y] of pts) { let k = 0; while (Math.hypot(x - F.h.x, y - F.h.y) > 14 && k++ < 1200) F.go(x - F.h.x, y - F.h.y).tick(1); } F.go(); }; if (what === 'hound') F.put(836, 1168, 0).tick(30); else { F.put(what === 'hen' ? 836 : 850, what === 'hen' ? 1168 : 1184, what === 'hen' ? 0 : -1.57).tick(8); F.press('interact').tick(75).press('interact'); F.until(() => F.h.holding === b || (F.h.seated && !F.h.seating), 4); }
  if (what === 'cow') F.hold('sprint'); to([[700, 1150], [688, 1290], [688, 1500], [688, 1636], [384, 1640], [384, 1740]]); F.hold('sprint', false); o.there = seen(20); if (what !== 'hound') F.press('interact').tick(80); o.stands = seen(30); const h0 = JSON.stringify(b.rig.head()); F.tick(150); o.moves = JSON.stringify(b.rig.head()) !== h0; o.d = Math.hypot(b.x - F.h.x, b.y - F.h.y); F.walk(() => [b.x, b.y], () => F.prompt === 'stroke', 5); o.prompt = F.prompt;
  F.PG.spot('farm'); const on = () => b.x > 720 && b.x < 1040 && b.y > 992 && b.y < 1264; o.off = !on(); o.home = F.until(on, 40); return o;
}, [id, what])]));
AW.forEach((q, i) => check(q && q.there >= 18 && q.stands >= 28 && q.moves && q.d < 60 && q.prompt === 'stroke' && q.off && q.home >= 0, `${['the hen on his arm', 'the cow he rides', 'the hound at his heel'][i]} is seen at the works as she goes and stands, moves, may be stroked, and comes home after him`, q));

const TH = await S.visit({}, with_(F => {   // (what else he carries off: is it drawn in his hand there, and where he puts it down)
  const set = SET, fm = F.PG.make.farm, o = {}, r = F.game.r, shape = r.shape; let want = '', seen = 0; r.shape = function (n, x, y, ...a) { if (n === want && Math.hypot(x - F.h.x, y - F.h.y) < 26) seen++; return shape.call(this, n, x, y, ...a); };
  const far = (n, q) => { if (F.h.holding !== q) return 'not in his hand'; F.put(384, 1740, 1).tick(20); want = n; seen = 0; F.tick(20, true); const inHand = seen; F.press('interact').tick(30); seen = 0; F.tick(20, true); return [inHand, F.h.holding ? 'held' : seen]; }, takes = (q, id) => { F.put(q.x - 16, q.y + 6, 0).tick(3); F.walk(() => [q.x, q.y], () => F.prompt === id, 3); F.press('interact'); F.until(() => F.h.holding === q, 2); return q; };
  const b = set('nutmeg', 850, 1050, { alone: true, fed: 3 }); F.PG.ready('away'); F.put(820, 1056, 0).tick(10); F.until(() => fm.eggs.length > 0, 9); Object.assign(b, { x: 1000, y: 1200, lead: () => ({ to: null, say: {} }) }); o.egg = far('pgEgg', takes(fm.eggs[0], 'egg'));
  o.stick = far('pgStick', takes(fm.stick, 'stick')); F.put(1004, 1030, -1.4).tick(16); F.walk(() => [1010, 1000], () => F.prompt === 'shake', 3); F.press('interact'); F.until(() => F.act === 'shakeIt', 2); F.until(() => !F.act, 4); F.tick(60); o.apple = far('pgApple', takes(fm.apples[0], 'apple')); return o;
}));
check(TH && ['egg', 'stick', 'apple'].every(k => TH[k][0] >= 18 && TH[k][1] >= 18), 'an egg, the stick and an apple are seen in his hand there, and where he lays them down', TH);

console.log('11. fences');
const FE = await S.visit({}, with_(F => {
  const set = SET, fm = F.PG.make.farm, out = [], o = {}, inP = b => b.x > 896 && b.x < 1040 && b.y > 1088 && b.y < 1248; F.PG.ready('away'); const gap = b => b.x < 900 && Math.abs(b.y - 1168) < 17;   // (by its own gap it may go out)
  for (const [id, x, y, dx, dy] of [['daisy', 906, 1204, -1, 0], ['daisy', 960, 1238, 0, 1], ['mabel', 1032, 1190, 1, 0], ['button', 902, 1204, -1, 0], ['clover', 960, 1096, 0, -1], ['fern', 904, 1240, -1, 1]]) for (const run of [false, true]) { const b = set(id, x, y, { alone: true, trust: .4 }); F.go().put(x - dx * 24, y - dy * 24, Math.atan2(dy, dx)).tick(2); Object.assign(b, { x, y, fright: 0 }); F.hold('walk', !run); let far = 0, was = [b.x, b.y]; for (let i = 0; i < 150; i++) { F.go(b.x - F.h.x || dx, b.y - F.h.y || dy).tick(1); far = Math.max(far, Math.hypot(b.x - was[0], b.y - was[1])); was = [b.x, b.y]; if (!inP(b)) { if (!gap(b)) out.push([id, x, y, run ? 'at a run' : 'at a walk', i / 60, b.x, b.y]); break; } } if (far > 4) out.push([id, 'leapt', far]); F.go().hold('walk', false); }
  o.out = out; o.home = []; F.put(700, 1010, 0); for (const [id, x, y] of [['buttercup', 880, 1210], ['clover', 850, 1200], ['daisy', 889, 1200], ['mabel', 960, 1258], ['fern', 1054, 1170], ['button', 1000, 1076]]) { const b = set(id, x, y, { alone: true, does: null, left: 0 }); o.home.push([id, F.until(() => inP(b), 16)]); }
  const no = []; for (const [id, bx, by_, hx, hy] of [['daisy', 912, 1204, 886, 1204], ['button', 910, 1212, 886, 1212], ['dot', 960, 1078, 960, 1100]]) { const b = set(id, bx, by_, { alone: true, lead: () => ({ to: null, say: {} }) }); F.put(hx, hy, Math.atan2(by_ - hy, bx - hx)).tick(12); no.push(F.prompt); } o.no = no;
  const c = set('daisy', 903, 1095, { alone: true, facing: -2.356 }); c.rig.snap({ x: 903, y: 1095, z: 0, facing: -2.356 }); F.put(916, 1108, -2.356).tick(3); o.corner = [F.prompt, F.until(() => F.prompt === 'stroke', 2)]; F.press('interact'); o.corner.push(F.until(() => F.act === 'pet', 2)); return o;
}));
check(FE && !FE.out.length, 'pushed at a walk and at a run, none goes through the fence', FE && FE.out); check(FE && FE.home.every(q => q[1] >= 0), 'whoever is outside the paddock is in it again in sixteen seconds, from every side', FE && FE.home); check(FE && FE.no.every(q => q !== 'stroke'), 'across the fence no stroke is offered', FE && FE.no); check(FE && FE.corner[0] !== 'stroke' && FE.corner[1] >= 0 && FE.corner[2] >= 0, 'one with its head in the corner comes out to him, and is stroked', FE && FE.corner);

console.log('12. on his arm, from above');
const AB = await S.visits(['iso', 'topdown'].map(view => [{ view }, with_(F => { const set = SET, b = set('button', 850, 1062, { alone: true }); F.PG.ready('away'); F.put(832, 1068, 0).tick(8); F.press('interact').tick(75).press('interact'); F.until(() => F.h.holding === b, 3); F.go(0, 1).tick(20).go().tick(20); let z = null; const act = b.rig.actor; b.rig.actor = function (...a) { z = this.z; return act.apply(this, a); }; F.tick(2); F.shot('arm-' + F.game.view.id, { w: 80, h: 80, scale: 4 }); return { drawn: z - F.h.z, its: b.z - F.h.z, after: b.rig.z - F.h.z }; })]));
check(AB[0] && AB[1] && Math.abs(AB[0].drawn - AB[0].its) < .5 && AB[1].drawn > AB[1].its * 1.3 && Math.abs(AB[1].after - AB[1].its) < .5, 'the lamb is drawn at his arm in both views, taller over the ground where he is', AB);
await S.visit({}, with_(F => { const set = SET; set('daisy', 860, 1062); F.PG.ready('away'); F.put(838, 1070, 0).tick(8).press('interact').hold('interact').tick(50); F.shot('stroked', { w: 150, h: 110, scale: 4 }); }));
done();
