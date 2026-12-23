/* ---------- START: powers listen, the title (or a deep link: #town, #museum, #workshop, #quarter, #check, #at/<key>, a
 * page's way home #<its id>, the hall's old addresses, #depth-7, #proving, #gallery, #gallery/bestiary/husk) ---------- */
// the head's theme-color is the catalogue's (Emberdeep's ember orange, the glow of its cabinet on 52in1, which reads it from
// the file: D150); outside 52in1 the page's own bar stays the game's black, as before (a phone's browser, its home-screen app)
if (!window.AIHubSettings && typeof document !== 'undefined' && typeof document.querySelector === 'function') { const tc = document.querySelector('meta[name="theme-color"]'); if (tc) tc.setAttribute('content', '#05040a'); }
installPowers();
// in a 52in1 round (98-hub.js) the page waits in the hub scene for the welcome, then plays the round's level scene; in a
// shared world (98-net.js) every copy's is the host's, and versus plays in the Proving Grounds
const scenes = { title: titleScene, town: townScene, level: HUB.active ? netScene(hubLevel(levelScene)) : levelScene, proving: HUB.active ? netScene(hubLevel(VS_scene(provingScene), 'proving'), 'proving') : VS_scene(provingScene), gallery: galleryScene, playground: PG.yard, playside: PG.side, hub: hubScene, scene: sceneScene };   // (playground, playside: the Gallery's playground, 93-playground.js)   // (scene: a clip or a moment, run over one of the others: 91-attract.js)
for (const s of [scenes.town, scenes.level, scenes.proving]) s.hud = SPL_hud;   // (a split screen's: once over every view, 88-split.js; on the scenes as they are played, whatever wraps one)
game.views = VIEW_IDS.slice();
// the Waystone Hall's addresses (the play file's home until v0.121.0, D139), so a bookmark keeps working: its hall the
// town, its Gate Emberdeep's exhibit, its Board and a note on it the Notice Board's inbox and that note, its wings the house
const HALL_TO = h => h === 'hall' ? 'town' : h === 'gate' ? 'at/line/emberdeep' : h === 'board' ? 'check' : h.startsWith('board/') ? 'at/check/' + h.slice(6) : h === 'wing/road' ? 'museum' : h.startsWith('wing/') ? 'workshop' : h;
const link = HUB.active ? '' : HALL_TO((location.hash || '').slice(1)), dm = /^depth-(\d+)$/.exec(link), gm = /^gallery(?:\/([\w-]+)(?:\/([\w:.-]+))?)?$/.exec(link);
// #playground[/yard|/side][/<hero>][/game|/new][/<station>]: the Gallery's playground, a place, a hero, a version and a
// station of the place to stand at (93-playground.js: YARD_SPOTS, SIDE_SPOTS; the side course has one version, so its
// station follows its hero: #playground/side/wanderer/hill)
const pm = /^playground(?:\/(yard|side))?(?:\/([\w-]+))?(?:\/(game|new))?(?:\/([\w-]+))?$/.exec(link);
// #scene/<id>[/<seed>]: a clip of the attract mode from its first frame, as window.attract.play(id) starts it (a picture of
// it: ?noui=1#scene/molten-throne); a name that is no clip opens the title
const smLink = /^scene\/([a-z0-9-]+)(?:\/(\d+))?$/.exec(link), sm = smLink && Object.hasOwn(REG.scene, smLink[1]) && REG.scene[smLink[1]].clip ? smLink : null;
if (smLink && !sm) E.warn('scene:link', 'Emberdeep: #' + link + ' names no clip of the attract mode; clips: ' + Object.keys(REG.scene).filter(id => REG.scene[id].clip).join(', '));
const room = TOWN.inside && Object.hasOwn(TOWN.inside, link) && !TOWN.inside[link].hidden ? link : null;   // a house of the Lantern Quarter (57-quarter.js): just inside its door
const spot = !room && !dm && !gm && !pm && !smLink && link !== 'town' && link !== 'proving' && TOWN.route ? TOWN.route(link) : null;   // a place of the quarter: #quarter, #at/<key>, a page's way home (57-quarter.js)
if (link === 'town' || room || spot || dm || link === 'proving' || gm || pm) { ED.hero = loadHeroOrNew(); }
if (!qs.has('view') && VIEW_IDS.includes(OPT.view)) game.setView(OPT.view);
if (OPT.pixels) applyPixels();   // Settings > Graphics > Pixel size (Large, the game's own sizing, needs nothing)
/* the boot (the engine's, section 10c): the page's splash becomes Emberdeep's boot screen, the system's checks, with lines of
   its own while it runs (99-start.lines.json: start.boot.*; DESIGN.md, Words). No step of its own holds the title up: what
   play needs is worked out as it comes to it (measureNext, comboAt) */
const EMBER_LINES = [TX('start.boot.line_1'), TX('start.boot.line_2'), TX('start.boot.line_3'), TX('start.boot.line_4'), TX('start.boot.line_5'),
  TX('start.boot.line_6'), TX('start.boot.line_7'), TX('start.boot.line_8'), TX('start.boot.line_9', { depth: E.lang.num(2000) }), TX('start.boot.line_10')];
game.start({ scenes, scene: HUB.active ? 'hub' : sm ? 'scene' : link === 'town' || room || spot ? 'town' : dm ? 'level' : link === 'proving' ? 'proving' : gm ? 'gallery' : pm ? (pm[1] === 'side' ? 'playside' : 'playground') : 'title', data: HUB.active ? undefined : sm ? { id: sm[1], seed: sm[2] === undefined ? undefined : +sm[2] } : dm ? { depth: +dm[1] } : link === 'town' ? { arrive: 'waystone' } : room ? { inside: room } : spot || (gm && gm[1] ? { reel: gm[1], item: gm[2] } : pm ? { place: pm[1] || 'yard', hero: pm[2], version: pm[3], station: pm[4] } : undefined),
  boot: { title: 'EMBERDEEP' /* not words: the game's name, shown alone */, version: ED.version, accent: '#ff9a4a', messages: EMBER_LINES } });
// a boot that failed in a 52in1 round tells the hub, which skips this copy (AIHub.fail)
game.booted.then(g => { if (g.bootError) HUB.fail(String(g.bootError.message || g.bootError)); }).catch(e => HUB.fail(String((e && e.message) || e)));
/* the game's own handle for the engine's tools: tools/check.mjs prints snapshot(), tools/replay.mjs logs it at the end */
game.debug = {
  snapshot() {
    const h = ED.hero, L0 = ED.L;
    return { mode: ED.mode, depth: ED.depth, level: L0 && L0.name, mechs: L0 && L0.mechs, foes: ED.foes.length, boss: ED.boss && ED.boss.alive ? ED.boss.name : null, drops: ED.drops.length,
      wardens: ED.foes.filter(m => m.ai && m.ai.wd).map(m => m.ai.wd.rung ? 'rung' : m.ai.wd.mind.state),
      hero: h && { character: h.character, level: h.level, x: Math.round(h.x), y: Math.round(h.y), hp: Math.round(h.hp), maxHp: Math.round(h.maxHp), action: h.act && h.act.name },
      scene: ED.staged && { id: ED.staged.id, moment: ED.staged.moment, t: +ED.staged.t.toFixed(2) } };
  },
  teleport(x, y) { const h = ED.hero; if (!h) return; h.x = x; h.y = y; h.vx = h.vy = 0; game.cam.snap = true; }
};
/* a handle for tools, tests and the curious: window.__ed */
window.__ed = { PG, TUNE, TUNE_OVR, TUNE_KNOBS, tuneSet, tuneReset, ovrSet, CHAR, CHARACTERS, CodexRig, charRig, checkRig, CHAR_STATES, CHAR_VIEWS, LOT_dollRig, characterSaveKey, characterOf, selectCharacter, useSlot, skillCtx, skillRank, startGame, loadHeroOrNew, dressHero, reviveHero, game, ED, REG, UI, DIFF, OPT, CONTROL, DEV, actionLabel, applyControls, devTravel, devStep, devSpawn, menuGo, chooseView, resetCamera, applyPixels, BUS, FX, SLOW, slowMo, levelCardInfo, comboAt, spawnMonster, spawnPack, spawnBoss, makeItem, equip, recipe, buildLevel, descend, goTown, TOWN, saveGame, newHero, computeStats, gainXp, dealDamage, heroHit, RNG, GAL, galItems, galOpen, galReset, talk, bot: on => botOn(ED.hero, on !== false), botRun, BOT_RUN,
  HUB, hub: { fingerprint: hubFingerprint, frame: hubFrame, score: hubScore, stats: hubStats, seeded: hubSeeded, ghosts: hubGhostList, ghostStats: hubGhostStats, marks: hubMarks, momentGoal, card: hubCardState, cardFrame: hubCardFrame, panel: hubPanel, map: () => HUD_map(game.W - UI.frame.l - UI.frame.r) },
  net: netTools,   // a shared world (98-net.js): its state, its counts, what tests compare
  step: STB_tools,   // the dodge that answers the room, the riposte, the sprint (24b-step-and-blade.js; tools/hands/step*.mjs)
  hands: Object.assign(HND_tools, { show: BOT_SHOW }),   // what a depth holds for hands (17-hands.js), and the show autopilot's count (93-autopilot.js); tools/hands/
  SCN, ATT, sceneStart, attractNext, SCN_fingerprint, ovrSlot, BOSS_SCARS, SAVE_KEYS, PROVE, botWalkable, MOV, DWN, dropIn,
  // one row a move (18-characters.js), what of it another screen shows (24-moves.js, 98-hub.js) and whose the left arm is (20-hero.js); tools/hands/
  rows: { def, list: ROWS, is: rowIs, step: rowStep, at: rowAt, pose: rowPose, told: hubRigState, holds: MOV_heldRow, paint: MOV_paintHeld, left: heroLeftArm, leftOf: heroLeftOf, leftShare: heroLeftShare, posed: heroPosed, ghost: { body: hubGhostBody, pose: hubPose } },
  // several heroes in one world (19-heroes.js; tools/ed-party-sim.mjs): bot seats for the tests, the helpers they check
  party: { PTY, AI, blast, add: o => PTY_botSeat(o), remove: k => PTY_unseat(ED.heroes[k]), kill: k => { const h = ED.heroes[k]; if (h && h.alive) killUnit(h, { src: null, amount: h.hp, el: 'phys', tags: ['test'] }); return !!h; },
    go: depth => descend(depth), end: () => PTY_end(), list: () => ED.heroes.map((h, k) => ({ seat: k, character: h.character, bot: !!h.bot, alive: !!h.alive, dead: !!h.dead, hp: Math.round(h.hp), maxHp: Math.round(h.maxHp), level: h.level, x: Math.round(h.x), y: Math.round(h.y), kills: h.kills || 0, gold: h.gold, bag: h.bag.length })),
    target: m => AI.target(m), mark: m => AI.mark(m), standing, nearestHero, heroInput, heroKeys, isHero, heroOf, promptOf, UI_hero, UI_in, stats: PTY.stats,
    // the party's rules (86-party.js): raise seat k (by the first who stands), what its HUD and camera work out
    raise: k => PTY_raise(ED.heroes[k], standing()[0]), down: PTY_down, box: () => PTY_box(standing().map(h => [h.x, h.y])), room: PTY_room, huds: () => HUD_heroes(game.r).length, plates: () => PTY.plates.map(p => ({ x: p.x, y: p.y, color: seatColor(p.h), faded: p.over })), seatName, seatColor, makeInput: makeBotInput, dropFor,
    chest: (x, y) => BOS_chestDrop(x, y, {}), leave: retry => RUN_leave(retry),
    // a split screen (88-split.js): on or off now, its views (whose, where, what each has room for, its camera), and where a world point is in one
    split: on => { PTY.view = on === false ? 'same' : 'split'; PTY_camera(); SPL_cams(true); return SPL.n; }, SPL, views: () => game.viewports.map(v => { const S = SPL_size(v), h = SPL_heroAt(v.i); return { seat: ED.heroes.indexOf(h), x: v.x, y: v.y, w: v.w, h: v.h, hud: S.hud, map: S.map, cam: [v.cam.x, v.cam.y] }; }),
    inView: (i, x, y, z = 0) => { const v = game.viewports[i], q = game.view.p(x, y, z); return [q[0] - v.cam.x, q[1] - v.cam.y]; }, layout: SPL_layout, mouse: () => SPL_mouseGround(ED.heroes[0]), chat: () => townChatTarget(ED.L, ED.heroes[0]),
    // players joining (85-join.js; tools/ed-party-test.mjs): the door and the lobby, the keyboard's halves
    JOIN, choices: JOIN_CHOICES, halves: PTY_halves, right: PTY_RIGHT, hero: (id, q) => JOIN_hero(id, q), seat: (id, q) => JOIN_seat(id, q), catchUp: (h, seat) => JOIN_catchUp(h, seat), saveHero, lines: () => JOIN_lines(400).map(l => l[0]), says: h => { const s = promptOf(h), K = heroKeys(h); return s && K ? promptText(s, K) : ''; },
    // versus (87-versus.js; tools/ed-party-sim.mjs): a round for these seats ([{ id, input, bot }]), the trial heroes, the rules' own questions
    versus: { start: VS_start, hero: VS_hero, spot: VS_spot, rank: VS_rank, finish: VS_finish, rivals: rivalsOf, as: asHero, eachEnemy, addFx, MOV_burst, makeKeg },
    // the autopilot's mind without its hands: what it would do for h now (an input of its shape), which a test does with a real pad or real keys
    mind: h => { botOn(h, true); const B = h.bot; h.bot = null; B.think = Infinity; return B; }, think(h, B, dt) { h.bot = B; try { botThink(h, dt); } finally { h.bot = null; } return B.input; } } };
/* the attract mode's clips (attr-10s-v3: a filming tool calls them one at a time): every scene with a clip, in the
   registry's order (91-reel.js), and play(name), which starts one from its first frame whatever is on screen and resolves
   when it ends (91-attract.js attractPlay). The page's source names window.attract, as the tool looks for */
ATT.clips = Object.freeze(Object.keys(REG.scene).filter(id => REG.scene[id].clip));
window.attract = { clips: ATT.clips, play: attractPlay };
})();
