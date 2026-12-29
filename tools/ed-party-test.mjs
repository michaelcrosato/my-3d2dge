// A party on one screen (git show c90d6af:docs/HANDOFF-52IN1.md, Part H; src/emberdeep/DESIGN.md, Several heroes; 86-party.js), in the built
// game, in Chromium: what tools/ed-party-sim.mjs, which has no pixels and no keyboard, cannot see. Every page runs on a
// clock that moves only with the test's steps (1/60 s each), Math.random seeded, as tools/ed-moves-test.mjs's.
//   1. alone    one player and nothing of a party: Digit2 on the title and in a depth seats nobody; 600 steps of the
//               autopilot at each of depths 1, 5, 11 and 14 take no helper's party branch (PTY.stats.branches 0), with no
//               camera frame and no plate; a clip and a 52in1 round refuse a seat
//   2. pads     player 1 on the keyboard, Options on two pads seats P2 and P3 in the lobby (a stick picks, ✕ readies, ○ goes
//               back), Enter starts; in a depth each pad's stick, buttons, prompts and rumble are its own hero's, player 1's
//               keys his. Then two players with a pad each, from the title to the end of depth 1 by their pads alone
//      lobby    the title and the lobby with one to four players on a laptop, a TV and a phone either way up (pictures): it
//               fits, two may have one hero, its rows are a finger tall by touch
//   3. halves   2 in the lobby seats P2 on the keyboard's right half: each key its own hero's, player 1's X his skills, P2's
//               prompts name his keys, Backspace his pause, his bag and his way out, after which the arrows are player 1's
//               again; both at once. Then the two halves from the title to the end of depth 1 by their keys alone
//   4. rules    a bot party and player 1's real keys: a friend falls, his plate says so, the prompt
//               names the key, E let go half way raises nobody and held it raises him; player 1 down reads that a friend can
//               raise him; the waystone waits for P2; the Developer's button seats a companion and sends him away
//      screen   two, three and four heroes at 1280 x 720, 1600 x 900, 2100 x 900, 1200 x 900 and a phone either way up: whose
//               HUD is whole (two halves where a half is 240 game pixels wide and no touch buttons show, else plates), each
//               half's life orb and each plate's stripe painted where it should be in its colour, every hero on the screen
//               clear of its margins as they walk apart to the leash, in the town and at a boss too
//      coming   a pad drops in mid-depth (his choice of hero, the drop-in), two at once, one who thinks better of it, one the
//               depth's end asks again; a save of his own under :p2, player 1's untouched, his level raised; a pad lost (his
//               pause, which player 1 may work), back, or another picked up in its place; player 1's own lost; leaving with a
//               panel open and while he is raised; a guest's shop; the title, a reload and a browser that keeps nothing
//   5. versus   the lobby's MODE turned to versus by two pads, and again by the keyboard's two halves: the 3-2-1, a round to
//               its end, its result, a rematch to its end, home, with player 1's own hero back and no save touched; a pause,
//               a pad lost, a newcomer, who leaves, the way home that isn't; pictures of it for two and four on a laptop, a
//               TV and a phone either way up (its rules are ed-party-sim's)
//   7. touch    a phone: the lobby asks for controllers, 2 on a keyboard seats nobody, a pad does; a finger turns player 1's
//               hero and starts
//   8. session  under ?hubtest=round Options on a pad seats nobody; a clip started in the middle of a party ends it
//   6. split    the split screen (88-split.js): two, three and four views on a laptop, a square and an upright window, a very
//               wide one, a TV and a phone either way up: how they share the screen, each hero in the middle of his own, each
//               view's life orb or plate in its place and nothing on the line between two, the spare corner's map; the mouse's
//               aim and targets, loot, a panel once, a map key, shakes; a window turned, seats come and go, the last alone; the
//               portal, a house, the next depth, a fall and a raise. Then VIEW turned in the lobby, and depth 1 played to its
//               end by two pads, and by the keyboard's halves; versus split, by two pads: a round to its end, its result once over
//               both, a rematch, home; pictures of it for two, three and four on versus' sizes. Pictures: check-output/ed-split/
// The numbers are the design's (git show c90d6af:docs/HANDOFF-52IN1.md, Part H).
// Pads are stand-ins (window.testPads, as tools/players-test.mjs's), keys Playwright's. Who plays a depth by them is the
// autopilot's mind (__ed.party.think: what it would do), turned into sticks, buttons and keys. Pictures: check-output/ed-party/.
// Page errors and engine warnings (my-3D2dge: / EMBERDEEP:) fail it.
// Usage: node tools/ed-party-test.mjs [--page examples/emberdeep.html] [--only alone,pads,lobby,halves,rules,screen,split,coming,versus,touch,session]   (node tools/build.mjs first)
//        node tools/ed-party-test.mjs --perf [--secs 20] [--at depth-5,proving,versus] [--rates 1,4,6]   what one to four views
//        cost on a phone, in real time: numbers for TUNING.md (Together), no checks
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from './browser.mjs';
import { asked, options } from './asked.mjs';

const PARTS = { alone, pads, lobby, halves, rules, screen, split, coming, versus, touch, session };
options(['page', 'only', 'secs', 'rates', 'at'], ['--perf']); const ONLY = asked('only', Object.keys(PARTS));   // (a name there is none of ends the run: tools/asked.mjs)
const args = process.argv.slice(2), opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 && args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : d; };
const url = pathToFileURL(resolve(opt('page', 'examples/emberdeep.html'))).href, OUT = resolve('check-output/ed-party'); for (const d of [OUT, resolve('check-output/ed-split')]) mkdirSync(d, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
let failed = 0;
const check = (name, ok, why = '') => { if (ok) console.log('  ok', name); else { failed++; console.log('  FAIL', name + (why ? ': ' + why : '')); } };

/** a page on the test's clock (__step: n steps, the last drawn), a party's helpers in it */
async function open(hash, { width = 1280, height = 720, phone = false, query = '', seed = 1, ctx = null, before = null } = {}) {
  ctx = ctx || await browser.newContext({ viewport: { width, height }, deviceScaleFactor: phone ? 3 : 1, hasTouch: phone, isMobile: phone }); const page = await ctx.newPage(), log = [];
  page.on('pageerror', e => log.push(e.message));
  page.on('console', m => { const t = m.text(); if (m.type() === 'error' || (m.type() === 'warning' && /^(my-3D2dge|EMBERDEEP)/.test(t) && !/GPU lighting unavailable|sound is off/.test(t))) log.push(t); });   // (no GPU here, and the test turned the sound off)
  await page.addInitScript(seed => {
    window.requestAnimationFrame = f => { const g = window.My3D2dge && My3D2dge.current; if (g && g._booting) setTimeout(() => f(performance.now()), 0); return 0; };
    let vt = 1000; Object.defineProperty(performance, 'now', { value: () => vt, configurable: true }); Date.now = () => 1.7e12 + vt;
    window.AudioContext = window.webkitAudioContext = undefined;   // (sound runs on its own clock)
    window.testPads = []; window.rumbles = []; Object.defineProperty(navigator, 'getGamepads', { value: () => window.testPads, configurable: true });   // (stand-in controllers: T.pad)
    let r = seed >>> 0; Math.random = () => { r = (r + 0x6D2B79F5) >>> 0; let t = r; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    window.__step = (n = 1, each) => { const g = __ed.game; for (let i = 0; i < n; i++) { vt += 1000 / 60; g.advance(1 / 60, i === n - 1 ? { draw: true } : undefined); if (each && each(i) === false) { g.advance(1 / 60, { draw: true }); return i; } } return n; };
  }, seed);
  if (before) await page.addInitScript(before);
  await page.goto(url + '?test=party' + query + (hash ? '#' + hash : '')); await page.waitForFunction(() => window.__ed);
  await page.evaluate(() => Promise.resolve(__ed.game.booted).then(() => { const b = document.getElementById('e3-boot'); if (b) b.remove(); }));   // (the boot screen fades on the browser's own clock)
  await page.evaluate(() => {
    const X = __ed, Y = X.party, ED = X.ED; window.T = { X, Y, ED,
      middle: () => Y.views().map((v, i) => { const h = ED.heroes[v.seat], [x, y] = Y.inView(i, h.x, h.y, 12); return x > v.w * .15 && x < v.w * .85 && y > v.h * .15 && y < v.h * .85; }),   // (a split: is each view's hero in its middle)
      seats: n => { for (let k = 1; k < n; k++) Y.add({ character: ['codex', 'dan', 'wanderer'][k - 1] }); return ED.heroes.length; },
      clear: () => { for (const m of ED.foes) m.alive = false; ED.foes.length = 0; },
      calm: () => { T.clear(); for (const h of ED.heroes) { if (!h.alive) X.reviveHero(h); h.bot = null; h.act = null; h.z = 0; } X.UI.cardT = 0; },
      put: (k, x, y) => { const h = ED.heroes[k]; h.x = h.PTY_x = x; h.y = h.PTY_y = y; h.vx = h.vy = 0; h.act = null; },
      // a player's hand for seat k: the autopilot's shape, its keys a pad's
      hand: k => { const h = ED.heroes[k], pad = { interact: 'L3', potion: 'L2', s0: '□', s1: '△', s2: '○', s3: 'L1', s4: 'R1', s5: 'R2' }; h.bot = null; h.input = Object.assign(Y.makeInput(), { lastDevice: 'gamepad', name: 'P' + (k + 1), map: X.game.input.map, bound: () => true, label: a => pad[a] || '', held: new Set(), suppressCode() {}, consumeAll() {}, rumble() {} }); return h.input; },
      // the middle of the widest open floor
      open: () => { const L = ED.L, S = 16; let best = null, bn = -1; for (let cy = 3; cy < L.h - 3; cy++) for (let cx = 3; cx < L.w - 3; cx++) { let n = 0; for (let r = 0; r < 7; r++) { let ok = true; for (let a = 0; a < 16 && ok; a++) ok = X.botWalkable(L, (cx + .5) * S + Math.cos(a * Math.PI / 8) * r * S, (cy + .5) * S + Math.sin(a * Math.PI / 8) * r * S); if (!ok) break; n++; } if (n > bn) { bn = n; best = [(cx + .5) * S, (cy + .5) * S]; } } return best; },
      // each hero's feet on the screen, in game pixels
      feet: () => ED.heroes.map(h => { const q = X.game.view.p(h.x, h.y, 0); return [Math.round(q[0] - X.game.cam.x), Math.round(q[1] - X.game.cam.y)]; }),
      // a stand-in controller i: its buttons held (indices) and its sticks; null: unplugged. rumbles: [i, strength] as each shakes
      pad: (i, buttons = [], axes = []) => { testPads[i] = buttons === null ? null : { index: i, id: 'test pad ' + i, connected: true, mapping: 'standard', timestamp: 0, axes: [0, 1, 2, 3].map(k => axes[k] || 0), buttons: Array.from({ length: 17 }, (_, k) => ({ pressed: buttons.includes(k), value: buttons.includes(k) ? 1 : 0 })),
        vibrationActuator: { playEffect: (t, o) => { rumbles.push([i, o.strongMagnitude]); return Promise.resolve(); }, reset: () => Promise.resolve() } }; },
      tap: (i, ...b) => { for (const k of b) { T.pad(i, [k]); __step(2); T.pad(i); __step(2); } },
      at: () => ED.heroes.map(h => [h.x, h.y]), moved: (a, b) => a.map((p, i) => Math.hypot(b[i][0] - p[0], b[i][1] - p[1]) > 3),
      // who is who: the players, the heroes, what is open and whose
      who: () => ({ views: X.game.viewports.length, mode: ED.mode, depth: ED.depth, players: X.game.players.map(q => q.name + ':' + (q.device || 'own') + (q.pad === null || q.pad === 'any' ? '' : q.pad)).join(' '), heroes: ED.heroes.map(h => h.character).join(' '), open: X.UI.stack.map(s => s.id).join(' '), owner: X.UI.who ? Y.seatName(X.UI.who) : null, door: Y.JOIN.at }),
      // the autopilot's mind for seat k, turned to the screen: { move, aim: directions on it, hold, press: actions }
      minds: new Map(),
      think: (k, dt) => {
        const h = ED.heroes[k], v = X.game.view; if (!h || !h.alive || !ED.L.map) return { move: [0, 0], aim: null, hold: [], press: [] };
        let B = T.minds.get(h); if (!B) T.minds.set(h, B = Y.mind(h)); const I = Y.think(h, B, dt), to = (x, y) => { const q = v.p(x, y, 0), l = Math.hypot(q[0], q[1]); return l > .01 ? [q[0] / l, q[1] / l] : [0, 0]; };
        return { move: to(I.worldMove[0] * 20, I.worldMove[1] * 20), aim: I.aimAt ? to(I.aimAt[0] - h.x, I.aimAt[1] - h.y) : null, hold: Object.keys(I._d).filter(a => I._d[a]), press: Object.keys(I._p).filter(a => I._p[a] && !I._d[a]) };
      },
      // seats played by their pads ({ seat: pad }) for n steps: the sticks and the buttons the mind would use, ten times a second
      play: (pads, n, until) => {
        const CODE = { s0: 2, s1: 3, s2: 1, s3: 4, s4: 5, s5: 7, dodge: 0, potion: 6, interact: 10 }, was = {};
        for (let i = 0; i < n; i += 6) {
          for (const k in pads) { const m = T.think(+k, .1), on = m.hold.concat(m.press.filter(a => !(was[k] || []).includes(a))); was[k] = on; T.pad(pads[k], on.map(a => CODE[a]).filter(b => b !== undefined), m.move.concat(m.aim || [0, 0])); }
          __step(6); if (until()) return i;
        }
        return n;
      }
    };
  });
  const run = (f, a) => page.evaluate(f, a);
  return { page, ctx, log, run, shot: name => page.screenshot({ path: OUT + '/' + name + '.png' }), close: () => ctx.close(),
    step: n => run(n => { __step(n); }, n), who: () => run(() => T.who()),
    /** keys pressed one after another, each down for two steps */
    key: async (...codes) => { for (const c of codes) { await page.keyboard.down(c); await run(() => { __step(2); }); await page.keyboard.up(c); await run(() => { __step(2); }); } },
    /** the title's MULTIPLAYER, by player 1's keys or his pad 0 */
    async lobby(pad = false) {
      const n = await run(() => { __step(30); const T0 = T.X.UI.hot.map(h => h.label).filter(Boolean); return T0.indexOf('MULTIPLAYER'); });
      for (let i = 0; i < n; i++) if (pad) await run(() => { T.tap(0, 13); }); else await this.key('ArrowDown');
      if (pad) await run(() => { T.tap(0, 0); }); else await this.key('Enter'); await run(() => { __step(6); }); return run(() => T.X.UI.isOpen('join'));
    } };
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

/* ---------- 2. pads ---------- */
/** new heroes begin in depth 1 (90-scenes.js startGame): the party home from there, by the waystone, for the walk down of down() */
const home = P => P.run(() => { __step(150); T.X.goTown({ arrive: 'waystone' }); __step(110); });
/** from Emberhold's square to depth 1: player 1's own use of the waystone (tap, choose) */
async function down(P, walk, use, choose) {
  await P.step(200); for (let i = 0; i < 40 && !/waystone|Travel/.test(await P.run(() => T.Y.says(T.ED.hero))); i++) await walk(await P.run(() => { const W = T.ED.L.waystone, h = T.ED.hero, q = T.X.game.view.p(W.x - h.x, W.y - h.y, 0), l = Math.hypot(q[0], q[1]) || 1; return [q[0] / l, q[1] / l]; }));
  await P.step(20); for (let i = 0; i < 4 && !(await P.run(() => T.X.UI.isOpen('waystone'))); i++) { await use(); await P.step(6); }
  const open = await P.run(() => T.X.UI.isOpen('waystone')); await choose(); await P.run(() => { __step(120, () => T.ED.mode === 'level' ? false : undefined); __step(150); }); return open;
}
const PARTY_SECS = 420;   // (game seconds a played depth may take)
async function pads() {
  console.log('pads: players 2 and 3 on controllers, player 1 at the keyboard');
  const P = await open('', { width: 1600, height: 900 }); check('MULTIPLAYER opens the lobby', await P.lobby());
  const a = await P.run(() => { T.pad(0); __step(2); T.tap(0, 9); return T.who(); });
  check('Options on a pad seats P2, and the lobby stays', a.players === 'P1:own P2:gamepad0' && a.open === 'join', JSON.stringify(a));
  const pick = await P.run(() => { const S = () => [...T.Y.JOIN.picks.values()].map(p => p.id + (p.ready ? '!' : '')).join(' '), out = [S()]; T.pad(0, [], [1, 0]); __step(2); T.pad(0); __step(2); out.push(S()); T.tap(0, 14); out.push(S()); T.tap(0, 0); out.push(S()); T.tap(0, 15); out.push(S()); T.tap(0, 1); out.push(S()); return out; });
  check('his stick and d-pad turn his heroes, ✕ readies (and holds his choice), ○ takes it back', pick.join(', ') === 'codex, dan, codex, codex!, codex!, codex', pick.join(', '));
  await P.key('Enter'); const early = await P.who(); check('START waits for him', early.mode === 'title' && early.open === 'join', JSON.stringify(early));
  const b = await P.run(() => { T.tap(0, 0); T.pad(1); __step(2); T.pad(1, [], [-.9, 0]); __step(4); T.pad(1); __step(4); T.tap(1, 9); __step(2); T.tap(1, 0); return [T.who(), [...T.Y.JOIN.picks.values()].map(p => p.id + (p.ready ? '!' : '')).join(' ')]; });
  check('a pad whose stick wakes first turns nobody\'s hero: its Options seats P3', b[0].players === 'P1:own P2:gamepad0 P3:gamepad1' && b[0].open === 'join' && b[1] === 'codex! dan!', JSON.stringify(b)); await P.shot('lobby-3');
  await P.key('Enter'); const t = await P.run(() => { __step(120); return T.who(); }); check('player 1\'s Enter starts: three new heroes fall into depth 1', t.mode === 'level' && t.depth === 1 && t.heroes === 'wanderer codex dan' && t.door === 'play', JSON.stringify(t));
  await P.run(() => { T.X.descend(1); __step(240); T.calm(); const [x, y] = T.open(); for (let k = 0; k < 3; k++) T.put(k, x + 20 * (k - 1), y); __step(4); });
  const m = await P.run(() => { const out = []; for (const i of [0, 1]) { const p = T.at(); T.pad(i, [], [.8, .5]); __step(20); T.pad(i); __step(20); out.push(T.moved(p, T.at())); } return out; });
  await P.page.keyboard.down('KeyD'); m.push(await P.run(() => { const p = T.at(); __step(20); return T.moved(p, T.at()); })); await P.page.keyboard.up('KeyD');
  check('each pad\'s stick moves its own hero, player 1\'s D his', JSON.stringify(m) === '[[false,true,false],[false,false,true],[true,false,false]]', JSON.stringify(m));
  const s = await P.run(() => { __step(30); T.calm(); const by = []; const f = e => by.push(T.ED.heroes.indexOf(e.h)); T.X.BUS.on('skill', f); T.tap(0, 2); __step(40); const one = by.splice(0); T.tap(1, 2); __step(40); T.X.BUS.off('skill', f); return [one, by]; });
  check('□ on each pad is his own first skill', s[0].length > 0 && s[0].every(k => k === 1) && s[1].length > 0 && s[1].every(k => k === 2), JSON.stringify(s));
  const r = await P.run(() => { T.calm(); T.X.OPT.shake = false; rumbles.length = 0; const hit = k => { const h = T.ED.heroes[k]; h.inv = 0; T.X.dealDamage(h, { amount: 20, el: 'phys', crit: false, var: 0, kb: 0, src: { x: h.x + 10, y: h.y, team: 'foe' } }); h.hp = h.maxHp; return [...new Set(rumbles.splice(0).map(q => q[0]))].join(); }; return [hit(1), hit(2), hit(0)]; });
  check('a blow shakes the pad of the hero it lands on, and no other (the screen\'s own shakes are everyone\'s)', r.join('|') === '0|1|', JSON.stringify(r));
  const w = await P.run(() => { T.X.OPT.shake = true; __step(60); T.calm(); const k = T.ED.L.things.find(t => t.kind === 'keg' && !t.dead), h = T.ED.heroes[1]; k.x = h.x + h.r + k.r + 3; k.y = h.y; __step(6); return [T.Y.says(h), T.Y.says(T.ED.heroes[0])]; });
  check('P2\'s prompt names his own button', /^\[L3\] Lift the keg/.test(w[0]), JSON.stringify(w)); await P.shot('pads-1600');
  await P.page.setViewportSize({ width: 960, height: 540 }); await P.step(2); await P.page.waitForTimeout(300); const small = await P.run(() => { __step(10); return [T.Y.huds(), T.Y.plates().length, T.X.game.W, T.X.game.H]; }); await P.shot('pads-960'); check(`a small window: player 1's HUD and two plates (${small[2]} x ${small[3]})`, small[0] === 1 && small[1] === 2, JSON.stringify(small)); clean(P, 'three players'); await P.close();
  await padsPlay(false);
}
/** two players, a pad each, from the title to the end of depth 1 by their pads alone (split: VIEW turned to the split screen) */
async function padsPlay(split) {
  const how = split ? ', split screen' : ''; console.log('pads: two players, a pad each, from the title to the end of depth 1' + how);
  const P = await open('', { seed: 3 }); await P.run(() => { T.pad(0); __step(4); }); const lob = await P.lobby(true);
  await P.run(split => { T.pad(1); __step(2); T.tap(1, 9, 0); if (split) T.tap(0, 12, 0, 13); T.tap(0, 0); __step(90); }, split); const z = await P.who();
  check('the title, the lobby and START by two pads' + how, lob && z.players === 'P1:own P2:gamepad1' && z.heroes === 'wanderer codex' && z.mode === 'level' && z.depth === 1 && z.views === (split ? 2 : 0), JSON.stringify([lob, z])); await home(P);
  const way = await down(P, d => P.run(d => { T.pad(0, [], d); __step(8); T.pad(0); }, d), () => P.run(() => { T.tap(0, 10); }), () => P.run(() => { T.tap(0, 0); })); const d1 = await P.who(); check('the waystone by player 1\'s pad: depth 1', way && d1.mode === 'level' && d1.depth === 1, JSON.stringify([way, d1]));
  const end = await P.run(secs => { const H = T.ED.heroes.slice(), falls = []; T.X.BUS.on('heroDie', e => falls.push(T.ED.heroes.indexOf(e.h))); let panel = 0; const views = new Set(), n = T.play({ 0: 0, 1: 1 }, secs * 60, () => { views.add(T.X.game.viewports.length); if (T.X.UI.isOpen('death')) panel++; return T.ED.depth !== 1 || panel; }); T.pad(0); T.pad(1); __step(60); views.add(T.X.game.viewports.length);
    return { views: [...views].join(), secs: Math.round(n / 60), depth: T.ED.depth, panel, falls: falls.length, kills: H.map(h => h.kills), bots: H.filter(h => h.bot).length, both: T.ED.heroes.length === 2 && T.ED.heroes.every((h, k) => h === H[k]), far: T.X.game.input.lastDevice }; }, PARTY_SECS);
  check(`two pads play depth 1 to its end${how} (${end.secs} s of play, ${end.kills.join(' and ')} kills, ${end.falls} falls)`, end.depth === 2 && !end.panel && end.both && end.bots === 0 && end.kills.every(k => k > 0) && end.views === (split ? '2' : '0'), JSON.stringify(end)); await P.shot((split ? '../ed-split/' : '') + 'pads-depth-2');
  if (split) {   // a third comes as they play, and goes: a view more, a view less; a guest's pause and bag, once over all; the title
    const three = await P.run(() => { __step(120); T.clear(); T.pad(2); __step(2); T.tap(2, 9); __step(6); const a = T.who(); T.tap(2, 0); __step(150); const b = T.who(), v = T.Y.views().map(q => q.seat).join(); T.tap(2, 9); const c = T.who(); for (let i = 0; i < 5; i++) T.tap(2, 13); T.tap(2, 0); __step(10); const d = T.who(); T.tap(1, 8); const e = T.who(); T.tap(1, 8); return [a, b, v, c, d, e]; });
    check('a third joins in play: asked over both views, then a view of his own; he leaves, and it goes; P2\'s bag is his', three[0].open === 'join-pick' && three[0].views === 2 && three[1].views === 3 && three[2] === '0,1,2' && three[3].open === 'pause' && three[3].owner === 'P3' && three[4].views === 2 && three[4].heroes.split(' ').length === 2 && three[5].open === 'inventory' && three[5].owner === 'P2', JSON.stringify(three));
    const home = await P.run(() => { T.X.UI.closeAll(); __step(2); T.X.game.go('title'); __step(90); const a = [T.who(), T.Y.PTY.view, T.X.game.W]; T.X.UI.open('join'); __step(4); return [a, T.X.UI.hot.map(h => h.label).filter(Boolean).filter(l => /VIEW/.test(l)).join()]; });
    check('the title ends it; the lobby keeps the choice', home[0][0].mode === 'title' && home[0][0].views === 0 && home[0][0].heroes === 'wanderer' && home[0][1] === 'same' && home[0][2] === 427 && home[1] === 'VIEW: SPLIT SCREEN', JSON.stringify(home));
  }
  clean(P, 'two pads' + how); await P.close();
}

/* ---------- 2. the lobby, as it looks ---------- */
async function lobby() {
  console.log('lobby: the title and one to four players, on a laptop, a TV and a phone');
  for (const [name, o] of [['laptop', { width: 1280, height: 720 }], ['tv', { width: 1920, height: 1080 }], ['phone-upright', { width: 390, height: 844, phone: true }], ['phone-side', { width: 844, height: 390, phone: true }]]) {
    const P = await open('', o), lay = () => P.run(() => { const g = T.X.game, D = T.X.UI.panels.join, w = D.w(g.W, g.H), h = D.h(g.W, g.H), L = T.X.UI.hot.filter(q => ['START', 'BACK', 'HERO BEFORE'].includes(q.label)); return { W: g.W, H: g.H, w, h, n: g.players.length, fits: w <= g.W && h <= g.H && L.length === 3 && L.every(q => q.x >= 0 && q.y >= 0 && q.x + q.w <= g.W && q.y + q.h <= g.H), finger: Math.min(...L.map(q => q.h)) * g.screen.S / g.screen.dpr }; });
    await P.step(30); await P.shot(`title-${name}`); await P.run(() => { T.X.UI.open('join'); __step(10); }); const one = await lay(); await P.shot(`lobby-${name}-1`);
    // a pad joins and chooses; then the keyboard's right half (a phone: another pad), ready; then two of one hero, everyone ready
    await P.run(() => { T.pad(0); __step(2); T.tap(0, 9, 15); __step(12); }); await P.shot(`lobby-${name}-2`);
    if (o.phone) await P.run(() => { T.pad(1); __step(2); T.tap(1, 9, 0); }); else await P.key('Digit2', 'Enter'); await P.step(20); await P.shot(`lobby-${name}-3`);
    const four = await P.run(() => { T.tap(0, 0); T.pad(3); __step(2); T.tap(3, 9); const S = [...T.Y.JOIN.picks.values()], q = S[S.length - 1]; for (let i = 0; i < 3 && q.id !== S[0].id; i++) T.tap(3, 15); T.tap(3, 0); __step(20); return S.map(s => s.id + (s.ready ? '!' : '')); }); await P.shot(`lobby-${name}-4`); const all = await lay();
    check(`${name}: the lobby fits (${all.w} x ${all.h} of ${all.W} x ${all.H}), four sit, two of one hero, ready${o.phone ? ', its rows a finger tall' : ''}`, one.fits && all.fits && all.n === 4 && four.length === 3 && four.every(s => s.endsWith('!')) && four[0] === four[2] && (!o.phone || all.finger >= 43.9), JSON.stringify([one, all, four]));
    clean(P, name); await P.close();
  }
}

/* ---------- 3. the keyboard's halves ---------- */
const HALF = [{ up: 'KeyW', down: 'KeyS', left: 'KeyA', right: 'KeyD', s0: 'KeyF', s1: 'KeyG', s2: 'Digit1', s3: 'Digit2', s4: 'Digit3', s5: 'Digit4', dodge: 'Space', potion: 'KeyQ', interact: 'KeyE' },
  { up: 'ArrowUp', down: 'ArrowDown', left: 'ArrowLeft', right: 'ArrowRight', s0: 'Period', s1: 'Slash', s2: 'Comma', s3: 'KeyL', s4: 'Semicolon', s5: 'Quote', dodge: 'ShiftRight', potion: 'KeyK', interact: 'Enter' }];
/** two seats played by their halves' keys, Playwright's, ten times a second: the keys the mind would hold, until stop() */
async function playKeys(P, n, stop) {
  const held = new Set(), was = [[], []]; let i = 0;
  for (; i < n; i += 6) {
    const M = await P.run(() => [T.think(0, .1), T.think(1, .1)]), want = new Set();
    M.forEach((m, k) => { const K = HALF[k], [x, y] = m.move, on = m.hold.concat(m.press.filter(a => !was[k].includes(a))); was[k] = on; for (const a of on) if (K[a]) want.add(K[a]); if (x > .38) want.add(K.right); if (x < -.38) want.add(K.left); if (y > .38) want.add(K.down); if (y < -.38) want.add(K.up); });
    for (const c of [...held]) if (!want.has(c)) { await P.page.keyboard.up(c); held.delete(c); }
    for (const c of want) if (!held.has(c)) { await P.page.keyboard.down(c); held.add(c); }
    if (await P.run(f => { __step(6); return new Function('return ' + f)(); }, stop)) break;
  }
  for (const c of held) await P.page.keyboard.up(c); return i;
}
async function halves() {
  console.log('halves: two players at one keyboard');
  const P = await open('', { width: 1600, height: 900 }); await P.lobby(); await P.key('Digit2'); const j = await P.run(() => [T.who(), T.X.game.players.map(q => [q.label('interact', 'keyboard'), q.label('s0', 'keyboard'), q.label('skills', 'keyboard'), q.moveLabel('keyboard')])]);
  check('2 seats P2 on the right half, each prompt his own key', j[0].players === 'P1:own P2:keyboard' && JSON.stringify(j[1]) === '[["E","F","X","WASD"],["Enter",".","O","↑↓←→"]]', JSON.stringify(j));
  const S = () => P.run(() => [T.X.CHAR.selected, [...T.Y.JOIN.picks.values()].map(p => p.id + (p.ready ? '!' : '')).join()]); const s0 = await S(); await P.key('ArrowRight'); const s1 = await S(); await P.key('KeyD'); const s2 = await S();
  await P.page.keyboard.down('KeyA'); await P.page.keyboard.down('ArrowLeft'); await P.step(2); await P.page.keyboard.up('KeyA'); await P.page.keyboard.up('ArrowLeft'); await P.step(2); const s3 = await S();
  check('→ turns P2\'s hero, D player 1\'s, A and ← at once both', JSON.stringify([s0, s1, s2, s3]) === '[["wanderer","codex"],["wanderer","dan"],["codex","dan"],["wanderer","codex"]]', JSON.stringify([s0, s1, s2, s3])); await P.shot('lobby-halves');
  await P.key('Enter'); const rd = await S(); await P.key('Backspace'); const un = await S(); await P.key('Enter', 'Space'); await P.step(120); const t = await P.who();
  await P.step(500); const told = await P.run(() => [T.ED.heroes[1].tips, T.ED.hero.tips]); await P.shot('keys-told'); check('in depth 1, its card gone, P2 is told his keys, once for his hero and his device', (told[0] || []).join() === 'join:keys:keyboard' && !(told[1] || []).includes('join:keys:keyboard'), JSON.stringify(told));
  check('Enter readies P2, Backspace takes it back, player 1\'s Space starts', rd[1] === 'codex!' && un[1] === 'codex' && t.mode === 'level' && t.heroes === 'wanderer codex', JSON.stringify([rd, un, t]));
  await P.run(() => { T.X.descend(1); __step(240); T.calm(); const [x, y] = T.open(); T.put(0, x - 12, y); T.put(1, x + 12, y); __step(30); });
  const hold = async (...c) => { for (const k of c) await P.page.keyboard.down(k); const m = await P.run(() => { const p = T.at(); __step(16); return T.moved(p, T.at()); }); for (const k of c) await P.page.keyboard.up(k); await P.step(16); return m.map(Number).join(''); };
  const mv = [await hold('ArrowLeft'), await hold('KeyA'), await hold('ArrowRight', 'KeyD')]; check('← moves P2 alone, A player 1 alone, → and D both', mv.join() === '01,10,11', mv.join());
  await P.run(() => { T.calm(); T.cast = []; T.X.BUS.on('skill', e => T.cast.push(T.ED.heroes.indexOf(e.h))); }); const cast = async f => { await f(); await P.step(45); return P.run(() => [...new Set(T.cast.splice(0))].join('')); }, box = await P.page.evaluate(() => [innerWidth / 2, innerHeight / 2]);
  const c = [await cast(() => P.key('Period')), await cast(() => P.key('Numpad1')), await cast(() => P.key('KeyF')), await cast(async () => { await P.page.mouse.move(...box); await P.page.mouse.down(); await P.step(2); await P.page.mouse.up(); })];
  check('. and the numpad\'s 1 are P2\'s first skill, F and the left button player 1\'s', c.join() === '1,1,0,0', c.join());
  await P.page.keyboard.down('Digit1'); const d1 = await P.run(() => { __step(1); return T.X.game.players.map(q => q.down('s2')); }); await P.page.keyboard.up('Digit1'); await P.step(4); check('1 is still player 1\'s third slot', d1[0] && !d1[1], JSON.stringify(d1));
  const op = []; for (const k of ['KeyK', 'KeyX', 'KeyO', 'KeyP', 'KeyB', 'KeyY', 'KeyI']) { await P.key(k); const w = await P.who(); op.push(k + ':' + (w.open ? w.open + '/' + (w.owner || 'P1') : '-')); await P.run(() => { T.X.UI.closeAll(); __step(2); }); }
  check('each half\'s keys open its own player\'s panels', op.join(' ') === 'KeyK:- KeyX:skills/P1 KeyO:skills/P2 KeyP:inventory/P2 KeyB:inventory/P1 KeyY:tree/P1 KeyI:tree/P2', op.join(' '));
  await P.key('KeyP'); await P.key('KeyO'); const ring = await P.who(); check('one of his panels gives way to another of his', ring.open === 'skills' && ring.owner === 'P2', JSON.stringify(ring)); await P.shot('guest-skills'); await P.run(() => { T.X.UI.closeAll(); __step(2); });
  await P.key('Backspace'); const p = await P.who(); await P.shot('guest-pause'); await P.key('Escape'); const p2 = await P.who(); await P.key('ArrowDown', 'Enter'); const bag = await P.run(() => [T.who(), T.Y.UI_hero() === T.ED.heroes[1]]); await P.step(4); await P.shot('guest-bag'); await P.key('Backspace', 'Backspace'); const p3 = await P.who();
  check('Backspace opens P2\'s pause, player 1\'s Esc leaves it be; his bag is his; Backspace backs out of each', p.open === 'pause' && p.owner === 'P2' && p2.open === 'pause' && bag[0].open === 'pause inventory' && bag[1] && p3.open === '', JSON.stringify([p, p2, bag, p3]));
  await P.key('Escape'); const e1 = await P.who(); await P.key('Escape'); check('Esc is player 1\'s own pause, and closes it', e1.open === 'pause' && e1.owner === null && (await P.who()).open === '', JSON.stringify(e1));
  await P.run(() => { T.X.UI.open('settings', { tab: 'controls' }); __step(2); }); await P.shot('controls-player-1'); await P.run(() => { T.X.UI.panels.settings.api.go('controls/p2'); __step(2); }); await P.shot('controls-player-2');
  const ctl = await P.run(() => { const rows = T.X.UI.panels.settings.api.rows().filter(r => r.kind === 'bind').map(r => r.label + ': ' + r.value); T.X.UI.closeAll(); __step(2); return rows; }); check('Controls: a page for Player 2, his half on it', ctl.some(r => /: Enter/.test(r)) && ctl.includes('Move up: ↑'), JSON.stringify(ctl.slice(0, 14)));
  await P.key('Backspace'); for (let i = 0; i < 5; i++) await P.key('ArrowDown'); await P.key('Enter'); await P.step(10); const gone = await P.run(() => [T.who(), !!T.Y.PTY.half, T.X.game.input.map.skills.join()]);
  check('LEAVE THE PARTY: one player, one hero, the whole keyboard his', gone[0].players === 'P1:own' && gone[0].heroes === 'wanderer' && !gone[1] && /KeyK/.test(gone[2]) && gone[0].open === '', JSON.stringify(gone)); await P.shot('guest-left');
  const back = await hold('ArrowLeft'); check('the arrows move player 1 again', back === '1', back); clean(P, 'the halves'); await P.close();
  await halvesPlay(false);
}
/** two players at one keyboard, from the title to the end of depth 1 by its halves' keys alone (split: as padsPlay's) */
async function halvesPlay(split) {
  const how = split ? ', split screen' : ''; console.log('halves: two players at one keyboard, from the title to the end of depth 1' + how);
  const P = await open('', { seed: 5 }), lob = await P.lobby(); await P.key('Digit2', 'Enter', ...(split ? ['KeyW', 'Space', 'KeyS'] : []), 'Space'); await P.step(90); const z = await P.who(); check('the title, the lobby and START by the keys' + how, lob && z.players === 'P1:own P2:keyboard' && z.mode === 'level' && z.depth === 1 && z.views === (split ? 2 : 0), JSON.stringify([lob, z])); await home(P);
  const way = await down(P, async ([x, y]) => { const K = [x > .38 && 'KeyD', x < -.38 && 'KeyA', y > .38 && 'KeyS', y < -.38 && 'KeyW'].filter(Boolean); for (const k of K) await P.page.keyboard.down(k); await P.step(8); for (const k of K) await P.page.keyboard.up(k); }, () => P.key('KeyE'), () => P.key('KeyF')); const at = await P.who(); check('the waystone by player 1\'s E and F: depth 1', way && at.mode === 'level' && at.depth === 1, JSON.stringify([way, at]));
  await P.run(() => { T.falls = 0; T.X.BUS.on('heroDie', () => { T.falls++; }); T.H = T.ED.heroes.slice(); }); const n = await playKeys(P, PARTY_SECS * 60, 'T.ED.depth !== 1 || T.X.UI.isOpen("death")'); await P.step(60);
  const end = await P.run(() => ({ depth: T.ED.depth, panel: T.X.UI.isOpen('death'), falls: T.falls, kills: T.H.map(h => h.kills), bots: T.H.filter(h => h.bot).length, both: T.ED.heroes.length === 2, views: T.X.game.viewports.length }));
  check(`two halves play depth 1 to its end${how} (${Math.round(n / 60)} s of play, ${end.kills.join(' and ')} kills, ${end.falls} falls)`, end.depth === 2 && !end.panel && end.both && end.bots === 0 && end.kills.every(k => k > 0) && end.views === (split ? 2 : 0), JSON.stringify(end)); await P.shot((split ? '../ed-split/' : '') + 'halves-depth-2'); clean(P, 'two halves' + how); await P.close();
}

/* ---------- 4. who comes and goes ---------- */
async function coming() {
  console.log('coming: joining in play, a save of his own, a pad lost, leaving');
  let P = await open(''); const ctx = P.ctx;
  // player 1's save: level 20, depth 12; a friend's Codex from before: level 5, an item in his bag, points kept, his places
  const was = await P.run(() => { const X = T.X, a = X.newHero('wanderer'); a.level = 20; a.maxDepth = 12; a.gold = 500; T.Y.saveHero(a, 'ed:save'); const b = X.newHero('codex'); b.level = 5; b.pts = { skill: 3, passive: 2 }; b.slots[3] = b.slots[1]; b.slots[1] = null; b.bag.push(X.makeItem({ slot: 'ring', ilvl: 3, rarity: 2, R: X.RNG('t') })); T.Y.saveHero(b, 'ed:save:codex:p2'); return { p1: localStorage['my3d2dge:ed:save'], slots: b.slots.join(), worn: b.gear.weapon.uid }; });
  await P.lobby(); await P.run(() => { T.pad(0); __step(2); T.tap(0, 9); __step(10); }); await P.shot('lobby-saves'); await P.run(() => { T.tap(0, 0); }); const same = await P.run(() => localStorage['my3d2dge:ed:save']); check('the lobby changes no save of player 1\'s', same === was.p1);
  await P.key('Enter'); const h = await P.run(() => { __step(90); const q = T.ED.heroes[1]; return { who: T.who(), key: q.saveKey, level: q.level, ilvl: ['weapon', 'helm', 'chest', 'gloves', 'boots', 'cloak', 'legs'].map(s => q.gear[s] ? q.gear[s].ilvl : 0), pts: q.pts, slots: q.slots.join(), bag: q.bag.map(i => i.uid), rings: q.bag.filter(i => i.slot === 'ring').length, gold: q.gold, dup: new Set(T.ED.heroes.flatMap(h => Object.values(h.gear).concat(h.bag)).filter(Boolean).map(i => i.uid)).size === T.ED.heroes.flatMap(h => Object.values(h.gear).concat(h.bag)).filter(Boolean).length }; });
  check('a friend far behind is raised to two levels under player 1, with gear for his depth', h.level === 18 && h.ilvl.every(i => i >= 10) && h.key === 'ed:save:codex:p2', JSON.stringify(h));
  check('what he wore goes to his bag, his ring, his points and his skills\' places stay', h.bag.includes(was.worn) && h.rings === 1 && h.pts.skill === 3 && h.pts.passive === 2 && was.slots.split(',').every((id, i) => !id || h.slots.split(',')[i] === id) && h.dup, JSON.stringify([h, was.slots]));
  const sv = await P.run(() => { T.ED.heroes[1].gold = 77; T.ED.hero.gold = 501; T.X.saveGame(); const g = k => JSON.parse(localStorage['my3d2dge:' + k]); return [g('ed:save').gold, g('ed:save').character, g('ed:save:codex:p2').gold, g('ed:save:codex:p2').character, 'my3d2dge:ed:save:codex' in localStorage]; });
  check('each hero under his own key', JSON.stringify(sv) === '[501,"wanderer",77,"codex",false]', JSON.stringify(sv));
  // in a depth: a pad drops in, fought beside at once; its Options again is no way out
  await P.run(() => { T.X.descend(2); __step(240); T.calm(); const [x, y] = T.open(); T.put(0, x, y); T.put(1, x + 20, y); __step(4); });
  const ask = await P.run(() => { T.pad(1); __step(2); T.tap(1, 9); __step(6); const a = T.who(); T.tap(1, 9); __step(4); const z0 = T.ED.t; __step(30); return [a, T.who(), T.ED.t - z0]; }); await P.shot('pick');
  check('Options in play: P3 is asked for his hero, the world waits, Options again closes nothing', /P3:gamepad1/.test(ask[0].players) && ask[0].open === 'join-pick' && ask[1].open === 'join-pick' && ask[0].heroes === 'wanderer codex' && ask[2] === 0, JSON.stringify(ask));
  await P.key('Escape'); const esc = await P.who(); const inn = await P.run(() => { T.tap(1, 0); __step(4); const q = T.ED.heroes[2], a = [T.who(), q && q.act && q.act.name, q && q.z > 20, q && Math.hypot(q.x - T.ED.hero.x, q.y - T.ED.hero.y) < 60, q && q.saveKey, q && q.level]; return a; }); await P.shot('drop-in');
  check('player 1\'s Esc does not send him away; ✕ and he drops in beside them with a save of his own', esc.open === 'join-pick' && inn[0].heroes === 'wanderer codex dan' && inn[0].open === '' && !!inn[1] && inn[2] && inn[3] && inn[4] === 'ed:save:dan:p3' && inn[5] === 18, JSON.stringify([esc, inn]));
  const two = await P.run(() => { __step(120); T.X.UI.open('inventory'); __step(2); T.pad(2); __step(2); T.tap(2, 9); __step(10); const a = T.who(); T.X.UI.closeAll(); __step(4); const b = T.who(); T.tap(2, 1); __step(6); return [a, b, T.who()]; });
  check('one who joins while a panel is open is asked once it closes; ○ and he is gone', two[0].open === 'inventory' && two[1].open === 'join-pick' && /P4/.test(two[1].players) && !/P4/.test(two[2].players) && two[2].open === '' && two[2].heroes === 'wanderer codex dan', JSON.stringify(two));
  const moved = await P.run(() => { T.tap(2, 9); __step(6); const a = T.who(); T.X.descend(3); __step(60, () => T.ED.depth === 3 ? false : undefined); __step(10); const b = T.who(); T.tap(2, 0); __step(160); return [a, b, T.who()]; });
  check('the depth ends while he is asked: asked again in the next, and in', moved[0].open === 'join-pick' && moved[1].depth === 3 && moved[1].open === 'join-pick' && moved[2].heroes.split(' ').length === 4, JSON.stringify(moved)); await P.shot('four');
  const full = await P.run(() => { T.pad(3); __step(2); T.tap(3, 9); __step(4); T.pad(3, null); __step(2); return T.who(); }); check('four play: a fifth pad seats nobody', full.players.split(' ').length === 4, JSON.stringify(full));
  // P3 leaves: P4 is P3 now, in his colour, his save his own; who joins next takes the save that is free
  const left = await P.run(() => { T.calm(); __step(4); const D = T.ED.heroes[3], k = D.saveKey; T.tap(1, 9); const a = T.who(); for (let i = 0; i < 5; i++) T.tap(1, 13); T.tap(1, 0); __step(6); return [a, T.who(), T.ED.heroes[2] === D, T.Y.seatName(D), D.saveKey === k, k, 'my3d2dge:ed:save:dan:p3' in localStorage]; });
  check('P3 leaves by his own pause: the fourth is P3 now and keeps his save', left[0].owner === 'P3' && left[1].players === 'P1:own P2:gamepad0 P3:gamepad2' && left[2] && left[3] === 'P3' && left[4] && left[6], JSON.stringify(left));
  const again = await P.run(() => { T.tap(1, 9); __step(6); const q = T.Y.JOIN.asked, S = T.Y.JOIN.picks.get(q), want = T.ED.heroes[2].character; for (let i = 0; i < 4 && S.id !== want; i++) T.tap(1, 15); const seen = T.Y.seat(want, q); T.tap(1, 0); __step(120); return [...T.ED.heroes.map(h => h.saveKey), T.X.characterSaveKey(want, seen)]; });
  check('two of one character never share a save, and his card showed the one he got', new Set(again.slice(0, 4)).size === 4 && again.length === 5 && again[3] === again[4], JSON.stringify(again));
  // a pad lost: his pause, worked by player 1; back; another picked up
  const lost = await P.run(() => { T.calm(); __step(4); T.pad(0, null); __step(4); return T.who(); }); await P.shot('pad-lost'); await P.key('Escape'); const shut = await P.who(); const idle = await P.run(() => { const p = T.at(); __step(60); return [T.who().open, T.moved(p, T.at())[1]]; });
  check('a pad lost opens its player\'s pause; player 1 may close it, and the hero stands idle', lost.open === 'pause' && lost.owner === 'P2' && shut.open === '' && idle[0] === '' && !idle[1], JSON.stringify([lost, shut, idle]));
  const wait = await P.run(() => { T.tap(2, 9); for (let i = 0; i < 5; i++) T.tap(2, 13); T.tap(2, 0); __step(6); T.X.UI.open('inventory'); __step(2); T.pad(6); __step(2); T.pad(0); __step(4); T.tap(6, 9); T.pad(0, null); __step(4); const a = T.who(); T.X.UI.closeAll(); __step(4); const b = T.who(); T.X.UI.closeAll(); __step(4); const c = T.who(); T.tap(6, 1); __step(4); T.pad(6, null); __step(2); return [a, b, c, T.who()]; });
  check('one waiting to choose keeps his pad when another\'s goes: first that pause, then his choice', /P4:gamepad6/.test(wait[0].players) && wait[1].open === 'pause' && wait[1].owner === 'P2' && wait[2].open === 'join-pick' && /P2:gamepad0/.test(wait[2].players) && !/gamepad6/.test(wait[3].players), JSON.stringify(wait));
  const bk = await P.run(() => { T.pad(0); __step(4); const p = T.at(); T.pad(0, [], [1, 0]); __step(20); T.pad(0); __step(4); return [T.moved(p, T.at()), T.who().players]; }); check('back, it drives him again', bk[0][1] && /P2:gamepad0/.test(bk[1]), JSON.stringify(bk));
  const other = await P.run(() => { const n = T.who().players; T.pad(0, null); __step(4); const a = T.who(); T.pad(5); __step(2); T.tap(5, 9); __step(4); const b = T.who(); const p = T.at(); T.pad(5, [], [1, 0]); __step(20); T.pad(5); __step(4); return [n, a, b, T.moved(p, T.at())[1]]; });
  check('Options on another pad while his is gone: it is his, and nobody new joins', other[1].owner === 'P2' && /P2:gamepad5/.test(other[2].players) && other[2].players.split(' ').length === other[0].split(' ').length && other[3], JSON.stringify(other));
  // he falls, player 1 raises him, and he leaves in the middle of it; a panel of his open as he goes
  await P.run(() => { T.calm(); const [x, y] = T.open(); T.put(0, x, y); T.put(1, x + 10, y); T.Y.kill(1); __step(60); }); await P.page.keyboard.down('KeyE'); const mid = await P.run(() => { __step(30); const a = T.ED.hero.act && T.ED.hero.act.name; T.tap(5, 9); const o = T.who(); for (let i = 0; i < 5; i++) T.tap(5, 13); T.tap(5, 0); __step(6); return [a, o.owner, T.ED.hero.act && T.ED.hero.act.name, T.who()]; }); await P.page.keyboard.up('KeyE');
  check('he leaves as player 1 raises him: the raise ends, his panel with him', mid[0] === 'PTY_raise' && mid[1] === 'P2' && mid[2] !== 'PTY_raise' && mid[3].open === '' && !/gamepad5/.test(mid[3].players), JSON.stringify(mid));
  // the town: a guest's shop and bag; then QUIT and the title, everyone's hero saved
  const shop = await P.run(() => { T.X.goTown({ arrive: 'waystone' }); __step(200); const n = T.ED.L.npcs.find(q => q.S.service === 'smith'), q = T.ED.heroes[1], i = T.ED.heroes[1].input.pad; T.ED.heroes.forEach(h => { h.act = null; }); T.put(1, n.x + 4, n.y + 14); q.gold = 777; __step(4); const s = T.Y.says(q); T.tap(i, 10); __step(10); return [s, T.who()]; }); await P.shot('guest-shop');
  check('a guest\'s shop by his own pad, his name on it', /^\[L3\] .*Craft/.test(shop[0]) && shop[1].open === 'smith' && shop[1].owner === 'P2', JSON.stringify(shop));
  const q = await P.run(() => { const keys = T.ED.heroes.slice(1).map(h => h.saveKey); T.X.UI.closeAll(); __step(2); T.ED.heroes[1].gold = 4242; return keys; }); await P.key('Escape'); const n = await P.run(() => T.X.UI.hot.map(h => h.label).filter(Boolean).filter(l => l !== 'x').findIndex(l => /QUIT/.test(l))); for (let i = 0; i < n; i++) await P.key('ArrowDown'); await P.key('Enter'); await P.step(120);
  const ttl = await P.run(k => [T.who(), JSON.parse(localStorage['my3d2dge:' + k]).gold, T.X.game.input.pad, T.X.game.input.map.skills.join()], q[0]); check('player 1 quits: the title, one player, the guests\' heroes saved, the door shut', ttl[0].mode === 'title' && ttl[0].players === 'P1:own' && ttl[0].heroes === 'wanderer' && ttl[0].door === null && ttl[1] === 4242 && ttl[2] === 'any', JSON.stringify([n, ttl]));
  const opt = await P.run(() => { T.tap(1, 9); __step(6); return T.who(); }); check('Options on the title seats nobody', opt.players === 'P1:own' && opt.mode === 'title', JSON.stringify(opt)); clean(P, 'coming and going');
  // a reload: the title, and the lobby knows them
  await P.page.close(); P = await open('', { ctx }); await P.lobby(); const re = await P.run(() => { T.pad(0); __step(2); T.tap(0, 9); __step(6); const w = T.who(); T.pad(0, null); __step(4); return [w, [T.X.loadHeroOrNew('wanderer').level], T.who()]; });
  check('reloaded, the lobby seats him again; his pad gone, so is he', /P2:gamepad0/.test(re[0].players) && re[1][0] === 20 && re[2].players === 'P1:own' && re[2].open === 'join', JSON.stringify(re));
  // the rows of choices: MODE and VIEW, turned by player 1's keys
  const rows = () => P.run(() => T.X.UI.hot.map(h => h.label).filter(l => l && l !== 'x').slice(-4).join(' | ')), r0 = await rows(); await P.key('ArrowUp', 'Enter'); const r1 = await rows(); await P.key('ArrowUp', 'Enter'); const r2 = await rows(); await P.shot('lobby-choice'); const ch = await P.run(() => { const C = T.Y.JOIN.chosen, c = C.mode + ' ' + C.view; C.mode = 'coop'; C.view = 'same'; __step(2); return c; });
  check('MODE and VIEW are rows, and Enter turns each', r0 === 'MODE: CO-OP | VIEW: ONE SCREEN | START | BACK' && r1 === 'MODE: CO-OP | VIEW: SPLIT SCREEN | START | BACK' && r2 === 'MODE: VERSUS | VIEW: SPLIT SCREEN | START | BACK' && ch === 'versus split', JSON.stringify([r0, r1, r2, ch]));
  await P.key('Escape'); const es = await P.who(); check('Esc leaves the lobby, the door shut', es.open === '' && es.door === null && es.mode === 'title', JSON.stringify(es)); clean(P, 'a reload'); await P.close();

  // player 1 on a pad beside another: his pad lost, the other may close his pause
  P = await open('depth-2'); await P.run(() => { T.X.game.go('title'); __step(60); T.pad(0); __step(2); }); await P.lobby(true); await P.run(() => { T.pad(1); __step(2); T.tap(1, 9, 0); T.tap(0, 0); __step(200); });
  const mine = await P.run(() => { T.pad(0, null); __step(4); const a = T.who(), p = T.at(); T.pad(1, [], [1, 0]); __step(10); T.pad(1); const still = !T.moved(p, T.at())[1]; T.tap(1, 0); __step(4); const b = T.who(); T.pad(0); __step(4); const p2 = T.at(); T.pad(0, [], [1, 0]); __step(20); T.pad(0); return [a, b, T.moved(p2, T.at()), still]; });
  check('player 1\'s pad lost opens his pause; P2\'s ✕ resumes; back, it is player 1\'s', mine[0].open === 'pause' && mine[0].owner === null && mine[1].open === '' && mine[2][0] && !mine[2][1] && mine[3], JSON.stringify(mine));
  const opts = await P.run(() => { T.tap(0, 9); const a = T.who(); T.tap(0, 9); return [a, T.who().open]; }); check('player 1\'s Options is his pause, as ever', opts[0].open === 'pause' && opts[0].owner === null && opts[1] === '' && opts[0].players === 'P1:own P2:gamepad1', JSON.stringify(opts)); clean(P, 'two pads, one lost'); await P.close();

  // a browser that keeps nothing: the heroes last for the visit
  P = await open('', { before: () => { for (const k of ['getItem', 'setItem', 'removeItem']) Storage.prototype[k] = () => { throw new Error('refused'); }; } }); await P.lobby(); await P.run(() => { T.pad(0); __step(2); T.tap(0, 9, 0); }); await P.key('Enter'); await home(P);
  const no = await P.run(() => { T.ED.heroes[1].gold = 99; T.tap(0, 9); for (let i = 0; i < 4; i++) T.tap(0, 13); T.tap(0, 0); __step(6); const a = T.who(); T.tap(0, 9); __step(6); T.tap(0, 0); __step(60); return [a, T.who(), T.ED.heroes[1] && T.ED.heroes[1].gold]; });
  check('storage refused: he leaves and comes back as he was', no[0].heroes === 'wanderer' && no[1].heroes === 'wanderer codex' && no[2] === 99, JSON.stringify(no));
  const bot = await P.run(() => { T.Y.add({ character: 'wanderer' }); const a = T.who().heroes; T.pad(1); __step(2); T.tap(1, 9); __step(6); T.tap(1, 0); __step(6); return [a, T.who(), T.ED.heroes.filter(h => h.bot).length]; });
  check('a companion gives his place to a player', bot[0] === 'wanderer codex wanderer' && bot[1].heroes === 'wanderer codex dan' && /P3:gamepad1/.test(bot[1].players) && bot[2] === 0, JSON.stringify(bot)); clean(P, 'no storage'); await P.close();
}

/* ---------- 5. versus ---------- */
const VS_SECS = 260;   // (game seconds a round may take: its clock's 180, its 3-2-1 and the waits of two pauses)
const SHORT = 40;      // (the clock of every round after the first: what differs between them is who plays and how it looks, not how long it lasts)
const brief = P => P.run(s => { T.X.tuneSet('vsTime', s); return T.X.TUNE.vsTime; }, SHORT);
/** a round as it stands: who plays, the tallies, whether it is over and who won */
const round = P => P.run(() => { const R = T.Y.PTY.vs, H = T.ED.heroes; return R && { mode: T.ED.mode, ready: R.ready, t: +R.t.toFixed(1), tally: H.map(h => [h.character, h.vs.lives, h.vs.ko, h.vs.falls]), over: R.over && R.over.why, won: R.over && R.over.won && H.indexOf(R.over.won), bots: H.filter(h => h.bot).length, level: H.map(h => h.level), open: T.X.UI.stack.map(s => s.id).join(' ') }; });
const saves = P => P.run(() => JSON.stringify(Object.keys(localStorage).filter(k => /ed:save/.test(k)).sort().map(k => [k, localStorage[k]])));
/** does the round r stand as one that was played to its end should (short: one of SHORT seconds, which may end with nobody down) */
const played = (r, short) => r && !!r.over && r.bots === 0 && (short || r.tally.reduce((a, q) => a + q[2], 0) > 0) && r.tally.every(q => q[1] + q[3] === 3 && q[1] >= 0) && (r.over === 'time' || r.tally.filter(q => q[1] > 0).length < 2);
async function versus() {
  console.log('versus: two pads, from the title through a round to its end, and again');
  let P = await open('', { seed: 9 }); await P.run(() => { const a = T.X.newHero('wanderer'); a.level = 9; a.gold = 321; T.Y.saveHero(a, 'ed:save'); T.pad(0); __step(4); }); const kept = await saves(P);
  const lob = await P.lobby(true); await P.run(() => { T.pad(1); __step(2); T.tap(1, 9, 0); T.tap(0, 12, 12, 0); }); const m = await P.run(() => [T.Y.JOIN.chosen.mode, T.X.UI.hot.map(h => h.label).filter(l => l && l !== 'x').slice(-4).join(' | ')]); await P.shot('versus-lobby');
  check('player 1\'s d-pad and ✕ turn the lobby\'s MODE to versus', lob && m[0] === 'versus' && m[1] === 'MODE: VERSUS | VIEW: ONE SCREEN | START | BACK', JSON.stringify([lob, m]));
  await P.run(() => { T.tap(0, 13, 13, 0); __step(90, () => T.ED.mode === 'proving' ? false : undefined); __step(80); }); const z = await P.who(), r0 = await round(P);
  check('START: the Proving Grounds, two trial heroes of one level, three lives each', z.mode === 'proving' && z.heroes === 'wanderer codex' && z.players === 'P1:own P2:gamepad1' && r0.level.join() === '20,20' && r0.ready > 0 && r0.tally.every(q => q[1] === 3), JSON.stringify([z, r0]));
  const still = await P.run(() => { const p = T.at(); T.pad(0, [2], [1, 0]); T.pad(1, [2], [-1, 0]); __step(40); const a = T.moved(p, T.at()), n = T.ED.heroes.map(h => h.act && h.act.name); __step(300, () => T.Y.PTY.vs.ready > 0 ? undefined : false); __step(20); const b = T.moved(p, T.at()); T.pad(0); T.pad(1); return [a, n, b]; });
  check('nobody stirs before GO, both do after it', !still[0][0] && !still[0][1] && still[1].every(n => n === 'VS_ready') && still[2][0] && still[2][1], JSON.stringify(still));
  const blow = await P.run(() => { const c = T.ED.L.runes[0], [A, B] = T.ED.heroes; T.calm(); T.X.PROVE.next = 8; T.put(0, c.x - 12, c.y); T.put(1, c.x + 12, c.y); B.inv = 0; B.st = {}; B.stats.dodge = 0; __step(2); const v = T.X.game.view.p(1, 0, 0), l = Math.hypot(v[0], v[1]), hp = B.hp; let n = 0, most = 0, own = 0; const f = e => { if (e.tgt === B) { n++; most = Math.max(most, e.dmg / B.maxHp); } else if (e.tgt === A) own++; }; T.X.BUS.on('hurt', f); T.pad(0, [2], [0, 0, v[0] / l, v[1] / l]); __step(24); T.pad(0); __step(10); T.X.BUS.off('hurt', f); return [n, most, (hp - B.hp) / B.maxHp, own]; });
  check('□ is a blow on the rival, a quarter of his life at most', blow[0] > 0 && blow[1] > 0 && blow[1] <= .25 && blow[3] === 0, JSON.stringify(blow));
  const play = () => P.run(secs => Math.round(T.play({ 0: 0, 1: 1 }, secs * 60, () => !!T.Y.PTY.vs.over) / 60), VS_SECS);
  const s1 = await play(), r1 = await round(P); check(`two pads play a round to its end (${s1} s, ${r1.over}; knock-outs ${r1.tally.map(q => q[2]).join(' and ')}, falls ${r1.tally.map(q => q[3]).join(' and ')})`, played(r1), JSON.stringify(r1));
  await P.run(() => { T.pad(0); T.pad(1); __step(180); }); const r2 = await round(P); await P.shot('versus-pads-result'); check('the result opens over the world, which waits', r2.open === 'versus' && r2.t === r1.t, JSON.stringify(r2));
  await P.run(() => { T.tap(1, 0); __step(60); T.H = T.ED.heroes.slice(); T.tap(0, 0); __step(90, () => T.ED.heroes[0] !== T.H[0] ? false : undefined); __step(60); }); const r3 = await round(P); check('player 1\'s ✕ is the rematch: new heroes, three lives, the clock anew', r3.open === '' && r3.ready > 0 && !r3.over && r3.tally.every(q => q[1] === 3 && !q[2]) && r3.level.join() === '20,20', JSON.stringify(r3));
  await P.run(() => { __step(300, () => T.Y.PTY.vs.ready > 0 ? undefined : false); T.minds.clear(); }); await brief(P); const s4 = await play(), r4 = await round(P); check(`and again to its end (${s4} s, ${r4.over}; knock-outs ${r4.tally.map(q => q[2]).join(' and ')}, falls ${r4.tally.map(q => q[3]).join(' and ')})`, played(r4, true), JSON.stringify(r4));
  await P.run(() => { T.pad(0); T.pad(1); __step(180); T.tap(0, 15, 0); __step(120); }); const home = await P.run(() => [T.who(), T.ED.titleHero.level, T.ED.titleHero.gold, T.Y.PTY.vs, T.Y.PTY.mode]); check('BACK TO THE TITLE: one player, his own hero, no save touched', home[0].mode === 'title' && home[0].players === 'P1:own' && home[0].heroes === '' && home[0].door === null && home[1] === 9 && home[2] === 321 && home[3] === null && home[4] === null && await saves(P) === kept, JSON.stringify(home));
  const co = await P.run(() => { T.tap(0, 0); __step(4); return T.X.UI.isOpen('join') && T.Y.JOIN.chosen.mode === 'versus'; }); await P.run(() => { T.pad(1); __step(2); T.tap(1, 9, 0); T.tap(0, 12, 12, 0, 13, 13, 0); __step(120); }); const t = await P.run(() => [T.who(), T.Y.PTY.mode, T.ED.hero.level]); check('PLAY TOGETHER again: the lobby remembers versus, and back in co-op the party is in Emberhold with its own heroes', co && t[0].mode === 'town' && t[0].heroes === 'wanderer codex' && t[1] === 'coop' && t[2] === 9, JSON.stringify([co, t])); clean(P, 'two pads'); await P.close();

  console.log('versus: the keyboard\'s two halves, through a round and again');
  P = await open('', { seed: 12 }); await P.lobby(); await P.key('Digit2', 'Enter', 'KeyW', 'KeyW', 'KeyF'); const hm = await P.run(() => T.Y.JOIN.chosen.mode); await P.key('KeyS', 'KeyS', 'Space'); await P.run(() => { __step(120, () => T.ED.mode === 'proving' ? false : undefined); __step(300, () => T.Y.PTY.vs.ready > 0 ? undefined : false); }); const h0 = await P.who(); check('the lobby\'s MODE and START by the left half\'s W, F, S and Space', hm === 'versus' && h0.mode === 'proving' && h0.players === 'P1:own P2:keyboard' && h0.heroes === 'wanderer codex', JSON.stringify([hm, h0]));
  await brief(P);
  for (const again of [false, true]) {
    const n = await playKeys(P, VS_SECS * 60, '!!T.Y.PTY.vs.over'), e = await round(P); check(`two halves play ${again ? 'it again' : 'a round'} to its end (${Math.round(n / 60)} s, ${e.over}; knock-outs ${e.tally.map(q => q[2]).join(' and ')}, falls ${e.tally.map(q => q[3]).join(' and ')})`, played(e, true), JSON.stringify(e)); await P.step(180); if (!again) await P.shot('versus-halves-result');
    if (!again) { await P.key('Space'); await P.run(() => { __step(120, () => !T.Y.PTY.vs.over ? false : undefined); __step(400, () => T.Y.PTY.vs.ready > 0 ? undefined : false); T.minds.clear(); }); } else { await P.key('KeyD', 'Space'); await P.step(120); }
  }
  const hz = await P.who(); check('D and Space: home', hz.mode === 'title' && hz.players === 'P1:own' && hz.heroes === '', JSON.stringify(hz)); clean(P, 'two halves'); await P.close();

  console.log('versus: who comes, goes and waits');
  P = await open('', { width: 1600, height: 900, seed: 3 }); await P.lobby(); await P.run(() => { T.pad(0); __step(2); T.tap(0, 9, 0); T.pad(1); __step(2); T.tap(1, 9, 0); }); await P.key('ArrowUp', 'ArrowUp', 'Enter', 'ArrowDown', 'ArrowDown', 'Enter'); await P.run(() => { __step(120, () => T.ED.mode === 'proving' ? false : undefined); __step(400, () => T.Y.PTY.vs.ready > 0 ? undefined : false); }); const w0 = await P.who(); check('the keyboard and two pads', w0.mode === 'proving' && w0.heroes === 'wanderer codex dan', JSON.stringify(w0));
  const tk = await P.run(() => { T.X.PROVE.next = 1e9; __step(220, () => T.Y.JOIN.told.size ? false : undefined); __step(30); return [T.Y.JOIN.told.size, T.Y.JOIN.tell.length]; }); await P.shot('versus-keys-told'); check('two with the same buttons are told them once, together', tk[0] === 1 && tk[1] === 0, JSON.stringify(tk));
  const px = await P.run(() => { T.X.PROVE.next = 1e9; T.calm(); const t0 = T.Y.PTY.vs.t; T.tap(1, 9); const a = T.who(); __step(60); const b = T.Y.PTY.vs.t; T.tap(1, 1); __step(20); return [a, b - t0, T.Y.PTY.vs.t - b, T.who().open]; }); check('a player\'s pause is his, and the round waits', px[0].open === 'pause' && px[0].owner === 'P3' && px[1] < .2 && px[2] > .2 && px[3] === '', JSON.stringify(px));
  await P.page.keyboard.down('KeyT'); await P.step(10); await P.page.keyboard.up('KeyT'); await P.step(90); const pt = await P.who(); check('T, the way home, goes nowhere', pt.mode === 'proving', JSON.stringify(pt));
  const nw = await P.run(() => { T.pad(2); __step(2); T.tap(2, 9); __step(10); return T.who(); }); check('Options on a new pad seats nobody in a round', nw.players === 'P1:own P2:gamepad0 P3:gamepad1' && nw.open === '', JSON.stringify(nw));
  const lo = await P.run(() => { T.pad(0, null); __step(6); const a = T.who(); T.tap(2, 9); __step(8); const b = T.who(), p = T.at(); T.X.UI.closeAll(); T.calm(); __step(4); T.pad(2, [], [1, 0]); __step(20); T.pad(2); return [a, b, T.moved(p, T.at())[1]]; }); check('a pad lost opens its player\'s pause; Options on another is his', lo[0].open === 'pause' && lo[0].owner === 'P2' && /P2:gamepad2/.test(lo[1].players) && lo[1].players.split(' ').length === 3 && lo[2], JSON.stringify(lo));
  const lv = await P.run(() => { const go = i => { T.tap(i, 9); const n = T.X.UI.hot.map(h => h.label).filter(Boolean).filter(l => l !== 'x').findIndex(l => /LEAVE/.test(l)); for (let k = 0; k < n; k++) T.tap(i, 13); T.tap(i, 0); __step(8); }; go(2); const a = [T.who(), !!T.Y.PTY.vs.over, T.Y.PTY.vs.seats.length]; go(1); return [...a, T.who(), T.Y.PTY.vs.over && T.Y.PTY.vs.over.won === T.ED.hero]; }); await P.step(180); await P.shot('versus-left'); const la = await P.run(() => [T.who().open, T.X.UI.hot.map(h => h.label).filter(l => l && l !== 'x').slice(-2)]);
  check('one leaves and the round goes on; the last who stays has won', lv[0].heroes === 'wanderer dan' && !lv[1] && lv[2] === 2 && lv[3].heroes === 'wanderer' && lv[4] && la[0] === 'versus', JSON.stringify([lv, la])); await P.key('Enter'); await P.step(60); const nr = await P.who(); await P.key('ArrowRight', 'Enter'); await P.step(120); const nt = await P.who(); check('alone there is no rematch, only home', nr.open === 'versus' && nt.mode === 'title' && nt.heroes === '', JSON.stringify([nr, nt])); clean(P, 'who comes and goes'); await P.close();

  await vsLooks(false);
}
/** versus split, by two pads: MODE and VIEW turned in the lobby, a round to its end, its result once over both views, a rematch split
 *  as it was, home on one screen */
async function versusSplit() {
  console.log('versus: two pads, split screen, from the title through a round to its end');
  const P = await open('', { width: 1600, height: 900, seed: 9 }); await P.run(() => { T.pad(0); __step(4); }); const lob = await P.lobby(true);
  await P.run(() => { T.pad(1); __step(2); T.tap(1, 9, 0); T.tap(0, 12, 0, 12, 0); }); const m = await P.run(() => T.X.UI.hot.map(h => h.label).filter(l => l && l !== 'x').slice(-4).join(' | '));
  await P.run(() => { T.tap(0, 13, 13, 0); __step(90, () => T.ED.mode === 'proving' ? false : undefined); __step(60); }); const z = await P.who(), r0 = await round(P), m0 = await P.run(() => T.middle());
  check('MODE: VERSUS and VIEW: SPLIT SCREEN by player 1\'s pad: the Proving Grounds, a view each, his hero in its middle before GO', lob && m === 'MODE: VERSUS | VIEW: SPLIT SCREEN | START | BACK' && z.mode === 'proving' && z.views === 2 && z.players === 'P1:own P2:gamepad1' && r0.ready > 0 && m0.length === 2 && m0.every(Boolean), JSON.stringify([lob, m, z, r0, m0]));
  const far = await P.run(() => { __step(300, () => T.Y.PTY.vs.ready > 0 ? undefined : false); T.calm(); T.X.PROVE.next = 1e9; const L = T.ED.L, p = T.ED.heroes.map(h => [h.x, h.y]); T.put(0, 5 * 16, L.h * 8); T.put(1, (L.w - 5) * 16, L.h * 8); __step(200); const a = T.middle(), d = Math.hypot(T.ED.heroes[0].x - T.ED.heroes[1].x, T.ED.heroes[0].y - T.ED.heroes[1].y); p.forEach((q, k) => T.put(k, ...q)); T.X.PROVE.next = 2; __step(60); return [a, d]; });
  check('the rivals go their own ways: no leash, each still in his view', far[0].length === 2 && far[0].every(Boolean) && far[1] > 300, JSON.stringify(far));
  await brief(P); const s1 = await P.run(secs => Math.round(T.play({ 0: 0, 1: 1 }, secs * 60, () => !!T.Y.PTY.vs.over) / 60), VS_SECS), r1 = await round(P), v1 = (await P.who()).views; check(`two pads play a round to its end, split screen (${s1} s, ${r1.over}; knock-outs ${r1.tally.map(q => q[2]).join(' and ')}, falls ${r1.tally.map(q => q[3]).join(' and ')})`, played(r1, true) && v1 === 2, JSON.stringify([r1, v1]));
  await P.run(() => { T.pad(0); T.pad(1); __step(180); }); const r2 = await round(P), once = await P.run(() => T.X.UI.hot.filter(h => h.label === 'REMATCH').length); await P.shot('../ed-split/versus-pads-result'); check('the result opens once, over both views', r2.open === 'versus' && once === 1, JSON.stringify([r2, once]));
  await P.run(() => { T.H = T.ED.heroes.slice(); T.tap(0, 0); __step(90, () => T.ED.heroes[0] !== T.H[0] ? false : undefined); __step(60); }); const r3 = await round(P), m3 = await P.run(() => T.middle()); check('the rematch: new heroes, split as before, each in the middle of his view at once', r3.open === '' && r3.ready > 0 && !r3.over && r3.tally.every(q => q[1] === 3) && m3.length === 2 && m3.every(Boolean), JSON.stringify([r3, m3]));
  const one = await P.run(() => { __step(300, () => T.Y.PTY.vs.ready > 0 ? undefined : false); T.tap(1, 9); const n = T.X.UI.hot.map(h => h.label).filter(Boolean).filter(l => l !== 'x').findIndex(l => /LEAVE/.test(l)); for (let k = 0; k < n; k++) T.tap(1, 13); T.tap(1, 0); __step(30); return [T.who(), !!T.Y.PTY.vs.over]; }); check('P2 leaves: he who stays has won, on the whole screen', one[0].views === 0 && one[0].heroes === 'wanderer' && one[1], JSON.stringify(one));
  const home = await P.run(() => { __step(180); T.tap(0, 15, 0); __step(120); return [T.who(), T.Y.PTY.view, T.Y.PTY.vs]; }); check('home: the title, one screen', home[0].mode === 'title' && home[0].views === 0 && home[1] === 'same' && home[2] === null, JSON.stringify(home)); clean(P, 'versus, split screen'); await P.close();
}
/** what versus looks like: the lobby, the 3-2-1, GO, a fight, a knock-out, the result, for two and for four; split, for two,
 *  three and four views. (Who falls, and when, is the seed's: their life is held down, lower by the second, so that somebody does) */
async function vsLooks(split) {
  const ns = split ? [2, 3, 4] : [2, 4], pic = (P, n) => P.shot((split ? '../ed-split/' : '') + n); let P;
  for (const [name, o] of [['laptop', { width: 1280, height: 720 }], ['tv', { width: 1920, height: 1080 }], ['phone-upright', { width: 390, height: 844, phone: true }], ['phone-side', { width: 844, height: 390, phone: true }]]) {
    P = await open('', Object.assign({ seed: 5 }, o)); await P.run(split => { T.X.UI.open('join'); __step(4); for (const i of [0, 1, 2]) { T.pad(i); __step(2); T.tap(i, 9, 0); } T.Y.JOIN.chosen.mode = 'versus'; T.Y.JOIN.chosen.view = split ? 'split' : 'same'; __step(6); }, split); await pic(P, `versus-${name}-lobby`); const fits = [];
    for (const n of ns) {
      const at = await P.run(([n, split]) => { T.X.UI.closeAll(); __step(2); T.Y.PTY.view = split ? 'split' : 'same'; T.Y.versus.start(['wanderer', 'codex', 'dan', 'codex'].slice(0, n).map(id => ({ id }))); __step(120, () => T.ED.mode === 'proving' && T.Y.PTY.vs.ready < 3 ? false : undefined); for (let k = 1; k < n; k++) T.hand(k); __step(70); return T.middle(); }, [n, split]); await pic(P, `versus-${name}-${n}-ready`);
      await P.run(() => { __step(400, () => T.Y.PTY.vs.ready <= 0 ? false : undefined); __step(12); }); await pic(P, `versus-${name}-${n}-go`);
      await P.run(() => { for (const h of T.ED.heroes) { h.bot = T.Y.mind(h); h.bot.think = 1e9; } __step(60 * 7); }); await pic(P, `versus-${name}-${n}-fight`);
      const ko = await P.run(() => { let d = null; const f = e => { d = e.h; }; T.X.BUS.on('heroDie', f, 'global'); __step(60 * 40, i => { if (d) return false; if (i % 60 === 0) for (const h of T.ED.heroes) if (h.alive) h.hp = Math.min(h.hp, h.maxHp * Math.max(.02, .25 - i / 6000)); }); T.X.BUS.off('heroDie', f); __step(14); return d && d.vs.falls; }); await pic(P, `versus-${name}-${n}-ko`);
      const end = await P.run(() => { const R = T.Y.PTY.vs, g = T.X.game; for (const h of T.ED.heroes) h.vs.lives = Math.min(h.vs.lives, 1); __step(60 * 200, i => { if (R.over) return false; if (i % 60 === 0) for (const h of T.ED.heroes) if (h.alive) h.hp = Math.min(h.hp, h.maxHp * .5); }); __step(180); const D = T.X.UI.panels.versus, w = D.w(g.W, g.H), h = D.h(g.W, g.H), L = T.X.UI.hot.filter(q => ['REMATCH', 'BACK TO THE TITLE'].includes(q.label)), y0 = (g.H - h) / 2; return { open: T.who().open, W: g.W, H: g.H, w, h, L: L.length, in: L.every(q => q.x >= 0 && q.y >= y0 - 80 && q.x + q.w <= g.W && q.y + q.h <= g.H), finger: Math.min(...L.map(q => q.h)) * g.screen.S / g.screen.dpr, table: R.over && R.over.rank.length }; }); await pic(P, `versus-${name}-${n}-result`);
      fits.push((split ? at.length === n && at.every(Boolean) : !at.length) && ko === 1 && end.open === 'versus' && end.table === n && end.L === 2 && end.in && end.w <= end.W && end.h <= end.H - 8 + 8 && (!o.phone || end.finger >= 43.9) ? '' : JSON.stringify([at, ko, end]));
    }
    check(`${name}: ${split ? 'two, three and four, a view each with his hero in its middle,' : 'two and four'} fight, one falls, and the result fits${o.phone ? ', its choices a finger tall' : ''}`, fits.every(f => !f), fits.join(' ')); clean(P, name + ', versus'); await P.close();
  }
}

/* ---------- 7. touch ---------- */
async function touch() {
  console.log('touch: a phone, player 1 on the glass');
  const P = await open('', { width: 390, height: 844, phone: true }), tap = async label => { const at = await P.run(label => { __step(2); const h = T.X.UI.hot.find(h => h.label === label), sc = T.X.game.screen, rc = sc.canvas.getBoundingClientRect(); return h && [rc.left + ((h.x + h.w / 2) * sc.S + sc.OX) / sc.dpr, rc.top + ((h.y + h.h / 2) * sc.S + sc.OY) / sc.dpr]; }, label); if (!at) return false; await P.page.touchscreen.tap(...at); await P.step(6); return true; };
  await P.step(30); const on = await tap('MULTIPLAYER'), l = await P.run(() => [T.who(), T.Y.lines()]); await P.shot('lobby-phone'); check('a tap opens the lobby, which asks for controllers', on && l[0].open === 'join' && l[1].join(' | ') === 'Press Options on a controller | Each other player needs a controller', JSON.stringify(l));
  await P.key('Digit2', 'Digit2'); const k = await P.who(); check('2 on a keyboard seats nobody', k.players === 'P1:own', JSON.stringify(k));
  const a0 = await P.run(() => T.X.CHAR.selected); await tap('HERO AFTER'); const a1 = await P.run(() => T.X.CHAR.selected); await tap('HERO BEFORE'); const a2 = await P.run(() => T.X.CHAR.selected); check('a finger on his card turns his hero', a0 === 'wanderer' && a1 === 'codex' && a2 === 'wanderer', [a0, a1, a2].join());
  await P.run(() => { T.pad(0); __step(2); T.tap(0, 9, 0); __step(4); }); await P.shot('lobby-phone-2'); const s = await P.who(); await tap('START'); await P.step(120); const t = await P.who(); await P.shot('phone-town'); check('a pad seats P2, a tap on START plays', /P2:gamepad0/.test(s.players) && t.mode === 'level' && t.heroes === 'wanderer codex', JSON.stringify([s, t]));
  clean(P, 'the phone'); await P.close();
}

/* ---------- 8. sessions ---------- */
async function session() {
  console.log('session: a 52in1 round');
  const P = await open('', { query: '&hubtest=round' }), r = await P.run(() => { __step(120); T.pad(0); __step(2); T.tap(0, 9); __step(10); return [T.X.HUB.active, T.who(), T.Y.PTY.mode]; });
  check('Options on a pad seats nobody in a round', r[0] && r[1].players === 'P1:own' && r[1].open === '' && r[2] === null && r[1].door === null, JSON.stringify(r)); clean(P, 'a round'); await P.close();
  const Q = await open(''); await Q.lobby(); await Q.key('Digit2', 'Enter', 'Space'); await Q.step(120); const a = await Q.who(); await Q.run(() => { window.attract.play('molten-throne'); }); await Q.step(30); const c = [a, ...await Q.run(() => { T.pad(0); __step(2); T.tap(0, 9); __step(2); return [T.who(), !!T.Y.PTY.half]; })];
  check('a clip sends everyone home first, and seats nobody', c[0].heroes === 'wanderer codex' && c[1].players === 'P1:own' && c[1].heroes.split(' ').length === 1 && c[1].door === null && !c[2], JSON.stringify(c)); clean(Q, 'a clip'); await Q.close();
}


/* ---------- 4. the rules, with real keys ---------- */
async function rules() {
  console.log('rules: a bot party, player 1 on the keyboard');
  const raise = async hands => {
    const P = await open('depth-2', { width: 1600, height: 900, query: hands ? '' : '&moves=off' }), name = hands ? 'rules' : 'rules-off';
    const s = await P.run(() => { T.seats(2); T.X.descend(2); __step(240); T.calm(); const [x, y] = T.open(); T.put(0, x, y); T.put(1, x + 12, y); T.Y.kill(1); __step(90); return { prompt: T.X.UI.prompt, verb: T.X.UI.promptVerb, dead: T.ED.heroes[1].dead, scale: T.X.game.timeScale }; });
    check('a friend down beside him: the prompt, and the touch button\'s word', /Raise P2/.test(s.prompt || '') && s.verb === 'Raise' && s.dead && s.scale === 1, JSON.stringify(s)); await P.shot(name + '-fallen');
    await P.page.keyboard.down('KeyE'); const pull = await P.run(() => { __step(50); return T.ED.hero.act && T.ED.hero.act.name; }); await P.shot(name + '-raising'); await P.page.keyboard.up('KeyE');
    const off = await P.run(() => { __step(60); return [T.ED.hero.act, T.ED.heroes[1].dead]; });
    check('letting go after 50 frames still leaves the friend down', pull === 'PTY_raise' && !off[0] && off[1] === true, JSON.stringify([pull, off]));
    await P.page.keyboard.down('KeyE'); const up = await P.run(() => { const t0 = T.X.game.time; __step(150, () => T.ED.heroes[1].dead ? undefined : false); const f = T.ED.heroes[1]; return [f.alive, T.X.game.time - t0, f.hp / f.maxHp]; }); await P.page.keyboard.up('KeyE');
    // __step draws one more frame at the early stop. The key and the check of life restored are the same on both pages.
    const seconds = hands ? .9 : 1.5;
    check(name + ': holding E for ' + seconds + ' s raises him with half his life', up[0] && Math.abs(up[1] - seconds) < .051 && Math.abs(up[2] - .5) < .05, JSON.stringify(up)); await P.run(() => { __step(20); }); await P.shot(name + '-raised');
    return P;
  };
  const before = await raise(false); clean(before, 'the original raise'); await before.close();
  const P = await raise(true);
  const me = await P.run(() => { __step(120); T.Y.kill(0); __step(120); return [T.ED.hero.dead, T.X.UI.isOpen('death'), T.X.UI.promptShown]; });
  check('player 1 down while a friend stands: no death panel, and a line that says he can be raised', me[0] && !me[1] && me[2], JSON.stringify(me)); await P.shot('rules-player1-down');
  const way = await P.run(() => { T.Y.raise(0); __step(120); T.calm(); const e = T.ED.L.exit; e.open = true; T.put(0, e.x, e.y); T.put(1, e.x + 50, e.y + 20); __step(60); const p = T.X.UI.prompt, d = T.ED.depth; return [p, d]; }); await P.shot('rules-waystone-waits');
  const down = await P.run(() => { const e = T.ED.L.exit; T.put(1, e.x + 5, e.y); const n = __step(300, () => T.ED.depth === 3 ? false : undefined); return [T.ED.depth, n]; });
  check('the waystone waits for P2 and then takes both', /Waiting for P2/.test(way[0] || '') && way[1] === 2 && down[0] === 3, JSON.stringify([way, down]));
  // Settings, Tools: a companion, and away
  await P.run(() => { __step(200); T.Y.end(); T.X.UI.open('settings', { tab: 'tools/spawn' }); __step(2); });
  const press = t => P.run(t => { const on = T.X.UI.panels.settings.api.press(t); __step(2); return on; }, t);
  const a = [await press('Add a bot'), await P.run(() => [T.ED.heroes.length, T.ED.heroes[1] && T.ED.heroes[1].character, !!(T.ED.heroes[1] && T.ED.heroes[1].bot)])], b = [await press('Send the bots away'), await P.run(() => T.ED.heroes.length)];
  check('Tools\' button seats a bot the autopilot plays, and sends him away', a[0] && a[1][0] === 2 && a[1][1] === 'codex' && a[1][2] && b[0] && b[1] === 1, JSON.stringify([a, b]));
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

/* ---------- 6. the split screen ---------- */
/** the canvas's own pixels at points of the game's picture: [r, g, b] each */
const pixels = (P, pts) => P.page.evaluate(pts => { const c = document.getElementById('screen'), sc = __ed.game.screen, g = document.createElement('canvas'); g.width = c.width; g.height = c.height; const q = g.getContext('2d', { willReadFrequently: true }); q.drawImage(c, 0, 0); return pts.map(([x, y]) => { const d = q.getImageData(Math.round(sc.OX + (x + .5) * sc.S), Math.round(sc.OY + (y + .5) * sc.S), 1, 1).data; return [d[0], d[1], d[2]]; }); }, pts);
const SPLIT = [['1600x900', { width: 1600, height: 900 }, ['columns', 'grid', 'grid']], ['1280x720', { width: 1280, height: 720 }, ['columns', 'grid', 'grid']], ['1000x1000', { width: 1000, height: 1000 }, ['columns', 'grid', 'grid']], ['700x1100', { width: 700, height: 1100 }, ['rows', 'grid', 'grid']],
  ['2560x900', { width: 2560, height: 900 }, ['columns', 'columns', 'columns']], ['tv', { width: 1920, height: 1080 }, ['columns', 'grid', 'grid']], ['phone-side', { width: 844, height: 390, phone: true }, ['columns', 'grid', 'grid']], ['phone-upright', { width: 390, height: 844, phone: true }, ['rows', 'grid', 'grid']]];
async function split() {
  console.log('split: two, three and four views, what each draws');
  const red = c => c[0] > 90 && c[0] > c[1] * 2 && c[0] > c[2] * 2, hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), like = (a, b) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]) < 90;
  for (const [name, o, want] of SPLIT) for (const n of [2, 3, 4]) {
    const P = await open('depth-2', o);
    const r = await P.run(n => {
      T.seats(n); T.Y.split(true); T.X.descend(2); __step(240); T.calm(); const [x, y] = T.open(), g = T.X.game; for (let k = 0; k < n; k++) T.put(k, x + [0, -90, 90, 0][k], y + [0, 40, -40, 110][k]); for (let i = 0; i < 12; i++) __step(8);
      const F = T.X.UI.frame, V = T.Y.views(); return { W: g.W, H: g.H, css: g.screen.S / g.screen.dpr, n: g.viewports.length, lay: T.Y.SPL.layout, V, F: { l: F.l, r: F.r, t: F.t, b: F.b }, at: V.map((v, i) => { const h = T.ED.heroes[v.seat], q = T.Y.inView(i, h.x, h.y, 12); return [Math.round(q[0]), Math.round(q[1])]; }), plates: T.Y.plates(), gpu: g.r.gpu, rand: T.Y.SPL.rand, touch: !!document.querySelector('.ed-touch') };
    }, n);
    await P.shot(`../ed-split/views-${name}-${n}`);
    const seats = r.V.map(v => v.seat), order = [...seats].sort().join() === [...Array(n).keys()].join() && (r.touch ? seats[n - 1] === 0 : seats[0] === 0);
    check(`${name}, ${n} views: ${r.lay}, a hero each (${r.V.map(v => v.w + 'x' + v.h).join(' ')} game pixels, ${r.css} CSS pixels each)`, r.n === n && r.lay === want[n - 2] && order && !r.gpu && r.rand === null && r.css >= Math.min(2, o.phone ? 1 : 2), JSON.stringify([r.n, r.lay, seats, r.gpu, r.rand, r.css]));
    const inset = v => [v.x ? 0 : r.F.l, v.y ? 0 : r.F.t, v.x + v.w >= r.W ? r.F.r : 0, v.y + v.h >= r.H ? r.F.b : 0];
    check(`${name}, ${n} views: each hero in the middle of what his shows clear`, r.V.every((v, i) => { const [l, t, R, b] = inset(v), [x, y] = r.at[i]; return x > l + (v.w - l - R) * .2 && x < v.w - R - (v.w - l - R) * .2 && y > t + (v.h - t - b) * .2 && y < v.h - b - (v.h - t - b) * .2; }), JSON.stringify([r.at, r.V]));
    // a whole HUD's life orb, or a small view's plate, each at the foot of its own view; nothing of any view on the line between
    // two (a notice, which is everyone's, may cross it)
    const foot = r.V.map(v => { const [l, , , b] = inset(v); return v.hud ? [v.x + l + 22, v.y + v.h - b - 8] : null; }).filter(Boolean), line = [];
    for (const v of r.V) { if (v.x) for (let y = 0; y < v.h; y += 5) line.push([v.x - 1, v.y + y]); if (v.y) for (let x = 0; x < v.w; x += 5) line.push([v.x + x, v.y - 1]); }
    const spare = n === 3 && r.lay === 'grid', px = await pixels(P, [...foot, ...r.plates.map(p => [p.x, p.y + 4]), ...line]), orbs = px.slice(0, foot.length), stripes = px.slice(foot.length, foot.length + r.plates.length), gap = px.slice(foot.length + r.plates.length);
    check(`${name}, ${n} views: ${foot.length} whole HUD${foot.length === 1 ? '' : 's'} and ${r.plates.length} plates in place, no view over the line between two`, orbs.every(red) && r.plates.length === n - foot.length + (spare ? 3 : 0) && stripes.every((c, i) => like(c, hex(r.plates[i].color))) && gap.length > 0 && gap.filter(c => c[0] + c[1] + c[2] >= 60).length < gap.length * .04, JSON.stringify([orbs, stripes, r.plates, gap.filter(c => c[0] + c[1] + c[2] >= 60).length + ' of ' + gap.length]));
    if (n === 2 && !o.phone) check(`${name}: both have a whole HUD`, r.V.every(v => v.hud), JSON.stringify(r.V));
    if (spare) { const a = r.V[1], b = r.V[2], pts = []; for (let y = 4; y < b.h; y += 6) for (let x = Math.min(116, a.w >> 1); x < a.w - 2; x += 6) pts.push([a.x + x, b.y + y]); const m = (await pixels(P, pts)).filter(c => like(c, hex('#3e3458'))).length; check(`${name}: the spare corner has the map (${m} points of floor)`, m > 8); }
    clean(P, `${name}, ${n} views`); await P.close();
  }

  console.log('split: by hand, at 1600 x 900');
  let P = await open('depth-2', { width: 1600, height: 900 }); const at = (x, y) => P.run(([x, y]) => { const sc = T.X.game.screen, rc = sc.canvas.getBoundingClientRect(); return [rc.left + (x * sc.S + sc.OX) / sc.dpr, rc.top + (y * sc.S + sc.OY) / sc.dpr]; }, [x, y]);
  await P.run(() => { T.X.OPT.pixels = 0; T.seats(2); T.Y.split(true); T.X.descend(2); __step(240); T.calm(); const [x, y] = T.open(); T.put(0, x, y); T.put(1, x + 300, y + 200); T.hand(1); __step(60); });
  // the mouse is player 1's: it aims through his own view's camera, over another's too, and presses nothing there
  const aim = async (x, y) => { await P.page.mouse.move(...await at(x, y)); return P.run(() => { __step(6); const h = T.ED.hero, v = T.X.game.viewports[0], m = T.Y.mouse(), q = T.X.game.view.p(m[0], m[1], 0); return { over: [Math.round(q[0] - v.cam.x + v.x), Math.round(q[1] - v.cam.y + v.y)], aim: Math.abs(Math.atan2(Math.sin(h.aim - Math.atan2(m[1] - h.y, m[0] - h.x)), Math.cos(h.aim - Math.atan2(m[1] - h.y, m[0] - h.x)))) }; }); };
  const own = await aim(60, 90), far = await aim(430, 200); check('player 1 aims at what his mouse points to in his view, and on past its edge over P2\'s', Math.abs(own.over[0] - 60) < 4 && Math.abs(own.over[1] - 90) < 4 && own.aim < .05 && Math.abs(far.over[0] - 430) < 4 && Math.abs(far.over[1] - 200) < 4 && far.aim < .05, JSON.stringify([own, far]));
  const tips = await P.run(() => { const V = T.Y.views()[1], H = T.X.UI.hot.filter(q => q.x >= V.x); return [H.length, H.filter(q => q.click || q.drag || q.rclick).length, T.X.UI.hot.filter(q => q.x + q.w <= V.x && q.click).length, T.X.UI.hot.every(q => q.x + q.w <= V.x || q.x >= V.x)]; });
  check('over P2\'s view his mouse reads (tooltips) and presses nothing; every target ends at its own view\'s edge', tips[0] > 6 && tips[1] === 0 && tips[2] >= 6 && tips[3], JSON.stringify(tips));
  const lab = await P.run(() => { const h = T.ED.hero, g = T.ED.heroes[1], d = (x, y, n) => ({ kind: 'item', item: Object.assign(T.X.makeItem({ slot: 'helm', ilvl: 3, rarity: 2, R: T.X.RNG(n) })), x, y, z: 0, vx: 0, vy: 0, vz: 0, t: 1, rest: true, bounces: 0, noAuto: true }); T.ED.drops.push(d(h.x + 26, h.y, 'a'), d(g.x + 26, g.y, 'b')); __step(4); const D = T.ED.drops.slice(-2).map(q => q.lab); T.lab = T.X.UI.hot.filter(q => D.some(l => l && Math.abs(q.x - l[0]) < 3 && Math.abs(q.y - l[1]) < 3)).map(q => [q.x, q.y, q.w, !!q.click]); return [D, T.lab, T.X.UI.hot.filter(q => q.click && q.x < 260 && q.h < 13 && q.y > 60 && q.y < 250).map(q => [q.x, q.y, q.w, q.h])]; });
  const mine = lab[2][0]; if (mine) await P.page.mouse.move(...await at(mine[0] + mine[2] / 2, mine[1] + 4)); const hover = await P.run(() => { __step(3); return [!!T.X.UI.hotItem || T.X.UI.hot.length > 0, T.ED.hero.bag.length]; }); await P.shot('../ed-split/loot-tip'); if (mine) { await P.page.mouse.down(); await P.step(3); await P.page.mouse.up(); await P.step(3); } const got = await P.run(() => T.ED.hero.bag.length);
  check('a click on loot in his own view picks it up', !!mine && got === hover[1] + 1, JSON.stringify([lab, hover, got]));
  // shakes and flashes are the view's they happen near
  const quake = await P.run(() => { T.calm(); __step(120); const g = T.X.game, S = T.Y.SPL, h = T.ED.heroes; S.at = h[1]; g.shake(6); g.flash('#ffffff', .2, 1); const a = [S.quake[0], S.quake[1], !!S.flash[0], !!S.flash[1]]; S.at = null; __step(60); S.at = null; g.shake(6); const b = [S.quake[0], S.quake[1]]; __step(90); return [a, b, g.shaking]; });
  check('what happens by P2 shakes and lights his view alone, what is the level\'s both', quake[0][0] < .05 && quake[0][1] > 3 && !quake[0][2] && quake[0][3] && quake[1][0] > 3 && quake[1][1] > 3 && quake[2] < .05, JSON.stringify(quake));
  // once over both: a panel, its pause; the talk; each view's own map key
  const bag = await P.run(() => { T.X.UI.open('inventory'); __step(4); return T.X.UI.hot.filter(q => q.label === 'x').length; }); await P.shot('../ed-split/bag'); check('a panel is drawn once, over both views', bag === 1, String(bag)); await P.run(() => { T.X.UI.closeAll(); __step(2); });
  await P.run(() => { const I = T.ED.heroes[1].input; I._d.map = true; __step(4); }); await P.shot('../ed-split/map-held'); const held = await pixels(P, [[40, 60], [320, 60]]); await P.run(() => { T.ED.heroes[1].input._d.map = false; __step(2); }); check('P2\'s map key opens his own large map', held[1][0] + held[1][1] + held[1][2] < held[0][0] + held[0][1] + held[0][2] || held[1][2] < 70, JSON.stringify(held));
  // the window resized and turned; a seat more, a seat less; the last one alone; split again
  await P.page.setViewportSize({ width: 720, height: 1100 }); await P.page.waitForTimeout(300); const turned = await P.run(() => { __step(10); return [T.Y.SPL.layout, T.X.game.W, T.X.game.H, T.Y.views().map(v => [v.x, v.y, v.w, v.h])]; }); await P.shot('../ed-split/turned'); await P.page.setViewportSize({ width: 1600, height: 900 }); await P.page.waitForTimeout(300);
  const again = await P.run(() => { __step(10); const a = [T.Y.SPL.layout, T.X.game.W, T.X.game.H]; T.Y.add({ character: 'dan' }); __step(10); const b = [T.Y.SPL.layout, T.X.game.viewports.length, T.X.game.zoom]; T.Y.remove(2); T.Y.remove(1); __step(10); const c = [T.X.game.viewports.length, T.X.game.W, T.X.game.H, T.X.game.zoom, T.Y.huds(), T.Y.stats.branches]; __step(60); return [a, b, c, T.Y.stats.branches]; }); await P.shot('../ed-split/last-alone');
  check('a window turned upright stacks the views and back; a third comes, they go, and the last has the whole screen as it was', turned[0] === 'rows' && turned[3][1][1] > 0 && again[0][0] === 'columns' && again[1].join() === 'grid,3,1' && again[2][0] === 0 && again[2][1] === 400 && again[2][2] === 225 && again[2][3] === 1.25 && again[2][4] === 1 && again[2][5] === again[3], JSON.stringify([turned, again]));
  clean(P, 'by hand'); await P.close();

  // the portal home and back, a house of the Lantern Quarter, the waystone, a fall and a raise seen from both views
  P = await open('depth-2', { width: 1600, height: 900 }); const trip = await P.run(() => {
    const g = T.X.game, out = [], see = t => out.push([t, T.ED.mode, g.viewports.length, T.Y.views().every((v, i) => { const h = T.ED.heroes[v.seat], q = T.Y.inView(i, h.x, h.y, 12); return q[0] > 10 && q[0] < v.w - 10 && q[1] > 10 && q[1] < v.h - 5; })]), go = (m, n = 240) => { __step(n, () => T.ED.mode === m && g.sceneName === m ? false : undefined); __step(130); };
    T.seats(2); T.Y.split(true); T.X.descend(2); __step(240); T.calm(); T.hand(1); const [x, y] = T.open(); T.put(0, x, y); T.put(1, x + 10, y); __step(2); const I = T.ED.heroes[1].input; I.press('portal'); __step(1); I.clear(); __step(90); const p = T.ED.L.portal, t0 = p && p.t; __step(30); out.push(['portal opens', t0 > 0, +(p.t - t0).toFixed(2)]); see('depth'); T.put(1, p.x, p.y); go('town'); see('home');
    T.X.goTown({ inside: 'museum' }); __step(60); go('town'); T.house = T.ED.L.inside || T.ED.L.where; see('a house'); return out; }); await P.shot('../ed-split/house');
  const trip2 = await P.run(() => { const g = T.X.game, L = T.ED.L; T.X.goTown({ arrive: 'waystone' }); __step(60); __step(200); const q = T.ED.L.portal, at = q && [q.x, q.y]; if (at) { T.put(1, at[0], at[1]); __step(200, () => T.ED.mode === 'level' ? false : undefined); __step(60); } const a = [T.house, !!L, T.ED.mode, T.ED.depth, g.viewports.length]; const e = T.ED.L.exit; e.open = true; T.clear(); T.ED.boss = null; T.put(0, e.x, e.y); T.put(1, e.x + 4, e.y); __step(300, () => T.ED.depth === 3 ? false : undefined); __step(60); return [a, T.ED.depth, g.viewports.length]; });
  check('split through a portal either way, a house and the next depth, each hero in his view at once', trip[0][1] && Math.abs(trip[0][2] - .5) < .05 && trip.slice(1).every(t => t[2] === 2 && t[3]) && trip2[0][2] === 'level' && trip2[0][3] === 2 && trip2[0][4] === 2 && trip2[1] === 3 && trip2[2] === 2, JSON.stringify([trip, trip2]));
  const fall = await P.run(() => { __step(200); T.calm(); const [x, y] = T.open(); T.put(0, x, y); T.put(1, x + 12, y); T.Y.kill(1); __step(90); const v = T.Y.views()[1], h = T.ED.heroes[1], q = T.Y.inView(1, h.x, h.y); return [T.X.UI.prompt, h.dead, q[0] > v.w * .2 && q[0] < v.w * .8]; }); await P.shot('../ed-split/fallen'); await P.page.keyboard.down('KeyE'); await P.step(45); await P.shot('../ed-split/raising'); const up = await P.run(() => { __step(80, () => T.ED.heroes[1].dead ? undefined : false); return T.ED.heroes[1].alive; }); await P.page.keyboard.up('KeyE'); await P.step(12); await P.shot('../ed-split/raised');
  check('a fallen hero\'s view stays on him; player 1 raises him', /Raise P2/.test(fall[0] || '') && fall[1] && fall[2] && up, JSON.stringify([fall, up])); clean(P, 'there and back'); await P.close();
  await padsPlay(true); await halvesPlay(true); await versusSplit(); await vsLooks(true);
}

/* ---------- the cost on a phone (--perf): real time, no checks ---------- */
async function perf() {
  // a phone on its side, drawn by this machine's graphics card where it has one (a canvas drawn in software says nothing of
  // a phone), its processor slowed 4 and 6 times; n heroes the autopilot plays for --secs seconds (20) at the boss of depth 5
  // and in the Proving Grounds' eighth wave, and fight each other in versus, in one picture and split, the automatic quality on.
  // --at names some of them (depth-5,proving,versus), --rates some of 1,4,6
  const secs = +opt('secs', 20), B = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : { channel: 'chromium', args: ['--ignore-gpu-blocklist', '--use-angle=gl-egl', '--enable-gpu-rasterization'] });
  for (const rate of opt('rates', '1,4,6').split(',').map(Number)) for (const where of opt('at', 'depth-5,proving,versus').split(',')) { const vs = where === 'versus'; let one = 0; for (const [n, split] of [[vs ? 2 : 1, false], [2, true], [3, true], [4, true], [4, false]]) {
    const ctx = await B.newContext({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 3, hasTouch: true, isMobile: true }), p = await ctx.newPage();
    await p.addInitScript(() => { window.AudioContext = window.webkitAudioContext = undefined; let r = 5; Math.random = () => { r = (r + 0x6D2B79F5) >>> 0; let t = r; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; });
    await p.goto(url + '?test=perf' + (vs ? '' : '#' + where)); await p.waitForFunction(vs => window.__ed && (vs || __ed.ED.L), vs); await p.evaluate(() => __ed.game.booted);
    await p.evaluate(async ([n, split, where]) => {
      const X = __ed, Y = X.party, w = ms => new Promise(r => setTimeout(r, ms)); await w(800);
      if (where === 'versus') { Y.PTY.view = split ? 'split' : 'same'; Y.versus.start(['wanderer', 'codex', 'dan', 'wanderer'].slice(0, n).map(id => ({ id, bot: true }))); await w(6500); for (const h of X.ED.heroes) { h.maxHp *= 50; h.hp = h.maxHp; } return; }
      for (let k = 1; k < n; k++) Y.add({ character: ['codex', 'dan', 'wanderer'][k - 1] }); if (split) Y.split(true); else if (n > 1) X.OPT.zoom = .75;   // (one picture of four at its furthest out)
      for (const h of X.ED.heroes) { h.maxHp *= 50; h.hp = h.maxHp; } const b = X.ED.boss; if (where === 'proving') { X.PROVE.wave = 7; X.PROVE.next = .1; } else X.ED.heroes.forEach((h, k) => { h.x = b.x - 60 + 20 * k; h.y = b.y + 40; }); X.bot(true); await w(2500);
    }, [n, split, where]);
    const cdp = await ctx.newCDPSession(p); await cdp.send('Emulation.setCPUThrottlingRate', { rate });
    const m = await p.evaluate(async secs => {
      const X = __ed, st = X.game.stats, F = [], C = []; await new Promise(res => { const t0 = performance.now(); let last = t0; const f = () => { const now = performance.now(); F.push(now - last); last = now; C.push(st.updateMs + st.renderMs); for (const h of X.ED.heroes) h.hp = h.maxHp; if (now - t0 < secs * 1000) requestAnimationFrame(f); else res(); }; requestAnimationFrame(f); });
      F.shift(); F.sort((a, b) => a - b); C.sort((a, b) => a - b); const q = (a, u) => a[Math.min(a.length - 1, Math.floor(a.length * u))]; return { frames: F.length, fps: 1000 / q(F, .5), ms: q(C, .5), p95: q(C, .95), foes: X.ED.foes.length, low: X.ED.perf.low, views: X.game.viewports.length };
    }, secs);
    if (!one) one = m.ms; console.log(`  x${rate} ${where.padEnd(7)} ${(split ? n + ' views' : n === 1 ? 'one hero' : n + ' on one screen').padEnd(15)} ${m.fps.toFixed(0).padStart(3)} fps in median, ${String(m.frames).padStart(4)} frames, update and draw ${m.ms.toFixed(1)} ms (95%: ${m.p95.toFixed(1)}), ${(m.ms / one).toFixed(2)} of ${vs ? 'two\'s on one screen' : 'one hero\'s'}${m.low ? ', low quality' : ''}; ${m.foes} foes`); await ctx.close();
  } }
  await B.close();
}

if (args.includes('--perf')) { await perf(); await browser.close(); process.exit(0); }
for (const p of ONLY) await PARTS[p]();
await browser.close();
console.log(failed ? `ed-party-test: ${failed} failed` : 'ed-party-test: ok');
process.exit(failed ? 1 : 0);
