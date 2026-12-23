// What is held high at the fair (src/emberdeep/93-playground.js, THE STAND): a lantern, a flag and an umbrella, off the stand beside the way in, and what the fair does about each. (That each is taken off the stand and put
// back there by hand is racks.mjs's.) What it holds, a line a case, each on a page of its own:
//   1. its address, for the three heroes
//   2. at his own size, half and double: the attack button holds each up over his head, and again takes it down
//   3. the lantern up, the light goes and everybody has a lantern of his own up; down, it is day again, the same day as before
//   4. the umbrella up, it rains: three are under it with him and dry, the rest stand by and get wet; down, it stops, and they go home and dry
//   5. the flag up, all of them fall in behind him, one after another, along the way he went, up the ramp and on the stage too; down, they go home
//   6. the flag raised where he stands, before he has gone a step, at six places (by the stand, on the green, at the fence, in a corner of the stage): two seconds later they stand in a line, nobody in him and no two in one place
//   7. as they march somebody drums, and the drum is heard; a horn is blown, and the rest clap; he climbs up the stage's front with it, and they go on behind him
//   8. the flag lowered at five places: they are all home in a few seconds, she up on her stage, and nobody goes further in a step than a man can
//   9. off across the yard with it held up (the fair falls asleep behind him), or as in the game: it is over at once; another hero: soon; and the light is the day's
// Usage: node tools/build.mjs, then node tools/stations/stand.mjs   (or node tools/stations-test.mjs stand). Pictures: check-output/stations/stand-dusk.png, stand-rain.png, stand-parade.png
import { station, check, every, done } from './lib.mjs';

const S = station('stand');
console.log('1. its address'); await S.stands();

console.log('2. held up, and taken down');
const U = (await S.visits([1, .5, 2].map(size => [{ size, into: 2 }, (F, size) => ['lantern', 'flag', 'umbrella'].map(id => {
  const go = n => { for (let i = 0; i < n; i++) F.game.advance(1 / 60); }, Q = () => F.PG.ground('fair').stand, tall = () => (F.hand('R')[2] - F.h.z) / size; F.PG.ready(id); F.put(1216, 1110, 0); go(40); const low = tall(); F.press('attack'); go(30); const up = Q().up.join(), high = tall(); F.press('attack'); go(30); return { size, id, low, high, up, down: Q().up.length, back: tall() };
}), size]))).flatMap(r => r || []);
every(U, u => u.up === u.id && !u.down && u.high > u.low + 10 && u.high > 22 && Math.abs(u.back - u.low) < 4, 'a press holds it up over his head, and the next has it down again');

console.log('3. the lantern');
const L = await S.visit({ into: 2 }, F => { const go = n => { for (let i = 0; i < n; i++) F.game.advance(1 / 60); }, G = () => F.PG.ground('fair'), L0 = F.game.lights; F.PG.ready('lantern'); F.put(1216, 1110, 0); go(40); const day = L0.ambient; F.press('attack'); go(150); const dusk = L0.ambient, lamps = G().crowd.people.filter(p => p.lamp > .9).length; F.press('attack'); go(200); return { day, dusk, lamps, after: L0.ambient, left: G().crowd.people.filter(p => p.lamp > .1).length }; });
check(L && L.dusk < L.day * .5 && L.lamps === 8, 'dusk falls, and each of them has a lantern up', L); check(L && L.after === L.day && !L.left, 'and it is the same day again as he takes it down', L);

console.log('4. the umbrella');
const R = await S.visit({ into: 2 }, F => { const go = n => { for (let i = 0; i < n; i++) F.game.advance(1 / 60); }, G = () => F.PG.ground('fair'), by = p => Math.hypot(p.x - F.h.x, p.y - F.h.y), folk = () => G().crowd.people.filter(p => p.z < 5); F.PG.ready('umbrella'); F.put(1216, 1110, 0); go(40); F.press('attack'); go(300); const P = folk().sort((a, b) => by(a) - by(b)), out = { rain: G().stand.sky.rain, under: P.slice(0, 3).map(p => [by(p), p.wet]), rest: P.slice(3).map(p => [by(p), p.wet]) }; F.press('attack'); go(600); out.after = G().stand.sky.rain; out.wet = Math.max(...folk().map(p => p.wet)); out.near = folk().filter(p => by(p) < 20).length; return out; });
check(R && R.rain === 1 && R.under.every(([d, w]) => d < 15 && w < .2) && R.rest.every(([d, w]) => d > 17 && w > .8), 'it rains: three are under it with him and dry, the rest are not', R); check(R && !R.after && R.wet < .1 && !R.near, 'it stops, and they are home and dry', R);

console.log('5. the flag');
const P = await S.visit({ into: 2 }, F => {
  const go = n => { for (let i = 0; i < n; i++) F.game.advance(1 / 60); }, G = () => F.PG.ground('fair'), folk = () => G().crowd.people, was = folk().map(p => [p.x, p.y]), path = [], off = () => G().stand.band.map((q, i) => { const p = folk()[q]; return Math.min(...path.map(w => Math.hypot(w[0] - p.x, w[1] - p.y))); });
  const walk = (dx, dy, n) => { F.go(dx, dy); for (let i = 0; i < n; i++) { go(1); path.push([F.h.x, F.h.y]); } }; F.PG.ready('flag'); F.put(1270, 1110, Math.PI); go(40); F.press('attack'); go(4); walk(-1, 0, 100); walk(-.75, -1, 70); F.go(); go(20); const band = G().stand.band.length;
  const far = off(), order = G().stand.band.map(q => Math.hypot(folk()[q].x - F.h.x, folk()[q].y - F.h.y)); while (F.h.y > 1008) walk(0, -1, 1); walk(1, 0, 130); F.go(); go(70); const up = folk().filter(p => p.z > 11).length, z = F.h.z; F.press('attack'); go(900); return { band, far: Math.max(...far), order, up, z, home: Math.max(...folk().map((p, i) => Math.hypot(p.x - was[i][0], p.y - was[i][1]))) };
});
check(P && P.band === 8 && P.far < 10, 'all of them come behind him, along the way he went', P); check(P && P.z > 11 && P.up >= 5, 'up the ramp and on the stage', P); check(P && P.home < 9, 'and go home as he takes it down', P);

console.log('6. raised where he stands');
const Q = (await S.visits([1, 2, .5].map(size => [{ size, into: 2 }, (F, size) => [[1090, 1004, Math.PI, 0], [1216, 1112, Math.PI / 4, 0], [1216, 1112, -Math.PI / 2, 0], [1096, 1200, Math.PI / 2, 0], [1340, 1190, Math.PI, 0], [1280, 1030, 0, 12]].map(([x, y, a, z]) => {
  const go = n => { for (let i = 0; i < n; i++) F.game.advance(1 / 60); }, folk = () => F.PG.ground('fair').crowd.people; F.PG.ready('sword'); F.spot('crowd'); go(200); F.PG.ready('flag'); F.put(x, y, a, z); go(30); F.press('attack'); go(130); const P = folk(), him = Math.min(...P.map(p => Math.hypot(p.x - F.h.x, p.y - F.h.y))), two = Math.min(...P.flatMap((p, i) => P.slice(i + 1).map(q => Math.hypot(p.x - q.x, p.y - q.y))));
  const w = { size, x, y, a, him, two, up: F.PG.ground('fair').stand.band.length }; F.press('attack'); go(20); return w;
}), size]))).flatMap(r => r || []);
every(Q, q => q.up === 8 && q.him > 15 && q.two > 8, 'they stand in a line behind him, nobody in him and no two in one place');

console.log('7. as they march');
const M = await S.visit({ into: 2 }, F => {
  const go = n => { for (let i = 0; i < n; i++) F.game.advance(1 / 60); }, G = () => F.PG.ground('fair'), A = F.game.audio, i0 = A.song.tracks.findIndex(t => t.name === 'drum1'), n = { steps: 0, going: 0, drum: 0, horn: 0, clap: 0, heard: 0 }; F.PG.ready('flag'); F.put(1090, 1030, Math.PI / 2); go(30); F.press('attack'); go(90);
  for (const [x, y] of [[1118, 1066], [1140, 1150], [1216, 1170], [1296, 1150], [1300, 1090], [1200, 1080], [1112, 1066], [1104, 1010], [1200, 1010], [1280, 1014]]) for (let i = 0; i < 240 && Math.hypot(F.h.x - x, F.h.y - y) > 8; i++) { F.go(x - F.h.x, y - F.h.y); go(1); const P = G().crowd.people, B = G().stand.band.map(q => P[q]); n.steps++; n.going += B.filter(p => p.going).length / 8; n.drum += B.some(p => p.act === 'drum'); n.horn += B.some(p => p.act === 'horn'); n.clap += B.filter(p => p.act === 'clapAlong').length / 6; n.heard += A.pos.layers[i0] > 0; } F.go(); F.put(1216, 1062, -Math.PI / 2); go(100); F.fresh(); F.go(0, -1); go(6); F.press('jump'); let had = 0; for (let i = 0; i < 90; i++) { F.tick(1); if (F.h.hanging || F.act === 'climbUp') had++; if (F.h.y < 1010) F.go(); } F.go(); const up = { hung: had, on: F.h.z > 11, again: F.words.includes(F.line('say.parade')), band: G().stand.band.length };
  return Object.assign({ up }, Object.fromEntries(Object.entries(n).map(([k, v]) => [k, k === 'steps' ? v : v / n.steps])));
});
check(M && M.steps > 400 && M.going > .8 && M.drum > .95 && M.horn > .9 && M.heard > .95 && M.clap > .85, 'they go, and all the way one drums, one blows a horn and the rest clap, and the drum is heard', M); check(M && M.up.on && M.up.hung > 3 && M.up.band === 8 && !M.up.again, 'his hands wanted for the stage\'s edge a moment, the parade does not begin anew', M && M.up);

console.log('8. home again');
const H = await S.visits([['by the tent', [[1118, 1066], [1140, 1120], [1130, 1190], [1090, 1190], [1062, 1150]]], ['south of the benches', [[1140, 1100], [1216, 1190], [1216, 1236], [1160, 1240], [1100, 1240]]], ['by the drinks', [[1216, 1100], [1310, 1120], [1330, 1140]]], ['at the gate', [[1200, 1100], [1100, 1040], [1090, 1000], [1090, 975]]], ['on the stage', [[1118, 1066], [1100, 1024], [1118, 1008], [1200, 1012], [1284, 1010]]]].map(q => [{ into: 2 }, (F, [name, way]) => {
  const go = n => { for (let i = 0; i < n; i++) F.game.advance(1 / 60); }, folk = () => F.PG.ground('fair').crowd.people, was = folk().map(p => [p.x, p.y]), w = { name, step: 0, still: 0, up: -1, home: -1 }; let P = folk(); const one = () => { go(1); const N = folk(); N.forEach((p, i) => { const d = Math.hypot(p.x - P[i].x, p.y - P[i].y); w.step = Math.max(w.step, d); if (p.going && d < .05) w.still++; }); P = N; };
  F.PG.ready('flag'); F.put(1090, 1030, 0); go(30); F.press('attack'); for (let i = 0; i < 60; i++) one(); for (const [x, y] of way) for (let i = 0; i < 260 && Math.hypot(F.h.x - x, F.h.y - y) > 9; i++) { F.go(x - F.h.x, y - F.h.y); one(); } F.go(); for (let i = 0; i < 60; i++) one(); w.still = 0; F.press('attack');
  for (let i = 0; i < 900 && w.home < 0; i++) { one(); if (w.up < 0 && P[F.PG.ground('fair').crowd.her].z > 11) w.up = i / 60; if (i > 30 && P.every((p, k) => Math.hypot(p.x - was[k][0], p.y - was[k][1]) < 12)) w.home = i / 60; } return w;
}, q]));
every(H, h => h && h.home > 0 && h.home < 9 && h.up >= 0 && h.up < 7, 'all of them are home in nine seconds, and she up on the stage in seven'); every(H, h => h && h.step < 6 && h.still < 30, 'nobody is put anywhere, or walks on the spot');

console.log('9. away with it');
const A = (await S.visits(['far', 'hero', 'game'].map(how => [{ into: 2 }, (F, how) => ['lantern', 'umbrella', 'flag'].map(id => { const go = n => { for (let i = 0; i < n; i++) F.game.advance(1 / 60); }, Q = () => F.PG.ground('fair').stand, day = F.ED.L.ambient; F.PG.version('new'); F.PG.hero('wanderer'); F.spot('crowd'); go(10); F.PG.ready(id); go(30); F.press('attack'); go(150); const on = Q().up.length, sky = Q().sky; if (how === 'far') { F.put(640, 912, Math.PI); go(20); } else if (how === 'hero') { F.PG.hero('codex'); go(200); } else { F.PG.version('game'); go(20); } const S1 = Q().sky; return { how, id, on, sky: Math.max(sky.dusk, sky.rain, sky.wind), after: Math.max(S1.dusk, S1.rain, S1.wind), light: F.game.lights.ambient - F.ED.L.ambient, band: Q().band.length }; }), how]))).flatMap(r => r || []);
every(A, a => a.on === 1 && a.sky > .9 && !a.after && !a.band && Math.abs(a.light) < 1e-9, 'it is over, and the light is the day\'s');
await S.visit({ into: 2 }, F => { for (const [id, name] of [['lantern', 'dusk'], ['umbrella', 'rain']]) { F.PG.ready(id); F.put(1216, 1106, Math.PI / 4).tick(30).press('attack').tick(170).shot(name, { w: 400, h: 230 }); F.press('attack').tick(200); } F.PG.ready('flag'); F.put(1270, 1110, Math.PI).tick(30).press('attack'); F.go(-1, .1).tick(90); F.go(-.3, -1).strip('parade', 1.2, { n: 4, w: 300, h: 180 }); F.go(); });
done();
