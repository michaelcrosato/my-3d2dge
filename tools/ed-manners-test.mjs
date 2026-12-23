// What the heroes do by themselves in Emberdeep (src/emberdeep/96-hero-manners.js): each starts when it should and lets go when it
// should. In town: the stash has him bent over the chest (he turns to it), the waystone his palms on the stone, a talk opens
// with a nod and he listens; walking off takes the body back. In a level: he lands as the depth's theme has it, with none of it
// over it (58-way-down.js); loot is put away without a break in his stride, a level gained is a fist, a Warden down a leap and
// the fist after it. A flinch, a knockdown, every death and getting up are his body's own (24d-hero-falls.js): what is on him
// lets go at the blow, and none lies over them; the YOU DIED panel waits until he is down, and revived in town he gets up off
// the ground. The gallery shows each one, Codex and Dan have the talk's nod and the celebrations too, and with the moves off
// nobody does any of it. Every joint stays a number, and no page error or engine warning may appear.
// Usage: node tools/ed-manners-test.mjs        (run node tools/build.mjs first; CHROMIUM_PATH picks a browser)
import { chromium } from './browser.mjs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const url = pathToFileURL(resolve('examples/emberdeep.html')).href;
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
const page = await browser.newPage({ viewport: { width: 1100, height: 720 } });
const problems = [], seen = [];
page.on('pageerror', e => problems.push('page error: ' + e.message));
page.on('console', m => { if (m.type() === 'error' || (m.type() === 'warning' && m.text().startsWith('my-3D2dge:'))) problems.push(m.type() + ': ' + m.text()); });
const check = (ok, what) => { if (!ok) problems.push(what); else seen.push(what); };
const wait = ms => page.waitForTimeout(ms);
const state = () => page.evaluate(() => {
  const h = __ed.ED.hero, k = h.MAN, J = h.rig.J;
  return { id: k ? k.id : null, out: k ? k.over : null, t: k ? k.t : 0, says: h.rigState ? h.rigState.act || null : null, by: h.dead && h.rigState ? h.rigState.dieBy || null : null, lay: h.lies ? h.lies.lay : undefined, act: h.act ? h.act.name : null, finite: Object.values(J).every(v => v.every(Number.isFinite)),
    downW: h.rig.downW || 0, headZ: J.head[2], hipZ: h.rig.o.hipZ, dead: !!h.dead, panel: __ed.UI.isOpen('death'), facing: h.facing, x: h.x, y: h.y };
});
async function open(hash) {
  await page.goto('about:blank'); await page.goto(url + '#' + hash);   // (a new hash alone would not reload the game)
  await page.waitForFunction(() => window.__ed && __ed.ED.L && __ed.ED.hero && __ed.ED.hero.rig);
  await wait(600);
}

// ---- town: the stash, the waystone, a talk ----
await open('town');
await page.evaluate(() => { const h = __ed.ED.hero, c = __ed.ED.L.things.find(t => t.kind === 'stash'); h.x = c.x + 18; h.y = c.y + 6; h.facing = 0; c.use(h); });
await wait(500);
let s = await state();
check(s.id === 'chest' && !s.out && s.finite, 'the stash opens: he is bent over it (' + s.id + ')');
const toChest = await page.evaluate(() => { const h = __ed.ED.hero, c = __ed.ED.L.things.find(t => t.kind === 'stash'); return Math.abs(My3D2dge.angDiff(h.facing, Math.atan2(c.y - h.y, c.x - h.x))); });
check(toChest < .5, 'he turns to the chest (' + toChest.toFixed(2) + ' rad off)');
await page.evaluate(() => __ed.UI.closeAll());
await page.keyboard.down('KeyS'); await wait(450); await page.keyboard.up('KeyS');
// (on the game's state, not the clock: a busy machine gives the game fewer frames in the same wall time)
await page.waitForFunction(() => { const k = __ed.ED.hero.MAN; return !k || k.over; }, null, { timeout: 4000 }).catch(() => {});
s = await state();
check(s.id === null || s.out, 'walking off takes the body back (' + s.id + ', out ' + s.out + ')');
await page.evaluate(() => { const h = __ed.ED.hero, w = __ed.ED.L.waystone; h.x = w.x + 16; h.y = w.y + 4; __ed.UI.open('waystone'); });
await wait(400);
s = await state();
check(s.id === 'stone' && s.finite, 'the waystone opens: his palms are on the stone (' + s.id + ')');
await page.evaluate(() => __ed.UI.closeAll()); await wait(1200);
s = await state();
check(s.id === null, 'the panel shut, he takes them off (' + s.id + ')');
const talker = await page.evaluate(() => { const h = __ed.ED.hero, n = __ed.ED.L.npcs.find(q => !q.S.service); if (!n) return null; h.x = n.x + 12; h.y = n.y + 2; h.vx = h.vy = 0; return n.S.name; });
if (talker) {
  await wait(150); await page.keyboard.press('KeyE'); await wait(350);
  s = await state();
  check(s.id === 'nod' && s.finite, 'talking to ' + talker + ': he nods (' + s.id + ')');
  await wait(1000);
  s = await state();
  check(s.id === 'listen' && s.finite, 'then listens (' + s.id + ')');
  for (let i = 0; i < 8 && await page.evaluate(() => { const k = __ed.ED.hero.MAN; return !!k && (k.id === 'listen' || k.id === 'nod') && !k.over; }); i++) { await page.keyboard.press('KeyE'); await wait(250); }   // E turns the pages, then closes the talk
  await wait(500);
  s = await state();
  check(s.id === null || s.out, 'the talk ends: he lets go (' + s.id + ')');
} else problems.push('no townsperson without a shop to talk to');

// ---- a level: loot, a blow that throws him down, a level, a boss down, a death, the get-up in town ----
/** wait (in the page, frame by frame) until the hero plays the moment id, for up to ms; true if he did */
const plays = (id, ms) => page.evaluate(([id, ms]) => new Promise(res => { const t0 = performance.now(); const f = () => { const k = __ed.ED.hero && __ed.ED.hero.MAN; if (k && k.id === id) return res(true); if (performance.now() - t0 > ms) return res(false); requestAnimationFrame(f); }; f(); }), [id, ms]);
await page.goto('about:blank'); await page.goto(url + '#depth-1');
check(await page.waitForFunction(() => window.__ed && __ed.ED.hero && __ed.ED.hero.act && __ed.ED.hero.act.name === 'dropin', null, { timeout: 15000 }).then(() => page.evaluate(() => new Promise(res => { let clip = false, down = false; const t0 = performance.now(), f = () => { const h = __ed.ED.hero; if (h.MAN) clip = true; if (h.rigState && h.rigState.landIn > 0) down = true; if (!h.act || performance.now() - t0 > 8000) return res(down && !clip); requestAnimationFrame(f); }; f(); }))), 'dropped into a depth: he lands as its theme has it, no clip laid over it');
await wait(1500);
await page.evaluate(() => { const h = __ed.ED.hero; __ed.ED.foes.length = 0; h.act = null; __ed.BUS.emit('pickup', { item: __ed.makeItem({ base: 'longsword', rarity: 0, ilvl: 1, R: __ed.RNG('t') }), h }); });
await wait(250);
s = await state();
check(s.id === 'pickup' && s.says === 'stows' && s.finite, 'loot: he puts it away, and his state says so on every screen (' + s.id + ', ' + s.says + ')');
await wait(900);
/** loot being put away, then this blow: is anything of it said of his body from then on, step by step, for secs; what he does and dies of */
const struck = (hit, secs) => page.evaluate(([hit, secs]) => new Promise(res => {
  const h = __ed.ED.hero, up = h.rig.update, out = { most: 0, had: 0, acts: [], by: [], finite: true, n: 0 }; __ed.ED.foes.length = 0; h.inv = 0; h.act = null; h.hp = hit.kill ? h.maxHp * .1 : h.maxHp;
  __ed.BUS.emit('pickup', { item: __ed.makeItem({ base: 'longsword', rarity: 0, ilvl: 1, R: __ed.RNG('t') }), h });
  const t0 = __ed.game.time; let at = 0; h.rig.update = function (dt, s) { up.call(this, dt, s); if (!at) { if (s.act === 'stows') out.had = 1; return; } out.n++; if (s.act === 'stows') out.most = 1; if (h.act && !out.acts.includes(h.act.name)) out.acts.push(h.act.name); if (s.dieBy && !out.by.includes(s.dieBy)) out.by.push(s.dieBy); if (!Object.values(this.J).every(v => !Array.isArray(v) || v.every(Number.isFinite))) out.finite = false; };
  const f = () => { const t = __ed.game.time - t0; if (!at && t > .2) { at = __ed.game.time; __ed.dealDamage(h, Object.assign({ amount: h.maxHp * (hit.kill ? .3 : .02), el: 'phys', kb: 0, ang: h.facing + Math.PI }, hit)); } if (at && __ed.game.time - at > secs) { h.rig.update = up; return res(out); } requestAnimationFrame(f); }; f();
}), [hit, secs]);
await page.evaluate(() => { __ed.DEV.god = false; });
{ const r = await struck({ kb: 260, knockdown: true }, 1.2); check(r.had > .5 && r.most === 0 && r.acts.includes('down') && r.finite && r.n > 20, 'knocked down while he puts it away: that is over at once, and none of it lies over his fall (' + JSON.stringify(r) + ')'); }
await wait(900);
await page.evaluate(() => { const h = __ed.ED.hero; h.act = null; h.vx = h.vy = 0; __ed.gainXp(h, 1e4); });
check(await plays('levelUp', 3000), 'a level gained while he stands still: a fist');
// what he does next has him at once: the stick, a blow of his, a blow to him, each begun while the fist is up (stepped by hand, in the page: a busy machine's own time is no measure)
for (const what of ['nothing', 'the stick', 'a blow of his own', 'a blow to him']) {
  const [up, t] = await page.evaluate(what => {
    const X = __ed, h = X.ED.hero, adv = n => { for (let i = 0; i < n; i++) X.game.advance(1 / 60); }, key = (code, on) => dispatchEvent(new KeyboardEvent(on ? 'keydown' : 'keyup', { code, key: code.slice(3).toLowerCase(), bubbles: true }));
    X.ED.foes.length = 0; adv(120); h.hp = h.maxHp; h.act = null; h.vx = h.vy = 0; X.BUS.emit('heroLevel', { lvl: 2, h }); adv(14); const up = !!h.MAN && h.MAN.id === 'levelUp';
    if (what === 'the stick') key('KeyD', true); else if (what === 'a blow of his own') key('KeyJ', true); else if (what === 'a blow to him') { h.inv = 0; X.dealDamage(h, { amount: 1, el: 'phys', kb: 0, ang: 0 }); }
    let n = 0; while (h.MAN && n < 120) { adv(1); n++; } key('KeyD', false); key('KeyJ', false); adv(40); return [up, n / 60];
  }, what);
  check(up && (what === 'nothing' ? t > .7 : t < .15), `the fist, and then ${what}: he is ${what === 'nothing' ? 'at it to its end' : 'let go of it at once'} (${t.toFixed(2)} s)`);
}
await wait(2500);
await page.evaluate(() => { const h = __ed.ED.hero; h.act = null; h.vx = h.vy = 0; __ed.BUS.emit('bossDown', { m: { x: h.x + 40, y: h.y, r: 10, el: 'phys', noLoot: true, bosOwnDeath: true } }); });
check(await plays('victory', 3000), 'a Warden down: a leap');
check(await plays('fist', 3000), 'and the fist after it');
await wait(1500);
await page.evaluate(() => { const h = __ed.ED.hero; h.inv = 0; h.act = null; h.hp = h.maxHp * .1; __ed.dealDamage(h, { amount: h.maxHp * .3, el: 'phys', kb: 0, ang: h.facing + Math.PI }); });   // a plain killing blow, from in front
let landedOk = true, by = null, laidAt = null, panel = false;
for (let i = 0; i < 60; i++) {
  await wait(100); s = await state(); if (s.by) by = s.by; if (!s.finite || s.id) landedOk = false; if (s.panel) { panel = true; laidAt = s.lay; break; }
}
check(by === 'back', 'a plain killing blow from in front: he goes down on his back (' + by + ')');
check(landedOk, 'every joint stays a number through the fall, and nothing he does of himself lies over it');
check(panel && laidAt > 0, 'the YOU DIED panel waits until he lies (he lay at ' + laidAt + ' s)');
check(s.downW > .7 && s.headZ < s.hipZ, 'he lies on his back (down ' + s.downW.toFixed(2) + ', head ' + s.headZ.toFixed(1) + ' high)');
await page.evaluate(() => { __ed.UI.closeAll(); __ed.reviveHero(__ed.ED.hero); __ed.goTown(); });
await page.waitForFunction(() => __ed.ED.mode === 'town' && __ed.ED.L.npcs); await wait(300);
s = await state();
check(s.act === 'gets_up' && s.id === null && s.finite && !s.dead, 'revived in town: he gets up off the ground (' + s.act + ')');
await wait(2200);
s = await state();
check(s.id === null && s.downW < .1 && s.headZ > s.hipZ, 'he is up and the rig has him back (' + s.id + ', down ' + s.downW.toFixed(2) + ')');

// ---- what slays him says how he goes down, and nothing lies over it ----
for (const [what, hit, word] of [['a crushing blow', { kb: 320 }, 'back'], ['fire', { el: 'fire' }, 'burnt'], ['frost', { el: 'frost' }, 'stiff'], ['lightning', { el: 'storm' }, 'heap'], ['a tick of poison', { el: 'venom', kb: 0, tags: ['dot'] }, 'knees'], ['a blast', { el: 'fire', kb: 200, tags: ['aoe', 'blast'] }, 'blown']]) {
  await open('depth-1'); await wait(1500); await page.evaluate(() => { __ed.DEV.god = false; });
  const r = await struck(Object.assign({ kill: true }, hit), 1.6);
  check(r.had > .5 && r.most === 0 && r.by.includes(word) && r.finite, 'slain by ' + what + ' while he puts loot away: ' + word + ', and none of that over it (' + JSON.stringify(r) + ')');
}

// ---- the gallery shows each: its gesture is said of his body, whole, and again ----
const shows = { 'arms-folded': 'wait', 'open-the-stash': 'stoops', 'use-the-waystone': 'lays', 'pick-up': 'stows', listening: 'attend', 'head-nod': 'dips', 'boss-victory': 'joy', 'level-up': 'pump' };
await open('gallery/poses/arms-folded');
for (const [name, act] of Object.entries(shows)) {
  const r = await page.evaluate(([n, act]) => { __ed.galOpen('poses', n); __ed.galReset(); const h = __ed.ED.hero, up = h.rig.update, seen = []; let fine = true; h.rig.update = function (dt, s) { up.call(this, dt, s); seen.push(s.act === act ? s.actN : 0); if (!Object.values(this.J).every(v => !Array.isArray(v) || v.every(Number.isFinite))) fine = false; }; try { for (let i = 0; i < 700; i++) __ed.game.advance(1 / 60); } finally { h.rig.update = up; } return { laps: new Set(seen.filter(Boolean).map(v => Math.floor(v / 1e6))).size, rests: seen.includes(0), fine }; }, [name, act]);
  check(r.laps > 1 && r.rests && r.fine, 'gallery ' + name + ' shows ' + act + ', and again (' + JSON.stringify(r) + ')');
}

// ---- the other two: a nod as a talk begins, and the celebrations; with the moves off, nobody ----
for (const [who, off] of [['codex'], ['dan'], ['wanderer', true]]) {
  await page.goto('about:blank'); await page.goto(url + (off ? '?moves=off' : '') + '#town'); await page.waitForFunction(() => window.__ed && __ed.ED.L && __ed.ED.hero && __ed.ED.hero.rig); await wait(300);
  if (!off) { await page.evaluate(id => { __ed.selectCharacter(id); __ed.goTown({}); }, who); await page.waitForFunction(id => __ed.ED.hero && __ed.ED.hero.character === id && __ed.ED.mode === 'town', who); await wait(1500); }
  await page.evaluate(() => { const h = __ed.ED.hero; h.act = null; h.vx = h.vy = 0; __ed.gainXp(h, 1e4); }); const fist = await plays('levelUp', 2500);
  check(fist === !off, who + (off ? ', the moves off: no fist for a level' : ': a fist for a level') + ' (' + fist + ')');
}

await browser.close();
if (problems.length) { console.error('manners: ' + problems.length + ' problem(s)\n  ' + problems.join('\n  ')); process.exit(1); }
console.log('manners: ' + seen.length + ' checks passed: the stash, the waystone, a talk, the landing with nothing over it, loot, a level, a Warden down, nothing over a knockdown or a death, the get-up, the gallery, the other two heroes and the moves off');
