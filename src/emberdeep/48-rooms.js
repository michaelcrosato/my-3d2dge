/* =============================================================================
 * ROOMS MADE BY HAND: what a depth keeps behind its walls (docs/HANDOFF-HANDS.md, B3; DESIGN.md, Hands: rooms and arts)
 *
 * 1. A ROOM is rows of letters, solid rock in the level until its wall gives, and then cut into it:
 *      def('rooms', 'first_vault', { rows: [' ..... ', ...], put: { T: (L0, x, y, q) => [...] } })
 *    rows     as it lies behind a wall to the north of whoever stands before it: the first is the furthest in, the last the wall itself with its mouth (M: the cells that fall). A room behind a wall
 *             to the west is the same turned (side: 'W'). A blank is rock left as it is (so: blanks beside the mouth, where its wall goes on), any other letter floor
 *    letters  . floor   c a candle   u an urn (it breaks)   b bones   k a skull   and what the ground itself is (RMS_GROUND): o a pillar   = a low wall   ~ a pit   , shallow water   # a bridge over a pit
 *             and the room's own, in put: a maker, given the spot and q (the room as it stands), that answers with the things and the
 *             props it made. Whatever stands in it is hidden, and nothing strikes it, until the room is open; it is made with the level, though, so that every copy of a shared world numbers it alike
 *    RMS_cut(L0, id, { cx, cy, side: 'N' | 'W', flip, tag }, shut) -> q, or null where there is no rock for it: as the depth is built (from a placer's place). cx, cy: the cell of the wall its first M is; flip: the room
 *             mirrored; tag: the word of its floor (left out: the hall's own). q: { id, cells, mouth, made, wall (the thing below), open }; it is in L0.rooms.extra from then on. shut: q => the thing that shuts it, in place of the cracked wall: a door that waits for a
 *             deed (48d-gates.js GAT_seal), which calls RMS_opens(q) as it gives, and RMS_looks(q, dt) each step. shut null: nothing does; it is dug as the depth is built, and stands open (48c-room-book.js)
 *    RMS_fits(L0, id, at) -> may it stand there: rock under all of it and a cell round it, and open floor before its mouth
 *
 * 2. THE CRACKED WALL (the thing RMS_wall) is what shuts it. There is light behind it, and it comes out through the crack: rays with dust in them, a warm patch on the floor. That is all that says so. It gives to
 *    one keg, one blast, one body thrown at it, a shoulder (the hit's tags: blast, body, charge), or to TUNE.wallBlows blows of any other kind, each of which knocks a stone out and lets more light through: so
 *    nobody stands before one with nothing left to open it with, and whoever tries his blade on it is told that he is right. What aims a body (a kick, a throw: takes) aims for it.
 *    Where kegs lean on it, a blast that reaches it lights them and it stands till the last of them has gone off: it goes in the great burst, not before it, and no smoke is laid over what it opens after that.
 *    Then the stones fly, the room is cut into the rock (changeFloor), its light floods the floor, and the rubble lies at the mouth's sides. BUS 'broke' { what: 'wall' } and 'opened' { what: 'wall' }.
 *    That is seen: while a fire runs toward it from keg to keg, and for a moment after its fall, the picture of whoever is near leans to it (RMS_eye: 90-scenes.js lookFor), less where he has a foe on him.
 *    Only its south and east faces are ever seen, so a room lies to the north or to the west of the one it opens on.
 *
 * On the wire (98-net.js) a wall is how far it has come (hurt) and whether it is open: each copy cuts the floor and throws the stones by itself. Nothing he needs goes behind one: the way to the waystone never
 * leads through, and the bots finish every level without. Private names start with RMS_. No words of a player's.
 * ============================================================================= */
REG.rooms = {};
/** its colours: the light (the floor's, the rays'), its heart, the stones that fly (the theme's own wall, in RMS_stone) */
const RMS_LIGHT = '#ffc46a', RMS_HEART = '#fff3cc';
/** the letters that are the ground itself: what changeFloor (17-hands.js) makes of their cells. (Any other letter: floor) */
const RMS_GROUND = { o: { wall: 2 }, '=': { wall: 3 }, '~': { wall: 0, tag: 'pit' /* not words */ }, ',': { wall: 0, tag: 'water' /* not words */ }, '#': { wall: 0, tag: 'bridge' /* not words */ } }, RMS_ground = c => Object.assign({ cx: c.cx, cy: c.cy, wall: 0 }, c.tag ? { tag: c.tag } : null, RMS_GROUND[c.ch]);   // (c.tag: a floor of the room's own: 48c-room-book.js)
/** the letters every room has, each a maker: (L0, x, y, q) -> what it made */
const RMS_LETTERS = {
  c: (L0, x, y) => [RMS_prop(L0, 'candle', x, y, { size: 1.2 })], b: (L0, x, y) => [RMS_prop(L0, 'bones', x, y, { color: '#d8d0c0', size: 1.1 })], k: (L0, x, y) => [RMS_prop(L0, 'skull', x, y, { color: '#d8d0c0' })],
  u: (L0, x, y, q) => { const p = { name: 'emberdeep:urn-round', shape: 'emberdeep:urn-round', x, y, z: 0, o: { size: 1 }, so: { facing: (x * 7 + y * 3) % TAU, scale: .875, mats: {} } }; L0.props.push(p); return E.SHAPES[p.shape] ? [p, RMS_frail(L0, p, q)] : [p]; }
};
function RMS_prop(L0, name, x, y, o) { const p = { name, x, y, z: 0, o }; L0.props.push(p); return p; }
/** what breaks in it is struck like any other (54-treasure.js), and holds a coin */
function RMS_frail(L0, p) { const t = addThing(L0, TRS_fragile(p, 'coin' /* not words */)); TRS_of(L0).breaks.push(t); return t; }

/* ---------- its place ---------- */
/** the cells of room id with its first M at (cx, cy): [{ cx, cy, ch }], those of the mouth with ch 'M'. side: which wall it lies behind; flip: mirrored */
function RMS_cells(id, { cx, cy, side = 'N', flip = false }) {
  const R0 = REG.rooms[id], rows = !flip ? R0.rows : R0.back || (R0.back = (w => R0.rows.map(q => [...q.padEnd(w)].reverse().join('')))(Math.max(...R0.rows.map(q => q.length)))), last = rows.length - 1, m0 = rows[last].indexOf('M'), out = [];
  rows.forEach((row, j) => { for (let i = 0; i < row.length; i++) { const ch = row[i]; if (ch === ' ') continue; const u = i - m0, v = last - j; out.push(side === 'W' ? { cx: cx - v, cy: cy + u, ch } : { cx: cx + u, cy: cy - v, ch }); } });
  return out;
}
/** the way from the mouth out onto the floor before it */
const RMS_OUT = { N: [0, 1], W: [1, 0] };
/** what a room asks of the map with its mouth at (0, 0), worked out once for each way it is turned: rock, every cell that has to be rock (its own, and one more round its floor), the furthest first; mouth: the cells of that */
function RMS_asks(id, side, flip) {
  const S = REG.rooms[id], K = side + (flip ? 1 : 0), A = S.asks || (S.asks = {}); if (A[K]) return A[K]; const C = RMS_cells(id, { cx: 0, cy: 0, side, flip }), rock = new Map(), put = (x, y) => rock.set(x + ',' + y, [x, y]);
  for (const c of C) if (c.ch === 'M') put(c.cx, c.cy); else for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) put(c.cx + i, c.cy + j);
  return A[K] = { rock: [...rock.values()].sort((a, b) => Math.abs(b[0]) + Math.abs(b[1]) - Math.abs(a[0]) - Math.abs(a[1])), mouth: C.filter(c => c.ch === 'M') };
}
function RMS_fits(L0, id, at) {
  const m = L0.map, w = L0.w, h = L0.h, side = at.side || 'N', { rock, mouth } = RMS_asks(id, side, !!at.flip), [ox, oy] = RMS_OUT[side]; for (const [i, j] of rock) { const x = at.cx + i, y = at.cy + j; if (!(x > 0 && y > 0 && x < w - 1 && y < h - 1) || m.cells[y * w + x] !== 1) return false; }
  return mouth.every(c => m.walkable(at.cx + c.cx + ox, at.cy + c.cy + oy) && m.walkable(at.cx + c.cx + 2 * ox, at.cy + c.cy + 2 * oy));
}
function RMS_cut(L0, id, at, shut = RMS_wall) {
  if (!REG.rooms[id] || !RMS_fits(L0, id, at)) return null; const S = REG.rooms[id], C = RMS_cells(id, at), mouth = C.filter(c => c.ch === 'M'); if (at.tag) for (const c of C) if (c.ch !== 'M') c.tag = at.tag; const xs = C.map(c => c.cx), ys = C.map(c => c.cy), x = Math.min(...xs), y = Math.min(...ys);
  const q = { id, side: at.side || 'N', flip: !!at.flip, cells: C, mouth, made: [], open: false, wall: null, look: 0, eye: 0, x, y, w: Math.max(...xs) - x + 1, h: Math.max(...ys) - y + 1 }; q.cx = q.x + q.w / 2; q.cy = q.y + q.h / 2;
  for (const c of C) { const fn = (S.put && S.put[c.ch]) || RMS_LETTERS[c.ch]; if (fn) q.made.push(...(fn(L0, (c.cx + .5) * T16, (c.cy + .5) * T16, q) || [])); }
  if (!shut) { q.open = true; changeFloor(L0, C.map(RMS_ground), { force: true }); return q; }   // (dug: whoever asked for it has the rest)
  for (const o of q.made) { o.RMS_was = [!!o.solid, !!o.hittable]; o.hidden = true; if (o.kind) o.solid = o.hittable = false; }
  q.wall = addThing(L0, shut(q)); (L0.RMS || (L0.RMS = [])).push(q); (L0.rooms.extra || (L0.rooms.extra = [])).push(q); return q;
}
/** room q is cut into the rock, on every copy (each cuts its own: 17-hands.js, 4), and what stood hidden in it is there; the picture of whoever is near leans to it a while */
function RMS_opens(q) {
  if (q.open) return; q.open = true; q.look = RMS_LOOK; HND.told++; try { changeFloor(ED.L, q.cells.map(RMS_ground), { force: true }); } finally { HND.told--; }
  for (const o of q.made) { o.hidden = false; if (o.kind && o.RMS_was) { o.solid = o.RMS_was[0]; o.hittable = o.RMS_was[1]; } }
}
/** each step of what shuts it: the picture leans to it while a fire comes (led), and a moment after it has given, and back */
function RMS_looks(q, dt, led) { q.look = !q.open && led ? RMS_LOOK : Math.max(0, q.look - dt); q.eye = approach(q.eye, q.look > 0 ? 1 : 0, dt * (q.look > 0 ? 5 : 2.2)); }

/* ---------- the cracked wall ---------- */
/** the crack in the wall before room q: a thing of the level, on the floor at its foot */
function RMS_wall(q) {
  const [ox, oy] = RMS_OUT[q.side], M = q.mouth, mx = M.reduce((s, c) => s + c.cx + .5, 0) / M.length * T16, my = M.reduce((s, c) => s + c.cy + .5, 0) / M.length * T16, fx = mx + ox * 8, fy = my + oy * 8;
  return { kind: 'RMS_wall' /* not words */, x: fx + ox * 3, y: fy + oy * 3, r: 6 * M.length, top: 34, solid: false, hittable: true, keep: true, takes: 4.5, q, st: 0, hurt: 0, wob: 0, ang: 0, t: 0, due: null, face: [fx, fy], out: [ox, oy], half: M.length * 8, mapColor: '#ffd36a', struckT: -9,
    onHit(hit) { RMS_struck(this, hit); }, update(dt) { RMS_wallStep(this, dt); }, draw(r) { RMS_drawWall(this, r); } };
}
/** the kegs that lean on it, and a keg's own burst (45-mechanics-core.js makeKeg) */
const RMS_leans = t => ED.L.things.filter(k => k.kind === 'keg' && !k.dead && Math.hypot(k.x - t.x, k.y - t.y) < 26), RMS_KEG = 34;
/** does a fuse burn from which the fire will come to it, from keg to keg */
function RMS_led(t) {
  const K = ED.L.things.filter(k => k.kind === 'keg' && !k.dead && Math.hypot(k.x - t.x, k.y - t.y) < 170); if (!K.some(k => k.fuse >= 0)) return false; const on = K.filter(k => Math.hypot(k.x - t.x, k.y - t.y) < RMS_KEG + t.r);
  for (const q of on) { if (q.fuse >= 0) return true; for (const k of K) if (!on.includes(k) && Math.hypot(k.x - q.x, k.y - q.y) < RMS_KEG + (k.r || 5)) on.push(k); } return false;   // (on grows as it is gone through)
}
/** a hit on the crack: what comes in one lump brings it down, any other blow knocks a stone out of it */
function RMS_struck(t, hit) {
  if (t.st || !hit) return; const tags = hit.tags || [], by = heroOf(hit.src) || null, whole = tags.includes('blast') || tags.includes('body') || tags.includes('charge'); MOV.applied = true;
  if (tags.includes('blast')) { const lean = RMS_leans(t); if (lean.length) { t.due = { by }; for (const k of lean) k.onHit(hit); return; } }   // (it falls as the last of them has gone off: RMS_wallStep)
  if (!whole) { if (game.time - t.struckT < .12) return; t.struckT = game.time; const n = Math.max(1, Math.round(TUNE.wallBlows)); t.hurt = Math.min(1, t.hurt + 1 / n); if (t.hurt < 1 - 1e-6) { RMS_chips(t); return; } }
  RMS_fall(t, by, tags.includes('blast') ? 'blast' : whole ? 'self' : 'split' /* not words */);
}
/** a stone out of it, on every copy: chips, grit, a little more light */
function RMS_chips(t) {
  t.wob = 1; const [ox, oy] = t.out, z = 8 + 14 * t.hurt; TRS_quiet(() => { P.sparks(t.face[0] + ox * 2, t.face[1] + oy * 2, z, 5, Math.atan2(oy, ox), { color: '#ffe0a0' }); TRS_pieces(t.face[0] + ox * 4, t.face[1] + oy * 4, z, RMS_stones(3, 4.5), Math.atan2(oy, ox), 45, 3); P.dust(t.x, t.y, 6, 5, { speed: 26 }); });
  sfxAt('hnd_blade_stone', t); sfxAt('hnd_pillar_go', t, { vol: .3, pitch: 1.5 }); shake(1.6); game.freeze(.03);
}
/** n stones of the place's own wall, l long */
function RMS_stones(n, l) { const L0 = ED.L, w = L0 && L0.map && L0.map.types[1], c = (w && w.side) || '#4a4360', T = [E.shade(c, -.35), E.shade(c, .12), E.shade((w && w.top) || c, .2)]; return Array.from({ length: n }, (_, i) => ({ l: l * (.7 + (i % 3) * .3), w: l * (.55 + (i % 2) * .25), c: T, dx: 0 })); }
/** it comes down, by h's doing or nobody's (how: 'blast', 'self', 'split'), on every copy: the floor, the stones, what stood hidden */
function RMS_fall(t, h, how) {
  if (t.st) return; t.st = 1; t.t = 0; t.hittable = false; t.mapColor = null; t.hurt = 1; t.how = how; RMS_opens(t.q);
  RMS_down(t, how); handsEvent('broke', { what: 'wall', of: 'stone', by: h || null, thing: t }); handsEvent('opened', { what: 'wall', how, by: h || null, thing: t });
}
/** the stones fly, and the light comes out over them */
function RMS_down(t, how) {
  const [ox, oy] = t.out, [x, y] = t.face, a = Math.atan2(oy, ox), wide = how === 'blast' ? 1.2 : 1; TRS_cardOff(x, y);
  TRS_quiet(() => {
    for (let k = -1; k <= 1; k++) { const dx = -oy * k * t.half * .6, dy = ox * k * t.half * .6; TRS_pieces(x + dx, y + dy, 6 + 9 * (k + 1), RMS_stones(7, 8), a, 105 * wide, 5); P.dust(x + dx, y + dy, 4, 10, { speed: 75, size: 2 }); P.smoke(x + dx, y + dy, 10, 4, { size: 5, color: '#7a7284', dark: '#3a3444', light: '#c8bccc' }); }
    P.bits(x, y, 14, 22, RMS_stones(1, 1)[0].c); P.ring(x + ox * 10, y + oy * 10, 6, 74, RMS_HEART, .5); P.glints(x, y, 16, 14, RMS_LIGHT, 26);
  });
  sfxAt('hnd_pillar_land', t, { far: 2 }); sfxAt('hnd_burst_clay', t, { pitch: .5 }); sfx('secret', { vol: .5, vary: 0 }); shake(6.5); game.freeze(.07); if (!ED.net && !PTY_quiet('perfect')) slowMo(.4, .3, 'finisher');   // (a heartbeat, as for the last of a pack)
}
/** each step: it falls once the last of the kegs that lent on it has gone; the picture leans to it or back; its tremor dies out, and dust drifts through the light */
function RMS_wallStep(t, dt) {
  const q = t.q; t.t += dt; t.wob = Math.max(0, t.wob - dt * 3.4); RMS_looks(q, dt, !t.st && RMS_led(t)); if (t.due && !t.st && !RMS_leans(t).length) RMS_fall(t, t.due.by, 'blast' /* not words */); if (t.st) return; const [ox, oy] = t.out;
  TRS_quiet(() => { if (Math.random() < dt * (5 + 8 * t.hurt)) { const u = TRS_r(-9, 9), d = TRS_r(4, 26); P.add({ kind: 'ember', x: t.face[0] - oy * u + ox * d, y: t.face[1] + ox * u + oy * d, z: TRS_r(4, 26 - d * .7), vx: ox * 3 + TRS_r(-2, 2), vy: oy * 3 + TRS_r(-2, 2), vz: TRS_r(-3, 2), drag: .2, max: 1.6, color: RMS_HEART }); } });
}
/** how long the picture goes on looking after its fall (s) */
const RMS_LOOK = 1.3;
/** where the picture of hero h leans to, and how far: [x, y, 0 to 1], a wall near him that is about to fall or has just, a little into the room behind it; null: nowhere */
function RMS_eye(h) {
  const Q = ED.L && ED.L.RMS; if (!Q || game.reduceMotion) return null; const q = Q.find(q => q.eye > .01 && Math.hypot(q.wall.x - h.x, q.wall.y - h.y) < 260); if (!q) return null;
  const w = q.wall, u = E.ease.inOutQuad(q.eye); return [w.face[0] - w.out[0] * 14, w.face[1] - w.out[1] * 14, u * (inFight(h) ? .34 : .52)];
}
/* the crack, on the wall's face: [how far along it from its middle, how high], as it runs; and its branches, each seen from so much of hurt on */
const RMS_CRACK = [[-2, 0], [1.5, 4], [-2.5, 9], [2, 14], [-1.5, 19], [3, 24], [.5, 29], [2.5, 33]], RMS_BRANCH = [[0, [[-2.5, 9], [-7, 11], [-9.5, 16], [-14, 17]]], [0, [[2, 14], [7.5, 15], [10, 20], [14.5, 21.5]]], [.15, [[1.5, 4], [7, 6.5], [12, 4.5]]], [.3, [[-1.5, 19], [-7, 22.5], [-8, 28]]], [.5, [[3, 24], [9, 27], [12, 31]]], [.6, [[-7, 11], [-11, 7.5], [-14, 8]]]],
  RMS_HOLE = [[-2.6, 8.4], [.6, 7.4], [2.8, 12.6], [1.6, 16.6], [-1.6, 15.2]];
/** drawn: the crack while it stands, the rubble at the mouth's sides once it is down */
function RMS_drawWall(t, r) {
  const [fx, fy] = t.face, [ox, oy] = t.out, v = r.view; if (!r.visible(fx, fy, 0, 90, 90, 90)) return;
  if (t.st) { RMS_drawOpen(t, r); return; }
  const cut = ED.L.map.isFront(t.q.mouth[0].cx, t.q.mouth[0].cy, v), hi = cut ? 6 : 34, b = Math.sin(game.time * 1.7 + t.x), k = 1 + 1.2 * t.hurt, wob = t.wob ? Math.sin(t.wob * 30) * t.wob * .7 : 0;
  L.add(fx + ox * 24, fy + oy * 24, 8, 50 + 26 * t.hurt + 3 * b, .42 + .45 * t.hurt, { color: RMS_LIGHT });   // (out on the floor, so that the wall round it stays dark. Its strength stands still and its width breathes: a light that goes to and fro between two strengths blinks)
  const at = (u, z, d = 0) => r.w(fx - oy * (u + wob) + ox * (.4 + d), fy + ox * (u + wob) + oy * (.4 + d), z), seen = foeGlowSeen(fx + ox * 4, fy + oy * 4, 8), facing = ox * v.fx + oy * v.fy, tall = clamp(Math.hypot(at(0, 34)[0] - at(0, 0)[0], at(0, 34)[1] - at(0, 0)[1]) / 34 / (v.zoom || 1), .3, 1);
  r.decal(() => { for (const [d, w, a] of [[14, 12, .13], [27, 17, .08]]) r.groundDisc(fx + ox * d * k, fy + oy * d * k, w + .8 * b, RMS_LIGHT, a); }, { emissive: .55 });
  if (facing > .05) r.queue(fx, fy, 0, g => {   // (seen from behind the wall it is no more than the light on the floor)
    const zm = v.zoom || 1, run = (P0, w, c, fat = 0) => { for (let i = 1; i < P0.length; i++) { const [u0, z0] = P0[i - 1], [u1, z1] = P0[i]; if (z0 >= hi) break; const e = z1 > hi ? (hi - z0) / (z1 - z0) : 1, p = at(u0, z0), q = at(lerp(u0, u1, e), lerp(z0, z1, e)); px.line(g, p[0], p[1], q[0], q[1], c, Math.max(1, Math.round((w + fat * Math.sin(Math.PI * clamp((z0 + z1) / 68, 0, 1)) ** 2) * zm))); } }, wide = (tall < .6 ? 1 : 2) + 1.6 * t.hurt;   // (fat: so much wider in its middle)
    px.glow(g, 0); for (const [h, P0] of RMS_BRANCH) if (t.hurt >= h) run(P0, 2, '#120d18'); run(RMS_CRACK, 3, '#120d18', wide);   // (its dark edge: on a pale wall the light alone would be lost)
    px.glow(g, 1); for (const [h, P0] of RMS_BRANCH) if (t.hurt >= h) run(P0, 1, h ? '#c87a30' : '#e0953c'); run(RMS_CRACK, 1, '#f0a848', wide); run(RMS_CRACK, .6, RMS_HEART, wide);
    if (!cut) { px.poly(g, RMS_HOLE.map(([u, z]) => at(u * k, 12 + (z - 12) * (.7 + .3 * k))), RMS_HEART); const p = at(0, 15); r.glowDisc(g, p[0], p[1], (15 + b + 5 * t.hurt) * zm * (.5 + .5 * tall), RMS_LIGHT, .07); r.glowDisc(g, p[0], p[1], (9 + b + 4 * t.hurt) * zm * (.5 + .5 * tall), RMS_LIGHT, .08); }
  }, { emissive: seen, bias: .02 });
  if (!cut && facing > .05) r.queue(fx + ox * 1.5, fy + oy * 1.5, 0, g => {   // the light that falls out of it: rays down to the floor, each a little to one side of the next (behind whoever stands in them)
    const S = [[-1, 11, -15, 27, 5], [0, 14, 3, 37, 6.5], [1.5, 11, 17, 25, 4.5], [1, 24, 9, 31, 3]]; px.glow(g, .8);
    S.forEach(([u, z, u1, d, w], i) => { const br = .075 + .025 * Math.sin(game.time * (.7 + i * .23) + i * 2) + .05 * t.hurt, A0 = at(u - .7 * k, z), B0 = at(u + .7 * k, z + 1.5), C0 = at(u1 + w * k, 0, d * k), D0 = at(u1 - w * k, 0, d * k); px.blend(g, br, 'add', () => px.poly(g, [A0, B0, C0, D0], RMS_LIGHT)); });
  }, { emissive: seen, bias: .01 });
}
/** what is left of it: stones to both sides of the mouth, and for a second the light that comes out over them */
function RMS_drawOpen(t, r) {
  const [fx, fy] = t.face, [ox, oy] = t.out, u = clamp(t.t / 1.1, 0, 1); if (u < 1) L.add(fx + ox * 6, fy + oy * 6, 16, 130 - 50 * u, 1.5 * (1 - u) * (1 - u) + .05, { color: RMS_LIGHT });
  const k = clamp((t.t - .12) * 5, 0, 1); if (k <= 0) return; const w = ED.L.map.types[1], c = (w && w.side) || '#4a4360', mats = { a: E.shade(c, .12) + ' speck amount=.1' /* not words */ };
  for (const [s, a, d, sc, id] of RMS_RUBBLE) r.shape(id, fx - oy * s * (t.half - a) + ox * d, fy + ox * s * (t.half - a) + oy * d, 0, { facing: a + d + s, scale: sc * (t.half > 10 ? 1 : .8), mats });
}
/** the rubble: which side of the mouth, how far in from its edge, how far out, how large, which shape */
const RMS_RUBBLE = [[-1, -2, 5, .34, 'emberdeep:rocks'], [1, -1, 3, .3, 'emberdeep:rocks'], [-1, 5, 13, .5, 'emberdeep:debris'], [1, 3, 14, .55, 'emberdeep:debris'], [1, -3, 13, .19, 'emberdeep:rocks']];

/** a show's autopilot (93-autopilot.js) opens one it comes by, once nothing is near, for twenty seconds at the most: a shot at a keg that leans on it, if it has one to shoot, else its blade on the crack */
def('shows', 'crack', { step(h, I, B, dt) {
  const L0 = ED.L; if (!L0 || !L0.RMS || h.act && !h.act.free) return false; if (B.RMS_L !== L0) { B.RMS_L = L0; B.RMS_left = 20; } if (!(B.RMS_left > 0)) return false;
  const q = L0.RMS.find(q => !q.open && q.wall.kind === 'RMS_wall' && Math.hypot(q.wall.x - h.x, q.wall.y - h.y) < 170); if (!q || ED.foes.some(m => m.alive && !m.dormant && Math.hypot(m.x - h.x, m.y - h.y) < 95 && L0.map.los(h.x, h.y, m.x, m.y))) return false;
  const w = q.wall, S = REG.skills[h.slots[1]], shot = !!S && (S.tags || []).includes('proj') && h.ember >= skillCost(h, S) && !(h.cds[h.slots[1]] > 0), k = shot ? L0.things.find(t => t.kind === 'keg' && !t.dead && Math.hypot(t.x - w.x, t.y - w.y) < 26) : null, to = k || w, d = Math.hypot(to.x - h.x, to.y - h.y), see = L0.map.los(h.x, h.y, w.x + w.out[0] * 6, w.y + w.out[1] * 6);
  B.RMS_left -= dt; B.stuck = 0; B.lx = h.x; B.ly = h.y; I.aimAt = [to.x, to.y]; if (k && see && d > 46 && d < 110) { I.worldMove = [0, 0]; if (Math.random() < dt * 4) I.press('s1'); return true; } if (!k && d < 20) { I.worldMove = [0, 0]; I.press('s0'); return true; }
  if (!B.RMS_F || B.RMS_F.map !== L0.map) { B.RMS_F = new E.FlowField(L0.map); B.RMS_k = null; } if (B.RMS_k !== w) { B.RMS_k = w; B.RMS_F.update(w.x + w.out[0] * 10, w.y + w.out[1] * 10); } const go = k && see && d <= 46 ? [w.out[0], w.out[1]] : B.RMS_F.dir(h.x, h.y, w.x + w.out[0] * 10, w.y + w.out[1] * 10); if (!go[0] && !go[1]) return false; I.worldMove = go; return true;
} });

/* ---------- for a shared world (17-hands.js, 5) ---------- */
netFile({ things: { RMS_wall: { read: t => [t.st, Math.round(t.hurt * 100) / 100, t.how || 0], put(t, r) { if (r[0] && !t.st) RMS_fall(t, null, ['blast', 'self', 'split'].includes(r[2]) ? r[2] : 'blast'); else if (!t.st && r[1] > t.hurt + .001) { t.hurt = clamp(+r[1] || 0, 0, .99); RMS_chips(t); } } } } });
/* a handle for tests and tools (window.__ed is set up by 99-start.js) */
window.__edRooms = { REG: REG.rooms, cut: RMS_cut, fits: RMS_fits, cells: RMS_cells, struck: RMS_struck, fall: RMS_fall, leans: RMS_leans, led: RMS_led, eye: RMS_eye, opens: RMS_opens, LETTERS: RMS_LETTERS, GROUND: RMS_GROUND };
