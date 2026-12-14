// The hero's moves (src/emberdeep/24-moves.js; docs/HANDOFF-52IN1.md, Part G), checked in the built game, in Chromium.
// Every page runs on a clock that moves only with the test's steps (1/60 s each, no frames drawn but the boot's) with
// Math.random seeded and counted, so a run is the same every time. A depth's visit is chosen by
// h.visits[d] = k - 1 before __ed.descend(d) (90-scenes.js).
//   1. inert: the autopilot plays 600 steps at each of depths 1 to 15 twice from the same seed, once with every move's
//      hook off (MOV.off, as ?moves=off) and once on, for each hero: the Math.random calls of every step and the hero's
//      and every foe's place agree at every step until MOV.applied turns true (never, in G-1: its moves are poses). The
//      run with the moves on shows them (the steps whose rig state carries a move's key are counted); with them off none.
//      Then a cast from each body pose (teeter at a pit's edge, out of breath, the idling's stretch and foot tap), with
//      the skills that leave from the hand (Ember Bolt for every hero, Quillshot for Codex): in a fight (a foe that knows
//      of him near, so the pose has waited) the shot leaves from where it does with the moves off and the run is the
//      same for a second after it; for Codex and Dan at once from a calm pose too (an action empties their moves at
//      once); the Wanderer's at once from a calm pose may not (D174, the owner's call): reported, not failed
//   2. lively: left alone in a depth his head turns (lookAt) at 4 s, he checks his blade at 9.5, stretches at 13.5
//      (every other 36 s round: none at 49.5, one at 85.5) and taps a foot at 22.5; in town hands on hips at 7 s, a
//      stretch at 12.5, sitting at 25 and dozing at 37 (a townsperson walking into him, or turned round, he stands
//      again); stood at a pit's edge (MOV.stage('teeter')) he teeters within .3 s, 1 facing the drop and -1 with his
//      back to it, the side turned over with a pause and never flipped in a step; between the swings of a combo there
//      no teeter; walked along a one-lane bridge he balances; his rolls spent and standing, he pants after .4 s
//      (MOV.stage('pant') too) and not with both rolls back, and after two real rolls the pant lasts .6 s at least, and
//      none while he drinks; an unaware foe 60 to his right turns his head that way (rig.headYaw) after .3 s, and one
//      behind a wall does not; nothing of it in the gallery, whose POSES reel loses the moves' rows with the moves off
// (G-2 to G-4 add their groups: the knock, carrying, swimming, ledges, ropes and lines, rolls, and the first visits of
// depths 3, 13 and 14 with a rope, a line and a crossing, for the clips and filmstrips.) Page errors and engine warnings
// (my-3D2dge: / EMBERDEEP:) fail it.
// Usage: node tools/ed-moves-test.mjs [--page examples/emberdeep.html] [--only inert|casts|lively] [--depths 1-15]
//          [--heroes wanderer,codex,dan] [-v]   (run node tools/build.mjs first)
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

const args = process.argv.slice(2), opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 && args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : d; };
const url = pathToFileURL(resolve(opt('page', 'examples/emberdeep.html'))).href, only = opt('only', null), VERBOSE = args.includes('-v');
const [d0, d1] = opt('depths', '1-15').split('-').map(Number), DEPTHS = Array.from({ length: (d1 || d0) - d0 + 1 }, (_, i) => d0 + i);
const HEROES = opt('heroes', 'wanderer,codex,dan').split(',');
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
let failed = 0;
const check = (name, ok, why = '') => { if (ok) console.log('  ok', name); else { failed++; console.log('  FAIL', name + (why ? ': ' + why : '')); } };

/** a page on the test's clock: rAF lets only the boot's frames through, performance.now and Date.now move with __step,
 *  Math.random is seeded and counts its calls (__rn) */
async function open(hash, { seed = 1, query = '' } = {}) {
  const page = await (await browser.newContext({ viewport: { width: 960, height: 600 } })).newPage(), log = { errors: [], warnings: [] };
  page.on('pageerror', e => log.errors.push(e.message));
  page.on('console', m => { const t = m.text(); if (m.type() === 'error') log.errors.push(t); else if (m.type() === 'warning' && /^(my-3D2dge|EMBERDEEP)/.test(t) && !/GPU lighting unavailable|sound is off/.test(t)) log.warnings.push(t); });   // (no GPU here, and the test turned the sound off)
  await page.addInitScript(seed => {
    window.requestAnimationFrame = f => { const g = window.My3D2dge && My3D2dge.current; if (g && g._booting) setTimeout(() => f(performance.now()), 0); return 0; };
    let vt = 1000; Object.defineProperty(performance, 'now', { value: () => vt, configurable: true }); Date.now = () => 1.7e12 + vt;
    window.AudioContext = window.webkitAudioContext = undefined;   // (sound runs on its own clock)
    Object.defineProperty(navigator, 'getGamepads', { value: () => [], configurable: true });
    window.__rn = 0; let r = seed >>> 0;
    Math.random = () => { window.__rn++; r = (r + 0x6D2B79F5) >>> 0; let t = r; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    window.__step = (n = 1, each) => { const g = My3D2dge.current; for (let i = 0; i < n; i++) { vt += 1000 / 60; g.hitstop = 0; g._step(1 / 60); if (each) each(i); } };
  }, seed);
  await page.goto(url + '?test=moves' + query + (hash ? '#' + hash : ''));
  await page.waitForFunction(() => window.__ed);
  await page.evaluate(() => Promise.resolve(__ed.game.booted).then(() => 0));
  return { page, log, close: () => page.context().close() };
}
const clean = (log, what) => check(what + ': no page error and no engine warning', !log.errors.length && !log.warnings.length, [...log.errors, ...log.warnings].slice(0, 3).join(' | '));
const KEYS = ['teeter', 'balance', 'pant', 'stretch', 'tap', 'sit', 'doze', 'lookAt'];

// ---------- 1. inert: the moves change nothing in play ----------
async function inert() {
  for (const c of HEROES) {
    console.log(`inert (${c}): the autopilot, 600 steps a depth, with the moves off and on`);
    const run = async (d, off) => {
      const P = await open('depth-' + d, { query: '&character=' + c });
      const r = await P.page.evaluate(([off, KEYS]) => {
        const { ED, MOV } = __ed; MOV.off = off; __step(2); __ed.bot(true);
        const rec = [], shown = {}; let applied = -1;
        __step(600, i => {
          const h = ED.hero; if (applied < 0 && MOV.applied) applied = i;
          rec.push(__rn + ' ' + (h ? h.x + ',' + h.y + ',' + h.hp : '-') + ' ' + ED.foes.map(m => m.x + ',' + m.y).join(' '));
          const s = h && h.rigState; if (s) for (const k of KEYS) if (s[k] !== undefined && s[k] !== null && s[k] !== false) shown[k] = (shown[k] || 0) + 1;
        });
        return { rec, shown, applied, depth: ED.depth, foes: ED.foes.length, draws: __rn };
      }, [off, KEYS]);
      r.log = P.log; await P.close(); return r;
    };
    const total = {};
    for (const d of DEPTHS) {
      const a = await run(d, true), b = await run(d, false), upto = b.applied >= 0 ? b.applied : a.rec.length;
      let at = -1; for (let i = 0; i < upto; i++) if (a.rec[i] !== b.rec[i]) { at = i; break; }
      for (const k in b.shown) total[k] = (total[k] || 0) + b.shown[k];
      check(`${c}, depth ${d}: the same ${upto} steps with the moves off and on (${a.draws} random draws, ${a.foes} foes; moves shown on ${Object.entries(b.shown).map(([k, n]) => k + ' ' + n).join(', ') || 'no step'})`,
        at < 0 && a.depth === d && !Object.keys(a.shown).length, at >= 0 ? `step ${at} differs:\n      off: ${a.rec[at].slice(0, 300)}\n      on:  ${b.rec[at].slice(0, 300)}` : Object.keys(a.shown).length ? 'off, the rig state still carried ' + Object.keys(a.shown).join(', ') : 'at depth ' + a.depth);
      if (a.log.errors.length + a.log.warnings.length + b.log.errors.length + b.log.warnings.length) clean({ errors: a.log.errors.concat(b.log.errors), warnings: a.log.warnings.concat(b.log.warnings) }, c + ', depth ' + d);
    }
    console.log('  (' + c + ', over every depth, the steps with a move on: ' + (Object.entries(total).map(([k, n]) => k + ' ' + n).join(', ') || 'none') + ')');
  }
}

// ---------- 1b. casts from a body pose: strict in a fight; D174's moment, reported ----------
async function casts() {
  console.log('casts: a shot from the hand after a body pose, with the moves off and on');
  const POSES = [['teeter', 3], ['pant', 1], ['stretch', 1], ['tap', 1]];
  // one run: the pose set up (staged, or waited for), maybe a foe that knows of him 100 away for .6 s, then the shot
  const run = async (c, pose, d, off, fight, skill) => {
    const P = await open('depth-' + d, { query: '&character=' + c });
    const r = await P.page.evaluate(([off, pose, fight, skill, KEYS]) => {
      const { ED, MOV, FX } = __ed, h = ED.hero; MOV.off = off; __step(120); ED.foes.splice(0); __ed.DEV.god = true;
      if (!h.slots.includes(skill)) { h.skills[skill] = Object.assign({}, h.skills[skill], { rank: 1 }); h.slots[5] = skill; }
      const slot = h.slots.indexOf(skill);
      h.vx = h.vy = 0;
      if (pose === 'teeter' || pose === 'pant') { if (!MOV.stage(pose)) return { error: 'no ' + pose + ' here' }; __step(40); }
      else { const at = pose === 'stretch' ? 13.6 : 22.6; let n = 0; while (h.idleT < at && n++ < 3000) __step(1); }
      const shown = KEYS.filter(k => k !== 'lookAt' && h.rigState[k]);
      if (fight) {
        const a = h.facing + Math.PI / 2, m = __ed.spawnMonster('husk', h.x + Math.cos(a) * 100, h.y + Math.sin(a) * 100, { instant: true });
        if (!m) return { error: 'no foe' }; m.ai.aware = true; __step(36);
      }
      const held = KEYS.filter(k => k !== 'lookAt' && h.rigState[k]);
      const bolts = [], ob = FX.bolt; FX.bolt = function (o) { bolts.push([o.x, o.y, o.ang || 0]); return ob.apply(this, arguments); };
      h.ember = h.maxEmber; h.cds = {}; h.aim = h.facing; const used = __ed.useSlot(h, slot), rec = [];
      __step(60, () => rec.push(__rn + ' ' + h.x + ',' + h.y + ',' + h.hp + ' ' + ED.foes.map(m => m.x + ',' + m.y + ',' + m.hp).join(' ')));
      FX.bolt = ob;
      return { shown, held, used, bolts, rec };
    }, [off, pose, fight, skill, KEYS]);
    r.log = P.log; await P.close(); return r;
  };
  const report = [];
  for (const c of HEROES) for (const skill of ['ember'].concat(c === 'codex' ? ['cx_quill'] : [])) {
    const fights = [];
    for (const [pose, d] of POSES) {
      for (const fight of [true, false]) {
        const a = await run(c, pose, d, true, fight, skill), b = await run(c, pose, d, false, fight, skill);
        if (a.error || b.error || !a.used || !b.used || !a.bolts.length || !b.bolts.length) { check(`${c} ${skill} from ${pose}${fight ? ' in a fight' : ''}: the shot is cast`, false, JSON.stringify([a.error || a.used, b.error || b.used, a.bolts.length, b.bolts.length])); continue; }
        const off = Math.hypot(a.bolts[0][0] - b.bolts[0][0], a.bolts[0][1] - b.bolts[0][1]), turn = Math.abs(a.bolts[0][2] - b.bolts[0][2]);
        let at = -1; for (let i = 0; i < a.rec.length; i++) if (a.rec[i] !== b.rec[i]) { at = i; break; }
        if (fight) { fights.push(pose + (b.shown.length ? '' : ' (not shown)')); check(`${c}: ${skill} in a fight from ${pose} (${b.shown.join(', ') || 'no pose'} before the foe; ${b.held.join(', ') || 'none'} at the cast) leaves from where it does with the moves off, and the next second is the same`, b.shown.length && !b.held.length && off === 0 && turn === 0 && at < 0, `the shot ${off.toFixed(3)} units and ${turn.toFixed(4)} rad off; ${at >= 0 ? 'step ' + at + ' differs: ' + a.rec[at].slice(0, 120) + ' / ' + b.rec[at].slice(0, 120) : 'the same steps'}`); }
        else if (c === 'wanderer') report.push(`${pose}: ${off === 0 && turn === 0 && at < 0 ? 'the same' : off.toFixed(1) + ' units' + (turn > 1e-4 ? ', ' + turn.toFixed(3) + ' rad' : '') + (at >= 0 ? ', play differs from step ' + at : '')}`);
        else check(`${c}: ${skill} at once from a calm ${pose} (an action empties its body's moves at once) leaves from where it does with the moves off, and the next second is the same`, b.shown.length && off === 0 && turn === 0 && at < 0, `${b.shown.join(', ') || 'no pose'} shown; the shot ${off.toFixed(3)} units and ${turn.toFixed(4)} rad off; ${at >= 0 ? 'step ' + at + ' differs' : 'the same steps'}`);
        if (a.log.errors.length + b.log.errors.length + a.log.warnings.length + b.log.warnings.length) clean({ errors: a.log.errors.concat(b.log.errors), warnings: a.log.warnings.concat(b.log.warnings) }, `${c} ${skill} from ${pose}`);
      }
    }
    if (VERBOSE) console.log('   (' + c + ' ' + skill + ' fights: ' + fights.join(', ') + ')');
  }
  if (report.length) console.log('  D174 (the owner\'s call; reported, not failed): the Wanderer\'s Ember Bolt cast the moment a calm pose shows (the Humanoid eases its weights out itself, section 17g): ' + report.join('; '));
}

// ---------- 2. lively: each reaction when it should, and nothing in the gallery ----------
async function lively() {
  console.log('lively: the reactions and the idling');
  // left alone in a depth (no foe in it, no input): sampled at each moment of the timetable
  {
    const P = await open('depth-1');
    const r = await P.page.evaluate(() => {
      const { ED } = __ed, h = ED.hero; __step(120); ED.foes.splice(0); __ed.DEV.god = true; h.vx = h.vy = 0;
      const at = {}, want = [4, 9.5, 13.5, 22.5, 49.5, 85.5];
      __step(60 * 90, () => { if (h.idleT <= 0) return; for (const w of want) if (!at[w] && h.idleT >= w) at[w] = Object.assign({}, h.rigState); });
      const f = s => s && { lookAt: !!s.lookAt, stretch: s.stretch || 0, pose: s.pose || null, tap: !!s.tap };
      return { at: Object.fromEntries(Object.entries(at).map(([k, s]) => [k, f(s)])), idle: +h.idleT.toFixed(2) };
    });
    check('a depth, left alone: a glance about at 4 s (lookAt)', r.at[4] && r.at[4].lookAt, JSON.stringify(r));
    check('a depth: the blade check at 9.5 s, as before', r.at[9.5] && r.at[9.5].pose === 'block', JSON.stringify(r.at[9.5]));
    check('a depth: a stretch at 13.5 s', r.at[13.5] && r.at[13.5].stretch > .3, JSON.stringify(r.at[13.5]));
    check('a depth: a foot tapping at 22.5 s (no hands on hips)', r.at[22.5] && !r.at[22.5].pose && r.at[22.5].tap, JSON.stringify(r.at[22.5]));
    check('a depth: no stretch in the second round (49.5 s), one in the third (85.5 s)', r.at[49.5] && !r.at[49.5].stretch && r.at[85.5] && r.at[85.5].stretch > .3, JSON.stringify([r.at[49.5], r.at[85.5]]));
    clean(P.log, 'a depth left alone'); await P.close();
  }
  // in town: put where he has room to sit (open floor ahead of him), then left alone
  {
    const P = await open('town');
    const r = await P.page.evaluate(() => {
      const { ED } = __ed; __step(240); const h = ED.hero, L0 = ED.L, M = L0.map, T = M.T || 16;
      // a spot of open floor 3 cells wide and 4 long, away from the townsfolk, facing along it
      let spot = null;
      for (let cy = 2; cy < M.h - 2 && !spot; cy++) for (let cx = 2; cx < M.w - 5 && !spot; cx++) {
        let ok = true; for (let j = -1; j <= 1 && ok; j++) for (let i = 0; i < 4 && ok; i++) if (!M.walkable(cx + i, cy + j)) ok = false;
        const x = (cx + .5) * T, y = (cy + .5) * T;
        if (ok && !L0.npcs.some(n => Math.hypot(n.x - x, n.y - y) < 60) && !(L0.things || []).some(o => o.solid && Math.hypot(o.x - x, o.y - y) < 70)) spot = [x, y];
      }
      if (!spot) return { error: 'no open floor in town' };
      h.x = spot[0]; h.y = spot[1]; h.vx = h.vy = 0; h.facing = h.aim = 0; h.idleT = 0;
      const at = {}, want = [7, 12.5, 25, 37];
      // (the townsfolk kept away from him until he dozes: they walk where they please)
      const away = () => { for (const n of L0.npcs) if (Math.hypot(n.x - h.x, n.y - h.y) < 30) { const a = Math.atan2(n.y - h.y, n.x - h.x); n.x = h.x + Math.cos(a) * 30; n.y = h.y + Math.sin(a) * 30; } };
      __step(60 * 38, () => { away(); for (const w of want) if (!at[w] && h.idleT >= w) at[w] = Object.assign({}, h.rigState); });
      // a townsperson walking into him where he sits: he gets up
      const n = L0.npcs[0], keep = n && [n.x, n.y]; let up = null;
      if (n) { n.x = h.x + 8; n.y = h.y; __step(2); up = !h.rigState.sit; n.x = keep[0]; n.y = keep[1]; }
      // sat down again, then turned round
      h.idleT = 0; h.MOV_it = 0; __step(60 * 26, away); const again = !!h.rigState.sit;
      h.facing = h.aim = Math.PI; __step(30); const turned = Object.assign({}, h.rigState);
      const f = s => s && { pose: s.pose || null, stretch: s.stretch || 0, sit: !!s.sit, doze: !!s.doze, lookAt: !!s.lookAt };
      return { at: Object.fromEntries(Object.entries(at).map(([k, s]) => [k, f(s)])), turned: f(turned), spot, up, again };
    });
    check('town, left alone: hands on hips at 7 s', r.at && r.at[7] && r.at[7].pose === 'hips', JSON.stringify(r));
    check('town: a stretch at 12.5 s', r.at && r.at[12.5] && r.at[12.5].stretch > .3, JSON.stringify(r.at && r.at[12.5]));
    check('town: sitting at 25 s, with room ahead of him', r.at && r.at[25] && r.at[25].sit && !r.at[25].doze, JSON.stringify(r.at && r.at[25]));
    check('town: dozing at 37 s (and looking at no one)', r.at && r.at[37] && r.at[37].sit && r.at[37].doze && !r.at[37].lookAt, JSON.stringify(r.at && r.at[37]));
    check('town: a townsperson walking into him seated, he gets up', r.up === true, String(r.up));
    check('town: sat down again, then turned round, he stands again', r.again && r.turned && !r.turned.sit, JSON.stringify([r.again, r.turned]));
    clean(P.log, 'town left alone'); await P.close();
  }
  // at a pit's edge (the Sundered Bridges), on a one-lane bridge, out of breath; an unaware foe beside him
  for (const c of HEROES) {
    const P = await open('depth-3', { query: '&character=' + c });
    const r = await P.page.evaluate(() => {
      const { ED, MOV } = __ed; __step(120); ED.foes.splice(0); __ed.DEV.god = true; const h = ED.hero;
      const out = { staged: MOV.stage('teeter') };
      let first = null; for (let i = 0; i < 30 && first === null; i++) { __step(1); if (h.rigState.teeter) first = { t: +((i + 1) / 60).toFixed(3), v: h.rigState.teeter, look: Array.isArray(h.rigState.lookAt) }; }
      out.teeter = first;
      // turned round: -1, after a pause with no teeter (never 1 to -1 in a step)
      const seq = []; h.facing = h.aim = h.facing + Math.PI; __step(40, () => seq.push(h.rigState.teeter || 0)); out.back = h.rigState.teeter || 0;
      out.flip = seq.some((v, i) => i && v && seq[i - 1] && v !== seq[i - 1]); out.pause = seq.filter(v => !v).length;
      // three swings at the lip, a tenth of a second apart (the basic attack pressed as each ends): no teeter between
      // them, and back .5 s after the last
      __ed.bot(true); h.bot.manual = true; const I = h.bot.input; h.facing = h.aim = h.facing + Math.PI; __step(30);
      let swings = 0, gaps = 0, between = 0, was = false, wait = 0, end = -1, after = -1;
      for (let i = 0; i < 300; i++) {
        if (swings < 3 && !h.act && wait <= 0) I._p.s0 = true;
        __step(1); const busy = !!h.act;
        if (busy && !was) swings++;
        if (!busy && was) { wait = 6; end = i; }
        if (!busy) { wait--; if (swings && swings < 3) { gaps++; if (h.rigState.teeter) between++; } else if (swings >= 3 && after < 0 && h.rigState.teeter) after = i - end; }
        was = busy;
      }
      I._d = {}; I._p = {}; __ed.bot(false);
      out.combo = { swings, gaps, between, back: after };
      return out;
    });
    // a one-lane bridge (a rift's, or a corridor whose sides fell away: 46-mechanics-a.js): two cells or more of floor
    // with a pit each side, floor at both ends; the first visit of depth 3 that has one
    for (let k = 1; k <= 8 && !r.lane; k++) {
      Object.assign(r, await P.page.evaluate(k => {
        const { ED } = __ed, h = ED.hero; if (k > 1) { h.visits[3] = k - 1; __ed.descend(3); __step(150); ED.foes.splice(0); }
        const L0 = ED.L, M = L0.map, T = M.T || 16, pit = (cx, cy) => M.floorTags && M.floorTags[cy * M.w + cx] === 'pit' && M.cells[cy * M.w + cx] === 0;
        let lane = null;
        for (const [ax, ay] of [[1, 0], [0, 1]]) for (let cy = 2; cy < M.h - 2 && !lane; cy++) for (let cx = 2; cx < M.w - 2 && !lane; cx++) {
          const bx = ay, by = ax; let n = 0;   // (b: across the lane)
          while (M.walkable(cx + ax * n, cy + ay * n) && pit(cx + ax * n + bx, cy + ay * n + by) && pit(cx + ax * n - bx, cy + ay * n - by)) n++;
          if (n >= 2 && M.walkable(cx - ax, cy - ay) && M.walkable(cx + ax * n, cy + ay * n)) lane = [cx - ax, cy - ay, ax, ay, n];
        }
        if (!lane) return { lane: null, visit: k };
        __ed.bot(true); h.bot.manual = true; h.x = (lane[0] + .5) * T; h.y = (lane[1] + .5) * T; h.vx = h.vy = 0;
        h.bot.input.worldMove = [lane[2], lane[3]]; let bal = 0, steps = 0;
        __step(Math.round((lane[4] + 1.5) * T / 60 * 60), () => { steps++; if (h.rigState.balance) bal++; });
        h.bot.input.worldMove = [0, 0]; __step(30); __ed.bot(false);
        return { lane, visit: k, balance: { steps, bal } };
      }, k));
    }
    clean(P.log, c + ' at the Sundered Bridges'); await P.close();
    // out of breath, a flask, an unaware foe: on the first depth (no pits: nothing to teeter at)
    const Q = await open('depth-1', { query: '&character=' + c });
    Object.assign(r, await Q.page.evaluate(() => {
      const { ED, MOV } = __ed, h = ED.hero, L0 = ED.L, M = L0.map, out = {}; __step(120); ED.foes.splice(0); __ed.DEV.god = true;
      // out of breath: his rolls spent, standing still
      h.x = L0.start.x; h.y = L0.start.y; h.vx = h.vy = 0; MOV.stage('pant'); let pt = null;
      for (let i = 0; i < 60 && pt === null; i++) { __step(1); if (h.rigState.pant) pt = +((i + 1) / 60).toFixed(3); }
      out.pant = pt; h.dodges = h.maxDodge; __step(60); out.rested = !!h.rigState.pant;
      // out of breath as played: two rolls, then standing; and none of it while he drinks
      __step(60); __ed.bot(true); h.bot.manual = true; const I = h.bot.input; h.dodges = h.maxDodge = Math.max(2, h.maxDodge);
      let rolls = 0, pant = 0, longest = 0;
      for (let i = 0; i < 300; i++) {
        if (rolls < 2 && h.dodgeT <= 0 && h.dodges > 0 && i % 20 === 0) { I.worldMove = [1, 0]; I._p.dodge = true; rolls++; } else if (rolls >= 2 && h.dodgeT <= 0) I.worldMove = [0, 0];
        __step(1); if (h.rigState.pant) { pant++; longest = Math.max(longest, pant); } else pant = 0;
      }
      out.played = { rolls, longest: +(longest / 60).toFixed(2) };
      MOV.stage('pant'); __step(40); h.potions = Math.max(1, h.potions); h.potionT = 0; I._p.potion = true; let drinking = 0, panting = 0;
      __step(40, () => { if (h.potionT > 0) { drinking++; if (h.rigState.pant) panting++; } });
      out.drink = { drinking, panting }; I._p = {}; I.worldMove = [0, 0]; __ed.bot(false); h.dodges = h.maxDodge; __step(120);
      // an unaware foe 60 to his right: the head turns that way, after .3 s (his aim held ahead: the aim assist would
      // turn him to it)
      __ed.bot(true); h.bot.manual = true; const J = h.bot.input; J.aimAt = [h.x + 60, h.y]; h.facing = h.aim = 0; h.idleT = 0; __step(30);
      const m = __ed.spawnMonster('husk', h.x + Math.cos(h.facing + Math.PI / 2) * 60, h.y + Math.sin(h.facing + Math.PI / 2) * 60, { instant: true });
      if (m) m.ai.aware = false;
      const hold = () => { if (m) { m.ai.aware = false; m.vx = m.vy = 0; } };
      __step(10, hold); const early = !!h.rigState.lookAt;
      __step(20, hold); out.look = { yaw: +(h.rig.headYaw || 0).toFixed(2), lookAt: !!h.rigState.lookAt, early };
      if (m) { m.alive = false; ED.foes.splice(ED.foes.indexOf(m), 1); }
      // one 64 away behind a wall (no line of sight): he does not look (a place on the level where that is so)
      const T = M.T || 16; let pair = null;
      for (let cy = 1; cy < M.h - 1 && !pair; cy++) for (let cx = 1; cx < M.w - 1 && !pair; cx++) {
        if (!M.walkable(cx, cy)) continue; const x = (cx + .5) * T, y = (cy + .5) * T;
        for (let a = 0; a < 32 && !pair; a++) { const qx = x + Math.cos(a / 32 * Math.PI * 2) * 64, qy = y + Math.sin(a / 32 * Math.PI * 2) * 64; if (M.walkable(Math.floor(qx / T), Math.floor(qy / T)) && !M.los(x, y, qx, qy)) pair = [x, y, qx, qy]; }
      }
      out.wall = { spot: !!pair, lookAt: null };
      if (pair) {
        h.x = pair[0]; h.y = pair[1]; h.vx = h.vy = 0; J.aimAt = [h.x + Math.cos(h.facing) * 60, h.y + Math.sin(h.facing) * 60]; __step(2); h.idleT = 0; h.MOV_it = 0;
        const w = __ed.spawnMonster('husk', pair[2], pair[3], { instant: true });
        if (w) { let n = 0; __step(40, () => { w.ai.aware = false; w.vx = w.vy = 0; w.x = pair[2]; w.y = pair[3]; if (h.rigState.lookAt) n++; }); out.wall.lookAt = n; }
      }
      __ed.bot(false);
      return out;
    }));
    r.log2 = Q.log; await Q.close();
    check(`${c}: at a pit's edge he teeters within .3 s, facing the drop (1), looking down it`, r.staged && r.teeter && r.teeter.t <= .3 && r.teeter.v === 1 && r.teeter.look, JSON.stringify(r.teeter));
    check(`${c}: his back to the drop, teeter -1, after a pause (never 1 to -1 in a step)`, r.back === -1 && !r.flip && r.pause >= 9, JSON.stringify([r.back, r.flip, r.pause]));
    check(`${c}: three swings of a combo at the lip, no teeter between them, and back .5 s after the last`, r.combo.swings >= 3 && r.combo.gaps >= 10 && r.combo.between === 0 && r.combo.back >= 30, JSON.stringify(r.combo));
    check(`${c}: along a one-lane bridge he balances (depth 3, visit ${r.visit})`, r.lane && r.balance && r.balance.bal >= 6, JSON.stringify([r.lane, r.balance]));
    check(`${c}: his rolls spent and standing, he pants after .4 s, and stops with both rolls back`, r.pant !== null && r.pant >= .4 && r.pant < .5 && !r.rested, JSON.stringify([r.pant, r.rested]));
    check(`${c}: two rolls, then standing, he is out of breath for .6 s at least`, r.played.rolls === 2 && r.played.longest >= .6, JSON.stringify(r.played));
    check(`${c}: out of breath, he drinks: no pant while the flask is up`, r.drink.drinking > 20 && r.drink.panting === 0, JSON.stringify(r.drink));
    check(`${c}: an unaware foe 60 to his right turns his head that way (rig.headYaw), after .3 s`, r.look.lookAt && r.look.yaw > .5 && !r.look.early, JSON.stringify(r.look));
    check(`${c}: one behind a wall does not`, r.wall.spot && r.wall.lookAt === 0, JSON.stringify(r.wall));
    clean(r.log2, c + ' on the first depth');
    if (VERBOSE) console.log('   (' + c + ': ' + JSON.stringify({ teeter: r.teeter, pause: r.pause, combo: r.combo, balance: r.balance, pant: r.pant, played: r.played, drink: r.drink, look: r.look, wall: r.wall }) + ')');
  }
  // nothing in the gallery: the skills reel steps the hero as play does, and no move's key reaches his body
  {
    const P = await open('gallery/skills/blade');
    const r = await P.page.evaluate(() => { let n = 0; __step(600, () => { const s = __ed.ED.hero && __ed.ED.hero.rigState; if (s && ['teeter', 'balance', 'pant', 'stretch', 'tap', 'sit', 'doze', 'lookAt'].some(k => s[k])) n++; }); return { n, mode: __ed.ED.mode }; });
    check('the gallery: none of it (10 s of the skills reel)', r.mode === 'gallery' && r.n === 0, JSON.stringify(r));
    clean(P.log, 'the gallery'); await P.close();
  }
  // the POSES reel: the moves' eight rows, and with the moves off none of them (the reel as it was)
  {
    const rows = {};
    for (const q of ['', '&moves=off']) {
      const P = await open('gallery/poses', { query: q });
      rows[q || 'on'] = await P.page.evaluate(() => { __step(2); return __ed.galItems().length; });
      clean(P.log, 'the POSES reel' + (q ? ' (moves off)' : '')); await P.close();
    }
    check('the POSES reel: eight rows more with the moves on than off', rows.on - rows['&moves=off'] === 8, JSON.stringify(rows));
  }
}

if (!only || only === 'inert') await inert();
if (!only || only === 'casts') await casts();
if (!only || only === 'lively') await lively();
await browser.close();
console.log(failed ? `ed-moves: ${failed} FAILED` : 'ed-moves: all passed');
process.exit(failed ? 1 : 0);
