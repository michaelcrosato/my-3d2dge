// The Gallery's playground (src/emberdeep/93-playground.js) and its two reels (92-gallery.js): every hero in both versions
// and both places, as a person would try them, on a laptop and on a phone.
//   1. #playground opens the yard in the new version with the chosen hero's own body: it moves by the keys, jumps and
//      swings, and the world draws him where the new version's body is; E (a pad's Y) is use (a chest opens), J the
//      sword, and a quick full turn of the stick twirls (the twirl has no face button of its own)
//   2. G turns the yard to the game version: the game's own hero code moves him (his keys, a skill, the dodge) among
//      training dummies, by the keys the player chose in Settings > Controls; G turns it back, and the body comes in
//      where the game's hero stood
//   3. N takes each hero in turn, in both versions: the Wanderer, Codex and Dan in their own bodies, each moving and
//      striking, every joint a number
//   4. Esc opens the game's pause menu with the playground's rows (the world stopped; HERO takes the next; Esc closes
//      it); BACK TO THE GALLERY leaves for the Gallery's Playground reel, the page's own hero and keys given back (the
//      player's own keys, not the defaults)
//   5. the side course: the platformer's jump with each hero, and no game version there (a notice); on a pad no how-to
//      line of a station is shown with a hole where a move has no button; left, the view the page had is back (the
//      Gallery is not seen from the side)
//   6. the Clips reel: each clip of the page's sets plays on the hero, a hero without a person's body has the Wanderer
//      stand in, and its last entry is the Mocap Lab; a looping clip lets go of him when another reel is taken
//   7. the addresses: #playground/yard/<hero>/<version>, #playground/side, #gallery/playground/side, #gallery/clips/<set:clip>
//   8. on a phone: the new version's buttons and the bar (MENU, HERO, GAME / NEW, VIEW), its taps, and the game's own
//      buttons in the game version
//   9. from above (Top-down, where figures are drawn taller than the world): on the monkey bars his figure takes their
//      scale, and a crouch lets go of them with no slam; hanging from a ledge it is drawn down from the lip; talking, he
//      stands beside the villager, not between him and the camera; the rope is taken once a flight
//   and nothing done here is saved: the hero's save is the same after as before. No page error or engine warning.
// Usage: node tools/ed-playground-test.mjs        (run node tools/build.mjs first; CHROMIUM_PATH picks a browser)
import { chromium } from './browser.mjs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { mkdirSync } from 'node:fs';

const url = pathToFileURL(resolve('examples/emberdeep.html')).href, out = 'check-output/ed-playground';
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
const problems = [], seen = [];
const check = (ok, what) => { (ok ? seen : problems).push(what); console.log((ok ? '  ok   ' : '  FAIL ') + what); };
const WAIT = 20000;   // (how long a moment may take on a busy machine: the wait ends as soon as it comes)
let page;
async function fresh(o = {}) {
  if (page) await page.context().close();
  const ctx = await browser.newContext(Object.assign({ viewport: { width: 1100, height: 720 } }, o));
  page = await ctx.newPage();
  page.on('pageerror', e => problems.push('page error: ' + e.message));
  page.on('console', m => { if (m.type() === 'error' || (m.type() === 'warning' && /^(my-3D2dge|EMBERDEEP):/.test(m.text()))) problems.push(m.type() + ': ' + m.text().slice(0, 300)); });
}
async function open(hash, mode = 'playground') {
  await page.goto('about:blank'); await page.goto(url + '#' + hash);   // (a new hash alone would not reload the game)
  await page.waitForFunction(m => window.__ed && __ed.ED && __ed.ED.mode === m && __ed.ED.hero && __ed.ED.hero.rig, mode, { timeout: 60000 });
  await page.waitForTimeout(400);
}
const ev = (f, a) => page.evaluate(f, a);
const until = (f, a, what) => page.waitForFunction(f, a, { timeout: WAIT, polling: 50 }).then(() => true, () => { problems.push('never: ' + what); return false; });
const state = () => ev(() => {
  const P = __ed.PG, s = P.state(), h = __ed.ED.hero, Y = __ed.game.sceneName === 'playground' ? P.inYard : null, J = h && h.rig && h.rig.J;
  return Object.assign(s, { scene: __ed.game.sceneName, mode: __ed.ED.mode, char: h && h.character, body: h && h.rig && h.rig.constructor.name, x: h ? h.x : 0, y: h ? h.y : 0,
    mx: Y ? Y.mover.x : 0, mz: Y ? Y.mover.z : 0, act: !!(h && h.act), dodge: h ? h.dodgeT > 0 : false, blade: Y ? !!Y.blade.state : false, foes: __ed.ED.foes.filter(m => m.alive).map(m => m.kind),
    finite: !J || Object.values(J).every(v => !v || !Array.isArray(v) || v.every(Number.isFinite)), jump: !!(__ed.game.input.map && __ed.game.input.map.jump), s0: !!(__ed.game.input.map && __ed.game.input.map.s0) });
});
const hold = async (key, ms) => { await page.keyboard.down(key); await page.waitForTimeout(ms); await page.keyboard.up(key); };
const shot = n => page.screenshot({ path: out + '/' + n + '.png' });

await fresh();
await page.goto(url); await page.waitForFunction(() => window.__ed && __ed.ED && __ed.ED.mode === 'title', null, { timeout: 60000 });
const saved = await ev(() => JSON.stringify(Object.keys(localStorage).filter(k => /^ed:save/.test(k)).map(k => [k, localStorage.getItem(k)])));

// ---- 1. the yard, new version ----
console.log('\n1. the yard, the new version');
await open('playground');
let s = await state();
check(s.place === 'yard' && s.version === 'new' && s.char === 'wanderer' && s.body === 'Humanoid', `#playground: the yard, the new version, the Wanderer in his own body (${s.place}, ${s.version}, ${s.char}, ${s.body})`);
check(await ev(() => __ed.ED.hero.rig.o.weapon === 'swordbow' && !!__ed.ED.hero.rig.clips), 'his sword hand can hold a bow, an axe and a rod, and he plays the yard\'s captured clips');
check(s.jump && !s.s0, 'the keys are the new version\'s (a jump, no skill slots)');
const x0 = s.mx; await hold('KeyD', 700);
await until(x => Math.abs(__ed.PG.inYard.mover.x - x) > 8, x0, 'the new version\'s body moving on D');
s = await state();
check(Math.abs(s.mx - x0) > 8 && Math.abs(s.x - s.mx) < 1.5, `D moves the body, and the world draws him where it is (${(s.mx - x0).toFixed(1)} units; drawn ${Math.abs(s.x - s.mx).toFixed(2)} off)`);
await page.keyboard.press('Space');
check(await until(() => __ed.PG.inYard.mover.z > 2, null, 'a jump'), 'Space jumps');
await until(() => __ed.PG.inYard.mover.onGround, null, 'landing');
await page.keyboard.press('KeyJ');
check(await until(() => !!__ed.PG.inYard.blade.state, null, 'a cut'), 'J cuts with the sword');
// E (a pad's Y) is use: the chest in front of him opens; J by it is the sword still
await until(() => !__ed.PG.inYard.blade.state, null, 'the cut ending');
await ev(() => { const Y = __ed.PG.inYard, c = Y.chest; Object.assign(Y.mover, { x: c.x, y: c.y + (c.hy || 5) + 9, z: 0, vx: 0, vy: 0, facing: -Math.PI / 2 }); });
await page.waitForTimeout(150);
check(await ev(() => __ed.PG.prompt) === 'open', 'the prompt by the chest is its own ("Open the chest")');
await page.keyboard.press('KeyE');
check(await until(() => __ed.PG.inYard.chest.shape === 'pgChestOpen', null, 'the chest opening'), 'E uses: the chest in front of him opens');
// a quick full turn of the stick twirls: the twirl has no face button of its own (the keyboard's eight ways, gone round)
await until(() => !__ed.PG.inYard.find, null, 'the chest done');
let held = [];
for (const keys of [['KeyW'], ['KeyW', 'KeyD'], ['KeyD'], ['KeyD', 'KeyS'], ['KeyS'], ['KeyS', 'KeyA'], ['KeyA'], ['KeyA', 'KeyW'], ['KeyW']]) {
  for (const k of keys) if (!held.includes(k)) await page.keyboard.down(k);
  for (const k of held) if (!keys.includes(k)) await page.keyboard.up(k);
  held = keys; await page.waitForTimeout(45);
}
for (const k of held) await page.keyboard.up(k);
check(await until(() => !!__ed.PG.inYard.mover.twirling, null, 'a twirl'), 'a quick turn of the stick twirls, with no button of its own');
await until(() => !__ed.PG.inYard.mover.twirling, null, 'the twirl ending');
await ev(() => Object.assign(__ed.PG.inYard.mover, { x: 23 * 16 + 8, y: 22 * 16 + 30, z: 0, vx: 0, vy: 0, facing: 0 })); await page.waitForTimeout(250);
check(await ev(() => __ed.PG.station) === 'crates', 'by the crates, their how-to (the station held)');
await ev(() => Object.assign(__ed.PG.inYard.mover, { x: 16 * 16 + 8, y: 13 * 16 + 8, z: 0, vx: 0, vy: 0, facing: 0 }));   // (back on open ground, clear of the chest)
await page.waitForTimeout(200);
await shot('1-new'); s = await state(); check(s.finite, 'every joint a number');

// ---- 2. the game version ----
console.log('\n2. the game version');
await ev(() => { __ed.CONTROL.bindings.bag = ['KeyU']; });   // (a key the player chose in Settings > Controls, as its page keeps one; not saved, so it goes with the page)
await page.waitForTimeout(500); await page.keyboard.press('KeyG');
check(await until(() => __ed.PG.state().version === 'game', null, 'the game version'), 'G turns to the game version');
s = await state();
check(s.s0 && !s.jump, 'its keys are the game\'s own (the skill slots, no jump)');
const bagKeys = () => ev(() => { const m = __ed.game.input.map; return (m.bag || []).join() + (m.pgHero && m.pgVersion ? ' +2' : ''); });
let bag = await bagKeys();
check(/\bKeyU\b/.test(bag) && !/KeyI/.test(bag) && / \+2$/.test(bag), `and the player's own: the key chosen in Settings > Controls is the bag's here, beside the playground's two (${bag})`);
check(s.foes.length === 3 && s.foes.every(f => /dummy/.test(f)), `three training dummies stand by the slime pen (${s.foes.join(', ')})`);
const gx = s.x; await hold('KeyA', 700);
check(await until(x => Math.abs(__ed.ED.hero.x - x) > 8, gx, 'the game\'s hero moving'), 'A moves him by the game\'s own code');
await page.keyboard.press('KeyJ');
check(await until(() => !!__ed.ED.hero.act, null, 'a skill'), 'J (his first slot) uses his skill');
await until(() => !__ed.ED.hero.act, null, 'the skill ending'); await page.waitForTimeout(200);
await page.keyboard.press('Space');
check(await until(() => __ed.ED.hero.dodgeT > 0, null, 'a dodge'), 'Space dodges, as in the game');
await page.waitForTimeout(500); await shot('2-game');
const pot = await ev(() => __ed.ED.hero.potions); await page.keyboard.press('KeyQ');
check(await until(p => __ed.ED.hero.potions < p, pot, 'a potion'), 'Q drinks a potion, as in the game');
const wasAt = await ev(() => [__ed.ED.hero.x, __ed.ED.hero.y]);
await page.keyboard.press('KeyG');
check(await until(() => __ed.PG.state().version === 'new', null, 'the new version again'), 'G turns it back');
s = await state();
check(Math.hypot(s.mx - wasAt[0], s.y - wasAt[1]) < 2 && s.foes.length === 0, `the new version's body comes in where he stood, and the dummies go (${Math.hypot(s.mx - wasAt[0], s.y - wasAt[1]).toFixed(1)} off)`);

// ---- 3. every hero, both versions ----
console.log('\n3. every hero, in both versions');
for (const version of ['new', 'game']) {
  await ev(v => __ed.PG.version(v), version);
  for (const [id, body] of [['codex', 'CodexRig'], ['dan', 'DanRig'], ['wanderer', 'Humanoid']]) {
    await page.keyboard.press('KeyN');
    if (!await until(c => __ed.ED.hero.character === c, id, id)) continue;
    await ev(v => { const h = __ed.ED.hero, Y = __ed.PG.inYard, x = 16 * 16 + 8, y = 13 * 16 + 8; if (v === 'new') Object.assign(Y.mover, { x, y, z: 0, vx: 0, vy: 0, facing: 0 }); else Object.assign(h, { x, y, vx: 0, vy: 0 }); }, version);   // (each from the open ground north of the start, room to walk south)
    await page.waitForTimeout(150); s = await state();
    const y0 = version === 'new' ? await ev(() => __ed.PG.inYard.mover.y) : s.y, key = version === 'new' ? 'KeyS' : 'KeyW';
    await page.keyboard.down(key);   // (held until he has moved, from where he stood: a fixed hold can be too short on a busy machine)
    const moved = await until(([v, y]) => Math.abs((v === 'new' ? __ed.PG.inYard.mover.y : __ed.ED.hero.y) - y) > 5, [version, y0], id + ' moving');
    await page.keyboard.up(key);
    await page.keyboard.press('KeyJ');
    const struck = await until(v => v === 'new' ? !!__ed.PG.inYard.blade.state : !!__ed.ED.hero.act, version, id + ' striking');
    await page.waitForTimeout(400); s = await state();
    check(s.body === body && moved && struck && s.finite, `${id} (${version}): his own body (${s.body}), moving and striking, every joint a number (moved ${moved}, struck ${struck}, joints ${s.finite})`);
    await shot(`3-${version}-${id}`);
  }
}
await ev(() => __ed.PG.version('new'));

// ---- 4. the menu, and back to the Gallery ----
console.log('\n4. the menu (Esc), and back to the Gallery');
const menuOpen = () => until(() => __ed.UI.isOpen('pause'), null, 'the menu');
await page.keyboard.press('Escape');
check(await menuOpen() && await ev(() => __ed.game.sceneName === 'playground'), 'Esc opens the menu, and stays in the yard');
let rows = await ev(() => __ed.PG.pauseRows().map(r => r[0]));
check(rows.length >= 8 && /HERO/.test(rows[1]) && rows[2] === await ev(() => window.My3D2dge.t('playground.version.game').toUpperCase()) && /GALLERY/.test(rows[rows.length - 1]), `the menu's rows are the playground's, its version row the other version (${rows.join(' | ')})`);
const mx0 = await ev(() => __ed.PG.inYard.mover.x); await hold('KeyD', 400);
check(await ev(x => __ed.PG.inYard.mover.x === x, mx0), 'the world stops while it is open');
await shot('4-menu');
await page.keyboard.press('ArrowDown'); await page.waitForTimeout(80); await page.keyboard.press('Enter');
check(await until(() => __ed.ED.hero.character === 'codex', null, 'the next hero from the menu') && await ev(() => __ed.UI.isOpen('pause')), 'its HERO row takes the next hero, the menu staying open');
await page.keyboard.press('Escape');
check(await until(() => !__ed.UI.isOpen('pause'), null, 'the menu closing'), 'Esc closes it again');
await page.keyboard.press('Escape'); await menuOpen();
for (let i = 0; i < rows.length - 1; i++) { await page.keyboard.press('ArrowDown'); await page.waitForTimeout(40); }
await page.keyboard.press('Enter');
check(await until(() => __ed.game.sceneName === 'gallery', null, 'the Gallery'), 'its last row, BACK TO THE GALLERY, leaves for the Gallery');
s = await ev(() => ({ reel: __ed.ED.mode === 'gallery' && __ed.galItems().join(','), hero: __ed.ED.hero && __ed.ED.hero.character, jump: !!__ed.game.input.map.jump, s0: !!__ed.game.input.map.s0 }));
check(s.reel === 'yard,side' && s.hero === 'wanderer' && !s.jump && s.s0, `at its Playground reel, the page's hero and keys given back (${s.reel}, ${s.hero})`);
bag = await bagKeys();
check(/\bKeyU\b/.test(bag) && !/KeyI/.test(bag) && !/ \+2$/.test(bag), `and the keys are the player's own, as the game applies them: the bag's is the key chosen in Settings, not the default (${bag})`);
const saves = () => ev(() => JSON.stringify(Object.keys(localStorage).filter(k => /^ed:save/.test(k)).map(k => [k, localStorage.getItem(k)])));
check(await saves() === saved, 'nothing done in the playground is saved (a potion drunk, the heroes changed)');
await shot('4-gallery');

// ---- 5. the side course ----
console.log('\n5. the side course');
const view0 = await ev(() => { const was = __ed.game.baseView.id; __ed.game.setView('threequarter'); return was; });   // (a view of the player's choosing, not saved: the course takes its own and gives this one back)
await page.waitForTimeout(500); await page.keyboard.press('ArrowRight'); await page.waitForTimeout(400); await page.keyboard.press('Enter');
check(await until(() => __ed.game.sceneName === 'playside', null, 'the side course'), 'Enter on the side course goes in');
if (await ev(() => __ed.game.sceneName) !== 'playside') { console.log('   (scene ' + await ev(() => __ed.game.sceneName) + ': going in by hand)'); await ev(() => __ed.game.go('playside', { place: 'side' })); await page.waitForTimeout(500); }
// every hero in turn, from the one it opens with: the last visit's (section 4's HERO row left Codex), as the yard's way
// in names him (playEnter); N takes the next. (Each switch is waited for: a check made before the key's frame would pass
// on the hero still standing there)
const order = await ev(() => Object.keys(__ed.CHARACTERS)), first = await ev(() => __ed.ED.hero.character);
for (let k = 0; k < order.length; k++) {
  const id = order[(order.indexOf(first) + k) % order.length];
  if (k) { await hold('KeyN', 80); await until(c => __ed.ED.hero.character === c, id, id); }
  await until(() => __ed.PG.onSide.hero.onGround, null, 'standing');
  const z0 = await ev(() => __ed.PG.onSide.hero.z); await page.keyboard.press('Space');
  check(await until(z => __ed.PG.onSide.hero.z > z + 4, z0, id + ' jumping'), `${id} jumps on the side course`);
}
await page.keyboard.press('KeyG'); await page.waitForTimeout(300);
check(await ev(() => __ed.PG.state().version) !== 'game', 'G there brings no game version (a notice says why)');
s = await ev(() => ({ view: __ed.game.baseView.id }));
check(s.view === 'side', `the course is seen from the side (${s.view})`);
// a station's how-to on each device: by the keys the twirl has its key's line; on a pad, where it has no button, that
// line is left out and no line is shown with a hole in it (a key left out of the middle or the end of a sentence)
const howto = dev => ev(dev => { const I = __ed.game.input, was = I.lastDevice; I.lastDevice = dev; try { return __ed.PG.howto('carry'); } finally { I.lastDevice = was; } }, dev);
let how = await howto('keyboard');
check(how.length === 4 && how.some(l => /\[[^\]\s][^\]]*\] twirls/.test(l)), `by the keys the crates' station has four how-to lines, the twirl's key or button among them (${how.join(' | ')})`);
how = await howto('gamepad');
check(how.length === 3 && how.every(l => !/\{key:|\[\s*\]|(,| or| and)\s*$|\s{2,}/.test(l)) && how.some(l => /stick$/.test(l)), `on a pad three, none with a hole where the twirl has no button (${how.join(' | ')})`);
await shot('5-side'); await page.keyboard.press('Escape'); await menuOpen();
rows = await ev(() => __ed.PG.pauseRows().map(r => r[0]));
check(rows.length === 8 && /YARD/.test(rows[2]), `the side course's menu has no version row, and goes to the yard (${rows.join(' | ')})`);
for (let i = 0; i < rows.length - 1; i++) { await page.keyboard.press('ArrowDown'); await page.waitForTimeout(40); }
await page.keyboard.press('Enter');
await until(() => __ed.game.sceneName === 'gallery', null, 'the Gallery again');
s = await ev(() => ({ view: __ed.game.baseView.id, seen: __ed.game.view.id }));
check(s.view === 'threequarter' && s.seen === 'threequarter', `the Gallery is seen in the view the page had, not from the side (${s.view}, drawn in ${s.seen})`);
bag = await bagKeys();
check(/\bKeyU\b/.test(bag) && !/KeyI/.test(bag), `and the player's own keys are back after the course too (${bag})`);
await ev(v => __ed.game.setView(v), view0);

// ---- 6. the Clips reel ----
console.log('\n6. the Clips reel');
const clips = await ev(() => { __ed.galOpen('clips'); __ed.galReset(); return __ed.galItems(); });
check(clips.length >= 36 && clips[clips.length - 1] === 'LAB:mocap-lab' && clips.includes('HERO:Victory') && clips.includes('YARD:Victory'), `every clip of the page's sets, and last the Mocap Lab (${clips.length})`);
for (const k of ['HERO:Victory', 'YARD:Sitting_Enter', 'YARD:Wave_Hello']) {
  const n = k.split(':')[1];
  await ev(k => { __ed.galOpen('clips', k.toLowerCase().replace(/ /g, '-')); __ed.galReset(); }, k);
  check(await until(n => __ed.ED.hero.rig.clips && __ed.ED.hero.rig.clips.name === n, n, k), `${k} plays on the hero`);
}
await shot('6-clips');
// a clip lets go of him as its reel is left: a loop does not play on over the pose the next reel shows
await ev(() => { __ed.galOpen('clips', 'hero:idle_foldarms_loop'); __ed.galReset(); });
check(await until(() => __ed.ED.hero.rig.clips && __ed.ED.hero.rig.clips.is('Idle_FoldArms_Loop'), null, 'a looping clip'), 'HERO:Idle_FoldArms_Loop, a loop, plays on the hero');
await ev(() => { __ed.galOpen('poses'); __ed.galReset(); }); await page.waitForTimeout(300);
s = await ev(() => { const r = __ed.ED.hero.rig; return { reel: __ed.GAL.reels[__ed.GAL.reel], playing: !!(r.clips && r.clips.playing), clip: r.clips && r.clips.name, held: !!r.mocap }; });
check(s.reel === 'poses' && !s.playing && !s.held, `and lets go of him when the Poses reel is taken: no clip plays over its pose (${s.reel}, ${s.playing ? s.clip : 'none playing'})`);

// ---- 7. the addresses ----
console.log('\n7. the addresses');
await open('playground/yard/dan/game');
s = await state(); check(s.char === 'dan' && s.version === 'game' && s.body === 'DanRig', `#playground/yard/dan/game (${s.char}, ${s.version})`);
await open('playground/side'); s = await state(); check(s.scene === 'playside' && s.place === 'side', '#playground/side');
await open('gallery/playground/side', 'gallery'); check(await ev(() => __ed.galItems().join(',') === 'yard,side'), '#gallery/playground/side');
await open('gallery/clips/hero:victory', 'gallery'); check(await until(() => __ed.ED.hero.rig.clips && __ed.ED.hero.rig.clips.name === 'Victory', null, 'the clip by address'), '#gallery/clips/hero:victory plays it');
await page.goto('about:blank'); await page.goto(url + '?character=codex#gallery/clips/yard:victory');
await page.waitForFunction(() => window.__ed && __ed.ED && __ed.ED.mode === 'gallery' && __ed.ED.hero, null, { timeout: 60000 });
check(await until(() => __ed.ED.hero.character === 'wanderer' && __ed.ED.hero.rig.clips && __ed.ED.hero.rig.clips.name === 'Victory', null, 'the stand-in'), 'with Codex chosen, the Wanderer stands in for the clips');
await ev(() => { __ed.galOpen('poses'); __ed.galReset(); });
check(await ev(() => __ed.ED.hero.character === 'codex'), 'and Codex is back for the other reels');

// ---- 9. from above ----
console.log('\n9. from above (Top-down)');
await fresh(); await open('playground/yard/wanderer/new');
await ev(() => __ed.chooseView('topdown'));
const again = async () => { await ev(() => __ed.game.go('playground', { place: 'yard', hero: 'wanderer', version: 'new' })); await until(() => __ed.ED.mode === 'playground' && __ed.PG.inYard.mover && !__ed.PG.inYard.mover.swimming && __ed.PG.inYard.mover.onGround, null, 'the yard again'); await page.waitForTimeout(300); };
const put = (x, y, z, f, air) => ev(([x, y, z, f, air]) => { const m = __ed.PG.inYard.mover; m.x = x; m.y = y; m.z = z; m.vx = m.vy = m.vz = 0; m.facing = f; if (air) m.onGround = false; }, [x, y, z, f, air]);
// watch every frame for what a step could miss: a slam, a second catch of the rope
const watch = () => ev(() => { const W = window.__w = { slam: false, ropes: 0, was: false, on: true }; const m = () => __ed.PG.inYard.mover; (function w() { const M = m(); if (M.trick === 'slam') W.slam = true; if (M.swinging && !W.was) W.ropes++; W.was = !!M.swinging; if (W.on) requestAnimationFrame(w); })(); });
await put(228, 104, 0, Math.PI); await page.waitForTimeout(200); await watch();
await hold('Space', 80);
check(await until(() => __ed.PG.inYard.mover.onRail && __ed.ED.hero.holdK > .99 && __ed.ED.hero.holdZ === 0, null, 'the bars at his scale'), 'on the monkey bars his figure is drawn at their scale, from the ground under him (as the bars are)');
await hold('KeyA', 1200);   // (hand over hand, out over the pond)
await hold('KeyC', 150);
check(await until(() => __ed.PG.inYard.mover.swimming, null, 'into the pond') && !(await ev(() => window.__w.slam)), 'a crouch lets go of the bars: he drops into the pond, and no slam');
await again(); await put(312, 104, 30, -Math.PI / 2, true); await hold('KeyW', 150);   // (falling just short of the ledge, steered at it)
check(await until(() => __ed.PG.inYard.mover.hanging && __ed.ED.hero.holdK > .99 && __ed.ED.hero.holdZ === 52, null, 'the ledge from its lip'), 'hanging from a ledge his figure is drawn down from its lip (52)');
await again(); await put(440, 250, 0, -Math.PI / 2);
await page.keyboard.down('KeyW'); await until(() => { const Y = __ed.PG.inYard; return Math.hypot(Y.mover.x - Y.vill.x, Y.mover.y - Y.vill.y) < 23; }, null, 'up to the villager'); await page.keyboard.up('KeyW');
await page.waitForTimeout(150); await hold('KeyE', 60); await page.waitForTimeout(700);
const side = await ev(() => { const Y = __ed.PG.inYard, g = __ed.game.view.screenDirToGround(0, 1), cam = Math.atan2(g[1], g[0]), a = Math.atan2(Y.mover.y - Y.vill.y, Y.mover.x - Y.vill.x); let d = a - cam; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return { talking: !!Y.find && Y.find.what === Y.vill, off: Math.abs(d) }; });
check(side.talking && side.off > .7, `talking, he stands beside the villager, not between him and the camera (${(side.off * 180 / Math.PI).toFixed(0)} degrees off the camera's line)`);
await again(); await watch(); await put(150, 248, 24, Math.PI, true);   // (in the air beside the rope, as a jump off the bank brings him)
check(await until(() => __ed.PG.inYard.mover.swinging, null, 'the rope'), 'in the air beside the rope, he takes it');
await page.waitForTimeout(500); await hold('Space', 60);
await until(() => { const M = __ed.PG.inYard.mover; return M.onGround || M.swimming; }, null, 'down from the rope');
const ropes = await ev(() => { window.__w.on = false; return window.__w.ropes; });
check(ropes === 1, `let go with a hop, he comes down without taking the rope again (${ropes} catch${ropes === 1 ? '' : 'es'})`);

// ---- 8. on a phone ----
console.log('\n8. on a phone');
await fresh({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
await open('playground');
await page.touchscreen.tap(422, 200); await page.waitForTimeout(300);
const buttons = () => ev(() => [...document.querySelectorAll('.ed-touch [data-act]')].filter(b => b.offsetParent).map(b => b.dataset.act));
let b = await buttons();
check(['jump', 'attack', 'dodge', 'crouch', 'interact', 'pull', 'lock', 'sprint', 'pause', 'pgHero', 'pgVersion', 'camView'].every(a => b.includes(a)) && !b.includes('twirl'), `the new version's eight buttons and the bar (${b.join(' ')})`);
const tapAct = async a => { const r = await ev(a => { const q = document.querySelector('.ed-touch [data-act="' + a + '"]').getBoundingClientRect(); return [q.left + q.width / 2, q.top + q.height / 2]; }, a); await page.touchscreen.tap(r[0], r[1]); };
await tapAct('pgHero'); check(await until(() => __ed.ED.hero.character === 'codex', null, 'the next hero by a tap'), 'HERO takes the next hero');
await tapAct('pgVersion'); check(await until(() => __ed.PG.state().version === 'game', null, 'the game version by a tap'), 'GAME turns to the game version');
await page.waitForTimeout(300); b = await buttons();
check(b.includes('s0') && b.includes('dodge') && !b.includes('jump'), `and there the game's own buttons (${b.join(' ')})`);
await shot('8-phone');
await tapAct('pause'); check(await until(() => __ed.UI.isOpen('pause'), null, 'the menu by a tap') && await ev(() => __ed.game.sceneName === 'playground'), 'MENU opens the menu');

await browser.close();
console.log(problems.length ? `\n${problems.length} PROBLEMS:\n  ` + problems.join('\n  ') : `\nall ${seen.length} checks passed`);
process.exit(problems.length ? 1 : 0);
