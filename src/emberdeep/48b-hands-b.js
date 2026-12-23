/* =============================================================================
 * EDGES, RAILS AND CHAINS: what hands find to do with a drop, a cart and what hangs from the dark (docs/HANDOFF-HANDS.md, B4b; DESIGN.md, Hands: edges, rails and
 * chains). Four things, each a depth's own element taken in his hands. Every one is met by itself, says what it is by how it looks, and answers the blows he has.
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
  const m = L0.map, W = m.w; if (!m.floorTags || !(L0.mechs.includes('chasm') || L0.rec.depth > PLANNED)) return; const all = HNB_spans(L0); if (!all.length) return;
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
  const B = addThing(L0, { kind: 'HNB_bridge', x: S.ox + S.ux * S.len / 2, y: S.oy + S.uy * S.len / 2, r: 6, solid: false, hittable: false, S, side, planks, posts: [], cells: new Map(go.map(i => [i, HNB_along(S, ...HNB_mid(W, i))])), left: go.length, st: 0, t: 0, strain: 0, harm: [0, 0, 0], s0: 0, f: [0, 0], by: null, hot: 0, awake: 0, on: [],
    wood: WLD_tn(L0, E.mix((L0.theme.pal || {}).plank || '#7a5a3a', '#a89a80', .42)), hemp: WLD_tn(L0, '#c8a878'), mapColor: '#c8a878', update(dt, L1) { HNB_bridgeStep(this, dt, L1); }, draw(r) { HNB_bridgeDraw(this, r); } });
  // the posts its hand ropes are made fast to: on the rock at either end, where he can get at them
  for (const e of [0, 1]) for (const a of side ? [side] : [-1, 1]) {
    const near = planks.filter(p => (e ? S.len - p.s : p.s) < 16); if (!near.length) continue; const edge = a > 0 ? Math.max(...near.map(p => p.hi)) + 1.5 : Math.min(...near.map(p => p.lo)) - 1.5; let at = null;
    for (const da of [0, -4, 4, -8]) for (let d = 2; d <= 22 && !at; d += 2) { const [x, y] = HNB_point(S, e ? S.len + d : -d, edge + da * a), i = Math.floor(y / T16) * W + Math.floor(x / T16); if (m.walkable(Math.floor(x / T16), Math.floor(y / T16)) && !mine.has(i)) at = [x, y]; }
    if (!at) continue; B.posts.push(addThing(L0, { kind: 'HNB_post', of: B, e, a, x: at[0], y: at[1], r: 6, top: K.post, solid: false, hittable: true, hidden: true, wob: 0, hitT: -9, onHit(hit) { HNB_struck(B, hit, this.e, this); } }));
  }
  for (let s = 12; s < S.len - 4; s += 20) { const p = planks.reduce((a, q) => (Math.abs(q.s - s) < Math.abs(a.s - s) ? q : a)), [x, y] = HNB_point(S, s, (p.lo + p.hi) / 2); addThing(L0, { kind: 'HNB_deck', of: B, s, x, y, r: 9, solid: false, hittable: true, hidden: true, top: 3, onHit(hit) { HNB_struck(B, hit, 2, this); } }); }
  changeFloor(L0, go.map(i => ({ cx: i % W, cy: (i / W) | 0, tag: 'span' })), { force: true }); return B;
}
/** a blow on it: at a post (e: which end) any does, on the planks (e 2) only what is heavy: so many (TUNE.bridgeCuts) at one place and it goes. A blast is all of them */
function HNB_struck(B, hit, e, t) {
  if (B.st || !hit || game.time - (t.hitT || -9) < .14) return; const tags = hit.tags || [], kb = hit.kb || 0, w = tags.includes('blast') ? 9 : (kb >= 200 ? 2 : kb >= 130 || tags.includes('body') ? 1 : 0) + (e < 2 ? 1 : 0); if (!w) return;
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
  if (B.st) return; MOV.applied = true; B.st = 1; B.t = 0; B.s0 = clamp(s, 0, B.S.len); B.f = [B.s0, B.s0]; B.by = by || null; B.fell = 0; const n = B.on.filter(u => u.team === 'foe').length;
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
  for (const m of ED.foes) if (!m.canFly && !(m.spawnT > 0) && look(m)) load += Math.min(3, m.mass || 1); for (const h of PTY.all || ED.heroes) look(h); return load;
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
  if (changeFloor(L0, gone.map(i => ({ cx: i % W, cy: (i / W) | 0, tag: 'pit' })), { paint: false, force: true })) B.left -= gone.length;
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
  const S = B.S, T = B.planks; B.hot = Math.max(0, (B.hot || 0) - dt * 2); if (B.on.length) B.awake = 1.2; if (!(B.awake > 0) && B.st !== 1) return; B.awake -= dt; B.clock = (B.clock || 0) + dt;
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
  if (!m.act || m.act.name !== 'fingers' || !m.alive) return; const a = m.act, { x, y, nx, ny } = a.lip, z = m.z; m.HNB_let = true; if (by) m.flungBy = by;
  if (by) { HNB_pays(m, by, x - nx * 4, y - ny * 4); }
  endFoeAct(m, 'fell'); m.x = x + nx * (m.r + 1); m.y = y + ny * (m.r + 1); m.vx = nx * 26; m.vy = ny * 26; m.z = 0; m.HNB_dark = z; m.kbT = .1; HNB_slips(m.x, m.y);
}
/** (every copy sees it: one of NET_MAKERS) */
function HNB_slips(x, y) { sfxAt('hnd_slip', { x, y }); P.dust(x, y, 0, 4, { speed: 24 }); }
function HNB_pays(m, by, x, y) {
  by.dodges = Math.min(by.maxDodge, by.dodges + 1); by.hp = Math.min(by.maxHp, by.hp + by.maxHp * TUNE.exeHeal); if (PTY.vs) return;
  const n = Math.max(1, Math.round((3 + rnd() * 7) * TUNE.goldDrop * SCALE.gold(m.level || ED.depth || 1) * (1 + (by.stats.goldFind || 0) / 100) * HNB_FG.pay)); for (let i = 0; i < 4; i++) dropLoot('gold', x, y, { n: Math.ceil(n / 4) }, by);
}
def('foeActs', 'fingers', { rank: 5, noMind: true, noPush: true, noFall: true, noFlinch: true, noTarget: true, placed: true, wear: { rig: () => ({ hang: true, hurt: false, stow: true }) },
  struck(hit, m) { m.hp = Math.max(1, m.hp); if (heroOf(hit.src)) HNB_loose(m, heroOf(hit.src)); },   // (whatever strikes him, it is the dark that has him)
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
    this.rig = { hnbStamp: Math.max(.001, u), expr: 'angry' }; if (!hit && this.t >= K.lift + K.down) { hit = true; this.free = true; this.atUse = null; HNB_trod(m.x + c * m.r * .8, m.y + s * m.r * .8); HNB_loose(m, h); if (ED.net !== 'client') BUS.emit('execute', { h, m, kind: 'finish', how: 'stamp' }); }
    return u < 1; } });
}
function HNB_trod(x, y) { P.impact(x, y, 2, 4, '#ffe6a0'); P.dust(x, y, 0, 5, { speed: 40 }); game.freeze(.04); shake(2.5); sfxAt('hnd_kneel', { x, y }, { pitch: 1.3 }); sfxAt('punch', { x, y }, { vol: .6 }); }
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
def('foeActs', 'totters', { rank: 3, noMind: true, noPush: true, noFlinch: true, struck(hit, m) { if (m.hp > 0) HNB_over_(m, hit.src); }, wear: { rig: () => ({ tottering: .8, totterDir: 3.14 }) }, show(dt, m, a) { if (!a.HNB_in) { a.HNB_in = true; sfxAt('hnd_breath_in', m, { vol: .7 }); } } });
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
  const m = L0.map; if (!m.floorTags || !L0.mechs.includes('chasm')) return; const way = HNB_way(L0), S = HNB_spans(L0).filter(q => q.len > 44); if (!S.length) return; R.shuffle(S); S.sort((a, b) => (b.C.some(i => way.has(i)) ? 1 : 0) - (a.C.some(i => way.has(i)) ? 1 : 0));
  const kinds = L0.rec.pool.filter(id => { const a = REG.archetypes[id]; return a && (a.body === undefined || a.body === 'humanoid') && (a.mass || 1) <= 1.5 && !a.takedown; }); if (!kinds.length) return;
  for (const q of S.slice(0, L0.rec.depth > 8 ? 2 : 1)) { const kind = R.pick(kinds), n = clamp(3 + Math.floor(L0.rec.depth / 6), 3, 6); addThing(L0, { kind: 'HNB_lurk', x: q.ox + q.ux * q.len / 2, y: q.oy + q.uy * q.len / 2, r: 6, solid: false, hittable: false, hidden: true, S: q, foe: kind, n, seed: R(), t: -1, up: 0, spots: null, update(dt, L1) { HNB_lurkStep(this, dt, L1); } }); }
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

/* ---------- filed for a shared world (98-net.js) ---------- */
netFile({ things: {
  HNB_bridge: { read: t => [t.st, Math.round(t.f[0]), Math.round(t.f[1]), Math.round(t.s0), Math.round(t.strain * 10), ...t.harm],
    put(t, r) {
      const S = t.S, was = t.st; t.strain = r[4] / 10; for (const e of [0, 1, 2]) if (r[5 + e] > t.harm[e]) { if (!was) HNB_jolt(t, e < 2 ? (e ? S.len : 0) : r[3] || S.len / 2, e, r[5 + e] - t.harm[e]); t.harm[e] = r[5 + e]; }
      if (r[0] && !was) { t.st = 1; t.s0 = r[3]; t.f = [r[3], r[3]]; HNB_snapped(t, r[3]); } if (!t.st || t.st === 2) return; t.f = [r[1], r[2]]; HNB_drops(t, ED.L); if (r[0] === 2) HNB_over(t);
    },
    step(t, dt) { if (t.st < 2) HNB_onIt(t); HNB_bridgeShow(t, dt); } },
  HNB_post: { still: true }, HNB_deck: { still: true }, HNB_lurk: { still: true }
}, makers: { HNB_slips: [() => HNB_slips, f => { HNB_slips = f; }], HNB_trod: [() => HNB_trod, f => { HNB_trod = f; }] } });
/** another copy's floor goes as the host's has gone (its record: put) */
function HNB_drops(B, L0) {
  const W = L0.map.w, gone = []; for (const [i, s] of B.cells) if (s > B.f[0] && s < B.f[1] && L0.map.floorTags[i] === 'span') gone.push(i); if (!gone.length) return; const h = netOwn(), i = h ? Math.floor(h.y / T16) * W + Math.floor(h.x / T16) : -1, to = h && gone.includes(i) && !((h.z || 0) > 2.2) && !(h.act && h.act.collide === false) ? HNB_ashore(B, h, L0) : null;
  changeFloor(L0, gone.map(j => ({ cx: j % W, cy: (j / W) | 0, tag: 'pit' })), { paint: false, force: true }); if (to && !h.dead) MOV_hang(h, to);
}
window.__edEdge = { BR: HNB_BR, FG: HNB_FG, hang: HNB_hang, loose: HNB_loose, catches: HNB_catches, stamp: HNB_stamp, ashore: (x, y, r) => MOV_ashore(ED.L, x, y, r), spans: HNB_spans, snap: HNB_snap, bridges: () => ED.L.things.filter(t => t.kind === 'HNB_bridge'), low: HNB_low, along: HNB_along, point: HNB_point };
