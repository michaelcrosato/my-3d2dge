/* =============================================================================
 * THE 52in1 ROUND: Emberdeep in a session of 52in1's hub (docs/HANDOFF-52IN1.md, Part C; the module is
 * engine/modules/hub.js, E.Hub, and HUB is this page's session, joined in 00-core.js: inert outside a round)
 * The race is the Descent: depth 1 down to the Cinder King (ROUND_TO), his fall the finish, result({ time }), lower
 * winning; at time-up result({ score }), the depth x 1000 and the depth's progress, sent by E.Hub from hubFinal. Every
 * seat starts the same: the Wanderer at ROUND_HERO, on the same depths (the round's seed in every depth's: ED.seedTag),
 * each start built from the round's own numbers (hubSeeded), so what came before (the boot, the frames drawn while it
 * waited) changes nothing. The world waits for GO (hubGate); a fall rises at the depth's entrance ROUND_RISE seconds
 * later on the wall clock, the round's clock running, with the potions he had (hubFallen); once this copy is done its
 * presses that act in the world are dropped (hubLevel: the camera, the sound, the HUD and the panels' keys stay). Nothing leaves the round (HUB.active guards UI.open's pause, death and
 * Settings, saveGame, tip, the touch bar's Menu and Portal, ?mechs; descend once the round is done).
 * Its words are lines (98-hub.lines.json: round.*). DESIGN.md, Sessions (52in1); TUNING.md, The round.
 * Test flags (D158): ?hubtest=round&seed=S plays a round offline (E.Hub's local round), bot turns the autopilot on at
 * GO; ?hubgoal=N ends the Descent at depth N (a depth with no boss finishes at its waystone).
 * ============================================================================= */
const ROUND_TO = 5, ROUND_RISE = 3, ROUND_HERO = { character: 'wanderer', level: 1 };   // (measured: TUNING.md, The round)
const ROUND_DONE_ACTS = SLOT_ACTS.concat(['dodge', 'potion', 'interact']);   // the presses dropped once this copy is done (those that act in the world)
const HUB_TEST = new Set((qs.get('hubtest') || '').split(',').filter(Boolean)), HUB_GOAL = (+qs.get('hubgoal') | 0) > 0 ? +qs.get('hubgoal') | 0 : ROUND_TO;
const HUB_WAIT = HUB.active;   // the page opened in a session: it waits in the hub scene for the welcome
/** ?hubtest=round&seed=S: a round played offline (E.Hub's local round: the welcome at once, the start .5 s after ready,
 *  the limit the hub would give, 1.5 x hub:session-minutes), else null. 00-core.js's join calls it before this file's
 *  consts are set: it reads only qs and the head */
function hubLocal() {
  if (!(qs.get('hubtest') || '').split(',').includes('round')) return null;
  const el = typeof document !== 'undefined' && document.querySelector ? document.querySelector('meta[name="hub:session-minutes"]') : null, mins = el ? +el.getAttribute('content') : 0;
  return { seed: (+qs.get('seed') || 0) >>> 0, mode: 'parallel', limit: mins > 0 ? Math.min(900, mins * 90) : 300 };
}
/** fn() with the round's own numbers: Math.random is HUB.rng('build:' + label) and the combat rolls (rnd) start again
 *  from HUB.seedOf('rnd:' + label) while it runs (Math.random put back after), so every copy builds the same start
 *  whatever it drew before; outside a round, fn() */
function hubSeeded(label, fn) {
  if (!ED.round) return fn();
  const was = Math.random; Math.random = HUB.rng('build:' + label); rnd.reseed(HUB.seedOf('rnd:' + label));
  try { return fn(); } finally { Math.random = was; }
}
/** the round's hero: a new one of ROUND_HERO's character, raised to its level, its points spent as the autopilot spends
 *  them (a fresh hero's one skill point too: the clock runs, and slot 1 is the first skill; under hubSeeded, the same
 *  kit on every copy), full life and potions */
function hubHero() {
  const h = newHero(ROUND_HERO.character), lv = ROUND_HERO.level || 1;
  for (; h.level < lv; h.level++) { h.pts.skill += TUNE.skillPts; h.pts.passive += TUNE.passivePts; }
  botManage(h);
  computeStats(h); h.hp = h.maxHp; h.ember = h.maxEmber; h.potions = h.maxPotions;
  return h;
}
/** the welcome: the round's state, its depths' seed, its hero, then depth 1 (a go in the boot waits for it to end); null,
 *  no hub after all (the client stood alone after 10 s): Emberdeep as on its own, from its title */
function hubJoined(info) {
  if (!info) { if (HUB_WAIT) game.go('title'); return; }
  ED.round = { seed: HUB.seed, done: false, timeUp: false, at: 0, stop: 0, game: 0, falls: 0, kills: 0, foes0: 1, best: 0, cd: 0, fp: null, fps: {}, boss: !!(PLAN[HUB_GOAL] && PLAN[HUB_GOAL].boss) };
  ED.seedTag = HUB.seedOf('depths') + ':';
  CHAR.selected = ROUND_HERO.character;
  ED.hero = hubSeeded('hero', hubHero);
  game.go('level', { depth: 1, round: true }, { fade: 0 });
}
HUB.joined.then(hubJoined).catch(e => { HUB.fail(String((e && e.message) || e)); game.fail('98-hub.js hubJoined', e); });   // (a copy that cannot start its round: the hub skips it)
/** the dark wait for the welcome: nothing drawn, nothing drawn from Math.random */
const hubScene = { enter() { ED.mode = 'hub'; }, update() {}, draw() {} };
/** the level scene in a round (S0 is levelScene): each depth's start built under hubSeeded, the world held until GO,
 *  no town portal, a fall that rises; once this copy is done, the presses that act in the world dropped */
function hubLevel(S0) {
  return Object.assign({}, S0, {
    enter(o = {}) {
      if (!ED.round) return S0.enter(o);
      hubSeeded('depth:' + (o.depth || 1), () => S0.enter(o));
      if (o.round && (HUB.phase === 'card' || HUB.phase === 'joining')) A.stopMusic(0);   // (the hub's card is quiet: the song comes with the 3-2-1)
    },
    update(dt) {
      if (!ED.round) return S0.update(dt);
      if (hubGate(dt)) return;
      const R0 = ED.round, inp = game.input;
      inp.suppress('portal');   // (no way home: T, R3 and the d-pad's down open no portal)
      if (R0.done) for (const a of ROUND_DONE_ACTS) inp.suppress(a);   // (the result is sent: no skill, dodge, potion or use; Esc still closes a panel)
      S0.update(dt); hubFallen();
      const L0 = ED.L, h = ED.hero; R0.game += dt;
      if (R0.done && L0 && L0.leaving && L0.exit && h && Math.hypot(L0.exit.x - h.x, L0.exit.y - h.y) < 12) UI.prompt = null;   // (a waystone that takes him nowhere says nothing)
    }
  });
}
/** true while the world waits: the hub's card and the 3-2-1 (HUB.now < 0), and after the end. The hero breathes, the
 *  notices run on, the depth's card waits whole until the 3-2-1 (the hub's card lasts as long as it does), each second
 *  of the 3-2-1 ticks (E.Hub drops every press meanwhile) */
function hubGate(dt) {
  if (HUB.now >= 0 && !HUB.ended) return false;
  const h = ED.hero, R0 = ED.round, n = Math.ceil(-HUB.now);
  updateUI(dt);
  if ((HUB.phase === 'card' || HUB.phase === 'joining') && UI.card) UI.cardT = Math.max(UI.cardT, UI.card.dur - .34);   // (shown whole: its fade-in is the first third of a second)
  if (h && h.rig) h.rig.update(dt, { x: h.x, y: h.y, z: h.z, facing: h.facing });
  if (HUB.phase === 'countdown' && n <= 3 && n !== R0.cd) { R0.cd = n; sfx('blip'); }
  return true;
}
/** a fall: no death panel (UI.open refuses it); the world runs on, and ROUND_RISE seconds after it on the wall clock (the
 *  death's slow motion stretches game time), once a rig that tracks its fall has landed, he drops in at the entrance with
 *  full life, the potions he had (a fall refills none: never cheaper than a retreat) and 2 s of grace. The depth stays as
 *  it is, a boss's wounds too: a fall costs the time and the potions, never the gold or the gear (a boss that mended at
 *  each fall left the autopilot falling for good: TUNING.md, The round) */
function hubFallen() {
  const h = ED.hero, L0 = ED.L, R0 = ED.round;
  if (!h || !h.dead || !L0 || ED.mode !== 'level' || wallClock() - (h.deadAt || 0) < ROUND_RISE || (h.rig && h.rig.fall < .95)) return;
  const pots = h.potions; reviveHero(h); h.potions = Math.min(pots, h.maxPotions); h.x = L0.start.x; h.y = L0.start.y; h.vx = h.vy = 0;
  if (h.deathZ) { game.setZoom(h.deathZ); h.deathZ = 0; }   // (the fall's push-in let go)
  dropIn(h, 90); h.inv = 2; R0.falls++; game.cam.snap = true;
  const B = ED.boss; if (B && B.alive && B.woke) A.music((B.bossDef && B.bossDef.music) || 'boss'); else playSong(L0.theme.music || 'deep');
}
/** the finish (the King's fall, or the waystone of a goal depth with no boss): the result, the hero untouchable, and on
 *  a boss depth its waystone goes nowhere and wakes with no word (descend() goes no deeper once the round is done) */
function hubFinish() {
  const R0 = ED.round, h = ED.hero, L0 = ED.L;
  R0.done = true; R0.at = R0.stop = HUB.now;
  HUB.result({ time: R0.at, stats: hubStats(), awards: hubAwards() });
  if (h) h.inv = 1e9;
  if (L0 && L0.rec && L0.rec.boss) { L0.leaving = true; if (L0.exit) L0.exit.open = true; }   // (open already: levelScene says nothing of a waystone waking)
}
/** the round's progress: { score, label }, depth-dominant and never falling ((depth - 1) x 1000 + the depth's share:
 *  a boss depth 100 + 800 x the boss's life taken, 900 once it is down; any other 800 x its foes slain), the label
 *  "Depth 3 · 41 kills" */
function hubScore() {
  const R0 = ED.round; if (!R0) return { score: 0 };
  const d = Math.max(1, ED.depth || 1), L0 = ED.L, B = ED.boss, boss = L0 && L0.rec && L0.rec.boss;
  const within = !boss ? 800 * Math.min(1, (ED.stats.kills || 0) / Math.max(1, R0.foes0)) : !B || !B.alive || (R0.done && !R0.timeUp) ? 900 : 100 + 800 * clamp(1 - B.hp / B.maxHp, 0, 1);
  R0.best = Math.max(R0.best, Math.round((d - 1) * 1000 + within));
  return { score: R0.best, label: TX('round.progress', { depth: NUM(d), count: R0.kills }) };
}
/** the outcome at time-up (E.Hub sends it when nothing was): the score and the stats */
function hubFinal() { return { score: hubScore().score, stats: hubStats() }; }
/** the result's stats, named in the player's language: depth, kills, falls, level */
function hubStats() {
  const R0 = ED.round, h = ED.hero, s = {};
  s[TX('round.stat.depth')] = ED.depth; s[TX('round.stat.kills')] = R0 ? R0.kills : 0; s[TX('round.stat.falls')] = R0 ? R0.falls : 0; s[TX('round.stat.level')] = h ? h.level : 1;
  return s;
}
/** the finish's awards: Kingslayer for the King's fall, Unbroken when it came without a fall */
function hubAwards() {
  const R0 = ED.round; if (!R0 || !R0.boss) return [];
  const out = [{ id: HUB.me, title: TX('round.award.king'), detail: TX('round.award.king.detail') }];
  if (!R0.falls) out.push({ id: HUB.me, title: TX('round.award.unbroken'), detail: TX('round.award.unbroken.detail') });
  return out;
}
/** a depth's start as a number (FNV-1a of its JSON): the map's cells and tags, the foes (kind, place, life, elite,
 *  affixes) and the drops, sorted; with hero, his place, level, life, gear and slots. The same on every copy of a round */
function hubFingerprint(hero = true) {
  const L0 = ED.L, h = ED.hero; if (!L0 || !L0.cells) return null;
  const foes = ED.foes.map(m => [m.kind, m.x | 0, m.y | 0, m.maxHp | 0, m.elite | 0, (m.affixes || []).join('+')].join(',')).sort();
  const drops = ED.drops.map(d => [d.kind, d.x | 0, d.y | 0, d.item ? d.item.base + ':' + d.item.rarity : d.n | 0].join(',')).sort();
  const o = { depth: L0.depth, seed: L0.rec && L0.rec.seed, cells: Array.from(L0.cells), tags: L0.tags, foes, drops };
  if (hero && h) o.hero = [h.x | 0, h.y | 0, h.level, h.maxHp | 0, Object.keys(h.gear).sort().map(k => k + ':' + (h.gear[k] ? h.gear[k].base : '')), h.slots];
  return hashStr(JSON.stringify(o)).toString(16);
}
/** this copy's frame for the others (a ghost race, Part D): none in parallel */
function hubFrame() { return null; }
/** a round's time as m:ss.t (5:42.3), in the player's digits and decimal mark */
const hubClock = s => { const t = Math.max(0, Math.floor(s * 10 + 1e-6)); return NUM(Math.floor(t / 600)) + ':' + E.lang.num((t % 600) / 10, { minimumIntegerDigits: 2, minimumFractionDigits: 1, maximumFractionDigits: 1, useGrouping: false }); };
/** the round's HUD over the world: the clock, the 3-2-1 and GO, a rise's count, the seats' chips, the banner once this
 *  copy is done (in the HUD's frame, under the panels) */
function hubDraw(r) { r.overlay(g => { const f = HUD_in(g, r); try { hubHud(g, f); } finally { HUD_out(g); } }); }
function hubHud(g, r) {
  const R0 = ED.round, h = ED.hero, now = HUB.now, W = r.W, H = r.H, cx = Math.round(W / 2), B = ED.boss, O = { align: 'center', shadow: '#05040a', outline: '#0c0818' };
  const top = 8 + HUD_under() + (B && B.alive && !B.dormant ? 20 : 0);
  // the 3-2-1, then GO for most of a second
  const big = (s, c, d) => { let k = 6; while (k > 2 && E.font.width(s, { scale: k }) > W - 16) k--; E.font.title(g, s, cx, Math.round(H * .56), { scale: k, colors: c, outline: '#1a0c10', depth: Math.ceil(k / 2), depthColor: d, align: 'center' }); };
  if (HUB.phase === 'countdown' && now < 0 && now > -3.5) big(NUM(Math.ceil(-now)), ['#fff6c8', '#ffd36a', '#e07a2a'], '#6a2a1a');
  else if (now >= 0 && now < .8) big(CAPS(TX('round.go')), ['#e8fff0', '#8fe3a0', '#2a9a5a'], '#14402a');
  // the clock: the round's time (frozen once done), in the last minute the time left ("0:59.3 left"), amber
  if (now >= 0) {
    const left = HUB.limit - now, last = HUB.limit > 0 && left <= 60 && !R0.done;
    E.font.text(g, last ? CAPS(TX('round.left', { time: hubClock(left) })) : hubClock(R0.done ? R0.stop : now), cx, top, last ? '#ffb347' : '#fff2c4', O);
  }
  // one chip a seat (with others in the round): its colour, its name from the hub (text, never HTML), greyed once gone;
  // in the gap the boss bar keeps, between the place's name (top left: UI.hudLeftW) and the minimap. A row that does not
  // fit takes the tiny font, then shorter names, then two rows
  const P = HUB.players;
  if (P.length > 1) {
    const lx = 5 + (UI.hudLeftW || 0) + 6, rx = W - 84, room = rx - lx;
    const lay = (font, cut) => P.map(p => { const s = [...String(p.name)].slice(0, cut).join(''); return { p, s, w: 9 + E.font.width(s, font) }; }), wide = row => row.reduce((a, c) => a + c.w, -3);
    let font = {}, chips = lay(font, 12);
    if (wide(chips) > room) { font = { font: 'tiny' }; for (const cut of [12, 8, 6]) if (wide(chips = lay(font, cut)) <= room) break; }
    const half = Math.ceil(chips.length / 2), rows = wide(chips) <= room ? [chips] : [chips.slice(0, half), chips.slice(half)], tiny = !!font.font, lh = E.font.lineHeight(font) + 1;
    rows.forEach((row, i) => {
      let x = Math.round(clamp(cx - wide(row) / 2, lx, Math.max(lx, rx - wide(row)))); const y = top + 11 + i * lh;
      for (const { p, s, w } of row) {
        const gone = !!p.left;
        px.rect(g, x, y + (tiny ? 1 : 2), 4, 4, gone ? '#4a4558' : p.color || '#c8c0d8');
        E.font.text(g, s, x + 6, y, gone ? '#6a6478' : p.id === HUB.me ? '#ffffff' : '#c8c0d8', Object.assign({ shadow: '#05040a', outline: false }, font));
        x += w;
      }
    });
  }
  // a fall: the count to the rise
  if (h && h.dead && !R0.done) { const n = Math.ceil(ROUND_RISE - (wallClock() - (h.deadAt || 0))); if (n > 0) E.font.text(g, CAPS(TX('round.rising', { count: n })), cx, Math.round(H * .3), '#ffd36a', O); }
  // this copy is done: how it ended, the time, and that the others still play
  if (R0.done) {
    const parts = R0.timeUp ? [CAPS(TX('round.time')), CAPS(TX('round.depth', { depth: NUM(ED.depth) }))]
      : [CAPS(R0.boss ? TX('round.finished') : TX('round.finished_depth', { depth: NUM(ED.depth) })), hubClock(R0.at)].concat(P.filter(p => !p.left).length > 1 && !HUB.ended ? [CAPS(TX('round.waiting'))] : []);
    const one = parts.join('  •  '), rows = E.font.width(one) <= W - 12 ? [one] : parts, y = Math.round(H * .3), lh = E.font.lineHeight();
    px.blend(g, .7, 'normal', () => px.rect(g, 0, y - 4, W, rows.length * lh + 7, '#05040a'));
    rows.forEach((s, i) => E.font.text(g, s, cx, y + i * lh, '#ffd36a', O));
  }
}
// the round's listeners (scope 'global': BUS.clear('level') runs at every depth's enter)
BUS.on('levelStart', e => {
  const R0 = ED.round; if (!R0) return;
  R0.foes0 = Math.max(1, ED.foes.filter(m => m.alive && m.team === 'foe').length);
  R0.fps[e.L.depth] = hubFingerprint(false);
  if (!R0.fp) { R0.fp = hubFingerprint(true); HUB.ready(); }   // the first depth is built: ready, with no key (the boot and the scenes run on the page's frames, so a page hidden from its load readies once it is first shown)
});
BUS.on('kill', e => { if (ED.round && e.tgt && e.tgt.team === 'foe') ED.round.kills++; });
BUS.on('bossDown', () => { if (ED.round && !ED.round.done && ED.depth === HUB_GOAL) hubFinish(); });
BUS.on('levelClear', e => { if (ED.round && !ED.round.done && ED.depth === HUB_GOAL && !(e.L.rec && e.L.rec.boss)) hubFinish(); });
BUS.on('draw', e => { if (ED.round && !UI.hideHud) hubDraw(e.r); });
HUB.on('start', () => { if (ED.mode === 'level' && ED.L) playSong(ED.L.theme.music || 'deep'); });
HUB.on('play', () => { if (!ED.round) return; sfx('chime'); if (HUB_TEST.has('bot')) botOn(ED.hero, true); });
HUB.on('time-up', () => { const R0 = ED.round; if (R0 && !R0.done) { R0.done = true; R0.timeUp = true; R0.stop = Math.min(HUB.now, HUB.limit || HUB.now); if (ED.hero) ED.hero.inv = 1e9; } });
