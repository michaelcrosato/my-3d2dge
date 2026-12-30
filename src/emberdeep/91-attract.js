/* =============================================================================
 * SCENES AND THE ATTRACT MODE (git show c90d6af:docs/HANDOFF-52IN1.md, Part E; DESIGN.md, "Scenes and the attract mode")
 * A SCENE (def('scene', id, spec), the specs in 91-reel.js) opens straight into a part of the game, set up the same way
 * every time, whatever was on screen: a depth (the layout of a fresh hero's first visit), the Lantern Quarter or the
 * Proving Grounds; a hero of its own (character, level, kit, skills); where he stands; what the autopilot does there;
 * how it ends (its time, the waystone, a boss's fall). One engine scene runs them all, `scene`: it wraps the base scene
 * (levelScene, townScene, provingScene: scenes[S.at]) and plays it as usual, around it
 *   - the borrow: the player's hero, depth, switches, difficulty, tuning, boss scars, options, view, yaw and zoom kept
 *     (the hero saved first, from a place he plays in) and put back as the next scene enters (game.hook('enter')),
 *     never saved: a staged run is pristine (the shipped tuning, no overrides, the default difficulty and look, no test
 *     mixes, no scars, the iso view) and saves nothing (ED.demo);
 *   - the cheats of a clip: invulnerable (DEV.god, unless clip.takesHits), unlimited resources, life refilled under half (damage over time
 *     goes round DEV.god), a hop past what blocks him (SCN_cheats), a boss's life paced to fall at 22 to 27 s (SCN_pace);
 *     a clip with plan 'hands' directs the bot from the first step and never hops the hero through a contact.
 *     Each spec asks only for the placers it needs (hands, 17-hands.js). Nothing else is added to a staged depth.
 *     In a show he stands at his place from the first frame (no drop-in: the camera would open on the dark above
 *     it), and the autopilot casts round all he has (h.bot.show, 93-autopilot.js);
 *   - the net: while a scene plays, a game.go to another scene that is not the runner's own is held and warned (the
 *     waystone, the doors, the town portal can't take a staged hero away; ED.L.leaving keeps the first two quiet too).
 * THE ATTRACT MODE (my-game-matrix attr-10s-v3): after ATT.idle (10) seconds without input on the title, no panel open
 * (a panel stops the count: D165, a deviation from the standard's letter),
 * the clips play in registry order and loop, each ending by itself into the next. Any input (a key, a mouse button, a
 * wheel, the mouse moved 4 CSS px, a tap, a pad's button or stick, the touch stick) goes back to the title as it was,
 * the press swallowed (capture listeners on the window, before the engine's: no click lands on CONTINUE; the touch and
 * wheel ones that may stop a scroll are on only while the attract mode is: ATT_arm).
 * window.attract = { clips, play(name) } (99-start.js): a filming tool starts any clip from its first frame, whatever
 * is on screen; play() resolves { clip, how: 'time' | 'stairs' | 'boss' | 'ended' | 'replaced' | 'input', secs } when
 * it ends, within its secs + 4 wall seconds whatever the frame rate (the wall cap: checked each step, on the frame's
 * time, so a recorded session replays it; a timer only where no step has run for a second: a hidden tab, a stall).
 * ?noui (any value, 00-core.js NOUI): while a scene plays only the picture shows (UI_bare(), 60-ui-core.js): the HUD
 * hidden (UI.hideHud), every floating word dropped (below), labels, bubbles, plaques, the talk box, the touch buttons,
 * the demo line and the cursor gone. The title keeps its UI.
 * MOMENTS (Part F; 52in1's round of moments) are scenes too, a spec's moment: { moment: true } (98-hub.js hubJoined, or
 * ?moment=ID offline) runs no cheats, no clip end, no borrow worth the name (no save, nothing put back: the page is
 * loaded afresh for each); the set-up is built from the scene's own seed, the same every round, and the round's numbers
 * choose his stand among the vetted (HUB.rng(id): the same on every copy) and start the combat rolls; the camera and the
 * map are on him and the hub hears ready once he stands; each step after the world's, momentStep (98-hub.js) holds its
 * rules; its clock counts only while the round plays. A moment's blasts are counted here (D169, D170).
 * ============================================================================= */
/** the runner's state. c: the run being played; own: a game.go of the runner's own (the net lets it through); snap: what
 *  the borrow kept (null outside a staged run); held: stray gos held; ends: how each run ended (tests read them) */
const SCN = { c: null, own: false, snap: null, held: 0, ends: [] };
/** the attract mode: idle (seconds on the title before it starts), on (it is playing), i (the clip last started, by
 *  index in clips), clips (the clips' ids in registry order, 99-start.js), pending (a start asked for, not yet entered),
 *  touched (an input since the title last looked: its idle clock starts again) */
const ATT = { idle: 10, on: false, i: -1, clips: [], pending: null, touched: false, pt: null, pad: [], armed: false };
/** in a 52in1 session or a local round (E.Hub's Session, which 98-hub.js joins) the attract mode and window.attract stand aside */
const SCN_hub = () => { const s = E.Hub && E.Hub.session; return !!(s && s.active); };
/** a game.go of the runner's own: the net lets it through */
function SCN_goOwn(name, data, o) { SCN.own = true; try { game.go(name, data, o); } finally { SCN.own = false; } }
/** a play() promise's end, once */
function SCN_settle(t, v, err) { if (!t || t.settled) return; t.settled = true; if (err) t.reject(err); else t.resolve(v); }
/** start the scene id: sceneStart('molten-throne', { fade: 0, ticket, seed, moment }). The set-up runs as it enters (the
 *  next step after a cut, or once a fade is out); a start asked for and not yet entered gives way to this one */
function sceneStart(id, o = {}) {
  if (!Object.hasOwn(REG.scene, id)) throw new Error('no scene "' + id + '"');
  const p = ATT.pending; if (p && p.ticket !== (o.ticket || null)) SCN_settle(p.ticket, { clip: p.id, how: 'replaced', secs: 0 });
  ATT.pending = { id, ticket: o.ticket || null, moment: !!o.moment }; ATT_arm();
  SCN_goOwn('scene', { id, moment: !!o.moment, seed: o.seed, ticket: o.ticket || null }, { fade: o.fade === undefined ? game.fadeTime : o.fade });
}
/* the net: a go away from a staged run that is not the runner's own is held (a clip then ends and the loop goes on) */
{ const go0 = game.go.bind(game);
  game.go = (name, data, o) => {
    const c = ED.staged;
    if (c && !SCN.own && name !== 'scene') {
      SCN.held++; E.warn('scene:go:' + name, 'Emberdeep: game.go("' + name + '") while the scene "' + c.id + '" plays was held: a scene ends by its own rules (91-attract.js)');
      if (!c.moment && !c.done) SCN_end(c, 'ended');
      return;
    }
    return go0(name, data, o);
  };
}

/* ---------- the borrow and the restore ---------- */
/** what the look's options are in a staged run: the defaults (the device's sound, quality, pixels and full screen stay) */
const SCN_LOOK = ['numbers', 'shake', 'labels', 'bars', 'view', 'zoom', 'fullLight', 'hitboxes', 'perfOverlay'];
/** keep the player's hero and settings, once per staged run (a run after a run keeps the first one's): from a place he
 *  plays in, his save first (ED.mode is still the old scene's; ED.demo still false) */
function SCN_borrow() {
  if (SCN.snap) return;
  if (['town', 'level', 'proving'].includes(ED.mode) && !SCN_hub()) saveGame();
  const h = ED.hero;
  SCN.snap = { hero: h && h.alive && !h.dead ? h : null, depth: ED.depth, savedLevel: ED.savedLevel, dev: Object.assign({}, DEV), diff: Object.assign({}, DIFF), tune: Object.assign({}, TUNE),
    scars: Object.assign({}, BOSS_SCARS), opt: Object.assign({}, OPT), hideHud: UI.hideHud, view: game.baseView.id, yaw: game.yaw || 0, zoom: game.zoom, slow: SLOW.raw };
}
/** every staged run starts pristine (none of it saved: assigned, never set through the savers) */
function SCN_pristine(c) {
  const S = c.S, windUp = TUNE.windUp;
  UI.closeAll(); talk.close();
  ED.hero = null;   // (the player's hero is borrowed: nothing below recomputes his stats)
  Object.assign(TUNE, TUNE_DEFAULT);
  for (const k in TUNE_OVR) ovrWrite(k, undefined);   // the registries' own numbers again (TUNE_OVR and its storage untouched)
  tuneApply(TUNE.windUp !== windUp ? undefined : 'scene');
  Object.assign(DIFF, DIFF_DEFAULT, S.diff || null);
  Object.assign(DEV, DEV_DEFAULT, c.moment ? null : { god: !S.clip?.takesHits, resources: true });
  for (const k in BOSS_SCARS) delete BOSS_SCARS[k];
  for (const k of SCN_LOOK) OPT[k] = OPT_DEFAULT[k];
  OPT.zoom = (c.moment && S.moment.zoom) || S.zoom || OPT_DEFAULT.zoom;
  game.setView(S.view || 'iso'); game.rotateView(-(game.yaw || 0));
  ED.savedLevel = null; BOT_RUN.on = false; slowMoReset(1);
  ED.demo = !c.moment; UI.hideHud = NOUI;
  if (NOUI) canvas.style.cursor = 'none';
}
/** put back what the borrow kept, as the next scene (not a scene) enters: the player's hero, his place, switches,
 *  difficulty, tuning (each override written back), scars, options, view, yaw and zoom; what the run left on the screen
 *  goes (notices, the level card) */
function SCN_restore() {
  const s = SCN.snap; SCN.snap = null;
  ED.hero = null;
  Object.assign(TUNE, s.tune); for (const k in TUNE_OVR) ovrWrite(k, TUNE_OVR[k]);
  Object.assign(DIFF, s.diff); Object.assign(DEV, s.dev);
  for (const k in BOSS_SCARS) delete BOSS_SCARS[k]; Object.assign(BOSS_SCARS, s.scars);
  for (const k in OPT) if (!(k in s.opt)) delete OPT[k]; Object.assign(OPT, s.opt);
  slowMoReset(s.slow === undefined ? 1 : s.slow); SLOW.raw = s.slow; tuneApply();
  ED.hero = s.hero; ED.depth = s.depth; ED.savedLevel = s.savedLevel;
  UI.hideHud = s.hideHud; game.setView(s.view); game.rotateView(s.yaw - (game.yaw || 0)); game.setZoom(s.zoom);
  notes.length = 0; NT.top.length = 0; NT.quick.length = 0; NT.picks.length = 0; NT.named.length = 0; UI.card = null; UI.cardT = 0;
  ED.demo = false; ATT.on = false; ATT_arm();
}
game.hook('enter', name => { if (name !== 'scene' && SCN.snap) SCN_restore(); });   // (after the old scene's exit, before the new one's enter)

/* ---------- the set-up ---------- */
/** fn() with the scene's own numbers: Math.random a stream of its seed and the combat rolls (rnd) started again from it,
 *  so the build is the same whatever came before (Math.random put back after; it nests). A 52in1 moment builds from its
 *  own seed too, whatever the round's (its depth, its foes, its hero: every round of it the same, so it is as fair as
 *  the last one measured); the round's numbers choose his stand (HUB.rng(id)) and, once it is set up, start the combat
 *  rolls (HUB.seedOf('rnd:' + id)): every copy the same, each round its own. A shorter cut (S.take) uses the
 *  original take for all four draws, including the hand that deals the equipment. Only the clock changes. */
function SCN_seeded(c, fn) {
  const s = (!c.moment && c.seed !== undefined && c.seed !== null ? +c.seed : c.S.seed !== undefined ? c.S.seed : hashStr('scene:' + c.take)) >>> 0, was = Math.random;
  Math.random = E.rng(s); rnd.reseed(s ^ 0x9e3779b9);
  try { return fn(); } finally { Math.random = was; if (c.moment) rnd.reseed(HUB.seedOf('rnd:' + c.take)); }
}
const SCN_SLOTS = ['weapon', 'helm', 'chest', 'gloves', 'boots', 'cloak', 'legs'];
/** the scene's hero: a new one of its character (no storage read but CHAR's), raised level by level as gainXp raises him,
 *  seven pieces of gear (the same kit at every seed: RNG('scene:' + id)), its named skills slotted in order at their rank
 *  (a cheat: no points spent), the rest spent as the autopilot spends them; full life, ember and potions */
function SCN_hero(H, c) {
  const S = c.S, R = RNG('scene:' + c.take), h = newHero(H.character || 'wanderer');
  for (let l = 1; l < (H.level || 1); l++) { h.level++; h.pts.skill += TUNE.skillPts; h.pts.passive += TUNE.passivePts; }
  if (H.ilvl) { const [lo, hi] = H.rarity || [1, 2]; for (const slot of SCN_SLOTS) h.gear[slot] = makeItem({ kit: true, slot, ilvl: H.ilvl, rarity: R.int(lo, hi), R }); }
  (H.skills || []).forEach((id, i) => { if (!REG.skills[id] || i > 5) return; h.skills[id] = { rank: H.rank || 5 }; h.slots[i] = id; });
  if (H.skills) for (let i = H.skills.length; i < 6; i++) h.slots[i] = null;
  h.maxDepth = H.depth || S.depth || 1;   // (the Proving Grounds take their depth from it)
  h.visits = S.depth ? { [S.depth]: ((!c.moment && S.clip && S.clip.visit) || S.visit || 1) - 1 } : {};   // (the depth's canonical visit: a fresh hero's first; a clip may have its own, its moment another)
  refreshPowers(h); botManage(h); dressHero(h);
  computeStats(h); h.hp = h.maxHp; h.ember = h.maxEmber; h.potions = Math.min(H.potions || h.maxPotions, h.maxPotions);
  return h;
}
/** a hash of a scene's start: the place (cells, floor tags), its foes, things and drops (sorted), the hero (place, level,
 *  life, gear, skills), the view and the zoom. The same whatever came before (tools/ed-reel-test.mjs) */
function SCN_fingerprint() {
  const L0 = ED.L, h = ED.hero; if (!L0) return null;
  const foes = ED.foes.map(m => [m.kind, m.x | 0, m.y | 0, m.maxHp | 0, m.elite | 0, (m.affixes || []).join('+')].join(',')).sort();
  const things = (L0.things || []).filter(t => !t.dead).map(t => [t.kind, t.x | 0, t.y | 0].join(',')).sort();
  const drops = ED.drops.map(d => [d.kind, d.x | 0, d.y | 0, d.item ? d.item.base + ':' + d.item.rarity : d.n | 0].join(',')).sort();
  const o = { depth: L0.depth, seed: L0.rec && L0.rec.seed, cells: L0.cells ? Array.from(L0.cells) : null, tags: L0.tags || null, foes, things, drops, view: game.baseView.id, yaw: game.yaw || 0, zoom: +game.zoom.toFixed(3) };
  if (h) o.hero = [h.character, h.x | 0, h.y | 0, h.level, h.maxHp | 0, SCN_SLOTS.map(k => h.gear[k] ? h.gear[k].base + ':' + h.gear[k].rarity : ''), h.slots, h.slots.map(id => id && h.skills[id] ? h.skills[id].rank : 0)];
  return hashStr(JSON.stringify(o)).toString(16);
}
/** the hero leaves through the waystone: the leap of 58-way-down.js, .7 s of it (a staged hero never goes down: he is gone, and the clip or the moment is over) */
function SCN_ascend(h) { ED.L.leaving = true; DWN_allIn([h], ED.L.exit, () => {}); }
/** the wall cap: a clip ends 'time' once secs + 4 wall seconds have passed, whatever the frame rate. sceneScene.update
 *  checks it each step, on the frame's time (a recorded session's: its replay ends the clip on the same frame); this
 *  timer only where no step has run for a second (a hidden tab, a stall), and never in a recording or a replay */
function SCN_overdue(c) { return wallClock() - c.wall >= c.S.clip.secs + 4; }
function SCN_cap(c) {
  const tick = () => {
    c.timer = 0; if (c.done || SCN.c !== c) return;
    const rec = E.session && (E.session.recording || E.session.replaying);
    if (!rec && wallClock() - c.stepAt >= 1 && SCN_overdue(c)) SCN_end(c, 'time'); else c.timer = setTimeout(tick, 500);
  };
  c.timer = setTimeout(tick, 500);
}
/** a clip's hero stands at his place from its first frame: the base's drop-in (90-scenes.js dropIn, a character's own
 *  arrival) is let go before it has moved him (a fall from 150 lifts the camera over the dark above the depth) */
function SCN_land(h) { if (h.act && h.act.arrives) h.act = null; h.z = 0; h.vz = 0; }

/* ---------- the runner ---------- */
const sceneScene = {
  enter(d = {}) {
    const S = REG.scene[d.id], c = { id: d.id, take: S?.take || d.id, S, moment: !!d.moment, base: null, t: 0, wall: wallClock(), stepAt: wallClock(), ticket: d.ticket || null, seed: d.seed, blasts: 0, exitAt: null, bossAt: null, boss: null, done: false, timer: 0, watch: { g: null, best: 0, t: 0 } };
    SCN.c = c; ED.staged = c; ATT.pending = null; ATT_arm();
    if (!c.moment) { const i = ATT.clips.indexOf(c.id); if (i >= 0) ATT.i = i; ATT.on = true; }
    try {
      if (!S) throw new Error('no scene "' + d.id + '"');
      c.base = scenes[S.at]; if (!c.base) throw new Error('scene "' + d.id + '": no place "' + S.at + '"');
      SCN_borrow(); SCN_pristine(c);   // (the old scene's exit has run: the Gallery has handed back the player's hero)
      SCN_seeded(c, () => {
        const h = ED.hero = SCN_hero(c.moment && S.moment.hero || S.hero, c);
        c.base.enter(Object.assign({}, S.data, S.at === 'level' ? { depth: S.depth } : null, c.moment ? { round: true } : null));
        if (!c.moment) SCN_land(h);
        ED.L.leaving = true;   // the waystone never takes him down, no door of the quarter opens: the scene ends at the waystone itself
        const st = c.moment && S.moment.stand || S.stand, opts = st ? st(ED.L, h) || [] : [];
        const p = (c.moment ? opts[Math.floor(HUB.rng(c.take)() * opts.length)] : opts[0]) || null;   // (a clip's the best; a moment's one of them, by the round's seed: every copy the same, each round its own)
        if (p) { h.x = p.x; h.y = p.y; h.vx = h.vy = 0; if (p.facing !== undefined) h.facing = h.aim = p.facing; }
        c.stand = p; c.stands = opts; const prep = c.moment && S.moment.prep || S.prep; if (prep) prep(ED.L, h, c);
      });
      const h = ED.hero;
      // Keep the small name in its corner. The full card hid the lamp, the first kick and the King on the countdown.
      if (S.clip?.plan === 'hands' || S.take) { UI.card = null; UI.cardT = 0; }
      if (!c.moment) {
        const plan = S.clip.plan || 'fight';
        botOn(h, true); h.bot.show = true; if (plan === 'exit') h.bot.leave = true; if (plan === 'path') h.bot.manual = true;
        if (S.botStep) BUS.on('step', e => { if (ED.staged === c && !c.done && h.bot) S.botStep(c, h, h.bot.input, e.dt); }, 'level');   // (after the autopilot's own thinking: its presses win)
        SCN_cap(c);
      } else {   // a moment: its plan's own presses when the autopilot plays it (?hubtest=bot), then ready (98-hub.js)
        const bs = S.moment.botStep || S.botStep;
        if (bs) BUS.on('step', e => { if (ED.staged === c && ED.round && !ED.round.done && h.bot) bs(c, h, h.bot.input, e.dt); }, 'level');
      }
      c.boss = ED.boss; c.fp = SCN_fingerprint(); game.cam.snap = true;
      if (c.moment) { if (S.moment.frame) lookAfter(h); else game.focus(h.x, h.y, 8); reveal(ED.L, h, Math.round(9 * TUNE.reveal)); HUB.ready(); }   // (the world waits for GO, the camera and the map with it: on him at his stand now)
    } catch (e) {
      game.fail('scene ' + d.id, e); c.done = true; clearTimeout(c.timer); SCN_settle(c.ticket, null, e);
      ED.staged = null; SCN.c = null; ATT.on = false; ATT_arm(); if (NOUI) canvas.style.cursor = ''; SCN_goOwn('title', null, { fade: 0 });
    }
  },
  update(dt) {
    const c = SCN.c; if (!c || !c.base) return;
    const h = ED.hero, clip = !c.moment && c.S.clip; c.stepAt = wallClock();
    if (clip && clip.plan === 'path' && h && h.bot) SCN_path(c, h, dt);
    if (clip && !c.done) SCN_cheats(c, h, dt);
    c.base.update(dt);
    if (c.moment) { momentStep(c); return; }   // (98-hub.js: its rules, its end)
    if (!clip || c.done) return;
    SCN_pace(c, h);
    if (h.dead) { E.warn('scene:dead:' + c.id, 'Emberdeep: the hero of the clip "' + c.id + '" fell (91-attract.js SCN_cheats)'); SCN_end(c, 'ended'); return; }
    const L0 = ED.L;
    if (L0 && L0.exit && L0.exitT > .7 && c.exitAt === null) { c.exitAt = c.t; sfx('portal'); SCN_ascend(h); }
    if (c.exitAt !== null && c.t >= Math.max(15, c.exitAt + .8)) SCN_end(c, 'stairs');
    else if (c.bossAt && wallClock() - c.bossAt >= 3 && c.t >= 15) SCN_end(c, 'boss');
    else if (c.t >= clip.secs || SCN_overdue(c)) SCN_end(c, 'time');   // (its clock, or the wall cap)
  },
  exit() {
    const c = SCN.c; SCN.c = null; if (!c) return;
    if (c.base && c.base.exit) c.base.exit();
    slowMoReset(SLOW.raw === undefined ? SLOW.base : SLOW.raw);
    if (!c.done) { c.done = true; SCN_settle(c.ticket, { clip: c.id, how: 'ended', secs: +(wallClock() - c.wall).toFixed(2) }); }   // (left another way: the loop doesn't go on from here)
    clearTimeout(c.timer); c.timer = 0; ED.staged = null; ATT_arm();
    if (NOUI) canvas.style.cursor = '';   // (the page's own cursor again)
  },
  draw(r) {
    const c = SCN.c; if (!c || !c.base) return;
    c.base.draw(r);
    if (c.moment || UI_bare()) return;
    r.overlay(g => {   // DEMO • PRESS ANY KEY: above the hotbar, clear of the boss bar and the item labels
      const a = .6 + .4 * Math.sin(game.real * 3), y = r.H - 58, dev = ctlDevice();
      px.blend(g, .55, 'normal', () => px.rect(g, 0, y - 3, r.W, 13, '#05040a'));
      px.blend(g, a, 'normal', () => E.font.text(g, CAPS(TXS('scene.demo.title', dev === 'gamepad' ? 'scene.demo.any_button' : dev === 'touch' ? 'scene.demo.tap' : 'scene.demo.any_key')), r.W / 2, y, '#ffd36a', { align: 'center', shadow: '#05040a', outline: '#0c0818' }));
    });
  }
};
/** a run ends, once: its ticket resolves { clip, how, secs }; input goes to the title, a run replaced does nothing more
 *  (the next is on its way), any other end of a clip starts the next clip */
function SCN_end(c, how) {
  if (c.done) return; c.done = true; clearTimeout(c.timer); c.timer = 0;
  const v = { clip: c.id, how, secs: +(wallClock() - c.wall).toFixed(2) };
  SCN.ends.push(Object.assign({ t: +c.t.toFixed(2) }, v)); if (SCN.ends.length > 40) SCN.ends.shift();
  SCN_settle(c.ticket, v);
  if (how === 'input') SCN_goOwn('title');
  else if (how !== 'replaced' && !c.moment) attractNext();
}

/* ---------- the clips' plans and cheats ---------- */
/** a path clip walks its points (S.clip.path(L): [[x, y, pause, faceX, faceY]]) through a flow field (round a solid
 *  thing in the way), standing pause seconds at each facing its face point; at the last he stays, facing its face point.
 *  Nothing is pressed */
function SCN_path(c, h, dt) {
  const I = h.bot.input; I.clear(); I._d = {}; I.worldMove = [0, 0];
  const Pt = c.path || (c.path = c.S.clip.path(ED.L) || []); if (!Pt.length) return;
  const k = Math.min(c.pi || 0, Pt.length - 1), p = Pt[k], d = Math.hypot(p[0] - h.x, p[1] - h.y), face = () => { I.aimAt = p[3] !== undefined ? [p[3], p[4]] : [h.x + Math.cos(h.facing) * 30, h.y + Math.sin(h.facing) * 30]; };
  if ((c.pi || 0) >= Pt.length) { c.goal = null; face(); return; }   // (the walk is done)
  c.goal = [p[0], p[1]];
  if (c.pause > 0) { face(); if ((c.pause -= dt) <= 0) c.pi = k + 1; return; }
  if (d < 6) { if (p[2] > 0) { c.pause = p[2]; face(); } else c.pi = k + 1; return; }
  if (!c.flow || c.flow.map !== ED.L.map) { c.flow = new E.FlowField(ED.L.map); c.ft = null; }
  const key = Math.floor(p[0] / T16) + ',' + Math.floor(p[1] / T16); if (c.ft !== key) { c.ft = key; c.flow.update(p[0], p[1]); }
  let mv = d < 22 ? [(p[0] - h.x) / d, (p[1] - h.y) / d] : c.flow.dir(h.x, h.y, p[0], p[1]);
  // pressed against a solid thing (a tree, a lamp: the field knows only the map's cells), no 3 closer in .4 s: half a
  // second round it, turned away from the side it stands on
  const W = c.pw && c.pw.k === k ? c.pw : (c.pw = { k, best: d, t: 0, slide: 0, side: 1 });
  if (d < W.best - 3) { W.best = d; W.t = 0; } else W.t += dt;
  if (W.t > .4 && W.slide <= 0) {
    let o = null, od = 1e9; for (const t of ED.L.things) if (t.solid && !t.dead) { const e = Math.hypot(t.x - h.x, t.y - h.y) - (t.r || 5); if (e < od) { od = e; o = t; } }
    W.side = o && mv[0] * (o.y - h.y) - mv[1] * (o.x - h.x) > 0 ? -1 : 1; W.slide = .5; W.t = 0;
  }
  if (W.slide > 0) { W.slide -= dt; const a = Math.atan2(mv[1], mv[0]) + W.side * 1.2; mv = [Math.cos(a), Math.sin(a)]; }
  I.worldMove = mv; I.aimAt = [h.x + mv[0] * 30 + .01, h.y + mv[1] * 30];
}
/** a clip's cheats each step: life back to full under half (damage over time goes round DEV.god), and the hop: a goal
 *  (the path's point, the autopilot's) more than 30 away that hasn't come 12 closer in 4 s, he hops up to 40 toward it
 *  along the field, 8 at a time on ground the autopilot would walk */
function SCN_cheats(c, h, dt) {
  if (!h || !h.alive || h.dead) return;
  if (h.hp < h.maxHp * .5) h.hp = h.maxHp;
  if (c.S.clip.plan === 'hands') return;   // keep the grip or the run intact, even if an earlier goal is behind a door
  const B = h.bot, goal = c.goal || (B && B.goal); if (!goal) return;
  const W = c.watch, d = Math.hypot(goal[0] - h.x, goal[1] - h.y);
  if (!W.g || Math.hypot(W.g[0] - goal[0], W.g[1] - goal[1]) > 24) { W.g = goal.slice(); W.best = d; W.t = 0; return; }
  if (d < W.best - 12) { W.best = d; W.t = 0; } else if (d > 30) W.t += dt;
  if (W.t < 4) return;
  W.t = 0; W.best = d; const F = c.goal ? c.flow : B && B.flow, L0 = ED.L; let x = h.x, y = h.y;
  for (let i = 0; i < 5; i++) {
    const dir = F ? F.dir(x, y, goal[0], goal[1]) : [(goal[0] - x) / (Math.hypot(goal[0] - x, goal[1] - y) || 1), (goal[1] - y) / (Math.hypot(goal[0] - x, goal[1] - y) || 1)];
    const nx = x + dir[0] * 8, ny = y + dir[1] * 8; if (!(dir[0] || dir[1]) || !botWalkable(L0, nx, ny)) break; x = nx; y = ny;
  }
  if (x === h.x && y === h.y) return;
  P.glints(h.x, h.y, 10, 8, '#bff6ff', 14); h.x = x; h.y = y; h.vx = h.vy = 0; P.glints(x, y, 10, 8, '#bff6ff', 14); sfx('whoosh');
  c.hops = (c.hops || 0) + 1;
}
/** a boss clip (S.clip.pace [[t0, 1], [t1, 0]]) keeps the boss's share of life within .12 of the line from t0 to t1, up
 *  or down, its phases following as always; at t1 + 3 it lands the last blow (the fall at 22 to 27 s, whatever the
 *  balance; the clip ends 'boss' 3 s after) */
function SCN_pace(c, h) {
  const Pc = c.S.clip.pace, B = c.boss; if (!Pc || !B || !B.alive || B.dormant) return;
  const [[t0, a], [t1, b]] = Pc, t = c.t;
  if (t >= t1 + 3) { dealDamage(B, { src: h, amount: B.hp * 10, var: 0, crit: false, el: B.el }); if (B.alive) killUnit(B, { src: h, amount: B.hp, el: B.el, tags: ['scene'] }); return; }
  if (t < t0) return;
  const want = lerp(a, b, clamp((t - t0) / (t1 - t0), 0, 1)), share = B.hp / B.maxHp;
  if (share > want + .12) B.hp = Math.max(1, B.maxHp * (want + .12));
  else if (share < want - .12 && want - .12 > 0) B.hp = Math.max(1, B.maxHp * (want - .12));
}
BUS.on('bossDown', e => { const c = ED.staged; if (c && c.boss && e.m === c.boss && !c.bossAt) c.bossAt = wallClock(); });
/* a moment's blasts: foes slain by a blast while a keg he set off goes up (c.heroBlast, set round each of his kegs'
   blasts by the moment's prep, 91-reel.js: a keg a foe struck, or one lit by such a keg, counts for no one) */
BUS.on('kill', e => { const c = ED.staged, R0 = ED.round; if (c && c.moment && c.heroBlast && R0 && !R0.done && e.tgt && e.tgt.team === 'foe' && (e.hit.tags || []).includes('blast')) c.blasts++; });

/* ---------- the attract mode: the loop, input, window.attract ---------- */
/** the title's idle clock: 0 after any input since it last looked, else idle + dt */
function ATT_quiet(dt, idle) { if (ATT.touched || game.input.anyPressed() || UI.mouse.down) { ATT.touched = false; return 0; } return (idle || 0) + dt; }
/** the next clip of the loop (after the one last started, round to the first), with a fade */
function attractNext() {
  if (!ATT.clips.length || SCN_hub()) return;
  ATT.on = true; sceneStart(ATT.clips[(ATT.i + 1) % ATT.clips.length], { fade: game.fadeTime });
}
/** input ends the attract mode: the clip's ticket resolves 'input' and the title comes back (a fade), or at once from a
 *  start not yet entered (the fade into the loop's first clip) */
function attractStop() {
  const c = ED.staged, p = ATT.pending; ATT.on = false;
  if (p && !p.moment) { ATT.pending = null; SCN_settle(p.ticket, { clip: p.id, how: 'input', secs: 0 }); }
  if (c && !c.moment && !c.done) SCN_end(c, 'input');
  else if (p && !p.moment) SCN_goOwn('title', null, { fade: 0 });
  ATT_arm();
}
/** is the attract mode on screen (a clip playing, or one on its way)? */
const ATT_live = () => !!(ED.staged && !ED.staged.moment) || !!(ATT.pending && !ATT.pending.moment);
/** an input: the title's idle starts again; while the attract mode plays it ends it, and the press goes no further */
function ATT_input(e, swallow) {
  ATT.touched = true;
  if (!ATT_live()) return;
  if (e) { if (swallow) e.preventDefault(); e.stopImmediatePropagation(); } else game.input.consumeAll();
  UI.mouse.down = false; UI.mouse.far = Infinity;   // (a click held through the fade never presses CONTINUE: 61-controls.js pauseOnFocusLoss does the same)
  attractStop();
}
/** a touch or the wheel: always the title's idle (passive: a page's scroll never waits on it); while the attract mode is on
 *  screen a second listener, armed then only (ATT_arm), ends it and stops the event */
const ATT_touched = () => { ATT.touched = true; }, ATT_stop = e => ATT_input(e, true), ATT_EVS = ['touchstart', 'wheel'];
function ATT_arm() {
  const on = ATT_live(); if (on === ATT.armed || typeof addEventListener !== 'function') return; ATT.armed = on;
  for (const ev of ATT_EVS) window[on ? 'addEventListener' : 'removeEventListener'](ev, ATT_stop, { capture: true, passive: false });
}
if (typeof addEventListener === 'function') {   // the capture phase on the window: before the engine's listeners, unbound keys too
  addEventListener('keydown', e => { const t = e.target; if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return; ATT_input(e, false); }, true);
  addEventListener('pointerdown', e => ATT_input(e, true), { capture: true, passive: false });   // (a pointer's default never holds a scroll)
  for (const ev of ATT_EVS) addEventListener(ev, ATT_touched, { capture: true, passive: true });
  addEventListener('pointermove', e => {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    const q = ATT.pt; ATT.pt = [e.clientX, e.clientY];
    if (!q) return;   // (the first move seen only sets the point: Chrome sends moves with no travel)
    if (Math.hypot(e.clientX - q[0], e.clientY - q[1]) < 4) { ATT.pt = q; return; }
    ATT_input(e, false);
  }, true);
}
/* what is polled: a pad's button rising past half (16, the hub's PS, aside), the left stick past .3, the right stick, the touch stick */
game.hook('input', dt => {
  // a run's clock (c.t): the real seconds stepped, every step (a hit stop's too, where the scene waits): slow motion
  // doesn't stretch a clip, and a slow device's clip takes longer on the wall (the wall cap ends it)
  if (SCN.c && (!SCN.c.moment || HUB.playing)) SCN.c.t += dt / Math.max(.05, game.timeScale);   // (a moment's: only while the round plays)
  const I = game.input, V = I.padValues || [], was = ATT.pad; let on = false;
  for (let i = 0; i < V.length; i++) if (i !== 16 && V[i] > .5 && !(was[i] > .5)) on = true;
  ATT.pad = V;
  const mv = I.padMove || [0, 0];
  if (on || Math.hypot(mv[0], mv[1]) > .3 || I.padAim || I.stickOn) ATT_input(null);
});
/** window.attract.play(name): the clip from its first frame, whatever is on screen (after the boot, if it is still
 *  running); resolves when it ends (section 3.3 of the plan's design: how it ended, its wall seconds) */
function attractPlay(name) {
  if (!Object.hasOwn(REG.scene, String(name)) || !REG.scene[name].clip) return Promise.reject(new Error('attract: no clip "' + name + '"; clips: ' + ATT.clips.join(', ')));
  if (SCN_hub()) return Promise.reject(new Error('attract: Emberdeep plays a 52in1 session here'));
  return Promise.resolve(game.booted).then(() => {
    if (game.bootError) throw new Error('attract: the boot failed (' + String(game.bootError.message || game.bootError) + ')');
    return new Promise((resolve, reject) => {
      const ticket = { resolve, reject, settled: false }, c = ED.staged;
      if (c && !c.moment && !c.done) SCN_end(c, 'replaced');
      ATT.on = true; sceneStart(name, { fade: 0, ticket });
    });
  });
}
/* ?noui: no floating word while a scene plays (damage numbers, EVADE, LEVEL, ? and !, EXECUTED...): P.text goes through P.add */
if (NOUI) { const add = P.add.bind(P); P.add = p => p && p.kind === 'text' && UI_bare() ? null : add(p); }
