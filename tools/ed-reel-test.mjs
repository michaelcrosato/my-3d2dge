// Emberdeep's scenes and the attract mode's clips (src/emberdeep/91-attract.js, 91-reel.js; docs/HANDOFF-52IN1.md, Part E),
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
//      of its hero's skills twice, the Powder Vaults lit two kegs or more with an Ember Bolt; never dead; no go held
//      (the net), no error, and no word drawn in an overlay from its first second on
//   4. the borrow puts everything back: on the title, the hero's save, DEV, DIFF, TUNE, every overridden field, the boss
//      scars, OPT, the view, the yaw, the zoom, the hidden HUD, the portal home and every storage key, the same after
//      10 s idle started the loop and a key ended it as before it, and ED.hero the same object
// Each clip runs in a process of its own (--jobs at a time: the machine's cores, 6 at most): a few minutes in all.
//   node tools/ed-reel-test.mjs [--only <id>] [--jobs n] [--file examples/emberdeep.html]   (exit code 1 on a failure)
import { spawn } from 'node:child_process';
import { availableParallelism } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { open } from './page.mjs';

const self = fileURLToPath(import.meta.url), root = join(dirname(self), '..');
const args = process.argv.slice(2), opt = n => { const i = args.indexOf('--' + n); return i >= 0 ? args[i + 1] : null; };
const FILE = resolve(root, opt('file') || 'examples/emberdeep.html');
const STEP = 1 / 120;
/** a page of Emberdeep with Math.random seeded (mulberry32, as tools/filmstrip.mjs seeds it), booted */
async function page(o = {}) {
  const seed = o.seed || 1;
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
    if (!A.X.botWalkable(A.X.ED.L, h.x, h.y)) bad('the hero stands where the autopilot would not walk (' + (h.x | 0) + ', ' + (h.y | 0) + ')');
    if (h.z || (h.act && h.act.name === 'dropin')) bad('the hero is not on the ground at its first step (z ' + (+h.z).toFixed(1) + ', ' + (h.act && h.act.name) + ')');
    const casts = {}, lit = new Set(); let kegs = 0;
    A.X.BUS.on('skill', e => { if (e.h === h && A.X.ED.staged === a.c) casts[e.id] = (casts[e.id] || 0) + 1; });
    A.X.BUS.on('thingHit', e => { const k = e.thing; if (k && k.kind === 'keg' && !lit.has(k)) { lit.add(k); if (e.hit && e.hit.skill === 'ember' && e.hit.src === h) kegs++; } });   // (lit first by his bolt)
    await A.step(2);
    if (S.clip.pace && !(a.c.boss && !a.c.boss.dormant)) bad('its boss is not awake within a step');
    await A.step(118);
    if (clip.plan === 'fight' && !A.X.ED.foes.some(m => m.alive && Math.hypot(m.x - h.x, m.y - h.y) < 300)) bad('a fight with no foe within 300 after a second');
    let kills = 0, bossHit = 0, down = false, dead = false, moved = 0, lx = h.x, ly = h.y; const folk = new Set();
    const B0 = a.c.boss;
    A.X.BUS.on('kill', e => { if (A.X.ED.staged === a.c && e.tgt && e.tgt.team === 'foe') kills++; });
    A.X.BUS.on('hit', e => { if (B0 && e.tgt === B0 && e.src === h) bossHit += e.dmg || 0; });
    A.X.BUS.on('bossDown', e => { if (e.m === B0) down = true; });
    for (let i = 0; i < 45 * 120 && !a.done(); i++) {
      await A.step(1);
      if (A.X.ED.staged === a.c) { if (h.dead) dead = true; moved += Math.hypot(h.x - lx, h.y - ly); lx = h.x; ly = h.y; for (const n of A.X.ED.L.npcs || []) if (Math.hypot(n.x - h.x, n.y - h.y) < 140) folk.add(n.id); }
    }
    const r = a.done(), t = a.c.t;
    out.words = words.n; if (words.n) bad(words.n + ' words drawn over the picture under ?noui');
    out.end = r; out.t = +t.toFixed(2); out.moved = Math.round(moved); out.kills = kills; out.boss = B0 ? { hit: +(bossHit / B0.maxHp).toFixed(2), down } : null; out.hops = a.c.hops || 0; out.casts = casts; out.kegs = kegs; out.folk = folk.size;
    if (!r || !['time', 'stairs', 'boss'].includes(r.how)) bad('it ended ' + JSON.stringify(r) + ', not by time, the stairs or a boss');
    if (!(t >= 15 - 1e-6 && t <= clip.secs + .05)) bad('its clock ran ' + t.toFixed(2) + ' s, not 15 to ' + clip.secs);
    if (moved < (id === 'lantern-quarter' ? 400 : 200)) bad('the hero moved ' + Math.round(moved) + ' units');
    if (clip.plan === 'path' && !((a.c.pi || 0) >= (a.c.path || []).length - 1)) bad('the walk did not reach its last point (' + (a.c.pi || 0) + ' of ' + (a.c.path || []).length + ')');
    if (id === 'lantern-quarter' && folk.size < 3) bad('only ' + folk.size + ' of the townsfolk came within 140');
    if (clip.plan === 'fight' && Object.keys(casts).length < 3) bad('a fight of ' + Object.keys(casts).length + ' skill(s): ' + JSON.stringify(casts));
    if (id === 'proving-grounds') for (const k of S.hero.skills) if (!(casts[k] >= 2)) bad(k + ' cast ' + (casts[k] || 0) + ' time(s), not twice');
    if (id === 'powder-vaults' && kegs < 2) bad(kegs + ' keg(s) lit by an Ember Bolt, not two');
    if (clip.plan === 'fight' && kills < 3 && !(B0 && bossHit >= B0.maxHp * .3)) bad('a fight with ' + kills + ' kills' + (B0 ? ' and ' + Math.round(bossHit / B0.maxHp * 100) + '% of its boss by his blows' : ''));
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
  const P = await page(), X = P.X, REG = X.REG, ids = Object.keys(REG.scene), bad1 = [];
  for (const id of ids) {
    const S = REG.scene[id];
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id) || id.length > 24) bad1.push(id + ': not an id of lower case letters, digits and single hyphens, 24 at most');
    if (!['level', 'town', 'proving'].includes(S.at)) bad1.push(id + ': at ' + S.at);
    if (S.at === 'level' && !(S.depth >= 1 && S.depth <= 15)) bad1.push(id + ': depth ' + S.depth + ' is not a planned depth (1 to 15)');
    if (S.clip && !(S.clip.secs >= 15 && S.clip.secs <= 32)) bad1.push(id + ': a clip of ' + S.clip.secs + ' s');
    if (S.clip && !['fight', 'exit', 'path'].includes(S.clip.plan)) bad1.push(id + ': plan ' + S.clip.plan);
    if (S.moment && S.at !== 'level') bad1.push(id + ': a moment not at a level');
  }
  const A = P.W.attract, order = ids.filter(id => REG.scene[id].clip);
  check(!bad1.length, 'the specs: ' + ids.length + ' scenes, ids, places, depths and lengths', bad1.join('; '));
  check(!!A && Array.isArray(A.clips) && Object.isFrozen(A.clips) && A.clips.join() === order.join() && typeof A.play === 'function' && A.clips.length >= 12, 'window.attract: { clips (frozen, the registry\'s order: ' + A.clips.length + '), play }', A && A.clips.join());
  let rej = null; await A.play('no-such-clip').catch(e => { rej = e.message; });
  check(/no clip "no-such-clip"/.test(rej || ''), 'play() of a name that is no clip rejects', rej);
  // ---------- 4. the borrow puts everything back ----------
  {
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
    Q.key('keydown', 'KeyX'); await Q.step(Math.round(.6 * 120));
    const after = digest();
    check(mode0 === 'title' && started === first, '10.5 s idle on the title starts the loop at its first clip', started);
    check(mid.tune === 70 && mid.ovr === undefined && mid.god === true && mid.diff === 1 && mid.view === 'iso' && mid.numbers === true && mid.scars === undefined, 'a staged run is pristine (the shipped tuning, no override, the default difficulty and look, invulnerable)', JSON.stringify(mid));
    check(ED.mode === 'title' && !ED.staged && after === before && ED.hero === hero, 'a key ends it: the title, and everything as it was (the hero\'s save, the switches, the tuning and overrides, the scars, the options, the view, the storage), ED.hero the same object',
      ED.mode + ' ' + (after === before ? '' : 'digest differs: ' + [...Object.keys(JSON.parse(before))].filter(k => JSON.stringify(JSON.parse(before)[k]) !== JSON.stringify(JSON.parse(after)[k])).join(', ')));
    check(!Q.errs().length, 'no errors in the round trip', Q.errs().slice(0, 3).join(' | '));
  }
  // ---------- 2 and 3: each clip in a process of its own ----------
  const only = opt('only'), list = only ? only.split(',') : A.clips.slice(), jobs = Math.max(1, +opt('jobs') || Math.min(6, availableParallelism()));
  console.log(`${list.length} clip${list.length === 1 ? '' : 's'}, each from the title to its end and from three other starts, ${Math.min(jobs, list.length)} at a time`);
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
      check(ok, `${id}: ${r.end ? r.end.how + ' at ' + r.t + ' s (' + r.end.secs + ' on the wall), moved ' + r.moved + ', ' + r.kills + ' kills' + (r.boss ? ', the boss ' + Math.round(r.boss.hit * 100) + '% by his blows' + (r.boss.down ? ', down' : '') : '') + (r.hops ? ', ' + r.hops + ' hop(s)' : '') + (r.kegs ? ', ' + r.kegs + ' kegs by his bolt' : '') + (r.folk ? ', ' + r.folk + ' townsfolk passed' : '') : ''}; the same start from the title, a depth, a changed game and another clip (${r.seconds} s)`, (r.problems || []).join('; '));
      if (r.casts && Object.keys(r.casts).length) console.log('     casts: ' + Object.entries(r.casts).sort((x, y) => y[1] - x[1]).map(([k, n]) => k + ' ' + n).join(', '));
    }
  }));
  console.log(`${fails.length ? 'FAILED: ' + fails.length : 'all passed'} in ${Math.round((Date.now() - t0) / 1000)} s`);
  process.exit(fails.length ? 1 : 0);
}
