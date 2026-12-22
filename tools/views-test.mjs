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
const t0 = Date.now(), BIG = ['threequarter', 'iso', 'topdown'];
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
  check('bigmap: a small map drawn chunked and whole, the same pixels from 5 cameras in 3 views', r.diffs.every(d => d === 0) && r.chunks.length === 3 && r.chunks.every(n => n > 1) && r.whole.length === 3 && r.whole.every(Boolean) && !errors.length, `differing values ${r.diffs.join(' ')}; chunks ${r.chunks.join(' ')}${errors.length ? '; ' + errors.join(' | ') : ''}`);
  await page.close();
}
// 3. a zoom that glides, and pictures made ahead (engine sections 10 and 9): a room of walls, shapes and props. Gliding, few pictures are made, and once it holds still the frame is the one of a game that began at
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
    const first = E.prop('crate', { size: 5 }), used = E.prop('crate', { size: 6 }); for (let i = 1; i <= 1500; i++) { E.prop('crate', { size: 6 + i / 1e4 }); E.prop('crate', { size: 6 }); } out.gone = E.prop('crate', { size: 5 }) !== first; out.kept = E.prop('crate', { size: 6 }) === used;
    return out;
  });
  check('a gliding zoom: 90 frames of it make fewer pictures than a dozen jumps', r.one > 60 && r.glide < 12 * r.one, `${r.glide} canvases, ${r.one} for one zoom`);
  check('... and once it holds still, the frame of a game that began at that zoom', r.crisp === 0 && r.step === 0, `pixels off: ${r.crisp} after a glide, ${r.step} after a step of a twentieth`);
  check('pictures made ahead: the frame they are made in is as it was; a place\'s first frame makes none but a floor square or two past the screen\'s edge, and is the same', r.ready && r.seen === 0 && r.first <= 6 && r.same === 0, `ready after ${r.asked} frames; pixels off ${r.seen} meanwhile, ${r.same} there; ${r.first} canvases made there`);
  check('props: the oldest unused go, one asked for all along stays', r.gone && r.kept);
  check('gliding and making ahead: no errors', !errors.length && !r.errors.length, [...errors, ...r.errors].slice(0, 3).join(' | '));
  await page.close();
}
// 4. on an emulated phone held upright: the big map's frames within the phone test's budget (update and draw), its floor's memory
const phone = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
for (const v of BIG) {   // the big map: 240 frames scrolling, the median and the 95th percentile, and the floor's memory after
  const page = await phone.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(pathToFileURL(BIGPAGE).href + '?view=' + v); await page.waitForFunction(() => window.__fx);
  const r = await page.evaluate(() => new Promise(res => { const fx = window.__fx, g = fx.game, d = []; let n = 0; const tick = () => { d.push(g.stats.renderMs + g.stats.updateMs); if (++n < 240) requestAnimationFrame(tick); else { const s = d.sort((a, b) => a - b), f = Object.values(fx.map.floors)[0]; res({ med: s[120], p95: s[228], mem: fx.map.floorBytes(), whole: f.w * f.h * 8, chunks: f.chunks.size }); } }; requestAnimationFrame(tick); }));
  const MB = n => (n / 1048576).toFixed(1) + ' MB';
  check(`bigmap ${v}: on a phone, scrolling a 256 x 256 map within 30 ms a frame (median and 95th percentile)`, r.med < 30 && r.p95 < 30 && !errors.length, `${r.med.toFixed(1)} ms, ${r.p95.toFixed(1)} ms${errors.length ? ', errors: ' + errors.join(' | ') : ''}`);
  check(`bigmap ${v}: its floor holds under 16 MB (the chunks near the camera)`, r.mem < 16 * 1048576, `${MB(r.mem)} in ${r.chunks} chunks; one bake of the whole floor: ${MB(r.whole)}`);
  await page.close();
}
await browser.close();
console.log(failures.length ? `\nviews test FAILED (${failures.length}):\n  ${failures.join('\n  ')}` : `\nviews test passed (${passed} checks, ${((Date.now() - t0) / 1000).toFixed(1)} s)`);
process.exit(failures.length ? 1 : 0);
