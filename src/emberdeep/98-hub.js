/* =============================================================================
 * THE 52in1 ROUND: Emberdeep in a session of 52in1's hub (git show c90d6af:docs/HANDOFF-52IN1.md, Part C; the module is
 * engine/modules/hub.js, E.Hub, and HUB is this page's session, joined in 00-core.js: inert outside a round)
 * The race is the Descent: depth 1 down to the Cinder King (ROUND_TO), his fall the finish, result({ time }), lower
 * winning; at time-up result({ score }), the depth x 1000 and the depth's progress, sent by E.Hub from hubFinal. Every
 * seat starts the same: the Wanderer at ROUND_HERO, on the same depths (the round's seed in every depth's: ED.seedTag),
 * each start built from the round's own numbers (hubSeeded), so what came before (the boot, the frames drawn while it
 * waited) changes nothing. The world waits for GO (hubGate); a fall rises at the depth's entrance ROUND_RISE seconds
 * later on the wall clock, the round's clock running, with the potions he had (hubFallen); once this copy is done its
 * presses that act in the world are dropped (hubLevel: the camera, the sound, the HUD and the panels' keys stay). Nothing leaves the round (HUB.active guards UI.open's pause, death and
 * Settings, saveGame, tip, the touch bar's Menu and Portal, ?mechs; descend once the round is done).
 * A ghost race (Part D) is the same round with company: each copy sends its hero 30 times a second (hubFrame: his
 * depth, place and pose; about 75 bytes walking, 110 to 160 on average fighting, at most about 270), and draws every
 * other player on its depth as their character's own body, see-through, in their seat's colour, their name over it
 * (hubGhosts, hubDrawGhosts, hubGhostNames), a dot on the minimap: in the world's depth order but no part of it (in no
 * list of ED's: nothing hits, blocks, targets or hears it); a frame its body cannot take hides that ghost, never this
 * copy's world. The chips say the depth each is on, ✓ once done (hubMarks).
 * A round of moments (Part F) is one longer challenge or three moments, the page loaded afresh for each. The welcome names one (a scene of
 * 91-reel.js with a moment), and it opens straight into it (sceneStart, 91-attract.js): its depth as a fresh hero's first
 * visit (ED.seedTag ''), its foes and the spec's hero built from the scene's own seed, the same every round, his stand
 * chosen among the vetted by HUB.rng(id) (the same on every copy), ready once he stands. momentStep holds its rules each step (a fall fails it; the waystone, the boss's fall or the
 * blasts, a throw through the pack or a giant toppled from his shoulders clear it; at the limit a survive moment is cleared, the rest failed), momentEnd reports the result and the best progress once, and
 * momentHud draws the 3-2-1, its goal, the time left, a count's progress and CLEARED or FAILED.
 * Its words are lines (98-hub.lines.json: round.*; a moment's goal and progress, 91-reel.lines.json: moment.*).
 * DESIGN.md, Sessions (52in1); TUNING.md, The round and Moments.
 * Test flags (D158, D160, D169): ?hubtest=round&seed=S plays a round offline (E.Hub's local round), bot turns the
 * autopilot on at GO (bot,show: one that plays all there is, 93-autopilot.js), echo (outside a session) draws the hero's own frames a second behind as a ghost; ?hubgoal=N ends the
 * Descent at depth N (a depth with no boss finishes at its waystone); ?moment=ID[&seed=S][&limit=L] plays one moment
 * offline (its seconds from &limit, else its hub:moment tag, else 30; seed 1 unless named); ?hubplayers=N gives either
 * N seats, and card (?hubtest=round,card; ?moment=ID&hubtest=card) the game's own card before it (98-hub-card.js).
 * ============================================================================= */
const ROUND_TO = 5, ROUND_RISE = 3, ROUND_HERO = { character: 'wanderer', level: 1 };   // (measured: TUNING.md, The round)
const ROUND_DONE_ACTS = SLOT_ACTS.concat(['dodge', 'potion', 'interact']);   // the presses dropped once this copy is done (those that act in the world)
const HUB_TEST = new Set((qs.get('hubtest') || '').split(',').filter(Boolean)), HUB_GOAL = (+qs.get('hubgoal') | 0) > 0 ? +qs.get('hubgoal') | 0 : ROUND_TO;
const HUB_WAIT = HUB.active;   // the page opened in a session: it waits in the hub scene for the welcome
/** 52in1's own scores over a round whose copies send progress (a race: parallel, ghost), in page pixels: { w, h }, from the
 *  top right corner (the top left in a right-to-left language), as its stylesheet makes it (52in1's session.css, .session-board:
 *  11 to 18 rem wide, at most 45% of the page; a line for its button, then one a player), or null. It takes the taps under it,
 *  and the page can't see it or whether the player folded it, so nothing a player needs stands there: HUD_layout
 *  (61-controls.js) keeps the touch buttons clear, HUD_map and HUD_gap (60-ui-core.js) the rest. ?hubtest=round,panel shows a stand-in.
 *  (a function declaration: HUD_layout asks as the page loads, before this file's consts) */
function hubPanel() {
  if (!HUB.active || (HUB.mode !== 'parallel' && HUB.mode !== 'ghost') || (HUB.local && !hubPanelShown())) return null;
  return { w: Math.round(Math.max(176, Math.min(288, innerWidth * .45))), h: Math.round(29 + 23.2 * Math.max(1, HUB.players.length)) };
}
function hubPanelShown() { return (qs.get('hubtest') || '').split(',').includes('panel'); }
/** ?hubtest=round,panel: the panel's stand-in, so a test and an eye see what it covers */
function hubPanelStand() {
  const P = HUB.local && hubPanel(); let el = document.getElementById('hub-panel'); if (!P) { if (el) el.remove(); return; }
  if (!el) { el = document.createElement('div'); el.id = 'hub-panel'; el.setAttribute('aria-hidden', 'true'); document.body.append(el); }
  el.style.cssText = `display:${HUB.now >= 0 ? 'block' : 'none'};position:fixed;top:0;${E.lang.dir === 'rtl' ? 'left' : 'right'}:0;width:${P.w}px;height:${P.h}px;z-index:9;background:rgba(12,9,16,.62)`;
}
/** ?hubtest=round&seed=S: a round played offline (E.Hub's local round: the welcome at once, the start .5 s after ready,
 *  the limit the hub would give, 1.5 x hub:session-minutes); ?moment=ID[&seed=S][&limit=L]: one moment offline, in
 *  moments mode (its seconds &limit, else its hub:moment tag's, else 30; seed 1 unless named); else null. With card in
 *  ?hubtest each opens with the game's own card (30 s on E.Hub's clock: 98-hub-card.js), and ?hubplayers=N gives it N
 *  seats (1 to 4; 1, a shared world 2, unless named: the stand-ins ready on the card at 3, 5 and 7 s). 00-core.js's
 *  join calls it before this file's consts are set (REG is not there yet either): it reads only qs and the head */
function hubLocal() {
  const mo = qs.get('moment'), T = (qs.get('hubtest') || '').split(','), card = T.includes('card') ? 30 : 0, seats = n => clamp(+qs.get('hubplayers') | 0 || n, 1, 4);
  if (mo) {
    let lim = +qs.get('limit');
    if (!(lim > 0) && typeof document !== 'undefined' && typeof document.querySelectorAll === 'function') for (const el of document.querySelectorAll('meta[name="hub:moment"]')) { const w = String(el.getAttribute('content') || '').trim().split(/\s+/); if (w[0] === mo) lim = +w[2]; }
    return { seed: (+qs.get('seed') || 1) >>> 0, mode: 'moments', moment: mo, limit: lim > 0 ? lim : 30, card, players: seats(1) };
  }
  if (!T.includes('round')) return null;
  const el = typeof document !== 'undefined' && document.querySelector ? document.querySelector('meta[name="hub:session-minutes"]') : null, mins = el ? +el.getAttribute('content') : 0;
  if (T.includes('world')) return { seed: (+qs.get('seed') || 0) >>> 0, mode: 'shared-world', play: qs.get('hubplay') === 'versus' ? 'versus' : 'co-op', players: seats(2), limit: 900, card };   // (a shared world's host with stand-in seats: 98-net.js)
  return { seed: (+qs.get('seed') || 0) >>> 0, mode: 'parallel', limit: mins > 0 ? Math.min(900, mins * 90) : 300, card, players: seats(1) };
}
/** fn() with the round's own numbers: Math.random is HUB.rng('build:' + label) and the combat rolls (rnd) start again
 *  from HUB.seedOf('rnd:' + label) while it runs (Math.random put back after), so every copy builds the same start
 *  whatever it drew before; outside a round, fn() */
function hubSeeded(label, fn) {
  if (!ED.round) return fn();
  const was = Math.random; Math.random = HUB.rng('build:' + label); rnd.reseed(HUB.seedOf('rnd:' + label));
  try { return fn(); } finally { Math.random = was; }
}
/** the round's hero: a new one of ROUND_HERO's character (c: a seat's own in a shared world, 98-net.js), raised to its level, its points spent as the autopilot spends
 *  them (a fresh hero's one skill point too: the clock runs, and slot 1 is the first skill; under hubSeeded, the same
 *  kit on every copy), full life and potions */
function hubHero(c = ROUND_HERO.character) {
  const h = newHero(c), lv = ROUND_HERO.level || 1;
  for (; h.level < lv; h.level++) { h.pts.skill += TUNE.skillPts; h.pts.passive += TUNE.passivePts; }
  botManage(h);
  computeStats(h); h.hp = h.maxHp; h.ember = h.maxEmber; h.potions = h.maxPotions;
  return h;
}
/** a round's state on this copy (ED.round): done (its result is in), timeUp, at and stop (the hub's clock at the finish
 *  and where the clock stopped), game (the world's seconds), falls, kills, foes0 (the depth's foes at its start), best
 *  (the score, never falling), cd (the 3-2-1's last tick), fp and fps (the starts' fingerprints), boss (the Descent ends
 *  at a boss), moment (a moment's id, else null) and won (a moment's outcome) */
function hubRoundState() { return { seed: HUB.seed, done: false, timeUp: false, at: 0, stop: 0, game: 0, falls: 0, kills: 0, foes0: 1, best: 0, cd: 0, fp: null, fps: {}, boss: !!(PLAN[HUB_GOAL] && PLAN[HUB_GOAL].boss), moment: null, won: null }; }
/** the welcome: the round's state, its depths' seed, its hero, then depth 1 (a go in the boot waits for it to end); in a
 *  round of moments the moment's scene instead, its depth canonical (no seed of the round in it); null, no hub after all
 *  (the client stood alone after 10 s): Emberdeep as on its own, from its title */
function hubJoined(info) {
  if (!info) { if (HUB_WAIT) game.go('title'); return; }
  ED.round = hubRoundState(); HUD_layout();   // (a race's: 52in1's scores over its top corner)
  if (HUB.mode === 'moments') {   // a moment (Part F): its scene, its stand chosen by the round's numbers (91-attract.js sceneScene, 91-reel.js)
    const id = String(info.moment || ''), S = Object.hasOwn(REG.scene, id) ? REG.scene[id] : null;
    ED.round.moment = id; ED.seedTag = '';
    if (!S || !S.moment) {   // (the hub skips this copy; offline, ?moment= named none: the page says so, and which there are)
      HUB.fail('Emberdeep has no moment "' + id + '"');
      if (HUB.local) game.fail('?moment=' + id, new Error('Emberdeep has no moment "' + id + '"; its moments: ' + Object.keys(REG.scene).filter(k => REG.scene[k].moment).join(', ')));
      return;
    }
    CHAR.selected = (S.moment.hero || S.hero || {}).character || 'wanderer';
    sceneStart(id, { moment: true, fade: 0 });
    return;
  }
  ED.seedTag = HUB.seedOf('depths') + ':';
  if (HUB.mode === 'shared-world') return netJoined();   // (one world for every player: 98-net.js)
  CHAR.selected = ROUND_HERO.character;
  ED.hero = hubSeeded('hero', hubHero);
  game.go('level', { depth: 1, round: true }, { fade: 0 });
}
HUB.joined.then(hubJoined).catch(e => { HUB.fail(String((e && e.message) || e)); game.fail('98-hub.js hubJoined', e); });   // (a copy that cannot start its round: the hub skips it)
/** the dark wait for the welcome: nothing drawn, nothing drawn from Math.random */
const hubScene = { enter() { ED.mode = 'hub'; }, update() {}, draw() {} };
/** the level scene in a round (S0 is levelScene; a shared world's versus: the Proving Grounds', whose label is its name): each
 *  depth's start built under hubSeeded, the world held until GO, no town portal, a fall that rises; once this copy is done, the
 *  presses that act in the world dropped */
function hubLevel(S0, name = null) {
  return Object.assign({}, S0, {
    enter(o = {}) {
      if (!ED.round) return S0.enter(o);
      if (ED.round.moment) S0.enter(o);   // (a moment's depth is built from its own seed: 91-attract.js SCN_seeded)
      else hubSeeded(name || 'depth:' + (o.depth || 1), () => S0.enter(o));
      if (!ED.round.moment && !ED.net) hubLook(ED.hero);   // (a moment looks at its stand, 91-attract.js; a shared world's copy at its own hero, 98-net.js netEnter)
      if (o.round && (HUB.phase === 'card' || HUB.phase === 'joining')) A.stopMusic(0);   // (the card's song is the title's, 98-hub-card.js, and a moment's cue is quiet: the depth's song comes with the 3-2-1)
    },
    update(dt) {
      if (!ED.round) return S0.update(dt);
      hubGhosts(dt);   // (the others race on while this copy's world waits: the 3-2-1, a panel)
      if (hubGate(dt)) return;
      const R0 = ED.round, inp = game.input;
      inp.suppress('portal');   // (no way home: T, R3 and the d-pad's down open no portal)
      if (R0.done) for (const a of ROUND_DONE_ACTS) inp.suppress(a);   // (the result is sent: no skill, dodge, potion or use; Esc still closes a panel)
      S0.update(dt); hubFallen();
      const L0 = ED.L, h = ED.hero; R0.game += dt;
      if (R0.done && R0.moment) momentNoUse(h);
      else if (R0.done && L0 && L0.leaving && L0.exit && h && Math.hypot(L0.exit.x - h.x, L0.exit.y - h.y) < 12) UI.prompt = null;   // (a waystone that takes him nowhere says nothing)
    }
  });
}
/** the camera and the map on hero h as a place begins: the world waits for GO, and its step, which aims them, with it */
function hubLook(h) { if (!h || !ED.L || !ED.L.map) return; lookAfter(h); game.cam.snap = true; reveal(ED.L, h, Math.round(9 * TUNE.reveal)); }
/** true while the world waits: the hub's card and the 3-2-1 (HUB.now < 0), and after the end. The hero breathes, the
 *  notices run on, the depth's card waits whole until the 3-2-1 (the hub's card lasts as long as it does), each second
 *  of the 3-2-1 ticks (E.Hub drops every press meanwhile). In a moment the depth's card is gone by GO (its goal says
 *  what to do, and its seconds are short), but where the card's tip is how the moment is won (its spec's card) */
function hubGate(dt) {
  if (HUB.now >= 0 && !HUB.ended) return false;
  const h = ED.hero, R0 = ED.round, n = Math.ceil(-HUB.now), S = R0 && R0.moment ? REG.scene[R0.moment] : null;
  updateUI(dt);
  if ((HUB.phase === 'card' || HUB.phase === 'joining') && UI.card) UI.cardT = Math.max(UI.cardT, UI.card.dur - .34);   // (shown whole: its fade-in is the first third of a second)
  else if (S && S.moment && !S.moment.card && HUB.phase === 'countdown' && UI.card) UI.cardT = Math.min(UI.cardT, -HUB.now);   // (fading out in the 3-2-1's last second)
  for (const q of ED.net ? ED.heroes : h ? [h] : []) if (q.rig && !q.dead) q.rig.update(dt, q.rigState = Object.assign({ x: q.x, y: q.y, z: q.z, facing: q.facing }, PTY.vs && !HUB.ended ? { stance: 'ready' } : null));   // (versus: each at guard)
  if (h && HUB.now < 0) lookAfter(h);   // (the world's step, which aims the camera, has not run yet: without this the card and the 3-2-1 show the map's corner)
  if (HUB.phase === 'countdown' && n <= 3 && n !== R0.cd) { R0.cd = n; sfx('blip'); }
  return true;
}
/** a fall: no death panel (UI.open refuses it); the world runs on, and ROUND_RISE seconds after it on the wall clock (the
 *  death's slow motion stretches game time), once a rig that tracks its fall has landed, he drops in at the entrance with
 *  full life, the potions he had (a fall refills none: never cheaper than a retreat) and 2 s of grace. The depth stays as
 *  it is, a boss's wounds too: a fall costs the time and the potions, never the gold or the gear (a boss that mended at
 *  each fall left the autopilot falling for good: TUNING.md, The round). h: in a shared world each of its heroes */
function hubFallen(h = ED.hero) {
  const L0 = ED.L, R0 = ED.round;
  if (R0.moment || !h || !h.dead || !L0 || ED.mode !== 'level' || wallClock() - (h.deadAt || 0) < ROUND_RISE || (h.rig && h.rig.fall < .95 && !h.rigState?.fallen && !h.rigState?.takeHand)) return;
  const pots = h.potions; reviveHero(h); h.potions = Math.min(pots, h.maxPotions); h.x = L0.start.x; h.y = L0.start.y; h.vx = h.vy = 0;
  if (h.deathZ) { game.setZoom(h.deathZ); h.deathZ = 0; }   // (the fall's push-in let go)
  if (ED.net) { netRise(h); return; }   // (a shared world: every copy hears of it, and its songs are its own: 98-net.js)
  dropIn(h, 90, { way: true }); h.inv = 2; R0.falls++; game.cam.snap = true;
  const B = ED.boss; if (B && B.alive && B.woke) A.music((B.bossDef && B.bossDef.music) || 'boss'); else playSong(L0.theme.music || 'deep');
}
/** the finish (the King's fall, or the waystone of a goal depth with no boss): the result, the hero untouchable, and on
 *  a boss depth its waystone goes nowhere and wakes with no word (descend() goes no deeper once the round is done) */
function hubFinish() {
  if (HUB.mode === 'shared-world') return netFinish(true);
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
/** the outcome at time-up (E.Hub sends it when nothing was): the score and the stats; in a moment, cleared when it is
 *  one to survive and he stands (the time-up listener has sent it already: this is the net) */
function hubFinal(why) {
  if (HUB.mode === 'shared-world') return netFinal(why);
  const R0 = ED.round, h = ED.hero;
  if (R0 && R0.moment) { const S = REG.scene[R0.moment]; return momentResult(!!(S && S.moment && S.moment.verb === 'survive' && h && h.alive && !h.dead)); }
  return { score: hubScore().score, stats: hubStats() };
}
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
/* ---------- the ghost race (Part D): this copy's hero as a frame, the others' as ghosts ---------- */
// A frame (E.Hub's state(b), 30 a second in a ghost race; ?hubtest=echo's too): { a: the area, the depth ('3'), and from
// his first jump no step makes (a rise at the entrance) its count ('3:1'), so a ghost never slides there and one on
// another depth is not drawn; c: the character; x, y, z, f (facing), vx, vy; then what the body was told this step
// (h.rigState): its fields by the short names of HUB_RS (p pose, e expr, ...), a body's own by their own (Codex's
// codexPose, Dan's dan), true as 1; m and mp an attack (its spec as an E.MOVES name, or a name and what differs, or
// its fields; mp its swing's count x 4 + the phase (0 wind, 1 active, 2 recover) + u, so a frame read between two
// swings never shows the old swing's strike); lw how badly hurt (the hunch); pt the potion's progress; ac an action under way; fz
// frozen; fd the fade (a blink); w the weapon's look where it is not the body's own; h the hero's own fields the body
// reads (the character's ghostFields: Dan's brood); ok 1 once his result is in; g the move his body is in, as [code,
// its numbers] (24-moves.js MOV_ghost, from the move's row, 18-characters.js: what no single key carries, those keys not
// sent by their own names) }.
// Numbers to a tenth (angles and shares to a hundredth), so E.Hub's Track lerps them; everything else holds until the
// next frame's time. About 75 bytes while he walks, 110 to 160 on average in a fight, at most about 270 (mid-swing, a
// skill's own spec: ['', its fields]).
// A frame comes from another copy (another build, or a page someone changed): the receiver takes only numbers and short
// strings, never a name it builds itself (HUB_OWN), and a ghost that throws is hidden, never this copy's world stopped
const HUB_RS = { pose: 'p', expr: 'e', stance: 'st', dash: 'ds', hurt: 'hu', air: 'ai', down: 'dn', flip: 'fl', run: 'rn' };
const HUB_SR = Object.fromEntries(Object.entries(HUB_RS).map(([k, v]) => [v, k]));
const HUB_KEYS = new Set(['a', 'c', 'x', 'y', 'z', 'f', 'vx', 'vy', 'm', 'mp', 'lw', 'pt', 'ac', 'fz', 'fd', 'w', 'h', 'ok', 'g'].concat(Object.values(HUB_RS)));
const HUB_OWN = new Set(['x', 'y', 'z', 'vx', 'vy', 'facing', 'attack']);   // (a body's state the receiver builds itself: never a frame's field by that name)
const HUB_SPEC = ['rel', 'a0', 'a1', 'z0', 'z1', 'reach', 'r0', 'r1', 'hand', 'plane', 'blade', 'kick', 'spin', 'lunge', 'hop', 'crouch', 'lean', 'twist', 'hold', 'danBoth'];   // (what a body reads of a move: E.MOVES' shape)
const HUB_PHASES = ['wind', 'active', 'recover'], HUB_ECHO_COLOR = '#3b82f6';   // (?hubtest=echo's ghost: the hub's second seat's blue)
const HUB_ECHO = HUB_TEST.has('echo') && !HUB_WAIT;
const hubRound = (v, k = 10) => Math.round(v * k) / k, hubDepth = a => Math.max(0, parseInt(a, 10) || 0);
/** does a key of the rig's state go in a frame by its own name? Letters and digits, a small letter first, 24 at the most, and none of a frame's own */
const hubName = k => !HUB_KEYS.has(k) && /^[a-z][A-Za-z0-9]{0,23}$/.test(k);
/** does it reach the other screens at all: by that name, by a short one, with the place he is in, or in a move's g? (checkRig asks it of every row: 18-characters.js) */
const hubCarries = k => hubName(k) || k in HUB_RS || HUB_OWN.has(k) || MOV_ghosted(k);
const hubWord = v => typeof v === 'string' && /^[\w.:-]{1,24}$/.test(v) ? v : null;   // (a name a frame may carry: a move, a pose, a character)
/** the sender's memory between frames (the swing it counts, his last place) and the receiver's ghosts */
const HUB_TX = { specs: new WeakMap(), spec: null, mp: -1, swing: 0, place: 0, last: null };
const HUB_G = { ghosts: new Map(), at: -Infinity, most: 0, draws: 0, frame: 0, faults: 0, warned: new Set(), band: 0, specs: new Map(), looks: {}, echo: null };
/** an attack's spec as a frame carries it: its E.MOVES name when it is that move, else [the name, what differs], or
 *  ['', its fields] (once a spec object) */
function hubSpec(sp) {
  let ref = HUB_TX.specs.get(sp); if (ref !== undefined) return ref;
  const base = typeof sp.name === 'string' && Object.hasOwn(E.MOVES, sp.name) ? sp.name : '', B = base ? E.MOVES[base] : {}, d = {};
  for (const k of HUB_SPEC) { const v = sp[k]; if (v === undefined || v === B[k]) continue; if (typeof v === 'number' && isFinite(v)) d[k] = hubRound(v, 1000); else if (typeof v === 'boolean' || typeof v === 'string') d[k] = v; }
  ref = base && !Object.keys(d).length ? base : [base, d];
  HUB_TX.specs.set(sp, ref); return ref;
}
/** a frame's attack spec as a body's: one object for each (a body sees the same spec through a swing); only the move's
 *  own fields are read from it (it came from another copy) */
function hubUnspec(ref) {
  const key = typeof ref === 'string' ? ref : JSON.stringify(ref), S = HUB_G.specs; let sp = S.get(key); if (sp) return sp;
  const [base, d] = typeof ref === 'string' ? [ref, null] : Array.isArray(ref) ? ref : ['', null], name = typeof base === 'string' && Object.hasOwn(E.MOVES, base) ? base : '';
  sp = Object.assign({ name: name || 'move', wind: .06, active: .1, recover: .18 }, name ? E.MOVES[name] : {});
  if (d && typeof d === 'object') for (const k of HUB_SPEC) { const v = d[k]; if ((typeof v === 'number' && isFinite(v)) || typeof v === 'boolean' || (typeof v === 'string' && v.length < 12)) sp[k] = v; }
  if (S.size > 256) S.clear();
  S.set(key, sp); return sp;
}
/** a body's look with no gear (the character's own over the classic one), w its weapon's (a staff); kept per pair */
function hubPlainLook(c, w) {
  const key = c + ':' + (w || ''), K = HUB_G.looks; if (K[key]) return K[key];
  const lk = heroLook({ character: c, gear: {} }); if (w) lk.weapon = w;
  return (K[key] = lk);
}
/** this copy's frame for the others: its hero (the frame above), within b.bytes (else only where he is); none before
 *  there is a hero. h: in a shared world each hero of the host's (98-net.js), with a sender's memory of his own */
function hubFrame(b, h = ED.hero) {
  if (!h) return null;
  const T = !ED.net ? HUB_TX : h.HUB_tx || (h.HUB_tx = Object.assign({}, HUB_TX, { last: null })), s = h.rigState || { x: h.x, y: h.y, z: h.z, facing: h.facing }, depth = ED.mode === 'level' ? ED.depth : 0, z = h.z || 0, was = T.last;
  if (was && was.depth === depth && Math.hypot(h.x - was.x, h.y - was.y, z - was.z) > 48) T.place++;   // (no step moves him 48 in a 30th of a second)
  T.last = { depth, x: h.x, y: h.y, z };
  const f = { a: depth + (T.place ? ':' + T.place : ''), c: h.character, x: hubRound(h.x), y: hubRound(h.y), z: hubRound(z), f: hubRound(s.facing || 0, 100), vx: Math.round(s.vx || 0), vy: Math.round(s.vy || 0) };
  const G = MOV_ghost(s, h.head);   // (the move his body is in: 24-moves.js)
  for (const k in s) {
    if (HUB_OWN.has(k) || (G && G.keys.includes(k))) continue;   // (its keys travel as g; the same key said by another move goes by its name: hangZ, how high over his feet he clings)
    const v = s[k], n = HUB_RS[k] || (hubName(k) ? k : null);
    if (!n || v == null || v === false) continue;
    if (v === true) f[n] = 1; else if (typeof v === 'number') { if (isFinite(v) && v) f[n] = hubRound(v, 100) || Math.sign(v) / 100; } else if (typeof v === 'string') f[n] = v.slice(0, 24);   // (a word just begun is on: never rounded to 0, which is off)
  }
  const at = s.attack, i = at && at.spec ? HUB_PHASES.indexOf(at.phase) : -1;
  if (i >= 0) {
    const u = i + clamp(at.u || 0, 0, .999);
    if (at.spec !== T.spec || u < T.mp - 1e-6) T.swing = (T.swing + 1) % 10000;   // (a new swing: another spec, or the same one begun again)
    T.spec = at.spec; T.mp = u; f.m = hubSpec(at.spec); f.mp = hubRound(T.swing * 4 + u, 1000);
  } else { T.spec = null; T.mp = -1; }
  const low = h.maxHp && !h.dead ? clamp(1 - h.hp / h.maxHp / .35, 0, 1) : 0;
  if (low > .005) f.lw = hubRound(low, 100);
  if (h.potionT > 0) f.pt = hubRound(clamp(1 - h.potionT / .8, 0, 1), 100);
  if (h.act) f.ac = 1;
  if (h.st && h.st.freeze && !h.dead) f.fz = 1;
  if (h.fade !== undefined && h.fade < 1) f.fd = hubRound(clamp(h.fade, 0, 1), 100);
  const C = characterOf(h), lw = h.look && h.look.weapon;
  if (!C.rig && typeof lw === 'string' && lw !== hubPlainLook(C.id).weapon) f.w = lw;
  if (C.ghostFields) for (const key of C.ghostFields) { const v = h[key]; if (typeof v === 'number' && isFinite(v) && v) (f.h || (f.h = {}))[key] = hubRound(v, 100); }
  const R0 = ED.round; if (R0 && R0.done && !R0.timeUp) f.ok = 1;   // (his result is in: the others' chips say so)
  if (G) f.g = G.g;
  if (b && b.bytes > 0 && E.Hub.bytes(JSON.stringify(f)) > b.bytes) return { a: f.a, c: f.c, x: f.x, y: f.y, z: f.z, f: f.f, ok: f.ok };
  return f;
}
/** a frame as a body's state (its rig.update's s): the short names back, an attack's spec and phase from m and mp; its
 *  other fields only as numbers and short strings, never by a name this builds itself (HUB_OWN: a frame's attack: 'x'
 *  would reach the body as its attack) */
function hubRigState(s) {
  const num = v => typeof v === 'number' && isFinite(v) ? v : 0, rs = { x: s.x, y: s.y, z: s.z, vx: num(s.vx), vy: num(s.vy), facing: num(s.f) };
  for (const k in s) {
    if (k === 'a' || k === 'c' || k === 'x' || k === 'y' || k === 'z' || k === 'f' || k === 'vx' || k === 'vy') continue;
    const n = HUB_SR[k] || (hubName(k) && !HUB_OWN.has(k) ? k : null), v = s[k];
    if (!n || !((typeof v === 'number' && isFinite(v)) || (typeof v === 'string' && v.length <= 24))) continue;
    rs[n] = v === 1 && (n === 'dash' || n === 'hurt' || n === 'air') ? true : v;
  }
  if (s.g !== undefined) Object.assign(rs, MOV_unghost(s.g, hubWord(s.c) ? CHARACTERS[characterId(s.c)].head : 26, rs));   // (a ghost wears his move's pose, a keg in its hands too, and swims: 24-moves.js)
  if (s.m !== undefined && typeof s.mp === 'number' && isFinite(s.mp) && s.mp >= 0) {
    const r = s.mp - 4 * Math.floor(s.mp / 4), i = Math.min(2, Math.floor(r));
    rs.attack = { spec: hubUnspec(s.m), phase: HUB_PHASES[i], u: r >= 3 ? 1 : clamp(r - i, 0, 1) };   // (3 and past: the last swing's end, until the next swing's frame)
  }
  return rs;
}
/** a seat's ghost body: its character's own rig (a Humanoid in the plain look, CodexRig, DanRig) on a stand-in hero
 *  that carries only what a body reads of him; built from its own numbers (a body's constructor may draw Math.random) */
function hubGhostBody(G, id, c, w) {
  const C = CHARACTERS[characterId(c)], gh = { character: C.id, gear: {}, potionT: 0, hp: 1, maxHp: 1, dead: false, act: null, dodgeT: 0 }, look = hubPlainLook(C.id, w), was = Math.random;
  Math.random = E.rng(7919 + (id | 0));
  try { gh.rig = charRig(gh, look, { colors: Object.assign({}, look.colors), seed: 7919 + (id | 0) }); } finally { Math.random = was; }
  gh.look = look; Object.assign(G, { gh, rig: gh.rig, c, w, C, fresh: true });
}
/** every step (a round's, in its gate too; ?hubtest=echo's): each other player on this depth as a ghost, its body posed
 *  from its frames as E.Hub's Track draws them (a little behind, moving on every frame), faded from half a second of
 *  silence and hidden at 1.5 s, made afresh in a new area (a new depth, a rise). A ghost whose frames its body cannot
 *  take (hubGhostFault) is hidden for half a second and built again: another copy's frame never stops this one */
function hubGhosts(dt) {
  const X = HUB_G.echo, now = X ? X.t : HUB.now;
  if (!X && !(now - HUB_G.at >= .004)) return;   // (a frame's second step: the hub's clock has hardly moved)
  HUB_G.at = now;
  const depth = ED.mode === 'level' && ED.L ? ED.depth : -1, list = X ? hubEchoList() : HUB.others(), seen = new Set();
  for (const o of list) {
    const s = o.s; if (!s || typeof s.a !== 'string' || hubDepth(s.a) !== depth || !hubWord(s.c) || ![s.x, s.y, s.z].every(Number.isFinite)) continue;
    const id = o.id; let G = HUB_G.ghosts.get(id);
    if (!G) HUB_G.ghosts.set(id, G = { id });
    seen.add(id);
    if (G.bad !== undefined && now - G.bad < .5 && now >= G.bad) { G.shown = false; continue; }
    try { hubGhostStep(G, o, s, now); } catch (e) { hubGhostFault(G, e, now); }
  }
  let n = 0;
  for (const [id, G] of HUB_G.ghosts) { if (!seen.has(id)) G.shown = false; else if (G.shown) n++; }
  HUB_G.most = Math.max(HUB_G.most, n);
}
/** one ghost's step: its body (built afresh in a new area, or for a new character or weapon), named, faded and posed */
function hubGhostStep(G, o, s, now) {
  const w = typeof s.w === 'string' ? hubWord(s.w) : null;
  if (!G.rig || G.c !== s.c || G.w !== w || G.a !== s.a) hubGhostBody(G, G.id, s.c, w);
  G.a = s.a; G.name = [...String(o.name == null ? '' : o.name)].slice(0, 12).join(''); G.color = /^#[0-9a-f]{3,8}$/i.test(o.color || '') ? o.color : '#c8c0d8';
  G.fade = o.age <= .5 ? 1 : clamp(1.5 - o.age, 0, 1); G.fd = typeof s.fd === 'number' ? clamp(s.fd, 0, 1) : 1;
  const step = G.fresh ? 0 : clamp(now - G.now, 0, .1); G.now = now; G.fresh = false;
  hubPose(G, s, step); G.shown = G.fade > 0; G.bad = undefined;
}
/** a body posed from a frame: G { gh (the hero it is drawn from: a ghost's stand-in, or with real another player's hero in a
 *  shared world, 98-net.js, whose life, fall and action are told apart), rig, C (his character) }, s the frame as drawn now,
 *  step the seconds since the last. G.rs keeps the state its body wears (a keg in its hands is painted from it) */
function hubPose(G, s, step) {
  const rs = hubRigState(s), gh = G.gh, rig = G.rig, lw = typeof s.lw === 'number' ? clamp(s.lw, 0, 1) : 0, pt = typeof s.pt === 'number' ? clamp(s.pt, 0, 1) : 1;
  gh.x = s.x; gh.y = s.y; gh.z = s.z; gh.potionT = pt < 1 ? (1 - pt) * .8 : 0; gh.dodgeT = rs.dash ? 1 : 0;
  if (!G.real) { gh.dead = rs.pose === 'die'; gh.hp = lw ? (1 - lw) * .35 : 1; gh.act = s.ac ? { rig: { attack: rs.attack || null } } : null; }
  if (s.h && typeof s.h === 'object' && G.C.ghostFields) for (const k of G.C.ghostFields) gh[k] = typeof s.h[k] === 'number' && isFinite(s.h[k]) ? s.h[k] : 0;
  else if (G.C.ghostFields) for (const k of G.C.ghostFields) gh[k] = 0;
  if (rig.o) { rig.o.hunch = lw * .3; rig.o.lean = lw * .12; }
  MOV_sheathe(gh, G, !!rs.bare);   // (both his hands on something, his blade put away: 17-hands.js holdUse, bare)
  rig.update(s.fz ? 0 : step, rs); G.rs = rs;
  if (G.C.ownLayers || s.fz) return;   // (the Wanderer's layers: the flask, the hand to his wound, the cape settling)
  heroLeftArm(gh, step, rs, rs.pose || rs.hurt ? 0 : lw);
  if (MOV_capeFree(G, rs, step, rig) && gh.dodgeT <= 0 && !(rs.attack && rs.attack.phase === 'active')) settleCape(rig, step, rs.hurt ? 1 : clamp(1 - Math.hypot(rs.vx, rs.vy) / 60, 0, 1));
}
/** a ghost that threw (posed or drawn from a frame its body cannot take): hidden, its body dropped (built again from
 *  the next frame, half a second on), one warning a seat */
function hubGhostFault(G, e, now) {
  G.shown = false; G.rig = null; G.bad = now; HUB_G.faults++;
  if (!HUB_G.warned.has(G.id)) { HUB_G.warned.add(G.id); E.warn('ed-hub-ghost-' + G.id, '98-hub.js: a ghost could not be drawn from its frames (' + String((e && e.message) || e).slice(0, 80) + '): hidden'); }
}
/** the ghosts in the world (BUS draw): each body see-through and tinted with its seat's colour, a faint shadow, in the
 *  world's depth order but no part of it: drawn by itself into a canvas of its own and laid into the frame (r.queue, not
 *  r.actor: an actor hides what stands behind it from the hero's x-ray, and a ghost on his spot showed him as his own
 *  silhouette), so nothing picks it and it hides no one. Lit like any body, and under the canvas lighting laid in once
 *  more over the dark (r.queue's emissive: drawn again after the darkness, lighting nothing; the glow mask keeps a wall
 *  or a body in front of it, his own hero too, as it was), so a ghost outside the hero's light still shows, at 3/5 of its
 *  strength in it; not while the glow mask is off (95-perf.js, a slow device: it would cover them). Under GPU lighting it
 *  writes nothing into the info image (lit like what stands behind it, its seat's colour never read as a glow). Its name
 *  over it, with the HUD (hubGhostNames) */
const HUB_CV = { w: 256, h: 256, ax: 128, ay: 184 };   // (room for a body at the closest zoom: Dan's raised scythes)
const HUB_GLOW = .3;   // (the share of a ghost laid in again over the dark: with the lit one, half its strength where the light is full)
function hubDrawGhosts(r) {
  if (HUB.mode === 'ghost') { const h = ED.heroes[0]; if (h && h.rig) HUB.drawn(HUB.me, h.x, h.y, h.z || 0); }
  if (!HUB_G.echo && ED.round) hubGhosts(0);   // (posed again for the moment it is drawn: a frame's steps run in a burst at its start)
  const on = [...HUB_G.ghosts.values()].filter(G => G.shown && G.fade > 0 && G.rig), fr = ++HUB_G.frame;
  if (on.length) HUB_G.draws++;
  const glow = !r.gpu && game.lights.on && r.glowMask !== false, lit = glow ? 1 - .5 / (1 - HUB_GLOW) : .5;   // (the two passes together: 1 - (1 - lit) x (1 - HUB_GLOW) = .5; with no glow mask, a glow would cover what stands in front)
  for (const G of on) {
    const rig = G.rig, gh = G.gh, x = rig.x, y = rig.y, z = rig.z || 0, k = G.fade * G.fd;
    G.drawn = { x, y, z, n: HUB_G.draws, at: typeof performance !== 'undefined' ? performance.now() : 0 };
    if (!(G.rs && (G.rs.swim || ((G.rs.hang || G.rs.swing !== undefined) && MOV_pit(ED.L, x, y))))) r.shadow(x, y, 5.5, .3 * k, undefined, ED.L && ED.L.map ? ED.L.map.groundAt(x, y, 4.5, z) : 0);
    if (!r.visible(x, y, z, 60)) continue;
    HUB.drawn(G.id, x, y, z);   // (the ghost where it is drawn, once for both passes)
    let pass = 0;
    r.queue(x, y, z, g => {
      const main = g === r.ctx; if ((!main && r.gpu) || G.rig !== rig) return;   // (GPU lighting's info pass: nothing of the ghost goes into it; a body that threw this frame: hidden)
      const a = g.globalAlpha;
      try {
        const cv = hubGhostPaint(G, rig, gh, r, fr), [sx, sy] = r.w(x, y, z < 0 || (G.rs && G.rs.swing !== undefined) ? z * MOV_tall(r.view) : z);   // (over the void as the hero: MOV_drawZ, 24-moves.js)
        g.globalAlpha = a * k * (!main ? 1 : !glow ? .5 : pass++ ? HUB_GLOW : lit);   // (not the frame: the canvas lighting's glow mask, the ghost's whole shape)
        g.drawImage(cv, Math.round(sx) - HUB_CV.ax, Math.round(sy) - HUB_CV.ay);
      } catch (e) { hubGhostFault(G, e, G.now); } finally { g.globalAlpha = a; }
    }, { bias: -.05, emissive: glow });   // (behind a body on the same spot: his own hero, where every seat begins)
  }
  if (on.length && !UI.hideHud) hubGhostNames(r, on);
}
/** a ghost's body in its own canvas, once a frame (the lit pass and the glow's take the same): drawn plain, then 45% of
 *  its seat's colour over its own shading */
function hubGhostPaint(G, rig, gh, r, fr) {
  const V = HUB_CV; if (G.cvAt === fr && G.cv) return G.cv;
  const cv = G.cv || (G.cv = E.mkCanvas(V.w, V.h)), c = G.cg || (G.cg = E.ctx2d(cv));
  G.cvAt = -1; c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.clearRect(0, 0, V.w, V.h); c._c = null;
  try {
    const W = DWN_look({ rigState: G.rs, x: rig.x, y: rig.y, z: rig.z || 0 }, r.view); if (W && W.alpha === 0) { G.cvAt = fr; return cv; } rig.draw(c, V.ax, V.ay, W ? W.view : r.view); if (W && W.cut) W.cut(c, V.ax, V.ay, rig.z || 0); drawFlask(gh, c, V.ax, V.ay, r.view); G.keg = MOV_paintHeld(c, rig, V.ax, V.ay, r.view, G.rs, G.C.head); MOV_paintVoid(c, rig, V.ax, V.ay, r.view, G.rs);   // (a keg in its hands, the rope it swings on; under a lip, what the floor hides: 24-moves.js; on his way down, what the ring's rim does: 58-way-down.js)
    c.globalCompositeOperation = 'source-atop'; c.globalAlpha = .45; c.fillStyle = G.color; c.fillRect(0, 0, V.w, V.h);
  } finally { c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c._c = null; }
  G.cvAt = fr; return cv;
}
/** the ghosts' names (an overlay, with the HUD): over each body, in its seat's colour, the nearest the camera first and
 *  each further one moved a row up or down off the names already placed; faded out within a few steps of the hero (every
 *  seat starts and rises on his spot: a name there read as his own), under its feet where over its head it would lie
 *  across his body (dimmed there, where neither is free), kept below the round's clock and chips (HUB_G.band, the frame
 *  before's) and off the minimap */
function hubGhostNames(r, on) {
  const h = ED.hero, nf = UI_tf({ align: 'center', outline: '#0c0818' }), lh = E.font.lineHeight(nf) + 1, zm = (r.view && r.view.zoom) || 1, F = UI.frame;
  const meets = (b, q) => !!q && b[0] < q[2] && b[2] > q[0] && b[1] < q[3] && b[3] > q[1];
  let hb = null;
  if (h && h.rig) { const [fx, fy] = r.w(h.x, h.y, h.z || 0), [, ty] = r.w(h.x, h.y, (h.z || 0) + (characterOf(h).head || 26) * ((h.rig.o && h.rig.o.size) || 1)); hb = [fx - 9 * zm, Math.min(ty, fy) - 2, fx + 9 * zm, fy + 2]; }
  const fw = r.W - (F.l || 0) - (F.r || 0), M = HUD_map(fw), fl = F.l || 0, ft = F.t || 0, mm = ED.L && M[2] && !game.input.down('map') ? [fl + M[0] - 1, ft + M[1] - 1, fl + M[0] + M[2] + 1, ft + M[1] + M[3] + 1] : null;
  const P = HUD_pan(), pn = P ? [fl + P.l, 0, fl + P.r, ft + P.b] : null;   // (52in1's scores)
  const lo = ED.round ? HUB_G.band : 0, names = [];
  for (const G of on) {
    const R = G.rig, gz = R.z || 0; if (!G.name || !r.visible(R.x, R.y, gz, 20, 40, 40)) continue;
    const near = h ? Math.hypot(R.x - h.x, R.y - h.y, gz - (h.z || 0)) : Infinity, al = clamp(G.fade * 1.4, 0, 1) * clamp((near - 10) / 14, 0, 1);
    if (al <= .02) continue;
    const [sx, sy] = r.w(R.x, R.y, gz + (G.C.head || 26) * ((R.o && R.o.size) || 1) + 6), w = E.font.width(G.name, nf), x0 = Math.round(sx) - Math.ceil(w / 2) - 1;
    names.push({ s: G.name, c: E.shade(G.color, .35), al, x: Math.round(sx), y: Math.round(sy) - 8, x0, x1: x0 + w + 2, foot: r.w(R.x, R.y, gz)[1] });
  }
  names.sort((a, b) => b.foot - a.foot);
  const placed = [];
  for (const N of names) {
    let y0 = Math.max(N.y, lo);
    for (const q of [pn, mm]) if (meets([N.x0, y0, N.x1, y0 + lh], q)) y0 = q[3] + 1;
    // a ghost standing just in front of the hero: its name would lie across his legs, so it goes under its feet
    const under = Math.round(N.foot) + 3;
    if (meets([N.x0, y0, N.x1, y0 + lh], hb) && under >= lo && ![hb, mm].some(q => meets([N.x0, under, N.x1, under + lh], q))) y0 = under;
    N.y = y0;
    for (const k of [0, -1, 1, -2, 2, 3]) { const t = y0 + k * lh, b = [N.x0, t, N.x1, t + lh]; if (t >= lo && !meets(b, mm) && !meets(b, pn) && !placed.some(q => meets(b, q))) { N.y = t; break; } }
    placed.push(N.box = [N.x0, N.y, N.x1, N.y + lh]);
  }
  if (names.length) r.overlay(g => {
    const clip = out => { g.save(); g.beginPath(); if (out) g.rect(-8, -8, r.W + 16, r.H + 16); g.rect(hb[0], hb[1], hb[2] - hb[0], hb[3] - hb[1]); g.clip('evenodd'); g._c = null; };
    for (const N of names) {
      const say = a => px.blend(g, a, 'normal', () => E.font.text(g, N.s, N.x, N.y, N.c, nf));
      if (!meets(N.box, hb)) { say(N.al); continue; }
      try { clip(true); say(N.al); } finally { g.restore(); g._c = null; }
      try { clip(false); say(N.al * .3); } finally { g.restore(); g._c = null; }   // (across his body: faint)
    }
  });
}
/** ?hubtest=echo, outside a session: the hero's own frames, 30 a second on the world's clock, through JSON as a hub
 *  carries them, into an E.Hub.Track read a second behind: his ghost follows him, for filmstrips and tests */
function hubEchoStep(dt) {
  const X = HUB_G.echo; X.t += dt;
  for (let k = X.pace.due(X.t); k > 0; k--) { const f = hubFrame({ bytes: 16320, n: ++X.n, t: X.t }); if (f) X.track.push(X.t, JSON.parse(JSON.stringify(f)), X.t, X.n); }
  hubGhosts(dt);
}
function hubEchoList() { const X = HUB_G.echo, s = X.track.view(X.t - .9); return s ? [{ id: 1, name: TX('round.echo'), color: HUB_ECHO_COLOR, s, age: 0 }] : []; }
if (HUB_ECHO) { HUB_G.echo = { t: 0, n: 0, pace: new E.Hub.Pace(30, 30), track: new E.Hub.Track({ delay: .1, area: 'a', angles: ['f', 'braceDir', 'hitFrom', 'joltFrom'], snap: 64 }) }; BUS.on('step', e => hubEchoStep(e.dt)); }
/** the ghosts as tests read them: [{ id, name, character, a, x, y, z, fade, drawn }], and how many were seen at once */
const hubGhostList = () => [...HUB_G.ghosts.values()].filter(G => G.shown).map(G => ({ id: G.id, name: G.name, character: G.c, body: G.rig && G.rig.constructor.name, a: G.a, x: G.rig.x, y: G.rig.y, z: G.rig.z, at: G.now, fade: G.fade, drawn: G.drawn || null, gh: G.gh, rs: G.rs || null, keg: G.keg || null, cv: G.cv || null }));   // (rs: the state its body wears; keg: where its painting has a keg in its hands, cv that painting: 24-moves.js)
const hubGhostStats = () => ({ most: HUB_G.most, draws: HUB_G.draws, shown: hubGhostList().length, faults: HUB_G.faults });
/** a round's time as m:ss.t (5:42.3), in the player's digits and decimal mark */
const hubClock = s => { const t = Math.max(0, Math.floor(s * 10 + 1e-6)); return NUM(Math.floor(t / 600)) + ':' + E.lang.num((t % 600) / 10, { minimumIntegerDigits: 2, minimumFractionDigits: 1, maximumFractionDigits: 1, useGrouping: false }); };
/** each seat's mark on its chip in a ghost race (in HUB.players' order; '' in parallel, or for a seat gone or unheard
 *  for 3 s): '✓' once its result is in (the others' from their newest frame's ok), else the depth it is on, '▼3' */
function hubMarks() {
  const R0 = ED.round, now = HUB.now;
  return HUB.players.map(p => {
    if (HUB.mode !== 'ghost' || p.left || !R0) return '';
    const tr = p.id === HUB.me ? null : HUB.track(p.id), L = tr && tr.last, heard = !!(L && L.s && now - tr.heard <= 3), d = p.id === HUB.me ? ED.depth : heard ? hubDepth(L.s.a) : 0;
    return (p.id === HUB.me ? R0.done && !R0.timeUp : heard && L.s.ok === 1) ? '✓' : d > 0 ? '▼' + NUM(d) : '';
  });
}
/** the 3-2-1 (a number a second), then GO for most of a second, huge in the middle of the screen; where its foot would
 *  pass room (a moment's goal goes under it, clear of the skill bar) a little higher, then smaller; narrower than the
 *  screen. Returns the bottom of where it is drawn (what is under it goes there, drawn or not) */
function hubCount(g, r, room = Infinity, y1 = Math.round(r.H * .56), lift = 16, cx = Math.round(r.W / 2)) {
  const now = HUB.now, W = r.W, B = UI.card && UI.cardT > 0 && !UI.hideHud && UI.cardBox, low = !!B && (E.lang.big || B.y1 > y1), y0 = low ? Math.max(y1, B.y1 + 3) : y1;   // (under the depth's card, where its rules reach that far)
  const cd = HUB.phase === 'countdown' && now < 0 && now > -3.5, go = !cd && now >= 0 && now < .8, s = go ? CAPS(TX('round.go')) : NUM(cd ? Math.ceil(-now) : 3);
  const tall = k => HUD_numH(s, k);
  let k = 6, y = y0; while (k > 2 && E.font.width(s, { scale: k }) > W - 16) k--;
  if (y + tall(k) > room) y = Math.max(y0 - (low ? 0 : lift), Math.round(room - tall(k)));
  while (k > 2 && y + tall(k) > room) k--;
  if (cd || go) E.font.title(g, s, cx, y - UI_nm(s, { scale: k }), { scale: k, colors: go ? ['#e8fff0', '#8fe3a0', '#2a9a5a'] : ['#fff6c8', '#ffd36a', '#e07a2a'], outline: '#1a0c10', depth: Math.ceil(k / 2), depthColor: go ? '#14402a' : '#6a2a1a', align: 'center' });
  return y + tall(k);
}
/** the round's HUD over the world: the clock, the 3-2-1 and GO, a rise's count, the seats' chips, the banner once this
 *  copy is done (in the HUD's frame, under the panels); a moment's own (momentHud) in a round of moments */
function hubDraw(r) { HUD_pass(r, null, hubHud); }
function hubHud(g, r) {
  const R0 = ED.round, h = ED.hero, now = HUB.now, W = r.W, H = r.H, cx = Math.round(W / 2), B = ED.boss, O = { align: 'center', shadow: '#05040a', outline: '#0c0818' };
  if (R0.moment) return momentHud(g, r);
  if (PTY.vs) return hubVersusHud(g, r);
  if (HUB.local && hubPanelShown()) hubPanelStand();
  const top = 8 + HUD_under() + (B && B.alive && !B.dormant ? 20 : 0);
  hubCount(g, r, E.lang.big && UI.barTop ? UI.barTop - 3 : undefined);   // (GO in taller letters clear of the skill bar)
  // the clock: the round's time (frozen once done), in the last minute the time left ("0:59.3 left"), amber
  if (now >= 0) {
    const left = HUB.limit - now, last = HUB.limit > 0 && left <= 60 && !R0.done;
    UI_say(g, last ? CAPS(TX('round.left', { time: hubClock(left) })) : hubClock(R0.done ? R0.stop : now), cx, top, last ? '#ffb347' : '#fff2c4', O);
  }
  // one chip a seat (with others in the round): its colour, its name from the hub (text, never HTML), greyed once gone;
  // in a ghost race the depth each is on (▼3: this copy's own, the others' from their newest frame), a ✓ once its result
  // is in; in the gap the boss bar keeps, between the place's name (top left: UI.hudLeftW) and the minimap. A row that
  // does not fit takes the tiny font, then shorter names, then two rows (a ghost race, whose depths take room: two rows
  // before a name is cut)
  const P = HUB.players, up = UI_up(); let band = top + (now >= 0 ? E.font.lineHeight() : 0);   // (up: the clock's row taller, in a language of taller letters: the seats' stand lower by it)
  if (P.length > 1) {
    const [lx, rx] = HUD_gap(W, top + 11, 5 + (UI.hudLeftW || 0) + 6), room = rx - lx, ghost = HUB.mode === 'ghost';
    const deep = hubMarks();
    const lay = (font, cut) => P.map((p, i) => { const s = [...String(p.name)].slice(0, cut).join(''), d = deep[i], nw = E.font.width(s, font); return { p, s, d, nw, w: 9 + nw + (d ? 3 + E.font.width(d, font) : 0) }; }), wide = row => row.reduce((a, c) => a + c.w, -3);
    const half = Math.ceil(P.length / 2), fits = (cs, two) => two ? Math.max(wide(cs.slice(0, half)), wide(cs.slice(half))) <= room : wide(cs) <= room;
    let font = {}, chips = lay(font, 12), two = false, cut = 12;
    if (!fits(chips)) { font = { font: 'tiny' }; for ([cut, two] of ghost ? [[12, false], [12, true], [8, true], [6, true]] : [[12, false], [8, false], [6, false], [6, true]]) if (fits(chips = lay(font, cut), two)) break; }
    const rows = two ? [chips.slice(0, half), chips.slice(half)] : [chips], tiny = !!font.font, lh = E.font.lineHeight(font) + 1;
    rows.forEach((row, i) => {
      let x = Math.round(clamp(cx - wide(row) / 2, lx, Math.max(lx, rx - wide(row)))); const y = top + 11 + up + i * lh;
      for (const { p, s, d, nw, w } of row) {
        const gone = !!p.left, tf = Object.assign({ shadow: '#05040a', outline: false }, font);
        px.rect(g, x, y + (tiny ? 1 : 2) + (E.font.covers(s, tf) ? 0 : UI_px(tf)), 4, 4, gone ? '#4a4558' : p.color || '#c8c0d8');
        UI_say(g, s, x + 6, y - UI_nm(s, tf), gone ? '#6a6478' : p.id === HUB.me ? '#ffffff' : '#c8c0d8', tf);
        if (d) UI_say(g, d, x + 9 + nw, y - UI_nm(d, tf), d === '✓' ? '#8fe3a0' : '#ffd36a', tf);
        x += w;
      }
    });
    band = top + 11 + up + rows.length * lh;
  }
  HUB_G.band = (UI.frame.t || 0) + band + 1;   // (the ghosts' names keep below it: hubGhostNames, the next frame)
  // a fall: the count to the rise
  if (h && h.dead && !R0.done && !h.net) { const n = Math.ceil(ROUND_RISE - (wallClock() - (h.deadAt || 0))); if (n > 0) UI_say(g, CAPS(TX('round.rising', { count: n })), cx, Math.max(Math.round(H * .3), E.lang.big ? 32 + UI_up() + HUD_under() + 2 * UI_lh(10) : 0), '#ffd36a', O); }   // (under the notices' first two rows, where they are taller)
  // this copy is done: how it ended, the time, and that the others still play
  if (R0.done) {
    const parts = R0.timeUp ? [CAPS(TX('round.time')), CAPS(TX('round.depth', { depth: NUM(ED.depth) }))]
      : [CAPS(R0.boss ? TX('round.finished') : TX('round.finished_depth', { depth: NUM(ED.depth) })), hubClock(R0.at)].concat(P.filter(p => !p.left).length > 1 && !HUB.ended && !ED.net ? [CAPS(TX('round.waiting'))] : []);   // (a shared world is done for everyone at once)
    hubBanner(g, r, parts);
  }
}
/** the band across the screen once this copy is done: its parts on one line, or a line each (clear of the minimap, where it
 *  stands beside it). Over his head, or under the ring he leaps into (58-way-down.js), where he would turn over behind it */
function hubBanner(g, r, parts, color = '#ffd36a') {
  const y = Math.round(r.H * (NT_clear() < 1 ? .67 : .3)), one = parts.join('  •  '), lh = E.font.lineHeight(), [gl, gr] = HUD_gap(r.W, y, 6), rows = E.font.width(one) <= Math.min(r.W - 12, 2 * Math.min(r.W / 2 - gl, gr - r.W / 2)) ? [one] : parts;
  px.blend(g, .7, 'normal', () => px.rect(g, 0, y - 4, r.W, rows.length * lh + 7, '#05040a'));
  rows.forEach((s, i) => UI_say(g, s, Math.round(r.W / 2), y + i * lh, color, { align: 'center', shadow: '#05040a', outline: '#0c0818' }));
}
/** a shared world's versus (87-versus.js draws its own clock and scores): the 3-2-1 and GO, and once it is over who has won */
function hubVersusHud(g, r) {
  hubCount(g, r); const o = PTY.vs.over; if (!ED.round.done || !o) return;
  const who = CAPS(o.won ? TX('versus.result.winner', { name: seatName(o.won) }) : TX('versus.result.draw'));
  hubBanner(g, r, o.why === 'time' ? [CAPS(TX('round.time')), who] : [who], o.won ? seatColor(o.won) : undefined);
}
/* ---------- a moment (Part F): its rules each step, its end, its HUD ---------- */
/** a moment each step (91-attract.js sceneScene.update, after the world's): nothing before GO or once this copy's result
 *  is in; a fall fails it; the waystone (0.7 s on it), its boss's fall, its blasts (foes slain by kegs he set off:
 *  91-reel.js) or its tosses (foes slain by kegs he threw and by those they set off: 24-moves.js) clear it as the spec's
 *  win says. A thrown foe hitting the pack and a giant brought down from above count in 91a-show-fights.js. At the limit a moment to survive is cleared, any other failed */
function momentStep(c) {
  const R0 = ED.round, h = ED.hero; if (!R0 || !R0.moment || R0.done || !HUB.playing || !c || !c.S.moment) return;
  const M = c.S.moment, win = String(M.win || ''), L0 = ED.L;
  // Keep the best approach even if the last hit pushed the player away. The final point requires the actual clear.
  if (win === 'waystone' && L0 && L0.exit && h) {
    const d = Math.hypot(h.x - L0.exit.x, h.y - L0.exit.y);
    if (R0.away === undefined) R0.away = Math.max(1, d);
    R0.best = Math.max(R0.best, Math.floor(100 * (1 - d / R0.away)));
  } else if (win === 'boss' && c.boss) R0.best = Math.max(R0.best, Math.floor(100 * (1 - c.boss.hp / c.boss.maxHp)));
  if (!h || h.dead || !h.alive) return momentEnd(false);
  if (win === 'waystone' && L0 && L0.exit && L0.exitT > .7) { sfx('portal'); SCN_ascend(h); return momentEnd(true); }
  if (win === 'boss' && c.bossAt) return momentEnd(true);
  if (win.startsWith('blasts:') && c.blasts >= +win.slice(7)) return momentEnd(true);
  if (win.startsWith('tosses:') && MOV.tossKills >= +win.slice(7)) return momentEnd(true);   // (foes slain by the kegs he threw: 24-moves.js)
  if (win.startsWith('bowled:') && c.bowled >= +win.slice(7)) return momentEnd(true);
  if (win === 'topple' && c.climb >= 1 + TUNE.bossStabs) return momentEnd(true);
  if (HUB.limit > 0 && HUB.now >= HUB.limit) return momentEnd(M.verb === 'survive');
}
// The hub ranks even a failed attempt. A player who reached the stone still has to stay there, and the boss must fall.
function momentResult(won) {
  const r = ED.round, c = ED.staged, M = REG.scene[r.moment]?.moment, win = M?.win || '';
  let target = 100, best = r.best, label = TX(win === 'boss' ? 'round.damage' : 'round.approach');
  if (win.startsWith('blasts:') || win.startsWith('tosses:')) {
    best = win.startsWith('tosses:') ? MOV.tossKills : c?.blasts; target = +win.slice(7); label = TX('round.stat.kills');
  } else if (win.startsWith('bowled:')) {
    best = c?.bowled; target = +win.slice(7); label = TX('moment.over_the_brink.label');
  } else if (win === 'topple') {
    best = c?.climb; target = TUNE.bossStabs + 1; label = TX('moment.break_the_crown.label');
  } else if (M?.verb === 'survive') {
    target = HUB.limit > 0 ? HUB.limit : M.secs; best = Math.floor(Math.max(0, HUB.now)); label = TX('round.seconds');
    if (won) return { won, score: Math.min(target, best), target, label };   // (the hub may call time early: held out, but only for the seconds played)
  }
  return { won, score: won ? target : clamp(best || 0, 0, Math.max(0, target - 1)), target, label };
}
/** Use has no effect after the result. Drop the key over a knee, the line and the touch button at once
 *  and after each further step of the world, which can offer the next foe or a leap off the King. */
function momentNoUse(h) {
  if (h) h.exeCur = h.HND_u = null;
  UI.prompt = UI.promptVerb = UI.promptFn = null;
}
/** this copy's moment is over: cleared or failed, its result sent once (E.Hub puts the hub's clock in as
 *  its time), the hero untouchable and the clock stopped; the world runs on, the presses that act in it dropped (hubLevel),
 *  and the waystone of a boss he slew wakes with no word (as at the Descent's finish: the band says it all) */
function momentEnd(won) {
  const R0 = ED.round, h = ED.hero, L0 = ED.L; if (!R0 || R0.done) return;
  R0.done = true; R0.won = !!won; R0.at = R0.stop = Math.max(0, HUB.limit > 0 ? Math.min(HUB.now, HUB.limit) : HUB.now);
  momentNoUse(h); touchLook();   // (the touch buttons were last updated before the winning blow)
  HUB.result(momentResult(R0.won));
  if (h) h.inv = 1e9;
  if (R0.won && L0 && L0.exit && L0.rec && L0.rec.boss) L0.exit.open = true;
  sfx(R0.won ? 'chime' : 'blip');
}
/** a moment's goal in the player's language (moment.<id with _>.goal, 91-reel.lines.json; in English its hub:moment
 *  tag's GOAL word for word): its {count} the number of foes it asks for, or its seconds */
function momentGoal(id) {
  const M = REG.scene[id] && REG.scene[id].moment, w = String((M && M.win) || '');
  return TX('moment.' + id.replace(/-/g, '_') + '.goal', { count: w.startsWith('blasts:') || w.startsWith('tosses:') || w.startsWith('bowled:') ? +w.slice(7) : M ? M.secs : 0 });
}
/** the seconds of a moment as its clock shows them, counting down (0:24.3) */
const momentLeft = () => Math.max(0, HUB.limit - Math.max(0, HUB.now));
/** a moment's HUD: the 3-2-1 and GO, its goal under them until 2 s after GO; top centre the time left (amber in its last
 *  5 s) and, for a count, how far it is (2 of 6 blown up, never past its goal); once this copy is done a band, CLEARED or
 *  FAILED, and that the others still play, under him (above a boss's name card shown low). Rows in the player's
 *  language: taller where the device's letters are (UI_lh, UI_bh) */
function momentHud(g, r) {
  const R0 = ED.round, c = ED.staged, M = c && c.S && c.S.moment, now = HUB.now, W = r.W, H = r.H, cx = Math.round(W / 2), B = ED.boss, O = { align: 'center', shadow: '#05040a', outline: '#0c0818' };
  const top = 8 + HUD_under() + (B && B.alive && !B.dormant ? 20 : 0), lh = UI_lh(E.font.lineHeight());
  const C = BOS_card, low = !!(C && C.low && C.top !== undefined && game.real - C.t0 <= 3.8);   // (a boss's name card shown low, 36-bosses.js BOS_drawCard: a boss waking at GO)
  // the 3-2-1 and, under it from the card to 2 s after GO, the goal, the two clear of the skill bar (the count smaller
  // where they would not fit: a language whose letters are taller); the goal steps aside for a boss's name card shown
  // low (it names him, where the goal would be)
  const show = M && now < 2 && !R0.done, goal = show ? CAPS(momentGoal(R0.moment)) : '', gh = show ? E.font.wrap(goal, W - 24).length * E.font.lineHeight() : 0;
  const pr = UI.overBar !== undefined && (String((M && M.win) || '').startsWith('tosses:') || (!MOV.off && !!UI.prompt));   // (the prompt's line kept clear: the keg toss's Lift the keg shows from its first second, and a prompt may show in any moment; with ?moves=off only in a moment won by throws, the others as before Part G)
  // The three short starts put a hand, a knee or a turn directly under GO. Give the countdown the open space
  // below the clock and its hint instead. Keep the goal below the action and above the controls.
  const quick = c && (c.S.take || c.S.clip?.plan === 'hands');
  // On a short picture the King's head is just under the clock. Give his cue a line with the goal.
  const heave = M?.win?.startsWith('bowled:');
  const below = H < 300 && (M?.win === 'topple' || (heave && HUD_under() > 0));
  const room = Math.min(UI.barTop ?? H - 24, pr ? UI.overBar - 1 : Infinity) - 3 - gh - (below ? lh : 0);
  let foot;
  if (quick) {
    // On a wide picture the King rises from the left and the raised husk crosses
    // the centre. Use the space to the right, still short of the little map.
    const wide = W > H && W >= 320;
    const x = wide && heave ? cx + Math.min(94, Math.round(W * .17)) :
      wide && M.win === 'topple' ? cx + Math.min(120, Math.round(W * .21)) : cx;
    hubCount(g, r, Math.round(H * .29), Math.max(top + 2 * lh + 3, Math.round(H * .15)), 0, x);
    foot = Math.min(room, Math.round(H * .75));
  } else foot = low ? hubCount(g, r, C.top - 3, Math.round(H * .22)) : hubCount(g, r, room);
  if (show && !low) { const a = now < 1.5 ? 1 : clamp((2 - now) / .5, 0, 1); px.blend(g, a, 'normal', () => E.font.text(g, goal, cx, foot, '#fff2c4', Object.assign({ wrap: W - 24 }, O))); }
  // the time left, counting down from the moment's seconds; frozen once done
  let y = top;
  if (now >= 0 || HUB.phase === 'countdown') {
    const left = R0.done ? Math.max(0, HUB.limit - R0.stop) : momentLeft(), last = !R0.done && now >= 0 && left <= 5;
    UI_say(g, hubClock(left), cx, y, last ? '#ffb347' : '#fff2c4', O); y += lh;
  }
  // a count's progress: foes blown up
  const win = String((M && M.win) || '');
  const tossed = win.startsWith('tosses:');
  if (M && (win.startsWith('blasts:') || tossed) && now >= 0) { const N = +win.slice(7), k = Math.min((tossed ? MOV.tossKills : c.blasts) || 0, N); UI_say(g, CAPS(TX(tossed ? 'moment.keg_toss.progress' : 'moment.powder_vaults.progress', { count: k, goal: NUM(N) })), cx, y, k >= N ? '#8fe3a0' : '#ffd36a', O); y += lh; }   // (one keg's blast may slay more than he still needs: the count stops at its goal)
  if (M && now >= 0 && (win.startsWith('bowled:') || win === 'topple')) {
    const line = SFG_hint(c, win, R0.done);
    if (line) {
      UI_say(g, CAPS(line), cx, below ? foot + gh + 1 : y, R0.won ? '#8fe3a0' : '#ffd36a', O);
      if (!below) y += lh;
    }
  }
  HUB_G.band = (UI.frame.t || 0) + y + 1;
  // this copy is done: CLEARED or FAILED, and that the others still play
  if (R0.done) {
    const parts = [CAPS(TX(R0.won ? 'round.cleared' : 'round.failed'))].concat(HUB.players.filter(p => !p.left).length > 1 && !HUB.ended ? [CAPS(TX('round.waiting'))] : []);
    const one = parts.join('  •  '), rows = E.font.width(one) <= W - 12 ? [one] : parts, bh = UI_bh(lh);
    let by = Math.round(Math.min(H * (NT_clear() < 1 ? .7 : .64), (UI.overBar !== undefined ? UI.overBar : H - 50) - rows.length * bh - 8));   // (under him, and under the ring he leaps into; over the skill bar's notices; a boss's name card shown high holds the top)
    if (low) by = Math.min(by, C.top - 4 - rows.length * bh);   // (and over one shown low)
    px.blend(g, .7, 'normal', () => px.rect(g, 0, by - 4, W, rows.length * bh + 7, '#05040a'));
    rows.forEach((s, i) => UI_say(g, s, cx, by + i * bh, R0.won ? '#8fe3a0' : '#ff8a6a', O));
  }
}

/** a place of the round is built (a depth, by 'levelStart'; the Proving Grounds, which say nothing: 98-net.js netEnter): its start as a number, and
 *  after the first the hub hears ready, with no key (the boot and the scenes run on the page's frames, so a page hidden from its load readies
 *  once it is first shown) */
function hubBuilt(L0) {
  const R0 = ED.round; if (!R0 || R0.moment) return;   // (a moment readies once its hero stands: 91-attract.js)
  R0.foes0 = Math.max(1, ED.foes.filter(m => m.alive && m.team === 'foe').length);
  R0.fps[L0.depth] = hubFingerprint(false);
  if (!R0.fp) { R0.fp = hubFingerprint(true); HUB.ready(); }
}
/** the start of play, told to 52in1 once a page: its catalogue's optional signal (the head's hub:play-start; D248), which times a game's start
 *  on the wall for a player who allows it, and nobody hears elsewhere. It is the first step in which a player's own hero is free to act: landed
 *  from his arrival, no panel open, versus' 3-2-1 over. Never the title or the gallery, a clip or ?noui (pictures), the autopilot's play, nor a
 *  session, whose start is HUB.ready()'s */
let hubPlayed = false;
function hubPlaying() {
  if (hubPlayed || HUB.active || ED.demo || ED.staged || UI.modal || UI_bare() || !['town', 'level', 'proving'].includes(ED.mode) || (PTY.vs && PTY.vs.ready > 0)) return;
  if (!ED.heroes.some(h => !h.bot && h.alive && !h.act)) return;
  hubPlayed = true; if (typeof window.dispatchEvent === 'function' && typeof Event === 'function') window.dispatchEvent(new Event('52in1:playing'));
}
BUS.on('step', hubPlaying);
// the round's listeners (scope 'global': BUS.clear('level') runs at every depth's enter)
BUS.on('levelStart', e => hubBuilt(e.L));
BUS.on('kill', e => { if (ED.round && e.tgt && e.tgt.team === 'foe') ED.round.kills++; });
BUS.on('bossDown', e => {
  const R0 = ED.round, c = ED.staged, h = ED.hero; if (!R0 || R0.done || PTY.vs) return;   // (a wave's boss ends no versus)
  if (!R0.moment) { if (ED.depth === HUB_GOAL) hubFinish(); return; }
  if (c && c.moment && c.S.moment.win === 'boss' && e.m === c.boss && HUB.playing && h && h.alive && !h.dead) momentEnd(true);   // (as he falls, before the depth wakes its waystone with a word: momentStep is the net)
});
BUS.on('levelClear', e => { if (ED.round && !ED.round.done && !ED.round.moment && ED.depth === HUB_GOAL && !(e.L.rec && e.L.rec.boss)) hubFinish(); });
BUS.on('draw', e => { if (ED.round || HUB_ECHO) hubDrawGhosts(e.r); if (ED.round && !UI.hideHud) hubDraw(e.r); });
BUS.on('minimap', e => {   // the others on this depth on the minimap: a dot in each seat's colour, where his ghost is drawn
  if (!ED.round && !HUB_ECHO) return;
  for (const G of HUB_G.ghosts.values()) { if (!G.shown || !G.rig || !(G.fade > 0)) continue; const q = e.at(G.rig.x, G.rig.y); if (e.inside(q)) px.rect(e.g, Math.round(q[0]) - 1, Math.round(q[1]) - 1, 2, 2, G.color); }
});
HUB.on('start', () => { if ((ED.mode === 'level' || ED.mode === 'proving') && ED.L) playSong(PTY.vs ? 'deep2' : ED.L.theme.music || 'deep'); });
HUB.on('play', () => {
  const R0 = ED.round, h = ED.hero; if (!R0) return; sfx('chime');
  if (HUB_TEST.has('bot') && ED.net && HUB.local) for (const q of ED.heroes) botOn(q, true);   // (a shared world offline: every seat's)
  else if (HUB_TEST.has('bot') && h && !h.net) { botOn(h, true); const S = R0.moment && REG.scene[R0.moment]; if (S && S.moment && S.moment.win === 'waystone') h.bot.leave = true; }   // (a moment to reach the waystone: straight there)
});
HUB.on('time-up', () => {
  const R0 = ED.round, h = ED.hero; if (!R0 || R0.done) return;
  if (R0.moment) { const S = REG.scene[R0.moment]; R0.timeUp = true; momentEnd(!!(S && S.moment && S.moment.verb === 'survive' && h && h.alive && !h.dead)); return; }   // (in the same task as the hub's time-up)
  R0.done = true; R0.timeUp = true; R0.stop = Math.min(HUB.now, HUB.limit || HUB.now); if (h) h.inv = 1e9;
  if (PTY.vs && !PTY.vs.over) VS_finish('time');   // (its own clock had not run out: a host too slow to play it all. Every copy has the table)
});
