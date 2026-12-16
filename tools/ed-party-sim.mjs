// Several heroes in one world (docs/HANDOFF-52IN1.md, Part H; src/emberdeep/DESIGN.md, Several heroes; 19-heroes.js),
// with no browser: Emberdeep's built page in a stand-in page (tools/page.mjs), Math.random seeded (mulberry32, as
// tools/filmstrip.mjs seeds it), the game stepped by hand (game.advance(1 / 120) and the page's clock). Part H-1a's:
//   1. census   (text only, a second) each literal `ED.hero` (player 1's hero) and `game.input` (player 1's input) left
//               in src/emberdeep/*.js is one CENSUS below pins by its line (a piece of it), each row saying whose they
//               are; a new one fails, named by its file, line and text, with where to file it (a helper of DESIGN.md's
//               Several heroes, or player 1's own pinned in its row, saying why), and a pin no line holds fails too
//               (converted, or its line edited). Every BUS listener of a hero's event (hurt, heroDie, heroLevel,
//               dodge, perfectDodge, potion, gold, pickup) names its hero, or LISTEN pins it. After a rebase its
//               failures are the lines to redo; --pins prints every row as the files stand
//   2. alone    depths 1 to 3 with the autopilot: one hero in ED.heroes, no foe ever given a mark (m.tgt: the party's
//               choice), PTY.actor null, UI.prompt a data property of UI, no split, one player, no helper taking its
//               party branch (PTY.stats.branches 0), one world step a frame
//   3. parties  bot parties of 2, 3 and 4 heroes (the Wanderer, Codex, Dan, the Wanderer: __ed.party.add) through depths
//               1 to 3, at every step: every foe's mark is a hero of the world, no NaN in any hero or foe, one world step
//               a frame whatever the count; each depth the kills credited to heroes add up to its kills; every hero
//               kills, picks up (gold or an item) and goes down with the party, and a seat takes monsters' blows; then
//               a blast beside each seat hurts that seat alone, and a kill counts for the hero who made it alone
//   4. twins    one character twice: two Wanderers' Blade Dance chains each their own (h.combos), two Codexes' pages,
//               two Dans' brood, two heroes each seeing their own execution target (h.exeCur), and a power two heroes
//               wear each his own (Thunderstruck's every fourth hit, Ninepins' bowled foes), and a powder keg each
//               (24-moves.js: each his own prompt, lift and throw; a blow on one lights the keg he drops, never the one
//               the other set down the same step; a seat who leaves, or is moved by another's joining, sets his down)
//   5. mechs    each mechanic in turn (DEV.mechs) at depth 2 with player 1's bot, a seat's bot taken mid-depth and 12 s
//               together: every hero updated once a world step (updateHero), no NaN, no error; back in town the seat
//               keeps nothing of it that player 1 does not (his glow, a ward, the mechanics' buffs)
// The party's own rules (the stairs for everyone, falls and raising, the camera, owned loot) are H-1b's: then 3 grows.
// Usage: node tools/ed-party-sim.mjs [--only census|alone|parties|twins|mechs] [--mechs dark,launch] [--pins]
//          [--file examples/emberdeep.html] [-v]
//   (exit code 1 on a failure)
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { open } from './page.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2), opt = n => { const i = args.indexOf('--' + n); return i >= 0 ? args[i + 1] : null; };
const FILE = resolve(root, opt('file') || 'examples/emberdeep.html'), ONLY = opt('only'), VERBOSE = args.includes('-v');
const STEP = 1 / 120;
let fails = 0;
const ok = (c, msg) => { if (c) { if (VERBOSE) console.log('  ok   ' + msg); } else { fails++; console.log('  FAIL ' + msg); } return c; };

/* ---------- 1. the census ----------
   Each file's literal ED.hero and game.input (comments included: a line that names them is read as one that uses them).
   Every use was turned into a helper (DESIGN.md, Several heroes): T AI.target(m) / AI.mark(m), E a loop over ED.heroes /
   standing() / lootHeroes() / eventHeroes(), I isHero / heroOf / the event's h, N nearestHero / nearHero /
   ambientHero, U UI_hero / UI_in / UI_openFor, V viewHeroes / HUD_heroes; but for the ones a file's row pins, each
   by a piece of its line (a pin: the literal with a few words either side, found in the line over the literal):
   R, player 1's own; the helpers' own definitions; K, a label function's default (player 1's keys unless a hero's are
   passed). A row with `all` is a file that is player 1's whole (the developer's panel, Settings, the gallery, a
   scene, a round): its count is pinned, every line named when it moves. A file not listed keeps none.
   A literal no pin covers is a new use, named by its line; a pin that covers none is a use converted or a line edited
   (drop the pin, or pin the line anew: --pins prints every row as the files stand). After a rebase its failures are
   the lines to redo. */
const CENSUS = {
  '10-combat.js': { why: 'R: the developer\'s god mode spares player 1 (dealDamage)', hero: ['if (DEV.god && tgt === ED.hero) return 0;'] },
  '19-heroes.js': { why: 'the helpers: seat 0 is player 1\'s (heroKeys, playerKeys alone), a bot\'s seat sits beside him (PTY_botSeat, PTY_seat)', hero: ['const lead = ED.hero; if (!lead ||', 'if (!ED.hero || !h ||', 'PTY_place(ED.hero); BUS.emit(\'partyJoin\','], input: ['? h.input || null : game.input; }', '> 1 ? game.players : [game.input]; }'] },
  '24-moves.js': { why: 'R: MOV.stage and the edge it finds stand player 1\'s hero (filmstrips, clips). What a hero does here takes him as h: MOV_heroStep and MOV_heroDraw, called for each hero, his prompt heroPrompt(h, ...), his input heroInput(h) or heroKeys(h)', hero: ['const h = ED.hero, L0 = ED.L; if (!h ||', 'T = m.T || 16, h = ED.hero, r = (h && h.r) || 4.5;'] },
  '25-skills-core.js': { why: 'R: the developer\'s free skills and no cooldowns are player 1\'s (skillCost, skillCd)', hero: ['DEV.resources && h === ED.hero ? 0 :', 'DEV.cooldowns && h === ED.hero ? 0 : (S.cd || 0) * (1'] },
  '28-progression.js': { why: 'R: a respec naming no hero is player 1\'s (PRG_respec); a pinch on the tree is his touch screen\'s', hero: ['h = h || ED.hero; if (!h) return null;'], input: ['if (game.input.pinching ||'] },
  '30-monsters-core.js': { why: 'R: a kill no hero made counts as player 1\'s (foeDie\'s kills, a fall into a pit)', hero: ['&& hit.src) || ED.hero; if (kh) kh.kills =', '=== \'hero\' ? m.hitBy : ED.hero, amount: m.hp, el:'] },
  '36-bosses.js': { why: 'R: a vent no hero primed is credited to player 1 (BOS_vent, BOS_ventStep, BOS_erupt, BOS_ventBurn)', hero: ['= 0; this.src = src || ED.hero;', '=== \'hero\' ? hit.src : ED.hero); },', 'v.cool <= 0) v.prime(ED.hero);', '!== false ? v.src : ED.hero, amt =', 'const src = v.src || ED.hero, amt = heroHitAmount(3)'] },
  '40-loot-core.js': { why: 'K: labelShown\'s labels key is player 1\'s by default (the screen\'s labels; a hero\'s own: labelShown(d, heroKeys(h)))', input: ['labelShown = (d, I = game.input) => d.kind !== \'item\''] },
  '41-loot.js': { why: 'R: a label\'s click picks up into player 1\'s bag (LOT_pickup\'s default), the ground\'s labels and their tooltip follow his mouse; the advanced readout is his keyboard\'s (Alt, Shift), the stick his touch screen\'s', hero: ['LOT_pickup(d, h = ED.hero) {   // (h: who takes', '(UI.stack.length || !ED.hero || UI_bare()) return;', 'near = Math.hypot(ED.hero.x - d.x, ED.hero.y -', '- d.x, ED.hero.y - d.y) <= LOT_PICK_R;'], input: ['=> LOT_KEYS.alt || !!(game.input.held &&', '!!(game.input.held && (game.input.held.has(\'ShiftLeft\')', '|| game.input.held.has(\'ShiftRight\'))', '{ alt: game.input.codeLabel(\'AltLeft\')', '&& d.item && !(fing && game.input.stickOn)) r.overlay(g'] },
  '42-inventory.js': { why: 'R: window.__edLoot\'s test handles are player 1\'s; a flick on a loot panel is his touch screen\'s', hero: ['stash: () => LOT_stash(ED.hero), toStash: (it, t, i)', 't, i) => LOT_toStash(ED.hero, it, t, i), fromStash:', 'i, j) => LOT_fromStash(ED.hero, t, i, j), salvage: it', 'it => LOT_salvage(ED.hero, it), yield: LOT_yield,', 'id) => LOT_imprint(ED.hero, it, id),', 'wear(id) { const h = ED.hero, d = Math.max(1,'], input: ['{ const inp = game.input, sw = inp.swipe(); if'] },
  '45-mechanics-core.js': { why: 'R: a keg no hero lit is credited to player 1; mechanics\' damage is scaled by his weapon (heroHitAmount)', hero: ['=== \'hero\' ? hit.src : ED.hero; sfx(\'charge\', { vol:', '{ const h = ED.hero; return h ? heroHit(h,'] },
  '46-mechanics-a.js': { why: 'R: a mechanic\'s blow with no hero behind it is credited to player 1 (MKA_hit\'s default, a fall into the dark, a rime crystal no hero broke, the pylon\'s chain)', hero: ['Object.assign({ src: ED.hero, amount, el, kb: 0,', 'f = m.falling, h = ED.hero, [ex, ey] =', 'h = heroOf(by) || ED.hero, x = c.x, y = c.y;', 'team: \'hero\', src: ED.hero, from: { x: p.x, y:'] },
  '47-mechanics-b.js': { why: 'R: mechanics\' damage is scaled by player 1\'s weapon (MKB_hit); a thrown monster\'s crash and the steam are credited to him', hero: ['el = \'phys\') => ED.hero ? heroHit(ED.hero,', '=> ED.hero ? heroHit(ED.hero, scale, { el, tags:', 'const h = ED.hero;', 'S = L0.MKB_fl, h = ED.hero, map = L0.map, t ='] },
  '56-town.js': { why: 'R: a townsperson\'s talk is player 1\'s (S.extra); a chicken struck by nothing runs from him', hero: ['= S.extra ? S.extra(n, ED.hero) : null;', '{ this.flee(hit.src || ED.hero, 1.4); this.vz = 70;'] },
  '57-quarter.js': { why: 'R: the Lantern Quarter\'s door and the annex\'s arch take player 1 out, as the stairs do, until H-1b (D186), and sound for him; an exhibit\'s visit saves his game', hero: ['const L0 = ED.L, h = ED.hero, K = TOWN.kit, B =', 'const h = ED.hero; if (!h || !h.alive ||', 'if (ED.hero && !ED.demo)', 'const h = ED.hero; if (!h || !h.alive ||', '{ const h = ED.hero, K = TOWN.kit; if (!L0'] },
  '60-ui-core.js': { why: 'U, V: UI_hero (the owner of the open panel, else player 1), UI_in, HUD_heroes (player 1\'s HUD until H-1b\'s plates); R: the pointer and touch (pointerdown, the lift, updateUI\'s clicks), the death panel and where a retry goes, the waystone\'s depths', hero: ['{ return UI.who || ED.hero; }', '{ HUD_ONE[0] = ED.hero; return HUD_ONE; }', 'const h = ED.hero; UI.closeAll(); for', 'const h = ED.hero, K = RUN.killer || {', 'const n = ED.hero ?', '? waystoneDepths(ED.hero).length : 1; WAY.top =', '4 : 0) + Math.min(10, ED.hero ?', '? waystoneDepths(ED.hero).length : 4) *', 'const hero = ED.hero, list =', 'list = waystoneDepths(ED.hero);', 'n = waystoneDepths(ED.hero).length; UI.focus ='], input: ['heroKeys(UI_hero()) || game.input; }', '!== \'mouse\' && game.input.stickOn && e.pointerId', '&& e.pointerId === game.input.stickId;   // (the', 'e.pointerId !== M.id) game.input.release(\'Act:click\');', '{ M.lift = true; game.input.release(\'Act:click\'); }', 'const inp = game.input, K = UI_in(), m =', 'const inp = game.input, K = RUN.killer, m = K'] },
  '61-controls.js': { why: 'K: ctlDevice and keyLabel name player 1\'s keys by default (pass heroKeys(h) for a hero\'s own); R: the touch bar (his skills), applyControls, the Controls page and its capture, the touch buttons and stick', hero: ['const id = ED.hero && ED.hero.slots[i],', 'const id = ED.hero && ED.hero.slots[i],', 'h = ED.hero,'], input: ['const ctlDevice = (I = game.input) => {', '= false, dev, I = game.input) {', 'codeLabel = (code) => game.input.codeLabel(code);', 'game.input.use(map);', 'game.input.deadzone =', 'game.input.invertAimY =', 'game.input.stickSide =', 'game.input.stickRadius =', 'game.input.swipeOn(el, (dir) => {', 'game.input.clear();', 'game.input.clear();', '= { a, kind, prev: game.input.padPrev.slice() };', '= () => E.lang.list([game.input.codeLabel("Escape"),', 'const inp = game.input,', 'const I = game.input;', 'game.input.touchFilter = (e) => {', '(game.input.stickId === e.pointerId', '=== e.pointerId && game.input.stickOn)', 'game.input.press("Act:click");', 'game.input.release("Act:" +', 'game.input.touchEnabled = show &&', 'game.input.bindButtons(root);', 'game.input.release("Act:" + a);'] },
  '62-developer.js': { why: 'R: the developer\'s panel is player 1\'s', all: { hero: 38, input: 0 } },
  '63-character-menu.js': { why: 'R: choosing a character (the title\'s) is player 1\'s', all: { hero: 1, input: 1 } },
  '64-menu.js': { why: 'R: Settings is player 1\'s', all: { hero: 2, input: 2 } },
  '90-scenes.js': { why: 'R: saveGame (a seat\'s save is H-2\'s), the camera follows player 1 (worldStep\'s h), the title and its menu, the town\'s chat click, hold and portal home, the talk, each enter places him (the seats round him: PTY_place), a depth\'s stairs, boss waking, portal and death panel (H-1b), the Proving Grounds\' depth, the pinch and the camera keys', hero: ['saveGame() { const h = ED.hero; if (!h || ED.demo ||', 'const h = ED.hero, L0 = ED.L, H =', 'left })), () => { ED.hero = loadHeroOrNew();', '() => { if (!ED.hero) ED.hero =', '() => { if (!ED.hero) ED.hero = loadHeroOrNew();', '() => { if (!ED.hero) ED.hero =', '() => { if (!ED.hero) ED.hero = loadHeroOrNew();', 'ED.hero = newHero();', 'ED.hero = newHero(); ED.hero.visits = {};', '{}; saveGame(); } else ED.hero = loadHeroOrNew();', 'const h = ED.hero || loadHeroOrNew();', 'const h = ED.hero;', 'const L0 = ED.L, h = ED.hero, inp = game.input;', '? S.lines(n, ED.hero) : [\'...\'];', 'const h = ED.hero;', 'const L0 = ED.L, h = ED.hero;   // (player 1\'s: the', '= Math.max(1, Math.min(ED.hero.maxDepth, 20));', 'const h = ED.hero;', 'const h = ED.hero;   // (player 1\'s: the'], input: ['const inp = game.input;', 'if (talk.open && game.input.pressed(\'pause\') &&', 'h = ED.hero, inp = game.input;', 'const inp = game.input;', 'game.input.pinches = true;   //', 'const inp = game.input, z = inp.zoom();'] },
  '91-attract.js': { why: 'R: a scene borrows player 1\'s hero and plays him alone (no party in a staged scene)', all: { hero: 8, input: 3 } },
  '92-gallery.js': { why: 'R: the gallery is player 1\'s', all: { hero: 13, input: 1 } },
  '93-autopilot.js': { why: 'R: a balance run (botRun, BOT_RUN) plays player 1\'s hero', hero: ['if (!ED.hero) ED.hero = newHero();', 'if (!ED.hero) ED.hero = newHero();', 'botOn(ED.hero, true);', 'e => { const h = ED.hero; if (BOT_RUN.on && h) {', 'const h = ED.hero; if (!BOT_RUN.on || !h', 'reviveHero(ED.hero); descend(ED.depth ||'] },
  '94-tips.js': { why: 'R: tips are player 1\'s (his save; a seat\'s blow teaches him nothing)', hero: ['const h = ED.hero; if (!h || ED.demo ||', 'e => { const h = ED.hero; if (heroSeat(e.tgt))'] },
  '96-hero-clips.js': { why: 'R: the gallery\'s clip rows (player 1\'s hero)', hero: ['=== 3 && !HCL_fit(ED.hero) ? ids.filter(i =>', 'const h = ED.hero;'] },
  '97-rumble.js': { why: 'R: the DualSense\'s light bar and triggers are player 1\'s pad', hero: ['e.tgt; if (h && h === ED.hero && e.dmg > h.maxHp *', 'const h = ED.hero, md = ED.mode, play ='], input: ['|| !h || h.dead, map = game.input.map, S5 = h &&'] },
  '98-hub.js': { why: 'R: a 52in1 round is one hero a copy (no party in a session)', all: { hero: 16, input: 2 } },
  '99-start.js': { why: 'R: a deep link\'s hero, the debug snapshot and teleport, __ed.bot are player 1\'s', hero: ['=== \'proving\' || gm) { ED.hero = loadHeroOrNew(); }', 'const h = ED.hero, L0 = ED.L;', 'y) { const h = ED.hero; if (!h) return; h.x =', 'talk, bot: on => botOn(ED.hero, on !== false), botRun,'] }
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
const HERO_EVENTS = ['hurt', 'heroDie', 'heroLevel', 'dodge', 'perfectDodge', 'potion', 'gold', 'pickup'];
const NAMES_HERO = /\b(e|ev)\.(h|tgt)\b|\(\s*\{[^}]*\bh\b[^}]*\}\s*\)\s*=>|\b(heroOf|heroSeat|heroKeys|isHero|eventHeroes)\(/;
const LISTEN = {
  '47-mechanics-b.js': [['heroDie', 'MKB_rushEnd(L0)', 'a blood rush is the level\'s: any hero\'s fall ends it for all (D186)']],
  '60-ui-core.js': [['pickup', 'NT.named.push', 'the screen\'s notices name what any hero picked up (his pick-up\'s notice is everyone\'s)']],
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
  const p = open(FILE, { hash: o.hash || '', search: o.search || '', before: w => vm.runInContext(`{ let s = ${seed} >>> 0; Math.random = () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }`, w) });
  const W = p.window, X = W.__ed;
  if (!X) throw new Error('no window.__ed: ' + p.errors.slice(0, 3).join(' | '));
  for (let i = 0; i < 200 && !(X.game.sceneName && X.ED.mode); i++) { p.tick(); await null; }
  await settle();
  const P = Object.assign(p, { W, X, game: X.game, n: 0, steps: 0 });
  X.BUS.on('step', () => { P.steps++; }, 'global');
  /** k game steps; each(i) after every one (false stops); a frame is drawn every 8th (the draw runs for every hero) */
  P.step = async (k = 1, each) => {
    for (let i = 0; i < k; i++) {
      X.game.advance(STEP, ++P.n % 8 === 0 ? { draw: true } : undefined); p.clock(1000 * STEP);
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
  ok(X.game.viewports.length === 0 && X.game.players.length === 1, 'no split, one player');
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
  let badMark = 0, nan = 0, multi = 0, adv = 0, steps0 = P.steps;
  for (let d = 1; d <= 3; d++) {
    if (ED.depth !== d) { X.descend(d); await P.step(2); }
    const kills0 = H.map(h => h.kills || 0), seen = { credited: 0, kills: 0 };
    let s0 = P.steps, left = false;
    await P.step(120 * 240, () => {
      adv++; if (P.steps - s0 > 1) multi++; s0 = P.steps;
      for (const m of ED.foes) { const t = Y.mark(m); if (!ED.heroes.includes(t) || (m.tgt && !ED.heroes.includes(m.tgt))) badMark++; if (!finite(m)) nan++; }
      for (const h of ED.heroes) if (!finite(h)) nan++;
      if (X.UI.isOpen('death')) { X.UI.closeAll(); X.reviveHero(ED.hero); }   // (a wipe's panel is H-1b's: player 1 gets up)
      if (ED.mode === 'level' && ED.depth !== d) { left = true; return false; }
      seen.credited = H.reduce((a, h, k) => a + (h.kills || 0) - kills0[k], 0); seen.kills = ED.stats.kills;   // (read together, while the depth runs)
    });
    ok(left, `depth ${d}: the party went down (${left ? 'now ' + ED.depth : 'still at ' + d + ' after 240 s'})`);
    ok(seen.credited === seen.kills, `depth ${d}: the kills credited to heroes add up to its kills (${seen.credited} of ${seen.kills})`);
    for (const h of H) down.set(h, (down.get(h) || 0) + (ED.heroes.includes(h) ? 1 : 0));
  }
  ok(badMark === 0, `every foe's mark a hero of the world, at every step (${badMark} misses)`);
  ok(nan === 0, `no NaN in any hero or foe (${nan})`);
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
  const counts = H.map(h => `${h.character} L${h.level} ${h.kills || 0} kills ${hurt.get(h) || 0} blows taken`).join(', ');
  const E0 = P.errs(); ok(!E0.length, 'no errors' + (E0.length ? ': ' + E0.slice(0, 3).join(' | ') : ''));
  console.log(`  party of ${n}: ${counts}; ${((Date.now() - t0) / 1000).toFixed(0)} s`);
}

/* ---------- 4. one character twice ---------- */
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
  const K1 = ED.hero, K2 = Y.add({ character: 'wanderer' }); K1.bot = K2.bot = null;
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
    const blow = (h, k) => { for (let t = 0; t < 8 && (k ? !(k.fuse >= 0) : !t); t++) { h.inv = 0; h.hp = h.maxHp; h.act && h.act.name === 'down' && (h.act = null); X.dealDamage(h, { amount: h.maxHp * .5, var: 0, crit: false, el: 'phys', kb: 120, src: { x: h.x - 10, y: h.y, team: 'foe' } }); } };   // (his evasion may sidestep one)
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
    // a seat who leaves with one in his hands, or is moved as another joins, sets it down
    still(); by(K2, k4); await P.step(2); lift(K2); await P.step(60); const held = k4.heldBy === K2, K3 = Y.add({ character: 'codex' }); K3.bot = null;
    ok(held && !k4.heldBy && !k4.hidden && k4.solid && !k4.dead, 'another seat taken, the keg in this one\'s hands is set down');
    still(); by(K2, k4); await P.step(2); lift(K2); await P.step(60); const held2 = k4.heldBy === K2; Y.remove(1);
    ok(held2 && !k4.heldBy && !k4.hidden && k4.solid && !k4.dead && !ED.heroes.includes(K2), 'a seat who leaves sets his keg down');
  }
  const E0 = P.errs(); ok(!E0.length, 'no errors' + (E0.length ? ': ' + E0.slice(0, 3).join(' | ') : ''));
}

/* ---------- 5. each mechanic with a seat taken mid-depth ---------- */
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
  const ids = Object.keys(X.REG.mechanics).filter(id => !opt('mechs') || opt('mechs').split(',').includes(id));
  let nan = 0;
  for (const id of ids) {
    X.DEV.mechs = [id]; X.descend(2); await P.step(2);
    const t1 = Date.now(), run = k => P.step(k, () => {
      for (const h of ED.heroes) if (!Number.isFinite(h.x) || !Number.isFinite(h.y) || !Number.isFinite(h.hp)) nan++;
      if (X.UI.isOpen('death')) { X.UI.closeAll(); X.reviveHero(A); }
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

const t0 = Date.now();
if (args.includes('--pins')) { pins(); process.exit(0); }
if (!ONLY || ONLY === 'census') census();
if (!ONLY || ONLY === 'alone') await alone();
if (!ONLY || ONLY === 'parties') for (const n of [2, 3, 4]) await party(n);
if (!ONLY || ONLY === 'twins') await twins();
if (!ONLY || ONLY === 'mechs') await mechs();
console.log(fails ? `ed-party-sim: ${fails} failed (${((Date.now() - t0) / 1000).toFixed(0)} s)` : `ed-party-sim: ok (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
process.exit(fails ? 1 : 0);
