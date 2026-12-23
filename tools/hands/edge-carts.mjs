// The mine's ore carts (src/emberdeep/48b-hands-b.js, 3): each stands where the ride from it is a long one, one of them near the way; the use puts him in and it gathers way, straight over a turntable, or round
// it where he pushes; who stands on the rails flies off to the side, to his name; a press strikes to the side somebody is on; his roll leaps off it and it runs on alone; at the end he is thrown, and lies a moment,
// or rolls where he pressed; a cart that meets another sends it on; it stays where it came to and can be ridden back. However a ride ends, on any rail of any mine, he stands on open floor and the cart on a rail.
import { game, check, note, done, tap } from './lib.mjs';

const T = 16, G = await game({ depth: 8, keep: true, draw: 0 }), { X, ED } = G, D = G.page.window.__edEdge; let got = null; X.BUS.on('levelStart', ({ L }) => { got = L; }, 'global');
const visit = async (d, v = 1) => { ED.hero.visits = {}; ED.hero.visits[d] = v - 1; got = null; X.game.go('level', { depth: d }, { fade: 0 }); await G.until(() => got, 40); await G.step(2); ED.foes.length = 0; G.hand(G.h); G.h.inv = 0; return ED.L; }, DIR = [[1, 0], [0, 1], [-1, 0], [0, -1]];
const heard = []; for (const e of ['mounted', 'leaptOff', 'thrownOff']) X.BUS.on(e, () => heard.push(e), 'global'); const kills = []; X.BUS.on('kill', e => kills.push(e.tgt), 'global');
const stand = (h, C, d) => { const [a, b] = DIR[d === undefined ? C.d0 : d]; for (const k of [1, -1]) { const x = C.x - b * 15 * k, y = C.y + a * 15 * k; if (X.botWalkable(ED.L, x, y)) { G.put(h, x, y, Math.atan2(b, a)); return; } } G.put(h, C.x - a * 16, C.y - b * 16); }, onRail = C => ED.L.map.floorTags[Math.floor(C.y / T) * ED.L.map.w + Math.floor(C.x / T)] === 'rail';

// ---------- where they stand ----------
{ const bad = [], runs = []; let carts = 0, mines = 0; for (const [d, v] of [...Array.from({ length: 12 }, (_, i) => [8, i + 1]), ...Array.from({ length: 60 }, (_, i) => [16 + i, 1])]) { const L = await visit(d, v); if (L.rec.theme !== 'mine' || !L._wrd.some(Boolean)) continue; mines++; const all = D.carts(); carts += all.length; for (const C of all) { const n = Math.max(...D.railWays(L, C.i, null).map(k => D.railRun(L, C.i, k))); runs.push(n); if (n < D.CT.run || !onRail(C)) bad.push([d, v, n]); } if (!all.length) bad.push([d, v, 'none']); if (L.things.some(t => t.deco === 'cart' && !t.hidden)) bad.push([d, v, 'a dressing cart']); }
  check(!bad.length, 'every mine with rails has a cart, each on a rail with a ride of five cells and more before it', bad); note(`${mines} mines, ${carts} carts, the longest straight way before one: ${Math.min(...runs)} to ${Math.max(...runs)} cells`); }

// ---------- a ride ----------
let L = await visit(8, 1), h = G.h, C = D.carts().map(c => [c, D.railRun(L, c.i, D.railWays(L, c.i, null)[0])]).sort((a, b) => b[1] - a[1])[0][0]; const far = (a, b) => Math.hypot(a.x - b.x, a.y - b.y), alone = keep => { for (const t of L.things) if (t.kind === 'HNB_cart' && t !== keep) t.dead = true; };
{
  alone(C); stand(h, C); await G.step(3); const u = X.hands.useOf(h), x0 = C.x, y0 = C.y, [a, b] = DIR[C.d0], foes = [40, 62, 84].map((s, k) => G.foe('husk', C.x + a * s - b * (k - 1) * 4, C.y + b * s + a * (k - 1) * 4, { hp: 60 })), big = G.foe('husk', C.x + a * 130, C.y + b * 130, { hp: 1 }); foes.push(big);
  await tap(G, h); const inn = await G.until(() => heard.includes('mounted'), 90); let top = 0, side = 0, still = 0; await G.step(150, () => { top = Math.max(top, C.v); if (h.act && h.act.name === 'HNB_ride') { if (far(h, C) > 4 || h.act.z < 3) side++; } });
  check(/Ride/.test(String(u && u.text)) && inn > 20 && inn < 60 && !side && far(C, { x: x0, y: y0 }) > 90 && top > X.TUNE.cartSpeed * .9, 'the use says so; he hops in, it goes, and he goes with it', [u && u.text, inn, side, far(C, { x: x0, y: y0 }), top]);
  const off = foes.filter(f => f.alive || kills.includes(f)).map(f => Math.abs((f.x - x0) * b - (f.y - y0) * a)); check(foes.every(f => f.hp < f.maxHp) && off.filter(d => d > 9).length >= 3 && kills.includes(big), 'four on the rails are struck and thrown off to the side; one it kills is slain', [foes.map(f => f.hp / f.maxHp), off]); void still;
  await G.until(() => !h.act || h.act.name !== 'HNB_ride', 900); const thrown = heard.includes('thrownOff'), at = [C.x, C.y]; let air = 0; await G.step(240, () => { air = Math.max(air, h.z || 0); }); await G.step(120);
  check(thrown && air > 12 && !h.act && !h.z && X.botWalkable(L, h.x, h.y) && h.alive && onRail(C) && !C.v && far(C, { x: at[0], y: at[1] }) < 1, 'at the end he is thrown through the air and is on his feet again on open floor; the cart stays', [thrown, air, h.act && h.act.name, h.z, C.v]);
  ED.foes.length = 0; stand(h, C); await G.step(80); const x1 = C.x, y1 = C.y, v = X.hands.useOf(h); await tap(G, h); await G.step(160); check(!!v && far(C, { x: x1, y: y1 }) > 60, 'and is ridden back', [!!v, far(C, { x: x1, y: y1 })]);
}

// ---------- his blows, and his leap ----------
{
  L = await visit(8, 1); h = G.h; C = D.carts().map(c => [c, D.railRun(L, c.i, D.railWays(L, c.i, null)[0])]).sort((a, b) => b[1] - a[1])[0][0]; alone(C); stand(h, C); await G.step(3); await tap(G, h); await G.step(90); const swings = []; X.BUS.on('strike', e => swings.push(e.act.rig.leanOut), 'level'); const [a, b] = DIR[C.d0];
  const hit = []; for (const k of [1, -1]) { const f = G.foe('husk', C.x + a * 34 - b * 21 * k, C.y + b * 34 + a * 21 * k); f.arch = Object.assign(Object.create(f.arch), { ai() {} }); const hp = f.hp; await G.until(() => (f.x - C.x) * a + (f.y - C.y) * b < 16, 60); G.press(h, 's0'); await G.step(36); hit.push(f.hp < hp); }
  check(hit.every(Boolean) && swings[0] === 1 && swings[1] === -1, 'a press strikes to the side somebody is on, right and left', [hit, swings]);
  heard.length = 0; const run = C.v; G.press(h, 'dodge'); await G.step(4); const out = h.act && h.act.name, x = C.x, y = C.y; await G.step(100); check(heard.join() === 'leaptOff' && out === 'HNB_leap' && !C.rider && run > 150 && far(C, { x, y }) > 60 && X.botWalkable(L, h.x, h.y), 'his roll leaps off it, and it runs on alone', [heard, out, run, far(C, { x, y })]);
}

// ---------- a bend, and two carts on one track ----------
{
  L = await visit(8, 1); h = G.h; const w = L.map.w, cross = [...L._wrd].map((v, i) => (v === 3 ? i : -1)).filter(i => i >= 0); let done1 = null; C = D.carts()[0]; alone(C); ED.foes.length = 0;
  for (const i of cross) for (const d of [0, 1, 2, 3]) { if (done1) break; const s = i - (DIR[d][0] + DIR[d][1] * w) * 6, e = (d + 1) & 3; if (D.railRun(L, s, d) < 8 || D.railRun(L, i, e) < 3) continue; Object.assign(C, { i: s, d0: d, d1: d, u: 8, v: 0, x: (s % w + .5) * T, y: (((s / w) | 0) + .5) * T }); stand(h, C, d); G.push(h, ...DIR[d]); await G.step(2); await tap(G, h); await G.step(50); G.push(h, ...DIR[e]); await G.until(() => C.d0 === e, 200); await G.step(20); done1 = [C.d0 === e, Math.abs((C.ang - e * Math.PI / 2 + 9 * Math.PI) % (2 * Math.PI) - Math.PI)]; }
  check(done1 && done1[0] && done1[1] < .4, 'where two tracks cross it goes the way he pushes, and has turned with it', done1); G.push(h, 0, 0);
  L = await visit(8, 1); h = G.h; ED.foes.length = 0; const two = D.carts(), A = two[0], B = two[1]; for (const t of two.slice(2)) t.dead = true; const d = D.railWays(L, A.i, null)[0], j = A.i + (DIR[d][0] + DIR[d][1] * w) * 5; Object.assign(B, { i: j, d0: (d + 2) & 3, d1: (d + 2) & 3, u: 8, v: 0, x: (j % w + .5) * T, y: (((j / w) | 0) + .5) * T }); stand(h, A, d); G.push(h, ...DIR[d]); await G.step(2); await tap(G, h); G.push(h, 0, 0); const bx = B.x, by = B.y; await G.step(140); check(far(B, { x: bx, y: by }) > 40 && B.v > 0 && far(A, B) > 14, 'a cart that stands on the track is sent on before it', [far(B, { x: bx, y: by }), B.v, far(A, B)]);
}

// ---------- every ride of a dozen mines ----------
{
  const bad = []; let n = 0; const mines = [[8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 6]]; let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (const [d, v] of mines) { L = await visit(d, v); h = G.h; for (const c of D.carts()) for (const w of D.railWays(L, c.i, null)) { if (!L.things.includes(c)) continue; ED.foes.length = 0; c.rest = 0; c.v = 0; stand(h, c, w); G.push(h, ...DIR[w]); await G.step(2); if (!D.ride(h, c)) { bad.push([d, v, 'no ride']); continue; } n++; const out = 40 + Math.floor(rnd() * 260); let k = 0; await G.step(700, () => { if (++k === out && h.act && h.act.name === 'HNB_ride') G.press(h, 'dodge'); if (k % 40 === 0) G.push(h, ...DIR[Math.floor(rnd() * 4)]); return !!(h.act || c.v); }); G.push(h, 0, 0); await G.step(30); if (h.act || h.z || !X.botWalkable(L, h.x, h.y) || !onRail(c) || c.rider || !h.alive) bad.push([d, v, h.act && h.act.name, h.z, h.x / T, h.y / T]); } }
  check(!bad.length && n > 20, 'however a ride ends, he stands on open floor and the cart on its rails', [n, bad.slice(0, 4)]); note(`${n} rides`);
}
done();
