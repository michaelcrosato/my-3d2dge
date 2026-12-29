// What every playable character must do (src/emberdeep/18-characters.js), checked in the built game, for one hero or
// all of them: its entry is complete and its body keeps the contract (checkRig); it is picked in the character menu
// and keeps its own save; it moves and dodges; every starting skill casts and one at least hurts; every shared skill
// works with its body and its Echo keeps that body; it arrives in a depth, drinks, is knocked down, dies and is revived;
// it takes the hero's moves (knocked off its feet, a keg lifted, carried and thrown, a canal swum: src/emberdeep/24-moves.js;
// then every move whose row has a stage in some depth, whoever made it: src/emberdeep/18-characters.js, one row a move: begun
// there, played to its end, his hands where they hold); it shows
// on the paper doll, the title and in the gallery; it plays in every view and on a phone held upright.
// Usage: node tools/ed-character-test.mjs [--character codex,dan | --all] [--only moves,void] [--page examples/emberdeep.html] [--out dir] [--quick]
//   --all (the default) tests every registered character; --quick skips the shared skills and the phone; --only does the checks named,
//   and what they stand on (seconds, for a move being made): entry, menu, walk, skills, shared, doll, depth, moves, void, views, title, phone.
//   A name there is none of ends the run (tools/asked.mjs).
// Run node tools/build.mjs first (npm test does). Screenshots and results.json go to check-output/character-<id>.
// Exit code 1 on any failure, each with the reason in one line. Codex's own rules (its pages) stay in ed-codex-test.mjs.
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from './browser.mjs';
import { asked, options, refuse } from './asked.mjs';
import { windows } from './ed-windows.mjs';

const PARTS = ['entry', 'menu', 'walk', 'skills', 'shared', 'doll', 'depth', 'moves', 'void', 'views', 'title', 'phone'];
options(['character', 'only', 'page', 'out'], ['--all', '--quick']); const ONLY = asked('only', PARTS), on = (...ps) => ps.some(p => ONLY.includes(p));
const opt = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 && process.argv[i + 1] && !process.argv[i + 1].startsWith('--') ? process.argv[i + 1] : d; };
const url = pathToFileURL(resolve(opt('page', 'examples/emberdeep.html'))).href, quick = process.argv.includes('--quick');
if (quick && !on(...PARTS.filter(p => !/shared|phone/.test(p)))) refuse('--quick leaves out shared and phone: nothing is left of --only ' + ONLY.join(','));
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
const VIEWS = ['iso', 'topdown', 'side'];
const WAIT = 60000;   // (how long a moment may take on a busy machine: the wait ends as it comes, and only what never comes waits it out)

/** a page that records page errors, console errors and engine warnings (my-3D2dge: / EMBERDEEP:) */
async function open(ctx, address) {
  const p = await ctx.newPage(), log = { errors: [], warnings: [] };
  p.on('pageerror', e => log.errors.push(e.message));
  p.on('console', m => { const t = m.text(); if (m.type() === 'error') log.errors.push(t); else if (m.type() === 'warning' && /^(my-3D2dge|EMBERDEEP)/.test(t) && !/GPU lighting unavailable/.test(t)) log.warnings.push(t); });   // (no GPU here is not the hero's fault)
  await p.goto(address);
  await p.waitForFunction(() => window.__ed);
  return { p, log };
}
const key = async (p, code, ms = 90) => { await p.keyboard.down(code); await p.waitForTimeout(ms); await p.keyboard.up(code); await p.waitForTimeout(90); };
/** click (or tap) a canvas button by its label (the title menu, the pause menu) */
async function button(p, label, touch = false) {
  await p.waitForFunction(label => __ed.UI.hot.some(h => h.label === label), label, { timeout: WAIT });
  const xy = await p.evaluate(label => {
    const { game, UI } = __ed, sc = game.screen, h = UI.hot.find(h => h.label === label), r = sc.canvas.getBoundingClientRect();
    return [r.left + ((h.x + h.w / 2) * sc.S + sc.OX - Math.round(sc.fx * sc.S)) / sc.dpr, r.top + ((h.y + h.h / 2) * sc.S + sc.OY - Math.round(sc.fy * sc.S)) / sc.dpr];
  }, label);
  if (touch) await p.touchscreen.tap(...xy); else await p.mouse.click(...xy);
  await p.waitForTimeout(150);
}
/** NEW GAME on the title, the hero's card, BEGIN: as a new hero straight down into depth 1 (58-way-down.js), and from there home; CONTINUE, as a saved one, into town */
async function choose(p, C, touch = false) {
  await windows(p, { touch }).begin(C.name);
  await p.waitForFunction(() => __ed.ED.mode === 'town' || (__ed.ED.mode === 'level' && __ed.ED.hero.z === 0 && __ed.ED.hero.act?.name !== 'dropin'), null, { timeout: WAIT });   // (on a phone he strikes at whoever is near by himself)
  const [mode, depth, fresh] = await p.evaluate(() => [__ed.ED.mode, __ed.ED.depth, !!__ed.ED.hero.newcomer]);
  if (mode === 'level') { if (depth !== 1 || !fresh) throw new Error(`a new hero began in depth ${depth}, newcomer ${fresh}`); await p.evaluate(() => __ed.goTown()); await p.waitForFunction(() => __ed.ED.mode === 'town', null, { timeout: WAIT }); }
  await settle(p, 1);
}
/** wait for s seconds of game time: a loaded machine draws fewer frames, each worth at most 50 ms of game, so a wait on
 *  the wall clock can end before the game has run (the hero still arriving in town, a tap not yet taken) */
async function settle(p, s) { const t0 = await p.evaluate(() => __ed.game.time); await p.waitForFunction(([t0, s]) => __ed.game.time >= t0 + s, [t0, s], { timeout: WAIT }); }
/** run the game by hand for s seconds (the update, and a drawn frame every few steps): fast and the same every time */
const run = (p, s) => p.evaluate(s => { const g = __ed.game; for (let i = 0; i < Math.ceil(s * 60); i++) { g.hitstop = 0; g._step(1 / 60); if (i % 6 === 0) g._frame(); } }, s);
const finiteRig = p => p.evaluate(() => { const J = __ed.ED.hero.rig.J; return Object.keys(J).filter(k => J[k] && !J[k].every(Number.isFinite)); });

const probe = await open(await browser.newContext(), url);
const all = await probe.p.evaluate(() => Object.values(__ed.CHARACTERS).map(C => ({ id: C.id, name: C.name, skills: C.skills })));
await probe.p.context().close();
const want = asked('character', all.map(C => C.id), 'character'), list = all.filter(C => want.includes(C.id));

const results = {}; let failed = 0;
for (const C of list) {
  const out = resolve(opt('out', 'check-output/character-' + C.id)); mkdirSync(out, { recursive: true });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } }), passed = [], info = {};
  let page = null, log = null;
  const check = async (part, name, fn) => { if (!PARTS.includes(part)) throw new Error('no part "' + part + '": add it to PARTS'); if (!on(part)) return; await fn(); passed.push(name); console.log('  ok', name); };
  const must = (ok, why) => { if (!ok) throw new Error(why); };
  console.log(C.id + ':');
  try {
    ({ p: page, log } = await open(ctx, url + '?test=character'));
    await page.waitForFunction(() => __ed.ED.mode === 'title');

    await check('entry', 'its entry is complete and its body keeps the contract', async () => {
      const r = await page.evaluate(id => {
        const C = __ed.CHARACTERS[id], W = __ed.CHARACTERS.wanderer, bad = [];
        for (const k of ['name', 'title', 'desc', 'style']) if (typeof C[k] !== 'string' || !C[k]) bad.push(k + ' is missing (a line of text)');
        if (!/^#[0-9a-f]{6}$/i.test(C.color || '')) bad.push('color is not a "#rrggbb" color');
        if (!Array.isArray(C.skills) || !C.skills.length || C.skills.length > 6) bad.push('skills must list 1 to 6 starting skill ids');
        else for (const s of C.skills) { const S = __ed.REG.skills[s]; if (!S) bad.push('starting skill "' + s + '" is not registered'); else if (S.character && S.character !== id) bad.push('starting skill "' + s + '" belongs to ' + S.character); }
        for (const [k, lo, hi] of [['speed', 30, 200], ['acceleration', 100, 3000], ['dodgeTime', .1, .8], ['dodgeSpeed', 80, 600]]) if (!(C[k] >= lo && C[k] <= hi)) bad.push(k + ' should be a number from ' + lo + ' to ' + hi + ' (the Wanderer has ' + W[k] + ')');
        for (const k of ['stats', 'init', 'prime', 'kit', 'rig', 'dropIn', 'titlePose', 'preview', 'menuNotes']) if (C[k] !== undefined && typeof C[k] !== 'function') bad.push(k + ' should be a function');
        const slot = __ed.characterSaveKey(id); if (Object.keys(__ed.CHARACTERS).filter(o => __ed.characterSaveKey(o) === slot).length > 1) bad.push('its save slot ' + slot + ' is shared with another character');
        const had = C.moves, all = __ed.CHAR_STATES.length; C.moves = []; const asked = __ed.checkRig(id).states; C.moves = had; if (asked !== all) bad.push('with no moves in its entry its body is asked for ' + asked + ' states of ' + all + ': the game plays them all');   // (the game's hero reads no moves: 24-moves.js)
        return { bad, rig: __ed.checkRig(id) };
      }, C.id);
      info.pixels = r.rig.pixels;
      must(!r.bad.length, 'its entry: ' + r.bad.join('; '));
      must(r.rig.ok, 'its body breaks the contract: ' + (r.rig.problems || []).join('; '));
    });

    await check('menu', 'picked in the character menu, with a save of its own', async () => {
      await page.screenshot({ path: out + '/title-before.png' });
      await choose(page, C);
      await page.screenshot({ path: out + '/town.png' });
      const s = await page.evaluate(id => { const h = __ed.ED.hero; h.gold = 4321; __ed.saveGame(); const mine = __ed.characterSaveKey(id), others = Object.keys(__ed.CHARACTERS).filter(o => o !== id).map(o => __ed.characterSaveKey(o)); return { character: h.character, slots: h.slots.filter(Boolean), gold: (My3D2dge.store.get(mine) || {}).gold, others: others.filter(k => My3D2dge.store.get(k)) }; }, C.id);
      must(s.character === C.id, C.name + '\'s card started ' + s.character);
      must(JSON.stringify(s.slots) === JSON.stringify(C.skills), 'its slots are ' + s.slots.join(', ') + ', not its starting skills');
      must(s.gold === 4321, 'its progress did not save to its own slot');
      must(!s.others.length, 'it wrote to another character\'s save: ' + s.others.join(', '));
      await page.reload(); await page.waitForFunction(() => window.__ed?.ED.mode === 'title');
      const back = await page.evaluate(() => [__ed.CHAR.selected, __ed.ED.titleHero.gold]);
      must(back[0] === C.id && back[1] === 4321, 'after a reload the title shows ' + back[0] + ' with ' + back[1] + ' gold');
      await choose(page, C);
    });

    if (!on('menu') && on(...PARTS.slice(2, -1))) await choose(page, C);   // (into town, which the rest stands on)

    await check('walk', 'moves and dodges', async () => {
      const a = await page.evaluate(() => [__ed.ED.hero.x, __ed.ED.hero.y]);
      await page.keyboard.down('KeyD'); await settle(page, .35); await page.keyboard.up('KeyD'); await page.waitForTimeout(90);
      const b = await page.evaluate(() => [__ed.ED.hero.x, __ed.ED.hero.y]);
      must(Math.hypot(b[0] - a[0], b[1] - a[1]) > 10, 'holding D moved it ' + Math.hypot(b[0] - a[0], b[1] - a[1]).toFixed(1) + ' units');
      await page.keyboard.down('KeyA'); await page.waitForTimeout(40); await page.keyboard.down('Space'); await page.waitForTimeout(60);
      const d = await page.evaluate(() => ({ t: __ed.ED.hero.dodgeT, inv: __ed.ED.hero.inv }));
      await page.keyboard.up('Space'); await page.keyboard.up('KeyA'); await page.waitForTimeout(700);
      must(d.t > 0 && d.inv > 0, 'Space did not start a dodge');
      await page.keyboard.down('Space'); await page.waitForTimeout(60); const s = await page.evaluate(() => ({ act: __ed.ED.hero.act && __ed.ED.hero.act.name, inv: __ed.ED.hero.inv })); await page.keyboard.up('Space'); await page.waitForTimeout(700);
      must(s.act === 'STB_step' && s.inv > 0, 'Space with no way held did not take a step back (it did ' + s.act + ')');
      must(await page.evaluate(() => __ed.ED.hero.dodgeT <= 0), 'the dodge never ended');
      must(!(await finiteRig(page)).length, 'its joints are not numbers after the dodge');
    });

    // the experiments run on the hero himself (the tools act on the real game): his save is kept first and put back after,
    // with the switches off, back in town
    const keepHero = () => page.evaluate(() => { const X = __ed; X.saveGame(); X.kept = JSON.stringify(My3D2dge.store.get(X.characterSaveKey(X.ED.hero.character))); X.UI.closeAll(); X.goTown(); });
    const restoreHero = () => page.evaluate(() => {
      const X = __ed, id = X.ED.hero.character; X.ED.hero.bot = null;
      Object.assign(X.DEV, { god: false, resources: false, cooldowns: false, freezeFoes: false, paused: false });
      My3D2dge.store.set(X.characterSaveKey(id), JSON.parse(X.kept)); X.ED.hero = X.loadHeroOrNew(id); X.ED.savedLevel = null; X.UI.closeAll(); X.goTown();
    });
    // the test bench: the switches on, a lane of open floor and a dummy that cannot die
    const sandbox = () => page.evaluate(() => {
      const { ED, DEV } = __ed, h = ED.hero, map = ED.L.map;
      DEV.god = DEV.resources = DEV.cooldowns = DEV.freezeFoes = true; __ed.game.input.clear(); __ed.UI.closeAll();
      // the nearest run of eight cells of open, walkable floor (room for a blink, a leap or a charge), with its rows beside it open too
      let spot = null, best = 1e9;
      const open = (cx, cy) => map.walkable(cx, cy) && map.heightAt(cx * 16 + 8, cy * 16 + 8) === 0;
      for (let y = 4; y < map.h - 4; y++) for (let x = 4; x < map.w - 12; x++) {
        if (![0, 1, 2, 3, 4, 5, 6, 7, 8].every(k => open(x + k, y) && open(x + k, y - 1) && open(x + k, y + 1))) continue;
        const d = Math.hypot((x + 1) * 16 - h.x, y * 16 - h.y); if (d < best) { best = d; spot = [(x + 1) * 16 + 8, y * 16 + 8]; }
      }
      if (!spot) throw new Error('no open lane in town to cast in');
      Object.assign(h, { x: spot[0], y: spot[1], z: 0, act: null, critChance: 0, laneAt: spot });
      h.bot = { manual: true, input: { worldMove: [0, 0], aimSource: 'bot', aimAt: [h.x + 40, h.y], move: () => [0, 0], buffered: () => false, down: () => false, pressed: () => false, consume() {} } };
    });
    // cast skill id from slot 0 at a dummy `dist` units ahead and let it play out; -> { cast, hit }
    const castAll = (ids, dist, frames) => page.evaluate(([ids, dist, frames]) => {
      const { ED, game } = __ed, h = ED.hero, out = {};
      const hits = new Set(), on = __ed.BUS.on('hit', e => { if (e.src === h || (e.src && e.src.owner === h)) hits.add(e.hit.skill); });
      for (const id of ids) {
        if (h.act && h.act.end) h.act.end(true);
        Object.assign(h, { act: null, dodgeT: 0, cds: {}, ember: h.maxEmber, st: {}, vx: 0, vy: 0, z: 0, x: h.laneAt[0], y: h.laneAt[1] });   // every cast from the same open spot
        ED.fx.length = ED.allies.length = ED.foes.length = 0;
        if (!h.skills[id] || !h.skills[id].rank) h.skills[id] = { rank: 3 };
        h.slots[0] = id; __ed.dressHero(h);
        // As in the Gallery, try a skill that carries bodies away on the body named by the skill. The fixed dummy is too heavy to show the pull.
        const m = __ed.spawnMonster(__ed.REG.skills[id].stands || 'dummy', h.x + dist, h.y, { instant: true }); m.spawnT = 0; m.hp = m.maxHp = 1e6;
        h.bot.input.aimAt = [m.x, m.y]; h.aim = h.facing = 0; h.tx = m.x; h.ty = m.y;
        { const C = __ed.characterOf(h); if (C.prime) C.prime(h); }   // its own resource full, as the gallery does (Dan's brood)
        const cast = !!__ed.useSlot(h, 0); let echo = null;
        for (let f = 0; f < frames; f++) { game.hitstop = 0; game._step(1 / 60); if (f % 15 === 0) game._frame(); const e = ED.allies.find(a => a.kind === 'echo'); if (e) echo = e.rig && e.rig.constructor === h.rig.constructor; }
        out[id] = { cast, hit: hits.has(id), echo };
        if (id === 'hook' && cast && !(Math.hypot(m.x - h.laneAt[0], m.y - h.laneAt[1]) < dist - 3)) throw new Error('the Silk Hook did not bring its target in');
      }
      __ed.BUS.off('hit', on);
      return { out, errors: game.errors.slice() };
    }, [ids, dist, frames]);

    const casts = on('skills') || (on('shared') && !quick); if (casts) { await keepHero(); await page.waitForTimeout(800); await sandbox(); }
    await check('skills', 'every starting skill casts, and its attacks hurt', async () => {
      const r = await castAll(C.skills, 34, 110);
      info.skills = r.out;
      must(!r.errors.length, 'the game threw: ' + r.errors.join('; '));
      const dud = C.skills.filter(id => !r.out[id].cast); must(!dud.length, 'these starting skills did not cast: ' + dud.join(', '));
      must(C.skills.some(id => r.out[id].hit), 'none of its starting skills hurt a dummy in front of it');
    });

    if (!quick) await check('shared', 'every shared skill works with its body, and its Echo keeps that body', async () => {
      const ids = await page.evaluate(() => Object.keys(__ed.REG.skills).filter(id => !__ed.REG.skills[id].character));
      const r = await castAll(ids, 30, 150);
      must(!r.errors.length, 'the game threw: ' + r.errors.join('; '));
      const dud = ids.filter(id => !r.out[id].cast); must(!dud.length, 'these shared skills did not cast: ' + dud.join(', '));
      if (r.out.echo) must(r.out.echo.echo === true, 'its Echo (the shared skill) does not have its body');
    });
    if (casts) { await restoreHero(); await page.waitForTimeout(900); }

    await check('doll', 'shows on the paper doll in its own body', async () => {
      await key(page, 'KeyI'); await page.waitForTimeout(300);
      const r = await page.evaluate(() => ({ top: __ed.UI.top() && __ed.UI.top().id, same: __ed.LOT_dollRig(__ed.ED.hero).rig.constructor === __ed.ED.hero.rig.constructor }));
      await page.screenshot({ path: out + '/bag.png' });
      must(r.top === 'inventory', 'I did not open the bag'); must(r.same, 'the paper doll is not its body');
      await key(page, 'Escape');
    });

    await check('depth', 'arrives in a depth, drinks, is knocked down, dies and is revived', async () => {
      await page.evaluate(() => __ed.descend(1));
      await page.waitForFunction(() => __ed.ED.mode === 'level', null, { timeout: WAIT });
      const a = await page.evaluate(() => ({ act: __ed.ED.hero.act && __ed.ED.hero.act.name, z: __ed.ED.hero.z }));
      must(a.act === 'dropin', 'it did not drop in (its action is ' + a.act + ')');
      await page.waitForFunction(() => !__ed.ED.hero.act && __ed.ED.hero.z === 0, null, { timeout: WAIT }).catch(() => { throw new Error('it never landed from the drop-in'); });
      await page.evaluate(() => { __ed.ED.foes.length = 0; const h = __ed.ED.hero; h.hp = h.maxHp * .4; h.potions = Math.max(1, h.potions); });
      const hp0 = await page.evaluate(() => __ed.ED.hero.hp);
      await key(page, 'KeyQ');
      must(await page.evaluate(() => __ed.ED.hero.potionT > 0), 'Q did not drink a potion');
      await page.waitForTimeout(1600);
      must(await page.evaluate(hp0 => __ed.ED.hero.hp > hp0, hp0), 'the potion did not heal');
      await page.evaluate(() => { const h = __ed.ED.hero; __ed.ED.foes.length = 0; h.inv = 0; __ed.dealDamage(h, { amount: 1, el: 'phys', var: 0, knockdown: true, src: { x: h.x + 10, y: h.y, team: 'foe' } }); });
      must(await page.evaluate(() => __ed.ED.hero.act && __ed.ED.hero.act.name === 'down'), 'a crushing blow did not knock it down');
      await page.screenshot({ path: out + '/knocked-down.png' });
      await page.waitForFunction(() => !__ed.ED.hero.act, null, { timeout: WAIT }).catch(() => { throw new Error('it never got up after a knockdown'); });
      await page.evaluate(() => { const h = __ed.ED.hero; __ed.ED.foes.length = 0; h.inv = 0; __ed.dealDamage(h, { amount: 99999, el: 'void', var: 0 }); });
      await page.waitForFunction(() => __ed.ED.hero.dead, null, { timeout: WAIT });
      // the fall, stepped by hand: the camera's push-in re-bakes the floor every frame, which crawls in a headless browser
      const fell = await page.evaluate(() => { const g = __ed.game; for (let i = 0; i < 12 * 60; i++) { if (__ed.UI.top() && __ed.UI.top().id === 'death') return true; g._step(1 / 60); } return false; });
      must(fell, 'the death panel never opened (12 s after the killing blow)');
      await page.waitForTimeout(300);
      await page.screenshot({ path: out + '/death.png' });
      must(!(await finiteRig(page)).length, 'its joints are not numbers in death');
      await key(page, 'Enter');
      await page.waitForFunction(() => __ed.ED.mode === 'town' && __ed.ED.hero.alive, null, { timeout: WAIT }).catch(() => { throw new Error('it was not revived in town'); });
    });

    // the hero's moves (src/emberdeep/24-moves.js; G-2, G-3): MOV.stage at depth 1, then the swim at depth 14, its body
    // finite all through, no error
    await check('moves', 'takes the moves: knocked off its feet, a keg lifted, carried and thrown, a canal swum', async () => {
      await page.evaluate(() => __ed.descend(1));
      await page.waitForFunction(() => __ed.ED.mode === 'level' && __ed.ED.hero && !__ed.ED.hero.act && __ed.ED.hero.z === 0, null, { timeout: WAIT });
      const r = await page.evaluate(() => {
        const X = __ed, h = X.ED.hero, g = X.game, out = {}, bad = () => Object.keys(h.rig.J).filter(k => h.rig.J[k] && !h.rig.J[k].every(Number.isFinite));
        const run = (s, each) => { for (let i = 0; i < Math.ceil(s * 60); i++) { g.hitstop = 0; g._step(1 / 60); if (i % 6 === 0) g._frame(); if (each) each(); } };
        X.ED.foes.length = 0; X.DEV.god = true; run(.2);
        let zmax = 0; out.knock = X.MOV.stage('knock'); run(1.4, () => { zmax = Math.max(zmax, h.z); }); out.zmax = +zmax.toFixed(1); out.up = !h.act; out.bad = bad();
        out.carry = X.MOV.stage('carry'); run(.5); out.held = !!(h.act && h.act.name === 'MOV_carry'); out.bad = out.bad.concat(bad());
        if (h.act) h.act.throwAt = [h.x + Math.cos(h.facing) * 60, h.y + Math.sin(h.facing) * 60];
        let flew = false; run(1.2, () => { if (X.MOV.flying.length) flew = true; }); out.thrown = flew && !h.act; out.bad = out.bad.concat(bad());
        X.DEV.god = false; return Object.assign(out, { errors: g.errors.slice() });
      });
      await page.screenshot({ path: out + '/moves.png' });
      must(r.knock && r.zmax > 3 && r.up, 'a crushing blow did not throw it off its feet and up again: ' + JSON.stringify(r));
      must(r.carry && r.held, 'it did not lift a keg: ' + JSON.stringify(r));
      must(r.thrown, 'it did not throw the keg: ' + JSON.stringify(r));
      must(!r.bad.length, 'its joints are not numbers in the moves: ' + r.bad.join(', '));
      must(!r.errors.length, 'the game threw: ' + r.errors.join('; '));
      await page.evaluate(() => __ed.descend(14));
      await page.waitForFunction(() => __ed.ED.mode === 'level' && __ed.ED.depth === 14 && __ed.ED.hero && !__ed.ED.hero.act && __ed.ED.hero.z === 0, null, { timeout: WAIT });
      const w = await page.evaluate(() => {
        const X = __ed, h = X.ED.hero, g = X.game, out = {}, bad = new Set(), hips = () => h.rig.worldOffset(h.rig.J.hipC)[2];
        const run = (s, each) => { for (let i = 0; i < Math.ceil(s * 60); i++) { g.hitstop = 0; g._step(1 / 60); if (i % 6 === 0) g._frame(); for (const k in h.rig.J) if (h.rig.J[k] && !h.rig.J[k].every(Number.isFinite)) bad.add(k); if (each && each()) return; } };
        X.ED.foes.length = 0; X.DEV.god = true; run(.2); const stood = hips(), C = X.MOV.canals()[0];
        out.swim = X.MOV.stage('swim'); run(.4); out.afloat = !!(h.act && h.act.name === 'MOV_swim' && h.rigState.swim); out.hips = [+stood.toFixed(1), +hips().toFixed(1)];
        if (!C) return out; const l = Math.hypot(C.far[0] - h.x, C.far[1] - h.y);
        X.bot(true); h.bot.manual = true; h.bot.input.worldMove = [(C.far[0] - h.x) / l, (C.far[1] - h.y) / l]; run(3, () => !h.act); out.ashore = !h.act && X.ED.L.map.floorAt(h.x, h.y) !== 'deep'; h.bot.input.worldMove = [0, 0]; run(.4); X.bot(false);
        out.bad = [...bad]; X.DEV.god = false; return Object.assign(out, { errors: g.errors.slice() });
      });
      must(w.swim && w.afloat && w.hips[1] < w.hips[0] - 2, 'it does not swim (its hips stood, then afloat: ' + JSON.stringify(w.hips) + '): ' + JSON.stringify(w));
      must(w.ashore, 'it did not climb out on the far bank: ' + JSON.stringify(w));
      must(!w.bad.length && !w.errors.length, 'swimming, its joints or the game: ' + JSON.stringify(w));
    });

    // the moves that begin on a stage of their own (src/emberdeep/18-characters.js, one row a move: a stage with the depth that
    // has it), whoever made them: a lip caught and one let go of, a rope, a zip line, a landing rolled, and what other parts bring.
    // Each begins, goes on for as many steps as its row asks, and ends on open floor, on his feet, solid, his blade in his hand,
    // his hands where the row says they hold all the while, every joint a number, nothing thrown
    const stages = await page.evaluate(() => __ed.MOV.stages(__ed.ED.hero).filter(S => S.depth).map(S => [S.depth, S.name]));
    await check('void', 'takes the moves that have a stage: ' + stages.map(S => S[1]).join(', '), async () => {
      for (const d of [...new Set(stages.map(S => S[0]))].sort((a, b) => a - b)) {
        const names = stages.filter(S => S[0] === d).map(S => S[1]);
        await page.evaluate(d => __ed.descend(d), d);
        await page.waitForFunction(d => __ed.ED.mode === 'level' && __ed.ED.depth === d && __ed.ED.hero && !__ed.ED.hero.act && __ed.ED.hero.z === 0, d, { timeout: WAIT });
        const v = await page.evaluate(names => {
          const X = __ed, h = X.ED.hero, g = X.game, bad = new Set(), out = {};
          const run = (s, each) => { for (let i = 0; i < Math.ceil(s * 60); i++) { g.hitstop = 0; g._step(1 / 60); if (i % 6 === 0) g._frame(); for (const k in h.rig.J) if (h.rig.J[k] && !h.rig.J[k].every(Number.isFinite)) bad.add(k); if (each) each(i); } };
          X.ED.foes.length = 0; X.DEV.god = true; run(.2); const weapon = h.rig.o && h.rig.o.weapon;
          for (const n of names) {
            const S = X.MOV.stages().find(q => q.name === n), o = out[n] = { stage: X.MOV.stage(n), steps: 0, least: S.steps || 20, grip: 0 };
            run(S.secs || 2.9, () => { const a = h.act; if (S.act ? !a || a.name !== S.act : !S.on(h.rigState)) return; o.steps++;
              const z = S.holds && a && a.t > .4 ? S.holds(h, a) : null; if (z !== null) { const L = h.rig.hand('L'), R = h.rig.hand('R'); o.grip = Math.max(o.grip, Math.abs(L[2] - z), Math.abs(R[2] - z)); } });
            o.floor = X.botWalkable(X.ED.L, h.x, h.y); o.up = !h.act && h.z === 0; o.alpha = X.MOV.alpha(h); o.weapon = (h.rig.o && h.rig.o.weapon) === weapon; o.grip = +o.grip.toFixed(1); run(.4);
          }
          X.DEV.god = false; return { out, bad: [...bad], errors: g.errors.slice() };
        }, names);
        await page.screenshot({ path: out + '/stages-' + d + '.png' });
        for (const n of names) { const o = v.out[n]; must(o.stage && o.steps >= o.least && o.floor && o.up && o.grip <= 3 && o.alpha === 1 && o.weapon, n + ' at depth ' + d + ': ' + JSON.stringify(o)); }
        must(!v.bad.length && !v.errors.length, 'in the moves of depth ' + d + ', its joints or the game: ' + JSON.stringify([v.bad, v.errors]));
      }
      await page.evaluate(() => __ed.goTown());
      await page.waitForFunction(() => __ed.ED.mode === 'town', null, { timeout: WAIT });
    });

    if (on('views', 'title') && await page.evaluate(() => __ed.ED.mode !== 'town')) { await page.evaluate(() => __ed.goTown()); await page.waitForFunction(() => __ed.ED.mode === 'town', null, { timeout: WAIT }); }
    await check('views', 'plays in every view', async () => {
      for (const v of VIEWS) {
        await page.evaluate(v => { __ed.game.setView(v); __ed.game.setZoom(2); __ed.UI.cardT = 0; }, v);
        await run(page, .4);
        await page.waitForTimeout(150);
        await page.screenshot({ path: out + '/view-' + v + '.png' });
        must(!(await finiteRig(page)).length, 'its joints are not numbers in the ' + v + ' view');
      }
      await page.evaluate(() => { __ed.game.setView('iso'); __ed.game.setZoom(1.25); });
    });

    await check('title', 'stars on the title and in the gallery', async () => {
      await key(page, 'Escape'); await button(page, 'SAVE AND QUIT');
      await page.waitForFunction(() => __ed.ED.mode === 'title');
      must(await page.evaluate(() => __ed.ED.titleHero.character) === C.id, 'the title shows another hero');
      // Stay on the title for the whole loop. After ten idle seconds the first clip starts during the
      // screenshot on a slow machine, and its scene guard rightly refuses the request to open the Gallery.
      await page.evaluate(() => {
        const g = __ed.game;
        for (let i = 0; i < 12.5 * 60; i++) {
          if (i === 6 * 60) window.dispatchEvent(new WheelEvent('wheel', { deltaY: 1 }));
          g.scene.update(1 / 60); if (i % 30 === 0) g._frame();
        }
      });
      await page.screenshot({ path: out + '/title.png' });
      must(await page.evaluate(() => __ed.ED.mode === 'title' && !__ed.ATT.pending && !__ed.ED.staged), 'the title gave way to a clip during its loop');
      must(!(await finiteRig(page)).length, 'its joints are not numbers in its title loop');
      await page.evaluate(() => __ed.game.go('gallery', { reel: 'skills' }));
      await page.waitForFunction(() => __ed.ED.mode === 'gallery', null, { timeout: WAIT });
      await page.waitForTimeout(400);
      const items = await page.evaluate(() => __ed.galItems());
      const missing = C.skills.filter(id => !items.includes(id)); must(!missing.length, 'the gallery\'s skills reel lacks ' + missing.join(', '));
      await run(page, 1.5); await page.screenshot({ path: out + '/gallery-skill.png' });
      await page.evaluate(() => __ed.galOpen('poses')); await run(page, 2);
      await page.screenshot({ path: out + '/gallery-pose.png' });
    });

    if (!quick) await check('phone', 'plays on a phone held upright', async () => {
      const mob = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
      const { p, log: mlog } = await open(mob, url);
      await p.waitForTimeout(500);
      await choose(p, C, true);
      must(await p.locator('[data-act="s0"]').count() > 0, 'no touch buttons');
      await p.locator('[data-act="s0"]').tap();   // (waits for the game to take the tap: a loaded machine runs its steps late)
      const used = await p.waitForFunction(id => { const h = __ed.ED.hero; return !!(h.act && h.act.skill === id) || id in h.cds || __ed.ED.fx.some(f => f.hit && f.hit.skill === id); }, C.skills[0], { timeout: WAIT }).then(() => true, () => false);
      await p.screenshot({ path: out + '/phone.png' });
      const errs = mlog.errors.concat(await p.evaluate(() => __ed.game.errors));
      await mob.close();
      must(used, 'tapping the first skill button did not use ' + C.skills[0]);
      must(!errs.length, 'on the phone the game threw: ' + errs.join('; '));
    });

    const errs = log.errors.concat(await page.evaluate(() => __ed.game.errors));
    must(!errs.length, 'the game threw: ' + errs.join('; '));
    must(!log.warnings.length, 'engine warnings: ' + [...new Set(log.warnings)].join('; '));
    results[C.id] = { ok: true, passed, info };
    console.log('  all ' + passed.length + ' checks passed; screenshots in ' + out);
  } catch (e) {
    failed++;
    results[C.id] = { ok: false, passed, failed: e.message, info };
    console.log('  FAILED: ' + e.message);
    if (page) await page.screenshot({ path: out + '/failure.png' }).catch(() => {});
  }
  writeFileSync(out + '/results.json', JSON.stringify(results[C.id], null, 2));
  await ctx.close();
}
await browser.close();
console.log(failed ? failed + ' of ' + list.length + ' characters FAILED' : 'character test passed: ' + list.map(C => C.id).join(', '));
process.exit(failed ? 1 : 0);
