/* =============================================================================
 * LAYOUTS: the shapes of the deep beyond the core's halls
 *   islands    floating islands over the void, joined by narrow bridges (the chasm depths, the sky spires); over a gulf one long bridge, that goes down behind whoever has run over it
 *   caves      organic caves: noisy chambers, winding tunnels with chokepoints, rock pillars; in the middle one great cavern, their heart; pockets with something in each
 *   arena      a round or octagonal boss arena with a pillared ring, an antechamber and two side vaults
 *   ring       a ring gallery around a central well of void, chambers off it, sometimes a bridge across
 * and five that are drawn round one element each, so that its verb is the way through (each has its manual at its own head, below). They are met at that element's depth, and with any other past the plan:
 *   galleries  four long halls round a well, a wind down each (the gale, depth 4)
 *   line       one ring of rails through every room, a station by the landing (the mine, depth 8)
 *   works      three great gears tooth in tooth that carry whoever stands on them, dials off them (the clockworks, depth 9)
 *   nave       a long hall that thickens toward its altar, aisles and chapels beside it, an organ at its end (the Crimson Rush, depth 12)
 *   locks      four chambers in a line, a canal between each two (the aqueduct, depth 14)
 * Every layout returns cells (0 floor, 1 rock, 2 pillar, 3 low wall), per-cell floor tags ('pit' = void, 'bridge'),
 * rooms (the open spaces: each room rect is walkable ground, so packs, torches and mechanics can use it) and
 * start / exit. rooms[0] never gets monster packs (buildLevel skips it): the start room, or the boss arena.
 * Extra facts for themes ride on the rooms: room.kind ('island' 'chamber' 'arena' 'vault' 'ring', and the shapes' own 'heart' 'gallery' 'cavern' 'dial' 'bay' 'crossing' 'arm' 'chapel' 'choir'), island centers
 * and radii (ix, iy, ir), and rooms.extra (open spaces that are not rooms, like the arena's antechamber, the locks' 'walk', or pockets: kind 'pocket', its middle and radius ix, iy, ir, mouth: the way from its middle to where one comes in, holds: 'camp' or
 * 'hoard', which the scenes lay there (53-scenes.js SCN_pocket), or 'den', a pack: there is something in every one).
 * WHAT A ROOM SAYS OF ITSELF: thick (how thick its packs lie: 1 as everywhere, 0 none), lit (where its lights stand, [[x, y]] in cells, in place of the theme's spots), whole (no hole is broken into it, and no wind but the shape's own blows there).
 * A PLAN (L.plan, {} where a shape has none) says what a shape knows and its rooms cannot. All its places are in cells. Whoever places something asks it first, and has its own way where it says nothing:
 *   lanes      [{ at, dir, len, late }]  the winds of a gale (46-mechanics-a.js MKA_ownLanes; late: by how much of a gust it comes after the first)
 *   eddy       { at, r, turn }           a well the winds go round (the same)
 *   wells      [{ at, r }]               wells of stilled time (47-mechanics-b.js), the first ones first where another element is there too
 *   altars     [{ at }]                  the altars of a streak (the same)
 *   basins     [{ cells, from, to }]     canals, already in the tags as 'deep' (the same, the flood; from and to: the middles of their two ends)
 *   heart      { at, r }                 the great cavern of a cave: a lake where there is ice, the brood's nests, the dark's ring of lamps (46, 47)
 *   causeway   { cells }                 the long bridge over a gulf (48b-hands-b.js HNB_behind)
 *   isles      true                      a level with void all round it in place of rock
 *   rails      [{ from, to, ring }]      its track, straight runs (ring: a part of the ring, where but the station's no cart stands at first); station: the point of it where the first cart stands (52a-shapes.js, 48b-hands-b.js)
 *   gears      [{ at, r, n, turn }]      its turning floors: n teeth, turn 1 or -1 (52a-shapes.js)
 *   posts, rose, organ                   lamps on posts, the light of a round window, an organ (lit: the lamps of its hall two and two, from the door on, that flare up with a run: 52a-shapes.js)
 *   packs      [{ at, few }]             packs besides the rooms' own (few: three of them)
 *   calm       n                         nobody stands within so many cells of the landing and sees it: he has six seconds of the depth's title to read (WLD_calm; a dozen in all five)
 * Floor tags of the shapes (painted in every theme, 52a-shapes.js): 'rail' the track, 'runner' the cloth down a nave, 'boards' a platform, 'gear' a floor that turns. Nothing is ever set down on a 'gear', nor on a shape's rails (WLD_bare).
 * ============================================================================= */
/** is a cell open ground (floor and not void) */
const WLD_open = (cells, tags, w, i) => cells[i] === 0 && tags[i] !== 'pit';
/** the biggest walkable rectangle around cell (cx, cy): grow a square first, then each side while it stays open */
function WLD_rect(cells, tags, w, h, cx, cy, max = 99) {
  const ok = (x, y) => x > 0 && y > 0 && x < w - 1 && y < h - 1 && WLD_open(cells, tags, w, y * w + x);
  if (!ok(cx, cy)) return null;
  let x0 = cx, x1 = cx, y0 = cy, y1 = cy;
  const col = (x, a, b) => { for (let y = a; y <= b; y++) if (!ok(x, y)) return false; return true; };
  const row = (y, a, b) => { for (let x = a; x <= b; x++) if (!ok(x, y)) return false; return true; };
  while (x1 - x0 < max && col(x0 - 1, y0 - 1, y1 + 1) && col(x1 + 1, y0 - 1, y1 + 1) && row(y0 - 1, x0, x1) && row(y1 + 1, x0, x1)) { x0--; x1++; y0--; y1++; }
  for (let grow = true; grow;) {
    grow = false;
    if (x1 - x0 < max && col(x0 - 1, y0, y1)) { x0--; grow = true; } if (x1 - x0 < max && col(x1 + 1, y0, y1)) { x1++; grow = true; }
    if (y1 - y0 < max && row(y0 - 1, x0, x1)) { y0--; grow = true; } if (y1 - y0 < max && row(y1 + 1, x0, x1)) { y1++; grow = true; }
  }
  return { x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1, cx: (x0 + x1 + 1) / 2, cy: (y0 + y1 + 1) / 2 };
}
/** walking distance (4-neighbour steps over open ground) from cell s to every cell; -1 where unreachable */
function WLD_bfs(cells, tags, w, h, s) {
  const d = new Int32Array(w * h).fill(-1), q = new Int32Array(w * h); let qh = 0, qt = 0;
  if (!WLD_open(cells, tags, w, s)) return d;
  d[s] = 0; q[qt++] = s;
  while (qh < qt) {
    const c = q[qh++], x = c % w, y = (c / w) | 0;
    if (x > 0 && d[c - 1] < 0 && WLD_open(cells, tags, w, c - 1)) { d[c - 1] = d[c] + 1; q[qt++] = c - 1; }
    if (x < w - 1 && d[c + 1] < 0 && WLD_open(cells, tags, w, c + 1)) { d[c + 1] = d[c] + 1; q[qt++] = c + 1; }
    if (y > 0 && d[c - w] < 0 && WLD_open(cells, tags, w, c - w)) { d[c - w] = d[c] + 1; q[qt++] = c - w; }
    if (y < h - 1 && d[c + w] < 0 && WLD_open(cells, tags, w, c + w)) { d[c + w] = d[c] + 1; q[qt++] = c + w; }
  }
  return d;
}
/** a blob whose edge wobbles: a few sines around the circle (whole cycles, so it closes) */
function WLD_blob(R, r) { const ph = [R() * TAU, R() * TAU, R() * TAU], k = [R.range(.07, .19), R.range(.05, .13), R.range(.03, .07)]; return a => r * (1 + k[0] * Math.sin(3 * a + ph[0]) + k[1] * Math.sin(5 * a + ph[1]) + k[2] * Math.sin(8 * a + ph[2])); }
/** join a set of nodes with a spanning tree (nearest first, by gap between their edges) plus a few loops */
function WLD_tree(R, nodes, loops, maxLoop) {
  const gap = (a, b) => Math.hypot(a.x - b.x, a.y - b.y) - (a.r || 0) - (b.r || 0), edges = [], joined = [0], rest = nodes.map((_, i) => i).slice(1);
  while (rest.length) {
    let bi = 0, bj = 0, bd = 1e9;
    rest.forEach((i, ii) => joined.forEach(j => { const d = gap(nodes[i], nodes[j]); if (d < bd) { bd = d; bi = ii; bj = j; } }));
    edges.push([rest[bi], bj]); joined.push(rest.splice(bi, 1)[0]);
  }
  const has = (a, b) => edges.some(e => (e[0] === a && e[1] === b) || (e[0] === b && e[1] === a));
  const cand = []; for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) if (!has(i, j) && gap(nodes[i], nodes[j]) < maxLoop) cand.push([i, j]);
  R.shuffle(cand); for (let k = 0; k < loops && k < cand.length; k++) edges.push(cand[k]);
  return edges;
}
/** the node farthest by walking from node 0 (the exit goes there), among those allowed */
function WLD_farthest(cells, tags, w, h, nodes, ok = () => true) {
  const d = WLD_bfs(cells, tags, w, h, Math.floor(nodes[0].cy) * w + Math.floor(nodes[0].cx));
  let best = nodes[nodes.length - 1], bd = -1;
  for (const n of nodes.slice(1)) { const v = d[Math.floor(n.cy) * w + Math.floor(n.cx)]; if (v > bd && ok(n)) { bd = v; best = n; } }
  return best;
}

/* ---------- ISLANDS: floating islands over the void, joined by narrow bridges ----------
 * Everything between them is 'pit' (void): no outer walls, the void blocks walkers (monsters knocked back fly
 * over it and fall). A margin of void on every side leaves room for the rock the islands hang from. */
def('layouts', 'islands', { name: 'Islands' /* not words: a layout's name is never shown */, gen(R, o) {
  const w = 56, h = 56, M = 6, cells = new Array(w * h).fill(0), tags = new Array(w * h).fill('pit'); let isl = [], joins = [], long = null;
  const set = (x, y, v) => { if (x >= 1 && y >= 1 && x < w - 1 && y < h - 1) tags[y * w + x] = v; };
  // islands: the first (the start) is broad enough for the landing rune; the rest spread with void gaps between; joined by a spanning tree plus a loop or two. Dealt anew until there is a gulf that the long bridge can go over
  // (long: WLD_gulf, below), where the waystone's island (long.to) lies far round by the others
  for (let go = 0; go < 40 && !long; go++) {
    isl = [];
    for (let tries = 0; tries < 900 && isl.length < 12; tries++) {
      const r = isl.length === 0 ? R.range(5.4, 6.3) : R.range(3.7, 6.4), x = R.range(M + r, w - M - r), y = R.range(M + r, h - M - r);
      if (isl.some(q => Math.hypot(q.x - x, q.y - y) < q.r + r + R.range(3.2, 5.6))) continue;
      isl.push({ x, y, r, edge: WLD_blob(R, r) });
    }
    joins = WLD_tree(R, isl, R.int(1, 2), 7); long = WLD_gulf(isl, joins, go < 26 ? 17 : 9);
  }
  for (const q of isl) for (let y = Math.floor(q.y - q.r * 1.5); y <= q.y + q.r * 1.5; y++) for (let x = Math.floor(q.x - q.r * 1.5); x <= q.x + q.r * 1.5; x++) {
    const dx = x + .5 - q.x, dy = y + .5 - q.y; if (Math.hypot(dx, dy) <= q.edge(Math.atan2(dy, dx))) set(x, y, null);
  }
  // bridges, two cells wide (a 2x2 brush keeps them 4-connected on diagonals)
  const bridge = (a, b) => { const out = [];
    const n = Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) * 4);
    for (let i = 0; i <= n; i++) { const t = i / n, px0 = Math.floor(lerp(a.x, b.x, t) - .5), py0 = Math.floor(lerp(a.y, b.y, t) - .5); for (const [ox, oy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const x = px0 + ox, y = py0 + oy; if (x > 0 && y > 0 && x < w - 1 && y < h - 1 && tags[y * w + x] === 'pit') { tags[y * w + x] = 'bridge'; out.push([x, y]); } } } return out;
  };
  for (const [i, j] of joins) bridge(isl[i], isl[j]); const gulf = long && bridge(isl[long.a], isl[long.b]);
  // islets: small unreachable rocks drifting in the void (scenery: they hang from the dark like the big ones)
  for (let k = 0, tries = 0; k < 7 && tries < 200; tries++) {
    const r = R.range(.9, 1.9), x = R.range(M - 2, w - M + 2), y = R.range(M - 2, h - M + 2);
    let clear = true; for (let yy = Math.floor(y - r - 2); yy <= y + r + 2 && clear; yy++) for (let xx = Math.floor(x - r - 2); xx <= x + r + 2; xx++) if (xx < 0 || yy < 0 || xx >= w || yy >= h || tags[yy * w + xx] !== 'pit') { clear = false; break; }
    if (!clear) continue;
    k++; for (let yy = Math.floor(y - r); yy <= y + r; yy++) for (let xx = Math.floor(x - r); xx <= x + r; xx++) if (Math.hypot(xx + .5 - x, yy + .5 - y) <= r) set(xx, yy, null);
  }
  // rooms: the biggest open rectangle on each island (before ruins go on them), so packs and torches land on rock
  const rooms = [];
  for (const q of isl) { const rc = WLD_rect(cells, tags, w, h, Math.floor(q.x), Math.floor(q.y), 13); if (rc && rc.w >= 3 && rc.h >= 3) rooms.push(Object.assign(rc, { kind: 'island', ix: q.x, iy: q.y, ir: q.r })); }
  // ruins on the bigger islands: a broken colonnade, a stretch of balustrade on the rim (never near a bridge head)
  const nearBridge = (x, y, d) => { for (let yy = y - d; yy <= y + d; yy++) for (let xx = x - d; xx <= x + d; xx++) if (xx >= 0 && yy >= 0 && xx < w && yy < h && tags[yy * w + xx] === 'bridge') return true; return false; };
  const solidAround = (x, y) => { for (let yy = y - 1; yy <= y + 1; yy++) for (let xx = x - 1; xx <= x + 1; xx++) if (tags[yy * w + xx] !== null) return false; return true; };
  rooms.forEach((rm, ri) => {
    if (rm.ir >= 5 && ri > 0 && R.chance(.55)) {
      const n = R.int(3, 5), a0 = R() * TAU;
      for (let k = 0; k < n; k++) { const a = a0 + k / n * TAU + R.range(-.2, .2), x = Math.floor(rm.ix + Math.cos(a) * rm.ir * .62), y = Math.floor(rm.iy + Math.sin(a) * rm.ir * .62); if (solidAround(x, y) && !nearBridge(x, y, 2) && Math.hypot(x + .5 - rm.ix, y + .5 - rm.iy) > 2.5) cells[y * w + x] = 2; }
    }
    if (R.chance(.4)) {
      const a0 = R() * TAU, len = R.int(3, 6);
      for (let k = 0; k < len * 3; k++) {
        const a = a0 + k * .09, x = Math.floor(rm.ix + Math.cos(a) * (rm.ir - .6)), y = Math.floor(rm.iy + Math.sin(a) * (rm.ir - .6)), i = y * w + x;
        if (tags[i] !== null || nearBridge(x, y, 3)) continue;
        let rim = false; for (const [ox, oy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (tags[i + oy * w + ox] === 'pit') rim = true;
        if (rim && Math.hypot(x + .5 - rm.ix, y + .5 - rm.iy) > 2.8) cells[i] = 3;
      }
    }
  });
  const own = long && rooms.find(rm => rm.ix === isl[long.to].x && rm.iy === isl[long.to].y && rm.w >= 4 && rm.h >= 4), exit = own || WLD_farthest(cells, tags, w, h, rooms, rm => rm.ir >= 4.3 && rm.w >= 4 && rm.h >= 4), plan = { isles: true }; if (gulf) plan.causeway = { cells: gulf.map(([x, y]) => [x + .5, y + .5]) };
  // the exit room sits last, so the rare pack that guards it is found where the path ends
  return { w, h, cells, tags, rooms, plan, start: [Math.floor(rooms[0].cx), Math.floor(rooms[0].cy)], exit: [Math.floor(exit.cx), Math.floor(exit.cy)], exitRoom: exit };
} });
/** the long bridge of an island level: between two islands with a gulf of eight to seventeen cells between them and nothing in it, on the straight way from the landing (island 0) to the waystone's, which without it lies a good deal
 *  further, round by the rest: so it may go down behind whoever has run over it, and does (48b-hands-b.js). more: how much further, cells at least. { a, b: its islands, a the nearer the landing; to: the waystone's }, or null where these islands have no such place */
function WLD_gulf(isl, joins, more) {
  const n = isl.length, far = (extra, s) => { const D = isl.map(() => 1e9), open = new Set([s]), E1 = extra ? joins.concat([extra]) : joins; D[s] = 0; while (open.size) { let u = -1; for (const k of open) if (u < 0 || D[k] < D[u]) u = k; open.delete(u); for (const [i, j] of E1) if (i === u || j === u) { const v = i === u ? j : i, d = D[u] + Math.hypot(isl[i].x - isl[j].x, isl[i].y - isl[j].y); if (d < D[v]) { D[v] = d; open.add(v); } } } return D; };
  const cross = (p, q, a, b) => { const o = (s, t, u) => Math.sign((t.x - s.x) * (u.y - s.y) - (t.y - s.y) * (u.x - s.x)); return o(p, q, a) !== o(p, q, b) && o(a, b, p) !== o(a, b, q); }, D0 = far(null, 0); let best = null, bs = 0;
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
    const p = isl[i], q = isl[j], l = Math.hypot(p.x - q.x, p.y - q.y), gap = l - p.r - q.r; if (gap < 8 || gap > 17 || joins.some(([a, b]) => (a === i && b === j) || (a === j && b === i))) continue;
    if (isl.some((o, k) => { if (k === i || k === j) return false; const t = clamp(((o.x - p.x) * (q.x - p.x) + (o.y - p.y) * (q.y - p.y)) / (l * l), 0, 1); return Math.hypot(p.x + (q.x - p.x) * t - o.x, p.y + (q.y - p.y) * t - o.y) < o.r * 1.2 + 2.4; }) || joins.some(([a, b]) => ![a, b].some(k => k === i || k === j) && cross(p, q, isl[a], isl[b]))) continue;
    const D1 = far([i, j], 0); for (let k = 1; k < n; k++) { if (isl[k].r < 4.4 || D1[k] < 36 || D1[k] > 66 || D0[k] - D1[k] < more) continue; const s = Math.min(D0[k] - D1[k], 30) + gap - Math.abs(D1[k] - 52) * .7 - (i && j ? 0 : 9); if (s > bs) { bs = s; best = D1[i] < D1[j] ? { a: i, b: j, to: k } : { a: j, b: i, to: k }; } }
  }
  return best;
}

/* ---------- CAVES: noisy chambers, winding tunnels (the chokepoints), pockets and rock pillars ----------
 * Chambers are wobbly blobs, tunnels are drunken walks two or three cells wide, then a cellular-automaton pass
 * roughens every edge (the cores of chambers and tunnels are protected, so nothing gets cut off). */
def('layouts', 'caves', { name: 'Caves' /* not words: a layout's name is never shown */, gen(R, o) {
  const w = 56, h = 56, cells = new Array(w * h).fill(1), tags = new Array(w * h).fill(null), core = new Uint8Array(w * h), ch = [];
  const carve = (x, y, keep) => { if (x >= 2 && y >= 2 && x < w - 2 && y < h - 2) { cells[y * w + x] = 0; if (keep) core[y * w + x] = 1; } };
  // the heart: one great cavern about the middle of it all, the landing off to a side; the way leads through it (below)
  const H = { x: R.range(23, 33), y: R.range(23, 33), r: R.range(7.8, 9) }; H.edge = WLD_blob(R, H.r);
  for (let tries = 0; tries < 700 && ch.length < 11; tries++) {
    const r = ch.length === 0 ? R.range(5, 5.8) : R.range(3.2, 6), x = R.range(3 + r, w - 3 - r), y = R.range(3 + r, h - 3 - r);
    if (Math.hypot(H.x - x, H.y - y) < H.r + r + R.range(2.5, 4.5) || ch.some(q => Math.hypot(q.x - x, q.y - y) < q.r + r + R.range(2.5, 5))) continue;
    ch.push({ x, y, r, edge: WLD_blob(R, r) }); if (ch.length === 1) ch.push(H);
  }
  for (const q of ch) for (let y = Math.floor(q.y - q.r * 1.4); y <= q.y + q.r * 1.4; y++) for (let x = Math.floor(q.x - q.r * 1.4); x <= q.x + q.r * 1.4; x++) {
    const dx = x + .5 - q.x, dy = y + .5 - q.y, d = Math.hypot(dx, dy), e = q.edge(Math.atan2(dy, dx)); if (d <= e) carve(x, y, d <= e * .62);
  }
  // tunnels: drunken walks toward the other chamber; their width breathes between two and three cells
  const tunnels = [];
  const tunnel = (a, b) => {
    let x = a.x, y = a.y, wob = R() * TAU; const ph = R() * TAU, pts = [];
    for (let s = 0; s < 500 && Math.hypot(b.x - x, b.y - y) > .8; s++) {
      wob += R.range(-.45, .45); const ang = Math.atan2(b.y - y, b.x - x) + Math.sin(wob) * .75;
      x += Math.cos(ang) * .5; y += Math.sin(ang) * .5; pts.push([x, y]);
      const rad = 1.02 + .55 * (.5 + .5 * Math.sin(s * .11 + ph));
      for (let yy = Math.floor(y - rad); yy <= y + rad; yy++) for (let xx = Math.floor(x - rad); xx <= x + rad; xx++) if (Math.hypot(xx + .5 - x, yy + .5 - y) <= rad) carve(xx, yy, false);
      carve(Math.floor(x), Math.floor(y), true);
    }
    tunnels.push(pts);
  };
  const E1 = WLD_tree(R, ch, R.int(2, 3), 9); if (!E1.some(e => e.includes(0) && e.includes(1))) E1.push([0, 1]); for (const [i, j] of E1) tunnel(ch[i], ch[j]);   // (from the landing always one to the heart)
  // pockets: small dead-end hollows behind a tunnel's wall or a chamber's, a narrow mouth to each, and something in every one: somebody's camp, what somebody hid there (53-scenes.js), or somebody
  const pockets = [], HOLD = R.shuffle(['camp', 'hoard', 'hoard', 'den']), rock = (x, y, r) => { for (let yy = Math.floor(y - r); yy <= y + r; yy++) for (let xx = Math.floor(x - r); xx <= x + r; xx++) if (xx < 2 || yy < 2 || xx >= w - 2 || yy >= h - 2 || (Math.hypot(xx + .5 - x, yy + .5 - y) <= r && !cells[yy * w + xx])) return false; return true; };
  for (let k = 0; k < 160 && pockets.length < HOLD.length; k++) {
    const t = R.chance(.6) && tunnels.length ? R.pick(tunnels) : null, q = t ? t[R.int(0, t.length - 1)] : R.pick(ch.slice(1)), x0 = t ? q[0] : q.x, y0 = t ? q[1] : q.y, a = R() * TAU, c = Math.cos(a), n = Math.sin(a), pr = R.range(2.2, 2.8); let d = 0; while (d < 14 && !rock(x0 + c * d, y0 + n * d, .8)) d += .5;
    d += pr + .8; const px0 = x0 + c * d, py0 = y0 + n * d; if (!rock(px0, py0, pr + 1.4) || pockets.some(p => Math.hypot(p.x - px0, p.y - py0) < 11) || Math.hypot(ch[0].x - px0, ch[0].y - py0) < 9) continue;
    for (let yy = Math.floor(py0 - pr); yy <= py0 + pr; yy++) for (let xx = Math.floor(px0 - pr); xx <= px0 + pr; xx++) { const e = Math.hypot(xx + .5 - px0, yy + .5 - py0); if (e <= pr) carve(xx, yy, e <= pr - .5); }
    for (let e = d; e > d - pr - 4; e -= .4) for (const [ox, oy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) carve(Math.floor(x0 + c * e - .5) + ox, Math.floor(y0 + n * e - .5) + oy, true); pockets.push({ x: px0, y: py0, r: pr, holds: HOLD[pockets.length], mouth: [-c, -n] });
  }
  // roughen: nibble the walls, then two cellular-automaton passes (4-5 rule) with the cores held open
  for (let y = 2; y < h - 2; y++) for (let x = 2; x < w - 2; x++) { const i = y * w + x; if (cells[i] === 1 && (cells[i - 1] === 0 || cells[i + 1] === 0 || cells[i - w] === 0 || cells[i + w] === 0) && R.chance(.3)) cells[i] = 0; }
  for (let pass = 0; pass < 2; pass++) {
    const nx = cells.slice();
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
      const i = y * w + x; if (core[i]) { nx[i] = 0; continue; }
      if (x < 2 || y < 2 || x >= w - 2 || y >= h - 2) { nx[i] = 1; continue; }
      let n = 0; for (let yy = -1; yy <= 1; yy++) for (let xx = -1; xx <= 1; xx++) if (cells[i + yy * w + xx] !== 0) n++;
      nx[i] = n >= 5 ? 1 : 0;
    }
    for (let i = 0; i < w * h; i++) cells[i] = nx[i];
  }
  // anything the start cannot reach becomes rock again
  const s0 = Math.floor(ch[0].y) * w + Math.floor(ch[0].x), d0 = WLD_bfs(cells, tags, w, h, s0);
  for (let i = 0; i < w * h; i++) if (cells[i] === 0 && d0[i] < 0) cells[i] = 1;
  const rooms = [];
  ch.forEach((q, i) => { const rc = WLD_rect(cells, tags, w, h, Math.floor(q.x), Math.floor(q.y), 12); if (rc && rc.w >= 3 && rc.h >= 3 && (i === 0 || rooms.length)) rooms.push(Object.assign(rc, { kind: 'chamber', ix: q.x, iy: q.y, ir: q.r })); });
  // the waystone as far off as may be, of the chambers whose way leads through the heart
  const mid = rooms.find(rm => rm.ir === H.r), from = q => WLD_bfs(cells, tags, w, h, Math.floor(q.cy) * w + Math.floor(q.cx)), dS = from(rooms[0]), dH = mid ? from(mid) : dS, cell = rm => Math.floor(rm.cy) * w + Math.floor(rm.cx), wide = rm => rm.w >= 4 && rm.h >= 4 && rm !== mid, past = rm => wide(rm) && !!mid && dS[cell(mid)] + dH[cell(rm)] - dS[cell(rm)] < 7;
  const exit = WLD_farthest(cells, tags, w, h, rooms, rooms.slice(1).some(past) ? past : wide), plan = {}; if (mid) { mid.kind = 'heart'; plan.heart = { at: [H.x, H.y], r: H.r }; plan.lanes = [{ at: [H.x - H.r * 1.2, H.y - 2], dir: [1, 0], len: 24, late: 0 }, { at: [H.x + 2, H.y + H.r * 1.2], dir: [0, -1], len: 24, late: .5 }]; const a0 = R() * TAU; mid.lit = [0, 1, 2, 3, 4].map(k => { const a = a0 + k * TAU / 5, c = Math.cos(a), n = Math.sin(a); let d = 3; while (d < H.r * 1.35 && cells[Math.floor(H.y + n * (d + 1.3)) * w + Math.floor(H.x + c * (d + 1.3))] === 0) d += .25; return [H.x + c * d, H.y + n * d]; }); }   // (its lights stand along its walls)
  rooms.extra = pockets.map(q => { const rc = WLD_rect(cells, tags, w, h, Math.floor(q.x), Math.floor(q.y), 5); return rc && Object.assign(rc, { kind: 'pocket', holds: q.holds, ix: q.x, iy: q.y, ir: q.r, mouth: q.mouth }); }).filter(Boolean); plan.packs = rooms.extra.filter(q => q.holds === 'den').map(q => ({ at: [q.cx, q.cy], few: true }));
  // rock pillars and boulders in the big chambers; each one is kept only if every room is still reachable
  const reach = () => { const d = WLD_bfs(cells, tags, w, h, s0); return rooms.every(rm => d[Math.floor(rm.cy) * w + Math.floor(rm.cx)] >= 0); };
  for (const rm of rooms) {
    if (rm.ir < 4.6) continue;
    for (let k = rm === mid ? ((o.mechs || []).includes('ice') ? 0 : 3) : R.int(1, 3); k > 0; k--) {   // (a lake that is frozen lies open from shore to shore)
      const a = R() * TAU, d = rm.ir * R.range(.36, .62), x = Math.floor(rm.ix + Math.cos(a) * d), y = Math.floor(rm.iy + Math.sin(a) * d), big = R.chance(.35), put = [[x, y]].concat(big ? [[x + 1, y], [x, y + 1], [x + 1, y + 1]] : []);
      if (put.some(([px0, py0]) => cells[py0 * w + px0] !== 0 || Math.hypot(px0 + .5 - rooms[0].cx, py0 + .5 - rooms[0].cy) < 3.5 || Math.hypot(px0 + .5 - exit.cx, py0 + .5 - exit.cy) < 3.5)) continue;
      const v = R.chance(.75) ? 2 : 3; put.forEach(([px0, py0]) => { cells[py0 * w + px0] = v; });
      if (!reach()) put.forEach(([px0, py0]) => { cells[py0 * w + px0] = 0; });
    }
  }
  return { w, h, cells, tags, rooms, plan, start: [Math.floor(rooms[0].cx), Math.floor(rooms[0].cy)], exit: [Math.floor(exit.cx), Math.floor(exit.cy)], exitRoom: exit };
} });

/* ---------- ARENA: a boss arena (round or octagonal) behind an antechamber with two side vaults ----------
 * The hero lands in the antechamber (south), the side vaults hold the level's packs, a gate leads north into the
 * arena. A ring of pillars stands inside the wall (cover, and something for charges to hit). The exit waystone
 * sits toward the far side, and the boss waits over it. rooms[0] is the arena, so no packs clutter the fight. */
def('layouts', 'arena', { name: 'Arena' /* not words: a layout's name is never shown */, bossOnly: true, gen(R, o) {
  const w = 52, h = 50, cells = new Array(w * h).fill(1), tags = new Array(w * h).fill(null);
  const cx = 26, cy = 20, Ra = R.int(12, 14), oct = R.chance(.5);
  const dist = (x, y) => { const dx = Math.abs(x + .5 - cx), dy = Math.abs(y + .5 - cy); return oct ? Math.max(dx, dy, (dx + dy) * Math.SQRT1_2) : Math.hypot(dx, dy); };
  const rect = (x, y, rw, rh) => { for (let j = y; j < y + rh; j++) for (let i = x; i < x + rw; i++) if (i > 0 && j > 0 && i < w - 1 && j < h - 1) cells[j * w + i] = 0; };
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) if (dist(x, y) <= Ra) cells[y * w + x] = 0;
  const ante = { x: cx - 6, y: 37, w: 12, h: 9 }, vW = { x: 4, y: 36, w: 10, h: 9 }, vE = { x: w - 14, y: 36, w: 10, h: 9 };
  rect(ante.x, ante.y, ante.w, ante.h); rect(vW.x, vW.y, vW.w, vW.h); rect(vE.x, vE.y, vE.w, vE.h);
  rect(cx - 2, cy + Ra - 2, 4, ante.y - (cy + Ra - 2) + 1);                        // the gate: four cells wide
  rect(vW.x + vW.w - 1, 39, ante.x - (vW.x + vW.w) + 2, 3); rect(ante.x + ante.w - 1, 39, vE.x - (ante.x + ante.w) + 2, 3);
  const arena = WLD_rect(cells, tags, w, h, cx, cy, 99), rooms = [Object.assign(arena, { kind: 'arena', ix: cx + .5, iy: cy + .5, ir: Ra, oct })];
  for (const v of [vW, vE]) rooms.push(Object.assign({ cx: v.x + v.w / 2, cy: v.y + v.h / 2, kind: 'vault' }, v));
  // the pillared ring (none on the north-south axis: the way in and the boss's spot stay clear)
  const n = oct ? 8 : R.pick([10, 12]), rp = Ra - 3.2; rooms[0].pillars = n;   // (the braziers stand in the gaps between them)
  for (let k = 0; k < n; k++) { const a = -Math.PI / 2 + (k + .5) / n * TAU, x = Math.floor(cx + .5 + Math.cos(a) * rp), y = Math.floor(cy + .5 + Math.sin(a) * rp); cells[y * w + x] = 2; if (Ra >= 14) cells[y * w + x + (Math.cos(a) > 0 ? 1 : -1)] = 2; }
  // the gate's flanking pillars and a pair of low walls in each vault (cover)
  cells[ante.y * w + ante.x + 1] = 2; cells[ante.y * w + ante.x + ante.w - 2] = 2;
  for (const v of [vW, vE]) if (R.chance(.7)) { const lx = v.x + 3 + R.int(0, 2), ly = v.y + 2 + R.int(0, 3); for (let k = 0; k < 3; k++) cells[ly * w + lx + k] = 3; }
  rooms.extra = [Object.assign({ cx: ante.x + ante.w / 2, cy: ante.y + ante.h / 2, kind: 'ante' }, ante)];
  // the waystone: toward the far wall but well out in front of it (a throne or a dais at the wall must not swallow it),
  // and clear of the centre sigil
  const ex = cx, ey = cy - Ra + 7;
  return { w, h, cells, tags, rooms, start: [cx, ante.y + 5], exit: [ex, ey], exitRoom: rooms[0] };
} });

/* ---------- RING: a gallery around a well of void, chambers around it, sometimes a bridge across ----------
 * Chambers sit around the ring like the hours of a clock, each joined to the gallery by a short passage (and some
 * to their neighbours); half the time a narrow bridge crosses the well through a tiny platform in the middle. */
def('layouts', 'ring', { name: 'Ring' /* not words: a layout's name is never shown */, gen(R, o) {
  const w = 58, h = 58, cells = new Array(w * h).fill(1), tags = new Array(w * h).fill(null), cx = w / 2, cy = h / 2;
  const Rw = R.range(5.5, 7.5), Rg = Rw + R.range(3.5, 4.5), ph = WLD_blob(R, 1);
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
    const dx = x + .5 - cx, dy = y + .5 - cy, d = Math.hypot(dx, dy), k = ph(Math.atan2(dy, dx));
    if (d <= Rg * (.94 + (k - 1) * .5)) { cells[y * w + x] = 0; if (d <= Rw * k) tags[y * w + x] = 'pit'; }
  }
  const rect = (x, y, rw, rh) => { for (let j = y; j < y + rh; j++) for (let i = x; i < x + rw; i++) if (i > 1 && j > 1 && i < w - 2 && j < h - 2 && cells[j * w + i] === 1) cells[j * w + i] = 0; };
  const path = (a, b, wd) => { const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) * 3); for (let i = 0; i <= n; i++) { const t = i / n; rect(Math.floor(lerp(a[0], b[0], t) - wd / 2 + .5), Math.floor(lerp(a[1], b[1], t) - wd / 2 + .5), wd, wd); } };
  const n = R.int(6, 8), a0 = R() * TAU, chs = [];
  for (let k = 0; k < n; k++) {
    const a = a0 + k / n * TAU + R.range(-.12, .12), rw = R.int(7, 10), rh = R.int(7, 9), d = Rg + 3.5 + Math.max(rw, rh) * .55 + R.range(0, 2);
    const x = clamp(Math.round(cx + Math.cos(a) * d - rw / 2), 2, w - rw - 2), y = clamp(Math.round(cy + Math.sin(a) * d - rh / 2), 2, h - rh - 2);
    if (chs.some(c => x < c.x + c.w + 1 && x + rw + 1 > c.x && y < c.y + c.h + 1 && y + rh + 1 > c.y)) continue;
    rect(x, y, rw, rh); chs.push({ x, y, w: rw, h: rh, cx: x + rw / 2, cy: y + rh / 2, a });
  }
  for (const c of chs) path([c.cx, c.cy], [cx + Math.cos(c.a) * (Rg - 1), cy + Math.sin(c.a) * (Rg - 1)], 3);
  const first = chs[0]; chs.sort((p, q) => p.a - q.a);
  for (let k = 0; k < chs.length; k++) if (R.chance(.4)) { const p = chs[k], q = chs[(k + 1) % chs.length]; path([p.cx, p.cy], [q.cx, q.cy], 2); }
  // a narrow bridge across the well, through a tiny platform in the middle
  if (R.chance(.5)) {
    const a = R() * Math.PI;
    for (let t = -Rg; t <= Rg; t += .25) for (const [ox, oy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const x = Math.floor(cx + Math.cos(a) * t - .5) + ox, y = Math.floor(cy + Math.sin(a) * t - .5) + oy, i = y * w + x; if (tags[i] === 'pit') tags[i] = 'bridge'; }
    for (let y = Math.floor(cy - 2); y <= cy + 2; y++) for (let x = Math.floor(cx - 2); x <= cx + 2; x++) if (Math.hypot(x + .5 - cx, y + .5 - cy) <= 1.7) tags[y * w + x] = null;
  }
  const rooms = [first].concat(chs.filter(c => c !== first)).map(c => Object.assign({}, c, { kind: 'chamber' }));   // the start chamber first
  // the gallery itself is open ground too: six stretches of it as rooms, all the way round (four sparse slivers left
  // most of the ring empty and squeezed its packs into strips two cells deep); each keeps clear of the others
  const gal = [];
  for (let k = 0; k < 6; k++) {
    const a = a0 + (k + .5) / 6 * TAU, rc = WLD_rect(cells, tags, w, h, Math.floor(cx + Math.cos(a) * (Rw + Rg) / 2), Math.floor(cy + Math.sin(a) * (Rw + Rg) / 2), 7);
    if (rc && rc.w >= 3 && rc.h >= 3 && !gal.some(q => rc.x < q.x + q.w && rc.x + rc.w > q.x && rc.y < q.y + q.h && rc.y + rc.h > q.y)) gal.push(Object.assign(rc, { kind: 'ring' }));
  }
  rooms.push(...gal);
  // pillars in the bigger chambers' corners
  for (const c of chs) if (c !== first && c.w >= 9 && c.h >= 8 && R.chance(.6)) for (const [px0, py0] of [[c.x + 2, c.y + 2], [c.x + c.w - 3, c.y + 2], [c.x + 2, c.y + c.h - 3], [c.x + c.w - 3, c.y + c.h - 3]]) cells[py0 * w + px0] = 2;
  const exit = WLD_farthest(cells, tags, w, h, rooms, rm => rm.kind === 'chamber');
  return { w, h, cells, tags, rooms, start: [Math.floor(rooms[0].cx), Math.floor(rooms[0].cy)], exit: [Math.floor(exit.cx), Math.floor(exit.cy)], exitRoom: exit };
} });

/* ---------- A SHEET: the drawing board of the shapes that are drawn by hand ----------
 * Each of the five below is drawn one way up, the landing to the west, and turned as it is done (WLD_turned): eight ways round, so the same shape is seldom met the same way twice. What a shape knows of
 * itself and its rooms cannot say goes into its plan (the head of this file has the words). */
function WLD_sheet(w, h) {
  const S = { w, h, cells: new Array(w * h).fill(1), tags: new Array(w * h).fill(null), rooms: [], plan: {} }, at = (x, y) => (x >= 1 && y >= 1 && x < w - 1 && y < h - 1 ? Math.floor(y) * w + Math.floor(x) : -1);
  /** one cell: what it is (0 floor, 1 rock, 2 pillar, 3 low wall) and what lies on it */
  S.put = (x, y, v = 0, t = null) => { const i = at(x, y); if (i >= 0) { S.cells[i] = v; S.tags[i] = t; } };
  S.is = (x, y) => { const i = at(x, y); return i < 0 ? 1 : S.cells[i]; };
  S.box = (x, y, bw, bh, v = 0, t = null) => { for (let j = Math.floor(y); j < y + bh; j++) for (let i = Math.floor(x); i < x + bw; i++) S.put(i, j, v, t); };
  /** what lies within r of a point (r may be a function of the angle: WLD_blob) */
  S.round = (cx, cy, r, v = 0, t = null) => { const f = typeof r === 'function', m = f ? 14 : r; for (let j = Math.floor(cy - m); j <= cy + m; j++) for (let i = Math.floor(cx - m); i <= cx + m; i++) { const dx = i + .5 - cx, dy = j + .5 - cy; if (Math.hypot(dx, dy) <= (f ? r(Math.atan2(dy, dx)) : r)) S.put(i, j, v, t); } };
  /** a passage wd wide between two points, straight, through rock alone */
  S.way = (a, b, wd = 3, t = null) => { const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) * 3) || 1; for (let i = 0; i <= n; i++) { const x = Math.floor(lerp(a[0], b[0], i / n) - wd / 2 + .5), y = Math.floor(lerp(a[1], b[1], i / n) - wd / 2 + .5); for (let j = 0; j < wd; j++) for (let k = 0; k < wd; k++) if (S.is(x + k, y + j) === 1) S.put(x + k, y + j, 0, t); } };
  /** an open space that packs, lights and mechanics may use: a rectangle all of it floor */
  S.room = (x, y, bw, bh, o) => { const r = Object.assign({ x, y, w: bw, h: bh, cx: x + bw / 2, cy: y + bh / 2 }, o); S.rooms.push(r); return r; };
  /** the same, as large as fits round a point; null where that is less than three cells or lies over another */
  S.fits = (x, y, max = 13, o) => { const r = WLD_rect(S.cells.map((c, i) => (S.tags[i] === 'gear' ? 1 : c)), S.tags, w, h, Math.floor(x), Math.floor(y), max); return r && r.w >= 3 && r.h >= 3 && !S.rooms.some(q => r.x < q.x + q.w && r.x + r.w > q.x && r.y < q.y + q.h && r.y + r.h > q.y) ? S.room(r.x, r.y, r.w, r.h, o) : null; };
  return S;
}
/** a sheet turned k & 3 quarters round, mirrored first where k & 4: what buildLevel takes. In its plan and on its rooms at, from, to, station: a point (cells); dir, mouth: a way; lit, cells: a list of points; turn: which way something goes round */
function WLD_turned(S, k) {
  const flip = !!(k & 4), n = k & 3, dim = q => (q & 1 ? [S.h, S.w] : [S.w, S.h]), [w, h] = dim(n);
  const pt = ([x, y]) => { if (flip) x = S.w - x; for (let i = 0; i < n; i++) [x, y] = [dim(i)[1] - y, x]; return [x, y]; }, way = ([x, y]) => { if (flip) x = -x; for (let i = 0; i < n; i++) [x, y] = [-y, x]; return [x + 0, y + 0]; };
  const cells = new Array(w * h), tags = new Array(w * h); for (let y = 0; y < S.h; y++) for (let x = 0; x < S.w; x++) { const [a, b] = pt([x + .5, y + .5]), i = Math.floor(b) * w + Math.floor(a); cells[i] = S.cells[y * S.w + x]; tags[i] = S.tags[y * S.w + x]; }
  const known = { at: pt, from: pt, to: pt, station: pt, dir: way, mouth: way, lit: l => l.map(pt), cells: l => l.map(pt), turn: v => (flip ? -v : v) };
  const all = o => { if (Array.isArray(o)) return o.map(all); if (!o || typeof o !== 'object') return o; const q = {}; for (const key in o) q[key] = known[key] && o[key] ? known[key](o[key]) : all(o[key]); return q; };
  const room = r => { const a = pt([r.x, r.y]), b = pt([r.x + r.w, r.y + r.h]), x = Math.min(a[0], b[0]), y = Math.min(a[1], b[1]), bw = Math.abs(a[0] - b[0]), bh = Math.abs(a[1] - b[1]); const q = Object.assign(all(r), { x, y, w: bw, h: bh, cx: x + bw / 2, cy: y + bh / 2 }); if (r.ir) [q.ix, q.iy] = pt([r.ix, r.iy]); return q; };
  const rooms = S.rooms.map(room), cell = p => pt(p).map(Math.floor); if (S.rooms.extra) rooms.extra = S.rooms.extra.map(room);
  return { w, h, cells, tags, rooms, plan: all(S.plan), start: cell(S.start), exit: cell(S.exit), exitRoom: rooms[S.rooms.indexOf(S.exitRoom)] };
}

/* ---------- GALLERIES: four long halls that meet round a well, and the winds in them ----------
 * The halls stand aslant to one another (each passes the well on its own side), so what blows down them goes round it as water does round a drain. The wind of the first carries him from where he lands to the
 * well; that of the one the waystone lies in begins behind the well and blows him out to it; the other two blow in, against whoever goes up them to what lies at their ends, and bring him back. Out of the
 * wind: the aisles behind the pillars, niches in the walls, and a chamber between each two halls that joins them. */
def('layouts', 'galleries', { name: 'Galleries' /* not words: a layout's name is never shown */, gen(R, o) {
  const C = 33, S = WLD_sheet(66, 66), hall = R.range(7.2, 7.9), well = 3.2, last = R.int(1, 3), end = [0, 1, 2, 3].map(() => R.int(27, 29)), main = k => k === 0 || k === last, mid = [];
  // hall k's own measure: u outward from the well, v across, its wind along v = 4; a quarter turn takes one to the next
  const turned = (k, x, y) => { for (let i = 0; i < k; i++) [x, y] = [-y, x]; return [x + 0, y + 0]; }, pt = (k, u, v) => { const [x, y] = turned(k, -u, -v); return [C + x, C + y]; };
  const box = (k, u, v, du, dv, val) => { const a = pt(k, u, v), b = pt(k, u + du, v + dv); S.box(Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1]), val); }, room = (k, u, v, du, dv, q) => { const a = pt(k, u, v), b = pt(k, u + du, v + dv); return S.room(Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1]), q); };
  S.round(C, C, hall);
  for (let k = 0; k < 4; k++) {
    const e = end[k], v0 = main(k) ? 0 : 1, wide = main(k) ? 8 : 6; box(k, 0, v0, e, wide);
    for (const [u, v] of [[R.int(9, 11), v0 - 2], [R.int(17, 18), v0 + wide], [R.int(22, 23), v0 - 2]]) if (R.chance(.8)) box(k, u, v, 3, 2);
    if (main(k)) { box(k, e - 9, 4, 9, 10); for (let u = 9; u < e - 9; u += 4) for (const v of [2, 5]) box(k, u, v, 1, 1, 2); } else box(k, e - 7, -1, 7, 11);   // (a colonnade: the wind between its pillars, an aisle behind either row)
  }
  S.start = pt(0, end[0] - 4.5, 10); S.exit = pt(last, end[last] - 4.5, 10); room(0, end[0] - 9, 6, 9, 8, { kind: 'chamber' });
  // between each two halls a chamber with a door to either; between his and the waystone's with one door alone, or nobody would go by the well
  for (let k = 0; k < 4; k++) {
    const next = (k + 1) & 3, short = (k === 0 && next === last) || (k === last && next === 0), u = R.int(4, 5), du = R.int(8, 9), dv = R.int(8, 9), v = R.int(11, 12), door = u + R.int(1, du - 4), posts = R.chance(.5); if (short && R.chance(.3)) continue;
    box(k, u, v, du, dv); mid.push([k, u, v, du, dv]); if (!short || k !== 0) box(k, door, 6, 3, 6); if (!short || k === 0) box(k, -1, v + 3, u + 2, 3);
    if (posts) for (const [a, b] of [[2, 2], [du - 3, dv - 3]]) box(k, u + a, v + b, 1, 1, 2);
  }
  S.round(C, C, well, 0, 'pit'); let heart = null;
  for (let k = 0; k < 4; k++) heart = S.fits(C + Math.cos(k * Math.PI / 2) * (well + hall) / 2, C + Math.sin(k * Math.PI / 2) * (well + hall) / 2, 6, { kind: 'ring', lit: [], thick: .6 }) || heart;
  if (heart) { heart.hole = { x: C * T16, y: C * T16, r: well * T16 }; heart.lit = [0, 1, 2, 3].map(k => pt(k, hall - 1, 0)); }   // (what glows in the well: 51-themes.js; its lights out of every wind)
  for (const q of mid) room(...q, { kind: 'chamber' });
  for (let k = 0; k < 4; k++) { const e = end[k], m = main(k); room(k, 8, m ? 0 : 1, e - (m ? 17 : 15), m ? 8 : 6, { kind: 'gallery', whole: true, thick: .7, lit: m ? [pt(k, 11, 7.1), pt(k, 15, .9)] : [pt(k, 12, 1.9)] }); if (!m) room(k, e - 7, -1, 7, 11, { kind: 'chamber', whole: true, lit: [pt(k, e - 1.2, -.1), pt(k, e - 1.2, 9)] }); }
  S.exitRoom = room(last, end[last] - 9, 6, 9, 8, { kind: 'chamber', whole: true });
  // (late: by how much of a gust it comes after the first: the wind that takes him on to the waystone rises as the one that brought him to the well has set him down)
  S.plan.lanes = [{ at: pt(last, -hall, 4), dir: turned(last, -1, 0), len: 40, late: .4 }, { at: pt(0, end[0], 4), dir: turned(0, 1, 0), len: 40, late: 0 }].concat([1, 2, 3].filter(k => k !== last).map((k, i) => ({ at: pt(k, end[k], 4), dir: turned(k, 1, 0), len: end[k] - 7, late: .62 + i * .2 })));
  S.plan.eddy = { at: [C, C], r: well, turn: -1 }; S.plan.calm = 12;
  return WLD_turned(S, R.int(0, 7));
} });

/* ---------- LINE: one track of rails through every room ----------
 * A ring of track: the landing is a station on one side of it, the waystone lies on the other, so it leads there either way round. A second track cuts across the middle through a great cavern, with a turntable
 * where it meets the ring, and two spurs run off to vaults, the end of the line in the middle of the floor. On foot there is a door more: from the station into the cavern. */
def('layouts', 'line', { name: 'Line' /* not words */, gen(R, o) {
  const S = WLD_sheet(58, 58), x0 = R.int(10, 11), x1 = R.int(46, 47), m = R.int(28, 29), low = [R.chance(.5), R.chance(.5)], deep = [R.int(16, 17), R.int(41, 42)], out = [R.int(10, 11), R.int(47, 48)], c = R.int(28, 30), T = S.plan.rails = [];
  // the two long sides: each in two halves, one of them drawn in toward the middle, where a vault has room behind it
  const side = [0, 1].map(k => { const a = low[k] ? deep[k] : out[k], b = low[k] ? out[k] : deep[k], step = m + (low[k] ? -1 : 1) * R.int(4, 6); return { a, b, step, y: x => (x < step ? a : b), in: low[k] ? -1 : 1 }; });
  const rail = (ax, ay, bx, by, ring = false) => { S.way([ax + .5, ay + .5], [bx + .5, by + .5], 3); T.push({ from: [ax + .5, ay + .5], to: [bx + .5, by + .5], ring }); };
  for (const q of side) { rail(x0, q.a, q.step, q.a, true); rail(q.step, q.a, q.step, q.b, true); rail(q.step, q.b, x1, q.b, true); } rail(x0, side[0].a, x0, side[1].a, true); rail(x1, side[0].b, x1, side[1].b, true); rail(m, side[0].y(m), m, side[1].y(m));
  // the station, the waystone's room, the cavern
  S.box(x0 - 2, c - 5, 11, 10); S.start = [x0 + 6, c]; S.room(x0 + 2, c - 5, 7, 10, { kind: 'chamber' }); const st = c + R.pick([-2, 2]); S.plan.station = [x0 + .5, st + .5]; S.box(x0 + 2, st - 2, 2, 5, 0, 'boards'); S.plan.posts = [-2, 2].map(d => ({ at: [x0 + 3.6, st + .5 + d * 1.35] }));   // (its platform, a lamp at either end)
  const cw = R.int(12, 13), ch = R.int(10, 12), cy = 29, e = R.int(27, 31); S.box(m - (cw >> 1), cy - (ch >> 1), cw, ch); for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const X = a ? m - (cw >> 1) + cw - 1 : m - (cw >> 1), Y = b ? cy - (ch >> 1) + ch - 1 : cy - (ch >> 1); S.put(X, Y, 1); S.put(X + (a ? -2 : 2), Y + (b ? -2 : 2), 2); }
  S.way([x0 + 8, c], [m - (cw >> 1) + 1, c], 3);
  // a chamber on each half of either long side, and the vaults in the notches
  const put = [], halves = side.flatMap((q, k) => [[Math.round((x0 + Math.min(q.step, m)) / 2) + R.int(0, 1), q.a, k], [Math.round((Math.max(q.step, m) + x1) / 2) - R.int(0, 1), q.b, k]]);
  for (const [x, y, k] of halves) { const w = R.int(9, 11), h = R.int(8, 9), X = x - (w >> 1), Y = y - (h >> 1) + R.int(0, 1) - (k ? 1 : 0); S.box(X, Y, w, h); put.push([X, Y, w, h]); if (R.chance(.4)) for (const s of [2, w - 3]) S.put(X + s, k ? Y + h - 2 : Y + 1, 2); }
  side.forEach((q, k) => { const x = q.in > 0 ? Math.round((q.step + x1) / 2) + R.int(1, 3) : Math.round((q.step + x0) / 2) - R.int(1, 3), y = q.in > 0 ? q.b : q.a, far = k ? S.h - 7 : 6, w = R.int(7, 8), X = x - (w >> 1), Y = far - 3; rail(x, y, x, far + (k ? -1 : 1)); S.box(X, Y, w, 7); S.room(X, Y, w, 7, { kind: 'vault' }); });
  for (const { from: [ax, ay], to: [bx, by] } of T) { const n = Math.max(Math.abs(bx - ax), Math.abs(by - ay)); for (let k = 0; k <= n; k++) { const x = lerp(ax, bx, n ? k / n : 0), y = lerp(ay, by, n ? k / n : 0); if (S.is(x, y) > 1) S.put(x, y); } }   // (no pillar stands on the line)
  S.room(m - (cw >> 1) + 1, cy - (ch >> 1) + 1, cw - 2, ch - 2, { kind: 'cavern' }); for (const q of put) S.room(...q, { kind: 'chamber' });
  S.box(x1 - 8, e - 5, 11, 10); S.exit = [x1 - 5, e]; S.exitRoom = S.room(x1 - 8, e - 5, 7, 10, { kind: 'chamber' }); S.plan.calm = 12;
  return WLD_turned(S, R.int(0, 7));
} });

/* ---------- WORKS: a train of great gears let into the floor ----------
 * Three of them, tooth in tooth, so each goes round the other way to its neighbour, and whoever stands on one is carried (WLD_wheel, below). The straight way leads over all three, and round the axles that the first and the last turn on: by the side that comes
 * toward him he is held back, by the other he is flung on, and where one gear lets him go the next one's good side begins: an S through the whole works. The one in the middle has no axle: a floor to fight on that turns under everybody. A ring of still floor lies round each, and off it the dials:
 * round rooms, each a well of stilled time where the depth has them. Nobody stands on the first gear: there he feels what such a floor does before anybody fights him on one. */
def('layouts', 'works', { name: 'Works' /* not words */, gen(R, o) {
  const S = WLD_sheet(64, 58), G = S.plan.gears = [], teeth = R.int(30, 34), r0 = R.range(6.7, 7.4), cx = 32, cy = 29, K = 2.2, clear = (x, y, r, but) => x - r > 1.5 && y - r > 1.5 && x + r < S.w - 1.5 && y + r < S.h - 1.5 && !S.put.taken.some(q => q !== but && Math.hypot(q[0] - x, q[1] - y) < q[2] + r + 1.2); S.put.taken = [];
  const gear = (x, y, n, turn) => { const r = r0 * n / teeth, g = { at: [x, y], r, n, turn }; G.push(g); S.put.taken.push([x, y, r + K]); return g; }, dial = (x, y, r, o1) => { S.put.taken.push([x, y, r]); S.round(x, y, r); return [x, y, r, o1]; };
  const hub = gear(cx, cy, teeth, 1), dials = []; let first = null, end = null;
  for (const s of [-1, 1]) { const n = R.int(Math.round(teeth * .72), Math.round(teeth * .82)), r = r0 * n / teeth, a = (s < 0 ? Math.PI : 0) + R.range(-.42, .42), g = gear(cx + Math.cos(a) * (r0 + r), cy + Math.sin(a) * (r0 + r), n, -1); g.way = a; if (s < 0) first = g; else end = g; }
  for (const g of G) S.round(g.at[0], g.at[1], g.r + K);
  // the landing and the waystone each in a dial of its own beyond the first gear and the last
  const beyond = (g, r) => { for (let k = 0; k < 40; k++) { const a = g.way + (k ? R.range(-1.2, 1.2) : R.range(-.4, .4)), d = g.r + K + r - .4, x = g.at[0] + Math.cos(a) * d, y = g.at[1] + Math.sin(a) * d; if (clear(x, y, r, S.put.taken[G.indexOf(g)])) return [x, y, r, a, g]; } return null; };
  const A = beyond(first, 4.1) || [first.at[0], first.at[1] - 3, 3, 0, first], Z = beyond(end, 4.8) || [end.at[0], end.at[1] + 3, 3, 0, end];
  for (const [x, y, r] of [A, Z]) { S.put.taken.push([x, y, r]); S.round(x, y, r); }
  S.start = [A[0], A[1]]; S.exit = [Z[0], Z[1]]; S.fits(A[0], A[1], 9, { kind: 'dial' });
  // the others off the rings, a short passage to each
  for (const [g, want] of [[hub, 2], [first, 1], [end, 1], [hub, 3], [first, 2]]) for (let k = 0, n = dials.filter(q => q[3] === g).length; k < 60 && n < want && dials.length < 5; k++) {
    const r = R.range(3.9, 4.7), a = R() * TAU, d = g.r + K + r + R.range(.8, 2.4), x = g.at[0] + Math.cos(a) * d, y = g.at[1] + Math.sin(a) * d; if (!clear(x, y, r, null)) continue; n++; dials.push([x, y, r, g]); S.put.taken.push([x, y, r]); S.round(x, y, r); S.way([x, y], [g.at[0] + Math.cos(a) * (g.r + 1), g.at[1] + Math.sin(a) * (g.r + 1)], 3);
  }
  // niches in the rings' walls, for what must stand still
  for (const g of G) for (let k = 0, n = 0; k < 24 && n < (g === hub ? 3 : 2); k++) { const a = Math.floor(R() * 4) * Math.PI / 2 + R.range(-.5, .5), x = Math.round(g.at[0] + Math.cos(a) * (g.r + K + 1.2)) - 2, y = Math.round(g.at[1] + Math.sin(a) * (g.r + K + 1.2)) - 2; let rock = 0; for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) if (S.is(x + i, y + j) === 1) rock++; if (rock < 7 || rock > 13 || x < 2 || y < 2 || x > S.w - 6 || y > S.h - 6) continue; n++; S.box(x, y, 4, 4); }
  for (const g of G) S.round(g.at[0], g.at[1], g.r - .35, 0, 'gear');
  for (const [x, y] of dials) S.fits(x, y, 9, { kind: 'dial' }); for (const g of G) for (const a of [.785, 2.356, 3.927, 5.498]) S.fits(g.at[0] + Math.cos(a) * (g.r + 1.7), g.at[1] + Math.sin(a) * (g.r + 1.7), 6, { kind: 'ring', thick: 0 });
  S.exitRoom = S.fits(Z[0], Z[1], 10, { kind: 'dial' }) || S.rooms[S.rooms.length - 1]; S.plan.wells = [{ at: hub.at, r: 3.6 }].concat(dials.map(([x, y, r]) => ({ at: [x, y], r })));
  S.plan.lanes = [{ at: [cx - r0 - K, cy - 3], dir: [1, 0], len: 30, late: .3 }, { at: [first.at[0] + 2.6, first.at[1] - first.r - K], dir: [0, 1], len: 20, late: 0 }, { at: [end.at[0] - 2.6, end.at[1] + end.r + K], dir: [0, -1], len: 20, late: .6 }];   // (where the winds blow in the works: one over each gear)
  S.plan.packs = [[hub, 5], [end, 3]].flatMap(([g, n]) => Array.from({ length: n }, (_, k) => { const a = g.at[0] + k * TAU / n; return { at: [g.at[0] + Math.cos(a) * g.r * .6, g.at[1] + Math.sin(a) * g.r * .6] }; })); S.plan.calm = 12;
  return WLD_turned(S, R.int(0, 7));
} });

/* ---------- NAVE: one long hall, thicker and thicker with foes toward the altar ----------
 * Doors in the west, three or four bays between two rows of pillars, a crossing with an arm to either side, the choir, and in the apse behind it the waystone: a straight run for a streak, seen from the door. The first
 * bay is empty, a run-up. Beside it the aisles, for whoever would go round the thick of it, and off them chapels behind low screens, with what is worth a streak or not. Lamps stand by the pillars two and two all the
 * way to the altar: they flare up before him with every kill of a run, and the organ at the end burns with the thirteenth (52a-shapes.js). */
def('layouts', 'nave', { name: 'Nave' /* not words */, gen(R, o) {
  const n = R.int(3, 4), S = WLD_sheet(n > 3 ? 68 : 62, 48), y = 24, bay = 8, x0 = n > 3 ? 9 : 11, xc = x0 + n * bay, arm = R.int(8, 9), xe = xc + 9, L = R.int(7, 8), nave = [];   // (the sheet ends behind the organ, and not before it)
  S.box(x0 - 7, y - 5, 7, 10); S.start = [x0 - 4, y]; S.room(x0 - 7, y - 5, 7, 10, { kind: 'chamber' });
  S.box(x0, y - 8, n * bay, 16); for (const s of [-1, 1]) for (let x = x0 + 1; x < xc; x += 4) S.box(x, s < 0 ? y - 5 : y + 4, 1, 1, 2);   // (nave and aisles, and the pillars between them)
  for (const v of [-5, 4]) S.box(x0 - 1, y + v - (v < 0 ? 2 : 0), 1, 3);   // (the doors into the aisles)
  S.box(xc, y - 8 - arm, 9, 16 + 2 * arm); S.box(xe, y - 5, L, 10); S.round(xe + L, y, 5);   // (the crossing and its arms; the choir; the apse)
  for (const s of [-1, 1]) for (const x of [xc - 1, xe]) S.box(x, s < 0 ? y - 5 : y + 4, 1, 1, 2); for (const s of [-1, 1]) S.put(xe + 3, s < 0 ? y - 5 : y + 4, 2); S.box(xe + L + 4, y - 2, 1, 4, 3); S.plan.organ = { at: [xe + L + 4.4, y], dir: [-1, 0] }; S.plan.rose = { at: [xc + 4.5, y], dir: [1, 0] };
  // the chapels: behind a screen of low wall with an arch in it
  const side = []; for (const s of [-1, 1]) for (let k = 0; k < n; k++) { if (R.chance(.18)) continue; const w = 6, d = R.int(5, 6), X = x0 + k * bay + 1, Y = s < 0 ? y - 9 - d : y + 9; S.box(X, Y, w, d); const g = R.int(1, 3), Ys = s < 0 ? y - 9 : y + 8; for (let i = 0; i < w; i++) S.put(X + i, Ys, i >= g && i < g + 2 ? 0 : 3); side.push([X, Y, w, d]); }
  for (let k = 0; k < n; k++) nave.push(S.room(x0 + k * bay, y - 4, bay, 8, { kind: 'bay', whole: true, thick: k && .7 + k * .45 }));
  nave.push(S.room(xc, y - 5, 9, 10, { kind: 'crossing', whole: true, thick: 1.8 }));
  for (const s of [-1, 1]) S.room(xc, s < 0 ? y - 8 - arm : y + 8, 9, arm, { kind: 'arm' }); side.forEach((q, i) => S.room(...q, { kind: 'chapel', thick: i % 3 === 1 ? 0 : 1 }));
  S.exit = [xe + L + 2, y]; S.exitRoom = S.room(xe, y - 4, L + 2, 8, { kind: 'choir', whole: true, thick: 1.7 });
  // lights by the pillars, two and two, all the way to the altar; the cloth down the middle; the altars that keep a streak alive stand on it, a bay and a half apart
  for (const r of nave.concat(S.exitRoom)) r.lit = r === S.exitRoom ? [[r.x + 1.5, y - 3.4], [r.x + 1.5, y + 3.4], [r.x + L, y - 3.8], [r.x + L, y + 3.8]] : [[r.x + 3.5, y - 3.6], [r.x + 3.5, y + 3.6]];
  S.plan.organ.lit = nave.concat(S.exitRoom).flatMap(r => r.lit); S.plan.calm = 12; for (let x = x0 - 1; x < xe + L; x++) for (const v of [-1, 0]) if (S.is(x, y + v) === 0) S.put(x, y + v, 0, 'runner'); S.plan.altars = [[x0 + bay * (n - 2) + .5, y], [xc + 4.5, y], [xe + 2.5, y]].map(at => ({ at }));
  S.plan.lanes = [{ at: [x0, y - 6], dir: [1, 0], len: 44, late: 0 }, { at: [x0, y + 7], dir: [1, 0], len: 44, late: .5 }];   // (where the winds blow in a nave: down either aisle to the arms of the crossing, past the thick of it)
  return WLD_turned(S, R.pick([2, 3, 4, 5]));   // (of the eight ways the four that have the altar up the screen: seen from the door, and nothing before it)
} });

/* ---------- LOCKS: chambers in a line, a canal between each two ----------
 * Three canals lie across the way, wall to wall. One of the first two has no bridge: he swims it, or lets it out first (the sluice: 48a-hands-a.js), and saves some thirty steps, or he goes round it by the walk: a passage from
 * the first chamber under the second and up into the third, a lamp every ten cells, a hall half way where somebody waits, and at its last bend what somebody hid there. The other two have their bridges, now at one end and now
 * at the other: dry-shod from side to side, or straight on through the water. What a chamber has behind it is a store of its own. */
def('layouts', 'locks', { name: 'Locks' /* not words */, gen(R, o) {
  const S = WLD_sheet(62, 48), wide = [9, R.int(9, 11), R.int(9, 11), 10], x = [4], Y = [], B = S.plan.basins = [], first = R.chance(.5) ? 1 : 0; let y = 22; const rooms = [];   // (first: the canal without a bridge)
  for (let k = 0; k < 4; k++) { const h = k === 0 ? 11 : R.int(12, 14); y = clamp(y + (k ? R.int(-2, 2) : 0), 15 + (h >> 1) - 3, 30 - (h >> 1)); Y.push([y - (h >> 1), h]); if (k) x.push(x[k - 1] + wide[k - 1] + 3); S.box(x[k], Y[k][0], wide[k], h); }
  for (let k = 0; k < 3; k++) {   // canal k: three cells wide, from over the higher chamber's wall to under the lower one's
    const X = x[k] + wide[k], a = Math.min(Y[k][0], Y[k + 1][0]) - 2, b = Math.max(Y[k][0] + Y[k][1], Y[k + 1][0] + Y[k + 1][1]) + 1, lo = Math.max(Y[k][0], Y[k + 1][0]), hi = Math.min(Y[k][0] + Y[k][1], Y[k + 1][0] + Y[k + 1][1]) - 1, up = (k + first) & 1, at = up ? lo + 1 : hi - 2, cells = [];
    for (let j = a; j <= b; j++) for (let i = 0; i < 3; i++) { const on = k !== first && j >= at && j < at + 2; S.put(X + i, j, 0, on ? 'bridge' : 'deep'); if (!on) cells.push([X + i + .5, j + .5]); }
    if (k !== first) for (const i of [-1, 3]) for (const j of [at - 1, at + 2]) if (S.is(X + i, j) === 0) S.put(X + i, j, 3);   // (a parapet at the bridge's corners)
    B.push({ cells, from: [X + 1.5, a], to: [X + 1.5, b + 1] });
  }
  S.start = [x[0] + 4, Y[0][0] + (Y[0][1] >> 1)]; S.room(x[0], Y[0][0], wide[0], Y[0][1], { kind: 'chamber' }); S.exit = [x[3] + 5, Y[3][0] + (Y[3][1] >> 1)];
  { const lo = Math.max(...Y.map(q => q[0])) + 1, hi = Math.min(...Y.map(q => q[0] + q[1])) - 1, far = q => Math.min(Math.abs(q - S.start[1]), Math.abs(q - S.exit[1])); let at = lo + 1; for (let q = lo + 1; q < hi; q++) if (far(q) > far(at)) at = q; S.plan.lanes = [{ at: [x[0], at], dir: [1, 0], len: 60, late: 0 }]; }   // (where the wind blows through the locks: straight over all three canals)
  // stores behind the chambers, and the walk under the south wall
  const pass = 40; for (const [k, up] of [[1, 1], [2, R.chance(.5) ? 1 : 0], [3, 1], [0, 1], [2, 0]]) { const w = R.int(7, 8), h = R.int(6, 7), X = x[k] + R.int(0, Math.max(0, wide[k] - w)), T0 = Y[k][0], Yr = up ? T0 - h - 2 : T0 + Y[k][1] + 2; if (Yr < 2 || Yr + h > S.h - 2 || rooms.some(q => X < q[0] + q[2] + 1 && X + w + 1 > q[0] && Yr < q[1] + q[3] + 1 && Yr + h + 1 > q[1]) || R.chance(.15)) continue; S.box(X, Yr, w, h); S.box(X + 2, up ? Yr + h : Yr - 2, 3, 2); rooms.push([X, Yr, w, h]); }
  const a = x[0] + 3, b = x[2] + 4, ya = Y[0][0] + Y[0][1], yb = Y[2][0] + Y[2][1], h0 = Math.round((a + b) / 2) - 3; S.way([a, ya - 1], [a, pass], 3); S.way([a, pass], [b, pass], 3); S.way([b, pass], [b, yb - 1], 3);
  for (const [X, w] of [[a - 4, 6], [h0, 8], [b - 1, 6]]) S.box(X, pass - 1, w, 6); for (const k of [2, 5]) S.put(h0 + k, pass + 2, 2); S.plan.packs = [{ at: [h0 + 4, pass + 3], few: true }];   // (its bends have a corner off the way each, its hall two pillars between the walk and whoever is there)
  const space = (X, w, q) => Object.assign({ x: X, y: pass - 1, w, h: 6, cx: X + w / 2, cy: pass + 2, kind: 'walk' }, q); S.rooms.extra = [space(a - 4, 6, { lit: [[a - .6, ya + 3.4], [a - 3.5, pass + 4.5]] }), space(h0, 8, { lit: [[h0 + .5, pass + 4.5], [h0 + 7.5, pass + 4.5]] }), space(b - 1, 6, { kind: 'pocket', holds: 'hoard', ix: b + 2.6, iy: pass + 2.6, ir: 2.6, mouth: [-Math.SQRT1_2, -Math.SQRT1_2] })];
  for (const k of [1, 2]) S.room(x[k], Y[k][0], wide[k], Y[k][1], { kind: 'chamber' }); for (const q of rooms) S.room(...q, { kind: 'vault' }); S.exitRoom = S.room(x[3], Y[3][0], wide[3], Y[3][1], { kind: 'chamber' }); S.plan.calm = 12;
  return WLD_turned(S, R.int(0, 7));
} });
