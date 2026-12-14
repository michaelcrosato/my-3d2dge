// Emberdeep's 52in1 round, controlled (docs/HANDOFF-52IN1.md, Part C-2; src/emberdeep/98-hub.js): examples/emberdeep.html
// in the scripted hub (tools/fixtures/hub-host.html: 52in1's own bridge and round, no latency, nothing moving but what
// the test does), in Chromium, served from the repository's root.
//   1. straight into the round: each copy opens into depth 1 with no key pressed, readies by itself, and its boot leaves
//      the composing of the deep out; the hero's skill point is spent (slot 1 holds a skill)
//   2. the same start: two copies of seed 7 build the same depth 1 (hero included), seed 8 another; ?hubtest=round&seed=7
//      offline builds seed 7's; outside a session the depth's seed is as before ('emberdeep:1:1') and the play file's
//      Emberdeep has no client; depth 2 the same on both copies after one of them fought (its combat rolls drawn)
//   3. the countdown: keys and clicks on the card and in the 3-2-1 leave the hero where he was; a key held through it
//      moves him at GO; the depth's card waits whole through the hub's card, for the 3-2-1
//   4. a fall: no death panel; 3 s (the wall clock) later he stands at the depth's entrance, alive, one fall counted, with
//      the potions he had
//   5. nothing leaves: Escape, a lost focus, a hidden page, T and the touch Menu open nothing (the touch bar, turned on,
//      has the bag and the map but no Menu or Portal); nothing is saved
//   6. the finish: a fall in the King's fight, then his fall: one result with a time, stats (one fall) and awards (no
//      Unbroken); after it a dodge is dropped but M still mutes and Escape still closes the bag, and the waystone, awake
//      with no word, takes him nowhere
//   7. time-up: the score goes within 50 ms, as hubScore says, and the banner shows
//   8. the end: nothing sent after it, the sound muted, the loop stopped
//   --measure: the round's length with the autopilot (TUNING.md, The round): ?hubtest=round,bot&seed=S offline, on a
//      virtual clock (performance.now, Date.now and the frames move only as the test steps them, Math.random seeded, no
//      sound: the same seed plays the same run), each seed to the King's fall; the median against hub:session-minutes.
//      --rush: an autopilot that takes each waystone as soon as it is open (the race's other way: farm, or rush)
//   node tools/ed-hub-test.mjs [--measure [--seeds 1,2,3,4,5] [--cap 1500] [--rush]] [-v]      (run node tools/build.mjs first)
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, mkdirSync } from 'node:fs';
import { join, extname } from 'node:path';
import { root } from './engine-lib.mjs';

const args = process.argv.slice(2), opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const MEASURE = args.includes('--measure'), VERBOSE = args.includes('-v'), PAGE = '/examples/emberdeep.html';
if (!existsSync(join(root, 'examples/emberdeep.html'))) { console.error('examples/emberdeep.html is not built: node tools/build.mjs'); process.exit(2); }
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png' };
const server = createServer((req, res) => {
  const file = join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (!file.startsWith(root) || !existsSync(file) || !statSync(file).isFile()) { res.writeHead(404); res.end('not found'); return; }
  res.writeHead(200, { 'content-type': TYPES[extname(file)] || 'application/octet-stream', 'cache-control': 'no-store' }); res.end(readFileSync(file));
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const BASE = 'http://127.0.0.1:' + server.address().port;
mkdirSync(join(root, 'check-output'), { recursive: true });   // (the screenshots: check-output/ed-hub-*.png)
const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
const problems = [], t0 = Date.now();
const check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail && (!ok || VERBOSE) ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const until = async (fn, ms, every = 50) => { const end = Date.now() + ms; for (;;) { const v = await fn().catch(() => null); if (v) return v; if (Date.now() > end) return null; await sleep(every); } };

// every frame: the boot screen's rows as they are written (its steps), and the page's errors
function watchBoot() {
  window.__bootRows = []; window.__errs = [];
  addEventListener('error', e => window.__errs.push(e.message));
  // the hub's time-up, as it reaches the copy: was the result sent in the same task, before any frame was drawn?
  // (a listener added after the page's scripts runs after the client's, in the same dispatch: the same task)
  if (/[?&]aihub=/.test(location.search)) addEventListener('DOMContentLoaded', () => addEventListener('message', e => { const m = e.data; if (m && m.aihub === 1 && m.type === 'time-up') { const S = window.My3D2dge && My3D2dge.Hub && My3D2dge.Hub.session; window.__tu = { at: performance.now(), reported: !!(S && S.reported), outcome: S && S.outcome }; } }));
  new MutationObserver(ms => { for (const m of ms) for (const n of m.addedNodes) if (n.nodeType === 1 && n.parentElement && n.parentElement.classList.contains('e3-sys')) window.__bootRows.push(n.textContent); })
    .observe(document, { childList: true, subtree: true });
}
/** a round in the scripted hub: { tab, frames, close } once every copy is ready (nothing released) */
async function host(seed, n, game = PAGE) {
  const context = await browser.newContext({ viewport: { width: n > 1 ? 1280 : 960, height: n > 2 ? 860 : 600 } });
  await context.addInitScript(watchBoot);
  const tab = await context.newPage(), warnings = [], errors = [];
  tab.on('console', m => { if (m.text().startsWith('[AIHub]')) warnings.push(m.text()); }); tab.on('pageerror', e => errors.push(e.message));
  await tab.goto(`${BASE}/tools/fixtures/hub-host.html?game=${encodeURIComponent(game)}&players=${n}&mode=parallel&seed=${seed}`);
  const ready = await until(() => tab.evaluate(() => window.host && host.ready && host.ready()), 40000, 100);
  const frames = await Promise.all((await tab.$$('iframe')).map(h => h.contentFrame()));
  return { tab, frames, ready: !!ready, warnings, errors, close: () => context.close(),
    posts: i => tab.evaluate(i => host.cells[i].posts.map(m => ({ type: m.type, at: m.at, time: m.time, score: m.score, stats: m.stats, awards: m.awards })), i) };
}
const ed = (f, fn, arg) => f.evaluate(fn, arg);
const key = (f, code, type) => f.evaluate(([code, type]) => {
  const t = document.activeElement && document.activeElement !== document.documentElement ? document.activeElement : document.body;
  for (const k of type ? [type] : ['keydown', 'keyup']) t.dispatchEvent(new KeyboardEvent(k, { code, key: code.length === 4 && code.startsWith('Key') ? code[3].toLowerCase() : code === 'Space' ? ' ' : code, bubbles: true, cancelable: true }));
}, [code, type]);
const click = f => f.evaluate(() => { const c = document.getElementById('screen'), r = c.getBoundingClientRect(), o = { bubbles: true, cancelable: true, button: 0, pointerId: 1, pointerType: 'mouse', isPrimary: true, clientX: r.x + r.width * .7, clientY: r.y + r.height * .4 };
  c.dispatchEvent(new PointerEvent('pointerdown', o)); c.dispatchEvent(new MouseEvent('mousedown', o)); c.dispatchEvent(new PointerEvent('pointerup', o)); c.dispatchEvent(new MouseEvent('mouseup', o)); });
const hero = f => ed(f, () => { const h = __ed.ED.hero; return { x: h.x, y: h.y, act: h.act && h.act.name, dodgeT: h.dodgeT, alive: h.alive, dead: h.dead }; });
const hubOf = f => ed(f, () => { const S = __ed.HUB, R = __ed.ED.round; return { phase: S.phase, now: S.now, reported: S.reported, ended: S.ended, round: R && { fp: R.fp, fps: R.fps, falls: R.falls, done: R.done, timeUp: R.timeUp, at: R.at } }; });

async function controlled() {
  console.log('1. straight into the round; 2. the same start; 3. the countdown (seed 7, 2 copies)');
  const A = await host(7, 2), [f0, f1] = A.frames;
  check('the scripted hub readies both copies', A.ready);
  const s0 = await Promise.all(A.frames.map(f => ed(f, () => ({ scene: __ed.game.sceneName, mode: __ed.ED.mode, depth: __ed.ED.depth, hero: __ed.ED.hero && __ed.ED.hero.character, phase: __ed.HUB.phase, boot: window.__bootRows.slice(), errs: window.__errs.slice() }))));
  check('each copy opens straight into depth 1 of the round, the Wanderer, with no title', s0.every(s => s.scene === 'level' && s.mode === 'level' && s.depth === 1 && s.hero === 'wanderer' && s.phase === 'card'), JSON.stringify(s0.map(s => [s.scene, s.mode, s.depth, s.hero, s.phase])));
  const readies = await Promise.all([0, 1].map(i => A.posts(i)));
  check('each copy readied once, with no key pressed', readies.every(p => p.filter(m => m.type === 'ready').length === 1), readies.map(p => p.map(m => m.type).join(',')).join(' | '));
  check('the boot measured the monsters\' reach and left the composing of the deep out', s0.every(s => s.boot.some(r => /reach/i.test(r)) && !s.boot.some(r => /Composing/i.test(r))), JSON.stringify(s0[0].boot.filter(r => /^\s+\d/.test(r))));
  const kit = await Promise.all(A.frames.map(f => ed(f, () => ({ pts: __ed.ED.hero.pts.skill, slots: __ed.ED.hero.slots.slice() }))));
  check('the hero\'s skill point is spent before the clock runs (slot 1 holds a skill), the same on both copies', kit.every(k => k.pts === 0 && !!k.slots[2]) && JSON.stringify(kit[0]) === JSON.stringify(kit[1]), JSON.stringify(kit));
  const fp = await Promise.all(A.frames.map(f => ed(f, () => __ed.ED.round.fp)));
  check('two copies of seed 7 build the same start (depth 1, its foes and drops, the hero)', fp[0] && fp[0] === fp[1], fp.join(' '));

  // 3. the countdown: on the card, then in the 3-2-1, presses and clicks move nothing; KeyD held through it moves him at GO
  const p0 = await hero(f0);
  for (const c of ['KeyD', 'KeyJ', 'Space', 'KeyT', 'Escape']) await key(f0, c);
  await click(f0); await sleep(2500);   // (a hub's card lasts as long as it does: 52in1's harness holds it 10 s)
  const p1 = await hero(f0);
  await A.tab.evaluate(() => host.release());
  await until(() => ed(f0, () => __ed.HUB.phase === 'countdown' && __ed.HUB.now < -1.5), 5000);
  const card = await ed(f0, () => ({ t: +__ed.UI.cardT.toFixed(2), dur: __ed.UI.card && __ed.UI.card.dur, title: __ed.UI.card && __ed.UI.card.title, now: +__ed.HUB.now.toFixed(2) }));
  for (const c of ['KeyJ', 'Space', 'KeyW']) await key(f0, c);
  await click(f0); await sleep(300);
  const p2 = await hero(f0), cd = await hubOf(f0);
  await key(f0, 'KeyD', 'keydown');
  await until(() => ed(f0, () => __ed.HUB.now > .7), 6000);
  const p3 = await hero(f0); await key(f0, 'KeyD', 'keyup');
  const still = (a, b) => Math.hypot(a.x - b.x, a.y - b.y) < .01 && !b.act && b.dodgeT <= 0;
  check('on the card, keys and a click leave the hero where he was', still(p0, p1), JSON.stringify([p0, p1]));
  check('in the 3-2-1, keys and a click leave him where he was', still(p0, p2) && cd.now < 0, JSON.stringify([p2, cd.phase, cd.now && cd.now.toFixed(2)]));
  check('KeyD held through the 3-2-1 moves him once it says GO', Math.hypot(p3.x - p0.x, p3.y - p0.y) > 4, `moved ${Math.hypot(p3.x - p0.x, p3.y - p0.y).toFixed(1)} px`);
  check('the depth\'s card waited whole through the hub\'s card: most of it is left in the 3-2-1', !!card.title && card.t > card.dur - .34 - (3 + card.now) - .5, JSON.stringify(card));

  // 2, each depth: copy 0 fights (its combat rolls drawn), then both go down to depth 2
  await ed(f0, () => __ed.bot(true)); await sleep(2000); await ed(f0, () => __ed.bot(false));
  await ed(f0, () => { for (const m of __ed.ED.foes.filter(m => m.alive && !m.boss).slice(0, 4)) { m.spawnT = 0; __ed.dealDamage(m, { amount: 1e9, var: 0, crit: false, statusChance: 0, src: __ed.ED.hero }); } });   // (their loot rolls draw the combat stream)
  await sleep(300);
  const kills = await ed(f0, () => __ed.ED.round.kills);
  await Promise.all(A.frames.map(f => ed(f, () => __ed.descend(2))));
  const d2 = await Promise.all(A.frames.map(f => until(() => ed(f, () => __ed.ED.depth === 2 && __ed.ED.mode === 'level' && __ed.ED.round.fps[2]), 8000)));
  check('depth 2 is the same on both copies after one of them fought', d2[0] && d2[0] === d2[1] && kills > 0, `${d2.join(' ')} (copy 0 slew ${kills})`);

  // 4. a fall (copy 1, depth 2)
  console.log('4. a fall; 5. nothing leaves (copy 1)');
  const L = await ed(f1, () => { const h = __ed.ED.hero; h.inv = 0; h.potions = 1; __ed.dealDamage(h, { amount: 1e9, var: 0, crit: false, statusChance: 0 }); return { dead: h.dead, start: __ed.ED.L.start, t: performance.now(), max: h.maxPotions }; });
  await sleep(1500);
  const mid = await ed(f1, () => ({ death: __ed.UI.isOpen('death'), dead: __ed.ED.hero.dead, modal: __ed.UI.modal }));
  const rose = await until(() => ed(f1, () => __ed.ED.hero.alive && !__ed.ED.hero.dead && { t: performance.now(), x: __ed.ED.hero.x, y: __ed.ED.hero.y, potions: __ed.ED.hero.potions, hp: __ed.ED.hero.hp / __ed.ED.hero.maxHp }), 8000, 20);
  const falls = await ed(f1, () => __ed.ED.round.falls);
  check('a fall opens no death panel, and the world runs on', L.dead && !mid.death && !mid.modal && mid.dead, JSON.stringify(mid));
  check('3 s later (the wall clock) he rises at the depth\'s entrance, one fall counted', !!rose && rose.t - L.t >= 2950 && Math.hypot(rose.x - L.start.x, rose.y - L.start.y) < 2 && falls === 1,
    rose ? `after ${((rose.t - L.t) / 1000).toFixed(2)} s at ${(Math.hypot(rose.x - L.start.x, rose.y - L.start.y)).toFixed(1)} px from the entrance, falls ${falls}` : 'he never rose');
  check('he rises with full life and the potions he had (a fall refills none)', !!rose && rose.hp === 1 && rose.potions === 1 && L.max > 1, JSON.stringify([rose && { hp: rose.hp, potions: rose.potions }, L.max]));

  // 5. nothing leaves the round (copy 1, in play); the touch bar turned on (headless Chromium has no coarse pointer)
  await ed(f1, () => { __ed.CONTROL.touch = 'on'; __ed.applyControls(false); }); await sleep(150);
  await key(f1, 'Escape'); await sleep(150);
  await ed(f1, () => { dispatchEvent(new Event('blur')); Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange')); delete document.hidden; });
  await key(f1, 'KeyT'); await ed(f1, () => __ed.game.input.press('Act:pause')); await sleep(400); await ed(f1, () => __ed.game.input.release('Act:pause'));
  await ed(f1, () => __ed.saveGame()); await sleep(1200);
  const left = await ed(f1, () => { const keys = []; for (let i = 0; i < localStorage.length; i++) keys.push(localStorage.key(i)); return { stack: __ed.UI.stack.map(s => s.id), portal: !!__ed.ED.L.portal, act: __ed.ED.hero.act && __ed.ED.hero.act.name, mode: __ed.ED.mode, scene: __ed.game.sceneName, saves: keys.filter(k => /^my3d2dge:ed:save/.test(k)), bar: [...document.querySelectorAll('.ed-touch-bar [data-act]')].map(b => b.dataset.act) }; });
  check('Escape, a lost focus, a hidden page, T and the touch Menu open nothing, and he stays in the round', !left.stack.length && !left.portal && left.act !== 'portal' && left.mode === 'level' && left.scene === 'level', JSON.stringify(left));
  check('the touch bar has the bag and the map, and no Menu or Portal', left.bar.includes('bag') && left.bar.includes('map') && !left.bar.includes('pause') && !left.bar.includes('portal'), JSON.stringify(left.bar));
  check('nothing is saved (the storage is the hub\'s, and stays empty of saves)', !left.saves.length, left.saves.join(', '));

  // 6. the finish (copy 0): depth 5, the King slain
  console.log('6. the finish (copy 0)');
  await ed(f0, () => __ed.descend(5));
  await until(() => ed(f0, () => __ed.ED.depth === 5 && __ed.ED.mode === 'level' && !!__ed.ED.boss), 8000);
  // a fall in his fight (the King woken, half his life taken, then the hero felled): he keeps his wounds
  await ed(f0, () => { const h = __ed.ED.hero, B = __ed.ED.boss; h.x = B.x - 60; h.y = B.y + 30; h.vx = h.vy = 0; h.inv = 1e9; __ed.game.cam.snap = true; });
  await until(() => ed(f0, () => !__ed.ED.boss.dormant && __ed.ED.boss.woke), 6000);
  await ed(f0, () => { const h = __ed.ED.hero, B = __ed.ED.boss; B.hp = B.maxHp * .5; h.inv = 0; __ed.dealDamage(h, { amount: 1e9, var: 0, crit: false, statusChance: 0, src: B }); });
  const kept = await until(() => ed(f0, () => __ed.ED.hero.alive && !__ed.ED.hero.dead && { B: +(__ed.ED.boss.hp / __ed.ED.boss.maxHp).toFixed(3), falls: __ed.ED.round.falls }), 8000, 50);
  check('a fall in the King\'s fight: he rises, and the King keeps his wounds', !!kept && kept.B <= .5 && kept.falls === 1, JSON.stringify(kept));
  await ed(f0, () => { const B = __ed.ED.boss; B.spawnT = 0; __ed.dealDamage(B, { amount: 1e12, var: 0, crit: false, statusChance: 0, src: __ed.ED.hero }); });
  const res = await until(async () => { const p = await A.posts(0); return p.some(m => m.type === 'result') && p; }, 6000);
  const r0 = res ? res.filter(m => m.type === 'result') : [];
  check('the King\'s fall sends one result: a time, the stats (one fall) and the awards (no Unbroken)', r0.length === 1 && r0[0].time > 0 && r0[0].stats && Object.keys(r0[0].stats).length === 4 && Object.values(r0[0].stats)[2] === 1 && Array.isArray(r0[0].awards) && r0[0].awards.length === 1, JSON.stringify(r0));
  const woke = await ed(f0, () => !!(__ed.ED.L.exit && __ed.ED.L.exit.open && __ed.ED.L.leaving));
  check('his waystone is awake at once, so the depth says nothing of it waking', woke);
  const h0 = await ed(f0, () => { const h = __ed.ED.hero, x = __ed.ED.L.exit; h.dodgeT = 0; return { dodges: h.dodges, exit: x && { x: x.x, y: x.y }, muted: __ed.game.audio.muted }; });
  await key(f0, 'Space'); await sleep(250);
  const h1 = await ed(f0, () => ({ dodges: __ed.ED.hero.dodges, dodgeT: __ed.ED.hero.dodgeT }));
  check('after the result a press that acts in the world is dropped (Space dodges no more)', h1.dodges === h0.dodges && h1.dodgeT <= 0, JSON.stringify([h0.dodges, h1]));
  await key(f0, 'KeyM'); await sleep(150);
  const m1 = await ed(f0, () => __ed.game.audio.muted);
  await key(f0, 'KeyI'); await sleep(250);
  const bag = await ed(f0, () => __ed.UI.stack.map(s => s.id));
  await key(f0, 'Escape'); await sleep(250);
  const shut = await ed(f0, () => __ed.UI.stack.map(s => s.id));
  await key(f0, 'KeyM'); await sleep(150);
  check('after the result M still mutes, and I opens the bag and Escape closes it', m1 !== h0.muted && bag.includes('inventory') && !shut.length, JSON.stringify({ muted: [h0.muted, m1], bag, shut }));
  if (h0.exit) await ed(f0, x => { const h = __ed.ED.hero; h.x = x.x; h.y = x.y; h.vx = h.vy = 0; }, h0.exit);
  await sleep(2000);
  const after = await ed(f0, () => ({ depth: __ed.ED.depth, scene: __ed.game.sceneName, prompt: __ed.UI.prompt, done: __ed.ED.round.done }));
  check('the King\'s waystone takes him nowhere once he finished', after.depth === 5 && after.scene === 'level' && after.done && !after.prompt, JSON.stringify(after));
  await f0.page().screenshot({ path: join(root, 'check-output/ed-hub-finish.png') }).catch(() => {});
  check('the scripted hub heard no client warning and no error', !A.warnings.length && !A.errors.length, [...A.warnings, ...A.errors].slice(0, 3).join(' | '));
  const issues = await A.tab.evaluate(() => host.issues());
  check('no protocol problems', !issues.length, JSON.stringify(issues).slice(0, 300));
  await A.close();

  // 2: seed 8, and offline, and outside a session
  const B = await host(8, 1), fp8 = await ed(B.frames[0], () => __ed.ED.round.fp); await B.close();
  check('seed 8 builds another start', fp8 && fp8 !== fp[0], `${fp8} against ${fp[0]}`);
  const ctx = await browser.newContext({ viewport: { width: 960, height: 600 } }), pg = await ctx.newPage(), perr = [];
  pg.on('pageerror', e => perr.push(e.message));
  await pg.goto(`${BASE}${PAGE}?hubtest=round&seed=7`);
  const off = await until(() => pg.evaluate(() => window.__ed && __ed.ED.round && __ed.ED.round.fp), 30000);
  check('?hubtest=round&seed=7 offline builds seed 7\'s start', off === fp[0], `${off} against ${fp[0]}`);
  await pg.goto(`${BASE}${PAGE}`);
  const plain = await until(() => pg.evaluate(() => window.__ed && __ed.game.sceneName === 'title' && { tag: __ed.ED.seedTag, round: __ed.ED.round, hub: __ed.HUB.active, client: !!window.AIHub, active: window.AIHub && AIHub.active, same: __ed.recipe(1, 1).seed === __ed.RNG('emberdeep:1:1').int(1, 2e9) }), 30000);
  check('outside a session the depth\'s seed is as before (emberdeep:1:1), no round, the client there and inactive', !!plain && plain.tag === '' && !plain.round && !plain.hub && plain.client && !plain.active && plain.same, JSON.stringify(plain));
  await pg.goto(`${BASE}/index.html`);
  const pf = await until(() => pg.evaluate(() => window.__ed && __ed.game.sceneName === 'title' && { client: typeof window.AIHub, hub: __ed.HUB.active, banner: document.documentElement.outerHTML.includes('aihub' + '-session ') }), 60000);
  check('the play file\'s Emberdeep has no client (and E.Hub is inert there)', !!pf && pf.client === 'undefined' && !pf.hub && !pf.banner, JSON.stringify(pf));
  check('no page error outside the round', !perr.length, perr.slice(0, 3).join(' | '));
  await ctx.close();

  // 7 and 8: time-up and the end (seed 9, 1 copy)
  console.log('7. time-up; 8. the end');
  const C = await host(9, 1), [g] = C.frames;
  await C.tab.evaluate(() => host.release());
  await until(() => ed(g, () => __ed.HUB.now > 1.5), 8000);
  await ed(g, () => __ed.bot(true)); await sleep(2500);
  const up = await C.tab.evaluate(async () => {
    const c = host.cells[0], n = c.posts.length, at = performance.now(); host.timeUp();
    for (let i = 0; i < 100 && !c.posts.slice(n).some(m => m.type === 'result'); i++) await new Promise(r => setTimeout(r, 5));
    const m = c.posts.slice(n).find(m => m.type === 'result'); return m ? { after: m.at - at, time: m.time, score: m.score, stats: m.stats } : null;
  });
  const sc = await ed(g, () => ({ best: __ed.ED.round.best, now: __ed.hub.score().score, timeUp: __ed.ED.round.timeUp, tu: window.__tu }));
  check('time-up: the score goes in the same task as the hub\'s time-up (no frame needed), as hubScore says, with no time', !!up && sc.tu && sc.tu.reported === true && up.time === undefined && up.score === sc.now && up.stats,
    JSON.stringify([up, sc]));
  check('time-up: the hub hears it within 50 ms of calling it (250 with the copy drawing: one page, one thread)', !!up && up.after <= 250, up ? up.after.toFixed(1) + ' ms' : 'no result');
  check('time-up: the round is over for this copy (its banner)', sc.timeUp);
  await g.page().screenshot({ path: join(root, 'check-output/ed-hub-timeup.png') }).catch(() => {});
  const over = await until(() => ed(g, () => __ed.HUB.phase === 'over'), 8000);
  const e0 = await ed(g, () => ({ time: __ed.game.time, muted: __ed.game.audio.muted })), n0 = (await C.posts(0)).length;
  await sleep(1000);
  const e1 = await ed(g, () => ({ time: __ed.game.time })), n1 = (await C.posts(0)).length;
  check('the end: nothing sent after it, the sound muted, the loop stopped', !!over && n1 === n0 && e0.muted && e1.time === e0.time, JSON.stringify({ over: !!over, posts: [n0, n1], e0, e1 }));
  check('no client warning, no error in the time-up round', !C.warnings.length && !C.errors.length, [...C.warnings, ...C.errors].slice(0, 3).join(' | '));
  await C.close();
}

// ---------- --measure: the round's length with the autopilot, a virtual clock, seed by seed ----------
// (filmstrip's repeatable clock: time moves only as the test steps it, Math.random seeded, no sound, no controller, no GPU)
const repeatable = seed => {
  let rnd = seed >>> 0, now = 1000, id = 0;
  const due = new Map(), fixed = (obj, key, value) => Object.defineProperty(obj, key, { value, configurable: true, writable: true });
  Math.random = () => { rnd = (rnd + 0x6D2B79F5) >>> 0; let t = rnd; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  fixed(performance, 'now', () => now); Date.now = () => 1.7e12 + now;
  window.requestAnimationFrame = f => { due.set(++id, f); return id; }; window.cancelAnimationFrame = i => { due.delete(i); };
  fixed(navigator, 'getGamepads', () => []); fixed(navigator, 'gpu', undefined);
  window.AudioContext = window.webkitAudioContext = undefined;
  window.__vt = { frame(n = 1) { for (let i = 0; i < n; i++) { now += 1000 / 60; const run = [...due.values()]; due.clear(); for (const f of run) f(now); } }, step(ms) { now += ms; } };
};
async function measure() {
  const SEEDS = opt('seeds', '1,2,3,4,5').split(',').map(Number), CAP = +opt('cap', 1500), RUSH = args.includes('--rush'), out = [];
  const minutes = +(/<meta name="hub:session-minutes" content="([\d.]+)">/.exec(readFileSync(join(root, 'examples/emberdeep.html'), 'utf8')) || [])[1];
  console.log(`--measure: the autopilot's round${RUSH ? ', rushing (each waystone as soon as it is open)' : ''}, seeds ${SEEDS.join(', ')} (a virtual clock: wall seconds are the hub's, game seconds the world's)`);
  for (const seed of SEEDS) {
    const context = await browser.newContext({ viewport: { width: 960, height: 600 } });
    await context.addInitScript(repeatable, seed);
    const page = await context.newPage(), errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(`${BASE}${PAGE}?hubtest=round,bot&seed=${seed}`);
    // the boot and depth 1, frame by frame, to its ready; then the local round's start (.5 s later on the real clock),
    // with no frame meanwhile, so GO lands on the same frame every run
    let fp = null; for (let i = 0; i < 2000 && !fp; i++) fp = await page.evaluate(() => { window.__vt.frame(); return window.__ed && __ed.ED.round && __ed.ED.round.fp; });
    await until(() => page.evaluate(() => __ed.HUB.phase === 'countdown'), 5000, 20);
    const res = await page.evaluate(([CAP, RUSH]) => {
      const g = __ed.game, ED = __ed.ED, BUS = __ed.BUS, H = __ed.HUB, M = { enter: {}, falls: [] };
      BUS.on('levelStart', e => { M.enter[e.L.depth] = +H.now.toFixed(1); }); BUS.on('heroDie', () => M.falls.push(ED.depth));
      g.stop(); const steps = Math.round(CAP * 120);
      for (let i = 0; i < steps && !ED.round.done; i++) {
        window.__vt.step(1000 / 120); g.advance(1 / 120);
        const h = ED.hero, L0 = ED.L; if (RUSH && h && h.bot && L0 && L0.exit && L0.exit.open) h.bot.total = 1e9;   // (the autopilot leaves once alive foes <= total x .4)
      }
      const h = ED.hero; return { done: ED.round.done && !ED.round.timeUp, wall: +H.now.toFixed(1), at: +ED.round.at.toFixed(1), game: +ED.round.game.toFixed(1), falls: ED.round.falls, fallsAt: M.falls, kills: ED.round.kills, level: h.level, depth: ED.depth, enter: M.enter, reported: H.outcome, errors: g.errors.slice(0, 2).map(e => e.where + ': ' + e.message) };
    }, [CAP, RUSH]);
    res.seed = seed; res.fp = fp; res.pageErrors = errors.slice(0, 2); out.push(res);
    const mmss = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
    console.log(`  seed ${seed}: ${res.done ? 'the King falls at ' + mmss(res.at) + ` (${res.at} s; ${res.game} s of game time)` : `not done in ${CAP} s (depth ${res.depth})`}, level ${res.level}, ${res.kills} kills, ${res.falls} fall${res.falls === 1 ? '' : 's'}${res.falls ? ' (depth ' + res.fallsAt.join(', ') + ')' : ''}; depths entered at ${Object.entries(res.enter).map(([d, t]) => d + ': ' + t + ' s').join(', ')}${res.errors.length || errors.length ? '; ERRORS ' + JSON.stringify([res.errors, errors]) : ''}`);
    await context.close();
  }
  const times = out.filter(r => r.done).map(r => r.at).sort((a, b) => a - b), med = times.length ? times[Math.floor((times.length - 1) / 2)] / 2 + times[Math.ceil((times.length - 1) / 2)] / 2 : NaN;
  console.log(`\n  ${times.length} of ${out.length} beat the King; median ${(med / 60).toFixed(2)} min (${med.toFixed(0)} s), slowest ${times.length ? (times.at(-1) / 60).toFixed(2) : '-'} min`);
  console.log(`  hub:session-minutes by the rule (the median x 1.2, the hub's clock): ${(med * 1.2 / 60).toFixed(1)}; the head says ${minutes}, so the hub's limit is ${Math.min(15, minutes * 1.5)} min`);
  check('every seed\'s autopilot beats the King with no error', times.length === out.length && out.every(r => !r.errors.length && !r.pageErrors.length), JSON.stringify(out.map(r => [r.seed, r.done, r.errors, r.pageErrors])));
  check(`the slowest run fits the hub's limit (${Math.min(15, minutes * 1.5)} min)`, times.length && times.at(-1) <= Math.min(15, minutes * 1.5) * 60);
}

try { if (MEASURE) await measure(); else await controlled(); }
catch (e) { problems.push('the test stopped: ' + (e.stack || e.message)); console.log('  FAIL the test stopped: ' + (e.stack || e.message).split('\n').slice(0, 4).join('\n')); }
finally { await browser.close(); server.close(); }
console.log(problems.length ? `\ned-hub-test: ${problems.length} FAILED in ${((Date.now() - t0) / 1000).toFixed(0)} s:\n  ` + problems.join('\n  ') : `\ned-hub-test: all checks passed in ${((Date.now() - t0) / 1000).toFixed(0)} s`);
process.exit(problems.length ? 1 : 0);
