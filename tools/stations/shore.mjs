// The pond's shore, the mark under the cliff and the street's walks (src/emberdeep/93-playground.js, stations breath and sail, the street's people, START AS; the breath, the sail and the moods are the engine's: drowns and washUp, sail, E.MOODS, tools/moves/catching.mjs). What it holds, a line a case, each on a page of its own:
//   1. the two stations' addresses, for the three heroes
//   2. out of breath he hangs limp, comes up, and lies on a bank that is dry, from wherever in the pond it was; he coughs and gets up; Abel calls, comes and says something, each time something else; no heart is lost
//   3. up in the last quarter of it is a gasp, and he goes on
//   4. off the cliff under his sail he comes down on the mark, and how far off it is told, kept and drawn; a leap with no sail is none
//   5. the eight of the street go each his own way: every mood is there, the quick go by the slow, and nobody through anybody; bumped three times one sulks, greeted one skips
//   6. START AS: each of the six walks is on him at once, at a pace of its own; he who staggers does not go straight; and it is off again
// Usage: node tools/build.mjs, then node tools/stations/shore.mjs   (or node tools/stations-test.mjs shore). Pictures: check-output/stations/breath-ashore.png, sail-mark.png, bump-walks.png
import { station, check, every, done } from './lib.mjs';

const A = station('breath'), M = station('sail'), S = station('bump');
console.log('1. their addresses'); await A.stands(); await M.stands();

console.log('2. washed ashore');
const W = await A.visits([[120, 90], [50, 60], [110, 170], [130, 250]].map(to => [{}, (F, { to }) => { const G = () => F.PG.ground('shore').breath, r = { to }; F.walk([150, 90], () => F.h.x < 152, 3); F.walk(to, () => Math.hypot(F.h.x - to[0], F.h.y - to[1]) < 10, 8); F.hold('crouch'); F.tick(40); r.under = F.h.underwater > 0; r.drowned = F.until(() => F.h.drowned, 18); F.hold('crouch', false); r.ashore = F.until(() => G().n > 0, 4); F.tick(20); F.shot('ashore', { w: 200, h: 130 }); r.act = G().act; const f = F.map.floorAt(F.h.x, F.h.y); r.dry = !/deep|shallow|water/.test(f || ''); r.up = F.until(() => !F.act && F.h.onGround, 5); r.says = G().says; r.hp = (F.PG.inYard.hp || { n: 3 }).n; return r; }, { to }]));
every(W, r => r && r.under && r.drowned > 5 && r.ashore >= 0 && r.dry && r.act === 'ashore', 'out of breath the water has him on a dry bank, on his face'); every(W, r => r && r.up >= 0 && r.hp === 3, 'he coughs, and gets up, with every heart he had');
const T = await A.visit({}, F => { const G = () => F.PG.ground('shore').breath, out = []; for (let i = 0; i < 3; i++) { F.put(150, 90, Math.PI); F.tick(20); F.hold('crouch'); F.until(() => G().n > i, 20); F.hold('crouch', false); F.until(() => G().st === 'says', 8); out.push(G().says); F.until(() => G().st === 'idle', 14); } return out; }); check(T && new Set(T).size === 3, 'and Abel, who saw it, has something else to say each time', T);
console.log('3. in time');
const I = await A.visit({}, F => { const G = () => F.PG.ground('shore').breath; F.walk([140, 90], () => F.h.x < 146, 4); F.hold('crouch'); F.until(() => G().breath < 2.6, 18); F.hold('crouch', false); const up = F.until(() => !(F.h.underwater > 0), 5); F.tick(20); return { up, gasp: G().gasp, n: G().n, breath: G().breath }; }); check(I && I.up >= 0 && I.gasp === 1 && I.n === 0, 'up in the last quarter he gasps, and is in no need of a bank', I);

console.log('4. the mark');
const K = await M.visits([true, false].map(sail => [{}, (F, { sail }) => { const G = () => F.PG.ground('mark').sail, m = G().at, r = { sail }; F.go(.2, 1); F.until(() => F.h.y > 104, 2); F.press('jump'); F.tick(14); if (sail) { F.press('jump'); r.sails = F.until(() => F.h.gliding, 1); F.tick(20); r.word = F.h.rigState().sail > 0; } F.until(() => { const x = m[0] - F.h.x, y = m[1] - F.h.y; if (sail && Math.hypot(x, y) < 10 && F.h.gliding) F.press('jump'); if (Math.hypot(x, y) > 4) F.go(x, y); else F.go(); return F.h.onGround && F.h.z < 5; }, 9); F.go(); F.tick(12); F.shot('mark', { w: 200, h: 130 }); return Object.assign(r, { n: G().n, off: G().off, last: G().last, best: G().best }); }, { sail }]));
check(K[0] && K[0].sails >= 0 && K[0].word && K[0].n === 1 && K[0].off < 5 && K[0].best === K[0].off, 'under his sail he comes down by it, and how far off is told and kept', K[0]); check(K[1] && K[1].n === 0, 'and with no sail it does not count', K[1]);

console.log('5. the street');
const P = await S.visit({}, F => { const G = () => F.PG.ground('street'), folk = () => G().folk, n = folk().length; let through = 0, near = 99; for (let t = 0; t < 60 * 40; t++) { F.game.advance(1 / 60, { draw: false }); const L = folk(); for (let i = 0; i < n; i++) { for (let j = i + 1; j < n; j++) { const d = Math.hypot(L[i].x - L[j].x, L[i].y - L[j].y); near = Math.min(near, d); if (d < 7) through++; } } } F.shot('walks', { w: 340, h: 150 }); return { near, through }; });
check(P && P.through === 0, 'nobody goes through anybody, in forty seconds of it', P);
const Y = await S.visit({}, F => { const G = () => F.PG.ground('street'), r = { walks: G().walks }; const i = 0, p = G().folk[i]; for (let k = 0; k < 3; k++) { G().hail(i); F.tick(30); } r.sulks = G().walks[i]; F.tick(60 * 17); r.over = G().walks[i]; F.PG.ready('away'); const q = () => G().folk[i]; F.put(q().x - 20, q().y + 14, 0); F.tick(4); F.PG.gesture('wave'); F.tick(60); r.glad = G().walks[i]; return r; });
check(Y && ['march', 'cane', 'skip', 'tiptoe', 'stagger', 'sulk'].every(m => Y.walks.includes(m)), 'every walk with a mood is there', Y); check(Y && Y.sulks === 'sulk' && Y.over !== 'sulk' && Y.glad === 'skip', 'run into three times one sulks for a while, and waved to one skips', Y);

console.log('6. his own');
const H = await S.visits([0, 1, 2, 3, 4, 5, 6].map(i => [{}, (F, { i }) => { F.PG.startAs('mood', i); F.put(300, 1150, 0); F.tick(20); F.go(1, 0); F.tick(40); const y0 = F.h.y; let wide = 0, v = 0; for (let k = 0; k < 90; k++) { F.tick(1); wide = Math.max(wide, Math.abs(F.h.y - y0)); v = Math.max(v, Math.hypot(F.h.vx, F.h.vy)); } F.go(); const r = { i, mood: F.h.mood || null, said: F.h.rigState().mood || null, v, wide }; F.PG.startAs('mood', 0); F.go(1, 0); F.tick(70); r.v0 = Math.hypot(F.h.vx, F.h.vy); F.go(); return r; }, { i }]));
every(H, (r => r && r.mood === [null, 'march', 'skip', 'stagger', 'tiptoe', 'cane', 'sulk'][r.i] && r.said === r.mood), 'each is on him at once, and his figure is told'); every(H.slice(1), r => r && r.v < H[0].v - 8 && r.v0 > H[0].v - 4, 'at a pace of its own, and off again he runs as ever'); check(H[3] && H[3].wide > 3 && H[0].wide < 1, 'and he who staggers does not go straight', H.map(r => r && r.wide));
done();
