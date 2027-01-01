// Several heroes in one world (git show c90d6af:docs/HANDOFF-52IN1.md, Part H; src/emberdeep/DESIGN.md, Several heroes; 19-heroes.js),
// with no browser: Emberdeep's built page in a stand-in page (tools/page.mjs), Math.random seeded (mulberry32, as
// tools/filmstrip.mjs seeds it), the game stepped by hand (game.advance(1 / 120) and the page's clock). Parts H-1a, H-1b, H-2, H-3 and I:
//   1. census   (text only, a second) each literal `ED.hero` (player 1's hero) and `game.input` (player 1's input) left
//               in src/emberdeep/*.js is one CENSUS below pins by its line (a piece of it), each row saying whose they
//               are; a new one fails, named by its file, line and text, with where to file it (a helper of DESIGN.md's
//               Several heroes, or player 1's own pinned in its row, saying why), and a pin no line holds fails too
//               (converted, or its line edited). Every BUS listener of a hero's event (hurt, heroDie, heroLevel,
//               heroFall, heroRaise, dodge, perfectDodge, potion, gold, pickup, what hands do) names its hero, or LISTEN pins it. After a rebase its
//               failures are the lines to redo; --pins prints every row as the files stand
//   2. alone    depths 1 to 3 with the autopilot: one hero in ED.heroes, no foe ever given a mark (m.tgt: the party's
//               choice), PTY.actor null, UI.prompt a data property of UI, no camera frame, no split, one player, no helper
//               taking its party branch (PTY.stats.branches 0), one world step a frame
//   3. parties  bot parties of 2, 3 and 4 heroes (the Wanderer, Codex, Dan, the Wanderer: __ed.party.add) through depths
//               1 to 3, at every step: every foe's mark is a hero of the world, no NaN in any hero or foe, the standing
//               heroes inside what the screen holds at the farthest zoom (PTY_box, PTY_room: the leash), every drop's owner
//               a hero of the world or nobody, one world step a frame whatever the count; each depth left through its
//               waystone by everyone who stands; the kills credited to heroes add up to its kills; every hero kills, picks up
//               (gold or an item) and goes down with the party, and a seat takes monsters' blows; then a fall (a seat slain)
//               is raised by a bot within 20 s, everyone's opens the death panel once, for the last to fall,
//               a blast beside each seat hurts that seat alone, and a kill counts for the hero who made it alone
//   4. rules    the party's rules by hand, two or three heroes whose inputs the test holds: a monster's life, the attackers
//               at once and the XP for n heroes; loot rolled for each, his alone to take, anyone's once he has left; the boss's
//               chest its opener's; every kind of blow (a swing, a pounce, a charge, a dive, a bite, a burst, a sweep) on each
//               hero in its reach; whose slow motion slows the world; a fall, the raise and all that breaks it; the wipe; the
//               waystone, the portal, the doors and the boss's waking for any seat; a guest's use in town; the leash, its
//               slide, the gathering after a launch pad, and one who hangs by a lip; where each enter stands the seats
//   5. twins    one character twice: two Wanderers' Blade Dance chains each their own (h.combos), two Codexes' pages,
//               two Dans' brood, two heroes each seeing their own execution target (h.exeCur), and a power two heroes
//               wear each his own (Thunderstruck's every fourth hit, Ninepins' bowled foes), and a powder keg each
//               (24-moves.js: each his own prompt, lift and throw; a blow on one lights the keg he drops, never the one
//               the other set down the same step; a seat who leaves sets his down, another's joining moves nobody)
//   6. mechs    each mechanic in turn (DEV.mechs) at depth 2 with player 1's bot, a seat's bot taken mid-depth and 12 s
//               together: every hero updated once a world step (updateHero), no NaN, no error; back in town the seat
//               keeps nothing of it that player 1 does not (his glow, a ward, the mechanics' buffs)
//   7. halves   two players at one keyboard (PTY_halves, 19-heroes.js; the engine's Input.halfKeys): every action of INPUT
//               named in both halves, no key in both, no two things done in play on one key of a half, every one of them
//               keyed, P2's interact Enter; keys player 1 or his friend chose elsewhere; a friend's hero caught up (the same
//               twice, his own kept) and his save beside player 1's, a companion's nowhere
//   8. versus   a match between trial heroes (87-versus.js), the rules by hand: the heroes the same twice and nobody's save touched, held
//               until GO; a blow's share, its cap, its shove, how long a stun holds; every skill with every rune hurts a rival
//               where it hurts a monster, never him who cast it, nor a friend in co-op; a keg, a thrown keg and a bloater's
//               burst once each; whose knock-out a fall is; the drop-in again; a pause; potions alone; who leaves; the table,
//               a draw, the result, a rematch, home. Then two and four bots play a round, watched at every step
//   9. split    the split screen (88-split.js): the same seeds in two, three and four views and in one picture play the
//               same world, its random numbers too (a draw moves nothing), in versus too; then by hand whose view is whose, the cameras, a
//               hero gone far from the rest, the zoom, seats that come and go, the last one left, the town, the title
// --fair <n> plays n rounds between bots for each pair of characters and prints who won (TUNING.md, Versus): no check
// What needs pixels (the HUD, the plates, the frame on a real screen) or real keys and pads (who joins, plays and leaves) is
// tools/ed-party-test.mjs.
// Usage: node tools/ed-party-sim.mjs [--only census,alone,parties,rules,twins,mechs,halves,versus,split] (parties:3: that party alone; a name there is none of ends the run: tools/asked.mjs) [--mechs dark,launch] [--pins]
//        node tools/ed-party-sim.mjs --fair 50 [--pair codex,dan] [--tune vsPvp=.8,vsDan=1.2]
//          [--file examples/emberdeep.html] [-v]
//        --show: with any of these, the autopilots play all there is (what hands find in a depth, kegs, ropes: src/emberdeep/93-autopilot.js), and what they did is said
//   (exit code 1 on a failure)
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { open } from './page.mjs';
import { asked, options, refuse } from './asked.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const PARTS = { census, alone, 'parties:2': () => party(2), 'parties:3': () => party(3), 'parties:4': () => party(4), rules, twins, mechs, halves, versus, split };   // (one party at a time: tools/test-run.mjs runs the suite in parts, side by side)
options(['only', 'mechs', 'file', 'fair', 'pair', 'tune'], ['--pins', '--show', '-v']); const ONLY = asked('only', [...Object.keys(PARTS), 'parties']);   // (parties: all three)
const args = process.argv.slice(2), opt = n => { const i = args.indexOf('--' + n); return i >= 0 ? args[i + 1] : null; };
const FILE = resolve(root, opt('file') || 'examples/emberdeep.html'), VERBOSE = args.includes('-v'), SHOW = args.includes('--show'), PAGES = [];
const STEP = 1 / 120;
let fails = 0;
const ok = (c, msg) => { if (c) { if (VERBOSE) console.log('  ok   ' + msg); } else { fails++; console.log('  FAIL ' + msg); } return c; };

/* ---------- 1. the census ----------
   Each file's literal ED.hero and game.input (comments included: a line that names them is read as one that uses them).
   Every use was turned into a helper (DESIGN.md, Several heroes): T AI.target(m) / AI.mark(m), E a loop over ED.heroes /
   standing() / lootHeroes() / eventHeroes(), I isHero / heroOf / the event's h, N nearestHero / nearHero /
   ambientHero, U UI_hero / UI_in / UI_openFor, V viewHeroes / HUD_heroes; but for the ones a file's row pins, each
   by a piece of its line (a pin: the literal with a few words either side, found in the line over the literal):
   R, player 1's own; the helpers' own definitions. A row with `all` is a file that is player 1's whole (the
   developer's panel, Settings, the gallery, a scene, a round): its count is pinned, every line named when it moves. A file not listed keeps none.
   A literal no pin covers is a new use, named by its line; a pin that covers none is a use converted or a line edited
   (drop the pin, or pin the line anew: --pins prints every row as the files stand). After a rebase its failures are
   the lines to redo. */
const CENSUS = {
  '10-combat.js': { why: 'R: the developer\'s god mode spares player 1 (dealDamage)', hero: ['if (DEV.god && tgt === ED.hero) return 0;'] },
  '18a-saves.js': { why: 'R: the book remembers player 1 as the hero to continue. The first seat has its own key, each guest keeps the key they joined with and bots have none.', hero: ['hero: ED.hero?.character || h.character', 'if (h === ED.hero) saveHero(h);', 'if (h === ED.hero || h.saveKey)', 'const h = ED.hero; if (!h || !SAV_playing())'] },
  '19-heroes.js': { why: 'the helpers: seat 0 is player 1\'s (heroKeys, playerKeys alone; h.net, a player of another device, plays by what it sends), a bot\'s seat is raised to his level (PTY_botSeat) and one sits beside the first who stands, else him (PTY_seat)', hero: ['const lead = ED.hero; if (!lead ||', 'if (!ED.hero || !h ||', 'at = standing()[0] || ED.hero;'], input: ['h.input || null : game.input); }', '> 1 ? game.players : [game.input]; }'] },
  '24-moves.js': { why: 'R: MOV.stage and the edge it finds stand player 1\'s hero (filmstrips, clips). What a hero does here takes him as h: MOV_heroStep and MOV_heroDraw, called for each hero, his prompt heroPrompt(h, ...), his input heroInput(h) or heroKeys(h)', hero: ['const h = ED.hero, L0 = ED.L; if (!h ||', 'T = m.T || 16, h = ED.hero, r = (h && h.r) || 4.5;'] },
  '24e-hero-ails.js': { why: 'R: how loud the world is while a roar has him deaf: player 1\'s speakers go by his own hero (HAI_ears)', hero: ['const h = ED.hero, B = h && h.AIL, to ='] },
  '25-skills-core.js': { why: 'R: the developer\'s free skills and no cooldowns are player 1\'s (emberFree, skillCd)', hero: ['DEV.resources && h === ED.hero;', 'DEV.cooldowns && h === ED.hero ? 0 : (S.cd || 0) * (1'] },
  '28-progression.js': { why: 'R: a respec naming no hero is player 1\'s (PRG_respec); a pinch on the tree is his touch screen\'s', hero: ['h = h || ED.hero; if (!h) return null;'], input: ['if (game.input.pinching ||'] },
  '30-foe-acts.js': { why: 'R: what becomes of a foe no hero threw or struck counts as player 1\'s (foeCredit: a fall into a pit, a pad\'s crash, a slide)', hero: ['m.hitBy.team === \'hero\' ? m.hitBy : ED.hero);'] },
  '30-monsters-core.js': { why: 'R: a kill no hero made counts as player 1\'s (foeDie\'s kills)', hero: ['&& hit.src) || ED.hero; if (kh) kh.kills ='] },
  '31-monsters.js': { why: 'R: a word over a monster is said until player 1\'s save has met it (MON_tell)', hero: ['const h = ED.hero, key = \'word:\' + id,'] },
  '36-bosses.js': { why: 'R: a vent no hero primed is credited to player 1 (BOS_vent, BOS_ventStep, BOS_erupt, BOS_ventBurn)', hero: ['= 0; this.src = src || ED.hero;', '=== \'hero\' ? hit.src : ED.hero); },', 'v.cool <= 0) v.prime(ED.hero);', '!== false ? v.src : ED.hero, amt =', 'const src = v.src || ED.hero, amt = heroHitAmount(3)'] },
  '41-loot.js': { why: 'R: a label\'s click picks up into player 1\'s bag (LOT_pickup\'s default; only what he may take), the ground\'s labels and their tooltip follow his mouse; the advanced readout is his keyboard\'s (Alt, Shift), the stick his touch screen\'s', hero: ['LOT_pickup(d, h = ED.hero) {   // (h: who takes', '() => { if (ED.hero) LOT_tells(ED.hero,', 'if (ED.hero) LOT_tells(ED.hero, null); });   // (what', '(UI.stack.length || !ED.hero || UI_bare()) return;', '&& d.lab && dropFor(d, ED.hero)) { const [x, y, w, hh]', 'near = Math.hypot(ED.hero.x - d.x, ED.hero.y -', '- d.x, ED.hero.y - d.y) <= LOT_PICK_R;', 'lab, hint: !dropFor(d, ED.hero) ? [] : [{ t:'], input: ['=> LOT_KEYS.alt || !!(game.input.held &&', '!!(game.input.held && (game.input.held.has(\'ShiftLeft\')', '|| game.input.held.has(\'ShiftRight\'))', '{ alt: game.input.codeLabel(\'AltLeft\')', '&& d.item && !(fing && game.input.stickOn)) SPL_late(r, g'] },
  '42-inventory.js': { why: 'R: window.__edLoot\'s test handles are player 1\'s; a flick on a loot panel is his touch screen\'s', hero: ['stash: () => LOT_stash(ED.hero), toStash: (it, t, i)', 't, i) => LOT_toStash(ED.hero, it, t, i), fromStash:', 'i, j) => LOT_fromStash(ED.hero, t, i, j), salvage: it', 'it => LOT_salvage(ED.hero, it), yield: LOT_yield,', 'id) => LOT_imprint(ED.hero, it, id),', 'wear(id) { const h = ED.hero, d = Math.max(1,'], input: ['{ const inp = game.input, sw = inp.swipe(); if'] },
  '45-mechanics-core.js': { why: 'R: a keg no hero lit still credits player 1 for loot, never for powers; mechanics\' damage is scaled by his weapon (heroHitAmount)', hero: ['=== \'hero\' ? hit.src : ED.hero;', '{ const h = ED.hero; return h ? heroHit(h,'] },
  '46-mechanics-a.js': { why: 'R: a mechanic\'s blow with no hero behind it is credited to player 1 (MKA_hit\'s default, a rime crystal no hero broke, the pylon\'s chain)', hero: ['Object.assign({ src: ED.hero, amount, el, kb: 0,', 'h = heroOf(by) || ED.hero, x = c.x, y = c.y;', 'team: \'hero\', src: ED.hero, from: { x: p.x, y:'] },
  '47-mechanics-b.js': { why: 'R: mechanics\' damage is scaled by player 1\'s weapon (MKB_hit); the steam is credited to him', hero: ['el = \'phys\') => ED.hero ? heroHit(ED.hero,', '=> ED.hero ? heroHit(ED.hero, scale, { el, tags:', 'S = L0.MKB_fl, h = ED.hero, map = L0.map, t ='] },
  '56-town.js': { why: 'R: a townsperson\'s talk is player 1\'s (S.extra); a chicken struck by nothing runs from him', hero: ['= S.extra ? S.extra(n, ED.hero) : null;', '{ this.flee(hit.src || ED.hero, 1.4); this.vz = 70;'] },
  '57-quarter.js': { why: 'R: an exhibit\'s visit saves player 1\'s game', hero: ['if (ED.hero && !ED.demo)'] },
  '58-way-down.js': { why: 'R: the gallery is player 1\'s (its reel of the landings)', hero: ['% ids.length]], h = ED.hero, u = clamp(t % 2.2 /'] },
  '60-ui-core.js': { why: 'U, V: UI_hero (the owner of the open panel, else player 1), UI_in, HUD_heroes (player 1\'s HUD is the screen\'s; another\'s his half or a plate); R: the pointer and touch (pointerdown, the lift, updateUI\'s clicks), the death panel and where a retry goes, the waystone\'s depths, the notices\' keys', hero: ['{ return UI.who || ED.hero; }', 'HUD_ONE[0] = ED.hero; if (ED.net) return', 'const h = ED.hero, before = h.gold', 'const h = ED.hero, K = RUN.killer || {', 'const n = ED.hero ?', '? waystoneDepths(ED.hero).length : 1; WAY.top =', '4 : 0) + Math.min(10, ED.hero ?', '? waystoneDepths(ED.hero).length : 4) *', 'const hero = ED.hero, list =', 'list = waystoneDepths(ED.hero);', 'n = waystoneDepths(ED.hero).length; UI.focus ='], input: ['&& heroKeys(h)) || game.input; return UI.stack.length', '!== \'mouse\' && game.input.stickOn && e.pointerId', '&& e.pointerId === game.input.stickId;   // (the', 'e.pointerId !== M.id) game.input.release(\'Act:click\');', '{ M.lift = true; game.input.release(\'Act:click\'); }', 'const inp = game.input, K = UI_in(), m =', '= n => keyText(n.text, game.input) + (n.n > 1 ? \'  x\' +', 'const inp = game.input, K = RUN.killer, m = K'] },
  '61-controls.js': { why: 'R: the touch bar (his skills), applyControls (his map, or his half of the keyboard), the Controls page and its capture, the touch buttons and stick', hero: ['const id = ED.hero && ED.hero.slots[i],', 'const id = ED.hero && ED.hero.slots[i],', 'h = ED.hero,'], input: ['codeLabel = (code) => game.input.codeLabel(code);', 'game.input.use(PTY.half ?', 'game.input.stickSide =', 'game.input.stickRadius =', 'game.input.clear();', 'kind, q, prev: (q || game.input).padPrev.slice() };', '= () => E.lang.list([game.input.codeLabel("Escape"),', 'game.input.clear();   // (the key', 'pad = (c.q || game.input).padPrev,', 'const I = game.input, other =', 'game.input.touchFilter = (e) => {', '(game.input.stickId === e.pointerId', '=== e.pointerId && game.input.stickOn)', 'game.input.press("Act:click");', 'game.input.release("Act:" +', 'game.input.touchEnabled = show &&', 'game.input.bindButtons(root);', 'game.input.release("Act:" + a);'] },
  '62-developer.js': { why: 'R: the developer\'s panel is player 1\'s', all: { hero: 40, input: 1 } },
  '63-character-menu.js': { why: 'R: choosing a character (the title\'s) is player 1\'s', all: { hero: 1, input: 0 } },
  '64-menu.js': { why: 'R: Settings is player 1\'s', all: { hero: 2, input: 0 } },
  '85-join.js': { why: 'R: player 1 opens the lobby, steers its rows and keeps the pad he came on (JOIN_spare, the open, START); a friend catches up with his level; the hero he turns to stands on the title; the keys his half of the keyboard has are not a guest\'s to take', hero: ['const lead = ED.hero, level = lead.level -', 'const h = ED.hero, t = ED.titleHero; if'], input: ['function JOIN_spare() { game.input.pad = JOIN.at &&', 'return; const I = game.input, P = game.players;', 'I = game.input; if (I.lastDevice ===', 'open() { const I = game.input; JOIN.looks.clear();', 'const I = game.input, rows = JOIN_rows();', '(!pad && Object.values(game.input.map).some(l =>'] },
  '87-versus.js': { why: 'R: versus sets player 1\'s own hero aside and gives him back', hero: ['PTY.saved = ED.hero;', '= null; ED.hero = own || (name'] },
  '90-scenes.js': { why: 'R: starting player 1\'s run with the selected hero, the camera follows player 1 (worldStep\'s h), the title and its menu, the town\'s chat click, hold and portal home, the talk, each enter places him (the seats round him: PTY_place), the Proving Grounds\' depth, the pinch and the camera keys', hero: ['const h = ED.hero, L0 = ED.L, H =', '? ED.heroes : [ED.hero]) if (h && (h.alive ||', '= viewHeroes(r)[0] || ED.hero, L0 = ED.L; if (!h)', '= fn => () => { if (!ED.hero) ED.hero =', '() => { if (!ED.hero) ED.hero = loadHeroOrNew();', '{ hero: ED.hero.character }))],', 'h = ED.hero = fresh || !old ? newHero() :', 'const h = ED.hero || loadHeroOrNew();', 'const h = ED.hero; const fell =', 'const L0 = ED.L, h = ED.hero, inp = game.input;', '? S.lines(n, ED.hero) : [\'...\'];', 'const h = ED.hero;', '= Math.max(1, Math.min(ED.hero.maxDepth, 20));', 'const h = ED.hero;'], input: ['const inp = game.input;', 'if (talk.open && game.input.pressed(\'pause\') &&', 'h = ED.hero, inp = game.input;', 'const inp = game.input;', 'game.input.pinches = true;   //', 'const inp = game.input, z = inp.zoom();'] },
  '91-attract.js': { why: 'R: a scene borrows player 1\'s hero and plays him alone (no party in a staged scene)', all: { hero: 8, input: 3 } },
  '92-gallery.js': { why: 'R: the gallery is player 1\'s (its Clips reel: the Wanderer stands in for a body with no person\'s skeleton)', all: { hero: 17, input: 1 } },
  '93-autopilot.js': { why: 'R: a balance run (botRun, BOT_RUN) plays player 1\'s hero', hero: ['if (!ED.hero) ED.hero = newHero();', 'if (!ED.hero) ED.hero = newHero();', 'botOn(ED.hero, true);', 'e => { const h = ED.hero; if (BOT_RUN.on && h) {', 'const h = ED.hero; if (!BOT_RUN.on || !h', 'reviveHero(ED.hero); descend(ED.depth ||'] },
  '93-door.js': { why: 'R: the way into the playground is player 1\'s, as the gallery he goes in from is', all: { input: 1 } },
  '93-playground.js': { why: 'R: the playground is player 1\'s, as the gallery is: a copy of his save, the real hero given back on the way out, and the version\'s own keys (his own again on the way out: applyControls, 61-controls.js)', all: { hero: 5, input: 7 } },
  '94-tips.js': { why: 'R: tips are player 1\'s (his save; a seat\'s blow teaches him nothing)', hero: ['const h = ED.hero; if (!TIP_may(h))', '{ if (!what || !h || h !== ED.hero || ED.demo || PTY.vs ||', 'const h = ED.hero; TIP_whose(h); if', 'e => { const h = ED.hero; if (heroSeat(e.tgt))'] },
  '97-rumble.js': { why: 'R: the DualSense\'s light bar and triggers are player 1\'s pad', hero: ['e.tgt; if (h && h === ED.hero && e.dmg > h.maxHp *', 'const h = ED.hero, md = ED.mode, play ='], input: ['|| !h || h.dead, map = game.input.map, S5 = h &&'] },
  '98-hub-card.js': { why: 'R: the card before a round: in all but a shared world every seat lines up as this copy\'s own hero', hero: ['|| ED.hero; }'], input: [] },
  '98-hub.js': { why: 'R: a 52in1 round is one hero a copy (no party in a session); in a shared world ED.hero is this copy\'s own (98-net.js); the camera on him as a place is built (hubLook)', all: { hero: 17, input: 2 } },
  '98-net.js': { why: 'R: a shared world: ED.heroes[0] is this copy\'s own (netOwn), game.input his player\'s; a server\'s keys play nobody', hero: [], input: ['if (NET.server) game.input.consumeAll();', 'L0 = ED.L, inp = game.input, bot = h && h.bot;'] },
  '99-start.js': { why: 'R: a deep link\'s hero, the debug snapshot and teleport, __ed.bot are player 1\'s', hero: ['=== \'proving\' || gm || pm) { ED.hero = loadHeroOrNew(); }', 'const h = ED.hero, L0 = ED.L;', 'y) { const h = ED.hero; if (!h) return; h.x =', 'talk, bot: on => botOn(ED.hero, on !== false), botRun,'] }
};
const LITS = { hero: [/\bED\.hero\b/g, 'ED.hero'], input: [/\bgame\.input\b/g, 'game.input'] };
const HOWTO = { hero: 'file it (src/emberdeep/DESIGN.md, Several heroes): a helper for its group (T AI.target, E a loop over ED.heroes or lootHeroes, I isHero or heroOf or the event\'s h, N nearestHero or ambientHero, U UI_hero or UI_openFor, V viewHeroes or HUD_heroes), or player 1\'s own: a pin in this file\'s CENSUS row (tools/ed-party-sim.mjs), its why saying why',
  input: 'file it (src/emberdeep/DESIGN.md, Several heroes): the hero\'s own input (heroInput, heroKeys), the panel owner\'s (UI_in), every player\'s (playerKeys), or player 1\'s own: a pin in this file\'s CENSUS row (tools/ed-party-sim.mjs), its why saying why' };
/** every literal of a kind in a file's text: its line's number and text, and where in the line */
function literals(s, k) { const out = []; s.split('\n').forEach((line, i) => { for (const m of line.matchAll(LITS[k][0])) out.push({ n: i + 1, line, col: m.index, len: m[0].length }); }); return out; }
/** a literal's pin: it with up to 24 characters of its line either side, cut at a space */
function pinOf(o) {
  const { line, col, len } = o; let a = Math.max(0, col - 24), b = Math.min(line.length, col + len + 24);
  if (a > 0) { const q = line.indexOf(' ', a); if (q >= 0 && q < col) a = q + 1; }
  if (b < line.length) { const q = line.lastIndexOf(' ', b); if (q >= col + len) b = q; }
  return line.slice(a, b).trim();
}
/** does pin p lie over literal o in its line */
function covers(p, o) { for (let i = o.line.indexOf(p); i >= 0; i = o.line.indexOf(p, i + 1)) if (i <= o.col && i + p.length >= o.col + o.len) return true; return false; }
/** each literal matched to a pin that covers it, a pin used once (augmenting paths): the literals and the pins left */
function match(O, P) {
  const by = P.map(() => -1), take = (i, seen) => { for (let j = 0; j < P.length; j++) if (!seen[j] && covers(P[j], O[i])) { seen[j] = 1; if (by[j] < 0 || take(by[j], seen)) { by[j] = i; return true; } } return false; };
  const left = O.filter((o, i) => !take(i, []));
  return { left, unused: P.filter((p, j) => by[j] < 0) };
}
/* listeners of the BUS events about a hero: each names its hero (the event's e.h or e.tgt, a { h } it takes apart,
   heroOf, heroSeat, heroKeys, isHero, eventHeroes), or is pinned here, saying why it is about no hero in particular. A
   listener that read none treated a seat's event as player 1's (his tips, his run's report, his light bar) */
const HERO_EVENTS = ['hurt', 'heroDie', 'heroFall', 'heroRaise', 'heroLevel', 'dodge', 'perfectDodge', 'potion', 'gold', 'pickup',
  'seized', 'freed', 'hurled', 'parried', 'opened', 'pulled', 'turned', 'rang', 'mounted', 'bucked', 'thrownOff', 'leaptOff', 'knelt', 'rested', 'read', 'found'];   // (what hands do: 71-hands.js)
const NAMES_HERO = /\b(e|ev)\.(h|tgt)\b|\(\s*\{[^}]*\bh\b[^}]*\}\s*\)\s*=>|\b(heroOf|heroSeat|heroKeys|isHero|eventHeroes)\(/;
const LISTEN = {
  '47-mechanics-b.js': [['heroDie', 'MKB_rushEnd(L0)', 'a blood rush is the level\'s: any hero\'s fall ends it for all (D186)']],
  '48c-room-book.js': [['opened', "t.kind === 'GAT_seal'", 'a door that has given and a lid thrown open are the level\'s, whoever did it: the chest counts, the sleepers wake']],
  '90-scenes.js': [['heroDie', "BUS.on('heroDie', () => {})", 'an empty listener']]
};
/** each BUS.on(<a hero event>, ...) call's text in s, from its name to its closing bracket (strings and comments skipped) */
function heroListeners(s) {
  const out = [], re = new RegExp(`BUS\\.on\\('(${HERO_EVENTS.join('|')})'`, 'g');
  for (const m of s.matchAll(re)) {
    let i = m.index + 'BUS.on'.length, depth = 0, q = null;
    for (; i < s.length; i++) {
      const c = s[i];
      if (q) { if (c === '\\') i++; else if (c === q) q = null; continue; }
      if (c === "'" || c === '"' || c === '`') q = c;
      else if (c === '/' && s[i + 1] === '/') i = s.indexOf('\n', i) - 1;
      else if (c === '/' && s[i + 1] === '*') i = s.indexOf('*/', i) + 1;
      else if (c === '(') depth++;
      else if (c === ')' && --depth === 0) break;
    }
    out.push({ ev: m[1], text: s.slice(m.index, i + 1), n: s.slice(0, m.index).split('\n').length });
  }
  return out;
}
function census() {
  console.log('census: literal ED.hero and game.input, line by line; the listeners of a hero\'s events');
  const dir = join(root, 'src/emberdeep'), seen = new Set(); let n = 0, lit = 0, lis = 0;
  for (const f of readdirSync(dir).filter(f => f.endsWith('.js')).sort()) {
    const s = readFileSync(join(dir, f), 'utf8'), row = CENSUS[f] || {}, why = row.why ? ' (its row: ' + row.why + ')' : '';
    seen.add(f); n++;
    for (const k in LITS) {
      const O = literals(s, k), name = LITS[k][1]; lit += O.length;
      if (row.all) {
        const want = row.all[k] || 0;
        if (ok(O.length === want, `${f}: ${O.length} literal ${name}, as its row pins (the whole file is player 1's)`)) continue;
        console.log(`       ${f} is player 1's whole${why}: ${O.length > want ? 'a new use there is his own: raise' : 'a use went: lower'} its count in CENSUS (${want}). Its lines:`);
        for (const o of O) console.log(`         l. ${o.n}: ${o.line.trim().slice(0, 150)}`);
        continue;
      }
      const { left, unused } = match(O, row[k] || []);
      for (const o of left) ok(false, `${f}:${o.n}: a literal ${name} no pin of its CENSUS row covers: ${o.line.trim().slice(0, 150)}`);
      if (left.length) console.log(`       ${HOWTO[k]}${why}`);
      for (const p of unused) ok(false, `${f}: CENSUS pins ${JSON.stringify(p)} (${name}) but no line holds it: converted (drop the pin) or its line edited (pin it anew: --pins)`);
      if (!left.length && !unused.length && O.length) ok(true, `${f}: ${O.length} literal ${name}, each pinned`);
    }
    const P = (LISTEN[f] || []).map(([ev, pin, w]) => ({ ev, pin, w, used: false }));
    for (const l of heroListeners(s)) {
      lis++; if (NAMES_HERO.test(l.text)) continue;
      const p = P.find(q => !q.used && q.ev === l.ev && l.text.includes(q.pin));
      if (p) { p.used = true; ok(true, `${f}:${l.n}: a '${l.ev}' listener about no hero in particular (${p.w})`); continue; }
      ok(false, `${f}:${l.n}: a '${l.ev}' listener that names no hero (the event's e.h or e.tgt, heroOf, heroSeat...): ${l.text.slice(0, 150)}`);
      console.log('       a seat\'s event is not player 1\'s: read the event\'s hero (player 1\'s own: if (heroSeat(e.h)) return), or pin it in LISTEN (tools/ed-party-sim.mjs), saying why it is about no hero in particular');
    }
    for (const p of P) if (!p.used) ok(false, `${f}: LISTEN pins a '${p.ev}' listener holding ${JSON.stringify(p.pin)}, and there is none (it moved or names its hero now: drop the pin)`);
  }
  for (const f in CENSUS) ok(seen.has(f), `${f}: in CENSUS and present`);
  for (const f in LISTEN) ok(seen.has(f), `${f}: in LISTEN and present`);
  console.log(`  ${n} files: ${lit} literals and ${lis} listeners of a hero's events read`);
}
/** --pins: every row of CENSUS as the files stand now (their whys kept), to paste over it */
function pins() {
  const dir = join(root, 'src/emberdeep'), q = x => JSON.stringify(x).replace(/'/g, "\\'").replace(/^"|"$/g, "'").replace(/\\"/g, '"');
  for (const f of readdirSync(dir).filter(f => f.endsWith('.js')).sort()) {
    const s = readFileSync(join(dir, f), 'utf8'), row = CENSUS[f] || {}, O = { hero: literals(s, 'hero'), input: literals(s, 'input') };
    if (!O.hero.length && !O.input.length) continue;
    const parts = [`why: ${q(row.why || 'TODO: whose these are')}`];
    if (row.all) parts.push(`all: { hero: ${O.hero.length}, input: ${O.input.length} }`);
    else for (const k in LITS) if (O[k].length) parts.push(`${k}: [${O[k].map(o => q(pinOf(o))).join(', ')}]`);
    console.log(`  ${q(f)}: { ${parts.join(', ')} },`);
  }
}

/* ---------- the page ---------- */
const settle = () => new Promise(r => setImmediate(r));
async function page(o = {}) {
  const seed = o.seed || 1;
  const p = open(FILE, { hash: o.hash || '', search: o.search || '', before: w => vm.runInContext(`{ let s = ${seed} >>> 0; window.__rand = () => s; window.__Math = Math; Math.random = () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }`, w) });
  const W = p.window, X = W.__ed;
  if (!X) throw new Error('no window.__ed: ' + p.errors.slice(0, 3).join(' | '));
  for (let i = 0; i < 200 && !(X.game.sceneName && X.ED.mode); i++) { p.tick(); await null; }
  await settle();
  const P = Object.assign(p, { W, X, game: X.game, n: 0, steps: 0, every: 8 }); if (SHOW) { X.hands.show.on = true; PAGES.push(X); }
  X.BUS.on('step', () => { P.steps++; }, 'global');
  /** k game steps; each(i) after every one (false stops); a frame is drawn every 8th, or P.every-th (the draw runs for every hero) */
  P.step = async (k = 1, each) => {
    for (let i = 0; i < k; i++) {
      X.game.advance(STEP, ++P.n % P.every === 0 ? { draw: true } : undefined); p.clock(1000 * STEP);
      if (each && each(i) === false) break;
      if (i % 30 === 29) await null;
    }
    await settle();
  };
  P.errs = () => [...p.errors, ...X.game.errors.map(e => e.where + ': ' + e.message)];
  return P;
}
const finite = u => Number.isFinite(u.x) && Number.isFinite(u.y) && Number.isFinite(u.hp);

/* ---------- 2. alone ---------- */
async function alone() {
  console.log('alone: one hero, depths 1 to 3 with the autopilot');
  const P = await page({ hash: '#depth-1' }), X = P.X, ED = X.ED, Y = X.party;
  X.bot(true);
  let bad = 0, steps0 = P.steps, adv = 0;
  for (let d = 1; d <= 3; d++) {
    if (ED.depth !== d) { X.descend(d); await P.step(2); }
    await P.step(120 * 25, () => {
      adv++; const h = ED.hero;
      if (ED.heroes.length !== 1 || ED.heroes[0] !== h) bad++;
      for (const m of ED.foes) if (m.tgt !== undefined) bad++;   // (alone no monster is given a mark: AI.target and AI.aware choose only among several)
      if (X.UI.isOpen('death')) { X.UI.closeAll(); X.reviveHero(h); }
    });
  }
  ok(bad === 0, `one hero in ED.heroes and no foe given a mark, at every step (${bad} misses)`);
  ok(Y.PTY.actor === null && Y.PTY.mode === null, 'no party: PTY.mode and PTY.actor null');
  ok(Object.getOwnPropertyDescriptor(X.UI, 'prompt') && 'value' in Object.getOwnPropertyDescriptor(X.UI, 'prompt'), 'UI.prompt is a data property of UI (player 1\'s prompt as it always was)');
  ok(X.game.viewports.length === 0 && X.game.players.length === 1 && Y.PTY.frame.length === 0, 'no split, no camera frame, one player');
  ok(Y.stats.branches === 0, `no helper took its party branch (PTY.stats.branches ${Y.stats.branches})`);
  ok(P.steps - steps0 <= adv && P.steps - steps0 > adv * .8, `one world step a frame (${P.steps - steps0} steps in ${adv} frames)`);
  const E0 = P.errs(); ok(!E0.length, 'no errors' + (E0.length ? ': ' + E0.slice(0, 3).join(' | ') : ''));
}

/* ---------- 3. bot parties ---------- */
const CAST = ['codex', 'dan', 'wanderer'];
async function party(n) {
  console.log(`party of ${n}: depths 1 to 3, every hero a bot`);
  const P = await page({ hash: '#depth-1', seed: n }), X = P.X, ED = X.ED, Y = X.party, t0 = Date.now();
  X.bot(true);
  for (let k = 1; k < n; k++) ok(!!Y.add({ character: CAST[k - 1] }), `seat ${k} taken (${CAST[k - 1]})`);
  const H = ED.heroes.slice(), hurt = new Map(), took = new Set(), down = new Map();
  X.BUS.on('hurt', e => { if (e.dmg > 0 && e.hit && e.hit.src && e.hit.src.team === 'foe') hurt.set(e.tgt, (hurt.get(e.tgt) || 0) + 1); }, 'global');   // (a monster's blow)
  X.BUS.on('pickup', e => took.add(e.h), 'global'); X.BUS.on('gold', e => took.add(e.h), 'global');
  let badMark = 0, nan = 0, multi = 0, adv = 0, out = 0, badOwner = 0, owned = 0, alone = 0, steps0 = P.steps;
  X.BUS.on('levelClear', e => { if (Y.standing().some(h => Math.hypot(h.x - e.L.exit.x, h.y - e.L.exit.y) >= 12)) alone++; }, 'global');   // (a depth left by some who stand, not all)
  X.descend(1); await P.step(2);   // (built again with everyone in it: the life of its monsters)
  for (let d = 1; d <= 3; d++) {
    if (ED.depth !== d) { X.descend(d); await P.step(2); }
    const kills0 = H.map(h => h.kills || 0), seen = { credited: 0, kills: 0 };
    let s0 = P.steps, left = false;
    await P.step(120 * 240, () => {
      adv++; if (P.steps - s0 > 1) multi++; s0 = P.steps;
      for (const m of ED.foes) { const t = Y.mark(m); if (!ED.heroes.includes(t) || (m.tgt && !ED.heroes.includes(m.tgt))) badMark++; if (!finite(m)) nan++; }
      for (const h of ED.heroes) if (!finite(h)) nan++;
      const box = Y.box(), room = Y.room(); if (Y.standing().length > 1 && (box[0] > room[0] + .01 || box[1] > room[1] + .01)) out++;
      for (const q of ED.drops) if (q.owner) { owned++; if (!ED.heroes.includes(q.owner)) badOwner++; }
      if (X.UI.isOpen('death')) { X.UI.closeAll(); ED.heroes.forEach(X.reviveHero); }   // (a wipe: they all get up and go on)
      if (ED.mode === 'level' && ED.depth !== d) { left = true; return false; }
      seen.credited = H.reduce((a, h, k) => a + (h.kills || 0) - kills0[k], 0); seen.kills = ED.stats.kills;   // (read together, while the depth runs)
    });
    ok(left, `depth ${d}: the party went down (${left ? 'now ' + ED.depth : 'still at ' + d + ' after 240 s'})`);
    ok(seen.credited === seen.kills, `depth ${d}: the kills credited to heroes add up to its kills (${seen.credited} of ${seen.kills})`);
    for (const h of H) down.set(h, (down.get(h) || 0) + (ED.heroes.includes(h) ? 1 : 0));
  }
  for (let k = 0; k < 12 && !H.slice(1).some(h => hurt.has(h)); k++) await P.step(120 * 10);   // (which blow falls on whom is chance, a handful in three depths: they play on, two minutes at the most, till one has fallen on a seat)
  ok(badMark === 0, `every foe's mark a hero of the world, at every step (${badMark} misses)`);
  ok(nan === 0, `no NaN in any hero or foe (${nan})`);
  ok(out === 0, `every standing hero within what one screen holds, at every step (${out} misses)`);
  ok(badOwner === 0 && owned > 0, `every drop's owner a hero of the world (${badOwner} misses)`);
  ok(alone === 0, `each depth left through its waystone by every hero who stood (${alone} left by some alone)`);
  ok(multi === 0 && P.steps - steps0 > adv * .8, `one world step a frame whatever the count (${P.steps - steps0} steps in ${adv} frames, ${multi} frames with more)`);
  ok(H.slice(1).some(h => hurt.has(h)), `monsters struck a seat, not only player 1 (${H.map(h => hurt.get(h) || 0).join(', ')} blows taken, seat by seat)`);
  H.forEach((h, k) => {
    ok((h.kills || 0) > 0, `seat ${k} (${h.character}) killed (${h.kills || 0})`);
    ok(took.has(h), `seat ${k} (${h.character}) picked up gold or an item`);
    ok(down.get(h) === 3 && ED.heroes.includes(h) && ED.depth === 4, `seat ${k} (${h.character}) went down with the party (depth ${ED.depth})`);
  });
  // a blast beside each seat hurts that seat, and only the ones in its reach (a hazard hurts each standing hero in reach)
  for (let k = 1; k < H.length; k++) {
    const h = H[k]; if (!h.alive) X.reviveHero(h);
    for (let j = 0; j < H.length; j++) if (j !== k) { H[j].x = h.x + 200 + 40 * j; H[j].y = h.y; }   // (the others well away)
    let hit = false, other = false; const f = e => { if (e.dmg > 0 && e.tgt === h) hit = true; else if (e.dmg > 0 && H.includes(e.tgt)) other = true; };
    X.BUS.on('hurt', f, 'global');
    for (let t = 0; t < 3 && !hit; t++) { h.inv = 0; Y.blast(h.x + 4, h.y, 14, 40, {}); }   // (his evasion may sidestep one)
    X.BUS.off('hurt', f);
    ok(hit && !other, `a blast beside seat ${k} hurt him and no other hero`);
  }
  // a kill counts for the hero who made it, and for no other (foeDie's credit: heroOf(hit.src))
  for (let k = 0; k < H.length; k++) {
    const h = H[k]; if (!h.alive) X.reviveHero(h);
    const k0 = H.map(q => q.kills || 0), m = X.spawnMonster('husk', h.x + 30, h.y, { instant: true }); m.spawnT = 0;
    X.dealDamage(m, { src: h, amount: m.hp * 50, el: 'phys', var: 0 });
    const d = H.map((q, j) => (q.kills || 0) - k0[j]);
    ok(!m.alive && d[k] >= 1 && d.every((x, j) => j === k || x === 0), `a kill by seat ${k} counts for him alone (${d.join(', ')} more kills, seat by seat)`);
  }
  // a seat slain with no foe about: a bot raises him within 20 s, with half his life and his potions; then everyone falls:
  // one panel, for the last
  for (const m of ED.foes) m.alive = false; ED.foes.length = 0; await P.step(2);
  for (const h of H) { if (!h.alive) X.reviveHero(h); h.act = null; }
  H.forEach((h, k) => { h.x = h.PTY_x = ED.L.start.x + 10 * k; h.y = h.PTY_y = ED.L.start.y; h.vx = h.vy = 0; }); H[1].potions = 1;   // (the blasts above moved them anywhere)
  let up = 0, raised = null;
  const onUp = e => { raised = e; }; X.BUS.on('heroRaise', onUp, 'global'); Y.kill(1);
  await P.step(120 * 20, i => { for (const m of ED.foes) m.alive = false; if (raised) { up = i / 120; return false; } }); X.BUS.off('heroRaise', onUp);
  ok(!!raised && raised.h === H[1] && raised.by !== H[1] && H[1].alive && Math.abs(H[1].hp / H[1].maxHp - X.TUNE.coopRaiseLife) < .05 && H[1].potions === 1, `a bot raised the fallen seat after ${up.toFixed(1)} s (${raised ? raised.by.character : 'nobody'}; ${Math.round(H[1].hp)} of ${Math.round(H[1].maxHp)} life, ${H[1].potions} potion)`);
  let panels = 0, deaths = 0; const open0 = X.UI.open; X.UI.open = function (id, ...a) { if (id === 'death') panels++; return open0.call(this, id, ...a); };
  for (const h of H) h.inv = 0; for (let k = H.length - 1; k >= 0; k--) { await P.step(30); if (H[k].alive) { Y.kill(k); deaths++; } }
  await P.step(120 * 6, () => X.UI.isOpen('death') ? false : undefined); await P.step(60);
  ok(panels === 1 && deaths === H.length && Y.down() === H[0] && X.UI.isOpen('death'), `everyone fallen, the death panel opens once (${panels}; ${deaths} falls, the last player 1's)`);
  X.UI.open = open0; X.UI.closeAll(); H.forEach(X.reviveHero);
  const counts = H.map(h => `${h.character} L${h.level} ${h.kills || 0} kills ${hurt.get(h) || 0} blows taken`).join(', ');
  const E0 = P.errs(); ok(!E0.length, 'no errors' + (E0.length ? ': ' + E0.slice(0, 3).join(' | ') : ''));
  console.log(`  party of ${n}: ${counts}; ${((Date.now() - t0) / 1000).toFixed(0)} s`);
}

/* ---------- 4. the party's rules, by hand ---------- */
async function rules() {
  console.log('rules: the party\'s rules, each by hand');
  const P = await page({ hash: '#depth-2', seed: 11 }), X = P.X, ED = X.ED, Y = X.party, T = X.TUNE, t0 = Date.now();
  const clear = () => { for (const m of ED.foes) m.alive = false; ED.foes.length = 0; ED.boss = null; }, A = ED.hero;
  // a seat whose player is the test: an input it holds (the autopilot's own shape), so he has prompts and keys of his own
  const hands = h => { h.bot = null; h.input = Object.assign(Y.makeInput(), { lastDevice: 'gamepad', name: 'P' + (ED.heroes.indexOf(h) + 1), map: X.game.input.map, bound: () => true, label: a => a, held: new Set(), suppressCode() {}, consumeAll() {}, rumble() {} }); return h; };
  const open = (R = 5) => {   // the middle of the widest open floor, R cells round it
    const L = ED.L, S = 16; let best = null, bn = -1;
    for (let cy = 2; cy < L.h - 2; cy++) for (let cx = 2; cx < L.w - 2; cx++) { let n = 0; for (let r = 0; r <= R; r++) { let good = true; for (let a = 0; a < 16 && good; a++) good = X.botWalkable(L, (cx + .5) * S + Math.cos(a * Math.PI / 8) * r * S, (cy + .5) * S + Math.sin(a * Math.PI / 8) * r * S); if (!good) break; n++; } if (n > bn) { bn = n; best = [(cx + .5) * S, (cy + .5) * S]; } }
    return best;
  };
  const put = (h, x, y) => { h.x = h.PTY_x = x; h.y = h.PTY_y = y; h.vx = h.vy = 0; h.z = 0; h.act = null; h.dodgeT = 0; h.drift = null; };
  const calm = () => { clear(); ED.drops.length = 0; ED.fx.length = 0; for (const h of ED.heroes) { if (!h.alive) X.reviveHero(h); h.hp = h.maxHp; h.inv = 0; h.st = {}; h.act = null; if (h.input) { h.input._p = {}; h.input._d = {}; h.input.worldMove = [0, 0]; } if (h.bot && h.bot.manual) h.bot = null; } X.game.hitstop = 0; };

  // what a party makes of a monster, of the attackers at once and of a kill's experience
  clear(); const alone1 = X.spawnMonster('husk', A.x, A.y, { instant: true }).maxHp, at1 = Y.AI.maxAttackers();
  const B = hands(Y.add({ character: 'codex' })); hands(Y.add({ character: 'dan' }));
  const three = X.spawnMonster('husk', A.x, A.y, { instant: true }).maxHp, at3 = Y.AI.maxAttackers(); Y.remove(2); const two = X.spawnMonster('husk', A.x, A.y, { instant: true }).maxHp;
  ok(Math.abs(two / alone1 - (1 + T.coopLife)) < .06 && Math.abs(three / alone1 - (1 + 2 * T.coopLife)) < .06, `a monster's life for one, two and three heroes: ${alone1}, ${two}, ${three} (coopLife ${T.coopLife})`);
  ok(at3 === Math.round(at1 * (1 + 2 * T.coopTokens)), `the attackers at once for one and for three: ${at1} and ${at3}`);
  calm(); A.xp = B.xp = 0; const x0 = X.spawnMonster('husk', B.x + 20, B.y, { instant: true }); x0.spawnT = 0; X.dealDamage(x0, { src: B, amount: x0.hp * 50, el: 'phys', var: 0 });
  const plain = h => h.xp / (1 + (h.stats.xpGain || 0) / 100); ok(A.xp > 0 && Math.abs(plain(A) - plain(B)) < 1e-6, `a kill's experience is each hero's whole, his own gains on it (${A.xp.toFixed(1)} and ${B.xp.toFixed(1)})`);

  // loot: a roll for each who stands, his alone to take; a drop laid down is anyone's; one whose hero has left, anyone's
  calm(); let [ox, oy] = open(); put(A, ox, oy); put(B, ox + 60, oy);
  for (let i = 0; i < 6; i++) { const m = X.spawnMonster('husk', ox + 30, oy, { instant: true, elite: 2 }); m.spawnT = 0; X.dealDamage(m, { src: A, amount: m.hp * 50, el: 'phys', var: 0 }); }
  const items = h => ED.drops.filter(d => d.kind === 'item' && d.owner === h), nA = items(A).length, nB = items(B).length;
  ok(nA >= 6 && nB >= 6 && ED.drops.every(d => ED.heroes.includes(d.owner)), `six rares roll loot for each hero, every drop with its owner (${nA} and ${nB} items)`);
  clear(); await P.step(240); const dB = items(B)[0], bag0 = [A.bag.length, B.bag.length]; ED.drops = [dB]; dB.x = A.x; dB.y = A.y; dB.item.rarity = 3; await P.step(30);
  const kept = ED.drops.includes(dB); put(B, A.x + 4, A.y); await P.step(30);
  ok(kept && !ED.drops.includes(dB) && A.bag.length === bag0[0] && B.bag.length === bag0[1] + 1, 'a seat\'s item under player 1\'s feet stays there, and is the seat\'s once he comes');
  ED.drops.length = 0; const mk = o => Object.assign({ kind: 'gold', n: 5, x: A.x, y: A.y, z: 0, vx: 0, vy: 0, vz: 0, t: 1, rest: true, bounces: 0 }, o), g0 = [A.gold, B.gold]; put(B, A.x + 90, A.y); ED.drops.push(mk({ owner: B })); await P.step(60);
  const held = ED.drops.length === 1 && A.gold === g0[0]; const bag = hands(Y.add({ character: 'dan' })), dC = mk({ owner: bag }); put(bag, A.x + 60, A.y); ED.drops.push(dC); await P.step(30); const held2 = ED.drops.includes(dC); Y.remove(2); await P.step(60);
  ok(held && held2 && !ED.drops.includes(dC) && A.gold > g0[0], 'a seat\'s gold waits for him; one who left leaves his to anyone');
  // the chest of a boss is its opener's
  calm(); put(A, ox, oy); put(B, ox + 20, oy + 10); const chest = X.party.chest(ox + 24, oy - 14); await P.step(300); chest.onHit({ src: B }); await P.step(240);
  ok(chest.opened && ED.drops.concat([]).every(d => d.owner === B || d.kind === 'potion' && d.owner === B), `the boss's chest a seat struck open spills loot that is his (${ED.drops.length} drops left)`);

  // each kind of blow strikes every hero it reaches, its mark or not
  calm(); for (const h of [A, B]) h.maxHp = h.hp = 1e6;
  const pin = (pts) => { [A, B].forEach((h, i) => { h.x = pts[i][0]; h.y = pts[i][1]; h.vx = h.vy = 0; h.z = 0; h.act = null; h.hp = 1e6; h.alive = true; h.dead = false; h.inv = 0; h.hurtT = 0; }); };
  /** monster m beside two heroes pinned at pts: did one blow of its own strike both (within .4 s: a body runs through a lane) */
  const strikesBoth = async (m, pts, secs = 25, each) => {
    const last = new Map(); let both = false; const f = e => { if (!e.hit || e.hit.src !== m || (e.hit.tags || []).length) return; last.set(e.tgt, X.game.time); const a = last.get(A), b = last.get(B); if (a !== undefined && b !== undefined && Math.abs(a - b) < .4) both = true; };
    X.BUS.on('hurt', f, 'global'); m.maxHp = m.hp = 1e9; if (m.ai) m.ai.aware = true;
    await P.step(120 * secs, () => { X.game.hitstop = 0; pin(pts); if (each) each(m); return both ? false : undefined; }); X.BUS.off('hurt', f); m.alive = false; clear(); return both;
  };
  // (a knight steps round whom he strikes at, and would reach the two of them by luck alone; a Brute would take one of them in its arms)
  const near2 = [[ox - 4, oy], [ox + 4, oy]], close = [[ox - 2, oy], [ox + 2, oy]], lane = [[ox, oy - 4], [ox, oy + 4]];   // (a claw reaches little past its mark; a slime, which every body it meets holds a unit off, strikes who steps into its pounce; a lane's two stand abreast, for a pinned hero stops a body)
  for (const [id, pts, dx, each] of [['husk', close, 20], ['skeleton', near2, 20], ['knight', near2, 24, m => { if (!m.atk || m.atk.phase !== 'active') { m.x = ox; m.y = oy + 22; } }], ['slime', [[ox - .1, oy], [ox + .1, oy]], 34, (m, pts) => { for (const p of pts) p[1] = oy + (m.ai.state === 'pounce' && m.y - oy < 16 ? 5 : 0); }], ['monk', near2, 20], ['duelist', near2, 24], ['brute', near2, 26, m => { m.ai.hugCd = 1e9; }], ['bat', near2, 40], ['crawler', close, 24], ['broodling', near2, 16], ['burrower', near2, 24]]) {
    const m = X.spawnMonster(id, ox, oy + dx, { instant: true, roost: false }); m.spawnT = 0;
    ok(await strikesBoth(m, pts, 25, each && (m => each(m, pts))), `a ${id}'s blow strikes both heroes in its reach`);
  }
  const charge = X.spawnMonster('brute', ox - 74, oy, { instant: true }); charge.spawnT = 0;
  ok(await strikesBoth(charge, lane, 25, m => { if (m.sp && m.sp.kind === 'slam') m.sp = null; if (!m.sp) { m.x = ox - 74; m.y = oy; m.ai.slamCd = 9; m.ai.chargeCd = Math.min(m.ai.chargeCd || 0, .2); m.atk = null; } }), 'a brute\'s charge bowls over every hero in its lane');
  for (const [pat, boss] of [['charge', 'b5'], ['scuttle', 'brood'], ['wyrmdive', 'wyrm'], ['tailsweep', 'wyrm']]) {
    const id = boss === 'wyrm' ? Object.keys(X.REG.bosses).find(k => X.REG.bosses[k].arch === 'wyrm') : boss === 'brood' ? Object.keys(X.REG.bosses).find(k => X.REG.bosses[k].arch === 'broodmother') : 'cinderking';
    let won = false; for (const pts of [lane, [[ox - 8, oy], [ox + 8, oy]]]) {   // (abreast in its lane, or one behind the other: a sweep's way round them is its own)
      if (won) break; const b = X.spawnBoss(id, ox - 64, oy, {}); b.introT = 0; b.dormant = false;
      won = await strikesBoth(b, pts, 12, m => { m.introT = 0; m.phase = 0; if (!m.pat || m.lastPat !== pat) { if (pat !== 'tailsweep') { m.x = ox - 64; m.y = oy; } m.pat = X.REG.patterns[pat].start(m, {}); m.lastPat = pat; } });
    }
    ok(won, `a boss's ${pat} strikes every hero in its way`);
  }
  calm(); for (const h of [A, B]) X.computeStats(h); calm();

  // time: one hero's slow motion slows nobody; the world's does
  put(A, ox, oy); put(B, ox + 30, oy); await P.step(60); const scale = X.SLOW.base, said = {};
  for (const id of ['perfect', 'finisher', 'execute', 'bossdown']) { X.SLOW.list.length = 0; X.slowMo(.3, .2, id); said[id] = X.game.timeScale < scale; X.SLOW.list.length = 0; X.SLOW.live = true; await P.step(1); }
  ok(!said.perfect && !said.finisher && !said.execute && said.bossdown, 'a perfect dodge, a finisher and an execution slow nobody in a party; a boss\'s fall slows the world');

  // a fall: no drama while a friend stands; the raise, and what breaks it
  const ev = []; for (const k of ['heroFall', 'heroDie', 'heroRaise']) X.BUS.on(k, e => ev.push([k, e.h, e.by]), 'global');
  const E0 = (h, on) => { h.input._d.interact = on; if (on) h.input._p.interact = true; }, reach = () => { put(A, ox, oy); B.x = ox + 10; B.y = oy; };
  reach(); Y.kill(0); await P.step(3);
  ok(A.dead && !A.deathZ && X.game.timeScale === scale && ev.filter(e => e[0] === 'heroFall').length === 1 && !X.UI.isOpen('death') && Y.down() === null, 'player 1 falls: no slow motion, no push-in, no panel while a friend stands');
  ok(/Raise P1/.test(Y.promptOf(B) || ''), `his friend beside him reads "${Y.promptOf(B)}"`);
  A.potions = 2; B.input._d.interact = true; await P.step(20); ok(!B.act && A.dead, 'a key that was down before his prompt came raises nobody'); E0(B, false); await P.step(2); E0(B, true); await P.step(Math.round(120 * T.coopRaise * T.coopPull * .6)); const mid = B.act && B.act.name === 'PTY_raise' && A.dead; E0(B, false); await P.step(4); const off = !B.act; E0(B, true); await P.step(Math.round(120 * T.coopRaise * T.coopPull * .6)); const over = A.dead;
  ok(mid && off && over, 'let go, the raise starts over');
  B.inv = 0; B.hp = B.maxHp; for (let i = 0; i < 8 && B.hp === B.maxHp; i++) { B.inv = 0; X.dealDamage(B, { src: { x: B.x + 10, y: B.y, team: 'foe' }, amount: 1, var: 0, crit: false, el: 'phys', kb: 1 }); } const broke = !B.act || B.act.name !== 'PTY_raise'; B.x = ox + 10; B.y = oy; B.vx = B.vy = 0; await P.step(Math.round(120 * T.coopRaise * T.coopPull * .7)); const late = A.dead;
  ok(broke && late, 'a hit on him who raises breaks it, and it starts over');
  B.x = ox + 10; await P.step(Math.round(120 * T.coopRaise) + 60, () => A.alive ? false : undefined);
  ok(A.alive && !A.dead && Math.abs(A.hp / A.maxHp - T.coopRaiseLife) < .05 && A.potions === 2 && A.inv > 1 && ev.some(e => e[0] === 'heroRaise' && e[1] === A && e[2] === B), `held whole, player 1 is up with ${Math.round(A.hp / A.maxHp * 100)}% of his life and the potions he had`);
  // the one who raises falls, or leaves: the raise ends, and the last one's fall is the wipe (once, with the world's slow motion)
  calm(); E0(B, false); reach(); await P.step(90); A.act = null; Y.kill(0); await P.step(3); E0(B, true); await P.step(30); const was = B.act && B.act.name; Y.kill(1);
  ok(was === 'PTY_raise' && !B.act && X.game.timeScale < scale && !B.deathZ && Y.down() === B, 'the last to stand falls as he raises his friend: the raise ends, the world slows, the camera holds still');
  const gold = [A.gold = 100, B.gold = 50]; let opened = 0; await P.step(120 * 6, () => X.UI.isOpen('death') ? (opened++, false) : undefined);
  ok(opened === 1 && X.UI.isOpen('death'), 'the death panel opens once for the party'); X.UI.panels.death.update(1 / 60); X.game.input.clear(); X.party.leave(false); await P.step(120, () => ED.mode === 'town' ? false : undefined); await P.step(60);
  ok(ED.mode === 'town' && A.alive && B.alive && A.gold === Math.floor(gold[0] * .9) && B.gold === Math.floor(gold[1] * .9), `back to town, both up, each a tenth of his gold poorer (${A.gold} and ${B.gold})`);
  X.descend(2); await P.step(240); calm(); [ox, oy] = open(); reach(); Y.kill(0); await P.step(3); E0(B, true); await P.step(30); const r0 = B.act && B.act.name; Y.remove(1); await P.step(10);
  ok(r0 === 'PTY_raise' && ED.heroes.length === 1 && A.dead && Y.down() === A && Y.PTY.frame.length === 0, 'a seat who leaves as he raises: the fallen one is alone, the camera his again');
  X.SLOW.list.length = 0; X.reviveHero(A);
  // a fall in the middle of something ends it
  const D = hands(Y.add({ character: 'wanderer' })), E2 = hands(Y.add({ character: 'wanderer' })); calm(); put(A, ox, oy); put(D, ox + 20, oy); put(E2, ox - 20, oy); X.useSlot(D, 0); const doing = !!D.act; Y.kill(1); Y.kill(2); await P.step(2);
  ok(doing && D.dead && !D.act && E2.dead && Y.down() === null && !X.UI.isOpen('death'), 'two fall in one step, one in the middle of a swing: player 1 plays on');
  // the fallen one leaves as player 1 raises him: nothing left to raise (and the raise itself is the autopilot's keys too)
  calm(); put(A, ox, oy); put(D, ox + 60, oy); put(E2, ox + 10, oy); A.bot = { input: Y.makeInput(), manual: true }; Y.kill(2); await P.step(2); A.bot.input._d.interact = true; A.bot.input.press('interact'); await P.step(40); const on3 = A.act && A.act.name; Y.remove(2); await P.step(4); A.bot = null;
  ok(on3 === 'PTY_raise' && !A.act && ED.heroes.length === 2, 'the fallen one leaves as he is raised: the raise ends'); const E3 = hands(Y.add({ character: 'wanderer' }));
  // the waystone takes them down together: the fallen come along
  X.reviveHero(D); calm(); Y.kill(2); clear(); const ex = ED.L.exit; ex.open = true; put(A, ex.x, ex.y); put(D, ex.x + 60, ex.y); await P.step(120);
  ok(ED.depth === 2 && !ED.L.leaving && /Waiting for P2/.test(Y.promptOf(A) || ''), `one on the waystone waits ("${Y.promptOf(A)}")`);
  put(D, ex.x + 6, ex.y); await P.step(120 * 4, () => ED.depth === 3 ? false : undefined); await P.step(3);
  const spread = ED.heroes.every(h => Math.hypot(h.x - A.x, h.y - A.y) < 50 && X.botWalkable(ED.L, h.x, h.y)), apart = ED.heroes.every((h, i) => ED.heroes.every((q, j) => i === j || Math.hypot(h.x - q.x, h.y - q.y) > 8));
  ok(ED.depth === 3 && ED.heroes.every(h => h.alive && h.act && h.act.name === 'dropin' || h.character !== 'wanderer') && spread && apart, 'both on it, the party goes down, the fallen one up again, each dropping in on a spot of his own');
  // the portal: a seat's portal key, a seat walking in, and back
  await P.step(240); calm(); D.input._p.portal = true; await P.step(1); D.input._p = {}; await P.step(150); const po = ED.L.portal, L3 = ED.L; ok(!!po, 'a seat\'s portal key opens the way home');
  put(A, po.x + 60, po.y); put(D, po.x, po.y); await P.step(120 * 3, () => ED.mode === 'town' ? false : undefined); await P.step(180); const there = ED.mode === 'town' && ED.heroes.length === 3, off2 = ED.heroes.every(h => Math.hypot(h.x - ED.L.portal.x, h.y - ED.L.portal.y) > 12); await P.step(90);
  ok(there && off2 && ED.mode === 'town', 'a seat walking into it takes the party home, nobody stood on the portal'); put(E3, ED.L.portal.x, ED.L.portal.y); await P.step(120 * 3, () => ED.mode === 'level' ? false : undefined); await P.step(3);
  ok(ED.mode === 'level' && ED.L === L3 && ED.heroes.length === 3, 'and back into the same depth together');
  // a boss sleeps until any hero comes
  X.descend(5); await P.step(240); const boss = ED.boss; for (const m of ED.foes) if (m !== boss) m.alive = false; const asleep = boss && boss.dormant; put(A, ED.L.start.x, ED.L.start.y); put(E3, A.x, A.y); if (boss) { D.x = D.PTY_x = boss.x - 60; D.y = D.PTY_y = boss.y + 60; } await P.step(2);
  ok(asleep && !boss.dormant, 'a seat near the sleeping boss wakes it');
  // town: a guest's use (a shop, its panel his; never a chat), a house's door
  D.potions = 0; D.hp = 5; X.goTown(); await P.step(120 * 3, () => ED.mode === 'town' ? false : undefined); await P.step(60); ok(D.potions === D.maxPotions && D.hp === D.maxHp, 'the town fills every hero\'s life and potions'); const n = ED.L.npcs.find(q => q.S.service === 'smith'), chat = ED.L.npcs.find(q => !q.S.service);
  for (const h of ED.heroes) h.act = null; D.x = D.PTY_x = chat.x + 4; D.y = D.PTY_y = chat.y + 12; await P.step(2); const none = Y.promptOf(D); D.x = D.PTY_x = n.x + 4; D.y = D.PTY_y = n.y + 14; D.gold = 777; await P.step(2); const offer = Y.promptOf(D); D.input._p.interact = true; await P.step(1); D.input._p = {}; const who = Y.UI_hero(), shop = X.UI.isOpen('smith');
  ok(!/Talk/.test(none || '') && /Craft/.test(offer || '') && shop && who === D, `a guest is offered the shop, never a chat ("${offer}"), and its panel is his`); X.UI.closeAll(); ok(Y.UI_hero() === A, 'the panel closed, the next is player 1\'s');
  X.goTown({ inside: 'museum' }); await P.step(120 * 3, () => ED.L.inside === 'museum' ? false : undefined); await P.step(90); const door = ED.L.things.find(t => t.kind === 'doorway'); D.x = D.PTY_x = door.x; D.y = D.PTY_y = door.y - 2; D.input.worldMove = [0, 1]; await P.step(120 * 3, () => ED.L.inside ? undefined : false); await P.step(30); D.input.worldMove = [0, 0];
  ok(ED.mode === 'town' && !ED.L.inside && ED.heroes.length === 3, 'a seat walking out of a house takes the party');
  // the leash: two walk apart for ten seconds, in every view; pressed against the edge one slides along it; a launch pad's
  // passenger is gathered
  X.descend(2); await P.step(240); Y.remove(2); calm();
  for (const view of ['iso', 'topdown', 'side']) {
    X.game.setView(view); calm(); [ox, oy] = open(7); put(A, ox - 10, oy); put(D, ox + 10, oy); hands(D); A.bot = { input: Y.makeInput(), manual: true }; const g = X.game.view.screenDirToGround(1, 0); A.bot.input.worldMove = [-g[0], -g[1]]; D.input.worldMove = g; let miss = 0, top = 0;
    await P.step(120 * 5, () => { clear(); const b = Y.box(), R = Y.room(); if (b[0] > R[0] + .01 || b[1] > R[1] + .01) miss++; top = Math.max(top, b[0]); for (const h of ED.heroes) if (ED.L.map.solidAt(h.x, h.y)) miss++; });
    ok(miss === 0 && top > 60, `${view}: two who walk apart stay on the screen, never in a wall (${top.toFixed(0)} of ${Y.room()[0].toFixed(0)} px)`);
  }
  X.game.setView('iso'); calm(); [ox, oy] = open(7); const keep = Y.PTY.zoom[0]; Y.PTY.zoom[0] = 2.4;   // (a closer limit: the widest room is smaller than the screen holds)
  const R2 = Y.room(), side = X.game.view.toGround(R2[0] / 2 * X.game.zoom / 2.4 - 1, 0); put(A, ox - side[0], oy - side[1]); put(D, ox + side[0], oy + side[1]); await P.step(1); const d1 = X.game.view.p(D.x, D.y, 0), dir = X.game.view.screenDirToGround(1, 1); D.input.worldMove = dir; await P.step(40); const d2 = X.game.view.p(D.x, D.y, 0); D.input.worldMove = [0, 0];
  ok(Y.box()[0] <= R2[0] + .01 && d2[1] - d1[1] > 4 && d2[0] - d1[0] < (d2[1] - d1[1]) / 3, `pressed against the screen's edge he slides along it (${(d2[0] - d1[0]).toFixed(1)} across, ${(d2[1] - d1[1]).toFixed(1)} down)`);
  put(D, ox + side[0] * 2.2, oy + side[1] * 2.2); const away = Math.hypot(D.x - A.x, D.y - A.y); D.act = { name: 'dropin', placed: true, arrives: true, update: () => false }; await P.step(1); await P.step(120); const still = Math.hypot(D.x - A.x, D.y - A.y); await P.step(120 * 3);
  ok(still > away - 8 && Math.hypot(D.x - A.x, D.y - A.y) < 60, `one thrown off the screen is gathered to player 1 after a moment (${away.toFixed(0)} away, then ${Math.hypot(D.x - A.x, D.y - A.y).toFixed(0)})`);
  calm(); D.act = null; put(A, ox - side[0], oy - side[1]); put(D, ox + side[0], oy + side[1]); await P.step(1); D.act = { name: 'hangs', placed: true, arrives: true, update: () => true }; hands(D); A.bot = { input: Y.makeInput(), manual: true }; let lost = 0; const from = [A.x, A.y], wide = Math.max(Y.box()[0], R2[0]);
  A.bot.input.worldMove = X.game.view.screenDirToGround(-1, 0); await P.step(120, () => { clear(); if (Y.box()[0] > wide + .01) lost++; }); const out3 = Math.hypot(A.x - from[0], A.y - from[1]); A.bot.input.worldMove = X.game.view.screenDirToGround(1, 0); await P.step(30); const back = Math.hypot(A.x - from[0], A.y - from[1]); A.bot.input.worldMove = [0, 0]; D.act = null; await P.step(2);
  ok(!lost && back > 5, `one whom an action keeps in his place (he hangs by a lip) holds the others to him: his friend walks no farther off than the screen holds, and back as he likes (${lost} steps out, ${out3.toFixed(1)} away, ${back.toFixed(1)} back)`); Y.PTY.zoom[0] = keep;
  // the title ends the party, player 1's hero stays
  X.game.go('title'); await P.step(120, () => ED.mode === 'title' ? false : undefined); await P.step(5);
  ok(ED.mode === 'title' && ED.heroes.length === 1 && ED.hero === A && Y.PTY.mode === null && Y.PTY.frame.length === 0, 'the title ends the party');
  const E1 = P.errs(); ok(!E1.length, 'no errors' + (E1.length ? ': ' + E1.slice(0, 3).join(' | ') : ''));
  console.log(`  rules: ${((Date.now() - t0) / 1000).toFixed(0)} s`);
}

/* ---------- 5. one character twice ---------- */
async function twins() {
  console.log('twins: one character twice keeps two of everything');
  const P = await page({ hash: '#depth-1', seed: 7 }), X = P.X, ED = X.ED, Y = X.party;
  const clear = () => { for (const m of ED.foes) m.alive = false; ED.foes.length = 0; };
  clear(); await P.step(2);
  const A = ED.hero, B = Y.add({ character: 'wanderer' }); A.bot = null; B.bot = null;
  const apart = () => { B.x = A.x + 120; B.y = A.y; B.vx = B.vy = 0; A.vx = A.vy = 0; };
  apart(); await P.step(240, () => A.act ? undefined : false); apart();   // (player 1's drop-in over)
  // Blade Dance, A and B in turn: A's first cut, B's first cut, A's second: each chain its own
  const blade = h => h.slots.indexOf('blade');
  ok(blade(A) >= 0 && blade(B) >= 0, 'both Wanderers have Blade Dance slotted');
  X.useSlot(A, blade(A)); await P.step(2);
  X.useSlot(B, blade(B)); await P.step(2);
  await P.step(120, () => { const c = A.combos && A.combos.blade && A.combos.blade.c; return c && (!c.current.busy || c.current.phase === 'recover') ? false : undefined; });   // (his first cut done)
  X.useSlot(A, blade(A)); await P.step(1);
  const cA = A.combos && A.combos.blade, cB = B.combos && B.combos.blade;
  ok(!!cA && !!cB && cA !== cB && cA.c !== cB.c, 'each Wanderer keeps his own Blade Dance chain (h.combos)');
  ok(cA && cA.c && cA.c.step === 1 && cB && cB.c && cB.c.step === 0, `A's second press goes on with his own chain, B's is at its first cut (A ${cA && cA.c && cA.c.step}, B ${cB && cB.c && cB.c.step})`);
  await P.step(120);
  // a reeling skeleton beside each: each sees his own execution target
  clear(); apart(); A.act = B.act = null; A.dodgeT = B.dodgeT = 0; await P.step(2);
  const near = (h, a) => { const m = X.spawnMonster('skeleton', h.x + Math.cos(a) * 20, h.y + Math.sin(a) * 20, { instant: true }); m.reelT = X.game.time + 30; m.spawnT = 0; m.ai.aware = false; m.speed = 0; return m; };
  const mA = near(A, 0), mB = near(B, Math.PI); await P.step(1);
  ok(A.exeCur && A.exeCur.m === mA && B.exeCur && B.exeCur.m === mB, `each hero sees his own execution target (A ${A.exeCur ? (A.exeCur.m === mA ? 'his' : 'another') : 'none'}, B ${B.exeCur ? (B.exeCur.m === mB ? 'his' : 'another') : 'none'})`);
  // two Codexes' pages, two Dans' brood: a Quillshot hit and a kill each count for the one who made it
  clear(); Y.remove(1);
  const C1 = Y.add({ character: 'codex' }), C2 = Y.add({ character: 'codex' }); C1.bot = C2.bot = null;
  const foe = h => { const m = X.spawnMonster('husk', h.x + 30, h.y, { instant: true }); m.spawnT = 0; m.maxHp = m.hp = 1e6; return m; };
  const f1 = foe(C1);
  X.dealDamage(f1, { src: C1, amount: 1, el: 'phys', skill: 'cx_quill', var: 0 }); X.dealDamage(f1, { src: C1, amount: 1, el: 'phys', skill: 'cx_quill', var: 0 });
  X.dealDamage(f1, { src: C2, amount: 1, el: 'phys', skill: 'cx_quill', var: 0 });
  ok((C1.manuscript || 0) === 2 && (C2.manuscript || 0) === 1, `two Codexes keep their own pages (${C1.manuscript || 0} and ${C2.manuscript || 0})`);
  clear(); Y.remove(2); Y.remove(1);
  const D1 = Y.add({ character: 'dan' }), D2 = Y.add({ character: 'dan' }); D1.bot = D2.bot = null; D1.brood = D2.brood = 0;
  const kill = h => { const m = X.spawnMonster('husk', h.x + 30, h.y, { instant: true }); m.spawnT = 0; X.dealDamage(m, { src: h, amount: m.hp * 50, el: 'phys', var: 0 }); return m; };
  kill(D1); kill(D1); kill(D2);
  ok(D1.brood === 2 && D2.brood === 1, `two Dans keep their own brood (${D1.brood} and ${D2.brood})`);
  // a power two heroes wear is each his own: Thunderstruck strikes on every fourth of his own hits; Ninepins' bowled foes
  // are each his own, ticked once a step by him alone
  clear(); D2.x = D1.x + 120; D2.y = D1.y; D1.vx = D1.vy = D2.vx = D2.vy = 0;
  for (const h of [D1, D2]) h.powers.push('thunderstruck', 'ninepins');
  const struck = [], strike0 = X.FX.strike; X.FX.strike = o => { struck.push(o.src); return strike0(o); };
  const big = h => { const m = foe(h); m.ai.aware = false; m.speed = 0; return m; }, t1 = big(D1), hit1 = (h, m, o) => X.dealDamage(m, Object.assign({ src: h, amount: 1, el: 'phys', var: 0 }, o));
  for (let i = 0; i < 3; i++) hit1(D1, t1);
  hit1(D2, t1);   // (the fourth hit of the two together, his first)
  const n0 = [struck.filter(h => h === D1).length, struck.filter(h => h === D2).length];
  hit1(D1, t1);   // (his own fourth)
  X.FX.strike = strike0;
  ok(n0[0] === 0 && n0[1] === 0 && struck.filter(h => h === D1).length === 1 && !struck.includes(D2), `two heroes wearing Thunderstruck each count their own hits (A struck on his fourth, B on none: ${struck.filter(h => h === D1).length} and ${struck.filter(h => h === D2).length})`);
  clear(); const m1 = big(D1), m2 = big(D2);
  hit1(D1, m1, { kb: 150, ang: -Math.PI / 2 }); hit1(D2, m2, { kb: 150, ang: -Math.PI / 2 });
  let S = 0; const sum = e => { S += e.dt; }; X.BUS.on('step', sum, 'global'); await P.step(30); X.BUS.off('step', sum);
  const p1 = m1._lotPin, p2 = m2._lotPin;
  ok(!!p1 && !!p2 && p1.h === D1 && p2.h === D2 && S > 0 && Math.abs(p1.t - (.5 - S)) < 1e-6 && Math.abs(p2.t - (.5 - S)) < 1e-6, `two heroes wearing Ninepins each tick their own bowled foe once a step (${p1 ? (.5 - p1.t).toFixed(4) : '-'} and ${p2 ? (.5 - p2.t).toFixed(4) : '-'} gone of ${S.toFixed(4)} s)`);
  // a keg each (24-moves.js)
  clear(); Y.remove(2); Y.remove(1);
  const K1 = ED.hero, K2 = Y.add({ character: 'wanderer' }); K1.bot = K2.bot = null; await P.step(60);   // (a foe who reeled beside him a moment ago is no longer what his press is for: HND_K.slip)
  const kegs = ED.L.things.filter(t => t.kind === 'keg' && !t.dead && !(t.fuse >= 0)), line = h => Y.promptOf(h) || '';
  const by = (h, k) => { k.x = h.x + h.r + k.r + 3; k.y = h.y; }, lift = h => { const f = h === K1 ? X.UI.promptFn : h.prompt && h.prompt.fn; if (f) f(); };
  // (open floor: player 1 at S, the seat 70 to his right, 90 above them both open for a throw)
  const T = 16, free = (x, y) => { for (let u = -16; u <= 100; u += 8) for (let v = -96; v <= 16; v += 8) if (!X.botWalkable(ED.L, x + u, y + v)) return false; return true; }; let S0 = null;
  for (let cy = 1; cy < ED.L.h && !S0; cy++) for (let cx = 1; cx < ED.L.w && !S0; cx++) if (free((cx + .5) * T, (cy + .5) * T)) S0 = [(cx + .5) * T, (cy + .5) * T];
  const still = () => { [K1.x, K1.y] = S0; K2.x = K1.x + 70; K2.y = K1.y; K1.act = K2.act = null; K1.dodgeT = K2.dodgeT = 0; K1.vx = K1.vy = K2.vx = K2.vy = 0; ED.drops.length = 0; clear(); };
  if (ok(kegs.length >= 4 && S0, `depth 1 has kegs enough (${kegs.length}) and open floor for two`)) {
    const [k1, k2, k3, k4] = kegs; for (const k of kegs) if (k !== k1 && k !== k2) k.x += 4000;   // (the others out of the way)
    still(); by(K1, k1); by(K2, k2); await P.step(2);
    ok(/Lift the keg/.test(line(K1)) && X.UI.prompt === line(K1) && /Lift the keg/.test(line(K2)) && K2.prompt && K2.prompt.verb === 'Lift', `by a keg each has his own prompt, the screen's player 1's ("${line(K1)}", "${line(K2)}")`);
    lift(K2); await P.step(1); ok(k2.heldBy === K2 && !K1.act && !k1.heldBy, 'a seat lifts his keg, player 1 none');
    lift(K1); await P.step(60);
    ok(k1.heldBy === K1 && k2.heldBy === K2 && /Throw the keg/.test(line(K1)) && /Throw the keg/.test(line(K2)), `each holds his own, offered his own throw ("${line(K1)}", "${line(K2)}")`);
    // a blow on the seat lights the keg he drops, in his name; player 1's, set down that very moment, only a blow on him
    const blow = (h, k) => { for (let t = 0; t < 8 && (k ? !(k.fuse >= 0) : !t); t++) { h.inv = 0; h.hp = h.maxHp; h.act && h.act.felled && (h.act = null); X.dealDamage(h, { amount: h.maxHp * .5, var: 0, crit: false, el: 'phys', kb: 120, src: { x: h.x - 10, y: h.y, team: 'foe' } }); } };   // (his evasion may sidestep one)
    blow(K2, k2); ok(!k2.heldBy && k2.fuse >= 0 && k2.src === K2, `a blow on the seat lights the keg he drops, in his name (fuse ${k2.fuse.toFixed(2)})`);
    K1.act.end(false); K1.act = null; let hurt2 = 0; const onH = e => { if (e.tgt === K2) hurt2++; }; X.BUS.on('hurt', onH, 'global');
    for (let t = 0; t < 8 && !hurt2; t++) blow(K2); X.BUS.off('hurt', onH);
    ok(hurt2 > 0 && !k1.heldBy && k1.solid && !(k1.fuse >= 0), `the keg player 1 set down that moment is not lit by a blow on the seat (fuse ${k1.fuse})`);
    blow(K1, k1); ok(k1.fuse >= 0 && k1.src === K1, `a blow on player 1 that same moment lights it, in his name (fuse ${k1.fuse.toFixed(2)})`);
    k1.dead = k2.dead = true; K1.hp = K1.maxHp; K2.hp = K2.maxHp; await P.step(60);
    // the seat throws one: it bursts in his name
    still(); by(K2, k3); await P.step(2); lift(K2); await P.step(60);
    const f3 = X.spawnMonster('husk', K2.x, K2.y - 70, { instant: true }); f3.spawnT = 0; f3.ai.aware = false; f3.speed = 0; f3.hp = 1; let by3 = null; const on3 = e => { if (e.tgt === f3) by3 = e.src; }; X.BUS.on('kill', on3, 'global');
    if (K2.act) K2.act.throwAt = [f3.x, f3.y]; await P.step(150); X.BUS.off('kill', on3);
    ok(k3.dead && by3 === K2, `a keg the seat throws slays in his name (${by3 === K2 ? 'his' : by3 ? 'another' : 'no kill'})`);
    // another who joins moves nobody: the keg stays in this one's hands; a seat who leaves with one sets it down
    still(); by(K2, k4); await P.step(2); lift(K2); await P.step(60); const held = k4.heldBy === K2, at = [K2.x, K2.y], K3 = Y.add({ character: 'codex' }); K3.bot = null;
    ok(held && k4.heldBy === K2 && K2.act && K2.x === at[0] && K2.y === at[1], 'another seat taken, this one stays where he is, his keg in his hands');
    if (K2.act) { K2.act.end(false); K2.act = null; } still(); by(K2, k4); await P.step(2); lift(K2); await P.step(60); const held2 = k4.heldBy === K2; Y.remove(1);
    ok(held2 && !k4.heldBy && !k4.hidden && k4.solid && !k4.dead && !ED.heroes.includes(K2), 'a seat who leaves sets his keg down');
  }
  const E0 = P.errs(); ok(!E0.length, 'no errors' + (E0.length ? ': ' + E0.slice(0, 3).join(' | ') : ''));
}

/* ---------- 6. each mechanic with a seat taken mid-depth ---------- */
/** count each hero's updates: updateHero sets h.rigState once a call (an accessor on the hero counts them); at each
 *  world step's BUS step every hero of the world has had exactly one */
function updates(X) {
  const n = new Map(), C = { bad: 0, steps: 0 };
  C.watch = h => { if (n.has(h)) return; n.set(h, 0); let v = h.rigState; Object.defineProperty(h, 'rigState', { configurable: true, enumerable: true, get: () => v, set: x => { v = x; n.set(h, n.get(h) + 1); } }); };
  X.BUS.on('step', () => { C.steps++; for (const h of X.ED.heroes) { if (!n.has(h)) { C.watch(h); continue; } if (n.get(h) !== 1) C.bad++; } for (const h of n.keys()) n.set(h, 0); }, 'global');
  return C;
}
const MECH_KEYS = ['lightR', 'lightI', '_mkaWard'], SECS = 12;
async function mechs() {
  console.log('mechs: each mechanic at depth 2, a seat taken mid-depth, then the town');
  const P = await page({ hash: '#depth-1', seed: 5 }), X = P.X, ED = X.ED, Y = X.party, t0 = Date.now(), U = updates(X), A = ED.hero;
  X.bot(true); U.watch(A);
  const ids = asked('mechs', Object.keys(X.REG.mechanics), 'mechanic');
  let nan = 0;
  for (const id of ids) {
    X.DEV.mechs = [id]; X.descend(2); await P.step(2);
    const t1 = Date.now(), run = k => P.step(k, () => {
      for (const h of ED.heroes) if (!Number.isFinite(h.x) || !Number.isFinite(h.y) || !Number.isFinite(h.hp)) nan++;
      if (X.UI.isOpen('death')) { X.UI.closeAll(); ED.heroes.forEach(X.reviveHero); }
    });
    await run(120);   // (player 1 alone a moment: the mechanic has started for him)
    const S = Y.add({ character: 'codex' }); if (!ok(!!S, `${id}: a seat taken mid-depth`)) continue;
    U.watch(S); await run(120 * SECS);
    const has = ED.mode === 'level' && ED.L.mechs.includes(id);
    X.goTown(); await P.step(120 * 5, () => ED.mode === 'town' ? false : undefined); await run(30);   // (the way out fades first: the depth runs until the town is in)
    const own = h => MECH_KEYS.map(k => k + ' ' + (h[k] == null || h[k] === false ? '-' : typeof h[k] === 'object' ? 'set' : h[k])).concat(h.buffs.filter(b => /^MK[AB]_/.test(b.id)).map(b => 'buff ' + b.id)).join(', ');
    const a = own(A), b = own(S);
    ok(has && ED.mode === 'town' && a === b, `${id}: ${has ? 'played' : 'NOT in the depth'} ${SECS} s with a seat; in town the seat keeps what player 1 does (the seat: ${b}${a !== b ? '; player 1: ' + a : ''}; ${((Date.now() - t1) / 1000).toFixed(0)} s)`);
    Y.remove(1);
  }
  X.DEV.mechs = [];
  ok(U.bad === 0 && U.steps > 0, `every hero updated once a world step (${U.bad} misses in ${U.steps} steps)`);
  ok(nan === 0, `no NaN in any hero (${nan})`);
  const E0 = P.errs(); ok(!E0.length, 'no errors' + (E0.length ? ': ' + E0.slice(0, 3).join(' | ') : ''));
  console.log(`  ${ids.length} mechanics; ${((Date.now() - t0) / 1000).toFixed(0)} s`);
}

/* ---------- 7. the keyboard's halves, a friend's hero ---------- */
async function halves() {
  console.log('halves: two players at one keyboard; a friend\'s hero');
  const P = await page(), X = P.X, ED = X.ED, Y = X.party, I = X.game.input, H = P.W.My3D2dge.Input.halfKeys;
  const keys = l => l.filter(c => !/^(Pad|Act:)/.test(c)), acts = Object.keys(I.preset).filter(a => Array.isArray(I.preset[a])), menu = new Set(['menuUp', 'menuDown', 'menuLeft', 'menuRight', 'click', 'rclick', 'start', 'pause', 'confirm', 'cancel', 'alt', 'pagePrev', 'pageNext', 'panelPrev', 'panelNext', 'totals', 'centre', 'zoomIn', 'zoomOut']), cam = new Set(['camView', 'camIn', 'camOut', 'camLeft', 'camRight', 'camReset', 'mute', 'hud']);
  const play = acts.filter(a => !menu.has(a)), must = play.filter(a => !cam.has(a));
  const look = (map, name) => {   // the two maps as the players would have them, and what is wrong with them
    const h = Y.halves(map), m = Object.assign({}, map, { halves: h }), L = H(m, 'left'), R = H(m, 'right'), bad = [];
    for (const a of acts) { if (!Array.isArray(h.left[a])) bad.push(a + ' unnamed on the left'); if (!Array.isArray(h.right[a])) bad.push(a + ' unnamed on the right'); }
    const l = new Set(acts.flatMap(a => keys(L[a]))), both = acts.flatMap(a => keys(Y.PTY.half ? Y.PTY.half.map[a] || [] : R[a])).filter(c => l.has(c)); if (both.length) bad.push('in both: ' + [...new Set(both)]);
    for (const [side, M] of [['left', L], ['right', R]]) { for (const a of must) if (!keys(M[a]).length) bad.push(side + ': no key for ' + a); const on = {}; for (const a of play) for (const c of keys(M[a])) { if (on[c]) bad.push(side + ': ' + c + ' does ' + on[c] + ' and ' + a); on[c] = a; } for (const a of ['confirm', 'cancel', 'pause', 'start', 'alt', 'totals', 'menuUp', 'menuDown', 'menuLeft', 'menuRight']) if (!keys(M[a]).length) bad.push(side + ': no key for ' + a); }
    ok(!bad.length, name + ': no key in both halves, none twice in play, every action named and keyed' + (bad.length ? ': ' + bad.slice(0, 5).join('; ') : '')); return [L, R];
  };
  ok(acts.length === 47, `INPUT has ${acts.length} actions (the halves name each: a new one gets its key in PTY_RIGHT, 19-heroes.js)`);
  const base = I.preset, [L, R] = look(base, 'player 1\'s own map');
  ok(R.interact[0] === 'Enter' && R.s0[0] === 'Period' && keys(L.skills).join() === 'KeyX' && keys(L.tree).join() === 'KeyY' && keys(L.s3).join() === 'Digit2', `P2's use is Enter, his first skill the period; player 1 keeps 2, his skills X, his passives Y`);
  ok(['Pad2', 'Pad0'].every((c, i) => L[['s0', 'dodge'][i]].includes(c) && R[['s0', 'dodge'][i]].includes(c)), 'both keep the pad buttons');
  const moved = look(Object.assign({}, base, { s2: ['KeyK', 'Pad1'], potion: ['KeyF', 'Pad6'], skills: ['Digit5'], dodge: ['ShiftRight', 'Pad0'] }), 'a map he changed (s2 on K, the potion on F, skills on 5, the dodge on the right Shift alone)');
  ok(!keys(moved[0].s2).includes('KeyK') && keys(moved[0].s2).length === 1 && keys(moved[0].potion).join() === 'KeyF' && !keys(moved[0].s0).includes('KeyF') && keys(moved[0].skills).join() === 'Digit5' && keys(moved[0].dodge).join() === 'Space', `a key of the other half goes and another takes its place, the rest are his own (s2 ${keys(moved[0].s2)}, the dodge ${keys(moved[0].dodge)})`);
  Y.PTY.half = { map: Object.assign(H(Object.assign({}, base, { halves: Y.halves(base) }), 'right'), { potion: ['KeyX'], bag: ['KeyQ'] }) };   // (kept from another day, chosen while those keys were nobody's)
  const taken = look(base, 'a friend who chose X and Q'); Y.PTY.half = null; ok(keys(taken[0].skills).length === 1 && keys(taken[0].potion).length === 1, `player 1's skills and potion move over (${keys(taken[0].skills)}, ${keys(taken[0].potion)})`);
  // a friend's hero: caught up, the same twice; not touched where he is near; his save his own
  X.startGame(true); await P.step(120, () => ED.mode === 'level' ? false : undefined); ok(ED.mode === 'level' && ED.depth === 1 && ED.hero.newcomer === 1, 'a new hero falls straight into depth 1'); const A = ED.hero, kit = h => JSON.stringify([h.level, h.pts, h.slots, h.skills, h.tree, Object.entries(h.gear).map(([s, i]) => [s, i.base, i.ilvl, i.rarity, i.affixes])]);
  A.level = 14; A.maxDepth = 9; const q = { player: 2 }, b1 = Y.hero('dan', q); vm.runInContext('for (let i = 0; i < 50; i++) Math.random()', P.W); const b2 = Y.hero('dan', q);
  ok(b1.level === 12 && kit(b1) === kit(b2) && b1.maxDepth === 7 && b1.saveKey === 'ed:save:dan:p2', `a new friend beside a level 14: level ${b1.level} with gear for depth ${b1.maxDepth}, the same every time`);
  const near = X.newHero('codex'); near.level = 12; near.gold = 5; const was = kit(near); ok(!Y.catchUp(near, 1) && kit(near) === was, 'two levels under him, a friend is left as he is');
  const full = X.newHero('wanderer'); full.level = 2; full.bag = Array.from({ length: 40 }, (_, i) => X.makeItem({ slot: 'ring', ilvl: 1, rarity: 0, R: X.RNG('b' + i) })); const sword = full.gear.weapon; Y.catchUp(full, 1); ok(full.level === 12 && full.bag.length === 40 && full.bag.every(i => i.slot === 'ring') && full.gold === 0 && full.gear.weapon === sword && full.gear.helm.ilvl === 7, 'with a full bag nothing is sold or lost: he keeps on what he wore, the empty slots filled');
  const s1 = P.W.localStorage.getItem('my3d2dge:ed:save'); ED.heroes.push(b1); b1.gold = 321; const bot = Y.add({ character: 'wanderer' }); X.saveGame(); const s2 = JSON.parse(P.W.localStorage.getItem('my3d2dge:ed:save:dan:p2'));
  ok(s1 && JSON.parse(P.W.localStorage.getItem('my3d2dge:ed:save')).character === 'wanderer' && s2.gold === 321 && s2.character === 'dan' && !P.W.localStorage.getItem('my3d2dge:ed:save:p3') && !!bot, 'saveGame keeps the friend\'s hero under his own key, a companion\'s nowhere');
  const E0 = P.errs(); ok(!E0.length, 'no errors' + (E0.length ? ': ' + E0.slice(0, 3).join(' | ') : ''));
}

/* ---------- 8. versus ---------- */
/** a round of versus about to play: the page, its seats in their corners, the waves held off (unless waves), the 3-2-1 over */
async function duel(ids, o = {}) {
  const P = o.P || await page({ seed: o.seed || 3 }), X = P.X, Y = X.party;
  for (const k in o.tune || {}) X.tuneSet(k, o.tune[k]);
  Y.versus.start(ids.map(id => ({ id, bot: true }))); await P.step(240, () => X.ED.mode === 'proving' && Y.PTY.vs.ready < 3 ? false : undefined);
  if (!o.waves) X.PROVE.next = 1e9;
  if (!o.held) await P.step(120 * 5, () => Y.PTY.vs.ready <= 0 ? false : undefined);
  return P;
}
const kitOf = h => JSON.stringify([h.character, h.level, h.pts, h.slots, h.skills, h.tree, Math.round(h.maxHp), Object.entries(h.gear).map(([s, i]) => [s, i.base, i.ilvl, i.rarity, i.affixes, i.power])]);
async function versus() {
  console.log('versus: the rules, each by hand');
  const t0 = Date.now(); let P = await page({ seed: 21 }), X = P.X, ED = X.ED, Y = X.party, V = Y.versus, T = X.TUNE;
  // trial heroes: the same every time, whatever came before, and nobody's own
  for (const id of Object.keys(X.CHARACTERS)) { const a = kitOf(V.hero(id)); vm.runInContext('for (let i = 0; i < 37; i++) Math.random()', P.W); const h = V.hero(id); ok(a === kitOf(h) && h.level === T.vsLevel && !h.pts.skill && !h.pts.passive && Object.values(h.gear).every(i => i.rarity <= 2) && h.slots.filter(Boolean).length >= 5 && !h.saveKey, `${id}'s trial hero is the same twice (level ${h.level}, ${h.slots.filter(Boolean).length} skills, every point spent)`); }
  X.startGame(true); await P.step(240, () => ED.mode === 'level' ? false : undefined); const own = ED.hero; own.gold = 345; own.level = 7; X.saveGame(); X.game.go('title'); await P.step(240, () => ED.mode === 'title' ? false : undefined);
  const store = () => JSON.stringify(Object.keys(X.CHARACTERS).flatMap(id => [0, 1, 2, 3].map(k => P.W.localStorage.getItem('my3d2dge:' + X.characterSaveKey(id, k))))), kept = store();
  await duel(['wanderer', 'codex'], { P, held: true }); let [A, B] = ED.heroes; const R = () => Y.PTY.vs;
  ok(Y.PTY.mode === 'versus' && Y.PTY.saved === own && A !== own && ED.heroes.length === 2 && ED.depth === T.vsDepth, `versus in the Proving Grounds at depth ${ED.depth}, player 1's own hero set aside`);
  const at = [A, B].map(h => [h.x, h.y]), hp = [A, B].map(h => h.hp), c = ED.L.runes[0]; A.bot.input._p = { s0: true }; await P.step(120 * 2);
  ok(R().ready > 0 && [A, B].every((h, k) => Math.hypot(h.x - at[k][0], h.y - at[k][1]) < .5 && h.hp === hp[k] && h.act && h.act.name === 'VS_ready') && Math.abs(Math.hypot(A.x - c.x, A.y - c.y) - c.r) < 1 && Math.hypot(A.x - B.x, A.y - B.y) > 2 * c.r - 1, 'each in his corner of the rune circle, held until GO'); await P.step(240, () => R().ready <= 0 ? false : undefined);
  // two heroes whose inputs the test holds, on open floor
  const hold = h => { h.bot.manual = true; h.bot.input.clear(); h.bot.input._d = {}; h.bot.input.worldMove = [0, 0]; h.bot.input.aimAt = null; return h; };
  const calm = () => { for (const m of ED.foes) m.alive = false; ED.foes.length = ED.fx.length = ED.allies.length = ED.drops.length = 0; X.PROVE.next = 1e9; for (const h of ED.heroes) { if (!h.alive) X.reviveHero(h); hold(h); h.act = null; h.cds = {}; h.st = {}; h.buffs = []; h.slotQ = null; h.hp = h.maxHp; h.ember = h.maxEmber; h.inv = h.dodgeT = h.hurtT = h.healT = 0; h.vx = h.vy = h.z = 0; h.potions = h.maxPotions; h.stats.dodge = 0; Object.assign(h.vs, { rise: 0, by: null, held: 0, free: 0 }); } };
  const stand = (h, x, y) => { h.x = h.PTY_x = x; h.y = h.PTY_y = y; h.vx = h.vy = 0; }, face = (gap = 24) => { stand(A, c.x - gap / 2, c.y); stand(B, c.x + gap / 2, c.y); A.facing = A.aim = 0; B.facing = B.aim = Math.PI; A.bot.input.aimAt = [B.x, B.y]; };
  const hurts = async (k, act) => { const n = new Map(), on = e => { if (Y.isHero(e.tgt)) n.set(e.tgt, (n.get(e.tgt) || 0) + 1); }; X.BUS.on('hurt', on, 'global'); const r = act && act(); await P.step(k); X.BUS.off('hurt', on); return Object.assign(n, { r }); };
  const strike = (to, o) => X.dealDamage(to, Object.assign({ amount: 1e5, var: 0, crit: false, el: 'phys', kb: 60 }, o));
  // one blow: a share of it, a quarter of his life at most, the shove held, nobody flat, the hold short
  calm(); face(); B.armor = 0; strike(B, { src: A, amount: 100 }); const share = B.maxHp - B.hp, might = T.vsPvp * T.vsWanderer; calm(); face(); const d = strike(B, { src: A, kb: 900, knockdown: 'long', stun: 3 });
  ok(Math.abs(share - 100 * might) < .01 && Math.abs(d - B.maxHp * T.vsCap) < .01 && Math.abs(B.hp - B.maxHp * (1 - T.vsCap)) < .01, `a hero's blow on a rival: ${might} of it, at most ${T.vsCap} of his life`);
  ok(!(B.act && B.act.name === 'down') && Math.hypot(B.vx, B.vy) <= (T.vsKb + 60) * X.TUNE.knockback / B.mass + .01, `it shoves him no harder than ${T.vsKb} and never knocks him flat (${Math.round(Math.hypot(B.vx, B.vy))})`);
  let held = 0; await P.step(240, () => { if (B.st.stun || B.st.freeze) held++; if (held && !(B.st.stun)) return false; }); B.inv = 0; strike(B, { src: A, amount: 10, stun: 1 }); await P.step(20); const again = !!B.st.stun;
  ok(Math.abs(held / 120 - T.vsHold) < .1 && !again, `a stun holds him ${(held / 120).toFixed(2)} s, and none takes him again at once`);
  calm(); face(); strike(B, { src: { x: B.x + 10, y: B.y, team: 'foe', name: 'x' }, amount: 30, kb: 250, knockdown: true }); ok(B.act && B.act.name === 'down', 'a monster\'s crushing blow still knocks a hero flat'); B.armor = X.computeStats(B) || B.armor;
  // every skill with every rune: what hurts a monster there hurts a rival there, never him who cast it, and no friend in co-op
  const bad = [], own2 = [], friend = []; let cast = 0, struck = 0; P.every = 120;
  for (const id of Object.keys(X.CHARACTERS)) {
    await duel([id, 'wanderer'], { P }); [A, B] = ED.heroes; const S = Object.values(X.REG.skills).filter(q => (q.character ? q.character === id : id === 'wanderer' || !q.character) && !q.hidden && X.CHARACTERS[id] && (id === 'wanderer' ? !q.character : q.character === id));
    for (const q of S) for (const rune of [null, ...(q.runes || []).map(r => r.id)]) {
      const run = async (what, vs) => {
        calm(); face(q.tags.includes('melee') || q.tags.includes('aoe') ? 24 : 60); const was = Y.PTY.vs; let hit = false, self = false, m = null; const bx = B.x, by = B.y;
        if (what === 'foe') { stand(B, c.x, c.y + 220); m = X.spawnMonster('husk', bx, by, { instant: true }); m.spawnT = 0; m.maxHp = m.hp = 1e7; m.speed = 0; m.dmg = 0; m.mass = 2; m.ai.aware = false; m.boss = false; }
        A.skills[q.id] = { rank: 3, rune }; A.slots[1] = q.id; if (X.CHARACTERS[id].prime) X.CHARACTERS[id].prime(A); const I = A.bot.input;
        const on = e => { if (e.tgt === (m || B) && e.src === A && e.dmg > 0) hit = true; if (e.tgt === A) self = true; }; X.BUS.on('hit', on, 'global'); if (!vs) Y.PTY.vs = null;
        await P.step(120 * 3, i => { I.aimAt = m ? [m.x, m.y] : [B.x, B.y]; if (i < 4) I._p.s1 = true; I._d = i < 90 ? { s1: true } : {}; if (m) { m.air = false; m.z = 0; m.vx = m.vy = 0; m.x = bx; m.y = by; } else { if (i > 2) B.hp = B.maxHp; } if (hit && i > 30) return false; });
        X.BUS.off('hit', on); Y.PTY.vs = was; return [hit, self];
      };
      let [foe, s1] = await run('foe', true), [rival, s2] = await run('rival', true); for (let k = 0; k < 3 && foe !== rival; k++) { if (!foe) [foe] = await run('foe', true); else [rival] = await run('rival', true); }   // (a shower falls where chance has it: who was missed stands there again)
      cast++; if (foe) struck++;
      const name = q.id + (rune ? ':' + rune : ''); if (foe !== rival && !q.art) bad.push(`${name} (monster ${foe}, rival ${rival})`);   /* (an art lies in a depth, and nobody has one in versus: 28a-arts.js) */ if (s1 || s2) own2.push(name); if ((await run('rival', false))[0]) friend.push(name);
    }
  }
  ok(!bad.length && struck > cast / 2, `${cast} skills and runes, ${struck} of which hurt a monster there: each hurts a rival where it does${bad.length ? ': ' + bad.join(', ') : ''}`); ok(!own2.length, 'none hurts the hero who cast it' + (own2.length ? ': ' + own2.join(', ') : '')); ok(!friend.length, 'and in co-op none hurts a friend' + (friend.length ? ': ' + friend.join(', ') : ''));
  P.every = 8;
  // the cry slows a rival and never drives him; a pull leaves one who is dropping in
  await duel(['wanderer', 'dan', 'codex'], { P }); let C; [A, B, C] = ED.heroes; calm(); face(30); stand(C, c.x, c.y + 150); A.skills.warcry = { rank: 1 }; A.slots[1] = 'warcry'; A.bot.input._p.s1 = true; await P.step(60); ok(!!B.st.slow && !B.st.fear && Number.isFinite(B.x) && Math.abs(B.x - (c.x + 15)) < 1, 'a war cry slows a rival, who runs from nobody');
  calm(); face(30); B.act = { name: 'dropin', placed: true, arrives: true, cancel: false, moveK: 0, t: 0, update: () => true }; const bx0 = B.x; V.as(A, () => X.FX.pull({ team: 'hero', src: A, x: B.x - 40, y: B.y, r: 60, force: 290, dur: .5 })); await P.step(40); const still = B.x === bx0; B.act = null; stand(B, c.x + 15, c.y); V.as(A, () => X.FX.pull({ team: 'hero', src: A, x: B.x - 40, y: B.y, r: 60, force: 290, dur: .5 })); await P.step(40); ok(still && B.x < bx0 - 5, 'a pull drags a rival, but none who is dropping in');
  // hazards: each hero once, its lighter's knock-out
  calm(); face(20); const keg = V.makeKeg(c.x, c.y + 12); ED.L.things.push(keg); keg.onHit({ src: A, amount: 1 }); const k1 = await hurts(60); ok(keg.dead && k1.get(A) === 1 && k1.get(B) === 1 && B.vs.by && B.vs.by.h === A && !A.vs.by, 'a keg A lit hurts each hero in reach once, and the next fall of B is A\'s doing');
  calm(); face(80); X.MOV.lift(A, (() => { const k = V.makeKeg(A.x + A.r + 8, A.y); ED.L.things.push(k); return k; })()); await P.step(60); const hk = A.act && A.act.keg; if (A.act) A.act.throwAt = [B.x + 30, B.y]; const k2 = await hurts(120); ok(hk && hk.dead && k2.get(B) === 1 && B.vs.by && B.vs.by.h === A, 'a keg A throws bursts on the rival it meets');
  calm(); face(20); stand(C, c.x, c.y + 150); const bl = X.spawnMonster('bloater', c.x, c.y + 8, { instant: true }); bl.spawnT = 0; const k3 = await hurts(140, () => V.as(A, () => X.dealDamage(bl, { src: A, amount: 1e6, el: 'fire' }))); ok(k3.get(A) >= 1 && k3.get(B) >= 1 && k3.get(A) <= 2 && B.vs.by && B.vs.by.h === A, `a bloater A burst hurts both, by its own blow (${k3.get(A)} and ${k3.get(B)}, its pool after it)`);
  // thorns, a heal for a blow, an echo and a brood
  calm(); face(); B.stats.thorns = 50; A.stats.leech = 10; A.hp = 100; strike(B, { src: A, amount: 200 }); ok(Math.abs(A.hp - 100 - (B.maxHp - B.hp) * .1) < .5, 'no thorns between rivals, and a leech drinks only what the blow took'); X.computeStats(A); X.computeStats(B);
  // powers that strike by themselves, and one that answers a blow: rivals, never their wearer (trial gear has none; a rule all the same)
  calm(); face(20); const pw0 = A.powers; A.powers = ['emberwheel', 'emberheart', 'bramble']; const p1 = await hurts(120 * 5); calm(); face(20); const p2 = await hurts(60, () => V.as(B, () => strike(A, { src: B, amount: 5 }))); A.powers = pw0; ok(p1.get(B) > 0 && !p1.get(A) && p2.get(A) === 1 && p2.get(B) > 0, `a hero's powers strike his rival and not him (${p1.get(B)} blows in 5 s; a blow on him answered)`);
  // who is credited, and when no longer
  const fell = () => { B.inv = 0; B.hp = 1; strike(B, { src: { x: B.x, y: B.y + 5, team: 'foe', name: 'x' } }); }; calm(); face(); B.vs.lives = 3; A.vs.ko = B.vs.falls = 0; strike(B, { src: A, amount: 20 }); await P.step(120 * 2); fell(); const c1 = [A.vs.ko, B.vs.falls, B.vs.lives];
  await P.step(120 * (T.vsRespawn - .2)); const down = B.dead; await P.step(60); const back = !B.dead && B.hp === B.maxHp && B.inv > 1 && Math.min(Math.hypot(B.x - A.x, B.y - A.y), Math.hypot(B.x - C.x, B.y - C.y)); ok(down && back >= T.vsSafe - 1, `a fallen hero drops in again after ${T.vsRespawn} s, whole, ${Math.round(back)} from the nearest rival`);
  calm(); face(); B.vs.lives = 3; strike(B, { src: A, amount: 20 }); await P.step(120 * (T.vsCredit + .2)); fell(); const c2 = [A.vs.ko, B.vs.falls]; ok(c1.join() === '1,1,2' && c2.join() === '1,2', `a fall to a monster within ${T.vsCredit} s of A's blow is A's knock-out, later nobody's (${c1.join(' ')} and ${c2.join(' ')})`);
  ok(!X.UI.isOpen('death') && ED.mode === 'proving', 'no fall opens the death panel');
  // the world stands still behind a pause
  calm(); await P.step(2); const t1 = R().t; X.UI.open('pause'); await P.step(60); const t2 = R().t; X.UI.closeAll(); await P.step(12); ok(t1 === t2 && R().t > t2, 'a pause stops the round\'s clock');
  // no experience, no gold, no gear: potions alone
  calm(); const xp = ED.heroes.map(h => h.xp); let left = new Set(); for (const h of ED.heroes) h.potions = 0; for (let i = 0; i < 80; i++) { const m = X.spawnMonster('husk', c.x, c.y - 60, { instant: true, elite: i % 2 ? 2 : 0 }); m.spawnT = 0; X.dealDamage(m, { src: A, amount: 1e7, el: 'phys', var: 0 }); for (const q of ED.drops) left.add(q.kind + (q.owner ? ' owned' : '')); ED.drops.length = 0; }
  ok(ED.heroes.every((h, k) => h.xp === xp[k] && h.level === T.vsLevel && !h.gold) && [...left].join() === 'potion', `monsters leave potions for anyone and nothing else, and teach nothing (${[...left].join(', ')})`);
  // one leaves: his seat, his summons and his fire go, the round goes on; with one left it is over
  calm(); face(); B.brood = 6; V.as(B, () => X.FX.area({ team: 'hero', src: B, x: c.x, y: c.y, r: 20, dur: 9 })); const fx0 = ED.fx.length; Y.remove(1); await P.step(4); const on1 = !R().over && ED.heroes.length === 2 && R().seats.length === 2 && ED.fx.length < fx0; Y.remove(1); await P.step(4); ok(on1 && R().over && R().over.won === A && R().seats.length === 1, 'a player who leaves takes his fire with him; with one left he has won');
  // the table: equals share a place; two who fall for the last time in one step; the last who stands; time out
  await duel(['wanderer', 'codex', 'dan'], { P }); [A, B, C] = ED.heroes; const set = (h, ko, falls, lives) => Object.assign(h.vs, { ko, falls, lives }), row = L => L.map(q => ED.heroes.indexOf(q.h) + ':' + q.place).join(' ');
  calm(); set(A, 2, 1, 2); set(B, 2, 1, 2); set(C, 0, 2, 1); const even = row(V.rank('time')); B.hp *= .5; const life = row(V.rank('time')); set(C, 3, 2, 1); const kos = row(V.rank('time')); set(A, 0, 2, 1); set(B, 5, 3, 0); set(C, 4, 3, 0); const last = row(V.rank('last')); ok(even === '0:1 1:1 2:3' && life === '0:1 1:2 2:3' && kos === '2:1 0:2 1:3' && last === '0:1 1:2 2:3', `the table: equals share a place, then life, knock-outs first, but the last who stands has won (${even}; ${life}; ${kos}; ${last})`);
  calm(); set(A, 0, 2, 1); set(B, 0, 2, 1); set(C, 0, 3, 0); C.dead = true; C.alive = false; A.hp = B.hp = 1; for (const h of [A, B]) strike(h, { src: { x: h.x, y: h.y + 5, team: 'foe', name: 'x' } }); await P.step(60, () => R().over ? false : undefined); const o2 = R().over; ok(o2 && o2.why === 'last' && !o2.won && o2.rank[0].place === 1 && o2.rank[1].place === 1 && o2.rank[2].place === 1 && A.vs.lives === 0 && B.vs.lives === 0, 'the last two falling in one step: a draw');
  await P.step(120 * 3); const open = X.UI.isOpen('versus'); X.UI.close(); await P.step(4); ok(open && X.UI.isOpen('versus'), 'the result opens, and asks for a choice');
  // again, then home: new heroes, then player 1's own, his save untouched
  const heroes = ED.heroes.slice(); X.UI.closeAll(); V.start(R().seats); await P.step(240, () => ED.hero !== heroes[0] && R().ready < 3 ? false : undefined); ok(ED.heroes.length === 3 && ED.heroes.every((h, k) => h !== heroes[k] && kitOf(h) === kitOf(heroes[k]) && h.vs.lives === T.vsStocks && !h.vs.ko) && !R().over, 'a rematch: the same trial heroes, new'); X.saveGame();
  X.game.go('title'); await P.step(240, () => ED.mode === 'title' ? false : undefined); ok(ED.hero === own && ED.heroes.length === 1 && !Y.PTY.vs && !Y.PTY.saved && Y.PTY.mode === null && Y.PTY.actor === null && own.gold === 345 && own.level === 7 && store() === kept, 'home: player 1 has his own hero back, and no save was touched');
  const E0 = P.errs(); ok(!E0.length, 'no errors' + (E0.length ? ': ' + E0.slice(0, 3).join(' | ') : '')); console.log(`  rules: ${((Date.now() - t0) / 1000).toFixed(0)} s`);
  for (const ids of [['wanderer', 'codex'], ['wanderer', 'codex', 'dan', 'wanderer']]) await bots(ids);
}
/** a round played by bots, watched at every step */
async function bots(ids) {
  const P = await duel(ids, { seed: 40 + ids.length, waves: true }), X = P.X, ED = X.ED, Y = X.party, T = X.TUNE, t0 = Date.now(), H = ED.heroes.slice(), r0 = Y.PTY.vs; let nan = 0, out = 0, bad = 0, close = 1e9, packs = 0, by = 0, strange = 0; const before = new Set(); P.every = 60;
  X.BUS.on('heroDie', e => { const s = Y.heroOf(e.hit && e.hit.src); if (s && s !== e.h) by++; }, 'global');
  await P.step(120 * 240, () => {
    for (const h of H) { if (!finite(h)) nan++; if (h.vs.lives + h.vs.falls !== T.vsStocks || h.vs.lives < 0) bad++; } for (const m of ED.foes) if (!finite(m)) nan++;
    const fresh = new Map(); for (const m of ED.foes) if (m.pack && !before.has(m.pack)) { if (!fresh.has(m.pack)) fresh.set(m.pack, []); fresh.get(m.pack).push(m); } for (const [k, l] of fresh) { before.add(k); packs++; const x = l.reduce((a, m) => a + m.x, 0) / l.length, y = l.reduce((a, m) => a + m.y, 0) / l.length; for (const h of H) close = Math.min(close, Math.hypot(h.x - x, h.y - y)); }
    const box = Y.box(), room = Y.room(); if (Y.standing().length > 1 && !H.some(h => h.act && h.act.name === 'dropin') && (box[0] > room[0] + .01 || box[1] > room[1] + .01)) out++;
    if (ED.drops.some(q => q.kind !== 'potion' || q.owner)) strange++; return r0.over ? false : undefined;
  });
  const o = r0.over, ko = H.reduce((a, h) => a + h.vs.ko, 0), falls = H.reduce((a, h) => a + h.vs.falls, 0);
  ok(!!o && o.rank.length === H.length && o.rank[0].place === 1 && o.rank.every((q, i) => !i || q.place >= o.rank[i - 1].place), `${ids.length} bots play a round to its end (${o ? o.why : 'not over'}, ${r0.t.toFixed(0)} s: ${o ? o.rank.map(q => q.h.character + ' ' + q.ko + '/' + q.falls).join(', ') : ''})`);
  ok(nan === 0 && bad === 0 && strange === 0, `no NaN, lives and falls add up, potions alone on the floor, at every step (${nan}, ${bad}, ${strange})`); ok(ko > 0 && ko <= falls && ko >= by, `${ko} knock-outs of ${falls} falls, every one by a rival's own hand among them (${by})`);
  ok(packs > 0 && close >= 70, `${packs} packs, each at least 80 from every hero as it came (a pack's middle: ${Math.round(close)})`); ok(out < 60, `the heroes kept to one screen (${out} steps past it)`);
  const E0 = P.errs(); ok(!E0.length, 'no errors' + (E0.length ? ': ' + E0.slice(0, 3).join(' | ') : '')); console.log(`  ${ids.length} bots: ${((Date.now() - t0) / 1000).toFixed(0)} s`);
}
/** --fair <n>: n rounds between bots for each pair of characters (--pair a,b: that pair alone; --tune k=v,k=v: with those knobs), the seats
 *  changed round every other one; win rates for TUNING.md. No check */
async function fair(n) {
  const ids = opt('pair') ? null : ['wanderer', 'codex', 'dan'], pairs = ids ? ids.flatMap((a, i) => ids.slice(i + 1).map(b => [a, b])) : [opt('pair').split(',')], tune = Object.fromEntries((opt('tune') || '').split(',').filter(Boolean).map(q => { const [k, v] = q.split('='); return [k, +v]; }));
  for (const [a, b] of pairs) {
    const P = await page({ seed: 100 + a.length * 7 + b.length }), X = P.X, Y = X.party, won = { [a]: 0, [b]: 0, draw: 0 }, secs = [], why = {}; let foes = 0, kos = 0, falls = 0;
    const odd = [a, b].filter(id => !X.CHARACTERS[id]), knobs = Object.keys(tune).filter(k => !(k in X.TUNE)); if (odd.length || opt('pair') && opt('pair').split(',').length !== 2) refuse(`--pair is two of ${Object.keys(X.CHARACTERS).join(', ')}: dan,codex`); if (knobs.length) refuse(`--tune: no knob ${knobs.join(', ')} (01-tune.js)`);
    const on = e => { if (Y.isHero(e.tgt) && !Y.heroOf(e.src)) foes += e.dmg / e.tgt.maxHp; }; X.BUS.on('hit', on, 'global'); P.every = 1e9;   // (no picture: five times as fast)
    for (let k = 0; k < n; k++) {
      await duel(k % 2 ? [b, a] : [a, b], { P, waves: true, tune }); const R = Y.PTY.vs, H = X.ED.heroes.slice(); await P.step(120 * 600, () => R.over ? false : undefined);
      const o = R.over; won[o && o.won ? o.won.character : 'draw'] += 1; secs.push(R.t); why[o ? o.why : '?'] = (why[o ? o.why : '?'] || 0) + 1; for (const h of H) { kos += h.vs.ko; falls += h.vs.falls; }
      if (VERBOSE) console.log(`    ${k + 1}: ${o && o.won ? o.won.character : 'a draw'} in ${R.t.toFixed(0)} s (${o ? o.why : '?'}), wave ${X.PROVE.wave}`);
    }
    secs.sort((p, q) => p - q); console.log(`  ${a} ${won[a]} : ${won[b]} ${b}${won.draw ? ` (${won.draw} drawn)` : ''}; ${why.last || 0} to the last life, ${why.time || 0} on time; median ${secs[secs.length >> 1].toFixed(0)} s; ${(kos / n).toFixed(1)} knock-outs and ${(falls / n).toFixed(1)} falls a round, ${(foes / n).toFixed(2)} lives a round to monsters`);
    const E0 = P.errs(); ok(!E0.length, 'no errors' + (E0.length ? ': ' + E0.slice(0, 3).join(' | ') : ''));
  }
}

/* ---------- 9. a split screen ---------- */
/** the world as a step reads it, and where its random stream stands: one number */
function worldHash(P) {
  const { ED, game, UI } = P.X, f = new Float64Array(1), b = new Uint32Array(f.buffer); let h = 0x811c9dc5;
  const num = v => { f[0] = typeof v === 'number' ? v : v === undefined ? -1.5 : v === null ? -2.5 : v ? 1 : 0; h = Math.imul(h ^ b[0], 0x01000193) >>> 0; h = Math.imul(h ^ b[1], 0x01000193) >>> 0; }, unit = u => { for (const k of ['x', 'y', 'z', 'vx', 'vy', 'hp', 'facing']) num(u[k]); };
  num(P.W.__rand()); num(game.time); num(game.timeScale); num(ED.depth); num(ED.stats.kills); num(UI.stack.length);
  for (const q of ED.heroes) { unit(q); for (const k of ['ember', 'dodges', 'dodgeT', 'inv', 'potions', 'gold', 'xp', 'level', 'kills', 'aim', 'tx', 'ty', 'hurtT', 'manuscript', 'brood']) num(q[k]); num(q.act ? q.act.t : -1); num(q.bag.length); num(q.buffs.length); for (const id of q.slots) num(q.cds[id]); }
  for (const m of ED.foes) { unit(m); num(m.st && m.st.stun ? m.st.stun.t : 0); num(m.ai && m.ai.aware); } for (const a of ED.allies) unit(a); for (const d of ED.drops) { num(d.x); num(d.y); num(d.z); }
  for (const t of ED.L.things) { num(t.x); num(t.y); num(t.fuse); num(t.dead); } for (const l of [ED.foes, ED.allies, ED.drops, ED.fx, ED.corpses, ED.L.things]) num(l.length); if (ED.L.portal) num(ED.L.portal.t);
  const V = P.X.party.PTY.vs; if (V) { num(V.t); num(V.ready); num(V.n); for (const q of ED.heroes) for (const k of ['lives', 'ko', 'falls', 'rise', 'held', 'free']) num(q.vs[k]); }
  return h >>> 0;
}
async function split() {
  console.log('split: the same world however many views draw it, and the views');
  const t0 = Date.now(), SECS = 6; let kills = 0;
  // how: 'split', a frame drawn every eighth step; 'one', one picture (no leash, which is the one screen's own rule) whose
  // draws take no number of the world's. (A world never drawn is another: a body's lean is worked out as it is drawn.)
  const play = async (n, how, depth) => {
    const vs = depth === 'versus', P = await page({ hash: vs ? '' : '#depth-' + depth, seed: 30 + n + (vs ? 0 : depth) }), X = P.X, ED = X.ED, Y = X.party, M = P.W.__Math, out = []; let l = 9, views = 0; X.OPT.autoQuality = false;
    if (vs) {   // (from its first step to past its first knock-outs: everyone begins with a third of his life)
      Y.versus.start(['wanderer', ...CAST].slice(0, n).map(id => ({ id, bot: true }))); Y.PTY.view = how; for (let i = 0; i < 240 && ED.mode !== 'proving'; i++) { X.game.advance(STEP); P.clock(1000 * STEP); } for (const h of ED.heroes) h.hp *= .3;
    } else { for (let k = 1; k < n; k++) Y.add({ character: CAST[k - 1] }); if (how === 'one') { Y.PTY.view = 'one'; X.game.cam.frame(null); } else Y.split(true); X.bot(true); X.descend(depth); for (let i = 0; i < 4; i++) { X.game.advance(STEP); P.clock(1000 * STEP); } }
    for (let i = 1; i <= 120 * (vs ? SECS * 3 : SECS); i++) {
      X.game.advance(STEP); P.clock(1000 * STEP); if (X.UI.isOpen('death')) { X.UI.closeAll(); ED.heroes.forEach(X.reviveHero); }
      if (i % 8 === 0) { const own = M.random; if (how === 'one') M.random = () => (l = (l * 16807) % 2147483647) / 2147483647; X.game.advance(0, { draw: true }); M.random = own; views = Math.max(views, X.game.viewports.length); }
      if (i % 60 === 0) out.push(worldHash(P)); if (i % 30 === 29) await null;
    }
    return { out, views, kills: ED.heroes.reduce((a, h) => a + (h.kills || 0), 0), falls: vs ? ED.heroes.reduce((a, h) => a + h.vs.falls, 0) : 0, errs: P.errs() };
  };
  for (const [n, depth] of [[2, 1], [4, 4], [3, 5], [4, 13]]) {
    const A = await play(n, 'split', depth), C = await play(n, 'one', depth), at = A.out.findIndex((h, i) => h !== C.out[i]);
    kills += A.kills; ok(A.views === n && C.views === 0 && at < 0, `depth ${depth}, ${n} heroes, ${SECS} s: ${A.views} views or one picture, the same world from the same seed, its random numbers too${at < 0 ? '' : ' (apart after ' + at / 2 + ' s)'}`);
    const E0 = [...A.errs, ...C.errs]; ok(!E0.length, 'no errors' + (E0.length ? ': ' + E0.slice(0, 3).join(' | ') : ''));
  }
  ok(kills > 0, `they fought (${kills} kills)`);
  let falls = 0; for (const n of [2, 3, 4]) {
    const A = await play(n, 'split', 'versus'), C = await play(n, 'one', 'versus'), at = A.out.findIndex((h, i) => h !== C.out[i]); falls += A.falls;
    ok(A.views === n && C.views === 0 && at < 0 && A.out.length === SECS * 6, `versus, ${n} heroes, ${SECS * 3} s from its first step: ${A.views} views or one picture, the same world and the same count (${A.falls} falls)${at < 0 ? '' : ' (apart after ' + at / 2 + ' s)'}`);
    const E0 = [...A.errs, ...C.errs]; ok(!E0.length, 'no errors' + (E0.length ? ': ' + E0.slice(0, 3).join(' | ') : ''));
  }
  ok(falls > 0, `rivals fell and dropped in again (${falls})`);
  // the views by hand: whose, where their cameras are, who comes and goes, how a screen is shared
  const P = await page({ hash: '#depth-2', seed: 4 }), X = P.X, ED = X.ED, Y = X.party, g = X.game, V = () => Y.views();
  ok(Y.split(true) === 0 && !g.viewports.length, 'one hero: a split asked for has no views'); Y.add({ character: 'codex' }); await P.step(360);
  const mid = () => V().every((v, i) => { const h = ED.heroes[v.seat], [x, y] = Y.inView(i, h.x, h.y, 12 + (h.z || 0) * .7); return x > v.w * .2 && x < v.w * .8 && y > v.h * .2 && y < v.h * .8; });
  ok(V().map(v => v.seat).join() === '0,1' && mid() && !Y.PTY.frame.length, 'a seat taken: two views, each on its own hero, no frame');
  const still = () => { for (const m of ED.foes) m.alive = false; ED.foes.length = 0; for (const h of ED.heroes) { h.bot = null; if (h.act && h.act.end) h.act.end(true); h.act = null; } };   // (what a show's autopilot is at has his place: a chain, a cart, an execution)
  still(); const B = ED.heroes[1], R = ED.L.rooms[ED.L.rooms.length - 1]; B.x = B.PTY_x = R.cx * 16; B.y = B.PTY_y = R.cy * 16; await P.step(240); ok(mid() && Math.hypot(B.x - R.cx * 16, B.y - R.cy * 16) < 60, 'a hero far from the others stays where he went (no leash), his view with him');
  const z = [X.OPT.zoom, g.zoom]; Y.add({ character: 'dan' }); still(); await P.step(4); const z3 = g.zoom; X.OPT.zoom = 2; await P.step(2); const z2 = g.zoom; X.OPT.zoom = 1.25; await P.step(2);
  ok(z[0] === 1.25 && z[1] === 1.25 && z3 === 1 && z2 === 1.5 && V().length === 3 && mid(), `three views stand a step further out than the player's zoom (${z3} at 1.25, ${z2} at 2)`);
  const D = ED.heroes[2]; Y.remove(1); await P.step(2); ok(V().length === 2 && ED.heroes[V()[1].seat] === D && mid() && g.zoom === 1.25, 'P2 gone: two views, P3\'s hero in the second at once');
  Y.remove(1); await P.step(2); ok(!g.viewports.length && !Y.SPL.on && g.zoom === 1.25, 'the last one left has the whole screen'); Y.add({ character: 'dan' }); await P.step(2); ok(g.viewports.length === 2, 'and the next to come splits it again');
  X.goTown({ arrive: 'waystone' }); await P.step(120, () => ED.mode === 'town' ? false : undefined); await P.step(2); ok(ED.mode === 'town' && g.viewports.length === 2 && mid(), 'the town: split too, the cameras there at once');
  const lay = [[2, 1600, 900], [2, 900, 1600], [2, 1000, 1000], [3, 1600, 900], [4, 1600, 900], [3, 2560, 900], [4, 390, 1000], [4, 390, 844]].map(([n, w, h]) => Y.layout(n, w, h)).join(' ');
  ok(lay === 'columns rows columns grid grid columns rows grid', 'how a screen is shared: ' + lay);
  g.go('title'); await P.step(120, () => ED.mode === 'title' ? false : undefined); await P.step(2); ok(!g.viewports.length && Y.PTY.view === 'same' && ED.heroes.length === 1, 'the title ends it');
  const E0 = P.errs(); ok(!E0.length, 'no errors' + (E0.length ? ': ' + E0.slice(0, 3).join(' | ') : '')); console.log(`  ${((Date.now() - t0) / 1000).toFixed(0)} s`);
}

const t0 = Date.now();
if (args.includes('--pins')) { pins(); process.exit(0); }
if (opt('fair')) { console.log(`fair: ${opt('fair')} rounds a pair of characters${opt('tune') ? ' (' + opt('tune') + ')' : ''}`); await fair(+opt('fair')); process.exit(fails ? 1 : 0); }
for (const p in PARTS) if (ONLY.includes(p) || (p.startsWith('parties:') && ONLY.includes('parties'))) await PARTS[p]();
if (SHOW) { const n = {}; for (const X of PAGES) for (const [k, v] of Object.entries(X.hands.show.did)) n[k] = (n[k] || 0) + v; console.log('the shows did: ' + (Object.entries(n).map(([k, v]) => k + ' ' + v).join(', ') || 'nothing')); }
console.log(fails ? `ed-party-sim: ${fails} failed (${((Date.now() - t0) / 1000).toFixed(0)} s)` : `ed-party-sim: ok (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
process.exit(fails ? 1 : 0);
