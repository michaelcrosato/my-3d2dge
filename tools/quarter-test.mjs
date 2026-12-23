// The Lantern Quarter (src/emberdeep/56-town.js, its rooms 57-quarter.js; git show c90d6af:docs/HANDOFF-MUSEUM.md, section 5): Emberhold at
// 64 cells and the houses you walk into. Each group names the part that added it:
//   1. the town (M1): Emberhold 64 x 40, its east wall at x 63 (the low front), the old east wall's line open but for the
//      archway's two gate pillars; each townsperson's round walked whole (every step of it reached) and every body (the
//      people, Duchess, the cat) inside the old 48 x 40 through six minutes of the town's life; the archway's gap and the
//      lane walkable from the plaza to the square; each door's ENTER reached from the plaza, its prompt (USE's word Enter)
//      at its step; no two of the quarter's things on one cell, none on a wall, the lane or a door's step; the same town
//      built twice; the quarter drawn in every view
//   2. going in and out (M1): for each house, ENTER at its door builds its room (ED.mode town, ED.L.inside the house,
//      the HUD's line its name), the hero just inside the door facing in, saved, no foe, the town's song muffled, the
//      pause menu without the portal; walking out through the door, and USE at it (Leave), each back in Emberhold on that
//      door's step facing out, saved again, the song whole; the room drawn in every view; #museum and #workshop just inside
//      the door; a new game's intro saying where the quarter is
//   3. the museum (M2): an exhibit for each of the list's road entries in its order (numbered, its diorama by its
//      entry), and the Waystone Hall's; USE (View) at each, its panel's words its entry's, PLAY and its links the
//      list's own addresses (the page's file standalone; the play file's route in the play file, as its list links),
//      none for history (the Waystone Hall, and the early demos whose pages retired: their plaques say so, and
//      their list's cards have no link); the panel closed by Esc, by BACK and by a tap outside, its focus moved by the arrows and
//      pressed by Enter; at a phone's size (touch), a laptop's and a TV's it fits the screen, every button drawn and,
//      on touch, a finger tall; Wren on her tour, greeting, telling the road in its order; the dioramas on game time
//      (900 sixtieths at 60 and at 120 Hz: the same state), drawn in every view; a stretched list (12 more): five in
//      the hall, the rest in the annex through its arch, every exhibit's View reached on foot, and back; a copy that
//      stands alone (52in1's own, D148): no PLAY and no links, its words saying where the page is, the Help naming the
//      play file in place of Every page
//   4. the routes (M2): #quarter (the archway's mouth, facing up the lane); #at/<key> for each exhibit (before it,
//      facing it, its panel open); each road page's way home #<its id> (before its exhibit, nothing open; history has none), the one a
//      PLAY was pressed at first; each before any save (a quiet new hero: no intro) and with one (continued)
//   5. the Workshop (M3): its stations by the page each opens (the great anvil the 2D kit's, the door the first 3D kit's; the Tools:
//      the Playground's mannequin, the Asset Lab's shelf, the Mocap Lab's stage) and the Notice Board, each's View (Read) reached;
//      every other kit folded, its panel at its host's by #at/<key>; the inbox (#check, and Read at the Board): its pages,
//      a note's panel, its PLAY marking it tried (the hall's key and hash), the mark kept across a reload and taken back
//      by Mark untried, marks the hall set shown tried; Copy a note's box where the clipboard refuses, where there is
//      none, and in a recorded session, its text the note's title, the build and its route, closed by Escape; the
//      Board's amber while a note waits; the anvil's sparks at a swing; each station's page's way home; every view
//   6. the play file's home (M4, D139): the root boots Emberdeep, its title the first paint (from the file and served),
//      its TO CHECK (below the GALLERY) the Notice Board's inbox, no EVERY PAGE (the list is Settings' and the town's:
//      D259), neither in Emberdeep's own page; the list at ?list (where the game's Every page goes),
//      #list and a section's #id (no engine); a broken boot (Emberdeep throwing, or never stepping once its boot ends:
//      the boot's own steps take as long as they take) back to the list, at the section its address named; the home
//      opened before the rest of the file has come (D251); the head's lines (every word of the list's prose a labs.*
//      line); every carried page's way home ?#<id> at its place, nothing open; PLAY's #at/<key> (the browser's Back to
//      the panel) and its ?lang= there and back, and EVERY PAGE's and the list's links' ?lang=; the hall's old addresses
//      (#hall, #gate, #board, #board/<slug>, #wing/road, #wing/forge)
//   7. the words (M5, D140): the quarter's lines file in the head's block, every id the code reads in it; under
//      ?lang=en-XA (every line bracketed and accented) every word of the panels (an exhibit's, a note's, a folded kit's,
//      the inbox, Copy a note's box), the signs and plates, the uses' prompts and Wren's is a line
// Usage: node tools/quarter-test.mjs [page.html]   (run node tools/build.mjs first; CHROMIUM_PATH picks a browser).
// Exit code 1 on a failure.
import { chromium } from './browser.mjs';
import { resolve, join } from 'node:path';
import { createServer } from 'node:http';
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { pathToFileURL, fileURLToPath } from 'node:url';

const PAGE = pathToFileURL(resolve(process.argv[2] || 'examples/emberdeep.html')).href, T0 = Date.now();
const failures = [], ok = m => console.log('  ok   ' + m), fail = m => { failures.push(m); console.log('  FAIL ' + m); };
const check = (cond, good, bad) => cond ? ok(good) : fail(bad || good);
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
const VIEWS = ['iso', 'threequarter', 'topdown', 'brawler'];
/** a fresh page (its own storage) at a link, the game in its scene; its errors collected */
async function open(hash, viewport = { width: 1280, height: 720 }, o = {}) {
  const ctx = await browser.newContext(Object.assign({ viewport }, o.ctx || {})), page = await ctx.newPage(), errors = [];
  if (o.init) await page.addInitScript(o.init);
  page.on('pageerror', e => errors.push('page error: ' + (e && e.message || e)));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto((o.url || PAGE) + (o.query || '') + (hash ? '#' + hash : ''));
  // (the title has no ED.hero until a game starts: it stands ready once its hall is built; before the attract mode
  // left alone 10 s plays its clips, 91-attract.js, this waited for the old 28 s demo's hero)
  await page.waitForFunction(() => window.__ed && __ed.ED.L && __ed.ED.L.map && ((__ed.ED.mode === 'title' && !__ed.ED.staged) || (__ed.ED.hero && __ed.ED.hero.rig)), null, { timeout: 60000 });
  await page.waitForTimeout(400);
  const close = async what => { const ge = await page.evaluate(() => __ed.game.errors.map(e => e.where + ': ' + e.message)).catch(() => []), all = errors.concat(ge); check(!all.length, what + ': no page or game error', what + ': ' + all.slice(0, 4).join(' | ')); await ctx.close(); };
  return { page, close };
}
/** the town's state a check reads: the place, the hero, the save as stored, the song's layers */
const state = page => page.evaluate(() => {
  const e = __ed, h = e.ED.hero, L = e.ED.L, s = My3D2dge.store.get(e.characterSaveKey(h.character)), song = e.game.audio.song;
  return { mode: e.ED.mode, inside: L.inside || null, emberhold: !!L.emberhold, where: L.where, x: h.x, y: h.y, facing: h.facing, start: L.start, foes: e.ED.foes.length, saved: s ? s.gold : null,
    vols: song ? song.vols.slice() : null, prompt: e.UI.prompt, verb: e.UI.promptVerb, leaving: !!L.leaving };
});
/** what the game draws in one frame: every string E.font writes (the HUD, the panels, the notices) */
const drawn = page => page.evaluate(() => {
  const F = My3D2dge.font, t0 = F.text, seen = []; F.text = function (g, s, ...a) { seen.push(String(s)); return t0.call(this, g, s, ...a); };
  try { __ed.game.advance(1 / 60, { draw: true }); } finally { F.text = t0; }
  return seen;
});
const near = (a, b, d = 1) => Math.abs(a - b) <= d, angOff = (a, b) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));

console.log('1. the town');
{
  const { page, close } = await open('town');
  const shape = await page.evaluate(() => {
    const L = __ed.ED.L, Q = L.quarter, W = L.w, H = L.h, c = (x, y) => L.cells[y * W + x];
    const house = (x, y) => Q.houses.find(Hs => x >= Hs.x0 && x <= Hs.x1 && y >= Hs.y0 && y <= Hs.y1);   // (the Hall of the Road stands across the old line at the north)
    return { W, H, mapW: L.map.w, east: Array.from({ length: H - 2 }, (_, i) => c(W - 1, i + 1)).every(v => v === 2), corners: [c(W - 1, 0), c(W - 1, H - 1)],
      oldLine: Array.from({ length: H - 2 }, (_, i) => [i + 1, c(Q.oldW - 1, i + 1)]).filter(([y, v]) => v && !house(Q.oldW - 1, y)), across: Q.houses.filter(Hs => Hs.x0 <= Q.oldW - 1 && Hs.x1 >= Q.oldW - 1).map(Hs => Hs.id), oldW: Q.oldW, arch: Q.arch };
  });
  check(shape.W === 64 && shape.H === 40 && shape.mapW === 64, 'Emberhold is 64 x 40 cells (the old 48, and 16 east of them)', `Emberhold is ${shape.W} x ${shape.H} (its map ${shape.mapW} wide)`);
  check(shape.east && shape.corners[0] === 1 && shape.corners[1] === 2, 'the east wall stands at x 63, the low front (type 2), the north corner the back wall\'s', `the east wall at x 63: ${shape.east}, its corners ${shape.corners}`);
  check(JSON.stringify(shape.oldLine) === JSON.stringify(shape.arch.cy.map(y => [y, 3])) && shape.arch.cx === shape.oldW - 1, `the old east wall's line (x ${shape.oldW - 1}) open but for the archway's two gate pillars (type 3) at rows ${shape.arch.cy.join(' and ')}${shape.across.length ? ' (and the house built across it: ' + shape.across.join(', ') + ')' : ''}`, 'the old east wall\'s line holds ' + JSON.stringify(shape.oldLine));

  // every townsperson's round: six minutes of the town's life, the hero parked in the quarter, away from everyone
  const life = await page.evaluate(() => {
    const e = __ed, L = e.ED.L, h = e.ED.hero, U = 16, park = () => { h.x = 984; h.y = 300; h.vx = h.vy = 0; };
    const start = Object.fromEntries(L.npcs.map(n => [n.id, n.k || 0])), far = {}, bodies = () => [...L.npcs.map(n => ({ id: n.id, x: n.x, y: n.y, r: n.r || 5 })), ...L.things.filter(t => t.kind === 'chicken' || t.kind === 'cat').map(t => ({ id: t.kind, x: t.x, y: t.y, r: t.r || 4 }))];
    park();
    for (let s = 0; s < 360; s++) { e.game.advance(1); park(); for (const b of bodies()) { const f = far[b.id] || (far[b.id] = { x: -1e9, y: -1e9 }); f.x = Math.max(f.x, b.x + b.r); f.y = Math.max(f.y, b.y + b.r); } }
    return { limX: L.quarter.oldW * U, limY: L.h * U, far, rounds: L.npcs.filter(n => n.S.steps).map(n => ({ id: n.id, steps: n.S.steps.length, walked: (n.k || 0) - start[n.id] })), npcs: L.npcs.length };
  });
  check(life.npcs === 7, `the seven townsfolk in town (${life.npcs})`);
  for (const R of life.rounds) check(R.walked >= R.steps, `${R.id}'s round walked whole in six minutes: ${R.walked} steps of a round of ${R.steps}`, `${R.id} walked ${R.walked} steps of a round of ${R.steps} in six minutes`);
  const out = Object.entries(life.far).filter(([, f]) => f.x > life.limX || f.y > life.limY);
  check(!out.length && Object.keys(life.far).length >= 9, `every body inside the old 48 x 40 the whole time (${Object.entries(life.far).map(([id, f]) => id + ' ' + Math.round(f.x)).join(', ')}: all under x ${life.limX})`, 'past the old town: ' + JSON.stringify(out));

  // walkable: a 4-unit grid where a body of the hero's size fits (no wall cell within 5, no solid thing within its
  // radius and 5; the people left out, as they move), walked from the plaza
  const walk = await page.evaluate(() => {
    const L = __ed.ED.L, M = L.map, Q = L.quarter, U = 16, G = 4, R = 5, GW = L.w * U / G, GH = L.h * U / G;
    const solids = L.things.filter(t => t.solid && !t.dead && t.kind !== 'npcBody' && t.r > 0);
    const wall = (x, y) => { for (let cy = Math.floor((y - R) / U); cy <= Math.floor((y + R) / U); cy++) for (let cx = Math.floor((x - R) / U); cx <= Math.floor((x + R) / U); cx++) { const c = M.cell(cx, cy); if (c === 0 && !M.blocked[cy * L.w + cx]) continue; const nx = Math.max(cx * U, Math.min(x, cx * U + U)), ny = Math.max(cy * U, Math.min(y, cy * U + U)); if (Math.hypot(x - nx, y - ny) < R) return true; } return false; };
    const free = (x, y) => !wall(x, y) && !solids.some(t => Math.hypot(t.x - x, t.y - y) < t.r + R);
    const seen = new Uint8Array(GW * GH), q = [], idx = (x, y) => Math.floor(y / G) * GW + Math.floor(x / G);
    const s = idx(L.start.x, L.start.y); seen[s] = 1; q.push(s);
    while (q.length) { const i = q.shift(), gx = i % GW, gy = (i - gx) / GW; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = gx + dx, ny = gy + dy; if (nx < 0 || ny < 0 || nx >= GW || ny >= GH) continue; const j = ny * GW + nx; if (seen[j] || !free((nx + .5) * G, (ny + .5) * G)) continue; seen[j] = 1; q.push(j); } }
    const reach = (x, y) => !!seen[idx(x, y)] || [[G, 0], [-G, 0], [0, G], [0, -G]].some(([a, b]) => seen[idx(x + a, y + b)]);   // (a point, or the grid square beside it)
    const gap = []; for (let y = Q.arch.y0 + R; y <= Q.arch.y1 - R; y += G) gap.push([Q.arch.x, y, free(Q.arch.x, y), reach(Q.arch.x, y)]);
    const lane = []; for (let i = 0; i + 1 < Q.lane.p.length; i++) { const [a, b] = [Q.lane.p[i], Q.lane.p[i + 1]], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 8); for (let k = 0; k <= n; k++) { const x = a[0] + (b[0] - a[0]) * k / n, y = a[1] + (b[1] - a[1]) * k / n; lane.push([Math.round(x), Math.round(y), reach(x, y)]); } }
    const doors = Q.houses.map(H => { const x = H.door.at, y = (H.y1 + 1) * U + 8; return { id: H.id, x, y, reach: reach(x, y) }; });
    return { gap, lane, doors };
  });
  check(walk.gap.length > 4 && walk.gap.every(g => g[2] && g[3]), `the archway's gap walkable, reached from the plaza (${walk.gap.length} points between its pillars)`, 'the archway\'s gap: ' + JSON.stringify(walk.gap.filter(g => !g[2] || !g[3])));
  check(walk.lane.every(p => p[2]), `the lane walkable from the plaza, its whole length (${walk.lane.length} points up to the square)`, 'the lane cut off at ' + JSON.stringify(walk.lane.filter(p => !p[2]).slice(0, 5)));
  for (const D of walk.doors) check(D.reach, `${D.id}'s door step reached from the plaza (${D.x}, ${D.y})`, `${D.id}'s door step (${D.x}, ${D.y}) not reached from the plaza`);
  // at each door's step: USE's prompt is its ENTER, and the touch button's word Enter
  for (const D of walk.doors) {
    const p = await page.evaluate(({ x, y }) => { const h = __ed.ED.hero; h.x = x; h.y = y; h.vx = h.vy = 0; __ed.game.advance(2 / 60); return { prompt: __ed.UI.prompt, verb: __ed.UI.promptVerb, use: (__ed.ED.L.uses.find(u => u.house && Math.hypot(u.x - h.x, u.y - h.y) < u.r) || {}).house }; }, D);
    check(p.verb === 'Enter' && /Enter the /.test(p.prompt || '') && p.use === D.id, `${D.id}: at its step USE says "${(p.prompt || '').replace('{key:interact} ', '')}", the touch button Enter`, `${D.id}: at its step the prompt is ${JSON.stringify(p)}`);
  }

  // the quarter's things: each solid one on a cell of its own, none on a wall, the lane or a door's step and its approach
  const things = await page.evaluate(() => {
    const L = __ed.ED.L, Q = L.quarter, U = 16, x0 = (Q.oldW - 1) * U - 8, solid = L.things.filter(t => t.solid && t.kind !== 'npcBody' && t.r > 0 && t.x >= x0 && t.x < L.w * U && t.y < L.h * U);   // (inside the walls: not the outskirts' bushes)
    const seg = (x, y) => { let d = 1e9; for (let i = 0; i + 1 < Q.lane.p.length; i++) { const [a, b] = [Q.lane.p[i], Q.lane.p[i + 1]], vx = b[0] - a[0], vy = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * vx + (y - a[1]) * vy) / (vx * vx + vy * vy))); d = Math.min(d, Math.hypot(x - a[0] - vx * t, y - a[1] - vy * t)); } return d; };
    const cells = {}, onWall = [], onLane = [], onStep = [];
    for (const t of solid) {
      const c = Math.floor(t.y / U) * L.w + Math.floor(t.x / U); (cells[c] = cells[c] || []).push(t.kind + '@' + Math.round(t.x) + ',' + Math.round(t.y));
      if (L.cells[c]) onWall.push(t.kind);
      if (seg(t.x, t.y) < Q.lane.w / 2 + t.r) onLane.push(t.kind + '@' + Math.round(t.x) + ',' + Math.round(t.y));
      for (const H of Q.houses) { const sx = H.door.at, sy = (H.y1 + 1) * U; if (Math.abs(t.x - sx) < 8 + t.r + 5 && t.y > sy && t.y < sy + 40 + t.r) onStep.push(t.kind + ' before ' + H.id); }   // (a body's way to the door from the south)
    }
    return { n: solid.length, shared: Object.values(cells).filter(v => v.length > 1), onWall, onLane, onStep };
  });
  check(things.n >= 20 && !things.shared.length, `the quarter's ${things.n} solid things each on a cell of its own`, 'things sharing a cell: ' + JSON.stringify(things.shared));
  check(!things.onWall.length && !things.onLane.length && !things.onStep.length, 'none on a wall, on the lane, or before a door', 'on a wall ' + things.onWall + '; on the lane ' + things.onLane + '; before a door ' + things.onStep);

  // the same town built twice: its cells, its things where they stand (what moves left out), props and uses
  const twice = await page.evaluate(() => {
    const sig = L => JSON.stringify([L.w, L.h, Array.from(L.cells), L.things.filter(t => !['npcBody', 'chicken', 'cat'].includes(t.kind)).map(t => [t.kind, t.x, t.y, t.r || 0, !!t.solid]), L.props.map(p => [p.name || p.shape, p.x, p.y]), (L.uses || []).map(u => [u.label, u.x, u.y, u.r])]);
    const a = sig(__ed.TOWN.build()), b = sig(__ed.TOWN.build()); return { same: a === b, n: a.length };
  });
  check(twice.same, `the same town built twice (${twice.n.toLocaleString('en-US')} characters of cells, things, props and uses)`, 'two builds of the town differ');

  // the quarter drawn in every view: the square, the archway, the lane's foot
  const views = await page.evaluate(V => { const e = __ed, h = e.ED.hero, out = []; for (const v of V) { e.game.setView(v); for (const [x, y] of [[870, 190], [790, 392], [880, 470]]) { h.x = x; h.y = y; e.game.cam.snap = true; e.game.advance(1 / 60, { draw: true }); e.game.advance(1 / 60, { draw: true }); } out.push(v + ' ' + e.game.stats.items); } e.game.setView('iso'); return { out, errors: e.game.errors.length }; }, VIEWS);
  check(!views.errors, 'the quarter drawn in every view (' + views.out.join(', ') + ' items)', 'drawing the quarter: ' + views.errors + ' errors');
  await close('the town');
}

console.log('2. going in and out');
for (const id of ['museum', 'workshop']) {
  const { page, close } = await open('town');
  const H = await page.evaluate(id => { const Q = __ed.ED.L.quarter.houses.find(q => q.id === id); return Q && { name: Q.name, x: Q.door.at, y: (Q.y1 + 1) * 16 }; }, id);
  // to its step, and ENTER
  await page.evaluate(({ x, y }) => { const h = __ed.ED.hero; h.x = x; h.y = y + 8; h.vx = h.vy = 0; h.facing = -Math.PI / 2; h.gold = 4321; }, H);
  await page.waitForFunction(() => __ed.UI.promptVerb === 'Enter', null, { timeout: 5000 }).catch(() => {});
  await page.keyboard.press('KeyE');
  await page.waitForFunction(id => __ed.ED.L.inside === id, id, { timeout: 8000 }).catch(() => {});
  let s = await state(page);
  check(s.mode === 'town' && s.inside === id && !s.emberhold, `${id}: ENTER at its door builds its room, ED.mode still town, ED.L.inside '${s.inside}'`, `${id}: after ENTER, mode ${s.mode}, inside ${s.inside}`);
  check(s.start && near(s.x, s.start.x) && near(s.y, s.start.y) && angOff(s.facing, -Math.PI / 2) < .05, `${id}: the hero just inside the door (${Math.round(s.x)}, ${Math.round(s.y)}), facing in`, `${id}: the hero at (${s.x}, ${s.y}) facing ${s.facing}, the room's start ${JSON.stringify(s.start)}`);
  check(s.saved === 4321 && s.foes === 0, `${id}: saved on the way in (the gold he carried), no foe`, `${id}: the save's gold ${s.saved}, ${s.foes} foes`);
  check(Array.isArray(s.vols) && s.vols.length && s.vols.some(v => v < 1) && s.vols.every(v => v <= 1), `${id}: the town's song, muffled (its layers ${JSON.stringify(s.vols)})`, `${id}: the song's layers ${JSON.stringify(s.vols)}`);
  let words = await drawn(page);
  check(words.includes(s.where) && words.includes('EMBERHOLD'), `${id}: the HUD says where he is (EMBERHOLD, ${s.where})`, `${id}: the HUD drew ${JSON.stringify(words.slice(0, 6))}`);
  await page.keyboard.press('Escape'); await page.waitForTimeout(250);
  words = await drawn(page);
  const top = await page.evaluate(() => __ed.UI.top() && __ed.UI.top().id);
  check(top === 'pause' && words.includes('RESUME') && words.includes('SAVE AND QUIT') && !words.some(w => /PORTAL/i.test(w)), `${id}: Esc opens the pause menu, without the portal`, `${id}: the pause menu (${top}) drew ${JSON.stringify(words.filter(w => /^[A-Z ]+$/.test(w)))}`);
  await page.keyboard.press('Escape'); await page.waitForTimeout(200);
  // the room in every view
  const views = await page.evaluate(V => { const e = __ed, out = []; for (const v of V) { e.game.setView(v); e.game.cam.snap = true; e.game.advance(1 / 60, { draw: true }); e.game.advance(1 / 60, { draw: true }); out.push(v + ' ' + e.game.stats.items); } e.game.setView('iso'); return { out, errors: e.game.errors.length }; }, VIEWS);
  check(!views.errors, `${id}: the room drawn in every view (${views.out.join(', ')} items)`, `${id}: drawing the room: ${views.errors} errors`);
  // walking out through the door: S (screen down) held until he goes, let go as the fade begins
  await page.evaluate(() => { const h = __ed.ED.hero, L = __ed.ED.L; h.x = L.start.x; h.y = L.start.y; h.vx = h.vy = 0; h.gold = 4322; });
  await page.keyboard.down('KeyS');
  await page.waitForFunction(() => __ed.ED.L.leaving || !__ed.ED.L.inside, null, { timeout: 8000 }).catch(() => {});
  await page.keyboard.up('KeyS');
  await page.waitForFunction(() => __ed.ED.L.emberhold && __ed.ED.mode === 'town', null, { timeout: 8000 }).catch(() => {});
  await page.waitForTimeout(150);
  s = await state(page);
  check(s.emberhold && !s.inside && near(s.x, H.x) && near(s.y, H.y + 22) && angOff(s.facing, Math.PI / 2) < .05, `${id}: walking out through the door, back in Emberhold on its step (${Math.round(s.x)}, ${Math.round(s.y)}), facing out`, `${id}: after walking out: emberhold ${s.emberhold}, inside ${s.inside}, at (${s.x}, ${s.y}) facing ${s.facing}; its step (${H.x}, ${H.y + 22})`);
  check(s.saved === 4322 && JSON.stringify(s.vols) === JSON.stringify(s.vols && s.vols.map(() => 1)) && !s.prompt, `${id}: saved on the way out, the song whole again, no prompt to step straight back in`, `${id}: the save's gold ${s.saved}, the song's layers ${JSON.stringify(s.vols)}, the prompt ${s.prompt}`);
  // in again, and USE at the door inside: Leave
  await page.evaluate(({ x, y }) => { const h = __ed.ED.hero; h.x = x; h.y = y + 8; h.vx = h.vy = 0; }, H);
  await page.waitForFunction(() => __ed.UI.promptVerb === 'Enter', null, { timeout: 5000 }).catch(() => {});
  await page.keyboard.press('KeyE');
  await page.waitForFunction(id => __ed.ED.L.inside === id, id, { timeout: 8000 }).catch(() => {});
  await page.evaluate(() => { const h = __ed.ED.hero, L = __ed.ED.L; h.x = L.start.x; h.y = L.start.y + 6; h.vx = h.vy = 0; });
  await page.waitForFunction(() => __ed.UI.promptVerb === 'Leave', null, { timeout: 5000 }).catch(() => {});
  s = await state(page);
  check(s.inside === id && s.verb === 'Leave' && (s.prompt || '').endsWith('Leave ' + s.where), `${id}: by the door inside USE says "${(s.prompt || '').replace('{key:interact} ', '')}", the touch button Leave`, `${id}: by the door inside the prompt is ${s.prompt} (${s.verb})`);
  await page.keyboard.press('KeyE');
  await page.waitForFunction(() => __ed.ED.L.emberhold, null, { timeout: 8000 }).catch(() => {});
  await page.waitForTimeout(150);
  s = await state(page);
  check(s.emberhold && near(s.x, H.x) && near(s.y, H.y + 22) && angOff(s.facing, Math.PI / 2) < .05, `${id}: USE at it, back on its step outside, facing out`, `${id}: after Leave: emberhold ${s.emberhold}, at (${s.x}, ${s.y}) facing ${s.facing}`);
  await close(id + ', in and out');
}
// the routes: just inside the door, before any save (a new hero) and with one (continued)
for (const id of ['museum', 'workshop']) {
  const { page, close } = await open(id);
  let s = await state(page);
  check(s.mode === 'town' && s.inside === id && near(s.x, s.start.x) && near(s.y, s.start.y), `#${id}: just inside its door, before any save`, `#${id}: mode ${s.mode}, inside ${s.inside}, at (${s.x}, ${s.y})`);
  await page.evaluate(() => { __ed.ED.hero.gold = 777; __ed.saveGame(); });
  await page.goto('about:blank'); await page.goto(PAGE + '#' + id);
  await page.waitForFunction(() => window.__ed && __ed.ED.L && __ed.ED.L.map && __ed.ED.hero, null, { timeout: 60000 });
  s = await state(page);
  check(s.inside === id && (await page.evaluate(() => __ed.ED.hero.gold)) === 777, `#${id}: with a save, that hero continued, inside`, `#${id}: with a save: inside ${s.inside}`);
  await close('#' + id);
}
// a new hero's first homecoming (he begins in depth 1): the card, the waystone's line, then where the quarter is; and not a second time
{
  const { page, close } = await open('');
  await page.evaluate(() => __ed.startGame(true));
  await page.waitForFunction(() => __ed.ED.mode === 'level', null, { timeout: 8000 }).catch(() => {}); const began = await page.evaluate(() => [__ed.ED.mode, __ed.ED.depth, __ed.ED.hero.newcomer]);
  check(began.join() === 'level,1,1', 'a new game falls straight into depth 1', 'a new game began in ' + began.join()); await page.evaluate(() => __ed.goTown());
  await page.waitForFunction(() => __ed.ED.mode === 'town' && __ed.ED.L.emberhold, null, { timeout: 8000 }).catch(() => {});
  await page.evaluate(() => __ed.game.advance(19));   // (the card, the town that cheers him for 17 s, and once that is over, or as he goes his way, the two lines: 56b-town-life.js)
  const seen = new Set(); for (let i = 0; i < 4; i++) for (const w of await drawn(page)) seen.add(w);
  const text = [...seen].join(' '), way = text.indexOf('THE WAYSTONE IN THE SQUARE'), quarter = text.indexOf('THE LANTERN QUARTER');
  check(way >= 0 && quarter >= 0 && /EAST OF THE SQUARE/.test(text) && /KEEPS THE TOWN'S HISTORY/.test(text), 'the first homecoming says where the quarter is ("THE LANTERN QUARTER, EAST OF THE SQUARE, KEEPS THE TOWN\'S HISTORY") with the waystone\'s line', 'the intro drew ' + JSON.stringify([...seen].filter(w => w.length > 12)));
  await page.evaluate(() => __ed.goTown()); await page.evaluate(() => __ed.game.advance(6)); const again = (await drawn(page)).join(' ');
  check(!(await page.evaluate(() => __ed.ED.hero.newcomer)) && !/THE WAYSTONE IN THE SQUARE/.test(again), 'the next homecoming says nothing of it', 'the next homecoming drew ' + again.slice(0, 200));
  await close('the intro');
}

/* ---------- 3. the museum (M2) ---------- */
console.log('3. the museum');
const LABS = JSON.parse(readFileSync(new URL('../src/labs.json', import.meta.url), 'utf8')), ROAD = LABS.sections.find(S => S.id === 'line');
const { slug } = await import('./lines.mjs');
const roadKeys = ROAD.entries.map(L => 'line/' + slug(L.key || L.title));
/** the list's own address for an entry from a file beside it (the Labs page's, examples/), as the build writes it */
const fileHref = (page, add = '') => add.startsWith('dist/') ? '../' + add : (page.startsWith('dist/') ? '../' + page : page + '.html') + add;
/** the museum's places as the room stands them: key, look, number, plinth, the room */
const places = page => page.evaluate(() => (__ed.ED.L.places || []).map(X => ({ key: X.key, look: X.look, n: X.n, x: X.x, y: X.y, vx: X.vx, vy: X.vy, ux: X.ux, uy: X.uy, room: X.room, history: X.history, title: X.entry.title, made: X.entry.made })));
/** open an exhibit's panel through its USE, the hero before it; what the panel drew, and its buttons */
async function viewAt(page, key) {
  await page.evaluate(k => { const e = __ed, X = e.ED.L.places.find(p => p.key === k), h = e.ED.hero; e.UI.closeAll(); h.x = X.vx; h.y = X.vy; h.vx = h.vy = 0; h.facing = X.face; e.game.advance(2 / 60); }, key);
  const p = await page.evaluate(() => ({ prompt: __ed.UI.prompt, verb: __ed.UI.promptVerb }));
  await page.keyboard.press('KeyE'); await page.waitForTimeout(120);
  const words = await drawn(page), st = await page.evaluate(() => { const Q = __ed.TOWN.quarter, X = Q.panel.X; return { top: __ed.UI.top() && __ed.UI.top().id, key: X && X.key, buttons: X ? Q.buttons(X) : [] }; });
  return Object.assign(p, st, { words });
}
{
  const { page, close } = await open('museum');
  const P = await places(page), main = P.filter(X => X.room === 'museum');
  const road = main.filter(X => X.n).sort((a, b) => a.n - b.n), gone = ROAD.entries.filter(L => L.history).length;
  check(JSON.stringify(road.map(X => X.key)) === JSON.stringify(roadKeys.slice(0, 5)) && road.every((X, i) => X.n === i + 1), `an exhibit for each of the road's ${road.length} entries, in its order, numbered (${road.map(X => X.n + ' ' + X.title).join(', ')})`, `the museum's road: ${JSON.stringify(road.map(X => [X.n, X.key]))}, the list's ${JSON.stringify(roadKeys)}`);
  check(gone > 0 && road.every((X, i) => X.history === !!ROAD.entries[i].history), `the ${gone} whose pages retired are history: ${road.filter(X => X.history).map(X => X.title).join(', ')}`, 'history: ' + JSON.stringify(road.map(X => [X.key, X.history])));
  const LOOK = { scarfrunner: 'scarf', emberwell: 'arena', perspective_lab: 'lens', stress_test: 'crowd', emberdeep: 'window' };
  check(road.every(X => LOOK[X.key.split('/')[1]] === X.look), `each its own diorama, by its entry (${road.map(X => X.look).join(', ')})`, 'the dioramas: ' + JSON.stringify(road.map(X => [X.key, X.look])));
  const hall = main.find(X => !X.n);
  check(hall && hall.key === 'museum/the_waystone_hall' && hall.look === 'hall' && hall.history, 'and one the list doesn\'t name: the Waystone Hall (history), the Rune Hall in miniature', 'the Waystone Hall\'s exhibit: ' + JSON.stringify(hall));
  // USE at each: View, its panel, its words its entry's, its buttons
  for (const X of main) {
    const v = await viewAt(page, X.key), E0 = X.n ? ROAD.entries[X.n - 1] : null;
    check(v.verb === 'View' && (v.prompt || '').endsWith('View ' + X.title), `${X.key}: before it USE says "View ${X.title}", the touch button View`, `${X.key}: before it the prompt is ${JSON.stringify(v.prompt)} (${v.verb})`);
    const want = E0 && !E0.history ? ['PLAY', ...E0.links.map(([l]) => l.toUpperCase()), 'BACK'] : ['BACK'];
    check(v.top === 'exhibit' && v.key === X.key && JSON.stringify(v.buttons) === JSON.stringify(want), `${X.key}: USE opens its panel: ${v.buttons.join(', ')}`, `${X.key}: the panel ${v.top} (${v.key}), its buttons ${JSON.stringify(v.buttons)}, the list's ${JSON.stringify(want)}`);
    const madeLine = !E0 ? 'V0.113.0 TO V0.121.0' : 'MADE ' + E0.made.toUpperCase() + (E0.history ? '  •  RETIRED' : '');
    const words = v.words.join('\n');
    check(v.words.includes(X.title) && words.includes(madeLine) && words.includes('THE HALL OF THE ROAD'), `${X.key}: its panel says its title, when it was made (${madeLine}) and where`, `${X.key}: the panel drew ${JSON.stringify(v.words.slice(0, 12))}`);
    await page.keyboard.press('Escape'); await page.waitForTimeout(120);
    check(!(await page.evaluate(() => __ed.UI.top())), `${X.key}: Esc closes it`, `${X.key}: Esc left ${await page.evaluate(() => __ed.UI.top() && __ed.UI.top().id)} open`);
  }
  // PLAY and the links, standalone: the page's own file beside this one (TOWN.open stubbed), the arrows and Enter (on the
  // road's one exhibit with a page left, Emberdeep's)
  const em = road.find(X => X.key === 'line/emberdeep'), EW = ROAD.entries[em.n - 1];
  await viewAt(page, em.key);
  const opened = await page.evaluate(async n => {
    const e = __ed, out = [], was = e.TOWN.open; e.TOWN.open = h => out.push(h);
    const key = code => { dispatchEvent(new KeyboardEvent('keydown', { code, key: code })); e.game.advance(1 / 60); dispatchEvent(new KeyboardEvent('keyup', { code, key: code })); e.game.advance(1 / 60); };
    key('ArrowDown'); key('ArrowUp');   // (the arrows take the focus: PLAY)
    for (let i = 0; i < n; i++) { key('Enter'); key('ArrowDown'); }
    e.TOWN.open = was; return { out, left: My3D2dge.store.get('ed:quarter:left') };
  }, EW.links.length + 1);
  const wantFile = [fileHref(EW.page), ...EW.links.map(([, a]) => fileHref(EW.page, a))];
  check(JSON.stringify(opened.out) === JSON.stringify(wantFile), `standalone, Emberdeep's PLAY and its links open the page's own file (${opened.out.join(', ')}), by the arrows and Enter`, `standalone, Emberdeep's buttons opened ${JSON.stringify(opened.out)}, the list's ${JSON.stringify(wantFile)}`);
  check(opened.left && opened.left.key === em.key && opened.left.pid === 'emberdeep', 'its PLAY remembered (the way home finds it first)', 'remembered: ' + JSON.stringify(opened.left));
  // BACK and a tap outside close it
  await viewAt(page, em.key);
  const back = await page.evaluate(() => { const e = __ed, n = e.TOWN.quarter.buttons(e.TOWN.quarter.panel.X).length; e.UI.focus = n - 1; e.UI.keyNav = true; dispatchEvent(new KeyboardEvent('keydown', { code: 'Enter', key: 'Enter' })); e.game.advance(1 / 60); dispatchEvent(new KeyboardEvent('keyup', { code: 'Enter', key: 'Enter' })); e.game.advance(1 / 60); return !e.UI.top(); });
  check(back, 'BACK closes it', 'BACK left the panel open');
  await viewAt(page, em.key);
  const box = await page.evaluate(() => { const c = document.querySelector('canvas').getBoundingClientRect(); return { x: c.x + 6, y: c.y + c.height - 6 }; });
  await page.mouse.click(box.x, box.y); await page.waitForTimeout(120);
  check(!(await page.evaluate(() => __ed.UI.top())), 'a click outside it closes it', 'a click outside left it open');
  // Wren: on her tour, greeting, telling the road in its order
  const wren = await page.evaluate(() => {
    const e = __ed, L = e.ED.L, n = L.npcs.find(q => q.id === 'wren'), h = e.ED.hero; if (!n) return null;
    h.x = 24; h.y = 74; const stops = new Set(); for (let i = 0; i < 70 * 60; i++) { e.game.advance(1 / 60); if (n.arrived && n.tour) stops.add((n.ti || 0) % n.tour.length); }
    return { stops: stops.size, tour: n.tour.length, x: n.x, y: n.y };
  });
  check(wren && wren.stops === wren.tour, `Wren walks the road: every stop of her tour reached in 70 s (${wren && wren.tour}: each piece, and her rest by the ledger)`, 'Wren\'s tour: ' + JSON.stringify(wren));
  const talk = await page.evaluate(() => { const e = __ed, n = e.ED.L.npcs.find(q => q.id === 'wren'), out = []; for (let i = 0; i < 7; i++) out.push(n.S.lines(n, e.ED.hero).join(' | ')); return out; });
  check(talk.length === 7 && /Wren, Ilsa's apprentice/.test(talk[0]) && ROAD.entries.every((L, i) => talk[i].includes(L.title + ', made ' + L.made)) && /Waystone Hall/.test(talk[5]) && talk[6].includes(ROAD.entries[0].title), 'Wren tells the road a piece a talk, in its order, from the plaques\' words (and greets first)', 'Wren said ' + JSON.stringify(talk.map(t => t.slice(0, 70))));
  const greet = await page.evaluate(() => { const e = __ed, n = e.ED.L.npcs.find(q => q.id === 'wren'), h = e.ED.hero; h.x = n.x + 12; h.y = n.y + 6; n.greeted = -99; for (let i = 0; i < 20; i++) e.game.advance(1 / 60); return { near: n.near, greet: n.greetT > 0 || !!n.bubble }; });
  check(greet.near && greet.greet, 'she turns to greet him as the town\'s people do', 'Wren\'s greeting: ' + JSON.stringify(greet));
  // the dioramas on game time: 900 sixtieths at 60 and at 120 Hz give the same state
  const sig = await page.evaluate(() => {
    const e = __ed, Q = e.TOWN.quarter, run = hz => {
      e.UI.closeAll(); e.game.go('town', { inside: 'museum' }, { fade: 0 }); e.game.advance(1 / 60);
      const t0 = e.game.time; for (let i = 0; i < 15 * hz; i++) e.game.advance(1 / hz);
      const ex = e.ED.L.things.filter(t => t.kind === 'exhibit'), k = e.game.time - t0;
      return { k: +k.toFixed(6), st: ex.map(t => [t.key, +t.st.t.toFixed(4), +Q.fill(t.st.t).toFixed(4)]) };
    };
    return [run(60), run(120)];
  });
  check(JSON.stringify(sig[0]) === JSON.stringify(sig[1]), `the dioramas on game time: 900 sixtieths at 60 and at 120 Hz, the same state (${sig[0].st.map(s => s[1]).join(', ')} s; the case ${sig[0].st.find(s => s[0] === 'line/stress_test')[2]} full)`, 'at 60 and 120 Hz: ' + JSON.stringify(sig));
  // drawn in every view, a panel open over them too
  const views = await page.evaluate(V => { const e = __ed, out = []; for (const v of V) { e.game.setView(v); e.game.cam.snap = true; e.game.advance(1 / 60, { draw: true }); e.game.advance(1 / 60, { draw: true }); out.push(v + ' ' + e.game.stats.items); } e.UI.open('exhibit', { X: e.ED.L.places[0] }); e.game.advance(1 / 60, { draw: true }); e.game.setView('iso'); e.UI.closeAll(); return { out, errors: e.game.errors.length }; }, VIEWS);
  check(!views.errors, `the museum drawn in every view (${views.out.join(', ')} items)`, `drawing the museum: ${views.errors} errors`);
  await close('the museum');
}
// PLAY in the play file: the list's own anchors (the play file's routes)
{
  const listCtx = await browser.newContext(), listPage = await listCtx.newPage();
  await listPage.goto(pathToFileURL(resolve('index.html')).href + '?list');
  await listPage.waitForSelector('#line a', { timeout: 30000 });
  const anchors = await listPage.$$eval('#line article', A => A.map(a => [...a.querySelectorAll('a')].map(x => x.getAttribute('href'))));
  await listCtx.close();
  const { page, close } = await open('museum', undefined, { url: pathToFileURL(resolve('index.html')).href + '?play=emberdeep' });
  const P = (await places(page)).filter(X => !X.history).sort((a, b) => a.n - b.n), got = [];
  for (const X of P) {
    await viewAt(page, X.key);
    got.push(await page.evaluate(async n => {
      const e = __ed, out = [], was = e.TOWN.open; e.TOWN.open = h => out.push(h);
      const key = code => { dispatchEvent(new KeyboardEvent('keydown', { code, key: code })); e.game.advance(1 / 60); dispatchEvent(new KeyboardEvent('keyup', { code, key: code })); e.game.advance(1 / 60); };
      key('ArrowDown'); key('ArrowUp'); for (let i = 0; i < n; i++) { key('Enter'); key('ArrowDown'); }
      e.TOWN.open = was; e.UI.closeAll(); return out;
    }, (await page.evaluate(() => __ed.TOWN.quarter.buttons(__ed.TOWN.quarter.panel.X).length)) - 1));
  }
  const linked = anchors.filter(a => a.length), bare = anchors.length - linked.length;   // (a card of history has no link)
  check(P.length > 0 && JSON.stringify(got) === JSON.stringify(linked.slice(0, P.length)) && bare === ROAD.entries.filter(L => L.history).length, `in the play file, each exhibit's PLAY and links are the list's own anchors (${got.flat().length}: ${got.map(a => a[0]).join(', ')}), and the ${bare} cards of history have none`, 'in the play file the buttons opened ' + JSON.stringify(got) + ', the list\'s anchors ' + JSON.stringify(anchors));
  await close('the museum in the play file');
}
// the devices: at a phone's size (touch), a laptop's and a TV's, every exhibit's panel fits, every button drawn; on touch a finger tall
for (const [name, vp, ctx] of [['390x844 with touch', { width: 390, height: 844 }, { deviceScaleFactor: 3, isMobile: true, hasTouch: true }], ['844x390 with touch', { width: 844, height: 390 }, { deviceScaleFactor: 3, isMobile: true, hasTouch: true }], ['1280x800', { width: 1280, height: 800 }], ['1920x1080', { width: 1920, height: 1080 }]]) {
  const { page, close } = await open('museum', vp, { ctx });
  const fit = await page.evaluate(() => {
    const e = __ed, out = [], sc = e.game.screen;
    for (const X of e.ED.L.places) {
      e.UI.closeAll(); e.UI.open('exhibit', { X }); e.game.advance(1 / 60, { draw: true });
      const P0 = e.UI.panels.exhibit, W = e.game.W, H = e.game.H, w = P0.w(W, H), F = e.TOWN.quarter.fit(W, H), h = F.L.h, n = e.TOWN.quarter.buttons(X).length;
      const btn = e.UI.hot.filter(r => r.label && r.click && r.w > 30 && r.h < 80), css = Math.min(...btn.map(r => r.h)) * (sc.S || 1) / (sc.dpr || 1);
      out.push({ key: X.key, fits: w <= W && h <= H - 8 && btn.length === n, n, drawn: btn.length, css: Math.round(css), words: e.UI.prompt });
    }
    e.UI.closeAll(); e.game.advance(1 / 60);
    return { out, touch: !!document.querySelector('.ed-touch') };
  });
  check(fit.out.every(f => f.fits), `${name}: every exhibit's panel fits the screen, all its buttons drawn (${fit.out.map(f => f.drawn).join(', ')})`, `${name}: ` + JSON.stringify(fit.out.filter(f => !f.fits)));
  if (ctx) check(fit.out.every(f => f.css >= 44), `${name}: every button a finger tall (${Math.min(...fit.out.map(f => f.css))} CSS px or more)`, `${name}: buttons ${JSON.stringify(fit.out.map(f => f.css))} CSS px`);
  await close(name);
}
// a stretched list: 12 more on the road; five in the hall, the rest in the annex, every exhibit's View reached on foot, and back
{
  const { page, close } = await open('museum');
  const st = await page.evaluate(() => {
    const e = __ed, S = e.TOWN.list.sections.find(s => s.id === 'line');
    for (let i = 0; i < 12; i++) S.entries.push({ key: 'line/extra_' + i, slug: 'extra_' + i, pid: 'extra-' + i, title: 'Extra ' + i, made: 'in v9.' + i, what: 'A stretched list\'s entry.', href: 'extra-' + i + '.html', links: [] });
    e.game.go('town', { inside: 'museum' }, { fade: 0 }); e.game.advance(1 / 60);
    return { main: e.ED.L.places.length, arch: e.ED.L.cells[1] === 0, uses: e.ED.L.uses.map(u => u.verb) };
  });
  check(st.main === 6 && st.arch && st.uses.includes('Enter'), 'with 12 more on the road: the hall keeps its five and the Waystone Hall; an arch in its north wall (USE: Enter the annex)', 'stretched: ' + JSON.stringify(st));
  /** a hero-sized body walked on a 4-unit grid from where he stands: is each place's view reached */
  const reached = page => page.evaluate(() => {
    const L = __ed.ED.L, M = L.map, U = 16, G = 4, R = 5, GW = Math.ceil(L.w * U / G), GH = Math.ceil(L.h * U / G), h = __ed.ED.hero;
    const solids = L.things.filter(t => t.solid && !t.dead && t.kind !== 'npcBody' && t.r > 0);
    const wall = (x, y) => { for (let cy = Math.floor((y - R) / U); cy <= Math.floor((y + R) / U); cy++) for (let cx = Math.floor((x - R) / U); cx <= Math.floor((x + R) / U); cx++) { const c = M.cell(cx, cy); if (c === 0) continue; const nx = Math.max(cx * U, Math.min(x, cx * U + U)), ny = Math.max(cy * U, Math.min(y, cy * U + U)); if (Math.hypot(nx - x, ny - y) < R) return true; } return false; };
    const free = (x, y) => !wall(x, y) && !solids.some(t => Math.hypot(t.x - x, t.y - y) < t.r + R);
    const seen = new Uint8Array(GW * GH), q = [], idx = (x, y) => Math.floor(y / G) * GW + Math.floor(x / G);
    const s0 = idx(h.x, h.y); seen[s0] = 1; q.push(s0);
    while (q.length) { const i = q.shift(), gx = i % GW, gy = (i - gx) / GW; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = gx + dx, ny = gy + dy; if (nx < 0 || ny < 0 || nx >= GW || ny >= GH) continue; const j = ny * GW + nx; if (seen[j] || !free((nx + .5) * G, (ny + .5) * G)) continue; seen[j] = 1; q.push(j); } }
    const ok = (x, y, r) => { for (let gy = 0; gy < GH; gy++) for (let gx = 0; gx < GW; gx++) if (seen[gy * GW + gx] && Math.hypot((gx + .5) * G - x, (gy + .5) * G - y) < r - 1) return true; return false; };
    return { views: L.places.map(X => [X.key, ok(X.ux, X.uy, 13)]), uses: (L.uses || []).filter(u => u.verb !== 'View').map(u => [u.verb, ok(u.x, u.y, u.r)]) };
  });
  const a = await reached(page);
  check(a.views.every(v => v[1]) && a.uses.every(u => u[1]), `in the hall, every exhibit's View reached on foot from the door (${a.views.length}), the arch's Enter and the door's Leave`, 'in the hall, not reached: ' + JSON.stringify(a.views.filter(v => !v[1]).concat(a.uses.filter(u => !u[1]))));
  // through the arch: walking north
  await page.evaluate(() => { const h = __ed.ED.hero; h.x = 24; h.y = 22; h.vx = h.vy = 0; });
  await page.keyboard.down('KeyW');
  await page.waitForFunction(() => __ed.ED.L.leaving || __ed.ED.L.inside !== 'museum', null, { timeout: 8000 }).catch(() => {});
  await page.keyboard.up('KeyW');
  await page.waitForFunction(() => __ed.ED.L.inside === 'annex', null, { timeout: 8000 }).catch(() => {}); await page.waitForTimeout(150);
  const an = await page.evaluate(() => { const L = __ed.ED.L, h = __ed.ED.hero; return { inside: L.inside, n: (L.places || []).length, nums: (L.places || []).map(X => X.n), x: h.x, y: h.y, w: L.w, where: L.where }; });
  check(an.inside === 'annex' && an.n === 12 && an.nums.join() === [...Array(12)].map((_, i) => i + 6).join() && an.where === 'the Hall of the Road', `walking north through the arch: the annex, its 12 exhibits numbered on (6 to 17), the HUD's line the Hall of the Road`, 'the annex: ' + JSON.stringify(an));
  const b = await reached(page);
  check(b.views.every(v => v[1]) && b.uses.every(u => u[1]), `in the annex, every exhibit's View reached on foot from its arch (${b.views.length}), and its way back`, 'in the annex, not reached: ' + JSON.stringify(b.views.filter(v => !v[1]).concat(b.uses.filter(u => !u[1]))));
  const r6 = await page.evaluate(() => __ed.TOWN.route('at/line/extra_0'));
  check(r6 && r6.inside === 'annex' && r6.open, '#at/ of an exhibit in the annex leads there', '#at/line/extra_0: ' + JSON.stringify(r6));
  // back: walking south out of the annex's door, in the hall at its arch, facing in
  await page.evaluate(() => { const h = __ed.ED.hero, L = __ed.ED.L; h.x = L.start.x; h.y = L.start.y; h.vx = h.vy = 0; });
  await page.keyboard.down('KeyS');
  await page.waitForFunction(() => __ed.ED.L.leaving || __ed.ED.L.inside !== 'annex', null, { timeout: 8000 }).catch(() => {});
  await page.keyboard.up('KeyS');   // (let go as the fade begins, as group 2 does)
  await page.waitForFunction(() => __ed.ED.L.inside === 'museum', null, { timeout: 8000 }).catch(() => {}); await page.waitForTimeout(150);
  const bk = await state(page);
  check(bk.inside === 'museum' && near(bk.x, 24) && near(bk.y, 26) && angOff(bk.facing, Math.PI / 2) < .05, 'back out of the annex: in the hall, just inside its arch, facing the room', 'back from the annex: ' + JSON.stringify([bk.inside, bk.x, bk.y, bk.facing]));
  await close('a stretched list');
}

// a copy that stands alone (52in1's own Emberdeep: tools/package.mjs puts a meta tag named my3d2dge:standalone in its
// head, D148): an exhibit's panel has no PLAY and none of its links, its words say where its page is, and Settings' Help
// names the play file in place of Every page
{
  const file = join(mkdtempSync(join(tmpdir(), 'ed-alone-')), 'emberdeep.html');
  writeFileSync(file, readFileSync(fileURLToPath(PAGE), 'utf8').replace('</head>', '<meta name="my3d2dge:standalone" content="1">\n</head>'));
  const { page, close } = await open('at/line/emberdeep', undefined, { url: pathToFileURL(file).href });
  await page.waitForFunction(() => __ed.UI.top() && __ed.UI.top().id === 'exhibit', null, { timeout: 15000 }).catch(() => {});
  const r = await page.evaluate(() => { const T = __ed.TOWN, X = T.quarter.panel.X, F = T.quarter.fit(__ed.game.W, __ed.game.H);
    return { alone: T.standalone(), every: T.everyPage(), buttons: X ? T.quarter.buttons(X) : null, links: X ? (X.entry.links || []).length : 0, words: F ? F.L.words.join(' ') : '' }; });
  check(r.alone && r.every === null && r.buttons && !r.buttons.includes('PLAY') && r.buttons.length === 1 && r.buttons[0] === 'BACK' && r.links > 0 && /52in1/.test(r.words),
    'standing alone: Emberdeep\'s panel has no PLAY and none of its links, only BACK, and its words say where its page is', 'standing alone: ' + JSON.stringify(r));
  await page.evaluate(() => { __ed.UI.close('exhibit'); __ed.UI.open('settings', { tab: 'help' }); });
  await page.waitForFunction(() => document.querySelector('dialog.ed-dialog[open]'), null, { timeout: 8000 }).catch(() => {});
  const help = await page.evaluate(() => { const d = document.querySelector('dialog.ed-dialog[open]'); return d ? { button: [...d.querySelectorAll('button')].some(b => /Every page/.test(b.textContent)), told: /in its play file/.test(d.textContent) } : null; });
  check(help && !help.button && help.told, 'standing alone: Settings\' Help names the play file, with no Every page button', 'standing alone, the Help: ' + JSON.stringify(help));
  await close('standing alone');
}

/* ---------- 4. the routes (M2) ---------- */
console.log('4. the routes');
{
  const { page, close } = await open('quarter');
  const s = await state(page);
  check(s.emberhold && near(s.x, 736) && near(s.y, 392) && angOff(s.facing, 0) < .05, '#quarter: Emberhold, in the archway\'s mouth, facing up the lane', '#quarter: ' + JSON.stringify([s.emberhold, s.inside, s.x, s.y, s.facing]));
  await close('#quarter');
}
for (const [i, key] of roadKeys.slice(0, 5).concat(['museum/the_waystone_hall']).entries()) {
  // #at/<key>: before it, facing it, its panel open; before any save, a quiet new hero (no intro card)
  const { page, close } = await open('at/' + key);
  const s = await state(page), r = await page.evaluate(k => { const e = __ed, X = e.ED.L.places.find(p => p.key === k); return { X: X && { vx: X.vx, vy: X.vy, face: X.face }, top: e.UI.top() && e.UI.top().id, open: e.TOWN.quarter.panel.X && e.TOWN.quarter.panel.X.key, card: !!e.UI.card && e.UI.cardT > 0 }; }, key);
  check(s.inside === 'museum' && r.X && near(s.x, r.X.vx) && near(s.y, r.X.vy) && angOff(s.facing, r.X.face) < .05 && r.top === 'exhibit' && r.open === key && !r.card, `#at/${key}: in the museum before it, facing it, its panel open; a quiet new hero (no intro)`, `#at/${key}: ` + JSON.stringify([s.inside, s.x, s.y, s.facing, r]));
  if (i < 5 && ROAD.entries[i].page) {
    // the page's way home (#<its id>), with a save now: before its exhibit, nothing open, that hero continued (history: no page, none)
    await page.evaluate(() => { __ed.UI.closeAll(); __ed.ED.hero.gold = 900 + 1; __ed.saveGame(); });
    const pid = ROAD.entries[i].page;
    await page.goto('about:blank'); await page.goto(PAGE + '#' + pid);
    await page.waitForFunction(() => window.__ed && __ed.ED.L && __ed.ED.L.map && __ed.ED.hero, null, { timeout: 60000 });
    await page.waitForTimeout(200);
    const s2 = await state(page), r2 = await page.evaluate(k => { const e = __ed, X = e.ED.L.places.find(p => p.key === k); return { X: X && { vx: X.vx, vy: X.vy, face: X.face }, top: e.UI.top() && e.UI.top().id, gold: e.ED.hero.gold }; }, key);
    check(s2.inside === 'museum' && r2.X && near(s2.x, r2.X.vx) && near(s2.y, r2.X.vy) && angOff(s2.facing, r2.X.face) < .05 && !r2.top && r2.gold === 901, `#${pid} (its way home): before ${key.split('/')[1]}, facing it, nothing open, the hero continued`, `#${pid}: ` + JSON.stringify([s2.inside, s2.x, s2.y, s2.facing, r2]));
  }
  await close('#at/' + key);
}

/* ---------- 5. the Workshop (M3) ---------- */
console.log('5. the Workshop');
const KITS = LABS.sections.find(S => S.id === 'kits'), CHECK = LABS.sections.find(S => S.id === 'check'), KEEP = LABS.sections.find(S => S.id === 'keep');
const keyOf = (S, L) => S.id + '/' + slug(L.key || L.title);
/** the list's own play-file route for an entry (the Labs page's rule: a kit's page by its name) */
const routeOf = (page, add = '') => { const k = /^dist\/kits\/my-3d2dge-([\w-]+)\.html(.*)$/.exec(add.startsWith('dist/') ? add : page + add), tail = t => t.startsWith('?') ? '&' + t.slice(1) : t; return k ? '?play=' + k[1] + tail(k[2]) : '?play=' + page + tail(add); };
/** the kits' stations: the great anvil the first 2D kit's (the shooter's), the door ajar the first 3D kit's; every other kit
 *  folded into its kind's */
const KIT_ROUTES = KITS.entries.map(L => [keyOf(KITS, L), routeOf(L.page, L.at || '')]), is3dRoute = r => /^\?play=3d-/.test(r);
const HOSTS = { anvil: (KIT_ROUTES.find(([, r]) => !is3dRoute(r)) || [])[1], door3d: (KIT_ROUTES.find(([, r]) => is3dRoute(r)) || [])[1] };
const fnv = s0 => { let h = 2166136261; for (let i = 0; i < s0.length; i++) h = Math.imul(h ^ s0.charCodeAt(i), 16777619); return (h >>> 0).toString(16).padStart(8, '0'); };
{
  const { page, close } = await open('workshop');
  const W = await page.evaluate(() => { const L = __ed.ED.L; return { places: L.places.filter(X => X.station).map(X => ({ key: X.key, look: X.look, route: X.entry.route, ux: X.ux, uy: X.uy, vx: X.vx, vy: X.vy })), notes: L.places.filter(X => X.note).length, folded: L.places.filter(X => X.folded).map(X => [X.key, X.host && X.host.key]) }; });
  check(Object.entries(HOSTS).every(([look, r]) => r && W.places.some(X => X.look === look && X.route === r)), `its stations by the page each opens: the great anvil ${HOSTS.anvil} (the 2D kit), the door ajar ${HOSTS.door3d} (the first 3D kit)`, 'the stations: ' + JSON.stringify(W.places.map(X => [X.look, X.route])));
  check(W.places.some(X => X.look === 'shelf' && X.key === keyOf(KEEP, KEEP.entries.find(L => L.page === 'asset-lab'))) && W.places.some(X => X.look === 'stage' && X.key === keyOf(KEEP, KEEP.entries.find(L => L.page === 'mocap-lab'))) && W.places.some(X => X.look === 'mannequin' && X.key === keyOf(KEEP, KEEP.entries.find(L => /^#playground\b/.test(L.at || '')))) && W.places.some(X => X.look === 'board'), 'the Tools: the Playground\'s mannequin, the Asset Lab\'s shelf and the Mocap Lab\'s stage; the Notice Board before the door', 'the Tools: ' + JSON.stringify(W.places.map(X => X.look)));
  const kitKeys = KIT_ROUTES.filter(([, r]) => r !== HOSTS.anvil && r !== HOSTS.door3d);
  const anvil = W.places.find(X => X.look === 'anvil'), door = W.places.find(X => X.look === 'door3d');
  check(W.notes === CHECK.entries.length && kitKeys.length === W.folded.length && W.folded.every(([k, host]) => host === (is3dRoute(kitKeys.find(q => q[0] === k)[1]) ? door.key : anvil.key)), `every other kit folded into its kind's station (${W.folded.length}: a 2D one at the great anvil, a 3D one at the door), the ${W.notes} notes at the Board`, 'folded: ' + JSON.stringify(W.folded.slice(0, 6)) + ', notes ' + W.notes);
  // each station's View (the Board's Read) at its place
  for (const X of W.places) {
    const p = await page.evaluate(X => { const h = __ed.ED.hero; __ed.UI.closeAll(); h.x = X.vx; h.y = X.vy; h.vx = h.vy = 0; __ed.game.advance(2 / 60); return { prompt: __ed.UI.prompt, verb: __ed.UI.promptVerb }; }, X);
    check(p.verb === (X.look === 'board' ? 'Read' : 'View'), `${X.key}: before it USE says "${(p.prompt || '').replace('{key:interact} ', '')}"`, `${X.key}: the prompt ${JSON.stringify(p)}`);
  }
  // the anvil's sparks at a swing near it
  const sparks = await page.evaluate(A => { const e = __ed, h = e.ED.hero, P = e.game.particles; h.x = A.vx; h.y = A.vy; h.facing = -Math.PI / 2; const n0 = P.list.filter(p => p.kind === 'spark').length; e.BUS.emit('strike', { h, act: {}, spec: {} }); const n1 = P.list.filter(p => p.kind === 'spark').length; h.x = A.vx + 60; e.BUS.emit('strike', { h, act: {}, spec: {} }); return [n0, n1, P.list.filter(p => p.kind === 'spark').length]; }, anvil);
  check(sparks[1] - sparks[0] >= 8 && sparks[2] === sparks[1], `the hero's swing by the great anvil strikes sparks off it (${sparks[1] - sparks[0]}), none from across the room`, 'the anvil\'s sparks: ' + JSON.stringify(sparks));
  // the Board glows while a note waits: then every note marked, none left
  const glow = await page.evaluate(() => { const T = __ed.TOWN, Q = T.quarter, N = T.list.sections.find(S => S.id === 'check').entries, a = T.notesLeft(); for (const e of N) Q.mark(e, true); const b = T.notesLeft(); for (const e of N) Q.mark(e, false); return [a, b, T.notesLeft()]; });
  check(glow[0] === CHECK.entries.length && glow[1] === 0 && glow[2] === CHECK.entries.length, `the Notice Board's count: ${glow[0]} left, none when every note is tried (its amber goes), all again when untried`, 'the notes left: ' + JSON.stringify(glow));
  const views = await page.evaluate(V => { const e = __ed, out = []; for (const v of V) { e.game.setView(v); e.game.cam.snap = true; e.game.advance(1 / 60, { draw: true }); e.game.advance(1 / 60, { draw: true }); out.push(v + ' ' + e.game.stats.items); } e.game.setView('iso'); return { out, errors: e.game.errors.length }; }, VIEWS);
  check(!views.errors, `the Workshop drawn in every view (${views.out.join(', ')} items)`, `drawing the Workshop: ${views.errors} errors`);
  await close('the Workshop');
}
// the inbox: #check, its pages, a note's panel, PLAY marking it tried (TOWN.open stubbed), kept across a reload, Mark untried
{
  const { page, close } = await open('check');
  const ib = await page.evaluate(() => ({ top: __ed.UI.top() && __ed.UI.top().id, inside: __ed.ED.L.inside }));
  check(ib.top === 'inbox' && ib.inside === 'workshop', '#check: the Workshop, the inbox open before the Board', '#check: ' + JSON.stringify(ib));
  const words = (await drawn(page)).join('\n'), first = CHECK.entries[0];
  check(words.includes(CHECK.entries.length + ' LEFT TO TRY') && words.includes(first.title.slice(0, 20)), `the inbox: ${CHECK.entries.length} left to try, the first note on its first page`, 'the inbox drew ' + JSON.stringify(words.slice(0, 200)));
  // its pages, turned by the arrow keys: the list's notes stretched for it (24 more, as the museum's road above: its own
  // few fill a page), then as they were
  const pages = await page.evaluate(() => { const e = __ed, out = [], N = e.TOWN.list.sections.find(s => s.id === 'check').entries, n0 = N.length;
    for (let i = 0; i < 24; i++) N.push({ key: 'check/extra_' + i, slug: 'extra_' + i, pid: 'extra-' + i, route: '?play=extra-' + i, title: 'Extra ' + i, what: 'A stretched list\'s note.', href: 'extra-' + i + '.html', links: [] });
    const key = code => { dispatchEvent(new KeyboardEvent('keydown', { code, key: code })); e.game.advance(1 / 60); dispatchEvent(new KeyboardEvent('keyup', { code, key: code })); e.game.advance(1 / 60); }; for (let i = 0; i < 12; i++) { out.push(e.TOWN.quarter.inbox.page); key('ArrowRight'); }
    N.length = n0; e.TOWN.quarter.inbox.page = 0; e.game.advance(1 / 60); return out; });
  check(new Set(pages).size > 1 && pages[0] === 0, `its pages turned by the arrow keys (${[...new Set(pages)].length} of them, with ${CHECK.entries.length} notes and 24 more)`, 'its pages: ' + JSON.stringify(pages));
  // a note's panel from its row, its PLAY: the note's own address, and marked tried
  const n0 = await page.evaluate(() => {
    const e = __ed, Q = e.TOWN.quarter, out = [], was = e.TOWN.open; e.TOWN.open = h => out.push(h); Q.inbox.page = 0;
    const key = code => { dispatchEvent(new KeyboardEvent('keydown', { code, key: code })); e.game.advance(1 / 60); dispatchEvent(new KeyboardEvent('keyup', { code, key: code })); e.game.advance(1 / 60); };
    key('ArrowDown'); key('ArrowUp'); key('Enter');   // (the first row: its note's panel)
    const X = Q.panel.X, b = X && Q.buttons(X); key('Enter');   // PLAY
    e.TOWN.open = was; return { key: X && X.key, buttons: b, opened: out, tried: X && Q.tried(X.entry), store: My3D2dge.store.get('front:tried') };
  });
  const fk = keyOf(CHECK, first), fr = routeOf(first.page, first.at || ''), fh = fnv([first.title, first.what, first.look || '', fr].join('\n'));
  check(n0.key === fk && n0.buttons && n0.buttons.includes('COPY A NOTE') && n0.buttons.includes('MARK TRIED') && n0.buttons.includes('ALL NOTES'), `a row opens its note's panel: ${n0.buttons && n0.buttons.join(', ')}`, 'the note\'s panel: ' + JSON.stringify(n0));
  check(n0.opened.length === 1 && n0.tried && n0.store && typeof n0.store[fh] === 'string', `its PLAY opens the note's page (${n0.opened[0]}) and marks it tried, under the hall's key and hash (front:tried ${fh})`, 'PLAY: ' + JSON.stringify(n0));
  await page.reload(); await page.waitForFunction(() => window.__ed && __ed.ED.L && __ed.ED.L.map && __ed.ED.hero, null, { timeout: 60000 });
  const kept = await page.evaluate(k => { const Q = __ed.TOWN.quarter, X = Q.workshop().notes.find(p => p.key === k); return { tried: Q.tried(X.entry), left: __ed.TOWN.notesLeft() }; }, fk);
  check(kept.tried && kept.left === CHECK.entries.length - 1, `the mark kept across a reload (${kept.left} left)`, 'after a reload: ' + JSON.stringify(kept));
  const back = await page.evaluate(k => { const e = __ed, Q = e.TOWN.quarter, X = Q.workshop().notes.find(p => p.key === k); e.UI.closeAll(); e.UI.open('exhibit', { X }); const B = Q.buttons(X), i = B.indexOf('MARK UNTRIED'); e.UI.focus = i; e.UI.keyNav = true; dispatchEvent(new KeyboardEvent('keydown', { code: 'Enter', key: 'Enter' })); e.game.advance(1 / 60); dispatchEvent(new KeyboardEvent('keyup', { code: 'Enter', key: 'Enter' })); e.game.advance(1 / 60); return { i, tried: Q.tried(X.entry) }; }, fk);
  check(back.i >= 0 && !back.tried, 'Mark untried takes the mark back', 'Mark untried: ' + JSON.stringify(back));
  await close('the inbox');
}
// marks the hall set: shown tried here (the same key, the same hash of the note's words and route)
{
  const N = CHECK.entries[2], h = fnv([N.title, N.what, N.look || '', routeOf(N.page, N.at || '')].join('\n'));
  const { page, close } = await open('check', undefined, { init: `localStorage.setItem('my3d2dge:front:tried', JSON.stringify({ '${h}': '0.117.0' }))` });
  const t = await page.evaluate(k => { const Q = __ed.TOWN.quarter, X = Q.workshop().notes.find(p => p.key === k); return { tried: Q.tried(X.entry), left: __ed.TOWN.notesLeft() }; }, keyOf(CHECK, N));
  check(t.tried && t.left === CHECK.entries.length - 1, `a mark set in the hall (v0.117.0) shows tried here: ${N.title}`, 'the hall\'s mark: ' + JSON.stringify(t));
  await close('the hall\'s marks');
}
// Copy a note: where the clipboard refuses, where there is none, and in a recorded session: the box, its text selected
for (const [what, init, rec] of [['the clipboard refusing', `navigator.clipboard.writeText = () => Promise.reject(new DOMException('refused', 'NotAllowedError'))`, false], ['no navigator.clipboard', `Object.defineProperty(navigator, 'clipboard', { value: undefined })`, false], ['a recorded session (the clipboard willing)', `navigator.clipboard.writeText = () => Promise.resolve()`, true]]) {
  const N = CHECK.entries[0], k = keyOf(CHECK, N);
  const { page, close } = await open('at/' + k, undefined, { init, query: rec ? '?record=1' : '' });
  const r = await page.evaluate(async () => {
    const e = __ed, Q = e.TOWN.quarter, B = Q.buttons(Q.panel.X), i = B.indexOf('COPY A NOTE'); e.UI.focus = i; e.UI.keyNav = true;
    dispatchEvent(new KeyboardEvent('keydown', { code: 'Enter', key: 'Enter' })); e.game.advance(1 / 60); dispatchEvent(new KeyboardEvent('keyup', { code: 'Enter', key: 'Enter' })); e.game.advance(1 / 60);
    await new Promise(r0 => setTimeout(r0, 150)); e.game.advance(1 / 60);
    const d = document.getElementById('ed-copy'), ta = d && d.querySelector('textarea');
    return { top: e.UI.top() && e.UI.top().id, open: !!(d && d.open), text: ta && ta.value, sel: ta ? [ta.selectionStart, ta.selectionEnd] : null };
  });
  const want = [N.title, null, routeOf(N.page, N.at || '')];
  check(r.top === 'copybox' && r.open && r.text && r.text.startsWith(N.title + ' · ') && r.text.endsWith(' · ' + want[2]) && r.sel && r.sel[0] === 0 && r.sel[1] === r.text.length, `Copy a note with ${what}: the box, its text the note's title, the build and its route, selected`, `Copy a note with ${what}: ` + JSON.stringify(r));
  await page.keyboard.press('Escape'); await page.waitForTimeout(150);
  const after = await page.evaluate(() => ({ top: __ed.UI.top() && __ed.UI.top().id, open: !!(document.getElementById('ed-copy') || {}).open }));
  check(after.top === 'exhibit' && !after.open, `Copy a note with ${what}: Escape closes the box, the note's panel under it`, `after Escape: ` + JSON.stringify(after));
  await close('Copy a note with ' + what);
}
// the routes: #at/<key> for a folded kit (its host, its own panel), each station's page's way home, a note's #at/
{
  const [fk, fr] = KIT_ROUTES.find(([, r]) => r !== HOSTS.anvil && r !== HOSTS.door3d), host = is3dRoute(fr) ? 'door3d' : 'anvil';
  const { page, close } = await open('at/' + fk);
  const r = await page.evaluate(k => { const e = __ed, X = e.ED.L.places.find(p => p.key === k), h = e.ED.hero; return { inside: e.ED.L.inside, open: e.TOWN.quarter.panel.X && e.TOWN.quarter.panel.X.key, at: X && Math.hypot(h.x - X.vx, h.y - X.vy) < 1, host: X && X.host && X.host.look }; }, fk);
  check(r.inside === 'workshop' && r.open === fk && r.at && r.host === host, `#at/${fk}: a folded kit's own panel, at its host's (${host === 'anvil' ? 'the great anvil' : 'the door ajar'})`, `#at/${fk}: ` + JSON.stringify(r));
  await close('#at/' + fk);
}
// (each kit's page by its name: the 2D kit's way home is the great anvil, a 3D kit's the door, the one folded into it too)
const STATION = Object.assign({ 'asset-lab': 'shelf', 'mocap-lab': 'stage' }, ...KIT_ROUTES.map(([, r]) => ({ [r.slice(6).split('#')[0]]: is3dRoute(r) ? 'door3d' : 'anvil' })));
for (const pid of Object.keys(STATION)) {
  const { page, close } = await open(pid);
  const r = await page.evaluate(() => { const e = __ed, h = e.ED.hero, X = e.ED.L.places.find(p => Math.hypot(h.x - p.vx, h.y - p.vy) < 1 && p.station); return { inside: e.ED.L.inside, look: X && X.look, top: e.UI.top() && e.UI.top().id }; });
  const want = STATION[pid];
  check(r.inside === 'workshop' && r.look === want && !r.top, `#${pid} (its way home): before its station (${want}), nothing open`, `#${pid}: ` + JSON.stringify(r));
  await close('#' + pid);
}

// the devices: the inbox and every note's panel fit the screen, every button drawn; on touch a finger tall
for (const [name, vp, ctx] of [['390x844 with touch', { width: 390, height: 844 }, { deviceScaleFactor: 3, isMobile: true, hasTouch: true }], ['844x390 with touch', { width: 844, height: 390 }, { deviceScaleFactor: 3, isMobile: true, hasTouch: true }], ['1280x800', { width: 1280, height: 800 }], ['1920x1080', { width: 1920, height: 1080 }]]) {
  const { page, close } = await open('check', vp, { ctx });
  const fit = await page.evaluate(() => {
    const e = __ed, sc = e.game.screen, W = e.game.W, H = e.game.H, css = r => r.h * (sc.S || 1) / (sc.dpr || 1), btns = () => e.UI.hot.filter(r => r.label && r.click && r.w > 30 && r.h < 80);
    e.game.advance(1 / 60, { draw: true });
    const P0 = e.UI.panels.inbox, ib = { fits: P0.w(W, H) <= W && P0.h(W, H) <= H - 8, rows: btns().length, css: Math.min(...btns().map(css)) };
    const notes = [];
    for (const X of e.TOWN.quarter.workshop().notes) {
      e.UI.closeAll(); e.UI.open('exhibit', { X }); e.game.advance(1 / 60, { draw: true });
      const Q = e.UI.panels.exhibit, n = e.TOWN.quarter.buttons(X).length, b = btns();
      notes.push({ key: X.key, fits: Q.w(W, H) <= W && Q.h(W, H) <= H - 8 && b.length === n, n, drawn: b.length, css: Math.min(...b.map(css)) });
    }
    e.UI.closeAll(); return { ib, notes };
  });
  check(fit.ib.fits && fit.ib.rows >= 4, `${name}: the inbox fits, ${fit.ib.rows} buttons on its page`, `${name}: the inbox ` + JSON.stringify(fit.ib));
  check(fit.notes.every(f => f.fits), `${name}: every note's panel fits, all its buttons drawn (up to ${Math.max(...fit.notes.map(f => f.n))})`, `${name}: ` + JSON.stringify(fit.notes.filter(f => !f.fits).slice(0, 4)));
  if (ctx) check(fit.ib.css >= 44 && fit.notes.every(f => f.css >= 44), `${name}: the inbox's rows and the notes' buttons a finger tall`, `${name}: CSS px ` + JSON.stringify([fit.ib.css, fit.notes.map(f => f.css)]));
  await close('the inbox, ' + name);
}

/* ---------- 6. the play file's home (M4) ---------- */
console.log('6. the play file\'s home');
const ROOT = pathToFileURL(resolve('index.html')).href, { pages: playPages } = await import('./play.mjs');
/** a fresh page at an address of the play file (from the file), its errors collected; o.init: a script before it loads */
async function rootPage(address, o = {}) {
  const ctx = await browser.newContext({ viewport: o.viewport || { width: 1280, height: 720 } }), page = await ctx.newPage(), errors = [];
  if (o.init) await page.addInitScript(o.init);
  page.on('pageerror', e => errors.push('page error: ' + (e && e.message || e)));
  await page.goto(ROOT + address);
  return { page, ctx, errors };
}
const emberdeepUp = page => page.waitForFunction(() => window.__ed && __ed.ED && __ed.game && __ed.game.time > 0 && (__ed.ED.L || __ed.game.sceneName === 'title'), null, { timeout: 60000 });
const listUp = page => page.waitForFunction(() => document.querySelector('h1') && document.querySelector('h1').textContent === 'my-3D2dge' && document.querySelector('#line article'), null, { timeout: 30000 });
{
  // the root: Emberdeep's title, the address kept; its two items in the play file only
  const { page, ctx, errors } = await rootPage('');
  await emberdeepUp(page); await page.waitForTimeout(400);
  const at = await page.evaluate(() => ({ title: document.title, scene: __ed.game.sceneName, url: location.search + location.hash, play: __play && __play.home, failed: __play && __play.failed }));
  const words = await drawn(page);
  check(at.scene === 'title' && at.title === (readFileSync('examples/emberdeep.html', 'utf8').match(/<title>([^<]*)<\/title>/) || [])[1] && at.url === '' && at.play === 'emberdeep' && !at.failed, 'the root boots Emberdeep: its title the first paint, the address the root\'s', 'the root: ' + JSON.stringify(at));
  const left = CHECK.entries.length;
  const tc = words.indexOf('TO CHECK · ' + left + ' LEFT'), gi = words.indexOf('GALLERY');
  check(!words.includes('EVERY PAGE') && tc > 0 && tc === gi + 1, `its title offers TO CHECK · ${left} LEFT, below the GALLERY, and no EVERY PAGE (D259)`, 'the title drew ' + JSON.stringify(words.filter(w => /^[A-Z ·0-9]+$/.test(w) && w !== 'EMBERDEEP').slice(0, 12)));
  check(!errors.length, 'the root: no page error', 'the root: ' + errors.slice(0, 3).join(' | '));
  // the list, where the game's Every page goes (Settings, Keys & help: TOWN.everyPage)
  await Promise.all([page.waitForURL(u => /[?&]list\b/.test(u), { timeout: 15000 }).catch(() => {}), page.evaluate(() => location.assign(__ed.TOWN.everyPage()))]);
  await listUp(page).catch(() => {});
  const L = await page.evaluate(() => ({ h1: document.querySelector('h1') && document.querySelector('h1').textContent, engine: !!window.My3D2dge, url: location.search }));
  check(L.h1 === 'my-3D2dge' && !L.engine && L.url === '?list', 'Every page: the list (?list), with no engine', 'Every page: ' + JSON.stringify(L));
  await ctx.close();
}
{
  // TO CHECK: the Notice Board's inbox, a quiet hero
  const { page, ctx } = await rootPage('');
  await emberdeepUp(page); await page.waitForTimeout(400);
  const tw = await drawn(page), down = tw.findIndex(w => /^TO CHECK/.test(w)) - tw.indexOf('NEW GAME');   // (the menu from its first item, NEW GAME with no save, down to TO CHECK)
  for (const k of [...Array(Math.max(0, down)).fill('ArrowDown'), 'Enter']) { await page.keyboard.press(k); await page.waitForTimeout(120); }
  await page.waitForFunction(() => __ed.ED.L && __ed.ED.L.inside === 'workshop' && __ed.UI.top(), null, { timeout: 10000 }).catch(() => {});
  const r = await page.evaluate(() => ({ inside: __ed.ED.L && __ed.ED.L.inside, top: __ed.UI.top() && __ed.UI.top().id }));
  check(r.inside === 'workshop' && r.top === 'inbox', 'TO CHECK: the Workshop, the Notice Board\'s inbox open', 'TO CHECK: ' + JSON.stringify(r));
  await ctx.close();
  // Emberdeep's own page has neither
  const own = await open('');
  const w2 = await drawn(own.page);
  check(!w2.includes('EVERY PAGE') && !w2.some(w => /^TO CHECK/.test(w)), 'Emberdeep\'s own page: neither item on its title', 'Emberdeep\'s own title drew ' + JSON.stringify(w2.filter(w => /PAGE|CHECK/.test(w))));
  await own.close('Emberdeep\'s own title');
}
{
  // the home opens as soon as its own part of the file is in (D251): over a server that sends the file up to the word
  // after the home's page and then holds the rest until the title shows; the rest, arriving, leaves the page alone
  const html = readFileSync('index.html', 'utf8'), word = '<script>window.__play && __play.come && __play.come("emberdeep");</script>', at = html.indexOf(word), cut = at + word.length;
  const before = [...html.slice(0, at).matchAll(/<script type="text\/plain" data-(part|page)="([^"]+)"/g)].map(m => m[1] + ' ' + m[2]), uses = new Set(html.slice(html.indexOf('data-page="emberdeep"'), at).match(/(?<=\uE001)[\w/]+(?=\uE001)/g).flatMap(h => h.split('/')));   // (a script told apart is two: its text, and what is in its holes)
  check(at > 0 && html.indexOf(word, cut) < 0 && before.at(-1) === 'page emberdeep' && before.slice(0, -1).every(b => uses.has(b.slice(5))) && before.length === uses.size + 1,
    `the file's first ${(Buffer.byteLength(html.slice(0, cut)) / 2 ** 20).toFixed(1)} MiB of ${(Buffer.byteLength(html) / 2 ** 20).toFixed(1)} are its home: Emberdeep's page after the ${uses.size} shared parts it refers to, and no others`, 'before the home opens: ' + JSON.stringify(before));
  let more = null; const go = new Promise(r => { more = r; });
  const server = createServer(async (q, r) => { if (!/^\/(\?|$)/.test(q.url)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); r.write(html.slice(0, cut)); await go; r.end(html.slice(cut)); });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 } }), page = await ctx.newPage(), errors = [];
  page.on('pageerror', e => errors.push('page error: ' + (e && e.message || e)));
  page.goto(`http://127.0.0.1:${server.address().port}/`).catch(() => {});
  const early = await emberdeepUp(page).then(() => true, () => false);
  const look = () => page.evaluate(() => ({ scene: __ed.game.sceneName, t: __ed.game.time, data: document.querySelectorAll('script[data-part],script[data-page]').length, kids: document.body.children.length, failed: __play.failed }));
  const a = early ? await look() : null; more(); await page.waitForTimeout(2500); const b = early ? await look() : null;
  check(early && a.scene === 'title', 'its title is up and playing with the rest of the file still to come', 'with the rest held back: ' + JSON.stringify(a));
  check(early && b.scene === 'title' && b.t > a.t + 1 && !a.data && !b.data && b.kids === a.kids && !b.failed && !errors.length, 'the rest, arriving, adds nothing to the page and stops nothing', 'once the rest came: ' + JSON.stringify({ a, b, errors: errors.slice(0, 2) }));
  await ctx.close(); server.close(); server.closeAllConnections();
}
{
  // the engine runs before that, as soon as it is in, and what it listens for outlives the page it ran in: sent up to the word after the
  // engine and held there, it is there with nothing of the game's; the rest sent, the title comes up, and an error after it is told on the screen
  const html = readFileSync('index.html', 'utf8'), m = /<script>window\.__play && __play\.first && __play\.first\("[\w/]+", "emberdeep"\);<\/script>/.exec(html), cut = m ? m.index + m[0].length : 0; let more = null; const go = new Promise(r => { more = r; });
  check(m && cut < html.indexOf('data-page="emberdeep"'), 'a word to the bootstrap follows the engine, the first of the home\'s parts', 'no word after the engine');
  const server = createServer(async (q, r) => { if (!/^\/(\?|$)/.test(q.url)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); r.write(html.slice(0, cut)); await go; r.end(html.slice(cut)); });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 } }), page = await ctx.newPage(); page.on('pageerror', () => {});
  page.goto(`http://127.0.0.1:${server.address().port}/`).catch(() => {});
  const early = await page.waitForFunction(() => !!window.My3D2dge, null, { timeout: 30000 }).then(() => page.evaluate(() => ({ game: !!window.__ed, splash: !!document.querySelector('#e3-boot') })), () => null); more();
  const up = await emberdeepUp(page).then(() => true, () => false); await page.evaluate(() => { setTimeout(() => { throw new Error('a late error (the test)'); }, 0); }); await page.waitForTimeout(300);
  const told = await page.evaluate(() => [...document.body.children].some(e => e.tagName !== 'SCRIPT' && /a late error \(the test\)/.test(e.innerText || '')));
  check(early && !early.game && early.splash && up && told, 'the engine runs while the rest is still to come, and tells of an error after it all the same', JSON.stringify({ early, up, told }));
  await ctx.close(); server.close(); server.closeAllConnections();
}
// the list forms: ?list, #list, a section's #id
for (const address of ['?list', '#list', '#kits', '#check']) {
  const { page, ctx } = await rootPage(address);
  await listUp(page).catch(() => {}); await page.waitForTimeout(300);
  const L = await page.evaluate(() => ({ h1: document.querySelector('h1') && document.querySelector('h1').textContent, ed: !!window.__ed, engine: !!window.My3D2dge }));
  check(L.h1 === 'my-3D2dge' && !L.ed && !L.engine, `${address}: the list, with no engine`, `${address}: ` + JSON.stringify(L));
  await ctx.close();
}
// a broken boot: back to the list, at the section its address named
for (const [what, init, address, sec] of [['Emberdeep throwing as it starts', `Object.defineProperty(window, '__ed', { configurable: true, set() { throw new Error('a broken Emberdeep (the test)'); }, get() { return undefined; } })`, '#at/check/' + keyOf(CHECK, CHECK.entries[0]).split('/')[1], 'check'],
  ['Emberdeep never stepping once its boot ends', `(() => { const raf = window.requestAnimationFrame.bind(window); let stop = false, armed = false;
    window.requestAnimationFrame = f => { const g = window.__ed && window.__ed.game; if (g && !armed) { armed = true; Promise.resolve(g.booted).then(() => { stop = true; }); } return raf(t => { if (!stop) f(t); }); }; })()`, '#mocap-lab', null]]) {
  const { page, ctx } = await rootPage(address, { init });
  await page.waitForURL(u => /[?&]list\b/.test(u), { timeout: 20000 }).catch(() => {});
  await listUp(page).catch(() => {});
  const L = await page.evaluate(() => ({ h1: document.querySelector('h1') && document.querySelector('h1').textContent, search: location.search, hash: location.hash }));
  check(L.h1 === 'my-3D2dge' && L.search === '?list' && L.hash === (sec ? '#' + sec : ''), `a broken boot (${what}): back to the list${sec ? ', at #' + sec : ''}`, `a broken boot (${what}): ` + JSON.stringify(L));
  await ctx.close();
}
// the head's lines (every word of the list's prose a labs.* line)
{
  const html = readFileSync('index.html', 'utf8');
  const m = /<script type="application\/json" id="game-lines">\n([\s\S]*?)\n<\/script>/.exec(html.slice(0, html.indexOf('</head>'))), block = m && JSON.parse(m[1]);
  const prose = LABS.sections.flatMap(S => [S.title, S.about].concat(S.entries.flatMap(L => [L.title, L.what, L.look, L.made].filter(Boolean))));
  const vals = new Set(block ? Object.values(block.lines) : []), missing = prose.filter(t => !vals.has(t));
  check(block && !missing.length && Object.keys(block.lines).some(k => k.startsWith('engine.')), `the head's lines: the list's prose, every word of it a labs.* line (${prose.length}), and the engine's`, 'not lines: ' + JSON.stringify(missing.slice(0, 4)));
}
// every carried page's way home (?#<its id>): at its place in the quarter, nothing open (a folded kit's, its host's)
const PLACE = { emberdeep: 'line/emberdeep', shooter: 'kits/shooter', '3d-action': 'kits/3d_action', '3d-shooter': 'kits/3d_action', 'asset-lab': 'keep/asset_lab', 'mocap-lab': 'keep/mocap_lab' };
const TEMPORARY = new Set(((LABS.sections.find(S => S.id === 'temporary') || {}).entries || []).map(L => L.page));   // (a prototype comes and goes: its place is its scaffold)
for (const [id] of playPages('.')) {
  if (id === 'playground') continue;   // (Emberdeep's page with the playground: its way home is Emberdeep's, and ?#playground is the playground, tools/title-test.mjs)
  const { page, ctx, errors } = await rootPage('?#' + id);
  await emberdeepUp(page).catch(() => {}); await page.waitForTimeout(250);
  const r = await page.evaluate(() => { const e = __ed, h = e.ED.hero, L = e.ED.L, X = L && (L.places || []).find(p => !p.note && !p.folded && Math.hypot(h.x - p.vx, h.y - p.vy) < 1); return { inside: L && L.inside, key: X && X.key, top: e.UI.top() && e.UI.top().id }; });
  const want = PLACE[id] || (TEMPORARY.has(id) ? 'its scaffold' : '?'), at = PLACE[id] ? r.key === PLACE[id] : TEMPORARY.has(id) && /^temporary\//.test(r.key || '');
  check(at && !r.top && !errors.length, `?#${id} (its way home): before ${want}, nothing open`, `?#${id}: ` + JSON.stringify(r) + ' ' + errors.slice(0, 2).join(' | '));
  await ctx.close();
}
// leaving by PLAY: the address names where he stood (#at/<key>), so the browser's Back comes back to it, its panel open
// (D127); the address's language (?lang=, as 52in1 passes it) goes into the page, and the page's way home, which drops
// it, gets it back (the Mocap Lab's station: a page with an All labs link, the road's early demos retired)
{
  const { page, ctx, errors } = await rootPage('?lang=en-XA#at/keep/mocap_lab');
  const panelOn = key => page.waitForFunction(k => window.__ed && __ed.UI.top() && __ed.UI.top().id === 'exhibit' && __ed.TOWN.quarter.panel.X && __ed.TOWN.quarter.panel.X.key === k, key, { timeout: 30000 }).then(() => true, () => false);
  await emberdeepUp(page).catch(() => {}); await panelOn('keep/mocap_lab'); await page.waitForTimeout(300);
  await page.evaluate(() => window.history.replaceState(null, '', '?lang=en-XA#workshop'));   // (as if he had walked there from the door)
  for (const k of ['ArrowDown', 'ArrowUp']) { await page.keyboard.press(k); await page.waitForTimeout(100); }   // (the arrows take the focus: PLAY)
  await Promise.all([page.waitForURL(u => /[?&]play=mocap-lab\b/.test(u), { timeout: 15000 }).catch(() => {}), page.keyboard.press('Enter')]);
  const out = await page.evaluate(() => location.search);
  await page.waitForSelector('a.to-labs', { timeout: 30000 }).catch(() => {});
  await page.goBack().catch(() => {});
  await emberdeepUp(page).catch(() => {});
  const backOpen = await panelOn('keep/mocap_lab'), backAt = await page.evaluate(() => location.search + location.hash);
  await page.goForward().catch(() => {});
  await page.waitForSelector('a.to-labs', { timeout: 30000 }).catch(() => {});
  await Promise.all([page.waitForURL(u => !/[?&]play=/.test(u), { timeout: 15000 }).catch(() => {}), page.locator('a.to-labs').click().catch(() => {})]);
  await emberdeepUp(page).catch(() => {}); await page.waitForTimeout(400);
  const home = await page.evaluate(() => ({ search: location.search, hash: location.hash, inside: __ed.ED.L && __ed.ED.L.inside, top: __ed.UI.top() && __ed.UI.top().id }));
  check(out === '?play=mocap-lab&lang=en-XA', 'PLAY carries the address\'s ?lang= into the page (?play=mocap-lab&lang=en-XA)', 'PLAY went to ' + out);
  check(backOpen && backAt === '?lang=en-XA#at/keep/mocap_lab', 'the browser\'s Back: the Mocap Lab\'s station, its panel open (the address PLAY wrote: ?lang=en-XA#at/keep/mocap_lab)', 'Back: ' + backAt + (backOpen ? '' : ', no panel'));
  check(home.search === '?lang=en-XA' && home.hash === '#mocap-lab' && home.inside === 'workshop' && !home.top && !errors.length,
    'the page\'s way home (All labs: ?#mocap-lab) gets the language back (?lang=en-XA#mocap-lab), in the Workshop, nothing open', 'the way home: ' + JSON.stringify(home) + ' ' + errors.slice(0, 2).join(' | '));
  await ctx.close();
}
// EVERY PAGE (and Settings' "Every page ↗") keeps the address's ?lang= as PLAY does, and so does every link of the list
{
  const { page, ctx, errors } = await rootPage('?lang=en-XA');
  await emberdeepUp(page).catch(() => {});
  const every = await page.evaluate(() => window.__ed && __ed.TOWN.everyPage());
  await page.goto(ROOT + '?list&lang=en-XA'); await listUp(page).catch(() => {});
  const hrefs = await page.evaluate(() => [...document.querySelectorAll('#list a')].map(a => a.getAttribute('href')));
  check(every === '?list&lang=en-XA' && hrefs.length > 10 && hrefs.every(h => /[?&]lang=en-XA(?:[&#]|$)/.test(h)) && !errors.length, `EVERY PAGE keeps the language (${every}), and so do the list's ${hrefs.length} links`,
    'the language to the list and on: ' + JSON.stringify({ every, without: hrefs.filter(h => !/[?&]lang=en-XA(?:[&#]|$)/.test(h)).slice(0, 4), errors: errors.slice(0, 2) }));
  await ctx.close();
}
// the hall's old addresses
for (const [address, want] of [['#hall', s0 => s0.emberhold && !s0.inside], ['#gate', s0 => s0.inside === 'museum' && s0.open === 'line/emberdeep'], ['#board', s0 => s0.inside === 'workshop' && s0.top === 'inbox'],
  ['#board/' + keyOf(CHECK, CHECK.entries[1]).split('/')[1], s0 => s0.inside === 'workshop' && s0.open === keyOf(CHECK, CHECK.entries[1])], ['#wing/road', s0 => s0.inside === 'museum'], ['#wing/forge', s0 => s0.inside === 'workshop']]) {
  const { page, ctx } = await rootPage(address);
  await emberdeepUp(page).catch(() => {}); await page.waitForTimeout(250);
  const s0 = await page.evaluate(() => ({ emberhold: !!(__ed.ED.L && __ed.ED.L.emberhold), inside: __ed.ED.L && __ed.ED.L.inside, top: __ed.UI.top() && __ed.UI.top().id, open: __ed.TOWN.quarter.panel.X && __ed.TOWN.quarter.panel.X.key }));
  check(want(s0), `the hall's ${address}: ${s0.emberhold ? 'Emberhold' : s0.inside}${s0.top ? ', its ' + (s0.open || s0.top) + ' open' : ''}`, `the hall's ${address}: ` + JSON.stringify(s0));
  await ctx.close();
}

/* ---------- 7. the words (M5) ---------- */
console.log('7. the words');
{
  // the lines file, all of it in the head's block; every id the code reads in the file (a literal QW('<id>') or E.t of
  // a quarter. id, and the ids it makes: a house's, a room's, a lens view's, the history exhibit's, Wren's ordinals)
  const QL = JSON.parse(readFileSync('src/emberdeep/57-quarter.lines.json', 'utf8')).lines, html = readFileSync('index.html', 'utf8');
  const hm = /<script type="application\/json" id="game-lines">\n([\s\S]*?)\n<\/script>/.exec(html.slice(0, html.indexOf('</head>'))), block = hm ? JSON.parse(hm[1]).lines : {};
  const inHead = Object.keys(QL).filter(id => JSON.stringify(block[id]) !== JSON.stringify(QL[id]));
  const code = readFileSync('src/emberdeep/57-quarter.js', 'utf8') + readFileSync('src/emberdeep/56-town.js', 'utf8');
  const ids = new Set([...code.matchAll(/QW\('([a-z0-9_.]+)'/g)].map(m => 'quarter.' + m[1]).concat([...code.matchAll(/E\.t\('(quarter\.[a-z0-9_.]+)'/g)].map(m => m[1])).filter(id => !/[._]$/.test(id)));   // (a prefix the code finishes, 'hall.' + f: its ids are added below)
  for (const h of ['museum', 'workshop']) for (const k of ['sign.', 'use.enter_', 'use.leave_']) ids.add('quarter.' + k + h);
  ids.add('quarter.use.leave_annex'); for (const v of ['iso', 'three_quarter', 'top_down']) ids.add('quarter.lens.' + v);
  for (const f of ['title', 'made', 'what']) ids.add('quarter.hall.' + f); for (let n = 1; n <= 5; n++) ids.add('quarter.wren.nth_' + n);
  const missing = [...ids].filter(id => !(id in QL)), unused = Object.keys(QL).filter(id => !ids.has(id));
  check(!inHead.length && !missing.length && !unused.length, `the quarter's ${Object.keys(QL).length} lines all in the head's block, every one the code reads (and none it doesn't)`, 'the lines: not in the head ' + JSON.stringify(inHead.slice(0, 4)) + ', missing ' + JSON.stringify(missing.slice(0, 4)) + ', unused ' + JSON.stringify(unused.slice(0, 4)));
}
// a word the code wrote itself, under en-XA: three letters or more, with no bracket, no accent and no leader dot
const ownWords = texts => texts.filter(t => /[A-Za-z]{3}/.test(t) && !/[\[\]·áéíóúñçÁÉÍÓÚÑÇ]/.test(t));
/** the words a panel draws (its own draw, and its title by the UI's box), one frame */
const panelWords = (page, id) => page.evaluate(id => {
  const F = My3D2dge.font, P = __ed.UI.panels[id], t0 = F.text, ti0 = F.title, d0 = P.draw, seen = []; let on = false;
  F.text = function (g, s, ...a) { if (on) seen.push(String(s)); return t0.call(this, g, s, ...a); };
  F.title = function (g, s, ...a) { if (/^[A-Z\[]/.test(String(s))) seen.push(String(s)); return ti0.call(this, g, s, ...a); };
  P.draw = function (...a) { on = true; try { return d0.apply(this, a); } finally { on = false; } };
  try { __ed.game.advance(1 / 60, { draw: true }); } finally { F.text = t0; F.title = ti0; P.draw = d0; }
  return seen;
}, id);
{
  const note = keyOf(CHECK, CHECK.entries[0]), kit = (KIT_ROUTES.find(([, r]) => r !== HOSTS.anvil && r !== HOSTS.door3d) || [])[0];
  for (const [what, address] of [['Emberwell\'s panel (history)', '#at/line/emberwell'], ['a note\'s panel', '#at/' + note], ['a folded kit\'s panel', '#at/' + kit], ['the Waystone Hall\'s panel', '#at/museum/the_waystone_hall']]) {
    const { page, ctx, errors } = await rootPage('?lang=en-XA' + address);
    await emberdeepUp(page).catch(() => {});
    await page.waitForFunction(() => __ed.UI.top() && __ed.UI.top().id === 'exhibit', null, { timeout: 15000 }).catch(() => {}); await page.waitForTimeout(300);
    const T = await panelWords(page, 'exhibit'), own = ownWords(T), B = await page.evaluate(() => __ed.TOWN.quarter.buttons(__ed.TOWN.quarter.panel.X));
    check(T.length > 4 && !own.length && !ownWords(B).length && !errors.length, `under ?lang=en-XA, ${what}: every word a line (${T.length} texts, its buttons ${B.join(' ')})`, `${what} under en-XA: not lines ${JSON.stringify(own.concat(ownWords(B)).slice(0, 6))} of ${T.length}` + (errors.length ? ' ' + errors[0] : ''));
    if (what === 'a note\'s panel') {   // Copy a note's box, where the clipboard refuses: its words
      await page.evaluate(() => { navigator.clipboard.writeText = () => Promise.reject(new DOMException('refused', 'NotAllowedError')); });
      const i = await page.evaluate(() => __ed.TOWN.quarter.buttons(__ed.TOWN.quarter.panel.X).length - 3);   // (Copy a note: before All notes and Back)
      await page.evaluate(i => { const e = __ed; e.UI.focus = i; e.UI.keyNav = true; dispatchEvent(new KeyboardEvent('keydown', { code: 'Enter', key: 'Enter' })); e.game.advance(1 / 60); dispatchEvent(new KeyboardEvent('keyup', { code: 'Enter', key: 'Enter' })); e.game.advance(1 / 60); }, i);
      await page.waitForFunction(() => (document.getElementById('ed-copy') || {}).open, null, { timeout: 10000 }).catch(() => {});
      const box = await page.evaluate(() => { const d = document.getElementById('ed-copy'); return d ? [d.querySelector('h2').textContent, d.querySelector('header + p').textContent, d.querySelector('button').textContent] : []; });
      check(box.length === 3 && !ownWords(box).length, 'under ?lang=en-XA, Copy a note\'s box: its title, its words and its button lines', 'Copy a note\'s box: ' + JSON.stringify(box));
    }
    await ctx.close();
  }
  // the inbox; the uses' prompts; the signs over the doors, the Board's, the plates and an exhibit's tag; Wren's words
  {
    const { page, ctx } = await rootPage('?lang=en-XA#board');
    await emberdeepUp(page).catch(() => {});
    await page.waitForFunction(() => __ed.UI.top() && __ed.UI.top().id === 'inbox', null, { timeout: 15000 }).catch(() => {}); await page.waitForTimeout(300);
    const T = await panelWords(page, 'inbox'), own = ownWords(T);
    check(T.length > 4 && !own.length, `under ?lang=en-XA, the inbox: every word a line (${T.length} texts)`, 'the inbox under en-XA: not lines ' + JSON.stringify(own.slice(0, 6)));
    // every use's prompt and its touch word (the door's from just inside it: on its step he would walk out)
    const P = await page.evaluate(() => {
      const e = __ed, L = e.ED.L, h = e.ED.hero, out = []; e.UI.closeAll();
      for (const u of L.uses) { h.x = u.x; h.y = u.house ? u.y - 10 : u.y; h.vx = h.vy = 0; e.game.advance(2 / 60); out.push([e.UI.prompt, e.UI.promptVerb]); }
      return { out, still: e.ED.L === L };
    });
    const ownP = ownWords(P.out.flat().map(t => String(t || '').replace(/\{key:\w+\}/g, ''))), empty = P.out.filter(([p, v]) => !p || !v).length;
    check(P.out.length > 4 && P.still && !empty && !ownP.length, `under ?lang=en-XA, the Workshop's uses (${P.out.length}): every prompt and its touch word a line`, 'the uses: ' + JSON.stringify({ own: ownP.slice(0, 6), empty, still: P.still }));
    await ctx.close();
  }
  {
    // the square: the signs over the doors and the Board's, as their lines say (wrapped as the signs wrap them), never
    // their English; the doors' prompts
    const { page, ctx } = await rootPage('?lang=en-XA#quarter');
    await emberdeepUp(page).catch(() => {});
    await page.evaluate(() => { const e = __ed, D = e.ED.L.uses.filter(u => u.house), h = e.ED.hero; h.x = (D[0].x + D[1].x) / 2; h.y = D[0].y + 30; h.vx = h.vy = 0; e.game.advance(2); });   // (before the two doors, a few paces south; two seconds for the camera, which eases after him, to come up the lane)
    const want = await page.evaluate(() => { const t = (id, en) => My3D2dge.t(id, null, en).toUpperCase(), wrap = s => My3D2dge.font.wrap(s, 36, { align: 'center', font: 'tiny', outline: false });
      return [...wrap(t('quarter.sign.museum', 'Hall of the Road')), ...wrap(t('quarter.sign.workshop', 'Workshop')), t('quarter.sign.notices', 'Notices')]; });
    const T = await drawn(page), absent = want.filter(w => !T.includes(w)), english = ['HALL OF', 'THE ROAD', 'WORKSHOP', 'NOTICES'].filter(w => T.includes(w));
    const P = await page.evaluate(() => { const e = __ed, L = e.ED.L, h = e.ED.hero, out = []; for (const u of L.uses.filter(u => u.house)) { h.x = u.x; h.y = u.y; h.vx = h.vy = 0; e.game.advance(2 / 60); out.push(e.UI.prompt, e.UI.promptVerb); } return out; });
    const ownP = ownWords(P.map(t => String(t || '').replace(/\{key:\w+\}/g, '')));
    check(!absent.length && !english.length && !ownWords(want).length && P.length === 4 && !ownP.length, `under ?lang=en-XA, the square: the signs over the doors and the Board's lines (${want.join(' ')}), and the doors' prompts`, 'the square under en-XA: ' + JSON.stringify({ absent, english, prompts: P }));
    await ctx.close();
  }
  {
    // the museum: the lens's plate and the window's (YOU ARE HERE), an exhibit's tag as he nears it, never their English
    const { page, ctx } = await rootPage('?lang=en-XA#museum');
    await emberdeepUp(page).catch(() => {});
    const out = [];
    for (const key of ['line/perspective_lab', 'line/emberdeep']) {
      const w = await page.evaluate(k => {
        const e = __ed, X = e.ED.L.places.find(p => p.key === k), h = e.ED.hero, t = (id, en) => My3D2dge.t(id, null, en).toUpperCase(), id = 'labs.' + k.replace('/', '.');
        e.UI.closeAll(); h.x = X.vx; h.y = X.vy; h.vx = h.vy = 0; e.game.advance(2 / 60);
        const fake = [t(id + '.title', X.entry.title)], english = [X.entry.title.toUpperCase(), 'MADE ' + String(X.entry.made).toUpperCase()];
        if (X.look === 'window') { fake.push(t('quarter.sign.here', 'You are here')); english.push('YOU ARE HERE'); }
        if (X.look === 'lens') english.push('ISO', 'THREE-QUARTER', 'TOP-DOWN');
        return { fake, english, lens: X.look === 'lens' ? e.TOWN.quarter.lens.map(v => t('quarter.lens.' + v[3], v[0])) : null };
      }, key);
      const T = await drawn(page);
      out.push({ key, absent: w.fake.filter(f => !T.includes(f)), english: w.english.filter(f => T.includes(f)), lens: w.lens ? w.lens.some(f => T.includes(f)) : true });
    }
    const W = await page.evaluate(() => { const n = __ed.REG.npcs.wren, o = { tour: [{ X: __ed.ED.L.places.find(p => p.n === 1), at: [0, 0] }] }; return [n.name, n.title, ...n.hi, ...n.story(o), ...n.story(o)]; });
    check(out.every(o => !o.absent.length && !o.english.length && o.lens), 'under ?lang=en-XA, the museum: the lens\'s plate, the window\'s YOU ARE HERE and an exhibit\'s tag lines, never their English', 'the museum under en-XA: ' + JSON.stringify(out));
    check(W.length >= 7 && !ownWords(W).length, `under ?lang=en-XA, Wren's name, title, greetings and story lines`, 'Wren under en-XA: not lines ' + JSON.stringify(ownWords(W).slice(0, 4)));
    await ctx.close();
  }
}
await browser.close();
console.log(failures.length ? `\nFAILED ${failures.length} in ${Math.round((Date.now() - T0) / 1000)} s:\n  ${failures.join('\n  ')}` : `\nall passed in ${Math.round((Date.now() - T0) / 1000)} s`);
process.exit(failures.length ? 1 : 0);
