// The kits suite: every kit in dist/kits/ (node tools/build.mjs writes them), as a model gets it.
//   1. its title: no errors, and its menu lists its one slice
//   2. its proof: the slice's run(600) twice gives the same hash (a 2D slice's runs through the shell's proof(): a seeded
//      Math.random, the game clock from 0, scripted keys; a 3D slice's is its own world.hash()), with no errors
//   3. its bot, where its slice has one (bot(): it plays to the end through the game's own rules, as a player would, from
//      a seed): the end it must reach (tools/kit-bots.mjs: BOTS, the shooter's horizontal stage to its battleship; BOTS3D,
//      the 3D slices' own, none yet), with no errors
//   4. its size in cl100k tokens, said and never held to anything (D252; tools/doctrine-check.mjs says them too)
//   4b. its words (AI Hub Languages v1, docs/LANGUAGES.md): its game-lines block passes the hub's checks (tools/lines.mjs),
//      and it starts in each test language (en-XA, zh-XC, ar-XB) with no error; in en-XA, where every line is bracketed,
//      every word its title and its slice draw is a line
// The 2D kits open from their files; the 3D kits are served (they load vendor/), on WebGL 2 (kit3d-test runs WebGPU too).
//   --compare <dir>  also film each 2D kit, its title and its slice in play, beside the same kit in <dir> (the kits of
//                    another build: the ones before a change) and fail on any pixel that differs (tools/filmstrip.mjs
//                    --compare --expect-same): how a change that must not show proves it
// Usage: node tools/kits-test.mjs [--compare <dir>] [kit ...]   (exit code 1 on a failure; CHROMIUM_PATH picks a browser)
import { chromium } from './browser.mjs';
import { createServer } from 'node:http';
import { readFileSync, readdirSync, existsSync, statSync, mkdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, join, extname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { check as linesCheck } from './lines.mjs';
import { BOTS, BOTS3D } from './kit-bots.mjs';   // (what each slice's bot() must reach: the 2D slices', and the 3D ones')

const root = join(dirname(fileURLToPath(import.meta.url)), '..'), K = join(root, 'dist/kits');
const args = process.argv.slice(2), opt = n => { const i = args.indexOf('--' + n); return i >= 0 ? args[i + 1] : null; };
const compare = opt('compare'), only = args.filter((a, i) => !a.startsWith('--') && !(i && args[i - 1] === '--compare'));
const problems = [], t0 = Date.now();
const check = (name, ok, detail = '') => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
let tok = s => Math.ceil(s.length / 3.1); try { const { encode } = await import('gpt-tokenizer/encoding/cl100k_base'); tok = s => encode(s).length; } catch (e) { /* estimated */ }

// the kits: my-3d2dge-<id>.html (2D) and my-3d2dge-3d-<id>.html (3D), the slice's id from the name
const kits = readdirSync(K).filter(f => /^my-3d2dge-.+\.html$/.test(f)).sort().map(f => { const is3d = f.startsWith('my-3d2dge-3d-'); return { file: f, is3d, id: f.replace(/^my-3d2dge-(3d-)?|\.html$/g, '') }; })
  .filter(k => !only.length || only.includes(k.id) || only.includes(k.file.replace(/^my-3d2dge-|\.html$/g, '')));
if (!kits.length) { console.error('no kits in dist/kits/ (run node tools/build.mjs)' + (only.length ? ' named ' + only.join(', ') : '')); process.exit(1); }

// the 3D kits are served, from the repository's root
const server = createServer((req, res) => {
  const file = join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (!file.startsWith(root) || !existsSync(file) || !statSync(file).isFile()) { res.writeHead(404); res.end('not found'); return; }
  res.writeHead(200, { 'content-type': { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json', '.wasm': 'application/wasm' }[extname(file)] || 'application/octet-stream' });
  res.end(readFileSync(file));
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const SITE = 'http://127.0.0.1:' + server.address().port;
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--enable-unsafe-webgpu', '--enable-features=Vulkan', '--use-vulkan=swiftshader', '--use-webgpu-adapter=swiftshader', '--disable-vulkan-surface'] });

let plain = null;   // (the 2D kits' test languages: a browser of their own, without WebGPU)
for (const k of kits) {
  const html = readFileSync(join(K, k.file), 'utf8'), n = tok(html);
  console.log(`\n${k.file} (${n.toLocaleString('en')} tokens)`);
  const page = await browser.newPage({ viewport: { width: 960, height: 640 } }), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
  page.on('response', r => { if (r.status() >= 400 && !/\/favicon\.ico$/.test(r.url())) errors.push(r.status() + ' ' + r.url()); });   // (a missing file, not the browser's icon)
  await page.goto(k.is3d ? SITE + '/dist/kits/' + k.file + '?backend=webgl' : pathToFileURL(join(K, k.file)).href);
  try { await page.waitForFunction(() => window.__game && __game.game.sceneName === 'title', null, { timeout: k.is3d ? 120000 : 30000 }); }
  catch (e) { check(k.file + ': the title', false, 'it did not start: ' + errors.slice(0, 2).join(' | ')); await page.close(); continue; }
  const menu = await page.evaluate(() => __game.titleMenu && __game.titleMenu.items.map(x => typeof x === 'string' ? x : x.label));
  check(k.file + ': the title, its menu listing its one slice', !errors.length && Array.isArray(menu) && menu.length === 1, JSON.stringify(menu) + ' ' + errors.slice(0, 2).join(' | '));
  if (k.is3d) {
    await page.evaluate(id => __game.game.go(id, null, { fade: 0 }), k.id);
    await page.waitForFunction(id => __game.game.sceneName === id && __game.scenes[id].world.stats.frames > 2, k.id, { timeout: 60000 }).catch(() => {});
  }
  const proof = await page.evaluate(id => { const s = __game.scenes[id]; if (!s || typeof s.run !== 'function') return null; const g = __game.game, e0 = g.errors.length; const r = [s.run(600), s.run(600)]; return { r, errors: g.errors.slice(e0).map(e => e.where + ': ' + e.message) }; }, k.id).catch(e => ({ thrown: e.message }));
  check(`${k.file}: ${k.id}.run(600) twice, the same hash, no errors`, !!proof && !proof.thrown && proof.r[0] === proof.r[1] && proof.r[0] !== undefined && !proof.errors.length && !errors.length,
    !proof ? 'the slice has no run(n)' : proof.thrown || (proof.r.join(', then ') + (proof.errors.length ? ' ' + proof.errors.join(' | ') : '') + (errors.length ? ' ' + errors.slice(0, 2).join(' | ') : '')));
  const B = (k.is3d ? BOTS3D : BOTS)[k.id], hasBot = await page.evaluate(id => typeof __game.scenes[id].bot === 'function', k.id);   // (BOTS: the 2D slices', BOTS3D the 3D ones')
  if (B || hasBot) {
    const r = await page.evaluate(id => { try { return __game.scenes[id].bot(); } catch (e) { return { thrown: e.message }; } }, k.id);
    check(`${k.file}: its bot ${B ? B.say : 'plays'}, with no errors`, !!B && !r.thrown && !r.errors && B.ok(r) && !errors.length, (B ? '' : 'no expectation in BOTS or BOTS3D (tools/kit-bots.mjs) ') + JSON.stringify(r) + ' ' + errors.slice(0, 2).join(' | '));
  }
  await page.close();
  // its words: the block as the hub checks it, then the three test languages (en-XA: no word drawn that isn't a line)
  const blk = linesCheck(html);
  check(`${k.file}: its game-lines block passes the hub's checks`, !blk.errors.length, blk.errors.slice(0, 3).join(' | '));
  for (const L of ['en-XA', 'zh-XC', 'ar-XB']) {
    // (a 2D kit in a browser without WebGPU: its slice plays live here, and the starter's GPU lighting on the software adapter
    // threw "A valid external Instance reference no longer exists"; without it, the canvas lighting)
    if (!k.is3d && !plain) plain = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
    const p2 = await (k.is3d ? browser : plain).newPage({ viewport: { width: 960, height: 640 } }), e2 = [];
    p2.on('pageerror', e => e2.push(e.message));
    await p2.addInitScript(() => {   // (every text the fonts draw, noted as the engine arrives)
      const seen = window.__drawn = new Set(); let E0;
      Object.defineProperty(window, 'My3D2dge', { configurable: true, get() { return E0; }, set(E) { E0 = E; const f = E && E.font; if (!f || f._noted) return; f._noted = true; for (const m of ['text', 'title']) { const o = f[m]; f[m] = function (g, s, ...r) { seen.add(String(s)); return o.call(this, g, s, ...r); }; } } });
    });
    await p2.goto((k.is3d ? SITE + '/dist/kits/' + k.file + '?backend=webgl&' : pathToFileURL(join(K, k.file)).href + '?') + 'lang=' + L);
    const ok = await p2.waitForFunction(() => window.__game && __game.game.sceneName === 'title', null, { timeout: k.is3d ? 120000 : 30000 }).then(() => true, () => false);
    if (ok) { await p2.waitForTimeout(600); await p2.evaluate(id => __game.game.go(id, null, { fade: 0 }), k.id); await p2.waitForTimeout(k.is3d ? 2500 : 1500); }
    const r = await p2.evaluate(() => ({ lang: My3D2dge.lang.code, errors: __game.game.errors.map(e => e.message), drawn: [...window.__drawn] })).catch(e => ({ lang: '?', errors: [e.message], drawn: [] }));
    const bare = L === 'en-XA' ? r.drawn.filter(s => /\p{L}{3,}/u.test(s) && !/[[\]áéíóúñçÁÉÍÓÚÑÇ]/.test(s)) : [];   // (a line's text carries en-XA's brackets, or its accents on a row of a long one; a word of three letters or more)
    check(`${k.file}: in ${L} it starts with no error${L === 'en-XA' ? ', and every word it draws is a line' : ''}`, ok && r.lang === L && !r.errors.length && !e2.length && !bare.length,
      (ok ? '' : 'it did not start ') + r.lang + ' ' + [...r.errors, ...e2].slice(0, 2).join(' | ') + (bare.length ? ' words not lines: ' + JSON.stringify(bare.slice(0, 6)) : ''));
    await p2.close();
  }
}
await browser.close(); if (plain) await plain.close(); server.close();

// --compare: each 2D kit filmed beside the same kit of another build, title and play, pixel for pixel
const PLAY = {   // keys that play each slice for a few seconds (the slice's own controls)
  shooter: 'wait:1500 rec:24:8 down:Space down:ArrowLeft wait:900 up:ArrowLeft down:ArrowUp wait:900 press:KeyX wait:600 up:ArrowUp up:Space',
};
if (compare) {
  console.log(`\nfilmed beside ${compare}`);
  const out = join(root, 'check-output/kits-test'); mkdirSync(out, { recursive: true });
  for (const k of kits.filter(k => !k.is3d)) {
    const other = resolve(compare, k.file);
    if (!existsSync(other)) { check(`${k.file}: filmed beside ${other}`, false, 'not there'); continue; }
    for (const [what, hash, steps] of [['title', '', 'wait:1200 rec:12:10 press:ArrowDown wait:600'], ['play', '#' + k.id, PLAY[k.id] || 'wait:1500 rec:24:8 down:ArrowRight wait:1500 up:ArrowRight']]) {
      const r = spawnSync(process.execPath, [join(root, 'tools/filmstrip.mjs'), join(K, k.file) + hash, '--steps', steps, '--compare', other + hash, '--expect-same', '--out', join(out, `${k.id}-${what}.png`)], { encoding: 'utf8' });
      check(`${k.file}: its ${what}, filmed, the same pixels as ${compare}`, r.status === 0, (r.stdout + r.stderr).trim().split('\n').slice(-2).join(' | '));
    }
  }
}
console.log(`\n${problems.length ? problems.length + ' FAILED' : 'all passed'} in ${((Date.now() - t0) / 1000).toFixed(1)} s (${kits.length} kits)`);
process.exit(problems.length ? 1 : 0);
