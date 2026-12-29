/* =============================================================================
 * THE BOOK OF ROOMS (docs/HANDOFF-HANDS.md, B3; DESIGN.md, Hands: rooms and gates)
 * Half of a depth's rooms lie off the way, and in them were only more foes. Here are rooms somebody laid out by hand, each a small story, one or two to a depth from the third on: whoever leaves the way finds one, is told of it from
 * afar (a light, a sound, a dot on the map once seen), and need never go in. The first two depths have none (they are the opening's).
 *
 * 1. THE BOOK. def('rooms', id, { rows, put, book: { ... } }): rows and letters are 48-rooms.js', and so is where it may be cut. What makes it a page of this book:
 *      depth (3)  from which on;  share: how often it is dealt among those that may be there;  may(L0): what it needs of a place;  like: another page that is as good as this one, never both in a depth
 *      sizes      ['ring', 'ring_small']: the largest of these rooms that fits (left out: itself)
 *      gate       how its mouth stands: 'up' a grate that hangs open, 'shut' one that is down, left out: an open doorway (48d-gates.js)
 *      works      what works that gate from outside, 'lever' or 'plate' (RMB_works); by hand it goes up in any case
 *      seal       its mouth is a door that waits for the depth's own element (48d-gates.js, deeds), and the room is rock till then
 *      lay(L0, R, W, far) -> q, or null where there is no place: its own way into a depth, in place of rows cut into the rock (a cage over the void; a vault that a boss's hall has anyway)
 *      after(L0, q)  once it is dug: what no letter says;  start(L0, q, back): each time the depth begins (its 'level' listeners)
 *    A letter's maker gets (L0, x, y, q), and q is the room: { id, page, cells, mouth, side, flip, made, gate, lever, plate, wall, foes, ... } and whatever it notes there. RMB_in(q, u): is u inside (in its mouth he is not). RMB_at(q, u, v): the point u to the right of
 *    the middle of its mouth and v into it, whichever way it is turned; RMB_before(q, x, y): (x, y) brought before that middle.
 *    WHERE (the placer 'rooms'; TUNE.madeRooms): RMB_PLAN says what the first visit of each planned depth has, in the order they are tried, so that what most players see was chosen; whatever does not fit, every other visit, and every depth past the plan, is dealt. RMB_place:
 *      beside a hall, its mouth seen from the straight way if one can be, a few steps off it, far from the landing and from the other rooms, with nothing tall between it and whoever looks. Its floor is paved ('slabs', RMB_paves), so it reads as made, and nothing of the scenes', the
 *      chests' or anybody else's is laid in it. The way stays as it was, and the bots finish every depth without
 *
 * 2. THE STORIES
 *    ring       a chest in chains, as many as TUNE.ringWaves, each to a post with a lamp. The chains are struck, and the gates are down: they come up out of the floor, TUNE.ringSize of them, and one more each time; with each wave a chain parts, and with the last it is his. The prize
 *               stands there all the while. Nobody is shut out of it: it begins only with every standing hero inside. One gets out or none left standing: the gates go up, and it waits till all are back. ring_vault: the same in a boss's side vault
 *    cell       somebody behind a grate, who has seen him and waves. He heaves it up and holds it, and out they run: a bow, a few coins, thanks, and a page that takes them home. BUS 'found' { what: 'captive' } and 'freed' { thing, by, why: 'friend' }: `thing` is whoever is let out
 *               (RMB_captive), thing.who a number that says which of them it is (its look goes by that): a part that has them come home listens there
 *    gibbet     the same over the void: a cage on a crane, out over the dark, and a windlass on the rock
 *    vault      behind a sealed door, what was worth a seal
 *    barracks   asleep, every one of them, and their chest at the far end. Down the middle he wakes nobody. Its grate hangs open, and a lever lets it fall
 *    throne     somebody with a crown on, at the end of a cloth, and his own on their knees beside it
 *    idol       gold at the end of a passage, and the boulder that it held back: over whoever has come running at the noise (TUNE.boulderCrush), and over him who dawdles (TUNE.boulderHit)
 *    cellar     full of what breaks, and in one of its casks a thief with all that was worth something. A plate has its gate up for as long as a weight is on it
 *    library    an open book that has the whole depth in it
 *    gap        a chest beyond a pit, those who shoot beside it, and broken walls on this side
 *    smithy     a giant at an anvil, heard from afar; in his fire a blade is tempered: what it strikes burns, till he leaves the depth
 *    WHO LIVES THERE is about something of its own by an act of RMB_HOME (abed, throned, bends, smiths, guards): RMB_foe puts one there; all of the pack are up as one is struck or a hero in sight comes near (RMB_rouse), and at home again when he comes back from town (RMB_again)
 * 3. NOT ROOMS   a plinth he climbs, to plunge from (the placer 'perches'), and broken low walls before those who shoot (the placer 'cover')
 *
 * On the wire each of its things is a few numbers (the end of this file); foes, loot and floor are the host's, the rest each copy shows by itself. window.__edBook is the tests' handle. Private names start with RMB_. Its words are lines (48c-room-book.lines.json: chamber.*).
 * ============================================================================= */
/** what the first visit of each planned depth has, in the order they are tried until there are as many as are wanted: the first is what the depth is to be remembered for, and no story is told twice in two depths that follow each other */
const RMB_PLAN = { 3: ['gibbet'], 4: ['ring', 'vault', 'gap'], 5: ['ring_vault', 'smithy', 'library'], 6: ['vault', 'cellar', 'idol', 'cell'], 7: ['cell', 'vault'], 8: ['idol', 'barracks', 'vault'], 9: ['smithy', 'library'], 10: ['ring_vault', 'vault'], 11: ['barracks', 'vault'], 12: ['throne', 'gap', 'vault'], 13: ['gibbet'], 14: ['cellar', 'cell'], 15: ['ring_vault', 'idol', 'barracks', 'cell'] };
/** from: the first depth that has any; far: how far a room's mouth is from the landing at the least, apart: from another's (units); off: how many steps a way out to it and back may cost, and how many are best; keep: how far round its mouth nothing else is set down;
 *  kept: how long a gate keeps an autopilot in (s) */
const RMB_K = { from: 3, far: 130, apart: 150, off: [46, 12], keep: 20, kept: 8 };
/** a level's own: { rooms: [q] } */
const RMB_of = L0 => L0.RMB || (L0.RMB = { rooms: [] });
const RMB_iron = { deep: '#1c1a24', sh: '#3e4250', base: '#646a7a', lt: '#8e95a6', hi: '#c4cad8' };

/* ---------- its shapes ---------- */
E.addAssets({ set: 'rmb', format: 1, shapes: {
  // a post a chain is made fast to: a stone, an iron eye, a bowl on top for its lamp
  post: { mats: { a: '#6a6280 speck amount=.1', b: '#4a4460 speck amount=.1', i: '#565b6b metal' }, parts: [['box', 'b', [0, 0, 0], [9, 9, 3]], ['box', 'a', [0, 0, 3], [6, 6, 11]], ['box', 'b', [0, 0, 14], [8, 8, 2]], ['cyl', 'i', [0, 0, 16], 3.6, 1.6], ['box', 'i', [0, 3.4, 9], [2.6, 1.2, 3]]] },
  dais: { params: { r: 20 }, mats: { a: '#7a7290 speck amount=.1', b: '#4a4460 speck amount=.1' }, make: ({ r }) => [['cyl', 'b', [0, 0, 0], r, 1.4, { seg: 20 }], ['cyl', 'a', [0, 0, 1.4], r - 2.4, 1.2, { seg: 20 }]] }
} });

/* ---------- how a room is dug and dressed ---------- */
/** the paving of a room made by hand, in the colours of the place: slabs laid in rows, their joints, a border along its walls. base(x, y): the theme's own floor there */
function RMB_paves(L0, x, y, base) {
  const W = L0.w, tg = L0.map.floorTags, cx = Math.floor(x / 16), cy = Math.floor(y / 16), i = cy * W + cx, on = j => tg[j] === 'slabs' || tg[j] === 'runner' || tg[j] === 'bridge' || tg[j] === 'pit', lx = x - cx * 16, ly = y - cy * 16;
  const e = Math.min(on(i - 1) ? 99 : lx, on(i + 1) ? 99 : 16 - lx, on(i - W) ? 99 : ly, on(i + W) ? 99 : 16 - ly), s = cy & 1 ? 8 : 0, k0 = Math.floor((x + s) / 16), u = x + s - k0 * 16, k = E.hash2(k0, cy), c = base(k0 * 16 + 8 - s, cy * 16 + 8) || [84, 78, 92], b = base(x, y) || c;
  let q = .8 + .26 * k; if (e < 3) q *= .74; else if (e < 4) q *= .5; else if (u < .9 || ly < .9) q *= .56; else if (u < 1.9 || ly < 1.9) q *= 1.14; else if (u > 15 || ly > 15) q *= .84;
  return [0, 1, 2].map(n => (c[n] * .62 + b[n] * .38) * q).concat(b.length > 3 ? [b[3]] : []);
}
const RMB_light = (L0, k = 1) => ({ kind: L0.theme.torch || 'brazier' /* not words */, color: L0.theme.light || '#ff9a4a', radius: (L0.theme.lightR || 124) * .8 * k, i: (L0.theme.lightI || 1.25) * .9 });
Object.assign(RMS_LETTERS, {
  // a light of the place's own kind (in the dark a candle: its lanterns are what gives light there)
  l: (L0, x, y) => { if ((L0.mechs || []).includes('dark')) return RMS_LETTERS.c(L0, x, y); L0.torches.push(Object.assign({ x, y, t: E.hash2(x, y) * 9, r: 4.5, solid: true }, RMB_light(L0))); return []; },
  x: (L0, x, y, q) => RMB_break(L0, 'crate', x, y, q), r: (L0, x, y, q) => RMB_break(L0, 'barrel', x, y, q), p: (L0, x, y, q) => RMB_break(L0, 'pot', x, y, q), t: (L0, x, y, q) => RMB_break(L0, 'emberdeep:stool', x, y, q)
});
/** something that breaks (54-treasure.js has what: TRS_BREAKS), and holds a little */
function RMB_break(L0, name, x, y, q) {
  const a = E.hash2(x, y) * TAU, S = E.SHAPES[name] && name.includes(':'), p = S ? { name, shape: name, x, y, z: 0, o: { size: 1 }, so: { facing: a, scale: .8, mats: {} } } : RMB_prop(L0, name, x + 3 * Math.cos(a), y + 3 * Math.sin(a)); if (S) L0.props.push(p);
  const h = E.hash2(y, x), t = addThing(L0, TRS_fragile(p, h < .34 ? 'coin' : h < .46 ? 'mote' : h < .5 ? 'flask' : null)); TRS_of(L0).breaks.push(t); return [p, t];
}
const RMB_prop = (L0, name, x, y, o = {}) => { const p = { name, x, y, z: 0, o: Object.assign({ size: 1 }, o) }; L0.props.push(p); return p; };
/** a shape as a prop of the level's: it stands there and does nothing */
const RMB_shape = (L0, id, x, y, facing = Math.PI / 2, scale = 1, mats = {}) => { const p = { name: id, shape: id, x, y, z: 0, o: { size: 1 }, so: { facing, scale, mats } }; L0.props.push(p); return p; };
/** is u inside room q (not in its mouth) */
function RMB_in(q, u) { const cx = Math.floor(u.x / T16), cy = Math.floor(u.y / T16); return (q.inner || (q.inner = new Set(q.cells.filter(c => c.ch !== 'M').map(c => c.cy * 4096 + c.cx)))).has(cy * 4096 + cx); }
/** its middle on the floor, and the way out of it: from its middle to its mouth */
const RMB_mid = q => [(q.x + q.w / 2 - (q.side === 'W' ? .5 : 0)) * T16, (q.y + q.h / 2 - (q.side === 'N' ? .5 : 0)) * T16];
/** the place of room q's letters turned as it is: a point u to the right of the middle of its mouth and v into the room (units) */
function RMB_at(q, u, v) { const M = q.mouth, mx = M.reduce((s, c) => s + c.cx + .5, 0) / M.length * T16, my = M.reduce((s, c) => s + c.cy + .5, 0) / M.length * T16; return q.side === 'W' ? [mx - v, my + (q.flip ? -u : u)] : [mx + (q.flip ? -u : u), my - v]; }
/** (x, y) brought before the middle of its mouth: what stands at the head of a room that is an even number of cells wide */
const RMB_before = (q, x, y) => { const [mx, my] = RMB_at(q, 0, 0); return q.side === 'W' ? [x, my] : [mx, y]; };
/** a page of the book cut into the rock at `at`, or (seal) waiting behind a door; its floor paved, its gate hung, and the floor before it kept clear of what others set down after */
function RMB_digs(L0, id, at, B, mech = null) {
  const S = B.seal && mech, q = RMS_cut(L0, id, Object.assign({ tag: 'slabs' /* not words */ }, at), S ? p => GAT_seal(p, mech) : null); if (!q) return null; q.kind = 'made' /* not words */; q.page = B.id;
  if (S) { addUse(L0, GAT_sealUse(q.wall)); RMB_counts(L0, q, false); } else {
    (L0.rooms.extra || (L0.rooms.extra = [])).push(q); if (B.gate) q.gate = GAT_gate(L0, q.mouth.map(c => [c.cx, c.cy]), q.side, { up: B.gate === 'up', fast: !!B.fast });
  }
  RMB_clears(L0, q); const [x, y] = RMB_at(q, 0, -20); q.door = [x, y]; addThing(L0, { kind: 'RMB_keep' /* not words */, x, y, r: RMB_K.keep, mark: false, hidden: true, solid: false, hittable: false, keep: true }); RMB_of(L0).rooms.push(q); if (q.gate && B.works) RMB_works(L0, q, B.works); if (S && REG.deeds[mech].brings) REG.deeds[mech].brings(L0, q.wall); if (B.after) B.after(L0, q); return q;
}
/** what works its gate from outside: 'lever', beside the mouth, that lets it down and has it up again; 'plate', a step before it, that has it up for as long as a weight is on it */
function RMB_works(L0, q, how) {
  const g = q.gate, w = q.mouth.length * 8, free = (x, y, r) => botWalkable(L0, x, y) && !L0.things.some(t => !t.dead && !t.hidden && t.kind !== 'deco' && t !== g && Math.hypot(t.x - x, t.y - y) < r + (t.r || 5)) && !L0.map.floorTags[Math.floor(y / T16) * L0.w + Math.floor(x / T16)];
  for (const [u, v] of how === 'lever' ? [[w + 13, -13], [-w - 13, -13], [w + 20, -20], [-w - 20, -20]] : [[w + 12, -36], [-w - 12, -36], [w + 4, -44], [-w - 4, -44], [w + 28, -28], [-w - 28, -28]]) {
    const [x, y] = RMB_at(q, u, v); if (!free(x, y, 7)) continue; if (how === 'plate') { q.plate = GAT_plate(L0, x, y, g); return; }
    q.lever = GAT_lever(L0, x, y, q.side === 'W' ? Math.PI / 2 : 0, { to: [g.x, g.y], back: true, shines: true, does: (h, on) => { if (g.to) GAT_drops(g, h); else GAT_opens(g, h); } }); return;
  }
}
/** its chests are among the depth's (54-treasure.js: what a hound smells, what Greed opens, how many there are), or not: behind a sealed door they are not, until it has given */
function RMB_counts(L0, q, on) { const S = TRS_of(L0); for (const t of q.made) if (t.kind === 'TRS_chest' && S.chests.includes(t) !== on) { if (on) S.chests.push(t); else S.chests.splice(S.chests.indexOf(t), 1); S.all += on ? 1 : -1; } }
/** nothing of the place's own dressing stands before its mouth, nor on the side one looks from: a gate, a door with a sign on it and somebody who waves have to be seen. (Its lights stay: they are the place's own, so a mouth is rather set where none stands: RMB_place) */
function RMB_clears(L0, q) {
  const near = o => { const [ox, oy] = RMS_OUT[q.side], [mx, my] = RMB_at(q, 0, 0), a = (o.x - mx) * ox + (o.y - my) * oy, b = Math.abs((o.x - mx) * oy + (o.y - my) * ox); return a > -6 && a < 40 && b < q.mouth.length * 8 + (a < 26 ? 12 : 4); };
  for (const p of L0.props) if (!(p.z > 0) && near(p)) p.hidden = true; for (const t of L0.things) if (t.kind === 'deco' /* not words */ && !t.hidden && !(t.z > 0) && near(t)) { t.hidden = true; t.solid = false; }
}
/** those cells paved, where they are bare floor */
function RMB_pave(L0, cells) { const m = L0.map, W = L0.w; changeFloor(L0, cells.filter(c => m.cells[c.cy * W + c.cx] === 0 && !m.floorTags[c.cy * W + c.cx]).map(c => ({ cx: c.cx, cy: c.cy, tag: 'slabs' /* not words */ })), { force: true }); }
/** the elements of this depth that a door can ask for */
const RMB_mechs = L0 => (L0.mechs || []).filter(id => REG.deeds[id]);
/** no autopilot is kept in by a gate: a plain one has no hands for it, and a show's does not come back to a thing it has done with. Shut in for RMB_K.kept seconds it has the gate up by itself, or its depth would never end */
function RMB_lets(L0, dt) {
  if (ED.net === 'client') return; for (const q of L0.RMB.rooms) { const g = q.gate; q.kept = g && GAT_shut(g) && !g.fast && ED.heroes.some(h => h.bot && !h.bot.manual && h.alive && !h.dead && RMB_in(q, h)) ? (q.kept || 0) + dt : 0; if (q.kept > RMB_K.kept) { MOV.applied = true; GAT_opens(g); } }
}

/* ---------- where they stand ---------- */
/** the places a room may have in L0, the best first: beside a hall, seen from the straight way if it can be, a few steps off it, and none of `far` near: [{ cx, cy, side, x, y, s }]. W: TRS_way's answer (it keeps them). Every cell of a wall that has open floor before it is looked at */
function RMB_places(L0, W, far = []) {
  if (W.RMB_at) return W.RMB_at.filter(a => far.every(q => Math.hypot(q[0] - a.x, q[1] - a.y) >= RMB_K.apart)); const m = L0.map, out = W.RMB_at = [], w = L0.w, K = RMB_K;
  for (const side of ['N', 'W']) { const [ox, oy] = RMS_OUT[side]; for (let cy = 2; cy < L0.h - 2; cy++) for (let cx = 2; cx < w - 2; cx++) {
    if (m.cells[cy * w + cx] !== 1 || !m.walkable(cx + ox, cy + oy) || !m.walkable(cx + 2 * ox, cy + 2 * oy)) continue; const x = (cx + .5 + 1.5 * ox) * T16, y = (cy + .5 + 1.5 * oy) * T16, off = W.off(x, y);
    if (off < 0 || off > K.off[0] || Math.hypot(x - L0.start.x, y - L0.start.y) < K.far || (L0.exit && Math.hypot(x - L0.exit.x, y - L0.exit.y) < 60)) continue;
    const s = (W.seen(x, y) ? 2 : .7) - Math.abs(off - K.off[1]) / 30 - (W.lane(x, y) ? .1 : 0) + (E.hash2(cx * 3 + (side === 'W' ? 1 : 0), cy + (L0.rec.seed % 997)) - .5) * .8 - (TRS_titled(L0, x, y) ? 1 : 0); out.push({ cx, cy, side, x, y, s });
  } }
  out.sort((a, b) => b.s - a.s); return RMB_places(L0, W, far);
}
/** room id set down in L0 at the best place it has there: q, or null */
function RMB_place(L0, id, W, R, far) {
  const S = REG.rooms[id], B = Object.assign({ id }, S.book); if (!RMB_may(L0, id)) return null; if (B.lay) { const q = B.lay(L0, R, W, far); if (q) { q.page = id; RMB_of(L0).rooms.push(q); } return q; }
  // (first where nothing tall stands between its mouth and whoever looks, and no light of the place's before it, then wherever there is room)
  const all = RMB_places(L0, W, far), seen = new Map(), open = at => { const k = at.cx + ',' + at.cy + at.side; if (!seen.has(k)) { const [ox, oy] = RMS_OUT[at.side], x = (at.cx + .5 + 1.3 * ox) * T16, y = (at.cy + .5 + 1.3 * oy) * T16; seen.set(k, !TRS_behind(L0, x + 8 * oy, y) && !L0.torches.some(b => Math.hypot(b.x - x, b.y - y) < 34)); } return seen.get(k); };
  for (const size of B.sizes || [id]) for (const mech of B.seal ? RMB_mechs(L0) : [null]) for (const clear of [true, false]) { const D = mech && REG.deeds[mech], flip = R.chance(.5); for (const at of all) for (const f of [flip, !flip]) { const a = Object.assign({}, at, { flip: f }); if (!RMS_fits(L0, size, a) || open(at) !== clear || (L0.runes || []).some(q => { const [x, y] = [(a.cx + .5) * T16, (a.cy + .5) * T16]; return Math.hypot(q.x - x, q.y - y) < 30; }) || (D && D.may && !D.may(L0, (a.cx + .5 + RMS_OUT[a.side][0]) * T16, (a.cy + .5 + RMS_OUT[a.side][1]) * T16))) continue; const q = RMB_digs(L0, size, a, B, mech); if (q) return q; } }
  return null;
}
/** may page id of the book stand in L0 at all: as deep as this, with what it asks for, and rock to be cut into (islands over a void have none) */
const RMB_may = (L0, id) => { const B = REG.rooms[id].book, d = L0.depth || (L0.rec && L0.rec.depth) || 1; return !!B && (B.depth || RMB_K.from) <= d && (!!B.lay || !(L0.plan && L0.plan.isles)) && (!B.may || !!B.may(L0)); };
def('placers', 'rooms', {
  place(L0, R) {
    const d = L0.depth || (L0.rec && L0.rec.depth) || 1, want = Math.round(TUNE.madeRooms); if (d < RMB_K.from || want < 1 || !L0.exit) return; const W = TRS_way(L0), first = d <= PLANNED && RMB_visit(d) < 2 ? RMB_PLAN[d] || [] : [], far = [], had = new Set(); let n = 0;
    const deal = () => { const all = Object.entries(REG.rooms).filter(([id, S]) => S.book && !had.has(id) && !had.has(S.book.like) && RMB_may(L0, id)); return all.length ? R.weighted(all, ([, S]) => S.book.share || 1)[0] : null; };
    for (let k = 0; k < 12 && n < want; k++) { const id = first[k] || deal(); if (!id) break; had.add(id); if (REG.rooms[id].book.like) had.add(REG.rooms[id].book.like); if (!REG.rooms[id]) continue; const q = RMB_place(L0, id, W, R, far); if (!q) continue; n++; far.push(q.door || RMB_mid(q)); }
    if (n) L0.map.floors = {};
  },
  start(L0, back) { for (const q of RMB_of(L0).rooms) { const B = REG.rooms[q.page].book; if (back) RMB_again(q); if (B.start) B.start(L0, q, back); if (q.wall && q.wall.kind === 'GAT_seal') GAT_listens(L0, q.wall); } }
});
/** which visit of depth d this is, of whoever has been there least */
const RMB_visit = d => (ED.net ? 1 : Math.min(...ED.heroes.map(h => (h.visits && h.visits[d]) || 1), 99));   // (in a shared world every copy must build the same)

/* ---------- what they hold ----------
 * Each hero of a party his own share, by the call a boss's chest uses (36-bosses.js BOS_spray), as every chest's (54-treasure.js). TUNE.roomLoot */
function RMB_pays(x, y, h, o = {}) { if (ED.net === 'client') return; const k = TUNE.roomLoot, C = { x, y, depth: ED.depth || 1 }; if (!(k > 0)) return; for (const q of ED.heroes.length > 1 ? lootHeroes() : [h || nearestHero(x, y)]) BOS_spray(C, q, Object.assign({ first: 2, roll: true, boost: .5, wait: .05, wide: 5, up: 150, flask: .6 }, o, { items: Math.max(1, Math.round((o.items || 2) * k)), heap: (o.heap || 1.2) * k, piles: o.piles || 5 })); }

/* ---------- 1. THE RING ----------
 * One thing (RMB_ring): the chest, its chains and their posts. st: 0 it waits, 1 they come, 2 it is his. n: how many waves have come, gone: how many are slain, and so many chains have parted */
const RMB_RING = { far: 36, rest: .95, first: .75, lid: 104, left: 1.2 };
function RMB_ring(L0, x, y, q, turn = Math.PI / 2) {
  const n = clamp(Math.round(TUNE.ringWaves), 1, 9), far = q.small ? 30 : RMB_RING.far, posts = Array.from({ length: n }, (_, i) => { const a = -Math.PI / 2 + (i + .5) * TAU / n; return [x + Math.cos(a) * far, y + Math.sin(a) * far * .9]; });
  const t = addThing(L0, { kind: 'RMB_ring' /* not words */, x, y, r: 9, top: 13, solid: true, hittable: true, keep: true, mapColor: '#ffd36a', q, facing: turn, st: 0, n: 0, gone: 0, posts, foes: [], wait: 0, t: 0, lid: 0, lidV: 0, wob: 0, by: null, snap: posts.map(() => 9), lamp: posts.map(() => 0),
    onHit(hit) { const h = heroOf(hit && hit.src); if (this.st || !h) return; RMB_ringBegins(this, h); }, update(dt, L1) { RMB_ringStep(this, dt, L1 || ED.L); }, draw(r) { RMB_drawRing(this, r); } });
  for (const [a, b] of posts) addThing(L0, { kind: 'RMB_post' /* not words */, x: a, y: b, r: 4, top: 18, solid: true, hittable: false, keep: true, mats: GAT_stone(.04), draw(r) { r.shape('rmb:post', this.x, this.y, 0, { facing: Math.PI / 2, mats: this.mats }); } });
  addUse(L0, { thing: t, r: 12, text: () => TX(RMB_all(q) ? 'chamber.prompt.ring' : 'chamber.prompt.ring.all'), verb: () => TX('chamber.verb.ring'), can: () => !t.st, get press() { return RMB_all(q) ? h => { RMB_strikesOff(h, t); return true; } : undefined; } }); q.ring = t; return t;
}
/** does every standing hero stand in room q: nobody is shut out of it, and nobody in it alone while a friend looks on */
function RMB_all(q) { let any = false; for (const h of PTY.all || ED.heroes) if (h.alive && !h.dead) { if (!RMB_in(q, h)) return false; any = true; } return any; }   // (on another device only his own hero is in ED.heroes during the step)
/** his blade on the chains (the use's press): one blow, and it begins */
function RMB_strikesOff(h, t) {
  const face = angTo(h, t), atk = new E.Attack('overhead', { wind: .12, active: .06, recover: .16 }); let done = false; atk.start();
  startAction(h, { name: 'RMB_strike' /* not words */, atUse: t.use, cancel: true, moveK: 0, face, rig: { attack: atk.state }, update(dt) { this.t += dt; atk.update(dt); this.rig = atk.state ? { attack: atk.state, expr: 'angry' } : {}; h.vx *= .5; h.vy *= .5; if (!done && this.t >= .13) { done = true; if (!t.st) asWorld(() => RMB_ringBegins(t, h), t.use); } if (this.t > .2) this.free = true; return this.t < .34; } });
}
const RMB_ringRattles = t => { t.wob = 1; sfxAt('hnd_chain', t); TRS_quiet(() => P.sparks(t.x, t.y, 9, 4, null, { color: '#ffd9a0' })); };
/** the gates are down, a gong, and every lamp goes out but the first */
function RMB_ringBegins(t, h) {
  if (t.st) return; if (!RMB_all(t.q)) return RMB_ringRattles(t);   // (somebody could run out between the press and the strike)
  t.st = 1; t.t = 0; t.n = t.gone = 0; t.by = h; t.wob = 1; t.wait = RMB_RING.first; MOV.applied = true; RMB_ringShuts(t); if (ED.net === 'client') return;
  for (const g of RMB_gates(t.q)) { g.fast = true; GAT_drops(g, h); } if (h) handsEvent('rang', { h, what: 'gong' /* not words */, n: 0, thing: t });
}
const RMB_gates = q => q.gates || (q.gate ? [q.gate] : []);
function RMB_ringShuts(t) { TRS_cardOff(t.x, t.y); sfxAt('hnd_chain', t, { far: 2 }); sfx({ wave: 'sine', freq: 98, to: 92, dur: 2.2, vol: .3 }); sfx({ wave: 'triangle', freq: 196, to: 184, dur: 1.6, vol: .12 }); sfxAt('bos_rumble', t, { vol: .6 }); shake(5); game.freeze(.06); TRS_quiet(() => { P.ring(t.x, t.y, 8, 110, '#ff6a4a', .7); P.sparks(t.x, t.y, 10, 14, null, { color: '#ffd9a0' }); }); }
/** wave t.n: so many of who lives here, up out of the floor in a ring about whoever stands in it, one kind of them mostly; with champions among the last */
function RMB_wave(t, L0) {
  const d = ED.depth || 1, all = t.posts.length, last = t.n >= all, n = Math.max(1, Math.round((TUNE.ringSize + t.n - 1) * Math.min(2, DIFF.density) * (ED.heroes.length > 1 ? 1.35 : 1))), pool = (L0.rec && L0.rec.pool) || ['husk', 'skeleton'], id = ++spawnPack.n, main = pickArch(pool, rnd, d), other = pickArch(pool, rnd, d), H = standing().filter(h => RMB_in(t.q, h)), M = L0.map, spots = [];
  const aff = last ? rnd.shuffle(Object.values(REG.affixes).filter(a => (a.minDepth || 1) <= d && (!a.ok || a.ok(REG.archetypes[main])))).slice(0, 1).map(a => a.id) : []; t.foes = [];
  for (let k = 0; k < 240 && spots.length < n; k++) { const c = t.q.cells[Math.floor(rnd() * t.q.cells.length)], x = (c.cx + .2 + rnd() * .6) * T16, y = (c.cy + .2 + rnd() * .6) * T16, clear = k < 150 ? 40 : 24; if (c.ch === 'M' || !M.walkable(c.cx, c.cy) || Math.hypot(x - t.x, y - t.y) < 20 || H.some(h => Math.hypot(h.x - x, h.y - y) < clear) || spots.some(p => Math.hypot(p[0] - x, p[1] - y) < 13)) continue; spots.push([x, y]); }
  spots.forEach(([x, y], i) => { const champ = last && i < 2 && aff.length, m = spawnMonster(i % 3 === 2 ? other : main, x, y, { elite: champ ? 1 : 0, affixes: champ ? aff : null }); if (!m) return; m.pack = id; if (champ && !i) m.packLead = true; m.homeX = x; m.homeY = y; m.ai.aware = true; m.cool = .5 + rnd() * .9; m.facing = angTo(m, nearestHero(x, y) || t); t.foes.push(m); });
}
/** foe m of its wave set down inside again, on the free cell nearest to where it is */
function RMB_backIn(t, m) {
  const M = ED.L.map; let b = null, bd = 1e9; for (const c of t.q.cells) { const x = (c.cx + .5) * T16, y = (c.cy + .5) * T16, d = Math.hypot(x - m.x, y - m.y); if (c.ch !== 'M' && d < bd && M.walkable(c.cx, c.cy) && Math.hypot(x - t.x, y - t.y) > 22) { bd = d; b = [x, y]; } } if (!b) return;
  const puff = () => TRS_quiet(() => P.smoke(m.x, m.y, 8, 6, { size: 4, color: '#3a3448', dark: '#1c1826', light: '#8a80a0' })); puff(); [m.x, m.y] = b; m.homeX = m.x; m.homeY = m.y; m.vx = m.vy = 0; m.RMB_out = 0; puff();
}
/** a chain parts: how it is seen and heard, on every copy */
function RMB_ringParts(t, i) { const p = t.posts[i % t.posts.length]; t.snap[i] = 0; t.wob = 1; sfxAt('hnd_rope_snap', { x: p[0], y: p[1] }, { pitch: .7, far: 2 }); sfxAt('hnd_chain', t, { far: 2, pitch: 1 + .12 * i }); shake(2.5); TRS_quiet(() => { P.sparks(p[0], p[1], 12, 10, null, { color: '#ffd36a' }); P.ring(p[0], p[1], 3, 22, '#ffd36a', .35); P.glints(p[0], p[1], 18, 6, '#ffe9a0', 10); }); }
/** the last has: its lid flies up, and the gates */
function RMB_ringYields(t) { t.st = 2; t.t = 0; t.lidV = 1400; t.mapColor = null; sfxAt('hnd_lid_open', t); sfx('secret', { vol: .6, vary: 0 }); sfxAt('hnd_coins', t); shake(3); if (!ED.net && !PTY_quiet('perfect')) slowMo(.45, .35, 'finisher'); TRS_quiet(() => { P.ring(t.x, t.y, 5, 90, '#ffe9a0', .6); P.glints(t.x, t.y, 12, 24, '#ffe9a0', 26); }); }
function RMB_ringStep(t, dt, L0) {
  t.t += dt; t.wob = Math.max(0, t.wob - dt * 3); for (let i = 0; i < t.snap.length; i++) { t.snap[i] += dt; const on = t.st === 1 && t.n === i + 1 && t.gone === i ? 1 : t.gone > i ? .8 : 0; t.lamp[i] = approach(t.lamp[i], on, dt * 4); }
  const to = t.st === 2 ? RMB_RING.lid : 0; t.lidV += ((to - t.lid) * 190 - t.lidV * 13) * dt; t.lid = clamp(t.lid + t.lidV * dt, 0, 122);
  if (t.st !== 1 || ED.net === 'client') return;
  if (!RMB_all(t.q)) { t.left = (t.left || 0) + dt; if (t.left > RMB_RING.left || standing().some(h => RMB_in(t.q, h))) for (const g of RMB_gates(t.q)) if (!g.to) { g.fast = false; GAT_opens(g); } return; }   // (even one got out as the gate fell: it goes up, and the next wave waits till everybody is back)
  if (t.left) for (const g of RMB_gates(t.q)) if (g.to) { g.fast = true; GAT_drops(g, t.by); } t.left = 0;
  for (const m of t.foes) { if (!m.alive || RMB_in(t.q, m) || m.act) { m.RMB_out = 0; continue; } if ((m.RMB_out = (m.RMB_out || 0) + dt) > 1.6) RMB_backIn(t, m); }   // (one that blinked or was thrown out past the gates comes up inside again: he cannot get at it, nor it at him)
  if (t.n > t.gone) { if (!t.foes.every(m => !m.alive && !(m.falling && !m.gone))) return; t.gone++; RMB_ringParts(t, t.gone - 1); t.wait = RMB_RING.rest; if (t.gone >= t.posts.length) t.wait = .7; return; }
  if ((t.wait -= dt) > 0) return;
  if (t.gone >= t.posts.length) { RMB_ringYields(t); for (const g of RMB_gates(t.q)) { g.fast = false; GAT_opens(g, t.by); } handsEvent('opened', { what: 'chest', how: 'deed', by: t.by, thing: t }); RMB_pays(t.x, t.y, t.by, { items: 3, first: 2, boost: .8, heap: 2, piles: 7 }); return; }
  t.n++; RMB_wave(t, L0); sfxAt('hnd_growl', t, { pitch: .6 + .1 * t.n, far: 2 });
}
/** a heavy chain from a to b on the screen, sag pixels deep in its middle, its links flat and on edge by turns; upto: how much of it there is */
function RMB_chain(g, a, b, sag, z, upto = 1, c = RMB_iron) {
  const n = Math.max(3, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / (4.4 * z))), at = u => [lerp(a[0], b[0], u), lerp(a[1], b[1], u) + sag * 4 * u * (1 - u)], w = Math.max(2, Math.round(3.4 * z)), v = Math.max(1, Math.round(1.7 * z)); let p = at(0);
  for (let i = 0; i < n * upto; i++) { const q = at((i + 1) / n); px.line(g, p[0], p[1] + 1, q[0], q[1] + 1, c.deep, w); p = q; } p = at(0);
  for (let i = 0; i < n * upto; i++) { const q = at((i + 1) / n), m = [lerp(p[0], q[0], .82), lerp(p[1], q[1], .82)]; if (i & 1) { px.line(g, p[0], p[1], m[0], m[1], c.base, v); px.dot(g, (p[0] + m[0]) / 2, (p[1] + m[1]) / 2, c.deep); } else { px.line(g, p[0], p[1], m[0], m[1], c.lt, v); px.dot(g, p[0], p[1], c.hi); } p = q; }
}
function RMB_drawRing(t, r) {
  const { x, y } = t, T = game.time; if (!r.visible(x, y, 0, 110, 110, 90)) return; const calm = t.st === 0, won = t.st === 2, c = t.st === 1 ? '#ff5a3a' : '#ffc860', K = TRS_KINDS.barred, wob = t.wob > 0 ? Math.sin(t.wob * 34) * t.wob * 1.1 : 0, tl = MOV_tall(r.view), far = Math.hypot(t.posts[0][0] - x, t.posts[0][1] - y);
  r.decal(() => { const b = Math.sin(T * 1.6); r.groundRing(x, y, far + 9, '#120e1a', .5); r.groundRing(x, y, far + 11, c, .3 + .06 * b + (t.st === 1 ? .25 : 0)); r.groundRing(x, y, 17, c, .3); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + .1, p = r.w(x + Math.cos(a) * (far + 5), y + Math.sin(a) * (far + 5)), e = r.w(x + Math.cos(a) * (far + 9), y + Math.sin(a) * (far + 9)); px.line(r.tgt, p[0], p[1], e[0], e[1], c); } }, { emissive: .5 });
  r.shape('rmb:dais', x, y, 0, { facing: Math.PI / 2, params: { r: 15 }, mats: t.mats || (t.mats = GAT_stone(.1)), shadow: false });
  r.shape('trs:barred', x + wob, y, 2.6, { facing: t.facing, scale: 1.3, params: { lid: Math.round(t.lid / 7) * 7, full: won ? 0 : 1, bars: 1 } });
  const glow = won ? Math.max(0, 1 - t.t * .8) : 1; if (glow > .02) { L.add(x, y + 8, 12, 58 + 5 * Math.sin(T * 2.1), .75 * glow, { color: '#ffc860' }); r.queue(x, y, 0, g => { const zm = r.view.zoom || 1, [gx, gy] = r.w(x, y, 12 * tl), h1 = (won ? 80 : 62) * zm; px.glow(g, 1); r.glowDisc(g, gx, gy, (13 + Math.sin(T * 2.3)) * zm, '#ffc860', .16 * glow); px.blend(g, .16 * glow, 'add', () => { px.poly(g, [[gx - 6 * zm, gy], [gx - 3 * zm, gy - h1], [gx + 3 * zm, gy - h1], [gx + 6 * zm, gy]], '#ffc860'); }); }, { emissive: true, bias: .04 }); }
  if (TRS_DICE() < .05 && calm) P.glints(x, y, 10, 1, '#ffe9a0', 14);
  t.posts.forEach(([a, b], i) => {
    const gone = i < t.gone || won, s = t.snap[i], u = clamp(s / .35, 0, 1), k = t.lamp[i], on = i < t.gone;
    if (!gone || u < 1) r.queue((x + a) / 2, (y + b) / 2, 6, g => { const z = r.view.zoom || 1, p = r.w(x + (a - x) * .22 + wob, y + (b - y) * .22, 11 * tl), e = r.w(a - (a - x) * .06, b - (b - y) * .06, 11 * tl); if (gone) RMB_chain(g, e, [lerp(p[0], e[0], .55 * u), p[1] + 15 * z * u * u], (3 + 5 * u) * z, z, 1 - .45 * u); else RMB_chain(g, p, e, 2.6 * z, z); }, { bias: .02 });
    const lit = Math.max(k, 0); if (lit > .02) { const lc = on ? '#ffc860' : '#ff4a2a', f = .9 + .1 * Math.sin(T * 13 + i * 2); L.add(a, b, 20, 46 * f, .8 * lit, { color: lc }); r.queue(a, b, 17, g => { const q = r.w(a, b, 18 * tl), z = r.view.scale; HNA_flame(g, q[0], q[1], (4 + .7 * Math.sin(T * 11 + i)) * z * lit, 1.5 * z * lit, T * 7 + i); }, { emissive: true, bias: .05 }); }
  });
}
for (const [id, rows] of [['ring', ['l.........l', '...........', '...........', '...........', '.....R.....', '...........', '...........', '...........', 'l.........l', '    MMM    ']], ['ring_small', ['l.......l', '.........', '.........', '....R....', '.........', '.........', 'l.......l', '   MMM   ']]])   // (not words)
  def('rooms', id, { rows, put: { R: (L0, x, y, q) => { q.small = id !== 'ring'; return [RMB_ring(L0, x, y, q)]; } }, book: id === 'ring' ? { share: 3, gate: 'up', sizes: ['ring', 'ring_small'], may: L0 => L0.rec.layout !== 'arena' } : undefined });

/* ---------- 2. THE CELL ----------
 * Whoever sits in it is a thing (RMB_captive). st: 0 in there, 1 on the way out, 2 thanking him, 3 going home, 4 gone. who: which of them it is (a look, and later a name) */
const RMB_LOOKS = [
  { hair: 'short', outfit: 'tunic', colors: { skin: '#f0c49c', hair: '#a85a30', cloth: '#d8c898', pants: '#7a6a52', boot: '#5a4230' } }, { hair: 'long', outfit: 'robe', colors: { skin: '#e8b48c', hair: '#4a2c34', cloth: '#c08ab0', pants: '#5a4458', boot: '#5a4230' } },
  { hair: 'bald', outfit: 'tunic', colors: { skin: '#f4cca4', hair: '#e8e0d0', cloth: '#8ab0c4', pants: '#4a5264', boot: '#5a4230' } }, { hair: 'ponytail', outfit: 'tunic', colors: { skin: '#b8805a', hair: '#2a201c', cloth: '#c4cc7a', pants: '#5e5a3a', boot: '#4a3626' } }];
const RMB_CAP = { run: 92, call: 150, bow: .9, says: 2.1, line: .5 };
function RMB_captive(L0, x, y, facing, o = {}) {
  const who = o.who === undefined ? Math.floor(E.hash2(x + 3, y) * 97) : o.who, look = RMB_LOOKS[who % RMB_LOOKS.length], rig = new E.Humanoid(Object.assign({ size: .96, weapon: null, sleeves: 'short' }, look, { colors: Object.assign({}, look.colors) }));
  return addThing(L0, { kind: 'RMB_captive' /* not words */, x, y, z: o.z || 0, r: 5, top: 24, solid: false, hittable: false, keep: true, mapColor: '#8fe3ff', who, rig, S: { name: '' }, near: false, TWL_crowd: true, bubble: null, facing, st: 0, t: 0, vx: 0, vy: 0, to: null, by: null, said: 0, seen: false, call: 1.2, held: !!o.held, seat: facing, home: [x, y], bars: null,
    update(dt, L1) { RMB_captiveStep(this, dt, L1 || ED.L); }, draw(r) { RMB_drawCaptive(this, r); } });
}
const RMB_say = (t, id, secs = 2.4) => { t.bubble = { text: TX(id), t: secs, max: secs }; };
/** let out (by h): to where he is to run first ([x, y]); a deed of the world's */
function RMB_frees(t, h, to) { if (t.st) return; t.by = h; t.to = to; t.st = 1; t.t = 0; MOV.applied = true; handsEvent('found', { h: h || nearestHero(t.x, t.y), what: 'captive' /* not words */, thing: t }); }
function RMB_captiveStep(t, dt, L0) {
  t.t += dt; if (t.bubble && (t.bubble.t -= dt) <= 0) t.bubble = null; if (t.st === 4) return; const h = nearestHero(t.x, t.y), d = h ? Math.hypot(h.x - t.x, h.y - t.y) : 1e9; if (d > 420 && !t.st) return; const rs = { x: t.x, y: t.y, z: t.z, vx: 0, vy: 0, facing: t.facing }, go = t.st;
  if (t.st === 0) {   // (he sits at the back; as he sees somebody he is at the bars, where he is seen between them from every side one looks from)
    const sees = d < RMB_CAP.call && (t.held || L0.map.los(...(t.bars || t.home), h.x, h.y)); if (sees && !t.seen) { t.seen = true; t.call = 0; } if (sees) t.facing = E.approachAng(t.facing, angTo(t, h), dt * 7);
    if (sees && (t.call -= dt) <= 0) { t.call = 5.5; if (t.firstCall && !t.said) { t.said++; say(t, t.firstCall, 2.2); } else RMB_say(t, 'chamber.captive.call_' + (1 + (t.who + t.said++) % 3)); sfxAt('hnd_blade_shield', t, { vol: .35, pitch: 1.5, far: 2 }); }
    const e = t.bars && sees ? t.bars : t.home, l = Math.hypot(e[0] - t.x, e[1] - t.y), v = l > 1 ? Math.min(70, l / Math.max(dt, 1e-4)) : 0, a = Math.atan2(e[1] - t.y, e[0] - t.x); if (v) { t.x += Math.cos(a) * v * dt; t.y += Math.sin(a) * v * dt; rs.vx = Math.cos(a) * v; rs.vy = Math.sin(a) * v; if (!sees) t.facing = E.approachAng(t.facing, a, dt * 9); }
    if (!v || l < 6) Object.assign(rs, !sees ? { sit: true } : (t.t * .9) % 3 < 2.2 ? { act: 'wave', expr: 'shout' } : { act: 'beckon', expr: 'shout' });
  } else if (t.st === 1) {   // (out, bent under the gate, to a step before whoever let him out)
    const e = t.to || [t.x, t.y], a = Math.atan2(e[1] - t.y, e[0] - t.x), l = Math.hypot(e[0] - t.x, e[1] - t.y), v = Math.min(RMB_CAP.run, l / Math.max(dt, 1e-4)); if (l > 1.5) { t.x += Math.cos(a) * v * dt; t.y += Math.sin(a) * v * dt; t.facing = E.approachAng(t.facing, a, dt * 12); rs.vx = Math.cos(a) * v; rs.vy = Math.sin(a) * v; rs.crouch = t.duck ? 1 : 0; } else if (ED.net !== 'client') RMB_thanks(t);
  } else if (t.st === 2) { if (h) t.facing = E.approachAng(t.facing, angTo(t, t.by || h), dt * 9); if (t.t < RMB_CAP.bow) Object.assign(rs, { act: 'bow' }); else Object.assign(rs, { act: t.t < RMB_CAP.says - .5 ? 'joy' : null, pose: t.t < RMB_CAP.says - .5 ? 'cheer' : null, expr: 'happy' }); if (t.t > RMB_CAP.says && ED.net !== 'client') RMB_goesHome(t); }
  else if (t.st === 3) { rs.pose = 'cast'; if (t.t > RMB_CAP.line) { t.st = 4; t.mapColor = null; t.hidden = true; } }
  if (t.hidden) return;   // A named delver's figure now belongs to the one who let them out (54e-scenes.js).
  rs.x = t.x; rs.y = t.y; rs.facing = t.facing; if (go) rs.z = t.z = Math.max(0, t.z - dt * 60); t.rig.update(dt, rs);
}
/** he bows, throws his arms up, and what he has is his who let him out (each hero of a party has some) */
function RMB_thanks(t) { if (t.st >= 2) return; t.st = 2; t.t = 0; RMB_say(t, 'chamber.captive.thanks_' + (1 + t.who % 4), 2.6); sfxAt('hnd_coins', t); TRS_quiet(() => P.glints(t.x, t.y, 14, 8, '#ffe9a0', 14)); handsEvent('freed', { thing: t, by: t.by || nearestHero(t.x, t.y), why: 'friend' }); RMB_pays(t.x, t.y, t.by, { items: 1, first: 1, boost: .3, heap: .6, piles: 4, flask: .8, wide: 2.2, up: 110 }); }
/** a page out of his boot, and he is drawn into a line of light */
function RMB_goesHome(t) { if (t.st >= 3) return; t.st = 3; t.t = 0; sfxAt('hnd_page', t); sfxAt('warp', t, { vol: .5, pitch: 1.1 }); TRS_quiet(() => { P.ring(t.x, t.y, 3, 26, '#8fe3ff', .4); P.glints(t.x, t.y, 14, 12, '#dff8ff', 22); }); }
function RMB_drawCaptive(t, r) {
  if (t.st === 4 || !r.visible(t.x, t.y, t.z, 30, 60, 30)) return; if (t.st < 2 && t.bars) L.add(t.x + 3, t.y + 5, 18, 34, .85, { color: '#ffe0b0' }); const u = t.st === 3 ? clamp(t.t / RMB_CAP.line, 0, 1) : 0;
  if (u < .6) { if (u > 0) { r.shadow(t.x, t.y, 5 * (1 - u), .4); r.actor(t.x, t.y, t.z, (g, ox, oy) => t.rig.draw(g, ox, oy, r.view), { outline: true, alpha: 1 - u / .6, flash: '#dff8ff' }); } else drawNPC(t, r); }
  if (u > 0) { L.add(t.x, t.y, 16, 60, 1 - u, { color: '#8fe3ff' }); r.queue(t.x, t.y, 0, g => { const z = r.view.zoom || 1, [a, b] = r.w(t.x, t.y, 0), w = 5 * (1 - u) * z, h = (34 + 60 * u) * z; px.glow(g, 1); px.blend(g, .8 * (1 - u), 'add', () => { px.rect(g, a - w, b - h, 2 * w, h, '#8fe3ff'); px.rect(g, a - w * .4, b - h, Math.max(1, .8 * w), h, '#ffffff'); }); }, { emissive: true, bias: .1 }); }
}
def('rooms', 'cell', { rows: ['b...j', '..P..', '.....', ' MM  '],   // (not words: its plan, a letter a cell)
  put: {
  P: (L0, x, y, q) => { RMB_shape(L0, 'emberdeep:bedroll' /* not words */, x + (q.side === 'W' ? 0 : -18), y + (q.side === 'W' ? -18 : -8), .2, .62); q.who = RMB_captive(L0, x, y, q.side === 'W' ? 0 : Math.PI / 2); return [q.who]; },
  j: (L0, x, y) => { const p = RMB_prop(L0, 'candle' /* not words */, x, y, { size: 1.5 }); addThing(L0, { kind: 'RMB_glow' /* not words */, x, y, r: 3, solid: false, hittable: false, keep: true, draw(r) { if (r.visible(this.x, this.y, 0, 60, 60, 60)) L.add(this.x, this.y, 10, 62 + 3 * Math.sin(game.time * 7 + this.x), .8, { color: '#ffc070' }); } }); return [p]; }   // (a jailer's candle, and light enough to see who sits there)
}, book: { share: 3, gate: 'shut', like: 'gibbet', after(L0, q) { const t = q.who, g = q.gate; t.bars = [g.x - 11 * g.out[0] - 7 * g.out[1], g.y - 11 * g.out[1] - 7 * g.out[0]]; Object.defineProperty(g, 'stays', { get: () => !t.st }); g.waits = () => !t.st || t.st > 1; g.borne = h => { const [x, y] = RMB_at(q, 0, -34); t.duck = true; RMB_frees(t, h, [x + (h.x > x ? -9 : 9) * (q.side === 'N' ? 1 : 0), y + (h.y > y ? -9 : 9) * (q.side === 'W' ? 1 : 0)]); }; g.dim = () => t.st < 2 && t.seen; g.line = 'chamber.prompt.cell'; g.verb = 'chamber.verb.cell'; } } });

/* ---------- 4. THE VAULT ----------
 * Rock till its door has had what it asks for (48d-gates.js: def('deeds')); then a small chamber, and in it what was worth it */
def('rooms', 'vault', { rows: ['cu..uc', '......', '..T...', 'k....b', '  MM  '],   // (not words: its plan, a letter a cell)
  put: { T: (L0, x, y, q) => [RMB_chest(L0, ...RMB_before(q, x, y), 'vault' /* not words */, q, 1.25)] }, book: { share: 4, seal: true, may: L0 => RMB_mechs(L0).length > 0 } });

/* ---- the ring in a chamber the level has anyway: a boss's hall has no rock to spare beside the way, and two vaults with one door each ---- */
/** the doorways of a room of the level's: each a run of open cells just outside its walls, { cells, side }; null where one is too wide for a gate */
function RMB_doors(L0, rm) {
  const m = L0.map, out = [], runs = (n, at, side) => { let run = []; for (let i = 0; i <= n; i++) { const c = i < n ? at(i) : null; if (c && m.walkable(c[0], c[1])) run.push(c); else if (run.length) { out.push({ cells: run, side }); run = []; } } };
  runs(rm.w, i => [rm.x + i, rm.y + rm.h], 'N'); runs(rm.w, i => [rm.x + i, rm.y - 1], 'S'); runs(rm.h, i => [rm.x + rm.w, rm.y + i], 'W'); runs(rm.h, i => [rm.x - 1, rm.y + i], 'E'); return out.length && out.every(d => d.cells.length < 4) ? out : null;
}
function RMB_ringIn(L0, R, W) {
  const all = R.shuffle(L0.rooms.slice(1)).filter(rm => rm.kind !== 'arena' && rm !== L0.rooms[0] && rm.w >= 8 && rm.h >= 7 && !(L0.exit.x > rm.x * T16 && L0.exit.x < (rm.x + rm.w) * T16 && L0.exit.y > rm.y * T16 && L0.exit.y < (rm.y + rm.h) * T16));
  for (const rm of all) {
    const D = RMB_doors(L0, rm), m = L0.map, at = (i, j) => (rm.y + j) * L0.w + rm.x + i, inside = o => o.x > rm.x * T16 && o.x < (rm.x + rm.w) * T16 && o.y > rm.y * T16 && o.y < (rm.y + rm.h) * T16; if (!D || D.length > 2) continue; let mid = null, bs = -1;
    // (its middle where the floor is whole: no lava, nothing that stands or blows there; a low wall in the way of it goes)
    for (let j = 6; j <= 2 * rm.h - 6; j++) for (let i = 6; i <= 2 * rm.w - 6; i++) {
      const x = (rm.x + i / 2) * T16, y = (rm.y + j / 2) * T16; let ok = true; for (let b = 0; b < rm.h && ok; b++) for (let a = 0; a < rm.w && ok; a++) if (m.floorTags[at(a, b)] && Math.hypot((rm.x + a + .5) * T16 - x, (rm.y + b + .5) * T16 - y) < 44) ok = false;
      if (!ok || L0.things.some(t => !t.dead && t.kind !== 'deco' && inside(t) && Math.hypot(t.x - x, t.y - y) < 40 + (t.r || 4))) continue; const s = 9 - Math.hypot(i - rm.w, j - rm.h); if (s > bs) { bs = s; mid = [x, y]; }
    }
    if (!mid) continue; const [x, y] = mid, cells = [], low = []; for (let j = 0; j < rm.h; j++) for (let i = 0; i < rm.w; i++) { const cx = rm.x + i, cy = rm.y + j; cells.push({ cx, cy, ch: '.' }); if (m.cell(cx, cy) && Math.hypot((cx + .5) * T16 - x, (cy + .5) * T16 - y) < 56) low.push({ cx, cy, wall: 0 }); } if (low.length) changeFloor(L0, low, { force: true });
    const q = { id: 'ring', kind: 'made' /* not words */, side: D[0].side, x: rm.x, y: rm.y, w: rm.w, h: rm.h, cells, mouth: [], made: [], small: rm.h < 10, open: true, mid, door: [(D[0].cells[0][0] + .5) * T16, (D[0].cells[0][1] + .5) * T16] };
    for (const p of L0.props) if (!(p.z > 0) && Math.hypot(p.x - x, p.y - y) < 54) p.hidden = true; for (const t of L0.things) if (t.kind === 'deco' && inside(t) && Math.hypot(t.x - x, t.y - y) < 54) { t.hidden = true; t.solid = false; }   // (who lives there stays, and has to be dealt with first)
    RMB_pave(L0, cells); q.gates = D.map(d => GAT_gate(L0, d.cells, d.side, { up: true })); RMB_ring(L0, x, y, q); addThing(L0, { kind: 'RMB_keep' /* not words */, x, y, r: 46, hidden: true, solid: false, hittable: false, keep: true }); return q;
  }
  return null;
}
def('rooms', 'ring_vault', { rows: [' '],   // (not words: its plan, a letter a cell)
  book: { like: 'ring', share: 5, may: L0 => L0.rec.layout === 'arena', lay: RMB_ringIn } });

/* ---------- who lives there: a pack about something of its own ----------
 * A kind of act for each way of being at home: abed, throned, bends (the knee), smiths, guards. They are up, all of the pack at once, as one of them is struck or a hero in sight comes within `near` of one. (Where the packs at rest are,
 * 33a-at-rest.js, their sleepers may take the place of these) */
/** the kinds of this depth that are persons, and can lie, sit and kneel */
function RMB_people(L0) { const d = L0.depth || 1, ids = ((L0.rec && L0.rec.pool) || []).filter(id => { const A = REG.archetypes[id]; return A && (!A.body || A.body === 'humanoid' /* not words */) && !A.noPack && !A.takedown && (A.minDepth || 1) <= d + 1 && (A.mass || 1) <= 2.5; }); return ids.length ? ids : ['husk', 'skeleton']; }
/** foe id at (x, y), about `as` (an act of the kinds under here; null: about nothing); o: spawnMonster's, near */
function RMB_foe(L0, q, id, x, y, facing, as, pack, o = {}) {
  const m = spawnMonster(id, x, y, Object.assign({ instant: true }, o)); if (!m) return null; m.pack = pack; m.homeX = x; m.homeY = y; m.facing = facing; (q.foes || (q.foes = [])).push(m); if (as && foeAct(m, { name: as, near: o.near || 40 })) { m.hear = OPN_deaf; m.RMB_was = [as, o.near || 40, x, y, facing]; } return m;
}
const RMB_HOME = { abed: m => { RMB_shuts(m, true); return { asleep: 'sleeps' /* not words */ }; }, throned: () => ({ seat: 9, expr: 'angry' /* not words */ }), bends: () => ({ pose: 'kneel', expr: null, lookAt: null }), smiths: () => null, guards: () => ({ act: 'wait' }) };
/** who sleeps has its eyes shut: they do not burn meanwhile (on every copy: as it is posed, and once it is up) */
function RMB_shuts(m, on) { const o = m.rig && m.rig.o; if (!o || !!m.RMB_eyes === on) return; if (on) { if (!o.eyeGlow) return; m.RMB_eyes = o.eyeGlow; o.eyeGlow = null; } else { o.eyeGlow = m.RMB_eyes; m.RMB_eyes = null; } }
/** is m at home still (rests: as the packs at rest have it, where they are) */
const RMB_home = m => !!m.act && (RMB_HOME[m.act.name] !== undefined || m.act.name === 'rests');
for (const id in RMB_HOME) def('foeActs', id, { rank: 1, noMind: true, noPush: true,
  update(dt, m, a) {
    if (!m.ai.aware && !OPN_hurt(m) && !standing().some(h => Math.hypot(h.x - m.x, h.y - m.y) < a.near && !(h.act && h.act.quiet) && ED.L.map.los(m.x, m.y, h.x, h.y))) { if (id === 'smiths') RMB_smithing(m, a, dt); return true; }
    RMB_rouse(m); return false; },
  end(why, m) { if (m.hear === OPN_deaf) m.hear = undefined; if (why === 'dead') RMB_rouse(m); },
  show: id === 'abed' ? RMB_snores : undefined,
  wear: Object.assign({ rig: RMB_HOME[id] }, id === 'bends' ? { near: () => ({ pose: null, praying: 1 }) } : null) });   // (on both knees, their heads down, where he is near enough to see it)
/** a sleeper's breath, in and out, and now and then a letter of its sleep */
function RMB_snores(dt, m) {
  const was = m.RMB_br === undefined ? m.ph * 3.1 % 1 : m.RMB_br, k = m.RMB_br = was + dt / 3.4, h = nearestHero(m.x, m.y), d = h ? Math.hypot(h.x - m.x, h.y - m.y) : 1e9; if (d > 170) return; const at = q => Math.floor(was - q) < Math.floor(k - q);
  if (at(0) && (m.ph * 7 | 0) % 2 === 0) sfxAt('hnd_breath_in', m, { pitch: .5, vol: .55 }); if (at(.42)) { if ((m.ph * 7 | 0) % 2 === 0) sfxAt('hnd_breath_out', m, { pitch: .55, vol: .5 }); TRS_quiet(() => P.add({ kind: 'text', x: m.x + 3, y: m.y, z: 12, vx: 3, vz: 9, g: 0, max: 1.7, text: 'z' /* not words: the sign of sleep */, color: '#a9c4ff', scale: 1 })); }
}
BUS.on('step', e => { if (!e.L || !e.L.RMB) return; for (const m of ED.foes) if (m.RMB_eyes && !(m.act && m.act.name === 'abed')) RMB_shuts(m, false); RMB_lets(e.L, e.dt); }, 'global');
/** those of q's who are at home still are so again, when he comes back by the town's portal (30-foe-acts.js: a depth that is left ends every act in it) */
function RMB_again(q) { for (const m of q.foes || []) if (m.alive && !m.act && !m.ai.aware && !OPN_hurt(m) && m.RMB_was) { [m.x, m.y, m.facing] = m.RMB_was.slice(2); if (foeAct(m, { name: m.RMB_was[0], near: m.RMB_was[1] })) m.hear = OPN_deaf; } }
/** everybody of m's pack is up at once */
function RMB_rouse(m) { if (ED.net === 'client') return; for (const q of ED.foes) { if (q.pack !== m.pack || !q.alive) continue; q.ai.aware = true; q.cool = Math.max(q.cool || 0, .3 + .12 * ((q.ph || 0) % 4)); if (q !== m && RMB_HOME[(q.act || q).name] !== undefined) endFoeAct(q); } if (!m.RMB_said) { for (const q of ED.foes) if (q.pack === m.pack) q.RMB_said = true; sfxAt('hnd_growl', m, { far: 1.5 }); sfx('blip', { vol: .4, pitch: .7 }); } }

/* ---------- 5. THE BARRACKS ASLEEP ----------
 * Two rows of pallets, somebody on each, a candle burning down, and what they have got together at the far end. Down the middle, at a walk or a run, he wakes nobody: whoever comes within a hand's breadth of a bed, or strikes, or throws a lid open has all of them up.
 * Its grate hangs open, and beside it is a lever: they may be shut in as they sleep, or be under it as they come out */
def('rooms', 'barracks', { rows: ['jB.B.B.B.T', '..........', '..........', '.D.D..D.D.', '    MM    '],   // (not words: its plan, a letter a cell)
  put: {
  B: (L0, x, y, q) => RMB_bed(L0, q, x, y, 1), D: (L0, x, y, q) => RMB_bed(L0, q, x, y, -1), T: (L0, x, y, q) => [RMB_chest(L0, x, y, 'plain', q)]
}, book: { share: 3, gate: 'up', works: 'lever', after(L0, q) { RMB_beds(L0, q); } } });
/** a pallet with its pillow to the wall behind it: s 1, the wall furthest from the door, -1 the one the door is in; its blanket of some dye */
const RMB_DYES = [['#5a3a40', '#7a4a4c'], ['#3e4a42', '#5c6a52'], ['#40405a', '#5e6080'], ['#5a4a32', '#7c6844']];
function RMB_bed(L0, q, x, y, s) {
  const a = q.side === 'W' ? (s > 0 ? 0 : Math.PI) : s > 0 ? Math.PI / 2 : -Math.PI / 2, [b, c] = RMB_DYES[Math.floor(E.hash2(x, y) * RMB_DYES.length)], p = RMB_shape(L0, 'rmb:pallet' /* not words */, x, y, a, 1, { b: b + ' cloth' /* not words */, s: c }); p.so.bias = -9; (q.beds || (q.beds = [])).push([x, y, a]); return [];
}
/** somebody on each. A sleeper lies across the way it faces, its head to its left */
function RMB_beds(L0, q) {
  const ids = RMB_people(L0), main = rnd.pick(ids), pack = ++spawnPack.n, all = []; for (const [x, y, a] of q.beds) { const m = RMB_foe(L0, q, rnd.chance(.75) ? main : rnd.pick(ids), x, y, a - Math.PI / 2, typeof RST_put === 'function' ? null : 'abed' /* not words */, pack, { near: 15 }); if (m) all.push(m); } if (all[0]) all[0].packLead = true;
  if (typeof RST_pack === 'function' && typeof RST_put === 'function' && typeof RST_stills === 'function') { const P1 = RST_pack(L0, all, 'beds' /* not words */, ...RMB_mid(q)); for (const m of all) RST_put(P1, m, 'sleeps' /* not words */, m.x, m.y, m.facing); RST_stills(P1); }   // (the packs at rest, where they are: what they hear, how they start up, and who may be had asleep)
}
/** a chest of 54-treasure.js' in a room of this book */
function RMB_chest(L0, x, y, what, q, size = 1) { const S = TRS_of(L0), t = addThing(L0, TRS_chest(x, y, what, q.side === 'W' ? 0 : Math.PI / 2, size)); S.chests.push(t); S.all++; addUse(L0, TRS_lidUse(t)); return t; }
BUS.on('opened', e => { const t = e.thing, L0 = ED.L; if (t && t.kind === 'GAT_seal' && L0 && L0.RMB && L0.RMB.rooms.includes(t.q)) RMB_counts(L0, t.q, true); if (!t || t.kind !== 'TRS_chest' || t.lifted || !L0 || !L0.RMB || ED.net === 'client') return; for (const q of L0.RMB.rooms) if (q.page === 'barracks' && RMB_in(q, t)) { const m = (q.foes || []).find(k => k.alive && RMB_home(k)); if (m) RMB_rouse(m); } }, 'global');   // (a lid flung open; one that both hands have lifted nobody hears)

/* ---------- 6. THE THRONE ----------
 * A cloth down the middle, his own on their knees to both sides of it, and at its end somebody with a crown on, who has seen him come. He gets up when he likes */
E.addAssets({ set: 'rmb', format: 1, shapes: {
  plinth: { mats: { a: '#6a6280 speck amount=.1', b: '#4a4460 speck amount=.1' }, parts: [['box', 'b', [0, 0, 0], [18, 17, 2.6]], ['box', 'a', [0, 0, 2.6], [14, 13, 7.6]], ['box', 'b', [0, 0, 10.2], [17, 16, 2.6]], ['mirror', 'x', ['box', 'a', [5.4, 1, 12.8], [4.4, 9, 2.8]]], ['mirror', 'x', ['box', 'b', [5.4, -2, 15.6], [4.6, 4.6, 1]]], ['box', 'a', [5.4, -2, 16.6], [3.8, 3.8, 5.4]], ['box', 'a', [-5.4, -2, 16.6], [3.8, 3.8, 2.2]]] },
  pallet: { mats: { d: '#4a3424 planks', b: '#5a3a40 cloth', p: '#b8a888 cloth', s: '#7a4a4c' }, parts: [['box', 'd', [0, 0, 0], [13.6, 27, .8]], ['box', 'b', [0, .4, .8], [11.6, 24.6, .7]], ['box', 'p', [0, -9.8, 1.3], [8.4, 4.4, 1.5]], ['box', 's', [0, 10, 1.3], [12, 5, 1]]] },
  throne: { mats: { a: '#5a5470 speck amount=.1', b: '#3c3650 speck amount=.1', g: '#d8a038 metal', c: '#8a2a3a cloth' }, parts: [['box', 'b', [0, 0, 0], [22, 20, 2.4]], ['box', 'a', [0, -1, 2.4], [15, 13, 6]], ['box', 'c', [0, .4, 8.4], [11, 10, 1]], ['box', 'a', [0, -6.6, 2.4], [15, 3, 26]], ['box', 'c', [0, -4.9, 9.4], [9.4, .8, 15]], ['mirror', 'x', ['box', 'a', [6.7, 0, 8.4], [2.4, 11, 4.6]]], ['mirror', 'x', ['ball', 'g', [6.7, 5, 14], 1.9]], ['mirror', 'x', ['box', 'b', [6.4, -6.6, 28.4], [3, 3.6, 5]]], ['ball', 'g', [0, -6.4, 31], 2.6], ['mirror', 'x', ['ball', 'g', [6.4, -6.6, 34.4], 1.3]]] },
  forge: { params: { l: 1 }, mats: { a: '#6a5a52 bricks', b: '#3a302c', c: '#ff7a2a none glow=1', h: '#ffd060 none glow=1', i: '#4a4e5c metal' }, make: ({ l }) => [['box', 'a', [0, 0, 0], [26, 15, 9]], ['box', 'b', [0, 1.4, 9], [20, 9, .6]], ['box', 'c', [0, 1.4, 9.4], [18, 7.4, .6 + .3 * l]], ['box', 'h', [-2 + l, 1.6, 9.8], [9, 3.6, .7]], ['box', 'a', [0, -6, 9], [26, 3.4, 17]], ['prism', 'a', [0, -5, 26], [[-13, 0], [13, 0], [6, 9], [-6, 9]], 6, { axis: 'y' }], ['box', 'a', [0, -5, 34], [10, 6, 7]], ['mirror', 'x', ['box', 'a', [11.6, 1, 9], [2.8, 11, 3]]]] },
  pedestal: { mats: { a: '#7a7290 speck amount=.1', b: '#4a4460 speck amount=.1' }, parts: [['box', 'b', [0, 0, 0], [12, 12, 2.4]], ['box', 'a', [0, 0, 2.4], [8, 8, 7]], ['box', 'b', [0, 0, 9.4], [10.4, 10.4, 1.8]]] },
  idol: { mats: { g: '#e8b23a metal', d: '#a86a18 metal', r: '#ff4a5a none glow=1' }, parts: [['cyl', 'd', [0, 0, 0], 3, 1.4], ['lathe', 'g', [0, 0, 1.4], [[2.4, 0], [3.2, 2], [2.6, 4.6], [1.4, 5.4], [0, 5.6]], { seg: 10 }], ['ball', 'g', [0, 0, 8.6], 2.7], ['mirror', 'x', ['box', 'g', [3, .4, 3], [1.2, 1.4, 3.4]]], ['mirror', 'x', ['box', 'r', [1.1, 2.4, 8.4], [.9, .6, .9]]], ['mirror', 'x', ['box', 'd', [2.4, 0, 9.6], [1, 1.2, 3]]]] },
  lectern: { mats: { w: '#6a4a30 planks', d: '#3c281c', p: '#f4ead0', c: '#7a2a3a', g: '#ffe9a0 none glow=1' }, parts: [['box', 'd', [0, 0, 0], [9, 8, 1.6]], ['box', 'w', [0, 0, 1.6], [3, 3, 10]], ['group', [0, 0, 12], [24, 0, 0], [['box', 'w', [0, 0, 0], [13, 10, 1.2]], ['box', 'c', [0, 0, 1.2], [11, 8, .6]], ['mirror', 'x', ['box', 'p', [2.7, 0, 1.8], [5, 7, .7]]], ['mirror', 'x', ['box', 'g', [2.7, .4, 2.5], [3.6, 4.6, .15]]]]]] },
  shelves: { mats: { w: '#5a3e2a planks', d: '#2e1e14', a: '#8a3a3a', b: '#3a5a7a', c: '#6a7a3a', e: '#b08a4a', f: '#7a4a7a' }, parts: [['box', 'd', [0, -2.4, 0], [15.6, 1, 31]], ['mirror', 'x', ['box', 'w', [7.4, 0, 0], [1, 6, 32]]], ...[0, 7.6, 15.2, 22.8, 30.4].map(z => ['box', 'w', [0, 0, z], [15.6, 6, 1]]), ...[1, 8.6, 16.2, 23.8].flatMap((z, j) => Array.from({ length: 6 }, (_, i) => (i * 7 + j * 5) % 11 === 3 ? null : ['box', 'abcef'[(i * 3 + j * 2) % 5], [-5.8 + i * 2.3, .3, z], [1.9, 4, 4.4 + ((i * 5 + j * 3) % 4) * .5]]).filter(Boolean))] },
  crane: { mats: { w: '#6a4a30 planks', i: '#4a4e5c metal', d: '#3c281c' }, parts: [['box', 'd', [0, 0, 0], [9, 9, 3]], ['box', 'w', [0, 0, 3], [4, 4, 45]], ['box', 'w', [0, 21, 45], [3.4, 50, 3.6]], ['group', [0, 2, 26], [-42, 0, 0], [['box', 'w', [0, 0, 0], [2.6, 2.6, 26]]]], ['box', 'i', [0, 43, 43.4], [4.4, 3, 6]], ['box', 'i', [0, 0, 47], [5.4, 5.4, 2.6]]] }
} });
RMS_GROUND['|'] = { wall: 0, tag: 'runner' /* not words */ };
def('rooms', 'throne', { rows: ['l..T..l', '...|...', '.G.|.G.', '...|...', '.G.|.G.', '...|...', '.G.|.G.', '  MMM  '],   // (not words: its plan, a letter a cell)
  put: {
  T: (L0, x, y, q) => { const a = q.side === 'W' ? 0 : Math.PI / 2; q.seat = [x, y, a]; addThing(L0, { kind: 'RMB_throne' /* not words */, x, y, r: 7, top: 30, solid: false, hittable: false, keep: true, mapColor: '#ffd36a', a, mats: GAT_stone(-.04), draw(r) { r.shape('rmb:throne', this.x, this.y, 0, { facing: this.a, mats: this.mats }); L.add(this.x + Math.cos(this.a) * 16, this.y + Math.sin(this.a) * 16, 20, 60, .6, { color: '#ffd9a0' }); } }); return []; },
  G: (L0, x, y, q) => { (q.guards || (q.guards = [])).push([x, y]); return []; }
}, book: { share: 3, after(L0, q) {
  const ids = RMB_people(L0), R1 = ['knight', 'husk', 'skeleton', 'duelist', 'monk'].filter(k => ids.includes(k)), king = R1[0] || ids[0], pack = ++spawnPack.n, [x, y, a] = q.seat, lead = RMB_foe(L0, q, king, x + Math.cos(a) * 2, y + Math.sin(a) * 2, a, 'throned', pack, { elite: 2, near: 62 }); if (lead) { lead.packLead = true; q.king = lead; if (lead.rig && lead.rig.o) lead.rig.o.hat = { style: 'crown', color: '#ffd36a' }; }
  const guard = rnd.pick(ids.filter(k => k !== 'cultist')) || king; for (const [gx, gy] of q.guards) { const c = q.side === 'W' ? [gx, y] : [x, gy]; RMB_foe(L0, q, guard, gx, gy, Math.atan2(c[1] - gy, c[0] - gx), 'bends', pack, { near: 34 }); }
} } });

/* ---------- 7. THE IDOL AND THE BOULDER ----------
 * A passage with a groove down its floor, bones in it, and at its end something of gold. Who takes it hears a stone go: the boulder that lay behind it comes down after him, out through the mouth and on, over whoever has come running at the
 * noise. He is faster, if he goes at once; there are two pairs of niches; and a roll takes him through under it. While it lies there nobody walks where it is (RMB_lies) */
const RMB_ROCK = { r: 19, scale: 2.1, wait: .95, acc: 190, top: 168, from: 40 };
function RMB_idol(L0, x, y, q) {
  const [ox, oy] = RMS_OUT[q.side], t = addThing(L0, { kind: 'RMB_idol' /* not words */, x, y, r: 6, top: 22, solid: true, hittable: true, keep: true, mapColor: '#ffd36a', q, st: 0, t: 0, by: null, a: q.side === 'W' ? 0 : Math.PI / 2, mats: GAT_stone(.08), rock: { x: x - ox * RMB_ROCK.from, y: y - oy * RMB_ROCK.from, v: 0, went: 0, on: 0, hit: new Set() }, out: [ox, oy],
    onHit(hit) { const h = heroOf(hit && hit.src); if (!this.st && h) RMB_taken(this, h); }, update(dt, L1) { RMB_idolStep(this, dt, L1 || ED.L); }, draw(r) { RMB_drawIdol(this, r); } });
  addUse(L0, { thing: t, r: 12, text: () => TX('chamber.prompt.idol'), verb: () => TX('chamber.verb.idol'), can: () => !t.st, bot: () => false, press: h => { RMB_grabs(h, t); return true; } }); return t;
}
/** the floor its stone lies on is barred for as long as it lies there, or he walked into the middle of it: on every copy, each its own (17-hands.js, 4) */
function RMB_lies(L0, t, on) { const b = t.rock, C = t.q.cells.filter(c => Math.hypot((c.cx + .5) * T16 - b.x, (c.cy + .5) * T16 - b.y) < RMB_ROCK.r).map(c => ({ cx: c.cx, cy: c.cy, block: on })); HND.told++; try { changeFloor(L0, C, { paint: false, force: true }); } finally { HND.told--; } }
/** both hands on it, and it is his: a quarter of a second */
function RMB_grabs(h, t) {
  const face = angTo(h, t); let done = false; startAction(h, { name: 'RMB_grab' /* not words */, atUse: t.use, cancel: true, moveK: 0, face, rig: {}, update(dt) { this.t += dt; h.vx *= .5; h.vy *= .5; const w = Math.sin(Math.min(1, this.t / .26) * Math.PI), p = [t.x, t.y, 16 * MOV_tall(game.view)]; this.rig = Object.assign({ expr: 'happy' }, E.contact('handR', p, w), E.contact('handL', p, w)); if (!done && this.t > .13) { done = true; if (!t.st) asWorld(() => RMB_taken(t, h), t.use); this.free = true; } return this.t < .26; } });
}
/** it is off its foot: what it was worth, a click, and a second later the stone is loose. Whoever hears that comes running */
function RMB_taken(t, h) {
  if (t.st) return; t.st = 1; t.t = 0; t.by = h; MOV.applied = true; RMB_lifted(t); if (ED.net === 'client') return; RMB_pays(t.x, t.y, h, { items: 2, first: 2, boost: .7, heap: 1.6, piles: 6, wide: 2.2 });
  const L0 = ED.L, [mx, my] = RMB_at(t.q, 0, -46), ids = RMB_people(L0), id = rnd.pick(ids), pack = ++spawnPack.n; game.after(.5, () => { if (ED.L !== L0) return; let n = 0; for (let k = 0; k < 60 && n < 6; k++) { const a = rnd() * TAU, d = 8 + rnd() * 34, x = mx + Math.cos(a) * d, y = my + Math.sin(a) * d; if (!botWalkable(L0, x, y) || RMB_in(t.q, { x, y })) continue; const m = spawnMonster(id, x, y, {}); if (!m) continue; n++; m.pack = pack; m.homeX = x; m.homeY = y; m.ai.aware = true; } });
}
function RMB_lifted(t) { TRS_cardOff(t.x, t.y); sfxAt('hnd_lock', t, { pitch: .6 }); sfx('secret', { vol: .5, vary: 0 }); TRS_quiet(() => { P.glints(t.x, t.y, 20, 16, '#ffe9a0', 20); P.ring(t.x, t.y, 3, 34, '#ffd36a', .4); }); game.after(.32, () => { sfxAt('hnd_stone_grind', t, { far: 2, pitch: .7 }); sfxAt('bos_rumble', t, { vol: .8 }); shake(3); }); }
function RMB_idolStep(t, dt, L0) {
  t.t += dt; const K = RMB_ROCK, b = t.rock, [ox, oy] = t.out; if (t.st === 0 || t.st > 2) { if (t.st === 3) b.gone = (b.gone || 0) + dt; return; }
  if (t.st === 1) { b.on = clamp(t.t / K.wait, 0, 1); TRS_quiet(() => { if (Math.random() < dt * 30) P.dust(b.x + TRS_r(-12, 12), b.y + TRS_r(-12, 12), TRS_r(10, 34), 1, { speed: 12 }); }); if (t.t >= K.wait) { RMB_lies(L0, t, false); t.st = 2; t.solid = false; t.hittable = false; b.v = 30; sfxAt('hnd_pillar_go', b, { far: 2 }); shake(4); } return; }
  b.v = Math.min(K.top, b.v + K.acc * dt); b.x += ox * b.v * dt; b.y += oy * b.v * dt; b.went += b.v * dt; if (sfxRun(b, 'hnd_roll', b.went, 26, b.v / K.top)) shake(1.6); TRS_quiet(() => { if (Math.random() < dt * 40) P.dust(b.x - ox * 14 + oy * TRS_r(-14, 14), b.y - oy * 14 + ox * TRS_r(-14, 14), 0, 1, { speed: 26 }); });
  if (b.went > K.from - 8 && !b.over) { b.over = true; TRS_quiet(() => TRS_pieces(t.x, t.y, 8, RMS_stones(8, 6), Math.atan2(oy, ox), 80)); sfxAt('hnd_burst_clay', t, { pitch: .6 }); }   // (the foot of it goes under)
  if (ED.net !== 'client') RMB_rolls(t, L0); const m = L0.map, ax = b.x + ox * (K.r - 2), ay = b.y + oy * (K.r - 2), c = m.cell(Math.floor(ax / T16), Math.floor(ay / T16)), tg = m.floorAt(b.x, b.y); if (c > 0 || tg === 'pit' || tg === 'deep' || b.went > 900) RMB_bursts(t, tg);
}
/** whom it goes over: a hero is thrown flat by it, unless he rolls through; a foe is under it, once each */
function RMB_rolls(t, L0) {
  const b = t.rock, K = RMB_ROCK, ang = Math.atan2(t.out[1], t.out[0]), by = t.by || nearestHero(b.x, b.y);
  for (const m of ED.foes) if (m.alive && !(m.spawnT > 0) && !b.hit.has(m) && (m.z || 0) < 24 && Math.hypot(m.x - b.x, m.y - b.y) < K.r + m.r * .7) { b.hit.add(m); if (!by) continue; const big = m.boss || (m.mass || 1) > 2.5; if (!big) m.lies = { lie: 'back' /* not words */ }; dealDamage(m, heroHit(by, TUNE.boulderCrush, { tags: ['aoe', 'boulder'], kb: 90, extra: { ang: ang + (Math.random() - .5) * .8, stun: 1, fells: true, pins: !big } })); TRS_quiet(() => { P.impact(m.x, m.y, 8, 8, '#ffe6d8'); P.dust(m.x, m.y, 0, 5, { speed: 40 }); }); sfxAt('hnd_body_body', m); game.freeze(.03); }
  for (const k of L0.things) if (!k.dead && k !== t && (k.kind === 'TRS_break' || k.kind === 'keg') && !b.hit.has(k) && Math.hypot(k.x - b.x, k.y - b.y) < K.r + (k.r || 5)) { b.hit.add(k); hitThing(k, { src: by, amount: 99, tags: ['body' /* not words */, 'boulder'], ang }); }   // (what breaks, breaks under it, and a powder keg does what it does)
  for (const h of ED.heroes) if (h.alive && !h.dead && !b.hit.has(h) && !heroDodges(h, 0) && !(h.inv > 0) && (h.z || 0) < 20 && Math.hypot(h.x - b.x, h.y - b.y) < K.r + h.r * .4) { b.hit.add(h); const s = (h.x - b.x) * t.out[1] + (h.y - b.y) * t.out[0] >= 0 ? 1 : -1; dealDamage(h, { src: null, amount: h.maxHp * TUNE.boulderHit, el: 'phys', kb: 170, ang: ang + s * (t.out[1] ? -1 : 1) * .7, knockdown: true, leaves: 1 }); }
}
/** a wall stops it, and it is in pieces (or it goes down where there is no floor) */
function RMB_bursts(t, tg) { const b = t.rock; t.st = 3; b.gone = 0; b.fell = tg === 'pit' || tg === 'deep'; t.mapColor = null; if (b.fell) { sfxAt('hnd_body_water', b, { pitch: .6 }); return; } shake(7); game.freeze(.05); sfxAt('hnd_pillar_land', b, { far: 3 }); TRS_quiet(() => { TRS_pieces(b.x, b.y, 14, RMS_stones(14, 11), null, 130, 6); P.dust(b.x, b.y, 4, 26, { speed: 90, size: 2.4 }); P.smoke(b.x, b.y, 10, 6, { size: 6, color: '#7a7284', dark: '#3a3444', light: '#c8bccc' }); P.ring(b.x, b.y, 8, 70, '#e8dcc0', .4); }); }
function RMB_drawIdol(t, r) {
  const b = t.rock, K = RMB_ROCK, [ox, oy] = t.out, T = game.time; if (t.st < 2 && r.visible(t.x, t.y, 0, 30, 60, 30)) {
    r.shape('rmb:pedestal', t.x, t.y, t.st ? -Math.min(2.4, t.t * 9) : 0, { facing: t.a, mats: t.mats }); if (!t.st) { const p = .5 + .5 * Math.sin(T * 2.2); r.shape('rmb:idol', t.x, t.y, 11.2 * (r.view.pitchDeg >= 70 ? MOV_tall(r.view) : 1), { facing: t.a, scale: 1.15, shadow: false }); L.add(t.x + ox * 5, t.y + oy * 5, 18, 62 + 4 * p, .95, { color: '#ffd060' }); r.decal(() => r.groundDisc(t.x, t.y, 17 + p, '#ffd060', .16), { emissive: .5 }); r.queue(t.x, t.y, 14, g => { const [x, y] = r.w(t.x, t.y, 17 * MOV_tall(r.view)), z = r.view.zoom || 1; px.glow(g, 1); r.glowDisc(g, x, y, (12 + p) * z, '#ffd060', .16); }, { emissive: true, bias: -.02 }); HNA_spark(r, t.x + 2, t.y + 2, 24 * MOV_tall(r.view), T, 1.6); }
  }
  const [mx, my] = RMB_at(t.q, 0, 4); r.decal(() => { for (const s of [-9, 9]) { const p = r.w(b.x0 === undefined ? t.x + oy * s : b.x0, t.y + ox * s), e = r.w(mx + oy * s, my + ox * s); px.blend(r.tgt, .45, 'normal' /* not words */, () => px.line(r.tgt, p[0], p[1], e[0], e[1], '#0e0a14', 2)); } });   // (two grooves worn into the floor, all the way out)
  if (t.st < 3 && r.visible(b.x, b.y, 0, 60, 80, 50)) { const jog = t.st === 1 ? Math.sin(T * 60) * b.on * .8 : 0; r.shape('boulder', b.x + ox * jog, b.y + oy * jog, 0, { facing: t.a, scale: K.scale, params: { a: ((Math.round(b.went / (9 * K.scale) / Math.PI * 180 / 15) * 15) % 360 + 360) % 360 } }); }
  else if (t.st === 3 && b.fell && b.gone < .8) r.shape('boulder', b.x, b.y, -b.gone * b.gone * 160, { facing: t.a, scale: K.scale, params: { a: 0 }, shadow: false });
}
def('rooms', 'idol', { rows: [' ... ', ' ... ', ' ... ', ' .I. ', ' ... ', '.....', ' ... ', ' b.. ', '.....', ' ..k ', ' ... ', ' MMM '],   // (not words: its plan, a letter a cell)
  put: { I: (L0, x, y, q) => [q.idol = RMB_idol(L0, x, y, q)] }, book: { share: 3, after(L0, q) { RMB_lies(L0, q.idol, true); } } });

/* ---------- 8. THE CELLAR, AND WHO IS IN THE CASK ----------
 * Full of what breaks. One of the casks trembles; when things about it begin to fly, or he comes too near, it gets up on two legs and runs for it, with all that was worth something under its lid: coins fall out of it with each blow. Caught, it gives up everything; let go, it is down a
 * hole some fifteen seconds later */
const RMB_CASK = { secs: 15, near: 17, broken: 3 };
function RMB_caskThing(L0, x, y, q) {
  return addThing(L0, { kind: 'RMB_cask' /* not words */, x, y, r: 6, top: 15, solid: false, hittable: true, keep: true, q, st: 0, t: 0, shiver: 0, onHit(hit) { if (!this.st) RMB_caskUp(this, heroOf(hit && hit.src)); },
    update(dt) {
      this.t += dt; this.shiver = Math.max(0, this.shiver - dt); if (this.st) return; const h = nearestHero(this.x, this.y), d = h ? Math.hypot(h.x - this.x, h.y - this.y) : 1e9; if (d < 110 && this.t > 2.1) { this.t = 0; this.shiver = .45; sfxAt('hnd_plank', this, { vol: .5, pitch: 1.4 }); }
      if (ED.net === 'client') return; if (this.n0 === undefined) this.n0 = RMB_whole(this); if (d < RMB_CASK.near || this.n0 - RMB_whole(this) >= RMB_CASK.broken) RMB_caskUp(this, h);
    }, draw(r) { if (this.st || !r.visible(this.x, this.y, 0, 20, 30, 20)) return; const j = this.shiver > 0 ? Math.sin(this.shiver * 60) * 1.1 : 0; r.shadow(this.x, this.y, 6, .5); r.actor(this.x + j, this.y, 0, (g, ox, oy) => RMB_paintCask(g, ox, oy, r.view, 0, this.shiver > 0 ? 1 : 0), { outline: OPT.outlines !== false }); } });
}
/** how much round it is still whole (of what its room was made with: 54-treasure.js finds each of them once more as a prop, and he was up after two) */
const RMB_whole = t => t.q.made.reduce((n, k) => n + (k.kind === 'TRS_break' && !k.dead ? 1 : 0), 0);
/** a cask as wide as a man, two eyes in the dark of its bung: its foot's middle at (x, y) of canvas g, up units off the floor */
function RMB_paintCask(g, x, y, view, up, eyes, ang = 0) {
  const z = view.zoom || 1, W = 5.6 * z, H = 13.4 * z * (view.pitchDeg >= 70 ? .8 : 1), Y = y - up * z, X = x, bulge = k => W * (.84 + .2 * Math.sin(Math.PI * k)); const at = (k, s) => [X + s * bulge(k) + ang * (k - .3) * 3 * z, Y - H * k];
  for (let i = 0; i < 6; i++) { const a = -1 + i / 3, b = -1 + (i + 1) / 3, L1 = [], L2 = []; for (const k of [0, .25, .5, .75, 1]) { L1.push(at(k, a)); L2.unshift(at(k, b)); } px.poly(g, L1.concat(L2), ['#6a4022', '#8a5a34', '#9a683e', '#8a5a34', '#74482a', '#543018'][i]); }
  for (const k of [.2, .78]) { const p = at(k, -1.02), q = at(k, 1.02); px.line(g, p[0], p[1] + z, q[0], q[1] + z, '#3a3a46', Math.max(1, Math.round(1.8 * z))); px.line(g, p[0], p[1] + .4 * z, q[0], q[1] + .4 * z, '#8a8c9c', 1); }
  const t0 = at(1, 0); px.ell(g, t0[0], t0[1], bulge(1), 2 * z, '#4a2c18'); px.ell(g, t0[0], t0[1] - .4 * z, bulge(1) - z, 1.3 * z, '#7a5030'); if (eyes) { const e = at(.52, 0); px.rect(g, e[0] - 3 * z, e[1] - 1.4 * z, 6 * z, 2.8 * z, '#120a08'); px.glow(g, 1); for (const s of [-1.5, 1.5]) px.disc(g, e[0] + s * z, e[1], .9 * z, '#fff2a0'); px.glow(g, 0); }
}
/** it is up and off */
function RMB_caskUp(t, h) { if (t.st) return; t.st = 1; MOV.applied = true; TRS_quiet(() => { P.dust(t.x, t.y, 0, 8, { speed: 40 }); P.glints(t.x, t.y, 14, 8, '#ffe9a0', 12); P.text(t.x, t.y, 30, '!', '#ffd36a', { scale: 2 }); }); sfxAt('hnd_heave', t, { pitch: 1.7 }); sfxAt('hnd_coins', t); if (ED.net === 'client') return; const m = spawnMonster('cask', t.x, t.y, { instant: true }); if (m) { m.pack = ++spawnPack.n; m.ai.aware = true; m.ai.left = RMB_CASK.secs; } }
/** it makes for the far end of the depth; where there is no way there (a gate has fallen behind him) it dashes about in front of whoever is after it, along whatever wall there is */
def('ai', 'RMB_bolts', { stops() {}, update(m, dt) {
  const a = m.ai, L0 = ED.L, h = nearestHero(m.x, m.y) || m; a.aware = true; m.cool = 1; if (a.left === undefined) a.left = RMB_CASK.secs; a.left -= dt;
  if (!a.F || a.F.map !== L0.map) { a.F = new E.FlowField(L0.map); const far = L0.rooms.map(q => [q.cx * T16, q.cy * T16]).filter(p => botWalkable(L0, ...p)).sort((p, q) => Math.hypot(q[0] - h.x, q[1] - h.y) - Math.hypot(p[0] - h.x, p[1] - h.y)); a.to = far[1] || far[0] || [L0.start.x, L0.start.y]; }
  a.F.update(a.to[0], a.to[1]); const shut = a.F.d[Math.floor(m.y / T16) * L0.w + Math.floor(m.x / T16)] >= 1e9, end = !shut && Math.hypot(a.to[0] - m.x, a.to[1] - m.y) < 20; let d = end ? [0, 0] : shut ? a.dash || [0, 0] : a.F.dir(m.x, m.y, a.to[0], a.to[1]);
  if (shut && ((a.dashT = (a.dashT || 0) - dt) <= 0 || !botWalkable(L0, m.x + d[0] * 11, m.y + d[1] * 11))) { let best = null, bs = -1e9; for (let k = 0; k < 12; k++) { const q = k / 12 * TAU, c = Math.cos(q), s = Math.sin(q); if (!botWalkable(L0, m.x + c * 13, m.y + s * 13)) continue; const v = Math.hypot(m.x + c * 26 - h.x, m.y + s * 26 - h.y) + (botWalkable(L0, m.x + c * 30, m.y + s * 30) ? 12 : 0) + Math.random() * 14; if (v > bs) { bs = v; best = [c, s]; } } a.dash = d = best || [0, 0]; a.dashT = .28 + Math.random() * .2; }
  AI.move(m, d, dt, a.hurt > 0 ? .45 : 1); a.hurt = Math.max(0, (a.hurt || 0) - dt); if (d[0] || d[1]) AI.face(m, Math.atan2(d[1], d[0]), dt, 10);
  if (a.left <= 0 || (end && a.left < RMB_CASK.secs - 3)) { RMB_caskGone(m.x, m.y); m.gone = true; m.alive = false; const i = ED.foes.indexOf(m); if (i >= 0) ED.foes.splice(i, 1); }
} });
/** away down a hole, and a laugh out of it (one of NET_MAKERS) */
function RMB_caskGone(x, y) { TRS_quiet(() => { P.smoke(x, y, 6, 7, { size: 4, color: '#6a5a50', dark: '#2a2220', light: '#a89a8a' }); P.dust(x, y, 0, 10, { speed: 50 }); P.text(x, y, 26, TX('chamber.cask.gone'), '#ffd36a', {}); }); sfxAt('hnd_earth', { x, y }); sfxAt('hnd_slip', { x, y }, { pitch: 1.6 }); }
def('archetypes', 'cask', { name: TX('monster.cask.name'), tags: ['human', 'agile'], minDepth: 3, weight: 1, noPack: true, hp: 74, dmg: 1, speed: 86, r: 6, xp: 30, head: 24, mass: 1.4, ai: 'RMB_bolts' /* not words */, noLoot: true,
  rig: { size: .82, weapon: null, colors: { skin: '#c89a78', hair: '#3a2a1e', cloth: '#4a3a2e', pants: '#6a5a3e', boot: '#3a2a1e' } }, attacks: [{ move: 'jab', dmg: 1 }],
  onSpawn(m) { m.noLoot = true; const draw = m.drawExtra; m.drawExtra = (g, ox, oy, view) => { if (draw) draw(g, ox, oy, view); const v = Math.hypot(m.vx, m.vy), run = m.alive ? clamp(v / 40, 0, 1) : 0, down = m.alive ? 0 : clamp(m.deadT * 5, 0, 1); if (down < 1) RMB_paintCask(g, ox, oy, view, 5.5 * run + 1.2 * Math.abs(Math.sin((m.rig.phase || 0))) * run + (m.z > 1 ? 4 : 0), 1, Math.sin(m.rig.phase || 0) * .5 * run); }; MON_guard(m, RMB_caskHit); } });
/** each blow shakes something out of it */
function RMB_caskHit(hit, amt) { const m = this, h = heroOf(hit && hit.src); m.ai.hurt = .35; if (h && ED.net !== 'client' && game.time - (m.RMB_spilt || -9) > .22 && amt < m.hp) { m.RMB_spilt = game.time; const n = Math.max(1, Math.round((3 + rnd() * 4) * SCALE.gold(ED.depth || 1) * TUNE.roomLoot)); for (let i = 0; i < 2; i++) dropLoot('gold', m.x, m.y, { n, z: 12, vz: 110 + rnd() * 50, vx: (rnd() - .5) * 90, vy: (rnd() - .5) * 90 }, h); sfxAt('hnd_coins', m, { vol: .7 }); } return amt; }
BUS.on('kill', e => { const m = e.tgt; if (!m || m.kind !== 'cask') return; TRS_quiet(() => { TRS_pieces(m.x, m.y, 7, [...TRS_BITS.wood(9, TRS_OAK, 10, 2.4), ...TRS_BITS.hoops(2)], null, 95); }); sfxAt('hnd_burst_wood', m); RMB_pays(m.x, m.y, heroOf(e.src), { items: 3, first: 2, boost: .8, heap: 1.6, piles: 7 }); }, 'global');
def('rooms', 'cellar', { rows: ['xrrpxrru', 'r..x...r', 'p.....rx', 'xr....p.', 'rp...Hxr', '  MM    '],   // (not words: its plan, a letter a cell)
  put: { H: (L0, x, y, q) => [RMB_caskThing(L0, x, y, q)] }, book: { share: 3, gate: 'shut', works: 'plate' } });

/* ---------- 9. THE LIBRARY ----------
 * Shelves to the roof, and an open book on a stand that has the depth in it: who reads it knows it, every room, what is hidden in each, and the way on */
def('rooms', 'library', { rows: ['SSS.SSSS', 'c......c', '........', '...L....', 'c......c', '   MM   '],   // (not words: its plan, a letter a cell)
  put: {
  S: (L0, x, y, q) => { const a = q.side === 'W' ? 0 : Math.PI / 2; RMB_shape(L0, 'rmb:shelves' /* not words */, x - Math.cos(a) * 4, y - Math.sin(a) * 4, a, 1); return []; }, L: (L0, x, y, q) => [RMB_tomeMap(L0, ...RMB_before(q, x, y), q)]
}, book: { share: 2 } });
function RMB_tomeMap(L0, x, y, q) {
  const t = addThing(L0, { kind: 'RMB_atlas' /* not words */, x, y, r: 5, top: 14, solid: true, hittable: false, keep: true, mapColor: '#8fe3ff', q, st: 0, t: 0, a: q.side === 'W' ? 0 : Math.PI / 2, update(dt) { this.t += dt; const h = nearestHero(this.x, this.y); if (h && Math.hypot(h.x - this.x, h.y - this.y) < 120) TRS_quiet(() => { if (Math.random() < dt * (this.st ? 1.2 : 5)) P.add({ kind: 'ember', x: this.x + TRS_r(-6, 6), y: this.y + TRS_r(-4, 4), z: 16, vz: TRS_r(8, 18), drag: .5, max: 1.4, color: Math.random() < .5 ? '#fff2c4' : '#8fe3ff' }); }); },
    draw(r) { if (!r.visible(this.x, this.y, 0, 50, 60, 50)) return; r.shape('rmb:lectern', this.x, this.y, 0, { facing: this.a }); const p = Math.sin(game.time * 2), k = this.st ? .35 : 1; L.add(this.x, this.y + 3, 20, 64 + 3 * p, .8 * k, { color: '#bfe8ff' }); r.decal(() => r.groundDisc(this.x, this.y, 16 + p, '#8fe3ff', .13 * k), { emissive: .5 }); } });
  addUse(L0, { thing: t, r: 12, text: () => TX('chamber.prompt.map'), verb: () => TX('chamber.verb.map'), can: () => !t.st, press: h => { RMB_reads(h, t); return true; } }); return t;
}
/** he reads it as he reads a tome (28a-arts.js: the word artRead), and the pages are all about him */
function RMB_reads(h, t) { const T = .7; let done = false; sfxAt('hnd_page', h); startAction(h, { name: 'RMB_read' /* not words */, atUse: t.use, cancel: true, moveK: 0, face: angTo(h, t), rig: { artRead: .001 }, update(dt) { this.t += dt; h.vx = h.vy = 0; this.rig = { artRead: clamp(.001 + this.t / T, .001, .999) }; if (!done && this.t > T * .55) { done = true; asWorld(() => RMB_known(t, h), t.use); } if (this.t > T * .75) this.free = true; return this.t < T; } }); }
/** the whole depth is known, to everybody (a depth has one map), on every copy */
function RMB_known(t, h) {
  if (t.st) return; t.st = 1; const L0 = ED.L; MOV.applied = true; L0.seen.fill(1); L0.seenV = (L0.seenV || 0) + 1; sfx('hnd_secret', { vol: 1 }); sfxAt('hnd_page', t, { pitch: .8 }); if (h) handsEvent('read', { h, what: 'map' /* not words */, thing: t }); notify(CAPS(TX('chamber.map.known')), '#8fe3ff', 3);
  TRS_quiet(() => { P.ring(t.x, t.y, 4, 120, '#8fe3ff', .8); P.glints(t.x, t.y, 18, 16, '#dff8ff', 24); for (let i = 0; i < 26; i++) { const a = Math.random() * TAU, v = TRS_r(30, 110); P.add({ kind: 'bit', x: t.x, y: t.y, z: 16, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vz: TRS_r(60, 190), g: 130, drag: 1.5, max: TRS_r(1.4, 2.6), size: 2, color: i % 3 ? '#f4ead0' : '#cfe8ff' }); } });
}

/* ---------- 10. THE GAP ----------
 * A chamber torn through the middle: a chest on the far side among those who shoot, one plank's breadth of a bridge over the dark, and low walls on this side to go from one to the next behind. A body thrown over there takes some with it; and behind them is nothing but the wall */
def('rooms', 'gap', { rows: ['l..T...l', '.A.A.A.A', '~~~~#~~~', '~~~~#~~~', '~~~~#~~~', '........', '.==..==.', '........', '   MM   '],   // (not words: its plan, a letter a cell)
  put: { T: (L0, x, y, q) => [RMB_chest(L0, ...RMB_before(q, x, y), 'barred', q)], A: (L0, x, y, q) => { (q.posts || (q.posts = [])).push([x, y]); return []; } },
  book: { share: 2, after(L0, q) { const pack = ++spawnPack.n, a = q.side === 'W' ? 0 : Math.PI / 2; q.posts.forEach(([x, y], i) => { const m = RMB_foe(L0, q, 'bonethrower', x, y, a, 'guards' /* not words */, pack, { near: 175 }); if (m && !i) m.packLead = true; }); } } });

/* ---------- 11. THE SMITHY ----------
 * Heard before it is seen: iron on iron, slowly. A giant stands at the anvil with his back to the door. Who has done with him may put his own blade into that fire: for the rest of the depth it burns */
def('rooms', 'smithy', { rows: ['x..F..r', '.......', '...V...', '.......', '.......', 'r.....x', '  MMM  '],   // (not words: its plan, a letter a cell)
  put: {
  F: (L0, x, y, q) => [RMB_forge(L0, x, y, q)], V: (L0, x, y, q) => { RMB_shape(L0, 'emberdeep:workbench-anvil' /* not words */, x, y, q.side === 'W' ? 0 : Math.PI / 2, 1); addThing(L0, { kind: 'RMB_anvil' /* not words */, x, y, r: 6, top: 12, solid: true, hittable: false, keep: true }); q.anvil = [x, y]; return []; }
}, book: { depth: 4, share: 2, may: L0 => !!REG.archetypes.brute, after(L0, q) {
  const [x, y] = q.anvil, W = q.side === 'W', a = W ? Math.PI : -Math.PI / 2, m = RMB_foe(L0, q, 'brute', x + (W ? 17 : 0), y + (W ? 0 : 17), a, 'smiths', ++spawnPack.n, { near: 44, elite: (L0.depth || 1) > 7 ? 1 : 0 }); if (m) { m.packLead = true; m.RMB_at = [x, y, 10]; }
} } });
/** a stroke of his after another: the engine's own hammer (section 32), and its ring heard from three rooms off */
function RMB_smithing(m, a, dt) {
  if (!m.RMB_at) return; if (!a.work || a.work.done) a.work = new E.Action('hammer' /* not words */, { body: { x: m.x, y: m.y, z: 0, facing: m.facing, rig: m.rig, r: m.r }, at: m.RMB_at, loop: true, on: { struck: () => { sfxAt('hnd_blades', m, { pitch: .62, far: 2.4, vol: .8 }); TRS_quiet(() => P.sparks(m.RMB_at[0], m.RMB_at[1], 12, 9, null, { color: '#ffb050', hot: '#ffffff' })); } } });
  a.work.update(dt * .8); const s = a.work.rigState && a.work.rigState(); if (s) { const o = {}; for (const k in s) if (typeof s[k] === 'number' || typeof s[k] === 'string' || s[k] === true) o[k] = s[k]; delete o.x; delete o.y; delete o.z; delete o.facing; a.rig = o; }
}
function RMB_forge(L0, x, y, q) {
  const f = q.side === 'W' ? 0 : Math.PI / 2, t = addThing(L0, { kind: 'RMB_forge' /* not words */, x, y, r: 10, top: 30, solid: true, hittable: false, keep: true, mapColor: '#ff9a4a', f, had: [], t: 0, flare: 0, update(dt) { this.t += dt; this.flare = Math.max(0, this.flare - dt); TRS_quiet(() => { if (Math.random() < dt * (7 + 60 * this.flare)) P.add({ kind: 'ember', x: this.x + TRS_r(-9, 9), y: this.y + TRS_r(-2, 6), z: 12, vz: TRS_r(16, 46), vx: TRS_r(-6, 6), drag: .5, max: 1.2, color: '#ffa04a' }); }); },
    draw(r) { if (!r.visible(this.x, this.y, 0, 60, 80, 60)) return; const w = Math.sin(game.time * 6 + this.x); r.shape('rmb:forge', this.x, this.y, 0, { facing: this.f, params: { l: w > 0 ? 1 : 0 } }); L.add(this.x + Math.cos(this.f) * 12, this.y + Math.sin(this.f) * 12, 16, 112 + 4 * w + 40 * this.flare, 1.1 + this.flare, { color: '#ff8a3a' }); L.heat(this.x, this.y, 22, 10, 1); r.decal(() => r.groundDisc(this.x + Math.cos(this.f) * 14, this.y + Math.sin(this.f) * 14, 16 + w, '#ff7a2a', .16), { emissive: .6 }); } });
  addUse(L0, { thing: t, r: 14, text: () => TX('chamber.prompt.forge'), verb: () => TX('chamber.verb.forge'), can: h => !t.had.includes(TRS_who(h)), press: h => { RMB_quenches(h, t); return true; } }); return t;
}
/** his blade in the coals, and out again, white: from then on what it strikes burns, till the depth ends */
function RMB_quenches(h, t) { const T = .62; let done = false; sfxAt('hnd_fire', t); startAction(h, { name: 'RMB_quench' /* not words */, atUse: t.use, cancel: true, moveK: 0, face: angTo(h, t), rig: {}, update(dt) { this.t += dt; h.vx = h.vy = 0; const u = this.t / T, p = [t.x, t.y, 11 * MOV_tall(game.view)]; this.rig = u < .6 ? Object.assign({ lean: .3, crouch: .3, expr: 'angry' }, E.contact('handR', p, Math.min(1, u * 5))) : { pose: 'cheer', expr: 'shout' }; if (!done && u > .55) { done = true; asWorld(() => RMB_tempered(h, t), t.use); } if (u > .75) this.free = true; return this.t < T; } }); }
function RMB_tempered(h, t) {
  const w = TRS_who(h); if (t.had.includes(w)) return; t.had.push(w); t.flare = 1; MOV.applied = true; sfxAt('hnd_fire', h, { pitch: 1.3 }); sfxAt('hnd_blade_out', h, { pitch: .8 }); TRS_quiet(() => { P.fire(h.x, h.y, 14, 9, { size: 3, speed: 40 }); P.ring(h.x, h.y, 4, 40, '#ffb050', .4); P.sparks(h.x, h.y, 16, 16); }); shake(2); if (ED.net === 'client') return;
  h.buffs = h.buffs.filter(b => b.id !== 'RMB_hot'); h.buffs.push({ id: 'RMB_hot' /* not words */, name: TX('chamber.forge.buff'), color: '#ff8a3a', t: 1e6, glyph: 'flame' /* not words */, stats: { incDmg: 15, incFire: 25 } }); computeStats(h);
}
const RMB_hot = h => !!h && !!h.buffs && h.buffs.some(b => b.id === 'RMB_hot');
/** what his own weapon's blows are called among a blow's tags: what his first skill is, a blade's or a quill's */
const RMB_strikes = h => { const S = REG.skills[characterOf(h).skills[0]]; return S && !S.tags.includes('melee') && S.tags.includes('proj') ? 'proj' : 'melee'; };
BUS.on('hit', e => { const h = heroOf(e.src), m = e.tgt; if (!h || !m || m.team !== 'foe' || !m.alive || !e.hit || ED.net === 'client' || !RMB_hot(h) || !(e.hit.tags || []).includes(RMB_strikes(h))) return; applyStatus(m, 'burn', (e.hit.statusPower || e.dmg * .3) * .8, h); TRS_quiet(() => P.add({ kind: 'ember', x: m.x, y: m.y, z: 14, vz: 40, max: .6, color: '#ffa04a' })); }, 'global');
BUS.on('levelEnd', () => { for (const h of ED.heroes) if (RMB_hot(h)) { h.buffs = h.buffs.filter(b => b.id !== 'RMB_hot'); computeStats(h); } }, 'global');
BUS.on('step', e => { if (!e.L || ED.mode !== 'level') return; for (const h of PTY.all || ED.heroes) if (RMB_hot(h) && !h.dead && h.rig && h.rig.tip) { const p = h.rig.tip(); if (p) TRS_quiet(() => { if (Math.random() < e.dt * 16) P.add({ kind: 'ember', x: p[0], y: p[1], z: p[2], vz: 12, drag: 1.4, max: .5, color: Math.random() < .4 ? '#ffe08a' : '#ff8a3a' }); }); } }, 'global');

/* ---------- 3. THE GIBBET ----------
 * Where there is no rock there is the dark: on a rim a crane, and out at its end, over nothing, a cage with somebody in it. The windlass at its foot has him in. at: 0 out there, 1 on the rock */
const RMB_GIB = { out: 46, up: 17, lands: 15 };
/** a stretch of rim for it: open floor two cells round the crane's foot, and nothing but the dark for four cells before it, near the way: [x, y, which way it looks] */
function RMB_rim(L0, W, far) {
  const m = L0.map, tg = m.floorTags, w = L0.w, pit = (x, y) => x >= 0 && y >= 0 && x < w && y < L0.h && m.cell(x, y) === 0 && tg[y * w + x] === 'pit'; let best = null, bs = -9;
  // (first where the rim runs straight for three cells and there is dark on both sides of the cage; then where it is only to hang free)
  for (const [deep, wide] of [[3, 1], [2, 2], [2, 9]]) if (!best) for (let cy = 3; cy < L0.h - 3; cy++) for (let cx = 3; cx < w - 3; cx++) for (const [dx, dy] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) {
    if (!m.walkable(cx, cy) || tg[cy * w + cx] || !pit(cx + dx, cy + dy)) continue; let ok = true; for (let k = 1; k < 5 && ok; k++) for (let j = -1; j < 2 && ok; j++) ok = (j !== 0 && k < wide) || pit(cx + dx * k + dy * j, cy + dy * k + dx * j); for (let k = 0; k < deep && ok; k++) for (let j = -1; j < 2 && ok; j++) ok = m.walkable(cx - dx * k + dy * j, cy - dy * k + dx * j) && !tg[(cy - dy * k + dx * j) * w + cx - dx * k + dy * j]; if (!ok) continue;
    const x = (cx + .5) * T16, y = (cy + .5) * T16, off = W.off(x, y); if (off < 0 || off > (deep > 2 ? 40 : 70) || Math.hypot(x - L0.start.x, y - L0.start.y) < 80 || Math.hypot(x - L0.exit.x, y - L0.exit.y) < 56 || far.some(q => Math.hypot(q[0] - x, q[1] - y) < RMB_K.apart) || L0.things.some(t => !t.dead && !t.hidden && t.kind !== 'deco' && Math.hypot(t.x - x, t.y - y) < 26 + (t.r || 4)) || L0.torches.some(b => Math.hypot(b.x - x, b.y - y) < 24)) continue;
    const s = (W.seen(x, y) ? 2 : .5) - Math.abs(off - 8) / 25 + (dy > 0 || dx > 0 ? .5 : 0) - (TRS_titled(L0, x, y) ? 1 : 0) + E.hash2(cx, cy) * .3; if (s > bs) { bs = s; best = [x, y, Math.atan2(dy, dx)]; }
  }
  return best;
}
function RMB_gibbet(L0, R, W, far) {
  const at = RMB_rim(L0, W, far); if (!at) return null; const [x, y, a] = at, c = Math.cos(a), s = Math.sin(a), q = { id: 'gibbet', kind: 'made' /* not words */, cells: [], mouth: [], made: [], open: true, x: x / T16 - 1, y: y / T16 - 1, w: 2, h: 2, mid: [x, y], door: [x - c * 22, y - s * 22] };
  for (const p of L0.props) if (!(p.z > 0) && Math.hypot(p.x - x + c * 14, p.y - y + s * 14) < 34) p.hidden = true; for (const t of L0.things) if (t.kind === 'deco' && !t.overVoid && Math.hypot(t.x - x + c * 14, t.y - y + s * 14) < 30) { t.hidden = true; t.solid = false; }
  const t = q.cage = addThing(L0, { kind: 'RMB_cage' /* not words */, x: x + c * 4, y: y + s * 4, r: 5, top: 40, solid: true, hittable: false, keep: true, a, at: 0, sway: 0, open: 0, t: 0, mapColor: '#8fe3ff', q, update(dt) { RMB_cageStep(this, dt); }, draw(r) { RMB_drawCage(this, r); } });
  q.who = RMB_captive(L0, x + c * RMB_GIB.out, y + s * RMB_GIB.out, a + Math.PI, { held: true, z: RMB_GIB.up }); q.who.cage = t; t.who = q.who;
  t.wind = GAT_windlass(L0, x - c * 9 - s * 17, y - s * 9 + c * 17, a + Math.PI, { text: 'chamber.prompt.gibbet', verb: 'chamber.verb.gibbet', what: 'cell', done: h => RMB_frees(q.who, h, RMB_ashore(ED.L, x, y, a, h)) }); return q;
}
/** where whoever comes out of it runs to: open floor clear of the cage, the crane and h, and of those the nearest to whoever looks, so that nothing stands before him as he thanks him */
function RMB_ashore(L0, x, y, a, h) {
  const c = Math.cos(a), s = Math.sin(a); let best = [x - c * 24 + s * 19, y - s * 24 - c * 19], bs = -1e9; for (const [u, v] of [[-26, 42], [-26, -42], [-46, 30], [-46, -30], [-52, 0], [-34, 34], [-34, -34], [-24, -19]]) { const X = x + c * u - s * v, Y = y + s * u + c * v, d = h ? Math.hypot(X - h.x, Y - h.y) : 30; if (!botWalkable(L0, X, Y) || !L0.map.los(x - c * 20, y - s * 20, X, Y) || d < 15 || d > 60) continue; const n = X + Y; if (n > bs) { bs = n; best = [X, Y]; } } return best;
}
/** where the cage hangs now, by how far it is wound in: out over the dark, up a little, in over the rim, and down */
function RMB_cageAt(t) { const k = t.at, c = Math.cos(t.a), s = Math.sin(t.a), d = lerp(RMB_GIB.out, -RMB_GIB.lands, E.ease.inOut(clamp((k - .15) / .65, 0, 1))), z = RMB_GIB.up * (k < .2 ? 1 + .5 * k / .2 : k < .8 ? 1.5 : 1.5 * (1 - E.ease.inQuad((k - .8) / .2))), w = Math.sin(t.t * 1.3) * (1.6 + 3 * t.sway) * (1 - k); return [t.x + c * (d - 4) - s * w, t.y + s * (d - 4) + c * w, z]; }
function RMB_cageStep(t, dt) {
  t.t += dt; const w = t.wind, k = !w ? 0 : w.st ? 1 : Math.max(w.use.k || 0, w.use.at || 0), was = t.at; t.at = w && w.st ? Math.min(1, t.at + dt * 2) : k; t.sway = approach(t.sway, Math.abs(t.at - was) > 1e-4 ? 1 : 0, dt * 3); if (was < 1 && t.at >= 1) { sfxAt('hnd_gate_land', t, { vol: .7, pitch: 1.2 }); shake(2.5); const [x, y] = RMB_cageAt(t); TRS_quiet(() => P.dust(x, y, 0, 10, { speed: 50 })); }
  t.open = clamp(t.open + (t.at >= 1 ? dt * 4 : 0), 0, 1); if (t.who && t.who.st === 0) { const [x, y, z] = RMB_cageAt(t); t.who.x = x; t.who.y = y; t.who.z = z; t.who.home = [x, y]; } else if (t.who && t.who.st === 1 && t.open < .5) { const [x, y, z] = RMB_cageAt(t); t.who.x = x; t.who.y = y; t.who.z = z; }
}
/** the crane, its rope, and the cage: the bars behind whoever is in it before him, those before him after */
function RMB_drawCage(t, r) {
  const a = t.a, [x, y, z0] = RMB_cageAt(t), tl = MOV_tall(r.view), Z = z0 * tl; r.shape('rmb:crane', t.x, t.y, 0, { facing: a, hides: false }); if (!r.visible(x, y, z0, 60, 120, 60)) return; const c = RMB_iron, R1 = 8.5, H = 27 * tl, N = 9, view = r.view, back = q => Math.cos(q) * view.fx + Math.sin(q) * view.fy <= 0, door = a + Math.PI;
  const P1 = i => { const q = (i + .5) / N * TAU + door; return [x + Math.cos(q) * R1, y + Math.sin(q) * R1, q]; }, seg = (g, p, q, k) => { px.line(g, p[0] + 1, p[1] + 1, q[0] + 1, q[1] + 1, c.deep); px.line(g, p[0], p[1], q[0], q[1], k); };
  const bars = (g, far) => { const top = r.w(x, y, Z + H + 5 * tl); for (let i = 0; i < N; i++) { const p = P1(i), q = P1((i + 1) % N); if (t.open > .4 && (i === 0 || i === N - 1)) { if (i || far !== back(p[2])) continue; } if (back(p[2]) === far) { const b = r.w(p[0], p[1], Z), e = r.w(p[0], p[1], Z + H); seg(g, b, e, far ? c.sh : c.lt); seg(g, e, top, far ? c.sh : c.base); } if (back(p[2] + Math.PI / N) === far) for (const h of [0, H * .98]) seg(g, r.w(p[0], p[1], Z + h), r.w(q[0], q[1], Z + h), far ? c.sh : c.lt); } };
  r.queue(x, y, Z, g => { px.poly(g, r.groundPts(x, y, R1 + 1, 16, Z - 1.4), c.deep); px.poly(g, r.groundPts(x, y, R1, 16, Z), '#5a4632'); bars(g, true); }, { bias: -R1 - 1 }); r.queue(x, y, Z, g => bars(g, false), { bias: R1 + 1 });
  r.queue(x, y, Z + H, g => { const z = r.view.zoom || 1, e = r.w(x, y, Z + H + 5 * tl), h = r.w(t.x + Math.cos(a) * 43, t.y + Math.sin(a) * 43, 46 * tl), k = clamp((t.at - .15) / .65, 0, 1), top = [lerp(h[0], r.w(t.x, t.y, 46 * tl)[0], k * .9), lerp(h[1], r.w(t.x, t.y, 46 * tl)[1], k * .9)]; HNB_links(g, e, top, z, c); }, { bias: .4 });
  // On a rescue cage the lamp hangs from a corner clear of the face, on the closed side.
  const lamp = t.who.S.name ? (Math.cos(a + .5) >= 0 ? -.5 : Math.PI - .5) : a + 1.2;
  const [lx, ly] = [x + Math.cos(lamp) * R1, y + Math.sin(lamp) * R1]; L.add(lx, ly, z0 + 22, 78, .95, { color: '#ffc070' }); r.queue(lx, ly, Z + 20 * tl, g => { const [X, Y] = r.w(lx, ly, Z + 19 * tl), s = r.view.zoom || 1; px.rect(g, X - 2 * s, Y - 3 * s, 4 * s, 6 * s, '#2a2024'); px.glow(g, 1); px.rect(g, X - s, Y - 2 * s, 2 * s, 4 * s, '#ffd070'); r.glowDisc(g, X, Y, 9 * s, '#ffb050', .2); }, { emissive: true, bias: R1 + 2 });   // (a lantern on it: it is seen from across the dark)
}
def('rooms', 'gibbet', { rows: [' '],   // (not words: its plan, a letter a cell)
  book: { share: 6, like: 'cell', may: L0 => (L0.map.floorTags || []).some(t => t === 'pit'), lay: RMB_gibbet } });

/* ---------- 12. UP ON SOMETHING ----------
 * A plinth, and on it two feet of stone: whose, nobody knows. A tap and he is up between them, and from there any blow is a plunge into whoever has gathered round (24b-step-and-blade.js, a dive); the stick or another tap takes him down.
 * There is no upper floor in it: his place is his action's for as long as he stands there, and whoever is below him strikes at him as ever. Two to a depth, by the packs */
const RMB_UP = { top: 13, hop: .24, off: .22, many: 2, near: [34, 110] };
function RMB_plinth(L0, x, y, face = Math.PI / 2) {
  const t = addThing(L0, { kind: 'RMB_plinth' /* not words */, x, y, r: 8.5, top: RMB_UP.top, solid: true, hittable: false, keep: true, face, mats: GAT_stone(.1), draw(r) { if (!r.visible(this.x, this.y, 0, 30, 50, 30)) return; r.shape('rmb:plinth', this.x, this.y, 0, { facing: this.face, mats: this.mats, bias: this.use && this.use.who ? -7 : 0 }); if (!(this.use && this.use.who)) HNA_spark(r, this.x + 4, this.y + 4, (RMB_UP.top + 2) * MOV_tall(r.view), game.time + this.x, 1.5); } });
  addUse(L0, { thing: t, r: 9, rank: -1, fight: true, text: () => TX('chamber.prompt.climb'), verb: () => TX('chamber.verb.climb'), bot: () => false, press: h => !GAT_ran(h, t) && RMB_climbs(h, t) }); return t;
}
function RMB_climbs(h, t) {
  const L0 = ED.L, x0 = h.x, y0 = h.y, K = RMB_UP; let part = 'up' /* not words */, u = 0, held = 0, way = Math.atan2(y0 - t.y, x0 - t.x), from = null, still = true; MOV.applied = true; sfxAt('hnd_grip', h, { vol: .5 }); sfxAt('hnd_whoosh', h, { vol: .4, pitch: 1.3 });
  const foot = a => { const d = t.r + (h.r || 5) + 2.5; return [t.x + Math.cos(a) * d, t.y + Math.sin(a) * d]; }, open = a => botWalkable(L0, ...foot(a)), down = a => { let b = a; for (let k = 0; k < 9 && !open(b); k++) b = a + (k & 1 ? 1 : -1) * Math.ceil((k + 1) / 2) * .7; part = 'off' /* not words */; u = 0; from = [h.x, h.y, foot(b)]; way = b; };
  return !!startAction(h, { name: 'RMB_perch' /* not words */, atUse: t.use, up: t, k: .0005, ring: 0, cancel: false, collide: false, placed: true, quiet: true, moveK: 0, face: h.facing, z: 0, rig: { air: true }, dives: () => part === 'stand', use: () => (part === 'stand' && u > .12 ? [TX('chamber.prompt.down'), TX('chamber.verb.down'), () => { if (part === 'stand' && !GAT_ran(h, t)) down(way); }] : null),
    update(dt) {
      this.t += dt; h.vx = h.vy = 0; if (ED.L !== L0) return false; const s = MOV_stick(h), on = Math.hypot(s[0], s[1]) > .4;
      if (part === 'up') { u = Math.min(1, u + dt / K.hop); const e = E.ease.outQuad(u); h.x = lerp(x0, t.x, e); h.y = lerp(y0, t.y, e); this.z = h.z = lerp(0, K.top, e) + 9 * Math.sin(Math.PI * u); this.rig = { air: true }; still = on; if (u >= 1) { part = 'stand'; u = 0; h.rig.kick(3); sfxAt('hnd_body_soft', t, { vol: .5 }); TRS_quiet(() => P.dust(t.x, t.y, K.top, 4, { speed: 20 })); } return true; }
      if (part === 'stand') { u += dt; h.x = t.x; h.y = t.y; this.z = h.z = K.top; this.face = RMB_faces(h, this.face); this.rig = { expr: 'angry' }; if (!on) { still = false; held = 0; } else if (!still && (held += dt) > .12) down(Math.atan2(s[1], s[0])); return true; }
      u = Math.min(1, u + dt / K.off); h.x = lerp(from[0], from[2][0], u); h.y = lerp(from[1], from[2][1], u); this.face = way; this.z = h.z = K.top * (1 - u * u) + 5 * Math.sin(Math.PI * u); this.rig = { air: true }; this.free = u > .7; if (u < 1) return true; this.done = true; h.z = this.z = 0; sfxAt('hnd_body_soft', h, { vol: .5 }); return false;
    },
    end() { if (this.done) return; const [x, y] = from ? from[2] : open(way) ? foot(way) : [x0, y0]; h.x = x; h.y = y; h.z = this.z = 0; } });
}
/** where he looks as he stands there: at the nearest who is after him, or as he did */
const RMB_faces = (h, was) => { let b = null, bd = 90; for (const m of ED.foes) if (m.alive && !(m.spawnT > 0)) { const d = Math.hypot(m.x - h.x, m.y - h.y); if (d < bd) { bd = d; b = m; } } return b ? angTo(h, b) : was; };
/** how much room what hangs there wants round it (a chain he swings by, a cage that comes down: 48b-hands-b.js), or 0 */
const RMB_swings = t => (t.kind === 'HNB_chain' || t.kind === 'HNB_cage' ? 58 : 0);
/** the packs of a level: [middle x, y, its foes] */
const RMB_packs = () => { const M = new Map(); for (const m of ED.foes) if (m.pack && m.alive && !m.boss && !(m.act && RMB_home(m))) (M.get(m.pack) || M.set(m.pack, []).get(m.pack)).push(m); return [...M.values()].filter(g => g.length > 2).map(g => [g.reduce((s, m) => s + m.x, 0) / g.length, g.reduce((s, m) => s + m.y, 0) / g.length, g]); };
def('placers', 'perches', { dressed: true, place(L0, R) {
  if ((L0.depth || 1) < RMB_K.from || !L0.exit) return; const W = TRS_way(L0), K = RMB_UP, had = [];
  for (const [x, y] of R.shuffle(RMB_packs())) { if (had.length >= K.many) break; if (W.off(x, y) > 60) continue; for (let k = 0; k < 26; k++) { const a = R() * TAU, d = K.near[0] + R() * (K.near[1] - K.near[0]), px0 = x + Math.cos(a) * d, py0 = y + Math.sin(a) * d; if (!TRS_free(L0, px0, py0, 11) || L0.things.some(t => RMB_swings(t) && Math.hypot(t.x - px0, t.y - py0) < RMB_swings(t)) || W.lane(px0, py0) || W.calm(px0, py0) < 1 || had.some(q => Math.hypot(q[0] - px0, q[1] - py0) < 180) || !L0.map.los(px0, py0, x, y) || TRS_behind(L0, px0, py0)) continue; RMB_plinth(L0, px0, py0, Math.PI / 2 - (R() < .5 ? 0 : .5)); had.push([px0, py0]); break; } }
} });

/* ---------- 13. COVER ----------
 * Where there are some who shoot, there was once a wall: a broken line of it, low, between them and the side one comes from, to go from piece to piece behind. Two packs to a depth */
def('placers', 'cover', { place(L0, R) {
  if ((L0.depth || 1) < RMB_K.from || !L0.exit) return; const m = L0.map, W = TRS_way(L0), open = (cx, cy) => m.walkable(cx, cy) && !m.floorTags[cy * L0.w + cx]; let n = 0;
  const free = (cx, cy) => { const x = (cx + .5) * T16, y = (cy + .5) * T16, far = (o, d) => Math.hypot(o.x - x, o.y - y) > d; if (!open(cx, cy) || W.lane(x, y) || !far(L0.start, 90) || !far(L0.exit, 50)) return false; for (let k = -1; k < 2; k++) for (let l = -1; l < 2; l++) if (!m.walkable(cx + k, cy + l) && m.cell(cx + k, cy + l) <= 0) return false;   // (not by a drop)
    return !L0.things.some(t => !t.dead && t.kind !== 'deco' && !far(t, RMB_swings(t) || 20 + (t.r || 5))) && L0.torches.every(t => far(t, 20)) && ED.foes.every(q => far(q, 16)) && (L0.runes || []).every(q => far(q, (q.r || 20) + 14)); };
  for (const [x, y, g] of R.shuffle(RMB_packs())) {
    if (n >= 2) break; if (g.filter(q => (q.arch.tags || []).includes('ranged')).length < 2 || W.at(x, y) < 0) continue; let a = 0, best = 1e9; for (let k = 0; k < 16; k++) { const b = k / 16 * TAU, v = W.at(x + Math.cos(b) * 60, y + Math.sin(b) * 60); if (v >= 0 && v < best) { best = v; a = b; } } if (best > 1e8) continue;   // (a: the side he comes from)
    const c = Math.cos(a), s = Math.sin(a), [ax, ay] = Math.abs(c) > Math.abs(s) ? [0, 1] : [1, 0]; let line = []; for (const d of [64, 52, 78]) { const cx = Math.floor((x + c * d) / T16), cy = Math.floor((y + s * d) / T16), l = []; for (const k of [-5, -4, -2, -1, 1, 2, 4, 5]) if (free(cx + ax * k, cy + ay * k)) l.push({ cx: cx + ax * k, cy: cy + ay * k, wall: 3 }); if (l.length > line.length) line = l; }
    if (line.length > 2 && changeFloor(L0, line, { rooms: true })) { n++; (L0.RMB_cover || (L0.RMB_cover = [])).push(line); }
  }
  if (n) L0.map.floors = {};
} });

/* ---------- for a shared world (17-hands.js, 5) ---------- */
netFile({
  local: { thing: ['RMB_ring.lid', 'RMB_ring.lidV', 'RMB_ring.wob', 'RMB_ring.t', 'RMB_ring.wait', 'RMB_captive.x', 'RMB_captive.y', 'RMB_captive.z', 'RMB_captive.facing', 'RMB_captive.t', 'RMB_captive.call', 'RMB_captive.said', 'RMB_captive.seen', 'RMB_captive.vx', 'RMB_captive.vy', 'RMB_idol.t', 'RMB_cask.t', 'RMB_cask.shiver', 'RMB_atlas.t', 'RMB_forge.t', 'RMB_forge.flare', 'RMB_cage.t', 'RMB_cage.at', 'RMB_cage.sway', 'RMB_cage.open'] },
  makers: { RMB_caskGone: [() => RMB_caskGone, f => { RMB_caskGone = f; }] },
  things: {
    RMB_keep: { still: true }, RMB_post: { still: true }, RMB_glow: { still: true },
    RMB_ring: { read: t => [t.st, t.n, t.gone], put(t, r) { if (!r[0] && t.st === 1) t.st = 0; if (r[0] === 1 && !t.st) { t.st = 1; RMB_ringShuts(t); } t.n = r[1]; while (t.gone < r[2]) { t.gone++; RMB_ringParts(t, t.gone - 1); } if (r[0] === 2 && t.st < 2) RMB_ringYields(t); }, step(t, dt, L0) { RMB_ringStep(t, dt, L0 || ED.L); } },
    RMB_throne: { still: true }, RMB_anvil: { still: true }, RMB_plinth: { still: true },
    RMB_idol: { read: t => [t.st, t.by ? 1 + t.by.pid : 0, Math.round(t.rock.went)], put(t, r) { if (r[1]) t.by = netHero(r[1] - 1); if (r[0] >= 1 && !t.st) { t.st = 1; t.t = 0; RMB_lifted(t); } const b = t.rock, far = r[2] - b.went; if (r[0] >= 2 && Math.abs(far) > 14) { b.went += far; b.x += t.out[0] * far; b.y += t.out[1] * far; } }, step(t, dt, L0) { RMB_idolStep(t, dt, L0 || ED.L); } },
    RMB_cask: { read: t => [t.st], put(t, r) { if (r[0] && !t.st) RMB_caskUp(t, null); }, step(t, dt) { t.update(dt); } },
    RMB_atlas: { read: t => [t.st], put(t, r) { if (r[0] && !t.st) RMB_known(t, null); }, step(t, dt) { t.update(dt); } },
    RMB_forge: { read: t => t.had.map(w => w), put(t, r) { if (r.length > t.had.length) t.flare = 1; t.had = r.slice(); }, step(t, dt) { t.update(dt); } },
    RMB_cage: { still: true, step(t, dt) { RMB_cageStep(t, dt); } },
    RMB_captive: { read: t => [t.st, netR1((t.to || [0])[0]), netR1((t.to || [0, 0])[1]), t.by ? 1 + t.by.pid : 0], put(t, r) { if (r[3]) t.by = netHero(r[3] - 1); if (r[0] >= 1 && !t.st) { t.st = 1; t.t = 0; t.duck = true; t.to = [r[1], r[2]]; } if (r[0] >= 2 && t.st < 2) { if (t.to) { t.x = t.to[0]; t.y = t.to[1]; } RMB_thanks(t); } if (r[0] >= 3 && t.st < 3) RMB_goesHome(t); }, step(t, dt, L0) { RMB_captiveStep(t, dt, L0 || ED.L); } }
  }
});
/* a handle for tests and tools (window.__ed is set up by 99-start.js) */
window.__edBook = { K: RMB_K, rng: seed => RNG('emberdeep:rooms:' + seed), PLAN: RMB_PLAN, of: RMB_of, places: RMB_places, place: RMB_place, digs: RMB_digs, inside: RMB_in, at: RMB_at, all: RMB_all, begins: RMB_ringBegins, captive: RMB_captive, frees: RMB_frees, pays: RMB_pays, home: RMB_home, rouse: RMB_rouse, taken: RMB_taken, ROCK: RMB_ROCK, caskUp: RMB_caskUp, tempered: RMB_tempered, hot: RMB_hot, plinth: RMB_plinth, climbs: RMB_climbs, packs: RMB_packs };
