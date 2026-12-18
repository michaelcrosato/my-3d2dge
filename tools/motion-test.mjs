// The motion suite (the genre plan's M1, v0.62.0): what the presentation draws, filmed on tools/fixtures/motion.html
// (two scenes, the full engine from dist/my-3d2dge.js) into check-output/motion/:
//   the fade     game.go's white fade filmed going from one scene to the other beside the plain fade through black: frames
//                differ; it ends in the new scene, with no errors (the named transitions and the weather went, D277)
//   the filter   the screen filter darkens the canvas's rows as the picture is presented, leaves the game's buffer as it
//                was, and is off under a test harness (navigator.webdriver)
// The contract tests (tools/contract-test.mjs) hold the rest of M1: paths, frames, turns, wrap-around and the camera.
// Usage: node tools/motion-test.mjs   (exit code 1 on a failure; CHROMIUM_PATH picks a browser)
import { chromium } from './browser.mjs';
import { mkdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..'), out = join(root, 'check-output/motion'), PAGE = join(root, 'tools/fixtures/motion.html');
mkdirSync(out, { recursive: true });
const failures = []; let passed = 0;
const check = (name, ok, detail = '') => { if (ok) { passed++; console.log('  ok   ' + name); } else { failures.push(name + (detail ? ': ' + detail : '')); console.log('  FAIL ' + name + (detail ? ': ' + detail : '')); } };
const t0 = Date.now();
// film the page with query a beside query b (the same steps, seed 1): { differ, errors, text }
const film = (a, b, steps, name) => {
  const r = spawnSync(process.execPath, [join(root, 'tools/filmstrip.mjs'), PAGE + '?' + a, '--steps', steps, '--compare', PAGE + '?' + b, '--seed', '1', '--cols', '6', '--scale', '1', '--out', join(out, name + '.png')], { encoding: 'utf8' });
  const text = (r.stdout + r.stderr).trim();
  return { differ: /frames differ/.test(text), errors: /errors:/.test(text) || r.status === 2, text: text.split('\n').slice(-2).join(' | ') };
};

console.log('the fade');
const r = film('fade=white', 'fade=black', 'wait:400 | rec:12:3 | eval:__go()', 'fade-white');
check('white: filmed beside the fade through black, it draws its own frames', r.differ && !r.errors, r.text);

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
const open = async (query, o = {}) => {
  const page = await browser.newPage({ viewport: { width: 960, height: 720 } }), errors = [];
  if (o.real) await page.addInitScript(() => Object.defineProperty(Navigator.prototype, 'webdriver', { get: () => false }));
  page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
  await page.goto(pathToFileURL(PAGE).href + '?' + query);
  await page.waitForFunction(() => window.__game && window.__game.game.sceneName, null, { timeout: 20000 });
  return { page, errors };
};
{
  const { page, errors } = await open('fade=white');
  await page.evaluate(() => { const g = My3D2dge.current; g.stop(); window.__go(); for (let i = 0; i < 120; i++) g.advance(1 / 60, { draw: true }); });
  const scene = await page.evaluate(() => My3D2dge.current.sceneName);
  check('white: it ends in the new scene, with no errors', scene === 'b' && !errors.length, scene + ' ' + errors.join(' | '));
  await page.close();
}
{
  // one frame drawn twice, clean and filtered (the same state: the loop stopped), then under a harness
  const measure = page => page.evaluate(() => {
    const g = My3D2dge.current; g.advance(0, { draw: true });
    const c = g.screen.canvas, d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, S = g.screen.S, y0 = g.screen.OY + Math.floor(g.screen.H / 2) * S, x = Math.floor(c.width / 2);
    const lum = y => { const k = (y * c.width + x) * 4; return d[k] + d[k + 1] + d[k + 2]; };
    let dark = 0; for (let i = 0; i < 20; i++) { const top = y0 + i * S - Math.round(g.screen.fy * S); if (lum(top + S - 1) < lum(top) - 10) dark++; }
    const b = g.screen.buf, bd = b.getContext('2d').getImageData(0, 0, b.width, b.height).data; let h = 0; for (let i = 0; i < bd.length; i += 7) h = (h * 31 + bd[i]) >>> 0;
    return { dark, buf: h };
  });
  const real = await open('view=topdown', { real: true });
  await real.page.evaluate(() => My3D2dge.current.stop());
  const clean = await measure(real.page);
  await real.page.evaluate(() => My3D2dge.current.settings.set('filter', 'scanlines'));
  const lines = await measure(real.page);
  await real.page.close();
  const h = await open('view=topdown&filter=crt'); await h.page.evaluate(() => My3D2dge.current.stop()); const harness = await measure(h.page); await h.page.close();
  check(`the filter: scanlines darken the canvas's rows as it is presented (${lines.dark} of 20 rows), the buffer as it was`, lines.dark >= 15 && clean.dark <= 2 && lines.buf === clean.buf, JSON.stringify({ clean, lines }));
  check('the filter: off under a test harness (navigator.webdriver)', harness.dark <= 2, JSON.stringify(harness));
}
await browser.close();

console.log(`\n${failures.length ? failures.length + ' FAILED' : 'all ' + passed + ' passed'} in ${((Date.now() - t0) / 1000).toFixed(1)} s (strips in check-output/motion/)`);
process.exit(failures.length ? 1 : 0);
