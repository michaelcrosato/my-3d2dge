// The views suite (the genre plan's M7a): a TileMap's floor baked in chunks, on tools/fixtures/bigmap.html: a world map of
// 256 x 256 cells scrolled in three views, filmed into check-output/views/ twice from the same seed, the same pixels, with
// no errors; its floor's memory measured after the crossing (what the chunks near the camera hold, beside what one bake
// of the whole floor would); its frames within the phone test's budget on an emulated phone (30 ms: the median and the
// 95th percentile, so a chunk baked as it comes into view is no hitch); a small map drawn chunked and whole, the same
// pixels from every camera tried; and a room whose zoom glides, or that was made ready ahead (r.ahead), the same pixels as one drawn fresh.
// Usage: node tools/views-test.mjs   (run node tools/build.mjs first; exit code 1 on a failure; CHROMIUM_PATH picks a
// browser)
import { chromium } from './browser.mjs';
import { mkdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..'), out = join(root, 'check-output/views');
mkdirSync(out, { recursive: true });
const failures = []; let passed = 0;
const check = (name, ok, detail = '') => { if (ok) { passed++; console.log('  ok   ' + name + (detail ? ': ' + detail : '')); } else { failures.push(name + (detail ? ': ' + detail : '')); console.log('  FAIL ' + name + (detail ? ': ' + detail : '')); } };
const t0 = Date.now(), BIG = ['topdown', 'iso', 'side'];
const BIGPAGE = join(root, 'tools/fixtures/bigmap.html');
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
// 1. the big map filmed twice from one seed in each view: the same pixels
for (const v of BIG) {
  const q = '?view=' + v, r = spawnSync(process.execPath, [join(root, 'tools/filmstrip.mjs'), BIGPAGE + q, '--steps', 'wait:200 | rec:12:20', '--compare', BIGPAGE + q, '--expect-same', '--seed', '1', '--cols', '6', '--scale', '1', '--out', join(out, 'bigmap-' + v + '.png')], { encoding: 'utf8' });
  const text = (r.stdout + r.stderr).trim();
  check(`bigmap ${v}: filmed twice, the same pixels`, r.status === 0 && /identical, pixel for pixel/.test(text), text.split('\n').slice(-1)[0]);
}
// 2. a small map chunked and whole: the same pixels, from cameras across it, in each view
{
  const page = await browser.newPage({ viewport: { width: 640, height: 360 } }), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(pathToFileURL(BIGPAGE).href); await page.waitForFunction(() => window.__fx);
  const r = await page.evaluate(views => {
    const fx = window.__fx, E = My3D2dge, g = fx.game, a = fx.small(true), b = fx.small(false), cv = document.getElementById('screen'), out = [];
    const shot = (m, x, y) => { fx.drawn = m; g.focus(x, y); g.cam.snap = true; g.advance(.1, { draw: true }); const c = E.mkCanvas(cv.width, cv.height), x2 = c.getContext('2d'); x2.drawImage(g.screen.buf, 0, 0); return x2.getImageData(0, 0, c.width, c.height).data; };
    fx.still = true;
    for (const v of views) { g.setView(v); for (const [x, y] of [[0, 0], [320, 240], [640, 480], [150, 400], [600, 60]]) { const p = shot(a, x, y), q = shot(b, x, y); let d = 0; for (let i = 0; i < p.length; i++) if (p[i] !== q[i]) d++; out.push(d); } }
    return { diffs: out, chunks: Object.values(a.floors).map(f => f.chunks && f.chunks.size), whole: Object.values(b.floors).map(f => !!f.cv) };
  }, BIG);
  check('bigmap: a small map drawn chunked and whole, the same pixels from 5 cameras in 3 views (from the side neither bakes a floor)', r.diffs.length === 15 && r.diffs.every(d => d === 0) && r.chunks.length === 2 && r.chunks.every(n => n > 1) && r.whole.length === 2 && r.whole.every(Boolean) && !errors.length, `differing values ${r.diffs.join(' ')}; chunks ${r.chunks.join(' ')}${errors.length ? '; ' + errors.join(' | ') : ''}`);
  await page.close();
}
// 3. from the side (engine section 13g): what the earth's pictures show, a pixel of each kind, and the frame round them
{
  const page = await browser.newPage({ viewport: { width: 640, height: 360 } }), errors = []; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(pathToFileURL(BIGPAGE).href); await page.waitForFunction(() => window.__fx);
  const r = await page.evaluate(() => {
    const E = My3D2dge, T = 16, rows = ['####################', '#..................#', '#...LL.............#', '#..................#', '#......oo~~....B...#', '#..................#', '####################'], out = {}; window.__fx.game.dispose && window.__fx.game.dispose(); document.body.innerHTML = '';
    const map = new E.TileMap({ rows, legend: { '#': 1, L: 2, B: 3, '~': { floor: 'water', block: true, depth: 20 }, o: { floor: 'pit', block: true } }, types: { 1: { h: 40, side: '#8a7a6a', top: '#d0c0b0' }, 2: { h: 20, side: '#4060a0', top: '#80a0e0' }, 3: { h: 12, side: '#a04030', top: '#f0a080' } }, floorTex: (x, y, tag) => tag === 'pit' ? null : tag === 'water' ? [40, 80, 200] : [90, 140, 60] }); map.laid = false; map.haze = 0;
    const c = document.createElement('canvas'); c.style.cssText = 'width:640px;height:360px'; document.body.append(c); const g = new E.Game({ canvas: c, res: [320, 180], view: 'side', bg: '#ff00ff', menu: false, corner: false }); g.lights.enabled = false; let sky = false; g.start({ update() {}, draw(r) { if (sky) r.sky(['#203050']); map.drawFloor(r); map.queueWalls(r); } });
    const at = (x, z, fy = 4.5 * T) => { g.cam.bounds = (v, tall) => map.bounds(v, tall); g.focus(x, fy, 16); g.cam.snap = true; g.advance(1 / 60, { draw: true }); const [px, py] = g.r.w(x, fy, z), b = g.screen.buf, d = b.getContext('2d').getImageData(Math.round(px), Math.round(py), 1, 1).data; return [d[0], d[1], d[2]]; }, B = '255,0,255';
    out.grass = at(3 * T, -.4); out.soil = at(3 * T, -14); out.deep = at(3 * T, -32); out.hole = at(8 * T, -4); out.under = at(8 * T, -33); out.water = at(10 * T, -8); out.bed = at(10 * T, -30); out.block = at(15.5 * T, 6); out.lid = at(15.5 * T, 11.6); out.over = at(15.5 * T, 30); out.behind = at(5 * T, 10); out.north = at(5 * T, 30); out.air = at(12 * T, 60) + '' === B; out.outside = at(20 * T + 4, 6);
    map.haze = 1; sky = true; map.air = '#ff0000'; out.pale = at(5 * T, 10); out.far = at(12 * T, 30); map.air = undefined; out.errors = g.errors.map(e => e.message); return out;
  });
  const lum = c => c[0] + c[1] + c[2], j = v => JSON.stringify(v);
  check('from the side: the floor\'s own colour on the ground, soil under it, darker the deeper', r.grass[1] > 130 && r.grass[1] > r.grass[0] * 1.3 && lum(r.soil) < lum(r.grass) * .7 && lum(r.deep) < lum(r.soil), j([r.grass, r.soil, r.deep]));
  check('... a hole goes down into the dark and lets go of it; water is blue as deep as it is, its bed under it', r.hole[1] < 40 && r.under[0] > r.hole[0] + 60 && r.under[2] > r.hole[2] + 60 && r.water[2] > r.water[0] * 2 && r.water[2] > 60 && r.bed[2] < r.bed[0] * 1.6, j([r.hole, r.under, r.water, r.bed]));
  check('... a block on the line is cut through in its own stone, its lid on it, what is behind over that', r.block[0] > r.block[2] * 1.5 && lum(r.lid) > lum(r.block) * 1.6 && r.over[0] !== 255, j([r.block, r.lid, r.over]));
  check('... behind the line the near wall and over it the far one, then nothing', r.behind[2] > r.behind[0] && r.north[0] > r.north[2] && r.air, j([r.behind, r.north, r.air]));
  check('... and the air between takes them toward its colour, the farther the more', r.pale[0] > r.behind[0] + 10 && r.far[0] - r.far[2] > r.pale[0] - r.behind[0], j([r.behind, r.pale, r.far])); check('from the side: no errors', !errors.length && !r.errors.length, [...errors, ...r.errors].slice(0, 3).join(' | ')); await page.close();
}
// 4. a zoom that glides, and pictures made ahead (engine sections 10 and 9): a room of walls, shapes and props. Gliding, few pictures are made, and once it holds still the frame is the one of a game that began at
// that zoom, pixel for pixel; a twentieth at once ends the same. r.ahead leaves the frame it runs in as it was, and the place's first frame makes none. The props kept are so many and no more
{
  const page = await browser.newPage({ viewport: { width: 640, height: 360 } }), errors = [];
  page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(pathToFileURL(BIGPAGE).href); await page.waitForFunction(() => window.__fx);
  const r = await page.evaluate(() => {
    const E = My3D2dge, out = {}; window.__fx.game.dispose && window.__fx.game.dispose(); window.requestAnimationFrame = () => 0; document.body.innerHTML = '';
    let made = 0; const mk = document.createElement.bind(document); document.createElement = (t, ...a) => { if (t === 'canvas') made++; return mk(t, ...a); };
    const names = E.PROPS.filter(n => { const p = E.prop(n); return !p.glow && !p.glowAt; }).slice(0, 24), shapes = ['barrel', 'crate', 'stool', 'table', 'chest', 'bench'].filter(id => E.SHAPES[id]);
    const place = () => { const R = E.rng(7), w = 24, h = 18, cells = Array.from({ length: w * h }, (_, i) => { const x = i % w, y = i / w | 0; return !x || !y || x === w - 1 || y === h - 1 || R() < .08 ? 1 : 0; }), map = new E.TileMap({ w, h, tile: 16, cells, chunks: true, types: { 1: { h: 22 } }, floorTex: (x, y) => E.tex.grass(x, y) }), T = [];
      for (let i = 0; i < 70; i++) T.push([i % 2 ? names[i % names.length] : null, shapes[i % shapes.length], 20 + R() * (w * 16 - 40), 20 + R() * (h * 16 - 40), R() * 6.28]); return r => { map.drawFloor(r); map.queueWalls(r); for (const [n, id, x, y, f] of T) if (n) r.prop(n, x, y, 0); else r.shape(id, x, y, 0, { facing: f }); }; };
    const game = (draw, zoom = 1) => { const c = mk('canvas'); c.style.cssText = 'width:640px;height:360px'; document.body.append(c); const g = new E.Game({ canvas: c, res: [320, 180], view: 'iso', bg: '#101018', menu: false, corner: false }); g.start({ update() {}, draw }); g.setZoom(zoom); g.focus(190, 140); g.cam.snap = true; g.advance(1 / 60, { draw: true }); return g; };
    const run = (g, n, f) => { for (let i = 1; i <= n; i++) { if (f) f(i); g.advance(1 / 60, { draw: true }); } }, px = g => { const b = g.screen.buf; return b.getContext('2d').getImageData(0, 0, b.width, b.height).data; }, off = (a, b) => { let n = 0; for (let i = 0; i < a.length; i += 4) if (a[i] !== b[i] || a[i + 1] !== b[i + 1] || a[i + 2] !== b[i + 2]) n++; return n; };
    const count = f => { const n = made; f(); return made - n; };
    const A = game(place()); run(A, 4); out.one = count(() => { A.setZoom(1.9); run(A, 1); }); A.setZoom(1); run(A, 4);   // (every picture anew, for one zoom)
    out.glide = count(() => run(A, 90, i => A.setZoom(1 + .3 * i / 90))); run(A, 30); out.crisp = off(px(A), px(game(place(), 1.3)));
    A.setZoom(1.25); run(A, 30); out.step = off(px(A), px(game(place(), 1.25)));
    const town = place(), title = place(); let on = title, ready = false, asked = 0; const bare = game(title), B = game(r => { on(r); if (on === title && !ready) { asked++; ready = r.ahead(town, { x: 230, y: 160, zoom: 1.5, ms: 2 }); } });
    for (let i = 0; i < 400 && !ready; i++) { run(B, 1); if (i < 8) out.seen = (out.seen || 0) + off(px(B), px(bare)); } out.ready = ready; out.asked = asked; on = town; out.first = count(() => { B.setZoom(1.5); B.focus(230, 160); B.cam.snap = true; run(B, 1); });
    const C = game(place(), 1.5); C.focus(230, 160); C.cam.snap = true; run(C, 1); out.same = off(px(B), px(C)); out.errors = [A, B, C].flatMap(g => g.errors.map(e => e.message));
    // props and sprites of many sizes: those no frame wants go, and however many one frame wants, none is made twice
    const first = E.prop('crate', { size: 5 }), used = E.prop('crate', { size: 6 }); for (let i = 1; i <= 1500; i++) { E.prop('crate', { size: 6 + i / 1e4 }); E.prop('crate', { size: 6 }); if (i % 10 === 0) run(bare, 1); } out.gone = E.prop('crate', { size: 5 }) !== first; out.kept = E.prop('crate', { size: 6 }) === used;
    const spr = E.sprite(['.yy.', 'yYYy', '.yy.'], { y: '#f0b020', Y: '#fff0a0' }), many = game(r => { for (let i = 0; i < 700; i++) r.prop('crate', 60 + i % 260, 40 + i % 190, 0, { size: .5 + i / 2000 }); for (let i = 0; i < 200; i++) r.sprite(60 + i, 140, 0, spr, { scale: 1 + i / 100 }); }); run(many, 3); out.again = count(() => run(many, 5));
    // walls side by side while the zoom glides: nothing shows between them; time stopped: crisp all the same
    const field = new E.TileMap({ w: 40, h: 40, tile: 16, cells: Array(1600).fill(1), types: { 1: { h: 22 } }, floorTex: () => [70, 70, 80] }); out.cracks = 0;
    for (const view of ['iso', 'topdown']) { const g = game(r => field.queueWalls(r)); g.o.bg = '#ff00ff'; g.lights.enabled = false; g.setView(view); g.focus(320, 320); g.cam.snap = true; run(g, 2); run(g, 30, i => { g.setZoom(1 + .3 * i / 30); g.advance(0, { draw: true }); const p = px(g); for (let j = 0; j < p.length; j += 4) if (p[j] === 255 && p[j + 1] === 0 && p[j + 2] === 255) out.cracks++; }); }
    // ... and settled wherever the glide was hard to end: a split screen of four views, a map that changes every other frame; a tall wall's top shows while its foot is far under the screen
    { const VS = ['iso', 'topdown', 'iso', 'topdown'], split = z => { const g = game(r => field.queueWalls(r), z); g.lights.enabled = false; g.splitScreen(4, { views: VS }); for (const v of g.viewports) { v.focus(320, 320); v.cam.snap = true; } run(g, 2); return g; }, [a, a1] = [split(1), split(1.05)]; a.setZoom(1.05); for (const g of [a, a1]) { run(g, 40); for (const v of g.viewports) v.cam.snap = true; run(g, 2); } const pa = px(a), pb = px(a1), W = a.screen.buf.width; out.four = count(() => run(a, 4)); for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const i = (y * W + x) * 4; if (pa[i] !== pb[i] || pa[i + 1] !== pb[i + 1] || pa[i + 2] !== pb[i + 2]) out.four++; }   // (the picture's last two rows and columns are past every view)
     
      const room = () => new E.TileMap({ w: 24, h: 18, tile: 16, cells: Array.from({ length: 432 }, (_, i) => i % 5 ? 0 : 1), types: { 1: { h: 22 } }, floorTex: () => [70, 70, 80] }), m = room(), n = room(), b = game(r => m.queueWalls(r)); b.setZoom(1.05); for (let i = 1; i <= 40; i++) { if (i % 2) for (const q of [m, n]) q.set(3, 3, i % 4 === 1 ? 1 : 0); run(b, 1); } out.edited = off(px(b), px(game(r => n.queueWalls(r), 1.05)));
      const high = new E.TileMap({ w: 40, h: 40, tile: 16, cells: Array(1600).fill(1), types: { 1: { h: 34 } }, floorTex: () => [70, 70, 80] }), t = game(r => high.queueWalls(r)); t.o.bg = '#ff00ff'; t.lights.enabled = false; t.setView('iso'); t.setZoom(3); t.focus(320, 320); t.cam.snap = true; run(t, 2); const p = px(t); out.foot = 0; for (let j = 0; j < p.length; j += 4) if (p[j] === 255 && p[j + 1] === 0 && p[j + 2] === 255) out.foot++; }
    const D = game(place(), 1.5); D.timeScale = 0; D.setZoom(1.55); run(D, 40); out.stopped = off(px(D), px(game(place(), 1.55)));
    // a small window shows what a larger one shows there: nothing that reaches into it, a tall thing's top or a shadow, is taken for out of sight
    out.missed = 0; { const R = E.rng(3), ids = Object.keys(E.SHAPES); let T = []; const draw = r => { for (const [n, x, y, f, k] of T) if (n < ids.length) r.shape(ids[n], x, y, 0, { facing: f, scale: k }); else r.prop(names[n % names.length], x, y, 0, { size: k }); }, small = game(draw), c = mk('canvas'); c.style.cssText = 'width:1120px;height:840px'; document.body.append(c); const large = new E.Game({ canvas: c, res: [560, 420], view: 'iso', bg: '#101018', menu: false, corner: false }); large.start({ update() {}, draw }); for (const g of [small, large]) g.lights.enabled = false;
      for (let i = 0; i < 150; i++) { T = Array.from({ length: 5 }, () => [R() * ids.length * 1.5 | 0, R() * 360 - 180, R() * 360 - 180, R() * 6.28, .7 + R() * .8]); for (const g of [small, large]) { g.setView(['iso', 'topdown'][i % 2]); g.setZoom([1, 1.25, 2, .75][i % 4]); g.focus(0, 0); g.cam.snap = true; run(g, 1); }
        const P = px(small), Q = px(large), W = small.screen.buf.width, H = small.screen.buf.height, W2 = large.screen.buf.width, dx = small.r.ix - large.r.ix, dy = small.r.iy - large.r.iy; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const a = (y * W + x) * 4, b = ((y + dy) * W2 + x + dx) * 4; if (P[a] !== Q[b] || P[a + 1] !== Q[b + 1] || P[a + 2] !== Q[b + 2]) out.missed++; } } out.errors.push(...small.errors.map(e => e.message)); }
    // r.ahead: at no time at all it still ends; one asked for inside another makes nothing and says so; bodies in it leave nothing; into a scene at a zoom near its own. A prop of no name costs no frame
    { const near = place(), pulse = r => r.prop('crate', 150, 140, 0, { size: 1 + .3 * Math.sin(r.game.real * 3) }); let ok = false, asked = 0; const w = game(r => { pulse(r); if (!ok && asked < 900) { asked++; ok = r.ahead(q => { pulse(q); near(q); }, { x: 230, y: 160, zoom: 1.5, ms: 0 }); } }); run(w, 899); w._hooks.draw = near; out.waited = { ok, asked, made: count(() => { w.setZoom(1.5); w.focus(230, 160); w.cam.snap = true; run(w, 1); }) }; }
    { let calls = 0, inner = null, ends = false; const there = place(), body = r => { r.actor(190, 140, 0, (g, x, y) => E.px.rect(g, x - 4, y - 20, 8, 20, '#ff0000'), { xray: true, ghost: { life: 1 } }); inner = r.ahead(town, {}); there(r); }; let g = null;
      g = new E.Game({ canvas: (() => { const c = mk('canvas'); c.style.cssText = 'width:640px;height:360px'; document.body.append(c); return c; })(), res: [320, 180], view: 'iso', bg: '#101018', menu: false, corner: false });
      g.start({ scenes: { title: { enter() { g.setZoom(1.45); }, update() {}, draw(r) { r.prop(undefined, 0, 0, 0); if (!ends && calls < 900) { calls++; ends = r.ahead(body, { x: 230, y: 160, zoom: 1.5, ms: 0 }); } } }, there: { enter() { g.setZoom(1.5); g.focus(230, 160); g.cam.snap = true; }, update() {}, draw: there } }, scene: 'title' }); run(g, 900 - 1); const blank = px(g); let stray = 0; for (let i = 0; i < blank.length; i += 4) if (blank[i] !== 16 || blank[i + 1] !== 16 || blank[i + 2] !== 24) stray++;
      g.go('there', null, { fade: 0 }); out.near = count(() => run(g, 1)); out.rest = { ends, calls, inner, stray, actors: g.stats.actors, scene: g.sceneName, errors: g.errors.length }; }
    return out;
  });
  check('a gliding zoom: 90 frames of it make fewer pictures than a dozen jumps', r.one > 60 && r.glide < 12 * r.one, `${r.glide} canvases, ${r.one} for one zoom`);
  check('... and once it holds still, the frame of a game that began at that zoom', r.crisp === 0 && r.step === 0, `pixels off: ${r.crisp} after a glide, ${r.step} after a step of a twentieth`);
  check('pictures made ahead: the frame they are made in is as it was; a place\'s first frame makes none but a floor square or two past the screen\'s edge, and is the same', r.ready && r.seen === 0 && r.first <= 6 && r.same === 0, `ready after ${r.asked} frames; pixels off ${r.seen} meanwhile, ${r.same} there; ${r.first} canvases made there`);
  check('props and sprites of many sizes: those no frame wants go, one asked for all along stays, and 700 on the screen at once are made once', r.gone && r.kept && r.again === 0, `${r.again} canvases in five more frames`);
  check('walls while the zoom glides: nothing shows between them; with time stopped they are crisp all the same', r.cracks === 0 && r.stopped === 0, `${r.cracks} pixels of the background, ${r.stopped} off`);
  check('... after a small step too: a split screen of four views, a map changed every other frame; a tall wall whose foot is far under the screen shows its top', r.four === 0 && r.edited === 0 && r.foot === 0, JSON.stringify({ four: r.four, edited: r.edited, foot: r.foot }));
  check('r.ahead ends with something in it that is never twice the same, and what it made waits for its place, whatever the title draws', r.waited.ok && r.waited.made <= 8, JSON.stringify(r.waited));
  check('a small window shows what a larger one shows there (150 random pictures)', r.missed === 0, `${r.missed} pixels missed`);
  check('r.ahead ends with no time given, makes nothing for one inside it, leaves no trace of a body, and serves a scene at a zoom near its own', r.rest.ends && r.rest.calls > 20 && r.rest.inner === false && r.rest.stray === 0 && r.near <= 8 && r.rest.scene === 'there' && !r.rest.errors, JSON.stringify({ ...r.rest, canvasesThere: r.near }));
  check('gliding and making ahead: no errors', !errors.length && !r.errors.length, [...errors, ...r.errors].slice(0, 3).join(' | '));
  await page.close();
}
// 4. on an emulated phone held upright: the big map's frames within the phone test's budget (update and draw), its floor's memory
const phone = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
for (const v of BIG) {   // the big map: 240 frames scrolling, the median and the 95th percentile, and the floor's memory after
  const page = await phone.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(pathToFileURL(BIGPAGE).href + '?view=' + v); await page.waitForFunction(() => window.__fx);
  const r = await page.evaluate(() => new Promise(res => { const fx = window.__fx, g = fx.game, d = []; let n = 0; const tick = () => { d.push(g.stats.renderMs + g.stats.updateMs); if (++n < 240) requestAnimationFrame(tick); else { const s = d.sort((a, b) => a - b), f = Object.values(fx.map.floors)[0]; res({ med: s[120], p95: s[228], mem: fx.map.floorBytes(), whole: f ? f.w * f.h * 8 : 0, chunks: f ? f.chunks.size : 0 }); } }; requestAnimationFrame(tick); }));
  const MB = n => (n / 1048576).toFixed(1) + ' MB';
  check(`bigmap ${v}: on a phone, scrolling a 256 x 256 map within 30 ms a frame (median and 95th percentile)`, r.med < 30 && r.p95 < 30 && !errors.length, `${r.med.toFixed(1)} ms, ${r.p95.toFixed(1)} ms${errors.length ? ', errors: ' + errors.join(' | ') : ''}`);
  check(`bigmap ${v}: its floor holds under 16 MB (the chunks near the camera; from the side the earth under the line)`, r.mem > 0 && r.mem < 16 * 1048576, r.chunks ? `${MB(r.mem)} in ${r.chunks} chunks; one bake of the whole floor: ${MB(r.whole)}` : MB(r.mem));
  await page.close();
}
await browser.close();
console.log(failures.length ? `\nviews test FAILED (${failures.length}):\n  ${failures.join('\n  ')}` : `\nviews test passed (${passed} checks, ${((Date.now() - t0) / 1000).toFixed(1)} s)`);
process.exit(failures.length ? 1 : 0);
