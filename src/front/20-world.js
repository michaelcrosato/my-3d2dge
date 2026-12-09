/* ---------- the world: the map from the plan, its floor and walls, the stations, the signs (A2: plain; A3 and A4 dress it) ----------
 * The rooms, doors and slots are the plan's (10-plan.js): every cell outside them is void, drawn in the background's
 * color and walked by nobody. The floor and walls are the stress test's rune hall (src/stress.game.js:43-66): its
 * stones, its rune circle and its wall, type 1, cut down to 7 between the camera and the floor in every view */
const P = plan(PLAY.labs ? PLAY.labs.data : { sections: [] }, PLAY.labs ? PLAY.labs.cards : []);
const PAL = { stones: ['#4b4559', '#554f64', '#433e51', '#5d566c'].map(E.hex), mortar: E.hex('#221e2b'), hi: E.hex('#6f6782'), lo: E.hex('#322d3e'), speck: E.hex('#2a2634') };
const RUNE = [...E.hex('#2f7f82'), .45], RUNE_HI = [...E.hex('#6fd6cc'), 1], VOID = E.hex(BG);
const WALLS = { 1: { h: 46, cut: true, cutH: 7, top: '#57506a', side: '#3d3750', line: '#2a2538', course: 8 } };
/** is the cell inside the Rune Hall (its walls included)? */
const inHall = (cx, cy) => cx >= HALL.x0 && cx <= HALL.x1 && cy >= HALL.y0 && cy <= HALL.y1;
/** is the cell void (outside every room, door and wall)? */
const isVoid = (cx, cy) => cx < 0 || cy < 0 || cx >= P.w || cy >= P.h || (!P.floor[cy * P.w + cx] && !P.cells[cy * P.w + cx]);
const C0 = at(CIRCLE.cx, CIRCLE.cy);
/** the floor's color at a world point: the stress test's flagstones, and in the Hall its rune circle (its rings, spokes
 *  and glyphs) */
function floorTex(x, y) {
  const cx = Math.floor(x / T), cy = Math.floor(y / T);
  if (isVoid(cx, cy)) return VOID;
  if (inHall(cx, cy)) {
    const dx = x - C0.x, dy = y - C0.y, d = Math.hypot(dx, dy);
    if (Math.abs(d - 54) < .8 || Math.abs(d - 43) < .6) return RUNE;
    if (d > 43 && d < 54) {
      const a = (Math.atan2(dy, dx) / (2 * Math.PI) + 1) * 16, k = a % 1;
      if (k < .05) return RUNE;
      if (Math.abs(d - 48.5) < 2 && E.hash2(Math.floor(a), Math.floor(d * .5)) > .35 && ((Math.floor(x) + Math.floor(y)) & 1)) return RUNE_HI;
    }
    if (d < 3) return RUNE_HI;
  }
  return E.tex.flagstone(x, y, PAL);
}
const map = new E.TileMap({ w: P.w, h: P.h, tile: T, cells: P.cells, blocked: P.blocked, types: WALLS, floorTex, chunks: true });   // (chunks: past 128 x 128 cells only, by default)
game.cam.bounds = v => map.bounds(v);

/* ---------- the words on the floor: the signs and the stations' names ---------- */
/** a section of the list by its id (labs.json, as the list's script read it) */
const sectionOf = id => (PLAY.labs ? PLAY.labs.data.sections : []).find(S => S.id === id) || null;
/** a section's title, as its labs.* line */
const sectionTitle = id => { const S = sectionOf(id); return S ? say('labs.section.' + S.id + '.title', null, S.title) : ''; };
/** a wing's name */
const WING_EN = { board: 'The Notice Board', road: 'The road', forge: 'The Forge', vault: 'The Vault', workshop: 'The Workshop', annex: 'The Annex', hall: 'The Rune Hall' };
const wingName = w => say('front.wing.' + w, null, WING_EN[w]);
/** a sign's words: its section's title (the road's, a section's in the Annex), else its wing's name */
const signWords = s => s.section ? sectionTitle(s.section) : wingName(s.wing);
/** a station's line id stem: labs.<section>.<slug> (tools/lines.mjs labsLines) */
const lineOf = s => 'labs.' + s.section + '.' + s.slug;
/** a station's title, as its labs.* line; the Board's and the waystone's, theirs */
const titleOf = p => p.key === 'board' ? sectionTitle('check') : p.key === 'waystone' ? say('front.waystone', null, 'The waystone') : say(lineOf(p) + '.title', null, p.entry.title);

/* ---------- the stations: each a thing on its cell, its ring on the floor before it, the near one's name above it, and
 * a ! over each with a note still to try (A4 and A6 dress them; every one is picked by a click or a tap: pick) ---------- */
const PROP = {
  board: (r, p) => r.prop('sign', p.px, p.py, 0, { size: 1.6, pick: p.key }), waystone: (r, p) => r.prop('crystal', p.px, p.py, 0, { size: 1.5, color: '#6fd6cc', pick: p.key }),
  gate: (r, p) => r.prop('door', p.px, p.py, 0, { size: 2, pick: p.key }), milestone: (r, p) => r.prop('pillar', p.px, p.py, 0, { size: .5, pick: p.key }),
  anvil: (r, p) => r.shape('anvil', p.px, p.py, 0, { pick: p.key }), great: (r, p) => r.shape('anvil', p.px, p.py, 0, { scale: 1.6, pick: p.key }),
  rift: (r, p) => r.prop('crystal', p.px, p.py, 0, { pick: p.key }), fargate: (r, p) => r.prop('door', p.px, p.py, 0, { size: 1.6, pick: p.key }),
  bench: (r, p) => r.shape('table', p.px, p.py, 0, { pick: p.key }), scaffold: (r, p) => r.shape('fence', p.px, p.py, 0, { pick: p.key }),
  plinth: (r, p) => r.shape('crate', p.px, p.py, 0, { pick: p.key })
};
/** how tall each thing stands (world units, about): its ! and its name just above it, so each reads as its own */
const TALL = { board: 24, waystone: 24, gate: 38, milestone: 20, anvil: 12, great: 19, rift: 20, fargate: 32, bench: 12, scaffold: 12, plinth: 14 };
function drawWorld(r) {
  map.drawFloor(r); map.queueWalls(r);
  const near = F.near(), marked = markedPlaces();
  r.decal(() => { for (const p of P.places) r.groundRing(p.x, p.y, 7, RUNE_HI, p.key === near ? .95 : .35); }, { emissive: .6 });
  for (const p of P.places) {
    PROP[p.kind](r, p);
    if (marked.has(p.key)) r.marker(p.px, p.py, TALL[p.kind], { label: '!', color: '#ffcc55', offscreen: false });
  }
  for (const s of P.signs) { const x = (s.cx + .5) * T, y = (s.cy + .5) * T; r.prop('sign', x, y, 0, { size: 1.2 }); r.textAt(x, y, 26, signWords(s), '#f1e4c8', { shadow: BG, outline: false }); }
  const p = near && P.placeOf[near]; if (p) r.textAt(p.px, p.py, TALL[p.kind] + (marked.has(p.key) ? 18 : 8), titleOf(p), '#fff3d6', { shadow: BG, outline: false });
}
