# EMBERDEEP: design and module contract

Emberdeep is my-3D2dge's signature game: a fast hack-and-slash (Diablo IV / Path of Exile II feel) that goes down forever.
It showcases the engine: procedural 2D "puppet" animation (Humanoid and Blob rigs, E.MOVES, poses, cloth capes, flowing hair), pixel-art rendering in every classic view, lighting, particles and chip sound.

Write a sentence a line here: a search then returns the sentence, not the page, and two agents' additions don't meet on one line.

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

The **core** files are:

```
00-core.js          setup, input, ED state, DIFF/OPT, REG registries, def(), BUS events, RNG, helpers, words (TX TXS CAPS TXCAPS NUM fmt pct: Words), SCALE curves
01-tune.js          TUNE: the rule numbers Settings' tuning pages change (knob(...) defaults = the shipped game); see TUNING.md
05-elements.js      elements (phys fire frost storm void venom), statuses, dot(), applyStatus(), statusSpeed(), statusTint()
10-combat.js        units, dealDamage(), killUnit(), knock(), GRID, eachEnemy(), hitCircle(), hitCone(), elBurst(), FX verbs
15-stats.js         STATS, statText(), statSource(), computeStats(), skillRank(), heroHit()
17-hands.js         what a depth holds for hands: where it may stand, addUse(), holdUse(), tapOrHold(), changeFloor(), netFile() (Hands: what a depth holds)
18-characters.js    playable characters: def('characters'), the body contract, checkRig(), charRig(), the Wanderer
18a-saves.js        each seat’s hero, the record book and AI Hub Saves v1
19-heroes.js        several heroes in one world: ED.heroes's helpers (heroInput, isHero, heroOf, nearestHero, lootHeroes...), PTY, bot seats, the keyboard's halves (Several heroes)
20-hero.js          the hero: actions, xp, dodge, potions, drawing, collideUnit(), settleCape()
24a-stand-ins.js    how Codex and Dan show the words the Wanderer's body wears by itself, until a move brings its own pose for them (Hands: one row a move)
24b-feelings.js     how Codex and Dan make the engine's gestures and dances, a row each: FEL(), FEL_can()
24b-step-and-blade.js the dodge that answers the room, what the basic attack is made of, up swinging, a dive, a sprint (Hands: the step and the blade)
24c-step-bodies.js  how Codex and Dan show those, and where each is staged (Hands: the step and the blade)
24d-hero-falls.js   a hero knocked down, slain and up again, by what struck him and from where, all three; Codex's and Dan's poses for it (Hands: falls)
24e-hero-ails.js    what ails a hero and what the place does to him, seen on him; out of the ice, deafened, a blade off a shield (Hands: what ails them)
25-skills-core.js   skill runtime (useSlot, skillCtx, swingAction), ICON, drawSkillIcon, Blade Dance, Ember Bolt
28a-arts.js         arts: skills that are found and never bought, the tomes that hold them, the shoulder charge (Hands: rooms and arts)
28g-stars.js        three optional roads for the hands in the constellation (Hands: paths and powers)
30-foe-acts.js      a foe's body: what has hold of it (acts), what it wears, held, thrown, the one crash (Hands: a foe's body)
30-foe-falls.js     how a foe dies by what kills it, lies, is laid flat, launched, gets up, comes out of the floor (Hands: falls)
30-foe-ails.js      every status on every body, and what is drawn beside it; wet, and the lightning that leaps between the wet; a guard thrown open (Hands: what ails them)
30-monsters-core.js monsters: spawnMonster(), AI helpers + melee/pouncer/orb AIs, affixes, packs, drawFoe(), 5 archetypes
33a-at-rest.js      packs that are not waiting for him: where they rest and how, what they hear and see, how they start up, taken without a sound; a Warden's bell and body (Hands: packs at rest)
34-fangs.js         wolves that hunt as a pack, a boar that charges, and a four-legged body for any monster (Hands: beasts)
34a-holds.js        a foe that takes hold of him, and the back of a foe he climbs: the Brute's arms and shoulders, a row for whatever is next (Hands: holds and rides)
34b-hold-bodies.js  Codex and Dan in those arms and up there
35-bosses-core.js   bosses: spawnBoss(), the 'boss' AI, patterns slam/charge/nova/summon/cleave, composeBoss()
35a-boss-rides.js   a boss brought down: its balance, spent, climbed, thrown over, its last; and the crawler on his back (Hands: a boss brought down)
35b-giants.js       each of ours in that, a row apiece: why one stays up there, what comes off it, the blow it dies by; the Wyrm's jaws
40-loot-core.js     items: RARITY, SLOTS, bases, affixes, makeItem(), equip(), drops, labels, drawItemIcon(), 3 powers
41a-hand-powers.js  legendary powers that answer the room, a throw, a guard, a leap, a ride or a finish
41b-return.js       The Ferryman's Gloves, The Last Tether and how to catch a returning weight
42-inventory.js     the bag, stash and shopkeepers, including the two ways of imprinting a salvaged essence
45-mechanics-core.js things (addThing), blast(), heroHitAmount(), the Powder Kegs mechanic (the reference)
48-rooms.js         rooms made by hand, cut into the rock behind a cracked wall: def('rooms', id, { rows, put }), RMS_cut() (Hands: rooms and arts)
48c-room-book.js    the rooms themselves, each a small story, and where they stand; a plinth to leap from; walls before who shoots (Hands: rooms and gates)
48d-gates.js        a grate, a lever, a plate, a windlass, a door that asks for what the depth is about: def('deeds') (Hands: rooms and gates)
48e-heavy-doors.js  a table for cover and the barracks doors (Hands: tables and doors)
48e-arts-lie.js     where the arts lie, who guards each book, and the first chance to use it (Hands: where the arts lie)
48e-heavy.js        cracked pillars and the Brood Mother’s silk. 48e-heavy-doors.js for tables and the barracks doors, 48e-heavy-gears.js for the three bars in the works
48f-ways.js         a run along a wall, a bar over the void and a place for the hook
50-levels-core.js   PLAN (the planned depths), recipe(), levelName(), the 'halls' layout, the 'crypt' theme, buildLevel()
52-layouts.js       every other layout, and what a layout may say of itself: its plan (Shapes); 52a-shapes.js what a shape brings with it (rails, turning floors, a nave's organ, the floors that are its own)
54-treasure.js      a depth's chests, all that breaks, the camp's fire, a great find; 54a-mimic.js the chest that bites; 54b-altars.js the altars' boons (Hands: treasure); 54c-braziers.js the Rime Deep's braziers (Hands: what ails them)
54c-hound.js        the stray in the deep, and his hound from then on; 54d-banner.js a pack's banner; 56a-animals.js the town's hen and cat in somebody's hands (Hands: beasts)
54e-lost.js         the eight names and faces and their records. 54e-scenes.js for the working cage, gate, beam, ice, knots, silk, ledge and chains
54f-delvers.js      a freed traveller, the pursuit and the journey home. 54f-delver-bodies.js for two figures in one another’s hands
54g-gifts.js        what each one lends the hero on his next journey (Hands: back in Emberhold)
55-town-core.js     heldItem(), NPC framework (makeNPC/updateNPC/drawNPC/say), TOWN.build hook + fallback, the Waykeeper
56b-town-life.js    what Emberhold does for whoever comes home: a welcome, what is bought handed over, seats, a dance (56-town.js: its people, one by one) (Hands: Emberhold)
57b-tavern.js       the Last Coal, its suppers, stories and dancing (Hands: Emberhold)
57c-arm.js          Varr's arm-wrestling table in the tavern (Hands: Emberhold)
57d-forge.js        Harrow's tongs, the hero's three blows and the straw man by the forge (Hands: Harrow's yard)
57e-trophies.js     the Warden’s token from the stone to its place in the tavern (Hands: Emberhold)
57f-home.js         those who have come home for good, their work and their words (Hands: back in Emberhold)
58-way-down.js      the leap into the waystone, how each theme lands a hero (def('landings')), the step through a portal, the line of light who blinks goes by (Hands: the way down, and in)
59-opening.js       the first two depths of whoever begins: which levels they are, what is laid out in them, the signs that stand for words (Hands: the opening)
60-ui-core.js       UI kit (UI.def/open/close, hot(), button, tipBox, panelBox, menuKeys), HUD, minimap, the pause,
                    death and waystone panels
60a-rows.js         a window of rows: switches, bars, choices and their lists, numbers typed, buttons, keys to bind (`Rows`); Settings is made of them
61-controls.js      the keys and buttons, the touch buttons, a binding being chosen; Settings' Controls page
62-developer.js     Settings' Tools and Tuning pages, the inspectors, what the screen says of a switch in force
63-character-menu.js the character select, behind the title's NEW GAME
64-menu.js          Settings: its pages and tabs, the search, the foot, a sheet of words to copy or paste (Where everything is: the menus)
70-audio.js         extra sfx (zap freeze portal clang thud crack bloop roar chime slash slash2), songs: town deep deep2 title
71-hands.js         what hands do, heard and told: the sounds hnd_*, sfxAt(), sfxBody(), sfxRun(), handsEvent() (Hands: sounds and events)
72-music.js         four instruments and a crowd for the synthesizer, a song with a part for whoever plays: musicPart(), musicFlourish(), musicCall() (Hands: the yard)
85-join.js          players joining on one device: MULTIPLAYER's lobby, drop-ins, a save each, a guest's pause, a lost pad, Controls' Player tabs (Several heroes)
86-party.js         two to four heroes on one screen: falls and raising, the waystone's wait, the camera's frame and the leash, plates and rings (Several heroes)
86a-friends.js      a fallen friend crawls and is raised by the hand, the high five after a boss (Several heroes)
87-versus.js        versus in the Proving Grounds: trial heroes, the blows between them, lives and knock-outs, the clock, the result (Several heroes)
88-split.js         the split screen: a view, a camera and a HUD for each hero, what is drawn once over them (Several heroes)
89-feelings.js      feel(): what a hero shows with his hands, and the wheel it is picked on (Hands: Emberhold)
90-scenes.js        scenes: title, town, level, proving; worldStep/worldDraw; portals; camera keys
96-hero-manners.js  what a hero does by himself: a nod, his arms folded, loot put away, a fist for a level (Hands: Emberhold)
98-hub-card.js      the card before a 52in1 round (Part K): the seats lined up, ready and more time (Sessions (52in1))
98-hub.js           the 52in1 round (HUB, 00-core.js's E.Hub session): its rules, hubSeeded, hubLevel, its HUD, the ghosts, the moments' rules and HUD (Sessions (52in1))
98-net.js           a shared world on 52in1: one descent for two to four players, each on their own device, run by the host's copy (A shared world (52in1))
99-start.js         starts the game; window.__ed debug handle
```

New content goes through the registries, hooks and BUS events below; when a change belongs in a core file, change it there.

## Tuning numbers

A rule number that a designer may want to change (a speed, a chance, a growth rate, a timing) belongs in `01-tune.js` as a `knob(...)`, read as `TUNE.<id>` where the rule lives.
Each knob's default is the shipped value.
Settings' tuning pages (`64-menu.js`, `62-developer.js`) list, explain, save and reset every knob.
Its inspectors also change any number in a registered spec (monsters, bosses, item bases and affixes, skills).
See `TUNING.md`.

## Words

Every word a player reads is a line of the page's `game-lines` block, so Emberdeep can be translated without touching its code (AI Hub Languages v1;
the engine's side is section 6b of `engine/my-3d2dge.js` and `docs/LANGUAGES.md`; the plan is Part B of `git show c90d6af:docs/HANDOFF-52IN1.md`).
`94-tips.js` is the worked example.
Converting a core file's words is allowed: the core is closed to new content, not to its words.

- **Where lines live.** A part's lines are in `src/emberdeep/<part>.lines.json` beside it (`94-tips.lines.json`): `{ "lines", "notes", "max", "names", "brief" }`.
  The build puts every part's file in the page's block by itself, and so does `new-character.mjs --test` in its test pages; the play file's head carries only the parts its `<!-- @play-lines -->` names (the quarter's and the door's).
  Edit only your own parts' lines files.
  A line lives in one file: what another part owns (a skill's name, a monster's), read from its data (`S.name`), not by its id.
- **Ids** say where a line shows: lower case letters, digits and `_`, in parts joined by dots (`^[a-z0-9_]+(\.[a-z0-9_]+)*$`).
  Write them out whole in the code wherever you can (`TX('tip.roll.dodge')`), so the check sees them; an id built as it runs (`'skill.' + id + '.name'`) is checked as a pattern only.
  A key in camelCase takes its snake form in an id (STATS' `lifePct` is `stat.life_pct.name`).
  - A registered thing's words: `<kind>.<id>.<field>`, in the lines file of the part that `def()`s it.
    Registry ids are unique, so two parts never make the same line: `skill.cleave.name`, `skill.cleave.desc`, `skill.blade.rune.rend.name`; `passive.<id>.name`; `monster.husk.name`; `affix.hasted.name` (an elite's);
    `boss.cinderking.name`, `pattern.slam.name`; `item.base.longsword.name`, `item.affix.<id>.name_1` (its tiers' names), `item.power.thunderstruck.name`, `item.unique.<id>.name`;
    `mech.gale.title` (a planned depth's name is its mechanic's title), `mech.gale.adj`; `theme.forge.noun_1`, `layout.islands.name`; `character.codex.name`;
    `town.harrow.title`, `town.harrow.line_1` (its talk), `town.harrow.hi_1`, `town.harrow.bye_1`; `element.fire.name`, `status.burn.name`, `stat.life.name`, `song.town.name`.
  - Everything else takes the area of the part that shows it, and no other part uses that area: `00-core` core; `05-elements` element, status; `10-combat` combat; `15-stats` stat, stats;
    `18-characters` character, characters; `20-hero` hero; `21-codex` codex; `22-char-dan` dan; `23-executions` execution; `23b-throw` hurl; `24-moves` move; `25-skills-core` slot; `26-skills-melee` melee;
    `28-progression` tree (passives, P), skills (the skills panel, K); `29-codex-skills` codex_skills; `30-monsters-core` monsters; `31-monsters` bestiary; `32-wardens` warden; `33-beasts` beast; `33a-at-rest` rest; `35-bosses-core` bosses;
    `36-bosses` arena; `40-loot-core` item (rarity, slot, grade, deep, name), loot; `41-loot` pickup; `42-inventory` bag, smith, vendor, mystic, stash; `45-mechanics-core` mechanics; `48a-hands-a` light; `48c-room-book` chamber; `48d-gates` gate; `50-levels-core` depth;
    `53-scenes` room; `54-treasure` treasure; `54b-altars` altar; `54c-braziers` brazier; `54c-hound` hound; `54d-banner` banner; `54e-lost` delver; `54e-scenes` rescue; `54f-delvers` escort; `54g-gifts` and `57f-home` kept;
    `55-town-core` npc; `56-town` town; `56a-animals` animals; `56b-town-life` home; `57-quarter` quarter; `57b-tavern` tavern; `57c-arm` arm; `57d-forge` forge; `57e-trophies` prize; `60-ui-core` hud, ui, pause, death, waystone, card; `60a-rows` rows;
    `61-controls` controls, action (the engine reads `action.<action>` itself for its controls screen and touch buttons); `63-character-menu` chooser; `64-menu` menu;
    `85-join` join (the lobby, a player's card, his pause's way out, his Controls page); `86-party` and `86a-friends` party; `87-versus` versus; `89-feelings` feel; `90-scenes` title, scene; `91-reel` moment (a moment's goal and progress:
    `moment.<id with _>.goal`); `92-gallery` gallery; `93-autopilot` autopilot; `93-door` door; `93-playground` playground; `95-perf` perf; `96-hero-manners` manners; `97-rumble` rumble; `98-hub-card` lineup; `98-net` net; `98-hub` round;
    `99-start` start.
  - A tip, wherever it is: `tip.<its id>.<what it says>` (its own id is a save key: `'lot:bag'` is `tip.lot_bag.*`).
  - A list's items: `<field>_<n>`, from 1 (`town.pip.line_3`, as the quarter's `quarter.wren.hi_1`). A sentence for one device ends `.mouse`, `.pad` or `.touch` (`tip.points.touch`).
  - **Stable**: an id once merged keeps its meaning. New words that mean something else take a new id; a line no longer shown goes.
- **Showing a line**: `TX(id, values)` (00-core.js) is `E.t(id, values)` with its `{key:action}` tags left for `keyText` (61-controls.js) to fill as it is drawn, for the device in use then.
  No English fallback in the code: the English is written once, in the lines file; a missing id shows as the id, and `ed-words --ids` fails.
  (The quarter's `QW(id, values, english)` predates this and keeps its fallbacks; the check holds each to its line.)
  `E.t` directly only for an `engine.*` or `labs.*` line.
  - A registered spec takes its words where it is `def()`ed: `def('skills', 'cleave', { name: TX('skill.cleave.name'), desc: TX('skill.cleave.desc'), ... })`.
    The language is fixed for the page's life (choosing another restarts the page), so everything that reads `S.name` keeps working.
    Keep the spec's shape: a field that is text stays text, a function (a skill's `desc(rank, rune)`) returns the line with its numbers as values: `desc: rank => TX('skill.cleave.desc', { dmg: pct(150 + 20 * rank) })`.
    Whole sentences shown one after another may be lines joined by a space.
    A helper that defines many (`W`, `AR` in 40-loot-core.js) may build the id: `name: TX('item.base.' + id + '.name')`.
  - Text built once and kept (a prompt in `L0.uses`, a label, a notice) is built the same way. Never put it in a save.
- **Whole sentences with `{blanks}`**, never glued: `'Depth ' + d + ', is it? Then you need better than tin.'` becomes `"town.harrow.depth": "Depth {depth}, is it? Then you need better than tin."`,
  shown by `TX('town.harrow.depth', { depth: NUM(d) })`.
  Name a blank for what it holds.
  A notice of several sentences is several lines: `TXS(['scene.cleared', { depth: NUM(d), time }], 'scene.cleared.best')` joins them as the notice feed's segments (`  •  `).
  A prompt is `'{key:interact} ' + TX('town.use.trade')`: the key, then a line saying what it does (`promptText` draws `[E] Trade`), with `verb:` a line of one short word for the touch Use button.
- **Plural forms** on `{count}`, given as a number: `"bag.left": { "one": "{count} slot left", "other": "{count} slots left" }` and `TX('bag.left', { count: n })`;
  `one` and `other` always, even where one never shows (52in1's checker refuses an English line without both); add `"zero"` for none where it reads better.
  A line that only shows a number (`"hud.depth": "Depth {depth}"`) is plain.
  Two counted things, two lines. Ordinals: a line for each (`quarter.wren.nth_1`), or the plain number.
- **Controls** are `{key:action}` in the line (an action of `INPUT`, 00-core.js, or of a part's own key map, an object literal named `..._INPUT` or `..._KEYS`:
  the playground's, whose versions have keys of their own), never a key's name ("Press Space", "(E)"): `"tip.roll.dodge": "Dodge ({key:dodge}) to roll through attacks"`.
  In brackets, `({key:x})` (or full-width, `（{key:x}）`, as Chinese and Japanese write them) leaves with its brackets where the device has nothing for it.
  A sentence for one device is a line of its own ending `.mouse`, `.pad` or `.touch`; `TXS` puts the device's mark before it (`{touch}`), so the notice shows it on that device only:
  `TXS('tip.filter.hidden', 'tip.filter.hold', 'tip.filter.touch')`.
  Notices, prompts and tooltips fill the tags as they draw; text with a tag that you draw yourself (`E.font.text`) goes through `keyText(s)` first.
- **Numbers** in the player's language: an amount through `fmt(n)` (12.3K; 12,3K in German), a percentage through `pct(v)` (12%, 12 %, %12), a number that names a depth,
  a level or a rank through `NUM(n)` (never grouped: Depth 1200), a `{count}` as a number (E.t formats it).
  No `toFixed` or `+ '%'` in what a player reads.
  A signed value is one blank with its sign in the value the code passes, never a sign before a blank or a digit in the line:
  `"{armor} Armor"` with `armor: '+' + NUM(n)`, not `"+{armor} Armor"` or `"+4% attack speed"` (right to left E.t's runs take a sign into its value, but a value filled after E.t, TXCAPS's, stays apart,
  and a translation may write it apart); a counted line whose number shows signed takes both, `{ count: n, points: '+' + E.lang.num(n) }` for `"{points} skill points"`.
  A number in a new or changed description is a blank filled from the rule's own constant (`LOT_FRENZY` in 41-loot.js, `CX_SURGE` in 40-loot-core.js), so the words keep to the rule.
  A signed number the code draws by itself (a floating `+12`, a cell of the death panel) goes through `ISO`.
  Lists: `E.lang.list(names)` ("Pip, Vex and Lynx"; `{ type: 'unit', style: 'short' }` for "Molten, Howling"); sorting names: `E.lang.compare`.
- **Capitals**: write a line as it reads in a sentence, and let the code set it in capitals where the screen shows capitals: `CAPS(TX(id))`, never `.toUpperCase()` on words (Turkish i is İ;
  CAPS leaves the `{tags}` as they are).
  `CAPS(TXS('tip.roll.dodge', 'tip.roll.time'))` shows `DODGE ({key:dodge}) TO ROLL THROUGH ATTACKS  •  ROLL JUST AS A BLOW LANDS AND TIME SLOWS`, as before.
  A value that keeps its own letters in a line set in capitals (an item's name, a key's label, fmt's units: 4.1Qa) is filled after the capitals: `TXCAPS('hud.gold', null, { gold: fmt(n) })` (00-core.js).
- **Names built from parts** (an item's name, a composed depth, the deep's made-up affix and grade words) are whole patterns, each part a line with a note saying what it joins:
  `"item.name.affixed": "{prefix} {base} {suffix}"`, `"item.name.graded": "{grade} {base}"`, `"depth.name.composed": "The {adjectives} {noun}"` (`{adjectives}`:
  `E.lang.list` of `mech.<id>.adj` lines, `{ type: 'unit', style: 'short' }`).
  Never cut words out of a line (its last word, its first letters): a lair's name is a line of its own.
  An item keeps its parts' ids and its rolls, never its name; its name is made when it is shown (an old save's English name is rebuilt from its parts).
- **Notes** for a line that needs context: where it shows, who speaks and to whom, what each blank holds, and for a line of one or two words what it is (a button, a stat, an order, a thing).
  The townsfolk's voices and the hero are in the brief (00-core.lines.json); a talk line's note names its speaker.
  **max** for a line with little room (a HUD label, a button, a touch button, a sign): its width in letters (a Chinese, Japanese or Korean character counts two), no narrower than the English;
  the test language en-XA pads the line to it.
- **Room**: lay text out with `E.font.width`, `E.font.wrap` and `E.font.lineHeight()`, never by counting characters (`label.length > 34`, `.slice(0, 33) + '…'`) or fixed pixels a row; a box grows with its text.
  The HUD and the windows were laid out in the pixel font's rows; 60-ui-core.js has what keeps them right where the letters are taller (`E.lang.big`: Chinese, Arabic) and English exactly as it was:
  `UI_lh(n)` a step of n pixels between rows, `UI_bh(n)` a box n tall round a row, `UI_ty(y, h)` a row in the middle of a box, `UI_up` and `UI_mid` a row's growth and half of it (to keep its foot or its middle),
  `UI_nm(s)` a number kept in its English place; `UI_rtl(x, w)` starts a row the game wrapped itself (`E.font.wrap`) at its box's right edge in a right-to-left language,
  `UI_col(k, n)` is the column the k-th of n things side by side stands in (the first at the right there: the title's two columns of buttons), and `UI_hintRows` puts a line of hints on as many rows as it needs.
  Never drop a wrap's rows (`.slice(0, 2)` or `.slice(-n)`) or cut a line with '..': a box too short for its text grows, or where it can't (a window on a 240-pixel screen) what it holds scrolls in it (the skills page:
  the wheel, a drag, its bar) or rolls through it (a tooltip taller than the screen: 41-loot.js `LOT_tipRoll`).
  Right to left, a value with its sign or its `%`, keys written together (WASD) and a count over a count (`3 / 10`) stay one run:
  `ISO` round the whole of a value the code builds, `ISO_RUN` for isolated values side by side (E.t's own fill keeps them so: `LANG_RUNS`, section 6b).
  Talk goes through `E.Dialog` (90-scenes.js `talk`), which types whole letters at the original line's pace.
  HTML (Settings, 64-menu.js) takes a line by `textContent`, never `innerHTML`, with `el.dir = E.lang.dir`.
- **What a screen owes the three test languages** (resting since D261, the owner's word: no translation work until he starts it, so no screen is laid out or mended for these three,
  and the suite that held them to it is in git: `git show d7663b5:tools/ed-lang-test.mjs`.
  What follows is what the debt is when he does) (`en-XA` longer, `zh-XC` taller, `ar-XB` right to left):
  every word whole, in its box and over no other, in each of them, at a laptop's size, a TV's and a phone's either way up, with English unchanged.
  That suite walks the game and holds each screen it reads to this: a new screen, or a new state of one, goes into its list (`SCREENS`, the walk; `TOGETHER`, the pages of playing together and of 52in1's rounds).
  Where words take more room than English's, the screen finds it in this order: the gaps close, a list goes into a second column, a page holds fewer lines (more pages), what scrolls scrolls;
  never a cut line, a smaller font or a dropped row.
  A line of numbers alone keeps the pixel font's step in every language with its digits (`LOT_readAt`, the bag's readout).
  - *Under a panel*: a word of the HUD is drawn with `UI_say`, which leaves it out whole while an open panel would cover part of it (`UI_cut` asks it of a box, which goes with its words):
    no word shows half under a panel, or as a sliver past its edge (D246).
    Pictures (an orb, a slot, the minimap) may stand half under one.
  - *Right to left*: things side by side start at the right (`UI_col`); a line of a name and its value has the name at the right and the value at the left (the character sheet, the death panel's numbers,
    versus' result); an arrow in a line that leads on or back turns with it (`UI_ON`, `UI_BACK`), one that names a key or a place on the screen does not.
    The panels themselves are not mirrored (the doll, the tabs, the orbs stay where they are).
  - *A tooltip* keeps clear of a touch bar's Back (41-loot.js `LOT_drawTip`).
  - *At the top in the middle* stand versus' clock and scores or a 52in1 round's clock and seats, and the level card under them: `HUD_tops()` says how far down they reach where the letters are taller.
    A part of the HUD drawn outside `drawHUD` goes through `HUD_pass`, so the test knows its words for the HUD's.
- **Names and the brief**: `names` lists proper names as written (Harrow, Emberhold, Codex); a part adds the names it brings to its own file's `names`.
  The brief is 00-core.lines.json's; a part adds a short paragraph in its own file's `brief` only where its lines need more than notes (how item names are built).
  A name on the list is a line too wherever it is read (HARROW over his head, EMBERHOLD on the HUD: in another alphabet it is spelled by sound, as in the talk);
  only the game's title drawn as its logo (EMBERDEEP) and a name painted into the scenery (the road sign) stay in the code, marked.
- **What stays out**: `01-tune.js` and `62-developer.js` whole (the developer's tuning and tools pages: English, no lines files), but for what a player's own switches show from there (the Graphics page's overlays:
  their words are 64-menu's lines) and the Tuning pages' names in Settings' list (`menu.tuning.*`); developer text a player can reach is a line under `dev.` (the Gallery's Objects reel,
  a catalogue of the engine's asset store: `dev.gallery.object`; its Clips reel, the line that plays a clip:
  `dev.gallery.clip`, the clips' own names and descriptions left as their sets write them), which translation skips (AI Hub Languages, Developer text);
  debug and console text, `E.warn`, `game.fail`, thrown errors, a report for a character's maker (`checkRig`'s problems); ids, save keys, tip ids, event, sound, action and clip names, CSS and colours;
  the units of big numbers (K, M, B).
  A literal the tool reads as words but isn't: a comment holding `not words` passes over its line (`// (not words: a clip's name)`), or `/* not words */` right after one literal passes over it alone.
- **Saves** keep ids and numbers, never a sentence. **Code never reads shown words** to learn something (a regex for `LEVEL 5` in a notice, a tooltip's `Name:` head): it passes the data along with the text.
- **The tool**: `node tools/ed-words.mjs --files <yours>` lists the English left in those parts (each literal's line, what it feeds, its text), `--total` counts them a file, `--strict` fails while any remain;
  `node tools/ed-words.mjs --ids` checks that the lines files and the code agree (every id a line, every line used, ids well formed, plural forms, `{key:action}` an action, a `max` no narrower than its English,
  and nothing turned round right to left: each line as E.t draws it in ar-XB, and as written, held to `flips` in tools/lines.mjs);
  while others convert their parts at the same time, the problems that name your files are yours.
  A part is done when `--strict --files` and `--ids` pass, `node tools/ed-syntax.mjs` passes, its English shows exactly as before,
  and after a build `node tools/lines.mjs examples/emberdeep.html --check` passes and `?lang=en-XA` shows its words in brackets.

## The language (registries)

Register every part with `def(kind, id, spec)`. The kinds, with each spec documented at the top of the file that uses it:

| kind | spec lives in | ids that are CONTRACTUAL (others are free) |
|---|---|---|
| `skills` | 25-skills-core.js | core: `blade`, `ember` |
| `archetypes` | 30-monsters-core.js | core: `husk skeleton knight slime wisp` |
| `ai` | 30-monsters-core.js | core: `melee pouncer orb boss` |
| `foeActs` (what has hold of a monster's body), `foeWears` (a row of what it wears) | 30-foe-acts.js (Hands: a foe's body) | `finished held thrown launched floored rising`, `bound` (48a-hands-a.js), `fingers totters caged` (48b-hands-b.js), `spent toppled last clings` (35a-boss-rides.js), `reeling collared grabbed aloft hurled` (23-executions.js, 23b-throw.js), `rests startles called` (33a-at-rest.js), `hugs dazed ridden sinks` (34a-holds.js), `abed throned bends smiths guards` (48c-room-book.js), `dogged baits` (54c-hound.js), `DLV_snatch` (54f-delvers.js); `stagger launched_up blow own act`, `ails` (30-foe-ails.js) |
| `holds` (how a foe takes hold of a hero), `mounts` (whose back he can climb) | 34a-holds.js (Hands: holds and rides) | `hug`, `jaws` (35b-giants.js); `brute`, and each boss of `giants` |
| `giants` (what a boss is in being brought down) | 35a-boss-rides.js (Hands: a boss brought down) | `cinderking broodmother wyrm`, and by its body `boneking colossus fleshtitan reaver` |
| `finishers` (the ways a foe near its end is felled) | 23-executions.js is the manual, 23a-finishers.js has them (Hands: finishers and the throw) | the number a finisher travels by is its place there: append |
| `affixes` (elite monster affixes) | 30-monsters-core.js | core: `hasted stoneskin vampiric` |
| `bosses` | 35-bosses-core.js | `cinderking` (depth 5), `broodmother` (10), `wyrm` (15) |
| `patterns` (boss attack verbs) | 35-bosses-core.js | core: `slam charge nova summon cleave` |
| `itemBases`, `itemAffixes`, `powers`, `uniques` | 40-loot-core.js | |
| `mechanics` | 45-mechanics-core.js | see the PLAN below |
| `rooms` (a room made by hand: its rows of letters, and its page of the book), `deeds` (what a sealed door asks for, by the depth's element) | 48-rooms.js, 48c-room-book.js; 48d-gates.js (Hands: rooms and gates) | `ring cell gibbet vault barracks throne idol cellar library gap smithy`; `wards chasm gale magma ice brood pylons timewell webs dark bloodrush launch flood quake` |
| `placers` (what stands in a depth for hands), `shows` (what a show's autopilot does with it) | 17-hands.js (Hands: what a depth holds) | `runes nests pylons lanterns brands sluices`, `light` (48a-hands-a.js); `rest` (33a-at-rest.js), `crossings` (48f-ways.js), `weights timber gears` (48e-heavy and its companions) |
| `rests` (how one of a pack rests), `camps` (how a pack of them does) | 33a-at-rest.js (Hands: packs at rest) | `tells hears drinks plays bets gnaws sleeps dozes slumps warms looks prays watch puddles hangs`; `fire beds cards wall heap vigil roost` |
| `scents` (what his hound has the wind of) | 54c-hound.js (Hands: beasts) | `chests cracks biters diggers packs` |
| `themes` | 50-levels-core.js | see the PLAN below |
| `layouts` | 50-levels-core.js, 52-layouts.js (Shapes) | `halls` (core), `islands`, `caves`, `arena`, `ring`, `galleries line works nave locks` |
| `npcs` | 55-town-core.js | `waykeeper` (core) |
| `characters` (playable heroes) | 18-characters.js (recipe: `docs/CHARACTERS.md`) | `wanderer` (core), `codex` (21-codex.js), `dan` (22-char-dan.js) |
| `moves` (what a body does that is no walk, blow or cast) | 18-characters.js | (Hands: one row a move, below) |
| `dodges` (what a roll becomes where he is) | 24b-step-and-blade.js | `wall_flip vault slide step_back` (Hands: the step and the blade) |
| `leftArm` (what may want the Wanderer's left arm) | 20-hero.js | `flask`, `wound`, `light` (48a-hands-a.js) |
| `landings` (how a theme lands who falls into it) | 58-way-down.js | a theme's own id |
| `songs` | 70-audio.js | core: `town deep deep2 title`; `fair` (72-music.js), the playground's |
| `scene` (one word: the plan's call 6) | 91-attract.js runs them, 91-reel.js holds them | a clip's id once published (a filming tool files its takes under it), in the order the loop plays them: Part G appends; a moment's id is its `hub:moment` tag's (the head lists them in this order) |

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
| 4 | `gale` | The Howling Galleries | ruins | galleries | |
| 5 | `magma` | The Molten Throne | forge | arena | cinderking |
| 6 | `ice` | The Rime Deep | frost | caves | |
| 7 | `brood` | The Brood Warrens | fungal | caves | |
| 8 | `pylons` | The Stormglass Mines | mine | line | |
| 9 | `timewell` | The Stilled Clockworks | clockwork | works | |
| 10 | `webs` | The Webbed Lair | fungal | arena | broodmother |
| 11 | `dark` | The Lightless Maw | abyss | caves | |
| 12 | `bloodrush` | The Crimson Rush | ossuary | nave | |
| 13 | `launch` | The Leaping Spires | sky | islands | |
| 14 | `flood` | The Drowned Aqueduct | aqueduct | locks | |
| 15 | `quake` | The Shuddering Descent | cavern | arena | wyrm |

**Level names** (`levelName`, 50-levels-core.js) always name the new element.
A planned depth takes its mechanic's `title`.
A boss depth weaves the element into the boss's lair, a whole line for each pair (`depth.lair.<mechanic>_<boss>`: the Brood Mother's Lair with webs is 'The Webbed Lair'; a pair without one takes the mechanic's `title`);
the boss's own name is on its wake card.

Past depth 15, `recipe()` composes each depth:
- a random theme, recolored by `L.hue` (a recolor never brightens a material; a theme with `pale: k` also dims by k when it turns);
- a random layout;
- a NEW combination of mechanics (`comboAt(depth)`), at this pace:
  - depths 16-30: pairs;
  - 31-60: a triple one depth in three; 61-100: two in three;
  - 101-200: a quad one depth in three; 201 on: two in three;
  - a boss depth keeps one element fewer than its neighbours (never under two), so the boss is the show;
  - within a size every combination comes once, and each depth takes the one whose elements were seen least recently, so all fifteen keep turning up. A size that runs dry (quads, past depth ~2000) draws random ones;
  - why this pace: every element is freshly learned at 15, so pairs come first while each is still being mastered;
    each bigger size then arrives as an occasional spike before it becomes the norm, so the climb in complexity is felt every few depths without a wall (the old order, every pair before any triple,
    kept it flat at two until depth 120 and left the last elements out of play until then);
- the name: every element's `adj`, newest first, on a place noun from the theme's `nouns`: 'The Molten, Howling Crypts' (`depth.name.composed`; a theme's nouns hold no mechanic's adjective, like 'Sundered Halls':
  a rule for whoever writes them, since the code reads no words);
- a composed boss every 5th depth, built from patterns.

Mechanics, themes, archetypes, affixes, patterns and powers must therefore work in ANY combination: with each other, in any theme, at any depth and in any layout. Missing ids fall back gracefully.

### Shapes (52-layouts.js, 52a-shapes.js)

Each planned depth past the second has a shape drawn round its element, so that the element's verb is the way through; past the plan any of them meets any element.
Halls are the first two depths' (and one draw in nine of the rest). What a shape is for, and what must stay true of it (`tools/hands/shapes.mjs` reads them off many levels, `shapes-play.mjs` plays them):

| layout | what it is | the way through |
|---|---|---|
| `galleries` | four long halls that pass a round well, each on its own side, a chamber between each two | the first wind carries him from the landing to the well, the next, rising as that one sets him down, on to the waystone; aisles and niches lie out of it |
| `line` | one ring of rails through every room, a second track across it through a cavern, two spurs to vaults | a cart stands at the station by the landing: once round in some twelve seconds, past the waystone at half way, and there it stands again |
| `works` | three great gears tooth in tooth, a ring of still floor round each, dials off them | they carry whoever stands on them: round an axle one side flings him on, the other holds him back. The first has no foes on it: there he learns it |
| `nave` | three or four bays between pillars, a crossing with two arms, choir and apse; aisles and chapels beside | a straight run for a streak, thicker with foes toward the altar; with each kill two more lamps of the hall flare up before him, and a pipe of the organ at its end |
| `locks` | four chambers in a line, a canal with a mill wheel between each two; one of the first two has no bridge, and a walk with rooms of its own goes round it | dry-shod by the walk, past somebody and what somebody hid; or straight on, some thirty steps shorter: swimming, or once the water is out |
| `islands` | as they were, and one long bridge over a gulf | it goes down behind whoever has run over it, with whoever is after him; the rest of the level holds together without it |
| `caves` | as they were, one great cavern in the middle, and pockets with a camp, a hoard or somebody in each | through the heart: a frozen lake, the brood's nests, a ring of lamps that light one another |

- **A plan.** `gen` may return `plan` beside its rooms: what the shape knows and its rooms cannot say (winds, wells, canals, rails, gears...). It is `L.plan` (`{}` without one). A mechanic asks it first and has its own way where it says nothing;
  the words are in the head of 52-layouts.js. A room may say `thick` (how thick its packs lie), `lit` (where its lights stand) and `whole` (no hole is broken into it).
- **A shape of your own:** draw it one way up on a sheet (`WLD_sheet`: `box`, `round`, `way`, `room`, `fits`) and hand it over turned (`WLD_turned(S, R.int(0, 7))`). The way on foot from the landing to the waystone is always open, no room is cut off,
  and every theme and every element must still find room: `rooms[0]` the landing, chambers of eight cells and more, `rooms.extra` for what is no room.
- **The landing is quiet** in the five (`plan.calm`, a dozen cells; `WLD_calm`): whoever would see him as he lands is set down elsewhere in his room. He has the depth's title over his picture for six seconds.
- **A pocket** (`rooms.extra`, kind `pocket`, with `ix iy ir mouth holds`) always holds something: a pack (`den`), or what `SCN_pocket` (53-scenes.js) lays across from its mouth, a camp or a hoard, and the depth's chests go to a hoard first after the one that
  must be seen from the way (54-treasure.js). It has a light of its own. A dead end is worth a look, in every shape that has one.
- **A floor that is not to be built on** (`WLD_bare`): a gear, a shape's rails. Whoever sets something down by a spot of his own asks it. What still stands so near the rails that a cart is stopped is moved aside as the level is built (`WLD_clears`).
- **Turning floors** (`WLD_wheel`): `u.drift` round the middle, feet on the ground alone; idle foes, the slain and what lies there go round with it. `TUNE.gearSpeed`.
  - **A bar in each hub** (`48e-heavy-gears.js`, placer `gears`). The middle drum takes four clear cells in the time well. The three wheels mesh, so one player at any hub winds the whole train. Come at a bar from one side or the other, or push along its turn when taking hold.
    Gold arrows promise more speed, blue arrows a reversal. Tap for a shove or hold to walk the ratchet round. Let go to coast. Run the last steps by pushing in any direction and the gear flings the pack along the tangent. Only the gear under his hands can do it, so the empty first one leaves him a fight to try it in.
  - In profile the bars cross on one line. Draw the teeth below them from the wheel’s own count and phase so he can still see which way it turns.
  - Feet on a quick wheel take the chord, even in stilled time. Friends keep their own footing and dodge. Foes fly by `flingFoe` and whatever they hit is the driver's doing. The host owns that flight. The train sends one record with its advance and speed, three shaft angles and a kick count.
    No bars for a race or versus, the bots leave them alone, and the old floor stands with the moves or placers off. Knobs in Shapes are `gearWind` and `gearThrow`. Checks live in `tools/hands/gears.mjs` and `gears-wire.mjs`, with pictures in the `gears` film.
- `halls` never draws one number more or less: its levels are known to players, and newcomers are staged on two of them.

### Words a mechanic and a theme carry
- A mechanic: `name`, `title` (its level name when introduced), `adj` + `noun` (composed names), `tip` (the rule and the exploit:
  its card and HUD icon), and for combination cards `brief` (its rule in about 40 characters), `lure` ('into a rune circle': where to bring a pack), `act` ('strike a keg':
  how to finish it there), `move` ('Knock packs down a wind lane': a mechanic that carries foes), `zone` ('rune circles': a place to fight inside).
- A theme: `nouns` (the place in composed names), `pale: .9` (a pale theme dims when a deep level recolors it), `lightR` / `lightI` (its braziers' light radius and intensity, default 124 and 1.25:
  a pale theme keeps them lower, or fights bleach its floor white). How it lands a hero is `def('landings', <its id>, ...)` (58-way-down.js); without one, as the crypt does.

### Hands: what a depth holds

What a part puts into a depth for hands to find (a chest, a crank, a lantern, a cart, a bridge that falls, somebody lost) goes through `17-hands.js`; its header is the manual, and `tools/hands/sample.js` a whole small part to copy.

- **Placing:** `def('placers', id, { place(L, R), start(L, back), dressed, last, proving, vs })`.
  `place` runs once as the depth is built, from a random stream of its own, and only where `mayPlace(id)` lets it: not with the moves off, in a race's round, nor in a clip or a moment whose spec does not ask for it (`hands: ['chests']`).
  The packs at rest and the crossings go after the first pass with `last: true`. A second pass after both (`last: 2`) leaves a choice of banks for a pillar without moving the wall or rings that were there already.
  A prop it makes real is hidden (`p.hidden`) and a thing put in its place, never taken out of `L.props`.
  Whatever waits for something to happen puts its `'level'` listeners on in `start`, which is told again when he comes back through the town portal; `levelStart` is not.
- **Cost on entry.** These searches run in one frame. The hound counts open floor once and groups the crowd by squares of five cells, keeping the original order within each. Even a foe behind a wall counts for two fifths of its weight. Stop testing sight as soon as the place cannot win.
  The sluice searches from the west or north bank to the other, stopping there. On a flat map all the crossings share one picture of the floor. Keep the engine’s field when a step, slope or solid could change the walk.
  Bound distances before measuring them. Keep the same ties, down to the order of points along the path. See `tools/hands/banks.mjs` for the searches and `levels.mjs` for where everything stands.
- **A use** is something the use button works: `addUse(L, { thing, text, verb, can(h), press(h), hold: { secs, tick, done }, rank, fight })`; `u.dead = true` takes it away.
  Set `saysHold` on an order that already says to hold. The reminder after a short tap will leave it alone.
  A hero sees one offer at a time. Within `PTY_REACH` the fallen friend comes first, unless the stick or the cursor points at a foe that can be had. The press takes that very foe, even with another nearer.
  Without a direction the friend still has the button during a swing and in the .4 seconds after a foe slips away. A press already held to raise the friend stays theirs.
  Then come what he holds, an item, a keg, a rope. In a fight those come as ever. Of a depth's own uses only one with `fight: true` is offered, even in the midst of his own swings and casts.
  One whose `first(h)` says that it is worth more to him than any one foe (a rune circle with a crowd in it) comes before all of these. A use may have a word and no line: the press does it, and a touch screen's button says it.
  It is his from the press on, and `can` is asked again then and while he holds, so what opens once opens once, whoever presses with him.
  So no part of a depth sets a prompt or reads the key itself. The rule for all of them: a tap does it, a hold takes it in hand, letting go throws it.
- **Holding:** `holdUse(h, u, o)` goes on while the button is down and is over at a blow, a roll, a strike, a fall, out of reach and as the place is left; what he has done can stay on the thing (`keep`) and run back (`back`).
  `tapOrHold(h, { beat, tap, hold })` begins both on the press. A hold begins on a fresh press under its own prompt, never on a key that is still down from something else.
- **Floor that changes in play:** `changeFloor(L, cells, o)` sets several cells at once and tells everybody (paths, the themes' cliffs, the minimap; BUS `floor`).
  It refuses, with nothing changed, where the way down or a hero would be cut off, and while one stands in the doorway of a gate that would shut (he may come out of it on either side); `tryFloor` asks for all that may ever fall, together.
  What falls bit by bit is laid as the tag `span` (floor to a walker, void to the painter) with a thing that draws it: nothing is drawn anew for it, where a cell repainted or a wall put or opened costs a frame ten to twenty milliseconds.
- **For a shared world** a part files its own things, mechanics, makers, bolts' pictures and allies from its own file: `netFile({ things, mechs, makers, draws, allies, alone, did })`.
  A use needs no more than its thing's record: his own copy begins it at once, the host's hero of him does it (the first of two who press together), and the others see it. One placed as the depth is built and spent (`u.dead`) is told by the level's record; one added in play goes by its thing's.
- **The show** (`h.bot.show`; `?show`, or `--show` for `tools/hub-sim.mjs` and `tools/ed-party-sim.mjs`) presses every use it is offered and walks to those near it, so the suites play what is new
  in a party, in versus, in a split and over a poor network; what it cannot do by itself is a `def('shows', id, { step(h, I, B, dt) })`. No other autopilot touches any of it.
- **An action says by a flag what others need to know of it** (`placed frail slots aims use holds atUse swims arrives felled`: the head of `20-hero.js`), so nobody goes by its name.
  Its `end()` puts back what it took (a blade, a keg, a rope), however it ends, and is called for every hero as a place is left.
- **Tests:** `node tools/ed-hands-test.mjs places uses holds floor filed shows levels` (no browser).
  `tools/hands/levels.txt` is a print of the levels: what a part places shows there as lines of its own, and nothing else may move. `node tools/hands/levels.mjs --write` writes it anew.

### Hands: the light, the tide and the rune

What hands find in the elements of eight depths: `48a-hands-a.js`, its header the manual. In any theme, layout and pair of mechanics; none of it with the moves off, in a race's round or in versus.
A clip asks for it by name (`hands: ['runes', 'nests', 'pylons', 'lanterns', 'brands', 'sluices', 'gale']`). Its signs are drawn in the world: a blade of light over the place that wants one (`HNA_ghost`), a spark that runs up what can be taken (`HNA_spark`).

- **The blade driven in** (`HNA_drive(h, D)`: one action for all three, tapped or held up while it gathers). The sign over the place goes into his hands (`HNA_lightBlade`): a sword of light along his own blade, to the sky while he holds it up.
  - A rune circle (`runes`): whoever stands round it (`HNA_holdsTo`: 1.2 of its width past its rim, the knob `runePull`) is on his knees from the press on (the foe act `bound`), drawn in, and a third of a second later thrown off it.
    He may spring into it from 60 off its rim: on the stage chosen for newcomers a pack is dead a second and a half after he meets it, and the first offer has to last that long. The circle is spent (`w.spent`, seconds) and gives nobody
    anything until its light has gone round it once. What the blade took from the lot of them stands there in one number, on every copy of a shared world (`HNA_runeSum`).
  - A nest (`nests`) bursts if it gapes, its brood with it; shut it takes a heavy blow. A charged pylon (`pylons`) gives up all it has through the floor, and each charged one it is linked to after it.
- **The light in his left hand** (`HNA_light`, a thing with its home: a lantern's post or a fire): `lanterns` in the dark, `brands` in every brazier, drum and torch of warm light, from the first depth on
  (where one fire stands where he sets out and one where the first pack meets him, in reach of the way: `HNA_firstFires`).
  It is no action: he runs, rolls, strikes and casts with it (`h.HNA_l`, the row `light` of his left arm). Its light is a light like any other, so what comes into it is Exposed where the dark says so.
  A tap sets it down, held and let go it is thrown and burns where it breaks; a heavy blow knocks it from him. What a flame touches is lit: a cold lantern, a keg, a web, and any thing with a `kindle(h)` of its own.
- **The gust ridden**: `HNA_gale(h, angle, push)` says whether a roll may be a ride and where to, `HNA_ride(h, plan)` rides it; a row of the dodges' table where the game has one, else begun by the roll itself.
  Where it would carry him the wind lifts off the floor at his feet, in the blue the chasm has for a leap. He lands on a knee and a fist, drawn over those he comes down among (`h.drawBias`).
- **The sluice** (`sluices`): a wheel by each canal of eight cells or more, and where none of those lies near the way, by the best of the shorter ones; of the places along a canal the one nearest the way. Wound to the end the canal and the shallows along it run dry (floor tag `bed`), the tide goes out (`MKB_fl.want`), and what lay there can be had; a kick lets the water in as a wave.
  It stands where he who works it is before it as a player looks, on open floor, off the way and off the place where he would swim over (`HNA_crossings`). The wheel is worked by the engine's word `winch` where the engine has it (`HNA_wheelWord`), else by two hands told points on its rim.
- **Tests:** `node tools/ed-hands-test.mjs light-rune light-order light-drive light-lantern light-brand light-gale light-sluice light-net` (no browser). To look at it: `node tools/move-film.mjs light`.
### Hands: treasure

Whatever a depth draws that looks as if it held something answers (`54-treasure.js`, `54a-mimic.js`, `54b-altars.js`; their headers are the manuals). The scenes (53-scenes.js) lay it all out as before; its placers, `dressed`, make it real.

- **Chests.** One to three a depth hold something (`chestLeast`, `chestMost`), ajar and lit from within: the scenes' own trunks that lie off the way first, else one of ours beside it.
  At depth 1 the first stands three cells from where he lands. The minimap marks one once its cell is seen, and the depth's last line says how many he opened.
  - *One roll a chest.* `TRS_deal` gives the first chest of depths 1 and 2 a plain lid. For the rest, read one roll against the shares in order, barred, cursed and mimic, skipping kinds still to come.
    A repeat gives a plain chest. Even at 1 a slider can put its kind on only one chest a depth. The knobs describe the draw that places the chest, before an altar can change it.
  - *Two ways in*: any blow, a roll into it, a blast or a thrown body splits it at once; a tap of the use key kicks it open in .3 s. No lid is offered while a foe that knows of him is within 90; a blow opens one all the same.
    A hand gets more out of it: the flask that was in it whole, and a pile of gold more (`chestHand`). Split, the glass is broken, red on the floor, and the coins fly wide.
  - *Four kinds*, told apart before a hand is laid on them (`TRS_KINDS`): plain; barred with iron (his hands do nothing, and it holds more: three blows take its irons, and with the last its lid springs open by itself; one keg or body splits it);
    cursed, violet in the seam, from depth 2 (it opens at once, holds more still, and champions with their own come up out of the floor round him); one that bites, from depth 3.
  - *One that bites* breathes: every four seconds its lid lifts a finger's breadth. Struck first it is dazed for two seconds and gives up all it ate; reached into, it has his boot for half a second, throws him on his back and comes hopping after him.
    The monster is the archetype `mimic` (`noPack`: it comes of a chest alone), its body the chest's own shape with teeth. Its tongue hauls him in from up to 92 off, right before its jaws; a roll tears him loose, and it reels.
  - *What leaps out* is each hero's own share, by the call the boss's chest uses (`BOS_spray(C, h, { items, first, boost, heap, piles, flask, far })`, 36-bosses.js). The depth's title goes where it would lie over it.
  - *Its light* has one strength and breathes by its width: `r.glowDisc` has twenty strengths, and one that goes to and fro between two of them blinks.
- **What breaks.** Every other trunk, and each barrel, crate, pot, urn, bottle, box, stack, table and stool (`TRS_BREAKS`: a prop's name, its pieces, its sound), bursts from blows, blasts, rolls, thrown bodies and anybody knocked through it faster than 118 a second.
  - The prop stays as it was drawn; the thing on it only says where it can be struck. It is never solid, and `soft: true`: a shot breaks it and goes on.
  - About one in four holds a coin, a mote of ember or (seldom) a flask (`breakLoot`). In races, clips and moments they stand too, all of them empty, and move none of the game's numbers.
  - Its pieces are one effect a burst, at most 110 of them at a time whatever goes to pieces at once.
- **The powder keg has a mark** no harmless barrel has: a dark red band edged with light, a skull on it, a smoking stub of fuse (`KEG_mark`, 45-mechanics-core.js), wherever one is drawn.
- **The camp's fire.** Use: down on his heels by it, hands out; his life and his flasks come back within a second, once a fire (`fireHeal`). With the stick held he is up and on; let be, he sits, and friends beside him. Cold ashes catch from his spark first.
- **A great find.** The first legendary or unique he takes in a depth, with no foe on him, goes up over his head in both hands, in its own light, its name under him. He may walk on beneath it, and any press ends it.
- **Altars.** From depth 2 four depths in five have one that answers (`altarOdds`), near the way and mostly in the first half of it: a drawn one or one of its own; every other altar stands dark. It has one boon, in its colour, its sign over it, and the prompt says the boon and its price before he kneels (.8 s).
  It is his until the depth ends, the town portal and back included: a ring at his feet, an icon among his buffs. `TRS_BOONS` has the nine:

  | Boon | What it gives | What it costs |
  |---|---|---|
  | `cinder` | his rolls leave fire, and a flask he finds burns up round him | his flasks |
  | `greed` | every chest holds twice as much | every chest is cursed (offered while one is shut) |
  | `dusk` | foes see him from half as far | so does he: his own light and the place's shrink (`TRS_DUSK`; not in the Lightless Maw) |
  | `burst` | the slain burst | they burn him a little if he stands too near |
  | `storm` | lightning strikes what comes near him | and him, if he stands still in a fight |
  | `thirst` | each he slays heals him | his life drips away, down to a fifth |
  | `toll` | foes spill twice the gold | each blow on him spills his (most of it can be caught again) |
  | `wings` | he rolls without end | his ember comes only by blows |
  | `shade` | a shade of him fights beside him | a third of his life |

  Another part asks `TRS_boon(h, id)`; `TRS_hush(h)` (how far foes see him) is in `AI.aware`, `TRS_dry(h)` (no ember by itself) in the hero's step.
- **To add one:** a kind of chest is a row of `TRS_KINDS` and a shape; a thing that breaks a row of `TRS_BREAKS`; a boon an entry of `TRS_BOONS` with its two lines. `window.__edTreasure` puts any of them before a test or a film.
- **Where they stand:** clear of every lip (whoever is caught there needs the room to come up), out of the lanes people run between the rooms, out of passages under five cells wide, out of a boss's ring (`TRS_way`, `TRS_room`).
  And where they are seen (`TRS_shows`): from the straight way, one chest of each depth at the least; not behind a pillar, a statue or a tent, for the eye of any ground view; not above the landing, where the depth's title hides them for six seconds; the front to the eye (`TRS_eye`).
  A depth's chests are shared out over the thirds of its way.
- **Tests:** `node tools/ed-hands-test.mjs treasure treasure-net breaks mimic altars fires`; films: `node tools/move-film.mjs chest`, `altar`. The numbers are knobs (Settings, Tuning, Loot, Treasure).
### Hands: edges, rails and chains

What hands find in a chasm, a mine, and wherever chains hang: `48b-hands-b.js`, its header the manual. None of it with the moves off, in a race's round or in versus; a clip asks for it by name (`hands: ['bridges', 'fingers', 'carts', 'chains']`).

- **Rope bridges** (`bridges`): about half of a level's bridges over the dark are of rope and plank and may fall. All that may ever fall is tried together, so the waystone and every room are always reached;
  one the way needs drops a lane and keeps a lane. A pack's weight, a slam, a blast, or three blows at a post from the rock bring one down, plank after plank, with whoever is on it, and it groans first;
  a blade swung on it does nothing, and under him alone it creaks and sheds dust. A hero whose plank goes hangs from the lip.
  The long one over a gulf (`plan.causeway`) goes by itself once he is a third of the way over it, always just behind his heels (`HNB_behind`); of several friends it is the last who has it there.
- **Fingers on the edge** (`fingers`): whatever part sends a monster over the side need do nothing. `HNB_catches` is asked in the one place each fall begins, and one with a person's body may catch the lip.
  It falls by itself after two seconds (the fall stays won, paid once); a heel on its fingers or a blow pays more; only a champion or a rare climbs back. One shoved to the brink totters, and any touch sends it over.
  A throw’s protection in a fall ends when a hand catches the stone. An elite that climbs back can be hurt. Taking a portal keeps the grip and its remaining time on this depth. Dropping that action left a live attacker under the floor.
  For a part of your own: `HNB_hang(L, m, to, 'falls' | 'climbs')`, `HNB_loose(m, by)`, and the foe acts `fingers` and `totters` to ask for by name.
- **The ore cart** (`carts`): ridden along the mine's rails (`L._wrd`), through whoever stands on them; he strikes left and right from it (section 30's seat that `fights`), turns it on a turntable, leaps off or is thrown at the end.
  Nothing touches him on it, so one ride is one round: at the station of a ring it brakes and he steps down (`HNB_arrives`), and its brakes cool for three seconds; a push is good for once round, wherever he steers it.
  In a shared world his own copy says where he comes down (`hnb_off`). For whoever leaps off a thing of your own: `HNB_down`, `HNB_touches`, the words `hnbFly` and `hnbSkid`.
- **Chains and cages** (`chains`): he swings round a chain that hangs to his hands, boots out, and flies on boots first as he lets go; a blow at a ring brings a cage down and shuts in whoever lives under it (the foe act `caged`).
- **Tests:** `node tools/ed-hands-test.mjs edge-bridges edge-fingers lip-return edge-carts edge-chains edge-net` (no browser).

### Hands: pillars and silk

The placer `weights` in `48e-heavy.js` runs after the packs have settled and the books and crossings have their places. A press under the sign takes the load. Holding the button works it. A roll, a blow or letting go costs the hold.
It stays out of the opening, races and versus, and respects `?moves=off` and `?place=off`. A staged scene asks for `weights` by name and for `giants` as well if it wants the ride.

- **A road on end.** The cracks of a pillar shine and its shadow points the way it will fall. Take two heaves at it or draw a charge through it. The first heave wakes the pack. The charge still gives a chance to ride and carries the stone on along its line.
  The Brute can take his own pillar on his head, as can whoever lured him there. At a gap, both banks have to be within the pillar’s reach before `changeFloor` opens even one cell. Nobody needs that crossing.
- **The loose end.** Two pulls at her silk from outside the Brood Mother’s wake distance. If he lets go early or a friend enters her nest, she climbs back up and drops as before. Finish both and she lands spent and on her back.
  The first pull clears the depth card so both catches and the slip are in view. At the far side of a pillar a knockback can hide someone well outside pushing range. Use its projected height to part the upper drums for them on both screens.
  While the nest is quiet a press can take the silk in the middle of a swing. A stroke already waiting gives way to the press. A fresh blow or a roll lets go.
  After a successful pull the life bar alone gives her name. A second title would hide the first climb as the view comes down with her. Letting go early leaves the old entrance and its title.
  Her name, her opening, her ride and her life are the boss’s own. She cannot be shot down. The thread is there only where a ride is possible. The Hook art still lies with her chest after the fight.
- **From behind.** See his shoulder over the edge or, end on, through the lower drums. In profile the whole fall and its warning stay on the near hero’s line. Each half of a split screen has its own line.
- **Tests and films.** `node tools/ed-hands-test.mjs weights weights-fight weights-keys weights-hud weights-view weights-wire` and `node tools/move-film.mjs weights --measure`. The four knobs are under Physics & world → Pillars and silk.

### Hands: packs at rest

One pack in four or five, from depth 1, is not waiting for him (`33a-at-rest.js`, its header the manual): round a fire, asleep on blankets about embers, at cards, slumped along a wall, in a heap, on their knees round candles, hung up under a wall's lip.
They are packs that stood there, moved to a place of their own beside the way and given the act `rests`: as many foes, as strong. The first two depths have a fire for sure, near the first pack he meets.
A pack that a cage hangs over (Hands: edges, rails and chains) has its fire right under that: a blow at the ring brings it down on all of them. None of it with the moves off, in a race's round, in versus, a clip or a moment.

- **They hear and look instead of knowing:** a run within `restEar`, never a walk (keys tapped, a stick half pushed, or R, which has him creep); the one on watch sees `restEye` down the cone on the floor before it, who sits by the fire half as far.
  A pack has one mind (`P.lvl`, 0 to 1): at .3 it stirs, at 1 it is up. With nobody within 330 it has no ears and no eyes, and past 540 its foes have no step at all: never by who sees them, for a split screen's views have one world.
- **What makes a noise says so:** `RST_noise(x, y, far)` wakes, by how near it is; `RST_noise(x, y, far, 0)` is a clatter: heads turn to it and nobody gets up.
  Blows, blasts, what breaks, a bolt on stone and a light thrown down say it already; `makeNoise` (23-executions.js) reaches them too. A new trap, bell or thing that falls near them: one line.
  A chest kicked open beside them is heard (`RST.lid`): there, and there alone, a hold lifts its lid unheard.
- **Woken** they start up in the act `startles`, half a second, each its own way (`RST_UP`), then fight as any pack does. A blow on one at rest or on its way up is worth `restHit`. One that sleeps can be had from any side, the others from behind (`exeKind`: silent); a pack that is gone before any living member finishes getting up leaves a Warden's tithe (`restSpoils`), and an unkicked fire is his.
  Ice holds the pose. A stun puts an end to a rise and any kick or shove still to come. The stagger should be visible immediately. The surprise bonus lasts through that stun. A whole pack stunned on the way up has yet to stand, so the tithe is still in play.
- **More of them:** `def('rests', id, { on, asleep, watch, eyes, rig | blob | crawler: (m, t, P) => words, hears })` is a way to rest, `def('camps', id, { share, may(g), lay(L, R, g, W), first(P) })` a place for a pack: `lay` finds room (`RST_spot`, `RST_wall`, `RST_near`) and puts each there with `RST_put`. Nothing in `lay` may ask what view it is seen from.
  A kind of foe that is to be left out says `noPack: true` in its `def()`; one with an act of its own already is never taken.
- **A Warden that never rang** lies there with its bell: a tap rings it (whoever hears it and knows of nobody comes to the bell, the act `called`, and finds him, or a keg), a hold drags it by the heels out of another's light, which would send that one to see, and ring.
  An interrupted rise does not count as standing up until somebody actually recovers. Death on the floor still counts for the ambush.
  A Warden with an unused bell stays when the other bodies go. Moving away, a hit or a roll interrupts the ringing. Shattering the body silences its bell. Dragging one by the heels is quiet at any running speed, even after the bell has rung.
- **A level laid out by hand** says how many it has: `rec.rest`, a number; the first of them lies where its first pack is met.
- **Tests:** `node tools/ed-hands-test.mjs rest-places rest-senses rest-wakes rest-taken rest-bell rest-played rest-wire` (no browser); films: `node tools/move-film.mjs rest`.

### Hands: beasts by hand

The smaller creatures have a use of their own in the hand, on the way through the air and where they fall (`33a-beasts-by-hand.js`). The body does not have to look like a man's for a grip to be legible.

- A slain bloater turns in flight. The warning follows its body on every screen. Even when shattered its burst comes where the ice broke. A fall into the void puts it out. A held bloater's ring fills as the last of the grip runs out.
  The town portal saves its remaining fuse. On the way back, restore its warning with just that time left.
- Run `node tools/ed-hands-test.mjs beasts beasts-pressed beasts-wire` and see `node tools/move-film.mjs beasts`.

### Hands: rooms and arts

What a depth keeps behind its walls (`48-rooms.js`), and the skills nobody can buy (`28a-arts.js`); their headers are the manuals.

- **A room** is `def('rooms', id, { rows, put })`: rows of letters, the first the furthest in, the last the wall itself with its mouth (`M`); a letter of its own is a maker in `put`, given the spot, that answers with what it made.
  A placer cuts it with `RMS_cut(L, id, { cx, cy, side: 'N' | 'W' })`, or asks `RMS_fits` first: rock under all of it, floor before its mouth. Of the planned depths all but the islands (3, 13) have dozens of places for one five cells wide.
  It is rock until its wall falls, so no wall is cut away to look into it, and nothing in it is seen, struck or walked to; what stands in it is made with the level, so that every copy of a shared world numbers it alike. It is in `L.rooms.extra`.
- **The cracked wall** says by its light alone that something is behind it. It falls to a keg, a blast, a body flung at it or a shoulder (a hit's tags `blast`, `body`, `charge`), or to `wallBlows` blows of any other kind, a stone more out with each: so nobody is left before one with nothing to open it.
  Kegs that lean on it are lit by a blast that reaches it, and it stands till the last of them has gone. While a fire runs toward it, and for a moment after its fall, the camera of whoever is near leans to it (`RMS_eye`; `lookFor(h)` in `90-scenes.js` says where any hero's camera looks, but a shared world's client's).
  BUS `broke` and `opened` tell of it (`what: 'wall'`). Nothing he needs lies behind one: every bot finishes every depth without.
- **An art** is a skill with `art: { lies }`, a line that says where it is said to lie, and `noAuto`, `noRank`: no autopilot and no gear knows it, or every seeded hero (versus, 52in1, the clips) would be dealt another hand.
  `ART_learn(h, id)` gives it: `h.arts`, saved, rank 1 for nothing, in his first empty slot from the third on. From then on points buy its ranks as any skill's, and a respec leaves him the first. The panel lists arts under a heading of their own from the start.
- **A tome** (`ART_tome(L, x, y, id, facing)`) gives one with a tap, in .7 s, each hero for himself; `ART_lies` puts a chest there where everybody has it already.
  Its sign flies into the slot, and the key bounces over it until he has used it once (`h.ART_new`); with six full slots (Codex, Dan) one notice says that it waits in the panel.
- **The Shoulder Charge** (`charge`): down behind the shoulder, `chargeFar` units, on a press and never on a key kept down. The first he meets with a person's body, up to a knight's weight, goes along on his shoulder (the foe act `rammed`) and is crushed against what stops him, or flies off at the end;
  the others are bowled over, each once, to their own side. A wall and whoever is heavier stop him with a jolt; a cracked wall does not; at a brink he stops, and what he carries does not. While he runs, a blow from ahead finds half of him, or the one he carries.
  Whoever has somebody rammed into it and is no boss reels on its feet for a second (the foe act `dazed`, once a part has one).
  He and the one on his shoulder are one picture (`CHG_two`, by the engine's `E.drawTogether`), or from half the sides he would seem to carry nobody. Stopped before he has run a step (`CHG.none`), he has not paid for it.
- **Ember Guard** (`28b-guard.js`) allows one bash as the shield comes down so a thumb can move to attack. A second bash requires Guard to be held. A queued attack then goes back to the blade. The first foe the bash can actually reach takes the full blow. Reckoning spends its charge once.
- **Shield Ride** (`28c-shield-ride.js`) measures its leap from takeoff to landing, including the floor on both banks. A Bulwark's dropped shield (`31a-taken-shield.js`) gives anybody a turn with a shield.
- **Batter** (`28d-batter.js`) can pitch a beast at whoever is behind it. Selection, the dotted guide and the hit respect the same high wall. Like a bash it reaches over low cover.
- **For the next art:** its skill here or in a file of its own with `art`, `noAuto`, `noRank`, two runes, `stands: 'husk'` if it carries bodies off (the Gallery's dummies are too heavy); a row of `def('moves')` for Codex and Dan; a room or a boss that holds its tome.
- **Tests:** `node tools/ed-hands-test.mjs rooms arts charge charge-wire guard shield-ride batter taken-shield arts-wire`; films: `node tools/move-film.mjs charge`, `opening`. Knobs: Physics & world, Hands: rooms and arts.

### Hands: where the arts lie

`ART_LIES` in `48e-arts-lie.js` gives each book a depth and either a room or the name of the boss who keeps it. A room laid out by hand can ask this table. The Skills panel reads the same order.
Before a hero learns an art, its page gives directions in gold above the description and both runes. No press or hover is needed to see them. When the hero has been deeper there is a line about other copies. If this very floor has one, the directions name the room and its three candles.

| Depth | Book | What to look for |
| --- | --- | --- |
| 1 | Shoulder Charge | Light through a cracked wall. The opening repeats while anyone in the party still needs this book. |
| 3 | Ember Guard | A narrow neck of stone runs out over the chasm. One Bonethrower guards the stand. A second watches from across the gap. Reading draws a real shot from that bank, with time to raise the shield and send it back. If the sentry fell on the way in, another rises in its place. |
| 5 | Batter | Light gathers where the Cinder King falls. As his chest lands, the book appears on clear ground out of reach of the vents. One live coal waits on the page for each reader. Strike it with Batter and it flies and bursts like the ember of Fungo. No new foe comes after the victory. |
| 6 | Shield Ride | Follow the ice to a Bulwark. When the first hero reads, a rank rises out of the ice on the way back. A straight run of at least seven tiles leaves room to ride through them. `iceRanks` in Physics & world → Arts you find sets their number. At zero the path stays clear. |
| 10 | Silk Hook | The Brood Mother hung by this thread. Light gathers where she falls. Look for a brass ring hanging by a thread within casting distance of the open book. The first pull takes the reader to it, even with reach at its shortest in Settings. |

A few flecks of gold lead from the turn to a book on the rock or the ice. They go out for a view once everybody in it knows the art.
The placers prefer an east–west approach so the same lesson reads from the side. Turning the camera never changes the place. The ice can end in a chamber cut into rock or an open alcove. The full run is checked before the floor changes.
The waystone remains reachable without crossing the new chamber.

Every local player reads separately, including a guest whose companion already knows the art. The first reading rouses the watch or the rank once for the party. The book stays lit for the others.
A loose item at the reader's feet can wait for the next tap, even with a full bag. A guest's small plate shows the new skill's own key above its slot until first use. Choosing a slot in Skills moves the sign with it.
If all six slots are full, the next direct visit to Skills selects the newly learned art. Outside a fight an explicit choice on the skill bar opens that slot. In combat a mouse click there attacks the foe behind the bar. Each hero remembers a separate selection.
A drop can land under that same cursor while the fight is still going. Keep the name and the click that picks it up. Show the full comparison when the player holds Labels or Alt, or as soon as the fight ends. A deliberate finger hold still compares.
The notice waits until the sign has cleared. Assigning the art dismisses just its notice. The guest's key follows it if its slot changes.
When everyone already knows an art, the rock and the ice have a chest instead. If someone then joins who missed that book, the panel tells them to return. The King and the Mother still drop their own chests.

On later visits and past depth 15, the book of rooms can deal a `reading` room with kneeling guards. It holds one book missed by someone here at a shallower depth.
The first planned visits keep their original rooms. With `madeRooms` at zero there are no extra copies, and the first five lessons keep their places.

No new books in rounds, races, versus or worlds shared over 52in1. The ordinary autopilot never reads them. A companion leaves a sentry on watch until the party rouses it. Otherwise the companion can run ahead and kill the very foe whose first shot teaches the guard. A show may use an art it has. With `?moves=off` the panel and levels keep their previous behaviour.

`node tools/ed-hands-test.mjs arts-lie arts-first arts-panel arts-watch levels` checks the places, the second chances, the first use of each skill and the guest keys. `node tools/move-film.mjs arts-lie --seed 1` shows the approaches, reading, parry, embers, first swing and ride with all three heroes in all three views.

### Hands: the hook and ways over a chasm

The Silk Hook is an art in a skill slot (`28e-hook.js`, its poses and line in `28f-hook-bodies.js`). Point and press. The small pair of barbs marks what the thread can reach. A mouse can pick an archer behind a nearer foe.
A fresh press is required. With nothing to catch there is no cost. If the target moves beyond reach or a wall comes between, the thread comes back empty. It never switches to another target in flight.
Aim at the visible barb on the body or the ring, or at the floor beneath it. When two overlap, a direct hit on the barb wins. The second barb fans out from the first when you pick a chest or shoulder.
A shot fits between shut bars. A body on a line does not, so the hook checks the full grate when it bites and again as it pulls. A falling gate can cut the line. A hero caught over its sill comes down against the nearer face.

- A light foe comes off its feet and lands on its knees. A tap of use finishes it, a hold can lift it. Keep the skill held through the tug to swing the foe once around you, bowling the others over. Let go to throw it where you aim.
  The existing hurl handles its flight and whatever it strikes. Twin Barbs knocks two foes together on the way in. The Leash keeps a foe on the end of the line for three seconds after a pull. You can walk, fight and tow it. A wall breaks the thread.
- A Bulwark gives up its shield. Anybody can pick it up. A keg, a crystal’s head, a skull or a pot comes into your hands. Use or a skill throws it. The silk pinches a burning fuse on the way in. It burns again in your hands.
  A skull bounces and a shard freezes as they do under Batter. The pot breaks where it lands, with whatever it already held.
- A Brute, an elite or a boss draws you in, boots first. A giant open to a ride takes you on its back. A ring carries you to its bank. A bare lip takes your fingers and you climb up.
- You can pull a friend in from across a gap or out of a crowd. A dodge, an attack or a push away during the cast can refuse it. A co-op round gives everyone a rescue with use when a friend clings to a ledge. This needs no book or slot.
  The host gives a guest’s own climb priority over a rescue. The wait for a press on its way is bounded by the round’s existing dodge grace. An automatic climb can still yield to the line. The hero record carries the thread, and `HK_ferry` tells the rescued player’s copy to play the flight. No hostile hooks in rounds and none against rivals in versus.

The crossings in `48f-ways.js` use banks that can already be reached on foot. No floor or pack moves for them. The old rope ends and cable posts are planned first (`MOV_plan`) and appear on the same step as before.
The wall can appear in depths 3 and 13 and mixes with a chasm. A mix with no open gap between safe banks has no crossing. In 13 one crossing has three bars. Each way goes both ways. A room can ask for one with `WYS_lay`.

Run along the wall’s line into its bright steps or tap use at the edge. A foe in reach takes a blow as you pass, another can take the kick as you leave the wall. By the bars, tap use to swing over, all the way around the last.
Hold and release for a plunge onto the far bank. It is the same plunge as from a rope, with the same test of the landing. The ordinary autopilot needs none of these routes. The show can take them, and the Skills reel shows the two runes and the full turn.

The upper end of a turn over a bar can be a boot, a tail or the folio. `WYS_look` makes room for it before the third grip and restores the usual follow. Each split has its own camera. At close zoom `WYS_actor` centres the drawing surface on the extended figure without moving its world position.
A Brute and rider use one drawing while they touch. As the rider comes in or springs clear, two drawings keep the outstretched limbs inside the canvas. `ways-view` checks the whole arc in short views and after interruptions.

Physics & world → Ways over the void holds the reach, blow, duration of the Leash and wall kick. `node tools/ed-hands-test.mjs hook-book hook hook-aim hook-gate hook-hands hook-wire hook-show ways ways-view` plays the lessons and crossings, including the co-op rescue.
`node tools/move-film.mjs hook` and `node tools/move-film.mjs over-void` show the three heroes. Add `--measure` to see how far the hands are from the iron.

### Hands: rooms and gates

Half of a depth's rooms lie off the way. From the third depth on one or two of what is there were laid out by hand (`48c-room-book.js`: the rooms, and where they stand; `48d-gates.js`: what shuts them); the headers are the manuals.

- **A page of the book** is a room of `def('rooms')` with `book: { ... }`: how often it is dealt, what it needs of a place, how its mouth stands (`gate: 'up' | 'shut'`, `works: 'lever' | 'plate'`, `seal: true`), what is done once it is dug (`after`), or its own way into a depth (`lay`: the cage over a void, the ring in a boss's side vault).
  The first visit of each planned depth has the ones `RMB_PLAN` names, so what most players see was chosen; later visits, and depths past the plan, are dealt. `madeRooms` limits the rooms in this book. At zero the separate placers for the first lessons still run. Nothing he needs is in one, the way to the waystone is as it was, and the bots go by.
  It is dug beside a hall, its mouth seen from the straight way if one can be, a few steps off it, with nothing tall before it. Its floor is paved (the tag `slabs`, `runner` for a cloth), so no chest, scene or camp of another part is laid in it.
- **The stories:** `ring` (a prize in chains; gates down; `ringWaves` waves, a chain with each: each standing hero must still be inside at the strike. If one gets out the gate rises and the waves wait for everyone to return), `cell` and `gibbet` (somebody behind a grate or in a cage over the dark who waves: let out, a bow, coins and BUS `freed`; `thing.who` is which of them:
  a part that has them come home listens there), `vault` (behind a sealed door), `barracks` (asleep; quiet down the middle), `throne`, `idol` (and the boulder it held back: over foes too), `cellar` (and the thief in one of its casks), `library` (the whole map), `gap`, `smithy` (its fire: what his blade strikes burns, till the depth ends).
- **Who lives there** is about something of its own by a kind of foe act (`RMB_HOME`: `abed`, `throned`, `bends`, `smiths`): the whole pack is up as one is struck or somebody comes near in sight, and at home again when he comes back by the town's portal. The barracks takes the sleepers of the packs at rest where that part is there (`RST_put`).
- **A gate** (`GAT_gate(L, cells, side, { up, fast })`) bars its cells for whoever walks, hops, rolls or flies (`GAT_stops`), never for shots, and costs the frame nothing. Offered in a fight too: a tap takes a hero under it in .9 s and it falls behind him; held, he bears it for whoever comes with him, till his knees give; a roll or a blow lets it fall. Whoever stands under a falling one
  is struck (`gateHit`) and laid flat, to the name of who let it fall; a hero is put aside. No foe can lift one. `GAT_opens`, `GAT_drops` work it from elsewhere: a **lever** (`GAT_lever`: by hand, or by any blow), a **plate** (`GAT_plate`: for as long as a hero, a foe, a body or a keg is on it), a **windlass** (`GAT_windlass`: held, `gateWind`).
- **A sealed door** shows the sign of the depth's own element and as many dark stones as it wants deeds; one that is done near by sends a spark into the next, and with the last the slab goes down and the room is cut out of the rock. `def('deeds', element, ...)` says what counts, and `may` where it could be done at all: a door stands nowhere else;
  `brings` sets beside it what not every depth or hero has (a crystal of rime, a fire to take a brand from). A new element wants a row.
- **Up on something:** a plinth (`RMB_plinth`) he climbs with a tap: any blow from there is a dive (`24b-step-and-blade.js`). There is no upper floor: his place is his action's. **Cover:** a broken line of low walls before two of the packs that shoot.
- **For the next room:** letters, a `book`, and a look at it in its depth, from the way and from inside, in the three views: `node tools/move-film.mjs rooms --only <name>-lies`.
- **Tests:** `node tools/ed-hands-test.mjs gates deeds book book-more book-wire`; films: `node tools/move-film.mjs gates`, `rooms`. Knobs: Physics & world, Rooms and gates.

### Hands: bringing them back

`54e-scenes.js` chooses at most one of the missing people in `54e-lost.js`. It places them after the camps and all the rooms have settled. A brass figure with both hands up marks the spot. In the barracks and at the throne, look for the same sign in the doorway.

- **Ketta and Sere.** The cage in depth 3 and the cell in 7 have their own working iron. Wind the cook in or lift the grate for the archer. The room still pays its prize. Its ordinary captive has a page to get home by. A named delver needs a lift to the stone.
- **Penn and Vey.** Bear a fallen beam in 4 while the mapmaker crawls out. In 11 the light is on the very brink. A hand on each wrist, sit back into the pull and the lamp lighter gets both feet on rock. Let go or take a hit too soon and they slip back.
- **Gant and Tovi.** In 6 a crack stays in the ice after the first blow. The second frees the mason. In 10 tear the silk apart before taking the child by the hand. The cocoon lies out of reach of the mother's waking and the eggs' hatch.
- **Kitt and Tarn.** In 8 a short tug breaks the rope and wakes the pack. Hold Use to untie it quietly. In 12 the gold catch gives under both hands and the chains fall across the steps.

The places change on return visits. If a particular room or a drop is missing, another rescue can take its place, even with side rooms turned off. Each use stands on an existing path to the stone. The rescue adds no wall, chasm, guard or obstacle.
`L.RSC.person` is the same `RMB_captive` before and during the release. Its own `freed` event passes the body and the hero to `DLV_free` exactly once. This is still short of the stone. Nobody is credited with a return at the cell.

In a close view the first turn of the handle shares the frame with the high cage. The rescuer's heels can come down beside the skills, both faces stay in view and the call is clear of the map. A split follows the crank only on the side using it. Let go and the usual look ahead returns. A wide view, reduced motion and a shared frame keep their own camera.
The `delvers` placer stays out of the opening, rounds, races and versus. A show can ask for it. Physics & world → Rescues sets the time to lift, break free and untie quietly. The old windlass still has its own setting.
`node tools/ed-hands-test.mjs rescue rescue-choices rescue-places rescue-keys rescue-next rescue-view rescue-show rescue-calls cage-frame` plays the encounters and `node tools/move-film.mjs rescue --measure` shows the hands.

### Hands: tables and doors

The `timber` placer runs after the campfires and the packs at rest. It takes no floor and moves no bed or guard. Like the rooms, it starts at depth 3. It stays out of the Proving Grounds, versus, a race, clips that do not ask for it, and games with the moves or the placers off.

- **A table for cover.** Try the carpet before the throne in depth 12, the barracks or a camp with room beside the fire. Use from a long edge. The figure and the oak share the path of section 34’s `upend`. Two cups fly off as the feet come up. The hero ducks behind the tabletop.
  A long thin thing can give `eachThing` a `hitStep(x0, y0, x1, y1, r)`. The tabletop clips the whole step of a shot to the thickness of the boards and to their ends. A Quillshot near an end sends the table sliding. A shot parallel to the face can skim past without touching it.
  It stops a low bone or bolt from either side, up to `tableShots`. A shot above the rim or past the ends still reaches the hero. The shot’s whole step counts, even on the fastest setting. Strike the upturned table to send it skidding into the pack (`tableSpeed`, `tableHit`). Each foe takes one blow. The table breaks against rock, at a drop or at the end of its run.
- **The barracks doors.** The grate has two wooden leaves on the hall side. While the iron hangs open, hold Use to draw the doors shut, put your back against them and light the powder inside. That wakes the pack. Four come at the doors in two ranks. Each impact drives the hero forward, then the weight goes back on the door (`holdShut`, `E.ram`).
  Hold through `doorFuse` and the charge hits the pack (`doorBlast`). Let go or roll away and they fall through the doorway. Either way spends the charge. The lever and the quiet route to the chest still work.
- **Footing.** Pivot on the planted heel and finish the other step. Both feet have marks on the ground at the grip. The Wanderer steps under the rising edge. Dan gathers his hind legs for the duck and curls his tail along the planks as he braces. Codex tips forward and works the same edge with both gauntlets.
  A fourth number in Dan’s `tail` row can turn the links to one side without shortening them. Leave it out for the old swing. A camera change never takes a foot off its mark.
- **A party.** One hero at the wood at a time. The iron can move from the lever while he holds the door. Nobody can duck under it until he lets go, or bring the doors to while someone is lifting the grate.
  On other devices, each copy sees the hero and the moving wood. The host owns the shots, the pack, the blocked cells and the blow. The ordinary autopilot needs neither trick.
- **Checks.** Run `node tools/ed-hands-test.mjs timber timber-bolts timber-pair timber-wire` and `node tools/move-film.mjs timber`. The five knobs are under Physics & world → Tables and doors.

### Hands: the opening

A play on 52in1 lasts four minutes and forty-eight seconds, so the first two depths are the only ones most people see. `59-opening.js` chooses them and lays them out; its header says beat by beat what stands where and why.

- **Which:** a first visit of depth 1 is visit 89 of it, one of depth 2 visit 470 (`OPN.visits`), begun from the title. `recipe()` knows nothing of it. `L.rec.stage` says that a level is one of the two.
  He gets the same again until he leaves the depth by its stone, whichever way he left it before; and depth 1 until he has the art that lies there, a save older than it too, for the skills panel tells everybody where it is (`OPN_due`). After that a second visit is as ever.
- **Who does not get them:** rounds, races, clips, moments, versus, and a shared world (its depths come of the round's seed: four who meet there have not come to begin); `?moves=off`, `?place=off`; an address (`#depth-1`), which is a tool's and shows a depth as anybody finds it. `?opening=on` or `off` says so whatever the address.
  Where it cannot be found the panel does not list an art that is not known (`ART_found`).
- **The way is told by light:** a chest and a fire stand on his picture as he lands where he ought to go, on a desktop and on a phone held upright, and the next thing that is lit is seen from there; the rooms off the way that would call him first are dark. A recipe may say where the first chest stands (`rec.chest`).
- **What is laid out:** the first foes a blow would slay kneel instead, wherever they are as they die, until he has finished one and thrown one; four husks are on their knees before a cracked wall, and kegs lead to it from the door: the first vault, and the first art behind it; some twenty are on theirs about the waystone, and two kegs stand by the way in, to be thrown among them.
  (A pack at rest is the foe act `rite`: up, all at once, when a hero is `near` and in sight or one of them is struck or slain; the noise of a fight in the next room does not wake it.)
  In depth 2 eight skeletons kneel in the first rune circle, and a giant stands among his court behind the waystone: he roars, throws one of them, charges, and reels on his feet once at half his life, where there is a `dazed` act to be climbed in.
  Nothing solid of the dressing stands in the very middle of the way, and the waystone takes nobody out of a fight (`OPN_fights`).
- **No words:** the card has the name alone, no tip is said. His keys come as caps where he looks (`OPN_wants`, `OPN_cap`): over a foe that kneels, a tome, a keg, over his own head his dodge as a foe winds up at him and his flask once he is low, each until he has done it once.
  By touch the button glows instead, the Use button first, for each kind of thing it does till he has done it (`OPN_uses`), and what it is for wears it in small (`EXE_button`, in every depth: a cap needs a key). What he has not found out by depth 3 is said there.
- **To change a beat:** `rec.only` (`OPN.only`) names all that is placed in these two: what a new part places stays out of them until it is named there. `node tools/ed-hands-test.mjs opening opening-seen opening-beats` hold the seeds and that each beat has its place, and names the one that is gone; what he sees of it by the game's own camera; and the beats, played.
  Measure it with somebody who does not know the way: whoever is told where the stone is walks past every fault of this kind.

### Hands: beasts

On four legs, all of them the engine's beasts (section 33): a friend, two foes, two animals of the town; and a pack's banner. Each part's header is its manual. None of it with the moves off, in a race's round or in versus.

- **The hound** (`54c-hound.js`). In depth 2, and in 3 if he has passed it by, a stray stands over its master's grave, at bay before some of the dead: a pack of the depth's own where one lies in a fit place, else three who come with it.
  The place is chosen so that it is seen (`HOU_place`): past the depth's title, by the way, no ward's light before it, hardly anybody else about. He comes, they turn on him, and it has one of them by the leg.
  In a shared world only the host plays the pack that has it at bay. A client gives them stand-in acts (`baits`, `net: true`) from the moment it builds the depth.
  Free, it sits, looks at him and whines; the use key from 58 off holds out his hand (whatever else is in his reach, as long as he looks its way), and in some two seconds it is his: `h.hound` `{ n: its name's number, c: its coat's }`, in his save, for good. Later a depth in two has one (`houndOdds`), until somebody of the party has it.
  Turn the hand once toward dry ground if the usual sniff would be over a pit. A caller who leaves the party before the sniff is through leaves the stray free for another hand. One player at a time takes the place at the dog’s shoulder. The party can still help a hurt dog together.
  - *An ally* of the kind `hound` (`ED.allies`): no body stops at it, foes do not hunt it, and it can neither kill (`leaves: 1`) nor be lost. It keeps at his heel, leaps the gaps he crosses (an `E.FlowField` with `jump`), and comes up again when it is left far behind.
  - *In a fight* it takes whoever is about to hurt him, a shooter or one at his back, and holds it 1.8 s (`houndHold`; the foe act `dogged`). Only then is a blow for it: the others beat it off him, and the third time in a row it lies until his hand or `houndDown` seconds have it up. At his heel it is no target: it hops out from under a blow that is his.
    A foe's blow of your own reaches it by `AI.strike` or `eachEnemy`; a swing that asks `standing()` by itself says `HOU_swept(test, m)` too.
  - *Its nose* is a registry: `def('scents', id, { rank, reach, find: (L, d, h) => [{ x, y, r, key, how: 'point' | 'growl' }] })`.
    It leads him to a chest he has never had on his picture (`how: 'point'`: it runs ahead, points, waits for him, runs on), up to 28 cells off, and to a cracked wall (`L0.RMS`), and growls at one that bites or is cursed, at what digs, at a pack asleep. A part that hides something files a row.
  - *Everywhere with him*: into the stone's light after him, down after him, through a portal; at home it sleeps by the fire bowl till he goes to leave. BUS `hound` `{ h, d }`: somebody has won one.
- **Wolves** (`34-fangs.js`, archetype `wolf`): one mind for the pack (`FNG_pack`). They ring him, or whoever of a party is alone; one snaps before him, which hurts nobody, and the one furthest behind him leaps at where he will be in .3 s, a line on the floor for half a second.
  A blow that meets one in the air is worth half as much again and throws it down. **A boar** rakes the floor for .8 s and runs its lane through him and its own side; it can not stop on ice, goes over a lip, and a wall dazes it for 2.4 s, soft.
  Both are seen at rest before they are up: their heads turn to him, and he has a second near them, on his picture, or till he is right by them (`FNG_roused`). Their coats go by the theme (`FNG_coat`, `FNG_hides`): each is seen on its floor.
  They are in no depth's pool (`noPack`): the placer `fangs` puts dens into depths 4, 6 to 8 and 11 to 14 (`FNG_DENS`) and into the mixes, so no level was dealt anew for them.
  - *A body on four legs* for a monster of your own: `body: m => FNG_body(m, { kind: 'wolf' })`, `draw: FNG_draw`, `net: FNG_NET`. Its kind of body is `beast`: a row of `foeWears` and an act's `wear` speak E.Beast's words to it (`beast: (m, u) => ({ dizzy: true })`).
  - *Had by him*: a wolf by the scruff, swung round and sent into its pack, or cut as it leaps over him; a boar by the tusks, over onto its side; both lifted and hurled. Rows of the finishers' own registry, where 23-executions.js has one.
- **A pack's banner** (`54d-banner.js`, `BAN_KINDS`: wrath, haste, ward). From depth 3 on some packs have raised one in their midst (`bannerOdds`), a ring of its colour at the feet of each. It is offered in a fight: two heaves, .7 s, through light blows; a roll or a fall breaks it off, and what is out stays out.
  Then its strength is his for ten seconds (`bannerTime`; a buff `BAN_<kind>`), it flies at his back, and theirs shrink from him. Left standing over a slain pack it can be taken along to the next.
- **The town's animals** (`56a-animals.js`). Who comes at a walk may pick Duchess up, carry her about and put her into Pip's arms, who pays once a visit; who runs, or rolls with her, has feathers. The cat is stroked, and for a while a little more is found (`catLuck`).
  The use key is a townsperson's first, then the animal's (`!townUse`, 90-scenes.js); the cat, who lies beside the bard, has it from whoever is nearer to her.
- **Codex and Dan** do all of it their own way: the rows `coax`, `pet`, `pull_up`, `carry_cradle` of `def('moves', ...)`.
- **Tests:** `node tools/ed-hands-test.mjs fangs hound hound-fight hound-ways hound-net banner animals`; films: `node tools/move-film.mjs hound`, `fangs`, `banner`, `animals`. The numbers are knobs (Settings, Tuning, Physics & world, Hands: beasts).

### The road home

A release hands the same person and their body to `DLV_free` (54f-delvers.js). They get their name, an open hand and a mark on the map. A party can leave them there, finish a fight or go after a hoard.
The waystone is enough. Carry them into its light once it works and `HME_home` remembers the journey for the party.

- A tap of Use brings them up by the hand or into an embrace. In the same movement an adult goes over the shoulder. Tovi takes a hand and runs. A second press sets them down where another hero can take their turn.
- The free arm fights. Every basic attack works, including Quillshot and Reap. Ember Bolt leaves from that arm. A roll, a lunge or a two-handed skill waits for the player to put the passenger down and press again.
  A light or shield goes on the floor. An adult slows the bearer. The child stays with a sprint. A fall or an unexpected swim leaves the person on dry land.
- A blow that fells a carrier or frees a captive leaves another body still moving. Unfold them while they drop, with the height of the head kept above the floor. Look for a landing that clears both the obstacle and the carrier. The next hand can reach them there.
- A pack that sees its chance goes after them. The traveller on the shoulder swings at whoever comes up behind. On the ground Penn and Tovi seek cover. Sere, Ketta and Vey can throw a stone. Close up, an adult can fight a little.
  Put Kitt down at the barracks with a pack inside and the keeper can brace the real doors through the fuse while the hero fights.
- The red arc buys time. A blow on the captor releases a lost traveller even after the lift. Someone carried off when the pack gets away or the party falls can be found deeper down. A town portal leaves the traveller in the saved depth.
- A tap on the working stone is still a choice to bring somebody home. Keep the descent clock running, but finish an actual pickup before leaping. Simply standing there takes the party down as usual, even if a traveller is close enough to reach. `rescue-stone` checks both decisions.
- Every local seat can do it. Only a show asks an autopilot to do it. Off in rounds, races, versus, ordinary staged scenes and with the moves off. The settings are under Physics & world, The road home.
  Use `node tools/ed-hands-test.mjs delvers pursuit delver-show` and `node tools/move-film.mjs delvers --measure` to check the journey.

### Standard floor tags (50-levels-core.js)
Floor tags are shared by themes, layouts and mechanics: `pit` (void, blocked for walkers; knocked-back, airborne and flying monsters cross it), `water` (slows), `deep` (deep water:
blocked to every walker, but the hero swims it: 24-moves.js `MOV_wet`, G-3), `ice` (no traction), `lava` (burns), `web` (slows; fire should clear it), `blood`, `snow`, `span` (a bridge whose planks are a thing's: walked as floor, painted as the void), `bed` (a canal that a sluice has drained: floor).
A shape's own, painted alike in every theme (`WLD_ownFloor`): `rail`, `runner` (the cloth down a nave), `boards` (a platform), `gear` (a floor that turns: nothing is set down on it).
- **Every theme's `floor(L, x, y, tag)` must start with** `const s = standardFloor(L, x, y, tag, (a, b) => <this theme's floor at a, b with no tag>); if (s !== undefined) return s;`.
  The theme may then render its own tags too.
- Their effects are applied by the core for every unit (`floorEffects`), so mechanics that add ice, water, lava or webs get the behaviour for free. Add only what is special.
- To change tags while a level is played, or as it is built after its mechanics: `changeFloor` (Hands: what a depth holds). A layout, a theme or a mechanic's `place` writes `L.map.floorTags[i]` and `L.map.blocked[i]` itself, then `L.map.floors = {}`.

### Skill ids (contract, so powers, passives and the skills panel can refer to them)
`blade`, `ember` (core); melee: `cleave whirlwind lunge leap uppercut kick flurry bladethrow`; spells: `frostnova chainlightning meteor voidrift bladestorm echo warcry blink`.

### Hands: one row a move
A move is said once, `def('moves', id, { ... })`, in the file of whoever makes it. The manual, the names a pose is made of and a row to copy are in `18-characters.js` ("one row a move"). In short:

- **The Wanderer** wears the engine's words by himself: the action's `rig` says them (`rig: { stab: .2 }`), and no row is needed for him.
- **Codex and Dan** show what the row's `codex` and `dan` say: a pose of names and numbers, keys along the word's number, or a function. It is laid over what the body does, never through the springs its hands
  ride on, so a shot leaves from where it would have. `rate`: how fast it comes and goes; `rank`: which is laid over which; `instead`: words they are not told meanwhile; `not`: where it does not show.
- **What a blow has of it** is `gives`: the hands and most of the body (left out), the hands alone (`'arms'`: a turn in the air, a slide), the hand that strikes alone (`'hand'`: from a seat the other holds on, a light in it stays up),
  nothing (`'none'`: hands that hold on). A thing in both hands (`hold`) and the flask have theirs by themselves.
- **What ails him** is of a kind (`of: 'ailment'`): say all he has, and the highest shows alone, as on the Wanderer (the engine's section 28); under every move he makes, and not on one who lies, hangs, swims or sits.
- **Look before you draw one**: `24a-stand-ins.js` has a pose for some fifty words the engine has or the hands plan brings, for both, and brings their hands to any point of the world the state tells one to be on
  (`handL`, `handR`: the engine's contacts). Take the row over, there or into a file of your own, and add what a player meets.
- **The other screens** (ghosts, a shared world) get every number, `true` and short word of the rig's state by themselves, if its key is letters and digits, three at the least; a list travels where a row names its
  key (`ghost`). What is in his hands there is the row's `held`: a painter, or `null` for nothing. Without one, `hold` is a powder keg.
- **`gallery`** is its entry in the POSES reel (two lines in your part's lines file), **`stage`** how `MOV.stage(id)` begins it. The character test plays every stage with every hero.
- **Checked by itself**: a row is a state of `checkRig` and of the character sheet. A body that stands still in it fails, and so does a name no body reads (as it stands, in `add`, in an idle's row) or a word that
  reaches no other screen; `tools/hands/rows.mjs` holds all of them, `tools/hands/laid.mjs` what a blow, a load, the flask and one ailment beside another have of them.

**The left arm** of the Wanderer has one owner (`20-hero.js`, "whose his left arm is"). What wants it once the rig has posed him says so with `def('leftArm', id, { rank, want, rate, pose, state })` and bends nothing itself (`state(h, s)`: the words that go with it into what his rig is told, as `off`, the thing the engine draws in that hand):
a wound 10, what he carries 30, a guard 60, the flask 90. The higher is laid over the lower, eased; a hand a skill has is let go of before it strikes. `heroLeftShare(h, id)` says how much of the arm is `id`'s now.
The thing's row (`def('moves', ...)`, `gives: 'hand'`) is for the other two and for the other screens; the checks, the sheet and the gallery pose his own arm by its owner.

### Hands: the way down, and in
`58-way-down.js`; its header is the manual.

- **The leap:** the ring of the waystone opens while he stands on it (`DWN_ring`: `e.way`, 0 to 1, on `L.exit`), and after 0.7 s, or at his use key, he leaps in: `DWN_allIn(heroes, { x, y }, then)`, a party one after another
  in the same time. A clip, a moment and another screen's `clear` use it (`SCN_ascend`), and so does the town's stone (`DWN_from`). A boss's fall breaks the ring open (`e.burst`).
- **The fall goes on in the next depth**, and its theme lands him: `dropIn(h, from, { way: true })`, and `def('landings', theme, { touch, way, at, step, touches, draw, stays, wanderer, codex, dan, fall })`.
  It is as long as the fall and the crouch it stands for, to the step, whatever the theme; a press shortens it. The name of his action stays `dropin`, `arrives` and `placed`. Its set piece is a picture (`draw(r, q)`): nothing of the level.
  What a landing says of itself travels in his rig's words (`fallIn landIn landAs dropX dropY dropA dropR`), so another player's screen stands the same gear or puffball under him.
  Cut short (a press, the stick) it lets him go only once it has been seen, his feet on the floor, and from where he is; its set piece plays itself out without him.
- **The camera** goes by `camUp(h)` (`90-scenes.js`) for his height, whichever holds him: one hero's, a party's frame, a split's, a shared world's. Never write `h.z * .7` of your own: in a fall it looks ahead of him, and a press makes
  the camera as much faster as him (`DWN_quick`), or he lands behind the skill bar.
- The ring counts standing, not the time a grip or finishing blow plants someone there. Give the stick the same chance to lead him away that it gets when he walks up. A portal caught in that movement needs a fresh approach, as on arrival. The guest’s sign follows the host’s rule.
- **Words while he leaps** stand at the foot of the picture (`L.cleared`, his prompt's place); the notices wait, as they do under a card (`NT_held`, `60-ui-core.js`).
- **Elsewhere** (the town, the Proving Grounds, a friend joining) `dropIn(h, from)` is his character's own arrival, and a knee and a hand for one who has none.
- **A portal** he steps through (`throughPortal`, `DWN_through`, `DWN_partyOut`), and the stick has him as soon as he is out of it. It takes nobody it has just let out (`DWN_taker`): the key that took him in may still be down.
  A cast keeps the stride the player aimed at when a hero can walk it. At a wall, pit or post the stride turns, then shortens. If no stride fits, the cast stays available. The way home must be reachable on foot in both directions.
  Time the opening once in the world step, in the player’s seconds. Counting paints made a 30 Hz screen take four times as long as a 120 Hz screen and meant special rules for a split.
- **The line of light:** who is gone and there again is drawn into it and out of it. A hero says `thin` (0 to 1) in his rig's words (Blink; `DWN_appear`, a rival's way back in versus); a monster only fades while `m.MON_bl` or
  `m.bosVanish` is set (`DWN_thinOf`), and a new blink of yours needs no more than that.
- **A new game** falls straight into depth 1 (`startGame`; the level is chosen for him: Hands: the opening); the town's card and its two notices wait for the first homecoming (`h.newcomer`, saved until then).
- With `?moves=off` he cheers on the stone and drops in as before, walks through a portal and fades. Two things stay: a new game begins below, and the Wanderer's captured landing is gone (a crouch in its place).
- **Tests:** `node tools/ed-hands-test.mjs descent descent-seen descent-wire portal portal-ground vanish newgame`; its pictures: `node tools/move-film.mjs descent --only leap` (or a theme, `portal`, `line`).

## Core concepts you will use

- **ED** (shared state): `ED.heroes` (every hero in the world; `ED.hero` is player 1's alone: Several heroes), `ED.L` (the current level or town), `ED.foes`, `ED.allies`, `ED.corpses`, `ED.fx`, `ED.drops`, `ED.boss`,
  `ED.depth`, `ED.mode`. In a house of the Lantern Quarter `ED.mode` is still `'town'` and `ED.L.inside` names the house (D135).
- **A level `L`**:
  - `map` (E.TileMap), `flow` (E.FlowField), `w`, `h` (cells), `cells`, `tags`;
  - `rooms` [{x, y, w, h, cx, cy} in cells], `start` / `exit` {x, y} in world, `things`, `props`, `torches`, `runes`;
  - `mechs` [ids], `theme`, `hue`, `pal`, `depth`, `rec`, `randomFloor(R, {minStart, edge, room})`;
  - `seen` (explored mask);
  - hooks: `drawUnder(r)` and `drawOver(r)`, `sky` (colors behind the map), `ambient`.
  - One tile is 16 world units (`T16`). The floor tag at a world point is `L.map.floorAt(x, y)`.
  - To change floor tags at runtime: `changeFloor(L, [{ cx, cy, tag }])` (17-hands.js), which paints again only what looks another way.
- **Units and hits** (10-combat.js):
  - `dealDamage(unit, hit)` with hit fields `{ src, amount, el, kb, ang, up, stun, status, statusChance, statusPower, tags, knockdown, leaves }` (`leaves: 1`: it never takes the last of a life).
  - Enemy queries: `eachEnemy(team, x, y, r, fn)` for what strikes all it covers; `eachAimed(...)`, the same, and `nearestEnemy(team, x, y, r, skipSet)` for what chooses among them (a monster in somebody's hands is not chosen: `noTarget`).
  - Monsters stagger on hits with `kb > 20` or a `stun`, at most 3 times a second (2 for elites): poise, so light multi-hits can't pin them. An archetype with `stagger: false` never staggers.
  - Archetype flag `ownEntrance`: a boss body that stages its own waking (the Brood Mother's drop, the Wyrm's eruption) keeps it; the generic boss intro only adds the card and the music.
- **Time:** never write `game.timeScale` directly.
  `slowMo(k, realSeconds, id)` stacks with the others (the slowest wins) and `slowMoReset(base)` clears them on a scene change.
  The hero emits `'strike'` on the bus whenever any action's rig attack enters its active phase.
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
  - combat: `hit {src, tgt, hit, dmg}`, `kill {src, tgt, hit}`, `hurt {tgt, hit, dmg}`, `heroDie {h, hit}`;
  - hero actions: `skill {id, slot, h, ctx}`, `dodge {h}` (whatever it was: `h.STB_plan` says which, null for the roll), `perfectDodge {h, hit}`;
  - loot: `pickup {item, h}`, `gold {n, h}`;
  - progress: `levelStart {L}`, `levelEnd {L}`, `bossDown {m}`, `heroLevel {lvl, h}`, `spawn {m}`, `thingHit {thing, hit}`;
  - the party: `partyJoin {h}`, `partyLeave {h}` (a seat taken or left: 19-heroes.js);
  - an event about a hero names him (`h`, the hurt `tgt`, a hit's or a kill's `src`, `heroOf(src)` for an echo's): a listener reads him there, never player 1's hero (Several heroes);
  - hands: `use {h, u, what: 'begin' | 'hold' | 'done' | 'stop'}` (he is at a use of the depth's), `floor {L, cells}` (floor changed in play);
  - stealth: `execute {h, m, kind: 'finish' | 'silent', how}` (an execution or a takedown dropped m; how: the finisher's id, none with the moves off), `friendThrown {h, f}` (hero h has thrown his friend f), `alarm {m, n}` (a Warden rang: n monsters heard it);
  - hands: a hold, a throw, a lid, a crank, a ride and the rest of what hands do, told by `handsEvent(name, e)` (Hands: sounds and events, below);
  - frame: `step {dt, L}`, `draw {r, L}`, `minimap {g, at(x, y), inside([sx, sy]), big}` (the HUD's minimap as it is drawn: a dot of one's own goes in over the map and under the hero's;
    at(x, y) is a world point's place in it).
- **The hero's actions** (20-hero.js):
  - `startAction(h, { name, update(dt) -> keep, rig: {...}, moveK, cancel, face, z, ghost, speed, free, draw(r), end() })`, and the flags that say what others need to know of it (the file's head).
  - `rig` fields go straight into `Humanoid.update`: `attack` (an E.Attack state), `pose`, `air`, `dash`, `run`, `down`, `expr`, `stance`, `point`, `aim`.
- **Stats**: `statSource((h, add) => add('incFire', 10))` adds a source. Stat keys are listed in STATS (15-stats.js). Temporary buffs go in `h.buffs.push({ id, name, color, t, stats: {...} }); computeStats(h)`.
- **The three views** (`VIEW_IDS`, 60-ui-core.js; V, or Settings, Graphics; the owner's three, 2026-12-23): isometric, top-down and from the side.
  From the side (the engine's section 13g) the world is cut open at one line, under the hero whose view it is (`sideLine`, 90-scenes.js; of a party on one picture whoever stands nearest the eye; in a talk or a scene
  where the camera looks), and he walks into the picture and out of it by up and down. What is drawn goes through that by itself, with three things to know:
  - scenery gives way before the line: the map's walls, `r.shape` and `r.prop` do unasked, a `r.queue` of your own says `gives: true` (a fire on a brazier); a body or an effect stays;
  - what lies flat is edge on: `r.groundDisc`, `r.groundRing` and `r.groundArc` are drawn as what they cover of the line, a polygon of your own on the floor is not seen;
  - what hangs over a thing (a bar, a name, a label) asks `r.shows(x, y, z)` first, and `view.toGround` is null: a point of the ground is `game.mouseGround()`'s, on the line.
  The mouse over a foe means him, wherever he stands into the picture (`sideAim`, 20-hero.js); an arrow in the earth under a foe, an item, a person or a way on says which way it is from the line (`sideMarks`, 90-scenes.js);
  the minimap is drawn from above, the line across it; the distance takes on `map.air`, a depth's own dark or the dusk over the town.
- **UI kit**, inside an `r.overlay(g => ...)` or a panel's `draw(g, x, y, w, h)`:
  - widgets: `button(g, x, y, w, h, label, onClick, {focus, disabled, tip, color, active})`, `hot(x, y, w, h, { click, rclick, tip: lines | fn })`;
  - drawing: `tipBox(g, lines, x, y)`, `panelBox(...)`, `E.ui.box`, `E.font.text(g, s, x, y, color, { font: 'tiny', align, outline, shadow })`;
  - on a TV (`UI_tv()`: a window 1,600 CSS px wide or more) every text a player reads is in the normal font: `UI_tf(o)` adds `{ font: 'tiny' }` only off a TV, `UI_tfit(s, w, o)` also where s won't fit in w;
    give it the 7 rows it needs (the tiny font has 5), and where a line is too long on a TV, shorter words or a line less rather than the tiny font.
    Only art keeps the tiny font there (the lettering painted on a sign);
  - `UI.mouse.x / y` are in screen pixels;
  - tooltip lines are `[{ t: 'text', c: '#color', big, sep }]`;
  - text: `notify(text, color, dur)` for the feed, `showCard(title, sub, mechLike, dur)`.

### Hands: sounds and events

What bodies do to each other and what hands find to do in the deep has one set of sounds and one of events, `71-hands.js`: its header is the manual, and each sound's line there says when it is played.
A part plays and tells these, and makes none of its own while one here says it. A new one gets its line there and its place here.

- **The sounds**, each `hnd_` and its name:
  - a body: `body_stone body_wood body_soft body_water body_wall body_body bones slide earth kneel`; hands: `grip slip struggle clap`;
  - blades: `blade_in blade_out blades blade_shield blade_stone bat parry guard_break`; what bursts: `burst_wood burst_clay burst_glass coins`;
  - lids and locks: `lid_lift lid_open lock lever chain`; what turns, grinds and falls: `crank windlass_back gate_land stone_grind pillar_go pillar_land rope rope_snap plank cart roll`;
  - breath and small things: `breath_in breath_out heave growl whoosh bite fire ice_take ice_break page secret`.
- **They are as loud as they should be with no `vol` at all:** the great ones just under an explosion, bodies and blades with the game's blows, the smallest still heard over a depth's music. A `vol` is for less.
- **From a place:** `sfxAt(name, at, { vol, pitch, vary, far, side })` for any sound, its own or another's: whole within 80 of the nearest hero, gone past 280 (`far: 3`: three times that; `side: true`: from the side of the picture it is on); the same one again within a tenth of a second is softer.
  - `sfxBody(u, { hard, into })` is a unit coming down: the floor chooses the sound, its weight the pitch. `into`, a crash's own word (`'wall'`, `'foe'`, `'thing'`), stands in place of the floor.
  - `sfxRun(o, name, went, every, k)` is what turns or rolls, a step at a time (a crank, a wheel on a rail, stone over stone), quicker, higher and louder with `k`; it answers true each time it sounds.
- **A new sound** is measured before it is kept: `node tools/ed-sounds.mjs hnd_new --with thud,clang --pairs 8 --out sheet.png` says how loud it is, how much of it is left over the music, how sharp and how like another, and draws what an ear gets of it. Its `--check` holds the set.
- **The events** go through `handsEvent(name, e)`. `m` is the foe it happens to, or `h` the hero, or `thing`; `by` who or what did it; `k` from 0 to 1. A field with `?` may be left out.
  It fills in `h`, the hero it is about where it was his doing (`by`, or whose `by` is; null where there is none), and `x, y`, where: so where `m` or `thing` is given it happened to that, and where neither is, to `h` himself.
  A body sent flying by the world may credit a hero with its death. `indirect` marks that throw or crash so his powers can wait for one he makes himself.
  What does not fit this table it tells all the same, and says so in the console, which fails the suites.

  | Event | Happens to | Carries | Told by whoever runs it, when |
  |---|---|---|---|
  | `seized` | `m` or `h` | `by`, `how?` (hug pin bound foot back jaws gulp) | a hold is taken: by a hero or another foe of a foe; by a foe, a net or a snare of a hero (`how`) |
  | `freed` | `m`, `h` or `thing` | `by`, `why` (let go, lost, force, friend) | it is over: let go, who held is in no state to, he broke it, a friend's blow did; `thing`: somebody let out of a cell or a cage (`RMB_captive`, 48c-room-book.js), `by` the hero who did |
  | `hurled` | `m`, `h` or `thing` | `by?`, `how?` (heave boot bat shove), `ang?`, `speed?`, `indirect?` | it leaves `by`'s hands, or his boot |
  | `crashed` | `m`, `h` or `thing` | `into` (wall foe hero thing floor water), `who?`, `by?`, `k?`, `ang?`, `speed?`, `indirect?` | what flies, falls or charges meets something (`who`), `k` hard (else by its `speed`): a thrown foe, a gate on its sill, a boss and a wall |
  | `landed` | `m` or `h` | `k` | on his feet again out of the air: a leap, a line, a back |
  | `felled` | `m` or `h` | `by?`, `lie?` (face left right) | a blow lays him flat, alive (`lie` left out: on his back) |
  | `risen` | `m` or `h` | `how?` (roll swing hand earth) | he stands again; earth: the dead come up out of the floor |
  | `parried` | `m` or `h` | `by`, `what` (blow bolt), `el?`, `ang?` | `by` met a blow in time. Its element and the way back to the striker travel with it. A bolt can outlive its maker |
  | `guardBroken` | `m` or `h` | `by?` | his guard is down, his arms wide |
  | `opened` | | `what` (chest coffer coffin door gate cell wall), `how` (hand split blast key lever windlass plate deed self), `by?`, `thing?` | it stands open; deed: by what the depth is about |
  | `broke` | | `what` (barrel crate pot bottle table door shield pillar bridge wall cart rope net web egg vein crystal), `of` (wood clay glass stone iron bone ice rope silk), `by?`, `thing?` | once, as it gives |
  | `pulled` | `h` | `what` (lever chain rope thread root banner blade), `done`, `thing?` | a pull of his ends; `done`: it came, or went over |
  | `turned` | | `what` (crank windlass wheel gear valve), `k`, `thing?` | a tooth further, `k` wound, by `h`; with no `h` it runs back |
  | `rang` | `h` | `what` (bell gong), `n`, `thing?` | he rang it; `n` heard (`makeNoise`) |
  | `mounted` | `h` | `on` | he is up on a foe, a boss, a cart |
  | `bucked` | `h` | `on`, `k`, `left?` | it lurches, `k` strong; `left` of his grip |
  | `thrownOff` | `h` | `on` | it threw him |
  | `leaptOff` | `h` | `on` | he left by himself |
  | `toppled` | `m` | `by?` | a boss is brought down, alive |
  | `knelt` | `h` | `what` (altar shrine grave friend), `id?`, `thing?` | he has knelt as long as it asks; `id`: the boon he took |
  | `rested` | `h` | `what` (fire seat bed), `k?`, `thing?` | he gets up from it, `k` of his life mended |
  | `read` | `h` | `what` (tome page sign map), `id?`, `thing?` | to its end; `id`: the art it taught |
  | `driven` | `h` | `what` (rune nest pylon), `n`, `thing?` | his blade is in it to the hilt and it goes off; `n`: how many it had in it |
  | `found` | `h` | `what` (chest mimic passage room cache captive tome), `thing?` | he notices what was hidden, once for each |
  | `finished` | `m` | `by`, `kind` (finish silent), `how` | the finishing blow lands, once for each victim. `how` is the finisher's id, `ride` on a Brute or `stamp` at a lip |
  | `vaulted` | `h` | `how` (vault kick), `ang` | clear of a low wall or kicking off a high one. `ang` points the way out |
- **One source for each deed.** `execute` keeps its listeners. It tells `finished` at the blow on every named finish, even where the body then flies on. The old takedown with the moves off tells `execute` alone.
  A death is `kill`, a boss's `bossDown`. A blow on a thing is `thingHit`, and `broke` is said once, when it gives.
  A Warden's own bell is `alarm`, an item taken `pickup`, a roll through a blow `perfectDodge`; a hero down in a party and raised is `heroFall` and `heroRaise`.
- **A listener** that is about a hero reads `e.h` (or `eventHeroes(ev, e)`: a power), as for any event about one (Several heroes).
- **In a shared world** an event is told where its rule runs: by the host, and by every copy for what a hero does himself. What a client knows from a record alone (a gate that has come down) it tells as it shows it, in the `put` of its `NET_THING`; its listeners there only show and shake.
- **In the hands** (97-rumble.js, `RMB_HANDS`): the hero's own pad feels these events, everyone near feels what comes down heavily, and `rumbleGrip(h, left)`, called each step, is a grip that wears out.

- **What a power hears** (41a-hand-powers.js). The seven triggers have the event's own id. Each checks the hero who did it, even in a game of one. An opening made by a power and an incidental crash cannot start a second one.
  - `finished` comes from the blow. `wall` alone restores every roll with Stonebound. The old reward of one roll for any finish stands.
  - `hurled` is at release. Batter carries its name with the flight so it tells just one throw. `crashed` is where the body strikes. Slingfire goes off on landing or on what stopped it, even when the impact killed it. The fire hits on the same step or the pack flies clear of the blast.
  - `parried` starts at the defender. Prism Guard sends a wave along the way back, in the element of the blow itself. A bolt still goes back once under the rules of Ember Guard or Batter.
  - `vaulted` is clear of a low wall or off the foot on a high one. Wingshear arms one sweep. The cut down out of a vault and the kick off the last step have their own moment of contact. An empty kick leaves the blow to the next attack. A shot or spell made before the vault cannot spend it.
  - `opened` starts at the lid or passage. Frostlock leaves a pack round a chest or gate in ice. `mounted` comes as the rider gets his grip. On the back of a monster, Dread Rider sends the rest of the pack running.
  - The actions, the powers and their owners are checked in `tools/hands/hand-powers.mjs` and `tools/hands/hand-words.mjs`. Film the same six in `tools/films/hand-powers.mjs`.

## Core features added after the first build wave
- `92-gallery.js`: the Gallery scene (`#gallery`, and on the title menu).
  - SKILLS plays every `REG.skills` entry on straw training dummies (the `dummy` archetype).
  - BESTIARY plays every archetype except bossBody ones: it walks in, attacks the hero and dies.
  - POSES is the hero's pose vocabulary.
  - CLIPS plays every captured clip the page carries, by name.
  - Your content shows up there automatically, so make it look good there too.
- `93-autopilot.js`: `botOn(h)` or `__ed.bot(true)` lets an autopilot drive the hero through a virtual input (`h.bot.input`).
  `__ed.botRun({ to: N, speed: 3 })` plays depth after depth and logs time, level, deaths and kills in `__ed.BOT_RUN.log`.
  The attract mode's clips play it (91-attract.js: `ED.demo`, nothing is saved); a scene's `h.bot.leave` sends it straight to the waystone, `h.bot.manual` leaves its input to the scene, `h.bot.show` (a clip's,
  and every autopilot's under `?show`) casts round all it has and plays what hands find in a depth (Hands: what a depth holds).
  - The bot reads `S.kind`, `S.tags` ('aoe') and `S.range` to decide when to use a skill.
  - It spends passive points through `autoAllocatePassives(h)` when that function exists.
- `91-attract.js`, `91-reel.js`: scenes and the attract mode (the section below), and the moments built on them (Sessions (52in1)).
- `94-tips.js`: `tip(id, text, color)` shows a one-time hint per save. Tips wait for the level card to fade. None is said, and none spent, in the two depths that open the game (`tipHush()`; Hands: the opening).
- Composed depths (after 15) each introduce a NEW combination (`comboAt(depth)`, pace above). The level card says "NEW COMBINATION".
- **The level card** comes from `levelCardInfo(L)` (50-levels-core.js): `{ title, sub: 'DEPTH n', mech }`.
  On a planned depth `mech` is the mechanic (its `tip` is the card's text).
  On a combination it is `{ name: 'A + B', combo: true, ids, lines, tip: '' }`: a row per element, `{ t: 'Magma Vents: ' + brief (depth.card.element), c: its colour, name }` (the card picks the name out in its colour),
  then `{ t: 'Together: ...' }`, a line on how they play off each other (a hand-written pair in `LVL_SYNERGY` where their systems touch in code, else built from the mechanics' `lure` / `act` / `move` / `zone` words,
  which every mechanic carries where it is `def()`ed).
- Deep packs vary (`packVariant`): an element (recolor + status), a shared affix on normal monsters, and Giant and Swarming packs.
- The hero:
  - the dodge is a forward roll (the rig's `flip` state, the roll Emberdeep's hero had first: it post-rotates the joints and turns the cape and hair with them);
  - drinking re-solves the left arm with IK (one of those who may want it: Hands: one row a move);
  - a wounded hero hunches.
- `24-moves.js`: **the hero's moves** (Part G of `git show c90d6af:docs/HANDOFF-52IN1.md`; D172, D173):
  what the engine's roaming hero (`E.Mover`, engine sections 17e to 17p) learned, brought to Emberdeep's hero as keys of his rig state that every body draws (the Wanderer the Humanoid's own poses,
  Codex and Dan their own: the BODY CONTRACT in 18-characters.js, `docs/CHARACTERS.md`).
  Emberdeep keeps its controller: no `E.Mover` holds him, and a move that needs a behaviour is an ordinary hero action.
  `MOV` is its handle (`__ed.MOV`); private names start with `MOV_`.
  - **Lively** (G-1, poses): stopped at a pit's edge he teeters, along a one-lane bridge he balances, winded and standing he pants, his head turns to an unaware foe he can see or a townsperson near him;
    left alone he glances about, stretches, checks his blade and taps a foot, and in town sits down where there is room and later dozes.
    The body's poses wait for calm (half a second after his last action, roll or hit, no foe that knows of him within 200, no flask at his lips).
    `MOV_lively(h, rs, dt, town, mlen, busy)` writes the keys into his rig state and nothing else, draws no random number, and does nothing in the gallery;
    but a skill leaves from the hand, so a body must empty its moves at once when an action comes (Codex's and Dan's do; the Wanderer's Humanoid eases out by itself: D174).
    A ghost in a 52in1 ghost race wears them (the frame's `g`: `MOV_ghost`, `MOV_unghost`).
  - **Knocked off his feet** (G-2): a crushing blow throws him into a short hop with the shove (`MOV_hop`, `TUNE.knockHop`) and onto his back; once he is up he blinks, untouchable for `TUNE.hurtInv` (`MOV_mercy`;
    drawHero's alpha is `MOV_alpha`).
    No hop where the shove heads for a wall low enough to hop within 40 (off the floor the engine lets a body over it): there he falls where he stands, as before.
    Toward a drop he is thrown over it and catches the lip (the void, below); toward deep water he is thrown in, and swims.
    An action that keeps him off the floor says `noDown` and takes the blow as a flinch.
  - **Kegs in hand** (G-2): by an unlit powder keg the prompt "Lift the keg" (interact; the touch Use button) starts the action `MOV_carry`: the keg is held (`heldBy`;
    not solid, hittable or drawn as a thing), lifted over his head and carried at `TUNE.carrySpeed`; interact again or any skill's press throws it toward his aim (`MOV_aim`: the mouse's ground point or the right stick's;
    with neither, the aim assist's foe, else the crowd), 38 and his width to `TUNE.kegThrow` away (`MOV_landAt`: past its own blast's reach on him;
    a ring on the floor shows where while he holds it up), with no skill, no ember and no `'skill'` event (no rune, power or manuscript page hears it).
    It flies (`MOV.flying`) and bursts on the first foe it meets past that reach (over a nearer one: its blast takes it), a wall or where it lands,
    its blast credited to him and its kills counted with those of the kegs it sets off (`MOV.tossKills`: the keg toss's moment); over a pit it falls, in deep water it is put out.
    Its own blast reaches him only where a wall stops it short.
    A roll, a flask, another action or leaving the level sets it down unlit; a hit that ends the carry sets it down lit, on a fuse longer than his mercy (`TUNE.hurtInv` and .25 s: a roll clears it).
    By a keg, an item only interact picks up has its prompt first.
    The autopilot never lifts one (the balance runs stay as they were), but a clip's show does (`botKeg`, 93-autopilot.js),
    and the Powder Vaults' clip throws one into a pack once two of its Ember Bolts have gone at kegs (or from its 12th second).
    The keg is drawn between the body's hands (`MOV_kegAt`); Codex's and Dan's bodies empty its weights at once on an action, as their other moves' (D174), and Codex's grip is laid over its springs;
    a ghost carries one too (`g` code 4).
  - **Swimming** (G-3, D178): deep water (floor tagged `deep`: depth 14's canals, and any level with `flood`) is open to him alone.
    `updateHero` collides him with `MOV_wet(L0)`, the level's map with its deep cells open (the same map where it has none), so he walks, rolls, leaps or is knocked in;
    once his middle is over it, off his roll and on its level, the step listener starts the action `MOV_swim` (whatever he was doing ends; a keg goes down on the last open floor he stood on, `h.MOV_safe`;
    thrown in by a blow he has his mercy).
    Afloat he goes where he steers at `TUNE.swimSpeed` of his run, slow to gather way and to turn; a skill or a roll pressed is refused, not kept ("No skills or rolls while swimming", once a second at most),
    the flask works, a blow is a flinch, and he climbs out on any bank.
    A foe's storm hit still arcs through the water to him, and it puts his burning out.
    Walkers cannot follow: while he swims (or flies over a gap) the level's flow field leads to the last open floor he stood on (`MOV_ground`, called by 90-scenes.js), so they gather at that bank.
    Slain in it he lies in the water (`MOV_drowned`).
    The autopilot never heads into deep water; knocked in, it makes for the nearest bank (`botThink`).
    The bodies: the Humanoid afloat (engine section 17i, his limbs seen through the water, its rings; his cape laid along his back for the drawing, `MOV_capeFree`), Codex skimming nose down with its gauntlets paddling,
    Dan flat with its crown up and its legs under the water; a ghost swims too (`g` code 1).
    `MOV.canals()` lists the level's canals with the crossing of each that saves the most walking.
  - **The void** (G-4, D179 to D181).
    An action over it owns his place (`collide: false`): his way is worked out, never simulated, so it can neither strand him nor differ between frame rates;
    nothing moves or hurts him on it (`MOV_hold`), and cut short (his death by a burn, the level left) it puts him on firm floor.
    What the floor in front of him (and the rock under an island nearer the camera) hides of a body under it is rubbed out of his picture, pixel by pixel (`MOV_hideUnder`, through `h.drawExtra`):
    the themes paint the void themselves, so nothing else would hide him, in any view.
    - **Ledges.** Come down on the void (a roll that ends over it, a knockdown's hop, a leap) he catches the lip the collision would have put him back on (`MOV_catch`, at `20-hero.js`'s collision line;
      `MOV_rolledOff` the step a roll ends, before a skill could start there; `MOV_ashore` asks the collision itself) and hangs (`MOV_hang`):
      up by himself after `TUNE.ledgeWait`, at once when he pushes toward the lip or presses a skill (parked, it goes off once he is up), quicker on a roll (as the autopilot does,
      but where a clip's plan has him `linger`), with his mercy after.
      A fresh push away from the lip lets go: he falls into the dark and stands on the lip again, `TUNE.fallCost` of his life the poorer, never slain by it: the void has no floor (D181).
      Where the floor stands between him and the camera he hangs by his chin, so his head shows over it.
    - **Ropes and zip lines** (`L.MOV = { ropes, cables }`, two of each to a level at most: `MOV_place`, on the level's first step, when every mechanic, a test mix's and the scenes' props are in it,
      from a stream of the level's own seed, so a level is otherwise what it was and every copy of a round has the same).
      A rope where a `chasm` runs (`MOV_ropes`): over a gap of 44 to 100 units (3 to 6 cells) at any angle, its lips 60 from every rune and never in a boss's arena, walking round at least 1.6 times as far.
      A line where `launch` pads are (`MOV_cables`, `MOV_line`): from rim to rim of two islands 120 to 260 apart, down the way to the waystone, its far post past the room he needs to land and roll (84),
      nothing but floor and void under it, no pad, brazier, bench or waystone on the landing, and not where a pair of pads already goes.
      By a rope's lip or a line's high post the prompt (Swing across, Ride the line) starts `MOV_swing` or `MOV_ride`; `busy` says someone is on it, a rope rests `TUNE.ropeRest` after, a line's handle runs back up.
      The minimap marks their ends.
    - **The landing roll** (`MOV_roll`): out of a launch pad's flight of `MOV_LONG` (1.1 s) or more and off a line, 34 on, where the floor is open (`MOV_rollOk`); else he crouches, as before.
    - The bodies: the Humanoid's hang, climb, swing and roll (his blade put away while both hands hold: `MOV_sheathe`), Codex and Dan in poses of their own (`hang`, `hangZ`, `swing`, `reach`; `gripZ`);
      a ghost hangs and swings too (`g` codes 2 and 3), on a rope painted in its own hands: the level's ropes are his alone.
      The autopilot never heads for a rope or a line; a clip's show takes a rope by its way (`botRope`), and the clips and the moment that show them have plans of their own (91-reel.js).
  - **An action's flags for the body's place** (read by `20-hero.js`): `noDown` (a crushing blow is a flinch), `noShadow`, `quiet` (no footsteps), `collide: false` (the action owns his place:
    nothing pushes him, the town portal's key does nothing, and the level's end ends it) and `alpha` (how solid he is drawn, over his mercy's blink: the fall into the dark).
  - **Floor blocked while a level is played** goes through `map.setFloor(cx, cy, tag, block)` or `map.block(cx, cy, on)`, which count it in `map.version`:
    the swimmer's map and every flow field are read again then, and go stale after a bare write to `map.blocked` (those are for the build alone).
  - **`?moves=off`** (or `__ed.MOV.off = true` in a test) switches off the moves and their placements. The Gallery skips their rows and the attract mode keeps its first fourteen clips.
    The page still advertises the keg toss, which needs a throw to win (D175). In the Aqueduct he can walk the dry halls. In the spires the bridges stay up.
    The present layouts remain. Depths 3, 4, 6–9 and 11–14 have changed since Part G began. The same flight rules still carry a launched body over low objects and into the void. A new game still starts down in a depth.
    For a comparison run both builds with the moves off. `tools/ed-print-test.mjs` checks that run, including every draw from the random stream. `tools/ed-moves-test.mjs` compares the two settings up to the first change a move makes.
    The panting demonstration needs a dry hero with the rolls spent. Dry that demonstration only. In ordinary play the hero shakes off water before panting, including after travel.
    `MOV.stage(name)` puts the hero where a move shows (`'teeter'`, `'pant'`, `'knock'`, `'carry'`, `'throw'`, `'swim'`, `'ledge'`, `'letgo'`, `'rope'`, `'cable'`, `'roll'`), for filmstrips, clips and tests.
  - **The seam** (D173: an exception to the core files above, each the smallest change that lets a pose reach the body or an action own it):
    `20-hero.js` calls `MOV_lively` in `updateHero` every step (told whether an action or a roll has him), holds the cape's settling back while a move's pose bends him (`MOV_capeFree`),
    since G-2 hops and spares him in `knockDown` (`MOV_hop`, `MOV_mercy`, `noDown`) and draws him with `MOV_alpha` (and since G-4 at `MOV_drawZ`'s height:
    a steep view draws bodies taller than its heights, and his hands would miss what they hold), and since G-3 collides him with `MOV_wet`'s map (`collideUnit`'s second argument;
    not at all where an action says `collide: false`, and since G-4 not where he catches a lip, `MOV_catch`), lays him in the water where he is slain in it (`MOV_drowned`)
    and keeps his footsteps and his shadow from him where an action says so; `90-scenes.js` aims the level's flow field at `MOV_ground` and never sinks the camera under the floor with him,
    and opens no town portal from a rope, a line or a lip; `47-mechanics-b.js` ends a long launch in `MOV_roll`;
    `18-characters.js` names the moves' keys and `headYaw` in the BODY CONTRACT and holds every body to their rows in `checkRig` (Hands: one row a move);
    `98-hub.js`'s frame carries `g`, a ghost's cape waits as his, a ghost paints the keg it holds and the rope it swings on and has no shadow while it swims or hangs, and a moment may be won by thrown kegs (`tosses:N`);
    `99-start.js` puts `MOV` on `window.__ed`.
    The knobs `knockHop`, `carrySpeed`, `kegThrow`, `swimSpeed`, `ledgeWait`, `fallCost`, `ropeRest` and `zipTop` are `01-tune.js`'s (the prescribed path).
- Monsters knocked over a pit fall and die (credited to the hero) when no `chasm` mechanic runs the level.
- HUD:
  - a camera-projected cached automap (Tab shows the big map);
  - a level clock with best times per depth (`h.best`);
  - an edge arrow to a discovered exit;
  - '!' alerts when a pack notices the hero;
  - slow-motion finishers on the last kill of a pack.
- **Notices** (60-ui-core.js): `notify(text, color, dur)` with `dur <= 1.6` goes to the quick line over the skill bar.
  An item name notified right after BUS `'pickup'` goes to the pickup log.
  Level-up lines merge. Everything else goes to the top column, which waits for level and boss cards.
  Buffs may carry `icon(g, x, y, s)`, a `glyph` ('sword', 'shield', 'flame', 'bolt', 'up', 'right', 'heart', 'drop', 'stars'...) or `mech` for their HUD icon.
- **The fight takes precedence.** Let the hero read the depth card until an aware foe comes within 100 units or lands a hit. Keep the reach of all actions, the opening’s short card and the clocks of timed scenes.
  In a shared world keep the card on a copy where its player is still reading. As soon as the Brute lets go, let the reminder to struggle fade too.
- **Space for signs.** On a sideways phone the title, rules and notices use the space between the depth and Menu. When a long rule needs more room, use the space beside the map and let the place at the left name the depth. In profile the title follows the falling hero through that strip.
  Wrap an altar’s whole price clear of either thumb. Show the touch button on the first frame of the offer. A change of verb refreshes the button without taking another press.
  A guest with a small plate has a key and grip bar of their own. Keep extra words off those signs. Keep long offers below their feet, clear of the map, depth card and controller reminder.
  Guests at the very same object with the same price and key can share a line. Show their seat names in their own colours. Two objects or two different buttons still get separate signs. Show the depth result once at the foot of the screen.
- **What killed the hero.** Keep the last blow and its owner. If another foe struck at least twice as hard just before that, make room for the strongest such blow and its owner among the numbers. It may have been three scratches ago.
  The Proving Grounds have waves. Leave the depth record to the descent, where the number means something and has room beside the clock.
  See `tools/ed-hud-test.mjs` and the `hud` files in `tools/hands/` for actual presses, the first frame, the different screens in a party and the death panel.
- **Stash and crafting** (42-inventory.js): `UI.open('stash')` (the chest in Emberhold).
  `h.stash = { tabs: [4 x 40], mats: { scrap, dust, core }, ess: { powerId: n } }`.
  Crafting costs gold plus materials. Salvaging returns materials. Seren can imprint any fitting essence. Harrow can set a hands power in a worn rare.
- **Endless loot** (40-loot-core.js): affix tiers keep coming past the hand-written ones, with `affixInfo` / `affixText` (roll quality, tier, range) and `rescaleItem(it, ilvl)` (temper).
  Item grades rise with depth. Legendary powers can be composed from their id (`powerSpec(id)`, `powerFits(id, slot)`, open word registries `cxTrigger` / `cxEffect`),
  so deep legendaries keep inventing new powers.
- **Endless progression** (28-progression.js): past rank 5 a skill point buys a mastery rank (`h.skills[id].mastery`, diminishing more damage; rune tiers at mastery 5, 15, 30, 50... add +1 rank).
  Once the 199-star core is complete, seeded rings of deep stars (ids `dp<ring>_<j>`) wake one after another.
  `PRG_canSpend(h) -> { skill, passive }` says whether an unspent point can buy anything.
- **Bosses** (35-bosses-core.js): a pattern spec carries `role: 'close' | 'zone' | 'aid'`; composed bosses pick 2 close + 2 zone + 1 aid (plus a zone past depth 40).
  Composed bosses use only `bossBody` archetypes (bone king, colossus, flesh titan, the Six-Armed Reaver; the planned set pieces only past depth 100, recolored).
  A boss that kills the hero keeps a scar (15% life per defeat at that depth, at most 3), cleared by the win.
- **Monster clock**: `foeClock(u)` is a monster's time rate (time wells times the Monster speed slider); its moves, telegraphs and shots follow it.
  `foeTint(m)` is the one place a monster's hit flash and status tint are decided.
- **Hero**: a one-deep skill queue (`h.slotQ`), moving cancels an action's follow-through (opt out with `moveCancel: false`), near-miss perfect dodges (`heroNearMiss`,
  and BUS `'foeStrike' { src, x, y, r }` for custom attacks), short knockdowns with a tech roll (he gets up through the engine's `E.ACTIONS.getUp`:
  sits up, one knee, stands), and a death with weight (hard stop, slow motion, camera push-in).
- **Executions and takedowns** (23-executions.js): a monster your hit staggers or crits at or under `TUNE.exeLife` of its life reels (`m.reelT`, the act `reeling`: on its knees, a beast sagging) with the key over its head,
  and E finishes it, by the place, the foe and the weapon, or, held, lifts it (Hands: finishers and the throw). The victim is his from the press on: the act `finished`, its words the action's, its place too.
  `exeStart(h, m, kind, how)`: `how`, `[twice the finisher's number, and 1 where it is played whole; which way]`, reaches the other copies of a shared world and stays on the action (`act.how`).
  An archetype with `takedown: true` (the Warden) can be taken down from behind, silently, while `m.alarmed` is false.
  Every one gives back `TUNE.exeHeal` of his life and a dodge charge.
  `makeNoise({ x, y, z, loud }, except)` lets every monster in earshot hear something (`E.hears`): one with a mind of its own gets `m.hear(k, noise)`, any other wakes with its pack.
  The autopilot executes every person that reels; the beasts, the ice and the throw are for a show (`h.bot.show`).
- **Wardens** (32-wardens.js): the `warden` archetype (no packs: one to three walk a beat on each level from depth 3 that has no boss, placed on their own seeded stream at `levelStart`).
  Its mind is an `E.Suspicion` fed by `E.sees` down its lantern cone (`TUNE.wardenSight`, cut by walls); `r.sightCone` draws exactly that cone, colored by its state.
  Alert, it rings for `TUNE.wardenRing` (a stagger restarts it; `r.marker` points to it, on or off screen), and the alarm wakes every monster that hears it (`TUNE.wardenAlarm`).
  It never rang: it leaves its tithe.
- **Rumble** (97-rumble.js): a controller rumbles with every screen shake, the hero's own moments (a blow, a perfect dodge, an elite or a boss falling, a level, his death) and what his hands do (Hands: sounds and events);
  the Vibration slider in Controls is the engine's `game.settings.rumble`.
- **Boot and debug** (99-start.js): `game.start`'s `boot` gives the page's boot screen Emberdeep's title, accent and lines, and no step of its own to wait for.
  A monster's reach is measured in the first seconds of the title and of play (`measureNext`) or as the first of its kind spawns, whichever comes first,
  on a rig with a seed of its own, so none of it touches the game's random numbers. The composed depths are ordered as they are come to (`comboAt`).
  The town's first sight (its ground, walls, houses, trees and stalls where the camera will first look) is made ready while the title waits (`townAhead`, 90-scenes.js: the engine's `r.ahead`, a part a frame),
  so the way in from the title stands still for a tenth of a second, not for half a one; for a new hero it is depth 1's first sight (`depthAheadPlan`).
  `game.debug.snapshot()` (mode, depth, level, foes, the Wardens' states, the hero) is what `tools/check.mjs` and `tools/replay.mjs` print, and `game.debug.teleport(x, y)` moves him.
- **Scenes** (53-scenes.js): small stories laid out in the rooms on top of each theme's own dressing (a robbed tomb, a smith's corner, a wake, a lost expedition's camp, a miners' table) and a scatter of single objects,
  from the asset store's shapes (the page's set `emberdeep`, cut by `tools/asset-set.mjs`, its colours toned to the game's once at load).
  They are laid out when a level starts (BUS `levelStart`), from a random stream of their own, clear of everything the level placed (its dressing, the mechanics' things and floors),
  so the level stands as it would without them.
  A theme gets them from its `SCENES` entry there (`scenes`: each `{ w, edge, parts: [[id, u, v, o]] }`; `scatter`).
- **The Lantern Quarter** (56-town.js; D136, `git show c90d6af:docs/HANDOFF-MUSEUM.md`): Emberhold is 64 x 40 cells.
  Past the old town's 48, where its east wall stood, the archway's two gate pillars span a lane of setts that climbs, lamp after lamp, from the well's path to a square on the north edge:
  the Hall of the Road and the Workshop.
  The town's people keep their rounds in the old 48 x 40.
  The town's `L.quarter` says where each piece lies; `TOWN.kit` lends the town's painters, shapes, lights and sounds to the rooms.
- **The houses you walk into** (57-quarter.js; D135): a house is the town scene with another map.
  A door is one of the town's `L.uses` (ENTER: its creak, the scene's fade, `goTown({ inside: id })`); `TOWN.build(o)` builds `INSIDE[id]` (`TOWN.inside`) in place of Emberhold, the hero just inside the door facing in.
  Walking out through the door, or USE at it (Leave), runs `goTown({ arrive: 'door', from: id })`: on that door's step, facing out.
  A room is `{ name, where (the HUD's line), w, h, door, wall (a TileMap type whose decorate panels and windows its inner faces, or (w, h) => one), floor(x, y, plan), ambient, furnish(L, add, K, plan, o) }`,
  and where it needs them `plan()` (its layout this build: its width, the cells it opens), `leave` (USE's word at its door), `out()` (where its door leads:
  the annex's, back into the museum) and `hidden` (no route of its own): the walls toward the camera cut down (`map.isFront`), the camera holding a room smaller than the screen in its middle,
  the town's song a quieter mix inside (`audio.layer`).
  A room's `L.places` are what stands in it to view (`#at/<key>` stands him before one, facing it; `L.arrived(o)`, once he is in, opens its panel).
  The Workshop's stations come with M3.
- **The Hall of the Road's exhibits** (57-quarter.js; D137, D138; `git show c90d6af:docs/HANDOFF-MUSEUM.md` 3.4):
  the list's data (`src/labs.json`) is inlined in Emberdeep's page by the build (`<!-- @labs-data -->`, `TOWN.list`):
  each entry's key, the play file's page id it opens, its words, its addresses as the Labs page writes them, which the play file turns into its own routes.
  An exhibit for each entry of the road (`line`), in its order and numbered, on the slots round a winding carpet (`QTR_ROAD`:
  the first before the door, clockwise to the road's end under the banner), and one the list doesn't name, the Waystone Hall (D137).
  Each is a plinth with a bronze plaque, its title over it as he nears, and a live diorama on game time chosen by its entry (`QTR_DIO`:
  Scarfrunner's slice behind glass, Emberwell's arena of rigs under one light, the Perspective Lab's turning lens, the Stress test's filling case, Emberdeep's window, the Rune Hall in miniature;
  a framed card for an entry it has none for; the four early demos' pages retired, so their entries are `history: true`: the plaque says so and has no PLAY);
  `lives: true` keeps a diorama running behind its panel (`townLife`).
  USE (View) opens the `exhibit` panel: the house and the section, the title, its number and when it was made, its words, PLAY and its links (the page as the list's own link opens it:
  `TOWN.open`, the address remembered for the way home), Back; Esc, ○ and a tap outside close it; it fills the width held upright, puts the words beside the buttons on a short screen,
  and every button is a finger tall on touch.
  Wren, the curator (D138), walks the road on the town's step machine (`TOWN.kit.npc`, `person`), greets, and tells the road a piece a talk.
  Past the hall's five slots the rest stand in the annex (`INSIDE.annex`, through an arch in the north wall: the Annex rule, D123).
- **The Workshop's stations** (57-quarter.js; `git show c90d6af:docs/HANDOFF-MUSEUM.md` 3.5): the labs, chosen by the page each entry's play-file route opens (its `pid`; `QTR_workshop`):
  the 2D kit (the shooter's page, `?play=shooter`) the great anvil and its hearth (the hero's swing near it strikes sparks:
  BUS `strike`), the first 3D kit (`?play=3d-action`) a door ajar on a 3D world's light, the Tools the Playground's mannequin and the Asset Lab's shelf of samples (a crystal turning),
  a Temporary prototype a scaffold with its question (`QTR_WS.spare`).
  Stations are pieces on the floor (`plinth: false`), drawn at the thing's level.
  Every other kit is folded into its kind's station (D133; the 3D shooter at the door): its panel opens at its host's by `#at/<key>` only.
- **The play file's home** (D139; `tools/play.mjs`): at the play file's root Emberdeep's page is written over the root as a pick is, its title the first paint, the address's hash kept (every route above works there;
  at the root `#list` and a section's id, such as `#kits`, are the list's own).
  `TOWN.playFile()` tells the play file's copy from the game's own file (its Labs page's address, which the play file's build rewrites to its way home);
  there Settings' Every page opens `?list`.
  A boot that fails (no `window.__ed` once written, a boot step that fails, a boot that doesn't end in 30 s of the page's visible time, or no step of the game in 3 s after it) falls back to the list.
  Emberdeep's page, after the shared parts it refers to, is the first thing in the file after its head, and opens as soon as it is in (`__play.come`, D251);
  the engine, its first part, has run by then (`__play.first`), and the game's script has been read (`__play.read`).
- **What the home goes without** (`tools/play.mjs`, THE PLAYGROUND APART; `tools/shed.mjs`; `node tools/title-test.mjs`): a visitor waits for every byte of it before the title, so what it never needs comes after it in the file.
  That is the playground (93-playground.js and its lines), and every class of the engine's that no part but the playground makes (`E.Mover`), with what hangs on it.
  There `PG` is the door (`PG_DOOR`, 93-door.js): going in writes the playground's address, and the play file, which opens what its address names, is read again as Emberdeep's whole page.
  The door asks first whether the file can be had, and there is a way back for as long as he waits (Esc, ○, a button, by himself after ten seconds), so a line that is lost costs him nothing;
  and what it wrote in the address is taken out as he goes on from there, so a page loaded again opens the game.
  Every way out leads to the title, the last row of the playground's menu too.
  A recorded or replayed session has the whole page from its start. `examples/emberdeep.html`, which most suites play, is always whole. So, for whoever writes a part:
  - the other parts know the playground by `PG` alone, and ask it for something only while `ED.mode` is `'playground'`, saying so right there (`if (ED.mode === 'playground') ...`).
    `node tools/ed-syntax.mjs` names the part and the line that do not (`tools/home-rules.mjs`), with every change;
  - 93-playground.js holds `PG` and nothing beside it (the build stops there), and what only the playground needs is kept in no other part;
  - they never lean on what the playground files (a shape, a pose, a sound, an ailment): put it in a part of its own, or in the engine. title-test names what leans;
  - a class of the engine's (`new E.Mover(...)`) can be used anywhere: the home has it from the build on that finds it said.
  Opened by 52in1 for a round, the root is its home whatever the address says; there a boot that fails tells the hub, which skips the copy (D250).
- **The quarter's words** (D140): every word of the Lantern Quarter is a line, read with `E.t(id, values, the English)` so no id ever shows.
  Its own are `57-quarter.lines.json` (`quarter.*`, each with a note for its translator: the houses, the signs over the doors, the plates, the uses' prompts and touch words,
  the panel's words and buttons, the lens's views, the Waystone Hall's exhibit, Wren); the list's prose is its `labs.*` lines (`QTR_say(entry, field)`, `QTR_secTitle`, `QTR_linkLabel`;
  the entries themselves stay English).
  A new word in the quarter is a new line in that file (quarter-test's group 7 fails on one the code reads that the file lacks, or one drawn in English under `?lang=en-XA`).
  The play file's head carries the block and the boot puts it, with any translations beside it (a `game-translations` block, made by hand: 52in1 translates nothing, D253), into Emberdeep's page:
  a translation of any of Emberdeep's lines shows there, listed in the head or not.
  Since Part B of `git show c90d6af:docs/HANDOFF-52IN1.md` Emberdeep's own words are lines too (Words, above):
  the quarter's `QW` keeps its English fallbacks, the rest of the game has none, and Emberdeep's page carries every part's lines.
- **On 52in1** (`git show c90d6af:docs/HANDOFF-52IN1.md`, Part A; D145 to D150, D250): 52in1 has one game of this repository, `my-3d2dge`, one of its Top 52: the play file, whose home is Emberdeep.
  The play file's head takes its `hub:*` tags from Emberdeep's (`PLAY_HUB`, `tools/build.mjs`: every one, D258), so what Emberdeep plays is what it plays, rounds and moments too;
  `examples/emberdeep.html` is the same game in a page of its own.
  Emberdeep's head opens with the catalogue's tags (AI Hub Catalogue v1: `src/emberdeep.template.html`, its emblem `src/emberdeep/icon.svg`), then its `game-lines` block:
  every `src/emberdeep/<part>.lines.json`, with the names and the translator's brief in `00-core.lines.json`, and the engine's lines (in the play file the root's, the quarter's and the list's, are written into it, and what only a translator reads, its notes, names and brief, is left out:
  `tools/play.mjs`; the play file's head carries only the quarter's and the door's, `@play-lines src/emberdeep 57-quarter 93-door`).
  Its `theme-color` is the light bar's ember orange, the glow of its cabinet; outside 52in1 the page sets its bar back to the game's black (99-start.js).
  The hub's house rules hold: no browser dialogs (the tuning's copy, paste and reset are boxes of Settings' own:
  62-developer.js `devBox`), no reload but the playground's door's, which no session reaches (93-door.js; on 52in1 Settings, Tools has no Start recording now), storage through `E.store` only (the engine's session recorder keeps and restores only the engine's keys and the page's
  language), the picture to every edge at every shape (`BASE` in 00-core.js has no cap).
  A copy that stands alone (one published without the pages beside it, marked with a meta tag named `my3d2dge:standalone`: D148) opens no other page:
  `TOWN.standalone()`, an exhibit's panel says where its page is, Settings' Help names the play file.
  `node tools/catalogue-test.mjs` runs 52in1's checker on the page.
  Since Part C it plays the hub's online rounds: Sessions (52in1), below.
- **The gallery's MOVES reel** (92-gallery.js): the engine's actions on the hero on a little set (a stone block and a low wall drawn with `r.box`, built to face the camera in any view):
  the execution and the takedown on real monsters, getting up, climbing up and down, hopping down, vaulting, a roll.
- **The playground** (93-playground.js, its header the manual; the title's PLAYGROUND, `#playground`; D259): every move a hero can make, to try in the hands, with Emberdeep's own heroes.
  It answers two questions. For Emberdeep: does a new animation beat the one the game plays now (the new run kept, the new swing not)?
  For a builder of another game: what can a body do, and what captured movement is there to play?
  One walled yard, an Emberdeep world seen as the game's own places are (V: isometric, top-down, from the side), and in it two versions of the same hero, switched with G (the touch bar's GAME / NEW) where he stands:
  *as in the game*, the game's own hero code (updateHero and worldStep, the game's keys, skills, dodge, potion and swimming, training dummies to swing at;
  what the game does not do he does not do there either), and *the new moves*, the same body on E.Mover's analog body with the natural gait:
  every move the engine has and the yard's things, some of them captured (`src/mocap/sets/yard.js`, `MOCAP.YARD`).
  South of the green the Spring Court has three horses to vault at different speeds, a mat for handsprings and handstands, and a marked track to measure jumps (engine sections 17b, 17u and 39).
  Every clip of that set has a part there: those that belong to no work are cards in a hat by the fair's stage (`CARDS`: he acts one and the fair guesses), so a clip that joins the set gets a card or a use (`tools/stations/charades.mjs`, 6).
  N (the touch bar's HERO) takes the next hero.
  A body that lacks a move passes over it (the BODY CONTRACT): what the yard asks of a person's hands is the Wanderer's alone.
  Nothing done there is saved: the hero is a copy of his save, `saveGame` does nothing while `ED.mode` is `'playground'`, and the real hero comes back on the way out.
  A move tried first goes into the new version; once the game takes it, it goes into the game's own parts (20-hero.js, 24-moves.js, 89-feelings.js), and so into *as in the game* too.
  Its test: `tools/ed-playground-test.mjs` (every hero in both versions, the Clips reel, the addresses, a phone); by the numbers of its parts it runs those alone.
  Its keys in the new version are the engine's third-person ones with the quick slots (`E.Input.slots`; `docs/CONTROLS.md`, Quick slots and the wheel): E (a pad's △) is use:
  the one thing in front of him, by a set order (a seat, a person, a fixture, a pickup) and then the nearest, kept to while he shifts (the engine's `E.Use`;
  `usable()` lists the yard's things, `useHow` says how each is used), its words the prompt over the foot.
  A quick full turn of the stick twirls (no face button of its own; the engine's `twirlSpin`, on the yard's body).
  The right stick has one order (`stickStep`; `docs/CONTROLS.md`, The right stick): an open wheel's, else the drawn bow's aim, or that of the gun he sits at (`game.aimAngle`: he turns to it and the arrow flies there;
  the mouse aims it too once it moves or draws by its button, and one left lying aims nothing), else the view's turn, a step at once and on while held.
  J (□) uses the one thing his hands have ready: the sword cuts, the bow shoots on a tap and draws while held (no chord).
  The draw is the engine's aim (`aim`, the plan's F13; `bowStep`, `arrowLoose`): he keeps his face to what he aims at as he steps aside and back, slower the further the string is drawn, and leans up or down to it. The bow is his figure's weapon (the engine's section 30; `figureHolds`), his sword at his hip beside it; the arrow in the air is the yard's.
  F (L1), where there is no crate or block to pull, is his guard (`guard`, the plan's G6): a blow from in front is stopped and slides him back, and one met as the guard goes up is a parry. The log and the hanging weight go through it.
  With the sword put away it is his bare fists he puts up, and it stays put away.
  The keys 1 to 4 and a pad's d-pad ready a thing and use nothing (the sword, the bow, his hands free, and a slot left empty), shown top right under the hearts,
  with a box more for what he has off a rack (`THINGS`, `RACKS`: Hands, the yard, below);
  put away, the attack press takes out what he had and uses it on that same press.
  Putting the sword away and drawing it are his body's own (the engine's `sheathe` and `unsheathe`, the plan's F11: his right hand takes it to its place while his legs go on), played by the slots (`setReady`), and the third slot pressed again moves it between his hip and his back (`PS.stow`); the attack's own draw is at once (`bladeStep`).
  The first slot held opens the wheel of his things and the third the wheel of his gestures (`E.Wheel`: the right stick, the mouse or a slot's key lights an entry while he walks on, and letting go picks it).
  The wheel of gestures has the engine's four after its own held poses (`E.GESTURES`, the engine's section 11f, the plan's H1: a point, a shrug, a no, hands up), each played as an action of his body's (`startGesture`), so he walks on under it.
  It has a second page, what he feels (`FEELINGS`: a cheer, a knee), which Tab or a pad's L1 turns to while it is open (`wheelPage`, the action `pgPage`), and it opens at its first page the next time.
  His point goes to where the sign of the station he is at stands, level (`pointAt`), and straight ahead away from every sign; under hands up his face is kept the way it was, so the stick pulled back backs him off, and picked again it is let go.
  The d-pad therefore walks nobody here: N and G are a pad's R3 and touchpad click, and by touch a ninth button in the corner of the eight, THINGS, opens the wheel of his things beside them (`wheelBeside`:
  in the thumb's reach, under no button), a second tap the wheel of his gestures, a third its second page; with the touch assists on sprint is the stick at its rim (`rimStep`) and the SPRINT button shows only for the rod,
  with them off it is a button as before (the plan's F6). The USE button is there while it has something to do (`touchWords`).
  A body that is no person's has no slots, and J is its strike.
  Three tools to judge a move by (the plan's B12; `TOOLS`): the comma is slow motion (three tenths of the game's speed, as the Gallery's),
  the full stop stops time and from then on lets one step of the game through a press (1/120 s, whole; held down, twenty a second; the label counts them), and the slash is the sheet:
  the yard's three views side by side at the game's own size, the engine's split screen with a view to each (`game.splitScreen`'s `views`), in the new version alone,
  each view's camera on him in the middle of what the touch buttons leave clear of it (`sheetClear`), the view the moves go by named in gold.
  The corner three views leave is dark, and a move's word stands in it (`sheetSpare`): over no picture.
  Each has a button of the touch bar whose word is what its next tap does, a line under the place's label while it is on, and, the two that need no second press, a row of the menu, which is where a pad finds them.
  They go with him over START OVER (the stop aside: a way out is a fade in game time), and end with the playground.
  And a bench for the engine's actions (the plan's B2; `ACTS`), in the yard's new version: the semicolon chooses one of `E.ACTIONS` by the engine's own name, the apostrophe plays it on him (`mover.play`),
  the backslash holds a moment of it on his figure (the state's `act`, `actBeat`, `actU`: each beat's start, middle and end in turn, then none) while he walks and the view turns.
  One that leaves the way to the body's own step plays wherever he stands free; a move of the body plays where the place gives it what it needs (`ACT_PLACE`: a ledge before him, an edge, a low wall, the cliff under his hands, the sentry's back) and a notice says what it needs where it does not.
  While any action is on him, the engine's own too, a line under the label names it, its beat and how far through it is: with time stopped, a move read a step at a time.
  The touch bar's ACT plays; three rows of the menu choose, play and hold, which is where a pad finds them (the playground's menu goes in two columns where one is taller than the screen: `PAUSE_rows`).
  One action is the page's own, for the bench to have one of the whole body's before the engine has a pose of its own for it: `pgKneel` (he stands to it, the stick or a jump ends it).
  The engine's `drink` and `eat` (its section 11n, the plan's H3) are on the bench as every action is; there the swig and the bite mend a heart, by the play's own `on` (`ACT_ON`), and he walks on under either.
  Two more are for several at once (the plan's B3): `pgLamp`, the left arm's, which stays (a lantern held out, drawn in his hand; a crouch or the bench's play on it again puts it away), and `pgWave`, the right arm's.
  The lantern held, he walks, waves and cuts; what moves the left arm, or the whole body, takes its place. The bench's line names every action on him.
  After the actions the bench has the engine's reactions (`E.REACTIONS`, the plan's B4: `reactHurt`, `reactHeadHit`, `reactBrace`, `reactJolt`, `reactLand`, `reactSlope`, `reactStart`, `reactStop`, `reactStartle`), each a call on his figure and only to be seen (`reactPlay`: `rig.react`).
  A play is from the side chosen and harder at each press (a flinch, a stagger, the whole of it); the bench's third control, which holds a moment of an action, takes a reaction's next side (`reactTurn`), and the menu's third row says the side.
  What the bench plays is only to be seen; the drill ground hits him in earnest (`DRILL`, `drillStep`; the engine's `hitSides`, the plan's G8): a second sentry walks round him while he is on its marked ground and cuts at him with a flinch, a stagger and a knockdown in turn.
  A hero who runs there takes the light one and stumbles on, and the yard says which weight it was.
  South of it four beams cross a lane, each lower than the last (`BEAMS`; the engine's `clearance`, the plan's D6): he walks under the first and a jump there meets it, ducks under the second, crawls under the third and is stopped by the fourth.
  The yard's body has the crouch slide too (`crouchSlide`; the plan's H6): crouch at a sprint drops him onto a hip, feet first, and tapped as he passes the second beam it takes him on under the third; the band says CROUCH SLIDE.
  The yard's deep water has a depth (`POND`; the engine's `swimUnder` and the map's `depth`, the plan's E8): afloat, crouch held takes him under, and toward the pond's east shore the bed comes up in two shelves that stop him under water.
  East of the pond lie a lantern and a boulder (`CARRY`; the engine's carrying by weight, the plan's F10): the lantern rides in one hand with every move left free, the use button sets it down and the attack button throws it; the boulder he bears in both arms at a slow walk and heaves.
  With the lantern in his hand and the villager before him, the use button gives it to him, hand to hand, and with empty hands takes it back (`handing`; the engine's `E.handOver`, the plan's H2).
  From the press to the end of the pair the lantern is the yard's own: in the giver's hand until the hands have met, in the taker's from then, and at the villager's side while he holds it.
  In the yard's north-east corner a gust blows from the east along a strip, 2.2 seconds in every five while he is on it (`GALE`, `galeStep`; the engine's `forces` and the map's `wind`, the plan's G4): it blows him back at a slow walk's pace, braced with a forearm before his face, less when he crouches; a jump is carried downwind, and behind the strip's rock he stands in the lee.
  South of the strip a belt carries him east at 50 (`YBELT`; the floor `belt` in the map's `carry` table), and in the channel south of the pond the water runs south at 30 (`STREAM`; `map.setCarry`): the belt jolts him as he steps on and lengthens a jump along it, and the current takes a swimmer afloat or under and sets him on the sand at the channel's end.
  A map has one wind and only his body minds it, so the yard sets it by where he is; the band's words for all three (IN THE WIND, IN THE LEE, ON THE BELT, IN THE CURRENT) go by where he is too, not by what the body says pushes it.
  Afloat in the channel his station is the current's, and its how-to shows, though the rope's sign hangs nearer over the same water: the rope is the air's.
  The yard's body rolls on out of a long drop and dives off the rope (`rollOn`, `swingDive`; the plan's C9 and A3): a run off the drop garden's fourth top lands in a roll that keeps his speed with the stick held and slows to a stand without, and let go of the rope on the upswing he flies as a dive and lands on his feet.
  The band says ROLLING ON while the body's `rolling` runs, and DIVING OFF THE ROPE while his figure is told `dive` and he is in no trick; the landing the yard keeps for its tools counts either roll.
  In the south field, between the ring's eight and the gestures' ground, are the narrow places (`NARROW`; the engine's `sidle`, the plan's H7): a stone shelf 8 deep along a wall's face, where he turns his back to the wall and shuffles, and two stones 7 apart, where he turns a shoulder to the gap and squeezes through.
  The shelf and the stones are solids of the map's, since a cell is wider than either; the band says SIDLING and SQUEEZING THROUGH, and each sign stands by its own thing, clear of the signs around, which reach that field too.
  The gap runs north and south: the views that look from the south see him in it from its mouth, where a gap run east and west hid him behind its near stone.
  One circuit runs round the north of it all with no forced stop (`CIRCUIT`; the station `circuit`, the plan's bigger playground): across the yard, over a fence, off a hill into the pond, ashore, up a ladder to the cliff's top, off that under the sail to the slide, down it, off its lip and home.
  Arrows painted on the ground show the way, in the new version alone (`wayDraw`); nothing times it or counts it, and every hero goes round it.
  The fence, the hill at the pond's corner, the rim along the cliff's back and the terrace's ladder are there for it. The sail opens over the east field, and wherever a leap off the cliff's top takes him (`offCliff`).
  South of it all is the south side (`GROUNDS`): a lane from wall to wall, and off it three grounds, the house, the street and the range, each with a board over the lane and a section of its own in the file, whose hooks the yard calls by name (`south`; THE SOUTH SIDE lists them).
  South of a back lane are the cottage (docs/HANDOFF-EVERYDAY.md), the farm and the fair, and south of a far lane the row and the ring: Hands, the yard, below.
  What one ground must know of another it asks by a hook too: `people()`, whom a ride stops for; `parked()`, what people walk round; `goods()`, what can be thrown at them.
  The house (`GROUNDS.house`) is four rooms off a passage: a workshop of things worked by hand (`map.fixture`, `mover.operate`; the plan's F7), doors to push, burst, pull, slide and unlock, a gate and a hatch (F8), a study with a book and an idol (`read`, `examine`; H4),
  a store with a table and a shelf (`setDown`; F9), and in its garden three jobs on one knee (`kneelAt`; H5). The key of the locked door is in the workshop's drawer.
  The use button does all of it: its prompt names the act, held it winds the crank on, before the table or the shelf with his hands full it is the setting down, and it puts the book back and gets him up off his knee.
  A door is any body's to open, the rest a person's; as in the game they stand open, and the new version finds each as it was left.
  In the street (`GROUNDS.street`): eight people walk round it (`CROWD`; `mover.bump`, the plan's G3), a cannon shoots past whoever stands on its marks (`CANNON`; `startle`, G2), a dog sleeps by its kennel and runs after who wakes it (`HOUND`; `lookBack`),
  a sparring partner strikes two light blows and a heavy one on his patch of sand (`SPAR`; the guard, the parry on his blade's flash, G6), and a lookout throws tomatoes over two walls at what he sees (`LOOKOUT`; cover, H8). None of it costs a heart, and nothing in it moves while he is far from it.
  An arrow, a ball or a pot that meets one of them is minded: the people say a word, the lookout loses sight of him a moment, the sparring partner turns it aside (`meets`).
  Cover is on round the street's two walls alone: with it on, the stick held into any wall turns his back to it, so the rest of the yard keeps its walls to lean on and the house the switches on its walls. `coverArc` (.9) lets one key of the isometric view take it. The range's low wall (`LOW`) is the one other place that has it.
  At the range (`GROUNDS.range`): a bank to shoot from with three marks, one over him, one level, one at his feet (`MARKS`; F13), a rack with the bow and a basket of balls to throw, and four things to sit on (`RIDES`; `mover.sit`, F14): a horse, a cart, a boat on a pond and a bench.
  What else there is to shoot with, and to do from the saddle, is a ground of stations over it (`GROUNDS.arms`: Hands, the yard, below).
  The use button gets him on and off, the stick drives, the sprint button is faster and the walk key walks the horse; they go wherever the ground is level and free, and stop for walls, things and people.
  What a figure did in a step (the engine's `rig.events`, B10) is heard and seen in both places by one loop (`feel`): steps by the floor under them, jumps, landings, the water, a hand that takes hold, and the beats of a bonk, a bumped head and a hop off the coals; the others near him are heard by how far off they are.
  And the skeleton (the plan's B12; `toolBones`): X draws the figure's skeleton over it, in the colours of the engine's `rig.debug`, and under the place's label says his stride (the gait's phase) and what poses him, layer by layer with the weights (`rig.layers()`, the engine's own names),
  in both places and both versions for a person's figure, over him in every view of the sheet; the touch bar's BONES and a row of the menu.
  A second press leaves the skeleton alone, without its lines (six rows of the label, which in the sheet lie over the first view), and a third takes it away.
  Under the layers, three numbers that need no pixels (`bonesStep`): how far his worst limb is from its true length, how far a foot is under the ground he stands on, each the worst of the last second, and how long after a press his weight first shifted.
  The contacts and the locked feet are drawn when the engine publishes them (the plan's B7, B8).
  And the camera ring (the plan's bigger playground, its second tool; `toolRing`, `ringStep`): O sends the yard's view round its three, isometric, top-down and from the side, one every two and a half seconds of the game's time, and turns it an eighth each time round, so eight times round is every view from every side.
  A line under the place's label says which view it shows and how far it has turned; off, the view and its turn are as they were; it and the sheet of three give way to each other.
  In the south field a figure eight is drawn on the ground (`EIGHT`, `eightAt`; the station `ring`): with the ring on, him on its ground and the stick let go, he runs it by himself (`ringRun`: the yard's body is steered at a point of the eight a little ahead of him), at a run, a sprint with its button held, a walk with the walk key, and the stick takes him back at a touch.
  The slow motion and the step run under it as they do under anything, its time being the game's.
  And his black shape (`toolShade`, `shadeOver`): B fills the figure's own picture with black as it is drawn, in both places and both versions, so what is left to read is his outline alone.
  Each has a row of the menu, which is where a pad and a phone find them; the body is at the game's own scale in every view, the ring changing nothing of the zoom.
  And starting again at once (the plan's bigger playground, its third tool; `startAgain`): Y puts him back at the reset point of the station he is at, or was last at (`START.last`).
  In the yard's new version he starts there as `START` says, set from the menu's START AS rows (the pause panel's own list, swapped for eight rows while `PS.sub` says so: each row its next choice at a press, BACK, and the start itself):
  his breath full, half or spent; three hearts, two or one, limping on the last; his hands empty or a pot lifted (the tool's own, `START.pot`, a fourth beside the yard's three); and standing, or at a walk, a run or a sprint from the first step, the way the station faces (`startRun`), until the stick is touched, he is stopped, or four seconds are up.
  Two rows more say what his body is (the engine's `mass` and `size`, the plan's B11; `bodyAs`): its weight (his own, half, double, four times) and its size (his own, half, one and a half, double), his at once and at every start; never chosen, the body is never told them.
  None of it is played for; the label's line says what is not as a visit begins.
  A pot thrown breaks where it lands, the tool's for good and the yard's for two seconds (`crashed`: the engine takes `thrown` off a body on the step its flight ends, so the yard reads both).
  A change of move keeps its motion there (the plan's B5, the engine's `frame`): the yard's new figure says `frame: true` in its state, the game version's does not, so G shows the two.
  With it a captured move of the whole body lets go of a body that moves, so the three the yard starts while he is still slowing (the hard landing, the reach at the lever, the listening) say `until: null` and are ended by the page as before.
  Its screen is Emberdeep's own parts (D262): the place label top left (the place in gold, the hero and the version in grey), the level card on the way into a place, the notice feed for N and G,
  at the foot the title legend's band (the body's actions and the playground's keys, from the live bindings of the device in use, in slots that keep their places, a word changing only while a state lasts:
  CLIMB while hanging, THROW while holding), the game's interaction prompt over it for what the use button would do (or how to do the move of the station he is at),
  the stations' signs the Lantern Quarter's wooden plates; Esc and Start open the game's pause panel with the playground's rows (`pauseItems` asks `PG.pauseRows`),
  and Settings' Help lists the playground's controls first (its Keys tab asks `PG.helpGroups`).
  From above (Top-down, where the engine draws figures and shapes taller than the world: `E.charView`), what he holds or hangs from is drawn on his figure's scale (D263):
  the bars and the rope's frame stand as tall as the figures and his figure over the ground as tall, from the moment he takes them until he lands;
  from a ledge's lip, the world's, his figure is drawn down (by itself where its hands are told the lip, the engine's section 11j; else `MOV_drawZ` with `h.holdZ`, 24-moves.js);
  what he carries is drawn on his scale, and what is in his hands through his figure's own view, the yard's own props (the axe in the tree, the lever's handle, the rod in its rest) as the engine draws a shape.
  A new move that touches the world takes the same rule before it goes into the game.
  What comes next, and in what order: `docs/HANDOFF-MOVES.md`.
- **The gallery's CLIPS reel** (92-gallery.js): every captured clip the page carries (`MOCAP.YARD`), played by name on the Wanderer (a stand-in where the hero's body has no person's skeleton),
  with the line that plays it (`rig.clips.play('Victory')`, `docs/CLIPS.md`).

### Hands: paths and powers

**A fight can start with what you wear.** The clasp matters more than the button. Heave a foe with the Ferryman’s Gloves and the same body can come back for another throw.
Wear Slingfire on the weapon and the first impact bursts among the pack before they fly apart. The gloves keep track of whom that body already struck on the way out.
The second throw is a new one, without a third catch. A Bulwark’s shield comes round with its remaining marks. A deliberate attack, a roll or an obstruction forfeits the catch.
Automatic attacks on a phone leave the hand free to take it. Kegs still explode where thrown. Bringing them back would take away the blast the player aimed.

An Eye has a choice of two landings. Without the gloves it rolls on the first. With the gloves keep it for the second, so the player can aim the roll.
If it falls out of the catch it has no speed left for bowling. Through the turn keep both figures square to their grip. Turning their shoulders separately towards the camera put the body outside Codex’s palms.
In a steep view, move the bars clear of the meeting hands. Give the rider on a low back the same space.

**The player chooses when to break cover.** Lifting a lid quietly may give the opener a boon. Hold back attacks on the camp, including Frostlock. A kick may send everything flying.
During the flash keep just the names that would cover the kick or the lid out of the way. An explicit look at the loot always wins.
Wingshear goes with the next attack the hero commits. For a delayed spell that is the moment the spell goes out. A cancelled windup, a missile already in the air and the later pulses of a long spell leave a new charge alone.

**Three roads off the original sky.** The great stars have their own emblems. Red Hand sets up a second grab after a loud execution, Stormwing leaps between foes after a vault, kick or perfect dodge, and Gilt Edge turns a lid or a wall into a weapon.
Their nine notables reward the smaller choices too. Spurs opens a wound on mounting. With the Last Tether on, the grip holds while the boss bleeds, even when a friend made the wound.
The boss still bucks, wounds still close and the rider can let go. Only the host can inflict the wound. A rider’s own copy can read the time left on it to protect a grip.
The seeded rounds have no such amulet. Their remote riders still spend grip as before. With no one turning the page the autopilot still spends points on the original roads.
The totals can run past the page. While they do, use the same shoulders or page keys as in the bag and keep the camera still.
The twelve additions cost ordinary points. They count separately, so they neither move the 199-star threshold for the deep nor give a shorter route to it. Hidden stars keep their save IDs.
A finger can pan any star next to Allocate. Keep its description clear of the buttons by measuring the wrapped lines, including the cost to buy it or take it back. This applies to every road on the chart.

**An essence follows the equipment.** Harrow cannot salvage a piece still being worn. On a worn rare that same control can instead accept the first matching hands essence.
A second press confirms the price. Seren lets the player pick from all that fit or replace an old power. Both leave the other lines alone and charge the same gold and cores.
The essence list shows rank and scrolls by the same rules as the bag. Keep a power’s words clear of its price. A finger can read them before buying, and a tap on the note cannot reach a service underneath it.
A unique power stays with its item. A composed one is named by the move as well as by element and effect. Its saved ID still carries the trigger, effect, element and rank.

**A trial keeps its kit.** `hands: true` on a power, unique or trigger keeps it out of a fixed kit. Choose among the old candidates from the start, so the very next draw agrees too.
Versus, rounds, clips, moments and moves off keep the old pool. A loaded item keeps its name even when its power is dormant.
Use the hero on the event for a power. Credit for the gold from an accident is not evidence of a throw. A consequence of the gear cannot set off another copy of itself.
Keep that distinction through a rolling Eye, a dying Bloater and a second keg lit by the first. When bodies collide on ice, mark every hit from that crash too.
Otherwise the second body could pay out gold on hitting a wall for a shot fired by the gold itself. A fresh blow can take back the credit.
See `build-drops`, `essence`, `hand-powers`, `hand-words`, `return`, `bloodknot`, `stars` and `star-moves` in `tools/hands/`.
The edge cases are in `wing-spells`, `throw-powers`, `fuses`, `ice-credit`, `rolling-powers`, `king-essence`, `quiet-build`, `lid-labels`, `return-input`, `return-hud` and `star-panel`.

### Hands: a foe's body

One thing at a time has a monster's body, and one place says what it wears. `30-foe-acts.js` holds both, with hands, throws and the crash; its header is the manual.

- **A wisp over a drop.** At the first waystone of depth 3 a sword could hardly reach the rare one in a whole minute. Leave all nine, their fire and their health alone. Give the swordsman a chance to answer.
  A wisp that watches him from above the void for `TUNE.wispBank` seconds dips in to charge over stone, pulls up with its bolt and circles out again. It aims a tile to his side if the near edge has no floor. Give up the chase after two shot intervals.
  Leave a bolt that is already forming alone. On clear floor keep the ordinary orbit. Set the wait to 0 to keep it everywhere. The host flies it in a shared world. Leave races, versus, staged scenes and `?moves=off` alone.
  `tools/hands/wisps.mjs` watches a whole pack, then answers one wisp with the starter blade.
- **An act** (`m.act`) is for a monster what `startAction` is for a hero: `foeAct(m, { name, dur, update, end(why, m) })`, the kind filed once with `def('foeActs', id, { rank, flags, wear })`.
  It begins by stopping what the monster was about, warnings on the floor included, and lets go through `end(why)` alone: its length, a higher act, a death, a pit, a boss's next phase, the level's end.
  Never a new field of the monster that `updateFoes` has to look at: an act and its flags (`noMind noPush noFall noFlinch noTarget noHit placed`). What is off the floor as its mind stops comes down, a slime out of its hop, a bat out of the air, unless `noFall`.
- **What it wears** is `foeWears(m)`: rows laid one over the other by rank, `def('foeWears', id, { rank, when(m), rig, blob, crawler, worm, eye })`. A status, a stagger, a new picture is a row, never a branch in `animFoe` nor a word put into `m.rigState` from outside its mind.
  A crowd wears held poses; a word that an entry of `E.ACTIONS` answers costs two to three of them and goes under `near`, for the dozen nearest a hero. Frozen solid a body is not posed at all: an act can only tip it over (`down`).
- **Held**: `holdFoe(m, by, o)`, `holdNot(m, by, o)` (why not), `letGoFoe(m, o)`. By's own action says `holds: m` (or `[m, n]`) for as long as he has it; the first step it does not, the foe is let go by itself.
  What clings to him by itself has a kind of its own that says so (`keeps(m, by, a)`). An action that ends in a finisher just calls `exeStart`: its own `end()` may let go of the foe as it always does.
- **Thrown**: `flingFoe(m, { by, ang, speed, up, hits, end })`, or `to: [x, y]`. What it does where it lands is its thrower's, and so is a fall into the dark (`foeCredit(m)`). The level's rock stops it however high it flies; over a low wall or a keg it passes if it is higher,
  and one it comes down on it breaks on, and hops off its side.
- **One crash**: whatever flies or slides meets the world in `foeCrash(m, o)`, with its own numbers: a pad's, the ice's, the Spinning Kick's, a throw's. What stands in its way answers with its own `onHit`, the hit's tags with `body` among them;
  a new kind of thing says how high it stands (`top`), so that what flies over it misses.
- **A new monster** whose mind keeps more of what it is about than `m.atk`, `m.sp`, `m.plan` and `m.tok` (a rite, a swelling, a state) clears that in `stops(m, act)`, beside its `update`: an act has begun, and its mind starts afresh after. A body of its own asks `foeWears(m)` for its pose, says its `kind`, and beside it what it wears with nothing on it (`bare(m, still)`).
- **BUS**: `seized`, `freed`, `hurled`, `crashed`.
- **The print** (`node tools/ed-print-test.mjs`): ten seconds of the autopilot in each planned depth with each hero, the moves off, held to `tools/fixtures/ed-print.json`.
  A change that is not meant to touch play leaves it alone; one that is writes it anew (`--write`) and says in its commit why each run differs: `--against <the page before>` names the first step where they part and what happened there.
- **Tests:** `node tools/ed-hands-test.mjs acts held thrown crash powers mends wire` (no browser).

## Hands: the step and the blade

What the buttons he has always had do more of, for whoever plays by hand (`docs/HANDOFF-HANDS.md`, A3). `24b-step-and-blade.js` holds the rules and is their manual, `24c-step-bodies.js` Codex's and Dan's pictures.
Nothing of it is taught by a text: he comes on it by doing what he does anyway. The autopilot has none of it, but in a show (`STB_on`), so its runs are what they were (`tools/ed-print-test.mjs`).

- **The dodge answers the room.** `updateHero` asks `STB_dodge` before it rolls. The rows of `def('dodges', id, { rank, plan(h, a, push, was), go(h, p), may(h, p) })` are asked by rank:
  up a tall wall by a foot and over whoever stands behind him (`wall_flip`: where the wall leaves less than `STB.room` of his roll, `STB_rolls`, and somebody is within `STB.back`), over a low one (`vault`), along ice (`slide`), and with the stick let go a hop back (`step_back`). None: the roll. A new way out of a fight (a gust, a table) is a row.
  `plan` only looks: it draws no number and answers plain numbers, the way he goes first, since they are what another copy of a shared world does it by.
- **It is a dodge all the same**: it costs a roll, BUS says `dodge` once, and its action says so by two flags. `dodges`: how many seconds it still is one, fresh (a perfect dodge) over .1. Ask `heroDodges(h)`, never `h.dodgeT` alone. `through`: no foe is shoved by him, so he goes between them.
  What a roll breaks as it goes through, a listener breaks for an action that says `dodges` too.
- **It never does what he did not mean**: a slide shorter than `STB.crash` ends at a wall as a roll does, his feet to the stone (a longer one throws him back), and the stick pulled back ends any.
  Backwards he goes no further than there is floor that bears him (`STB_free`), and with none he leans out of the blow where he stands.
- **What he presses in the air is what he lands with**: his basic attack is a falling cut of his own (`STB_FALLS`), any other skill goes off as he touches down (`cancel: 'skill'` once he is down, never while he is still in the air: his place is set right as the action ends).
- **Held and mashed**: most who play keep the attack down or press it eight times a second, the stick held. A skill's `ctx.held` says that nothing was pressed (the key is kept down, or the touch assist strikes for him).
  What goes on goes on for them; what carries him off or goes for somebody else (the lunge, the running cut) asks for a press, and a dive or a sweep for one made since he was flung up or fell (`h.act.since`).
  Try whatever you add with the button down, mashed, and the stick held: `tools/hands/blade.mjs` and `step.mjs` have the loops to copy.
- **The basic attack**: each hero's basic skill asks `STB_basic(h, ctx)` first (at one who lies open to him a lunge, out of a sprint the running cut), and its chain asks `STB_third(h, combo, WAYS)` before a press: with the stick toward the foe the last blow is `WAYS.on`, away from it `WAYS.off`, let go the one it always was.
  Its `again` is `STB_again(h, act, WAYS, ctx.held)`; 'anew' from it, or from any skill's, has the skill cast afresh.
  A new hero gives his two, or, having no chain, counts his strokes (`STB_count`), and his skill's spec says `third: true`: without it he has none, and no stage of one (a stage's `has(h)`).
- **An opening** (`h.STB_open`): a perfect dodge leaves whoever struck open for `TUNE.openTime` real seconds, a mark over it. The lunge breaks its stance (`STB_breaks`, BUS `guardBroken`): one with a man's body reels, to be finished; an elite only at `TUNE.openElite` of its life; a boss is struck and no more.
  It is for the one who lies open where he points its way (within a quarter turn), at nobody, or not at all (the stick let go): `STB_means`.
  A hero whose basic attack flies (tag `proj`: `STB_afar`) is thrown back out with the blow, and has the running cut only where it would reach somebody.
- **Lying** (`STB_lies`: `felled`, and free to get up) a skill is a sweep as he rises; it spends nothing (BUS `risen`, `how: 'swing'`). **In a fall** he may dive: an action that carries him through the air says `dives(h)`; pressed, he comes down where he aims, no further than `STB.dive`, as a pad's landing does.
- **A sprint** is a hand's alone: `TUNE.sprintAfter` seconds of a clear run with nobody within 200 who knows of him. It ends a second and a half after he is seen, so he may run at them.
- **In a shared world** his own copy says which it was: a dodge its plan (`netDid` 6), a basic attack how it went (`STB_says`, `STB_hears`), the sweep, the dive and the falling cut by names of their own, that he sprints in his input. The host checks what could not be (`may`, `STB_opened`).
  What is seen beyond his body is made by `STB_show`, a maker, so every copy has it.
- **Its blows** are rows of `E.BLOWS` (the engine's section 27) and moves of `E.MOVES` under names that start with `STB_`. The Wanderer's come of them; for Codex and Dan the state says the blow and a word of a row beside it (`thirdOn thirdOff riseSweep diveCut dashCut pageDart`).
- **Seen**: `MOV.stage('step_back')`, `over_wall`, `wall_flip`, `slide`, `third_on`, `third_off`, `dash_cut`, `riposte`, `rise_sweep`, `dive`, `plunge`; `node tools/move-film.mjs step` has each among whom it is made for. **Tests:** `node tools/ed-hands-test.mjs step blade step-wire`; the yard's `tools/stations/strikes.mjs`.
- **Knobs**: `stepBack slideHit openTime openHit openElite riseHit diveHit sprint sprintAfter dashHit` (Hero, Step and blade). A dodge at a low wall or on ice in the town is the roll: its low walls are gardens.

### Hands: falls

Every blow shows: what struck a body, from where and how hard says how it goes down, how it lies and how it gets up. The pictures are the engine's (section 25) and, for Codex and Dan, rows of `24d-hero-falls.js`;
the rules are `30-foe-falls.js` for whatever has a person's body among the monsters, `24d-hero-falls.js` for the heroes; their headers are the manuals.

- **How a foe dies** is `m.lies` (`{ dieBy, lie, paired }`, any of them). Whoever kills or fells one with a picture of its own (a finisher, a throw) writes it before the blow; where it is not said, `foeDiesBy` chooses: by the side a blow came from,
  by the element, a blast (or any burst that throws) blows it away, a great blow turns it over in the air, a wall it meets it goes down, a skeleton comes apart into bones,
  frost leaves a statue that the next blow shatters over whoever stands about it, into lumps that lie and melt. Nobody a blow slays goes less far than one it leaves alive.
  The slain lie for `TUNE.corpseTime` (160 at the most, the oldest go), darkened, one kept picture each, worked out no more: what lies about after a fight tells how it was fought. A corpse is looked for as before (`ED.corpses`), only longer: what counts the freshly slain asks `deadT < DEAD_T`.
  A burn leaves charcoal. Keep a little of the coat under the cool tint so the limbs still read on a dark floor. Check it on the white stone of depth 13 as well as in depth 6.
- **Laid flat**: a blow of `TUNE.floorKb` for a man's weight (more by the root of a heavier one's, for a champion, for a rare) puts a foe on the floor in the act `floored`, for `TUNE.floorTime`, and it gets up by the way it fell. Steady for `TUNE.floorRest` after.
  A new skill needs nothing for it: its `kb` says it. One that shoves little and lays its man flat all the same says so on its hit: `fells: true`, or how many times as hard to fell, and `pins` where he goes down on the spot (10-combat.js).
  `foeFloor(m, { from | lie, by })` lays one down from code (a trip, a slam), `foeWalled(m, ang)` flat on a wall and down it, `m.lying` says how it lies.
- **What reaches one that lies there**: whatever comes from above or goes low, bursts, bolts, what burns. A cut at the height of a chest (`FAL.high`, by the blow's name) goes over it where that very cut strikes somebody who stands; where it would find nobody on his feet he strikes down at it.
  A new blow at that height adds its name, and an action that swings without `swingAction` says how far it reaches (`reach: spec => [range, half]`).
- **Over its head**: what is drawn there and whoever steps over it goes by `foeTop(m)`, which is low while it lies.
- **Out of the floor**: `spawnMonster` in the middle of a depth, without `instant`, has the undead climb out of the earth, spiders come down on a thread, imps step out of a flame, slimes well up, men step out of smoke (`foeComesBy`); half out they can be struck, and slain there they go back into the hole.
  It is posed as it is made, on every copy, so that nobody sees it stand there first: who makes one some other way calls `foeRises(m)` in the same step.
  A pack that is there as the level begins is `instant`, and stands there.
- **In the picture** a body that lies is drawn through `foeAslant(m, view)`: with its head straight up the screen it would seem to stand. Nothing in play goes by that turn.
- **A hero** falls away from the blow, whichever way he faces (he no longer turns to it), in the time it always took, and gets up on his hands; he dies by the same rule as a foe (`h.lies`), and the panel waits until he lies. A new hero's body has `pose: 'die'` and `down` until it brings poses of its own: `poses: { die_burnt: ... }` (`HFL_row`'s ids).
- **BUS**: `felled`, `risen`. **On the wire** a death goes with the foe's going and with a hero's numbers (`foeLiesSay`, `foeLiesPut`), so every screen shows the same one.
- **Tests:** `node tools/hands/falls.mjs` and `sent.mjs` (every heavy blow of every skill, at one that lives and one that dies); the yard's thrower and straw knight, `node tools/stations-test.mjs thrower straw_knight`. Films: `node tools/move-film.mjs falls` (or `hero-falls`, `thrower`).

### Hands: finishers and the throw

The moment a player sees every few seconds. `23-executions.js` (the reel, the choice, the action) is the manual; `23a-finishers.js` has every finisher, `23b-throw.js` the lift and the throw.

- **The offer is in its body.** On its knees, swaying, the key as a cap over the head of the one the button would take. No line at the foot of the screen (an action or an offer that says itself where it is has `unsaid: true`, or is `h.exeCur`);
  the touch Use button has the word.
  A foe in reach of Codex can be out of the picture on a short phone. If the cap would be cut off or hidden by controls, keep it in the same view and point the arrow at the foe. Slide it past the corners of the map and buttons.
  Each view passes its own `signs` list through the draw event. As the keys are painted they reserve their actual rectangles. Keep a neighbouring rare’s name and life together above a sign or below it at the top edge. See `knee-edge` and `rare-name`.
- **Time to read it.** One more swing or a bolt already on the way could kill the foe while the player was deciding. On the ground let ordinary blows, burns and aim pass it by for `TUNE.exeGrace` seconds. A body thrown into it still lands the blow.
  If the first offer comes later, give the same time once on that offer. The original reel still ends on time. A second player, a return to the same foe or a new aim buys no further time. Leave the opening’s own protection alone. Zero disables this grace.
  On taking hold, forget any attack queued before the grab. A fresh press can still throw the body. Otherwise keep it up until release.
  Let the key follow its head down and put the number off the other shoulder. Hold the key steady when two foes slide past each other. Honour a change of aim, the fallen friend and whatever has a prior claim on Use.
  In a shared world the host sends the key with the protected pose (bit 2048 in the foe flags). Allow one trip there and back and the display delay for a guest close enough to answer. A shot that passes by earns no flash or ember on either copy.
- **Reach.** Codex meets a staggered foe where the quill strikes. A hero’s `finishes` is 40 unless its row says otherwise, 95 for Codex. The extra ground must be clear all the way. From the opposite bank the quill can still hit it, but a grab would catch the lip instead.
  Check the lane on the host too. Keep the separate reaches for a sleeping foe, a boss and the pilot. See `read-knee`, `knee-sign`, `codex-reach`, `codex-bank` and `knee-wire` in `tools/hands/`, and `tools/films/read-knee.mjs`.
- **One grab, two ends.** The press begins it (`THR_grab`, a `tapOrHold`): let go by its end he finishes it, still down it goes up over his head; let go of in the first beat of that, with only its collar in his hand, it was a slow tap and he finishes it too. A bar under the key that fills
  says so without a word, where there is something to throw it at; a tip, once, from the third depth. It stays on its knees till his hand has it, and comes up with that (`knees: true`, the engine's section 26; a beast sags till then: the act `collared`).
- **A finisher is a row**: `def('finishers', id, { pair, fits(h, m, at), place, kicks, who, bodies, strike, ... })`. `fits` answers how well it goes here (`k`) by what is about the two (`at`: the wall, the edge, the thing, the other that reels, its back, his blade); never the last one again.
  Its picture is an entry of `E.ACTIONS` for two bodies: the engine's (section 26) or one made with `EXE_moves`. Add rows at the end: another copy knows one by its number.
- **Short by rule, long by merit.** A plain one ends as the blow has landed, half a second in all, and the body falls by itself (`EXE_falls`). An elite, the last of a pack, the first of its kind in a depth and one that uses the place are played whole;
  from the blow on a roll or a pressed skill cuts it (`fresh: true` on the action: a key held down does not). The share of time inside one is measured, not guessed: it was two fifths of a fight, it is an eighth.
  The press on a foe on its knees cuts a swing short, as a roll does (`EXE_cuts`): with the attack button held down he is always in one.
- **He goes on fighting.** People click, roll and hold the attack as the blow lands and as a body leaves his hands. So a kick that is cut short sends its foe off at once, and no blow but what it meets reaches one that is being finished, kicked or thrown (`noHit`): try whatever you add with
  the attack held, eight clicks a second, a roll at the blow and the touch assists (`tools/hands/pressed.mjs`). A Brute's throw alone may be struck, and goes back at it.
- **The two are seen.** Where one of them would stand right before the other for whoever looks on, he steps round it as he takes it (`EXE_aside`); if there is no room, his outline alone shows through (`HERO_XLINE`), and what lies dead hides him from nobody.
  Whoever stands before them on the screen is seen through as long as it lasts (`clear: true` on the action, `EXE_clears`: a picture, nothing in play), and one played whole shoves off who stands on top of them.
  At the edge of what one screen holds a party's leash holds him, and his foe comes with him (`leash(dx, dy)` on the action, `EXE_tied`). What hangs over a monster's head (its life bar, the key) hangs where the head is now, on its knees or across his hands: `foeCrown`. The name of what falls out of it waits till that lies there.
- **It dies as the blow lands**, and lies as it was left: `m.lies`, `{ paired }` (the pair's last picture), `{ dieBy }` or `{ lie }`. Whoever fells a monster with a picture of its own sets it before the blow; the corpse reads it. In a shared world it dies as it comes to rest.
  A slime trodden on, or thrown to its death, is a splat on the floor (`m.EXE_flat`, `EXE_splat`); what Codex's folio draws in goes small and to paper (`EXE_paged`), by its act alone, so on every copy.
- **In front of a grip.** A monster in the way gives up its solid bar with its body. Scenery in a depth yields to the bodies in this view. Project the turned footprint and height and paint it faintly behind them, leaving its shadow, collision and the nearby action alone. In profile the scenery already parts. A translucent shape is still scenery for x-ray purposes.
- **Up over his head** it stops what is shot at him (`takes(hit, amt)` on the action, asked by `heroBeforeHit`), for `TUNE.foeGrip` seconds; he walks. Let go, or a skill's press, and it flies where he aims (`THR_aim`): the ring on the floor says where, and whoever and whatever would answer has a ring of its own.
  Trace that first flight through the room as it stands. `THR_from` measures the pair’s last wind-up pose on copies. `THR_meets` uses the flight’s gravity, body heights, speed after impact and landing circle.
  A body can clear a nearer head or keg and hit one past the aim point on landing. A friend hits the ground as from a launch pad. Nobody moves and no hit fires in the preview. Someone who moves before it lands can escape.
  `THR_fling(by, m, o)` is the ground's flight with a finisher's numbers: through its pack like pins, dead where it comes down. A thing a body may be sent at says so itself: `takes: 3` (how gladly), beside the kinds `EXE_TAKES` knows.
- **A friend** of this device who stands by him, doing nothing, may be lifted and thrown as well (`THR_friend`: a use of each hero for the others, the last of all that asks for the button), and comes down as off a launch pad. Any press of his own lets him down.
- **How high he holds it** is the same for the lift, the walk and the throw (`EXE_measured`, `E.aloft`): a character whose body is no Humanoid says it as `aloft` (18-characters.js), or it is over his head by 4.
  The same wind-up works with bare hands and the Ferryman’s Gloves. The shoulders and hips follow the palms through the backswing, then ease onto the release trajectory. A fixed grip left Codex and Dan holding air while the load moved. Only the enchanted throw comes back.
- **A Brute does it too** (31-monsters.js, `MON_heft`): a husk, a bat out of the air or a keg from beside it, a ring on the floor from the first moment; a blow on the body in the air sends it back.
- **Off** in versus (the throw; and a friend's in a shared world), with `?moves=off` (all of it: the leap as it was), with `TUNE.foeGrip` at 0 (the lift).
- **Tests:** `node tools/ed-hands-test.mjs finish hurl pressed heft hurl-wire mends`, `node tools/stations-test.mjs finish`; pictures: `node tools/move-film.mjs execution`, `hurl`.
### Hands: what ails them

A fight is read by the bodies: who is out of it, who is about to be free, who is dangerous. What a status *does* is `05-elements.js`' and is what it was; how it is *seen* is `30-foe-ails.js` for the monsters, `24e-hero-ails.js` for the heroes: their headers are the manuals.
The pictures are the engine's (section 28) and a few poses of the game's own.

- **Out of it** is a body that does not walk its walk: in the ice (a statue, as it was caught), stunned or long staggered (it reels, its arms hanging, `ailDazed(m)`), its guard thrown open (`foeOpens(m)`), afraid (it runs with its arms up, and cowers where it can run no further).
  **About to be free** is the last third: the ice cracks and trembles, of the three stars two are out, and it gathers itself.
  **Ill** is worn over the walk and steps back for a blow: chilled, burning, poisoned, bleeding, cursed, shocked, wet, coughing, blinded. So a wind-up is seen as it always was: whatever is about to strike looks like it.
- **One row does it**: `def('foeWears', 'ails')`, by the kind of body. What is drawn beside a body, the slab of ice, the flames, the stars, the shade on its neck, is `AIL_seen(m, r)`, once, for a monster or a hero. A new status adds its word in `AIL_rig` and its picture there.
  A monster with a body of its own asks `foeWears(m)`, draws itself through `ailThrough(m, fn)`, and says where it is in `AIL_lump(m)` (from its foot to its crown, how wide; a boss's `head` and `r` are its own size already): then the ice, the fire and the rest of it are on it, whatever it is and however large.
  `node tools/move-film.mjs ails --only boss-10` shows a boss with all it can show, `beast-burn` the beasts.
- **How much is left**: `ailLeft(u, id)`, 1 to 0, on every copy of a shared world. Who puts a daze of its own on a monster says so in one number, `m.dazeK` (1 falling to 0: the Brute's, the charger's).
- **A crowd** of more than twenty that ail is posed seldomer, of more than forty in plainer poses but for the dozen nearest a hero; a statue is not posed at all, and its picture is kept. `node tools/bench.mjs --only frames --at crowd` is a hundred and fifty of them.
- **Less motion** (`game.reduceMotion`): lightning is one held pose, and nothing flickers.
- **Across a portal.** The world clock starts at zero in town and again on the way back. Keep the age of the last struggle in ice and the last contact with web or water.
  A living traveller keeps the time left on a burn. A monster in a saved room waits there, unchanged. Leave the sparks and the blood on the old floor. See `AIL_newWorld` and `tools/hands/ail-travel.mjs`.
- **Wet** (`ailWet(u)`): out of water a body is dark with it and drips for some seconds, or until it has shaken itself (whoever stands still does), so that he sees who is; and lightning finds it: it always shocks one that is wet, and leaps from it to the next (`TUNE.wetLeap`; not in versus).
- **A hero** says all he has through `heroAils`, the last thing told to his body: and never anything that moves the hand a shot leaves from. What he does on purpose, a chest, a rest, goes before what he wears. A new hero shows them by the rows of `def('moves')` (24a-stand-ins.js has most).
  He shakes himself out of the ice (`TUNE.iceShake`); a boss's roar has him hold his ears unless he rolls (`heroRoared(m)`: a new boss's roar calls it); a Bulwark's shield throws his blade back (`heroRecoils(h, m)`): that is the rest of his action, so a press meanwhile waits for it, and what ends the action ends it.
  A blow no guard holds is `MON_heavy(hit)`: by its shove, or `heavy: true` on it, as the last of a chain has.
- **The Rime Deep's braziers** (`54c-braziers.js`): fire has a blue one burn red, from afar, or a spark of his hands. Whoever a blow, a throw or the ice sends through it then burns; and where there is cold (`BRZ_cold(h)`: he is chilled, or a foe that chills is in the depth) he may kneel to it: no chill for `TUNE.brazierWarm` seconds (`heroWarm(h)`).
- **Words** over a head are said the first time a save meets the thing, no more: `MON_tell(m, id, text, color)`. The body says it after that.
- **Tests:** `node tools/hands/ails.mjs` and `braziers.mjs`.

### Hands: holds and rides

Two bodies that have hold of each other and move as one: a Brute has him in its arms, or he is up on its shoulders. `34a-holds.js` holds the rules, and its header is the manual, for a foe of your own too (a boss is a row of `def('holds', ...)` or `def('mounts', ...)`, which says only what is its own, the rest being the Brute's, and
a word where its mind decides); what it does to the two bodies is the engine's (section 31, `E.Hold`, `E.Ride`), and Codex's and Dan's poses are `34b-hold-bodies.js`.

- **A hold is a hit that says so**: `dealDamage(h, { src: m, amount, hold: 'hug' })`. `heroReact` begins it where it would knock him down, so whatever saves him from a blow (a roll, any other dodge, mercy, a shield's grace on another device) saves him from it. Never take hold of a hero any other way.
- **It asks first**: `HLD_may(m, h)`. One hero at a time in a level is had, by whatever has him (`HLD_busy`: a new thing that holds heroes is added there), and then nobody for six seconds (`HLD_K.rest`: Brutes stand together); from near and in sight, never in the first
  minute of a game, and only where nothing else has his body.
- **Its colour is its own** (`HLD_COLOR`, pink: two arms that close on the floor, `FX.telegraph({ shape: 'arc', arms: true, lunge })`), and so is a ride's (`HLD_RIDE`, green). A finisher's is orange, a takedown's blue. What is painted is what is taken: a warning whose
  foe comes on after it says by how much (`lunge`, `teleReach`).
- **He gets out by force** within `TUNE.holdTime`: presses of any button, or the stick from side to side, which a hammered key and two arrows over the two of them say. A friend's blow frees him at once. Left alone he is slammed down: a scratch, and the time on the floor. Whoever is torn free of is dazed, and so can be climbed.
- **A back to climb.** One grown Brute in a pack offers its back at half life, as the first giant did. The first blow through that mark stops there, even with mastery or several cuts on one step. It stands dazed for `bruteReel` seconds (zero leaves the blow alone) and if it comes to it reaches for the hero first.
  A fallen one stands first. Nothing that has the body already gives it up. The host decides, and the dazed act tells the others. Ordinary autopilots do not ask for an opening. The one in depth 2 keeps its own rule.
- The bar always tells the player which boss is awake. A phone held sideways can fit its name, life and balance beside the menu. Use that space to keep a close rider’s head clear and put camera changes with the quick notices.
  Give a waking boss its great title even at arm’s length. For the card alone leave that boss out of the count until it can fight. Another foe in reach still clears the band.
  Up close the low band would cover the hero. In a wide view put the name beside the two of them, clear of the buttons and the map. Keep it there as the roar throws the hero back.
  The Mother lands hard and the Wyrm strikes as it erupts. Once that blow has come, either can clear its own card. At a distance the title still plays in full.
- **His first moment on its shoulders.** It is easy to press once too often to climb it. For the first 1.2 s the use button cannot leap, nor can a run of presses less than .45 s apart. A roll leaves at once.
  When the boss topples, the last actual press still sets that interval. A lone Leap on the way down takes him off on landing. Restarting the wait during the fall used to discard a tap on a visible button.
  A climb by the hook starts at the cast. Counting again at the shoulders would swallow the first deliberate dismount. On a phone the button says what it does and tips name it that way.
- **The use button at a giant**: dazed on its feet (`HLD_dazed`), it is for climbing, at whatever life. On its knees a tap finishes it, as every foe on its knees, and a hold takes him up: a tap does it, a hold takes it in hand, and a tap may last a quarter of a second (people press a prompt so long). The key over its head has the colour of what
  it does, and its body says it before any key: dazed it has a green line round it and an arrow over it, seen from across the room. Nothing else is written where a key hangs: a rare's name is left out meanwhile (`drawFoeBars`).
- **Up there** it goes where he leans, and its fists, meant for him, go through its own pack. Each lurch costs him half a notch of three if he leans the way the blow goes, a whole one and more if not; no ride outlasts six. Its pack's blows do not reach him (his action's `takes(hit, amt)`).
  Over an edge it is gone, to his name: it falls into a pit, and in deep water or fire it goes under by and by (the act `sinks`), its hand the last of it, its loot thrown out onto the bank. At the edge it teeters first, so that nobody goes over who did not mean to. The last
  stab is an execution (BUS `execute`, `how: 'ride'`).
- **One picture**: `HLD_one` draws the two through `E.drawTogether`, limb before limb, as one actor; `drawHero` leaves the hero out meanwhile (`HLD_joined`), and what hangs over the foe's head hangs over both (`foeCrown`). That is for a foe with a person's rig: a beast of many parts
  paints itself as ever, and he is drawn by himself among them, on its back or in its mouth. `HLD_whom(m)` is who that hero is, on every copy.
  When a giant falls away from the eye, its feet can stand a row beyond its rider. Queue their shared picture at the cut through the rider, with its true depth order. A wall between the rows could otherwise remove both bodies.
  Use `worldOffset(p, { physical: true })` for the back the hero lands on. The cosmetic turn in the last picture cannot change that landing.
- **The end of either** is `HLD_ends(p, why)` alone, called by whichever of the two acts ends first, for whatever reason: a death, a phase, the level's end, a portal, a seat that is left. Both have their bodies back, he on open floor (`tools/hands/hold-ends.mjs` tries every one of them at every moment).
- **In a shared world** his presses, his seat and where he rides it are his own copy's; what the giant does to him and to its pack is the host's. The hold goes with the blow, the ride's place with his frames (`says()` on his action), a lurch by a count in the foe's record (`HLD_n`: a boss that is to be ridden names it in its `net`).
- **The autopilot** throws itself about in a hold and never climbs, but in a show. Off in versus, with `?moves=off`, with `TUNE.holdTime` or `TUNE.rideGrip` at 0.
- **Tests:** `node tools/ed-hands-test.mjs hug ride hold-ends hold-pressed hold-boss hold-wire`; pictures: `node tools/move-film.mjs holds`.

### Hands: a boss brought down

The high point of every fifth depth: the boss is spent, he leaps onto it, there is a reason to stay up there, it goes over on its whole length with him on it, and at its last it falls to a blow that is its own. `35a-boss-rides.js` holds the rules and `35b-giants.js` a row for each boss (`def('giants', ...)`); their headers are the manuals.
What they add to a boss's fight is written there, and nothing of it costs one who does not want it anything.

- **The moment comes in every fight**: as its life comes down to each of its phases, whoever fights it and however hard (`m.onBeforeHit` holds an awake boss there through the rest of that step so simultaneous hits cannot skip it). The next phase waits for the opening.
  A boss is also spent when its balance is gone (heavy blows, blasts, bodies, vents) or it has run into a wall. A new phase of a boss needs nothing for it.
- **It is seen from across the room**: on a knee, its light gone out, slow motion, the green line and the arrow of every ride. The King's fire says how long one has: it comes back as the grip goes.
- **Keep him in the picture.** The camera follows the rider's motion in the chosen view. In a top-down view the long flip back from the Brood Mother can cross the life bar just as a high leap can in the side view.
  The Wyrm's rearing neck leads its rider up. A close-up keeps room for the face and both hands. In a party on one screen, use the group's positions for the zoom and the rider's path to aim the camera.
- **A close view.** The head can be inside the screen but outside the image the engine draws first. `WYS_actor` asks for a larger image for a close view of a humanoid boss and when it carries another body. Even at ordinary zoom the King’s sword needs that room as he falls.
  The renderer shares one larger image on demand. The pair still sorts at the giant’s feet. Keep the grip and attack key together beside the head where the boss bar would cover them. Place a displaced climb key clear of the hero coming for it.
  `tools/hands/boss-ink.mjs` checks the bodies, `boss-signs.mjs` the signs and `tools/ed-rider-test.mjs` the paint that reaches the screen.
  For the last blow, look up the King's blade before the jump. The camera cannot catch up once the hero has left the hilt. In a split, make room in that window alone.
  Keep the hands in frame, the face clear of the map and the fallen King in the same large drawing area through the impact. Let the news wait for the landing. See `boss-last-view.mjs`.
  At the closest side view leave room for the whole crown as the player takes aim. At the leap, ease in the last of that room. A camera cut on the first step looks like a hit.
- **A sword for a counterweight.** The Cinder King reaches for the climber with his empty hand. Keep the blade out to the other side, let it swing as he bucks and take the push of a departing rider in the direction of the leap.
  The engine's `armedMount` option uses the ordinary climb's beats and grip points. Sit back on the hands and bring up a knee. Hold both figures to the same turn, or the nearer shoulder sweeps across the rider and the grips part.
  As the climber hangs, sort the folio and the beast at the shoulders. The middle of the body can put the face inside the cape. Follow the feet as the climber sits, so the crown can hide the lower legs again. See `tools/moves/holds.mjs` and the King in `tools/films/bosses.mjs`.
- **A back near the ground.** A grip at arm's length under a low neck would put the rider through the floor. `HLD_lowBack` takes him straight to the moving handholds on the Brood Mother and the Wyrm. He vaults up, plants both hands and settles into the same seat on the same beat.
- **A reason of its own** for each to stay up there (`mounted`, `rides`, `wounded`, `walled`), and something that is off it for good once it has been down (`part`, `m.BRD_x`, drawn by its own part), with the pattern that went with it.
- **Its last** is held in `killUnit` (`BRD_stays`): 1 life, on its knees, the finisher's key over it. The use button or a fresh press of his attack is the last blow; a held key is not (it carries him somewhere), it merely slays it a second later. A blow that must kill a boss outright says `tags: ['execute']`.
  Its own last blows are finishers with `kinds`, one for the floor, one for its back, one for on top of it (`m.BRD.from`).
- **What asks what a boss is doing**: `BRD_busy(m)` (spent, ridden, down, at its last). A mind that has a body of its own to move (the Wyrm's `m.hz`) moves it by its row's `moves` in those acts.
- **The autopilot's** plain fights have none of it; a show's rides. A clip or a moment that wants it says `hands: ['giants']`.
- **The Wyrm's jaws** are a hold like the Brute's arms (`def('holds', 'jaws')`, a pattern with `may(b)`, asked before it is picked): warned of in pink, out of by force, and then it is spent. **A crawler on his back** (the act `clings`) leaves him his legs and his blade, and dies as he rolls.
- **Tests:** `node tools/ed-hands-test.mjs boss-ride boss-ends boss-wire boss-view boss-mount cling`; pictures: `node tools/move-film.mjs bosses`.

## Hands: the yard

The playground's grounds for the moves of hands (`docs/HANDOFF-HANDS.md`, G2), in `93-playground.js`: the farm (tools, beasts, what grows), the fair (feelings, dances, music),
the row (what ails him, a numbered plate each), the ring (fighting) and the works (what is heavy); and over the range's own cells its other arms (a crossbow, a gun, a staff, a wall to shoot over, a gun on a post, the saddle). Each has a section of its own whose head says what stands there and which places are open, with their coordinates.
Emberdeep's own play has none of it: a move goes into the game's parts once the game takes it.

- **A station is one block** (GROUNDS OF STATIONS in the file is the manual): `station('ring', 'thrower', { spot, sign, howto, ...hooks })`, in its ground's section.
  Its reset point, its plate over it and how many how-to lines it has are in the block, so no shared list is touched, and its address is its name: `#playground/yard/<hero>/new/thrower`.
  Any hook of THE SOUTH SIDE may be in it: `enter`, `reset`, `step`, `after`, `usable`, `use`, `state`, `people`, `targets`, `struck`, `draw`, `info` and the rest. Those that do answer nothing; those that are asked stop at the first that answers;
  the words of `state()` are laid together, every ground's, whether he stands, sits or kneels.
  Its reset point is two steps off what the use button works there, so that whoever comes by the address reads the how-to and not a prompt in its place.
- **A ground sleeps** while he is more than 13 cells off it: then only `draw` is called, while it is on the screen. `busy()` true keeps it awake; `sleep()` ends what goes on by itself (a sound, a thing in flight).
  In the version as in the game `still(dt)` is called in place of `step` and `after`, and `turned(v)` says which version it is.
- **What ails him** stands beside the plates (the row's section, WHAT AILS HIM, is the table). `trap(n, id, wind, { strike(), wound(), step(dt), ... })` is a plate whose thing winds up from the foot for `wind` seconds and then strikes once: who runs over it is past it,
  and who stays has it, for as long as the engine's section 28 says or until he does what the sign says. An ailment that leaves him no hands takes his presses (`noHands`): no cut, no roll, no prompt. `ailWords` names what he has in the band wherever he got it.
  A trap with `cut()` is cut from anywhere on its plate and whichever way he came (`goesFor`): try each thing as he meets it, along the row, and not only from the good spot.
  Four of the yard's own are entries of `E.AILMENTS`: `pgHung` (by the steel in his hand, which `THINGS` say they have: `steel`), `pgMired` (its strength told at every step, so the page says what frees him), `pgSpell` and `pgDoze`.
- **At the row** `plate(n, id, { on(P), off(P), ...hooks })` is a station whose sign and reset point come from its plate; `PLATE(n).thing` is where what ails him stands. What `on` begins `off` ends: it comes however he goes from the plate,
  put at another station or out of the yard, and another hero in his place, or the other version, is an `off` and then an `on`.
- **What he can have ready is `THINGS`** (its head is the manual): a thing has a quick `slot` (1 to 4: the sword, the bow, away, his fists) or a `rack` and a `peg`; the attack button with it cuts (`cuts`), aims and lets fly (`aim`, `fly`),
  or does what the thing says (`press(m)` on the press, `hold(m, s, dt)` while it is held, `let(m, s)` as it ends). It is seen as a weapon of the figure's (`weapon`), as words of his figure's state (`state`), or drawn by the page (`hand(w, k)`, at `w.rig.J`'s hands).
  `off` puts something on his left arm beside his own sword (a shield, a second blade, a torch: the engine's; `onRack`: how it stands at its peg), `both` says that a weapon wants both his hands (a bow, a gun: his blade goes to his hip first), `shots` and `load` that it has to be loaded.
  `take(m)` tells it that it is his, before its first press too, and `quit(m)` that it is no more. One is his at a time, until another is, a slot is pressed, or he hangs it back. `isHis(id)` asks; `setReady(id)` readies from code; `PG.ready(id)` does it for a test.
- **From behind his guard** the attack button is the blow of what he guards with (`bash`; `ARM`): the shield driven in, two blades together, the fire at a face. It opens another's guard: whoever can be opened asks `ARM.hits(list, test, fn)`, as he asks `blade.hits` for a cut.
  In the saddle the same button is a cut leant out low on the side of the nearest of `LEANT`. The shieldman (`SHIELDMAN`) in the ring's middle is a body of the engine's (`E.Mover`) with a guard that wears: his rules are `knock`'s.
- **Whoever stands at a sign to read it is let be.** The shieldman and the range's knaves strike only at who has a quarrel with them (`sore`: who cuts, shoots, guards, takes cover or steps up to one), and the street's lookout spares who is at the gun beside him (`byGun`).
- **What is shot** meets the grounds' `struck(a)`: an arrow and a bolt in flight (`arrows`), a gun's shot on the instant (`rayShot`: `a.shot`), a staff's light (`orbs`: `a.spell`, 2 for the one that bursts). What he aims at is `mark(way)`'s answer, and has four corners about it.
  It must be seen in every view: from above the picture reaches some sixty units up and down from him. `shootsAt` names what he shoots at from a place of his (the wall's lawn, the gun, the saddle), and the picture leans that way as far as it must (`pictureLean`).
- **A rack is a place with pegs** (`RACKS.arms`, `music`, `stand`, `tools`, `garden`, and the range's `bow`, `balls`, `guns` and `stone`). It says nothing of what hangs there: the thing says it. The list of the pegs taken is in the head of RACKS.
  A weapon goes from its peg into the hand that takes it and back (`atPeg`; the engine alone would have it at his hip while that hand is at work), and what goes on his left arm does (`offAt`); `hilt` says how far up its shape he holds it. An attack pressed on the way there is the thing's own, as soon as it is his.
- **The gestures' wheel** has three pages: `GESTURES` (what he says), `FEELINGS` (what he feels) and `EASES` (dances, a seat on the grass, a knee, hands on hips). A row is `[id, seconds]` for a held pose of the figure's,
  `[id, -1]` for an action of the body's by that name; its picture is `THING_ART`'s. Codex and Dan have the wheel too, with those they have a row for (`24b-feelings.js`; `canMake(id)`). One that goes on is ended by being picked again.
- **The last steps**: a prompt comes up further off than his hands reach. `goDo(to, can, then)` walks him there and does it, and the stick, an action or a drop ends it;
  `canGoDo(to, can)`, for a station's `usable`, says beforehand whether that would end well, so nothing is offered through a fence or a wall. `seatsAt(list)` and `newSeat` are the hooks and the seat of a bench.
- **The fair's tune**: `tune()` says whether it plays, on which beat it is and how far through it (game time, so a replay has it the same). It is a song of its own (`72-music.js`), begun as he comes near and given back as he leaves. The stage's ten boards show its notes, and in white the ones he plays.
- **Whoever plays plays along** (THE INSTRUMENTS, and `72-music.js`'s head): a lute, a pipe, a drum and a horn. His notes are a part of the song, layers of it that are silent until he plays (`musicPart(id, on)`), so they are on its beat and in its key whatever the device's sound lags,
  and what the synthesizer had of that part steps back. `instrument(id, peg, cue, o)` makes such a thing; another song takes players by a list of `parts`. With no such song on he plays his part alone (`musicSolo`).
- **The fair's people** (THE PEOPLE) answer whatever he makes of the wheel (`ANSWERS`: a row a gesture) and come to a show: `fair.show.k`, 0 to 1, is how they like what he plays or dances. It grows slowly by itself, faster on the stage, by something new,
  and most by a stroke on the beat (`stroke`, `BEAT_NEAR`); at 1 it is an encore. `guestPlan` says where one of them is to be and what he is at there: a later station that wants them somewhere says so there.
  They go there on their feet (`guestStep`: round what is in the way, up the stage's front with a hop), are never put anywhere, and keep out of the line from the eye to him. While he performs on the stage the camera leans toward them (`leanTo`: `game.cam.offset`, null again after it).
- **The green** (rows 124 to 142, columns 1 to 44; its head, THE GREEN, is the manual) is for games with a ball, for work and for thought: nine pins, two holes, a pitcher, a ball kept up, a goal, a strong man, a fence to whitewash, a desk, a spyglass, an old door and who lives behind it, a plate that shakes the ground, a deer over the wall.
  Each game is the attack button and the stick, and counts: a slate beside it says how it goes and how it went at best (`slateDraw`), `TALLY` keeps the day's bests while the page is open, and the desk writes them down (`PAGE_ROWS`: a game's best is a row there). What he plays with lies on a rack; whoever only reads a sign is thrown, shot and struck at by nobody.
  A game that has him says so by four hooks any ground may have: `faces()` keeps his face to a point, `led(dt, I)` is what his body is told while the stick is the game's, `looks()` is what has to be in the picture beside him, and `eye()` what the picture is of in his place (a long ball, what a spyglass sees).
- **The green's people** (`LADS`) are bodies of the engine's with hands and a figure each: `ladGoes(L, x, y, pace, mood)`, `ladDoes(L, action, o)`, `ladSays(L, what)` (`playground.green.<who>.<what>`). How they walk is what their game has done to them (E.MOODS).
  The street's people have a walk and a pace each (`WALKS`), and what happens to one shows for a while (`over`): run into again and again he sulks, greeted he skips.
- **Off the green**: `MARK`, three rings under the cliff for whoever comes down under his sail; and THE SHORE: out of breath under water he is washed up on the nearest dry bank (`bankBy`, `ashoreNow`), and it costs nothing. START AS has a row for how he walks (`START_MOOD`).
- **Is all of the engine in the yard?** `tools/yard-names-test.mjs` reads its lists, and every action, reaction, blow, fixture, beast and thing a hand can hold has a station, an entry of the wheel or a reason there. A new name fails it until it has one.
- **The dance for two** is `E.together`'s round (`danceWith`), and `danceEnds` lets go of her from any moment of it (`act.finish(true)`, the engine's section 29): a step back each and a bow, or he goes his way and she bows alone. What his hands had is out of them for as long (`handsOwn`).
- **What is held high** (THE STAND) is `heldHigh(id, peg, thing, o)`: the attack button has it up and down. Up at the fair the lantern brings dusk (the game's `lights.ambient`), the umbrella rain, the flag a parade along his trail (`fair.sky`, `skyStep`).
- **`seat: true` on a thing** has it held and pressed on a bench too (`atEase`, `canPress`), and **`draw(r, at)`** draws what comes of it wherever in the yard he is. What leaves his hand on its own (a drop, a seed) begins at `seenAt(p)`: in a steep view his figure is drawn from lower down than the world.
- **The garden** (at the farm): `bedAt(x, y)` is one of thirty-six beds, `{ seed, wet, grow, dry, age }`, for whoever works the plot. Seed and water together grow; seed that lies dry is the birds'.
- **The attack button may be a ground's** for a while (a dance's shout): its `step` takes the press (`I.suppress('attack')`), and its hook `strikes()` says the button's word.
- **Words**: `playground.sign.<station>` (24 letters), `playground.howto.yard.<station>.1` and on, `playground.thing.<id>` (8 letters: it is the attack button's word too), `playground.prompt.<id>`, `playground.say.ready.<id>`, `playground.gesture.<id>`.
  Several packages at once: each has a line of its own at the end of its ground's section to write its stations under, and that line names the words after which its own go in `93-playground.lines.json`, so no two touch the same lines.
- **The tests**: `node tools/hands/yard.mjs`, with no browser, goes through every thing and every station by their blocks and names what one lacks: its words, its picture, a peg to itself, free ground to stand on, a sign clear of the others; it takes each thing off its rack, uses it and puts it back;
  and by a station, a plate and a thing of its own (`PG.make`) it holds the calls to what their manuals say.
  `tools/stations/music.mjs`, `crowd.mjs`, `stage.mjs`, `stand.mjs` and `beds.mjs` hold the fair and the garden to their play;
  `ailments.mjs`, `shieldman.mjs` and `range-arms.mjs` the row, the left arm's arms and the range's to what they do; `beasts.mjs`, `farm-work.mjs` and `works.mjs` the farm and the works. `racks.mjs` and `trough.mjs` there have a thing walked up to from every side at three sizes and pressed as its prompt shows, and a weapon in his hand on the way.
  Part 29 of `tools/ed-playground-test.mjs` has what is seen, and pressed by each hero in both versions. What a station does wants checks of its own beside them.
- **The gorge and the court of bells** (THE WAYS, THE COURT, THE HOOK; rows 104 to 123, columns 44 to 84) are for the ways along that the engine's section 35 has beside his feet: along a wall and up it, round bars, down a rail standing, a hook on a line; and nine bells, each hung where one jump of his has it and no other does.
  A rule of that section is a body's, and he has one body for the whole yard: `waysHere` switches each on where its stations stand and off again, so an older station's jump at a wall is what it was. A string of small lights shows the way of a move (`lights(id, points)`): each is picked up as he goes through it, and all of them are a word.
  A bar, a rail, a wall and a low roof are narrow and a hand is not exact (a pair of keys runs eighteen degrees off the yard's lines in the turned view): on the run up to one the stick means its way (`leads(from, to, o)`, `ledBy`; HE IS LED).
  Whoever adds such a station gives it a line, and tries it by `F.keys` in the isometric view: a test that pushes the exact way sees nothing of it. Codex and Dan go round a bar by the pose they have for a rope (`barRoot`).
  What hangs by its height hangs by his (`hung`, `courtFits`): at double his size a plain jump must not have what the long one is for. A far rock is further than any jump **and** any edge he could catch at the end of one: a sprint and a jump reach some 95 and his hands 36 up.
- **The hook** bites what `hookMarks` lists: the grounds' own (their hook `hooks()`), the pots, the slimes, the straw men, the shieldman's shield (`shieldTorn`). A mark says what comes of it (`by`: `yank`, it comes; `reel`, he goes), and its `end` is what the ground makes of that. A solid is off the map for the throw (`away`), or the line stops at it.
- **What is worn** (`worn: true` on a thing: a board, a sledge, skates) is on his back and not in his hands, which stay his own; `gone(m)` is while it is under his feet. `howto` and `using(m)` have the foot of the screen say how it is worked, in place of the station's lines.
- **The company** (THE COMPANY) are bodies of the engine's (`E.Mover`) with figures, made by `somebody(id, x, y, facing)`, whose looks are `WHO`; `walksTo(P, x, y)` is a stick for one of them, round what is in the way, and `told(P, line)` a line over him (`playground.folk.<id>`). They play the engine's pairs (section 36) with the hero or he with them.
  Whoever is the other of a pair is busy till it is over (`withHim`, `busyWith`); while that is the hero, his hands are not his (`pairHas`, in `noHands`). `greetable()` is whom he can greet from where he stands: the wheel of gestures then opens at its page for two (`GREETS`, `greet(id)`).
  His body is told his figure (`mover.rig`): by it the engine draws the two of a pair as one, or whoever he carries hangs at his shins as seen from above.
  A new body of his (a reset point, Y) and a new figure (N, G) end what the one before was at (`companyCuts`): a pair of which one body is dropped is never over, and the other would wait for its end for ever.
  Whoever has to be back at his place for the next time is put there while neither place is in the picture (`unseen`, `forgotten`), or goes there. Until then he is where he was let go of: his ground stays awake for it (`busy`),
  and he is drawn by `friendsDraw` and not by his ground, whose cells may be off the screen.
- **Out of hearts** a person goes down on his elbows and crawls by the stick; the lad of the gorge comes running, from out of the picture where no nearer way leads to him (`helpComes`, `wayFrom`), and pulls him up; a jump press gets him up by himself. `heartLost(out)` is every hit that costs a heart.
- **The bench** conjures what a move needs: a fixture for the work of his hands (`ACT_PROP`), and somebody, a wall, two bars or a crate for what wants another or a thing to go along by (`ACT_PALS`, `palPlay`).
  `tools/stations/ways.mjs`, `rope.mjs`, `runners.mjs`, `court.mjs`, `hook.mjs` and `friends.mjs` hold all of this to what it does.

## Hands: Emberhold, and what a hero says with his

The town's people talk with their hands and use what stands there, whoever comes home from a deed is met, and a hero has a wheel of feelings (`docs/HANDOFF-HANDS.md`, A5). `56-town.js` has the people, `56b-town-life.js` what they do together and for him,
`89-feelings.js` the wheel, `96-hero-manners.js` what a hero does by himself; each one's header is its manual. None of it is told by a text, and none of it is ever in his way: whoever runs up to him is no wall to him, his merchants serve him where they stand and at their shops, and any stick, roll or blow is as fast as without it.

- **A person's hands**: `signs(n, name, o)` has him make a gesture of the engine's (`E.GESTURES`) over whatever he is at, `hush(n)` lets go of it, `tells(n, word, h)` says a word of `TELLS`. A talk's line has its words beside it (`hands: { intro, 0, 1, .., extra }`): one after another for as long as the line comes in, then he listens (`hears`).
  A new line needs its word: `tools/hands/townsfolk.mjs` asks for one. Seren says hers in light (`GLYPHS`, `serenDraws`).
- **`n.busy(n, dt, rs)`** has a townsperson to itself for as long as it stays there: his work, his way about and his greeting wait, and he takes his work up again where he was in it. A step of his round with `name` is done by `beat[name]`. `n.seat` (how high) keeps him on his seat while he greets and talks.
- **Whatever happens to all of them** is a crowd of `56b`'s: `TWL_joins(C, n, fn, wait, out)` calls one of them to it, and it ends for him as the hero wants him for something (`TWL_wanted`). Its one thing, `TWL_life`, is stepped with the world, and behind a panel too: `C.held`.
  A shopkeeper who has gone out (`out`, his way home) has `n.post`, and `townUse` offers his shop at his place as well as by him: whoever takes a keeper from his work gives him that, or the shop is shut meanwhile. He runs home as a hero makes for it (`TWL_makes`, `TWL_race`).
- **Two who do something together** (`E.together`) are `TWL.pairs`, which the town steps to the end. A hero's own action steps his pair till he parts from it (`pair.part()`) and then pushes it there: any press may end his action, and nobody else would finish the other's half.
- **Where people wait for a hero** is `TWL_ring`'s to say: each at his own place on the picture, or as little off it as keeps him clear of every hero of a party, of the others, the stone, the title, the map and the thumb's buttons, and further off than his prompt reaches.
- **A homecoming** is once for each deed: `h.deeds`, saved (`SAVE_KEYS`), `{ d: the deepest the town has heard of, b: [the depths whose Warden he has felled], n: how many of those it has heard of }`. A save from before is heard of already. `TWL_from`, the last depth he was in and its song, is what Finch plays of it.
- **On the wall of the tavern**, one peg for each planned Warden (the King's crown, the Mother's egg and the Wyrm's tooth), and the horn for the first one slain past the plan. These are four little places in `deeds.wall` (0 empty, 1 won, 2 hung).
  Old deeds and bests go straight on the wall. The party sees all its trophies. Each hero sets their own in place. The lift replaces the victory gesture if they came straight home, and gives up both hands to anything they do.
  The picture follows the two palms to the lip of the shelf. Only when it rests there does the wall remember it and the room cheer. Thus a roll out of it loses nothing. The peg names the piece and its depth in the prompt so that the writing stays clear of the hands.
- **A use of the town's** (`addUse`: a seat, a job at a counter) comes after its people, its stone and its stash (`townUse`), and takes `can(h)`: for what would hold him, only once he has stopped (`TWL_rests`), for people tap the use key all the way to a shop. Somebody who offers a hand (`n.offers(h)`) comes last of all, so no merchant's prompt gives way to it.
- **`feel(h, id)`** is what the wheel does, for anything else that wants a hero to show something; BUS `feel` `{ h, id }` says he has. The words `act` and `actN` of his state carry it to every other screen; a client's word of it is looked up in `FLS_KNOWN`.
  `FLS_BIG` has a person's gesture for a word whose own is lost at 30 pixels (a nod, a shake of the head); one hand speaks with the left, for the right has the blade. In company `FLS_says` stands the wheel's picture over whoever shows one (his state says `shown`).
  The wheel is the use button held with nothing to use: a fresh press, standing, out of a fight, no prompt over him nor in the last half second. `h.picks`: he chooses by the way he pushes, and nothing else may read his stick (`heroAim`, `MOV_stick`, `netExtra` ask it).
  A use of rank -5 or under (`FLS_K.low`: what is offered whenever nothing else is, as a hound's that has sat down at his heel) has the tap alone: held on, the press is the wheel's.
- **`heroManner`, `heroWaits`** (96) lay a gesture over a hero who has nothing in hand: a new moment is a row of `MAN_SET` and whoever calls `MAN_play(h, id)`.
- **Tests:** `node tools/ed-hands-test.mjs townsfolk homecoming home-played feelings feelings-wire` (home-played: as people play it, the stick held and the key tapped), `node tools/ed-manners-test.mjs`. `window.__edTown`, `window.__edFeel` are their handles.

### The Last Coal

The road story owns the top of the room until its last line. Earlier controls and directions keep their reading time for afterwards. Both players share a verdict at the table. A guest’s rescue goes to the party’s notice feed so standing loot cannot cover it. Keep labels off a grip and seat markers outside a call from the cage.

The open door under the mug in the north-west corner of Emberhold is a house of `57-quarter.js`, entered from the square or by `#tavern`. The party goes in as one and comes out on that doorstep. With `?moves=off` the door only shines, as it did. The square is still a straight run from the stone to the smith. The windows of the town are always at dusk.
At the steep pitch, paint the roof in the order of the front wall. Raise the little gable over the open entrance and cast its light across the boards. The hero stays in front of the eaves at the first prompt.

Inside, Finch has taken his evening seat on a table and the cat sleeps by the fire.

- A dish hangs on the seat before it. At the first bite of the pepper pot, the moon dumplings or the trail cake (`addUse`, `TVN_dine`), that seat's hero pays `mealGold` and remembers one word, `h.supper`, in his own save. The stick or a tap gets him up, and before the bite the coin is still his. Listening is free, even to a guest who has already eaten.
  Codex puts a spoon to its mask and Dan comes down to the bowl, scythes curled out of the way. The engine's `eat` and `toast` and the two gestures of the other bodies keep the same beats.
  Ketta’s loaf gives the free hand a crust. The seat and the lift use the same planted steps (`HME_plant` in `54f-delver-bodies.js`). Let a foot turn in the air and give each heel a mark on the boards. In profile keep both marks when he turns to listen. `stool-steps` checks all three diners at once and the turn back to the camera as they stand.
- Mira names the first destination on the party leader's waystone. `TVN_road` reads the visit about to be made without counting it, including the two chosen openings. Lope names its elements. Ness tells who holds the stone shut or whether it is open. Wilk tells how to work a seal **if** there is one.
  The powers in the party, the other rooms and the floor available will still have their say when that vault is laid out.
- The meal is kept through a trip back down a portal. The next **new** depth spends it at the landing. Stew mends life, dumplings restore ember and the cake adds full flasks (`mealRegen`, `mealEmber`, `mealFlask`). Each is a buff of that depth alone. It waits behind a portal for the hero who bought it. Nobody in a round or a moment goes to the tavern.
  All who walk in on one machine see the same hands, tables and talk, each with his own stool and bill.
- The tavern puts a real cup in Codex’s gauntlet or Dan’s claw. `needsProp` keeps those gestures off their wheels elsewhere, where there would be no cup.
- At the bar's end one press buys everybody a drink (`roundGold`). Wilk and Ness put their mugs together. One turn on the low table is for one or two, the button again changes the step, the attack is a stamp and a direction carries him off it. Finch answers the stamps as he does outside. `TOWN.cheer` brings the room round to the arm table.
- Try `node tools/ed-hands-test.mjs tavern` and `node tools/move-film.mjs tavern`. In the page `window.__edTavern` has the dishes, the road and the table.

### Varr's table

- Keep Varr’s breath in sight. When the room is narrower than the phone, the map limits can put a shoulder behind the touch controls. While everyone in the one view is wrestling, ease the table just inside the clear part of the picture. Keep the current zoom, seats and timing.
- Take the west stool with Use. The next press puts down the stake. Leave before that press for free. Leave after it and Varr keeps the stake. Win both stakes or lose yours (`armStake`). Without the gold the bout is practice. The roll of honour on the east wall remembers each winner over Varr (`h.deeds.arm`, how many, absent on older saves).
  With the stake switched off it still remembers.
- A second player's Use takes the opposite stool before the stake goes down. Between friends, no money or marks. Varr stands up to call the beats. Both players get their press on the same step. An even match ends in a draw. As elsewhere in Emberhold, local parties share it in all their views. The town is outside shared-world rounds, races and versus.
- One shove a breath. Catch him as he draws air (`armOpen`). A hasty press spends the chance. Holding a key never repeats the shove. The cadence changes after each win so that it pays to watch. Press Use or the first attack while the hands are locked. The two share section 31's blade lock for the contest of strength.
  The clasp travels on a circle about the line through their two elbows, which fixes both forearms' lengths right down to the wood. The table and the bodies draw in one character projection so the two hands meet even from above. A panel holds the bout and its poses still (`keepsPose`).
- `node tools/ed-hands-test.mjs arm` plays it, `node tools/move-film.mjs arm --measure` shows the catch and pin.

### Hands: back in Emberhold

Eight people, with the same faces and names in every depth and when they walk back into town. Reuse the look and the story, never a body left standing on another floor.
The party leader's book tells who needs finding. The rescue belongs to everyone who made it. The gifts belong to the people who earned them.

- `54e-lost.js` keeps two sets of eight bits per hero. A bit in `deeds.delvers` means safely through the stone. Its twin in `deeds.welcome` waits for the first word from a friend.
  Missing or invalid records confer nothing. `deeds.below` remembers where someone was carried off. A retry must be deeper. Give each depth's own encounter first call, then a search party's next chance, then anyone still missing.
  This leaves a way to find them all even after the planned depths. An exhibition can reach the stone without writing either outcome.
- `57f-home.js` gives the cook a place by Mira, the other seven their own places in the square. Someone asks before a rescue, or calls out on seeing a familiar face. Only one welcome at a time so the other voices can be heard.
  Nobody names Tarn before he is found. Mira leaves the stove to put her arms round Ketta, choosing a stretch of the bar away from a customer so the hug can be read in profile. Pip has someone to race.
  Talk to any of the eight about their trade. The second line changes with the visit (`deeds.calls`). Doors within the town keep the same day. Hands draw the line of a bow and open a sheet between them. A tool gives way to a greeting.
- `54g-gifts.js` takes a copy for each hero on arrival at a new depth. A rescue never changes the battle they have just fought. A return by portal never refills the gifts.
  Ketta's fourth stool sells a crust for the price of a normal meal, with armor on the same terms. Penn chalks crosses on the map without revealing rooms or which chests bite. Gant saves a failing bridge, even for someone following, but a deliberate cut still works.
  Sere sends a single arrow down a clear line at the beginning of a fight, sparing packs at rest. Kitt trims the fuse on a door you brace. Tovi lends speed to the first steps, Vey a belt light, Tarn a bell that sends the pack back once when life runs low.
  Sere shoots from nearer the shoulder if the space behind is occupied. In front she waits for a clear line. A travelling bolt can give `accepts` to stop harmlessly on the wrong person or thing, and `hit.noClatter` to leave sleepers alone. The test `covering-shot` puts powder and cursed chests in the way. A shot the player takes still lights the fuse.
  All eight gifts can be turned down to zero in **Loot & gold → Back in Emberhold**. The story stays in the save with moves off. None of it is needed to open a waystone.
- `node tools/ed-hands-test.mjs home-again keepsakes` follows the return, visits, gifts and the next departure. `node tools/move-film.mjs keepsakes --measure` shows the cooks meeting, the fourth supper, the children and the covering shot.

### Hands: Harrow's yard

The anvil and the man of straw are the square's (`57d-forge.js`, `TRN_enter`). Both players see the same hammer and the same post, even on separate halves of the screen. Each pays for and wears their own piece. A shared-world round has no portal home (`98-hub.js`), so no money is spent there.
With `?moves=off` the smith carries on working as before, and a piece with hammer marks keeps them in its save and gives no bonus for them.

- **The last piece he tempered** is his at once as ever (`LOT_temper`). The chance to finish it by hand waits at the anvil. A tap still opens the shop. Hold to take up the hammer, then strike as the iron turns white. He may use any attack or the same button he took it up with. A roll or a step leaves it to Harrow.
  A press belongs to the heat he saw when he pressed it, the sound and the sparks to the impact. The smith keeps the tongs on the tang and answers with his other hand. The blade draws out with every stroke.
- **What he keeps.** Each good blow of the three gives its wearer `TUNE.forgeMark` increased damage, written on the piece (`it.marks`, best of any one set so he can never spoil it or build a stack on the same blade). After two pieces (`deeds.iron`) he can take his weapon straight to the anvil. The price stands there, and the first blow pays it.
  Each time he has more practice he is quicker.
- **The post** has the Gallery dummy's spring and takes real hits. Each hero's running total stays close to it until there is a break in their blows. At range it can stand by the shoulder, out of the way of the points and the talk prompt.
  The powers that wait for play below can answer the player here too, close to it, so he can try them on a target that gives no kills, drops or experience. With the third hit the sack on its head comes off.
  Pip runs after it and jumps to fit it back on the peg. The fight can go on all the while.
- **Checks.** `node tools/ed-hands-test.mjs forge` and `node tools/move-film.mjs forge --measure` use `window.__edForge`.

## Beasts, tools and heavy things: the yard

The playground's half of A7 and A8 (`docs/HANDOFF-HANDS.md`), in `93-playground.js`: the farm's herd and its work, the street's dog, the range's horse, and the works, the ground south of the row. The engine has the bodies and the strength (its sections 32 to 34); what is here is what each is for.

- **A beast** is `newBeast(id, manners, look, [x, y], o)`: an `E.Body` with its figure (`rig`, an `E.Beast`), a name (`playground.beast.<id>`) and a mind. `MANNERS` says what its kind is like (how fast, how shy, what it eats, its voice, and what it does all day by turns),
  `HERD` who lives on the farm, `RANGES` the ground each keeps to. A ground that has one calls `beastStep(b, dt)` in its `step`, `beastPose(b, dt)` in its `after` (what is on his arm goes where his body has gone) and `beastsDraw(r, list)`.
- **What it does next** is asked anew each step (`beastPlan`): in his hands, afraid, called, hungry, at dusk, its own mind, its own day, the first of these that holds. `b.mind(b, dt)` is a mind of its own over its kind's day (the hound's, the cat's); `b.lead(b, dt)` has it whole for as long as it is set
  (the line at the great turnip, the ram at his door). Both answer `{ to, v, near, face, say, look }`: where to, how fast, and the words of its figure there; `straight: true` goes round nothing.
- **To stroke one**: the use button, a tap for two strokes, held for more; at the third it is his friend (`b.trust`) for as long as the yard is open, comes to a beckon, minds no blade and helps at the great turnip. Pressed again meanwhile: on his arm (`MANNERS.arm`: the engine's cradle), onto its back (`BACKS`), or over it rolls.
  Codex and Dan stroke too (`pet`, `54c-hound.js`). In the choice of what the button is for, a beast comes last (its kind has no rank with `E.Use`): a peg or an apple in reach goes before a hen that stands there. It is offered only where he could do it (`mayStroke`: the
  engine's `canPet`), so not through a fence. Only a sprint is running at one (`pelting`): at his plain pace a shy one stands, looks at him and lets him.
- **Where they go**: `roadTo` is a point on the way where the paddock's fence lies between (the gap, or a corner of the shorter way round); `beastStep` asks it for every place a mind names. Whoever is off his own ground goes home by himself, unless the hero has set him down there, ridden or led him there (`b.led`), and is by.
  Nothing is pushed further than a unit a step, and always through the map's `collide` (`nudge`, `giveWay`): with a fence behind it a beast stands, and he is held off. Beasts go by `nearMap(b)`, the yard's map with the solids of their own ground alone.
- **Away from its cells** a ground stays awake and is drawn for as long as its `busy()` says something of it is with him: what he carries, rides or leads off the farm, and whatever of its own lies where he may see it (`abroad`). A station whose things can leave says so there.
- **Nobody is hurt.** A cut near one frightens it (`scare(b, from, secs)`), and a hen that cries has the cock after him (`hensCry`): three pecks, no heart.
- **What they eat** lies in `farm.feed` (`{ kind, x, y, left, lasts, his }`); `FEED` and `MANNERS.eats` say who has it. What he holds that one of them likes (`H.feed`) is given by the same button, off his flat hand (`fromPalm`), and the pail of oats held out does it for all of them.
- **The hound** brings the stick, down off a roof too (`springStep`), and with the spade in his hand leads him to `farm.buried`: three spadefuls (`digUp`).
- **A tool** of the shed is `workTool(id, peg, { aim, struck })`: `aim(m)` says what a stroke goes for from where he stands (the engine's reach does the rest), `struck(q)` what it has done there. A place for one more (a stump, a post) is a line in its `aim`.
- **The works**: `heavy(id, x, y, P, o)` places one of the engine's heavy things and says what the button is called there (`P.id`, `P.word`), when it is offered (`P.when`) and whether Codex and Dan have it (`P.any`: the door, the pillar, the capstan, the cart, the balls).
  Held, the button is his strength (`works.at`); let go, whatever it is falls, runs back or rolls on, and every station is built on that. A heavy thing's own cue lasts one step and may come in his body's: a station reads `t.P.fell` and `t.P.bumped`, which are kept for it, and not `t.fell`.
  What he works there that is not beside him is `P.sees()`, points of the world: the picture leans to have it in with him while he works it and as it comes down after (`worksAt`, in THE PICTURE LEANS), or while `P.looks()` says that there is something to see.
- **A fall that has a word of its own** (a butt, a cork, over the pig's head) says it with `sayFall(word)`, or KNOCKED BACK, which every fall has, takes its place in the same step.
- **Who works there** is `mate(id, look, [x, y, way], job)`: `job(p, dt)` answers where to be and which gesture to make there; `p.work` is an action of the engine's that has him (Wat's at the capstan).
- **The bench** conjures a pillar, a table, a chain, a gate, a windlass, a capstan, a cart, a boulder and a door for the ten (`ACT_PROP`, its last number how long they are held), a hound to stroke and somebody at the other end of a rope (`ACT_PLACE`).
- **Dusk** (the fair's lantern) reaches over the farm: each beast goes home and sleeps, the butterflies are fireflies, and the cock crows as it is light.
- **An egg**: a hen that has eaten well lays one. Left on the grass it hatches, and the chick goes after whoever was by (`b.his`); on his hand it keeps.
- **Far from him** a figure is moved on less often (`owed(p, dt, k)`: each second step past 150, each fourth past 270, none past 480), by how far it is and not by what is seen of it, so a session replays the same on any screen. A beast's goes by twos near him too, and by fours while it goes nowhere (`rests`);
  whoever stands at a post all day goes by `standsBy`.
- **To ride the horse or to stroke it** is told by where he stands: before its shoulder its neck (`atNeck`), beside its back the saddle. `rig.saddle({ fights: true })` lets go of the reins for an aim or a blow, as any seat that fights does.
- **The tests**: `tools/stations/beasts.mjs`, `farm-work.mjs` and `works.mjs`.

## Several heroes

The world holds every hero, in seat order, in `ED.heroes` (00-core.js); `ED.hero` is an accessor for `heroes[0]`,
player 1's hero, and means only him: his save, the title, the developer, the gallery, the round, a scene's borrowed hero.
Part H of `git show c90d6af:docs/HANDOFF-52IN1.md` builds on it (H-1a: the list, the helpers and every line filed; H-1b: the party's rules,
H-2: players joining, and H-3: versus, all below) and Part I the split screen (below). With one hero every helper gives that hero and every loop runs once in
the order it always did, so one player alone plays exactly as before (the balance runs and the filmstrips, to the byte).

- **The helpers** (19-heroes.js, 30-monsters-core.js, 60-ui-core.js). A line that read player 1's hero asks the one that
  says who it is about:

  | Group | The line asks | Use |
  |---|---|---|
  | T | the hero a monster or a boss acts on | `AI.target(m)` (`AI.mark(m)` in a draw: it reads, never chooses) |
  | E | each hero: the step, the draw, a hazard, a loot roll, a per-hero listener | `for (const h of ED.heroes)`, `standing()`, `lootHeroes()`, `eventHeroes(ev, e)` |
  | I | is this a hero; whose hit, kill, echo or event is it | `isHero(u)`, `heroOf(u)`, the event's own `h` |
  | N | a hero near a place (ambience, waking, a sound's ear, townsfolk) | `nearestHero(x, y)`, `nearHero(x, y, d)`, `ambientHero()`; a sound from a place `sfxAt` |
  | U | the hero whose panel is open | `UI_hero()`; its keys `UI_in()`; open one for a hero: `UI_openFor(h, id, data)` |
  | V | the heroes a view or a HUD frame shows | `viewHeroes(r)`, `HUD_heroes(r)`, `HUD_in(g, r, h)`; how large the picture is, `viewBox(r)` |
  | R | player 1's own | `ED.hero` |

  What drives a hero is `heroInput(h)` (the autopilot's `h.bot.input`, else his player's), his player's own presses
  `heroKeys(h)` (player 1's is `game.input`; a bot's seat has none: null), every player's (a shake, a boss's fall)
  `playerKeys()`; his interact prompt `heroPrompt(h, text, verb, fn)` and `promptOf(h)` (player 1's is `UI.prompt`).
- **The census.** `tools/ed-party-sim.mjs` pins every literal `ED.hero` and `game.input` that remains by a piece of its
  line (its `CENSUS`, a row a file saying whose they are; a file that is player 1's whole, its count). A new use fails
  it, named by its line: file it on purpose, with a helper, or as player 1's, a pin in that row (and say why there;
  `--pins` prints the rows as the files stand). A BUS listener of an event about a hero (`hurt`, `heroDie`,
  `heroFall`, `heroRaise`, `heroLevel`, `dodge`, `perfectDodge`, `potion`, `gold`, `pickup`, and what hands do) reads the event's hero (`e.h`, `e.tgt`) or asks
  a helper: one that is player 1's (his tips, his run's report, his light bar) passes a seat's by (`if
  (heroSeat(e.h)) return`); one about no hero in particular is pinned in the test's `LISTEN`, saying why.
- **A new hazard** hurts each standing hero in its reach (`for (const h of ED.heroes) if (h.alive && ...)`), a new loot
  roll is made for each of `lootHeroes()`, a new per-hero step listener loops over `ED.heroes`, and a monster's new AI
  acts on `AI.target(m)`. Per-hero state lives on the hero (`h.combos` for a skill's chain, `h.exeCur` for the execution
  in reach, `h.prompt`) or is kept by hero (a `WeakMap` from the hero: a power's own count or set, inside its
  `install()`; a seat's last cell `reveal` swept), never in one module global every hero shares. A thing a hero uses
  passes him on (`u.use(h)`, `onHit(hit)`'s `hit.src`), and a mechanic that changes a hero for a depth (the dark's
  glow) records each hero the first time it does, so a hero seated mid-depth gets his own back at its end.
- **A new move of the hero** (24-moves.js) takes its hero. What is his own runs for each hero: a step's part in
  `MOV_heroStep(h)`, a draw's in `MOV_heroDraw(h, r)`, the two functions the file's `'step'` and `'draw'` listeners call for
  every hero; what is the level's (the kegs in the air) stays in the listeners, once a step. His prompt is
  his action's own `use(h)`, or a use of the depth's (Hands: what a depth holds), never a `heroPrompt` of its own; his stick and aim are
  `heroInput(h)`, a key of his player's `heroKeys(h)` (null for a bot's seat); his state is on him (`h.MOV_...`), or a
  record names him (`MOV.dropped`'s and a flight's `h`); a tip is player 1's (`!heroSeat(h)`). An action that holds a
  thing lets it go in its `end()`: a seat that leaves, or is moved as another joins, has his action ended (19-heroes.js),
  and every hero's action is ended as a place is left (`MOV_leave`).
- **A monster's blow lands on every hero in its reach**, its mark or not: it aims at `AI.target(m)`, and where it strikes
  it tests each who stands, `A.hits(standing(), test, fn)` for an `E.Attack`'s swing, `AI.strike(test, fn, done)` for
  any other (a pounce, a bite, a dive, a charge; `done` a Set, so a lane or a sweep strikes each once). A new strike
  never tests its mark alone.
- **Seats** (19-heroes.js, prefix `PTY_`): `PTY_seat(h, { drop })` (beside the first who stands, nobody else moved),
  `PTY_unseat(h)`, `PTY_place(lead, from)` (each enter stands the seats round player 1, each with his drop-in from that
  height), `PTY_flow(L0)` (the paths lead to every standing hero), `PTY` (the party's state; `PTY.stats.branches`
  counts every helper call that took a party branch: 0 alone). A party sits only where the world plays (a depth, the
  town, the Proving Grounds), never in a 52in1 session or a staged scene (`PTY_can()`, which every seat passes: `PTY_seat`
  asks it); the title, the gallery and a scene end one. Players take the seats (below), or bots: Settings, Tools, Add a bot
  companion; the tests, `__ed.party.add({ character })`, `remove(k)`, `kill(k)`, `raise(k)`, `go(depth)`, `list()`, `end()`.

A party's rules (H-1b; 86-party.js and a line each where the thing is; D188 to D195). Each does nothing with one hero:

- **How hard** (01-tune.js, Together): a monster has `1 + coopLife * (n - 1)` of its life for the `n` heroes in the world
  when it spawns, the attackers at once grow by `coopTokens` each (`partyK(per)`); every hero gets `coopXp` of a kill's XP.
- **Loot is personal:** a roll is made for each of `lootHeroes()` and passed on, `dropLoot(kind, x, y, o, h)`, which makes
  the drop that hero's (`d.owner`): only he takes it (`dropFor(d, h)`), a ring in his colour under it. One who left leaves
  his to anyone; what a hero lays down, and what no hero's roll made (a cocoon's gold), has no owner. A boss's chest is
  the one's who opened it.
- **Falls.** When someone still stands, a fall tells the party (`heroFall`). Every fall tells `heroDie`. The next depth, the town and the portal raise everyone.
  The last one down is the wipe. `PTY_lastDown(h)` gates the death music, report and boss's scars. `PTY_down()` tells the death panel whose fall to wait for.
  Accept the choice once and leave the report up through the fade. Otherwise the old fight gets a step to burn the party on the way out. Raise them on arrival.
  Show player one's actual loss until then. With 95 gold the hero keeps 85, so the price is 10. Each player still pays from their own purse. See `tools/hands/wipe.mjs`.
- **A hand up** (`86a-friends.js`). The blow still decides how a hero falls. On the ground the hero crawls on elbows towards the nearest friend in sight, stops short of a gap or a wall, and holds up a hand.
  A friend within `PTY_REACH` holds interact. A fresh press takes the offered hand. Keep holding and they lean apart, then up comes the fallen one on a knee. A blow or roll breaks the grip.
  If the rescuer keeps holding after a hit the pull starts over. Let go and it takes another press. Of two who reach for the same hand together the first gets it.
  If they had to step apart for the pull, its reach lasts through a fresh attempt from that spot. Only that pair and that fall retain it. They lose it if they separate, lose sight or a third helper takes over. Nobody gets a longer reach on a first press.
  `coopCrawl` sets the speed. The whole pull takes `coopRaise × coopPull`, .9 seconds by default. The other hero comes up with `coopRaiseLife` of their life and the potions they had (`PTY_raise`, BUS `heroRaise`).
  The old kneel and rise, lasting `coopRaise`, stay in place with `?moves=off`.
- **A high five** after a boss. Stand beside a friend with empty hands and tap interact once. Both spring up for the clap. One per pair, so a group of four can celebrate together.
  On one device holding the button still lifts the friend for a throw. A busy friend keeps their own move. There is no reward to collect or delay at the waystone.
  Both new moves use the pairs in engine section 36 and the foot of each player must have a place on the floor. They work on one screen, across a split and during shared co-op play.
  No new move in races, versus or moments. The final boss of an online round still ends it at once.
  `tools/hands/friends.mjs`, `friend-wire.mjs` and `uses.mjs` check the first press, interruptions and contact. Film them with `node tools/move-film.mjs friends --measure`.
- **Time:** `slowMo(k, dur, id)` is the world's. A slow motion that is one hero's (`perfect`, `finisher`, `execute`) is
  quiet in a party (`PTY_quiet(id)`: a new one like them goes in its list), and so is a flash that is his alone.
- **The way:** the waystone down, once open, waits for every hero who stands (`PTY_waiting` says for whom), and they leap in one after another (`DWN_allIn`); any hero's
  step into the portal or out of a house's door takes the party, and any hero's coming wakes a boss (`nearHero`). In town
  another player's use offers the shops, the waystone and `L.uses` (`u.use(h)`, his panel: `UI_openFor`), never a chat.
- **The screen:** `game.cam.frame` holds every standing hero (`PTY.frame`, written over each step by `PTY_look`; `PTY.zoom`
  from .75 to the player's own), a fallen one while he fits, clear of a phone's buttons. Past that the **leash**:
  `PTY_mark()` before the heroes step and `PTY_leash(dt)` after the step's last mover (both in `worldStep`) let a step go as
  far as the screen holds. An action that carries a hero by itself is left alone (`collide: false`, or `placed: true`:
  a launch pad, a drop-in): one it lands off the screen is gathered to player 1 after `PTY_STRAY` seconds.
- **The HUD** is in sections (60-ui-core.js): a hero's own (`HUD_vitals`, `HUD_buffs`, `HUD_prompt`) and the world's
  (`HUD_place`, `HUD_world`, `HUD_card`), sharing `HUD_of(r, h, half)`. `HUD_heroes(r)` says whose are drawn whole: two
  heroes have half the screen each where a half is 240 pixels wide and no touch buttons show; every other has a **plate**
  (`PTY_plates`). `HUD_in(g, r, h)` is his frame; a part that draws on the HUD for a hero loops over `HUD_heroes(r)` and
  draws with `HUD_pass(r, h, fn)`. The plates come after the HUD: a row of it that a language's longer or taller words would
  run under them stands right of them (`PTY_beside`, `PTY_clearOf`; the level card's rules too, its `keep`).
- **What one player must know** goes to him: `heroNote(h, text, color, dur)` is player 1's notice, or rises over a seat's own
  head (a whole sentence, or one with keys in it, is a notice under his name, in his colour); `notify` is everyone's. His prompt is in his half or over his head, named with his own keys (`promptText(s,
  heroKeys(h))`).

How players join, play and leave (H-2; `85-join.js`, prefix `JOIN_`, over the engine's section 10j; D196 to D202). Alone its
one hook tests a flag, and its one line is the title's item:

- **The lobby** (`UI.def('join')`, the title's MULTIPLAYER, absent in a 52in1 session): Options on a pad, or 2 on the keyboard,
  takes a card; each player's own left and right turn his hero, his confirm readies him, his cancel takes that back, then
  leaves; player 1's card is the title's own character, and START is his once two sit and everyone is ready. A choice of
  how to play or to see it is an entry of **`JOIN_CHOICES`** (`{ id, line, options: [[value, name]] }`): its row shows once it
  has two options, and START puts what is chosen in `PTY` (`mode`, `view`). Where the letters are
  taller the rows go two to a line (on a phone on its side four, each as wide as its words), so the heroes have room to
  stand in their cards. Versus is the second of MODE's
  (87-versus.js), Part I pushes the split screen on VIEW's.
- **The door** (`JOIN.at`: `'lobby'`, `'play'`, null): open from the lobby to the title. In play a pad joins at any time: the
  engine seats the player at once, `join-pick` asks him for his hero when no panel is open (a panel of a player with no hero
  yet: `UI.by` is his input), and he drops in; a companion (a bot) gives its place to him. The keyboard joins in the lobby
  only. A player 1 at the keyboard reads no pad while the door is open (`JOIN_spare`).
- **A player's hero** is `ED.heroes[k]` with `h.input` his engine input (`game.players[k]`, the same order) and `h.saveKey`
  the save he joined with (`characterSaveKey(id, seat)`: `ed:save:codex:p2`), which stays his when a leave renumbers the
  seats; `saveGame` writes every one. `JOIN_player(h)` tells him from a bot. Far behind player 1 he is caught up
  (`JOIN_catchUp`, `TUNE.coopBehind`). As he comes in a notice names his keys or buttons, once for a hero and a device
  (`JOIN_keysTip`): a plate has no room for them.
- **The keyboard's halves** (`PTY_halves`, `PTY_RIGHT`, 19-heroes.js; the table is in `docs/CONTROLS.md`): **a new action of
  `INPUT` is named in `PTY_RIGHT`** (`[]` for none), or the engine hands it the half's next spare key; `tools/ed-party-sim.mjs`
  (halves) fails until it is.
- **Panels have one owner.** With none open each player's own pause, bag, skills and passives keys open his (`JOIN_panelKeys`),
  with his name in its corner; it is modal for everyone, his keys alone work it (`UI_in()`) and player 1's mouse always does.
  A word in a panel names its owner's keys by itself (`keyLabel`, `keyText`, `ctlDevice` default to `UI_in()`); a word
  elsewhere that is about one hero passes his (`heroKeys(h)`). A panel that opens another keeps its owner (`UI.open` inside
  it; `UI_openFor(UI_hero(), id)` after a `closeAll`). A guest's pause has his panels and LEAVE THE PARTY; Settings and QUIT
  are player 1's.
- **A pad that goes** (`JOIN_lost(K)`) opens its player's pause, which another player can work meanwhile (`JOIN_hand`);
  Options on a pad nobody holds gives it to him, in place of seating a new player.
- **Leaving** is `JOIN_leave(h)` (his hero saved, his seat, his input, his half of the keyboard given back); the title, the
  gallery and a scene send everyone (`PTY_end`).

Versus (H-3; `87-versus.js`, prefix `VS_`, its numbers the knobs of 01-tune.js, Versus; D203 to D209): the heroes turned on each other in
the Proving Grounds. `PTY.vs` is the round (`VS_round`), null in every other game, where each line below does nothing:

- **Whose doing.** The hero side's blows find their targets with `eachEnemy('hero', ...)` and what is built on it (`nearestEnemy`,
  `hitCircle`, `hitCone`, the FX verbs), which names no striker. In versus the world step says whose doing each part of it
  is, **`asHero(h, fn)`** (19-heroes.js; `PTY.actor`): each hero's own step, each effect (`heroBehind(f)`: its `src` or `owner`,
  else `doer`, whose doing it was when `addFx` took it, else the `h` it goes round), each summons, a power's listeners
  (`LOT_on`, `cxRun`), and the timers set meanwhile (`game.after`, `game.every` are wrapped); `eachEnemy` then adds his
  `rivalsOf(h)` to the monsters. So **a new skill, power or summons that finds its targets with `eachEnemy` strikes rivals by
  itself**, and one that walks `ED.foes` strikes monsters alone: where a rival should count, add `rivalsOf(h)`. A new per-hero
  listener that strikes runs in `asHero(h, ...)`, or a blow on him strikes him with his rival's hands.
- **A hazard is nobody's doing**: `blast`, and what a monster's death does (`killUnit`), run in `asHero(null, ...)`, so their
  pass over the monsters strikes no hero and each hero is hurt once, by the hazard's own line; that line's hit says who
  lit it, `by` (a fall's credit), never `src`.
- **The blow** (`dealDamage`, `VS_rival`, `VS_blow`): `vsPvp` of it, `vsCap` of his life at most, whatever a listener adds; the shove
  `vsKb` at most, nobody knocked flat or thrown up; stuns and ice `vsHold` at a stretch and none for `vsFree` after
  (`VS_holds`). What was made for monsters asks for one: thorns, executions, a juggle, the bowling of a kick, a war cry's fear
  (a rival is only slowed) leave a rival alone; a pull leaves one on a way of his own (`VS_still`).
- **The heroes** are trial heroes (`VS_hero(character)`), the same every time; player 1's own waits in `PTY.saved`. Nothing is saved
  (`saveGame` asks `PTY.vs`), nothing is learned or found: potions alone (`VS_loot`; `lootHeroes()` is empty).
- **The count** is each hero's `h.vs` (`VS_tally`: lives, ko, falls) and `VS_step`'s, on the world's clock, so a pause holds it; the falls come from
  the BUS; `VS_finish(why)` is the one end, `VS_rank(why)` the table. None of it draws or reads a key: a shared world's host runs
  it as it is, and the other copies are told (A shared world). `PTY_down()` and `PTY_lastDown(h)` are no one's in versus, so no fall stops the world.
- **In a round** nobody new joins (`JOIN_max`), a pad that goes opens its player's pause as ever, one who leaves takes his seat, his
  summons and his fires with him, and anywhere but the Proving Grounds ends it and gives player 1 his own hero back.

The split screen (Part I; `88-split.js`, prefix `SPL_`, over the engine's `game.splitScreen`; D210 to D216): while `PTY.view`
is `'split'` (the lobby's VIEW) and two heroes or more are in the world, each has a view, a camera and a HUD of his own. On
one screen its helpers give what the one screen had, and nothing else in it runs:

- **A frame draws the world once for each view** (`r.viewport` says which; null on one screen and in what is drawn once), then
  `SPL_hud(r)`, the scenes' `hud(r)`, over all of them. So **a draw never moves the world**: a draw that counts frames counts in
  the first view (`if (viewFirst(r)) t++`), a body that leaves a point of a trail leaves it once (`viewOnce(r, this)`), what
  a step reads of the last frame is every view's together (the dark's lights, `MKB_gather`), and while a split's frame draws
  `Math.random` is not the world's (`SPL_begin`, `SPL_calm`; `rnd` is: never in a draw). `tools/ed-party-sim.mjs` (split)
  plays the same seeds in two, three and four views and in one picture, versus' rounds too: the same world, its random
  numbers too.
- **A draw that asks how large the picture is** asks `viewBox(r)` ([x, y, w, h]), never `r.W` or `game.W` (the whole screen's); a
  marker that stands at the picture's edge is `viewR(r).marker(...)`; words on the HUD for a hero go through `HUD_in(g, r, h)`,
  the view's own frame, and lay out narrow where `HUD_narrow(r)`; whose keys a picture follows is `viewKeys(r)`. What must not
  end at a view's edge (a tooltip) is `SPL_late(r, fn)`; what is everyone's (a boss's name, the wave) is skipped where
  `r.viewport` is set and drawn by `SPL_hud`. A place out of the view is not drawn: `r.visible` knows the view.
- **The views** (`SPL_fit`, put on with each place entered, seat taken or left, window resized): two side by side, or stacked
  on a tall screen; three or four in a grid, in a row past 2.4 to 1. The game's pixels are made smaller, never under two CSS
  pixels, until a view holds a whole HUD, and for two the minimap (`SPL_pixels`); one still too small (a phone's four) has
  its hero's plate (`SPL_size`). The zoom is player 1's for all, a step further out for three and four. No frame and no
  leash: everyone goes his own way. On a touch screen player 1's view is the one under his buttons.
- **A view** (`SPL_drawHUD`) has its hero's HUD in the one screen's sections, his minimap, his boss's bar, the level card naming
  his keys, an arrow to each friend out of it, and the shakes and flashes of what happens near him (`SPL.at`: the unit, the
  effect or the thing whose step is running). **Once, over every view:** the notices, the boss's name, the talk, the panels;
  with three in a grid the fourth corner has the place's map and everyone's plate. Player 1's quick lines stand in his view.
  The level card too is drawn once over every view where a view has no room for its rules (`SPL_cardOver`: a low one in
  taller letters or on a touch screen, a narrow one in taller letters; its `{key:}` tags then name player 1's keys; D247),
  and while it, or versus' card, stands there, the views' words and plates it would cover wait (`SPL_once`, `UI_say`). A view with the touch buttons in it
  (a phone on its side) keeps the words of its middle beside them (`SPL_clear`); one too narrow for its language's LV and
  gold beside the skill bar has the narrow HUD (`HUD_narrow`, `HUD_words`).
- **Versus split** (D216): each view has its hero's HUD, his lives in it, his rivals' arrows, KO and BACK IN over the fallen. What is
  everyone's is drawn once: the wave's line, the clock and the scores in the column between the views' tops (`SPL_top`, the
  notices under it: `SPL_feed`; in a stack the one screen's places), the round's card, the 3-2-1 (`VS_over`), the result. A scene
  that wraps a split one keeps its `hud` (99-start.js sets it on the scenes as they are played). A hero back after a fall
  asks only for room from his rivals (`VS_spot`): no screen has to hold them.
- **The mouse** is player 1's: it aims through his own view's camera wherever it points (`SPL_mouseGround`); over another's view
  it reads tooltips and presses nothing.

## Keeping progress on the device and in the account

Emberdeep follows [AI Hub Saves v1](https://52in1.com/lib/hub/saves.md). The game reads and writes the device's storage.
On 52in1 the site can put the account's save there before the game starts. The site owns sign-in, offline uploads and
the choice between two saves. Both the standalone game and the play file have the same `hub:saves` tag. No account is needed to play.

- Only `my3d2dge:ed:save*` travels. `ed:save` belongs to the Wanderer. The other heroes have `ed:save:<id>`.
  A guest's `:p2`, `:p3` or `:p4` stays with the guest through changes in seating order. A bot has no slot.
  The book `ed:save-book` keeps the last campaign hero, difficulty, personal bests, records and permanent town awards.
  Sound, display, keyboard, controller and touch settings, language, developer options and the return address stay local.
- A slot is one complete write. Version 1, including the original Wanderer and the old flat stash, still loads.
  Version 2 keeps the same game fields. A large inventory uses tables of field names and strings so twelve full slots
  fit the 1 MB allowance. Keep every roll and empty cell. Read each hero afresh so a preview cannot change the loaded record.
- Continue keeps the game's restart rules. The first trip resumes at its depth. On later trips the hero comes back to
  the stone in Emberhold, alive, with the depths they reached open. Never save an attack, a corpse, a screen position or
  the live world. A party wipe keeps the gold loss once even if the player closes the tab before choosing a destination.
- Going deeper, a find, a trade, spending a point and a rescue commit in play. A stream of kills or coins is checked once
  per second. Every 30 seconds catch any other changes. Hiding or leaving the page flushes immediately, even in a menu.
  A repeat with no changes writes nothing. Demos, the title, Gallery, Playground, versus and hub rounds cannot save a run.
- Starting over asks first. Replace the run in one write and keep its records. A newer or unreadable value stays untouched
  until a deliberate replacement. The title still opens and play continues when storage is unavailable.
  A guest can leave and rejoin with their hero during that game. Temporary copies stay in memory, never count
  as saved and are tried again on the next save while the player is still there. If a different page has
  replaced this slot since the last save, this page leaves the new value alone, even on exit.

`node tools/ed-saves-test.mjs` exercises the slots, older builds, the page lifecycle, the storage limit and the transfer
to a second device carrying only the named keys.

## Sessions (52in1)

Emberdeep plays 52in1's online rounds (AI Hub Session Protocol v1; `git show c90d6af:docs/HANDOFF-52IN1.md`, Parts C, D, F and K;
D156 to D160, D169 to D171, D235 to D240) through the engine's module `engine/modules/hub.js` (`E.Hub`, its header the manual).
The round is the Descent, raced by 1 to 4 players, each on their own device: depth 1 down to the Cinder King, the fastest to slay him winning;
in **parallel** (1 to 4) each plays alone, in a **ghost** race (2 to 4) each also sees the others where they are, as ghosts (below).
A round of **moments** (1 to 4) plays one longer challenge or three moments, each cleared or failed (below).

- **`HUB`** is the page's session, joined in `00-core.js` right after `new E.Game` (the hello leaves at once, and E.Hub's input lock runs ahead of every `'input'` hook after it).
  Outside a session it is inert: `HUB.active` is false, every call does nothing, and Emberdeep plays exactly as before.
  `HUB.active` is true in a session and in a round played offline (`?hubtest=round`).
  The page's first script is 52in1's client, pasted by the build (`<!-- @hub-client -->`, D159); the play file has one copy, its own first script, which its home finds (`<!-- @play-client -->`, D250).
- **The round's code is `98-hub.js`**, its names `hub*`, `HUB_*` and `ROUND_*`; its words are `98-hub.lines.json` (`round.*`).
  In a session `99-start.js` reads no deep link and loads no save, and starts in the `hub` scene (a dark wait that draws nothing); on the welcome `hubJoined` sets `ED.round` (the round's state:
  done, falls, kills, the fingerprints), `ED.seedTag`, the hero (`hubHero`: the Wanderer at `ROUND_HERO`) and goes to depth 1 with `{ round: true }` (no drop-in).
  A `null` welcome (no hub within 10 s) goes to the title: Emberdeep on its own; a welcome that throws, or a boot that fails, tells the hub (`HUB.fail`), which skips the copy.
  The page readies once depth 1 is built: the boot and the scenes run on the page's frames, so a page hidden from its load readies when it is first shown.
  The level scene in a session is `hubLevel(levelScene)`: outside a round it is `levelScene` itself.
- **The same start on every copy.**
  `recipe()` mixes `ED.seedTag` into each depth's seed, and the hero and each depth's `enter` run inside `hubSeeded(label, fn)` (`Math.random` is the round's stream and `rnd` reseeded while `fn` runs: D157).
  **The rule:** session code that sets up anything the copies must share takes its numbers from `HUB.rng(label)` or runs inside `hubSeeded`,
  never from `Math.random` or `rnd` as they stand (each copy drew on them a different number of times before the welcome); nothing between the welcome and GO changes the world outside it (the `hub` scene stays empty).
  `hubFingerprint()` hashes a depth's start; `tools/ed-hub-test.mjs` compares it between copies.
- **The gate:** `hubGate` holds the world while `HUB.now < 0` (the hub's card and the 3-2-1) and after the end; E.Hub drops every press meanwhile (held keys stay held, so a run starts on GO).
  The depth's song comes with the 3-2-1, and its card waits whole through the hub's card (however long the hub holds it), so the depth's rule is read in the 3-2-1.
- **The card** (Part K, `98-hub-card.js`, its words `98-hub-card.lines.json`: `lineup.*`; D237 to D240).
  `00-core.js` joins with `card: true, moreKeys: ['KeyT']`, so the hello says the game shows its own card, the hub's card steps aside at `ready()`, and 52in1's harness checks "its own card: Enter answers Ready".
  From the first card event until `start` (`hubCardUp()`, which reads only `HUB` and `ED`: the touch layer asks it at load) the card is drawn over the place the round begins in (depth 1, or a moment's),
  held by the gate and dimmed (more on a phone held upright; BUS `draw`, the last overlay but the developer's; in the HUD's frame):
  EMBERDEEP and the round's kind, the seats lined up in `HUB.players`' order (right to left in a right-to-left language) as their heroes (`hubCardHero(p)`:
  in parallel, ghost and moments every seat plays this copy's hero; in a shared world each seat's is the one its player will play, `netHero`, a character each in turn in co-op), all at one scale,
  each its character's own body built from `HUB.rng('card:body:' + id)` on a stand-in, outlined in its seat's colour on a rune circle of it, the hub's name over it (text), ▼ YOU over this player's, READY or … under it,
  a seat gone kneeling in grey; how to win (`hubCardGoal`: the Descent's line; in moments the round's and its first moment's, `momentGoal`; in a shared world its play's, `net.goal.<play>`, 98-net.lines.json;
  `ed-hub-test` holds each to the head's `hub:session-goal` of that mode); this player's controls (`hubCardLegend`, `legendLines({ round: true, touch, use })`, 90-scenes.js;
  a play with something of its own for the use key says it in `net.howto.<play>`, shown in the place of "E use": E to raise a friend in co-op);
  the time left over a draining bar (held where it stood while paused), paused, starting, who asked (paused: how many, where more than this player);
  READY and MORE TIME (their keys for the device in use beside them, Enter or Cross, T or Triangle; on touch the words alone; both off once it is starting, READY once this player is, its word green).
  Laid out (`hubCardLayout`) with the heroes as large as they fit: where they would stand under 1.75 times their own size the kind gives way, then the title a size;
  under their own size the controls' rows from the last, one at a time, down to the first; under .8 of it that one too;
  nothing runs under the buttons (`__ed.hub.card().layout.over`, held to 0 by `ed-hub-test --card-shots`).
  The heroes idle (a glance round, a foot tapped, the arms below the head: `hubCardPose`, no randomness), cheer as they ready (the raised sword has room over the body, behind the words) and take the ready stance,
  this player's sits while asking for more time, all take the stance as it starts.
  Keys and pads are E.Hub's answers; a tap or a left click on a button is the card's own (`HUB.answer`), heard on the canvas (E.Hub's lock takes the engine's click), counted when its press came while the card was up,
  lifted on the same button within 12 CSS px: one path a press.
  From the ready the HUD and the touch buttons hide and the world dims (`hubCardHeld()`: so none flashes before the first card event), for a second of frames at most (`HUB_K_HOLD`):
  a round that gets no card (a moment after the first, under the hub's cue; an older hub's own card) has them back after it, and a local round without a card has no hold.
  The first card hides them again, closes any panel and plays the title's song; at `start`, or an end before it (a round voided on the card), the HUD's switch is put back.
  Nothing on it changes the round: no `Math.random` (the embers come from `HUB.rng('card')`), no particle, no list of `ED`'s, nothing saved; the wheel and the pinch are held.
  Only a round's first moment has one (the hub sends no card event after it), and a server's copy none (E.Hub answers nothing there).
  A shared world played another way needs its line `net.goal.<play>` (its head's goal), a `net.howto.<play>` where its use key does something new, and nothing here: `lineup.mode.versus` is there.
- **The finish** is BUS `bossDown` on the goal depth (`HUB_GOAL`: `ROUND_TO`, or `?hubgoal=N`), or, on a goal depth with no boss, BUS **`levelClear {L, h, t}`**, which `levelCleared` (90-scenes.js)
  emits when the hero takes a depth's waystone (any code may listen).
  `hubFinish` sends the result (the time on the hub's clock, stats, awards), makes the hero untouchable and leaves the waystone going nowhere (awake at once, so the depth says nothing of it);
  at time-up E.Hub sends `hubFinal` (the score: `hubScore`, progress each second too).
  Once this copy is done, `hubLevel` drops the presses that act in the world (the skills, the dodge, the potion, the use: `ROUND_DONE_ACTS`); the sound, the HUD, the camera and the panels' keys stay.
  A fall rises at the entrance after `ROUND_RISE` seconds of the wall clock (`hubFallen`) with full life and the potions he had (a fall refills none, so it is never cheaper than a retreat);
  the depth stays as it is, a boss's wounds too: a fall costs time and potions, never gold or gear.
- **The guards** (each a line in a shared file, where no registry or BUS event would do): `UI.open` refuses `pause`, `death` and `settings` while `HUB.active` (60-ui-core.js:
  Esc, Options, a lost focus, a hidden page, a fall); `saveGame` and, once the round is done, `descend` do nothing (90-scenes.js); `tip` shows nothing (94-tips.js); the touch bar has no Menu or Portal (61-controls.js);
  `?mechs` adds nothing (46-mechanics-a.js); `hubLevel` suppresses the portal action; the HUD's depth clock gives way to the round's (60-ui-core.js, which also tells `UI.hudLeftW`, how far the place names reach,
  and `UI.barTop`, the skill bar's top) and a depth cleared in a round claims no best (90-scenes.js `levelCleared`).
  The card's (Part K), each on `hubCardHeld()` (the card or its hold): no touch buttons (61-controls.js `syncTouchControls`'s `show`), the pinch hook and the wheel held (90-scenes.js);
  and `legendLines(o)` for a round (90-scenes.js).
  A new way out of a depth (a panel, a scene change, a dialog) checks `HUB.active` the same way.
  The bag, skills, passives and map stay, modal but in a shared world (below: nobody's panel stops it).
- **The HUD** (`hubDraw`, BUS `draw`, hidden with the HUD): the round's clock at the top (in its last minute the time left, "0:59.3 LEFT", amber), the 3-2-1 and GO (under the depth's card and over the skill bar,
  as large as fits between them: `hubCount`), a fall's count to the rise, a chip for each seat (its colour, its name as text, greyed once gone;
  in a ghost race the depth each is on, ▼3, the others' from their newest frame, and ✓ once that seat's result is in: `hubMarks`;
  in the gap between the place names and the minimap, the tiny font, shorter names or two rows where a phone held upright leaves too little, a ghost race's two rows before a name is cut)
  and the banner once this copy is done (no level card shows under it).
- **The corner under 52in1's scores** (D256).
  Over a round whose copies send progress (parallel, ghost) 52in1 draws its own scores in the top right corner (the top left in a right-to-left language), and they take the taps under them.
  The page can't see them or whether the player folded them, so `hubPanel()` says how large they are (its stylesheet's sizes, a line a player) and `HUD_layout` puts them in `UI.frame.pan`.
  Nothing a player needs stands there: Bag, Map and Back go beside them, or under them on a screen held upright;
  the small map under them, beside the grid of skill buttons where it would reach that, and nowhere on a phone too small for either (`HUD_map`); the clock, the names, the boss's bar and the notices keep to `HUD_gap`.
  While a depth's card is up everything is where it always was (`HUD_pan`).
  `?hubtest=round,panel` shows a stand-in, which `node tools/ed-hub-test.mjs --corner` holds the buttons to.
  A new thing at the top of the screen asks `HUD_map` and `HUD_gap` where it may stand, never 84 pixels from the right.
- **Ghosts** (Part D, D160). In a ghost race E.Hub sends this copy's frame 30 times a second (`hubFrame`, its `state`):
  the hero's area (the depth, and from his first jump no step makes, a rise at the entrance, its count:
  `'3'`, `'3:1'`), his character, place, height, facing and speed, and what his body was told this step (`h.rigState`, set in `updateHero` and the gate:
  the pose, the expression, the dodge's flip, an attack as its `E.MOVES` name or its own shape and its swing's progress, the Wanderer's captured moment, a body's own fields such as Codex's `codexPose` and Dan's `dan`,
  and the hero's own fields its body reads, the character's `ghostFields`; `ok` once his result is in), about 75 bytes while he walks, 110 to 160 on average in a fight,
  at most about 270 (mid-swing a skill's own spec travels as its fields), numbers rounded so E.Hub's `Track` lerps them.
  A frame is another copy's (another build, a page someone changed): the receiver takes its fields only as numbers and short strings, never by a name it builds itself (`HUB_OWN`:
  `attack`, `facing`), and a ghost whose frame its body cannot take, posed or drawn, is hidden for half a second and built again (`hubGhostFault`, one warning a seat), never stopping this copy's world.
  `hubGhosts` (every step, the gate too, and again as the world is drawn) reads `HUB.others()` and keeps one ghost for each other player on this depth:
  that character's own body (a Humanoid in the character's plain look, `CodexRig`, `DanRig`; built on a stand-in hero that carries only what a body reads of him, from its own numbers),
  posed from the frames a little behind their arrival, faded from half a second of silence and hidden at 1.5 s, made afresh in a new area, so a ghost never slides to where a rise or a descent took him.
  `hubDrawGhosts` (BUS `draw`) draws each see-through and tinted with its seat's colour, a faint shadow under it, in the world's depth order but no part of the world:
  into a canvas of its own laid into the frame with `r.queue` (not `r.actor`, whose bodies hide what stands behind them from the hero's x-ray), so nothing picks, targets, hits, hears or is blocked by it,
  it lights nothing and it hides no one.
  It is lit like any body and, under the canvas lighting, laid in once more over the darkness (`emissive`, which lights nothing;
  the glow mask keeps what stands in front of it as it was, and with the mask off, 95-perf.js on a slow device, it is lit only), so a ghost out of the hero's light still shows;
  under GPU lighting nothing of it goes into the info image.
  `hubGhostNames` (an overlay, with the HUD) puts each name over its body: faded out within a few steps of the hero (every seat starts and rises on his spot), faint across his body,
  a row of its own off the names before it, below the round's clock and chips and off the minimap.
  BUS `minimap` puts a dot in each seat's colour on the minimap.
  On each picture `HUB.drawn` tells the harness where this player's hero and every visible ghost stand in the world.
  A ghost is in no list of `ED`'s (`foes`, `allies`, `corpses`, `fx`).
  A body that reads a field of its hero for its look (Dan's brood) names it in its character's `ghostFields` (18-characters.js).
- **Moments** (Part F, D169 to D171).
  A moment is a scene with a `moment` (91-reel.js: `verb`, `secs`, `win`, its own `hero`, `stand`, `prep`, `botStep`; the spec in that file's header);
  its `hub:moment` tag in the head says ID VERB SECONDS GOAL, in the registry's order, the GOAL its line `moment.<id with _>.goal` word for word in English (`momentGoal`).
  Eight: `powder-vaults` (destroy 30: six foes slain by kegs he set off), `sundered-bridges`, `howling-galleries` (reach 30), `rime-deep` (reach 25: the waystone, 0.7 s on it), `molten-throne`, `webbed-lair` (defeat 60:
  the boss alone, awake at GO), `brood-warrens`, `shuddering-descent` (survive 30: standing at the end); and since Part G `keg-toss` (throw 25:
  six foes slain by the blasts of kegs he threw and of those they set off, `tosses:6`; three waves of husks from three sides, at GO, 6 s and 12 s, round the densest cluster of kegs made a compact pile of four,
  him in front of it facing the first wave with every keg of it behind him, three kegs more off the waves' way, the depth cleared within 360 of it: a scene with no clip) and `drowned-aqueduct` (reach 40:
  the waystone, past three canals whose bridges the prep has let go under, `REEL_dig`, the second lock keeping its foes, the third empty: the only way is to swim) and `spire-lines` (reach 35:
  the waystone, two zip lines away: the prep, `REEL_spires`, lets every bridge to his island and the next one fall, takes the launch pads away and hangs the two lines, `REEL_chain`, the second island keeping its foes;
  a scene with no clip). The hub loads the page afresh for each; the welcome names it, `hubJoined` sets `ED.round` (`hubRoundState`, its `moment`),
  `ED.seedTag = ''` and starts the scene (`sceneStart(id, { moment: true })`, 91-attract.js).
  Its set-up is the same every round, built from the scene's own seed (its depth as a fresh hero's first visit, its foes, its hero: `SCN_seeded`; `hubLevel` builds no moment's depth under `hubSeeded`);
  the round's numbers choose his stand among the vetted (`HUB.rng(id)`, the same on every copy) and start the combat rolls (`HUB.seedOf('rnd:' + id)`);
  a moment to reach starts on one of six quiet stands six cells apart or more, the depth cleared within 190 of every one (`REEL_QUIET`:
  no foe finds a hero who stops to get his bearings, and the place is the same whichever he stands on), its waystone seen from the start (the HUD's arrow and the minimap show the way);
  the camera and the map are on him, and the hub hears ready, once he stands.
  The world waits for GO (`hubGate`: the depth's card is gone by GO, but the Powder Vaults', whose tip is how it is won, the spec's `card`);
  then `momentStep` (from `sceneScene.update`, after the world's step) holds the rules: a fall fails it (no rise: `hubFallen` passes a moment by), the waystone, the boss's fall (as he falls:
  the `bossDown` listener, before the depth would wake its waystone with a word; `c.bossAt` the net) or the blasts (`c.blasts`, counted in 91-attract.js while a keg he set off goes up:
  `REEL_mine`) or the tosses (`MOV.tossKills`, 24-moves.js: foes slain by a thrown keg's blast or by those of the kegs it set off) clear it, and at the limit a moment to survive is cleared, any other failed;
  the hub's time-up comes to the same answer in the same task (its listener, then `hubFinal`).
  The eleven original timed tags keep their durations. The hub runs those over 15 seconds as short challenges. New moments last 3 to 15 seconds.
  The November 12 entry can be dealt a round of three such moments. The offline checker has no arrival date and assumes five. Test the dated entry with the hub's own `pickChallenges` too (`tools/catalogue-test.mjs`).
  The hands give it two. To make both playable, `rime-sprint` borrows the Rime Deep crossing with a 15 s clock. The take supplies the map, kit, stand and combat stream. Its own ID supplies the clock and goal. `rime-deep` still has 25 s.
  In `over-the-brink`, hold to lift and release into the pack. Count a foe once, on the way or in the landing shock. Exclude the lifted body. A finish is no throw.
  A quick player can already have the husk overhead before GO has gone. On wide screens let the count stand off to the right. On a short phone its instruction goes with the goal. The limit and the moment the input opens are unchanged.
  In `break-the-crown`, the first grip is worth a point. Keep the best wounds from the saddle, with the last point reserved for a topple. In both, leave the space between the hero and the target clear of GO.
  The climb has its own framing. Follow the approach up to the crown, keeping room below the boots. Once the climb starts, hand over to the ride itself.
  Leave the full depth title out of the countdown. On a wide screen count to the right of the King's face. On the result frame clear the use key and touch button together. Keep them clear while the party waits, even on a ride.
  Each reports the best score, target and label, even on a fall. Count kills for kegs, seconds for survival, and percentages for damage dealt to a boss or distance closed on a waystone. Reserve the last point for actually winning.
  If the hub calls time early, a hero who stood through it has survived for the seconds played.
  `momentEnd` calls `momentResult` and reports once (E.Hub puts the hub's clock in as its time), makes him untouchable and stops the clock, and a slain boss's waystone wakes with no word (open at once,
  as at the Descent's finish); the world runs on, the presses that act in it dropped.
  `momentHud` draws the 3-2-1 and GO, the goal under them until 2 s after GO (above the skill bar: `UI.barTop`, 60-ui-core.js, and above an interaction prompt's line while one shows,
  as the keg toss's Lift the keg does from GO; with `?moves=off` only in a moment won by throws, the others as before Part G; the count a little higher or smaller where the letters are taller;
  it steps aside for a boss's name card shown low, which names him, and GO stands above that card), the time left at the top (amber in its last 5 s), a count's progress (2 of 6 blown up, never past its goal) and once done a band,
  CLEARED or FAILED (`round.cleared`, `round.failed`, under him, above a boss's name card shown low: 36-bosses.js keeps its top, `BOS_card.top`), and that the others still play.
  Nothing is sent in a moment (no progress, no frames).
  The levelStart, bossDown and levelClear listeners of the Descent pass a moment by.
  Its hero is the spec's, measured: tune the moment's hero, never the game (TUNING.md, Moments).
- **Test flags** (D158, D160, D169, D240): `?moment=ID[&seed=S][&limit=L]` plays one moment offline (E.Hub's local round in moments mode: its seconds `&limit`, else its tag's, else 30; seed 1 unless named;
  an ID with no moment says so on the page, with the moments' ids), `?hubtest=round&seed=S` plays a round offline, `card` (`?hubtest=round,card`, with `?moment=ID` too, and with `world` a shared world's)
  opens it with the card (30 s on E.Hub's clock, the stand-ins ready at 3, 5 and 7 s), `?hubplayers=N` gives it N seats, `bot` turns the autopilot on at GO (in a moment to reach, straight for the waystone),
  `echo` (outside a session) draws the hero's own frames a second behind as a ghost (through JSON and an `E.Hub.Track`, as a hub would carry them:
  filmstrips and tests of the ghosts), `?hubgoal=N` ends the Descent at depth N.
  `window.__ed.HUB` is the session and `__ed.hub` the round's helpers (`fingerprint`, `frame`, `score`, `stats`, `seeded`, `ghosts`, `ghostStats`, `marks`, `momentGoal`, `card` the card's state,
  `cardFrame(g, W, H, o)` a frame of it on any canvas).
- **Tests:** `node tools/ed-hub-test.mjs` drives a round step by step in the scripted hub (`tools/fixtures/hub-host.html`), a ghost race (`--ghost` alone:
  a ghost drawn as its own body, never jumping, gone on another depth, snapping on a rise, in no list; frames compact mid-swing too; a frame its body cannot take hiding it, never stopping the world;
  a finish on the others' chips; the echo of each character) and a round of three moments (`--moments` alone:
  the same set-up on both copies, the card and the 3-2-1, a fall that fails and stays down, a boss's fall, time-up on a moment to survive and to reach, the waystone, one result each, the next moment loaded afresh)
  and the card (`--card` alone; `--card-shots` writes its screenshots, to be looked at, to `check-output/ed-hub/card/`); `--measure` times the autopilot's Descent (TUNING.md, The round).
  `node tools/ed-reel-test.mjs` (no browser) holds each moment's spec and tag, the same layout at three seeds and the same set-up whatever came before,
  a moment to reach's waystone on the map and its stands quiet and apart, the autopilot clearing it and a hero left alone failing it, one result each;
  `--measure` is TUNING.md's Moments table and its bars (a fight a moment holds costs the autopilot life).
  `node tools/hub-test.mjs` plays Emberdeep in 52in1's own harness on a poor network, as 52in1's check does (parallel and moments at 1 and 2, ghost at 2, 3 and 4, the host leaving;
  every challenge singly as well as the rounds of three), and its finish.

### The 52in1 standards

Read each original before work that rests on it: they change, and they win over this table (it stood in the 52in1 plan,
done and folded: `git show c90d6af:docs/HANDOFF-52IN1.md`, The standards, with what changed in them up to 2026-12-17).

| Standard | Where | Its tool |
| --- | --- | --- |
| Sessions | https://52in1.com/lib/hub/README.md | the client `session.js` (1.6.0, MIT) and the harness (`harness.html`, `bridge.js`, `round.js`, `smooth.js`) |
| Catalogue | https://52in1.com/lib/hub/catalogue.md | `catalogue-check.mjs` |
| Languages | https://52in1.com/lib/hub/languages.md | the engine's side is done: section 6b, `docs/LANGUAGES.md`, `tools/lines.mjs` |
| Attract mode | my-game-matrix `matrix.config.json`, `dimensions.attractMode`, `attr-10s-v3` (quoted in Part E) | `my-ai-marketing/tools/footage/capture.mjs` films it |
| Play together | my-game-matrix `mp-hub-v6` (below) | the session harness, in each online mode |

## A shared world (52in1)

In 52in1's shared-world mode (2 to 4 players, each on their own device; `git show c90d6af:docs/HANDOFF-52IN1.md`, Part J) the Descent is one world, played as **co-op** (D222 to D226), or the Proving Grounds are,
played as **versus** (D228 to D234; at the end of this section what is its own).
The host's copy runs it as Several heroes has it, every hero of it his player's; every other copy shows it and plays its own hero ahead of it.
All of it is `98-net.js` on the engine's module `engine/modules/hub-world.js` (`E.HubWorld`, its header the manual), its names `net*` and `NET*`, its words `net.*`.

- **`ED.net`** is `'host'`, `'client'` or null.
  Null everywhere else: alone, a party on one screen, a parallel, ghost or moments round plays exactly as it did.
  `NET` is the page's world (on `HUB`), `NET.server` a host with no player.
  A fresh use on a fallen friend begins on the player's copy. Only the host raises them. Both places and the moving grip travel with the helper, so the fallen player can see their own avatar pulled up by the same hand.
  The clock for an automatic return at the entrance keeps running during the pull. The level record remembers which pairs have celebrated a boss together.
  The world and each input go 30 times a second, each unreliable message within one packet of 1,100 bytes including its stamp. A record that cannot fit behind all four heroes gets its turn ahead of them.
  `netDrawHero` tells the harness where each player is drawn (`HUB.drawn`), including the glide on this copy's own hero.
  What the part changes of the game it wraps when such a round begins (`netWrap`) and never before; the core files hold only a check of `ED.net` each.
- **A new monster's first position matters.** Later motion is measured from that point. For one born in play,
  keep the host's coordinates and send any extra pose with the archetype's `netBorn` and `netMade`.
  A bat born flying stays in the air. A bat on a wall arrives on that wall, at its height and facing.
  Choosing a new roost here would turn the first correction into a flight across the room.
- **A guest can predict taking hold and throwing.** Only the host interrupts the monster's mind, orders a pounce
  or a bite, or decides whether a throw ended in the pit. A catch makes the hanging body a target again.
- **Every copy builds each place itself**, from the round's numbers, its heroes in player order (`netEnter`, under `hubSeeded`);
  the host's word of it carries the visit, the seats and a print of the lists (`netPrint`), and a copy that built another leaves the round (`HUB.fail`).
  So a place's set-up may depend on nothing a copy has of its own: the rule of Sessions, for every depth.
- **A client decides nothing.**
  `dealDamage`, `killUnit`, `hitThing` and the pick-up do nothing there, what its own step spawns is swept away, and monsters, things, drops and allies move by the host's records,
  about .3 s behind it (each as it was at one moment of the hub's clock).
  Its step knows one hero, its own (`ED.heroes` is him alone meanwhile); who else is a hero, and in versus whose rival, `isHero` and `rivalsOf` take from `PTY.all`.
- **His own hero answers at once.**
  His walk, rolls, skills, steps and executions run on his copy as he presses; what he began is said to the host with its aim and how long ago it was (`netDid`),
  and the host's hero does it from where he stood then (`netDone`, `netCatch`), so both are in one place when it is over.
  A blow's shove is the host's: it says how far (`netPush`), and his copy has him there as it shows the blow, drawn going (`netShoved`).
  What is left the module's correction mends, drawn away in .1 s.
  What he spends is his copy's to say until the host has heard him spend it (`netEarly`).
  His blows flash at once (`netEcho`); the life they take, and every kill, number and coin, come with the host's word.
- **Whose an effect is.** A hero's own action is made by every copy for itself: his cast travels (skill, aim, rank, rune, reach) and each copy runs the skill's own code on his body (`netSayCast`, `netCast`);
  so a skill needs nothing for this, as long as what it makes comes of its `ctx`, its hero and the aim.
  Everything else is the host's: an effect a monster, a thing, a mechanic, a power or any BUS listener makes travels as its maker's name and arguments and is made again on each copy, with no hit in it (`netMaker`).
- **What new content files**, from its own part, with `netFile` (17-hands.js: `netFile({ things: { TRS_chest: {...} } })` is an entry of `NET_THING`, and so on) (`node tools/hub-sim.mjs --page examples/emberdeep.html --census` fails until it has; none of it matters to a hero alone);
  and a field each copy moves by itself for its picture (a plank's sag, a lid's swing) under `local`: `--purity` names one that is neither the host's nor filed so, and main runs it after each merge:

  | New | File |
  |---|---|
  | an effect drawn with `FX.visual` or `addFx` for anything but a hero's own action | make it in a function whose arguments are plain values, units or things, and name that in `NET_MAKERS` (or give `NET_ALONE` the reason the others go without). The FX verbs need nothing |
  | a kind of thing in `L.things` | an entry of `NET_THING`: `read(t)` the state a player sees, `put(t, r)`, `step` what it does on a client in place of its `update`; `still` for scenery |
  | a kind of ally in `ED.allies` | an entry of `NET_ALLY`: `born(a)` and `make(d, h)`; `read` and `put` where it shows more than its place |
  | something a hero does by the use button | nothing for a use (Hands: what a depth holds); an action begun another way, an entry of `NET_DID`: `go(h, g)` and `missed(h, g)`, said by `netDid(name, h, angle, [values])` |
  | a mechanic | an entry of `NET_MECH`: `{}` where its `update` only moves a hero and draws; `read` and `write` for a state of its own; `sees`, `idle` |
  | an act of a monster's body (Hands: a foe's body) | nothing: its kind, how far it is, whose hands it is in and its own words travel, and each copy works out picture and place from its `wear` and `at` (which read no field of the host's own) and runs its `show` (dust, sparks). What this copy's own hero takes or throws is his at once (`netMine`) |
  | a monster whose drawing reads more than its place, life, swing, act and `rigState` | `net` in its `def()`: the paths (`['ai.charge']`) or `{ read, put }`, and `netStep(m, dt)` for what moves by itself |
  | a rule that stops the world for one player (a pause, slow motion, hit stop, a modal window) | nothing: online none of them does. A panel takes its own hero's keys and no more (`uiBusy(h)`) |

- **The kit is its player's.** Gear, bag, ranks, slots and passives change in his windows, on his copy, and go to the host as a whole (`netKitSend`);
  the host uses them, shows the others how he looks, and knows of his bag only how full it is.
  A pick-up is the host's: the item goes to him by name.
- **Together:** falls, raising, the rise after `ROUND_RISE`, the waystone's wait and each hero's loot are Several heroes' rules, run by the host; there is no leash, and the camera is each player's.
  A blow on a player of another device waits `TUNE.netGrace` for a roll or a guard he had already pressed (`netGraces`).
- **The finish** is the goal depth's, for everyone: one place in the standings, the King's fall `won`; time-up is not. `HUB.finish` is the host's alone.
- **Numbers:** the host's step and its timers draw on a stream of the round's (`HUB.rng('world:' + place)`), so a round is its seed and what it was sent:
  `?hubtest=netlog` keeps that, and `--replay` plays it again to the same world.
  A client's numbers are its own.
- **Versus** (`HUB.play` `'versus'`) is `87-versus.js`' round, its rules run by the host's copy as on one screen; what differs is here and in 98-net.js' part of that name:
  - **The round.** Every player's hero is the trial Wanderer (`VS_hero('wanderer')`: a session has no lobby), at his corner of the rune circle by the players' order.
    The hub's 3-2-1 is the round's (`PTY.vs.ready` 0, `hubGate` holds the world, each at guard); the Proving Grounds emit no `levelStart`, so `netEnter` tells the hub the copy is ready (`hubBuilt`).
  - **What the others are told.**
    The clock against the hub's and the wave's number in the level's record; lives, knock-outs, falls and the seconds until he is back in each hero's numbers;
    the events `ko` (who fell, to whom), `back` (where he drops in) and `over` (how it ended and the table).
    A client writes them into `PTY.vs` and `h.vs` and runs no rule, so what draws them (`VS_scores`, the plates, KO, BACK IN) is the same code.
    A wave's birth is co-op's; a tenth wave's boss is composed on every copy from the wave's number (`proveBoss`).
  - **A blow between heroes is the host's to decide.**
    His own player's lands at once.
    One on a player of another device waits until the host has heard what that player did up to the moment it fell, .3 s at most (`NET_HEARD`), so a roll he had pressed by then saves him whatever his connection;
    his copy shows it as soon as it is told (`netEarly`), when the swing he sees strikes.
    Because of that wait his mercy after a blow (`TUNE.hurtInv`) would shield him longer than it does the host's hero:
    the next blow may be struck while it still runs, if it will be over as that blow lands (`netSoon`, `NET_MERCY`).
    Whoever strikes sees it at once (`netEcho`, `netFlash`), the number when it lands.
  - **What he is ahead by is lent** (`NET_LEND`, `netDone`; co-op too): his copy may say he began a skill or a roll a moment before the host's count has the cooldown, the roll or the ember for it;
    what was missing is added to the next, so nobody has more over a round than the host's clock gives.
    He began it no longer ago than his frame before that one.
  - **His kit is checked** (`netKitFair`): the gear he was given, whatever of it he wears, and no more points than he was given.
  - **The end** (`VS_finish`, `netVersusEnd`) is told to every copy at once and to the hub `VS_BEAT` later, so each has drawn the last blow:
    the table as the standings (equals in one place), the knock-outs as the scores.
    The band says who won by the hub's name (`hubVersusHud`); no panel, no rematch.
    At the hub's own time-up each copy works the table out as it stands.
    One who leaves loses his seat; the last one left has won.
    One who is out looks on: his camera goes with one who still fights (`netWatch`).
- **Test flags:** `?hubtest=round,world[,card][,bot]&hubplayers=N[&hubplay=versus]` is the host's world offline (with its card first), its other seats the autopilot's with `bot`.
  `window.__ed.net` holds the world, its state and the tools' handles.
- **Tests:** `node tools/hub-sim.mjs --page examples/emberdeep.html` (no browser: whole copies in 52in1's own round on a poor network, each client against the host;
  `--quick`, `--play co-op` or `versus`, `--show`, `--census`, `--purity`, `--replay`, `--measure`, `--fair N`: what the host's player has over the others), `node tools/ed-net-test.mjs` (Chromium: what a player sees and presses;
  its pictures are to be looked at), `node tools/hub-test.mjs` (52in1's harness).

## Scenes and the attract mode

`git show c90d6af:docs/HANDOFF-52IN1.md`, Part E; my-game-matrix's attract mode `attr-10s-v3`; D161 to D168.

- **A scene** is `def('scene', id, spec)` (91-reel.js, its spec in that file's header): what it opens into (`at`: a depth, the town or the Proving Grounds;
  `depth`, whose first visit by a fresh hero always has the same layout; `data` for the base scene), its hero (`character`, `level`, `ilvl` and `rarity` of seven pieces of gear, `skills` slotted at `rank`,
  the rest spent as the autopilot spends them), where he stands (`stand(L, h)`: vetted places, best first;
  `REEL_band` finds cells at a path distance from a thing), `prep` after he stands (packs made aware, a wave), `botStep` (a plan's own presses after the autopilot thinks:
  an Ember Bolt at a keg two foes stand by), and the clip: `secs` (15 to 32), `plan` (`fight`, `exit`: straight to the waystone, `path`:
  points walked round any solid thing in the way, a pause at each, the last one held, `hands` for a directed encounter), `pace` (a boss's life over the clip), `visit` (the depth's visit the clip plays, where its moment keeps the scene's);
  and a scene may hold a 52in1 moment as well (`moment`: Sessions (52in1)), which the same runner plays with no cheats, no clip end and nothing borrowed; a scene may be a moment alone, with no clip (the keg toss, Part G:
  not in the loop). Registry order is the loop's order and `window.attract.clips`'s.
  The ids are takes' names: kept once published, new clips go at the end.
- **The runner** is one engine scene, `scene` (`sceneScene`), over the base scene (`scenes[S.at]`, a 52in1 session's wrapper included):
  it enters it with the scene's hero inside `SCN_seeded` (`Math.random` a stream of the scene's seed and `rnd` reseeded, so the build is the same whatever came before:
  `SCN_fingerprint`, held by `tools/ed-reel-test.mjs`), sets `ED.L.leaving` (the waystone and the quarter's doors stay quiet), places him and runs the autopilot (`botOn`), then plays the base scene's own update and draw.
  A clip ends `time` (its clock: the real seconds stepped), `stairs` (on the waystone, 0.7 s), `boss` (3 s after its boss's `bossDown`), never before 15 s; `ended` if something else took it (the net) or the hero fell.
  Each end of a clip starts the next (`attractNext`).
- **The borrow**: from a place he plays in the player's hero is saved first; then his hero, depth, portal home, `DEV`, `DIFF`, `TUNE`, the boss scars, `OPT`, the hidden HUD, the view,
  the yaw and the zoom are kept (`SCN.snap`) and every staged run is pristine: the shipped tuning, every override written back to the registry's own number (`TUNE_OVR` and the storage untouched),
  the default difficulty (the scene's `diff` over it) and look, no test mixes (46-mechanics-a.js asks `ED.staged`), no scars, the iso view.
  Nothing is saved (`ED.demo`; the options are assigned, never set through their savers).
  The restore is `game.hook('enter')`: as any other scene enters, everything goes back and the run's notices and level card go.
- **The clip rules.** The hero has unlimited resources and refills below half life. Only the hungry chest scene lets the hero take direct damage.
  In an ordinary plan a hop can advance him up to 40 units if he has made less than 12 units of progress in four seconds (`SCN_cheats`). The ten directed encounters have no hop.
  A `pace` track keeps boss life within .12 of a line from full life at 4 s to zero at 24 s and lands the last blow at 27 s (`SCN_pace`). The two directed rides leave the outcome to the blows.
  **The show** opens with the hero in place (the base's drop-in let go: `SCN_land`;
  a fall from 150 lifted the camera over the dark above the depth), and the autopilot shows all he has (`h.bot.show`, 93-autopilot.js):
  smaller crowds call an AoE (2) and an ultimate (3, or 4 round him), and of the slots it wants, the basic attack in reach among them,
  the one cast longest ago goes alone (unlimited ember made the top spender win every time).
- **The net**: while a scene plays, a `game.go` to another scene that is not the runner's own is held and warned (`scene:go:<name>`); a clip then ends `ended` and the loop goes on. `descend` does nothing then.
- **The attract mode**: left alone 10 s on the title (`ATT.idle`) the clips play in order and loop.
  A panel open on the title (the character select, MULTIPLAYER, SETTINGS) stops the count: a deviation from attr-10s-v3's "title/menu screen" (D165), so a player reading the keys keeps it.
  Any input ends it: capture listeners on the window, before the engine's, take a key (but in a text field), a mouse button, a touch, the wheel and the mouse moved 4 CSS px;
  an `input` hook a pad's button rising past half (but 16, the hub's), its sticks and the touch stick.
  The touch and wheel listeners that stop the event are on only while the attract mode is (`ATT_arm`); the ones always on are passive, so a page's scroll (Settings on a phone) never waits on them.
  The press is swallowed (the event stopped, a pad's presses consumed, `UI.mouse` let go), the title comes back with a fade, and the player's hero and settings with it.
- **`window.attract`** (99-start.js): `{ clips, play(name) }`.
  `play` starts a clip from its first frame whatever is on screen (after the boot, if it is still running:
  no idle wait), resolves `{ clip, how, secs }` when it ends (`replaced` when another `play` takes over, `input` when input ends it), rejects a name that is no clip and inside a 52in1 session.
  A wall-clock cap ends a clip `time` at its secs + 4, under a filming tool's 40 s cut: checked each step on the frame's time (a recorded session replays it on the same frame),
  and by a timer only where no step has run for a second (a hidden tab, a stall; never in a recording or a replay).
  `#scene/<id>[/<seed>]` opens a clip from the address (a picture of it: `?noui=1#scene/molten-throne`, at its `shot` seconds).
- **`?noui`** (any value, `NOUI` in 00-core.js) applies while a scene plays (`UI_bare()`, 60-ui-core.js): `UI.hideHud` hides the HUD, bars, the level card, prompts, notices, tips, the foe bars and names;
  every floating word goes (a filter on `P.add`: damage numbers, EVADE, LEVEL, the Wardens' ? and !); and the loot labels and tooltips, the townsfolk's names and bubbles, the cat's, the quarter's plaques,
  a boss's name card, the talk box, the Proving Grounds' wave line, the touch buttons, the developer's overlay, the demo line and the cursor.
  What is drawn in the world stays (the town's signs, the loot beams).
  The title as it opens keeps all of it.
  H now hides the boss's name card and the wave line too.
- **Tests**: `tools/ed-reel-test.mjs` (no browser: each clip to its end and its start from four different starts, the borrow) and `tools/ed-attract-test.mjs` (Chromium:
  `window.attract`, the idle, every input, real time on a slow processor, `?noui`).

### Directed encounters

Keep the first 14 clips and their order. Append the four fights in `91a-show-fights.js` and the six rooms in `91b-show-depths.js`. The tour skips those ten with moves off. Only named placements in `hands` are invited into a staged depth.
A plan of `hands` owns the sticks and presses from the first step. Otherwise an automatic attack can take the kneeling foe before the grab. The plan can return control to the ordinary pilot. Keep its hop out of a directed scene. A gap in a ride must stay a gap.
The two new bosses take real blows. The Wyrm opens with a burrowing attack, then gets its full choice back. In `hungry-chest` the hero takes the bite itself (`takesHits`) so being spat out, rising and sweeping the mimic away are one action.

A `frame` callback can lead the camera into a bend or toward the far end of a throw. Start with the usual view and leave it when the action is over. A playable moment has its own callback and zoom if needed.
On the bridge the far bank was too dark to see what fell. Use the east bank on visit ten. Three Shocking skeletons are bright enough to follow from their first step to the drop. The clip has to cut the lashing. Their own weight is not enough.
In the Maw throw at stone under the Eyes. An Eye can float over the pit, where the lamp would sink instead of lighting the pack.
The big card naming the depth covered the first kick. Keep the little name at the corner and the key that leaves a demo.
A demo or a Gallery rehearsal may run the action that teaches a player to finish. Only a player doing it in the game can spend a lesson or advance the three finishes that open up the throw tip (`EXE_learns`). Keep set-up, full contact and return in each shot. For the wall show the Wanderer's blade, Dan releasing the husk and the Codex above the Wyrm.
The first three finishes belong to this hero’s save. Keep the first mark (`did:finish`) and the next two with the tips, so switching heroes, playing a guest or resetting the lessons cannot spend a different hero’s chances. Empty panel names store nothing. Clear notices on returning to the title so they cannot cross the character picker.


### The Gallery's own moves

The first eleven Moves addresses stay where they are. The first take cycles through the ordinary finishes that the chosen hero can perform. A named take gives each move its own setting.
For `#gallery/moves/finish-wall`, stand the partner up at a real wall. For `finish-heads`, keep both partners in view. Give the official chooser the correct beast, sleep, ledge or keg and the appropriate weapon. Keep each hero’s repertoire. Across the three heroes that includes all 39 registered finishes.
For each of seven giants show the last strike from the ground, from the saddle and as the giant lies fallen. A Brute has its own last strike. Show both the escape and the consequence of a hold, the crawler, the mimic's two catches, the shield over ice, the gale and the cart on its rails.
`raise-friend` and `take-hand` show both roles without taking an extra seat. `shoulder` and `lead` keep a delver on the far end of the grip.
In Poses let all 21 ailments run to their release. Follow a fall into the landing or recovery. Keep the hands, the feet and the high point of a leap between the bands, including during slow motion.

On a throw the tumbling husk rises above the hands, highest from the folio. Give each hero enough room for the whole arc from the start. Leave the landing in view so the throw reads as one motion. On a phone also allow for the extra row above and the feet of the nearest foe.

`92a-gallery-hands.js` stages the pair, the ground and the action. Play the game’s movement rules with the shipped timings just during the step that needs them, restoring custom settings even on interruption. A companion here has no save.
Replay, turn, move on or leave halfway through a ride. Clear grips, presses and calls to the hero. The `tools/hands/gallery-*.mjs` suites exercise these changes and the original selection with moves off.

## What Emberdeep shows of the engine
Emberdeep is the engine's showcase: when the engine gains something a hack-and-slash can use, it should show here. The map, so the next feature finds its place (and so what is left out is left out on purpose):

| engine | where Emberdeep shows it |
|---|---|
| rigs, `E.MOVES`, `E.Combo`, poses, capes, hair, IK | the hero and every humanoid monster; the flask drunk with IK (20-hero.js); the gallery's POSES; the Emberwell exhibit's hero and husks, small, trading blows (57-quarter.js) |
| Blob rig, custom bodies | slimes, bats, imps (31-monsters.js); crawlers, the serpent, the Watcher (33-beasts.js) |
| `Mocap` clips | the playground's (93-playground.js), the gallery's CLIPS |
| `E.GESTURES`, `E.together` (sections 11f, 29, 36) | the town's people and their hands (56-town.js, 56b-town-life.js), the wheel of feelings (89-feelings.js), what a hero does of himself (96-hero-manners.js), a high five |
| `E.ACTIONS` / `E.Action` | executions and takedowns (paired, aerial and ground), the knockdown's get-up, the gallery's MOVES (climb, vault, hop down, roll) |
| the Humanoid's move poses (section 17g's lively reactions, holding and tossing a thing; section 17i's swim afloat; hanging and swinging; `E.ACTIONS.climbUp` and `roll`), the head turn (`lookAt`, section 11b) | the hero's moves (24-moves.js): teetering at a pit's edge, balancing on a bridge, out of breath, looking at a foe or a townsperson, fidgeting, sitting and dozing in town, a keg lifted, carried and thrown, a swim, a lip hung from and climbed, a rope swung, a zip line ridden, a landing rolled out of; Codex and Dan in poses of their own; the gallery's POSES |
| down, and up again (section 25: `lie`, `dieBy`, `tumble`, `splat`, `getUp`, `unearth`, `E.lieBy`) | every blow, death and fall of whatever has a person's body, and the undead out of the floor (30-foe-falls.js); the heroes' own (24d-hero-falls.js) |
| what ails a body (section 28: `frozen`, `dizzy`, `afraid`, `shocked`, `sick`, `cold`, `wet`, `blinded`, `deafened`, `recoil`, `thrownOpen`; `E.skinned`) | every status on every monster and hero (30-foe-ails.js, 24e-hero-ails.js) |
| perception: `E.sees`, `E.Suspicion`, `E.hears`, `r.sightCone`, `r.marker` | the Wardens, the noise an execution makes, the alarm |
| `E.targets` | the execution and takedown target |
| lighting (canvas and WebGPU: shadows, casters, heat), particles, `r.glowDisc` | every level; heat over braziers and the forge |
| `E.Backdrop`, themes, wall materials, `E.tones` | the themes (51-themes.js) |
| shapes and the asset store (`r.shape`, `E.addAssets`, `docs/ASSETS.md`) | the themes' barrels, crates, rocks and crystals (51-themes.js); scenes in every room and a scatter of objects, from the page's cut of the store, `src/assets/sets/emberdeep.js` (53-scenes.js); the town's barrels, tables, well, crops, graves and yards (56-town.js) |
| `FlowField`, `TileMap` floors and tags | every level; the mechanics' floors (ice, water, lava, webs, pits) |
| `TileMap` cutaway (`map.isFront`), painted wall faces (`decorate`), camera bounds | the Lantern Quarter's rooms (57-quarter.js): the front walls cut down, panelling and windows on the dusk, a small room held in the middle |
| `TileMap` from the side (13g), `r.depthMark`, `r.shows` | V's third view, everywhere: the town, the depths, the Lantern Quarter's rooms, the yard |
| songs, `audio.layer` | the town, the deep, the title (70-audio.js); the town's song muffled inside a house (57-quarter.js) |
| `E.session`, `game.debug`, the boot (`game.start({ boot })`) | Settings → Tools → Record a session; the tools' snapshot; the boot screen |
| `game.fullscreen`, `game.settings` (rumble), `input.rumble` | Full screen (Settings, the pause menu); the Vibration bar; rumble (97-rumble.js) |

Left out on purpose: the standard pause menu, corner and `E.Shell` (Emberdeep keeps its own menus, D21: the pause menu and the Settings window, drawn in its own pixels);
`E.Mover` itself (the hero keeps Emberdeep's controller and takes the Mover's moves as poses and actions: 24-moves.js, D172), heights and roofs (its levels are flat:
a hack-and-slash's floor), `E.Bullets` (its projectiles are `FX.bolt`, which carry elements and hits).

## Where everything is: the menus

Every feature the player or a playtester can reach, and where.
A new feature takes its place here, in a menu (a row of a Settings page in `64-menu.js`, of Tools in `62-developer.js`) and in Help's keys when it has one; nothing is left to the console alone.
Every window is drawn in the game's own pixels (`UI.def`, `60-ui-core.js`; one with settings of `Rows`, `60a-rows.js`, whose header says each kind of row) and is worked by keys, a pad, the mouse and a finger alike;
the page's HTML holds the touch buttons, the field a word is typed into (`TYP_*`) and the sheet of words to copy, nothing else.

- **Title** (the owner's order, 2026-12-23): Continue (where the hero has a save), New game (the character select, `63-character-menu.js`: a card a hero, each with a save of his own; begin, continue, start over by a second press,
  or look him over in the gallery), Proving Grounds, Playground, Multiplayer (the lobby: two to four players on this device), Gallery, Settings.
  In the play file, whose home it is (D139), the list of every page is not on the title but in Settings (Help, About) and in town (D259).
  The Gallery's last reel plays every captured clip (Core features, above); the playground is the title's own item.
  Left alone for 10 s it plays the attract mode's clips in order; any input comes back (Scenes and the attract mode, above).
- **In play** (the controls standard, `docs/CONTROLS.md`; the map in `00-core.js` INPUT): WASD or the arrows move, the mouse aims; LMB, RMB and 1-4 the six skill slots;
  Space or Shift dodge, Q potion, E use (talk, pick up, execute, take down), T town portal; I (B, C) bag, K skills, P passives, hold Tab the map, hold Z or Alt every loot label;
  V view, - and = zoom (and the wheel), [ and ] turn, 0 reset the camera, M mute, H hide the HUD; Esc the pause menu.
  - *A controller* (PlayStation layout first): the left stick moves, the right stick aims (a DualSense's gyro fine-tunes it);
    □ △ ○ L1 R1 R2 the slots, ✕ dodge, L2 potion, L3 or d-pad → use, R3 or d-pad ↓ portal, hold d-pad ↑ or the touchpad the map, hold d-pad ← the labels, Create the bag,
    Options the menu (PS and Options-while-Create are the 52in1 hub's).
    In a panel ✕ chooses, ○ backs out one layer (a slot waiting for its skill, the tree's totals, a sale to confirm, then the panel), □ the second action (drop, sell, salvage, take back a star), L1 R1 the tabs (the bag,
    the vendor, the stash, Settings' pages), L2 R2 go between the bag, the skills and the passives, △ the tree's totals, R3 recentres it, the right stick zooms it; up from the first skill reaches the slot row.
    An item at his feet that walking won't take (hidden, or dropped) offers *Pick up* on use; a shopkeeper's use is a tap to trade, a hold to talk.
  - *Prompts* name the device used last, from the engine's `input.label` (`61-controls.js` keyLabel, keyText, `{key:action}` in any line the game draws):
    ✕ ○ □ △ by default, A B X Y with Settings > Controls > Controller > Button symbols; keys and mouse buttons on a keyboard; a touch button's name, or nothing, on touch.
  - *Touch*: a floating stick, the action grid (each skill button names its skill; Use pops up only where there is something to use and says what:
    Trade, Talk, Travel, Stash, Execute, Take down, Pick up), Menu, Bag, Map, Portal (in a depth) and Emote (the wheel of feelings: in town and in company, while there is nothing to use) at the top.
    Touch assists (Settings > Controls > Touch, on at first, `input.assist`): the basic attack swings by itself at a monster in reach, the aim leans onto the monster nearest the way he runs.
    A flick sideways takes away a panel or a Settings window (a panel in pages turns the page first), a flick sweeps away the notices and the level or boss card;
    under a finger every button, row, tab, parcel and the skill-point line acts on a tap, as the finger lifts where it pressed (`60-ui-core.js` UI.tap, and the loot panels' presses),
    so no flick in any direction presses what it began on.
    A tap is its own finger's, followed by its pointer from its press to its lift and judged by the target it pressed and where that finger lifted (UI.mouse, UI_tapped:
    within 12 CSS px of where it landed, every move counted), never by the device used last nor by another finger:
    the first tap after a mouse or a pad acts though the layout grows a finger's size under it, the stick's thumb landing or lifting meanwhile takes nothing away,
    and a press that falls in a hit-stop waits for the first step in play (the engine keeps it: `game.freeze`), and one that begins on an item drops it only on a worn slot, the counter,
    the anvil or a stash tab across the top (never the rail's), else lets it go; two fingers pinch the zoom (the passive tree's too); a tap on the skill-point line opens where the points go;
    a finger chooses a star first (ALLOCATE, TAKE BACK).
    Under a finger what spends acts as the finger lifts where it pressed, never as it lands: the tree's ALLOCATE and TAKE BACK, a second tap on the chosen star, the Skills page's RANK UP and the list's plus;
    a drag or a flick begun on one pans the tree or takes the panel away and spends nothing.
    Where the finger lifted counts as well as what the frames saw (in a hitch a pan's moves and its lift may all come between two frames), and a finger's press is a tap only where its own finger made one (UI_tapped)
    (PRG_lift, PRG_listPress). Held upright, the bag, the skills, the pause menu, the waystone and the title lay out with finger-wide targets.
    A phone too short or too narrow for the bag's or a shop's stack has it in pages under finger-tall tabs (GEAR, BAG, CHARACTER; BUY, BUY BACK, GAMBLE, BAG at Cobb's; ANVIL, BAG; ALTAR, BAG;
    the stash's four tabs and BAG), every cell still a finger wide: a tap on a tab, a flick or L1 R1 turn them, a bag or stash grid taller than its page scrolls under a dragging finger,
    and an item tapped on any page pops up its actions (`42-inventory.js`, LOT_pageTabs).
    On its side a panel keeps its landscape layout where every target of it holds a finger (the character sheet's lines a finger tall);
    where one would not (a small phone, or a finger wider than the layout's 30 game px) the bag and the shops go into the same pages laid out across, the panel the screen's height,
    its tabs down a rail at the right under the touch bar's Back (on a screen too short for that, beside Back from under the title, in two columns where one won't do: LOT_railAt):
    GEAR the slots in two rows of five beside the doll, BAG ten columns with the gold and SORT on the rail (under the bag where the rail has no room for them), Cobb's stock in nine columns,
    the anvil and the altar on the left with their services on the right, the altar's lines in two columns where one won't hold them (LOT_wide, LOT_rail).
    The touch buttons decide it, not the device, so a pad or the keys on that phone keep the pages.
    On its side the pause menu's rows are a finger tall too, in two columns where one won't fit, and the Skills panel's list narrows where its ASSIGN buttons would fall under a thumb,
    its slot row ending before the touch bar's Back.
    On its side the title's menu is a finger tall a row too, in two columns either side of the hero, or either side of the title's head where they won't fit under it (the play file's nine items in a language of taller
    letters): rows a finger tall never shrink to fit (`90-scenes.js` titleMenu); the waystone's rows are a finger tall held either way, a finger dragged up or down scrolls them (the touch buttons up or hidden)
    and a row acts when the finger lifts where it pressed, whatever was used last; a press moved more than 6 px is a drag, never a tap,
    so a short drag on a small phone that scrolls a row under the finger descends nowhere (WAY_press); the gallery's reels take a finger's tap, a reel picked as the finger lifts where it pressed,
    so a flick that begins on their finger-tall band turns the entry, never the reel (GAL_pickReel, by the core's UI.tap).
    A tap on the passive tree takes the stars within half a finger of it: one is chosen, a crowd of them (closer together than a finger) pops up a list a finger tall a row, numbered as the stars are,
    and a row is that star chosen (PRG_fingerTap, PRG_touchList); it keeps beside the stars, under or over them where the open totals leave no room beside, and opening the totals lets it go.
    A loot label on the ground is no target under a finger (they stack 9 px apart): a finger walks over loot, and USE says Pick up for what walking won't take;
    a finger held on a label (not the stick's) shows its tooltip to compare, its hint saying so.
    Settings on a touch screen: every page, tab and row a finger tall (44 CSS px), a row's whole width its switch; a finger slides along a bar, scrolls the rows, and flicks the window away;
    on a phone on its side the pages stand two and two as pictures, and tabs that fit in no row are one between two arrows.
  - *A DualSense* (the dualsense module, `97-rumble.js`; each only where the player allowed it in 52in1):
    the light bar shows his life, L2 clicks while a potion is left, R2 pushes back while its skill waits, gyro aim, the speaker plays a potion, a pickup and the small sounds of his hands.
- **Pause menu** (Esc): Resume, Inventory, Skills, Passives, Settings, Tools, Full screen, Town portal (in a depth), Save and quit.
  Another player's, on his own key: Resume, his Inventory, Skills and Passives, Town portal, Leave the party.
- **Together** (from MULTIPLAYER to the title): Options on a pad joins at any time; each player has his own keys (two at one keyboard a half each: `docs/CONTROLS.md`), panels and save.
- **Settings** (`64-menu.js`): the list of its pages at the left with a search over all of them, a page's rows at the right under its tabs, and at the foot what the row in focus does, its default and its key.
  A row that changes the picture has the window step aside for a moment. Delete (□) puts a row's default back; the page last open comes back.
  - *Graphics*: the camera (view, zoom, turn, smoothing, look-ahead, as the game has it again); the picture (full screen, pixel size, screen filter, frame rate, the frame rate and timings shown);
    light (GPU lighting, darkness, full lighting); effects (outlines, particles, screen shake, screen flashes, reduce motion); speed (automatic quality, skip off-screen animation).
  - *Sound*: master volume, music, effects, mute; sound in the background, audio offset.
  - *Interface*: damage numbers, health bars; loot labels; hide the HUD, the tips again, and, when the page has two languages or more and the address names none, the language
    (each in its own; on the title alone, since a choice, kept under `lang:<the page>`, starts the game again in it).
  - *Controls*: a tab per way to play, the one in use first.
    Keyboard & mouse: every action's keys.
    Controller: every action's buttons, Button symbols (PlayStation, Xbox), stick dead zone, the aim the other way, vibration, aim assist, a live controller monitor, the DualSense's rows (light bar, adaptive triggers,
    gyro aim, controller speaker; locked, saying why, until 52in1 allows them).
    Touch: the buttons (shown, side, size, opacity) and Touch assists.
    While others play beside player 1, a tab for each (Player 2 to 4: his keys or buttons), and the keyboard tab shows player 1's half, to read, while it is shared.
  - *Difficulty*: the nine 0.25× to 4× multipliers.
  - *Tools*, in tabs. Cheats: invulnerable, unlimited resources, no cooldowns, monsters that stand still, the world stopped and stepped, the game's speed, life restored, collision circles.
    Travel: any depth, the town, the Proving Grounds, the Playground, the Gallery, the museum and the Workshop, the title's scenes; extra mechanics on every depth (`?mechs=`).
    Spawn: monsters (kind, count, tier) and bosses, the level cleared or its map revealed, bots beside you.
    Hero: a level, points, gold, every skill, every art, an item of any level and rarity. Autopilot: it plays for you; a run, depth after depth, logged (`__ed.botRun`). Report: record a session.
  - *Tuning*: a tab per section of `01-tune.js` with its inspectors; Simple or Advanced; copy, paste and reset.
  - *Help*: Keys, every key or button of the device in use as bound now; Where is it?, where to change what; About, the build (and what to copy into a report) and every page
    (the list: `?list` in the play file, the Labs page beside the game's own file).
- **In town, by walking up**: the vendors, the smith, the mystic, the stash, the waystone (any depth reached, in fives); the Lantern Quarter's two houses, east of the square (ENTER at the door;
  inside, Leave, or walk out). In the Hall of the Road each exhibit's panel (View: PLAY, its links) and Wren (Talk: the road's story); past five on the road, the annex (Enter at its arch).
  In the Workshop each station's panel (View).
- **Links**: `?view=`, `?character=`, `?mechs=`, `?record=1`, `?memory=off` (frames drawn by the browser's canvases, as before the engine drew them in memory: the same picture, slower); `#town`, `#museum`, `#workshop` (just inside the door), `#quarter` (the archway), `#at/<key>` (an exhibit, a station
  or a folded kit, its panel open: `#at/line/emberwell`), `#<page id>` (a page's way home:
  before its exhibit or station, `#emberdeep`, `#shooter`), the Waystone Hall's old addresses (`#hall` the town, `#gate` Emberdeep's exhibit, `#wing/road` the museum,
  the other wings the Workshop), `#depth-N`, `#proving`, `#gallery/<reel>/<id>`, `#playground` (`#playground/yard/<hero>/<game or new>[/<station>]`),
  `#gallery/clips/<set>:<clip>` (`#gallery/clips/yard:wave_hello`).
  `window.__ed` for tools and tests (`__ed.TOWN.quarter`: the panel, the places).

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
  - Your parts must work in any theme, at any depth (scale damage and life with the core curves: monsters via `m.dmg`, hero hits via `heroHit` / `heroHitAmount`),
    in any view (`V` cycles iso / top-down / side; Settings' View row picks one), and at any zoom.
  - They must combine with anything else.
- **Performance:** 100-200 monsters in a level; keep per-frame work small and cull off-screen drawing with `r.visible`.
  Every map is made with `chunks: true`, so a level's first picture waits for the floor on the screen and not for all of it; a floor that changes in play is repainted a cell at a time (`BST_repaint`, `33-beasts.js`).
  `node tools/bench.mjs` measures a frame in six places, the way into a depth and the start, and `--against <a page from before>` sets two builds side by side.
- **No external files and no network.** Keep the house style: dense, commented code like the rest of the repo, no TypeScript.

## Testing (every module MUST be tested before you report done)

1. `node tools/build.mjs` builds every page; Emberdeep's is `examples/emberdeep.html`.
2. `node tools/ed-play.mjs examples/emberdeep.html --hash depth-N --god --out <scratch>/shots --steps "wait:3000 | eval:<js> | aimfoe | click | ... | shot:name | log:<js>"`.
   - `window.__ed` gives you ED, REG, spawnMonster, spawnPack, spawnBoss, makeItem, equip, UI, FX, dealDamage, heroHit and more.
   - Deep links: `#depth-7`, `#town`, `#proving`, and one gallery entry: `#gallery/bestiary/<monster id>`, `#gallery/skills/<skill id>`, `#gallery/bosses/<boss id>`, `#gallery/poses/<pose name>`,
     `#gallery/clips/<set>:<clip>`, and the playground: `#playground/yard/<hero>/<game or new>`, with a station of the yard after it to stand at its reset point (`.../new/cliff`:
     `vault`, `terrace`, `roof`, `bank`, `cliff`, `glide`, `bonk`, `grass`, `drops`, `hills`, `slide`, `lip`, `rink`, `icehill`, `mud`, `oil`, `rope_swing`, `gap`, `climbdown`, `takedown`, `blocks`, `grip`, `ladders`, `measure`, `ring`, `kerb`, `wire`, `coals`, `log`, `gestures`, `drill`, `beams`, `dive`, `carry`, `circuit` and more; `YARD_SPOTS` has them all;
     put back at one, his figure is snapped to a stand there, `rig.snap`) (add `?view=topdown` or `?character=codex` before the `#`).
     A wrong name warns with the list of right ones.
   - Steps separated by ` | ` may contain spaces.
3. Look at your screenshots (Read the PNGs) and judge them against the quality bar. Check several views (`eval:__ed.game.setView('side')`).
4. `node tools/filmstrip.mjs <page>#depth-N --steps "..." --crop x,y,w,h` records animations frame by frame.
   Use it for every new animation.
   A monster, skill, boss or pose films best from its gallery entry (`<page>#gallery/bestiary/<id> --steps "wait:200 rec:16:36"`).
   Add `--seed 1` to make the strip repeatable, and `--compare <page built before your change>` to mark exactly what changed.
5. It must run with zero errors in the console and in `game.errors`.
6. A playable character has its own loop: `npm run character:check -- <id>` runs the character test (`tools/ed-character-test.mjs`) and draws the character sheet (`tools/ed-sheet.mjs`). See `docs/CHARACTERS.md`.
7. The Lantern Quarter (the town's east, `57-quarter.js`, the play file's home) has its own suite: `npm run test:quarter` (`tools/quarter-test.mjs`, about eight minutes:
   the town at 64 cells, going in and out, the museum, the routes, the Workshop, the play file's home, the words), and a session recorded in the museum replays the same (`tools/replay-test.mjs` case 12).
   Look at the houses at a phone's size (390x844 with touch) and a TV's (1920x1080), and film each new moving piece (a diorama, a station) with `tools/filmstrip.mjs --seed 1`.
