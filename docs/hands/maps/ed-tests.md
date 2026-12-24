# What a change must pass, and how to see it

The repository at `2721bfae` (v0.185.0), read on 2026-12-22. Paths are from the repository's root. Every command was run in a private copy of the repository
(`look/repo`); nothing in the repository itself was changed.

- **"ran"** means I ran it. **"read"** means it is what the code at the line says.
- Times are of this machine (32 threads, other agents' load of 8 to 12 on it) unless they say GitHub.
- `S` below is `look`.

## 1. The short version

1. **Almost nothing is a golden file.** Suites compare two runs (moves off and on, the engine before and after, a page with itself) or hold a bar ("he hung .8 s").
   The only stored picture hashes I found are the two fonts' (`tools/contract-test.mjs:502`). So new content is cheap. What fails is a **list somebody must extend**, and section 3 names each one.
2. **A change to the engine runs everything**: 50 suites, 82 jobs. **A change to any Emberdeep file runs the same 29 suites**, 48 jobs, the playground and a monster alike; a few files add one or two (2.1).
   On GitHub such a pull request took 14 to 24 minutes. Here the runner says about 23 and 15 minutes.
3. **Nearly everything can be checked in seconds with no browser**, because the built page runs in Node (`tools/page.mjs`). Four tests to copy are in section 6; each was run, the longest takes 6 s.
4. **Levels and monsters are safer to add than they look.** A new monster in every depth's pool broke nothing I ran. A new sixteenth planned depth broke nothing.
   Changing every depth's seed broke one clip and three sections of `ed-moves`, which stand on fixed visits of a depth (section 4).
5. **Five kinds of mistake pass every suite** and only a picture or a second command shows them (section 5): words shown as raw ids, English left in the code, a wrong `--only` name that runs nothing and says "all passed",
   a mechanic that does not do what its tip says, and anything new past depth 15.
6. **No suite holds a mechanic to its rule**, but for what the hero's moves touch (kegs, canals, ropes and lines, pads, lips). Eleven of the fifteen are only played for 12 seconds and must not throw.
7. **Filming is one command and one to three seconds** (section 7). A prototype, `S/ex/move-film.mjs`, films a move for all three heroes in all four views on one sheet in 5 to 10 seconds.

## 2. Which suites run, and how long they take

### 2.1 How they are chosen (`tools/test-run.mjs`, read)

- The table is `SUITES` (`:42-130`): each suite names the paths it covers. `node tools/test-run.mjs --list` says what your change would run and why; `--list --files a,b` says it for files you have not changed yet.
- `EVERYTHING` (`:132`): `engine/`, `tools/build.mjs`, `slim`, `engine-lib`, `lines`, `browser`, `package.json` and its lock. Not `engine/my-3d2dge-3d.js`, not `engine/modules/`.
- A `.md` under `src/` or `engine/` selects no suite unless one names it whole (`DOC`, `:154`). So `DESIGN.md` and `TUNING.md` alone run only the four quick checks.
- What fails beside other suites runs again, three at a time, then alone, and only that counts (`:313-317`). A suite that passed only the second time is named, for its test to be mended.
- `ed-attract`, `hub` and `ed-net-sim` run a quick form unless their own files changed or you pass `--whole` (`:19-23`).
- A new file in `tools/moves/` is picked up by itself (`:40`). A new part number of `ed-playground-test` falls into the last share, which runs "all but" a list (`:57`).

| You change | Suites | Jobs | Work by the table | Here, 9 at a time | GitHub |
|---|---|---|---|---|---|
| `engine/my-3d2dge.js` | all 50 | 82 | 154 min | about 23 min | 14:10 to 23:56 (two runs) |
| any `src/emberdeep/*` (24-moves, 31-monsters, 46-mechanics-a, 93-playground) | 29 | 48 | 112 min | about 15 min | the same |
| `src/emberdeep/56-town.js` | the 29, `assets`, `package` | 50 | | | |
| `90-scenes.js`, `91-attract.js`, `91-reel.js` | and `package`, and the whole `ed-attract` | | about 123 min | | |
| `98-net.js` | and the whole `ed-net-sim` | | about 122 min | | |
| `tools/moves/x.mjs` alone | the 4 quick checks and `moves` | 15 | 25 min | 4.4 min | about 4.5 min |
| `DESIGN.md` alone | the 4 quick checks | 4 | | seconds | about 1 min |

The 29: version, syntax, quick, map, ed-words, ed-controls, ed-codex, ed-character, ed-moves, ed-playground, new-character, ed-tune, ed-scenes, ed-reel, ed-attract (quick), ed-party-sim, ed-party, memory, ed-clips,
determinism, replay, labs, quarter, catalogue, hub (quick), ed-hub, ed-net-sim (quick), ed-net-census, ed-net.

GitHub (`.github/workflows/tests.yml`): six shares, two jobs at a time; a pull request runs what its change calls for (`--changed --base HEAD^1`), a push to main runs all. The job named `tests` needs every share to pass **and** no built file in the pull request:
the job `built` fails on any of `dist examples index.html API-INDEX.md`. `built.yml` builds and commits those after each push to main.

### 2.2 Each suite, what it is for, its time

| Suite | Holds | Here | GitHub |
|---|---|---|---|
| version, syntax, quick, map | one version; Emberdeep's parts parse as one script; the repository's rules; the paths CLAUDE.md names | 2 s | 3 s |
| ed-words `--ids` | the lines files and the code agree | 1.2 s | 2 s |
| ed-tune | every knob inside its range, with words | 4 s | 4 s |
| ed-scenes | every depth 1 to 15 dressed, no unknown shape; 20 town details | 8 s | 9 s |
| ed-party-sim | one hero and 2 to 4 of them, no browser; the census; the keyboard's halves; every mechanic played | 43 to 149 s a part | 1:09 to 3:35 |
| ed-moves | the hero's moves, off against on | 205 s; a section 3 to 26 s | 4:50 |
| ed-character | each hero's entry, body, moves, menu, views, phone | 91 s; one hero 27 to 33 s | 1:39 |
| ed-codex | Codex's skills, and a keg in his hands | 30 s | 37 s |
| new-character | the two templates of a new hero | 53 s | 59 s |
| ed-reel | every clip and moment to its end | 56 to 70 s | 6:40 |
| ed-attract (quick) | the attract mode in Chromium | 155 s | 2:54 |
| ed-playground | the playground, 28 parts | 110 to 198 s a share, 7 shares | 2:30 to 4:28 a share |
| ed-hub | a 52in1 round by hand: ghosts, moments, the card | 51, 94, 124 s | 0:58, 1:39, 2:11 |
| ed-net-census | everything a shared world makes is filed | 236 and 24 s; `--secs 2`: 36 s | 7:16, 0:45 |
| ed-net-sim (quick) | whole copies on a poor network | 58 to 80 s | not read (whole 7:02 and 7:08) |
| ed-net | a shared world in Chromium | 138, 102, 49 s | 2:19, 1:57, 0:55 |
| hub (quick) | 52in1's own harness | 185 s | 3:04 (whole 14:34) |
| ed-party | split screens, the lobby, pads | 128, 77, 85 s | 6:21, 1:41, 1:41 |
| ed-controls | menus, bindings, pads, touch | 165 s, alone | 2:49 |
| quarter | the town | 78 s, 233 checks | 1:56 |
| determinism | the same page twice, pixel for pixel | 22 to 45 s | 43 s |
| replay, labs, memory, ed-clips, catalogue | recorded sessions; the labs; the frame in memory; captured clips; 52in1's checker | 105, 48, 9, 43, 2 s | 2:03, 1:54, 0:29, 0:43, 0:03 |
| the engine's own: contract, card, moves (11 parts), traversal, views, crowd, motion, players, standard, clips, mocap, modules, assets, kits, kits-node, phone, audio, hub-sim, kit3d, package | the bodies, the cards' examples, the kits | contract 15 s, card 5 s, a part of `moves` 35 to 112 s | contract 21 s, moves 0:46 to 2:58 a part |

`src/emberdeep/DESIGN.md:1330` still says the town's suite takes "about eight minutes". It takes 78 seconds.

## 3. What you must write or extend, by kind of change

### 3.1 The engine: a new action, option, pose, shape or fixture

There are 82 `E.ACTIONS`, 24 `E.MOVES`, 48 core `E.SHAPES`, 10 `E.REACTIONS`, 18 `E.GESTURES` and 20 `E.FIXTURES` today (ran).

| What you add | Write it down in | What fails without it |
|---|---|---|
| a public name | a doc comment above it | `quick-check.mjs:77`: "1 public name(s) have no description ... `Mover#testBow`" (ran) |
| an option of a body | one row of the card's table (`API.md`, Bodies) naming its section | nothing. A row that names what the engine lacks fails (`quick-check.mjs:97`) |
| a call written on the card | a line in `tools/card-test.mjs` (its header says so) | nothing notices a call with no line |
| the move | its own `tools/moves/<name>.mjs`, and its name in the list at the top of `tools/moves-test.mjs:3-23` | nothing: both are habits. The file is run by itself once it is there |
| a state key of the figure | a row at the **end** of `tools/figure-states.mjs` ("A new state key comes with its row here", `:2`) | nothing: `figure-same` cannot see a key that list has not (`tools/figure-same.mjs:10-11`). At the end, because `tools/moves/carry.mjs` takes pairs by place |
| a name for a body's `moves` list | `MOVER_MOVES` (`engine/my-3d2dge.js:12164`) or `PLAT_MOVES` (`:10419`), and a row of the table in `tools/moves/mass.mjs:184-212` | nothing: `mass.mjs` goes over the names of its own table |
| an entry of `E.ACTIONS` | nothing: it is on the playground's bench by itself (`93-playground.js:534`). If it needs a place or a thing: `ACT_PLACE` (`:553`), `ACT_NEEDS` (`:570`), `ACT_PROP` (`:574`), `ACT_WORDS` | `ed-playground-test.mjs:3374`: every action must move a joint .8 or turn the head .1 within a second and a half, or say what it needs |
| a hand-work action (`op...`) | the list `HANDS` in `ed-playground-test.mjs:3376` | nothing |
| a shape | its parts seen from some view | `assets-test.mjs:49-60`: every shape, every part from the isometric or the three-quarter view (the candle's wick had to be made thicker, #499) |

What must stay as it is:

- **Behind a switch.** Asked for nothing, the body and the figure are what they were, bit for bit. `node tools/figure-same.mjs` compares with the engine where your branch left main (27 s, ran). `docs/HANDOFF-MOVES.md:86-143` is the owner's rule.
- **A pose leaves `hand()` and `tip()` alone in a blow, an aim and a cast**: skills fire from them (`tools/moves/poses.mjs`, 4).
- **Order.** `ed-playground-test.mjs:2149` expects `getUp` to be the entry after `roll`. Do not put a new action between them.
- `tools/contract-test.mjs:815-818` pins the hop down's length, .34 s.
- No private `_name` of the engine in a game (`quick-check.mjs:67`: "`uses the engine's private _opFree`", ran). It knows the names the engine has: a private name that does not exist passes (ran).
- No line of a doc over 400 characters, no file named that is not there, no binary (`quick-check.mjs:43,119,126`).

### 3.2 The playground: a new station

What #499 (candle, hearth) and #503 (a knock) touched, eight files each: the card, the engine, `tools/moves/<name>.mjs`, `tools/moves-test.mjs`, `93-playground.js`, its lines file, `ed-playground-test.mjs`, the plan's progress line.

1. **The thing**, in the ground it stands in. A ground answers the calls listed at `93-playground.js:1893-1919`: `enter`, `reset(id)`, `step`, `usable`, `use`, `info`. A fixture is one line:
   `cs.pump = map.fixture('pump', ...CM.pump, 0, { facing: Math.PI }); useHow.set(cs.pump, { kind: 'fixture', range: 21, id: 'pump' });` (`:2887`).
2. **Three rows**: `YARD_SIGNS` (`:3035`, `[x, y, height, id, reach]`), `YARD_SPOTS` (`:3059`, `[x, y, z, facing]`), and its count of how-to lines in `HOWTO.yard` (`:1101`). On the course: `SIDE_SPOTS` (`:1348`) and the pinned list of eight names (`ed-playground-test.mjs:1795`).
3. **Its words**, in `93-playground.lines.json`, each with a note: `playground.sign.<id>` (the signs have a `max` of 24), `playground.howto.yard.<id>.1` and on, `playground.prompt.<what>`. **Nothing fails without them** (ran: he reads `playground.howto.yard.salute.1` on the screen).
4. **Its check**: a case in part 27 (`ed-playground-test.mjs:2851`) and a sentence in the header; or on the virtual clock as part 28 (section 6.2).
5. `ed-party-sim.mjs:105` pins the file's literals: 5 `ED.hero`, 8 `game.input`, **comments included**. Raise the count, it is player 1's file.

Part 26 (`:2798`) runs the yard's circuit whole with each hero, so a thing placed on that way fails it.

### 3.3 Emberdeep's hero: a new move

He is no `E.Mover`. A move is a pose (keys in his rig state) or an action of the game's own (`startAction(h, { name: 'MOV_...' })`, `24-moves.js:460, 641, 777, 1011, 1050, 1089`). The engine's own actions can drive him: the landing roll is
`new E.Action('roll', { body: h, dir, dist: 34, map: ED.L.map, speed: 1.4 })` (`:1088`).

| Step | Where | What holds it |
|---|---|---|
| Off, it does nothing. On, it sets `MOV.applied = true` at the first step it changes play, draws no random number before that, and places nothing under `MOV.noPlace` | `24-moves.js:112, 128` | `ed-moves-test.mjs:105-133`, **inert**: 600 steps of the autopilot at depths 1 to 15 with each hero, off and on: the same draws, the same places of him and every foe, until `applied` |
| It takes `h`, never `ED.hero`; its input `heroInput(h)`, its prompt `heroPrompt(h, '{key:interact} ' + TX(..), TX(verb), fn)` | `19-heroes.js:48, 155` | `ed-party-sim.mjs:82` pins that file's literals: a new one is named by its line (ran) |
| A listener of `hurt`, `heroDie`, `heroFall`, `heroRaise`, `heroLevel`, `dodge`, `perfectDodge`, `potion`, `gold`, `pickup` reads the event's hero | | `ed-party-sim.mjs:137-141` (ran) |
| `MOV.stage('<name>')` puts him where it shows and starts it | `24-moves.js:137` | nothing; every test and every strip needs it |
| A pose has a row in `CHAR_STATES` | `18-characters.js:126` | `checkRig` (`:153`): **every** hero's body must move a joint by more than 1, swimming sinks the hips 3, a hang or a rope keeps the hands within 3 and the hips 8 under them |
| and an answer in every body: `E.Humanoid`, `21-codex.js`, `22-char-dan.js`, and the two templates in `tools/new-character.mjs:99-138` | | `ed-character` and `new-character` fail: "salute: the body stands as it does at idle: a move it ignores" (ran) |
| A row of the gallery's POSES reel, its fifth item `true` | `92-gallery.js:63, 157` | `ed-moves-test.mjs:357` pins **fifteen** more rows with the moves on than off |
| A lively key (one shown while he idles) | the list `KEYS`, `ed-moves-test.mjs:102` | inert reads it: with the moves off none may be in his state |
| A ghost of him wears it | a number, a word or a yes travels by itself (`98-hub.js:291-294`). An array or an object does not: a code in `MOV_ghost` (`24-moves.js:346`), its keys in `MOV_GHOSTED` (`:358`), back in `MOV_unghost` (`:362`). Codes 1 to 8 are taken | `ed-hub-test.mjs:552-580`; a frame stays under 600 B, 200 on average (`:457`) |
| A press travels in a shared world | `NET_ACTS` (`98-net.js:37`) has the six slots, dodge, potion, interact, labels. An action that takes a slot's press names itself at `:253` and `:651`; what is drawn in his hands at `:854-855` | `ed-net-test.mjs:228-241` lifts a keg and swings a rope on both copies |
| The autopilot does it, or never does | `93-autopilot.js:110, 245, 254` | balance runs change if it does; `ed-party-sim` needs it to leave depths 1 to 3 |
| The act's name in the character test | the map `act` in `ed-character-test.mjs:265`, its stage at `:261` | the void's moves: 20 steps at least, ends on open floor, hands within 3 |
| A section of its own | `ed-moves-test.mjs`, its line at `:864-872` and in the header | |

**There is no pad button free, and hardly a key.** "The game has no jump (✕ is the dodge) and no pad button free" (`docs/HANDOFF-MOVES.md:198-199`). A new action in `INPUT` must have a key in the right half (`PTY_RIGHT`, `19-heroes.js:185`), clash in neither half, and raise the count of 46 in
`ed-party-sim.mjs:620` (ran: "INPUT has 47 actions (the halves name each ...)"). To be bound on the Controls screen it needs a row in `CONTROL_ACTIONS` (`61-controls.js:6`). The use key by what he stands at, or a skill's press, needs none of that.

### 3.4 A mechanic, and a kind of thing

The spec is `45-mechanics-core.js:1-21`; the reference is `powder` (`:37`). What to file:

- **Its words** as lines: `mech.<id>.name, title, adj, noun, tip, brief`, and `lure, act, move, zone` where they fit.
- **Its depth**: `PLAN` (`50-levels-core.js:11`), or let the composed depths take it up (every `def('mechanics')` joins the combinations by itself, `:85-107`).
- **The shared world** (`src/emberdeep/DESIGN.md:1066` onward): `NET_MECH` (`98-net.js:477`, `{}` where it only moves a hero and draws), `NET_THING` for each kind it puts in `L.things` (`:441`), and an effect made with `addFx` or `FX.visual` in a function named in `NET_MAKERS` (`:78`).
  `ed-net-census` lists what is missing (ran, all three lists).
- **A stream of its own.** What `place(L0, R)` draws from the level's `R` moves everything placed after it. `MOV_place` takes `RNG('emberdeep:moves:' + seed)` (`24-moves.js:902`), and `?mechs=` gives an added one a stream of its own (`46-mechanics-a.js:248`).
- **A clip or a moment** if the depth is to be shown (3.7).

What runs over every mechanic by itself: `ed-party-sim.mjs:578-605` plays each one 12 seconds at depth 2 with a second hero who comes in the middle. It must be in the depth, throw nothing, make no `NaN`, and leave nothing on a hero once in town (`MECH_KEYS`, `:577`: a field you set on a hero belongs there).
**No suite asks whether it does what its tip says.** Of the fifteen only what the hero's moves use is held to a rule: kegs (`ed-moves` carry), canals (swim), ropes and zip lines (lines), pads (roll), lips (ledge). Section 6.4 is a test to start from.

The bot must get past it: with 2, 3 and 4 heroes the autopilot leaves each of depths 1 to 3 within 240 seconds (`ed-party-sim.mjs:275-287`). A gate that needs a lever pulled fails there unless `93-autopilot.js` learns it.

### 3.5 A monster

`def('archetypes', id, {...})` (`30-monsters-core.js:3-15`) and two lines, its name and the name's note. **That is all it needs** when its body is one of the engine's (ran: a `ghoul` in every depth's pool passed words, reel, scenes, tune, the party's walk, the census, the shared world's bestiary, Codex, inert and carry).

- The gallery's bestiary has it by itself (`92-gallery.js:153`), and so do `ed-net-census` (`tools/hub-page.mjs:211`) and `ed-net-test.mjs:221`, which holds each kind to within 8 of where the host has it.
- A drawing that reads more than its place, life, swing and `rigState` names those fields: `net: ['ai.charge']` in its `def()`, or `{ read, put }`, and `netStep` (`98-net.js:323-332`).
- With no `themes` it joins every depth from `minDepth - 1` (`50-levels-core.js:58-65`), so every pack changes. The clips and moments still pass.
- `ed-tune-test.mjs` uses the husk's 30 life (`:52, 72`) and the skeleton's 24 (`:99`). Leave those numbers.

### 3.6 The town

`tools/quarter-test.mjs` pins the most: 64 x 40 cells (`:98`), the archway's two pillars at the old east wall, **exactly 7 townsfolk** (`:110`), each one's round walked whole in six minutes (`:111`), every body inside the old 48 x 40 (`:113`), the archway, the lane and each door's step reached from the plaza,
at each door the prompt "Enter the ..." (`:137`), at least 20 solid things in the quarter, each on a cell of its own, none on a wall, the lane or before a door (`:153-154`), and the town built twice the same.

Others: `ed-scenes-test.mjs:21` (20 details from the store at least), `assets-test.mjs:407-409` (a shape named in `53-scenes.js` or `56-town.js` is in the cut set, and one in the set is named), `ed-reel` (the Lantern Quarter's walk: 400 units and three townsfolk within 140, `:219`),
`replay-test` case 12 (a session recorded in the museum), `package` (a cover is taken in the museum), `ed-controls` (a town conversation pauses the game).

### 3.7 Levels, clips, moments, a sixteenth depth

- `recipe(depth, visit)` seeds `'emberdeep:' + ED.seedTag + depth + ':' + visit` (`50-levels-core.js:32-36`). To choose visit k in a test: `h.visits[d] = k - 1; __ed.descend(d)`.
- **Clips** (`91-reel.js:4-60` is the manual): 12 at least, 15 to 32 s, each starting the same from four pasts, he moves 200, a fight has 3 kills or 30% of a boss. Some have a bar of their own (`ed-reel-test.mjs:219-230`): the Powder Vaults two kegs lit and one thrown, the aqueduct 1.5 s swum and ten arcs,
  the bridges a rope for 1 s and a lip for .8 s, the spires a launch, a roll and a line.
- **Moments**: the head's `hub:moment` tag and the line `moment.<id>.goal` are the same words; stands with no foe within 190 and 96 apart (`:107-112`); the autopilot wins at seed 1, a hero left alone loses. `node tools/ed-reel-test.mjs --measure --seeds 12 --moments-only <id>` gives TUNING.md's table.
  The aqueduct's moment is the 11th visit (`91-reel.js:597`), the spire lines' the 19th (`:721`).
- **A clip that changed** can move a cover: "When a clip changes, read its frames again and choose its second anew" (`tools/package.mjs:22`).
- **Fixed places in `ed-moves`**: the one-lane bridge among depth 3's first 8 visits (`:266-277`), the canal of depth 14's first visit (`:592`), the kegs of depth 1's first.
  "21 of the first 30 visits have a rope" (`:775`) is a count and held when every seed moved.
- **A sixteenth planned depth** breaks nothing (ran), but three suites say 15 by hand and will not look at it: `ed-scenes-test.mjs:23`, `tools/hub-page.mjs:209` (the census), and `ed-reel-test.mjs:265` (which refuses a clip at depth 16). Change the three with it.

### 3.8 Words and numbers

- Every word a player sees is a line of the part's `.lines.json` with a note (`src/emberdeep/DESIGN.md:67-191`). `ed-words --ids` holds: every id in the code is a line, every line is used, plural forms have `one` and `other`, `{key:x}` is an action of `INPUT` or of a constant named `..._INPUT` or `..._KEYS`, a `max` is no narrower than the English (`tools/ed-words.mjs:10-29`).
- Run `node tools/ed-words.mjs --strict --files <part>` as well: no suite does. Today 19 pieces of English are left on purpose or by oversight, 13 in `93-playground.js` (its shapes' `about` texts) and 6 in `92-gallery.js` (ran).
- A number a designer may change is a `knob(...)` in `01-tune.js:24` with `about` and `where` (`src/emberdeep/TUNING.md:578-584`). `ed-tune-test.mjs:36` needs 60 at least, each default inside its range.

## 4. Mistakes and additions I tried, and what caught them

Each is a patch (`S/patches/`), built and run, then taken back.

| Tried | Caught by | Not caught by |
|---|---|---|
| `e1` a pose: a `CHAR_STATES` row and a POSES row, no body answers it, no words | `ed-character`, `new-character` ("a move it ignores"), `ed-moves` lively (the fifteen) | `ed-words --ids`, `ed-syntax`, `ed-codex` |
| `e3` a new action in `INPUT` | `ed-party-sim --only halves`: 47 actions, and the keys it clashes with | words, census |
| `e4` a literal `ED.hero` and a `dodge` listener that names no hero, in `24-moves.js` | `ed-party-sim --only census`, each line named, in .1 s | |
| `e5` a mechanic with a thing, an effect by no maker, English text | `ed-net-census`: all three lists | `ed-words --ids`; `ed-party-sim --only mechs` passes |
| `e6` an engine action and its method, undocumented | `quick-check` | contract (Node), `moves act mover-rap`, `figure-same`. It came on the playground's bench by itself |
| `e7` a private name of the engine in the playground | `quick-check` (`boundary`), when the engine has that name | when it has not |
| `e8` one more `Math.random` every step | nothing: the whole of `ed-reel` passes | |
| `e9` his run 84 to 88 | nothing: the whole of `ed-reel` passes | |
| `e10` a new monster in every depth's pool, its name and note written | nothing: words, reel, scenes, tune, party alone and of 2, census, bestiary, Codex, inert, carry all pass | |
| `e11` every depth's seed another | `ed-reel` (the Powder Vaults' clip lit one keg, not two); `ed-moves` carry (6 of 50), lively (3 of 51: no one-lane bridge in 8 visits), swim (6 of 50) | scenes, tune, party, knock, lines, ledge, roll, casts, inert, character, determinism, all the moments |
| `e12` a station with a sign, a spot, a count of how-tos and no words | nothing | `ed-words --ids`; I saw the ids on the page |
| `e13` a sixteenth planned depth with a new mechanic, not filed in `NET_MECH` | nothing | the census too: it stops at depth 15 |

What `e8` to `e11` say: the clips and moments are sturdier than their fixed visits suggest. Shifted dice, a faster hero and new monsters leave them standing. If you change how a level is **built**, expect to look again at `ed-moves` carry, lively and swim and at the first clip.

## 5. What passes every suite and is still wrong

1. **A missing word.** An id built from a pattern (`'playground.howto.yard.' + id + '.' + n`, `'gallery.pose.' + id + '.name'`) is never missed: the pattern matches other lines. The player reads the id. Look at the picture, or read `__ed.PG.howto(id)`.
2. **English in the code.** Only `ed-words --strict` sees it, and no suite runs that.
3. **A test that ran nothing.** `ed-moves-test.mjs --only` takes **one** name. `--only carry,swim`, or a misspelled one, prints "ed-moves: all passed" and exits 0 in under a second (ran). So do `ed-party-sim.mjs --only nonsense` ("ok (0 s)") and `ed-net-test.mjs --only 99` ("all passed (0 s)").
   Look at the time. `ed-playground-test`, `ed-reel-test` and `moves-test` refuse a name they do not have. `ed-character-test`, `determinism-test` and `hub-sim` ignore one and run everything.
4. **A mechanic that is only decoration** (3.4).
5. **Anything past depth 15** (3.7).
6. **How it looks.** Nothing judges a pose but `checkRig`'s "a joint moved more than 1". The rule is the owner's: strips at the game's own pixels, in the four views (`docs/HANDOFF-MOVES.md:119-122`).

## 6. Tests to copy

All four were run against the current build and pass. The files are in `S/ex/`. The first goes into `tools/moves/`, the others into `tools/`.

### 6.1 An engine action (.2 s, no browser, no build)

After `tools/moves/mover-rap.mjs`, which is the pattern of all 101 files there: the engine loaded in Node, a map, a body, its figure, stepped 120 times a second. Hold: off by default, the beats in order, the hand on the thing, no leap, limbs whole, the refusals, a hit ends it, the same run twice.

```js
// <The move> (engine/my-3d2dge.js: E.Mover's rap, section 24's A KNOCK): what it holds, a line a case. (tools/moves/<name>.mjs)
//   1. asked for nothing, it is what it was   2. done: its beats in order, its hand where it goes, no joint leaping, every limb as long as it is
//   3. when not   4. a hit ends it; the same run twice
// Usage: node tools/moves/mover-example.mjs   (needs no build and no browser). Exit code 1 on failure.
import { load } from '../engine-lib.mjs';

const warns = [], E = load({ modules: [], console: { log() {}, warn: (...a) => warns.push(a.join(' ')), error: (...a) => warns.push(a.join(' ')) } });
const problems = [], check = (name, ok, detail) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}${detail !== undefined && detail !== '' ? ': ' + detail : ''}`); if (!ok) problems.push(name + (detail ? ': ' + detail : '')); };
const DT = 1 / 120, PI = Math.PI, dist = (a, b) => Math.hypot(...a.map((v, i) => v - b[i]));
const K = ['hipC', 'shC', 'head', 'hipL', 'hipR', 'kneeL', 'kneeR', 'footL', 'footR', 'shL', 'shR', 'elbowL', 'elbowR', 'handL', 'handR'], LIMBS = o => [['shL', 'elbowL', o.armUpper], ['elbowL', 'handL', o.armLower], ['shR', 'elbowR', o.armUpper], ['elbowR', 'handR', o.armLower], ['hipL', 'kneeL', o.legUpper], ['kneeL', 'footL', o.legLower], ['hipR', 'kneeR', o.legUpper], ['kneeR', 'footR', o.legLower]];
/** a map with what the move needs, a body before it, its figure; step(n, ctl): n steps of the engine's own 120 a second, each logged */
function yard(o = {}) {
  const map = new E.TileMap({ rows: Array(30).fill('.'.repeat(40)) }), D = map.fixture('door', 192, 200, 0, { facing: PI / 2 }), m = new E.Mover({ x: 199, y: 210, r: 5, facing: -PI / 2, ...o }), rig = new E.Humanoid({ seed: 7 });
  const S = { map, D, m, rig, log: [], leap: 0, limb: 0 }; let was = null;
  S.step = (n = 1, c = {}) => { for (let i = 0; i < n; i++) { D.update(DT, [m]); m.update(DT, map, c); const s = m.rigState({ frame: true }); rig.update(DT, s);
    const now = K.map(k => rig.J[k].slice()); if (was) S.leap = Math.max(S.leap, ...now.map((p, j) => dist(p, was[j]))); was = now; for (const [a, b, L] of LIMBS(rig.o)) S.limb = Math.max(S.limb, dist(rig.J[a], rig.J[b]) - L);
    S.log.push({ a: m.action && m.action.name, beat: m.action && m.action.beat, s, L: rig.hand('L'), R: rig.hand('R'), x: m.x, y: m.y }); } return S; };
  return S.step(10);
}
console.log('1. asked for nothing, it is what it was');
{ const S = yard().step(60); check('no word of it in its state', !S.log.some(e => e.a === 'rap') && !('rap' in S.m.rigState())); }
console.log('2. done');
{ const S = yard(), seen = [], A = S.m.rap(S.D, { on: { rap1: () => seen.push('rap1'), back: () => seen.push('back') } }); S.leap = 0; S.step(200);
  const beats = [...new Set(S.log.filter(e => e.a === 'rap').map(e => e.beat))], near = Math.min(...S.log.filter(e => e.s.handL > .5 || e.s.handR > .5).map(e => Math.abs((e.s.handL > .5 ? e.L : e.R)[1] - 200.5)));
  check('its beats, in order, each told once', !!A && beats.join() === 'reach,rap1,rap2,rap3,back' && seen.join() === 'rap1,back', beats.join(' '));
  check('its hand is on the thing', near < 2.5, near.toFixed(2)); check('no joint leaps, no limb is longer than it is', S.leap < 3 && S.limb < .4, `${S.leap.toFixed(2)} in a step, ${S.limb.toFixed(2)} over`); }
console.log('3. when not');
{ const F = yard({ y: 240 }), J = yard(); check('too far off: null', F.m.rap(F.D) === null); J.m.vz = 200; J.m.onGround = false; J.step(3); check('in the air: null', J.m.rap(J.D) === null); }
console.log('4. a hit, and the same run twice');
{ const S = yard(); S.m.rap(S.D); S.step(20); S.m.knock(130, 0, { from: [S.m.x, S.m.y - 20] }); S.step(2); check('a hit ends it', !S.m.action || S.m.action.name !== 'rap');
  const run = () => { const T = yard(); T.m.rap(T.D); T.step(150); return T.log.map(e => [e.x, e.y, e.L[0], e.R[1]].map(v => v.toFixed(4)).join()).join(' '); }; check('the same run twice', run() === run()); }
if (warns.length) check('the engine said nothing in the console', false, warns.slice(0, 3).join(' | '));
console.log(problems.length ? `\n${problems.length} failed` : '\nall passed');
process.exit(problems.length ? 1 : 0);
```

For a move behind an option add the other default: the same body without the option, the same input, the same state keys. `node tools/moves/<name>.mjs` runs one, `node tools/moves-test.mjs <name> act snap` a few.

### 6.2 A station of the playground (1.2 to 1.9 s, Chromium on a virtual clock)

After `film()` in `ed-playground-test.mjs:3313-3320`. Part 28 works this way. Most of the parts before it play in real time, and a share of them takes 145 to 198 s. On the virtual clock a loaded machine gives the same numbers.

```js
// One station of the playground held to its move, on a virtual clock (tools/filmstrip.mjs's repeatable: the same numbers on any machine,
// however busy). The film() of tools/ed-playground-test.mjs, part 28. node tools/build.mjs first. Usage: node tools/ed-station-example.mjs
import { chromium } from './browser.mjs';
import { repeatable } from './filmstrip.mjs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const url = pathToFileURL(resolve('examples/emberdeep.html')).href, browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined }), problems = [];
const check = (ok, what) => { if (!ok) problems.push(what); console.log((ok ? '  ok   ' : '  FAIL ') + what); };
/** a page of its own at an address of the playground, its clock virtual, go(arg) run in it a second and a half in; -> what go answers */
async function film(hash, go, arg, query = '', into = 90) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 } }), p = await ctx.newPage();
  p.on('pageerror', e => problems.push('page error (' + hash + '): ' + e.message)); p.on('console', m => { if (m.type() === 'error' || (m.type() === 'warning' && /^(my-3D2dge|EMBERDEEP):/.test(m.text()) && !/sound is off/.test(m.text()))) problems.push(m.type() + ' (' + hash + '): ' + m.text().slice(0, 300)); });
  await p.addInitScript(repeatable, [1, 60]); await p.goto(url + query + '#' + hash); await p.waitForFunction(() => window.My3D2dge && My3D2dge.current && window.__ed && __ed.PG, null, { timeout: 60000, polling: 50 });
  await p.evaluate(n => __film.tick(n), into);
  try { return await p.evaluate(go, arg); } catch (e) { problems.push(hash + ' threw: ' + e.message.slice(0, 300)); return null; } finally { await ctx.close(); }
}
const R = await film('playground/yard/wanderer/new/hearth', () => {
  const P = __ed.PG, G = __ed.game, I = G.input, m = P.inYard.mover, F = P.ground('cottage').hearth, spot = P.spots.hearth, R = { at: Math.hypot(m.x - spot[0], m.y - spot[1]), sign: P.station, how: P.howto('hearth'), hand: 99 };
  const until = (f, n = 300) => { for (let i = 0; i < n; i++) { __film.tick(1); if (m.doing && m.doing.name === 'opPress') { const s = m.rigState({ frame: true }); if (s.handL > .5 || s.handR > .5) R.hand = Math.min(R.hand, P.inYard.rig.hand(s.handL > .5 ? 'L' : 'R')[2] - m.z); } if (f()) return i / 60; } return null; };
  I.hold('move', G.view.groundDirToScreen(0, -1)); R.walk = until(() => P.prompt === 'light_fire'); I.hold('move', false);   // (north over the ground, in whatever view)
  I.tap('interact'); R.lit = until(() => F.on); until(() => !m.doing); R.next = P.prompt; I.tap('interact'); R.out = until(() => !F.on); return R; });
check(R.at < 2 && R.sign === 'hearth' && R.how.length === 2 && R.how.every(l => l.length > 12 && !/playground\.|\{key/.test(l)), `at its address he stands at its reset point, its sign and its how-to there (${R.how[0]})`);
check(R.walk !== null && R.lit !== null && R.hand < 7 && R.next === 'out_fire' && R.out !== null, `walked up to it, the use key lights it by a hand down to its logs (${R.hand.toFixed(1)} up), and again puts it out`);
await browser.close(); console.log(problems.length ? `FAILED:\n  ${problems.join('\n  ')}` : 'all passed'); process.exit(problems.length ? 1 : 0);
```

Inside `ed-playground-test.mjs` the same case is `await film('playground/yard/wanderer/new/<id>', () => {...})` with `__see.tick(1)`, and `films([...])` runs four at a time (`:3322`). The older way, in real time, is `:3096-3106` (the knock) and `:3032-3041` (the pump).

### 6.3 A move of Emberdeep's hero (6 s for three heroes, no browser)

After `ed-moves-test.mjs:105-133` (inert) and `ed-character-test.mjs:260-290` (the void). Needs the move's name in `MOV.stage`.

```js
// One action of the hero's, held to what any action of his owes, for each hero, with no browser (tools/page.mjs). node tools/build.mjs first.
//   1. inert: the autopilot plays 600 steps of a depth twice from one seed, with the moves off (MOV.off) and on: the same draws of Math.random and
//      the same places at every step until MOV.applied turns true (tools/ed-moves-test.mjs, inert)
//   2. the action: staged (MOV.stage), it starts, every joint stays a number, nothing hurts him on it, and it ends on open floor, on his feet
// Usage: node tools/ed-act-example.mjs [ledge] [--depth 3]
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { open } from './page.mjs';

const args = process.argv.slice(2), NAME = args.find(a => !/^(--|\d)/.test(a)) || 'ledge', DEPTH = args.includes('--depth') ? +args[args.indexOf('--depth') + 1] : 3, FILE = join(dirname(fileURLToPath(import.meta.url)), '..', 'examples/emberdeep.html');
let fails = 0; const ok = (c, msg) => { if (!c) fails++; console.log((c ? '  ok   ' : '  FAIL ') + msg); };
const settle = () => new Promise(r => setImmediate(r));
async function page(hash, search = '') {
  const p = open(FILE, { hash, search, before: w => vm.runInContext(`{ let s = 1; window.__rn = 0; Math.random = () => { window.__rn++; s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }`, w) }), X = p.window.__ed;
  for (let i = 0; i < 200 && !(X.game.sceneName && X.ED.mode); i++) { p.tick(); await null; }
  await settle();
  return { X, ED: X.ED, draws: () => p.window.__rn, errs: () => [...p.errors, ...X.game.errors.map(e => e.where + ': ' + e.message)],
    async step(k, each) { for (let i = 0; i < k; i++) { X.game.hitstop = 0; X.game.advance(1 / 60); p.clock(1000 / 60); if (each && each(i) === false) break; if (i % 30 === 29) await null; } await settle(); } };
}
for (const c of ['wanderer', 'codex', 'dan']) {
  const run = async off => { const P = await page('#depth-' + DEPTH, '?character=' + c), rec = []; let at = -1; P.X.MOV.off = off; P.X.MOV.noPlace = true; await P.step(2); P.X.bot(true);
    await P.step(600, i => { const h = P.ED.hero; if (at < 0 && P.X.MOV.applied) at = i; rec.push([P.draws(), h.x, h.y, h.hp, ...P.ED.foes.map(m => m.x + ',' + m.y)].join(' ')); }); return { rec, at }; };
  const a = await run(true), b = await run(false), n = b.at < 0 ? a.rec.length : b.at, d = a.rec.findIndex((r, i) => i < n && r !== b.rec[i]); ok(d < 0, `${c}: inert: the same ${n} steps with the moves off and on${d < 0 ? '' : ' (apart at step ' + d + ')'}`);
  const P = await page('#depth-' + DEPTH, '?character=' + c), { X, ED } = P; await P.step(120); const h = ED.hero; ED.foes.length = 0; X.DEV.god = false; h.hp = h.maxHp; const began = X.MOV.stage(NAME), name = h.act && h.act.name; let bad = null, steps = 0;
  await P.step(300, () => { for (const k in h.rig.J) if (h.rig.J[k] && !h.rig.J[k].every(Number.isFinite)) bad = bad || k; if (!h.act) return false; steps++; });
  ok(began && steps > 10 && !h.act && h.z === 0 && X.botWalkable(ED.L, h.x, h.y) && h.hp === h.maxHp, `${c}: ${name}: ${(steps / 60).toFixed(2)} s, ends on his feet on open floor, unhurt`);
  ok(!bad && !P.errs().length, `${c}: every joint a number, no error${bad ? ' (' + bad + ')' : ''}${P.errs().slice(0, 2).join(' | ')}`);
}
console.log(fails ? `FAILED: ${fails}` : 'all passed'); process.exit(fails ? 1 : 0);
```

It is a first look. The checks that count go into `ed-moves-test.mjs`: `open(hash, { query })` (`:82-100`) gives a page whose `__step(n, each)` runs steps of a 60th, and the knock (`:362-392`) shows the pattern: run it with the moves on, off, and with less motion asked for, and compare.

### 6.4 A mechanic (3 s, no browser)

There is no suite like it today, so this one is new, built on `tools/page.mjs` as `ed-reel-test` and `ed-party-sim` are. It asks the three things nothing asks: it is where it should be, its rule happens, and it can be added to any other depth.

```js
// A mechanic held to its rule, with no browser (tools/page.mjs): the built Emberdeep in a stand-in page, Math.random seeded, the game
// stepped by hand. node tools/build.mjs first. Usage: node tools/ed-mech-example.mjs
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { open } from './page.mjs';

const FILE = join(dirname(fileURLToPath(import.meta.url)), '..', 'examples/emberdeep.html'), STEP = 1 / 120;
let fails = 0; const ok = (c, msg) => { if (!c) fails++; console.log((c ? '  ok   ' : '  FAIL ') + msg); };
const settle = () => new Promise(r => setImmediate(r));
/** the page at a hash, booted, Math.random seeded: { X: __ed, ED, step(k, each), errs() } */
async function page(hash, search = '', seed = 1) {
  const p = open(FILE, { hash, search, before: w => vm.runInContext(`{ let s = ${seed} >>> 0; Math.random = () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }`, w) }), X = p.window.__ed; let n = 0;
  for (let i = 0; i < 200 && !(X.game.sceneName && X.ED.mode); i++) { p.tick(); await null; }
  await settle();
  return { X, ED: X.ED, errs: () => [...p.errors, ...X.game.errors.map(e => e.where + ': ' + e.message)],
    async step(k, each) { for (let i = 0; i < k; i++) { X.game.advance(STEP, ++n % 8 ? undefined : { draw: true }); p.clock(1000 * STEP); if (each && each(i) === false) break; if (i % 30 === 29) await null; } await settle(); } };
}

console.log('powder: its kegs');
{ // the depth has it, and every keg stands where a keg may
  const P = await page('#depth-1'), { X, ED } = P; await P.step(240); const h = ED.hero, L = ED.L; X.DEV.god = true; ED.foes.length = 0;
  const kegs = () => L.things.filter(t => t.kind === 'keg' && !t.dead); ok(L.mechs.includes('powder') && kegs().length >= 10 && kegs().every(k => X.botWalkable(L, k.x, k.y)), `${kegs().length} kegs in depth 1, each on open floor`);
  // the rule: struck, a keg is lit, and blows .35 s later, once, taking the husk beside it
  const k = kegs().sort((a, b) => Math.hypot(a.x - h.x, a.y - h.y) - Math.hypot(b.x - h.x, b.y - h.y))[0], m = X.spawnMonster('husk', k.x + 14, k.y, { instant: true }); Object.assign(m, { spawnT: 0, hp: 1e6, maxHp: 1e6, speed: 0 }); m.ai.aware = false;
  let blast = 0; X.BUS.on('hit', e => { if (e.tgt === m && (e.hit.tags || []).includes('blast')) blast++; }); k.onHit({ src: h, tags: [] }); let at = -1; await P.step(120, i => { if (k.dead) { at = i + 1; return false; } }); await P.step(6);
  ok(Math.abs(at / 120 - .35) < .02 && blast === 1, `struck, it blows ${(at / 120).toFixed(2)} s later and takes the husk beside it once (${blast})`); ok(!P.errs().length, 'no error' + P.errs().slice(0, 2).map(e => ': ' + e).join('')); }
{ // the same visit builds the same, and in any other theme and layout it still places its things (?mechs adds it to a depth)
  const things = async (hash, search) => { const P = await page(hash, search); await P.step(30); return P.ED.L.things.filter(t => t.kind === 'keg').map(t => [t.x | 0, t.y | 0].join()).sort().join(' '); }, a = await things('#depth-1', ''), b = await things('#depth-1', ''); ok(a === b && a.length > 0, 'the same visit builds the same');
  const n = []; for (const d of [3, 6, 11, 14]) n.push((await things('#depth-' + d, '?mechs=powder')).split(' ').filter(Boolean).length); ok(n.every(v => v > 0), `added to depths 3, 6, 11 and 14 it places its own there too (${n.join(', ')})`); }
console.log(fails ? `FAILED: ${fails}` : 'all passed'); process.exit(fails ? 1 : 0);
```

`__ed` has what such a test needs: `ED`, `REG`, `BUS`, `spawnMonster`, `dealDamage`, `descend`, `botWalkable`, `bot`, `DEV`, `TUNE`, `tuneSet`. `ED.L.things` holds the things, `ED.L.rec` the recipe. `BUS.on('hit', e => ...)` hears every blow.

## 7. How to see it

### 7.1 Sizes

The game draws into a small buffer: 427 x 240 in a window of 1280 x 720, three screen pixels to one. So `--scale 1` is the game's own pixels, what `HANDOFF-MOVES` calls real size, and `--scale 3` is the size on that window. Judge a pose at 1, look for a broken joint at 3.

### 7.2 Commands that worked today

Run from the repository's root after `node tools/build.mjs` (7 s). On a clean main the committed pages are already built. Each took 1 to 3.5 s on a quiet machine. I ran the whole of this section once more as it is printed here, on a busy one: 28 runs, 98 s, no error.

A move in a depth, staged:

```
node tools/filmstrip.mjs "examples/emberdeep.html#depth-3" --seed 1 --cols 8 --scale 3 --crop 130,40,150,150 --out ledge.png \
  --steps "wait:3500 | eval:{ const e = __ed; e.ED.foes.length = 0; e.UI.hideHud = true; e.UI.cardT = 0; if (!e.MOV.stage('ledge', [0, 1])) throw new Error('no lip here'); } | rec:16:6 | wait:1700"
```

`[0, 1]` is the side the drop is on (south): only there does the whole body show as he hangs. With no side he hangs beside a bridge that hides his legs. `MOV.stage` has `teeter pant knock carry throw swim ledge letgo rope cable roll`. Depths: kegs 1, lips and ropes 3, lines and pads 13, canals 14.

A station, the button pressed at the right place (a hook reads his place each step):

```
node tools/filmstrip.mjs "examples/emberdeep.html#playground/yard/wanderer/new/vault" --seed 1 --cols 9 --scale 2 --crop 150,50,130,120 --out vault.png \
  --steps "wait:3500 | eval:{ const g = __ed.game, m = () => __ed.PG.inYard.mover; __ed.UI.hideHud = true; g.input.hold('move', g.view.groundDirToScreen(0, -1)); const off = g.hook('step', () => { if (m().y - 288 < 16) { off(); g.input.tap('jump'); } }); } | wait:200 | rec:18:2 | wait:900"
```

The same station in the four views is four runs, `?view=iso`, `threequarter`, `topdown`, `brawler` before the `#`:

```
for v in iso threequarter topdown brawler; do node tools/filmstrip.mjs "examples/emberdeep.html?view=$v#playground/yard/wanderer/new/kerb" --seed 1 --cols 10 --scale 1 --crop 150,60,130,120 --out kerb-$v.png \
  --steps "wait:3500 | eval:{ const g = __ed.game; __ed.UI.hideHud = true; g.input.hold('sprint', true); g.input.hold('move', g.view.groundDirToScreen(1, 0)); } | rec:20:4 | wait:1500"; done
```

or the four at once on one screen, with the skeleton drawn over him, by the playground's own tools (`PG.tool('views')`, `PG.tool('bones')`) and any action by its name:

```
node tools/filmstrip.mjs "examples/emberdeep.html#playground/yard/wanderer/new/gestures" --seed 1 --cols 6 --scale 1 --out bow.png \
  --steps "wait:3500 | eval:{ __ed.UI.hideHud = true; __ed.PG.tool('views'); __ed.PG.tool('bones'); __ed.PG.act('bow'); __ed.PG.act('play'); } | rec:12:6 | wait:1500"
```

The side course, up its ladder:

```
node tools/filmstrip.mjs "examples/emberdeep.html#playground/side/wanderer/ladder" --seed 1 --cols 9 --scale 2 --crop 130,30,130,130 --out ladder.png \
  --steps "wait:3500 | eval:{ __ed.UI.hideHud = true; __ed.game.input.hold('left', true); } | wait:350 | eval:{ __ed.game.input.hold('left', false); __ed.game.input.hold('up', true); } | rec:18:4 | wait:1500"
```

A monster, a skill, a boss, a pose, each from the gallery:

```
for at in bestiary/husk skills/blade bosses/cinderking poses/carry; do node tools/filmstrip.mjs "examples/emberdeep.html#gallery/$at" --seed 1 --cols 8 --scale 2 --steps "wait:200 rec:16:12" --out ${at#*/}.png; done
```

A clip and a moment, the autopilot playing:

```
node tools/filmstrip.mjs "examples/emberdeep.html?noui=1#scene/sundered-bridges" --seed 1 --cols 8 --scale 2 --crop 110,40,210,160 --steps "wait:6000 rec:24:20 wait:8000" --out clip.png
node tools/filmstrip.mjs "examples/emberdeep.html?moment=spire-lines&seed=1&hubtest=bot" --seed 1 --cols 8 --scale 2 --crop 110,40,210,160 --steps "wait:7000 rec:24:20 wait:8000" --out moment.png
```

A ghost of him a second behind, wearing the move, and a shared world of three offline (3 and 6 s):

```
node tools/filmstrip.mjs "examples/emberdeep.html?hubtest=echo#depth-3" --seed 1 --cols 8 --scale 2 --crop 110,30,200,170 --steps "wait:3500 | eval:{ const e = __ed; e.ED.foes.length = 0; e.UI.hideHud = true; e.MOV.stage('rope'); } | rec:16:12 | wait:3300" --out echo.png
node tools/filmstrip.mjs "examples/emberdeep.html?hubtest=round,world,bot&hubplayers=3&seed=7" --seed 1 --cols 8 --scale 1 --steps "wait:9000 | rec:16:20 | wait:6000" --out world.png
```

Before and after, with a third row that marks every pixel that differs. Take the page from before first: `git show origin/main:examples/emberdeep.html > before.html`. `--expect-same` exits 1 on any difference (3.2 s, "A and B are identical, pixel for pixel"):

```
node tools/filmstrip.mjs "examples/emberdeep.html#depth-3" --compare "before.html#depth-3" --seed 1 --cols 6 --scale 1 --steps "wait:3500 rec:12:6 wait:1500" --out compare.png --expect-same
```

Others:

```
node tools/ed-play.mjs examples/emberdeep.html --hash depth-3 --god --out DIR --steps "wait:3000 | aimfoe | click | wait:500 | shot:fight | log:__ed.ED.foes.length"   # real time, screenshots, 4 s
node tools/ed-sheet.mjs --character wanderer --out sheet.png     # every state in every view, and lints, 1 s
node tools/check.mjs "examples/emberdeep.html#playground" --seconds 2 --out DIR     # errors, frame rate, what is covered, 7 s
node tools/bench.mjs --only frames --at depth-3,playground --frames 120     # --against before.html sets two builds side by side
```

The bench is only as good as the machine is quiet: the same build gave 3.3 and 4.3 ms a frame, and an hour later, other agents at work, 6.7 and 11.2.

### 7.3 What goes wrong when filming

- `W` is up the screen, not north. In the isometric view hold `g.view.groundDirToScreen(dx, dy)`.
- With no `--crop` a strip of 16 is 6,868 pixels wide.
- Under `--seed` a `wait` is instant, and time is the page's. `setTimeout` stays on the browser's clock (that was the flake #525 fixed).
- `rec` runs beside the steps after it: put the press before it, and leave enough `wait` after.
- `eval` that throws ends the run with its message: `if (!e.MOV.stage(..)) throw ...` says when a depth has no such place.
- `?moves=off`, `?mechs=a,b`, `?character=codex`, `?view=`, `?noui=1`, `?memory=off` go before the `#`.

### 7.4 Every hero in every view on one sheet (a prototype)

`S/ex/move-film.mjs` (copy it into `tools/`): twelve rows, three heroes by four views, him in the middle of each picture, the action's name under the frame it begins in. It uses `repeatable` from `filmstrip.mjs`, six pages at a time. It ran for a lip (4.7 s), a vault (6.1 s), a zip line (10.2 s) and the side course (2.2 s).

```
node tools/move-film.mjs "depth-3" --do "X.ED.foes.length = 0; if (!X.MOV.stage('ledge')) throw new Error('no lip');" --n 14 --every 7 --out film-ledge.png
node tools/move-film.mjs "playground/yard/{hero}/new/vault" --do "go(0, -1); when(m => m.y - 288 < 16, () => I.tap('jump'));" --n 16 --every 4 --out film-vault.png
node tools/move-film.mjs "playground/side/{hero}/ladder" --views side --do "I.hold('up', true);" --out film-side.png
```

The sheets are in `S/strips/film-*.png`. Start with `--size 130x130`: at the default 80x80 Codex's head is outside the frame (he stands taller), and I first misread that as him being hidden. What a sheet shows at once and one strip does not: at this visit of depth 3 the whole body shows only at a lip on the south side; on the other three little more than the head and the arms (`S/strips/lips.png`, the isometric and the brawler view).

## 8. The loop while building

Before every pull request `node tools/build.mjs` (7 s), then the line for what you changed. Put the built files back before you commit: `git checkout HEAD -- dist examples index.html API-INDEX.md`.

- **An engine action**, about 2 minutes side by side: `node tools/moves/<name>.mjs` · `node tools/moves-test.mjs act poses snap mass contacts stride` (102 s alone, 182 s on a busy machine) · `node tools/figure-same.mjs` (27 s) · `node tools/quick-check.mjs` · `node tools/card-test.mjs` (5 s) · `node tools/ed-playground-test.mjs 28` (73 to 110 s, the bench).
- **A station**, 3 s: your check on the virtual clock · `node tools/ed-words.mjs --ids` · `node tools/ed-words.mjs --strict --files 93-playground` (13 today) · a strip in each view · part 26 if the thing stands near the circuit.
- **A hero's move**, about 3 minutes one after another, a little over one side by side: `node tools/ed-party-sim.mjs --only census,halves,twins` (3.4 s) · `node tools/ed-moves-test.mjs --only inert --depths 1-3` then `--only <yours>` · `node tools/ed-character-test.mjs --character wanderer --quick` (27 s) and the same for `codex` and `dan` · the ghost: `node tools/ed-hub-test.mjs --ghost` (66 s) · `node tools/ed-net-test.mjs --only 10` (12 s) · `move-film`.
- **A mechanic**, about 2.5 minutes one after another: its test (3 s) · `node tools/ed-party-sim.mjs --only mechs --mechs <id>` (6 to 10 s) · `node tools/hub-sim.mjs --page examples/emberdeep.html --census --play co-op --secs 2` (36 to 80 s) · `node tools/ed-scenes-test.mjs` (8 s) · `node tools/ed-reel-test.mjs --jobs 8` (60 s).
- **A monster**: words · the gallery strip · the census above · `node tools/ed-net-test.mjs --only 9` (21 s).
- **The town**: `node tools/quarter-test.mjs` (78 s) · `node tools/ed-scenes-test.mjs` · `node tools/ed-reel-test.mjs --only lantern-quarter` (26 s).
- **How levels are built**: `ed-moves-test --only carry`, `lively`, `swim`, `lines` one at a time (3 to 8 s each) · the whole `ed-reel` · `node tools/ed-party-sim.mjs --only parties:2` (46 s).

Then push and let GitHub run the rest.

## 9. What 52in1's page needs

- **The client**: `vendor/hub/session.js` 1.4.0 is pasted unchanged as the page's first script by the build (`src/emberdeep.template.html:13`, `tools/build.mjs:137-143`). `hub-test` compares it byte for byte with 52in1's (`tools/hub-test.mjs:15`). `vendor/` is fetched, never edited: `node tools/vendor-hub.mjs --check`.
- **The head** (`src/emberdeep.template.html:19-55`): `hub:multiplayer` (`:42`) names nine ways to play, and there are eleven `hub:moment` tags (`:43-53`). `catalogue-test.mjs:59` pins `moments: 11` and the multiplayer text, so a new moment changes that line, the tag, the scene and its goal's line together.
  A moment is "ID VERB SECONDS GOAL": the verb one of the thirty at `vendor/hub/round.js:78-82` (`throw climb jump dodge sneak hide balance catch steer` among them), 3 to 60 seconds, a goal of 60 characters at most, an id of 24 (`:89-92`).
- **The harness's modes** (`tools/hub-test.mjs:1-40`): parallel and moments at 1 and 2 players; ghost and a shared world at 2, 3 and 4; once more with the host leaving; a shared world hosted by a copy with no player; latency 150, jitter 50, loss 5%.
  One mode at one count: `node tools/hub-test.mjs examples/emberdeep.html --no-fixture --mode ghost --players 2` (28 s, ran; moments 34 s, parallel 28 s).
- **What new play must keep in a session** (`src/emberdeep/DESIGN.md:877-1024`): ready with no key; a set-up that draws only from `HUB.rng(label)` or inside `hubSeeded` (`:895-898`); nothing saved, nothing modal, no pause; a finish or a score.
  In a shared world a client decides nothing, no rule stops the world for one player (`:1074`), and a place's set-up depends on nothing a copy has of its own.
- **Offline**: `?hubtest=round&seed=7` a round, `,bot` played by the autopilot, `,card` its card, `echo` your ghost, `round,world,bot&hubplayers=3` a shared world, `&hubplay=versus`, `&hubgoal=N`, `?moment=ID&seed=S`.
- **Handing in** is the owner's (`tools/package.mjs --check`): the whole `hub` and `ed-attract`, the three covers read again.

## 10. Tools that would make twenty new moves faster or safer

Best first. The first four are worth building before the moves.

1. **A suite for the mechanics' rules** (`tools/ed-mechs-test.mjs`, from 6.4): a case a mechanic, headless, 1 to 3 s each: it is placed on open floor, its rule happens, it can be added to four other depths, it leaves with the level. Today eleven of fifteen have no such case, and the plan is to add more. A line in `SUITES` (`tools/test-run.mjs:42`).
2. **`tools/move-film.mjs`** (7.4): already runs. Every move is to be judged in four views for three bodies: twelve commands become one of 5 to 10 s. Add: numbers under each frame (hand to its thing, feet to the floor).
3. **One command for a hero's move** (`tools/move-check.mjs <name>`, as `npm run character:check` is for a hero): the "hero's move" line of section 8, side by side, one page of answers in about 70 s, the sheet last. It also asks what nothing asks: a row in `CHAR_STATES`, a name in `MOV.stage`, a code in `MOV_ghost` if a key is an array.
4. **`--only` with a name that does not exist fails** in `ed-moves-test.mjs:864`, `ed-party-sim.mjs:63`, `ed-net-test.mjs:31`, and `ed-moves` takes a list. Ten lines. It is the one false green I walked into myself.
5. **Stations on the virtual clock, a file each** (`tools/stations/<id>.mjs`, from 6.2), run by one small runner as `tools/moves/` is. The playground's test is over 3,500 lines, plays mostly in real time, and every new station lengthens it. A case takes a second and does not flake on a busy machine.
6. **Words that are missing, noticed**: `ed-words` in its suite with `--strict` against the 19 of today, and in `ed-playground` 28 and `ed-moves` lively a look for `/\b(playground|gallery|move|mech)\.[a-z_.]+/` in what is drawn.
7. **A look over the levels** (`tools/ed-levels.mjs --depths 1-16 --visits 30 [--against before.html]`, headless): for each visit its rooms, what each mechanic placed, ropes, canals, whether the waystone is reached on foot, and what changed against the build before. A change to the generator is a guess without it. It also says which visits to film.
8. **Places found, not fixed**: `ed-moves` carry, lively and swim look for a fitting place in the first visits, as `lines` does with its count, so new level designs do not break them.
9. **One entry a move**: `def('moves', id, { key, state, vs, ghost, gallery, stage, act })`, read by `CHAR_STATES`, `GAL_POSES`, `MOV_ghost`, `MOV.stage`, `ed-character`'s map and the fifteen. Today a move is written in seven places. Worth it from about the fifth new move, not before.
10. **The three 15s** (`ed-scenes-test.mjs:23`, `hub-page.mjs:209`, `ed-reel-test.mjs:265`) read `PLAN`'s length from the page.
11. **A near lane in the runner** (`--near`): for the changed part, the suites that catch its usual slips first (census, halves, words, mechs, the part's own), stopping at the first failure: two minutes before the fifteen.

## 11. Not checked

- **Not run by me**: the whole of `ed-playground` (I ran parts 10k, 10m, 13, 16, 21 and 28), of `ed-net`, `ed-net-census`, `ed-net-sim`, `ed-party`, `hub`; `ed-attract`, `replay`, `labs`, `memory`, `ed-clips`, `ed-controls`, `contract` in the browser, the kits' and the 3D suites. Their times are GitHub's, or what the runner recorded here on earlier days.
- **Read in part**: `ed-controls-test`, `ed-party-test`, `contract-test` (its header and what I searched for), `replay-test`, `memory-test`, `labs-test`, `package.mjs`, `assets-test` (headers and the checks cited).
- **My four examples and the film prototype** ran on this machine's Chromium alone. The mechanic's example was tried on `powder` only; other mechanics need other questions.
- **The experiments** ran the suites named in section 4, not all of them. "Nothing" there means none of those.
- Firefox and WebKit were not tried. GitHub's times are from two or three runs of the last days.
- That no suite reads `TUNING.md` is from the runner's `DOC` rule and a search, not from a run.
