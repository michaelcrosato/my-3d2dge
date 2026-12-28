/* =============================================================================
 * WHERE THE ARTS LIE (docs/HANDOFF-HANDS.md, A6g; DESIGN.md, Hands: rooms and arts)
 * An art nobody can find is none (what one is: 28a-arts.js). Each lies in one depth, off the way, in a light that is seen from afar, with somebody who keeps it; the skills panel says where (art.lies.*), and it is so. Whoever has read it finds a chest there instead (ART_lies).
 *
 * 1. ART_LIES: art -> { depth, lay | falls }
 *      charge      1  behind the cracked wall of the opening (59-opening.js), repeated until everyone has it
 *      guard       3  out over the chasm: a neck of rock leads to it from the rim, and the light stands on the block at its end. A bone thrower keeps it and another watches across the dark. The first bone after he has read it is
 *                     the one he sends back
 *      batter      5  where the Cinder King falls: his last embers gather there (LIE_gathers). Each reader has one last coal to bat from the page
 *      shieldride  6  in a chamber or an alcove at the end of a long run of ice (LIE_road). A Bulwark stands before it, whose shield it is about; and as it has been read they come up out of the ice, one behind the other, between him and the way out
 *      hook       10  where the Brood Mother falls. Her last thread holds a ring to fly to (28e-hook.js)
 *    lay(L0, id, R): as the depth is built, on every visit, or nothing where it has no place for it;  falls: the boss it lies under, for as long as somebody there has not read it
 * 2. FURTHER DOWN whoever has passed one by may have it yet: 'reading' is a page of the book of rooms (48c-room-book.js), dealt among the others now and then where no visit was planned, for as long as there is one that lies above and somebody there has
 *    not read: some of those who live there on their knees before it, their backs to the door. The panel says that too (ART_says)
 *
 * None in a round of 52in1, a shared world or versus (LIE_open; 28a-arts.js ART_found), nor with ?moves=off. The way to the waystone never leads through one. window.__edLie is the tests' handle. Private names start with LIE_.
 * ============================================================================= */
/** may an art be found where they are now */
const LIE_open = () => !MOV.off && !MOV.noPlace && !ED.round && !ED.net && !PTY.vs;
const ART_LIES = { charge: { depth: 1 }, guard: { depth: 3, lay: LIE_rock }, batter: { depth: 5, falls: 'cinderking' /* not words */ }, shieldride: { depth: 6, lay: LIE_run }, hook: { depth: 10, falls: 'broodmother' /* not words */ } };
/** the arts that lie above depth d and that somebody here has not read */
const LIE_left = d => Object.keys(ART_LIES).filter(id => ART_LIES[id].depth < d && REG.skills[id] && ED.heroes.some(h => !ART_knows(h, id)));
/** where art id, which hero h does not know, is said to lie (the skills panel), and that it may be further down too, once he has been past its depth */
function ART_says(h, id) {
  const L0 = ED.L, A = ART_LIES[id] || {}, d = A.depth, past = h && h.maxDepth > d;
  if (LIE_open() && ED.mode === 'level' && L0) {
    if (L0.RMB && L0.RMB.rooms.some(q => q.page === 'reading' && q.art === id)) return TX('art.lies.here');
    if (L0.depth === d && !ART_knows(h, id)) {   // (a guest may join after a chest took the place of the book. A boss can still give it, and its light already counts)
      const boss = ED.boss, coming = A.falls && ((boss && boss.alive && boss.bossDef.id === A.falls) || (L0.LIE || []).some(q => q.art === id));
      if (!coming && !L0.things.some(t => t.kind === 'ART_tome' && t.art === id && !t.dead)) return TX('art.lies.again') + ' ' + REG.skills[id].art.lies;   // (the first book, hidden behind the wall, counts too)
    }
  }
  return REG.skills[id].art.lies + (past && LIE_open() && TUNE.madeRooms >= .5 ? ' ' + TX('art.lies.later') : '');
}
def('placers', 'arts', { dressed: true, place(L0, R) {
  const d = L0.depth || (L0.rec && L0.rec.depth) || 1; if (!LIE_open() || !L0.exit) return;
  for (const id in ART_LIES) {
    const A = ART_LIES[id]; if (A.depth !== d || !A.lay || !REG.skills[id]) continue;
    const q = A.lay(L0, id, R); if (!q) continue; (L0.LIE || (L0.LIE = [])).push(q);
    const t = q.made.find(o => o.art === id); if (t) q.guide = { t, from: q.way || q.line[q.line.length - 1].map(n => (n + .5) * T16) };
  }
}, start(L0, back) { if (back) for (const q of L0.LIE || []) if (!q.page && q.foes) RMB_again(q); } });
/** The book may already be beyond the top of a small picture when the turn comes into view. A few flecks of its own light run from there to the page. A split view shows them only to an unread hero. */
BUS.on('draw', ({ r }) => {
  for (const q of ED.L && ED.L.LIE || []) {
    if (!q.guide) continue; const { t, from: [x, y] } = q.guide;
    if (!viewHeroes(r).some(h => h && !ART_knows(h, t.art)) || !r.visible((x + t.x) / 2, (y + t.y) / 2, 0, 152, 152, 30)) continue;
    const n = Math.ceil(Math.hypot(x - t.x, y - t.y) / 22), phase = game.reduceMotion ? .5 : (t.t * .74) % 1;
    for (let i = 0; i < n; i++) {
      const u = (i + phase) / n, a = lerp(x, t.x, u), b = lerp(y, t.y, u), k = Math.min(1, u * 12, (1 - u) * 5) * (.68 + .32 * Math.cos(TAU * (phase - i * .24)));
      if (k < .1 || !foeGlowSeen(a, b, 4)) continue;
      r.queue(a, b, 3, g => {
        const [sx, sy] = r.w(a, b, 3 + k * 2), z = r.view.zoom || 1, w = Math.max(1, Math.round(k * z * 2)); px.glow(g, 1);
        r.glowDisc(g, sx, sy, 4 * z, ART_LIGHT, .09 * k);
        px.blend(g, Math.min(1, k * 1.25), 'normal', () => { px.rect(g, sx - w, sy, w * 2 + 1, 1, ART_LIGHT); px.rect(g, sx, sy - w, 1, w * 2 + 1, ART_LIGHT); px.dot(g, sx, sy, ART_PALE); });
      }, { emissive: true });
    }
  }
}, 'global');
/** nobody sets anything down within r of (x, y) after this */
const LIE_keeps = (L0, x, y, r) => addThing(L0, { kind: 'RMB_keep' /* not words */, x, y, r, mark: false, hidden: true, solid: false, hittable: false, keep: true });

/** An open foot to plant on. A place a moving thing is over is no less occupied. */
const LIE_clear = (L0, x, y, r) => !L0.things.some(t => !t.dead && !t.hidden && (t.solid || t.kind === 'rime' || t.hittable || t.use) && Math.hypot(x - t.x, y - t.y) < r + (t.r || 5));
/* ---------- 3: out over the chasm ----------
 * k: cells out from the rim, j: to the right of the way out. The neck is two cells wide, so that nobody has to look at his feet. */
const LIE_DIR = [[0, 1], [1, 0], [0, -1], [-1, 0]], LIE_ROCK = { neck: 3, rows: [[-1, 2], [-2, 3], [-2, 3], [-2, 3], [-1, 2]], tome: 2.6, apart: 90 };
/** The best stretch of rim. It needs both a way on foot AND an open shot from the far bank. Try the book in sight of the waystone path first. */
function LIE_rim(L0, W) {
  const m = L0.map, tg = m.floorTags, w = L0.w, K = LIE_ROCK, deep = K.neck + K.rows.length, choices = [], had = RMB_of(L0).rooms.map(q => q.door || RMB_mid(q));
  const dark = (x, y) => x > 0 && y > 0 && x < w - 1 && y < L0.h - 1 && m.cells[y * w + x] === 0 && tg[y * w + x] === 'pit', plain = (x, y) => m.walkable(x, y) && !tg[y * w + x];
  if (!tg) return null;
  for (let cy = 2; cy < L0.h - 2; cy++) for (let cx = 2; cx < w - 2; cx++) {
    if (!plain(cx, cy)) continue;
    for (const [dx, dy] of LIE_DIR) {
      const col = (k, j) => cx + dx * k - dy * j, row = (k, j) => cy + dy * k + dx * j, at = (k, j) => [(col(k, j) + .5) * T16, (row(k, j) + .5) * T16];
      if (!dark(col(1, 0), row(1, 0)) || !dark(col(deep + 1, 0), row(deep + 1, 0)) || !plain(col(0, 1), row(0, 1)) || !plain(col(-1, 0), row(-1, 0)) || !plain(col(-1, 1), row(-1, 1))) continue;
      const [a, b] = at(0, .5), off = W.off(...at(0, 0)); if (off < 0 || Math.hypot(a - L0.start.x, b - L0.start.y) < 78 || Math.hypot(a - L0.exit.x, b - L0.exit.y) < 60 || had.some(q => Math.hypot(q[0] - a, q[1] - b) < K.apart)) continue;
      let ok = true; for (let k = 1; k <= deep + 1 && ok; k++) for (let j = k <= K.neck ? -1 : -3; j <= (k <= K.neck ? 2 : 4) && ok; j++) ok = (k === 1 && (j < 0 || j > 1)) || dark(col(k, j), row(k, j));
      if (!ok || !LIE_clear(L0, a, b, 10) || !LIE_clear(L0, ...at(-1, .5), 8)) continue;
      const [x, y] = at(K.neck + K.tome, .5), s = (dx ? 2 : 0) + (W.seen(x, y) ? 4 : 0) + (W.seen(a, b) ? 1 : 0) - Math.abs(off - 6) / 24 + E.hash2(cx * 5 + dx, cy * 3 + dy) * .4;
      choices.push({ cx, cy, dx, dy, col, row, at, x, y, s });
    }
  }
  for (const q of choices.sort((a, b) => b.s - a.s)) {
    const cells = [], put = (k, j) => cells.push({ cx: q.col(k, j), cy: q.row(k, j), wall: 0, tag: null });
    for (let k = 1; k <= K.neck; k++) for (const j of [0, 1]) put(k, j); K.rows.forEach(([a, b], i) => { for (let j = a; j <= b; j++) put(K.neck + 1 + i, j); });
    const posts = LIE_across(L0, W, q.x, q.y, cells); if (posts.length) return Object.assign(q, { cells, posts });
  }
  return null;
}
/** The rock, its neck, a light at its end and a pair of guards. The one across the chasm has his own watch. The first guard falling does not wake him. */
function LIE_rock(L0, id) {
  const r0 = LIE_rim(L0, TRS_way(L0)); if (!r0) return null;
  const { dx, dy, x, y, at, cells, posts } = r0, K = LIE_ROCK, back = Math.atan2(-dy, -dx); changeFloor(L0, cells, { force: true });
  const q = { art: id, x, y, cells, posts, foes: [], way: at(-1, .5), made: ART_lies(L0, x, y, id, back) };
  for (const [k, j] of [[1.9, -1.4], [1.9, 2.4]]) RMS_LETTERS.c(L0, ...at(K.neck + k, j)); RMS_LETTERS.b(L0, ...at(K.neck + 4.6, 1.6)); RMS_LETTERS.k(L0, ...at(K.neck + 4.4, -.8));
  LIE_keeps(L0, x, y, 46); LIE_keeps(L0, ...at(1, .5), 28);
  RMB_foe(L0, q, 'bonethrower' /* not words */, ...at(K.neck + 3.4, 2.2), back, 'guards' /* not words */, ++spawnPack.n, { near: 70 });
  const [a, b] = posts[0]; q.watch = RMB_foe(L0, q, 'bonethrower' /* not words */, a, b, Math.atan2(y - b, x - a), 'guards' /* not words */, ++spawnPack.n, { near: 32 }); LIE_keeps(L0, a, b, 14);
  return q;
}
/** A clear shot from across the dark. Search only the cells in throwing distance. The book's own rock does not count as dark, even before it is laid. */
function LIE_across(L0, W, x, y, own) {
  const m = L0.map, tg = m.floorTags, w = L0.w, mine = new Set(own.map(c => c.cy * w + c.cx)), spots = [], dark = (a, b) => { const k = Math.floor(b / T16) * w + Math.floor(a / T16); return tg[k] === 'pit' && !mine.has(k); };
  for (let cy = Math.max(1, Math.floor(y / T16) - 8); cy <= Math.min(L0.h - 2, Math.floor(y / T16) + 8); cy++) for (let cx = Math.max(1, Math.floor(x / T16) - 8); cx <= Math.min(w - 2, Math.floor(x / T16) + 8); cx++) {
    if (!m.walkable(cx, cy) || tg[cy * w + cx]) continue; const a = (cx + .5) * T16, b = (cy + .5) * T16, d = Math.hypot(a - x, b - y);
    if (d < 76 || d > 132 || Math.hypot(a - L0.start.x, b - L0.start.y) < 78 || W.at(a, b) < 0 || !m.los(a, b, x, y)) continue;
    let n = 0; for (let k = 1; k < 12; k++) if (dark(a + (x - a) * k / 12, b + (y - b) * k / 12)) n++;
    if (n >= 2 && LIE_clear(L0, a, b, 9) && !ED.foes.some(f => f.alive && Math.hypot(f.x - a, f.y - b) < 14)) spots.push([Math.abs(d - 104) - n * 5 + (W.lane(a, b) ? 24 : 0), a, b]);
  }
  return spots.sort((p, q) => p[0] - q[0]).map(([, a, b]) => [a, b]);
}

/* ---------- 6: the end of the ice ----------
 * The run starts a step from the stand. Three cells are in the new chamber itself, or six in a deeper one, and it must carry straight on out of the door. A cavern with little rock to spare has its own alcoves. */
const LIE_ICE = { least: 7, most: 14, apart: 70 }, LIE_HALL = ['icehall', 'icepass', 'icewing'] /* not words */;
for (const id of LIE_HALL) def('rooms', id, {
  rows: ['c.b.c', '..T..', '.....', '..W..', ...(id === 'icepass' ? [' ... ', ' ... ', ' ... '] : []), id === 'icewing' ? '  MM ' : ' MMM '],   // (not words: its plan, a letter a cell)
  put: { T: (L0, x, y, q) => ART_lies(L0, x, y, 'shieldride' /* not words */, q.side === 'W' ? 0 : Math.PI / 2), W: (L0, x, y, q) => { q.keeper = [x, y]; return []; } }, book: { may: () => false }
});
/** Only bare floor or ice, away from circles and other rooms. Test the whole lane before carving, including rime that grows back. */
function LIE_road(L0, W) {
  const m = L0.map, w = L0.w, ok = new Int8Array(w * L0.h), far = RMB_of(L0).rooms.map(q => q.door || RMB_mid(q));
  const free = (cx, cy) => {
    if (!m.walkable(cx, cy)) return false; const k = cy * w + cx; if (ok[k]) return ok[k] > 0;
    const x = (cx + .5) * T16, y = (cy + .5) * T16, tag = m.floorTags[k];
    return (ok[k] = (!tag || tag === 'ice') && W.at(x, y) > 6 && Math.hypot(L0.exit.x - x, L0.exit.y - y) > 46 && far.every(([a, b]) => Math.hypot(a - x, b - y) > 36)
      && LIE_clear(L0, x, y, 9) && !L0.runes.some(q => Math.hypot(q.x - x, q.y - y) < (q.r || 0) + 9) ? 1 : -1) > 0;
  };
  const run = (x, y, dx, dy, dug) => {
    const line = []; for (let k = 1; k <= LIE_ICE.most; k++) { const a = x + dx * k, b = y + dy * k; if (k > dug && !free(a, b)) break; line.push([a, b]); }
    return line.length >= LIE_ICE.least ? line : null;
  };
  // Prefer an east-west run. With the camera low a north-south rank hides behind its first foe. The choice is the same in every view.
  const cut = new Set(); for (const q of L0.rooms.extra || []) for (const c of q.cells || []) cut.add(c.cy * w + c.cx);
  let best = null, top = -Infinity;
  for (const at of RMB_places(L0, W)) for (const id of LIE_HALL) {
    if (far.some(([a, b]) => Math.hypot(a - at.x, b - at.y) < LIE_ICE.apart) || !RMS_fits(L0, id, at)) continue;
    const [dx, dy] = RMS_OUT[at.side], n = REG.rooms[id].rows.length - 2, offset = id === 'icewing' ? 0 : 1, x = at.cx + offset * dy - dx * n, y = at.cy + offset * dx - dy * n, line = run(x, y, dx, dy, n);
    if (!line || RMS_cells(id, at).some(c => cut.has(c.cy * w + c.cx))) continue;
    const s = at.s + (dx ? 3 : 0) + line.length * .13 + (W.seen((x + .5) * T16, (y + .5) * T16) ? 1 : 0);
    if (s > top) { best = { at, id, line }; top = s; }
  }
  if (best) return best;
  // No good mouth in a north or west wall. Look from every place off the path along each of the four directions. Do not put the stand across any through route.
  const spots = [];
  for (let y = 2; y < L0.h - 2; y++) for (let x = 2; x < w - 2; x++) {
    if (!free(x, y)) continue; const a = (x + .5) * T16, b = (y + .5) * T16, off = W.off(a, b);
    if (off < 2 || W.lane(a, b) || ED.foes.some(m => m.alive && Math.hypot(m.x - a, m.y - b) < 46) || !LIE_clear(L0, a, b, 20) || TRS_behind(L0, a, b)) continue;
    for (const [dx, dy] of LIE_DIR) {
      const line = run(x, y, dx, dy, 0); if (!line) continue;
      const s = (W.seen(a, b) ? 3 : 0) + (!m.walkable(x - dx, y - dy) ? 2 : 0) - Math.abs(off - 12) * .03 + line.length * .15 + (dx ? 1 : 0) + (dx + dy) * .2;
      spots.push({ s, x: a, y: b, dx, dy, line });
    }
  }
  return spots.sort((a, b) => b.s - a.s).find(q => TRS_solidAt(L0, q.x, q.y));
}
/** Keep the centre clear and frost the shoulders too where the ground allows. Only the new chamber may give up a slab. */
function LIE_freezes(L0, q) {
  const m = L0.map, w = L0.w, lane = new Map(), mine = new Set((q.cells || []).map(c => c.cy * w + c.cx)), [dx, dy] = [q.line[1][0] - q.line[0][0], q.line[1][1] - q.line[0][1]];
  q.line.forEach(([x, y], i) => {
    for (const j of [-1, 0, 1]) { const cx = x + dy * j, cy = y + dx * j, k = cy * w + cx; if (m.walkable(cx, cy) && (mine.has(k) || !m.floorTags[k] || m.floorTags[k] === 'ice')) lane.set(k, { cx, cy, tag: 'ice' /* not words */ }); }
    if (i % 2 === 0) LIE_keeps(L0, (x + .5) * T16, (y + .5) * T16, 20);
  });
  changeFloor(L0, [...lane.values()], { force: true }); L0.map.floors = {};
}
function LIE_run(L0, id) {
  const spot = LIE_road(L0, TRS_way(L0)); if (!spot) return null;
  const { x, y, dx, dy, line, at } = spot, f = at ? (at.side === 'W' ? 0 : Math.PI / 2) : Math.atan2(dy, dx);
  const q = at ? RMB_digs(L0, spot.id, at, { id: spot.id }) : { x, y, keeper: [x + dx * 32, y + dy * 32], made: ART_lies(L0, x, y, id, f) };
  if (!at) for (const s of [-1, 1]) { const a = x + s * dy * 22, b = y - s * dx * 22; if (botWalkable(L0, a, b) && LIE_clear(L0, a, b, 6)) RMS_LETTERS.c(L0, a, b); }
  Object.assign(q, { art: id, line }); LIE_freezes(L0, q); const m = RMB_foe(L0, q, 'bulwark' /* not words */, ...q.keeper, f, 'guards' /* not words */, ++spawnPack.n, { near: 76 }); if (m) m.packLead = true;
  return q;
}
/** One answer to the first reading. The sentry may have been fought on the way in. Then a fresh one rises on that bank. Its first throw is at the reader, even with a friend on the nearer bank. */
function LIE_answers(q, h) {
  const shot = (x, y) => MON_throwRange(Math.hypot(x - h.x, y - h.y)) && ED.L.map.los(x, y, h.x, h.y);
  let m = q.watch;
  if (!m || !m.alive || !ED.foes.includes(m) || !shot(m.x, m.y)) {
    const spot = q.posts.find(([x, y]) => shot(x, y) && botWalkable(ED.L, x, y) && LIE_clear(ED.L, x, y, 7) && !standing().some(u => Math.hypot(u.x - x, u.y - y) < 18)
      && !ED.foes.some(f => f.alive && Math.hypot(f.x - x, f.y - y) < f.r + 7));
    if (!spot) return; const [x, y] = spot; m = q.watch = RMB_foe(ED.L, q, 'bonethrower' /* not words */, x, y, Math.atan2(h.y - y, h.x - x), null, ++spawnPack.n, { instant: false });
  }
  if (m) { m.ai.aware = true; m.ai.LIE_first = true; m.ai.losUntil = 0; m.tgt = h; m.tgtT = game.time + 2; m.cool = Math.max(m.cool, 1); }
}
/** The shapes in the ice come up one behind another. Nobody comes up under a friend, in a crystal or through a wall. */
function LIE_rises(q, h) {
  const line = q.line.map(([cx, cy]) => [(cx + .5) * T16, (cy + .5) * T16]).filter(([x, y]) => botWalkable(ED.L, x, y) && ED.L.map.floorAt(x, y) === 'ice' && LIE_clear(ED.L, x, y, 6) && !standing().some(u => Math.hypot(u.x - x, u.y - y) < 30));
  const n = Math.min(Math.round(TUNE.iceRanks), line.length); if (!n) return;
  const pack = ++spawnPack.n;
  for (let k = 0; k < n; k++) { const [x, y] = line[Math.floor((k + .5) * line.length / n)], m = spawnMonster(k % 2 ? 'husk' : 'skeleton', x, y); if (m) { m.pack = pack; m.homeX = x; m.homeY = y; m.ai.aware = true; m.cool = 1 + k * .16; m.facing = angTo(m, h); } }
  sfxAt('hnd_growl', { x: line[0][0], y: line[0][1] }, { far: 2, pitch: .8 });
}
BUS.on('read', e => {
  const L0 = ED.L, q = e.what === 'tome' && L0 && L0.LIE && L0.LIE.find(q => q.art === e.id && q.made && q.made.includes(e.thing)); if (!q || !LIE_open()) return;
  if (e.id === 'batter') { e.thing.LIE_coals.add(TRS_who(e.h)); return; }   // (one for each reader, never taken by another's swing)
  if (q.woke) return; q.woke = true;
  for (const m of q.foes || []) if (m.alive && !m.ai.aware) RMB_rouse(m);
  if (e.id === 'guard') LIE_answers(q, e.h);
  if (e.id === 'shieldride') LIE_rises(q, e.h);
}, 'global');

/* ---------- 5: where a boss fell ---------- */
/** The light gathers from the moment he falls. His chest takes its place first, then the book takes a free place in those embers. The light belongs to the hall so a trip to town cannot put it out. */
BUS.on('bossDown', ({ m }) => {
  const L0 = ED.L; if (!L0 || L0.kind !== 'level' || !LIE_open() || !mayPlace('arts') || !m.bossDef) return;
  const id = Object.keys(ART_LIES).find(k => REG.skills[k] && ART_LIES[k].falls === m.bossDef.id && ART_LIES[k].depth === ED.depth);
  if (!id || ED.heroes.every(h => ART_knows(h, id)) || (L0.LIE || []).some(q => q.art === id)) return;   // (when everybody knows it, his own chest is the reward)
  const q = { art: id, made: [] }; (L0.LIE || (L0.LIE = [])).push(q);
  addThing(L0, { kind: 'LIE_embers' /* not words */, x: m.x, y: m.y, r: 6, solid: false, hittable: false, mapColor: ART_LIGHT, q, t: 0, update(dt) { LIE_gathers(this, dt); },
    draw(r) { if (!r.visible(this.x, this.y, 0, 60, 60, 60)) return; const k = .3 + .7 * Math.min(1, this.t / 3); L.add(this.x, this.y, 14, 40 + 60 * k, .9 * k, { color: ART_LIGHT }); r.decal(() => r.groundRing(this.x, this.y, 26 - 12 * k, ART_LIGHT, .65 * k), { emissive: .6 }); } });
}, 'global');
/** On foot from the landing, with dry room for his feet on every side, away from vents, his own chest and whoever stands there. Favour a place clear of the shower of loot. Two opposing diagonals first, all sixteen directions once. */
function LIE_near(L0, x, y, id) {
  const w = L0.w, m = L0.map, cell = (a, b) => Math.floor(b / T16) * w + Math.floor(a / T16), open = new Uint8Array(w * L0.h);
  for (let i = 0; i < open.length; i++) open[i] = !m.cells[i] && !m.blocked[i] && !BOT_BAD_FLOOR[m.floorTags[i]] ? 1 : 0;
  const reach = HND_flood(open, w, cell(L0.start.x, L0.start.y)), drops = ED.drops.filter(d => d.kind === 'item'), live = standing();
  const safe = (a, b) => {
    if (!reach[cell(a, b)] || !TRS_free(L0, a, b, 14) || live.some(h => Math.hypot(h.x - a, h.y - b) < h.r + 12)) return false;
    if (L0.things.some(t => !t.dead && (t.kind === 'vent' || t.kind === 'bosschest') && Math.hypot(t.x - a, t.y - b) < (t.kind === 'vent' ? BOS_VENT_R + 30 : 38))) return false;
    // A ring alone can straddle a whole cell of wall. Test the floor under the book and the full approach in front of the page as well, including its width.
    for (let i = -1; i <= 1; i++) for (let j = 0; j <= 3; j++) if (!botWalkable(L0, a + i * 7, b + j * 7)) return false;
    if (!m.los(a, b, a, b + 22) || !LIE_clear(L0, a, b + 16, 8)) return false;
    for (let i = 0; i < 8; i++) if (!botWalkable(L0, a + Math.cos(i * TAU / 8) * 22, b + Math.sin(i * TAU / 8) * 22)) return false;
    return TRS_solidAt(L0, a, b);
  };
  // When the east side is open too, turn the page toward it. Then even a low view sees both the reader and the last coal.
  const front = (a, b) => {
    for (let i = -1; i <= 1; i++) for (let j = 0; j <= 3; j++) if (!botWalkable(L0, a + j * 7, b + i * 7)) return Math.PI / 2;
    return m.los(a, b, a + 22, b) && LIE_clear(L0, a + 16, b, 8) ? 0 : Math.PI / 2;
  };
  let second = null, farther = null;
  const readers = id === 'hook' ? live.filter(h => !ART_knows(h, id)) : [];
  for (let d = 0; d <= 192; d += 8) for (let i = 0; i < (d ? 16 : 1); i++) {
    const angle = (6 + ((i & 1) * 8 + (i >> 1)) * 3) * TAU / 16, a = x + Math.cos(angle) * d, b = y + Math.sin(angle) * d;
    if (!safe(a, b)) continue;
    if (readers.length && !readers.every(h => HK_clearExit(L0, h, { x: a, y: b }))) { if (!farther) farther = [a, b, front(a, b)]; continue; }
    if (drops.every(p => Math.hypot(a - p.x, b - p.y) >= 36)) return [a, b, front(a, b)];
    if (!second) second = [a, b, front(a, b)];
  }
  if (second || farther) return second || farther;
  // At an edge of the hall a radial sample may miss the last patch of open stone. Search the reachable floor, closest first.
  const floor = []; for (let i = 0; i < reach.length; i++) if (reach[i]) { const a = (i % w + .5) * T16, b = (Math.floor(i / w) + .5) * T16; floor.push([a, b, d2(a, b, x, y)]); }
  const at = floor.sort((a, b) => a[2] - b[2]).find(([a, b]) => safe(a, b)); return at ? [at[0], at[1], front(at[0], at[1])] : null;
}
function LIE_gathers(t, dt) {
  t.t += dt / Math.max(.05, game.timeScale);   // (the King's fall, BOS_kingDeath, runs in these same seconds)
  const L0 = ED.L, k = Math.min(1, t.t / 4);
  TRS_quiet(() => { if (Math.random() < dt * (20 + 70 * k)) { const a = Math.random() * TAU, d = 34 + 40 * Math.random(); P.add({ kind: 'ember', x: t.x + Math.cos(a) * d, y: t.y + Math.sin(a) * d, z: TRS_r(0, 10), vx: -Math.cos(a) * d * 1.3, vy: -Math.sin(a) * d * 1.3, vz: TRS_r(4, 14), drag: .3, max: .8, color: Math.random() < .5 ? ART_LIGHT : '#ff8a3a' }); } });
  if (t.t < (t.retry || 0) || (t.t < 5 && !L0.things.some(v => v.kind === 'bosschest' && v.landed))) return;   // (on leaving for town the death effect may end early, without a chest)
  const at = LIE_near(L0, t.x, t.y, t.q.art); if (!at) { t.retry = t.t + .5; return; }
  t.dead = t.hidden = true; const [x, y, facing] = at, book = ART_tome(L0, x, y, t.q.art, facing); t.q.made.push(book);
  if (book.art === 'batter') book.LIE_coals = new Set(); if (book.art === 'hook') HK_lesson(L0, book);
  sfxAt('hnd_secret', book, { far: 2 }); shake(2); TRS_quiet(() => { P.ring(x, y, 4, 80, ART_LIGHT, .6); P.glints(x, y, 16, 18, ART_PALE, 24); P.fire(x, y, 6, 8, { size: 3, speed: 40 }); });
}
/** The King leaves one live coal on the page for each reader. Nothing comes to hurt him after the victory. A swing sends it away like the ember of Fungo. */
function LIE_coal(t, r) {
  const H = viewHeroes(r), mine = h => h && t.LIE_coals.has(TRS_who(h));
  // In a low view the King's loot can fill the space between hand and book. Its names stack above this little patch just as they do over a speech bubble (40-loot-core.js).
  if (!UI_bare() && H.some(h => h && Math.hypot(h.x - t.x, h.y - t.y) < 52 && (mine(h) || !ART_knows(h, t.art) || (h.act && h.act.skill === 'batter')))) {
    const [a, b] = r.w(t.x, t.y, 0), [, top] = r.w(t.x, t.y, 56 * MOV_tall(r.view)), z = r.view.zoom || 1;
    LOT_bubbles.push([a - 42 * z, top - 6, 84 * z, b - top + 13]);
  }
  if (!t.LIE_coals.size || !H.some(mine)) return;
  const z = 21 + 2 * Math.sin(game.time * 4 + t.ph); L.add(t.x, t.y, z, 46, .7, { color: '#ff8a3a' });
  r.queue(t.x, t.y, z, g => { const [x, y] = r.w(t.x, t.y, z * MOV_tall(r.view)); BTR_coal(g, x, y, t, r); }, { emissive: true, bias: .06 });
}

/* ---------- further down ---------- */
def('rooms', 'reading', { rows: ['b.c.k', '..T..', 'c...c', '.P.P.', '..P..', ' MMM '],   // (not words: its plan, a letter a cell)
  put: { T: (L0, x, y, q) => { const A = LIE_left(L0.depth || 1), id = A[Math.floor(E.hash2(x, y) * A.length)]; q.art = id; return id ? ART_lies(L0, ...RMB_before(q, x, y), id, q.side === 'W' ? 0 : Math.PI / 2) : []; }, P: (L0, x, y, q) => { (q.posts || (q.posts = [])).push([x, y]); return []; } },
  book: { depth: 4, share: 3, may: L0 => LIE_open() && mayPlace('arts') && (L0.depth > PLANNED || RMB_visit(L0.depth) > 1) && LIE_left(L0.depth || (L0.rec && L0.rec.depth) || 1).length > 0, after(L0, q) { const pack = ++spawnPack.n, a = q.side === 'W' ? Math.PI : -Math.PI / 2, who = RMB_people(L0), id = who[Math.floor(E.hash2(q.x, q.y) * who.length)]; (q.posts || []).forEach(([x, y], i) => { const m = RMB_foe(L0, q, id, x, y, a, 'bends' /* not words */, pack, { near: 44 }); if (m && !i) m.packLead = true; }); } } });

window.__edLie = { LIES: ART_LIES, left: LIE_left, says: ART_says, rim: LIE_rim, near: LIE_near, open: LIE_open };
