// The views suite (the genre plan's M7a): a TileMap's floor baked in chunks, on tools/fixtures/bigmap.html: a world map of
// 256 x 256 cells scrolled in three views, filmed into check-output/views/ twice from the same seed, the same pixels, with
// no errors; its floor's memory measured after the crossing (what the chunks near the camera hold, beside what one bake
// of the whole floor would); its frames within the phone test's budget on an emulated phone (30 ms: the median and the
// 95th percentile, so a chunk baked as it comes into view is no hitch); and a small map drawn chunked and whole, the same
// pixels from every camera tried. (The mode7 module's views, its first half, retired with the module: D277.)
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
// 3. on an emulated phone held upright: the big map's frames within the phone test's budget (update and draw), its floor's memory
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
