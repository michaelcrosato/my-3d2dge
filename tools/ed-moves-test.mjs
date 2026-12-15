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
//      behind a wall does not; nothing of it in the gallery, whose POSES reel loses the moves' rows (twelve: G-1's
//      eight, G-2's three and G-3's swim) with the moves off
//   3. knock (G-2), for each hero: a crushing blow throws him off his feet (z over 3), he lies and gets up in as many
//      steps as with the moves off (whose z stays 0), and once up he is untouchable for TUNE.hurtInv (h.inv) and blinks
//      (MOV.alpha .4 and 1 by turns; a steady .7 where the player asks for less motion), then is drawn whole again;
//      knocked down 8 from a drop (depth 3), shoved toward it, he is never over it and never jumps (no hop there: G-4's
//      catch is to come); 8 from deep water (depth 14) he is thrown in, and swims, blinking
//   4. carry (G-2), for each hero at depth 1: by an unlit keg the prompt (Lift the keg) and the touch Use button's word
//      (Lift), none for the autopilot, but an item there only interact picks up has its prompt first; interact lifts it (held: not solid, not hittable, hidden as a thing; its place
//      his), his speed with it at most TUNE.carrySpeed of his run without it; a keg blowing up beside him leaves it
//      unlit; the prompt (Throw the keg) once it is up; thrown at 30, 60 and 110 (TUNE.kegThrow) it bursts within a
//      dummy's width and 6 of where he aimed and its blast hurts the dummy (a 'hit' tagged blast), a husk on the way
//      takes it first, a husk it slays is his (the kill's src) and counted (MOV.tossKills), a skill pressed throws it
//      (no 'skill' event, no ember spent); thrown short (10, 24, a husk at arm's length) it lands no nearer than 38 and his
//      width and never hurts him (life lost, DEV.god off); a roll sets it down unlit, a knockdown sets it down lit (its
//      src him), a heavy blow too, on a fuse longer than his mercy (stood by it he is hurt, rolled clear he is not); with
//      the moves off no prompt and no lift; a skill from the hand pressed during the heave (Ember Bolt for each, Quillshot
//      for Codex) leaves as the throw ends from where it does standing (Dan to a hundredth; Codex within a twentieth, its
//      hands trailing the turn to his aim the carry made; the Wanderer within half a unit: D174)
//   5. swim (G-3), for each hero at depth 14's best crossing (MOV.canals(), its first visit, printed with the visits that
//      have one): walked off the bank he swims (the action, afloat, no footsteps, no shadow), at most TUNE.swimSpeed of his
//      run, and walks out on the far bank; a skill pressed afloat spends no ember and starts nothing, a roll pressed
//      does not roll, each refused with one notice a second at most, and nothing goes off once he is out; the flask works;
//      a crushing blow leaves him swimming; rolled in off the bank he swims once the roll is over; a keg in his hands is
//      set down on the last open floor he stood on; a foe's storm hit arcs to an ally in the same water, and it puts his
//      burning out; while he swims the foes' paths lead to the last open floor he stood on (every foe who could reach him
//      ashore has a way, none steers into the bank); the autopilot put in the middle is out within 3 s; a ghost's frame
//      carries the swim (g code 1) and his body swims from it; slain afloat he stays down in the water; water dug while the
//      level is played (map.setFloor) is open to him at once; and with the moves off the bank holds him as before
// (G-4 adds its groups: ledges, ropes and lines, rolls, and the first visits of depths 3 and 13 with a rope and a line,
// for the clips and filmstrips.) Page errors and engine warnings (my-3D2dge: / EMBERDEEP:) fail it.
// Usage: node tools/ed-moves-test.mjs [--page examples/emberdeep.html] [--only inert|casts|lively|knock|carry|swim]
//          [--depths 1-15] [--heroes wanderer,codex,dan] [-v]   (run node tools/build.mjs first)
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
    check('the POSES reel: twelve rows more with the moves on than off (G-1\'s eight, G-2\'s thrown, carry and throw, G-3\'s swim)', rows.on - rows['&moves=off'] === 12, JSON.stringify(rows));
  }
}

// ---------- 3. knock: off his feet, and mercy once he is up ----------
async function knock() {
  console.log('knock: a crushing blow, with the moves on and off');
  for (const c of HEROES) {
    const run = async (off, reduce) => {
      const P = await open('depth-1', { query: '&character=' + c + (off ? '&moves=off' : '') });
      const r = await P.page.evaluate(reduce => {
        const { ED, MOV, game, TUNE } = __ed, h = ED.hero; __step(120); ED.foes.splice(0); __ed.DEV.god = false; game.reduceMotion = reduce; h.hp = h.maxHp; h.inv = 0;
        __ed.dealDamage(h, { amount: 1, var: 0, el: 'phys', kb: 220, knockdown: true, src: { x: h.x + Math.cos(h.facing) * 10, y: h.y + Math.sin(h.facing) * 10, team: 'foe' } });
        const down = !!(h.act && h.act.name === 'down'); let n = 0, zmax = 0;
        while (h.act && h.act.name === 'down' && n < 300) { __step(1); n++; zmax = Math.max(zmax, h.z); }
        const inv = +h.inv.toFixed(3), alphas = []; let whole = null;
        for (let i = 0; i < 40; i++) { alphas.push(MOV.alpha(h)); __step(1); if (whole === null && h.inv <= 0) whole = MOV.alpha(h); }
        return { down, steps: n, zmax: +zmax.toFixed(2), inv, hurtInv: TUNE.hurtInv, alphas: [...new Set(alphas.map(a => +a.toFixed(2)))], whole, applied: MOV.applied };
      }, !!reduce);
      r.log = P.log; await P.close(); return r;
    };
    const on = await run(false), off = await run(true), calm = await run(false, true);
    check(`${c}: a crushing blow throws him off his feet (z ${on.zmax}), and with the moves off he falls where he stands (z ${off.zmax})`, on.down && off.down && on.zmax > 3 && off.zmax === 0 && on.applied && !off.applied, JSON.stringify([on, off]));
    check(`${c}: down and up in as many steps as with the moves off (${on.steps}, ${off.steps})`, on.steps === off.steps, JSON.stringify([on.steps, off.steps]));
    check(`${c}: once up, untouchable for TUNE.hurtInv (${on.inv} s) and blinking (alpha ${on.alphas.join(', ')}), then whole (${on.whole}); with the moves off no blink`, on.inv >= on.hurtInv - 1 / 60 && on.alphas.includes(.4) && on.alphas.includes(1) && on.whole === 1 && off.alphas.join() === '1', JSON.stringify([on, off.alphas]));
    check(`${c}: less motion asked for, a steady .7 in place of the blink`, calm.alphas.includes(.7) && !calm.alphas.includes(.4), JSON.stringify(calm.alphas));
    for (const r of [on, off, calm]) if (r.log.errors.length || r.log.warnings.length) clean(r.log, c + ' knocked down');
  }
  // by a drop (depth 3's rift): a blow shoving him toward it, 8 from its lip, never leaves him over blocked floor nor
  // moves him more than a shove does in a step (in the air the engine's collision lets a body over it, and would put him
  // back on the nearest open floor in one jump: no hop there until G-4's catch); by deep water (depth 14's canal) it
  // throws him in, with no jump: he swims, and has the mercy he would have had once up
  for (const c of HEROES) for (const [d, what] of [[3, 'pit'], [14, 'deep']]) {
    const P = await open('depth-' + d, { query: '&character=' + c });
    const r = await P.page.evaluate(what => {
      const { ED, DEV } = __ed, h = ED.hero, m = ED.L.map, T = m.T || 16; __step(120); ED.foes.splice(0);
      const tag = (x, y) => { const cx = Math.floor(x / T), cy = Math.floor(y / T); if (cx < 0 || cy < 0 || cx >= m.w || cy >= m.h) return 'W'; const i = cy * m.w + cx; return m.cells[i] !== 0 ? 'W' : m.blocked[i] ? 'B' : m.floorTags && m.floorTags[i] ? 't' : '.'; };
      const out = [];
      for (let cy = 2; cy < m.h - 3 && out.length < 3; cy++) for (let cx = 2; cx < m.w - 3 && out.length < 3; cx++) {
        if (tag((cx + .5) * T, (cy + .5) * T) !== '.') continue;
        for (const [dx, dy] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) {
          if (out.length >= 3) break;
          const i1 = (cy + dy) * m.w + cx + dx;
          if (![1, 2].every(k => tag((cx + .5 + dx * k) * T, (cy + .5 + dy * k) * T) === 'B') || (m.floorTags[i1] || '') !== what || tag((cx + .5 - dx) * T, (cy + .5 - dy) * T) !== '.') continue;
          const f = Math.atan2(dy, dx), lx = (cx + .5 + dx * .5) * T, ly = (cy + .5 + dy * .5) * T;
          h.x = lx - Math.cos(f) * (h.r + 8); h.y = ly - Math.sin(f) * (h.r + 8); h.vx = h.vy = 0; if (h.act) h.act = null; __step(10);
          DEV.god = false; h.hp = h.maxHp; h.inv = 0; h.facing = f + Math.PI;
          __ed.dealDamage(h, { amount: 1, var: 0, el: 'phys', kb: 220, knockdown: true, src: { x: h.x - Math.cos(f) * 10, y: h.y - Math.sin(f) * 10, team: 'foe' } });
          let over = 0, jump = 0, zmax = 0, px0 = h.x, py0 = h.y, swims = 0, blink = 0;
          for (let k = 0; k < 70; k++) { __step(1); if (tag(h.x, h.y) === 'B') over++; if (h.act && h.act.name === 'MOV_swim') swims++; if (__ed.MOV.alpha(h) < 1) blink++; jump = Math.max(jump, Math.hypot(h.x - px0, h.y - py0)); zmax = Math.max(zmax, h.z); px0 = h.x; py0 = h.y; }
          out.push({ over, jump: +jump.toFixed(1), zmax: +zmax.toFixed(1), swims, blink, act: h.act ? h.act.name : null }); DEV.god = true; h.hp = h.maxHp; __step(60);
        }
      }
      return out;
    }, what);
    if (what === 'pit') check(`${c}: knocked down 8 from a drop (depth ${d}), shoved toward it: never over it, no jump (${r.map(q => q.over + ' over, ' + q.jump + ' a step at most, z ' + q.zmax).join('; ') || 'no lip found'})`, r.length > 0 && r.every(q => q.over === 0 && q.jump <= 6), JSON.stringify(r));
    else check(`${c}: knocked down 8 from deep water (depth ${d}), shoved toward it: thrown off his feet into it, and swims, blinking, no jump (${r.map(q => q.swims + ' steps swum, ' + q.jump + ' a step at most, z ' + q.zmax).join('; ') || 'no bank found'})`, r.length > 0 && r.every(q => q.zmax > 3 && q.swims > 10 && q.blink > 0 && q.jump <= 6), JSON.stringify(r));
    clean(P.log, c + ' knocked down by a ' + what); await P.close();
  }
}

// ---------- 4. carry: kegs in hand ----------
async function carry() {
  console.log('carry: a powder keg lifted, carried, thrown and set down');
  for (const c of HEROES) {
    const P = await open('depth-1', { query: '&character=' + c });
    const r = await P.page.evaluate(() => {
      const { ED, MOV, BUS, TUNE } = __ed, h = ED.hero, L0 = ED.L, out = {}; __step(120); ED.foes.splice(0); __ed.DEV.god = true;
      const kegs = () => L0.things.filter(t => t.kind === 'keg' && !t.dead && !(t.fuse >= 0) && !t.heldBy);
      // by a keg: the prompt, the Use button's word; interact lifts it
      const k0 = kegs().sort((a, b) => Math.hypot(a.x - h.x, a.y - h.y) - Math.hypot(b.x - h.x, b.y - h.y))[0];
      const at = (k, d) => { const a = Math.atan2(h.y - k.y, h.x - k.x); for (const da of [0, 1, -1, 2, -2, 3]) { const x = k.x + Math.cos(a + da) * d, y = k.y + Math.sin(a + da) * d; if (__ed.botWalkable(L0, x, y)) { h.x = x; h.y = y; h.vx = h.vy = 0; return true; } } return false; };
      at(k0, h.r + k0.r + 3); __step(2);
      // an item only interact picks up (one he dropped) at his feet by the keg: its prompt first, and interact picks it up
      { const d = { kind: 'item', item: __ed.makeItem({ slot: 'helm', ilvl: 3 }), x: h.x + 3, y: h.y, z: 0, vx: 0, vy: 0, vz: 0, t: 1, rest: true, bounces: 0, noAuto: true };
        ED.drops.push(d); __step(2); const line = __ed.UI.prompt, kegFree = !k0.heldBy;
        if (__ed.UI.promptFn) __ed.UI.promptFn(); __step(2);
        out.item = { line, picked: !ED.drops.includes(d) && h.bag.includes(d.item), kegFree, lifted: !!(h.act && h.act.name === 'MOV_carry') };
        h.bag.splice(h.bag.indexOf(d.item), 1); }
      out.prompt = { line: __ed.UI.prompt, verb: __ed.UI.promptVerb, fn: typeof __ed.UI.promptFn };
      __ed.game.input.press ? __ed.game.input.press('interact') : null;
      if (__ed.UI.promptFn) __ed.UI.promptFn(); __step(1);
      out.lifted = !!(h.act && h.act.name === 'MOV_carry' && k0.heldBy === h && !k0.solid && !k0.hittable && k0.hidden);
      __step(25);
      out.up = { prompt: __ed.UI.prompt, verb: __ed.UI.promptVerb, at: [Math.round(k0.x - h.x), Math.round(k0.y - h.y)] };
      // his speed with it, against without it (the autopilot's stick, full, along open floor)
      __ed.bot(true); h.bot.manual = true; const I = h.bot.input;
      const lane = () => { let best = null; for (let a = 0; a < 32; a++) { const an = a / 32 * Math.PI * 2; let n = 0; while (n < 16 && __ed.botWalkable(L0, h.x + Math.cos(an) * 8 * (n + 1), h.y + Math.sin(an) * 8 * (n + 1))) n++; if (!best || n > best[1]) best = [an, n]; } return best[0]; };   // (the way with the most open floor ahead, 128 at most)
      const speed = () => { const a = lane(); I.worldMove = [Math.cos(a), Math.sin(a)]; let v = 0; __step(40, i => { if (i > 20) v = Math.max(v, Math.hypot(h.vx, h.vy)); }); I.worldMove = [0, 0]; __step(20); return v; };
      out.vCarry = speed();
      // a keg blowing up beside him leaves the held one unlit
      const near = kegs().filter(k => k !== k0).sort((a, b) => Math.hypot(a.x - h.x, a.y - h.y) - Math.hypot(b.x - h.x, b.y - h.y))[0];
      if (near) { near.x = h.x + 20; near.y = h.y; near.fuse = .02; __step(10); }
      out.blast = { lit: k0.fuse >= 0, held: k0.heldBy === h, near: !!near };
      // a skill pressed throws it: no skill, no ember
      let skills = 0; const sk = BUS.on('skill', () => { skills++; });
      const em = h.ember; I._p.s0 = true; __step(1); I._p = {}; __step(30);
      out.skill = { thrown: !(h.act && h.act.name === 'MOV_carry') && !k0.heldBy, skills, ember: +(h.ember - em).toFixed(2) };
      __step(30);
      // throws at 30, 60 and 110 at a dummy; a husk on the way; a husk slain is his
      const lift = () => { const k = kegs().sort((a, b) => Math.hypot(a.x - h.x, a.y - h.y) - Math.hypot(b.x - h.x, b.y - h.y))[0]; if (!k || !at(k, h.r + k.r + 3)) return null; __step(1); if (!MOV.lift(h, k)) return null; __step(25); return k; };
      const throwAt = (d, what) => {
        ED.foes.splice(0); const k = lift(); if (!k) return { error: 'no keg' };
        const a = lane(), tx = h.x + Math.cos(a) * d, ty = h.y + Math.sin(a) * d;
        const m = what === 'dummy' ? __ed.spawnMonster('dummy', tx, ty, { instant: true }) : what === 'husk' ? __ed.spawnMonster('husk', h.x + Math.cos(a) * d * .5, h.y + Math.sin(a) * d * .5, { instant: true }) : null;
        if (m) { m.spawnT = 0; m.homeX = m.x; m.homeY = m.y; if (m.ai) { m.ai.aware = false; m.speed = 0; } if (what === 'husk') m.hp = 1; }   // (a dummy keeps to its home: the gallery's)
        __step(1); const mx = m ? m.x : tx, my = m ? m.y : ty;   // (where it stands: on open floor)
        let hit = false, kill = null; const on1 = BUS.on('hit', e => { if (m && e.tgt === m && (e.hit.tags || []).includes('blast')) hit = true; }), on2 = BUS.on('kill', e => { if (m && e.tgt === m) kill = e.src === h; });
        const t0 = MOV.tossKills; h.act.throwAt = [tx, ty]; let burst = null;
        for (let i = 0; i < 120 && !burst; i++) { __step(1); if (k.fuse >= 0 && !k.MOV_fly && !burst) burst = [k.x, k.y]; }
        __step(20); BUS.off('hit', on1); BUS.off('kill', on2);
        return { d, burst: burst && Math.round(Math.hypot(burst[0] - mx, burst[1] - my)), aim: Math.round(Math.hypot(mx - tx, my - ty)), r: m ? m.r : 0, hit, kill, tosses: MOV.tossKills - t0 };
      };
      out.throws = [throwAt(50, 'dummy'), throwAt(80, 'dummy'), throwAt(TUNE.kegThrow, 'dummy'), throwAt(80, 'husk')];
      // a short throw (at empty floor 10 and 24 away, at a husk at arm's length) flies past to the shortest (38 and his
      // width: outside its blast's reach on him) and never hurts him; the husk it flew over is caught in its blast (the
      // other kegs about him taken away: a keg it set off by him would, as any keg's blast does; and his burns from
      // before put out)
      const calm = () => { for (const s in h.st) delete h.st[s]; };
      const short = (d, husk) => {
        ED.foes.splice(0); const k = lift(); if (!k) return { error: 'no keg' };
        for (const t of kegs()) if (Math.hypot(t.x - h.x, t.y - h.y) < 120) t.dead = true;
        calm();
        const a = lane(), x0 = h.x, y0 = h.y, tx = h.x + Math.cos(a) * d, ty = h.y + Math.sin(a) * d;
        const m = husk ? __ed.spawnMonster('husk', tx, ty, { instant: true }) : null;
        if (m) { m.spawnT = 0; m.hp = m.maxHp = 1e6; if (m.ai) { m.ai.aware = false; m.speed = 0; } }
        __step(1); __ed.DEV.god = false; h.inv = 0; h.hp = h.maxHp; const hp0 = h.hp;
        let hitM = false; const on = BUS.on('hit', e => { if (m && e.tgt === m && (e.hit.tags || []).includes('blast')) hitM = true; });
        h.act.throwAt = [tx, ty]; let burst = null;
        for (let i = 0; i < 120 && !burst; i++) { __step(1); if (k.fuse >= 0 && !k.MOV_fly && !burst) burst = [k.x, k.y]; }
        __step(30); BUS.off('hit', on); const lost = +(hp0 - h.hp).toFixed(1); __ed.DEV.god = true; h.hp = h.maxHp; ED.foes.splice(0);
        return { d, husk: !!husk, at: burst && Math.round(Math.hypot(burst[0] - x0, burst[1] - y0)), lost, hitM, near: 38 + h.r };
      };
      out.short = [short(10), short(24), short(15, true)];
      // a heavy blow (not a knockdown) sets it down lit, on a fuse longer than his mercy: stood by it, its blast hurts him
      // once his mercy is over; rolled clear at once, it does not
      const heavy = roll => {
        ED.foes.splice(0); const k = lift(); if (!k) return null;
        calm(); __ed.DEV.god = false; h.inv = 0; h.hp = h.maxHp; const b = h.facing + Math.PI;
        __ed.dealDamage(h, { amount: h.maxHp * .5, var: 0, crit: false, el: 'phys', kb: 120, src: { x: h.x + Math.cos(b) * 10, y: h.y + Math.sin(b) * 10, team: 'foe' } });   // (from behind: it shoves him toward the keg set down ahead)
        const r0 = { down: !k.heldBy && !k.hidden, lit: k.fuse >= 0, fuse: +k.fuse.toFixed(2), knocked: !!(h.act && h.act.name === 'down'), inv: +h.inv.toFixed(2) }, hp1 = h.hp;
        if (roll) { const a = Math.atan2(h.y - k.y, h.x - k.x); I.worldMove = [Math.cos(a), Math.sin(a)]; I._p.dodge = true; __step(1); I._p = {}; }
        let n = 0; while (!k.dead && n++ < 120) __step(1);
        I.worldMove = [0, 0]; __step(5);
        const res = Object.assign(r0, { roll, blew: !!k.dead, after: n, lost: +(hp1 - h.hp).toFixed(1) });
        __ed.DEV.god = true; h.hp = h.maxHp; __step(30); return res;
      };
      out.heavy = [heavy(false), heavy(true)];
      // a roll sets it down unlit; a knockdown sets it down lit
      ED.foes.splice(0); let k = lift(); I._p.dodge = true; I.worldMove = [1, 0]; __step(1); I._p = {}; I.worldMove = [0, 0];
      out.roll = k ? { down: !k.heldBy && !k.hidden && k.solid && k.hittable, lit: k.fuse >= 0 } : null; __step(40);
      k = lift(); __ed.DEV.god = false; h.inv = 0; h.hp = h.maxHp;
      __ed.dealDamage(h, { amount: 1, var: 0, el: 'phys', kb: 220, knockdown: true, src: { x: h.x + 10, y: h.y, team: 'foe' } });
      out.knock = k ? { down: !k.heldBy && !k.hidden, lit: k.fuse >= 0, src: k.src === h } : null; __ed.DEV.god = true; __step(60);
      // the speed without one (the same lane, standing as before)
      out.vRun = speed(); out.carrySpeed = TUNE.carrySpeed;
      __ed.bot(false);
      // the autopilot: no prompt by a keg
      const k2 = kegs()[0]; if (k2) { at(k2, h.r + k2.r + 3); __ed.bot(true); h.bot.manual = true; __step(2); out.botPrompt = __ed.UI.prompt; __ed.bot(false); }
      return out;
    });
    const Q = await open('depth-1', { query: '&character=' + c + '&moves=off' });
    const off = await Q.page.evaluate(() => {
      const { ED } = __ed, h = ED.hero, L0 = ED.L; __step(120); ED.foes.splice(0);
      const k = L0.things.filter(t => t.kind === 'keg' && !t.dead).sort((a, b) => Math.hypot(a.x - h.x, a.y - h.y) - Math.hypot(b.x - h.x, b.y - h.y))[0];
      const a = Math.atan2(h.y - k.y, h.x - k.x); h.x = k.x + Math.cos(a) * 12; h.y = k.y + Math.sin(a) * 12; __step(2);
      return { prompt: __ed.UI.prompt, lift: __ed.MOV.lift(h, k) };
    });
    const T = r.throws || [];
    check(`${c}: an item only interact picks up, by the keg: its prompt comes first ("${r.item && r.item.line}") and interact picks it up, the keg left`, r.item && !/Lift/.test(r.item.line || '') && /\{key:interact\}/.test(r.item.line || '') && r.item.picked && r.item.kegFree && !r.item.lifted, JSON.stringify(r.item));
    check(`${c}: by a keg, the prompt "Lift the keg" and the Use button's "Lift"; interact lifts it (held, not solid or hittable, hidden as a thing)`, /Lift the keg/.test(r.prompt.line || '') && r.prompt.verb === 'Lift' && r.lifted, JSON.stringify([r.prompt, r.lifted]));
    check(`${c}: up, the prompt "Throw the keg" ("Throw"), the keg at his hands (${r.up.at})`, /Throw the keg/.test(r.up.prompt || '') && r.up.verb === 'Throw' && Math.hypot(...r.up.at) < 8, JSON.stringify(r.up));
    check(`${c}: carrying, at most TUNE.carrySpeed (${r.carrySpeed}) of his run (${r.vCarry.toFixed(1)} against ${r.vRun.toFixed(1)})`, r.vCarry > 10 && r.vCarry <= r.vRun * r.carrySpeed + .5, JSON.stringify([r.vCarry, r.vRun]));
    check(`${c}: a keg blowing up beside him leaves the one he holds unlit`, r.blast.near && !r.blast.lit && r.blast.held, JSON.stringify(r.blast));
    check(`${c}: a skill pressed throws it, no skill cast and no ember spent`, r.skill.thrown && r.skill.skills === 0 && r.skill.ember >= 0, JSON.stringify(r.skill));
    check(`${c}: thrown at 50, 80 and ${T[2] && T[2].d} at a dummy where he aims: each bursts on it, within its width and 6 (${T.slice(0, 3).map(t => t.burst).join(', ')}), and its blast hurts it`, T.length === 4 && T.slice(0, 3).every(t => t.burst !== null && t.burst <= t.r + 6 && t.aim <= 2 && t.hit), JSON.stringify(T));
    const S = r.short || [];
    check(`${c}: thrown short (at 10 and 24, and at a husk at arm's length) it lands no nearer than ${S[0] && S[0].near} (${S.map(q => q.at).join(', ')}) and never hurts him (${S.map(q => q.lost).join(', ')} lost); the husk it flew over is in its blast`, S.length === 3 && S.every(q => q.at !== null && q.at >= q.near - 1.5 && q.lost <= 0) && S[2].hitM, JSON.stringify(S));
    const H = r.heavy || [];
    check(`${c}: a heavy blow sets it down lit, on a fuse (${H[0] && H[0].fuse} s) longer than his mercy (${H[0] && H[0].inv} s): stood by it, its blast hurts him after his mercy (${H[0] && H[0].lost} lost); rolled clear, it does not (${H[1] && H[1].lost})`, H.length === 2 && H.every(q => q && q.down && q.lit && !q.knocked && q.blew && q.fuse > q.inv + .1) && H[0].lost > 0 && H[1].lost <= 0, JSON.stringify(H));
    check(`${c}: a husk on the way takes it (${T[3] && T[3].burst} from it), the kill his and counted (MOV.tossKills +${T[3] && T[3].tosses})`, T[3] && T[3].burst !== null && T[3].burst <= T[3].r + 6 && T[3].kill === true && T[3].tosses >= 1, JSON.stringify(T[3]));
    check(`${c}: a roll sets it down unlit; a knockdown sets it down lit, in his name`, r.roll && r.roll.down && !r.roll.lit && r.knock && r.knock.down && r.knock.lit && r.knock.src, JSON.stringify([r.roll, r.knock]));
    check(`${c}: no prompt for the autopilot; none and no lift with the moves off`, !r.botPrompt && !/Lift/.test(off.prompt || '') && off.lift === false, JSON.stringify([r.botPrompt, off]));
    clean(P.log, c + ' carrying'); clean(Q.log, c + ' with the moves off'); await P.close(); await Q.close();
    if (VERBOSE) console.log('   (' + c + ': ' + JSON.stringify(r) + ')');
  }
  // a skill from the hand pressed during the heave goes off as the throw ends: it leaves from where it does from standing
  // (the same spot and facing, the same steps, the keg set down at once instead): Codex's and Dan's bodies empty the
  // keg's weights at once on an action (D174), and Codex's hands trail the turn the carry made (to the keg, then to his
  // aim: a turn's trail, not the keg's pose); the Wanderer's eases them out itself (the Humanoid's, section 17g): within
  // half a unit, reported
  for (const c of HEROES) for (const skill of ['ember'].concat(c === 'codex' ? ['cx_quill'] : [])) {
    const run = async (heave, S) => {
      const P = await open('depth-1', { query: '&character=' + c });
      const r = await P.page.evaluate(([heave, S, skill]) => {
        const { ED, MOV, FX, game } = __ed, h = ED.hero; __step(120); ED.foes.splice(0); __ed.DEV.god = true; h.vx = h.vy = 0;
        if (!h.slots.includes(skill)) { h.skills[skill] = Object.assign({}, h.skills[skill], { rank: 1 }); h.slots[5] = skill; }
        const slot = h.slots.indexOf(skill); h.ember = h.maxEmber; h.cds = {};
        if (!MOV.stage('carry')) return { error: 'no keg' };
        if (!heave) { h.act.end(false); h.act = null; }   // (standing where he would have heaved it: the keg set down)
        __step(40);
        let bolt = null, n = 0; const ob = FX.bolt; FX.bolt = function (o) { if (!bolt) bolt = [o.x - h.x, o.y - h.y]; return ob.apply(this, arguments); };
        if (heave) {
          h.act.throwAt = [h.x + Math.cos(h.facing) * 70, h.y + Math.sin(h.facing) * 70];
          while (h.act && h.act.name === 'MOV_carry' && !(h.act.toss >= .3) && n < 60) { __step(1); n++; }
          h.slotQ = { i: slot, t: .5, at: game.time };
          while (!(h.act && h.act.skill === skill) && n < 120) { __step(1); n++; }
          S = n;   // (the step his skill began in)
        } else { __step(S - 1); __ed.useSlot(h, slot); __step(1); }   // (begun in the same step: useSlot before it, as the queue does in it)
        for (let i = 0; i < 60 && !bolt; i++) __step(1);
        FX.bolt = ob;
        return { S, bolt };
      }, [heave, S, skill]);
      r.log = P.log; await P.close(); return r;
    };
    const a = await run(true, 0), b = a.error || !a.bolt ? a : await run(false, a.S);
    const off = a.bolt && b.bolt ? Math.hypot(a.bolt[0] - b.bolt[0], a.bolt[1] - b.bolt[1]) : null;
    check(`${c}: ${skill} pressed during the heave goes off as the throw ends, ${off === null ? '' : off.toFixed(3) + ' units'} from where it leaves standing${c === 'wanderer' ? ' (the Humanoid eases its own weights: within half a unit, D174)' : c === 'codex' ? ' (its hands trail the turn the carry made, to his aim once it was up: within a twentieth of a unit)' : ''}`, off !== null && off <= (c === 'wanderer' ? .5 : c === 'codex' ? .05 : .01), JSON.stringify({ heave: a, stand: b }));
    clean({ errors: a.log.errors.concat((b.log || {}).errors || []), warnings: a.log.warnings.concat((b.log || {}).warnings || []) }, `${c} ${skill} after a heave`);
  }
}

// ---------- 5. swim: deep water open to him ----------
async function swim() {
  console.log('swim: depth 14\'s canals');
  {   // the visits with a crossing worth a film: the canals of each, its best crossing's gain (cells of walking it saves)
    const P = await open('depth-14'), list = [];
    for (let k = 1; k <= 12; k++) list.push(await P.page.evaluate(k => { __ed.ED.hero.visits[14] = k - 1; __ed.descend(14); __step(90); const C = __ed.MOV.canals(); return { k, n: C.length, gain: C[0] ? C[0].gain : 0, cells: Math.max(0, ...C.map(c => c.n)) }; }, k));
    check('depth 14: a crossing at every visit from 1 to 12 that has a canal (' + list.map(v => v.k + ': ' + (v.n ? v.n + (v.n === 1 ? ' canal' : ' canals') + ', gain ' + v.gain + ', the largest ' + v.cells + ' cells' : 'none')).join('; ') + ')', list.filter(v => v.n && v.gain > 0).length >= 10, JSON.stringify(list));
    clean(P.log, 'depth 14\'s first visits'); await P.close();
  }
  for (const c of HEROES) {
    const P = await open('depth-14', { query: '&character=' + c });
    const r = await P.page.evaluate(() => {
      const { ED, MOV, BUS, TUNE, DEV } = __ed, h = ED.hero, L0 = ED.L, m = L0.map, T = m.T || 16, out = {}; __step(120); const pack = ED.foes.splice(0); DEV.god = true;
      const C = MOV.canals()[0]; if (!C) return { error: 'no canal at the first visit' };
      const deep = () => m.floorAt(h.x, h.y) === 'deep', swimming = () => !!(h.act && h.act.name === 'MOV_swim'), dir = [C.far[0] - C.near[0], C.far[1] - C.near[1]], l = Math.hypot(...dir), ux = dir[0] / l, uy = dir[1] / l;
      __ed.bot(true); h.bot.manual = true; const I = h.bot.input;
      const bank = (back = 0) => { if (h.act) { if (h.act.end) h.act.end(false); h.act = null; } h.dodgeT = 0; h.slotQ = null; h.dodgeQ = 0; h.x = C.near[0] - ux * back; h.y = C.near[1] - uy * back; h.vx = h.vy = 0; h.facing = h.aim = Math.atan2(uy, ux); I.worldMove = [0, 0]; I._p = {}; I._d = {}; I.aimAt = [h.x + ux * 60, h.y + uy * 60]; h.dodges = h.maxDodge; __step(2); };
      // his run ashore: the fastest he goes along the way with the most open floor
      const lane = () => { let best = null; for (let a = 0; a < 32; a++) { const an = a / 32 * Math.PI * 2; let n = 0; while (n < 16 && __ed.botWalkable(L0, h.x + Math.cos(an) * 8 * (n + 1), h.y + Math.sin(an) * 8 * (n + 1)) && !['water', 'deep'].includes(m.floorAt(h.x + Math.cos(an) * 8 * (n + 1), h.y + Math.sin(an) * 8 * (n + 1)))) n++; if (!best || n > best[1]) best = [an, n]; } return best[0]; };
      h.x = L0.start.x; h.y = L0.start.y; __step(2); { const a = lane(); I.worldMove = [Math.cos(a), Math.sin(a)]; let v = 0; __step(40, i => { if (i > 15 && m.floorAt(h.x, h.y) === null) v = Math.max(v, Math.hypot(h.vx, h.vy)); }); out.run = v; }
      // off the bank, across and out on the far one: swimming, its flags, its speed, how long
      bank(); I.worldMove = [ux, uy]; let v = 0, n = 0, rig = null, flags = null, i = 0, entered = -1;
      for (; i < 400; i++) { __step(1); if (swimming()) { if (entered < 0) entered = i; n++; if (n > 8) v = Math.max(v, Math.hypot(h.vx, h.vy)); if (n === 8) { rig = Object.assign({}, h.rigState); flags = { noDown: h.act.noDown, noShadow: h.act.noShadow, quiet: h.act.quiet, cancel: h.act.cancel }; } } else if (entered >= 0) break; }
      out.cross = { entered, n, v, flags, rig: rig && { swim: rig.swim, afloat: rig.afloat, stroke: rig.stroke, room: rig.room }, far: Math.round((h.x - C.near[0]) * ux + (h.y - C.near[1]) * uy), cells: C.cells, out: !deep() && m.walkable(Math.floor(h.x / T), Math.floor(h.y / T)), gain: C.gain };
      // afloat, pressed: every skill and the roll refused (no ember, no 'skill', no roll), one notice; nothing off once out
      const start = () => { bank(); h.x = C.water[0]; h.y = C.water[1]; __step(2); };
      start(); __ed.bot(false); const G = __ed.game.input; let skills = 0; const on = BUS.on('skill', () => { skills++; }); h.ember = h.maxEmber;
      const ember = h.ember, dodges = h.dodges, heard = []; const t0 = __ed.game.time, key = code => { dispatchEvent(new KeyboardEvent('keydown', { code, key: code, bubbles: true })); __step(2); dispatchEvent(new KeyboardEvent('keyup', { code, key: code, bubbles: true })); __step(2); };
      const told0 = MOV.refused; for (const code of ['Digit1', 'Digit2', 'Space', 'Digit1', 'Space']) { key(code); heard.push(swimming()); }
      out.refused = { swimming: heard.every(Boolean), skills, ember: +(h.ember - ember).toFixed(2), dodgeT: h.dodgeT, dodges: dodges - h.dodges, queued: !!h.slotQ || h.dodgeQ > 0, secs: +(__ed.game.time - t0).toFixed(2), told: MOV.refused - told0 };
      key('Space'); __ed.bot(true); h.bot.manual = true; h.bot.input.worldMove = [ux, uy]; h.bot.input.aimAt = [h.x + ux * 60, h.y + uy * 60];
      for (let k = 0; k < 300 && swimming(); k++) __step(1); __step(40);
      out.after = { out: !swimming() && !deep(), skills, dodgeT: h.dodgeT, dodges: dodges - h.dodges }; BUS.off('skill', on);
      // the flask works afloat
      const J = h.bot.input; const refloat = () => { h.x = C.water[0]; h.y = C.water[1]; h.vx = h.vy = 0; J.worldMove = [0, 0]; __step(2); };
      refloat(); h.potions = 2; h.potionT = 0; h.hp = h.maxHp * .5; J._p.potion = true; __step(1); J._p = {}; out.drink = { drank: h.potions === 1 && h.potionT > 0, swimming: swimming() }; __step(60); h.hp = h.maxHp;
      // a crushing blow: a flinch, still swimming
      refloat(); DEV.god = false; h.inv = 0; __ed.dealDamage(h, { amount: 1, var: 0, el: 'phys', kb: 60, knockdown: true, src: { x: h.x - ux * 10, y: h.y - uy * 10, team: 'foe' } }); const hurt = h.hurtT > 0; __step(4); out.blow = { hurt, swimming: swimming(), z: h.z }; DEV.god = true; h.hp = h.maxHp;
      // burning put out, and a foe's storm hit arcs to an ally in the same water
      refloat(); h.st.burn = { t: 3, p: 1 }; __step(3); out.burn = !h.st.burn;
      { let hitA = 0; const ally = { kind: 'echo', team: 'hero', alive: true, targetable: true, x: C.water[0] + uy * 14, y: C.water[1] + ux * 14, z: 0, vx: 0, vy: 0, r: 4.5, head: 26, hp: 1e6, maxHp: 1e6, st: {}, res: {}, armor: 0, react() { hitA++; }, update() { return true; } };
        if (m.floorAt(ally.x, ally.y) !== 'deep') { ally.x = C.water[0] - uy * 14; ally.y = C.water[1] - ux * 14; }
        ED.allies.push(ally); DEV.god = false; h.inv = 0; __ed.dealDamage(h, { amount: 4, var: 0, el: 'storm', kb: 0, src: { x: h.x + 60, y: h.y, team: 'foe' } }); __step(30); out.storm = { ally: hitA, floor: m.floorAt(ally.x, ally.y) }; ED.allies.splice(ED.allies.indexOf(ally), 1); DEV.god = true; for (const s in h.st) delete h.st[s]; h.hp = h.maxHp; }
      // rolled in off the bank: no swim while the roll has him in the air, then it
      out.roll = []; for (const back of [8, 24, 32, 40]) {
        bank(back); J.worldMove = [ux, uy]; J._p.dodge = true; let airborne = 0, wet = 0, during = 0, stood = 0;
        for (let k = 0; k < 60; k++) { __step(1); J._p = {}; J.worldMove = [0, 0]; if (h.dodgeT > 0) { airborne++; if (swimming()) during++; } else if (swimming()) wet++; else if (deep()) stood++; }
        out.roll.push({ back, airborne, during, wet, stood });
      }
      // the foes' way while he swims: from every cell a foe could reach him from ashore; none steers into the bank
      bank(); const dry = []; for (let k = 0; k < L0.flow.d.length; k++) if (L0.flow.d[k] < 1e9) dry.push(k); refloat(); __step(2);
      out.flow = { ashore: dry.length, afloat: dry.filter(k => L0.flow.d[k] < 1e9).length, target: m.walkable(L0.flow.tx, L0.flow.ty), foes: pack.length, reach: pack.filter(q => L0.flow.d[Math.floor(q.y / T) * m.w + Math.floor(q.x / T)] < 1e9).length };
      // a keg in his hands, walked into the water: set down on the last open floor he stood on, unlit
      { const k = { kind: 'keg', x: C.near[0] - ux * 8, y: C.near[1] - uy * 8, r: 5, solid: true, hittable: true, hp: 1, fuse: -1, t: 0, v: 0, update() {}, draw() {}, onHit() {} }; L0.things.push(k); bank(22); const up = MOV.lift(h, k); __step(25); J.worldMove = [ux, uy]; for (let q = 0; q < 120 && !swimming(); q++) __step(1);
        out.keg = { up, swimming: swimming(), down: !k.heldBy && k.solid && !k.hidden, dry: m.walkable(Math.floor(k.x / T), Math.floor(k.y / T)), lit: k.fuse >= 0, from: Math.round(Math.hypot(k.x - h.x, k.y - h.y)) }; L0.things.splice(L0.things.indexOf(k), 1); }
      // a ghost's frame of him, and a body posed from it
      refloat(); J.worldMove = [ux, uy]; __step(12); { const f = JSON.parse(JSON.stringify(__ed.hub.frame({ bytes: 16000, n: 1, t: 0 }) || {})); out.ghost = { g: f.g, keys: ['swim', 'afloat', 'stroke', 'room'].filter(k => k in f) }; }
      // the autopilot, put in the middle: out by itself within 3 s
      bank(); h.x = (C.near[0] + C.far[0]) / 2; h.y = (C.near[1] + C.far[1]) / 2; h.bot.manual = false; let t = 0; __step(2); const began = swimming(); for (; t < 240 && (swimming() || deep()); t++) __step(1); out.bot = { began, t: +(t / 60).toFixed(2) };
      // water dug while the level is played is open to him at once, and closed again
      h.bot.manual = true; bank(); const cx = Math.floor(C.near[0] / T), cy = Math.floor(C.near[1] / T), was = m.floorTags[cy * m.w + cx]; m.setFloor(cx, cy, 'deep', true); __step(2); const dug = swimming(); m.setFloor(cx, cy, was, false); __step(2); out.dug = { dug, filled: !swimming() };
      // slain afloat: down in the water
      refloat(); DEV.god = false; h.inv = 0; __ed.dealDamage(h, { amount: 1e9, var: 0, crit: false, el: 'phys', kb: 0, src: { x: h.x - 10, y: h.y, team: 'foe' } }); __step(40); { const J1 = h.rig.J, s = h.rigState || {}; out.slain = { dead: h.dead, swim: !!s.swim, hips: +h.rig.worldOffset(J1.hipC)[2].toFixed(1), head: +h.rig.worldOffset(J1.head)[2].toFixed(1), fin: Object.keys(J1).every(k => !J1[k] || J1[k].every(Number.isFinite)) }; }
      return out;
    });
    const Q = await open('depth-14', { query: '&character=' + c + '&moves=off' });
    const off = await Q.page.evaluate(() => {
      const { ED, MOV } = __ed, h = ED.hero, m = ED.L.map; __step(120); ED.foes.splice(0); __ed.DEV.god = true;
      MOV.off = false; const C = MOV.canals()[0]; MOV.off = true; const l = Math.hypot(C.far[0] - C.near[0], C.far[1] - C.near[1]), ux = (C.far[0] - C.near[0]) / l, uy = (C.far[1] - C.near[1]) / l;
      h.x = C.near[0]; h.y = C.near[1]; h.vx = h.vy = 0; __ed.bot(true); h.bot.manual = true; h.bot.input.worldMove = [ux, uy]; let over = 0; __step(90, () => { if (m.floorAt(h.x, h.y) === 'deep') over++; });
      return { over, act: h.act && h.act.name, stage: MOV.stage('swim'), applied: MOV.applied };
    });
    if (r.error) { check(`${c}: swims`, false, r.error); await P.close(); await Q.close(); continue; }
    const K = r.cross;
    check(`${c}: walked off the bank he swims (afloat, no footsteps, no shadow, no knockdown), ${K.n} steps over ${K.cells} cells, and walks out on the far bank`, K.entered >= 0 && K.n > 20 && K.rig && K.rig.swim && K.rig.afloat && K.rig.stroke > 0 && Array.isArray(K.rig.room) && K.flags.noDown && K.flags.noShadow && K.flags.quiet && K.flags.cancel === false && K.out && K.far > K.cells * 16, JSON.stringify(K));
    check(`${c}: at most TUNE.swimSpeed of his run (${K.v.toFixed(1)} against ${r.run.toFixed(1)})`, K.v > 10 && r.run > 40 && K.v <= r.run * .5 + .5, JSON.stringify([K.v, r.run]));
    check(`${c}: skills and rolls pressed afloat are refused (no skill, no ember, no roll; ${r.refused.told} notice for five presses in ${r.refused.secs} s), and nothing goes off once he is out`, r.refused.swimming && r.refused.told === 1 && r.refused.secs < 1 && r.refused.skills === 0 && r.refused.ember >= 0 && r.refused.dodges === 0 && !r.refused.queued && !(r.refused.dodgeT > 0) && r.after.out && r.after.skills === 0 && r.after.dodges === 0, JSON.stringify([r.refused, r.after]));
    check(`${c}: the flask works afloat`, r.drink.drank && r.drink.swimming, JSON.stringify(r.drink));
    check(`${c}: a crushing blow is a flinch: he swims on`, r.blow.hurt && r.blow.swimming && r.blow.z === 0, JSON.stringify(r.blow));
    check(`${c}: the water puts his burning out, and a foe's storm hit on him arcs to an ally in it (${r.storm.ally})`, r.burn && r.storm.floor === 'deep' && r.storm.ally >= 1, JSON.stringify([r.burn, r.storm]));
    check(`${c}: rolled off the bank he swims once the roll is over, not before, or has rolled across (${r.roll.map(q => q.back + ' back: ' + q.wet + ' steps swum').join(', ')})`, r.roll.every(q => q.airborne > 8 && q.during === 0 && q.stood <= 1) && r.roll.some(q => q.wet > 5), JSON.stringify(r.roll));
    check(`${c}: while he swims the foes' paths lead to the bank he left: every cell that had a way to him ashore has one (${r.flow.afloat} of ${r.flow.ashore}), and ${r.flow.reach} of ${r.flow.foes} foes`, r.flow.target && r.flow.ashore > 100 && r.flow.afloat === r.flow.ashore && r.flow.reach > r.flow.foes * .9, JSON.stringify(r.flow));
    check(`${c}: a keg in his hands is set down on the open floor he left, unlit (${r.keg.from} from him)`, r.keg.up && r.keg.swimming && r.keg.down && r.keg.dry && !r.keg.lit && r.keg.from < 20, JSON.stringify(r.keg));
    check(`${c}: a ghost's frame carries the swim (g ${JSON.stringify(r.ghost.g)}), its keys in no other field`, Array.isArray(r.ghost.g) && r.ghost.g[0] === 1 && r.ghost.g[1] >= 0 && r.ghost.g[1] <= 1 && !r.ghost.keys.length, JSON.stringify(r.ghost));
    check(`${c}: the autopilot put in the middle is out within 3 s (${r.bot.t} s)`, r.bot.began && r.bot.t <= 3, JSON.stringify(r.bot));
    check(`${c}: water dug while the level is played is open to him at once, and filled in he stands again`, r.dug.dug && r.dug.filled, JSON.stringify(r.dug));
    check(`${c}: slain afloat he lies in the water (hips at ${r.slain.hips}, head at ${r.slain.head})`, r.slain.dead && r.slain.swim && r.slain.fin && r.slain.hips < 6 && r.slain.head < 14, JSON.stringify(r.slain));
    check(`${c}: with the moves off the bank holds him, as before`, off.over === 0 && !off.act && off.stage === false && !off.applied, JSON.stringify(off));
    clean(P.log, c + ' swimming'); clean(Q.log, c + ' at the bank with the moves off'); await P.close(); await Q.close();
    if (VERBOSE) console.log('   (' + c + ': ' + JSON.stringify(r) + ')');
  }
}

if (!only || only === 'inert') await inert();
if (!only || only === 'casts') await casts();
if (!only || only === 'lively') await lively();
if (!only || only === 'knock') await knock();
if (!only || only === 'carry') await carry();
if (!only || only === 'swim') await swim();
await browser.close();
console.log(failed ? `ed-moves: ${failed} FAILED` : 'ed-moves: all passed');
process.exit(failed ? 1 : 0);
