/* =============================================================================
 * GATES, AND HOW THEY OPEN (docs/HANDOFF-HANDS.md, B3; DESIGN.md, Hands: rooms and gates)
 * What stands between a hall and a room made by hand (48c-room-book.js), and what hands, weights and the depth's own element do to it. Any part may use all of it.
 *
 * 1. A GRATE (the thing GAT_gate) in a doorway one to three cells wide, two jambs and a beam over it, where it goes up. Shut, nobody walks or rolls through and everybody sees, shoots and is heard through: its cells are floor that is
 *    blocked. It has a weight: let go it falls, and who is under it as it lands is crushed (TUNE.gateHit), to the name of whose doing it is (t.by).
 *      GAT_gate(L0, cells, side, o) -> t      cells: [[cx, cy], ...], side: 'N', 'W', 'S' or 'E', the side of it its room lies on. o: up (it stands open), fast (nobody heaves it: something else has it)
 *      GAT_opens(t, by)  GAT_drops(t, by)     it goes up and stays; it comes down. Asked for as often as one likes
 *      GAT_shut(t)                            does it bar the way now, by the iron or by t.barsBy() (the oak doors of 48e-heavy-doors.js)
 *    HEAVED (its use, offered in a fight too: it is a way out). A tap: both hands under its lowest bar, up over his head, and he is through under it as it comes down again behind him: .9 s, and whoever is at
 *    his heels is under it. Held, he stands and bears it for whoever comes with him, till his knees give (GAT.hold), and goes last. A roll or a blow that shoves him lets it fall. From either side. No monster can.
 *    One that keeps somebody in (t.stays, read from the captive on every copy) he bears till they are out under it (t.borne(h) as he has it up, t.waits(): are they still on their way), and steps back from it; t.line, t.verb: its own words.
 *    E hammered does what one press does, at a gate and at a lever: he is through, and not straight back again (GAT_ran).
 *
 * 2. WHAT WORKS ONE FROM ELSEWHERE. Each says where: a groove in the floor runs from it to its gate, and light runs along that as it works (GAT_groove).
 *      GAT_lever(L0, x, y, a, { does(h, on, t), back, may(h, t), to, text })     thrown by a tap, or by any blow, bolt or body that reaches it (no blow does through rock). back: it can be thrown back; to: [x, y], where its groove runs; shines: a spark on its knob while it waits
 *      GAT_plate(L0, x, y, gate)     a slab that sinks under a weight: a hero, a foe, somebody slain, a keg. As long as one lies on it its gate is up, and what is laid there stays there
 *      GAT_windlass(L0, x, y, a, { text, verb, secs, step(dt, k, t), done(h, t), what })     held, hand over hand; let go it runs back. k: how far it is wound; step: each step, on every copy; what: the word BUS 'opened' has for what it opens
 *
 * 3. A SEALED DOOR (GAT_seal(q, mech), what shuts a room of 48-rooms.js in place of the cracked wall). A slab in the wall, the sign of the depth's element cut into it and three stones over that. It gives to nothing but
 *    what the element is about, done near it: each deed sends a spark to the door, and a stone of it burns; with the last the slab goes down into the floor. So the treasure teaches the trick.
 *      def('deeds', mech, { need (3), line, near (260), may, brings, start, step, hit })
 *        need: how many;  line: what it says to who stands at it;  near: how far off a deed still counts;  may(L0, x, y): could it be done at all from a door there (it stands nowhere else);  brings(L0, t): what is set down beside it (a crystal by one that is frozen shut; a fire by one that is spun shut, where the depth has none to give)
 *        start(L0, t): its listeners (told again when he comes back through the portal);  step(t, dt, L0): looks each step;  hit(t, hit): a blow on the door itself, true where it was one it wants
 *        GAT_feeds(t, from, n = 1, h): a deed, done at `from`; GAT_shows(t, n): so many of its stones burn now, by how things stand (a streak, a charge), and go out again. A new element wants a row
 *
 * On the wire a gate is whether it is to be up and whether it bars, a lever which way it lies, a plate whether it is down, a door how many stones burn: each copy moves the iron by itself. The bots neither need nor touch any of it, but in a show, and none is kept in by a gate (48c-room-book.js, RMB_lets). Nothing on the
 * way to the waystone ever stands behind one. window.__edGates is the tests' handle. Private names start with GAT_. Its words are lines (48d-gates.lines.json: gate.*).
 * ============================================================================= */
REG.deeds = {};   // (this part's registry: def('deeds', ...))
/** top: how far up it goes; rise, fall: how fast (u/s, u/s2); man: from how far up on who goes under it is through; lift: how long it takes him to have it over his head, through: to be out on the other side (s); hold: how long he bears it; stand, under, out:
 *  how far before its line he takes hold, stands under it, and comes out behind it; deep: how far back from the hall's side of its cells it hangs; quick: how much faster it goes up by itself than by its weight's worth */
const GAT = { top: 25, rise: 44, fall: 620, man: 14, lift: .58, through: .3, hold: 7, stand: 5.5, under: 1.2, out: 16.5, deep: 4.5 };
/** the way out of the room, from its gate to the hall, by the side of the gate the room lies on */
const GAT_OUT = { N: [0, 1], W: [1, 0], S: [0, -1], E: [-1, 0] };
/** the engine's own path of a gate in two hands (section 34, bear): how high its lowest edge is, by the word's number (0 he stoops, .12 he has it, .45 at his chest, 1 over his head) */
const GAT_LIFT = [[.12, 0], [.2, 1.8], [.245, 3.9], [.29, 6.9], [.34, 9.8], [.39, 11.6], [.45, 12.5], [.51, 13.2], [.58, 14.2], [.66, 15.1], [.735, 17.8], [.81, 21.5], [.89, 23.7], [1, 24.2]];
/** and how far he has come from under it, by the same (1 to 2) */
const GAT_GOES = [[1, 0], [1.17, 1.3], [1.33, 5], [1.5, 10.9], [1.67, 15.2], [1.83, 16.9], [2, 17]];
/** or, stepping back from it, how far back */
const GAT_BACK = [[1, 0], [1.17, 1], [1.33, 4], [1.5, 7.6], [1.67, 10], [2, 10.5]];
const GAT_along_ = (T, v) => { if (v <= T[0][0]) return T[0][1]; for (let i = 1; i < T.length; i++) if (v <= T[i][0]) { const [a, x] = T[i - 1], [b, y] = T[i]; return lerp(x, y, (v - a) / (b - a)); } return T[T.length - 1][1]; };
/** how high a gate is held by whoever is at it, by how far he has come with it (k: 0 to 1, the word's 0 to 2): over his head till he goes through, and out of his hands from then on */
const GAT_held = k => (k * 2 <= 1 ? GAT_along_(GAT_LIFT, k * 2) : k * 2 < 1.34 ? 24.2 - 2.4 * clamp((k * 2 - 1.08) / .26, 0, 1) : -1);

/* ---------- its look ----------
 * Shapes of the engine's kind (docs/ASSETS.md), written facing south. w: how wide the doorway is; u: how far up its grate is: it goes up into the beam, and what is over that is not drawn. Jambs, beam and grate are one shape: in
 * a steep view a shape is taller than its place in the world, and a beam set down by itself would not lie on its posts */
E.addAssets({ set: 'gat', format: 1, shapes: {
  jamb: { mats: { a: '#6a6280 speck amount=.1', b: '#4a4460 speck amount=.1' }, parts: [['box', 'b', [0, 0, 0], [6.4, 8, 3.4]], ['box', 'a', [0, 0, 3.4], [4.6, 6.2, 23]], ['box', 'b', [0, 0, 26.4], [6.2, 7.6, 3.8]]] },
  gate: { params: { w: 32, u: 0 }, mats: { a: '#6a6280 speck amount=.1', b: '#4a4460 speck amount=.1', i: '#565b6b metal', s: '#7c8294 metal' }, foot: ({ w }) => [-w / 2 - 5, -2.4, w / 2 + 5, 2.4],
    make: ({ w, u }) => { const n = Math.max(3, Math.round(w / 7.4)), d = (w - 1) / n, bar = z => (u + z < 28 ? [['box', 's', [0, 0, u + z], [w, 1.8, 1.6]]] : []); return [...(u < 28 ? Array.from({ length: n }, (_, i) => ['box', 'i', [(i - (n - 1) / 2) * d, 0, u], [1.7, 1.5, Math.max(1.5, 30 - u)]]) : []), ...bar(2.4), ...bar(16),   // (its bars stand wide apart, for each has an outline: who is behind them must be seen)
      ...[-1, 1].flatMap(k => [['box', 'b', [k * (w / 2 + 2.3), 0, 0], [6.4, 8, 3.4]], ['box', 'a', [k * (w / 2 + 2.3), 0, 3.4], [4.6, 6.2, 27]]]), ['box', 'a', [0, 0, 29.6], [w + 10, 5.6, 3.6]], ['box', 'b', [0, 0, 33.2], [w + 12, 7, 1.3]]]; } },
  sill: { params: { w: 32 }, mats: { b: '#4a4460 speck amount=.1' }, make: ({ w }) => [['box', 'b', [0, 0, 0], [w, 5, .5]]] },
  lever: { params: { a: 0 }, mats: { a: '#6a6280 speck amount=.1', i: '#565b6b metal', w: '#8a5a36', k: '#e0a43a metal' }, make: ({ a }) => [['box', 'a', [0, 0, 0], [11, 8, 4]], ['mirror', 'x', ['box', 'i', [2.6, 0, 4], [1, 5, 3.6]]], ['group', [0, 0, 5], [-a, 0, 0], [['box', 'w', [0, 0, 0], [1.9, 1.9, 13]], ['ball', 'k', [0, 0, 13.6], 2.1]]]] },
  plate: { params: { d: 0 }, mats: { a: '#8a8298 speck amount=.1', b: '#5a5470 speck amount=.1', s: '#2a2436' }, make: ({ d }) => [['box', 's', [0, 0, 0], [18, 18, .3]], ['box', 'b', [0, 0, .3], [15, 15, d ? .3 : 1.6]], ['box', 'a', [0, 0, d ? .6 : 1.9], [11.5, 11.5, .5]]] },
  slab: { params: { u: 0, m: 0, n: 0, k: 3 }, mats: { a: '#5a5470 speck amount=.1', b: '#3c3650 speck amount=.1', d: '#1c1826', e: '#a8a0c0', g: '#ffd36a none glow=1' }, make: ({ u, m, n, k }) => GAT_slabParts(u, m, n, k) }
} });
/** the elements' signs (45-mechanics-core.js: icon), as the stone has them: runs of one colour, [from the middle, up from the icon's foot, how long, its colour], read off the picture once */
const GAT_SIGNS = new Map();
function GAT_sign(id) {
  if (GAT_SIGNS.has(id)) return GAT_SIGNS.get(id); const M = REG.mechanics[id], cv = E.mkCanvas(16, 16), g = E.ctx2d(cv), out = []; if (M && M.icon) { g.clearRect(0, 0, 16, 16); M.icon(g, 0, 0, 1); }
  const d = g.getImageData(0, 0, 16, 16).data, hex = i => '#' + [0, 1, 2].map(q => (d[i + q] & 0xf0 | 8).toString(16).padStart(2, '0')).join('');
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16;) { const i = (y * 16 + x) * 4; if (d[i + 3] < 128) { x++; continue; } const c = hex(i); let l = 1; while (x + l < 16 && d[i + l * 4 + 3] >= 128 && hex(i + l * 4) === c) l++; out.push([x + l / 2 - 8, 15 - y, l, c]); x += l; }
  GAT_SIGNS.set(id, out); return out;
}
/** the slab, u of it down in the floor: its two leaves, the element's sign (m: its place in the registry) in a ring, and k stones over it, n of them burning */
function GAT_slabParts(u, m, n, k) {
  const H = 29 - u, id = Object.keys(REG.mechanics)[m], lit = n >= k, out = []; if (H <= .5) return out;
  const put = (mat, x, y, z, w, d, h) => { const z0 = z - u, z1 = z0 + h; if (z1 > 0) out.push(['box', mat, [x, y, Math.max(0, z0)], [w, d, z1 - Math.max(0, z0)]]); };
  put('a', 0, 0, 0, 31, 4, 29); put('b', 0, .3, 0, 31.2, 4, 2.4); put('b', 0, .3, 26.8, 31.2, 4, 2.2); for (const s of [-1, 1]) put('b', s * 14.6, .3, 0, 2.2, 4, 29); put('d', 0, .15, 2.4, .7, 4, 24.4);
  for (let i = 0; i < 16; i++) { const a = (i + .5) / 16 * TAU, c = Math.cos(a) * 9.4, s = Math.sin(a) * 9.4; put(lit ? 'g' : 'b', c, .5, 11.4 + s - 1, 2.6, 4, 2.2); }
  put('d', 0, .35, 4.6, 13, 4, 13.6); put('d', 0, .35, 5.8, 15.4, 4, 11.2);
  for (const [x, z, l, c] of GAT_sign(id)) put(c + ' none glow=' /* not words */ + (lit ? 1 : .55), x * .92, .7, 4.2 + z * .92, l * .92, 4, .95);
  for (let i = 0; i < k; i++) { const x = (i - (k - 1) / 2) * 7.4; put('d', x, .45, 22.2, 4.4, 4, 4.2); put(i < n ? 'g' : 'b', x, .9, 22.9, 2.8, 4, 2.8); }
  return out;
}
/** the stone of the place, for what is built into its walls */
function GAT_stone(k = 0) { const L0 = ED.L, w = L0 && L0.map && L0.map.types[1], c = (w && w.side) || '#4a4360'; return { a: E.shade(c, .16 + k) + ' speck amount=.1' /* not words */, b: E.shade(c, -.18 + k) + ' speck amount=.1' /* not words */ }; }

/* ---------- a grate ---------- */
/** how far u is from t's line, + on the hall's side, and how far along it from its middle */
const GAT_side = (t, u) => (u.x - t.x) * t.out[0] + (u.y - t.y) * t.out[1], GAT_off = (t, u) => (u.x - t.x) * t.out[1] + (u.y - t.y) * t.out[0];
/** does u stand under it */
const GAT_under = (t, u, deep = 7) => Math.abs(GAT_side(t, u)) < deep && Math.abs(GAT_off(t, u)) < t.half + 2;
const GAT_shut = t => t.shut;
function GAT_gate(L0, cells, side = 'N', o = {}) {
  const [ox, oy] = GAT_OUT[side], n = cells.length, x = cells.reduce((s, c) => s + c[0] + .5, 0) / n * T16 + ox * (8 - GAT.deep), y = cells.reduce((s, c) => s + c[1] + .5, 0) / n * T16 + oy * (8 - GAT.deep);
  const t = addThing(L0, { kind: 'GAT_gate' /* not words */, x, y, r: 6, top: 30, solid: false, hittable: true, through: true, keep: true, cells, out: [ox, oy], face: oy ? Math.PI / 2 : 0, half: n * 8, to: o.up ? 1 : 0, z: o.up ? GAT.top : 0, v: 0, shut: false, fast: !!o.fast, by: null, wob: 0, t: 0, mapColor: '#b8bccc',
    onHit(hit) { GAT_struck(this, hit); }, update(dt, L1) { GAT_step(this, dt, L1 || ED.L); }, draw(r) { GAT_draw(this, r); } });   // (through: a shot of his goes on between its bars, and under it: 10-combat.js)
  if (!o.up) { t.shut = true; changeFloor(L0, cells.map(([cx, cy]) => ({ cx, cy, block: true })), { paint: false, force: true }); }
  addUse(L0, GAT_heaveUse(t)); return t;
}
/** its way is free, or barred: told on every copy by its record. (A cell that is only blocked costs the frame nothing: 17-hands.js, 4) */
function GAT_bars(t, L0, on) { if (t.shut === on) return; if (changeFloor(L0, t.cells.map(([cx, cy]) => ({ cx, cy, block: on })), { paint: false, force: true })) t.shut = on; }
function GAT_opens(t, by = null) { if (t.to === 1) return; t.to = 1; t.v = 0; if (by) t.by = by; sfxAt('hnd_chain', t, { far: 2 }); }
function GAT_drops(t, by = null) { if (!t.to && t.z <= 0) return; t.to = 0; if (by) t.by = by; }
/** who has it in his hands, and how far he has come with it: the same on every copy (17-hands.js: u.who, u.k) */
const GAT_bearer = t => { const u = t.use, h = u && u.who; return h && u.k > 0 ? u.k : 0; };
function GAT_step(t, dt, L0) {
  t.t += dt; t.wob = Math.max(0, t.wob - dt * 4); const k = GAT_bearer(t), up = k ? GAT_held(k) : -1, was = t.z;
  if (up >= 0 && !t.to) { t.z = up; t.v = 0; if (Math.floor(was / 5) < Math.floor(t.z / 5)) sfxAt('hnd_chain', t, { vol: .45, pitch: 1.1 }); }
  else if (t.to) { if (t.z < GAT.top) { t.z = Math.min(GAT.top, t.z + GAT.rise * dt); if (Math.floor(was / 4.5) < Math.floor(t.z / 4.5)) sfxAt('hnd_crank', t, { vol: .9, pitch: .7, far: 1.5 }); if (t.z >= GAT.top) { t.wob = .6; sfxAt('hnd_lock', t, { pitch: .8, far: 1.5 }); } } }
  else if (t.z > 0) { t.v += GAT.fall * dt; t.z -= t.v * dt; if (t.z <= 0) { const hard = clamp(t.v / 150, .2, 1); t.z = t.v = 0; GAT_lands(t, L0, hard); } }
  if (ED.net !== 'client') { if (!t.shut && t.z < GAT.man && t.v > 0) GAT_crushes(t); GAT_bars(t, L0, t.z < GAT.man || !!(t.barsBy && t.barsBy())); }   // (as it comes to their heads: a moment later its cells are barred, and who stood there is put aside)
  if (t.shut) GAT_stops(t);
}
/** its bars stop whoever is off his feet as well: a roll, a pounce, the hop of a hard blow and a pair of wings go over a floor that is only blocked, as over a pit (20-hero.js, collideUnit), and he was out of the ring whose gates had just shut, and so
 *  was what he had shut in. Not one whose act has his place: who heaves it, a leap, a blink, a shield that jumps it as it jumps a pit, a body in somebody's hands. Each copy for its own hero, the host for the foes */
function GAT_stops(t) {
  const [ox, oy] = t.out, a = GAT.deep, b = GAT.deep - 16, stop = u => {   // (a, b: its cells' edges, the hall's and the room's)
    const r = u.r || 5, s = GAT_side(t, u); if (s >= a + r || s <= b - r || Math.abs(GAT_off(t, u)) > t.half + r || (u.z || 0) > GAT.top || actPlaced(u.act)) return; const to = s > (a + b) / 2 ? a + r : b - r; u.x += ox * (to - s); u.y += oy * (to - s);
  };
  for (const h of ED.heroes) if (!h.dead) stop(h); if (ED.net !== 'client') for (const m of ED.foes) if (m.alive && !(m.spawnT > 0)) stop(m);
}
/** it comes down on its sill: seen and heard on every copy */
function GAT_lands(t, L0, hard = 1) {
  t.wob = 1; const [ox, oy] = t.out; TRS_quiet(() => { for (let s = -1; s <= 1; s += .4) { const x = t.x + oy * t.half * s, y = t.y + ox * t.half * s; P.dust(x, y, 0, hard > .5 ? 3 : 1, { speed: 46 * hard }); } if (hard > .5) { P.sparks(t.x, t.y, 2, 9, null, { color: '#ffd9a0' }); P.ring(t.x, t.y, 4, t.half + 16, '#e8dcc0', .28); } });
  sfxAt('hnd_gate_land', t, { far: 2, vol: .35 + .65 * hard }); shake(4.5 * hard); if (hard > .5) game.freeze(.045);
  handsEvent('crashed', { thing: t, into: 'floor' /* not words */, by: t.by || null, k: hard });
}
/** whoever stands under it is struck to the floor by it, to the name of whoever let it fall; and a hero is only put out from under it */
function GAT_crushes(t) {
  const h = heroOf(t.by) || nearestHero(t.x, t.y), [ox, oy] = t.out, hard = clamp(t.v / 110, .3, 1); let n = 0;
  for (const m of ED.foes) {
    if (!h || !m.alive || m.spawnT > 0 || (m.z || 0) > 12 || !GAT_under(t, m, 6 + m.r * .5)) continue; const s = GAT_side(t, m) >= 0 ? 1 : -1, big = m.boss || (m.mass || 1) > 2.5; if (!big) m.lies = { lie: 'face' /* not words */ }; n++;
    dealDamage(m, heroHit(h, TUNE.gateHit * hard, { tags: ['aoe', 'gate'], kb: big ? 40 : 70, extra: { ang: Math.atan2(oy * s, ox * s), stun: .7, fells: true, pins: !big } })); TRS_quiet(() => P.impact(m.x, m.y, 10, 9, '#ffe6d8'));
    const d = Math.abs(GAT_side(t, m)), room = s > 0 ? GAT.deep + m.r + 1 : 17 - GAT.deep + m.r; if (!big && d < room) { const x = m.x + ox * s * (room - d), y = m.y + oy * s * (room - d); if (botWalkable(ED.L, x, y)) { m.x = x; m.y = y; } }   // (thrown clear of it, to the side it stood on: in the flash of the blow)
  }
  if (n) { sfxAt('hnd_body_body', t, { far: 1.5 }); shake(3); game.freeze(.05); }
  for (const q of ED.heroes) if (!q.dead && !(q.act && q.act.collide === false) && (q.z || 0) < 12 && GAT_under(t, q, 8)) GAT_put(t, q, t.inn ? -1 : GAT_side(t, q) >= 0 ? 1 : -1);
}
/** hero h on open floor on side s of it (1 the hall's), off its cells */
function GAT_put(t, h, s) { const [ox, oy] = t.out, d = s > 0 ? GAT.deep + (h.r || 5) + .5 : -(16 - GAT.deep + (h.r || 5) + .5), a = clamp(GAT_off(t, h), -t.half + 5, t.half - 5); h.x = t.x + ox * d + oy * a; h.y = t.y + oy * d + ox * a; }
/** a blow on it rings; a body thrown at it shakes it */
function GAT_struck(t, hit) { if (!t.shut || t.z > 4) return; const T = (hit && hit.tags) || []; if (game.time - (t.rungT || -9) < .15) return; t.rungT = game.time; t.wob = T.includes('body') ? 1 : .5; TRS_quiet(() => P.sparks(t.x, t.y, 12, 4, null, { color: '#ffe6b0' })); sfxAt(T.includes('body') ? 'hnd_body_wall' : 'hnd_blade_shield', t, { pitch: .8 }); if (T.includes('body')) sfxAt('hnd_chain', t); }
function GAT_draw(t, r) {
  const { x, y, face, half } = t, S = t.mats || (t.mats = GAT_stone()), w = half * 2; if (!r.visible(x, y, 0, half + 40, 60, 40)) return; const jog = t.wob > 0 && t.z <= 0 ? Math.abs(Math.sin(t.wob * 26)) * t.wob * 1.7 : 0;   // (jog: it leaps in its grooves)
  r.shape('gat:sill', x, y, 0, { facing: face, params: { w }, mats: S, shadow: false });
  r.shape('gat:gate', x, y, 0, { facing: face, params: { w, u: Math.round(clamp(t.z + jog, 0, 28)) }, mats: S, hides: false, alpha: GAT_thin(t, r) });
}
/** how solid it is drawn: thinner where somebody behind it is what it is all about (t.dim), and where a hero of this view stands right behind it, for the eye, as a wall there is cut down */
function GAT_thin(t, r) { let a = t.dim && t.dim() ? .55 : 1; const v = r.view, at = v.order(t.x, t.y); for (const h of viewHeroes(r)) if (h && v.order(h.x, h.y) < at) a = Math.min(a, clamp((Math.hypot(h.x - t.x, h.y - t.y) - t.half - 14) / 14, .4, 1)); return a < 1 ? Math.round(a * 10) / 10 : undefined; }

/* ---- under it ---- */
const GAT_heaveUse = t => ({ thing: t, sight: false, fight: true, text: () => TX(t.stays && t.line ? t.line : 'gate.prompt.heave'), verb: () => TX(t.stays && t.verb ? t.verb : 'gate.verb.heave'),
  near: (h, more) => { const s = Math.abs(GAT_side(t, h)), a = Math.abs(GAT_off(t, h)); return s < 25 + more && a < t.half + 4 + more ? Math.max(0, s - 8) * .5 : null; },
  can: h => (h.act && h.act.gate === t) || (t.shut && !t.fast && !t.to && t.z < 1 && !t.barsBy?.()), bot: h => !!t.stays || !t.went || GAT_side(t, h) < 0, press: h => !GAT_ran(h, t) && GAT_heaves(h, t) });   // (bot: a show's goes in once, and out again)
/** is this press of h's one of a run that has worked t already (48a-hands-a.js, HNA_presses: each less than .45 s after the one before)? People press a prompt over and over to be sure, and he was through under a gate and straight back again, its lever over and
 *  back, up on a plinth and off it. What a run has done to a thing it does not undo. (Another device's player: his own copy has asked) */
const GAT_ran = (h, t) => { const R = HNA_presses(h), on = R.on === t && !h.net; R.on = t; return on; };
/** hero h heaves gate t up and goes under it: a tap, and he is through; held, he bears it till he lets go. k of the act: 0 to .5 he lifts it, there he stands with it, to 1 he goes through */
function GAT_heaves(h, t) {
  MOV.applied = true; const L0 = ED.L, [ox, oy] = t.out, s = GAT_side(t, h) >= 0 ? 1 : -1, face = Math.atan2(-oy * s, -ox * s), a0 = GAT_off(t, h), a1 = clamp(a0, -Math.max(0, t.half - 7), Math.max(0, t.half - 7)), d0 = Math.abs(GAT_side(t, h)), K = GAT, back = !!t.stays; let v = 0, borne = 0, told = false; t.by = h;
  const at = (d, a) => { h.x = t.x + ox * d * s + oy * a; h.y = t.y + oy * d * s + ox * a; };
  sfxAt('hnd_grip', h); return !!startAction(h, { name: 'GAT_heave' /* not words */, atUse: t.use, gate: t, k: .0005, ring: 0, cancel: true, collide: false, placed: true, quiet: true, moveK: 0, face, rig: { bear: .001, stow: true }, use: () => HND_line(h, t.use),
    update(dt) {
      this.t += dt; h.vx = h.vy = 0; h.traction = 0; if (ED.L !== L0) return false;
      if (v < 1) {
        const was = v; v = Math.min(1, v + dt / K.lift); const step = E.ease.outQuad(clamp(v / .14, 0, 1)), in1 = E.ease.inOut(clamp((v - .45) / .45, 0, 1)); at(lerp(lerp(d0, K.stand, step), K.under, in1), lerp(a0, a1, step));
        if (was < .2 && v >= .2) { sfxAt('hnd_heave', h, { pitch: h.character === 'codex' ? 1.5 : h.character === 'dan' ? .65 : 1 }); TRS_quiet(() => P.dust(t.x, t.y, 0, 4, { speed: 18 })); } this.rig = { bear: Math.max(.001, v), strain: .25 + .3 * v, stow: true, expr: 'angry' }; this.k = v / 2;
      } else if (v === 1 && borne < K.hold && (back ? borne < 2.4 && (borne < .05 || t.waits()) : useDown(h))) { if (back && !borne) asWorld(() => t.borne(h), t.use); borne += dt; at(K.under, a1); this.rig = { bear: 1, strain: clamp(.2 + .8 * borne / K.hold, 0, 1), stow: true, expr: 'angry' }; this.k = .5; }   // (whoever comes with him goes under it meanwhile)
      else {
        if (!told) { told = true; this.cancel = this.interrupt = false; this.noDown = true; handsEvent('opened', { what: 'gate', how: 'hand', by: h, thing: t }); }
        v = Math.min(2, v + dt / K.through); at(back ? K.under + GAT_along_(GAT_BACK, v) : K.under - GAT_along_(GAT_GOES, v), a1); h.inv = Math.max(h.inv, .06); this.rig = back ? { bear: Math.min(1.999, v), stow: true } : { bear: Math.min(1.999, v), bearOut: 1, stow: true }; this.k = Math.min(1, v / 2); if (v > 1.6) { this.free = true; this.cancel = true; } if (v >= 2) return false;
      }
      return true;
    },
    end() { const d = GAT_side(t, h); if (v > 1.3) t.went = true; if (Math.abs(d) < 14) GAT_put(t, h, v > 1.3 && !back ? -s : s); }
  });
}

/* ---------- what works one from elsewhere ---------- */
/** the groove in the floor between two places, one bend in it, and how far light has run along it (u: 0 to 1; on: it burns) */
function GAT_groove(r, a, b, u, on, color = '#ffd36a') {
  const m = [b[0], a[1]], l1 = Math.abs(m[0] - a[0]), l2 = Math.abs(b[1] - m[1]), all = l1 + l2; if (all < 4) return; const run = (from, to, c, w, al) => { let x = 0; for (const [p, q, l] of [[a, m, l1], [m, b, l2]]) { const s = clamp((from * all - x) / (l || 1), 0, 1), e = clamp((to * all - x) / (l || 1), 0, 1); x += l; if (e <= s) continue; const A0 = r.w(lerp(p[0], q[0], s), lerp(p[1], q[1], s)), B0 = r.w(lerp(p[0], q[0], e), lerp(p[1], q[1], e)); px.blend(r.tgt, al, 'normal' /* not words */, () => px.line(r.tgt, A0[0], A0[1], B0[0], B0[1], c, w)); } };
  r.decal(() => { run(0, 1, '#120e1a', 2, .5); }); if (on || u > 0) r.decal(() => { run(0, u, color, 1, on ? .95 : .4); if (on && u < 1) run(Math.max(0, u - .16), u, '#fff6d8', 2, .9); }, { emissive: .9 });
}
/** a lever: st 0 as it stood, 1 thrown. Its handle leans a degrees; what it does is said by whoever puts it there */
function GAT_lever(L0, x, y, face, o) {
  const t = addThing(L0, { kind: 'GAT_lever' /* not words */, x, y, r: 5, top: 18, solid: true, hittable: true, keep: true, face, o, st: 0, a: -34, by: null, t: 9, mapColor: '#ffd36a',
    onHit(hit) { const by = heroOf(hit && hit.src); if (by && (!this.st || o.back) && GAT_reaches(hit, this)) GAT_throws(this, by); }, update(dt) { this.t += dt; const to = this.st ? 40 : -34; this.a += (to - this.a) * Math.min(1, dt * 22); }, draw(r) { GAT_drawLever(this, r); } });
  addUse(L0, { thing: t, r: 11, rank: 1, fight: true, text: () => TX(o.text || 'gate.prompt.lever'), verb: () => TX('gate.verb.lever'), can: h => (h.act && h.act.lever === t) || ((!t.st || !!o.back) && (!o.may || o.may(h, t))), bot: () => !o.back, press: h => !GAT_ran(h, t) && GAT_pulls(h, t) }); return t;
}
/** does a blow reach t, or is there rock between it and whoever strikes: a swing, a ring round him goes by how far off a thing is and knows of no wall, and he who fought within by the mouth let the gate fall behind himself. (A bolt, a body, a blast comes from
 *  elsewhere) */
const GAT_reaches = (hit, t) => hit.src.x === undefined || (hit.tags || []).some(k => k === 'proj' || k === 'body' || k === 'blast') || HNA_clear(hit.src, t);
/** it goes over, by hero h's doing, on every copy; and what hangs on it is done */
function GAT_throws(t, h) { t.st = t.st ? 0 : 1; t.by = h; t.t = 0; MOV.applied = true; TRS_quiet(() => { P.dust(t.x, t.y, 6, 3, { speed: 20 }); P.sparks(t.x, t.y, 6, 3); }); sfxAt('hnd_lever', t, { far: 1.5 }); shake(1.2); if (h) handsEvent('pulled', { h, what: 'lever' /* not words */, done: true, thing: t }); if (ED.net !== 'client' && t.o.does) t.o.does(h, !!t.st, t); }
/** where its knob is */
const GAT_knob = (t, a = t.a) => { const q = a * Math.PI / 180, s = Math.sin(q) * 13.6; return [t.x + Math.cos(t.face) * s, t.y + Math.sin(t.face) * s, 5 + Math.cos(q) * 13.6]; };
/** his hand on it, and over with it: a quarter of a second */
function GAT_pulls(h, t) {
  const face = angTo(h, t), T = .34, at = .13; let done = false; sfxAt('hnd_grip', h, { vol: .6 });
  return !!startAction(h, { name: 'GAT_pull' /* not words */, atUse: t.use, lever: t, cancel: true, moveK: 0, face, rig: {}, update(dt) {
    this.t += dt; h.vx *= .6; h.vy *= .6; const [x, y, z] = GAT_knob(t), u = clamp(this.t / at, 0, 1), w = this.t < T - .1 ? u : Math.max(0, (T - this.t) / .1); this.rig = Object.assign({ lean: .3 * w, expr: 'angry' }, E.contact('handR', [x, y, z * MOV_tall(game.view)], w)); if (!done && this.t >= at) { done = true; asWorld(() => GAT_throws(t, h), t.use); h.rig.kick(-3); } if (this.t > at + .1) this.free = true; return this.t < T; } });
}
function GAT_drawLever(t, r) {
  if (!r.visible(t.x, t.y, 0, 20, 40, 20)) return; const o = t.o, S = t.mats || (t.mats = GAT_stone(.04)); if (o.to) GAT_groove(r, [t.x, t.y], o.to, t.st ? clamp(t.t / .5, 0, 1) : 0, !!t.st, o.color);
  r.shape('gat:lever', t.x, t.y, 0, { facing: t.face, scale: 1, params: { a: Math.round(t.a / 4) * 4 }, mats: S }); if (t.st || !o.shines) return; const [x, y, z] = GAT_knob(t); HNA_spark(r, x, y, z * MOV_tall(r.view), game.time + t.x, 1.7);
}
/** a plate: down as long as a weight is on it (down: 0 to 1, how far its light has run), and its gate up */
function GAT_plate(L0, x, y, gate) {
  return addThing(L0, { kind: 'GAT_plate' /* not words */, x, y, r: 9, solid: false, hittable: false, keep: true, gate, st: 0, run: 0, off: 0, mapColor: '#c8c0d8', update(dt) { GAT_plateStep(this, dt); }, draw(r) { GAT_drawPlate(this, r); } });
}
/** what lies or stands on it: a hero, a foe on its feet or slain, a keg nobody carries; or null */
const GAT_lies = (t, m) => !m.gone && m.build === 'rig' && Math.abs(m.x - t.x) < 11 && Math.abs(m.y - t.y) < 11 && (m.z || 0) < 4;   // (a body on plate t)
function GAT_weighs(t) {
  const on = (q, m = 8.5) => Math.abs(q.x - t.x) < m && Math.abs(q.y - t.y) < m && (q.z || 0) < 4; for (const h of ED.heroes) if (!h.dead && !(h.act && h.act.collide === false) && on(h, 9.5)) return h; for (const m of ED.foes) if (m.alive && !m.canFly && !(m.spawnT > 0) && on(m)) return m;
  for (const m of ED.corpses) if (GAT_lies(t, m)) return m; for (const k of ED.L.things) if (k.kind === 'keg' && !k.dead && !k.heldBy && on(k, 10)) return k; return null;
}
function GAT_plateStep(t, dt) {
  if (ED.net !== 'client') { const w = GAT_weighs(t); if (w) { t.off = .22; if (!t.st) GAT_sinks(t, heroOf(w) || heroOf(w.flungBy) || null); } else if (t.st && (t.off -= dt) <= 0) GAT_rises(t); }
  if (t.st) for (const m of ED.corpses) if (GAT_lies(t, m)) m.deadT = Math.min(m.deadT, Math.max(0, corpseLife(m) - 1.5));   // (whoever lies on it lies there for good: on every copy)
  t.run = clamp(t.run + (t.st ? dt / .28 : -dt / .5), 0, 1);
}
function GAT_sinks(t, h) { t.st = 1; TRS_quiet(() => P.dust(t.x, t.y, 0, 5, { speed: 26 })); sfxAt('hnd_lever', t, { pitch: .7, far: 1.5 }); if (ED.net === 'client') return; if (h) MOV.applied = true; GAT_opens(t.gate, h); handsEvent('opened', { what: 'gate', how: 'plate', by: h, thing: t.gate }); }
function GAT_rises(t) { t.st = 0; sfxAt('hnd_lock', t, { pitch: .7 }); if (ED.net !== 'client') GAT_drops(t.gate); }
function GAT_drawPlate(t, r) {
  if (t.gate) GAT_groove(r, [t.x, t.y], [t.gate.x, t.gate.y], t.run, !!t.st); if (!r.visible(t.x, t.y, 0, 30, 30, 30)) return; const S = t.mats || (t.mats = GAT_stone(.12)); r.shape('gat:plate', t.x, t.y, 0, { facing: Math.PI / 2, params: { d: t.st }, mats: S, shadow: false });
  if (!t.st) { const p = .5 + .5 * Math.sin(game.time * 2.4 + t.x); r.decal(() => r.groundRing(t.x, t.y, 9.5 + p, '#ffd36a', .22 + .14 * p), { emissive: .7 }); }
}
/** a windlass, worked by hands on its long handle (section 34: winch); what it draws is o's. at: how far it is wound, 0 to 1 (its use's) */
function GAT_windlass(L0, x, y, face, o) {
  const t = addThing(L0, { kind: 'GAT_windlass' /* not words */, x, y, r: 6, top: 16, solid: true, hittable: false, keep: true, face, o, st: 0, turn: 0, wob: 0, mapColor: '#ffd36a', update(dt) { const u = this.use, k = this.st ? 1 : u ? Math.max(u.k || 0, u.at || 0) : 0, back = k * GAT_WIND.rounds < this.turn - .02; this.turn = k * GAT_WIND.rounds; if (back && sfxRun(this, 'hnd_crank', this.turn, .2, .8)) handsEvent('turned', { what: 'windlass', k, thing: this }); if (o.step) o.step(dt, k, this); }, draw(r) { GAT_drawWindlass(this, r); } });
  addUse(L0, { thing: t, x: x + Math.cos(face) * GAT_WIND.stand, y: y + Math.sin(face) * GAT_WIND.stand, size: 9, sight: false, text: () => TX(o.text), verb: () => TX(o.verb || 'gate.verb.wind'), can: () => !t.st,
    get hold() { return { secs: o.secs || TUNE.gateWind, keep: true, back: .35, ring: 0, bare: true, rig: (h, u, k) => ({ winch: Math.max(.001, k * GAT_WIND.rounds), strain: .3 + .3 * k, stow: true, expr: 'angry' }), tick(h, u, k, dt) { GAT_winds(h, t, k, dt); }, done(h) { if (t.st) return; t.st = 1; sfxAt('hnd_lock', t, { pitch: .7 }); handsEvent('opened', { what: o.what || 'cell', how: 'windlass', by: h, thing: t }); if (ED.net !== 'client' && o.done) o.done(h, t); } }; } }); return t;
}
const GAT_WIND = { rounds: 4, stand: 8.4 };
function GAT_winds(h, t, k, dt) {
  const x = t.x + Math.cos(t.face) * GAT_WIND.stand, y = t.y + Math.sin(t.face) * GAT_WIND.stand, d = Math.hypot(x - h.x, y - h.y); if (d > .3) { const m = Math.min(d, 70 * dt); h.x += (x - h.x) / d * m; h.y += (y - h.y) / d * m; }   // (he steps up to it)
  h.act.face = t.face + Math.PI; if (sfxRun(t, 'hnd_crank', k * GAT_WIND.rounds, .125, .3 + .5 * k)) handsEvent('turned', { what: 'windlass', k, thing: t, h });
}
function GAT_drawWindlass(t, r) { if (!r.visible(t.x, t.y, 0, 30, 40, 30)) return; r.shape('windlass', t.x, t.y, 0, { facing: t.face, params: { a: ((Math.round(t.turn * 24) * 15) % 360 + 360) % 360 }, hides: false }); if (!t.st && !(t.use && t.use.who)) HNA_spark(r, t.x + Math.cos(t.face) * 3, t.y + Math.sin(t.face) * 3, 18 * MOV_tall(r.view), game.time + t.x, 1.8); }

/* ---------- a sealed door ----------
 * It shuts a room of 48-rooms.js (q.wall): st 0 shut, 1 it goes down, 2 it is down. n: how many of its stones burn; got: how many deeds are on their way or in */
const GAT_SEAL = { gone: 1.05, fly: .55, near: 260 };
function GAT_seal(q, mech) {
  const [ox, oy] = RMS_OUT[q.side], M = q.mouth, mx = M.reduce((s, c) => s + c.cx + .5, 0) / M.length * T16, my = M.reduce((s, c) => s + c.cy + .5, 0) / M.length * T16, D = REG.deeds[mech];
  return { kind: 'GAT_seal' /* not words */, x: mx + ox * 11, y: my + oy * 11, r: 8, top: 34, solid: false, hittable: true, keep: true, q, mech, need: (D && D.need) || 3, n: 0, got: 0, st: 0, t: 0, pulse: 0, down: 0, by: null, face: [mx + ox * 8, my + oy * 8], out: [ox, oy], half: M.length * 8, mapColor: '#ffd36a',
    onHit(hit) { GAT_sealHit(this, hit); }, update(dt, L0) { GAT_sealStep(this, dt, L0 || ED.L); }, draw(r) { GAT_drawSeal(this, r); }, kindle(h) { const S = REG.deeds[mech]; if (S && S.kindle && !this.st) GAT_feeds(this, h, this.need, h); } };
}
/** its element's rule begins (a placer's start: when the depth begins, and when he comes back to it) */
function GAT_listens(L0, t) { const D = REG.deeds[t.mech]; if (t.got > t.n) GAT_burns(t, t.got); if (D && D.start) D.start(L0, t); }   // (a spark that was on its way as he left for the town has come in: a place's timers end as it is left, and its deed would have been done for nothing)
/** a deed done at `from` for door t, by hero h: a spark goes from there to the next of its stones, and it burns as that arrives. True: the door took it (one done too far off is none) */
function GAT_feeds(t, from, n = 1, h = null) {
  if (t.st || t.got >= t.need || ED.net === 'client' || Math.hypot(from.x - t.x, from.y - t.y) > ((REG.deeds[t.mech] || {}).near || GAT_SEAL.near)) return false; if (h) { t.by = h; MOV.applied = true; }
  for (let i = 0; i < n && t.got < t.need; i++) { t.got++; const L0 = ED.L; GAT_spark(from.x, from.y, (from.z || 0) + 12, t, i * .12); game.after(GAT_SEAL.fly + i * .12, () => { if (ED.L === L0 && !t.st) GAT_burns(t, t.n + 1); }); }
  return true;
}
/** as things stand so many of its stones burn: what is measured and not done (a streak, a charge, the tide) */
function GAT_shows(t, n, h = null) { if (t.st || ED.net === 'client') return; n = clamp(Math.floor(n + 1e-6), 0, t.need); if (h && n) t.by = h; t.got = n; if (n !== t.n) GAT_burns(t, n); }
/** so many of its stones burn from now on, on every copy; with the last it gives */
function GAT_burns(t, n) {
  const more = n > t.n; t.n = n; t.pulse = 1; if (more) { const c = GAT_color(t); sfxAt('chime', t, { pitch: .8 + .28 * n, vol: .7, vary: 0, far: 1.5 }); TRS_quiet(() => { P.glints(t.x, t.y, 24, 7, c, 14); P.ring(t.x, t.y, 3, 20, c, .35); }); } if (n >= t.need && !t.st) GAT_unseals(t);
}
const GAT_color = t => (REG.mechanics[t.mech] || {}).color || '#ffd36a';
/** the slab grinds down into the floor; the room behind it is cut into the rock as it begins, on every copy (as a wall's fall does: 48-rooms.js) */
function GAT_unseals(t) {
  if (t.st) return; t.st = 1; t.t = 0; t.hittable = false; t.mapColor = null; const q = t.q, c = GAT_color(t), [ox, oy] = t.out; RMS_opens(q); TRS_cardOff(t.x, t.y);
  TRS_quiet(() => { P.ring(t.x, t.y, 6, 60, c, .5); P.glints(t.x, t.y, 18, 16, c, 24); for (let k = -1; k <= 1; k += .5) P.dust(t.face[0] + oy * k * t.half, t.face[1] + ox * k * t.half, 0, 4, { speed: 34 }); }); sfxAt('hnd_stone_grind', t, { far: 2, pitch: .8 }); sfxAt('hnd_pillar_go', t, { far: 2, vol: .5 }); sfx('secret', { vol: .5, vary: 0 }); shake(3.5);
  handsEvent('opened', { what: 'door', how: 'deed', by: t.by, thing: t });
}
function GAT_sealStep(t, dt, L0) {
  t.t += dt; t.pulse = Math.max(0, t.pulse - dt * 1.8); RMS_looks(t.q, dt, false); const D = REG.deeds[t.mech];
  if (t.st === 1) { t.down = clamp(t.t / GAT_SEAL.gone, 0, 1); TRS_quiet(() => { if (Math.random() < dt * 40) P.dust(t.face[0] + t.out[1] * TRS_r(-t.half, t.half), t.face[1] + t.out[0] * TRS_r(-t.half, t.half), 0, 1, { speed: 20 }); }); shake(.5); if (t.t > .55 && !t.again) { t.again = true; sfxAt('hnd_stone_grind', t, { far: 2, pitch: .7 }); } if (t.down >= 1) { t.st = 2; sfxAt('hnd_gate_land', t, { vol: .6, pitch: .8, far: 2 }); shake(2.5); } return; }
  if (!t.st && D && D.step && ED.net !== 'client') D.step(t, dt, L0);
}
/** a blow does nothing to it but ring; its light answers: this is no crack. (Fire has its own way with one that wants it: def('deeds'), hit) */
function GAT_sealHit(t, hit) { if (t.st || !hit) return; const D = REG.deeds[t.mech]; if (D && D.hit && D.hit(t, hit)) return; if (game.time - (t.rungT || -9) < .15) return; t.rungT = game.time; t.pulse = Math.max(t.pulse, .6); TRS_quiet(() => P.sparks(t.x, t.y, 14, 5, Math.atan2(t.out[1], t.out[0]), { color: GAT_color(t) })); sfxAt('hnd_blade_stone', t); }
function GAT_drawSeal(t, r) {
  if (t.st === 2) return; const [ox, oy] = t.out, [fx, fy] = t.face, v = r.view; if (!r.visible(fx, fy, 0, 60, 60, 60)) return; const c = GAT_color(t), S = t.mats || (t.mats = Object.assign(GAT_stone(-.02), { e: c })), b = Math.sin(game.time * 1.9 + t.x), far = ox * v.fx + oy * v.fy, hid = ED.L.map.isFront(t.q.mouth[0].cx, t.q.mouth[0].cy, v);
  const k = t.n / t.need, d = t.st ? 0 : 1, own = t.mech === 'dark' && !t.st ? k : 1;   // (own: how much of a light of its own it has: in the dark none, till one is brought to it)
  if (own > 0) { L.add(fx + ox * 14, fy + oy * 14, 12, 40 + 26 * k + 3 * b + 26 * t.pulse, (.34 + .36 * k + .4 * t.pulse) * own, { color: c }); r.decal(() => { r.groundDisc(fx + ox * 9, fy + oy * 9, 15 + b, c, (.07 + .09 * k + .1 * t.pulse) * own); if (d) r.groundDisc(fx + ox * 4, fy + oy * 4, 11, c, .08 * own); }, { emissive: .6 }); }
  if (far > .05 || t.st) r.shape('gat:slab', fx - ox * (t.st ? 5 : 1.4), fy - oy * (t.st ? 5 : 1.4), 0, { facing: oy ? Math.PI / 2 : 0, params: { u: Math.round(t.down * 29), m: Object.keys(REG.mechanics).indexOf(t.mech), n: t.n, k: t.need }, mats: { a: S.a, b: S.b, g: c + ' none glow=1' /* not words */ }, shadow: false, hides: false });
  if (!hid && !t.st) for (const s of [-1, 1]) r.shape('gat:jamb', fx + oy * (t.half + 2.3) * s + ox * .6, fy + ox * (t.half + 2.3) * s + oy * .6, 0, { facing: oy ? Math.PI / 2 : 0, mats: S, shadow: false });
}
/** the spark of a deed: out of where it was done, up, and into the door (one of NET_MAKERS) */
function GAT_spark(x, y, z, t, wait = 0) {
  const c = GAT_color(t), to = [t.face[0], t.face[1], 24], T = GAT_SEAL.fly, a = E.hash2(x, y) * TAU; let last = null;
  FX.visual(wait + T, (r, u, f) => { const k = clamp((f.t - wait) / T, 0, 1); if (f.t < wait) return; const q = E.ease.inOut(k), p = [lerp(x, to[0], q) + Math.cos(a) * 26 * Math.sin(Math.PI * k), lerp(y, to[1], q) + Math.sin(a) * 26 * Math.sin(Math.PI * k), lerp(z, to[2], q) + 26 * Math.sin(Math.PI * k)]; L.add(p[0], p[1], p[2], 40, .9, { color: c });
    r.queue(p[0], p[1], p[2], g => { const w = r.w(...p), zm = r.view.zoom || 1; px.glow(g, 1); if (last) px.line(g, last[0], last[1], w[0], w[1], c, Math.max(1, Math.round(2 * zm))); r.glowDisc(g, w[0], w[1], 7 * zm, c, .3); px.disc(g, w[0], w[1], 2 * zm, c); px.disc(g, w[0], w[1], 1 * zm, '#ffffff'); }, { emissive: true }); last = r.w(...p); f.at = p; },
  (f, dt) => { if (f.t > wait && f.at) TRS_quiet(() => { if (Math.random() < dt * 60) P.add({ kind: 'ember', x: f.at[0], y: f.at[1], z: f.at[2], vz: 6, drag: 2, max: .5, color: c }); }); });
}
/** what a sealed door says to who stands at it: no key, for there is nothing to press */
const GAT_sealUse = t => ({ thing: t, r: 14, sight: false, rank: -2, can: () => !t.st, text: () => { const D = REG.deeds[t.mech]; return D && D.line ? TX(D.line, { n: NUM(t.need), streak: NUM(GAT_STREAK) }) : ''; } });

/* ---------- what each element's door asks ---------- */
/** so many of the level's things of that kind within d of (x, y); some floor of that word within d (may, of a deed: could it be done from there at all) */
const GAT_has = (kind, d, n = 1) => (L0, x, y) => L0.things.filter(t => t.kind === kind && !t.dead && Math.hypot(t.x - x, t.y - y) < d).length >= n;
const GAT_round = (d, fn) => (L0, x, y) => { for (let r = 40; r <= d; r += 24) for (let k = 0; k < 16; k++) { const a = k / 16 * TAU, X = x + Math.cos(a) * r, Y = y + Math.sin(a) * r; if (fn(L0, X, Y)) return true; } return false; };
/** how long a streak has to be for the blood rush's door */
const GAT_STREAK = 10;
const GAT_kills = (test, line, need = 3, may) => ({ need, line, may, start(L0, t) { BUS.on('kill', e => { const m = e.tgt; if (!t.st && m && m.team === 'foe' && test(e, L0, m)) GAT_feeds(t, m, 1, heroOf(e.src) || nearestHero(m.x, m.y)); }, 'level'); } });
const GAT_hits = (tag, line, need = 3, may, also = () => null) => ({ need, line, may, start(L0, t) { const had = new Set(); BUS.on('hit', e => { const m = e.tgt; if (t.st || !m || m.team !== 'foe' || had.has(m) || !((e.hit && e.hit.tags) || []).includes(tag)) return; const by = heroOf(e.src) || nearestHero(m.x, m.y);
  if ([m, also(m)].some(q => q && GAT_feeds(t, q, 1, by))) had.add(m); }, 'level'); } });   // (each foe once, and only where the door took it. also: another place it may be near the door by)
def('deeds', 'wards', GAT_kills((e, L0, m) => (L0.mkaWards || []).some(w => (w.on > .5 || ((e.hit && e.hit.tags) || []).includes('rune')) && Math.hypot(w.x - m.x, w.y - m.y) < w.r + 6), 'gate.deed.wards', 3, (L0, x, y) => (L0.mkaWards || []).some(w => Math.hypot(w.x - x, w.y - y) < 220)));
def('deeds', 'chasm', GAT_kills((e, L0, m) => ((e.hit && e.hit.tags) || []).includes('fall'), 'gate.deed.chasm', 2, GAT_round(180, (L0, x, y) => L0.map.floorAt(x, y) === 'pit' /* not words */)));
def('deeds', 'gale', GAT_kills((e, L0, m) => { const w = REG.mechanics.gale.wind(L0, m.x, m.y); return !!w && Math.hypot(w[0], w[1]) > .3; }, 'gate.deed.gale', 3, GAT_round(200, (L0, x, y) => { const w = botWalkable(L0, x, y) && REG.mechanics.gale.wind(L0, x, y); return !!w && Math.hypot(w[0], w[1]) > .3; })));
def('deeds', 'magma', GAT_hits('magma' /* not words */, 'gate.deed.magma', 2, GAT_has('vent' /* not words */, 200)));
def('deeds', 'quake', GAT_hits('quake' /* not words */, 'gate.deed.quake', 3));
def('deeds', 'launch', GAT_hits('MKB_crash' /* not words */, 'gate.deed.launch', 2, GAT_has('MKB_pad' /* not words */, 220), m => m.MKB_off));   // (where it comes down, or the rune that threw it: the one beside the door throws it five hundred units off)
def('deeds', 'timewell', GAT_kills((e, L0, m) => (L0.MKB_wells || []).some(w => Math.hypot(w.x - m.x, w.y - m.y) < (w.rad || w.r) + 4), 'gate.deed.timewell', 3, GAT_has('MKB_well' /* not words */, 210)));
/** where what a door wants is set down beside it: the first of these places, so far out from it and to one side, that is open floor with nothing on it; or null */
function GAT_beside(L0, t) { for (const [a, b] of [[34, 20], [34, -20], [40, 30], [40, -30], [48, 0], [28, 36], [28, -36]]) { const x = t.x + t.out[0] * a + t.out[1] * b, y = t.y + t.out[1] * a + t.out[0] * b; if (botWalkable(L0, x, y) && !L0.things.some(q => !q.dead && !q.hidden && q.kind !== 'deco' && Math.hypot(q.x - x, q.y - y) < 12 + Math.min(q.r || 5, 12))) return [x, y]; } return null; }
// frozen shut: a crystal of rime that bursts beside it takes the seal with it
def('deeds', 'ice', { need: 1, near: 90, line: 'gate.deed.ice', brings(L0, t) { const at = !GAT_has('rime' /* not words */, 56)(L0, t.x, t.y) && GAT_beside(L0, t); if (at) addThing(L0, REG.mechanics.ice.rime(...at, rnd)); }, start(L0, t) { BUS.on('thingHit', e => { if (!t.st && e.thing && e.thing.kind === 'rime' && e.thing.grow < 1) GAT_feeds(t, e.thing, 1, heroOf(e.hit && e.hit.src)); }, 'level'); } });
def('deeds', 'brood', { need: 2, near: 1e9, line: 'gate.deed.brood', may: L0 => (L0.mkaNests || []).filter(n => !n.dead).length > 2, step(t, dt, L0) { for (const n of L0.mkaNests || []) if (n.dead && !n.GAT_fed) { n.GAT_fed = true; GAT_feeds(t, n, 1, nearestHero(n.x, n.y)); } } });
def('deeds', 'pylons', { need: 3, line: 'gate.deed.pylons', may: GAT_has('pylon' /* not words */, 380, 3), step(t, dt, L0) { const on = (L0.mkaPylons || L0.things.filter(q => q.kind === 'pylon')).filter(p => p.charge >= .3 && Math.hypot(p.x - t.x, p.y - t.y) < 420); GAT_shows(t, on.length, on.length ? nearestHero(on[0].x, on[0].y) : null); } });
def('deeds', 'bloodrush', { need: 3, line: 'gate.deed.bloodrush', step(t, dt, L0) { const S = L0.MKB_rush, h = nearestHero(t.x, t.y); GAT_shows(t, S ? S.n * 3 / GAT_STREAK : 0, h); } });
def('deeds', 'flood', { need: 3, line: 'gate.deed.flood', step(t, dt, L0) { const S = L0.MKB_fl; if (!S) return; const u = 1 - clamp((S.level - MKB_FL.low) / Math.max(.01, MKB_FL.high - MKB_FL.low), 0, 1); t.GAT_dry = u > .9 ? (t.GAT_dry || 0) + dt : 0; GAT_shows(t, S.want === 0 || t.GAT_dry > .4 ? 3 : u > .9 ? 2 : u > .5 ? 1 : 0, nearestHero(t.x, t.y)); } });
// spun shut: fire has it open, a bolt's, a keg's or a brand's. Codex and Dan have none of their own: where the depth has no keg and no warm fire to take a brand from (the fungal one's lights are cold), a brazier burns beside it
def('deeds', 'webs', { need: 1, near: 90, line: 'gate.deed.webs', kindle: true, brings(L0, t) { const at = !L0.things.some(q => !q.dead && (q.kind === 'keg' || (q.kind === 'HNA_light' && q.what === 'torch'))) && GAT_beside(L0, t); if (at) HNA_fire(L0, ...at); }, hit(t, hit) { if (hit.el !== 'fire' && !(hit.tags || []).includes('blast')) return false; GAT_feeds(t, t, 1, heroOf(hit.src)); return true; } });
// only a light brought to it shows it, and wakes it: a lantern's, lit and hung near it, or one in somebody's hand or set down before it (48a-hands-a.js)
def('deeds', 'dark', { need: 3, line: 'gate.deed.dark', step(t, dt, L0) { let lit = 0; for (const q of L0.things) if ((q.kind === 'HNA_light' || q.kind === 'MKB_lantern') && q.fuel > 0 && Math.hypot(q.x - t.x, q.y - t.y) < 52) lit = 1; t.GAT_lit = clamp((t.GAT_lit || 0) + (lit ? dt / .9 : -dt / 2), 0, 1); GAT_shows(t, t.GAT_lit * 3, nearestHero(t.x, t.y)); } });

/* ---------- how Codex and Dan do it ----------
 * The engine's two words (section 34) for their bodies: bear, 0 to 1 the gate from the floor to over his head, 1 to 2 out from under it; winch, how often the handle has gone round, 8.4 ahead of him and 14 up, 4.2 out */
{
  const at = v => { const T = [[0, 5.5, 3], [.12, 5.4, 3.4], [.2, 5, 5], [.3, 4.8, 10.5], [.45, 4.4, 15.4], [.6, 3.8, 17.3], [.8, 1.8, 24.3], [1, 1.2, 27.4]]; for (let i = 1; i < T.length; i++) if (v <= T[i][0]) { const u = (v - T[i - 1][0]) / (T[i][0] - T[i - 1][0]); return [lerp(T[i - 1][1], T[i][1], u), lerp(T[i - 1][2], T[i][2], u)]; } return [1.2, 27.4]; };
  def('moves', 'bear', { entry: 'bear', state: { bear: .7, strain: .4 }, secs: .5, gives: 'none', rate: [22, 12], rank: 4, instead: ['push', 'hold', 'pose', 'lean', 'crouch'], much: () => 1, like: v => (v < .5 ? { pose: 'crouch' } : { pose: 'cheer' }),
    codex(x, t, s, rig) { const v = Math.min(x, 1), [a, z] = at(v), e = +s.strain || 0, n = Math.sin(rig.t * 31) * e * .5; if (x > 1) { const u = x - 1; return { z: lerp(15, 20, u), tilt: [.9 * Math.sin(Math.PI * Math.min(1, u * 1.2)), 0], shut: .7 * (1 - u), wide: .2 * u, L: [lerp(1.5, 7, u), 7, lerp(27, 17, u)], R: [lerp(1.5, 7, u), 7, lerp(27, 17, u)], palm: [.3, 0, 1], gripL: .2, nod: .3 * (1 - u), leaves: [-4 + 6 * u, 3, 0], quick: 4 }; }
      return { z: lerp(9.5, 16.5, clamp((v - .1) / .8, 0, 1)) + n, at: [-3 + 2 * v, 0], tilt: [.5 - .5 * v, 0], shut: .55 + .3 * e, wide: .1, L: [a, 5.2, z + n], R: [a, 5.2, z + n], palm: [.2, 0, 1], gripL: v < .5 ? .9 : .2, gripR: v < .5 ? .9 : .2, quill: [.2, .9, .3], nod: .35 - .6 * v, leaves: [-3 + 5 * v, 2 + 3 * e, 1], halo: [2 * v, 3 + 6 * e, 0], quick: 5 }; },
    dan(x, t, s, rig) { const v = Math.min(x, 1), [a, z] = at(v), e = +s.strain || 0, n = Math.sin(rig.t * 29) * e * .4; if (x > 1) { const u = x - 1; return { z: lerp(9, 13, u), at: [2 * u, 0], tilt: [lerp(.9, .5, u), 0], L: [lerp(4, 8, u), 6, lerp(22, 12, u), 20, 30], R: [lerp(4, 8, u), 6, lerp(22, 12, u), 20, 30], jaw: .5, tail: [4, 0, .4], nod: .2 }; }
      return { z: lerp(7, 14.5, clamp((v - .1) / .8, 0, 1)) + n, at: [-2.5 + 1.5 * v, 0], tilt: [lerp(.85, -.1, v), 0], L: [a + .5, 5, z - 1 + n, lerp(-30, 60, v), 20], R: [a + .5, 5, z - 1 + n, lerp(-30, 60, v), 20], footL: [3 + 2 * v, 5.5, 0], footR: [-3 - 2 * v, 5.5, 0], nod: .3 - .8 * v, jaw: .3 + .6 * e, tail: [2 + 6 * v, 0, e], heave: e }; } });
  const crank = x => { const a = (Math.abs(x) % 1) * TAU; return [8.4 + 4.2 * Math.sin(a), 14 + 4.2 * Math.cos(a), Math.sin(a), Math.cos(a)]; };
  def('moves', 'winch', { entry: 'winch', state: { winch: .3, strain: .3 }, secs: .5, gives: 'none', rate: [14, 10], rank: 4, instead: ['push', 'hold', 'pose', 'lean', 'crouch', 'reach'], much: () => 1, like: { reach: true },
    codex(x, t, s) { const [a, z, f, u] = crank(x), wheel = s.winchBy === 'wheel'; return { z: 15 + 1.8 * u, at: [-1.5 + 1.5 * f, 0], tilt: [.32 + .2 * f - .1 * u, 0], shut: .1 - .25 * f, wide: .25, L: [a, wheel ? 6 : 2.4, z + .6], R: [a, wheel ? 6 : 2.4, z - .6], palm: [1, 0, -.2], gripL: 1, gripR: 1, quill: [0, .9, .4], nod: .25 - .1 * u, leaves: [2 * f, 3, 1], halo: [1, 3 + 2 * f, .1 * f], quick: 4 }; },
    dan(x, t, s) { const [a, z, f, u] = crank(x), wheel = s.winchBy === 'wheel'; return { z: 10.6 + 1.4 * u, at: [-2 + 1.6 * f, 0], tilt: [.62 + .22 * f - .08 * u, 0], L: [a - .6, wheel ? 6 : 2.6, z + .5, 10 - 20 * f, 14], R: [a - .6, wheel ? 6 : 2.6, z - .5, 10 - 20 * f, 14], footL: [3.5, 5.4, 0], footR: [-3.5, 5.4, 0], nod: .25, jaw: .25 + .15 * f, tail: [3 - 2 * f, 0, .3], heave: .4 }; } });
}

/* ---------- for a shared world (17-hands.js, 5) ---------- */
netFile({
  local: { thing: ['GAT_gate.z', 'GAT_gate.v', 'GAT_gate.wob', 'GAT_lever.a', 'GAT_plate.run', 'GAT_plate.off', 'GAT_windlass.turn', 'GAT_seal.down', 'GAT_seal.pulse', 'GAT_seal.got'] },
  things: {
    GAT_gate: { read: t => [t.to, t.shut ? 1 : 0, t.fast ? 1 : 0], put(t, r) { if (r[0] !== t.to) { if (r[0]) GAT_opens(t); else GAT_drops(t); } t.fast = !!r[2]; GAT_bars(t, ED.L, !!r[1]); }, step(t, dt, L0) { GAT_step(t, dt, L0 || ED.L); } },
    GAT_lever: { read: t => t.st, put(t, r) { if (r !== t.st) GAT_throws(t, null); }, step(t, dt) { t.update(dt); } },
    GAT_plate: { read: t => t.st, put(t, r) { if (r && !t.st) GAT_sinks(t, null); else if (!r && t.st) GAT_rises(t); }, step(t, dt) { GAT_plateStep(t, dt); } },
    GAT_windlass: { read: t => t.st, put(t, r) { t.st = r ? 1 : 0; }, step(t, dt) { t.update(dt); } },
    GAT_seal: { read: t => [t.n, t.st ? 1 : 0], put(t, r) { if (r[1] && !t.st) { t.n = t.need; GAT_unseals(t); } else if (!t.st && r[0] !== t.n) GAT_burns(t, Math.min(r[0], t.need - 1)); }, step(t, dt, L0) { GAT_sealStep(t, dt, L0 || ED.L); } }
  },
  makers: { GAT_spark: [() => GAT_spark, f => { GAT_spark = f; }] }
});
/* a handle for tests and tools (window.__ed is set up by 99-start.js) */
window.__edGates = { GAT, REG: REG.deeds, gate: GAT_gate, opens: GAT_opens, drops: GAT_drops, shut: GAT_shut, side: GAT_side, held: GAT_held, heaves: GAT_heaves, lever: GAT_lever, throws: GAT_throws, plate: GAT_plate, weighs: GAT_weighs, windlass: GAT_windlass, seal: GAT_seal, feeds: GAT_feeds, shows: GAT_shows, listens: GAT_listens, sign: GAT_sign, stone: GAT_stone };
