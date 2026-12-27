// The hands suites' library (tools/ed-hands-test.mjs runs them): Emberdeep's built page with no browser (tools/page.mjs;
// node tools/build.mjs first), Math.random seeded, a depth with nothing in it but what a test puts there, the world
// stepped by hand. A suite is one file of this folder, one subject, about a second or two:
//   import { game, check, done } from './lib.mjs';
//   const G = await game({ depth: 1 });                     // the page, open and in play (below)
//   const [x, y] = G.open(6); G.put(G.h, x, y);             // the middle of the widest open floor; the hero stands there
//   const m = G.foe('husk', x + 20, y);                     // a foe that does nothing and has life to spare
//   await G.step(60);                                       // half a second of the world (steps of 1/120 s)
//   check(m.alive, 'it lives');                             // a line of the report; a false one fails the file
//   done();                                                 // the last line: what the page reported counts too
// game(o): depth (1) or at ('town', 'proving', 'title'), seed (1), search ('?moves=off'), heroes: how many (2 to 4: bot
//   seats beside player 1, who does nothing by himself: G.seats), visit: the depth as he finds it the so-manieth time (1: the
//   first), keep: true (the depth as it is made, its foes and
//   things in it), draw: 0 (no frame drawn as it steps; every 8th step without it), size: [w, h] the window (960 x 640),
//   file (the built page: --file here or on the runner's line, else examples/emberdeep.html)
// What it gives: X (window.__ed), ED, E (the engine), T (a cell's side), L (the level now), h (player 1's hero) and hs
//   (all of them), page (tools/page.mjs's own), and
//   open(r)              [x, y]: the middle of the widest open floor, r cells free round it at least (it throws if none is)
//   find(fn)             [x, y] of the first cell's middle fn(x, y, cx, cy) is true for, or null
//   put(u, x, y, face)   a hero or a foe put there, at rest: no action, no speed, on the floor
//   foe(id, x, y, o)     a foe with no mind that takes a blow and lives (o.mind: its own mind; o.hp: its life; the rest
//                        spawnMonster's), awake at once
//   thing(kind, x, y)    a thing of the level's own kinds, as its mechanic makes it ('keg'), or a thing object added
//   clear()              every foe, thing (and its use), drop and effect gone (game() did it unless keep)
//   hand(h)              h played by the test's hand: his input (pressed, down, worldMove, aimAt), returned; still by itself
//   press(h, action)     a press for one step (hold(h, action, on): kept down; push(h, x, y): the stick, on the ground)
//   step(n, each)        n world steps; each(i) after each one, false stops
//   until(fn, n)         steps until fn() is true, n at most (600): how many it took, or -1
//   hear(ev, fn)         BUS listener for the level (the test's own ear)
//   floor(x, y)          the floor's word there
// tap(G, h, action, n, each): a press as a finger's; player(G, h): h played by a player's own keys, for two who press at once; withPart('sample.js'): a page with a part more
//   in it (all three at the end of this file).
// check(ok, what, detail): the detail is printed when it fails (a string, a number, an object). note(text): a line that
//   checks nothing. near(a, b, by): |a - b| <= by.
import vm from 'node:vm';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { open } from '../page.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '../..'), at = process.argv.indexOf('--file');
export const FILE = resolve(root, at >= 0 ? process.argv[at + 1] : 'examples/emberdeep.html'), STEP = 1 / 120;
const settle = () => new Promise(r => setImmediate(r));
let fails = 0, told = [];
const say = v => v === undefined ? '' : ': ' + (typeof v === 'string' ? v : typeof v === 'number' ? +v.toFixed(3) : JSON.stringify(v));
export function check(ok, what, detail) { if (!ok) fails++; console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${what}${ok ? '' : say(detail)}`); return !!ok; }
export const note = text => console.log('       ' + text), near = (a, b, by = 1e-6) => Math.abs(a - b) <= by;
/** the runner's, before each file: nothing counts yet (one that threw never came to its done(), and what had failed in it was the next one's fault) */
export function clean() { fails = 0; told = []; }
/** the file's end: what the pages it opened reported (an error the game caught, a console.error) fails it */
export function done() {
  const errs = told.flatMap(f => f()); if (errs.length) check(false, 'no error in the page', errs.slice(0, 3).join(' | '));
  const n = fails; fails = 0; told = []; process.exit(n ? 1 : 0);
}

/** Emberdeep's page opened and in play (the header) */
export async function game(o = {}) {
  const seed = o.seed || 1, hash = o.at ? (o.at === 'title' ? '' : '#' + o.at) : '#depth-' + (o.depth || 1);
  const p = open(o.file ? resolve(root, o.file) : FILE, { hash, search: o.search || '', width: (o.size || [])[0], height: (o.size || [])[1], before: w => vm.runInContext(`{ let s = ${seed} >>> 0; Math.random = () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }`, w) });
  const X = p.window.__ed; if (!X) throw new Error('no window.__ed: ' + p.errors.slice(0, 3).join(' | '));
  for (let i = 0; i < 200 && !(X.game.sceneName && X.ED.mode); i++) { p.tick(); await null; }
  await settle();
  const ED = X.ED, draw = o.draw === 0 ? 0 : 8; let n = 0;
  if (o.visit > 1) { const was = ED.L, d = o.depth || 1; ED.hero.visits = Object.assign({}, ED.hero.visits, { [d]: o.visit - 1 }); X.game.go('level', { depth: d }, { fade: 0 }); for (let i = 0; i < 240 && ED.L === was; i++) { X.game.advance(STEP); p.clock(1000 * STEP); if (i % 30 === 29) await null; } await settle(); }
  const G = {
    X, ED, E: p.window.My3D2dge, page: p, T: 16, get L() { return ED.L; }, get h() { return ED.hero; }, get hs() { return ED.heroes; },
    errs: () => [...p.errors, ...X.game.errors.map(e => e.where + ': ' + e.message)],
    async step(k = 1, each) { for (let i = 0; i < k; i++) { X.game.advance(STEP, draw && ++n % draw === 0 ? { draw: true } : undefined); p.clock(1000 * STEP); if (each && each(i) === false) break; if (i % 30 === 29) await null; } await settle(); },
    async until(fn, k = 600) { let took = -1; if (fn()) return 0; await G.step(k, i => { if (!fn()) return; took = i + 1; return false; }); return took; },
    floor: (x, y) => ED.L.map.floorAt(x, y),
    find(fn) { const L = ED.L; for (let cy = 1; cy < L.h - 1; cy++) for (let cx = 1; cx < L.w - 1; cx++) { const x = (cx + .5) * 16, y = (cy + .5) * 16; if (fn(x, y, cx, cy)) return [x, y]; } return null; },
    open(r = 5) {
      const L = ED.L; let best = null, bn = -1;
      const free = (cx, cy) => { let k = 0; for (; k <= Math.max(r, 9); k++) for (let a = 0; a < 16; a++) if (!X.botWalkable(L, (cx + .5) * 16 + Math.cos(a * Math.PI / 8) * k * 16, (cy + .5) * 16 + Math.sin(a * Math.PI / 8) * k * 16)) return k - 1; return k - 1; };
      G.find((x, y, cx, cy) => { const k = free(cx, cy); if (k > bn) { bn = k; best = [x, y]; } return false; });
      if (bn < r) throw new Error(`no open floor ${r} cells wide in depth ${ED.depth} (the widest: ${bn}): another depth or seed`);
      return best;
    },
    put(u, x, y, face) { if (u.act) u.act = null; Object.assign(u, { x, y, z: 0, vx: 0, vy: 0, vz: 0, air: false, kbT: 0, stunT: 0 }); if (face !== undefined) { u.facing = face; if (u.team === 'hero') u.aim = face; } return u; },
    foe(id, x, y, f = {}) {
      const { mind, hp, ...rest } = f, m = X.spawnMonster(id, x, y, Object.assign({ instant: true, level: 1 }, rest)); if (!m) throw new Error('no monster ' + id);
      m.ai.aware = true; m.vx = m.vy = 0; m.hp = m.maxHp = hp || 1e4; if (!mind) m.arch = Object.assign(Object.create(m.arch), { ai: G.idle, attacks: m.arch.attacks });
      return m;
    },
    idle(m) { m.vx *= .8; m.vy *= .8; },   // (a mind that wants nothing: what shoved it dies out)
    thing(t, x, y) { const L = ED.L; if (typeof t === 'object') { L.things.push(t); return t; } if (t === 'keg') { const k = X.party.versus.makeKeg(x, y); L.things.push(k); return k; } throw new Error('thing(): a keg by name, any other as an object: ' + t); },
    clear() { ED.foes.length = 0; ED.corpses.length = 0; ED.fx.length = 0; ED.drops.length = 0; const L = ED.L; if (L && L.things) L.things.length = 0; if (L && L.HND) L.HND.uses.length = 0; if (L) for (const k of ['MKB_pads', 'MKB_fly', 'MKB_wells']) if (L[k]) L[k].length = 0; ED.boss = null; },
    hand(h) { h.bot = null; const I = Object.assign(X.party.makeInput(), { held: new Set(), lastDevice: 'keyboard', map: X.game.input.map, bound: () => true, label: a => a, suppressCode() {}, consumeAll() { this._p = {}; }, rumble() {} }); h.bot = { manual: true, input: I }; return I; },
    press(h, a) { h.bot.input._p[a] = true; }, hold(h, a, on = true) { h.bot.input._d[a] = on; if (on) h.bot.input._p[a] = true; }, push(h, x, y) { h.bot.input.worldMove = [x, y]; },
    hear: (ev, fn) => X.BUS.on(ev, fn, 'level')
  };
  told.push(G.errs);
  if (o.heroes > 1) { X.party.remove(1); G.seats = []; for (let k = 1; k < o.heroes; k++) { const q = X.party.add({ character: k === 1 ? 'codex' : k === 2 ? 'dan' : 'wanderer' }); G.seats.push(q); } }
  if (ED.L && !o.keep && o.at !== 'town') G.clear();
  for (const h of ED.heroes) { G.hand(h); h.inv = 0; }
  X.DEV.god = false; await G.step(2);
  return G;
}
/** h presses action a and lets it go within one step of the world, as a finger does (press(h, a) alone stays until something takes it): a tap of the use button; n: kept down for so many steps, and
 *  for as long as each(i) does not say false */
export async function tap(G, h, a = 'interact', n = 0, each) { const I = h.bot.input; I._p[a] = true; I._d[a] = n > 0; await G.step(1); I._p[a] = false; if (n > 0) { await G.step(n, each); I._d[a] = false; } }
/** h played by his own player, as in a party: player 1 by the page's keys, a seat by an input of its own. Their presses are taken after every hero's step, when all have been offered what they may use
 *  (90-scenes.js promptUse); a test's hand (G.hand, tap) presses as its prompt is given out, one hero after another. -> use(on): his use key down (pressed in the next step), or up */
export function player(G, h) {
  const { X } = G; h.bot = null; if (h === G.ED.heroes[0]) return on => G.page.key(on ? 'keydown' : 'keyup', 'KeyE');
  let at = NaN; const now = () => X.game.time > at && X.game.time - at < 1.5 * STEP;   // (at: the clock as the key went down: it is pressed in the one step after it)
  const I = h.input = Object.assign(X.party.makeInput(), { lastDevice: 'keyboard', map: X.game.input.map, bound: () => true, label: a => a, suppressCode() {}, consumeAll() { at = NaN; }, rumble() {}, assist: false,
    pressed: a => a === 'interact' && now(), buffered: a => a === 'interact' && now(), consume(a) { if (a === 'interact') at = NaN; } });
  return on => { I._d.interact = on; if (on) at = X.game.time; };
}
/** a copy of the built page with a part more in it, as src/emberdeep would have it (a file of this folder: sample.js): its path, for game({ file }) or a round's copies. It is gone when the run ends */
export function withPart(name = 'sample.js') {
  const part = readFileSync(join(root, 'tools/hands', name), 'utf8'), html = readFileSync(FILE, 'utf8'), at = 'const HND_tools=', dir = mkdtempSync(join(tmpdir(), 'ed-hands-')), to = join(dir, 'page.html');
  if (html.split(at).length !== 2) throw new Error('withPart: no place for it in ' + FILE); writeFileSync(to, html.replace(at, () => part + '\n' + at)); process.on('exit', () => rmSync(dir, { recursive: true, force: true })); return to;
}
