/* =============================================================================
 * WHERE THE ARTS LIE (docs/HANDOFF-HANDS.md, A6g; DESIGN.md, Hands: rooms and arts)
 * An art nobody can find is none (what one is: 28a-arts.js). Each lies in one depth, off the way, in a light that is seen from afar, with somebody who keeps it; the skills panel says where (art.lies.*), and it is so. Whoever has read it finds a chest there instead (ART_lies).
 *
 * 1. ART_LIES: art -> { depth, lay | falls }
 *      charge      1  behind the cracked wall of the depth that opens the game: that is laid by hand (59-opening.js), and once
 *      guard       3  out over the chasm: a neck of rock leads to it from the rim, and the light stands on the block at its end. A bone thrower keeps it, and two more look on from across the dark, as far as they throw: the first bone after he has read it is
 *                     the one he sends back
 *      batter      5  where the Cinder King falls: his last embers gather there (LIE_gathers), and it lies in them
 *      shieldride  6  in a chamber at the end of a long run of ice (LIE_walk). A Bulwark stands before it, whose shield it is about; and as it has been read they come up out of the ice, one behind the other, between him and the way out
 *    lay(L0, id, R): as the depth is built, on every visit, or nothing where it has no place for it;  falls: the boss it lies under, for as long as somebody there has not read it
 * 2. FURTHER DOWN whoever has passed one by may have it yet: 'reading' is a page of the book of rooms (48c-room-book.js), dealt among the others now and then where no visit was planned, for as long as there is one that lies above and somebody there has
 *    not read: some of those who live there on their knees before it, their backs to the door. The panel says that too (ART_says)
 *
 * None in a round of 52in1, a shared world or versus (LIE_open; 28a-arts.js ART_found), nor with ?moves=off. The way to the waystone never leads through one. window.__edLie is the tests' handle. Private names start with LIE_.
 * ============================================================================= */
/** may an art be found where they are now */
const LIE_open = () => !ED.round && !ED.net && !PTY.vs;
const ART_LIES = { charge: { depth: 1 }, guard: { depth: 3, lay: LIE_rock }, batter: { depth: 5, falls: 'cinderking' /* not words */ }, shieldride: { depth: 6, lay: LIE_run } };
/** the arts that lie above depth d and that somebody here has not read */
const LIE_left = d => Object.keys(ART_LIES).filter(id => ART_LIES[id].depth < d && REG.skills[id] && ED.heroes.some(h => !ART_knows(h, id)));
/** where art id, which hero h does not know, is said to lie (the skills panel), and that it may be further down too, once he has been past its depth */
const ART_says = (h, id) => REG.skills[id].art.lies + (ART_LIES[id] && h && h.maxDepth > ART_LIES[id].depth ? ' ' + TX('art.lies.later') : '');
def('placers', 'arts', { place(L0, R) {
  const d = L0.depth || (L0.rec && L0.rec.depth) || 1; if (!LIE_open() || !L0.exit) return;
  for (const id in ART_LIES) { const A = ART_LIES[id]; if (A.depth !== d || !A.lay || !REG.skills[id]) continue; const q = A.lay(L0, id, R); if (q) (L0.LIE || (L0.LIE = [])).push(q); }
} });
/** nobody sets anything down within r of (x, y) after this */
const LIE_keeps = (L0, x, y, r) => addThing(L0, { kind: 'RMB_keep' /* not words */, x, y, r, mark: false, hidden: true, solid: false, hittable: false, keep: true });

/* ---------- 3: out over the chasm ----------
 * k: cells out from the rim, j: to the right of the way out. The neck is two cells wide, so that nobody has to look at his feet */
const LIE_ROCK = { neck: 3, rows: [[-1, 2], [-2, 3], [-2, 3], [-2, 3], [-1, 2]], tome: 2.6, off: [1, 44, 14], far: 110, apart: 90, across: [70, 165] };
/** the best stretch of rim for it: { cx, cy, dx, dy }: floor to come from, and nothing but the dark all round what is to stand there */
function LIE_rim(L0, W) {
  const m = L0.map, tg = m.floorTags, w = L0.w, K = LIE_ROCK, deep = K.neck + K.rows.length, dark = (x, y) => x > 0 && y > 0 && x < w - 1 && y < L0.h - 1 && m.cell(x, y) === 0 && tg[y * w + x] === 'pit', plain = (x, y) => m.walkable(x, y) && !tg[y * w + x], had = RMB_of(L0).rooms.map(q => q.door || RMB_mid(q)); let best = null, bs = -1e9; if (!tg) return null;
  for (let cy = 2; cy < L0.h - 2; cy++) for (let cx = 2; cx < w - 2; cx++) for (const [dx, dy] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) {
    const at = (k, j) => [cx + dx * k - dy * j, cy + dy * k + dx * j]; if (!plain(cx, cy) || !plain(...at(0, 1)) || !plain(...at(-1, 0)) || !plain(...at(-1, 1)) || !dark(...at(1, 0)) || !dark(...at(deep + 1, 0))) continue;
    const x = (cx + .5 + dx - dy * .5) * T16, y = (cy + .5 + dy + dx * .5) * T16, off = W.off((cx + .5) * T16, (cy + .5) * T16); if (off < K.off[0] || off > K.off[1] || Math.hypot(x - L0.start.x, y - L0.start.y) < K.far || Math.hypot(x - L0.exit.x, y - L0.exit.y) < 80 || had.some(q => Math.hypot(q[0] - x, q[1] - y) < K.apart)) continue;
    let ok = true; for (let k = 1; k <= deep + 1 && ok; k++) for (let j = k <= K.neck ? -1 : -3; j <= (k <= K.neck ? 2 : 4) && ok; j++) ok = (k === 1 && (j < 0 || j > 1)) || dark(...at(k, j)); if (!ok || L0.things.some(t => !t.dead && !t.hidden && t.kind !== 'deco' && Math.hypot(t.x - x, t.y - y) < 30 + (t.r || 4))) continue;
    const s = (W.seen(x + dx * 70, y + dy * 70) ? 1.5 : 0) - Math.abs(off - K.off[2]) / 20 + E.hash2(cx * 5 + dx, cy * 3 + dy) * .5; if (s > bs) { bs = s; best = { cx, cy, dx, dy }; }
  }
  return best;
}
/** the rock, its neck, the light at its end, and who looks on */
function LIE_rock(L0, id) {
  const r0 = LIE_rim(L0, TRS_way(L0)); if (!r0) return null; const { cx, cy, dx, dy } = r0, K = LIE_ROCK, cells = [], at = (k, j) => [(cx + .5 + dx * k - dy * j) * T16, (cy + .5 + dy * k + dx * j) * T16], put = (k, j) => cells.push({ cx: cx + dx * k - dy * j, cy: cy + dy * k + dx * j, wall: 0, tag: null });
  for (let k = 1; k <= K.neck; k++) for (const j of [0, 1]) put(k, j); K.rows.forEach(([a, b], i) => { for (let j = a; j <= b; j++) put(K.neck + 1 + i, j); }); changeFloor(L0, cells, { force: true });
  const back = Math.atan2(-dy, -dx), [x, y] = at(K.neck + K.tome, .5), q = { art: id, x, y, cells, foes: [], way: at(-1, .5), made: ART_lies(L0, x, y, id, back) }, pack = ++spawnPack.n;
  for (const [k, j] of [[1.9, -1.4], [1.9, 2.4]]) RMS_LETTERS.c(L0, ...at(K.neck + k, j)); RMS_LETTERS.b(L0, ...at(K.neck + 4.6, 1.6)); RMS_LETTERS.k(L0, ...at(K.neck + 4.4, -.8)); LIE_keeps(L0, x, y, 46); LIE_keeps(L0, ...at(1.5, .5), 22);
  const m = RMB_foe(L0, q, 'bonethrower' /* not words */, ...at(K.neck + 3.4, 2.2), back, 'guards' /* not words */, pack, { near: 70 }); if (m) m.packLead = true; for (const [a, b] of LIE_across(L0, x, y, cells)) RMB_foe(L0, q, 'bonethrower' /* not words */, a, b, Math.atan2(y - b, x - a), 'guards' /* not words */, pack, { near: 60 });
  return q;
}
/** two places on the nearest rims across the dark from (x, y), from which a bone reaches it: on none of its own cells, and apart */
function LIE_across(L0, x, y, own) {
  const m = L0.map, tg = m.floorTags, w = L0.w, K = LIE_ROCK, mine = new Set(own.map(c => c.cy * w + c.cx)), out = [], C = [], dark = (a, b) => { const cx = Math.floor(a / T16), cy = Math.floor(b / T16); return m.cell(cx, cy) === 0 && tg[cy * w + cx] === 'pit' && !mine.has(cy * w + cx); };
  for (let cy = 1; cy < L0.h - 1; cy++) for (let cx = 1; cx < w - 1; cx++) {
    if (!m.walkable(cx, cy) || tg[cy * w + cx] || mine.has(cy * w + cx)) continue; const a = (cx + .5) * T16, b = (cy + .5) * T16, d = Math.hypot(a - x, b - y); if (d < K.across[0] || d > K.across[1] || Math.hypot(a - L0.start.x, b - L0.start.y) < 90 || !m.los(a, b, x, y)) continue;
    let n = 0; for (let k = 1; k < 12; k++) if (dark(a + (x - a) * k / 12, b + (y - b) * k / 12)) n++; if (n >= 3 && botWalkable(L0, a, b)) C.push([Math.abs(d - 110) - n * 4, a, b]);
  }
  C.sort((p, q) => p[0] - q[0] || p[1] - q[1] || p[2] - q[2]); for (const [, a, b] of C) if (out.length < 2 && out.every(p => Math.hypot(p[0] - a, p[1] - b) > 44)) out.push([a, b]); return out;
}

/* ---------- 6: at the end of the ice ----------
 * A chamber in the rock off the way, and the walk up to it laid with ice right up to its mouth: whoever comes along sees where it leads */
def('rooms', 'icehall', { rows: ['u.c.u', '..T..', '.....', '..W..', ' MMM '],   // (not words: its plan, a letter a cell)
  put: { T: (L0, x, y, q) => ART_lies(L0, ...RMB_before(q, x, y), 'shieldride' /* not words */, q.side === 'W' ? 0 : Math.PI / 2), W: (L0, x, y, q) => { q.keeper = RMB_before(q, x, y); return []; } }, book: { may: () => false } });   // (none of those that are dealt)
const LIE_ICE = { least: 7, most: 14, apart: 70 };
/** the walk from cell (x, y) back to where he comes from (W.at: the steps from the landing), straight on for as long as that goes, first the way `way`: its cells, [[cx, cy], ...], as many as are to be ice */
function LIE_walk(L0, W, x, y, way) {
  const m = L0.map, far = (x, y) => (m.walkable(x, y) ? W.at((x + .5) * T16, (y + .5) * T16) : -1), out = []; let d = far(x, y); if (d < 0) return out; out.push([x, y]);
  while (d > 6 && out.length < LIE_ICE.most) { const on = [way, [1, 0], [0, 1], [-1, 0], [0, -1]].find(([i, j]) => { const q = far(x + i, y + j); return q >= 0 && q < d; }); if (!on) break; way = on; x += on[0]; y += on[1]; d = far(x, y); out.push([x, y]); }   // (6: the circle he lands in is left as it is)
  return out;
}
/** that walk made ice, three cells wide, and kept clear */
function LIE_freezes(L0, line) {
  const m = L0.map, w = L0.w, ice = 'ice' /* not words */, lane = new Map(); for (const [cx, cy] of line) for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const k = (cy + j) * w + cx + i; if (m.walkable(cx + i, cy + j) && (!m.floorTags[k] || m.floorTags[k] === ice)) lane.set(k, { cx: cx + i, cy: cy + j, tag: ice }); }
  changeFloor(L0, [...lane.values()], { force: true }); line.forEach(([cx, cy], i) => { if (i % 3 === 1) LIE_keeps(L0, (cx + .5) * T16, (cy + .5) * T16, 22); }); L0.map.floors = {};
}
const LIE_keeper = (L0, q, x, y, f) => { const m = RMB_foe(L0, q, 'bulwark' /* not words */, x, y, f, 'guards' /* not words */, ++spawnPack.n, { near: 76 }); if (m) m.packLead = true; };
function LIE_run(L0, id, R) {
  const W = TRS_way(L0), far = RMB_of(L0).rooms.map(q => q.door || RMB_mid(q)), clear = (x, y) => far.every(q => Math.hypot(q[0] - x, q[1] - y) >= LIE_ICE.apart), cell = v => Math.floor(v / T16);
  for (const at0 of RMB_places(L0, W)) for (const flip of [false, true]) {   // (the best first)
    const at = Object.assign({}, at0, { flip }); if (!clear(at.x, at.y) || !RMS_fits(L0, 'icehall' /* not words */, at)) continue; const [ox, oy] = RMS_OUT[at.side], u = flip ? -1 : 1, line = LIE_walk(L0, W, at.cx + ox + oy * u, at.cy + oy + ox * u, [ox, oy]); if (line.length < LIE_ICE.least) continue;
    const q = RMB_digs(L0, 'icehall' /* not words */, at, { id: 'icehall' /* not words */ }); if (!q) continue; Object.assign(q, { art: id, line }); LIE_freezes(L0, line); LIE_keeper(L0, q, ...q.keeper, q.side === 'W' ? 0 : Math.PI / 2); return q;
  }
  // (a cave with no rock to spare: it stands in a calm corner of it, at the end of the ice all the same)
  let at = null; for (let k = 0; k < 12 && !at; k++) { const q = TRS_nook(L0, R, 9, (x, y) => (clear(x, y) && W.at(x, y) > LIE_ICE.least + 6 ? Math.max(.02, W.calm(x, y)) * (W.seen(x, y) ? 1 : .6) : 0), W.seen, 600, null); if (q && TRS_solidAt(L0, q[0], q[1])) at = q; } if (!at) return null; const [x, y, f] = at, line = LIE_walk(L0, W, cell(x + Math.cos(f) * 14), cell(y + Math.sin(f) * 14), [Math.round(Math.cos(f)), Math.round(Math.sin(f))]);
  const q = { art: id, x, y, line, foes: [], made: ART_lies(L0, x, y, id, f) }; LIE_keeps(L0, x, y, 30); LIE_freezes(L0, line); const [a, b] = [x + Math.cos(f) * 24, y + Math.sin(f) * 24]; if (botWalkable(L0, a, b)) LIE_keeper(L0, q, a, b, f); return q;
}
/** what comes up as an art is read, so that he has a use for it at once: out of the ice, one behind the other, in the only way out */
const LIE_WAKES = { kinds: ['skeleton', 'husk'] /* not words */, n: 5, every: .16 };
BUS.on('read', e => {
  const L0 = ED.L, q = e.what === 'tome' && L0 && L0.LIE && L0.LIE.find(q => q.art === e.id); if (!q || q.woke || ED.net) return; q.woke = true; for (const m of q.foes || []) if (m.alive && !m.ai.aware) RMB_rouse(m); if (e.id !== 'shieldride') return;
  const line = q.line.map(([cx, cy]) => [(cx + .5) * T16, (cy + .5) * T16]).filter(([x, y]) => !standing().some(h => Math.hypot(h.x - x, h.y - y) < 30)), pack = ++spawnPack.n, n = Math.min(LIE_WAKES.n, line.length); if (!n) return;
  for (let k = 0; k < n; k++) { const [x, y] = line[Math.floor((k + .5) * line.length / n)], m = spawnMonster(LIE_WAKES.kinds[k % 2], x, y); if (m) { m.pack = pack; m.homeX = x; m.homeY = y; m.ai.aware = true; m.cool = 1 + k * LIE_WAKES.every; m.facing = angTo(m, e.h); } } sfxAt('hnd_growl', { x: line[0][0], y: line[0][1] }, { far: 2, pitch: .8 });
}, 'global');

/* ---------- 5: where a boss fell ---------- */
/** the embers he leaves come together beside where he fell, once his chest stands there (36-bosses.js: 3.9 s after him at the latest), and what they light is the book */
const LIE_EMBERS = { wait: 4.6, whole: 6.4 };
BUS.on('bossDown', ({ m }) => {
  const L0 = ED.L, id = Object.keys(ART_LIES).find(id => ART_LIES[id].falls && m.bossDef && ART_LIES[id].falls === m.bossDef.id && ART_LIES[id].depth === ED.depth); if (!id || !mayPlace('arts') || !LIE_open() || !L0 || L0.kind !== 'level' || ED.heroes.every(h => ART_knows(h, id))) return;
  addThing(L0, { kind: 'LIE_embers' /* not words */, x: m.x, y: m.y, r: 6, there: false, solid: false, hittable: false, art: id, t: 0, update(dt) { LIE_gathers(this, dt); }, draw(r) { const k = clamp((this.t - LIE_EMBERS.wait) / (LIE_EMBERS.whole - LIE_EMBERS.wait), 0, 1); if (k <= 0 || !r.visible(this.x, this.y, 0, 60, 60, 60)) return; L.add(this.x, this.y, 14, 40 + 60 * k, .9 * k, { color: ART_LIGHT }); r.decal(() => r.groundDisc(this.x, this.y, 6 + 14 * k, ART_LIGHT, .16 * k), { emissive: .6 }); } });
}, 'global');
/** where a stand may be, near (x, y): as anything of ours (TRS_room), and no vent's fire reaches it; the nearest there is, sooner at the side of what stands there than behind it or before it */
function LIE_near(L0, x, y) {
  for (let r = 0; r < 190; r += 8) for (let i = 0; i < (r ? 16 : 1); i++) {
    const q = (3 / 4 + (i >> 1) * (i & 1 ? -1 : 1) / 8 + (i & 1 ? 1 : 0)) * Math.PI, a = x + Math.cos(q) * r, b = y + Math.sin(q) * r; if (TRS_free(L0, a, b, 14) && !L0.things.some(t => t.kind === 'vent' && Math.hypot(t.x - a, t.y - b) < 50)) return [a, b];
  }
  return null;
}
function LIE_gathers(t, dt) {
  t.t += dt; const K = LIE_EMBERS, k = (t.t - K.wait) / (K.whole - K.wait); if (k < 0) return; if (!t.there) { const at = LIE_near(ED.L, t.x, t.y); if (!at) { t.dead = t.hidden = true; return; } [t.x, t.y] = at; t.there = true; }
  if (k < 1) { TRS_quiet(() => { if (Math.random() < dt * (20 + 70 * k)) { const a = Math.random() * TAU, d = 34 + 40 * Math.random(); P.add({ kind: 'ember', x: t.x + Math.cos(a) * d, y: t.y + Math.sin(a) * d, z: TRS_r(0, 10), vx: -Math.cos(a) * d * 1.3, vy: -Math.sin(a) * d * 1.3, vz: TRS_r(4, 14), drag: .3, max: .8, color: Math.random() < .5 ? ART_LIGHT : '#ff8a3a' }); } }); return; }
  t.dead = true; t.hidden = true; const L0 = ED.L; for (const h of ED.heroes) { const d = Math.hypot(h.x - t.x, h.y - t.y); if (h.alive && d < 16) { h.vx += (h.x - t.x || 1) / (d || 1) * 120; h.vy += (h.y - t.y) / (d || 1) * 120; } }
  ART_tome(L0, t.x, t.y, t.art, Math.PI / 2); sfxAt('hnd_secret', t, { far: 2 }); shake(2); TRS_quiet(() => { P.ring(t.x, t.y, 4, 80, ART_LIGHT, .6); P.glints(t.x, t.y, 16, 18, ART_PALE, 24); P.fire(t.x, t.y, 6, 8, { size: 3, speed: 40 }); });
}

/* ---------- further down ---------- */
def('rooms', 'reading', { rows: ['b.c.k', '..T..', 'c...c', '.P.P.', '..P..', ' MMM '],   // (not words: its plan, a letter a cell)
  put: { T: (L0, x, y, q) => { const A = LIE_left(L0.depth || 1), id = A[Math.floor(E.hash2(x, y) * A.length)]; q.art = id; return id ? ART_lies(L0, ...RMB_before(q, x, y), id, q.side === 'W' ? 0 : Math.PI / 2) : []; }, P: (L0, x, y, q) => { (q.posts || (q.posts = [])).push([x, y]); return []; } },
  book: { depth: 4, share: 3, may: L0 => LIE_open() && LIE_left(L0.depth || (L0.rec && L0.rec.depth) || 1).length > 0, after(L0, q) { const pack = ++spawnPack.n, a = q.side === 'W' ? Math.PI : -Math.PI / 2, who = RMB_people(L0), id = who[Math.floor(E.hash2(q.x, q.y) * who.length)]; (q.posts || []).forEach(([x, y], i) => { const m = RMB_foe(L0, q, id, x, y, a, 'bends' /* not words */, pack, { near: 44 }); if (m && !i) m.packLead = true; }); } } });

window.__edLie = { LIES: ART_LIES, left: LIE_left, says: ART_says, rim: LIE_rim, near: LIE_near, open: LIE_open };
