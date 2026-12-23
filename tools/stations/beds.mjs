// What grows at the farm (src/emberdeep/93-playground.js, THE GARDEN; the pouring and the sowing are the engine's, section 29): a can and a bag of seed, thirty-six beds, and birds. (That both are taken off their shelf and
// put back there by hand is racks.mjs's.) What it holds, a line a case, each on a page of its own:
//   1. the shelf's address and the beds', for the three heroes
//   2. at his own size, half and double: a throw sows the beds before him and none behind; the can poured over them as he walks the row, they are up at once, and in flower four seconds later
//   3. held, the can runs for nine seconds, and is empty: nothing more comes; at the trough the use button fills it, from three sides at three sizes, his hand with it down at the water
//   4. seed that lies dry brings the birds in a few seconds, and is gone when they have been at it; watered, or with him among them, they leave it be
//   5. what is planted beside the beds swells with its water, and seed thrown where no bed is lies there for the birds
//   6. all thirty-six at once: it is said, and there are butterflies; and at the reset point the plot is bare again
//   7. to be seen: the water begins at the spout as it is drawn, in the four views and whichever way he faces, wherever in the yard he tips the can, and how much is left shows over him; the birds sit on the shed's ridge in the
//      four views, seen from the south
// Usage: node tools/build.mjs, then node tools/stations/beds.mjs   (or node tools/stations-test.mjs beds). Pictures: check-output/stations/beds-sow.png, beds-pour.png, beds-flower.png
import { station, check, every, done } from './lib.mjs';

const S = station('beds'), K = station('garden');
console.log('1. their addresses'); await K.stands(); await S.stands();

console.log('2. sown, watered, in flower');
const W = await S.visits([1, .5, 2].map(size => [{ size }, (F, size) => {
  const go = n => { for (let i = 0; i < n; i++) F.game.advance(1 / 60); }, G = () => F.PG.ground('farm').beds, beds = G().beds; F.PG.ready('seedbag'); F.put(796, 1100, 0); go(30); F.press('attack'); let t = 0; while (t < 90 && !beds.some(b => b.seed)) { go(1); t++; } go(30);
  const sown = beds.filter(b => b.seed), behind = sown.filter(b => b.x < F.h.x - 2).length, row = sown.filter(b => b.r === 68).length; F.until(() => !F.act, 2); for (const b of beds) b.seed = b.seed || 1;
  F.PG.ready('can'); F.put(742, 1096, 0); go(20); F.hold('attack'); go(20); F.go(1, 0); let up = -1, flower = -1, at = {}; for (let i = 0; i < 480; i++) { if (F.h.x > 838) { F.go(); F.hold('attack', false); } go(1); beds.forEach((b, n) => { const q = at[n]; if (!q) { if (b.wet > .35) at[n] = { wet: i, row: b.r }; } else { if (b.grow > 0 && q.up === undefined) q.up = i; if (b.grow >= .75 && q.open === undefined) q.open = i; } }); }
  F.go().hold('attack', false); const A = Object.values(at); return { size, t: t / 60, n: sown.length, behind, row, wet: A.length, inRow: A.filter(a => a.row === 68).length, up: Math.max(...A.map(a => (a.up === undefined ? 999 : a.up - a.wet))), open: A.filter(a => a.open !== undefined).length, took: Math.max(...A.filter(a => a.open !== undefined).map(a => (a.open - a.up) / 60)) };
}, size]));
every(W, w => w && w.t < .7 && w.n >= 2 && !w.behind, 'a throw sows what lies before him, and nothing behind him');
every(W, w => w && w.inRow === 6 && w.up <= 2, 'poured on as he walks the row, all six of it are up at once'); every(W, w => w && w.open === w.wet && w.took > 2 && w.took < 4.5, 'and all he watered are in flower, about four seconds after');

console.log('3. empty, and filled');
const E = await S.visit({}, F => {
  const go = n => { for (let i = 0; i < n; i++) F.game.advance(1 / 60); }, G = () => F.PG.ground('farm').beds; F.PG.ready('can'); F.put(900, 1040, 0); go(20); F.fresh(); F.hold('attack'); let run = 0, t = 0; while (t < 1200 && G().water > 0) { go(1); t++; if (G().pouring) run++; } F.tick(20); const words = F.words.slice(), act = F.act; F.hold('attack', false); go(60); F.press('attack'); go(24); return { run: run / 60, act, said: words.includes(F.line('say.can_empty')), dry: !G().pouring, again: F.act };
});
check(E && E.run > 8.5 && E.run < 9.5 && E.said, 'nine seconds of water, and he is told it is out', E); check(E && E.dry && E.again === 'pour', 'tipped again, nothing comes', E);
const Fl = await station('trough').visits([1, .5, 2].map(size => [{ size }, F => ['n', 'nw', 'e'].map(from => {
  const go = n => { for (let i = 0; i < n; i++) F.game.advance(1 / 60); }, G = () => F.PG.ground('farm'), K = G().trough, a = { n: -Math.PI / 2, nw: -2.2, e: 0 }[from], can = F.PG.make.THINGS.can; F.PG.ready('can'); can.water = .1; F.put(K.x + Math.cos(a) * 60, K.y + Math.sin(a) * 52, a + Math.PI); go(12); let t = 0; F.go(-Math.cos(a), -Math.sin(a)); while (t < 180 && F.prompt !== 'fill') { go(1); t++; } F.go(); const prompt = F.prompt; F.press('interact');
  let hand = 99; t = 0; while (t < 200 && can.water < 1) { go(1); t++; if (F.h.does('pgFill') && F.h.does('pgFill').beat === 'under') hand = Math.min(hand, Math.abs(F.hand('R')[2] - K.top)); } go(40); return { from, prompt, secs: t / 60, water: can.water, hand, act: F.act };
})]));
every(Fl.flatMap(r => r || []), w => w.prompt === 'fill' && w.water === 1 && w.secs < 2.6 && w.hand < 9 && !w.act, 'at the trough the use button fills it, the can held down in the water');

console.log('4. the birds');
const B = await S.visits(['dry', 'wet', 'near'].map(how => [{}, (F, how) => {
  const go = n => { for (let i = 0; i < n; i++) F.game.advance(1 / 60); }, G = () => F.PG.ground('farm').beds, beds = G().beds; F.put(776, 1230, -Math.PI / 2); go(10); for (const b of beds) if (b.r === 71 && b.c < 51) { b.seed = 2; if (how === 'wet') b.wet = 1; } let down = -1, few = 9;
  for (let i = 0; i < 1500; i++) { go(1); if (how === 'near' && !i) F.put(792, 1144, 0); const n = G().birds.filter(b => /peck|hop/.test(b.st)).length; if (n && down < 0) down = i / 60; } return { how, down, left: beds.filter(b => b.seed).length, open: beds.filter(b => b.grow >= 1).length, pecks: G().pecks };
}, how]));
check(B[0] && B[0].down > 5 && B[0].down < 9 && !B[0].left && B[0].pecks >= 9, 'dry seed brings them down in a few seconds, and they leave none', B[0]); check(B[1] && B[1].down < 0 && B[1].open === 3, 'watered seed is none of theirs', B[1]); check(B[2] && B[2].left === 3, 'nor is what he stands over', B[2]);

console.log('5. beside the beds');
const N = await S.visit({}, F => { const go = n => { for (let i = 0; i < n; i++) F.game.advance(1 / 60); }, G = () => F.PG.ground('farm').beds; F.PG.ready('can'); F.put(732, 1112, 0); go(20); F.hold('attack'); go(200); F.hold('attack', false); go(90); const swell = G().crops.filter(c => c.wet >= 1).length; F.PG.ready('seedbag'); F.put(1000, 1030, Math.PI); go(30); F.press('attack'); go(60); const lie = G().crumbs; F.put(900, 960, 0); go(900); return { swell, lie, left: G().crumbs, sown: G().beds.filter(b => b.seed).length }; });
check(N && N.swell >= 1, 'what is planted there swells with its water', N); check(N && N.lie >= 3 && N.left < N.lie && !N.sown, 'seed on the grass lies there till the birds have it', N);

console.log('6. all of them');
const A = await S.visit({}, F => { const go = n => { for (let i = 0; i < n; i++) F.game.advance(1 / 60); }, G = () => F.PG.ground('farm').beds; go(20); F.fresh(); for (const b of G().beds) { b.seed = 1 + (b.c * 2 + b.r) % 5; b.wet = 1; } for (let i = 0; i < 300; i++) F.tick(1); const said = F.words.includes(F.line('say.all_in_flower')), open = G().beds.filter(b => b.grow >= 1).length; go(200); const flies = G().butterflies; F.shot('flower', { w: 340, h: 220 }); F.spot('beds'); go(10); return { said, open, flies, left: G().beds.filter(b => b.seed || b.grow).length }; });
check(A && A.open === 36 && A.said && A.flies === 5, 'the whole plot in flower is told, and butterflies come', A); check(A && !A.left, 'and at the reset point it is bare again', A);

console.log('7. to be seen');
const V7 = (await S.visits(['iso', 'threequarter', 'topdown', 'brawler'].map(view => [{ view }, (F, view) => {
  const L = F.E.px, line = L.line, rect = L.rect, out = [], P = F.PG; let ends = [], gauge = 0; L.line = function (g, x0, y0, x1, y1, c) { if (c === '#7cc4f0' || c === '#e8f8ff') ends.push([x0, y0]); return line.apply(this, arguments); }; L.rect = function (g, x, y, w, h, c) { if (c === '#58b4f0') gauge++; return rect.apply(this, arguments); };
  for (const [n, x, y, z] of [['the plot', 800, 1100, 0], ['the shelf', 942, 1024, 0], ['the fair', 1216, 1112, 0], ['the stage', 1200, 1016, 12]]) for (const a of [0, Math.PI / 2, 3.9]) {
    P.ready('can'); P.make.THINGS.can.water = 1; F.put(x, y, a, z).tick(20); F.hold('attack').tick(44); let near = 99, all = 0; gauge = 0; for (let i = 0; i < 16; i++) { ends = []; F.tick(1); const s = F.rig.heldAt('spout'), q = s && P.ground('farm').beds.pouring ? F.px(s, F.h) : null; if (!q || !ends.length) continue; all++; near = Math.min(near, ...ends.map(e => Math.hypot(e[0] - q[0], e[1] - q[1]))); }
    F.hold('attack', false).tick(70); out.push({ view, at: n, a, near, all, gauge }); }
  L.line = line; L.rect = rect; return out; }]))).flatMap(r => r || []);
every(V7, w => w.all >= 14 && w.near < 2.5, 'the water runs, and from the spout'); every(V7, w => w.gauge > 0, 'and how much is left is over him');
const R7 = await S.visits(['iso', 'threequarter', 'topdown', 'brawler'].map(view => [{ view }, (F, view) => {
  F.put(789, 1022, -Math.PI / 2).tick(60); const b = F.game.screen.buf, d = b.getContext('2d').getImageData(0, 0, b.width, b.height).data, B = F.PG.ground('farm').beds.birds.filter(q => q.st === 'sit'), seen = B.filter(q => { const [x, y] = F.px([q.x, q.y, 0]); let n = 0; for (let Y = 0; Y < b.height; Y++) for (let X = Math.max(0, Math.round(x) - 7); X < Math.min(b.width, x + 8); X++) { const i = (Y * b.width + X) * 4; if (Y < y && d[i + 2] > d[i] + 45 && d[i + 2] > d[i + 1] + 18) n++; } return n >= 8; }).length; return { view, sit: B.length, seen };   // (blue, over the place it sits above: nothing else is, there)
}, view]));
every(R7, r => r && r.sit === 5 && r.seen >= 4, 'the birds are seen on the ridge');
await S.visit({}, F => { F.PG.ready('seedbag'); F.put(790, 1104, .3).tick(40); F.hold('attack').strip('sow', 1.1, { n: 8, w: 110, h: 90 }); F.hold('attack', false).tick(90); F.PG.ready('can'); F.put(770, 1100, .3).tick(30); F.hold('attack').tick(30).go(1, .1).strip('pour', 2.4, { n: 8, w: 110, h: 90 }); F.go().hold('attack', false); });
done();
