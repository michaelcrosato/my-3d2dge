/* =============================================================================
 * HEROES: several heroes in one world, under the hood (DESIGN.md, Several heroes; docs/HANDOFF-52IN1.md, Part H)
 * ED.heroes (00-core.js) is every hero in the world, in seat order; its first is player 1's, which the accessor `hero`
 * gives, and that accessor means only him: his save, the title, the developer, the round. Every other line asks a helper
 * here who it is about:
 *   the hero a monster or a boss acts on        AI.target(m) (30-monsters-core.js)
 *   each hero in turn                           a loop over ED.heroes, or standing(); a drop's rolls: lootHeroes()
 *   is this a hero, whose hit, kill or echo     isHero(u), heroOf(u), the event's own h (BUS, 00-core.js)
 *   the hero near a place                       nearestHero(x, y), nearHero(x, y, d), ambientHero()
 *   the hero whose panel is open                UI_hero(), UI_in() (60-ui-core.js)
 *   the heroes a view draws near                viewHeroes(r)
 *   what drives a hero, his player's keys       heroInput(h), heroKeys(h); his prompt heroPrompt(h, ...), promptOf(h)
 * With one hero every helper gives that hero and every loop runs once, in the order it always did, and nothing here
 * draws on Math.random or rnd: one player alone plays exactly as before. tools/ed-party-sim.mjs pins how many literal
 * uses of player 1's accessor and of player 1's input each file keeps (its CENSUS): a new one fails there until it is
 * filed on purpose, under a helper or a row of the table.
 * A seat after the first is a bot's for now (__ed.party, 99-start.js: the tests' parties); players join in Part H-2,
 * the party's own rules (its camera, plates, falls and raising, personal loot) come with H-1b. No words.
 * Function declarations (a later file may call them at its load); the load-time code uses only 00-18.
 * ============================================================================= */
/** the party's state. mode: null alone, 'coop' with a seat taken. actor: the hero a versus blow is credited to (Part H-3;
 *  always null until then). step: the world steps run (ambientHero's turn). stats.branches: every helper call that took
 *  its party branch (two heroes or more): 0 for as long as one player plays alone */
const PTY = { mode: null, actor: null, vs: null, step: 0, stats: { branches: 0 } };
/** an input that presses nothing: what drives a seat with no player and no autopilot */
const PTY_NONE = Object.freeze({ aimSource: null, aimAt: null, worldMove: Object.freeze([0, 0]), padAim: null, lastDevice: null, assist: false,
  move: () => [0, 0], buffered: () => false, consume() {}, consumeAll() {}, pressed: () => false, released: () => false, down: () => false, repeat: () => false, press() {}, clear() {}, rumble() {} });
/** h's seat (0: player 1's; a hero outside the list, the title's or the gallery's, counts as his: 0) */
function heroSeat(h) {
  const H = ED.heroes; if (H.length < 2 || h === H[0]) return 0;
  PTY.stats.branches++; return Math.max(0, H.indexOf(h));
}
/** what drives h: the autopilot's input (h.bot), else his player's own (heroKeys), else nothing */
function heroInput(h) { return h.bot ? h.bot.input : heroKeys(h) || PTY_NONE; }
/** h's player's own input, never the autopilot's: player 1's is the game's; a seat's his own (h.input), null for a
 *  bot's seat (no prompt, rumble or panel of its own) */
function heroKeys(h) { return heroSeat(h) ? h.input || null : game.input; }
/** is u one of the world's heroes */
function isHero(u) {
  const H = ED.heroes; if (H.length < 2) return !!u && u === H[0];
  PTY.stats.branches++; return !!u && H.includes(u);
}
/** the hero behind u: u itself, else the hero who owns it (an echo, Dan's brood, an effect: u.owner, u.src), else null */
function heroOf(u) {
  if (!u) return null; if (isHero(u)) return u;
  const o = u.owner || u.src; return o && o !== u && isHero(o) ? o : null;
}
/** the heroes alive and on their feet (a fallen one lies where he fell) */
function standing() { const out = []; for (const h of ED.heroes) if (h.alive && !h.dead) out.push(h); return out; }
/** the nearest standing hero to (x, y) (any: the fallen too), ties to the lower seat; none standing, the nearest of any.
 *  With one hero, him, standing or not (as every line that read player 1's hero) */
function nearestHero(x, y, any) {
  const H = ED.heroes; if (H.length < 2) return H[0] || null;
  PTY.stats.branches++; let best = null, bd = Infinity;
  for (let pass = any ? 1 : 0; pass < 2 && !best; pass++) for (const h of H) {
    if (!pass && (!h.alive || h.dead)) continue;
    const d = (h.x - x) * (h.x - x) + (h.y - y) * (h.y - y); if (d < bd) { bd = d; best = h; }
  }
  return best;
}
/** a standing hero within d of (x, y), the nearest, else null. With one hero, him if he stands within d */
function nearHero(x, y, d) {
  const h = nearestHero(x, y); return h && h.alive && !h.dead && Math.hypot(h.x - x, h.y - y) < d ? h : null;
}
/** the hero the ambience spawns round this step: each in turn, a step each (no randomness). With one hero, him */
function ambientHero() {
  const H = ED.heroes; if (H.length < 2) return H[0] || null;
  PTY.stats.branches++; return H[PTY.step % H.length];
}
/** the heroes a view draws near: on one screen every hero (a split's view its own hero: Part I). With one hero, him
 *  (a list of one, null in it while there is no hero: as the lines read him) */
const PTY_ONE = [null];
function viewHeroes(r) {
  const H = ED.heroes; if (H.length < 2) { PTY_ONE[0] = H[0] || null; return PTY_ONE; }
  PTY.stats.branches++; return H;
}
/** the heroes a BUS event is about, for a power's listener (41-loot.js LOT_on, 40-loot-core.js cxRun): the hurt one
 *  (hurt: e.tgt), the one behind a hit or a kill (heroOf(e.src)), the event's own (e.h: skill, dodge, perfectDodge,
 *  potion, gold, pickup); each hero for an event about none in particular (step, a kill no hero made). Alone, him for
 *  every event, as every power heard them */
function eventHeroes(ev, e) {
  const H = ED.heroes; if (H.length < 2) return H;
  PTY.stats.branches++;
  const h = !e ? null : ev === 'hurt' ? e.tgt : ev === 'hit' || ev === 'kill' ? heroOf(e.src) : e.h;
  return isHero(h) ? [h] : H;
}
/** whom a drop is rolled for: each standing hero (a fallen one gets none). With one hero, him (null included: the
 *  rolls ask him for his magic find as they did) */
function lootHeroes() {
  const H = ED.heroes; if (H.length < 2) return [H[0] || null];
  PTY.stats.branches++; return standing();
}
/** set h's interact prompt: player 1's is UI's (the HUD's bar, the touch Use button: UI.prompt, promptVerb, promptFn),
 *  a seat's his own (h.prompt) */
function heroPrompt(h, text, verb, fn) {
  if (heroSeat(h)) { h.prompt = text ? { text, verb: verb || null, fn: fn || null } : null; return; }
  UI.prompt = text; UI.promptVerb = verb; UI.promptFn = fn;
}
/** every player's own input, for what each of them feels (a shake, a boss's fall, an alarm: a rumble). Alone, player
 *  1's (the engine's game.players is read only with a party seated) */
function playerKeys() { return ED.heroes.length > 1 ? game.players : [game.input]; }
/** the line of h's prompt now (empty: none) */
function promptOf(h) { return heroSeat(h) ? (h.prompt && h.prompt.text) || null : UI.prompt; }
/** what interact does for h now (null: nothing, or the source handles its own press) */
function promptFnOf(h) { return heroSeat(h) ? (h.prompt && h.prompt.fn) || null : UI.promptFn; }

/** the level's paths lead to the heroes: its flow field toward each standing hero, or the last open floor he stood on while
 *  he swims or flies over a gap (MOV_ground, 24-moves.js), cached per cell (alone, toward him while he lives: the one
 *  line worldStep always had) */
function PTY_flow(L0) {
  const H = ED.heroes; if (!L0.flow) return;
  if (H.length < 2) { const h = H[0]; if (h && h.alive) { const g = MOV_ground(h); L0.flow.update(g[0], g[1]); } return; }
  PTY.stats.branches++; const S = standing(); if (S.length) L0.flow.update(S.map(MOV_ground));
}
/* ---------- seats (the tests' parties: __ed.party in 99-start.js; players join in Part H-2) ---------- */
/** fn() with a seat's own numbers: Math.random a stream of the label and the combat rolls (rnd) started from it, so a
 *  seat is built the same whatever came before (Math.random put back after), as 91-attract.js's SCN_seeded */
function PTY_seeded(label, fn) {
  const s = hashStr(label) >>> 0, was = Math.random;
  Math.random = E.rng(s); rnd.reseed(s ^ 0x9e3779b9);
  try { return fn(); } finally { Math.random = was; }
}
const PTY_SLOTS = ['weapon', 'helm', 'chest', 'gloves', 'boots', 'cloak', 'legs'];
/** a seat's kit: raised level by level as gainXp raises him, gear of the item level rolled in every slot that is empty
 *  or under it, his points spent as the autopilot spends them, full life, ember and potions (as SCN_hero, 91-attract.js) */
function PTY_kit(h, o = {}) {
  const R = o.R || RNG('seat:' + h.character), [lo, hi] = o.rarity || [1, 2], ilvl = Math.max(1, o.ilvl || 1);
  for (; h.level < (o.level || 1); h.level++) { h.pts.skill += TUNE.skillPts; h.pts.passive += TUNE.passivePts; }
  for (const slot of PTY_SLOTS) { const it = h.gear[slot]; if (!it || (it.ilvl || 0) < ilvl) h.gear[slot] = makeItem({ slot, ilvl, rarity: R.int(lo, hi), R }); }
  h.maxDepth = Math.max(h.maxDepth || 1, ilvl);
  refreshPowers(h); botManage(h); dressHero(h);
  computeStats(h); h.hp = h.maxHp; h.ember = h.maxEmber; h.potions = h.maxPotions;
  return h;
}
/** a party may sit here: only where the world plays (a depth, the town, the Proving Grounds), never on the title or in
 *  the gallery, never in a 52in1 session (a round is one hero a copy) nor while a scene plays (a clip, a moment) */
function PTY_can() { const md = ED.mode; return !HUB.active && !ED.staged && !ED.demo && (md === 'level' || md === 'town' || md === 'proving'); }
/** the party is over (the title, the gallery, a scene): the seats leave, player 1 stays */
function PTY_end() { while (ED.heroes.length > 1) PTY_unseat(ED.heroes[ED.heroes.length - 1]); }
game.hook('enter', name => { if (ED.heroes.length > 1 && (name === 'title' || name === 'gallery' || name === 'scene' || HUB.active || ED.staged)) PTY_end(); });   // (before a scene borrows player 1's hero: 91-attract.js)
/** a bot's seat (the tests: __ed.party.add({ character })): a new hero of that character, raised to player 1's level
 *  with a kit of his deepest depth's items, the autopilot driving him; built the same every time (PTY_seeded) */
function PTY_botSeat(o = {}) {
  const lead = ED.hero; if (!lead || !PTY_can() || ED.heroes.length >= 4) return null;
  const seat = ED.heroes.length, ch = characterId(o.character || 'wanderer');
  const h = PTY_seeded('seat:' + seat, () => PTY_kit(newHero(ch), { level: o.level || lead.level, ilvl: o.ilvl || lead.maxDepth || 1, rarity: [1, 2], R: RNG('seat:' + ch) }));
  botOn(h, true); return PTY_seat(h);
}
/** seat h as the next hero of the world (it takes the next seat number), standing beside player 1; every seat, a bot's
 *  or a player's, only where a party may sit (PTY_can) */
function PTY_seat(h) {
  if (!ED.hero || !h || ED.heroes.includes(h) || !PTY_can()) return null;
  for (let k = 1; k < ED.heroes.length; k++) if (ED.heroes[k].act) endAction(ED.heroes[k]);   // (the ring moves the seats already here: what each was doing ends as it should, the keg in his hands set down)
  ED.heroes.push(h); PTY.mode = 'coop'; h.prompt = null;
  PTY_place(ED.hero); BUS.emit('partyJoin', { h });
  return h;
}
/** a seat leaves: what he was doing ends (a keg in his hands is set down, a victim let go), the seats after it move up
 *  one; with player 1 alone again the party is over */
function PTY_unseat(h) {
  const i = ED.heroes.indexOf(h); if (i < 1) return false;
  if (h.act) endAction(h);
  ED.heroes.splice(i, 1); for (const m of ED.foes) if (m.tgt === h) m.tgt = null;
  if (ED.heroes.length < 2) PTY.mode = null;
  BUS.emit('partyLeave', { h }); return true;
}
/** the seats stand round player 1's hero where he stands (each enter calls it after placing him): seat k on the first
 *  open floor of a ring of 24 round him (angles k * 2pi / n, then outward), the same every time; alone, nothing.
 *  (H-1a's plain placement, for the tests' parties; H-1b gives each his drop-in) */
function PTY_place(lead) {
  const H = ED.heroes, L0 = ED.L; if (H.length < 2 || !lead || !L0 || !L0.map) return;
  PTY.stats.branches++;
  for (let k = 1; k < H.length; k++) {
    const h = H[k], a = k * TAU / H.length; let x = lead.x, y = lead.y;
    for (let d = 24; d <= 24 + 12 * 8; d += 12) { const px2 = lead.x + Math.cos(a) * d, py2 = lead.y + Math.sin(a) * d; if (PTY_open(L0, px2, py2)) { x = px2; y = py2; break; } }
    h.x = x; h.y = y; h.z = 0; h.vx = h.vy = h.vz = 0; h.act = null; h.facing = h.aim = lead.facing;
  }
}
/** open floor at (x, y): inside the map, no wall, no pit, lava or deep water */
function PTY_open(L0, x, y) {
  const M = L0.map, T = M.T || 16, cx = Math.floor(x / T), cy = Math.floor(y / T);
  if (cx < 0 || cy < 0 || cx >= M.w || cy >= M.h || (M.walkable ? !M.walkable(cx, cy) : M.solidCell(cx, cy))) return false;
  const f = M.floorTags && M.floorAt(x, y); return f !== 'pit' && f !== 'deep' && f !== 'lava';
}
