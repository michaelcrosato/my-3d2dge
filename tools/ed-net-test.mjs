// Emberdeep's shared world, controlled (git show c90d6af:docs/HANDOFF-52IN1.md, Part J; src/emberdeep/98-net.js): examples/emberdeep.html in
// the scripted hub (tools/fixtures/hub-host.html: 52in1's own bridge and round) over a poor network (150 ± 50 ms, 5% of the
// unreliable messages lost), in Chromium. What only a browser shows: what a player sees and presses. The numbers of whole
// rounds are tools/hub-sim.mjs --page's (no browser).
//   1. the host and a client side by side at depths 1 to 5 and in the King's fight: every monster of the host's is the
//      client's, and where it was at the same time of the hub's clock (within 8 px); the King's life one on both (within
//      8 percent, once the client's copy has caught up with a blow: 1.5 s of its own clock at most)
//   2. a key held on a client moves its hero on its next frames, and the host has him there .3 s later: no correction he
//      could see, no jump
//   3. its skill's bolt flies at once and its hit shows at once; the monster's life falls, and it dies, when the host says
//   4. the waystone waits for everyone (its words on the one who stands there) and takes everyone
//   5. the bag open on a client: both worlds go on and his hero stands; what he puts on is on him on the other copy; an item
//      that fell for him reaches his bag
//   6. a host with no player: a plate for every hero, no sound, its keys play nobody
//   7. versus: two copies side by side at its start, in a fight, at a knock-out, as he comes back and at the end: the same lives, knock-outs and clock, the winner's name on both, the
//      hub's record the host's table; a wave's composed boss the same on both; four players; a host with no player; the shapes of a phone's screen
//   8. a hidden host: its world goes on and its frames come
//   9. every kind of monster beside the heroes, on both
//  10. a client's hero lifts a keg, throws it, and swings on a rope: both copies have him do it, and he jumps nowhere
//  11. eight moments of a client's fight, a tenth of a second apart (a filmstrip to look at)
//   Pictures: check-output/ed-net/*.png, to be looked at.
//   A wait that means the game's time runs on a copy's own clock, never the test's: a busy machine runs the same checks late.
//   node tools/ed-net-test.mjs [--only 1,3] [--page examples/emberdeep.html] [-v]   (run node tools/build.mjs first; a number there is no group of ends the run)
import { chromium } from './browser.mjs';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, mkdirSync } from 'node:fs';
import { join, extname } from 'node:path';
import { root } from './engine-lib.mjs';
import { asked, options } from './asked.mjs';

options(['only', 'page'], ['-v']);
const args = process.argv.slice(2), opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const PAGE = '/' + opt('page', 'examples/emberdeep.html'), VERBOSE = args.includes('-v'), OUT = join(root, 'check-output/ed-net');
if (!existsSync(join(root, PAGE))) { console.error(PAGE + ' is not built: node tools/build.mjs'); process.exit(2); }
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png' };
const server = createServer((req, res) => {
  const file = join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (!file.startsWith(root) || !existsSync(file) || !statSync(file).isFile()) { res.writeHead(404); res.end('not found'); return; }
  res.writeHead(200, { 'content-type': TYPES[extname(file)] || 'application/octet-stream', 'cache-control': 'no-store' }); res.end(readFileSync(file));
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const BASE = 'http://127.0.0.1:' + server.address().port; mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
const problems = [], t0 = Date.now();
const check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail && (!ok || VERBOSE) ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); return ok; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const until = async (fn, ms, every = 50) => { const end = Date.now() + ms; for (;;) { const v = await fn().catch(() => null); if (v) return v; if (Date.now() > end) return null; await sleep(every); } };
const ed = (f, fn, arg) => f.evaluate(fn, arg);
const key = (f, code, type) => ed(f, ([code, type]) => window.__press(code, type), [code, type]);
/** until a copy's own game has stepped secs more (its clock, not the test's) */
const played = (f, secs) => ed(f, secs => new Promise(res => { const g = __ed.game, r0 = g.real, off = g.hook('step', () => { if (g.real >= r0 + secs) { off(); res(true); } }); setTimeout(() => { off(); res(false); }, 30000 + secs * 10000); }), secs);

function tools() {   // (in every copy, before its page's scripts)
  window.__errs = []; addEventListener('error', e => window.__errs.push(e.message));
  window.__press = (code, type) => { const t = document.activeElement && document.activeElement !== document.documentElement ? document.activeElement : document.body;
    for (const k of type ? [type] : ['keydown', 'keyup']) t.dispatchEvent(new KeyboardEvent(k, { code, key: code.startsWith('Key') && code.length === 4 ? code[3].toLowerCase() : code === 'Space' ? ' ' : code, bubbles: true, cancelable: true })); };
  // where every monster was over the last seconds of the hub's clock (the host's), and where each is now (a client's)
  window.__keep = () => { const X = __ed, W = X.net.W, P = window.__past = []; X.game.hook('step', () => { const at = {}; for (const m of X.ED.foes) { const id = W.idOf(m); if (id !== null && m.alive && !m.exeBy) at[id] = [m.x, m.y, m.kind]; } P.push([X.HUB.now, W.epoch, at]); while (P.length > 400) P.shift(); }); };
  window.__then = t => { const P = window.__past; let i = P.length - 1; while (i > 0 && P[i][0] > t) i--; const a = P[i], b = P[i + 1] || a, u = b[0] > a[0] ? Math.min(1, (t - a[0]) / (b[0] - a[0])) : 0, o = {}; for (const id in a[2]) if (b[2][id]) o[id] = [a[2][id][0] + (b[2][id][0] - a[2][id][0]) * u, a[2][id][1] + (b[2][id][1] - a[2][id][1]) * u, a[2][id][2]]; return { e: a[1], t: a[0], at: o }; };
  window.__seen = () => { const X = __ed, W = X.net.W, at = {}; for (const m of X.ED.foes) { const id = W.idOf(m); if (id !== null && m.alive && !m.exeBy) at[id] = [m.x, m.y, m.kind]; } return { e: W.epoch, t: W.now, at }; };
}
/** a shared world in the scripted hub, playing: { tab, frames, H (the host's frame), done() } */
async function world(n, { search = '', scenario = 'standard', w = 1500, h = 0, how = 'co-op', count = '' } = {}) {
  const copies = n + (scenario === 'server' ? 1 : 0), context = await browser.newContext({ viewport: { width: w, height: h || (copies > 2 ? 1000 : 520) } }); await context.addInitScript(tools);
  const tab = await context.newPage(), warnings = [], errors = []; tab.on('console', m => { if (/^\[AIHub\]/.test(m.text())) warnings.push(m.text()); }); tab.on('pageerror', e => errors.push(e.message));
  await tab.goto(`${BASE}/tools/fixtures/hub-host.html?game=${encodeURIComponent(PAGE + '?hubtest=round' + search)}&players=${n}&mode=shared-world&how=${how}&latency=150&jitter=50&loss=5&release=auto&seed=7${scenario === 'server' ? '&scenario=server' : ''}`);
  if (count) { await until(() => tab.evaluate(() => host.status && host.status.phase === 'countdown'), 90000, 50); await sleep(1300); await tab.screenshot({ path: join(OUT, count + '.png') }); }   // (count: a picture of the 3-2-1)
  const up = await until(() => tab.evaluate(() => host.status && host.status.phase === 'playing'), 90000, 100), frames = await Promise.all((await tab.$$('iframe')).map(h => h.contentFrame())), H = scenario === 'server' ? frames[n] : frames[0];
  if (!up) throw new Error('the round did not start: ' + JSON.stringify(await tab.evaluate(() => host.status)));
  await until(async () => (await Promise.all(frames.map(f => ed(f, () => __ed.net.epoch)))).every(e => e === 1), 10000); await ed(H, () => window.__keep());
  return { tab, frames, H, shot: name => tab.screenshot({ path: join(OUT, name + '.png') }),
    async done(name) {
      const bad = []; for (const f of frames) { const r = await ed(f, () => ({ errs: window.__errs.concat(__ed.game.errors.map(e => e.where + ': ' + e.message)), st: __ed.net.stats, refused: __ed.HUB.stats.refused })).catch(() => null); if (r && (r.errs.length || r.st.faults || r.st.bad || r.refused)) bad.push(JSON.stringify(r).slice(0, 400)); }
      check(`${name}: no error, no fault, nothing refused, no word from the hub's client`, !bad.length && !errors.length && !warnings.length, [...bad, ...errors, ...warnings].join(' | ').slice(0, 900)); await context.close();
    } };
}
/** every hero of the world untouched by blows (the host's word), for a test that is not about them */
const safe = H => ed(H, () => { __ed.game.hook('step', () => { for (const h of __ed.ED.heroes) h.inv = Math.max(h.inv, 1); }); });
/** the host's monsters and a client's at one time of the hub's clock: how many of each, and the furthest apart (the far ones' records wait their turn: near is within 320 px) */
async function apart(H, C) {
  let best = null;
  for (let k = 0; k < 4; k++) {
    const c = await ed(C, () => { const h = __ed.ED.heroes[0], s = window.__seen(); return { ...s, me: h ? [h.x, h.y] : null }; }), h = await ed(H, t => window.__then(t), c.t);
    if (c.e !== h.e) { await sleep(200); continue; } let near = 0, far = 0, missing = 0, n = 0; const who = [];
    for (const id in h.at) { const a = h.at[id], b = c.at[id]; if (!b) { missing++; continue; } n++; const d = Math.hypot(a[0] - b[0], a[1] - b[1]), close = c.me && Math.hypot(a[0] - c.me[0], a[1] - c.me[1]) < 320; if (close) near = Math.max(near, d); else far = Math.max(far, d); if (a[2] !== b[2]) who.push(`${a[2]} as ${b[2]}`); if (d > 8) who.push(`${a[2]} ${d.toFixed(1)}`); }
    const r = { n, missing, near: +near.toFixed(1), far: +far.toFixed(1), who: who.slice(0, 5) }; if (!best || r.near + r.missing * 8 < best.near + best.missing * 8) best = r; if (best.near <= 8 && best.missing <= 1) break; await sleep(300);
  }
  return best || { n: 0, missing: 99, near: 99, far: 99, who: ['never in one place'] };
}

const GROUPS = {
  async 1() {
    console.log('1. the host and a client, side by side');
    const A = await world(2), [H, C] = A.frames; await safe(H);
    for (let d = 1; d <= 5; d++) {
      if (d > 1) { await ed(H, d => { __ed.game.go('level', { depth: d, round: true }, { fade: .2 }); }, d); check(`depth ${d}: the client follows`, await until(async () => (await ed(C, () => __ed.ED.depth === __ed.net.X.place.depth && __ed.net.epoch)) === d && (await ed(H, () => __ed.net.epoch)) === d, 20000)); }
      await ed(H, () => __ed.bot(true)); await ed(C, () => __ed.bot(true)); await played(C, 3);
      const r = await apart(H, C); check(`depth ${d}: ${r.n} monsters, each where the host had it`, r.missing <= 1 && r.near <= 8, JSON.stringify(r)); await A.shot('depth-' + d);
    }
    const woke = await until(() => ed(H, () => __ed.ED.boss && !__ed.ED.boss.dormant && !(__ed.ED.boss.introT > 0) && __ed.ED.boss.hp < __ed.ED.boss.maxHp * .97), 180000, 200); check('the King is fought', !!woke);   // (three minutes at the most: on a busy machine the autopilot's way to him is as slow as its frames)
    await played(C, 3);
    for (let k = 0; k < 3; k++) { const r = await apart(H, C), life = () => Promise.all([H, C].map(f => ed(f, () => { const b = __ed.ED.boss; return b && [b.hp / b.maxHp, !!b.dormant, b.phase || 0, b.name]; }))), one = b => !!b[0] && !!b[1] && Math.abs(b[0][0] - b[1][0]) < .08 && b[0][3] === b[1][3], gone = b => k > 0 && !b[0] && !b[1];   // (on a slow machine the two may have slain him between two looks: then on both copies)
      let b = await life(); for (let i = 0; i < 15 && !one(b) && !gone(b); i++) { await played(C, .1); b = await life(); }   // (the copies are read one after the other, and a busy machine may read the client's a blow behind the host's: 47% of his life against 55%, beside other suites at v0.171.9. One life is the two agreeing within 1.5 s of the client's own clock)
      const fell = gone(b); check(`the King's fight, look ${k + 1}: ${fell ? 'he has fallen, on both' : 'one place, one life'}`, r.near <= 8 && (fell || one(b)), JSON.stringify([r, b])); await A.shot('king-' + (k + 1)); await played(C, 2.5); }
    await A.done('depths 1 to 5');
  },
  async 2() {
    console.log('2. a key held on a client');
    const A = await world(2), [H, C] = A.frames; await safe(H); await ed(H, () => { for (const m of __ed.ED.foes) m.alive && (m.ai.aware = false, m.x += 9000); }); await played(C, 1);
    const walk = await ed(C, () => new Promise(res => {
      const h = __ed.ED.heroes[0], W = __ed.net.W, x0 = h.x, y0 = h.y, s0 = { ...W.stats }, path = []; let n = 0, first = null, big = 0, was = [h.x, h.y]; window.__press('KeyD', 'keydown');
      const off = __ed.game.hook('step', () => { const g = W.offset(), p = [h.x + g[0], h.y + g[1]]; if (first === null && Math.hypot(h.x - x0, h.y - y0) > .01) first = n; big = Math.max(big, Math.hypot(p[0] - was[0], p[1] - was[1])); was = p; path.push([__ed.HUB.now, h.x, h.y]); if (++n === 110) window.__press('KeyD', 'keyup'); if (n > 110 && n === 260) { off(); res({ first, big, path: path[path.length - 1], gone: Math.hypot(h.x - x0, h.y - y0), fixes: W.stats.corrections - s0.corrections, snaps: W.stats.snaps - s0.snaps }); } });
    }));
    check('he moves on the next steps of his own copy', walk.first !== null && walk.first <= 4 && walk.gone > 40, JSON.stringify(walk)); check('and never jumps (at most 3 px a step)', walk.big <= 3 && walk.snaps === 0, JSON.stringify(walk));
    const there = await ed(H, () => { const h = __ed.ED.heroes.find(q => q.net); return [h.x, h.y]; }); check('the host has him where he stopped (within 4 px)', Math.hypot(there[0] - walk.path[1], there[1] - walk.path[2]) < 4, JSON.stringify([there, walk.path]));
    // The first picture of a shove: he still looks where he stood, away from the place his copy has put him in.
    const picture = await ed(C, () => {
      const W = __ed.net.W, h = __ed.ED.heroes[0], got = [];
      W.moved(4, -3, 0); const [x, y] = W.offset(), want = [h.pid, h.x + x, h.y + y, h.z || 0];
      AIHub.drawnTo((...p) => { if (p[0] === h.pid) got.push(p); });
      try { __ed.game.advance(0, { draw: true }); } finally { AIHub.drawnTo(null); }
      return { got, want, by: Math.hypot(x, y) };
    });
    check('the client reports its hero once where it draws him, including the glide', picture.by > 0 && JSON.stringify(picture.got) === JSON.stringify([picture.want]), JSON.stringify(picture));
    await A.done('a walk');
  },
  async 3() {
    console.log('3. a skill of a client\'s');
    const A = await world(2), [H, C] = A.frames; await safe(H); await ed(H, () => { for (const m of __ed.ED.foes) m.x += 9000; }); await played(C, 1);
    const me = await ed(C, () => { const h = __ed.ED.heroes[0]; return [h.x, h.y, h.aim, h.pid, h.slots[0]]; });
    const id = await ed(H, ([x, y, a]) => { let m = null; for (let k = 0; k < 16 && !m; k++) { const b = a + k * .39, X = x + Math.cos(b) * 52, Y = y + Math.sin(b) * 52; if (__ed.ED.L.map.walkable(Math.floor(X / 16), Math.floor(Y / 16)) && __ed.ED.L.map.los(x, y, X, Y)) m = __ed.spawnMonster('skeleton', X, Y, { instant: true, affixes: [] }); } m.speed = 0; m.cool = 1e9; m.maxHp = m.hp = 60; m.ai.aware = true; return new Promise(r => setTimeout(() => r(__ed.net.W.idOf(m)), 60)); }, me);
    const hit = await ed(C, id => new Promise(res => {
      const W = __ed.net.W, h = __ed.ED.heroes[0], r = { bolt: null, echo: null, hurt: null, dead: null }; let n = 0, hp0 = null, e0 = 0, m = null, pressed = false;
      const off = __ed.game.hook('step', () => {
        m = m || W.get('foe', id); if (!m) { if (++n > 1200) { off(); res({ never: true }); } return; }
        if (!pressed) { pressed = true; n = 0; hp0 = m.hp; e0 = __ed.net.X.echoes; h.aim = Math.atan2(m.y - h.y, m.x - h.x); }
        if (n % 60 === 0) window.__press('KeyJ', 'keydown'); if (n % 60 === 50) window.__press('KeyJ', 'keyup'); n++;
        if (r.bolt === null && __ed.ED.fx.some(f => f.NET_by === h)) r.bolt = n; if (r.echo === null && __ed.net.X.echoes > e0) r.echo = n; if (r.hurt === null && m.hp < hp0) r.hurt = n; if (r.dead === null && !__ed.ED.foes.includes(m)) { r.dead = n; window.__press('KeyJ', 'keyup'); }
        if (r.dead !== null || n > 2400) { off(); res({ ...r, n, hp: m.hp, skill: h.slots[0], kills: h.kills }); }
      });
    }), id);
    check('his bolt is in the air in the steps of his cast', hit.bolt !== null && hit.bolt <= 40, JSON.stringify(hit)); check('its hit shows at once, the life it takes when the host says (later)', hit.echo !== null && hit.hurt !== null && hit.echo < hit.hurt && hit.hurt - hit.echo < 180, JSON.stringify(hit));
    check('the monster dies on both', hit.dead !== null && await until(() => ed(H, id => !__ed.net.W.get('foe', id), id), 4000), JSON.stringify(hit)); check('the kill is his', await until(() => ed(C, () => __ed.ED.heroes[0].kills > 0), 4000));
    await A.done('a skill');
  },
  async 4() {
    console.log('4. the waystone');
    const A = await world(2), [H, C] = A.frames; await safe(H); await ed(H, () => { const E0 = __ed.ED; for (const m of E0.foes) m.x += 9000; E0.L.exit.open = true; const q = E0.heroes.find(h => h.net); q.x = E0.L.exit.x; q.y = E0.L.exit.y; });
    const said = await until(() => ed(C, () => { const t = __ed.UI.prompt; return typeof t === 'string' && /Red Fox/.test(t) ? t : null; }), 8000); check('it says whom it waits for to the one who stands there', !!said, String(said)); await A.shot('waiting');
    check('and takes nobody yet', (await ed(H, () => __ed.ED.depth)) === 1);
    await ed(H, () => { const E0 = __ed.ED, h = E0.heroes[0]; h.x = E0.L.exit.x; h.y = E0.L.exit.y; }); const down = await until(async () => (await Promise.all(A.frames.map(f => ed(f, () => __ed.ED.depth === 2 && __ed.net.epoch === 2 && !__ed.net.X.told)))).every(Boolean), 20000); check('it takes everyone once everyone is there', !!down);
    if (down) { await played(C, 1); const r = await apart(H, C); check('depth 2 is one place', r.missing <= 1 && r.near <= 8, JSON.stringify(r)); } await A.done('the waystone');
  },
  async 5() {
    console.log('5. a client\'s bag');
    const A = await world(2), [H, C] = A.frames; await safe(H); await ed(H, () => { __ed.bot(true); }); await ed(C, () => { const h = __ed.ED.heroes[0]; window.__gear0 = JSON.stringify(h.gear); });
    const name = await ed(H, () => { const q = __ed.ED.heroes.find(h => h.net), i = __ed.makeItem({ rarity: 2, ilvl: 3 }); __ed.ED.drops.push({ kind: 'item', item: i, x: q.x + 4, y: q.y, z: 6, vx: 0, vy: 0, vz: 20, t: 0, rest: false, bounces: 0, owner: q }); return i.base; });
    const got = await until(() => ed(C, () => { const h = __ed.ED.heroes[0]; if (h.bag.length) return h.bag[0].base; window.__press('KeyE'); return null; }), 12000, 250); check('an item that fell for him is in his bag', got === name, JSON.stringify([got, name]));
    await key(C, 'KeyI'); check('his bag opens', !!await until(() => ed(C, () => __ed.UI.stack.length > 0), 4000));
    const before = await Promise.all([ed(H, () => [__ed.game.real, __ed.ED.heroes.find(h => h.net).x, __ed.HUB.now]), ed(C, () => [__ed.net.W.now, __ed.ED.heroes[0].x])]); await key(C, 'KeyD', 'keydown'); await played(C, 1.5); await key(C, 'KeyD', 'keyup');
    const after = await Promise.all([ed(H, () => [__ed.game.real, __ed.ED.heroes.find(h => h.net).x, __ed.HUB.now]), ed(C, () => [__ed.net.W.now, __ed.ED.heroes[0].x])]);
    check('both worlds go on and his hero stands', after[0][0] - before[0][0] > 1 && after[1][0] - before[1][0] > 1 && Math.abs(after[0][1] - before[0][1]) < 1 && Math.abs(after[1][1] - before[1][1]) < 1, JSON.stringify([before, after])); await A.shot('bag');
    const worn = await ed(C, () => { const h = __ed.ED.heroes[0], it = h.bag[0]; if (!it) return null; __ed.equip(h, it); return { gear: Object.values(h.gear).filter(Boolean).map(i => i.base), bag: h.bag.length }; });
    check('what he puts on is on him on the host\'s copy', !!worn && !!await until(() => ed(H, b => Object.values(__ed.ED.heroes.find(h => h.net).gear).some(i => i && i.base === b), name), 4000), JSON.stringify(worn)); check('and his copy hears that the host has it', !!await until(() => ed(C, () => __ed.net.X.q > 0 && __ed.ED.heroes[0].NET_kq === __ed.net.X.q), 4000));
    await key(C, 'Escape'); await A.done('a bag');
  },
  async 6() {
    console.log('6. a host with no player');
    const A = await world(2, { scenario: 'server' }), [C, , S] = A.frames; await safe(S); for (const f of A.frames.slice(0, 2)) await ed(f, () => __ed.bot(true)); await played(C, 4);
    const s = await ed(S, () => ({ server: __ed.net.W.server, net: __ed.ED.net, heroes: __ed.ED.heroes.map(h => [h.label, !!h.net]), me: __ed.HUB.me })); check('it runs the world and plays nobody', s.server && s.net === 'host' && s.heroes.length === 2 && s.heroes.every(h => h[1]), JSON.stringify(s)); await A.shot('server');
    for (const f of A.frames.slice(0, 2)) await ed(f, () => __ed.bot(false)); await played(C, 1.5); const at = () => ed(S, () => __ed.ED.heroes.map(h => [Math.round(h.x), Math.round(h.y)])), a = await at(); await key(S, 'KeyD', 'keydown'); await key(S, 'KeyI'); await played(S, 1); const b = await at(); await key(S, 'KeyD', 'keyup');
    check('its keys move nobody and open nothing', JSON.stringify(a) === JSON.stringify(b) && await ed(S, () => __ed.UI.stack.length === 0), JSON.stringify([a, b])); await A.done('a server');
  },
  async 7() {
    console.log('7. versus');
    const vs = f => ed(f, () => { const V = __ed.party.PTY.vs; return { t: +V.t.toFixed(1), wave: __ed.PROVE.wave, over: V.over && V.over.won && V.over.won.label, why: V.over && V.over.why, H: __ed.ED.heroes.map(h => [h.pid, h.label, h.vs.lives, h.vs.ko, h.vs.falls, !!h.dead, Math.round(h.x), Math.round(h.y), h.level]).sort((a, b) => a[0] - b[0]) }; });
    const alike = async (A, what) => { const [a, b] = await Promise.all(A.frames.slice(0, 2).map(vs)), q = s => JSON.stringify(s.H.map(h => h.slice(0, 6))); return check(`${what}: the same lives, knock-outs and falls on both, one clock`, q(a) === q(b) && Math.abs(a.t - b.t) < .5, JSON.stringify([a, b])); };
    const bots = (A, on = true) => Promise.all(A.frames.map(f => ed(f, on => { if (!__ed.net.W.server) __ed.bot(on); }, on)));
    {
      const A = await world(2, { how: 'versus', count: 'versus-ready' }), [H, C] = A.frames; check('both are in the Proving Grounds, each a trial hero at his corner', (await Promise.all(A.frames.map(vs))).every(s => s.H.length === 2 && s.H.every(h => h[2] === 3 && h[8] === 20) && Math.hypot(s.H[0][6] - s.H[1][6], s.H[0][7] - s.H[1][7]) > 80), JSON.stringify(await vs(C)));
      await bots(A); await played(C, 7); const r = await apart(H, C); check(`wave 1: ${r.n} monsters, each where the host had it`, r.n > 0 && r.missing <= 1 && r.near <= 8, JSON.stringify(r)); await alike(A, 'the fight'); await A.shot('versus-fight');
      // the client's hero felled by a blow of the host's, until done() says so: without the 5 in 100 of blows a trial hero evades, and struck again
      // where a roll he had pressed as the bots stopped saved him (both the game's own rules), with no bone in the air or burn on him to fell him first
      // (lives: how many he has left until it lands)
      const fell = async (lives, done) => {
        const blow = () => ed(H, lives => { const [a, b] = __ed.ED.heroes; if (b.vs.lives !== lives || !b.alive || b.dead || __ed.party.PTY.vs.over) return; a.x = b.x - 30; a.y = b.y; a.inv = b.inv = 0; for (const m of __ed.ED.foes) if (m.x < 5000) m.x += 9000; __ed.ED.fx.length = 0; __ed.PROVE.next = 1e9; b.st = {}; b.hp = 1; b.stats.dodge = 0; __ed.dealDamage(b, { src: a, amount: 400, el: 'phys', kb: 60, ang: 0 }); }, lives);
        await blow(); let at = Date.now(); return !!await until(async () => { if ((await Promise.all(A.frames.map(vs))).every(done)) return true; if (Date.now() - at > 1200) { at = Date.now(); await blow(); } return false; }, 9000, 30);
      };
      // a knock-out
      await bots(A, false); await ed(H, () => { for (const m of __ed.ED.foes) m.x += 9000; });
      check('his fall is his rival\'s knock-out, on both', await fell(3, s => s.H[1][5] && s.H[1][2] === 2 && s.H[0][3] === 1), JSON.stringify(await Promise.all(A.frames.map(vs)))); await played(C, .5); await A.shot('versus-ko');
      check('he is back, in one place on both', !!await until(async () => { const [a, b] = await Promise.all(A.frames.map(vs)); return !a.H[1][5] && !b.H[1][5] && Math.hypot(a.H[1][6] - b.H[1][6], a.H[1][7] - b.H[1][7]) < 8; }, 9000), JSON.stringify(await Promise.all(A.frames.map(vs)))); await A.shot('versus-back'); await alike(A, 'after it');
      // a kit his player's copy claims: what the trial hero was given, however worn, and no more
      const kit = await ed(H, () => { const b = __ed.ED.heroes[1], K = () => JSON.parse(JSON.stringify({ gear: b.gear, skills: b.skills, slots: b.slots, tree: b.tree, pts: b.pts })), F = f => { const k = K(); f(k); return __ed.net.fair(b, k); }, s = b.slots[0];
        return [F(() => {}), F(k => { delete k.gear.helm; k.slots.reverse(); }), F(k => { k.gear.weapon = JSON.parse(JSON.stringify(__ed.makeItem({ slot: 'weapon', ilvl: 60, rarity: 3 }))); }), F(k => { k.skills[s].rank += 1; }), F(k => { k.tree.push('x'); })]; });
      check('the host takes the kit he was given, whatever of it he wears, and no better one', JSON.stringify(kit) === '[true,true,false,false,false]', JSON.stringify(kit));
      // a blow he has rolled from on his own copy when it falls on the host's does not touch him: one that falls once the host's clock is past the
      // moment his copy sent the roll, and before the host has heard of it (his frames are 100 to 200 ms on their way). A slow machine may
      // be late for that or early, and a trial hero evades 5 in 100 by himself, so it is tried till one has fallen there: the host's own word says
      // when it fell and when he rolled (at, NET_rollAt)
      let seen = []; for (let n = 0; n < 9 && !seen.some(q => q.told); n++) {
        await played(C, 2.2); const life = await ed(C, () => { window.__rolled = new Promise(r => { __ed.BUS.on('dodge', () => r(__ed.HUB.now)); }); return __ed.ED.heroes[0].hp; }); await key(C, 'Space'); const t = await Promise.race([ed(C, () => window.__rolled), sleep(4000)]); if (!t) continue;
        const fell = await ed(H, ([t, n]) => new Promise(r => { const g0 = __ed.net.X.graces, go = () => { const [a, b] = __ed.ED.heroes, at = __ed.HUB.now; if (b.dodgeT > 0 || (b.act && b.act.dodges > 0)) return r(null); if (at < t + .02 + n % 3 * .03) return requestAnimationFrame(go); b.inv = 0; __ed.dealDamage(b, { src: a, amount: 400, el: 'phys', kb: 60, ang: 0 }); r({ at, g0 }); }; go(); }), [t, n]);
        await played(C, 1); if (!fell) continue; const [g, rolled] = await ed(H, () => [__ed.net.X.graces, __ed.ED.heroes[1].NET_rollAt || 0]), hp = await ed(C, () => __ed.ED.heroes[0].hp);
        seen.push({ told: g > fell.g0 || (hp < life - 1 && rolled <= fell.at + .02), saved: hp >= life - 1, late: +(fell.at - rolled).toFixed(3) });
      }
      check('a roll already pressed as a rival\'s blow falls saves him', seen.some(q => q.told) && seen.every(q => q.saved || !q.told), JSON.stringify(seen));
      // a tenth wave's boss, composed on each copy
      await ed(H, () => { __ed.PROVE.wave = 9; __ed.PROVE.next = 0; for (const m of __ed.ED.foes.slice()) __ed.dealDamage(m, { amount: 1e9, src: null }); for (const h of __ed.ED.heroes) h.inv = 1e9; }); const boss = f => ed(f, () => { const B = __ed.ED.boss; return B && B.alive ? [B.name, B.kind, B.el, Math.round(B.maxHp), B.bossDef.phases[0].patterns.join()] : null; });
      check('the tenth wave\'s boss is one and the same', !!await until(async () => { const [a, b] = await Promise.all([boss(H), boss(C)]); return a && JSON.stringify(a) === JSON.stringify(b); }, 12000), JSON.stringify([await boss(H), await boss(C)])); await bots(A); await played(C, 4); const q = await apart(H, C); check('and where the host has it', q.near <= 8 && q.missing <= 2, JSON.stringify(q)); await A.shot('versus-boss');
      // the last life
      await bots(A, false); await ed(H, () => { const E0 = __ed.ED; for (const m of E0.foes) m.x += 9000; E0.heroes[1].vs.lives = 1; });
      check('the last hero with lives has won: both say so with his name', await fell(1, s => s.over === 'Red Fox' && s.why === 'last'), JSON.stringify(await Promise.all(A.frames.map(vs)))); await A.shot('versus-end');
      const rec = await until(() => A.tab.evaluate(() => host.record), 8000); check('the hub has the host\'s table', !!rec && rec.status === 'played' && JSON.stringify(rec.standings) === '[[0],[1]]' && rec.scores[0] === 2 && rec.scores[1] === 0 && rec.awards.length >= 1 && rec.stats[1] && Object.keys(rec.stats[1]).length === 3, JSON.stringify(rec).slice(0, 500)); check('no window opens over it', (await Promise.all(A.frames.map(f => ed(f, () => __ed.UI.stack.length)))).every(n => n === 0)); await A.done('versus at 2');
    }
    { const A = await world(4, { how: 'versus', search: ',bot', count: 'versus-four-ready' }); await played(A.frames[1], 9); const s = await Promise.all(A.frames.map(vs)); check('four players: four heroes on every copy', s.every(q => q.H.length === 4) && new Set(s.map(q => JSON.stringify(q.H.map(h => h[1])))).size === 1, JSON.stringify(s[1])); await A.shot('versus-four');
      await ed(A.H, () => { const b = __ed.ED.heroes.find(h => h.pid === 1); b.vs.lives = 1; __ed.party.kill(__ed.ED.heroes.indexOf(b)); }); const on = () => ed(A.frames[1], () => { const g = __ed.game.cam, E0 = __ed.ED, h = E0.heroes[0]; return { out: h.dead && h.vs.lives === 0, near: Math.min(...E0.heroes.slice(1).filter(q => !q.dead).map(q => Math.hypot(q.x - g.tx, q.y - g.ty))) }; });
      check('one who is out looks on: his camera goes with one who still fights', !!await until(async () => { const r = await on(); return r.out && r.near < 2; }, 6000), JSON.stringify(await on())); await played(A.frames[1], 2); await A.shot('versus-out'); await A.done('versus at 4'); }
    { const A = await world(2, { how: 'versus', search: ',bot', scenario: 'server' }), S = A.frames[2]; await played(A.frames[0], 8); const s = await ed(S, () => ({ server: __ed.net.W.server, plates: __ed.party.PTY.plates.length, net: __ed.ED.heroes.every(h => !!h.net), wave: __ed.PROVE.wave })); check('a host with no player plays it too: a plate for every hero', s.server && s.plates === 2 && s.net && s.wave >= 1, JSON.stringify(s)); await A.shot('versus-server'); await A.done('versus, a server'); }
    for (const [name, n, w, h] of [['upright', 4, 800, 1600], ['side', 2, 1600, 370]]) { const A = await world(n, { how: 'versus', search: ',bot', w, h, count: 'versus-' + name + '-ready' }); await played(A.frames[1], 7); await A.shot('versus-' + name); await ed(A.H, () => { const [a, b] = __ed.ED.heroes; b.inv = 0; b.hp = 1; __ed.dealDamage(b, { src: a, amount: 400, el: 'phys', kb: 60, ang: 0 }); }); await until(() => ed(A.frames[1], () => __ed.ED.heroes[0].dead), 4000); await played(A.frames[1], .6); await A.shot('versus-' + name + '-ko'); await A.done('versus, ' + name); }
  },
  async 8() {
    console.log('8. a hidden host');
    const A = await world(2), [H, C] = A.frames; await safe(H); await ed(C, () => __ed.bot(true)); await played(C, 1);
    await ed(H, () => { window.requestAnimationFrame = () => 0; Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'hidden' }); document.dispatchEvent(new Event('visibilitychange')); });
    const look = () => Promise.all([ed(H, () => [__ed.game.time, __ed.HUB.now]), ed(C, () => [__ed.net.stats.frames, __ed.net.W.now, __ed.ED.foes.reduce((n, m) => n + m.x + m.y, 0)])]), a = await look(); await sleep(4000); const b = await look();
    check('its world goes on', b[0][0] - a[0][0] > 2, JSON.stringify([a, b])); check('its frames come, and a client\'s monsters move', b[1][0] - a[1][0] > 50 && b[1][1] - a[1][1] > 2 && b[1][2] !== a[1][2], JSON.stringify([a, b])); await A.done('a hidden host');
  },
  async 9() {
    console.log('9. every kind of monster');
    const A = await world(2, { search: '&hubgoal=99' }), [H, C] = A.frames; await safe(H); await ed(H, () => { __ed.game.go('level', { depth: 8, round: true }, { fade: .1 }); }); await until(async () => (await ed(C, () => __ed.net.epoch)) === 2 && (await ed(C, () => __ed.ED.depth)) === 8, 20000); await ed(H, () => { for (const m of __ed.ED.foes) m.x += 9000; }); await played(C, 1);
    const kinds = await ed(H, () => Object.keys(__ed.REG.archetypes).filter(k => k !== 'dummy' && !__ed.REG.archetypes[k].bossBody));
    for (let i = 0, p = 1; i < kinds.length; i += 6, p++) {
      await ed(H, ks => { const E0 = __ed.ED, h = E0.hero; window.__beasts = ks.map((k, j) => { const a = j / ks.length * 6.28, m = __ed.spawnMonster(k, h.x + Math.cos(a) * 62, h.y + Math.sin(a) * 62, { instant: true, affixes: [] }); if (m) { m.maxHp = m.hp = 1e5; m.ai.aware = true; } return m; }); }, kinds.slice(i, i + 6)); await played(C, 2.5);
      const r = await apart(H, C); check(`${kinds.slice(i, i + 6).join(', ')}: each where the host had it`, r.missing === 0 && r.near <= 8, JSON.stringify(r)); await A.shot('beasts-' + p); await ed(H, () => { for (const m of window.__beasts) if (m && m.alive) __ed.dealDamage(m, { amount: 1e9, src: __ed.ED.hero }); }); await played(C, 1);
    }
    await A.done('a bestiary');
  },
  async 10() {
    console.log('10. a keg and a rope');
    const A = await world(2, { search: '&hubgoal=99' }), [H, C] = A.frames; await safe(H); await ed(H, () => { for (const m of __ed.ED.foes) m.x += 9000; });
    const put = (f, what) => ed(f, what => { const E0 = __ed.ED, h = E0.heroes.find(q => q.net), t = E0.L.things.find(t => t.kind === what && !t.dead && [0, 1, 2, 3].some(k => E0.L.map.walkable(Math.floor((t.x + Math.cos(k * 1.57) * 13) / 16), Math.floor((t.y + Math.sin(k * 1.57) * 13) / 16)))); if (!t) return null; const k = [0, 1, 2, 3].find(k => E0.L.map.walkable(Math.floor((t.x + Math.cos(k * 1.57) * 13) / 16), Math.floor((t.y + Math.sin(k * 1.57) * 13) / 16))); h.x = t.x + Math.cos(k * 1.57) * 13; h.y = t.y + Math.sin(k * 1.57) * 13; const o = E0.heroes[0], j = [0, 1, 2, 3].find(j => E0.L.map.walkable(Math.floor((h.x + Math.cos(j * 1.57 + .8) * 34) / 16), Math.floor((h.y + Math.sin(j * 1.57 + .8) * 34) / 16))); if (j !== undefined) { o.x = h.x + Math.cos(j * 1.57 + .8) * 34; o.y = h.y + Math.sin(j * 1.57 + .8) * 34; } return [h.x, h.y]; }, what);   // (the host's hero by him: both copies' pictures show it)
    const act = f => ed(f, () => { const h = __ed.HUB.isHost ? __ed.ED.heroes.find(q => q.net) : __ed.ED.heroes[0]; return h.act ? h.act.name : ''; }), kegs = f => ed(f, () => __ed.ED.L.things.filter(t => t.kind === 'keg' && !t.dead).length);
    check('a keg beside him', !!await put(H, 'keg')); await played(C, 1.2); const k0 = await kegs(C); await key(C, 'KeyE'); check('he lifts it, on both copies', await until(async () => (await act(C)) === 'MOV_carry' && (await act(H)) === 'MOV_carry', 4000), JSON.stringify([await act(C), await act(H), await ed(C, () => __ed.UI.prompt)])); await played(C, 1.2); await A.shot('keg'); await key(C, 'KeyJ');
    check('he throws it, and it bursts on both', await until(async () => (await act(C)) !== 'MOV_carry' && (await act(H)) !== 'MOV_carry' && (await kegs(C)) < k0 && (await kegs(H)) < k0, 8000), JSON.stringify([k0, await kegs(C), await kegs(H), await act(C), await act(H)]));
    let rope = null; for (const d of [3, 4, 11]) { const e = await ed(H, d => { __ed.game.go('level', { depth: d, round: true }, { fade: .1 }); return __ed.net.epoch + 1; }, d); await until(async () => (await ed(C, () => __ed.net.epoch)) === e && (await ed(H, () => __ed.net.epoch)) === e, 20000); await ed(H, () => { for (const m of __ed.ED.foes) m.x += 9000; }); rope = await ed(H, () => { const R0 = ((__ed.ED.L.MOV || {}).ropes || [])[0]; if (!R0) return null; const h = __ed.ED.heroes.find(q => q.net); h.x = R0.a[0]; h.y = R0.a[1]; const o = __ed.ED.heroes[0]; o.x = R0.a[0] + 14; o.y = R0.a[1] + 8; return { a: R0.a, b: R0.b }; }); if (rope) break; }
    if (check('a rope to stand by', !!rope)) {
      await played(C, 1.2); await key(C, 'KeyE'); const both = await until(async () => (await act(C)) === 'MOV_rope' && (await act(H)) === 'MOV_rope', 4000, 30); await A.shot('rope'); check('he swings, on both copies', !!both, JSON.stringify([await act(C), await act(H), await ed(C, () => __ed.UI.prompt)]));
      const s0 = await ed(C, () => __ed.net.stats.snaps); await until(async () => !(await act(C)) && !(await act(H)), 8000); await played(C, .5); const [c, h] = await Promise.all([C, H].map(f => ed(f, () => { const h = __ed.HUB.isHost ? __ed.ED.heroes.find(q => q.net) : __ed.ED.heroes[0]; return [h.x, h.y, __ed.net.stats.snaps]; }))); check('and stands on the far lip on both, having jumped nowhere', Math.hypot(c[0] - h[0], c[1] - h[1]) < 6 && Math.hypot(h[0] - rope.b[0], h[1] - rope.b[1]) < 24 && c[2] === s0, JSON.stringify({ c, h, rope, s0 }));
    }
    await A.done('a keg and a rope');
  },
  async 11() {
    console.log('11. eight moments of a fight');
    const A = await world(3, { search: ',bot', w: 1500 }), C = A.frames[1]; await safe(A.H); await until(() => ed(C, () => { const h = __ed.ED.heroes[0]; return h.act && h.act.skill && __ed.ED.foes.filter(m => m.alive && Math.hypot(m.x - h.x, m.y - h.y) < 90).length > 2; }), 30000, 30);
    const el = (await A.tab.$$('iframe'))[1]; for (let k = 0; k < 8; k++) { await el.screenshot({ path: join(OUT, `fight-${k + 1}.png`) }); await played(C, .1); } await A.shot('three'); await A.done('a fight at three');
  }
};
for (const g of asked('only', Object.keys(GROUPS), 'group')) { const t = Date.now(); await GROUPS[g]().catch(e => check(`group ${g} ran`, false, String(e && e.stack || e).slice(0, 500))); if (VERBOSE) console.log(`       (${((Date.now() - t) / 1000).toFixed(0)} s)`); }
await browser.close(); server.close();
console.log(problems.length ? `\ned-net-test: ${problems.length} failed (${((Date.now() - t0) / 1000).toFixed(0)} s)` : `\ned-net-test: all passed (${((Date.now() - t0) / 1000).toFixed(0)} s); pictures in check-output/ed-net/`);
process.exit(problems.length ? 1 : 0);
