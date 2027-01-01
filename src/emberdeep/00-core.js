/* =============================================================================
 * EMBERDEEP  the signature game of my-3D2dge
 * A hack-and-slash that goes down forever. The hero from the stress test (teal tunic, red cape) climbs out of
 * the rune hall into Emberhold, the last lit town, then descends: depth after depth, each one named after the
 * one new element it brings (powder kegs, chasms, gale vents, time wells...). Past the planned depths the game
 * keeps composing new ones out of the same parts.
 *
 * THE LANGUAGE. Everything is built from small registered parts that snap together, so the game never runs out:
 *   elements  phys fire frost storm void venom: a color family, a status effect and a sound each
 *   units     the hero, monsters and allies share one damage pipeline (hits, crits, resistances, statuses)
 *   effects   FX.* verbs (projectile, nova, area, strike, meteor, chain, beam, wave, pull, telegraph) used by
 *             skills, monster attacks, boss patterns, level mechanics and legendary powers alike
 *   skills    an action for the hero's rig (an E.MOVES move, a pose, a leap) plus effects, ranks and runes
 *   monsters  archetype (body + AI + attacks) x element x elite affixes x depth scaling x palette
 *   bosses    a body plus phases of patterns
 *   loot      base x rarity x affixes (x legendary power); gear changes how the hero looks
 *   levels    layout generator x theme x mechanics x monster pool (x boss)
 *   mechanics one level element each: placement, update, draw and event hooks
 * Every registry is REG.<kind>[id]; content files call def(kind, id, spec). See src/emberdeep/DESIGN.md.
 * Source: src/emberdeep/*.js, joined in name order into one script by tools/build.mjs.
 * ============================================================================= */
(() => {
'use strict';
const E = My3D2dge, { px, clamp, lerp, approach, TAU } = E;
const qs = new URLSearchParams(location.search);
/** ?noui (any value): while a scene plays (an attract clip, a moment) only the picture shows, no words over it (91-attract.js) */
const NOUI = qs.has('noui');

/* ---------- game ---------- */
const canvas = document.getElementById('screen');
const BASE = { minH: 220, minW: 320, maxW: 1e4, maxH: 1e4 };   // the biggest whole-number scale that shows 320 x 220 game pixels, the picture grown to every edge at every shape (52in1 hands a game its whole window: no bars, D149)
/* keys (Diablo IV style): WASD moves, the mouse aims; LMB / RMB / 1-4 are the six skill slots, Space dodges,
   Q drinks, E interacts, T opens a town portal, R walks softly (on, off), I (B, C) bag, K skills, P passives, Tab map, Z or Alt loot labels, Esc menu.
   A controller (PlayStation layout, docs/CONTROLS.md): the left stick moves, the right stick aims; □ △ ○ L1 R1 R2 the six
   slots, ✕ dodges, L2 drinks, L3 or d-pad → interacts, R3 or d-pad ↓ opens a portal, d-pad ↑ or the touchpad holds the
   map, d-pad ← holds the loot labels, Create the bag, Options the menu. Pad16 (PS) is the 52in1 hub's: never bound.
   In a panel: ✕ chooses, ○ backs out one layer, □ the second action (drop, sell, salvage, undo), L1 R1 its tabs, L2 R2
   the next panel (bag, skills, passives), △ the tree's totals, R3 recentres it, the right stick zooms it.
   Prompts never name a key: they come from input.label (61-controls.js keyLabel, keyText) */
const INPUT = {
  up: ['KeyW', 'ArrowUp'], down: ['KeyS', 'ArrowDown'], left: ['KeyA', 'ArrowLeft'], right: ['KeyD', 'ArrowRight'],   // (the left stick moves; the d-pad is the map, the labels, the portal and the use)
  s0: ['Mouse0', 'KeyJ', 'Pad2'], s1: ['Mouse2', 'KeyL', 'Pad3'], s2: ['Digit1', 'Pad1'], s3: ['Digit2', 'Pad4'], s4: ['Digit3', 'Pad5'], s5: ['Digit4', 'Pad7'],
  dodge: ['Space', 'ShiftLeft', 'ShiftRight', 'Pad0'], potion: ['KeyQ', 'Pad6'], interact: ['KeyE', 'Enter', 'NumpadEnter', 'Pad10', 'Pad15'], portal: ['KeyT', 'Pad11', 'Pad13'], walk: ['KeyR'],   // (walk: softly, on and off: 33a-at-rest.js; a stick has it in the thumb)
  bag: ['KeyI', 'KeyB', 'KeyC', 'Pad8'], skills: ['KeyK'], tree: ['KeyP'], map: ['Tab', 'Pad12', 'Pad17'], labels: ['KeyZ', 'AltLeft', 'Pad14'],
  menuUp: ['ArrowUp', 'KeyW', 'Pad12', 'PadAxisUp'], menuDown: ['ArrowDown', 'KeyS', 'Pad13', 'PadAxisDown'],
  menuLeft: ['ArrowLeft', 'KeyA', 'Pad14', 'PadAxisLeft'], menuRight: ['ArrowRight', 'KeyD', 'Pad15', 'PadAxisRight'],
  click: ['Mouse0'], rclick: ['Mouse2'],
  start: ['Enter', 'NumpadEnter', 'Pad9'], pause: ['Escape', 'Pad9'], confirm: ['Enter', 'NumpadEnter', 'Space', 'KeyJ', 'Pad0'], cancel: ['Escape', 'Pad1'],
  // the panels' own (fixed, not on the Controls page): the second action, tabs, the next panel, the tree's totals,
  // centre and zoom
  alt: ['Backspace', 'Delete', 'Pad2'], pagePrev: ['Pad4'], pageNext: ['Tab', 'Pad5'], panelPrev: ['Pad6'], panelNext: ['Pad7'], totals: ['Tab', 'Pad3'],
  centre: ['KeyR', 'Home', 'Digit0', 'Pad11'], zoomIn: ['Equal', 'NumpadAdd', 'KeyE', 'PageUp'], zoomOut: ['Minus', 'NumpadSubtract', 'KeyQ', 'PageDown'],
  // the camera, the sound and the screen in play (fixed keyboard keys: Settings names them through these)
  camView: ['KeyV'], camIn: ['Equal', 'NumpadAdd'], camOut: ['Minus', 'NumpadSubtract'], camLeft: ['BracketLeft'], camRight: ['BracketRight'], camReset: ['Digit0'], mute: ['KeyM'], hud: ['KeyH']
};
const SLOT_ACTS = ['s0', 's1', 's2', 's3', 's4', 's5'];
const game = new E.Game(Object.assign({ canvas, menu: false, corner: false, fullscreen: 'button', view: qs.get('view') || 'iso', bg: '#05040a', input: INPUT, memory: qs.get('memory') !== 'off' }, BASE));   // (?memory=off: every frame drawn by the browser's canvases, to set beside the engine's own way: section 4b)
/* the 52in1 round (98-hub.js; engine/modules/hub.js, E.Hub): joined at load, before the boot, so the hello leaves at once and
   the hub's input lock (before GO, after the end) runs ahead of every 'input' hook below; after this copy's result 98-hub.js
   drops only the presses that act in the world (no lockAfterResult: the sound, the camera and a panel's Esc stay); outside a
   session HUB does nothing (HUB.active false). card: the game's own card (98-hub-card.js: E.Hub answers Enter, Cross, T
   and Triangle; the hello says so, and the hub's card steps aside at ready()) */
const HUB = E.Hub.join({ game, card: true, moreKeys: ['KeyT'], score: () => hubScore(), final: why => hubFinal(why), state: b => ED.net ? netState(b) : hubFrame(b), world: b => NET.world(b), local: hubLocal() });   // (world, netState: a shared world's, 98-net.js)
const P = game.particles, L = game.lights, A = game.audio;
P.textUnder = true;   // (a damage number, LEVEL 7 over the hero: under the HUD and the windows, never over an open one)
L.enabled = true; L.ambient = .14;
game.fadeTime = .3;

/* ---------- shared state: one object every module reads ---------- */
const ED = {
  version: E.version,  // the release (package.json); E.build says which commit (shown on the title and in Developer)
  mode: null,          // 'title' | 'town' | 'level' | 'proving'
  depth: 0,            // current depth (0 = town)
  L: null,             // the current level (or town) object: map, flow, things, props, lights...
  heroes: [],          // every hero in the world, in seat order (19-heroes.js; DESIGN.md, Several heroes): heroes[0] is player 1's
  get hero() { return this.heroes[0] || null; },   // player 1's hero, and only that: his save, the title, the developer, the round
  set hero(h) { if (h) this.heroes[0] = h; else this.heroes.length = 0; },
  foes: [],            // living monsters (team 'foe')
  allies: [],          // the hero's summons and echoes (team 'hero', not the hero)
  corpses: [],         // fallen monsters until they fade
  fx: [],              // live effects (projectiles, novas, areas...)
  drops: [],           // loot on the ground
  boss: null,          // the boss the HUD shows a bar for
  t: 0,                // level clock (game seconds)
  stats: { kills: 0 }, // per-run counters
  paused: false,       // true while a modal panel is open (the world waits)
  round: null,         // the 52in1 round being played (98-hub.js), else null
  net: null,           // in a 52in1 shared world (98-net.js): 'host' where this copy runs the world (a server too), 'client' where it shows the host's; else null
  seedTag: '',         // mixed into every depth's seed: the round's (the same depths on every copy), '' outside one
  staged: null         // the scene being played (an attract clip, a moment: 91-attract.js), else null
};

/* ---------- difficulty and options (the playtest sliders live in the pause menu and on the title) ---------- */
const DIFF_DEFAULT = { heroDmg: 1, heroHp: 1, heroSpeed: 1, foeDmg: 1, foeHp: 1, foeSpeed: 1, density: 1, xp: 1, loot: 1 };
// the player's options (Settings, 64-menu.js): the interface's, the sound's and the graphics' (view, zoom, pixel size,
// lighting, outlines, particles fx 0-2, the automatic quality, the overlays)
const OPT_DEFAULT = { numbers: true, shake: true, labels: 1, music: .5, sfx: 1, gpu: false, view: 'iso', zoom: 1.25, bars: true, pixels: 0, fullLight: false, autoQuality: true, perfOverlay: false, hitboxes: false };
const DIFF = Object.assign({}, DIFF_DEFAULT, E.store.get('ed:diff', {}));
const OPT = Object.assign({}, OPT_DEFAULT, E.store.get('ed:opt', {}));
const saveOpts = () => { E.store.set('ed:diff', DIFF); E.store.set('ed:opt', OPT); if (SAV_playing() && ED.hero) SAV_update(ED.hero, characterSaveKey(ED.hero.character)); };
const applyAudioOpts = () => { A.musicVolume = OPT.music; A.sfxVolume = OPT.sfx; A.applyVolume(); };
applyAudioOpts(); P.max = [500, 1000, 1600][OPT.fx === undefined ? 2 : OPT.fx];

/* ---------- registries: the parts of the language ---------- */
const REG = {
  elements: {}, statuses: {}, skills: {}, archetypes: {}, ai: {}, affixes: {}, bosses: {}, patterns: {},
  itemBases: {}, itemAffixes: {}, powers: {}, uniques: {}, mechanics: {}, themes: {}, layouts: {}, npcs: {}, passives: {}, songs: {},
  foeActs: {}, foeWears: {},   // what has hold of a foe's body, and what it wears (30-foe-acts.js)
  characters: {},  // playable heroes (18-characters.js)
  moves: {},       // what a body does that is no walk, blow or cast: one row a move (18-characters.js)
  leftArm: {},     // what may want the Wanderer's left arm: the flask, a wound, what he carries in it (20-hero.js)
  scene: {}        // scenes: what the attract mode's clips and the moments open into (91-attract.js, 91-reel.js)
};
const REG_ON = {};   // a registry that keeps lists of its own hears of each part as it is registered: REG_ON.moves = spec => { ... } (18-characters.js)
/** register a part: def('archetypes', 'husk', { ... }). Returns the spec (with .id set) */
function def(kind, id, spec) {
  if (!REG[kind]) throw new Error('EMBERDEEP: unknown registry "' + kind + '"');
  if (REG[kind][id]) E.warn('ed:dup:' + kind + id, 'EMBERDEEP: ' + kind + ' "' + id + '" registered twice (the last one wins)');
  spec.id = id; REG[kind][id] = spec; if (REG_ON[kind]) REG_ON[kind](spec); return spec;
}

/* ---------- event bus: mechanics, powers, passives and the HUD listen here ---------- */
// BUS.on(event, fn, scope). scope 'level' listeners are cleared when a level ends (mechanics), 'run' on a new game.
// Events: hit {src, tgt, hit, dmg}, kill {src, tgt, hit}, hurt {tgt: hero, hit, dmg}, skill {id, slot, h}, dodge {h},
// perfectDodge {h}, pickup {item, h}, gold {n, h}, levelStart {L}, levelEnd {L}, levelClear {L, h, t} (its waystone taken), bossDown {m},
// heroLevel {lvl, h}, spawn {m}, thingHit {thing, hit}, step {dt} (every update while a level runs), draw {r}, partyJoin {h},
// partyLeave {h} (a seat taken or left: 19-heroes.js), heroFall {h, hit} (a hero down while a friend still stands; heroDie {h, hit} fires at
// every fall), heroRaise {h, by} (raised by a friend: 86-party.js), use {h, u, what} (his hands at a use of the depth's) and
// floor {L, cells} (floor changed in play: both 17-hands.js). An event about a hero names him (h, tgt, src): never take player 1's hero for it
const BUS = {
  L: {},
  on(ev, fn, scope = 'global') { (this.L[ev] || (this.L[ev] = [])).push({ fn, scope }); return fn; },
  off(ev, fn) { const l = this.L[ev]; if (l) this.L[ev] = l.filter(x => x.fn !== fn); },
  emit(ev, d) { const l = this.L[ev]; if (!l) return d; for (let i = 0; i < l.length; i++) { try { l[i].fn(d); } catch (e) { game.fail('BUS ' + ev, e); } } return d; },
  clear(scope) { for (const k in this.L) this.L[k] = this.L[k].filter(x => x.scope !== scope); }
};

/* ---------- seeded randomness (levels, loot names, towns): same seed, same world ---------- */
function hashStr(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function RNG(seed) {
  let f = E.rng((typeof seed === 'string' ? hashStr(seed) : seed) >>> 0 || 7);
  const R = () => f();
  /** start the stream again from another seed (a 52in1 round reseeds the combat rolls at each start: 98-hub.js) */
  R.reseed = s => { f = E.rng((typeof s === 'string' ? hashStr(s) : s) >>> 0 || 7); return R; };
  /** fn() with the stream begun from seed s, and gone on with after it from where it was: what fn draws moves nothing of what comes later, nor the other way about (a placer's turn: 17-hands.js) */
  R.apart = (s, fn) => { const was = f; R.reseed(s); try { return fn(); } finally { f = was; } };
  R.range = (a, b) => a + f() * (b - a);
  R.int = (a, b) => Math.floor(a + f() * (b - a + 1));
  R.pick = l => l[Math.floor(f() * l.length)];
  R.chance = p => f() < p;
  /** weighted pick: list of items with .weight (or a weight function) */
  R.weighted = (list, w = x => x.weight === undefined ? 1 : x.weight) => { let s = 0; for (const x of list) s += Math.max(0, w(x)); let k = f() * s; for (const x of list) { k -= Math.max(0, w(x)); if (k <= 0) return x; } return list[list.length - 1]; };
  R.shuffle = l => { for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
  return R;
}
const rnd = RNG((Math.random() * 1e9) | 0);   // unseeded, for combat rolls
const wpick = (list, w) => rnd.weighted(list, w);

/* ---------- small helpers every module uses ---------- */
const dist2 = (a, b) => { const dx = a.x - b.x, dy = a.y - b.y; return dx * dx + dy * dy; };
const d2 = (ax, ay, bx, by) => { const dx = ax - bx, dy = ay - by; return dx * dx + dy * dy; };
const angTo = (a, b) => Math.atan2(b.y - a.y, b.x - a.x);
/* ---------- words: every word a player reads is a line of the page's game-lines block, written in the part's own
   src/emberdeep/<part>.lines.json (DESIGN.md, Words; the engine's section 6b). node tools/ed-words.mjs lists what is left ---------- */
const TX_KEEP = () => '';   // (E.t leaves a {key:action} tag as it is where the control says nothing: keyText fills it as it is drawn)
/** a line in the player's language: TX('tip.roll.dodge'), TX('hud.depth', { depth: NUM(d) }), TX('bag.left', { count: n }).
 *  Its {blanks} filled (a number in the language's format), {count} picks a plural form; its {key:action} tags stay, for
 *  keyText (61-controls.js) to fill when it is drawn, on the device in use then */
function TX(id, v) { const c = E.lang.control; E.lang.control = TX_KEEP; try { return E.t(id, v); } finally { E.lang.control = c; } }
/** a notice of several sentences, each a line, joined as the notice feed's segments ('  •  '): an item is an id or
 *  [id, values]; a line whose id ends .mouse, .pad or .touch shows on that device only (keyText's {mouse} {pad} {touch}) */
const TXS = (...ls) => ls.map(l => { const [id, v] = Array.isArray(l) ? l : [l], d = /\.(mouse|pad|touch)$/.exec(id); return (d ? '{' + d[1] + '}' : '') + TX(id, v); }).join('  •  ');
/** capitals in the player's language (Turkish i is İ), its {tags} left as written: CAPS(TX('tip.roll.dodge')) */
const CAPS = s => String(s).split(/(\{[^{}]*\})/).map((p, i) => i % 2 ? p : E.lang.upper(p)).join('');
/** a line in capitals with raw's values filled in after them, as written: an item's name, a key's label or fmt's units
 *  (4.1Qa, a streak's x12) keep their own letters, which CAPS would change. values (v) are filled first and set in
 *  capitals with the line; raw's are isolated in a right-to-left language, as E.t isolates a value; {key:action} tags
 *  stay for the notice or keyText to fill. TXCAPS('hud.gold', null, { gold: fmt(n) }) is '4.1Qa GOLD' */
function TXCAPS(id, v, raw) { let s = CAPS(TX(id, v)); for (const k in raw || {}) s = s.split('{' + k + '}').join(ISO(raw[k])); return s; }
/** a value put into a line by hand (a key's label, a zoom), isolated in a right-to-left language as E.t isolates its
 *  values, so a Latin label or a number can't reorder the line round it */
const ISO = s => E.lang.dir === 'rtl' ? '\u2068' + s + '\u2069' : String(s);
/** isolated values side by side made one run (keys written together, WASD: right to left each alone would read DSAW) */
const ISO_RUN = s => String(s).replace(/\u2069\u2068/g, '');
/** a number that names rather than counts (a depth, a hero's level, a rank), in the player's digits, never grouped (1200) */
const NUM = n => E.lang.num(n, { useGrouping: false });
/** big numbers for a game that never ends: 12.3K, 4.5M, 6.7B, 8.9T, then Qa Qi Sx Sp Oc No Dc, then aa, ab... (1e36, 1e39...),
 *  in the player's digits and decimal mark (12,3K in German); the units stay as written */
const FMT_U = ['', 'K', 'M', 'B', 'T', 'Qa', 'Qi', 'Sx', 'Sp', 'Oc', 'No', 'Dc'];   // (not words: the units stay as written)
const fmt = n => {
  if (!isFinite(n)) return (n < 0 ? '-' : '') + CAPS(TX('core.max'));
  if (n < 0) return '-' + fmt(-n);
  if (n < 1e4) return NUM(Math.round(n) || 0);   // (|| 0: never -0)
  let e = Math.floor(Math.log10(n) / 3), v = n / Math.pow(1000, e);
  if (v < 1) { e--; v *= 1000; } else if (v >= 999.95) { e++; v /= 1000; }   // (float edges: 1e15, 999999)
  const k = e - FMT_U.length, u = k < 0 ? FMT_U[e] : String.fromCharCode(97 + Math.floor(k / 26) % 26) + String.fromCharCode(97 + k % 26);
  return E.lang.num(+v.toFixed(1), { minimumFractionDigits: 1, maximumFractionDigits: 1, useGrouping: false }) + u;
};
/** a percentage in the player's language: 12%, 12 % (French), %12 (Turkish) */
const pct = v => E.lang.num((Math.round(v) || 0) / 100, { style: 'percent', maximumFractionDigits: 0, useGrouping: false });
/** a line's first letter in the player's capitals (Turkish i is İ): a sentence that opens with a blank */
const cap = s => { s = String(s); return E.lang.upper(s.charAt(0)) + s.slice(1); };
/** an id's first letter in plain A-Z, to build another id ('inc' + capId('fire') is incFire), never the player's capitals */
const capId = s => { s = String(s); return s.charAt(0).toUpperCase() + s.slice(1); };
/** rotate a hex color's hue by deg (deep levels recolor their themes and monsters with this) */
const hueShift = (c, deg, sat = 0, lit = 0) => { if (!deg && !sat && !lit) return c; const [h, s, l] = E.toHsl(c); return E.hsl(h + deg, clamp(s + sat, 0, 1), clamp(l + lit, 0, 1)); };
/** recolor every string color in an object (a palette) */
const shiftPal = (pal, deg, sat, lit) => { const o = {}; for (const k in pal) o[k] = typeof pal[k] === 'string' && pal[k][0] === '#' ? hueShift(pal[k], deg, sat, lit) : pal[k]; return o; };
const sfx = (name, o) => A.sfx(name, o);
/** floating notice line in the HUD feed (level up, loot, tips). data: what the notice says, for code that sorts or folds
 *  notices (it never reads the text, which is in the player's language): { lv: { lvl, sk, pa } } on a level-up */
const notes = [];
function notify(text, color = '#fff2c4', dur = 3, data) { notes.push(Object.assign({}, data, { text, color, t: 0, dur })); if (notes.length > 6) notes.shift(); }
/** screen shake that respects the option */
const shake = n => { if (OPT.shake) game.shake(n); };
/** slow motion that stacks: a perfect dodge, a pack finisher and a boss's death may overlap. The slowest live one wins
 *  and time returns to SLOW.base (1, or a balance run's speed) when the last runs out. Durations are wall-clock seconds
 *  (game.real runs at the game's speed), so a slowdown never stretches itself; an id replaces that slowdown */
const SLOW = { base: 1, list: [], live: false };
const wallClock = () => performance.now() / 1000;
function slowMo(k, dur, id) {
  if (PTY_quiet(id)) return;   // (with several heroes one's perfect dodge, finisher or execution slows nobody: 19-heroes.js)
  const o = id && SLOW.list.find(q => q.id === id), now = wallClock();
  if (o) { o.k = k; o.until = now + dur; } else SLOW.list.push({ k, until: now + dur, id });
  slowMoStep();
}
function slowMoStep() {
  const l = SLOW.list; if (!l.length && !SLOW.live) return;
  const now = wallClock(); for (let i = l.length; i--;) if (now >= l[i].until) l.splice(i, 1);
  game.timeScale = SLOW.base * l.reduce((a, q) => Math.min(a, q.k), 1); SLOW.live = l.length > 0;
}
function slowMoReset(base = 1) { SLOW.list.length = 0; SLOW.live = false; SLOW.raw = base; SLOW.base = base * TUNE.gameSpeed; game.timeScale = SLOW.base; }   // (TUNE.gameSpeed: Tuning's world clock)

/* ---------- scaling: the curves that let depth go on forever ---------- */
// Both sides grow exponentially and the monsters' base is a little higher, so every depth is a touch harder than the
// last for the same player skill: item power x1.08 per item level (weapon damage, flat life, armor), monster life x1.10
// and damage x1.075 per depth. Levels, passives, ranks and percent affixes are the hero's edge; past ~100 the deep wins.
// On top, monster damage climbs 60% and life 40% over the first twenty depths, then holds (a constant share after that,
// so the deep's slope is unchanged): the hero's first levels, ranks and gear outran the monsters, and a careless player
// walked through depths 6 to 16 above two thirds of his life
const SCALE = {
  foeHp: d => Math.pow(TUNE.foeHpGrowth, d - 1) * (1 + d * .02) * (1 + .4 * (1 - Math.exp(-(d - 1) / 8))),
  foeDmg: d => Math.pow(TUNE.foeDmgGrowth, d - 1) * (1 + d * .02) * (1 + .6 * (1 - Math.exp(-(d - 1) / 8))),
  foeXp: d => Math.pow(TUNE.foeXpGrowth, d - 1) * (1 + d * .05),
  gold: d => Math.pow(TUNE.goldGrowth, d - 1) * (1 + d * .1),
  /** xp to go from hero level l to l + 1 */
  // polynomial for the first 20 levels, then exponential too: monster experience grows as 1.11^depth, so a polynomial
  // curve alone would hand out thousands of levels a kill deep down. This keeps about 1.35 levels per depth forever
  xpNeed: l => Math.max(1, Math.round((90 * Math.pow(l, 1.75) + 30 * l) * Math.pow(1.07, Math.max(0, l - 20)) * TUNE.xpCurve)),
  /** item power grows with item level: flat stats and weapon damage (percent affixes grow gently on their own) */
  ilvl: il => Math.pow(TUNE.ilvlGrowth, il - 1) * (1 + (il - 1) * .015)
};
