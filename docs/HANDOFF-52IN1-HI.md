# Handoff: Emberdeep on 52in1, the design of Parts H and I, several heroes on one device (same-screen co-op and versus, split screen)

> **Status (2026-12-14, at v0.151.2):** H-1a (the list of heroes, under the hood) landed as v0.156.0 (D182 to D186), H-1b (a party of heroes, its rules) as v0.157.0 (D188 to D195), H-2 (play together on one screen) as v0.158.0 (D196 to D202) and H-3 (versus) as v0.159.0 (D203 to D209). I (the split screen, co-op and versus) landed as v0.160.0 (D210 to D216): `88-split.js`; `src/emberdeep/DESIGN.md`, Several heroes, is how they work now: where it differs from sections 2.5 to 2.12, 3, 4 and 5 below it wins, the differences in those decisions. Every part of it has landed. H-2 is `85-join.js` (`JOIN_`, words `join.*`), not `86-party.js`: the lobby is the panel `join`, its MODE and VIEW rows `JOIN_CHOICES`, START `JOIN_start`. This is the frozen design the implementing agents were briefed with, part of [HANDOFF-52IN1.md](HANDOFF-52IN1.md) (the plan, its status and its rules); where the code as built differs, the code wins, and the parts landed since it was written moved line numbers (re-find a line by its quoted text). Paths under `scratch/` were a working session's scratch files and are gone. This file goes when its parts have landed.

---


The brief for the agents who build Parts H and I of `docs/HANDOFF-52IN1.md`. Design 2 is the base (one explicit list,
`ED.heroes`, held by a census test), with Design 1's grafts and every factual error of both fixed against the code
(section 14 lists them). Paths are under `src/emberdeep/` unless named. Line numbers are main at v0.147.0 (`1ff564ac`);
Parts D to G move many of them, so find a site by the text quoted, never by the number alone.

**What lands first, in this order:** Part D (ghost: `h.rigState` in `updateHero`, `hubFrame`, `hub:players 1-4`,
`hub:multiplayer` "parallel 1-4, ghost 2-4"), Part E (`def('scene', ...)`, `91-attract.js`, `91-reel.js`, `ED.staged`,
`SCN.snap` and its restore hook, the `game.go` wrapper, `NOUI`, `UI_bare()`), Part F (moments in `98-hub.js` and
`91-reel.js`; `hub:multiplayer` gains `moments 1-4`), Part G (`24-moves.js`, its seven edits to `20-hero.js`, its two lines
in `90-scenes.js`). H and I sit on their seams and change none of their rules; section 6 names what H takes from each and
the lines it adds to their files.

**Probes run for this design** (nothing in the repository was edited):
- `scratch/hijkl/halves2.mjs`: the engine's `Input.halfKeys` on Emberdeep's `INPUT`
  (read from `00-core.js`) with the halves of section 3.1: every one of the 46 actions named in both halves, no code in
  both, no two play actions on one key in either half, every play action keyed, and the labels a prompt shows (player
  2's interact reads `Enter`). Run it with `node <path>` from the repository; H-2 turns it into a check in `ed-party-sim`.
- `scratch/hijkl/ctl.mjs`: the head's `hub:controls` candidates through 52in1's
  `opensWithKeys` and the 160 limit.
- `scratch/hijkl/pageprobe.mjs`: Emberdeep in `tools/page.mjs` (Node, no browser) boots into `#depth-2`, runs the
  autopilot 10 s of game time with no error (about 30 s of wall time, most of it the load). The Node suite of section 9.1
  rests on it.

---

## 0. The answer in one page

- **One list.** `ED.heroes` (seat order) joins `ED` in `00-core.js`; `ED.hero` becomes an accessor for `heroes[0]`, player
  1's hero, and means only that. The 321 lines in 39 files that read `ED.hero` keep working.
- **The census.** Every one of those lines, and the 77 that read `game.input`, is put in a group (section 1.3) and turned
  into the group's helper; only player 1's own (his save, the title, the developer, the round) keep `ED.hero`. A Node test
  pins each file's count of the literal `ED.hero` and `game.input` that remain, so a new use fails until someone files it
  on purpose (DESIGN.md, "Several heroes").
- **Alone, exactly as now.** With one hero every helper returns `heroes[0]`, every party factor is 1, every loop runs once
  in the same order, and nothing new draws on `Math.random` or `rnd`. `ed-balance` byte-identical and `filmstrip --compare
  --expect-same` against the build before prove it in every version.
- **The world for several** (`19-heroes.js`, `86-party.js`): monsters choose the nearest standing hero and keep him
  a while; the flow field leads to every hero; monsters get life and attack turns for the party; loot is personal; the
  stairs wait for every standing hero; a fallen hero is raised by a friend or at the next depth; one hero's perfect dodge
  slows no one; the camera frames everyone (zoom out to `.75`, then a leash); each hero has a HUD of his own.
- **Players** (H-2) join through the engine's own section 10j: a pad's Options at any time in co-op, or 2 on the keyboard
  in the lobby (`Input.halfKeys` with halves that name every action). Each picks a character and has a seat save; a seat
  far behind is raised to the lead's level − 2 with a rolled kit.
- **Versus** (H-3, `87-versus.js`): the Proving Grounds, trial heroes built the same every time, heroes hitting heroes
  at a third, three lives, three minutes, the waves still coming.
- **Split screen** (I, `88-split.js`): `game.splitScreen(n)`, a view and a whole HUD per hero, panels once over all.
- **No engine change**, nothing to port to the agent edition. No party in a 52in1 session or a staged scene.
- **Five minor versions:** H-1a (the list, the census, bot seats for its tests), H-1b (the party's rules), H-2 (joining:
  same-screen co-op), H-3 (versus), I (split screen, co-op and versus).

---

## 1. What stands today (checked)

### 1.1 The engine's pieces (section 10j at `engine/my-3d2dge.js:4396`; section 10i at 4369)

- **`game.players`**: `[game.input, ...joined]`; each joined input has `player`, `name` ('P2'), `color`
  (`E.PLAYER_COLORS`, 2935: blue, red, green, yellow), `device` ('keyboard' for a keyboard half, 'gamepad'), `pad`.
- **`allowJoin({ max, onJoin, keys })`** (4431): Start (Options, `Pad9`) on a pad no one holds, or 2 on the keyboard
  through `_lobby` (4434), an input that hears Digit2; the join is refused while a right half is taken or while player 1
  last used a pad (4514), and player 1's own s3 hears the same press. `keys: false` turns the keyboard's join off.
  `joinPrompt()` (4440) is the engine's own line for it.
- **`addPlayer`** (4446): a keyboard joiner takes the right half and player 1 moves to the left half (4452:
  `I._full = I.preset; I.half = 'left'; I.use(Input.halfKeys(I._full, 'left'))`). Each joined player's bindings are the
  engine's `settings.playerBindings` (4454-4456), set by `q.rebind`, `q.unbind`, `q.resetBindings`.
- **`removePlayer`** (4463): renumbers players and colours (4465), gives player 1 his `_full` map back when no one shares.
- **`Input.halfKeys(preset, side)`** (4415-4421): for each array action, `own[a] || H[a] || H.buttons[k++] || []`
  (4418), then the preset's pad codes. `preset.halves[side]` comes first; an action it does not name and the half has no
  default for takes the next of `KEY_HALVES[side].buttons` (4406), starting over from F or Period. `[]` names "none"
  (it is truthy, so no button is taken).
- **The per-step hook** (4505): a joined player's lost pad notes it and asks `_autoPause` (3178), which pauses only a
  `pausable` scene; a joined player's pause press toggles the game's pause only on a `pausable` scene (4509). Emberdeep's
  scenes set neither `pausable` nor `input`, so both are Emberdeep's to handle.
- **A scene's start** (`HOOKS.enter`, 4524-4528): the split ends (`_split = null`, 4525) and every joined player re-takes
  its keys from `_pPreset` (the right half of player 1's `_full || preset`). Then the game's own `game.hook('enter')`
  hooks run (3567), then the scene's `enter` (3568). `_enter` also drops the camera frame (`_framed = null`, 3553).
- **`splitScreen(n, { layout, follow, z, gap })`** (4471): `auto` is columns when `W >= H`, rows otherwise, a 2 × 2 grid
  for three or four (4489). Each viewport has its own camera (`focus`, `follow`, `_vpCam` with `game.cam.bounds`). In a
  split frame (`HOOKS.frame`, 4532-4543) the scene's `draw(r)` runs once per viewport with `r.viewport` set and its
  overlays clipped to it; `r.W` and `r.H` stay the whole screen's; then `scene.hud(r)` runs once over the whole screen.
  GPU lighting is off while split (2384).
- **`cam.frame(list, { margin = 24, zoom = [.5, 1] })`** (3022): keeps `list` and `zoom` by reference and snaps the
  camera (`cam.snap = true`) on every call. `_camAim` (4375-4392) centres on the projected box each step and zooms out at
  once when it does not fit, back in once it would fit well, in steps of .05, clamped to `zoom`; it overrides the
  `game.focus` target while set (3338).
- **`FlowField.update(x, y)` or `update([[x, y], ...])`** (about 6939): each cell leads to the nearest target ("the
  heroes a horde chases"); one target as `[[x, y]]` gives the same cache key as `(x, y)`. `dir(x, y, fx, fy)` descends the
  field, and steers straight at `(fx, fy)` only where the field does not reach.

### 1.2 One hero, everywhere

- **Input:** the hero reads `h.bot ? h.bot.input : game.input` (20-hero.js:201 in `heroAim`, 236 in `updateHero`).
  `makeBotInput` (93-autopilot.js:11-15) is the shape any non-engine input takes (no `rumble`, `label` or `map`).
- **The world step** (`worldStep`, 90-scenes.js:54-73): the prompt cleared (58), one hero's floor (59), his update (60),
  the foes, effects, things, drops, allies (63), mechanics, BUS `step` (67), his pick-up prompt (68), `reveal` (69), the
  flow field (70), the camera (72). `worldDraw` (93-123) draws him (110), the HUD (115), the developer overlay, the talk
  box and the panels (120-122).
- **Monsters:** every AI reads `ED.hero` (30-monsters-core.js:183, 210, 241; 31, 32, 33, 35, 36); `AI.aware` (161-168)
  wakes on him, `takeTurn` (154) needs him alive, `maxAttackers` (152), the push-out (298), the kill's XP and credit
  (145). Area hits already reach the whole hero side through `heroSide()` (10-combat.js:12). **Monsters do not choose
  among `ED.allies` today**: they aim at `ED.hero`, and an ally is hit only in passing (heroSide). The plan's H1 says
  otherwise; its text is corrected with H-1b.
- **Hazards that hurt only `ED.hero`** and run outside any monster's step: `blast` (45-mechanics-core.js:28), the boss's
  vents (36-bosses.js:1285, 1294, things), `MON_burst` (31-monsters.js:881, run from `game.after` at 926), the burst
  rings' knock (36-bosses.js:157, inside `game.after` from 153).
- **A death** (`heroDie`, 20-hero.js:144-156): the music stops, a hard stop, a flash, slow motion and the camera's
  push-in (149-154; `h.deathZ` drives `game.setZoom` at 247), then the death panel (90-scenes.js:465, 524).
- **Slow motion** (`slowMo`, 00-core.js:202): the perfect dodge (20-hero.js:166), the pack finisher (10-combat.js:142),
  an execution (23-executions.js:81), a boss's fall (35-bosses-core.js:72; 36-bosses.js:1181), the death (20-hero.js:152).
- **One of each, held globally:** the combo chain on the skill's spec (`S.combo`, `S.comboEnd`, 25-skills-core.js:106-111),
  the execution's target (`EXE.cur`, 23-executions.js:18, 97-107), the one prompt (`UI.prompt`, `promptVerb`, `promptFn`:
  written at 90-scenes.js:89, 340, 474 and 23-executions.js:104-105), Part G's `MOV.dropped`, a launch pad's `dwell` and
  `hold` (47-mechanics-b.js:571-576).
- **Things a hero uses:** loot rolls once per kill with his magic find (40-loot-core.js:587-594) and only he picks up
  (596-620); a boss's death drops a chest, `BOS_chestDrop` (36-bosses.js:803-820), a `bosschest` thing that opens on a
  hit and tosses its loot toward `ED.hero` with his magic find (823-826); Emberhold's stash is "the chest" too
  (42-inventory.js:12). The stairs: one hero on the open waystone for .7 s (90-scenes.js:473-476). The town portal
  (466, 478), the boss's waking (470). The Proving Grounds take their depth from `ED.hero.maxDepth` (503) and keep packs
  80 from him (533) and a boss 140 (537).
- **Saves:** one per character (`characterSaveKey`, 18-characters.js:62; `saveGame`, 90-scenes.js:13).
- **The HUD:** `drawHUD` (60-ui-core.js:285-288) draws one hero through `HUD_in` (291-297), a frame of any rectangle
  (`W`, `H`, `w()`); `drawHudInner` (301-435): vitals 309-380, the place 381-394, buffs 395-398, pick-ups and minimap
  399-402, the exit arrow 404-415, the boss bar 417-426, the prompt 429-431, the level card 432-433.
- **Panels** read `ED.hero` and `game.input`; `updateUI` (110-172) mixes the pointer's reads (click, swipe) with the
  panel keys (pause, cancel, bag, skills, tree, panelNext).

### 1.3 The census (`rg -n 'ED\.hero' src/emberdeep | wc -l` gives 322: 321 in 39 `.js` files and one in DESIGN.md)

Each line goes in one group, and each group has its helper (section 2.2). With one hero every helper gives what the line
read before.

| Group | Meaning | Becomes | Lines |
|---|---|---|---|
| T | the hero a monster or boss acts on | `AI.target(m)` | 54 |
| E | done to, for or by each hero (the step, the draw, hazards, loot rolls, saves) | a loop over `ED.heroes` or `standing()`; `lootHeroes()` | 57 |
| I | is this a hero, whose hit, kill, ally or event is it | `isHero(u)`, `heroOf(u)`, the event's `h` | 33 |
| N | a hero near a place (ambience, waking, sounds, townsfolk) | `nearestHero(x, y)`, `nearHero(x, y, d)`, `ambientHero()` | 33 |
| U | the hero whose panel is open | `UI_hero()` | 28 |
| V | the hero or heroes a view or a HUD frame shows | `HUD_heroes(r)`, `viewHeroes(r)` | 9 |
| R | player 1's: his save, the title, the developer, the gallery, the round, a fallback source of a hit | stays `ED.hero` | 107 |

By file, at v0.147.0 (the test's exact table is made at H-1a's start from main as it stands then, D to G included):

| File | Lines | T | E | I | N | U | V | R |
|---|---|---|---|---|---|---|---|---|
| 01-tune | 1 | | 134 | | | | | |
| 10-combat | 6 | | 12, 219, 343 | | 68, 96 | | | 106 |
| 20-hero | 2 | | 180, 184 | | | | | |
| 22-char-dan | 4 | | | 340, 346, 371 | | | 350 | |
| 23-executions | 1 | | 97 | | | | | |
| 25-skills-core | 5 | | | 55, 65, 108 | | | | 31, 32 |
| 26-skills-melee | 3 | | 129, 131 | 44 | | | | |
| 27-skills-spells | 5 | | 960 | 137, 141, 721, 778 | | | | |
| 28-progression | 18 | | 304 | 246, 323, 354, 420 | | 642, 649, 927, 984, 1059, 1268, 1304, 1309, 1310, 1313, 1317, 1318 | | 365 |
| 29-codex-skills | 2 | | | 657 | | | 681 | |
| 30-monsters-core | 10 | 154, 162, 183, 210, 241, 289, 315 | 145, 298 | | | | | 284 |
| 31-monsters | 18 | 101, 174, 197, 282, 330, 380, 570, 733, 802, 861, 1036, 1127, 1164, 1179 | 881 | 348, 349, 672 | | | | |
| 32-wardens | 2 | 54 | 46 | | | | | |
| 33-beasts | 21 | 322, 539, 576, 809, 955, 1100, 1114, 1124, 1157, 1178, 1218, 1224, 1255, 1279, 1330 | 309, 471, 1412 | | 508, 1390, 1439 | | | |
| 35-bosses-core | 4 | 42, 82, 95, 131 | | | | | | |
| 36-bosses | 28 | 211, 253, 276, 301, 367, 429, 440, 475, 495, 505, 1082, 1112, 1134 | 152, 1171, 1285, 1294 | 823 | 50, 789, 900, 1361 | | 1371 | 1245, 1250, 1259, 1283, 1292 |
| 40-loot-core | 5 | | 589, 597 | 695, 697, 750 | | | | |
| 41-loot | 8 | | 100, 108 | 67, 638 | | 944 | | 1043, 1062, 1072 |
| 42-inventory | 13 | | | | | 274, 391, 652, 653, 728, 1070, 1081, 1197, 1363, 1592, 1605 | | 1682, 1684 |
| 45-mechanics-core | 3 | | 28 | | | | | 61, 76 |
| 46-mechanics-a | 19 | | 252, 295, 320, 584, 740, 966 | | 151, 290, 385, 486, 988, 993 | | 232, 490, 781 | 28, 204, 823, 1138 |
| 47-mechanics-b | 16 | | 246, 253, 274, 421, 432, 567, 876 | 418, 474 | 112, 322, 685 | | 119, 588 | 20, 660 |
| 51-themes | 3 | | | | 402, 473, 1337 | | | |
| 55-town-core | 1 | | | | 43 | | | |
| 56-town | 13 | | | | 48, 941, 1145, 1182, 1227, 1324, 1459, 1511, 1524, 1673 | 958 | | 987, 1320 |
| 57-quarter | 6 | | 127, 959 | | 470 | | | 47, 804, 978 |
| 60-ui-core | 12 | | 117, 748, 762, 806 | | | 715 | 286 | 828, 900, 903, 906, 915, 919 |
| 61-controls | 2 | | | | | | | 102, 719 |
| 62-developer | 28 | | | | | | | all |
| 63-character-menu, 64-menu | 1 + 1 | | | | | | | all |
| 90-scenes | 20 | | 13, 55, 95, 312, 329, 435, 463, 516, 522 | | | 405 | | 148, 149, 175, 239, 240, 294, 299, 419, 460, 503 |
| 92-gallery | 6 | | | | | | | all |
| 93-autopilot | 7 | | 200 | 198 | | | | 208, 209, 212, 214, 219 |
| 94-tips | 2 | | | | | | | 12, 28 |
| 96-hero-clips | 7 | | 141 | 142, 144, 148 | | 117 | | 164, 168 |
| 97-rumble | 4 | | | 11, 12 | | | | 40, 43 (the DualSense light bar) |
| 98-hub, 99-start | 10 + 4 | | | | | | | all |
| **Total** | **321** | **54** | **57** | **33** | **33** | **28** | **9** | **107** |

**`game.input`** (77 lines in 16 files): H, the hero's own input, `heroInput(h)` or `heroKeys(h)` (10: 20-hero 201, 236;
23-executions 106; 40-loot-core 629; 57-quarter 129, 960; 90-scenes 92, 329, 463, 540); Q, a rumble, the hero's
player's or everyone's (10: 23-executions 84; 32-wardens 105; 97-rumble 10-17); P, the panel owner's keys, `UI_in()` (11:
28-progression 927, 1268; 42-inventory 313; 57-quarter 905, 1071, 1102; 60-ui-core 23, 24, 111, 728, 734); V, the view's
(60-ui-core 632, the map key held); K, a label function that gains an input `I` (61-controls 93, 107); R, player 1's
(43: the pointer and touch, the title, the camera keys, Settings, the Controls page's capture, the gallery, the round).

### 1.4 What H changes in core files (one exception decision, as Part G logged its own)

`DESIGN.md:22-46` names the core files; `98-hub.js` (43) and `99-start.js` (44) are among them. H edits fourteen of
them: `00-core`, `01-tune`, `10-combat`, `18-characters`, `20-hero`, `25-skills-core`, `30-monsters-core`,
`35-bosses-core` (its four T lines only: `spawnBoss` goes through `spawnMonster`, so the life factor needs no line
there), `40-loot-core`, `45-mechanics-core`, `55-town-core` (one N line), `60-ui-core`, `90-scenes`, `99-start`. Every
edit is a line or a few, and inert with one hero. `98-hub.js` is not edited.

---

## 2. H1: a world of several heroes (H-1a, H-1b)

### 2.1 The list (00-core.js, `ED` at 66-83)

`hero: null` (71) becomes:

```js
heroes: [],   // every hero in the world, in seat order (19-heroes.js; DESIGN.md, Several heroes); heroes[0] is player 1's
get hero() { return this.heroes[0] || null; },   // player 1's hero: his save, the title, the round
set hero(h) { if (h) this.heroes[0] = h; else this.heroes.length = 0; },
```

Every existing `ED.hero = x` (the title, the gallery, the round, Part E's borrow and restore, the developer, the bot's
run) writes seat 0, as before; none of them runs while a party is seated (the party ends first, section 2.12). The BUS
comment (111-114) gains the events H adds: `heroFall {h, hit}`, `heroRaise {h, by}`, `partyJoin {h}`, `partyLeave {h}`,
and the `h` that `gold`, `heroLevel` and `pickup` now carry.

### 2.2 `19-heroes.js` (new; loads after `18-characters.js`, before `20-hero.js`; no words)

Its load-time code uses only 00-18. Function declarations, so `61-controls.js` may call `PTY_halves` at its load (802).

| Name | What it does | With one hero |
|---|---|---|
| `PTY` | the party's state: `{ mode: null \| 'coop' \| 'versus', view: 'same' \| 'split', frame: [], zoom: [.75, 1.25], actor: null, vs: null, seats: [], saved: null, stats: { branches: 0 } }`; `stats.branches` counts every helper call that took its party branch (two heroes or more) | `mode` null, `branches` 0 |
| `heroInput(h)` | what drives `h`: `h.bot ? h.bot.input : heroKeys(h) \|\| PTY_NONE` | `h.bot ? h.bot.input : game.input` |
| `heroKeys(h)` | the player's own input for `h`, never a bot's: `h === ED.hero ? game.input : h.input \|\| null` | `game.input` |
| `isHero(u)`, `heroOf(u)` | `ED.heroes.includes(u)`; `u` itself, else `u.owner` or `u.src` when that is a hero (an echo, Dan's brood, an effect), else null | `u === ED.hero` |
| `standing()` | the heroes alive and not dead | `[h]` or `[]` |
| `nearestHero(x, y, any)` | the nearest standing hero (`any`: fallen too), ties to the lower seat | `ED.hero` |
| `nearHero(x, y, d)` | a standing hero within `d` | his distance test |
| `ambientHero()` | the hero ambience spawns round this step: `heroes[step % n]`, cycling, no randomness | `ED.hero` |
| `viewHeroes(r)` | the heroes a view draws near: the view's hero in a split, every hero on one screen | `[ED.hero]` |
| `lootHeroes()` | who a drop is rolled for: the standing heroes in co-op, none in versus | `[ED.hero]` (null included, as the lines read it) |
| `heroPrompt(h, text, verb, fn)`, `promptOf(h)` | seat 0 writes `UI.prompt`, `UI.promptVerb`, `UI.promptFn` as today; another seat writes `h.prompt` | as today |
| `asHero(h, fn)` | `fn()` with `PTY.actor = h` (put back after); only versus reads it | `fn()` |
| `seatColor(h)` | `E.PLAYER_COLORS[h.seat]` | |
| `PTY_seeded(label, fn)` | `Math.random = E.rng(hashStr(label))` and `rnd.reseed(hashStr(label) ^ 0x9e3779b9)` while `fn` runs (`Math.random` put back in `finally`), as Part E's `SCN_seeded` and C-2's `hubSeeded` | |
| `PTY_kit(h, { level, ilvl, rarity, R })` | levels raised as `gainXp` raises them (`TUNE.skillPts`, `TUNE.passivePts` a level), the slots Part E's `SCN_hero` fills rolled by `makeItem({ slot, ilvl, rarity: R.int(lo, hi), R })` where empty or under `ilvl`, `botManage(h)`, `refreshPowers`, `computeStats`, full life, ember and potions, `dressHero`; called inside `PTY_seeded` | |
| `PTY_halves(map)`, `PTY_RIGHT`, `PTY_shared()` | the keyboard's halves (3.1); `game.players.some(q => q !== game.input && q.device === 'keyboard')` | `false` |
| `PTY_quiet(id)` | true for a slow motion one hero may not impose (2.7) | `false` |
| `PTY_down()`, `PTY_lastDown(h)` | no hero standing (never in versus); `h` is the last to fall | `h.dead`; `true` |

`game.after` and `game.every` are wrapped at load (as 01-tune.js:140-141 wraps `game.freeze` and `game.shake`): while
`PTY.vs && PTY.actor`, the callback runs inside `asHero(actor, fn)`; otherwise the same function is passed on, untouched.

In `60-ui-core.js`, beside `UI`: `UI.who` (the hero whose panel is open, null for player 1), `UI_hero()`
(`UI.who || ED.hero`), `UI_in()` (`heroKeys(UI_hero()) || game.input`), `UI_openFor(h, id, data)` (sets `UI.who` when no
panel is open, then `UI.open`; puts it back if the open was refused), and `HUD_heroes(r)` (2.9). `closeAll` and closing the
last panel clear `UI.who`.

In `30-monsters-core.js`, in `AI` (150): `AI.target(m)` (2.5).

### 2.3 The conversions, by group (H-1a)

The rule: **replace who the hero is, keep the condition.** `const h = ED.hero; if (!h || e.src !== h) return;` becomes
`const h = heroOf(e.src); if (!h || e.src !== h) return;` (I), never a rewritten condition. Examples of each:

- **T** (54): `const h = ED.hero, arch = m.arch, dx = h.x - m.x` becomes `const h = AI.target(m), ...`; a boss pattern
  `AI.target(b)`; `BOS_besideHero(d)` (36:428-432) gains the hero as a parameter, its callers pass `AI.target(b)`;
  `AI.aware` (162) looks for each standing hero, and the first it sees becomes `m.tgt`; `takeTurn` (154) asks
  `standing().length`; the fear flee (289) runs from `AI.target(m)`.
- **E** (57): `worldStep` loops (2.12's order); `heroSide()` (10:12) pushes every standing hero, then the allies; the
  hazards (45:28, 31:881, 36:157, 36:1285, 36:1294, 33:309, 33:1412) hurt each standing hero in reach; the near misses
  (20:180, 184; 10:219, 343) test each rolling hero; the loot rolls (40:589, 32:46, 46:966, 36:1171) loop over
  `lootHeroes()`; pick-up (40:597) goes to the nearest eligible hero (2.6); the per-hero step listeners (26:129, 27:960,
  28:304, 41:100, 47:253, the dark's lights 47:246, 274, the blood rush's buff 47:421, 432, the pads 47:567, the gale
  46:584, the rime 46:740, the wards 46:252, 295, 320, the flood 47:876) loop; `saveGame` (90:13) saves each seat (3.5);
  `tuneApply` (01:134), `setDiff` (60:748) and the stash check (60:117) do each hero; `RUN` (60:762, 806) runs while any
  hero stands and charges and revives each hero.
- **I** (33): `LOT_on(id, ev, fn)` (41:67) resolves the event's hero, `LOT_who(ev, e)`: `e.h` for `skill`, `dodge`,
  `perfectDodge`, `potion`, `gold`; `e.tgt` for `hurt`; `heroOf(e.src)` for `hit` and `kill`; each hero in turn for
  `step`; with one hero, always `ED.hero` (what it called before). `cxRun` (40:750) the same. `DAN_isMe` (22:340) is
  `isHero(h) && h.character === 'dan'`; Dan's brood dies when its owner is no hero (371). `PRG_on` (28:246) is
  `isHero(h) && ...`. `SKM_hit(ctx, u, ...)` (26:44) takes the caster from `ctx.h`, which `skillCtx` (25:20-30) gains.
  `comboResume` and `comboLeft` take the hero (2.4). `SKS_fear(m, t, src)` (27:137) takes its caster.
- **N** (33): townsfolk face and greet `nearestHero` (55:43, 56:941, 1182, 1227); a sound's ear (56:48 `tsfx`) is the
  nearest hero; ambience spawns round `ambientHero()` (33:1390, 1439; 36:1361; 46:151; 51:473, 1337; 56:1673); "is any
  hero near" (`nearHero`) wakes things (36:50 `BOS_near`, 46:988 nests, 51:402 `WLD_awake`, 33:508 eggs, 46:486 the leap
  tip, 47:112 the well's tick, 47:322 the brazier, 47:685 the pad's stone, 57:470 the plaques); 10:68 thins glints near
  any hero; 10:96 pushes a number off the nearest hero.
- **U** (28): the panels read `UI_hero()` (42-inventory's shops, smith, mystic and stash; 28-progression's tree and skills
  panels and their test handles; 41:944 the tooltip's comparison; 60:715 the pause's portal; 56:958 the shopkeeper faces
  the panel's owner; 90:405 and 96:117 `townLife` poses the panel's owner).
- **V** (9): `drawHUD` (60:286) draws each of `HUD_heroes(r)`; Dan's brood (22:350) and Codex's manuscript (29:681) draw
  for each of `HUD_heroes(r)` that is that character, in that hero's frame (`HUD_in(g, r, h)`); draw-time culling near
  the hero (36:1371 the magma's lights, 46:232, 490, 781, 47:119, 588) loops over `viewHeroes(r)`.
- **R** (107): unchanged. Among them, fallbacks that credit a hit with no other source to player 1 (30:284, 36:1245-1292,
  45:61, 46:28, 204, 823, 1138, 47:660); mechanics' damage scaled by player 1's weapon (45:76 `heroHitAmount`, 47:20
  `MKB_hit`): logged; the tips (94), the DualSense light bar (97:40, 43), the touch bar (61:102, 719), the developer
  (62), the gallery (92), the round (98), the title (90:148-175, 239-240), the talk (90:419, 56:987).

**`game.input`:** H lines become `heroInput(h)` (what drives him: 20:201, 236; 57:129, 960) or `heroKeys(h)` (a player's
own presses: the prompt's interact 90:92 and 23:106, the town's use 90:329, the level's and the Proving Grounds' portal
90:463, 540, the labels 40:629 `labelShown(d, I)`); Q lines rumble `heroKeys(h)` when there is one (the hurt 97:11, a
crit 97:12, a perfect dodge 97:13, the killer's elite 97:14, a level 97:16, a fall 97:17, an execution 23:84) or every
player (a shake 97:10, a boss's fall 97:15, a warden's alarm 32:105); P lines read `UI_in()`, except that `updateUI`
keeps player 1's input for the pointer (click, right click, swipe, `suppressCode`) and takes `UI_in()` for the keys
(pause, cancel, bag, skills, tree, panelPrev, panelNext); the map held (60:632) is the view's hero's; `ctlDevice(I =
game.input)`, `keyLabel(a, short, dev, I = game.input)`, `keyText(s, I)` and `promptText(s, I)` (61:92-153) take the
input whose keys they name. Touch, Settings, the camera's keys and the title stay player 1's.

**Events** gain the hero: `gainGold` (20:110) emits `{ n, h }`; `gainXp` (20:71) emits `heroLevel { lvl, h }`; the two
pick-ups (40:616, 41:1047) emit `pickup { item, h }`. Listeners that ignore `h` are unchanged.

### 2.4 Per-hero state that is global today (H-1a)

| Today | Becomes |
|---|---|
| `S.combo`, `S.comboEnd` (25:106-111) | `comboResume(S, key, make, h)` and `comboLeft(S, h)` keep `h.combos[S.id] = { c, end }`; the three callers (25:156, 161; 26:620, 621; 22:437, 443) pass the `h` their `cast` has; the dodge test (108) reads `h.dodgeT` |
| `EXE.cur` (23:18, 97-107, 110) | `h.exeCur`; the step listener loops over the heroes (the outline flicker, 99, stays once); the draw listener marks each hero's target |
| `UI.prompt` triple | seat 0's as today; `h.prompt` for the others (`heroPrompt`, `promptOf`); `worldStep` clears both (58) |
| Part G's `MOV.dropped` `{ k, t }` | gains `h`; the `hurt` listener lights it only when `e.tgt === MOV.dropped.h` |
| a pad's `dwell` and `hold` (47:571-576) | a `Map` per pad keyed by hero |

The "two heroes of one character" sim (9.1, group 4) catches anything missed; the H-1a author also reads every
module-level `const` object in 20-29, 41 and 96 (`rg -n '^(const|let) [A-Z][A-Z0-9_]* = \{'`): today only `EXE` holds a
hero's state (`PRG_V`, `PRG_K`, `LOT_UI` are the open panel's, `LOT_ready`'s cooldowns and `PRG_set`'s cache are kept on
the hero).

### 2.5 Monsters choose among heroes (30-monsters-core.js; H-1a, the factors H-1b)

- **`AI.target(m)`**: one hero, `heroes[0]` (dead or not, as every line read `ED.hero`). Several: the monster keeps
  `m.tgt` while that hero stands and is no more than 1.3 × as far as the nearest standing hero; otherwise the nearest
  standing hero, ties to the lower seat, chosen again at most every .5 s of game time (`m.tgtT`); with no one standing,
  `heroes[0]`. No randomness.
- **The flow field** (90-scenes.js:70, after G: `MOV_ground(h)`): `PTY_flow(L0)` is G's line with one hero, and
  `L0.flow.update(standing().map(MOV_ground))` with several (nothing while none stands, as today). The field leads each
  cell to its nearest hero while a monster's mark may be the other within 1.3 ×; `AI.steer` goes straight at the mark
  within 64 in the open, so the two agree where it matters.
- **The push-out** (298) loops over the standing heroes. **The kill** (145): every hero gains `m.xp × TUNE.coopXp`
  (`gainXp` skips the fallen); the kill counts for `heroOf(hit.src) || ED.hero` (`h.kills`). Versus: no XP (4.2).
- **Party factors** (H-1b, knobs in 01-tune.js, group 'Together', section 'world', tier 2; `n` = heroes when it spawns):

  | Knob | Default | Where |
  |---|---|---|
  | `coopLife` | .75 | `hpK *= 1 + TUNE.coopLife * (n - 1)` (30:64; bosses through `spawnBoss`, 35:13) |
  | `coopTokens` | .5 | `maxAttackers × (1 + TUNE.coopTokens × (n − 1))` (30:152) |
  | `coopXp` | 1 | each hero's share of a kill's XP |
  | `coopRaise` | 1.5 s | the hold that raises a fallen friend |
  | `coopRaiseLife` | .5 | his life when raised |

  With one hero every factor is exactly 1 (`x * 1 === x`).

### 2.6 The things of a depth, for each hero (H-1b)

| Thing | In a party |
|---|---|
| Loot (40:587-594; the warden's tithe 32:46; a nest 46:966; a boss's fall 36:1171) | one roll per standing hero, with his own magic and gold find; each drop gets `d.owner`; only its owner's auto-pickup (`updateDrops`, 596) and pick-up prompt take it; a ring in his colour under it (86-party's `draw` listener, no edit to `drawDrops`); a drop whose owner left is anyone's; the potion cap counts his own; gold flies to its owner. Versus: potions only, no owner (4.2) |
| The boss's chest (36:803-826) | opens on any hero's hit; its roll uses the opener's magic find (`heroOf(hit.src)`, else the nearest hero), its loot flies toward him and is his |
| Shops, smith, mystic, stash | the hero who used the shopkeeper owns the panel (`UI_openFor(h, ...)` from `serveNPC(n, h)`), with his gold, his stock, his stash (his own save's); talking to townsfolk stays player 1's (the click, `TOWN_HOLD`); a guest's use offers only shops, the waystone and `L0.uses` |
| The town's waystone | player 1's depths (`waystoneDepths(ED.hero)`); any hero may open it; it takes the party |
| The stairs (90:473-476) | open once no boss lives; every standing hero must stand on them; while some are, each of those sees `party.stairs.waiting` ("Waiting for P2"), and `exitT` counts only once all are; `levelCleared` names the first standing hero on it; each standing hero cheers; fallen heroes come along |
| The town portal (466, 478) | any hero's portal key opens one; any standing hero walking in takes the party; the level is kept and they return together |
| The Lantern Quarter's doors (57:47, 127, 959, 978) | any standing hero walking through takes the party (`L0.leaving` guards it) |
| The boss's waking (470) | any standing hero within 130 |
| Executions, kegs (G), ropes and lines (G), mechanics | each hero his own target, prompt and key; wards, gale, leaps, launch pads (`MKB_launchHero`, defined 47:613, called 576), the dark's own light, blood rush (its streak is the level's, `L0.MKB_rush`, drawn once), flood: each acts on each hero |
| Prompts | seat 0's at the HUD bar as today; a guest's over his head on one screen, or in his own HUD frame; `promptText(s, heroKeys(h))` names his own keys; `promptUse(h)` reads his own interact |
| The Proving Grounds | written for every hero, since versus plays there (and the tests reach it with a co-op party through `__ed.party.go`): packs spawn at least 80 from every hero (533), a boss 140 (537); any hero's portal key goes home (540) outside versus. Co-op itself starts in Emberhold; the title's PROVING GROUNDS item ends a party like the rest of the title |

### 2.7 Time and falls (H-1b)

- **Slow motion is the world's only for what is everyone's.** `slowMo(k, dur, id)` (00:202) starts with
  `if (PTY_quiet(id)) return;`: with two heroes or more, `'perfect'`, `'finisher'` and `'execute'` slow nothing (the
  perfect dodge keeps `h.perfectT`, its i-frames, ring, sound and notice; its screen flash, 20:167, is skipped too);
  `'bossdown'` stays; `'death'` is asked only for the last hero standing. Versus also skips `'death'` (4.2). With one hero
  `PTY_quiet` is false.
- **A fall** (`heroDie`, 20:144-156): the drama (149-154: music off, hard stop, flash, slow motion, `h.deathZ`) only when
  `PTY_lastDown(h)` (alone: always, so unchanged); never a push-in in a party (the frame owns the zoom). Any other fall:
  bits, sparks, the cry, the notice `party.fallen` in his seat's colour, BUS `heroFall { h, hit }`. BUS `heroDie` still
  fires for every fall.
- **The body** stays where it fell; monsters pass it over (`AI.target` and `heroSide` skip the dead); the frame shows it
  while it fits (2.8); his plate shows a skull.
- **Raising** (`PTY_raiseStep`, in 86-party's `step` listener): a standing hero within 18 of a fallen one sees "{key:interact}
  Raise {name}" (`party.raise`, verb `party.verb.raise`); holding interact `TUNE.coopRaise` seconds fills a ring under the
  fallen; a hit on the raiser breaks it. `PTY_raise(f, by)`: his potions kept across `reviveHero` (which refills them),
  life `maxHp × coopRaiseLife`, `inv` 2, BUS `heroRaise { h, by }`. The bot raises (2.11).
- **The next depth, the town and the portal** raise everyone (`reviveIfDead`, 90:416, called for each hero in each enter:
  90:312, 435, 516).
- **A wipe** (no hero standing) opens player 1's death panel as today (`PTY_down()` replaces `h.dead` at 90:465 and 524:
  alone it is `h.dead`); `RUN_leave` (60:805) charges each hero a tenth of his gold and revives them all; `RUN`'s killer is
  the last fall's.

### 2.8 The camera on one screen (H-1b)

- **One hero:** Emberdeep's own `game.focus` (90:72, after G: the height `8 + Math.max(0, h.z || 0) * .7`), unchanged.
- **Two to four on one screen:** `game.cam.frame(PTY.frame, { margin: 40, zoom: PTY.zoom })`, called once from 86-party's
  `game.hook('enter')` (after the engine dropped the frame at 3553) and once when a seat joins or leaves; never each step,
  since `frame()` snaps. Both arrays are live:
  - `PTY.zoom = [.75, OPT.zoom]`: `.75` is `ZOOMS[0]` (90:546), the furthest a player may choose; the party's step writes
    `PTY.zoom[1] = OPT.zoom || 1.25`, so `zoomStep` (547) needs no edit.
  - `PTY.frame` is rebuilt in place each step: every standing hero, then each fallen hero whose body still fits in the
    box at zoom `.75` with the margin; with no one standing, every hero.
- **The leash** (graft from Design 1): `PTY_mark()` keeps each standing hero's `x, y` before the heroes step (one line at
  the start of `worldStep`'s hero loop). After the step's last mover (86-party's `step` listener), while the standing
  heroes' box, projected with `game.view.p` and scaled by `PTY.zoom[0] / game.zoom`, is wider than `W − 2 × 40` or taller
  than `H − 2 × 40`, each hero on a violating side whose step widened the box is put back where he stood and his `vx, vy`
  zeroed (at most two passes). A place he stood last step is never inside a wall. Off in a split.

### 2.9 The HUD (H-1b)

- **Sections, pixels unchanged:** `drawHudInner(g, r, h)` (60:301-435) is cut into `HUD_vitals` (309-380, the orbs,
  potions, LV, the skill bar, gold, the points chip, `UI.overBar`), `HUD_place` (381-394), `HUD_buffs` (395-398),
  `HUD_world` (399-426: pick-ups, minimap, exit arrow, boss bar), `HUD_prompt` (429-431) and `HUD_card` (432-433), sharing a
  small context object (`W, H, cx, tv, ty, touch, keys, kb, by, leftW, mx, bxx`), called in today's order for one hero.
  The `--expect-same` filmstrips (9.3) prove it.
- **`HUD_heroes(r)`**: alone `[ED.hero]`; one screen with two heroes and `W / 2 >= 240` game pixels: both, each with a
  frame half the screen wide (player 1 left); one screen otherwise: `[ED.hero]`, the others on plates; split: the view's
  hero. `HUD_in(g, r, h)` returns `h`'s frame: today's `UI.frame` alone; his half; in a split, the viewport's rectangle (the
  phone's safe insets only on the screen's outer edges; `UI.hotO` offset by the viewport, so the mouse's tooltips land).
  `HUD_in(g, r)` with no hero is the screen's (or the view's) frame, as today.
- **On one screen:** `HUD_place`, `HUD_world` and `HUD_card` once (the minimap marks each hero in his colour; the exit
  arrow measures from the nearest standing hero); `HUD_vitals`, `HUD_buffs` and `HUD_prompt` for each of `HUD_heroes(r)`.
  Every other hero gets `PTY_plate` (104 × 26 game px, stacked up the left edge above player 1's life orb,
  `y = H − 48 − 30k`): a stripe and a dot in his colour, his name (`q.name`, 'P2'), his level, life and ember bars,
  potions as dots, six skill icons with their cooldowns (`drawSkillIcon(..., .67)`), a "+" while points wait, his buffs
  beside it, a skull and `party.down` while fallen; a Codex's pages and a Dan's brood as a count on it. The normal font on
  a TV (`UI_tf`). Hidden with `UI.hideHud`.
- **Seat rings:** under each hero in his colour while a party plays (hidden while `UI_bare()`, Part E), and his seat name
  over him when two heroes share a character.

### 2.10 Placement on arrival (H-1b)

Every place that stands player 1 somewhere (`levelScene.enter` 448-449, the portal's return 439, `townScene.enter`
313-318, `provingScene.enter` 516) stands the others too: `PTY_place(at)` puts seat k on the first walkable point of a
ring of 24 round `at` (angles `k × 2π / n`, then 12 tries outward, the same every time), facing as player 1 faces, and
gives each the drop-in player 1 gets (`dropIn(h, ...)` where his is, none in a round's first depth). Alone: nothing.

### 2.11 Bots for tests (the seats H-1a, the raise rule and the Developer button H-1b)

- **`__ed.party`** (99-start.js's handle): `add({ character, bot: true })` builds a seat hero
  (`PTY_seeded('seat:' + seat, () => PTY_kit(newHero(character), { level: lead.level, ilvl: lead.maxDepth, rarity:
  [1, 2], R: RNG('seat:' + character) }))`), seats it, `botOn(h, true)`; `remove(seat)`, `kill(seat)`, `go(depth)`,
  `list()`, `split(on)` (I). A bot seat has no engine input, so `heroKeys` is null: no prompt, rumble or panel of its own.
  A bot seat takes the next seat number; the engine's own notes ("P2 JOINED") count only real players.
- **The autopilot**: its `step` listener (93:199-200) runs `botThink` for every hero with a `bot` (not `manual`); its
  `hit` listener (198) credits `heroOf(e.src)`. Two new rules in `botThink`, a few lines each: with no foe within 70, walk
  to a fallen party member and hold interact; in versus, rivals are among its targets. `BOT_RUN` stays player 1's.
- **The Developer panel** (62-developer.js) gets "Add a bot companion" (developer text, English).

### 2.12 The step, the draw, and one player alone

**`worldStep`** (90:54-73) with the census applied, in this order (alone: today's order exactly):

```
tuneStep(); devBeforeWorld(); clocks; slowMoStep();
clear the prompts (UI.prompt triple, and each guest's h.prompt)
for h of heroes: floorEffects(h)          then the foes' floorEffects
PTY_mark()                                (H-1b; nothing alone)
for h of heroes: asHero(h, () => updateHero(h, dt, o))
updateFoes, updateCorpses, updateFx (each effect under asHero(heroOf(f)) in versus), updateThings, updateDrops
allies (each under asHero(heroOf(a)) in versus); mechanics; torches; ambience
BUS step                                  (86-party's listener: raises, the leash, the frame, drop-ins, lost pads)
for h of heroes: if (!promptOf(h).text && !o.gallery) pickupPrompt(h)
for h of heroes: reveal(L0, h, ...)
PTY_flow(L0)
camera: game.focus(...) as today; SPL_cams() in a split (I)
```

**`worldDraw`** (93-123): each hero drawn (`for (const h of ED.heroes) drawHero(h, r)`, player 1 first); the HUD as 2.9;
in a split (`r.viewport` set), `devDraw`, the talk box and the panels are left to the scene's `hud(r)` (I).

**Guarantees with one hero:** every helper gives `heroes[0]`; every factor is 1; each loop runs once, in today's order;
`lootHeroes()` is `[ED.hero]`, so the loot draws the same numbers; `PTY.actor` and the `game.after` wrapper act only in
versus; `S.combo` moves onto the hero with the same values; `promptUse(ED.hero)` reads `game.input` as today (even with
the autopilot on); the prompt properties stay `UI`'s. Proof: 9.3.

**No party where it must not be** (`PTY_can()`: `!HUB.active && !ED.staged`): the title's item is absent, no
`allowJoin`. 86-party's `game.hook('enter', name => ...)` ends a party on entering `title`, `gallery` or `scene`: it saves
the seats, removes their players (`game.removePlayer`), calls `allowJoin(false)`, `cam.frame(null)`,
`applyControls(false)`, and leaves `ED.heroes` with player 1 alone (versus first puts his real hero back). Part E's borrow
(`SCN.snap`, in `sceneScene.enter`, after every enter hook, engine 3566-3568) therefore always sees one hero, whatever the
hooks' order; its restore does nothing on entering `scene`.

---

## 3. H2: players join, same-screen co-op (H-2)

### 3.1 The keyboard's halves

- **`applyControls`** (61:162): `map.halves = PTY_halves(map)` after the map is built (163-164); then
  `game.input.use(PTY_shared() ? E.Input.halfKeys(map, 'left') : map)` (165), so a change in Settings while the keyboard
  is shared never hands player 1 the whole keyboard. `_full` (private) is never touched: at a leave, the engine gives
  player 1 his join-time map back (4466) and `PTY_leave` calls `applyControls(false)` once.
- **`PTY_halves(map)`**: the left half is player 1's own map (his bindings kept) without any code the right half uses,
  plus a key for each action that would have none; the right half is `PTY_RIGHT`, fixed, naming all 46 actions (`[]` for
  none). Probed (`hijkl/halves2.mjs`): no code in both halves; no two play actions share a key in either; every play
  action has a key but the camera's (left: zoom, turn, mute; right: all camera keys).

  | Action | Player 1 (left) | Player 2 (right) |
  |---|---|---|
  | move, menu moves | WASD | arrows |
  | s0 · s1 | click, F · right click, G | `.` Numpad 1 · `/` Numpad 2 |
  | s2 to s5 | 1, 2, 3, 4 | `,` Numpad 3 · L Numpad 4 · `;` Numpad 5 · `'` Numpad 6 |
  | dodge, potion, interact, portal | Space or left Shift, Q, E, T | right Shift or Numpad 0, K or Numpad 7, Enter or Numpad Enter, J or Numpad 8 |
  | bag, skills, tree, map, labels | B or C, **X**, **Y**, Tab, Z or left Alt | P or Numpad 9, O, I, U or Numpad `.`, M |
  | start, pause, confirm, cancel | Space, Esc, Space or F, Esc or G | Enter, Backspace, Enter or `.`, Backspace or `/` |
  | alt, pagePrev, pageNext, totals | V, none, Tab, Tab | Delete or `,`, `[`, `]`, U |
  | centre, zoomIn, zoomOut | R or 0, E, Q | J or Home, `=` Numpad + PageUp, `-` Numpad − PageDown |
  | camera, mute, HUD | V (view), 0 (reset), H; no zoom, turn or mute keys | none |

  Player 1 gives up the arrows, I, K, P, J, L, M, Enter, Backspace, Delete, right Shift, Home, PageUp, PageDown,
  `[ ] - =` and the numpad while the keyboard is shared, and gets X (skills), Y (passives), F and G (s0, s1, confirm,
  cancel), V (alt), Space (start). Digit 2 stays his s3: player 2's start and pause are named without it.
- **Player 1's keyboard keys are read-only while shared** (Controls says `party.controls.shared`); his controller's stay
  his to change. Player 2 to 4's own bindings use the engine's `q.rebind(a, 'keys' | 'pad', code)`, `q.unbind`,
  `q.resetBindings` (saved by the engine as `playerBindings`), from a "Player {n}" tab on Emberdeep's Controls page
  (`controlsPage`, 61:421; `party.controls.player`); a guest's keyboard rebind refuses a code player 1's half uses.
- **The labels:** `ctlDevice`, `keyLabel`, `keyText`, `promptText` (61:92-153) take an input `I` (default `game.input`),
  so each player's prompts name his own keys on his own device. Probed: player 2's interact reads `Enter`, his s0 `.`.
- **Rumble** goes to `heroKeys(h)` (Q lines, 2.3). The DualSense gyro's fine aim (`DS_aim`, 20:207-208) stays seat 0's.

### 3.2 PLAY TOGETHER and the lobby

- **The title item:** `titleItems` (90:143-152) gains `PTY_titleItem()` after PROVING GROUNDS (149): `[CAPS(TX(
  'party.menu.together')), () => UI.open('together')]`, or null while `!PTY_can()`.
- **`UI.def('together')`** (86-party.js), modal, so the title's idle count (Part E) stops while it is open:
  - On open: `game.allowJoin({ max: 4, keys: !TOUCH.el, onJoin: PTY_onJoin })`; a line shows `game.joinPrompt()`; on a
    touch screen with no pad, `party.touch` ("Each other player needs a controller").
  - Four seats. Player 1's shows `CHAR.selected` (the title's CHARACTER item changes it) and his save's level or NEW.
    Each joined seat reads its own input: `q.repeat('menuLeft' | 'menuRight')` cycles the characters (the rig, the name,
    that seat's save level or NEW), `q.pressed('confirm')` readies, `q.pressed('cancel')` leaves (`game.removePlayer(q)`).
  - Rows for player 1: MODE (co-op, and versus from H-3), VIEW (one screen, and split from I), START (two seats or more,
    every joined seat ready), BACK (`allowJoin(false)`, the seats removed).
- **START (co-op):** player 1's hero is `loadHeroOrNew()` (a new game's intro when he has no save, as NEW GAME); each seat
  loads its seat save or makes a new hero, then the catch-up (3.4); `ED.heroes = [p1, ...seats]` (seat `h.seat`, input
  `h.input = q`, `h.saveKey`); `PTY.mode = 'coop'`; `allowJoin({ max: 4, keys: false, onJoin })` for drop-ins;
  `goTown({ arrive: 'waystone' })`.
- **Dropping in during co-op:** Options on a free pad joins (the keyboard cannot: Digit2 is player 1's s3 in play); the
  new seat gets the modal pick panel `together-pick` (its own input, the three characters), then its hero (seat save,
  catch-up) drops in beside the first standing hero (`dropIn(h, 120)`). The party stays a party when the guests have
  gone: drop-ins stay open until the title.

### 3.3 Inputs and seats

`h.input` is the joined player's engine input; `h.seat` its index in `ED.heroes`, re-read after every leave (the engine
renumbers colours, 4465); `h.saveKey` is fixed at the join, so a renumbering never moves a save.

### 3.4 Seat saves and catch-up

- **Seat saves:** `characterSaveKey(id, seat = 0)` (18:62) appends `':p' + (seat + 1)` for seats 2 to 4. Player 1's saves
  are never touched. `saveGame` (90:13) saves each non-bot hero under `h.saveKey || characterSaveKey(h.character)`
  (alone: exactly today's key); nothing in versus or a round. `loadSave(identity, seat)` keeps its uid scan, so items stay
  unique across heroes.
- **Catch-up:** a seat more than 2 levels below player 1 is raised to his level − 2 by `PTY_kit` inside
  `PTY_seeded('seat:' + seat + ':' + character + ':' + level)`: the levels' points, every slot empty or under item level
  `max(1, lead.maxDepth − 2)` filled with a rolled item (rarity 1 or 2, from `RNG('seat:' + character + ':' + level)`),
  and `botManage` spending the raised points (`rnd` reseeded around it: swapping `Math.random` alone does not seed
  `rnd.pick`, 93:80-83). A seat's `maxDepth` rises with the party's descent. Raising a level without gear would leave him
  helpless at depth; the mystic respecs.
- **Progression in co-op:** XP shared at full value, loot personal, gold each hero's own, no best times recorded in a
  party (`levelCleared`, 90:490), travel by player 1's waystones.

### 3.5 Panels: one owner at a time

- With no panel open, `updateUI` reads each seat's pause, bag, skills and tree keys (`heroKeys`) and opens that panel
  with `UI_openFor(h, id)`; the pause opened by a guest is his.
- Panels stay modal: the world waits for everyone (a couch's rule; Part J must make them non-modal online).
- Player 1's mouse works on any player's panel: the pointer is read from `game.input`, the keys from `UI_in()`.
- **A guest's pause** (`pauseItems`, 60:712-717): RESUME, INVENTORY, SKILLS, PASSIVES, PORTAL (in a depth), and LEAVE THE
  PARTY (`party.pause.leave`); Settings and QUIT are player 1's. LEAVE: his hero saved and removed from `ED.heroes`,
  `game.removePlayer(q)`, a portal-out effect, `party.left`, BUS `partyLeave`, `applyControls(false)` if he held the
  keyboard's right half; the frame and the split re-applied.
- **A lost pad:** the engine notes it (4508); `PTY_step` opens that player's pause (`UI_openFor(h, 'pause')`); his hero
  stands idle until the pad is back.
- Player 1's QUIT goes to the title, which ends the party (2.12).

### 3.6 Touch

The touch bar and stick are player 1's alone (engine 10j), and drive `heroes[0]`. PLAY TOGETHER is listed on every
device; on a touch screen the lobby says `party.touch`, the keyboard cannot join, and a pad can.

### 3.7 The head at H-2 (`src/emberdeep.template.html`)

- `hub:multiplayer` (after F: "parallel 1-4, ghost 2-4, moments 1-4") gains `same-screen co-op 2-4`.
- `hub:players` stays `1-4` (Part D's: the most any mode but parallel and moments seats, MIN 1).
  `hub:session-players` stays `1-4`. `hub:tags` stays at its five (the checker allows 2 to 5, catalogue-check.mjs:761).
- `hub:controls` (15) becomes, at 155 of 160 characters, every control opening with keys (probed with the checker's
  `opensWithKeys`): `WASD / left stick to move; mouse / right stick to aim; click / Square to attack; 1–4 for skills;
  Space / Cross to dodge; arrows and Numpad 1–6 for player 2`. The potion and right click leave this line; the head's
  comment (28-39) and `docs/CONTROLS.md` give the whole table of both halves.
- `npm run test:catalogue` (offline checker) passes.

---

## 4. H3: versus (H-3, `87-versus.js`, prefix `VS_`)

### 4.1 The scene

`99-start.js:8`: `proving: VS_scene(provingScene)`, which hands everything to the plain scene while `!PTY.vs` (the
pattern of C-2's `hubLevel`; Part E's proving clip goes through it untouched).

### 4.2 The rules

- **Trial heroes, the same every time.** Player 1's real heroes are set aside (`PTY.saved = ED.heroes.slice()`, put back
  when versus ends). Each seat plays `VS_hero(character)`: `newHero(character)` and `PTY_kit` to `TUNE.vsLevel` (20),
  item level `TUNE.vsIlvl` (10), rarity 2, `R = RNG('versus:' + character)`, inside `PTY_seeded('versus:' + character)`,
  so `botManage`'s `rnd.pick` of skills, ranks and runes is the same each time; `h.maxDepth = TUNE.vsDepth` (10), which
  `provingScene.enter` reads (90:503). Nothing saved.
- **The start:** heroes on the four diagonals of the rune circle (`L0.runes[0]`, radius 54), each with its drop-in;
  `showCard` with `versus.title`; the waves as the scene's own (525-538): packs at least 80 from every hero (533), a boss
  140 (537); monsters chase the nearest hero, so luring a wave onto a rival is play.
- **Heroes hit heroes.** `eachEnemy('hero', ...)` (10:28-31) adds `VS_rivals(x, y, rad, fn)`: every standing hero but
  `PTY.actor`, when `PTY.vs && PTY.actor`. The actor is set around each hero's `updateHero`, each effect's update
  (`heroOf(f.src || f.owner)`), each ally's update, and carried into `game.after` and `game.every` callbacks (2.2). A
  hero's hit on a rival (in `dealDamage`, after 10:119) is `min(amt × TUNE.vsPvp (.3), tgt.maxHp × TUNE.vsCap (.25))`,
  its knockback at most `TUNE.vsKb` (140), never a knockdown.
- **Hazards hurt once.** An area hit of the hero side that also hurts heroes itself (`blast`, 45:27-28; `MON_burst`,
  31:880-881) skips heroes in its hero-side pass (`isHero(u) ? null : ...`), so a rival is hurt by the hazard's own line
  only. Those lines pass `by: heroOf(o.src)` for the credit.
- **No XP and no gear in versus:** monsters drop potions only, owner-less (a race); bosses drop no chest.
- **Knockouts.** A `hit` listener records `tgt.vsBy = { h, t: wallClock() }` for any hit on a hero from a rival
  (`heroOf(e.src) || e.hit.by`). A fall credits a KO to `vsBy.h` when it is within `TUNE.vsCredit` (5 s), whatever dealt
  the last blow (a monster, lava, a keg); otherwise a fall without credit.
- **Lives and respawn:** `TUNE.vsStocks` (3). A fall with lives left rises after `TUNE.vsRespawn` (3 s, the wall clock, as
  98-hub's rise) at his diagonal when no rival is within `TUNE.vsSafe` (120), else at the first floor spot at least 120
  from every rival from `RNG('vs:respawn:' + n)`; full life, `inv` 2. A hero with no lives left lies where he fell, a
  spectator. No death drama in versus; no death panel (`PTY_down()` is false in versus).
- **The end:** one hero with lives left, or `TUNE.vsTime` (180 s, game time) out: rank by KOs, then fewest falls, then the
  larger share of life left. The world waits under the result panel (`UI.def('versus')`: the table of KO, falls and
  standing; REMATCH, which builds the same trial heroes and goes to `proving` again; BACK TO THE TITLE).
- **On screen:** the clock and the scores, drawn once at the top centre (`versus.clock`, `versus.ko` with `{count}`);
  each plate or HUD frame shows its hero's lives and KOs; the Proving Grounds' own wave line stays.
- The portal key does nothing in versus (`VS_scene` consumes it).
- **Knobs** (01-tune.js, group 'Together'): `vsLevel` 20, `vsIlvl` 10, `vsDepth` 10, `vsPvp` .3, `vsCap` .25, `vsKb` 140,
  `vsStocks` 3, `vsTime` 180, `vsRespawn` 3, `vsCredit` 5, `vsSafe` 120.

### 4.3 The lobby and the head (H-3)

The lobby's MODE row offers versus (two seats or more). `hub:multiplayer` gains `same-screen versus 2-4`.

---

## 5. I: split screen (I, `88-split.js`, prefix `SPL_`)

- **When:** the lobby's VIEW row (`PTY.view`, not saved), with two heroes or more, in co-op and versus.
- **Applying it:** from 86-party's enter hook (the engine ended the split at the scene's start, 4525, and the game's hooks
  run after), and again whenever a seat joins or leaves or the layout's choice changes: `game.splitScreen(n, { layout:
  SPL_layout(n) })`. A split keeps its viewports and their cameras when called again (4473).
- **`SPL_layout(n)`:** two views: columns when `W >= H`, rows otherwise; three or four: a grid, except columns when
  `W / H >= 2.4` and rows when `H / W >= 2.4`. Checked each step; a change re-applies it.
- **Cameras:** each step `game.viewports[i].focus(...)` with 90:72's formula for `heroes[i]` (its aim lead and height);
  a fallen hero's view stays on him. No frame and no leash while split. The zoom is shared: `OPT.zoom` for two views, one
  `ZOOMS` step out for three or four (from screenshots), the player's again after.
- **Each view's HUD**, drawn in the view's own pass (`worldDraw` with `r.viewport` set): `HUD_in(g, r, h)` composes the
  viewport's rectangle (2.9); `HUD_vitals`, `HUD_buffs`, `HUD_prompt`, `HUD_place`, the exit arrow and the boss bar for
  that view's hero; the minimap only in a view at least 260 × 180 game px; a plate instead of the vitals in a view under
  240 × 150. Dan's and Codex's overlays and the blood rush follow `HUD_in` into the view.
- **Once over the whole screen:** `levelScene.hud = townScene.hud = provingScene.hud = SPL_hud` (set in 99-start.js,
  after 90 has loaded; the engine calls it only while split). It draws the level card, the notices, the talk box, the
  panels (`drawPanels`, its dim over everything), the developer overlay, the versus clock, and with three views in a
  grid the spare quarter: the depth's minimap at that size and the plates (co-op), or the versus table.
- **Draw-time state:** `drawPortal`'s `pt.t += 1/60` (90:41) moves to the step, as real seconds stepped
  (`dt / Math.max(.05, game.timeScale)`, as the engine's flash counts, 3593); the dark's `MKB.frame++` (47:273) counts once
  per frame (`!r.viewport || r.viewport.i === 0`). The I author reads every `draw` listener and mechanic `draw` for
  state it changes (`+=`, `++`, `.push`, `=`) and moves it the same way; particles spawned in a draw (`Math.random() <`
  in a draw: 33:1390 and others) spawn once per view, which is cosmetic and accepted.
- **Lighting:** GPU lighting is off while split (2384); canvas lights are cleared and added again in each view (4536).
  Screenshot pairs, split against unsplit with `OPT.gpu = false`: depth 5 (magma: lava and the forge's embers), depth 11
  (the dark: each hero's own light), `?mechs=dark` at depth 2.
- **Split-screen versus:** the VIEW row in versus; each view's HUD adds its hero's lives and KOs.
- **The head:** `split-screen co-op 2-N, split-screen versus 2-N`, N from 9.4; `hub:players` stays `1-4`.

---

## 6. Parts C to G: what H takes from each, and what it adds to their files

- **C-2 (`98-hub.js`):** `HUB.active` gates `PTY_can()`. Nothing changes there: its ten `ED.hero` lines are group R;
  `hubSeeded`'s pattern is the one `PTY_seeded` copies; `hubHero` the one `PTY_kit` follows. In a session
  `game.players` stays `[game.input]`, which E.Hub's input lock iterates.
- **D (ghost):** takes `h.rigState` (set in `updateHero` for every hero; harmless). Ghost rigs are never in `ED.heroes`.
  Its `hub:players 1-4` is the value H keeps.
- **E (scenes, the attract mode, `?noui`):** takes `ED.staged` (in `PTY_can()`), `UI_bare()` (seat rings), the title's
  idle stopping under a panel (the lobby is one), the restore hook (which sees one hero, 2.12). The party's enter hook ends
  a party on `scene` before `sceneScene.enter` borrows. `VS_scene` passes the proving clip straight to the scene. Nothing
  in `91-attract.js` or `91-reel.js` changes; the developer's "Watch the attract mode" during co-op ends the party and
  plays the clip with player 1 alone.
- **F (moments):** sessions, so no party; its lines in `98-hub.js` and `91-reel.js` are R.
- **G (moves):** takes `MOV_ground(h)` (the flow's targets), its hero hooks that already take `h` (`MOV_lively`,
  `MOV_catch`, `MOV_wet`, the knockdown's hop), `h.MOV_safe`. **Adds to `24-moves.js`** (H-1a): its `'step'` listener's
  per-hero parts (G 3.3: 1, the safe point; 3, swim entry; 4, the prompt) loop over `ED.heroes`; its prompts go through
  `heroPrompt(h, ...)` and test `promptOf(h).text`; its interact reads `heroKeys(h)`; `MOV.dropped` gains `h`. Placement,
  the kegs' flight, the ropes' sway stay once; the tips stay player 1's; `MOV.stage` stays player 1's. G's line at
  90-scenes.js:70 is `PTY_flow`'s one-hero branch, word for word. `ed-moves-test` passes unchanged.

## 7. What J and K get

- **J (shared world, `engine/modules/hub-world.js`):** a remote player is a seat with `h.input` set to a network input of
  `makeBotInput`'s shape; `heroInput`, `AI.target`, `heroSide`, personal loot, the stairs, raising and `PTY.actor` work as
  for a local seat. J owes: non-modal panels (hub-design 7.2), and a server or a host whose `heroes[0]` is not a local
  player (the R lines are the list of what assumes one; the census test names them). J lifts `PTY_can()`'s session test
  for its own world.
- **K (the card):** nothing from H; its players lined up "as their heroes in their seats' colours" can use `seatColor` and
  `charRig`.

---

## 8. Words

Every new word a player reads is a line, in H's own files only (DESIGN.md, Words: area per part).

- **`86-party.lines.json`** (area `party`): `party.menu.together` (Play together), `party.lobby.*` (mode, view, start,
  back, ready, new, the seat's level), `party.mode.coop`, `party.mode.versus`, `party.view.same`, `party.view.split`,
  `party.touch`, `party.controls.shared`, `party.controls.player` ("Player {n}"), `party.pick.title`, `party.fallen`,
  `party.raise` ("{key:interact} Raise {name}"), `party.verb.raise` (max 10), `party.raised`, `party.down` (a plate, small
  max), `party.stairs.waiting` ("Waiting for {names}", `E.lang.list`), `party.pause.leave`, `party.left`. The join line is
  the engine's (`game.joinPrompt()`); the seat names are the engine's (`q.name`).
- **`87-versus.lines.json`** (area `versus`): `versus.title`, `versus.clock`, `versus.ko` (`{count}`, one and other),
  `versus.lives` (`{count}`), `versus.out`, `versus.back_in` (`{count}`), `versus.result.*` (title, winner "{name} wins",
  a draw, the columns, REMATCH, BACK TO THE TITLE).
- `88-split.js` has no words.
- Every line has a note, a `max` where room is short; `node tools/ed-words.mjs --strict --files <H's files>` and `--ids`
  pass; `?lang=en-XA` shows H's words in brackets.

---

## 9. Tests

### 9.1 `tools/ed-party-sim.mjs` (new; Node through `tools/page.mjs`, no browser; a few minutes, measured at H-1a)

Opens `examples/emberdeep.html` in the stand-in page (the probe: boots, a depth, the autopilot, no errors), steps by hand
(`game.advance`), seeds `Math.random`.

1. **The census** (text only, first, seconds): for each `src/emberdeep/*.js`, the count of literal `ED.hero` and
   `game.input` equals the test's `CENSUS` table, each row naming its group(s) and why. A new use fails with "file it
   (DESIGN.md, Several heroes): a helper, or a row here".
2. **Alone:** depths 1 to 3 with the autopilot: `ED.heroes.length` is 1, every foe's `AI.target(m)` is `ED.hero`,
   `PTY.actor` null, `UI.prompt` a data property of `UI`, no frame, no split, `game.players.length` 1.
3. **Bot parties of 2, 3 and 4** (Wanderer, Codex, Dan, Wanderer), depths 1 to 3 (H-1a: targets and acting only; H-1b:
   all of it). At every step: every foe's target is in `ED.heroes`; no NaN in any hero or foe; every standing hero inside
   the leash box at zoom .75; every drop's owner in `ED.heroes` or null; the kills credited to heroes add up to
   `ED.stats.kills`. Each depth is left through its waystone by everyone. A forced fall (`__ed.party.kill(1)`) is raised
   by a bot within 20 s. A wipe opens the death panel once. A hazard (`blast` beside a guest) hurts the guest. Then a
   two-bot party for 20 s at depth 2 with each mechanic mixed in (`?mechs=<id>`, through `page.mjs`'s `search`): every
   hero is drifted, launched, lit or slowed as the mechanic does to player 1.
4. **Two of one character:** two Wanderers alternate Blade Dance and both chains carry on; two Codexes keep their own
   pages; two Dans their own brood; two heroes each see their own execution target.
5. **Versus (H-3):** 2 and 4 trial bots for 120 s: the same kit for the same character twice (gear, skills, ranks,
   runes); KOs credited; lives counted down; standings well formed; every pack spawned at least 80 from every hero; a keg
   blast hurts a rival once.
6. **The halves (H-2):** `PTY_halves` on the page's own map (the probe's checks): all 46 actions named in both halves, no
   code in both, every play action keyed, player 2's interact labelled `Enter`; with player 1's s2 rebound to K (a test
   binding), his left half drops K and keeps the rest.

### 9.2 `tools/ed-party-test.mjs` (new; Chromium; pads through `window.testPads` as `tools/players-test.mjs:24` does; real keys through Playwright; pictures in `check-output/party/`)

Fails on any page error and on any `my-3D2dge:` or `EMBERDEEP` warning in the console.

1. **Alone (H-1b):** Digit2 on the title and in a depth joins nobody; PLAY TOGETHER is listed, but not under
   `?hubtest=round`; a staged clip shows no party; `PTY.stats.branches` (`__ed.party.stats`) stays 0 for 600 autopilot
   steps at depths 1, 5, 11 and 14, and `game.cam` has no frame.
2. **Two virtual pads (H-2):** pad 0's Options seats P2, its stick picks Codex, Cross readies; pad 1 seats P3 as Dan;
   player 1's Enter starts. At depth 1: pad 0's stick moves only P2, its Square starts only his s0; player 1's D moves only
   him. Shared screen and plates at 1600 × 900 and 960 × 540.
3. **Two keyboard halves (H-2):** player 1 on the keyboard (a pad used last refuses the keyboard's join, engine 4514); Digit2 in the lobby seats P2 on the right half; ArrowLeft moves only P2, A only player
   1; Period and Numpad1 are P2's s0, F and the left mouse button player 1's; Digit1 is still player 1's s2 and X opens his
   skills; P2's prompt reads `[Enter]`; Backspace opens P2's pause, whose bag shows P2's items; LEAVE gives back one player,
   the arrows move player 1 again and his Controls page is editable again.
4. **Co-op rules (H-1b, H-2):** a fall, a raise by holding E for 1.5 s, the stairs waiting for P2 ("Waiting for P2"), a
   pad dropping in mid-play (the pick panel, the drop-in), a lost pad opening that player's pause, the seat saves written
   under `:p2` and player 1's untouched.
5. **Versus (H-3), pads and halves:** A's first skill hurts B by at most a quarter of his life; a KO credited; the result
   panel; REMATCH; every skill that hurts a dummy monster also hurts a rival.
6. **Split (I):** 2, 3 and 4 views at 1600 × 900, 1000 × 1000, 700 × 1100 and 2560 × 900: `game.viewports.length` is n
   and the layout as `SPL_layout`; each hero in his view's middle 60 %; each view's HUD drawn (the life orb's red, or the
   plate's stripe, at its expected pixel) and nothing of it outside its view; the bag drawn once; the split back after a
   descent; `game.r.gpu` false; three views' spare quarter holding the map; the screenshot pairs of section 5; split
   versus once.
7. **Touch** (`hasTouch`, 390 × 844): the lobby shows `party.touch`, the keyboard cannot join, a pad can.
8. **Sessions:** under `?hubtest=round`, Options on a pad seats nobody and `game.players` stays one.

### 9.3 Each version's pull request: one player alone, unchanged

```
git fetch origin main
git cat-file -p origin/main:examples/emberdeep.html > check-output/party/before.html   # (cat-file: examples/ is -diff)
node tools/ed-balance.mjs --character codex --vs wanderer --to 5 --seed 1 --page check-output/party/before.html
node tools/ed-balance.mjs --character codex --vs wanderer --to 5 --seed 1                   # the same table, digit for digit
#   and --character dan, and --seed 2
node tools/filmstrip.mjs "examples/emberdeep.html#depth-3" --steps "wait:1500 | eval:__ed.bot(true) | rec:24:6 | wait:12000" \
  --compare "check-output/party/before.html#depth-3" --expect-same
#   and the title, #depth-5, #depth-11, #proving, #town and ?hubtest=round
npm run test:changed
node tools/hub-test.mjs          # the full harness once (H-1a and H-1b touch what every round runs)
```

Filmstrips of a raise, a versus KO and a split descent, read before each lands.

### 9.4 The cost on a phone (I; `node tools/ed-party-test.mjs --perf`; not a suite)

- **Set-up:** `phone-test`'s phone (844 × 390 and 390 × 844, scale 3, touch) with CDP `Emulation.setCPUThrottlingRate`
  at 4 and at 6; four bot heroes; automatic quality on.
- **Runs:** 20 s at depth 5 and 20 s at the Proving Grounds' wave 8, for 1, 2, 3 and 4 views, and the shared screen at
  zoom .75.
- **Measured:** median fps, the 95th percentile of `game.stats.updateMs + renderMs`, frames drawn.
- **N** is the most views with a median of at least 50 fps at × 4, at least 40 at × 6, and a 95th percentile at or under
  33 ms at × 4, whose screenshots still read. The numbers go in the plan's notes, TUNING.md ("Together") and the decision.

### 9.5 SUITES (`tools/test-run.mjs`) and the suites to rerun

- `['ed-party-sim', 'node tools/ed-party-sim.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'tools/ed-party-sim.mjs', 'tools/page.mjs']]`, marked `// (no browser: ...)`.
- `['ed-party', 'node tools/ed-party-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'tools/ed-party-test.mjs']]`.
- `ed-controls-test` gains the Player tab and the read-only shared keys; `catalogue-test` passes with each head.
- `test:changed` then picks, among others: ed-words, ed-controls, ed-character, ed-tune (the new knobs), ed-scenes,
  ed-clips, determinism, replay, quarter, catalogue, hub (quick), ed-hub, and E's and G's suites (ed-reel, ed-attract,
  ed-moves) as they exist. Fast ones while working: `node tools/ed-syntax.mjs --all`, `node tools/ed-words.mjs --ids`,
  `npm run doctrine:check` (the API boundary: no `_` members, so never `input._full`), `node tools/ed-party-sim.mjs`.

---

## 10. The order of work (each a minor version, numbered after `git fetch origin main` and a rebase, after G-4)

| Version | What lands | Head | Proof |
|---|---|---|---|
| **H-1a** "several heroes in one world, under the hood" | `ED.heroes` and the accessor; `19-heroes.js`; `AI.target`; every census conversion (2.3) and the per-hero state (2.4); the events' `h`; `UI_hero`, `UI_in`, `UI_openFor`; `worldStep`/`worldDraw` loops; G's listener (section 6); bot seats in `__ed.party` (for the sim); DESIGN.md "Several heroes"; `ed-party-sim` 1-4 (H-1a's part) | none | 9.3 byte-identical; sim |
| **H-1b** "a party of heroes" | the party's rules: factors and knobs, personal loot and the chest, the stairs, portal and doors, falls, raising, the drama and slow-motion rules, the camera frame and leash, the HUD sections, half frames, plates, rings, prompts over heads, placement, the bot's raise rule, the Developer button; the plan's H1 text corrected (allies); `ed-party-sim` 3 in full; `ed-party` 1, 4 (bots) | none | 9.3; two bots clear depths 1-5 within 15 % of one bot's time, else tune `coopLife` |
| **H-2** "play together on one screen" | halves and `applyControls`; the lobby, joining, the pick, seat saves and catch-up, panels' owner, a guest's pause, leave, lost pad, the Controls Player tab, labels and rumble per player, touch | `same-screen co-op 2-4`, `hub:controls` | sim 6; `ed-party` 2-4, 7, 8; `ed-controls`; `catalogue` |
| **H-3** "versus in the Proving Grounds" | `87-versus.js`, `VS_scene`, the actor and the wrapped timers, PvP, KOs, lives, the result panel, trial heroes, the lobby's MODE row, knobs | `same-screen versus 2-4` | sim 5; `ed-party` 5; a bot run of 50 rounds per pair of characters, win rates in the PR |
| **I** "split screen" | `88-split.js`, layouts, per-view cameras and HUD, `SPL_hud`, the spare quarter, draw-time state moved, split versus, the measurement | `split-screen co-op 2-N, split-screen versus 2-N` | `ed-party` 6; 9.4; the lighting pairs |

Each follows CLAUDE.md: `node tools/version.mjs X.Y.0`; the changelog's lines under **Emberdeep** (the suites under
**Tools**, DESIGN and the plan under **Docs**); the build; `npm run test:changed`; push; a squash merge titled
`vX.Y.Z: what it does`; the full `npm test` in the background; the plan's Progress rows H and I and its notes (the
measured N, the catalogue's notes). H-1a touches 40 files that other agents also edit: land it fast, and on a rebase
take main's side and re-run the conversions on the files that moved (the census test says which).

## 11. Files

- **New:** `src/emberdeep/19-heroes.js`; `86-party.js` and `86-party.lines.json`; `87-versus.js` and
  `87-versus.lines.json`; `88-split.js`; `tools/ed-party-sim.mjs`; `tools/ed-party-test.mjs`.
- **Core (one exception):** 00-core (ED, the BUS comment, `slowMo`'s first line), 01-tune (the Together knobs,
  `tuneApply`'s line), 10-combat (`heroSide`, `eachEnemy`, `dealDamage`'s PvP line, `updateFx`'s actor, the census
  lines), 18-characters (`characterSaveKey`'s seat), 20-hero (input, events, `DS_aim`, `heroDie`'s rule, the near misses),
  25-skills-core (`skillCtx`'s `h`, the combo, the census lines), 30-monsters-core (`AI.target`, the factors, the census
  lines), 35-bosses-core (four T lines), 40-loot-core (personal loot, pick-up, the powers' events), 45-mechanics-core
  (`blast`), 55-town-core (one N line), 60-ui-core (`UI.who` and its helpers, `updateUI`'s keys, the HUD sections and
  frames, the pause's items, the census lines), 90-scenes (`worldStep`, `worldDraw`, the scenes' per-hero lines,
  `drawPortal`'s clock, `titleItems`), 99-start (`VS_scene`, `hud` assignments, `__ed.party`).
- **Content (census conversions and per-hero state):** 22, 23, 24 (G's), 26, 27, 28, 29, 31, 32, 33, 36, 40, 41, 42, 46,
  47, 51, 55, 56, 57, 61, 62 (the Developer button), 93, 96, 97.
- **Pages and tools:** `src/emberdeep.template.html`; `tools/test-run.mjs`; `tools/ed-controls-test.mjs`.
- **Docs:** `src/emberdeep/DESIGN.md` ("Several heroes": the list, the groups and helpers, the census rule, the events,
  the party's files and prefixes, a new hazard's rule "hurt each standing hero"), `src/emberdeep/TUNING.md` (Together,
  Versus, the measured N), `docs/CONTROLS.md` (both halves), `docs/HANDOFF-52IN1.md` (Progress, notes, H1's allies
  sentence), `docs/DECISIONS.md`, `CHANGELOG.md`. `AGENTS.md` and `README.md` only if a row names a test.
- **Engine:** no change.

## 12. Decisions to log (`docs/DECISIONS.md`; numbers settled at each rebase, D160 was next at v0.147.0 and D to G take some)

1. **One list:** `ED.heroes`, `ED.hero` as `heroes[0]` through an accessor, the census groups and the test that holds them.
2. **H's exception for the core files:** each file and line, and why (each inert with one hero).
3. **Monsters' choice:** the nearest standing hero, kept within 1.3 ×, chosen again at most every .5 s, no randomness; the
   flow field to every hero; the party factors (life .75, attack turns .5, XP 1).
4. **Loot and XP:** personal loot (a roll per standing hero, owner-only pick-up), the chest to its opener, full shared
   XP, no best times in a party; versus: no XP, potions only.
5. **Time:** slow motion is the world's only for a boss's fall and the last hero's fall; a perfect dodge, a finisher and an
   execution slow nothing in a party (Design 2's "a perfect dodge slows everyone" rejected: in versus it slowed the rival).
6. **Falls:** raising by a friend's hold, the death drama for the last hero only, a wipe's panel, the next depth raises.
7. **The way down:** the stairs wait for every standing hero; the portal and the doors take the party.
8. **The camera:** `cam.frame` with live arrays from player 1's zoom down to .75, then the leash that puts back the step
   that widened the box (Design 2's projection onto the edge rejected: it could stand a hero in a wall).
9. **Saves:** seat saves (`:p2`...) with catch-up to the lead's level − 2 with a rolled kit and `botManage` seeded
   (Design 1's unsaved guests rejected: a friend's progress would be lost); versus plays trial heroes.
10. **Input:** keyboard halves naming every action, player 1's left half his own keys less the right's (X skills, Y
    passives); his keyboard keys read-only while shared; the keyboard joins only in the lobby; pads drop in during co-op.
11. **Panels** stay modal, with one owner; player 1's mouse works on any panel.
12. **Touch** is player 1's alone.
13. **Versus rules:** trial heroes seeded, PvP .3 capped at a quarter of life and 140 knockback, no knockdown, three lives,
    three minutes, the 5 s credit window, respawn 120 from rivals, ranking; the actor context and the wrapped timers.
14. **Split screen:** views follow their heroes, the shared zoom, the layout thresholds (2.4), the spare quarter, the HUD
    per view, panels once; draw-time state moved to the step; N from the measurement.
15. **No party in a session or a staged scene;** the party ends on the title, the gallery and a scene.
16. **The head:** `hub:controls` rewritten (155 characters, the potion and right click left out); `hub:tags` unchanged;
    `hub:players` stays 1-4.
17. **Mechanics' damage** stays scaled by player 1's weapon (`heroHitAmount`, `MKB_hit`) and their fallback credit is
    player 1's.

## 13. Risks

1. **A line filed in the wrong group** quietly changes play alone. The byte-identical balance runs and `--expect-same`
   filmstrips catch it in alone play; the census test makes every new use a decision; DESIGN.md says how to file one.
2. **Hidden per-hero state** in globals or on shared things (a pad's dwell). The two-of-one-character sim, the bot party
   at `?mechs=<id>` for every mechanic (sim group 3 runs each mechanic once), and the audit of 2.4.
3. **Speed:** a getter on `ED.hero` in hot loops, `AI.target` per monster, the flow field rebuilding whenever any hero
   changes cell (about 10,000 cells), the zoom-out showing more, split drawing n times. Measured (9.4 and `updateMs` at
   depth 7 with four bots); if the flow costs too much, rebuild it every other step while a party plays. Automatic
   quality (95-perf.js) adapts.
4. **The flow and the mark disagree** within 1.3 × (the field leads to the nearest hero, the mark may be the other):
   accepted; close up `AI.steer` goes straight at the mark.
5. **Keyboard ghosting** with two on one keyboard: the hardware's limit, unseen by synthetic keys; the lobby suggests pads.
6. **The leash** in narrow corridors: tune the margin and the limit from play, or offer split screen.
7. **Modal panels pause everyone:** accepted on a couch; Part J lifts it online.
8. **`removePlayer` renumbering colours:** saves keep their key; plates and rings read `h.seat` again after each leave.
   Bot seats and the engine's notes may number differently (tests only).
9. **Versus balance** between characters: bot win rates in H-3; the knobs.
10. **Small views on a phone:** the head's N goes by screenshots as well as frame times.
11. **Parts D to G landing late or moving a seam** (`MOV_ground`, `MOV.dropped`, the enter hooks, `UI_bare`, `ED.staged`,
    G's prompts): H-1a starts by checking each against main, and writes any change in the plan's notes.
12. **Parallel agents adding `ED.hero`:** the census test fails their branch until they file the line; the table is one row
    a file, so a merge conflict there is a one-line settle.

## 14. Errors in the two designs, fixed here (do not copy the originals)

**Both:**
- "No chests": false. `BOS_chestDrop` (36-bosses.js:803-820) adds a `bosschest` thing that opens on a hit, rolls with
  `ED.hero`'s magic find and tosses toward him (823-826); the stash is "the chest" (42-inventory.js:12). Fixed in 2.6.
- `99-start.js` is a core file (DESIGN.md:44; `98-hub.js` is at 43). Fixed in 1.4 and 11.
- Versus heroes are not built the same by a `Math.random` swap alone: `botManage` picks skills, ranks and runes with
  `rnd.pick` (93-autopilot.js:80-83), and `rnd` is seeded from `Math.random` at load (00-core.js:139). `PTY_seeded`
  reseeds `rnd` too (2.2, 4.2).
- The Proving Grounds take their depth from `ED.hero.maxDepth` (90-scenes.js:503): versus sets `TUNE.vsDepth` (4.2).

**Design 1:**
- Line numbers: `s3: ['Digit2', 'Pad4']` is at 00-core.js:40, the fourth slot (left click, right click, 1, 2); `pt.t +=
  1/60` is at 90-scenes.js:41; `eachEnemy` at 10-combat.js:28 and `eachThing` at 39; `applyControls` at 61-controls.js:162
  and its map copy at 163; `window.__ed` at 99-start.js:41; `hubHero` at 98-hub.js:39-45.
- "Right under the monster's mark; the only edit is the XP line": false. Hazards and delayed blows run outside any
  monster's step (the vents, 36-bosses.js:1285, 1294; `MON_burst`, 31-monsters.js:881, from `game.after` at 926; the
  burst rings' knock, 36-bosses.js:157, from `game.after`), and the push-out (30-monsters-core.js:298) would work only
  against the mark. All are group E here.
- Versus "90:525-538 unchanged" lets monsters spawn on guests: the checks measure only `ED.hero` (533: 80, 537: 140).
- Per-hero state left global: `S.combo` (25-skills-core.js:106-111), `EXE.cur` (23-executions.js:18, 97, 100), Part G's
  `MOV.dropped`. Fixed in 2.4.
- Codex's manuscript HUD (29-codex-skills.js:680-681) was missing from its list.
- `hub:players 1-4` is Part D's (hub-design-frozen.md, 4.2), not H-2's.
- 57-quarter.js:804 is `QTR_go`, reached from an exhibit's panel, not a step (the save guard is still right).
- The town's use (90-scenes.js:339-340) runs only for `ED.hero` in `townScene.update`: a guest needs it run for him.
- Its halves table left actions to `halfKeys`' leftover buttons (probed: `labels` on F, `pagePrev` on G).

**Design 2:**
- `INPUT` has 46 actions, not 40 (00-core.js:38-52; probed).
- `MKB_launchHero` is defined at 47-mechanics-b.js:613 and called at 576, not at 588.
- "co-op, versus may join hub:tags" would fail: it has five already (template l. 14) and the checker allows 2 to 5
  (catalogue-check.mjs:761).
- Its right-half table was partial: `halfKeys` gives each unnamed action the next button (engine 4418), colliding with
  s0-s5. Every action is named here (3.1).
- Player 1 lost his Skills and Passives keys (K and P went right) with no replacement: X and Y here.
- The hook-order argument is moot: Part E borrows in `sceneScene.enter`, after every enter hook (engine 3566-3568), and
  its restore does nothing on entering `scene` (2.12).
- `_lobby` is at engine 4434 and player 1 moves to the left half at 4452, not 4454.
- `MKB_rushHud` (47-mechanics-b.js:514-516) draws the level's streak (`L0.MKB_rush`), not a hero's: drawn once, not per
  hero.
- Its test expected "[Enter]" from a table that listed Numpad Enter first; `Input.label` names the first keyboard code
  (engine 985-991). Enter is listed first here (probed).
- Its census counts by group were off (T 60, U 40...); recounted in 1.3. "A perfect dodge slows everyone" and "project a
  hero onto the edge" are replaced (decisions 5 and 8); its "personal loot" and "seat saves" keep their place, with the
  chest and the catch-up's kit added.
