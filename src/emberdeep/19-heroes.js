/* =============================================================================
 * HEROES: several heroes in one world, under the hood (DESIGN.md, Several heroes; git show c90d6af:docs/HANDOFF-52IN1.md, Part H)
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
 * A seat after the first is another player's (85-join.js: MULTIPLAYER, a pad's Options in play) or a bot's (__ed.party,
 * 99-start.js: the tests' parties; Settings, Tools, Add a bot companion). The party's own rules (falls and raising, the
 * camera that holds everyone, the plates, the rings) are 86-party.js's; what a core file asks of them is here, and so are
 * the keyboard's halves, which 61-controls.js asks for at its load. No words.
 * Function declarations (a later file may call them at its load); the load-time code uses only 00-18.
 * ============================================================================= */
/** the party's state. mode: null alone, 'coop' with a seat taken, 'versus' (87-versus.js). view: 'same', one screen for all, or 'split', a view each (88-split.js), or 'net', a screen each, online (98-net.js).
 *  frame, zoom: what the camera keeps in view and how far out and in it may go (86-party.js; the engine reads both as they
 *  stand). apart: seconds a hero has been off the screen. plates: where the last frame drew them ({ h, x, y, hh, over }), wide: the widest of them.
 *  vs: the round of a versus game (87-versus.js), null in any other; saved: player 1's own hero, set aside for it. actor: in versus, the hero whose doing this is (asHero);
 *  null otherwise. all: online, every hero, while a client steps its own with ED.heroes him alone (98-net.js netClient): who is a hero, and whose rival, asks it; null otherwise.
 *  half: the player on the keyboard's right half (his input), null while player 1 has the whole of it.
 *  step: the world steps run (ambientHero's turn). stats.branches: every helper call that took its party
 *  branch (two heroes or more): 0 for as long as one player plays alone */
const PTY = { mode: null, view: 'same', frame: [], zoom: [.75, 1.25], apart: 0, plates: [], wide: 0, actor: null, all: null, vs: null, saved: null, half: null, step: 0, stats: { branches: 0 } };
/** the split screen's state (88-split.js; here, as 61-controls.js asks it at its load). on, n: is the screen split, in how many
 *  views; layout: how. at: whose step is running (a unit, an effect, a thing), null for the level's own: a shake is felt near
 *  it. quake, flash: each view's shake and flash now. who: whose camera each view was last step. late: what a view draws over
 *  every view (a tooltip). rand: the world's Math.random while a frame draws, else null; loose: the draws' own. frame: the
 *  frames drawn split. nameW: how far right a view's place names reach. inView: a view's HUD is being drawn */
const SPL = { on: false, n: 0, layout: null, at: null, quake: [0, 0, 0, 0], flash: [null, null, null, null], who: [], late: [], rand: null, loose: E.rng(0x5917), frame: 0, nameW: 110, inView: false };
/** an input that presses nothing: what drives a seat with no player and no autopilot */
const PTY_NONE = Object.freeze({ aimSource: null, aimAt: null, worldMove: Object.freeze([0, 0]), padAim: null, lastDevice: null, assist: false,
  move: () => [0, 0], buffered: () => false, consume() {}, consumeAll() {}, pressed: () => false, released: () => false, down: () => false, repeat: () => false, press() {}, clear() {}, rumble() {} });
/** h's seat (0: player 1's; a hero outside the list, the title's or the gallery's, counts as his: 0) */
function heroSeat(h) {
  const H = ED.heroes; if (H.length < 2 || h === H[0]) return 0;
  PTY.stats.branches++; return Math.max(0, H.indexOf(h));
}
/** what drives h: the autopilot's input (h.bot), else his player's own (heroKeys), else nothing; nobody before GO (a versus
 *  round's 3-2-1) */
function heroInput(h) { return PTY.vs && PTY.vs.ready > 0 ? PTY_NONE : h.bot ? h.NET_bot || h.bot.input : ED.net && UI.top() && UI_hero() === h ? PTY_NONE : heroKeys(h) || PTY_NONE; }   // (online the world runs on under his open panel, and he stands: 98-net.js)
/** h's player's own input, never the autopilot's: player 1's is the game's; a seat's his own (h.input), null for a
 *  bot's seat (no prompt, rumble or panel of its own). h.net: on a shared world's host, what a player's own device sends (98-net.js) */
function heroKeys(h) { return h.net || (heroSeat(h) ? h.input || null : game.input); }
/** is u one of the world's heroes */
function isHero(u) {
  const H = PTY.all || ED.heroes; if (H.length < 2) return !!u && u === H[0];
  PTY.stats.branches++; return !!u && H.includes(u);
}
/** the hero behind u: u itself, else the hero who owns it (an echo, Dan's brood, an effect: u.owner, u.src), else null */
function heroOf(u) {
  if (!u) return null; if (isHero(u)) return u;
  const o = u.owner || u.src; return o && o !== u && isHero(o) ? o : null;
}
/* ---------- who strikes whom in versus (87-versus.js; DESIGN.md, Several heroes) ----------
 * The hero side's blows find their targets with eachEnemy('hero', ...) (10-combat.js), which names no striker. In versus the
 * world step says whose doing each part of it is (asHero: a hero's own step, an effect's, an echo's or a broodling's, a
 * power's listener, a timer he set), and eachEnemy adds his rivals to the monsters. In any other game asHero only calls fn,
 * there is no actor and nobody has a rival */
/** fn(), done by hero h (null: by nobody, a hazard's own pass, which strikes no hero) */
function asHero(h, fn) {
  if (!PTY.vs) return fn();
  const was = PTY.actor; PTY.actor = h; try { return fn(); } finally { PTY.actor = was; }
}
/** the heroes h may strike: in versus each other one who stands, else nobody (one who has left strikes none either) */
const PTY_NOBODY = Object.freeze([]);
function rivalsOf(h) { return PTY.vs && isHero(h) ? (PTY.all || ED.heroes).filter(q => q !== h && q.alive && !q.dead) : PTY_NOBODY; }
/** the hero whose effect or summons f is, whose blows strike his rivals as it runs: who made it (src, owner), else whose
 *  doing it was when it began (doer: addFx), else the one it goes round (h: a halo, an aura) */
function heroBehind(f) { return heroOf(f) || f.doer || (isHero(f.h) ? f.h : null); }
/* a timer set in a hero's doing runs as his doing (a rift that implodes, a burst that follows) */
for (const k of ['after', 'every']) { const set = game[k].bind(game); game[k] = (s, fn, ...o) => { const h = PTY.vs && PTY.actor; return set(s, h ? () => asHero(h, fn) : fn, ...o); }; }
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
/** the heroes a view draws near: on one screen every hero, in a split each view's own (r.viewport: 88-split.js). With one
 *  hero, him (a list of one, null in it while there is no hero: as the lines read him) */
const PTY_ONE = [null];
function viewHeroes(r) {
  const H = ED.heroes; if (H.length < 2) { PTY_ONE[0] = H[0] || null; return PTY_ONE; }
  PTY.stats.branches++; if (!r.viewport) return H;
  PTY_ONE[0] = SPL_heroAt(r.viewport.i); return PTY_ONE;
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
 *  rolls ask him for his magic find as they did). In versus nobody (its monsters leave potions alone: VS_loot) */
function lootHeroes() {
  if (PTY.vs) return PTY_NOBODY;
  const H = ED.heroes; if (H.length < 2) return [H[0] || null];
  PTY.stats.branches++; return standing();
}
/** what a party makes of a number (a monster's life, the limit on attackers): 1, and per more for each hero past the
 *  first. Alone, 1; in versus too (the waves are a hazard, not the fight) */
function partyK(per) { const n = ED.heroes.length; if (n < 2 || PTY.vs) return 1; PTY.stats.branches++; return 1 + per * (n - 1); }
/** may h take drop d: one rolled for a hero of the party is his alone; nobody's (a drop laid down, a cocoon's), or one whose
 *  hero has left, is anyone's. Alone, always */
function dropFor(d, h) { return !d.owner || d.owner === h || !ED.heroes.includes(d.owner); }
/** a slow motion that is one hero's (a perfect dodge, a finisher, an execution) slows nobody while several play; a boss's
 *  fall and the last hero's still slow the world. Alone, never quiet; online, always: one copy's clock is everyone's */
function PTY_quiet(id) { if (ED.net) return true; if (ED.heroes.length < 2 || (id !== 'perfect' && id !== 'finisher' && id !== 'execute')) return false; PTY.stats.branches++; return true; }
/** is h the last to fall: no other hero stands. Alone, true; in versus never (no fall ends the run) */
function PTY_lastDown(h) { if (PTY.vs) return false; for (const q of ED.heroes) if (q !== h && q.alive && !q.dead) return false; return true; }
/** nobody stands: the hero who fell last (the death panel waits for him), else null. Alone, him once he has fallen; in
 *  versus null (each rises by himself, or the round ends: 87-versus.js) */
function PTY_down() {
  if (PTY.vs) return null;
  const H = ED.heroes; if (H.length < 2) return H[0] && H[0].dead ? H[0] : null;
  PTY.stats.branches++; let last = null;
  for (const h of H) { if (h.alive && !h.dead) return null; if (!last || (h.deadAt || 0) > (last.deadAt || 0)) last = h; }
  return last;
}
/** a seat's colour (the engine's players': blue, red, green, yellow) and its name on the screen ('P2': the engine's own) */
function seatColor(h) { return (h && h.color) || E.PLAYER_COLORS[heroSeat(h) % 4]; }   // (h.color, h.label: online, the hub's colour and name for his player)
function seatName(h) { if (h && h.label) return h.label; const K = heroKeys(h); return (K && K.name) || 'P' + (heroSeat(h) + 1); }
/** is a window in hero h's way (his prompts and what interact does for him wait): any open one stops the world; online, where
 *  it runs on, only his own */
function uiBusy(h) { return UI.modal && (!ED.net || UI_hero() === h); }
/** set h's interact prompt: player 1's is UI's (the HUD's bar, the touch Use button: UI.prompt, promptVerb, promptFn),
 *  a seat's his own (h.prompt) */
function heroPrompt(h, text, verb, fn) {
  if (heroSeat(h)) { h.prompt = text || fn ? { text, verb: verb || null, fn: fn || null } : null; return; }
  UI.prompt = text; UI.promptVerb = verb; UI.promptFn = fn;
}
/** every player's own input, for what each of them feels (a shake, a boss's fall, an alarm: a rumble). Alone, player
 *  1's (the engine's game.players is read only with a party seated) */
function playerKeys() { return ED.heroes.length > 1 ? game.players : [game.input]; }
/** a short notice about one hero alone (no ember, no potions, his bag is full, what he picked up): player 1's in the feed;
 *  a seat's over his own head, where his player looks. A sentence (it names a key, or is wider than SEAT_NOTE) would run off
 *  both sides of the screen up there, and be gone before it is read: it stands in the feed as player 1's do, for as long,
 *  under his name and in his colour, with his own player's keys in it (who plays on another device reads it there) */
const SEAT_NOTE = 200;
function heroNote(h, text, color, dur, data) {
  if (!heroSeat(h)) { notify(text, color, dur, data); return; }
  const s = keyText(text, heroKeys(h) || undefined);
  if (s === String(text) && E.font.width(s) <= SEAT_NOTE) P.text(h.x, h.y, (h.z || 0) + (h.head || 26) + 12, s, color);
  else if (!h.net) notify(TX('party.note', { name: seatName(h), text: s }), seatColor(h), dur, data);
}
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
/* ---------- two players on one keyboard (the engine's Input.halfKeys: E.Input, section 10j) ----------
 * Player 1 takes the left half, the other the right. Every action of INPUT is named in both, or halfKeys would hand it the
 * half's next spare key; [] is none (the camera's, the sound's and the HUD's keys stay player 1's). The right half is fixed
 * (its player changes it on the Controls screen: 85-join.js); the left is player 1's own keys (Settings, Controls) less
 * every code of the right's, with a key under his left hand for each action that loses its last: X the skills, Y the
 * passives. No code is in both, and no two things done in play share a key in either. Digit 2, which joins, stays his
 * third skill. Both keep player 1's pad buttons (halfKeys adds them) */
const PTY_RIGHT = {
  up: ['ArrowUp'], down: ['ArrowDown'], left: ['ArrowLeft'], right: ['ArrowRight'], menuUp: ['ArrowUp'], menuDown: ['ArrowDown'], menuLeft: ['ArrowLeft'], menuRight: ['ArrowRight'],
  s0: ['Period', 'Numpad1'], s1: ['Slash', 'Numpad2'], s2: ['Comma', 'Numpad3'], s3: ['KeyL', 'Numpad4'], s4: ['Semicolon', 'Numpad5'], s5: ['Quote', 'Numpad6'],
  dodge: ['ShiftRight', 'Numpad0'], potion: ['KeyK', 'Numpad7'], interact: ['Enter', 'NumpadEnter'], portal: ['KeyJ', 'Numpad8'], walk: ['KeyN'],
  bag: ['KeyP', 'Numpad9'], skills: ['KeyO'], tree: ['KeyI'], map: ['KeyU', 'NumpadDecimal'], labels: ['KeyM'],
  start: ['Enter', 'NumpadEnter'], pause: ['Backspace'], confirm: ['Enter', 'NumpadEnter', 'Period'], cancel: ['Backspace', 'Slash'],
  alt: ['Delete', 'Comma'], pagePrev: ['BracketLeft'], pageNext: ['BracketRight'], panelPrev: [], panelNext: [], totals: ['KeyU'],
  centre: ['KeyJ', 'Home'], zoomIn: ['Equal', 'NumpadAdd', 'PageUp'], zoomOut: ['Minus', 'NumpadSubtract', 'PageDown'],
  click: [], rclick: [], camView: [], camIn: [], camOut: [], camLeft: [], camRight: [], camReset: [], mute: [], hud: []
};
/** the left half's keys beside player 1's own: an action's when he has no key left for it (a mouse button is none: two at
 *  one keyboard may have no mouse), and the menus' F and G in any case; where that one is taken, the game's own key for the
 *  action, then the spare keys in turn */
const PTY_LEFT = { s0: 'KeyF', s1: 'KeyG', skills: 'KeyX', tree: 'KeyY', alt: 'KeyV', start: 'Space', confirm: 'KeyF', cancel: 'KeyG' }, PTY_SPARE = ['KeyF', 'KeyG', 'KeyX', 'KeyY', 'Digit5', 'Digit6', 'Digit7', 'Digit8', 'Digit9'];
/** the halves of player 1's map: map.halves (applyControls, 61-controls.js) */
function PTY_halves(map) {
  const right = new Set(Object.values(PTY_RIGHT).flat()), left = {}, play = CONTROL_ACTIONS.map(a => a[0]);
  if (PTY.half) for (const a in PTY.half.map) for (const c of PTY.half.map[a]) right.add(c);   // (the keys its player chose: Controls, Player 2)
  for (const a in map) if (Array.isArray(map[a])) left[a] = map[a].filter(c => !c.startsWith('Pad') && !right.has(c));
  const free = c => c && !right.has(c) && !play.some(a => left[a] && left[a].includes(c));
  for (const a in left) {
    const acts = play.includes(a), own = PTY_LEFT[a], menu = a === 'confirm' || a === 'cancel';
    if ((left[a].some(c => !c.startsWith('Mouse')) && !menu) || (!acts && !own)) continue;
    const c = !acts ? (right.has(own) ? null : own) : [own].concat((INPUT[a] || []).filter(c => /^(Key|Digit|Space|Tab)/.test(c)), PTY_SPARE).find(free); if (c && !left[a].includes(c)) left[a].push(c);
  }
  return { left, right: PTY_RIGHT };
}
/* ---------- seats (a player's: 85-join.js; a bot's: __ed.party in 99-start.js) ---------- */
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
  for (const slot of PTY_SLOTS) { const it = h.gear[slot]; if (!it || (it.ilvl || 0) < ilvl) h.gear[slot] = makeItem({ kit: true, slot, ilvl, rarity: R.int(lo, hi), R }); }
  h.maxDepth = Math.max(h.maxDepth || 1, ilvl);
  refreshPowers(h); botManage(h); dressHero(h);
  computeStats(h); h.hp = h.maxHp; h.ember = h.maxEmber; h.potions = h.maxPotions;
  return h;
}
/** a party may sit here: only where the world plays (a depth, the town, the Proving Grounds), never on the title or in
 *  the gallery, never in a 52in1 session (a round is one hero a copy) nor while a scene plays (a clip, a moment) */
function PTY_can() { const md = ED.mode; return !HUB.active && !ED.staged && !ED.demo && (md === 'level' || md === 'town' || md === 'proving'); }
/** the party is over (the title, the gallery, a scene): the seats leave, each player's hero saved (85-join.js), the door shut
 *  behind them; player 1 stays */
function PTY_end() { PTY.view = 'same'; while (ED.heroes.length > 1) { const h = ED.heroes[ED.heroes.length - 1]; if (JOIN_player(h)) JOIN_leave(h, true); else PTY_unseat(h); } JOIN_shut(); }
game.hook('enter', name => { if ((ED.heroes.length > 1 || JOIN.at) && !ED.net && (name === 'title' || name === 'gallery' || name === 'scene' || HUB.active || ED.staged)) PTY_end(); });   // (before a scene borrows player 1's hero: 91-attract.js)
/** a bot's seat (the tests: __ed.party.add({ character }); Settings, Tools, Add a bot companion): a new hero of that
 *  character, raised to player 1's level with a kit of his deepest depth's items, the autopilot driving him; built the same
 *  every time (PTY_seeded) */
function PTY_botSeat(o = {}) {
  const lead = ED.hero; if (!lead || !PTY_can() || ED.heroes.length >= 4) return null;
  const seat = ED.heroes.length, ch = characterId(o.character || 'wanderer');
  const h = PTY_seeded('seat:' + seat, () => PTY_kit(newHero(ch), { level: o.level || lead.level, ilvl: o.ilvl || lead.maxDepth || 1, rarity: [1, 2], R: RNG('seat:' + ch) }));
  botOn(h, true); return PTY_seat(h, { drop: o.drop });
}
/** seat h as the next hero of the world (it takes the next seat number), beside the first hero who stands; every seat, a
 *  bot's or a player's, only where a party may sit (PTY_can). o.drop: he drops in from above (a companion, a friend who
 *  joins mid-play); else he just stands there */
function PTY_seat(h, o = {}) {
  if (!ED.hero || !h || ED.heroes.includes(h) || !PTY_can() || PTY.vs) return null;   // (a versus round is closed)
  const at = standing()[0] || ED.hero;
  ED.heroes.push(h); PTY.mode = 'coop'; h.prompt = null;
  PTY_stand(h, at, ED.heroes.length - 1); if (o.drop) dropIn(h, 120);
  PTY_camera(true); BUS.emit('partyJoin', { h });
  return h;
}
/** a seat leaves: what he was doing ends (a keg in his hands is set down, a victim let go, a friend he was raising lies
 *  back) and his open panel closes; the seats after it move up one; with player 1 alone again the party is over */
function PTY_unseat(h) {
  const i = ED.heroes.indexOf(h); if (i < 1) return false;
  if (UI.who === h) UI.closeAll();
  if (h.act) endAction(h);
  ED.heroes.splice(i, 1); for (const m of ED.foes) if (m.tgt === h) m.tgt = null;
  if (ED.heroes.length < 2) PTY.mode = null;
  PTY_camera(true); BUS.emit('partyLeave', { h }); return true;
}
/** each place that stands player 1 somewhere (an enter, the portal's return) stands the seats round him there; from: how
 *  high each drops in from, where he does (the same drop as his, one after another; o: dropIn's). Alone, nothing */
function PTY_place(lead, from = 0, o = null) {
  const H = ED.heroes; if (H.length < 2 || !lead || !ED.L || !ED.L.map) return;
  PTY.stats.branches++;
  for (let k = 1; k < H.length; k++) PTY_stand(H[k], lead, k);
  if (from) for (let k = 1; k < H.length; k++) dropIn(H[k], from + 14 * k, o);
  if (SPL.on) SPL_cams(true); else PTY_look();
}
/** seat k's hero on the first open floor round `at`, facing as he does: 24 away at the seat's angle (k * 2pi / n), then
 *  the angles beside it, then nearer and farther, the same every time. Never through a wall from him, on a solid thing,
 *  on a hero already stood there, nor on a portal or the waystone down; with nowhere open, where he stands himself */
function PTY_stand(h, at, k) {
  const L0 = ED.L, n = ED.heroes.length, off = [L0.portal, L0.portalSpot, L0.exit].filter(Boolean); let x = at.x, y = at.y;
  find: for (const d of [24, 18, 32, 40, 12]) for (const da of [0, .5, -.5, 1, -1, 1.6, -1.6, 2.3, -2.3, Math.PI]) {
    const a = k * TAU / n + da, qx = at.x + Math.cos(a) * d, qy = at.y + Math.sin(a) * d;
    if (!PTY_open(L0, qx, qy) || (L0.map.los && !L0.map.los(at.x, at.y, qx, qy)) || MOV_solidAt(L0, qx, qy, h.r || 5)) continue;
    if (off.some(q => Math.hypot(q.x - qx, q.y - qy) < 16) || ED.heroes.some((q, j) => j < k && q !== h && Math.hypot(q.x - qx, q.y - qy) < 10)) continue;
    x = qx; y = qy; break find;
  }
  h.act = null;   // (dropped, as each enter drops player 1's: its end() was the last place's; a hero moved inside a level has it ended first)
  h.x = h.PTY_x = x; h.y = h.PTY_y = y; h.z = 0; h.vx = h.vy = h.vz = 0; h.dodgeT = 0; h.facing = h.aim = at.facing;
}
/** open floor at (x, y): inside the map, no wall, no pit, lava or deep water */
function PTY_open(L0, x, y) {
  const M = L0.map, T = M.T || 16, cx = Math.floor(x / T), cy = Math.floor(y / T);
  if (cx < 0 || cy < 0 || cx >= M.w || cy >= M.h || (M.walkable ? !M.walkable(cx, cy) : M.solidCell(cx, cy))) return false;
  const f = M.floorTags && M.floorAt(x, y); return f !== 'pit' && f !== 'deep' && f !== 'lava';
}
/** Does the whole footprint fit? Test only tiles the circle actually meets. A portal
 * by a wall and a hound at the end of a bridge both need that last sliver of paving. */
function PTY_footing(L0, x, y, r) {
  const t = L0.map.T || T16;
  for (let j = Math.floor((y - r) / t); j <= Math.floor((y + r) / t); j++) for (let i = Math.floor((x - r) / t); i <= Math.floor((x + r) / t); i++) {
    const dx = x - clamp(x, i * t, (i + 1) * t), dy = y - clamp(y, j * t, (j + 1) * t);
    if (dx * dx + dy * dy < r * r - 1e-6 && !PTY_open(L0, (i + .5) * t, (j + .5) * t)) return false;
  }
  return !MOV_solidAt(L0, x, y, r);
}
