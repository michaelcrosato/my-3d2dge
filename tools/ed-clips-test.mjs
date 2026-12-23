// The hero's captured animations in Emberdeep (src/emberdeep/96-hero-clips.js, the HERO set in src/mocap/sets/hero.js):
// each moment starts when it should and lets go when it should. In town: the stash opens his chest clip (he turns to
// the chest), the waystone his hands-on clip, a talk opens with a nod and he listens; walking off takes the body back.
// In a level: he lands as the depth's theme has it, with no clip over it (58-way-down.js); loot starts the upper-body
// reach, a level gained a fist pump, a boss down a victory jump. A flinch, a knockdown, every death and getting up are his
// body's own (24d-hero-falls.js): a clip that is on him lets go at the blow, and none lies over them; the YOU DIED panel
// waits until he is down, and revived in town he gets up off the ground. The gallery plays each one. Every joint stays a
// number, and no page error or engine warning may appear.
// Usage: node tools/ed-clips-test.mjs        (run node tools/build.mjs first; CHROMIUM_PATH picks a browser)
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
  const h = __ed.ED.hero, k = h.HCL, J = h.rig.J;
  return { id: k ? k.id : null, out: k ? k.out : null, t: k ? k.t : 0, mask: k ? k.mask : null, mocap: !!h.rig.mocap, mocapW: h.rig.mocap ? h.rig.mocapW || 0 : 0, by: h.dead && h.rigState ? h.rigState.dieBy || null : null, lay: h.lies ? h.lies.lay : undefined, act: h.act ? h.act.name : null, finite: Object.values(J).every(v => v.every(Number.isFinite)),
    downW: h.rig.downW || 0, headZ: J.head[2], hipZ: h.rig.o.hipZ, dead: !!h.dead, panel: __ed.UI.isOpen('death'), facing: h.facing, x: h.x, y: h.y };
});
async function open(hash) {
  await page.goto('about:blank'); await page.goto(url + '#' + hash);   // (a new hash alone would not reload the game)
  await page.waitForFunction(() => window.__ed && __ed.ED.L && __ed.ED.hero && __ed.ED.hero.rig);
  await wait(600);
}

// ---- town: the stash, the waystone, a talk ----
await open('town');
check(await page.evaluate(() => !!__ed.ED.hero.rig.HCL), 'the hero\'s rig is driven by the captured set');
await page.evaluate(() => { const h = __ed.ED.hero, c = __ed.ED.L.things.find(t => t.kind === 'stash'); h.x = c.x + 18; h.y = c.y + 6; h.facing = 0; c.use(h); });
await wait(500);
let s = await state();
check(s.id === 'chest' && s.mocap && s.finite, 'the stash opens: he plays Chest_Open (' + s.id + ')');
const toChest = await page.evaluate(() => { const h = __ed.ED.hero, c = __ed.ED.L.things.find(t => t.kind === 'stash'); return Math.abs(My3D2dge.angDiff(h.facing, Math.atan2(c.y - h.y, c.x - h.x))); });
check(toChest < .5, 'he turns to the chest (' + toChest.toFixed(2) + ' rad off)');
await page.evaluate(() => __ed.UI.closeAll());
await page.keyboard.down('KeyS'); await wait(450); await page.keyboard.up('KeyS');
// (on the game's state, not the clock: a busy machine gives the game fewer frames in the same wall time)
await page.waitForFunction(() => { const k = __ed.ED.hero.HCL; return !k || k.out; }, null, { timeout: 4000 }).catch(() => {});
s = await state();
check(s.id === null || s.out, 'walking off takes the body back (' + s.id + ', out ' + s.out + ')');
await page.evaluate(() => { const h = __ed.ED.hero, w = __ed.ED.L.waystone; h.x = w.x + 16; h.y = w.y + 4; __ed.UI.open('waystone'); });
await wait(400);
s = await state();
check(s.id === 'stone' && s.finite, 'the waystone opens: he plays Interact (' + s.id + ')');
await page.evaluate(() => __ed.UI.closeAll()); await wait(2600);
s = await state();
check(s.id === null && !s.mocap, 'a one-shot ends and lets go (' + s.id + ')');
const talker = await page.evaluate(() => { const h = __ed.ED.hero, n = __ed.ED.L.npcs.find(q => !q.S.service); if (!n) return null; h.x = n.x + 12; h.y = n.y + 2; h.vx = h.vy = 0; return n.S.name; });
if (talker) {
  await wait(150); await page.keyboard.press('KeyE'); await wait(350);
  s = await state();
  check(s.id === 'nod' && s.finite, 'talking to ' + talker + ': he nods (' + s.id + ')');
  await wait(1000);
  s = await state();
  check(s.id === 'listen' && s.finite, 'then listens (' + s.id + ')');
  for (let i = 0; i < 8 && await page.evaluate(() => { const k = __ed.ED.hero.HCL; return !!k && (k.id === 'listen' || k.id === 'nod') && !k.out; }); i++) { await page.keyboard.press('KeyE'); await wait(250); }   // E turns the pages, then closes the talk
  await wait(500);
  s = await state();
  check(s.id === null || s.out, 'the talk ends: he lets go (' + s.id + ')');
} else problems.push('no townsperson without a shop to talk to');

// ---- a level: loot, a blow that throws him down, a level, a boss down, a death, the get-up in town ----
/** wait (in the page, frame by frame) until the hero plays the moment id, for up to ms; true if he did */
const plays = (id, ms) => page.evaluate(([id, ms]) => new Promise(res => { const t0 = performance.now(); const f = () => { const k = __ed.ED.hero && __ed.ED.hero.HCL; if (k && k.id === id) return res(true); if (performance.now() - t0 > ms) return res(false); requestAnimationFrame(f); }; f(); }), [id, ms]);
await page.goto('about:blank'); await page.goto(url + '#depth-1');
check(await page.waitForFunction(() => window.__ed && __ed.ED.hero && __ed.ED.hero.act && __ed.ED.hero.act.name === 'dropin', null, { timeout: 15000 }).then(() => page.evaluate(() => new Promise(res => { let clip = false, down = false; const t0 = performance.now(), f = () => { const h = __ed.ED.hero; if (h.HCL) clip = true; if (h.rigState && h.rigState.landIn > 0) down = true; if (!h.act || performance.now() - t0 > 8000) return res(down && !clip); requestAnimationFrame(f); }; f(); }))), 'dropped into a depth: he lands as its theme has it, no clip laid over it');
await wait(1500);
await page.evaluate(() => { const h = __ed.ED.hero; __ed.ED.foes.length = 0; h.act = null; __ed.BUS.emit('pickup', { item: __ed.makeItem({ base: 'longsword', rarity: 0, ilvl: 1, R: __ed.RNG('t') }), h }); });
await wait(250);
s = await state();
check(s.id === 'pickup' && s.mask === 'upper' && s.finite, 'loot: he reaches for it with the upper body (' + s.id + ', ' + s.mask + ')');
await wait(900);
/** a clip on him (the reach for loot), then this blow: how much of a clip lies over his body from then on, step by step, for secs; what he does and dies of */
const struck = (hit, secs) => page.evaluate(([hit, secs]) => new Promise(res => {
  const h = __ed.ED.hero, up = h.rig.update, out = { most: 0, had: 0, acts: [], by: [], finite: true, n: 0 }; __ed.ED.foes.length = 0; h.inv = 0; h.act = null; h.hp = hit.kill ? h.maxHp * .1 : h.maxHp;
  __ed.BUS.emit('pickup', { item: __ed.makeItem({ base: 'longsword', rarity: 0, ilvl: 1, R: __ed.RNG('t') }), h });
  const t0 = __ed.game.time; let at = 0; h.rig.update = function (dt, s) { up.call(this, dt, s); if (!at) { out.had = Math.max(out.had, this.mocap ? this.mocapW || 0 : 0); return; } out.n++; if (this.mocap) out.most = Math.max(out.most, this.mocapW || 0); if (h.act && !out.acts.includes(h.act.name)) out.acts.push(h.act.name); if (s.dieBy && !out.by.includes(s.dieBy)) out.by.push(s.dieBy); if (!Object.values(this.J).every(v => !Array.isArray(v) || v.every(Number.isFinite))) out.finite = false; };
  const f = () => { const t = __ed.game.time - t0; if (!at && t > .3) { at = __ed.game.time; __ed.dealDamage(h, Object.assign({ amount: h.maxHp * (hit.kill ? .3 : .02), el: 'phys', kb: 0, ang: h.facing + Math.PI }, hit)); } if (at && __ed.game.time - at > secs) { h.rig.update = up; return res(out); } requestAnimationFrame(f); }; f();
}), [hit, secs]);
await page.evaluate(() => { __ed.DEV.god = false; });
{ const r = await struck({ kb: 260, knockdown: true }, 1.2); check(r.had > .5 && r.most === 0 && r.acts.includes('down') && r.finite && r.n > 20, 'knocked down while he reaches: the clip is off him at once, and none lies over his fall (' + JSON.stringify(r) + ')'); }
await wait(900);
await page.evaluate(() => { const h = __ed.ED.hero; h.act = null; h.vx = h.vy = 0; __ed.gainXp(h, 1e4); });
check(await plays('levelUp', 3000), 'a level gained while he stands still: a fist pump (Victory Fist Pump)');
await wait(2500);
await page.evaluate(() => { const h = __ed.ED.hero; h.act = null; h.vx = h.vy = 0; __ed.BUS.emit('bossDown', { m: { x: h.x + 40, y: h.y, r: 10, el: 'phys', noLoot: true, bosOwnDeath: true } }); });
check(await plays('victory', 3000), 'a boss down: he jumps with a fist raised (Victory)');
await wait(2500);
await page.evaluate(() => { const h = __ed.ED.hero; h.inv = 0; h.act = null; h.hp = h.maxHp * .1; __ed.dealDamage(h, { amount: h.maxHp * .3, el: 'phys', kb: 0, ang: h.facing + Math.PI }); });   // a plain killing blow, from in front
let landedOk = true, by = null, laidAt = null, panel = false;
for (let i = 0; i < 60; i++) {
  await wait(100); s = await state(); if (s.by) by = s.by; if (!s.finite || s.mocapW > 0) landedOk = false; if (s.panel) { panel = true; laidAt = s.lay; break; }
}
check(by === 'back', 'a plain killing blow from in front: he goes down on his back (' + by + ')');
check(landedOk, 'every joint stays a number through the fall, and no clip lies over it');
check(panel && laidAt > 0, 'the YOU DIED panel waits until he lies (he lay at ' + laidAt + ' s)');
check(s.downW > .7 && s.headZ < s.hipZ, 'he lies on his back (down ' + s.downW.toFixed(2) + ', head ' + s.headZ.toFixed(1) + ' high)');
await page.evaluate(() => { __ed.UI.closeAll(); __ed.reviveHero(__ed.ED.hero); __ed.goTown(); });
await page.waitForFunction(() => __ed.ED.mode === 'town' && __ed.ED.L.npcs); await wait(300);
s = await state();
check(s.act === 'gets_up' && s.id === null && s.finite && !s.dead, 'revived in town: he gets up off the ground (' + s.act + ')');
await wait(2200);
s = await state();
check(s.id === null && s.downW < .1 && s.headZ > s.hipZ, 'he is up and the rig has him back (' + s.id + ', down ' + s.downW.toFixed(2) + ')');

// ---- what slays him says how he goes down, and no clip lies over it ----
for (const [what, hit, word] of [['a crushing blow', { kb: 320 }, 'back'], ['fire', { el: 'fire' }, 'burnt'], ['frost', { el: 'frost' }, 'stiff'], ['lightning', { el: 'storm' }, 'heap'], ['a tick of poison', { el: 'venom', kb: 0, tags: ['dot'] }, 'knees'], ['a blast', { el: 'fire', kb: 200, tags: ['aoe', 'blast'] }, 'blown']]) {
  await open('depth-1'); await wait(1500); await page.evaluate(() => { __ed.DEV.god = false; });
  const r = await struck(Object.assign({ kill: true }, hit), 1.6);
  check(r.had > .5 && r.most === 0 && r.by.includes(word) && r.finite, 'slain by ' + what + ' while he reaches: ' + word + ', and no clip over it (' + JSON.stringify(r) + ')');
}

// ---- the gallery plays each captured moment ----
const names = ['arms-folded', 'open-the-stash', 'use-the-waystone', 'pick-up', 'listening', 'head-nod', 'boss-victory', 'level-up'];
const ids = ['wait', 'chest', 'stone', 'pickup', 'listen', 'nod', 'victory', 'levelUp'];
await open('gallery/poses/' + names[0]);
for (let i = 0; i < names.length; i++) {
  await page.evaluate(n => { __ed.galOpen('poses', n); __ed.galReset(); }, names[i]);
  await plays(ids[i], 3000); await wait(100);   // (frame by frame: half a second of wall time on a busy machine drew too few frames, and the last take was still on)
  s = await state();
  check(s.id === ids[i] && s.mask === null && s.finite, 'gallery ' + names[i] + ' plays ' + ids[i] + ' (' + s.id + ')');
}
await page.evaluate(() => { __ed.galOpen('poses', 'pick-up'); __ed.galReset(); });
await wait(2400);
s = await state();
check(s.id === 'pickup' && s.t < 2.1, 'a gallery take runs again after it ends (t ' + s.t.toFixed(2) + ')');
await page.evaluate(() => { __ed.galOpen('poses', 'idle'); __ed.galReset(); });
await wait(300);
s = await state();
check(s.id === null && !s.mocap, 'a procedural pose in the gallery has the rig back');

await browser.close();
if (problems.length) { console.error('hero clips: ' + problems.length + ' problem(s)\n  ' + problems.join('\n  ')); process.exit(1); }
console.log('hero clips: ' + seen.length + ' checks passed: the stash, the waystone, a talk, the landing without a clip, loot, a level, a boss down, no clip over a knockdown or a death, the get-up and the gallery');
