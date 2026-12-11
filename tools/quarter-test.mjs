// The Lantern Quarter (src/emberdeep/56-town.js, its rooms 57-quarter.js; docs/HANDOFF-MUSEUM.md, section 5): Emberhold at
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
// Usage: node tools/quarter-test.mjs [page.html]   (run node tools/build.mjs first; CHROMIUM_PATH picks a browser).
// Exit code 1 on a failure.
import { chromium } from 'playwright';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const PAGE = pathToFileURL(resolve(process.argv[2] || 'examples/emberdeep.html')).href, T0 = Date.now();
const failures = [], ok = m => console.log('  ok   ' + m), fail = m => { failures.push(m); console.log('  FAIL ' + m); };
const check = (cond, good, bad) => cond ? ok(good) : fail(bad || good);
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
const VIEWS = ['iso', 'threequarter', 'topdown', 'brawler'];
/** a fresh page (its own storage) at a link, the game in its scene; its errors collected */
async function open(hash, viewport = { width: 1280, height: 720 }) {
  const ctx = await browser.newContext({ viewport }), page = await ctx.newPage(), errors = [];
  page.on('pageerror', e => errors.push('page error: ' + (e && e.message || e)));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(PAGE + (hash ? '#' + hash : ''));
  await page.waitForFunction(() => window.__ed && __ed.ED.L && __ed.ED.L.map && __ed.ED.hero && __ed.ED.hero.rig, null, { timeout: 60000 });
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
// a new game's intro: the card, the waystone's line, then where the quarter is
{
  const { page, close } = await open('');
  await page.evaluate(() => __ed.startGame(true));
  await page.waitForFunction(() => __ed.ED.mode === 'town' && __ed.ED.L.emberhold, null, { timeout: 8000 }).catch(() => {});
  await page.evaluate(() => __ed.game.advance(5.5));   // (the card, then at 4.5 s the two lines)
  const seen = new Set(); for (let i = 0; i < 4; i++) for (const w of await drawn(page)) seen.add(w);
  const text = [...seen].join(' '), way = text.indexOf('THE WAYSTONE IN THE SQUARE'), quarter = text.indexOf('THE LANTERN QUARTER');
  check(way >= 0 && quarter >= 0 && /EAST OF THE SQUARE/.test(text) && /KEEPS THE TOWN'S HISTORY/.test(text), 'a new game\'s intro says where the quarter is ("THE LANTERN QUARTER, EAST OF THE SQUARE, KEEPS THE TOWN\'S HISTORY") with the waystone\'s line', 'the intro drew ' + JSON.stringify([...seen].filter(w => w.length > 12)));
  await close('the intro');
}

await browser.close();
console.log(failures.length ? `\nFAILED ${failures.length} in ${Math.round((Date.now() - T0) / 1000)} s:\n  ${failures.join('\n  ')}` : `\nall passed in ${Math.round((Date.now() - T0) / 1000)} s`);
process.exit(failures.length ? 1 : 0);
