// The company (src/emberdeep/93-playground.js, THE COMPANY: stations hurt_road, two_mugs, lost_child, greet, leg_up, throw_on, fallen; the pairs, the carries and the leading are the engine's section 36, held by
// tools/moves/friends.mjs). What it holds, a line a case, each on a page of its own:
//   1. the addresses, for the three heroes
//   2. the hurt traveller, walked up to from every side at three sizes: a tap of the use button is a hand up, and he stands and limps; from his feet or his head the button held has him over a shoulder, from his side in both arms, and
//      once he is up on his back
//   3. carried home: a slime comes at them on the road, and over a shoulder the arm that is free cuts it down; in at the back, the door opens for them, and he is laid in the bed and sleeps, whichever way he was brought
//   4. set down on the way he lies, or stands, where he was set down, and can be taken again; Codex and Dan are offered nothing
//   5. the lost child: her hand is taken, she comes along at his side, a jump lets go of her and she waits; brought in sight of the villager she runs into his arms
//   6. the wheel of gestures has a page for two beside somebody and not elsewhere; a five, a hug and a handshake with the villager bring the two together, and he is at his place again after; two mugs at the counter
//   7. the rocks: a leg up at three sizes, a hand down to the lad, and he is thrown over the gap, winds the bridge down, and the hero walks over it; when he has gone it is up again. No jump of his gets him up there, or over
//   8. out of hearts he is down on his elbows and crawls by the stick, the lad comes running and pulls him up, whole; a jump press gets him up by himself; far from the rocks, at the slimes, the lad comes from out of the picture
// Usage: node tools/build.mjs, then node tools/stations/friends.mjs   (or node tools/stations-test.mjs friends). Pictures: check-output/stations/hurt_road-shoulder.png, leg_up-up.png, throw_on-over.png, fallen-hand.png
import { station, check, every, note, done } from './lib.mjs';

const ID = ['hurt_road', 'two_mugs', 'lost_child', 'greet', 'leg_up', 'throw_on', 'fallen'], S = Object.fromEntries(ID.map(id => [id, station(id)]));
console.log('1. their addresses'); for (const id of ID) await S[id].stands(id === 'hurt_road' ? undefined : ['wanderer']);

console.log('2. the hurt traveller');
const T = `F => F.PG.ground('company').hurt_road`, WHERE = F => { const q = F.PG.ground('company').hurt_road; return [q.x, q.y]; }, ASKS = ['traveller.shoulder', 'traveller.arms'];
const H = await S.hurt_road.walkUps({ to: WHERE, from: ['e', 'se', 'ne', 's', 'n', 'w'], far: 70, prompt: ASKS }, F => { const q = () => F.PG.ground('company').hurt_road, up = F.until(() => q().st === 'up', 4); F.tick(20); return { up, then: F.prompt, said: F.words }; });
every(H, w => w.prompt >= 0 && w.up > 0 && w.then === 'traveller.back', 'a tap is a hand up, from every side, and then he would be taken on the back');
const C = (await S.hurt_road.visits([1, .5, 2].flatMap(size => [['his feet', 34, 0, 'shoulder'], ['his head', -29, 0, 'shoulder'], ['his side', 0, 30, 'arms'], ['up on his feet', 34, 0, 'back']].map(q => [{ size, into: .5 }, (F, [q, size]) => {
  const [from, dx, dy, how] = q, t = () => F.PG.ground('company').hurt_road, p = t(), R = { size, from, how }; F.put(p.x + dx, p.y + dy, Math.atan2(-dy, -dx)).tick(20); if (how === 'back') { F.press('interact'); F.until(() => t().st === 'up', 4); F.tick(20); }
  R.asked = F.prompt; F.hold('interact'); F.tick(30); F.hold('interact', false); R.has = F.until(() => t().how, 4); R.is = t().how; const x = F.h.x; F.go(-1, 0); F.tick(60); R.v = Math.hypot(F.h.vx, F.h.vy); F.go(); R.gone = x - F.h.x; F.tick(6); R.off = Math.hypot(t().x - F.h.x, t().y - F.h.y); return R; }, [q, size]]))));
every(C, r => r && r.has >= 0 && r.is === r.how, 'held, it takes him up: from his feet or his head over a shoulder, from his side in both arms, on his feet onto the back'); every(C, r => r && r.gone > 30 && r.off < 16 * Math.max(1, r.size), 'and he walks off with him');
note(`at ${C.filter(r => r && r.size === 1).map(r => `${r.how} ${Math.round(r.v)}`).join(', ')} a second`);

console.log('3. home');
const HOME = (F, [how, cut]) => {
  const t = () => F.PG.ground('company').hurt_road, p = t(), R = { how, slime: false, n: 0 }; F.put(p.x + (how === 'arms' ? 0 : 34), p.y + (how === 'arms' ? 30 : 0), how === 'arms' ? -Math.PI / 2 : Math.PI).tick(20); if (how === 'back') { F.press('interact'); F.until(() => t().st === 'up', 4); F.tick(20); } F.hold('interact'); F.tick(30); F.hold('interact', false); F.until(() => t().how, 4);
  const W = [[400, 928], [330, 928], [284, 950], [272, 985], [262, 1030], [276, 1066], [334, 1064], [380, 1050], how === 'arms' ? [486, 1012] : [512, 1036]]; let k = 0, i = 0;
  F.until(() => { const h = F.h, s = t().slime; R.slime = R.slime || s.on; if (cut && s.on && !(s.dead > 0) && Math.hypot(s.x - h.x, s.y - h.y) < 27 && i++ % 20 === 0) { F.press('attack'); R.n++; } const [x, y] = W[k], d = Math.hypot(x - h.x, y - h.y); if (d < 7) k++; if (k >= W.length) return true; F.go((x - h.x) / (d || 1), (y - h.y) / (d || 1)); return false; }, 30);
  F.go().tick(8); R.k = k; R.held = t().how; R.asked = F.prompt; R.cuts = t().slime.cuts; F.press('interact'); R.bed = F.until(() => t().st === 'asleep', 6); R.saved = t().saved; R.free = !F.h.holding; return R; };
const B = await S.hurt_road.visits([['shoulder', true], ['arms', false], ['back', false]].map(q => [{ into: .5 }, HOME, q]));
every(B, r => r && r.held === r.how && r.asked === 'lay_in_bed' && r.bed >= 0 && r.saved === 1 && r.free, 'in at the back way and through the door to the bed, and he is laid in it and asleep');
check(B[0] && B[0].slime && B[0].cuts === 1, 'on the road a slime comes at them, and with the arm that is free he cuts it down', B[0]);

console.log('4. set down, and who has no hands');
const D = await S.hurt_road.visits([['shoulder', 'lies'], ['back', 'up']].map(q => [{ into: .5 }, (F, [how, st]) => { const t = () => F.PG.ground('company').hurt_road, p = t(); F.put(p.x + 34, p.y, Math.PI).tick(20); if (how === 'back') { F.press('interact'); F.until(() => t().st === 'up', 4); F.tick(20); } const take = () => { F.hold('interact'); F.tick(30); F.hold('interact', false); return F.until(() => t().how, 4); };
  take(); F.go(1, 0).tick(50).go().tick(10); const asked = F.prompt; F.press('interact'); const down = F.until(() => t().st === st, 4); F.tick(30); const near = Math.hypot(t().x - F.h.x, t().y - F.h.y); F.put(t().x + 28, t().y, Math.PI).tick(16); const again = take(); return { how, asked, down, near, again }; }, q]));
every(D, r => r && r.asked === 'set_him_down' && r.down >= 0 && r.near < 44 && r.again >= 0, 'set down on the way he lies, or stands, where that was, and is taken up again');
const N = await S.hurt_road.visits(['codex', 'dan'].map(hero => [{ hero }, F => { const seen = new Set(), off = F.watch(() => seen.add(F.prompt)); F.walk(F.PG.ground('company').hurt_road, () => false, 1.6); F.press('interact').tick(40); off(); return { seen: [...seen].filter(Boolean), st: F.PG.ground('company').hurt_road.st }; }]));
every(N, r => r && !r.seen.length && r.st === 'lies', 'Codex and Dan are offered nothing');

console.log('5. the lost child');
const KID = `F => F.PG.ground('ways').lost_child`, lead = (F, [kid, size]) => { const c = () => (0, eval)(kid)(F), R = { size, st: c().st }; F.walk(c, () => F.prompt === 'take_hand', 4); R.asked = F.prompt; F.press('interact'); R.led = F.until(() => c().led, 3); let far = 0; const off = F.watch(() => { if (c().led) far = Math.max(far, Math.hypot(c().x - F.h.x, c().y - F.h.y)); });
  for (const [x, y] of size > 1 ? [[306, 116], [388, 186]] : [[330, 150], [388, 186]]) F.walk([x, y], () => Math.hypot(x - F.h.x, y - F.h.y) < 6 || !c().led, 9); off(); R.far = far; R.ran = F.until(() => ['runs', 'hugs'].includes(c().st), 3); R.home = F.until(() => c().found === 1, 7); R.st = c().st; return R; };
const L = await S.lost_child.visits([1, .5, 2].map(size => [{ size, into: .5 }, lead, [KID, size]]));
every(L, r => r && r.asked === 'take_hand' && r.led >= 0 && r.far < 40 && r.ran >= 0 && r.home >= 0, 'by the hand to the villager, and she runs the last of it into his arms');
const J = await S.lost_child.visit({ into: .5 }, (F, kid) => { const c = () => (0, eval)(kid)(F); F.walk(c, () => F.prompt === 'take_hand', 4); F.press('interact'); F.until(() => c().led, 3); F.go(1, 0).tick(40); F.press('jump').tick(30).go().tick(10); const at = [c().x, c().y], st = c().st; F.tick(60); return { st, stays: Math.hypot(c().x - at[0], c().y - at[1]), led: c().led }; }, KID);
check(J && J.st === 'lost' && !J.led && J.stays < 6, 'a jump lets go of her, and she waits where she is', J);

console.log('6. a greeting');
const page = (F, id) => { F.hold('slot3'); F.tick(20); const w = F.PG.inYard.wheels.gestures, items = w.items.map(q => q.id); if (id) w.i = items.indexOf(id); F.hold('slot3', false); F.tick(2); return { page: w.page, items }; };
const Q = await S.greet.visits(['five', 'hug', 'shake'].map(id => [{ into: .5 }, (F, [id, page]) => { const v = () => F.PG.inYard.vill, R = Object.assign({ id }, (0, eval)('(' + page + ')')(F, id)); let near = 99; const off = F.watch(() => { near = Math.min(near, Math.hypot(v().x - F.h.x, v().y - F.h.y)); }); F.tick(20); R.act = F.act; F.until(() => !F.act, 5); off(); F.tick(40); return Object.assign(R, { near, home: Math.hypot(v().x - 440, v().y - 184), said: F.words }); }, [id, String(page)]]));
every(Q, r => r && r.items.join() === 'five,hug,shake' && r.act === { five: 'highFive', hug: 'hug', shake: 'handshake' }[r.id] && r.near < 22 && r.home < 2, 'beside the villager the wheel opens at a page for two, and each of the three brings them together');
const E = await station('gestures').visit({ into: .5 }, (F, page) => (0, eval)('(' + page + ')')(F), String(page)); check(E && E.items[0] === 'wave' && E.page === 0, 'with nobody by him it opens as it did', E);
const U = await S.two_mugs.walkUps({ to: () => [186, 1124], from: ['n', 280], far: 80, prompt: 'mugs' }, F => { const n = F.PG.ground('company').two_mugs.n; return { act: F.until(() => F.act === 'clink', 3), n: (F.tick(150), F.PG.ground('company').two_mugs.n - n) }; }); every(U, w => w.prompt >= 0 && w.act >= 0 && w.n === 1, 'two mugs at the counter, touched and drunk from');

console.log('7. the rocks');
const G = `F => F.PG.ground('gorge').leg_up`;
const A = await S.leg_up.visits([1, .5, 2].map(size => [{ size, into: .5 }, (F, [g, size]) => { const q = () => (0, eval)(g)(F), R = { size }; F.walk(q, () => F.prompt === 'leg_up', 4); F.press('interact'); R.up = F.until(() => F.h.z > 95 && F.h.onGround, 7); F.tick(20); F.walk([1128, 1720], () => F.h.y > 1714 && Math.abs(F.h.x - 1128) < 8, 3); F.until(() => F.prompt === 'haul_up', 2); R.asks = F.prompt; F.press('interact'); R.his = F.until(() => q().z > 95 && q().st === 'top', 7); F.until(() => F.prompt === 'throw_on', 3); R.then = F.prompt; F.press('interact');
  R.over = F.until(() => q().st === 'over' && q().x > 1246, 8); R.bridge = F.until(() => q().bridge === 8, 9); F.walk([1150, 1704], () => F.h.x > 1146, 3); F.walk([1262, 1704], () => F.h.x > 1256, 5); R.at = [F.h.x, F.h.y, F.h.z]; return R; }, [G, size]]));
every(A, r => r && r.up > 0, 'a leg up, and he is on the rock'); every(A, r => r && r.asks === 'haul_up' && r.his > 0, 'a hand down, and the lad is beside him'); every(A, r => r && r.then === 'throw_on' && r.over > 0 && r.bridge > 0, 'thrown over the gap, the lad winds the bridge down'); every(A, r => r && r.at[0] > 1250 && r.at[2] > 95, 'and the hero walks over it');
const Y = await S.leg_up.visit({ into: .5 }, (F, g) => { const q = () => (0, eval)(g)(F); let top = 0; F.put(1128, 1790, -Math.PI / 2).tick(8); F.hold('sprint'); F.go(0, -1); F.until(() => F.h.y < 1758, 3); F.hold('jump'); const off = F.watch(() => { if (F.h.onGround) top = Math.max(top, F.h.z); }); F.tick(120); F.hold('jump', false); F.hold('sprint', false); F.go(); return { top }; }, G);
const X = await S.throw_on.visit({ into: .5 }, F => { F.put(1110, 1704, 0, 96).tick(8); F.hold('sprint'); F.go(1, 0); F.until(() => F.h.x > 1149, 3); F.hold('jump'); F.until(() => F.h.onGround && F.h.z < 90, 3); F.go(); return { x: F.h.x, z: F.h.z }; });
check(Y && Y.top < 2, 'alone he does not get up there, run at it as he will', Y); check(X && X.x < 1250 && X.z < 2, 'nor over, at a sprint', X);
const X2 = await S.throw_on.visit({ into: .5 }, F => { F.put(1110, 1704, 0, 96).tick(8); F.go(1, 0); F.until(() => F.h.x > 1138, 3); F.hold('crouch'); F.tick(2); F.hold('jump'); F.tick(10); F.hold('crouch', false); F.until(() => F.h.onGround, 3); F.go(); return { x: F.h.x, z: F.h.z, words: F.words }; }); check(X2 && X2.x < 1250 && X2.z < 2, 'nor by the longest leap he has', X2);
const K = await S.throw_on.visit({ into: .5 }, (F, g) => { const q = () => (0, eval)(g)(F); F.until(() => F.prompt === 'throw_on', 3); F.press('interact'); F.until(() => q().bridge === 8, 14); F.put(1180, 1770, 0, 0); const back = F.until(() => q().st === 'waits' && q().z < 1, 16), up = F.until(() => q().bridge === 0, 6); return { back, up }; }, G); check(K && K.back > 0 && K.up >= 0, 'when he is down again the lad comes back too, and the bridge goes up', K);

console.log('8. out of hearts');
const F0 = `F => F.PG.ground('gorge').fallen`, fell = (F, [f0, how]) => { const q = () => (0, eval)(f0)(F), R = { how }; for (let i = 0; i < 12 && q().hearts > 0; i++) { const n = q().hearts; F.walk(q, () => q().hearts < n, 3); F.tick(40); } R.down = F.until(() => F.h.fallen && !F.h.downed, 4); const x = F.h.x, y = F.h.y; if (how === 'crawls') { const l = F.PG.ground('gorge').leg_up, d0 = Math.hypot(l.x - x, l.y - y), a = Math.atan2(y - l.y, x - l.x); F.go(Math.cos(a), Math.sin(a)); F.tick(75); F.go(); R.gone = (F.h.x - x) * Math.cos(a) + (F.h.y - y) * Math.sin(a); R.d0 = d0; } if (how === 'jump') { F.tick(20); F.press('jump'); } R.up = F.until(() => !F.h.fallen && F.h.onGround && !F.act && q().ph === null, 14); R.hearts = q().hearts; R.lad = q().lad; R.t = R.up; F.tick(30); R.v = Math.hypot(F.h.vx, F.h.vy); F.go(1, 0).tick(30); R.walks = Math.hypot(F.h.vx, F.h.vy) > 30; R.said = F.words; return R; };
const O = await S.fallen.visits(['helped', 'crawls', 'jump'].map(how => [{ into: .5 }, fell, [F0, how]])), [he, cr, ju] = O;
every(O, r => r && r.down >= 0 && r.up > 0 && r.hearts === 3 && r.walks, 'down on his elbows, and then on his feet and whole again'); check(he && he.said.includes('UP WITH YOU!'), 'by the lad\'s hand', he); check(cr && cr.gone > 3, 'the stick has him crawl', cr); check(ju && ju.t < he.t && !ju.said.includes('UP WITH YOU!'), 'a jump press gets him up by himself, and sooner', ju);
const V = await station('cliff').visit({ into: .5 }, F => { F.PG.inYard.hp.n = 1; const s = F.PG.inYard.slimes[0]; F.put(s.x + 16, s.y, Math.PI); F.until(() => F.PG.inYard.hp.n === 0, 6); const down = F.until(() => F.h.fallen, 4), up = F.until(() => F.PG.inYard.hp.n === 3 && !F.h.fallen, 14); return { down, up, said: F.words }; });
check(V && V.down >= 0 && V.up > 0 && V.said.includes('UP WITH YOU!'), 'at the slimes, far from the rocks, the lad comes there too', V);

await S.hurt_road.visit({ into: .5 }, F => { F.quiet(); const p = F.PG.ground('company').hurt_road; F.put(p.x + 30, p.y, Math.PI).tick(20); F.hold('interact'); F.strip('shoulder', 2.2, { n: 9, w: 100, h: 90 }); });
await S.leg_up.visit({ into: .5 }, F => { F.quiet(); F.walk(F.PG.ground('gorge').leg_up, () => F.prompt === 'leg_up', 4); F.press('interact'); F.tick(24); F.strip('up', 2.2, { n: 9, w: 100, h: 190, at: [1130, 1738, 52] }); });
await S.throw_on.visit({ into: .5 }, F => { F.quiet(); F.until(() => F.prompt === 'throw_on', 3); F.press('interact'); F.tick(30); F.strip('over', 2, { n: 9, w: 200, h: 150, at: [1196, 1708, 104] }); });
await S.fallen.visit({ into: .5 }, F => { F.quiet(); F.go(0, -1); F.until(() => F.PG.ground('gorge').fallen.hearts === 0, 12); F.go(); F.until(() => F.PG.ground('gorge').fallen.lad === 'helps', 6); F.strip('hand', 1.6, { n: 9, w: 110, h: 90 }); });
done();
