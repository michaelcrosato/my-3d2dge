// Emberdeep's scenes and the attract mode's clips (src/emberdeep/91-attract.js, 91-reel.js; git show c90d6af:docs/HANDOFF-52IN1.md, Part E),
// in a stand-in page (tools/page.mjs: no browser, the built examples/emberdeep.html; node tools/build.mjs first). Each page
// opens with Math.random seeded, and steps the game itself (game.advance(1 / 120) with the page's clock(1000 / 120), so
// slow motion and the clips' wall cap run as in a browser):
//   1. the specs: ids of lower case letters, digits and single hyphens, at most 24; at 'level', 'town' or 'proving'; a
//      level's depth 1 to PLANNED; a clip's secs 15 to 32; window.attract.clips is the registry's clips in order, frozen
//   2. the same set-up whatever came before: each clip's start (its fingerprint: the place, its foes, things and drops,
//      the hero, the view and the zoom) from (a) the title, (b) #depth-7 after 6 s of the autopilot's play, (c) the title
//      after two defeats by the Cinder King, the monsters' life at x3, a knob and an override changed, a test mix on and
//      the bag open, (d) 7 s into another clip: all four equal; and each with no errors, the hero on ground the
//      autopilot walks, a boss clip's boss awake within a step, a fight with a foe within 300 after a second
//   3. each clip to its end, under ?noui: the hero on the ground at its first step (no drop-in: the camera would open on
//      the dark above it); time, stairs or boss with 15 <= its clock <= secs; the hero moved 200 units (the Lantern
//      Quarter 400, to its walk's last point, three townsfolk passed within 140); a fight took 3 kills, or 30% of a
//      boss's life by his blows, cast 3 skills or more, and a boss clip saw its boss fall; the Proving Grounds cast each
//      of its hero's skills twice, the Powder Vaults lit two kegs or more with an Ember Bolt and threw one into a pack
//      (Part G: a keg lifted and thrown, 24-moves.js), the Drowned Aqueduct's storm ran through the water and he swam its
//      canal, a second and a half at least, and out, the Sundered Bridges' hero swung a rope and hung at a lip, the Leaping
//      Spires' was thrown by a pad, rolled out of the landing and rode a zip line; the staged hands do their moves (and the bosses come down under a rider); never dead; no go held
//      (the net), no error, and no word drawn in an overlay from its first second on
//   4. the borrow puts everything back: on the title, the hero's save, DEV, DIFF, TUNE, every overridden field, the boss
//      scars, OPT, the view, the yaw, the zoom, the hidden HUD, the portal home and every storage key, the same after
//      10 s idle started the loop and a key ended it as before it, and ED.hero the same object
//   5. the moments (Part F; 52in1's round of moments, ?moment=ID&seed=S&limit=SECONDS, a round played offline): each a
//      scene at a level, its verb the protocol's, 3 to 15 s (the original eleven keep their times), its win one the runner knows (waystone, boss, survive,
//      blasts:N, tosses:N, bowled:N and topple); the head's hub:moment tags
//      read as 52in1 reads them (vendor/hub/round.js parseMoments) are the specs one for one and in order (id, verb,
//      seconds), each GOAL its line moment.<id>.goal word for word in English, at least 5, and hub:multiplayer names
//      moments 1-4; at seeds 1, 2 and 3 its layout (the depth, its foes and things) the same, the hero on one of its
//      vetted stands; seed 1 opened after another number of draws on Math.random the same set-up whole (every copy the
//      same, whatever it drew while it waited: the round's seed reaches it only through HUB.rng); a moment to reach
//      with its waystone on the map from the start (the HUD's arrow), no foe within 190 of its stands (91-reel.js
//      REEL_QUIET: a foe sees a hero standing still at 150, and strolls 34 from its post) and its stands at least 96
//      apart at the farthest; the autopilot
//      (&hubtest=bot) clears it at seed 1 (a moment to survive: stands at the end) within its seconds, and a hero left
//      alone fails each moment but those to survive; each run sends one result, won true or false, and no error
//   --measure [--seeds 12] [--moments a,b]: each moment at each seed, the autopilot's run and a hero left alone, its table
//      for TUNING.md, "Moments": how many the autopilot cleared and in what time (the median, the slowest), its lowest
//      life (the median), how many the idle hero failed (to survive: fell). The bars (Part F): the autopilot clears a
//      moment to reach, defeat or destroy within 75% of its seconds in two seeds of three or more, a hero left alone
//      fails every one; it survives a moment to survive in two of three or more, and a hero left alone falls in at least
//      half; a moment to defeat or survive costs it life (its lowest, the median, under 90%: LOW_BAR)
// Each clip and moment runs in a process of its own (--jobs at a time: the machine's cores, 6 at most): a few minutes.
//   node tools/ed-reel-test.mjs [--only <id>] [--clips | --moments] [--jobs n] [--file examples/emberdeep.html]
//   node tools/ed-reel-test.mjs --measure [--seeds 12] [--moments-only a,b] [--jobs n]   (exit code 1 on a failure)
import { spawn } from 'node:child_process';
import { availableParallelism } from 'node:os';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { open } from './page.mjs';
import { planned } from './ed-page.mjs';
import { depthWitness } from './show-depths.mjs';
import { parseMoments, resultProblems, MOMENTS as LENGTHS, VERBS } from '../vendor/hub/round.js';

const self = fileURLToPath(import.meta.url), root = join(dirname(self), '..');
const args = process.argv.slice(2), opt = n => { const i = args.indexOf('--' + n); return i >= 0 ? args[i + 1] : null; };
const FILE = resolve(root, opt('file') || 'examples/emberdeep.html');
const STEP = 1 / 120;
// 52in1 deals the old tags one to a round as short challenges, still with their own clocks. A new moment fits in 15 s.
const ORIGINAL = { 'powder-vaults': 30, 'sundered-bridges': 30, 'molten-throne': 60, 'brood-warrens': 30, 'rime-deep': 25, 'webbed-lair': 60, 'howling-galleries': 30, 'shuddering-descent': 30, 'keg-toss': 25, 'drowned-aqueduct': 40, 'spire-lines': 35 };
/** a page of Emberdeep with Math.random seeded (mulberry32, as tools/filmstrip.mjs seeds it), booted */
async function page(o = {}) {
  const seed = o.seed || 1;   // (Math.random's: the page's own draws, before and after)
  const p = open(FILE, { hash: o.hash || '', search: o.search || '', before: w => vm.runInContext(`{ let s = ${seed} >>> 0; Math.random = () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }`, w) });
  const W = p.window, X = W.__ed;
  if (!X) throw new Error('no window.__ed: ' + p.errors.slice(0, 3).join(' | '));
  for (let i = 0; i < 200 && !(X.game.sceneName && X.ED.mode); i++) { p.tick(); await null; }
  await settle();
  return Object.assign(p, { W, X, game: X.game, n: 0,
    async step(k = 1, draw = 8) { for (let i = 0; i < k; i++) { X.game.advance(STEP, draw && ++p.n % draw === 0 ? { draw: true } : undefined); p.clock(1000 * STEP); if (i % 30 === 29) await null; } await settle(); },
    errs: () => [...p.errors, ...X.game.errors.map(e => e.where + ': ' + e.message)] });
}
const settle = () => new Promise(r => setImmediate(r));
/** play(id) and step until its run has entered: the clip's state */
async function start(P, id) {
  let res = null; P.W.attract.play(id).then(v => { res = v; }, e => { res = { thrown: String(e && e.message || e) }; });
  await settle(); await P.step(1);
  const c = P.X.ED.staged; if (!c || c.id !== id) throw new Error(id + ': not entered (' + JSON.stringify(res) + ')');
  return { c, done: () => res };
}

// ---------- one moment, in this process (item 5 and --measure): a line of JSON ----------
/** a moment's page (?moment=ID&seed=S&limit=its seconds, &hubtest=bot for the autopilot), Math.random seeded rseed, set
 *  up: { P, X, c (the run), S (its spec), results (HUB.result's calls: [won, sent]) } */
async function momentPage(id, seed, o = {}) {
  const secs = o.secs, P = await page({ seed: o.rseed || seed, search: `?moment=${id}&seed=${seed}&limit=${secs}${o.bot ? '&hubtest=bot' : ''}` }), X = P.X, results = [];
  const r0 = X.HUB.result.bind(X.HUB); X.HUB.result = r => { const ok = r0(r); results.push([r && r.won, ok]); return ok; };
  for (let i = 0; i < 600 && !(X.ED.staged && X.ED.staged.fp); i++) await P.step(1, 0);
  const c = X.ED.staged; if (!c || c.id !== id || !c.moment) throw new Error(id + ': the moment did not start (' + X.game.sceneName + ', ' + P.errs().slice(0, 2).join(' | ') + ')');
  return { P, X, c, S: X.REG.scene[id], results };
}
/** the layout of a moment's depth as it stands set up: the cells, its foes and its things, not the hero */
const fnv = s => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16); };
const layoutOf = X => X.hub.fingerprint(false) + ':' + fnv(JSON.stringify((X.ED.L.things || []).filter(t => !t.dead).map(t => [t.kind, t.x | 0, t.y | 0].join(',')).sort()));
/** A fall after making some headway: what was done still counts after a monster heals or the hero retreats. */
async function partial({ P, X, c }, bad) {
  const want = { 'over-the-brink': [2, 3], 'break-the-crown': [2, 4], 'molten-throne': [50, 100], 'sundered-bridges': [50, 100], 'powder-vaults': [4, 6], 'keg-toss': [2, 6], 'brood-warrens': [1, 30] };
  if (!Object.hasOwn(want, c.id)) return;
  for (let i = 0; i < 800 && !(X.HUB.now >= .2); i++) await P.step(1, 0);
  const h = X.ED.hero, exit = X.ED.L.exit, [score, target] = want[c.id];
  if (c.id === 'molten-throne') { c.boss.hp = .5 * c.boss.maxHp; await P.step(2, 0); c.boss.hp = .9 * c.boss.maxHp; }
  if (c.id === 'sundered-bridges') { h.x = (exit.x + c.stand.x) / 2; h.y = (exit.y + c.stand.y) / 2; await P.step(2, 0); h.x = c.stand.x; h.y = c.stand.y; }
  if (c.id === 'powder-vaults') c.blasts = score;
  if (c.id === 'keg-toss') X.MOV.tossKills = score;
  if (c.id === 'over-the-brink') c.bowled = score;
  if (c.id === 'break-the-crown') c.climb = score;
  if (c.id === 'brood-warrens') await P.step(175, 0);
  h.hp = 0; h.alive = false; h.dead = true; await P.step(4, 0);
  const r = X.HUB.outcome; if (!r || r.won !== false || r.score !== score || r.target !== target || resultProblems(r).length) bad(`a fall with ${score} of ${target}: ${JSON.stringify(r)}`);
}
/** Follow the real bodies. A name in a plan, a high score or a falling boss alone won't show these actions. */
function fightWitness(X, c) {
  const h = X.ED.hero, throws = new Map(), met = new Set(), places = new Set();
  let mounted = false, toppled = false, over = 0, landing = null;
  const on = (name, f) => X.BUS.on(name, e => { if (X.ED.staged === c) f(e); }, 'level');
  on('hurled', e => {
    if (e.m && e.by === h && h.act?.name === 'THR_carry') {
      throws.set(e.m, new Set()); landing = { m: e.m, flight: e.m.act };
    }
  });
  // The shock of the landing is part of the throw too. The moving body's own hit never counts.
  on('hit', e => {
    if (landing?.flight?.down && landing.m !== e.tgt && e.src === h && e.tgt?.team === 'foe' &&
      e.hit.tags?.includes('body') && e.hit.tags.includes('aoe')) met.add(e.tgt);
  });
  on('crashed', e => {
    if (e.into !== 'foe' && landing?.m === e.m) landing = null;
    if (e.into !== 'foe' || !throws.has(e.m) || e.who?.team !== 'foe') return;
    throws.get(e.m).add(e.who); met.add(e.who);
  });
  on('kill', e => { if (throws.has(e.tgt) && e.hit?.tags?.includes('fall')) over = Math.max(over, throws.get(e.tgt).size); });
  on('execute', e => { if (e.h === h && e.kind === 'finish') places.add(e.how); });
  on('mounted', e => { if (e.h === h && e.on && e.on === c.boss) mounted = true; });
  on('toppled', e => { if (mounted && e.by === h && e.m === c.boss) toppled = true; });
  return () => ({ over, met: met.size, places: [...places], mounted, toppled });
}
if (opt('moment')) {
  const id = opt('moment'), seed = +opt('seed') || 1, how = opt('how') || 'setup', out = { id, seed, how, problems: [] }, bad = s => out.problems.push(s), t0 = Date.now();
  try {
    const secs = +opt('secs') || 30;
    if (how === 'setup') {   // seeds 1, 2, 3 and seed 1 again after other draws: the layout, the stand, the whole set-up
      const runs = [];
      for (const [sd, rs] of [[1, 1], [2, 2], [3, 3], [1, 9]]) {
        const M = await momentPage(id, sd, { secs, rseed: rs }), h = M.X.ED.hero, st = M.c.stands || [];   // (the vetted stands as the set-up found them)
        const on = st.findIndex(q => Math.abs(q.x - h.x) < .5 && Math.abs(q.y - h.y) < .5);
        runs.push({ seed: sd, rseed: rs, layout: layoutOf(M.X), fp: M.c.fp, stand: on, stands: st.length, at: [h.x | 0, h.y | 0], phase: M.X.HUB.phase });
        if (on < 0) bad(`seed ${sd}: the hero at (${h.x | 0}, ${h.y | 0}) is on none of its ${st.length} vetted stands`);
        if (!M.X.botWalkable(M.X.ED.L, h.x, h.y)) bad(`seed ${sd}: he stands where the autopilot would not walk`);
        if (M.P.errs().length) bad(`seed ${sd}: errors: ` + M.P.errs().slice(0, 3).join(' | '));
        if (sd === 1 && rs === 1 && M.S.moment.win === 'waystone') {   // a moment to reach: the way shown, none in sight at GO, its stands apart
          const L0 = M.X.ED.L, e = L0.exit, seen = !!(e && L0.seen[Math.floor(e.y / 16) * L0.w + Math.floor(e.x / 16)]), near = M.X.ED.foes.filter(m => m.alive && !m.boss && st.some(q => Math.hypot(m.x - q.x, m.y - q.y) < 190)).length;
          let far = 0; for (const a of st) for (const b of st) far = Math.max(far, Math.hypot(a.x - b.x, a.y - b.y));
          out.reach = { seen, near, far: Math.round(far) };
          if (!seen) bad('its waystone is not on the map at the start (the HUD\'s arrow waits for its cell to be seen)');
          if (near) bad(near + ' foe(s) within 190 of its stands at the start (a foe sees a hero standing still at 150, and strolls 34 from its post)');
          if (far < 96) bad(`its stands lie within ${Math.round(far)} units of each other (the round's seed hardly moves him)`);
        }
        if (sd === 1 && rs === 1) await partial(M, bad);
      }
      out.runs = runs;
      if (new Set(runs.map(r => r.layout)).size !== 1) bad('its layout differs with the round\'s seed: ' + runs.map(r => r.layout).join(' '));
      if (runs[0].fp !== runs[3].fp) bad(`seed 1 set up differently after other draws on Math.random: ${runs[0].fp} against ${runs[3].fp}`);
      if (runs.some(r => r.stands < 2)) bad('fewer than two vetted stands: ' + runs.map(r => r.stands).join(' '));
    } else {   // a run: the autopilot's (bot) or a hero left alone (idle); --full plays on to the round's end (one result)
      const M = await momentPage(id, seed, { secs, rseed: seed, bot: how === 'bot' }), X = M.X, h = X.ED.hero, R0 = X.ED.round, full = args.includes('--full');
      const fight = fightWitness(X, M.c);
      let moved = 0, lx = h.x, ly = h.y, n = 0, low = 1, swum = 0, rides = 0, riding = false;   // (low: his lowest life while the moment plays; swum: seconds afloat; rides: zip lines ridden)
      const trace = args.includes('--trace'), L0 = X.ED.L; let sec = -1;   // (--trace: a line a second on stderr, to look at a run)
      while (n++ < (secs + 12) * 120 && X.HUB.phase !== 'over' && (full || !R0.done)) {
        await M.P.step(1, full ? 30 : 0);
        if (X.HUB.playing && !R0.done) { moved += Math.hypot(h.x - lx, h.y - ly); lx = h.x; ly = h.y; low = Math.min(low, h.dead ? 0 : h.hp / h.maxHp); if (h.act && h.act.name === 'MOV_swim') swum += STEP; const on = !!(h.act && h.act.name === 'MOV_cable'); if (on && !riding) rides++; riding = on; }
        if (trace && X.HUB.now >= 0 && Math.floor(X.HUB.now) !== sec) { sec = Math.floor(X.HUB.now); const B = h.bot; process.stderr.write(`${sec} at ${h.x | 0},${h.y | 0} life ${Math.round(h.hp / h.maxHp * 100)}% ${h.act ? h.act.name : '-'} exit ${L0.exit ? Math.round(Math.hypot(L0.exit.x - h.x, L0.exit.y - h.y)) : '-'} foes<60 ${X.ED.foes.filter(m => m.alive && Math.hypot(m.x - h.x, m.y - h.y) < 60).length} floor ${L0.map.floorAt(h.x, h.y)}${B && B.tgt ? ' tgt ' + B.tgt.kind : ''}${M.c.boss ? ' boss ' + Math.round(M.c.boss.hp / M.c.boss.maxHp * 100) + '%' : ''} blasts ${M.c.blasts}\n`); }
      }
      const o = X.HUB.outcome;
      Object.assign(out, { won: o ? o.won : null, at: o ? +(o.time / 1000).toFixed(2) : null, dead: !!h.dead, hp: Math.round(h.hp / h.maxHp * 100), low: Math.round(Math.max(0, low) * 100), moved: Math.round(moved), blasts: M.c.blasts, tosses: X.MOV ? X.MOV.tossKills : 0, throws: M.c.throws || 0, swum: +swum.toFixed(1), rides, results: M.results, phase: X.HUB.phase, boss: M.c.boss ? Math.round(M.c.boss.hp / M.c.boss.maxHp * 100) : null });
      if (id === 'over-the-brink' && o?.won && (fight().met < 3 || o.score !== 3 || o.target !== 3)) bad('winning throw: ' + JSON.stringify([fight(), o]));
      if (id === 'break-the-crown' && o?.won && (!fight().toppled || o.score !== 4 || o.target !== 4)) bad('winning climb: ' + JSON.stringify([fight(), o]));
      if (id === 'drowned-aqueduct' && o && o.won && !(swum > 2.2)) bad('won with ' + swum.toFixed(1) + ' s afloat: its canals are crossed some other way');   // (three of them, three cells wide)
      if (id === 'spire-lines' && o && o.won && rides < 2) bad('won with ' + rides + ' line(s) ridden: there is another way across');
      if (!o || typeof o.won !== 'boolean') bad('no result with won: ' + JSON.stringify(o));
      if (o) for (const p of resultProblems(o)) bad('challenge result: ' + p);
      if (full && M.results.filter(r => r[1]).length !== 1) bad('results sent: ' + JSON.stringify(M.results));
      if (o && !(o.time >= 0 && o.time <= secs * 1000 + 50)) bad('its time ' + o.time + ' ms is not within its ' + secs + ' s');
      if (M.P.errs().length) bad('errors: ' + M.P.errs().slice(0, 3).join(' | '));
    }
  } catch (e) { bad('threw: ' + (e && e.stack || e)); }
  out.seconds = Math.round((Date.now() - t0) / 1000);
  process.stdout.write(JSON.stringify(out) + '\n', () => process.exit(0));
}
/** a child process of this file: its last line of JSON */
const child = (argv, id) => new Promise(done => {
  const ch = spawn(process.execPath, [self, ...argv, ...(opt('file') ? ['--file', opt('file')] : [])], { cwd: root }); let s = '', e = '';
  ch.stdout.on('data', d => s += d); ch.stderr.on('data', d => e += d);
  ch.on('close', () => { try { done(JSON.parse(s.trim().split('\n').pop())); } catch (x) { done({ id, problems: ['no result: ' + (e || s).slice(0, 300)] }); } });
});
/** jobs at a time from a queue of [argv, id, then(result)] */
async function pool(queue, jobs) { await Promise.all(Array.from({ length: Math.min(jobs, queue.length) }, async () => { while (queue.length) { const [argv, id, then] = queue.shift(); then(await child(argv, id)); } })); }
/** the head's hub: tags as 52in1 reads them (from the built file: tools/page.mjs has no head) */
function headTags() {
  const html = readFileSync(FILE, 'utf8'), head = html.slice(0, html.search(/<\/head>/i)), metas = [];
  for (const m of head.matchAll(/<meta\b([^>]*)>/gi)) { const a = {}; for (const x of m[1].matchAll(/([\w:-]+)="([^"]*)"/g)) a[x[1]] = x[2]; if (a.name) metas.push([a.name, a.content || '']); }
  return { multiplayer: (metas.find(([n]) => n === 'hub:multiplayer') || [])[1] || '', moments: metas.filter(([n]) => n === 'hub:moment').map(([, c]) => c) };
}
const median = a => { const s = a.slice().sort((x, y) => x - y); return s.length ? (s[(s.length - 1) >> 1] + s[s.length >> 1]) / 2 : NaN; };
/** a fight a moment holds (to defeat or survive) is one only if it costs the autopilot life: its lowest life, the median
 *  of the seeds, under this many per cent, a tenth of it gone in half the seeds or more (a boss that never threatens is
 *  a damage race against a sponge: the Brood Mother's hero at 22 left it at 95%) */
const LOW_BAR = 90;
if (args.includes('--measure')) {
  const t0 = Date.now(), P = await page(), REG = P.X.REG, ids = Object.keys(REG.scene).filter(id => REG.scene[id].moment), only = opt('moments-only'), list = only ? only.split(',') : ids;
  const seeds = Array.from({ length: +opt('seeds') || 12 }, (_, i) => i + 1), jobs = Math.max(1, +opt('jobs') || Math.min(12, availableParallelism())), res = {};
  console.log(`--measure: ${list.length} moments, seeds ${seeds[0]} to ${seeds.at(-1)}, the autopilot and a hero left alone, ${jobs} at a time`);
  const queue = [];
  for (const id of list) { res[id] = { bot: [], idle: [] }; for (const sd of seeds) for (const how of ['bot', 'idle']) queue.push([['--moment', id, '--seed', String(sd), '--how', how, '--secs', String(REG.scene[id].moment.secs)], id, r => res[id][how].push(r)]); }
  await pool(queue, jobs);
  let fails = 0;
  console.log('\n| Moment | Verb, s | Hero | Autopilot clears | Its time (median, slowest) | Its lowest life (median) | Left alone | Problems |\n|---|---|---|---|---|---|---|---|');
  for (const id of list) {
    const M = REG.scene[id].moment, H = M.hero || REG.scene[id].hero, B = res[id].bot.sort((a, b) => a.seed - b.seed), I = res[id].idle.sort((a, b) => a.seed - b.seed), n = seeds.length, survive = M.verb === 'survive';
    const won = B.filter(r => r.won), t = won.map(r => r.at), idleWon = I.filter(r => r.won).length, idleDead = I.filter(r => r.dead).length, low = median(B.map(r => r.low));
    const probs = [...B, ...I].filter(r => r.problems.length).map(r => `${r.how} ${r.seed}: ${r.problems.join('; ')}`);
    const fight = survive || M.verb === 'defeat', ok = (survive ? won.length >= n * 2 / 3 && idleDead >= n / 2 : t.filter(x => x <= M.secs * .75).length >= n * 2 / 3 && idleWon === 0) && !(fight && !(low < LOW_BAR));
    if (!ok || probs.length) fails++;
    console.log(`| \`${id}\` | ${M.verb}, ${M.secs} | ${H.character === 'wanderer' ? 'Wanderer' : H.character} ${H.level}${H.ilvl ? ', ilvl ' + H.ilvl : ''}${H.rarity ? ', rarity ' + H.rarity.join('-') : ''}${H.potions ? ', ' + H.potions + ' potions' : ''} | ${won.length} of ${n}${survive ? ' survive' : ', ' + t.filter(x => x <= M.secs * .75).length + ' within ' + +(M.secs * .75).toFixed(1) + ' s'} | ${t.length ? median(t).toFixed(1) + ' s, ' + Math.max(...t).toFixed(1) + ' s' : '-'} | ${low}% | ${survive ? idleDead + ' of ' + n + ' fall' : (n - idleWon) + ' of ' + n + ' fail'} | ${ok ? '' : 'MISSES ITS BAR; '}${probs.slice(0, 2).join(' / ')} |`);
    console.log('    autopilot: ' + B.map(r => `${r.seed}:${r.won ? '✓' + r.at : '✗' + (r.dead ? ' fell ' + r.at : ' ' + r.at)}${r.boss !== null ? ' (boss ' + r.boss + '%)' : ''}${r.blasts ? ' b' + r.blasts : ''}${r.tosses ? ' t' + r.tosses + '/' + r.throws : ''}${r.swum ? ' s' + r.swum : ''}${r.rides ? ' r' + r.rides : ''} ↓${r.low}%`).join(' '));
    console.log('    left alone: ' + I.map(r => `${r.seed}:${r.won ? '✓' : '✗'}${r.dead ? ' fell ' + r.at : ' ↓' + r.low + '%'}${r.blasts ? ' b' + r.blasts : ''}${r.tosses ? ' t' + r.tosses : ''}`).join(' '));
  }
  console.log(`\n--measure: ${fails ? fails + ' moment(s) miss their bar' : 'every moment meets its bar'} in ${Math.round((Date.now() - t0) / 1000)} s`);
  process.exit(fails ? 1 : 0);
}

// ---------- one clip, in this process (items 2 and 3): a line of JSON ----------
if (opt('one')) {
  const id = opt('one'), out = { id, problems: [] }, bad = s => out.problems.push(s), t0 = Date.now();
  try {
    // (a) from the title, then to its end (item 3), under ?noui: no word drawn over the picture from its first second on
    const A = await page({ search: '?noui=1' }); const S = A.X.REG.scene[id], clip = S.clip;
    const words = { on: 0, n: 0, from: 1e9 }; { const r = A.game.r, F = A.W.My3D2dge.font, ov = r.overlay.bind(r), t0 = F.text, t1 = F.title;
      r.overlay = fn => ov((...q) => { words.on++; try { return fn(...q); } finally { words.on--; } });
      F.text = (...q) => { if (words.on && A.X.ED.staged && A.X.ED.staged.t >= words.from) words.n++; return t0.apply(F, q); }; F.title = (...q) => { if (words.on && A.X.ED.staged && A.X.ED.staged.t >= words.from) words.n++; return t1.apply(F, q); }; }
    const a = await start(A, id), fpA = a.c.fp, h = A.X.ED.hero; words.from = 1;
    const fight = fightWitness(A.X, a.c), depths = depthWitness(A.X, a.c);
    if (!A.X.botWalkable(A.X.ED.L, h.x, h.y)) bad('the hero stands where the autopilot would not walk (' + (h.x | 0) + ', ' + (h.y | 0) + ')');
    if (h.z || (h.act && h.act.name === 'dropin')) bad('the hero is not on the ground at its first step (z ' + (+h.z).toFixed(1) + ', ' + (h.act && h.act.name) + ')');
    const casts = {}, lit = new Set(); let kegs = 0, thrown = 0, swum = 0, arcs = 0;
    A.X.BUS.on('skill', e => { if (e.h === h && A.X.ED.staged === a.c) casts[e.id] = (casts[e.id] || 0) + 1; });
    A.X.BUS.on('thingHit', e => { const k = e.thing; if (k && k.kind === 'keg' && !lit.has(k)) { lit.add(k); if (e.hit && e.hit.skill === 'ember' && e.hit.src === h) kegs++; } });   // (lit first by his bolt)
    if (A.X.MOV) A.X.MOV.flying.push = function (...f) { thrown += f.length; return Array.prototype.push.apply(this, f); };   // (a keg he threw: 24-moves.js MOV_fly)
    const acts = {}; A.X.BUS.on('step', e => { const k = h.act && h.act.name; if (A.X.ED.staged === a.c && /^(MOV_|MKB_)/.test(k || '')) acts[k] = (acts[k] || 0) + e.dt; });   // (the seconds each of his moves' actions held him, from the first step)
    await A.step(2);
    if (S.clip.pace && !(a.c.boss && !a.c.boss.dormant)) bad('its boss is not awake within a step');
    await A.step(118);
    if (clip.plan === 'fight' && !A.X.ED.foes.some(m => m.alive && Math.hypot(m.x - h.x, m.y - h.y) < 300)) bad('a fight with no foe within 300 after a second');
    let kills = 0, bossHit = 0, down = false, dead = false, moved = 0, lx = h.x, ly = h.y; const folk = new Set();
    const B0 = a.c.boss;
    A.X.BUS.on('kill', e => { if (A.X.ED.staged === a.c && e.tgt && e.tgt.team === 'foe') kills++; });
    A.X.BUS.on('hit', e => { if (A.X.ED.staged === a.c && (e.hit.tags || []).includes('MKB_arc')) arcs++; });   // (the flood's own: 47-mechanics-b.js MKB_conduct)
    A.X.BUS.on('hit', e => { if (B0 && e.tgt === B0 && e.src === h) bossHit += e.dmg || 0; });
    A.X.BUS.on('bossDown', e => { if (e.m === B0) down = true; });
    for (let i = 0; i < 45 * 120 && !a.done(); i++) {
      await A.step(1);
      if (A.X.ED.staged === a.c) { if (h.dead) dead = true; if (h.act && h.act.name === 'MOV_swim') swum += STEP; moved += Math.hypot(h.x - lx, h.y - ly); lx = h.x; ly = h.y; for (const n of A.X.ED.L.npcs || []) if (Math.hypot(n.x - h.x, n.y - h.y) < 140) folk.add(n.id); }
    }
    const r = a.done(), t = a.c.t;
    out.words = words.n; if (words.n) bad(words.n + ' words drawn over the picture under ?noui');
    out.end = r; out.t = +t.toFixed(2); out.moved = Math.round(moved); out.kills = kills; out.boss = B0 ? { hit: +(bossHit / B0.maxHp).toFixed(2), down } : null; out.hops = a.c.hops || 0; out.casts = casts; out.kegs = kegs; out.thrown = thrown; out.swum = +swum.toFixed(2); out.acts = Object.fromEntries(Object.entries(acts).map(([k, n]) => [k, +n.toFixed(2)])); out.arcs = arcs; out.folk = folk.size;
    if (!r || !['time', 'stairs', 'boss'].includes(r.how)) bad('it ended ' + JSON.stringify(r) + ', not by time, the stairs or a boss');
    if (!(t >= 15 - 1e-6 && t <= clip.secs + .1)) bad('its clock ran ' + t.toFixed(2) + ' s, not 15 to ' + clip.secs);   // (.1: a hit-stop, .08 s at most, holds the scene while the clock runs on)
    if (moved < (id === 'lantern-quarter' ? 400 : 200)) bad('the hero moved ' + Math.round(moved) + ' units');
    if (clip.plan === 'path' && !((a.c.pi || 0) >= (a.c.path || []).length - 1)) bad('the walk did not reach its last point (' + (a.c.pi || 0) + ' of ' + (a.c.path || []).length + ')');
    if (id === 'lantern-quarter' && folk.size < 3) bad('only ' + folk.size + ' of the townsfolk came within 140');
    if (clip.plan === 'fight' && Object.keys(casts).length < 3) bad('a fight of ' + Object.keys(casts).length + ' skill(s): ' + JSON.stringify(casts));
    if (id === 'proving-grounds') for (const k of S.hero.skills) if (!(casts[k] >= 2)) bad(k + ' cast ' + (casts[k] || 0) + ' time(s), not twice');
    if (id === 'powder-vaults' && kegs < 2) bad(kegs + ' keg(s) lit by an Ember Bolt, not two');
    if (id === 'powder-vaults' && thrown < 1) bad('no keg thrown into a pack (Part G)');
    if (id === 'drowned-aqueduct' && !(swum >= 1.5 && a.c.swum)) bad('he swam ' + swum.toFixed(1) + ' s, not 1.5 and out (Part G)');
    if (id === 'sundered-bridges' && !(acts.MOV_rope > 1 && acts.MOV_hang > .8)) bad('on a rope ' + (acts.MOV_rope || 0) + ' s, at a lip ' + (acts.MOV_hang || 0) + ': not a swing and a hang (Part G)');
    if (id === 'leaping-spires' && !(acts.MKB_launch > 1 && acts.MOV_roll > .3 && acts.MOV_cable > 1)) bad('no launch, landing roll and zip line (Part G): ' + JSON.stringify(acts));
    if (id === 'drowned-aqueduct' && arcs < 10) bad(arcs + ' storm arcs through the water, not ten');
    if (clip.plan === 'fight' && kills < 3 && !(B0 && bossHit >= B0.maxHp * .3)) bad('a fight with ' + kills + ' kills' + (B0 ? ' and ' + Math.round(bossHit / B0.maxHp * 100) + '% of its boss by his blows' : ''));
    for (const problem of depths()) bad(problem);
    if (clip.plan === 'hands') {
      const f = out.fight = fight();
      if (out.hops) bad('the pilot hopped through the action');
      if (id === 'over-the-brink' && f.over < 2) bad('one body must hit the pack and go over the edge: ' + f.over + ' hit');
      if (id === 'three-judgments' && !['wall', 'heads', 'edge'].every(k => f.places.includes(k))) bad('missing place finishes: ' + f.places);
      if (id === 'break-the-crown' || id === 'wyrm-rider') {
        if (!f.mounted || !f.toppled || !down) bad('no climb, topple and boss fall: ' + JSON.stringify([f, down]));
        if (!B0 || bossHit < B0.maxHp * .3) bad('the rider did too little of the fighting');
      }
    }
    if (clip.pace && !down) bad('its boss never fell');
    if (dead) bad('the hero fell');
    if (A.X.SCN.held) bad(A.X.SCN.held + ' stray go(s) held');
    if (A.logs.some(l => l[0] === 'warn' && /scene:|while the scene/.test(l[1]))) bad('a scene warning: ' + A.logs.filter(l => /while the scene|clip .* fell/.test(l[1])).map(l => l[1]).join(' | '));
    if (A.errs().length) bad('errors (a): ' + A.errs().slice(0, 3).join(' | '));
    // (b) #depth-7 after 6 s of the autopilot's play
    const Bp = await page({ hash: '#depth-7', seed: 7 }); Bp.X.bot(true); await Bp.step(6 * 120);
    const fpB = (await start(Bp, id)).c.fp;
    if (Bp.errs().length) bad('errors (b): ' + Bp.errs().slice(0, 3).join(' | '));
    // (c) the title after two defeats by the Cinder King, the monsters' life x3, a knob, an override, a test mix, the bag open
    const C = await page({ seed: 3 }), X = C.X;
    X.BOSS_SCARS[5] = 2; X.DIFF.foeHp = 3; X.tuneSet('baseLife', 200); X.ovrSet('archetypes.husk.hp', 300); X.DEV.mechs = ['powder'];
    X.ED.hero = X.loadHeroOrNew(); X.UI.open('inventory'); await C.step(30);
    const fpC = (await start(C, id)).c.fp;
    if (C.errs().length) bad('errors (c): ' + C.errs().slice(0, 3).join(' | '));
    // (d) 7 s into another clip
    const D = await page({ seed: 4 }), clips = D.W.attract.clips, other = clips[(clips.indexOf(id) + 1) % clips.length];
    const d0 = await start(D, other); await D.step(7 * 120);
    const fpD = (await start(D, id)).c.fp;
    if (!d0.done() || d0.done().how !== 'replaced') bad('the clip before it ended ' + JSON.stringify(d0.done()) + ', not replaced');
    if (D.errs().length) bad('errors (d): ' + D.errs().slice(0, 3).join(' | '));
    out.fp = [fpA, fpB, fpC, fpD];
    if (new Set(out.fp).size !== 1) bad('its start differs with what came before: ' + out.fp.join(' '));
  } catch (e) { bad('threw: ' + (e && e.stack || e)); }
  out.seconds = Math.round((Date.now() - t0) / 1000);
  process.stdout.write(JSON.stringify(out) + '\n', () => process.exit(0));
} else {
  const t0 = Date.now(), fails = [], check = (ok, what, more) => { console.log((ok ? 'ok   ' : 'FAIL ') + what + (ok || !more ? '' : ': ' + more)); if (!ok) fails.push(what); };
  // ---------- 1. the specs ----------
  const P = await page(), X = P.X, REG = X.REG, ids = Object.keys(REG.scene), bad1 = [], last = planned(X);   // (PLANNED, read off the page)
  for (const id of ids) {
    const S = REG.scene[id];
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id) || id.length > 24) bad1.push(id + ': not an id of lower case letters, digits and single hyphens, 24 at most');
    if (!['level', 'town', 'proving'].includes(S.at)) bad1.push(id + ': at ' + S.at);
    if (S.at === 'level' && !(S.depth >= 1 && S.depth <= last)) bad1.push(id + ': depth ' + S.depth + ' is not a planned depth (1 to ' + last + ')');
    if (S.clip && !(S.clip.secs >= 15 && S.clip.secs <= 32)) bad1.push(id + ': a clip of ' + S.clip.secs + ' s');
    if (S.clip && !['fight', 'exit', 'path', 'hands'].includes(S.clip.plan)) bad1.push(id + ': plan ' + S.clip.plan);
    if (S.moment && S.at !== 'level') bad1.push(id + ': a moment not at a level');
    const M = S.moment;
    if (M && (!VERBS.includes(M.verb) || !(Number.isInteger(M.secs) && M.secs >= LENGTHS.shortest && (Object.hasOwn(ORIGINAL, id) ? M.secs === ORIGINAL[id] : M.secs <= LENGTHS.longest)) || !/^(waystone|boss|survive|blasts:\d+|tosses:\d+|bowled:\d+|topple)$/.test(M.win) || (M.verb === 'survive') !== (M.win === 'survive'))) bad1.push(id + ': a moment ' + JSON.stringify([M.verb, M.secs, M.win]));
  }
  const A = P.W.attract, order = ids.filter(id => REG.scene[id].clip);
  check(!bad1.length, 'the specs: ' + ids.length + ' scenes, ids, places, depths and lengths', bad1.join('; '));
  check(!!A && Array.isArray(A.clips) && Object.isFrozen(A.clips) && A.clips.join() === order.join() && typeof A.play === 'function' && A.clips.length >= 12, 'window.attract: { clips (frozen, the registry\'s order: ' + A.clips.length + '), play }', A && A.clips.join());
  let rej = null; await A.play('no-such-clip').catch(e => { rej = e.message; });
  check(/no clip "no-such-clip"/.test(rej || ''), 'play() of a name that is no clip rejects', rej);
  const CLIPS = !args.includes('--moments'), MOMENTS = !args.includes('--clips') && !opt('only');
  // ---------- 4. the borrow puts everything back ----------
  if (CLIPS) {
    const Q = await page({ seed: 5 }), Y = Q.X, ED = Y.ED;
    // the player's own: a tuned knob, an override, a harder difficulty, a switch, scars, his options, a turned view, the HUD hidden
    Y.tuneSet('baseLife', 150); Y.ovrSet('skills.blade.dmgMul', 1.5); Y.DIFF.foeDmg = 2; Y.DEV.cooldowns = true; Y.DEV.mechs = ['gale']; Y.BOSS_SCARS[10] = 1;
    Y.OPT.numbers = false; Y.OPT.shake = false; Y.chooseView('topdown'); Y.game.rotateView(45); Y.UI.hideHud = true;
    ED.hero = Y.loadHeroOrNew(); const hero = ED.hero;
    await Q.step(60);
    const digest = () => JSON.stringify({ save: Y.SAVE_KEYS.map(k => ED.hero && ED.hero[k]), dev: Y.DEV, diff: Y.DIFF, tune: Y.TUNE, ovr: Object.keys(Y.TUNE_OVR).map(k => { const s = Y.ovrSlot(k); return [k, s && s[0][s[1]]]; }),
      scars: Y.BOSS_SCARS, opt: Y.OPT, view: Y.game.baseView.id, yaw: Y.game.yaw, zoom: Y.game.zoom, hide: Y.UI.hideHud, saved: ED.savedLevel, store: [...Q.store.entries()].sort() });
    const before = digest(), mode0 = ED.mode;
    await Q.step(Math.round(10.5 * 120));
    const started = ED.staged && ED.staged.id, first = A.clips[0];
    await Q.step(5 * 120);
    const os = Y.ovrSlot('skills.blade.dmgMul'), mid = { tune: Y.TUNE.baseLife, ovr: os ? os[0][os[1]] : 'gone', god: Y.DEV.god, diff: Y.DIFF.foeDmg, view: Y.game.baseView.id, numbers: Y.OPT.numbers, scars: Y.BOSS_SCARS[10] };
    Q.key('keydown', 'KeyX'); for (let i = 0; i < 20 && ED.mode !== 'title'; i++) await Q.step(12); await Q.step(36);   // (its fade runs on the game's clock: a key pressed in a slow motion of the clip's is .9 s on its way, not .3)
    const after = digest();
    check(mode0 === 'title' && started === first, '10.5 s idle on the title starts the loop at its first clip', started);
    check(mid.tune === 70 && mid.ovr === undefined && mid.god === true && mid.diff === 1 && mid.view === 'iso' && mid.numbers === true && mid.scars === undefined, 'a staged run is pristine (the shipped tuning, no override, the default difficulty and look, invulnerable)', JSON.stringify(mid));
    check(ED.mode === 'title' && !ED.staged && after === before && ED.hero === hero, 'a key ends it: the title, and everything as it was (the hero\'s save, the switches, the tuning and overrides, the scars, the options, the view, the storage), ED.hero the same object',
      ED.mode + ' ' + (after === before ? '' : 'digest differs: ' + [...Object.keys(JSON.parse(before))].filter(k => JSON.stringify(JSON.parse(before)[k]) !== JSON.stringify(JSON.parse(after)[k])).join(', ')));
    check(!Q.errs().length, 'no errors in the round trip', Q.errs().slice(0, 3).join(' | '));
  }
  // ---------- 5. the moments: the head's tags, then each moment's set-up and two runs in processes of their own ----------
  const jobs = Math.max(1, +opt('jobs') || Math.min(6, availableParallelism()));
  if (MOMENTS) {
    const mids = ids.filter(id => REG.scene[id].moment), H = headTags(), read = parseMoments(H.moments);
    const same = read.moments.length === mids.length && read.moments.every((m, i) => m.id === mids[i] && m.verb === REG.scene[mids[i]].moment.verb && m.seconds === REG.scene[mids[i]].moment.secs);
    check(!read.problems.length && read.moments.length >= 5 && same, `the head's ${read.moments.length} hub:moment tags read as 52in1 reads them, the moments' specs one for one and in order (id, verb, seconds)`,
      read.problems.join('; ') + ' ' + read.moments.map(m => m.id + ' ' + m.verb + ' ' + m.seconds).join(', ') + ' against ' + mids.map(id => id + ' ' + REG.scene[id].moment.verb + ' ' + REG.scene[id].moment.secs).join(', '));
    const goals = read.moments.map(m => [m.id, m.goal, REG.scene[m.id] && REG.scene[m.id].moment ? X.hub.momentGoal(m.id) : null]), off = goals.filter(([, a, b]) => a !== b);
    check(!off.length, 'each tag\'s GOAL is its line moment.<id>.goal word for word (in English: 91-reel.lines.json)', off.map(([id, a, b]) => `${id}: "${a}" against "${b}"`).join('; '));
    check(/(^|,)\s*moments\s+1-4\s*(,|$)/.test(H.multiplayer), 'hub:multiplayer names moments 1-4', H.multiplayer);
    console.log(`${mids.length} moments, each set up at seeds 1, 2 and 3 and after other draws, the autopilot's run and a hero left alone (?moment=ID), ${Math.min(jobs, mids.length * 3)} at a time`);
    const res = {}, queue = [];
    for (const id of mids) { res[id] = {}; for (const how of ['setup', 'bot', 'idle']) queue.push([['--moment', id, '--seed', '1', '--how', how, '--secs', String(REG.scene[id].moment.secs), '--full'], id, r => { res[id][how] = r; }]); }
    await pool(queue, jobs);
    for (const id of mids) {
      const M = REG.scene[id].moment, { setup: Su, bot: Bo, idle: Id } = res[id], survive = M.verb === 'survive', one = r => r && (r.results || []).filter(x => x[1]).length === 1;
      const probs = [Su, Bo, Id].flatMap(r => (r && r.problems || []).map(p => (r.how || '?') + ': ' + p));
      if (REG.scene[id].take) {
        const original = res[REG.scene[id].take]?.setup?.runs;
        if (!original || !Su?.runs || original.some((q, i) => q.fp !== Su.runs[i]?.fp)) probs.push('the shorter clock changed the start');
      }
      if (Bo && !Bo.won) probs.push('the autopilot did not ' + (survive ? 'survive it' : 'clear it') + ' (' + JSON.stringify([Bo.at, Bo.dead]) + ')');
      if (Id && !survive && Id.won !== false) probs.push('a hero left alone cleared it');
      if (!one(Bo) || !one(Id)) probs.push('not exactly one result each: ' + JSON.stringify([Bo && Bo.results, Id && Id.results]));
      check(!probs.length, `${id} (${M.verb} ${M.secs} s): the same layout at seeds 1, 2 and 3 (${Su && Su.runs ? Su.runs.map(r => 'stand ' + (r.stand + 1) + ' of ' + r.stands).join(', ') : '?'}), seed 1 whole after other draws${Su && Su.reach ? `, its waystone on the map, no foe within 190 of its stands, ${Su.reach.far} apart at the farthest` : ''}; the autopilot ${Bo ? (Bo.won ? (survive ? 'survives' : 'clears it at ' + Bo.at + ' s') : 'fails') : '?'}, left alone ${Id ? (Id.won ? 'cleared' : Id.dead ? 'falls at ' + Id.at + ' s' : 'fails at ' + Id.at + ' s') : '?'}; one result each`, probs.join('; '));
    }
  }
  // ---------- 2 and 3: each clip in a process of its own ----------
  const only = opt('only'), list = !CLIPS ? [] : only ? only.split(',') : A.clips.slice();
  if (list.length) console.log(`${list.length} clip${list.length === 1 ? '' : 's'}, each from the title to its end and from three other starts, ${Math.min(jobs, list.length)} at a time`);
  const results = [], queue = list.slice();
  await Promise.all(Array.from({ length: Math.min(jobs, list.length) }, async () => {
    while (queue.length) {
      const id = queue.shift();
      const r = await new Promise(done => {
        const ch = spawn(process.execPath, [self, '--one', id, ...(opt('file') ? ['--file', opt('file')] : [])], { cwd: root }); let s = '', e = '';
        ch.stdout.on('data', d => s += d); ch.stderr.on('data', d => e += d);
        ch.on('close', () => { try { done(JSON.parse(s.trim().split('\n').pop())); } catch (x) { done({ id, problems: ['no result: ' + (e || s).slice(0, 300)] }); } });
      });
      results.push(r);
      const ok = !r.problems.length;
      check(ok, `${id}: ${r.end ? r.end.how + ' at ' + r.t + ' s (' + r.end.secs + ' on the wall), moved ' + r.moved + ', ' + r.kills + ' kills' + (r.boss ? ', the boss ' + Math.round(r.boss.hit * 100) + '% by his blows' + (r.boss.down ? ', down' : '') : '') + (r.hops ? ', ' + r.hops + ' hop(s)' : '') + (r.kegs ? ', ' + r.kegs + ' kegs by his bolt' : '') + (r.thrown ? ', ' + r.thrown + ' thrown' : '') + (r.swum ? ', ' + r.swum + ' s swum' : '') + (r.arcs ? ', ' + r.arcs + ' arcs' : '') + ['MOV_rope', 'MOV_hang', 'MKB_launch', 'MOV_roll', 'MOV_cable'].filter(k => (r.acts || {})[k]).map(k => ', ' + r.acts[k].toFixed(1) + ' s of ' + k).join('') + (r.folk ? ', ' + r.folk + ' townsfolk passed' : '') : ''}; the same start from the title, a depth, a changed game and another clip (${r.seconds} s)`, (r.problems || []).join('; '));
      if (r.casts && Object.keys(r.casts).length) console.log('     casts: ' + Object.entries(r.casts).sort((x, y) => y[1] - x[1]).map(([k, n]) => k + ' ' + n).join(', '));
    }
  }));
  console.log(`${fails.length ? 'FAILED: ' + fails.length : 'all passed'} in ${Math.round((Date.now() - t0) / 1000)} s`);
  process.exit(fails.length ? 1 : 0);
}
