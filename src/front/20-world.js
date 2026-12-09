/* ---------- the world: the map, its floor and walls (A1: the Rune Hall alone, plain, and its first sign) ----------
 * 74 x 62 cells in Emberdeep's iso view; every cell outside a room is void, drawn in the background's color and walked
 * by nobody. The Rune Hall's floor and walls are the stress test's rune hall (src/stress.game.js:43-66): its stones, its
 * rune circle and its wall, type 1, cut down to 7 between the camera and the floor in every view */
const PAL = { stones: ['#4b4559', '#554f64', '#433e51', '#5d566c'].map(E.hex), mortar: E.hex('#221e2b'), hi: E.hex('#6f6782'), lo: E.hex('#322d3e'), speck: E.hex('#2a2634') };
const RUNE = [...E.hex('#2f7f82'), .45], RUNE_HI = [...E.hex('#6fd6cc'), 1], VOID = E.hex(BG);
const WALLS = { 1: { h: 46, cut: true, cutH: 7, top: '#57506a', side: '#3d3750', line: '#2a2538', course: 8 } };
/** is the cell inside the Rune Hall (its walls included)? */
const inHall = (cx, cy) => cx >= HALL.x0 && cx <= HALL.x1 && cy >= HALL.y0 && cy <= HALL.y1;
const cells = new Array(MW * MH).fill(0), blocked = new Uint8Array(MW * MH);
for (let cy = 0; cy < MH; cy++) for (let cx = 0; cx < MW; cx++) {
  const i = cy * MW + cx;
  if (!inHall(cx, cy)) blocked[i] = 1;
  else if (cx === HALL.x0 || cx === HALL.x1 || cy === HALL.y0 || cy === HALL.y1) cells[i] = 1;
}
const SIGNS = [Object.assign(at(31, 42), { section: 'line' })];   // (the signs, below)
for (const s of SIGNS) blocked[Math.floor(s.y / T) * MW + Math.floor(s.x / T)] = 1;   // (walked around, never through)
const C0 = at(CIRCLE.cx, CIRCLE.cy);
/** the floor's color at a world point: the stress test's flagstones and rune circle (its rings, spokes and glyphs) */
function floorTex(x, y) {
  if (!inHall(Math.floor(x / T), Math.floor(y / T))) return VOID;
  const dx = x - C0.x, dy = y - C0.y, d = Math.hypot(dx, dy);
  if (Math.abs(d - 54) < .8 || Math.abs(d - 43) < .6) return RUNE;
  if (d > 43 && d < 54) {
    const a = (Math.atan2(dy, dx) / (2 * Math.PI) + 1) * 16, k = a % 1;
    if (k < .05) return RUNE;
    if (Math.abs(d - 48.5) < 2 && E.hash2(Math.floor(a), Math.floor(d * .5)) > .35 && ((Math.floor(x) + Math.floor(y)) & 1)) return RUNE_HI;
  }
  return d < 3 ? RUNE_HI : E.tex.flagstone(x, y, PAL);
}
const map = new E.TileMap({ w: MW, h: MH, tile: T, cells, blocked, types: WALLS, floorTex, chunks: true });   // (chunks: past 128 x 128 cells only, by default)
game.cam.bounds = v => map.bounds(v);

/* ---------- the signs: a sign's words are a line (A1: one, the road's, read from the list's own prose, at the circle's
 * north edge, toward the road); each stands on its own cell, blocked (above) ---------- */
/** a section of the list by its id (labs.json, as the list's script read it) */
const sectionOf = id => (PLAY.labs ? PLAY.labs.data.sections : []).find(S => S.id === id) || null;
/** a sign's words: its section's title, as a labs.* line */
const signWords = s => { const S = sectionOf(s.section); return S ? say('labs.section.' + S.id + '.title', null, S.title) : ''; };
function drawWorld(r) {
  map.drawFloor(r); map.queueWalls(r);
  for (const s of SIGNS) { r.prop('sign', s.x, s.y, 0, { size: 1.2 }); r.textAt(s.x, s.y, 26, signWords(s), '#f1e4c8', { shadow: BG, outline: false }); }
}
