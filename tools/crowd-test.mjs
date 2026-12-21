// A crowd on the screen (engine section 9: r.actor, r.visible), in a browser: what makes a crowd cheap may show nowhere.
//   1. a body's picture, put together on one small sheet, is the plain way's pixel for pixel: the twin, this engine with that passage written out simply
//      (a canvas of its own for each layer, every body whatever its place), over the views, builds, sizes and options, at the frame's edges too. That is
//      how the browser's own canvases do it (memory: false); a frame drawn in memory (section 4b) is held to them by tools/memory-test.mjs
//   2. a body whose picture is wholly outside the frame puts nothing into it
//   3. a split screen draws the same picture as the twin, which tests each viewport against the whole screen, and fewer bodies
//   4. every: n: each frame has its share of a crowd, each body is drawn anew every n frames; a kept picture is its own view's and zoom's
//   5. a figure's pose does not go by whether it is drawn
// Usage: node tools/crowd-test.mjs   (no build; exit code 1 on failure; CHROMIUM_PATH picks a browser; BROWSER=firefox | webkit, where Playwright has it, for another's canvas)
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import * as PW from 'playwright';
import { chromium } from './browser.mjs';
import { root, CORE } from './engine-lib.mjs';

const bad = [], check = (name, ok, saw = '') => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${saw !== '' ? ': ' + saw : ''}`); if (!ok) bad.push(name); };
const SKIP = '    if (g === this.ctx && !keep', END = '    if (keep) { g.globalAlpha = al;', SEES = 'v = this.viewport; return v ?';
// the plain way: each layer a picture of its own, of the whole scratch, tinted by source-in
const PLAIN = `    {
      const layer = (color, lit) => { const k = ctx2d(mkCanvas(AS, AS)); k.drawImage(this._aCv, x0, y0, w, h, x0, y0, w, h); if (lit) { k.globalCompositeOperation = 'destination-out'; k.drawImage(this._aCv, x0, y0, w, h, x0 - 1, y0, w, h); } k.globalCompositeOperation = 'source-in'; k.fillStyle = color; k.fillRect(0, 0, AS, AS); return k.canvas; };
      const lay = (cv, a, dx = 0, dy = 0) => { T.globalAlpha = a; T.drawImage(cv, x0, y0, w, h, tx + x0 + dx, ty + y0 + dy, w, h); };
      if (o.outline !== false) { const c = layer(o.outlineColor || this.outline); lay(c, ta, -1, 0); lay(c, ta, 1, 0); lay(c, ta, 0, -1); lay(c, ta, 0, 1); }
      const fm = o.flashMix === undefined ? .5 : o.flashMix; if (!o.flash || fm < 1) lay(this._aCv, ta);
      if (o.flash) lay(layer(typeof o.flash === 'string' ? o.flash : '#fff6ea'), al * fm); else if (o.rim !== false && !this.gpu) lay(layer(o.rimColor || this.rim, true), ta * this.rimAlpha);
      T.globalAlpha = 1; }\n`;
const twin = src => { const i = src.indexOf(SKIP), j = src.indexOf(END, i); if (i < 0 || j < 0 || src.indexOf(SKIP, i + 1) >= 0 || !src.includes(SEES)) throw new Error('crowd-test: the passage of the engine it compares is not where it was'); return (src.slice(0, i) + PLAIN + src.slice(j)).replace(SEES, 'v = null; return v ?'); };
const other = process.env.BROWSER, browser = other ? await PW[other].launch() : await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
const open = async (src, memory) => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } }), errors = []; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.setContent('<!doctype html><body></body>'); await page.addScriptTag({ content: src });
  await page.evaluate(memory => {
    const E = My3D2dge, game = new E.Game({ view: 'iso', memory }), W = window; requestAnimationFrame = () => 0;   // (the test draws every frame itself)
    W.E = E; W.game = game; W.show = () => {}; game.start({ update() {}, draw(r) { W.show(r); } }); game.advance(.5);
    W.pix = () => { game.advance(1 / 120, { draw: true }); const b = game.screen.buf; return b.getContext('2d').getImageData(0, 0, b.width, b.height).data; }; W.frame = () => { const d = W.pix(); let h = 2166136261; for (let i = 0; i < d.length; i++) h = Math.imul(h ^ d[i], 16777619); return h >>> 0; };
    W.look = v => { game.setView(v); game.focus(0, 0, 0); game.cam.snap = true; game.advance(1 / 120); };
    W.people = (n, o = {}) => { const k = E.rng(7), L = []; for (let i = 0; i < n; i++) { const f = { x: (k() - .5) * (o.w || 360), y: (k() - .5) * (o.h || 260), z: i % 7 === 3 ? 12 : 0, rig: new E.Humanoid({ seed: i + 1, build: [undefined, 'heroic', 'bulky', 'skeleton'][i % 4], size: i === 5 ? 4 : i === 6 ? 2.2 : .6 + i % 5 * .25, cape: i % 3 ? null : {}, hair: ['short', 'long', 'ponytail', 'spiky'][(i >> 1) % 4], weapon: ['sword', 'staff', 'gun', null][i % 4], outfit: ['shirt', 'tunic', 'robe', 'coat'][(i >> 2) % 4] }), f: k() * 6.28, v: i % 3 * 40 }; for (let s = 0; s < 30; s++) f.rig.update(1 / 60, { x: f.x, y: f.y, z: f.z, vx: Math.cos(f.f) * f.v, vy: Math.sin(f.f) * f.v, facing: f.f }); L.push(f); } return L; };
    W.put = (r, f, o) => r.actor(f.x, f.y, f.z, (g, x, y) => { f.n = (f.n || 0) + 1; f.rig.draw(g, x, y, r.view); if (o && o.mist) { g.fillStyle = 'rgba(120,200,255,.4)'; g.fillRect(x - 9, y - 20, 18, 9); g._c = null; } }, o);
  }, memory);
  return { page, errors };
};
const src = readFileSync(join(root, CORE), 'utf8'), A = await open(src, false), B = await open(twin(src), false), M = await open(src, true), both = async f => [await A.page.evaluate(f), await B.page.evaluate(f)];
// 1. the same picture
const [p, q] = await both(() => {
  const OPT = [{}, { rim: false }, { outlineColor: '#ff4040', rimColor: 'rgba(120,255,120,.6)' }, { flash: '#ffffff' }, { flash: true, flashMix: 1 }, { flash: 'rgba(255,80,40,.7)', flashMix: .3 }, { alpha: .5 }, { alpha: .3, outline: false }, { outlineColor: 'rgba(255,240,160,.5)' }, { outline: false, rim: false, alpha: .99 }, { mist: true },
    { ghost: { color: '#62d8ff', life: .2 } }, { xray: true }, { xray: { color: '#ff80ff', outline: false, actors: true } }, { every: 2 }];
  const L = people(60), out = [], V = ['iso', 'topdown', 'threequarter', 'side', 'brawler', 'firstperson'].filter(v => E.VIEWS[v]); show = r => { r.sky(['#304060', '#806040']); L.forEach((f, i) => { const o = { ...OPT[(i + at) % OPT.length] }; if (o.every) o.key = f; put(r, f, o); }); }; let at = 0;
  for (const v of V) { look(v); for (at = 0; at < OPT.length; at++) out.push([v + ' ' + at, frame()]); }
  { game.setZoom(2); look('iso'); for (at = 0; at < 4; at++) out.push(['iso, twice as near ' + at, frame()]); game.setZoom(1); }
  return out;
}), off = p.filter((x, i) => x[1] !== q[i][1]);
check(`${p.length} frames of 60 bodies, every option on each build in ${new Set(p.map(x => x[0].split(' ')[0])).size} views: the plain way's, pixel for pixel`, p.length > 20 && new Set(p.map(x => x[1])).size > p.length / 2 && !off.length, off.slice(0, 6).map(x => x[0]).join(', '));
// 2. nothing of one outside
const out = await both(() => { look('iso'); const c = game.r.ctx, was = c.drawImage, f = people(1)[0]; let n = 0; const count = () => { n = 0; game.advance(1 / 120, { draw: true }); delete c.drawImage; return n; }; show = () => { c.drawImage = function () { n++; return was.apply(this, arguments); }; }; const none = count(), at = (dx, dy) => { const [x, y] = game.view.toGround(dx, dy); f.x = x; f.y = y; f.z = 0; show = r => { c.drawImage = function () { n++; return was.apply(this, arguments); }; f.n = 0; put(r, f, { rim: false }); }; const k = count(); return [f.n, k - none]; }; const w = game.W / 2, h = game.H / 2; return { in: at(0, 0), left: at(-w - 45, 0), below: at(0, h + 80), edge: at(-w, 0) }; });
check('one whose picture is wholly outside the frame puts nothing into it; one half in, all of it', out[0].left[0] === 1 && out[0].left[1] === 0 && out[0].below[1] === 0 && out[0].edge[1] === 5 && out[0].in[1] === 5 && out[1].left[1] === 5, JSON.stringify(out[0]));
// 3. a split screen
const go = () => { look('iso'); const L = people(60, { w: 700, h: 500 }), o = []; show = r => { r.sky(['#304060', '#806040']); for (const f of L) put(r, f, {}); }; for (const [n, views] of [[2], [4], [4, ['iso', 'topdown', 'threequarter', 'brawler']]]) { game.splitScreen(n, { views, follow: [[-120, 0], [130, 40], [0, 150], [10, -160]].slice(0, n).map(([x, y]) => ({ x, y, z: 0 })) }); game.advance(1 / 60); for (const f of L) f.n = 0; o.push([frame(), L.reduce((a, f) => a + f.n, 0)]); } game.splitScreen(0); return o; };
const [a, b] = await both(go); check('two viewports, four, and four with views of their own: the same picture', a.every((x, i) => x[0] === b[i][0]), a.map(x => x[0]).join(' ')); check('and fewer bodies drawn for it', a.every((x, i) => x[1] < b[i][1] * .8 && x[1] > 10), a.map((x, i) => `${b[i][1]} to ${x[1]}`).join(', '));
// 4. kept pictures
for (const [way, P] of [['', A], ['in memory, ', M]]) {
const e = await P.page.evaluate(() => {
  look('iso'); const L = people(30, { w: 60, h: 50 }), share = []; let key = true; show = r => { for (const f of L) put(r, f, key ? { every: 3, key: f } : {}); };
  for (const n of [0, 4]) { game.splitScreen(n, { follow: [0, 1, 2, 3].map(() => ({ x: 0, y: 0, z: 0 })) }); for (let k = 0; k < 4; k++) frame(); const per = [], gaps = []; for (const f of L) f.gap = 1; for (let k = 0; k < 60; k++) { for (const f of L) f.n = 0; frame(); per.push(L.reduce((a, f) => a + f.n, 0)); for (const f of L) gaps.push(f.gap = f.n ? 1 : f.gap + 1); } share.push([Math.min(...per), Math.max(...per), Math.max(...gaps)].join(' ')); }
  const same = []; for (const set of [() => game.splitScreen(2, { views: ['iso', 'topdown'], follow: L }), () => game.splitScreen(4, { follow: L }), () => { game.splitScreen(0); look('iso'); }, () => { game.setZoom(2); look('iso'); }, () => { game.setZoom(1); look('topdown'); }]) { key = true; set(); game.advance(1 / 60); const a = [pix(), pix(), pix(), pix()]; key = false; const b = pix(); same.push(a.every(x => x.every((v, i) => Math.abs(v - b[i]) < 2))); }   // (WebKit rounds a picture drawn by way of another by one, as it always did)
  return { share, same };
});
check(way + 'every: 3, thirty of them, on one screen and in each of four viewports: ten drawn a frame, each body anew every third frame', e.share.every(x => x === '10 10 3'), e.share.join(', '));
check(way + 'a kept picture is its own view\'s and zoom\'s (two views at once, four viewports, the split ended, nearer, another view)', e.same.every(Boolean), e.same.join(' '));
}
// 5. the pose
const pose = await A.page.evaluate(() => {
  look('iso'); const o = { seed: 4, cape: {}, hair: 'long', gait: true, build: 'heroic' }, a = new E.Humanoid(o), b = new E.Humanoid(o), s = { x: 0, y: 0, z: 0, vx: 70, vy: 0, facing: 0, frame: true }, f = { rig: a }; show = r => { Object.assign(f, { x: s.x, y: s.y, z: 0 }); put(r, f, {}); }; let off = 0;
  for (let k = 0; k < 400; k++) { const t = k / 60; s.facing = Math.sin(t) * 2; s.vx = Math.cos(s.facing) * 70; s.vy = Math.sin(s.facing) * 70; s.x += s.vx / 60; s.y += s.vy / 60; s.attack = k % 100 < 30 ? { spec: { a0: 1.7, a1: -1.9 }, phase: k % 100 < 8 ? 'wind' : k % 100 < 16 ? 'active' : 'recover', u: k % 100 < 8 ? k % 100 / 8 : k % 100 < 16 ? (k % 100 - 8) / 8 : (k % 100 - 16) / 14 } : null; for (const r of [a, b]) r.update(1 / 60, s); game.focus(s.x, s.y); frame(); if (JSON.stringify([a.J, a.phase, a.t, a.capeL.length]) !== JSON.stringify([b.J, b.phase, b.t, b.capeL.length])) off++; }
  return { off, drawn: f.n };
});
check('a figure drawn and its twin never drawn: the same joints and stride on each of 400 steps', pose.off === 0 && pose.drawn > 350, `${pose.off} differ`);
check('no errors', ![A, B, M].some(p => p.errors.length), [A, B, M].flatMap(p => p.errors).slice(0, 3).join(' | ')); for (const p of [A, B, M]) await p.page.close();
await browser.close();
console.log(bad.length ? `\nFAILED: ${bad.length} check(s)\n  ` + bad.join('\n  ') : '\nok: a crowd drawn for less, and nothing of it shows');
process.exit(bad.length ? 1 : 0);
