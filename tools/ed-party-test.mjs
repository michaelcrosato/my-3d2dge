// A party on one screen (docs/HANDOFF-52IN1.md, Part H; src/emberdeep/DESIGN.md, Several heroes; 86-party.js), in the built
// game, in Chromium: what tools/ed-party-sim.mjs, which has no pixels and no keyboard, cannot see. Every page runs on a
// clock that moves only with the test's steps (1/60 s each), Math.random seeded, as tools/ed-moves-test.mjs's.
//   1. alone    one player and nothing of a party: Digit2 on the title and in a depth seats nobody; 600 steps of the
//               autopilot at each of depths 1, 5, 11 and 14 take no helper's party branch (PTY.stats.branches 0), with no
//               camera frame and no plate; a clip and a 52in1 round refuse a seat
//   4. rules    a bot party and player 1's real keys: a friend falls, his plate says so, the prompt
//               names the key, E let go half way raises nobody and held it raises him; player 1 down reads that a friend can
//               raise him; the waystone waits for P2; the Developer's button seats a companion and sends him away
//      screen   two, three and four heroes at 1280 x 720, 1600 x 900, 2100 x 900, 1200 x 900 and a phone either way up: whose
//               HUD is whole (two halves where a half is 240 game pixels wide and no touch buttons show, else plates), each
//               half's life orb and each plate's stripe painted where it should be in its colour, every hero on the screen
//               clear of its margins as they walk apart to the leash, in the town and at a boss too
// The numbers are the design's (docs/HANDOFF-52IN1-HI.md, 9.2): 2, 3, 7 and 8, players joining on pads and half keyboards,
// come with Part H-2, versus (5) with H-3, split screen (6) with I. Pictures: check-output/ed-party/.
// Page errors and engine warnings (my-3D2dge: / EMBERDEEP:) fail it.
// Usage: node tools/ed-party-test.mjs [--page examples/emberdeep.html] [--only alone|rules|screen]   (node tools/build.mjs first)
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

const args = process.argv.slice(2), opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 && args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : d; };
const url = pathToFileURL(resolve(opt('page', 'examples/emberdeep.html'))).href, only = opt('only', null), OUT = resolve('check-output/ed-party'); mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
let failed = 0;
const check = (name, ok, why = '') => { if (ok) console.log('  ok', name); else { failed++; console.log('  FAIL', name + (why ? ': ' + why : '')); } };

/** a page on the test's clock (__step: n steps, the last drawn), a party's helpers in it */
async function open(hash, { width = 1280, height = 720, phone = false, query = '', seed = 1 } = {}) {
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: phone ? 3 : 1, hasTouch: phone, isMobile: phone }), page = await ctx.newPage(), log = [];
  page.on('pageerror', e => log.push(e.message));
  page.on('console', m => { const t = m.text(); if (m.type() === 'error' || (m.type() === 'warning' && /^(my-3D2dge|EMBERDEEP)/.test(t) && !/GPU lighting unavailable|sound is off/.test(t))) log.push(t); });   // (no GPU here, and the test turned the sound off)
  await page.addInitScript(seed => {
    window.requestAnimationFrame = f => { const g = window.My3D2dge && My3D2dge.current; if (g && g._booting) setTimeout(() => f(performance.now()), 0); return 0; };
    let vt = 1000; Object.defineProperty(performance, 'now', { value: () => vt, configurable: true }); Date.now = () => 1.7e12 + vt;
    window.AudioContext = window.webkitAudioContext = undefined;   // (sound runs on its own clock)
    Object.defineProperty(navigator, 'getGamepads', { value: () => [], configurable: true });
    let r = seed >>> 0; Math.random = () => { r = (r + 0x6D2B79F5) >>> 0; let t = r; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    window.__step = (n = 1, each) => { const g = __ed.game; for (let i = 0; i < n; i++) { vt += 1000 / 60; g.advance(1 / 60, i === n - 1 ? { draw: true } : undefined); if (each && each(i) === false) { g.advance(1 / 60, { draw: true }); return i; } } return n; };
  }, seed);
  await page.goto(url + '?test=party' + query + (hash ? '#' + hash : '')); await page.waitForFunction(() => window.__ed);
  await page.evaluate(() => Promise.resolve(__ed.game.booted).then(() => { const b = document.getElementById('e3-boot'); if (b) b.remove(); }));   // (the boot screen fades on the browser's own clock)
  await page.evaluate(() => {
    const X = __ed, Y = X.party, ED = X.ED; window.T = { X, Y, ED,
      seats: n => { for (let k = 1; k < n; k++) Y.add({ character: ['codex', 'dan', 'wanderer'][k - 1] }); return ED.heroes.length; },
      clear: () => { for (const m of ED.foes) m.alive = false; ED.foes.length = 0; },
      calm: () => { T.clear(); for (const h of ED.heroes) { if (!h.alive) X.reviveHero(h); h.bot = null; h.act = null; h.z = 0; } X.UI.cardT = 0; },
      put: (k, x, y) => { const h = ED.heroes[k]; h.x = h.PTY_x = x; h.y = h.PTY_y = y; h.vx = h.vy = 0; h.act = null; },
      // a player's hand for seat k: the autopilot's shape, its keys a pad's
      hand: k => { const h = ED.heroes[k], pad = { interact: 'L3', potion: 'L2', s0: '□', s1: '△', s2: '○', s3: 'L1', s4: 'R1', s5: 'R2' }; h.bot = null; h.input = Object.assign(Y.makeInput(), { lastDevice: 'gamepad', name: 'P' + (k + 1), map: X.game.input.map, bound: () => true, label: a => pad[a] || '', held: new Set(), suppressCode() {}, consumeAll() {}, rumble() {} }); return h.input; },
      // the middle of the widest open floor
      open: () => { const L = ED.L, S = 16; let best = null, bn = -1; for (let cy = 3; cy < L.h - 3; cy++) for (let cx = 3; cx < L.w - 3; cx++) { let n = 0; for (let r = 0; r < 7; r++) { let ok = true; for (let a = 0; a < 16 && ok; a++) ok = X.botWalkable(L, (cx + .5) * S + Math.cos(a * Math.PI / 8) * r * S, (cy + .5) * S + Math.sin(a * Math.PI / 8) * r * S); if (!ok) break; n++; } if (n > bn) { bn = n; best = [(cx + .5) * S, (cy + .5) * S]; } } return best; },
      // each hero's feet on the screen, in game pixels
      feet: () => ED.heroes.map(h => { const q = X.game.view.p(h.x, h.y, 0); return [Math.round(q[0] - X.game.cam.x), Math.round(q[1] - X.game.cam.y)]; })
    };
  });
  return { page, log, run: (f, a) => page.evaluate(f, a), shot: name => page.screenshot({ path: OUT + '/' + name + '.png' }), close: () => ctx.close() };
}
const clean = (P, what) => check(what + ': no page error and no engine warning', !P.log.length, P.log.slice(0, 3).join(' | '));

/* ---------- 1. alone ---------- */
async function alone() {
  console.log('alone: nothing of a party');
  let P = await open(''); await P.run(() => { __step(30); }); await P.page.keyboard.press('Digit2'); const t = await P.run(() => { __step(30); return [T.ED.mode, T.X.game.players.length, T.ED.heroes.length, T.Y.PTY.mode]; });
  check('Digit2 on the title seats nobody', t[0] === 'title' && t[1] === 1 && t[2] === 0 && t[3] === null, JSON.stringify(t)); clean(P, 'the title'); await P.close();
  for (const d of [1, 5, 11, 14]) {
    P = await open('depth-' + d); await P.run(() => { __step(60); }); await P.page.keyboard.press('Digit2');
    const r = await P.run(() => { __step(2); T.X.bot(true); __step(600); return { n: T.ED.heroes.length, players: T.X.game.players.length, branches: T.Y.stats.branches, frame: T.Y.PTY.frame.length, huds: T.Y.huds(), zoom: T.X.game.zoom }; });
    check(`depth ${d}: Digit2 is his skill, no seat; 600 steps of the autopilot take no party branch, no camera frame`, r.n === 1 && r.players === 1 && r.branches === 0 && r.frame === 0 && r.huds === 1, JSON.stringify(r));
    clean(P, 'depth ' + d); await P.close();
  }
  P = await open('scene/molten-throne'); const c = await P.run(() => { __step(60); return [!!T.ED.staged, T.Y.add({ character: 'codex' }), T.ED.heroes.length]; });
  check('a clip of the attract mode refuses a seat', c[0] && c[1] === null && c[2] === 1, JSON.stringify(c)); await P.close();
  P = await open('', { query: '&hubtest=round' }); const h = await P.run(() => { __step(120); return [T.X.HUB.active, T.Y.add({ character: 'codex' }), T.ED.heroes.length]; });
  check('a 52in1 round refuses a seat', h[0] && h[1] === null && h[2] <= 1, JSON.stringify(h)); await P.close();
}

/* ---------- 4. the rules, with real keys ---------- */
async function rules() {
  console.log('rules: a bot party, player 1 on the keyboard');
  const P = await open('depth-2', { width: 1600, height: 900 });
  const s = await P.run(() => { T.seats(2); T.X.descend(2); __step(240); T.calm(); const [x, y] = T.open(); T.put(0, x, y); T.put(1, x + 12, y); T.Y.kill(1); __step(90); return { prompt: T.X.UI.prompt, verb: T.X.UI.promptVerb, dead: T.ED.heroes[1].dead, scale: T.X.game.timeScale }; });
  check('a friend down beside him: the prompt, and the touch button\'s word', /Raise P2/.test(s.prompt || '') && s.verb === 'Raise' && s.dead && s.scale === 1, JSON.stringify(s)); await P.shot('rules-fallen');
  await P.page.keyboard.down('KeyE'); const half = await P.run(() => { __step(50); return T.ED.hero.act && T.ED.hero.act.name; }); await P.shot('rules-raising'); await P.page.keyboard.up('KeyE');
  const off = await P.run(() => { __step(60); return [T.ED.hero.act, T.ED.heroes[1].dead]; });
  check('E held half the time and let go raises nobody', half === 'PTY_raise' && !off[0] && off[1] === true, JSON.stringify([half, off]));
  await P.page.keyboard.down('KeyE'); const up = await P.run(() => { const t0 = T.X.game.time; __step(150, () => T.ED.heroes[1].dead ? undefined : false); const f = T.ED.heroes[1]; return [f.alive, T.X.game.time - t0, f.hp / f.maxHp]; }); await P.page.keyboard.up('KeyE');
  check('E held 1.5 s raises him with half his life', up[0] && up[1] > 1.45 && up[1] < 1.7 && Math.abs(up[2] - .5) < .05, JSON.stringify(up)); await P.run(() => { __step(20); }); await P.shot('rules-raised');
  const me = await P.run(() => { __step(120); T.Y.kill(0); __step(120); return [T.ED.hero.dead, T.X.UI.isOpen('death'), T.X.UI.promptShown]; });
  check('player 1 down while a friend stands: no death panel, and a line that says he can be raised', me[0] && !me[1] && me[2], JSON.stringify(me)); await P.shot('rules-player1-down');
  const way = await P.run(() => { T.Y.raise(0); __step(120); T.calm(); const e = T.ED.L.exit; e.open = true; T.put(0, e.x, e.y); T.put(1, e.x + 50, e.y + 20); __step(60); const p = T.X.UI.prompt, d = T.ED.depth; return [p, d]; }); await P.shot('rules-waystone-waits');
  const down = await P.run(() => { const e = T.ED.L.exit; T.put(1, e.x + 5, e.y); const n = __step(300, () => T.ED.depth === 3 ? false : undefined); return [T.ED.depth, n]; });
  check('the waystone waits for P2 and then takes both', /Waiting for P2/.test(way[0] || '') && way[1] === 2 && down[0] === 3, JSON.stringify([way, down]));
  // Settings, Tools: a companion, and away
  await P.run(() => { __step(200); T.Y.end(); T.X.UI.open('settings', { tab: 'tools' }); __step(2); });
  const press = t => P.run(t => { const b = [...document.querySelectorAll('.ed-dialog button')].find(b => b.textContent === t); if (!b) return false; b.click(); return true; }, t);
  const a = [await press('Add a bot companion'), await P.run(() => [T.ED.heroes.length, T.ED.heroes[1] && T.ED.heroes[1].character, !!(T.ED.heroes[1] && T.ED.heroes[1].bot)])], b = [await press('Send the companions away'), await P.run(() => T.ED.heroes.length)];
  check('the Developer\'s button seats a companion the autopilot plays, and sends him away', a[0] && a[1][0] === 2 && a[1][1] === 'codex' && a[1][2] && b[0] && b[1] === 1, JSON.stringify([a, b]));
  clean(P, 'the rules'); await P.close();
}

/* ---------- 4. the screen ---------- */
const SIZES = [['1280x720', { width: 1280, height: 720 }], ['1600x900', { width: 1600, height: 900 }], ['2100x900', { width: 2100, height: 900 }], ['1200x900', { width: 1200, height: 900 }], ['phone-upright', { width: 390, height: 844, phone: true }], ['phone-side', { width: 844, height: 390, phone: true }]];
async function screen() {
  console.log('screen: two, three and four heroes, whose HUD, where they stand');
  for (const [name, o] of SIZES) for (const n of [2, 3, 4]) {
    const P = await open('depth-2', o);
    // gathered, then each walking his own way until the leash holds them
    const r = await P.run(n => {
      T.seats(n); T.X.descend(2); __step(240); T.calm(); const [x, y] = T.open(), g = T.X.game, W = g.W, H = g.H, F = T.X.UI.frame; for (let k = 0; k < n; k++) T.put(k, x + (k % 2 ? 14 : -14), y + (k > 1 ? 12 : -12)); __step(40);
      const near = T.feet(); const ways = [[-1, 0], [1, 0], [-.6, -1], [.6, 1]]; T.ED.hero.bot = { input: T.Y.makeInput(), manual: true };
      for (let k = 0; k < n; k++) (k ? T.hand(k) : T.ED.hero.bot.input).worldMove = g.view.screenDirToGround(ways[k][0], ways[k][1]);
      __step(420); for (let k = 0; k < n; k++) (k ? T.ED.heroes[k].input : T.ED.hero.bot.input).worldMove = [0, 0]; __step(60);
      const huds = T.Y.huds(), half = Math.floor((W - F.l - F.r) / 2);
      return { W, H, F: { ...F }, near, far: T.feet(), huds, half, zoom: g.zoom, plate: T.Y.plates(), touch: !!document.querySelector('.ed-touch') };
    }, n);
    await P.shot(`screen-${name}-${n}`);
    const want = n === 2 && !r.touch && r.half >= 240 ? 2 : 1; check(`${name}, ${n} heroes: ${want === 2 ? 'each a half of the screen' : 'player 1\'s HUD and ' + (n - 1) + (n > 2 ? ' plates' : ' plate')} (${r.W} x ${r.H})`, r.huds === want && r.plate.length === n - want, JSON.stringify([r.huds, r.plate.length, r.half, r.touch]));
    // the canvas's own pixels: each plate's stripe in its seat's colour, and the foot of each whole HUD's life orb, red
    const px = await P.page.evaluate(async ([pts]) => { const c = document.getElementById('screen'), sc = __ed.game.screen, g = document.createElement('canvas'); g.width = c.width; g.height = c.height; const q = g.getContext('2d', { willReadFrequently: true }); q.drawImage(c, 0, 0); return pts.map(([x, y]) => { const d = q.getImageData(Math.round(sc.OX + (x + .5) * sc.S), Math.round(sc.OY + (y + .5) * sc.S), 1, 1).data; return [d[0], d[1], d[2]]; }); }, [[...r.plate.map(p => [p.x, p.y + 4]), ...(r.huds === 2 ? [[r.F.l + 22, r.H - r.F.b - 8], [r.F.l + r.half + 22, r.H - r.F.b - 8]] : [[r.F.l + 22, r.H - r.F.b - 8]])]]);
    const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), like = (a, b) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]) < 90;
    const stripes = r.plate.every((p, i) => p.faded || like(px[i], hex(p.color))), orbs = px.slice(r.plate.length).every(c => c[0] > 90 && c[0] > c[1] * 2 && c[0] > c[2] * 2);
    check(`${name}, ${n} heroes: ${want === 2 ? 'both life orbs' : 'the life orb'}${r.plate.length ? ' and each plate\'s stripe' : ''} painted in place`, stripes && orbs, JSON.stringify(px));
    const top = Math.max(r.F.t, 0), on = l => l.every(([x, y]) => x >= r.F.l + 20 && x <= r.W - r.F.r - 20 && y >= top + 20 && y <= r.H - r.F.b - 20);
    check(`${name}, ${n} heroes: all on the screen gathered, and apart as far as it lets them (zoom ${r.zoom})`, on(r.near) && on(r.far) && Math.max(...r.far.map(a => a[0])) - Math.min(...r.far.map(a => a[0])) > 60, JSON.stringify([r.near, r.far]));
    clean(P, `${name}, ${n}`); await P.close();
  }
  // the town, and a boss
  let P = await open('town', { width: 1600, height: 900 }); const t = await P.run(() => { T.seats(4); T.X.goTown({ arrive: 'waystone' }); __step(200); for (let k = 1; k < 4; k++) T.hand(k); __step(2); const n = T.ED.L.npcs.find(q => q.S.service === 'smith'); T.put(1, n.x + 4, n.y + 14); __step(30); return [T.ED.heroes.length, T.Y.promptOf(T.ED.heroes[1]), T.ED.mode, T.feet()]; });
  await P.shot('town-4'); check('the town with four, a guest\'s prompt over his head', t[0] === 4 && /Craft/.test(t[1] || '') && t[2] === 'town', JSON.stringify(t)); clean(P, 'the town'); await P.close();
  P = await open('depth-5', { width: 1600, height: 900 }); const b = await P.run(() => { T.seats(3); T.X.descend(5); __step(240); const B = T.ED.boss, L = B.maxHp; for (let k = 0; k < 3; k++) { T.put(k, B.x - 50 + 30 * k, B.y + 46); T.ED.heroes[k].hp = T.ED.heroes[k].maxHp *= 20; } T.X.bot(true); __step(420); return [L, B.alive, T.ED.heroes.filter(h => h.alive).length, T.feet()]; });
  await P.shot('boss-3'); check('a boss with three', b[0] > 0 && b[2] > 0, JSON.stringify(b)); clean(P, 'the boss'); await P.close();
}

if (!only || only === 'alone') await alone();
if (!only || only === 'rules') await rules();
if (!only || only === 'screen') await screen();
await browser.close();
console.log(failed ? `ed-party-test: ${failed} failed` : 'ed-party-test: ok');
process.exit(failed ? 1 : 0);
