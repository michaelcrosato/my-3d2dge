// What a visitor waits for before the title, and what he does not: the play file's home goes without the playground, and without what of the engine nobody in it can reach (tools/play.mjs, THE PLAYGROUND APART;
// tools/shed.mjs), and nothing else of the game is another's for it.
//   1. the file      the home first: before the word that it is all in, nothing of the playground's (its code, whatever part it is written in, its lines but the two places' names, which the Gallery says) and no class of the
//                    engine's that no script there makes; the page with the playground next, whole; each as the bootstrap puts it together
//   2. the words     the home looked through with no browser (tools/page.mjs): the title, a depth, the town, every entry of every reel of the Gallery: each line it asks for is there, and the reels are those of the whole page
//   3. the names     no other part of the home leans on the playground: works in examples/emberdeep.html, which every suite plays, and missing in the play file. What only the page with the playground files under a name (a
//                    shape, a pose, a sound ...) none asks for; and none asks PG itself for anything out of its mode, nor is anything kept for it alone (tools/home-rules.mjs, held to made-up parts too)
//   4. the play      the home beside the print of play (tools/ed-print-test.mjs), a depth a hero: step for step the same
//   5. the engine    the home's beside the whole one: a figure in every state (tools/figure-states.mjs), every action on two bodies, a map walked: the same numbers, to the bit. Who makes a class it has not is told; and on a
//                    made-up engine, shed() leaves out what it may and keeps what it must
//   6. the door      from a disk and from a server that answers as 52in1's games' host does: Gallery > Playground by the keys, what is on its way said meanwhile, the same address asked for again and nothing of the file sent
//                    twice; he is the hero that was chosen, and walks; the settings and the ?query along; Esc, the Gallery and the title from there with no load; NEW GAME there; the browser's Back (the Gallery, at the place he
//                    went in from) and Forward; the address his own again as he goes on, so that a page loaded again opens the title; by a finger too, and back in full screen if he was
//                    and when the file does not come: no connection, a line that is gone, no answer at all, an answer and then nothing, a file that stops half way. Each time he is in the Gallery again, by himself, by Esc or by
//                    the button, and the game with him
//   7. the addresses #playground and what may follow it, the list's own (?play=emberdeep#playground/...), the page's name (?play=playground), the retired ?play=moves: each at its place, with no error
//   8. a session, a round   recorded from the root it has the whole page, goes in and comes out in one session, and replays (tools/replay.mjs); opened by 52in1 for a round the file is its home whatever the address says
// Usage: node tools/title-test.mjs [--only 1,6] [--file another play file]   (run node tools/build.mjs first; CHROMIUM_PATH picks a browser; BROWSER=firefox | webkit, where Playwright has it, for another's way with a page that
// goes: --only 6,7 there by hand, as GitHub has Chromium alone). Exit code 1 on failure. What it writes is in check-output/title-test/
import { chromium } from './browser.mjs';
import { createServer } from 'node:http';
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { spawnSync } from 'node:child_process';
import vm from 'node:vm';
import { parse } from 'acorn';
import { open } from './page.mjs';
import { noLine } from './ed-page.mjs';
import { shed } from './shed.mjs';
import { homeRules, PLAYGROUND, DOOR, FEW } from './home-rules.mjs';
import { STATES } from './figure-states.mjs';

const args = process.argv.slice(2), only = args.includes('--only') ? args[args.indexOf('--only') + 1].split(',').map(Number) : null, on = n => !only || only.includes(n);
const at0 = resolve(args.includes('--file') ? args[args.indexOf('--file') + 1] : 'index.html'), out = resolve('check-output/title-test'), html = readFileSync(at0, 'utf8'), FILE = pathToFileURL(at0).href; mkdirSync(out, { recursive: true });
const failures = [], check = (ok, good, bad) => { console.log((ok ? '  ok   ' : '  FAIL ') + (ok ? good : bad || good)); if (!ok) failures.push(bad || good); }, settle = () => new Promise(r => setImmediate(r));
process.on('uncaughtException', e => { console.log('  FAIL the suite stopped there: ' + String(e && e.message || e).split('\n')[0]); for (const f of failures) console.log('  before that: ' + f); process.exit(1); });   // (a page that is gone answers nothing: said as a failure, with those before it)
const other = process.env.BROWSER, browser = other ? await (await import('playwright'))[other].launch() : await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
/** the parts of Emberdeep as they are written: [[file name, text], ...] */
const PARTS = readdirSync('src/emberdeep').filter(f => f.endsWith('.js')).sort().map(f => [f, readFileSync('src/emberdeep/' + f, 'utf8')]);
/** a fresh page (its own storage), its errors kept */
async function tab(o = {}) { const ctx = await browser.newContext(o.phone ? { viewport: { width: 844, height: 390 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true } : { viewport: { width: 1000, height: 600 } }), page = await ctx.newPage(), errors = []; page.on('pageerror', e => errors.push(String(e).split('\n')[0])); if (o.init) await page.addInitScript(o.init); return { page, errors, close: () => ctx.close() }; }
const at = (page, mode, timeout = 60000) => page.waitForFunction(m => window.__ed && __ed.ED && __ed.ED.mode === m && __ed.game.time > .2 && !__ed.game._fade, mode, { timeout }).then(() => true, () => false);
const whole = page => page.evaluate(() => typeof __ed.PG.state === 'function'), says = page => page.evaluate(() => ({ at: location.search + location.hash, mode: __ed.ED.mode, reel: __ed.GAL.reels[__ed.GAL.reel], item: __ed.GAL.cur, pg: __ed.PG.state ? __ed.PG.state() : null }));

// the two pages as the bootstrap puts them together
const T = await tab(); await T.page.goto(FILE + '?list'); const [HOME, WHOLE] = await T.page.evaluate(() => [__play.page('emberdeep'), __play.page('playground')]); await T.close();
if (!HOME || !WHOLE) { console.log('  FAIL the file has not Emberdeep\'s page twice, without the playground (emberdeep) and with it (playground): ' + (HOME ? 'one' : 'none')); process.exit(1); }
writeFileSync(join(out, 'home.html'), HOME); writeFileSync(join(out, 'whole.html'), WHOLE);
const plain = s => [...s.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]), isEngine = s => /^\s*\/\* ---- inlined from engine\/my-3d2dge\.js/.test(s), engineOf = s => plain(s).find(isEngine), theRest = s => plain(s).filter(x => !isEngine(x)), linesOf = s => JSON.parse(/<script type="application\/json" id="game-lines">([\s\S]*?)<\/script>/.exec(s)[1]);
/** the names a script's code says, and the strings in it */
const said = list => { const S = new Set(); for (const js of list) parse(js, { ecmaVersion: 'latest', onToken: t => { if (typeof t.value === 'string') S.add(t.value); } }); return S; };

if (on(1)) {
  console.log('1. the file');
  const word = id => html.indexOf(`<script>window.__play && __play.come && __play.come("${id}");</script>`), cut = word('emberdeep'), next = word('playground'), first = html.slice(0, cut), src = PARTS.map(p => p[1]).join('\n');   // (its things are named pg... in whatever part they are written: one split off from it would be in the home)
  check(cut > 0 && next > cut && next < html.indexOf('data-page="mocap-lab"'), 'the home comes first, the page with the playground next, the labs and the kits after them', 'where the pages are all in: the home ' + cut + ', the playground ' + next);
  const things = s => new Set(s.match(/\bpg[A-Z]\w+/g)), its = [...things(src)], F1 = things(first), F2 = things(html.slice(cut, next)), there = its.filter(n => F1.has(n)), left = its.filter(n => !F2.has(n));
  check(its.length > 100 && !there.length && left.length < 5, `nothing of the playground's code before the home is in: none of ${its.length} names of its things, all of them after it`, 'in the home: ' + there.slice(0, 8) + '; nowhere: ' + left.slice(0, 8));
  const all = Object.keys(JSON.parse(readFileSync('src/emberdeep/93-playground.lines.json', 'utf8')).lines), H = linesOf(HOME).lines, W = linesOf(WHOLE).lines, kept = all.filter(id => id in H);
  check(all.every(id => id in W) && kept.length && kept.every(id => id.startsWith('playground.place.')) && Object.keys(W).length - Object.keys(H).length === all.length - kept.length, `its ${all.length} lines are the other page's, but the ${kept.length} the Gallery says (the two places)`, 'the home has ' + kept.filter(id => !id.startsWith('playground.place.')).slice(0, 5) + ' of them');
  const own = readFileSync('examples/emberdeep.html', 'utf8'), body = s => s.replace(/<script\b[\s\S]*?<\/script>/g, '').replace(/<!--[\s\S]*?-->/g, '').replace(/\s+/g, ' ');
  check(body(HOME) === body(WHOLE) && body(HOME) === body(own), 'both are Emberdeep\'s page: the same head, styles and body as examples/emberdeep.html');
  const kb = s => Math.round(gzipSync(s, { level: 9 }).length / 1000); console.log(`       before the title ${kb(html.slice(0, cut))} KB as a browser fetches them (gzip), before the playground ${kb(html.slice(0, next))}, the file ${kb(html)}`);   // (said, never held to anything: D252)
}

if (on(2) || on(3)) {
  /** a page with no browser, a frame at a time */
  const up = async (file, hash) => { const p = open(join(out, file), { hash, before: w => vm.runInContext(`(${noLine})(); { let s = 1; Math.random = () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }`, w) }), X = p.window.__ed; if (!X) throw new Error(file + ': ' + p.errors[0]); const tick = async n => { for (let i = 0; i < n; i++) { p.tick(); if (i % 10 === 9) await settle(); } await settle(); }; for (let i = 0; i < 200 && !(X.game.sceneName && X.ED.mode); i++) { p.tick(); await null; } await tick(3); return { p, X, tick }; };
  if (on(2)) {
    console.log('2. the words');
    const G = await up('home.html', '#gallery'), { X } = G; let n = 0; for (const reel of X.GAL.reels) { X.galOpen(reel); X.galReset(); for (let i = 0, k = X.galItems().length; i < k; i++) { X.GAL.i = i; X.galReset(); await G.tick(1); n++; } }
    const list = ({ X }) => X.GAL.reels.map(reel => { X.galOpen(reel); X.galReset(); return [reel, X.galItems().map(String)]; }), mine = list(G), its = list(await up('whole.html', '#gallery')), other = mine.filter(([, L], i) => !its[i] || L.join() !== its[i][1].join()), all = its.reduce((t, r) => t + r[1].length, 0);
    check(mine.length > 6 && mine.length === its.length && !other.length && its.every(r => r[1].length), `and the Gallery shows the same in both pages, reel by reel (${its.map(r => r[0] + ' ' + r[1].length).join(', ')})`, 'the Gallery of the home and of the whole page differ in: ' + (other.map(([reel, L]) => (reel + ': ' + L.join()).slice(0, 160)).join(' | ') || 'an empty reel, or their number: ' + its.map(r => r[0] + ' ' + r[1].length).join(', ')));
    const D = await up('home.html', '#depth-1'); D.X.goTown(); for (let i = 0; i < 90 && D.X.ED.mode !== 'town'; i++) await D.tick(1); await D.tick(3); const P0 = await up('home.html', '');
    const none = new Set([G, D, P0].flatMap(q => [...q.p.window.__noLine])), errs = [G, D, P0].flatMap(q => [...q.p.errors, ...q.X.game.errors.map(e => e.message)]);
    check(n === all && D.X.ED.mode === 'town' && !none.size && !errs.length, `the home has every line it asks for: the title, a depth, the town, all ${n} entries of the Gallery's reels`, [none.size ? 'no such line in the home: ' + [...none].slice(0, 6).join(', ') : '', errs.length ? 'errors in the home: ' + errs.slice(0, 3).join(' | ') : '', n !== all ? `the home's Gallery was looked through at ${n} entries, and the whole page's has ${all}` : '', D.X.ED.mode !== 'town' ? 'from a depth to the town, it stood in ' + D.X.ED.mode : ''].filter(Boolean).join('; '));
  }
  if (on(3)) {
    console.log('3. the names');
    const filed = ({ p, X }) => { const E = p.window.My3D2dge, A = X.game.audio, R = {}, keys = o => Object.keys(o || {}); for (const [n, o] of [...['SHAPES', 'ACTIONS', 'GESTURES', 'AILMENTS', 'REACTIONS', 'MATERIALS', 'FIXTURES', 'MOVES', 'BLOWS', 'TOOLS', 'SKINS', 'MOODS', 'songs'].map(n => [n, E[n]]), ...['poses', 'weapons', 'things'].map(n => [n, E.Humanoid[n]]), ['sounds', A.presets], ...keys(X.REG).map(n => ['REG.' + n, X.REG[n]])]) R[n] = keys(o); return R; };
    const H = filed(await up('home.html', '')), W = filed(await up('whole.html', '')), its = Object.entries(W).flatMap(([n, L]) => L.filter(x => !H[n].includes(x)).map(x => [n, x])), more = Object.entries(H).flatMap(([n, L]) => L.filter(x => !W[n].includes(x)));
    const code = theRest(HOME), S = said(code), text = code.join('\n'), asked = its.filter(([n, x]) => (n === 'poses' ? new RegExp(`\\bpose:\\s*(?:[^,{}]*[?:]\\s*)?["']${x}["']`).test(text) : S.has(x)));   // (a pose's name may be a plain word, 'reach': there it counts where a state says it)
    check(its.length > 200 && !more.length && !asked.length, `of the ${its.length} things only the playground files (${[...new Set(its.map(q => q[0]))].join(', ')}), no other part of the home asks for one by name`, 'the playground alone files them, and the home asks for: ' + asked.map(q => q.join('.')).slice(0, 8) + (more.length ? '; only in the home: ' + more.slice(0, 5) : ''));
    const lean = homeRules(PARTS); check(!lean.length, 'and no part leans on PG itself: each asks it in its own mode, nothing stands beside it in its part, and nothing to speak of is kept for it in another', lean.slice(0, 4).join(' | '));
    // the rules on made-up parts: what may stand, and what must be named, by its part and line
    const toy = (more, own = 'const PG = (() => ({ art() {} }))();') => homeRules([['00-core.js', "(() => {\n'use strict';\nconst ED = { mode: '' }, px = q => q, big = 1;"], ['20-more.js', more], [DOOR, 'const PG_DOOR = (() => { const to = k => { return { enter() { return k; } }; }; return { yard: to(1), side: to(2) }; })();'], [PLAYGROUND, own], ['99-start.js', 'const scenes = { a: PG.yard, b: PG.side };\nwindow.__ed = { PG, ED, scenes, big };\n})();']]);
    const may = ["if (ED.mode === 'playground') px(PG.rows());", "const own = () => ED.mode !== \"playground\" || PG.state().place === 'yard';", "const t = () => (ED.mode === 'playground' && big ? PG.touch() : null);", "function help() {\n  if (!(ED.mode === 'playground')) return [];\n  for (const q of PG.help()) px(() => PG.word(q));\n}", "const table = '" + 'x'.repeat(FEW) + "'; px(table); const used = () => own2; const own2 = () => table;"];
    const mayNot = [["\nconst art = id => PG.art && PG.art(id);", '20-more.js:2  asks PG for art'], ["const { state } = PG;", '20-more.js:1  asks PG itself'], ["if (ED.mode === 'town' || PG.state) px();", 'asks PG for state'], ["if (ED.mode === 'playground') px(); else PG.leave();", 'asks PG for leave'], ["function f() { if (ED.mode === 'playground') return; PG.go(); }", 'asks PG for go']];
    const wrong = [...may.filter(q => toy(q).length), ...mayNot.filter(([q, says]) => { const L = toy(q); return L.length !== 1 || !L[0].includes(says); }).map(q => q[0])], split = toy("const pgTable = '" + 'x'.repeat(FEW) + "';", 'const PG = (() => ({ art: () => pgTable }))();'), next = toy('', "const PG = (() => ({}))();\nconst pgTable = [1], pgMore = 2;\nBUS.on('x', () => 1);");
    check(!wrong.length && split.length === 1 && /named by the playground alone .*pgTable, \d+, 20-more\.js:1/.test(split[0]) && next.length === 2 && /^93-playground\.js:2  beside PG: pgTable, pgMore\./.test(next[0]) && /^93-playground\.js:3  beside PG: BUS\.on/.test(next[1]), 'on made-up parts: what asks PG in its mode may, and what does not is named by part and line, as are a table beside PG and one kept for it in another part', 'the rules are wrong on: ' + JSON.stringify([wrong, split, next]));
  }
}

if (on(4)) {
  console.log('4. the play');
  for (const [hero, depth] of [['wanderer', '1,12'], ['codex', '5'], ['dan', '15']]) { const r = spawnSync(process.execPath, ['tools/ed-print-test.mjs', '--file', join(out, 'home.html'), '--hero', hero, '--depth', depth], { encoding: 'utf8' }); check(r.status === 0, `the home, ten seconds of the autopilot (${hero}, depth ${depth.replace(',', ' and ')}): the print's, step for step`, 'the home plays otherwise than the print: ' + (r.stdout + r.stderr).trim().split('\n').slice(-4).join(' | ')); }
}

if (on(5)) {
  console.log('5. the engine');
  const random = seed => () => { seed = (seed + 0x6D2B79F5) >>> 0; let t = seed; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const load = src => { const M = Object.create(null); for (const k of Object.getOwnPropertyNames(Math)) M[k] = Math[k]; M.random = random(5); const ctx = { console: { log() {}, warn() {}, error() {}, info() {} }, Math: M }; ctx.window = ctx; vm.createContext(ctx); vm.runInContext(src, ctx); return ctx.My3D2dge; };
  const flat = v => JSON.stringify(v, (k, x) => (typeof x === 'function' ? undefined : typeof x === 'number' && !Number.isFinite(x) ? String(x) : k && x && typeof x === 'object' && (x.rig || x.J || x.body || x.K) ? '-' : x));
  /** what an engine makes of the same things: a line a thing */
  const print = E => {
    const L = [], step = 1 / 60, figure = R => { const J = R.J; return Object.keys(J).filter(k => Array.isArray(J[k])).map(k => k + J[k].join()).join(' ') + '|' + ['phase', 'downW', 'hurtW', 'spin', 'facing', 'headYaw', 'headPitch'].map(k => R[k]).join(); };
    for (const [name, state] of STATES(E)) { const R = new E.Humanoid({ hair: 'short', cape: true }); let line = ''; try { for (let i = 0; i < 24; i++) { R.update(step, Object.assign({ x: 0, y: 0, z: 0, vx: 0, vy: 0, facing: .4 }, i < 4 ? null : state(i))); if (i % 5 === 3) line += figure(R); } } catch (e) { line += 'threw ' + e.message; } L.push(['the state ' + name, line]); }
    for (const name of Object.keys(E.ACTIONS)) { const body = (x, facing) => ({ x, y: 0, z: 0, vx: 0, vy: 0, vz: 0, r: 5, h: 26, facing, onGround: true, rig: new E.Humanoid({}) }), a = body(0, 0), b = body(16, Math.PI); let line = ''; try { const A = new E.Action(name, { body: a, other: b, dir: .3, dist: 34, to: { x: 20, y: 4, z: 0 }, at: { x: 12, y: 3, z: 10 } }); for (let i = 0; i < 90; i++) { A.update(step); if (i % 9 === 0) { const s = A.rigState(); a.rig.update(step, s); b.rig.update(step, A.otherState ? A.otherState() : { x: b.x, y: b.y }); line += [A.beat, A.u, a.x, a.y, a.z, b.x, b.y, b.z].join() + flat(s) + figure(a.rig) + figure(b.rig); } } } catch (e) { line += 'threw ' + e.message; } L.push(['the action ' + name, line]); }
    { const map = new E.TileMap({ rows: ['##########', '#...~....#', '#..##....#', '#........#', '##########'], legend: { '#': 1, '.': 0, '~': 2 }, types: { 1: { h: 20 }, 2: { h: 8 } } }), R = random(9), q = { x: 30, y: 60, r: 5, vx: 0, vy: 0 }; let line = ''; for (let i = 0; i < 400; i++) { q.vx = (R() - .5) * 200; q.vy = (R() - .5) * 200; q.x += q.vx * step; q.y += q.vy * step; map.collide(q); line += q.x + ',' + q.y + ',' + map.heightAt(q.x, q.y) + ';'; } const F = new E.FlowField(map); F.update(120, 60); L.push(['a map', line + flat(Array.from(F.dist || []))]); }
    return L;
  };
  const E = load(engineOf(HOME)), F = load(engineOf(WHOLE)), a = print(E), b = print(F), other = a.filter((q, i) => q[0] !== b[i][0] || q[1] !== b[i][1]), threw = a.filter(q => /threw/.test(q[1]));
  check(a.length === b.length && a.length > 250 && !other.length, `the home's engine does as the whole one does, to the bit: ${STATES(E).length} states, ${Object.keys(E.ACTIONS).length} actions on two bodies (${threw.length} that ask for more than they were given say so alike), a map`, `the home's engine differs from the whole one in ${other.length}: ` + other.slice(0, 5).map(q => q[0]).join(', '));
  // all that hangs on E, and the words in each of its lists (the actions, the shapes, a figure's poses and weapons ...)
  const lists = X => [['E', X], ['E.Humanoid', X.Humanoid], ['E.lang', X.lang], ['E.session', X.session]].flatMap(([n, o]) => [n + ': ' + Object.keys(o).join(), ...Object.keys(o).filter(k => o[k] && typeof o[k] === 'object').map(k => n + '.' + k + ': ' + Object.keys(o[k]).join())]), la = lists(E), lb = lists(F), lost = lb.filter((l, i) => l !== la[i]);
  check(la.length > 40 && !lost.length, `and holds the same things: ${Object.keys(E).length} on E, ${la.length - 4} lists of them`, 'other things on E, or in: ' + lost.map(l => l.slice(0, l.indexOf(':'))).slice(0, 6));
  const made = n => { try { new E[n]({}); return ''; } catch (e) { return e.message; } }, gone = Object.keys(E).filter(n => typeof E[n] === 'function' && /has no E\./.test(made(n)));
  check(gone.includes('Mover') && gone.includes('Platformer') && !(made('Humanoid')), `it goes without ${gone.join(', ')}: whoever makes one is told ("${made('Mover')}")`, 'gone: ' + gone + '; it says ' + made('Mover'));
  const S = said(theRest(HOME)); check(!gone.some(n => S.has(n)), 'and no script of the home says one of those names', 'the home says ' + gone.filter(n => S.has(n)));
  // a made-up engine: Walker is lent a method, asked for by name, by code that stays; Made is made by the engine itself; Kept is said by the page
  const toy = `(function (root) {\nconst E = {};\nclass Made { ok() { return 'made'; } }\nE.Made = Made;\nclass Body { go() { return 'gone'; } }\nE.Body = Body;\nclass Walker extends Body { step() { return 'step'; } }\nE.Walker = Walker;\nconst W = Walker.prototype, step0 = W.step;\nObject.assign(Walker.prototype, { hop() { return 'HOP' + step0.call(this); }, lent() { return 'lent to ' + this.x + tail(); } });\nconst tail = () => '!';\nW.run = function () { return 'RUN'; };\nWalker.SPEED = 'FAST';\nif (W.hop) { W.skip = function () { return 'SKIP' + this.hop(); }; }\nWalker.prototype.both = Made.prototype.both = function () { return 'both'; };\nE.lend = who => Walker.prototype.lent.call(who);\nE.is = x => x instanceof Walker;\nE.make = () => new Made().ok() + new Made().both();\nclass Kept { ok() { return 'kept'; } }\nE.Kept = Kept;\nroot.E = E;\n})(globalThis);`;
  const cut = others => { const R = shed(toy, others); let t = '', i = 0; for (const c of R.cuts) { t += toy.slice(i, c.start) + c.put; i = c.end; } const ctx = {}; vm.createContext(ctx); vm.runInContext(t + toy.slice(i), ctx); return { gone: R.gone.join(), t: t + toy.slice(i), E: ctx.E }; }, one = cut(['E.lend({ x: 1 }); new E.Kept(); say("a Walker is meant")']), two = cut(['new E.Walker(); new E.Kept()']);
  check(one.gone === 'Body,Walker' && !/HOP|RUN|FAST|SKIP/.test(one.t) && one.E.lend({ x: 7 }) === 'lent to 7!' && one.E.is({}) === false && one.E.make() === 'madeboth' && new one.E.Kept().ok() === 'kept' && !two.gone && two.t === toy, 'shed(): a class nobody makes goes with what is laid on it, what is lent of it stays, and what the engine makes or the page says stays whole', 'shed() left out ' + one.gone + ' / ' + two.gone);
}

// a server that answers as 52in1's games' host does (packed, max-age=0, must-revalidate, an ETag), and may hold a page back after the part of it that is told; also a page that opens it as the hub does, for a round
const asked = [], zip = gzipSync(html); let hold = null, line = 'up';   // (line: dead, it drops whoever asks; mute, it never answers; late, it says that it is there and then no more)
const server = createServer(async (q, r) => {
  if (q.url === '/hub') { r.writeHead(200, { 'content-type': 'text/html' }); r.end('<!doctype html><title>a hub</title><iframe style="width:900px;height:500px" src="/g/game.html?aihub=1#playground/yard"></iframe>'); return; }
  if (!q.url.startsWith('/g/game.html')) { r.writeHead(404); r.end(); return; }
  const same = q.headers['if-none-match'] === '"1"', h = { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=0, must-revalidate', etag: '"1"' }, head = q.method === 'HEAD'; asked.push([q.method, q.url, same]);
  if (line === 'dead') { q.socket.destroy(); return; } if (line === 'mute' || (line === 'late' && !head)) return; if (head) { r.writeHead(200, h); r.end(); return; }
  const H = hold; if (same && !H) { r.writeHead(304, h); r.end(); return; } r.writeHead(200, H ? h : { ...h, 'content-encoding': 'gzip' }); if (!H) { r.end(zip); return; } r.write(html.slice(0, H.at)); await H.go; r.end(html.slice(H.at));
});
await new Promise(r => server.listen(0, '127.0.0.1', r)); const SITE = `http://127.0.0.1:${server.address().port}`;

if (on(6)) for (const [where, base] of [['from the file', FILE], ['from a server', SITE + '/g/game.html']]) {
  console.log('6. the door, ' + where);
  const { page, errors, close } = await tab(), key = async (k, ms = 150) => { await page.keyboard.press(k); await page.waitForTimeout(ms); };
  await page.goto(base + '?view=threequarter&mark=1'); check(await at(page, 'title') && !(await whole(page)) && !(await page.evaluate(() => [...document.scripts].some(s => /pgBoulder/.test(s.textContent)))), 'the title, on a page without the playground');
  await page.evaluate(() => { __ed.selectCharacter('codex'); __ed.OPT.numbers = false; My3D2dge.store.set('ed:opt', __ed.OPT); __ed.game.go('gallery', { reel: 'playground', item: 'yard' }); }); await at(page, 'gallery');
  let let_ = null; asked.length = 0; if (base.startsWith('http')) hold = { at: html.indexOf('<script type="text/plain" data-part='), go: new Promise(r => { let_ = r; }) };   // (the file held back after the root's own part: what stands there meanwhile is what a slow line shows)
  await page.evaluate(() => { window.__mark = 1; }); await key('Enter');
  if (hold) { const read = () => page.evaluate(() => ({ old: !!window.__mark, says: (document.querySelector('#e3-boot span') || {}).textContent, seen: !!(document.getElementById('e3-boot') || { getClientRects: () => [] }).getClientRects().length })).catch(() => null), want = 'The playground is on its way'; let door = false, root = false; for (let i = 0; i < 200 && !root; i++) { const s = await read(); if (s && s.says === want && s.seen) { if (s.old) door = true; else root = true; } await page.waitForTimeout(25); } check(root, `while it comes, the screen says so ("${want}"): ${door ? 'the Gallery\'s page, then ' : ''}the file\'s first paint`, 'on a slow line nothing said that the playground is on its way'); let_(); hold = null; }
  const inside = await at(page, 'playground'), s = await says(page); check(inside && await whole(page) && s.at === '?view=threequarter&mark=1#playground/yard' && s.pg.place === 'yard', 'Gallery > Playground, Enter: the yard, at its own address, the ?query kept (' + s.at + ')', 'the Gallery\'s door opened ' + JSON.stringify(s)); if (!s.pg) { await close(); continue; }
  if (base.startsWith('http')) check(asked.length === 2 && asked.every(q => q[1] === '/g/game.html?view=threequarter&mark=1') && asked[0][0] === 'HEAD' && asked[1][0] === 'GET' && (asked[1][2] || other), `the door asked whether it is there, then for the same address again${other ? '' : ', which the browser said it has (If-None-Match): nothing to send twice'}`, 'asked for: ' + JSON.stringify(asked));
  check(s.pg.hero === 'codex' && await page.evaluate(() => __ed.CHAR.selected === 'codex' && __ed.OPT.numbers === false && __ed.game.baseView.id === 'threequarter'), 'the hero he chose, his settings and the view came along (Codex, the damage numbers off, ?view=threequarter)', 'in the playground: ' + JSON.stringify(s));
  const x0 = await page.evaluate(() => { const M = __ed.PG.inYard.mover; return [M.x, M.y]; }); await page.keyboard.down('KeyD'); await page.waitForTimeout(900); await page.keyboard.up('KeyD'); const gone = await page.evaluate(([x, y]) => { const M = __ed.PG.inYard.mover; return Math.hypot(M.x - x, M.y - y); }, x0); check(gone > 12, `and it plays: he walks (${Math.round(gone)} units)`, 'he did not walk: ' + gone);
  await page.evaluate(() => { window.__mark = 2; }); await key('Escape', 400); await key('ArrowUp'); await key('Enter', 300); const g = await at(page, 'gallery') && await says(page); await key('Escape', 300); const t = await at(page, 'title');
  const his = () => page.evaluate(() => location.search + location.hash), mine = '?view=threequarter&mark=1';
  check(g && g.reel === 'playground' && g.item === 'yard' && t && await page.evaluate(() => window.__mark === 2), 'its menu\'s last row leads back to the Gallery, and Esc to the title, with no load', 'the way out: ' + JSON.stringify(g) + ', the title ' + t);
  const a0 = await his(); await page.evaluate(() => __ed.startGame(true)); check(await at(page, 'level') && await page.evaluate(() => __ed.ED.depth === 1 && __ed.ED.hero.character === 'codex' && window.__mark === 2) && a0 === mine, 'NEW GAME from there: depth 1, on the same page, the playground no longer in the address', 'NEW GAME, the address ' + a0);
  const home = () => page.waitForFunction(() => !window.__mark && window.__ed && !__ed.PG.state, null, { timeout: 60000 }).then(() => true, () => false), again = () => page.evaluate(() => { window.__mark = 3; });
  await page.goBack().catch(() => {}); await home(); const b = await at(page, 'gallery') && await says(page); check(b && !b.pg && b.reel === 'playground' && b.item === 'yard' && b.at === mine + '#gallery/playground/yard', 'the browser\'s Back: the home again, in the Gallery, at the place he went in from', 'Back: ' + JSON.stringify(b));
  await key('Escape', 300); const a1 = await at(page, 'title') && await his(); check(a1 === mine, 'and on to the title: the address says nothing of the Gallery either', 'at the title the address is ' + a1);
  const enter = async () => { await page.evaluate(() => { __ed.game.go('gallery', { reel: 'playground', item: 'side' }); }); await at(page, 'gallery'); await page.waitForTimeout(200); await key('Enter'); return at(page, 'playground'); };
  const in2 = await enter(); await again(); await page.goBack().catch(() => {}); const h2 = await home() && await at(page, 'gallery'); await page.goForward().catch(() => {}); const f2 = await page.waitForFunction(() => window.__ed && __ed.PG.state, null, { timeout: 60000 }).then(() => at(page, 'playground'), () => false); check(in2 && h2 && f2 && (await says(page)).pg.place === 'side', 'in again by the side course, Back from inside it, and Forward: the side course', 'in ' + in2 + ', Back ' + h2 + ', Forward ' + f2);
  await page.evaluate(() => { __ed.PG.pauseRows().at(-1)[1](); }); await at(page, 'gallery'); await page.evaluate(() => __ed.startGame(true)); await at(page, 'level'); await again(); await page.reload(); const r2 = await home() && await at(page, 'title'); check(r2 && await his() === mine, 'out of it and in depth 1, the page loaded again opens the title, on the home, as it would had he never been in', 'loaded again in depth 1: ' + JSON.stringify(await says(page)));
  check(!errors.length, 'no page error on the way', errors.slice(0, 3).join(' | ')); await close();
}

if (on(6)) {
  console.log('6. the door, when the file does not come');
  const { page, errors, close } = await tab(), key = async (k, ms = 150) => { await page.keyboard.press(k); await page.waitForTimeout(ms); }, told = 'THE PLAYGROUND CAN\'T BE REACHED NOW';
  /** in by the door (five seconds on: what was said of the last try is gone), and so long at it. sent: the wait is for that many requests, seen from here (a page on its way to another answers no question) */
  const enter = async (ms, sent = 0) => { const n = await page.evaluate(() => { __ed.game.advance(5); window.__drawn.clear(); return window.__went; }); asked.length = 0; await page.keyboard.press('Enter'); if (sent) for (let i = 0; i < 400 && asked.length < sent; i++) await page.waitForTimeout(50); else await page.waitForFunction(k => window.__went > k, n, { timeout: 20000 }).catch(() => {}); await page.waitForTimeout(ms); };
  const now = () => Promise.race([page.evaluate(says => ({ mode: __ed.ED.mode, item: __ed.GAL.cur, told: window.__drawn.has(says), at: location.hash, same: window.__mark === 1, up: !!(document.getElementById('e3-boot') || { getClientRects: () => [] }).getClientRects().length }), told).catch(e => ({ gone: e.message.split('\n')[0] })), page.waitForTimeout(5000).then(() => ({ gone: 'no answer' }), () => ({ gone: 'no page' }))]);
  /** a press on the button, where it is (Playwright's own click waits for a frame, and WebKit draws none while a page is on its way) */
  const press = async () => { const q = await page.evaluate(() => { const b = document.querySelector('#e3-boot button'), r = b && b.getBoundingClientRect(); return r && [r.x + r.width / 2, r.y + r.height / 2]; }).catch(() => null); if (q) await page.mouse.click(...q); };
  /** he is in the Gallery, at the side course, on the page he never left, and half a second later still is (the Esc that took him there has not taken him on) */
  const back = async (what, word) => { await at(page, 'gallery', 15000); await page.waitForTimeout(500); const s = await now(); check(s.mode === 'gallery' && s.item === 'side' && s.same && !s.at && !s.up && s.told === !!word, what + ': he is in the Gallery, the game with him' + (word ? `, and told so ("${word}")` : ''), what + ': ' + JSON.stringify(s)); };
  await page.goto(SITE + '/g/game.html'); await at(page, 'title'); await page.evaluate(() => { const t = My3D2dge.font.text; window.__drawn = new Set(); My3D2dge.font.text = function (g, s, ...a) { window.__drawn.add(String(s)); return t.call(this, g, s, ...a); };   // (what is written on the screen since the last press)
    window.__went = 0; __ed.game.hook('enter', name => { if (name === 'playside') window.__went++; }); window.__mark = 1; __ed.game.go('gallery', { reel: 'playground', item: 'side' }); }); await at(page, 'gallery');
  await page.context().setOffline(true); await enter(300); await back('no connection, and the browser knows', told); await page.context().setOffline(false); await page.waitForTimeout(100);
  line = 'dead'; await enter(500); await back('a line that is gone, though the browser says it is there', told); line = 'mute';
  await enter(700); const s1 = await page.evaluate(() => { const el = document.getElementById('e3-boot'), b = el && el.querySelector('button'); return el && b && [__ed.ED.mode, el.querySelector('span').textContent, b.textContent, b.getBoundingClientRect().height >= 44, location.hash]; }); check(JSON.stringify(s1) === '["door","The playground is on its way","Back to the Gallery",true,""]', 'no answer: the screen says what is on its way, with a button back', 'no answer: ' + JSON.stringify(s1));
  await key('Escape'); await back('no answer, and Esc'); await enter(400); await press(); await back('no answer, and the button'); await enter(200); await page.evaluate(() => { __ed.game.input.tap('cancel'); }); await back('no answer, and ○'); await enter(200); await page.evaluate(() => { __ed.game.advance(10.5); }); await back('no answer for ten seconds, by himself', told);
  line = 'late'; await enter(600, 2); await key('Escape', 400); await back('it says that it is there and then no more, and Esc'); check(asked.length === 2 && asked[1][0] === 'GET', 'the load he waited for had begun, and was ended', 'asked for: ' + JSON.stringify(asked)); line = 'up';
  // the file, as far as the home and no further: its own splash has the way back then
  const word = '<script>window.__play && __play.come && __play.come("emberdeep");</script>'; let let_ = null; hold = { at: html.indexOf(word) + word.length, go: new Promise(r => { let_ = r; }) }; await enter(100, 2); const up = await page.waitForFunction(() => !window.__mark && document.querySelector('#e3-boot button'), null, { timeout: 60000 }).then(() => true, () => false); await press();
  const g = await at(page, 'gallery') && await page.evaluate(() => ({ item: __ed.GAL.cur, at: location.hash })); let_(); hold = null; check(up && g && g.item === 'side' && g.at === '#gallery/playground/side' && await page.evaluate(() => !__ed.PG.state && !__play.failed), 'a file that stops half way, once the home is in: the same button, and the home opens in the Gallery, at the place he was going to', 'half a file: ' + up + ' ' + JSON.stringify(g));
  await key('Enter'); check(await at(page, 'playground') && (await says(page)).pg.place === 'side' && !errors.length, 'and with the line there again he goes in', 'then: ' + JSON.stringify(await says(page)) + ' ' + errors.slice(0, 2)); await close();
  // the page loaded again while the file is still on its way: Firefox ends the first there and then, and what that opened (the list) won over the second. (more: Chromium reads the second from what is still coming for the first)
  { const { page, close } = await tab(); let more = null; hold = { at: html.indexOf('__play.read('), go: new Promise(r => { more = r; }) }; page.goto(SITE + '/g/game.html').catch(() => {}); await page.waitForTimeout(2500); hold = null; const r = page.reload().catch(() => {}); await page.waitForTimeout(800); more(); await r; const ok = await at(page, 'title'); check(ok && await page.evaluate(() => !location.search), 'the home loaded again while it is still on its way: the title', 'loaded again half way: ' + await page.evaluate(() => location.href)); await close(); }
}

if (on(6) && !other) {   // (no phone in the others: Playwright's Firefox has none, and WebKit no full screen)
  console.log('6. the door, by a finger, in full screen');
  const { page, errors, close } = await tab({ phone: true }), full = () => page.evaluate(() => !!document.fullscreenElement), tap = async (x, y) => { await page.touchscreen.tap(x, y); await page.waitForTimeout(500); }, bar = async word => { const p = await page.evaluate(w => { const b = [...document.querySelectorAll('button')].find(b => b.textContent.trim() === w && b.getClientRects().length), r = b && b.getBoundingClientRect(); return r && [r.x + r.width / 2, r.y + r.height / 2]; }, word); if (p) await tap(...p); return !!p; };
  await page.goto(FILE); await at(page, 'title'); await page.evaluate(() => { addEventListener('pointerup', () => My3D2dge.current.fullscreen.enter(true), { once: true }); }); await tap(20, 200); const f0 = await full();   // (as the title's own rows do on a phone, whichever is tapped)
  await page.evaluate(() => __ed.game.go('gallery', { reel: 'playground' })); await at(page, 'gallery'); await page.waitForTimeout(400); const pressed = await bar('Play'), inside = await at(page, 'playground'), f1 = await full(); await tap(300, 300); const f2 = await full();
  check(f0 && pressed && inside && !f1 && f2, 'the bar\'s Play opens the yard; a page\'s end leaves full screen, and his first touch there is full screen again', 'by a finger: ' + JSON.stringify({ f0, pressed, inside, f1, f2 }));
  await page.evaluate(() => document.exitFullscreen()); await page.reload(); await at(page, 'playground'); await tap(300, 300); check(!(await full()) && !errors.length, 'and once: he leaves it, loads the page again, and a touch is only a touch', 'full screen came back unasked ' + errors.slice(0, 2)); await close();
}

if (on(7)) {
  console.log('7. the addresses');
  for (const [address, place, hero, version, url] of [['#playground', 'yard'], ['#playground/side', 'side'], ['#playground/yard/codex/game', 'yard', 'codex', 'game'], ['#playground/yard/wanderer/new/vault', 'yard', 'wanderer', 'new'], ['?play=emberdeep#playground/side/dan', 'side', 'dan'], ['?play=playground', 'yard', null, null, '#playground'],
    ['?play=playground&lang=en#playground/side', 'side', null, null, '?lang=en#playground/side'], ['?play=moves#yard', 'yard', null, null, '#playground/yard'], ['?play=moves#side', 'side', null, null, '#playground/side']]) {
    const { page, errors, close } = await tab(); await page.goto(FILE + address); const ok = await at(page, 'playground'), s = ok && await says(page), there = !address.endsWith('/vault') || (ok && await page.evaluate(() => { const M = __ed.PG.inYard.mover, [x, y] = __ed.PG.spots.vault; return Math.hypot(M.x - x, M.y - y) < 12; }));
    check(ok && s.pg.place === place && (!hero || s.pg.hero === hero) && (!version || s.pg.version === version) && s.at === (url || address) && there && !errors.length, `${address}: ${place === 'yard' ? 'the yard' : 'the side course'}${hero ? ', ' + hero : ''}${version ? ', ' + version : ''}${url ? ' (' + url + ')' : ''}`, `${address}: ` + JSON.stringify(s) + ' ' + errors.slice(0, 2).join(' | ')); await close();
  }
  { const { page, close } = await tab(); await page.goto(FILE + '?play=moves'); const s = await at(page, 'gallery') && await says(page); check(s && s.reel === 'playground' && !s.pg && s.at === '#gallery/playground', '?play=moves: the Gallery at the playground, on the home', '?play=moves: ' + JSON.stringify(s)); await close(); }
  { const { page, close } = await tab(); await page.goto(FILE); await at(page, 'title'); await page.evaluate(() => { location.hash = 'playground/side'; }); check(await at(page, 'playground'), 'the address turned to #playground/side by hand, on the home: it opens there'); await close(); }
}

if (on(8)) {
  console.log('8. a session, a round');
  const { page, errors, close } = await tab(), key = async (k, ms = 250) => { await page.keyboard.press(k); await page.waitForTimeout(ms); };
  await page.goto(FILE + '?record=1#gallery/playground/side'); const up = await at(page, 'gallery') && await whole(page); await page.waitForTimeout(500); await key('Enter', 600); const inside = await at(page, 'playground'); await page.waitForTimeout(700); await page.keyboard.down('ArrowRight'); await page.waitForTimeout(700); await page.keyboard.up('ArrowRight'); await page.waitForTimeout(300);
  const r = await page.evaluate(() => ({ on: My3D2dge.session.recording, at: location.search + location.hash, json: My3D2dge.session.save() })), file = join(out, 'session.json'), S = JSON.parse(r.json); writeFileSync(file, r.json); await close();
  check(up && inside && r.on && S.frames.length > 60 && S.href.endsWith('?record=1#gallery/playground/side') && r.at === '?record=1#gallery/playground/side' && !errors.length, `recorded from the play file's root, the page is whole: the Gallery, the side course and a walk there are one session (${S.frames.length} frames)`, 'the session: ' + JSON.stringify({ up, inside, on: r.on, at: r.at, frames: S.frames.length, errors: errors.slice(0, 2) }));
  const back = spawnSync(process.execPath, ['tools/replay.mjs', file, '--out', join(out, 'replay'), '--log', '__ed.PG.state().place'], { encoding: 'utf8' }); check(back.status === 0 && /all matched/.test(back.stdout) && / = "side"/.test(back.stdout) && back.stdout.includes(FILE + '?record=1#gallery/playground/side'), 'and it replays on the play file, every checksum matched, to the side course', (back.stdout + back.stderr).trim().split('\n').slice(-6).join(' | '));
  const h = await tab(); await h.page.goto(SITE + '/hub'); const f = h.page.frames().find(q => /aihub=1/.test(q.url())), ok = !!f && await f.waitForFunction(() => window.__ed && __ed.ED && __ed.ED.mode === 'hub', null, { timeout: 90000 }).then(() => true, () => false), w = ok && await f.evaluate(() => ({ active: AIHub.active, whole: !!__ed.PG.state, failed: __play.failed }));
  check(ok && w.active && !w.whole && !w.failed && !h.errors.length, 'opened for a round, the file is its home, whatever its address says', 'for a round: ' + JSON.stringify(w) + ' ' + h.errors.slice(0, 2).join(' | ')); await h.close();
}

await browser.close(); server.close(); server.closeAllConnections();
console.log(failures.length ? `${failures.length} FAILED:\n  ` + failures.join('\n  ') : 'title-test: all passed');
process.exit(failures.length ? 1 : 0);
