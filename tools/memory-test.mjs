// The frame drawn in memory (engine section 4b) against the browser's own canvas, in a browser:
//   1. calls    the 2D context a draw is handed, r.ctx, against a real one: --seeds runs (400) of random calls on both, compared after each:
//               fills and copies in every blend and alpha, fractions of a pixel, scaled and turned over, clips, shifts, saved states; and what
//               it hands to the browser among them (paths, text, gradients, patterns, turns, shadows), pictures that change between two
//               copies, images and bitmaps, the frame copied onto itself
//   2. frames   whole frames of one scene drawn by a game of each kind side by side (memory: false is the browser's): figures with every option of
//               r.actor, props, shapes, sprites, shadows, glows, particles, a tile map's floor and walls, the canvas lighting, in every
//               view, split, zoomed, dithered, over a clear background; the same picture but for rounding
//   3. ways out GPU lighting on and off again, a picture from another site (the frame is the browser's from there on, and drawn), memory: false
//   4. game    Emberdeep itself, the built page (node tools/build.mjs) beside itself at ?memory=off: the title, the town, four depths, the Proving
//               Grounds and a split screen, played the same by the autopilot, the same pictures (skipped where the page is not built)
// Rounding: a browser's blends round as its graphics card or its processor does, so two of them differ by a step or two as well; and Firefox and
// WebKit have ways of their own with a part of a pixel, a few pixels of a frame.
// Usage: node tools/memory-test.mjs [--seeds 400] [--only calls,frames,ways,game]   (the first three need no build; exit code 1 on failure; BROWSER=firefox | webkit, where Playwright has it)
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import * as PW from 'playwright';
import { chromium } from './browser.mjs';
import { asked, options } from './asked.mjs';
import { root, CORE } from './engine-lib.mjs';

options(['seeds', 'only']);
const args = process.argv.slice(2), opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; }, PARTS = ['calls', 'frames', 'ways', 'game'], ONLY = asked('only', PARTS), does = p => { if (!PARTS.includes(p)) throw new Error(`no part "${p}": add it to PARTS`); return ONLY.includes(p); };   // (a name there is none of ends the run)
const bad = [], check = (name, ok, saw = '') => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${saw !== '' ? ': ' + saw : ''}`); if (!ok) bad.push(name); };
const other = process.env.BROWSER, browser = other ? await PW[other].launch() : await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
const src = readFileSync(join(root, CORE), 'utf8');
async function open() {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } }), errors = []; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.setContent('<!doctype html><body style="margin:0"></body>'); await page.addScriptTag({ content: src });
  await page.evaluate(() => {
    const E = My3D2dge, W = window; W.E = E; requestAnimationFrame = () => 0;   // (the test draws every frame itself)
    W.make = (o = {}) => { const canvas = document.createElement('canvas'); canvas.style.cssText = 'position:fixed;left:0;top:0;width:1280px;height:720px'; document.body.appendChild(canvas); const g = new E.Game({ view: 'iso', canvas, menu: false, corner: false, ...o }); g.scenes0 = () => {}; g.start({ update() {}, draw(r) { g.scenes0(r); } }); g.advance(.1); return g; };
    W.pix = g => { const b = g.screen.buf; return b.getContext('2d').getImageData(0, 0, b.width, b.height).data; };
    // how far apart two pictures are: the largest step of a channel, and the share of pixels more than two steps apart. What is nearly clear says little of its colour
    W.apart = (a, b, far = 2) => { let most = 0, off = 0, at = -1; for (let i = 0; i < a.length; i += 4) { const k = Math.max(a[i + 3], b[i + 3]) / 255; let d = Math.abs(a[i + 3] - b[i + 3]); for (let c = 0; c < 3; c++) d = Math.max(d, Math.abs(a[i + c] - b[i + c]) * k); if (d > far) off++; if (d > most) { most = d; at = i / 4; } } return { most, off: off / (a.length / 4), at }; };
  });
  return { page, errors };
}

/* ---------- 1. the calls ---------- */
if (does('calls')) {
  const { page, errors } = await open(), seeds = +opt('seeds', 400);
  // (Firefox lays no part of a pixel with smoothing off; WebKit keeps more of a picture scaled by the two blends that keep only what is drawn on: their own ways)
  const skip = other === 'firefox' ? ['part'] : other === 'webkit' ? ['scaled'] : [];
  const r = await page.evaluate(async ([seeds, skip]) => {
    const S = 96, game = make({ res: [S - 2, S - 2] }), mem = game.screen.ctx, kinds = new Map(), worst = []; if (!game.screen.memory) return { memory: false };
    const img = new Image(); img.src = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="20" height="14"><rect width="20" height="14" fill="#3a8a4a"/><rect x="4" y="3" width="9" height="6" fill="#ffd040" fill-opacity=".5"/></svg>'); await img.decode();
    const sheet = (rnd, own) => { const c = own ? E.mkCanvas(30, 26) : Object.assign(document.createElement('canvas'), { width: 30, height: 26 }), g = c.getContext('2d', { willReadFrequently: true }); for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(${rnd() * 256 | 0},${rnd() * 256 | 0},${rnd() * 256 | 0},${[1, 1, 1, .5, .25][rnd() * 5 | 0]})`; g.fillRect(rnd() * 26 | 0, rnd() * 22 | 0, 1 + rnd() * 14 | 0, 1 + rnd() * 10 | 0); } return c; };
    const bmp = await createImageBitmap(sheet(E.rng(5)));
    const BLEND = ['source-over', 'source-over', 'source-over', 'lighter', 'lighter', 'destination-out', 'source-atop', 'multiply', 'screen', 'difference', 'overlay', 'source-in', 'destination-in', 'xor'];
    let same = 0;
    for (let seed = 1; seed <= seeds; seed++) {
      const rnd = E.rng(seed * 77 + 1), R = (a, b) => a + (rnd() * (b - a + 1) | 0), pick = a => a[rnd() * a.length | 0], cv = document.createElement('canvas'); cv.width = cv.height = S; const real = cv.getContext('2d', { willReadFrequently: true }); real.imageSmoothingEnabled = false;
      const both = f => { f(mem); f(real); }, log = [], own = sheet(rnd, true), foreign = sheet(rnd, false), solid = seed % 3 !== 0, big = E.mkCanvas(200, 260), bg = big.getContext('2d'); for (let i = 0; i < 40; i++) { bg.fillStyle = `rgba(${rnd() * 256 | 0},${rnd() * 256 | 0},${rnd() * 256 | 0},${i % 4 ? 1 : .5})`; bg.fillRect(rnd() * 180 | 0, rnd() * 240 | 0, 1 + rnd() * 60 | 0, 1 + rnd() * 60 | 0); }
      game.screen._begin(0, 0, solid ? '#203040' : null); both(g => { g.reset ? g.reset() : 0; g.imageSmoothingEnabled = false; g.fillStyle = '#203040'; if (solid) g.fillRect(0, 0, S, S); });
      const col = () => pick(['#' + (rnd() * 0xffffff | 0).toString(16).padStart(6, '0'), `rgba(${R(0, 255)}, ${R(0, 255)}, ${R(0, 255)}, ${pick([.25, .5, .75])})`, 'gold', 'hsl(200 60% 40%)', '#8af', '#ff800080']);
      let deep = 0; const n = 6 + (seed % 9);
      for (let k = 0; k < n; k++) {
        const op = pick(['fill', 'fill', 'fill', 'part', 'copy', 'copy', 'copy', 'cut', 'scaled', 'alpha', 'blend', 'blend', 'save', 'restore', 'clip', 'shift', 'flip', 'clear', 'data', 'self', 'image', 'change', 'big', 'big', 'bigcut', 'bigchange', 'path', 'text', 'grad', 'pattern', 'turn', 'shadow'].filter(o => !skip.includes(o))); log.push(op);
        if (op === 'fill') { const a = [R(-8, S), R(-8, S), R(1, 50), R(1, 40)], c = col(); both(g => { g.fillStyle = c; g.fillRect(...a); }); }
        else if (op === 'part') { const a = [R(0, 80) + pick([0, .5, .25]), R(0, 80) + pick([0, .5, .75]), R(1, 20) + pick([0, .5, .25]), R(1, 20) + pick([0, .5])], c = col(); both(g => { if (/in$|atop|out$/.test(g.globalCompositeOperation)) return; g.fillStyle = c; g.fillRect(...a); }); }
        else if (op === 'copy') { const s = pick([own, own, own, foreign, bmp]), a = [R(-12, S - 6), R(-12, S - 6)]; both(g => g.drawImage(s, ...a)); }
        else if (op === 'cut') { const a = [R(0, 12), R(0, 10), R(3, 16), R(3, 14)], b = [R(-5, 85), R(-5, 85)]; both(g => g.drawImage(own, ...a, ...b, a[2], a[3])); }
        else if (op === 'scaled') { const a = [R(0, 60), R(0, 60), 30 * R(1, 2), 26 * R(1, 3)]; both(g => g.drawImage(own, ...a)); }
        else if (op === 'alpha') { const a = pick([1, 1, .5, .25, .125, .75, .3]); both(g => { g.globalAlpha = a; }); }
        else if (op === 'blend') { const b = pick(BLEND); both(g => { g.globalCompositeOperation = b; }); }
        else if (op === 'save') { deep++; both(g => g.save()); } else if (op === 'restore') { if (deep) deep--; both(g => g.restore()); }
        else if (op === 'clip') { const a = [R(0, 40), R(0, 40), R(20, 60), R(20, 60)]; deep++; both(g => { g.save(); g.beginPath(); g.rect(...a); g.clip(); }); }
        else if (op === 'shift') { const a = [R(-10, 10), R(-10, 10)]; both(g => g.translate(...a)); }
        else if (op === 'flip') { deep++; both(g => { g.save(); g.translate(S, 0); g.scale(-1, 1); }); }
        else if (op === 'clear') { const a = [R(0, 80), R(0, 80), R(4, 30), R(4, 30)]; both(g => g.clearRect(...a)); }
        else if (op === 'data') { const d = foreign.getContext('2d').getImageData(0, 0, 30, 26), a = [R(-10, 80), R(-10, 80)]; both(g => g.putImageData(d, ...a)); }
        else if (op === 'self') { const a = [R(0, 60), R(0, 60), 30, 30, R(0, 60), R(0, 60), 30, 30]; both(g => { if (!/in$/.test(g.globalCompositeOperation)) g.drawImage(g.canvas, ...a); }); }
        else if (op === 'image') { const a = [R(-5, 80), R(-5, 80)]; both(g => g.drawImage(img, ...a)); }
        else if (op === 'change') { const g = own.getContext('2d'); g.fillStyle = col(); g.fillRect(R(0, 20), R(0, 20), 9, 7); }
        else if (op === 'big') { const a = [R(-190, S - 6), R(-250, S - 6)]; both(g => g.drawImage(big, ...a)); }
        else if (op === 'bigcut') { const a = [R(-20, 190), R(-20, 250), R(3, 60), R(3, 60)], b = [R(-20, 85), R(-20, 85)], f = pick([1, 1, 1, 2]); both(g => g.drawImage(big, ...a, ...b, a[2] * f, a[3] * f)); }
        else if (op === 'bigchange') { bg.fillStyle = col(); bg.fillRect(R(0, 190), R(0, 250), 30, 20); }
        else if (op === 'path') { const a = [R(10, 80), R(10, 80), R(4, 20)], c = col(); both(g => { g.fillStyle = c; g.beginPath(); g.moveTo(a[0], a[1] - a[2]); g.lineTo(a[0] + a[2], a[1] + a[2]); g.lineTo(a[0] - a[2], a[1] + a[2]); g.closePath(); g.fill(); }); }
        else if (op === 'text') { const a = [R(0, 60), R(12, 90)], c = col(); both(g => { g.fillStyle = c; g.font = '14px monospace'; g.fillText('Ab9', ...a); }); }
        else if (op === 'grad') { const a = [R(0, 50), R(0, 50), 40, 30], [c, d] = [col(), col()]; both(g => { const q = g.createLinearGradient(a[0], 0, a[0] + 40, 0); q.addColorStop(0, c); q.addColorStop(1, d); g.fillStyle = q; g.fillRect(...a); }); }
        else if (op === 'pattern') { const a = [R(0, 50), R(0, 50), 40, 30]; both(g => { g.fillStyle = g.createPattern(own, 'repeat'); g.fillRect(...a); }); }
        else if (op === 'turn') { const a = R(1, 6) / 4, c = col(); both(g => { g.save(); g.translate(48, 48); g.rotate(a); g.fillStyle = c; g.fillRect(-10, -6, 20, 12); g.restore(); }); }
        else if (op === 'shadow') { const a = [R(10, 60), R(10, 60), 20, 12]; both(g => { g.save(); g.shadowColor = '#000'; g.shadowOffsetX = 3; g.shadowOffsetY = 2; g.fillStyle = '#40c0ff'; g.fillRect(...a); g.restore(); }); }
        const a = mem.getImageData(0, 0, S, S).data, b = real.getImageData(0, 0, S, S).data, q = apart(a, b, 6); kinds.set(op, (kinds.get(op) || 0) + 1);
        if (q.off > 0) { worst.push({ seed, k, op, off: Math.round(q.off * S * S), most: Math.round(q.most), at: [q.at % S, q.at / S | 0], mem: [...a.slice(q.at * 4, q.at * 4 + 4)], real: [...b.slice(q.at * 4, q.at * 4 + 4)], blend: real.globalCompositeOperation, alpha: real.globalAlpha, log: log.slice(-6).join(' ') }); break; }
        if (k === n - 1) same++;
      }
      while (deep-- > 0) both(g => g.restore());
    }
    return { memory: true, same, seeds, worst: worst.slice(0, 12), n: worst.length, kinds: [...kinds].length };
  }, [seeds, skip]);
  check('the frame is in memory here', r.memory);
  check(`${r.same} of ${r.seeds} runs of random calls: the browser's own picture after every one, within six steps of 255`, r.memory && r.same === r.seeds, r.worst && r.worst.map(w => '\n         ' + JSON.stringify(w)).join(''));
  check('no errors', !errors.length, errors.slice(0, 3).join(' | ')); await page.close();
}
/* ---------- 2. whole frames ---------- */
if (does('frames')) {
  const { page, errors } = await open();
  const r = await page.evaluate(() => {
    const A = make(), B = make({ memory: false }), px = E.px, out = [], reseed = () => { const k = E.rng(9); Math.random = k; };
    const map = () => { const rows = ['##############', '#......#.....#', '#..~~..#..o..#', '#..~~........#', '#......#.....#', '####..###..###', '#............#', '#...o....~...#', '#............#', '##############']; return new E.TileMap({ rows, T: 16, legend: { '#': { h: 26, side: '#6a5a4a', top: '#4a4038' }, o: { h: 12, side: '#8a6a3a', top: '#b08a4a' } }, floorTex: (x, y) => { const v = E.hash2(x >> 2, y >> 2) * 40; return [70 + v, 60 + v, 52 + v]; } }); };
    const M = map();
    const OPT = [{}, { rim: false }, { outlineColor: '#ff4040', rimColor: 'rgba(120,255,120,.6)' }, { flash: '#ffffff' }, { flash: true, flashMix: 1 }, { flash: 'rgba(255,80,40,.7)', flashMix: .3 }, { alpha: .5 }, { alpha: .3, outline: false }, { outlineColor: 'rgba(255,240,160,.5)' }, { outline: false, rim: false, alpha: .99 }, { mist: true }, { path: true }, { ghost: { color: '#62d8ff', life: .2 } }, { xray: true }, { xray: { color: '#ff80ff', outline: false, actors: true } }, { every: 2 }, { emissive: 1 }];
    const people = (n, seed = 7) => { const k = E.rng(seed), L = []; for (let i = 0; i < n; i++) L.push({ x: 20 + k() * 190, y: 20 + k() * 130, z: i % 7 === 3 ? 12 : 0, rig: new E.Humanoid({ seed: i + 1, build: [undefined, 'heroic', 'bulky', 'skeleton'][i % 4], size: i === 5 ? 4 : i === 6 ? 2.2 : .6 + i % 5 * .25, cape: i % 3 ? null : {}, hair: ['short', 'long', 'ponytail', 'spiky'][(i >> 1) % 4], weapon: i % 2 ? 'sword' : undefined }) }); return L; };
    const L = people(34), coin = E.sprite(['.yy.', 'yYYy', 'yYYy', '.yy.'], { y: '#f0b020', Y: '#fff0a0' }), glassy = E.sprite(['ab', 'ba'], { a: '#80c0ff80', b: 'rgba(255,40,40,.4)' }, 5), paint = E.mkCanvas(40, 30);
    // everything a draw is likely to hold, for one of the two games
    const scene = (o, shift) => r => {
      const g = r.game; if (o.sky) r.sky(['#304060', '#806040']); if (!o.flat) { M.drawFloor(r); M.queueWalls(r); }
      if (o.light) { g.lights.enabled = true; g.lights.ambient = .2; g.lights.add(60, 60, 10, 70, 1.1, { color: '#ffaa55' }); g.lights.add(150, 90, 10, 90, .8, { color: '#5588ff' }); g.lights.add(170, 60, 10, 40, 1.4); } else g.lights.enabled = false;
      L.forEach((f, i) => { const q = { ...OPT[(i + shift) % OPT.length] }; if (q.every) q.key = f; r.shadow(f.x, f.y, 6, .5, undefined, f.z); r.actor(f.x, f.y, f.z, (g2, x, y) => { f.rig.draw(g2, x, y, r.view); if (q.mist) { g2.fillStyle = 'rgba(120,200,255,.4)'; g2.fillRect(x - 9, y - 20, 18, 9); g2._c = null; } if (q.path) { g2.fillStyle = '#40ff80'; g2.beginPath(); g2.arc(x, y - 14, 5, 0, 7); g2.fill(); g2._c = null; } }, q); });
      for (let i = 0; i < 12; i++) { r.prop(['torch', 'barrel', 'crate', 'pillar', 'lantern', 'chest'][i % 6], 24 + i * 16, 40 + i % 4 * 28, 0, { light: o.light && i % 6 === 0 }); r.sprite(30 + i * 14, 120, 8, i % 2 ? coin : glassy, { glow: i % 3 === 0 ? 1 : 0, rot: i / 3, alpha: i === 4 ? .5 : undefined }); }
      r.decal(() => { r.groundDisc(100, 80, 30, '#ff5020', .4); r.groundRing(100, 80, 34, '#ffd040', .8); r.groundArc(60, 100, 10, 26, 0, 2, '#40a0ff', .5); });
      r.queue(110, 70, 4, g2 => { px.glow(g2, 1); const [x, y] = r.w(110, 70, 4); r.glowDisc(g2, x, y, 16, '#ffb040', .5); px.disc(g2, x, y, 3, '#fff0c0'); }, { emissive: true });
      r.queue(90, 90, 4, g2 => { const [x, y] = r.w(90, 90, 4); px.blend(g2, .5, 'multiply', () => px.rect(g2, x, y, 20, 14, '#80a0ff')); px.blend(g2, .4, 'screen', () => px.rect(g2, x + 8, y + 6, 20, 14, '#ff8040')); px.line(g2, x, y, x + 30, y - 9, '#ffffff', 2); });
      if (o.paths) r.queue(130, 100, 4, g2 => { const [x, y] = r.w(130, 100, 4), q = g2.createRadialGradient(x, y, 2, x, y, 20); q.addColorStop(0, '#ffffffc0'); q.addColorStop(1, '#ffffff00'); g2.fillStyle = q; g2.beginPath(); g2.arc(x, y, 20, 0, 7); g2.fill(); g2._c = null; });
      r.overlay(g2 => { E.font.text(g2, 'HP 120/200', 6, 6, '#ffffff', { shadow: '#000' }); E.ui.box(g2, 6, 20, 90, 30, { bg: ['#2a1422', '#0a0610'], border: '#8a3a4a' }); px.rect(g2, 10, 40, 33.4, 4, '#d03040'); px.blend(g2, .6, 'normal', () => px.rect(g2, 60, 30, 60, 40, '#05040c')); const c = paint.getContext('2d'); c.fillStyle = o.tick % 2 ? '#40ff80' : '#ff4080'; c.fillRect(o.tick % 20, 4, 12, 9); g2.drawImage(paint, 120, 8);
        g2.save(); g2.beginPath(); g2.rect(150, 10, 40, 30); g2.clip(); px.disc(g2, 150, 24, 22, '#3060c0'); g2.translate(400, 0); g2.scale(-1, 1); px.sprite(g2, coin, 220, 20); g2.restore(); g2._c = null; });
    };
    const RUNS = [['iso', { light: true }], ['iso, no lights', { sky: true, flat: true }], ['topdown', { light: true, view: 'topdown' }], ['a map from the side', { sky: true, light: true, view: 'side' }], ['side', { sky: true, flat: true, view: 'side', light: true }],
      ['near', { light: true, zoom: 1.5 }], ['turned', { light: true, yaw: 45 }], ['two viewports', { light: true, split: 2 }], ['four, a view each', { light: true, split: 4, views: ['iso', 'topdown', 'side', 'iso'] }], ['paths and gradients', { light: true, paths: true }], ['dithered', { light: true, dither: true }], ['a clear background', { flat: true, bg: null }], ['no glow mask', { light: true, noMask: true }]];
    let tick = 0;
    for (const [name, o] of RUNS) {
      E.style.trans = o.dither ? 'dither' : 'alpha'; let most = 0, off = 0, n = 0, blank = 0;
      for (const g of [A, B]) { g.o.bg = o.bg === null ? null : '#07060d'; g.r.glowMask = !o.noMask; g.setView(o.view || 'iso'); g.setZoom(o.zoom || 1); g.yaw = o.yaw || 0; g._applyView(); g.splitScreen(o.split || 0, { views: o.views, follow: [[60, 60], [150, 90], [100, 120], [180, 40]].slice(0, o.split || 0).map(([x, y]) => ({ x, y, z: 0 })) }); g.focus(110, 80, 0); g.cam.snap = true; }
      for (let k = 0; k < 6; k++) {
        tick++; const p = [A, B].map(g => { reseed(); if (k === 0) for (let i = 0; i < 5; i++) { g.particles.sparks(100, 80, 10, 8, null); g.particles.dust(120, 90, 0, 5); } g.scenes0 = scene({ ...o, tick }, k * 3); g.advance(1 / 60, { draw: true }); return pix(g); }), q = apart(p[0], p[1], 3);
        most = Math.max(most, q.most); off = Math.max(off, q.off); n++; const seen = new Set(); for (let i = 0; i < p[0].length; i += 404) seen.add(p[0][i] << 16 | p[0][i + 1] << 8 | p[0][i + 2]); if (seen.size < 12) blank++;
      }
      out.push([name, Math.round(most), +(off * 100).toFixed(3), blank, A.screen.memory, B.screen.memory]);
    }
    E.style.trans = 'alpha'; window.last = [A, B]; return { out, errors: [...A.errors, ...B.errors].map(e => e.where + ': ' + e.message) };
  });
  check('one game draws in memory, its twin on the browser\'s canvas', r.out.every(x => x[4] && !x[5]));
  // (from the side the distance is a veil over a veil over a veil: each is rounded, by the browser one way and by the engine another)
  for (const [name, most, off, blank] of r.out) check(`${name}: the same six frames (more than three steps of 255 apart: ${off}% of the pixels at most; the furthest ${most})`, off < (other ? .15 : /side|a view each/.test(name) ? .3 : .1) && (other || most <= 8) && !blank, blank ? blank + ' of them nearly empty' : '');
  check('no errors', !errors.length && !r.errors.length, [...errors, ...r.errors].slice(0, 3).join(' | ')); await page.close();
}

/* ---------- 3. the ways out ---------- */
if (does('ways')) {
  const { page, errors } = await open();
  const r = await page.evaluate(async () => {
    const out = {}, px = E.px, white = g => { const d = pix(g); let n = 0; for (let i = 0; i < d.length; i += 4) if (d[i] > 250 && d[i + 1] > 250 && d[i + 2] > 250) n++; return n; }, rig = new E.Humanoid({ seed: 3 });
    // GPU lighting takes its pictures from the browser's canvases: on (a stand-in that only counts: no card needed), then off again. The context a game holds stays the one it is
    const a = make(), held = a.r.ctx, m = new E.TileMap({ rows: ['####', '#..#', '#..#', '####'], T: 16, legend: { '#': { h: 20, side: '#806040', top: '#a08050' } }, floorTex: () => [90, 80, 70] }); a.focus(32, 32, 0); a.cam.snap = true; let lit = 0;
    a.scenes0 = r => { m.drawFloor(r); m.queueWalls(r); r.shadow(24, 24, 6); r.actor(28, 28, 0, (g, x, y) => rig.draw(g, x, y, r.view)); r.overlay(g => { px.rect(g, 4, 4, 20, 10, '#ffffff'); px.rect(held, 40, 4, 20, 10, '#ffffff'); }); };
    a.advance(1 / 60, { draw: true }); const before = pix(a); out.start = [a.screen.memory, white(a)];
    a.gpu = { active: () => a.gpu.on, on: true, enabled: true, fallback: false, _show() {}, _render(r) { lit++; const c = document.createElement('canvas').getContext('2d'); c.canvas.width = r.bw; c.canvas.height = r.bh; c.drawImage(a.screen.buf, 0, 0); out.floor = c.getImageData(r.bw >> 1, (r.bh >> 1) + 4, 1, 1).data[3]; c.drawImage(r._iCv, 0, 0); out.info = [...c.getImageData(r.bw >> 1, (r.bh >> 1) + 4, 1, 1).data]; a.screen._present(); } };
    a.advance(1 / 60, { draw: true }); out.gpu = [a.screen.memory, lit, a.r.ctx === held]; a.gpu.on = false; a.gpu.enabled = false; a.advance(1 / 60, { draw: true }); out.back = [a.screen.memory, a.r.ctx === held, apart(before, pix(a), 1).off]; a.gpu = null;
    // resized, the context a game holds is still the frame's
    a.screen.setOptions({ res: [200, 120] }); a.advance(1 / 60, { draw: true }); out.sized = [a.screen.memory, a.r.ctx === held, held._w, held._h, white(a)];
    // a picture from another site: no page may read a canvas it was drawn on. It is drawn, and so is everything after it
    const shut = make(), far = document.createElement('img'), bad = { on: false }; far.src = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="30" height="30"><rect width="30" height="30" fill="#fff"/></svg>'); await far.decode();
    const get = CanvasRenderingContext2D.prototype.getImageData, tainted = new WeakSet(), di = CanvasRenderingContext2D.prototype.drawImage;   // (as a browser does: a canvas such a picture touched refuses to be read)
    CanvasRenderingContext2D.prototype.drawImage = function (i, ...q) { if (i === far || tainted.has(i)) tainted.add(this.canvas); return di.call(this, i, ...q); }; CanvasRenderingContext2D.prototype.getImageData = function (...q) { if (tainted.has(this.canvas) && !bad.on) throw new DOMException('The canvas has been tainted by cross-origin data.', 'SecurityError'); return get.apply(this, q); };
    shut.scenes0 = r => { r.sky(['#102030']); r.queue(0, 0, 0, g => g.drawImage(far, 20, 20)); r.actor(0, 0, 0, (g, x, y) => rig.draw(g, x, y, r.view)); r.overlay(g => px.rect(g, 60, 20, 10, 10, '#ffffff')); }; shut.focus(0, 0, 0); shut.lights.enabled = true; shut.lights.ambient = 1;   // (lit through and through: the light reads the frame, and changes nothing)
    shut.advance(1 / 60, { draw: true }); shut.advance(1 / 60, { draw: true }); shut.advance(1 / 60, { draw: true }); bad.on = true; out.shut = [shut.screen.memory, white(shut) >= 1000, shut.errors.length]; bad.on = false;
    CanvasRenderingContext2D.prototype.drawImage = di; CanvasRenderingContext2D.prototype.getImageData = get;
    const c = make({ memory: false }); c.scenes0 = r => r.overlay(g => px.rect(g, 0, 0, 10, 10, '#ffffff')); c.advance(1 / 60, { draw: true }); out.off = [c.screen.memory, white(c), c.r.ctx instanceof CanvasRenderingContext2D];
    out.errors = a.errors.concat(c.errors).map(e => e.where + ': ' + e.message); return out;
  });
  check('GPU lighting has its frame from the browser\'s canvases, floor, walls and heights with it, and gives it back', r.start[0] && !r.gpu[0] && r.gpu[1] === 1 && r.floor === 255 && r.info[3] === 255 && r.back[0] && r.back[2] === 0, JSON.stringify([r.start, r.gpu, r.floor, r.info, r.back]));
  check('the context a game holds is the frame\'s through all of it, and at another size', r.gpu[2] && r.back[1] && r.sized[1] && r.sized[2] === 202 && r.sized[3] === 122 && r.start[1] >= 400 && r.sized[4] >= 400, JSON.stringify(r.sized));
  check('a picture from another site is drawn, what follows it too, and the frames are the browser\'s from then on', !r.shut[0] && r.shut[1] && r.shut[2] === 0, JSON.stringify(r.shut));
  check('memory: false: a frame on the browser\'s own context', !r.off[0] && r.off[1] === 100 && r.off[2], JSON.stringify(r.off));
  check('no errors', !errors.length && !r.errors.length, [...errors, ...r.errors].slice(0, 3).join(' | ')); await page.close();
}

/* ---------- 4. the game ---------- */
const GAME = join(root, 'examples/emberdeep.html');
if (does('game') && !existsSync(GAME)) console.log('  (examples/emberdeep.html is not built: the game is left out)');
else if (does('game')) {
  const scene = async ([hash, frames, o = {}]) => {   // the same frames of a place, both ways, in two pages
    const shots = await Promise.all(['', '&memory=off'].map(async q => {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 } }), page = await ctx.newPage(), errors = []; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
      await page.addInitScript(() => { window.AudioContext = window.webkitAudioContext = undefined; let r = 5; Math.random = () => { r = (r + 0x6D2B79F5) >>> 0; let t = r; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
        let vt = 1000; Object.defineProperty(performance, 'now', { value: () => vt, configurable: true }); Date.now = () => 1.7e12 + vt; window.requestAnimationFrame = f => { const g = window.My3D2dge && My3D2dge.current; if (g && g._booting) setTimeout(() => f(vt), 0); return 0; }; window.__tick = () => { vt += 1000 / 60; __ed.game.advance(1 / 60, { draw: true }); }; });
      await page.goto(pathToFileURL(GAME).href + '?test=memory' + q + (hash ? '#' + hash : '')); await page.waitForFunction(() => window.__ed, null, { timeout: 30000 }); await page.evaluate(() => Promise.resolve(__ed.game.booted).then(() => 1));
      const r = await page.evaluate(async ([hash, frames, o]) => {
        const X = __ed, out = []; X.OPT.autoQuality = false; for (const h of X.ED.heroes) if (h) { h.maxHp *= 50; h.hp = h.maxHp; } if (o.split) { for (let k = 1; k < o.split; k++) X.party.add({ character: ['codex', 'dan', 'wanderer'][k - 1] }); X.party.split(true); } if (hash === 'proving') { X.PROVE.wave = 7; X.PROVE.next = .1; } if (/^depth|proving/.test(hash)) X.bot(true); if (o.menu) X.UI.toggle ? X.UI.toggle(o.menu) : 0;
        for (let i = 1; i <= frames; i++) { for (const h of X.ED.heroes) if (h) h.hp = h.maxHp; if (hash === 'town') X.game.input.hold('move', [Math.cos(i / 40), Math.sin(i / 40)]); __tick(); if (i % (frames / 3) === 0) { const s = X.game.screen.buf, d = s.getContext('2d').getImageData(0, 0, s.width, s.height).data; let t = ''; for (let k = 0; k < d.length; k += 32768) t += String.fromCharCode.apply(null, d.subarray(k, k + 32768)); out.push(btoa(t)); await new Promise(f => setTimeout(f, 0)); } }
        return { out, memory: X.game.screen.memory, at: X.ED.hero ? [X.ED.hero.x, X.ED.hero.y] : [], errors: X.game.errors.map(e => e.where + ': ' + e.message) };
      }, [hash, frames, o]); await ctx.close(); return { ...r, errors: [...errors, ...r.errors] };
    }));
    let most = 0, off = 0; const [a, b] = shots; a.out.forEach((x, k) => { const p = Buffer.from(x, 'base64'), q = Buffer.from(b.out[k], 'base64'); let n = 0; for (let i = 0; i < p.length; i += 4) { const d = Math.max(Math.abs(p[i] - q[i]), Math.abs(p[i + 1] - q[i + 1]), Math.abs(p[i + 2] - q[i + 2])); if (d > 3) n++; if (d > most) most = d; } off = Math.max(off, n / (p.length / 4)); });
    check(`Emberdeep, ${o.name || hash || 'the title'}: ${a.out.length} pictures over ${frames} frames, the same both ways (more than three steps of 255 apart: ${(off * 100).toFixed(3)}% of the pixels at most; the furthest ${most})`, a.memory && !b.memory && a.out.length === 3 && off < .003 && JSON.stringify(a.at) === JSON.stringify(b.at) && !a.errors.length && !b.errors.length, [...a.errors, ...b.errors].slice(0, 2).join(' | ') + (JSON.stringify(a.at) === JSON.stringify(b.at) ? '' : ' the hero ends elsewhere: ' + a.at + ' and ' + b.at));
  };
  const PLACES = [['', 60], ['town', 90], ['depth-1', 90], ['depth-5', 90], ['depth-9', 90], ['depth-14', 90], ['proving', 150], ['depth-5', 60, { split: 2, name: 'depth-5 on a split screen' }]];
  for (let i = 0; i < PLACES.length; i += 4) await Promise.all(PLACES.slice(i, i + 4).map(scene));
}
await browser.close();
console.log(bad.length ? `\nFAILED: ${bad.length} check(s)\n  ` + bad.join('\n  ') : '\nok: a frame in memory is the browser\'s');
process.exit(bad.length ? 1 : 0);
