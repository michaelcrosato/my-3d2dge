/* =============================================================================
 * SCENES: title, Emberhold (town), a depth (level), the Proving Grounds (the stress test's endless horde)
 * The world step and the world draw are shared: every scene with a hero runs worldStep / worldDraw.
 * Its words are lines (90-scenes.lines.json: title.* on the title, scene.* in play; DESIGN.md, Words).
 * ============================================================================= */
let gpu = null;
function setupGPU(map) {
  if (!gpu) { gpu = game.enableGPU({ map, ambient: [.15, .14, .24], wrap: .5, bands: 6, enabled: OPT.gpu !== false }); }   // (it starts up when it is first switched on)
  gpu.map = map;
}
/* ---------- save / load ---------- */
const SAVE_KEYS = ['character', 'level', 'xp', 'gold', 'pts', 'gear', 'bag', 'skills', 'slots', 'tree', 'potions', 'maxDepth', 'seenMech', 'kills', 'visits', 'stash', 'best', 'tips', 'newcomer', 'arts', 'deeds', 'hound', 'supper'];   // (arts: what tomes have taught him, 28a-arts.js; deeds: what the town has heard of him, 56b-town-life.js; hound: the dog that comes with him, 54c-hound.js; supper: a meal for his next descent, 57b-tavern.js)
function saveGame() { const h = ED.hero; if (!h || ED.demo || ED.mode === 'gallery' || ED.mode === 'playground' || HUB.active || PTY.vs) return;   // (a 52in1 round saves nothing: its storage is the hub's, empty; nor do versus' trial heroes, nor the Gallery's and the playground's copies)
  saveHero(h); for (const q of ED.heroes) if (q !== h && q.saveKey) saveHero(q, q.saveKey); }   // (each player's hero under his own key, kept from his joining: 85-join.js; a bot's has none)
function saveHero(h, key = characterSaveKey(h.character)) { const o = {}; for (const k of SAVE_KEYS) if (h[k] !== undefined) o[k] = h[k]; o.v = 1; E.store.set(key, o); }
function loadSave(identity = CHAR.selected, seat = 0) { const s = characterSave(identity, seat); if (!s || !s.v) return null; let mx = 0; const scan = it => { if (it && it.uid > mx) mx = it.uid; }; Object.values(s.gear || {}).forEach(scan); (s.bag || []).forEach(scan); const st = s.stash; (st && Array.isArray(st.tabs) ? st.tabs.flat() : Array.isArray(st) ? st : []).forEach(scan); itemUid = Math.max(itemUid, mx + 1); return s; }
function newHero(identity = CHAR.selected) {
  const h = makeHero(null, identity);
  // a starting kit: the classic look, plain gear
  for (const [slot, base] of [['weapon', 'longsword'], ['chest', 'tunic'], ['boots', 'shoes'], ['cloak', 'cape']]) { const it = makeItem({ base, rarity: 0, ilvl: 1, R: RNG(slot) }); it.look.colors = Object.assign(it.look.colors || {}, slot === 'chest' ? { cloth: '#2f8f86' } : slot === 'cloak' ? { cape: '#c8452f', capeIn: '#7a2622' } : slot === 'boots' ? { boot: '#6a4128' } : {}); h.gear[slot] = it; }
  const C = characterOf(h); if (C.kit) C.kit(h);   // a character's own starting gear (18-characters.js)
  refreshPowers(h); computeStats(h); h.hp = h.maxHp; dressHero(h);
  return h;
}
function reviveHero(h) { h.alive = true; h.dead = false; h.deadT = 0; h.st = {}; h.act = null; computeStats(h); h.hp = h.maxHp; h.ember = h.maxEmber; h.potions = h.maxPotions; }

/* ---------- moving between places ---------- */
function descend(depth) { if ((ED.round && ED.round.done) || ED.staged) return; ED.savedLevel = null; game.go('level', { depth }); }   // (a 52in1 round that is over goes no deeper; a scene never goes deeper: 91-attract.js)
function goTown(o = {}) { game.go('town', o); }
/** T: a short channel, then a portal home appears where he stands (the level waits behind it) */
function openTownPortal(h) {
  const D = h && h.act && h.act.drop; if (!h || !h.alive || ED.mode !== 'level' || (h.act && (h.act.collide === false || h.act.name === 'leapin'))) return;   // (not from a rope, a line or a lip: 24-moves.js; nor on his way down through the ring)
  if (D && !h.act.free) { D.hurry = D.home = true; return; }   // (asked for as he falls into the depth: as he lands, 58-way-down.js)
  if (ED.L.portal) { notify(CAPS(TX('scene.portal_open')), '#8ab4ff', 1.5); return; }
  startAction(h, { name: 'portal', moveK: 0, cancel: true, rig: { pose: 'cast', expr: null }, update(dt) {
    this.t += dt; if (Math.random() < .6) P.glints(h.x + Math.cos(h.facing) * 12, h.y + Math.sin(h.facing) * 12, 12, 1, '#8ab4ff', 10);
    if (this.t >= .9) {
      if (ED.L.portal) return false;   // another player finished the cast first
      const pt = DWN_portalSpot(ED.L, h);
      if (!pt) { heroNote(h, CAPS(TX('scene.portal_floor')), '#8ab4ff', 1.5); return false; }
      ED.L.portal = pt; sfx('portal'); P.ring(pt.x, pt.y, 2, 16, '#8ab4ff', .4); return false;
    }
    return true;
  } });
}
function drawPortal(pt, r, home) {
  const t = game.time;
  const grow = clamp(pt.t * 3, 0, 1), c = home ? '#6fd6cc' : '#8ab4ff';
  r.decal(() => r.groundRing(pt.x, pt.y, 10 * grow, c, .7), { emissive: .7 });
  r.queue(pt.x, pt.y, 0, g => {
    const [x, y, s] = DWN_oval(r, pt, grow);   // (it opens wider round whoever steps through it: 58-way-down.js)
    px.glow(g, 1); px.ell(g, x, y, 7 * s, 12 * s, E.shade(c, -.4)); px.ell(g, x, y, 5.5 * s, 10.5 * s, c);
    for (let i = 0; i < 6; i++) { const a = t * 3 + i; px.dot(g, x + Math.cos(a) * 4 * s, y + Math.sin(a * 1.3) * 8 * s, '#ffffff'); }
    px.ell(g, x, y, 3 * s, 7 * s, '#e8fbff');
  }, { emissive: true });
  L.add(pt.x, pt.y, 14, 60, .9, { color: c });
}

/* ---------- the shared world step ---------- */
function worldStep(dt, o = {}) {
  const h = ED.hero, L0 = ED.L, H = ED.heroes;   // (h: player 1's, whom the camera follows alone; H: every hero, each in turn, in seat order)
  tuneStep(); devBeforeWorld(); FLS_step(dt);   // (FLS_step: the wheel of feelings, asked while the last step's prompts still stand: 89-feelings.js)
  ED.t += dt; L0.t = (L0.t || 0) + dt; slowMoStep(); PTY.step++;
  UI.prompt = null; UI.promptVerb = null; UI.promptFn = null;   // (each source sets all three: the line, the touch Use button's word, what interact does)
  for (let k = 1; k < H.length; k++) H[k].prompt = null;   // (a seat's own prompt: heroPrompt)
  for (const q of H) floorEffects(q, dt); for (const m of ED.foes) if (m.alive && m.spawnT <= 0) floorEffects(m, dt);
  PTY_mark(); for (const q of H) if (PTY.vs) asHero(q, () => updateHero(q, dt, o)); else updateHero(q, dt, o);   // (PTY_mark, PTY_leash below: a party keeps to one screen, 86-party.js; alone and in a split both do nothing)
  if (!DEV.freezeFoes) updateFoes(dt); else GRID.build(ED.foes);
  updateCorpses(dt); updateFx(dt); updateThings(L0, dt); updateDrops(dt);
  for (let i = ED.allies.length - 1; i >= 0; i--) { const a = ED.allies[i]; SPL.at = a; if (a.update && (PTY.vs ? asHero(heroBehind(a), () => a.update(dt)) : a.update(dt)) === false) ED.allies.splice(i, 1); }
  SPL.at = null;   // (whose step shakes the screen: 88-split.js. What follows is the level's, everyone's)
  for (const id of L0.mechs || []) { const M = REG.mechanics[id]; if (M && M.update) M.update(L0, dt); }
  for (const b of L0.torches) b.t += dt;
  if (L0.theme && L0.theme.ambience) L0.theme.ambience(L0, dt);
  BUS.emit('step', { dt, L: L0 });
  PTY_leash(dt);
  for (const q of H) if (!promptOf(q) && !o.gallery) pickupPrompt(q);   // (an execution's prompt, set in 'step', comes first)
  for (const q of H) reveal(L0, q, Math.round(9 * TUNE.reveal));
  PTY_flow(L0);   // the level's paths lead to the heroes (cached per cell: 19-heroes.js)
  lookAfter(h);
  // A portal opens once in the player's own time, however often or in how many views it is drawn.
  if (L0.portal) L0.portal.t = (L0.portal.t || 0) + dt / Math.max(.05, game.timeScale);
  if (SPL.on) SPL_cams();
}
/** where the camera of hero h looks: a little ahead of him where he aims, and as high as he has it (camUp); and part of the way to a wall near him that is about to fall, or has just (RMS_eye: 48-rooms.js) */
function lookFor(h) {
  const k = 16 * TUNE.camLead, x = h.x + Math.cos(h.aim) * k, y = h.y + Math.sin(h.aim) * k, e = RMS_eye(h);
  return RSC_eye(h, WYS_look(h, [e ? lerp(x, e[0], e[2]) : x, e ? lerp(y, e[1], e[2]) : y, 8 + camUp(h)]));
}
/** The two ends of a swing or throw may not fit when the camera follows just the hand.
 * A clip may lead by a point in the room. A playable challenge can frame its own cast independently. */
function lookAfter(h) {
  const c = ED.staged, look = lookFor(h), frame = c && (c.moment ? c.S?.moment : c.S)?.frame;
  game.focus(...(frame && frame(c, h, look) || look));
}
/** from the side: the line the world is cut open at (the engine's section 13g): under the hero whose view it is, or whoever of a party on one picture stands nearest the eye; where the camera looks at something else (a talk, a scene), there */
function sideLine(r) { const own = r.viewport ? SPL_heroAt(r.viewport.i) : null, c = (r.viewport || game).cam.ty; let y = -1e9; for (const h of own ? [own] : ED.heroes.length ? ED.heroes : [ED.hero]) if (h && (h.alive || h === own || ED.heroes.length < 2)) y = Math.max(y, h.y); return Math.abs(y - c) < 60 ? y + 1 : c; }
/** how far hero h lifts the camera that holds him, whichever that is (one hero's, a party's, a split's, a shared world's): it rises with his leaps and flights, not by all of it, and never sinks under the
 *  floor with him. In a fall into a depth it is a little ahead of him (D.eye: 58-way-down.js). The Wyrm rears so fast it follows the head ahead of his leap (BRD_atop) */
function camUp(h) {
  const a = h.act, D = a && a.drop, z = Math.max(0, (D && D.eye !== undefined ? D.eye : h.z) || 0) * .7;
  if (a && a.atUse && a.atUse.thing && a.atUse.thing.kind === 'HVY_silk') {   // (let the first tug bring her into view. Leave his boots in the picture on the smallest split)
    const room = SPL.on ? game.viewports[SPL_viewOf(h)].h : game.H;
    return Math.max(z, clamp(room / (2 * Math.abs(game.view.bz)) - 32, 0, 37) * HVY_rise(a.k, 0, .24) * (1 - HVY_rise(a.k, .62, 1)));
  }
  if (a && a.BRD_cam) {   // (a boss's last blow or ride: follow the leap, not a turn of his aim. A party on one screen has no lead)
    const e = a.BRD_cam.eye; if (PTY.frame.length && !SPL.on && !ED.net) return a.BRD_cam.top;
    const k = 16 * TUNE.camLead, v = game.view; return e - 8 - v.p(Math.cos(h.aim) * k, Math.sin(h.aim) * k, 0)[1] / v.bz;
  }
  return a && a.BRD && a.BRD.eye > z ? a.BRD.eye : z;
}
/** an item's name for the pick-up prompt, cut to its room (the width of 26 of the font's widest letters, so a name the
 *  26-letter cut it replaces showed whole still does), a '.' where it is cut */
const PICK_ROOM = 26 * 6 - 1;
function pickName(s) {
  s = String(s); if (E.font.width(s) <= PICK_ROOM) return s;
  const a = E.lang.pieces(s, 'grapheme'); while (a.length > 1 && E.font.width(a.join('') + '.') > PICK_ROOM) a.pop();
  return a.join('') + '.';
}
/** an item at his feet that walking over won't take (hidden by the loot filter, or one he dropped) is picked up with
 *  interact: a controller and a touch screen have no label to click. The nearest within reach. shown: only one he dropped (what the filter hides asks for the button last of all: 17-hands.js) */
function pickupPrompt(h, shown) {
  if (!h || !h.alive || h.dead || !HND_hand(h) || HND_slip(h)) return;   // (a press meant for a foe who has just slipped out of reach picks nothing up: 17-hands.js)
  let best = null, bd = Math.max(22, pickupR(h) * 2);
  for (const d of ED.drops) { if (d.kind !== 'item' || !d.rest || !dropFor(d, h) || (!d.noAuto && (shown || labelShown(d, heroKeys(h))))) continue; const dd = Math.hypot(d.x - h.x, d.y - h.y); if (dd < bd) { bd = dd; best = d; } }
  if (!best) return;
  HND_say(h, '{key:interact} ' + TX('scene.use.pick_up', { item: pickName(best.item.name) }), TX('scene.verb.pick_up'), () => LOT_pickup(best, h));
}
/** interact does what h's prompt offers, on his player's interact (a source that handles its own press, an execution,
 *  sets no promptFn; NET_usedT: this very press has begun something on his own copy, which told it: 98-net.js). Not on his way down, nor through a portal: there a press hurries him (58-way-down.js) */
function promptUse(h) { if (h.act && (h.act.name === 'leapin' || h.act.pt)) return; const fn = h.NET_usedT === game.time ? null : promptFnOf(h), inp = fn && heroKeys(h); if (fn && inp && inp.pressed('interact')) { inp.consume('interact'); fn(); } }
function worldDraw(r) {
  L.enabled = !OPT.fullLight; if (gpu) gpu.enabled = OPT.gpu && L.enabled;
  const L0 = ED.L; if (r.viewport) SPL_begin(r);
  if (L0.sky) r.sky(L0.sky);
  if (L0.drawBack) L0.drawBack(r);   // behind the floor: backdrops, the abyss under chasms
  L0.map.drawFloor(r);
  if (L0.drawUnder) L0.drawUnder(r);
  L0.map.queueWalls(r);
  drawTorches(L0, r); drawProps(L0, r); drawThings(L0, r);
  if (L0.exit) drawExit(L0, r);
  if (L0.waystone && !L0.drawWaystone) drawExit({ exit: Object.assign({ open: true }, L0.waystone) }, r);
  if (L0.portal) drawPortal(L0.portal, r, false);
  if (L0.npcs) for (const n of L0.npcs) drawNPC(n, r);
  drawDrops(r);
  for (const m of ED.corpses) drawFoe(m, r);
  for (const m of ED.foes) drawFoe(m, r);
  for (const a of ED.allies) if (a.draw) a.draw(r);
  for (const h of ED.heroes) if (ED.net) netDrawHero(h, r); else drawHero(h, r);   // (player 1 first)
  drawFx(r);
  for (const id of L0.mechs || []) { const M = REG.mechanics[id]; if (M && M.draw) M.draw(L0, r); }
  if (L0.drawOver) L0.drawOver(r);
  // The exact room used by this view's keys is known only as their overlay is painted.
  const signs = [];
  BUS.emit('draw', { r, L: L0, signs });
  if (!UI.hideHud && !L0.noHud) { sideMarks(r); drawFoeBars(r, signs); drawHUD(r); }   // (noHud: a world whose own band is its HUD, the playground's new version)
  // On a split screen the arrow to a friend and the tags on twins may cross the story as they move.
  // Keep the one line of news legible in each view. The tavern has no drops to lay out around it.
  if (L0.TVN) for (const n of L0.npcs) if (n.bubble?.news) drawNPCWords(n, r);
  if (r.viewport) { devDraw(r); SPL_end(r); } else worldOver(r);   // (a split: once over every view, SPL_hud)
}
/** over the world and its HUD, once a frame: the developer's lines, the talk, the panels, the notices and the tooltip */
function worldOver(r) {
  // The buttons were dressed before the step. A first step in reach must show the button with the offer, even if
  // there is only one step this frame. Do this once for the whole screen, without taking a press.
  if (TOUCH.el && TOUCH.verb !== UI.promptVerb) touchLook();
  HUD_result(r); devDraw(r);
  // a talk (Pip's, a shopkeeper's chat) draws over the HUD; while a modal panel is up (the pause menu opened mid-talk,
  // the talk frozen under it) it draws under the panels and their dim, so no row of the panel, which still takes taps,
  // hides under the box. With none up it draws after them, over the notices and the tooltip, as it always has
  const under = UI.modal; if (under && !UI_bare()) talk.draw(r);   // (?noui in a scene: no talk box)
  drawPanels(r);
  if (!under && !UI_bare()) talk.draw(r);
}
/** from the side: which way whoever is worth walking to stands from the hero's line, an arrow in the earth under each (r.depthMark: the engine's section 13g): foes, what lies there, people, the ways on */
function sideMarks(r) {
  if (r.cut === null || UI_bare()) return; const h = viewHeroes(r)[0] || ED.hero, L0 = ED.L; if (!h) return; const mark = (q, color, far) => { if (Math.abs(q.x - h.x) < far && Math.abs(q.y - r.cut) < far && r.shows(q.x, q.y, q.z || 0)) r.depthMark(q.x, q.y, q.z || 0, color); };
  for (const m of ED.foes) if (m.alive && !(m.spawnT > 0)) mark(m, m.boss || m.elite ? '#ffb040' : '#ff6a5a', 190);
  for (const d of ED.drops) if (d.kind === 'item' && labelShown(d, viewKeys(r))) mark(d, RARITY[d.item.rarity].color, 120);
  for (const n of L0.npcs || []) mark(n, '#ffe08a', 70); for (const q of [L0.exit, L0.waystone, L0.portal]) if (q) mark(q, '#6fd6cc', 160);
}
function enterWorld(L0) {
  AIL_newWorld();   // (while ED.t still tells the age of the place he left)
  ED.L = L0; ED.fx.length = 0; ED.drops.length = 0; ED.corpses.length = 0; ED.foes.length = 0; ED.allies.length = 0; ED.boss = null; ED.t = 0;
  let zoom = game.zoom, framing = false;
  game.cam.bounds = (v, tall, port) => {
    const b = L0.map.bounds(v, tall);
    // The side view normally rests the floor near the bottom edge. The title has its own stage.
    if (L0.kind === 'title' && v.isSide) { b.y0 = -tall; b.y1 = tall; return b; }
    if (L0.arm && !MOV.off) ARM_frame(L0.arm, v, b);
    const own = MOV.off ? null : port ? SPL_heroAt(port.i) : ED.net ? netOwn() : ED.heroes.length === 1 ? viewHeroes(game.r)[0] : null;
    if (!SPL.on && own) BRD_inFrame(own, v, tall);
    // A shared camera may zoom to fit a rider high over his friends. Its old corner is in pixels at the old zoom: keep the same centre as it widens and settles back.
    if (!MOV.off && !ED.net && PTY.frame.length && !SPL.on) {
      const rider = ED.heroes.find(h => h.act && h.act.BRD_cam), k = game.zoom / zoom, c = game.cam;
      if (rider && rider.act.BRD_cam.snap) {   // (an explicit cut to this group: use its new centre, not the one before the cut)
        const points = PTY.frame.map(p => v.p(p.x, p.y, p.z)), middle = i => { const a = points.map(p => p[i]); return (Math.min(...a) + Math.max(...a)) / 2; };
        c.x = middle(0) - game.W / 2; c.y = middle(1) - game.H / 2 - 8; c.vx = c.vy = 0; c.snap = false;
      } else if ((rider || framing) && k !== 1) { c.x = (c.x + game.W / 2) * k - game.W / 2; c.y = (c.y + game.H / 2) * k - game.H / 2; c.snap = false; }
      if (rider) BRD_map(rider, v);
      framing = !!rider || (framing && k !== 1);
    }
    zoom = game.zoom;
    // At the closest side view the boss bar already covers the halo while the player is lining up the climb.
    // Settle the floor under that player's standing height. Leave room at the feet even on the smallest split.
    if (own && v.isSide && ED.boss?.alive && !ED.boss.dormant && !ED.staged && !UI.hideHud)
      b.y1 = Math.min(b.y1, Math.max(40, tall - 32 + (characterOf(own).aloft || own.head || 26) * v.bz));
    // Each split needs room over its own giant. His ascent must not lift the floor in the other views.
    if (!MOV.off && v.id === 'side') for (const h of ED.heroes) {
      const a = h.act; if (!a || (port && h !== SPL_heroAt(port.i))) continue;
      if (a.BRD_cam) { const up = Math.max(0, h.z); b.y0 += v.p(0, 0, up + (h.head || 26))[1]; b.y1 -= v.p(0, 0, up)[1]; break; }   // (room above a giant, and to follow him back to the floor before the blow lands)
      if (a.BRD && a.BRD.eye) { b.y0 += v.p(0, 0, a.BRD.eye)[1]; break; }
    }
    return b;
  }; L0.map.cutAt = sideLine; if (!L0.theme && !L0.inside && !L0.map.air) L0.map.air = '#2a2440';   // (the dusk over the town; a depth fades into its own dark, the yard into its day)
  setupGPU(L0.map);
  L.ambient = L0.theme && L0.theme.ambient !== undefined ? L0.theme.ambient : L0.ambient !== undefined ? L0.ambient : .14;
  game.setZoom(OPT.zoom || 1.25);
}
/** the hero drops in from above: into a depth (o.way) as its theme lands him; anywhere else (the town, the Proving Grounds, a friend joining) by his character's own arrival (Codex unfolds, Dan roars), and who has
 *  none on a knee and a hand, as in the crypt (58-way-down.js); with the moves off a fall in the jump pose and a crouch. Whichever it is says so (arrives, placed: 20-hero.js) */
function dropIn(h, from = 150, o = null) { const way = !!(o && o.way), a = DWN_on() && (way || !characterOf(h).dropIn) ? DWN_drop(h, from, way ? o : { as: 'crypt' }) : dropIn0(h, from); if (h.act) h.act.arrives = h.act.placed = true; return a; }
function dropIn0(h, from) {
  h.z = from; h.vz = 0; h.inv = 1.4;
  const C = characterOf(h); if (C.dropIn) return C.dropIn(h, from);
  startAction(h, { name: 'dropin', cancel: false, moveK: 0, rig: { air: true }, zz: from, vz: 0, update(dt) {
    if (this.zz > 0) { this.vz -= 520 * dt; this.zz = Math.max(0, this.zz + this.vz * dt); this.z = this.zz; this.rig = { air: true, expr: 'shout' }; if (this.zz <= 0) { this.land = .35; P.dust(h.x, h.y, 0, 14, { speed: 70 }); P.ring(h.x, h.y, 4, 30, '#bff6ff', .35); shake(4); sfx('thud'); h.rig.kick(-6); } return true; }
    this.z = 0; this.rig = { pose: 'crouch' }; return (this.land -= dt) > 0;
  } });
}

/* ---------- TITLE ---------- */
const TITLE = { menu: 0, t: 0 };
function titleItems() {
  const save = characterSave();
  const M = id => CAPS(TX(id));   // (the menu's items, in capitals)
  const go = fn => () => { if (!ED.hero) ED.hero = loadHeroOrNew(); fn(); };
  return [save ? [M('title.menu.continue'), () => startGame(false)] : null, [M('title.menu.new_game'), () => UI.open('characters')],   // (who plays is chosen as a game is begun: 63-character-menu.js)
    [M('title.menu.proving'), go(() => game.go('proving'))], [M('title.menu.playground'), go(() => game.go('playground', { hero: ED.hero.character }))], JOIN_titleItem(), [M('title.menu.gallery'), go(() => game.go('gallery'))],
    [M('title.menu.settings'), () => UI.open('settings')]].filter(Boolean);   // (its languages and full screen are Settings' rows)
}
/** another language (Settings, Interface; AI Hub Languages, Choosing the language), while the page has two or more and the address names none (E.lang.offer(): with ?lang= the hub's own menu is in
 *  charge): kept under lang:<the page>, and the game starts again in it, on the title (E.lang.choose; a deep link's hash is dropped first, so the page opens there) */
function chooseLanguage(code) {
  if (code === E.lang.code) return;
  try { window.history.replaceState(window.history.state, '', location.pathname + location.search); } catch (e) { /* no history */ }
  E.lang.choose(code);
}
function loadHeroOrNew(identity = CHAR.selected, seat = 0) { const s = loadSave(identity, seat); if (s) { const h = makeHero(s, identity); refreshPowers(h); computeStats(h); h.hp = h.maxHp; dressHero(h); return h; } return newHero(identity); }
/** play: a new hero (fresh, or there is none saved), or the one saved. A new one falls straight into depth 1 (58-way-down.js), and the town waits for his first homecoming, when he has gold and a find in hand: until
 *  then he is a newcomer (h.newcomer, in his save too: a tab closed on the way takes him back down) */
function startGame(fresh) {
  const none = fresh || !characterSave(); if (fresh) E.store.remove(characterSaveKey()); const h = ED.hero = none ? newHero() : loadHeroOrNew(); ED.savedLevel = null; if (none) { h.visits = {}; h.newcomer = 1; saveGame(); }
  if (h.newcomer) descend(Math.max(1, h.maxDepth || 1)); else goTown({ arrive: 'waystone' });
}
/** the title's head, as it is drawn and as the menu keeps clear of it: the logo (its scale sc, 3 where small, as on a
 *  short screen; its y, where the letters are taller drawn higher by about what they sink in their taller row, UI_px:
 *  clear of the line under it, a pixel or two under their English place) and that line, the hero's name and title (sub,
 *  its options sf, wrapped to wrap, and its y); lw, sw: the width each takes round the middle (the logo's depth and
 *  outline, the line's shadow); lf, foot: the first row under the logo, and under both, reckoned in this language's font
 *  (the logo's capitals and their depth, as low as they sink; the line's rows, E.font.height, its shadow, and where the device draws the
 *  letters a row more: Arabic's hang a pixel under their row) */
function titleHead(wrap = game.W - 8, small = game.H < 260) {
  const C = characterOf(ED.titleHero), top = UI.frame.t, sc = small ? 3 : 4, lo = { scale: sc }, ly = top + (small ? 5 : 14) - UI_px(lo), sy = top + (small ? 34 : 50);
  const sub = CAPS(C.name) + '  •  ' + C.title, sf = UI_tf({ align: 'center', shadow: '#05040a', outline: false, wrap }), rows = E.font.wrap(sub, wrap, sf);   // (the normal font on a TV)
  const logo = 'EMBERDEEP' /* not words: the game's name, shown alone */;
  const lw = E.font.width(logo, lo) + 6, lf = top + (small ? 5 : 14) + 7 * sc + 3 + (E.lang.big ? 2 : 0);
  return { logo, sc, ly, lw, lf, sub, sf, sy, sw: Math.max(...rows.map(s => E.font.width(s, sf) + 2)), foot: Math.max(lf, sy + E.font.height(rows.length, sf) + 1 + (E.lang.big ? 1 : 0)) };
}
/** the title's zoom for its hero (short screens closer: his character's own, titleZoom), and about how tall he stands in it */
const titleZoom = () => { const z = characterOf(ED.titleHero).titleZoom || [1.05, 1.75]; return game.H < 260 ? z[0] : z[1]; }, titleTall = () => Math.round(38 * titleZoom());
/** The title menu grows upward from the key legend, under the title's head (titleHead's foot; two pixels clear where the
 *  device draws the letters, their ink reckoned, not measured). Shorter windows use tighter rows, a phone held upright
 *  taller ones (a finger's target: about 44 CSS pixels); with the touch buttons on a screen held on its side they are a
 *  finger tall too, in two columns either side of the hero (one column of them would climb over the title). Where its
 *  rows won't fit under the head (a language of taller letters, the play file's longer menu) they close up to a pixel
 *  apart, as on a short screen; then, but under a finger, they grow no taller than their words (UI_bh(11)); then they
 *  stand in two columns either side of the hero (where the letters are taller, as soon as one column would leave him no
 *  room under the head: titleTall). The first column is on the side the language starts from (UI_col).
 *  Rows a finger tall never shrink (docs/CONTROLS-TOUCH.md rules 9 and 10, D109): on its side, where two columns won't
 *  fit under the head, they stand either side of it from the frame's top, or where the logo is too wide for that, under
 *  it and either side of its line (the head small, its line wrapped to the room between them and the columns as narrow
 *  as their widest words, where it must). Where none of these fits, two columns as tight as they go, a finger's rows
 *  standing over the head: no menu at any size the suites play, nor on the touch standard's phones as their makers make
 *  them (320 x 454 to 430 x 932 either way), but a squarish one on its side with big pixels (454 x 320 at 3x: a game 341
 *  wide, no room beside the logo).
 *  items: the menu's (titleItems); k rows a column, dx(i) an item's left from the middle, top(i) its top; base: the
 *  menu's foot; feet: where the hero stands; hd: the head (titleHead) */
function titleMenu(items) {
  // (rows tall enough for their words where the letters are taller, UI_bh; the menu's foot over the line under it, UI_up)
  const n = items.length, tall = !!TOUCH.el && UI_tall(), side = !!TOUCH.el && !tall, T = UI_bh(clamp(UI_finger(), 13, 60)), F = UI.frame, W = game.W, hd = titleHead(), k = Math.ceil(n / 2);
  const base = game.H - F.b - 8 - legendRows()[2] - UI_up(UI_tf()), room = base - hd.foot - (E.lang.big ? 2 : 0);
  const rowH0 = tall || side ? T : UI_bh(13), step0 = tall || side ? T + 4 : (game.H < 260 ? 14 : 16) + rowH0 - 13, lo = tall || side ? T : UI_bh(11);
  const fit = (m, r) => m * step0 <= r ? [rowH0, step0] : (s => s > rowH0 ? [rowH0, s] : s > lo ? [s - 1, s] : null)(Math.floor(r / m));   // ([row, step] for m rows in r pixels, or none)
  const bw0 = Math.min(side ? 124 : tall ? 240 : 118, Math.floor((W - 76) / 2) - 8);   // (two columns, gap pixels apart: the hero between them)
  const cols = ([rowH, step], h = hd, gap = 76, bw = bw0) => { const y = base - k * step; return { y, step, rowH, bw, k, base, feet: base - 12, hd: h, dx: i => UI_col(i < k ? 0 : 1, 2) ? gap / 2 : -gap / 2 - bw, top: i => y + (i % k) * step }; };
  const his = E.lang.big && !tall && fit(k, room) ? titleTall() : 0, one = side ? null : fit(n, room - his);
  if (one) { const [rowH, step] = one, y = base - n * step, b1 = tall ? Math.min(W - 40, 240) : 118; return { y, step, rowH, bw: b1, k: n, base, feet: y - 3, hd, dx: () => -b1 / 2, top: i => y + i * step }; }
  const under = fit(k, room); if (under) return cols(under);
  if (side) {   // (beside the head: mid, the room between two columns at the screen's sides, a notch's inset clear)
    const in2 = 2 * (Math.max(F.l, F.r) + 2) + 4, need = Math.min(bw0, Math.max(...items.map(q => E.font.width(q[0]))) + 6);
    for (const small of game.H < 260 ? [true] : [false, true]) {   // (by: beside the logo too; else under it, beside the line alone)
      const b = Math.min(bw0, Math.floor((W - in2 - titleHead(W - 8, small).lw) / 2)), by = b >= need, bw = by ? b : need, mid = W - in2 - 2 * bw;
      const h = titleHead(Math.min(W - 8, mid - 2), small), r = h.sw <= mid && fit(k, base - (by ? F.t : h.lf) - 2); if (r) return cols(r, h, Math.max(76, (by ? Math.max(h.lw, h.sw) : h.sw) + 6), bw);
    }
  }
  return cols([lo, lo + 1]);
}
/** the title's two lines of controls, for the device in use: the thumbs on touch, the stick and the buttons on a
 *  controller (glyphs), the keys and the mouse on a keyboard (every key from the engine's labels, as bound now). Each
 *  group a line (title.legend.*) in capitals, its {key:action} tags then filled with the labels as the legend shows them
 *  (the short form for a long name), {keys} with the skill slots'. o: { round: a 52in1 round's (no portal and no menu,
 *  as its touch bar has none: 61-controls.js), touch: whether the touch buttons are on (in place of TOUCH.el: the card
 *  hides them, 98-hub-card.js), use: a line for what the use key does there, in the place of its plain name (on touch
 *  after the buttons) }; with none, the title's */
function legendLines(o = {}) {
  const dev = ctlDevice(), thumbs = dev === 'touch' || ((o.touch === undefined ? !!TOUCH.el : !!o.touch) && dev !== 'gamepad' && UI.keyT < 0);   // touch buttons showing (and no key pressed yet): the thumbs, not the keys
  const K = a => { if (thumbs) return touchName(a); const l = keyLabel(a, false, dev); return l.length > 6 ? keyLabel(a, true, dev) : l; }, alt = CONTROL.handed === 'left';   // (Space, but LMB and ↑ for the long names)
  const slots = SLOT_ACTS.map(a => K(a)).join(' '), G = (id, v) => ISO_RUN(CAPS(TX(id, v)).replace(/\{key:(\w+)\}/g, (t, a) => ISO(K(a))).replace(/\{keys\}/g, () => ISO(slots)));   // (each label isolated in a right-to-left language: ISO)
  const keep = id => !o.round || (id !== 'title.legend.portal' && id !== 'title.legend.menu'), use = o.use || 'title.legend.use';
  return thumbs ? [
    G(alt ? 'title.legend.drag_right' : 'title.legend.drag_left') + '  •  ' + G(alt ? 'title.legend.buttons_left' : 'title.legend.buttons_right'),
    G('title.legend.buttons_top', { buttons: ['pause', 'bag', 'map', 'portal'].filter(a => !o.round || (a !== 'pause' && a !== 'portal')).map(touchName).join('  ') }) + (o.use ? '  •  ' + G(o.use) : '')]   // (the touch buttons' own names)
    : dev === 'gamepad' ? [['title.legend.left_stick', 'title.legend.right_stick', 'title.legend.slots', 'title.legend.dodge', 'title.legend.potion'].map(id => G(id)).join('  •  '),
      [use, 'title.legend.portal', 'title.legend.bag', 'title.legend.map', 'title.legend.loot', 'title.legend.menu'].filter(keep).map(id => G(id)).join('  •  ')]
    : [['title.legend.move', 'title.legend.mouse_aims', 'title.legend.slots', 'title.legend.dodge', 'title.legend.potion'].map(id => G(id)).join('  '),
      [use, 'title.legend.portal', 'title.legend.bag', 'title.legend.skills', 'title.legend.passives', 'title.legend.view', 'title.legend.menu'].filter(keep).map(id => G(id)).join('  ')];
}
/** the legend as drawn: [its rows, their step, the band's height]. The two lines in the tiny font (on a TV the normal
 *  one), each wrapped to the screen where it is too wide (a pad's first line is wider than a 4K TV's 405 game pixels; a
 *  language's longer words), the band as tall as they need (the title menu stands on it) */
function legendRows() {
  const L = legendLines(), f = UI_tf(), room = game.W - 12;
  // (a line too wide breaks between its key-and-action groups, never inside one: 'L2 POTION' stays whole)
  const pack = l => { const sep = l.includes('  •  ') ? '  •  ' : '  '; return UI_hintRows(l.split(sep), room, f, sep); };
  const R = L.flatMap(pack), lh = UI_lh(f.font ? 7 : 9, f); return [R, lh, f.font ? R.length * lh + 7 : R.length * lh + 5];
}
function legend(g, cx, Hb) {
  const [R, lh, bh] = legendRows(), f = UI_tf({ align: 'center', outline: false });
  R.forEach((l, i) => UI_say(g, l, cx, Hb - bh + 4 + i * lh, '#b8b0d0', f));
}
/** the title hero's kata, a 12 s loop: he looks round, flows through slash, backslash, spin and thrust, holds a guard, cheers */
const KATA = ['slash', 'backslash', 'spin', 'thrust'];
function titleKata(t) {
  const k = t % 12;
  if (k >= 3.2 && k < 5.6) {   // each move stretched to 0.6 s so the eye can follow it
    const j = Math.floor((k - 3.2) / .6), S = E.move(KATA[j]).spec, tot = S.wind + S.active + S.recover, x = ((k - 3.2) % .6) / .6 * tot;
    const st = x < S.wind ? { spec: S, phase: 'wind', u: x / S.wind } : x < S.wind + S.active ? { spec: S, phase: 'active', u: (x - S.wind) / S.active } : { spec: S, phase: 'recover', u: (x - S.wind - S.active) / S.recover };
    return { attack: st, expr: st.phase === 'active' ? 'shout' : null };
  }
  if (k >= 5.6 && k < 7.6) return { stance: 'ready' };
  if (k >= 10) return { pose: 'cheer', expr: k < 11 ? 'shout' : 'smile' };
  return {};
}
/** the town made ready while the title waits for him: the pictures its first sight needs (the ground, walls, houses, trees, stalls), two thirds of what the way in used to stand still for, are made ahead (r.ahead), a part
 *  a frame, each again until it has all it needs. The town they are drawn from is one of its own, built once, at a step of the title's (so a session replays the same), and let go: he comes to a fresh one */
const TOWN_AHEAD = { at: 1.3, parts: null, x: 0, y: 0, z: 0 };
function townAhead(r) {
  const A = TOWN_AHEAD, G = A.parts; if (!G || UI.stack.length) return;
  try { if (r.ahead(G[0], { x: A.x, y: A.y, z: G[0].z || A.z, zoom: OPT.zoom || 1.25 })) G.shift(); } catch (e) { E.warn('town:ahead', 'the town could not be made ready on the title: ' + (e && e.message)); G.length = 0; }
  if (!G.length) A.parts = null;
}
function townAheadPlan() {
  const save = characterSave(); if (!save || save.newcomer) { depthAheadPlan(Math.max(1, (save && save.maxDepth) || 1)); return; }
  const A = TOWN_AHEAD, L0 = (TOWN.build || TOWN.fallback)({}), cut = (list, n, draw) => Array.from({ length: Math.ceil(list.length / n) }, (_, i) => { const some = list.slice(i * n, i * n + n); return r => draw(some, r); });
  const a = ED.titleHero.aim, k = 16 * TUNE.camLead; A.at = Infinity; A.x = L0.start.x + Math.cos(a) * k; A.y = L0.start.y + Math.sin(a) * k; A.z = 8 + 90 * (DWN_on() && !characterOf(ED.titleHero).dropIn ? DWN_K.high : 1) * .7;   // (where the camera first looks: at him as he drops in, from as high as his own way in begins: lookAfter, townScene.enter, dropIn)
  A.parts = [r => L0.map.drawFloor(r), r => { if (L0.drawBack) L0.drawBack(r); if (L0.drawUnder) L0.drawUnder(r); }, r => L0.map.queueWalls(r)].concat(cut(L0.props, 60, (props, r) => drawProps({ props }, r)), cut(L0.things, 12, (things, r) => drawThings({ things }, r)));
}
/** the same for a new hero, who falls straight into a depth (startGame): what is seen as he comes down, high over his place and at it */
function depthAheadPlan(depth) {
  const A = TOWN_AHEAD, L0 = buildLevel(OPN_recipe(depth, 1)), cut = (list, n, draw) => Array.from({ length: Math.ceil(list.length / n) }, (_, i) => { const some = list.slice(i * n, i * n + n); return r => draw(some, r); });
  const a = Math.PI / 4, k = 16 * TUNE.camLead, near = (q, d) => Math.hypot(q.x - L0.start.x, q.y - L0.start.y) < d; A.at = Infinity; A.x = L0.start.x + Math.cos(a) * k; A.y = L0.start.y + Math.sin(a) * k; A.z = 8;
  const high = fn => Object.assign(fn, { z: 8 + 195 * .7 }); A.parts = [high(r => L0.map.drawFloor(r)), high(r => L0.map.queueWalls(r)), r => L0.map.drawFloor(r), r => L0.map.queueWalls(r)].concat(cut(L0.props.filter(q => near(q, 420)), 40, (props, r) => drawProps({ props }, r)), cut(L0.things.filter(q => near(q, 420)), 12, (things, r) => drawThings({ things }, r)));
}
const titleScene = {
  enter() {
    ED.mode = 'title'; UI.closeAll(); NT_title(); L.enabled = true; TITLE.t = 0; TITLE.idle = 0; OPN.on = qs.get('opening') !== 'off';   // (whoever begins here has the first two depths as they are chosen: 59-opening.js)
    // A failed trip to the playground belongs to this title. Tell him once, after the last game's news has gone.
    if (TITLE.doorLost) { TITLE.doorLost = false; DOOR_away(); }
    // the rune hall of the stress test, torch-lit, the hero waiting in its circle
    const rec = { depth: 1, seed: 5, name: 'The Rune Hall' /* not words: the title draws no HUD, so its name never shows */, theme: 'crypt', hue: 0, layout: 'halls', mechs: [], pool: [], size: [30, 24] };
    const w = 30, hh = 24, cells = new Array(w * hh).fill(0); for (let y = 0; y < hh; y++) for (let x = 0; x < w; x++) if (!x || !y || x === w - 1 || y === hh - 1) cells[y * w + x] = 1;
    for (const [px0, py0] of [[6, 5], [22, 5], [6, 17], [22, 17]]) for (let k = 0; k < 4; k++) cells[(py0 + (k >> 1)) * w + px0 + (k & 1)] = 2;
    const L0 = { kind: 'title', rec, depth: 0, name: rec.name, theme: REG.themes.crypt, hue: 0, w, h: hh, cells, tags: new Array(w * hh).fill(null), rooms: [{ x: 1, y: 1, w: w - 2, h: hh - 2, cx: w / 2, cy: hh / 2 }], things: [], props: [], torches: [], runes: [{ x: w * 8, y: hh * 8, r: 54 }], mechs: [], seen: new Uint8Array(w * hh), npcs: [] };
    L0.pal = CRYPT; L0.map = new E.TileMap({ w, h: hh, tile: T16, cells, types: REG.themes.crypt.walls, chunks: true, floorTex: (x, y, tag) => cryptFloor(L0, x, y, tag, CRYPT) }); L0.flow = new E.FlowField(L0.map);
    for (const [x, y] of [[10, 8], [20, 8], [10, 16], [20, 16]]) L0.torches.push({ x: x * T16, y: y * T16, t: Math.random() * 9, kind: 'brazier', color: '#ff9a4a', r: 4.5, solid: true });
    L0.start = { x: w * 8, y: hh * 8 };   // the centre of the rune circle
    enterWorld(L0); L.ambient = .1;
    const h = ED.hero || loadHeroOrNew(); ED.titleHero = h; h.x = L0.start.x; h.y = L0.start.y; h.facing = Math.PI / 2 * .9; h.aim = h.facing; h.act = null; h.z = 0;
    game.cam.snap = true; game.setZoom(1.75); playSong('title');
  },
  update(dt) {
    TITLE.t += dt; measureNext(); if (TITLE.t > TOWN_AHEAD.at) townAheadPlan();
    if (updateUI(dt)) return;
    const h = ED.titleHero, items = titleItems();
    const C = characterOf(h), zoom = titleZoom();
    if (game.zoom !== zoom) game.setZoom(zoom);
    // left alone (no key, button, stick, click, tap or move of the mouse: 91-attract.js) with no panel open (a panel
    // stops it, unlike attr-10s-v3's letter: D165), the attract mode's clips play in order
    TITLE.idle = ATT_quiet(dt, TITLE.idle);
    if (TITLE.idle > ATT.idle && !UI.stack.length) { TITLE.idle = 0; attractNext(); return; }
    const pose = C.titlePose ? C.titlePose(TITLE.t) : titleKata(TITLE.t);   // the Wanderer's kata, or the character's own loop
    h.rig.update(dt, Object.assign({ x: h.x, y: h.y, z: 0, facing: E.lerpAng(h.facing, Math.PI / 2 + Math.sin(TITLE.t * .4) * .5, .02) }, pose));
    h.facing = h.rig.facing;
    for (const b of ED.L.torches) b.t += dt;
    const inp = game.input;
    if (inp.repeat('menuUp')) { TITLE.menu = (TITLE.menu + items.length - 1) % items.length; sfx('select'); UI.keyNav = true; }
    if (inp.repeat('menuDown')) { TITLE.menu = (TITLE.menu + 1) % items.length; sfx('select'); UI.keyNav = true; }
    const M = titleMenu(items);   // (two columns: left and right cross between them, as the pause menu's)
    if (M.k < items.length && (inp.repeat('menuLeft') || inp.repeat('menuRight'))) { TITLE.menu = TITLE.menu >= M.k ? TITLE.menu - M.k : Math.min(items.length - 1, TITLE.menu + M.k); sfx('select'); UI.keyNav = true; }
    if (inp.pressed('confirm') || inp.pressed('start')) { inp.consumeAll(); sfx('confirm'); items[clamp(TITLE.menu, 0, items.length - 1)][1](); }
    if (Math.random() < dt * 8) { const b = rnd.pick(ED.L.torches); P.add({ kind: 'ember', x: b.x + (Math.random() - .5) * 6, y: b.y + (Math.random() - .5) * 6, z: 14, vx: (Math.random() - .5) * 14, vy: (Math.random() - .5) * 14, vz: 20 + Math.random() * 40, max: 1.2, color: '#ff8a3a' }); }
    // the hero stands just above the menu (between its two columns, on its side): slide the look point toward (or away
    // from) the camera until his feet sit there
    const v = game.view, fl = Math.hypot(v.fx || 0, v.fy === undefined ? 1 : v.fy) || 1, fx = (v.fx || 0) / fl, fy = (v.fy === undefined ? 1 : v.fy) / fl;
    const a = v.p(h.x, h.y, 0), b = v.p(h.x + fx * 10, h.y + fy * 10, 0), s = (b[1] - a[1]) / 10, k = Math.abs(s) > .05 ? clamp((game.H / 2 - M.feet) / s, -150, 150) : 0;
    // In profile a step towards the camera cannot change the height of his feet.
    game.focus(h.x + fx * k, h.y + fy * k, v.isSide ? (game.H / 2 - M.feet) / v.bz : 0);
  },
  draw(r) {
    const L0 = ED.L, h = ED.titleHero;
    L0.map.drawFloor(r); L0.map.queueWalls(r); drawTorches(L0, r);
    r.shadow(h.x, h.y, 5.5, .55);
    r.actor(h.x, h.y, 0, (g, ox, oy) => h.rig.draw(g, ox, oy, r.view), {});
    h.rig.drawSmear(r, h.smear || undefined);   // the kata's swings leave the same ribbon as in play
    L.add(L0.w * 8, L0.h * 8, 3, 78, .55 + .12 * Math.sin(game.time * 1.7), { color: '#4fe0cc', shadow: true });
    r.overlay(g => {
      const W = r.W, H = r.H, cx = W / 2, a = clamp(TITLE.t / 1.2, 0, 1), F = UI.frame, top = F.t, Hb = H - F.b;   // clear of a phone's status bar and home bar
      const items = titleItems(), M = titleMenu(items), bw = M.bw, hd = M.hd;   // laid out up from the key legend, so every item shows (the head as the menu keeps clear of it)
      px.blend(g, .55 * a, 'normal', () => { for (let y = 0; y < Math.max(64 + top, hd.foot + 3); y++) px.rect(g, 0, y, W, 1, '#05040a'); });   // (the dark band behind the head, as deep as it is)
      E.font.title(g, hd.logo, cx, hd.ly, { scale: hd.sc, colors: ['#fff6c8', '#ffd36a', '#ff8a3a', '#b83a1a'], depth: 3, align: 'center' });
      UI_say(g, hd.sub, cx, hd.sy, characterOf(h).color, hd.sf);
      items.forEach(([label, fn], i) => { if (button(g, cx + M.dx(i), M.top(i), bw, M.rowH, label, () => { TITLE.menu = i; FS.auto(); fn(); }, { focus: TITLE.menu === i }) && !UI.keyNav) TITLE.menu = i; });   // (the mouse moves the one highlight; keys and a pad go on from it)
      const h2 = ED.titleHero; if (characterSave()) UI_say(g, CAPS(TX('title.save.level', { level: NUM(h2.level) }) + '  •  ' + TX('title.save.deepest', { depth: NUM(h2.maxDepth) })), cx, M.base + 1, '#c8c0d8', UI_tf({ align: 'center', outline: '#05040a' }));
      const lb = legendRows()[2]; px.blend(g, .7, 'normal', () => px.rect(g, 0, Hb - lb, W, lb + F.b, '#05040a'));   // (the band: taller on a TV, its rows in the normal font)
      legend(g, cx, Hb);
      UI_say(g, ('v' + E.version + ' • ' + E.build).toUpperCase(), W - F.r - 4, Hb - lb - (UI_tv() ? 10 : 8) - UI_up(UI_tf()), '#6f6788', UI_tf({ align: 'right', outline: false }));   // which release and build this is
    });
    drawPanels(r); townAhead(r);
  }
};

/* ---------- TOWN ---------- */
const talk = new E.Dialog(game, { bg: ['#2a2040', '#141024'], border: '#c8b8e8' });
const townScene = {
  exit() { talk.close(); TOWN_HOLD.use = null; MOV_leave(); },
  enter(o = {}) {
    ED.mode = 'town'; ED.depth = 0; UI.closeAll(); BUS.clear('level');
    const L0 = (TOWN.build || TOWN.fallback)(o);   // (o.inside: a house of the Lantern Quarter, its room in place of Emberhold, ED.L.inside naming it: 57-quarter.js, D135)
    L0.mechs = []; enterWorld(L0);
    const h = ED.hero; const fell = ED.heroes.every(q => q.dead); ED.heroes.forEach(reviveIfDead);   // (every hero up again; player 1 is placed, the seats round him)
    const at = o.arrive === 'portal' && L0.portalSpot ? { x: L0.portalSpot.x, y: L0.portalSpot.y + 22 } : L0.start;   // step off the portal, not onto it
    h.x = at.x; h.y = at.y; h.vx = h.vy = 0; h.act = null; for (const q of ED.heroes) { q.potions = q.maxPotions; q.hp = q.maxHp; }
    if (at.facing !== undefined) h.facing = h.aim = at.facing;   // (a house's door: facing in, and out again)
    const from = o.arrive === 'waystone' ? 90 : 0, first = !!(h.newcomer && L0.emberhold); if (first) h.newcomer = undefined; PTY_place(h, from);   // (from: the height he drops in from, and the seats after him)
    if (ED.savedLevel && L0.waystone) L0.portal = Object.assign({}, L0.portalSpot || { x: L0.waystone.x + 30, y: L0.waystone.y + 10 }, { t: o.arrive === 'portal' && DWN_on() ? 1 : 0 });   // (the portal home waits in Emberhold, not in a house; open already, where he comes out of it)
    if (from) dropIn(h, from);
    if (o.arrive === 'portal' && L0.portalSpot && DWN_on()) DWN_partyOut(L0.portalSpot, false);   // (he steps out of it, a hand first: 58-way-down.js)
    else if (o.arrive === 'portal') { h.facing = h.aim = Math.PI / 2; h.inv = 1; P.ring(at.x, at.y - 22, 3, 22, '#8ab4ff', .45); P.dust(h.x, h.y, 0, 8, { speed: 34 }); P.glints(h.x, h.y, 12, 10, '#bff6ff', 16); }   // he steps out of the portal
    game.cam.snap = true; playSong(L0.music || 'town'); if (L0.mix) L0.mix(); if (L0.TWL && o.arrive !== 'door' && o.arrive !== 'quarter') TWL_welcome(L0, first, fell); saveGame();   // (mix: the town's song as heard here, muffled in a house; the welcome: 56b-town-life.js)
    if (first) { const tells = () => { notify(CAPS(TX('scene.intro.waystone')), '#bff6ff', 5); notify(CAPS(TX('scene.intro.quarter')), '#ffd27a', 5); }; const met = L0.TWL && L0.TWL.C; showCard(TX('scene.intro.title'), CAPS(TX('scene.intro.sub')), null, met ? 3 : 4); if (met) { met.tells = tells; UI.card.top = TWL_titleAt(); } else game.after(4.5, tells); }   // (not over the faces of those who cheer him: the title at the top edge, and the rest once he goes his way, or they have had their moment)
    if (L0.emberhold) TRN_enter();   // (the straw man and Harrow's anvil belong to the square he is in, never the one drawn ahead on the title)
    if (L0.arrived) L0.arrived(o);   // (a room of the quarter, once he stands in it: #at/<key> opens its exhibit's panel, 57-quarter.js)
  },
  update(dt) {
    if (TOWN_HOLD.use && (UI.top() || talk.open)) TOWN_HOLD.use = null;   // (a panel or a talk opened mid-hold: the hold is over, no shop later; before the returns below)
    if (talk.open && game.input.pressed('pause') && !UI.modal) UI.open('pause');
    if (talk.open && UI.modal) { updateUI(dt); if (!DEV.paused) townLife(dt); return; }
    if (talkStep(dt)) { UI.prompt = UI.promptVerb = UI.promptFn = null; if (UI.modal) updateUI(dt); townLife(dt); return; }   // (worldStep, which clears the prompt, does not run: clear it here, or it draws under the box)
    const waiting = updateUI(dt);
    const L0 = ED.L, h = ED.hero, inp = game.input;
    if (waiting) { UI.prompt = UI.promptVerb = UI.promptFn = null; if (!DEV.paused) { townLife(dt); townServed(L0); } return; }
    if ((L0.saveT = (L0.saveT || 0) + dt) > 20) { L0.saveT = 0; saveGame(); }   // purchases, crafting and gambling are kept even if the tab closes
    // a click on a person in reach starts a chat (the way to talk to the shopkeepers, whose E opens the shop at once).
    // Checked before the world step, so the same click does not also swing the sword
    const chat = inp.pressed('click') && !feelOpen(h) && !(h.act && h.act.slots) && townChatTarget(L0, h);   // (nor while he picks on the wheel, or dances: 89-feelings.js)
    if (chat) { inp.consumeAll(); talkTo(chat); townLife(dt); return; }
    worldStep(dt, { town: true, canAct: true });
    for (const n of L0.npcs) updateNPC(n, dt);
    townServed(L0);
    const use = useOf(h) || useAt(h) ? null : townUse(L0, h);   // (a use of 17-hands.js that stands here: its prompt is up already)
    if (use) heroPrompt(h, use.label, use.verb, use.fn);
    const T = TOWN_HOLD;   // a controller at a shopkeeper: a tap of interact opens the shop, a hold talks (the mouse clicks them to talk)
    if (T.use && (T.use.label !== (use && use.label) || !inp.down('interact'))) { if (T.use.label === (use && use.label)) T.use.fn(); T.use = null; }
    else if (T.use && (T.t += dt) > .35) { T.use.hold(); T.use = null; }
    else if (use && use.hold && inp.lastDevice === 'gamepad' && inp.pressed('interact')) { inp.consume('interact'); T.use = use; T.t = 0; }
    else if (!T.use) promptUse(h);
    for (let k = 1; k < ED.heroes.length && !UI.modal; k++) {   // (another player's use: the shops, the waystone and the place's own things; the chats are player 1's)
      const q = ED.heroes[k], own = useOf(q) || useAt(q), u = !own && heroKeys(q) && townUse(L0, q); if (u) heroPrompt(q, u.label, u.verb, u.fn); if (u || own) promptUse(q);
    }
    const by = L0.portal && ED.savedLevel && DWN_taker(L0.portal, 10); if (by) throughPortal(by, L0.portal, returnThroughPortal);   // (any hero walking in takes the party)
  },
  draw(r) { worldDraw(r); }   // (worldDraw draws the talk: under a modal panel, else over the panels)
};
/** what E does where the hero stands. The waystone always wins when he touches it (Ilsa and Pip stand close by and
 *  must never steal its prompt); otherwise the nearest person or thing in reach: a shopkeeper opens the shop at once
 *  (the greeting is a bubble over them, not three presses of dialog), anyone else talks; a town's L.uses (the stash
 *  chest, a bench) are things with { x, y, r, label, use(), can(h) } */
const TOWN_HOLD = { use: null, t: 0 };
/** a service's prompt (its line: '{name}' the shopkeeper's) and its one word for the touch Use button, by n.S.service;
 *  any other service is a visit */
const TOWN_VERB = { vendor: 'scene.use.trade', smith: 'scene.use.craft', mystic: 'scene.use.consult', waystone: 'scene.use.travel' }, TOWN_WORD = { vendor: 'scene.verb.trade', smith: 'scene.verb.craft', mystic: 'scene.verb.consult', waystone: 'scene.verb.travel' };
function townUse(L0, h) {
  if (L0.waystone && Math.hypot(L0.waystone.x - h.x, L0.waystone.y - h.y) < 22) return { label: '{key:interact} ' + TX('scene.use.waystone'), verb: TX('scene.verb.travel'), fn: () => { UI_openFor(h, 'waystone'); UI.keyNav = true; } };   // opened by key: Enter picks the highlighted depth
  let best = null, bd = 1e9; const guest = heroSeat(h) > 0;   // (a talk is player 1's: another player's use passes the townsfolk who only talk)
  for (const n of L0.npcs) {
    const p = n.post && n.post(h), d = Math.min(Math.hypot(n.x - h.x, n.y - h.y), p ? Math.hypot(p[0] - h.x, p[1] - h.y) : 1e9), svc = n.S.service && UI.panels[n.S.service] ? n.S.service : null; if (d >= (n.S.talkR || 26) || d >= bd || (guest && !svc)) continue;   // (post: his shop, for as long as he is away from it: 56b-town-life.js)
    // a shopkeeper's E opens the shop; a chat is a click on them (the mouse), or a hold of the button (a controller)
    if (n.TWL_crowd && (!svc || svc === 'waystone')) continue;   // (he has run up to him: what he offers comes after everything else, below; and Ilsa, who salutes him, leaves the waystone to the waystone)
    bd = d; best = svc ? { label: '{key:interact} ' + TXS(...[[TOWN_VERB[svc] || 'scene.use.visit', { name: n.S.name }]].concat(guest ? [] : ['scene.use.chat.mouse', 'scene.use.chat.pad'])), verb: TX(TOWN_WORD[svc] || 'scene.verb.visit'), fn: () => serveNPC(n, h), hold: () => talkTo(n) } : { label: '{key:interact} ' + TX('scene.use.talk_to', { name: n.S.name }), verb: TX('scene.verb.talk'), fn: () => talkTo(n) };
  }
  for (const u of L0.uses || []) { const d = Math.hypot(u.x - h.x, u.y - h.y); if (d < u.r && d < bd && (!u.can || u.can(h))) { bd = d; best = { label: u.label, verb: u.verb || TX('scene.verb.use'), fn: () => u.use(h) }; } }
  if (!best) for (const n of L0.npcs) if (n.offers && Math.hypot(n.x - h.x, n.y - h.y) < 30) return n.offers(h);   // (a hand held up to him: 56b-town-life.js; anybody's, a guest's too)
  return best;
}
/** open a shopkeeper's panel straight away: they turn to the hero, greet in a bubble, and keep him company while it is
 *  open (h: the hero served, who owns the panel: UI_openFor) */
function serveNPC(n, h) {
  const S = n.S, L0 = ED.L, pool = S.hi || [];
  if (!n.bubble && pool.length) { let t = pool[Math.floor(Math.random() * pool.length)]; if (t === n.lastHi && pool.length > 1) t = pool[(pool.indexOf(t) + 1) % pool.length]; n.lastHi = t; say(n, t, 2.4); }
  n.talking = true; n.rig.kick(2); L0.serving = n;
  UI_openFor(h, S.service, { npc: n }); UI.keyNav = true;   // opened by key: driven by keys
}
/** the shop closed: the shopkeeper says goodbye and goes back to work */
function townServed(L0) {
  const n = L0.serving; if (!n || UI.isOpen(n.S.service)) return;
  L0.serving = null; n.talking = false; if (TOWN.handOver) TOWN.handOver(n); const b = n.S.bye; if (b && b.length) say(n, b[Math.floor(Math.random() * b.length)], 2.2);
}
/** the person under the mouse, if the hero stands close enough to chat (their body on screen, feet to head) */
function townChatTarget(L0, h) {
  const m = UI.mouse, v = game.view, s = v.scale || 1, o = SPL_camera(h); let best = null, bd = 1e9; if (!o) return null;   // (o: where his camera is; none where the mouse is over another player's view)
  for (const n of L0.npcs) {
    if (Math.hypot(n.x - h.x, n.y - h.y) > (n.S.talkR || 26) + 22) continue;
    const sz = n.rig.o.size || 1, w = z => { const q = v.p(n.x, n.y, z); return [q[0] - o[0], q[1] - o[1]]; }, [fx, fy] = w(n.z || 0), [, hy] = w((n.z || 0) + 34 * sz), hw = 7 * s * sz;
    if (m.x < fx - hw || m.x > fx + hw || m.y < hy - 3 || m.y > fy + 3) continue;
    const d = Math.abs(m.x - fx); if (d < bd) { bd = d; best = n; }
  }
  return best;
}
/** the talk dialog: E (the key that opened it) and a left click turn its pages too, not only Space / Enter */
function talkStep(dt) {
  if (!talk.open) return false;
  const inp = game.input;
  if ((inp.pressed('interact') && !inp.pressed('confirm')) || inp.pressed('click')) {
    const byKey = !inp.pressed('click'); inp.consume('interact'); inp.consume('click'); inp.consume('s0');
    if (talk.typing) talk.shown = talk.pageLen;
    else if (talk.i < talk.pages.length - 1) { talk.i++; talk.shown = 0; }
    else { talk.close(); sfx('confirm'); if (talk.onDone) talk.onDone(); if (byKey) UI.keyNav = true; return true; }   // a service panel opened by key is driven by keys
  }
  return talk.update(dt);
}
function townLife(dt) {
  const L0 = ED.L, h = UI_hero(); for (const n of L0.npcs) updateNPC(n, dt); for (const b of L0.torches) b.t += dt; if (L0.theme && L0.theme.ambience) L0.theme.ambience(L0, dt);
  for (const t of L0.things) if (t.lives && !t.dead) t.update(dt);   // (a thing that lives behind a panel: an exhibit's diorama, 57-quarter.js)
  const n = talk.open && L0.npcs.find(q => q.talking);
  if (!heroKeepsPose(h)) {
    const to = n || L0.serving; if (to && !h.act?.seated) h.facing = E.approachAng(h.facing, angTo(h, to), dt * 8);   // the hero turns to whoever he talks to, or is served by
    const does = heroWaits(h, dt); h.rig.update(dt, Object.assign({ x: h.x, y: h.y, facing: h.facing, pose: UI.modal || does ? null : 'hips' }, does));   // (he nods, listens, waits with his arms folded: 96-hero-manners.js)
  }
  for (const q of ED.heroes) if (q !== h && !heroKeepsPose(q)) q.rig.update(dt, { x: q.x, y: q.y, facing: q.facing });   // (his friends stand by)
  if (n) {   // frame the two of them above the dialog box: look at their midpoint, slid toward the camera by ~34 px
    const v = game.view, fl = Math.hypot(v.fx || 0, v.fy === undefined ? 1 : v.fy) || 1, fx = (v.fx || 0) / fl, fy = (v.fy === undefined ? 1 : v.fy) / fl, mx = (h.x + n.x) / 2, my = (h.y + n.y) / 2;
    const a = v.p(mx, my, 0), b = v.p(mx + fx * 10, my + fy * 10, 0), s = (b[1] - a[1]) / 10, k = Math.abs(s) > .05 ? clamp(34 / s, -80, 80) : 0;
    game.focus(mx + fx * k, my + fy * k, 8); PTY_lookAt(mx + fx * k, my + fy * k, 8);
  }
}
function reviveIfDead(h) { if (h.dead || !h.alive) { h.AIL = null; reviveHero(h); } }   // (carried out of the fight: no thaw or recoil to finish in the next place)
function talkTo(n) {
  const S = n.S; n.talking = true;
  const lines = Array.isArray(S.lines) ? [S.lines[(n.talks = (n.talks || 0) + 1) % S.lines.length]] : typeof S.lines === 'function' ? S.lines(n, ED.hero) : ['...'];
  // the box sits above the HUD's bottom row (skill bar, potions, gold, the skill-point line) so nothing is clipped under it
  const dh = Math.max(talk.lines * E.font.lineHeight() + 9, 48), y = Math.max(16, game.H - UI.frame.b - 42 - dh);
  talk.say(lines, { name: S.name, portrait: n.rig, y, onDone() { n.talking = false; } });   // a chat only: E opens a shopkeeper's panel (serveNPC)
}
/** hero h has walked into portal pt: he steps through (58-way-down.js), then go() takes the party; not while one steps in or out of it already */
function throughPortal(h, pt, go) { if (ED.heroes.some(q => q.act && q.act.pt)) return; if (!DWN_on()) { go(); return; } sfx('portal'); DWN_through(h, pt, go); }
function returnThroughPortal() { const S = ED.savedLevel; if (!S) return; sfx('portal'); game.go('level', { resume: S }); }

/* ---------- A DEPTH ---------- */
/** the death panel waits for the fall: 2.2 s of game time, or 3.4 s on the wall clock (the fall plays in slow motion)
 *  once a rig that tracks its fall (Codex) has landed; the open panel stops the world, so it must not freeze the hero mid-fall */
function deathPanelDue(h) {
  return h.deadT > 2.2 || wallClock() - (h.deadAt || 0) > 3.4 && !(h.rig && h.rig.fall < .95);
}
const levelScene = {
  enter(o = {}) {
    ED.mode = 'level'; UI.closeAll(); BUS.clear('level');
    const h = ED.hero; ED.heroes.forEach(reviveIfDead);   // (every hero up again; player 1 is placed, the seats round him)
    if (o.resume) {   // back through the portal: the level exactly as it was, the slain where they lay (one holds a plate down)
      const S = o.resume; ED.savedLevel = null;
      enterWorld(S.L); ED.depth = S.L.depth; ED.foes.push(...S.foes); ED.drops.push(...S.drops); ED.corpses.push(...S.corpses || []); ED.boss = S.boss;
      for (const m of ED.corpses) foeLiesBack(m);
      for (const m of ED.foes) {
        if (!m.alive) foeLiesBack(m);   // (slain in the last step, before the dead are gathered: updateFoes)
        else if (!MOV.off && m.kind === 'bloater' && m.ai.swell !== undefined) MON_swellRing(m);
      }
      const pt = S.L.portal; h.x = pt.x; h.y = PTY_footing(S.L, pt.x, pt.y + 8, h.r || 5) ? pt.y + 8 : pt.y; h.inv = 1; P.ring(pt.x, pt.y, 3, 20, '#8ab4ff', .45); P.dust(h.x, h.y, 0, 8, { speed: 34 }); S.L.portal = null; PTY_place(h); for (const q of ED.heroes) if (q !== h) q.inv = 1;
      if (DWN_on()) DWN_partyOut(pt, true);   // (and it closes behind him)
      for (const id of S.L.mechs) { const M = REG.mechanics[id]; if (M && M.start) M.start(S.L); } HND_start(S.L, true);
      playSong(S.L.theme.music || 'deep'); game.cam.snap = true; return;
    }
    const depth = o.depth || 1; ED.depth = depth; ED.stats.kills = 0;
    const visit = OPN_counts(h, depth), rec = OPN_recipe(depth, visit), L0 = buildLevel(rec);   // (the first visits of depths 1 and 2 are chosen: 59-opening.js)
    enterWorld(L0); populate(L0);
    for (const id of L0.mechs) { const M = REG.mechanics[id]; if (M && M.start) M.start(L0); }
    h.x = L0.start.x; h.y = L0.start.y; h.vx = h.vy = 0; h.act = null; h.facing = h.aim = Math.PI / 4; PTY_place(h, o.round ? 0 : 150, { way: true });
    if (!o.round) dropIn(h, 150, { way: true });   // (a 52in1 round's first depth: he stands on the rune circle for the 3-2-1)
    const M = rec.newMech && REG.mechanics[rec.newMech];
    const first = M && !(h.seenMech || []).includes(M.id + (depth > PLANNED ? ':' + rec.mechs.join('+') : ''));
    const C = levelCardInfo(L0), after = !o.round && DWN_on() ? 1 : 0; if (rec.stage) showCard(C.title, C.sub, null, OPN.card); else showCard(C.title, C.sub, C.mech, (first ? 6 : 4) + after, after);   // (a combination card lists each element's rule and how they combine; after: its name over the fall, its rules as he is on his feet. The opening's two say their name alone: what is new there shows itself)
    if (M) { h.seenMech = h.seenMech || []; h.seenMech.push(M.id + (depth > PLANNED ? ':' + rec.mechs.join('+') : '')); }
    for (const q of ED.heroes) if (depth > q.maxDepth) q.maxDepth = depth;
    DWN_song(L0, !o.round); game.cam.snap = true; saveGame();
    BUS.emit('levelStart', { L: L0 });
  },
  exit() {
    const S = ED.savedLevel; BUS.emit('levelEnd', { L: ED.L }); if (S && S.L === ED.L) Object.assign(S, { foes: ED.foes.slice(), drops: ED.drops.slice(), corpses: ED.corpses.slice() });   // (what the leaving ended is in the level that is kept: a foe finished off, what it dropped)
    slowMoReset(SLOW.raw === undefined ? SLOW.base : SLOW.raw);
  },
  update(dt) {
    if (talkStep(dt)) return;
    if (updateUI(dt)) return;
    const L0 = ED.L;
    worldStep(dt); for (const q of ED.heroes) promptUse(q);
    const fell = PTY_down(); if (fell) { if (deathPanelDue(fell) && !UI.isOpen('death')) UI.open('death'); return; }   // (nobody stands: the last to fall)
    for (const q of ED.heroes) { const K = heroKeys(q); if (K && K.pressed('portal')) openTownPortal(q); }   // (each player's own portal key)
    if ((L0.saveT = (L0.saveT || 0) + dt) > 30) { L0.saveT = 0; saveGame(); }   // autosave: a closed tab loses half a minute at most
    // wake the boss when the hero reaches its arena; open the exit when it falls
    const B = ED.boss, nest = B && B.HVY_from || B;   // (while her silk is being drawn, it is her nest that a second hero must keep clear of)
    if (B && B.dormant && nearHero(nest.x, nest.y, 130)) wakeBoss(B);
    if (L0.exit && !L0.exit.open && (!B || !B.alive)) { L0.exit.open = true; notify(CAPS(TX('scene.waystone_wakes')), '#6fd6cc', 3); sfx('chime'); }
    // the exit: stand on it for a moment and it takes you down. With several heroes it waits for every one who stands (a
    // fallen one comes along), and says whom it waits for
    const S = standing(), on = L0.exit && L0.exit.open ? S.filter(q => DWN_onStone(q, L0)) : [], down = clearedNow(L0);   // (not one who rides a giant over it, or is in its arms)
    if (down) for (const q of S) heroPrompt(q, down, null, null);
    else if (on.length && on.length === S.length) {
      // Keep counting, but let a hand already offered on the stone finish the lift. DLV_walk brings them home before the leap.
      const lifting = L0.DLV?.phase === 'lift' && on.some(q => q.act?.delver === L0.DLV);
      L0.exitT = (L0.exitT || 0) + dt; if (!lifting) for (const q of on) heroPrompt(q, CAPS(TX('scene.descending')), null, null);
      const now = DWN_on() && on.some(q => { const K = !DWN_auto(q) && heroInput(q); return !!K && !HND_slip(q) && K.pressed('interact') && (!q.act || q.act.cancel !== false); });   // (the use key goes at once; a press that had something else to use is used up: promptUse, and one meant for a foe who has just slipped out of reach takes nobody down: 17-hands.js)
      if ((L0.exitT > .7 || now) && !lifting && !L0.leaving) { L0.leaving = true; sfx('portal'); levelCleared(on[0], L0); DWN_allIn(on, L0.exit, () => descend(ED.depth + 1)); }   // (they leap in, one after another: 58-way-down.js)
    } else if (L0.exit) { L0.exitT = 0; if (on.length && !L0.leaving) PTY_waiting(on, S); }
    // the town portal: walk in to go home (the level is kept until you come back or go down elsewhere); any hero walking in
    // takes the party
    const by = L0.portal && L0.portal.t > .6 && DWN_taker(L0.portal, 9);
    if (by) throughPortal(by, L0.portal, () => { ED.savedLevel = { L: L0, foes: ED.foes.slice(), drops: ED.drops.slice(), corpses: ED.corpses.slice(), boss: ED.boss }; if (!DWN_on()) sfx('portal'); goTown({ arrive: 'portal' }); });
  },
  draw(r) { worldDraw(r); }   // (an attract clip's demo line is the scene runner's: 91-attract.js)
};

// what hands find in a depth (17-hands.js): the second lot, once the scenes have laid out their props (53-scenes.js; the first is placed before them: 51-themes.js),
// and before the hub prints the place (98-hub.js); then the depth begins for each
BUS.on('levelStart', ({ L: L0 }) => { HND_place(L0, true); HND_start(L0, false); });
/** a time as minutes and seconds (1:05), in the player's digits */
const clockTime = v => NUM(Math.floor(v / 60)) + ':' + E.lang.num(Math.floor(v % 60), { minimumIntegerDigits: 2, useGrouping: false });
/** a depth is done: record the time (best times per depth for speedrunners) and say how it went */
function levelCleared(h, L0) {
  const tm = L0.t || 0; h.best = h.best || {}; const pb = !ED.round && ED.heroes.length < 2 && (!h.best[L0.depth] || tm < h.best[L0.depth]);   // (a 52in1 round's hero is new: its depths' bests would say nothing; a party's time is no one hero's)
  if (pb && !ED.demo) h.best[L0.depth] = +tm.toFixed(2);
  sayCleared(L0, L0.depth, tm, ED.stats.kills, pb);
  BUS.emit('levelClear', { L: L0, h, t: tm });
}
/** the words of it, twice: at the foot of the picture while they leap in (L.cleared: levelScene, 98-net.js netStairs), where they hide nobody, and among the notices, which wait until he is down (60-ui-core.js NT_held) */
function sayCleared(L0, depth, tm, kills, pb) {
  L0.cleared = CAPS(TX('scene.cleared', { depth: NUM(depth), time: clockTime(tm) }) + (pb ? '  ' + TX('scene.cleared.best') : '') + '  •  ' + TX('scene.cleared.kills', { count: kills })); notify(L0.cleared + TRS_tally(L0), pb ? '#8fe3ff' : '#c8c0d8', 4);   // (his chests in the notice alone: at the foot of a phone's picture there is room for no more)
}
/** what is said to one who is on his way down through the ring of L0, or null: he is not, or a round that is over says it all */
const clearedNow = L0 => DWN_on() && L0.leaving && !(ED.round && ED.round.done) ? L0.cleared || null : null;

/* ---------- THE PROVING GROUNDS: the stress test lives on as an endless horde in the rune hall ---------- */
const PROVE = { wave: 0, next: 0 };
const PROVE_CORE = ['husk', 'skeleton', 'knight', 'slime', 'wisp'];
/** every other monster that can come in a pack, easiest first (their minDepth), for the Proving Grounds' widening waves */
function proveExtras() { return Object.keys(REG.archetypes).filter(id => { const A0 = REG.archetypes[id], t = A0.tags || []; return !PROVE_CORE.includes(id) && !A0.bossBody && !A0.noPack && !t.includes('boss') && !t.includes('object') && (A0.minDepth || 1) < 900; }).sort((a, b) => (REG.archetypes[a].minDepth || 1) - (REG.archetypes[b].minDepth || 1)); }
/** wave w of them (1 the first): n monsters, of which kinds, the newcomer among them, and whether a composed boss comes too: the horde grows and
 *  widens, the stress test's five, then one more kind of monster each wave (the whole bestiary by wave ~17), a boss every tenth */
function proveWave(w) {
  const extras = proveExtras();
  return { n: Math.round((12 + w * 10) * DIFF.density * (PTY.vs ? TUNE.vsWaves : 1)), boss: w % 10 === 0, kinds: PROVE_CORE.concat(extras.slice(0, Math.max(0, w - 2))), fresh: w > 2 && w - 2 <= extras.length ? extras[w - 3] : null };
}
/** what is said as wave w comes */
function proveSays(w, W = proveWave(w)) {
  notify(CAPS(TX('scene.wave', { wave: NUM(w) }) + ' • ' + TX('scene.wave.monsters', { count: W.n }) + (W.boss ? ' • ' + TX('scene.wave.boss') : W.fresh ? ' • ' + TX('scene.wave.new', { name: REG.archetypes[W.fresh].name || W.fresh }) : '')), '#ff9a3a', 2.5);
}
/** the boss of wave w, composed and filed (once): its id, the same on every copy of a shared world */
const proveBoss = w => composeBoss(100 + w, RNG(w * 97));
const provingScene = {
  enter() {
    ED.mode = 'proving'; ED.depth = Math.max(1, Math.min(ED.hero.maxDepth, 20)); UI.closeAll(); BUS.clear('level');
    const rec = { depth: ED.depth, seed: 77, name: TX('scene.proving.name'), theme: 'crypt', hue: 0, layout: 'halls', mechs: ['powder'], pool: PROVE_CORE.slice(), size: [64, 44] };
    // the stress test's hall: a grid of pillars, low walls, torches, the rune circle in the middle
    const w = 64, hh = 44, cells = new Array(w * hh).fill(0), R = RNG(5);
    for (let y = 0; y < hh; y++) for (let x = 0; x < w; x++) if (!x || !y || x === w - 1 || y === hh - 1) cells[y * w + x] = 1;
    for (let py = 7; py < hh - 4; py += 10) for (let pxx = 7; pxx < w - 4; pxx += 10) { if (Math.abs(pxx + 1 - w / 2) < 6 && Math.abs(py + 1 - hh / 2) < 5) continue; for (let k = 0; k < 4; k++) cells[(py + (k >> 1)) * w + pxx + (k & 1)] = 2; }
    for (let i = 0; i < 16; i++) { const x = 3 + Math.floor(R() * (w - 8)), y = 3 + Math.floor(R() * (hh - 8)), hz = R() < .5; if (Math.abs(x - w / 2) < 7 && Math.abs(y - hh / 2) < 6) continue; for (let k = 0; k < 3; k++) { const cx = x + (hz ? k : 0), cy = y + (hz ? 0 : k); if (cells[cy * w + cx] === 0) cells[cy * w + cx] = 3; } }
    const L0 = { kind: 'proving', rec, depth: ED.depth, name: rec.name, theme: REG.themes.crypt, hue: 0, w, h: hh, cells, tags: new Array(w * hh).fill(null), rooms: [{ x: 2, y: 2, w: w - 4, h: hh - 4, cx: w / 2, cy: hh / 2 }], things: [], props: [], torches: [], runes: [{ x: w * 8, y: hh * 8, r: 54 }], mechs: [], seen: new Uint8Array(w * hh).fill(1), t: 0 };
    L0.pal = CRYPT; L0.map = new E.TileMap({ w, h: hh, tile: T16, cells, types: REG.themes.crypt.walls, chunks: true, floorTex: (x, y, tag) => cryptFloor(L0, x, y, tag, CRYPT) }); L0.flow = new E.FlowField(L0.map);
    L0.randomFloor = (Rr, o) => randomFloor(L0, Rr, o);
    for (let ty = 4; ty < hh - 3; ty += 6) for (let tx = 4; tx < w - 3; tx += 7) { if (Math.hypot(tx - w / 2, ty - hh / 2) < 5 || R() < .5 || cells[ty * w + tx]) continue; L0.torches.push({ x: (tx + .5) * T16, y: (ty + .5) * T16, t: R() * 9, kind: 'brazier', color: '#ff9a4a', r: 4.5, solid: true }); }
    L0.start = { x: w * 8, y: hh * 8 + 40 };
    enterWorld(L0);
    const h = ED.hero; ED.heroes.forEach(reviveIfDead); h.x = L0.start.x; h.y = L0.start.y; h.act = null; PTY_place(h, 100); dropIn(h, 100);
    PROVE.wave = 0; PROVE.next = 2; playSong('deep2');
    showCard(rec.name, CAPS(TX('scene.proving.sub')), { name: TX('scene.proving.card'), tip: TX('scene.proving.tip'), color: '#ff9a3a' }, 5);
    HND_place(L0, false); HND_place(L0, true); HND_start(L0, false);   // (what hands find here: 17-hands.js. No 'levelStart' is told of it)
  },
  exit() { MOV_leave(); },
  update(dt) {
    if (updateUI(dt)) return;
    worldStep(dt); for (const q of ED.heroes) promptUse(q);
    const fell = PTY_down(); if (fell) { if (deathPanelDue(fell) && !UI.isOpen('death')) UI.open('death'); return; }   // (nobody stands: the last to fall)
    if (!ED.foes.length && (PROVE.next -= dt) <= 0) {
      PROVE.wave++; PROVE.next = PTY.vs ? TUNE.vsGap : 2.5; const w = PROVE.wave, W = proveWave(w), { n, boss, kinds, fresh } = W; proveSays(w, W);
      // (packs never land on top of the hero: a spot too close is re-rolled)
      const R = RNG(w * 31); let packs = 0, tries = 0;
      while (packs < Math.ceil(n / 8) && tries++ < 80) {
        const [x, y] = randomFloor(ED.L, R, {}); if (ED.heroes.some(q => Math.hypot(x - q.x, y - q.y) < 80)) continue;   // (from every hero)
        const newest = fresh && packs === 0 ? fresh : R.pick(kinds);   // the newcomer always gets a pack
        const pk = spawnPack(x, y, { pool: kinds, kind: newest, n: 8, elite: packs === 0 && w % 3 === 0 ? 2 : packs % 4 === 1 ? 1 : 0, rng: R }); for (const m of pk) m.ai.aware = true; packs++;
      }
      if (boss) for (let k = 0; k < 40; k++) { const [x, y] = randomFloor(ED.L, R, {}); if (ED.heroes.some(q => Math.hypot(x - q.x, y - q.y) < 140)) continue; const m = spawnBoss(proveBoss(w), x, y, { level: ED.depth }); if (m) { ED.boss = m; wakeBoss(m); } break; }
      playSong('deep2');   // (a fallen boss played its victory tune)
    }
    if (!PTY.vs && ED.heroes.some(q => { const K = heroKeys(q); return K && K.pressed('portal'); })) goTown();   // (any player's portal key: home; in versus nobody walks out on the others)
  },
  draw(r) { worldDraw(r); if (!r.viewport) PROVE_line(r); }   // (a split draws it once, over every view: SPL_hud)
};
/** the wave, and how many of it are left, at the top (y). H hides it with the HUD, and so does ?noui; versus' panels stand over it */
function PROVE_line(r, y = 4) {
  if (UI.hideHud || (PTY.vs && (UI.modal || (y === 4 && VS_boss())))) return;
  // (clear of the touch buttons at the top: left of them, or under them where the place's names leave it no room there)
  const s = CAPS(TX('scene.wave', { wave: NUM(PROVE.wave) }) + ' • ' + TX('scene.wave.left', { count: ED.foes.length })), w = E.font.width(s), F = UI.frame, bar = TOUCH.el && y === 4 && F.barB > y && F.barL < r.W / 2 + w / 2 + 2; let x = r.W / 2;
  if (bar) { const x1 = F.barL - 4 - w / 2; if (x1 - w / 2 >= F.l + (PTY.vs ? 3 : 11 + (UI.hudLeftW || 0))) x = x1; else y = F.barB + 3; }
  r.overlay(g => UI_say(g, s, x, y, '#ff9a3a', { align: 'center', shadow: '#05040a', outline: false }));
}

/* ---------- the camera, the view, mute, hide HUD: fixed keys (INPUT camView, camIn...), a pinch, the wheel ---------- */
const ZOOMS = [.75, 1, 1.25, 1.5, 2, 2.5];
/** Leave the name above the boss bar clear when changing the view mid-fight. */
function camNote(text) { if (ED.boss?.alive && !ED.boss.dormant) notify(text, '#fff2c4', 1.2); else game.note(text); }
function zoomStep(d) { const i = ZOOMS.findIndex(z => z >= (SPL.on ? OPT.zoom : game.zoom) - 1e-6), z = ZOOMS[clamp((i < 0 ? 2 : i) + d, 0, ZOOMS.length - 1)]; game.setZoom(SPL_zoom(z)); OPT.zoom = z; saveOpts(); camNote(TXCAPS('scene.cam.zoom', null, { zoom: E.lang.num(z) + 'x' })); }   // (the x after the zoom stays small: put in after the capitals)
game.input.pinches = true;   // two fingers pinch Emberdeep's own zoom steps (and the passive tree's): input.zoom() reads them
const PINCH = { k: 1 };
game.hook('input', () => {
  const inp = game.input, z = inp.zoom();
  if (UI.modal || hubCardHeld()) { PINCH.k = 1; return; }   // (a 52in1 round's own card, and its hold before it, holds the camera's keys and the pinch: 98-hub-card.js)
  if (inp.pressed('camView')) { chooseView(VIEW_IDS[(VIEW_IDS.indexOf(game.baseView.id) + 1) % VIEW_IDS.length]); camNote(CAPS(TX('scene.cam.view', { view: game.view.label }))); }
  else if (inp.pressed('camOut')) zoomStep(-1);
  else if (inp.pressed('camIn')) zoomStep(1);
  else if (inp.pressed('camLeft') || inp.pressed('camRight')) { game.rotateView(inp.pressed('camLeft') ? -45 : 45); camNote(CAPS(TX('scene.cam.turn', { yaw: NUM(game.yaw) }))); }
  else if (inp.pressed('camReset')) { resetCamera(); camNote(CAPS(TX('scene.cam.reset'))); }
  else if (inp.pressed('mute')) A.mute();
  else if (inp.pressed('hud')) UI.hideHud = !UI.hideHud;
  // a pinch in play steps the zoom each time it has grown (or shrunk) by a sixth
  if (z !== 1 && ['town', 'level', 'proving', 'playground'].includes(ED.mode)) { PINCH.k *= z; if (PINCH.k > 1.15 || PINCH.k < .87) { zoomStep(PINCH.k > 1 ? 1 : -1); PINCH.k = 1; } }
});
let wheelT = 0;
canvas.addEventListener('wheel', e => { if (UI.modal || ED.mode === 'gallery' || hubCardHeld()) return;   // (the Gallery's wheel steps its reel; a round's own card, and its hold, hold it)
  const t = performance.now(); if (t - wheelT > 120) { wheelT = t; zoomStep(e.deltaY < 0 ? 1 : -1); } }, { passive: true });
BUS.on('heroDie', () => {});
