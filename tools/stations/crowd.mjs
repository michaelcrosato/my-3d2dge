// The fair's people (src/emberdeep/93-playground.js, THE PEOPLE; what Codex and Dan have for the engine's gestures: src/emberdeep/24b-feelings.js): seven on the green and a dancer on the stage, who answer whatever the
// hero makes of the wheel of gestures. What it holds, a line a case, each on a page of its own:
//   1. their address, for the three heroes
//   2. the wheel's three pages, for the three heroes: each entry he has is made when it is picked, and is one of the engine's gestures, seen on his figure; the people have an answer to each that is no dance, and
//      four of them at the least are at it a second and a half later
//   3. called for help, three run to him and stand by him, none of them before him; bowed to, they bow; pointed at something, they look there and not at him
//   4. he sits down on the grass and stays until he picks it again, or pushes the stick; some sit down with him, and get up after him
//   5. one he runs into says so, and stands where it stood a moment later; at half his size and double too
//   6. as in the game they go about their business, answer nothing, and nothing is offered
//   7. two minutes of anything at all, in an order that a seed picks (gestures, instruments, dances, the stand's things, off and back again), for the three heroes and three sizes: nobody is ever further in a step than a man
//      can go, nobody walks a second on the spot, and afterwards all of them are about their own business, the light, the camera and the sounds are as they were
// Usage: node tools/build.mjs, then node tools/stations/crowd.mjs   (or node tools/stations-test.mjs crowd). Pictures: check-output/stations/crowd-bow.png, crowd-help.png
import { station, check, every, note, done, HEROES } from './lib.mjs';

const S = station('crowd');
console.log('1. their address'); await S.stands();

console.log('2. the wheel, and what they answer');
const W = (await S.visits(HEROES.map(hero => [{ hero, into: 2 }, F => {
  const P = F.PG, G = () => P.ground('fair').crowd, known = G().answers, out = [], go = n => { for (let i = 0; i < n; i++) F.game.advance(1 / 60); };   // (go: undrawn, only what comes of it is asked)
  for (const id of [...P.hands.says, ...P.hands.feels, ...P.hands.eases]) {
    F.spot('crowd'); go(30); const n = G().answered, J = JSON.stringify(F.rig.J || {}); P.gesture(id); go(20); const made = P.inYard.gesture, moved = JSON.stringify(F.rig.J || {}) !== J; go(70);
    out.push({ hero: F.PG.state().hero, id, made, moved, answers: known.includes(id), told: G().answered - n, at: G().people.filter(p => p.act && !/^(talk|attend|jig|sitDown|swayAlong|wait)$/.test(p.act)).length }); F.go(1, 0); go(12); F.go(); go(40);
  }
  return out;
}]))).flatMap(r => r || []);
for (const h of HEROES) note(`${h}: ${W.filter(w => w.hero === h).map(w => w.id).join(', ')}`);
every(W, w => w.moved && w.made === w.id, 'what he picks is made, and seen on him');
check(HEROES.every(h => W.filter(w => w.hero === h).length >= 24), 'thirty of them for a person, and no fewer than twenty-four for the two who are none', HEROES.map(h => W.filter(w => w.hero === h).length));
every(W.filter(w => w.answers), w => w.told === 1 && (w.at >= 4 || /^(point|talk|sitDown|wait|hips|nod|help|grief|cower)$/.test(w.id)), 'the people answer each, once, and four of them at the least are at it');
every(W.filter(w => !w.answers), w => /^(groove|jig|whirl|hopak)$/.test(w.id) && !w.told, 'all but the dances, which are for them to dance along to (stage.mjs)');

console.log('3. help, a bow, and a point');
const C = await S.visits(HEROES.map(hero => [{ hero, into: 2 }, F => {
  const P = F.PG, G = () => P.ground('fair').crowd.people, cam = F.game.view.screenDirToGround(0, 1), by = p => Math.hypot(p.x - F.h.x, p.y - F.h.y); F.spot('crowd').tick(20); P.gesture('help'); const come = F.until(() => G().filter(p => by(p) < 27).length >= 3, 3); F.tick(20);
  const front = G().filter(p => by(p) < 30 && ((p.x - F.h.x) * cam[0] + (p.y - F.h.y) * cam[1]) / Math.max(1, by(p)) > .75).length; for (let i = 0; i < 420; i++) F.game.advance(1 / 60); P.gesture('bow'); F.tick(75); const bows = G().filter(p => p.act === 'bow').length; F.tick(150); F.put(1216, 1106, 0); P.gesture('point'); F.tick(60);
  const at = [F.h.x + 90, F.h.y]; return { come, front, bows, look: G().filter(p => p.z < 5 && Math.abs(F.E.angDiff(p.facing, Math.atan2(at[1] - p.y, at[0] - p.x))) < .5).length };
}]));
every(C, c => c && c.come > 0 && c.come < 2.5 && !c.front, 'three run to whoever calls for help, and none stands before him');
every(C, c => c && c.bows >= 4, 'a bow is answered with bows'); every(C, c => c && c.look >= 5, 'and where he points they look');

console.log('4. on the grass');
const G4 = await S.visits(HEROES.map(hero => [{ hero, into: 2 }, F => {
  const P = F.PG, sat = () => P.ground('fair').crowd.people.filter(p => p.act === 'sitDown').length; F.spot('crowd').tick(20); const n = sat(); P.gesture('sitDown'); F.tick(180); const down = F.act, with0 = sat() - n; P.gesture('sitDown'); const up = F.until(() => !F.act, 3); F.tick(150); const after = sat() - n; P.gesture('sitDown'); F.tick(120); F.go(1, 0); const x = F.h.x, push = F.until(() => F.h.x > x + 6, 2); F.go(); return { down, with0, up, after, push };
}]));
every(G4, g => g && g.down === 'sitDown' && g.with0 >= 2 && g.up >= 0 && g.after <= 0, 'he sits until it is picked again; two or three sit down with him, and get up after him'); every(G4, g => g && g.push >= 0 && g.push < 1.2, 'the stick has him up at once');

console.log('5. run into');
const B = (await S.visits([[1, 'wanderer'], [.5, 'wanderer'], [2, 'wanderer'], [1, 'dan']].map(([size, hero]) => [{ size, hero, into: 2 }, (F, size) => {
  const P = () => F.PG.ground('fair').crowd.people[5], p0 = P(); F.put(p0.x - 50, p0.y, 0).tick(10); F.go(1, 0); const hit = F.until(() => P().bumps > p0.bumps, 3); F.tick(20).go(); F.tick(160); const p = P(); return { size, hit, back: Math.hypot(p.x - p0.x, p.y - p0.y) };
}, size]))).filter(Boolean);
every(B, b => b.hit > 0 && b.back < 9, 'whoever he runs into says so, and is back where it stood a moment later');

console.log('6. as in the game');
const O = await S.visit({ version: 'game', into: 2 }, F => { const G = () => F.PG.ground('fair').crowd, was = G().people.map(p => [p.x, p.y]), seen = new Set(); for (let i = 0; i < 40; i++) { F.go(Math.cos(i), Math.sin(i)).tick(9); if (F.prompt) seen.add(F.prompt); } F.go(); return { seen: [...seen], told: G().answered, far: Math.max(...G().people.map((p, i) => Math.hypot(p.x - was[i][0], p.y - was[i][1]))), acts: G().people.map(p => p.act).join() }; });
check(O && !O.seen.length && !O.told && O.far < 12, 'they stand about, and nothing is offered', O);

console.log('7. two minutes of anything');
const M = (await S.visits([['wanderer', 1, 11], ['wanderer', .5, 12], ['wanderer', 2, 13], ['codex', 1, 14], ['dan', 1, 15]].map(([hero, size, seed]) => [{ hero, size, into: 2 }, (F, seed) => {
  let r = seed * 7919 + 13; const R = () => (r = (r * 16807) % 2147483647) / 2147483647, pick = L => L[Math.floor(R() * L.length)], G = () => F.PG.ground('fair'), things = ['lute', 'pipe', 'drum', 'horn', 'lantern', 'flag', 'flag', 'umbrella', 'sword', 'away'], ges = [...F.PG.hands.says, ...F.PG.hands.feels, ...F.PG.hands.eases], A = F.game.audio, sfx = A.sfx, loops = new Set();
  A.sfx = function (v, o) { const h = sfx.call(this, v, o); if (o && o.loop && h) { const st = h.stop; loops.add(h); h.stop = function (...q) { loops.delete(h); return st.apply(this, q); }; } return h; };
  const w = { hero: F.PG.state().hero, size: F.h.size, most: 0, at: '', spot: 0 }, still = []; let was = null, held = false, last = '';
  for (let t = 0; t < 7200; t++) {
    if (t % 24 === 0) { const q = R(); if (q < .35) { const a = R() * 6.3; F.go(Math.cos(a), Math.sin(a)); } else if (q < .45) F.go(); else if (q < .58) F.press(last = 'interact'); else if (q < .72) F.press(last = 'attack'); else if (q < .78) F.hold('attack', held = !held); else if (q < .85) F.PG.gesture(last = pick(ges)); else if (q < .92) F.PG.ready(last = pick(things)); else if (q < .96) F.press('jump'); else if (q < .97) F.press('dodge'); else { F.spot(last = pick(['stage', 'crowd', 'stand', 'music'])); was = null; } if (F.h.x < 1000 || F.h.x > 1400 || F.h.y < 900) { F.spot('crowd'); was = null; } }
    F.game.advance(1 / 60); const P = G().crowd.people; P.forEach((p, i) => { const d = was ? Math.hypot(p.x - was[i][0], p.y - was[i][1]) : 1; if (!(d < w.most)) { w.most = d; w.at = `${i} at ${(t / 60).toFixed(0)} s, ${last}`; } still[i] = p.going && d < .06 ? (still[i] || 0) + 1 : 0; w.spot = Math.max(w.spot, still[i]); }); was = P.map(p => [p.x, p.y]);
  }
  F.hold('attack', false).go(); F.PG.ready('sword'); F.press('jump'); F.put(1216, 1112, 0); for (let i = 0; i < 1200; i++) F.game.advance(1 / 60); const P = G().crowd.people, S = G().stand.sky;
  return Object.assign(w, { away: P.filter(p => p.going || p.round || p.parts || p.near).length, light: F.game.lights.ambient - F.ED.L.ambient, sky: S.dusk + S.rain + S.wind, loops: loops.size, cam: F.game.cam.offset, errors: F.game.errors.length });
}, seed]))).filter(Boolean);
check(M.length === 5, 'five of them'); every(M, m => m.most < 6 && m.spot < 60, 'nobody is put anywhere, and nobody walks on the spot'); every(M, m => !m.away && Math.abs(m.light) < .001 && !m.sky && !m.loops && m.cam === null && !m.errors, 'and it is an ordinary day at the fair again');
await S.visit({ into: 2 }, F => { F.tick(60); F.PG.gesture('bow'); F.tick(20).strip('bow', 1.4, { n: 6, w: 200, h: 130 }); F.tick(120); F.PG.gesture('help'); F.strip('help', 2.4, { n: 6, w: 200, h: 130 }); });
done();
