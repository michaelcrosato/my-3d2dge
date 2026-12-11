/* =============================================================================
 * THE LANTERN QUARTER, INSIDE (D135): a house of the quarter (56-town.js) is the town scene with another map.
 * goTown({ inside: id }) builds INSIDE[id] in place of Emberhold: ED.mode stays 'town' and ED.L.inside names the house,
 * so all the town is holds inside with no new mode (no foes, the pause menu without the portal, saving, revival, the
 * town's song: a quieter mix of it here, as heard through the walls). A room: a TileMap of its own walls, the back ones
 * full height with windows on the dusk, the ones toward the camera cut down; a plank floor and rugs; lamps through the
 * light list. The hero stands just inside the door, facing in; walking out through it (or USE at it) runs
 * goTown({ arrive: 'door', from: id }): back in Emberhold on that door's step, facing out. A room is about its house's
 * footprint, so it fits a phone held upright at the town's zoom (the camera holds it centred; past that, it follows him
 * as the town does). M1 (docs/HANDOFF-MUSEUM.md): both rooms built, lit and furnished, holding no exhibits yet.
 * INSIDE[id] (TOWN.inside: the routes #museum and #workshop, 99-start.js) = {
 *   name, where (the HUD's line), w, h (the room's cells, its walls included), door (the doorway's cell in the south
 *   wall), wall (its TileMap wall type: QTR_wall's decorate paints the inner faces), floor(x, y) -> [r, g, b], ambient,
 *   furnish(L, add, K) (its pieces; K: TOWN.kit, the town's painters and shapes) }
 * ============================================================================= */
const INSIDE = TOWN.inside = {};
/* the town's song in a house: the melody and the bass softer, the arpeggio low, no drums (a fade either way) */
const QTR_MIX = [.45, .7, .35, 0];
function QTR_mix(inside) {
  const C = A.song; if (!C || C.src !== REG.songs.town) return;
  C.tracks.forEach((t, i) => A.layer(t.k, inside ? (QTR_MIX[i] === undefined ? .5 : QTR_MIX[i]) : 1, .8));
}
/* TOWN.build with a house: its room when o.inside names one of INSIDE, else Emberhold (56-town.js); both carry the song's mix */
{
  const outside = TOWN.build || TOWN.fallback;
  TOWN.build = (o = {}) => {
    const id = o.inside && Object.hasOwn(INSIDE, o.inside) && TOWN.kit ? o.inside : null, L0 = id ? QTR_room(id, INSIDE[id]) : outside(o);
    L0.mix = () => QTR_mix(!!id);
    return L0;
  };
}
/** back out through the door: its creak, then Emberhold with him on that door's step, facing out (once: the fade freezes the room) */
function QTR_leave(id) {
  const L0 = ED.L, h = ED.hero, K = TOWN.kit; if (!L0 || L0.leaving) return;
  L0.leaving = true; if (h) K.tsfx(K.snd.creak, h.x, h.y); goTown({ arrive: 'door', from: id });
}

/* ---------- the floor: planks running east-west (staggered butt joints, a nail at each, streaks of grain), runners and rugs ---------- */
/** P: { c: [three board colours], line, nail, grain }; seed: each room's own boards */
function QTR_planks(x, y, P, seed) {
  const K = TOWN.kit, row = Math.floor(y / 5.5), ly = y - row * 5.5, len = 22 + Math.floor(K.hs(row, seed) * 24), off = Math.floor(K.hs(row, seed + 1) * len), j = (x + off) % len;
  if (ly < .9 || j < .9) return P.line;
  if (Math.abs(j - 2.3) < .6 && Math.abs(ly - 2.7) < .6) return P.nail;
  if (K.nz(x * .45 + seed, y * 2.6) > .8) return P.grain;
  return P.c[Math.floor(K.hs(Math.floor((x + off) / len), row * 3 + seed) * 3)];
}
/** a runner laid north-south: fringe at its two ends, a gold border, a chain of diamonds down its middle; R: { x0, y0,
 *  x1, y1, c, b, m } (world units, colours), its tones made once */
function QTR_runner(x, y, R) {
  if (x < R.x0 || x >= R.x1 || y < R.y0 || y >= R.y1) return null;
  const rgb = TOWN.kit.rgb, P = R._p || (R._p = { c: rgb(R.c), cs: rgb(E.shade(R.c, -.22)), b: rgb(R.b), bs: rgb(E.shade(R.b, -.3)), m: rgb(R.m), f: rgb('#e8d8b0') });
  const u = x - R.x0, v = y - R.y0, w = R.x1 - R.x0, h = R.y1 - R.y0;
  if (v < 2.5 || h - v < 2.5) return Math.floor(u) % 2 === 0 ? P.f : null;                         // the fringe
  const e = Math.min(u, w - u, v - 2.5, h - 2.5 - v);
  if (e < 3) return e < 1 ? P.bs : P.b;                                                         // the border
  if (e < 4.2) return P.cs;
  const cu = Math.abs(u - w / 2) / (w / 2 - 4.2), cv = ((v - 2.5) % 16) / 16, dm = cu + Math.abs(cv - .5) * 2;   // a diamond every 16 units
  if (Math.abs(dm - .78) < .1) return P.b;
  if (dm < .42) return (Math.floor(u / 2.5) + Math.floor(v / 2.5)) & 1 ? P.m : P.b;
  return (Math.floor(u * 2) + Math.floor(v)) % 9 === 0 ? P.cs : P.c;
}

/* ---------- the walls: decorate paints each inner face as it is baked (cached with the wall): a wainscot of dark panels to
 * the dado rail, the upper wall, a cornice; the windows on the dusk. Outer faces (the ledge the cutaway leaves) are the
 * house's wall in shadow ---------- */
const QTR_DUSK = ['#2e1e4c', '#4a2a5e', '#6a3458', '#94485c', '#c8705c', '#e8985e'];   // the town's dusk, top to horizon
/** an inner face? (the cell across it is the room's floor) */
const QTR_inner = (f, w, h) => { const ox = f.cx + f.nx, oy = f.cy + f.ny; return ox > 0 && oy > 0 && ox < w - 1 && oy < h - 1; };
/** a window on the dusk, centred at u, from z0, half width hw, glass height gh: a stone (or oak) surround, the sky in
 *  bands down to the horizon's glow, a ridge of far pines, a star, the leading; arched or square-headed */
function QTR_window(f, u, z0, hw, gh, o = {}) {
  const g = f.g, top = z0 + gh, frame = o.frame || '#3a3040', lead = o.lead || '#241a2e', arched = !!o.arched;
  const outline = k => { const pts = [f.at(u - hw - k, z0 - k), f.at(u + hw + k, z0 - k)]; if (arched) for (let i = 0; i <= 8; i++) { const a = Math.PI * i / 8; pts.push(f.at(u + Math.cos(a) * (hw + k), top + Math.sin(a) * (hw + k))); } else pts.push(f.at(u + hw + k, top + k), f.at(u - hw - k, top + k)); return pts; };
  px.poly(g, outline(1.6), frame);                                                               // the surround
  px.poly(g, outline(0), QTR_DUSK[0]);                                                           // the high sky (the arch's head)
  const n = QTR_DUSK.length - 1;
  for (let i = 1; i <= n; i++) f.quad(u - hw, z0 + gh * (1 - i / n), u + hw, z0 + gh * (1 - (i - 1) / n), QTR_DUSK[i]);   // bands toward the horizon
  for (let k = 0; k < Math.ceil(hw * 2 / 2.2); k++) { const a = u - hw + k * 2.2, ht = 2.2 + TOWN.kit.hs(k + f.cx * 7, f.cy + 3) * 2.6; px.poly(g, [f.at(a, z0), f.at(Math.min(u + hw, a + 1.1), z0 + ht), f.at(Math.min(u + hw, a + 2.2), z0)], '#1c2232'); }   // far pines
  f.dot(u - hw * .45, top - 1.5, '#fff0d8'); if (hw > 3.5) f.dot(u + hw * .5, top + (arched ? hw * .4 : -3), '#d8d8ff');   // a star or two
  f.line(u, z0, u, top + (arched ? hw : 0), lead); f.line(u - hw, z0 + gh * .5, u + hw, z0 + gh * .5, lead);             // the leading
  if (o.panes) for (let k = 1; k < o.panes; k++) f.line(u - hw, z0 + gh * k / o.panes, u + hw, z0 + gh * k / o.panes, lead);
  f.quad(u - hw - 2.2, z0 - 2.6, u + hw + 2.2, z0 - 1.2, o.sill || '#b8aca0');                   // the sill
}
/** a room's wall type: o.type (its TileMap type: h, face, roof, colours), and what its faces get: { w, h (the room's
 *  cells), wain, wainH (the wainscot's colour and height), rail, cornice, upper(f) (a colour over the upper wall), posts
 *  (a timber room's), outer (the outer faces' colour), wins: { n: [cx], w: [cy], e: [cy] } (the cells with a window on
 *  the north, west and east walls), window(f, u) } */
function QTR_wall(o) {
  return Object.assign({ cut: true, cutH: 6 }, o.type, {
    decorate(f) {
      if (!QTR_inner(f, o.w, o.h)) { if (o.outer) f.quad(f.u0, f.z0, f.u1, f.z1, o.outer); return; }   // (outside: the house's wall in shadow, so the cut ledge stays under the room's light)
      const { u0, u1, z0, z1 } = f; if (z1 - z0 < 12) return;   // (a front wall cut down shows no panelling)
      if (o.upper) f.quad(u0, z0, u1, z1, o.upper(f));
      const wt = E.tones(o.wain);
      f.quad(u0, z0, u1, z0 + o.wainH, wt.base);                                                // the wainscot's panels and their stiles
      for (let u = Math.ceil(u0 / 8) * 8; u < u1; u += 8) { f.line(u, z0 + 1, u, z0 + o.wainH - 1, wt.deep); f.line(u + .6, z0 + 1, u + .6, z0 + o.wainH - 1, wt.lt); }
      f.quad(u0, z0, u1, z0 + 1, wt.deep);                                                       // the skirting
      f.quad(u0, z0 + o.wainH, u1, z0 + o.wainH + 1.3, o.rail); f.line(u0, z0 + o.wainH + 1.3, u1, z0 + o.wainH + 1.3, E.tones(o.rail).lt);   // the dado rail
      f.quad(u0, z1 - 2.4, u1, z1, o.cornice); f.line(u0, z1 - 2.4, u1, z1 - 2.4, E.tones(o.cornice).deep);   // the cornice
      if (o.posts) for (const u of [u0, u1]) if (Math.round(u) % 32 === 0) f.quad(u - 1.3, z0 + o.wainH, u + 1.3, z1 - 2.4, o.posts);   // (a timber room's posts, every other cell)
      const W = o.wins, mid = (u0 + u1) / 2, at = f.side === 'south' && f.cy === 0 ? W.n : f.side === 'east' && f.cx === 0 ? W.w : f.side === 'west' && f.cx === o.w - 1 ? W.e : null;
      if (at && at.includes(f.side === 'south' ? f.cx : f.cy)) o.window(f, mid);
    } });
}

/* ---------- pieces of a room: the doorway, things on the walls, a stove ---------- */
/** the doorway from inside: the stone threshold, the square's cobbles beyond it and its lamplight spilling in across
 *  the floor (the door stands open, back against the wall the cutaway takes down). Walking out through it leaves: into
 *  the gap, or pushing south against the wall within its span (in the iso view the screen's down is south-east) */
function QTR_doorway(id, L0, dx, yW) {
  const K = TOWN.kit;
  return { kind: 'doorway', x: dx, y: yW, r: 0, keep: true,
    update() {
      const h = ED.hero; if (!h || !h.alive || L0.leaving || ED.L !== L0) return;
      if (Math.abs(h.x - dx) > 13 || h.y < yW - 8) return;   // (not at the door)
      const inp = h.bot ? h.bot.input : game.input, mv = inp.move(), md = inp.worldMove || game.view.screenDirToGround(mv[0], mv[1]), ml = Math.hypot(md[0], md[1]);
      if (h.y > yW + 1 || (ml > .3 && md[1] / ml > .35)) QTR_leave(id);
    },
    draw(r) {
      if (!r.visible(dx, yW, 0, 60, 60, 60)) return;
      const t = game.time, fl = .9 + .08 * Math.sin(t * 4.3) * Math.sin(t * 1.9);
      r.decal(g => {   // on the floor: the stone threshold, the lit cobbles of the square beyond it, and the lamplight spilling in
        px.poly(g, [[dx - 8, yW], [dx + 8, yW], [dx + 8, yW + 16], [dx - 8, yW + 16]].map(p => r.w(p[0], p[1], 0)), '#6e6878');
        px.poly(g, [[dx - 7, yW + 1.5], [dx + 7, yW + 1.5], [dx + 7, yW + 8], [dx - 7, yW + 8]].map(p => r.w(p[0], p[1], 0)), '#8a8494');
        px.poly(g, [[dx - 7, yW + 9], [dx + 7, yW + 9], [dx + 7, yW + 16], [dx - 7, yW + 16]].map(p => r.w(p[0], p[1], 0)), fl > .95 ? '#f0b060' : '#e09a50');
        const [ax, ay] = r.w(dx - 8, yW, 0), [bx, by] = r.w(dx + 8, yW, 0); px.line(g, ax, ay, bx, by, '#4a4458');
        r.groundDisc(dx, yW - 4, 12, '#ffb060', .14 * fl);
      }, { emissive: .25 });
      K.glowAt(r, dx, yW + 6, 6, 14, .7 * fl, '#ffb060'); L.add(dx, yW - 4, 6, 46, .5 * fl, { color: '#ff9a4a' });
    } };
}
/** a hanging on a wall face (f 's' on a north wall, 'e' on a west one): paint(r, g, P) with P(u, z) the world point u
 *  along the wall from (x, y) and z up, just off its face; sorted just in front of the wall */
function QTR_onWall(kind, x, y, f, paint, light) {
  const n = TOWN.kit.FN[f], P = (u, z, out = .4) => [x + (f === 's' || f === 'n' ? u : 0) + n[0] * out, y + (f === 'e' || f === 'w' ? u : 0) + n[1] * out, z];
  return { kind, x: x + n[0] * 2, y: y + n[1] * 2, r: 0, keep: true,
    draw(r) { if (!r.visible(x, y, 20, 80, 80, 60)) return; r.queue(x + n[0] * 1.5, y + n[1] * 1.5, 0, g => paint(r, g, P), { bias: .002 }); if (light) light(r, P); } };
}
/** a standing candlestick of iron, three candles on its arms */
function QTR_candelabra(x, y) {
  const K = TOWN.kit;
  return K.piece('candelabra', x, y, 2.5, (r, g) => {
    const s = r.view.scale, t = game.time;
    K.cyl(r, g, x, y, 0, 1.4, 3.2, '#2e2a36', { n: 8, top: '#3e3a48' }); K.cyl(r, g, x, y, 1.4, 22, .7, '#2a2632', { n: 6, top: null, bands: [8, 16], band: '#4a4656' });
    K.line3(r, g, [x - 4, y, 22], [x + 4, y, 22], '#2a2632', K.zw(r));
    for (const k of [-4, 0, 4]) {
      const [bx, by] = r.w(x + k, y, 22 + (k ? 0 : 1.5)), [tx, ty] = r.w(x + k, y, 26 + (k ? 0 : 1.5));
      px.rect(g, tx - s * .8, ty, Math.max(2, 1.6 * s), by - ty, '#e8dcc0'); K.flame(g, tx, ty, 1.5 * s, 3.2 * s, t, x + k);
    }
  }, { light: r => { K.glowAt(r, x, y, 26, 12, .9, '#ffc070'); L.add(x, y, 26, 48, .55 * (.92 + .08 * Math.sin(game.time * 9 + x)), { color: '#ffb060' }); } });
}
/** a potted palm: a glazed pot, fronds arching out of it (back ones first), stirring a little */
function QTR_pot(x, y, c = '#8a4a2e', leaf = '#3e6e40') {
  const K = TOWN.kit, C = E.ramp(leaf, 5, 1.1), k0 = Math.floor(x * 3 + y * 7);
  const fronds = Array.from({ length: 8 }, (_, i) => ({ a: i / 8 * TAU + K.hs(k0, i) * .5, len: 7 + K.hs(k0, i + 9) * 4, up: 7 + K.hs(k0, i + 19) * 6 }));
  return K.piece('pot', x, y, 4.5, (r, g) => {
    const t = game.time, v = r.view, zm = K.zw(r);
    K.cyl(r, g, x, y, 0, 6, 4.2, c, { n: 10, top: '#3a2a1e', bands: [4.6], band: E.shade(c, .25) });
    for (const f of fronds.slice().sort((p, q) => v.depth(Math.cos(p.a), Math.sin(p.a), 0) - v.depth(Math.cos(q.a), Math.sin(q.a), 0))) {
      const sw = Math.sin(t * 1.1 + f.a * 3) * .4, ca = Math.cos(f.a), sa = Math.sin(f.a), base = [x, y, 6], mid = [x + ca * f.len * .45, y + sa * f.len * .45, 6 + f.up], tip = [x + ca * f.len + sw, y + sa * f.len, 6 + f.up * .5];
      const near = ca * v.fx + sa * v.fy > 0;
      K.line3(r, g, base, mid, near ? C[2] : C[1], zm + 1); K.line3(r, g, mid, tip, near ? C[3] : C[1], zm); K.line3(r, g, base, mid, near ? C[4] : C[2]);
    }
  });
}
/** the Workshop's iron stove: a squat box on feet, its grate glowing, a pipe up into the dark; heat, and embers from the pipe */
function QTR_stove(x, y) {
  const K = TOWN.kit;
  return { kind: 'stove', x, y, r: 7, solid: true, keep: true,
    update(dt) { if (Math.random() < dt * 2) P.add({ kind: 'ember', x: x + (Math.random() - .5) * 4, y: y - 3, z: 40, vx: (Math.random() - .5) * 6, vy: 0, vz: 10 + Math.random() * 8, drag: 1, max: .7, color: '#ff8a3a' }); },
    draw(r) {
      if (!r.visible(x, y, 0, 60, 120, 50)) return;
      const t = game.time, fl = .85 + .1 * Math.sin(t * 7) + .05 * Math.sin(t * 17);
      r.queue(x, y, 0, g => {
        for (const [a, b] of [[-5, -4], [5, -4], [-5, 4], [5, 4]]) K.obox(r, g, x + a, y + b, 0, 3, .8, .8, 0, '#2a2630', '#1e1a24');   // feet
        K.obox(r, g, x, y, 3, 15, 6.5, 5.5, 0, '#3e3a48', '#2e2a38', { grain: 2 });                                                      // the body
        K.obox(r, g, x, y, 15, 16.5, 7, 6, 0, '#4e4a58', '#3a3644');                                                                     // its top plate
        K.cyl(r, g, x, y - 2, 16.5, 60, 1.8, '#2e2a36', { n: 8, top: null, bands: [30, 45], band: '#4a4656' });                         // the pipe
        if (K.faces(r, 0, 1)) {   // the grate: bars over coals, glowing with the fire's breath
          K.quad(r, g, [[x - 3.5, y + 5.6, 5], [x + 3.5, y + 5.6, 5], [x + 3.5, y + 5.6, 11], [x - 3.5, y + 5.6, 11]], fl > .92 ? '#ffb040' : '#e8782a');
          K.quad(r, g, [[x - 2.5, y + 5.7, 5.6], [x + 2.5, y + 5.7, 5.6], [x + 2.5, y + 5.7, 8], [x - 2.5, y + 5.7, 8]], '#fff0a0');
          for (let k = -2; k <= 2; k++) K.line3(r, g, [x + k * 1.5, y + 5.8, 5], [x + k * 1.5, y + 5.8, 11], '#1e1a24');
        }
      });
      K.glowAt(r, x, y + 6, 8, 12, 1.1 * fl, '#ffa040'); L.add(x, y + 12, 6, 70, .75 * fl, { color: '#ff8a3a', shadow: true }); L.heat(x, y - 2, 58, 6, .6);
    } };
}
/** the tool rack over the Workshop's bench: a pegboard of pale oak in a dark frame, a saw, a hammer, a mallet and two
 *  chisels on their pegs, each lit along its top */
const QTR_toolRack = (x, y) => QTR_onWall('toolRack', x, y, 's', (r, g, P) => {
  const K = TOWN.kit, oak = E.tones('#b08458'), dark = E.tones('#4a2e1c'), steel = E.tones('#a8b2c2'), wood = E.tones('#7a4a2a'), zm = K.zw(r);
  const box = (u0, z0, u1, z1, c, o = .5) => K.quad(r, g, [P(u0, z0, o), P(u1, z0, o), P(u1, z1, o), P(u0, z1, o)], c);
  box(-13, 19.5, 13, 31, dark.base, .4); box(-12, 20.5, 12, 30, oak.base, .45);                                           // the board in its frame
  for (let u = -10; u <= 10; u += 4) for (const z of [22, 28]) { const q = K.W3(r, P(u, z, .5)); px.dot(g, q[0], q[1], oak.sh); }   // its peg holes
  K.quad(r, g, [P(-11, 25.5, .6), P(-3.5, 24.2, .6), P(-3.5, 27.6, .6), P(-11, 26.8, .6)], steel.base); K.line3(r, g, P(-11, 26.8, .65), P(-3.5, 27.6, .65), steel.hi);   // the saw: its blade,
  for (let k = 0; k < 7; k++) { const u = -10.6 + k * 1.05, q = K.W3(r, P(u, 25.3 - k * .17, .65)); px.dot(g, q[0], q[1] + 1, steel.deep); }                            // its teeth
  box(-3.6, 24, -1, 28, wood.base, .6); box(-2.9, 25, -1.7, 27, oak.base, .65);                                                                                  // and its open handle
  K.line3(r, g, P(2.4, 21.5, .6), P(2.4, 28, .6), wood.base, zm + 1); box(.6, 27.6, 4.4, 30, steel.sh, .7); K.line3(r, g, P(.6, 30, .75), P(4.4, 30, .75), steel.lt);   // the hammer
  K.line3(r, g, P(7, 21.5, .6), P(7, 26.6, .6), wood.lt, zm + 1); box(4.9, 26.4, 9.1, 29.6, wood.sh, .7); K.line3(r, g, P(4.9, 29.6, .75), P(9.1, 29.6, .75), wood.lt);   // the mallet
  for (const u of [10.4, 11.6]) { K.line3(r, g, P(u, 25.2, .6), P(u, 28.6, .6), wood.base, zm); K.line3(r, g, P(u, 22, .65), P(u, 25.2, .65), steel.lt); }            // chisels
});
/** the Hall's banner on its north wall: the road, winding up from the foot of the cloth to a mountain with an ember on
 *  its peak (the road to Emberdeep), on a rod between two finials; its fringe stirs */
const QTR_banner = (x, y) => QTR_onWall('banner', x, y, 's', (r, g, P) => {
  const K = TOWN.kit, t = game.time, red = E.tones('#9a2a3a'), gold = E.tones('#e0b050'), hw = 15, z0 = 14, z1 = 37;
  K.line3(r, g, P(-hw - 3, z1 + 1.2, .8), P(hw + 3, z1 + 1.2, .8), '#4a3020', K.zw(r) + 1); for (const s of [-1, 1]) { const q = K.W3(r, P(s * (hw + 3.5), z1 + 1.2, .9)); px.disc(g, q[0], q[1], Math.max(1, r.view.scale * .9), gold.base); }   // the rod and finials
  K.quad(r, g, [P(-hw, z0, .5), P(hw, z0, .5), P(hw, z1, .5), P(-hw, z1, .5)], red.deep);                                         // the cloth: its hem,
  K.quad(r, g, [P(-hw + 1.5, z0 + 1.5, .55), P(hw - 1.5, z0 + 1.5, .55), P(hw - 1.5, z1 - 1.5, .55), P(-hw + 1.5, z1 - 1.5, .55)], red.base);   // its field
  for (const [a, b] of [[[-hw + 1, z0 + 1], [hw - 1, z0 + 1]], [[hw - 1, z0 + 1], [hw - 1, z1 - 1]], [[hw - 1, z1 - 1], [-hw + 1, z1 - 1]], [[-hw + 1, z1 - 1], [-hw + 1, z0 + 1]]]) K.line3(r, g, P(a[0], a[1], .6), P(b[0], b[1], .6), gold.base);   // its gold border
  K.quad(r, g, [P(-9, z0 + 9, .6), P(9, z0 + 9, .6), P(1, z1 - 6, .6), P(-1, z1 - 6, .6)], '#5a4a6e');                              // the mountain
  K.quad(r, g, [P(-2.6, z1 - 9.6, .62), P(2.6, z1 - 9.6, .62), P(1, z1 - 6, .62), P(-1, z1 - 6, .62)], '#e8e0f0');                    // its snow
  const road = [[-2, z0 + 2], [6, z0 + 4.5], [-5, z0 + 7], [3, z0 + 9.5], [0, z1 - 8.5]];                                            // the road, winding up to it
  for (let i = 0; i + 1 < road.length; i++) K.line3(r, g, P(road[i][0], road[i][1], .65), P(road[i + 1][0], road[i + 1][1], .65), gold.lt, K.zw(r));
  const eq = K.W3(r, P(0, z1 - 5.4, .7)), s = r.view.scale; px.disc(g, eq[0], eq[1], Math.max(1, .9 * s), '#ff8a3a'); px.dot(g, eq[0], eq[1] - 1, '#fff0a0');   // the ember
  for (let k = -hw + 1; k < hw; k += 2) { const sw = Math.sin(t * 2.1 + k * .7) * .5; K.line3(r, g, P(k, z0, .5), P(k + sw, z0 - 2.2, .5), gold.sh); }            // the fringe
});
/** the dusk falling in through a window: a cool light on the floor below it (a light only) */
const QTR_duskLight = (x, y) => ({ kind: 'dusk', x, y, r: 0, keep: true, draw(r) { if (r.visible(x, y, 0, 80, 80, 60)) L.add(x, y, 8, 42, .32, { color: '#b484d8' }); } });

/* ---------- the rooms ---------- */
/** build a room: its map (walls round a floor, the doorway in the south wall), the floor, its pieces, the hero's place */
function QTR_room(id, B) {
  const K = TOWN.kit, U = K.U, w = B.w, h = B.h, cells = new Array(w * h).fill(0);
  for (let x = 0; x < w; x++) { cells[x] = 1; cells[(h - 1) * w + x] = 1; }
  for (let y = 0; y < h; y++) { cells[y * w] = 1; cells[y * w + w - 1] = 1; }
  cells[(h - 1) * w + B.door] = 0;   // the doorway
  const map = new E.TileMap({ w, h, tile: U, cells, types: { 1: B.wall }, floorTex: (x, y) => B.floor(x, y), outside: false });
  // the walls toward the camera (the row or column on its side, corners too) drop to a ledge, so the room shows whole
  map.isFront = (cx, cy, v) => { if (v.isTop || v.pitchDeg > 75) return false; const bx = -Math.round(v.fx), by = -Math.round(v.fy); return (by < 0 && cy === h - 1) || (by > 0 && cy === 0) || (bx < 0 && cx === w - 1) || (bx > 0 && cx === 0); };
  // the camera's bounds padded to the screen where the room is smaller: it holds the room in the middle (a low view
  // would set a small map on the screen's foot, under a phone's touch buttons); where it is bigger, it follows him
  const fit = map.bounds.bind(map);
  map.bounds = v => { const b = fit(v), W = game.screen.W, H = game.screen.H, dw = W - (b.x1 - b.x0), dh = H - (b.y1 - b.y0); if (dw > 0) { b.x0 -= dw / 2; b.x1 += dw / 2; } if (dh > 0) { b.y0 -= dh / 2; b.y1 += dh / 2; } return b; };
  const L0 = { kind: 'town', name: B.name, where: B.where, inside: id, depth: 0, w, h, cells, tags: new Array(w * h).fill(null), map, flow: new E.FlowField(map), things: [], props: [], torches: [], npcs: [], mechs: [], hue: 0, t: 0,
    runes: [], rooms: [{ x: 1, y: 1, w: w - 2, h: h - 2, cx: w / 2, cy: h / 2 }], seen: new Uint8Array(w * h).fill(1), ambient: B.ambient, music: 'town', sky: null };
  const dx = (B.door + .5) * U, yW = (h - 1) * U;   // the doorway's middle, and the line of the front wall's inner face
  L0.start = { x: dx, y: yW - 14, facing: -Math.PI / 2 };   // just inside the door, facing in
  L0.uses = [{ x: dx, y: yW + 2, r: 13, label: '{key:interact} Leave ' + B.where, verb: 'Leave', house: id, use: () => QTR_leave(id) }];
  L0.randomFloor = (R, o) => randomFloor(L0, R, o);
  const add = t => addThing(L0, t);
  add(QTR_doorway(id, L0, dx, yW));
  B.furnish(L0, add, K);
  return L0;
}

/* the Hall of the Road: dark oak boards, a red runner from the door to the banner, dressed sandstone above a panelled
 * wainscot, two arched windows on the dusk and one on the west; the banner of the road, lanterns, candlesticks, a bookcase,
 * benches, the curator's desk, potted palms (its exhibits come in M2) */
{
  const w = 11, h = 7, BOARDS = { c: ['#4a2e1e', '#553424', '#3f2718'].map(E.hex), line: E.hex('#22130c'), nail: E.hex('#a89078'), grain: E.hex('#5e3c28') };
  const RUN = { x0: 77, y0: 20, x1: 99, y1: 104, c: '#8a2232', b: '#d8a848', m: '#3a1a2a' };
  INSIDE.museum = { name: 'The Hall of the Road', where: 'the Hall of the Road', w, h, door: 5, ambient: .16,
    wall: QTR_wall({ w, h, type: { h: 44, face: 'stone', roof: 'slab', top: '#4a4250', side: '#a69a8a', line: '#5c5246', course: 8 }, wain: '#4a2e20', wainH: 11, rail: '#6a4630', cornice: '#8a7e70', outer: '#5e5650',
      wins: { n: [2, 8], w: [3], e: [3] }, window: (f, u) => QTR_window(f, u, 17, 4.2, 13, { arched: true, frame: '#6a6070', sill: '#c8bcae' }) }),
    floor: (x, y) => QTR_runner(x, y, RUN) || QTR_planks(x, y, BOARDS, 7),
    furnish(L0, add, K) {
      add(QTR_banner(88, 16));
      for (const x of [58, 118]) add(K.lanternThing(x, 16, 30, 's', '#ffc060'));
      add(K.lanternThing(16, 82, 30, 'e', '#ffc060'));
      for (const [x, y] of [[40, 30], [136, 30], [26, 56]]) add(QTR_duskLight(x, y));   // under each window
      add(QTR_candelabra(66, 44)); add(QTR_candelabra(110, 44));   // (either side of the runner, clear of the banner)
      add(K.shapePiece('bookcase', 'bookcase', 23, 34, 6, { scale: .9, facing: 0 }));
      add(K.bench(48, 62, Math.PI / 2)); add(K.bench(128, 62, Math.PI / 2));
      // the curator's desk by the door: an oak counter, the visitors' ledger open on it, an inkwell and a quill, a candle
      add(K.piece('desk', 136, 86, 7, (r, g, x, y) => {
        const oak = E.tones('#6a4228'); K.obox(r, g, x, y, 0, 11, 10, 4.5, 0, oak.lt, oak.base, { grain: 3 }); K.obox(r, g, x, y, 11, 12.2, 11, 5.2, 0, oak.hi, oak.sh);
        K.quad(r, g, [[x - 6, y - 2.5, 12.3], [x + .5, y - 2.5, 12.3], [x + .5, y + 2.5, 12.3], [x - 6, y + 2.5, 12.3]], '#f0e6d0'); K.quad(r, g, [[x + .5, y - 2.5, 12.3], [x + 7, y - 2.5, 12.3], [x + 7, y + 2.5, 12.3], [x + .5, y + 2.5, 12.3]], '#e6dcc4');   // the ledger
        K.line3(r, g, [x + .5, y - 2.5, 12.4], [x + .5, y + 2.5, 12.4], '#8a7a68'); for (let k = 0; k < 3; k++) K.line3(r, g, [x - 5, y - 1.5 + k * 1.3, 12.4], [x - 1, y - 1.5 + k * 1.3, 12.4], '#6a5a50');
        K.cyl(r, g, x + 8.5, y + 1, 12.2, 14, 1.1, '#2a2a3a', { n: 6, top: '#0e0e1a' }); K.line3(r, g, [x + 8.5, y + 1, 14], [x + 6, y - 1, 19], '#f0f0f8');   // inkwell and quill
        const s = r.view.scale, [bx, by] = r.w(x - 8, y, 12.2), [tx, ty] = r.w(x - 8, y, 16); px.rect(g, tx - s * .8, ty, Math.max(2, 1.6 * s), by - ty, '#e8dcc0'); K.flame(g, tx, ty, 1.4 * s, 3 * s, game.time, x);
      }, { light: r => { K.glowAt(r, 128, 86, 16, 10, .8, '#ffc070'); L.add(128, 86, 16, 40, .5, { color: '#ffb060' }); } }));
      add(QTR_pot(150, 24, '#7a3a2a', '#3e6e40')); add(QTR_pot(26, 86, '#2e4a6a', '#3a6a40'));
    } };
}
/* the Workshop: pale pine boards, sawdust by the bench, plaster between oak posts over a wainscot, two small-paned windows;
 * the bench under its tool rack and a lantern, shelves of jars, the stove in the corner, barrels, crates, sacks, planks,
 * a stool, a rag rug at the door (its stations come in M3) */
{
  const w = 9, h = 7, BOARDS = { c: ['#a07448', '#946a40', '#aa7e52'].map(E.hex), line: E.hex('#4a2e1a'), nail: E.hex('#c8b89a'), grain: E.hex('#8a6038') };
  const DUST = E.hex('#d8bc8a'), RUG = { x0: 56, y0: 76, x1: 88, y1: 94, c: '#4a6a8a', b: '#c8a060', m: '#8a3a3a' };
  INSIDE.workshop = { name: 'The Workshop', where: 'the Workshop', w, h, door: 4, ambient: .17,
    wall: QTR_wall({ w, h, type: { h: 40, face: 'plaster', roof: 'plain', top: '#4a3428', side: '#d8c8a8' }, wain: '#5a3a24', wainH: 9, rail: '#4a2e1c', cornice: '#4a3020', posts: '#4e3220', outer: '#6e5e48',
      wins: { n: [2, 6], w: [3], e: [3] }, window: (f, u) => QTR_window(f, u, 16, 4, 11, { panes: 3, frame: '#4a3020', lead: '#2a1a10', sill: '#8a6a48' }) }),
    floor: (x, y) => {
      const c = TOWN.kit.rugAt(x, y, RUG); if (c && x >= RUG.x0 && x < RUG.x1 && y >= RUG.y0 && y < RUG.y1) return c;
      const d = Math.hypot((x - 72) / 1.6, y - 38), K = TOWN.kit;   // sawdust drifts round the bench
      if (d < 22 && K.hs(Math.floor(x * 1.3), Math.floor(y * 1.3)) < .5 - d / 44) return DUST;
      return QTR_planks(x, y, BOARDS, 13);
    },
    furnish(L0, add, K) {
      add(K.shapePiece('workbench', 'emberdeep:workbench', 70, 26, 8, { scale: .9, facing: Math.PI / 2 }));
      add(QTR_toolRack(70, 16)); add(K.lanternThing(94, 16, 30, 's'));
      for (const [x, y] of [[40, 30], [104, 30], [26, 56]]) add(QTR_duskLight(x, y));
      add(K.shapePiece('shelf', 'shelf', 22, 40, 5, { scale: .85, facing: 0 }));
      add(K.lanternThing(16, 62, 28, 'e'));
      add(QTR_stove(114, 30));
      add(K.barrel(112, 84)); add(K.barrel(100, 88, '#7a4a2a')); add(K.crate(24, 84, .2)); add(K.crate(24, 84, .5, .8, 10)); add(K.sack(38, 88));
      add(K.shapePiece('planks', 'emberdeep:resource-planks', 112, 58, 5, { scale: .7, facing: Math.PI / 2 }));
      add(K.stool(52, 48)); add(K.shapePiece('box', 'emberdeep:box-open', 40, 66, 5, { scale: .7, facing: .4 }));
    } };
}
