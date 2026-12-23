// The chasm's rope bridges (src/emberdeep/48b-hands-b.js, 1): some of a level's bridges may fall, never the way with them (all of them gone at once, on forty levels); one lies on the straight way of the
// first visit; one of them bears him alone, and not a pack; three blows at a post part it, a blast at once, a light blow on its planks never; it falls plank after plank from where it broke, with whoever is
// on it, to the name of whose doing it is, each paid once, and nothing of the floor is painted again; he runs the last planks, or comes to hang on the lip and is on firm floor after; where the way needs it a
// lane stays. With the moves off, and in a race, there is none.
import { game, check, note, done, tap } from './lib.mjs';

const T = 16, G = await game({ depth: 3, keep: true, draw: 0 }), { X, ED } = G, H = X.hands, D = G.page.window.__edEdge;
let got = null; X.BUS.on('levelStart', ({ L }) => { got = L; }, 'global');
const visit = async (d, v = 1) => { ED.hero.visits = {}; ED.hero.visits[d] = v - 1; got = null; X.game.go('level', { depth: d }, { fade: 0 }); await G.until(() => got, 40); await G.step(2); return ED.L; };
const cellsOf = B => [...B.cells.keys()], mid = i => [(i % ED.L.map.w + .5) * T, (((i / ED.L.map.w) | 0) + .5) * T], pits = list => list.map(i => ({ cx: i % ED.L.map.w, cy: (i / ED.L.map.w) | 0, tag: 'pit' }));
/** the cells of a shortest way on foot from the landing to the waystone */
const way = L => { const m = L.map, w = m.w, at = p => Math.floor(p.y / T) * w + Math.floor(p.x / T), to = at(L.exit), prev = new Map([[at(L.start), -1]]), q = [at(L.start)]; for (let k = 0; k < q.length && q[k] !== to; k++) for (const j of [q[k] - 1, q[k] + 1, q[k] - w, q[k] + w]) if (!prev.has(j) && m.walkable(j % w, (j / w) | 0)) { prev.set(j, q[k]); q.push(j); } const out = new Set(); for (let c = to; c !== undefined && c !== -1; c = prev.get(c)) out.add(c); return out; };

// ---------- which, on forty levels ----------
{
  const cut = [], none = [], seen = { levels: 0, whole: 0, lane: 0 }; let first = null;
  const look = async (d, v) => { const L = await visit(d, v); if (!L.map.floorTags.some((t, i) => t === 'bridge' || t === 'span') || !D.spans(L).length && !D.bridges().length) return; const B = D.bridges(), all = B.flatMap(cellsOf); seen.levels++; if (!B.length && !(L.MKB_pads || []).length) none.push(d + '.' + v); for (const b of B) seen[b.side ? 'lane' : 'whole']++; const why = H.tryFloor(L, pits(all), { rooms: true }); if (why && why !== 'hero') cut.push(`${d}.${v} ${why}`); if (!first) { const W = way(L); first = B.some(b => cellsOf(b).some(i => W.has(i))); } };
  for (let v = 1; v <= 24; v++) await look(3, v); for (const v of [1, 2, 3, 4]) await look(13, v); for (let d = 16; d <= 75; d++) await look(d, 1);
  check(!cut.length, 'every rope bridge of a level gone at once, whole or its lane: the waystone and every room are still reached on foot', cut);
  check(first && seen.whole > 5 && seen.lane > 5 && !none.length, 'one lies on the straight way of the first visit, and every level that has bridges over the dark has one of rope', [first, seen, none]); note(`${seen.levels} levels with bridges over the dark: ${seen.whole} of rope that go whole, ${seen.lane} that keep a lane`);
}

// ---------- what it bears ----------
const fresh = async (want = b => !b.side) => { await visit(3, 1); ED.foes.length = 0; ED.corpses.length = 0; for (const t of ED.L.things) if (t.kind === 'HNB_lurk') t.dead = true; const B = D.bridges().find(want); G.hand(G.h); G.h.inv = 0; return B; };
const on = (B, s, a = 0) => D.point(B.S, s, a), mind = m => { m.arch = Object.assign(Object.create(m.arch), { ai() {} }); return m; }, broke = []; X.BUS.on('broke', e => broke.push(e), 'global'); const kills = []; X.BUS.on('kill', e => kills.push(e.tgt), 'global');
let B = await fresh(), h = G.h; { const lane = 0, [x, y] = on(B, -8, lane); G.put(h, x, y); let low = 0; for (let k = 0; k < 400 && D.along(B.S, h.x, h.y) < B.S.len + 6; k++) { G.push(h, B.S.ux, B.S.uy); await G.step(1); low = Math.min(low, D.low(h)); } G.push(h, 0, 0); check(!B.st && D.along(B.S, h.x, h.y) >= B.S.len + 6 && low < -1.5 && !broke.length, 'it bears him alone from end to end, and gives under his steps', [B.st, low]); }
{ for (let k = 0; k < 2; k++) mind(G.foe('husk', ...on(B, B.S.len * (.4 + k * .2)))); await G.step(240); const two = B.st; for (let k = 0; k < 3; k++) mind(G.foe('husk', ...on(B, B.S.len * (.3 + k * .2), k % 2 ? 6 : -6))); await G.step(20); const groan = B.strain; const n = await G.until(() => B.st, 200); check(!two && groan > .1 && !broke.length === false && n > 20 && broke.length === 1 && broke[0].what === 'bridge', 'two husks it holds; under five it groans half a second and goes, told once', [two, groan, n, broke.length]); }

{ const Q = await fresh(), C2 = Q.S.len; for (let k = 0; k < 6; k++) { const f = mind(G.foe('husk', ...on(Q, C2 * (.2 + k * .12)))); f.ai.aware = false; } await G.step(300); const asleep = Q.st; for (const f of ED.foes) f.ai.aware = true; G.put(G.h, ED.L.start.x + 900, ED.L.start.y + 900); await G.step(200); check(!asleep && !Q.st, 'a pack asleep on it is no weight, nor one that no hero is near', [asleep, Q.st]); }
broke.length = 0; kills.length = 0; B = await fresh(); h = G.h; G.put(h, ...on(B, -30)); for (let k = 0; k < 5; k++) mind(G.foe('husk', ...on(B, B.S.len * (.2 + k * .14), k % 2 ? 6 : -6))); await G.until(() => B.st, 300);

// ---------- how it falls ----------
{
  const m = ED.L.map, set0 = m.setFloor, painted = []; m.setFloor = function (...a) { painted.push(a); return set0.apply(this, a); }; const five = ED.foes.slice(), xp0 = h.xp, order = []; let left = B.cells.size;
  await G.step(400, () => { const n = cellsOf(B).filter(i => m.floorTags[i] === 'span').length; if (n < left) { order.push(left - n); left = n; } return B.st < 2; }); await G.step(360); m.setFloor = set0;
  check(B.st === 2 && order.length > 4 && cellsOf(B).every(i => m.floorTags[i] === 'pit' && !m.walkable(i % m.w, (i / m.w) | 0)), 'it goes bit by bit, till all of it is void', [B.st, order]); check(!painted.length, 'and nothing of the floor is painted again', painted.length);
  await G.step(400); check(five.every(f => !f.alive) && five.every(f => kills.filter(k => k === f).length === 1) && h.xp > xp0, 'whoever was on it is gone, each paid once, to the nearest hero', [five.map(f => f.alive), kills.length, h.xp - xp0]);
}

// ---------- blows ----------
const blow = (B1, t, o) => { t.onHit(Object.assign({ src: h, amount: 5, el: 'phys', tags: ['melee'], kb: 60 }, o)); };
B = await fresh(); h = G.h; { G.put(h, ...on(B, -30)); const post = B.posts.find(p => p.e === 0), end = B.posts.find(p => p.e === 1); blow(B, post); await G.step(30); blow(B, post); await G.step(30); blow(B, end); await G.step(30); const held = B.st, deck = ED.L.things.find(t => t.kind === 'HNB_deck' && t.of === B); for (let k = 0; k < 6; k++) { blow(B, deck); await G.step(30); } const light = B.st; blow(B, post); check(!held && !light && B.st === 1 && B.by === h, 'two blows at one end and one at the other it bears, and light ones on its planks; the third at one post is the last', [held, light, B.st]); await G.until(() => B.st === 2, 400); check(ED.L.things.every(t => t.of !== B || t.dead), 'its posts can be struck no more'); }
B = await fresh(); h = G.h; { const deck = ED.L.things.filter(t => t.kind === 'HNB_deck' && t.of === B)[1]; G.put(h, ED.L.start.x, ED.L.start.y); X.blast ? X.blast(deck.x, deck.y, 30, {}) : blow(B, deck, { tags: ['aoe', 'blast'], kb: 200 }); check(B.st === 1 && Math.abs(B.s0 - deck.s) < 1, 'a blast on it brings it down at once, from there', [B.st, B.s0, deck.s]); }

B = await fresh(); h = G.h; { const deck = ED.L.things.filter(t => t.kind === 'HNB_deck' && t.of === B)[1], slam = { tags: ['aoe', 'melee'], kb: 230 }; G.put(h, deck.x - B.S.ux * 48, deck.y - B.S.uy * 48); blow(B, deck, slam); const rim = B.st; await G.step(30); G.put(h, deck.x - 6, deck.y); blow(B, deck, slam); check(!rim && B.st === 1, 'a slam on it does as much; the rim of one that comes down elsewhere (a pad\'s landing) nothing', [rim, B.st]); }

// ---------- with him on it ----------
for (const [what, go] of [['he runs it: the last planks go as he leaves them, and he stands on the rock', true], ['he stands: he comes to hang on the lip, and is up again on firm floor', false]]) {
  B = await fresh(); h = G.h; const hp = h.hp, [x, y] = on(B, B.S.len - (go ? 34 : 44)); G.put(h, x, y, Math.atan2(B.S.uy, B.S.ux)); blow(B, B.posts.find(p => p.e === 0), { tags: ['aoe', 'blast'], kb: 200 }); let hung = false, near = 1e9; if (go) G.push(h, B.S.ux, B.S.uy);
  await G.step(420, () => { if (h.act && h.act.name === 'MOV_hang') hung = true; if (B.st === 1 && h.z >= 0) near = Math.min(near, D.along(B.S, h.x, h.y) - B.f[1]); if (go && D.along(B.S, h.x, h.y) > B.S.len + 16) G.push(h, 0, 0); }); await G.step(300);
  check(h.alive && hung !== go && X.botWalkable(ED.L, h.x, h.y) && !h.z && h.hp >= hp * .99, what, [hung, h.x, h.y, h.z, h.hp / hp]); if (go) check(near < 26, 'the break is at his heels all the way', near);
}
{ let L1 = null, lane = null; for (let v = 1; v < 24 && !lane; v++) { L1 = await visit(3, v); lane = D.bridges().find(b => b.side); } const hold = lane.S.C.filter(i => !lane.cells.has(i)); G.put(G.h, L1.start.x, L1.start.y); G.hand(G.h); blow(lane, lane.posts[0] || ED.L.things.find(t => t.kind === 'HNB_deck' && t.of === lane), { tags: ['blast'], kb: 220 }); await G.until(() => lane.st === 2, 500); check(lane.st === 2 && hold.length && hold.every(i => L1.map.walkable(i % L1.map.w, (i / L1.map.w) | 0)) && H.tryFloor(L1, []) !== 'way', 'of one the way needs a lane goes and a lane stays', [lane.st, hold.length]); }

// ---------- where there is none ----------
{ const Q = await game({ depth: 3, keep: true, search: '?moves=off', draw: 0 }); check(!Q.L.things.some(t => /^HNB_/.test(t.kind)) && !Q.L.map.floorTags.includes('span'), 'with the moves off nothing of it is there'); }
done();
