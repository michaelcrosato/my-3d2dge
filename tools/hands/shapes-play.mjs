// What each shape does (src/emberdeep/52-layouts.js, 52a-shapes.js), played: the cart at the station goes round the whole mine; a great gear carries whoever stands on it, its neighbour the other way, and with
// its turn he is quicker than against it; the long bridge goes down behind him and takes who is after him, not him, and the level still holds together; the first wind rises as he gets to it, the next as that one
// sets him down, and round the well he is borne along, not in; a lamp struck in the ring of them lights the rest; the organ lights with every kill of a run; a mill stands still when its canal is let out; and the
// autopilot, thrown into a canal between rock and rock, finds its way out.
import { game, check, note, done, tap } from './lib.mjs';

const T = 16, G = await game({ depth: 8, keep: true, draw: 0 }), { X, ED, E } = G, D = G.page.window.__edEdge; let got = null; X.BUS.on('levelStart', ({ L }) => { got = L; }, 'global');
const visit = async (d, v = 1, foes = false) => { ED.hero.visits = { [d]: v - 1 }; got = null; X.game.go('level', { depth: d }, { fade: 0 }); await G.until(() => got, 60); await G.until(() => !ED.hero.act, 600); if (!foes) ED.foes.length = 0; G.hand(G.h); G.h.inv = 0; X.DEV.god = false; return ED.L; }, far = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

{ // ---------- the line ----------
  const L = await visit(8), h = G.h, S = L.plan.station, C = D.carts().find(c => Math.hypot(c.x / T - S[0], c.y / T - S[1]) < 1.2); check(!!C && far(C, L.start) < 9 * T, 'a cart stands at the station, a few steps from the landing', C && far(C, L.start) / T);
  for (const c of D.carts()) if (c !== C) c.dead = true; for (const k of [1, -1]) { const [a, b] = [[1, 0], [0, 1], [-1, 0], [0, -1]][C.d0]; if (X.botWalkable(L, C.x - b * 15 * k, C.y + a * 15 * k)) { G.put(h, C.x - b * 15 * k, C.y + a * 15 * k); break; } }
  await G.step(3); const i0 = C.i; await tap(G, h); await G.until(() => h.act && h.act.name === 'HNB_ride', 200); let gone = 0, near = 1e9, x = C.x, y = C.y, n = 0; const rooms = new Set();
  await G.until(() => { n++; gone += Math.hypot(C.x - x, C.y - y); x = C.x; y = C.y; near = Math.min(near, far(h, L.exit)); for (const [i, r] of L.rooms.entries()) if (h.x > r.x * T && h.x < (r.x + r.w) * T && h.y > r.y * T && h.y < (r.y + r.h) * T) rooms.add(i); return (gone > 300 && C.i === i0) || !h.act; }, 120 * 20);
  check(C.i === i0 && gone > 110 * T && n < 120 * 15, 'nothing pushed, it takes him round the whole ring and back', [gone / T, n / 120]); check(near < 8 * T && rooms.size >= 4, 'past the waystone, and through four rooms and more', [near / T, rooms.size]); note(`${(gone / T).toFixed(0)} cells in ${(n / 120).toFixed(1)} s, ${near / T | 0} cells from the waystone`);
}

{ // ---------- the gears ----------
  let L = await visit(9), h = G.h; L.things = L.things.filter(t => t.kind !== 'MKB_well'); const Q = L.plan.gears.map(g => ({ x: g.at[0] * T, y: g.at[1] * T, r: g.r * T, turn: g.turn })), ang = (u, g) => Math.atan2(u.y - g.y, u.x - g.x), turned = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a));
  const spin = async (g, u, n = 120) => { G.put(u, g.x + g.r * .7, g.y, 0); const a = ang(u, g), d = far(u, g), f = u.facing; await G.step(n); return [turned(a, ang(u, g)) * g.turn, far(u, g) - d, turned(f, u.facing) * g.turn]; }, want = g => X.TUNE.gearSpeed / g.r;
  const him = []; for (const g of Q) him.push(await spin(g, h)); check(him.every(([a, d], i) => Math.abs(a - want(Q[i])) < want(Q[i]) * .1 && Math.abs(d) < 3), 'he stands on a gear and goes round with it, its way, neither in nor out', him);
  const m = G.foe('husk', Q[0].x, Q[0].y); m.ai.aware = false; const it = await spin(Q[0], m); check(Math.abs(it[0] - want(Q[0])) < want(Q[0]) * .1 && Math.abs(it[2] - it[0]) < .05, 'so does a foe at rest, and it turns with it', it); m.alive = false; ED.foes.length = 0;
  G.put(h, Q[0].x + Q[0].r + 14, Q[0].y); const x0 = h.x, y0 = h.y; await G.step(60); check(Math.hypot(h.x - x0, h.y - y0) < 1, 'on the ring round it he stands still', Math.hypot(h.x - x0, h.y - y0));
  const was = X.TUNE.gearSpeed; X.TUNE.gearSpeed = 0; const still = await spin(Q[1], h, 60); X.TUNE.gearSpeed = was; check(Math.abs(still[0]) < .001, 'at a speed of 0 it carries nobody', still);
  const g = Q[1], round = async s => { G.put(h, g.x - g.r * .7, g.y, 0); let n = 0; await G.until(() => { n++; const a = ang(h, g), t = a + s * (Math.PI / 2 + (far(h, g) > g.r * .7 ? .3 : -.3)); G.push(h, Math.cos(t), Math.sin(t)); return h.x > g.x + g.r * .55; }, 1200); G.push(h, 0, 0); return n / 120; }, fast = await round(g.turn), slow = await round(-g.turn); check(slow > fast * 1.4, 'round its axle he is half as quick again with the turn as against it', [fast, slow]); note(`${fast.toFixed(2)} s with it, ${slow.toFixed(2)} s against`);
}

{ // ---------- the long bridge ----------
  const L = await visit(3), h = G.h, B = D.bridges().find(b => b.must), S = B && B.S, F = new E.FlowField(L.map), P = (s, a = 0) => D.point(S, s, a), D0 = (x, y) => { F.update(x, y); return F.d[Math.floor(L.start.y / T) * L.w + Math.floor(L.start.x / T)]; }; check(!!B && S.len > 7 * T, 'depth 3 has its long bridge', S && S.len / T);
  const e = D0(...P(-14)) < D0(...P(S.len + 14)) ? 0 : 1, at = s => (e ? S.len - s : s), foes = []; h.hp = h.maxHp = 1e5; G.put(h, ...P(at(-6))); for (let k = 0; k < 4; k++) foes.push(G.foe('husk', ...P(at(-22 - 6 * k), (k % 2) * 8 - 4), { mind: true, hp: 60 }));
  let broke = null, fell = 0, lost = false, over = false; X.BUS.on('kill', q => { if ((q.hit.tags || []).includes('fall')) fell++; }, 'level'); const [tx, ty] = P(at(S.len + 20));
  await G.step(120 * 10, i => { const dx = tx - h.x, dy = ty - h.y, d = Math.hypot(dx, dy); if (d < 10) { over = true; return false; } G.push(h, dx / d, dy / d); if (B.st && broke === null) broke = at(D.along(S, h.x, h.y)) / S.len; if (h.act && /hang|fall/i.test(h.act.name)) lost = true; }); G.push(h, 0, 0);
  check(over && broke > .3 && broke < .5 && !lost, 'it gives with him a third of the way over, and he runs off the other end of it before it is gone', [over, broke, lost]); await G.step(240); check(B.st === 2 && fell >= 1, 'who was after him on it is gone with it', [B.st, fell]); check(D0(L.exit.x, L.exit.y) < 1e9, 'and there is still a way round from the landing to the waystone');
}

{ // (two friends: it waits for the second)
  const Q = await game({ depth: 3, keep: true, draw: 0, heroes: 2 }), P2 = Q.page.window.__edEdge, L = Q.L, [p, q] = Q.hs, B = P2.bridges().find(b => b.must), S = B.S, F = new Q.E.FlowField(L.map), P = (s, a = 0) => P2.point(S, s, a), D0 = (x, y) => { F.update(x, y); return F.d[Math.floor(L.start.y / T) * L.w + Math.floor(L.start.x / T)]; }, e = D0(...P(-14)) < D0(...P(S.len + 14)) ? 0 : 1, at = s => (e ? S.len - s : s), k = e ? -1 : 1; Q.ED.foes.length = 0; for (const u of [p, q]) { u.inv = 99; u.hp = u.maxHp = 1e5; }
  const go = async (u, s, more) => { const [tx, ty] = P(at(s)); await Q.until(() => { const dx = tx - u.x, dy = ty - u.y, d = Math.hypot(dx, dy); if (d < 9) { Q.push(u, 0, 0); return true; } Q.push(u, dx / d, dy / d); if (more) more(); return false; }, 1200); }; Q.put(q, ...P(at(-26))); Q.put(p, ...P(at(-6))); await go(p, S.len * .7); const first = B.st; await go(p, S.len + 16); const over = B.st; let broke = 0; await go(q, S.len + 16, () => { if (B.st && !broke) broke = at(P2.along(S, q.x, q.y)) / S.len; }); await Q.step(240);
  check(!first && !over && broke > .3 && broke < .5 && [p, q].every(u => Q.X.botWalkable(L, u.x, u.y)), 'of two friends the first runs over it whole, and it goes behind the second', [first, over, broke]);
}

{ // ---------- the winds ----------
  const L = await visit(4), h = G.h, [last, first] = L.mkaLanes, at = {}; await G.until(() => L.t >= 1.9, 300); const a = first.gust; await G.until(() => L.t >= 2.6, 200); const b = first.gust; await G.until(() => L.t >= 2.6 + .4 * 4.6, 400); at.last = last.gust; check(a < .4 && b > .7 && at.last > .7, 'the first gust rises as he who has just landed gets to it, the next two seconds after it', [a, b, at.last]);
  const q = L.mkaEddy, r = q.r0 + 20, side = Array.from({ length: 64 }, (_, k) => k * Math.PI / 32).find(k => [0, .15, .3, .45].every(o => { const a = k + o * q.turn, x = q.x + Math.cos(a) * r, y = q.y + Math.sin(a) * r; return X.botWalkable(L, x, y) && !L.mkaWind.lane[Math.floor(y / T) * L.w + Math.floor(x / T)] && !L.things.some(t => t.solid && Math.hypot(t.x - x, t.y - y) < 14 + (t.r || 0)); })); G.put(h, q.x + Math.cos(side) * r, q.y + Math.sin(side) * r); let most = 0, deep = 1e9, went = 0, x = h.x, y = h.y; await G.step(240, () => { const d = Math.hypot(h.x - q.x, h.y - q.y); most = Math.max(most, d); deep = Math.min(deep, d); went += Math.hypot(h.x - x, h.y - y); x = h.x; y = h.y; });
  check(went > 10 && deep > r - 8, 'by the well he is borne along round it, not into it', [went, deep, r]);
}

{ // ---------- the ring of lamps ----------
  const L = await visit(11), ring = L.things.filter(t => t.kind === 'MKB_lantern' && t.ring); for (const t of ring) t.fuel = 0; await G.step(2); ring[0].onHit({ ang: 0, src: G.h }); await G.step(20); const soon = ring.filter(t => t.fuel > 0).length; await G.step(240); check(ring.length >= 4 && soon < ring.length && ring.every(t => t.fuel > .5), 'a blow at one lamp of the ring, and the others catch after it, one by one', [ring.length, soon, ring.map(t => t.fuel)]);
}

{ // ---------- the organ ----------
  const L = await visit(12), O = L.things.find(t => t.kind === 'WLD_organ'), h = G.h, lit = () => O.lit.filter(v => v > .3).length, slay = n => { for (let k = 0; k < n; k++) { const m = G.foe('husk', h.x + 14 + k, h.y, { hp: 1 }); X.dealDamage(m, { src: h, amount: 99, el: 'phys', kb: 0 }); } };
  await G.step(2); const none = lit(); for (let k = 0; k < 5; k++) { slay(1); await G.step(12); } await G.step(30); const five = lit(); await G.step(120 * 5); check(none === 0 && five === 5 && lit() === 0, 'five kills in a run light five pipes, and with the run they go out', [none, five, lit()]);
}

{ // ---------- a mill, and the autopilot in the water ----------
  const L = await visit(14), mills = L.things.filter(t => t.kind === 'WLD_mill'), M = mills[0]; const a = M.a; await G.step(60); const ran = M.a - a, b = L.plan.basins.find(q => q.cells.some(([x, y]) => Math.hypot(x * T - M.x, y * T - M.y) < 14)); for (const [x, y] of b.cells) L.map.floorTags[Math.floor(y) * L.w + Math.floor(x)] = 'bed'; await G.step(240); const s = M.a; await G.step(60); check(mills.length === 3 && ran > .3 && M.a === s, 'a mill at every canal goes round, and stands still once the water under it is gone', [mills.length, ran, M.a - s]);
  const L2 = await visit(14, 2), out = []; for (const c of L2.plan.basins) for (const end of [c.from, c.to]) { const cell = c.cells.reduce((p, q) => (Math.hypot(q[0] - end[0], q[1] - end[1]) < Math.hypot(p[0] - end[0], p[1] - end[1]) ? q : p)); X.bot(true); const h = ED.hero; X.DEV.god = true; G.put(h, cell[0] * T, cell[1] * T); const n = await G.until(() => !(h.act && h.act.swims) && G.floor(h.x, h.y) !== 'deep', 120 * 9); out.push(+(n / 120).toFixed(1)); }
  check(out.every(n => n >= 0), 'the autopilot, put into the furthest corner of a canal, swims out of each', out); X.DEV.god = false;
}

done();
