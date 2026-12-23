/* =============================================================================
 * EDGES, RAILS AND CHAINS: what hands find to do with a drop, a cart and what hangs from the dark (docs/HANDOFF-HANDS.md, B4b; DESIGN.md, Hands: edges, rails and
 * chains). Four things, each a depth's own element taken in his hands. Every one is met by itself, says what it is by how it looks, and answers the blows he has.
 * None of it is there with the moves off, in a race's round, in a clip or a moment that does not ask for it by name (hands: ['bridges'], 17-hands.js, 1), or in versus.
 *
 * 1. ROPE BRIDGES (placer 'bridges'; the things HNB_bridge, HNB_post, HNB_deck). Wherever a level's bridges go over the dark (the chasm of depth 3, the spires of 13, every mix past the plan with
 *    islands or a ring in it) about half of them, three at the most, are of rope and plank and may fall: one of them on the straight way where one there can.
 *    WHICH: a bridge goes whole where the level holds together without it and without every other that may go, all of them tried at once (tryFloor, rooms: true); of one the way needs a lane goes and
 *    a lane stays, the theme's own planks (HNB_lane). None where a launch pad sets him down. Its cells are laid as the tag 'span', so nothing is painted again as they go.
 *    WHAT BRINGS ONE DOWN: TUNE.bridgeCuts blows at a post at one end, or heavy ones on the planks; a slam on it, a blast; more weight than TUNE.bridgeHolds of monsters awake and after him, for
 *    half a second in which it groans (a lane bears less). He alone never: it gives and creaks under him and sheds dust, which is its sign.
 *    HOW IT GOES: a crack, a fifth of a second, then plank after plank from there to both ends, whoever stands on them with them, to the name of whose doing it is (B.by, m.flungBy). Behind a hero who
 *    runs it keeps to his heels; one whose plank goes comes to hang from the rock ahead (MOV_hang) and climbs up. Its state: st 0 whole, 1 going, 2 gone; f: how far the break has come either way.
 *
 * 2. FINGERS ON THE EDGE (placer 'fingers'; the foe acts 'fingers' and 'totters'; the use 'stamp'). HNB_catches(L, m) is asked wherever a monster goes over the side, whoever sent it (46-mechanics-a.js,
 *    30-monsters-core.js): one with a person's body (HNB_hands) catches the lip TUNE.lipCatch of the time, hangs by it TUNE.lipHang seconds, scrabbling, and falls by itself: the fall stays won.
 *    A heel on its fingers (use) or any blow sends it down before that, and pays: gold, a roll back, an execution's life, BUS 'execute' { how: 'stamp' }. Only a champion or a rare climbs back.
 *    Another part that wants one to hang there: HNB_hang(L, m, to, 'falls' | 'climbs', { secs, from }), to: open floor by the lip, { x, y }; HNB_loose(m, by) has it let go.
 *    A shove that ends within HNB_FG.brink of the drop leaves him tottering half a second (HNB_brinks): any touch, a blow or a shoulder, sends him over; let be he finds his feet.
 *    Under a bridge on the way some wait (HNB_lurk): as he comes to its middle hands come up over both its edges, and what they belong to after them, but for those he has trodden on.
 *
 * 3. THE ORE CART (placer 'carts'; HNB_cart, HNB_buffer; the use 'ride'). The mine's rails (51-themes.js WLD_rails: L._wrd, 1 along x, 2 along y, 3 a turntable) and its carts, set out where the ride is long, one near the
 *    way. He hops in and it runs off the way he pushes, else the longer way, to TUNE.cartSpeed; over a turntable it goes straight on, or the way he holds. Whoever is on the rails is thrown off to the side
 *    (TUNE.cartHit; heavies slow it, a boss stops it), another cart is sent on. A press strikes to the side somebody is on; his roll or the use button leaps off, and it runs on alone; at the
 *    end it stops on its nose and he is thrown, flat on his back unless he pressed his roll in the air. It stays where it came to and can be ridden from there.
 *
 * 4. CHAINS AND CAGES (placer 'chains'; HNB_chain, HNB_cage, HNB_ring; the use 'whirl'; the foe act 'caged'). Where a theme hangs chains about (crypt, forge, clockworks, ossuary; a hoist's in the mine) some come
 *    down to his hands: he goes round one, boots out, through everyone (TUNE.chainHit), lets go the way he pushes and rolls out of it. A cage hangs from a chain that runs down to a ring on a stone:
 *    a blow at the ring brings it down on whoever is under it (TUNE.cageHit), and shuts in for three seconds whoever lives.
 *
 * What everybody sees of it in a shared world: a bridge, a cart, a chain and a cage by their records (the end of this file); a hero's own ride, swing and stamp run on his own copy at once and by the
 * host's hero of him; the makers HNB_slips, HNB_trod and HNB_bump show what they strike. For tests: window.__edEdge.
 * ============================================================================= */

/* ---------- 1. ROPE BRIDGES ---------- */
/** pitch, over: a plank every so many units, and how far past either end the first lies on the rock; post: how high the hand rope is made fast; snap: between the crack and
 *  the first plank's fall (s); run: how fast it goes from there to either side (u/s); heel: how close behind a hero who runs it comes; g, deep: how the planks fall, and how far
 *  they are seen; tell: how long too great a weight is borne (s) */
const HNB_BR = { pitch: 5.2, over: 7, post: 13, snap: .22, run: 150, heel: 9, g: 430, deep: 120, tell: .6 };
const HNB_next = (W, i) => [i - 1, i + 1, i - W, i + W], HNB_mid = (W, i) => [(i % W + .5) * T16, (((i / W) | 0) + .5) * T16];
/** how far along a bridge's line (S) a point is, and how far to its side (+ to the right of who goes from its first end to its second) */
const HNB_along = (S, x, y) => (x - S.ox) * S.ux + (y - S.oy) * S.uy, HNB_across = (S, x, y) => (y - S.oy) * S.ux - (x - S.ox) * S.uy;
const HNB_point = (S, s, a) => [S.ox + S.ux * s - S.uy * a, S.oy + S.uy * s + S.ux * a];
/** the level's bridges, each between two places: { C: its cells, ends: [[cells of firm floor at its first end], [at its second]], ox, oy: where its line begins, ux, uy: the way it
 *  goes, len } */
function HNB_spans(L0) {
  const m = L0.map, W = m.w, tg = m.floorTags, n = W * m.h, seen = new Uint8Array(n), out = [], firm = j => j >= 0 && j < n && tg[j] !== 'bridge' && m.walkable(j % W, (j / W) | 0);
  for (let s = 0; s < n; s++) {
    if (tg[s] !== 'bridge' || seen[s]) continue;
    const C = [s]; seen[s] = 1; for (let k = 0; k < C.length; k++) for (const j of HNB_next(W, C[k])) if (tg[j] === 'bridge' && !seen[j] && m.walkable(j % W, (j / W) | 0)) { seen[j] = 1; C.push(j); }
    if (C.length < 6) continue;   // (a step between two rocks)
    let dark = 0, dry = 0; for (const i of C) for (const j of HNB_next(W, i)) if (tg[j] === 'pit') dark++; else if (tg[j] !== 'bridge' && m.cells[j]) dry++; else if (tg[j] === 'deep' || tg[j] === 'water' || tg[j] === 'lava') dry++; if (dark < 8 || dry > dark) continue;   // (over water, or between walls)
    let x = 0, y = 0, xx = 0, yy = 0, xy = 0; for (const i of C) { const [a, b] = HNB_mid(W, i); x += a; y += b; xx += a * a; yy += b * b; xy += a * b; }
    const k = C.length, th = .5 * Math.atan2(2 * (xy / k - x * y / k / k), xx / k - x * x / k / k - yy / k + y * y / k / k), S = { C, ox: x / k, oy: y / k, ux: Math.cos(th), uy: Math.sin(th) };
    const rims = [...new Set(C.flatMap(i => HNB_next(W, i)))].filter(firm).map(i => [i, HNB_along(S, ...HNB_mid(W, i))]), A = rims.filter(q => q[1] < 0), B = rims.filter(q => q[1] >= 0); if (!A.length || !B.length) continue;
    const mean = l => l.reduce((a, q) => a + q[1], 0) / l.length, a = mean(A) + 8, b = mean(B) - 8; if (b - a < 24) continue;
    S.ends = [A.map(q => q[0]), B.map(q => q[0])]; S.ox += S.ux * a; S.oy += S.uy * a; S.len = b - a; out.push(S);
  }
  return out;
}
/** the cells of a shortest way on foot from the landing to the waystone */
function HNB_way(L0) {
  const m = L0.map, W = m.w, at = p => Math.floor(p.y / T16) * W + Math.floor(p.x / T16), from = at(L0.start), to = L0.exit ? at(L0.exit) : -1, prev = new Map([[from, -1]]), q = [from], out = new Set();
  for (let k = 0; k < q.length && q[k] !== to; k++) for (const j of HNB_next(W, q[k])) if (!prev.has(j) && m.walkable(j % W, (j / W) | 0)) { prev.set(j, q[k]); q.push(j); }
  for (let c = to; c !== undefined && c !== -1; c = prev.get(c)) out.add(c); return out;
}
/** of a bridge the way needs, the cells that may go: all but one lane from end to end, kept on the side away from `side` (1, -1); null: it has no second lane there */
function HNB_lane(L0, S, side) {
  const W = L0.map.w, mine = new Set(S.C), cost = new Map(S.C.map(i => [i, 1 + 4 * clamp(.5 + side * HNB_across(S, ...HNB_mid(W, i)) / 22, 0, 1)])), D = new Map(), prev = new Map(), open = new Set(), ends = S.ends.map(l => new Set(l)), by = (i, k) => HNB_next(W, i).some(j => ends[k].has(j));
  for (const i of S.C) if (by(i, 0)) { D.set(i, cost.get(i)); open.add(i); }
  let last = -1;
  while (open.size) {
    let b = -1; for (const i of open) if (b < 0 || D.get(i) < D.get(b)) b = i; open.delete(b); if (by(b, 1)) { last = b; break; }
    for (const j of HNB_next(W, b)) if (mine.has(j)) { const d = D.get(b) + cost.get(j); if (!(d >= D.get(j))) { D.set(j, d); prev.set(j, b); open.add(j); } }
  }
  if (last < 0) return null; const stay = new Set(); for (let i = last; i !== undefined; i = prev.get(i)) stay.add(i);
  const go = S.C.filter(i => !stay.has(i)), s = go.map(i => HNB_along(S, ...HNB_mid(W, i))); return go.length >= 4 && Math.max(...s) - Math.min(...s) > S.len * .5 ? go : null;
}
/** some of a level's bridges are of rope: about half, three at the most, one of them on the straight way where one there can go. One may go whole where the level holds together
 *  without it and without every other that may go; of one the way needs a lane goes and a lane stays */
function HNB_lay(L0, R) {
  const m = L0.map, W = m.w; if (!m.floorTags || L0.rec.depth < 3) return; const pads = (L0.MKB_pads || []).flatMap(p => [p, p.to]), all = HNB_spans(L0).filter(S => ![0, S.len].some(s => { const [x, y] = HNB_point(S, s, 0); return pads.some(p => p && Math.hypot(p.x - x, p.y - y) < 62); })); if (!all.length) return;   // (none where a pad sets him down: he lands there with a slam)
  const way = HNB_way(L0), gone = [], may = c => !tryFloor(L0, gone.concat(c).map(i => ({ cx: i % W, cy: (i / W) | 0, tag: 'pit' })), { rooms: true }), want = clamp(Math.round(all.length * .45), 1, 3); let n = 0;
  R.shuffle(all); for (const S of all) S.rank = (S.C.some(i => way.has(i)) ? 0 : 2) + (may(S.C) ? 0 : 1); all.sort((a, b) => a.rank - b.rank);
  if (all.length > 1 && all[0].rank < 2) { const rest = all.splice(1); R.shuffle(rest); rest.sort((a, b) => a.rank % 2 - b.rank % 2); all.push(...rest); }   // (past the first, wherever they lie)
  for (const S of all) {
    if (n >= want) break; let go = may(S.C) ? S.C : null, side = 0;
    if (!go) for (const k of R.chance(.5) ? [1, -1] : [-1, 1]) { const l = HNB_lane(L0, S, k); if (l && may(l)) { go = l; side = k; break; } }
    if (!go) continue; n++; gone.push(...go); HNB_rope(L0, S, go, side, R);
  }
}
/** one of them, made of rope and plank over what was a bridge of the theme's: its cells are floor to whoever walks and void to the painter (the tag 'span': 17-hands.js) */
function HNB_rope(L0, S, go, side, R) {
  const m = L0.map, W = m.w, K = HNB_BR, mine = new Set(go), on = (x, y) => mine.has(Math.floor(y / T16) * W + Math.floor(x / T16)), P0 = [];
  for (let s = -K.over + K.pitch / 2, i = 0; s < S.len + K.over; s += K.pitch, i++) {   // (each plank as long as the floor under it is wide)
    let best = null, lo = null; for (let a = -34; a <= 34; a += 1) { const y = on(...HNB_point(S, s, a)); if (y && lo === null) lo = a; if ((!y || a === 34) && lo !== null) { if (!best || a - lo > best[1] - best[0]) best = [lo, a]; lo = null; } }
    P0.push(best ? { s, lo: best[0], hi: best[1] } : null);
  }
  const planks = []; P0.forEach((p, i) => {   // (cells make a ragged edge: a rope draws it straight)
    if (!p) return; let lo = 0, hi = 0, n = 0; for (let k = -3; k <= 3; k++) { const q = P0[i + k]; if (q) { lo += q.lo; hi += q.hi; n++; } } lo = clamp(lo / n, p.lo - 7, p.lo + 7) + R.range(-1, 1); hi = clamp(hi / n, p.hi - 7, p.hi + 7) + R.range(-1, 1); if (hi - lo < 7) return;
    planks.push({ s: p.s + R.range(-.5, .5), lo, hi, w: R.range(3.5, 4.5), sk: R.range(-.07, .07), v: R(), n: planks.length, miss: false, z: 0, vz: 0, gone: -1 });
  });
  for (let i = 2; i < planks.length - 2; i++) { const p = planks[i], q = R(); if (q < .15 && !planks[i - 1].miss) p.miss = true; else if (q < .3) { const w = (p.hi - p.lo) * R.range(.3, .5); if (R.chance(.5)) p.lo += w; else p.hi -= w; } }   // (one gone, one broken off short)
  const B = addThing(L0, { kind: 'HNB_bridge' /* not words */, x: S.ox + S.ux * S.len / 2, y: S.oy + S.uy * S.len / 2, r: 6, solid: false, hittable: false, S, side, planks, posts: [], cells: new Map(go.map(i => [i, HNB_along(S, ...HNB_mid(W, i))])), st: 0, t: 0, strain: 0, harm: [0, 0, 0], s0: 0, f: [0, 0], by: null, awake: 0, on: [],
    wood: WLD_tn(L0, E.mix((L0.theme.pal || {}).plank || '#7a5a3a', '#a89a80', .42)), hemp: WLD_tn(L0, '#c8a878'), mapColor: '#c8a878', update(dt, L1) { HNB_bridgeStep(this, dt, L1); }, draw(r) { HNB_bridgeDraw(this, r); } });
  // the posts its hand ropes are made fast to: on the rock at either end, where he can get at them
  for (const e of [0, 1]) for (const a of side ? [side] : [-1, 1]) {
    const near = planks.filter(p => (e ? S.len - p.s : p.s) < 16); if (!near.length) continue; const edge = a > 0 ? Math.max(...near.map(p => p.hi)) + 1.5 : Math.min(...near.map(p => p.lo)) - 1.5; let at = null;
    for (const da of [0, -4, 4, -8]) for (let d = 2; d <= 22 && !at; d += 2) { const [x, y] = HNB_point(S, e ? S.len + d : -d, edge + da * a), i = Math.floor(y / T16) * W + Math.floor(x / T16); if (m.walkable(Math.floor(x / T16), Math.floor(y / T16)) && !mine.has(i)) at = [x, y]; }
    if (!at) continue; B.posts.push(addThing(L0, { kind: 'HNB_post' /* not words */, of: B, e, a, x: at[0], y: at[1], r: 6, top: K.post, solid: false, hittable: true, hidden: true, wob: 0, hitT: -9, onHit(hit) { HNB_struck(B, hit, this.e, this); } }));
  }
  for (let s = 12; s < S.len - 4; s += 20) { const p = planks.reduce((a, q) => (Math.abs(q.s - s) < Math.abs(a.s - s) ? q : a)), [x, y] = HNB_point(S, s, (p.lo + p.hi) / 2); addThing(L0, { kind: 'HNB_deck' /* not words */, of: B, s, x, y, r: 9, solid: false, hittable: true, hidden: true, top: 3, onHit(hit) { HNB_struck(B, hit, 2, this); } }); }
  changeFloor(L0, go.map(i => ({ cx: i % W, cy: (i / W) | 0, tag: 'span' })), { force: true }); return B;
}
/** a blow on it: at a post (e: which end) any does, on the planks (e 2) only what is heavy: so many (TUNE.bridgeCuts) at one place and it goes. A blast or a slam is all of them */
function HNB_struck(B, hit, e, t) {
  if (B.st || !hit || game.time - (t.hitT || -9) < .14) return; const tags = hit.tags || [], kb = hit.kb || 0, aoe = tags.includes('aoe'), off = aoe && tags.includes('melee') && hit.src && Math.hypot(hit.src.x - t.x, hit.src.y - t.y) > 34;   // (off: the rim of a slam that came down elsewhere, a pad's landing among them)
  const w = off ? 0 : tags.includes('blast') || (aoe && kb >= 180) ? 9 : (kb >= 200 ? 2 : kb >= 130 || tags.includes('body') ? 1 : 0) + (e < 2 ? 1 : 0); if (!w) return;
  t.hitT = game.time; const by = heroOf(hit.src); MOV.applied = true; B.harm[e] += w; const s = e < 2 ? (e ? B.S.len : 0) : t.s; HNB_jolt(B, s, e, w);
  if (B.harm[e] >= TUNE.bridgeCuts) HNB_snap(B, s, by);
}
/** it takes a blow at s: strands part, splinters fly, it bounds from end to end (every copy of a shared world, by its record) */
function HNB_jolt(B, s, e, w) {
  const [x, y] = e < 2 ? (q => q ? [q.x, q.y] : HNB_point(B.S, s, 0))(B.posts.find(p => p.e === e)) : HNB_point(B.S, s, 0), z = e < 2 ? 9 : 1; B.awake = 1.2; for (const p of B.posts) if (p.e === e) p.wob = 1;
  for (const p of B.planks) p.vz += (18 + 26 * Math.min(2, w)) * Math.exp(-Math.abs(p.s - s) / 40) * (p.n & 1 ? 1 : .6);
  P.bits(x, y, z, 6 + 3 * Math.min(3, w), [B.hemp.base, B.hemp.lt, B.wood.base]); P.dust(x, y, 1, 5, { speed: 30 }); sfxAt(e < 2 ? 'hnd_rope' : 'hnd_plank', { x, y }, { vol: .8, pitch: 1.05 }); shake(1.5 + Math.min(2, w));
}
/** it goes, from s on, to both sides: whose doing it is has whoever falls to his name */
function HNB_snap(B, s, by) {
  if (B.st) return; MOV.applied = true; B.st = 1; B.t = 0; B.s0 = clamp(s, 0, B.S.len); B.f = [B.s0, B.s0]; B.by = by || null; const n = B.on.filter(u => u.team === 'foe').length;
  for (const u of B.on) if (u.team === 'foe' && by) u.flungBy = by;
  HNB_snapped(B, B.s0); handsEvent('broke', { what: 'bridge', of: 'rope', by: by || undefined, thing: B }); if (n >= 3 || B.on.some(u => u.team === 'hero')) slowMo(.45, .3, 'finisher');
}
function HNB_snapped(B, s) {
  const [x, y] = HNB_point(B.S, s, 0); B.awake = 9; for (const p of B.planks) p.vz += 60 * Math.exp(-Math.abs(p.s - s) / 26);
  P.dust(x, y, 1, 12, { speed: 60 }); P.bits(x, y, 3, 14, [B.wood.base, B.wood.lt, B.hemp.lt]); sfxAt('hnd_rope_snap', { x, y }, { far: 2 }); sfxAt('hnd_plank', { x, y }, { pitch: .7, far: 2 }); shake(4); game.freeze(.05);
}
/** the ones on it now: [foes and heroes with their feet on what is left of it], and how heavy the foes are together */
function HNB_onIt(B) {
  const W = ED.L.map.w, S = B.S, R2 = (S.len / 2 + 40) ** 2, on = B.on; on.length = 0; let load = 0;
  const look = u => { if (!u.alive || (u.z || 0) > 2.2 || (u.z || 0) < 0 || d2(u.x, u.y, B.x, B.y) > R2) return false; const i = Math.floor(u.y / T16) * W + Math.floor(u.x / T16); if (!B.cells.has(i) || ED.L.map.floorTags[i] !== 'span') return false; on.push(u); return true; };
  const near = ED.heroes.some(h => h.alive && !h.dead && d2(h.x, h.y, B.x, B.y) < R2 + 19600); for (const m of ED.foes) if (!m.canFly && !(m.spawnT > 0) && look(m) && near && m.ai && m.ai.aware) load += Math.min(3, m.mass || 1); for (const h of PTY.all || ED.heroes) look(h); return load;   // (a pack asleep on it, or far from every hero, is no weight: it goes under those who come after him)
}
/** a step of it where its rule runs */
function HNB_bridgeStep(B, dt, L0) {
  if (B.st < 2) {
    const load = HNB_onIt(B), S = B.S;
    if (!B.st) {
      const holds = TUNE.bridgeHolds * (B.side ? .7 : 1), over = load >= holds && TUNE.bridgeHolds > 0; B.strain = over ? B.strain + dt / HNB_BR.tell * Math.min(1.8, load / holds) : Math.max(0, B.strain - dt * .5);
      if (B.strain >= 1) { const F = B.on.filter(u => u.team === 'foe'); HNB_snap(B, F.reduce((a, u) => a + HNB_along(S, u.x, u.y), 0) / Math.max(1, F.length), nearestHero(B.x, B.y)); }
    } else HNB_goes(B, dt, L0);
  }
  HNB_bridgeShow(B, dt);
}
/** the break runs to either end: what it has passed falls, and whoever stands there. At the heels of a hero who runs it keeps to his own pace, so the last planks go as he leaves them */
function HNB_goes(B, dt, L0) {
  const S = B.S, K = HNB_BR; if ((B.t += dt) < K.snap) return; const gone = [];
  for (const k of [0, 1]) {
    const w = k ? 1 : -1, end = k ? S.len + 12 : -12; if ((end - B.f[k]) * w <= 0) continue; let v = K.run;
    for (const h of ED.heroes) if (B.on.includes(h)) { const g = (HNB_along(S, h.x, h.y) - B.f[k]) * w, pace = (h.vx * S.ux + h.vy * S.uy) * w; if (g > -2 && g < 70) v = Math.min(v, clamp(pace * (g > K.heel ? 1.3 : .97), 55, K.run)); }
    B.f[k] += w * v * dt;
  }
  const passed = s => s > B.f[0] && s < B.f[1], drop = () => { for (const [i, s] of B.cells) if (passed(s) && L0.map.floorTags[i] === 'span') gone.push(i); };
  drop(); if (!gone.length) return HNB_over(B);
  // a hero whose plank goes leaps for the rock ahead: the last of the way to it goes with him
  const W = L0.map.w, fall = []; for (const h of ED.heroes) { const i = Math.floor(h.y / T16) * W + Math.floor(h.x / T16); if (gone.includes(i) && !((h.z || 0) > 2.2) && !(h.act && h.act.collide === false)) { const to = HNB_ashore(B, h, L0); if (to) { fall.push([h, to]); B.f[to.e] = to.e ? S.len + 12 : -12; } } }
  if (fall.length) { gone.length = 0; drop(); }
  for (const u of B.on) if (u.team === 'foe' && B.by && gone.includes(Math.floor(u.y / T16) * W + Math.floor(u.x / T16))) u.flungBy = B.by;   // (one that came onto it since it broke is his too)
  changeFloor(L0, gone.map(i => ({ cx: i % W, cy: (i / W) | 0, tag: 'pit' })), { paint: false, force: true });
  for (const [h, to] of fall) if (h.dead || !MOV_hang(h, to)) { h.x = to.x; h.y = to.y; }
  HNB_over(B);
}
const HNB_over = B => { if (B.f[0] <= -12 && B.f[1] >= B.S.len + 12) { B.st = 2; B.mapColor = null; for (const t of ED.L.things) if (t.of === B) t.dead = true; } };
/** the rock at an end of it that hero h can reach from his place: the nearer, the way he runs first ({ x, y, e: which end }) */
function HNB_ashore(B, h, L0) {
  const S = B.S, W = L0.map.w; let best = null, bd = 1e9; for (const e of [0, 1]) for (const i of S.ends[e]) { const [x, y] = HNB_mid(W, i), d = Math.hypot(x - h.x, y - h.y) - .25 * (h.vx * S.ux + h.vy * S.uy) * (e ? 1 : -1); if (d < bd && botWalkable(L0, x, y)) { bd = d; best = { x, y, e }; } } return best;
}
/** how much lower a body stands on what gives under it (a rope bridge's planks), for the drawing alone (20-hero.js and 30-monsters-core.js: drawHero, drawFoe) */
const HNB_low = u => (u.HNB_dipT !== undefined && Math.abs(game.time - u.HNB_dipT) < .05 ? u.HNB_dip : 0);
const HNB_sag = (B, s) => -(B.side ? 1 : 2.6) * Math.sin(Math.PI * clamp(s / B.S.len, 0, 1));
/** what is seen and heard of it on every copy: the planks give under every step and swing back, it creaks, it sheds dust, and what has let go falls */
function HNB_bridgeShow(B, dt) {
  const S = B.S, T = B.planks; if (B.on.length) B.awake = 1.2; if (!(B.awake > 0) && B.st !== 1) return; B.awake -= dt; B.clock = (B.clock || 0) + dt;
  for (const u of B.on) {
    const s = HNB_along(S, u.x, u.y), w = Math.min(2.4, u.mass || 1) * (u.team === 'hero' ? .75 : 1), go = Math.hypot(u.vx || 0, u.vy || 0); let z = 0, n = 0;
    for (const p of T) { const d = Math.abs(p.s - s); if (d > 24) continue; const k = 1 - d / 24; p.push = (p.push || 0) + w * k * k; if (d < 7) { z += p.z; n++; } }
    u.HNB_dip = (n ? z / n : 0) + HNB_sag(B, s); u.HNB_dipT = game.time;
    if (!B.st && go > 20 && sfxRun(u, 'hnd_plank', go * dt, 30, 0, u)) { sfxAt('hnd_rope', u, { vol: .22 + .3 * B.strain, pitch: .9 + .4 * B.strain }); HNB_crumbs(B, s, 2); }
  }
  if (B.strain > .15 && !B.st && Math.floor(B.clock / .22) !== Math.floor((B.clock - dt) / .22)) { const p = T[Math.floor(E.hash2(B.clock * 9 | 0, 3) * T.length)]; p.vz -= 30 * B.strain; HNB_crumbs(B, p.s, 3); sfxAt('hnd_rope', B, { vol: .4 + .5 * B.strain, pitch: .8 + .5 * B.strain, far: 1.5 }); shake(.5 + B.strain); }
  for (const p of T) {
    if (p.gone >= 0) { p.gone += dt; continue; }
    if (B.st && p.s > B.f[0] && p.s < B.f[1]) { p.gone = 0; const [x, y] = HNB_point(S, p.s, (p.lo + p.hi) / 2); if (!p.miss) { if (p.n % 2 === 0) sfxAt('hnd_plank', { x, y }, { vol: .7, pitch: .85 + .3 * p.v, far: 1.6 }); if (p.n % 3 === 0) { P.dust(x, y, 0, 1, { speed: 14, size: .8 }); HNB_crumbs(B, p.s, 4); } } continue; }
    p.vz += (-230 * (p.z + 1.5 * (p.push || 0)) - 13 * p.vz) * dt; p.z = clamp(p.z + p.vz * dt, -6, 4); p.push = 0;
  }
  for (const p of B.posts) p.wob = Math.max(0, p.wob - dt * 2.5);
}
/** crumbs that fall from under it, into the dark */
function HNB_crumbs(B, s, n) { for (let i = 0; i < n; i++) { const a = E.hash2(i * 7 + (B.clock * 60 | 0), s | 0), [x, y] = HNB_point(B.S, s + a * 8 - 4, (a * 37 % 1 - .5) * 22); P.add({ kind: 'bit', x, y, z: -1, vx: (a - .5) * 14, vy: (a * 13 % 1 - .5) * 14, g: 260, floor: -90, max: .75, size: 1, color: i % 2 ? B.wood.lt : B.hemp.base }); } }

/* ---- its picture ---- */
/** is a point under the floor's level hidden behind floor that lies nearer to the camera */
function HNB_hidden(r, x, y, z) { const v = r.view, i = v.inv, L0 = ED.L; if (!i || z >= 0 || !L0) return false; const d = v.bz * z, cx = Math.floor((x + i[1] * d) / T16), cy = Math.floor((y + i[3] * d) / T16); return L0.map.cell(cx, cy) !== 0 || !HND_void(L0.map.floorTags[cy * L0.map.w + cx]); }
function HNB_bridgeDraw(B, r) {
  const S = B.S, far = (S.len / 2 + 30) * r.view.scale * 1.1; if (!r.visible(B.x, B.y, 0, far, far, far)) return;
  const tn = B.wood, hp = B.hemp, sag = s => HNB_sag(B, s), zAt = p => sag(p.s) + p.z, stands = s => !B.st || s <= B.f[0] || s >= B.f[1];
  const W = (s, a, z) => { const q = HNB_point(S, s, a); return r.w(q[0], q[1], z); }, lines = [];
  r.decal(g => {
    // the ropes that carry it, seen between the planks
    for (const k of [0, 1]) for (let i = 1; i < B.planks.length; i++) { const p = B.planks[i - 1], q = B.planks[i]; if (p.gone >= 0 || q.gone >= 0) continue; const a = W(p.s, (k ? p.hi - 3 : p.lo + 3), zAt(p) - 1), b = W(q.s, (k ? q.hi - 3 : q.lo + 3), zAt(q) - 1); px.line(g, a[0], a[1], b[0], b[1], hp.deep, 1); }
    for (const p of B.planks) if (!p.miss && p.gone < 0) HNB_plankDraw(g, W, p, tn, zAt(p));
    for (const p of B.planks) if (!p.miss && p.gone >= 0) HNB_falling(g, r, B, p, tn);
  });
  // the hand ropes, from post to post, and the lashings that hold the planks to them: piece by piece, each in its own place in depth
  for (const a of B.side ? [B.side] : [-1, 1]) {
    const E0 = B.posts.filter(q => q.a === a), at = e => { const q = E0.find(o => o.e === e); return q ? [HNB_along(S, q.x, q.y), HNB_across(S, q.x, q.y)] : null; }, A = at(0), Z = at(1), edge = p => (a > 0 ? p.hi + .8 : p.lo - .8), L1 = B.planks.filter((p, i) => i % 3 === 1 && p.gone < 0);
    const pts = [A && [A[0], A[1], HNB_BR.post - 1, 0]].concat(L1.map(p => [p.s, edge(p), 9.5 - 3.4 * Math.sin(Math.PI * clamp(p.s / S.len, 0, 1)) + p.z * .7 + sag(p.s) * .6, zAt(p)]), [Z && [Z[0], Z[1], HNB_BR.post - 1, 0]]).filter(Boolean);
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i], q = pts[i + 1]; if (p[3] !== 0 || (i && i < pts.length - 1)) lines.push([p[0], p[1], () => [W(p[0], p[1], p[2]), W(p[0], p[1], p[3])], hp.sh]);
      if (q && stands((p[0] + q[0]) / 2) && q[0] - p[0] < 40) lines.push([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, () => { const m = W((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2 - .8); return [W(p[0], p[1], p[2]), m, W(q[0], q[1], q[2])]; }, hp.base, 1]);
    }
  }
  for (const [s, a, at, c, two] of lines) { const [x, y] = HNB_point(S, s, a); r.queue(x, y, 0, g => { const l = at(); for (let i = 1; i < l.length; i++) { if (two) px.line(g, l[i - 1][0], l[i - 1][1] + 1, l[i][0], l[i][1] + 1, hp.deep); px.line(g, l[i - 1][0], l[i - 1][1], l[i][0], l[i][1], c); } }, { bias: .1 }); }
  for (const p of B.posts) HNB_postDraw(B, p, r);
}
/** a plank as it lies: its underside's shadow, its top, the light along its upper edge, a line of its grain */
function HNB_plankDraw(g, W, p, tn, z) {
  const h = p.w / 2, k = Math.tan(p.sk), Q = (a, b, z1) => W(p.s + b + a * k, (a > 0 ? p.hi : p.lo), z1), top = [Q(-1, -h, z), Q(1, -h, z), Q(1, h, z), Q(-1, h, z)]; const c = p.v < .3 ? tn.sh : p.v > .8 ? tn.lt : tn.base;
  px.poly(g, top.map(q => [q[0], q[1] + 2]), tn.deep); px.poly(g, top.map(q => [q[0], q[1] + 1]), tn.sh); px.poly(g, top, c);
  const up = (top[0][1] + top[1][1]) < (top[2][1] + top[3][1]) ? [top[0], top[1]] : [top[3], top[2]]; px.line(g, up[0][0], up[0][1], up[1][0], up[1][1], p.v < .3 ? tn.base : tn.hi);
  if (p.v > .5) { const m0 = [(top[0][0] + top[3][0]) / 2, (top[0][1] + top[3][1]) / 2], m1 = [(top[1][0] + top[2][0]) / 2, (top[1][1] + top[2][1]) / 2], u = .15 + p.v * .2; px.line(g, lerp(m0[0], m1[0], u), lerp(m0[1], m1[1], u), lerp(m0[0], m1[0], u + .4), lerp(m0[1], m1[1], u + .4), tn.sh); }
}
/** and as it falls: over and over, darker the deeper, gone behind the rock in front of it */
function HNB_falling(g, r, B, p, tn) {
  const K = HNB_BR, t = p.gone, S = B.S, z = 14 * t * (1 + p.v) - K.g * .5 * t * t; if (z < -K.deep) return; const a0 = (p.lo + p.hi) / 2 + (p.v - .5) * 30 * t, [x, y] = HNB_point(S, p.s, a0); if (z < -3 && HNB_hidden(r, x, y, z)) return;
  const roll = (p.v - .5) * 9 * t, yaw = p.sk * 3 + (p.v * 7 % 1 - .5) * 3 * t, tip = (p.v * 13 % 1 - .5) * 3.4 * t, hl = (p.hi - p.lo) / 2 * (1 - .25 * clamp(-z / K.deep, 0, 1)), h = p.w / 2, d = clamp(-z / K.deep, 0, 1), dark = c => E.mix(c, '#0c0916', clamp(.1 + d * 1.1, 0, .92));
  const cy = Math.cos(yaw), sy = Math.sin(yaw), ct = Math.cos(tip), st = Math.sin(tip), cr = Math.cos(roll), sr = Math.sin(roll), Q = (a, b) => { const l = a * hl, w = b * h * cr, up = l * st + b * h * sr, q = HNB_point(S, p.s + l * ct * sy + w * cy, a0 + l * ct * cy - w * sy); return r.w(q[0], q[1], z + up); };
  const top = [Q(-1, -1), Q(1, -1), Q(1, 1), Q(-1, 1)]; px.poly(g, top.map(q => [q[0], q[1] + 1]), dark(tn.deep)); px.poly(g, top, dark(p.v < .3 ? tn.sh : tn.base)); px.line(g, top[0][0], top[0][1], top[1][0], top[1][1], dark(tn.lt));
}
/** a post: a stake driven in, leaning back from the pull, a rope wound round it; each blow parts some of it. After the bridge has gone what is left of the rope hangs over the edge */
function HNB_postDraw(B, p, r) {
  const S = B.S, w = p.e ? 1 : -1, tn = B.wood, hp = B.hemp, lean = 2.2 + (B.st === 2 ? 1.5 : 0) + Math.sin(game.time * 40) * p.wob * .9, n = Math.max(0, 3 - B.harm[p.e]); if (!r.visible(p.x, p.y, 0, 30, 40, 30)) return;
  r.shadow(p.x, p.y, 3, .45);
  r.queue(p.x, p.y, 0, g => {
    const zm = r.view.zoom || 1, tx = p.x + S.ux * w * lean, ty = p.y + S.uy * w * lean, a = r.w(p.x, p.y, 0), b = r.w(tx, ty, HNB_BR.post + 1.5), wd = 1.5 * zm;
    px.poly(g, [[a[0] - wd - 1, a[1] + 1], [a[0] + wd + 1, a[1] + 1], [b[0] + wd + 1, b[1] - 1], [b[0] - wd - 1, b[1] - 1]], '#1a1418'); px.poly(g, [[a[0] - wd, a[1]], [a[0] + wd, a[1]], [b[0] + wd, b[1]], [b[0] - wd, b[1]]], tn.sh); px.poly(g, [[a[0] - wd, a[1]], [a[0], a[1]], [b[0], b[1]], [b[0] - wd, b[1]]], tn.base); px.rect(g, b[0] - wd, b[1] - 1, Math.round(wd * 2) + 1, 1, tn.hi);
    for (let i = 0; i < 3; i++) { const u = .62 + i * .11, x = lerp(a[0], b[0], u), y = lerp(a[1], b[1], u); if (i < n) { px.line(g, x - wd - 1, y + 1, x + wd + 1, y, hp.sh); px.line(g, x - wd - 1, y, x + wd + 1, y - 1, hp.lt); } else px.line(g, x + wd * (i % 2 ? 1 : -1), y, x + (wd + 3) * (i % 2 ? 1 : -1), y + 3 + i, hp.base); }
  });
  if (B.st === 2) { const q = HNB_point(S, p.e ? S.len + 1 : -1, HNB_across(S, p.x, p.y)); r.decal(g => { const a = r.w(p.x, p.y, 8), b = r.w(q[0], q[1], .5), sw = Math.sin(game.time * 1.3 + p.x) * 1.2; px.line(g, a[0], a[1], b[0], b[1], hp.base); for (let z = 0; z > -18; z -= 3) { if (HNB_hidden(r, q[0] - S.ux * w * 3, q[1] - S.uy * w * 3, z - 1)) break; const c = r.w(q[0], q[1], z), d = r.w(q[0], q[1], z - 3); px.line(g, c[0] + sw * z * -.04, c[1], d[0] + sw * (z - 3) * -.04, d[1], z < -11 ? hp.sh : hp.base); } }); }
}
def('placers', 'bridges', { place: HNB_lay });

/* ---------- shown to everybody ---------- */
/** what a hero's own action makes in the world (a blow, a splash of grit): made at once on the copy that does it, and told to the others by the host's. The makers of it (netFile, at the end) take him as their last
 *  argument: his own copy, which has shown it already, passes the host's word over (HNB_mine) */
const HNB_seen = fn => (ED.net === 'client' ? fn() : asWorld(fn)), HNB_mine = h => !!h && ED.net === 'client' && NET_making > 0 && h === netOwn();

/* ---------- 2. FINGERS ON THE EDGE ---------- */
/** up: how long he takes to swing in under the lip (s); reach: from how far out he still gets a hand to it; most: so many hang at once in a level; slip: from which share of his
 *  time on he holds by one hand; deep: from how far down those come up who were never on top; pay: gold for one sent down, in piles of a champion's; brink: how near the edge a shove has
 *  to leave him for him to totter, and how long he does (s) */
const HNB_FG = { up: .17, reach: 26, most: 6, slip: .55, deep: 60, pay: 3, brink: 7, totter: .55, near: 23 };
/** has foe m a person's body that can hang by its hands */
const HNB_hands = m => m.build === 'rig' && !m.boss && !m.canFly && (m.mass || 1) <= 2.6 && m.rig.o && !!m.rig.J;
/** foe m has just gone over the side (46-mechanics-a.js MKA_fallCheck, 30-monsters-core.js updateFoes): true where he has caught the lip, and does not fall. Whoever sent him there. One a stamp
 *  or his own weight has loosed does not catch it again (HNB_let) */
function HNB_catches(L0, m) {
  if (ED.net === 'client' || m.HNB_let || !m.alive || !HNB_hands(m) || (m.act && m.act.rank > 4) || !(TUNE.lipCatch > 0) || !mayPlace('fingers')) return false;
  if (ED.foes.reduce((n, q) => n + (q.act && q.act.name === 'fingers' ? 1 : 0), 0) >= HNB_FG.most) return false;
  const to = MOV_ashore(L0, m.x, m.y, m.r || 5); if (!to || Math.hypot(to.x - m.x, to.y - m.y) > HNB_FG.reach || !rnd.chance(Math.min(1, TUNE.lipCatch * (m.elite ? 1.5 : 1)))) return false;
  MOV.applied = true; return !!HNB_hang(L0, m, to, m.elite ? 'climbs' : 'falls', { secs: TUNE.lipHang });
}
/** foe m hangs by the lip next to open floor at `to`, for o.secs: then he falls ('falls'), or comes up over it ('climbs'). o.from: he comes up out of the dark, from so far down. Struck, or stamped on, he
 *  lets go at once (HNB_loose). His act */
function HNB_hang(L0, m, to, then, o = {}) {
  const E0 = MOV_lip(L0, to, m.x, m.y), { nx, ny } = E0, v = game.view, K = HNB_FG, O = m.rig.o, S = O.size || 1, chin = nx * v.fx + ny * v.fy < -.2, head = (O.hipZ + O.torso + O.neck + O.headR * 2) * S;
  const depth = Math.max(head * (chin ? MOV_LIP.chin : .96), (O.hipZ + O.torso + 1) * S), hx = E0.x + nx * m.r * .8, hy = E0.y + ny * m.r * .8, x0 = m.x, y0 = m.y, z0 = o.from ? -depth - o.from : Math.min(0, m.z || 0), up = o.from ? .38 : K.up, secs = o.secs || 2; let climb = null, t = 0;
  m.vx = m.vy = m.vz = 0; m.air = false; m.kbT = 0; m.fallT = 0; m.facing = Math.atan2(-ny, -nx); if (o.from) { m.x = hx; m.y = hy; m.z = z0; }
  return foeAct(m, { name: 'fingers', to, lip: E0, then, rig: { air: true, expr: 'shout' },
    update(dt) {
      t += dt; const u = Math.min(1, t / up); if (climb) { const on = climb.update(dt), s = climb.rigState(); for (const k of ['x', 'y', 'z', 'vx', 'vy', 'facing']) delete s[k]; this.rig = s; this.u = 1; if (on) return true; m.x = to.x; m.y = to.y; m.z = 0; return false; }
      if (!botWalkable(L0, to.x, to.y)) { HNB_loose(m, null); return m.act === this; }   // (the floor he hung on has gone too)
      this.u = clamp(t / (up + secs), 0, .99); const k = this.u, one = then === 'falls' && ((k > .42 && k < .6) || k > .76), pull = one || u < 1 ? 0 : Math.max(0, Math.sin((t - up) * 4.2)) * 3.2 * S;   // (he hauls himself up a little and sinks back; a hand slips, is back, and slips again)
      m.x = lerp(x0, hx, u); m.y = lerp(y0, hy, u); m.z = lerp(z0, -depth, o.from ? E.ease.outQuad(u) : Math.pow(u, 1.5)) + pull;
      this.rig = u < .35 ? { air: true, reach: true, stow: true, expr: 'shout' } : { hang: true, hangZ: Math.max(1, -m.z), slipHand: one ? (m.ph > 3.14 ? 1 : -1) : 0, hnbScrabble: one ? 2 : 1, stow: true, expr: one || t % .9 < .5 ? 'shout' : 'wince' };
      if (t < up + secs) return true;
      if (then === 'falls') { HNB_loose(m, null); return m.act === this; }
      climb = new E.Action('climbUp', { body: m, from: { x: hx, y: hy, z: -depth }, to: { x: to.x, y: to.y, z: 0, facing: m.facing, edge: [E0.x, E0.y] }, reach: depth + 1, speed: 1.15 }); climb.update(.26); return true;
    },
    end(why) { m.HNB_dark = why === 'fell' ? m.z : 0; if (why === 'done') { m.z = 0; m.x = to.x; m.y = to.y; m.stunT = .15; m.ai.aware = true; handsEvent('risen', { m, how: 'hand' }); } } });
}
/** he lets go: by himself (by null), or for hero `by`, whose boot or blow it was: that pays (HNB_FG.pay in gold, a roll back and an execution's life) */
function HNB_loose(m, by) {
  if (!m.act || m.act.name !== 'fingers' || !m.alive || ED.net === 'client') return; const a = m.act, { x, y, nx, ny } = a.lip, z = m.z; m.HNB_let = true; if (by) m.flungBy = by;
  if (by) { HNB_pays(m, by, x - nx * 4, y - ny * 4); }
  endFoeAct(m, 'fell'); m.x = x + nx * (m.r + 1); m.y = y + ny * (m.r + 1); m.vx = nx * 26; m.vy = ny * 26; m.z = 0; m.HNB_dark = z; m.kbT = .1; HNB_seen(() => HNB_slips(m.x, m.y));
}
/** (every copy sees it: one of NET_MAKERS) */
function HNB_slips(x, y, h) { if (HNB_mine(h)) return; sfxAt('hnd_slip', { x, y }); P.dust(x, y, 0, 4, { speed: 24 }); }
function HNB_pays(m, by, x, y) {
  by.dodges = Math.min(by.maxDodge, by.dodges + 1); by.hp = Math.min(by.maxHp, by.hp + by.maxHp * TUNE.exeHeal); if (PTY.vs) return;
  const n = Math.max(1, Math.round((3 + rnd() * 7) * TUNE.goldDrop * SCALE.gold(m.level || ED.depth || 1) * (1 + (by.stats.goldFind || 0) / 100) * HNB_FG.pay)); for (let i = 0; i < 4; i++) dropLoot('gold', x, y, { n: Math.ceil(n / 4) }, by);
}
def('foeActs', 'fingers', { rank: 5, noMind: true, noPush: true, noFall: true, noFlinch: true, noTarget: true, placed: true, wear: { rig: () => ({ hang: true, hurt: false, stow: true }) },
  struck(hit, m) { m.hp = Math.max(1, m.hp); if (heroOf(hit.src) && !(hit.tags || []).includes('dot')) HNB_loose(m, heroOf(hit.src)); },   // (whatever strikes him, it is the dark that has him; what burns on him already looses no finger)
  /** on every copy: the floor hides what hangs under it, grit comes down, he cries out, and the use button has him */
  show(dt, m, a) {
    if (!m.HNB_x) { m.HNB_x = (g, ox, oy, view) => { if (m.z < 0 && m.act && m.act.name === 'fingers') MOV_hideUnder(g, ox, oy, view, m.x, m.y, m.z * MOV_tall(view), -Math.cos(m.facing), -Math.sin(m.facing)); }; }
    m.drawExtra = m.HNB_x; if (!a.HNB_in) { a.HNB_in = true; a.HNB_t = 0; sfxAt('hnd_grip', m, { far: 1.4 }); P.dust(m.x + Math.cos(m.facing) * 5, m.y + Math.sin(m.facing) * 5, 0, 5, { speed: 26 }); }
    const was = a.HNB_t; a.HNB_t += dt; if (Math.floor(was / .7) !== Math.floor(a.HNB_t / .7)) { sfxAt('hnd_struggle', m, { vol: .5 }); const c = Math.cos(m.facing), s = Math.sin(m.facing); for (let i = 0; i < 3; i++) P.add({ kind: 'bit', x: m.x + c * 3 - s * (i - 1) * 3, y: m.y + s * 3 + c * (i - 1) * 3, z: -2, vx: -c * 8, vy: -s * 8, g: 260, floor: -90, max: .7, size: 1, color: '#8a8272' }); }
    if (!m.HNB_use || m.HNB_use.dead) m.HNB_use = addUse(ED.L, { of: m, id: 'stamp', foe: true, fight: true, sight: false, text: TX('edge.prompt.stamp'), verb: TX('edge.verb.stamp'), near: (h, more) => HNB_toFingers(h, m, more), can: () => !!m.act && m.act.name === 'fingers' && m.act.u < .98, press: h => HNB_stamp(h, m) });
  } });
/** how far hero h stands from foe m's fingers, or null out of reach */
function HNB_toFingers(h, m, more = 0) { const x = m.x + Math.cos(m.facing) * m.r * .8, y = m.y + Math.sin(m.facing) * m.r * .8, d = Math.hypot(x - h.x, y - h.y) - (h.r || 5); return d < HNB_FG.near + more ? Math.max(0, d) : null; }
/** hero h stamps on foe m's fingers: a step in, the knee up, the heel down (.4 s in all; it strikes at .17) */
const HNB_STAMP = { lift: .13, down: .05, secs: .4 };
function HNB_stamp(h, m) {
  const c = Math.cos(m.facing), s = Math.sin(m.facing), x = m.x + c * (m.r * .8 + (h.r || 5) + 1.5), y = m.y + s * (m.r * .8 + (h.r || 5) + 1.5), x0 = h.x, y0 = h.y, K = HNB_STAMP, a = Math.atan2(-s, -c), go = botWalkable(ED.L, x, y); let hit = false;
  return !!startAction(h, { name: 'HNB_stamp' /* not words */, atUse: m.HNB_use, cancel: true, moveK: 0, face: a, noDown: false, rig: { hnbStamp: .001 }, update(dt) {
    this.t += dt; const u = Math.min(1, this.t / K.secs); h.vx = h.vy = 0; if (go && this.t <= K.lift + K.down) { const k = E.ease.outQuad(Math.min(1, this.t / (K.lift + K.down * .5))); h.x = lerp(x0, x, k); h.y = lerp(y0, y, k); }
    this.rig = { hnbStamp: Math.max(.001, u), expr: 'angry' }; if (!hit && this.t >= K.lift + K.down) { hit = true; this.free = true; this.atUse = null; HNB_seen(() => HNB_trod(m.x + c * m.r * .8, m.y + s * m.r * .8, h)); if (ED.net !== 'client' && m.alive && m.act && m.act.name === 'fingers') { HNB_loose(m, h); BUS.emit('execute', { h, m, kind: 'finish', how: 'stamp' }); } }
    return u < 1; } });
}
function HNB_trod(x, y, h) { if (HNB_mine(h)) return; P.impact(x, y, 2, 4, '#ffe6a0'); P.dust(x, y, 0, 5, { speed: 40 }); game.freeze(.04); shake(2.5); sfxAt('hnd_kneel', { x, y }, { pitch: 1.3 }); sfxAt('punch', { x, y }, { vol: .6 }); }
/** a shove that ends at the brink leaves him tottering over it: any touch then, a blow or a shoulder, sends him down; let be, he finds his feet again. Asked of every foe a blow has just moved */
function HNB_brinks(L0, dt) {
  if (!L0.mkaPit || ED.net === 'client') return; const K = HNB_FG;
  for (const m of ED.foes) {
    if (m.act && m.act.name === 'totters') { for (const h of ED.heroes) if (h.alive && !h.dead && (h.z || 0) < 8 && d2(h.x, h.y, m.x, m.y) < (m.r + h.r + 3) ** 2) { HNB_over_(m, h); break; } continue; }
    if (m.act || m.canFly || m.air || m.z > 0 || !m.alive || m.spawnT > 0) { m.HNB_shove = 0; continue; } const v = Math.hypot(m.vx, m.vy);
    if (m.kbT > 0 && v > 45) { m.HNB_shove = game.time; m.HNB_way = Math.atan2(m.vy, m.vx); continue; }
    if (!m.HNB_shove || game.time - m.HNB_shove > .12) continue; m.HNB_shove = 0; if (!HNB_hands(m) || m.st.freeze || !mayPlace('fingers')) continue; const c = Math.cos(m.HNB_way), s = Math.sin(m.HNB_way);
    if (MOV_pit(L0, m.x + c * (m.r + K.brink), m.y + s * (m.r + K.brink))) { MOV.applied = true; const way = m.HNB_way, off = E.angDiff(m.facing, way); m.vx = m.vy = 0; foeAct(m, { name: 'totters', dur: K.totter, way, rig: { tottering: 1, totterDir: off || .0001 }, update(d) { this.rig = { tottering: Math.max(.01, 1 - this.u), totterDir: off || .0001, expr: 'shout' }; } }); }
  }
}
const HNB_over_ = (m, by) => { const a = m.act, w = a.way; if (by) m.flungBy = heroOf(by); endFoeAct(m, 'flung'); m.vx = Math.cos(w) * 130; m.vy = Math.sin(w) * 130; m.kbT = .3; m.stunT = .3; sfxAt('hnd_slip', m); };
def('foeActs', 'totters', { rank: 3, noMind: true, noPush: true, noFlinch: true, struck(hit, m) { if (m.hp > 0 && !(hit.tags || []).includes('dot')) HNB_over_(m, hit.src); }, wear: { rig: () => ({ tottering: .8, totterDir: 3.14 }) }, show(dt, m, a) { if (!a.HNB_in) { a.HNB_in = true; sfxAt('hnd_breath_in', m, { vol: .7 }); } } });
BUS.on('step', e => { if (ED.L && ED.L.map && ED.L.map.floorTags && !MOV.off) HNB_brinks(ED.L, e.dt); }, 'global');
/** what a body that falls into a painted void shows of itself: rubbed out behind the rock in front of it, in strips of four pixels (MKA_drawFall, 46-mechanics-a.js) */
function HNB_clip(g, ox, oy, view, x, y, z) {
  const L0 = ED.L, i = view.inv; if (!i || !L0 || !L0.map || z >= 0) return; const m = L0.map, W = m.w, y0 = oy - view.bz * z, w = Math.ceil(30 * view.scale), low = Math.ceil(oy + 24 * view.scale);
  for (let X = -w; X < w; X += 4) for (let Y = Math.floor(y0); Y < low; Y += 3) { const dy = Y + 1 - y0, cx = Math.floor((x + i[0] * (X + 2) + i[1] * dy) / T16), cy = Math.floor((y + i[2] * (X + 2) + i[3] * dy) / T16); if (m.cell(cx, cy) !== 0 || !HND_void(m.floorTags[cy * W + cx])) { g.clearRect(Math.round(ox) + X, Y, 4, low - Y); break; } }
}

/* ---- hands come up over the edge ---- */
/** where they wait: under a bridge that stands, on the way first. As a hero comes to its middle fingers hook over both its sides, one after another, and what they belong to comes up: the first over is the
 *  one he did not stamp on */
function HNB_lurks(L0, R) {
  const m = L0.map; if (!m.floorTags || L0.rec.depth < 3) return; const way = HNB_way(L0), S = HNB_spans(L0).filter(q => q.len > 44); if (!S.length) return; R.shuffle(S); S.sort((a, b) => (b.C.some(i => way.has(i)) ? 1 : 0) - (a.C.some(i => way.has(i)) ? 1 : 0));
  const kinds = L0.rec.pool.filter(id => { const a = REG.archetypes[id]; return a && (a.body === undefined || a.body === 'humanoid') && (a.mass || 1) <= 1.5 && !a.takedown; }); if (!kinds.length) return;
  for (const q of S.slice(0, L0.rec.depth > 8 ? 2 : 1)) { const kind = R.pick(kinds), n = clamp(3 + Math.floor(L0.rec.depth / 6), 3, 6); addThing(L0, { kind: 'HNB_lurk' /* not words */, x: q.ox + q.ux * q.len / 2, y: q.oy + q.uy * q.len / 2, r: 6, solid: false, hittable: false, hidden: true, S: q, foe: kind, n, seed: R(), t: -1, up: 0, spots: null, update(dt, L1) { HNB_lurkStep(this, dt, L1); } }); }
}
function HNB_lurkStep(t, dt, L0) {
  const S = t.S, W = L0.map.w; if (t.t < 0) {
    const h = ED.heroes.find(q => q.alive && !q.dead && !(q.z > 3) && Math.abs(HNB_along(S, q.x, q.y) - S.len / 2) < 12 && Math.abs(HNB_across(S, q.x, q.y)) < 26); if (!h) return;
    // the edges round him, each spot a lip of its own, near ones first but not under his feet; now this side, now that
    const E1 = []; for (const i of S.C) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const cx = i % W, cy = (i / W) | 0; if (MOV_pit(L0, (cx + a + .5) * T16, (cy + b + .5) * T16) && L0.map.walkable(cx, cy)) { const x = (cx + .5 + a * .5) * T16, y = (cy + .5 + b * .5) * T16, d = Math.hypot(x - h.x, y - h.y); if (d > 15 && d < 62) E1.push({ x, y, a, b, to: { x: (cx + .5) * T16, y: (cy + .5) * T16 }, d, side: HNB_across(S, x, y) > 0 ? 1 : 0 }); } }
    E1.sort((p, q) => p.d - q.d); const out = [], two = [E1.filter(p => p.side), E1.filter(p => !p.side)]; for (let k = 0; k < t.n * 2 && out.length < t.n; k++) { const L1 = two[k & 1], j = L1.findIndex(p => out.every(o => Math.hypot(o.x - p.x, o.y - p.y) > 13)); if (j >= 0) out.push(L1.splice(j, 1)[0]); }
    if (!out.length) return; t.spots = out; t.t = 0; MOV.applied = true; return;
  }
  t.t += dt; while (t.up < t.spots.length && t.t > t.up * .22) {
    const p = t.spots[t.up], m = spawnMonster(t.foe, p.x + p.a * 5, p.y + p.b * 5, { instant: true }); if (m) { m.pack = 900000 + Math.round(t.seed * 9999); m.ai.aware = true; if (!HNB_hang(L0, m, p.to, 'climbs', { from: HNB_FG.deep, secs: 1.15 + t.up * .5 })) { m.x = p.to.x; m.y = p.to.y; } } t.up++;
  }
  if (t.up >= t.spots.length) t.dead = true;
}
def('placers', 'fingers', { place: HNB_lurks });

/* ---- what the bodies show ---- */
/** who hangs scrabbles for a foothold (hnbScrabble: 1; 2: by one hand, wildly): his legs go, laid over the engine's own hang */
E.ACTIONS.hnbScrabble = { beats: [['kick', .42]], loop: true, rank: 'move', fade: .08, word: v => (+v > 0 ? {} : null), pose(J, w, rig, A) {
  const o = rig.o, G = o.legUpper + o.legLower, wild = (+A.s.hnbScrabble || 0) > 1.5 ? 1.5 : 1, p = A.u * TAU;
  for (const [h, k, f, d] of [['hipL', 'kneeL', 'footL', -1], ['hipR', 'kneeR', 'footR', 1]]) { const q = Math.sin(p + (d > 0 ? Math.PI : 0)), up = Math.max(0, q); [J[k], J[f]] = E.ik3(J[h], [J[h][0] + G * (.12 + .26 * up * wild), J[h][1] + d * G * (.06 + .1 * wild * (1 - up)), J[h][2] - G * (.93 - .42 * up * wild)], o.legUpper, o.legLower, [1, d * .35, .3]); } } };

E.gesture('hnbStamp', { word: v => Math.min(.9999, +v || 0), rank: 'move', legs: true, out: .08, beats: [['lift', .13], ['down', .05], ['hold', .1], ['off', .12]], poses: {
  lift: { hips: [-.06, -.1, .02], footR: [.42, .02, .78], kneeR: [1, .25, .5], bend: [.12, -.08, 0], handL: [.15, .95, -.05], handR: [-.35, .9, -.15], head: [0, -.55], ease: 'outQuad' },
  down: { hips: [.16, .02, -.14], footR: [.5, .02, 0], bend: [.42, .05, 0], handL: [-.35, .85, .15], handR: [-.55, .75, .25], head: [0, -.6], face: 'angry', ease: 'inQuad' }, hold: 'down', off: {} } });
def('moves', 'stamp', { word: 'hnbStamp', state: { hnbStamp: .3 }, secs: .3, rate: [40, 9], rank: 5, gives: 'all', like: { pose: 'crouch' },
  codex: [[0, { z: 20 }], [.32, { z: 31, tilt: [-.4, 0], shut: .95, wide: 0, hands: [3, 6, 36], gripL: 1, gripR: 1, nod: .5, leaves: [-5, 0, 0], quick: 5 }, E.ease.outQuad], [.45, { z: 9, at: [7, 0], tilt: [1.05, 0], shut: 1, wide: 0, hands: [11, 5, 6], gripL: 1, gripR: 1, nod: .4, leaves: [-6, 0, 0], quick: 9 }, E.ease.inQuad], [.7, { z: 9.5, at: [7, 0], tilt: [.95, 0], shut: 1, wide: 0, hands: [10, 6, 7], gripL: 1, gripR: 1, nod: .4, leaves: [3, 6, 2], quick: 6 }], [1, { z: 20 }]],
  dan: [[0, { z: 13 }], [.32, { z: 17, at: [-2, -1], tilt: [-.25, -.1], footR: [8, 4, 15], arms: [-1, 8, 6, 50, 60], nod: .7, jaw: .3, tail: [6, 0, 0] }, E.ease.outQuad], [.45, { z: 9.5, at: [4, 0], tilt: [.85, 0], footR: [11, 3.5, 0], arms: [-3, 8, -2, -20, 70], nod: .8, jaw: .9, tail: [9, 0, 1] }, E.ease.inQuad], [.7, { z: 10, at: [4, 0], tilt: [.8, 0], footR: [11, 3.5, 0], arms: [-2, 7, -4, -30, 60], nod: .8, jaw: .7, tail: [7, 0, .5] }], [1, { z: 13 }]] });

/* ---------- 3. THE ORE CART ---------- */
/** hop: how long he takes to be in it (s); acc, turn: how fast it gathers way, and how fast it takes a bend at the most (u/s, a second; u/s); drag: how it slows with nobody in it; stop: how far into the last cell it comes; long, wide, low,
 *  high: half its length and width at the rim, its floor and its rim; seat: how far behind its middle he sits; feet: his soles in it; gap: between two blows from it (s); reach: how far to its side they go; fling: how fast
 *  who it hits flies off; heavy: from what mass on it only shoves them, and is slowed; thrown, leap: how far he flies off it at the most; run: the shortest ride one is set out for (cells) */
const HNB_CT = { hop: .3, acc: 260, turn: 135, drag: 26, stop: 6, long: 9, wide: 5.4, low: 3.5, high: 12, seat: 2.6, feet: 5, gap: .3, reach: 30, fling: 190, heavy: 2.6, thrown: 60, leap: 42, run: 5, rest: .6 };
const HNB_DIR = [[1, 0], [0, 1], [-1, 0], [0, -1]], HNB_ang = d => d * Math.PI / 2 - (d === 3 ? TAU : 0);
/** the cell a cart in cell i comes to in direction d (0 +x, 1 +y, 2 -x, 3 -y), or -1: no rail goes on there, or something solid stands on it */
function HNB_railOn(L0, i, d) {
  const W = L0.map.w, w = L0._wrd, j = i + HNB_DIR[d][0] + HNB_DIR[d][1] * W, ax = d & 1 ? 2 : 1; if (!w || !(w[i] & ax) || !(w[j] & ax) || L0.map.floorTags[j] !== 'rail' || !L0.map.walkable(j % W, (j / W) | 0)) return -1;
  const [x, y] = HNB_mid(W, j); return L0.things.some(t => t.solid && !t.dead && !t.rider && t.kind !== 'HNB_cart' && Math.abs(t.x - x) < 8 + (t.r || 5) * .7 && Math.abs(t.y - y) < 8 + (t.r || 5) * .7) || L0.props.some(p => p.r > 2 && !(p.z > 0) && Math.hypot(p.x - x, p.y - y) < p.r + 4) ? -1 : j;
}
/** how many cells it goes on for, straight ahead */
function HNB_railRun(L0, i, d) { let n = 0; for (let j = HNB_railOn(L0, i, d); j >= 0 && n < 99; j = HNB_railOn(L0, j, d)) n++; return n; }
/** the ways a cart at cell i can start, the one hero h means first: where he pushes, else the longer run */
function HNB_railWays(L0, i, h) {
  const s = h ? MOV_stick(h) : [0, 0], l = Math.hypot(s[0], s[1]), D = [0, 1, 2, 3].filter(d => HNB_railOn(L0, i, d) >= 0).map(d => [d, l > .3 ? (s[0] * HNB_DIR[d][0] + s[1] * HNB_DIR[d][1]) / l * 99 : HNB_railRun(L0, i, d)]); return D.sort((a, b) => b[1] - a[1]).map(q => q[0]);
}
/** which way it leaves the cell it has just come to: straight on; where two tracks cross, to the side its rider pushes; off the end of one, along the longer way of the other; -1: the end of the line */
function HNB_railFork(L0, C) {
  const on = HNB_railOn(L0, C.i, C.d0) >= 0, side = [(C.d0 + 1) & 3, (C.d0 + 3) & 3].filter(d => HNB_railOn(L0, C.i, d) >= 0); if (!side.length) return on ? C.d0 : -1;
  if (C.rider) { const s = MOV_stick(C.rider), l = Math.hypot(s[0], s[1]); if (l > .3) for (const d of side) if ((s[0] * HNB_DIR[d][0] + s[1] * HNB_DIR[d][1]) / l > .6) return d; }
  return on ? C.d0 : side.sort((a, b) => HNB_railRun(L0, C.i, b) - HNB_railRun(L0, C.i, a))[0];
}
/** cart C is where its way through its cell has it: half a cell straight, a quarter of a circle round a bend. Its way (way), and which side the bend goes (bend: 1 to its right) */
function HNB_railPut(C, W) {
  const [x, y] = HNB_mid(W, C.i), [ax, ay] = HNB_DIR[C.d0]; C.bend = C.d1 >= 0 && C.d1 !== C.d0 ? (((C.d1 - C.d0) & 3) === 1 ? 1 : -1) : 0;
  if (!C.bend) { C.x = x + ax * (C.u - 8); C.y = y + ay * (C.u - 8); C.way = HNB_ang(C.d0); return; }
  const [bx, by] = HNB_DIR[C.d1], f = C.u / 8, c = Math.cos(f), s = Math.sin(f); C.x = x - ax * 8 + bx * 8 - bx * 8 * c + ax * 8 * s; C.y = y - ay * 8 + by * 8 - by * 8 * c + ay * 8 * s; C.way = HNB_ang(C.d0) + C.bend * f;
}
/** a step of it on its rails: on from cell to cell, to the end, where it stops dead (HNB_railEnd) */
function HNB_railGoes(C, dt, L0) {
  const K = HNB_CT, W = L0.map.w, top = C.bend ? Math.min(K.turn, TUNE.cartSpeed) : TUNE.cartSpeed; C.v = C.rider ? Math.min(top + 40, C.v + K.acc * dt) : C.v - K.drag * dt; if (C.v > top) C.v = Math.max(top, C.v - 900 * dt); if (C.v < 14 && !C.rider) { C.v = 0; return; }
  for (let go = C.v * dt, n = 0; go > 0 && n < 9; n++) {
    const len = C.d1 < 0 ? K.stop : C.d1 === C.d0 ? 16 : 4 * Math.PI, left = len - C.u; if (go < left) { C.u += go; break; } go -= Math.max(0, left);
    if (C.d1 < 0) { C.u = len; HNB_railPut(C, W); HNB_railEnd(C, L0); return; }
    C.i += HNB_DIR[C.d1][0] + HNB_DIR[C.d1][1] * W; C.d0 = C.d1; C.u = 0; C.d1 = HNB_railFork(L0, C); if (C.d1 >= 0 && C.d1 !== C.d0) HNB_screech(C);
  }
  HNB_railPut(C, W); if (C.v > 45) HNB_runsOver(C, L0);
}
/** who and what is on the rails before it: thrown off to the side he stands on, into whoever is there; one too heavy for that is shoved, and costs it its way */
function HNB_runsOver(C, L0) {
  const K = HNB_CT, c = Math.cos(C.way), s = Math.sin(C.way), by = C.by && C.by.alive ? C.by : nearestHero(C.x, C.y), k = clamp(C.v / Math.max(60, TUNE.cartSpeed), .2, 1.2);
  for (const q of L0.things) if (q.kind === 'HNB_cart' && q !== C && !q.dead && !q.rider && C.v > q.v + 20 && !(C.met.get(q) > game.time)) { const dx = q.x - C.x, dy = q.y - C.y, a = dx * c + dy * s; if (a > 0 && a < K.long * 2 && Math.abs(dy * c - dx * s) < K.wide * 2) { C.met.set(q, game.time + .3); HNB_shunts(C, q, L0); } }
  if (!by || ED.net === 'client') return;
  for (const m of ED.foes.slice()) {
    if (!m.alive || m.spawnT > 0 || (m.z || 0) > 18 || (m.act && m.act.noHit)) continue; const dx = m.x - C.x, dy = m.y - C.y, a = dx * c + dy * s, b = dy * c - dx * s; if (a < -K.long || a > K.long + 4 + m.r || Math.abs(b) > K.wide + m.r || C.met.get(m) > game.time) continue; C.met.set(m, game.time + .5);
    const big = m.boss || (m.mass || 1) >= K.heavy, q = Math.abs(b) > 1 ? Math.sign(b) : E.hash2(m.x | 0, m.y | 0) < .5 ? 1 : -1, ang = C.way + q * (.5 + .3 * E.hash2(m.y | 0, m.x | 0));
    dealDamage(m, heroHit(by, TUNE.cartHit * (.5 + .5 * k), { tags: ['melee', 'body'], kb: big ? 110 : 200, extra: { ang, up: big ? 0 : 100, stun: big ? .5 : .3 } })); if (m.alive && !big) flingFoe(m, { by, ang, speed: K.fling * (.6 + .4 * k), up: 95 });
    HNB_seen(() => HNB_bump(m.x, m.y, big)); C.v *= m.boss ? 0 : big ? .5 : .95; if (m.boss) { C.d1 = -1; C.u = Math.max(C.u, K.stop); HNB_railEnd(C, L0); return; }
  }
  eachThing(C.x + c * K.long, C.y + s * K.long, 6, t => { if (t === C || C.met.get(t) > game.time) return; C.met.set(t, game.time + .5); hitThing(t, Object.assign(heroHit(by, TUNE.cartHit, { tags: ['melee', 'body', 'aoe'], kb: 220 }), { ang: C.way })); });
}
/** cart q stands before cart C: it takes most of C's way over, and runs on before it; with nowhere to run it is the end of the line for C */
function HNB_shunts(C, q, L0) {
  const d = C.d0, W = L0.map.w, same = q.d0 === d; HNB_seen(() => HNB_bump((C.x + q.x) / 2, (C.y + q.y) / 2, true)); if (HNB_railOn(L0, q.i, d) < 0) { C.d1 = -1; HNB_railEnd(C, L0); return; }
  if (ED.net === 'client') { C.v *= .62; return; } if (!same) { q.u = ((q.d0 - d) & 3) === 2 ? 16 - q.u : 8; q.d0 = d; } q.d1 = d; q.by = C.by; q.met.clear(); q.v = Math.max(q.v, C.v * .96); C.v *= .62; HNB_railPut(q, W);
}
/** the end of the line: it stops dead on its nose, what was in it goes on (its ore, and he), and whoever stands before it is hit by that */
function HNB_railEnd(C, L0) {
  const K = HNB_CT, hard = clamp(C.v / Math.max(60, TUNE.cartSpeed), .15, 1), h = C.rider, x = C.x + Math.cos(C.way) * K.long, y = C.y + Math.sin(C.way) * K.long, by = C.by; C.v = 0; C.d1 = -1; HNB_banged(C, hard);
  if (ED.net !== 'client' && by) hitCircle('hero', x + Math.cos(C.way) * 12, y + Math.sin(C.way) * 12, 22, u => (u === C ? null : Object.assign(heroHit(by, TUNE.cartHit * .8 * hard, { tags: ['melee', 'aoe', 'body'], kb: 210 }), { ang: C.way, up: 80, stun: .4 })));
  if (h) HNB_offCart(h, C, true); C.met.clear(); C.rest = K.rest;
}
/** (every copy sees and hears these: C.bang, C.v in its record) */
function HNB_banged(C, k) {
  const c = Math.cos(C.way), s = Math.sin(C.way), x = C.x + c * 9, y = C.y + s * 9; C.nose = .001; C.noseK = k; C.bang = ((C.bang || 0) + 1) % 100; C.heap = 0;
  for (let i = 0; i < 14; i++) { const a = C.way + (E.hash2(i, C.bang) - .5) * 1.3, v = (60 + 130 * E.hash2(C.bang, i)) * (.4 + .6 * k); P.add({ kind: 'bit', x, y, z: 10, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vz: 40 + 80 * E.hash2(i, 7), g: 420, bounce: .35, max: 1.1, size: i % 3 ? 2 : 1, color: i % 4 ? '#6a625a' : '#6ad8ff' }); }
  P.dust(x, y, 0, 10, { speed: 60 }); P.sparks(x, y, 4, 10, C.way + Math.PI, { color: '#ffb060', hot: '#fff0c0' }); sfxAt('hnd_gate_land', C, { far: 2 }); sfxAt('hnd_burst_wood', C, { vol: .5, far: 2 }); shake(4 * k); game.freeze(.05);
}
function HNB_screech(C) { sfxAt('hnd_chain', C, { pitch: 1.5, vol: .7, far: 1.6 }); const c = Math.cos(C.way), s = Math.sin(C.way), q = (((C.d1 - C.d0) & 3) === 1 ? -1 : 1) * 3.5; P.sparks(C.x - s * q, C.y + c * q, 1, 9, C.way + Math.PI, { color: '#ffb84a', hot: '#fff6d0' }); }
function HNB_bump(x, y, big) { P.impact(x, y, 8, big ? 7 : 4, '#fff0c0'); P.dust(x, y, 0, big ? 5 : 2, { speed: 50 }); sfxAt('hnd_body_wall', { x, y }, { vol: .8 }); shake(big ? 4 : 2); game.freeze(big ? .06 : .03); }
/** hero h gets into cart C and rides it (the use "Ride"): a hop in (.3 s), and it gathers way */
function HNB_ride(h, C) {
  const L0 = ED.L, K = HNB_CT, W = L0.map.w; if (MOV.off || C.rider || C.rest > 0 || C.v > 20 || !h || !h.alive || h.dead) return false; const d = HNB_railWays(L0, C.i, h)[0]; if (d === undefined) return false;
  const x0 = h.x, y0 = h.y; let t = 0, in1 = false, gap = 0, atk = null, side = 1, got = null;
  MOV.applied = true; C.u = d === C.d0 ? C.u : ((d - C.d0) & 3) === 2 ? 16 - C.u : 8; C.d0 = C.d1 = d; C.rider = h; C.heldBy = h; C.by = h; C.solid = false; C.v = 0; C.met.clear(); HNB_railPut(C, W); C.ang = C.way; h.vx = h.vy = 0;
  startAction(h, { name: 'HNB_ride' /* not words */, cart: C, atUse: C.use, cancel: false, interrupt: false, noDown: true, noShadow: true, quiet: true, collide: false, moveK: 0, face: C.way, z: 0, slots: true, rig: { air: true },
    use: () => (in1 ? [TX('edge.prompt.leap'), TX('edge.verb.leap'), () => HNB_offCart(h, C, false)] : null),
    update(dt) {
      this.t += dt; t += dt; const at = () => [C.x - Math.cos(C.ang) * K.seat, C.y - Math.sin(C.ang) * K.seat];
      if (!in1) {   // into it, and down onto the ore
        const u = Math.min(1, t / K.hop), [x, y] = at(); h.x = lerp(x0, x, u); h.y = lerp(y0, y, u); this.z = K.feet * u + 60 * u * (1 - u); this.face = C.way; this.rig = u < .82 ? { air: true, vz: 90 * (1 - 2 * u) } : { seat: 6, fights: true };
        if (u >= 1) { in1 = true; this.atUse = null; sfxAt('hnd_kneel', h, { pitch: .9 }); P.dust(C.x, C.y, 8, 5, { speed: 24 }); handsEvent('mounted', { h, on: C }); C.v = 40; } return true;
      }
      if (C.rider !== h || C.dead) { HNB_offCart(h, C, false); return true; } HNB_railGoes(C, dt, L0); if (h.act !== this) return true; const [x, y] = at(), go = C.v / Math.max(60, TUNE.cartSpeed); h.x = x; h.y = y; this.face = C.ang; this.z = K.feet + HNB_jolt_(C); if (C.v > 90) MOV_hold(h); gap -= dt;
      if (h.dodgeQ > 0) { h.dodgeQ = 0; HNB_offCart(h, C, false); return true; }
      if (gap <= 0 && (h.slotQ || SLOT_ACTS.some(a => heroInput(h).down(a)))) {   // a blow to the side somebody is on (held, one after another)
        h.slotQ = null; let b = null, bd = K.reach + 8; eachEnemy('hero', h.x, h.y, K.reach + 14, m => { const q = Math.hypot(m.x - h.x, m.y - h.y) - (m.r || 5), a = Math.abs(E.angDiff(C.way, Math.atan2(m.y - h.y, m.x - h.x))); if (q < bd && a < 2.6 && !(m.act && m.act.name === 'thrown')) { bd = q; b = m; } });
        side = b ? ((b.y - h.y) * Math.cos(C.way) - (b.x - h.x) * Math.sin(C.way) > 0 ? 1 : -1) : -side; atk = new E.Attack(side > 0 ? 'slash' : 'backslash', { wind: .07, active: .12, recover: .16 }); atk.start(); got = new Set(); gap = K.gap; sfx('swing', { vol: .7 });
      }
      if (atk) {
        atk.update(dt); if (atk.phase === 'active' || atk.phase === 'recover') { const w = C.way + side * 1.35; hitCone('hero', h.x, h.y, w, K.reach, 1.25, u => (u === C ? null : Object.assign(heroHit(h, 1.05, { tags: ['melee'], kb: 170 }), { ang: C.way + side * .8, up: 40 })), got); }
        if (!atk.busy) atk = null;
      }
      const lean = clamp((C.bend || 0) * .5 + (atk ? side * .12 : 0), -.6, .6), hp = HNB_cartAt(C, 6.5, -K.wide * .85, K.high + .5);
      this.rig = Object.assign({ seat: 6, fights: true, seatBank: lean, handL: 1, handLX: hp[0], handLY: hp[1], handLZ: hp[2], expr: go > .7 ? 'shout' : null }, atk ? { attack: atk.state, leanOut: side } : null); return true;
    },
    end() { if (C.rider === h) { C.rider = null; C.heldBy = null; if (h === netOwn()) C.NET_own = game.time + .8; } h.drawExtra = h.drawExtra === C.front ? null : h.drawExtra; h.z = this.z = 0; }
  });
  return true;
}
/** how it shakes under him, and tips on a bend */
const HNB_jolt_ = C => .5 * Math.sin(C.went * .9) * clamp(C.v / 160, 0, 1) + 2.4 * Math.abs(C.bank || 0);
/** the farthest place, `near` to `far` from (x, y) along ang, that one in the air comes down on: over low walls, not through high ones, on open floor with room about it ([x, y, how far]), or null */
function HNB_spot(L0, x, y, ang, far, near = 14) {
  const c = Math.cos(ang), s = Math.sin(ang), m = L0.map; let best = null; for (let d = 4; d <= far; d += 4) { const X = x + c * d, Y = y + s * d, q = m.cell(Math.floor(X / T16), Math.floor(Y / T16)); if (q === 1 || q === 2) break; if (d >= near && [[0, 0], [6, 0], [-6, 0], [0, 6], [0, -6]].every(o => botWalkable(L0, X + o[0], Y + o[1])) && !L0.things.some(t => t.solid && !t.dead && Math.hypot(t.x - X, t.y - Y) < (t.r || 5) + 6)) best = [X, Y, d]; } return best;
}
/** he is out of cart C: thrown by it as it stops, over its nose, turning over, flat on his back (a press of his roll in the air saves him that); or by his own leap, the way he pushes, else to the side
 *  with more room, into a roll, and it runs on alone */
function HNB_offCart(h, C, thrown) {
  const L0 = ED.L, K = HNB_CT, s = MOV_stick(h), l = Math.hypot(s[0], s[1]), W = C.way, far = thrown ? K.thrown * (.55 + .45 * clamp(C.noseK || 1, 0, 1)) : K.leap; let to = null, dir = W;
  const ways = thrown ? [0, .4, -.4, .9, -.9, 1.5, -1.5, 2.3, -2.3, Math.PI] : (l > .3 ? [E.angDiff(W, Math.atan2(s[1], s[0]))] : []).concat([1.1, -1.1].sort((a, b) => ((q => (q ? q[2] : 0))(HNB_spot(L0, h.x, h.y, W + b, K.leap)) - (q => (q ? q[2] : 0))(HNB_spot(L0, h.x, h.y, W + a, K.leap)))), [.5, -.5, 1.8, -1.8, 2.6, -2.6]);
  for (const w of ways) { to = HNB_spot(L0, h.x, h.y, W + w, far); if (to) { dir = W + w; break; } } if (!to) { const q = MOV_ashore(L0, h.x, h.y, h.r); to = [q ? q.x : h.x, q ? q.y : h.y, 8]; }
  const x0 = h.x, y0 = h.y, z0 = K.feet + 3, T = thrown ? .5 + to[2] / 300 : .26 + to[2] / 260, hi = thrown ? 20 : 11; let up = null, flat = 0, save = false; endAction(h); h.vx = h.vy = 0; h.dodgeQ = 0; h.slotQ = null; handsEvent(thrown ? 'thrownOff' : 'leaptOff', { h, on: C });
  startAction(h, { name: thrown ? 'HNB_thrown' /* not words */ : 'HNB_leap' /* not words */, cancel: false, interrupt: false, noDown: true, quiet: true, collide: false, moveK: 0, face: dir, z: z0, rig: { air: true }, felled: thrown,
    update(dt) {
      this.t += dt; const u = Math.min(1, this.t / T); if (thrown && h.dodgeQ > 0) { h.dodgeQ = 0; save = save || u > .35; } if (u < 1) h.inv = Math.max(h.inv, .1);
      if (u < 1) { h.x = lerp(x0, to[0], u); h.y = lerp(y0, to[1], u); this.z = z0 * (1 - u) + 4 * hi * u * (1 - u); this.rig = thrown ? { tumble: Math.max(.001, u), down: 1, lie: 'back', hurt: true, air: true, expr: 'shout' } : { air: true, vz: 130 * (1 - 2 * u) }; return true; }
      h.x = to[0]; h.y = to[1]; this.z = h.z = 0; this.collide = true;
      if (!thrown || save) { h.dodgeQ = 0; if (MOV_rollOk(L0, h.x, h.y, dir) && MOV_roll(h, dir)) return true; if (h.rig.land) h.rig.land(.6); P.dust(h.x, h.y, 0, 7, { speed: 40 }); sfxBody(h, { hard: .3 }); return false; }
      if (!flat) { P.dust(h.x, h.y, 0, 12, { speed: 60 }); sfxBody(h, { hard: .7 }); shake(3); } flat += dt; if (flat < .3) { this.rig = { down: 1, lie: 'back' }; return true; }
      if (!up) up = new E.Action('getUp', { body: h, lie: 'back', speed: 1.9 }); this.cancel = flat > .45; const on = up.update(dt); this.rig = up.rigState(); if (!on) MOV_mercy(h); return on;
    } });
  return true;
}
/** a piece of the theme's dressing makes way for the thing itself: hidden, never taken out of the level (17-hands.js, 1) */
const HNB_away = t => { t.hidden = true; t.solid = false; };
/** set out: each of the mine's carts on its own rails where the ride from it is a long one, one of them as near the way as can be; and what stands at the end of a line that ends in the open */
function HNB_carts(L0, R) {
  const m = L0.map, W = m.w; if (!L0._wrd) return; const old = L0.things.filter(t => t.kind === 'deco' && t.deco === 'cart' && !t.dead && !t.hidden), rails = [], K = HNB_CT; for (const t of old) HNB_away(t);
  for (let i = 0; i < L0._wrd.length; i++) if (L0._wrd[i]) { const n = Math.max(...[0, 1, 2, 3].map(d => HNB_railRun(L0, i, d))); if (n >= K.run) rails.push([i, n]); } if (!rails.length) return;
  const way = [...HNB_way(L0)].map(i => HNB_mid(W, i)), far = i => { const [x, y] = HNB_mid(W, i); return way.reduce((a, q) => Math.min(a, Math.hypot(q[0] - x, q[1] - y)), 1e9); }, taken = [], n = clamp(old.length, 1, 5);
  const free = i => { const [x, y] = HNB_mid(W, i); return !taken.some(q => Math.hypot(q[0] - x, q[1] - y) < 90) && Math.hypot(x - L0.start.x, y - L0.start.y) > 44 && !L0.things.some(t => !t.dead && !t.hidden && t.kind !== 'mapmark' && Math.hypot(t.x - x, t.y - y) < 13 + (t.r || 0)) && HNB_DIR.some(([a, b]) => [1, -1].every(k => m.walkable((i % W) + (b ? k : 0), ((i / W) | 0) + (a ? k : 0)))); };
  for (let k = 0; k < n; k++) {
    let best = null, bs = -1e9; for (const [i, run] of rails) { if (!free(i)) continue; const s = Math.min(run, 16) * (k ? 1 : .8) - (k ? 0 : far(i) / 9) + R() * 3; if (s > bs) { bs = s; best = i; } } if (best === null) break; const [x, y] = HNB_mid(W, best); taken.push([x, y]);
    const d0 = HNB_railWays(L0, best, null)[0], C = addThing(L0, { kind: 'HNB_cart' /* not words */, x, y, r: 7, solid: true, hittable: false, top: 12, i: best, u: 8, d0, d1: d0, v: 0, ang: HNB_ang(d0), way: HNB_ang(d0), bend: 0, bank: 0, nose: 0, went: 0, heap: 1, rest: 0, rider: null, by: null, met: new Map(), mapColor: '#c08a50',
      wood: WLD_tn(L0, '#6a4a2e'), iron: WLD_tn(L0, '#4a4a56'), ore: WLD_tn(L0, '#6a625a'), glow: WLD_c(L0, '#6ad8ff'), update(dt, L1) { if (this.v > 0 && !this.rider) HNB_railGoes(this, dt, L1); HNB_cartShow(this, dt); }, draw(r) { HNB_cartDraw(this, r); } });
    addUse(L0, { thing: C, id: 'ride', r: 12, fight: true, rank: 1, text: TX('edge.prompt.ride'), verb: TX('edge.verb.ride'), can: () => !C.rider && !(C.rest > 0) && C.v < 20 && [0, 1, 2, 3].some(d => HNB_railOn(L0, C.i, d) >= 0), press: h => HNB_ride(h, C), bot: () => true });
  }
  const ends = new Set(); for (const [x, y] of taken) { const q = [Math.floor(y / T16) * W + Math.floor(x / T16)], seen = new Set(q); for (let k = 0; k < q.length; k++) for (const d of [0, 1, 2, 3]) { const j = HNB_railOn(L0, q[k], d); if (j >= 0) { if (!seen.has(j)) { seen.add(j); q.push(j); } } else if (L0._wrd[q[k]] & (d & 1 ? 2 : 1)) { const e = q[k] + HNB_DIR[d][0] + HNB_DIR[d][1] * W; if (m.walkable(e % W, (e / W) | 0)) ends.add(q[k] * 4 + d); } } }
  for (const e of ends) { const i = e >> 2, d = e & 3, [x, y] = HNB_mid(W, i); addThing(L0, { kind: 'HNB_buffer' /* not words */, x: x + HNB_DIR[d][0] * 8, y: y + HNB_DIR[d][1] * 8, d, r: 4, solid: false, hittable: false, wood: WLD_tn(L0, '#6a4a2e'), iron: WLD_tn(L0, '#8a8a96'), draw(r) { HNB_bufferDraw(this, r); } }); }
}
/** what is seen and heard of it on every copy: it turns after its way and leans out of a bend, its wheels ring over the joints, sparks, dust, and it falls back from its nose */
function HNB_cartShow(C, dt) {
  const v = C.v || 0; C.rest = Math.max(0, C.rest - dt); C.solid = !C.rider && v < 20; C.ang += clamp(E.angDiff(C.ang, C.way), -1, 1) * Math.min(1, dt * 15); C.went += v * dt; const lean = C.bend ? -C.bend * .34 * clamp(v / 110, 0, 1) : 0; C.bank += (lean - C.bank) * Math.min(1, dt * 13);
  if (C.nose > 0) { C.nose += dt; if (C.nose > .5) { C.nose = 0; P.dust(C.x, C.y, 0, 7, { speed: 34 }); sfxAt('hnd_gate_land', C, { vol: .5, pitch: 1.2 }); shake(1.2); } } if (C.heap < 1 && !C.rider && v < 20) C.heap = Math.min(1, C.heap + dt * .25);
  if (v > 20) { if (sfxRun(C, 'hnd_cart', v * dt, 22, clamp(v / 230, 0, 1), C) && v > 120) { const c = Math.cos(C.way), s = Math.sin(C.way), q = C.went % 44 < 22 ? 3.5 : -3.5; P.sparks(C.x - c * 6 - s * q, C.y - s * 6 + c * q, 1, 2, C.way + Math.PI, { color: '#ffb84a', hot: '#fff6d0' }); P.dust(C.x - c * 9, C.y - s * 9, 0, 1, { speed: 12 }); } }
  const h = C.rider; if (h && C.v >= 0 && h.rigState && h.rigState.seat) { if (!C.front) C.front = (g, ox, oy, view) => HNB_cartFront(C, h, g, ox, oy, view); h.drawExtra = C.front; } else if (C.front) { for (const q of PTY.all || ED.heroes) if (q.drawExtra === C.front) q.drawExtra = null; if (!h) C.front = null; }
}
/** a point of its body (a: ahead of its middle, b: to its right, c: up) in the world: tipped onto the wheels of one side by its bank, onto its front ones by its nose */
function HNB_cartAt(C, a, b, c) {
  const k = C.bank || 0, q = k > 0 ? 4 : -4, n = C.nose > 0 ? (C.noseK || 1) * .62 * (C.nose < .1 ? C.nose / .1 : Math.max(0, 1 - Math.pow((C.nose - .1) / .4, 2))) : 0; let B = q + (b - q) * Math.cos(k) + c * Math.sin(k), z = c * Math.cos(k) - (b - q) * Math.sin(k), A = a; if (n) { A = 6 + (a - 6) * Math.cos(n) + z * Math.sin(n); z = z * Math.cos(n) - (a - 6) * Math.sin(n); }
  const s = Math.sin(C.ang), w = Math.cos(C.ang); return [C.x + w * A - s * B, C.y + s * A + w * B, Math.max(0, z)];
}
/** its four sides, nearest the camera last: [the corners at the foot, at the rim, does it show its outside] */
function HNB_cartSides(C, view) {
  const K = HNB_CT, L1 = K.long, W1 = K.wide, l = L1 - 2, w = W1 - 1.6, c = Math.cos(C.ang), s = Math.sin(C.ang);
  return [[[l, -w], [l, w], [L1, -W1], [L1, W1], c, s], [[-l, w], [-l, -w], [-L1, W1], [-L1, -W1], -c, -s], [[l, w], [-l, w], [L1, W1], [-L1, W1], -s, c], [[-l, -w], [l, -w], [-L1, -W1], [L1, -W1], s, -c]].map(q => ({ q, f: q[4] * view.fx + q[5] * view.fy, e: q[4] * view.ax + q[5] * view.ay }));
}
function HNB_side(C, g, p, S, out) {
  const K = HNB_CT, q = S.q, w = C.wood, i = C.iron, A = [HNB_cartAt(C, ...q[0], K.low), HNB_cartAt(C, ...q[1], K.low), HNB_cartAt(C, ...q[3], K.high), HNB_cartAt(C, ...q[2], K.high)].map(p), base = out ? (S.e < 0 ? w.lt : w.base) : w.deep; px.poly(g, A, base);
  const at = (u, v) => { const a = [lerp(A[0][0], A[1][0], u), lerp(A[0][1], A[1][1], u)], b = [lerp(A[3][0], A[2][0], u), lerp(A[3][1], A[2][1], u)]; return [lerp(a[0], b[0], v), lerp(a[1], b[1], v)]; }, line = (a, b, c) => px.line(g, a[0], a[1], b[0], b[1], c);
  if (out) { line(at(0, .34), at(1, .34), S.e < 0 ? w.base : w.sh); line(at(0, .67), at(1, .67), S.e < 0 ? w.base : w.sh); line(at(0, .04), at(1, .04), i.deep); for (const u of [.03, .97]) line(at(u, 0), at(u, 1), i.sh); }
  line(at(0, 1), at(1, 1), out ? i.lt : i.base);
}
function HNB_cartDraw(C, r) {
  if (!r.visible(C.x, C.y, 0, 40, 60, 40)) return; const K = HNB_CT, c = Math.cos(C.ang), s = Math.sin(C.ang), rid = C.front && C.rider && C.rider.drawExtra === C.front, by = rid ? C.rider : C;   // (by: with him in it all of it but its near sides goes under him, wherever he sits)
  r.decal(g => px.polyDither(g, [[-9, -6], [9, -6], [9, 6], [-9, 6]].map(([a, b]) => r.w(C.x + c * a - s * b, C.y + s * a + c * b, 0)), '#0a0810', .5, r.ix, r.iy));
  r.queue(by.x, by.y, 0, g => {
    const p = q => r.w(q[0], q[1], q[2]), z = r.view.zoom || 1, W4 = [[5.6, -4.3], [5.6, 4.3], [-5.6, -4.3], [-5.6, 4.3]].map(([a, b]) => ({ q: HNB_cartAt(C, a, b, 2.4), f: (c * a - s * b) * r.view.fx + (s * a + c * b) * r.view.fy })).sort((a, b) => a.f - b.f), wheel = w => { const o = p(w.q), a = C.went / 2.4; px.disc(g, o[0], o[1], 2.7 * z, '#16141c'); px.disc(g, o[0], o[1], 2 * z, C.iron.base); px.line(g, o[0] - Math.cos(a) * 1.6 * z, o[1] - Math.sin(a) * 1.6 * z, o[0] + Math.cos(a) * 1.6 * z, o[1] + Math.sin(a) * 1.6 * z, C.iron.hi); };
    wheel(W4[0]); wheel(W4[1]); const S = HNB_cartSides(C, r.view).sort((a, b) => a.f - b.f), fl = [[7, -3.8], [7, 3.8], [-7, 3.8], [-7, -3.8]].map(q => p(HNB_cartAt(C, q[0], q[1], K.low + .5))); px.poly(g, fl, C.wood.deep); for (const q of S) if (q.f <= 0) HNB_side(C, g, p, q, false);
    HNB_oreDraw(C, g, p, z, rid); for (const w of [W4[2], W4[3]]) wheel(w); if (!rid) for (const q of S) if (q.f > 0) HNB_side(C, g, p, q, true);
  }, { bias: rid ? -1 : 0 });
  if (!rid) r.queue(C.x, C.y, 12, g => { const z = r.view.zoom || 1; px.glow(g, 1); for (const [a, b, h] of [[4.5, -1.5, 13], [-1, 1.8, 13.6], [-5, -1, 12.6]]) { const o = r.w(...HNB_cartAt(C, a, b, h - (1 - C.heap) * 5)); px.poly(g, [[o[0] - 1.3 * z, o[1] + 1], [o[0], o[1] - 3.2 * z], [o[0] + 1.3 * z, o[1] + 1]], C.glow); px.dot(g, o[0], o[1] - 2 * z, '#ffffff'); } }, { emissive: true, bias: .01 });
  if (r.gpu) L.add(C.x, C.y, 13, 46, .35, { color: C.glow });
}
/** the ore in it: a heap, or with him on it what is left round his feet */
function HNB_oreDraw(C, g, p, z, rid) { for (let i = 0; i < 16; i++) { const a = E.hash2(i, 3) * 14 - 7, b = (E.hash2(i, 5) - .5) * 8, hi = (rid ? 6.5 : 10.4 + 2.6 * (1 - (a * a / 60 + b * b / 24))) * (.45 + .55 * C.heap), o = p(HNB_cartAt(C, a, b, Math.max(4.4, hi))), q = 1.5 + E.hash2(i, 9) * .8; px.disc(g, o[0], o[1], q * z + .5, C.ore.deep); px.disc(g, o[0], o[1], q * z, i % 3 ? C.ore.sh : C.ore.base); px.dot(g, o[0] - z * .7, o[1] - z * .7, C.ore.lt); } }
/** with him in it: the sides nearer the camera go over his legs, as a part of his own picture */
function HNB_cartFront(C, h, g, ox, oy, view) { if (C.rider !== h) return; const o = view.p(h.x, h.y, MOV_drawZ(h, view)), p = q => { const w = view.p(q[0], q[1], q[2]); return [ox + w[0] - o[0], oy + w[1] - o[1]]; }; for (const q of HNB_cartSides(C, view).sort((a, b) => a.f - b.f)) if (q.f > 0) HNB_side(C, g, p, q, true); }
/** the stop at the end of a line: two posts and an iron-shod beam across them */
function HNB_bufferDraw(t, r) {
  if (!r.visible(t.x, t.y, 0, 30, 30, 30)) return; const [a, b] = HNB_DIR[t.d]; r.shadow(t.x, t.y, 6, .4);
  r.queue(t.x, t.y, 0, g => { const z = r.view.zoom || 1; for (const k of [-1, 1]) { const p = r.w(t.x - b * 4.5 * k, t.y + a * 4.5 * k, 0), q = r.w(t.x - b * 4.5 * k, t.y + a * 4.5 * k, 9), l = r.w(t.x - b * 4.5 * k + a * 4, t.y + a * 4.5 * k + b * 4, 0); px.line(g, l[0], l[1], q[0], q[1] + 2, t.wood.deep, 2 * z); px.line(g, p[0], p[1], q[0], q[1], t.wood.sh, 2 * z); } r.box(g, t.x - Math.abs(b) * 7 - Math.abs(a) * 1.4, t.y - Math.abs(a) * 7 - Math.abs(b) * 1.4, 6, t.x + Math.abs(b) * 7 + Math.abs(a) * 1.4, t.y + Math.abs(a) * 7 + Math.abs(b) * 1.4, 10, t.wood.lt, t.wood.base); const p = r.w(t.x - b * 6 - a * 1.5, t.y - a * 6 - b * 1.5, 8), q = r.w(t.x + b * 6 - a * 1.5, t.y + a * 6 - b * 1.5, 8); px.line(g, p[0], p[1], q[0], q[1], t.iron.base); });
}
def('placers', 'carts', { place: HNB_carts });

/* ---------- 4. CHAINS, AND THE CAGES THEY HOLD ---------- */
/** top: how high it is made fast, in the dark; grip: where his hands have it; out: how far they are from its middle at full swing; tilt: how flat he lies on the air (rad); turn: a turn round it (s); sole: how far out his boots go;
 *  fling: how far it lets him fly; room: clear floor it wants about it; rest: before anyone takes it again (s) */
const HNB_CH = { top: 118, grip: 41, out: 15, tilt: 1.05, turn: .62, reach: .17, sole: 40, fling: 58, room: 44, rest: .8 };
/** hang: how high its floor hangs; rad, high: its size; fall: how it falls (u/s²); blast: who its fall reaches; hold: how long it has whoever is in it (s); room: clear floor under it; near, far: how far off its ring stands */
const HNB_CG = { hang: 50, rad: 12, high: 25, fall: 950, blast: 25, hold: 3, room: 27, near: 34, far: 66 };
/** hero h takes hold of chain C and is off his feet: round it, boots out, through everyone, one turn and as much of the next as it takes to let go the way he pushes (else on past it, the way he came), and out of
 *  the flight in a roll. Nothing reaches him on it */
function HNB_whirl(h, C) {
  const L0 = ED.L, K = HNB_CH; if (MOV.off || C.rider || C.rest > 0 || !h || !h.alive || h.dead) return false; const G = MOV_grip(h), x0 = h.x, y0 = h.y, a0 = Math.atan2(y0 - C.y, x0 - C.x), at0 = Math.hypot(x0 - C.x, y0 - C.y) > 2 ? a0 : h.facing + Math.PI, s0 = MOV_stick(h);
  const spin = (Math.cos(at0) * s0[1] - Math.sin(at0) * s0[0]) < -.2 ? -1 : 1, want = () => { const s = MOV_stick(h); return Math.hypot(s[0], s[1]) > .3 ? Math.atan2(s[1], s[0]) : null; }; let t = 0, a = at0, exit = at0 + Math.PI, total = 0, got = new Set(), half = 0, on = false;
  const plan = () => { const w = want(); if (w !== null) exit = w; let d = (exit - spin * Math.PI / 2 - at0) * spin; d = ((d % TAU) + TAU) % TAU; total = TAU + (d > TAU * .8 ? d - TAU : d); };   // (how far round he goes: he leaves along the circle)
  MOV.applied = true; C.rider = h; C.heldBy = h; h.vx = h.vy = 0; plan();
  startAction(h, { name: 'HNB_whirl' /* not words */, chain: C, atUse: C.use, cancel: false, interrupt: false, noDown: true, noShadow: false, quiet: true, collide: false, moveK: 0, face: at0 + Math.PI, z: 0, rig: { reach: true },
    update(dt) {
      this.t += dt; t += dt; MOV_hold(h); const zg = K.grip - G;
      if (!on) { const u = Math.min(1, t / K.reach); h.x = lerp(x0, C.x + Math.cos(at0) * 5, u); h.y = lerp(y0, C.y + Math.sin(at0) * 5, u); this.z = zg * u * u; this.rig = { reach: true, air: u > .5 }; if (u >= 1) { on = true; t = 0; this.atUse = null; MOV_sheathe(h, this, true); C.hung = h; sfxAt('hnd_chain', C, { far: 1.6 }); sfxAt('hnd_grip', h); handsEvent('mounted', { h, on: C }); } return true; }
      const T = K.turn * total / TAU, u = Math.min(1, t / T); if (u < .55) plan(); const e = u + .06 * Math.sin(TAU * u) * (u < .5 ? -1 : 0), q = E.ease.outQuad(Math.min(1, u * 3)), r1 = lerp(5, K.out, q); a = at0 + spin * total * e;
      h.x = C.x + Math.cos(a) * r1; h.y = C.y + Math.sin(a) * r1; this.z = zg + 2 * q; this.face = a + spin * .62 * q; this.rig = { swing: Math.max(.05, K.tilt * q), expr: 'shout' }; C.way = a; C.lean = r1;
      if (u > .1 && ED.net !== 'client') HNB_boots(h, C, a, spin, got);
      if (Math.floor(total * e / Math.PI) > half) { half++; got = new Set(); sfx('whoosh', { vol: .6, pitch: .85 + .08 * half }); P.dust(C.x + Math.cos(a) * 30, C.y + Math.sin(a) * 30, 0, 2, { speed: 26 }); sfxAt('hnd_chain', C, { vol: .5, pitch: 1.1 }); }
      if (u < 1) return true; HNB_letFly(h, C, exit); return true;
    },
    end() { MOV_sheathe(h, this, false); if (C.rider === h) { C.rider = null; C.heldBy = null; C.hung = null; if (h === netOwn()) C.NET_own = game.time + .8; C.rest = K.rest; C.kick = 1; } h.z = this.z = 0; }
  });
  return true;
}
/** his boots on their way round chain C: whoever they meet flies out and on the way they go, each once in half a turn */
function HNB_boots(h, C, a, spin, got) {
  const K = HNB_CH, hit = u => { if (u === C || u.of === C) return null; const b = Math.atan2(u.y - C.y, u.x - C.x) + spin * .7; return Object.assign(heroHit(h, TUNE.chainHit, { tags: ['melee', 'body'], kb: 235 }), { ang: b, up: 75, stun: .35 }); };
  let n = 0; for (const s of [16, 27, K.sole - 5]) n += hitCircle('hero', C.x + Math.cos(a) * s, C.y + Math.sin(a) * s, 8, hit, got); if (n) { HNB_seen(() => HNB_bump(C.x + Math.cos(a) * 32, C.y + Math.sin(a) * 32, n > 1)); C.kick = 1; }
}
/** he lets go: on through the air along ang, over low walls, and down into a roll */
function HNB_letFly(h, C, ang) {
  const L0 = ED.L, K = HNB_CH, x0 = h.x, y0 = h.y, z0 = h.z; let to = null, dir = ang; for (const w of [0, .35, -.35, .8, -.8, 1.4, -1.4, 2.2, -2.2, Math.PI]) { to = HNB_spot(L0, x0, y0, ang + w, K.fling, 18); if (to) { dir = ang + w; break; } } if (!to) { const q = MOV_ashore(L0, x0, y0, h.r); to = [q ? q.x : x0, q ? q.y : y0, 6]; }
  const T = .2 + to[2] / 260; endAction(h); handsEvent('leaptOff', { h, on: C }); sfx('whoosh', { vol: .7, pitch: 1.2 });
  startAction(h, { name: 'HNB_leap' /* not words */, cancel: false, interrupt: false, noDown: true, quiet: true, collide: false, moveK: 0, face: dir, z: z0, rig: { swing: K.tilt * .6 },
    update(dt) {
      this.t += dt; const u = Math.min(1, this.t / T); h.inv = Math.max(h.inv, .1); h.x = lerp(x0, to[0], u); h.y = lerp(y0, to[1], u); this.z = z0 * (1 - u) + 34 * u * (1 - u); this.rig = u < .3 ? { swing: K.tilt * .6 * (1 - u / .3) } : { air: true, vz: 90 * (1 - 2 * u) }; if (u < 1) return true;
      this.z = h.z = 0; this.collide = true; h.dodgeQ = 0; if (MOV_rollOk(L0, h.x, h.y, dir) && MOV_roll(h, dir)) return true; if (h.rig.land) h.rig.land(.6); P.dust(h.x, h.y, 0, 7, { speed: 40 }); sfxBody(h, { hard: .3 }); return false;
    } });
}
/** the ring that holds cage C has been struck: the chain runs out, and down it comes */
function HNB_ringStruck(C, by) { if (C.st) return; MOV.applied = true; C.by = by || nearestHero(C.x, C.y); HNB_cageOff(C); }
/** (every copy: C.st in its record) */
function HNB_cageOff(C) { C.st = 1; C.t = 0; C.vz = 0; C.ran = 0; const o = C.ring; sfxAt('hnd_rope_snap', o, { far: 1.6, pitch: .8 }); sfxAt('hnd_chain', C, { far: 2, pitch: .8 }); P.sparks(o.x, o.y, 12, 10, null, { color: '#ffd080', hot: '#ffffff' }); shake(1.5); }
/** a step of it: it falls, it is down on whoever stood there, it holds them, and it comes apart */
function HNB_cageStep(C, dt, L0) {
  const K = HNB_CG; if (C.st === 1) { C.vz -= K.fall * dt; C.z = Math.max(0, C.z + C.vz * dt); C.ran += dt * 5; if (!C.z) HNB_cageDown(C, L0); } else if (C.st === 2 && (C.t += dt) > (C.full ? K.hold : .5)) HNB_cageBreaks(C);
}
function HNB_cageDown(C, L0) {
  const K = HNB_CG, by = C.by; C.st = 2; C.t = 0; C.full = 0; HNB_cageLands(C); if (ED.net === 'client' || !by) return; const inn = [];
  hitCircle('hero', C.x, C.y, K.blast, u => { if (u === C || u === C.ring) return null; const d = Math.hypot(u.x - C.x, u.y - C.y), a = d > 1 ? Math.atan2(u.y - C.y, u.x - C.x) : 0, under = d < K.rad - 1; if (under && u.team === 'foe') inn.push(u); return Object.assign(heroHit(by, TUNE.cageHit * (under ? 1 : .6), { tags: ['aoe', 'body'], kb: under ? 0 : 210 }), { ang: a, up: under ? 0 : 70, stun: .8 }); });
  for (const m of inn) if (m.alive && !m.boss && (m.mass || 1) < 8 && foeAct(m, { name: 'caged', cage: C, dur: K.hold + .1 })) { C.full++; const d = Math.hypot(m.x - C.x, m.y - C.y), k = Math.min(1, Math.max(0, K.rad - 1 - m.r) / (d || 1)); m.x = C.x + (m.x - C.x) * k; m.y = C.y + (m.y - C.y) * k; m.vx = m.vy = 0; } handsEvent('crashed', { thing: C, into: inn.length ? 'foe' : 'floor', by, k: 1 });
}
function HNB_cageLands(C) { C.z = 0; C.squash = 1; C.solid = true; P.dust(C.x, C.y, 0, 18, { speed: 80 }); P.ring(C.x, C.y, 6, HNB_CG.blast + 8, '#ffe0a0', .3); P.sparks(C.x, C.y, 2, 12, null, { color: '#ffc070', hot: '#fff6d0' }); sfxAt('hnd_gate_land', C, { far: 2.4 }); sfxAt('hnd_chain', C, { vol: .7, pitch: .7 }); shake(6); game.freeze(.07); }
/** its bars give: whoever is in it is out, and a heap of iron stays on the floor */
function HNB_cageBreaks(C) {
  if (C.st > 2) return; C.st = 3; const c = C.iron; for (let i = 0; i < 18; i++) { const a = i / 18 * TAU, v = 40 + 70 * E.hash2(i, 5); P.add({ kind: 'bit', x: C.x + Math.cos(a) * 10, y: C.y + Math.sin(a) * 10, z: 6 + 14 * E.hash2(i, 9), vx: Math.cos(a) * v, vy: Math.sin(a) * v, vz: 40 + 70 * E.hash2(9, i), g: 420, bounce: .3, max: 1.2, size: 2, color: i % 3 ? c.base : c.lt }); }
  sfxAt('hnd_gate_land', C, { pitch: 1.5, vol: .7 }); sfxAt('hnd_chain', C, { pitch: 1.3 }); C.solid = false; if (ED.net !== 'client') for (const m of ED.foes) if (m.act && m.act.name === 'caged' && m.act.cage === C) endFoeAct(m, 'done');
}
def('foeActs', 'caged', { rank: 3, noMind: true, noPush: true, placed: true, update(dt, m, a) { return !a.cage || a.cage.st === 2; }, end(why, m) { if (why === 'done') { m.stunT = .2; m.ai.aware = true; } },
  wear: { rig: (m, u) => ({ hold: [7, 17 + 1.5 * Math.sin(u * 60), 4, 4], look: .3 * Math.sin(u * 40), expr: 'angry' }), blob: (m, u) => ({ squash: .12 + .1 * Math.sin(u * 60), squint: true }), crawler: () => ({ crouch: 1 }) },
  show(dt, m, a) { a.HNB_t = (a.HNB_t || 0) + dt; if (a.HNB_t > .45) { a.HNB_t = 0; sfxAt('hnd_chain', m, { vol: .4, pitch: 1.4 }); } } });
/** set out: of the chains that hang about a level (crypt, forge, clockworks, ossuary; a hoist's in the mine) some come down to where he can reach them, over open floor, and some of the cages hang from a ring he can strike; one of either near the way */
function HNB_hangs(L0, R) {
  const m = L0.map, W = m.w, old = L0.things.filter(t => t.kind === 'deco' && t.deco === 'chain' && !t.dead && !t.hidden), hoist = L0.rec.theme === 'mine'; if (!old.length && !hoist) return; const caged = old.filter(t => t.cage).length, plain = old.length - caged;
  const way = [...HNB_way(L0)].map(i => HNB_mid(W, i)), far = (x, y) => way.reduce((a, q) => Math.min(a, Math.hypot(q[0] - x, q[1] - y)), 1e9), put = [];
  const clear = (x, y, r1, r2) => { for (let d = 8; d <= r1; d += 9) for (let k = 0; k < 12; k++) { const X = x + Math.cos(k * TAU / 12) * d, Y = y + Math.sin(k * TAU / 12) * d, i = Math.floor(Y / T16) * W + Math.floor(X / T16); if (!m.walkable(Math.floor(X / T16), Math.floor(Y / T16)) || (m.floorTags[i] && m.floorTags[i] !== 'rune')) return false; }
    return !L0.things.some(t => !t.dead && !t.hidden && t.kind !== 'mapmark' && !(t.kind === 'deco' && !t.solid) && Math.hypot(t.x - x, t.y - y) < r2 + (t.r || 0)) && !L0.props.some(p => p.r > 0 && Math.hypot(p.x - x, p.y - y) < r2 + p.r) && !(L0.torches || []).some(p => Math.hypot(p.x - x, p.y - y) < r2 + 4) && !put.some(p => Math.hypot(p[0] - x, p[1] - y) < 80) && Math.hypot(x - L0.start.x, y - L0.start.y) > 70 && (!L0.exit || Math.hypot(x - L0.exit.x, y - L0.exit.y) > 60); };
  const spots = []; for (let cy = 2; cy < m.h - 2; cy++) for (let cx = 2; cx < W - 2; cx++) if (m.walkable(cx, cy) && (cx + cy) % 2 === 0) spots.push([(cx + .5) * T16, (cy + .5) * T16]); R.shuffle(spots); for (const p of spots) p.push(far(p[0], p[1]));
  const next = (near, r1, r2) => { let best = null, n = 0; const L1 = near ? spots.slice().sort((a, b) => a[2] - b[2]) : spots; for (const p of L1) { if (!clear(p[0], p[1], r1, r2)) continue; if (!near) return p; if (!best || Math.abs(p[2] - 40) < Math.abs(best[2] - 40)) best = p; if (++n > 40) break; } return best; };
  const tint = t => (t && t.color) || '#5a5866';
  for (let k = 0; k < Math.min(3, Math.max(plain || hoist ? 1 : 0, Math.round(plain * .4))); k++) { const p = next(!k, HNB_CH.room, 30); if (!p) break; const o = old.filter(t => !t.cage && !t.HNB_gone).sort((a, b) => Math.hypot(a.x - p[0], a.y - p[1]) - Math.hypot(b.x - p[0], b.y - p[1]))[0]; if (o) { o.HNB_gone = true; HNB_away(o); } put.push(p); HNB_chainAt(L0, p[0], p[1], tint(o)); }
  for (let k = 0; k < Math.min(3, Math.max(caged ? 1 : 0, Math.round(caged * .5))); k++) {
    let made = false; for (let q = 0; q < 6 && !made; q++) { const p = next(!k && !q, HNB_CG.room, HNB_CG.room); if (!p) break; const ring = HNB_ringSpot(L0, p[0], p[1], R); spots.splice(spots.indexOf(p), 1); if (!ring) continue; made = true;
      const o = old.filter(t => t.cage && !t.HNB_gone).sort((a, b) => Math.hypot(a.x - p[0], a.y - p[1]) - Math.hypot(b.x - p[0], b.y - p[1]))[0]; if (o) { o.HNB_gone = true; HNB_away(o); } put.push(p); HNB_cageHang(L0, p[0], p[1], ring, tint(o)); } if (!made) break; }
}
/** where the ring of a cage at (x, y) can stand: on open floor, with nothing between them, off to a side */
function HNB_ringSpot(L0, x, y, R) {
  const K = HNB_CG, m = L0.map, a0 = R() * TAU; for (let d = K.far; d >= K.near; d -= 8) for (let k = 0; k < 12; k++) { const a = a0 + k * TAU / 12, X = x + Math.cos(a) * d, Y = y + Math.sin(a) * d; if (![[0, 0], [9, 0], [-9, 0], [0, 9], [0, -9]].every(o => botWalkable(L0, X + o[0], Y + o[1]) && !m.floorTags[Math.floor((Y + o[1]) / T16) * m.w + Math.floor((X + o[0]) / T16)]) || !m.los(x, y, X, Y)) continue;
    if (L0.things.some(t => !t.dead && !t.hidden && t.kind !== 'mapmark' && Math.hypot(t.x - X, t.y - Y) < 14 + (t.r || 0)) || L0.props.some(p => p.r > 0 && Math.hypot(p.x - X, p.y - Y) < 10 + p.r)) continue; return [X, Y]; } return null;
}
function HNB_chainAt(L0, x, y, color) {
  const C = addThing(L0, { kind: 'HNB_chain' /* not words */, x, y, r: 3, solid: false, hittable: false, iron: WLD_tn(L0, E.mix(color, '#9a96a8', .35)), t: 0, rest: 0, rider: null, hung: null, way: 0, lean: 0, kick: 0, mapColor: '#a8a4b8', update(dt) { HNB_chainShow(this, dt); }, draw(r) { HNB_chainDraw(this, r); } });
  addUse(L0, { thing: C, id: 'whirl', r: 17, fight: true, rank: 1, text: TX('edge.prompt.whirl'), verb: TX('edge.verb.whirl'), can: () => !C.rider && !(C.rest > 0), press: h => HNB_whirl(h, C), bot: h => { let n = 0, near = false; for (const m of ED.foes) if (m.alive) { if (d2(m.x, m.y, C.x, C.y) < 46 * 46) n++; if (d2(m.x, m.y, h.x, h.y) < 3600) near = true; } return n > 1 || !near; } }); return C;
}
function HNB_cageHang(L0, x, y, ring, color) {
  const iron = WLD_tn(L0, E.mix(color, '#9a96a8', .25)), C = addThing(L0, { kind: 'HNB_cage' /* not words */, x, y, r: 11, z: HNB_CG.hang, solid: false, hittable: false, iron, bone: WLD_tn(L0, '#d8ceb4'), st: 0, t: 0, vz: 0, ran: 0, full: 0, squash: 0, ph: x * .1, by: null, mapColor: '#c8b070', update(dt, L1) { HNB_cageStep(this, dt, L1); HNB_cageShow(this, dt); }, draw(r) { HNB_cageDraw(this, r); } });
  C.ring = addThing(L0, { kind: 'HNB_ring' /* not words */, of: C, x: ring[0], y: ring[1], r: 6, top: 14, solid: true, hittable: true, iron, hitT: -9, update(dt) { this.hitT -= dt; }, onHit(hit) { if (C.st) return; HNB_ringStruck(C, heroOf(hit.src)); }, draw(r) { HNB_ringDraw(this, r); } }); return C;
}
/* ---- their picture ---- */
function HNB_chainShow(C, dt) { C.t += dt; C.rest = Math.max(0, C.rest - dt); C.kick = Math.max(0, C.kick - dt * .8); }
/** one run of links from a to b on the screen */
function HNB_links(g, a, b, z, c, from = 0) { const n = Math.max(2, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / (3.4 * z))); for (let i = from; i < n; i++) { const u = (i + .5) / n, x = lerp(a[0], b[0], u), y = lerp(a[1], b[1], u); if (i & 1) { px.rect(g, x - .5 * z, y - 1.6 * z, Math.max(1, z), 3.4 * z, c.sh); px.dot(g, x, y - z, c.lt); } else { px.ell(g, x, y, 1.6 * z, 2.1 * z, c.deep); px.ell(g, x, y, 1.1 * z, 1.6 * z, c.base); px.dot(g, x, y, c.deep); px.dot(g, x - .8 * z, y - z, c.hi); } } }
/** the way up into the dark, link by link fainter */
function HNB_upLinks(g, a, b, z, c) { const n = 4, dark = [E.mix(c.sh, '#0a0812', .75), E.mix(c.sh, '#0a0812', .5), E.mix(c.base, '#0a0812', .25)]; for (let i = 0; i < n; i++) { const p = [lerp(a[0], b[0], i / n), lerp(a[1], b[1], i / n)], q = [lerp(a[0], b[0], (i + 1) / n), lerp(a[1], b[1], (i + 1) / n)]; if (i < 3) HNB_links(g, p, q, z, { deep: dark[0], sh: dark[Math.max(0, i - 1)], base: dark[i], lt: dark[i], hi: dark[i] }); else HNB_links(g, p, q, z, c); } }
function HNB_chainDraw(C, r) {
  if (!r.visible(C.x, C.y, 0, 60, 150, 40)) return; const K = HNB_CH, h = C.hung, sw = .04 + .3 * C.kick, dx = Math.sin(C.t * 1.7 + C.x) * sw * 14, dy = Math.sin(C.t * 1.3 + C.y) * sw * 9, end = h && h.act && h.act.chain === C ? [h.x, h.y, MOV_drawZ(h, r.view) + MOV_grip(h) * MOV_tall(r.view)] : [C.x + dx, C.y + dy, 27];
  r.shadow(C.x + dx * .8, C.y + dy * .8, 4, .5);
  r.queue(end[0], end[1], h ? end[2] : 0, g => {
    const z = r.view.zoom || 1, a = r.w(C.x, C.y, K.top), b = r.w(end[0], end[1], end[2]); HNB_upLinks(g, a, b, z, C.iron);
    if (h) { const w = C.way + .5, t = r.w(end[0] + Math.cos(w) * 7, end[1] + Math.sin(w) * 7, end[2] - 9); HNB_links(g, b, t, z, C.iron); return; }
    const o = r.w(end[0], end[1], 22); for (const [c, q] of [['#15121c', 1.2], [C.iron.base, 0]]) { px.ell(g, o[0], o[1], 3.6 * z + q, 4.4 * z + q, c); } px.ell(g, o[0], o[1], 2.2 * z, 3 * z, '#15121c'); px.line(g, o[0] - 3 * z, o[1] - 2 * z, o[0] - 2 * z, o[1] - 4 * z, C.iron.hi); px.line(g, o[0] - 2 * z, o[1] + 4 * z, o[0] + 2 * z, o[1] + 4 * z, C.iron.lt);
  }, { bias: h ? -2 : 0 });
}
function HNB_cageShow(C, dt) { C.squash = Math.max(0, C.squash - dt * 5); C.ph += dt; }
/** a cage: its floor, its bars, those behind who is in it before him and those before him after; hung from its chain, which runs over a wheel in the dark and down to its ring */
function HNB_cageDraw(C, r) {
  if (!r.visible(C.x, C.y, 0, 90, 150, 60)) return; const K = HNB_CG, c = C.iron, R1 = K.rad, tall = MOV_tall(r.view), shook = C.st === 2 && C.full ? Math.pow(Math.max(0, 1 - (C.t * 1.5 % 1) * 1.6), 2) : 0, sway = C.st ? 1.6 * shook * Math.sin(C.ph * 46) : Math.sin(C.ph * 1.1) * .8, X = C.x + sway, Y = C.y + Math.sin(C.ph * .8) * .5 * (C.st ? 0 : 1), Z = C.z * tall;   // (shook: whoever is in it throws himself against the bars; tall: in a steep view bodies are drawn taller than the world, and it is to hold them)
  if (C.st > 2) { r.decal(g => { for (let i = 0; i < 9; i++) { const a = E.hash2(i, 3) * TAU, d = 3 + 9 * E.hash2(i, 7), b = a + 1.2 + E.hash2(i, 5), p = r.w(C.x + Math.cos(a) * d, C.y + Math.sin(a) * d, 0), q = r.w(C.x + Math.cos(a) * d + Math.cos(b) * 9, C.y + Math.sin(a) * d + Math.sin(b) * 9, .5); px.line(g, p[0], p[1] + 1, q[0], q[1] + 1, '#0e0c14'); px.line(g, p[0], p[1], q[0], q[1], i % 3 ? c.sh : c.base); } }); return; }
  r.decal(g => px.polyDither(g, r.groundPts(C.x, C.y, R1 + 1 - Z * .05, 16), '#07050c', clamp(.62 - Z * .004, .3, .7), r.ix, r.iy)); if (!C.st) r.decal(g => { const p = r.groundPts(C.x, C.y, R1 + 4, 24); for (let i = 0; i < 24; i += 2) px.line(g, p[i][0], p[i][1], p[i + 1][0], p[i + 1][1], c.sh); });   // (its shadow, and a ring worn into the floor under it)
  const N = 12, H = K.high * tall * (1 - .1 * C.squash), P1 = i => { const a = i / N * TAU + .13; return [X + Math.cos(a) * R1, Y + Math.sin(a) * R1, a]; }, back = a => Math.cos(a) * r.view.fx + Math.sin(a) * r.view.fy <= 0;
  const seg = (g, a, b, k, far) => { if (!far) px.line(g, a[0] + 1, a[1] + 1, b[0] + 1, b[1] + 1, c.deep); px.line(g, a[0], a[1], b[0], b[1], k); };   // (those behind have no shadow of their own: half the lines of it)
  const bars = (g, far) => { const top = r.w(X, Y, Z + H + 7), ring = []; for (let i = 0; i < N; i++) ring.push(P1(i)); for (let i = 0; i < N; i++) { const p = ring[i]; if (back(p[2]) !== far) continue; const a = r.w(p[0], p[1], Z), b = r.w(p[0], p[1], Z + H), m = r.w(lerp(p[0], X, .55), lerp(p[1], Y, .55), Z + H + 5), k = far ? c.sh : i & 1 ? c.base : c.lt; seg(g, a, b, k, far); seg(g, b, m, k, far); seg(g, m, top, k, far); } for (const h of [0, H * .5, H]) for (let i = 0; i < N; i++) { const p = ring[i], q = ring[(i + 1) % N]; if (back(p[2] + Math.PI / N) !== far) continue; seg(g, r.w(p[0], p[1], Z + h), r.w(q[0], q[1], Z + h), far ? c.sh : c.lt, far); } };
  r.queue(X, Y, 0, g => { px.poly(g, r.groundPts(X, Y, R1, 18, Z), E.mix(c.deep, '#0a0812', .4)); const z = r.view.zoom || 1, s = r.w(X - 2, Y + 3, Z + 2.5); px.disc(g, s[0], s[1], 2.6 * z, C.bone.sh); px.disc(g, s[0] - .4, s[1] - .5, 2 * z, C.bone.base); px.dot(g, s[0] - z, s[1], '#15121c'); px.dot(g, s[0] + z, s[1], '#15121c'); const a = r.w(X + 4, Y - 1, Z + 1), b = r.w(X + 8, Y + 4, Z + 1.5); px.line(g, a[0], a[1], b[0], b[1], C.bone.base); bars(g, true); }, { bias: -R1 - 1 });
  r.queue(X, Y, 0, g => bars(g, false), { bias: R1 + 1 });
  r.queue(X, Y, Z + H, g => { const z = r.view.zoom || 1, a = r.w(C.x, C.y, HNB_CH.top * tall), b = r.w(X, Y, Z + H + 7); if (C.st < 2) HNB_upLinks(g, a, b, z, c); else if (C.t < .5) { const e = r.w(X + 8, Y + 6, 1); HNB_links(g, b, e, z, c); } }, { bias: .5 });
}
/** its ring: an iron eye on a stone, a taut chain from it up into the dark over the cage */
function HNB_ringDraw(t, r) {
  const C = t.of; if (!r.visible(t.x, t.y, 0, 90, 150, 40)) return; r.shadow(t.x, t.y, 6, .5); const c = t.iron, up = C.st ? Math.min(1, C.ran) : 0;
  r.queue(t.x, t.y, 0, g => { const z = r.view.zoom || 1; r.box(g, t.x - 4.5, t.y - 4.5, 0, t.x + 4.5, t.y + 4.5, 7, E.mix(c.base, '#8a8478', .5), E.mix(c.sh, '#6a6458', .5)); const o = r.w(t.x, t.y, 12); px.ell(g, o[0], o[1], 4.4 * z, 4.8 * z, '#15121c'); px.ell(g, o[0], o[1], 3.6 * z, 4 * z, C.st ? c.sh : c.lt); px.ell(g, o[0], o[1], 2 * z, 2.4 * z, '#15121c'); if (!C.st) { px.line(g, o[0] - 3 * z, o[1] - 1.5 * z, o[0] - 1.6 * z, o[1] - 3.4 * z, '#ffffff'); if ((C.ph % 2.6) < .16) px.glow(g, 1); } });
  if (up < 1) r.queue(t.x, t.y, 13, g => { const z = r.view.zoom || 1, a = r.w(C.x, C.y, HNB_CH.top * MOV_tall(r.view)), b = r.w(t.x, t.y, 15), b1 = [lerp(b[0], a[0], up), lerp(b[1], a[1], up)]; HNB_upLinks(g, a, b1, z, c); }, { bias: .2 });
}
def('placers', 'chains', { place: HNB_hangs });
/** a show's autopilot (93-autopilot.js): it takes a cart, a chain and a foe's fingers by their uses; in a cart it strikes and leaps off before the end, and it goes for the ring of a cage with a pack under it */
def('shows', 'edges', { step(h, I, B) {
  const a = h.act, L0 = ED.L; if (a && a.name === 'HNB_ride' && a.cart.rider === h && a.t > HNB_CT.hop + .1) { const C = a.cart; if (ED.foes.some(m => m.alive && d2(m.x, m.y, h.x, h.y) < 1600)) I.press('s0'); if (B.HNB_off !== a && C.v > 110 && !C.bend && HNB_railRun(L0, C.i, C.d0) < 2) { B.HNB_off = a; I.press('dodge'); } return true; }
  if (a || h.dodgeT > 0 || !L0) return !!a && /^HNB_/.test(a.name || '');
  for (const C of L0.things) if (C.kind === 'HNB_cage' && !C.st && d2(C.ring.x, C.ring.y, h.x, h.y) < 9000 && ED.foes.reduce((n, m) => n + (m.alive && d2(m.x, m.y, C.x, C.y) < 400 ? 1 : 0), 0) > 1) { const dx = C.ring.x - h.x, dy = C.ring.y - h.y, d = Math.hypot(dx, dy); I.aimAt = [C.ring.x, C.ring.y]; if (d < 22) I.press('s0'); else I.worldMove = [dx / d, dy / d]; return true; }
  return false;
} });

/* ---------- filed for a shared world (98-net.js) ---------- */
netFile({ things: {
  HNB_bridge: { read: t => [t.st, Math.round(t.f[0]), Math.round(t.f[1]), Math.round(t.s0), Math.round(t.strain * 10), ...t.harm],
    put(t, r) {
      const S = t.S, was = t.st; t.strain = r[4] / 10; for (const e of [0, 1, 2]) if (r[5 + e] > t.harm[e]) { if (!was) HNB_jolt(t, e < 2 ? (e ? S.len : 0) : r[3] || S.len / 2, e, r[5 + e] - t.harm[e]); t.harm[e] = r[5 + e]; }
      if (r[0] && !was) { t.st = 1; t.s0 = r[3]; t.f = [r[3], r[3]]; HNB_snapped(t, r[3]); } if (!t.st || t.st === 2) return; t.f = [r[1], r[2]]; HNB_drops(t, ED.L); if (r[0] === 2) HNB_over(t);
    },
    step(t, dt) { if (t.st < 2) HNB_onIt(t); HNB_bridgeShow(t, dt); } },
  HNB_post: { still: true }, HNB_deck: { still: true }, HNB_lurk: { still: true, step: null }, HNB_buffer: { still: true }, HNB_ring: { still: true },
  HNB_chain: { read: t => [t.rider && t.hung ? 1 + t.rider.pid : 0, t.rest > 0 ? 1 : 0, Math.round(t.kick * 10)], put(t, r) { if (t.rider && t.rider === netOwn()) return; t.hung = t.rider = r[0] ? netHero(r[0] - 1) : null; if (r[1] && !(t.rest > 0)) t.rest = HNB_CH.rest; if (r[2] / 10 > t.kick + .15) t.kick = r[2] / 10; if (t.hung) t.way = Math.atan2(t.hung.y - t.y, t.hung.x - t.x); }, step(t, dt) { HNB_chainShow(t, dt); } },
  HNB_cage: { read: t => [t.st, t.full], put(t, r) { t.full = r[1]; if (r[0] && !t.st) HNB_cageOff(t); if (r[0] > 1 && t.st === 1) { t.st = 2; t.t = 0; HNB_cageLands(t); } if (r[0] > 2) HNB_cageBreaks(t); }, step(t, dt) { if (t.st === 1) { t.vz -= HNB_CG.fall * dt; t.z = Math.max(0, t.z + t.vz * dt); t.ran += dt * 5; } else t.t += dt; HNB_cageShow(t, dt); } },
  HNB_cart: { lerp: true, read: t => [Math.round(t.x * 4) / 4, Math.round(t.y * 4) / 4, Math.round(t.way * 50) / 50, Math.round(t.v), t.bend, t.bang || 0, Math.round((t.noseK || 0) * 10), t.rider ? 1 + t.rider.pid : 0, t.i, t.d0, Math.round(t.u)],
    put(t, r) { if (t.rider && t.rider === netOwn()) return; t.x = r[0]; t.y = r[1]; t.way = r[2]; t.v = r[3]; t.bend = r[4];   // (his own ride is his own copy's, however long it is)
      if (r[5] !== (t.bang || 0)) { if (((r[5] - (t.bang || 0)) + 100) % 100 < 50) HNB_banged(t, r[6] / 10); t.bang = r[5]; } const h = r[7] ? netHero(r[7] - 1) : null; t.rider = h === netOwn() ? null : h; t.i = r[8]; t.d0 = r[9]; t.d1 = r[9]; t.u = r[10]; }, step(t, dt) { const h = t.rider; if (h && h !== netOwn() && h.rigState && h.rigState.seat) { t.x = h.x + Math.cos(t.ang) * HNB_CT.seat; t.y = h.y + Math.sin(t.ang) * HNB_CT.seat; } HNB_cartShow(t, dt); } }
}, makers: { HNB_slips: [() => HNB_slips, f => { HNB_slips = f; }], HNB_trod: [() => HNB_trod, f => { HNB_trod = f; }], HNB_bump: [() => HNB_bump, f => { HNB_bump = f; }] } });
/** another copy's floor goes as the host's has gone (its record: put) */
function HNB_drops(B, L0) {
  const W = L0.map.w, gone = []; for (const [i, s] of B.cells) if (s > B.f[0] && s < B.f[1] && L0.map.floorTags[i] === 'span') gone.push(i); if (!gone.length) return; const h = netOwn(), i = h ? Math.floor(h.y / T16) * W + Math.floor(h.x / T16) : -1, to = h && gone.includes(i) && !((h.z || 0) > 2.2) && !(h.act && h.act.collide === false) ? HNB_ashore(B, h, L0) : null;
  changeFloor(L0, gone.map(j => ({ cx: j % W, cy: (j / W) | 0, tag: 'pit' })), { paint: false, force: true }); if (to && !h.dead) MOV_hang(h, to);
}
window.__edEdge = { CH: HNB_CH, CG: HNB_CG, chains: () => ED.L.things.filter(t => t.kind === 'HNB_chain'), cages: () => ED.L.things.filter(t => t.kind === 'HNB_cage'), whirl: HNB_whirl, ring: HNB_ringStruck, BR: HNB_BR, CT: HNB_CT, carts: () => ED.L.things.filter(t => t.kind === 'HNB_cart'), ride: HNB_ride, off: HNB_offCart, railWays: HNB_railWays, railRun: HNB_railRun, FG: HNB_FG, hang: HNB_hang, loose: HNB_loose, catches: HNB_catches, stamp: HNB_stamp, ashore: (x, y, r) => MOV_ashore(ED.L, x, y, r), spans: HNB_spans, snap: HNB_snap, bridges: () => ED.L.things.filter(t => t.kind === 'HNB_bridge'), low: HNB_low, along: HNB_along, point: HNB_point };
