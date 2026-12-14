# EMBERDEEP: design and module contract

Emberdeep is my-3D2dge's signature game: a fast hack-and-slash (Diablo IV / Path of Exile II feel) that goes down forever. It showcases the engine: procedural 2D "puppet" animation (Humanoid and Blob rigs, E.MOVES, poses, cloth capes, flowing hair), pixel-art rendering in every classic view, lighting, particles and chip sound.

**The brief (from the owner):**
- The hero is the stress test's swordsman: teal tunic, red cape, dark hair, sword. His animation is the centerpiece. Show off every animation the engine can do, and invent new ones.
- Combat is fluid and fast. There's a deep skill system (actives with ranks and runes, plus a large passive tree), XP, levels, gold and loot like PoE II / D4. Gear visibly changes the hero.
- **Every depth introduces exactly one new element (mechanic), and the level is named after it.** A player can ignore it and still get through by hack-and-slash. Speedrunners and power-levelers can exploit it hard.
- Past the planned depths everything composes: mechanics combine, themes recolor, monsters, bosses and loot are built from parts. The game never runs out.
- **Emberhold**, the town, is fleshed out, with a few core characters who are animated well. There is no story, just one depth after another.
- It's challenging. Difficulty sliders (hero damage, life, speed, and the same for monsters) live in Settings for playtesting.
- A few really high-quality monsters, abilities and elements are the showcase. The procedural, modular systems are "a language of their own".

## Files and load order

`src/emberdeep/*.js` are joined in name order into ONE script inside one IIFE (`00-core.js` opens it, `99-start.js` closes it). Every file shares one scope.

- Top-level `const` / `function` names are visible to every later file.
- They must not collide. Prefix private helpers with your module's short name (e.g. `mechGale_`), or wrap private state in a block `{ ... }` or an IIFE.
- Code that runs at load time may only use things from files that sort before yours. Code inside functions may use anything.

The **core** files, which you must NOT edit, are:

```
00-core.js          setup, input, ED state, DIFF/OPT, REG registries, def(), BUS events, RNG, helpers, words (TX TXS CAPS TXCAPS NUM fmt pct: Words), SCALE curves
01-tune.js          TUNE: the rule numbers Settings' tuning pages change (knob(...) defaults = the shipped game); see TUNING.md
05-elements.js      elements (phys fire frost storm void venom), statuses, dot(), applyStatus(), statusSpeed(), statusTint()
10-combat.js        units, dealDamage(), killUnit(), knock(), GRID, eachEnemy(), hitCircle(), hitCone(), elBurst(), FX verbs
15-stats.js         STATS, statText(), statSource(), computeStats(), skillRank(), heroHit()
18-characters.js    playable characters: def('characters'), the body contract, checkRig(), charRig(), the Wanderer
20-hero.js          the hero: actions, xp, dodge, potions, drawing, collideUnit(), settleCape()
25-skills-core.js   skill runtime (useSlot, skillCtx, swingAction), ICON, drawSkillIcon, Blade Dance, Ember Bolt
30-monsters-core.js monsters: spawnMonster(), AI helpers + melee/pouncer/orb AIs, affixes, packs, drawFoe(), 5 archetypes
35-bosses-core.js   bosses: spawnBoss(), the 'boss' AI, patterns slam/charge/nova/summon/cleave, composeBoss()
40-loot-core.js     items: RARITY, SLOTS, bases, affixes, makeItem(), equip(), drops, labels, drawItemIcon(), 3 powers
45-mechanics-core.js things (addThing), blast(), heroHitAmount(), the Powder Kegs mechanic (the reference)
50-levels-core.js   PLAN (the planned depths), recipe(), levelName(), the 'halls' layout, the 'crypt' theme, buildLevel()
55-town-core.js     heldItem(), NPC framework (makeNPC/updateNPC/drawNPC/say), TOWN.build hook + fallback, the Waykeeper
60-ui-core.js       UI kit (UI.def/open/close, hot(), button, slider, tipBox, panelBox, menuKeys), HUD, minimap, the pause,
                    death and waystone panels (Settings, the HTML window for everything, is 64-menu.js)
70-audio.js         extra sfx (zap freeze portal clang thud crack bloop roar chime slash2), songs: town deep deep2 title
90-scenes.js        scenes: title, town, level, proving; worldStep/worldDraw; save/load; portals; camera keys
99-start.js         starts the game; window.__ed debug handle
```

If you need a core change, don't edit the file. Work around it through the registries, hooks and BUS events below. If you truly cannot, describe the smallest core change in your final report.

## Tuning numbers

A rule number that a designer may want to change (a speed, a chance, a growth rate, a timing) belongs in `01-tune.js` as a `knob(...)`, read as `TUNE.<id>` where the rule lives. Each knob's default is the shipped value. Settings' tuning pages (`64-menu.js`, `62-developer.js`) list, explain, save and reset every knob. Its inspectors also change any number in a registered spec (monsters, bosses, item bases and affixes, skills). See `TUNING.md`.

## Words

Every word a player reads is a line of the page's `game-lines` block, so 52in1 can translate Emberdeep without touching its code (AI Hub Languages v1; the engine's side is section 6b of `engine/my-3d2dge.js` and `docs/LANGUAGES.md`; the plan is Part B of `docs/HANDOFF-52IN1.md`). `94-tips.js` is the worked example. Converting a core file's words is allowed: the core is closed to new content, not to its words.

- **Where lines live.** A part's lines are in `src/emberdeep/<part>.lines.json` beside it (`94-tips.lines.json`): `{ "lines", "notes", "max", "names", "brief" }`. The build puts every part's file in the page's block by itself, and so do `tools/ed-build.mjs` and `new-character.mjs --test` in their test pages; the play file's head carries only the parts its `<!-- @play-lines -->` names (the quarter's). Edit only your own parts' lines files. A line lives in one file: what another part owns (a skill's name, a monster's), read from its data (`S.name`), not by its id.
- **Ids** say where a line shows: lower case letters, digits and `_`, in parts joined by dots (`^[a-z0-9_]+(\.[a-z0-9_]+)*$`). Write them out whole in the code wherever you can (`TX('tip.roll.dodge')`), so the check sees them; an id built as it runs (`'skill.' + id + '.name'`) is checked as a pattern only. A key in camelCase takes its snake form in an id (STATS' `lifePct` is `stat.life_pct.name`).
  - A registered thing's words: `<kind>.<id>.<field>`, in the lines file of the part that `def()`s it. Registry ids are unique, so two parts never make the same line: `skill.cleave.name`, `skill.cleave.desc`, `skill.blade.rune.rend.name`; `passive.<id>.name`; `monster.husk.name`; `affix.hasted.name` (an elite's); `boss.cinderking.name`, `pattern.slam.name`; `item.base.longsword.name`, `item.affix.<id>.name_1` (its tiers' names), `item.power.thunderstruck.name`, `item.unique.<id>.name`; `mech.gale.title` (a planned depth's name is its mechanic's title), `mech.gale.adj`; `theme.forge.noun_1`, `layout.islands.name`; `character.codex.name`; `town.harrow.title`, `town.harrow.line_1` (its talk), `town.harrow.hi_1`, `town.harrow.bye_1`; `element.fire.name`, `status.burn.name`, `stat.life.name`, `song.town.name`.
  - Everything else takes the area of the part that shows it, and no other part uses that area: `00-core` core; `05-elements` element, status; `10-combat` combat; `15-stats` stat, stats; `18-characters` character, characters; `20-hero` hero; `21-codex` codex; `22-char-dan` dan; `23-executions` execution; `25-skills-core` slot; `26-skills-melee` melee; `28-progression` tree (passives, P), skills (the skills panel, K); `29-codex-skills` codex_skills; `30-monsters-core` monsters; `31-monsters` bestiary; `32-wardens` warden; `33-beasts` beast; `35-bosses-core` bosses; `36-bosses` arena; `40-loot-core` item (rarity, slot, grade, deep, name), loot; `41-loot` pickup; `42-inventory` bag, smith, vendor, mystic, stash; `45-mechanics-core` mechanics; `50-levels-core` depth; `53-scenes` room; `55-town-core` npc; `56-town` town; `57-quarter` quarter; `60-ui-core` hud, ui, pause, death, waystone, card; `61-controls` controls, action (the engine reads `action.<action>` itself for its controls screen and touch buttons); `63-character-menu` chooser; `64-menu` menu; `90-scenes` title, scene; `92-gallery` gallery; `93-autopilot` autopilot; `95-perf` perf; `96-hero-clips` clips; `97-rumble` rumble; `99-start` start.
  - A tip, wherever it is: `tip.<its id>.<what it says>` (its own id is a save key: `'lot:bag'` is `tip.lot_bag.*`).
  - A list's items: `<field>_<n>`, from 1 (`town.pip.line_3`, as the quarter's `quarter.wren.hi_1`). A sentence for one device ends `.mouse`, `.pad` or `.touch` (`tip.points.touch`).
  - **Stable**: an id once merged keeps its meaning. New words that mean something else take a new id; a line no longer shown goes.
- **Showing a line**: `TX(id, values)` (00-core.js) is `E.t(id, values)` with its `{key:action}` tags left for `keyText` (61-controls.js) to fill as it is drawn, for the device in use then. No English fallback in the code: the English is written once, in the lines file; a missing id shows as the id, and `ed-words --ids` fails. (The quarter's `QW(id, values, english)` predates this and keeps its fallbacks; the check holds each to its line.) `E.t` directly only for an `engine.*` or `labs.*` line.
  - A registered spec takes its words where it is `def()`ed: `def('skills', 'cleave', { name: TX('skill.cleave.name'), desc: TX('skill.cleave.desc'), ... })`. The language is fixed for the page's life (choosing another restarts the page), so everything that reads `S.name` keeps working. Keep the spec's shape: a field that is text stays text, a function (a skill's `desc(rank, rune)`) returns the line with its numbers as values: `desc: rank => TX('skill.cleave.desc', { dmg: pct(150 + 20 * rank) })`. Whole sentences shown one after another may be lines joined by a space. A helper that defines many (`W`, `AR` in 40-loot-core.js) may build the id: `name: TX('item.base.' + id + '.name')`.
  - Text built once and kept (a prompt in `L0.uses`, a label, a notice) is built the same way. Never put it in a save.
- **Whole sentences with `{blanks}`**, never glued: `'Depth ' + d + ', is it? Then you need better than tin.'` becomes `"town.harrow.depth": "Depth {depth}, is it? Then you need better than tin."`, shown by `TX('town.harrow.depth', { depth: NUM(d) })`. Name a blank for what it holds. A notice of several sentences is several lines: `TXS(['scene.cleared', { depth: NUM(d), time }], 'scene.cleared.best')` joins them as the notice feed's segments (`  •  `). A prompt is `'{key:interact} ' + TX('town.use.trade')`: the key, then a line saying what it does (`promptText` draws `[E] Trade`), with `verb:` a line of one short word for the touch Use button.
- **Plural forms** on `{count}`, given as a number: `"bag.left": { "one": "{count} slot left", "other": "{count} slots left" }` and `TX('bag.left', { count: n })`; `one` and `other` always, even where one never shows (52in1's checker refuses an English line without both); add `"zero"` for none where it reads better. A line that only shows a number (`"hud.depth": "Depth {depth}"`) is plain. Two counted things, two lines. Ordinals: a line for each (`quarter.wren.nth_1`), or the plain number.
- **Controls** are `{key:action}` in the line (an action of `INPUT`, 00-core.js), never a key's name ("Press Space", "(E)"): `"tip.roll.dodge": "Dodge ({key:dodge}) to roll through attacks"`. In brackets, `({key:x})` (or full-width, `（{key:x}）`, as Chinese and Japanese write them) leaves with its brackets where the device has nothing for it. A sentence for one device is a line of its own ending `.mouse`, `.pad` or `.touch`; `TXS` puts the device's mark before it (`{touch}`), so the notice shows it on that device only: `TXS('tip.filter.hidden', 'tip.filter.hold', 'tip.filter.touch')`. Notices, prompts and tooltips fill the tags as they draw; text with a tag that you draw yourself (`E.font.text`) goes through `keyText(s)` first.
- **Numbers** in the player's language: an amount through `fmt(n)` (12.3K; 12,3K in German), a percentage through `pct(v)` (12%, 12 %, %12), a number that names a depth, a level or a rank through `NUM(n)` (never grouped: Depth 1200), a `{count}` as a number (E.t formats it). No `toFixed` or `+ '%'` in what a player reads. Lists: `E.lang.list(names)` ("Pip, Vex and Lynx"; `{ type: 'unit', style: 'short' }` for "Molten, Howling"); sorting names: `E.lang.compare`.
- **Capitals**: write a line as it reads in a sentence, and let the code set it in capitals where the screen shows capitals: `CAPS(TX(id))`, never `.toUpperCase()` on words (Turkish i is İ; CAPS leaves the `{tags}` as they are). `CAPS(TXS('tip.roll.dodge', 'tip.roll.time'))` shows `DODGE ({key:dodge}) TO ROLL THROUGH ATTACKS  •  ROLL JUST AS A BLOW LANDS AND TIME SLOWS`, as before. A value that keeps its own letters in a line set in capitals (an item's name, a key's label, fmt's units: 4.1Qa) is filled after the capitals: `TXCAPS('hud.gold', null, { gold: fmt(n) })` (00-core.js).
- **Names built from parts** (an item's name, a composed depth, the deep's made-up affix and grade words) are whole patterns, each part a line with a note saying what it joins: `"item.name.affixed": "{prefix} {base} {suffix}"`, `"item.name.graded": "{grade} {base}"`, `"depth.name.composed": "The {adjectives} {noun}"` (`{adjectives}`: `E.lang.list` of `mech.<id>.adj` lines, `{ type: 'unit', style: 'short' }`). Never cut words out of a line (its last word, its first letters): a lair's name is a line of its own. An item keeps its parts' ids and its rolls, never its name; its name is made when it is shown (an old save's English name is rebuilt from its parts).
- **Notes** for a line that needs context: where it shows, who speaks and to whom, what each blank holds, and for a line of one or two words what it is (a button, a stat, an order, a thing). The townsfolk's voices and the hero are in the brief (00-core.lines.json); a talk line's note names its speaker. **max** for a line with little room (a HUD label, a button, a touch button, a sign): its width in letters (a Chinese, Japanese or Korean character counts two), no narrower than the English; the test language en-XA pads the line to it.
- **Room**: lay text out with `E.font.width`, `E.font.wrap` and `E.font.lineHeight()`, never by counting characters (`label.length > 34`, `.slice(0, 33) + '…'`) or fixed pixels a row; a box grows with its text. Talk goes through `E.Dialog` (90-scenes.js `talk`), which types whole letters at the original line's pace. HTML (Settings, 64-menu.js) takes a line by `textContent`, never `innerHTML`, with `el.dir = E.lang.dir`.
- **Names and the brief**: `names` lists proper names as written (Harrow, Emberhold, Codex); a part adds the names it brings to its own file's `names`. The brief is 00-core.lines.json's; a part adds a short paragraph in its own file's `brief` only where its lines need more than notes (how item names are built). A name on the list is a line too wherever it is read (HARROW over his head, EMBERHOLD on the HUD: in another alphabet it is spelled by sound, as in the talk); only the game's title drawn as its logo (EMBERDEEP) and a name painted into the scenery (the road sign) stay in the code, marked.
- **What stays out**: `01-tune.js` and `62-developer.js` whole (the developer's tuning and tools pages: English, no lines files), but for what a player's own switches show from there (the Graphics page's overlays: their words are 64-menu's lines) and the Tuning pages' names in Settings' list (`menu.tuning.*`); developer text a player can reach is a line under `dev.` (the Gallery's Objects reel, a catalogue of the engine's asset store: `dev.gallery.object`), which translation skips (AI Hub Languages, Developer text); debug and console text, `E.warn`, `game.fail`, thrown errors, a report for a character's maker (`checkRig`'s problems); ids, save keys, tip ids, event, sound, action and clip names, CSS and colours; the units of big numbers (K, M, B). A literal the tool reads as words but isn't: a comment holding `not words` passes over its line (`// (not words: a clip's name)`), or `/* not words */` right after one literal passes over it alone.
- **Saves** keep ids and numbers, never a sentence. **Code never reads shown words** to learn something (a regex for `LEVEL 5` in a notice, a tooltip's `Name:` head): it passes the data along with the text.
- **The tool**: `node tools/ed-words.mjs --files <yours>` lists the English left in those parts (each literal's line, what it feeds, its text), `--total` counts them a file, `--strict` fails while any remain; `node tools/ed-words.mjs --ids` checks that the lines files and the code agree (every id a line, every line used, ids well formed, plural forms, `{key:action}` an action, a `max` no narrower than its English); while others convert their parts at the same time, the problems that name your files are yours. A part is done when `--strict --files` and `--ids` pass, `node tools/ed-syntax.mjs --all` passes, its English shows exactly as before, and after a build `node tools/lines.mjs examples/emberdeep.html --check` passes and `?lang=en-XA` shows its words in brackets.

## The language (registries)

Register every part with `def(kind, id, spec)`. The kinds, with each spec documented at the top of the file that uses it:

| kind | spec lives in | ids that are CONTRACTUAL (others are free) |
|---|---|---|
| `skills` | 25-skills-core.js | core: `blade`, `ember` |
| `archetypes` | 30-monsters-core.js | core: `husk skeleton knight slime wisp` |
| `ai` | 30-monsters-core.js | core: `melee pouncer orb boss` |
| `affixes` (elite monster affixes) | 30-monsters-core.js | core: `hasted stoneskin vampiric` |
| `bosses` | 35-bosses-core.js | `cinderking` (depth 5), `broodmother` (10), `wyrm` (15) |
| `patterns` (boss attack verbs) | 35-bosses-core.js | core: `slam charge nova summon cleave` |
| `itemBases`, `itemAffixes`, `powers`, `uniques` | 40-loot-core.js | |
| `mechanics` | 45-mechanics-core.js | see the PLAN below |
| `themes` | 50-levels-core.js | see the PLAN below |
| `layouts` | 50-levels-core.js | `halls` (core), `islands`, `arena`, `caves` |
| `npcs` | 55-town-core.js | `waykeeper` (core) |
| `characters` (playable heroes) | 18-characters.js (recipe: `docs/CHARACTERS.md`) | `wanderer` (core), `codex` (21-codex.js), `dan` (22-char-dan.js) |
| `songs` | 70-audio.js | core: `town deep deep2 title` |

UI panels are registered with `UI.def(id, spec)`. Contractual panel ids:

- `inventory` (I), `skills` (K), `tree` (P);
- `smith`, `vendor`, `mystic` (the services town NPCs open);
- core: `pause settings death waystone`.

### The planned descent (50-levels-core.js PLAN). Every id here must exist.

| depth | mechanic id | level name | theme id | layout | boss |
|---|---|---|---|---|---|
| 1 | `powder` (core) | The Powder Vaults | crypt (core) | halls | |
| 2 | `wards` | The Warded Halls | crypt | halls | |
| 3 | `chasm` | The Sundered Bridges | ruins | islands | |
| 4 | `gale` | The Howling Galleries | ruins | halls | |
| 5 | `magma` | The Molten Throne | forge | arena | cinderking |
| 6 | `ice` | The Rime Deep | frost | caves | |
| 7 | `brood` | The Brood Warrens | fungal | caves | |
| 8 | `pylons` | The Stormglass Mines | mine | halls | |
| 9 | `timewell` | The Stilled Clockworks | clockwork | halls | |
| 10 | `webs` | The Webbed Lair | fungal | arena | broodmother |
| 11 | `dark` | The Lightless Maw | abyss | caves | |
| 12 | `bloodrush` | The Crimson Rush | ossuary | halls | |
| 13 | `launch` | The Leaping Spires | sky | islands | |
| 14 | `flood` | The Drowned Aqueduct | aqueduct | halls | |
| 15 | `quake` | The Shuddering Descent | cavern | arena | wyrm |

**Level names** (`levelName`, 50-levels-core.js) always name the new element. A planned depth takes its mechanic's `title`. A boss depth weaves the element into the boss's lair, a whole line for each pair (`depth.lair.<mechanic>_<boss>`: the Brood Mother's Lair with webs is 'The Webbed Lair'; a pair without one takes the mechanic's `title`); the boss's own name is on its wake card.

Past depth 15, `recipe()` composes each depth:
- a random theme, recolored by `L.hue` (a recolor never brightens a material; a theme with `pale: k` also dims by k when it turns);
- a random layout;
- a NEW combination of mechanics (`comboAt(depth)`), at this pace:
  - depths 16-30: pairs;
  - 31-60: a triple one depth in three; 61-100: two in three;
  - 101-200: a quad one depth in three; 201 on: two in three;
  - a boss depth keeps one element fewer than its neighbours (never under two), so the boss is the show;
  - within a size every combination comes once, and each depth takes the one whose elements were seen least recently, so all fifteen keep turning up. A size that runs dry (quads, past depth ~2000) draws random ones;
  - why this pace: every element is freshly learned at 15, so pairs come first while each is still being mastered; each bigger size then arrives as an occasional spike before it becomes the norm, so the climb in complexity is felt every few depths without a wall (the old order, every pair before any triple, kept it flat at two until depth 120 and left the last elements out of play until then);
- the name: every element's `adj`, newest first, on a place noun from the theme's `nouns`: 'The Molten, Howling Crypts' (`depth.name.composed`; a theme's nouns hold no mechanic's adjective, like 'Sundered Halls': a rule for whoever writes them, since the code reads no words);
- a composed boss every 5th depth, built from patterns.

Mechanics, themes, archetypes, affixes, patterns and powers must therefore work in ANY combination: with each other, in any theme, at any depth and in any layout. Missing ids fall back gracefully.

### Words a mechanic and a theme carry
- A mechanic: `name`, `title` (its level name when introduced), `adj` + `noun` (composed names), `tip` (the rule and the exploit: its card and HUD icon), and for combination cards `brief` (its rule in about 40 characters), `lure` ('into a rune circle': where to bring a pack), `act` ('strike a keg': how to finish it there), `move` ('Knock packs down a wind lane': a mechanic that carries foes), `zone` ('rune circles': a place to fight inside).
- A theme: `nouns` (the place in composed names), `pale: .9` (a pale theme dims when a deep level recolors it), `lightR` / `lightI` (its braziers' light radius and intensity, default 124 and 1.25: a pale theme keeps them lower, or fights bleach its floor white).

### Standard floor tags (50-levels-core.js)
Floor tags are shared by themes, layouts and mechanics: `pit` (void, blocked for walkers; knocked-back, airborne and flying monsters cross it), `water` (slows), `deep` (blocked), `ice` (no traction), `lava` (burns), `web` (slows; fire should clear it), `blood`, `snow`.
- **Every theme's `floor(L, x, y, tag)` must start with** `const s = standardFloor(L, x, y, tag, (a, b) => <this theme's floor at a, b with no tag>); if (s !== undefined) return s;`. The theme may then render its own tags too.
- Their effects are applied by the core for every unit (`floorEffects`), so mechanics that add ice, water, lava or webs get the behaviour for free. Add only what is special.
- To add blocked tags at runtime, also set `L.map.blocked[i] = 1`, and reset `L.map.floors = {}` to re-bake the floor.

### Skill ids (contract, so powers, passives and the skills panel can refer to them)
`blade`, `ember` (core); melee: `cleave whirlwind lunge leap uppercut kick flurry bladethrow`; spells: `frostnova chainlightning meteor voidrift bladestorm echo warcry blink`.

## Core concepts you will use

- **ED** (shared state): `ED.hero`, `ED.L` (the current level or town), `ED.foes`, `ED.allies`, `ED.corpses`, `ED.fx`, `ED.drops`, `ED.boss`, `ED.depth`, `ED.mode`. In a house of the Lantern Quarter `ED.mode` is still `'town'` and `ED.L.inside` names the house (D135).
- **A level `L`**:
  - `map` (E.TileMap), `flow` (E.FlowField), `w`, `h` (cells), `cells`, `tags`;
  - `rooms` [{x, y, w, h, cx, cy} in cells], `start` / `exit` {x, y} in world, `things`, `props`, `torches`, `runes`;
  - `mechs` [ids], `theme`, `hue`, `pal`, `depth`, `rec`, `randomFloor(R, {minStart, edge, room})`;
  - `seen` (explored mask);
  - hooks: `drawUnder(r)` and `drawOver(r)`, `sky` (colors behind the map), `ambient`.
  - One tile is 16 world units (`T16`). The floor tag at a world point is `L.map.floorAt(x, y)`.
  - To change floor tags at runtime, write `L.map.floorTags[i]` and `L.map.blocked[i]`, then set `L.map.floors = {}` so the floor re-bakes.
- **Units and hits** (10-combat.js):
  - `dealDamage(unit, hit)` with hit fields `{ src, amount, el, kb, ang, up, stun, status, statusChance, statusPower, tags, knockdown }`.
  - Enemy queries: `eachEnemy(team, x, y, r, fn)`, `nearestEnemy(team, x, y, r, skipSet)`.
  - Monsters stagger on hits with `kb > 20` or a `stun`, at most 3 times a second (2 for elites): poise, so light multi-hits can't pin them. An archetype with `stagger: false` never staggers.
  - Archetype flag `ownEntrance`: a boss body that stages its own waking (the Brood Mother's drop, the Wyrm's eruption) keeps it; the generic boss intro only adds the card and the music.
- **Time:** never write `game.timeScale` directly. `slowMo(k, realSeconds, id)` stacks with the others (the slowest wins) and `slowMoReset(base)` clears them on a scene change. The hero emits `'strike'` on the bus whenever any action's rig attack enters its active phase.
  - Area hits: `hitCircle(team, x, y, r, u => hit, set)` and `hitCone(team, x, y, facing, range, half, u => hit, set)`. Both also strike the level's hittable things for team 'hero'.
  - Movement: `knock(u, ang, kb, up)` (`up` launches a unit into the air, a juggle).
- **FX verbs** (10-combat.js): `FX.bolt`, `FX.nova`, `FX.area`, `FX.telegraph`, `FX.strike`, `FX.meteor`, `FX.chain`, `FX.beam`, `FX.wave`, `FX.pull`, `FX.scorch`, and `FX.visual(dur, (r, u, f) => draw, update)`.
  - Every verb takes `team`, `src`, `el` and `hit` (a template).
  - `elBurst(x, y, z, el, n)` bursts particles in any element.
- **Hero hits**: `heroHit(h, scale, { el, tags, kb, skill, extra })` is weapon damage × scale × every increase. Mechanics can scale with `heroHitAmount(scale)`.
- **Things** (45-mechanics-core.js):
  - `addThing(L, { kind, x, y, r, solid, hittable, onHit(hit), update(dt, L), draw(r), mapColor, dead, keep })`.
  - Things with `hittable` are struck by every hero attack. `blast(x, y, r, amount, {src, el})` damages everyone.
- **Unit movement hooks** (set them every step, from your update):
  - `u.traction` (0..1, ice), `u.speedK` (a speed multiplier, mud), `u.drift = [vx, vy]` (wind, currents), `m.timeK` (a monster's clock: time wells; persistent, so reset it yourself);
  - `m.fade` (0..1, darkness);
  - Knocked-back or airborne monsters may cross pits (`kbT`, `air`, `canFly`).
- **BUS** events (`BUS.on(ev, fn, 'level')` is cleared when the level ends; `'global'` persists):
  - combat: `hit {src, tgt, hit, dmg}`, `kill {src, tgt, hit}`, `hurt {tgt, hit, dmg}`, `heroDie`;
  - hero actions: `skill {id, slot, h, ctx}`, `dodge {h}`, `perfectDodge`;
  - loot: `pickup {item}`, `gold {n}`;
  - progress: `levelStart {L}`, `levelEnd {L}`, `bossDown {m}`, `heroLevel {lvl}`, `spawn {m}`, `thingHit {thing, hit}`;
  - stealth: `execute {h, m, kind: 'finish' | 'silent'}` (an execution or a takedown dropped m), `alarm {m, n}` (a Warden rang: n monsters heard it);
  - frame: `step {dt, L}`, `draw {r, L}`.
- **The hero's actions** (20-hero.js):
  - `startAction(h, { name, update(dt) -> keep, rig: {...}, moveK, cancel, face, z, ghost, speed, free, draw(r) })`.
  - `rig` fields go straight into `Humanoid.update`: `attack` (an E.Attack state), `pose`, `air`, `dash`, `run`, `down`, `expr`, `stance`, `point`, `aim`.
- **Stats**: `statSource((h, add) => add('incFire', 10))` adds a source. Stat keys are listed in STATS (15-stats.js). Temporary buffs go in `h.buffs.push({ id, name, color, t, stats: {...} }); computeStats(h)`.
- **UI kit**, inside an `r.overlay(g => ...)` or a panel's `draw(g, x, y, w, h)`:
  - widgets: `button(g, x, y, w, h, label, onClick, {focus, disabled, tip, color, active})`, `slider(...)`, `hot(x, y, w, h, { click, rclick, tip: lines | fn })`;
  - drawing: `tipBox(g, lines, x, y)`, `panelBox(...)`, `E.ui.box`, `E.font.text(g, s, x, y, color, { font: 'tiny', align, outline, shadow })`;
  - on a TV (`UI_tv()`: a window 1,600 CSS px wide or more) every text a player reads is in the normal font: `UI_tf(o)` adds `{ font: 'tiny' }` only off a TV, `UI_tfit(s, w, o)` also where s won't fit in w; give it the 7 rows it needs (the tiny font has 5), and where a line is too long on a TV, shorter words or a line less rather than the tiny font. Only art keeps the tiny font there (the lettering painted on a sign);
  - `UI.mouse.x / y` are in screen pixels;
  - tooltip lines are `[{ t: 'text', c: '#color', big, sep }]`;
  - text: `notify(text, color, dur)` for the feed, `showCard(title, sub, mechLike, dur)`.

## Core features added after the first build wave
- `92-gallery.js`: the Gallery scene (`#gallery`, and on the title menu).
  - SKILLS plays every `REG.skills` entry on straw training dummies (the `dummy` archetype).
  - BESTIARY plays every archetype except bossBody ones: it walks in, attacks the hero and dies.
  - POSES is the hero's pose vocabulary.
  - Your content shows up there automatically, so make it look good there too.
- `93-autopilot.js`: `botOn(h)` or `__ed.bot(true)` lets an autopilot drive the hero through a virtual input (`h.bot.input`). `__ed.botRun({ to: N, speed: 3 })` plays depth after depth and logs time, level, deaths and kills in `__ed.BOT_RUN.log`. The title screen uses it as an attract-mode demo (`ED.demo`: nothing is saved).
  - The bot reads `S.kind`, `S.tags` ('aoe') and `S.range` to decide when to use a skill.
  - It spends passive points through `autoAllocatePassives(h)` when that function exists.
- `94-tips.js`: `tip(id, text, color)` shows a one-time hint per save. Tips wait for the level card to fade.
- Composed depths (after 15) each introduce a NEW combination (`comboAt(depth)`, pace above). The level card says "NEW COMBINATION".
- **The level card** comes from `levelCardInfo(L)` (50-levels-core.js): `{ title, sub: 'DEPTH n', mech }`. On a planned depth `mech` is the mechanic (its `tip` is the card's text). On a combination it is `{ name: 'A + B', combo: true, ids, lines, tip: '' }`: a row per element, `{ t: 'Magma Vents: ' + brief (depth.card.element), c: its colour, name }` (the card picks the name out in its colour), then `{ t: 'Together: ...' }`, a line on how they play off each other (a hand-written pair in `LVL_SYNERGY` where their systems touch in code, else built from the mechanics' `lure` / `act` / `move` / `zone` words, which every mechanic carries where it is `def()`ed).
- Deep packs vary (`packVariant`): an element (recolor + status), a shared affix on normal monsters, and Giant and Swarming packs.
- The hero:
  - the dodge is a forward roll (the rig's `flip` state, the roll Emberdeep's hero had first: it post-rotates the joints and turns the cape and hair with them);
  - drinking re-solves the left arm with IK;
  - a wounded hero hunches.
- Monsters knocked over a pit fall and die (credited to the hero) when no `chasm` mechanic runs the level.
- HUD:
  - a camera-projected cached automap (Tab shows the big map);
  - a level clock with best times per depth (`h.best`);
  - an edge arrow to a discovered exit;
  - '!' alerts when a pack notices the hero;
  - slow-motion finishers on the last kill of a pack.
- **Notices** (60-ui-core.js): `notify(text, color, dur)` with `dur <= 1.6` goes to the quick line over the skill bar. An item name notified right after BUS `'pickup'` goes to the pickup log. Level-up lines merge. Everything else goes to the top column, which waits for level and boss cards. Buffs may carry `icon(g, x, y, s)`, a `glyph` ('sword', 'shield', 'flame', 'bolt', 'up', 'right', 'heart', 'drop', 'stars'...) or `mech` for their HUD icon.
- **Stash and crafting** (42-inventory.js): `UI.open('stash')` (the chest in Emberhold). `h.stash = { tabs: [4 x 40], mats: { scrap, dust, core }, ess: { powerId: n } }`. Crafting costs gold plus materials (salvage gives materials, not gold), and Seren imprints essences.
- **Endless loot** (40-loot-core.js): affix tiers keep coming past the hand-written ones, with `affixInfo` / `affixText` (roll quality, tier, range) and `rescaleItem(it, ilvl)` (temper). Item grades rise with depth. Legendary powers can be composed from their id (`powerSpec(id)`, `powerFits(id, slot)`, open word registries `cxTrigger` / `cxEffect`), so deep legendaries keep inventing new powers.
- **Endless progression** (28-progression.js): past rank 5 a skill point buys a mastery rank (`h.skills[id].mastery`, diminishing more damage; rune tiers at mastery 5, 15, 30, 50... add +1 rank). Once the 199-star core is complete, seeded rings of deep stars (ids `dp<ring>_<j>`) wake one after another. `PRG_canSpend(h) -> { skill, passive }` says whether an unspent point can buy anything.
- **Bosses** (35-bosses-core.js): a pattern spec carries `role: 'close' | 'zone' | 'aid'`; composed bosses pick 2 close + 2 zone + 1 aid (plus a zone past depth 40). Composed bosses use only `bossBody` archetypes (bone king, colossus, flesh titan, the Six-Armed Reaver; the planned set pieces only past depth 100, recolored). A boss that kills the hero keeps a scar (15% life per defeat at that depth, at most 3), cleared by the win.
- **Monster clock**: `foeClock(u)` is a monster's time rate (time wells times the Monster speed slider); its moves, telegraphs and shots follow it. `foeTint(m)` is the one place a monster's hit flash and status tint are decided.
- **Hero**: a one-deep skill queue (`h.slotQ`), moving cancels an action's follow-through (opt out with `moveCancel: false`), near-miss perfect dodges (`heroNearMiss`, and BUS `'foeStrike' { src, x, y, r }` for custom attacks), short knockdowns with a tech roll (he gets up through the engine's `E.ACTIONS.getUp`: sits up, one knee, stands), and a death with weight (hard stop, slow motion, camera push-in).
- **Executions and takedowns** (23-executions.js): a humanoid monster your hit staggers or crits at or under `TUNE.exeLife` of its life reels (`m.reelT`, its outline flickers) and E executes it: the hero leaps onto it and the engine's paired `E.ACTIONS.takedown` moves both bodies (the victim is held with a stun and posed through `m.rigState`). An archetype with `takedown: true` (the Warden) can be taken down from behind, silently, while `m.alarmed` is false. Every one gives back `TUNE.exeHeal` of his life and a dodge charge. `makeNoise({ x, y, z, loud }, except)` lets every monster in earshot hear something (`E.hears`): one with a mind of its own gets `m.hear(k, noise)`, any other wakes with its pack. The autopilot executes whatever it can.
- **Wardens** (32-wardens.js): the `warden` archetype (no packs: one to three walk a beat on each level from depth 3 that has no boss, placed on their own seeded stream at `levelStart`). Its mind is an `E.Suspicion` fed by `E.sees` down its lantern cone (`TUNE.wardenSight`, cut by walls); `r.sightCone` draws exactly that cone, colored by its state. Alert, it rings for `TUNE.wardenRing` (a stagger restarts it; `r.marker` points to it, on or off screen), and the alarm wakes every monster that hears it (`TUNE.wardenAlarm`). It never rang: it leaves its tithe.
- **Rumble** (97-rumble.js): a controller rumbles with every screen shake and the hero's own moments (a blow, a perfect dodge, an elite or a boss falling, a level, his death); the Vibration slider in Controls is the engine's `game.settings.rumble`.
- **Boot and debug** (99-start.js): `game.start`'s `boot` gives the page's boot screen Emberdeep's title, accent and lines and two real steps (every monster's reach measured, the composed depths ordered ahead); `game.debug.snapshot()` (mode, depth, level, foes, the Wardens' states, the hero) is what `tools/check.mjs` and `tools/replay.mjs` print, and `game.debug.teleport(x, y)` moves him.
- **Scenes** (53-scenes.js): small stories laid out in the rooms on top of each theme's own dressing (a robbed tomb, a smith's corner, a wake, a lost expedition's camp, a miners' table) and a scatter of single objects, from the asset store's shapes (the page's set `emberdeep`, cut by `tools/asset-set.mjs`, its colours toned to the game's once at load). They are laid out when a level starts (BUS `levelStart`), from a random stream of their own, clear of everything the level placed (its dressing, the mechanics' things and floors), so the level stands as it would without them. A theme gets them from its `SCENES` entry there (`scenes`: each `{ w, edge, parts: [[id, u, v, o]] }`; `scatter`).
- **The Lantern Quarter** (56-town.js; D136, `docs/HANDOFF-MUSEUM.md`): Emberhold is 64 x 40 cells. Past the old town's 48, where its east wall stood, the archway's two gate pillars span a lane of setts that climbs, lamp after lamp, from the well's path to a square on the north edge: the Hall of the Road and the Workshop, the Notice Board between their doors. The town's people keep their rounds in the old 48 x 40. The town's `L.quarter` says where each piece lies; `TOWN.kit` lends the town's painters, shapes, lights and sounds to the rooms.
- **The houses you walk into** (57-quarter.js; D135): a house is the town scene with another map. A door is one of the town's `L.uses` (ENTER: its creak, the scene's fade, `goTown({ inside: id })`); `TOWN.build(o)` builds `INSIDE[id]` (`TOWN.inside`) in place of Emberhold, the hero just inside the door facing in. Walking out through the door, or USE at it (Leave), runs `goTown({ arrive: 'door', from: id })`: on that door's step, facing out. A room is `{ name, where (the HUD's line), w, h, door, wall (a TileMap type whose decorate panels and windows its inner faces, or (w, h) => one), floor(x, y, plan), ambient, furnish(L, add, K, plan, o) }`, and where it needs them `plan()` (its layout this build: its width, the cells it opens), `leave` (USE's word at its door), `out()` (where its door leads: the annex's, back into the museum) and `hidden` (no route of its own): the walls toward the camera cut down (`map.isFront`), the camera holding a room smaller than the screen in its middle, the town's song a quieter mix inside (`audio.layer`). A room's `L.places` are what stands in it to view (`#at/<key>` stands him before one, facing it; `L.arrived(o)`, once he is in, opens its panel). The Workshop's stations come with M3.
- **The Hall of the Road's exhibits** (57-quarter.js; D137, D138; `docs/HANDOFF-MUSEUM.md` 3.4): the list's data (`src/labs.json`) is inlined in Emberdeep's page by the build (`<!-- @labs-data -->`, `TOWN.list`): each entry's key, the play file's page id it opens, its words, its addresses as the Labs page writes them, which the play file turns into its own routes. An exhibit for each entry of the road (`line`), in its order and numbered, on the slots round a winding carpet (`QTR_ROAD`: the first before the door, clockwise to the road's end under the banner), and one the list doesn't name, the Waystone Hall (D137). Each is a plinth with a bronze plaque, its title over it as he nears, and a live diorama on game time chosen by its page (`QTR_DIO`: Scarfrunner's slice behind glass, Emberwell's arena of rigs under one light, the Perspective Lab's turning lens, the Stress test's filling case, Emberdeep's window, the Rune Hall in miniature; a framed card for a page it has none for); `lives: true` keeps a diorama running behind its panel (`townLife`). USE (View) opens the `exhibit` panel: the house and the section, the title, its number and when it was made, its words, PLAY and its links (the page as the list's own link opens it: `TOWN.open`, the address remembered for the way home), Back; Esc, ○ and a tap outside close it; it fills the width held upright, puts the words beside the buttons on a short screen, and every button is a finger tall on touch. Wren, the curator (D138), walks the road on the town's step machine (`TOWN.kit.npc`, `person`), greets, and tells the road a piece a talk. Past the hall's five slots the rest stand in the annex (`INSIDE.annex`, through an arch in the north wall: the Annex rule, D123).
- **The Workshop's stations** (57-quarter.js; `docs/HANDOFF-MUSEUM.md` 3.5): the labs, chosen by each entry's play-file route as the hall chose them (`QTR_workshop`): the 2D kits (`?play=2d`) the great anvil and its hearth (the hero's swing near it strikes sparks: BUS `strike`), the 3D kits (`?play=3d`) a door ajar on a 3D world's light, the Animation lab (`?play=2d#animlab`) the mannequin posing on its stand, the Tools the Asset Lab's shelf of samples (a crystal turning) and the Mocap Lab's stage of walking markers, a Temporary prototype a scaffold with its question (`QTR_WS.spare`). Stations are pieces on the floor (`plinth: false`), drawn at the thing's level. Every other kit stays folded into its edition's file (D133): its panel opens at its host's by `#at/<key>` only. The Notice Board stands before the door: USE (Read) opens the `inbox` panel, the notes to check in pages, each opening its note's panel: PLAY (it marks the note tried), its links, Mark tried or untried, Copy a note (the note's title, the build, its route; where the clipboard refuses, and in a recorded session, the `copybox` window with the text selected), All notes. The tried marks are the hall's (D129: `front:tried`, an FNV-1a hash of the note's words and route with the version it was tried on), so marks set in the hall show here. The Board, outside too, glows amber while a note is left to try (`TOWN.notesLeft`).
- **The play file's home** (D139; `tools/play.mjs`): at the play file's root Emberdeep's page is written over the root as a pick is, its title the first paint, the address's hash kept (every route above works there; at the root `#check` and `#list` are the list's own, so the inbox's address there is `#board`). `TOWN.playFile()` tells the play file's copy from the game's own file (its Labs page's address, which the play file's build rewrites to its way home); there the title adds Every page and To check, and Settings' Every page opens `?list`. A boot that fails (no `window.__ed` once written, a boot step that fails, a boot that doesn't end in 30 s of the page's visible time, or no step of the game in 3 s after it) falls back to the list.
- **The quarter's words** (D140): every word of the Lantern Quarter is a line, read with `E.t(id, values, the English)` so no id ever shows. Its own are `57-quarter.lines.json` (`quarter.*`, each with a note for its translator: the houses, the signs over the doors and the Board's, the plates, the uses' prompts and touch words, the panel's and the inbox's words and buttons, Copy a note's box, the lens's views, the Waystone Hall's exhibit, Wren); the list's prose is its `labs.*` lines (`QTR_say(entry, field)`, `QTR_secTitle`, `QTR_linkLabel`; the entries themselves stay English, since a note's tried mark hashes its words). A new word in the quarter is a new line in that file (quarter-test's group 7 fails on one the code reads that the file lacks, or one drawn in English under `?lang=en-XA`). The play file's head carries the block and the boot puts it, with 52in1's translations, into Emberdeep's page. Since Part B of `docs/HANDOFF-52IN1.md` Emberdeep's own words are lines too (Words, above): the quarter's `QW` keeps its English fallbacks, the rest of the game has none, and Emberdeep's page carries every part's lines.
- **On 52in1** (`docs/HANDOFF-52IN1.md`, Part A; D145 to D150): Emberdeep is a game of its own on 52in1 (the play file stays the engine's Tech demo). Its head opens with the catalogue's tags (AI Hub Catalogue v1: `src/emberdeep.template.html`, its emblem `src/emberdeep/icon.svg`), then its `game-lines` block: every `src/emberdeep/<part>.lines.json`, with the names and the translator's brief in `00-core.lines.json`, and the engine's lines (in the play file the root's, the quarter's and the list's, are merged into it: `tools/play.mjs`; the play file's head carries only the quarter's, `@play-lines src/emberdeep 57-quarter`). Its `theme-color` is the light bar's ember orange, the glow of its cabinet; outside 52in1 the page sets its bar back to the game's black (99-start.js). The hub's house rules hold: no browser dialogs (the tuning's copy, paste and reset are boxes of Settings' own: 62-developer.js `devBox`), no reload (on 52in1 Settings, Tools has no Start recording now), storage through `E.store` only (the engine's session recorder keeps and restores only the engine's keys and the page's language), the picture to every edge at every shape (`BASE` in 00-core.js has no cap). A copy that stands alone (52in1's own, which `tools/package.mjs` marks with a meta tag named `my3d2dge:standalone`) opens no other page: `TOWN.standalone()`, an exhibit's panel says where its page is, Settings' Help names the play file. `node tools/catalogue-test.mjs` runs 52in1's checker on the page.
- **The gallery's MOVES reel** (92-gallery.js): the engine's actions on the hero on a little set (a stone block and a low wall drawn with `r.box`, built to face the camera in any view): the execution and the takedown on real monsters, getting up, climbing up and down, hopping down, vaulting, a roll.

## What Emberdeep shows of the engine
Emberdeep is the engine's showcase: when the engine gains something a hack-and-slash can use, it should show here. The map, so the next feature finds its place (and so what is left out is left out on purpose):

| engine | where Emberdeep shows it |
|---|---|
| rigs, `E.MOVES`, `E.Combo`, poses, capes, hair, IK | the hero and every humanoid monster; the flask drunk with IK (20-hero.js); the gallery's POSES; the Emberwell exhibit's hero and husks, small, trading blows (57-quarter.js) |
| Blob rig, custom bodies | slimes, bats, imps (31-monsters.js); crawlers, the serpent, the Watcher (33-beasts.js) |
| `Mocap` clips | the hero's captured moments (96-hero-clips.js) |
| `E.ACTIONS` / `E.Action` | executions and takedowns (paired, aerial and ground), the knockdown's get-up, the gallery's MOVES (climb, vault, hop down, roll) |
| perception: `E.sees`, `E.Suspicion`, `E.hears`, `r.sightCone`, `r.marker` | the Wardens, the noise an execution makes, the alarm |
| `E.targets` | the execution and takedown target |
| lighting (canvas and WebGPU: shadows, casters, heat), particles, `r.glowDisc` | every level; heat over braziers and the forge |
| `E.Backdrop`, themes, wall materials, `E.tones` | the themes (51-themes.js) |
| shapes and the asset store (`r.shape`, `E.addAssets`, `docs/ASSETS.md`) | the themes' barrels, crates, rocks and crystals (51-themes.js); scenes in every room and a scatter of objects, from the page's cut of the store, `src/assets/sets/emberdeep.js` (53-scenes.js); the town's barrels, tables, well, crops, graves and yards (56-town.js) |
| `FlowField`, `TileMap` floors and tags | every level; the mechanics' floors (ice, water, lava, webs, pits) |
| `TileMap` cutaway (`map.isFront`), painted wall faces (`decorate`), camera bounds | the Lantern Quarter's rooms (57-quarter.js): the front walls cut down, panelling and windows on the dusk, a small room held in the middle |
| songs, `audio.layer` | the town, the deep, the title (70-audio.js); the town's song muffled inside a house (57-quarter.js) |
| `E.session`, `game.debug`, the boot (`game.start({ boot })`) | Settings → Tools → Record a session; the tools' snapshot; the boot screen |
| `game.fullscreen`, `game.settings` (rumble), `input.rumble` | FULL SCREEN; the Vibration slider; rumble (97-rumble.js) |

Left out on purpose: the standard pause menu, corner and `E.Shell` (Emberdeep keeps its own menus, D21: the canvas pause menu and the Settings window); `E.Mover`, heights and roofs (its levels are flat: a hack-and-slash's floor), `E.Bullets` (its projectiles are `FX.bolt`, which carry elements and hits).

## Where everything is: the menus

Every feature the player or a playtester can reach, and where. A new feature takes its place here, in a menu (a Settings page's data in `64-menu.js`, a Tools button in `62-developer.js`) and in Help's keys when it has one; nothing is left to the console alone.

- **Title**: Continue, New game, Character (each character's own save; play as, view in the gallery), Proving Grounds, Gallery, Settings, Language (when the page has two languages or more and the address names none: each in its own language, a choice kept under `lang:<the page>` starts the game again in it; 90-scenes.js), Full screen (on a touch screen); in the play file, whose home it is (D139), Every page (the list) and, while a note waits, To check · n left (the Notice Board's inbox). Left alone for 28 s it plays the attract demo.
- **In play** (the controls standard, `docs/CONTROLS.md`; the map in `00-core.js` INPUT): WASD or the arrows move, the mouse aims; LMB, RMB and 1-4 the six skill slots; Space or Shift dodge, Q potion, E use (talk, pick up, execute, take down), T town portal; I (B, C) bag, K skills, P passives, hold Tab the map, hold Z or Alt every loot label; V view, - and = zoom (and the wheel), [ and ] turn, 0 reset the camera, M mute, H hide the HUD; Esc the pause menu.
  - *A controller* (PlayStation layout first): the left stick moves, the right stick aims (a DualSense's gyro fine-tunes it); □ △ ○ L1 R1 R2 the slots, ✕ dodge, L2 potion, L3 or d-pad → use, R3 or d-pad ↓ portal, hold d-pad ↑ or the touchpad the map, hold d-pad ← the labels, Create the bag, Options the menu (PS and Options-while-Create are the 52in1 hub's). In a panel ✕ chooses, ○ backs out one layer (a slot waiting for its skill, the tree's totals, a sale to confirm, then the panel), □ the second action (drop, sell, salvage, take back a star), L1 R1 the tabs (the bag, the vendor, the stash, Settings' pages), L2 R2 go between the bag, the skills and the passives, △ the tree's totals, R3 recentres it, the right stick zooms it; up from the first skill reaches the slot row. An item at his feet that walking won't take (hidden, or dropped) offers *Pick up* on use; a shopkeeper's use is a tap to trade, a hold to talk.
  - *Prompts* name the device used last, from the engine's `input.label` (`61-controls.js` keyLabel, keyText, `{key:action}` in any line the game draws): ✕ ○ □ △ by default, A B X Y with Settings > Controls > Controller > Button symbols; keys and mouse buttons on a keyboard; a touch button's name, or nothing, on touch.
  - *Touch*: a floating stick, the action grid (each skill button names its skill; Use pops up only where there is something to use and says what: Trade, Talk, Travel, Stash, Execute, Take down, Pick up), Menu, Bag, Map and Portal (in a depth) at the top. Touch assists (Settings > Controls > Touch, on at first, `input.assist`): the basic attack swings by itself at a monster in reach, the aim leans onto the monster nearest the way he runs. A flick sideways takes away a panel or a Settings window (a panel in pages turns the page first), a flick sweeps away the notices and the level or boss card; under a finger every button, row, tab, parcel and the skill-point line acts on a tap, as the finger lifts where it pressed (`60-ui-core.js` UI.tap, and the loot panels' presses), so no flick in any direction presses what it began on. A tap is its own finger's, followed by its pointer from its press to its lift and judged by the target it pressed and where that finger lifted (UI.mouse, UI_tapped: within 12 CSS px of where it landed, every move counted), never by the device used last nor by another finger: the first tap after a mouse or a pad acts though the layout grows a finger's size under it, the stick's thumb landing or lifting meanwhile takes nothing away, and a press that falls in a hit-stop waits for the first step in play (the engine keeps it: `game.freeze`), and one that begins on an item drops it only on a worn slot, the counter, the anvil or a stash tab across the top (never the rail's), else lets it go; two fingers pinch the zoom (the passive tree's too); a tap on the skill-point line opens where the points go; a finger chooses a star first (ALLOCATE, TAKE BACK). Under a finger what spends acts as the finger lifts where it pressed, never as it lands: the tree's ALLOCATE and TAKE BACK, a second tap on the chosen star, the Skills page's RANK UP and the list's plus; a drag or a flick begun on one pans the tree or takes the panel away and spends nothing. Where the finger lifted counts as well as what the frames saw (in a hitch a pan's moves and its lift may all come between two frames), and a finger's press is a tap only where its own finger made one (UI_tapped) (PRG_lift, PRG_listPress). Held upright, the bag, the skills, the pause menu, the waystone and the title lay out with finger-wide targets. A phone too short or too narrow for the bag's or a shop's stack has it in pages under finger-tall tabs (GEAR, BAG, CHARACTER; BUY, BUY BACK, GAMBLE, BAG at Cobb's; ANVIL, BAG; ALTAR, BAG; the stash's four tabs and BAG), every cell still a finger wide: a tap on a tab, a flick or L1 R1 turn them, a bag or stash grid taller than its page scrolls under a dragging finger, and an item tapped on any page pops up its actions (`42-inventory.js`, LOT_pageTabs). On its side a panel keeps its landscape layout where every target of it holds a finger (the character sheet's lines a finger tall); where one would not (a small phone, or a finger wider than the layout's 30 game px) the bag and the shops go into the same pages laid out across, the panel the screen's height, its tabs down a rail at the right under the touch bar's Back (on a screen too short for that, beside Back from under the title, in two columns where one won't do: LOT_railAt): GEAR the slots in two rows of five beside the doll, BAG ten columns with the gold and SORT on the rail (under the bag where the rail has no room for them), Cobb's stock in nine columns, the anvil and the altar on the left with their services on the right, the altar's lines in two columns where one won't hold them (LOT_wide, LOT_rail). The touch buttons decide it, not the device, so a pad or the keys on that phone keep the pages. On its side the pause menu's rows are a finger tall too, in two columns where one won't fit, and the Skills panel's list narrows where its ASSIGN buttons would fall under a thumb, its slot row ending before the touch bar's Back. On its side the title's menu is a finger tall a row too, in two columns either side of the hero (`90-scenes.js` titleMenu); the waystone's rows are a finger tall held either way, a finger dragged up or down scrolls them (the touch buttons up or hidden) and a row acts when the finger lifts where it pressed, whatever was used last; a press moved more than 6 px is a drag, never a tap, so a short drag on a small phone that scrolls a row under the finger descends nowhere (WAY_press); the gallery's reels take a finger's tap, a reel picked as the finger lifts where it pressed, so a flick that begins on their finger-tall band turns the entry, never the reel (GAL_pickReel, by the core's UI.tap). A tap on the passive tree takes the stars within half a finger of it: one is chosen, a crowd of them (closer together than a finger) pops up a list a finger tall a row, numbered as the stars are, and a row is that star chosen (PRG_fingerTap, PRG_touchList); it keeps beside the stars, under or over them where the open totals leave no room beside, and opening the totals lets it go. A loot label on the ground is no target under a finger (they stack 9 px apart): a finger walks over loot, and USE says Pick up for what walking won't take; a finger held on a label (not the stick's) shows its tooltip to compare, its hint saying so. Settings on a touch screen (the template's CSS, `pointer: coarse`, below a TV's size): every target 44 CSS px, the pages, the choices, the sliders and their resets, the guide's questions, and a switch's whole row (its head is a label); on a phone on its side the search box stands in the title's row and the page's own title goes, so a page keeps the window's height.
  - *A DualSense* (the dualsense module, `97-rumble.js`; each only where the player allowed it in 52in1): the light bar shows his life, L2 clicks while a potion is left, R2 pushes back while its skill waits, gyro aim, the speaker plays a potion and a pickup.
- **Pause menu** (Esc): Resume, Inventory, Skills, Passives, Settings, Tools, Full screen, Town portal (in a depth), Save and quit.
- **Settings** (`64-menu.js`), a search box over every page:
  - *Graphics*: the camera (view, zoom with its default, turn, reset, smoothing, look-ahead); the picture (pixel size, frame rate, full screen); light (GPU lighting, full lighting, darkness); effects (outlines, particles, screen shake and its strength, screen flashes, reduce motion, skip off-screen animation, automatic quality); overlays (frame rate and timings, collision circles).
  - *Sound*: master volume, music, effects, mute, sound in the background.
  - *Interface*: damage numbers, health bars, loot labels, hide the HUD, the tips again.
  - *Controls*: a page per way to play, the one in use first. Keyboard & mouse: every action's keys. Controller: every action's buttons, Button symbols (PlayStation, Xbox), stick dead zone, inverted aim, vibration, aim assist, a live controller monitor, the DualSense's rows (light bar, adaptive triggers, gyro aim, controller speaker; locked, saying why, until 52in1 allows them). Touch: the buttons (shown, side, size, opacity) and Touch assists. Opened from a controller or a finger, the Tuning pages fold into one entry and each row's help shows under the focused row only; at a TV's size the window's type and rows grow.
  - *Difficulty*: the nine 0.25× to 4× multipliers.
  - *Tools*: invulnerable, unlimited resources, no cooldowns, frozen AI, pause, step a frame, simulation speed, restore life, autopilot; travel (any depth, the town, the Proving Grounds, the Gallery; the attract demo from the title); the autopilot run (depth after depth, logged: `__ed.botRun`); extra mechanics on every depth (`?mechs=`); spawn monsters (kind, count, tier) and bosses, clear them, reveal the map; points, every skill, a level, gold, an item of any level and rarity; record a session; every page (the list: `?list` in the play file, the Labs page beside the game's own file).
  - *Tuning*: a page per section of `01-tune.js` with its inspectors; Simple or Advanced; copy, paste and reset.
  - *Help*: every key or button of the device in use as bound now, where to change what, the build, the labs.
- **In town, by walking up**: the vendors, the smith, the mystic, the stash, the waystone (any depth reached, in fives); the Lantern Quarter's two houses, east of the square (ENTER at the door; inside, Leave, or walk out). In the Hall of the Road each exhibit's panel (View: PLAY, its links) and Wren (Talk: the road's story); past five on the road, the annex (Enter at its arch). In the Workshop each station's panel (View), and the Notice Board's inbox (Read: the notes to check, Copy a note).
- **Links**: `?view=`, `?character=`, `?mechs=`, `?record=1`; `#town`, `#museum`, `#workshop` (just inside the door), `#quarter` (the archway), `#check` (the Notice Board's inbox), `#at/<key>` (an exhibit, a station, a folded kit or a note, its panel open: `#at/line/emberwell`, `#at/check/<slug>`), `#<page id>` (a page's way home: before its exhibit or station, `#arena`, `#2d`), the Waystone Hall's old addresses (`#hall` the town, `#gate` Emberdeep's exhibit, `#board` and `#board/<slug>` the inbox and a note, `#wing/road` the museum, the other wings the Workshop), `#depth-N`, `#proving`, `#gallery/<reel>/<id>`. `window.__ed` for tools and tests (`__ed.TOWN.quarter`: the panel, the places).

## Quality bar (read this)

- **Look:** PS1 / N64-era 2D (Symphony of the Night, Legend of Mana), not NES.
  - Shade everything you draw with `E.tones(c)` (deep / sh / base / lt / hi), use 3-5 tones per material, and give everything outlines and depth.
  - Draw only with engine primitives: `px.*`, `r.*`, `E.ui`, `E.font`, props and sprites. Never `ctx.arc` / `fillText` / gradients on the game buffer.
  - Anything that overlaps goes through `r.queue` / `r.actor`. Glowing things use `{ emissive: true }` and `px.glow(g, 1)`.
  - A glow on a monster or a thing that a wall may hide uses `{ emissive: foeGlowSeen(x, y, z) }`: it stays in the depth-sorted pass (where walls cover it) when a wall stands in front of it.
- **Animation is the showcase:**
  - Use the rigs' full vocabulary: every `E.MOVES` move, poses (cheer cast guard kneel crouch wave hips block die down), `expr`, stances, `air`, `run`, `climb`, `hurt`, capes, hair.
  - Invent NEW procedural animation where it helps: new rigs built with `E.ik3`, `E.tones`, `px`; held items with `heldItem()`; new move specs, squash and stretch, secondary motion.
  - Everything animates from continuous values (timers, velocities, easing), never from frame lists.
  - Enemies telegraph: a visible wind-up and a red floor warning (`FX.telegraph` or the melee arc).
- **Feel:**
  - Every hit gets hit-stop (`game.freeze(.03-.06)`), `shake()`, sparks and sound. Deaths and big hits get more.
  - Fast, readable, fair.
- **Modularity:**
  - Your parts must work in any theme, at any depth (scale damage and life with the core curves: monsters via `m.dmg`, hero hits via `heroHit` / `heroHitAmount`), in any view (`V` cycles iso / three-quarter / top-down / brawler; Settings' VIEW row picks one), and at any zoom.
  - They must combine with anything else.
- **Performance:** 100-200 monsters in a level; keep per-frame work small and cull off-screen drawing with `r.visible`.
- **No external files and no network.** Keep the house style: dense, commented code like the rest of the repo, no TypeScript.

## Testing (every module MUST be tested before you report done)

1. `node tools/ed-build.mjs --out <scratch>/mine.html --mine <your files, comma separated>` builds the core plus your files only. Other agents are editing their own files at the same time, so don't use `--all` until the end.
2. `node tools/ed-play.mjs <scratch>/mine.html --hash depth-N --god --out <scratch>/shots --steps "wait:3000 | eval:<js> | aimfoe | click | ... | shot:name | log:<js>"`.
   - `window.__ed` gives you ED, REG, spawnMonster, spawnPack, spawnBoss, makeItem, equip, UI, FX, dealDamage, heroHit and more.
   - Deep links: `#depth-7`, `#town`, `#proving`, and one gallery entry: `#gallery/bestiary/<monster id>`, `#gallery/skills/<skill id>`, `#gallery/bosses/<boss id>`, `#gallery/poses/<pose name>` (add `?view=topdown` or `?character=codex` before the `#`). A wrong name warns with the list of right ones.
   - Steps separated by ` | ` may contain spaces.
3. Look at your screenshots (Read the PNGs) and judge them against the quality bar. Check several views (`eval:__ed.game.setView('threequarter')`).
4. `node tools/filmstrip.mjs <page>#depth-N --steps "..." --crop x,y,w,h` records animations frame by frame. Use it for every new animation. A monster, skill, boss or pose films best from its gallery entry (`<page>#gallery/bestiary/<id> --steps "wait:200 rec:16:36"`). Add `--seed 1` to make the strip repeatable, and `--compare <page built before your change>` to mark exactly what changed.
5. It must run with zero errors in the console and in `game.errors`.
6. A playable character has its own loop: `npm run character:check -- <id>` runs the character test (`tools/ed-character-test.mjs`) and draws the character sheet (`tools/ed-sheet.mjs`). See `docs/CHARACTERS.md`.
7. The Lantern Quarter (the town's east, `57-quarter.js`, the play file's home) has its own suite: `npm run test:quarter` (`tools/quarter-test.mjs`, about eight minutes: the town at 64 cells, going in and out, the museum, the routes, the Workshop, the play file's home, the words), and a session recorded in the museum replays the same (`tools/replay-test.mjs` case 12). Look at the houses at a phone's size (390x844 with touch) and a TV's (1920x1080), and film each new moving piece (a diorama, a station) with `tools/filmstrip.mjs --seed 1`.
