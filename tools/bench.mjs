// What Emberdeep costs a machine, measured: its frames in play, the wait as it goes from one place to the next, its start.
// Every run plays the same: the autopilot, randomness seeded, on a clock that moves a sixtieth of a second a frame however long
// the frame took. So two builds draw the same frames, and their numbers can be set side by side; the machine's own load can't be
// told from the game's, so measure on a quiet one, and trust a difference that holds when it is run again.
//   frames   --frames (240) frames of each place: what the page worked on each (the update, the draw, the middle one, the 95th and
//            99th of a hundred, the longest, how many went past a sixtieth of a second), and the processor time a frame took in the page and
//            in the browser's graphics process, which draws what the page asks for: a phone pays for both. Then where the hero ends: two builds
//            whose heroes end apart have played different fights. He has fifty times his life; one who falls all the same is said to
//            --at crowd: a hundred and fifty monsters of twelve kinds on one screen, none with a mind, each with a status that does not end (30-foe-ails.js);
//            crowd-none, crowd-burn, crowd-freeze and so on: all of them with that one, or none (it is no place of the plain run)
//   places   down five depths and home: the longest frame on the way into each (the level made, its first picture drawn)
//   turns    the camera on the first depth, nobody at the controls: the longest frame as the view changes, turns and zooms, and back again
//   falls    the hero falls three times: a frame while the camera leans in on him (the middle one, the longest), and the page's nodes, canvases nearly
//            all, after each: what a fall leaves behind (each once left 18,000, some 350 MB)
//   start    from the page's address to the title on the screen, its scripts read and run (three times, the middle one)
// Usage: node tools/bench.mjs [page.html] [--against other.html] [--only frames,places,turns,falls,start] [--at town,depth-1,depth-5,depth-9,depth-14,proving,playground,playground/side]
//          [--frames 240] [--rate 4] [--phone] [--profile depth-5]   (node tools/build.mjs first: the page is examples/emberdeep.html by default)
//   --against   a second build (a copy of the page from before a change): each place played by one, then the other, and how they compare
//   --rate      the page's processor slowed so many times, as a phone's or an old laptop's (the graphics process is not)
//   --phone     a phone on its side, 844 x 390 at three pixels to one (a 1920 x 1080 window without it)
//   --profile   where the time went in one place: the functions with the most of their own
// It draws on this machine's graphics card where Chromium finds one, as players' browsers do. No checks: the numbers are for whoever asked.
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from './browser.mjs';

const args = process.argv.slice(2), has = k => args.includes('--' + k), opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 && args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : d; };
const VALUED = ['against', 'only', 'at', 'frames', 'rate', 'profile'], first = args.find((a, i) => !a.startsWith('--') && !VALUED.includes((args[i - 1] || '').replace(/^--/, '')));
const pages = [first || 'examples/emberdeep.html', opt('against')].filter(Boolean).map(p => resolve(p)), N = +opt('frames', 240), rate = +opt('rate', 1), only = opt('only', 'frames,places,turns,falls,start').split(','), at = opt('at', 'town,depth-1,depth-5,depth-9,depth-14,proving,playground,playground/side').split(',');
for (const p of pages) if (!existsSync(p)) { console.error(p + ' is not there: node tools/build.mjs builds the page'); process.exit(2); }
const SCREEN = has('phone') ? { viewport: { width: 844, height: 390 }, deviceScaleFactor: 3, hasTouch: true, isMobile: true } : { viewport: { width: 1920, height: 1080 } };
const quant = (a, u) => { const s = [...a].sort((x, y) => x - y); return s[Math.min(s.length - 1, Math.floor(s.length * u))]; }, ms = v => v.toFixed(1).padStart(6);

const FLAGS = ['--ignore-gpu-blocklist', '--use-angle=gl-egl', '--enable-gpu-rasterization', '--disable-frame-rate-limit', '--disable-gpu-vsync'];
const launch = () => process.env.CHROMIUM_PATH ? chromium.launch({ executablePath: process.env.CHROMIUM_PATH, args: FLAGS }) : chromium.launch({ channel: 'chromium', args: FLAGS }).catch(() => chromium.launch());
const browser = await launch(), procs = await browser.newBrowserCDPSession();
/** the processor time each of the browser's processes has had, in ms, by its kind */
const cpu = async () => { const o = {}; for (const p of (await procs.send('SystemInfo.getProcessInfo')).processInfo) o[p.type] = (o[p.type] || 0) + p.cpuTime * 1000; return o; };

/** the page in a place, on the bench's clock (__go: n frames, each on a real animation frame; what each took), its heroes too tough to fall */
async function open(file, place) {
  const ctx = await browser.newContext(SCREEN), page = await ctx.newPage(), errors = []; page.on('pageerror', e => errors.push(e.message));
  await page.addInitScript(() => {
    window.AudioContext = window.webkitAudioContext = undefined;   // (sound runs on its own clock)
    let r = 5; Math.random = () => { r = (r + 0x6D2B79F5) >>> 0; let t = r; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    const now = performance.now.bind(performance), raf = window.requestAnimationFrame.bind(window); let vt = 1000; Object.defineProperty(performance, 'now', { value: () => vt, configurable: true }); Date.now = () => 1.7e12 + vt;
    window.requestAnimationFrame = f => { const g = window.My3D2dge && My3D2dge.current; if (g && g._booting) setTimeout(() => f(vt), 0); return 0; };   // (the boot's own frames run; the game's are the bench's)
    window.__go = (n, walk) => new Promise(done => {
      const X = __ed, g = X.game, U = [], D = [], steps = g._steps, frame = g._frame, him = () => X.ED.mode !== 'playground' ? X.ED.hero : X.PG.state().place === 'side' ? X.PG.onSide.hero : X.PG.inYard.mover; let u = 0, d = 0, i = 0, fell = -1;
      g._steps = function () { const a = now(), q = steps.call(this); u += now() - a; return q; }; g._frame = function () { const a = now(); frame.call(this); d += now() - a; };
      const f = () => { vt += 1000 / 60; u = d = 0; for (const h of X.ED.heroes) h.hp = h.maxHp; if (window.__each) window.__each(); if (walk) g.input.hold('move', [Math.cos(i / 90), Math.sin(i / 90)]); if (walk === 'jump' && i % 37 === 5) g.input.tap('jump'); g.advance(1 / 60, { draw: true }); U.push(u); D.push(d); if (fell < 0 && X.ED.mode !== 'playground' && X.ED.heroes.some(h => !h.alive)) fell = i; if (++i < n) raf(f); else { delete g._steps; delete g._frame; done({ U, D, fell, at: [Math.round(him().x), Math.round(him().y)], foes: X.ED.foes.length, W: g.W, H: g.H, errors: g.errors.map(e => e.where + ': ' + e.message) }); } }; raf(f);
    });
  });
  const crowd = /^crowd(?:-(\w+))?$/.exec(place); await page.goto(pathToFileURL(file).href + '?test=bench#' + (crowd ? 'proving' : place)); await page.waitForFunction(() => window.__ed && (__ed.ED.L || __ed.PG.onSide.hero), null, { timeout: 30000 }); await page.evaluate(() => Promise.resolve(__ed.game.booted).then(() => 1));
  await page.evaluate(place => { const X = __ed; X.OPT.autoQuality = false; X.DIFF.heroHp *= 50; for (const h of X.ED.heroes) { X.computeStats(h); h.hp = h.maxHp; } if (place === 'proving') { X.PROVE.wave = 7; X.PROVE.next = .1; } if (place !== 'town' && !place.startsWith('playground') && !place.startsWith('crowd')) X.bot(true); }, place);
  if (crowd) await page.evaluate(only => {   // (a crowd that ails: the same on any build)
    const X = __ed, ED = X.ED, h = ED.hero, L0 = ED.L, T = 16, kinds = ['husk', 'skeleton', 'knight', 'slime', 'bonethrower', 'cultist', 'bulwark', 'monk', 'duelist', 'bat', 'crawler', 'imp'], ST = only ? [only] : ['burn', 'chill', 'shock', 'curse', 'poison', 'bleed', 'stun', 'fear', 'freeze'], M = L0.map; X.PROVE.wave = 0; X.PROVE.next = 1e9; ED.foes.length = 0; let n = 0;
    for (let r = 26; r < 320 && n < 150; r += 17) for (let k = 0, c = Math.floor(r * 6.283 / 19); k < c && n < 150; k++) { const x = h.x + Math.cos(k / c * 6.283) * r, y = h.y + Math.sin(k / c * 6.283) * r; if (!M.walkable(Math.floor(x / T), Math.floor(y / T))) continue; const m = X.spawnMonster(kinds[n % kinds.length], x, y, { instant: true }); if (!m) continue; m.arch = Object.assign(Object.create(m.arch), { ai: 'none', update: null }); m.hp = m.maxHp = 1e9; m.facing = n; m.nail = [x, y]; m.ail = ST[n % ST.length]; n++; }
    window.__each = () => { for (const m of ED.foes) { m.x = m.nail[0]; m.y = m.nail[1]; m.vx = m.vy = 0; if (m.ail === 'none') continue; const s = m.st[m.ail]; if (!s || s.t < .7) m.st[m.ail] = { t: 1.2, p: 1e-6, n: 1 + (m.nail[0] | 0) % 4 }; } };
  }, crowd[1] || '');
  const cdp = await ctx.newCDPSession(page); if (rate > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate });
  return { ctx, page, cdp, errors };
}
const show = (name, r) => console.log(`  ${name}`.padEnd(30) + `${ms(r.mid)} ms a frame (update ${r.update.toFixed(1)}, draw ${r.draw.toFixed(1)})   95%${ms(r.p95)}   99%${ms(r.p99)}   longest${ms(r.max)}   past 16.7: ${String(r.late).padStart(3)} of ${r.n}   processor: page${ms(r.page)}, graphics${ms(r.gpu)}   ${r.foes} foes, he ends at ${r.at}${r.fell >= 0 ? `   HE FELL at frame ${r.fell}: the rest is his fall` : ''}${r.errors.length ? '   ERRORS ' + r.errors.slice(0, 2).join(' | ') : ''}`);
const label = i => pages.length > 1 ? (i ? ' (against)' : ' (this)') : '', times = (a, b) => `${(b / a).toFixed(2)} times`;
console.log(`${pages[0]}${pages[1] ? '\nagainst ' + pages[1] : ''}\n${browser.version()}, ${SCREEN.viewport.width} x ${SCREEN.viewport.height}${has('phone') ? ' at 3' : ''}${rate > 1 ? ', the page slowed ' + rate + ' times' : ''}`);

if (only.includes('frames')) {
  console.log('\nframes');
  for (const place of at) {
    const R = [];
    for (const [i, file] of pages.entries()) {
      const { ctx, page, cdp, errors } = await open(file, place); const walk = place === 'town' ? 'walk' : place.startsWith('playground') ? 'jump' : ''; await page.evaluate(([n, w]) => __go(n, w).then(() => 1), [place === 'proving' ? 280 : 60, walk]);   // (the wave on its feet; the caches warm)
      const prof = opt('profile') === place && i === 0; if (prof) { await cdp.send('Profiler.enable'); await cdp.send('Profiler.setSamplingInterval', { interval: 250 }); await cdp.send('Profiler.start'); }
      const a = await cpu(), q = await page.evaluate(([n, w]) => __go(n, w), [N, walk]), b = await cpu(), T = q.U.map((u, k) => u + q.D[k]);
      R.push({ mid: quant(T, .5), update: quant(q.U, .5), draw: quant(q.D, .5), p95: quant(T, .95), p99: quant(T, .99), max: Math.max(...T), late: T.filter(t => t > 16.7).length, n: N, page: (b.renderer - a.renderer) / N, gpu: ((b.GPU || 0) - (a.GPU || 0)) / N, foes: q.foes, at: q.at, fell: q.fell, errors: [...errors, ...q.errors] });
      show(place + label(i), R[i]);
      if (prof) {
        const P = (await cdp.send('Profiler.stop')).profile, name = new Map(P.nodes.map(n => [n.id, (n.callFrame.functionName || '(no name)') + (n.callFrame.url ? ':' + (n.callFrame.lineNumber + 1) : '')])), own = new Map(); let all = 0;
        P.samples.forEach((id, k) => { const t = P.timeDeltas[k] / 1000; all += t; own.set(name.get(id), (own.get(name.get(id)) || 0) + t); });
        for (const [k, v] of [...own].sort((x, y) => y[1] - x[1]).slice(0, 25)) console.log(`      ${(v / N).toFixed(3).padStart(7)} ms a frame  ${(v / all * 100).toFixed(1).padStart(5)}%  ${k}`);
      }
      await ctx.close();
    }
    if (R[1]) console.log(`    against this: the middle frame ${times(R[0].mid, R[1].mid)} as long, the 99th ${times(R[0].p99, R[1].p99)}, the processor ${times(R[0].page + R[0].gpu, R[1].page + R[1].gpu)}${'' + R[0].at === '' + R[1].at ? '' : ' (their heroes end apart: not the same fight)'}`);
  }
}
if (only.includes('places')) {
  console.log('\nplaces: the longest frame on the way in');
  for (const [i, file] of pages.entries()) {
    const { ctx, page } = await open(file, 'depth-1'), out = []; await page.evaluate(() => __go(20).then(() => 1));
    for (const to of [2, 3, 5, 8, 12, 'town']) out.push((to === 'town' ? 'town' : 'depth ' + to) + ' ' + (await page.evaluate(async to => { if (to === 'town') __ed.goTown(); else __ed.descend(to); const q = await __go(40); return Math.max(...q.U.map((u, k) => u + q.D[k])); }, to)).toFixed(0) + ' ms');
    console.log(`  ${pages.length > 1 ? label(i).trim().padEnd(10) : ''}${out.join('   ')}`); await ctx.close();
  }
}
if (only.includes('turns')) {
  console.log('\nturns: the longest frame as the camera changes');
  for (const [i, file] of pages.entries()) {
    const { ctx, page } = await open(file, 'depth-1'), out = []; await page.evaluate(() => { __ed.bot(false); return __go(60).then(() => 1); });
    for (const how of ['top-down', 'isometric again', 'turned 45', 'turned back', 'zoomed in', 'zoomed back']) out.push(how + ' ' + (await page.evaluate(async how => {
      const g = __ed.game; if (how === 'top-down') __ed.chooseView('topdown'); else if (how === 'isometric again') __ed.chooseView('iso'); else if (how.startsWith('turned')) g.rotateView(how === 'turned 45' ? 45 : -45); else g.setZoom(how === 'zoomed in' ? 1.5 : 1.25);
      const q = await __go(40); return Math.max(...q.U.map((u, k) => u + q.D[k])); }, how)).toFixed(0) + ' ms');
    console.log(`  ${pages.length > 1 ? label(i).trim().padEnd(10) : ''}${out.join('   ')}`); await ctx.close();
  }
}
if (only.includes('falls')) {
  console.log('\nfalls: a frame while the camera leans in, and the nodes the page holds after each fall');
  for (const [i, file] of pages.entries()) {
    const { ctx, page, cdp } = await open(file, 'depth-1'), T = [], nodes = async () => { await cdp.send('HeapProfiler.collectGarbage'); await page.waitForTimeout(200); return (await cdp.send('Memory.getDOMCounters')).nodes; }; await page.evaluate(() => __go(60).then(() => 1)); const held = [await nodes()];
    for (let k = 0; k < 3; k++) { T.push(...await page.evaluate(async () => { __ed.party.kill(0); const q = await __go(190); return q.U.map((u, k) => u + q.D[k]).slice(1, 128); })); await page.evaluate(async () => { __ed.reviveHero(__ed.ED.hero); __ed.game.go('level', { depth: 1 }, { fade: 0 }); await __go(20); }); held.push(await nodes()); }
    console.log(`  ${pages.length > 1 ? label(i).trim().padEnd(10) : ''}middle${ms(quant(T, .5))} ms, 95%${ms(quant(T, .95))}, longest${ms(Math.max(...T))}   nodes ${held.join(', ')}`); await ctx.close();
  }
}
if (only.includes('start')) {
  console.log('\nstart: from the address to the title');
  const T = pages.map(() => []);
  for (let k = 0; k < 3; k++) for (const [i, file] of pages.entries()) {
    const ctx = await browser.newContext(SCREEN), page = await ctx.newPage(), cdp = await ctx.newCDPSession(page); if (rate > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate });
    await page.goto(pathToFileURL(file).href, { waitUntil: 'commit' }); await page.waitForFunction(() => window.__ed && __ed.game && __ed.game._drawn >= 2, null, { timeout: 60000, polling: 'raf' });   // (_drawn: the frames shown since the boot)
    T[i].push(await page.evaluate(() => performance.now())); await ctx.close();
  }
  T.forEach((t, i) => console.log(`  ${pages.length > 1 ? label(i).trim().padEnd(10) : ''}${quant(t, .5).toFixed(0)} ms (${t.map(x => x.toFixed(0)).join(', ')})`));
}
await browser.close();
