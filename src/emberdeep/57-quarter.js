/* =============================================================================
 * THE LANTERN QUARTER, INSIDE (D135): a house of the quarter (56-town.js) is the town scene with another map.
 * goTown({ inside: id }) builds INSIDE[id] in place of Emberhold: ED.mode stays 'town' and ED.L.inside names the house,
 * so all the town is holds inside with no new mode (no foes, the pause menu without the portal, saving, revival, the
 * town's song: a quieter mix of it here, as heard through the walls). A room: a TileMap of its own walls, the back ones
 * full height with windows on the dusk, the ones toward the camera cut down; a plank floor and rugs; lamps through the
 * light list. The hero stands just inside the door, facing in; walking out through it (or USE at it) runs
 * goTown({ arrive: 'door', from: id }): back in Emberhold on that door's step, facing out. A room is about its house's
 * footprint, so it fits a phone held upright at the town's zoom (the camera holds it centred; past that, it follows him
 * as the town does). M1 (git show c90d6af:docs/HANDOFF-MUSEUM.md): both rooms built, lit and furnished, holding no exhibits yet.
 * INSIDE[id] (TOWN.inside: the routes #museum and #workshop, 99-start.js) = {
 *   name, where (the HUD's line), leave (its door's prompt), w, h (the room's cells, its walls included), door (the doorway's cell in the south
 *   wall), wall (its TileMap wall type: QTR_wall's decorate paints the inner faces), floor(x, y) -> [r, g, b], ambient,
 *   furnish(L, add, K) (its pieces; K: TOWN.kit, the town's painters and shapes) }
 * ============================================================================= */
const INSIDE = TOWN.inside = {};
/* the quarter's words (D140): its own are lines (57-quarter.lines.json: quarter.*), the list's prose the list's lines
 * (labs.*: tools/lines.mjs labsLines), each read with its English as the fallback, so no id ever shows; the play file
 * carries them in its head's block, which tools/play.mjs puts in Emberdeep's page */
const QW = (id, v, en) => E.t('quarter.' + id, v, en);
/** an entry's words in the player's language: its field (title, what, look, question, made) as the list's line says it
 *  (the Waystone Hall's exhibit, which the list doesn't name, its quarter.hall.* lines: e.hall); the entry itself stays
 *  English (a note's tried mark hashes its own words) */
const QTR_say = (e, f) => !e || !e[f] ? '' : e.hall ? QW('hall.' + f, null, e[f]) : E.t('labs.' + String(e.key).replace('/', '.') + '.' + f, null, e[f]);
/** a section's title, a link's label (its slug: the list's data, tools/build.mjs), a house's name */
const QTR_secTitle = S => S ? E.t('labs.section.' + S.id + '.title', null, S.title) : QW('history', null, 'History');
const QTR_linkLabel = (e, l) => l[2] && !e.hall ? E.t('labs.' + String(e.key).replace('/', '.') + '.link.' + l[2], null, l[0]) : l[0];
const QTR_house = room => room === 'workshop' ? QW('workshop', null, 'The Workshop') : QW('museum', null, 'The Hall of the Road');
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
    const id = o.inside && Object.hasOwn(INSIDE, o.inside) && TOWN.kit ? o.inside : null, L0 = id ? QTR_room(id, INSIDE[id], o) : outside(o);
    L0.mix = () => QTR_mix(!!id);
    return L0;
  };
}
/** back out through the door: its creak, then Emberhold with him on that door's step, facing out (once: the fade freezes
 *  the room); a room that opens off another (the museum's annex) leads back into that one (B.out). h: who walks out (the
 *  party goes with him) */
function QTR_leave(id, h) {
  const L0 = ED.L, K = TOWN.kit, B = INSIDE[id]; if (!L0 || L0.leaving) return;
  L0.leaving = true; if (h) K.tsfx(K.snd.creak, h.x, h.y); goTown(B && B.out ? B.out() : { arrive: 'door', from: id });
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
      for (const h of ED.heroes) {   // (any hero walking out takes the party)
        if (L0.leaving || ED.L !== L0) return;
        if (!h.alive || Math.abs(h.x - dx) > 13 || h.y < yW - 8) continue;   // (not at the door)
        const inp = heroInput(h), mv = inp.move(), md = inp.worldMove || game.view.screenDirToGround(mv[0], mv[1]), ml = Math.hypot(md[0], md[1]);
        if (h.y > yW + 1 || (ml > .3 && md[1] / ml > .35)) QTR_leave(id, h);
      }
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
/** build a room: its map (walls round a floor, the doorway in the south wall), the floor, its pieces, the hero's place.
 *  B.plan(), where given, is the room's layout this build (the museum's exhibits from the list: their size, the cells
 *  they open, an arch to the annex); o, the arrival (o.at: a place's key to stand before; o.arrive: 'arch') */
function QTR_room(id, B, o = {}) {
  const K = TOWN.kit, U = K.U, plan = B.plan ? B.plan() : null, w = plan && plan.w || B.w, h = B.h, cells = new Array(w * h).fill(0);
  for (let x = 0; x < w; x++) { cells[x] = 1; cells[(h - 1) * w + x] = 1; }
  for (let y = 0; y < h; y++) { cells[y * w] = 1; cells[y * w + w - 1] = 1; }
  cells[(h - 1) * w + B.door] = 0;   // the doorway
  for (const i of plan && plan.open || []) cells[i] = 0;   // (the museum's arch to its annex, in its north wall)
  const wall = typeof B.wall === 'function' ? B.wall(w, h) : B.wall;   // (a room whose size is its plan's: its walls' faces made for it)
  const map = new E.TileMap({ w, h, tile: U, cells, types: { 1: wall }, floorTex: (x, y) => B.floor(x, y, plan), outside: false });
  // the walls toward the camera (the row or column on its side, corners too) drop to a ledge, so the room shows whole
  map.isFront = (cx, cy, v) => { if (v.isTop || v.pitchDeg > 75) return false; const bx = -Math.round(v.fx), by = -Math.round(v.fy); return (by < 0 && cy === h - 1) || (by > 0 && cy === 0) || (bx < 0 && cx === w - 1) || (bx > 0 && cx === 0); };
  // the camera's bounds padded to the screen where the room is smaller: it holds the room in the middle (a low view
  // would set a small map on the screen's foot, under a phone's touch buttons); where it is bigger, it follows him
  const fit = map.bounds.bind(map);
  map.bounds = v => { const b = fit(v); if (SPL.on) return b; const W = game.screen.W, H = game.screen.H, dw = W - (b.x1 - b.x0), dh = H - (b.y1 - b.y0); if (dw > 0) { b.x0 -= dw / 2; b.x1 += dw / 2; } if (dh > 0) { b.y0 -= dh / 2; b.y1 += dh / 2; } return b; };
  const L0 = { kind: 'town', name: B.name, where: B.where, inside: id, depth: 0, w, h, cells, tags: new Array(w * h).fill(null), map, flow: new E.FlowField(map), things: [], props: [], torches: [], npcs: [], mechs: [], hue: 0, t: 0,
    runes: [], rooms: [{ x: 1, y: 1, w: w - 2, h: h - 2, cx: w / 2, cy: h / 2 }], seen: new Uint8Array(w * h).fill(1), ambient: B.ambient, music: 'town', sky: null };
  const dx = (B.door + .5) * U, yW = (h - 1) * U;   // the doorway's middle, and the line of the front wall's inner face
  L0.start = { x: dx, y: yW - 14, facing: -Math.PI / 2 };   // just inside the door, facing in
  L0.uses = [{ x: dx, y: yW + 2, r: 13, label: '{key:interact} ' + B.leave, verb: QW('verb.leave', null, 'Leave'), house: id, use: h => QTR_leave(id, h) }];
  L0.randomFloor = (R, o2) => randomFloor(L0, R, o2);
  const add = t => addThing(L0, t);
  add(QTR_doorway(id, L0, dx, yW));
  B.furnish(L0, add, K, plan, o);
  // a place named by the arrival (a route: #at/<key>, a page's way home): before it, facing it; #at/ opens its panel
  const at = o.at && (L0.places || []).find(X => X.key === o.at);
  if (at) { L0.start = { x: at.vx, y: at.vy, facing: at.face }; if (o.open) L0.arrived = () => QTR_view(at); }
  return L0;
}

/* the Hall of the Road (M2): dark oak boards, a red carpet winding from the door to the road's end (the road), dressed
 * sandstone above a panelled wainscot, two arched windows on the dusk and one on the west; the exhibits on their plinths
 * round it (QTR_museum: the list's road in its order, the Waystone Hall by the door), the banner of the road over its end,
 * lanterns, two candlesticks among the back row, a bookcase, the visitors' ledger on its lectern and Wren, potted palms; past its five
 * slots, an arch in the north wall to the annex */
{
  const w = 11, h = 7, BOARDS = { c: ['#4a2e1e', '#553424', '#3f2718'].map(E.hex), line: E.hex('#22130c'), nail: E.hex('#a89078'), grain: E.hex('#5e3c28') };
  INSIDE.museum = { name: QTR_house('museum'), where: QW('where.museum', null, 'the Hall of the Road'), leave: QW('use.leave_museum', null, 'Leave the Hall of the Road'), w, h, door: 5, ambient: .16,
    wall: QTR_wall({ w, h, type: { h: 44, face: 'stone', roof: 'slab', top: '#4a4250', side: '#a69a8a', line: '#5c5246', course: 8 }, wain: '#4a2e20', wainH: 11, rail: '#6a4630', cornice: '#8a7e70', outer: '#5e5650',
      wins: { n: [2, 5], w: [3], e: [3] }, window: (f, u) => QTR_window(f, u, 17, 4.2, 13, { arched: true, frame: '#6a6070', sill: '#c8bcae' }) }),
    plan: () => QTR_museum(),
    floor: (x, y) => QTR_carpetAt(x, y, QTR_CARPET) || QTR_planks(x, y, BOARDS, 7),
    furnish(L0, add, K, plan, o) {
      add(QTR_banner(136, 16));   // (over the road's end)
      for (const x of [64, 112]) add(K.lanternThing(x, 16, 30, 's', '#ffc060'));
      add(K.lanternThing(16, 82, 30, 'e', '#ffc060'));
      for (const [x, y] of [[40, 30], [88, 30], [26, 56]]) add(QTR_duskLight(x, y));   // under each window
      add(QTR_candelabra(64, 24)); add(QTR_candelabra(112, 24));   // (in the back row's gaps, lighting its three)
      add(K.shapePiece('bookcase', 'bookcase', 22, 80, 6, { scale: .9, facing: 0 }));   // (on the west wall by the door: the way north along it, to the annex's arch, stays open)
      QTR_exhibits(L0, add, plan.main);
      if (plan.arch) QTR_arch(L0, add, plan.arch, o);
      const wren = REG.npcs.wren && K.person(L0, 'wren'); if (wren) wren.tour = QTR_tour(plan.main);
      // the visitors' ledger by the door, in the south-east corner: an oak lectern, the book open on its slope, an inkwell
      // and a quill, a candle; Wren rests beside it between her rounds
      add(K.piece('lectern', 150, 86, 4, (r, g, x, y) => {
        const oak = E.tones('#6a4228'), P = (u, v, z) => [x + u, y + v, z];
        K.obox(r, g, x, y + .5, 0, 1.4, 3.6, 3, 0, oak.sh, oak.deep); K.obox(r, g, x, y, 1.4, 10, 1.5, 1.5, 0, null, oak.base, { grain: 3 });   // its foot and its post
        K.quad(r, g, [P(-4.6, -3.2, 12.6), P(4.6, -3.2, 12.6), P(4.6, 2.6, 10), P(-4.6, 2.6, 10)], oak.lt);                           // its slope
        K.quad(r, g, [P(-4, -2.6, 12.7), P(-.2, -2.6, 12.7), P(-.2, 2, 10.6), P(-4, 2, 10.6)], '#f0e6d0'); K.quad(r, g, [P(.2, -2.6, 12.7), P(4, -2.6, 12.7), P(4, 2, 10.6), P(.2, 2, 10.6)], '#e6dcc4');   // the ledger
        for (let k = 0; k < 3; k++) K.line3(r, g, P(-3.4, -1.6 + k * 1.2, 12.3 - k * .5), P(-1, -1.6 + k * 1.2, 12.3 - k * .5), '#6a5a50');
        K.line3(r, g, P(3, -2.4, 12.8), P(1.4, -4.4, 17), '#f0f0f8');                                                               // the quill
        const s = r.view.scale, [bx, by] = r.w(x + 4.2, y - 3.6, 12.6), [tx, ty] = r.w(x + 4.2, y - 3.6, 15.4); px.rect(g, tx - s * .7, ty, Math.max(2, 1.4 * s), by - ty, '#e8dcc0'); K.flame(g, tx, ty, 1.3 * s, 2.8 * s, game.time, x);
      }, { light: r => { K.glowAt(r, 154, 82, 15, 10, .7, '#ffc070'); L.add(154, 82, 15, 36, .45, { color: '#ffb060' }); } }));
      add(QTR_pot(152, 22, '#7a3a2a', '#3e6e40'));   // (in the north-east corner)
    } };
}
/* the Workshop (M3): pale pine boards, sawdust round the great anvil, plaster between oak posts over a wainscot, two
 * small-paned windows; its stations (QTR_workshop: the labs, by route), the Notice Board before the door, the tool rack
 * over the anvil, a lantern, barrels, crates and a sack in the corners by the door, a rag rug at it */
{
  const w = 9, h = 7, BOARDS = { c: ['#a07448', '#946a40', '#aa7e52'].map(E.hex), line: E.hex('#4a2e1a'), nail: E.hex('#c8b89a'), grain: E.hex('#8a6038') };
  const DUST = E.hex('#d8bc8a'), RUG = { x0: 56, y0: 76, x1: 88, y1: 94, c: '#4a6a8a', b: '#c8a060', m: '#8a3a3a' };
  INSIDE.workshop = { name: QTR_house('workshop'), where: QW('where.workshop', null, 'the Workshop'), leave: QW('use.leave_workshop', null, 'Leave the Workshop'), w, h, door: 4, ambient: .17,
    wall: QTR_wall({ w, h, type: { h: 40, face: 'plaster', roof: 'plain', top: '#4a3428', side: '#d8c8a8' }, wain: '#5a3a24', wainH: 9, rail: '#4a2e1c', cornice: '#4a3020', posts: '#4e3220', outer: '#6e5e48',
      wins: { n: [2, 6], w: [3], e: [3] }, window: (f, u) => QTR_window(f, u, 16, 4, 11, { panes: 3, frame: '#4a3020', lead: '#2a1a10', sill: '#8a6a48' }) }),
    plan: () => QTR_workshop(),
    floor: (x, y) => {
      const c = TOWN.kit.rugAt(x, y, RUG); if (c && x >= RUG.x0 && x < RUG.x1 && y >= RUG.y0 && y < RUG.y1) return c;
      const d = Math.hypot((x - 58) / 1.6, y - 40), K = TOWN.kit;   // sawdust drifts round the great anvil
      if (d < 22 && K.hs(Math.floor(x * 1.3), Math.floor(y * 1.3)) < .5 - d / 44) return DUST;
      return QTR_planks(x, y, BOARDS, 13);
    },
    furnish(L0, add, K, plan) {
      QTR_exhibits(L0, add, plan.places);
      L0.places = L0.places.concat(plan.notes, plan.folded);   // (a note and a folded kit stand at the Board's and their host's: #at/<key>)
      const B = plan.places.find(X => X.board); if (B) for (const k of [-12.2, 12.2]) add({ kind: 'boardPost', x: B.x + k, y: B.y, r: 1.6, solid: true, keep: true });   // (its posts: what a body bumps)
      add(QTR_toolRack(56, 16)); add(K.lanternThing(88, 16, 30, 's'));
      for (const [x, y] of [[40, 30], [104, 30], [26, 56]]) add(QTR_duskLight(x, y));
      add(K.lanternThing(16, 46, 28, 'e'));
      add(K.barrel(122, 89)); add(K.crate(22, 90, .2)); add(K.crate(22, 90, .5, .8, 10)); add(K.sack(42, 91));
    } };
}

/* =============================================================================
 * THE HALL OF THE ROAD'S EXHIBITS (M2; git show c90d6af:docs/HANDOFF-MUSEUM.md 3.4, 3.6, 3.7): one for each entry of the list's road
 * (src/labs.json's line section, inlined by the build: <!-- @labs-data -->, tools/build.mjs), in its order, round the
 * winding carpet, and one the list doesn't name, the Waystone Hall (D137). Each is a plinth, a live diorama on it running
 * on game time, and a bronze plaque whose words show as you near it; USE (View) opens its panel, the plaque in full:
 * PLAY opens its page as the list's own link does (the play file's route there, the page's file standalone), but for
 * history: the Waystone Hall, and the road's early demos, whose pages retired (history: true in the list, D277). Wren, the
 * curator (D138), walks the road between them and tells its story. Past the room's five slots the rest stand in the
 * annex, through an arch in its north wall (the Annex rule, D123). The addresses: #at/<key> (before it, its panel open),
 * #<page id> (a page's way home: before its exhibit, nothing open), #quarter (the archway): TOWN.route
 * ============================================================================= */
/** the list as the build inlined it: { sections: [{ id, title, line, entries: [{ key, slug, pid, title, made, what,
 *  href, links: [[label, href, slug]] }] }] } (a page without the block: no sections, an empty museum) */
const QTR_LIST = TOWN.list = (() => { try { const el = typeof document !== 'undefined' && document.getElementById('labs-data'); return el ? JSON.parse(el.textContent) : { sections: [] }; } catch (e) { return { sections: [] }; } })();
const QTR_section = id => QTR_LIST.sections.find(S => S.id === id) || null;
/** an address of the list for this copy of the game: as written where it is the play file's route (?play=...: the
 *  play file made it one) or where the pages are files beside this one (from disk, or served at /examples/); at the
 *  tools' short addresses (/emberdeep: tools/routes.json) the page's own (/arena, /dist/...), as the Labs page links */
function QTR_href(h) {
  if (!h || h[0] === '?' || typeof location === 'undefined') return h;
  if (location.protocol === 'file:' || /\/examples\/[^/]*$/.test(location.pathname)) return h;
  return h.startsWith('../') ? h.slice(2) : '/' + h.replace(/\.html(?=[?#]|$)/, '');
}
/** does this copy stand alone: 52in1's own Emberdeep, which tools/package.mjs marks with a meta tag in its head, named
 *  my3d2dge:standalone (D148)? No page of the list is beside it, so nothing opens one: an exhibit's panel says where its page is
 *  (the play file, on 52in1) in place of PLAY and its links, and Settings' Help names the play file in place of Every
 *  page. Every other copy (the repository's page, the play file's) opens them as it always did */
const QTR_ALONE = typeof document !== 'undefined' && typeof document.querySelector === 'function' && !!document.querySelector('meta[name="my3d2dge:standalone"]');
TOWN.standalone = () => QTR_ALONE;
/** is an address carried by this copy (the play file leaves the Mocap Lab's CMU library out, as its list does; a copy
 *  that stands alone carries none) */
const QTR_carried = h => !QTR_ALONE && !(h && h[0] === '?' && /[?&]set=library\b/.test(h));
/** open an address: PLAY and the links (tests stub it: TOWN.open) */
TOWN.open = h => location.assign(h);
/** the Labs page's address as this copy has it: 'labs.html' beside the page's own file, the play file's way home
 *  ('?#emberdeep') in the play file, whose build rewrites it as it rewrites every page's link (tools/play.mjs prepare) */
const QTR_HOME = 'labs.html';
/** is this copy the play file's (its home since D139)? and the list's address there (?list) or here (the Labs page) */
TOWN.playFile = () => QTR_HOME[0] === '?';
/** a page of the list by its id ('mocap-lab'): its address as this copy has it, or null (none such, or a copy that stands
 *  alone: no page is beside it) */
TOWN.pageHref = pid => { if (QTR_ALONE) return null; for (const S of QTR_LIST.sections) for (const e of S.entries) if (e.pid === pid && e.href) return QTR_withLang(QTR_href(e.href), QTR_lang()); return null; };
TOWN.everyPage = () => QTR_ALONE ? null : QTR_withLang(TOWN.playFile() ? '?list' : QTR_HOME, QTR_lang());   // (beside the page's file, the Labs page as it always opened: labs.html; alone, none; the address's ?lang= with it, as PLAY carries it)
/** the exhibit the list doesn't name: the Waystone Hall, the play file's home before the town took its stations in
 *  (D137). History only: no PLAY; its words the quarter's own (hall) */
const QTR_HALL = { key: 'museum/the_waystone_hall', slug: 'the_waystone_hall', pid: null, title: QW('hall.title', null, 'The Waystone Hall'), made: QW('hall.made', null, 'in v0.113.0'), history: true, hall: true, links: [],
  what: QW('hall.what', null, 'The play file\'s home from v0.113.0 to v0.121.0: Emberdeep\'s Rune Hall, run live on the engine, every page of the list a station in it, a waystone to travel between them. It closed when the town took its stations in, as the owner asked: the road came to this hall, the labs to the Workshop next door.') };

/* ---------- the museum's plan: its exhibits' places (D123's Annex rule), its carpet ---------- */
/** the slots of the museum's main room, plinth centres (world units), every exhibit facing south (the camera's side in
 *  every view): the road's five, clockwise from the one before the door: (1) before the door, (2) west, (3) north-west,
 *  (4) north, (5) north-east, the road's end under the banner; the Waystone Hall's by the door on the east */
const QTR_ROAD = [[88, 60], [40, 64], [40, 30], [88, 28], [136, 30]], QTR_HALL_AT = [136, 64];   // (the first a pace clear of the door: there USE says Leave)
/** the annex's rows (its plinths' y) and its columns' step (world units) */
const QTR_ANNEX = { rows: [64, 30], x0: 40, dx: 48 };
/** a place of the quarter: an exhibit's key, its entry, the room it stands in, its plinth (x, y), where he stands to
 *  view it (vx, vy, facing it: face) and its use's point (ux, uy) */
function QTR_place(entry, room, n, x, y, section) {
  return { key: entry.key, entry, room, n, x, y, vx: x, vy: y + 17, face: -Math.PI / 2, ux: x, uy: y + 14, section, history: !!entry.history, look: QTR_look(entry) };
}
/** what an exhibit's diorama shows, by its entry (QTR_DIO; its slug: the four that came first keep theirs, their pages
 *  retired); an entry the museum doesn't know, a framed card */
const QTR_look = e => e.hall ? 'hall' : { scarfrunner: 'scarf', emberwell: 'arena', perspective_lab: 'lens', stress_test: 'crowd', emberdeep: 'window' }[e.slug] || 'card';
/** the museum's layout from the list: { main (the main room's places), annex (the rest, in the annex), w (the annex's
 *  width in cells), open (the arch's cell), arch } */
function QTR_museum() {
  const S = QTR_section('line'), road = S ? S.entries : [], main = [], annex = [];
  road.forEach((e, i) => { if (i < QTR_ROAD.length) main.push(QTR_place(e, 'museum', i + 1, QTR_ROAD[i][0], QTR_ROAD[i][1], S)); else annex.push(e); });
  main.push(QTR_place(QTR_HALL, 'museum', 0, QTR_HALL_AT[0], QTR_HALL_AT[1], null));
  // the annex, past the five: a column of two for each two, snaking (front then back, back then front), numbered on
  const cols = Math.ceil(annex.length / 2), A = annex.map((e, i) => { const c = Math.floor(i / 2), back = (i % 2 === 1) === (c % 2 === 0); return QTR_place(e, 'annex', QTR_ROAD.length + i + 1, QTR_ANNEX.x0 + c * QTR_ANNEX.dx, QTR_ANNEX.rows[back ? 1 : 0], S); });
  return { main, annex: A, w: null, annexW: cols * 3 + 2, open: annex.length ? [1] : [], arch: annex.length ? { x: 24, y: 0 } : null };
}
/** every place of the quarter's rooms, for the routes: the museum's and its annex's, the Workshop's stations and Board,
 *  its notes (standing at the Board) and its folded kits (at their host's) */
const QTR_places = () => { const M = QTR_museum(), W = QTR_workshop(); return M.main.concat(M.annex, W.places, W.notes, W.folded); };
/** the carpet: the road from the door, winding round the first exhibit, up between the rows and east along them to the
 *  road's end; its centre line (world units), its width, its colours (its tones made once) */
const QTR_CARPET = { p: [[88, 106], [88, 86], [66, 80], [61, 63], [66, 48], [88, 45], [112, 46], [136, 47]], w: 14, c: '#8a2232', b: '#d8a848', m: '#3a1a2a' };
{
  const C = QTR_CARPET; let u = 0;
  C.seg = C.p.slice(1).map((b, i) => { const a = C.p[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]), s = { ax: a[0], ay: a[1], ex: (b[0] - a[0]) / l, ey: (b[1] - a[1]) / l, l, u0: u }; u += l; return s; });
  C.len = u; C.box = { x0: Math.min(...C.p.map(p => p[0])) - C.w, x1: Math.max(...C.p.map(p => p[0])) + C.w, y0: Math.min(...C.p.map(p => p[1])) - C.w, y1: Math.max(...C.p.map(p => p[1])) + C.w };
}
/** the carpet's colour at a floor point, or null: a gold border and its dark edge, the red field with a chain of
 *  diamonds down its length (one every 16 units of the road), its fringe at the road's end */
function QTR_carpetAt(x, y, C) {
  const B = C.box; if (x < B.x0 || x > B.x1 || y < B.y0 || y > B.y1) return null;
  let d = 1e9, u = 0, v = 0;
  for (const s of C.seg) { const px0 = x - s.ax, py0 = y - s.ay, t = clamp(px0 * s.ex + py0 * s.ey, 0, s.l), dd = Math.hypot(px0 - s.ex * t, py0 - s.ey * t); if (dd < d) { d = dd; u = s.u0 + t; v = -px0 * s.ey + py0 * s.ex; } }
  const half = C.w / 2; if (d > half) return null;
  const rgb = TOWN.kit.rgb, P = C._p || (C._p = { c: rgb(C.c), cs: rgb(E.shade(C.c, -.22)), b: rgb(C.b), bs: rgb(E.shade(C.b, -.3)), m: rgb(C.m), f: rgb('#e8d8b0') });
  if (C.len - u < 2.5) return Math.floor(v + 9) % 2 === 0 ? P.f : null;   // the fringe at the road's end
  const e = half - d; if (e < 1) return P.bs; if (e < 2.6) return P.b; if (e < 3.3) return P.cs;   // its edge, the gold border
  const cu = Math.abs(v) / (half - 3.3), cv = (u % 16) / 16, dm = cu + Math.abs(cv - .5) * 2;   // a diamond every 16 units
  if (Math.abs(dm - .78) < .1) return P.b;
  if (dm < .4) return (Math.floor(u / 2.5) + Math.floor(v / 2.5)) & 1 ? P.m : P.b;
  return (Math.floor(u * 2) + Math.floor(v)) % 9 === 0 ? P.cs : P.c;
}

/* ---------- an exhibit: its plinth, its diorama, its plaque, its use ---------- */
/** stand each place of a room: its exhibit (a thing: solid, stepped, drawn) and its use (View; the Board's Read) */
function QTR_exhibits(L0, add, places) {
  L0.places = (L0.places || []).concat(places);
  for (const X of places) {
    add(QTR_exhibit(X));
    const label = X.board ? QW('use.read', null, 'Read the notices') : QW('use.view', { title: QTR_say(X.entry, 'title') }, 'View {title}');
    L0.uses.push({ x: X.ux, y: X.uy, r: 13, label: '{key:interact} ' + label, verb: X.board ? QW('verb.read', null, 'Read') : QW('verb.view', null, 'View'), place: X.key, use: () => QTR_view(X) });
  }
}
/** an exhibit as a thing: its diorama's state stepped on game time (D.step), the plinth and the diorama drawn as one,
 *  sorted at the plinth's foot; a warm light over it as a museum lights its pieces; its title over it as he nears */
function QTR_exhibit(X) {
  const D = QTR_DIO[X.look] || QTR_DIO.card, st = { t: 0 };
  if (D.init) D.init(st, X);
  return { kind: 'exhibit', key: X.key, x: X.x, y: X.y, r: 8, solid: true, keep: true, lives: true, X, st,   // (lives: its diorama runs on behind its panel, townLife)
    update(dt) { st.t += dt; if (D.step) D.step(st, dt, X); },
    draw(r) {
      if (!r.visible(X.x, X.y, 0, 60, 110, 50)) return;
      if (D.plinth === false) D.draw(r, X, st);   // (a station of the Workshop: a piece on the floor, drawn as the town's are)
      else r.queue(X.x, X.y, 0, g => { QTR_plinth(r, g, X); D.draw(r, g, X, st); }, { bias: .002 });
      if (D.over) D.over(r, X, st);
      L.add(X.x, X.y + 6, 40, 44, .42, { color: '#ffe2b0' });
      if (D.light) D.light(r, X, st);
      QTR_tag(r, X, D.top || 24);
    } };
}
/** the plinth: a base, a shaft and a top slab of dark stone, each edged lighter; on its south face the bronze plaque,
 *  its rim, its engraved lines and its number (the road's; the Waystone Hall's a star) */
function QTR_plinth(r, g, X) {
  const K = TOWN.kit, x = X.x, y = X.y;
  K.obox(r, g, x, y, 0, 1.6, 9.6, 6.6, 0, '#6e6680', '#4a4458');
  K.obox(r, g, x, y, 1.6, 8.4, 8.6, 5.6, 0, null, '#5a5268', { grain: 2 });
  K.obox(r, g, x, y, 8.4, 9.6, 9.4, 6.4, 0, '#7e7690', '#5e566c');
  if (!K.faces(r, 0, 1)) return;
  const P = (u, z) => [x + u, y + 5.65, z], near = QTR_near(X);
  K.quad(r, g, [P(-5.2, 2.5), P(5.2, 2.5), P(5.2, 7), P(-5.2, 7)], '#4a2e16');
  K.quad(r, g, [P(-4.6, 3), P(4.6, 3), P(4.6, 6.5), P(-4.6, 6.5)], near ? '#e8b458' : '#b8803e');
  K.line3(r, g, P(-4.6, 6.5), P(4.6, 6.5), near ? '#fff0b8' : '#e0b060');
  for (const z of [3.9, 4.9]) K.line3(r, g, P(-1.2, z), P(3.6, z), '#6a4420');
  const q = K.W3(r, P(-2.9, 4.75)), s = X.n ? String(X.n) : '*';
  E.font.text(g, s, Math.round(q[0]), Math.round(q[1]) - 2, '#4a2a10', { align: 'center', font: 'tiny', outline: false });
}
/** is he near enough an exhibit to read its plaque: within reach of it, no panel open, and no townsperson nearer him
 *  (whose name then shows, as USE would talk to them) */
const QTR_near = X => {
  const h = nearestHero(X.ux, X.uy); if (!h || UI.modal) return false;
  const d = Math.hypot(h.x - X.ux, h.y - X.uy); if (d >= 26) return false;
  return !(ED.L.npcs || []).some(n => n.near && Math.hypot(h.x - n.x, h.y - n.y) < d);
};
/** its plaque's words over it as he nears: the title in gold, when it was made under it (the town's name tags'
 *  look: the tiny font, the normal one on a TV) */
function QTR_tag(r, X, top) {
  if (UI_bare() || !QTR_near(X)) return;   // (?noui in a scene: no plaque)
  r.overlay(g => {
    const [x, y] = r.w(X.x, X.y, top + 4), nf = UI_tf({ align: 'center', outline: '#0c0818' }), tv = !nf.font, e = X.entry;
    E.font.text(g, CAPS(QTR_say(e, 'title')), x, y - (tv ? 17 : 12), '#ffd36a', nf);
    E.font.text(g, CAPS(e.hall ? QW('history', null, 'History') : e.made ? QW('tag.made', { made: QTR_say(e, 'made') }, 'Made {made}') : ''), x, y - (tv ? 8 : 6), '#c8c0d8', nf);
  });
}
/** open a place's panel: an exhibit's, a station's or a note's; the Board's is the inbox */
function QTR_view(X) { if (X.board) UI.open('inbox'); else UI.open('exhibit', { X }); }

/* ---------- the dioramas (QTR_DIO[look]: init(st, X), step(st, dt, X), draw(r, g, X, st) in the plinth's queue, over(r, X,
 * st) and light(r, X, st) after it, top: how tall it stands): each on the plinth's top (z 9.6), on game time ---------- */
const QTR_Z = 9.6;
/** a polygon in world points */
const QTR_poly = (r, g, pts, c) => px.poly(g, pts.map(p => r.w(p[0], p[1], p[2])), c);
/** a disc on a level plane (n sides) */
const QTR_disc = (r, g, x, y, z, R, c, n = 16) => { const pts = []; for (let i = 0; i < n; i++) { const a = i / n * TAU; pts.push(r.w(x + Math.cos(a) * R, y + Math.sin(a) * R, z)); } px.poly(g, pts, c); };
/** the four edges of a box's front (or back) seen from the camera: its glass's frame */
function QTR_glass(r, g, x0, y0, x1, y1, z0, z1, front) {
  const K = TOWN.kit, v = r.view, c = front ? '#d0e4f4' : '#6a7a90', e = [[[x0, y1, z0], [x1, y1, z0]], [[x0, y1, z1], [x1, y1, z1]], [[x0, y1, z0], [x0, y1, z1]], [[x1, y1, z0], [x1, y1, z1]],
    [[x0, y0, z1], [x1, y0, z1]], [[x0, y0, z1], [x0, y1, z1]], [[x1, y0, z1], [x1, y1, z1]], [[x1, y0, z0], [x1, y1, z0]], [[x1, y0, z0], [x1, y0, z1]], [[x0, y0, z0], [x0, y0, z1]], [[x0, y0, z0], [x1, y0, z0]], [[x0, y0, z0], [x0, y1, z0]]];
  // the camera's side: the near edges (south, and east where it looks from the east) after what is inside, the rest before
  const nearE = (a, b) => (a[1] + b[1]) / 2 >= y1 - .01 || (v.fx > .2 && (a[0] + b[0]) / 2 >= x1 - .01) || (v.fx < -.2 && (a[0] + b[0]) / 2 <= x0 + .01);
  for (const [a, b] of e) if (nearE(a, b) === front) K.line3(r, g, a, b, c);
  if (front) px.blend(g, .16, 'normal', () => QTR_poly(r, g, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], '#bfe0ff'));   // the pane's sheen
}
const QTR_DIO = {
  /* Scarfrunner: a side-scrolling slice behind glass in a frame of dark wood: the dusk sky, two ranges of hills sliding at
   * their own speeds, the ground running under a tiny runner whose red scarf streams behind him; every few seconds a
   * crate comes and he hops it */
  scarf: { top: 24,
    draw(r, g, X) {
      const K = TOWN.kit, x = X.x, y = X.y, z0 = QTR_Z, t = game.time, hw = 7.6, B = y - 1.8, zb = z0 + 1.2, zt = z0 + 12.4, P = (u, z) => [x + u, B, z];
      K.obox(r, g, x, y, z0, z0 + 1.2, hw + 1, 2.6, 0, '#5a3a24', '#3a2418');   // its plinth of wood
      K.obox(r, g, x, B - .5, zb, zt + .8, hw + 1, .5, 0, '#3a2418', '#2a1a10');   // its back board
      if (!K.faces(r, 0, 1)) { for (const u of [-hw - .5, hw + .5]) K.obox(r, g, x + u, y, zb, zt + .8, .5, 2.2, 0, '#4a2e1c', '#3a2418'); K.obox(r, g, x, y, zt, zt + .9, hw + 1, 2.4, 0, '#5a3a24', '#3a2418'); return; }   // (the camera turned to its back: the case's back and frame)
      const sky = ['#3a2a5e', '#5e3266', '#94485c', '#d0785a'];
      for (let i = 0; i < 4; i++) K.quad(r, g, [P(-hw, zt - (i + 1) * 2.3), P(hw, zt - (i + 1) * 2.3), P(hw, zt - i * 2.3), P(-hw, zt - i * 2.3)], sky[i]);
      K.quad(r, g, [P(-hw, zb), P(hw, zb), P(hw, zt - 9.2), P(-hw, zt - 9.2)], sky[3]);
      const hills = (base, amp, k, sp, c) => { const top = u => base + amp * (.6 + .4 * Math.sin((u + t * sp) * k) + .25 * Math.sin((u + t * sp) * k * 2.3 + 1)); for (let u = -hw; u < hw - .01; u += .8) { const u1 = Math.min(hw, u + .8); K.quad(r, g, [P(u, zb + 1.6), P(u1, zb + 1.6), P(u1, top(u1)), P(u, top(u))], c); } };
      hills(zb + 4.6, 2.6, .55, .9, '#4a3a6e'); hills(zb + 2.4, 2, .9, 2.2, '#2e4a42');   // the far range, then the near
      K.quad(r, g, [P(-hw, zb), P(hw, zb), P(hw, zb + 1.8), P(-hw, zb + 1.8)], '#5a3a24'); K.line3(r, g, P(-hw, zb + 1.8), P(hw, zb + 1.8), '#5e9a48');   // the ground, its grass
      for (let k = 0; k < 6; k++) { const u = hw - ((t * 6 + k * 3) % (hw * 2)); K.line3(r, g, P(u, zb + .5), P(u - .6, zb + .5), '#3a2414'); }
      // the crate, every 3.2 s from the right; the runner (a third of the way in) hops it as it comes under him
      const cu = hw - ((t * 6) % 19.2), ru = -2.8, d = cu - ru, hop = Math.abs(d) < 1.8 ? (1 - (d / 1.8) ** 2) * 2.4 : 0;
      if (cu > -hw && cu < hw - 1.4) { K.quad(r, g, [P(cu, zb + 1.8), P(cu + 1.4, zb + 1.8), P(cu + 1.4, zb + 3.2), P(cu, zb + 3.2)], '#a8743a'); K.line3(r, g, P(cu, zb + 3.2), P(cu + 1.4, zb + 3.2), '#d8a050'); }
      const fz = zb + 1.8 + hop, ph = t * 11, leg = Math.sin(ph) * .9, s = r.view.scale, W = (u, z) => K.W3(r, P(u, z));
      const hip = W(ru, fz + 1.5), sh = W(ru + .25, fz + 2.8), hd = W(ru + .35, fz + 3.6);
      for (const k of [1, -1]) { const f = W(ru + leg * k * .8, fz + Math.max(0, -leg * k) * .5); px.line(g, hip[0], hip[1], f[0], f[1], '#2a2a4a'); }
      px.line(g, hip[0], hip[1], sh[0], sh[1], '#3a6ab0'); const ha = W(ru + .25 - leg * .6, fz + 2); px.line(g, sh[0], sh[1], ha[0], ha[1], '#3a6ab0');
      px.disc(g, hd[0], hd[1], Math.max(1, .55 * s), '#f0c8a0');
      const sc = []; for (let i = 0; i < 5; i++) sc.push(W(ru + .1 - i * .9, fz + 2.9 + Math.sin(t * 13 - i * 1.3) * .25 * i - i * .1));   // the scarf, streaming
      for (let i = 0; i + 1 < sc.length; i++) px.line(g, sc[i][0], sc[i][1], sc[i + 1][0], sc[i + 1][1], i < 2 ? '#ff4a32' : '#d8402a', Math.max(1, Math.round(s * .6)));
      // the case: its posts and lintel of dark wood, the glass before the scene
      for (const u of [-hw - .5, hw + .5]) K.obox(r, g, x + u, y, zb, zt + .8, .5, 2.2, 0, '#4a2e1c', '#3a2418');
      K.obox(r, g, x, y, zt, zt + .9, hw + 1, 2.4, 0, '#5a3a24', '#3a2418');
      QTR_glass(r, g, x - hw, B, x + hw, y + 2.2, zb, zt, true);
    } },
  /* Emberwell: a sunken arena, a ring of stone round a floor of sand and its rune ring, a hero and two husks trading
   * blows (the engine's rigs and moves, small) under one GPU light that flares as a blow lands */
  arena: { top: 22,
    init(st) {
      st.hero = new E.Humanoid({ seed: 3, size: .34, build: 'heroic', weapon: 'sword', bladeLen: 11, outfit: 'tunic', hair: 'short', colors: { cloth: '#3a6ab0', trim: '#e0c060', pants: '#2e3448', hair: '#5a3a24', skin: '#f0c8a0', metal: '#d8e0ec' } });
      st.husks = [0, 1].map(i => new E.Humanoid(Object.assign({ seed: 7 + i, size: .32 }, { weapon: null, hunch: .4, lean: .18, stride: 5, swing: 2.5, speedRef: 40, armLower: 5.6, headR: 3.2, eyeGlow: '#ff6a3d', colors: HUSK_COLORS[i] })));
      st.flare = 0;
    },
    /** the exchange, a 2.8 s loop: the hero cuts at the first husk (it reels), turns to block the second's claw, spins
     *  through both; the husks shuffle and swing back. Its positions round the arena's middle */
    step(st, dt, X) {
      const x = X.x, y = X.y, z = QTR_Z + .4, k = st.t % 2.8, mv = id => E.move(id).spec, at = (spec, u) => u < .45 ? { spec, phase: 'wind', u: u / .45 } : u < .62 ? { spec, phase: 'active', u: (u - .45) / .17 } : { spec, phase: 'recover', u: (u - .62) / .38 };
      const H = [x - 2.4, y + .6], A = [x + 2.6, y - 1.2], B = [x + 1.6, y + 2.6], face = (p, q) => Math.atan2(q[1] - p[1], q[0] - p[0]);
      const tgt = k < 1.05 ? A : k < 1.9 ? B : (k < 2.35 ? A : B), hs = { x: H[0], y: H[1], z, facing: face(H, tgt), expr: null };
      if (k < .9) hs.attack = at(mv('slash'), k / .9); else if (k < 1.7) { hs.pose = 'block'; } else if (k < 2.5) { hs.attack = at(mv('spin'), (k - 1.7) / .8); hs.expr = 'shout'; } else hs.stance = 'ready';
      st.hero.update(dt, hs);
      const aS = { x: A[0], y: A[1], z, facing: face(A, H), hurt: (k > .48 && k < .8) || (k > 2.05 && k < 2.3) }, bS = { x: B[0], y: B[1], z, facing: face(B, H), hurt: k > 2.1 && k < 2.4 };
      if (k > .95 && k < 1.75) bS.attack = at(mv('claw'), (k - .95) / .8); if (k > 2.45) aS.attack = at(mv('hook'), (k - 2.45) / .35 * .5);
      st.husks[0].update(dt, aS); st.husks[1].update(dt, bS);
      const hit = (k > .5 && k < .58) || (k > 1.3 && k < 1.36) || (k > 2.08 && k < 2.16); st.flare = Math.max(0, st.flare - dt * 4); if (hit) st.flare = 1;
      if (hit && Math.random() < dt * 30) P.add({ kind: 'spark', x: (H[0] + tgt[0]) / 2, y: (H[1] + tgt[1]) / 2, z: z + 5, vx: (Math.random() - .5) * 30, vy: (Math.random() - .5) * 30, vz: 10 + Math.random() * 20, drag: 2, max: .35, color: '#ffd36a', size: 1 });
    },
    draw(r, g, X, st) {
      const K = TOWN.kit, x = X.x, y = X.y, z0 = QTR_Z, R0 = 8.2, zr = z0 + 2.6, v = r.view, n = 16, ring = (rr, z, a) => [x + Math.cos(a) * rr, y + Math.sin(a) * rr, z];
      const st0 = E.tones('#7a7088');
      QTR_disc(r, g, x, y, z0 + .3, R0, '#c8a868', n); QTR_disc(r, g, x, y, z0 + .31, R0 - 1.6, '#b89858', n);   // the sand, its trodden middle
      for (let i = 0; i < 24; i++) { const a = i / 24 * TAU, q = K.W3(r, ring(4.6, z0 + .32, a)); if (i % 2 === 0) px.dot(g, q[0], q[1], '#8a5a3a'); }   // the rune ring scored in it
      const wall = near => { for (let i = 0; i < n; i++) {   // the ring of stone: the far half's inner face, the near half's outer face, and its rim
        const a0 = i / n * TAU, a1 = (i + 1) / n * TAU, am = (a0 + a1) / 2, k = Math.cos(am) * v.fx + Math.sin(am) * v.fy; if ((k > 0) !== near) continue;
        px.poly(g, [ring(R0, z0, a0), ring(R0, z0, a1), ring(R0, zr, a1), ring(R0, zr, a0)].map(p => K.W3(r, p)), near ? K.tone4(st0, K.LIT(Math.cos(am), Math.sin(am))) : st0.deep);
        K.line3(r, g, ring(R0, zr, a0), ring(R0, zr, a1), st0.lt);
      } };
      wall(false);
      const F = [[st.hero, -2.4, .6], [st.husks[0], 2.6, -1.2], [st.husks[1], 1.6, 2.6]].map(([rig, dx, dy]) => ({ rig, d: v.depth(x + dx, y + dy, 0), p: [x + dx, y + dy] })).sort((a, b) => a.d - b.d);
      for (const f of F) { const [sx, sy] = r.w(f.p[0], f.p[1], z0 + .4); px.blend(g, .4, 'normal', () => px.ell(g, sx, sy, 2.2 * v.scale * .4, 1, '#0c0818')); f.rig.draw(g, sx, sy, v); }
      wall(true);
    },
    light(r, X, st) { const fl = .85 + .1 * Math.sin(game.time * 7) * Math.sin(game.time * 2.3); L.add(X.x, X.y, QTR_Z + 20, 30, .6 * fl + st.flare * .9, { color: '#ffb060', shadow: true }); } },
  /* the Perspective Lab: a brass lens on a stand, one small room inside it seen through a camera that turns between the
   * engine's views every few seconds (iso, three-quarter, top-down), the view's name on a plate under it */
  lens: { top: 26,
    draw(r, g, X) {
      const K = TOWN.kit, x = X.x, y = X.y, z0 = QTR_Z, t = game.time, cz = z0 + 9.6, RL = 6.2, F = y + .2, P = (u, z) => [x + u, F, z], W = (u, z) => K.W3(r, P(u, z));
      K.obox(r, g, x, y, z0, z0 + 1, 4, 2.6, 0, '#a07838', '#7a5428'); K.cyl(r, g, x, y - .2, z0 + 1, cz - RL, .8, '#8a6a34', { n: 6, top: null });   // its foot and post
      const V = QTR_LENS, cyc = V.length * V.hold, k = t % cyc, i = Math.floor(k / V.hold), u = k - i * V.hold, nx = V[(i + 1) % V.length], c0 = V[i];
      const e = u < V.hold - V.turn ? 0 : E.ease.inOutCubic((u - V.hold + V.turn) / V.turn), lerpA = (a, b) => a + (b - a) * e;
      const yaw = lerpA(c0[1], nx[1]) * Math.PI / 180, pit = lerpA(c0[2], nx[2]) * Math.PI / 180, S = 2.6;
      const pr = (a, b, hh) => { const a1 = a * Math.cos(yaw) - b * Math.sin(yaw), b1 = a * Math.sin(yaw) + b * Math.cos(yaw); return W(a1 * S, cz - (b1 * Math.sin(pit) - hh * Math.cos(pit)) * S); };
      const disc = []; for (let j = 0; j < 20; j++) { const a = j / 20 * TAU; disc.push(W(Math.cos(a) * RL, cz + Math.sin(a) * RL)); }
      if (!K.faces(r, 0, 1)) { px.poly(g, disc, '#6a4a22'); return; }   // (the camera turned to its back: the brass back)
      px.poly(g, disc, '#14122a');   // the lens's dark field
      for (let a = -1; a < 1; a += .5) for (let b = -1; b < 1; b += .5) px.poly(g, [pr(a, b, 0), pr(a + .5, b, 0), pr(a + .5, b + .5, 0), pr(a, b + .5, 0)], (a * 2 + b * 2) & 1 ? '#6a5a7e' : '#7e6c92');   // the floor's flags
      const wall = (pts, col) => px.poly(g, pts.map(p => pr(...p)), col), sb = Math.sin(yaw), cb = Math.cos(yaw);
      if (cb > -.05) wall([[-1, -1, 0], [1, -1, 0], [1, -1, .9], [-1, -1, .9]], '#9a8a7a');   // the north wall's inner face
      if (sb > .05) wall([[-1, -1, 0], [-1, 1, 0], [-1, 1, .9], [-1, -1, .9]], '#7a6a5e');   // the west wall's, when it turns to it
      const pil = [.35, -.35], hw0 = .16;   // a pillar, its two faces that face the camera, then its top
      if (cb > -.05) wall([[pil[0] - hw0, pil[1] + hw0, 0], [pil[0] + hw0, pil[1] + hw0, 0], [pil[0] + hw0, pil[1] + hw0, .7], [pil[0] - hw0, pil[1] + hw0, .7]], '#b0a090');
      if (sb > .05) wall([[pil[0] + hw0, pil[1] - hw0, 0], [pil[0] + hw0, pil[1] + hw0, 0], [pil[0] + hw0, pil[1] + hw0, .7], [pil[0] + hw0, pil[1] - hw0, .7]], '#8a7a6a');
      wall([[pil[0] - hw0, pil[1] - hw0, .7], [pil[0] + hw0, pil[1] - hw0, .7], [pil[0] + hw0, pil[1] + hw0, .7], [pil[0] - hw0, pil[1] + hw0, .7]], '#d0c0b0');
      const fb = pr(-.3, .35, 0), fh = pr(-.3, .35, .55), s0 = r.view.scale;   // a figure in the room, its shadow, its body, its head
      px.line(g, fb[0], fb[1], fh[0], fh[1], '#3a6ab0', Math.max(1, Math.round(s0 * .5))); px.disc(g, fh[0], fh[1], Math.max(1, s0 * .45), '#f0c8a0');
      // the brass ring, rim-lit; a glint that slides round it
      for (let j = 0; j < 20; j++) { const a0 = j / 20 * TAU, a1 = (j + 1) / 20 * TAU, p0 = W(Math.cos(a0) * RL, cz + Math.sin(a0) * RL), p1 = W(Math.cos(a1) * RL, cz + Math.sin(a1) * RL); px.line(g, p0[0], p0[1], p1[0], p1[1], Math.sin((a0 + a1) / 2) > .3 ? '#f0c870' : '#a87a34', Math.max(1, Math.round(s0 * .7))); }
      const ga = t * .8 % TAU, gq = W(Math.cos(ga) * RL, cz + Math.sin(ga) * RL); px.dot(g, gq[0], gq[1], '#fff6d8');
    },
    over(r, X) {   // the view's name on a brass plate under the lens (square to the screen, the town's sign style)
      const V = QTR_LENS, k = game.time % (V.length * V.hold), v0 = V[Math.floor(k / V.hold)], name = CAPS(v0[0]);
      r.queue(X.x, X.y + .3, QTR_Z + 3, g => QTR_plate(r, g, X.x, X.y + .4, QTR_Z + 2.6, name), { bias: .003 });
    } },
  /* the Stress test: a glass case that fills with hundreds of tiny monsters (husks, bones, slimes, wisps) as a gauge's
   * needle climbs to red, a lamp blinking, then empties in a puff and starts again (a 9 s cycle on game time) */
  crowd: { top: 28,
    step(st, dt, X) {
      const f = QTR_fill(st.t), was = st.f || 0; st.f = f;
      if (f < was - .01 && Math.random() < dt * 40) P.add({ kind: 'bit', x: X.x + (Math.random() - .5) * 12, y: X.y + (Math.random() - .5) * 7, z: QTR_Z + 2 + Math.random() * 8, vx: (Math.random() - .5) * 10, vy: 0, vz: 8 + Math.random() * 8, max: .5, color: '#d8d0e8', size: 1 });
    },
    draw(r, g, X, st) {
      const K = TOWN.kit, x = X.x, y = X.y, z0 = QTR_Z, x0 = x - 7, x1 = x + 7, y0 = y - 4.4, y1 = y + 4.4, z1 = z0 + 10.5, f = QTR_fill(st.t), n = Math.round(f * 260);
      K.obox(r, g, x, y, z0, z0 + .8, 7.6, 5, 0, '#3a3644', '#2a2632');   // its base
      QTR_glass(r, g, x0, y0, x1, y1, z0 + .8, z1, false);
      const C = [['#8fa38a', '#ff6a3d'], ['#d8cfb4', '#2a2a3a'], ['#6fd6b0', '#1a3a2a'], ['#b08ae0', '#ffffff']];
      const ms = Math.max(2, Math.round(r.view.scale * .8));   // (a monster's size: two pixels at the town's zoom, more closer in)
      for (let i = 0; i < n; i++) {   // each in its place (hashed: the same every cycle), the first on the floor, the rest heaped
        const hs = TOWN.kit.hs, u = x0 + 1 + hs(i, 3) * 12, w = y0 + 1 + hs(i, 5) * 6.8, z = z0 + 1 + Math.floor(i / 52) * 1.6 + hs(i, 7) * .9, q = r.w(u, w, z), c = C[i % 4], qx = Math.round(q[0]), qy = Math.round(q[1]);
        px.rect(g, qx - (ms >> 1), qy - ms, ms, ms, c[0]); px.dot(g, qx, qy - ms, c[1]); if (ms > 2) px.dot(g, qx - 1, qy - ms, c[1]);   // a body and its eyes
      }
      QTR_glass(r, g, x0, y0, x1, y1, z0 + .8, z1, true);
      // the gauge on its post at the case's front corner: a dial, its red share, the needle
      const gx = x + 4.6, gy = y1 + .4, gz = z1 + 3.4, R = 2.6, D = (a, rr) => K.W3(r, [gx + Math.cos(a) * rr, gy, gz + Math.sin(a) * rr]), s = r.view.scale;
      K.line3(r, g, [gx, gy, z1], [gx, gy, gz - .4], '#4a4656', Math.max(1, Math.round(s * .5)));
      const fan = []; for (let j = 0; j <= 10; j++) fan.push(D(Math.PI * j / 10, R)); fan.push(D(0, 0)); px.poly(g, fan, '#e8e0d0');
      const red = []; for (let j = 0; j <= 3; j++) red.push(D(Math.PI * .28 * j / 3, R)); red.push(D(0, 0)); px.poly(g, red, '#d8402a');
      const na = Math.PI * (1 - Math.min(1, f) * .9), a = D(na, R * .9), o = D(0, 0); px.line(g, o[0], o[1], a[0], a[1], '#1a1420'); px.dot(g, o[0], o[1], '#4a4656');
      if (f > .99 && game.time * 4 % 1 < .5) { const q = K.W3(r, [x - 5, y1, z1 + .6]); px.glow(g, 1); px.rect(g, Math.round(q[0]) - 1, Math.round(q[1]) - 1, 2, 2, '#ff4a3a'); px.glow(g, 0); }
    },
    light(r, X, st) { if (QTR_fill(st.t) > .99) L.add(X.x, X.y, QTR_Z + 12, 24, .5 * (game.time * 4 % 1 < .5 ? 1 : .3), { color: '#ff4a3a' }); } },
  /* Emberdeep: an arched window in a stone surround onto Emberhold's square at dusk: the sky, the roofs and their lit
   * windows, the waystone glowing on its circle, a lamp; a gold mark blinking by the stone and, on a brass plate under
   * the window, YOU ARE HERE */
  window: { top: 27,
    draw(r, g, X) {
      const K = TOWN.kit, x = X.x, y = X.y, z0 = QTR_Z, t = game.time, B = y - .6, hw = 6.4, zb = z0 + 1.6, zt = z0 + 12, P = (u, z) => [x + u, B, z], W = (u, z) => K.W3(r, P(u, z)), s = r.view.scale;
      K.obox(r, g, x, y, z0, z0 + 1.6, hw + 2, 2.4, 0, '#9a92a8', '#6a6278');   // its sill
      const out = []; out.push(W(-hw - 1.4, zb), W(hw + 1.4, zb)); for (let i = 0; i <= 10; i++) { const a = Math.PI * i / 10; out.push(W(Math.cos(a) * (hw + 1.4), zt + Math.sin(a) * (hw + 1.4) * .7)); }
      px.poly(g, out, '#7a7288');   // the surround
      if (!K.faces(r, 0, 1)) return;   // (the camera turned to its back: the stone)
      const inn = []; inn.push(W(-hw, zb), W(hw, zb)); for (let i = 0; i <= 10; i++) { const a = Math.PI * i / 10; inn.push(W(Math.cos(a) * hw, zt + Math.sin(a) * hw * .7)); }
      px.poly(g, inn, QTR_DUSK[0]);
      for (let i = 1; i < QTR_DUSK.length; i++) K.quad(r, g, [P(-hw, zt - i * 1.7), P(hw, zt - i * 1.7), P(hw, zt - (i - 1) * 1.7), P(-hw, zt - (i - 1) * 1.7)], QTR_DUSK[i]);
      for (const [u0, u1, h0, rise] of [[-hw, -1.6, 3.4, 2], [1.4, hw, 3, 2.4]]) {   // two roofs, their walls and lit windows
        K.quad(r, g, [P(u0, zb), P(u1, zb), P(u1, zb + h0), P(u0, zb + h0)], '#3a2e40'); K.quad(r, g, [P(u0 - .3, zb + h0), P(u1 + .3, zb + h0), P((u0 + u1) / 2, zb + h0 + rise)], '#2a1e30');
        for (let k = 0; k < 2; k++) { const wu = u0 + (u1 - u0) * (.3 + k * .4), on = Math.sin(t * .7 + wu * 3) > -.6, q = W(wu, zb + h0 * .55); px.rect(g, Math.round(q[0]), Math.round(q[1]) - 1, Math.max(1, Math.round(s * .5)), 2, on ? '#ffc860' : '#6a4a3a'); }
      }
      K.quad(r, g, [P(-hw, zb), P(hw, zb), P(hw, zb + 1.2), P(-hw, zb + 1.2)], '#5e5868');   // the square's cobbles
      const pulse = .5 + .5 * Math.sin(t * 2.2), ws = W(0, zb + 1.2), wt = W(0, zb + 4.6);
      px.line(g, ws[0] - 1, ws[1], ws[0] + 1, ws[1], '#2f7f82'); px.line(g, ws[0], ws[1], wt[0], wt[1], '#4a5a8a', Math.max(2, Math.round(s * .9)));   // the waystone
      px.glow(g, 1); px.disc(g, wt[0], wt[1] - 1, Math.max(1, s * (.5 + pulse * .3)), '#8ff0e0'); px.glow(g, 0);
      const lp = W(-hw + 1.2, zb + 1.2), lt = W(-hw + 1.2, zb + 4); px.line(g, lp[0], lp[1], lt[0], lt[1], '#2a2430'); px.dot(g, lt[0], lt[1], '#ffd080');   // a lamp
      if (t * 1.5 % 1 < .6) { const m = W(1.6, zb + 1.6); px.rect(g, Math.round(m[0]) - 1, Math.round(m[1]) - 1, 2, 2, '#ffd36a'); }   // you: here
      K.line3(r, g, P(0, zb), P(0, zt + hw * .7), '#3a3448'); K.line3(r, g, P(-hw, zt - 1.2), P(hw, zt - 1.2), '#3a3448');   // the leading
    },
    over(r, X) { r.queue(X.x, X.y + .8, QTR_Z + 1, g => QTR_plate(r, g, X.x, X.y + 2.6, QTR_Z + .7, CAPS(QW('sign.here', null, 'You are here'))), { bias: .003 }); },
    light(r, X) { L.add(X.x, X.y + 2, QTR_Z + 6, 22, .35 + .15 * Math.sin(game.time * 2.2), { color: '#8ff0e0' }); } },
  /* the Waystone Hall: the Rune Hall in miniature on a slab of its flagstones, four pillars at its corners, two braziers
   * burning, its rune circle breathing round the waystone (D137) */
  hall: { top: 20,
    draw(r, g, X) {
      const K = TOWN.kit, x = X.x, y = X.y, z0 = QTR_Z, t = game.time, zs = z0 + 1.4, br = .55 + .45 * Math.sin(t * 1.6);
      K.obox(r, g, x, y, z0, zs, 8.8, 5.9, 0, '#5d566c', '#433e51');
      for (const u of [-4.4, 0, 4.4]) K.line3(r, g, [x + u, y - 5.9, zs], [x + u, y + 5.9, zs], '#3a3448');
      for (const w of [-2, 2]) K.line3(r, g, [x - 8.8, y + w, zs], [x + 8.8, y + w, zs], '#3a3448');
      const circ = (R, c, n = 20) => { for (let i = 0; i < n; i++) { const a0 = i / n * TAU, a1 = (i + 1) / n * TAU; K.line3(r, g, [x + Math.cos(a0) * R, y + Math.sin(a0) * R * .9, zs + .05], [x + Math.cos(a1) * R, y + Math.sin(a1) * R * .9, zs + .05], c); } };
      circ(4.6, '#2f7f82'); px.blend(g, .4 + .6 * br, 'add', () => { circ(3.6, '#6fd6cc'); circ(4.6, '#3fa8a4'); });
      for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + t * .2, q = K.W3(r, [x + Math.cos(a) * 4.1, y + Math.sin(a) * 3.7, zs + .06]); px.dot(g, q[0], q[1], br > .5 ? '#bff6ff' : '#6fd6cc'); }
      K.frustum(r, g, x, y - .4, zs, zs + 5.2, 1, .55, .785, '#4a5a8a', { top: '#6a7aaa' });   // the waystone
      const cq = K.W3(r, [x, y - .4, zs + 6.6]); px.glow(g, 1); px.disc(g, cq[0], cq[1], Math.max(1, r.view.scale * .6 * (.8 + br * .4)), '#8ff0e0'); px.glow(g, 0);
      for (const [u, w] of [[-7.4, -4.6], [7.4, -4.6], [-7.4, 4.4], [7.4, 4.4]]) { K.obox(r, g, x + u, y + w, zs, zs + 5.2, .65, .65, 0, '#6a6478', '#4e4860'); K.obox(r, g, x + u, y + w, zs + 5.2, zs + 5.8, .95, .95, 0, '#7a7488', '#5a546a'); }   // the pillars, their caps
      for (const u of [-4.2, 4.2]) { K.cyl(r, g, x + u, y + 3.4, zs, zs + 1.6, 1, '#5a4a44', { n: 6, top: '#2a1a14' }); const q = K.W3(r, [x + u, y + 3.4, zs + 1.6]); K.flame(g, q[0], q[1], 1.6 * r.view.scale, 3 * r.view.scale, t, u); }
    },
    light(r, X) { L.add(X.x, X.y, QTR_Z + 6, 26, .35 + .25 * Math.sin(game.time * 1.6), { color: '#6fd6cc' }); } },
  /* a page the museum has no diorama for yet: a framed card on an easel, its number large, the dusk behind a little
   * figure (a road's new entry stands with the rest the day it is listed) */
  card: { top: 24,
    draw(r, g, X) {
      const K = TOWN.kit, x = X.x, y = X.y, z0 = QTR_Z, B = y + .4, P = (u, z) => [x + u, B, z], hw = 5.4, zb = z0 + 3, zt = z0 + 13;
      for (const u of [-3.6, 3.6]) K.line3(r, g, [x + u, y + 1.6, z0], [x + u * .6, B - .2, zt + 1], '#6a4428', K.zw(r));
      K.quad(r, g, [P(-hw - .8, zb - .8), P(hw + .8, zb - .8), P(hw + .8, zt + .8), P(-hw - .8, zt + .8)], '#a87a34');
      if (!K.faces(r, 0, 1)) return;   // (the camera turned to its back: the frame's)
      for (let i = 0; i < 4; i++) K.quad(r, g, [P(-hw, zt - (i + 1) * 2.5), P(hw, zt - (i + 1) * 2.5), P(hw, zt - i * 2.5), P(-hw, zt - i * 2.5)], QTR_DUSK[i + 1]);
      const q = K.W3(r, P(0, zb + 5)); E.font.text(g, String(X.n || ''), Math.round(q[0]), Math.round(q[1]) - 3, '#fff0c8', { align: 'center', outline: '#2a1a10' });
    } }
};
/* ---------- the Workshop's stations (M3): pieces on the floor (plinth: false), drawn at the thing's level, each lit and
 * moving on game time ---------- */
Object.assign(QTR_DIO, {
  /* the 2D kit (the shooter's): the great anvil on its block, a hearth of stone beside it whose coals breathe; the hero's
   * swing near it strikes sparks off it (BUS strike, below) */
  anvil: { top: 22, plinth: false,
    draw(r, X) {
      const x = X.x, y = X.y, t = game.time, hx = x + 11, hy = y - 4, f = .85 + .1 * Math.sin(t * 6.3) * Math.sin(t * 1.7 + x);
      r.shape('anvil', x - 2, y + 1, 0, { scale: 1.6 });
      r.queue(hx, hy, 0, g => { r.box(g, hx - 4.5, hy - 4.5, 0, hx + 4.5, hy + 4.5, 6, '#4a4256', '#2e2838'); r.box(g, hx - 3, hy - 3, 6, hx + 3, hy + 3, 6.6, '#3a3444', '#2a2432'); });
      r.queue(hx, hy, 6.7, g => { px.glow(g, 1); px.poly(g, r.groundPts(hx, hy, 2.6, 10, 6.7), f > .92 ? '#ffb347' : '#ff7a2a'); const [sx, sy] = r.w(hx, hy, 8); r.glowDisc(g, sx, sy, 9 * f, '#ff9a4a', .16); px.glow(g, 0); }, { emissive: true, bias: .002 });
    },
    light(r, X) { const t = game.time; L.add(X.x + 11, X.y - 4, 14, 52, .75 * (.9 + .1 * Math.sin(t * 6.3)), { color: '#ff9a4a', shadow: true }); L.heat(X.x + 11, X.y - 5, 40, 4, .5); } },
  /* the 3D kits (3D action's, the 3D shooter folded into it): a doorway of dark oak, its door swung open toward the room,
   * and through it a 3D world's light: a floor of lines running to the horizon, a sky's bands, a cube turning; the light
   * spills out across the boards */
  door3d: { top: 30, plinth: false,
    draw(r, X) {
      const K = TOWN.kit, x = X.x, y = X.y, t = game.time, hw = 6.5, zt = 25, oak = E.tones('#5a3a24');
      r.queue(x, y - 1, 0, g => {
        const P = (u, z) => [x + u, y - 1.2, z], W = (u, z) => K.W3(r, P(u, z));
        if (K.faces(r, 0, 1)) {   // the world beyond: its sky's bands, its floor's lines to the horizon, a cube turning in it
          const sky = ['#1a2a5e', '#2a4a8a', '#4a7ab8', '#8ac0e8'];
          for (let i = 0; i < 4; i++) K.quad(r, g, [P(-hw, zt - (i + 1) * 3.6), P(hw, zt - (i + 1) * 3.6), P(hw, zt - i * 3.6), P(-hw, zt - i * 3.6)], sky[i]);
          K.quad(r, g, [P(-hw, 0), P(hw, 0), P(hw, zt - 14.4), P(-hw, zt - 14.4)], '#1e2a44');
          const hz = zt - 14.4, vp = W(0, hz);
          for (let k = -4; k <= 4; k++) { const b = W(k * 1.8, 0); px.line(g, b[0], b[1], vp[0] + (b[0] - vp[0]) * .08, vp[1] + (b[1] - vp[1]) * .08, '#5ac8ff'); }
          for (let k = 1; k < 5; k++) { const zz = hz * (1 - Math.pow(k / 5, .6)), a = W(-hw, zz), b = W(hw, zz); px.line(g, a[0], a[1], b[0], b[1], '#3a8ac8'); }
          const c = W(1.5, hz + 3.2), s = r.view.scale * 1.6, a0 = t * .9, pts = [0, 1, 2, 3].map(i => [c[0] + Math.cos(a0 + i * Math.PI / 2) * s, c[1] + Math.sin(a0 + i * Math.PI / 2) * s * .5]);
          px.poly(g, pts.map(p => [p[0], p[1] - s * .8]), '#ffd36a'); px.poly(g, [pts[0], pts[1], [pts[1][0], pts[1][1] - s * .8], [pts[0][0], pts[0][1] - s * .8]], '#c89030'); px.poly(g, [pts[1], pts[2], [pts[2][0], pts[2][1] - s * .8], [pts[1][0], pts[1][1] - s * .8]], '#a87020');
        }
        for (const u of [-hw - 1, hw + 1]) K.obox(r, g, x + u, y - 1, 0, zt + 1.6, 1, 1.4, 0, oak.lt, oak.base, { grain: 4 });   // its jambs
        K.obox(r, g, x, y - 1, zt, zt + 2.6, hw + 2, 1.6, 0, oak.hi, oak.sh);                                                    // its lintel
        const sw = .95 + .06 * Math.sin(t * .8), hx0 = x - hw, ex = hx0 + Math.cos(sw) * hw * 2, ey = y - 1 + Math.sin(sw) * hw * 2;   // the door, swung open on its west hinge
        px.poly(g, [[hx0, y - 1, 0], [ex, ey, 0], [ex, ey, zt], [hx0, y - 1, zt]].map(p => K.W3(r, p)), oak.base);
        for (let k = 1; k < 4; k++) { const u = k / 4; K.line3(r, g, [hx0 + (ex - hx0) * u, y - 1 + (ey - y + 1) * u, 1], [hx0 + (ex - hx0) * u, y - 1 + (ey - y + 1) * u, zt - 1], oak.sh); }
        const kn = K.W3(r, [hx0 + (ex - hx0) * .85, y - 1 + (ey - y + 1) * .85, 11]); px.dot(g, kn[0], kn[1], '#e0b050');   // its ring
      }, { bias: .002 });
    },
    light(r, X) { L.add(X.x, X.y + 6, 6, 46, .6 + .1 * Math.sin(game.time * 1.3), { color: '#7ab8ff' }); } },
  /* the Playground: a jointed wooden mannequin on a low stand, taking a pose in turn every 2.5 s of game time (the
   * engine's rig, seeded: it draws nothing from Math.random, and is stepped in update, never in draw) */
  mannequin: { top: 32, plinth: false,
    init(st) { st.rig = new E.Humanoid({ seed: 1, size: .9, hair: 'bald', weapon: null, outfit: 'shirt', sleeves: 'none', colors: { skin: '#dcb27a', cloth: '#cfa36a', pants: '#bf935c', boot: '#8a6a44', belt: '#8a6a44', eye: '#6a4a2c' } }); },
    step(st, dt, X) { st.rig.update(dt, { x: X.x, y: X.y, z: 3, facing: Math.PI / 2, pose: QTR_POSES[Math.floor(game.time / 2.5) % QTR_POSES.length] }); },
    draw(r, X, st) {
      r.queue(X.x, X.y, 0, g => { r.box(g, X.x - 5.5, X.y - 5.5, 0, X.x + 5.5, X.y + 5.5, 3, '#6a4a2e', '#4a3220'); r.box(g, X.x - 1, X.y - 1, 3, X.x + 1, X.y + 1, 4, '#3a2a1a', '#2a1a10'); });
      r.shadow(X.x, X.y, 5, .4, undefined, 3); r.actor(X.x, X.y, 3, (g, ox, oy) => st.rig.draw(g, ox, oy, r.view), { outline: true });
    } },
  /* the Asset Lab: a shelf of the store's samples (a crate, a barrel, a pot, a chest, a jar), a crystal on the middle
   * shelf glowing and turning */
  shelf: { top: 32, plinth: false,
    draw(r, X) {
      const K = TOWN.kit, x = X.x, y = X.y, t = game.time;
      r.shape('shelf', x, y - 2, 0, { scale: .95, facing: Math.PI / 2 });
      for (const [id, u, z, sc] of [['crate', -5, 2, .45], ['barrel', 5, 2, .45], ['pot', -5, 12.5, .6], ['chest', -4, 22.5, .42], ['jar', 5, 22.5, .6]]) r.shape(id, x + u, y, z, { scale: sc });
      r.queue(x + 5, y, 13, g => K.crystal(r, g, x + 5, y, 15, 1.6, 2.6, 1.8, t * 1.2, '#8ff0e0'), { bias: .003 });
    },
    light(r, X) { L.add(X.x + 5, X.y + 1, 15, 26, .45 + .15 * Math.sin(game.time * 2.1), { color: '#8ff0e0' }); } },
  /* the Mocap Lab: a slate stage, a camera on each corner post with its red light, and on it fifteen glowing markers
   * walking in place, as a capture sees a body */
  stage: { top: 26, plinth: false,
    draw(r, X) {
      const x = X.x, y = X.y, t = game.time;
      r.queue(x, y, 0, g => {
        r.box(g, x - 10, y - 7, 0, x + 10, y + 7, 1.4, '#4a4a5a', '#2e2e3a');
        for (const [u, w] of [[-9, -6], [9, -6], [-9, 6], [9, 6]]) { r.box(g, x + u - .5, y + w - .5, 1.4, x + u + .5, y + w + .5, 17, '#7a7a88', '#5a5a68'); r.box(g, x + u - 1.2, y + w - 1.2, 17, x + u + 1.2, y + w + 1.2, 19, '#3a3a48', '#2a2a36'); }
      });
      for (const [u, w] of [[-9, -6], [9, -6], [-9, 6], [9, 6]]) r.queue(x + u, y + w, 19.5, g => { if (t * 1.5 % 1 > .7) return; const [sx, sy] = r.w(x + u, y + w, 19.5); px.glow(g, 1); px.rect(g, Math.round(sx), Math.round(sy), 1, 1, '#ff5a46'); px.glow(g, 0); }, { emissive: true });
      const ph = t * 4.4, f = Math.SQRT1_2, bob = Math.abs(Math.sin(ph)) * .8, pts = [], at = (u, v, h) => pts.push([x + (u - v) * f, y + (u + v) * f, 1.4 + h + bob]);
      at(0, 0, 24.5);
      for (const k of [-1, 1]) {
        const s0 = ph + (k > 0 ? Math.PI : 0), a = Math.sin(s0) * .5, kn = Math.max(0, Math.sin(s0 - 1.4)) * .9, b = -a * .8;
        const kx = Math.sin(a) * 6, kz = 12 - Math.cos(a) * 6, ax = kx + Math.sin(a - kn) * 6, az = Math.max(.5 - bob, kz - Math.cos(a - kn) * 6), ex = Math.sin(b) * 4.5, ez = 20.5 - Math.cos(b) * 4.5;
        at(0, k * 2, 12); at(kx, k * 2.2, kz); at(ax, k * 2.2, az); at(0, k * 3.5, 20.5); at(ex, k * 3.9, ez); at(ex + Math.sin(b + .6) * 4, k * 4, ez - Math.cos(b + .6) * 4);
      }
      for (const [X0, Y0, Z0] of pts) r.queue(X0, Y0, Z0, g => { const [sx, sy] = r.w(X0, Y0, Z0); px.glow(g, 1); px.rect(g, Math.round(sx), Math.round(sy), 1, 1, '#eaffff'); r.glowDisc(g, sx, sy, 2.2, '#7ae0ff', .25); px.glow(g, 0); }, { emissive: true });
    },
    light(r, X) { L.add(X.x, X.y, 22, 34, .4, { color: '#7ae0ff' }); } },
  /* a prototype of the list's Temporary: a scaffold of planks on its trestles, its question's sign beside it */
  scaffold: { top: 20, plinth: false,
    draw(r, X) {
      const x = X.x, y = X.y;
      r.shape('fence', x, y, 0, {});
      r.queue(x, y, 11, g => { r.box(g, x - 9, y - 2, 11, x + 9, y + 2, 12.5, '#b08a5a', '#7a5a3a'); r.box(g, x - 7, y - 2, 13.5, x + 6, y + 2, 15, '#a07a4a', '#6a4a2a'); });
      r.queue(x + 7, y + 6, 0, g => QTR_plate(r, g, x + 7, y + 6, 6, '?'), { bias: .003 });
    } },
  /* a tool the Workshop has no piece for: a bench, a crate of things on it */
  bench: { top: 16, plinth: false, draw(r, X) { r.shape('table', X.x, X.y, 0, {}); r.shape('crate', X.x + 2, X.y - 1, 9, { scale: .45 }); } },
  /* the Notice Board's face inside, before the door (56-town.js: its papers amber while a note is left to try) */
  board: { top: 30, plinth: false, init(st, X) { st.b = TOWN.kit.board(X.x, X.y); }, draw(r, X, st) { st.b.draw(r); } }
});
/** the mannequin's poses, in turn */
const QTR_POSES = ['hips', 'cheer', 'guard', 'wave', 'cast', 'kneel'];
/** the hero's swing near the great anvil strikes sparks off it, and a ring */
BUS.on('strike', e => {
  const L0 = ED.L, h = e && e.h; if (!L0 || L0.inside !== 'workshop' || !h) return;
  const A = (L0.places || []).find(X => X.look === 'anvil'); if (!A || Math.hypot(h.x - A.x, h.y - A.y) > 30) return;
  for (let i = 0; i < 10; i++) P.add({ kind: 'spark', x: A.x - 2 + (Math.random() - .5) * 4, y: A.y + (Math.random() - .5) * 3, z: 13, vx: (Math.random() - .5) * 60, vy: (Math.random() - .5) * 40, vz: 20 + Math.random() * 40, drag: 1.5, max: .5, color: Math.random() < .5 ? '#ffd36a' : '#ff9a3a', size: 1 });
  TOWN.kit.tsfx(TOWN.kit.snd.tink, A.x, A.y, { vol: .8, pitch: .8 + Math.random() * .3 });
});
/** the Perspective Lab's lens: each view [its name (its line, quarter.lens.<id>: its plate shows it in capitals), yaw, pitch (degrees), its line's id], how long it holds, how long the turn takes */
const QTR_LENS = Object.assign([[QW('lens.iso', null, 'Iso'), 45, 30, 'iso'], [QW('lens.three_quarter', null, 'Three-quarter'), 0, 55, 'three_quarter'], [QW('lens.top_down', null, 'Top-down'), 0, 86, 'top_down']], { hold: 3.2, turn: .8 });
/** the Stress test's case, how full: filling for 7 s (slow, then fast), full for 1.2 s, emptied in .8 s */
const QTR_fill = t => { const k = t % 9; return k < 7 ? (k / 7) ** 1.6 : k < 8.2 ? 1 : 1 - (k - 8.2) / .8; };
/** a small brass plate square to the screen under a point, its words in the tiny font (the town's sign style) */
function QTR_plate(r, g, x, y, z, text) {
  const tf = { align: 'center', font: 'tiny', outline: false }, tw = E.font.width(text, tf), q = r.w(x, y, z), cx = Math.round(q[0]), top = Math.round(q[1]) - 3, hw = Math.ceil(tw / 2) + 2;
  px.rect(g, cx - hw - 1, top - 1, hw * 2 + 2, 9, '#3a2410'); px.rect(g, cx - hw, top, hw * 2, 7, '#c8903e'); px.rect(g, cx - hw, top, hw * 2, 1, '#f0c870');
  E.font.text(g, text, cx, top + 1, '#3a2410', tf);
}

/* ---------- PLAY: the page as the list's own link opens it, remembered (a page's way home finds the exhibit it was
 * opened from first: TOWN.route), the hero saved before he goes ---------- */
function QTR_go(X, href) {
  if (QTR_ALONE) return;   // (a copy that stands alone has no page to open: its panel offers none)
  const lang = QTR_lang();
  E.store.set('ed:quarter:left', lang ? { key: X.key, pid: X.entry.pid, lang } : { key: X.key, pid: X.entry.pid });
  if (ED.hero && !ED.demo) saveGame();
  // the address names where he stood (#at/<key>, its ?query kept), so the browser's Back comes back to it, its panel
  // open (returns ride the address, D127); a replay never rewrites its recorded address
  if (!(E.session && E.session.replaying)) try { window.history.replaceState(window.history.state, '', location.pathname + location.search + '#at/' + X.key); } catch (e) { /* no history */ }
  TOWN.open(QTR_withLang(QTR_href(href), lang));
}
/** the address's language (?lang=, as 52in1 passes it): PLAY carries it into the page it opens, and the way home puts it
 *  back where that page's link dropped it (TOWN.route), as the hall did (D139) */
const QTR_lang = () => { try { return new URLSearchParams(location.search).get('lang') || ''; } catch (e) { return ''; } };
/** an address with lang=<l> added to its query (before its #hash), unless it has one */
function QTR_withLang(h, l) {
  if (!l || !h || /[?&]lang=/.test(h)) return h;
  const i = h.indexOf('#') < 0 ? h.length : h.indexOf('#'), q = h.slice(0, i);
  return q + (q.includes('?') ? (/[?&]$/.test(q) ? '' : '&') : '?') + 'lang=' + encodeURIComponent(l) + h.slice(i);
}

/* ---------- the exhibit panel (3.7): an exhibit's plaque in full ----------
 * A kicker (the house, the list's section), the title large, its number on the road and when it was made (and that it
 * retired, for history), its words, PLAY (primary: its page, as the list's own link opens it; none for history), its
 * links (a button each, two to a row where they fit), Back. Esc, ○, a tap outside it and the touch bar's Back close it
 * too. Held upright it fills the width; on touch every button is a finger tall (UI_finger); on a TV, held upright or on
 * touch its words are in the normal font; the keys' arrows and a pad's d-pad move one focus through its buttons, ✕
 * (Enter) presses it. Modal: the town lives on behind it, the exhibit's diorama with it (lives) */
const QTR_PANEL = { X: null, kick: null };
/** its buttons, in focus order: { label, go, primary }. A note's PLAY marks it tried first; it adds Mark tried (or
 *  untried), Copy a note and All notes (back to the inbox under it, or opened) */
function QTR_buttons(X) {
  const e = X.entry, B = [], note = X.note;
  if (!X.history && e.href && QTR_carried(e.href)) B.push({ label: CAPS(QW('button.play', null, 'Play')), go: () => { if (note) QTR_mark(e, true); QTR_go(X, e.href); }, primary: true });
  for (const l of e.links || []) if (QTR_carried(l[1])) B.push({ label: CAPS(QTR_linkLabel(e, l)), go: () => { if (note) QTR_mark(e, true); QTR_go(X, l[1]); } });
  if (note) {
    const on = QTR_tried(e);
    B.push({ label: CAPS(on ? QW('button.mark_untried', null, 'Mark untried') : QW('button.mark_tried', null, 'Mark tried')), go: () => QTR_mark(e, !on) });
    B.push({ label: CAPS(QW('button.copy', null, 'Copy a note')), go: () => QTR_copy(X) });
    B.push({ label: CAPS(QW('button.all_notes', null, 'All notes')), go: () => { UI.close('exhibit'); if (!UI.isOpen('inbox')) UI.open('inbox'); } });
  }
  B.push({ label: CAPS(QW('button.back', null, 'Back')), go: () => UI.close('exhibit') });
  return B;
}
/** its layout at width w: the fonts, every line and button in place (from the panel's corner), its height. side: the
 *  words on the left and the buttons on the right (a short screen: a phone on its side); small: the words in the tiny
 *  font (a short screen whose words would not fit in the normal one) */
function QTR_layout(X, w, side, small) {
  const touch = !!TOUCH.el && ctlDevice() === 'touch', big = !small && (UI_tv() || UI_tall() || touch), f = big ? { outline: false } : { font: 'tiny', outline: false }, lh = big ? 9 : 7;
  const tw = side ? Math.floor(w * .54) - 16 : w - 20, cx = 10 + tw / 2, kf = { font: 'tiny', outline: false }, e = X.entry, house = INSIDE[X.room] ? QTR_house(X.room) : '', S = X.section;
  const kick = E.font.wrap(CAPS(house + '  •  ' + QTR_secTitle(S)), tw, kf), name = QTR_say(e, 'title');
  const t2 = E.font.width(name, { scale: 2 }) <= tw, title = t2 ? [name] : E.font.wrap(name, tw);
  const added = () => e.added ? QW('panel.added', { date: e.added }, 'Added {date}') : '';
  const made = CAPS((X.note ? (QTR_tried(e) ? QW('panel.tried_on', { version: QTR_marks()[QTR_hash(e)] }, 'Tried on {version}') : QW('panel.untried', null, 'Not tried yet')) + (QTR_COPY.key === X.key && QTR_COPY.ok ? '  •  ' + QW('panel.copied', null, 'Copied') : '')
    : X.folded && X.host ? QW('panel.in', { host: QTR_say(X.host.entry, 'title') }, 'Beside {host}') + (e.added ? '  •  ' + added() : '')
    : (X.n ? QW('panel.number', { n: X.n }, 'No. {n}') + '  •  ' : '') + (e.hall ? QW('panel.span', { from: 'v0.113.0', to: 'v0.121.0' }, '{from} to {to}')
      : e.made ? QW('tag.made', { made: QTR_say(e, 'made') }, 'Made {made}') + (X.history ? '  •  ' + QW('panel.retired', null, 'Retired') : '') : added())));
  const words = E.font.wrap(QTR_say(e, e.question ? 'question' : 'what'), tw, f).concat(e.look ? [''].concat(E.font.wrap(QW('panel.look', { look: QTR_say(e, 'look') }, 'Look for: {look}'), tw, f)) : [])
    .concat(QTR_ALONE && !X.history && e.href ? [''].concat(E.font.wrap(QW('panel.elsewhere', null, 'Its page is in the my-3D2dge play file: open my-3D2dge on 52in1.'), tw, f)) : []), B = QTR_buttons(X), rh = touch ? Math.max(UI_finger(), 16) : UI_rowH(), gap = touch ? 5 : 3;
  let y = 7; const at = {};
  at.kick = y; y += kick.length * 7 + 3;
  at.title = y; y += t2 ? 19 : title.length * 9 + 2;
  at.made = y; y += 11;
  at.words = y; y += words.length * lh + 6;
  // the buttons: PLAY and Back across their room; the links two to a row where they fit, one too long for half a row,
  // or alone in its row, across it. Their room: under the words, or (side) down the right, clear of the touch bar's Back
  const bx0 = side ? 10 + tw + 12 : 10, bw0 = side ? w - bx0 - 10 : tw, cols = bw0 >= 180 ? 2 : 1, cw = Math.floor((bw0 - (cols - 1) * 6) / cols);
  let by = side ? (TOUCH.el ? Math.max(8, Math.ceil(UI.frame.barB) - 2) : 8) : y, c = 0; const pos = [];
  B.forEach((b, i) => {
    const wide = cols === 1 || b.primary || i === B.length - 1 || E.font.width(b.label) > cw - 8, nx = B[i + 1];
    const alone = !wide && c === 0 && (!nx || nx.primary || i + 1 === B.length - 1 || E.font.width(nx.label) > cw - 8);
    if (wide || alone) { if (c) { by += rh + gap; c = 0; } pos.push([bx0, by, bw0]); by += rh + gap; return; }
    pos.push([bx0 + c * (cw + 6), by, cw]); if (++c === cols) { c = 0; by += rh + gap; }
  });
  if (c) by += rh + gap;
  return { f, lh, kick, title, t2, made, words, B, rh, pos, at, cx, tw, h: (side ? Math.max(y, by) : by) + 4 };
}
/** the panel's width and layout on a W x H screen: held upright it fills the width; where its one column is taller than
 *  the screen, the words beside the buttons on a wide one (a phone on its side), then the words in the tiny font, the
 *  layout that fits (or, fitting none, the shortest) */
function QTR_fit(W, H) {
  const X = QTR_PANEL.X; if (!X) return null;
  const w1 = UI_tall() ? W - 8 : Math.min(W - 8, UI_tv() ? 340 : 290), w2 = Math.min(W - 8, 520), tries = [[w1, false, false]];
  if (W >= 400) tries.push([w2, true, false], [w2, true, true]); else tries.push([w1, false, true]);
  let best = null;
  for (const [w, side, small] of tries) { const L = QTR_layout(X, w, side, small); if (L.h <= H - 8) return { w, L }; if (!best || L.h < best.L.h) best = { w, L }; }
  return best;
}
queueMicrotask(() => UI.def('exhibit', { title: null,
  w: (W, H) => { const F = QTR_fit(W, H); return F ? F.w : 200; },
  h: (W, H) => { const F = QTR_fit(W, H); return F ? Math.min(H - 8, F.L.h) : 60; },
  open(d) { QTR_PANEL.X = d && d.X || null; },
  close() { QTR_PANEL.X = null; },
  draw(g, x, y, w, h) {
    const X = QTR_PANEL.X, F = X && QTR_fit(game.W, game.H); if (!F) return;
    hot(0, 0, game.W, game.H, { click: () => UI.close('exhibit') });   // a tap outside it closes it
    hot(x, y, w, h, { click: () => {} });                               // (inside it, on no button: nothing)
    const Y = F.L, e = X.entry, cx = x + Y.cx;
    Y.kick.forEach((l, i) => E.font.text(g, l, cx, y + Y.at.kick + i * 7, '#9a90b8', { align: 'center', font: 'tiny', outline: false }));
    px.rect(g, x + 10, y + Y.at.title - 2, Y.tw, 1, '#3a3050');
    if (Y.t2) E.font.text(g, Y.title[0], cx, y + Y.at.title + 1, GOLD, { align: 'center', scale: 2, outline: false, shadow: '#05040a' });
    else Y.title.forEach((l, i) => E.font.text(g, l, cx, y + Y.at.title + i * 9, GOLD, { align: 'center', outline: false, shadow: '#05040a' }));
    E.font.text(g, Y.made, cx, y + Y.at.made, '#c8a070', { align: 'center', font: 'tiny', outline: false });
    Y.words.forEach((l, i) => E.font.text(g, l, x + 10, y + Y.at.words + i * Y.lh, '#e8e0f8', Y.f));
    Y.B.forEach((b, i) => { const [bx, by, bw] = Y.pos[i]; if (by + Y.rh > h - 2) return; const over = button(g, x + bx, y + by, bw, Y.rh, b.label, b.go, { focus: UI.keyNav && UI.focus === i, color: b.primary ? '#6a4418' : undefined, active: b.primary }); if (over && !UI.keyNav) UI.focus = i; });
  },
  update() {
    const X = QTR_PANEL.X; if (!X) return; const B = QTR_buttons(X), n = B.length, inp = UI_in();
    if (inp.repeat('menuLeft') || inp.repeat('menuRight')) { UI.focus = (UI.focus + (inp.repeat('menuLeft') ? n - 1 : 1)) % n; UI.keyNav = true; sfx('select', { vol: .4 }); }
    menuKeys(n, i => B[i].go());
  } }));

/* ---------- Wren, the curator (D138): Ilsa's apprentice, on Emberhold's step machine, walks the road from piece to piece
 * (her tour: a place beside each, facing it), turns to greet the hero as the town's people do, and on Talk tells the
 * road's story, a piece a talk, in its order, from the plaques' words; a lantern lights her way ---------- */
/** the piece's place on the road as she says it: her lines quarter.wren.nth_<n>; past five, quarter.wren.nth */
const QTR_nth = n => n === 1 ? QW('wren.nth_1', null, 'The first') : n === 2 ? QW('wren.nth_2', null, 'The second') : n === 3 ? QW('wren.nth_3', null, 'The third')
  : n === 4 ? QW('wren.nth_4', null, 'The fourth') : n === 5 ? QW('wren.nth_5', null, 'The fifth') : QW('wren.nth', { n }, 'Number {n}');
/** her tour of a room's places: beside each (on its open side, a pace back), facing it; then her rest by the ledger */
function QTR_tour(places) {
  const T = places.filter(X => X.n || X.history).sort((a, b) => (a.n || 99) - (b.n || 99)).map(X => {
    const east = X.x > 128, at = [X.x + (east ? -16 : 16), X.y + 15];   // (beside it on the side away from the wall, a pace back)
    return { X, at, face: Math.atan2(X.y - at[1], X.x - at[0]) };
  });
  T.push({ X: null, at: [130, 88], face: Math.atan2(96 - 88, 88 - 130) });   // beside the ledger, facing the door
  return T;
}
const QTR_stop = n => { const T = n.tour; return T && T.length ? T[(n.ti || 0) % T.length] : { at: [n.x, n.y], face: Math.PI / 2 }; };
/** what a talk with her says: the next piece's line (its number, its title, when it was made, its words); her greeting first */
function QTR_story(n) {
  const T = (n.tour || []).filter(s => s.X); if (!T.length) return [QW('wren.empty', null, 'The road\'s pieces are on their way. Come back soon!')];
  const X = T[(n.told || 0) % T.length].X, e = X.entry, v = { nth: QTR_nth(X.n), title: QTR_say(e, 'title'), made: QTR_say(e, 'made'), what: QTR_say(e, 'what') }; n.told = (n.told || 0) + 1;
  const line = e.hall ? QW('wren.last', v, 'And the last: {title}. {what}') : e.made ? QW('wren.piece', v, '{nth}: {title}, made {made}. {what}') : QW('wren.piece_undated', v, '{nth}: {title}. {what}');
  if (!n.metWren) { n.metWren = true; return [QW('wren.intro', null, 'I\'m Wren, Ilsa\'s apprentice. I keep the road\'s story here: every piece that led to Emberdeep, in the order it was made. Ask me again and I\'ll tell you the next.'), line]; }
  return [line];
}
TOWN.kit.npc('wren', {
  name: CAPS(QW('wren.name', null, 'Wren')), title: QW('wren.title', null, 'Curator'), at: [130, 88], facing: Math.PI * .9, talkR: 30, voice: 1.15, greetPose: null,
  rig: { size: .9, weapon: null, outfit: 'coat', sleeves: 'long', hair: 'ponytail', face: { eyes: 'big', bangs: .5 },
    colors: { skin: '#f0c8a0', hair: '#a0502a', cloth: '#2e5a4e', trim: '#e0b850', pants: '#3a3446', boot: '#4a3024', belt: '#e0b850', eye: '#2a2030', iris: '#3a7a5a' } },
  items: () => [{ kind: 'lantern', hand: 'L', color: '#ffcf6a' }],
  hi: [QW('wren.hi_1', null, 'Welcome to the Hall of the Road!'), QW('wren.hi_2', null, 'Mind the carpet: it is the road.'), QW('wren.hi_3', null, 'Every piece here led to Emberdeep.')],
  story: n => QTR_story(n),
  talk: [null, 'hips', null, 'cast'],
  steps: [
    { d: .1, go: n => QTR_stop(n).at, sp: 20 },                                                   // on to the next piece
    { d: 5, face: n => QTR_stop(n).face, turn: 4, rig: () => ({ expr: 'smile' }),                // she presents it: her open hand toward it
      ik: (n, u) => QTR_stop(n).X && u > .15 && u < .75 ? { R: [5.4, 2.8, 1.2 + Math.sin(u * 9) * .3, 'sh'] } : null },
    { d: 1.2, exit: n => { n.ti = (n.ti || 0) + 1; } }                                             // a breath, and on
  ] });

/* ---------- the annex (D123's rule): past the museum's five slots, the rest of the road stands in a room of its own
 * through an arch at the west end of the museum's north wall, two to a column, snaking, numbered on ---------- */
/** the arch: the opening's dark, a stone surround with a keystone, its lamp and a plate over it; walking north
 *  through it (or USE: Enter) leads into the annex; back from it he stands just inside, facing the room */
function QTR_arch(L0, add, A, o) {
  const K = TOWN.kit, U = K.U, x = A.x, y0 = U;   // (the opening: cell (1, 0); its mouth on the room's side at y 16)
  if (o && o.arrive === 'arch') L0.start = { x, y: y0 + 10, facing: Math.PI / 2 };
  L0.uses.push({ x, y: y0 + 2, r: 12, label: '{key:interact} ' + QW('use.enter_annex', null, 'Enter the annex'), verb: QW('verb.enter', null, 'Enter'), use: h => QTR_through(L0, h) });
  add({ kind: 'arch', x, y: y0 - 1, r: 0, keep: true,
    update() {
      for (const h of ED.heroes) {   // (any hero walking through takes the party)
        if (L0.leaving || ED.L !== L0) return;
        if (!h.alive || Math.abs(h.x - x) > 7 || h.y > y0 + 8) continue;
        const inp = heroInput(h), mv = inp.move(), md = inp.worldMove || game.view.screenDirToGround(mv[0], mv[1]), ml = Math.hypot(md[0], md[1]);
        if (h.y < y0 - 2 || (ml > .3 && md[1] / ml < -.35)) QTR_through(L0, h);
      }
    },
    draw(r) {
      if (!r.visible(x, y0, 0, 60, 120, 60)) return;
      r.queue(x, y0 - 1, 0, g => {
        const P = (u, z) => [x + u, y0 - 1, z], st = E.tones('#a69a8a');
        K.quad(r, g, [P(-8, 0), P(8, 0), P(8, 30), P(-8, 30)], '#120e1c');   // the dark of the room beyond
        for (const s of [-1, 1]) K.obox(r, g, x + s * 7.6, y0 - .5, 0, 30, .9, 1.2, 0, st.lt, st.base);   // its jambs
        const arc = []; for (let i = 0; i <= 8; i++) { const a = Math.PI * i / 8; arc.push(K.W3(r, P(Math.cos(a) * 8.4, 30 + Math.sin(a) * 6))); }
        for (let i = 0; i + 1 < arc.length; i++) px.line(g, arc[i][0], arc[i][1], arc[i + 1][0], arc[i + 1][1], st.lt, Math.max(1, Math.round(r.view.scale)));
        const kq = K.W3(r, P(0, 36.6)); px.rect(g, Math.round(kq[0]) - 1, Math.round(kq[1]) - 1, 3, 3, st.hi);   // the keystone
        QTR_plate(r, g, x, y0, 26, CAPS(QW('sign.annex', null, 'Annex')));
      }, { bias: .004 });
      L.add(x, y0 - 4, 10, 26, .35, { color: '#ffb060' });
    } });
}
/** into the annex (once: the fade freezes the room) */
function QTR_through(L0, h) { const K = TOWN.kit; if (!L0 || L0.leaving) return; L0.leaving = true; if (h) K.tsfx(K.snd.creak, h.x, h.y); goTown({ inside: 'annex' }); }
{
  const h = 7, BOARDS = { c: ['#4a2e1e', '#553424', '#3f2718'].map(E.hex), line: E.hex('#22130c'), nail: E.hex('#a89078'), grain: E.hex('#5e3c28') };
  INSIDE.annex = { name: QTR_house('museum'), where: QW('where.museum', null, 'the Hall of the Road'), hidden: true, w: 8, h, door: 1, ambient: .16, leave: QW('use.leave_annex', null, 'Leave the annex'),
    plan: () => { const M = QTR_museum(); return { w: Math.max(5, M.annexW), main: M.annex }; },
    wall: (w, hh) => QTR_wall({ w, h: hh, type: { h: 44, face: 'stone', roof: 'slab', top: '#4a4250', side: '#a69a8a', line: '#5c5246', course: 8 }, wain: '#4a2e20', wainH: 11, rail: '#6a4630', cornice: '#8a7e70', outer: '#5e5650',
      wins: { n: Array.from({ length: Math.max(0, Math.floor((w - 3) / 3)) }, (_, i) => 3 + i * 3), w: [3], e: [3] }, window: (f, u) => QTR_window(f, u, 17, 4.2, 13, { arched: true, frame: '#6a6070', sill: '#c8bcae' }) }),
    floor: (x, y) => QTR_planks(x, y, BOARDS, 11),
    out: () => ({ inside: 'museum', arrive: 'arch' }),
    furnish(L0, add, K, plan) {
      QTR_exhibits(L0, add, plan.main);
      for (let c = 0; c * QTR_ANNEX.dx + QTR_ANNEX.x0 + 24 < (plan.w - 1) * K.U; c++) add(K.lanternThing(QTR_ANNEX.x0 + 24 + c * QTR_ANNEX.dx, 16, 30, 's', '#ffc060'));
      add(K.lanternThing(16, 56, 30, 'e', '#ffc060'));
    } };
}

/* =============================================================================
 * THE WORKSHOP'S STATIONS (M3; git show c90d6af:docs/HANDOFF-MUSEUM.md 3.5): the labs, chosen by the page each entry's
 * play-file route opens (its pid, the same in every copy): the first 2D kit (the shooter, ?play=shooter) the great anvil
 * and its hearth, the first 3D kit (?play=3d-action) a door ajar on a 3D world's light; the Tools (keep) the Playground
 * (Emberdeep's, #playground) the mannequin posing on its stand, the Asset Lab's shelf of samples and the Mocap Lab's
 * capture stage; a prototype (temporary) a scaffold with its question. Every other kit is folded into its own kind's
 * station (D133; the 3D shooter at the door): no place of its own, its panel at its host's by address only
 * (#at/kits/<slug>). The Notice Board stands before the door: USE (Read) opens the inbox, the
 * notes to check in pages, each a panel whose PLAY marks it tried (the hall's marks, kept under its key: D129), Copy a
 * note (its title, the build, its route), its box where the clipboard refuses
 * ============================================================================= */
/** the Workshop's slots (world units), every station facing south: the back row along the north wall, the mannequin,
 *  the great anvil (under the tool rack), the door ajar, the Asset Lab's shelf; before the door the Notice Board; the
 *  Mocap Lab's stage on the east; a prototype's scaffold on the west (then the scaffolds take what spare slots remain) */
const QTR_WS = { mannequin: [28, 30], great: [56, 30], door3d: [88, 30], shelf: [116, 30], board: [72, 58], stage: [114, 64], spare: [[30, 64]] };
/** the Workshop's layout from the list: its places (stations and the Board), its notes (each standing at the Board, for
 *  #at/check/<slug>) and its folded kits (each at its host's), and where the rest went */
function QTR_workshop() {
  const S = id => QTR_section(id), ents = id => S(id) ? S(id).entries : [], places = [], notes = [], folded = [], spare = QTR_WS.spare.slice();
  const st = (e, look, at, sec) => { const X = QTR_place(e, 'workshop', 0, at[0], at[1], S(sec)); X.look = look; X.station = true; places.push(X); return X; };
  const kits = ents('kits'), is3d = e => /^3d-/.test(e.pid || ''), great = kits.find(e => !is3d(e)) || null, far = kits.find(is3d) || null;
  const G = great && st(great, 'anvil', QTR_WS.great, 'kits'), F = far && st(far, 'door3d', QTR_WS.door3d, 'kits');
  for (const e of ents('keep')) { const look = e.pid === 'asset-lab' ? 'shelf' : e.pid === 'mocap-lab' ? 'stage' : /#playground\b/.test(e.route || '') ? 'mannequin' : null, at = look === 'shelf' ? QTR_WS.shelf : look === 'stage' ? QTR_WS.stage : look === 'mannequin' ? QTR_WS.mannequin : spare.shift(); if (at) st(e, look || 'bench', at, 'keep'); else folded.push([e, 'keep', null]); }
  for (const e of ents('temporary')) { const at = spare.shift(); if (at) st(e, 'scaffold', at, 'temporary'); else folded.push([e, 'temporary', null]); }
  for (const e of kits) if (e !== great && e !== far) folded.push([e, 'kits', is3d(e) ? F : G]);
  const B = QTR_place({ key: 'workshop/board', slug: 'board', pid: null, title: QW('board.title', null, 'The Notice Board'), what: '', links: [] }, 'workshop', 0, QTR_WS.board[0], QTR_WS.board[1], S('check'));
  B.board = true; B.look = 'board'; B.station = true; places.push(B);
  for (const e of ents('check')) notes.push(Object.assign(QTR_place(e, 'workshop', 0, B.x, B.y, S('check')), { note: true, at: B }));
  const fold = folded.map(([e, sec, host]) => { const H = host || B, X = QTR_place(e, 'workshop', 0, H.x, H.y, S(sec)); return Object.assign(X, { folded: true, host: host, vx: H.vx, vy: H.vy, face: H.face }); });
  return { places, notes, folded: fold };
}

/* ---------- the notes' tried marks (the hall's, D129: front:tried holds, for each note tried, an FNV-1a hash of its
 * words and route with the version it was tried on; a reworded note comes back untried, an unchanged one stays tried
 * across versions, and marks set in the hall carry over) ---------- */
const QTR_fnv = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return (h >>> 0).toString(16).padStart(8, '0'); };
const QTR_hash = e => QTR_fnv([e.title, e.what, e.look || '', e.route].join('\n'));
/** the marks as kept (an object of hash: version; anything else is none) */
const QTR_marks = () => { const m = E.store.get('front:tried', {}); return m && typeof m === 'object' && !Array.isArray(m) ? m : {}; };
const QTR_tried = e => typeof QTR_marks()[QTR_hash(e)] === 'string';
/** mark a note tried on this version, or untried (with storage blocked a mark lasts the visit: the engine's store) */
function QTR_mark(e, on) { const m = Object.assign({}, QTR_marks()), h = QTR_hash(e); if (on) m[h] = E.version; else delete m[h]; E.store.set('front:tried', m); }
/** how many notes are left to try (the Notice Board glows amber while any is: 56-town.js) */
TOWN.notesLeft = () => { const S = QTR_section('check'); return S ? S.entries.filter(e => !QTR_tried(e)).length : 0; };

/* ---------- Copy a note: its title, the build (E.diagnose's short line) and its route, to the clipboard; where the
 * clipboard refuses (a frame without clipboard-write, no navigator.clipboard), and in a recorded or replayed session
 * whatever it would answer (its answer is no part of the record), a box with the text selected to copy by hand ---------- */
const QTR_COPY = { key: null, ok: null, text: '' };
function QTR_copy(X) {
  const e = X.entry, text = [e.title, E.diagnose(game).short, e.route].join(' · ');
  Object.assign(QTR_COPY, { key: X.key, ok: null, text });
  const done = ok => { if (QTR_COPY.key !== X.key || QTR_COPY.text !== text) return; QTR_COPY.ok = ok; if (ok) notify(CAPS(QW('copy.done', null, 'Note copied')), '#8affb0', 2); else UI.open('copybox', { X, text }); };
  let p = null; const S0 = E.session;
  if (!(S0 && (S0.recording || S0.replaying))) try { const c = navigator.clipboard; p = c && typeof c.writeText === 'function' ? c.writeText(text) : null; } catch (err) { p = null; }
  if (p && typeof p.then === 'function') p.then(() => done(true), () => done(false)); else done(false);
}
/** the box: Emberdeep's own window (a dialog, as Settings is), the note's title, what to do, the text selected, Back */
const QTR_BOX = { el: null, ta: null };
queueMicrotask(() => UI.def('copybox', { dom: true, captureKeys: true,
  open(d) {
    let el = QTR_BOX.el;
    if (!el) {
      el = QTR_BOX.el = document.createElement('dialog'); el.className = 'ed-dialog'; el.id = 'ed-copy';
      el.innerHTML = '<header><h2></h2></header><p></p><textarea readonly rows="4" spellcheck="false" style="width:100%;box-sizing:border-box;font:14px/1.5 monospace;background:#0004;color:#eee5ff;border:1px solid #6a5a88;border-radius:6px;padding:8px"></textarea><p><button type="button"></button></p>';
      QTR_BOX.ta = el.querySelector('textarea');
      el.querySelector('button').addEventListener('click', () => UI.close('copybox'));
      el.addEventListener('cancel', e => { e.preventDefault(); UI.close('copybox'); });
      document.body.appendChild(el);
    }
    el.querySelector('h2').textContent = QW('copy.title', null, 'Copy a note');
    el.querySelector('header + p').textContent = QW('copy.help', null, 'This page can\'t reach the clipboard here. The note is selected below: copy it with Ctrl+C or ⌘C (on a phone, hold it and choose Copy).');
    el.querySelector('button').textContent = QW('button.back', null, 'Back');
    QTR_BOX.ta.value = d.text; if (!el.open) el.showModal();
    QTR_BOX.ta.focus({ preventScroll: true }); QTR_BOX.ta.setSelectionRange(0, d.text.length);
  },
  close() { if (QTR_BOX.el && QTR_BOX.el.open) QTR_BOX.el.close(); },
  update() { const inp = UI_in(); if (inp.pressed('cancel')) { inp.consumeAll(); UI.close('copybox'); } } }));

/* ---------- the inbox (the Board's panel): the notes to check in the list's order, as many to a page as fit, the
 * untried bright and first focused, a tried one dimmed with its tick; a row opens its note's panel over it; the pages
 * turn by their buttons, the arrows left and right, L1 R1 and a flick ---------- */
const QTR_INBOX = { page: 0 };
/** the inbox's layout: its rows' height and how many a page, its pages */
function QTR_inboxLay(w, h) {
  const touch = !!TOUCH.el && ctlDevice() === 'touch', rh = touch ? Math.max(UI_finger(), 16) : UI_rowH(), gap = touch ? 4 : 2, top = 38, foot = rh + 12;
  const per = Math.max(1, Math.floor((h - top - foot) / (rh + gap))), n = (QTR_workshop().notes || []).length, pages = Math.max(1, Math.ceil(n / per));
  return { rh, gap, top, per, pages, n };
}
queueMicrotask(() => UI.def('inbox', { title: CAPS(QW('inbox.title', null, 'Notices')),
  w: W => UI_tall() ? W - 8 : Math.min(W - 8, UI_tv() ? 400 : 320),
  h: (W, H) => Math.min(H - 8, UI_tall() ? Math.round(H * .8) : 300),
  open() { const N = QTR_workshop().notes, i = N.findIndex(X => !QTR_tried(X.entry)); QTR_INBOX.page = 0; QTR_INBOX.first = Math.max(0, i); },
  draw(g, x, y, w, h) {
    const N = QTR_workshop().notes, Y = QTR_inboxLay(w, h), left = N.filter(X => !QTR_tried(X.entry)).length;
    if (QTR_INBOX.first !== undefined) { QTR_INBOX.page = Math.floor(QTR_INBOX.first / Y.per); UI.focus = QTR_INBOX.first % Y.per; QTR_INBOX.first = undefined; }
    QTR_INBOX.page = clamp(QTR_INBOX.page, 0, Y.pages - 1);
    const sf = UI_tf({ align: 'center', outline: false });
    E.font.text(g, CAPS((left ? QW('inbox.left', { count: left }, '{count} left to try') : QW('inbox.all_tried', null, 'All tried')) + (Y.pages > 1 ? '  •  ' + QW('inbox.page', { page: QTR_INBOX.page + 1, pages: Y.pages }, 'Page {page} of {pages}') : '')), x + w / 2, y + 20, left ? '#ffd27a' : '#8affb0', sf);
    const rows = N.slice(QTR_INBOX.page * Y.per, QTR_INBOX.page * Y.per + Y.per);
    rows.forEach((X, i) => {
      const on = QTR_tried(X.entry), label = (on ? '✓ ' : '') + QTR_say(X.entry, 'title'), fit = E.font.width(label) <= w - 34 ? label : E.font.wrap(label, w - 40)[0] + '…';
      if (button(g, x + 12, y + Y.top + i * (Y.rh + Y.gap), w - 24, Y.rh, fit, () => UI.open('exhibit', { X }), { focus: UI.keyNav && UI.focus === i, color: on ? '#2a2638' : '#3a3058' }) && !UI.keyNav) UI.focus = i;
    });
    const by = y + h - Y.rh - 8, bw = Math.floor((w - 24 - 12) / 3), items = [['‹ ' + CAPS(QW('inbox.prev', null, 'Prev')), -1], [CAPS(QW('button.back', null, 'Back')), 0], [CAPS(QW('inbox.next', null, 'Next')) + ' ›', 1]];
    items.forEach(([l, d], k) => { const off = d && (QTR_INBOX.page + d < 0 || QTR_INBOX.page + d >= Y.pages); button(g, x + 12 + k * (bw + 6), by, bw, Y.rh, l, () => { if (!d) UI.close('inbox'); else QTR_turn(d); }, { disabled: off, focus: UI.keyNav && UI.focus === rows.length + k }); });
  },
  update() {
    const inp = UI_in(), N = QTR_workshop().notes, W = game.W, H = game.H, P0 = UI.panels.inbox, Y = QTR_inboxLay(P0.w(W, H), P0.h(W, H));
    const rows = N.slice(QTR_INBOX.page * Y.per, QTR_INBOX.page * Y.per + Y.per), n = rows.length + 3;
    if (inp.repeat('menuLeft')) QTR_turn(-1); if (inp.repeat('menuRight')) QTR_turn(1);
    const pg = pageStep(); if (pg) QTR_turn(pg);
    menuKeys(n, i => { if (i < rows.length) UI.open('exhibit', { X: rows[i] }); else if (i === rows.length) QTR_turn(-1); else if (i === rows.length + 1) UI.close('inbox'); else QTR_turn(1); });
  },
  flicks(dir) { const d = dir === 'left' ? 1 : dir === 'right' ? -1 : 0, Y = QTR_inboxLay(200, 200); if (!d || QTR_INBOX.page + d < 0 || QTR_INBOX.page + d >= Y.pages) return false; QTR_turn(d); return true; } }));
/** turn the inbox's page (kept within its pages; the focus on its first row) */
function QTR_turn(d) {
  const P0 = UI.panels.inbox, Y = QTR_inboxLay(P0.w(game.W, game.H), P0.h(game.W, game.H)), p = clamp(QTR_INBOX.page + d, 0, Y.pages - 1);
  if (p !== QTR_INBOX.page) { QTR_INBOX.page = p; UI.focus = 0; sfx('select', { vol: .5 }); }
}

/* ---------- the routes (99-start.js): where an address of the quarter leads ----------
 * #quarter: Emberhold, in the archway's mouth facing up the lane; #check: the Workshop, before the Notice Board, its inbox
 * open; #at/<key>: the room of the place with that key (a note's: the Board; a folded kit's: its host), he before it
 * facing it, its panel open; #<page id> (a carried page's way home, the play file's ?#<id>): before its exhibit or
 * station, nothing open (the one whose PLAY opened that page first, then the station whose own page it is, the shooter's
 * great anvil before a note of its page, then any: a folded kit's, at its host's). null: none of these */
TOWN.route = link => {
  if (link === 'quarter') return { arrive: 'quarter' };
  if (link === 'check') return { inside: 'workshop', at: 'workshop/board', open: true };
  const all = QTR_places(), at = /^at\/(.+)$/.exec(link);
  if (at) { const X = all.find(p => p.key === at[1]); return X ? { inside: X.room, at: X.key, open: true } : null; }
  const left = E.store.get('ed:quarter:left', null), mine = left && left.pid === link ? all.find(p => p.key === left.key) : null;
  const X = mine || all.find(p => !p.note && !p.folded && p.entry.pid === link) || all.find(p => p.entry.pid === link);
  // back from the page PLAY opened, by a link that dropped the language PLAY carried in: the address gets it back, so
  // the next PLAY carries it on (a replay never rewrites its recorded address)
  if (X && mine && left.lang && !QTR_lang() && !(E.session && E.session.replaying)) {
    try { window.history.replaceState(window.history.state, '', QTR_withLang(location.pathname + location.search + location.hash, left.lang)); } catch (e) { /* no history */ }
  }
  return X ? { inside: X.room, at: X.key } : null;
};
/** for tests and tools (window.__ed.TOWN.quarter): the open panel, an exhibit's buttons, the places and the museum's plan */
TOWN.quarter = { panel: QTR_PANEL, buttons: X => QTR_buttons(X).map(b => b.label), places: QTR_places, museum: QTR_museum, workshop: QTR_workshop, fill: QTR_fill, lens: QTR_LENS, href: QTR_href, withLang: QTR_withLang, fit: QTR_fit,
  hash: QTR_hash, tried: QTR_tried, mark: QTR_mark, inbox: QTR_INBOX, copy: QTR_COPY };
