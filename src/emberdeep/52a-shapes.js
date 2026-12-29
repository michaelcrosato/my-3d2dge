/* =============================================================================
 * WHAT A SHAPE BRINGS WITH IT (the layouts' plans: 52-layouts.js)
 * WLD_furnish(L)              lays down what a level's plan has, before its theme dresses it: the track, the gears, the falls that feed its canals, a station's lamps, a nave's window light and organ; and keeps the places where a mechanic will want room
 * WLD_ownFloor(L, x, y, ...)  paints the floors that belong to a shape in any theme's colours: rails, the cloth, boards, the kerb of a well, what lies under the ice of a lake
 * WLD_bare(L, x, y)           is this a floor nothing may be set down on
 * WLD_clears(L)               what stands so near a track that no cart gets by steps aside, whoever set it there
 * WLD_calm(L)                 nobody stands where he would see a hero land (plan.calm)
 * WLD_wheel, WLD_carries      a floor that turns and carries whoever stands on it (TUNE.gearSpeed)
 * WLD_organ, WLD_lamps        the pipes that sound and light with every kill of a run, and the lamps that flare up before him down the hall
 * Everything here is drawn by the level's clock or the game's, changes no rule but the gears' and is filed as still for a shared world: a level's plan is the same on every device.
 * ============================================================================= */
/** Laid down as a theme sets a level up (51-themes.js WLD_setup), before its dressing, so nothing is put in the way of it: its track, its turning floors, and the places where a mechanic will want room. It draws nothing from the level's stream. */
function WLD_furnish(L0) {
  const P0 = L0.plan, keep = L0._wtk || (L0._wtk = []), at = q => [q.at[0] * T16, q.at[1] * T16]; if (P0.laid) return; P0.laid = true;
  if (P0.rails) WLD_track(L0);
  if (P0.gears) for (const q of P0.gears) WLD_wheel(L0, q); if (P0.rose) WLD_rose(L0, P0.rose); if (P0.organ) WLD_organ(L0, P0.organ);
  for (const q of P0.basins || []) WLD_feeds(L0, q); for (const q of P0.posts || []) { const [x, y] = at(q); WLD_deco(L0, 'post', x, y, { solid: true }); keep.push([x, y]); }
  for (const q of [].concat(P0.lanes || [], P0.wells || [], P0.altars || [])) keep.push(at(q)); if (P0.station) keep.push(P0.station.map(v => v * T16));
}

/** a floor nothing may be set down on: one that turns, and a shape's own track with a hand's breadth beside it (the few short rails a mine has of its theme are let be) */
function WLD_bare(L0, x, y) { const m = L0.map; if (m.floorAt(x, y) === 'gear') return true; return !!L0._wrj && [[0, 0], [7, 0], [-7, 0], [0, 7], [0, -7]].some(([a, b]) => m.floorAt(x + a, y + b) === 'rail'); }
/** whatever solid stands so near a shape's track that no cart gets by it (by the measure a cart goes by: 48b-hands-b.js HNB_railOn) steps aside by the little it lacks, whoever set it down, its theme or a mechanic; where there is no
 *  room for that it goes. (WLD_bare keeps a thing's middle off the rails; this is about the rest of it: a nest is a cell wide.) As the level is built, once every mechanic has placed its things */
function WLD_clears(L0) {
  const J = L0._wrj, W = L0.w, m = L0.map, on = (x, y, r) => { const cx = Math.floor(x / T16), cy = Math.floor(y / T16), d = 8.1 + r * .7; for (let j = cy - 2; j <= cy + 2; j++) for (let i = cx - 2; i <= cx + 2; i++) if (J[j * W + i] && Math.abs((i + .5) * T16 - x) < d && Math.abs((j + .5) * T16 - y) < d) return true; return false; };
  for (const t of L0.things) {
    const r = t.r || 5; if (!t.solid || t.dead || t.deco === 'cart' || !on(t.x, t.y, r)) continue; let to = null;
    for (let d = 1; d <= 20 && !to; d++) for (let k = 0; k < 16 && !to; k++) {
      const x = t.x + Math.cos(k * TAU / 16) * d, y = t.y + Math.sin(k * TAU / 16) * d; if (on(x, y, r) || ![[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]].every(([a, b]) => m.walkable(Math.floor((x + a * .7) / T16), Math.floor((y + b * .7) / T16))) || L0.things.some(q => q !== t && q.solid && !q.dead && Math.hypot(q.x - x, q.y - y) < (q.r || 5) + r)) continue; to = [x, y];
    }
    if (to) [t.x, t.y] = to; else t.dead = true;
  }
  L0.things = L0.things.filter(t => !t.dead);
}
/** Nobody knows of him as he lands (plan.calm, so many cells): a pack one of whom might see the landing from nearer than that, with a step to the side (over a low wall, past a pillar: rock alone hides anybody), stands somewhere
 *  else in its own room, where none does, or if its room has no such place in the nearest other that has; off the other packs. By place and not by number: none goes, and none is weaker. It draws nothing from the level's stream */
function WLD_calm(L0) {
  const m = L0.map, S = L0.start, far = L0.plan.calm * T16, about = [[0, 0]].concat([20, 36].flatMap(d => Array.from({ length: 8 }, (_, k) => [Math.cos(k * TAU / 8) * d, Math.sin(k * TAU / 8) * d]))), open = (x, y) => m.walkable(Math.floor(x / T16), Math.floor(y / T16));   // (so far about its middle a pack stands, 30-monsters-core.js spawnPack, and wanders)
  const clear = (x, y) => { const n = Math.ceil(Math.hypot(x - S.x, y - S.y) / 7); for (let i = 1; i < n; i++) if (m.cell(Math.floor(lerp(x, S.x, i / n) / T16), Math.floor(lerp(y, S.y, i / n) / T16)) === 1) return false; return true; }, seen = (x, y) => about.some(([a, b]) => Math.hypot(x + a - S.x, y + b - S.y) < far && open(x + a, y + b) && clear(x + a, y + b));
  const rooms = L0.rooms.slice(1).filter(r => r.thick !== 0), own = q => rooms.filter(r => q.x >= r.x * T16 && q.x < (r.x + r.w) * T16 && q.y >= r.y * T16 && q.y < (r.y + r.h) * T16);
  for (const q of L0.packs) {
    if (q.few || !seen(q.x, q.y)) continue; let to = null;
    for (const list of [own(q), rooms]) {
      const C = list.flatMap(r => Array.from({ length: Math.max(0, (r.w - 2) * (r.h - 2)) }, (_, k) => { const x = (r.x + 1.5 + k % (r.w - 2)) * T16, y = (r.y + 1.5 + Math.floor(k / (r.w - 2))) * T16; return [x, y, Math.hypot(x - q.x, y - q.y) + L0.packs.reduce((n, p) => n + (p === q ? 0 : Math.max(0, 70 - Math.hypot(p.x - x, p.y - y))), 0)]; })).sort((a, b) => a[2] - b[2]);
      to = C.find(([x, y]) => open(x, y) && !seen(x, y)); if (to) break;
    }
    if (to) [q.x, q.y] = to;
  }
}
/** what fills a canal: it falls from the wall at the end of it that is seen, as wide as the canal nearly */
function WLD_feeds(L0, q) {
  const a = q.from, b = q.to, l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = Math.round((a[0] - b[0]) / l) + 0, ny = Math.round((a[1] - b[1]) / l) + 0, [e, x, y] = nx + ny < 0 ? [a, nx, ny] : [b, -nx + 0, -ny + 0]; WLD_deco(L0, 'waterfall', (e[0] - x * .3) * T16, (e[1] - y * .3) * T16, { nx: x, ny: y, w: 13, rad: 20 });
  addThing(L0, { kind: 'WLD_mill' /* not words */, x: (e[0] - x * 1.75) * T16, y: (e[1] - y * 1.75) * T16, r: 0, solid: false, hittable: false, overVoid: true, dx: x, dy: y, lv: L0, a: 0, v: 1, update(dt) { const wet = L0.map.floorAt(this.x, this.y) === 'deep'; this.v = approach(this.v, wet ? 1 : 0, dt * .8); this.a += this.v * dt * 1.15; if (wet && WLD_awake(this) && Math.random() < dt * 9) P.add({ kind: 'dust', x: this.x + (Math.random() - .5) * 20, y: this.y + (Math.random() - .5) * 20, z: 2, vz: 12 + Math.random() * 14, g: 5, drag: 2, max: .7, size: 1.6, color: '#d8eef8' }); }, draw(r) { WLD_millDraw(this, r); } });
}
/** the mill wheel under a canal's fall: it goes round for as long as there is water under it, so whoever lets the canal out sees it stand from the far bank */
function WLD_millDraw(t, r) {
  if (!r.visible(t.x, t.y, 16, 40, 60, 30)) return; const R0 = 21, z0 = 17, W = t.tn || (t.tn = [WLD_tn(t.lv, '#6e4a2c'), WLD_tn(t.lv, '#4c4a56')]), v = r.view, ax = -t.dy, ay = t.dx, near = ax * v.fx + ay * v.fy > 0 ? 1 : -1, at = (a, d, o) => r.w(t.x + t.dx * Math.cos(a) * d + ax * o, t.y + t.dy * Math.cos(a) * d + ay * o, z0 + Math.sin(a) * d), n = 12, wd = 8;
  r.queue(t.x, t.y, 0, g => {
    const s = v.zoom || 1, line = (p, q, c, w) => px.line(g, p[0], p[1], q[0], q[1], c, Math.max(1, Math.round(w * s))), rim = (o, c, hi) => { for (let i = 0; i < 24; i++) { const a = t.a + i / 24 * TAU, b = t.a + (i + 1) / 24 * TAU; line(at(a, R0 - 3, o), at(b, R0 - 3, o), c, 2.6); line(at(a, R0 - 2, o), at(b, R0 - 2, o), hi, 1); } }, spokes = (o, c) => { for (let i = 0; i < 6; i++) line(at(t.a + i / 6 * TAU, 2, o), at(t.a + i / 6 * TAU, R0 - 3, o), c, 2); };
    spokes(-near * wd, W[0].deep); rim(-near * wd, W[0].deep, W[0].sh); for (let i = 0; i < n; i++) { const a = t.a + i / n * TAU; px.poly(g, [at(a, R0 - 6, -wd), at(a, R0 + 2, -wd), at(a, R0 + 2, wd), at(a, R0 - 6, wd)], Math.sin(a) > 0 ? W[0].base : W[0].sh); if (Math.sin(a) > -.2) line(at(a, R0 + 2, -wd), at(a, R0 + 2, wd), t.v > .1 && Math.sin(a) > .3 ? '#cfe8f8' : W[0].lt, 1); }
    line(at(0, 0, -wd - 3), at(0, 0, wd + 3), W[1].base, 4); spokes(near * wd, W[0].base); rim(near * wd, W[0].base, W[0].hi); const h = at(0, 0, near * (wd + 2)); px.disc(g, h[0], h[1], 3 * s, W[1].deep); px.disc(g, h[0], h[1], 2 * s, W[1].lt);
  }, { bias: .012 });
}
/* ---------- its track (plan.rails) ----------
 * Cells of the floor tag 'rail', which way each runs in L._wrd (1 along x, 2 along y, 3 both: 48b-hands-b.js runs carts by it), and in L._wrj which of its four sides a track leaves by (1 +x, 2 +y, 4 -x, 8 -y), by which it is painted: straight, round a
 * bend, or, where it can be left more than one way, a turntable. Every theme paints it (WLD_rail). A brazier in its way steps aside; ore carts stand here and there as dressing, the first at the station: hands make them run */
function WLD_track(L0) {
  const m = L0.map, w = L0.w, dir = L0._wrd = new Uint8Array(w * L0.h), join = L0._wrj = new Uint8Array(w * L0.h), ring = L0._wrr = new Uint8Array(w * L0.h), carts = [], R = RNG('emberdeep:track:' + ((L0.rec && L0.rec.seed) || 1));
  for (const q of L0.plan.rails) {
    const [ax, ay] = q.from.map(Math.floor), [bx, by] = q.to.map(Math.floor), dx = Math.sign(bx - ax), dy = Math.sign(by - ay), n = Math.max(Math.abs(bx - ax), Math.abs(by - ay));
    for (let k = 0; k <= n; k++) { const i = (ay + dy * k) * w + ax + dx * k; if (m.cells[i]) continue; m.floorTags[i] = 'rail'; dir[i] |= dx ? 1 : 2; if (q.ring) ring[i] = 1; if (k < n) join[i] |= dx > 0 ? 1 : dy > 0 ? 2 : dx < 0 ? 4 : 8; if (k) join[i] |= dx > 0 ? 4 : dy > 0 ? 8 : dx < 0 ? 1 : 2; }
    if (n > 7 && !q.ring) { const k = R.int(4, n - 3); carts.push([ax + dx * k, ay + dy * k, !dx]); }
  }
  for (const b of L0.torches) if (m.floorTags[WLD_i(L0, b.x, b.y)] === 'rail') for (const [x, y] of [[13, 0], [-13, 0], [0, 13], [0, -13]]) { const cx = Math.floor((b.x + x) / T16), cy = Math.floor((b.y + y) / T16); if (m.walkable(cx, cy) && !m.floorTags[cy * w + cx]) { b.x += x; b.y += y; break; } }
  const S = L0.plan.station, put = ([cx, cy, alongY]) => { const x = (cx + .5) * T16, y = (cy + .5) * T16; if (Math.hypot(x - L0.exit.x, y - L0.exit.y) < 60) return; WLD_deco(L0, 'cart', x, y, { solid: true, alongY }); L0._wtk.push([x, y]); };
  if (S) { const i = Math.floor(S[1]) * w + Math.floor(S[0]); put([S[0] - .5, S[1] - .5, dir[i] === 2]); } R.shuffle(carts); for (const q of carts.slice(0, 3)) put(q);
}
/** a point (x, y) of a floor that a shape has of its own, or undefined where the theme's painter (fn) has its way: the tags 'rail' and 'runner', the kerb of a well, and what lies under the ice of a lake */
function WLD_ownFloor(L0, x, y, tag, fn) {
  const P0 = L0.plan; if (!P0) return undefined;
  if (!tag || tag === 'pit') { const q = P0.eddy; if (!q) return undefined; const dx = x - q.at[0] * T16, dy = y - q.at[1] * T16, d = Math.hypot(dx, dy); return d > (q.r + 1.5) * T16 || (tag && d < (q.r + .1) * T16) ? undefined : WLD_kerb(L0, q, dx, dy, d); }   // (it lies over the corners of the pit's own cells too: a well is round)
  if (tag === 'runner') return WLD_runner(L0, x, y, (a, b) => fn(L0, a, b, null)); if (tag === 'rail' && L0._wrj) return WLD_rail(L0, x, y, (a, b) => fn(L0, a, b, null));
  if (tag === 'slabs') return RMB_paves(L0, x, y, (a, b) => fn(L0, a, b, null));   // (a room made by hand: 48c-room-book.js)
  if (tag === 'boards') return WLD_boards(L0, x, y); if (tag === 'ice' && P0.heart) return WLD_sunk(L0, x, y, standardFloor(L0, x, y, tag, null));
  return undefined;
}
/** the kerb of a well: two courses of wedge-shaped stones round it */
function WLD_kerb(L0, q, dx, dy, d) {
  const I = q.tn || (q.tn = (t => ({ b: E.hex(t.base), l: E.hex(t.lt), s: E.hex(t.sh), d: E.hex(t.deep), h: E.hex(t.hi) }))(E.tones(L0.pal.slab || L0.pal.stone || L0.pal.rock || '#8a8478'))), rim = (q.r + 1.5) * T16, far = rim - d, row = far < 11 ? 0 : 1, n = row ? 26 : 34, a = ((Math.atan2(dy, dx) / TAU + 1) * n + row * .5) % n, i = Math.floor(a), f = (a - i) * TAU * d / n, k = E.hash2(i + 40 * row, 7);
  if (far < 1.2 || (far > 10.2 && far < 11.6) || f < 1.1) return I.d; return k > .86 ? I.s : (row ? far < 13 : far < 2.6) ? I.l : f < 2.2 ? I.h : k < .3 ? I.l : I.b;
}
/** what lies under the ice of a cave's lake (c: the ice's own colour there): a great worm, coiled as it froze: its shadow, the ribs in it, its spine, and in the middle of the coil its skull */
function WLD_sunk(L0, x, y, c) {
  const H = L0.plan.heart, seed = (L0.rec && L0.rec.seed) >>> 0, I = H.worm || (H.worm = { x: H.at[0] * T16, y: H.at[1] * T16, R: H.r * T16 * .84, a: (seed >>> 3) % 628 / 100, s: seed & 1 ? 1 : -1 }), R0 = I.R, dx = x - I.x, dy = (y - I.y) * I.s, d = Math.hypot(dx, dy); if (d > R0 * 1.2) return c;
  const mix = (q, k) => [c[0] + (q[0] - c[0]) * k, c[1] + (q[1] - c[1]) * k, c[2] + (q[2] - c[2]) * k], DARK = [44, 78, 122], BONE = [206, 224, 236], T = 1.4 * TAU, at = Math.atan2(dy, dx);
  // the skull: p along the way it looks, q across it
  const e = I.a + T, r1 = R0 * .34, hx = Math.cos(e) * r1, hy = Math.sin(e) * r1, h = e + Math.PI / 2 + .35, p = (dx - hx) * Math.cos(h) + (dy - hy) * Math.sin(h), q = Math.abs(-(dx - hx) * Math.sin(h) + (dy - hy) * Math.cos(h)), wd = p < 4 ? 12.5 - p * p * .035 : 12 - (p - 4) * .34;
  if (p > -15 && p < 26 && q < wd) { if (q > wd - 1.6 || p < -13.4 || p > 24.4) return mix(DARK, .75); if (Math.hypot(p - 1, (q - 6.2) * 1.2) < 3.7) return mix(DARK, .95); if (Math.hypot(p - 18, (q - 2.6) * 1.6) < 1.7) return mix(DARK, .8); if (q < .8 && p < 12) return mix(DARK, .3); return mix(BONE, p > 6 && q > wd - 4 && ((Math.floor(p) % 4) + 4) % 4 < 1 ? .15 : .72); }
  let off = 1e9, u = 0; const ang = ((at - I.a) % TAU + TAU) % TAU; for (let k = 0; k < 2; k++) { const t = ang + k * TAU; if (t > T) break; const v = d - R0 * (1 - .66 * t / T); if (Math.abs(v) < Math.abs(off)) { off = v; u = t / T; } }
  const w = R0 * (u < .7 ? .02 + .125 * Math.sin(u / .7 * Math.PI / 2) : .145 - .06 * (u - .7) / .3), v = Math.abs(off); if (v > w + 2) return c; if (v > w) return mix(DARK, .25);
  const l = R0 * T * (u - .33 * u * u), m = (z, n) => ((z % n) + n) % n; if (v < 2.4) return m(l, 5) < 3.4 ? mix(BONE, .78) : mix(DARK, .7); if (v < w * .88 && u > .12 && m(l + v * .45, 8.5) < 2) return mix(BONE, .58); return mix(DARK, v > w - 1.4 ? .42 : .56);
}
/** a point of a track's cell: two rails on their sleepers over the theme's own ground; q: which sides it is left by */
function WLD_rail(L0, x, y, base) {
  const P0 = L0.pal, I = L0._wrl || (L0._wrl = { rail: E.tones(P0.rail || '#8a8a96'), wood: E.tones(P0.sleeper || E.mix(P0.plank || '#5a3e26', '#4a3220', .5)) }), T = I.t || (I.t = { l: E.hex(I.rail.lt), b: E.hex(I.rail.base), s: E.hex(I.rail.sh), h: E.hex(I.rail.hi), d: E.hex(I.rail.deep), wl: E.hex(I.wood.lt), w: E.hex(I.wood.base), wd: E.hex(I.wood.deep) });
  const i = WLD_i(L0, x, y), q = L0._wrj ? L0._wrj[i] : 0, lx = ((x % 16) + 16) % 16 - 8, ly = ((y % 16) + 16) % 16 - 8, ax = (q & 1) || (q & 4), ay = (q & 2) || (q & 8), two = ((q & 1) + (q >> 1 & 1) + (q >> 2 & 1) + (q >> 3 & 1)) === 2;
  if (ax && ay && !two) {   // a turntable: an iron plate, both tracks let into it
    const a = Math.abs(lx), b = Math.abs(ly), d = Math.hypot(a, b), on = Math.abs(a - 3.5) < .8 || Math.abs(b - 3.5) < .8; if (d > 8.4) return on ? T.s : WLD_ballast(base, x, y); if (d > 7.5) return T.wd; return on ? (Math.min(a, b) < 3 ? T.l : T.b) : d > 6.7 ? T.s : T.d;
  }
  let al, ac; if (ax && ay) { const cx = q & 1 ? 8 : -8, cy = q & 2 ? 8 : -8, dx = lx - cx, dy = ly - cy; ac = Math.hypot(dx, dy) - 8; al = Math.atan2(dy, dx) * 8 + 400; } else { ac = ax || !ay ? ly : lx; al = (ax || !ay ? x : y) + 7000; }   // (round a bend a quarter of a circle about the corner it goes round)
  if (Math.abs(ac + 3.5) < .9 || Math.abs(ac - 3.5) < .9) return (((ac % 1) + 1) % 1) < .45 ? T.h : T.s; const la = al % 7; if (la < 2.6 && Math.abs(ac) < 6.5) return la < .6 ? T.wl : la > 2 ? T.wd : T.w; return WLD_ballast(base, x, y);
}
/** the ground between the rails: the theme's own, trodden and strewn */
const WLD_ballast = (base, x, y) => { const c = base(x, y) || [60, 52, 48], k = E.hash2(Math.floor(x / 2), Math.floor(y / 2)) < .5 ? .72 : .86; return [c[0] * k, c[1] * k, c[2] * k]; };

/* ---------- the cloth down the middle of a hall (floor tag 'runner') ---------- */
/** a point of it: a hem along its edges, a lozenge every so often, worn thin here and there */
function WLD_runner(L0, x, y, base) {
  const m = L0.map, tg = m.floorTags, w = L0.w, i = WLD_i(L0, x, y), on = j => tg[j] === 'runner', lx = ((x % 16) + 16) % 16, ly = ((y % 16) + 16) % 16, I = L0._wrn || (L0._wrn = [E.tones(L0.pal.cloth || E.mix(L0.pal.rune || '#8a2a3a', '#2a0a18', .62))].map(t => ({ b: E.hex(t.base), l: E.hex(t.lt), h: E.hex(t.hi), s: E.hex(t.sh), d: E.hex(t.deep) }))[0]);
  const e = Math.min(on(i - 1) ? 99 : lx, on(i + 1) ? 99 : 16 - lx, on(i - w) ? 99 : ly, on(i + w) ? 99 : 16 - ly), wear = WLD_n(x * .07 + 3, y * .07); if (e < .9 || (wear > .74 && e < 4)) return base(x, y);
  if (e < 1.9) return I.d; if (e < 3.4) return I.l; if (e < 4.2) return I.d; if (wear > .7 && WLD_n(x * .5, y * .5) > .5) return base(x, y);
  const along = on(i - 1) || on(i + 1) ? (on(i - w) && on(i + w) ? 0 : x) : y, u = ((along % 48) + 48) % 48 - 24, far = Math.abs(u) * .8 + Math.max(0, 14 - e); if (Math.abs(far - 9) < 1) return I.h; if (far < 4.4) return I.l;   // (its lozenges, two cells across)
  return ((Math.floor(x) + Math.floor(y)) & 3) === 0 || wear < .3 ? I.s : I.b;
}

/* ---------- boards on the floor (floor tag 'boards'): a station's platform ---------- */
function WLD_boards(L0, x, y) {
  const m = L0.map, tg = m.floorTags, w = L0.w, i = WLD_i(L0, x, y), on = j => tg[j] === 'boards', I = L0._wbd || (L0._wbd = (t => ({ b: E.hex(t.base), l: E.hex(t.lt), h: E.hex(t.hi), s: E.hex(t.sh), d: E.hex(t.deep) }))(E.tones(L0.pal.plank || '#6e4e30'))), lx = ((x % 16) + 16) % 16, ly = ((y % 16) + 16) % 16;
  const alongX = L0.plan.station && L0._wrd[Math.floor(L0.plan.station[1]) * w + Math.floor(L0.plan.station[0])] === 1, fx = on(i + 1) ? 99 : 16 - lx, fy = on(i + w) ? 99 : 16 - ly; if (fx < 3 || fy < 3) return (alongX ? fx < 3 ? y : x : fy < 3 ? x : y) % 5.3 < .8 ? I.d : I.s;   // (its two near sides stand a step above the floor)
  if ((!on(i - 1) && lx < 1.2) || (!on(i - w) && ly < 1.2)) return I.d; const a = alongX ? x : y, b = alongX ? y : x, q = a / 5.33, k = Math.floor(q), f = q - k, v = E.hash2(k, 31); if (f < .16) return I.d; if (f < .32) return I.h;
  const nail = ((b % 16) + 16) % 16; if (f > .5 && f < .72 && (Math.abs(nail - 3) < .6 || Math.abs(nail - 13) < .6)) return I.d; if ((b * .4 + v * 9) % 3.7 < .3) return I.s; return v < .3 ? I.s : v > .8 ? I.l : I.b;
}

/* ---------- light through a round window (plan.rose) ----------
 * It lies on the floor of the crossing, long as the sun is low: twelve petals of glass round a wheel. It only lies there, and shimmers a little as clouds would have it */
function WLD_rose(L0, q) {
  const x = q.at[0] * T16, y = q.at[1] * T16, [dx, dy] = q.dir, P0 = L0.pal, C = ['#d83a4a', '#e8a030', '#4a58d8', '#e8a030'].map(c => WLD_c(L0, c)), lies = (a, d) => { const u = Math.cos(a) * d * 1.45, v = Math.sin(a) * d; return [x + dx * u - dy * v, y + dy * u + dx * v]; }, out = [];
  const leaf = (n, a0, r0, r1, wide, c) => { for (let i = 0; i < n; i++) { const a = a0 + i / n * TAU, p = []; for (const [f, s] of [[0, 0], [.3, .8], [.62, 1], [.86, .74], [1, 0], [.86, -.74], [.62, -1], [.3, -.8]]) p.push(lies(a + s * wide / (r0 + (r1 - r0) * f), r0 + (r1 - r0) * f)); out.push([p, c[i % c.length]]); } };
  leaf(12, 0, 19, 47, 5.6, C); leaf(12, TAU / 24, 47, 56, 3.2, [C[2], C[0]]); leaf(6, 0, 5, 17, 4, [C[1], C[0]]); const heart = []; for (let i = 0; i < 10; i++) heart.push(lies(i / 10 * TAU, 4.4)); out.push([heart, '#fff0c0']);
  return addThing(L0, { kind: 'WLD_rose' /* not words */, x, y, r: 0, solid: false, hittable: false, draw(r) {
    if (!r.visible(x, y, 0, 100, 80, 80)) return; const k = .4 + .05 * Math.sin(game.time * .7) + .03 * Math.sin(game.time * 1.9 + 2); r.decal(g => px.blend(g, k, 'add', () => { for (const [p, c] of out) px.poly(g, p.map(([a, b]) => r.w(a, b, 0)), c); }), { emissive: .3 });
  } });
}

/* ---------- the organ (plan.organ), and the lamps before it ----------
 * Thirteen pipes against the end wall of a nave. Every kill of a run (the streak, where the depth has one: 47-mechanics-b.js; else kills within 2.5 s of each other) sounds the next pipe, up the scale of C minor, and lights it, and it stays lit for as long as the run lasts: he hears from the far
 * end of the hall how he is doing. What he sees of it is the hall (WLD_lamps): the lamps stand two and two down either side of it, and with each kill the next two flare up, from where he began on toward the altar, then those behind him. The light runs before him the way he is to go; it burns
 * higher the longer the run is, leaps with every kill, and goes down all at once as it ends. With the thirteenth it is white, and the organ burns. No rule of its own in any of it. at: against the wall; dir: the way it looks; lit: the lamps' places, two and two, from the door on */
const WLD_ORGAN = { tall: [40, 35, 30, 26, 30, 37, 47, 37, 30, 26, 30, 35, 40], notes: [0, 2, 3, 5, 7, 8, 10, 12, 14, 15, 17, 19, 24], low: 130.8, run: 2.5 };
function WLD_organ(L0, q) {
  const [dx, dy] = q.dir, x = q.at[0] * T16, y = q.at[1] * T16;
  return addThing(L0, { kind: 'WLD_organ' /* not words */, x, y, r: 0, solid: false, hittable: false, dx, dy, lv: L0, lit: new Float32Array(13), lamps: null, spots: (q.lit || []).map(([a, b]) => [a * T16, b * T16]), from: 0, leap: 0, n: 0, left: 0, slain: ED.stats ? ED.stats.kills : 0, z0: L0.map.height(Math.floor(q.at[0]), Math.floor(q.at[1])) || 0, update(dt) { WLD_organPlays(this, dt); WLD_lamps(this, dt); }, draw(r) { WLD_organDraw(this, r); WLD_lampsDraw(this, r); } });
}
/** its hall's lamps with the run (t.n: how long it is): each pair's k, 0 to 1, how far it has flared up. A lamp gives by so much more light than it had, whatever else has turned it down or up meanwhile */
function WLD_lamps(t, dt) {
  if (!t.lamps) { t.lamps = []; for (let i = 0; i + 1 < t.spots.length; i += 2) t.lamps.push({ k: 0, x: (t.spots[i][0] + t.spots[i + 1][0]) / 2, y: (t.spots[i][1] + t.spots[i + 1][1]) / 2, b: [t.spots[i], t.spots[i + 1]].map(([x, y]) => t.lv.torches.find(b => Math.hypot(b.x - x, b.y - y) < 20)).filter(Boolean) }); }
  const N = t.lamps.length, h = (ED.net && netOwn()) || nearestHero(t.x, t.y); if (t.n > (t.had || 0)) { t.leap = 1; if (!t.had && h) t.from = t.lamps.reduce((a, q, i) => (Math.hypot(q.x - h.x, q.y - h.y) < Math.hypot(t.lamps[a].x - h.x, t.lamps[a].y - h.y) ? i : a), 0); } t.had = t.n; t.leap = Math.max(0, t.leap - dt * 2.6);
  t.lamps.forEach((q, i) => {
    const on = (i >= t.from ? i - t.from : N - 1 - i) < t.n; if (!on && !q.k) return; q.k = approach(q.k, on ? 1 : 0, dt * (on ? 6 : 2.8)); const k = 1 + q.k * (.2 + .25 * Math.min(1, t.n / 13) + .25 * t.leap);
    for (const b of q.b) { b.i = (b.i === undefined ? 1.25 : b.i) / (b.run || 1) * k; b.radius = (b.radius || 124) / (b.wide || 1) * (1 + .12 * q.k); b.run = k; b.wide = 1 + .12 * q.k; if (on && Math.random() < dt * 2.5 && WLD_awake(b)) P.add({ kind: 'ember', x: b.x + (Math.random() - .5) * 6, y: b.y + (Math.random() - .5) * 6, z: 26, vz: 26 + Math.random() * 20, drag: .4, max: 1, color: '#ffb45a' }); }
  });
}
/** where the flame of a lamp stands over its foot, a prop's in its own picture (units of the picture, upright in every view), a brazier's in the world */
const WLD_FLAME = { candelabra: 17, torch: 15, firedrum: 16, crystal: 12, lamp: 32 };
/** a tall flame over each lamp that is up: three tongues that lick round each other, crimson at the edge and gold within, white all through from the thirteenth kill on */
function WLD_lampsDraw(t, r) {
  if (!t.lamps) return; const hot = clamp((t.n - 9) / 4, 0, 1), out = E.mix('#e8482a', '#ffa83a', hot), mid = E.mix('#ffa03a', '#ffe48a', hot), core = E.mix('#fff0c0', '#ffffff', hot), s = r.view.zoom || 1;
  for (const q of t.lamps) if (q.k > .02) for (const b of q.b) {
    if (!r.visible(b.x, b.y, 20, 30, 70, 40)) continue; const up = WLD_FLAME[b.kind];
    r.queue(b.x, b.y, up ? 0 : 11, g => {
      const [x, y0] = r.w(b.x, b.y, up ? 0 : 11), y = y0 - (up || 0) * s, H = q.k * (15 + 13 * Math.min(1, t.n / 13) + 9 * t.leap) * s, T = b.t * 1.15, w = (3.1 + 1.3 * hot) * s * (.5 + .5 * q.k); px.glow(g, 1);
      for (const [c, k, u] of [[out, 1, 1], [mid, .66, .72], [core, .34, .42]]) for (let i = -1; i < 2; i++) { const a = T * (9 + i) + i * 2.1, h = H * u * (i ? .62 + .14 * Math.sin(a) : .92 + .1 * Math.sin(a * 1.3)), sw = (Math.sin(a * .7) * 1.6 + i * 1.5) * s * u; px.poly(g, [[x + (i * 1.7 - k * 1) * w * .8, y], [x + i * w * .9 + sw * .5 - k * w * .7, y - h * .42], [x + i * w * .6 + sw, y - h], [x + i * w * .9 + sw * .5 + k * w * .7, y - h * .42], [x + (i * 1.7 + k * 1) * w * .8, y]], c); }
      r.glowDisc(g, x, y - H * .3, (8 + 4 * t.leap) * s * q.k, out, .16); r.glowDisc(g, x, y - H * .15, 4 * s * q.k, mid, .3);
    }, { emissive: true, bias: .004 });
  }
}
function WLD_organPlays(t, dt) {
  const S = t.lv.MKB_rush, now = ED.stats ? ED.stats.kills : 0, fresh = Math.max(0, now - t.slain), was = t.n; t.slain = now; t.left = fresh ? WLD_ORGAN.run : t.left - dt; if (S) t.n = S.t > 0 ? S.n : 0; else if (fresh) t.n += fresh; else if (t.left <= 0) t.n = 0;
  for (let i = 0; i < 13; i++) { const on = i < t.n; t.lit[i] = approach(t.lit[i], on ? .62 : 0, dt * (on ? .9 : .7)); } if (t.n <= was) return;
  const i = (t.n - 1) % 13, h = (ED.net && netOwn()) || nearestHero(t.x, t.y), k = h ? .3 + .7 * hndNear(h, t, 1.6) : 0, f = WLD_ORGAN.low * Math.pow(2, WLD_ORGAN.notes[i] / 12); t.lit[i] = 1; if (game.time - (t.rang || 0) < .07) return; t.rang = game.time;   // (several felled in one blow: one pipe's sound for them all, each its light)
  sfx([{ wave: 'saw', freq: f, dur: .75, vol: .035 * k }, { wave: 'triangle', freq: f * 2, dur: .6, vol: .05 * k }, { wave: 'sine', freq: f / 2, dur: .9, vol: .1 * k }], { vary: 0 }); if (t.n % 13 === 0) { sfx([{ wave: 'saw', freq: WLD_ORGAN.low, dur: 1.8, vol: .05 * k }, { wave: 'saw', freq: WLD_ORGAN.low * 1.5, dur: 1.8, vol: .04 * k }, { wave: 'saw', freq: WLD_ORGAN.low * 2.378, dur: 1.8, vol: .035 * k }], { vary: 0 }); t.lit.fill(1); }
}
function WLD_organDraw(t, r) {
  const { x, y, z0, dx, dy } = t, v = r.view; if (!r.visible(x, y, z0 + 30, 90, 90, 90)) return; const all = t.lit.reduce((a, b) => a + b, 0) / 13, hot = '#ffb45a', near = -dx * v.fx - dy * v.fy > .3, P0 = t.lv.pal, M = t.tn || (t.tn = [E.tones(E.mix(P0.bone || P0.stone || P0.slab || '#cfc6a8', '#c8a050', .35)), E.tones('#3c2a24')]);
  if (all > .02) L.add(x + dx * 14, y + dy * 14, z0 + 18, 50 + 80 * all, .25 + .9 * all, { color: '#ffb868' });
  r.queue(x, y, z0, g => {   // (as the wall it stands on, it is cut low where the camera looks from behind it)
    const s = v.zoom || 1, ax = -dy, ay = dx, wide = Math.max(2, 2.3 * s), up = near ? .16 : 1, foot = [[-34, 6], [34, 6], [34, 0], [-34, 0]].map(([a, z]) => r.w(x + ax * a + dx * 3, y + ay * a + dy * 3, z0 + z)); px.poly(g, foot, M[1].base); px.line(g, foot[0][0], foot[0][1], foot[1][0], foot[1][1], M[1].hi);
    for (let i = 0; i < 13; i++) {
      const o = (i - 6) * 5, h = WLD_ORGAN.tall[i] * up, k = t.lit[i], b = r.w(x + ax * o, y + ay * o, z0 + 5), a = r.w(x + ax * o, y + ay * o, z0 + 5 + h), T = M[0], X = Math.round(b[0]), H = b[1] - a[1]; if (H < 2) continue;
      px.rect(g, X - wide, a[1], wide * 2, H, T.base); px.rect(g, X - wide, a[1], Math.max(1, wide * .6), H, T.lt); px.rect(g, X + wide - Math.max(1, wide * .7), a[1], Math.max(1, wide * .7), H, T.sh); px.ell(g, X, a[1], wide, wide * .55, T.deep); px.line(g, X - wide, b[1], X - wide, a[1], T.deep);
      if (near) continue; const my = b[1] - 8 * s; px.rect(g, X - wide + 1, my, wide * 2 - 2, Math.max(2, 3 * s), k > .05 ? E.mix('#3a1a10', hot, Math.min(1, k * 1.3)) : '#1a1210'); px.rect(g, X - wide, my - Math.max(1, s), wide * 2, Math.max(1, s), T.hi); px.rect(g, X - wide, my + 6 * s, wide * 2, Math.max(1, s), T.sh);
      if (k > .05) { px.glow(g, 1); px.blend(g, .5 * k, 'add', () => px.rect(g, X - wide + 1, a[1], wide * 2 - 2, H, hot)); r.glowDisc(g, X, a[1] - 1, (3 + 6 * k) * s, '#ffcf8a', .5); r.glowDisc(g, X, my + 1, 4 * s, hot, .35); }
    }
  }, { bias: .01 });
}

/* ---------- its turning floors (plan.gears) ----------
 * A great gear let into the floor (its cells tagged 'gear': nothing solid is put there). Whoever has his feet on it is carried round, faster the nearer he is to its rim, TUNE.gearSpeed a second there and the same on every one of a train, as teeth that mesh must; what lies on
 * it goes with it. Which way it turns is seen a room away. No rule of its own beyond that: a shape's floor, as rails are. The level's clock, plus how far the hands at a bar have taken it (48e-heavy-gears.js), keeps its teeth in the next one's gaps. */
/** how far a second gear t turns, radians: its way, its rim as fast as every other's */
const WLD_turning = t => t.way * (TUNE.gearSpeed + (t.lv.WHL ? t.lv.WHL.extra : 0)) / t.rad;
const WLD_angle = (t, g = t) => g.ph + g.way * (TUNE.gearSpeed * (t.lv.t || 0) + (t.lv.WHL ? t.lv.WHL.travel : 0)) / g.rad;
function WLD_axle(L0, x, y, g) {
  return addThing(L0, { kind: 'WLD_axle' /* not words */, x, y, r: 15, solid: true, hittable: false, top: 13, mapColor: '#c8963c', lv: L0, g, draw(r) { WLD_axleDraw(this, r); } });
}
function WLD_wheel(L0, q) {
  const all = L0.plan.gears, k = all.indexOf(q), rad = q.r * T16, hub = all[0]; let ph = 0;   // (ph: as the first turns the other way, a tooth of this one stands in a gap of that one where they meet)
  if (k) { const a = Math.atan2(q.at[1] - hub.at[1], q.at[0] - hub.at[0]), u = ((a / TAU * hub.n) % 1 + 1) % 1; ph = a + Math.PI - (.5 - u) * TAU / q.n; }
  if (k) {   // (the axle: solid, low enough to see over; no path is found through it)
    const c = [Math.floor(q.at[0]), Math.floor(q.at[1])]; for (const [a, b] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) if (Math.hypot(c[0] + a + .5 - q.at[0], c[1] + b + .5 - q.at[1]) < 1.05) L0.map.blocked[(c[1] + b) * L0.w + c[0] + a] = 1;
    WLD_axle(L0, q.at[0] * T16, q.at[1] * T16, { way: q.turn, rad, ph });
  }
  return addThing(L0, { kind: 'WLD_wheel' /* not words */, x: q.at[0] * T16, y: q.at[1] * T16, r: 0, rad, n: q.n, ph, way: q.turn, solid: false, hittable: false, lv: L0, overVoid: true, update(dt) { WLD_carries(this, dt); }, draw(r) { WLD_wheelDraw(this, r); } });
}
/** the step of one: everybody on it, and what lies there */
function WLD_carries(t, dt) {
  const w = WLD_turning(t), R2 = (t.rad - 2) ** 2, on = u => { const dx = u.x - t.x, dy = u.y - t.y; return dx * dx + dy * dy < R2; }, c = Math.cos(w * dt), s = Math.sin(w * dt), turn = (o, a, b) => { const dx = o[a] - t.x, dy = o[b] - t.y; o[a] = t.x + dx * c - dy * s; o[b] = t.y + dx * s + dy * c; }, carry = u => {
    if (t.lv.WHL && t.lv.WHL.extra && dt > 0) {   // (on a fast gear the tangent would walk him outwards. Give him the chord, in the clock that takes his next step, even inside a well of stilled time)
      const d = dt * (u.team === 'foe' ? foeClock(u) : 1); if (d > 0) { const dx = u.x - t.x, dy = u.y - t.y, v = u.drift || (u.drift = [0, 0]); v[0] += (dx * (c - 1) - dy * s) / d; v[1] += (dx * s + dy * (c - 1)) / d; } return;
    }
    const vx = -(u.y - t.y) * w, vy = (u.x - t.x) * w; u.drift = u.drift ? [u.drift[0] + vx, u.drift[1] + vy] : [vx, vy]; };
  for (const h of ED.heroes) if (h.alive && (h.z || 0) < 2.2 && !(h.act && (h.act.placed || h.act.collide === false)) && on(h)) carry(h);
  if (ED.net !== 'client') for (const m of ED.foes) if (m.alive && !(m.spawnT > 0) && !m.canFly && !m.air && (m.z || 0) < 2.2 && !(m.act && m.act.placed) && on(m)) { carry(m); if (!(m.ai && m.ai.aware)) { m.facing += w * dt; if (m.homeX !== undefined) turn(m, 'homeX', 'homeY'); if (m.ai && m.ai.wx !== undefined) turn(m.ai, 'wx', 'wy'); } }   // (one at rest rests there, its post going round with it)
  if (t.lv.WHL && t.lv.WHL.extra && ED.net !== 'client') for (const m of ED.allies) if (m.alive && !(m.z > 1) && !m.grip && !m.air && !m.dash && !actPlaced(m.act) && on(m)) turn(m, 'x', 'y');   // (a hound or an echo walks by its own step, after this one)
  for (const m of ED.corpses) if (!((m.z || 0) > 1) && on(m)) turn(m, 'x', 'y'); for (const d of ED.drops) if (d.rest && on(d)) turn(d, 'x', 'y');
}
/** drawn on the floor: the slot it lies in, its teeth, a rim, six spokes with the dark of the works between them under a grate, a hub with its bolts */
function WLD_wheelDraw(t, r) {
  if (!r.visible(t.x, t.y, 0, t.rad * 1.6, t.rad * 1.3, t.rad * 1.3)) return; const lv = t.lv, P0 = lv.pal, a0 = WLD_angle(t), I = t.tn || (t.tn = { m: E.tones(E.mix(P0.gear || P0.brass || E.mix(P0.stone || P0.slab || P0.rock || '#6a6472', '#9a8a6a', .3), '#241c1a', .42)), p: E.tones(E.mix(P0.iron || P0.stone2 || P0.slab2 || '#4a4652', '#1a1820', .3)) }), R0 = t.rad, X = t.x, Y = t.y;
  const w = (a, d) => r.w(X + Math.cos(a) * d, Y + Math.sin(a) * d, 0);
  r.decal(g => {
    const M = I.m, D = '#100d14', poly = (pts, c) => px.poly(g, pts, c), disc = (d, c, n = 44) => { const p = []; for (let i = 0; i < n; i++) p.push(w(i / n * TAU, d)); poly(p, c); }; disc(R0 + 5, D, 56);
    const teeth = (out, c) => { const p = []; for (let i = 0; i < t.n; i++) { const b = a0 + i / t.n * TAU, k = TAU / t.n; p.push(w(b - k * .31, R0 - 3.4 - out), w(b - k * .17, R0 + 3 - out), w(b + k * .17, R0 + 3 - out), w(b + k * .31, R0 - 3.4 - out)); } poly(p, c); }; teeth(0, M.sh); teeth(1, M.base);
    disc(R0 * .885, M.lt); disc(R0 * .885 - 1, M.base); disc(R0 * .775, M.deep); disc(R0 * .775 - 1, I.p.base);
    for (let i = 0; i < 6; i++) { const b = a0 + (i + .5) / 6 * TAU, p = []; for (let j = 0; j <= 4; j++) p.push(w(b - .33 + j / 4 * .66, R0 * .7)); for (let j = 4; j >= 0; j--) p.push(w(b - .24 + j / 4 * .48, R0 * .33)); poly(p, '#17141c'); for (let j = 1; j < 6; j++) { const d = R0 * (.33 + .37 * j / 6), A = w(b - .3, d), B = w(b + .3, d); px.line(g, A[0], A[1], B[0], B[1], I.p.sh, 2); } }
    for (let i = 0; i < 12; i++) { const b = a0 + i / 12 * TAU, q = w(b, R0 * .832); px.rect(g, q[0] - 1, q[1] - 1, 2, 2, M.hi); px.dot(g, q[0], q[1] + 1, M.deep); }
    disc(R0 * .25, M.deep, 26); disc(R0 * .25 - 1, M.base, 26); disc(R0 * .17, I.p.lt, 20); disc(R0 * .15, I.p.base, 20); for (let i = 0; i < 6; i++) { const q = w(a0 + i / 6 * TAU, R0 * .21); px.dot(g, q[0], q[1], M.hi); }
    const q0 = w(a0, R0 * .15), q1 = w(a0 + Math.PI, R0 * .15); px.line(g, q0[0], q0[1], q1[0], q1[1], I.p.deep, 2);
  });
}
/** the drum a gear turns on: a brass cylinder with a collar, a crown of bolts, and on its top a slot that shows it turning */
function WLD_axleDraw(t, r) {
  if (!r.visible(t.x, t.y, 0, 50, 60, 50)) return; const a0 = WLD_angle(t, t.g), P0 = t.lv.pal, M = t.tn || (t.tn = E.tones(P0.gear || P0.brass || E.mix(P0.stone || P0.slab || P0.rock || '#6a6472', '#c8963c', .55)));
  const tall = t.WHL ? MOV_tall(r.view) : 1, at = (a, d, z) => r.w(t.x + Math.cos(a) * d, t.y + Math.sin(a) * d, z * tall), disc = (g, d, z, c, n = 24) => { const p = []; for (let i = 0; i < n; i++) p.push(at(i / n * TAU, d, z)); px.poly(g, p, c); };
  if (t.WHL && r.view.id === 'side') return;   // (the section through the drum has a face of its own: WHL_side)
  r.queue(t.x, t.y, 0, g => {
    disc(g, 18, 0, '#0f0c14'); for (let z = 0; z < 4; z++) disc(g, 16.5, z, M.sh); disc(g, 16.5, 4, M.base); disc(g, 14.5, 4, M.deep); for (let z = 4; z < 12; z++) disc(g, 13, z, z % 4 === 3 ? M.deep : M.sh); disc(g, 13.6, 12, M.deep); disc(g, 13.6, 13, M.lt); disc(g, 12.4, 13, M.base); disc(g, 6.4, 13, M.sh); disc(g, 5.6, 13, M.deep);
    for (let i = 0; i < 8; i++) { const q = at(a0 + i / 8 * TAU, 9.8, 13); px.rect(g, q[0] - 1, q[1] - 1, 2, 2, M.hi); px.dot(g, q[0], q[1] + 1, M.deep); } const p = [[-.14, 12], [.14, 12], [Math.PI - .14, 12], [Math.PI + .14, 12]].map(([a, d]) => at(a0 + a, d, 13)); px.poly(g, p, M.deep); px.line(g, p[0][0], p[0][1], p[3][0], p[3][1], M.hi);
  }, { gives: !!t.WHL });
}
netFile({ things: { WLD_wheel: { still: true }, WLD_axle: { still: true }, WLD_rose: { still: true }, WLD_organ: { still: true }, WLD_mill: { still: true } } });   // (what it does to his own hero it does on his own copy; what it does to monsters is the host's to say)
