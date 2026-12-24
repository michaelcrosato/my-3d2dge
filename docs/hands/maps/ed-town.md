# Emberdeep: the town, its people, treasure and growth

Read at `main` 2721bfae. A bare file name is under `src/emberdeep/`; engine lines are `engine/my-3d2dge.js`.
"Measured" means a script ran the game's own code: the scripts are listed in section 11, with what each one shows. Nothing in the repository was changed.

---

## 1. The finding

1. **Nobody in town stands still, and nobody uses the engine.** Seven people and two animals each run a loop of hand-written steps. None of them ever plays one of the engine's gestures or work moves: outside the playground and the gallery, `rig.play(`, `seat:`, `leanTop`, `leanWall`, `workAt`, `E.handOver` and `E.contact` do not occur in Emberdeep at all (`rg` over `src/emberdeep/*.js`). Nobody sits, eats, drinks, leans, reads with their hands, bows, beckons, nods, gives a thing or speaks to another person. Two set tables, five stools and four benches are always empty (56-town.js:1900, 56-town.js:1912, 56-town.js:1974).
2. **The engine's everyday moves already work on them, with no engine change.** Tested on the built game: all thirteen gestures tried start on all seven people; a person walks to a stool, sits, eats, works at a counter, leans, sweeps, reads and bows from plain steps of the town's own step machine (section 3).
3. **The hero can do almost nothing in town but open panels**: talk (one line at a time, no choice), open the stash, step on the waystone, walk into three rooms, hit the anvil, the stash, a chicken and a cat (section 4).
4. **A depth has no treasure to look for.** Every item, coin and potion comes out of something killed or broken. The only chest in the game falls from the sky when a boss dies (36-bosses.js:807, 898). There is no shrine, lore, secret, key, lock, lever or closed room.
5. **But the treasure is already drawn.** 53-scenes.js lays a "treasure nook" (an iron-bound trunk, a box heaped with gold coins, a bottle, a coffer, a candle) into twelve themes (53-scenes.js:48-49, 59-118), and its header says "Set dressing only: nothing here is solid or hittable" (53-scenes.js:8-9). Measured over 90 planned levels: 0.92 such hoards and 4.1 closed trunks a level, and none of them opens.
6. **Half of every level is a detour with no reason to take it.** Measured: 51% of the rooms are off the straight way from the landing to the waystone (378 of 745 on the planned depths, 252 of 475 on composed ones).
7. **Growth stops being new at level 13**: the last skill unlocks there (27-skills-spells.js:799), and after it only ranks and mastery remain. Codex's and Dan's six skills are all open at level 1.
8. **A sealed room is feasible today.** `map.set` walls and opens a doorway in a running level: drawn, solid and path-found (three pictures taken). 2.3 rooms a level could be shut without cutting off the waystone or any other room.

What this adds up to: the strongest work here is to make the drawn hoards real, seal some behind the depth's own element, let the find be a *move* (a tome that teaches one), and give town a reason to be walked into (a strongbox carried home, a meal, people who answer). Section 9 has each as a build item.

---

## 2. What the townspeople do with their bodies today

### 2.1 The machinery

| Piece | Where | What it does |
|---|---|---|
| A person's spec | 55-town-core.js:1-15 | `script`, `update(n, dt, rs)`, `near(n)`, `service`, `held`, `lines`, `hi`, `bye` |
| `makeNPC(id)` | 55-town-core.js:36 | `n.rig = new E.Humanoid(...)`: **every townsperson is an E.Humanoid**, so every engine pose word and action is open to them |
| `updateNPC(n, dt)` | 55-town-core.js:42 | the hero comes within `talkR`: greets him at most every 8 s; `rs.pose = 'wave'` for 1.4 s and a smile (:58); then `n.rig.update(dt, rs)` (:61) |
| `life(n, dt, rs)` | 56-town.js:957 | three layers: talking, greeting, else the work loop |
| talking | 56-town.js:961-965 | `const g0 = S.talk || [null, 'hips', null, 'cast'], k = Math.floor(n.lt / 1.3) % g0.length; rs.pose = g0[k];` a still pose changed every 1.3 s |
| greeting | 56-town.js:967-971 | 2.4 s (`greetT`), `rs.pose = S.greetPose || 'hips'` once the wave is over |
| `runSteps(n, dt, rs, steps)` | 56-town.js:924 | a step is `{ d, go, sp, face, turn, rig, ik, z, enter, tick, exit, walkWork, walkRig, skip }`; `rig` is merged into the rig's state (56-town.js:944) |
| hands | 56-town.js:852 `hookRig`, :949 `setIK` | two-bone IK **at draw time** (`rig.draw` is wrapped): each hand is pulled to a point by a weight `n.ikw[side]`, after whatever pose the rig has |
| held things | 56-town.js:873 `paintItem` | hammer, tongs, broom, coins, lantern, halberd, lute, painted from the joints |
| a person placed | 56-town.js:1000 `townsfolk` | also a solid `npcBody` thing the hero walks round |
| who | 56-town.js:26 | `TWN_NPCS = ['harrow','seren','cobb','ilsa','pip','bram','finch']`, and Wren inside the museum (57-quarter.js:907). **There are no visitors.** |

### 2.2 Each person

Shares of time are measured: six minutes of town with the hero parked far away (`town-life.mjs`).

| Who | Loop (56-town.js) | Rig states used | Share of time | What is missing |
|---|---|---|---|---|
| **Harrow**, smith | bellows by IK :1040, four overhead blows :1049 (`E.MOVES.overhead`, :1015), turns the blade :1050, three taps :1052, quench :1054, wipes his brow :1065, hands on hips :1069 | `attack`, `pose: 'hips'`, `expr` | walks 21%, IK 69%, blows 22%, hips 9% | never drinks, never hands a blade over; talks with `['hips', null, 'hips', 'guard']` (:1036) |
| **Seren**, mystic | reads in the air :1127, rises :1135, channels :1137, bursts :1140, settles :1147 | `kneel`, `cast`, `cheer`, hover `z` | walks 0%, kneels 51%, casts 29%, cheers 6% | she "reads" by IK over a painted book; no page turned by a hand |
| **Cobb**, merchant | counts coins :1222, calls out :1227, fetches the broom :1232, sweeps the lane :1234-1238 (`sweepIK` :1179), leans it back :1240, surveys :1242; a customer at the counter comes first (`cobbServe` :1192) | `hips`, `crouch`, `expr` | walks 69%, IK 61%, hips 9%, crouch 3% | he calls customers with one raised hand held still; no beckon; hands no goods over |
| **Ilsa**, waykeeper | guards with the lantern :1282, peers to the gate :1285, kneels with sword planted :1287 (the stone brightens with `n.prayK`), "rise and salute" :1298 | `kneel`, `block` | walks 33%, IK 66%, kneels 26%, block 5% | **her salute is the `block` pose** (:1298) |
| **Pip**, a boy | chases the chicken Duchess :1364, lunges :1370 (`cast`), misses (`crouch`), pants hands on knees :1374, laughs and bounces :1377 (`cheer`) | `cast`, `crouch`, `cheer`, `z` | walks 38%, cheer 33%, crouch 31%, cast 11% | never catches her, whatever happens |
| **Bram**, night watch | a round of 17 points :1400, 1440 at 24 units a second; `look` :1405, `attn` :1407, `yawn` :1411 | IK carry, `cheer` as a stretch | walks 77%, IK 96%, cheer 3% | never rests; his round is about 90 s long (by its route and speeds), so there is room for a stop |
| **Finch**, bard | plays :1470, flourish :1473, "a bow to his audience (the cat)" :1475, retunes :1476 | lute by IK (`luteIK` :1454), `crouch` | walks 0%, IK 100%, crouch 8% | **his bow is the `crouch` pose** (:1475): his chest sinks straight down. The engine's `bow` moves it 4.9 units forward (measured on him) |
| **Wren**, curator (inside the museum) | walks to a piece, holds an open hand toward it for 3 s, moves on (57-quarter.js:915-920) | IK, `hips`, `cast` | not measured | points with a still hand |
| **Duchess** the chicken | pecks, walks, flees (56-town.js:1317) | `E.Blob` | - | flees when he *runs* (speed over 30) within 18 units (56-town.js:1324): walking does not scare her |
| the cat | sleeps by the tavern door, wakes when he is near, bolts when struck (56-town.js:1506) | `E.Blob` | - | cannot be stroked |

**Clips.** No townsperson plays a captured clip. Emberdeep's page carries two small sets (docs/CLIPS.md:85-86): `hero.js` (15 clips: Chest_Open, Interact, Idle_FoldArms_Loop, Head Nod, Idle Listening, Victory, falls ...) played on the **hero** only (96-hero-clips.js:34-50), and `yard.js` (20 clips, among them Idle_Talking, Wave_Hello, Sitting_Enter / Idle_Loop / Exit, Bow Pull Back / Release, TreeChopping_Loop, Fishing_Cast / Reel / Catch), read by the playground alone (93-playground.js:89-92).

---

## 3. What the engine's everyday moves could give them

### 3.1 Proof that they work on townspeople

`npc-steps.mjs` replaced Bram's steps, in the built game, with plain steps and read his joints (his chest stands at 0, 0, 21.5; hips 12.1; hands 12.5 high):

| Step given to `runSteps` | Joints after | Reads as |
|---|---|---|
| `{ go: [66, 156], face: 0, rig: { seat: 5.7 } }` | hips 6.2, hands 7.2 (on the thighs) | sits on the terrace's stool |
| the same, and `n.rig.play('eat', { side: 1 })` | right hand 17.2 high at the mouth, hips still 6.2 | eats, sitting |
| `rig: q => ({ workAt: 9, work: (q.sT / .9) % 1 \|\| .001 })` | chest 5.3 forward, both hands 10.4 | kneads or wraps at a counter |
| `rig: { leanTop: 13 }` | chest 7.8 forward, hands at 13.5 | leans on a rail or a bar |
| `rig: { leanWall: 1, roll: .2 }` | chest 4.2 to his right | a shoulder on the wall |
| `enter: q => q.rig.play('sweep')` | both hands on a pole, loops by itself until `cancel()` | sweeps |
| `enter: q => q.rig.play('bow')` | chest 4.2 forward and down | bows |
| `enter: q => q.rig.play('read')` | hands 7.4 ahead and 13 apart, stays | reads |

`contact-in-game.mjs`: `rig.play` of wave, nod, bow, beckon, point, shrug, no, give, read, sweep, eat, drink and examine starts on **all seven** (none returned null).
`hand-over.mjs`: `E.handOver(n.rig, h.rig, { pass })` between a townsperson and the Wanderer: both play, `pass` is called at 0.23 s, the two right hands meet **0.0 units** apart when they stand 16 apart (2.9 under an open panel, where `townLife` poses the hero). They must stand 8 to about 24 units apart (engine :7799-7800).

**Seen drawn** (`look/edtown-moves-town.png`, `look/edtown-moves-second.png`, from the built game):
- Leaning on Cobb's counter reads at once; working at it reads as a man busy with his hands; the hand-over reads well (two hands meeting between two bodies).
- `read` and `eat` move empty hands: the book and the bread have to be painted, as the town paints its own items (`paintItem`, 56-town.js:873).
- **The terrace's seats are badly placed to be seen.** The west table (56-town.js:1900) stands between its stool and the camera, under the smithy's roof; whoever sits at the east one, at (194, 164), is hidden by the tree at (228, 188) (56-town.js:1921) and shows only as the see-through outline. A table that people use needs open ground on the camera's side.
- Finch's bow: in the one frame caught, today's and the engine's looked much alike with the lute held. Look at a strip of frames before counting on that one.

### 3.2 Which move for whom

| Move | Line in the engine | For | How |
|---|---|---|---|
| work at a counter | `work` :16861 (state `workAt` = height, `work` = 0..1) | Cobb at his stall, a tavern keeper, Seren's table | a step's `rig` |
| sweep | `sweep` :16926 | Cobb, in place of `sweepIK` (56-town.js:1179) | `enter: q => q.rig.play('sweep')`; keep the painted broom |
| lean on a top, on a wall | `leanTop` :16877, `leanWall` :16887 | Harrow at a rail between blades, Bram at the gate, a patron at a bar | a step's `rig` |
| sit | `seat` :17478 (state `seat` = the seat's height) | Bram on his round, patrons, Finch between songs | `rig: { seat: 5.7 }` on a stool (its top is 9.5 x .6, 56-town.js:809), 5.95 on a bench (8.5 x .7, :810) |
| eat, drink | `eat` :8363, `drink` :8361 | anyone seated or standing | `rig.play` on top of `seat` |
| wave, nod, beckon, bow, point, shrug, no, listen | :7705-7714 | all: in place of the four still poses of a talk | see trap 1 |
| give, receive; offer, accept (both arms) | :7788-7791, `E.handOver` :7799 | Harrow hands the blade back, Cobb the goods, Pip takes the chicken | at a panel's close (`townServed`, 90-scenes.js:443) |
| read, examine | :16920, :16923 | Seren, Wren, a patron; Harrow looking over a blade | `rig.play` |

**New gestures are data.** `E.gesture(name, { beats, mask, poses, sway, ... })` (engine :7691) makes one from a few numbers, and is public. The engine has no **clap**, **toast**, **salute**, **stroke** (a cat, a horse) or **hands together** (prayer). For a town these five are the gaps; each is one line like `wave` (:7710).

### 3.3 Traps

1. **The town's IK overrides a gesture's hand.** `hookRig` moves a hand at draw time by `n.ikw` (56-town.js:856-862), after the engine's pose. A gesture of the right hand shows only while that hand's IK is let go: return no `R` from the step's `ik` (or `talkIK`), and it eases out in about 0.14 s (`setIK` :952). Bram's and Finch's `talkIK` hold **both** hands (56-town.js:1438, 56-town.js:1466): they can nod, shake their heads and bow, but not wave, unless the lute or halberd hand is freed for the moment.
2. `life` returns before the steps while a person is talking or greeting (56-town.js:965, 56-town.js:971): a gesture for a talk goes there, not in a step.
3. A gesture started twice restarts. Start it in `enter`, or test `n.rig.does(name)`.
4. `n.talking` people face the hero with a turn of 6 (56-town.js:962): fine for `handOver`.
5. `n.S` is the **shared spec** in `REG.npcs`: what is written on it (`n.S._met`, :984) lives for the page, not for the save.
6. No `Math.random` in what is *built* (things, props, uses): the quarter's test builds the town twice and compares (section 8). Cosmetic randomness inside an update is fine.

---

## 4. What the hero can do in town besides open panels

`townScene.update` is 90-scenes.js:385-412, `townUse` 90-scenes.js:423-433.

- Run, roll and swing freely: `worldStep(dt, { town: true, canAct: true })` (90-scenes.js:398). There is nothing to fight; worn powers of the composed kind do nothing (`cxRunFor` returns where `ED.L.kind === 'town'`, 40-loot-core.js:751).
- **Strike** four things: the anvil (sparks and a clang, 56-town.js:640), the stash (56-town.js:726), Duchess (56-town.js:1320), the cat (56-town.js:1509), and in the Workshop its anvil and mannequins (57-quarter.js:751-753).
- **Talk**: E at Pip, Bram, Finch, Wren; a click, or a hold of the pad's use button (.35 s), at a shopkeeper (90-scenes.js:396, 90-scenes.js:405). One line a talk (`talkTo` 90-scenes.js:484, `linesOf` 56-town.js:982). **No talk ever offers a choice**, though the engine's dialog has them: `say(text, { choices, onChoice })` (engine :19963-19979).
- **Enter** the museum, the Workshop (56-town.js:76, 56-town.js:78; the uses 56-town.js:1980) and the museum's annex (57-quarter.js:926, 57-quarter.js:954).
- **Return** through the portal he came by (90-scenes.js:411). Entering town fills his life and potions (90-scenes.js:375).
- **Left alone** he looks about (3 s), hands on hips (6), stretches (12), taps a foot (14), sits on the ground (22), dozes (36) (24-moves.js:18-22, 275-287).
- With a panel or talk open the Wanderer plays captured clips: opens the chest, works the stone, folds his arms while served, nods and listens (96-hero-clips.js:116-131). Codex and Dan do not.
- **His sword is always in his hand.** (See `look/edtown-town-plaza.png`.) The engine's `sheathe` needs the natural gait: `sheathe: true` alone changes nothing, `gait: true, sheathe: true` puts it away (measured, `ed-town-sheathe2.mjs`). Emberdeep never sends `gait` outside the playground.

Scenery with no use: benches (56-town.js:1912, 56-town.js:1974), stools and tables (56-town.js:1900), the well (56-town.js:813), fire bowls (56-town.js:1902), candles, the garden, the memorial stones, the **tavern door, which is drawn open and lit** (`{ id: 'tavern', ... door: { face: 's', at: 120, open: true }`, 56-town.js:61-62) but has no `room: true`, so it is not a way in.

One player only: another player's use passes people who only talk (90-scenes.js:425).

---

## 5. Treasure in a depth

### 5.1 Every source of loot

| Source | Where |
|---|---|
| a kill (items, gold, potion; more for champions, rares, bosses) | 40-loot-core.js:575-585 `LOOT_roll` |
| a Warden who never rang | 32-wardens.js:44-52 |
| a burst nest (depth 7) | 46-mechanics-a.js:984-987 |
| a web cocoon (depth 10) | 33-beasts.js:1358-1361 |
| the Hoarder power, on elites | 41-loot.js:360-366 |
| the boss's chest | 36-bosses.js:807-834, dropped at 'bossDown' :898 |
| the Cinder King's own fountain | 36-bosses.js:1197 |

**A chest besides the boss's: no. A shrine, lore, a secret, a key, a lock, a lever, a closed room: no.** The arena layout has two rooms named `kind: 'vault'` (52-layouts.js:192-203): they are plain side rooms, open, holding packs like any other.

### 5.2 What looks like treasure and is not

- `SC.hoard`, "the treasure nook: any theme, rare" (53-scenes.js:48-49), listed by twelve themes (53-scenes.js:59, 64, 70, 76, 81, 87, 92, 97, 103, 108, 113, 118).
- A vigil at an altar (:55), an altar and obelisk (:95), candle shrines (:58, :102), a robbed tomb (:54), a statue's head (:62).
- `trunk-small-c` and `trunk-large-c` scattered singly (the `scatter` lists, e.g. :60).
- A picture of one: `look/edtown-hoard.png`. On depth 1 a trunk and a box brimming with coins stand beside the waystone, and nothing happens.

How they are laid: on BUS 'levelStart', once a level (`L0._scn`), from a random stream of their own (:166, :178); `SCN_scene` puts a whole scene or nothing (:146), each part's ground checked by `SCN_free` (:126); parts go into `L0.props`, marked `scn: 1`, as pictures (`SCN_put` :138, drawn by `drawProps`, 50-levels-core.js:481).

### 5.3 Measured

90 planned levels (15 depths x 6 visits), then 48 composed ones (`depths2.mjs`):

| | planned | composed 16-24 |
|---|---|---|
| rooms off the straight way | 378 of 745 (51%) | 252 of 475 (53%) |
| hoards | 83 (0.92 a level; 36 levels have none) | 53 (1.1; 16 have none) |
| closed trunks, any size | 371 (4.1 a level) | 170 (3.5) |

Round a large trunk (60 of them, `hoards.mjs`): 9.9 monsters in its room (9 rooms had none), 7.7 within 110 units, 1.4 within 40. With the game's own hearing (`E.hears`, as `makeNoise` asks it, 23-executions.js:41): **7.1 monsters would hear a noise of 110** (an execution's), **1.1 one of 40** (a silent takedown's). So "smash it" and "open it quietly" are already two different choices in this game's numbers (`EXE.noise`, 23-executions.js:18).

Rooms that could be shut without cutting off the waystone or another room (`vaults.mjs`):

| | levels | rooms that can be shut | levels with none |
|---|---|---|---|
| halls (planned) | 42 | 166 | 0 |
| arena | 18 | 36 | 0 |
| islands | 12 | 3 | 9 |
| caves | 18 | 5 | 14 |
| **all planned** | **90** | **210 (2.3 a level)** | **23** |
| ring (composed) | 16 | 106 | 0 |

121 of the 210 have a single mouth, and 96 of those are exactly 3 cells wide: one gate shape covers most. Islands and caves need another idea (an island reached by a rope or a pad; a mouth of web or ice).

### 5.4 Prompts in a depth, in order

`worldStep` clears the prompt (90-scenes.js:59-60), then: execution or takedown (BUS 'step', 23-executions.js); item to pick up, rope, line, keg (`MOV_heroStep`, 24-moves.js:1188-1210); raise a friend (86-party.js:55); anything registered later on 'step'; then `pickupPrompt` where nothing was set (90-scenes.js:72). `promptUse` runs what the prompt says on E (90-scenes.js:99). A new treasure prompt is a global 'step' listener in a part numbered after 24 that does nothing when `promptOf(h)` is already set.

---

## 6. How things are added

### 6.1 A thing in a level (a chest, a shrine, a windlass)

`addThing(L, { kind, x, y, r, solid, hittable, keep, mapColor, onHit(hit), update(dt, L), draw(r) })` (45-mechanics-core.js:17-23). `hittable` + `onHit` makes every attack work on it with no new input; `keep` keeps it after `dead`; `mapColor` shows it on the minimap once seen (60-ui-core.js:955). **Model: the boss's chest**, whole: `BOS_chestDrop` 36-bosses.js:807, opened by a blow (36-bosses.js:812), `BOS_chestOpen` 36-bosses.js:826 (a spray of loot toward the hero, one rare or better), `BOS_drawChest` 36-bosses.js:835 (a real lid that swings: the store's trunks are one closed shape).

What it owes 52in1's shared world: an entry in `NET_THING` with `read`, `put`, and `born` + `make` if it appears while a level is played (98-net.js:437-456, the boss's chest at 98-net.js:454); an effect that a function draws goes in `NET_MAKERS` (98-net.js:78); `node tools/hub-sim.mjs --census` names what is missing.

### 6.2 Where in the level's life

- Inside `buildLevel` (50-levels-core.js:354) anything new shifts the level's random stream: every seeded level changes. Place on 'levelStart' (as the scenes do) from a stream of its own (`RNG(Math.imul(seed, ...) ^ ...)`, 53-scenes.js:166). ed-scenes-test holds the scenes to that.
- 'levelStart' runs after `populate` (90-scenes.js:523). A shared world compares a level's things right after `enter` (`netPrint`, 98-net.js:580), so what 'levelStart' places must be the same on every copy: seeded, no `Math.random`.
- **'levelEnd' fires on every way out, the town portal too, and coming back fires no 'levelStart'** (measured: the portal trip emits `levelEnd` once, nothing on return; `levelScene.enter` returns early on `o.resume`, 90-scenes.js:503-509). The level object is the same one (`ED.savedLevel.L`), so a state kept **on the thing or on `L`** survives the trip; a BUS listener with scope 'level' does not (`BUS.clear('level')` 90-scenes.js:370, 90-scenes.js:501; only a mechanic's `start` runs again, 90-scenes.js:507).

### 6.3 A sealed room

`L.cells` is the map's own list (measured), so `L.map.set(cx, cy, type)` (engine :8662) shuts or opens a cell: `walkable` follows, `map.version` rises. In a real browser, a 3-cell mouth set to 2 (a pillar) while the level ran was drawn as a wall, hid the hero behind it, stopped sight and turned the flow field; set back to 0 the doorway was as before (pictures `edtown-mouth-open.png`, `-shut.png`, `-again.png` in `look/`). Types: 1 rock, 2 pillar, 3 low wall (50-levels-core.js:4, 52-layouts.js:7, and each theme's `walls`). Packs are placed per room (`L.packs`, 50-levels-core.js:402-411), so a sealed room already has its guards; they do not see through the wall (`map.los`, 30-monsters-core.js:200).

### 6.4 A hold on E

`PTY_raiseStart` (86-party.js:28-38) is the pattern: a prompt whose `fn` is `null` (86-party.js:57), an action that checks `heroInput(h).down('interact')` every step, a kneel, glints, a time from `TUNE`, and a 'hurt' listener that ends it (86-party.js:49).

### 6.5 A skill

`def('skills', id, { name, tags, el, cost, cd, gen, kind, unlock, runes: [two], desc(rank, rune), icon, cast(h, ctx) -> action, again, character, bot })`: the manual is 25-skills-core.js:1-24. A hero action is `{ name, update(dt) -> go on?, rig, moveK, cancel, face, z, free, collide }` (20-hero.js:1-13, `startAction` 20-hero.js:55); `act.rig` is merged last into the state (20-hero.js:338).

- **Listed by itself**: the panel shows every registered skill `skillAvailable` lets through (28-progression.js:995-999; 18-characters.js:100), grouped by kind, sorted by `unlock`.
- **Learned** at `unlock` for a skill point (`PRG_canRank` 28-progression.js:1002, `PRG_rankUp` 28-progression.js:1010, which also slots it in the first free of six; `PRG_assign` 28-progression.js:1030); a rune from rank 2 (`PRG_setRune` 28-progression.js:1022); past rank 5, mastery and rune tiers (28-progression.js:404-420).
- **The page shows two runes and no more**: `const runes = (S.runes || []).slice(0, 2)` (28-progression.js:1267), and lays two cards side by side (28-progression.js:1268). A third rune needs that page changed; a new *skill* needs nothing.
- To gate a skill by a find: one more test in `PRG_canRank` and in the autopilot's own list, which reads `unlock` (93-autopilot.js:83).

Unlock levels now: Blade Dance, Ember Bolt, Flurry 1; Cleave, Chain Lightning 2; Lunge, Frost Nova 3; Blink 4; Kick, War Cry 5; Uppercut 6; Void Rift 7; Leap 8; Bladestorm 9; Blade Throw 10; Meteor 11; Whirlwind 12; Echo 13.

### 6.6 A power, a unique

`def('powers', id, { name, desc, slots, minIlvl, stats, install() })`, `install` once with BUS listeners that ask `hasPower(h, id)` (40-loot-core.js:692-698). Helpers: `LOT_on` 41-loot.js:67, `LOT_ready` 41-loot.js:69, `LOT_buff` 41-loot.js:73, `LOT_strike`, `LOT_TICK`, `LOT_DRAW` 41-loot.js:94-96. Past depth 15 powers are composed of a trigger and an effect: `cxTrigger` 40-loot-core.js:717, `cxEffect` 40-loot-core.js:721 (a new word there makes many powers). Uniques: `def('uniques', ...)` from 41-loot.js:589.

### 6.7 A buff that lasts a depth

`h.buffs.push({ id, name, color, t, stats, n, icon | glyph | mech }); computeStats(h)`. Summed in `computeStats` (15-stats.js:69), ticked down in `updateHero` (20-hero.js:254).

- The HUD is ready for it: over 999 s it reads `hud.buff.lasting` and shows no sweep (60-ui-core.js:605, 60-ui-core.js:367-371). Its icon is a glyph chosen from its stats when none is given (60-ui-core.js:353-363).
- **Measured**: a buff with `t: 1e9` lives through the portal to town and back, *and goes on into the next depth*. Nothing ends it. So a depth's boon must be tied to its level: keep `b.L = ED.L` and drop it at 'levelStart' when `e.L !== b.L` (never at 'levelEnd', which the portal fires too).
- Buffs are not saved (`makeHero` sets `buffs: []`, 20-hero.js:25). One meant to outlive a closed tab needs a saved field that rebuilds it.
- The Frenzy power lengthens every other buff (41-loot.js:356): harmless at 1e9.
- In a shared world buffs travel by id, name and time (98-net.js:902); the name must be one `netBuffName` knows.

### 6.8 A new kind of reward

- **A drop** has three kinds, 'item', 'gold', 'potion', each a branch in `updateDrops` (40-loot-core.js:587, 40-loot-core.js:599), `drawDrops` (40-loot-core.js:623-629) and the shared world's drops (98-net.js:532). A fourth kind touches all three.
- **A material** needs none of that: a row in `LOT_MATS` (42-inventory.js:1015), counted in `h.stash.mats`, saved already; what an item breaks into `LOT_yield` 42-inventory.js:1031, what crafting costs `LOT_MATCOST` 42-inventory.js:1022. Essences (a power to imprint) are `h.stash.ess`.
- **A lasting bonus**: `statSource((h, add) => ...)` (15-stats.js:57) reading a saved list of ids.
- Gold and experience: `gainGold`, `gainXp` (20-hero.js:62).

### 6.9 A house you can enter

`INSIDE[id] = { name, where, leave, w, h, door, wall, floor(x, y), ambient, furnish(L, add, K) }` (57-quarter.js:1-16), built by `QTR_room` (57-quarter.js:203) as a town of its own (`kind: 'town'`, `inside: id`): saving, songs, talk and uses all hold. People in it: `K.person(L, id)`. The door outside: `room: true` in `HOUSES` gives it a sign, a lantern, planters and an ENTER use (`dressQuarter`, 56-town.js:1975-1981), whose words are `quarter.sign.<id>` and `quarter.use.enter_<id>`. The painters a room can use are `TOWN.kit` (56-town.js:2008). The museum (57-quarter.js:239) and the Workshop (57-quarter.js:274) are the models.

### 6.10 A use, a person, words, sounds, tips

- A use in town: `L.uses.push({ x, y, r, label, verb, use(h) })` (55-town-core.js:94, 90-scenes.js:431). The nearest person or use wins; the waystone wins within 22 units (90-scenes.js:424).
- Notices: `notify(text, color, dur)` 00-core.js:206; about one hero, `heroNote` 19-heroes.js:164; a tip once a save, `tip(id, text)` 94-tips.js:11; the big card, `showCard` 60-ui-core.js:1000.
- Sounds: `A.define(name, spec)` and `def('songs', id, ...)` (70-audio.js:5-45). The town's own list is `TWN_SFX` 56-town.js:28-47. A room mutes the town's song with `QTR_MIX` (57-quarter.js:29-34).
- Every word a player reads is a line in the part's `.lines.json`, read by `TX(id)`; a new part takes an area of its own in DESIGN.md's table (DESIGN.md:86-94). Prompts name a control as `{key:interact}`. `node tools/ed-words.mjs --ids` checks.
- New parts join by file name: 43, 44, 48, 49, 54, 58 and 59 are free. `54-treasure.js` (after the scenes) and `58-tavern.js` (after the quarter) would sit right.

---

## 7. Saves

`SAVE_KEYS` (90-scenes.js:12): character, level, xp, gold, pts, gear, bag, skills, slots, tree, potions, maxDepth, seenMech, kills, visits, stash, best, tips. A new hero's save is about 1,200 characters.

- Written by `saveHero` (90-scenes.js:15): only keys that are defined, `v: 1`, under `characterSaveKey` ('ed:save', 'ed:save:codex', ':p2' for a seat). When: every 20 s in town (90-scenes.js:393), every 30 s in a depth (90-scenes.js:533), on each entry.
- **Never** in the demo, the gallery, the playground, a 52in1 round or versus (90-scenes.js:13).
- Not saved: the level itself (a closed tab loses the level behind the portal: `ED.savedLevel` is memory, 90-scenes.js:552), life, buffs, cooldowns, whom he has met (`n.S._met`).
- A depth is new each time he goes down: `h.visits[depth]` is in the seed (90-scenes.js:511-512; `recipe`, 50-levels-core.js:32). So **an opened chest needs no saving**, and going out by the portal cannot refill one.
- `h.best` keeps each depth's best time, alone and outside rounds (90-scenes.js:562-566): the price of a detour is already counted.

**To add a field safely**
1. A default in `makeHero`'s literal (20-hero.js:17-24): an old save then has it.
2. Its key in `SAVE_KEYS`.
3. Make it whole where it is read, as `LOT_stash` does (42-inventory.js:1643-1655): a save is a player's file, and may hold anything.
4. Ids and numbers, never words (DESIGN.md, Words).
5. If it can hold an **item**, add it to `loadSave`'s scan (90-scenes.js:16): a new item takes the next `uid`, and a missed one would share it.
6. It is per hero. What all heroes share takes its own `E.store` key and a check on reading, as the museum's marks do (57-quarter.js:1008).
7. An older build that loads it writes its own keys only: the field is lost there. Nothing breaks.
8. `ed-reel-test` compares every `SAVE_KEYS` value before and after a moment (tools/ed-reel-test.mjs:286): a moment that opens a chest must leave the save as it was.

---

## 8. The three bodies, the tests, the rules

### 8.1 What each hero's body answers

The Wanderer is an `E.Humanoid`; `CodexRig` (21-codex.js:34) and `DanRig` (22-char-dan.js:29) are classes of their own with **no `play`, `does` or `react`**, and ignore keys they do not know (18-characters.js:43-85, the BODY CONTRACT).

| What an action's `rig` says | Wanderer | Codex | Dan | Measured |
|---|---|---|---|---|
| `E.contact('handL', p)` + `('handR', q)` on a chest's lid, rising | hands 0.0 off, in a depth and in town | ignored (9.5 off) | ignored (6.7 off) | `contact-in-game.mjs` |
| **`hold: [ahead, up, half width, height]`** low: `[10, 2, 7, 9]` | hands 10 high, 7 ahead | 6 high, 10 ahead | 6 high, 10 ahead | `hold-low.mjs` |
| the same, rising: `[10, 8, 7, 9]` | 13 high | 12 | 12 | |
| over the head: `[.5, head + 4, 5, 12]` | 29 high | 37 | 35 | |
| `seat: 6` | hips 11.5 to 6.7: sits | ignored | ignored | |
| `sit: true` (on the ground) | hips 2.4 | 1.9 | 5.2 | |
| `pose: 'kneel'` | a knee on the floor | a crouch (21-codex.js:155) | a crouch (22-char-dan.js:62) | |
| `rig.play(gesture)` | yes | no | no | |

**So `hold` is the one key by which all three heroes put both hands on a low thing and lift it.** A chest, a strongbox, a pump's lever, a found thing raised over the head: built on `hold`, they work for everyone; the contacts then make the Wanderer's exact. `lookAt` turns all three heads.

**Seen drawn** at a real trunk (`look/edtown-moves-heroes.png`, `look/edtown-moves-second.png`): all three read as opening it. Dan's scythes go round and under it; Codex leans over it and works with its long hands; the Wanderer bends, or kneels to it, both hands on the lid.
**The Wanderer's sword must be put away first.** Left in his fist it lies across the trunk, and overhead it hangs before his face. The game has the tool, made for ropes for that very reason: `MOV_sheathe(h, act, true)`, and `false` in the action's `end()` (24-moves.js:996-1001; used at 24-moves.js:1017, 1032). It does nothing to the other two bodies.

A move that is new to Emberdeep also owes (docs/HANDOFF-MOVES.md:197-203): the pose in the two other rigs and a row in `CHAR_STATES` (18-characters.js:126), its ghost code (`MOV_GHOSTED`, 24-moves.js:358), a place in `NET_ACTS` (98-net.js:37) only if it has a press, the hero taken as `h`, the autopilot, the reel's moments, and the covers' chosen seconds read again. There is no free button and no jump: everything here goes through E, a hold of E, or a skill slot.

### 8.2 Tests that pin this ground

- `tools/quarter-test.mjs`: exactly **7** people in the town level (:110); each walks his whole round within six minutes (:111); people, chicken and cat stay inside the old 48 x 40 cells (:112-113); every house door reached on foot with an Enter prompt; nothing solid before a door (:149); the town built twice is the same (:156-161). People *inside* a house are another level and do not count.
- `tools/ed-scenes-test.mjs`: every planned depth has scenes, no unknown shape, no scene piece inside `buildLevel`, and the level's own props and packs equal a fresh build of its seed; 20 or more store details in town.
- `tools/ed-clips-test.mjs`: the stash, waystone, served and talk clips; a townsperson without a shop to talk to must exist.
- `tools/ed-moves-test.mjs`:203-236: the town idles by the clock (hips at 7 s, stretch 12.5, sit 25, doze 37).
- `tools/ed-party-sim`: a census of literal `ED.hero` and `game.input`. New code takes `h` and `heroInput(h)`.
- `tools/hub-sim.mjs --census`: a new kind of thing, mechanic or effect not filed in 98-net.js.
- `tools/ed-words.mjs --ids`, `--strict`.

### 8.3 Traps found

1. **Choices in a talk are swallowed.** `talkStep` (90-scenes.js:459-469) takes E and a click itself: on the last page it *closes* the box and eats the click, before the dialog's own choice code sees it. A talk with `choices` must let `talk.update` have them (test `talk.choices` first).
2. `MOV_lift` is for kegs only: `MOV_kegFree` tests `k.kind === 'keg'` (24-moves.js:411), a skill press while carrying becomes a throw (24-moves.js:469-473), and a keg set down over a pit is destroyed (24-moves.js:494). To carry something else, give the thing its own `MOV_carry`-like action or open that test to a flag.
3. On 'levelEnd' a carried keg is set down in the level (24-moves.js:1245-1246): a thing carried home must be handled before that.
4. The autopilot goes only to dropped *items* (93-autopilot.js:158-159). The title's show and a bot seat will walk past a chest until it is taught.
5. `SCN_free` keeps scenes off the start, the exit, props, torches and things (53-scenes.js:126-136), but a scene piece is not solid: a real chest in its place is, and must not close a corridor.
6. Gear, gold and balance: the owner's rule is that numbers are the players' (CLAUDE.md, Emberdeep). New amounts go in as `knob(...)` rows (01-tune.js:101-106 are the loot ones) with a plain default, and are not tuned.
7. The town has no fight step of its own, but `updateFoes` does run there (`worldStep`, 90-scenes.js:63). Whether a training dummy (`def('archetypes', 'dummy')`, 92-gallery.js:29) stands well in town was not tried.
8. A 52in1 round plays depths or the Proving Grounds, never town (98-net.js:587-592): anything that ends in town must not start there.

---

## 9. Openings

Score: how much better the game would be, 1 to 10. Size: S a change in one or two places, M a part of its own, L several parts and new content.

### 9.1 The hoards open (M, 9)

**Play.** The trunks and coin boxes already drawn become real, one to three a depth, in rooms the straight way misses. Two ways in: *lift the lid* (hold E about a second, kneeling, both hands on it: quiet, and any blow stops it) or *split it* (any heavy blow: at once, and the whole room hears). Four kinds he can tell apart before he touches them: plain; barred with iron (only a blow opens it); cursed (violet light in the seam: shuts the room, calls an elite pack, holds more); and a mimic, whose lid breathes every few seconds. The best time on the HUD is what a detour costs.
**Why it is a decision.** Measured: a smash is heard by 7.1 monsters, a quiet lid by 1.1; 9.9 stand in the room.
**Moves.** All three heroes: `hold` low, then rising with the lid (seen drawn: it reads for each). The Wanderer: `E.contact` of both hands on the lid's edge, his blade put away for it (`MOV_sheathe`, 24-moves.js:998). A reach inside with one hand. The first legendary raised over his head (`hold` high). The mimic: a new body (a chest with a jaw) and its bite.
**Where.** 53-scenes.js:49, 146, 178 (a hoard hands its trunk's place to a thing); 36-bosses.js:807-889 (chest, loot, lid) as the model; the prompt after 24-moves.js:1200; the hold 86-party.js:28-49; the noise 23-executions.js:41; 98-net.js:441 `NET_THING`; a new part `54-treasure.js`.
**Risk.** Keep the seeded levels as they are (own stream, on 'levelStart'). Loot amounts are the owner's: knobs.

### 9.2 Vaults the depth's own element opens (L, 9)

**Play.** A room off the way is shut. What opens it is the one new thing this depth is about, so the treasure teaches the exploit:

| Depth | Element | The vault opens when |
|---|---|---|
| 1 | powder kegs | a keg thrown at the cracked wall (throwing exists) |
| 2 | rune circles | the ward before its door has drunk enough kills made inside it |
| 3 | chasm | it is an island: a rope, or a roll over the gap |
| 4 | wind lanes | a heavy foe knocked down the lane breaks the door |
| 5, 10, 15 | bosses | the arena's two side vaults (52-layouts.js:203) barred until the boss is hurt to half |
| 6 | ice, rime crystals | the door is ice: break a crystal beside it |
| 7 | nests | the mouth is flesh, held by a nest: burst it, and lose the farm |
| 8 | pylons | three pylons charged at once |
| 9 | time domes | a gate that falls shut too fast, except seen from inside a dome |
| 11 | the dark | a door that shows only in a lantern's light |
| 12 | the kill streak | a blood lock that opens at a streak of ten |
| 13 | launch pads | a spire only the second pad reaches |
| 14 | the tide | a ledge only a swimmer reaches, at high water |

**Why.** Two and a third rooms a level can be shut, and 96 of 121 single mouths are three cells wide.
**Moves.** The existing keg throw, rope, line, swim, roll; a shoulder or kick on the door; hands on a lever.
**Where.** `map.set` (engine :8662), after the packs are placed; each mechanic's own part (45-, 46-, 47-).
**Risk.** Islands and caves have almost no shuttable room, so depths 3, 6, 7, 11 and 13 need their own shape. Never on the way: the flood fill in `vaults.mjs` is the check. Start with three (1, 8, 12) and the shut-room code.

### 9.3 The strongbox: carry it home (M, 9)

**Play.** Now and then a small iron coffer too strong to open below. He lifts it in both arms: no skills, no roll, a slow walk. He sets it down to fight, and picks it up again; he can throw it at a pack. Home by the portal with it, or deeper: each depth further that it goes unopened, what is in it gets better. Harrow breaks it open on the anvil in three blows, and people come to look. Lose the fight and it stays down there.
**Why.** It is a push-your-luck in the hands, not in a menu; it gives the portal and the forge a reason; and the carry is already animated for all three heroes.
**Moves.** `hold` at the chest (a lower carry than the keg's), set down, throw; `offer` / `accept` to Harrow (`E.handOver` with `arms`); his own overhead blows (`hammerStep` 56-town.js:1025).
**Where.** 24-moves.js:408-500 as the model; 'levelEnd' 24-moves.js:1245; `openTownPortal` and the walk into it 90-scenes.js:31, 90-scenes.js:551; a saved field.
**Risk.** Every way of leaving a level while carrying (portal, waystone, death, a rope, deep water). Not in 52in1 rounds. In a party one carries.

### 9.4 Tomes that teach a move (M to L, 9)

**Play.** Deep vaults hold a tome. He opens it and reads (a second and a half, a real pose), and has a skill nobody can buy with a level: one built on a move Emberdeep has never shown. Growth past level 13 becomes something found.
**Why.** The reward *is* an animation, which is the owner's goal in one item. The panel lists any registered skill by itself.
**Moves.** `read` (engine :16920). The skills themselves: the engine has moves this game never uses outside the playground, among them the parry (engine :17021), the hip slide (`hipSlide`), a shoulder charge (`bump`) and an aimed bow (`aimBow`). Which of them make good skills is another map's question.
**Where.** `def('skills', ...)`; a gate in `PRG_canRank` 28-progression.js:1002 and 93-autopilot.js:83; a saved list `h.arts` of ids.
**Risk.** Each skill needs its pose in Codex's and Dan's rigs or `character: 'wanderer'`. Do not do it as third runes without redoing the page (28-progression.js:1267).

### 9.5 Shrines: kneel, and take a boon with a price (M, 8)

**Play.** The altars and candle shrines already drawn answer. He kneels; the candles light one by one; three boons, each with a price, each for this depth only: *monsters see you from half as far, your potions are gone*; *every chest holds twice, every chest is cursed*; *your rolls burn, and never refill while you stand*. Get up before the third candle and nothing is asked.
**Moves.** The Wanderer kneels, his hands on the stone by contact; Codex and Dan crouch to it (`pose: 'kneel'` is a crouch in their bodies) with `hold` low; a bow of thanks.
**Where.** 53-scenes.js:55, 58, 95, 102; the buff (6.7), shown as "lasting" already (60-ui-core.js:605); a choice through `talk.say` with `choices` after trap 1 is mended.
**Risk.** End the boon by the level, not by 'levelEnd'.

### 9.6 The tavern (M to L, 8)

**Play.** Its door is lit and open; let him in. A keeper works behind the bar, a patron leans on it, two sit and eat. He takes a stool, eats a meal (one of three, for gold): a boon for the next depth. While he eats, the room talks, and the talk is **true**: `recipe(depth, visits + 1)` tells the next level's name, theme, boss and layout before he goes (measured: right 10 times in 10), and with 9.2 which vault it hides. Boss trophies hang over the hearth.
**Moves.** `workAt` + `work`, `leanTop`, `seat` + `eat` + `drink`, `nod`, a new `toast`.
**Where.** `INSIDE.tavern`, `room: true` at 56-town.js:61; models 57-quarter.js:239, 57-quarter.js:274; a new part `58-tavern.js`.
**Risk.** Codex and Dan ignore `seat`: give their rigs the word, or let them stand at the bar. The cat sleeps on the doorstep (56-town.js:1506).

### 9.7 The windlass: hold the crank, or fight (M, 8)

**Play.** A strongroom's gate is raised by a windlass turned by hand, about six seconds in all. The noise calls the depth. Let go and the gate sinks back slowly: turn a little, fight a little. With a friend, one turns and one holds the line.
**Moves.** The Wanderer's two hands on a crank that goes round (contacts; the shape `crank` takes its angle as a parameter); for the others the same as a pump, `hold` going up and down.
**Where.** The hold 86-party.js:28; the gate 6.3; `makeNoise` 23-executions.js:41.
**Risk.** The engine's own `opCrank` needs an `E.Mover` and a fixture (engine :19809): do it as a hero action.

### 9.8 His head knows (S to M, 8)

**Play.** The hero already turns his head to a monster that has not seen him (24-moves.js:289-293). Let him also glance at what is hidden: a cracked wall, a lid that breathed, a loose stone. No marker, no sparkle: the player who watches his hero finds secrets. A kick or a heavy blow opens the wall onto a nook.
**Moves.** `lookAt`, which all three bodies answer; the kick skill; `crouch`.
**Where.** One more candidate in that search; `map.set` for the nook.
**Risk.** Too subtle for some: a single soft sound the first time, and a tip once.

### 9.9 People who talk with their hands, and use the place (S, 7)

**Play.** In place of four still poses: Cobb beckons and shows his goods; Harrow points at the blade, shrugs at the price, nods; Bram stops on his round, sits on the terrace, eats, and goes on; Finch truly bows; Ilsa truly salutes; at a panel's close the thing bought is **handed over**. A wave from him is answered.
**Moves.** All exist, but `salute`; the handing over is measured at 0.0 units.
**Where.** `S.talk` in `life` 56-town.js:963; steps 56-town.js:1227, 56-town.js:1298, 56-town.js:1440, 56-town.js:1475; `townServed` 90-scenes.js:443.
**Risk.** Trap 1 of section 3.3; the terrace's seats are hidden from the camera (3.1), so his table needs a new place; Bram's round must stay under six minutes (about 90 s now, by its route and speeds).

### 9.10 Homecoming (S to M, 7)

**Play.** Back from a boss, or from deeper than ever: the work stops. Pip runs up, Harrow lifts his hammer, Ilsa salutes, Finch strikes up a tune about that very depth, people clap; he answers with a bow or a raised fist.
**Moves.** `cheer`, `wave`, `bow`, `salute`, a new `clap`; the Wanderer's Victory clip.
**Where.** `townScene.enter` 90-scenes.js:369 with `o.arrive === 'portal'`; a saved "deepest depth cheered"; a layer above `S.work` in `life`.
**Risk.** Once for each deed, and never in his way: he can walk through it.

### 9.11 Strike the iron (M, 7)

**Play.** At Harrow's Temper, take the hammer: three blows on glowing steel, each best at the moment it glows whitest. Good timing makes a better blade; or let Harrow do it, as now.
**Moves.** The engine's overhead blow, which Harrow already uses (56-town.js:1015); his left hand holds the tongs by contact.
**Where.** `LOT_temper` 42-inventory.js:1300; the anvil 56-town.js:638.
**Risk.** A panel is open over the town there: this leaves the panel. What a good blow gives is a number for the owner.

### 9.12 Smaller ones

- **Buried hoards and torn maps (M, 7).** Cobb sells half a map: a sketch of a room at a depth. He digs there. Needs a `dig` (the CMU library has a clip; the engine no pose) and the store's `shovel`.
- **Catch Duchess (S, 6).** She flees only from a run (56-town.js:1324): walk up, lunge, carry her flapping (`hold`), and hand her to Pip (`offer` / `accept`). He has waited the whole game.
- **Sit by the fire (S, 6).** Benches, stools, fire bowls and the well as uses: he sits (`seat: 5.95`), the camera comes closer, Finch plays to him. Pure place.
- **Put the sword away in town (S, 6).** `gait: true, sheathe: true`; the walk changes with it, so look at it first. The Wanderer only.
- **A training post (S to M, 6).** The gallery's dummy (92-gallery.js:29) in the forge yard, to try a new skill where nothing is at stake.
- **Trophies (M, 6).** A boss's crown carried in over his head and hung in the tavern: a wall that fills.
- **Fish the dark (M, 6).** The cast, reel and catch clips are already in the page (yard.js). From a lip, a line into the chasm: an item, or something that did not want to be woken. The Wanderer only.

### 9.13 An order to build in

1. 9.1 (the chest itself), with 9.8's glance as its tell. It carries everything else.
2. 9.9 and 9.10: small, and town changes at once.
3. The shut room, then 9.7 and three vaults of 9.2 (depths 1, 8, 12).
4. 9.4 with one or two skills, inside those vaults.
5. 9.5, 9.6, 9.3.

---

## 10. Animations that do not exist yet, seen from here

| Move | For | New work |
|---|---|---|
| `clap`, `toast`, `salute`, `stroke`, hands together | town, tavern, homecoming | one `E.gesture` table each (engine :7691); they would suit the playground's gesture wheel too (93-playground.js:749) |
| `dig` | buried hoards | a pose, or the CMU library's clip cut into the set |
| lifting a lid | chests | none: contacts, or `hold` |
| `seat` for Codex and Dan | tavern, benches | the word in both rigs |
| turning a windlass by a hero with no Mover | 9.7 | an action with two contacts going round |
| a chest that bites | mimic | a monster body of its own |
| a low carry in both arms | strongbox | none for the pose (`hold`); an action |
| dancing | homecoming, tavern | the libraries' Dance_Loop, not in the page's sets |

---

## 11. What was measured, and how to repeat it

All under ``. The game page used is the committed `examples/emberdeep.html` (built from 881003f1; the one later commit on main changes a test only).

| Script | Shows |
|---|---|
| `ed-town-tools/town-life.mjs` | shares of each person's time, six minutes, 0 errors |
| `ed-town-tools/npc-steps.mjs` | sitting, eating, counter, leaning, sweeping, bowing, reading as plain steps |
| `ed-town-tools/contact-in-game.mjs` | hands on a lid, seat and sit for the three heroes; 13 gestures on 7 people |
| `ed-town-tools/hold-low.mjs` | `hold` low, rising and overhead for the three heroes |
| `ed-town-tools/hand-over.mjs` | a thing handed from a townsperson to the hero |
| `ed-town-tools/depths2.mjs` | rooms off the way, hoards and trunks, 138 levels (`depths.mjs` beside it is a wrong first try) |
| `ed-town-tools/hoards.mjs` | monsters round a trunk, who hears a smash; a lasting buff through the portal |
| `ed-town-tools/vaults.mjs` | rooms that can be shut |
| `ed-town-tools/vault-look.mjs` | a doorway walled and opened in play, three pictures |
| `ed-town-tools/rumour.mjs` | the next level known in advance; the size of a save |
| `ed-town-tools/look.mjs` | pictures of the plaza, tavern, counter, forge and a hoard: `look/edtown-*.png` |
| `ed-town-tools/moves-look.mjs`, `moves-look2.mjs` | the proposed poses drawn in the game: `look/edtown-moves-heroes.png`, `-town.png`, `-second.png`, each frame in `look/edtown-moves/` |
| `ed-town-actions.mjs`, `ed-town-npc.mjs`, `ed-town-contact.mjs`, `ed-town-sheathe*.mjs` | the same questions on a bare engine figure |

## 12. Not checked

- **The poses were seen as single frames, not in motion**: how they ease in and out, and whether a gesture reads at the game's size while a person also holds a painted lute, halberd or lantern, is open. The windlass, the mimic, the low carry of a strongbox and the new gestures were not tried at all.
- The 3D engine; Labs and the exhibits' panels in the quarter; the bodies of 21-codex.js and 22-char-dan.js beyond the keys above.
- Frame cost: neither town nor a level was timed with more people or things.
- Whether a dummy or any foe behaves in town; whether `E.Dialog`'s choices look right in the town's box (only their code and `talkStep` were read).
- A party of two to four at a chest, and a shared world: read in the code, not run.
- Sealed rooms with every mechanic running: only the map, the drawing, sight and paths were tried, at depth 2. Mechanics that place things after the walls (nests, pylons) may have put one in a mouth.
- How good each unused engine move would be as a skill (9.4): only that they exist and that Emberdeep does not use them.
- None of the tests named in 8.2 was run; what they hold was read from their code.
