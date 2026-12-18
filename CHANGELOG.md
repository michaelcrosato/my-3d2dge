# Changelog

One version number covers the engine, its agent edition, the docs and the games (semantic versioning while the major number is 0: the minor number for features, the patch for fixes). Every change merged to `main` bumps it and adds its lines here (except a change confined to a prototype, a Temporary lab: `DOCTRINE.md`), sorted under the parts it touched: **Rendering**, **Animation**, **Art**, **Mocap**, **Engine** (the rest of it), **Emberdeep**, **Characters**, **Tools**, **Docs**.

- `node tools/version.mjs 0.8.0` writes a new number everywhere it lives and opens a section here; `npm test` fails while any place disagrees or this file has no section for it.
- Each built page carries its build: `My3D2dge.build` and `My3D2dge.versionLabel()` (`v0.7.0 · a1b2c3d 2026-10-07`), shown on the Emberdeep title, in its Settings (Keys & help), on the Labs page, the home page and in the Mocap Lab. The repository's copies say `dev-build`; `tools/stamp.mjs` fills in the commit in a copy made to share.

## 0.182.0 (2026-12-18)

- **Docs**: `CLAUDE.md` is the one instruction file for every agent: the rules, then the map that was `AGENTS.md`, cut to fit what other agents read of it (Antigravity 24,000 bytes) by taking words out, not rules. `AGENTS.md` is a link to it: Codex, Antigravity and Muse load `AGENTS.md` and never `CLAUDE.md` beside it, and through the link all three read the whole of `CLAUDE.md` (tried with a canary word; D277).
- **Docs**: a call that is hard to undo waits for the owner's answer; the 15-minute timer that made it on silence, with tools only some cloud sessions have, is gone (D277, after D11 and D13). After a merge, main's run of every suite on GitHub is the check, not a second full `npm test` here. A branch takes in a moved main with a merge, not a rebase: no amend, no forced push.
- **Docs**: what had drifted goes: sizes and durations the tools already say, `.ignore`'s 150 MB and its `E.Race`, the shorthand's `M3`, the doctrine's "every suite runs in Chromium", `docs/KITS.md`'s "at most 1,500 tokens" (D252); a setup line says what the build needs installed. The owner's quotes stay in the decisions log.
- **Tools**: `tools/map-check.mjs` reads the map from `CLAUDE.md`, fails while `AGENTS.md` is anything but the link to it, checks `.github/` paths, and says `CLAUDE.md`'s size beside what Antigravity reads.
- **Tools**: Claude Code's project settings refuse edits to what the build writes and to `vendor/`; the session hook runs at startup and resume only, quoted, with npm's lines kept out of the session's context. `.gitignore` keeps out worktrees, local settings and personal notes (`.claude/worktrees/`, `.claude/settings.local.json`, `CLAUDE.local.md`, `AGENTS.override.md`).

## 0.181.0 (2026-12-18)

- **Tools**: a change runs the suites it can break (D276, `docs/HANDOFF-LEAN2.md` stage 4): a doc selects only the suites
  that read it (an edit to Emberdeep's `DESIGN.md` now runs the four quick checks, not 33 jobs); an asset set only the
  kits that inline it; `package.json`'s scripts alone only the quick checks. On `test:changed` the slowest suites run a
  quick form (the hub, `hub-full` merged into it; the party simulation 44 minutes to 12; the attract mode 16 to 5),
  whole in `npm test`, on main and when their own files change. An engine edit's run goes from about 31 minutes to 21,
  an Emberdeep code edit's from 22 to 15.
- **Tools**: the 22 move suites are one, `moves` (`tools/moves/`, `npm run test:moves`); `--list` says how long a choice
  takes, on the measured minutes. Nothing is removed: every suite still guards something that stays.
- **Docs**: the plan's The suites: each suite's minutes, what it guards, what changed, and the kits' share, marked to go
  with them. The lean repo's second pass is done but for the owner's list (For the owner).

## 0.180.0 (2026-12-18)

- **Engine**: one page a kit (D275, `docs/HANDOFF-LEAN2.md` stage 3): the combined pages `dist/my-3d2dge.html` and
  `dist/my-3d2dge-3d.html` retire; the play file carries each kit's own page (`?play=shooter`, `?play=3d-action`,
  `?play=3d-shooter`) and the old addresses lead there; the families menus go. The kit diet goes (`tools/diet.mjs` and
  the build's `DIET`): a kit carries the whole minified engine, the shooter 346k tokens, 3D action 367k, 3D shooter
  441k (the owner's word: the kits are not handoffs any more). A new engine section needs no row in the build.
- **Engine**: the five labs (arena, asset lab, mocap lab, perspective lab, stress test) take the minified core: 9.75 MB
  to 6.28 MB; Emberdeep keeps the readable engine.
- **Emberdeep**: the Workshop's anvil is the shooter's station and its door 3D action's; the 3D shooter stands beside the
  door. In the play file the kits' settings start fresh and three To check cards show untried again: their routes moved.
- **Tools**: the Codex pictures' tool (`tools/ed-codex-showcase.mjs`) and `tools/ed-balance.mjs` (D254) go; the suites
  check the old addresses land on their kits. The bulk data leaves default searches: the imported asset and mocap sets
  and the `.tsv` ledgers (`.ignore`), and the handoff package has an `.ignore` of its own: a broad `rg` reads 36% less
  in the repository and 96% less in the package; a named path or `rg -uu` still reads them.
- **Docs**: the Codex pictures (1.2 MB, the old body) go: README and `docs/CODEX.md` link the playground's yard, and no
  approved binary file is left. `docs/HANDOFF-LEAN2.md` gains For the owner: about 50 KB of core code nothing kept
  calls (tweens and scripts, weather, save slots, transitions, input sequences, gestures, picking, the free camera,
  `E.SpatialHash`, three 3D things), for his call. CLAUDE.md and a route no longer name what went.

## 0.179.0 (2026-12-18)

- **Engine**: the nine modules only the removed kits loaded go, the owner's word (D274, `docs/HANDOFF-LEAN2.md` stage 2):
  fight, gen, grid, mesh, physics, rpg, story, strategy and terrain, with every name they put on `E` (`E.FightStage`,
  `Fighter`, `FightAI`, `FIGHT_KEYS`, `Match`, `FightSelect`, `gen`, `Grid`, `Fog`, `GridMover`, `tint`, `Turns`,
  `Mesh`, `Physics`, `RPG`, `Story`, `Strategy`, `Clock`, `needs`, `choose`, `overlay`, `tooltip`, `Terrain`). Five
  modules are left: arcade, mode7, dualsense, hub and hub-world. Mode 7's `m7.mesh` draws any `{ draw(g, project, o) }`
  and the minimap's `fog` reads any `{ visible, seen }`.
- **Engine**: the 3D engine drops what only 3D Horror and the first pass's 3D kits used: the camera's zones and their
  cuts, the behind camera, tank steering and `World3D.CONTROLS`, `world.unlock`, `world.through` and `world.passing`.
  Lock-on and the fixed camera, which the kept kits use, stay.
- **Tools**: the core checks that lived inside the modules' tests (input gestures, the free camera, input zones, a
  dialog's tap on a choice) run in a section of their own; the modules' checks went with them, and the phone test's
  army case with `tools/fixtures/army.html`. Not rebuilt (D273's way): 200 rigs drawn in 30 ms on a phone, `r.pick`
  front to back over a crowd, and selecting, ordering, boxing and panning on real touch.
- **Docs**: API.md, AI_GUIDE.md and README: every genre recipe and playbook row stands on the core now (Pinball and
  Lemmings, which cannot without a physics or terrain system, went); the module lists name the five left, dualsense
  among them. KITS.md, ENGINE-3D.md, AGENTS.md, the handoff README and `engine/modules/README.md` follow; the 3D
  manual's size, about 6,300 tokens, is corrected in CLAUDE.md, README and ENGINE-3D.md.

## 0.178.0 (2026-12-18)

- **Engine**: fourteen kits go, the owner's word (D274, `docs/HANDOFF-LEAN2.md` stage 1): Adventure, Platformer, Pinball,
  Artillery, RPG, Roguelike, Tactics, RTS, Sim, Brawler, Fighting, the Animation lab, Sky, and 3D Horror, with their
  words, their asset sets (adventure, platformer, rpg, brawler, animlab), their pages in `dist/kits/` and the handoff
  package, and every registry that named them (the title menus, the build's slices, the routes, the Labs list and its
  To check cards, the bots). The kits are the 2D shooter, 3D action and 3D shooter. The nine modules only they loaded
  stay until stage 2.
- **Emberdeep**: the Workshop's mannequin, the Animation lab's station until now, stands for the Playground (Tools):
  the same figure in the same place, opening Emberdeep's own playground.
- **Tools**: the suites run on the three kits: the phone test's cases that were not the removed kits' own moved to the
  shooter (pacing, a saved session and its replay, GAME OVER, Settings and Controls, a thumb resting on the stick); the
  two-player replay and determinism cases play `tools/fixtures/players.html`; the Notice Board's paging test makes
  its own notes. The fight suite retires with the fighting kit (its module goes in stage 2). What the removed kits
  alone covered, not rebuilt (as D273 let the first pass's go): the camera's pinch zoom, its slider and keys, and the
  zoom kept across a reload (the standard suite still checks it headless); a menu longer than the screen scrolled by a
  finger; a flick steering in play; two fingers and `input.clicked()`; a 2D kit's frame budget and Fast lighting on a
  phone.
- **Docs**: README, AGENTS.md, API.md (its playbook keeps every recipe, the removed kits' cells now "a recipe"),
  AI_GUIDE.md, `docs/KITS.md`, `docs/CONTROLS.md` (the rows of the removed kits), `docs/ENGINE-3D.md`,
  `docs/STANDARD-FEATURES.md`, `docs/ASSET-IMPORT.md`, the handoff package's READMEs, the moves plan (B1's proof now
  rests on Emberdeep's pages) and the owner's list; with what the first pass left (AGENTS.md's Kart checks, the
  package's vehicles, the agent edition's "22 genres", the Labs list's "seven 3D games").

## 0.177.1 (2026-12-18)

- **Docs**: the lean repo's second pass, the owner's word (D274, `docs/HANDOFF-LEAN2.md`): fourteen kits go (all but the
  2D shooter, 3D action and 3D shooter), with the nine modules only they loaded (fight, gen, grid, mesh, physics, rpg,
  story, strategy, terrain), then the kit frame cut to what remains, then the suites (what runs when, and an audit); in five stages, one pull request
  each. Two outside reviews (GPT 6.3 Astra, Gemini 4 Carbon) checked it first: what held up in the code is in its stages
  (the plan, What the reviews found), and four calls wait on the owner.

## 0.177.0 (2026-12-18)

- **Engine**: six helpers nothing in the repository used leave the public API, the owner's word (D273, the lean plan's last
  calls): `E.wrapDiff` and `E.sameLevel` are gone (compare `z` with `E.HEIGHTS.level` for the same level); `E.smoothDamp`,
  `E.toHex`, `E.rotSprite` and `E.parseLevel` stay inside the engine, which calls them (the camera's follow, the colours, a
  sprite's `rot`, a map's `rows`), and are no longer `E.` names, in both editions. `E.shapeInfo` stays: the asset tools read
  shapes through it. The level legend's format is in `E.TileMap`'s own comment (and so in the index).
- **Tools**: the contract test's checks of `E.wrapDiff`, `E.sameLevel` and `E.rotSprite` go with them.
- **Docs**: the lean plan folds (D268, done: `git show 13cf4f0:docs/HANDOFF-LEAN.md`); its last calls are D273, its stages'
  commits in D268, and `docs/HANDOFF-OWNER.md` loses its lean item. What its sweep missed goes too: the controls standard's rows
  for the removed kits (`docs/CONTROLS.md`: racing, puzzle and rhythm, the stealth, metroidvania, sports, arcade, blaster,
  point-and-click, 3D platformer, crawler, flight and racing cells), README's list of 3D kits and its 3D diet, two lines of the
  moves plan and one of `docs/CONTROLS-TOUCH.md`; the sizes AGENTS.md and README give (the repository 81 MB, 58 of it built; the
  package ~12 MB; the kits' tokens) are measured again.

## 0.176.0 (2026-12-18)

- **Mocap**: the Mocap Lab's CMU library (`examples/cmu-lib`, 68 MB, every take of the CMU database) leaves git, the owner's word (D268, `docs/HANDOFF-LEAN.md` stage 4): `node tools/cmu.mjs all`, then `node tools/cmu.mjs library`, makes it; `.gitignore` keeps it out. The clip recipe (the agent edition's header, AI_GUIDE.md) cuts `Jump_Kick` from the curated `src/mocap/sets/cmu.js`; `mocap-test` checks the library only where it was made.
- **Docs**: six finished plans and `docs/LAB-3D.md` folded (`git show c90d6af:docs/<name>.md`): HANDOFF-52IN1, -MUSEUM, -FRONT, -REVIEW, -CONTROLS, -FINISH; the 52in1 standards now in Emberdeep's DESIGN.md (Sessions); `docs/HANDOFF-OWNER.md` is the one short list of what waits on the owner; every reference to a folded plan is its pointer. The lean plan done: its sweep prints nothing.

## 0.175.0 (2026-12-18)

- **Engine**: two engine files are the handoffs, the owner's word (D268, `docs/HANDOFF-LEAN.md` stage 3): the bare-bones `dist/my-3d2dge-agent.js` and the all-encompassing `dist/my-3d2dge.js` (with `dist/my-3d2dge-3d.js` beside it), both in the handoff package with the kept kits. `dist/my-3d2dge-compact.html` and `dist/my-3d2dge.min.js` retire; `dist/my-3d2dge.html` and `dist/my-3d2dge-3d.html` stay as the play file's and the Labs page's pages, not handoffs.
- **Tools**: the build's outputs, a kit's header and card notes point at the engines and the package; the modules suite without the min.js and compact checks.
- **Docs**: README's "Share it with an AI model" (the two engines), AI_GUIDE.md, the package's index.

## 0.174.0 (2026-12-18)

- **Engine**: the modules only the removed kits used are gone, the owner's word (D268, `docs/HANDOFF-LEAN.md` stage 2): click, rooms, drive, road, rewind, songs, rhythm and mga (`E.Click`, `E.Walkbox`, `E.World`, `E.Car`, `E.Race`, `E.Road`, `E.Rewind`, `E.Songbook`, `E.Rhythm`, `E.MGA`); `dist/my-3d2dge.js` carries the core and fourteen modules. The 3D engine without its vehicles, tracks and flyers (section 8b: `world.vehicle`, `world.track`, `world.flyer`); its manual's section is now the behind camera, a tipped pen and split screen. The build without the 3D diet (`DIET3D`), which had nothing left to leave out.
- **Tools**: `tools/mga-test.mjs` gone; the contract test without the rooms, drive, click, road and rewind checks (the story's log, auto and skip and a dialog's tap kept on their own, `storyLog`); the audio suite plays five songs kept in its fixture; the views suite without the road's view; `kit3d-test.mjs` without its vehicles page (the 3D split screen's check stood on it).
- **Docs**: API.md's and AI_GUIDE.md's module lists, README, `docs/KITS.md` (its systems table, the 3D diet), `docs/ENGINE-3D.md` (vehicles, flight, the four removed 3D kits), CONTROLS.md, the package's README; the plan lists the core's names nothing uses (For the owner).


## 0.173.0 (2026-12-18)

- **Emberdeep**: the playground's yard has seven new stations, east of the tower on ten new columns of ground (the
  moves plan's Part A, D270): each shows a move the engine had and the yard did not. A cliff to climb on his breath
  (jump at it to take hold; the stick climbs up, down and along; out of breath he lets go). A glider (a jump off the
  cliff's top, then jump again in the air: a sail opens, sinks slowly and steers) and a fan whose updraft lifts it.
  The tower's roof to lower from (a slow walk off its edge hangs him from it) onto a terrace below, and that terrace
  to hop down from (jump at its very edge). A low bank on the pond's north shore that a swimmer climbs out onto. A
  wall to dive into (the bonk: met in the air, a dive is knocked back). Long grass where a crouch sneaks, on his
  feet, where everywhere else it crawls. And the knee-high blocks are vaulted by a running jump at their long side.
- **Emberdeep**: in the yard's new version the roll button dives from a run on the ground, as it did in the air; at a
  walk, locked on or carrying, it rolls as before.
- **Emberdeep**: a station of the yard has an address: `#playground/yard/<hero>/<game or new>/<station>` (`vault`,
  `terrace`, `roof`, `bank`, `cliff`, `glide`, `bonk`, `grass`) opens the yard with the hero at that station's reset
  point, facing it. `__ed.PG.spots` lists them and `__ed.PG.spot(id)` puts him back at one, for a test or a filmstrip.
- **Emberdeep**: the playground's side course has eight new stations, east of the wall jump's shaft on 87 new columns
  (the moves plan's A9, D271): a ladder up the shaft's east face with planks beside it (a jump goes up through a plank;
  down and jump drops through it); a hill where a run gathers speed past a run's, and down at a run rolls; a dip where
  down held and jump tapped charges a dash; a strip of ice; a belt that carries what stands on it; a gap an air jump
  crosses; a low gap under a roof that a dash crosses; and the east wall to cling to and leap off. Each of the body's
  four switches (`momentum`, `airJumps`, `dash`, `wallCling`) is on only over its own station, so every older station of
  the course is as it was.
- **Emberdeep**: a station of the side course has an address: `#playground/side/<hero>/<station>` (`ladder`, `hill`,
  `dip`, `ice`, `belt`, `airjump`, `dash`, `cling`). `__ed.PG.spots` and `__ed.PG.spot(id)` are those of the place he is
  in.
- **Emberdeep**: on the side course a wall jump no longer raises KNOCKED BACK (the band read the moment a wall jump
  takes the stick from him as a hit); the double jump's how-to and its row in Keys & help say when it is made (again the
  moment a jump lands, not in the air); and a sign's plate is no longer drawn across him as he jumps by it.
- **Tools**: `tools/ed-playground-test.mjs`, section 10: each station opened at its address and its move made from
  there, its word read, and from above the figure's place on the rock. A press and the action it starts are read in
  the page's own frames.
- **Tools**: `tools/ed-playground-test.mjs`, section 11: each station of the side course opened at its address and its
  move made from there, its word read; a wall jump's word and a knock's; a sign's plate left out over him.
- **Tools**: `tools/filmstrip.mjs` makes the folder of its `--out` when it is not there (on a fresh machine it stopped
  with no picture written).
- **Docs**: the moves plan's Part A says what was built at each station of the yard and of the side course and the
  numbers measured there, where its account of the engine was off (a climber's hold in the air, the vault's reach, the
  hop's window), and what the side course's measures found in the engine (five things, left for lane M); `DESIGN.md`
  and `AGENTS.md` name the stations' addresses.
- **Docs**: `AGENTS.md`, When main has moved: which suites run again. A branch whose suites had passed, when main
  moves under it, runs again only the suites that read what the merges under it changed, and the rest stand on the run
  it has where the built pages they open are the same byte for byte (D272). Three agents merging faster than a run
  takes had kept this change from landing.

## 0.172.1 (2026-12-18)

**Tools**

- `tools/ed-net-test.mjs`: the King's fight's looks give the client's copy up to 1.5 s of its own clock to catch up with a blow before they hold the two to one life (within 8 percent). The copies are read one after the other, and on a busy machine the client's was read a blow behind the host's (47% of his life against 55%, beside other suites at v0.171.9): the suite failed where the game had no fault. A copy that stays apart still fails.

## 0.172.0 (2026-12-18)

- **Engine**: sixteen kits out, the owner's word (D268, `docs/HANDOFF-LEAN.md` stage 1): Kart, Road, Zero, Special, Arcade, Metroidvania, Blaster, Puzzle, Rhythm, Point-and-click, Stealth and Sports, and in 3D Platformer, Racing, Flight and Crawler, with their slices, words, bots, routes, the asset sets `stealth.js` and `platformer3d.js`, their Labs cards (Starter kits and To check) and their pages in `dist/kits/` and the handoff package. The 2D starter keeps thirteen slices and the animation lab, the 3D starter three (action, shooter, horror); the families no kit is left in go from the title menus.
- **Tools**: the phone test without them: pacing on Brawler, the menus' cases on Fighting, Sky and the reference edition's RPG row, the stick's half on Roguelike, the bands on the kept kits (the cases that stood on Stealth's HUD, minimap and fight went with it: the plan's For the owner); `kits-test`, `assets-test`, `agent-bench`'s self-test and `page.mjs` name kept kits.
- **Docs**: README (the files table, the starter's slices, the 3D starter, Genre coverage), API.md's playbook (sixteen rows) and its modules' kit lists, AI_GUIDE.md's recipes (ten that needed a removed kit or module go; the rest stand alone), `docs/KITS.md`; `docs/MODE7.md` folded (`git show c90d6af:docs/MODE7.md`: Sky is the one Mode 7 kit left), AGENTS.md's row says where Sky is.

## 0.171.9 (2026-12-18)

**Engine**

- E.Humanoid's cape (both editions): its swing about the shoulders that hold it dies away, the cloth's own damping beside the air's drag, and it lies on the back, turning with the body (its facing; not a twirl's spin, which still flares it) all but a little it lags. A walk's start no longer flings it out flat (it lifts 30 degrees where it lifted 59; a run's start 60 where it was 95, a run still trailing it at about 50), and a quick turn no longer leaves it out at the side, where it showed edge-on as a stick at the hip (after a twirl, half a turn or the playground chest's turn to the camera it is behind him). The moves plan's 0.20.

**Tools**

- `tools/contract-test.mjs`: the cape, on both editions: a walk's start lifts it no higher than 40 degrees and a run's no higher than 80, though a run still trails it; half a turn on the spot leaves it out at the side no longer than a twentieth of a second. Each fails on the engine before this version.

**Docs**

- `docs/HANDOFF-MOVES.md`: Part 0's 0.20, the cape, mended: with 0.1 to 0.7 (v0.171.4), Part 0 is done. The lanes' table (D267) no longer holds it back for B1, which takes the cloth into its layer as it stands.
- `docs/DECISIONS.md`: D269, the call this version lands on: its suites ran on its tree with main up to v0.171.7; v0.171.8, docs alone, merged in after, and on the final tree the four quick checks ran.

## 0.171.8 (2026-12-18)

- **Docs**: the lean repo, the owner's word (D268): `docs/HANDOFF-LEAN.md` is the plan that takes sixteen kits out (Kart, Road, Zero, Special, Arcade, Metroidvania, Blaster, Puzzle, Rhythm, Point-and-click, Stealth, Sports; in 3D Platformer, Racing, Flight, Crawler), with the modules and the 3D vehicles only they used, leaves two engine files as the handoffs (the agent edition, bare-bones; `dist/my-3d2dge.js`, all-encompassing), takes the CMU library (68 MB) out of git and folds the finished plans away; stages 1 to 4 follow, one pull request each.

## 0.171.7 (2026-12-18)

- **Tools**: a long look keeps all its pictures. `tools/look.mjs` ended its process as soon as it had printed, and what
  the job's log had not yet taken was lost: the first look of nineteen commands kept 5 of 37 pictures and still said
  success. It now ends when its output has gone, and its self-test sends 6 MB of pictures through a pipe and reads
  every byte back (it fails on the tool as it was).

## 0.171.6 (2026-12-18)

- **Docs**: the moves plan says who can work beside whom, and when (`docs/HANDOFF-MOVES.md`, Working on it side by
  side; D267, the owner's word): five lanes by where an item's code lives (the poser, the body's rules, the tile map,
  the buttons, the yard), one agent a lane, which items open today and what each later merge opens, and the rules for
  an agent taking a piece (a draft pull request is the claim; a station is one block at the end of the yard's lists).
  Each part has its label under its heading and the Progress table a column for it.

## 0.171.5 (2026-12-18)

- **Tools**: a look from GitHub's machines, for a session whose own machine cannot open a browser (D266): the workflow
  Look (`.github/workflows/look.yml`) runs the tools that take pictures (`tools/check.mjs`, `tools/filmstrip.mjs`, a
  suite's screenshots) on a branch and prints the pictures into its job's log; `node tools/look.mjs --read <the log>`
  writes them out again, each checked against its hash. `tools/look.mjs --selftest` is the runner's suite `look`.
- **Docs**: `CLAUDE.md` (Checks) and `AGENTS.md` say how to ask for a look and read it.

## 0.171.4 (2026-12-18)

- **Engine**: a rig that stands on uneven ground (`ground` in its state) and is moved a long way in one step (a
  respawn, a new scene: more than 24 times its size) starts the heights under its feet fresh, as it did its cape and
  hair: the feet no longer glide for up to a second from where the old ground was.
- **Engine**: a wading rig is drawn as deep as the water is, whatever its size (`wade` in its state is world units; a
  rig of size 1.5 was drawn half as deep again). A sized rig's wading walk goes by the depth against its own legs.
  No kit and no hero of Emberdeep's is drawn differently (none of another size wades today).
- **Emberdeep**: leaving the playground gives the player's own controls back, the keys chosen in Settings > Controls,
  not the defaults; its "as in the game" version plays by them too.
- **Emberdeep**: after the side course the Gallery, the yard and the game are seen in the view the page had, not from
  the side.
- **Emberdeep**: in the Gallery a clip of the Clips reel lets go of the hero when another reel is taken (a loop no
  longer plays on over a pose); the Labs page's Playground entry opens the playground, not the title.
- **Emberdeep**: on a gamepad, or by touch, a station's how-to is never shown with a hole where a move has no button
  there: such a line is left out, and the side course's twirl is two lines (the turn of the stick; its key).
- **Tools**: each of the seven has its case: the playground's test (the player's keys in the game version and after
  leaving, the view after the course, the reel's clip, a pad's how-to), the Labs page's (the entry's link reaches the
  playground), and `mover-analog`, in Node (the feet after a far move, a wading rig of five sizes).
- **Docs**: the moves plan's Part 0, 0.1 to 0.7, is done (D265): what each fault was, how it was mended, and five small things seen
  beside them, each left for the part it belongs to. Emberdeep's contract says the test languages' debt rests (D261).

## 0.171.3 (2026-12-18)

- **Tools**: the suites run on GitHub's own machines (`.github/workflows/tests.yml`, D264): for a pull request the
  suites its change calls for, for every push to main all of them, six machines side by side. Its job `tests` is the
  one answer for a commit. A session whose machine has no browser reads its change's result there before it merges.
- **Tools**: `tools/test-run.mjs --shard i/n` runs one share of the chosen suites, dealt by the table's minutes so every
  machine deals alike; with `--list` it says the share and runs nothing.
- **Tools**: the hub's test asks of a client in a shared world a hundred records, or one for every two frames it took
  where a round was short of that (a host that leaves halfway, on a slow machine): its count no longer depends on the
  machine's speed.
- **Docs**: `CLAUDE.md` (Checks) and `AGENTS.md` say how to read a run on GitHub and when to wait for it.

## 0.171.2 (2026-12-18)

**Engine**

- E.Mover (section 17e): the crouch button's last state is kept at the top of every step, whatever then takes the step (a rail, a rope, a pole, a lip, an action), and the jumps read a press against it, so the crouch that lets go of a rail, a rope or a pole, still held down on the next step, is no slam (a ledge had a patch of its own for it, which goes). Each with its case in the rail, swing and pole suites, a button held down for longer than a step.
- E.Mover's reactions (section 17g): a drop is read on `map.groundAt`, what the body would stand on there, and no longer on `map.heightAt`, which leaves out a solid raised off the floor: standing in the middle of a lift up its shaft, or on a crate's top, is no teeter, and at its edge it still teeters. Its cases in the reactions suite.

**Emberdeep**

- The playground from above (Top-down, where the engine draws figures and shapes taller than the world): what the hero holds or hangs from is drawn on his figure's scale (D263; the moves plan's Part 0, 0.8 to 0.13). The bars and the rope's frame stand as tall as the figures, and he as tall over the ground from the moment he takes them until he lands, so a drop from them falls down the screen; from a ledge's lip his figure is drawn down, his hands on it; a carried pot or slime is over his head, and it and an arrow keep his scale until they land; the gem and the herb are in his hand, the rope ends at it; the axe left in the tree, its cut, the lever's handle and the rod in its rest are drawn as a shape there is. The zip line is left as it was.
- And the yard's smaller faults of the same audit (0.16 to 0.19): talking, he steps in beside the villager, never between him and the camera; no station's sign is drawn over him; once he lets go of the rope it is not his again until he lands; leaning into a block or back from it, his shadow is under his hips.
- `MOV_drawZ` (24-moves.js) takes a hold's height (`h.holdZ`, eased by `h.holdK`): the game's rule for a lip over a pit, from a lip at 0 to one at any height; `drawHero` draws no shadow under a figure drawn down from a lip in a steep view.

**Tools**

- `tools/ed-playground-test.mjs`: section 9, from above: on the bars his figure takes their scale and a crouch lets go with no slam, from a ledge it is drawn from the lip, talking he stands beside the villager, the rope is taken once a flight. The side course takes the heroes in turn from the one it opens with (section 4's HERO row leaves Codex, the last visit's hero), each switch waited for: a check made before the key's frame passed on the hero still standing there, by luck.
- The rail, swing, pole and reactions suites: their cases for the two engine fixes.

**Docs**

- `docs/HANDOFF-MOVES.md`: Part 0, 0.8 to 0.19 mended (0.20, the cape, left for a pass of its own); `src/emberdeep/DESIGN.md` and the playground's manual: the rule from above; D263.

## 0.171.1 (2026-12-18)

**Docs**

- `docs/HANDOFF-MOVES.md`: the yard filmed from above. Every move of the playground's yard was filmed from Isometric and from Top-down; Part 0 gains thirteen faults (0.8 to 0.20) and why. In Top-down what he holds or hangs from comes apart from his hands (a carried pot or slime on his chest, the ledge and the monkey bars far below his hands, the rope ending at his hips, the gem at his hip, the axe left in the tree drawn long and low): the world is drawn at the view's real angle and his body from a lower one, and the yard has no rule for it where the game has one (`MOV_tall`, for its ledge). In every view: a crouch that lets go of the bars or the rope also starts a ground pound (section 17e's memory of the button is old after a rail's or a swing's step), and he teeters in the middle of the raised lift (section 17g tests a drop on the tiles alone). And smaller ones of the yard's: the villager hidden behind him, the station signs drawn over him, his shadow ahead of him at a crate, a second catch of the rope, the cape.

## 0.171.0 (2026-12-18)

- **Emberdeep**: the playground's screen is Emberdeep's own (D262, the owner's word): the place label top left (the
  place in gold, the hero and the version in grey), the level card on the way into a place, a notice for N and G; at
  the foot the title legend's band, the body's actions and the playground's keys from the live bindings of the device
  in use (a mouse's LMB, a pad's glyphs), each in a slot that keeps its place, a word changing only while a state lasts
  (CLIMB while hanging, THROW while holding, CAST and REEL with the rod); over it the game's prompt for what the use
  button would do ("[E] Open the chest", "[E] Talk", "[E] Sit down"), or how to do the move of the station the hero is
  at ("Crates: walk into one to push it; hold [F] to pull it"). The twenty floating signs are the Lantern Quarter's
  wooden plates, in the world, fading with distance; the band and the six-line key list are gone. By touch the
  buttons name themselves and the prompt sits at the foot beside them; the label goes under the touch bar where it
  will not fit beside it. An idle fidget's word ("GLANCING ABOUT") is small and grey; a move's stays big.
- **Emberdeep**: Esc and Start open a menu, the game's pause panel, with the playground's rows: RESUME, HERO (the next),
  the other version, the other place, START OVER, CONTROLS, SETTINGS, FULL SCREEN, BACK TO THE GALLERY. The world
  stops while it is open. They used to leave at once; the touch bar's BACK is MENU.
- **Emberdeep**: Settings, Keys & help: in the playground, its controls first, for its place and version, grouped
  (Move, Jumps, Fight, Things, Playground), a move of several presses said how ("Long jump: at a run, crouch, then
  jump"); the game's own keys only in the "as in the game" version.
- **Tools**: the playground's test opens the menu by Esc (the world stopped, HERO from the menu, Esc closing it, BACK
  TO THE GALLERY leaving; the side course's without a version row), checks the prompt by the chest and the crates'
  how-to, and MENU by touch. The language test reads the chest's prompt, a station's how-to, the menu and Keys & help
  in the three test languages on every size.

## 0.170.4 (2026-12-18)

- **Tools**: `npm test` and `npm run test:changed` leave out the suite that lays every screen of Emberdeep out in the
  three test languages (`ed-lang`) and say so on every run: no translation work until the owner starts it (D261).
  `--waiting` runs it all the same; `WAITING` in `tools/test-run.mjs` is the one line to take out when he does.
- **Docs**: the rule in `CLAUDE.md` (Emberdeep), at the owner's word: nothing is translated, and no screen is laid out,
  checked or mended for another language, until he starts it himself; every word stays a line, as the code holds it.
  The moves plan and the 52in1 plan say the same where they asked for the test languages.

## 0.170.3 (2026-12-18)

- **Docs**: `docs/HANDOFF-MOVES.md`, the hero's moves to come, audited claim by claim against the code at the owner's
  word (D260). Corrected where it stood: the kick off a hang is in both bodies already; a crawl under a low beam is
  new physics (the ground views have no ceiling), so C7 waits for D6; moving floors carry a body today and only the
  pose is new; the bonk is a dive's in its flight; `climbAny` takes the yard's wall kick away; a landing is three
  strengths by height; the two bodies' buffer and coyote numbers differ; blends, taps and holds are measured in game
  time, not counted in steps. "What the hero has" says whose each move is. New: What every part stands on (today's
  figure stays behind a switch; a pose feeds play, not only the picture; the two editions and the 3D engine; the three
  bodies; online and replays; what a move owes to enter Emberdeep's game), Part 0 (seven faults still in the code, to
  mend first: named there, not fixed here), four stations Part A missed (A6 to A9), Part F's map as v0.170.2 left it
  and what binds it, and The owner's calls, open (ten, each with the call the plan goes by until then).

## 0.170.2 (2026-12-18)

- **Emberdeep**: the playground's new moves answer to the engine's own third-person keys: E (a pad's Y) is use: talk,
  open, pick up, throw; J (X) is the sword alone, so a swing by the chest is a swing; and the twirl no longer takes a
  face button of its own: a quick full turn of the stick twirls (Super Mario Odyssey's spin), as T and the right mouse
  button do, on the side course too. On a phone the use button stands where the twirl's was. (The owner: a whole button
  for one move.)
- **Tools**: the playground's test presses E at the chest and goes round the keyboard's eight ways for a twirl; it
  holds a key until each hero moves, from where he stood (a fixed half second could be too short on a busy machine).
- **Docs**: Emberdeep's contract says the playground's keys and points to the plan of moves; the plan's Progress
  marks F5's first half.

## 0.170.1 (2026-12-18)

- **Docs**: `docs/HANDOFF-MOVES.md`, the hero's moves to come, a plan: two briefs to four models at the owner's word
  (Grok 4.7 and MetaMuse 1.3, then GPT 6.3 Astra and Gemini Carbon 4 with their answers in hand; then the controller
  and the animation system to all four), every suggestion checked against the engine and ordered into Parts A to H:
  what the engine has and the playground doesn't show; the animation system's foundations (one order of layers, an
  action defined once, masks, added reactions, changes that keep motion, the gait's clock, locked feet, contacts, one
  bus of events, the three bodies by one dial, tools to judge motion); the feel; slopes; climbing and water; the
  controller (no wheel for moves; one readied thing, quick slots) and everyday things; reactions; social life. With the
  rules of feel, the bigger playground and the best-loved moves to learn from. The map points to it.

## 0.170.0 (2026-12-17)

- **Emberdeep**: the playground is Emberdeep's own now, and here to stay (D259): the Gallery's new PLAYGROUND reel opens
  it, or `#playground`. Every move a hero can make, to try in the hands, with Emberdeep's heroes: a top-down yard
  and a side course. In the yard each hero comes in two versions, and G switches them where he stands: as the game
  plays him (the game's own hero code and keys, his skills, dodge, potion and swimming, training dummies to swing
  at) and with the new moves (the analog body and the natural walk, every jump, climb, crate, rope and pole the
  engine has, and the yard's things, some of them captured). N takes the next hero. So a new run can be judged
  beside the game's, and kept while a new swing is not. The signs over the yard's things show with the new moves
  only. The side course has the new moves only. Nothing done there is saved. On a phone: the version's own buttons,
  and BACK, HERO and GAME / NEW in the bar.
- **Emberdeep**: the Gallery's new CLIPS reel plays every captured clip the page carries, by name, with the line that
  plays it (`rig.clips.play('Victory')`); its last entry opens the Mocap Lab, which plays every library.
  `#gallery/clips/yard:wave_hello`. Where eight reels do not fit one row (a longer language on a phone), they take
  two.
- **Emberdeep**: the title menu (in the play file) no longer has Every page: the list stays in Settings (Keys & help) and in
  town. To check now stands below the Gallery.
- **Emberdeep**: addresses: `#playground/side`, `#playground/yard/<hero>/<game or new>` (`#playground/yard/codex/game`).
  `window.__ed.PG` is the playground's handle (`PG.state()`, `PG.hero(id)`, `PG.version(v)`).
- **Mocap**: the yard's twenty captured clips are a set of the store, `src/mocap/sets/yard.js` (`MOCAP.YARD`), so
  `tools/anim-find.mjs` finds them and the handoff package carries them.
- **Tools**: `tools/ed-playground-test.mjs` (`npm run test:playground`, the suite `ed-playground`): every hero in both
  versions, from one place, the training dummies hit, the side course's jumps, the way back to the Gallery with
  nothing saved, the Clips reel and every address, and a phone's buttons. The language test reads the playground's
  screens and the two new reels in the three test languages.
- **Tools**: the quarter test reads the play file's new title (To check below the Gallery, no Every page) and reaches
  the list where the game's Every page goes; the party census pins the playground's and the Clips reel's player-1
  uses.
- **Tools**: `tools/ed-words.mjs` takes a `{key:action}` whose action is in a part's own key map (an object literal
  named `..._INPUT` or `..._KEYS`), as the playground's versions have keys of their own.
- **Tools**: the Moves Playground lab is gone from the Labs page and the build (`examples/moves.html`): the
  playground is Emberdeep's. The play file sends its old addresses there: `?play=moves` to the Gallery's PLAYGROUND
  reel, `?play=moves#yard` and `#side` to the yard and the side course.
- **Docs**: the map, the tour, the guide, the clip card, the character guide and the handoff package's README send a
  builder to the playground first, to see what a body can do and what captured movement there is. Emberdeep's
  DESIGN.md: "The playground" and "The gallery's CLIPS reel". D259.

## 0.169.1 (2026-12-17)

- **Docs**: the 52in1 plan is done, Part M too: where each thing found at the hand-in went, and how the next build goes in. Emberdeep's TUNING.md
  says whose the balance is (D254).
- **Tools**: 52in1's checker as the day left it: it no longer reads a page's lines and translations, which are the game's own (52in1's hourly import
  stopped translating games the same day, the owner's word). `tools/lines.mjs --check` still holds ours to the standard.
- **Tools**: `tools/ed-character-test.mjs` waits as long as a busy machine needs (up to a minute) for each moment it watches for; the gallery had
  once taken more than its eight seconds beside eight other suites.

## 0.169.0 (2026-12-17)

- **Engine**: the roaming hero runs with weight, on request (`new E.Mover({ analog: true })`, section 17q; a 3D
  platformer's hero in a ground view). The stick's push is its speed, from a creep to `run`, and the sprint
  trigger's travel takes it on to `sprintSpeed` (`sprintK`; an input action named `walk`, held, is half a stick on
  a keyboard). It gathers speed and brakes (`analogAccel`, `analogBrake`), turns on the spot from a stand and in a
  banked arc at a run (`analogTurn`), skids out of a run thrown the other way (`analogSkid`, `skidding`), comes out
  of a roll running, and jumps onto a knee-high step at full speed. It swims, shimmies and pushes as fast as the
  stick is pushed. With `staminaMax`, the end of its breath shows (`tired`), and out of it, it drops to a jog.
- **Engine**: what a game may ask of that body: `lock`, a thing it keeps its face to as it moves round it
  (`lockSpeed`, `lockStance`); `limp`, hurt in a leg, up to 45% slower; `wade: true`, shallow water on open floor
  tagged `'shallows'`, up to 40% slower (`wading`, `wadeDepth`).
- **Engine**: of any `E.Mover`: `crawl: true`, hands and knees when it moves crouched (`crawling`, `crawlSpeed`), and
  `notice`, the things a lively body's head turns to as it comes by (`noticed`, `noticeRange`). Of any `E.Body`:
  `stepDown`, how deep a step it walks down with no fall.
- **Animation**: a natural walk and run, on request (`gait: true` in a Humanoid's state or options, or
  `E.style.gait = true` for a whole game; an analog body asks for it): opposite arm and leg, feet that stay where
  they are planted at any speed, a run with both feet off the ground, hips and shoulders that turn against each
  other, and a jump that throws up a knee and reaches for the landing. With it, from the state: a stop that ends on
  both feet (`halt`), `tired`, `limp`, `wade` (drawn cut at the surface, rings spreading: `colors.ripple`) and
  `sheathe` (its blade at its hip for a talk or a chest). With any walk: `lean`, `bank`, and `ground`, each foot on
  its own step and the hips riding smoothly.
- **Engine**: what changes for a game made on 0.168.4: nothing, unless it asks. Every kit's title and play, and three
  of Emberdeep's scenes, filmed beside 0.168.4's, are the same pixels. The agent edition has none of it.
- **Engine**: text takes `outline: true` for the dark outline it has by itself, as a figure and a sprite do, in both
  editions. It had drawn the outline in whatever color came before it.
- **Animation**: the Moves playground's yard (`examples/moves.html#yard`, a Temporary lab) plays all of it, with
  Emberdeep's Wanderer and things to do: a chest, a herb, a lever, a villager to talk to, a bench, a tree to chop
  down, a rod to fish with, a bow, a charged spin, shallows and stone steps. Twenty captured clips
  (`src/moves.clips.js`: Quaternius's and Mesh2Motion's libraries, public domain, and one wave from CMU's). On a phone
  its buttons stand in two columns under the right thumb, with SPRINT and LOCK among them, and say what they do where
  he stands: USE, GRAB, CAST, REEL, BOW.
- **Tools**: `npm run test:mover-analog` (`tools/mover-analog-test.mjs`, no browser): its speed, weight, turns, skid,
  lock, limp, wading and crawl; the feet that don't slide and the limbs that don't stretch; stairs; what it notices;
  its drawing in every view; random runs. The kit diet takes the analog body out of a kit that never asks for it.
- **Docs**: the card, the guide and the lab's entry say all of it.

## 0.168.4 (2026-12-17)

- **Emberdeep**: its head names every tag of 52in1's that fits it, fifteen, where it had five: co-op, versus, race, loot, boss fights, fantasy and
  the rest, so the wall's filters find it by them. The play file takes the same list; its own five are gone (D258).
- **Tools**: 52in1's checker as of 2026-12-17 (`vendor/hub/catalogue-check.mjs`): any number of tags from two up. The session client, the harness and
  its round are the same files.
- **Docs**: D258; the 52in1 plan says what the standard changed.

## 0.168.3 (2026-12-17)

- **Rendering**: the 3x5 font's accented capitals read as themselves: the letter whole with its accent over the line, where É read as 2 and Ñ as
  R (D257). French, Spanish and Portuguese small labels; no layout moves.
- **Tools**: `tools/font.mjs` shows and encodes them. The contract test asks for the 3x5 font itself (it had been given the 5x7, so what it
  held of the small one was never checked).
- **Docs**: D257.

## 0.168.2 (2026-12-17)

- **Emberdeep**: a slime's pounce reaches you. It was tested a unit short of where a hero's body holds a monster off, so it never landed on
  anyone, standing or walking: none of 24 in 80 seconds, now 20 of 22. Its numbers are as they were.
- **Emberdeep**: in a race on 52in1 (parallel, ghost) the hub's own scores no longer lie over Bag, Map and Back on a phone, where they took the
  taps, nor over the small map at any size: the buttons stand beside them, or under them on a phone held upright, and the map below (D256).
- **Emberdeep**: a touch button keeps a long word of its skill's name whole, in smaller letters: Lightning, where it read Lightni-ng.
- **Tools**: `node tools/ed-hub-test.mjs --corner` holds the buttons and the small map clear of the hub's scores at nine sizes, and opens and
  closes the bag with a finger there; `tools/ed-lang-test.mjs` reads a race's screens with their stand-in (`?hubtest=round,panel`).
- **Docs**: D256; DESIGN.md, the corner under 52in1's scores.

## 0.168.1 (2026-12-17)

- **Tools**: the suites run several at a time (`tools/test-run.mjs`, `--jobs`): as many as the machine has room for, the longest first, the
  longest of all in six parts. What fails beside others runs once more alone before it counts, and is named for its test to be
  mended (D255).
- **Tools**: a suite that has passed on the very tree at hand isn't run again (`--again` runs it): `npm test` after a merge runs only
  what the change's own run did not.
- **Tools**: nothing is held to a size any more (D252): the play file's three limits, which failed the build, and the manuals' and kits'
  token budgets are gone. The build and `npm run doctrine:check` say how large things are.
- **Docs**: balance is the players' (D254): nothing in Emberdeep is tuned or measured for fairness unless the owner asks, and a new hero's
  checklist no longer says to. A thing that can't do what it was made to do is a bug, and is mended.
- **Docs**: translations are made by hand, and 52in1 makes none (D253): what spoke of its translator says what is so. A translation put in the
  play file's head shows in all of Emberdeep.

## 0.168.0 (2026-12-17)

- **Emberdeep**: the one file plays 52in1's online rounds. `index.html`, 52in1's my-3d2dge, opens on Emberdeep, and now joins a round as
  Emberdeep's own page does: the race and the ghost race, moments, one world together or against each other. Its head says what
  Emberdeep's says, read from its template as the file is built, so the two never differ (D250).
- **Emberdeep**: the one file opens its title once Emberdeep's part of it has arrived, about a third, not the whole: on a phone 2.7 s in place
  of 5.5 on good 4G, 5.2 in place of 13 on slow (D251).
- **Emberdeep**: opened for a round, the one file is Emberdeep whatever its address says, and a copy that cannot start tells 52in1, which
  plays on without it, where on its own it falls back to the list.
- **Tools**: the package for 52in1 is one game, the play file and its three covers (`tools/package.mjs`), and `--check` walks and plays that file:
  every screen in the three test languages, the attract mode, every online mode.
- **Tools**: `tools/hub-test.mjs` plays the whole of hub-check's plan on the play file, the short one on Emberdeep's page, and a play file whose home
  is broken in the scripted hub; `tools/quarter-test.mjs` holds back the rest of the file until the title shows;
  `tools/catalogue-test.mjs` holds the play file's tags to Emberdeep's.
- **Docs**: D250 and D251 (D145, D159, D244 and D248 marked); the 52in1 plan's Part M, what the owner answered and how a build goes in.

## 0.167.3 (2026-12-17)

- **Tools**: the suites can't be steered by a controller plugged into the machine they run on (`tools/browser.mjs`, through which every one of
  them opens its browser; D249): someone's thumbstick had moved the title's highlight and joined the brawler while `npm test` ran.
- **Tools**: `tools/hub-test.mjs` no longer asks that a client has taken a thing the host made as the round ended, which is still on
  its way. `tools/players-test.mjs` checks that a page finds no controller but a test's own.
- **Tools**: `tools/ed-net-test.mjs`: the blows that should fell a player online are not left to the trial hero's 5% chance to
  evade, nor to a roll pressed just before one, either of which failed it once in a dozen runs.
- **Docs**: D249.

## 0.167.2 (2026-12-16)

- **Docs**: the 52in1 plan names the commit of its last part.

## 0.167.1 (2026-12-16)

- **Docs**: the 52in1 plan (`docs/HANDOFF-52IN1.md`) is closed but for Part M, the hand-in, which is the owner's: every part's version and
  commit, what 52in1's checker says online and why each note stands, what a person should still play, and the open calls. The four
  designs the parts were built from are folded away (`git show 744d00c1:docs/HANDOFF-52IN1-G.md`, `-HI`, `-J`, `-KL`), and the files that
  named them say so.

## 0.167.0 (2026-12-16)

- **Emberdeep**: it tells 52in1 when play starts, as its catalogue now asks of a game that can (`hub:play-start`, the signal `52in1:playing`): once a
  page, as the player's hero has landed and is free to act, never on the title, in a clip, for the autopilot or in a round; nothing
  listens outside 52in1 (`hubPlaying`, `src/emberdeep/98-hub.js`; D248).
- **Tools**: `vendor/hub/` has 52in1's newest catalogue checker, which knows the tag (its other files are unchanged); `tools/ed-hub-test.mjs`
  checks when the signal comes and when it must not.
- **Tools**: `tools/ed-lang-test.mjs` asks 2 pixels between two headings or key names side by side, the gap the game itself keeps, not 3.
- **Docs**: the 52in1 plan says what changed in the three standards since it was written; D248.

## 0.166.3 (2026-12-16)

- **Emberdeep**: playing together and 52in1's rounds hold their words in the three test languages: the PLAY TOGETHER lobby, a party's and versus' HUD for
  two to four on one screen and split, a guest's panels, the round's clock, seats, count and banner, a ghost race's names, the moments,
  a shared world, and the round's own card, which keeps its controls and its heroes' size on a 667 x 375 phone in taller letters too.
- **Emberdeep**: a split screen's level card stands once over every view where a view has no room for its rules (`SPL_cardOver`; D247): taller letters
  in low or narrow views, and any language on a phone on its side split in three or four, where the rules ran under the touch buttons.
- **Emberdeep**: English faults found with them and fixed: on a phone on its side the 3-2-1 and GO stood half behind the level card's
  rules; a split's words, prompts, level card and rivals' arrows stood under the touch buttons, and a friend's plate and name under the card;
  a place's names stood under the card in the quarter view beneath the buttons at the top, on a phone held upright; on a TV two
  players' points' lines ran off the screen and over each other's half, and "You are down" ran under Codex's SCRIPT; a notice of two rows or more
  covered the pause menu's title and first button where no room was left over the panel (it now stands under the panel, or at its left).
- **Tools**: `tools/ed-lang-test.mjs` reads 66 more screens at each size (playing together and the rounds) on pages that keep their own clock, so a run is the same each
  time; 1,347 screens in all, 12 to 16 minutes (two parts side by side: the walk and the new pages; --size and --screens take less).
- **Tools**: `tools/phone-test.mjs`: a finger's flick that a busy machine stretched into a drag goes again (the kart's results menu).
- **Docs**: DESIGN.md (the plates, the split's card, a round's HUD, what a screen owes); D247.

## 0.166.2 (2026-12-16)

- **Emberdeep**: every panel holds its words in the three test languages. The CHARACTER sheet's rows are as tall as their words, what a
  line means is never cut (a long one takes a second row: English too, on a phone on its side), names stand at the right and values
  at the left in a right-to-left language, and its arrows fit their boxes. The bag held upright gives its powers list room; the readout
  under the doll takes a second row of words where three don't fit; Cobb's counter keeps clear of a footer of two rows; the anvil's and the
  altar's lines keep clear of their boxes; a tooltip keeps clear of a phone's Back.
- **Emberdeep**: a word of the HUD that an open panel would cover in part is left out whole, in every language (`UI_say`; D246): no half words, or
  slivers of them, beside the bag, the shops, the pause menu and the death panel. English shows the difference where it had them too:
  LV's foot under the bag and the shops on a TV, the points' line under the pause menu, the place's first letters beside a shop on a
  phone on its side.
- **Tools**: `tools/ed-lang-test.mjs` walks a TV (1920 x 1080) and a 640 x 360 phone too, reads the sheet's pages, the shops with an item on their counters and the
  tooltip in four places of the bag's row, and holds every screen to the rule above.
- **Docs**: DESIGN.md, "What a screen owes the three test languages"; D246.

## 0.166.1 (2026-12-16)

- **Emberdeep**: the title's menu keeps clear of its head in every language, the play file's longer one too (up to nine items with a save): where the
  letters are taller (Chinese, Arabic) the rows close up, then stand in two columns, and the hero's stage between them and the logo
  stays open; on a phone on its side the menu stands beside the head, or under the logo, in columns as narrow as their words. The columns
  run from the right in a right-to-left language. English is unchanged (DESIGN.md, Title).
- **Tools**: `tools/ed-lang-test.mjs` reads the play file's title at every size (`play-title`), holds both titles' logo clear of the line under it and their
  buttons to 44 CSS pixels under a finger, and takes any size (`--size 640x360@3t`).
- **Docs**: `docs/HANDOFF-52IN1-NOTES.md`, empty now, is gone.

## 0.166.0 (2026-12-16)

- **Tools**: `tools/package.mjs`: the package for 52in1 (the plan's Part L), after a build: `games/emberdeep-vX.Y.Z.html`
  (Emberdeep stamped with the commit and the commit's date, and marked as standing alone, D148),
  `games/my-3d2dge-vX.Y.Z.html` (the play file, stamped) and each game's three covers (`covers/<slug>/0.jpg` to
  `2.jpg`, 1920 x 1440 at quality 90, on the repeatable clock: the same bytes every run): the title, then moments of play
  chosen by reading their frames (the Cinder King's fight and the Frost Nova in the Proving Grounds; the play file's Hall
  of the Road, its HUD hidden by the player's own key, and the Codex in flight at depth 9). A trial goes under
  `check-output/` (by default `check-output/package`; `--test` is the suite `package`: the package offline and its
  covers, 52in1's strip rules, not blank, no two alike); `--check` is the hand-in: on a clean tree (`--force`: stamped
  `-dirty`) it runs every check, 52in1's live files against the pin, the checker against the wall, each game filling the
  window at 1600, 2100 and 1200 x 900 and on a phone either way up, the play file in the three test languages (and its
  title by the language test), Emberdeep's language, attract-mode and session-harness tests on its copy, and moves the
  package to `examples/PACKAGE` (git-ignored, never cleaned by the build) only when all of them pass (D241 to D243, D245).
- **Tools**: `tools/filmstrip.mjs` exports its repeatable clock (`repeatable`; pads from `window.__pads`), and runs its command
  only when it is the script run: `tools/ed-attract-test.mjs` and the package's covers use the one copy (D242).
- **Tools**: `tools/stamp.mjs` exports its stamp (`stampOf`, `stampText`); `npm run stamp` is unchanged.
- **Tools**: `tools/catalogue-test.mjs --package <dir> [--online | --library <games.json>]`: 52in1's checker on a package, each
  game held to its page with its covers counting, named, stamped and marked as the package's; the wall's two notes
  written down with what they mean (the Emberdeep on the wall is an early build of this one; the play file's build there
  is replaced, as 52in1's import never adds one), and "emberdeep is on the wall" a failure (D244).
- **Tools**: `tools/ed-lang-test.mjs`: a control its own overlay draws after a text, partly over it, counts as covering it outside
  a panel too (a title's button over its subtitle), where a window over the HUD still hides what it covers.
- **Tools**: `tools/hub-test.mjs` plays Emberdeep's finish on any Emberdeep named (a package's copy too);
  `tools/ed-attract-test.mjs --page <file>` plays another copy of the page.
- **Tools**: The play file's list: its intro's Play Emberdeep → keeps the address's `?lang=`, as every other link of the list
  does (the package's check found it dropping it).
- **Docs**: `AGENTS.md`: a row for the package and its checks, and the package in "What is what"; the plan's Part L as built
  (L1 to L3, the checker's notes online, the play file's title in zh-XC to fix before L-2, Progress) and Part M (the
  play file replacing the build on the wall, the owner's question on the early Emberdeep there, what ingest leaves to the
  session); D241 to D245.
- **Tools**: a change to `tools/slim.mjs` runs every suite, as the rest of the build does.

## 0.165.0 (2026-12-16)

- **Emberdeep**: its own card before a 52in1 round: the players lined up as their heroes, each in his seat's colour on a rune circle, his
  name over him, READY under him once he is, over the place the round begins in, dimmed, embers rising. It says how to win, this
  player's controls for the device in use and the seconds left; READY is Enter, Cross or a tap, MORE TIME is T, Triangle or a tap. The
  heroes look round and tap a foot, cheer as they ready, and sit while you ask for more time. Online co-op lines up the Wanderer,
  Codex and Dan as their players will play them, versus four Wanderers; a round of moments says what the first one asks. Nothing on it changes the
  round (`src/emberdeep/98-hub-card.js`; DESIGN.md, Sessions (52in1); D237 to D239).
- **Tools**: `tools/ed-hub-test.mjs` 11, the card (`--card` alone): keys, pads and taps answer once each, nothing pressed on it moves the round,
  no `Math.random` and no particle, one card a round of moments, every seat its player's hero in co-op, none on a server;
  `--card-shots` writes it at 1 to 4 seats on a laptop, a TV and three phones, in the race, a moment, co-op and versus, in en-XA, zh-XC and ar-XB.
  `tools/hub-test.mjs` checks every player's copy drew its card; `tools/ed-lang-test.mjs` reads the race's and co-op's in the three test
  languages, at 667 x 375 too. Test flags: `card` in `?hubtest=`, with `?moment=ID` and `world` too, and `?hubplayers=N` for each (D240).
- **Docs**: DESIGN.md (Sessions: the card, its guards, the test flags; Words: `98-hub-card` lineup); D237 to D240; the plan's Part K.

## 0.164.0 (2026-12-16)

- **Engine**: `E.Hub`: a local round can open with a card, `join({ card: true, local: { card: seconds } })`, played as 52in1's harness plays
  one: the first card event at `ready()`, the stand-ins ready one after another (`readyAt`, else 1 + 2i s), `more` ten seconds more and
  taken back by a second, paused while more than half ask, the start half a second after it says starting. The card, the start,
  time-up and the end are stepped on E.Hub's own clock, never a timer, so a virtual clock reaches each on the same frame every run
  (D235). A server's copy answers nothing on a card: `S.answer()` is false there (D236). The manual names `moreKeys` and
  `local`'s `card`.
- **Tools**: `tools/fixtures/hub.html?card=1` takes its own card, so 52in1's harness proves E.Hub's answer keys: `tools/hub-test.mjs`
  plays it in parallel at 2, ghost at 4, moments at 2 and co-op hosted by a server. `tools/fixtures/hub-host.html` sends a card event
  (`host.card(i, state)`, `host.cardAll(state)`) and keeps what the hub took (`cells[i].answers`). `tools/contract-test.mjs` 22, on both
  editions: the local card's course, a pause and its release, the pads, a round without a card, a server's copy.
- **Docs**: D235, D236; the plan's Part K (K-1).

## 0.163.0 (2026-12-16)

- **Emberdeep**: fight each other online: in 52in1's shared world (versus) two to four players, each on their own device, meet in the
  Proving Grounds (`docs/HANDOFF-52IN1.md`, Part J-3; `src/emberdeep/98-net.js`; DESIGN.md, A shared world; D228 to D234). Every hero is
  the same trial Wanderer, three lives each and three minutes, the waves at everyone; a rival who falls within five seconds of your blow is
  your knock-out, whatever felled him, and the last hero standing has won, or the most knock-outs when the time is out. You strike, roll and
  are struck at once on your own screen; a roll pressed before a rival's blow falls saves you, whatever your connection; who is out for good
  looks on.
- **Emberdeep**: online, co-op too: a blow shoves you as it makes you wince, not a quarter second after; another player's broodlings no longer
  vanish on your screen; a slime's halves slide apart, where they jumped; a rise drops you in level with the host's copy. In every 52in1 round the map shows where you stand from the 3-2-1 on.
- **Emberdeep**: the page's head says `shared-world versus 2-4`, with its goal, its controls and its length.
- **Engine**: `E.HubWorld`: `W.moved(dx, dy, age)`, a shove the host says it gave the player's own thing: made as its word comes, drawn slowing
  down, and measured as no error. A thing born goes from where it was born to its first record, however late that comes, where it stood and
  then jumped.
- **Tools**: `node tools/hub-sim.mjs --page examples/emberdeep.html` plays versus too (`--play`), in every check it has, and `--fair N` plays
  rounds between heroes alike: what the host's player has over the others; `tools/ed-net-test.mjs` has versus and its pictures (7); 52in1's
  harness runs it as it runs co-op.
- **Docs**: `src/emberdeep/DESIGN.md` (A shared world: versus), `src/emberdeep/TUNING.md` (Versus online: its length, what it sends, how near
  the copies are, how even it is), the plan's Part J; D228 to D234.

## 0.162.1 (2026-12-16)

- **Tools**: Emberdeep's page carries its own script without its comments and spacing (`tools/slim.mjs`, used by the build; it was the
  play file's alone, D187): nothing renamed, a statement to a line, the sources and the engine in the page as they were. The page is 4.1 MB
  in place of 5.4, and with a translation in each of 52in1's 79 languages 23.7 MiB of the 25 a game may take (it was at 24.9). D227.
  `tools/ed-attract-test.mjs` finds the clips in the script with or without them.

## 0.162.0 (2026-12-16)

- **Emberdeep**: play it together online: in 52in1's shared world (co-op) two to four players, each on their own device, go down the five depths in one descent and slay the Cinder King as one; the waystone waits for everyone, a friend beside you raises you, and each has his own loot, bag and skills
- **Emberdeep**: online your own hero walks, rolls, casts and strikes the moment you press; a blow you had already rolled from when it landed is dodged (Dodge grace online, Physics & world, Together); nobody's open bag, fall or perfect dodge stops the world
- **Emberdeep**: a shared world can be hosted by a server with no player: it draws a plate for every hero, silent, its keys playing nobody
- **Engine**: `E.HubWorld`: `input.steady` reads each player's frames evenly, as late as nearly every one of them comes; `avatar.loose` takes no error while an action carries the player's own thing; a place as built is each thing's first record, and a thing whose records come seldom goes on at the pace of the gap between them, not of a frame (it darted off)
- **Tools**: `node tools/hub-sim.mjs --page examples/emberdeep.html` plays a round of whole copies of the built page with no browser, in 52in1's own round and poor network, each client compared with the host; `--census`, `--purity`, `--replay`, `--measure`; `tools/ed-net-test.mjs` drives the shared world in Chromium (new suites `ed-net-sim`, `ed-net-census`, `ed-net`)
- **Docs**: DESIGN.md, "A shared world (52in1)", with what new content files for it; TUNING.md, A shared world; D222 to D226

## 0.161.0 (2026-12-16)

- **Engine**: new module `hub-world` (`E.HubWorld`, needs `hub`; both editions): one world for up to four players of a 52in1
  shared-world round, co-op or versus. The host's copy (or a server with no player) runs it; the others send their player's
  input, predict him and draw the rest as the host sends it, a little behind. Things by kind (`list`, `pack`, `born`, `make`,
  `apply`, `gone`), places every copy builds alike (`W.declare`, `W.adopt`), events once each and in order (`W.event`),
  `W.input(id)` read as `game.input`, corrections that glide (`W.offset()`), a hidden host's world kept going.
- **Engine**: `E.Hub.join`'s `local` round takes `play` ('co-op', 'versus').
- **Tools**: the 52in1 fixture (`tools/fixtures/hub.html`) plays its shared world on E.HubWorld, co-op and versus;
  `tools/hub-sim.mjs` compares the copies' worlds in 52in1's own round (what each draws against the host's, presses, words,
  the finish, the same seed twice); `tools/hub-test.mjs` runs a server for each way a shared world is played and fails on a
  fault or a malformed message; `--quick` takes in a shared world.
- **Tools**: a module's file name may have a hyphen (`engine-lib`, `version`, `test-run`).
- **Docs**: the 52in1 plan's J-1 (D217 to D221), the modules' README, `docs/KITS.md`, `API.md`, `AI_GUIDE.md`, `AGENTS.md`.

## 0.160.0 (2026-12-16)

- **Emberdeep**: split screen (`docs/HANDOFF-52IN1.md`, Part I; `src/emberdeep/88-split.js`; DESIGN.md, Several heroes; D210 to
  D216). PLAY TOGETHER's lobby has a VIEW, for co-op and versus: one screen, as before, or Split screen, where each of two to four heroes has a
  view, a camera, a HUD, a minimap and a level card of his own: side by side, stacked on a tall screen, a grid for three and
  four. Nobody is held to one screen: everyone goes his own way, with an arrow at his view's edge to each friend out of it.
  Notices, a boss's name, talks and panels are drawn once over every view; three views' spare corner has the map and
  everyone's life and skills. Player 1's mouse aims through his own view; what shakes or flashes does so in the views near it. A
  player who joins or leaves, a window resized and a phone turned lay the views out again. In versus each view has its hero's lives and
  arrows to his rivals; the wave, the clock and the scores, the 3-2-1 and the result stand once over them all. The world plays the same however
  many views draw it. One player alone, a party and a versus round on one screen play exactly as before.
- **Emberdeep**: the page's head says `split-screen co-op 2, split-screen versus 2`: three and four play split too, but cost a phone too much (measured:
  TUNING.md, Together).
- **Tools**: `tools/ed-party-sim.mjs`: a new group, split (the same seeds in two, three and four views and in one picture play the
  same world, its random numbers too, versus' rounds among them; whose view is whose, the cameras, seats that come and go). `tools/ed-party-test.mjs`: a
  new group, split (two to four views at eight sizes of screen, aim, tooltips, shakes, panels, the portal, a fall and a raise, a
  player who comes and goes; depth 1 from the title to its end split, by two pads and by the keyboard's two halves; a versus round split, by two pads, to its result and a rematch), and
  `--perf`, what one to four views cost on a phone.
- **Docs**: `src/emberdeep/DESIGN.md` (the split screen: what a draw must not do, whose picture it is in), `src/emberdeep/TUNING.md`
  (what a split costs), `docs/CONTROLS.md`, `AGENTS.md`, the plan's Part I; D210 to D216.

## 0.159.1 (2026-12-16)

- **Emberdeep**: a round in 52in1 opens on the hero. Through the hub's card and the 3-2-1 the camera stood on the depth's corner
  and jumped to him at GO, because it is aimed by the step of the world, which waits; now the wait aims it too (`lookAfter`).
- **Tools**: `tools/ed-hub-test.mjs` checks that the hero is in the middle of the picture before GO.

## 0.159.0 (2026-12-16)

- **Emberdeep**: versus (`docs/HANDOFF-52IN1.md`, Part H-3; `src/emberdeep/87-versus.js`; DESIGN.md, Several heroes; D203 to
  D209). PLAY TOGETHER's lobby has a MODE row: turned to versus, two to four players fight each other in the Proving Grounds
  while the waves keep coming at everyone. Each plays a trial hero, the same every time for his character, so nobody's own
  hero or save is touched. After 3-2-1 every blow, spell, summons and keg finds a rival as it finds a monster: a share of it
  lands, a quarter of a life at most, no stun holds longer than half a second. Three lives each and three minutes: a fall is a knock-out
  for the last rival who struck within five seconds, whatever felled him, and he drops in again clear of them; the last who stands
  has won, or the most knock-outs when the time is out. The clock and everyone's lives and knock-outs stand at the top; the result has a
  rematch. One player alone and a party in co-op play exactly as before.
- **Emberdeep**: the page's head says `same-screen versus 2-4`; on a phone held on its side the lobby's rows stand side by side.
- **Tools**: `tools/ed-party-sim.mjs`: a new group, versus (the rules by hand, every skill with every rune on a rival, bots playing
  rounds), and `--fair <n>`, the win rates between characters (TUNING.md, Versus). `tools/ed-party-test.mjs`: a round of versus played to its end
  and again by two stand-in controllers, and by the keyboard's two halves; who joins, leaves and loses a controller in one; pictures
  of it on a laptop, a TV and a phone.
- **Docs**: `src/emberdeep/DESIGN.md` (versus: whose doing a blow is, what a new skill or hazard owes it), `src/emberdeep/TUNING.md`
  (the Versus knobs, the win rates), `docs/CONTROLS.md`, `docs/CHARACTERS.md` (a fair match), the plan's Part H; D203 to D209.

## 0.158.1 (2026-12-16)

- **Engine**: a player who joins (section 10j, `addPlayer`) has his controller's rumble and keeps the keys and buttons he
  rebinds. His stand-in screen has no canvas, which `input.rumble` took for a game with no pads; and `settings.playerBindings`
  was checked as one player's bindings, so every key in it was dropped (it has a type of its own now, `'players'`: players 2 to
  4, each checked as `bindings` is). A pause stops every player's rumble, not player 1's alone. The kits that seat two had
  both faults (D202).
- **Emberdeep**: a friend's controller rumbles by the engine's own hand now, the workround gone.
- **Tools**: `tools/players-test.mjs` holds both: the rumble his alone and stopped by a pause; what he rebinds held, saved, and his
  again when he joins after a reload; nonsense in the saved setting left out.

## 0.158.0 (2026-12-16)

- **Emberdeep**: play together on one screen (`docs/HANDOFF-52IN1.md`, Part H-2; `src/emberdeep/85-join.js`; DESIGN.md, Several
  heroes; D196 to D202). PLAY TOGETHER on the title opens a lobby for two to four: Options on a controller takes a card, or 2
  on the keyboard its right half, player 1 then playing on the left (both halves in `docs/CONTROLS.md`); each turns his
  heroes with left and right and says he is ready, and player 1 starts, in Emberhold. In play a controller joins at any
  time: its player chooses his hero and drops in beside the others. A friend's hero has a save of his own (one a seat and
  a character) and, where he is more than two levels under player 1, is raised to two under with gear to match, what he wore
  in his bag and his own points unspent. Each player has his own keys, prompts and key names, vibration, pause menu, bag,
  skills, passives and shops, one panel at a time, his name on it; his pause has LEAVE THE PARTY. A controller that goes
  opens its player's pause, which the others can work, until it is back or he presses Options on another. Never in a 52in1
  session or a scene. One player alone plays exactly as before; the title has one item more.
- **Emberdeep**: in a half of the screen the line over the skill bar keeps clear of the gold, and the Codex's pages and Dan's
  brood of the points; any player's map and labels keys show the map and the labels; another hero no longer clears player
  1's gyro aim.
- **Emberdeep**: Settings, Controls has a page for each other player (Player 2 to 4: his keys or buttons, changed and kept);
  while two share the keyboard player 1's page shows his half, to read.
- **Emberdeep**: the page's head says `same-screen co-op 2-4`, and `hub:controls` names the second keyboard player's keys.
- **Tools**: `tools/ed-party-test.mjs` joins, plays and leaves by stand-in controllers and real keys: the lobby (on a laptop, a TV
  and a phone either way up), drop-ins, saves, lost pads, a guest's panels, touch, a session; two players play depth 1 from
  the title to its end by two pads, and again by the keyboard's two halves. `tools/ed-party-sim.mjs`: a new group, halves
  (no key in both halves, none twice in play, every action of `INPUT` named in both; a friend's hero caught up and saved).
  `tools/ed-controls-test.mjs`: the read-only half and Player 2's page.
- **Docs**: `src/emberdeep/DESIGN.md` (how players join, play and leave), `docs/CONTROLS.md` (two to four on one machine, the
  table of both halves), `src/emberdeep/TUNING.md` (`coopBehind`), the plan's Part H; D196 to D202.

## 0.157.0 (2026-12-16)

- **Emberdeep**: a party of heroes (`docs/HANDOFF-52IN1.md`, Part H-1b; `src/emberdeep/86-party.js`; DESIGN.md, Several heroes; D188 to
  D195): the rules of two to four heroes on one screen, played by bots until players can join (Settings, Tools, Add a bot
  companion). Monsters have more life and attack in greater numbers for each hero past the first, and every blow of theirs
  lands on every hero in its reach; loot is rolled for each hero and is his alone (a ring in his colour under it), a boss's
  chest its opener's, the experience everyone's. A hero who falls lies there and the fight goes on: a friend beside him
  holds the use key to raise him with half his life, and the next depth, the town and the portal raise everyone; only the
  last one's fall ends the run. The waystone waits for every hero who stands and says for whom; any hero may open and take the
  portal, walk out of a house, wake a boss, use a shop. The camera holds everyone, out to 0.75x, then the screen's edge holds
  them; a hero a launch pad threw off it is brought back to player 1. Two heroes have half the HUD each where there is room;
  else each other hero has a plate (life, ember, skills, potions, level, buffs), and every hero a ring in his colour, his
  prompts over his head. A perfect dodge, a finisher or an execution slows nobody else. One player alone plays exactly as
  before (step by step, random numbers included; filmstrips pixel for pixel; the balance runs to the byte).
- **Emberdeep**: the autopilot raises a fallen friend, and goes to one the screen's edge holds back.
- **Tools**: `tools/ed-party-sim.mjs`: a new group, rules (the party's rules by hand: the factors, owned loot and the chest, each kind of
  blow on two heroes, whose slow motion, falls and raising and all that breaks them, the wipe, the waystone, the portal,
  the doors, a boss's waking, a guest's use in town, the leash, the slide, the gathering); bot parties also held to the
  screen at every step, every drop's owner in the world, each depth left by everyone, a seat slain raised by a bot
  within 20 s, everyone's fall opening the death panel once.
- **Tools**: `tools/ed-party-test.mjs` (new, Chromium, a minute; `ed-party` in the suites): one player alone takes no party branch; a
  raise with the real E key, the waystone's wait, the companion's button; two to four heroes at six screen sizes, whose
  HUD is whole, its life orbs and the plates' stripes painted in place, every hero on the screen, the town and a boss.
  Pictures in `check-output/ed-party/`.
- **Tools**: `tools/ed-hub-test.mjs`: the ghost's walk is held to what an eye would see (4 px a frame, one frame in fifty
  still): on a busy machine a frame drawn twice failed it.
- **Docs**: `src/emberdeep/DESIGN.md`, Several heroes: a party's rules and the rule for a new blow, drop, slow motion, hero action and
  notice. `src/emberdeep/TUNING.md`, Together: five knobs and how they were measured. The plan's Part H (H1's line on monsters
  and allies corrected, H-1b as it landed), Progress and Handoff; D188 to D195; a row in `AGENTS.md`.

## 0.156.1 (2026-12-16)

- **Tools**: the play file carries Emberdeep's own script without its comments and indentation (`slim` in `tools/play.mjs`, by
  terser, nothing renamed or reordered): 14.1 MB where it was 15.2, 1.3 KB under its limit, so the parts still to come fit.
  Emberdeep's own page and the sources are as they were (D187).

## 0.156.0 (2026-12-16)

- **Emberdeep**: several heroes in one world, under the hood (`docs/HANDOFF-52IN1.md`, Part H-1a; `src/emberdeep/19-heroes.js`;
  DESIGN.md, Several heroes; D182 to D186): `ED.heroes` holds every hero in seat order and `ED.hero` is player 1's
  alone; every line that read the hero or player 1's input was filed in a group and turned into its helper (the hero a
  monster acts on, `AI.target`; each hero in turn; whose hit, kill or event; a hero near a place; the owner of the open
  panel, `UI_hero`; the heroes a view shows), and per-hero state moved onto the hero (a skill's chain, the execution in
  reach, the prompt, a launch pad's catch, a power's own count). Monsters choose the nearest standing hero and keep him
  a while; hazards hurt each hero in reach; a kill's XP is every hero's and its credit the one who made it; a drop is
  rolled for each standing hero; the paths lead to every hero. The hero's moves are each hero's: his own prompt to lift
  a keg and to throw it, the ring where it will land, his aim; a blow lights only the keg its own victim drops. A seat
  that leaves has his action ended (a keg in his hands set down, a victim let go). `heroLevel`, `gold` and `pickup` name
  their hero. No party in a 52in1 session or a scene; the tests seat bots (`__ed.party`). Nothing shows: one player alone
  plays exactly as before (the balance runs of the three heroes to depth 15 the same to the byte; the autopilot, the
  clips, the moments and every keg move the same step by step, random numbers included; 33 filmstrips pixel for pixel).
- **Tools**: `tools/ed-party-sim.mjs` (no browser, 21 to 25 minutes on a busy machine, ten of them the mechanics; `ed-party-sim` in the suites): the census (each literal `ED.hero` and
  `game.input` left pinned by a piece of its line, a new use failing named by its line with where to file it, a pin no
  line holds failing too; every listener of a hero's event naming its hero; `--pins` prints the rows), one hero alone at
  depths 1 to 3 (no foe given a mark, no helper's party branch taken, one world step a frame), bot parties of 2, 3 and 4
  through depths 1 to 3 (every foe's mark a hero, no NaN, the kills credited adding up and each kill its maker's alone,
  every hero killing, picking up and going down, a blast beside each seat hurting him alone), one character twice (two
  Blade Dance chains, two Codexes' pages, two Dans' brood, two execution targets, a power two heroes wear each his own, a
  powder keg each) and each mechanic with a seat taken mid-depth (every hero updated once a step; in town the seat keeps
  nothing player 1 does not).
- **Tools**: `tools/ed-clips-test.mjs`: the staged pick-up names its hero, as the event does now.
- **Tools**: `tools/ed-hub-test.mjs`: the time-up check reads the copy's score in the task the time-up came in: read later, a kill the
  copy's bot made meanwhile failed it on a busy machine.
- **Docs**: `src/emberdeep/DESIGN.md`, Several heroes: the list, the groups and their helpers, the census rule, a new hazard's, loot
  roll's and hero move's rule, the seats; 19-heroes.js among the core files; the BUS events name their hero. The plan's
  Part H (H-1a as it landed) and Progress row; D182 (one list), D183 (the core-file exception for Part H), D184 (monsters
  choose among the heroes), D185 (no party in a session or a scene), D186 (what stays player 1's until H-1b and H-2, and
  where H-1a differs from the design).

## 0.155.0 (2026-12-16)

- **Emberdeep**: the hero's moves, G-4: the void (`docs/HANDOFF-52IN1.md`, Part G; `src/emberdeep/24-moves.js`; D179 to D181).
  **Ledges:** come down on a drop (a roll that ends over it, a crushing blow that throws him, a leap) he catches the lip
  and hangs, where he used to snap back onto the floor: he climbs up by himself after a moment (Moves: Hang before climbing),
  at once on a push toward the lip or a skill (which goes off once he is up), quicker on a roll, and blinks after. A fresh
  push away lets go: he falls into the dark and stands on the lip again a tenth of his life the poorer (Letting go of a ledge),
  never slain by it. A keg in his hands falls into the dark. **Ropes** hang over the gaps a roll cannot cross wherever a
  chasm runs (the Sundered Bridges and the chasm's mixes; two to a level at most): "Swing across" by either lip. **Zip
  lines** run from island to island wherever launch pads are (the Leaping Spires): "Ride the line" by the high post, one
  way, up to 150 a second (Zip line top speed). Nothing reaches him on either; a rope rests 2.5 s after (Rope rest). **A
  landing roll** ends a launch pad's long flight and a line's ride where there is room. Both are placed from a stream of
  the level's own seed on its first step, so a level is otherwise what it was and every copy of a 52in1 round has the same;
  their ends are on the minimap. One-time tips say how. The autopilot climbs at once and never heads for a rope or a line.
  The town portal's key does nothing over the void. A ghost in a 52in1 ghost race hangs and swings where he does (the
  frame's `g`, codes 2 and 3). `__ed.MOV.stage()` takes `ledge`, `letgo`, `rope`, `cable` and `roll`. With `?moves=off`
  the game is as before Part G (a walk and rolls at a lip and a launch for each hero, and two clips, pixel for pixel against
  the build before), but that the Leaping Spires' clip and the spire lines' moment are there, without the lines.
- **Emberdeep**: a fourteenth clip, the Leaping Spires (`leaping-spires`, 28 s, depth 13): onto a launch pad and through its long arc, the roll
  out of the landing, a fight there, then down a zip line into the next. The Sundered Bridges' clip opens on a rope swing and
  has its hero catch a lip and climb back.
- **Emberdeep**: an eleventh 52in1 moment, the spire lines (`spire-lines`, reach 35 s: "Ride the lines across the spires to the
  waystone"): the bridges of the hero's island and of the next have fallen, the launch pads are gone, and two zip lines in a
  row are the only way to the waystone, the island between keeping the foes the depth gave it. Measured as the others
  (TUNING.md, Moments): the autopilot clears it in 24 seeds of 24 (14.3 s in median, 19.7 s at
  worst), a slower scripted hand (1.8 s to react, 1 s to press) in 12 of 12 (17.1 s at worst), and every hero left alone fails it.
- **Emberdeep**: the gallery's POSES reel shows Hang, Rope swing and Zip line, each with what it holds.
- **Characters**: Codex and Dan hang and swing in poses of their own: Codex by its gauntlets, the folio dangling or swinging half shut
  under them; Dan by its scythes, hooked over a lip or crossed over a rope. The Wanderer is the engine's Humanoid (hang,
  `climbUp`, swing, roll), his blade put away while both hands hold.
- **Characters**: the body contract names `hang`, `hangZ`, `swing`, `swingMove`, `reach`, `flail` and `gripZ`; three new rows of
  `CHAR_STATES` (hang, rope swing, zip line) hold every body to them: its hands within 3 of the lip or the rope, its hips 8
  under them at least; the custom-body template answers them (`npm run new:character`).
- **Tools**: `tools/ed-moves-test.mjs`: the ledges (200 rolls, 200 crushing blows and 20 arcs onto the void at depths 3 and 13, each
  ending where the collision would have put him, unhurt, in 1.6 s at most), the ropes and the zip lines (the rules they
  are placed by over 30 visits of depths 3 and 13, every one taken from ten places) and the landing roll, for each hero
  (`--only ledge|lines|roll`).
- **Tools**: `tools/ed-character-test.mjs`: every character hangs, lets go, swings, rides and rolls out of it. `tools/ed-hub-test.mjs`: the echo
  ghost hangs and swings after him. `tools/determinism-test.mjs`: a lip, a rope and a line, pixel for pixel twice.
- **Tools**: `tools/ed-reel-test.mjs`: the Sundered Bridges' clip swings and hangs, the Leaping Spires' flies, rolls and rides, the spire
  lines' moment is never won but by both lines; the runs say the lines ridden. `tools/catalogue-test.mjs`: eleven moments.
- **Docs**: `src/emberdeep/DESIGN.md` (24-moves.js's G-4, the actions' flags, the seam, the moment), `src/emberdeep/TUNING.md` (four
  knobs, the clips, the moment), `docs/CHARACTERS.md`, `docs/CODEX.md`, `docs/DAN.md`, the plan's Part G (G-4: Part G is done), its
  moments and its Progress row; D179 to D181.

## 0.154.0 (2026-12-15)

- **Emberdeep**: the hero's moves, G-3: swimming (`docs/HANDOFF-52IN1.md`, Part G; `src/emberdeep/24-moves.js`; D178). Deep water
  (the Drowned Aqueduct's canals, and any level with floodwater) is open to him: walked, rolled, leapt or knocked into it
  he swims, at half his run (Moves: Swimming speed), slow to gather way and to turn, and climbs out on any bank. Afloat no
  skill and no roll goes off: a press is refused ("No skills or rolls while swimming", once a second at most) and never
  kept for later; the flask works, and a crushing blow is a flinch. A keg in his hands is set down on the bank he left. A
  foe's storm still runs through the water to him, and the water puts his burning out. Walkers cannot follow: their paths
  lead to the last open floor he stood on, so they gather at that bank (and so they do while he flies or rolls over a
  gap on any depth: they ran at him into walls and lips before). A crushing blow toward deep water throws him off his
  feet into it (G-2 had held the hop back there). Slain in the water he lies in it. A one-time tip says how. The autopilot
  never heads into deep water, and knocked in it makes for the nearest bank. A ghost in a 52in1 ghost race swims where he
  swims (the frame's `g`, code 1). `__ed.MOV.stage('swim')` puts him in the level's best crossing (`MOV.canals()`). With
  `?moves=off` the game is as before Part G (the bank of a canal, a blow beside it and a clip pixel for pixel against the
  build before, the Wanderer's balance run the same to the second), but that the Drowned Aqueduct's clip and moment are
  there, without the swim.
- **Emberdeep**: a thirteenth clip, the Drowned Aqueduct (`drowned-aqueduct`, 25 s, depth 14): a fight in a pool with Chain Lightning, the
  storm running through the water, then from its 11th second the hero swims the length of the canal with the pack gathering at the
  bank, and climbs out to fight on.
- **Emberdeep**: a tenth 52in1 moment, the Drowned Aqueduct (`drowned-aqueduct`, reach 40 s: "Swim the flooded aqueduct to the
  waystone"): two halls of the way flooded wall to wall, the hall between them keeping the foes the depth gave it, so the
  only way to the waystone is to swim twice. Measured as the others (TUNING.md, Moments): the autopilot clears it in 24 seeds of 24 (18.7 s in
  median, 24.8 s at worst), and every hero left alone fails it.
- **Emberdeep**: the gallery's POSES reel shows Swim, over a pool.
- **Characters**: Codex and Dan swim in poses of their own: Codex skims low over the water, nose down, its covers half shut, its
  gauntlets paddling in turn and its leaves drawn out behind; Dan lies flat, half in it, its head and crown up, its scythes
  folded along its flanks, its legs kicking and its tail sculling under the surface, seen faintly through it, and keeps
  clear of a bank ahead as the Wanderer's body does. Each leaves rings behind it. The Wanderer is the engine's Humanoid
  afloat, his cape laid along his back (it had stood straight up over the water).
- **Characters**: The body contract names `swim`, `afloat`, `stroke` and `room`; a new row of `CHAR_STATES` (swim) holds every body to it: its hips
  at least 3 under where they stand, its joints free to go under the floor (`below`); the custom-body template answers it
  (`npm run new:character`).
- **Tools**: `tools/ed-moves-test.mjs`: the swim, for each hero (off a bank and out on the far one, its speed, the presses refused and
  nothing going off after, the flask, a blow, a roll's end, a keg set down on the bank, the storm's arc, burning put out,
  the foes' paths, the autopilot's way out, a ghost's frame, water dug while a level is played, slain afloat, the bank
  holding him with the moves off); knocked down by deep water he now swims.
- **Tools**: `tools/ed-character-test.mjs`: every character swims a canal and climbs out. `tools/ed-hub-test.mjs`: the echo ghost swims after
  him. `tools/determinism-test.mjs`: a canal swum, pixel for pixel twice (the moves' case now with floodwater).
- **Tools**: `tools/ed-reel-test.mjs`: the Drowned Aqueduct's clip swims its canal and sends its storm through the water, its moment is
  never won on foot; the runs say the seconds swum. `tools/catalogue-test.mjs`: ten moments. `tools/ed-sheet.mjs`: a body lying in water may
  go under the floor.
- **Docs**: `src/emberdeep/DESIGN.md` (24-moves.js's G-3, the actions' flags, floor blocked while a level is played, the seam, the
  moment), `src/emberdeep/TUNING.md` (the Swimming speed knob, the clip, the moment), `docs/CHARACTERS.md`, `docs/CODEX.md`,
  `docs/DAN.md`, the plan's Part G (G-3), its moments and its Progress row; D178.

## 0.153.5 (2026-12-15)

- **Emberdeep**: the autopilot stops on a waystone that stands on ice: it slid over it and back for ever, so Codex's
  balance runs stalled at depth 6 (seeds 2 to 6; they clear it in 48 to 85 s now). It comes in no faster than the ice can
  stop it, once it has slid off one; until then it plays as before (93-autopilot.js).

## 0.153.4 (2026-12-15)

- **Emberdeep**: in a 52in1 ghost race, a ghost standing just in front of the hero has its name under its own feet, where
  it lay across his legs, dimmed (`hubGhostNames`, 98-hub.js).

## 0.153.3 (2026-12-15)

- **Emberdeep**: the names of things on the floor dim under a depth's card while it shows, so its title and its rule read
  over a pile of loot (`drawDrops`, 40-loot-core.js; the card says where it stands: `UI.cardBox`). They can still be
  picked up, and the one under the mouse shows whole.

## 0.153.2 (2026-12-15)

- **Emberdeep**: an execution's cut is heard: `23-executions.js` played a sound no preset defined (`slash`), so only the
  blow's thud sounded and the engine warned once. It is the finishing blow's `slash2` a little lower and shorter
  (`70-audio.js`).

## 0.153.1 (2026-12-15)

- **Engine**: a failure a game reports itself while it boots (`game.fail` in a boot step) stays on the boot screen: the
  steps after it ran on, and the first of them threw on the report's page and wrote its own error over the message
  (section 10c, both editions). Emberdeep's `?moment=` with a name it has none of says so at once, its 0.2 s wait gone.
- **Tools**: `tools/standard-test.mjs` holds it, on both editions.

## 0.153.0 (2026-12-15)

- **Mocap**: a clip player. `Mocap.drive(rig, set)` gives a Humanoid `rig.clips`: `play(name, options)` crossfades in
  and out over the rig's own animation, loops, holds, plays the upper body alone, fires cues, measures a travelling
  clip's steps in world units and lets go when the body moves; a clip can be named in the rig's state
  (`rig.update(dt, { ...state, clip: 'Sitting_Idle_Loop' })`). A wrong name throws an error that names the clip meant
  and lists the set's; `play` called every step warns once. `lib.need(name)` and `lib.find(words)` beside `lib.clip`.
  The older calls (`Mocap.load`, `lib.sample`, `rig.mocap = pose`) work as before (`src/mocap/mocap.js`,
  `docs/CLIPS.md`; D177).
- **Emberdeep**: the gallery's captured moments name their clip under a key of their own (`hcl`, 96-hero-clips.js): its
  `clip` in the rig's state is now the player's.
- **Tools**: `tools/anim-find.mjs` (`npm run mocap:find`) searches every clip by words; `tools/anim-strip.mjs`
  (`npm run mocap:strip`) draws a clip's frames into one PNG with the engine's own drawing code on a stand-in canvas
  (`tools/soft-canvas.mjs`) and says each frame in words: neither needs a browser or a package. `tools/anim-set.mjs`
  cuts from two sets that share a library.
- **Tools**: the handoff package carries the clip card, the four sets and their catalogs, the clip tools and
  `clips/`, a small game that plays six clips by name with a headless test of its own (`node clips/test.mjs`).
- **Tools**: `npm run test:clips` (`tools/clips-test.mjs`, 191 checks, no browser): the player on both editions, the
  two tools, the set cutter, and the package's example in English and the test language. The contract suite gains four
  checks of the package's clips.
- **Docs**: the clip card, `docs/CLIPS.md` (find, look, take, play, edit, test). The Motion clips parts of
  `AI_GUIDE.md`, `API.md`, both engine headers, `docs/MOCAP.md`, the package's README and the repository's map point
  to it; they count 329 curated clips (they said 325).

## 0.152.0 (2026-12-14)

- **Emberdeep**: the hero's moves, G-2: knocked off his feet, and kegs in hand (`docs/HANDOFF-52IN1.md`, Part G;
  `src/emberdeep/24-moves.js`; D175). A crushing blow throws him off his feet, a short hop with the shove (Moves:
  Knockdown hop; none toward a drop or deep water until G-4 brings the catch at a lip) onto his back; he lies and gets
  up as before, and once up he blinks, untouchable for Mercy invulnerability's time (a steady dimming where the player
  asks for less motion). By an unlit powder keg the prompt Lift the keg (interact; the touch Use button says Lift; an
  item there that only interact picks up comes first): he lifts it over his head and carries it (Carrying speed), and
  interact (Throw the keg) or any skill's press throws it toward his aim (on touch or a pad with no aim of his own, at
  the aim assist's foe or the crowd; a ring on the floor shows where it will land), never nearer than its own blast
  reaches him and up to Keg throw range; it flies over a foe at arm's length and bursts on the first foe past that, on a
  wall or where it lands, its blast his (no skill cast, no ember, no rune or power woken); over a pit it falls, in deep
  water it is put out. A roll, a flask, another action or leaving the level sets it down unlit; a hit heavy enough to
  end what he does sets it down lit, on a fuse a roll outruns. A one-time tip says how. The autopilot never lifts a keg
  (the balance runs differ only by the knock), but a clip's show does, and the Powder Vaults' clip now throws one into a
  pack once its Ember Bolts have gone at their kegs. A ghost in a 52in1 ghost race carries the keg he carries.
  `__ed.MOV.stage('knock' | 'carry' | 'throw')` sets each up. With `?moves=off` the game is as before Part G
  (filmstrips pixel for pixel against the build before: the knockdown for each hero, the Powder Vaults' clip, the title,
  the echo ghost, the gallery), but that the keg toss's moment cannot be won.
- **Emberdeep**: a ninth 52in1 moment, the Keg Toss (`keg-toss`, throw 25 s: "Blow up 6 foes with thrown kegs"): by a pile of four
  kegs in the first depth, facing the first of three waves of husks from three sides (at GO, 6 s and 12 s), the foes a
  thrown keg's blast slays, and those of the kegs it sets off, count ("2 of 6 blown up"); the prompt's line is kept
  clear under the goal from GO. Measured as Part F measured its own (TUNING.md, Moments): the autopilot clears it in 24
  seeds of 24 (7.0 s), every hero left alone fails it, and a player who lifts at GO and throws at the nearest husk
  clears it in 7.3 s with his life whole.
- **Emberdeep**: the gallery's POSES reel shows Thrown, Carry and Throw (the keg in his hands).
- **Characters**: Codex and Dan hold and throw a keg in poses of their own: Codex's gauntlets at its sides while it is low, the folio
  dipping to it, then gripping its foot at each side over its halo, the covers flat, and a fling of both gauntlets
  forward (laid over its gauntlets' springs); Dan bends low to it, wrists at its sides, and carries it over its crown on
  the crossed flats of its scythes, and throws it in a two-armed heave from there, the body thrown after it. An action
  empties both at once, so a skill pressed during the throw leaves from where it would standing. The keg is drawn
  between each body's hands. Thrown off their feet, both fly a moment in their flinch and land as before.
- **Characters**: The body contract names `hold`, `toss` and the thrown knockdown; three new rows of `CHAR_STATES` (thrown, carry,
  throw, the throw measured against the carry) hold every body to them; the custom-body template answers them
  (`npm run new:character`).
- **Tools**: `tools/ed-moves-test.mjs`: the knock (off his feet with the moves on, not with them off, as many steps either way, the
  mercy and its blink, .7 with less motion; by a drop and by deep water no hop, never over them) and carrying (the
  prompts and the Use button's words, an item's prompt first, the lift, the speed, a blast beside him, a skill's press
  throwing it, throws at 50, 80 and 110 bursting on a dummy where he aims, short throws landing past his reach and never
  hurting him, a husk on the way taking it and its kill counted, a heavy blow's keg on a fuse a roll outruns, a roll and
  a knockdown setting it down, no prompt for the autopilot and none with the moves off, a hand skill pressed during the
  heave leaving from where it does standing), for each hero.
- **Tools**: `tools/ed-character-test.mjs`: every character takes the moves (knocked off its feet, a keg lifted, carried, thrown).
- **Tools**: `tools/ed-codex-test.mjs`: a keg in Codex's gauntlets: a skill's press throws it, no manuscript page, no spell.
- **Tools**: `tools/ed-hub-test.mjs`: the echo ghost carries the keg he carries (the frame's g, its painting).
- **Tools**: `tools/determinism-test.mjs`: a keg thrown into a pack and a knockdown, pixel for pixel twice.
- **Tools**: `tools/ed-reel-test.mjs`: the Powder Vaults' clip throws a keg; moments won by thrown kegs (`tosses:N`); the measure
  reports the tosses. `tools/catalogue-test.mjs`: nine moments. `tools/ed-attract-test.mjs`: the clips are the scenes
  with a clip (a scene may be a moment alone).
- **Docs**: `src/emberdeep/DESIGN.md` (24-moves.js's G-2, the seam, the moments' tosses, a scene that is a moment alone),
  `src/emberdeep/TUNING.md` (the Moves knobs, the keg toss's moment, every moment re-measured), `docs/CHARACTERS.md`,
  `docs/CODEX.md`, `docs/DAN.md`, the plan's Part G (G-2) and its Progress row; D175.
- **Docs**: merged before its pre-push suites finished, at the owner's word (D176): the plan's Handoff section has the next session run the full `npm test` first and fix forward what it finds.

## 0.151.2 (2026-12-14)

- **Docs**: the 52in1 plan is handed off (`docs/HANDOFF-52IN1.md`, its new Handoff section): what is on main, each part built on a branch of its own and not yet landed (G-2, H-1a, K, L-1, the title's room), what is not started (G-3, G-4, H-1b to I, J, the language fixes, L-2), in the order they land; the rules learned on the way (translation work last, the owner's word; two heavy jobs at a time on a machine that ran out of memory; a check that fails only on a busy machine fixed in the test); the fixes found along the way still to do; the owner's open calls (D165, D174, Part M's foundry question).
- **Docs**: the frozen designs of the parts left, as their implementing agents were briefed: `docs/HANDOFF-52IN1-G.md` (the hero's moves, G-2 to G-4), `docs/HANDOFF-52IN1-HI.md` (several heroes on one device, split screen), `docs/HANDOFF-52IN1-J.md` (the shared world), `docs/HANDOFF-52IN1-KL.md` (the card, the package); and `docs/HANDOFF-52IN1-NOTES.md`, the notes of the parts built on branches (their changelog lines, decisions, measurements and rebase guides). AGENTS.md's row for 52in1 names them.

## 0.151.1 (2026-12-14)

- **Tools**: the suites' wall-clock checks hold on a busy machine (a full `npm test` beside other work failed them by chance, and they passed alone): `tools/ed-hub-test.mjs` waits on each copy's own clock (`game.real`, the steps it ran) wherever a wait means the game's time, makes its presses and walks inside the copy, and judges a ghost's frame by the moment of B's walk it shows; a measure the machine starved (a walk whose frames reached A too late, a descent A heard late) is taken again and never passes; the fall's result is held to the hub's clock between the blow and the first frame drawn with it; the time-up's 50 ms is the copy's own answer when its thread was busy. `tools/phone-test.mjs` holds the zero kit's stick for 36 of the game's own steps, and its waits are the game's time. `tools/hub-test.mjs` gives the bot's finish twice the play window and prints each copy's own seconds. Each passes alone and beside 32 CPU burners (load 30), and a ghost planted to jump 9 units still fails its check.

## 0.151.0 (2026-12-14)

- **Emberdeep**: the hero's moves, G-1: lively poses (`docs/HANDOFF-52IN1.md`, Part G; `src/emberdeep/24-moves.js`; D172 to D174):
  stopped at a pit's edge he teeters, arms wheeling, looking down the drop (facing it or with his back to it, turning
  over with a pause); along a one-lane bridge he balances, arms out; winded (his last roll spent) and standing he is out
  of breath, hands on his knees, until his rolls are back; his head turns to a foe near him that has not seen him and
  that he can see, or in town to a townsperson; left alone in a depth he glances about, checks his blade (as before),
  stretches every other round and taps a foot, and in town, after hands on hips (as before), a stretch and a tapped foot,
  he sits down where there is room ahead of him and no townsperson, and later dozes off (a turn, or a townsperson walking
  into him, starts it over). The body's poses wait for calm: half a second after his last action, roll or hit, no foe
  that knows of him within 200, no flask at his lips. The balance runs of all three heroes and the autopilot's steps at
  every depth for each hero are the same as before to the last byte, and a shot cast from any pose in a fight leaves
  from where it did; the Wanderer's Ember Bolt cast the moment after a calm pose leaves from where the pose has his hand
  (D174, the owner's call). `?moves=off` (or `__ed.MOV.off`) turns every hook off; `__ed.MOV.stage('teeter' | 'pant')`
  sets a move up for a filmstrip or a clip. A ghost in a 52in1 ghost race wears his moves (the frame's `g`). Left out of
  G-1, each in its version: the knock, the kegs (G-2), swimming (G-3), ledges, ropes, zip lines and landing rolls (G-4);
  G-1 adds no clip or moment (its poses show in the gallery and the town).
- **Emberdeep**: the gallery's POSES reel shows them: Look about, Stretch, Foot tap, Sit, Doze, Teeter, Balance, Out of breath (a pose
  may move with the reel's time); with `?moves=off` the reel is as it was.
- **Characters**: Codex and Dan answer every move in poses of their own: Codex's mask turns to what it looks at, it stretches with its
  covers fanned, drums a gauntlet on its cover, settles open on the floor with its gauntlets beside it (dozing, its mask
  slumps and its eyes go dark), pitches over a drop with its gauntlets wheeling, spreads them along a bridge and sags,
  covers riffling, out of breath; Dan's head yaws on its neck, it arches back with its scythes raised, folds them with a
  talon tapping, sits down on its hocks with its tail curled (dozing, its head sinks and its eyes dim), rears with its
  scythes wheeling at a drop, holds them out wide on a bridge and hunches, flanks heaving, sacs pulsing, out of breath.
  Heads only turn: no hand or blade tip moves with a look. An action, a roll or a blow empties their moves at once, and
  Codex's moves are laid over its hands' springs: a skill leaves from where it would without them.
- **Characters**: The body contract names the moves' keys and `headYaw` (where the head is turned now); `checkRig` reports a move a body
  ignores (none of its hips, shoulders, head, hands and feet a unit from the same body without it: the tap against hands
  on hips, the doze against sitting, the balance against walking), a head that does not turn, and a hand or tip that
  turns with it, in eight new rows of `CHAR_STATES`; the custom-body template answers each one (`npm run new:character`).
- **Tools**: `tools/ed-moves-test.mjs` (Chromium, `ed-moves` in the suites, about five minutes): the autopilot plays 600 steps at
  each of depths 1 to 15 for each hero with the moves off and on, and the Math.random calls and every place agree at
  every step; a shot (Ember Bolt, Quillshot) cast from each body pose leaves from where it does with the moves off and
  the next second is the same, in a fight for every hero and at once from a calm pose for Codex and Dan (the Wanderer's
  is reported: D174); each reaction when it should (the idling's moments in a depth and in town, sitting and dozing and
  getting up for a townsperson or a turn, teeter 1 and -1 with a pause between, none between the swings of a combo,
  balance on a one-lane bridge, out of breath after .4 s and for .6 s at least after two rolls, none while drinking, the
  head turning to an unaware foe after .3 s and not to one behind a wall, for all three heroes), none of it in the
  gallery, and the POSES reel's eight rows gone with the moves off.
- **Tools**: `tools/ed-balance.mjs` runs again: its stand-in for the frames never let the boot screen end, so every run stalled at
  depth 0; it lets the boot's frames through and starts once the boot is over.
- **Tools**: `tools/ed-sheet.mjs` lays the states out in as many bands as keep a row readable (22 states now), and leaves a
  Humanoid's limbs unmeasured in the moves' rows (the engine's own poses), saying so in a note.
- **Tools**: `tools/ed-hub-test.mjs` 9: the echo's ghost wears the hero's moves.
- **Docs**: `src/emberdeep/DESIGN.md`: `24-moves.js` and its seam, the engine row (the Humanoid's move poses, the head turn);
  `docs/CHARACTERS.md`: the moves a custom body answers, emptying them at once, and the checks; `docs/CODEX.md`,
  `docs/DAN.md`; the plan's Part G (as it landed, G-1) and its Progress row; D172 (the way in: rig-state keys, not an
  `E.Mover`; the changes from the design), D173 (the core-file exception for Part G), D174 (the Wanderer's cast in the
  moment after a calm pose, the owner's call).

## 0.150.0 (2026-12-14)

- **Emberdeep**: plays 52in1's moments (`docs/HANDOFF-52IN1.md`, Part F; `src/emberdeep/91-reel.js`, `98-hub.js`; DESIGN.md,
  Sessions (52in1); D169 to D171): eight short scenes, of which a round of moments plays three, 1 to 4 players: the
  Powder Vaults (blow up 6 foes with the powder kegs, 30 s), the Sundered Bridges and the Howling Galleries (reach the
  waystone, 30 s), the Rime Deep (25 s), the Cinder King and the Brood Mother (defeat them, 60 s), the brood and the
  Deep Wyrm (survive 30 s). Each opens straight into its depth with a hero of its own, readies by itself, and is the
  same every round but for where he stands (one of six vetted stands, chosen by the round's seed: the same on every
  copy) and the rolls of the fight; the world waits for GO; a fall fails it (no rise), the waystone, the boss's fall or
  the sixth foe blown up clears it, at time-up a moment to survive is cleared and any other failed; one `result({ won })`,
  its time the hub's clock. A moment to reach starts on one of six stands six cells apart or more, nothing within 190 of
  any of them (none finds a hero who stops to get his bearings), its waystone on the map from the start (the HUD's arrow
  points the way). Its HUD: the 3-2-1 with the moment's goal under it, the depth's card gone by GO (but the Powder
  Vaults', whose tip is how it is won), the time left (amber in its last 5 s), the kegs' count ("2 of 6 blown up", never
  past 6), then CLEARED or FAILED and "waiting for the others" (above a boss's name card shown low), every row in the
  player's language (above the skill bar however tall its letters). A moment's blasts count only the kegs the hero set
  off (D170). Each hero measured with the autopilot playing the moment as a player would and with a hero left alone
  (TUNING.md, Moments: the autopilot clears each in 11 or 12 seeds of 12 and every fight costs it life, a hero left alone
  fails every one but the two to survive, where he falls in 12 of 12). The head: eight `hub:moment` tags, `moments 1-4`
  in `hub:multiplayer`, `hub:session-goal-moments`, `hub:session-minutes-moments` 4. Test flag
  `?moment=ID[&seed=S&limit=L]` plays one offline (an ID with no moment says so on the page). Outside a moment Emberdeep
  plays exactly as before (filmstrips of the title, depth 1, the town, a parallel round's card and 3-2-1, a bot's round,
  the echo and a clip under `?noui`, pixel for pixel against Part E's build; the attract mode's clips the same to the
  hundredth).
- **Tools**: `tools/ed-reel-test.mjs` 5: each moment's spec and its head tag as 52in1 reads it, one for one, its goal line the
  tag's GOAL, its layout the same at three seeds and its whole set-up the same after other draws on `Math.random`, its
  hero on a vetted stand, a moment to reach's waystone on the map and its stands quiet and apart, the autopilot clearing
  it and a hero left alone failing it, one result each; `--measure` (TUNING.md's Moments table and its bars, a fight
  costing the autopilot life among them), `--moments`, `--clips`, and one moment's run alone (`--moment`, `--trace`).
- **Tools**: `tools/ed-hub-test.mjs` 10 (`--moments`): a round of three moments in the scripted hub, two copies step by step: the
  same set-up on both, the card and the 3-2-1, a fall that fails and stays down, the King's fall, time-up on a moment to
  survive and to reach, the waystone, one result a copy, each moment loaded afresh, the round played; screenshots
  `check-output/ed-moment-*.png`.
- **Tools**: `tools/hub-test.mjs`: a page's own moments each played at least once in 52in1's harness, three a round at 1 player,
  besides the harness's draws at 1 and 2 and the host leaving; `--quick` plays moments at 1; at 4 players in moments,
  every copy ready within 12 s of each moment's start (the page loads afresh for each).
- **Tools**: `tools/catalogue-test.mjs`: Emberdeep plays moments 1-4, its eight `hub:moment` tags read by the checker's own reader.
- **Docs**: `src/emberdeep/DESIGN.md` (Sessions (52in1): moments), `src/emberdeep/TUNING.md` (Moments), the plan's Part F as
  landed (its table: "waystone", the Brood Mother, the Deep Wyrm, the Powder Vaults), `AGENTS.md`, D169 to D171.

## 0.149.0 (2026-12-14)

- **Emberdeep**: scenes (52in1, Part E): `def('scene', id, spec)` opens straight into a part of the game, set up the same way every time (the place,
  the hero, where he stands, what the autopilot does, how it ends), played by one engine scene over the depth, the town
  or the Proving Grounds; the player's hero and settings are borrowed and put back, nothing saved, and a staged run
  starts from the shipped tuning whatever this browser changed (`91-attract.js`; D161, D162, D167).
- **Emberdeep**: the attract mode: left alone 10 s on the title, twelve clips play in order and loop (the Powder Vaults, the Lantern
  Quarter and the town at work, the Sundered Bridges, the Cinder King, the Proving Grounds, the Brood Warrens, Codex,
  the Rime Deep, the Brood Mother, the Howling Galleries, Dan, the Deep Wyrm; `91-reel.js`), the autopilot cheating
  freely and putting on a show (no drop-in: each take opens on the hero at his place, the depth lit; it casts round all
  he has), a boss's fall paced to land at 22 to 27 s; any key, button, stick, click, wheel, move of the mouse or tap
  goes back to the title as it was, the press swallowed. A panel open on the title stops the count (a deviation from
  attr-10s-v3's letter, D165). It replaces the 28 s random depth (D163, D165).
- **Emberdeep**: `window.attract = { clips, play(name) }` for a filming tool: any clip from its first frame whatever is on screen,
  resolving when it ends, within its seconds + 4 on the wall whatever the frame rate, the cap checked on the frame's
  time so a recorded session replays it (D164); `#scene/<id>[/<seed>]` opens one from the address (D168).
- **Emberdeep**: `?noui`: while a scene plays only the picture shows (no HUD, labels, floating words, bubbles, plaques, markers, talk
  box, touch buttons, demo line or cursor); the title keeps its UI. H now also hides a boss's name card and the Proving
  Grounds' wave line (D166).
- **Emberdeep**: the autopilot's `show` (a clip's, `93-autopilot.js`): an AoE for 2 foes, an ultimate for 3, and of the slots it wants
  the one cast longest ago; outside a clip it plays as before.
- **Tools**: `tools/quarter-test.mjs`: a page opened on the title stands ready once its hall is built (it waited for a hero, which
  only the old 28 s demo brought: its new game's intro and the own title's check ran inside that demo).
- **Tools**: `tools/ed-reel-test.mjs` (no browser, Emberdeep in `tools/page.mjs`): each clip to its end under `?noui` (the hero on
  the ground at its first step, how it ends, its length, the hero's walk and kills, three skills or more in a fight, a
  boss's fall, the Proving Grounds' six skills twice each, the Powder Vaults' kegs lit by his bolt, the town's walk to
  its end past three townsfolk, no word over the picture), its start the same from the title, a depth, a changed game
  and another clip, and the borrow putting everything back; `tools/ed-attract-test.mjs` (Chromium): `window.attract`,
  every clip from the title (its first frames lit as its third to fifth seconds), a depth, the town and another clip,
  the idle, eight inputs that end it, real time on a processor slowed 4 times, `?noui`. Both are in `SUITES` (`ed-reel`,
  `ed-attract`).
- **Tools**: `tools/page.mjs`: `clock(ms)` moves the page's time and fires its timers with no frame (a test that steps the game
  itself).
- **Docs**: `src/emberdeep/DESIGN.md` "Scenes and the attract mode" (and the registries' `scene` row, the title's, the
  autopilot's and Tools' lines); `src/emberdeep/TUNING.md` "Clips"; `AGENTS.md`'s row for scenes and the attract mode;
  the plan's Part E (E2's deviation, E3 as built, H, Progress); D161 to D168.

## 0.148.2 (2026-12-14)

- **Emberdeep**: the bag held upright: with an item chosen by a tap, the legendary powers list ends before its EQUIP and DROP buttons (as clear of them as English always was); a name too wide takes rows of its own, whole words first, in the tiny font where the normal one won't fit, never cut; a name too long for the rows left gives the next one its place. The CHARACTER sheet keeps its lines and pages, and its hint shows over the buttons only where all of it fits. en-XA's longer names, and English on a phone with a smaller game scale (430 x 932), no longer run under the buttons (the full suite's chance failure at v0.148.0).
- **Emberdeep**: the powers list: its heading shows only with a name under it (no lone heading at the foot), and a name wider than the whole list takes rows of its own instead of skipping a row and running past the list.
- **Tools**: `ed-lang-test.mjs`: the bag screens' hero is the same every run, made by the game's item makers from one seed: the uniques with the longest power names worn, Frenzy on the widest-named helm in the bag (its tooltip set against the Crown of the Deep he wears), the widest-named unique, a rare, a magic and a plain item; the notices run out under the panel before it is read; `bag-tooltip` fails unless Frenzy's tooltip (and on a phone its buttons) shows; chosen alone, the bag screens stand on `notices` (the hero's level).

## 0.148.1 (2026-12-14)

- **Emberdeep**: right to left, a signed number reads the right way round. Every line whose English had a sign before a number or a blank (35, among them an item power's tooltip whose `+4% attack speed` read `4%+` in Arabic) takes the signed value as one blank, its sign in the value the code passes; the numbers in those descriptions come from their rules' own constants (`LOT_FRENZY`, `LOT_CROWN`, `LOT_WARD`, `CX_SURGE` with plural seconds, `SKS_CRY`, `PRG_TIERS`), Rallying Cry's long description too. The signed numbers the code draws itself (floating gold and heals, the character sheet's bonuses, projectiles and armor, the death panel, costs) go through `ISO`. English reads exactly as before (2,174 strings compared).
- **Emberdeep**: DESIGN.md, Words: a signed value is one blank, its sign in the value the code passes; a number in a new or changed description is a blank from the rule's constant; `ed-words --ids` checks it.
- **Tools**: `ed-words --ids` fails, naming the line's id, on any Emberdeep line that would turn round right to left (each line as `E.t` draws it in ar-XB, and as written: a sign, hyphen-minus included, before a number or a blank). `flips` lives in `tools/lines.mjs` with `rtlFlips`, and `ed-lang-test` imports it.

## 0.148.0 (2026-12-14)

- **Emberdeep**: plays 52in1's ghost race too (`docs/HANDOFF-52IN1.md`, Part D; `src/emberdeep/98-hub.js`, DESIGN.md
  Sessions (52in1); D160): the same Descent, and each copy sends its hero 30 times a second (about 75 bytes walking, 110
  to 160 on average fighting, at most about 270: his depth, place, facing, speed and what his body was told that step,
  `h.rigState`: the pose, an attack and its progress, the Wanderer's captured moments, Codex's and Dan's own states) and
  draws every other player on its depth as their character's own body (the Wanderer, Codex, Dan), see-through and
  tinted with their seat's colour, their name over it, a dot on the minimap, a little behind their frames and moving on
  every frame, fading after half a second of silence; a rise or a descent snaps a ghost to its new place, and the seats'
  chips say the depth each is on (▼3), ✓ once that seat is done (two rows before a name is cut). A ghost is no part of
  the world: in no list of the world's, nothing hits, targets or is blocked by it, it lights nothing and hides no one
  from the hero's x-ray (drawn into a canvas of its own through `r.queue`); out of the hero's light it still shows (laid
  in again over the darkness, lighting nothing). Names fade out within a few steps of the hero (every seat starts and
  rises on his spot), are faint across his body, take a row each and keep out of the HUD. A frame from another copy is
  taken field by field, and a ghost whose frame its body cannot take is hidden, never stopping this copy's world. BUS
  `minimap` (60-ui-core.js): dots of one's own on the minimap. The head says `hub:multiplayer` "parallel 1-4, ghost
  2-4" and `hub:players` 1-4. A character's entry may name `ghostFields`, the hero's own fields its body reads (Dan's
  brood, Codex's pages), for its ghost to wear (docs/CHARACTERS.md). Test flag `?hubtest=echo`: outside a session the
  hero's own frames a second behind, drawn as a ghost (filmstrips). Outside a session Emberdeep plays exactly as before
  (filmstrips of depth 1 and the town, pixel for pixel against the page before).
- **Tools**: `tools/hub-test.mjs` plays Emberdeep's ghost race in 52in1's harness (ghost at 2, 3 and 4 players and the
  host leaving at 3, on the poor network, from its head; `--quick` its ghost at 2), and fails a ghost race where a copy
  of a page that counts its ghosts (`__ed.hub.ghostStats`) never drew the others at once. `tools/ed-hub-test.mjs` 9
  (`--ghost` alone): a ghost drawn as the player's own body, named and coloured as the hub says; while he walks it moves
  on every frame and never jumps; 30 compact frames a second, mid-swing too (at most 600 B); a frame its body cannot
  take hides it and never stops the world; in none of the world's lists; gone within a second of frames when he
  descends, its chip saying where he is, back when this copy follows, standing in it pushes no one; a rise far off
  snaps, never slides; his finish shows on the others' chips (✓); `?hubtest=echo` as each character's own body. `tools/catalogue-test.mjs` holds the
  ghost tags.
- **Docs**: DESIGN.md's Sessions (52in1) gains the ghost race (the frame, the ghosts, the echo flag); docs/CHARACTERS.md
  and 18-characters.js `ghostFields`; the plan's Part D done; D160.

## 0.147.1 (2026-12-14)

- **Engine**: the 3 x 5 pixel font ('tiny') has the accented capitals of the Latin alphabets (À Á Â Ã Ä Å Ç È É Ê Ë Ì
  Í Î Ï Ñ Ò Ó Ô Õ Ö Ù Ú Û Ü Ý, the letter four rows tall under its accent), so a French or Spanish label in it stays 3 x 5:
  each was drawn by the device's font at 12 px over a 5 px row before, running into the rows around it.
- **Engine**: `E.Dialog`'s name tag is as tall as its name (14 px; taller in a language the device's font draws, where it
  ran past its box onto the first line), in both editions.
- **Engine**: the boot screen's title, step and lines run in the language's direction (`dir`), and each line of its
  list takes its own text's direction (`dir=auto`): a game's steps in Arabic ran left to right. The system's check stays
  left to right. Both editions.
- **Emberdeep**: the HUD, the cards, the notices and every window fit a language the device's font draws (Chinese,
  Japanese, Arabic: `E.lang.big`), whose rows are taller: rows a step apart grown to hold them, boxes (buttons, tabs, the
  close button, badges, bubbles) as tall as their words, a row in its box's middle, the HUD's bottom lines raised clear
  of the screen's edge, a number kept in its place (60-ui-core's `UI_up`, `UI_lh`, `UI_bh`, `UI_ty`, `UI_mid`, `UI_px`,
  `UI_nm`). The level card keeps to seven English rows' height and over the prompt's line; a shop's keeper header grows
  to his line's rows; the bag's readout, the chest's lines, the skills page, the passive tree's bars, the item
  tooltip, the death panel, the waystone, the pause menu, the title menu, the gallery's foot and the boss's name card
  grow or move with their rows; a landscape shop goes into its pages on a phone where its taller rows won't fit. English
  shows as before (compared screen against screen, the texts' places), but where the change is the fix below.
- **Emberdeep**: a longer language's words are never cut short or dropped: the title's two lines of controls, the
  shops', bag's, stash's and tree's footers, the gallery's keys and description, the death panel's blow and price, the
  waystone's line, the empty anvil's line, a tooltip's base line and its comparison heading, the altar's lines, a rune's
  name, a level card's lines (whole lines only: one that won't fit goes, the HUD's element icons having every rule in
  full) take as many rows as they need; the skill slots' keys go under the slots where a corner can't hold them (the
  HUD and the skills panel), and a rune card's text takes the card's width under its gem where that makes it fit.
- **Emberdeep**: in a right-to-left language the rows the game wraps itself start at their box's right edge (tooltips,
  the item tooltip, the shopkeeper's balloon, the skills page and its rune cards, the altar), a level card's coloured
  head leads from the right, and the touch buttons' words run right to left.
- **Emberdeep**: the level card is not drawn under an open window (the notices' band shows over it there).
- **Emberdeep**: Settings > Keys & help's guide to the Tuning pages is developer text a player can reach: `dev.guide.*`
  lines in 64-menu.lines.json (35 lines; translation skips `dev.*`), shown by 64-menu.js's `helpGuide` (it was
  62-developer.js's `devGuide`, in English in the code). The Tuning pages themselves stay English.
- **Tools**: `tools/ed-lang-test.mjs` (the suite `ed-lang`; 52in1, Part B5; run for a change to src/emberdeep, its template, tools/lines.mjs
  or itself): Emberdeep in `?lang=en-XA`, `zh-XC` and `ar-XB`, on a laptop and a phone held either way, every screen (the
  title, Settings, the town and its shops, depths, the bag, skills, the tree, a boss, death, the gallery), held to the
  languages standard's three test languages: every word a line and no `]` cut off, no `?` or empty box and no rows over
  each other, right to left; screenshots in check-output/ed-lang/. About four minutes.
- **Docs**: DESIGN.md, Words, Room: the helpers that keep the HUD and the windows right where the letters are taller and
  right to left, and never dropping a wrap's rows.

## 0.147.0 (2026-12-14)

- **Emberdeep**: plays 52in1's online rounds in parallel, 1 to 4 players each on their own device (AI Hub Session
  Protocol v1; `docs/HANDOFF-52IN1.md`, Part C-2; `src/emberdeep/98-hub.js`, DESIGN.md Sessions (52in1); D156): in a
  session the page opens straight into the round, with no title, save, deep link or tip, every seat the same fresh
  Wanderer (its skill point spent the same on every copy) on the same depths, and readies by itself once depth 1 is
  built. The race is the Descent, depth 1 down to the Cinder King: his fall is the finish, sent as a time on the hub's
  clock with stats (depth, kills, falls, level) and awards (Kingslayer, Unbroken); at time-up the score goes, the depth
  times 1000 and the depth's progress, with "Depth 3 · 41 kills" each second on the hub's scoreboard. The world waits
  for GO (the hub's card and a 3-2-1 with a tick a second; presses dropped, held keys kept; the depth's card waits whole
  for the 3-2-1), a fall rises at the depth's entrance 3 s later on the wall clock with full life and the potions he
  had (never cheaper than a retreat), and nothing leaves the round: no pause, death panel, Settings, town portal or
  save, the touch bar without Menu and Portal. Once a player is done, only the presses that act in the world are dropped
  (the sound, the HUD, the camera and Esc on a panel still answer). A HUD of its own: the round's clock in place of the
  depth's (in the last minute "0:59.3 LEFT", amber), GO, a fall's count to the rise, a chip for each seat (in the gap
  beside the minimap: the tiny font, shorter names or two rows on a phone held upright), and a banner once this player
  is done ("TIME'S UP • DEPTH 3"). Every new word a line (`98-hub.lines.json`, `round.*`).
- **Emberdeep**: every copy of a round builds the same start whatever it drew while it waited: each depth's seed carries
  the round's, and the hero and each depth's start are built from the round's own numbers (`hubSeeded`: a scoped
  `Math.random` and a reseeded combat stream, `RNG().reseed`; D157). BUS gains `levelClear {L, h, t}` (a depth's
  waystone taken). Outside a session Emberdeep plays exactly as before (filmstrips of depth 1 and the town, pixel for
  pixel against the page before).
- **Emberdeep**: its page's head plays sessions: `hub:session` 1, `hub:session-players` 1-4, `hub:session-mode` and
  `hub:multiplayer` parallel, its goal and how-to, and `hub:session-minutes` 10, measured: a farming and a rushing
  autopilot's Descent from a fresh level-1 hero, 12 seeds each, medians 9:04 and 7:07, slowest 11:10 and 12:06 (TUNING.md,
  The round); 52in1's client is its first script and the page carries `engine/modules/hub.js`. Test flags:
  `?hubtest=round&seed=S` (a round offline), `bot` (the autopilot at GO), `?hubgoal=N` (D158).
- **Engine**: E.Hub stops the game again when the round's end came while the game's boot still ran (the boot starts the
  loop as it ends: a copy that sat out kept drawing); the boot's failure screen offers no Try again in a 52in1 session (a
  page in the hub never reloads: `AIHub.fail` has the hub skip it), in both editions. Emberdeep's page is the first to
  carry the hub module (an examples page carries the modules its build entry names).
- **Tools**: the build pastes 52in1's session client where a template says `<!-- @hub-client -->`, exactly as
  `vendor/hub/session.js` holds it, after checking it against `vendor/hub/VERSION.json`; the play file leaves a
  session client out of the pages it carries (`tools/play.mjs` `prepare`), so it stays session 0 with no client (D159).
- **Tools**: `tools/ed-hub-test.mjs` drives Emberdeep's round step by step in the scripted hub (straight into the round,
  the same start on every copy and offline, the countdown and the depth's card through a long hub card, a fall and its
  potions, nothing leaves, the touch bar, the finish and what still answers after it, time-up answered in the same task,
  the end), and `--measure` times the autopilot's Descent seed by seed on a virtual clock, the same run every time
  (`--rush`: an autopilot that takes each waystone as soon as it opens); registered as `ed-hub`. `tools/hub-test.mjs`
  plays Emberdeep after the fixture in 52in1's harness (parallel at 1 and 2 players and with the host leaving, on
  hub-check's poor network; `--quick` its parallel at 1 and 2), and its finish (`--finish`, and the whole plan: two
  copies of the autopilot to depth 1's waystone, a time from each); `--long` plays the whole Descent at one player. The
  `hub` suite runs for Emberdeep's sources and the play file too. `tools/catalogue-test.mjs` holds Emberdeep at session 1
  with client 1.4.0 and the play file at session 0 with none. `tools/ed-build.mjs` and `new-character.mjs --test` carry
  the hub module and `98-hub.js` (core now). `tools/contract-test.mjs` checks an end during a boot (both editions).
- **Docs**: DESIGN.md's Sessions (52in1) (the round, `HUB`, the guards and where they are, BUS `levelClear`, the rule that
  session code takes its numbers from `HUB.rng` or `hubSeeded`) and its file and word-area lists; TUNING.md's The round
  (its constants, the measurement of both ways to race, how the fall's rule was chosen); the plan's Part C done (C-1 and
  C-2); AGENTS.md's 52in1 row; D156 to D159.

## 0.146.0 (2026-12-14)

- **Emberdeep**: every word a player reads is a line of its page's `game-lines` block, ready for 52in1 to translate
  (AI Hub Languages v1; `docs/HANDOFF-52IN1.md`, Part B): the title, the HUD, notices, prompts and cards, the pause,
  death and waystone panels, Settings, the controls pages and the character chooser, the bag, the character sheet, the
  shops, the stash and the anvil, items, their stats, powers and uniques, skills and runes, the passive tree and the
  skills panel, monsters, champions, rare elites, wardens, bosses and their patterns, depths, mechanics and themes,
  the townsfolk's talk, the Lantern Quarter, the gallery and the boot screen. Each part's words are its own
  `src/emberdeep/<part>.lines.json` (40 files, 3,092 lines, 75,790 characters of English; a note for 2,428 of them, a
  `max` for 215 where room is tight), shown by `TX`, `TXS`, `CAPS` and `TXCAPS` (00-core.js), with no English left in
  the code. The developer's tuning and tools pages stay English, out of the block.
- **Emberdeep**: its words follow the languages standard: whole sentences with `{blanks}` (an item's name, a
  champion's, a rare elite's, a composed depth's and a composed boss's are patterns of parts, so a language can order
  them; a planned boss depth's name is a whole line, The Webbed Lair), plural forms on `{count}`, keys and buttons as
  `{key:action}` (the Warden's tip and the gallery's Execution caption now name the button of the device in use),
  numbers, percentages and the big numbers' digits in the player's language (`fmt`, `pct`, `NUM`, `E.lang.list`),
  capitals in the player's language (Turkish i is İ), text cut to fit by its width, never by counting letters, Settings
  and every window set right to left in Arabic, Hebrew, Persian and Urdu, and a heading's letters spaced only in Latin,
  Greek and Cyrillic.
- **Emberdeep**: saves keep ids and numbers, never a sentence: an item's name is made from its parts each time it
  shows (`it.nm`: a magic item's affixes and tiers, a rare's two words), a unique's flavor read from its registry, a
  character's starting gear named by a line's id (`it.nameId`). An old save's items keep their names: its parts name
  them (a rare's two words read back from its English name), a starting item's English name becomes its line, and a
  name its parts no longer make (an item tempered since) stays as it was, in English.
- **Emberdeep**: its code no longer reads the words it shows: the notice feed folds level-ups from the data `notify`
  now carries (`notify(text, color, dur, data)`), the level card colours an element's name from its row's own fields,
  the bag's Bonuses page builds its rows from the stats, the passive tree's notables keep their old ids without their
  English names, a crit's number is found by its amount, the character window's Play button by an attribute.
- **Emberdeep**: the English shows as before, compared page against page, but where the change is the fix: a cleared
  depth's "1 KILL" (was 1 KILLS); the respec's notice in two counted lines, "3 SKILL POINTS RETURNED • 5 PASSIVE
  POINTS RETURNED" (was "RETURNED: 3 SKILL AND 5 PASSIVE POINTS", and 1 PASSIVE POINTS); a long name cut to fit by
  its width, so more of it shows (the pickup prompt, the waystone's rows, the comparison's heading, the tooltip's kind
  line, the anvil's item, Seren's buttons); the TV's comparison heading in capitals; a boss's name too wide for its
  card drawn smaller; and, far down only, a stat past 10,000% on the Bonuses page written whole (12345%, was 12.3K%)
  and a count past 1,000 in the passive tree grouped (3,284); after review: the HUD's points label in two counted lines,
  "2 SKILL POINTS + 1 PASSIVE POINT" (was "2 SKILL + 1 PASSIVE POINTS"), the frame-rate overlay's "1 FOE" (was 1 FOES),
  the Graphics page's camera, darkness and shake sliders as the other rows are (their name, what they do, a slider and
  a reset; no longer the tuning's default and source line), the Gallery's places named (Crypt, Ruins; were crypt,
  ruins) and a boss's attacks by name (Leap Slam, Web Spray; were leapslam, webspray), and a composed power's small
  print of its words' ids ("COMPOSED: SLAY + NOVA + FROST") gone.
- **Emberdeep**: a Language menu on the title, where a restart costs nothing: LANGUAGE, after SETTINGS, when the page
  has two languages or more and its address names none (52in1 always names one, and its own menu is in charge), opens
  a window that lists them, each in its own language (Français, العربية, 日本語); a choice is kept under
  `lang:<the page>`, the standard's key, and starts the game again in it, on the title (`E.lang.choose`).
- **Emberdeep**: the translator's list of names and brief: 26 names (Emberdeep's people and places, Codex and Dan,
  the site, the engine, and the games, the controller, the graphics and the assistant Settings mentions) and the
  brief's paragraphs on what the game is, its tone, who speaks and how, the heroes, and which names are translated (the
  Wanderer, the Lantern Quarter, myth's names in item names, Ember the hero's mana); the parts that need one add a
  short brief of their own (skills and runes, the tree, monsters' and bosses' names, items' names, mechanics, the
  town). EMBERHOLD on the HUD, the intro card's town and the townsfolk's names are lines, so another alphabet spells
  them by sound there as in the talk (D155).
- **Emberdeep**: its page carries 3,373 lines with the engine's, in a head of 545,231 B (was 44,287 B), and its file
  is 4.3 MiB (was 3.8 MiB); with a translation in each of 52in1's 79 other languages it would come to about 22.8 MiB,
  within the catalogue's 25 MiB for a game in one file (D154). The play file's head is 101,886 B of 120,000, its file
  14,713,116 B of 15,204,352.
- **Emberdeep**: Settings shows the engine's settings in the player's language (Button symbols, Touch assists, the
  DualSense's rows, their help and choices: the engine's own `engine.setting.*` lines), the Graphics page's camera
  smoothing, look-ahead, darkness and shake strength as rows of their own words (no longer the Tuning pages' English
  rows), and the Tuning pages' names in its list of pages (the pages stay English); the overlays a player's Graphics
  switches show over play are lines (TUNED, the frame rate and timings).
- **Emberdeep**: the Gallery names a monster's traits and places and a boss's attacks by their lines, listed in the
  player's language; the moves' captions take the engine's code as a blank; the Objects reel, a catalogue of the
  engine's asset store, is developer text (`dev.gallery.object`, which translation skips).
- **Emberdeep**: changing an item (transmute, imprint, enchant, a magic item's reforge) renames a character's starting
  gear again, as it did before; an old save's starting gear becomes its line in any language, not only in English; a
  shop opened without its keeper names them as the town does; a key in full-width brackets, （{key:skills}）, leaves
  with them where the device has none, as one in ASCII brackets does; a key's label or a zoom put into a line by hand
  is isolated in a right-to-left language (`ISO`, 00-core.js).
- **Engine**: the short key labels a badge shows (LMB, RMB, Spc, Esc, Ent: `codeLabel(code, true)`) are lines,
  `engine.key.short.*`; the boot screen's first and last steps are lines (`engine.boot.starting`, `engine.boot.warming`),
  and it keeps the title of the page's splash (the build's) until the game gives its own, not the page's `<title>`
  (both editions; the agent edition's boot has no lines).
- **Tools**: `tools/ed-words.mjs` measures Emberdeep's words: the English left in its code, file by file (`--files`,
  `--total`, `--strict`), read with acorn, each string with what it feeds (a notice, a field, a call), passing over
  ids, keys, CSS, logs and errors; `--ids` checks that the lines files and the code agree (a file beside its part, ids
  well formed and in one file, plural forms with `one` and `other`, `{key:action}` an action of INPUT, a `max` no
  narrower than its English, every id the code shows a line, a pattern built while it runs matching one, an English
  fallback the same as its line, every line used). `--ids` is the suite `ed-words` (no browser: seconds).
- **Tools**: `tools/ed-build.mjs` and `tools/new-character.mjs --test` write the `game-lines` block into their test
  pages, so a line shows its English there too.
- **Tools**: `tools/lines.mjs --check` refuses an English line whose plural forms lack `one` or `other`, as 52in1's
  checker does (seven of Emberdeep's took a `one`; every kit passes).
- **Tools**: `tools/catalogue-test.mjs` holds Emberdeep's page to what 52in1 weighs of a head, its catalogue entry
  within 128 KiB, and its file, with 79 translations, within 25 MiB (D154); the play file's head keeps its budget
  (D125).
- **Docs**: `src/emberdeep/DESIGN.md`, Words: the convention for Emberdeep's words (a lines file a part, ids by registry
  kind or the part's own area, whole sentences, plural forms, controls, numbers, capitals, names built from parts,
  notes and max, room, names and the brief, what stays out, saves, the tool); the title's Language item, the planned
  boss depths' names, the level card's rows and the quarter's words brought up to date.
- **Docs**: `docs/LANGUAGES.md` (an English plural line gives `one` and `other`; Emberdeep's parts and their tool),
  `AGENTS.md` (the tool among the checks that need no browser), `README.md` (in the play file Emberdeep's own words
  show in English: only its own page carries them for translation, the plan's call 8).

## 0.145.0 (2026-12-14)

- **Engine**: `E.Hub`, 52in1 sessions as a module (`engine/modules/hub.js`, after either edition; AI Hub Session
  Protocol v1 over 52in1's own client, pasted unmodified as a page's first script; `docs/HANDOFF-52IN1.md`, Part C;
  D151): `E.Hub.join({ game, score, final, state, ... })` at load says hello with the head's modes and seats
  (`hub:multiplayer`'s and `hub:session-mode`'s, as 52in1's round deals them; `hub:session-players`), readies once the
  welcome is in (by itself with `ready: true`), keeps the hub's clock and phases (`S.now` in seconds, `S.phase`,
  `'play'` at GO), sends progress once a second from `score()` in parallel and ghost (0, and a warning, with none),
  takes one `result` (moments: `won` and the time filled in; a time of 0 or less is no time) or the host's `finish`
  (its standings made whole), answers time-up in the same task with `final()` or a default, and at the end stops the
  music, mutes, clears the input and stops the loop. In a session the game is live and never pauses itself (D153), and
  presses are dropped before play and (with `lockAfterResult`) after this copy's result, held keys staying held; after
  the end no key counts, even in a loop left running (`stopOnEnd: false`). Events that come before a handler are kept
  and delivered in order. Outside a session every call is safe and does nothing; `local` plays a round offline.
  `E.Hub.rng(label, seed)` and `S.rng(label)` give the client's numbers bit for bit.
- **Engine**: `E.Hub` in ghost and shared world sends 30 frames a second whatever the frame rate (`E.Hub.Pace`, on the
  hub's clock and a 50 ms timer when no step ticks it: D152; a lower `rate` is raised to the hub's 30), within a mirror
  of the client's and the hub's buckets, so neither ever refuses one; a ghost's one-offs ride in its frames, in order,
  as many as fit within 16 KB beside its state (`b.bytes` leaves them room), a shared world's go at once while the next
  second of frames stays in reserve. Other players' frames go into an `E.Hub.Track` each and `S.others(area)` draws them a little
  behind their arrival (the 90th percentile of their lateness and a tenth of a second), carried on past the newest for
  a fifth of a second, a late frame's correction eased in, never slid between areas.
- **Tools**: `contract-test` holds E.Hub on both editions over the vendored client in a context of its own and a hub
  the test scripts on a virtual clock (inert without a session; rng; the hello; ready; the clock; the input lock;
  progress at 30, 60 and 144 Hz; result, finish and time-up; the end; 30 frames a second at 24 to 144 Hz and through a
  stall; sizes and one-offs, a ghost's riding within 16 KB; Track; events in order; the card's keys; leaves; a local
  round), failing on any `[AIHub]` line; the hello against 52in1's own `modesOf`.
- **Tools**: `node tools/hub-sim.mjs` (no browser, seconds): 52in1's own round, a bridge a copy and its network at
  hub-check's poor settings, each copy the client, the engine, E.Hub and the fixture's dot game in a context of its own
  on one virtual clock, at 20, 60 and 144 Hz with stalls, on both editions: hub-check's matrix (parallel, ghost,
  moments, a shared world, the host leaving, a server), 90 rounds; in ghost every copy hears the others' one-offs (the
  fixture's two of 9 KB every two seconds) in order, none missing.
- **Tools**: `node tools/hub-test.mjs [page ...]`: 52in1's harness (`vendor/hub/harness.html?auto=1`) in Chromium at
  hub-check's counts and network, on the fixture `tools/fixtures/hub.html` on both editions, then the pages named;
  failing also on an `[AIHub]` line, a send E.Hub refused, a copy not ready in 12 s at four players, a client that is
  not one unmodified copy of 52in1's, and the page on its own (no error, the client inactive, something drawn). The
  `hub` suite runs `--quick` (about a minute), `hub-full` the whole plan (about eight minutes) when `vendor/hub/`
  changes and in `npm test`; `tools/fixtures/hub-host.html` is a round a test drives step by step.
- **Docs**: the API card, the guide and `docs/KITS.md` name the `hub` module; `AGENTS.md`'s 52in1 row names it and its
  tools; D151 to D153.

## 0.144.0 (2026-12-14)

- **Emberdeep**: its page's head is 52in1's card for it (AI Hub Catalogue v1; `docs/HANDOFF-52IN1.md`, Part A;
  D145, D146, D150): before any script or style, the title `Emberdeep — A hack-and-slash that descends forever` (the
  wall has another Emberdeep), a description, `theme-color` in the light bar's ember orange (`#ff8a2a`, which 52in1
  reads from the file; outside 52in1 the page sets its bar back to the game's black as it loads, as before), an emblem
  drawn for it (a flame, `src/emberdeep/icon.svg`, written in by the build's new `<!-- @icon -->` as an SVG `data:`
  icon of about 1.5 KB), then the `hub:*` tags: a Game, RPG, `isometric, action-rpg, dungeon crawler, gamepad, touch`,
  its controls keys first as 52in1's Couch draws them, `Claude Opus 5.5` at effort `xhigh` in `Claude Code`,
  `hub:session` 0 (Part C turns it 1) and `hub:dualsense` (light bar, adaptive triggers, motion, touchpad, speaker:
  what the DualSense module does here). 52in1's checker passes the page offline: 81 checks, its one note written down.
- **Emberdeep**: its page carries its words for translation, a `game-lines` block in its head after the tags (AI
  Hub Languages v1), as each kit's does: its parts' lines files (the quarter's, and two new ones:
  `00-core.lines.json`, the names and the translator's brief, what Emberdeep is, its tone, who speaks and how, the
  three heroes; `64-menu.lines.json`), the engine's lines and the DualSense module's: 330 lines, a head of 44,287 B.
- **Emberdeep**: no browser dialogs and no reload (52in1's frame allows no dialog, and a reload would drop the
  player's session): the tuning pages' Copy tuning, Paste tuning and Reset all tuning open boxes of Settings' own under
  their bar. Reset all tuning asks first, Keep my tuning focused, then Reset everything; Copy tuning puts the tuning in
  a box, selected to copy by hand, where the clipboard refuses and in a recorded or replayed session; Paste tuning
  takes it in a box, and Load tuning loads it (what is not tuning is refused in the status line). On 52in1 Settings,
  Tools has no Start recording now (recording starts the next time the game opens). Two comments the checker read as
  dialogs are reworded.
- **Emberdeep**: a copy that stands alone (52in1's own Emberdeep, which the package tool marks with a meta tag named
  `my3d2dge:standalone`, D148) opens no other page: an exhibit's panel has no PLAY and none of its links and says
  where its page is (a new line, `quarter.panel.elsewhere`); Settings' Help names the play file in place of Every
  page (`menu.help.elsewhere`), and so does the Tools page; `TOWN.standalone()`. The repository's page and the play
  file's copy are as they were.
- **Emberdeep**: in the play file the title's EVERY PAGE and Settings' Every page ↗ keep the address's `?lang=` (as
  52in1 passes it), as PLAY does (`TOWN.everyPage()`), so a player who goes to the list and back keeps the language.
- **Emberdeep**: the picture reaches every edge of the window at every shape (52in1 hands a game its whole window,
  D149): the game's pixels are no longer capped at 640 x 330 (1000 tall upright), a cap that left bars on a phone on
  its side at a pixel ratio of 1 (844 x 390: 102 px left and right, 30 top and bottom), at near-square windows,
  short wide ones, 32:9 screens and very tall ones. The usual shapes are as they were (1600 x 900, 2100 x 900,
  1200 x 900, 1920 x 1080, 1280 x 720, a phone either way at its own density); where a cap was hit, more of the
  world shows. The passive tree's stars reach the edges of a screen past 640 x 360.
- **Engine**: the session recorder keeps only the engine's keys from the storage (`my3d2dge:`, `E.store`'s among
  them, and the Stress Test's `my3d2dge.` one) and the page's `lang:` key, and a replay removes and writes only those,
  never `localStorage.clear()`: on 52in1, where every game shares the storage, a session carries no key another engine
  wrote and its replay removes none (on 52in1's origin the `my3d2dge:` keys are every my-3D2dge game's, and those come
  along; D149). A session recorded before replays as it did. Each kit is 212 bytes bigger.
- **Engine** (the Stress Test, `src/stress.game.js`): Copy camera link shows the link in a box under the buttons,
  selected to copy by hand, where the clipboard refuses, in place of the browser's prompt (the play file carries
  the page to 52in1, whose frame allows no dialog).
- **Tools**: the play file's head carries 52in1's tags for the engine's Tech demo (D145), in the catalogue's order:
  its title `my-3D2dge — The whole engine in one file`, the wall's description, the template's theme-color, an emblem
  (a cube over a square, `src/labs.icon.svg`), `hub:type` Tech demo, `hub:genre` Tech Demo, the wall's tags, its
  controls, model, effort (`xhigh`), harness, `hub:session` 0 and `hub:dualsense`, written at `<!-- @play-head
  description -->` and `<!-- @play-head tags -->` in the play file only (`PLAY_HUB` in `tools/build.mjs`; the Labs page
  has none). 52in1's checker passes it offline (76 checks).
- **Tools**: the play file's lines block carries the Lantern Quarter's lines and the names of every Emberdeep part:
  `<!-- @play-lines src/emberdeep 57-quarter -->` names the parts whose lines its head carries (the build fails on a
  part that is not there), so Emberdeep's other words, which its own page carries, stay out of the play file's head
  (the plan's call 8). Its head is 99,038 B of 120,000.
- **Tools**: the play file's home merges the root's lines (the quarter's, the list's, the engine's) into Emberdeep's
  own block as it writes Emberdeep's page over the root, so `E.t` reads them there as before; the bootstrap never
  spells a lines block's opening tag whole (52in1's block reader would take it for the block), and the build fails if
  it does (`tools/play.mjs`).
- **Tools**: the list (the Labs page, and `?list` in the play file) carries the address's `?lang=` on with every link,
  before its `#part`, as Emberdeep's PLAY does.
- **Tools**: `tools/vendor-hub.mjs` (`npm run vendor:hub`) vendors 52in1's own files into `vendor/hub/` (D147): the
  session client (`session.js` 1.4.0), the session harness (`harness.html`, `bridge.js`, `round.js`), the
  catalogue's checker (`catalogue-check.mjs`) and their MIT licence, each pinned by sha256 in the tool, with a
  `VERSION.json`; `--check` verifies them with no network, `--from <dir>` copies them from a checkout of 52in1's
  `lib/hub/`, `--update` takes a new version and prints its pins. They stay out of the handoff package (the 3D
  libraries only), and a change to them no longer runs the 3D kits' suite.
- **Tools**: `npm run test:catalogue` (`tools/catalogue-test.mjs`, no browser, seconds): 52in1's checker, offline, on
  Emberdeep's page and the play file: no ✗ but the screenshots a package brings, every note one written down with its
  reason (`ACCEPTED`: `navigator.hid` on both pages, the kits' `prompt(action, words)` helper on the play file), each
  page's name, type and session, its lines blocks (`tools/lines.mjs --check`), its head within 120,000 B, and neither
  marked as standing alone; `vendor/hub/` as pinned. `test:changed` runs it on a change to any source either page
  carries (`src/`, the modules, the 3D engine and its libraries, `API.md`; the core runs every suite).
- **Tools**: the quarter suite checks a copy that stands alone (no PLAY, no links, the words saying where its page is,
  the Help naming the play file) and that EVERY PAGE and the list's links keep `?lang=`; the tuning suite checks Copy,
  Paste and Reset all tuning in Settings' own boxes with no browser dialog; the labs and quarter suites read
  Emberdeep's title from its page.
- **Tools**: `.gitignore` ignores `node_modules` without its slash: in a worktree it can be a link, which
  `node_modules/` does not ignore.
- **Docs**: `CLAUDE.md` and `AGENTS.md` say what `vendor/hub/` holds and how it is fetched, and `DOCTRINE.md`'s
  principles 7 and 9 name it (the session client a page pastes unmodified, pinned with the harness and the checker:
  D147); the map points a task on 52in1 to the plan, `vendor/hub/` and the catalogue suite; `AI_GUIDE.md` says a
  session keeps the engine's keys, and that `E.store`'s prefix is the engine's, so a game on 52in1 puts its own name
  in its keys; Emberdeep's `DESIGN.md` has its part on 52in1; the plan's Part A has its notes (A1 to A7, call 2
  corrected: the wall tells namesakes apart by the model and the effort).

## 0.143.1 (2026-12-14)

- **Docs**: `docs/HANDOFF-52IN1.md`, the plan that makes Emberdeep a game of its own on 52in1, written from 52in1's three
  standards (sessions, catalogue, languages), my-game-matrix's attract mode (`attr-10s-v3`) and play together
  (`mp-hub-v6`), the catalogue checker's run on Emberdeep and the play file, and an audit of Emberdeep's code. Parts A to
  L: the catalogue's head and the hub's house rules, every word a line, 52in1 sessions through a new `E.Hub` module
  (parallel, ghost, moments, a shared world co-op and versus), same-screen co-op and versus and split-screen co-op, an
  attract mode of clips a filming tool can call (`window.attract`, `?noui`), the hero's new moves where its depths use
  them, Emberdeep's own card, and the package (`examples/PACKAGE/`); Part M, the hand-in, is the owner's. Nothing of it
  is built yet.

## 0.143.0 (2026-12-13)

- **Engine**: the roaming hero slides down zip lines: a rail with `slide: true` is a line
  (`hero.rails = [{ x, y, z, x2, y2, z2, slide: true }]`; a cable from a tower down to the ground, a rope from a
  mast to the shore, in a ground view). The hero takes hold of it as of any rail (a jump up into it, a fall onto
  it, a step off a ledge) and keeps the speed it came at along the line. The slope then speeds it toward the lower
  end as it would a weight, no faster than `hero.railSlide` (150 a second; `slide: 200` in place of `true` is that
  line's own top speed), the stick does not move it, and it faces the way it slides.
- **Engine**: off a line. At the line's end the hero flies off with its speed, along the line and down with its
  slope, and keeps that speed until it lands, the stick steering and braking it. Where the floor comes up to its
  feet it lands running at the speed it slid (a line down to the ground), runs out to a stop with no stick and
  runs on with it. A wall across the line stops it short of it and it hangs on. A jump press swings it off no
  slower than it slid that way, and it may come down onto the same line further on; a crouch press lets go and it
  drops with its speed. On a level line it coasts down, and caught going up a line it slides up, stops and comes
  back. `tire.rail` costs a quarter of itself a second on a line.
- **Animation**: down a line the rig's hanging pose holds on with both hands (`swingMove` is false in
  `rigState()`) and the body trails behind them, further the faster it slides (`swing`, a quarter of a radian at
  the top speed).
- **Engine**: what changes for a game made on 0.142.0: nothing unless one of its rails has `slide`. A game whose
  rails are none of them lines plays as in 0.142.0 step for step (ten random runs of 20000 steps among rails,
  poles, walls and water compared), a game with no rails state for state, joint for joint and pixel for pixel
  (351000 steps and 10722 frames compared), and a rail that slopes and has no `slide` still holds the hero still.
  Limits: a line is straight (name a bend as two lines), nothing is drawn (the cable and its posts are the game's
  to draw), and it is not in the agent edition. Kit sizes against 0.142.0: 32 of the 33 kits are the same size,
  and the stealth kit is 422 bytes bigger (the new sentence in the Mover's paragraph of its API card).
- **Tools**: `npm run test:rail` (`tools/rail-test.mjs`, no browser) has 133 checks, 40 of them the line's: its
  catch, its pull against gravity × s / (1 + s²), the top speeds, the stick that does not move it, the line's end,
  the ground, a wall, the jump press and the crouch press, a level line, up a line, what is no line, stamina, a
  line the game moves, the figure's hands at the line and its trailing body, and three random runs of 20000 steps
  with five of the yard's rails lines to slide down.
- **Docs**: `AI_GUIDE.md` (Zip lines, in the third-person part) and `API.md` (the Mover's paragraph) carry the
  move.

## 0.142.0 (2026-12-13)

- **Engine**: the roaming hero goes hand over hand under rails (`new E.Mover({ rails: [{ x, y, z, x2, y2 }] })`,
  or `hero.rails = [...]`; monkey bars, a rope or a cable strung between two posts, a pipe across a gap, in a
  ground view). A rail is `{ x, y, z, x2, y2, z2 }`: its two ends over the ground and the height its hands hold it
  at (`z2`: the far end's, `z` if left out, so a rail may slope). The list draws nothing and makes nothing solid:
  the rail is what the game draws there. A jump up into a rail, a running jump along it or across it, a fall onto
  it and a step off a ledge with a rail at its hands' height take hold (`hero.onRail`: the rail, null otherwise;
  `hero.caught` on that step): it stops dead, and its body swings on a moment with the speed it came at. Its hands
  are `swingZ` over its feet (33 for the default rig), so a plain jump reaches a rail up to 66 over the floor, and
  one under 39 over the floor is too low to hang from.
- **Engine**: under a rail. The stick's part along the rail takes the hero hand over hand at `railSpeed` (34 a
  second) to the rail's end, where it stops; a wall in the way stops it too. A jump press swings it off at a run
  with .7 of a jump, the stick's way or the way it faces, and it keeps that speed until it lands, the stick
  steering and braking it: off the end onto the far bank, across a gap of up to 36 to the next rail at the same
  height, or back onto the same rail some 36 further on, which is more than twice as fast as hand over hand. A
  crouch press lets go and it drops. Where the floor comes up to within 3 of its feet (a rail that slopes down to
  the ground, one that runs in over a platform) it stands on it.
- **Engine**: the rails are the game's to write. One that moves takes the hero along; one taken out of the list,
  or moved into a wall, lets it go, and so does `hero.onRail = null`. A hit, a hazard, an action, a rope, a
  respawn and being picked up end it. Under a rail it does not twirl, dive, stomp, glide, pick things up or catch
  ledges and poles, and it takes no hold on the ground, with a thing in its hands, in a glide, a dive or a slam,
  or for a third of a second after it let go of one. Its fall is counted from where it lets go. `tire.rail` is the
  stamina a second under a rail costs (0 by default; a quarter of it holding still): out of stamina it lets go. An
  AI's intent goes the same way: `move` is a ground direction, `jumpPressed` swings off, `crouch` lets go.
- **Animation**: the rig's hanging pose goes hand over hand at a pace: `swingMove` as a number is the speed it
  goes at (`rigState()` carries it under a rail), and each hand holds the rail as the body passes under it, then
  lets go, dips and reaches ahead to take it again, the two hands half a turn apart. The body sways about its
  hands (`swing`): its feet lag as it sets off and swing on as it stops, and a catch at a run swings them out
  ahead. Any game's rig may ask for it: `rig.update(dt, { swing: 0, swingMove: 34 })`. `swingMove: true` stays the
  plain alternation it was (the Platformer's bars).
- **Engine**: the rails' limits: a rail is one straight line (name a bend as two rails), the body is asked for
  room at half its width, it does not climb up onto a rail, and there are no ceilings. Not in the agent edition.
- **Engine**: what changes for a game made on 0.141.0: every `E.Mover` has the own keys `rails` and `onRail`
  (null). Nothing else: a game that names no rails plays as in 0.141.0 state for state, joint for joint and pixel
  for pixel through 351000 steps of random play of both bodies, and through 240000 more among solids. Every kit
  grew 17 to 24 bytes (the section's name in its list of what it leaves out); the platformer, metroidvania and
  fighting kits, which have the hanging pose, 346 (the paced hand over hand), and the stealth kit, which has the
  Mover, 1039 (the Mover's calls into the part: the part itself stays out of a kit whose game names no rails).
- **Tools**: `npm run test:rail` (`tools/rail-test.mjs`, 93 checks, no browser): the catch (a jump from standing,
  at a run along the rail and across it, a fall onto it, a step off a ledge) and what does not catch, hand over
  hand against its speed and the rail's ends, up and down a slope, a pad's stick in each view, the swing off (onto
  the next rail, back onto the same one, off the end), the drop, the floor that comes up to its feet, walls, a
  rail that moves, changes height, grows shorter or goes, what it refuses under a rail and what ends it, stamina,
  the figure's hands at the rail and its sway (at twice the size too, and every joint a number), a game with no
  rails step for step with the part left out, and 60000 steps of random play among rails that move, walls, a
  plateau and water with every option on. With it the engine's no-browser suites are twenty-one, 1733 checks.
- **Docs**: `AI_GUIDE.md` (Rails overhead, in the third-person part) and `API.md` (the Mover's paragraph) carry
  the move.

## 0.141.0 (2026-12-12)

- **Engine**: the roaming hero climbs poles (`new E.Mover({ poles: [{ x, y, h }] })`, or `hero.poles = [...]`; the
  flagpole, the lamp post and the tree trunk of the 3D platform games, in a ground view). A pole is
  `{ x, y, z, h, r }`: where it stands, its foot's height (0), how tall it is and its radius (2). The list draws
  nothing and makes nothing solid: the pole is what the game draws there. A jump at one, or a fall past one it
  moves or steers toward, takes hold and stops dead (`hero.onPole`: the pole, null otherwise; `hero.caught` on
  that step). Up the screen climbs at `climbSpeed`, down slides at `poleSlide` (80 a second) to the floor, where
  it stands, and left and right take it round the pole at `poleTurn` (3 radians a second), the way that goes right
  on the screen as the turn starts. A jump press kicks away at a run and keeps that speed until it lands, the
  stick steering and braking it: poles some 50 apart are a row to cross. A crouch press lets go.
- **Engine**: a pole's top. Up held at the top takes the hero over onto it (`hero.perched`): it crouches there
  with its arms out, and the stick turns it. A jump press leaps (`poleLeap`: 1.2 of a jump), the stick's way at a
  run, or with no stick straight up and back down onto the perch; a crouch press lowers it back onto the pole
  behind it. A fall that comes down on a top perches too, unhurt from any height. `pole.perch = false` is a top
  that is none (a lamp, a tree's crown), and a top the map makes solid (a `map.solid` trunk as tall as the pole)
  is ground: it goes over onto it and stands.
- **Engine**: the poles are the game's to write. One that moves (`pole.x`, `y`, `z`) takes the hero along, one
  made shorter brings it down under the new top; one taken out of the list, or moved into a wall, lets it go, and
  so does `hero.onPole = null`. A hit, a hazard, an action, a rope, a respawn and being picked up end it. On a
  pole it does not twirl, dive, stomp, glide, pick things up or catch ledges, and it takes no hold with a thing in
  its hands, in a glide, a dive or a slam. Its fall is counted from where it leaves the pole (a leap's from the
  leap's top). `tire.pole` is the stamina a second on a pole's side costs (0 by default; a quarter of it holding
  still; the perch is a rest). An AI's intent climbs the same way: `move` is `[round, down]` there, `jumpPressed`
  kicks away or leaps, `crouch` lets go.
- **Animation**: the rig's pole pose (`pole` and `poleSlide` in the rig's state, which `rigState()` carries on a
  pole): the hands go hand over hand above the head, keeping pace with the climb, the knees out and the feet
  clamped on the pole; sliding, both hands hold together and the legs hang long; on the way over the top it pulls
  up, and on the top it is the rig's crouch with `balance`. Any game's rig may ask for it:
  `rig.update(dt, { pole: 6, vz: 30 })` (the pole's face 6 ahead of its middle, climbing at 30).
- **Engine**: the poles' limits: a pole stands upright, the body goes round it at one distance (a wall in the way
  stops the turn) and is asked for room at half its width, and there are no ceilings. Not in the agent edition.
- **Engine**: what changes for a game made on 0.140.1: every `E.Mover` has the own keys `poles` and `onPole`
  (null) and the getter `perched`, and a rig's state may hold `pole`. Nothing else: a game that names no poles
  plays as in 0.140.1 state for state, joint for joint and pixel for pixel through 351000 steps of random play of
  both bodies, and through 240000 more among solids. Every kit grew 159 to 166 bytes (the rig's call into the
  pose, and its warning where the part is left out), and the stealth kit, which has the Mover, 1471 (the Mover's
  calls into the part: the part itself stays out of a kit whose game names no poles).
- **Tools**: `npm run test:pole` (`tools/pole-test.mjs`, 116 checks, no browser): the catch and what does not
  catch, the climb, the slide and the turn against their speeds, the screen's way round with a pad in each view,
  the top (over onto it, the leap and its return, the way back down, a fall onto it), the kick from pole to pole,
  a pole that moves, grows shorter or goes, walls beside a pole, what it refuses on a pole and what ends it,
  stamina, water at a pole's foot, the figure's hands and feet on the pole (at twice the size too, and every joint
  a number in every build), a game with no poles step for step with the part left out, and 60000 steps of random
  play among moving poles, walls, a plateau and water with every option on. With it the engine's no-browser suites
  are twenty, 1640 checks.
- **Docs**: `AI_GUIDE.md` (Climbing poles, in the third-person part) and `API.md` (the Mover's paragraph) carry
  the move.

## 0.140.1 (2026-12-12)

- **Tools**: the `kits-node` suite (`tools/kits-node-test.mjs`, `npm run test:kits-node`): every 2D kit's own file
  played with no browser, each in a stand-in page in a process of its own. Its title and its menu, its proof twice
  (the same hash), its bot played to the end it must reach, and nothing the kit diet left out called: what
  `kits-test` holds a 2D kit to in a browser, but for the pixels. A change that stops a kit's game being played to
  its end now shows where no browser starts: the metroidvania kit's bot, which v0.129.0's fuller hits dropped onto
  the laboratory's spikes until v0.139.1, fails here on those builds and passes before and after. `--dir <dir>`
  plays another build's kits (git keeps every build's), `--jobs` and `--limit` set how many at once and how long
  each may take; the whole suite takes a few minutes.
- **Tools**: `tools/page.mjs`, the stand-in page: enough of a window and a document, made in Node, for a 2D page's
  scripts to run as a browser runs them (the engine takes it for a page: its canvas, its loop, its boot screen),
  in a window of a size you give. It draws nothing (a draw's errors show, no picture does), has no WebGL, WebGPU
  or sound, and its clock moves only when told to; its header says what it is not.
- **Tools**: what each kit's bot must reach (`BOTS`, `BOTS3D`) moved, word for word, from `kits-test` to
  `tools/kit-bots.mjs`, which both suites read: one list, so a kit is held to the same end with a browser and
  without. `npm run test:which` chooses `kits-node` for a change to a starter, to an asset set or to a module a 2D
  kit carries.
- **Docs**: `AGENTS.md`'s checks that need no browser, the README's test list and `docs/KITS.md` name the new
  suite and where the bots' expectations live.

## 0.140.0 (2026-12-12)

- **Engine**: the roaming hero swings from a point (`hero.swingFrom(x, y, z)`; the grapple hook, the ring and the
  vine of the 3D adventure games, in a ground view). A rope runs from the point to its hands, as long as the
  distance when it takes hold. In the air it is a weight on a rope: it swings under the point, the stick pumps the
  swing (with it the swing builds, against it it dies, across it it turns), a jump press lets go with its speed
  and a hop, a crouch press just lets go (`hero.release(up)` from a game's code), and so do its feet coming down
  once the rope has held it in the air (`hero.swinging.keep = true` keeps it tied). Flung, it keeps its speed
  until it lands, the stick steering and braking, and a fall is counted from where it let go.
- **Engine**: on its feet with the rope in hand it walks, runs and jumps as ever, as far as the rope lets it, and
  is held back at its end; off an edge it swings. A fourth argument `len` shorter than the distance reels it in at
  `swingReel` (60 a second), along the ground and then up off it (a hoist to a ring overhead), and a longer one
  pays out. `hero.swinging` is the point, `{ x, y, z, L, len, taut }` (null with no rope), and a game writes it as
  it likes: `len` to climb or pay out, `x`, `y` and `z` to move the point (a hook on a crane). A wall stops the
  body and the rope goes on holding; a rope that a wall keeps it from following lets go. A hit, a hazard, water it
  swims in, an action, a respawn and being picked up end it, and it drops a thing it carries to take hold. On the
  rope it does not twirl, dive, stomp, glide, pick things up, shove or catch ledges; let go, a ledge catches it,
  and a twirl off the hop is a spin jump. `tire.swing` is the stamina a second in the air on the rope costs (0 by
  default); `swingPump` (130), `swingHop` (half a jump) and `swingZ` (33: its hands over its feet; a heroic rig
  38, bulky 35, skeleton 36, each times its size) tune it.
- **Animation**: on the rope `rigState()` carries the rig's swing pose, both hands up and the body in line with
  the rope whichever way it faces; a slack rope that has not yet held it leaves it its own look. The game draws
  the rope, from the point to `rig.hand('R')` (the guide has the lines).
- **Engine**: the swing's limits: the body is a point under its hands (a wall stops its middle, not its feet swung
  out), there are no ceilings, the rope itself passes through walls, and a swing gives back a little less height
  than it began with: to cross a pit between banks of one height, reel in as it goes (a `len` some 15 shorter) or
  let `ledge: true` catch the far lip. Not in the agent edition.
- **Engine**: what changes for a game made on 0.139.1: every `E.Mover` has the own key `swinging` (null) and the
  methods `swingFrom` and `release`; `swingFrom` returns true or false, where the Platformer's side-view
  `swingFrom(x, z)` returns the hero. Nothing else: a game that takes no rope plays as in 0.139.1 state for state,
  joint for joint and pixel for pixel through 351000 steps of random play of both bodies, and through 240000 more
  among solids. Every kit grew 17 to 24 bytes, and the stealth kit, which has the Mover, 1256 (the card's line and
  the Mover's calls into the part: the part itself stays out of a kit whose game takes no rope).
- **Tools**: `npm run test:swing` (`tools/swing-test.mjs`, 101 checks, no browser): the pendulum against its
  arithmetic (the rope's length held, its speed under the point, its period), the pump, every way of letting go,
  walls, the leash on the ground, reeling, a moving point, what it refuses on the rope, what ends it, the figure
  in line with the rope in every build and at twice the size, a game with no rope step for step with the part left
  out, and 60000 steps of random play among walls, plateaus and water with every option on. With it the no-browser
  suites are nineteen, 1524 checks.

## 0.139.1 (2026-12-12)

- **Engine**: the metroidvania kit: a hit taken holding on (bars, a ledge, a rope, a wall, a ring's swing) costs life and
  keeps the grip, as it did before 0.129.0 changed the engine's knock to let go of every hold. The laboratory's bars
  over the spikes are crossable again, and the kit's bot beats the boss with no death (main's full test after 0.132.2
  had failed on it; D144). The engine's knock is unchanged.
- **Docs**: D144.

## 0.139.0 (2026-12-12)

- **Engine**: the roaming hero pushes and pulls blocks (`shove: true`; the block puzzle of the 3D adventure games,
  in a ground view). `new E.Mover({ shove: true })`, and for each solid shape it may move: `const crate =
  map.solid('crate', x, y, 0); crate.pushable = true` (a number is its share of the speed: `.5` for a heavy one).
  A push: it runs head-on at a face of a block on its own floor, leans into it for a quarter of a second
  (`shoveDelay`), and the block gives and slides straight along its own axis at `shoveSpeed` (30 a second), the
  hero walking behind it. A pull: with an input action named `pull` held (an intent's `pull: true`) at a face it
  stands at and faces, it takes hold at once; the stick away from the block drags it after the hero, the stick
  toward it pushes with no wait, and with neither it stands holding on (`shove: { pull: false }` leaves the pull
  out).
- **Engine**: a shoved block never leaves its level. It stops at a wall, the map's edge, blocked floor (deep
  water, for a swimmer too), another solid, a drop and a step up, and a pull stops where the hero has no free
  floor behind it. `map.solidFits(sol, x, y, z, o)` is that test for a game's own code. `mover.shoving` is the
  solid its hands are on (or null), `mover.pulling` is true while it drags one, and `mover.shoveStep` is how far
  the block went this step (0 while it strains at one that will not move). `shove: { grid: 16 }` moves blocks in
  whole steps of that length: a step starts only where the whole of it is free, and once started it is finished,
  whether the stick is let go or the hero knocked off it. What stands on a block rides it, and a body in its way
  is pushed along. Limits: a block does not fall off an edge; it shoves standing on the ground, not crouched,
  carrying, twirling or in a trick; a flow field reads the block's new place when the map next changes
  (`map.version++` once `shoving` is null again). Not in the agent edition.
- **Animation**: the pull is a new pose (`rigState`'s `pull`: leant back, both hands on the block, reached by the
  arms' own bend), and with `push` or `pull` the new `gripZ` (the block's top above the feet) has the figure stoop
  to a low block and put its hands on it, where they hung in the air above a knee-high crate. A push at a block
  that will not move works its feet in place. Without `gripZ` the push pose is as it was.
- **Engine**: what changes for a game made on 0.138.0: every `E.Mover` has the own keys `shove`, `shoving`,
  `pulling` and `shoveStep`. Nothing else: in games with no solids both bodies are as in 0.138.0 state for state,
  joint for joint and pixel for pixel through 351000 steps of random play, and among solids every number, rig
  state and joint of the Mover is too, through 240000 steps, with `shove` off and with it on where nothing is
  marked pushable. Every kit grew 148 to 155 bytes (the card's line), one with the tile map 233 to 240, the three
  with the Platformer 817 to 909 (the pull pose is among its poses), and the stealth kit, which has the Mover,
  1077.
- **Tools**: `tools/shove-test.mjs` (`npm run test:shove`, no browser): 102 checks of shoving. `map.solidFits`; a
  push, its numbers and sides; what ends one; what is never shoved; what stops the block; a pull, what it takes
  hold of and what stops it; whole steps; riders and bystanders; the figure; a game with no shove; and long random
  play, which found a swimmer able to shove a block out over deep water (fixed before release).
- **Docs**: `AI_GUIDE.md` (Pushing and pulling blocks, with the Mover), `API.md` and `docs/ASSETS.md` describe it.

## 0.138.0 (2026-12-12)

- **Engine**: moving platforms for the ground views. A solid shape may move: `map.moveSolid(sol, x, y, z, o)` places
  the solid `map.solid` returned anew each step, before the bodies' updates (leave out what stays; `{ facing }` in
  `o` turns it): a raft, a lift, a turntable. A body on its top (`E.Body`, `E.Mover`) goes with it: along, up and
  down at any speed, and round with one that turns, its facing and speed turning with it. It walks, rolls, jumps,
  lifts and throws there as on the ground; a jump or a step off the edge keeps the solid's speed over the ground
  until it lands, so a jump straight up comes down on the spot it left. A body beside a moving solid is pushed out
  of its way. Draw it where it is: `r.shape(sol.shape, sol.px, sol.py, sol.z, sol.o)`.
- **Engine**: `body.riding` is the solid under a body's feet (null on the ground, in the air and while carried). A
  solid keeps its placement options (`sol.o`) and says whether it has moved (`sol.moved`). A solid no higher than a
  step (2) holds a body up over blocked floor, so a raft carries the hero across deep water, out of the hazard
  there. A mover's last safe spot is never on a solid that has moved: a fall from a raft brings it back to the bank
  it boarded from. `map.moveSolid` leaves `map.version` as it is (a flow field reads the solid's new place when the
  map next changes). Limits: a walker cannot step from the bank onto a raft that only touches it (bring the raft a
  few units over the bank, or jump aboard); an action begun toward a moving solid ends where the solid was; a
  lift's rise adds nothing to a jump. Not in the agent edition.
- **Engine**: what changes for a game made on 0.137.0: every `E.Body` and `E.Mover` has the own key `riding`, set
  on a still solid too. A body standing on a solid 2 or less high that lies over blocked floor was stopped at the
  floor's edge and is now held up by the solid. Nothing else: in games with no solids both bodies are as in 0.137.0
  state for state, joint for joint and pixel for pixel through 351000 steps of random play, and among solids that
  stay where they are every number, rig state and joint of the Mover is too, through 240000 steps. Every kit grew
  126 bytes (the card's line), one with the tile map's bodies 532, one with the Mover 780, and the stealth kit,
  which has solids, 1609.
- **Tools**: `tools/ride-test.mjs` (`npm run test:ride`, no browser): 95 checks of moving solids. A plain body and
  the Mover carried along, up, down and round; what is not carried; the speed kept in the air; walking, jumping and
  rolling aboard; the edge; the last safe spot; a lift; deep water; a solid's push; hands; the figure; a game that
  moves no solid; and long random play.
- **Docs**: `AI_GUIDE.md` (Moving platforms, with the Mover), `API.md` and `docs/ASSETS.md` describe it.

## 0.137.0 (2026-12-12)

- **Animation**: the spin jump. A jump made while the hero twirls, or a twirl begun within a tenth of a second of
  a jump, is a spin jump on either body: it leaves 1.14 times as fast (three tenths higher), whirls on at a steady
  pace for as long as it is in the air, its arms out and its legs together, and falls at no more than about half
  its jump speed: a higher, longer, slower jump for a far ledge or a careful landing. As it lands, the turn it was
  in is finished on the ground, so it ends facing the way it faces.
- **Engine**: `hero.twirled` is `'jump'` on the step a spin jump starts, and `hero.twirling` is `'jump'` until it
  lands (true in a plain twirl, as before). `twirlJump` (1.14) is how many times as fast it leaves, `twirlFall` (.5)
  the share of its jump speed it may fall at (0: no limit). A spin jump is one with the twirl it began in:
  `twirlHit` is true once for each thing through both, and it neither lifts nor starts a new twirl until it lands.
  On `E.Platformer` the jump button let go early cuts it short like any jump, a spring that throws it while it
  whirls makes one no higher than the spring throws, and a stomp in one springs it up, whirling on. On `E.Mover`
  it lands softly: on its feet with no roll, and with no fall damage from any height (`twirlFall: 0` where a long
  fall must still hurt); a leap the body aims over a gap is not one. A state that stops a twirl ends a spin jump
  the moment it begins. Not in the agent edition.
- **Engine**: what changes for a game made on 0.136.0: a jump made during a twirl was a plain jump and is now a
  spin jump. `twirlJump: 0` gives the plain jump back: with it every number of both bodies is as in 0.136.0, step
  for step, through long random play with twirls in it. A game that never twirls is as it was, state for state,
  joint for joint and pixel for pixel. A side view's body that turns round in a twirl now whirls on from where it
  was (the figure used to jump round) and finishes its turn facing the new way. The kits in the repository carry
  no twirl: the three with the Platformer grow by 340 bytes (the API card's longer entry and the hooks for it), the
  one with the Mover by 249, the others not at all.
- **Tools**: `npm run test:twirl` grows from 127 to 177 checks: the spin jump on both bodies (its speed and height,
  the steady whirl, the slow fall, the tenth of a second, `twirlJump` and `twirlFall`, springs, stomps, hits,
  turning round, the Mover's soft landing and its gap leap), that with `twirlJump: 0` a twirl in a jump changes
  nothing, and random play in which every spin jump keeps its rules.
- **Docs**: the Twirls entries of the API card and the guide tell the spin jump.

## 0.136.0 (2026-12-12)

- **Animation**: the hero twirls. `hero.twirl()` on a button of yours (or an input action named `twirl`, or an
  intent's `twirlPressed`) whirls either body round twice in .45 seconds with its arms flung straight out: up on
  one foot on the ground, its legs together in the air, its hair trailing. It moves as ever through it (it runs,
  turns, jumps and falls), and the first twirl in the air throws it up at half its jump speed: a little more height
  and time to make a far ledge, once until it stands, stomps or takes hold of something again.
- **Engine**: `hero.twirlHit(thing, reach)`, each step for each enemy, is true once a twirl for each thing within
  its arms' reach and level with it, on the step it comes into reach: `if (hero.stomp(f) || hero.twirlHit(f))
  hurt(f); else if (!hero.invulnerable && !hero.twirling && touching) hero.knock(f);`. The thing is the game's:
  nothing of it is changed. `hero.twirling` is true while one is on and `hero.twirled` is `'twirl'` or `'lift'` on
  the step it starts; the next may start a fifth of a second after one ends, and a press a moment early is kept.
  A body does not twirl knocked, carried, with its hands full, holding on to anything, swimming, ducked, or in a
  roll, a dash, a dive, a slam, a long jump or a flip, and one of those beginning ends it. Its numbers:
  `twirlTime`, `twirlLift` (0 for no lift), `twirlReach` (8), `twirlTurns` (2). Both `E.Platformer` and `E.Mover`
  have it (sections 16f and 17l), with nothing to turn on. The rig's part is a held pose, `'twirl'`, with `spin`
  for the turn. Not in the agent edition.
- **Engine**: a game that never twirls is as it was: both bodies and their rigs are as in 0.135.0, state for state,
  joint for joint and pixel for pixel (each body has a new member, `twirled`). A kit carries the twirl only when
  its game twirls (`platformertwirl`, `movertwirl` in the kit diet). The kits in the repository do not: the three
  with the Platformer grow by the API card's new entry and the hooks for it (883 or 890 bytes), the one with the
  Mover by 611, the others by the names of the two sections they leave out (39 or 46 bytes).
- **Tools**: `npm run test:twirl` (`tools/twirl-test.mjs`, no browser): 127 checks of both bodies' twirl: how it is
  asked for and its times, that a run and a jump go step for step as without it, the lift and what gives it back,
  everything that stops it, what `twirlHit` reaches, the figure in every view, and long random play with every
  option on.
- **Docs**: the API card and the guide have a Twirls entry for each body.

## 0.135.0 (2026-12-12)

- **Animation**: the hero stomps. Both bodies come down on a thing's top and spring off it: each step, for each
  enemy, `if (hero.stomp(f)) hurt(f); else if (touching) hero.knock(f);`. `stomp` is true on the one step the body,
  falling, has its feet on the thing's top, and it is thrown up from there: the side views' `E.Platformer` as high
  over that top as a jump takes it (hold jump for the whole height, let go for a short hop), the ground views'
  `E.Mover` to .8 of a jump. A jump pressed as it lands is a jump off the head, and with `acrobatics` the chain's
  next jump (a double, then a triple at a run), so a row of enemies is a staircase. Out of a slam it returns
  `'slam'` and springs a fifth higher. For a third of a second the rig snatches its knees up and flings its arms
  wide (`spring` in the rig's state).
- **Engine**: `hero.stomped` is `'stomp'` or `'slam'` on that step, and `hero.stompN` counts the things stomped since
  it last stood on the ground (a combo's score). The Platformer has its air jumps and its dive back after a stomp;
  the Mover forgets the fall it had, so a long drop onto a head does not hurt, and a glide closes.
  `{ bounce }` sets the share of its jump speed it springs with (`hero.stompBounce` for good; 0 for a crate it
  breaks through), `{ reach }` how far past the thing's sides it still lands, `{ band }` how far under the top its
  feet may be. The body is not moved onto the top: it springs the harder for what it sank, so it rises as high
  wherever the step found it. A thing is `{ x, z, w, h }` in a side view and anything with `x`, `y`, `r`, `h` (and
  `z`) in a ground view; one that moves up or down says so with `vz`. `stomp` changes nothing of the thing. It does
  not stomp on the ground, rising, head first, knocked, afloat, or holding on to a ledge, a rope, bars, a ladder or
  a wall, and a carried thing is not stomped.
- **Engine**: a game that never calls `stomp` is as it was: both bodies and their rigs are as in 0.134.0, state for
  state, joint for joint and pixel for pixel (each body has two new members, `stomped` and `stompN`). A kit
  carries the stomps only when its game calls `stomp`. The kits in the repository do not: the three with the
  Platformer grow by the API card's new line and the hooks for it (1158 or 1165 bytes), the one with the Mover by
  586, the others by the names of the two sections they leave out (41 or 48 bytes). The starters keep their own
  stomp, written by hand. The agent edition does not have the stomps.
- **Tools**: `tools/stomp-test.mjs` (110 checks on both bodies: the stomp and its one step, what is no stomp, long
  falls at 120 and 60 steps a second, a jump off the head and its window, the count, a slam, the chain, what stops
  it, things that move, its numbers, the figure and its drawing in all six views, a body that never stomps going
  step for step as before, and 80000 random steps among many things), run by `npm run test:stomp` and by
  `npm test`. It needs no browser.
- **Docs**: the API card and the guide describe `stomp` for both bodies; the guide's side-view notes point to it.

## 0.134.0 (2026-12-12)

- **Animation**: the roaming hero catches a ledge it falls just short of. `new E.Mover({ ledge: true })` and, in the
  air, going or steered at a wall whose top is within reach of its hands (14 to 36 above its feet, over a drop), it
  takes hold of the lip and hangs there at arm's length; a top nearer its feet it scrambles straight onto. Hanging,
  the stick held toward the wall, or a jump press, pulls it up; held away, or a crouch press, lets go; a jump press
  with the stick away kicks off backwards; along the wall it shimmies hand over hand, round outer and inner
  corners, as far as the lip runs level. Walking off an edge at a walk or slower, it turns and lowers itself to
  hang from it; a run goes over the edge as before.
- **Engine**: `mover.hanging` is the face it hangs from (`map.wall`'s) or null, and `mover.caught` is true on the
  step it takes hold (a sound, dust of your own). `shimmySpeed` (22) sets the shimmy; `{ lower: false }` leaves the
  lowering out and `{ mantle: false }` the scramble. It catches up to about 60 degrees off square, with both hands
  on the lip (at a lip's very end, a hand's width in). A fall that is caught does not hurt. It does not catch with
  its hands full, knocked, afloat, in a slam, a dive or a slide, with its back to the wall, or for a moment after
  letting go; a hit knocks it off, and it lets go when the lip goes (`map.set`), another body picks it up or the
  game moves it away. With `climbAny` the stick held away takes hold of the face below. `hero.tire.hang = 10`
  makes the grip tire: out of stamina it drops; with none set, hanging neither spends nor refills stamina.
- **Engine**: without `ledge` nothing changes: both bodies and their rigs are as they were in 0.133.0, state for
  state, joint for joint and pixel for pixel. A kit carries the ledges only when its game writes `ledge` or reads
  `hanging` and has the Mover. The kits in the repository do not: the four with the Mover grow by the API card's
  new line and the hooks for it (622 to 857 bytes each), the others by the name of the section they leave out (18
  or 25 bytes). The agent edition does not have the Mover's ledges.
- **Tools**: `tools/mover-ledge-test.mjs` (113 checks: the catch and its windows, a slant, a gap, the hang and its
  controls, the shimmy round outer and inner corners and where it stops, lowering off all four edges, what stops a
  catch, hits, stamina, respawn, the map changing under it, a body carried or moved away, a caught fall that does
  not hurt, the figure and its drawing in all six views, and 88000 random steps across five sets of options), run
  by `npm run test:mover-ledge` and by `npm test`. It needs no browser.

## 0.133.0 (2026-12-12)

- **Animation**: the roaming hero swims. `new E.Mover({ swim: true })` and deep water (a blocked floor tagged
  `'water'`; `swim: ['water', 'swamp']` names other tags) is a place to go instead of a hazard. It walks, jumps,
  falls, rolls, dives or climbs down into the water and swims at the surface: level in the water, arms stroking,
  legs fluttering, slower to turn and to gather way than ashore. It walks out where the shore is level; a jump
  press climbs out onto a low bank, takes hold of a wall it can climb, or hops off the surface. The figure lies
  clear of a wall or a bank at its head or its feet, and in the HD style its legs show faintly through the water
  while rings spread from its chest.
- **Engine**: `mover.swimming` is true while it is afloat, and `mover.splash` is 0..1 on the step it goes in or
  comes out, harder from a fall (a ring, drops, a sound of your own). `swimSpeed` and `swimFast` set its speed
  (.85 of its walk, and half as much again with sprint held), `swimReach` (26) the highest bank a jump press
  climbs. Afloat it does not crouch, roll, dodge, dive, glide or pick things up, and what it carried drops at the
  water's edge. A fall into water never hurts; a hit afloat is a flinch with no hop, and `{ down: true }` is no
  knock-down. `lastSafe` stays ashore. `hero.tire.swim = 12` makes water tire it: out of stamina it goes under
  (`inHazard`, then `respawn()`); with none set, floating refills stamina and sprinting afloat spends it.
- **Engine**: water changed at run time (`map.setFloor`, `map.block`) is read on the swimmer's next step, and each
  body has its own answer: a swimmer, a Mover without `swim` (stopped at the edge, in the hazard if it comes down
  in the water) and a plain `E.Body` (put back ashore) share one map. Without `swim` nothing changes: both bodies
  and their rigs are as they were in 0.132.2, state for state, joint for joint and pixel for pixel.
- **Engine**: a kit carries the swimming only when its game writes `swim` or reads `swimming`. The kits in the
  repository do not, so they grow by the API card's new line and their share of the small changes around it (150
  to 708 bytes each). The agent edition does not have the Mover's swimming.
- **Tools**: `tools/mover-swim-test.mjs` (79 checks: in and out on foot, a body that does not swim, its speeds,
  every other way in, the jump press at a bank, a wall and open water, what it does not do afloat, hits, stamina,
  which water counts and the map changing under it, the figure and its drawing in all six views, its head and feet
  clear of a wall, and 24000 random steps with every option on), run by `npm run test:mover-swim` and by
  `npm test`. It needs no browser.

## 0.132.2 (2026-12-12)

- **Docs**: `docs/HANDOFF-FINISH.md` names D140 (the quarter's words are lines; Emberdeep's own menus stay English)
  among the calls the owner reads (B2) and the decisions an answer to the quarter's questions amends (Part C).

## 0.132.1 (2026-12-12)

- **Docs**: the map tested on fresh agents. Six agents that had never seen the repository each took a small task with
  only `CLAUDE.md` and `AGENTS.md` (one with nothing at all): nine lookups, a module's new member, a doc renamed, a
  kit's lap count, a branch four versions behind main, then the slow spots again. All finished; what slowed them
  is now written where they looked (D143).
- **Docs**: `AGENTS.md`, when main has moved: what to do with the thirty sources that only carry the version and the
  top of the changelog (take main's side, let the old section go, take the next number), and the whole of it as eight
  commands, rehearsed on a branch four versions behind.
- **Docs**: `AGENTS.md`, the checks: which suites run without a browser (the four that always run and the ones marked
  `no browser` in `tools/test-run.mjs`), that `test:which` and `test:changed` fetch main (`-- --base origin/main` for
  the main you have), that a `note:` from the doctrine check is not a failure, and that the headless kit test plays a
  proof, not a kit's whole bot.
- **Docs**: `AGENTS.md`, finding things: the suites for files not changed yet (`--list --files a,b`), a changelog
  hit's version, an old `git show <commit>:path` in a shallow clone, a template's `@inline` lines, a lab's tier, where
  a module's own checks are, the places a kit describes itself, and long lines in a search.
- **Docs**: `CLAUDE.md` says what the history already does: a change to the docs alone is a patch, a module and a
  kit's game go under **Engine**, the squash commit is titled `vX.Y.Z: what it does`, and the changelog and the
  decisions log keep a renamed file's old name. Fixed in it: a module's change also runs the kits test of the kits
  that carry it (and kit3d), as the runner's own header says; `test:changed` rebuilds first.

## 0.132.0 (2026-12-12)

- **Characters**: Dan reads as a shape, not a grey mass. Every part of his body (a limb, a plate of carapace, the skull, a spike) is drawn over a contour in its own deepest tone, so an arm stands off the chest it crosses and a thigh off the belly; every limb has a shaded underside and a lit top. The back is three lapped plates with a bone spine swept back from each, the horns and the tail's spikes are the scythes' ivory, the skull has a pale brow plate and a jaw that drops when he roars, and his eyes are lit on whichever sides the camera sees. The shins and feet are a tone lighter (they vanished on dark floors); an unripe sac is plain and dark, a ripe one rimmed and glowing. `src/emberdeep/22-char-dan.js` (`DanRig.draw`), `docs/DAN.md` ("Reading at game scale").
- **Characters**: Dan's whole body moves, where only his arms did. A cut travels an arc through three places (`DAN_CUT`, `DAN_SCISSOR`) and reaches out at the middle of the strike (the wrist used to drop through its rest pose); the shoulder turns in behind it and the spine throws its weight forward. The run has a longer stride that pushes off the toes, scythes that swing against the legs and shoulders that turn against the hips. The Harvest Whirl's two turns fill its strike (they were spent in its first half, so he stood with his scythes out while the last cuts landed), the scythes stay out flat through them (the swing's pose used to pull them down) and their trails bend round him. The roar is thrown back with bent, beating scythes, an open jaw and a tremble; Brood Burst curls over the brood and lets go on the blast; Hatch has a squat of its own. The Pounce stretches out, gathers its blades overhead as it comes down and lands bent over them. A blow turns him away from it; fallen, his knees splay to the sides, and dead he lies crooked. His head leads a turn and looks about when he stands idle; his tail trails a turn and swings wide in the whirl. No skill's timing, reach or damage changed.
- **Characters**: Codex's animations are rebuilt. Every part (each hand, the covers, the folio's lean, the mask, the halo, the leaves) now rides a damped spring of its own toward a pose, so nothing snaps and each part settles a little late; before, the hands jumped from pose to pose in one step and the book only widened. Each spell has a wind-up and a release of its own: Quillshot draws the quill back and flicks it out, every other stroke from below; Margin Seal writes a ring in the air (its trail stays lit) and stabs its centre; Razor Folio closes the book between the hands and snaps it open past flat; Revision gathers the hands at its heart and rises as it opens; Living Index winds the leaves in overhead and flings them wide; The Last Word opens wide and rises as it draws the pack in, then claps the archive shut. It leans forward into a glide (it leaned back), harder as it gathers speed and back as it brakes, and banks into a strafe; the bookmarks are two chains that stream behind it and swing out of a turn; the mask looks into a turn first and the hands come round late. Standing, it looks about and a page turns itself now and then; waiting in town it reads. Struck, it reels and the mask is knocked askew. Knocked down or killed it comes unbound (the folio drops open on its back, the mask and halo come to rest behind it, the hands and quill fall beside it, the leaves flutter down last) where it tipped over as one stiff board, and a knockdown now drops it at once and gets it up with the get-up's beats. The flask is lifted to the mask. The title's loop casts its seals and its Last Word with a cast's own timing. `fold`, `fall` and `run` mean what they did; no spell's timing, reach or damage changed, and Quillshot's bolt leaves the hand two or three units from where it did. `src/emberdeep/21-codex.js` (`CodexRig.update`), `docs/CODEX.md`.
- **Characters**: Codex has a little more to look at: five written lines and an illuminated initial on its pages, brass corners and a tooled diamond on the covers, three bands on the spine, a seam mended in gold over the mask's left eye and two ties trailing behind it, a tick at each quarter of the halo and a bead riding its rim, a cuff, three fingers and a thumb on each gauntlet that close with its grip, a split feather and a dark nib on the quill, forked bookmarks, and writing on the loose leaves, which now turn as they orbit. `src/emberdeep/21-codex.js` (`CodexRig.draw`).
- **Docs**: `docs/DAN.md` says how Dan's body is drawn to read at game scale and what each animation does now; `docs/CODEX.md` says how Codex's body moves, spell by spell (its two pictures there still show the old body: `npm run showcase:codex -- --frames` redraws them where there is a browser); `docs/CHARACTERS.md` gains the lesson (stand each part off the next) and both bodies' sizes; `docs/DECISIONS.md` D142.

## 0.131.0 (2026-12-12)

- **Animation**: a lively hero's head has a life of its own. With `lively: true` on a Platformer or a Mover, the
  head looks up as the hero rises and down toward its landing, down the drop it teeters at (over its shoulder when
  the drop is behind it), down in a long fall, down a wall it slides on and after a hard landing. A Platformer
  looks up or down with up or down held, on the run and in the air; a Mover turns its head the way it is steered
  before its body has come round (a slow, heavy body by a lot, a quick one barely) and watches its feet on a beam.
  Left alone it looks about, the same looks at the same moments every run, its longer looks toward the camera; its
  glance goes head first, its stretch tips the head back, and while it taps its foot it turns its face out of the
  screen at the player. Dozing and out of breath, the head is left alone.
- **Engine**: the new reaction is `head` (`{ lively: { head: false } }` leaves it out, and the hero then looks
  exactly as it did in 0.130.0). It is the rig's `lookAt`, carried in `rigState()`: a `lookAt` of the game's wins
  (`hero.rigState({ lookAt: coin })`), and `lookAt: null` holds the head ahead. It moves nothing: the body, its
  reactions and every joint are as they were. A Mover that the game turns itself (it runs one way and faces
  another) gets no lead of the head.
- **Engine**: `lookAt: 'camera'` for any figure: it looks out of the screen at the player, by the view it was last
  drawn in. Side on it turns its face to you, from right above it tips its head back, and before it has ever been
  drawn it looks ahead.
- **Engine**: fixed: a figure that looked at something behind it before it was first drawn could keep its head over
  the shoulder the camera does not see. It now holds to one shoulder until there is a camera, then comes round to
  the camera's.
- **Engine**: a kit carries the head turn when its game asks for a lively body, as well as when it writes `lookAt`.
  The kits in the repository do not ask, so they grow only by the API card's new lines and, in the three with the
  Platformer, its share of the reaction (124 to 702 bytes each). The agent edition does not have the head turn or
  the lively reactions.
- **Tools**: `tools/lively-head-test.mjs` (87 checks: off unless asked, in the air, at a drop ahead and behind, each
  body's own looks, the lead of a turn for quick and slow bodies, the idle looks and each fidget in all six views,
  the game's own `lookAt` winning, the same run and the same joints with the head and without over 57600 random
  steps, and every number a number), run by `npm run test:lively-head` and by `npm test`. It needs no browser.
- **Docs**: `AI_GUIDE.md` and `API.md` describe the lively head and `'camera'`.

## 0.130.0 (2026-12-12)

- **Animation**: a figure's head turns to look at something. `rig.update(dt, hero.rigState({ lookAt: coin }))` and
  the hero glances at the coin it runs past; `guard.update(dt, { x, y, z, facing, lookAt: hero })` and a guard's head
  follows the hero. The head eases there and eases back when the key is gone (about a third of a second each way),
  as far as a neck turns: 72 degrees to a side, 40 up, 34 down. For something behind, it looks over the shoulder the
  camera sees and stays on that side until the thing is clearly on the other. Only the head turns, with its face,
  hair, ears and hat: no joint moves, so it goes with every pose, attack, move and view, and it lets go by itself in
  a roll or a flip, a crawl, a swim, a flinch, on the ground and while a motion clip plays.
- **Engine**: `lookAt` in `Humanoid.update`'s state is a thing (`{ x, y, z }`: one with a height `h` is looked at near
  its top, another rig at its head), a world point `[x, y, z]`, a ground direction `[dx, dy]` or `{ yaw, pitch }` in
  radians (yaw + toward the right hand, pitch + up). `rig.headYaw` and `rig.headPitch` say where the head is turned
  now. A rig that is never asked to look draws exactly as before. A kit carries the head turn only when its game
  writes `lookAt` as an option or reads those two fields. The agent edition does not have it.
- **Engine**: fixed: a figure updated with no place (`rig.update(dt, { facing })`, a figure in a menu) drew no cape,
  no long hair and no ponytail, since they had nowhere to hang: it now stands at the origin (the agent edition has
  this fix too).
- **Tools**: `tools/lookat-test.mjs` (59 checks: a rig nobody asks to look, where it looks for every kind of target,
  the neck's limits, something behind it, the ease at 30 to 240 steps a second, when it lets go, what turns and what
  does not in every view and for every hair, hat and style, a Platformer and a Mover passing `lookAt`, targets with
  no place and 12000 random steps), run by `npm run test:lookat` and by `npm test`. It needs no browser.
- **Docs**: `AI_GUIDE.md` and `API.md` describe the head turn.

## 0.129.0 (2026-12-12)

- **Animation**: the side views' hero (`E.Platformer`) takes a hit as the ground views' does, by the same names.
  `hero.knock(enemy)` shoves it away with a hop and a flinch, .3 s without control; `hero.knock(boss, { down: true })`
  throws it onto its back, it slides to a stop, lies there and gets up by itself (a jump press on the ground gets it
  up at once, and quicker). `rigState()` carries the poses: the flinch, flat on the ground, up on a knee, standing.
- **Engine**: `hero.knock(from, o)` returns true when the hit landed (`from`: who or what hit it, or -1 or 1; `o`:
  `speed`, `up`, `stun`, `down`, `lie`, `mercy`, `turn`, `force`). `hero.invulnerable` is true while it flinches,
  while it is `downed`, and for the `mercy` time after (.6 s), so
  `if (!hero.invulnerable && touching) { hp--; hero.knock(enemy); }` is the whole of a game's hit code. New fields:
  `downed`, `mercy`. Thrown into water, a hard hit only dazes it; a spring it lands on throws it back onto its feet;
  a carried body takes no hit. A kit carries the fuller hits only when its game calls `knock`. A body that is never
  hit moves and poses exactly as before.
- **Engine**: fixed, for every hit on a Platformer, the old call `knock(dir, speed, up, stun)` included (which still
  always lands and leaves no mercy, and now returns true). A hit was ignored, but for the flinch's pose, while the
  body hung from a ledge, pulled itself up, held a rope, hung under bars, clung to a wall or swung from a point: it
  now lets go and is thrown. A body charging a dash was let loose into a roll by a hit, and a rolling body rolled on
  as it flew: both now end, as do a trick and a chain of jumps. A hit rose about a fifth as high (4 px against 17)
  when the body's last jump had been held to its top and the jump button was up: it now rises the same every time
  (the agent edition has this fix too). A hit swimmer and a hit crawling body kept full control through the flinch:
  they now drift and slide until it is over.
- **Tools**: `tools/knock-test.mjs` (79 checks: the old call, a light hit and a hard one, the hits that miss, every
  hold and move a hit ends, where a thrown body lands (a ledge, water, a spring, a crumbling floor, ice, a conveyor,
  a wall, a low gap, a one-way platform), the reactions, the hands and the jumps beside it, the figure's poses, a
  run where every hit misses matching a run with none, and random input with random hits on a map with everything
  in it), run by `npm run test:knock` and by `npm test`. It needs no browser.
- **Docs**: `AI_GUIDE.md` and `API.md` describe the Platformer's hits.

## 0.128.0 (2026-12-12)

- **Animation**: the ground views' hero (`E.Mover`) takes a hit. `mover.knock(enemy)` shoves it away with a short
  hop and a flinch, about .3 s without control; `mover.knock(bomb, { down: true })` throws it flat on its back, it
  slides to a stop, lies there and gets up by itself (a jump press on the ground gets it up at once, and quicker).
  A hit ends what the body was doing (a climb, a glide, a dive, a trick, an action) and knocks a carried thing out
  of its hands; thrown off a ledge, at a wall or into water it falls as it ever does. `rigState()` carries the
  poses. Nothing changes for a game that never calls `knock`.
- **Engine**: `mover.knock(from, o)` returns true when the hit landed (`from`: who or what hit it, an angle, or
  `[dx, dy]`; `o`: `speed`, `up`, `stun`, `down`, `lie`, `mercy`, `turn`, `force`). `mover.invulnerable`
  is true while it is knocked, for the mercy time after (.6 s), and in a roll's safe part, so
  `if (!hero.invulnerable && touching) { hp--; hero.knock(enemy); }` is the whole of a game's hit code. New fields:
  `stun`, `downed`, `mercy`. A kit carries the hits only when its game calls `knock`.
- **Engine**: fixed: a Mover that came down in deep water lost its safe spot a moment later (`lastSafe` moved to
  the shore the water left it on), so a `respawn()` called a little late put it back at the water's edge, not
  where it last stood. `lastSafe` now stays put while `inHazard` is set.
- **Tools**: `tools/mover-knock-test.mjs` (94 checks: a light hit and a hard one, where each throws the body, the
  hits that miss, what a hit ends, where a thrown body lands, the figure's poses, a run where every hit misses
  matching a run with none, and random input with random hits on a map of roofs, pits and water), run by
  `npm run test:mover-knock` and by `npm test`. It needs no browser.
- **Docs**: `AI_GUIDE.md` and `API.md` describe the hits.

## 0.127.0 (2026-12-12)

- **Animation**: the ground views' hero (`E.Mover`) shows what it is doing besides moving: `new E.Mover({ lively:
  true })`, the Platformer's reactions for top-down, isometric and third-person games, with no change to how the
  body moves. Run head-on at a wall it leans in and shoves (`pushing`: the face); stopped at the very edge of a drop
  it sways and wheels its arms (`teetering`: the way to the drop); along a beam one cell wide it holds its arms out
  and tips as it goes (`balancing`); where it stops out of stamina it bends over, hands on knees, until most of its
  breath is back (`panting`); left alone it glances, stretches, taps a foot, sits down and dozes (`idle`, `fidget`,
  `fidgetWait`); a long fall flails (`falling`). `{ fidget: false }` leaves one out. Off unless asked for: every
  game runs as before.
- **Animation**: two new poses for any rig, in every view: `balance` (the arms out wide, tipping one way and the
  other) and `pant` (bent over from the hips, the hands on the knees, the back heaving).
- **Engine**: a kit carries the Mover's reactions only when its game asks for `lively`.
- **Tools**: `tools/mover-lively-test.mjs` (88 checks: each reaction and when it does not show, each one switched
  off by name, the figure's joints, the same run step for step with the reactions on and off, random runs) runs in
  Node with no browser, as `npm run test:mover-lively` and in `npm test`.
- **Docs**: API.md and AI_GUIDE.md describe `lively` for the Mover and the two poses.

## 0.126.1 (2026-12-12)

- **Engine**: the ground views' hero (`E.Mover`) holds up under a long random test. Found by it and fixed: a hop
  down a ledge could land in deep water or against a taller wall (it now lands where the map lets it stand, and
  over water it is a plain jump); a landing with the bank crossed in the last step, a climb down a wall into water
  and a hold let go at water level were not read as a hazard (`inHazard`), and a landing roll or a dodge could
  start there; a dodge called before the hero's first step rolled through walls; a hero that jumped on its first
  step had no `lastSafe` to come back to; a hold taken from past a wall face's end turned a corner into the wall;
  the map's edge could be held, turned onto and climbed, which put the hero and what it carried outside the map;
  and `map.collide` pushed an airborne body through a whole block when the block's near sides were water (fixed
  in the agent edition too).
- **Engine**: a roll a Mover plays by hand (`mover.play('roll', { dir, dist })`) now stops at the walls of the map
  the Mover steps on, as its dodge and landing roll do; `{ map: null }` is the roll that passes through. A bare
  `E.Action` roll with no map is unchanged.
- **Tools**: `tools/mover-sweep-test.mjs` (40 checks: hop downs, deep water, the last safe spot, taking hold of a
  wall, the map's push out of a wall in both editions, and 294,000 random steps on 14 maps with seven option sets at three step
  lengths that never leave the hero in a wall, off the map or unflagged in water). `tools/mover-roll-test.mjs` has
  25 checks. Both are in `npm test` and need no browser.
- **Docs**: API.md and AI_GUIDE.md say when `inHazard` is set and which rolls stop at walls.

## 0.126.0 (2026-12-12)

- **Animation**: the ground views' hero has hands. `new E.Mover({ grab: true })` gives the top-down, isometric and
  third-person body `take(thing)` (an `E.Body` in reach: a crate, a pot, a bomb; or another Mover, a stunned guard),
  which turns to the thing and lifts it over its head; it then carries it at a slower run, jumps with it, throws it
  with `toss()` (ahead, or `{ dir, speed, up }`, or `{ at: a spot or a body }` for the arc that comes down there, up
  onto a roof too), catches one flying past, and sets it down with `putDown()` or crouch. A fall that hurts, deep
  water, an action, a dive and `respawn()` make it let go. `holding`, `lifting` and `threw` say where it is; the
  thing has `heldBy`, `thrown` while it flies and `crashed` the one step its flight ends. Off by default: a body
  without it, or with empty hands, moves exactly as before. The rig has the poses (`hold`, `toss`) in every view.
- **Engine**: a roll no longer passes through walls. The Mover's dodge (`mover.dodge()`) and its landing roll moved
  the body in a straight line with no wall in their way: into and through a wall, off the map, out over deep water.
  They now stop at a wall, the map's edge and water and slide along them (a roll played by hand takes the map for
  that: `mover.play('roll', { dir, dist, map })`). In the open a roll is exactly what it was, and it still rolls off
  a ledge.
- **Engine**: an `E.Body` knows it is carried (`heldBy`: its own `update` leaves it in the hands) and reports the
  end of a throw (`crashed`). A kit keeps the new section (17f) only when its game writes or reads `grab` with a
  Mover.
- **Tools**: `tools/mover-grab-test.mjs` (70 checks: taking, carrying, throwing at a spot, setting down, letting go,
  a catch, a carried mover, an input, the figure's hands, random runs) and `tools/mover-roll-test.mjs` (23 checks: a
  roll at a wall, the map's edge, water, a slant, a ledge, a landing roll, and 8,340 dodges on random maps at three
  step lengths that never leave the body where it could not be). Both are in `npm test` and need no browser.
- **Docs**: API.md and AI_GUIDE.md say how to give the Mover hands, what the game does each step, and that a roll
  stops at walls.

## 0.125.0 (2026-12-12)

- **Animation**: the ground views' hero has the jump family. `new E.Mover({ acrobatics: true })` gives the top-down,
  isometric and third-person body the Platformer's moves by the same names: a jump on landing goes higher (a double,
  then at a run a triple with a somersault), crouch then jump at a run is the long jump, a jump out of a crouch is the
  backflip, a jump out of a turn is the turn flip, crouch in the air is the ground pound (`slammed`), `mover.dive()`
  throws it into a slide a jump rolls out of (a wall met head on: `bonked`), and a jump in the air at a wall is the
  wall kick, off the face and again off the wall across the way, up a shaft. `trick` and `jumpN` say which move it is
  in; `rigState()` carries the poses in every view. Off by default: a body without it moves exactly as before. With it
  on, a jump on the flat lands on its feet (the landing roll goes by how far below its take-off the body comes down).
- **Engine**: a kit keeps the new section (17e) only when its game writes or reads `acrobatics` with a Mover; it then
  brings the moves' poses with it, without the Platformer.
- **Tools**: `tools/mover-acrobatics-test.mjs` (in `npm test`, no browser): 60 checks of each move, each switched off
  by name, the glide, the ledge climb and the input's actions beside them, the figure's joints, and random runs on a
  map with walls, a shaft and deep water that keep the body over the ground and inside the map.
- **Docs**: API.md and AI_GUIDE.md say how to turn the moves on, which button each one is, and what to read.

## 0.124.0 (2026-12-12)

- **Animation**: the Platformer's hero can pick things up. `grab: true` gives it `take(thing)` (any box in reach: a
  crate, a bomb, a stunned enemy's body), which bends to the thing and lifts it over its head; it then carries it at a
  slower run, jumps with it, throws it with `toss()` (ahead, or straight up with up held, to catch again) and sets it
  down with `putDown()` or the down key. A ledge caught, a ladder, water and a knock make it let go. `holding`,
  `lifting` and `threw` say where it is; the thing has `heldBy` and `thrown`, and a thrown `E.Platformer` flies on its
  speed until it lands or meets a wall (`crashed`, that one step). Off by default: nothing changes for a body without
  it. The rig has the poses (`hold`, `toss`), with the hands on the thing whatever its size.
- **Tools**: `tools/grab-test.mjs` (in `npm test`, no browser): 57 checks of taking, carrying, throwing, setting down
  and letting go, a body thrown, the figure's hands, and a random run that keeps the books at every step. The traversal
  fixture films two scenes of it (`carry`, `toss`).
- **Docs**: API.md and AI_GUIDE.md say how to give the hero hands, and what the game still moves itself (the thing's
  fall and flight).

## 0.123.1 (2026-12-12)

- **Animation**: a rig asked for a move pose its kit left out (`crawl`, `swim`, `sit`, `dive`, `leap`, `teeter`,
  `stretch`, `flail`: the Platformer's section, 16c) now warns once, where it did nothing and said nothing.
- **Docs**: API.md and AI_GUIDE.md said any game could ask the rig for the reactions' poses; they are the Platformer's
  section's, so a kit without it has none of them. Both now say so.

## 0.123.0 (2026-12-12)

- **Engine**: `lively` for `E.Platformer` (`lively: true`, or `{ fidget: false }` to leave one out): reactions that
  show where the hero stands without changing how it moves. It leans on a wall it walks into (`pushing`), wheels its
  arms with half its feet over a drop (`teetering`), looks up while up is held standing still (`looking`), counts the
  seconds it is left alone (`idle`) and fidgets (`fidget`: `'glance'`, `'stretch'`, `'tap'`, then `'sit'` and `'doze'`
  where there is room; `fidgetWait` sets the start; any input wakes it), counts a fall (`falling`) and reports a hard
  landing (`landedHard`, the step it lands from a fall longer than `hardFall`), and with `wallJump` reports a wall
  slide (`wallSliding`). Off by default: a body without `lively` moves and reports exactly as before, and a lively
  body moves exactly as a plain one.
- **Animation**: the Humanoid's reactions, for any game: `push` and `wallslide` (the distance to the wall ahead of the
  body's middle: a braced lean with both hands on it; a slide with a hand and a foot on it), `teeter` (1 a drop ahead,
  -1 behind: a sway about the feet, arms wheeling), `look` (head back, a hand shading the eyes), `stretch: 0..1` (arms
  overhead, up on the toes), `tap` (a foot tapping), `sit` and `doze` (seated on the ground, feet planted; the head
  nods, the eyes close), `flail: 0..1` (arms up, legs pedalling in a long fall). A lively Platformer's `rigState()`
  sets them, squashes a landing by its fall, lands a long one in a crouch, and shows a wall jump as a kick off the
  wall where it showed a flinch.
- **Tools**: `tools/lively-test.mjs` (`npm run test:lively`; no browser, the engine in Node): each reaction's state
  and when it comes and goes, each one switched off by name, 12 pairs of bodies under the same random input (the
  lively one must move exactly as the plain one), the figure's joints through every pose (none under the ground), the
  same poses asked for by a game with no Platformer, and 12 runs of random input with every move on.
  `tools/fixtures/traversal.html` and `tools/traversal-test.mjs` film seven scenes of them (push, teeter, look, fidget,
  sit, fall, wall).
- **Docs**: API.md (the Platformer's `lively` and its states; the rig's reaction keys) and AI_GUIDE.md (what it gives
  a platformer's hero, and how a cutscene asks for the same poses).

## 0.122.0 (2026-12-12)

- **Engine**: acrobatics for `E.Platformer` (`acrobatics: true`, or `{ dive: false }` to leave one out), the jumps a
  run strings together, with no new button: the jump chain (a jump within .22 s of landing is higher: a double, then at
  a run a triple), the long jump (down then jump at a run: low and far), the backflip (down then jump standing still:
  high and backward), the turn flip (a jump out of a turn at speed), the ground pound (down in the air: it hangs, then
  drops fast; `slammed` the step it lands; a crumbling tile breaks at once; a jump as it recovers is higher) and the
  dive (the dash button, or down + dash on a body with a dash of its own: forward and flat into a belly slide half as
  tall, under a ceiling too low to stand under; a jump rolls out of it; a wall at speed is `bonked`). `trick` names the
  move under way, `jumpN` the jump of a chain, `skidding` a turn at speed; `chainBoost`, `longSpeed`, `diveSpeed`,
  `slamSpeed` and `slideGrip` tune them. Off by default: a body without `acrobatics` moves exactly as before.
- **Animation**: the Humanoid's flips: `flip` below 0 turns backward, `aerial: true` turns it about the body's middle
  in the air (no lift off a floor), `tuck: 0..1` sets how tight, `spin` twists it about its upright axis; and a pose
  for each new move through `rigState()`: a reach on the second jump, a tucked somersault on the third, the long jump's
  stretched leap, a backward flip, a twisting flip, the ground pound's tuck, seated drop and crouched landing, the
  dive's flat flight and belly slide, the roll out, and a skid's lean with planted feet. Cape and hair turn with a flip.
- **Engine**: a ladder grabbed with up and down held together no longer throws (the cell was looked up in the wrong
  box) or sinks the body 2 units into the floor: up wins, as it does while climbing. Both editions.
- **Tools**: `tools/acrobatics-test.mjs` (`npm run test:acrobatics`; no browser, the engine in Node): each move's
  states, heights and distances against a plain jump's, every move switched off by name, with a dash and with momentum,
  the figure's joints through every move, 15 runs of random input on a map with everything in it, and the ladder fix on
  both editions. `tools/fixtures/traversal.html` and `tools/traversal-test.mjs` film the six moves too (chain, long,
  backflip, turnflip, slam, dive); the fixture's crumble map had a row one tile short.
- **Docs**: API.md (the Platformer's acrobatics; the rig's `flip` below 0, `aerial`, `tuck`, `spin`) and AI_GUIDE.md
  (what each move is for, and the level shapes that ask for it).

## 0.121.3 (2026-12-12)

- **Docs**: `AGENTS.md`, the map for whoever changes the repository, an agent or a person: what is where, what to open
  for a task (a row for every doc in `docs/`), the shorthand and how to find each one (D76, F7.1, M3, section 10j),
  searching and diffs, what to do when main has moved, and the checks that need no browser. `CLAUDE.md` stays the rules
  and imports it (`@AGENTS.md`): where both files exist Claude Code reads only `CLAUDE.md`, and other agents load
  `AGENTS.md` by name (D141).
- **Tools**: `tools/map-check.mjs`, a quick check that always runs, beside version, syntax and doctrine
  (`tools/test-run.mjs`): every path and npm script that `AGENTS.md`, `CLAUDE.md` and `README.md` name exists, and every
  doc in `docs/` is on the map. No browser, no dependencies (D141).
- **Tools**: `.ignore` keeps what the build writes out of a search by ripgrep and the agent tools built on it (`dist/`,
  `examples/`, `index.html`, `vendor/`): `rg rotateView` answered with 15.6 MB of minified copies, and now with a few KB
  of sources; a built file or folder named in the command is still searched. `.gitattributes` makes `git diff`,
  `git show` and `git grep` say that a built or vendored file differs or matches without printing it, and GitHub folds
  them in a pull request (D141).
- **Tools**: the cloud session's hook (`.claude/hooks/session-start.sh`) says when the image has no Chromium where it
  looks, where it used to leave `CHROMIUM_PATH` unset without a word.
- **Docs**: the README opens with where to start (to play, to build a game on the engine, to change the repository, to
  know why) and its contents. Fixed in it: `dist/my-3d2dge.html` holds twenty-five slices (it said six), and `#crawler`
  is among the 3D deep links.
- **Docs**: the full `npm test` takes 51 to 53 minutes when last measured, at v0.121 (`CLAUDE.md` said about 40, the
  README about an hour); the manuals' budgets are the ones `tools/doctrine-check.mjs` holds (the card 22,000, the index
  64,000, the agent header 10,600) in the README, `DOCTRINE.md` and `docs/KITS.md`, which quoted older ones.

## 0.121.2 (2026-12-12)

- **Docs**: `docs/HANDOFF-MUSEUM.md` complete: M5's merge (`d22c460`) and main's full test after it in its Progress, so
  every part, M1 to M5, has its commit and its full test; its Status says so. The plan stays for its section 8, the
  owner's six questions.

## 0.121.1 (2026-12-12)

- **Emberdeep**: the Lantern Quarter's words are lines (M5; D140; `docs/HANDOFF-MUSEUM.md`): 66 of its own
  (`src/emberdeep/57-quarter.lines.json`, `quarter.*`, each with a note for its translator: the houses, the signs and
  plates, the uses' prompts, the panels' and the inbox's words and buttons, Copy a note's box, Wren) and the list's
  prose through its `labs.*` lines, read with the English as the fallback. In the play file 52in1 translates them:
  under its languages the quarter's panels and signs are in the player's, Emberdeep's own menus still English.
- **Tools**: the play file's head carries the quarter's lines (96,110 B of 120,000); its boot puts the root's lines
  block and 52in1's translations into Emberdeep's page as it writes it, and the build refuses a boot that spells a
  script's or the head's closing tag (it sits raw in the root's head). `tools/quarter-test.mjs` gains the words
  (group 7: every word of the quarter a line under `?lang=en-XA`).
- **Docs**: D140; Emberdeep's DESIGN.md (the quarter's words, its suite in Testing); the README; the plan marked done
  and folded in, staying for its section 8; `docs/HANDOFF-FINISH.md` lists it among the handoffs that go.

## 0.121.0 (2026-12-12)

- **Emberdeep**: the play file's home (M4; D139; `docs/HANDOFF-MUSEUM.md`): `index.html`'s root boots Emberdeep, its
  title the first paint, the address kept (`#town`, `#museum`, `#workshop`, `#board` for the inbox, `#at/<key>`, a
  page's way home `#<its id>`). In the play file only, the title adds EVERY PAGE (the list) and, while a note waits,
  TO CHECK · n LEFT (the Notice Board's inbox); Settings' All labs is now Every page (`?list` in the play file, the Labs
  page beside the game's own file). A boot that fails (no Emberdeep, a boot step that fails, its boot not ending in 30 s of the page's
  visible time, or no step in 3 s after it) falls back to the list, at the section the address named.
- **Emberdeep**: PLAY writes where he stood into the address (`#at/<key>`) before it leaves, so the browser's Back comes
  back to the panel; it carries the address's `?lang=` (as 52in1 passes it) into the page, and the page's way home puts
  it back. The Waystone Hall's old addresses still lead home: `#hall` the town, `#gate` Emberdeep's exhibit, `#board`
  and `#board/<slug>` the inbox and a note, `#wing/road` the museum, the other wings the Workshop.
- **Tools**: the play file's boot (`tools/play.mjs`, `@play-boot emberdeep`) writes Emberdeep's page over the root as
  it writes a pick: the runner and its parts go (`@play-raw`, `@play-run`, `@play-late`), the head 84 KB (was 110 KB),
  the file 196 KB smaller.
- **Tools**: the Waystone Hall retires: `src/front/` and `tools/front-test.mjs` deleted, the `front` suite out of
  `npm test` (`npm run test:quarter` in `test:front`'s place); `tools/quarter-test.mjs` gains the play file's home
  (group 6); `labs-test` and `replay-test` (cases 10 and 11) follow the new home.
- **Docs**: D139 (a line for each of D123 to D134 it supersedes); `CLAUDE.md`, the README, `DOCTRINE.md`'s one-tap row,
  Emberdeep's DESIGN.md; `docs/HANDOFF-FRONT.md` down to the five questions that outlived the hall,
  `docs/HANDOFF-FINISH.md` B1, B2 and Part C in line; the plan's Progress (M3: its merge and full test) and M4's
  as-built notes.

## 0.120.0 (2026-12-12)

- **Emberdeep**: the Workshop's stations (M3; `docs/HANDOFF-MUSEUM.md`): the labs, chosen by route as the hall chose them:
  the 2D kits the great anvil and its hearth (your swing near it strikes sparks), the 3D kits a door ajar on a 3D world's
  light (a floor of lines to the horizon, a cube turning), the Animation lab the mannequin taking a pose in turn, the
  Asset Lab a shelf of the store's samples round a turning crystal, the Mocap Lab a stage of glowing markers walking in
  place, a prototype a scaffold with its question. Every other kit stays folded into its edition's station: its panel
  opens there by its address (`#at/kits/<slug>`).
- **Emberdeep**: the Notice Board inside, before the Workshop's door: USE (Read) opens the inbox, the notes to check in
  pages, the untried bright; a note's panel: PLAY (it marks the note tried), its links, Mark tried or untried, Copy a
  note (its title, the build and its route; a box with the text selected where the clipboard refuses), All notes. The
  marks are the hall's own, so a note tried in the hall shows tried here. The Board glows amber, outside and in, while a
  note waits.
- **Emberdeep**: `#check` (the inbox), `#at/check/<slug>` (a note), `#at/kits/<slug>` (a folded kit at its host), and
  the stations' pages' ways home (`#2d`: the great anvil; `#3d`, `#asset-lab`, `#mocap-lab`).
- **Tools**: `tools/quarter-test.mjs` gains the Workshop (group 5).
- **Docs**: Emberdeep's DESIGN.md (the Workshop's stations, the inbox, the links); the plan's Progress (M2: its merge
  and full test) and M3's as-built notes.

## 0.119.0 (2026-12-12)

- **Emberdeep**: the Hall of the Road's exhibits (M2; `docs/HANDOFF-MUSEUM.md`): an exhibit for each entry of the list's
  road, in its order and numbered, round a winding carpet, each a plinth with a bronze plaque (its title over it as you
  near it) and a live diorama on game time: Scarfrunner's slice behind glass (the hills sliding, a runner hopping
  crates, his scarf streaming), Emberwell's sunken arena (a hero and two husks trading blows under one light, the
  engine's rigs and moves), the Perspective Lab's lens turning between iso, three-quarter and top-down, the Stress
  test's case filling with hundreds of monsters until its gauge hits red, Emberdeep's window onto the square (YOU ARE
  HERE); and the Waystone Hall's, the Rune Hall in miniature, history only (D137).
- **Emberdeep**: the exhibit panel: USE (View) at a plinth opens its plaque in full: the house and the list's section,
  the title, its number and when it was made, its words, PLAY and its links (the list's own addresses: the page's file
  standalone, the play file's routes in the play file), Back. Esc, a tap outside and Back close it; held upright it
  fills the width, on touch every button is a finger tall, on a phone held on its side the words stand beside the
  buttons; the arrows and a pad's d-pad move its focus.
- **Emberdeep**: Wren, the curator (D138): Ilsa's apprentice walks the road from piece to piece with her lantern,
  presents each, greets you as the town's people do, and on Talk tells the road a piece a talk, in its order.
- **Emberdeep**: the quarter's addresses: `#quarter` (the archway), `#at/<key>` (an exhibit, its panel open:
  `#at/line/emberwell`), `#<page id>` (a page's way home: before its exhibit, nothing open, the one its PLAY was
  pressed at first). Past five on the road, the rest stand in an annex through an arch in the hall's north wall.
- **Tools**: the build inlines the list's data in Emberdeep's page (`<!-- @labs-data -->`, 63.6 KB: each entry's key,
  words, play-file route and addresses, which the play file turns into its own routes); `tools/quarter-test.mjs` gains the museum and
  the routes (groups 3 and 4), `tools/replay-test.mjs` a session in the museum (case 12).
- **Docs**: Emberdeep's DESIGN.md (the exhibits, the panel, the links); the plan's Progress (M1: `7ff0001`, its full
  test) and M2's as-built notes; D137, D138, and D135's Later line (the core's two new lines).

## 0.118.1 (2026-12-12)

- **Docs**: the Vehicle Lab and the Track Lab, deleted in v0.117.0 (D134), leave what still waits on the owner:
  `docs/HANDOFF-FINISH.md` (B1, B2's D62 and Part C, its Progress saying where they went), `docs/HANDOFF-REVIEW.md`
  (part 1, and part 6's D62) and the front door's question 5 (`docs/HANDOFF-FRONT.md` section 8, and its copy in
  `src/front/DESIGN.md`'s Open questions: the way home is the starters' and Scarfrunner's).
- **Docs**: the README's Temporary labs hold none since v0.117.0; D62 gains a Later line: the owner had the Vehicle Lab
  removed, so B stands.

## 0.118.0 (2026-12-11)

- **Emberdeep**: Emberhold grows east: the Lantern Quarter (D136; `docs/HANDOFF-MUSEUM.md`, part M1). The town is 64
  cells wide, its east wall moved to x 63; where the old one stood, the archway's two gate pillars carry an arch over
  a lane of setts, a lamp either side. A path runs from the well to it, and the lane climbs, lamp after lamp, to a
  square on the north edge: the Hall of the Road (sandstone) and the Workshop (timber), taller than any cottage, their
  doors open and a named board over each, the Notice Board between them with lamps, a bench and flower boxes. Every
  townsperson's round stays in the old town, and a new game's intro says where the quarter is.
- **Emberdeep**: the houses you walk into (D135). ENTER at a door (its creak, a short fade) and you stand just inside:
  `ED.mode` stays `town` and `ED.L.inside` names the house, so there are no foes, the game saves, and the pause menu
  has no portal. The Hall of the Road: dark oak boards, a red runner to a banner of the road winding up to Emberdeep's
  ember, arched windows on the dusk, lanterns, candlesticks, a bookcase, benches, the curator's desk with its ledger.
  The Workshop: pine boards and sawdust, the bench under its tool rack, shelves, the iron stove glowing in its corner,
  barrels, crates and planks. No exhibits yet (M2, M3). Walk out through the door, or USE at it (Leave), and you are
  back on its step, facing out. The town's song plays on, muffled inside; a room fits a phone held upright and the
  HUD names the house. Links: `#museum`, `#workshop`.
- **Tools**: `tools/quarter-test.mjs`, in `npm test` after `front`: Emberhold's shape, six minutes of every
  townsperson's round inside the old 48 x 40, the archway and the lane walkable, each door's ENTER reached, the
  quarter's things each on a cell of its own, the same town built twice, every view; then each house in and out (by
  ENTER, by walking, by USE), its room, the save both ways, no foe, the muffled song, the pause menu without the
  portal, the routes and the intro's line.
- **Docs**: `src/emberdeep/DESIGN.md` gains the quarter and its houses; `docs/HANDOFF-MUSEUM.md`'s facts checked (five
  corrected), M1 written in as built, D135 and D136 logged, its Progress filled in.

## 0.117.1 (2026-12-11)

- **Docs**: `docs/HANDOFF-MUSEUM.md`, the plan for the owner's next step. Emberhold grows a Lantern Quarter of
  houses you walk into, open from the first step: the Hall of the Road (a museum of the games that led to Emberdeep,
  each a live diorama with a plaque and a PLAY) and the Workshop (the 2D kits, the 3D kits, the Animation lab, the
  Asset Lab, the Mocap Lab and the Notice Board). Then Emberdeep becomes the play file's home and the Waystone Hall
  retires, its rune pads with it. Five parts, M1 to M5, each with its tests; six questions for the owner, each with a
  default.

## 0.117.0 (2026-12-11)

- **Emberdeep**: the Waystone Hall tightened again (the owner's word, D134). The road's five stand in the Rune Hall,
  along its north wall: the Ember Gate before the road's door, its two banners either side, and two milestones either
  side of it, the oldest outermost; the road's sign at the row's west end. The Tools (the Asset Lab, the Mocap Lab)
  stand in the Forge behind its row. The road, the apse, the Vault and the Workshop stay, empty (their braziers and
  embers still there to find). The map names the road under its row, and the Hall by its south wall; the idle tour
  stops at the road's row and the Forge.
- **Emberdeep**: each of the six that stood as a pole or a bench is drawn as what its page is: Scarfrunner three
  sandstone platforms stepping up, a red scarf flying from the top one; Emberwell a stone well of fire, sparks rising;
  the Perspective Lab a box camera on a tripod; the Stress test a heap of crates and barrels, skulls at its foot, a red
  lamp blinking on top; the Asset Lab an open shelf of sample things; the Mocap Lab a capture stage, a camera on each
  corner post, a figure of glowing markers walking on it. Each is the engine's shapes as data (`E.SHAPES`), what moves
  on game time; a page the hall doesn't know keeps its pillar or bench.
- **Emberdeep**: the two one files are named for what they hold: 2D kits (All in one file) and 3D kits (3D in one
  file), on the anvil and the gate, their cards, the waystone and the list. The Forge's sign reads "The kits, 2D on
  the anvil and 3D through the gate, and the tools".
- **Engine**: the Vehicle Lab and the Track Lab are deleted (Temporary prototypes, D2; the owner's word, D134): D62
  stands (`world.vehicle` is the rolling body), and the Track Lab's track stays a question, not an engine part. The
  Temporary section is empty; a prototype added later stands in the Workshop, as before.
- **Tools**: `front-test` group 5 checks the stretched plan with a prototype (the Workshop's scaffold) and the Tools in
  the Forge, and the hall's own plan (the Forge's five, the road's five inside the Rune Hall, the Vault and the
  Workshop empty with no sign); groups 6, 12 and 16 read a used pad's call as the HUD's tip, where a scaffold's
  question was; group 18 the tour's stops (the road's row, the Forge); group 1 counts 8 data parts (the 3D engine the
  3D starter's alone); the pads' check leaves the Rune Hall up the empty road. `tools/build.mjs` and
  `tools/routes.json` drop the two labs.
- **Docs**: `src/front/DESIGN.md` (the rooms, the pieces, the empty wings), the README and `docs/ENGINE-3D.md` (the
  labs gone), `docs/HANDOFF-FINISH.md` (the owner's call on both), D134.

## 0.116.0 (2026-12-11)

- **Emberdeep**: the Waystone Hall's Forge holds one great anvil and one gate (the owner's word, D133): All in one file
  (the great anvil) and 3D in one file (the Far Gate, moved in from the Vault) side by side, the Animation lab's
  mannequin on the anvil's other side, and each starter kit folded into its edition's one file, whose own menu opens
  it. A kit's card still opens at its one file by `#at/<its key>` or a return to it, and a note on a kit hangs its !
  over the one file. The Vault stays, empty: no sign, no row in the waystone's directory, no name on the map, no stop
  on the idle tour (`#wing/vault` opens the wings, To check first). A return by a page's id (`#2d`, `#3d`) lands at
  its one file. A kit's own links (Road's modes, Metroidvania's Boss and Map, a racer's versus) are no longer in the
  hall: they are in Every page, one tap from the bar. The Forge's sign reads "Every starter kit in one file: 2D on the
  anvil, 3D through the gate", and All in one file's words say it holds every 2D game (they said eight).
- **Tools**: `front-test` group 5 checks the folding over the stretched list (every kit but the two one files and the
  mannequin folded, each at its host's place) and the old places when either one file, or both, is missing, and the
  hall's own Forge and empty Vault; group 7 the Forge by address (`#at/` a folded kit, `#2d`, `#3d`, `#wing/vault`);
  groups 6, 12 and 16 walk to, tap and read the Forge's three and a 3D kit's card in place of the anvils and rifts;
  group 17's pad reaches every station with a place, and its no-scroll check reads the Forge's page as its three;
  group 18 checks the tour's stops (`__front.toys.idle.stops`); `replay-test` case 10 opens the great anvil's card.
- **Docs**: `src/front/DESIGN.md` (the kits folded into their one files, the empty Vault, a page id's return, a
  folded kit's links in the list), the README's line on the hall, D133.

## 0.115.3 (2026-12-10)

- **Docs**: `docs/HANDOFF-FRONT.md`'s Progress is current: A8 landed in v0.115.1 (`17a72ac`); the full `npm test` after it
  passed 31 of 32 suites, `front`'s group 13 failing once, fixed forward in v0.115.2 (`004d416`); then all 32 suites
  passed, one at a time, in 74 min 36 s. A1 to A8 are merged; section 8 waits on the owner.

## 0.115.2 (2026-12-10)

- **Tools**: `front-test` group 13's `force(40)` check holds the page lit by a forced 5 ms first, so on any machine
  `force(40)` turns the lights off within 2 s with the median exactly 40. Main's full test after v0.115.1 failed it
  once: a busy machine's real frames (30 ms and more) stepped the lights down with a real cost, 34.7 ms, the median.

## 0.115.1 (2026-12-10)

- **Docs**: `docs/HANDOFF-FRONT.md` folded in: its status says done (A1 to A8, v0.109.0 to v0.115.1; the Waystone Hall
  the play file's home since v0.113.0), Progress gives A7's commit and main's full test after A7 (all 32 suites passed
  in 77 min 38 s), the decisions' Landed in lines checked (D123 to D132), and what cites the plan listed for when it
  goes; it stays while section 8 waits on the owner. `docs/HANDOFF-FINISH.md` names it in B1's front door (section 8's
  ten questions), Part C and the handoffs that go before it, and B2's row gains D130's and D132's amendments.

## 0.115.0 (2026-12-10)

- **Emberdeep**: the Waystone Hall keeps `?lang` on every way out: the bar's Play Emberdeep (from the first paint) and,
  under `?lang`, the list view's own links join a card's Play, its links, Open and record and the Continues. A return
  by All labs from a page left at a station or by Play Emberdeep comes back in its language, the corner's words
  included, put back before the game is made; a later visit with no `?lang` and no return is in the browser's
  language. Under a language the bar's words change once when the hall starts (logged under D132).
- **Tools**: `front-test` group 16 checks the hall under en-XA on a desktop (the prompts, a scaffold's question, a
  pad's call, the embers' count, the directory, a wing's page) and that every line id the hall asks for is in the
  file, with its English the line's own; group 7 checks the en-XA round trip from `#at/line/emberwell`, every way out
  under `?lang=de` (all 192 list links among them) and that a record no return reads is forgotten.
- **Docs**: `src/front/DESIGN.md`, the Waystone Hall's contract: its files, rooms and stations, the address, the
  opening, cards, toys, devices, words, handles, replay, budgets (and what to do when the head is full), traps, open
  questions and engine gaps; every `src/front` comment cites it. The README's Try it names the hall; `CLAUDE.md` names
  the front door and its syntax check; `docs/FEEDBACK-LOG.md` logs the hall's 20 engine gaps as F10, counted by theme;
  D132 amended (the bar's words under a language). `docs/HANDOFF-FRONT.md`'s facts checked against v0.114.0 and
  corrected, A7's calls written in, the final budgets in 4.8, section 8's proposed defaults standing (no answer yet),
  A6's commit and main's full test after A6 in Progress.

## 0.114.0 (2026-12-10)

- **Emberdeep**: the Waystone Hall's toys. Three training dummies by the Hall's south wall: SWING (J, □, the touch
  row's SWING) plays Emberdeep's kata as an `E.Combo` chain, one press a step (slash, backslash, spin, thrust), with
  `hitFx`'s sparks and hit-stop, a clang and the dummies' wobble; a swing turns him to the nearest dummy, and the
  thrust's finisher knocks all three where it lands.
- **Emberdeep**: six cold braziers to LIGHT (`front:braziers`) and seven embers to find (`front:embers`, the HUD's
  "Embers 3/7"); the Gate's fire grows with each, roars when all six burn and flares at the seventh ember, with the
  Wanderer's fist pump. A load that finds them done plays neither again.
- **Emberdeep**: six rune pads round the circle and RESET: VIEW, TURN, WEATHER, LAMP, FILTER and SLOW each change the
  running engine for the visit and show the call that did it ("Ran game.weather = { kind: 'rain' }"); RESET and
  leaving the Rune Hall put everything back.
- **Emberdeep**: idle: after 8 s without input the Wanderer runs the kata in the air, after 30 s the camera tours the
  wings once; never under reduced motion, and any input ends it. Ilsa's last line comes as the last rune flares, once
  the card or inbox over it closes. The stations' rings are drawn (they never showed: a colour read as `#rrggbbaa`).
- **Tools**: `front-test` group 18 drives every toy through `__front.toys` by stepped time: the kata's hits and the
  rig's swing, the braziers, the embers, every pad's effect and tip, RESET, leaving the Rune Hall, idle and its
  absence under reduced motion, storage blocked, the toys clear of every station's mark, the same state at 60 and
  120 Hz; group 8 the last rune's flare under a card and the inbox; group 10 the copies of Emberdeep's dummy and
  kata; `replay-test`'s case 10 replays a pad and the kata exactly.
- **Docs**: `docs/HANDOFF-FRONT.md`'s facts checked against v0.113.0 and corrected (53 points, 48 confirmed); A6's
  calls written in where they were made; section 9 gains engine gaps 12 to 17; 4.8's budgets at A6; A5's commit and
  main's full test after A5 in Progress.

## 0.113.0 (2026-12-10)

- **Emberdeep**: the flip (D123): the play file's root, `index.html` with no hash, opens the Waystone Hall, with the
  Gate's opening on a first visit and the iris after; `index.html#list` shows the Labs list over the hall and
  `index.html?list` is the plain list with no engine, as before. A carried page's All labs (`?#<page id>`) lands at its
  station with its card open, and a page opened from the list comes back to the list.
- **Emberdeep**: the bar holds still when the hall starts: from the first paint its To check link counts the notes
  left in the hall's own words, from the same tried marks, so no button moves under a finger on a phone. With the logo
  up on a window wider than 640 px, Ilsa's line comes up from the foot, clear of it.
- **Tools**: `front-test` group 3 checks the root runs the hall, `#list` its list scene, and the bar's To check tapped
  at phone size before the hall has run (the inbox once it runs, no opening, no fallback), and the bar's words and
  boxes the same before and after the hall starts at 390x844 and 1920x1080; group 7 checks a carried page's All labs
  arrives at its station with its card open, storage blocked too, and Back from a page opened at `#list`; group 14
  checks Ilsa's line at the foot while the logo shows and the logo's release; `replay-test`'s case 10 records at
  `index.html?record=1`.
- **Docs**: D132: `DOCTRINE.md`'s one-tap rule now says every page is two taps from the home's first paint, To check
  and the list one; D123 landed and D87 superseded in part; README, the template's head comment, `src/front`'s header
  and `docs/HANDOFF-FINISH.md` (B1's front door to try on a phone and a TV, B2's row for D123 to D132) name the hall as
  the home; `docs/HANDOFF-FRONT.md`'s facts checked against v0.112.0 and corrected, A5's calls written in, A4's commit
  and main's full test after A4 in Progress.

## 0.112.0 (2026-12-10)

- **Emberdeep**: the Waystone Hall's wings dressed, dark: the Animation lab's mannequin on its anvil, a seeded
  `E.Humanoid` taking a pose in turn on game time; each wing's sign with its line beneath its name, south of the
  Forge's and the Workshop's doors so its words stand clear of Ilsa and the Board; a small sign on each scaffold, its
  question the HUD's tip while the Wanderer stands on its ring; the far walls standing in both views.
- **Emberdeep**: the hall's map (M, the pause menu's Map): the wings' names and a **!** for each page with a note still
  to try, beside its words on a window wider than tall; a click on a place carries him there and opens its card, on the
  floor walks him there; on a phone a tap opens the directory at the nearest wing. A minimap on a desktop and a TV
  (none under a coarse pointer), and by a place a prompt naming USE's key or button in the engine's glyph.
- **Emberdeep**: a note's card gains Copy a note (its title, the build and the route; where the clipboard is missing
  or refuses, and always in a recorded or replayed session, a selected read-only box) and Open and record (the route
  with `record=1` before its `#`, the card saying to save the session there before coming back). A 3D page's card says
  what the browser lacks (WebGL 2, WebAssembly with SIMD, import maps) and never stops Play.
- **Emberdeep**: the phone pass: an upright phone at zoom 1 (D130 amended), the bar hidden over the hall's screens, a
  scaffold's tip under the bar, every target at least 44 px. The TV pass: the hall's screens in two columns on a wide
  window, none scrolling at 1920x1080 or 1280x800 but a long note's card, whose words the right stick scrolls; the bar
  at ten-foot size and dimmed after a pad input; one highlight, the gold moving with the focus; the Shell's paper
  opaque, so nothing in the world shows through.
- **Tools**: `front-test` groups 5 (the Annex a test makes, drawn; the signs' words clear), 6 (the map's markers as
  handed to it, a pick, Copy a note four ways and in a session, Open and record, the 3D notice), 12 (every target at
  390x844, the tip under the bar), 15 (the slow link's first paint and frame, the frame cost on a phone, a desktop and
  a TV) and 17 (a stubbed pad at 1920x1080: every station through the waystone, no screen scrolling, the right stick on
  a long card, the bar's size and dimming); group 10 checks the Emberdeep menu words a card copies; `replay-test`'s
  case 11 replays Copy a note recorded where the clipboard refuses; `tools/test-run.mjs` runs the front suite when
  Emberdeep's menu or developer tools change.
- **Docs**: `docs/HANDOFF-FRONT.md`'s facts checked against v0.111.0 and corrected; A4's calls written in where they
  were made; section 9 gains five engine gaps the hall met; 4.8's budgets at A4; A3's commit and main's full test after
  A3 in Progress.

## 0.111.0 (2026-12-09)

- **Emberdeep**: the Waystone Hall takes Emberdeep's look, dark: the title room's pillars (wall type 2) and four
  braziers, banners in the heroes' colours, moss beside the old walls, embers and ash, the Ember Gate (posts and lintel
  of pillar stone, a sheet of fire), the logo and the version label below the bar on Emberdeep's dark band; every
  value copied from Emberdeep's sources with its file and line, and checked against them (`src/front/05-look.js`).
- **Emberdeep**: the hall's lights (D131): the braziers, the rune light and the Gate lit over an ambient of .58,
  none on a coarse pointer (a phone's floor bakes their glow instead), and a step-down that turns them off for the
  visit when the median frame costs more than 30 ms over 2 s; it only draws, so the game's state is the same either way
  (`__front.budget`).
- **Emberdeep**: the Ember Gate's card: a Continue for each hero with a save ("Continue as Codex, level 3 · Depth 2
  reached"), landing in that hero's town at its level; then Begin the descent and Emberdeep's own links. It reads
  Emberdeep's saves the way Emberdeep does (a corrupt one shows no Continue) and never writes them.
- **Emberdeep**: the opening (D130): a first visit of a version starts on the Ember Gate, holds while the page is
  parsed, pans 2.4 s down the road at a fixed zoom, and the Wanderer drops onto the rune circle as Emberdeep's
  `dropIn` makes it (dust, a ring, the thud, Land_Three_Point with Mocap, the crouch without). A key the hall binds, a
  click, a tap, Escape, the bar's links or a zoom end it at once; a later visit gets an iris; reduced motion cuts;
  returns and `#gate`, `#board` and `#wing/` never play it (`__front.opening`).
- **Emberdeep**: sound: Emberdeep's portal, clang, thud and chime and its title song (passed as its own song, at its
  bpm of 70), nothing until the first key, click or tap; the portal on leaving and on the waystone, the song in the
  hall and not in the list view.
- **Emberdeep**: Ilsa, drawn as Emberhold draws her (circlet, lantern, guard step), stands by the waystone: TALK by
  her; a first line, a return line that counts the notes left, and a line once every note is tried (`__front.ilsa`).
- **Emberdeep**: the runes, one per note round the circle, lit as notes are tried; the last one lit flares (sparks
  from their own `E.rng`, the chime, Victory Fist Pump with Mocap), never on a load that finds them all lit.
- **Tools**: `front-test` groups 9 (the Gate, with saves Emberdeep makes), 10 (drift: every copied value against
  Emberdeep's sources and live), 13 (the lights' rule, the step-down, the same `stateHash`) and 14 (the opening, its
  skips and ends, no sound before a gesture, the footer); group 8 the runes and the flare; `replay-test`'s case 10
  replays the opening; `tools/test-run.mjs` runs the front suite when Emberdeep's town or character menu changes.
- **Docs**: `docs/HANDOFF-FRONT.md`'s facts checked against v0.110.0 and corrected for A3 (3.1, 3.4, 3.5, 3.7 to 3.10,
  4.5, 4.6, 4.8, section 5's groups 8 to 14, section 10's traps), A3's calls written in; D130 and D131 logged; A2's
  commit in Progress.

## 0.110.0 (2026-12-09)

- **Emberdeep**: the Waystone Hall's stations, dark: a station for every entry of `src/labs.json`, placed by `plan()`
  (`src/front/10-plan.js`): the road and the Ember Gate, the Forge's anvils and great anvil, the Vault's rifts and Far
  Gate, the Workshop's benches, and an Annex sized to fit what is left, so a new kit, note or section needs no edit. A
  click or a tap walks the Wanderer there (round what stands in the way); USE, a click or a tap on a ring opens its card.
- **Emberdeep**: a station's card (`E.Shell`): its words as lines, Play (the list's own anchor) and its links; the
  waystone's directory (T, △, TRAVEL, the pause menu's Directory) carries him to any station with a swirl, and opens
  again at the wing used last.
- **Emberdeep**: the Notice Board's inbox (C, L1, the bar's To check, `#board`), six notes a page, opened at the next
  note to try. Play, then Back, marks the note tried (D129: a hash of its words, stamped with the version) and opens the
  next note's card with Play focused; Mark tried and Mark untried; the bar's count and the stations' ! marks follow,
  across tabs too. With storage blocked the hall says a mark lasts until another page opens.
- **Emberdeep**: the hall's addresses: `#at/<section>/<slug>`, `#gate`, `#board`, `#board/<slug>`, `#wing/<section>`
  and `#<page id>`; leaving writes the address to come back to (it replaces `#hall`), a return's address settles so a
  reload marks nothing again, an address the hall doesn't know puts him on the rune circle with a toast, and a return
  by the back-forward cache comes back unpaused. The list view's pad scrolls and follows.
- **Tools**: `front-test` groups 5 to 8, 11, 12 and 16 (the plan stretched to 178 entries, walks and cards, leave and
  return with storage blocked and by the real back-forward cache, the inbox loop from the start and from the middle,
  the keys, touch at phone size, every id the hall asks for a line, en-XA on every inbox page); `replay-test`'s case 10
  takes the waystone to a Forge anvil, opens and closes its card, and walks; `src/labs.json`'s `$about` names `key`.
- **Docs**: `docs/HANDOFF-FRONT.md`'s facts checked against the code for A2 and corrected (3.4, 3.6, 4.5, A2's list,
  section 5's groups 5 to 8 and 16, `tools/play.mjs`'s lines); D129 logged; A1's commit in Progress.

## 0.109.0 (2026-12-09)

- **Tools**: the play file (`index.html`) can run a home of its own at its root (D124): its parts, the engine (the
  pages' own shared copy: one engine in the file) and the Waystone Hall (`src/front`), run there only, never on a
  `?play=` page, by a runner that falls back to the list for good if either throws or the hall draws no whole frame
  in 3 s of its visible time (a background tab's time not counted, nor the list view's); a part's error goes to the runner, never
  to the engine's error panel or the console; the motion capture runs late, and one of its parts that throws only
  warns. `window.__play` gains `part`, `run`, `fail`, `hall`, `lists` and `late`.
- **Tools**: `tools/build.mjs` runs the play step last (D125), with new directives (`@play-boot list|hall`,
  `@play-lines`, `@play-raw`, `@play-splash`, `@play-run`, `@play-late`), which the Labs page's build strips: it stays
  byte for byte. It fails past three budgets (`LIMITS` in `tools/play.mjs`: the head 120,000 B, the file 15,204,352 B,
  the hall's part 196,608 B) and prints each, with its 9 `data-part` elements.
- **Tools**: `tools/lines.mjs` `labsLines` turns `src/labs.json`'s prose into `labs.*` lines (322 ids) in the play
  file's head, with the hall's own and the engine's (D126); the HTML list stays English.
- **Tools**: a page the play file carries comes home to `?#<its id>` (D127): the arena's All labs to `?#arena`.
- **Tools**: `tools/replay.mjs` replays a session recorded at the play file's root on v0.109.0 or later on the play
  file itself (D128); an older one at `/` still on Emberdeep.
- **Tools**: a new suite, `front` (`npm run test:front`, `tools/front-test.mjs`): the play file's shape and budgets,
  the pages it carries untouched by the hall, the dark launch, and the fallback (a hall that throws, never draws, or
  throws in its first draw, at once or once the list view it started in is left; one opened in a background tab, its
  timers stopped; one started at `#list`; Every page tapped while the file loads; a late part that throws). `labs-test` checks the root loads nothing from outside the
  file and `?list` runs no engine; `replay-test`'s case 10 replays a walk in the hall. 32 suites with the build.
- **Emberdeep**: the Waystone Hall's first room, dark (D123): at `index.html#hall` the Wanderer walks the Rune Hall
  (the stress test's floor and wall), past a sign whose words are a line of the list's; a bar keeps To check, Every
  page and Play Emberdeep one tap away. Every page (or L, or `#list`) shows the list in place, at its top, any menu
  closed, the bar above it saying Back to the hall (or Escape). The root is still the list until A5 of `docs/HANDOFF-FRONT.md`.
- **Docs**: `docs/HANDOFF-FRONT.md`'s facts checked against the code for A1 and corrected; D123 to D128 logged.

## 0.108.12 (2026-12-08)

- **Docs**: `docs/HANDOFF-FRONT.md`, the plan to replace the play file's home (the Labs list at `index.html`'s root)
  with the Waystone Hall: Emberdeep's Rune Hall running live on the engine, every page of `src/labs.json` a station to
  walk to, the Ember Gate reading Emberdeep's save, To check one tap from the first paint, and the list kept at `#list`
  and `?list`. Eight parts, v0.109.0 to v0.115.1, with no engine change: launched dark at `#hall`, the wings, the map
  and the phone and TV passes before the flip (A5), which one word switches on in its own pull request; the owner's
  questions in its section 8.

## 0.108.11 (2026-11-20)

- **Docs**: `docs/HANDOFF-FINISH.md`'s Progress is current: A4 landed in v0.108.10 (`f5788d1`), and the full `npm test`
  passed after it (all 30 suites, one at a time, in 57 min 47 s). Part A is merged; Part B is the owner's.

## 0.108.10 (2026-11-20)

A4 of `docs/HANDOFF-FINISH.md`: the CMU takes the ledger picked. 4 of the 30 are imported, 1 skipped; the other 25 wait, because importing them would re-cut 32 of the set's first 60 clips.

- **Mocap**: the CMU set's clips 61 to 64: Devil (a monster acted by a person, hunched and clawing), Salsa_Loop, Charleston_Loop and Breaststroke_Loop, each checked on a contact sheet (the salsa's loop given a 1.5 s least cycle, its first a 0.5 s near-still sway). The first 60 clips and their sources are unchanged, byte for byte. The backstroke (126_01) is skipped: it fits its capture too loosely (45 mm on average, past the set's 40), as its ledger's `loose` flag said.
- **Mocap**: the other 25 picks wait. The importer stands each subject on the floor its picked takes stand on, so a take for a subject the set already has moves that floor and re-cuts its clips: importing all 30 re-cut 32 of the first 60 (some by hundreds in a leg's angles; a get-up lost a key pose). Their ledger notes say so, still `pick`; drafts of all 30 (stretches, loops, descriptions, checked on contact sheets) are in A4's pull request.
- **Docs**: `docs/MOCAP.md` (65 moments: a devil, dances, swimming; the floor rule and what it means for a subject's new takes), `README.md` and `AI_GUIDE.md` (64). `src/mocap/catalogs/cmu-takes.tsv`: the four used, their notes cleared; the backstroke `skip:` and why; the 25 noted why they wait.

## 0.108.9 (2026-11-19)

A3b of `docs/HANDOFF-FINISH.md`: `docs/HANDOFF-LOOK.md` carried out, and the feedback log's "The look's remainder" taken up.

- **Docs**: the API card's look target and the guide's Visual craft gain two lines: small units (tactics, strategy, a crowd) read apart where they overlap (rigs through `r.actor`, each outlined; sprites with `{ outline: true }`, which a sprite lacks by default; a palette for each side: the TACTICS slice), and open ground is dressed like a room (stripes or a texture, rows of trees and props past its edges, a backdrop over its horizon: the KART slice). No engine change: the kits already do both; what builders lacked was the rule.
- **Docs**: `docs/FEEDBACK-LOG.md`: the theme and its point F7.2 taken up in v0.108.9. `docs/HANDOFF-LOOK.md` goes, its one phase done (its text: `git show 99edafa:docs/HANDOFF-LOOK.md`). `docs/HANDOFF-FINISH.md`: A3b done.

## 0.108.8 (2026-11-19)

A3 of `docs/HANDOFF-FINISH.md`: the trimming pass D98 put off. Every kit grew 14,000 to 35,000 tokens since v0.104.1 (where D98 made the budgets soft), most of it the controls standard every kit's game plays to: the core's input and Shell (11,044 to 12,461 tokens minified) and the dualsense module (5,878), which the kit diet can't leave out. What could go went; 28 of the 33 kits stay past (D122).

- **Tools**: a kit's API card leaves out its pieces on a part its engine leaves out (the kit diet): `**TileMap**` and the heights' rule, `**PlatformMap**`, `**Platformer**`, `**Body**`, `**Mover**`, `**Bullets**`, `**Blob**`, and the items for tweens and scripts, paths, weather and GPU lighting, each only where that kit's engine has no such part; one line in their place names them and says `API.md` has them (`CARD_PARTS` in `tools/build.mjs`). 1,118 to 3,052 tokens a kit; the engine, the games and the rest of the card are as they were.
- **Docs**: D122: the card's pieces, and why the kits, the API card (22,379 of 22,000) and the index (65,860 of 64,000) stay past their soft budgets (D98: none raised). On the owner's reading list: every 2D kit keeps the platform map (6,900 tokens) only for its title screen's floor.
- **Docs**: `README.md`'s sizes, measured again (cl100k, at v0.108.8): the play file about 14 MB; the handoff package ~11 MB (its zip ~4 MB); the agent edition ~121k; the 2D kits ~201k-284k, the 3D ~259k-339k (no longer sized for a 200k context: the controls standard took 28 past their budgets); the compact edition ~965k and the complete one ~1,162k, past a 1M context.
- **Docs**: `docs/HANDOFF-FINISH.md`: A3 done; D122 and the editions' sizes on the owner's reading list.
- **Tools**: `phone-test`'s army box selection judges each unit where it stood in the step that selected (the strategy module's input wrapped for the check): the crowd jostles on after it, and on a page slow to answer the measure 250 ms later found 1 of 58 past the box's edge in a full run.

## 0.108.7 (2026-11-19)

A2 of `docs/HANDOFF-FINISH.md`: the controls standard's leftover that needs no play test (`docs/HANDOFF-CONTROLS.md` part 3, its second line; D117's costs).

- **Engine**: a tall toast on a narrow screen with touch buttons stays on the screen and off every button where no card can lie under it (D121). What takes no taps gives way first, then the toast's size: the prompt sinks under the toast while it's up (in the compact way the toast stands in the prompt's place too, over it and the tip); then the toast is set tight (less padding, its title 13 px and its lines 11 px), measured on its hidden copy; then it stands no taller than its room, 64 px or more, its last lines faded under its title. With every touch button shown, the top HUD and the prompt up and toasts of one to six lines, on eight phones held either way in the 2D kits and 3D SHOOTER: 15 cases past the top or on Menu before (3D SHOOTER's toast up to 57 px off the top), none after; 11 resolved by the prompt sinking, 3 set tight as well, 1 capped (3D SHOOTER on its side at 568x320 with the top HUD and six lines: its title and five lines show). Nothing changes where D117's ways already keep the toast and the prompt on the screen.
- **Tools**: `phone-test` checks a tall toast with no card on metroidvania and stealth on their side at 568x320 (the top HUD up, four lines and six), and kit3d 3D SHOOTER's ten buttons at 320x568, 568x320 and 640x360 (six lines): the toast on the screen and off every button, the prompt on the screen or under the toast.
- **Docs**: `docs/CONTROLS.md` (Touch: nothing over a button) says so; `docs/HANDOFF-CONTROLS.md` part 3's second line goes; D121; `docs/HANDOFF-FINISH.md`: A2 done, D121 on the owner's reading list.

## 0.108.6 (2026-11-19)

A1 of `docs/HANDOFF-FINISH.md`: the feedback log's overdue row, reached and taken up by no plan since v0.84.1.

- **Docs**: `docs/HANDOFF-LOOK.md`, the plan that takes up "The look's remainder" (small figures that merge when they overlap, empty fields: F4.2, F6.2, reached by F7.2 in v0.84.1) and decides again from the code and screenshots of today: the kits don't show either point (TACTICS' units are outlined rigs with their own palettes; KART's fields have stripes, trees, mountains and a sky), and F7's runs had no kit to start from; what builders lack is the rule, so the card's look target and the guide's Visual craft gain two lines (small units; open ground), no engine change. Carried out after A3 (A3b).
- **Docs**: `docs/FEEDBACK-LOG.md`: the row says which plan takes it up and what it decided. `docs/HANDOFF-FINISH.md`: A0's and A1's lines go, A3b added, Progress filled in (A0: v0.108.5, `86cb008`).

## 0.108.5 (2026-11-19)

The baseline of `docs/HANDOFF-FINISH.md` (A0): the full `npm test` at v0.108.4 on the owner's machine failed three suites; each is fixed forward here.

- **Engine**: the music sounds on a device that lags. `game.audio` holds the music to what is heard (the output's timestamp), which on a device with a long output latency comes that much behind the audio's clock, so each note is scheduled that much earlier; past about 150 ms (a Bluetooth headset; WSL's sound device, at 408 ms) every note was already past when the scheduler reached it and was skipped, and the music fell silent after its first notes. It now looks that much further ahead (the lag it reads, up to 2 s); where the device doesn't lag, nothing changes.
- **Tools**: the audio suite's 5b forces a device's lag (0, then 400 ms) and counts the music's notes: 14 and 0 before the fix, 14 and 14 after, on any machine.
- **Tools**: kit3d's and `phone-test`'s checks leave full screen before turning the phone to another size (`turnTo`; the window set back to normal where it stays in full screen a moment after the page left it). Chromium 153 can't resize a window in full screen, and under Playwright a kit can be full screen when a check turns it: every `page.evaluate` counts as a tap (`navigator.userActivation`), so `_autoFull` asks when the game starts, and is granted (a 3D kit every time; a 2D kit as the timing falls). The game is right; a real phone asks at a tap.
- **Tools**: `phone-test`'s stick checks steer for the game's time, not the wall's: the five drags (kart, blaster, sky, zero, special) hold the stick until the game itself has run the drag's 0.9 s, and special's arena reads the kart's speed until it backs up past -20, or 2.5 s of the game's time. On a machine busy with other work the game ran a third of real time and zero's turn fell short (0.27 of 0.3); and the arena's reverse comes about 1.7 s of game time after the pull (braking stops the kart in .65 s, which then waits a second before backing up), which twelve tenths of the wall's time reached only where the page answered slowly enough (-42 alone, -6 in a full run).

## 0.108.4 (2026-11-19)

- **Docs**: `docs/HANDOFF-FINISH.md`, the plan to finish what is open at v0.108.3, from a survey of the repository: an agent's part now (the baseline run, the feedback log's overdue row, the kits' tall toasts, the trimming pass D98 put off with every kit's count, the 30 CMU takes the ledger picked), the owner's in one list (the play tests, the Vehicle and Track Labs, every call made without them from D55 to D119, the plan that replaces co-op), and what each of the owner's answers turns into.

## 0.108.3 (2026-11-19)

- **Docs**: `docs/HANDOFF-COOP.md` is deleted: the co-op plan (up to four players in Emberdeep, each free to go anywhere; on hold since 2026-10-16, none of its phases started, its questions to the owner unanswered) is scrapped in favor of another plan, on the owner's word. Its text: `git show b2cc5a1:docs/HANDOFF-COOP.md`. `docs/KITS.md`'s out-of-scope line for online play says so.

## 0.108.2 (2026-11-19)

Two fixes to how the engine reads a press: under a finger a tap is its own finger's, as Emberdeep's has been since v0.108.0, so a tap made with two thumbs on the glass counts; and a key, button or click pressed during a hit-stop is no longer lost.

- **Engine**: `input.clicked()`: a tap is its own finger's. Each pointer is followed by its own id from its press to its lift, under v0.108.0's rule: a finger's tap lifts never having strayed 12 CSS px from where it landed (past it, none though it comes back), a mouse's click lifts within 12 px of where it pressed. Where the engine kept one press for every pointer, the stick's thumb landing or lifting during a tap, another finger landing, or a finger on a touch button let go took the tap away (two-thumb play: the kits' taps that walk, shoot, turn a piece, pick a row); now none of them does. The stick's thumb, steering, is never a tap; a finger that lands on the stick's half and lifts unmoved still is (a menu's row there, a cell tapped there, the puzzle's turn). `input.layoutDevice` holds for the latest press that can still be a tap, each followed by its own pointer: another finger lifting no longer lets it go (D119).
- **Engine**: a key, pad button or click pressed or let go during a hit-stop (`game.freeze`: input ticks, the scene's `update` waits) is no longer lost: `pressed()`, `released()` and `clicked()` report it once, on the first step after the hit-stop, for every player (both editions). The pause, the Shell and `'input'` hooks, which saw it in its own step, don't see it again; a scene change in between drops it (D120).
- **Emberdeep**: in a fight, Esc or Options to pause and the bag, skills and tree keys take the first press, even one that falls in a hit-stop; its own latch for the pointer's click (UI.late, D115) is gone, the engine's covers it.
- **Tools**: `phone-test` 28 (`taps`): real touches on the platformer, held either way: a tap on the right half counts in every order the stick's thumb lands, steers and lifts around it and while a finger on JUMP lifts; the stick's thumb steered and brought back is no tap; a finger lifted unmoved on the stick's half is one. It fails on v0.108.0.
- **Tools**: the contract test checks, on both editions, that a key pressed and let go during a 0.4 s hit-stop is pressed and released once on the first step after it (a click and player 2's press on the full engine), and that a scene change drops it.
- **Docs**: `API.md`, `docs/CONTROLS.md` and `docs/CONTROLS-TOUCH.md` say the engine's tap is its own finger's (D119).
- **Docs**: API.md's `freeze(s)`, AI_GUIDE.md's loop, `docs/CONTROLS-TOUCH.md` (a tap in a hit-stop: the engine keeps it) and the decisions log (D120; D115's latch superseded) say so.

## 0.108.1 (2026-11-18)

- **Tools**: `ed-controls-test`'s town conversation gives the world's clock up to 5 s to move on after the travel, where it gave it 150 ms after 0.7 s: a machine busy with other work failed it in two full runs though nothing held the world (it passed alone each time, and with three cores kept busy); a held world still fails it.

## 0.108.0 (2026-11-17)

The controls standard, its last gaps: Emberdeep held upright on any phone at a thumb's size, its words in the normal font on a TV, and a DualSense's extras that work inside 52in1; then what the final review found: under a finger every target acts on a tap, never as it lands, the engine's own menus a thumb's size, the kits upright clear of the stick's half, and every end menu swiped away.

- **Engine**: `dualsense`: inside 52in1 (`window.AIHubSettings`) the module drives the DualSense through the hub's own channel, `hub.dualsense` (the light bar, the adaptive triggers in its resist, weapon and vibrate, the gyro in degrees a second, the touchpad's fingers, the controller's speaker) and `hub.openMicrophone()`, and never opens it over WebHID; each row unlocks only while 52in1's Settings allow that extra (the hub's player lights stay its seat's), and a change to them over a game reaches it at once (D107). The gyro is read only while gyro aim is on, so the hub's own Motion aim keeps the stick until then.
- **Engine**: `dualsense`: a Permissions Policy feature the browser does not know (Chrome's `speaker-selection`) no longer locks its row: the browser's own answer decides, so the controller's speaker works in Chrome on a page of its own.
- **Engine**: `dualsense`: the gyro's drift is learned on each axis only from a held reading the aim's dead zone holds (under 1.5 degrees a second: near the drift learned after half a second, further after 2.5 s, one that moves the aim only after 15 s) and kept within a degree a second, on 52in1's channel and over WebHID alike (the DualSense's firmware already takes the gyro's bias out, leaving a few tenths): a slow aiming turn, a long slow track and a turn begun as the controller connects move the aim instead of becoming drift, nothing has to be given back, and a healthy controller at rest never creeps (D114, D118); its Microphone and Controller speaker rows say "Open the game again to use it" when 52in1 allowed the microphone after the game was opened (`AIHubSettings.micLater`); the controller's speaker plays at 52in1's Sound effects volume too, as the game's other sounds; the microphone turned on, off and on while it opens leaves no stream behind; `clear()` gives the light bar back to 52in1's glow whatever its Settings are now; on a page of its own a locked row says to play the game in 52in1 with a DualSense connected there (52in1 is where it is allowed).
- **Engine**: `E.session.stream(name, value)`: a value a module reads from outside the page's events is kept in a recorded session when it changes and given back, read by read, in its replay. The `dualsense` module's readings go through it, so a session recorded with a DualSense (over WebHID or inside 52in1) replays exactly.
- **Engine**: `r.marker(x, y, z, { font: 'normal' })`: a marker's label in the normal font, for a sofa (the tiny one by default, as before).
- **Emberdeep**: held upright on a phone too short or too narrow for the stack (smaller than about 390 × 844; Cobb's keeps it down to 375 × 667), the bag, Cobb's, Harrow's, Seren's and the stash are pages under a row of thumb-tall tabs (GEAR, BAG, CHARACTER; BUY, BUY BACK, GAMBLE, BAG; ANVIL, BAG; ALTAR, ENCHANT or BAG; the four stash tabs and BAG): every cell, slot, tab and button is at least 44 CSS px on every phone from 320 × 454 to 430 × 932, where it shrank to 30 px or fell back to the landscape layout's 12 to 18 px cells. A tap on a tab, a flick sideways, L1 R1 or Tab turn the pages; a flick past the last page backs out a layer, then closes; a bag taller than its page scrolls with a drag, the wheel or the focus; an item's pop-up sells, stores, takes and sends it to the anvil or the altar across pages. Taller phones keep the stack, unchanged.
- **Emberdeep**: held on its side, a phone too small for the loot panels' landscape layout at a thumb (under about 844 × 390) shows them in pages too, laid out for a short, wide screen: the page tabs down a rail at the right under the touch bar's Back; GEAR with the slots in two rows of five beside the doll; the bag in ten columns; Cobb's stock under his portrait; the anvil and the altar beside their three services. Every cell, slot, tab and button is 44 or 45 CSS px at every size from 568 × 320 to 932 × 430, where it was 20 to 39. A page turned mid-drag lets the item go (never on the ground). The bag's character sheet on its side has thumb-tall lines; the pause menu's rows are a thumb tall there, in two columns where one won't fit; the Skills list narrows so its ASSIGN buttons keep a thumb.
- **Emberdeep**: every target a thumb presses is at least 44 CSS px on every phone held either way (a sweep of every screen at 12 sizes, 732 states): the title menu on its side in two columns either side of the hero; the waystone's depths a thumb tall, scrolled by a drag, chosen as the finger lifts; Settings and Controls with thumb-sized page tabs, choices, sliders and switches whose whole row turns them (touch screens only: a TV, a desktop and a pad see them as before); the gallery's reel tabs. In the passive tree a tap near several stars opens a list of them, a row each, so no star is out of a finger's reach. Loot labels on the ground are no longer tapped under a finger (they stack 9 px apart): walking takes loot, and USE offers Pick up for what walking won't take.
- **Emberdeep**: on touch the loot panels' buttons, tabs, gamble parcels and pop-ups act when the finger lifts where it pressed, and a flick sideways is never a press, however fast: one that begins on REFORGE or a parcel turns the page or backs out and pays nothing; one that begins on an item drops it only where it ends on a worn slot, the counter, the anvil or a stash tab, and otherwise lets it go where it was (never on the ground).
- **Emberdeep**: held upright, the skill bar and the points chip each take a thumb (44 CSS px) of their own: the chip sits above the bar's target, where its own covered 17 px of it, and on touch the interaction prompt and the quick notices stand above the chip's target, so a flick that sweeps a notice away never opens Skills.
- **Emberdeep**: on a TV (a window 1,600 px wide and more) every word a player reads is in the normal font: the slot keys under the HUD's slots, the bag's stats two to a line, the shops' footers (hints that don't fit dropped from the end), the shopkeepers' titles, the rune tier tab, the Skills panel's keys, tags and costs, elite names, the items' ground labels, the town's name tags and speech, the kill streak, Dan's and Codex's meters, the title screen, the gallery and the Wardens' ALARM. A line too long is worded shorter (8.3K for 8348, 455K for 455,512; the tooltip gives it whole), and the title's legend breaks between its key-and-action groups. The gallery's keys line stands clear of the screen's edge. Off a TV every screen is pixel for pixel as before.
- **Engine**: by touch, `E.Menu`'s rows and `E.Dialog`'s choices are a thumb's size (44 CSS px each way), held either way: a menu stays on the screen, the rows that fit below its place show (at least three), a list too long for the screen scrolls under a finger, and a tap is read against the rows as drawn. The reference editions' title menu works the same way. A pad, the keys and a mouse see them as before.
- **Engine**: the Shell's Settings and Controls tabs and its sliders are 44 px tall by touch (they were 40 and 30).
- **Engine**: an open `E.Dialog` builds its pages again when the player picks up another device, so a `{key:action}` in it follows; a line may be a function (`() => E.t(id)`), called again then (both editions; the adventure kit's elder and Pip use it).
- **Engine**: inside 52in1 a game's music follows the hub's Music volume and every other sound its Sound effects volume, times the game's own volumes, again as they change (both editions; Emberdeep's too).
- **Engine**: `E.Input.THIRDPERSON` crouches on C (and ○) alone: Ctrl beside WASD closed the tab on Ctrl+W (the stealth kit). The RTS keeps Ctrl and a digit for its groups and, on a page of its own, asks before the page goes while a match runs (D112).
- **Engine**: the kits held upright: a row of four or five touch buttons goes in two columns in the corner, clear of the move stick's half (3D ACTION, HORROR, FLIGHT, CRAWLER, STEALTH, ROGUELIKE, METROIDVANIA; the starters' `touchColumns`), so a left thumb set down at the bottom-left steers instead of pressing LOCK, BLOCK or MAP; on its side, at a desk and on a TV nothing changes (D113).
- **Engine**: the shared GAME OVER and COURSE CLEAR, POINT-AND-CLICK's THE END and the TACTICS and RTS end menus go back to the title on ○, Backspace and a sideways swipe, as every other kit's result menu, once they have shown .4 s (a dodge mashed as the run ends is no answer); Esc too on the GAME OVER (Options opens the standard menu there) and on the TACTICS and RTS end menus.
- **Emberdeep**: under a finger every button, row, tab and the skill-point line acts on a tap, as the finger lifts where it pressed, whatever was used last (`UI.tap`, by the engine's own tap): a flick in any direction no longer saves and quits from the pause menu, descends from the waystone, pays for a gamble or a service, or opens Skills from the notices; a mouse still acts as its button goes down (D110).
- **Emberdeep**: under a finger the passive tree's ALLOCATE, TAKE BACK and CLOSE, a crowd's list and the Skills page's RANK UP act as the finger lifts where it pressed, and a press on one pans the tree: a drag or a flick begun on ALLOCATE buys nothing, the flick that takes the Skills panel away pays for no rank, and a pan begun on the chosen star buys nothing even in a frame hitch (D111).
- **Emberdeep**: the gallery picks a reel as the finger lifts on its name, so a flick begun on the reels' band turns the entry and never the reel; on a TV the entry's title stands clear of its description.
- **Emberdeep**: opening the tree's totals lets a crowd's list go, and a list brought up with them open keeps clear of them; a finger held on a loot label shows a finger's hint (WALK OVER IT TO PICK IT UP), not CLICK TO PICK UP, and no tooltip while it steers the stick.
- **Emberdeep**: on its side a flick from the bag beside the stash's rail turns the page instead of storing the item in a tab (a slow drag still stores it); on a short phone the panels' tabs stand beside Back (in two columns where need be) and SORT under the bag, so no tab runs past the panel or the screen; the Skills panel's slot row ends before the touch bar's Back.
- **Emberdeep**: Harrow's SALVAGE + ESSENCE and the item line on Seren's altar are worded shorter where a narrow column would run them into the price or past the altar, and the bag's "no legendary powers yet" note is left out where it would run into the footer.
- **Engine**: a finger's tap after the keys, a pad or a mouse answers what it pressed on: the new `input.layoutDevice` (both editions) holds the device a layout is drawn for while a press is down on the canvas and for the step that reads its tap, and E.Menu's rows, E.Dialog's choices, the starters' FamilyMenu, the click module's panel and the Shell's tabs and sliders size themselves by it, growing to a thumb's after the tap instead of under the finger (kart's BACK picked VS, Morwen's A WHALE answered A HARBOUR); a modal E.Dialog keeps its box where it was drawn while a press is down (D116).
- **Engine**: a flick that begins on the move stick's half backs out of an E.Menu with `onCancel` and swipes away a modal E.Dialog wherever the game read no steer from the stick (`input.move()`, `input.drag()`) from a quarter of a second before it landed, so GAME OVER and the kits' result menus swipe away from either half; in play the flick is the stick's as before, and `input.swipe()` never reports it (D116).
- **Engine**: `input.layoutDevice` holds only for a press that can still be a tap, on the screen it landed on: it lets go once the press moves past a tap's reach (12 CSS px) or another finger takes the tap, and on a new scene or Shell screen, and a press on a zone never holds; so after the keys a thumb resting on the stick no longer keeps GAME OVER's rows (19.5 CSS px) or the Shell's tabs and sliders (40 and 30) small while it rests, and a tap, a slow one too, still answers what it pressed on (D116).
- **Engine**: a finger that moves past a tap's reach before it lifts is no tap, even if it comes back, as on a phone, and a mouse's press holds the layout until it lets go (both editions), so the hold and the tap agree: after the keys a first tap that crept past 12 px and back had picked the row above the one pressed (kart's BACK picked VS). A pan or a stick steer that ends near where it began no longer clicks what lies there; a mouse's click is unchanged (D116).
- **Engine**: a box that play goes on under (`E.Dialog` with `modal: false`) is never held under a press: sports' radio keeps clear of PASS, SHOOT and LOB as they come back at a kickoff, where it sat under them after every goal while a finger rested on the screen.
- **Engine**: E.Shell: while touch buttons are on the screen, its pieces at the bottom (a narrow screen's toast, the prompt, the tip, the tutorial card, the minimap, the key strip) stand above them, all of them, those that come and go too (nothing moves as a fight's BLOCK pops up), or beside them where a short screen on its side has no room above, which is the screen's and the buttons' call alone; and above one another where they meet (the toast over the card and the minimap or beside them, the prompt over the key strip), so a toast no longer sits over BLOCK and ROLL in stealth's fight and a finger on the card's × or the minimap takes it. The minimap is no taller than the room under the status column (D117).
- **Engine**: E.Shell: nothing a finger takes moves as the toast and the prompt come and go: their places are kept while they're away, and a toast of more lines stands in the way a line's would (a two-line toast had tipped every piece beside the buttons and back on a phone 640 wide on its side); where a tall toast would still stand past the top or over Menu, the tutorial card lies under it, in its place, until it goes. The tap that takes the toast away takes nothing else. Without touch buttons every piece stands where it always did (a desk's, a TV's and a pad's screens as before) (D117).
- **Emberdeep**: under a finger a tap is its own finger's, followed by its pointer from its press to its lift and judged by what it pressed and where that finger lifted: the first tap after a mouse or a pad acts again where the layout grows a finger's size under it (the HUD's skill slots, the loot panels' tabs and buttons, Skills, the tree), the steering thumb landing or lifting no longer loses a tap on the SKILL BAR or the points chip, and a finger's first tap on an item after the mouse chooses it (its actions pop up) as every finger's does (D115).
- **Emberdeep**: a tap or a click on the HUD, a panel or a gallery reel that falls in a hit-stop is kept for the first step in play instead of lost; the waystone's list scrolls under a finger with the touch buttons hidden too, and a short drag on it scrolls and descends nowhere (a press moved more than 6 px is a drag, never a tap); a finger resting on a panel as the window loses focus takes its hover with it, so no tooltip stays up after it lifts.
- **Tools**: `ed-controls-test` plays the `dualsense` module against a stand-in for 52in1's companion (each row locked and opened by its Settings, the light bar and the triggers in the hub's words, the gyro unread while gyro aim is off, the microphone opened only once allowed, a touchpad flick, never WebHID), and `test-run` runs it when the module changes; `replay-test` case 9 records a touchpad flick inside the stand-in and replays it with no hub.
- **Tools**: `tools/ed-syntax.mjs` (the syntax check `npm run test:changed` and `character:check` run) also reads Emberdeep's joined script with acorn for names used but declared in no scope around them, as ESLint's `no-undef` does, and fails with each one's file and line: the two lines of the bag and the forge that kept locals of the function they were moved out of (`cols * CS`, `x + pad`) passed the syntax check and every suite, and threw a ReferenceError each time they ran. The globals the game may read are listed in the tool; `--dir` checks another copy of `src/emberdeep`.
- **Docs**: `docs/CONTROLS.md`: 52in1's channel for the DualSense, and Emberdeep's pages held upright; D107 and D108 in `docs/DECISIONS.md`.
- **Tools**: `phone-test` 25 checks that `E.Menu`'s rows, a dialog's choices, the reference edition's title and the Shell's tabs and sliders are at least 44 CSS px held either way, and that sky's long menu scrolls to BACK under a finger; 26 that stealth, roguelike and metroidvania upright have their buttons in two columns right of the middle with a left thumb that steers, and that GAME OVER and the rts end menu leave on a swipe (not one in GAME OVER's first moment). `kit3d-test` checks four or more 3D touch buttons in two columns upright and 3D GAME OVER's swipe. `standard-test` checks that an open dialog's keys follow the device, that no preset puts Ctrl beside WASD, and the RTS's leave guard; `audio-test` 7 checks 52in1's volumes.
- **Tools**: `ed-syntax`: in strict code a function declared in a block belongs to that block alone, so a call to a block-private helper from outside it is reported; `ed-controls-test` checks that a slow gyro turn inside 52in1 moves the aim and nothing creeps after it.
- **Tools**: `ed-controls-test` checks a finger's tap after a mouse and after a pad, with the stick's thumb lifting or landing during it, in a hit-stop, the waystone dragged a short way with the touch buttons hidden (it scrolls and stays in town) and a finger on a bag item as the focus goes; `phone-test` 25 taps after the keys on kart's BACK, the reference title's POINT-AND-CLICK and Morwen's A WHALE, and a touch laptop's first touch on a dialog's choice; 26 a real finger's flick from the stick's half on GAME OVER (begun on RETRY's row) and kart's results, both orientations, and none in play.
- **Docs**: `docs/CONTROLS.md`: the Ctrl rule for every genre (rule 1), the engine's thumb-sized menus, 52in1's volumes, two columns upright and the end menus (rule 7), and a genre table as the kits play (Tab or R for the metroidvania's map, a drag pans in strategy and two fingers zoom, the grid crawler's keys); `src/emberdeep/DESIGN.md`: every target acts on a tap; D110 to D116 in `docs/DECISIONS.md`; `docs/CONTROLS.md` and API.md name `input.layoutDevice` and the stick's half's flick; DESIGN.md says a tap is its own finger's.
- **Tools**: `phone-test` 25: after the keys, a thumb resting still on the stick as GAME OVER comes (with no Shell before it) and, in a page of its own, as Settings open, each screen a thumb's size; a thumb moved past a tap's reach on GAME OVER lets the rows grow; a slow tap on TITLE on the stick's half picks it; a finger that creeps past a tap's reach on kart's BACK and back picks nothing. `phone-test` 21: sports' radio clear of the buttons at a kickoff, with a thumb on the stick or a finger resting on the pitch. `standard-test`, both editions: `input.layoutDevice` holds under a tap and lets go on a drag and on a new scene, a finger dragged away and back is no tap, and a mouse's press holds the layout until it lifts and its click comes.
- **Docs**: `docs/CONTROLS.md`, API.md and the agent edition's header: `input.layoutDevice` holds only for a press that can still be a tap, on the screen it landed on; a finger past a tap's reach is no tap even if it comes back; a mouse's press holds until it lifts; a box play goes on under keeps clear of the buttons.
- **Tools**: `phone-test`'s bands: the toast, the prompt, the tip and the card against the touch buttons and one another, held either way, with stealth's map as the minimap, real fingers on the card's × and the minimap, everything up at once, a laptop's touch screen, a toast of two lines and a long one coming and going at 640 × 360, six lines upright at 320 × 568 and four on its side with the card and the minimap; `kit3d-test`: the 3D kits' bottom pieces against one another and the top HUD, and 3D ACTION upright with six lines.
- **Tools**: `ed-controls-test`'s gyro: a slow turn on a table and a steady turn as the controller connects move the aim all the way and nothing runs back, a healthy controller's own drift is learned on a table and in a hand, a worn controller's 1.2 with pans against it and laid down after creeps no further, and a turn that eases in gives at least 0.7 of the turn; each fails with the gyro silent.
- **Docs**: `docs/CONTROLS.md`'s "Touch: nothing over a button" row; D117 and D118 in `docs/DECISIONS.md`; `docs/HANDOFF-CONTROLS.md`: the owner's play test on a real DualSense, phone and TV, and the calls to read; `docs/CONTROLS-PLAYBOOK.md` with `CONTROLS-TOUCH.md`, `CONTROLS-PAD.md` and `CONTROLS-TV.md`: what the pass taught, for an agent bringing another game to the standard (the order of work, what it cost and how to spend less, the pitfalls by device, the checks and the tools to reuse).

## 0.107.1 (2026-11-18)

- **Emberdeep**: the pause menu opened mid-talk (Esc, or the touch bar's Menu, while Pip or anyone talks) draws over the talk box, which waits dimmed under it: its lower rows (PASSIVES, TOWN PORTAL, SAVE AND QUIT on a phone on its side; FULL SCREEN and SAVE AND QUIT on a desktop), which took taps and clicks, no longer hide under the box. Any modal panel does the same; with none up the talk draws over the notices and tooltips as before.

## 0.107.0 (2026-11-16)

The controls standard: every game plays to one standard for its controls and interface (`docs/CONTROLS.md`, the owner's words): a DualSense on a TV first, the keyboard and mouse native, prompts that follow the device, a DualSense's extras, and touch as an add-on with swipes, context buttons and simple assists.

- **Engine**: prompts in PlayStation symbols by default: `input.label()` gives ✕ ○ □ △ L1 R1 L2 R2 Create Options Touchpad, and Settings, Controls, Controller, Button symbols offers Xbox's (A B X Y) instead; the pixel font draws ✕ ○ □ △ in their colours, the Shell a controller's buttons as chips. `Pad17` is the DualSense's touchpad click; `Pad16` (PS) never reaches a game, and Create arrives a quarter of a second late, so the 52in1 hub's Create + Options chord reaches the game as nothing. Both editions.
- **Engine**: the Shell for ten feet: it grows with the window (about twice a laptop's size on a TV; `tv: false` keeps 14 px); Settings is a tab a group and Controls a tab a device (keyboard and mouse, controller, touch), turned by L1 R1, Q E, a click or a tap; the focused row's help under the list; the buttons that work the screen along its bottom; the mouse over a button moves the focus; a toast goes at a tap or a swipe, the tutorial card at a swipe.
- **Engine**: touch: `input.swipe()` (a one-finger flick, never the move stick's finger): E.Dialog skips its text and closes (a question goes to its last page), E.Menu cancels sideways, `game.note` goes; `input.swipeOn(el, fn)` for a game's own HTML. `input.assist` (touch, with Settings, Touch, Touch assists on) gates every touch assist; `E.assist.aim` and `E.assist.nearest` for aim assist and auto-attack. Touch layouts: `touchButtons(actions, { layout: 'diamond' | 'grid' | 'arc', slide })` (a scene's `touch: { buttons, layout, slide }`), a pressed button shown.
- **Engine**: the pad's cursor (`input.padCursor`, a scene's `cursor: true`): the left stick moves `pointer()`, ✕ clicks there, the engine draws it; `setPointer`, `cursorSnap`. `input.label(a, device, { short: true })`, `input.bound(a, device)`, `input.moveLabel()` and `{key:move}`, `E.lang.keys(text)`, `input.pinches`, `game.cornerArea({ pinned: true })`, `game.hitFx(..., { rumble: input })`, a touch prompt from its button's `touchSet` label, `audio.sfx(name, { bus })`.
- **Engine**: new module `dualsense` (`engine/modules/dualsense.js`, the full engine only): `E.DualSense.attach(game, { light, triggers, gyro, speaker, mic })`: the light bar, the player lights, adaptive triggers (resist, weapon, pulse), gyro aim, the touchpad's fingers and swipes, the controller's speaker and the microphone, each a row on the Controls screen's Controller tab. It never asks for a permission: a DualSense, the speaker and the microphone work only where the player already allowed them (52in1's Settings), and their rows are locked until then (D102).
- **Engine**: from the pass's review: the pad cursor's ✕ that picks a menu's entry, is pressed while paused or is taken by `consumeAll()` clicks nothing when it is let go; the hub's Create + Options pressed in one poll is its chord; touch buttons a game sets itself stay through a title; `{key:move}` and the Shell's tab chips name keys as the keyboard's layout prints them (ZQSD, A E on an AZERTY); a toast takes a finger, a mouse clicks through it; a setting's help shows on a tap; the Touch tab only where a finger can reach it; an open screen redraws for a new device; E.Dialog's choice moves only for a mouse that moves; Create binds on its first press; `Settings.define()` again keeps the player's choice (both editions); `input.pinching`.
- **Engine**: touch rows: an arc's circle widens so its buttons never overlap; a row too long for the screen wraps upward, filling from the corner; the buttons that come and go go first in a row (touchSet's manual and `docs/CONTROLS.md` say so, and every kit does).
- **Engine**: the pad's cursor and a free camera run on the player's own time, so a sim stopped at timeScale 0 has both; input's clock keeps game time, the player's own only at a stop (D105); `zoomBy(k, at)`: a trigger's zoom about the middle; the pad's cursor clicks the Shell's minimap and shows through it.
- **Engine**: the 3D engine: where the page may not lock the mouse, its clicks attack and fire; `camera.aim()` with the right stick where it turns the camera aims ahead.
- **Engine**: `dualsense`: the gyro's scale (raw counts, about 16.4 a degree a second: gyro aim was 64 times too weak); the first report takes the light bar over from the firmware's blue, over Bluetooth too; a hidden or closed page frees the triggers; Light bar off shows the controller's own blue.
- **Engine**: the kits to the controls standard (each kit's header says how it plays on a pad, keys and mouse, and touch; every touch assist is gated on `input.assist`, so a pad and a keyboard play as before; each carries the `dualsense` module, its light bar showing a state and its triggers pushing back where they mean something, and rumbles on any pad):
- **Engine**: ADVENTURE: its own keys (J or a left click swings toward the pointer, E talks, C or R3 the camera; J no longer talks); a click on a villager talks; on touch a swing by itself at a foe in reach and a turn to the nearest; the speech bubble names the talk key; the area name and the end box swipe away.
- **Engine**: PLATFORMER: dash on R1, the unused skill key gone (its V double-fired with the view key); Vale's dialog no longer skipped by the jump button; the ribbons wrap in the normal font and swipe away.
- **Engine**: METROIDVANIA: the mouse aims eight ways; the map on the touchpad too, its key split beside its own S and B cells; FIRE beside a foe lashes only on touch with assists (a LASH button without them); the map, banners and room name swipe away; the save beam shows in every language (it compared English text).
- **Engine**: STEALTH: its own keys (dodge Q, L or R1; M is the shell's mute again); a click strikes toward the pointer; on touch BLOCK and ROLL appear only in a fight, CROUCH and JUMP read LET GO, STAND or LEAP where they do, a full tilt sprints and a chasing guard is struck by itself (a calm one never); the results screen leaves on back or a swipe (it froze once closed).
- **Engine**: BRAWLER: □ punch, △ kick, ○ sweep, ✕ jump; player 2's join line from the device's own keys; on touch a diamond layout, a turn to the nearest foe and the punch string by itself at a foe in reach (PUNCH reads GRAB in a clinch).
- **Engine**: FIGHTING: the shared keyboard's halves as 2 x 2 blocks of punches over kicks; R1 R2 the heavies; the mouse moves player 1's cursor on the select screen; training's frame data in the 5x7 font; on touch a sliding 2 x 2 grid, HP reads THROW in range, and with assists a motion's corner diagonal may be skipped (236 reads as 26). `fight.js`: each player's own pad shakes.
- **Engine**: SPORTS: switch on Q and L1, ○ lobs; the join screen is a menu; the score and results in the 5x7 font; on touch an arc with PASS in the corner, PASS reads TACKLE and SHOOT reads SWITCH without the ball; upright the camera starts wider; a pass pressed at the whistle is no longer a REMATCH.
- **Engine**: POINT-AND-CLICK: playable to THE END on a pad (a cursor that snaps to hotspots, ✕ the default verb, □ look, △ every verb, L1 R1 the next thing); SCUMM's verb keys (G P U O L S C T Y); the button under the pointer lights and names itself; upright the room is drawn at 2x and scrolls with Pip; with assists a tap near a hotspot takes it. `click.js`: the press that turns the hero's line no longer also acts in the room.
- **Engine**: SHOOTER: auto-fire only on touch with assists (a FIRE button without them); BOMB only while bombs remain, stage 2's power named; the continue, initials and table no longer eaten by the drag steering. `arcade.js`: the continue declines on ○ or a flick (after half a second), the initials turn by a flick and follow the pointer, a flick wakes the attract mode.
- **Engine**: BLASTER: a right click fires missiles; each stage's card says its controls for the device; on touch with assists missiles fire at three locks and a tap snaps onto a foe within 24 px; the banners skip by a flick; the cursor twice the size on a wide screen.
- **Engine**: ARCADE: one help line from the device's own labels; the classic look on the touchpad too; the mouse picks a cabinet; on touch the maze turns by a flick, formation follows a thumb 1:1, the rocks' stick points the ship, and with assists formation and rocks fire when a shot would hit.
- **Engine**: PINBALL: left and right click flip; ✕ starts (the old prompt named Options, which pauses); the right stick pulled down is an analog plunger; L2 R2 a flipper's click; a touchpad flick or a flick up nudges; the display beside the table where the margin fits.
- **Engine**: KART: R2 or ✕ gas, L2 or □ brake, R1 drift, L1 item; the item's key under its slot; on touch DRIFT only once the race is on, ITEM named for the item and used by itself when it would hit (`race.wantsItem`), the throttle held by itself only with assists (a GAS button without).
- **Engine**: ROAD: analog gas and brake (a light L2 brakes without a drift); FIRE for striker and cotton; the radio's songs by hover, a swipe or the touchpad; on touch NITRO only while usable, PUNCH only with a rider beside, and with assists a rider punched and a foe in line shot by themselves.
- **Engine**: ZERO: boost on R1 and Shift, a brake on touch; the Grand Prix points in their own column; BOOST shows only when it can fire.
- **Engine**: SPECIAL: separate JUMP, FIRE and GAS, each shown where it acts; with assists the arena kart fires at a rival dead ahead and the fort at a crawler in sight; wider portrait cameras.
- **Engine**: SKY: gas on R2, ✕ and Shift, analog throttle, climb and air brake; ACT named CHUTE, LAND or FIRE where it acts; with assists the helicopter turns onto a turret and fires when a missile would hit; the kit's missing `exit()`.
- **Engine**: TACTICS: its own keys (Tab the next hero, 1-5 the commands, Esc steps back out of a move or a target, a right click goes back); L2 R2 zoom, the right stick and the screen's edges look about; the help from the device's own labels; on touch a pan no longer walks the map cursor, BACK and SKIP buttons, swipes for the banner and the message.
- **Engine**: RTS: on a pad a cursor (✕ select and box, □ order, L1 every one of a kind, R1 army, the d-pad the panel's commands, L2 R2 zoom); no key does two things (Space alert only, Z X the panel); Period the idle worker; Esc puts away a plan before it pauses; the hovered unit ringed; on touch an ALERT button, a wider tap, and an idle worker sent to the mine by itself. `strategy.js`: the `kind` action, the hover ring.
- **Engine**: SIM: Esc, P and Options pause again (Space stops time: `freeze`); , and . the speed, O the crowds overlay (it had no way in); on a pad a cursor that lays a path held and moved; a hint line names each shortcut; the ride card one thing a line; with assists a ride's plan slides to the nearest spot it fits.
- **Engine**: ARTILLERY: the left stick walks and aims (after a rebind too), the wheel changes weapon, R2 resists as the shot charges; with assists a tap-to-walk hops a step it would stall at.
- **Engine**: PUZZLE: ↑ X W K rotate, Z J rotate back, Space drops, C or Shift holds; a click no longer rotates; on a pad ○ rotates, ✕ □ back, △ holds, ↑ drops; on touch a tap on the field's left or right half rotates either way, upright HOLD and NEXT beside the field and the scores under it; the stats in the normal font.
- **Engine**: RHYTHM: its own keys (J and K no longer pick and back out); lanes listed face button first; calibration's back keeps the old offset (it saved the new one after eight taps); on touch the lanes spread and the zones run between them, and with assists the windows are wider.
- **Engine**: RPG: battle's commands by hover, a click at the screen's middle no longer picks Defend, AUTO on R, Esc leaves aiming before it pauses; the journey's menu on Tab, I, △ or a right click, a click on the ground walks there and on a person talks; the Status card one member at a time in the normal font (`rpg.card(..., { big: true })`); with assists a command with one target takes it.
- **Engine**: ROGUELIKE: its own keys with no mouse buttons (a left click no longer waits a turn, a right click no longer drinks); numpad diagonals; G walks to the stairs; a click travels and the hovered path is tinted; on touch POTION and SCROLL only while carried, STAIRS once seen.
- **Engine**: ANIMLAB: a pad button for every tool (the right stick turns and zooms), Esc and Options open its menu; the list by hover; the view and turn keys the lab's own; on touch a grid of buttons and swipes for the animation and the skin.
- **Engine**: the 3D kits: each hint in the normal font on a dim ribbon above the touch buttons (flight, horror, crawler and racing had none); the bottom HUD lifts above the touch buttons and the top-right HUD below the corner's button; every proof's hash unchanged.
- **Engine**: 3D ACTION: lock-on on L2 first (L1 kept), Q or Tab or a middle click; a ring where the mouse aims; on touch the combo swings by itself at a monster in reach and the bolt turns onto the nearest, LOCK appears only in range and reads NEXT while locked.
- **Engine**: 3D PLATFORMER: dash on R1; a hint to click for the mouse look; the signpost wraps and swipes away; DASH shows only while a dash is left.
- **Engine**: 3D SHOOTER: 1 and 2 pick the rifle and the shotgun, the wheel swaps, the view on the touchpad too; the HUD in the normal font, the feed cut to three; gyro aim on top of the mouse look, R2 a gun's break, L2 resists down the sights; on touch with assists a sprint at the stick's rim, fire at a raider under the sights and a slow pull of the sights toward one; RELOAD, NADE, SPRINT and VIEW buttons where they act, two columns upright (six ran off the edge); Settings, Game, View.
- **Engine**: 3D HORROR: act on E, F, J, Space, a left click, ✕ or R2; Esc closes the items screen, its sub-menu or the box before it pauses; the items and the box by hover and click, in the normal font, the box six rows a side; ACT named for what is in front (OPEN, TAKE, BOX, SAVE, USE, LOOK, FIRE, STAB, SHAKE) and hidden otherwise; with assists a run at the stick's rim.
- **Engine**: 3D RACING: R2 gas, L2 brake, R1 drift, L1 or ○ item; Esc and ○ back out of the menus; player 2's join line from the device's keys; each player's own pad rumbles; on touch the gas and the item by themselves only with assists (a GAS button without), ITEM named for the item.
- **Engine**: 3D FLIGHT: analog boost and brake on R2 and L2; Q E or L1 R1 roll, a right click rolls toward the pointer; the mouse flies the ship toward the pointer; gyro adds to steering; on touch with assists the lasers fire at what is in the reticle; upright the camera pulls back.
- **Engine**: 3D CRAWLER: Legend of Grimrock's keys (A D sidestep, Q E and the arrows turn); the map on M, Tab, Create or the touchpad, closed by Esc, ○, a click, a tap or a swipe; L2 R2 △ □ act for each member, each card naming its key; on touch a swipe steps or turns, a tap acts, ACT reads PULL, UNLOCK or FIGHT, and with assists the front rank strikes a foe in front by itself.
- **Engine**: from the review, in the kits: SKY's harder trigger pull wins (a finger resting on R2 no longer opens the throttle under a full L2); SPECIAL's and FIGHTING's result menus wait out the buttons mashed as a stage or a round ends (a light kick through the K.O. no longer picks REMATCH); PINBALL's flippers no longer start a game or leave the game over, and Esc steps back from its title; PUZZLE's PAIRS chains no longer throw; RTS's Shift, Ctrl and the digits reach E.Strategy again (add, queue, groups); TACTICS' Esc undoes a move as its hint says; 3D HORROR's left click that opens the box no longer closes it; 3D FLIGHT's mouse flies toward the pointer with Invert flight on.
- **Emberdeep**: on a pad the left stick moves and the d-pad holds the map (↑ and the touchpad), the loot labels (←), a portal (↓) and use (→); in panels ○ backs out one layer, □ does the second action (drop, sell, salvage, take back a star), L1 R1 turn tabs, L2 R2 the bag, skills and passives; △ the tree's totals, R3 its centre, the right stick its zoom (D104).
- **Emberdeep**: the keyboard: C also opens the bag, Alt also holds the labels, Backspace and Delete the second action (Esc alone backs out); the camera, mute and hide-HUD keys are actions; the tree zooms on - and + and has zoom buttons.
- **Emberdeep**: every prompt from the engine's labels for the device in use (the HUD's badges, interaction prompts, notices and tips, tooltips, the minimap, the title's legend, every loot hint, the tree and skills hints, the Settings key chips, Help); the mouse over a menu, a loot panel or a Settings row moves the focus.
- **Emberdeep**: Settings, Controls is a page a device (keyboard and mouse, controller, touch), opening on the one in use; the window's type and rows grow at 1,600 px and wider.
- **Emberdeep**: the DualSense: the light bar shows life (blinking near death), poison, a boss fight and a level; L2 clicks while a potion is left; R2 resists while slot 6 cools or Ember is short and pulses while a held skill channels; gyro fine-tunes the aim and pans the tree; the potion and pickup sounds from the controller; a touchpad flick turns panel tabs.
- **Emberdeep**: touch: with assists the basic attack swings by itself at a foe in reach and the aim leans onto the nearest foe; panels, notices, the level and boss cards swipe away; skill buttons show their skill's name and hide for empty slots; USE appears only where there is something to do and says what (Trade, Craft, Talk, Travel, Stash, Execute, Pick up); a tap on an item shows its two actions as buttons; a tap on a star shows ALLOCATE and TAKE BACK; a pinch zooms in play and in the tree; upright the bag, skills, pause, waystone, death and title take a thumb.
- **Emberdeep**: loot that walking won't pick up gets a Pick up prompt; at a shopkeeper a tap opens the shop and a hold talks.
- **Emberdeep**: from the review: Esc backs out of a panel a layer at a time, as ○ does; a save from before keeps its rebinds and gains the new d-pad roles; a shopkeeper's hold ends when a panel opens; the Gallery's wheel leaves the camera's zoom; the touch auto attack leaves a foe unaware of the hero, or reeling, to the player (a takedown or an execution).
- **Emberdeep**: from a sofa: on a window 1,600 px wide and more (a TV), the HUD's numbers and labels, the item tooltips (half the screen wide), the death screen, the passive tree's totals (one stat a row, L1 R1 page them) and the Skills panel's text are in the normal font; the shops' tabs, prices and costs too.
- **Emberdeep**: the Character tab is short pages (offense, skills, defense, resistances, fortune, bonuses, powers) of up to seven lines in the normal font; L1 R1, Tab and Shift + Tab, the wheel or its arrows turn them, and the line in focus says what it means.
- **Emberdeep**: held upright, the vendor, the forge, the altar and the stash stack their counter over the bag with every cell, tab and button a thumb's size; on a phone on its side they keep their layout at a thumb's size; the death screen has its own upright layout; the passive tree's top bar and star buttons, the Skills panel's rows, slots, RANK UP and ASSIGN, the points chip and the skill bar take a thumb; a finger drags the skills list and the totals, and a drag never spends a point; these finger layouts follow the device in use, so a mouse on a touchscreen laptop keeps its own.
- **Emberdeep**: a phone's item tooltip keeps above its EQUIP and DROP buttons, and held upright its small lines are in the normal font.
- **Tools**: the contract and standard tests check the glyphs, the tabs, hover, swipes, the assists, the touch layouts, sliding fingers and the hub's buttons.
- **Tools**: the Emberdeep controls test reads the pad's bindings on the Controller page and waits out the hero's drop-in; the phone test opens the RPG's menu by its MENU button, gives KART an item before it reads its buttons and walks Pip toward Finn in point-and-click's upright room; the character sheet reads a rig's joints through `worldOffset` (Codex's and Dan's sheets failed).
- **Docs**: `docs/CONTROLS.md` (the standard, how the engine meets each clause, each genre's keys, pad and touch assists); the API card, the guide, the agent edition's manual, `docs/STANDARD-FEATURES.md`, `docs/KITS.md` and the README; two To check cards; decisions D100 to D106.

## 0.106.2 (2026-11-16)

The mga module's music clock follows a my-game-audio cue whose tempo changes from bar to bar.

- **Engine**: `E.MGA` follows a cue whose tempo changes (a section's own bpm, a tempo line, a rit.): on each beat it sets `game.audio.tempo` so the clock reaches where the music is by the next beat, so `pos.step`, `at(step)` and `onBeat` stay with the music however long it loops. It had kept the first body section's tempo throughout, so the clock drifted from the music at every change. Over ten minutes of a cue at 120, 77 and a rit. from 140 to 90 (headless), the clock was never more than 0.03 steps (3 ms) from the music. The silent song now starts at the tempo of the cue's first bar, the intro's if it has one. `E.MGA.clock(song, cue)` also gives `start`, `stepAt(t)`, `bpmAt(t)` and `varies`. Holds (fermatas) are not followed.
- **Tools**: the module's example (run by contract-test) plays a cue that slows from 120 to 60 and checks the clock is on step 40, 6 s in.

## 0.106.1 (2026-11-16)

A builder's game (an open-world RPG made by another model on v0.100.0) crashed with `Maximum call stack size exceeded` in `Shell.back` when its co-op setup screen's Back was pressed: the screen's own `back` tidied up and then called `shell.back()`, as the engine's own audio-offset calibration did.

- **Engine**: `shell.back()` called from inside the open screen's own `back` (`back: () => { tidy(); shell.back(); }`) closes that screen. It had called the screen's `back` again, forever, until the stack overflowed: a builder's screen with a back of its own had no way to close itself but `hide()`, and Cancel or Escape on the settings' audio-offset calibration crashed the page the same way. A `back` that doesn't call it still keeps its screen (to ask first), and one that closes two still sends the second through the screen under's own `back`.
- **Engine**: `shell.show(name)` on the open screen updates it in place, and the focus stays where it was, as the Shell meant: it had made a new screen, so the focus went back to the first button. A screen redrawn as things change (that builder's co-op setup, shown again as each player gets ready) no longer sends a controller player's focus back to the top after every press.
- **Tools**: contract-test cancels a screen whose own `back` calls `shell.back()` (and one that updates itself first), the audio-offset calibration, and a `back` that closes two; standard-test presses Escape on such a screen in Chromium and shows a screen again with the focus on its second button. Before the fix the cancels overflowed the stack and the focus went back to the first button.

## 0.106.0 (2026-11-16)

game.audio plays my-game-audio's songs: scored music (orchestral, synthwave, chiptune cues) written as code.

- **Engine**: new module `mga` (`engine/modules/mga.js`, the full engine only). `E.MGA.attach(game, MyGameAudio)` makes
  `game.audio.music(song, { cue })` play a my-game-audio song (any object with `sections` and `form`) through
  `game.audio.bus('music')`, so the Volume, Music and Sound settings, `mute()` and `duck()` apply. The music clock stays
  game.audio's own: a silent chip song with the cue's tempo and length, so `pos`, `at(step)`, `onBeat` and `stopMusic()`
  work, headless too. `layer()`, `sting()` and a cue change go to the song's layers, stingers and cues. A chip song
  plays as before. The library is the game's to load; the module bundles nothing (D99).
- **Tools**: `tools/mga-test.mjs` (`node tools/mga-test.mjs`): the module end to end in Chromium with the real library (its file
  given by `MGA_DIST`; without it, the test says so and passes). An analyser on the music bus hears the song, hears it
  silenced by the Music volume and lowered by `duck()`; `at(16)` fires on its step; a layer, a cue change and a chip
  song after it go through.
- **Docs**: `docs/KITS.md` lists the module beside the songbook; decision D99.

## 0.105.1 (2026-11-16)

Fixes from an audit of `docs/MODE7.md` against the kits: every row's deep link, its code and its check.

- **Engine**: SKY's HELICOPTER: the flak turrets fire at it from the height it can fire missiles from (3 up), no longer only above 10, so flying low is no way under them; the LIFT OFF prompt, the aiming cross and the landing count from the same height.
- **Engine**: BLASTER's SAFARI: a tap picks through the camera as the frame drew it (the camera turns with the cursor), so a tap on a foe shoots it; it turned to the tap first and missed most foes off the middle. `sights()` lists the foes a tap can hit, where they are drawn.
- **Engine**: BLASTER's ZONE: the mines float at the craft's height, to steer round or shoot; they sat under it and never hit. The autopilot keeps its height and steps round them.
- **Engine**: ROAD's COTTON: the first pumpkin of each wave hops like the rest; it slid along the road under every star, unhittable, still firing.
- **Engine**: ROAD's DUEL: player 1 starts in the middle lane, clear of the pack; it started right behind the pack's first car and was bumped on the first step.
- **Engine**: ROAD's coast run: the CHECKPOINT arch adds its time as you pass it (once per leg; a rewind back past it takes it back), no longer at the fork 72 segments on, where a run that reached the arch with seconds left could still time out.
- **Engine**: ZERO: no one joins mid-race (pressing 2 took the arrows and the gas from a player racing alone); the menu lets players in, as KART's does.
- **Engine**: ZERO's attract race: Esc, P or Start ends it like any other key, no longer pausing over it; a phone's back goes to the menu.
- **Engine**: ZERO's VS and SPECIAL's ARENA, two on one keyboard: W and the up arrow are each half's gas (the boost or the shell on F and .), as in KART and ROAD; the gas was on F and . and W did nothing.
- **Engine**: SPECIAL's ARENA: a CPU kart pinned against a wall counts its time from `dt`.
- **Tools**: the kits test asks ZONE for pods shot and no mine hit (and, flown hands off, a mine run into); the helicopter for flak at 5 up; ZERO's ribbon for at least five machines jumping off the kicker; ZERO's VS and SPECIAL's split arena for W and the up arrow driving; ZERO's demo to end on the pause key; COTTON for every foe but one; and opens `#zero/gba` and `#kart/gba` in a 2:1 window, letterboxed at 240 x 160. The phone test taps a foe in the valley and it falls.
- **Tools**: the build's kit descriptions name every mode: BLASTER's six stages and four bosses, SKY's six events, ROAD's circuit, rash, duel, striker and cotton, SPECIAL's room; the title's captions for the four kits widened to match.
- **Docs**: the Labs page's cards for SKY, BLASTER, ROAD and SPECIAL name their newer modes, and ZERO's and SPECIAL's the keys for two on one keyboard; `AI_GUIDE.md` sends Thunder Blade to BLASTER's BLADE, Panorama Cotton to ROAD's COTTON and Castlevania IV's room to SPECIAL's ROOM, and lists `mesh` and `rewind` among the fourteen modules the agent edition takes; README's and API.md's rows name HyperZone, Super Star Wars, Thunder Blade, Panorama Cotton and Castlevania IV (the API card 22,029 tokens, past its soft 22,000: D98).
- **Docs**: ROAD's manual: six blows put you down in the rash (not three); the coast run's clock starts at 44 (the chase 55); the autopilot goes right at the first fork and left at the next. `docs/MODE7.md`'s checks say what they now prove.

## 0.105.0 (2026-11-16)

The last parts of the owner's Mode 7 list played: Pilotwings' hang glider and helicopter, Thunder Blade's city, Top Gear's fuel and pit stops, and Panorama Cotton.

- **Engine**: SKY's HANG GLIDER (`#sky/glider`): no engine; it banks, pitches, sinks and stalls; three thermals (golden coils) lift it while it circles in one; four rings, one above its start, then the bullseye, slow and level; SLOW an air brake. Scored out of 100.
- **Engine**: SKY's HELICOPTER (`#sky/heli`): off the pad, GAS climbs, SLOW comes down, let go and it hovers; the stick tilts and turns it; ACT (FIRE) a missile; five anti-aircraft turrets that aim and fire flak, three hits and it's down; all five, then land on the pad. Scored out of 100.
- **Engine**: BLASTER's BLADE (`#blaster/blade`, the sixth stage, Thunder Blade): a city's streets as a Mode 7 floor and its buildings as lit box models; first seen from straight overhead shooting down at tanks, jeeps, rooftop guns and helicopters, then the camera swings down behind the helicopter up the avenue between the towers and under the skybridges; a gunship at the end.
- **Engine**: ROAD's CIRCUIT and DUEL: fuel (a tank lasts about two of the three laps; dry, the car crawls) and a pit lane along the right of the straight before the line that refuels a car slowed into it (Top Gear); the autopilot stops once.
- **Engine**: ROAD's COTTON (`#road/cotton`, Panorama Cotton): a witch on a broom over a winding road through big rolling hills, anywhere on the screen, throwing stars at sixteen waves of winged puffs and hopping pumpkins, then the Pumpkin King.
- **Tools**: the kits test flies the glider and the helicopter, clears BLADE and COTTON, and pits in the circuit and the duel; the phone test taps the new buttons.
- **Docs**: `docs/MODE7.md`'s Pilotwings, Top Gear, Thunder Blade and Panorama Cotton rows; no game on the list has a part left out.

## 0.104.3 (2026-11-16)

A fix from Codex's review of v0.104.2.

- **Engine**: fixed: the road module projected a mesh's corner past the lap's end a few units ahead of the camera (`road.project` wrapped it again after the near test had measured it from its car), so on a short loop drawn whole a car about to come round stretched its faces across the screen; corners now project at the distance their car gives them.

## 0.104.2 (2026-11-16)

A fix from Codex's review of v0.104.0.

- **Engine**: fixed: the road module's `road.mesh` called a corner more than half a lap ahead behind the camera, so on a short loop drawn whole a car in its far half lost its faces; each corner is now measured from its car's own place round the lap. A contract check draws such a loop.

## 0.104.1 (2026-11-16)

Token budgets made soft, the owner's call (D98).

- **Tools**: the doctrine check counts every manual and kit against its budget as before, but one past its budget is a note, no longer a failure: budgets don't hold back the work now; trimming comes later.
- **Docs**: D98; `docs/KITS.md`, `engine/modules/README.md`, `CLAUDE.md`, `AI_GUIDE.md`, `README.md` and `DOCTRINE.md` call the budgets soft.

## 0.104.0 (2026-11-16)

Power Drift's jumps, the last of the owner's three stretch goals played whole; code that trailing comments had swallowed runs again, and a check keeps it so.

- **Engine**: ZERO's SKY RIBBON gains a kicker (a ramp on the straight past the overpass, a shelf after its crest to land on) and each machine a body that rides the line's height and falls under gravity: off the kicker's crest it flies, the faster the higher (a hop of 6 to 12 units at top speed, 30 to 45 boosted), its shadow on the track, and lands back losing a little speed (Power Drift). Nothing else launches it: not the bank, a barrier or a knock.
- **Engine**: fixed, from Codex's review of v0.103.0: the road module projected a distance a lap or more past the camera's (a circuit racer's, which keeps growing past `road.length` while the camera's wraps) as far off, so from ROAD's circuit's second lap on every car, yours too, shrank toward the horizon; `road.project` and `road.mesh` now take distances round the lap.
- **Engine**: fixed: code a `//` comment had swallowed at the end of a line never ran. ROAD: the grid banner, its sound and the turn reset after the qualifying lap; the rash riders' and the circuit pack's lane change round traffic or a player ahead (since v0.102.0; one re-picks only when the lane it's bound for is blocked, the nearest clear lane, so none flips back and forth). The 3D shooter's gun now dips on a landing, not lifts. SKY: the rocket belt's roll and lean (and, down, it stands up straight). The 3D shooter: the spring that takes back the dip a landing gives the gun (since v0.73.0).
- **Tools**: the doctrine check's eighth part fails on a line whose trailing comment ends in a statement (code that never runs). The kits test counts ZERO's jumps.
- **Docs**: `docs/MODE7.md`'s Power Drift row; D97: ZERO's budget 225,000.

## 0.103.0 (2026-11-16)

More of the owner's Mode 7 list played whole: Pole Position's qualifying lap, Chase H.Q.'s fork, Pilotwings' rocket belt and Super Castlevania IV's turning room.

- **Engine**: ROAD's CIRCUIT starts with a qualifying lap alone against the clock (Pole Position): its time sets your slot on the grid, the pack in the rest. The duel starts from the grid as before.
- **Engine**: ROAD's CHASE forks (Chase H.Q.): the radio says which way the getaway car went, and the other road lets it pull far ahead.
- **Engine**: SKY's ROCKET BELT (Pilotwings; `#sky/belt`): up off the ground on a jet pack (GAS climbs, let go and it sinks; the stick leans and turns you), five low rings on the fuel it has, then down softly on the pad, scored out of 100. The diver under its canopy now faces its heading, so the camera behind sees its back.
- **Engine**: SPECIAL's ROOM (Super Castlevania IV's turning room; `#special/room`): a side-on room drawn as a Mode 7 floor under a straight-down camera, turned a quarter at a time, gravity always down the screen; take its three gems, then out by its door in 90 seconds.
- **Engine**: BLASTER's BURNER opens overhead and the camera swings down behind the jet after five seconds (Thunder Blade's opening).
- **Tools**: the kits test runs the qualifying lap, the chase through its fork, the rocket belt and the turning room.
- **Docs**: `docs/MODE7.md`'s Pilotwings, Pole Position, Chase H.Q. and Super Castlevania IV rows say what now plays them; D96: SPECIAL's budget 229,000.

## 0.102.0 (2026-11-16)

The last gaps in the owner's Mode 7 list played: Pole Position's and Top Gear's lap race against a pack (ROAD's CIRCUIT, and the duel on it), Super Star Wars' free roam (BLASTER's SPEEDER); an audit of the six Mode 7 kits, each finding fixed and checked; two engine fixes it turned up.

- **Engine**: ROAD's CIRCUIT (Pole Position, Top Gear; `#road/circuit`): three laps of a closed desert track (the road loops) from the back of a grid of seven cars that race, ease off in the bends, change lines round you and bump; lap times and the best kept, a place, the top three wins. The duel now races the circuit and its pack, two players split screen (Top Gear, Lotus), the first over the line after three laps winning.
- **Engine**: BLASTER's SPEEDER (Super Star Wars' speeders; `#blaster/speeder`, the fifth stage): a speeder turned freely, low over a desert: four crawlers far apart to find by a radar and bring down, skimmers that hunt you.
- **Engine**: the road module: a thing placed with `pass: true` (a gate over the road) is drawn but never hit. `road.hits` counted an arch's whole width, so ROAD's coast run spun out under its own checkpoint arches whenever the car was near the middle of the road.
- **Engine**: the mode7 module: the sky's lowest color under the floor when the camera isn't rolled (as when it is), so a short far edge leaves no stale or black band under the horizon; a globe's floor is drawn whole after the models past its edge (it had been drawn at the last model's fog).
- **Engine**: ROAD: the rewind puts back the drift, its charge and the boost (Codex's review of v0.101.0); holding R past the oldest moment waits there (one rewind, not all three); the duel on one keyboard (W and S player 1's, the arrows player 2's), a solo mode after it giving player 1 the whole keyboard back; the striker shows FIRE alone; `#road/hd`'s HUD and menus scale with it; tail lights follow the brake of the player in that car.
- **Engine**: BLASTER: the jet's camera pitches up as it climbs (up climbs); no lock-on with no missiles; the stage card is a grace (ZONE's first pods hit during it); ZONE's craft stops at its course's end; a click in the safari fires once; the harrier's camera keeps the hero on the screen and its aim leans to what a shot can hit.
- **Engine**: SKY: the dive's target clear of trees, trees under a straight-down view kept, the results box clear of the banner, the sea's waves fading before the canvas's edge, a player who joined another game let go.
- **Engine**: ZERO: a phone's tap ends the attract race; a race of one after VS gives player 1 the whole keyboard back; the results fit the GBA's 160 rows.
- **Engine**: KART: on a phone the stick held down brakes and backs a kart off a wall; two on one keyboard have W and up for their gas; past the line the CPU drives your kart; the results fit a GBA's 160 rows.
- **Engine**: SPECIAL: the tube's camera banks the right way, its runner upright and its three gates drawn; the arena's karts start facing open lanes, its end names the kart with the most balloons, its clock and end box drawn once over a split screen; on a phone the arena's stick pulled down backs up; a stage of one sends joined players off.
- **Tools**: the kits test runs ROAD's circuit and the duel on it, BLASTER's speeder, the solo keyboard after two-player modes in ROAD, ZERO, KART and SPECIAL, and reads each kart's and machine's real time stood still; the phone test taps SKY's chute, the striker's buttons, the safari's single shot, ZERO's attract tap, KART's backing off a wall and SPECIAL's arena; contract checks for the floor under a short far edge, a globe's floor drawn whole and a gate over the road.
- **Docs**: `docs/MODE7.md` made honest (what of each game is not there), with Pole Position, Top Gear and Super Star Wars on rows of their own; D94 and D95: KART (218,000) and BLASTER (221,000) keep token budgets of their own.

## 0.101.0 (2026-11-15)

Victory Heat Rally's drift and Horizon Chase's resolution in ROAD, the GBA modes letterboxed exactly, a page of which kit plays which Mode 7 game, and Codex's review of v0.100.0.

- **Engine**: ROAD: a drift (Victory Heat Rally): in the car, brake while steering hard at speed and it slides through the bend instead of braking, the bend pulling it outward less, a boost charging (DRIFT and its bar under the timer, tyre smoke); let go after a long one and it fires. `#road/hd`: the coast run at 960 x 540 (Horizon Chase Turbo, Slipstream: the style at today's resolution).
- **Engine**: KART and ZERO: `#kart/gba` and `#zero/gba` are 240 x 160 exactly, letterboxed (`expand` off; before, a wide window showed more than a GBA's screen), and the full screen comes back on leaving the kit.
- **Engine**: fixed, from Codex's review of v0.100.0: two cars over the duel's line in one step: the winner is the one that crossed earlier in the step, worked out from where each was and where it is (a traffic bump slowing one had skewed it); STRIKER's foes aim with the closing speed (theirs and yours), so a bolt fired from another lane or height arrives where you were (it had fallen short).
- **Tools**: the kits test drives ROAD's car into a drift and a boost, and checks ZERO's title racing by itself and `#zero/gba` at 240 x 160.
- **Docs**: `docs/MODE7.md`: every game on the owner's list, by the feature it needs, with its kit and mode, its deep link and the check that plays it (and what of a game is not there); linked from the README; the Labs page's ROAD card and links.

## 0.100.0 (2026-11-15)

The rest of the owner's Mode 7 list made playable: HyperZone and Super Star Wars (BLASTER's ZONE), Night Striker (ROAD's STRIKER), Mario Kart: Super Circuit's small screen (`#kart/gba`); fixes from Codex's review of v0.99.0.

- **Engine**: BLASTER's ZONE (HyperZone, Super Star Wars' speeders; `#blaster/zone`, the fourth stage of a run): a craft along a winding course over a neon grid, its rails of light drawn as flat `m7.quad` strips, the camera banking into the bends; pods in threes that fire, mines on the course to steer round, a gate at its end.
- **Engine**: ROAD's STRIKER (Night Striker, `#road/striker`): an armoured car that flies over the night road: up and down rise and fall, left and right cross it, FIRE at the drones in the air and the armoured cars on the road that come at you and shoot back; a shield of five, its shadow on the road under it.
- **Engine**: KART: `#kart/gba` races at the Game Boy Advance's 240 x 160 (Mario Kart: Super Circuit).
- **Engine**: ZERO: the city's start line sits partway up its straight, so the grid behind it does too (the back of the grid had stood in the bend before it, a machine there meeting the barrier at once).
- **Engine**: fixed, from Codex's review of v0.99.0: `#road/duel` goes to the duel (it had started the coast run); each ROAD mode keeps a best score of its own (the rash's had overwritten the coast run's); two cars over the duel's line in one step: the one further past it wins (both had, player 1 announced); ZERO's attract mode is cleared on leaving and entering the scene (left by the pause menu's quit, it had thrown the next race back to the menu); ROAD's touch buttons shown or hidden by a strict true or false (an undefined had left NITRO up in the coast run).
- **Tools**: the kits test covers ZONE (the course to its gate) and STRIKER (through the city, ten or more shot down).
- **Docs**: the README's BLASTER, KART, ZERO and ROAD lines, `AI_GUIDE.md`'s rails recipe pointing at ZONE and STRIKER, the Labs page's links and cards.

## 0.99.0 (2026-11-15)

The Mode 7 era's bonus stages and arenas as a kit of their own, SPECIAL (D93: its budget); Road Rash and Top Gear in ROAD; F-Zero: Maximum Velocity's small screen and F-Zero's attract mode in ZERO.

- **Engine**: the SPECIAL kit (`#special`, `src/starter/68-special.js`, the mode7 and drive modules), four stages, each with an autopilot. PLANET (Sonic 3's Blue Sphere): a checkered world so small it curves away on every side (`curve` and `wrap`); run over every blue sphere (it turns red behind you), jump the red ones, turn a quarter at a crossing. TUBE (Sonic 2's special stage): a half-pipe that twists and climbs through space, drawn as `m7.quad` strips, the camera rolled with the runner so the pipe's floor stays down; rings past the bombs, enough by each of three gates. ARENA (Super Mario Kart's battle): four karts (`E.Car`), three balloons each, shells that bounce off the walls, two minutes; one to four players in a split screen. TURN (Contra III's top-down stages, Super Castlevania IV's turning room): a fort seen from straight above (`pitch: 90`) that turns as the soldier does; crawlers that find their way round its walls (a flow field); three nests to clear. Deep links `#special/planet`, `#special/tube`, `#special/arena`, `#special/turn`. On a phone: the stick and one button (JUMP or FIRE).
- **Engine**: ROAD's RASH (Road Rash, `#road/rash`): a bike race down the canyon against seven riders who race and fight; PUNCH (C, or the touch button) the one beside you, three blows and he goes down (he gets back on, behind), three blows into you and you do; finish in the top three. The autopilot races and fights it.
- **Engine**: ROAD's DUEL (Top Gear, Lotus, `#road/duel`): two players on one road to its line, the screen split in two, each the other's car in view, the HUD in its own half; player 2 joins with Start on a pad or 2 on the keyboard.
- **Engine**: ZERO: `#zero/gba` runs the Grand Prix at the Game Boy Advance's 240 x 160 (F-Zero: Maximum Velocity, Mario Kart: Super Circuit: the style on a small screen); left alone on its title for 25 seconds it races by itself (an attract mode, F-Zero's), any key back to the menu.
- **Rendering**: fixed in the road module: in a split screen's lower half the sky (a Backdrop) was drawn a viewport too high, leaving a black band.
- **Tools**: the kits test (every sphere, all three gates, a battle to its end, every nest) and the phone test (FIRE thumb-sized, the stick turning the fort) cover SPECIAL; ROAD's bot also races the rash to its finish (riders punched down) and a duel in a split screen to its line; the Labs page has SPECIAL's tile and a To check card, ROAD's card the rash and the duel.
- **Docs**: SPECIAL in the README (twenty-five slices, the genre table), the API card (a row for bonus stages; the racing and flight rows made shorter to fit), `AI_GUIDE.md`'s recipes pointing at its stages, `docs/KITS.md`, the review handoff (29 cards); D93: SPECIAL's budget of its own (225,000 tokens).

## 0.98.1 (2026-11-15)

Fixes to the Mode 7 kits: the six findings Codex left on #217 and #218 once they had merged, and those of a review of v0.98.0, each reproduced before it was fixed.

- **Rendering**: mode7: a model or a quad whose foot is past a globe's edge still shows what stands above it, drawn before the floor that hides the rest (SKY's beacons and castle no longer pop in at the horizon).
- **Rendering**: mode7: `m7.pick(sx, sy, boxes)` honours a rolled camera, as the pick of the frame drawn does (a light gun under After Burner's bank).
- **Rendering**: mode7: everything sorts by one depth, its depth from the camera (models, quads and billboards had sorted by two, so a spark on a model could hide behind it); a quad whose middle is behind the camera is still drawn, cut at the near plane; a floor quad is cut by its near edge and fogged by its middle (not its far edge), and `m7.pick` finds what stands on it first.
- **Engine**: road: a split after a split goes on from its gap: the ROAD kit's forks no longer put the car on the grass past them, and the two roads no longer ease back into one ahead of the fork.
- **Engine**: drive: `race.grid(n)` gives each place the line's z when the race has heights, so `race.add` puts it on the right pass; with heights, items (shots, hazards, boxes) touch only a car on their own pass; a race made with `items: null` draws its HUD; an input with no `drift` action is not asked for one (no console warning each race).
- **Engine**: the 3D engine's vehicles take the countdown's `hold` too: the 3D racing kit's grid waits at the line (v0.98.0 said so; now it is true).
- **Engine**: BLASTER: Safari's rocks alternate sides and every third hides a bat (`s / 260` was never whole: all eleven were slimes on one bank); a bandit that flies off lets go of its missile lock.
- **Engine**: ROAD: on a phone the last rewind's button stays under the finger while it runs (it vanished, letting the rewind go at once).
- **Engine**: ZERO: the players start at the back of the grid; BOOST from the second lap (it waited for the third); the Grand Prix ends after the ribbon (RACE ON starts another); VS waits for player 1 to start it, up to four joined; on a phone a machine stuck against a wall is set back on the line; each split-screen viewport shows its own player's BOOST key; no pillars stand in the road where the ribbon passes under itself.
- **Tools**: contract checks for each engine fix (a split after a split, the rolled pick against the drawn one, a tall model past a globe's edge, a quad with its middle behind the camera).
- **Docs**: `AI_GUIDE.md`: `car.boost(seconds, power)`, a raised track's height from `groundAt`, seven 2D kits with budgets of their own; `docs/KITS.md`: the 2D budget 216,000; README: the 2D kits 183k to 262k tokens; D92: ZERO's size at v0.98.1.

## 0.98.0 (2026-11-15)

Anti-gravity racing in Mode 7: the ZERO kit (F-Zero, F-Zero X, Power Drift; Street Racer's four players), and the races and Mode 7 views it needed (D92: its budget of its own).

- **Engine**: the ZERO kit (`#zero`, `src/starter/67-zero.js`, the mode7, mesh and drive modules): six hovering machines (`E.Mesh` models, banked into the bends) on NEON CITY, a night circuit whose barriers drain energy, whose pit lane refills it and whose dash plates fling you, a boost from the second lap that spends it, a machine out of energy that limps; and SKY RIBBON, a track raised on pillars over a desert that climbs, drops, banks and passes over and under itself (Power Drift), with its own pit. GRAND PRIX runs both for points; VS is two to four players in a split screen (`#zero/gp`, `#zero/city`, `#zero/sky`, `#zero/vs`). The ribbon's barrier glances a machine along itself (a graze keeps most of its speed, grinding drags it and drains energy); on the ribbon the camera rides the track behind, inside its barriers, and the machines lean with its banking. On a phone it accelerates by itself, the stick steers, BOOST is a button.
- **Engine**: fixed in the drive module: through a race's countdown the cars wait at the line (its brake had backed every car up 70 units a second since v0.69.0, KART's and the 3D racing kit's grids too); an intent's `hold` stops a car without reversing it.
- **Engine**: the drive module's `E.Race({ heights: true })`: a car's place on the racing line is the nearest point in 3D, so a track that passes over itself keeps its laps; the item box is drawn only in a race with items.
- **Rendering**: the mode7 module's `m7.quad(pts, color, target, layer)`: a lower layer is drawn first (the pillars under a raised track); quads and models sort by their depth from the camera, so a ribbon's stretches stack right where it climbs over itself; a quad lying flat (a floor, a track) sorts by its far edge, so what stands on it draws over it; a quad crossing the camera's near plane is cut there instead of dropped (a camera on a raised track).
- **Tools**: the kits test and the phone test cover ZERO (both tracks finished by six drivers, four players split; BOOST thumb-sized, the gas by itself, the stick steering); the Labs page has its tile and a To check card.
- **Docs**: ZERO in the README, the API card's racing row and module rows, `AI_GUIDE.md` (Anti-gravity racing; the rest of the Mode 7 and pseudo-3D family, each on its closest kit: split screens, battle mode, Road Rash, rails, a floor that turns, Blue Sphere's planet, Sonic 2's half-pipe), the review handoff (28 cards); D92: ZERO's budget of its own (222,000 tokens).

## 0.97.0 (2026-11-15)

The pseudo-3D road done properly: the ROAD kit rebuilt (OutRun, Super Hang-On, Chase H.Q.), forks in the road module, and a rewind (D91).

- **Engine**: the ROAD kit (`#road`, `src/starter/66-road.js`, the road, mesh and rewind modules): COAST RUN, a convertible (or a motorbike that leans into the bends) from the beach to a goal, six stages in a pyramid picked where the road splits, checkpoint arches that add time, traffic (sedans, vans, trucks) to weave through, curve signs, a crash that spins the car over as it slides back to the road, three rewinds a run, a radio of three songs; CHASE, a police car after a getaway car through the night city: catch it, ram it until it stops, three nitros. The cars are low-poly models drawn through the road's projection. An autopilot drives every run (`scenes.road.demo(what)`, the bot).
- **Rendering**: the road module's forks: `road.add(n, { split: gap })` eases one road into two, `{ branch: d }` draws the way not taken bending away, `road.centers(z)` says where each road's middle is (D90); `road.mesh(model, z, x, o)` gives draw's `cars` a low-poly model drawn through the road's projection, fogged with it, its corners at or behind the camera left out.
- **Engine**: the rewind module (`engine/modules/rewind.js`, `E.Rewind`): a ring of snapshots kept in update and walked back while a key is held (Slipstream, Forza, Prince of Persia); a replay rewinds the same way.
- **Tools**: kits-test's ROAD bot (the coast run to the goal through two forks, a rewind, the bike to its first fork, the chase to the arrest); the phone test's road case (BRAKE and REWIND thumb-sized, the gas by itself, the stick steers); contract-test's checks of the road's forks and models and the rewind module; the Fork Lab is gone (answered, D90).
- **Docs**: README (the kits, the slices, genre coverage), the API card (road racing's row names ROAD again; the road and rewind modules' lines), `AI_GUIDE.md` (the road racing recipe: forks, models, rewind), `docs/KITS.md` (the rewind module), the Labs page (the Road tile and its To check card), `docs/HANDOFF-REVIEW.md` (27 cards), D88 superseded by D91.

## 0.96.0 (2026-11-15)

Shooters into the screen: the BLASTER kit (Space Harrier, After Burner, Yoshi's Safari), and a light gun's pick that replays.

- **Engine**: the BLASTER kit (`#blaster`, `src/starter/31-blaster.js`, the mode7 and mesh modules; the ARCADE family): three stages in a row, or one from the menu. THE PLAIN: a jet-pack hero anywhere on the screen over a checkered plain, firing toward the horizon at saucers in formations and jets, columns to dodge and bushes to shoot, a serpent of segments that breathes fire and falls apart tail first. THE SEA: a jet that banks the horizon (`cam.roll`), climbs and dives, its cannon, a lock-on of four held in the reticle and missiles that home on them, a barrel roll that shakes off missiles, bandits from ahead and behind, a bomber that holds its place ahead. THE VALLEY: first person on rails (`E.Path`), a cursor from the pointer, the stick or a tap; slimes and bats (`E.Blob`) out from behind rocks that stop a shot, a walker whose two arm cannons fire shells to shoot down, then its core. Three lives, a score and a best; an autopilot plays each stage (`scenes.blaster.demo(stage)`, the bot).
- **Rendering**: `m7.pick(sx, sy, boxes)` tests a list of boxes (`{ x, y, z, w, h, target }`) through the camera begun, nothing drawn: a light gun's shot that replays (a pick of the frame drawn depends on drawing, which a headless replay doesn't).
- **Tools**: kits-test's BLASTER bot (each stage to its boss's fall); the phone test's blaster case (MISSILE and ROLL thumb-sized, the stick banks the jet, a tap in the valley shoots where it lands).
- **Docs**: README (the kits, the slices, genre coverage: shooters into the screen), the API card (the playbook's row), `AI_GUIDE.md` (the recipe), the Labs page (the Blaster tile and its To check card), `docs/HANDOFF-REVIEW.md` (26 cards).
- **Tools**: the Gallery Lab is gone: its question answered in the mode7 module (D89), its light gun now the BLASTER kit's valley.

## 0.95.0 (2026-11-15)

Mode 7 flight, the first of the Mode 7 and pseudo-3D kits the owner asked for (Pilotwings, F-Zero, Space Harrier, OutRun, Mario Kart): the SKY kit, the mode7 module's camera roll and globe, and low-poly models in a module of their own.

- **Rendering**: the mode7 module's camera banks (`cam.roll`, degrees: the view drawn level and turned, the HUD level; `project`, `toFloor` and `pick` on the turned screen), looks straight down at `pitch: 90` (the floor turns and scales flat: Contra III's top-down stages) or up (- pitch), and its floor can curve away into a globe (`curve: R`: each pixel's ray met with the sphere and laid back by its distance over the floor, a horizon of its own that drops as the camera climbs, what lies past it hidden; Final Fantasy VI's airship). `texel` bakes a big floor small (world units a texel). With none of them set, every page draws exactly as before.
- **Rendering**: `m7.quad(points, color, target)` (a flat polygon in the world, sorted with the billboards), `m7.mesh(model, x, y, z, o)` (a low-poly model drawn through the camera) and `m7.pick(sx, sy)` (what was drawn under a screen point, nearest first; a quad blocks what is behind it), graduated from the Gallery Lab's prototype.
- **Engine**: the mesh module (`engine/modules/mesh.js`, `E.Mesh`): low-poly models as data (parts: box with a scaled and moved top, tube with a tapered end, ball, face; mirrored copies; named colors filled per draw), drawn through any projection, faces turned away culled, the rest painted far to near and shaded by how each faces the light, pixel-snapped; `model.at` puts a point of the model in the world (a propeller's hub, a gun's muzzle).
- **Engine**: the SKY kit (`#sky`, `src/starter/64-sky.js`, the mode7 and mesh modules; a FLIGHT family on the title): LIGHT PLANE (ten rings round an island painted a texel at 4 units, then a landing on its runway judged by the place, the heading, the bank and the sink rate; the horizon tilting as the plane banks), SKYDIVE (a free fall through three hoops seen from above, the chute opened in its band, a canopy that turns and brakes onto a bullseye), each scored out of 100 for a medal and a best; VOYAGE (an airship over a world of continents that curves away below it: a compass to three beacons, each lit by landing beside it, then home). An autopilot flies every event (`scenes.sky.demo(event)`, the bot).
- **Tools**: kits-test's SKY bot (each event flown by the autopilot to its end: ten rings and a landing, three hoops and the target, three beacons and home); the phone test's sky case (GAS and SLOW thumb-sized, the stick banks the plane, GAS opens the throttle); contract-test's checks of roll, pitch 90, the globe, texels, `pick` (rolled too) and the mesh module (culling, mirrors, turns, named colors, the order faces paint in).
- **Docs**: README (the kits, the slices, genre coverage: flight over a world), the API card (the playbook's flight row; the mode7 module's line, the mesh module's), `AI_GUIDE.md` (the flight recipe), `docs/KITS.md` (the mesh module), the Labs page (the Sky tile and its To check card), `docs/HANDOFF-REVIEW.md` (25 cards).

## 0.94.0 (2026-11-14)

The ROAD kit (OutRun) is gone, on the owner's word (D88); the road module it was built on stays.

- **Engine**: the ROAD kit is gone: its slice (`src/starter/66-road.js` and its lines), its kit (`dist/kits/my-3d2dge-road.html`), and its entry on the starter's title menu, in the reference editions and in the play file. The road module (`E.Road`, `engine/modules/road.js`) stays as it was, in `dist/my-3d2dge.js`, the reference editions and the handoff package's `modules/`, held by the contract and views suites; no kit carries it now.
- **Tools**: the build's slices and the routes (`/kits/road`) lose the kit, and kits-test's ROAD bot and the phone test's road case are gone.
- **Docs**: README (the kits, the twenty slices, genre coverage), the API card (road racing is a recipe in the playbook; the road module's row names no kit), `AI_GUIDE.md` (road racing on the road module), the Labs page (the Road tile and its To check card gone), `docs/HANDOFF-REVIEW.md` (24 cards to check), D88.

## 0.93.0 (2026-11-09)

`index.html` is the play file: everything of my-3D2dge in one self-contained file to download, open in a browser and send to a friend. Its home is the Labs list, and every page it opens is inside it, 2D and 3D, offline (D87).

- **Tools**: `tools/play.mjs` packs the play file: each lab the list names and the two editions every kit's slice is in (the complete reference for 2D, the 3D starter with three.js and Rapier), about 12 MB; a script body two pages share (the engine, in every lab) is kept once. A pick opens `?play=<id>` (with the page's own `?query` and `#part`) and a bootstrap writes that page over the home; its module scripts go back in, in order (Chromium's `document.write` runs none), and a 3D page's libraries become modules made on the device, named in its import map. Nothing is loaded from anywhere, from disk or from a web address.
- **Tools**: each page in it is its own file, letter for letter, but for its links (All labs is the home), its modules (written inert, then put back) and its links to the web (Scarfrunner's web font: its fallback shows). A kit's tile opens its edition at `#<genre>`; the Mocap Lab's CMU library (68 MB) stays out, and the home leaves out its link.
- **Tools**: the labs template has a play mode: a **Play Emberdeep** button, its links the play file's routes. `examples/labs.html` keeps linking to the pages' own files.
- **Engine**: each page in the play file keeps its own settings, save slots and language: the engine names them by the page's path and, in the play file (where every page shares the path), the page it plays (`?play=<id>`), so the 3D starter's saves no longer land on the 2D edition's (a finding of the review); a page's own file keeps the names it had. Both editions.
- **Engine**: a session's replay moves what the recorded page kept (settings, save slots, language) to the replaying page's own name, so a session recorded in another copy of a page (the play file, a friend's download, the old site) replays with what its player had set.
- **Tools**: the stress test's link to the 3D starter is the starter's file wherever the page is: at an address not ending in `.html` it picked the old site's `/3d`, which the play file served from a folder's address doesn't have (a finding of the review).
- **Tools**: `tools/replay.mjs` replays a session recorded at the old site's root (`/`, which played Emberdeep until v0.92.0) on Emberdeep, never on the play file's home, which plays nothing (a finding of the review of v0.92.0); replay-test case 8 holds it; case 7 records with vibration off, kept under the play file's page, and replays it on the page's own file with the same setting. labs-test turns vibration off in one page of the play file and finds it unchanged in another.
- **Tools**: labs-test checks the play file: every page letter for letter, every route played from the file (a 3D page's world started) without a page error or a load from outside it, served too, and the way back from a page's All labs link and the game's Settings. `tools/replay.mjs` replays a session recorded in the play file on the page it played; replay-test case 7 records one there and replays it.
- **Docs**: the README opens with the play file (what it holds, how to share it, a phone and a web address); `CLAUDE.md`, `src/labs.json` and `DOCTRINE.md` say `index.html` carries the pages.

## 0.92.0 (2026-11-09)

The hosted site is gone: nothing deploys it and nothing will. The repository opens itself instead, from one self-contained page at its root, and the docs point at files, not addresses (D86).

- **Tools**: `index.html` at the repository's root, the home page: one self-contained file (no other file loaded, no network), built from `src/labs.json` like the Labs page, whose links open every game, lab, kit, tool and the handoff package as files (`examples/`, `dist/`), from disk or served. The 3D pages say they must be served (`npx serve` at the root).
- **Tools**: the hosting config and its ignore file are gone; the short addresses the tests' local servers give the pages (`/labs`, `/kits/<id>`, `/3d`, and `/`, now the home page) are `tools/routes.json`, read by labs-test, stress-test, kit3d-test and `tools/replay.mjs`. labs-test checks the home page: its links, served and as files, reach files that exist, and it loads nothing.
- **Tools**: `tools/stamp.mjs` stamps a copy made to share (the home page too), reading the commit from `--commit` or git; the preview-only trimming of the CMU library is gone.
- **Docs**: no doc names the hosted site any more: the README opens with `index.html`, and the card, the guide, the manuals' headers (2D, agent, 3D), the 3D starter's notes, the kits' headers, the handoff package's READMEs, `docs/ENGINE-3D.md`, `docs/KITS.md`, `DOCTRINE.md` and `CLAUDE.md` name the repository's files instead. Past changelog sections and `docs/DECISIONS.md` keep every entry; where one named the host, it now says "the host".

## 0.91.1 (2026-11-09)

- **Docs**: the README's Labs row no longer says Temporary is empty: it names the four prototypes there now (the Vehicle Lab, and the Gallery, Track and Fork Labs) and points to `src/labs.json` for the list of the day.

## 0.91.0 (2026-11-07)

Builders found the newer 3D engine hard to find from the handoff package: it wasn't in it (D73 left it out), and a search of the index the package says to search found no 3D name. The package now carries the 3D engine and every 3D kit, and opens with a map (D85; feedback F9).

- **Tools**: the handoff package carries the 3D engine (`my-3d2dge-3d.js`, beside `my-3d2dge.js`), three.js r182 and Rapier 0.19.3 byte for byte with their licences (`vendor/`), every 3D kit's game readable with the page that plays it on the package's engines (`kits/3d-<id>.js` and `.html`, the site's own names, their import maps relative), and a 3D template game (`game3d/`: the 3D manual's quick start). The build writes the pages' import maps from the 3D starter's and the template from the manual's quick start, so neither can drift.
- **Tools**: `tools/check.mjs` plays a 3D page: a page that loads ES modules is served (from the repository or the package it sits in, else the folder it is run in), played on WebGL 2 after its boot, and a game whose canvas is clear (a 3D world under it) is measured from its screenshot, with look notes in 3D terms; a file a served page asks for and doesn't find is named. The local server is not counted as the internet.
- **Tools**: `tools/lines.mjs` finds the package's 3D engine, and a page that loads or inlines it gets the 3D engine's lines without `--3d`; the package's `kits/test.mjs` runs the 2D kits and says how to play a 3D one.
- **Tools**: kit3d-test checks the package's 3D side (3f): each 3D kit plays from its deep link, loads only the package's files and gives the site kit's proof hash; the 3D template plays; `vendor/` is the repository's; `tools/check.mjs`, run in the package, passes a 3D page. contract-test's 2D runs of the package's kits leave the 3D ones to it.
- **Docs**: the package's README opens with a map (what to open for what), then 2D or 3D, the steps (the 3D manual the second read for a 3D game) and its files by kind (the engines, the manuals, the games to start from, the tools, the store); `kits/README.md` has a 2D and a 3D table; its index page groups its files; `API-INDEX.md` and the API card say a 3D name is in the 3D manual; the 3D manual says where its page is in the package.
- **Docs**: `AI_GUIDE.md`, the README, `docs/ENGINE-3D.md` and `docs/KITS.md` say the package carries the 3D side; the README's opening line and `docs/ENGINE-3D.md`'s table name all seven 3D kits (they named four), and the 3D manual's size is about 7,200 tokens. D85 supersedes D73's 3D half; F9 in the feedback log.

## 0.90.0 (2026-11-07)

Every word a player reads is a line: the engine, the kits and the modules follow **AI Hub Languages v1** (`lib/hub/languages.md` in the AI Hub), so a game made on my-3D2dge can be played in the player's own language once a translation step adds one, without a change to its code. The infrastructure only: no translations ship. `docs/LANGUAGES.md` says how a game uses it.

- **Engine**: `E.t(id, values)` and `E.lang` (section 6b, both editions, the same text: contract-test holds it). The page's `game-lines` and `game-translations` blocks are read; `{blanks}` are filled (numbers in the language's format), plural forms picked by `{count}` (`Intl.PluralRules`), `{key:jump}` is the player's key or button; a translation missing, empty or broken shows the original line (the spec's Critical rule). The language follows `?lang=`, the player's saved choice (`lang:` + the page's path), the browser's languages, the game's own, matching in full, then by language and writing (zh-TW gets zh-Hant), then by language. `E.lang.upper`, `num`, `date`, `list`, `compare`, `pieces`, `width`, `name`, `choose`, `fillPage`, `load({ lines })` (headless).
- **Engine**: the three test languages, `?lang=en-XA` (accented, bracketed, longer), `zh-XC` (Chinese characters without spaces) and `ar-XB` (right to left), made from the game's own lines.
- **Engine**: the engine's own words are lines (`engine.*`: 236 in the full engine, 344 with its modules', English until a page's lines say otherwise): the pause menu, the settings (labels, help and choices, by their keys), the controls screen and its messages, the save slots, the notices, the boot screen's sayings, the touch START, the key and gamepad names, the presets' actions and the standard views' names. Sentences built from pieces became whole lines with blanks ("Erase {slot}?"). `E.lang.engineLines()` lists them; `E.lang.engine(lines)` takes a part's own (the 3D engine's settings, the modules').
- **Engine**: the Language menu: Settings, Display, and a title screen made with `E.Shell`, while the page has two languages or more and the address names none (with `?lang=` the hub's menu is in charge); each language in its own language, a choice restarting the page in it.
- **Rendering**: the pixel fonts draw a letter they lack with the device's font (D84), a run at a time so letters join; a line with letters written right to left is drawn whole, and in a box (`wrap`) starts at its right edge; Chinese, Japanese and Korean at 12 pixels or more; in a language whose text needs the device's font, lines are taller (`E.lang.big`). Scripts written without spaces wrap between words (`Intl.Segmenter`). The Latin-letter languages the pixel font covers look exactly as before (every 2D kit filmed: the same pixels).
- **Engine**: `E.Dialog` types whole letters (a whole word in Arabic script), a translated line over the original's time, chirps by syllable (a Chinese character, a whole letter of Hindi, an Arabic word, two or three letters of an alphabet; none on spaces and punctuation, a rest after a sentence), fills `{name}` blanks beside `{$name}`, and starts right-to-left lines at the box's right edge.
- **Engine**: a recorded session keeps the browser's languages, so its replay chooses the same language.
- **Engine**: every kit's words are lines (the 2D starter's shell and its 22 slices, the 3D starter's shell and its 7, the handoff package's template game): menus, HUDs, dialogue, items, results, touch labels and the slices' own actions (`action.<name>`), each kit's lines beside its part (`src/starter*/<part>.lines.json`) with notes, names and a brief for the translator; sentences that were glued became whole lines with blanks, counts got plural forms, key names in hints became `{key:action}` tags (a gamepad now sees its own button), and fixed pixel offsets became measured ones where a language's longer or taller text would overlap. Their English is the same, pixel for pixel (every 2D kit filmed against the build before), and every proof's hash is unchanged.
- **Engine**: the modules' words are lines (`engine.<module>.*`: click's verbs and replies, fight's round calls and frame data, arcade's tables and initials, drive's laps and places, rpg's stats and effects, rooms' map, strategy's clock); click's verb buttons grow to the longest verb in the player's language.
- **Engine**: a touch button takes its action's line (the game's `action.<name>`, else the engine's), as its prompt does; the Shell's objective distance and the join notice are lines.
- **Tools**: `tools/lines.mjs` puts the engine's lines into a page's `game-lines` block and checks its blocks as the hub will (`--check`); `tools/lines-scan.mjs` plays a page in en-XA and lists words not from its lines; both in the handoff package. The build writes each kit's block from its parts' lines files (`src/starter*/<part>.lines.json`) with the engine's and its modules' lines (`<!-- @lines -->`).
- **Tools**: kits-test checks each kit's words: its block as the hub checks it, and the three test languages (no error, and in en-XA no word drawn that isn't a line); contract-test checks `E.t`, the choice of language, the test languages, whole letters, the fonts' fallback (in Chromium too), the Dialog's pace, the engine's lines and the lines tool.
- **Docs**: `docs/LANGUAGES.md`; the languages in both editions' headers, the 3D manual, the API card, `AI_GUIDE.md` (hard rule 8), the README and the handoff package's README. D83 raises the budgets (the agent edition's header 10,600, the API card 22,000, the kits'), D84 lets the fonts use the device's font.

## 0.89.3 (2026-11-06)

The owner found that in a first-person game, with right click held to zoom, a left click doesn't fire (with the gamepad it does).

- **Engine**: a mouse button pressed or let go while another is held counts, in both editions: browsers send it as a `pointermove` (Pointer Events' chorded buttons), not a `pointerdown` or `pointerup`, and the input read only those two. With right held to aim, a left click never fired, and right let go while left was held stayed held after both came up.
- **Tools**: contract-test drives right down, left down, left up, left down, right up, left up with real mouse input in Chromium on both editions: fire never pressed and aim stuck before the fix.

## 0.89.2 (2026-11-06)

A builder's game (a light-gun rail shooter made by another model on v0.89.1) stopped drawing with `Cannot read properties of undefined (reading '3')` in `World3D._drawActors`: it adds its actors after `world.step`.

- **Rendering**: an actor added to a 3D world since its last step (after `world.step` in the same update, or from an event during it) is drawn where it is on a frame between steps: it has no place before a step yet, and the frame threw reading it, drawing nothing after it and putting up the error banner. From its first step on it is drawn part way, as every actor is.
- **Tools**: kit3d-test adds actors after a step and draws a frame half way to the next (alpha .5): it threw before the fix.

## 0.89.1 (2026-11-05)

The cc-matrix plan is done: its last two items, prototypes, are Temporary labs for the owner to judge, and the plan is gone (its text: `git show 5f44010:docs/HANDOFF-MATRIX.md`; what wasn't taken: F8 in `docs/FEEDBACK-LOG.md`).

- **Rendering**: the 3D camera's roll (`camera.fixed`'s, and the behind camera's share of a flyer's) leans as `pen.at`'s does, its right side down: it leaned the other way, so the flight kit's camera leaned against the ship's bank.
- **Tools**: the Gallery Lab (`/gallery-lab`, the plan's 3.4): a light-gun gallery on the mode7 module, with `m7.quad` (world polygons sorted with the billboards) and `m7.pick` (what was drawn under the crosshair) put on its prototype: are they the module's, or does a 2D game need a perspective `E.View`?
- **Tools**: the Track Lab (`/track-lab`, 7.5): a ribbon track on the 3D engine (a loop, banked bends), its frames as data (`track.at(s)`, `track.toTrack(x, y, z)`) and a craft in its space: is a track the engine's, and in what form?
- **Tools**: the Fork Lab (`/fork-lab`, 7.5): a pseudo-3D road that forks, the side the car is on choosing the way, several roads drawn in one pass: is a fork `E.Road`'s own (`road.fork`), or a game's?
- **Tools**: kit3d-test checks a fixed camera's roll against the pen's (their up vectors agree).
- **Docs**: `docs/HANDOFF-MATRIX.md` deleted, its items landed in v0.86.0 to v0.89.1 or logged (F8.1 to F8.10); the README and F8's entry say where it went; the 3D header says a fixed camera's roll is `pen.at`'s.

## 0.89.0 (2026-11-05)

The cc-matrix plan's third batch (`docs/HANDOFF-MATRIX.md`, their lines gone): the Humanoid's registries (Part 4), sound (Part 5) and menus and the Shell for a TV (Part 6). Each was reproduced first in the engine's own suites.

- **Characters**: the Humanoid's registries: `E.Humanoid.weapon(id, { length, rest, blade, draw(w) })`, `E.Humanoid.hat(id, draw(h))` and `E.Humanoid.pose(id, (J, w, rig) => ...)` (a held pose of the game's own, eased in and out by `state.pose` over the rig's solve); `E.Humanoid.weapons` and `hats` hold the built-ins, moved onto them: the sword, gun and staff in both styles and the five hats draw the same pixels as before (filmed in five views with swings, against the old build: identical). 37 builds changed the rig for weapons, hats, outfits and poses. The built-in poses stay the rig's own solve (F8.10).
- **Characters**: `new E.Humanoid({ draw: { under(g, Q, rig), over(g, Q, rig) } })`: a game's own drawing before and after the body, with the joints on screen (outfits, accessories); `state.tilt` and `state.roll`: the whole body tilted forward (a dive, a fall) or rolled sideways, about the feet.
- **Characters**: a rig draws from its own random stream (`{ seed }`, else one draw of `Math.random` as it is made): its blinks never draw from `Math.random`, so they move no game's stream (a headless run's rigs, the SIM's crowd), and a seed gives the same rig twice. Both editions.
- **Engine**: `audio.sfx(name, { pan, loop })` returns its handle, `{ stop(fade), set({ pan, vol }), playing, pan }` (a handle that does nothing when nothing plays: headless, before the first key): a looped effect sounds on until stopped (an engine, rain), through the effects' bus, so it follows the volume and the mute, and starts while muted; `audio.instrument(name, (ctx, bus, time, freq, dur, vol) => ...)` is a wave a music track or a voice takes (9 builds extended the synth).
- **Engine**: `new E.Menu(game, items, { scale, rows })`: its text and rows that many times (a TV across a room), and at most that many entries shown, the list scrolling under its cursor (▲ ▼ when there are more; a click or tap picks a shown entry; `rowAt(i)` is null for one scrolled away). At scale 1 with every row shown it draws as before.
- **Engine**: `new E.Shell(game, { theme: { scale } })` (a number, or a function of the window) or `{ tv: true }` (by the window's width): the whole interface that many times, still filling the window (its text was 14 px); a font shorthand in `theme.font` warns (it is a family; two runs' menus came out tiny); a screen of the game's own lists setting rows, `rows: ['glyphs', 'invertY', '#A heading']`, changed as on the settings screen (8 builds).
- **Tools**: the contract suite holds the registries (a game's weapon, hat and pose drawn in both styles, its tip at its length; the built-ins on the registries), the draw hooks, the tilt and roll, the rig's own stream (counted on the engine's own `Math.random`), the effect's handle headless and the menu's scale and rows; the audio suite's part 6 (a looped, panned effect sounds until stopped, its pan set as it plays; a track plays a game's own instrument); the standard suite a TV's Shell (setting rows on a screen of the game's own, a theme scale, a font shorthand warned).
- **Tools**: the 3D RACING kit's bot slows for the turn into the dirt shortcut (off a boost it ran past it every lap: the rigs' own random stream changed the race's items, and with them its speed there); its note on the rigs says they draw one `Math.random` each.
- **Docs**: the API card names the registries, the draw hooks, tilt and roll, the effect's handle and loops, instruments, the menu's scale and rows, the Shell's scale and rows, and what the 5x7 font draws (anything else is `?`); D81 (the card's budget 21,300 and the six kits' own 800 higher: Parts 4 to 6 past what cutting could pay); F8.10; D82 (the API index's budget 64,000, the owner's word: its doc comments stay as written).

## 0.88.0 (2026-11-05)

The cc-matrix plan's second batch (`docs/HANDOFF-MATRIX.md`, their lines gone): more input (1.5 to 1.9), and the 2D renderer's floors, sprites, spans, flow fields and colours (3.1 to 3.3, 3.7 to 3.11). Each was reproduced first in the engine's own suites.

- **Engine**: `input.value(a)`: how far an action is pressed, 0 to 1: a gamepad button by its travel (the triggers, short of a press too), a stick's direction by its push, any other code held 1 (8 builds patched analog triggers in).
- **Engine**: the right stick is codes to bind, `PadRAxisUp/Down/Left/Right` (past halfway), and the mouse wheel `WheelUp`/`WheelDown` (a notch taps it; a bound wheel doesn't zoom), named ('R stick ←', 'Wheel up') and rebindable on the Controls screen.
- **Engine**: `new E.Game({ touch: 'never' })`: no touch controls ever and no Touch settings; on a device with touch alone a notice says a controller or a keyboard is needed, with a Settings button, until one is connected or a key pressed.
- **Engine**: `game.hook('input' | 'step' | 'enter', fn)` returns its removal: 'input' every step, paused too (a host's guard, an idle timer), 'step' in play, 'enter' with the scene's name and data (8 builds exported the engine's private hooks).
- **Engine**: the Controller settings invert the move stick (Invert move left and right, up and down), beside the aim's; a player who joins takes them.
- **Rendering**: a tile map's floor follows a smooth zoom without a bake a frame: while the zoom moves (a camera framing two heroes, a game's own setZoom each frame) the last bake of that view's angle is drawn scaled, crisp again once the zoom holds a quarter second or drifts past 1.25 times; the bakes are held to `map.floorBudget` bytes (64 MB, `floorBytes()`), the least recently used let go (it kept seven).
- **Rendering**: `r.ppu`: pixels per world unit (the view's scale times the zoom: iso 1.41, the others 1.5, overhead 1); `r.sprite(..., { world: true })` grows a sprite with the view, as rigs and maps (a sprite's pixel is a screen pixel at zoom 1).
- **Rendering**: `r.queueSpan(a, b, z, h, fn, { depth })` queues a long wall, fence or roof's edge a cell at a time, each piece sorted at its own middle, clipped to its part, with its box for the x-ray (one point can't sort a long thing against what stands along it); `r.queue`'s `box` and `top` are documented (an occluder without a box joins the x-ray only round its foot).
- **Engine**: a flow field walks round `map.solid` shapes (a crate standing on the floor raises the cells under it to its top: agents went through them), and `flow.update([[x, y], ...])` leads every cell to the nearest of several targets (the hero a horde chases).
- **Engine**: colours: `rgb()`, `rgba()`, `hsl()`, `hsla()` and the basic CSS names ('orange', 'navy', 'white') are colours where the engine reads one (they drew magenta); `px` takes `E.hex`'s `[r, g, b]` too. Both editions.
- **Engine**: the road module's `square: true`: one focal length, so a unit across is a unit up on a screen of any shape; `road.ahead(h, r)` gives the camera's distance behind a car at the screen's foot on that screen. The default and the ROAD kit are as they were (F8.9).
- **Engine**: what a game opts into stays out of a kit whose game never calls it, in sections of the diet: `input.value`, `game.hook` and the touch-free notice (10l), `r.queueSpan` (9b); a scene field's warning is shorter.
- **Tools**: the contract suite holds each (a trigger's travel and a stick's push, the right stick and the wheel bound and rebound, touch: 'never', the hooks paused and in play, the move stick inverted, a smooth zoom's bakes, the byte budget, `r.ppu` and a world sprite, a span's pieces, flow fields round crates and to two targets, CSS colours, a square road and its foot); the phone test's touchless case (`tools/fixtures/touchless.html`: no buttons, the notice, its Settings, gone at a key).
- **Docs**: the API card's Coordinates say each view's pixels per unit, and it names `value`, the right stick's and the wheel's codes, `touch: 'never'`, `hook`, the move stick's settings, `queueSpan`, a flow field's targets and solids, and the colours (its standard features and touch lines shorter, for room); D80 (the six kits' own budgets 1,500 tokens higher: Part 0's room went to the core's fixes); F8.9 (the road square by default: the owner's call on the kit's look).

## 0.87.0 (2026-11-05)

The cc-matrix plan's first batch (`docs/HANDOFF-MATRIX.md`, their lines gone): input for a shared world (1.1 to 1.4, 1.10; 1.2 a call of its own, D78), headless tests that see what a player sees (Part 2; 2.6 a call, D79: 13 builders found `draw` never ran headless, 6 shipped a draw-time crash their suites passed), the mode7 module's shapes and views (3.5, 3.6), the 3D engine's filtered first person and stacked split screens (7.1 to 7.4), and the card's Common mistakes (Part 8).

- **Engine**: Create + Options is the host's (the AI Hub opens its corner bar on it): Options (`Pad9`) while Create (`Pad8`) is held is no press, so no pause, no Start and no join on a free pad (20 builds patched it); alone, Options pauses as before. Both editions.
- **Engine**: `new E.Game({ live: true })` and `game.menu(name, { pause: false })`: the menus open over a world that keeps stepping (an online or shared world can't stop for one player); `game.paused` says a menu is up, the scene's update goes on, the menu holds that player's input back.
- **Engine**: `input.use(preset)` keeps the keys held: down in the new layout, not pressed again, and a press no step has seen yet counts in it (it let go of every key, so a key held into a scene with its own `input` read up until pressed again, and a press on the step a layout changed was lost). Both editions.
- **Engine**: a preset's own halves for two on one keyboard: `preset.halves = { left: { pass: ['KeyR'] }, right: { pass: ['KeyL'] } }` gives those actions their keys (their pads kept); an action a menu reads beside `confirm` took confirm's F. `use()` takes such a preset. DEFAULT's halves are as before.
- **Engine**: the arcade module's attract mode wakes on any player's input and on a player joining (it heard player 1 only).
- **Engine**: `new E.Game({ headless: true, draw: true })` draws a frame each `advance` on a stand-in screen (in Node, one whose drawing does nothing; canvas lighting skips its pixels there), so a draw error lands in `game.errors`. The handoff package's template game is made with it, so `node game/test.mjs` draws too.
- **Engine**: `E.Menu` lays itself out in `update` from the screen's size: a click or tap picks an entry with no draw yet (its rows came from a draw: scripted clicks missed in 9 builds); `menu.rowAt(i)` is entry i's box on the screen, for a test's click.
- **Engine**: timers made before the first scene live into it (a deep link's timer was cleared by the first scene's entry); a boot step's `game.go(name)` enters that scene when the boot ends (it warned "needs game.start() first" and the first scene started). Both editions.
- **Engine**: `E.store` keeps a value for the visit where there is no `localStorage` or it is blocked or full (Node, a sandboxed frame such as the AI Hub's: nothing was kept, 16 builds); `set` still returns false then. `E.store.clear()` forgets every key, for tests that make several games in one process. Both editions.
- **Engine**: a scene's fields the engine reads (`view`, `views`, `input`, `res`, `expand`, `touch`, `camera`), of the wrong type, are left alone and warn once, naming the field and what it should be: a method named `camera()` was taken for the scene's camera options and hid the game's (Gauntletdown's zoom never applied). Both editions (the agent edition reads the first five).
- **Engine**: `game.timeScale` outlives a scene change and a hit-stop doesn't, as before, now a call (D79): a game's speed (Emberdeep's, the SIM kit's) lives across scenes, and a slow motion's restore is a kept timer; the index and the handoff README say so.
- **Engine**: the boot screen's finish waits for a page: a headless game that draws has none (it called `clearInterval`, which a bare Node context lacks).
- **Engine**: the ADVENTURE slice's relic sparkles from its update (its draw spawned the glints with `Math.random`, so drawing changed the game); the SIM slice culls its guests' rigs by the camera, not the last frame's offset (none headless, so the headless proof wasn't the page's).
- **Engine**: the mode7 module's `m7.shape(id, x, y, z, { params, mats })` draws a shape's params and materials, each look a sprite of its own (they were dropped, and the cache didn't tell them apart); a camera whose pitch bobs by a fraction of a degree reuses its views (whole degrees: 120 frames made 120 views and 120 shape rasterizations).
- **Rendering**: the 3D engine's filters (cel, pixel, bloom) and a first-person overlay: the overlay is drawn inside the filter's pass, over the filtered picture where its own depth says it drew; after the pass, three r182 copied a stale buffer over it, and the picture went black but for the gun.
- **Rendering**: the 3D engine's stacked split screens: a viewport's y counts from the top, as three r182 takes it on both backends (viewport 0, the top one in the 2D layout and in `world.project`, drew at the bottom). Side-by-side splits were right.
- **Tools**: the contract suite holds each (the host's chord on a scripted pad and on a stubbed gamepad, a live pause, a layout change, DEFAULT's halves as documented and a preset's own, player 2 waking the attract mode); `tools/engine-lib.mjs`'s `load` takes a page's own globals (a stubbed `navigator`).
- **Tools**: the handoff package's `kits/test.mjs` plays each kit again with draw run every advance: its proof's hash is the same (draw changes nothing) and no draw throws; all 22 kits do. The contract suite holds each of these on both editions (a menu clicked with no draw, a draw error caught, a timer before the first scene, a boot's go, the visit's store, a scene's `camera()` and `views: 'side'`).
- **Tools**: `ed-clips-test`'s walk away waits on the game's state, not the clock (a busy machine's fewer frames left the landing clip playing: it failed once under the full run).
- **Tools**: `kit3d-test` films a stacked split screen (viewport 1, behind a magenta car, below) and first person with the cel filter (the hall and the overlay's gun both drawn) on WebGL 2 and WebGPU; the contract suite holds m7.shape's params and mats and the bobbing pitch.
- **Docs**: the API card names `live`, a preset's `halves` and the host's chord; D78, D79.
- **Docs**: the API card says what `draw: true` does, that a scene's options include `camera` (and a method so named warns), and that a scene is one object every visit (reset its state in `enter`); the handoff package's README says the same of its headless tests (draw changes nothing, the camera says where the screen is in update, `E.store` in Node, timers before the first scene, a boot's go).
- **Docs**: the 3D engine's manual says its axes are left-handed (a mesh of your own built in engine units comes out mirrored: place it with `E.World3D.toThree`), and its and the agent edition's header say how to inline the file in a page (a backslash before each closing script tag's slash); the mode7 manual says a billboard is flat at its foot's scale (hit-test the box it was drawn in); the API card's Common mistakes: colours, a sprite's pixel, `mouseGround()`'s `[x, y]`, `settings.reset(group)`, `particles.explosion()`'s hit-stop, `E.font.text`'s outline, and a frame past 50 ms that gives up its time (a slow browser's test waits on state); the card's module lines shorter, for room.
- **Docs**: `docs/HANDOFF-MATRIX.md` without Part 1's 1.1 to 1.4 and 1.10, Part 2, 3.5, 3.6, 7.1 to 7.4 and Part 8.

## 0.86.1 (2026-11-05)

Room in the budgets, `docs/HANDOFF-MATRIX.md`'s Part 0 (its line gone): every kit is about 2,650 tokens lighter, for what the plan's other parts add.

- **Engine**: the full engine's pixel fonts are tables of digit rows: the 5x7 is the agent edition's table (a glyph's width, then a base-32 digit a row), the 3x5 five octal digits a glyph; they were rows of `#` and `.` (about 25 tokens a glyph) and bit strings. Every glyph draws the same pixels as before (in fewer `fillRect` calls: a row's lit pixels are one run). Each kit gives back about 2,650 tokens (adventure 209,998 to 207,306; rpg 240,859 to 238,221).
- **Tools**: `node tools/font.mjs Aé✕ [--tiny]` prints glyphs as rows of `#` and `.` (`--all` every one), and `--encode <char> <rows>` gives the entry for a new glyph; the contract suite holds the 5x7 to the agent edition's table and every glyph of both fonts to its pixels at v0.86.0.
- **Docs**: `docs/HANDOFF-MATRIX.md` without its Part 0 and Part 9 (it landed in v0.85.3): the card's lines to come take their room from it (its rules say so); README lists `tools/font.mjs`.

## 0.86.0 (2026-11-04)

What 96 builders patched into the engine again and again (the cc-matrix run of Nov 3 and 4, on v0.85.2: 79 changed the engine), the quick ones in it now; the rest is a plan (`docs/HANDOFF-MATRIX.md`), and every bug in it was checked against the code first.

- **Engine**: the 5x7 font draws every symbol `input.label()` returns (✕ ○ □ △ for a PlayStation pad, − for a Nintendo one), ✓ ✗ · … – — ° ² ³ € £ ¢ ¡ ¿ ’ ‘ “ ” ◀ ▶ ▲ ▼ ● ■, and the accented letters of the Latin alphabets (á é í ó ú ý à è ì ò ù â ê î ô û ä ë ï ö ü ÿ ã õ ñ ç ß, the capitals five rows tall under the accent); they printed as `?`. The 3x5 font has the face buttons too. The agent edition's font has the same glyphs, pixel for pixel.
- **Engine**: a game sets a standard setting's default: `menu: { settings: [{ key: 'glyphs', value: 'playstation', options: [...] }] }` changes that setting (its other fields kept) instead of replacing it (one with a label of its own still is the game's own, in its place); 53 builds edited the engine to make PlayStation symbols the default. The controller's settings (symbols, dead zone, aim, vibration) reach every player, and a player who joins takes them.
- **Engine**: `E.Dialog`'s `voice` may be a function, called once for each letter as it types (a babble voice, Animalese); `say(text, { voice })` sets one line's; `width` sizes the box (28 builds patched the voice in).
- **Engine**: `audio.bus('sfx' | 'music' | 'voice' | 'master')`: a GainNode for a game's own Web Audio, so it follows the volume, the mute and the settings, and a voice bus under the master (`audio.voiceVolume`); 35 builds patched a bus in.
- **Engine**: a rig moved with `vx` and no `vy` (or a `NaN`) no longer turns its move direction into `NaN` for good, which drew the rig nowhere and made it unhittable.
- **Engine**: the music schedules its notes ahead by the audio offset too: with an offset past about 230 ms (the 150 to 250 the setting suggests for wireless headphones) every note fell in the past and was skipped, and the music was silent.
- **Engine**: a script's `input.tap` and `input.hold` are no device: prompts keep the keys or buttons the player used last (they turned to touch labels); a tap of an action held with `hold` leaves it held; `input.feed('move')` is a mouse move to menus (their hover reads `mouse.t`); a real mouse move turns prompts from a pad's or touch's to the keyboard and mouse; with no pad connected, a script's pad codes stay held.
- **Engine**: `game.after(s, fn, { keep: true })` and `game.every(s, fn, { keep: true })` outlive a scene change, as kept tweens and scripts do (a scene change cleared every timer: a slow motion restored by one stayed on).
- **Engine**: a tile map keeps its seven most recently used floor bakes and lets the oldest go, instead of dropping all of them when a seventh view or zoom came; a low pitch that sees no rows no longer makes the chunked floor's trim negative.
- **Mocap**: the clip player is `window.Mocap` too (a top-level `const` is no property of `window`: a game that looked for it found nothing, and its clips silently never played).
- **Docs**: the API card names the glyphs default, `Dialog`'s voice and width, `audio.bus`, the fade a test advances past, kept timers and where the 3D engine is; its budget is 21,100 (D77). The handoff package's README says how to get the 3D engine (it is not in the package; three builders thought there was none), and what trips a headless test: the fade, the timers, `draw`, `E.store`, a script's taps. `mouseGround()` says it returns `[x, y]`.
- **Tools**: the contract suite holds each of these (the matrix checks, on both editions), and the audio suite plays a song with a 250 ms offset and counts its notes.

## 0.85.3 (2026-11-05)

The test suites' own failures, on main since v0.85.2 at least (`docs/HANDOFF-MATRIX.md`'s Part 9, found on the cc-matrix run's way): two were one engine bug, a phone's first tap going full screen; one the test's; and a 3D warm-up that missed a shadow.

- **Engine**: the page going full screen (or back) lets go of the keys and mouse buttons only: a finger on the glass goes on (the stick, a drag, a touch button) and a press that has landed counts. It let go of everything, so a phone's first tap on JUMP (the one that goes full screen) never jumped, and a drag that began as the change landed, a moment after the first tap, stopped dead. Both editions.
- **Rendering**: the 3D engine's warm-up draws every shadow caster into every light's shadow (frustum culling off for that one frame): a torch's shadow camera culled what lay outside it, so a material's shadow pipeline was built mid-game the first time a torch came near (the 3D HORROR kit on WebGL 2 failed `kit3d-test`'s "no pipeline built mid-game" 4 runs in 6; a player had a hitch). Passes 3 of 3.
- **Tools**: the phone test's shooter case goes full screen under its second drag every time (it ended that drag 3 runs in 4 on a slow machine, when the change landed in it); the metroidvania's JUMP jumps upright and on its side; the army's box counts the units well inside it and those selected near it (stopped, the crowd still jostles: two selected at the box's edge were a few pixels past it by the time it was checked, every run).

## 0.85.2 (2026-11-03)

A builder's copy of the engine is theirs to change, in any way they see fit: the owner's word (D76). The manuals said never to.

- **Docs**: the API card, the guide (its hard rule 6), the single files' headers, the handoff package's README and the agent edition's and the 3D engine's manuals say the engine is the builder's to change: fix, extend or rewrite any of it. They said "Never edit the engine.", "Do not change it unless you are asked to extend the engine itself", "keep everything outside GAME START and GAME END as it is" and "read the code only to debug". The guide and the headers say where a readable copy is (the repository's `engine/`, the package's `my-3d2dge.js`, which every page and test there loads, and `dist/my-3d2dge.html`; a kit's is minified), and the guide and the package ask a builder who hands a game back for a line on what they changed: it shows what the engine lacks.
- **Docs**: `README.md` and `CLAUDE.md` say the repository's rules are for what merges into its `main`, not for a clone kept for a game of one's own; `DOCTRINE.md` says how a builder's copy sits with the principles (a change to it reads as a prototype's reach past the API does: a sign of what the engine lacks); D76 records the call.
- **Tools**: `doctrine-check` holds it (part 7): the seven manuals a builder reads say the engine is theirs to change, and none says not to (it names the file and line of any that does).

## 0.85.1 (2026-10-30)

The handoff package's kits, held to every deep link they name, and one stale line of the index.

- **Tools**: the contract suite plays every deep link the handoff package's table of kits names (`#arcade/maze`, `#rpg/battle`: the slice there, or the part's own scene), not only each kit's `#<id>`; its header lists its handoff checks.
- **Docs**: the corner buttons (the menu and full screen) sit top right on every screen: the engine's doc comment and `API-INDEX.md` said top left on a touch screen.

## 0.85.0 (2026-10-30)

The handoff package and the kits, audited for how an agent finds its way: the package carries every 2D kit, and the cards, the kits' headers and the manuals say what is true where they are read (F7.3 taken up; D73, D74).

- **Rendering**: the 3D sun shines along its `dir`, as its manual says: it stood under the ground, so the PLATFORMER, SHOOTER, RACING and FLIGHT kits (and the Vehicle Lab) had no sunlight or sun shadows on their floors and the sky's sun below the horizon; now their ground is sunlit and shadowed (D75; the 3D suite measures a shape's outline with shadows off, and every 3D proof's hash is as before).
- **Engine**: a headless game's stand-in canvas leaves the engine's own `_` fields unset, so a rig drawn on one in Node does nothing (the ANIMATION LAB's warm-up threw); the PLATFORMER and RPG slices touch `game.r` only where there is one: every 2D kit now runs headless in Node.
- **Engine**: the rooms module's `world.draw(r)` draws a top view's TileMap (its floor, then its walls); it threw, a TileMap having no `draw` of its own.
- **Engine**: the PINBALL kit's right flipper is Right Shift, slash or right arrow: M flipped it and muted the sound (the shell's M) at once.
- **Tools**: the handoff package's `kits/`: each 2D kit's game readable (`<id>.js`: the shell, the slice from a line its first comment names, the start), the page that plays it on the package's engine (`<id>.html`, at its deep links), a table of them (`README.md`: what each plays, its modules, its deep links) and a headless test (`node kits/test.mjs [id]`: the slice plays, its proof gives the same hash twice); the package's README starts an agent from its genre's kit.
- **Tools**: the contract suite runs every kit of the handoff package headless and in a browser, checks that every path `API.md`, `AI_GUIDE.md` and `docs/ASSETS.md` name exists in the repository or the package, and that the package's own pages name only what it holds; the rooms module's top view is checked too.
- **Tools**: the modules suite's copy of the repository links the CMU library, as it links `node_modules`, so the paths the cards name are there.
- **Tools**: the benchmark records which kits an agent opened (`kits`, printed with its row), and no longer counts the kits' README as the package's.
- **Tools**: the build reads each slice's deep links from its header (`#<id>/<part>`), and counts and names the slices for the reference editions' header (21 and the lab: SPORTS was missing, and the artillery's and rhythm's parts); a kit's header puts its modules and its diet under the engine's line, says a left-out class throws, names the full file for a 3D kit (the 3D starter) and the site's links; a kit's card says once that its engine is on the diet, and its quick start, where the kit's engine leaves out what it uses, points to the kit's own game (it threw in 24 of the 29 kits; D74); a 3D kit without vehicles keeps one line of the 3D manual's section on them.
- **Docs**: the API card: where to start (a kit for each genre, in a single file or the handoff package; the six slices it named were twenty-one), where the index, the guide and the tools are, PlatformMap's every style and `mat`, a first-person shooter row (3D SHOOTER), the modules' kits and paths (`fight` loads after the full engine only), the hand-back checklist in either layout, and a few defaults (`flashMix`, an unknown song warns, pixel scaling, a backdrop's layers that don't fill).
- **Docs**: the guide: its test example (it never climbed the roof), `screenDirToGround`'s arguments, `E.overlap` (always flat), stamina (off until set), PlatformMap's styles, every module and the editions each loads after, the kits' budgets, the handoff package's contents, the remake workflow (start from a kit), a sports recipe and a first-person dungeon recipe, and paths that are the repository's.
- **Docs**: the kits' headers: the shells' stale lists of slices (nine, then eighteen of twenty-two) gone for a pointer to each slice's own header, the 3D shell's keys (only M is every slice's), TOUCH lines in five slices, the puzzle's versus, the sports and crawler deep links, richer lines on seven slices.
- **Docs**: the manuals: the 3D engine's (the host page's height, `world.dispose()`, `a.flash` counted down by the game, the keys the starter binds, a level's `side` and `wallSide`, where z is for boxes, blocks and crates, a track's `off`), the agent edition's (`map.pick` with `input.mouseScreen()`, every kit), the modules' (what needs the full engine, physics' gravity and contacts, the fighter's size, `GridMover`'s `keep`, `Turns`' `sides` and `fill`, `gen.mark`'s `near` and `far`), and the modules README's example; README's sizes; `docs/KITS.md`; CLAUDE.md's 3D manual budget (8,000, D60); D73 to D75; `docs/FEEDBACK-LOG.md`'s F7.3 theme taken up.

## 0.84.1 (2026-10-29)

The benchmark's five era briefs, run: `docs/HANDOFF-REVIEW.md`'s part 3.

- **Docs**: `docs/FEEDBACK-LOG.md`'s source F7: the five runs (Pac-Man, Street Fighter II, Super Mario Kart, Final Fantasy Tactics, Resident Evil; one each, $9.16 with the judge, judged 3, 6, 5, 7 and 7) and the five points not acted on: reading the source (three runs, 17 reads; two tripped D43's split rule, not in a row, so the index stays whole), the look (two runs at the PS1/N64 bar; the look's remainder reached), the cards pointing to slices and a 3D engine the handoff package doesn't carry, `E.Arcade` unused, and the benchmark's own measures; three new themes.
- **Docs**: `DOCTRINE.md`'s North Star measures: the five runs' rows and what they say together; D66 notes the runs; `docs/HANDOFF-REVIEW.md` without its part 3 (parts 1 and 6, the owner's, are left); README's pointer to it.

## 0.84.0 (2026-10-29)

Sports: the SPORTS kit, `docs/HANDOFF-REVIEW.md`'s part 4 (the plan's M15), its second half.

- **Engine**: `E.arc(a, b, gravity, { apex | time | speed })` -> `{ vx, vy, vz, t }`: the throw that lands at b (a lob to a teammate's feet, a grenade, a leap to a ledge), in the core's math; by its height over the higher end, its time in the air, or a launch speed (the lower arc; null out of reach).
- **Engine**: the SPORTS kit (`#sports`, `src/starter/68-sports.js`): two against two in a walled cage (Sensible Soccer, NBA Jam), for up to four players (`game.allowJoin`: player 2 takes the RUST, 3 and 4 the second of each side). The ball is an `E.Body` that rolls, bounces off the boards and the ground and curls; passes led to the teammate the stick points at, lobs by `E.arc`, shots on a meter with aftertouch, slide tackles, a switch to the nearer player; the CPU's two by formation (with the ball, the other runs ahead on the far side; without it, the nearer presses and the other covers the goal); the rules (kickoffs, the other side out of the centre circle until the ball is played; goal kicks over the bar; the ball thrown back in when it leaves the cage) and a match clock (two halves, a golden goal when level); commentary on `Dialog`'s radio; a stand of supporters who jump at their side's goals; the grass's own grain; an original song. `#sports/match`, `#sports/vs`.
- **Tools**: `kits-test`'s bot for SPORTS (player 1 plays a match to its final whistle by the CPU's judgment given as the stick and buttons: passes, lobs, shots; then four players each holding a footballer); the phone test's sports case (PASS, SHOOT and LOB a thumb's size; the stick runs the player with the ball; PASS passes; SHOOT held and let go shoots).
- **Docs**: README (the kits; genre coverage: sports), the API card (the playbook's sports row; `E.arc` among the helpers), `docs/KITS.md` (`E.arc`; sports among the players' genres), the Labs page (the kit and a To check card), `docs/HANDOFF-REVIEW.md` without its part 4.

## 0.83.0 (2026-10-29)

A first-person dungeon: the 3D CRAWLER kit, `docs/HANDOFF-REVIEW.md`'s part 4 (the plan's M15), its first half.

- **Engine**: the 3D CRAWLER kit (`#crawler`, `src/starter3d/70-crawler.js`, the grid module): the Lantern Vaults in first person, a cell at a time (cells of 2 x 2 tiles; steps, quarter turns and steps aside tweened on the `'fixed'` camera at the party's eyes; a lurch into a wall). A party of four with portraits (`rig.drawPortrait`): two in front who strike what stands before them, a cleric who heals, a mage whose bolt flies down the corridor. Gates that rise (`world.thing('door')`, one with an iron lock: `world.unlock`), a lever on a wall, a plate that raises a gate and one that springs darts; wisps, slimes, the dead and the Warden walked cell to cell by the grid's paths; an automap from `E.Fog` (Tab, or a tap on the little map); braziers in niches, a ceiling and the party's lantern. Real time (`E.Turns` `'atb'`: each one's gauge) or turns (`'speed'`: the vaults wait), a setting; `#crawler/warden` starts at the Warden's hall. Two original songs.
- **Tools**: `kits-test`'s 3D bot for the CRAWLER (the lever, the key, the locked gate, the plate and its darts, the Warden, the stair; then in turns the vaults hold still until the party steps, and take one round); `kit3d-test` plays it (a step, the act and the bolt); the 3D kits' headers name their deep links' parts (`#racing/race`, `#racing/vs`, `#crawler/warden`).
- **Tools**: `doctrine-check` holds the 3D CRAWLER kit to 250,000 (D72).
- **Docs**: README (seven 3D slices; genre coverage: first-person dungeons), the API card's playbook (a first-person dungeon row), `docs/ENGINE-3D.md` (the kit), `docs/KITS.md` (the 3D engine's genres), the Labs page (the kit, and a To check card), `docs/HANDOFF-REVIEW.md` (part 4 now the SPORTS kit alone).

## 0.82.0 (2026-10-29)

The kits back under their budgets: `docs/HANDOFF-REVIEW.md`'s part 2.

- **Tools**: the kit diet's next parts: the platform map (section 16: no 3D kit, and no 2D slice but the side views', draws one past the title), the shapes (21e, and with them the core library's shapes; its materials stay, a tile's `roof: 'cobble'`) and the solid shapes (21g, out of 21e: `map.solid` and the tile map reading its solids, gone with the tile map). A part's new options: `via` (the names its methods count on: `r.shape`, not the grid module's `grid.shape` or a physics body's `.shape`), `proto: false` (methods that wrap a class's own, which keeps its own when they go) and `with` (a part that extends another goes with it).
- **Tools**: the 3D diet (`DIET3D`): a 3D kit that never calls `world.vehicle`, `world.track` or `world.flyer` leaves out the 3D engine's section 8b, its header saying so (`tools/diet.mjs` reads the 3D engine as the ES module it is).
- **Tools**: a kit's API card keeps its genre playbook's rows and its list of modules for the kit's own slice; `API.md`, the reference editions and the handoff package carry the whole card (D71).
- **Tools**: `doctrine-check` holds the 2D kits to 200,000 again, six with budgets of their own (D69), and the 3D kits to their budgets from before D63 (D70); `kits-test` reports each kit's size.
- **Engine**: the solid shapes in a section of their own (21g), so a kit that draws shapes on no tile map leaves both out. No code changed.
- **Docs**: `docs/KITS.md` (the diet's parts and options, the 3D diet, the card in a kit, the budgets, what the 2D title costs every kit), README's kit sizes, `docs/HANDOFF-REVIEW.md` without its part 2.

## 0.81.7 (2026-10-29)

- **Rendering**: `r.pick` gives a body drawn from its kept image (`r.actor`'s `every`) the same box as on the frames it is redrawn. It was a pixel wider on each side (the kept image's margin for the outline), so where two bodies' boxes met, a tap could pick one on one frame and the other on the next (`docs/HANDOFF-REVIEW.md`'s part 5).
- **Tools**: the contract suite checks it in Chromium: a body's box scanned through `r.pick` on the frame it is drawn and on the two its image is kept.
- **Tools**: the phone test's army tap (it failed on `main` at v0.81.6 in a loaded container: the tapped unit not the one selected, and the order an attack): the open ground for the second tap is found once the battle holds still (found before, a march could cross it first), and the test waits for six frames drawn after the freeze rather than 300 ms (the army fixture counts them: `__fx.drawn`).

## 0.81.6 (2026-10-29)

- **Docs**: `docs/HANDOFF-REVIEW.md` brought to v0.81.5. What only the owner can do (play the 23 To check cards, named, and the Vehicle Lab; read the calls made without them, D60 to D68, D67 first), and what an agent can do on their word: the budgets (measured at v0.81.5), the era briefs' paid runs, the optional M15, the `r.pick` fix.
- **Docs**: the test timings brought up to date (the full `npm test` about 40 minutes, the phone test about seven) in `CLAUDE.md` and README, whose test list gains `npm run test:changed`; `docs/KITS.md`'s trap for timing checks adds D67's lesson: measure the promise, not the causes.

## 0.81.5 (2026-10-29)

- **Docs**: `docs/HANDOFF-GENRES.md` folded in again, now with every row (M16's at v0.81.4): `docs/KITS.md` and `docs/HANDOFF-REVIEW.md` point at its full text, `git show 24aee29:docs/HANDOFF-GENRES.md` (D65, D68).

## 0.81.4 (2026-10-29)

- **Docs**: `docs/HANDOFF-GENRES.md` back for one version with its last row, M16's (v0.81.2 `5076061`, #190; its full test's audio failure fixed forward in v0.81.3 `89f25cb`, #191), how the M13 and M14 rows' full-test failures ended, M15 as not started and a closing status; v0.81.5 deletes it again (D68).

## 0.81.3 (2026-10-29)

The full test's audio failure fixed forward: the music held to the game's clock through a slip.

- **Engine**: the music clock meets the sound at once when it is past 10 ms off two frames running (a slip of the sound device, a long frame whose time past 50 ms the game's clock gave up, a pause), where it smoothed anything under 100 ms: a slip of 20 ms or more took about 9 frames to meet, past the 5 the audio suite allows. One frame alone past 10 ms is held, not met: the device's timestamp can be read out of step for a frame. In five recorded runs the sound sits closer to the clock (the median about 0.1 ms, from about 1.5) and is moved half as often or less.
- **Tools**: the audio suite's clock check measures how fast the sound is met again, whatever moved it (the device's slip, a stall of the page, the device's timestamp misread): past 10 ms only in stretches of at most 6 frames, in under 1% of the frames; it skipped only the 5 frames after the device's slips, and failed in a slow container on stalls and misreads (D67).

## 0.81.2 (2026-10-29)

The genre plan folded in: its Milestone 16, the last.

- **Docs**: `docs/KITS.md` (new): how the engine grows by genre, the genre plan's design rules kept: what converts well and what is out of scope, which system goes where (the core, a module, the 3D engine), modules, the kit diet and the budgets, what every new kit has, the rules of every addition, the traps.
- **Docs**: `docs/HANDOFF-REVIEW.md` (new): what the plan left for the owner: the To check cards and the Vehicle Lab, the budgets to trim (a 3D diet among the ways), the benchmark's era briefs, the optional M15 (a first-person dungeon and sports), a proposed fix to `r.pick`.
- **Docs**: README's genre table has a kit or a recipe on every row; `AI_GUIDE.md` gains recipes for survival horror, 3D kart racing and rail shooters (the new 3D kits) and for each genre with no kit: twin-stick shooters, Bomberman, Gauntlet, Frogger, Sokoban, Sonic without the loops, the cinematic platformer, light guns, the corridor shooter on the 3D engine; the API card's playbook a row for them.
- **Docs**: `docs/HANDOFF-GENRES.md` deleted; every reference to it repointed (the tools' comments, the modules' README, the guide, the co-op plan). Decisions: D65 (the plan folded in), D66 (the era briefs' benchmark runs skipped: no answer in fifteen minutes).
- **Tools**: the benchmark's era briefs (`tools/agent-bench/briefs/`): Pac-Man, Street Fighter II, Super Mario Kart, Final Fantasy Tactics, Resident Evil; their runs wait on the owner (D66).

## 0.81.1 (2026-10-29)

- **Docs**: `docs/HANDOFF-GENRES.md`: section 9's M14 row (14a `3a9527a`, #187; 14b `786f57c`, #188): what each brought, the sizes at v0.81.0, the proofs on both backends, the bots, `test:changed` and the full `npm test` on `main` after each merge, and what is left (the owner's RACING and FLIGHT checks, the Vehicle Lab, a 3D diet); the status line (M0 to M14 done, M16 next) and "Picking it up".

## 0.81.0 (2026-10-29)

3D vehicles and flight, the kits: the genre plan's Milestone 14b, 3D RACING and 3D FLIGHT.

- **Engine**: the 3D RACING kit (`#racing`, `src/starter3d/50-racing.js`, the drive module): a kart circuit in a valley (banked bends, a hill whose crest throws you, a jump over a stream, boost pads, a dirt shortcut through the infield's hairpin, the walls opened where it leaves and rejoins), rows of item boxes (a boost, a shell, a peel), you and five drivers with their rigs seated, three laps, a drift that charges a blue then an orange boost, a kart off the course set back on the road (Lakitu), the map and the race's HUD; VS: two players in a split screen (`#racing/vs`); the title races the drivers by themselves.
- **Engine**: the 3D FLIGHT kit (`#flight`, `src/starter3d/60-flight.js`): a stage on rails over the sea between rock islands to the enemy's base (fighters in waves on the rail's frame, rings that mend the shield, turrets and masts, a fighter on your wingman's tail), then a flagship in free flight in a bay (four engines, then its core); twin lasers, a charged shot that locks on, barrel rolls that turn shots aside, boost and brake on a meter, KESTREL on the radio; Invert flight in Settings; touch FIRE, ROLL, BOOST, BRAKE.
- **Engine**: the 3D starter's deep links take a part (`#racing/vs`: the slice's `enter` gets `{ part }`).
- **Tools**: `kits-test`'s 3D bots: RACING (six karts three laps, yours over the shortcut each lap; then two players split) and FLIGHT (the stage to the flagship's end). `kit3d-test` plays each new kit (a race's gas, drift and item; the ship's fire, roll and boost) on both backends and on a phone (`S.play`: where a slice with its own menu starts playing).
- **Docs**: README (six 3D slices, genre coverage: 3D kart racing in the racing row, rail shooters and flight), the API card's playbook (3D kart racing and rail shooter rows), `docs/ENGINE-3D.md` (the two kits), the Labs page (the two kits, and To check cards for them), the plan's M14 as built. Decision: D64 (the two kits' budgets).

## 0.80.0 (2026-10-29)

3D vehicles and flight, the 3D engine's half: the genre plan's Milestone 14a, vehicles, tracks, split screen and flight (its kits, 3D RACING and 3D FLIGHT, come next).

- **Engine**: `world.vehicle({ kind: 'kart' | 'car' | 'hover' })`: a ball Rapier rolls (walls, bumps, ramps, jumps, falls) steered by the drive module's arcade handling (E.Car's: speed along the heading, a slide that grip takes away, a kart's hop into a drift that charges a blue then an orange boost, a car's handbrake, a hovercraft that rides a cushion and slides); the ground's surface under it (a track's road, boost pads, the grass beside it, the level's ground) slows or boosts it; `v.boost(sec, power)`, `v.spinOut(sec)`; `speed`, `slide`, `drifting`, `charge`, `onGround`, `airT`, `bumped`; driven by an intent or an input (D62: why a rolling body, not Rapier's ray-cast vehicle).
- **Engine**: `world.track({ path, width, bank, walls, kerb, pads, gaps, off, surface })`: a road built along an `E.Path` with heights (hills, a hump to jump), banked at its bends about its low edge (the outside rises; the banking eased in and out over about 40 units either way), with striped kerbs, a dashed line and low walls whose outer face runs down to the ground, solid in Rapier (its surface a triangle mesh, its walls boxes); `gaps` open the walls where a shortcut leaves and rejoins, `surface` gives a track its own tag (a dirt shortcut's); `track.at(d)`, `track.where(x, y)` (along, across, the road's height), `track.surface(x, y)`.
- **Engine**: E.Race (the drive module) races the 3D engine's vehicles as it races E.Cars: `race.update(dt, null)`, Rapier bumping them (the module leaves them out of `E.Car.collide`).
- **Engine**: `world.flyer(o)`: arcade flight, free within bounds (it turns back at their edge, keeps above the ground) or on rails (Star Fox: the rail's point rides along a path, the ship moves about a window across it); yaw, pitch and a bank into turns, boost and brake, barrel rolls (`f.rolling`: turn shots aside with it) and loops; `f.seek(list, { cone, range })` finds what a charged shot locks on (in the cone, in range, in sight); `f.at()` where to draw it between steps.
- **Rendering**: the camera's `'behind'` mode: behind the target's heading and pitch, swinging after it (`camera.behind`: dist, height, ahead, lag, fov, the share of a flyer's roll it takes), in front of walls: a kart's camera, a ship's.
- **Rendering**: split screen in 3D: with the 2D engine's `game.splitScreen(n)`, viewport i draws through `world.cameras[i]` (`world.addCamera(o)` adds one), each in its own part of the 3D canvas; `world.project` answers in the viewport drawn last; no filter while split.
- **Rendering**: `world.pen.at(x, y, z, yaw, size, pitch, roll)` tips the pen's frame (a car on a slope, a ship in a bank); vehicles are drawn with it, by code (a kart, a car, a hovercraft; the front wheels turn with the steering; the driver seated).
- **Tools**: `tools/kit3d-test.mjs` checks vehicles, tracks, flight and split screen on a page of their own, on WebGL 2 and WebGPU (twice the same, and the same on each): top speed, a boost pad, a wall, the grass, a drift's boost, a hovercraft's cushion, a banked bend, E.Race racing two AI vehicles a lap over a hump, rails, a barrel roll, bounds, `seek`, two viewports.
- **Docs**: the 3D engine's manual gains vehicles, tracks, flight and split screen (6,807 of its 8,000 tokens, D60); `docs/ENGINE-3D.md`; the drive module's manual says how it races 3D vehicles; the plan's M14a as built. Decisions: D62 (the vehicles a rolling body, not Rapier's ray-cast vehicle), D63 (the 3D kits' budgets).
- **Tools**: the Vehicle Lab (Temporary, on the Labs page): the same track driven two ways, Rapier's ray-cast vehicle beside `world.vehicle`, to judge D62 by feel.

## 0.79.1 (2026-10-29)

- **Docs**: `docs/HANDOFF-GENRES.md`: section 9's M13 row (`a4d00be`, #185): what it brought, the sizes at v0.79.0, the proofs, the camera's contracts, the horror bot, `test:changed`, the full `npm test` on `main` after the merge, and what is left (the owner's HORROR and lock-on checks on the Labs page); the status line (M0 to M13 done, M14 next) and "Picking it up".
- **Tools**: the phone test's army case waits a moment after holding the battle still before it picks the unit to tap, so every body is redrawn as it now stands (an image kept from before the freeze, mid-swing, could be wider, and failed it once more in the full `npm test` on `main`).

## 0.79.0 (2026-10-28)

3D action and survival horror: the genre plan's Milestone 13, camera zones, lock-on, tank controls, doors between rooms and a flashlight in the 3D engine, the 3D HORROR kit, and lock-on in 3D ACTION.

- **Rendering**: camera zones (the 3D engine): `camera.zones` and the `'zones'` mode give each region of a level its own camera (fixed, one that turns after the target, one that slides on a rail level with it); the cut waits until the target is `camera.margin` (8) units into the next region (hysteresis: a border never flicks back and forth); `camera.zone`, `camera.cuts`; the frames after a cut start at the new pose (no slide from the old one); a zone's camera is framed for 4:3, and a taller screen (a phone held upright) widens its lens to see as much across.
- **Rendering**: lock-on (Zelda's targeting): `camera.lock(hero, mobs | target, { range })` picks the one in sight (alive, in range, a clear line) nearest where the hero faces, `camera.cycle(mobs, dir)` the next round the hero, `camera.unlock()`; the chase and first cameras swing behind the hero to frame both, the view camera frames both, a reticle marks the target (`camera.reticle`); it lets go when the target dies, leaves the world or goes past 1.25 times the range. Whom it picks reads only the world, so a replay picks the same.
- **Rendering**: `world.flashlight(actor, { color, reach, angle, power, flicker })` (a world made with `{ spots: n }`): a spot light at the actor's hand along its facing every frame, drawn part way between steps, casting a shadow; `flicker` (0..1) a failing bulb's stutter, on `world.light` too.
- **Engine**: across a cut, `camera.ground(move)` keeps the old camera's way while the stick is held the same way (within 45 degrees), until it is let go; locked on in the chase or first camera, it strafes round the target.
- **Engine**: `camera.steer(actor, move, dt, out, { tank })`: camera-relative (`ground`), or tank controls (up walks forward along the actor's facing, down backs off at half speed, left and right turn it), by the player's setting `E.World3D.CONTROLS` (Tank controls, `game.settings.tank3d`).
- **Engine**: doors: a door thing swings on hinges (`swing: true`, one leaf or two, opening away from who passes) and takes a key (`locked: 'iron'`); `world.unlock(door, inv)` ('open', 'unlocked': the key taken from an E.RPG inventory, 'locked'); `world.reach(actor, range, kinds)`: the thing in front within reach (a door's whole width counts), what a check button acts on; `world.through(door, actor, { then })`: the door opening between rooms (Resident Evil's): the camera cuts to the door from the actor's side, it swings open as the camera goes through, the actor comes out beyond it, the door shuts and the camera cuts back, while the rest of the world holds still (`world.passing`).
- **Engine**: new things: `trunk` (an item box) and `typewriter` (a save point, with the 2D engine's `game.saves`).
- **Engine**: `E.World3D.INPUT` gains `lock` (Q, Tab, a pad's left bumper).
- **Engine**: fixed: the 3D flow field took a tile whose distance a float32 rounded down for a stale entry and never spread from it, so whole rooms behind a diagonal step read as unreachable and monsters walked straight at walls; every tile is reached now (the ACTION kit's monsters find their way round the dais better).
- **Engine**: fixed: `world.reset()` starts the camera afresh (its pose, zone, cuts, lock and a held stick), so a second run of a proof from a reset gives the same hash as the first.
- **Engine**: the 3D HORROR kit (`#horror`, `src/starter3d/40-horror.js`, family ACTION ADVENTURE, the rpg module): a mansion's two wings and seven rooms by flashlight under fixed cameras (the foyer with a typewriter and an item box, two halls, a kitchen, a dining room, a library, a gallery); a pistol held to aim (it locks on the nearest; up and down aim high, a head, and low, a dog; left and right pick another) and a knife; zombies that shamble and grab (tap to shake free), dogs drawn with the pen that run and leap, and something in the gallery that swings and charges; doors between rooms with an autosave at each, two keys for two locks, a crank for the grille over the second key, herbs that mix in a six-slot inventory, an item box, saves at the typewriter; tank or modern controls; fog; its own three songs (the halls, the foyer, the gallery's fight). `HORROR.bot()` plays it from the foyer through every room to the boss, beats it and escapes; its save made on the way loads back.
- **Engine**: 3D ACTION: lock-on (Q, LOCK on a phone): the nearest monster in sight, Q again the next, none other lets go; the hero faces and swings at the target; the knight too. The proof locks on and on to the next.
- **Tools**: `kit3d-test`: the camera's contracts on a page of their own at 60, 90, 120 and 144 Hz (lock picks the one in sight nearest the facing and never one behind a wall, cycle goes round and skips it, the chase camera frames both, a strafe is square to the line, the lock lets go of a target that dies, leaves or goes out of range; a zone's cut waits until the target is margin units in and not back on the border, the stick across a cut keeps its way until let go; tank steering; the door reached, unlocked and passed while nothing else moves); every 3D kit on the emulated phone; the horror kit's play keys. `kits-test`: 3D slices' bots (`BOTS3D`: the horror wing). The phone test's army case taps a unit alone under the finger with 2 pixels to spare, the battle holding still meanwhile (`timeScale` 0: the steps still read input): a body drawn from its kept image (`every`) picks 1 pixel wider each side than when it is redrawn, so a neighbour's edge on the tap point came and went, and failed the case now and then, on `main` too.
- **Docs**: the 3D engine's manual (camera zones, lock-on, tank steering, doors, the flashlight, the new things; 6,100 of its 8,000 tokens: D60), `docs/ENGINE-3D.md`, README (the 3D kits, genre coverage: survival horror), the API card's playbook (3D action and survival horror rows), the Labs page (the kit, and To check cards for it and for 3D ACTION's lock-on), the plan's M13 as built. Decisions: D60 (the 3D manual's budget 8,000), D61 (the horror kit's budget 256,000).

## 0.78.1 (2026-10-28)

The genre plan's Milestone 12, closed, and the plan made ready for the next session to pick up.

- **Docs**: `docs/HANDOFF-GENRES.md`: section 9's M12 row (`364647b`, #183): what it brought, the sizes at v0.78.0, the bots, the audio suite's three minutes, `test:changed`, the full `npm test` on `main` after the merge, and what is left (the owner's RHYTHM and STEALTH music checks on the Labs page).
- **Docs**: `docs/HANDOFF-GENRES.md`: the status line (M0 to M12 done, M13 next), and "Picking it up" after section 9's table: where the work stands, the loop every milestone has run, the budgets suspended until the owner's review (D52, D55, D57, D59), the room left, the owner's checks, the calls to escalate.

## 0.78.0 (2026-10-28)

Music and rhythm: the genre plan's Milestone 12, the music clock, the songs and rhythm modules, the RHYTHM kit and the STEALTH slice's music in layers. Every other kit plays as before (filmed beside v0.77.1: the same pixels).

- **Engine**: the music clock (the full engine's audio): a song starts at the game's time and where it is is game time, headless too (`audio.pos`: t, step, beat, bar, its loop, bpm, layers; `music(song, { sync: true })` pauses with the game, else it plays on through a pause); `audio.at(step, fn)` and `audio.onBeat(fn)` on the update step; the sound schedules its notes through an anchor from the clock and, each frame, reads what is heard against the game's clock and moves its notes to meet it past 4 ms (`audio.drift`, `audio.anchors`).
- **Engine**: dynamic music: `audio.tempo(bpm)` (hurry up), `audio.layer(track, vol, fade)` (a track's `name`; `on: false` starts one silent), a crossfade (`music(song, { fade })`), `audio.sting(song, { at: 'beat' | 'bar', duck })` over the music, `sfx(voice, { step })` on a step of the music, a song's `len` (its tracks loop within it).
- **Engine**: the audio offset: `settings.audioOffset` (Settings, Sound: -100 to 300 ms, its Calibrate screen: clicks on the beat, a Tap on each, the median kept) and `audio.calibrate()` for a game's own screen.
- **Engine**: the songs module (`engine/modules/songs.js`, after either edition): `E.Songbook`, 29 songs and jingles tagged by mood (title, field, town, shop, calm, dungeon, battle, boss, race, puzzle, space, horror, stealth, chase, dance, stage clear, game over, one-up, level up, fanfare): the kits' best gathered, and new ones (a shop, horror, the layered `shadows`, a chase, two dance songs, five jingles); `get(id)`, `find(mood)`.
- **Engine**: the rhythm module (`engine/modules/rhythm.js`, after the full engine only): `E.Rhythm`: charts of lane strings on a song's steps (parts in an order, or a track's own notes), judgments in ms of the music clock (perfect, great, good, miss), combo, score, a life gauge, grades, holds, calls (PaRappa's call and response), `ahead()` and `draw` (a highway in any direction, arrows).
- **Engine**: the RHYTHM kit (`#rhythm`, `#rhythm/stepup`, `#rhythm/rapschool`, `#rhythm/calibrate`, `src/starter/37-rhythm.js`, family MUSIC, its modules songs and rhythm): STEP UP!, two songs (STEP UP: notes, jumps and holds; RAP SCHOOL: Master Beat raps a line, you answer it), four lanes (D F J K, the arrows, a pad, a quarter of a phone's screen each), a dancer and a crowd on the beat, the score, combo, life and grade, its own calibration screen.
- **Engine**: STEALTH: its music is one song in layers: it sneaks on three tracks, and a guard's alert brings in the chase's drums and saw, faded out again after (no cut to another song).
- **Tools**: the audio suite (`tools/audio-test.mjs`, in `npm test`): three minutes of music in Chromium within 10 ms of the game's clock (but for the 5 frames after each slip of the sound device itself, each met again within them), a synced song paused with the game, the calibration finding an offset, a layer, a stinger, a crossfade and a tempo change. The contract test: the music clock's beats, an `at`, a pause, a tempo change and a layer on the same steps headless and in the browser at 60, 90, 120 and 144 Hz. `kits-test`'s rhythm bot (both songs perfect, then 70 ms late, twice the same); the phone test's case 23.
- **Docs**: the API card (the music clock, layers, stingers, the offset; the songs and rhythm modules; the playbook's rhythm row), `AI_GUIDE.md` (the music clock, dynamic music, the rhythm recipe), README (the slices, genre coverage, sizes at v0.78.0), the Labs page (the kit, and To check cards for it and for STEALTH's music), the plan's M12 as built.

## 0.77.1 (2026-10-28)

The genre plan's Milestone 11, closed: its progress row complete.

- **Docs**: `docs/HANDOFF-GENRES.md`: section 9's M11 row with its two commits (`760eeff`, #180; `d1c1ee9`, #181), what each brought, the sizes at v0.77.0, the bots, `test:changed` for both, the full `npm test` on `main` after each merge, and what is left (the owner's PINBALL and ARTILLERY checks on the Labs page).

## 0.77.0 (2026-10-28)

Physics toys, the kits: the genre plan's Milestone 11, its second half (11b): the PINBALL and ARTILLERY kits, and touch zones in the core. Every other kit plays as before (filmed beside v0.76.0: the same pixels).

- **Engine**: the PINBALL kit (`#pinball`, `src/starter/33-pinball.js`, family ARCADE, its modules physics and arcade): NEBULA RUN, one table in a steep view of its own that scrolls as the ball climbs (a phone held upright shows it whole, with a backglass and a coin door). Flippers, three bumpers, two slingshots, a ramp that rises over the table (a layer of its own), three drop targets, a spinner, three top lanes, a kickback, a saucer, a plunger lane with a one-way gate. The mission: the targets light the ramp, three ramps light the jackpot, the saucer pays it and starts STAR STORM, a three-ball multiball. A ball saver, nudging and TILT, the bonus counted at each drain (times the lanes' multiplier), a 128 x 32 dot-matrix display drawn by code, three balls, the arcade module's high scores, initials and attract mode (a demo game). Its own music.
- **Engine**: the ARTILLERY kit (`#artillery`, `#artillery/cpu`, `src/starter/34-artillery.js`, family STRATEGY, its modules physics, terrain and grid): BLAST ISLAND. Two teams of three grubs on a generated island of earth over rock, sand beaches and caves, every blast carving it (a dark back wall where a cave or a deep crater opens). Turns by `E.Turns` (the teams alternate, each sends its next grub), thirty seconds each; walk, jump, aim and power. Three weapons: a rocket the wind blows, a grenade that bounces (a physics body on `land.collider()`) and blows on its three-second fuse, a cluster bomb that bursts into five (two a team). Blasts hurt by distance and throw grubs; long falls hurt; the sea drowns; from turn 16 the sea rises. One player against the CPU, two players in turn, or two CPUs. The CPU tries every weapon at every angle and power in simulation (the same step the real shot takes, the wind and the fuse as they are), a few each step, and fires the best with a slightly unsteady hand. A minimap of the whole island (a click or a tap looks there), the camera leading along a charging aim. On a phone: a drag back and let go fires, a tap walks, JUMP and the weapon's button.
- **Engine**: touch zones: `input.zones = [{ x0, y0, x1, y1, act }]` (fractions of the canvas): a finger landing in one holds its act until it lifts (several fingers, several zones), and starts no stick (a pinball's halves, a rhythm game's lanes); `input.feed(..., { touch, id })` plays them in a test.
- **Tools**: `kits-test`'s bots: the pinball's plays a ball by the flipper keys and the plunger (it scores, flips, hits bumpers and drains, twice the same); the artillery's lets two CPUs play a match to its end (the island carved, grubs down, all three weapons, twice the same). The phone test's cases 21 (pinball: a tap starts, a swipe up plunges, each half of the screen flips its side, two fingers both) and 22 (artillery: ONE PLAYER a thumb's height; a tap walks; the weapon's button; JUMP; a drag back fires; the CPU's turn follows), both on its side and upright. The contract test's touch zones.
- **Docs**: the API card (the playbook's pinball and artillery rows, touch zones, `stickOn`), `AI_GUIDE.md` (the pinball and artillery recipes), README (the slices, genre coverage, sizes at v0.77.0), the Labs page (both kits and their To check cards), the plan's 11b as built.

## 0.76.0 (2026-10-28)

Physics toys, the modules: the genre plan's Milestone 11, its first half (11a): the physics and terrain modules. The PINBALL and ARTILLERY kits follow in 11b. Every kit plays as before (no kit carries the new modules yet).

- **Engine**: the physics module (`engine/modules/physics.js`, after either edition): `E.Physics`, 2D rigid bodies. Circles, boxes, convex polygons, static segments, chains and arcs (a segment or polygon with `r` is rounded: a capsule); dynamic, kinematic (`moveTo`: paddles and flippers that give their speed to what they hit) and static bodies; bounce, friction, damping, sensors (`on.enter`, `on.exit`), layers and masks (a ball on a ramp ignores the table's walls), sleep, gravity as a vector (a table's tilt). A fast ball (`bullet: true`) is swept each substep and never passes through a wall, a thin segment or a swinging flipper. Contacts are solved in a fixed order, so the same steps give the same world. A pinball's parts: `world.flipper`, `bumper`, `slingshot`, `kicker`. Also `ray`, `query`, `hash` and a debug `draw`.
- **Engine**: the terrain module (`engine/modules/terrain.js`, after either edition): `E.Terrain`, destructible ground in the side plane (its y is the side view's z). A mask of material cells, carved and added by circles and polygons (hard materials stay, with flying bits of what was taken); the ground below a point, its normal, a circle's hit, a ray for a shot; walkers that step up slopes, stop at walls, fall and land (their landing speed for fall damage); a collider for the physics module (grenades that bounce on the ground); drawn as decals in chunks painted again only where a change touched.
- **Tools**: the contract test's physics toys group on both editions:
  - a ball at twice its top speed (3,200 px/s) never passes through a wall, a thin segment or a swinging flipper, from 48 directions and 24 angles;
  - a table (flippers, bumpers, a kicker, three balls) gives the same world at 60, 90, 120 and 144 Hz;
  - bounces, friction, a stack that settles and sleeps upright, layers, sensors, a kicker, a bumper's kick, a kinematic paddle, `ray` and `query`;
  - the terrain's carving, adding, polygons, ground, normals, hits, rays and walkers, and a physics ball resting on it;
  - in Chromium, its chunks drawn again only where a carve touched.
- **Docs**: the API card (the physics and terrain modules' lines), `AI_GUIDE.md` (the physics toys recipes: Breakout, Asteroids with real collisions, Lemmings), the plan's 11a as built.

## 0.75.1 (2026-10-28)

The genre plan's Milestone 10, closed: its progress row complete.

- **Docs**: `docs/HANDOFF-GENRES.md`: section 9's M10 row with its commit (`a73d85b`, #178), what it brought, its sizes, the bot, the decision (D58), `test:changed`, the full `npm test` on `main` after the merge, and what is left (the owner's POINT-AND-CLICK check on the Labs page).

## 0.75.0 (2026-10-28)

Point-and-click and visual novels: the genre plan's Milestone 10, the click module and the POINT-AND-CLICK kit. Every other kit plays as before (filmed beside v0.74.1: the same pixels).

- **Engine**: the click module (`engine/modules/click.js`, after the full engine only): `E.Walkbox`, a walk area with holes (`inside`, `nearest`, `path`: the shortest way round them, A* over the corners then straight), and `E.Click`, point-and-click rooms: a picture painted once with margins a bigger screen shows (a tall screen zooms the room), depth scale, hotspots (rectangles, polygons, actors) with a place to stand, a way to face and their verbs, things drawn by depth, SCUMM's nine verbs, Sierra's icons, a verb coin or two buttons, a hand cursor and a label, an inventory (an item on a hotspot or another item, either way round; on someone, a give), rules as data, exits with fades, a double click to run, `story`'s flags and talk; on a phone a tap walks, a tap on a hotspot opens its verbs, a long press looks, thumb-sized buttons. `pc.panel = false` for a cutscene; `where`, `screen` and `boxes` for tests and bots.
- **Engine**: the POINT-AND-CLICK kit (`#pointclick`, `src/starter/15-pointclick.js`, family ADVENTURE, its modules click and story): THE LIGHT ON GULL ROCK. A harbour at dusk, the Salty Gull tavern and the lighthouse's lamp room; Pip, Finn, Morwen and Bruno; four puzzles (a rope and a hook make a grapple that fishes out the oar; Morwen's riddle contest wins the key to the rowboat's chain; a bottle at the whale-oil barrel; the oil and the matches light the lamp); an opening, the ending's beams and THE END; Settings, Point and click, Interface (nine verbs, icons, verb coin, two buttons); a shanty and a hymn of its own.
- **Engine**: the story module: `story.log` (what was said and chosen: a visual novel's backlog), `story.auto` (pages turn by themselves), `story.skip` (pages type and turn at once; choices wait).
- **Engine**: `E.Dialog`: a tap or click on a choice picks it, the mouse over one moves the cursor there (it took only the keys); `choiceAt(i)` says where choice i is.
- **Tools**: the contract test's clicks group: paths round a walk area's holes from random points, inside all the way and never longer than a fine grid's way; a walk the same at 60, 90, 120 and 144 Hz; a click walks, a click on a hotspot does its verb, a right click looks, Sierra's cursor turns; rules either way round and a give; exits; state and restore; the story's log, auto and skip; a tap on a dialog's choice. `kits-test`'s `BOTS`: the kit's bot clicks through the whole chain with the nine verbs (a riddle lost first, the lamp dry first) to THE END. The phone test's case 20 (a tap walks; a tap on a hotspot opens its verbs, a thumb's size; TAKE; the inventory by taps; a long press looks; a tap on a talk's choice), on its side and upright.
- **Tools**: the Labs page: the kit, and a card To check: does POINT-AND-CLICK feel like Monkey Island and Broken Sword?
- **Docs**: the API card (the click module's line, the playbook's point-and-click and visual novel rows, the story module's backlog, a dialog's choices by a tap), `AI_GUIDE.md` (the point-and-click and visual novel recipes), README (the slices, genre coverage, sizes at v0.75.0), the plan's M10 as built.
- **Docs**: sizes at v0.75.0, cl100k: RPG 239,294 (D52), shooter 222,264 (D52), metroidvania 212,431 (D52), adventure 208,425 (D52), sim 207,902 (D52), RTS 206,137 (D52), brawler 205,633 (D52), arcade 204,271 (D52), tactics 203,218 (D52), roguelike 199,382, point-and-click 197,105, platformer 196,484, kart 195,628, animation lab 193,764, stealth 193,024, fighting 192,261, puzzle 184,108, road 177,035; 3D 226,012, 220,819, 295,796; the compact edition 618,509 (D55), the reference 772,373; the API card 19,165 (D58), the index 54,269 (D57); the click module's manual 1,477 of 1,500; the agent edition's header 9,971 of 10,000; the kits 11.27 MB.

## 0.74.1 (2026-10-28)

The genre plan's Milestone 9, closed: its progress row complete.

- **Docs**: `docs/HANDOFF-GENRES.md`: section 9's M9 row with its two commits (`acbd322`, #175; `fc9ba7f`, #176), what each brought, its sizes, the bots, the decision (D57), `test:changed` for each, the full `npm test` on `main` after each merge, and what is left (the owner's RTS and SIM checks on the Labs page).

## 0.74.0 (2026-10-28)

Strategy and simulation, the kits: the genre plan's Milestone 9, its second half (9b): the RTS and SIM kits. Every other kit plays as before (filmed beside v0.73.0: the same pixels).

- **Engine**: the RTS kit (`#rts`, `src/starter/48-rts.js`, family STRATEGY, its modules grid and strategy): the Vale War. The Vale's hall south-west of a river, the Ash Clan's camp north-east behind its fords; workers who mine gold on their own; a barracks (footmen, archers) and a stable (knights) to build; fog, the minimap, alerts when the Vale is struck; the clan builds from its plan, keeps its army topped up and attacks in waves from about four minutes. The mouse: a click, a box, Shift, a double click, Ctrl and a digit, a right click (a building's rally point too), F to attack-move; Z X C the panel's commands, H the hall, R the army. On a phone: a tap selects or orders, a drag pans, a long press and a drag draws a box, HALL, ARMY and IDLE, BUILD then a tap and PLACE. Its buildings are `E.SHAPES` in each side's colors.
- **Engine**: the SIM kit (`#sim`, `src/starter/49-sim.js`, family SIMULATION, its modules grid and strategy): Sunny Bay Park. Lay paths (a tile, or a dragged line), build a carousel, a Ferris wheel, teacups and a swing tower (shapes that turn as they run) and burger and lemonade stands beside them; guests come through the gate from 9:00 to 21:00 with money and needs, go for what serves them best (`E.choose`), queue, ride, eat, think aloud and leave happy or not; prices against what a ride is worth to them, a rating, the gate's fee, upkeep at midnight; day and night with lights on the rides; PAUSE and 1X to 4X; a crowds overlay; tooltips; a ride's price and its knocking down, a guest's mind.
- **Rendering**: `r.shape(id, x, y, z, { pick })`: a shape can be picked (`r.pick`) like an actor or a sprite.
- **Engine**: the strategy module: a right click with a building that makes units selected sets its rally point; its AI works on the first step of its plan short of its count (what it loses it makes again), mines nearest its depot and sends its waves at the nearest foe building.
- **Tools**: `kits-test`'s `BOTS`: the RTS's bot gives the Vale an AI of its own that plays the match to its end and burns the camp, twice, the same; the SIM's lays out a park through the HUD's calls and runs ten days at 4x, its money each midnight. The phone test's cases 18 (RTS: thumb-sized buttons, train, build and order by taps, a drag) and 19 (SIM: thumb-sized tools and time, a path, a stand, a price by taps, a drag). The contract test: a rally point; an AI that makes its losses again and mines nearest home.
- **Tools**: the Labs page: the two kits, and two cards To check: does RTS feel like Warcraft II and StarCraft? Does SIM feel like Theme Park and RollerCoaster Tycoon?
- **Docs**: the API card (the playbook's RTS and SIM rows; `r.shape`'s pick), `AI_GUIDE.md` (the RTS recipe's kit, the theme park recipe), README (the slices, genre coverage, sizes at v0.74.0), the plan's 9b as built.
- **Docs**: sizes at v0.74.0, cl100k: RPG 238,449 (D52), shooter 221,587 (D52), metroidvania 211,744 (D52), adventure 207,749 (D52), sim 207,226 (D52), RTS 205,461 (D52), brawler 204,957 (D52), arcade 203,594 (D52), tactics 202,373 (D52), roguelike 198,705, platformer 195,808, kart 194,952, animation lab 193,087, stealth 192,347, fighting 191,578, puzzle 183,431, road 176,358; 3D 225,434, 220,241, 295,218; the compact edition 588,540 (D55), the reference 738,518; the API card 18,858 (D54), the index 52,857 (D57); the agent edition's header 9,971 of 10,000; the kits 10.22 MB.

## 0.73.0 (2026-10-28)

Strategy and simulation, the core: the genre plan's Milestone 9, its first half (9a): the pointer's gestures, a free camera and picking what was drawn in the core, and the strategy module. Every kit plays as before (filmed beside v0.72.1: the same pixels).

- **Engine**: the pointer's gestures, from a mouse or one finger, in screen pixels: `input.box()` (`{ x0, y0, x1, y1, from, to, done }` while a box is drawn: a mouse's left drag; on a touch screen a long press, then a drag), `longPress()` (held still .45 s), `doubleTap()` (a second tap within .35 s and 8 pixels), `pan()` (`[dx, dy]`: a finger's drag on open ground, a middle or right drag), `zoomPoint()` (where the wheel or the pinch is); `input.feed('down' | 'move' | 'up' | 'zoom', x, y, { touch, button, k })` plays a pointer in a test, headless too.
- **Engine**: a free camera, `game.cam.free = true` or `{ keys, edge: 10, drag, speed: 300, bounds: [x0, y0, x1, y1], zoomAt }`: the keys or a pad's stick pan it (a finger pans by its drag, never as the touch stick), the mouse at the screen's edge, a drag one to one; a zoom (the wheel, a pinch) goes toward the pointer or the pinch; its focus keeps to bounds; in every view and turn (strategy, sims, board games).
- **Rendering**: `r.pick(sx, sy)`: what the last frame drew under a screen point, front to back: the `pick` value given to `r.actor`, `r.sprite`, `r.prop` or `r.queue` (`{ pick: unit }`), each where its pixels went (an actor's drawn bounds, a kept image's, a sprite's).
- **Engine**: E.Shell's minimap: `minimap: { map, fog, camera: true, markers, onClick(x, y) }` draws the fog (unseen black, seen dim) and the camera's view, and a click gives `onClick` the world point.
- **Engine**: the strategy module (`engine/modules/strategy.js`, after the full engine, needs grid; its manual 1,560 of 2,500 tokens): `E.Strategy(game, { map, kinds, sides, player, fog, on })` for real-time strategy and builders. Kinds are data (units, buildings, resources); selection by a click or tap (`r.pick`), a box, Shift, a double tap for the kind on screen, control groups (Ctrl+1..9); orders move, attack, attack-move, gather, build, patrol, stop, queued with Shift, and a right click or tap that does the right one; groups move in formation on shared flow fields, kept apart; production queues and rally points; gathering trips to the nearest depot; workers lay and raise buildings (paid when ordered, refunded if the place stays blocked); placement on the map's cells with a ghost; the player's fog (walls block sight); the minimap's spec; an enemy's build order and waves as data, and a script; `rts.state()` for a proof.
- **Engine**: for simulations: `E.Clock` (days, hours, night, `label()`, `light()` by the hour), `E.needs` and `E.choose` (agents whose needs rise pick the option that best serves them for the walk and the price), `E.overlay` (a value per cell as tints), `E.tooltip`. Time controls are `game.timeScale` 0, 1, 2, 4: above 1 it already runs more fixed steps a frame, none longer.
- **Tools**: the contract test's strategy group: the gestures; the free camera's drag and zoom in four views turned three ways, its keys and bounds; selection and orders by scripted pointer input in four views turned three ways (a box, a click, a double click, a group, a right click that moves in formation and attacks); the economy (trips pay, training costs and makes, a worker builds) and an AI (its build order and a wave); fog; the clock and needs.
- **Tools**: the phone test's case 17 (`tools/fixtures/army.html`): 200 units under orders update and draw within the budget (30 ms, the median: 10 to 17 ms, each body's image kept two frames of three); `r.pick` gives what was drawn front to back; a tap selects and orders, a drag pans, a long press and a drag draws a box that selects.
- **Docs**: the API card (the gestures, `cam.free`, `r.pick`, the minimap, the strategy module's line), `AI_GUIDE.md` (the real-time strategy recipe), README (genre coverage, sizes at v0.73.0), `docs/HANDOFF-GENRES.md` (9a as built: one fact corrected, `timeScale` already steps). D57: the API index's budget is 60,000 until the owner's review pass.
- **Docs**: sizes at v0.73.0, cl100k: RPG 238,010 (D52), shooter 221,118 (D52), metroidvania 211,275 (D52), adventure 207,280 (D52), brawler 204,488 (D52), arcade 203,125 (D52), tactics 201,904 (D52), roguelike 198,236, platformer 195,339, kart 194,483, animation lab 192,618, stealth 191,878, fighting 191,109, puzzle 182,962, road 175,889; 3D 225,159, 219,966, 294,943; the compact edition 562,205 (D55), the reference 712,081; the API card 18,641 (D54), the index 52,835 (D57); the agent edition's header 9,971 of 10,000; the kits 9.19 MB.

## 0.72.1 (2026-10-28)

The genre plan's Milestone 8, closed: its progress row complete.

- **Docs**: `docs/HANDOFF-GENRES.md`: section 9's M8 row with its commit (`c30e191`, #173), what it brought, its sizes, the bot, the decision (D56), `test:changed`, the full `npm test` on `main` after the merge, and what is left (the owner's TACTICS check on the Labs page).

## 0.72.0 (2026-10-28)

Tactics: the genre plan's Milestone 8: picking under the cursor in the core, the grid module's tactics helpers, the TACTICS kit. Every other kit plays as before (filmed beside v0.71.1: the same pixels).

- **Engine**: `map.pick(sx, sy, at)` (both editions): the cell under a screen point (the HUD's pixels: `input.clicked()`, `input.pointer()`) on a TileMap of heights, in any view, turn and zoom: the first top the line of sight comes down onto, or wall face it meets, front to back (`{ cx, cy, x, y, z, face: 'top' | 'side' }`, null off the map); at: the game whose view and camera drew it, or `{ view, ix, iy }`.
- **Engine**: the grid module's tactics helpers: `reach`'s `pass` (allies crossed, not stopped on; a unit's jump is `climb` and `drop`), `grid.shape(c, kind, n, dir)` (cross, diamond, square, ring, line, cone: areas of effect), `grid.face(a, b)`, `grid.side(at, facing, from)` (front, side or back: a blow from behind), `grid.threat(units, { blocked })` (what units can strike next turn: an AI's danger, a player's warning); its manual 1,480 of 2,500 tokens.
- **Rendering**: `E.tint` over a raised top sorts with the map: over the top, under whoever stands on it, behind what is in front (it drew over everything; on the floor it is a decal as before: D56).
- **Engine**: the TACTICS kit (`#tactics`, `src/starter/47-tactics.js`, family STRATEGY, its modules grid and story): Thornwatch, a hill fort on a floating map of block heights; four heroes (ALDO the paladin, WREN the ranger, SABLE the mage, LIORA the cleric) against the Ash Legion's five (GRIMWALD the knight at the gate, an archer on the wall, a mage on the tower, a priest, a thief on the hills). The scene before the battle (E.Story) and its choice: charge time (the fastest acts first; a turn of less costs less; the order ahead on the left) or phases (every hero in the order you like, then every foe). A turn: MOVE (jump heights; the shallows cost two), ATTACK or a skill (BASH knocks a foe back, CLEAVE three cells ahead, VOLLEY a cross of arrows, FIRE a diamond friend and foe, CURE), WAIT and a way to face; x1.25 from the side, x1.5 from behind, +8% a level higher; bows arc over what stands between and reach further from up high. The Legion scores every place and blow, less the danger of the place. The cursor by keys, the mouse and taps (`map.pick`); Q and E turn the view a quarter, the wheel zooms; unit cards, a forecast while aiming; the results; its own march. On a phone: a tap selects, a tap on a blue cell moves, a tap on a foe strikes, a drag pans, TURN. Deep links `#tactics/battle`, `#tactics/phases`.
- **Tools**: the contract test's picking group (5,760 points in six views, four turns and two zooms on each edition, against a test of every cell's box; the camera's offset; off the map) and tactics group (reach over heights past allies, shapes, facing and blows from behind, threat maps). `kits-test`'s `BOTS`: the heroes' own AI takes the fort by charge time twice, the same (the AI's turns repeat), then by phases. The phone test's case 16 (thumb-sized rows; a tap selects, a tap moves, a tap strikes; TURN).
- **Tools**: the Labs page: the kit, and a card To check: does TACTICS feel like Final Fantasy Tactics and Fire Emblem?
- **Docs**: the API card (`map.pick`, the grid module's line, the playbook's tactics row), `AI_GUIDE.md` (the tactics recipe, the modules), README (the slices, genre coverage, sizes at v0.72.0), the agent edition's header (`map.pick`), `docs/HANDOFF-GENRES.md` (M8 as built). D56: `E.tint` over raised tops.
- **Docs**: sizes at v0.72.0, cl100k: RPG 235,521 (D52), shooter 218,648 (D52), metroidvania 208,801 (D52), adventure 204,794 (D52), brawler 202,007 (D52), arcade 200,769 (D52), tactics 199,432, roguelike 195,773, platformer 192,955, kart 191,969, animation lab 190,153, stealth 189,392, fighting 188,743, puzzle 180,565, road 173,506; 3D 222,778, 217,585, 292,562; the compact edition 551,474 (D55), the reference 696,131; the API card 18,267 (D54), the index 50,659; the agent edition's header 9,971 of 10,000; the kits 9.08 MB.

## 0.71.1 (2026-10-28)

The genre plan's Milestone 7, closed: its progress row complete.

- **Docs**: `docs/HANDOFF-GENRES.md`: section 9's M7 row with its two commits (`90eec25`, #170; `f8b0cf9`, #171), what each brought, its sizes, the bot, the decisions (D54, D55), `test:changed` for each, the full `npm test` on `main` after each merge, and what is left (the owner's RPG check on the Labs page).

## 0.71.0 (2026-10-28)

Stories and RPG systems: the genre plan's Milestone 7, its second half (7b): the story and rpg modules, and the RPG kit's journey round its battle. Every other kit plays as before (filmed beside v0.70.0: the same pixels), and the battle alone (`#rpg/battle`) films as the kit did.

- **Engine**: the `story` module (`engine/modules/story.js`, after either edition; its manual 1,116 of 1,500 tokens): `E.Story(game, { people, nodes, vars, on })`: people (a name, a portrait, the thing a balloon floats over), nodes of steps (a line or pages, with choices; a condition on any step or choice: a flag, `!flag`, a comparison, `quest:id`, `done:id`, a list of them, a function), `set`, `add`, `quest`, `done`, `emote`, `goto`, `end`, `wait`, and `event` (the game's `on[name]`, after the line closes; `wait: true` holds the talk until `story.resume()`: a shop, an inn, a fight); `vars` that a line's `{$name}` reads; the quest log; balloons over people (!, ?, a heart, dots, a note); `state()` and `restore()` for the save.
- **Engine**: the `rpg` module (`engine/modules/rpg.js`, after either edition; its manual 1,497 of 1,500 tokens): `E.RPG`: items (an icon drawn for each kind, or the item's own sprite), bags of slots or a grid of sizes (`add` all or nothing, `fits`, `place`, `at`), members (stats, growth per level, an experience curve, gear and `compare`, status effects that tick: poison, regen, sleep, stop, silence, haste, slow), a party (items used, an inn's rest, rewards shared by the living, drops), shops, `damage`, encounters by zone, `state()` and `restore`; windows in `E.ui`: `list` (a cursor, a title, scrolling, rows a thumb's height on a phone, `row(px, py)` for taps) and `card`.
- **Engine**: the RPG kit (`#rpg`, `src/starter/40-rpg.js`, its modules story and rpg) is a journey: a title (New game, Continue, Load, the battle alone); Brightwater (an elder with the quest and its key, an inn that autosaves, a shop, a chest, a guard who stands aside, a child and a gossip, a save crystal), lines with markup; an island of 256 x 256 cells (meadows, woods and peaks painted into its chunked floor, beaches, the road north) where fights come by zone and swirl into the battle; the cave in the peaks (a chest, a crystal that heals and saves, the Dread Knight's scene and fight); the way home and THE END. The menu: Items, Equip (each stat's + and -), Status, Quests, Save at a crystal; three save slots and the autosave. The battle is the kit's battle as it was, its own scene (`#rpg/battle`), taking the journey's troops, members and the cave as its place; Run; L turns on AUTO. On a phone the stick walks, TALK and MENU, taps in every window.
- **Engine**: a slice's `parts` names a part that is a scene of its own (`parts: { battle: 'rpg-battle' }`): `#<slice>/<part>` starts there.
- **Tools**: the contract test's stories group (lines, pages, choices and conditions, set and add, quests, events after the line, `wait` and `resume`, balloons, `state` and `restore`) and rpg group (stats, growth and the curve, gear and `compare`, status effects, bags of slots and the grid, the party's items, rest and rewards, shops, damage, encounters, `restore`, the windows' rows and taps). `kits-test`'s `BOTS`: the RPG's bot plays the journey by the keys (the quest, the key, the shop, Equip, the chest, a save, the world, the cave, the knight, home) and loads its save. The phone test's case 5 opens `#rpg/battle`; case 15: rows a thumb can hit, New game by a tap, the stick walks, MENU, Status and back.
- **Tools**: the Labs page: the RPG kit's entry, and a card To check: does the RPG feel like Dragon Quest and Final Fantasy?
- **Docs**: the API card (the modules' lines, the playbook's JRPG row), `AI_GUIDE.md` (the JRPG recipe, the modules), README (the slices, the kits, genre coverage), `docs/HANDOFF-GENRES.md` (7b as built).
- **Docs**: sizes at v0.71.0, cl100k: RPG 234,786 (D52), shooter 217,906 (D52), metroidvania 208,058 (D52), adventure 204,059 (D52), brawler 201,265 (D52), arcade 199,591, roguelike 194,094, platformer 192,714, kart 191,227, animation lab 189,411, stealth 188,650, fighting 188,502, puzzle 179,387, road 173,265; 3D 222,640, 217,447, 292,424; the compact edition 532,876 (D55), the reference 676,447; the API card 18,129 (D54), the index 50,133; the kits 8.56 MB.

## 0.70.0 (2026-10-28)

Stories and big maps, the core: the genre plan's Milestone 7, its first half (7a): floors baked in chunks for big maps, dialog markup and save slots. Every kit plays as before (filmed beside v0.69.1: the same pixels).

- **Rendering**: a `TileMap` of more than 128 x 128 cells (or `chunks: true`) bakes its floor in squares of 128 screen pixels as the camera comes to them, the colors and the GPU lighting's canvas both, one more of the ring round the screen each frame ahead of the camera, and lets the far ones go; `set`, `fill` and `setFloor` re-bake only the squares over what changed; `map.floorBytes()` says what the floors hold. Walls and the water's sparkle are queued from the cells on screen alone. On a 256 x 256 map the floor holds 2.9 MB where one bake would take 253 to 302 MB, and scrolling it takes 0.4 ms a frame on an emulated phone (median; under 6 ms at the 95th percentile). A smaller map bakes as before.
- **Engine**: dialog markup in `E.Dialog` (both editions): `{c=#ffd36a}gold{/c}` a color, `{w=.5}` a pause, `{s=12}slowly{/s}` letters a second, `{shake}..{/shake}` and `{wave}..{/wave}` letters that tremble or bob, `{$name}` a value from `say(text, { vars })` or the box's `vars`; the letters alone are wrapped and typed, and confirm finishes a page past its pauses. Text without markup types and draws as it always has.
- **Engine**: save slots, `game.saves` (section 10k, on the kit diet): three slots and an autosave, each the game's data with its place, level and time played (counted in the game's scenes, not its titles); `write` and `read`, `save`, `load`, `copy`, `erase`, `autosave`, `list`, `latest`; versioned, with `migrate` for older data; a damaged save or one from a newer version refused without an error; blocked storage keeping the saves for the visit; `menu: { saves: true }` puts Save (while `canSave`: a save point) and Load in the pause menu, and `saves.show('save' | 'load')` opens the standard screen (the slots with their place, level, time and date; save, load, copy and erase, asking before a save is lost).
- **Tools**: the views suite's big map (`tools/fixtures/bigmap.html`: 256 x 256 cells in three views, filmed twice; its floor's memory and its frames on a phone; a small map chunked and whole, the same pixels from fifteen cameras); the standard test's save slots (in Node and in a page: storage, a reload, damaged, newer and older saves, blocked storage, the pause menu's Save and Load, the save screen, Erase asking first); the contract test's dialogs group (markup, speed, pauses, values, confirm, wrapping; which maps bake in chunks); the API index reads getters added to a class (`Object.defineProperty(Game.prototype, ...)`).
- **Docs**: the API card (markup, chunked floors, save slots, the JRPG row), `AI_GUIDE.md` (markup, saves), both editions' headers, README's sizes (measured at v0.70.0), `docs/HANDOFF-GENRES.md` (7a as built). D54: the API card's budget raised to 19,000 until the owner's review pass. D55: the compact edition kept whole past 500,000 tokens until then.
- **Docs**: sizes at v0.70.0, cl100k: shooter 217,678 (D52), metroidvania 207,830 (D52), adventure 203,831 (D52), brawler 201,037 (D52), arcade 199,363, RPG 198,343, roguelike 193,866, platformer 192,486, kart 190,999, animation lab 189,183, stealth 188,422, fighting 188,274, puzzle 179,159, road 173,037; 3D 222,512, 217,319, 292,296; the compact edition 500,913 (D55), the reference 640,618; the API card 18,001 (D54), the index 48,981; the kits 8.45 MB. Each 2D kit carries the markup and the card's lines (and those with a TileMap the chunked floor); none carries the save slots yet (the RPG kit will, in 7b).

## 0.69.1 (2026-10-28)

The genre plan's Milestone 6, closed: its progress row complete.

- **Docs**: `docs/HANDOFF-GENRES.md`: section 9's M6 row with its two commits (`ec5bea4`, #167; `f2c076d`, #168), what each brought, its sizes, the bots, `test:changed` for each, the full `npm test` on `main` after each merge, and what is left (the owner's kart and road checks on the Labs page).

## 0.69.0 (2026-10-28)

Racing: the genre plan's Milestone 6, its second half (6b): the drive module, the KART and ROAD kits. Every other kit plays as before (filmed beside v0.68.0: the same pixels).

- **Engine**: the `drive` module (`engine/modules/drive.js`, after either edition; its manual 914 of 1,500 tokens): `E.Car`, an `E.Body` with a heading, its speed along it and a slide across it that grip takes away (`top`, `accel`, `brake`, `turn`, `grip`, `drift`); a kart's hop into a drift that charges a boost (blue, then orange: let go for it), a car's handbrake; the floor's tag under it slowing or boosting it (`surfaces`: grass half speed, sand, dirt, ice, boost pads; read from the TileMap's floor tags or your `ground(x, y)`); walls through the TileMap and `E.Car.collide` between cars; `boost`, `spinOut`; driven by `game.input` (steer, gas, brake, drift; `auto`: the gas by itself) or an intent. `E.Race`: a closed `E.Path` as the racing line, `grid(n)`, laps counted through checkpoints in order (a shortcut counts nothing), the wrong way, places and results; drivers that look ahead, slow for the sharpest bend ahead to the speed it allows, drift, pass, back out of a wall and rubber-band; item boxes (a boost, a shot that flies ahead, a hazard dropped behind) and `use`; `hud(r, racer)` (the place, lap, time, item, countdown, WRONG WAY, FINISH, in each viewport).
- **Engine**: the KART kit (`#kart`, `src/starter/65-kart.js`, family RACING): a circuit in a meadow, its TileMap's cells drawn by `E.Mode7` (asphalt, kerbs, grass in stripes, sand inside the tight bends, boost pads, the chequered line, a low stone wall, a wood of trees past it), six karts with HD drivers (each a rig seated in a kart of boxes drawn from whatever side the camera sees, sorted far to near), three laps, item boxes, drift sparks and boost flames, the map in the corner, the results; VS for two in a split screen (the second joins with 2 or Start on a pad); its own song; on a phone it drives itself forward, the stick steers, DRIFT and ITEM, and an upright screen draws from further back and wider; deep links `#kart/race`, `#kart/vs`.
- **Engine**: the ROAD kit (`#road`, `src/starter/66-road.js`, family RACING): a convertible drawn by code on an `E.Road` of five stretches (the beach, green hills, a tunnel through the cliffs, the desert at dusk, the city at night), each its sky and scenery (palms, trees, rocks, cactus, buildings, signs), traffic in its lanes, bends that throw you outward (the hardest faster than you can steer: slow for them), a crash that spins you back onto the road, two gears, a clock, four checkpoints that give time and the goal; a radio of three songs to pick first; on a phone it drives itself forward, the stick steers, BRAKE and GEAR; deep link `#road/drive`.
- **Engine**: the host's config (since removed, D86) serves `/kits/fighting` and `/kits/metroidvania` (missed in v0.66.0 and v0.67.0), and `/kits/kart`, `/kits/road`.
- **Tools**: the contract test's drive group (top speed along the heading; grip keeping the slide small; a kart's drift sliding wide at speed and its boost; grass at half speed; a wall; two cars bumped apart; a lap through the checkpoints, a shortcut that counts nothing; the wrong way; six drivers finishing three laps round an oval, none stuck). `kits-test`'s `BOTS`: the kart's six karts finish three laps and two players race in a split screen; the road's bot reaches the goal through its four checkpoints. The phone test's cases 13 (DRIFT and ITEM; the gas by itself; the stick steers) and 14 (BRAKE and GEAR; the stick; GEAR changes gear).
- **Tools**: the Labs page: the two kits, and cards To check: does the kart feel like Super Mario Kart, does the road feel like OutRun?
- **Docs**: the API card (the playbook's kart, road and top-down racing rows, the module's line), `AI_GUIDE.md` (the kart, road and top-down racing recipes, the modules), README (the slices, the kits, genre coverage), `docs/HANDOFF-GENRES.md` (6b as built).
- **Docs**: sizes at v0.69.0, cl100k: shooter 215,247 (D52), metroidvania 205,387 (D52), adventure 201,373 (D52), brawler 198,595, arcade 198,025, RPG 195,912, roguelike 191,551, platformer 191,147, kart 188,672, fighting 186,922, animation lab 186,757, stealth 185,978, puzzle 177,824, road 171,700; 3D 221,177, 215,984, 290,961; the compact edition 496,774 (500,000 is the line M0 left for a later decision), the reference 633,476; the API card 17,659, the index 48,043; the kits 8.37 MB.

## 0.68.0 (2026-10-28)

Mode 7 and the road: the genre plan's Milestone 6, its first half (6a): the views racing games are drawn in. The stress test's depth view is drawn by the new mode7 module, pixel for pixel as before (filmed beside v0.67.1: the same pixels); every kit plays as before.

- **Rendering**: the `mode7` module (`engine/modules/mode7.js`, after either edition; its manual 975 of 1,500 tokens): `E.Mode7`, the SNES's view: a camera (`x`, `y`, `h`, `angle` as `E.angleTo` gives it, `pitch`, `fov`) over a flat floor drawn a screen row at a time (a TileMap's `floorTex`, a color function or a canvas, baked once; `outside` or `wrap` beyond it; due north each row a stretched strip of it, at any other heading each pixel sampled); a sky above the horizon (two colors, or a Backdrop turned with the heading); billboards far to near (`rig`: a Humanoid drawn by the engine at the size its distance gives, from the camera's side; `sprite`: a sprite or an `E.anim`; `shape`: one of the engine's shapes; `add`: your drawing); fog with distance; `chase(body)` for a camera behind a body; `project` and `toFloor` (HUD markers, taps); drawing into `r.viewport` in a split screen, each player's camera; `begin`, `rowDepth`, `drawFloor` and `view` for a pass of your own; at the game's own pixels, or `fullRes(game, true)` at the screen's.
- **Rendering**: the `road` module (`engine/modules/road.js`, after either edition; its manual 798 of 1,500): `E.Road`, the pseudo-3D road of OutRun, Pole Position and Road Rash: segments added with eased curves and hills, lanes, rumble strips and alternating colors per stripe, tunnels (walls, a roof, a face round the mouth), scenery placed beside it (sprites, anims or your own drawing, scaled by distance, faded by fog), cars between segments' ends, a crest hiding what lies past it (near to far it finds what shows, far to near it draws), a Backdrop's parallax as it bends (`turn`), the camera's height over the hills; `curveAt`, `yAt`, `hits` and `ahead` for the game, `project` for the HUD; drawing into `r.viewport` in a split screen.
- **Engine**: the stress test's depth view (side scrolling with depth, M) drawn by `E.Mode7`: its camera, floor rows, characters' views, aiming under the mouse and the screen's resolution are the module's; its walls, light pools and fog are its own.
- **Tools**: the `views` suite (`tools/views-test.mjs`, its fixture `tools/fixtures/views.html`: Mode 7 due north, around a track with the sky turning, two cameras in a split screen, and the road): each filmed twice from one seed, the same pixels; Mode 7's two floors (rows due north, pixels at any heading) the same floor; a split screen's two cameras in their halves; each view's frame within the phone test's budget on an emulated phone (1 to 4 ms of 30). The contract test's views group (a floor point projected and back at six headings and three pitches, the horizon, the chase camera, a rig's view from the camera's side; the road's lap, wrap, eased curves and hills, what it hits). The stress suite runs on a change to the mode7 module.
- **Docs**: the API card (the modules' lines), `AI_GUIDE.md` (the modules), README (`npm run test:views`), `docs/LAB-3D.md` (the depth view's module), `docs/HANDOFF-GENRES.md` (6a as built).
- **Docs**: sizes at v0.68.0, cl100k: shooter 214,895 (D52), metroidvania 205,035 (D52), adventure 201,021 (D52), brawler 198,243, arcade 197,673, RPG 195,560, roguelike 191,199, platformer 190,795, fighting 186,570, animation lab 186,405, stealth 185,626, puzzle 177,472; 3D 220,895, 215,702, 290,679; the compact edition 476,351, the reference 610,977 (both carry every module); the API card 17,377, the index 47,139; the kits 7.47 MB. Every kit carries the card's two new lines (161 tokens); no kit carries either module yet (the KART and ROAD kits will, in 6b).

## 0.67.1 (2026-10-28)

The genre plan's Milestone 5, closed: its progress row complete.

- **Docs**: `docs/HANDOFF-GENRES.md`: section 9's M5 row with its commit (`5aaecfa`, #165), its sizes, `test:changed`, the full `npm test` on `main` after the merge, and what is left (the owner's check on the Labs page).

## 0.67.0 (2026-10-28)

Side-view traversal and the Metroidvania: the genre plan's Milestone 5. Every existing side-view page plays as before (filmed beside v0.66.1: the same pixels).

- **Engine**: the Platformer's further moves (section 16c, on the diet with the Platformer), each on request, today's defaults unchanged: `crouch` (down: half as tall, it crawls under a one-tile gap), `ledge` (it catches a ledge falling past it; up or jump climbs on, down drops), `wallCling` (it holds a wall pressed in the air; jump leaps off it), `momentum` (slopes speed it up downhill and slow it uphill past its run speed, down rolls, a charged dash: Sonic without the loops); tile kinds `water` (it swims: less gravity, drag, a stroke on each jump, a leap out at the surface, `hero.swimming`), `rope` (up grabs it: hand over hand, jump off sideways) and `bars` (rising into them it hangs and travels under them); grip on any tile type: `friction` (ice: .15), `carry` (a conveyor), `bounce` (a spring), `crumble` with `respawn` (`level.crumble`, `level.update(dt)` each step); `hero.swingFrom(x, z)` and `hero.release()` (a pendulum from a grapple point or a whip's ring, pumped with left and right, let go with its speed); `level.drawWater(r)` draws water see-through over what swims in it.
- **Animation**: the Humanoid's poses for the new moves: crawling (prone, elbows and knees working), swimming (level in the water, arms stroking, legs fluttering), swinging (hands up on the rope or the bars, the body hanging along it), hand over hand along bars; hanging and climbing a ledge (there before) now from the Platformer's `rigState()`.
- **Engine**: the `rooms` module (`engine/modules/rooms.js`, after either edition; its manual 1,089 of 1,500 tokens): `E.World`, rooms on a grid of screens (PlatformMaps, or TileMaps with `view: 'top'`), an open edge a door to the room past it and an edge with no room past it a wall; crossing slides the last screen away or fades through black, keeps the hero's height or column and its speed, and sets the camera's bounds; `world.seen` and `world.here`, the explored map (`drawMap(g, x, y, cell)`: the cells, the rooms' walls with gaps at their doors, the save and boss rooms, the hero blinking; `shellMap()` for `E.Shell`'s minimap); gates (a tile type with `gate: 'dash'` or `'key:red'`, solid until `world.give(name)`, then open in every room); `save(hero, extra)`, `load()`, `clear()` in `E.store`.
- **Engine**: the METROIDVANIA kit (`#metroidvania`, `src/starter/25-metroidvania.js`, family PLATFORM): a station buried in a moon, twelve rooms in four areas (caverns, a flooded shaft and a shrine under the water, a tower open to the sky, a laboratory); the SPRING BOOTS (a second jump: the green hatch and the tower's climb) and the PHASE DASH (the blue hatch); an arm cannon aimed eight ways (the run-and-gun recipe: up, the diagonals, down in the air, low crouched; a held button stands still to aim) with a charged shot, and a lash (it cuts, knocks shots away and catches rings to swing from; on a touch screen FIRE lashes beside a foe); crawlers, flyers that drop from the ceiling, turrets, drones; the CARAPACE (armored in front, it charges and is dazed by the wall it hits) and the WARDEN (an eye behind plates that part, a fan of orbs, a beam along the floor once hurt), each sealing its room and framed by the camera; the map screen and a corner map; a save room and a recharge station; an item's banner; its own two songs; deep links `#metroidvania/miniboss`, `/boss` (a practice with the abilities given), `/map`; touch: the stick (it aims), JUMP, FIRE, DASH (once found) and MAP.
- **Tools**: the `traversal` suite (`tools/traversal-test.mjs`, its fixture `tools/fixtures/traversal.html`): each of the twelve moves filmed twice from one seed, the same pixels, and seen to happen; the contract test's traversal group (each move in numbers, and none without its option) and rooms group (doors sideways, down a hole and up through one, an open edge a wall, gates, the explored cells, a save that loads back). `kits-test`'s `BOTS`: the metroidvania's bot plays the route by the keys from the landing site to the WARDEN and beats it, the map filling in as it goes, and its save loads back. The phone test's case 12 (three thumb-sized buttons; the stick walks and aims; JUMP; MAP opens and closes the map).
- **Tools**: the Labs page: the metroidvania kit, and a card To check: does it feel like Super Metroid?
- **Docs**: the API card (the Platformer's further moves, the playbook's Metroidvania row, the module's line), `AI_GUIDE.md` (the further moves, the Metroidvania recipe with the eight-way aim, the modules), README (the slices, genre coverage), `docs/HANDOFF-GENRES.md` (M5 as built).
- **Docs**: sizes at v0.67.0, cl100k: shooter 214,734 (D52), metroidvania 204,874 (D52), adventure 200,860 (D52), brawler 198,082, arcade 197,512, RPG 195,399, roguelike 191,038, platformer 190,634, fighting 186,409, animation lab 186,244, stealth 185,465, puzzle 177,311; 3D 220,734, 215,541, 290,518; the compact edition 469,461, the reference 600,644; the API card 17,216, the index 45,741; the kits 7.46 MB. The kits that carry the Platformer (platformer, fighting, metroidvania) carry its further moves, about 4,500 more; every other kit about 1,040 (the card, the platform map's crumbling and water).

## 0.66.1 (2026-10-28)

The genre plan's Milestone 4, closed: its progress row complete.

- **Docs**: `docs/HANDOFF-GENRES.md`: section 9's M4 row with its two commits (4a `5aa84f1`, #162; 4b `bf263aa`, #163), its sizes, `test:changed` for each, the full `npm test` on `main` after each merge, and what is left (the owner's three checks on the Labs page).

## 0.66.0 (2026-10-28)

Fighting: the genre plan's Milestone 4, its second half (4b): the fight module and the FIGHTING kit. Every other kit plays as before.

- **Engine**: the `fight` module (`engine/modules/fight.js`, after the full engine): `E.Fighter`, a Platformer on an `E.FightStage` with a Humanoid: moves on `E.MOVES` names with frame data in frames at 60; hurt boxes from the rig's joints each step and a hit box from the striking fist or foot; hit- and block-stun; mid, low, overhead and throw guards; chip damage; throws and command grabs; cancels into specials once a move connects; juggles (three at most); knockdowns and an invulnerable rise; specials by motion (`'236'`, `'623'`, `'41236'`, `'236236'`, read at the 120 Hz step and mirrored by facing) or by charge (`'46'`, `'28'`); a super meter (a super's flash and freeze); projectiles on `E.Bullets`, one at a time, that cancel each other; teleports; the frame data of its last move (`f.last`). `E.Match`: rounds, the clock, K.O. in slow motion, time over, perfect, win poses, the HUD (life with its drain, the timer, round markers, meters, combo counts; below a phone's corner button) and training (the dummy standing, crouching, jumping or guarding; the boxes; the frame data; player 1's inputs in numpad digits). `E.FightAI({ level, seed })`: a CPU with a reaction time that guards, anti-airs, throws, confirms hits into specials and keeps its range, from its own `E.rng`. `E.FightSelect`: a character select by keys, pads or taps. `E.FIGHT_KEYS`: U, I punch, J, K kick (a pad's X, Y, A, B).
- **Engine**: the FIGHTING kit (`#fighting`, `src/starter/55-fighting.js`, family FIGHTING): RYO the all-rounder (a fireball, a rising uppercut, a spinning kick, a great fireball super), GORM the grappler (a spinning slam, a charged shoulder, a lariat, an overhead axe kick, a super slam), VEX the fast one (a teleport, a flip kick, a dashing elbow, a whirlwind super); a temple courtyard at dusk with a crowd that cheers the blows; VERSUS (a second player joins by keys or a pad; a mirror match gives player 2 the second palette), ARCADE (the other two, then a shadow, each CPU stronger), TRAINING; deep links `#fighting/versus`, `/arcade`, `/training`; touch: the stick (motions work on it) and four buttons, upright at 1.8x; its own song.
- **Tools**: the `fight` suite (`tools/fight-test.mjs`): motions at 120 Hz and mirrored by facing; mid, low and overhead guards; two players on one keyboard and on two pads fight to a KO; the CPU's matches repeat; training's frame data and dummy. The phone test's case 11 (a tap picks a fighter; four thumb-sized buttons; the stick walks; a quarter circle on it and LP throw a fireball, upright and on its side). `kits-test`'s `BOTS`: two CPUs fight a match twice, the same.
- **Tools**: the Labs page: the fighting kit, and a card To check: does it feel like Street Fighter?
- **Docs**: the API card (the playbook's fighting row, the module's line), `AI_GUIDE.md` (the fighting recipe, the modules), README (the slices, the kits, genre coverage), `docs/HANDOFF-GENRES.md` (4b as built).
- **Docs**: sizes at v0.66.0, cl100k: shooter 213,698 (D52), adventure 199,824, brawler 197,155, arcade 196,476, RPG 194,363, roguelike 190,001, animation lab 185,208, platformer 185,108, stealth 184,429, fighting 180,786, puzzle 176,275; 3D 219,746, 214,553, 289,530; the compact edition 433,958, the reference 560,137; the API card 16,879, the index 44,608, the fight manual 1,473 of 2,500; the kits 6.90 MB.

## 0.65.0 (2026-10-28)

Two to four players on one machine: the genre plan's Milestone 4, its first half (4a). A game of one plays as before (every kit filmed beside v0.64.0: the same pixels).

- **Engine**: players (section 10j, on the diet): `game.players` (`[game.input, ...]`, each an input with this API, `player`, `name`, `color` from `E.PLAYER_COLORS`, `device`); `game.allowJoin({ max, onJoin })` lets them in by Start on a gamepad no one holds or 2 on the keyboard, player 2 then taking the keyboard's right half and player 1 the left (`Input.halfKeys(preset, side)`: each half's moves and menu keys, the preset's other actions on its buttons in turn); `game.addPlayer({ pad } | { keys: 'right' })`, `game.removePlayer(p)`. Player 1 reads no pad another holds; the Start that joins is neither a pause nor the new player's first press. Per player: input history (`input.motion` and `input.sequence` read each player's own), prompts (`input.label`), the pause (P2 PAUSED, Paused by P2), a lost controller named by its player, a page each on the Controls screen; `E.Menu` and the starter's menus read every player (`input:` picks one).
- **Rendering**: split screen: `game.splitScreen(n, { layout: 'auto' | 'columns' | 'rows' | 'grid', follow })` (2 to 4) draws the scene once per viewport, clipped from the pass's start, each with its own eased camera inside the bounds (`game.viewports[i].follow(t)`, `.focus(x, y)`; `r.viewport` says which), then `scene.hud(r)`, the dividers and the frame's notes over the whole screen; GPU lighting off while split; a scene's start ends it.
- **Engine**: the BRAWLER's second player: Jack (in blue) drops in by Start on a pad or 2 on the keyboard, on one screen framed to both (`cam.frame`); foes go for the nearer hero; a second panel; the round card shows each player's keys (the preset trimmed to punch, kick, sweep and jump, so each half reads in that order); game over when both are out. Its `bot()`: both heroes clear the first wave.
- **Engine**: the PUZZLE's VERSUS (once a second player is in): two fields side by side from one seed, each played by its own player; two lines or more send rows across (2: 1, 3: 2, 4: 4), rising at the other's next piece; the first to top out loses; a rematch. The menu shows each player's keys.
- **Tools**: the `players` suite (`tools/players-test.mjs`, its fixture `tools/fixtures/players.html`): one player unchanged, two on one keyboard, joining by keys and by a pad, who paused, a lost controller, split screen in columns and a grid of four, and a filmstrip of two cameras. `replay` and `determinism` gain a two-player brawler run; `kits-test`'s `BOTS`: the brawler's two heroes clear a wave, and two CPUs play puzzle versus to a loss.
- **Tools**: the Labs page: two cards To check: the brawler with a friend, and puzzle versus.
- **Docs**: the API card (players and split screen; the playbook's beat-'em-up and puzzle rows), `AI_GUIDE.md` (Players, and the beat-'em-up and puzzle recipes), README (the slices, input), `docs/HANDOFF-GENRES.md` (4a as built), `docs/DECISIONS.md` (D53: `allowJoin` and `splitScreen` for the plan's `join` and `split`).
- **Docs**: sizes at v0.65.0, cl100k: shooter 213,525 (D52), adventure 199,651, brawler 196,982, arcade 196,303, RPG 194,190, roguelike 189,828, animation lab 185,035, platformer 184,935, stealth 184,256, puzzle 176,102; 3D 219,613, 214,420, 289,397; the compact edition 415,182, the reference 536,162; the API card 16,746, the index 42,427; the kits 6.45 MB. Each kit about 1,050 more (the core's input and renderer for players, the card); the brawler and the puzzle about 5,000 (they carry the players section).

## 0.64.1 (2026-10-28)

The genre plan's Milestone 3, closed: its progress row complete.

- **Docs**: `docs/HANDOFF-GENRES.md`: section 9's M3 row with its commit (`9841a03`, #160), its sizes, `test:changed` (the two suites fixed in #160), the full `npm test` on `main`, and what is left (nothing).

## 0.64.0 (2026-10-28)

The arcade: the genre plan's Milestone 3 (`docs/HANDOFF-GENRES.md`): the arcade module, a cabinet of three classics, and the shooter's arcade frame and horizontal stage. Every other kit, and the shooter's vertical stage, play as before (filmed beside v0.63.1: the same pixels).

- **Engine**: the `arcade` module (`engine/modules/arcade.js`, after either edition): `E.Arcade`: scores that float up where they were won, extra lives at thresholds or every so many points, two players taking turns ("PLAYER 2, READY!", each one's stage kept), credits (free play by default) and a continue countdown, high-score tables per game and mode (`E.store`, kept for the visit where storage is blocked) with initials on a letter wheel (keys, pad, or taps a thumb's size on that screen), stage cards and words, the attract mode (a demo after the idle time, the table, the title); its HUD drawn in the playfield's box.
- **Engine**: the ARCADE kit (`#arcade`, `src/starter/32-arcade.js`, family ARCADE): a cabinet title (left and right pick a game, up and down one or two players, a tap on a cabinet plays it) and three games, each its own scene, table, demo and remaster with the classic look on C (a pad's Y) and in Settings: MAZE (`#arcade/maze`: E.gen's braided maze mirrored, a GridMover with a turn asked early kept, four wisps (Blob rigs) each choosing its target its own way through scatter and chase, lantern seeds that turn them blue, the tunnel's wrap-around, a berry, an intermission script), FORMATION (`#arcade/formation`: moths flying in on Catmull paths, forming up, diving on paths of their own, turned by `rot`; a gas giant and nebulae in the remaster), ROCKS (`#arcade/rocks`: turn, thrust and drift, rocks that split, a saucer, hyperspace, glowing vector lines across the wrapping edges of the whole screen). Cabinet art on a wide screen's sides, a marquee and control panel on a tall one; an original song.
- **Engine**: the SHOOTER grows: the arcade frame (the last ship lost brings a continue; a score that makes the table brings initials, then the table) and a horizontal stage (`#shooter/horizontal`, and after the fortress): a crystal cavern with rock above and below, capsules and a power bar of six (SPEED, MISSILE, DOUBLE, LASER, OPTION, SHIELD), up to four options following the ship's past path, guns on the rock, a cruiser looping a closed path while the scroll waits, a core battleship behind three walls; its own song.
- **Engine**: deep links into a part: `#<slice>/<part>` starts the slice with `{ part }` (`#arcade/maze`, `#shooter/horizontal`); the kits' headers name them.
- **Engine**: the roguelike and the puzzle each play a song of their own (the step sequencer's format), as the plan's kits should (3.4).
- **Tools**: `kits-test`'s `BOTS`: the cabinet's bot clears a maze, two waves of moths and two of rocks, and leaves the cabinet alone to see a demo, its table and the title again; the shooter's flies the horizontal stage to its core. The phone test plays each arcade game from the cabinet to its table by taps, keys and a pad (the continue on keys), checks the attract mode, and takes the shooter through its continue and the horizontal stage's initials by taps. The contract tests hold the arcade module on both editions (extra lives, turns, the continue, initials into a table, the attract mode's phases).
- **Tools**: D52: the 2D kits' budget (200,000 tokens) suspended until the owner's review pass: `doctrine-check` and `kits-test` report a kit over it instead of failing (the shooter, 212,477).
- **Tools**: the Labs page: the arcade kit, the shooter's stage 2, and two cards To check: how the three classics feel, and the horizontal stage.
- **Docs**: the API card (the playbook's shoot-'em-up and golden-age arcade rows, the module's line), `AI_GUIDE.md` (the shoot-'em-up recipe with its horizontal stage, a golden-age arcade recipe, the module), README (the slices, the kits, genre coverage), `docs/HANDOFF-GENRES.md` (M3 as built), `docs/DECISIONS.md` (D52).
- **Docs**: sizes at v0.64.0, cl100k: shooter 212,477 (D52), adventure 198,627, arcade 195,251, RPG 193,137, brawler 192,158, roguelike 188,738, animation lab 184,009, platformer 183,881, stealth 183,192, puzzle 170,817; 3D 218,463, 213,270, 288,247; the compact edition 408,362, the reference 527,040; the API card 16,427, the index 41,766, the arcade manual 818 of 1,500; the kits 6.39 MB.

## 0.63.1 (2026-10-28)

The genre plan's Milestone 2, closed: its progress row complete.

- **Docs**: `docs/HANDOFF-GENRES.md`: section 9's M2 row with its commit (`d74f49f`, #158), its sizes, the full `npm test` on `main`, and what is left (the new kits' own songs, in M3).

## 0.63.0 (2026-10-28)

Grids, turns and generated maps: the genre plan's Milestone 2 (`docs/HANDOFF-GENRES.md`): the first modules and two kits.

- **Engine**: the `grid` module (`engine/modules/grid.js`): `E.Grid` (square, or hex with offset rows or columns; `E.Grid.from(map)`), neighbours and distances, A* paths with ties broken one way, Dijkstra's reach with climb and drop limits, lines, symmetric shadowcasting fields of view, flood fills and groups; `E.Fog` (unseen, seen, visible, drawn over the walls too) and `E.tint`; `E.GridMover` (Pac-Man's buffered turn, Sokoban's push); `E.Turns` by speed, charge time, phase or ATB. It loads after the agent edition too.
- **Engine**: the `gen` module (`engine/modules/gen.js`): rooms and corridors, BSP, caves (kept connected), mazes (backtracker, Prim, braided) and Poisson scatter, from a seed, as ASCII rows a TileMap reads; `E.gen.mark` puts spawns on the floor.
- **Engine**: the ROGUELIKE kit (`#roguelike`, `src/starter/45-roguelike.js`): ten generated floors of a torch-lit crypt to the Amulet, fields of view and fog, turns by speed (bats twice, slimes half), bump to attack, potions, scrolls of mapping and better blades, stairs through an iris, a tombstone and the results; rigs that walk each step in a tween; tap a cell to walk, the stick to step, WAIT, POTION and SCROLL.
- **Engine**: the PUZZLE kit (`#puzzle`, `src/starter/35-puzzle.js`): falling blocks by today's rules (a bag of seven, the next five, hold, a ghost, SRS kicks, lock delay with 15 resets, the guideline's speeds) and falling pairs that pop in groups of four and chain; a mascot that cheers and winces; drag, tap and flicks on a phone.
- **Tools**: `kits-test` runs each slice's `bot()` to its end (`BOTS`: the roguelike wins its ten floors, the puzzle clears lines); the phone test taps the new titles, walks the roguelike by a tap, and drags and taps the puzzle; the contract tests hold the grid's paths, reaches, fields of view (symmetric), hex, turns and movers, and `gen`'s same rows for a seed, every floor joined.
- **Tools**: the Labs page's **To check** section: what only a person can judge (feel, sound, a real phone), each card with what to do, what to look for and a button to the place (`src/labs.json` `check`: `at`, `look`); the first two are the new kits.
- **Docs**: the API card (the playbook's puzzle and roguelike rows, a line per module), `AI_GUIDE.md` (the modules, the puzzle and roguelike recipes), README (the slices, the kits, genre coverage), `docs/HANDOFF-GENRES.md` (M2 as built: `fog.draw` and `E.tint` for `r.cells`, the kits' files and families, the bots in `kits-test`).
- **Docs**: sizes at v0.63.0, cl100k: adventure 198,265, shooter 195,173, RPG 192,775, brawler 191,796, roguelike 188,087, animation lab 183,647, platformer 183,519, stealth 182,830, puzzle 170,154; 3D 218,263, 213,070, 288,047; the compact edition 368,720, the reference 485,534; the API card 16,227, the index 40,614, the grid manual 1,216 of 2,500, gen's 691 of 1,500.

## 0.62.1 (2026-10-28)

The genre plan's Milestone 1, closed: its progress row complete.

- **Docs**: `docs/HANDOFF-GENRES.md`: section 9's M1 row with its commit (`c9de150`, #156), what `npm run test:changed` caught on the way, and the full `npm test` on `main`.

## 0.62.0 (2026-10-27)

Motion, timing and presentation in the core: the genre plan's Milestone 1 (`docs/HANDOFF-GENRES.md`). Every existing kit, Emberdeep and the reference editions play exactly as before (filmed beside v0.61.1: the same pixels).

- **Engine**: tweens (`game.tween(target, { x: 10 }, seconds, { ease, delay, repeat, yoyo, onDone, keep })`) and scripts (`game.script(function* () { yield .5; yield E.until(fn); yield tween; yield E.all([...]); })`) on game time: paused with the game, still in hit-stop, slowed by `timeScale`, ended with the scene unless kept, the same timeline at 60, 90, 120 and 144 Hz.
- **Engine**: `E.ease` has Penner's set (sine, quad, cubic, back, elastic and bounce, each in, out and inOut; `linear`).
- **Engine**: `E.Path(points, { closed, smooth: 'catmull' })`: `length`, `at(d)` (a point and its heading by distance along), `nearest(x, y)` (a racer's progress), `draw(r)`.
- **Rendering**: sprite frames (`E.anim(frames, fps, { loop, pingpong })`, or a sheet cut into frames, drawn by `r.sprite(x, y, z, anim, { t })`), turns and scale (`rot`, `steps`, `scale` on `r.sprite` and `px.sprite`: whole pixels, cached in 16 or 32 steps; `E.rotSprite`) and palette swaps (`E.recolor`).
- **Engine**: wrap-around: `E.wrap(v, lo, hi)`, `E.wrapDiff(a, b, size)`, and `wrap: [w, h]` on `r.sprite` and `r.actor`.
- **Rendering**: transitions: `game.go(name, data, { fade: 'wipe' | 'iris' | 'mosaic' | 'swirl' | 'dissolve' | 'white' | 'black', seconds, at })`; reduce motion makes each a plain fade; a number of seconds still works as before.
- **Rendering**: weather: `game.weather = { kind: 'rain' | 'snow' | 'ash' | 'leaves' | 'sand', amount, wind, lightning }` falls through the world's height in ground views and in parallax layers in side and overhead views, splashes or settles on the floor, flashes and thunders; its own seeded stream (never `Math.random`), pooled, ended with the scene. `E.WEATHER` holds the kinds.
- **Engine**: input sequences: `input.motion('236', 'attack', { facing })` in numpad notation, mirrored by facing; `input.sequence([...], { window })`; `input.history`, the last second of directions and presses.
- **Engine**: the camera: `cam.window` (a dead zone), `cam.snapY` (height followed on landing), `cam.frame(targets, { margin, zoom })` (several things kept in view, zooming out as they part).
- **Rendering**: a screen filter, a standard setting under Display: clean, scanlines or CRT, drawn as the picture reaches the canvas, never on the game's buffer, and off under a test harness.
- **Tools**: each of these is a section of the core on the kit diet (1b, 2b, 10d to 10i), reached from the core through `HOOKS` and `FADES`; `DIET`'s new `names` match the strings and option names a kit writes (`{ fade: 'iris' }`, `{ rot }`). Every kit grows by about 2,500 tokens (1,600 of engine, 1,000 of card): adventure 197,866 (2,134 left), shooter 194,774, RPG 192,376, brawler 191,397, animation lab 183,248, platformer 183,120, stealth 182,431; 3D 218,048, 212,855 and 287,832; the compact edition 341,273, the reference 453,334.
- **Tools**: `tools/motion-test.mjs` (the `motion` suite, `npm run test:motion`) films every transition beside the plain fade (and the plain fade under reduce motion), every weather twice from one seed, and the screen filter on the canvas; the contract tests hold the tweens, scripts (at four refresh rates), paths, frames, turns, swaps, wrap-around, sequences, camera and weather. `api-index` reads members put on a namespace with `Object.assign(ease, { ... })`. A card's example named `full-...` (```` ```js full-script ````) runs in `contract-test` on the full engine only.
- **Docs**: the API card (Motion and timing; 16,012 of 18,000 tokens), `AI_GUIDE.md` (motion and timing, the camera's window and framing, special moves, transitions, the screen filter), the agent edition's header (what the full engine adds), `docs/HANDOFF-GENRES.md` (M1's facts as built).

## 0.61.1 (2026-10-27)

The genre plan's Milestone 0, closed: its facts checked against the code as merged, and its progress row complete.

- **Docs**: `docs/HANDOFF-GENRES.md`: every statement of 3.2, 3.3 and M0 checked against v0.61.0, and six put right (the tools that take the engine's loader, which include `test-run` and not `kits-test`; a module's words for loading after the full engine only; the API card's one line on modules until the first module; every kit keeping the shapes and the core library; `kits-test`'s play-to-the-end check arriving with M2's first new kit; a kit's engine on the diet in the words table); section 9's M0 row with 0b's commit (`2ad644f`) and the full `npm test` on `main`.

## 0.61.0 (2026-10-27)

The kit diet: every 2D kit under 200,000 tokens, pixel for pixel as before, each slice with a proof; the starters' title menus by family. The second half of the genre plan's Milestone 0 (`docs/HANDOFF-GENRES.md`).

- **Engine**: the Platformer is a section of its own (16b, a banner in the core; nothing else moved), so the kits that never use it leave it out.
- **Tools**: the kit diet (`DIET` in `tools/build.mjs`, `tools/diet.mjs`): a genre kit's engine leaves out the core's sections its game never calls, worked out from the code (acorn reads the core's top-level statements; what the kit's shell, slice, sets, modules and, in 3D, the 3D engine call). A statement that extends a left-out class goes with it; a name kept code needs stays; what goes answers with a stub that warns once (a constructor throws) naming its section and the full engine. The kit's header lists what it left out and names the file for a game of several genres. 2D kits: adventure 195k tokens (was 203k), shooter 192k (208k), RPG 190k (205k), brawler 188k (205k), animation lab 181k (195k), platformer 180k (207k), stealth 180k (188k); 3D kits 215k, 210k and 285k (241k, 236k, 311k).
- **Tools**: `tools/kits-test.mjs` (the `kits` suite, `npm run test:kits`): every kit's title and its slice's proof run twice (the same hash, no errors, no stub called), the 3D kits served on WebGL 2, the reference editions' title menu (families, keys, a click, scrolling); `--compare <dir>` films every 2D kit's title and play beside another build's and fails on any pixel that differs. Every 2D kit, filmed beside the build without the diet: the same pixels.
- **Tools**: `doctrine-check` holds the kits' budgets (D51): every 2D kit at most 200,000 cl100k tokens, a 3D kit no larger than at v0.59.3. A change to a module runs the `kits` suite on the kits that carry it; acorn is a declared dev dependency; `npm run test:modules`.
- **Engine**: each 2D slice has a proof, `run(n)` (`__game.scenes.adventure.run(600)`): n fixed steps of scripted play (a walk with the sword out, a run through the graveyard, a bombing run, the party on AUTO, a street fight, the animation list, the rooftops) from a seed, a hash of how it went, the same every time; the shell's `proof()` enters the slice afresh on a game clock at 0 with `Math.random` seeded, and puts back what a slice keeps between visits (the platformer's rig, the animation lab's rigs and choice).
- **Engine**: the starters' title menus group the slices by family under headings (ACTION ADVENTURE, PLATFORM, FIGHTING, ARCADE, RPG, TOOLS; in 3D ACTION ADVENTURE, PLATFORM, SHOOTER): two columns on a wide screen, one column that scrolls where it won't fit (keys, the mouse, a tap; a finger drags the list), the lineup of heroes still the art. A genre kit of one slice keeps its plain menu and its title as it was.
- **Docs**: D51 (the kit diet, superseding part of D32; the kits' budgets); `AI_GUIDE.md` (Kits and the diet: which file for which game, the proofs); `README.md`'s editions table with the new sizes and the new suites; the plan's design (3.3, the diet as built; 3.5, a core addition that not every game calls gets a section of its own on the diet) and its progress.

## 0.60.0 (2026-10-27)

Engine modules: a general system in a small file of its own that loads after the core, so a game carries only the systems it uses. The first half of the genre plan's Milestone 0 (`docs/HANDOFF-GENRES.md`); no game changes.

- **Engine**: `engine/modules/<name>.js`: one general system each, loaded after the core (or the agent edition, where its manual says so) and attached to `My3D2dge`; its header is its manual, with what it holds, its API, a complete example and its rules (`engine/modules/README.md`). `dist/my-3d2dge.js` and `.min.js` are the core and every module in one file; the reference editions carry every module; a kit carries the modules its slice names in its header (`@modules grid gen`), each in a `<script>` of its own after the engine, and says so in its header; the examples pages carry none.
- **Tools**: `tools/engine-lib.mjs`: the engine as every tool loads it, the core or the agent edition and then its modules in order (the build, `contract-test`, `standard-test`, `agent-test`, `api-index`, `assets-test`, `doctrine-check`). `contract-test` runs each module's examples on the editions it loads after, `agent-test` runs them after the agent edition (`--only modules`), the API index gives each module a section after the core's, and `doctrine-check` counts each module's manual (1,500 tokens; 2,500 for the four the plan names) and holds modules to the public API.
- **Tools**: `tools/modules-test.mjs` (the `modules` suite): a fixture module and a slice that names it (`tools/fixtures/`, never shipped) go into a copy of the repository, and the repository's own tools prove the whole path there: built into its kit and left out of the others, its manual counted, its example run on both editions, its names indexed, its kit played.
- **Tools**: `npm run test:changed`: a change to a module runs `contract`, `agent`, `modules` and the phone test of the kits that carry it (`kit3d` for a 3D kit), not every suite; the engine's loader runs everything, as the engine does. `tools/version.mjs` keeps the modules' manuals in step.
- **Tools**: the handoff package's `my-3d2dge.js` is the core and every module, and `modules/` holds each on its own, to load after the agent edition.
- **Docs**: the budgets for the genre plan (D50): the API card 18,000 tokens (was 15,000), the API index 52,000 (was 40,000), a module's manual 1,500 (2,500 for `grid`, `fight`, `strategy` and `physics`); the agent edition's header stays at 10,000 and has a line on modules. The API card, `AI_GUIDE.md` (Modules), `README.md`, `CLAUDE.md`, `DOCTRINE.md` and the handoff README say how modules load and where they go.

## 0.59.4 (2026-10-27)

The plan for every genre of the era, from the early 80s to the late PS1: what the engine and its kits have, what each family of genres lacks, and the milestones that add it, each with a kit to copy.

- **Docs**: `docs/HANDOFF-GENRES.md`: a review of v0.59.3 against the era's genres (what converts well, what backs each family today, what it lacks, measured: the kits' tokens, the manuals' budgets, one player, a floor baked whole, the music on the audio clock), the design rules (general systems in small module files that only the kits using them carry; a kit diet that leaves out the core's sections a slice never calls, so every 2D kit fits 200,000 tokens), and seventeen milestones (M0 to M16) from room to grow to the 3D era, each with what it adds, when it is done, its effort level and its `/goal` line.
- **Docs**: `README.md`'s genre coverage points to the plan.

## 0.59.3 (2026-10-27)

The site costs less to keep on its host, and plays the same: the host bills every deployment it keeps by its size (about $1.24 a day by late October, nearly all of the bill past the plan), so previews are a third the size and a push that changes nothing the site serves deploys nothing.

- **Tools**: `tools/stamp.mjs` leaves the CMU library (`examples/cmu-lib`, about 68 MB of a deploy's 100, unchanged since v0.26) out of a preview (the host's preview flag, or `--preview`); the host's config (since removed, D86) sends a preview's `/cmu-lib/` requests to the live site's copy, so the Mocap Lab's library plays there as before (D49).
- **Tools**: the `ignoreCommand` in the host's config (since removed, D86) skips a deployment when nothing it serves changed since the branch's last one (only `src/` and `tools/`, which the deploy leaves out, other than `tools/stamp.mjs`); a branch's first deployment, or a commit it can't compare, still builds.
- **Docs**: `README.md` says what a preview leaves out and which pushes deploy nothing; `docs/DECISIONS.md` logs D49.

## 0.59.2 (2026-10-21)

The docs brought up to date with v0.59.1: the 3D labs are gone, the 3D shooter kit is listed, the sizes are measured again.

- **Docs**: `DOCTRINE.md`'s principles table no longer names the 3D labs (deleted in v0.51.4, D44) or a grandfathered `_w`: the 3D proof hash and the banned-API check are `kit3d-test`'s, and v0.52.0 emptied the private-name list; its benchmark paragraph says the next plan took its themes up and no run has measured it yet.
- **Docs**: `README.md` and `AI_GUIDE.md` list the 3D shooter kit beside action and platformer (`#shooter`); README's token counts are measured at v0.59.1 (2D kits 188k to 208k, 3D kits 236k to 311k, compact 329k, full 434k, the agent edition 105k), and it says Temporary is empty and the API card is just under its 15,000.
- **Docs**: `docs/DECISIONS.md` marks D3, D9 and D27 superseded in part by D44 (the 3D labs were deleted, not kept or moved) and finishes D6's progress (v0.52.0); `docs/FEEDBACK-LOG.md` has a watch theme for the look's remainder (F4.2's merging figures, F6.2's empty fields); `docs/ASSET-IMPORT.md` names the 3D engine where it named the deleted prototypes.
- **Docs**: `docs/HANDOFF-COOP.md`, still on hold, says what changed since it was written and gives its budgets as of v0.59.1 (the API card has 40 tokens left for co-op's one line).

## 0.59.1 (2026-10-19)

The next plan is done: folded into the docs and deleted.

- **Docs**: `docs/HANDOFF-NEXT.md` is deleted (`git show 4746448:docs/HANDOFF-NEXT.md` reads it). Its calls are D45 to D48, its user-facing parts are in `API.md` and `AI_GUIDE.md`, and what it left out is in `docs/FEEDBACK-LOG.md` as themes of their own: a dialogue piece in `E.Shell` and a turned three-quarter view as **watch**, pitched roofs for `TileMap` types and GPU lighting in headless checks as **deferred**. The five threshold themes there say **taken up**, and each point they counted says the version that took it up.

## 0.59.0 (2026-10-19)

Phase 7 of the next plan: `E.Mover` glides, and climbing, gliding and sprinting spend stamina (D48).

- **Engine**: `glide: true`: a jump press in the air, `glideMin` over the ground, opens a glide (`mover.gliding`): it sinks at `glideSink`, flies at `glideSpeed`, takes no fall damage, rises over an updraft (`lift`: a speed, or a function of the mover), and closes on a press, on landing, or at a wall (a climber takes hold). `rigState()` hangs the rig under it, hands up.
- **Engine**: `staminaMax`: climbing, climb jumps, gliding and sprinting spend `mover.stamina` (`tire`), standing refills it (`staminaRegen`); at 0 it lets go of the wall, closes the glide and can't sprint (`mover.exhausted`) until a third is back.
- **Engine**: the template game's hero glides off the roof under a sail it draws, with a stamina bar in its HUD.
- **Tools**: `tools/contract-test.mjs` checks opening a glide, its sink, an unhurt landing (where a plain fall hurts), closing it with a press, an updraft, and stamina running out on a wall and refilling.
- **Docs**: `API.md` and `AI_GUIDE.md` describe both; `API.md`'s controller diagnostics are the index's now, for room (14,960 tokens of 15,000).

## 0.58.0 (2026-10-19)

Phase 6 of the next plan: `E.Mover` climbs any wall (D48).

- **Engine**: `climbAny: true`: a jump press at a wall too tall for a ledge, on the ground or in the air, takes hold (`mover.wall`); the stick climbs it as the screen shows it (up the screen is up the wall; an AI's intent: `move: [along, -up]`), it turns outer and inner corners, a jump press leaps up (`E.ACTIONS.climbJump`, which ends on the wall: an action's `hold: true`) or, pulled away, pushes off; near the top it pulls up (`climbUp`), at the floor it stands, crouch lets go. `map.wall(from, dir)` gives the face ahead: its point, normal, top and facing.
- **Animation**: the rig's climb cycle advances with sideways speed too, so climbing along a wall animates.
- **Engine**: the STEALTH slice's hero climbs any wall (`climbMax: 30`: higher roofs are climbed, not jumped onto); the template game's hero is a Mover that climbs its roof, where it had its own pull-up on a Body (its test takes hold, climbs and pulls up).
- **Tools**: `tools/contract-test.mjs` checks taking hold (and a plain Mover jumping instead), climbing up and along, rounding a corner, the climb jump, pulling up, letting go, and `map.wall`.
- **Docs**: `API.md` and `AI_GUIDE.md` (Mover and actions) describe it.

## 0.57.0 (2026-10-19)

Phase 5 of the next plan: walls with depth, and the floor to the edge of the screen (D47).

- **Rendering**: wall faces take the shapes' view-relative light (`map.light` null, the default; a direction still works): in iso the south face is lit and the east face a shade darker, where both were the same colour, and in three-quarter the front faces sit below the bright tops. A lit edge runs where a top meets each face drawn below it, and a crease down each corner where two faces meet, so a pillar in front of a wall no longer reads as one flat plane (F4.2). Both editions.
- **Rendering**: a ground view's floor runs on past the map: the floor mirrored back over the edge, darkening over 48 units into one colour that fills the rest of the screen (`map.outside`: a colour, or `false` for the old empty edge). No ground view shows a void around the level (F6.2's black void under a clipped sky). Both editions.
- **Docs**: `API.md`'s backdrop step is for side views (a ground view's floor runs to the screen's edges) and names `outside`. The template and the STEALTH slice no longer draw a sky the floor covers.

## 0.56.0 (2026-10-19)

Phase 4 of the next plan: the x-ray shows a hidden body clearly, and only when something hides it (D46).

- **Rendering**: in the smooth style (`E.style.trans` 'alpha', the default) the hidden part is a translucent tint (45%) with a 1-px outline (`r.xrayOutline`, '#e8fdff'; `xray.outline: false` for none); the checker stays for 'dither'. An occluder rising less than `E.HEIGHTS.level` (8) above the actor's feet hides nothing (the roof it stands on, a cut-down wall), and a prop or shape lower than `E.HEIGHTS.chest` (22: grass, crates, barrels) doesn't hide by default (`hides: true` still makes one). Judges took the old cyan dither on the hero's feet for a glitch (F2.2, F3.2).
- **Tools**: `tools/contract-test.mjs` pins the rules: a tall wall or a pillar shows the hero through it, a cut-down wall or low grass doesn't, `hides: true` makes a low prop hide, the outline is on by default and `outline: false` leaves it out.

## 0.55.0 (2026-10-19)

Phase 3 of the next plan: `E.Shell` in the template and the stealth starter.

- **Engine**: the STEALTH slice's interface is `E.Shell`'s HTML: the objective with its distance (ABOVE YOU), health as pips, guards down, Hidden, Hunted or Crouched, a Take down or Parry prompt with the player's own key, the keys, toasts for its messages and a results screen at the end. The guards' marks stay in the world. The template game's HUD is `ui.hud` too (the objective with its distance, the alert bar, the keys); its title and end screens stay pixel art.
- **Rendering**: `E.Shell`'s keys row has a dark backing, so it reads over bright walls.
- **Docs**: `AI_GUIDE.md` says when a HUD is pixels and when it is `E.Shell`'s HTML (a modern adaptation), and points to the STEALTH slice; `API.md`'s hand-back checklist says the same. The plan's template line is amended: its end screen stays pixel art, which its headless test presses start on.

## 0.54.0 (2026-10-19)

Phase 2 of the next plan: lighting is a step of the look, shown working where builders copy from (D45).

- **Docs**: `API.md`'s Look target has a step 9, "Light every scene" (canvas lighting in a scene's `enter`, a few lights each draw, `game.enableGPU` for shadows in ground views), and the hand-back checklist says "lights"; the boot and the player's zoom are pointers to `AI_GUIDE.md` now, to make room. `AI_GUIDE.md`'s Lighting says why canvas lighting leads (it draws the same in every browser and check) and how to match the two ambients. The agent edition's header names `game.lights` and `game.enableGPU` among the full engine's extras.
- **Rendering**: GPU lighting falls back to canvas lighting by itself where it can't draw (no WebGPU, still loading, a side view): `game.lights.on` is true then, and `gpu.fallback = false` keeps such frames unlit. A game that only called `enableGPU` had no lighting at all without WebGPU. The fields canvas lighting reads are set and documented (`darkness`, `tint`, `screen`, `r.glowMask`), and `lights.add`'s comment says `color` works in both lightings.
- **Art**: the template game and the STEALTH slice are lit at dusk: an ambient, street lamps (`r.prop('lamp', ..., { light: true })`), the gem's and the ledger's glow, the gate. The STEALTH slice lights on a computer only: the pass costs it 4 to 6 ms a frame (measured: 7.7 ms unlit, 14 ms lit, headless), so a phone keeps its frame rate, as the ADVENTURE slice's Auto lighting does (the phone test's pacing check caught it). The ADVENTURE slice gives its canvas fallback the same mood as its GPU ambient.

## 0.53.0 (2026-10-19)

Phase 1 of the next plan (`docs/HANDOFF-NEXT.md`): the cards answer what the benchmark runs read the engine's source for.

- **Docs**: `API.md` says where to look a name up (grep `API-INDEX.md`, members under instance names, not the engine's source), and gains the facts the runs went to the source for: the rig's traversal keys (`crouch`, `sprint`, `hang` and `hangZ`, `flip`, `land`), the third-person preset's keys and actions, what `map.bounds` returns, the scene fade (`game.fadeTime`, `{ fade: 0 }`), `game.hitstop`, `Dialog`'s modality, its last-page choices and its constructor, and that a hood takes `colors.hair`. The Mover is `mover` on the card and in `AI_GUIDE.md`, as the index files it. Room came from the sessions and motion-clip bullets, now pointers to `AI_GUIDE.md` (14,843 tokens of 15,000).
- **Docs**: the agent edition's header names `API-INDEX.md` (a † marks the full engine's names) and `down` among the rig's keys.
- **Tools**: `tools/api-index.mjs` makes headings of the lettered sections (10c BOOT, 17c MOVER, 17d PERCEPTION, 21c PROPS, 21d SHELL, 21e SHAPES, 21f CORE LIBRARY), which the engine's header cites; they were filed under 10b, 17b and 21b.
- **Engine**: the doc comments the index is built from gain `talk.say`'s `auto`, `modal`, `place`, `y` and `alpha` and when `update` returns true, `rig.update`'s `vz`, `land`, `expr`, `run` and pose `'block'`, `r.actor`'s `emissive`, and the hood's colour.

## 0.52.0 (2026-10-19)

The engine's private names that the engine tier still used are public now, so nothing outside `engine/` reaches past the API: the grandfathered list is empty.

- **Engine**: `game.fail(where, err)` reports an error in game code without stopping the game (logged once, in `game.errors`, on the error panel; it was `_fail`). `game.shownNote` is the note `game.note()` shows, for a game that draws it its own way (was `_note`). `game.audio.applyVolume()` applies `musicVolume`, `sfxVolume`, `volume` and `mute` after setting them directly (was `_levels`). `game.lights.refresh()` rebuilds the darkness bands after `dark`, `levels` or `glow` change (was `_build`). `map.isFront(cx, cy, view)` says which walls cutaway lowers, and a map may replace it (was `_isFront`).
- **Rendering**: `r.actorNow(x, y, z, drawFn, o)` draws an actor at once over what is drawn so far, with `r.actor`'s options (it wrapped `_composite`).
- **Animation**: `rig.solvePose()` sets `rig.J` from the rig's state each step, and a clip player wraps it on one rig (was `_pose`); `rig.lastView` is the view the rig last drew with (was `_lastView`; Emberdeep's own rigs set it too).
- **Emberdeep**, **Mocap**, **Tools**: Emberdeep, the mocap player and the 2D stress test use the public names; `tools/doctrine-check.mjs` grandfathers nothing and points a new use of each old name at its public twin.
- **Docs**: `API.md` names the new members; the body contract (`docs/CHARACTERS.md`) says `this.lastView`.

## 0.51.5 (2026-10-19)

- **Docs**: the next plan (`docs/HANDOFF-NEXT.md`) takes up the five themes the feedback log has at their threshold: lighting's place in the manuals, the cards' part of reading the source, the look (the x-ray, three-quarter walls, the iso void), `E.Shell` in the template and the stealth starter, and climbing any wall and gliding in `E.Mover`. Each is checked against the code and split into eight phases. The feedback log's rows point to it.

## 0.51.4 (2026-10-19)

Temporary is empty: the three prototypes on the Labs page answered their questions and are deleted (D44).

- **Tools**: the 3D Proof (`/lab-3d`), the 3D Prototype (`/stress-world`) and Vesper's interface on `E.Shell` (`/vesper-ui`) are gone with their sources, their checks (`tools/lab3d-test.mjs`, `tools/stress-world-test.mjs`) and their Labs entries. Their addresses lead to the 3D starter (`/3d`) or the Labs page. The 2D stress test's link for chase, first-person and fly cameras opens the 3D starter. `tools/kit3d-test.mjs` checks the vendored libraries' checksums now (`tools/vendor-3d.mjs --check`), and runs when that tool changes.
- **Docs**: `docs/LAB-3D.md` stays as the 3D labs' record and says where their code is in git. `docs/ENGINE-3D.md`, `DOCTRINE.md`, `AI_GUIDE.md` and `CLAUDE.md` stop pointing at the deleted pages. D44 gives the call: none graduates, because each would be a second, private 3D engine held to the engine tier.

## 0.51.3 (2026-10-19)

- **Emberdeep**: the game reads where a point of a rig sits through the public `rig.worldOffset(p)`, not the engine's private `_w` (loot, monsters, bosses, the town's NPCs and held items, the inventory's paper doll); a dead workaround that set every new monster's `stunT` to 0 is gone (`spawnMonster` sets it).
- **Characters**: the body contract names `worldOffset(p)` instead of `_w(p)`: the Codex and Dan rigs, `checkRig` and the template of `npm run new:character` follow it (`docs/CHARACTERS.md`).
- **Tools**: `tools/doctrine-check.mjs` no longer grandfathers Emberdeep's `_w`.

## 0.51.2 (2026-10-18)

- **Docs**: the co-op plan (`docs/HANDOFF-COOP.md`, still on hold) gives each phase the next minor version when it merges: the numbers it first gave them (v0.47.0 to v0.52.0) went to the 3D shooter kit.
- **Tools**: a comment in `tools/build.mjs` no longer says `vendor/` goes with the 3D Proof lab (the 3D engine and its kits load it, D27).

## 0.51.1 (2026-10-17)

Drawing between steps finished, after a review of v0.51.0.

- **Rendering**: between steps the engine also interpolates moving platforms (riders slid on them), each actor's facing, the camera's roll, and orthographic cameras; a cape, hair and a blade's ribbon move with their body (they detached); time stopped (`timeScale` 0) and the frame a hit-stop starts show the last step whole (they were drawn part way, then jumped); a pose `onDraw` changes in place counts as the game's; and the actors' positions are put back even if drawing throws. The shooter shows a hit-stop's first frame whole too.
- **Tools**: `tools/phone-test.mjs` measures the whole real-clock pacing sequence (a light run, then a heavy one) once more when a reading misses: the full suite on v0.51.0 failed once with the screen read as 60 Hz (the light run that reads it fell to 60 Hz on a busy machine); v0.51.0 re-measured only the heavy run.

## 0.51.0 (2026-10-17)

The 3D engine draws every kit evenly at any refresh rate, as the shooter already did.

- **Rendering**: `world.draw` puts the actors and the camera part way between the last two steps (`game.alpha`): the steps run 120 times a second, so a 144 Hz display showed one frame in six again in every 3D kit (measured at 144 Hz, the camera's move from frame to frame varied by 45% in the platformer and the action kit, with 33 of 198 frames repeated; now 2.3% and 4.0%, none repeated). A pause or a hit-stop shows the last step as it is, an actor that jumped (a respawn) is drawn where it is, and a camera pose the game sets in `onDraw` is placed as set; actors' positions are put back exactly after the frame, so the steps never see them moved.
- **Tools**: `tools/phone-test.mjs` measures the real-clock pacing once more when the first reading misses (the full suite on v0.50.1 failed once with the browser itself at 60 Hz before the pacer had chosen, and passed when run again); a pacer that never paces still fails.
- **Docs**: the 3D engine's manual and `docs/ENGINE-3D.md` say a frame between steps is drawn part way.

## 0.50.1 (2026-10-17)

- **Tools**: `tools/ed-clips-test.mjs`'s gallery check waits, frame by frame, for each take to start (up to 3 s) before it reads the hero: it waited half a second of wall time, and the full suite on v0.50.0 failed once with the previous take still on (it passed when run again).

## 0.50.0 (2026-10-17)

The shooter measured at real speed, frame by frame at 60, 90, 144 and 240 Hz with scripted mouse and keys, instead of judged from stills: what moved unevenly or jumped in a frame is fixed.

- **Rendering**: the shooter draws the camera, the soldiers and grenades part way between the last two steps (`game.alpha`) and runs its drawing on that clock (`drawT`): the steps run 120 times a second, so a 144 Hz display showed one frame in six again and motion juddered (the camera's move from frame to frame varied by 45% at 144 Hz; now 0.2% at 90, 144 and 240 Hz, as at 60). A pause or a hit-stop shows the last step as it is.
- **Engine**: third person turns with the newest mouse moves on the frame they arrive, as first person did (it waited for the next step).
- **Engine**: the camera over the shoulder takes what a wall behind asks fast and gives it back slowly, and never goes past the wall: a stone passing behind it made it jump in half a unit for a frame.
- **Engine**: aiming down the sights slows the mouse and the stick with the zoom (it changed all at once halfway in), and the view's recovery after a burst speeds up gradually (it changed rate at a stroke 0.12 s after the last shot).
- **Engine**: the player stops against a standing soldier and steps over a fallen one (the engine's heroes pass through each other: walking on after a punch put the camera inside the target, the screen filled with its insides); a body the first-person eye is inside isn't drawn.
- **Engine**: the 3D engine's heroes no longer stop dead for a step: Rapier's character controller, pressed by a step's gravity into a floor it already touches, now and then slid nowhere, and the move is then tried again along the floor (4 steps in 3,856 on the drop point's pad, one every few seconds of walking; now none).
- **Animation**: feet and hands blend into a new job over a tenth of a second (a stride ending, a slide, a jump, a ledge caught or let go) instead of jumping there; a foot on the ground stays where it was put down while the body turns, slows or changes way over it (up to half a stride from the gait's place, which shrinks to nothing through a stop), and the swing carries it on from where it left; the hips go down to the feet on a stiff spring (they sprang up 11.6 units in a frame after a landing); in first person the hands leave the ledge as the arms come back over the top (they jumped 25 units in a frame), and the gun goes down for a climb and comes back on a spring; in third person the rifle is slung for a climb and back, eased.
- **Tools**: the shooter scene exposes `player` (the soldier's joints) and `viewModel` (the first-person gun's frame and hands) for tools that measure motion.
- **Docs**: `docs/ENGINE-3D.md` says a world draws its last step as it is, and what a game does about it.

## 0.49.1 (2026-10-17)

The shooter's motion made readable at its resolution (an independent reviewer's third and fourth passes: under two or three pixels, a motion reads as nothing), and the 3D kits' play check made steady on a slow renderer.

- **Engine**: the shot's punch is a displacement on the shot's own frame (it was a velocity, a frame late and invisible in a hit-stop): about a degree for the rifle and four for the shotgun with a jitter aside, back in four frames, over the climbing pattern; the field of view kicks a degree and a half.
- **Animation**: the first-person gun's kick is displaced on the shot (the muzzle up six degrees, back, a roll) and settles over five frames, so a burst chatters; the muzzle light shows on the shot's frame only, and the flash's lit air is smaller and on its first frame only.
- **Engine**: the punch lands as the fist arrives (0.085 s); the view's jolt (mostly roll: 2.4 degrees, and 1.3 aside) and the target's rock are displacements, so the 50 ms freeze shows them; the fist starts home as the freeze lets go; in first person the star is drawn on the overlay over the knuckles (at the contact in the world, the glove drawn over it hid its core), half again as big on its first frame and, the same shape in the hit's colour, smaller on its second, then seven chips fly off the body (they stay with the target as the fist pulls away) and arc down for six frames; first-person flashes draw over the gun and the fist (the overlay's flashes are not depth-tested); star, chips and the target's white flash (two frames) run on the clock, not the game's time.
- **Animation**: third person: the sprint's rifle at port arms rises against world up (it pointed ahead, the torso leaning into the run) at about 60 degrees, held high, so from behind its barrel and muzzle stand clear above and left of the helmet; the head drives forward and down, the elbows swing out, and the camera bobs with the footfalls; turning on the spot, the hips shift over the planted foot while the other lifts and dip only as each foot lands; a step aims past the turn, and a last step squares the hips once the body stops turning.
- **Animation**: first person: crouched, the gun comes lower and closer and cants; a slide pushes it down and out to the right, canted the way the camera rolls (7.5 degrees), with a rumble over the ground; a jump drops it on take-off and a landing dips it.
- **Tools**: `tools/kit3d-test.mjs`'s play check waits for a drawn frame at each of its 24 steps (it sampled wall-clock time, so a software WebGPU drawing slowly, or a busy machine, gave the hero too little game time to move: the full suite failed on v0.49.0 with the hero 3.5 to 12.4 units short of 20, and passed on a rerun).

## 0.49.0 (2026-10-17)

The shooter's second feel pass, after an independent frame-by-frame review: recoil you see, a punch with weight, raiders whose aim lags (moving matters), a rifle that shows in third person, and the balance measured and tuned.

- **Engine**: recoil reads: each shot punches the view about half a degree (two for the shotgun) on a stiff spring that peaks in two frames and is gone in eight, on top of the climbing pattern, with a one-degree kick of the field of view; the first-person gun kicks back about 4 cm, tips up and rolls at random, so at 13 rounds a second it chatters.
- **Engine**: the punch lands on its fastest frame (0.095 s, the fist overshooting by a tenth), freezes 50 ms, and jolts the view along the blow; the target rocks back and aside; its star sits where the fist meets the chest, half again as big on the first frame, and with the white flash runs on real time, so the hit-stop no longer stretches them to seven frames.
- **Engine**: raiders aim where the player was a fifth of a second ago: standing still is hit, moving across their sights is missed. Their hits do 10 (were 8) and their bursts come closer together. Measured, standing still in the open 25 m from an outpost: dead in 4.7 to 12.8 s (median 7.5 s, about half their shots hit); strafing: 9.9 to 16.9 s (median 14.4 s, about a fifth hit), before shooting back (the rifle kills a raider in 0.85 s).
- **Animation**: third person: at rest the rifle is held at the low ready at the right side, where the camera over the shoulder sees it (raiders hold it so until they fight); the sprint carries it at port arms across the chest with the torso leaning in; down the sights the gun sits right of the head and the camera stands a third further back. Standing, the knees are soft, not squatting; a step round on the spot lifts the foot higher and the hips dip as each foot lands.
- **Animation**: first person: crouched, the gun comes a little lower and closer; a slide cants it hard with the muzzle up; a jump drops it on take-off and a landing dips it harder; the reload turns the gun further to show the well, and the new mag seats with a jolt.
- **Art**: the muzzle light washes a third as much of the picture in first person; each shot's star is its own (its seed hashed); the brass is half the size and darker.

## 0.48.0 (2026-10-17)

The shooter's feel and animation pass, judged frame by frame: the first shot no longer blacks out the world, muzzle flashes and hits are sharp stars, hit markers say what they hit, the punch lands, sprinting shows the gun, reloads stay in view, soldiers step round as they turn.

- **Rendering**: a fix for every 3D page: three r182 uploads an instanced mesh's matrices (over 1,000 slots) in the ranges of the frame before, so a slot past the last frame's count drew what it last held for a frame: zeros (on the overlay, a screen of outline ink: the world went black on the first shot) or a part from frames ago (a ghost). The pen's batches and the card pages now upload up to the most slots ever drawn plus room, slots never drawn hold a part too far and too small to see, and parts of no width aren't drawn.
- **Art**: the shooter's muzzle flashes are stars of additive streaks facing the eye (a white-hot core, four to six spikes turned at random, a plume along the barrel, the air round them lit): one frame full, one fading, each its own shape, in the world and on the overlay; the muzzle light goes with them, gentler in third person. Hits on a shield flash a blue star (purple on a heavy), a broken shield a big one, a punch or a kick a white one held through the hit-stop.
- **Art**: brass flies out to the right and up, small and spinning, instead of back at the eye over the ammo count; the shotgun's red shell has its brass head; the tracer reads.
- **Engine**: hit markers pop and settle, outlined, coloured by what the shot did (shield blue, health white, head yellow, a broken shield purple and wide, a kill red); damage numbers stand beside the hit, not over it.
- **Engine**: the punch's lunge stops at a fist's length (it ran on through the target, so the punch never landed); the punch lands at 0.11 s (was 0.14) and is over at 0.55 s, for the player and the raiders.
- **Animation**: first person: a jab you see from the first frames (the fist cocked low left, straight to the middle, held through the hit-stop, home) with a fist that reads (knuckles, thumb, a guard on its back) and the shoulder dropped so the arm isn't a pipe; the sprint carries the gun canted across the bottom of the picture (it vanished below it); the rifle's reload turns the gun to show its well and keeps the hand in view.
- **Animation**: soldiers turning on the spot keep their feet planted while the hips turn over them, then step round one foot after the other (they slid). A hip shot in third person shoulders the gun for a moment, so the gun and its flash are seen.
- **Engine**: the third-person camera stands further right of the shoulder (more down the sights), so the middle of the picture is clear: the head no longer covers the crosshair when aiming.
- **Docs**: `docs/ENGINE-3D.md` records three r182's upload ranges and what the engine does about them, and the shooter's new parts.

## 0.47.0 (2026-10-17)

A third 3D kit, SHOOTER: Apex Legends' movement and gunplay without the multiplayer, in an open world two kilometres across, played in first or third person; and what the 3D engine needed for it: open-world terrain, rays, the overlay for a first-person view model.

- **Rendering**: `terrain: { height, color, ... }` makes an open world instead of a level: the game's height function sampled into 64 m chunks as they are first asked about; Rapier heightfields streamed near actors; a quadtree of meshes from one pool (fine near the camera, coarse to `far`, skirts on the seams), the game's colors per vertex and rock in strata where it steepens, in one material. `sky: { top, horizon, ground, sun, haze }` is a dome round the camera; the sun's shadow square moves a whole texel at a time (no crawling edges).
- **Rendering**: `overlay: { fov }` gives a world a scene drawn over it after its depth is cleared, from its own camera, lit by the world's sun and sky, with its own pen in the eye's frame (`world.overlay.pen`: x ahead, y right, z up): a first-person gun never sinks into a wall.
- **Rendering**: `onDraw(world, r)` runs a game's own 3D drawing each frame, whichever scene draws the world. `world.pen` now keeps what a game drew before `world.draw` (it was wiped by the frame itself) and `pen.slab` draws a box leaning any way.
- **Engine**: `world.ray(x, y, z, dx, dy, dz, len, { skip, level, down })` returns the first thing hit (point, normal, distance, the actor or prop, or the ground); `world.block` makes an invisible fixed box or cylinder; `actor.resize(half)` shortens a capsule (crouch, slide); the `'fixed'` camera takes a roll, `capture` keeps the mouse's moves for the game (`camera.takeMouse()`), and `near` and `far` set its planes.
- **Engine**: the 3D starter's shell leaves V, [ ], and 0 to a slice that runs its own camera.
- **Animation**: the shooter's soldiers are posed every frame on a procedural skeleton: a gait whose stance feet stay planted (on whatever a short ray finds under them) and roll heel to toe, the pelvis lowering for long strides, a spine that leans into acceleration and twists to the aim, hands on the gun by IK; a sprint with the gun low in one hand and the off arm pumping, crouch, slide, air, vault, mantle, climb, ladder, zipline, a reload with the mag in the hand, a punch, a door kick, a throw, a flinch, and a death that folds at the knees and falls back from the hips while the gun clatters down.
- **Animation**: first person draws its arms and guns in layers: the stance (hip, down the sights, a sprint's low ready, a crouch's cant, a slide's roll), sway that lags the turn, a figure-eight bob, each shot's kick, a landing's dip, reloads, swaps, punches, the leg that kicks a door in, hands that grab ledges, rungs and the cable, brass from the port.
- **Art**: the badlands: golden grass in merged tufts that sway and part round the player's feet (TSL), red mesas, dry riverbeds, roads routed round the steep ground, junipers, pines, snags and boulders streamed by chunk; outposts built from boxes and cylinders in one material whose kinds draw poured concrete, corrugated metal, container ribs, planks and sandbags; a radio mast, a water tower, tents round a fire, a warehouse; the RANGER rifle (holo sight with its dot and ring) and the BREACHER pump shotgun.
- **Engine**: the shooter's play: sprint, crouch, slide (faster downhill), jump, vault, mantle, climb, ladders, ziplines, doors (E) and kicks (V); hitscan with spread, bloom, a recoil pattern that partly recovers, tracers, holes and impacts by surface, shields before health, headshots, hit markers and damage numbers that add up; a punch with a lunge, frag grenades, supply bins and loot; raiders at five outposts that spawn as you near them, see and hear, fight in bursts, strafe and hunt; the drop point's firing range; a HUD with a compass of the outposts. `SHOOT.run(n)` is its proof.
- **Tools**: `tools/kit3d-test.mjs` plays the shooter with its own buttons; `tools/build.mjs` and the host's config (since removed, D86) know the slice (`/kits/3d-shooter`).
- **Docs**: the 3D engine's manual covers open worlds, rays, blocks, resizing, the camera's capture and the overlay (5,376 of its 6,000 tokens); `docs/ENGINE-3D.md` describes the shooter and the new parts.

## 0.46.2 (2026-10-16)

The plan for co-op: up to four players in one Emberdeep, each free to go anywhere, against monsters whose life and damage grow with the players around them.

- **Docs**: `docs/HANDOFF-COOP.md`, the plan, made from five audits of v0.46.1 (the single-hero code, the hero's input, scenes and saves, time and randomness, combat and loot) and three measurements (the world simulates at 3 to 25 times real time with nothing drawn; posing rigs is a third of a step; two headless pages open a WebRTC channel with a 0.9 ms round trip).
  - Every depth and the Proving Grounds is a place that its players simulate in deterministic lockstep, with a delay that covers the network: none when alone, so single player is unchanged. Emberhold is each player's own, with the others in it.
  - Players connect directly; a relay with no game introduces them. Monster life rises 100% and damage 50% for each extra hero in the place, as knobs. Loot is personal.
  - Ten phases: a lab where the owner feels the delay on a phone first, then one world on every screen, several heroes (with autopilot companions), the network, moving anywhere, the lead that shows walking at once, emotes and pings, the relay online, snapshots if joins prove slow, and folding the plan in. It ends with nine questions for the owner.

## 0.46.1 (2026-10-16)

The last places that still named Emberdeep's Developer panel and sandbox, gone since v0.45.0, name the Settings window.

- **Emberdeep**: three notes on the Tuning pages pointed to the sandbox and the Developer panel: the Monster note now says Tools' Clear enemies & projectiles, then Spawn monsters, and the Item base note Tools' Create item in bag.
- **Emberdeep**: the code's comments say Tuning and Tools where they said the Developer panel and the sandbox.
- **Docs**: the Labs page says the game links to it from Settings (Keys & help, and Tools), and Emberdeep's entry names Tools for its test areas, not the Developer panel's sandbox.
- **Tools**: `tools/stamp.mjs` and `tools/ed-tune-test.mjs` describe the Settings window.

## 0.46.0 (2026-10-16)

The menus' audit, finished: every feature Emberdeep has is reached from a menu, and `DESIGN.md` maps where each lives.

- **Emberdeep**: Settings > Graphics > Effects gets Screen flashes, Reduce motion (the engine's own, which Emberdeep's flashes and shake already honored) and Skip off-screen animation (the option `OPT.lod` had since the first build, with no switch).
- **Emberdeep**: Settings > Sound gets Master volume and Sound in the background (the engine's).
- **Emberdeep**: Settings > Tools gets:
  - the autopilot run: depth after depth at 3×, logged per depth (`__ed.botRun`, a console call until now);
  - extra mechanics on every depth (`?mechs=`, a link until now);
  - Gain a level: exactly one, whatever the experience bonus or Difficulty;
  - the attract demo, from the title.
- **Docs**: `src/emberdeep/DESIGN.md` has a section "Where everything is: the menus": the title, play's keys, the pause menu, every Settings page, the town, the links. A new feature takes its place there and in a menu.

## 0.45.0 (2026-10-15)

Emberdeep's menus rebuilt: one Settings window for everything, every graphics option on one page, and the whole game a test bench (no sandbox).

- **Emberdeep**: Settings is one window for everything the game can change (`64-menu.js`), opened from the title or the pause menu. Its pages run down the side:
  - Game: Graphics, Sound, Interface, Controls.
  - Playtest: Difficulty and Tools.
  - Tuning: a page per section.
  - Help: every key as bound now, where to change what, the build and the labs.

  A search box finds a setting on any page, the page last open comes back, and a pad's LB and RB turn the page. It replaces the canvas Settings panel and the Controls and Developer windows: the title and the pause menu lose CONTROLS and DEVELOPER, and the pause menu gains TOOLS.
- **Emberdeep**: Graphics holds every option of the look, kept with the options, and lets the game show through while it is open:
  - the camera: the view, the zoom (the default marked), the turn, a reset, smoothing and look-ahead;
  - the picture: pixel size (new: Large, Medium, Small), frame rate, full screen;
  - light: GPU lighting, full lighting, the darkness;
  - effects: outlines, particles, screen shake and its strength, automatic quality (new: the governor can be turned off);
  - overlays: frame rate and timings, collision circles.

  The zoom's note says why a saved zoom above 1.25× looks blockier: the floor and walls are scaled, the characters redrawn. Pixel size: Medium and Small take three quarters and half of the game's own scale, never under two CSS pixels a game pixel (a phone keeps Large).
- **Emberdeep**: no developer mode. The tools act on the hero you play, and he saves as usual (the sandbox's throwaway copy is gone). The switches last until a reload, and the top of the screen names the ones in force (INVULNERABLE • 2X), under TUNED. Tools on the title travel; the ones that act on the world wait for a game.
- **Emberdeep**: 0 resets the camera to the game's own (1.25×, no turn), as Graphics' Reset the camera does; it used to keep a changed zoom.
- **Emberdeep**: a tap that opens a window no longer clicks what lies under the finger in it (on a phone, CHARACTER on the title could press PLAY AS).
- **Emberdeep**: the tuning knob Screen shake is Screen shake strength, beside Graphics' Screen shake switch.
- **Tools**: the controls, tuning, character, Codex and labs suites drive the Settings window:
  - Tools act on the real hero (the granted gold saves with him);
  - the overlays and full lighting are set in Graphics;
  - difficulty is kept as it changes;
  - the character and Codex suites keep the hero's save and put it back after their experiments.
- **Docs**: `TUNING.md` opens with the Settings window. README (the fixed keys, Settings), `DESIGN.md`, `CODEX.md`, `CHARACTERS.md`, `DOCTRINE.md`, `AI_GUIDE.md` and `CLAUDE.md` name the new places (Settings → Tools → Record a session).

## 0.44.0 (2026-10-15)

Emberdeep's view in Settings: the four views side by side, so a player sees which one the camera is in and picks any in one click.

- **Emberdeep**: Settings has a VIEW row under the options: Isometric, Three-quarter, Top-down and Brawler, the one in use lit, each with a tip on how its camera looks. A pick is saved with the options, as V's is; the keys and a pad reach the row (up and down move a row, left and right along it). On a short screen the difficulty rows close up so the row clears the footer.
- **Emberdeep**: the V key and the VIEW row share one list of views and one way to choose (`VIEW_IDS`, `chooseView` in `60-ui-core.js`); V still names the new view at the top of the screen.
- **Docs**: `src/emberdeep/DESIGN.md` names Settings' VIEW row beside V.

## 0.43.4 (2026-10-15)

The API index stays whole (the owner's answer to D42, D43): the two facts the benchmark's agent went to the source for are found in the index now, and a split reopens only when two runs in a row trip the rule.

- **Tools**: `tools/api-index.mjs` lists `px`'s members as games write them, `px.disc(g, cx, cy, r, c)`, not `E.px.disc` (the card's first line makes `px` a local; the agent searched `^- \`px\.disc` and missed).
- **Tools**: a key map among a class's statics names its own actions, from the code: `E.Input.THIRDPERSON { sprint, jump, crouch, interact, attack, block, dodge, use, map }`, and likewise `DEFAULT`, `PLATFORMER` and `SHMUP`.
- **Engine**: `input.use`'s doc comment names the four presets and the actions every one has (up, down, left, right; start, pause, confirm, cancel).
- **Tools**: lookups 27 (the pixel primitives, searched as games write them) and 28 (the third-person preset's actions) in `tools/api-index-lookups.json`: 28 of 28 answered, 27 in one search. The index is 34,010 cl100k tokens (from 33,937).
- **Tools**: `tools/agent-bench.mjs` says a run *trips* the split rule (`tripsSplit` in `result.json`, "trips the split rule" in the row); two runs in a row that trip it reopen the split (D43).
- **Docs**: D43 records the answer and the tightened rule, D42 notes it, `DOCTRINE.md`'s paragraph on the run says the index was kept whole, and `docs/FEEDBACK-LOG.md` F6.1 says what was taken up.

## 0.43.3 (2026-10-15)

The API index plan, folded into the decisions and deleted, as v0.38.1 did with the asset plan.

- **Docs**: `docs/HANDOFF-API-INDEX.md` is deleted. Its decisions are D38 to D41, and its lookups `tools/api-index-lookups.json`. D42 keeps what it measured: the six options' sizes and answers, the budget's cost to an agent, the † marks, the index's growth. D42 also records the split reopened for the owner: the first instrumented run followed 3 of its 8 searches of the index with the source (F6). `DOCTRINE.md`'s principle 1 and the feedback log point to D38 to D42.

## 0.43.2 (2026-10-15)

The Breath of the Wild brief, run again (the owner's yes, D36, D38): the instrumented benchmark's first run, and what it says.

- **Docs**: its row in `DOCTRINE.md`: about 14k tokens of game code in 13 minutes and $3.43, the first build passing, the
  source read 3 times (F3: 11), and the index searched 8 times, never read whole. The judge gave 5/10 against F3's 6/10:
  its objects were the core library's shapes (4.6% of its code draws by hand), but its fields were empty, its lighting
  flat, and its iso view had a void.
- **Docs**: `docs/FEEDBACK-LOG.md` logs it as F6. Climbing and gliding written by the game reaches its threshold (three
  games), and so does lighting unused (two model families).
- **Docs**: D36 notes that the run answers it.
- **Docs**: 3 of the run's 8 searches of the index were followed by a read of the source, which reopens the index's split
  for the owner (D38's rule). `map.bounds` now says what it returns, `{ x0, y0, x1, y1 }`, and lookup 26 keeps it
  answered.
- **Tools**: `tools/agent-bench.mjs` reads a chained Bash call (`cd W; cat API.md; wc -l ... API-INDEX.md`) one pipeline
  at a time, split outside quotes:
  - a pipeline with grep in it is a search; `sed -n`, `head` and `tail` read ranges; `cat`, `nl` and `awk` read whole;
    `wc`, `ls` and the like read nothing;
  - a read whose result is shared takes its lines and tokens from the manual itself;
  - `--rescore --no-judge` keeps the judge's earlier score.

  The run was scored again with it: the first reader had counted the `wc` as a whole read of the index.

## 0.43.1 (2026-10-15)

The benchmark records how the manuals are read (Phase 4 of `docs/HANDOFF-API-INDEX.md`), so the next run says whether agents grep the API index, page through it or read it whole.

- **Tools**: `tools/agent-bench.mjs` watches the manuals as well as the engine (`API-INDEX.md`, `API.md`, `AI_GUIDE.md`, `docs/ASSETS.md`, `README.md`):
  - each Read, `cat`, `sed`, `head`, `tail`, Grep, `grep` or `rg` of one is a whole read, a range or a search (a pipe that starts with grep is a search; a search of a folder counts for each manual its result hit);
  - each records the lines and tokens its result held, from the stream's tool results, and whether the Read tool cut it short;
  - each read of the engine below its header records whether a search of the index came in the three tool calls before it: a lookup the index didn't answer.
- **Tools**: `result.json` gets `manuals` and `index` (searches, ranges and whole reads with their tokens, how much of the index they covered, how many searches a read of the source followed), and the table row a column: "the index read by search / range / whole (tokens)", with "reopens the split" when a run reads the index whole, covers most of it in ranges, or follows more than a third of its searches with the source (D38).
- **Tools**: the agent and the judge start without the variables of a Claude Code session that runs the bench (its session id, its effort, its messaging), so a run from inside a session, a cloud one included, is a fresh session of its own; a cloud session's sign-in is kept. `--selftest` has a fixture for each class of read, the cut Read, the folder search, the lookup the index missed, and the environment.
- **Docs**: `DOCTRINE.md`'s measures table gets the column (the earlier runs: not recorded).

## 0.43.0 (2026-10-15)

Machinery names leave the API (Phase 3 of `docs/HANDOFF-API-INDEX.md`): 60 names in all. 51 members nothing outside the engine uses are private; the seven constructors only the game makes, with `E.GPULighting.supported`, leave `E`; and `E.faceClass` is the engine's own. The API index lists 857 names in 33,906 cl100k tokens.

- **Engine**: private in both editions (a leading `_`):
  - what the engine calls itself: `game.screen.begin`, `present`, `fixedRes` and `options`; `r.begin`, `finish` and `flush`; `game.lights.clear`; `game.gpu.render`, `fail` and `show`;
  - inner state, caches and back references: `game.screen.o`, `r.bb`, `checker`, `ghosts` and `items`, `game.lights.casters`, `heats` and `game`, `game.particles.game`, `game.gpu.game`, `cv`, `bh`, `bw`, `frames` and `loading`, `shots.game`, `grid.map`, `game.audio.game` and `rnd`, `fullscreen.game`, `shell.els`, `game` and `o`, `backdrop.o`, `input.clickAt`, `pinching` and `onBindings`, `talk.page`, `pOpts` and `pSize`, `rig.atkRel`, `hairPts`, `sidePlane`, `aimA`, `mv` and `smear`, `action.shadowZ`, `vx`, `vy` and `vz`.
- **Engine**: `E.Screen`, `E.Renderer`, `E.Lighting`, `E.Audio`, `E.FullScreen`, `E.Settings` and `E.GPULighting` leave `E`, and `E.faceClass` is the engine's own. Their instances (`game.screen`, `r`, `game.lights`, `game.audio`, `game.fullscreen`, `game.settings`, `game.gpu`) are as they were. A game that read one of the names above gets `undefined` now; none in the repository does.
- **Engine**: kept public, against the plan's list, because something outside the engine uses them:
  - `game.screen.fx` and `fy`: the Emberdeep suites and `tools/ed-play.mjs` turn a buffer pixel into a click with them;
  - `game.lights.list`: Emberdeep and the stress test;
  - `game.particles.draw` and `update`: the 3D engine, the stress test and the stress world wrap them;
  - `action.start`, with `action.o` and `beats`: a game's own action (`E.ACTIONS.name = { setup(A), at(A, beat, u) }`) reads its options and start and may set its beats, as the contract suite's own action does.
- **Tools**: `tools/api-index.mjs` lists the members of the classes only the game makes under their instances' names, with no constructor's line, and the contents block names those instances.
- **Docs**: `AI_GUIDE.md`'s frame order no longer names `r.begin()` and `r.finish()`. `E.ACTIONS`' line says what a game's own action gets.

## 0.42.3 (2026-10-15)

The API index says each thing once (Phase 2 of `docs/HANDOFF-API-INDEX.md`): 1,612 tokens fewer, every lookup still answered.

- **Docs**: one object's lines that say the same thing are one line (`body.x = 0`, `body.y = 0`, `body.z = 0`: its position): 40 lines in place of 92.
- **Docs**: a parent's line leaves out what its members' own lines say (`game.cam`, `game.stats`, `new E.Body`, `new E.Mover`, `new E.Suspicion`, `E.V3`, `E.ease`, `E.tex`, `E.ui`, `shell.hud`). No description starts with its own name again ("inv: the inverse ..."), and a table's keys are given once (`E.ACTIONS`, `E.songs`). `E.HEIGHTS` points to the height rules (the index's head, `API.md`) instead of restating them.
- **Docs**: the wrong descriptions are fixed. A comment's last `)` stays (`E.ease.outQuad`, `talk.modal`, `input.screen`, `settings.saved`). `E.session`'s `frame`, `recording` and `replaying` each get their own clause. `game.stats.updateMs` and `renderMs` share their line. `r.groundPts`, `map.toCell`, `rig.atkRel`, `rig.downW` and `new E.Screen` get wording of their own in place of a neighbor's comment or a fragment. `E.ui`'s line no longer names `E.ui.heartSprites`, which doesn't exist.
- **Docs**: `E.ui.bar` says it is a meter (health, magic, stamina), and lookup 20 (a stamina meter) checks it there. The index is 35,446 cl100k tokens of its 40,000.
- **Tools**: `tools/api-index.mjs` merges the same-saying lines, cuts a parent's clauses that its members' lines give, gives a namespace's members that share one comment their own clause of it, and keeps a final `)` unless the parentheses wrap the whole comment.

## 0.42.2 (2026-10-15)

The API index answers the lookups the benchmark's agents read the engine's source for (Phase 1 of `docs/HANDOFF-API-INDEX.md`): grep finds 24 of 25 of them in one search, against 15 before.

- **Docs**: the index says what it didn't: the state `rig.update` takes (`aim`, `crouch`, `sprint`, `climb`, `hang`, `flip`, `pose: 'cheer'` and the rest, `stance`, `down`), the Humanoid's hats and hood, the backdrop's `sun` and `moon`, `talk.say`'s `choices`, the step that feeds `E.Suspicion`, `E.PlatformMap`'s tile kinds, playing an action (`mover.play('takedown', { other })`), and that an `E.Mover` is an `E.Body`. They are doc comments in the engine; no code changed.
- **Docs**: a constructor's line names what its instances go by (`new E.Attack(...) → slash`: its methods are `slash.*`), and a contents block after the examples gives each section's line and its classes' instance names. `E.PROPS` and `E.VIEW_ORDER` are listed in full.
- **Docs**: the ten lines over 200 tokens split: a doc comment's options, one to a line as `- name: what it does`, become lines of their own named by their owner (`new E.Game({ expand })`, `shell.hud({ bars, counts })`, `shell.show('help')`), so a search returns the clause it hit, not the whole description. The index is 37,058 cl100k tokens of its 40,000.
- **Tools**: a lookup check: `tools/api-index-lookups.json` holds 25 lookups (the plan's appendix A), each a grep and the facts its hits must hold; `node tools/api-index.mjs --check`, and so `doctrine-check`, fails when one stops answering, and `--lookups` shows each one's hits and tokens. On v0.42.1's index it finds 15 answered.

## 0.42.1 (2026-10-15)

The plan for the API index, with the owner's answers: optimize it for answers, don't overhaul it.

- **Docs**: `docs/HANDOFF-API-INDEX.md`, the analysis D28 asked for (a budget of 34,000, 37,000 or 40,000), measured at v0.42.0: grep answers 15 of 25 real lookups, and no cut, split or denser format changes one; the plan adds the answers (Phase 1), says each thing once (Phase 2), makes 68 machinery names private (Phase 3) and has the benchmark record how the manuals are read (Phase 4). The owner said yes to all four of its decisions: one file and the 40,000 budget kept, Phase 3, Phase 4's paid run, and the full index in the handoff (D38).

## 0.42.0 (2026-10-15)

The last pages that drew a world without the asset store now take from it: the adventure, RPG and stealth kits, both 3D kits, the Mocap Lab and the two 3D prototypes. A review of what still draws by its own code.

- **Art**: each remaining kit loads a cut of the store of its own, inlined only with its slice:
  - the adventure: a stump in the village and two obelisks flanking the shrine's carpet (kenney-nature, kenney-graveyard; `adventure.js`, 907 tokens);
  - the RPG battle: a broken column on the ruined plaza (`rpg.js`, 597);
  - the stealth: stacked planks on the north street (`stealth.js`, 728);
  - the 3D action: two dungeon barrels against the hall's north wall, by a legend letter (`action3d.js`, 623);
  - the 3D platformer: a signpost at the start and beside each checkpoint flag (kenney-platformer; `platformer3d.js`, 700).

  Each kit draws a fallback, or nothing, without its set. The kits grow by 600 to 1,100 tokens.
- **Art**: the two 3D prototypes (temporary labs) put core shapes in their corners as one three.js mesh each, built from `E.shapeMesh` and coloured by material, never culled so the warm-up builds its pipeline, and solid (Rapier boxes from `E.shapeBox`). The 3D proof's run is unchanged (it keeps clear of them); the 3D prototype's proof hash changes with its new colliders, and is still the same on WebGL and WebGPU.
- **Tools**: the Mocap Lab has a Props button (O, or `?props`), off by default: a table, a stool, a crate and a barrel beside the stage, for scale and for clips that sit or lean.
- **Tools**: the assets suite's check of the games' cut sets covers every kit's set.
- **Docs**: `docs/ASSET-IMPORT.md` says who uses the store and reviews what still draws by its own code. The core library stays, being in every page at no cost. Emberdeep's moving and interactive pieces stay code, by the card's limit. Its still ones have no counterpart in the store or keep their drawn look, with the store's objects beside them.

## 0.41.0 (2026-10-15)

Every kit and lab draws from the asset store: the shooter, brawler and animation lab, Emberwell, the Perspective Lab and the stress test.

- **Art**: the shooter's fields gain hay bales (kenney-graveyard, CC0, in the page's `src/assets/sets/shooter.js`) on a seed of their own, and carts parked by the farm road (the core cart). The brawler's diner gains a patio (the core table and chairs) and a delivery crate, clear of the breakables, and cardboard boxes by the second dumpster (kenney-survival, `brawler.js`). The animation lab racks five spears against its wall (kenney-mini-dungeon, `animlab.js`), turning with the view like the rigs. Each set is inlined only with its slice (`<!-- @inline-with ... -->`) and costs its kit 600 to 900 tokens; each kit draws nothing from a missing set.
- **Art**: Emberwell heaps its stores in the corners (barrels, crates, a chest, sacks, a pot, a jar: the core library), each pushing bodies off a circle as the braziers do, and waves never spawn on them. The Perspective Lab furnishes its room (a bookcase, a table and stools, barrels, a chest), right in every one of its five views.
- **Tools**: the stress test has a Shapes slider: up to 400 of the engine's core shapes strewn through the hall, in its own views (not the depth view). It starts at 0, so a benchmark run as before measures what it did, and the report names the count when it is set. The stress suite checks that the slider at 400 adds draw items (on v0.40.0's page it fails).
- **Tools**: the assets suite checks the games' cut sets (emberdeep, platformer, shooter, brawler, animlab): every entry a game's code names is in the set its page loads, and every entry of the set is named, so a typo draws nothing silently no more and a kit carries no dead weight (a misspelt id fails it both ways).
- **Docs**: the README gives the kits' measured sizes (184k to 204k tokens; two were over 200k before this change) and names their cut sets; `docs/ASSET-IMPORT.md` lists the games' cut sets.

## 0.40.0 (2026-10-15)

More detail in Emberdeep's dungeons and town, from the asset store.

- **Emberdeep**: every dungeon room gets a scene on top of its theme's own dressing, two in a big room: a robbed tomb, a vigil at an altar, a hall looted long ago, a smith's corner, a camp the cold took, a cairn, rotwood, a dig, the miners' table, a tinker's bench, a shrine to the dark, a wake, a garden seat in the clouds, the aqueduct keepers' stores, an explorers' camp with a lit fire, and a rare hoard in any theme. One to three single objects are scattered in each room. They are drawn from the page's own cut of the store (`src/assets/sets/emberdeep.js`, 49 shapes from KayKit and Kenney, CC0), its colours toned to the game's once at load, and from Emberdeep's own camp fire, which lights the room (53-scenes.js). They are laid out when a level starts, from a random stream of their own and clear of everything the level placed (its dressing, the mechanics' things and floors), so the level stands as it would without them. Set dressing only: nothing in them is solid or hittable.
- **Emberdeep**: Emberhold gains the town's smaller stories: cabbages, onions and pumpkins in rows in the garden round the scarecrow; two headstones and a mound with flowers by the memorial stones; a chopping stump, a log and chips in the south-west corner; feed and water by the coop; a grindstone in the forge yard; Cobb's produce cart, laden, south of the plaza; a signpost on the south road; pumpkins and a cart out past the wall. They stand clear of the townsfolk's rounds (each walks as far in 40 seconds as before).
- **Emberdeep**: the themes' dressing lists weigh their items as written. `WLD_dress` picked with RNG's weighted pick, which reads `.weight`, while the lists give `w`, so every item came equally often (a ruin's pillars, weighted 3, as often as its pots, weighted 1).
- **Tools**: a suite for the set dressing, `tools/ed-scenes-test.mjs` (`ed-scenes`, run for any change to Emberdeep or its set): every planned depth lays out scenes, every shape a level places is known and no name warns, each level's own props and packs are those a fresh build of its seed makes, and the town's details stand. On v0.39.0's build it fails. The smoke test (`npm run test:smoke`) checks the same scenes and names on the depths it plays.
- **Tools**: fixes a review of v0.39.0 found. The platformer's set is inlined only into pages that carry its slice (`<!-- @inline-with 20-platformer.js ... -->` in a template): the six other 2D kits carried 3.2 KB of it for nothing. `asset-find` lists each entry once, where it came from: a game's own cut set (no catalog: tavern, emberdeep, platformer) is searched only when `--set` names it. The handoff package lists its store on a page of its own (`src/assets/README.md`: every set, what it holds, its catalog), which its index links (the folder has no page). `asset-sheet` takes the engine's path from `asset-lib`.
- **Docs**: the README tells of the town's details and the dungeons' scenes; `src/emberdeep/DESIGN.md` describes the scenes (53-scenes.js) and maps shapes and the asset store to where Emberdeep shows them; `docs/ASSETS.md` and `docs/ASSET-IMPORT.md` name the games' cut sets, and the card says how to dress a generated level with scenes.

## 0.39.0 (2026-10-15)

The asset store goes where builders work: the handoff package carries it, and a starter kit loads a cut of it.

- **Art**: the platformer's graveyard gains a stone cross, an urn and a sarcophagus from the store (kenney-graveyard, CC0), cut by `tools/asset-set.mjs` into the page's own set (`src/assets/sets/platformer.js`, 3 shapes, 1,391 tokens) and placed by letters in its back row like its props: the first kit to load a set as `docs/ASSETS.md` says a game does.
- **Tools**: the handoff package (`dist/handoff/`) carries the asset card (`docs/ASSETS.md`), `asset-find`, `asset-sheet` and `asset-set`, and the store (`src/assets/`: every set and its catalog, at the repository's own paths). Its `API.md`, `AI_GUIDE.md` and template game already pointed at the card and `asset-sheet`, which it did not hold. The asset tools find the engine in either layout. The contract suite checks that `asset-find` runs on the package alone and finds a store entry.
- **Docs**: the handoff README says where objects come from (step 5 of "Start here") and lists the card, the tools and the store.

## 0.38.2 (2026-10-15)

The fixes a review of v0.38.1 found.

- **Rendering**: a 3D shape's outline turns with the shape. It pushed along normals that three's instancing never turns, so at any facing but a quarter turn it slid off its sides, and a crate turned the other way lost it along both (the 3D platformer turns every tree, bush and rock at random). Where two faces cancel (two discs back to back: a jar's cork, a muffin's base) the outline keeps the corner's own normal, and its fan is drawn.
- **Tools**: the 3D kits' suite checks that a turned crate's and barrel's outlines reach past them on both sides, row by row; on v0.38.1's engine the crate's reach 18% of its rows against 76% now.

## 0.38.1 (2026-10-15)

The asset plan's last phase: what it measured, the fixes a review of v0.38.0 found, and the plan folded into the docs it leaves (Phase 4 of `docs/HANDOFF-ASSETS.md`, now deleted).

- **Rendering**: 3D shapes build one shader at any count: each mesh starts with 1,024 slots, which three reads from an attribute (with 16, each kind's count was a pipeline of its own, built mid-game when shapes came after the warm-up or a kind grew). Planks run up a turned face as staves; the crate's frame and bark's end rings are drawn once per face; a box's outline closes round its corners.
- **Engine**: `E.shapeMesh`'s groups say which faces are turned (`curved`) and which patterns are drawn once per face (`face`, uv across the face); `E.materialTile` takes `curved`. The 3D flow fields walk round every tile a solid legend shape's turned footprint covers.
- **Tools**: the 3D kits' suite checks that placing more shapes (past a kind's first slots, and a new kind) builds no pipeline, and that a turned bench is drawn and solid where its box is; both fail on an engine with the old slots and a flipped turn.
- **Docs**: the authoring test: fresh agents wrote ten objects from one-line briefs, as shapes from `docs/ASSETS.md` (10 of 10 valid on the first try, 2,966 tokens) and as canvas code from `API.md` (10 of 10 ran, 15,784 tokens: shapes cost 81% fewer); two blind judges scored the look 5.9 and 5.7 against canvas code's 7.4 and 6.6. The numbers are in `docs/ASSET-IMPORT.md` and `DOCTRINE.md`; the card's recipe gains what the judges saw. The paid benchmark re-run was skipped with no answer from the owner in time (D36).
- **Docs**: `docs/HANDOFF-ASSETS.md` is deleted: how the engine draws a shape, why the format is data, the traps and the measures are in `docs/ASSET-IMPORT.md`; the decisions in `docs/DECISIONS.md` (D28 to D36).

## 0.38.0 (2026-10-15)

The same shapes in 3D: the 3D engine draws the 2D engine's entries with their materials and collides with them, and its kits use them (Phase 3b of `docs/HANDOFF-ASSETS.md`).

- **Rendering**: `world.shape(id, x, y, z, { facing, scale, mats, flip, params, solid })` draws a shape (a core id, a store set's `SET:id`, or an entry) in a 3D world, and a level's legend may stand one on a tile (`{ shape: 'bench' }`). It uses the 2D placement's options and units. Each kind is one instanced mesh, with an outline. Every shape shares one toon material, whose texture is an atlas of the materials' patterns at world scale, so a new shape builds no shader; the warm-up builds it before any shape is placed. The patterns keep their bands under the Comic cel and Pixel filters.
- **Rendering**: a 2D shape's glowing material (the crystal's) glows: its pixels are drawn again after the lighting and lit in GPU lighting's pass, as the crystal props were (fixes a review of v0.37.0 found). Things on a solid shape's back half keep their own depth order.
- **Engine**: `E.shapeMesh(id, o)` gives a shape's triangles, grouped by material and by sides and lids, from the same resolved parts the 2D renderer draws. `E.materialTile(id, o)` gives a material's pattern as pixels. `E.shapeBox(id, x, y, z, o)` gives the box both engines collide with: `map.solid` uses it, and a solid 3D shape gets a fixed Rapier collider from it, so a hero stops at a crate and lands on a table in both. On the agent edition they return null.
- **Art**: the 3D action hall stands bookcases, benches, sacks and an anvil along its walls (in its level text), walked round by the flow fields. The 3D platformer's trees (the tree generator), bushes and rocks are shapes; the rocks are solid.
- **Tools**: the 3D kits' suite checks that every core shape builds and draws on WebGL 2 and WebGPU, that a hero stops at a solid crate and lands on a table, and draws a sheet of every core shape in 3D beside its 2D picture (`check-output/kit3d/shapes-<backend>.png`). The slices' proof hashes, now with shapes and their colliders, are the same twice and on both backends.
- **Emberdeep**: the town draws its pines itself, so the town builds with the core alone (`ed-build --mine 56-town.js`).
- **Tools**: `asset-fetch` refuses a license text that names any other license (MIT, GPL, Apache, royalty-free, proprietary, all rights reserved) or says "not CC0". The 3D kits' play check measures the farthest the hero got: a fall respawns him at the start, and the check failed by chance.
- **Docs**: the 3D engine's header (its manual) gains `world.shape` and the legend's `shape`. `docs/ASSETS.md` points to it in a line. `docs/ENGINE-3D.md` covers shapes, the kits' dressing and the checks.

## 0.37.0 (2026-10-15)

Shapes in the games: Emberdeep, the starters and the template game dress their scenes with objects as data, and shapes draw faster (Phase 3 of `docs/HANDOFF-ASSETS.md`, with the fixes a review of Phase 1 found).

- **Rendering**: `r.shape` draws a shape's picture with its outline baked in, queued as it is, and its shadow as a picture made once per view: 300 shapes in view cost about 4 ms a frame headless (a hundred barrels cost about 57 ms through the actor composite). A flash, an x-ray or see-through still go through `r.actor`'s composite, and the pictures are the same pixel for pixel (the Asset Lab's filmstrip is identical). GPU lighting gets the shape's own pixels in its height pass. A shape off the screen is skipped before its picture is made. The first frame makes each picture once (about 0.7 ms each: 300 different ones, about 230 ms).
- **Rendering**: what stands on a solid shape (`map.solid`: a jar on a table, a crate on a crate) sorts after it, on the shape's back half too.
- **Rendering**: a cached picture is drawn again when one of its materials is edited (`E.MATERIALS.oak.color = ...`). Parts below the floor are no longer clipped at the picture's edge. The outline takes the renderer's color (`r.outline`), and `E.shapeSprite`'s `outline` takes a color.
- **Rendering**: the crate pattern repeats past its face, on a wall face or a tile past the first.
- **Rendering**: `r.sprite` stands a shape's sprite (`E.shapeSprite`) on its own feet unless an anchor is given.
- **Art**: the starters (adventure, rpg, stealth) and the template game dress their rooms with core shapes and one material each (`ruin` walls in the adventure's ruins and the rpg's plaza, the stealth belfry in `sandstone`, the template's street floored in `cobble`, its barrels, crates and cart solid): what builders copy.
- **Engine**: a broken part (null, a mirror or ring without its part, a group without parts, a use without `at`, a box without a size, a `rot` that is not degrees) is skipped after its warning, never thrown; so are `parts: {}` and a `make` that returns nothing. A material naming itself in a set means the registry's; a loop of names ends with a warning.
- **Engine**: an entry's own `scale` applies, times the placement's (drawing, collision, lights and flames). A shape's geometry is cached on its params alone, the 64 most recent per entry.
- **Engine**: `map.heightAt` counts a raised solid (a crate on a shelf) only from what reaches it: a shot under the shelf flies on. `map.solid`'s solid also records where it was placed (`px`, `py`).
- **Engine**: on the agent edition, `E.addAssets` returns empty lists, as the card says.
- **Emberdeep**: the themes' barrels, crates, pots, rocks, crystals and the Sky's blossom trees are shapes, turned their own ways and recolored for the depth, from the same random draws: every level is laid out as before (D35). The town's barrels, crates, sacks, tables (round, with mugs), stools, benches, hay, the well and the pines beyond the wall are shapes; their collision is unchanged.
- **Emberdeep**: the Gallery has an OBJECTS reel: every core shape turning beside the hero, with what it is and where the Asset Lab is. The reels' names fit a phone held upright.
- **Tools**: `tools/asset-sheet.mjs file.js#id` draws the file's own entry where the core has one of the same id. The assets suite checks the review's edge cases and times 300 shapes in view.
- **Tools**: fixes a review of Phase 2 found. `asset-fetch`'s license check wants CC0 or the public-domain mark as a word in a page's own words, and refuses a text naming another Creative Commons license; `--survey` keeps the ledger rows of downloads not in `.cache`; API ids and download hosts are checked, links skipped. `asset-import --only` touches only the ids asked for; gravel is speck, as documented (the three gravels now fit at dE 0-2). The assets suite checks each shape's fit; the labs suite checks that `#barrel` shows the barrel.
- **Docs**: `docs/ASSETS.md`: an entry's `scale` and `foot` as they now work; the agent edition's returns. The PlatformMap's `mat` is documented for the square tiles it covers.

## 0.36.0 (2026-10-15)

The asset store: objects, materials and sprites converted from CC0 libraries, each with where it came from and how closely it fits, searchable, and the Asset Lab to browse them (Phase 2 of `docs/HANDOFF-ASSETS.md`).

- **Art**: `src/assets/sets/` holds 18 sets: 475 shapes from Kenney's ten 3D kits and four KayKit packs (of 1,830 models: the rest left out as structural, variants, reading badly or under the fit), 68 materials fitted from ambientCG's PBR sets (of 111), and 460 sprites from Kenney's Tiny Dungeon, Tiny Town and Tiny Battle packs, all CC0. Every set records each download (url, date, sha256 or commit, the license as read and its hash), every entry its download, its file and its fit (shapes at a mean silhouette IoU of .90 over 8 views, none under .6, a median of 287 tokens; sprites exact). Each kept entry is described in its set's catalog (`src/assets/catalogs/`), written from contact sheets; what was left out is in `$skip` with the reason, and every file of every source is in the set's ledger. `tavern`, cut from five of them, shows what a game carries instead of the whole store.
- **Engine**: a shape redefined under the same id draws afresh: the raster cache keys each entry object, not its id. Drawing a shape no longer leaves a `_geom` property on its entry.
- **Tools**: `tools/asset-fetch.mjs` (`npm run assets:fetch`) downloads a library into `.cache/assets/`, checks its license (CC0 1.0 or the public-domain mark, or it stops) and writes the ledger. `tools/asset-import.mjs` (`assets:import`) turns models into shapes, PBR sets into materials and pixel packs into sprites, with `--catalog`, `--scale`, `--tol`, `--only` and `--list`. `tools/asset-set.mjs` (`assets:set`) cuts a set by ids with every shape and material they use. `tools/asset-find.mjs` (`assets:find`) searches the store and the core library. `tools/asset-sheet.mjs --grid` draws contact sheets of a set and a page of its kit colors.
- **Tools**: the Asset Lab (`/asset-lab`, kept): every entry of the core library and the store, searchable, drawn beside the hero in every view and turning on a choice of floors; the entry picked drawn by the engine in a room, as text to edit and Apply or Copy, with its source and fit; deep links `#barrel`, `?set=`, `?kind=`, `?view=`.
- **Tools**: the assets suite checks the store: every download CC0 with its record, every entry's source, file and fit, catalogs and ledgers complete, the fit thresholds, sprites exact against their sources, sets cut by `asset-set` equal to their sources, every set loading and drawing. The labs suite opens the Asset Lab and fits it on a phone. `doctrine-check` skips the sets in its boundary scan.
- **Tools**: the Temporary labs Shapes vs props, Free camera room and the asset probe are deleted, with `src/shapes-raster.js`: their questions are answered (the probe's by Phases 0 and 1). Their addresses lead to the Asset Lab.
- **Docs**: `docs/ASSET-IMPORT.md`: the pipeline, adding a library step by step, the sources and their licenses, fit, costs and limits. `docs/ASSETS.md`'s recipe searches the store (`asset-find`) and cuts a game's own set (`asset-set`). D33 (the store) and D34 (the lab inlines every set; the kits never do).

## 0.35.0 (2026-10-14)

Objects and materials as data: a barrel is a few lines of named parts, drawn in every view and facing, and every surface takes a material from one open registry (Phase 1 of `docs/HANDOFF-ASSETS.md`).

- **Rendering**: `r.shape(id, x, y, z, { facing, scale, mats, flip, params })` draws a still object from its parts (box, cyl, lathe, ball, prism, wedge, rock; use, mirror, ring, row, group) in every view and facing. The house shading comes in bands with lit top edges, creases and the actors' outline. Each object casts a contact shadow and sorts like an actor. Steep views draw it from the characters' angle, the light comes from the viewer's upper left, and glow and flames come from the entry. It is cached per facing step. A shape too big for the actors' canvas takes a path of its own.
- **Rendering**: `E.MATERIALS` and `E.PATTERNS` are one open registry for every surface: wall faces (`face`), wall tops (`roof`), floors (`floorMat`, and `floorMats` by floor tag) and platform tiles (`mat`). A material is `{ color, pattern, numbers, ramp, glow }` or the shorthand `'#hex pattern k=v'`, with 15 patterns and 4 overlays (`over`: moss on what looks up, cracks, dirt near the ground, rust). Every existing face, roof, tile style and `E.tex` texture is now an entry with its own painter and draws exactly as before. Unknown names warn with the list of names.
- **Art**: the core library: 25 shapes (barrel to crystal; the generators fence, pine, tree, bush, grass, rock and crystal take params) and 37 materials (woods, stones, metals, clay, cloth, plants, ground, ice, flame; ruin and rusted wear overlays), 61 with the 24 the surfaces brought. It is 8.6 KB of source, with a median of 127 tokens an entry.
- **Engine**: `map.solid(id, x, y, z, o)` makes a shape solid with its height. A body stops at it, one coming down lands on it, and one wholly below passes under. Its box turns, scales and mirrors with the shape. `E.shapeSprite` gives a sprite for an inventory or a HUD. `E.shapeInfo` gives its pixels and bounds. `E.addAssets(set)` loads a set as `SET:id` without replacing the core's entries or another set's.
- **Engine**: on the agent edition, the registries are kept for what a game adds, and `r.shape`, `map.solid` and the rest warn once and draw nothing, as `r.prop` does (D29).
- **Emberdeep**: its 9 wall faces and 8 roofs register through `E.MATERIALS`, the public registry, in place of the engine's private `_facePattern` and `_roofPattern`. Those come off the doctrine's to-do list.
- **Tools**: a new suite, `assets` (`npm run test:assets`). It checks that every core shape draws in 5 views and 8 facings inside its bounds and that every material draws on every surface. It also checks collision and sorting round a solid table, set loading, validation messages naming the entry and the field, and the token and size budgets.
- **Tools**: `node tools/asset-sheet.mjs <id | file.js#id>` (`npm run assets:sheet`) draws an object in every view and four facings beside the hero, on a light and a dark floor. It lints what reads badly: too small from above, a part under a pixel, too few tones, low contrast, its tokens.
- **Tools**: `tools/contract-test.mjs` runs `docs/ASSETS.md`'s examples on both editions. `tools/api-index.mjs` takes a name's description only from its `/** */` comment, never from a `/* ==== */` banner (four garbled lines), and lists prototype methods. `tools/doctrine-check.mjs` budgets the asset card at 4,000 tokens (D30).
- **Docs**: `docs/ASSETS.md`, the asset card (3,300 tokens): use, the library, materials on surfaces, writing one with six worked entries, the recipe and the limits. The agent and full engine headers, `API.md` and `AI_GUIDE.md` each get one line pointing to it. The backdrop presets line names all ten, dusk among them. `E.Body`'s default height (32) is documented. D29 to D31 log the calls, the look decisions among them (D31).

## 0.34.2 (2026-10-14)

Exact token counts, room in the API index, and clearer names for the 3D labs.

- **Tools**: `tools/doctrine-check.mjs` counts the manuals' tokens exactly: `gpt-tokenizer` is a dev dependency beside Playwright and terser. Its fallback estimate errs high, and had read the API index at 36,748 and the API card at 14,998 tokens, against 35,697 and 14,543. The API index's budget rises from 37,000 to 40,000 (D28).
- **Tools**: `npm run test:changed` runs every suite when `package.json`'s dependencies change. It only watched a lockfile, which installs here never write, so adding or upgrading a dependency ran only the suites of the other files changed. A bump of the package's own version still counts as unchanged.
- **Tools**: the Labs page's 3D line has clearer names. The 3D world lab is the **3D Proof**, and Stress test: 3D world is the **3D Prototype**, the game the 3D engine was built from, kept as its record. Their URLs stay.
- **Docs**: `docs/HANDOFF-ASSETS.md` has the owner's answers and a Phase 3b: after the 2D engine, the 3D engine draws the same shapes, with their materials and colliders, and its kits use them. `docs/LAB-3D.md`, `docs/ENGINE-3D.md`, `README.md` and `DOCTRINE.md` use the new names and budget.

## 0.34.1 (2026-10-14)

The phone suite's 120 Hz check, steady on a slow machine.

- **Tools**: `tools/phone-test.mjs`'s 120 Hz screen (real timers) shows the engine light frames for 2 s before the 10 ms ones, as a phone's title would. On a 4-core cloud box the stealth scene's own frames take 8 to 16 ms, so the engine had only seen refreshes missed: it read 120 Hz just when the fake screen's timers fired early, and `npm test` failed about one run in five (60 Hz, every refresh). A 10 ms frame from the first refresh stays checked on the virtual clock.

## 0.34.0 (2026-10-12)

A 3D engine from the stress test's 3D world, and 3D starter kits on it.

- **Engine**: `engine/my-3d2dge-3d.js` (`dist/my-3d2dge-3d.js`), the 3D engine: a real 3D world under a game, on three.js r182 and Rapier 0.19.3 (vendored). `await E.World3D.init(game)`, then `new E.World3D(game, { level })`; `world.step(dt)` in update and `world.draw(r)` in draw. The 2D engine still runs the game: scenes, exact fixed steps, input, the pause menu, settings, touch buttons, the boot screen, sound, the HUD.
- **Engine**: the level is text, one character per 1-metre tile, with a legend: walls, raised floors, stairs, platforms in the air, pits, pillars, braziers and marks, and each one's look. The same text gives Rapier's colliders, the heights the game asks about (`ground`, `floorAt`, `topH`), a walkable grid with flow fields up stairs, and the meshes: the ground baked once with contact shadows, sides merged per look, walls and pillars instanced and cut away in front of the camera.
- **Engine**: heroes are walked by Rapier's character controller (stairs, slopes, curbs, jumps, moving platforms, pushing crates); mobs are physics bodies, so a crowd pushes and piles up by itself. The game sets a velocity, a jump and a rig's move each step; the world moves the body and poses the rig. Also crates, barrels, boxes, moving platforms (`world.platform`), and things drawn by code from four shapes with a pen: coins, gems, hearts, keys, stars, chests, doors, flags, springs, trees, and kinds a game adds.
- **Rendering**: characters drawn as cards (the 2D engine draws each rig from the camera's turn and tilt) or puppets (3D parts on the same joints), with outlines, capes and weapon trails; torches that light the nearest action, one casting shadows; a sun with shadows, a sky, fog; the game's particles in 3D, with damage numbers on the HUD; ground arcs (telegraphs) and glows; the filters Comic cel, Pixel, bloom and FXAA. Every shader is built in a warm-up frame behind the boot screen.
- **Engine**: the camera has the 2D views as real 3D cameras (V, `[` `]`, the wheel and a pinch work as in 2D), a chase camera that swings round behind the hero, first person, fly and fixed; in those, a click captures the mouse to turn the camera (pointer lock; Esc or a pause frees it; off while a session is recorded, whose record has no lock). `camera.ground(move)` turns the stick to the ground; `camera.aim(actor)` reads the mouse on the floor or the right stick. The camera's pose is worked out in the fixed steps, so a run replays the same.
- **Engine**: `world.hash()` after the same inputs is the same on WebGPU, WebGL 2 and run again. `E.World3D.INPUT` is a 3D action preset (Space jumps, Shift dashes, C changes the camera). `E.World3D.SETTINGS` puts Characters (cards or puppets), 3D picture, Shadows and Filter in the pause menu.
- **Engine**: `new E.Game({ bg: null })` makes the game's canvas clear: its HUD and menus draw over a picture under it. `game.shaking` reads the screen shake. `particles.ground` is asked again for each 8-unit cell in x and y, so particles land on a 3D level.
- **Engine**: `src/starter3d/`, the 3D starter (`dist/my-3d2dge-3d.html`, at /3d): a title stage in 3D and two slices. ACTION is the stress test's game as a kit: a torch-lit hall, a combo, a dash and its thrust, a jump and an ember bolt, against five waves of husks, skeletons, slimes and wisps, then a knight. PLATFORMER is a sunlit course of islands over the void: plank platforms, stone steps, a platform that rides a gap, a spring, slimes to stomp, coins, three stars and checkpoint flags. Each is a 3D kit: `dist/kits/my-3d2dge-3d-action.html` and `-platformer.html`, at /kits/3d-action and /kits/3d-platformer.
- **Tools**: `tools/kit3d-test.mjs` (`npm run test:kit3d`, in `npm test`). It checks the 3D labs' rules in the 3D sources and runs the manual's quick start. It plays every 3D page on WebGL 2 and WebGPU: the proof hash is the same twice and on both, and no GPU pipeline is built mid-game. It also checks an upright phone. `tools/build.mjs` builds the 3D starter and kits. `tools/doctrine-check.mjs` holds the 3D engine's manual (its header) to 6,000 tokens; it is about 5,000. `tools/version.mjs` versions it. `npm run test:changed` runs only the 3D kits' suite for a change to the 3D engine alone. The Labs page has the 3D kits, and the stress world leads to them.
- **Docs**: `docs/ENGINE-3D.md` (the 3D engine and kits); D27 in `docs/DECISIONS.md` (three.js and Rapier as the 3D engine's dependencies, its WebGL 2 fallback, served pages, the manual's budget); `DOCTRINE.md`, `README.md`, `AI_GUIDE.md`, `CLAUDE.md` and `docs/LAB-3D.md` say where it fits.

## 0.33.1 (2026-10-12)

The Labs page in the order things were made.

- **Tools**: the Labs page's first section is **The road to Emberdeep**. It numbers the line that grew the engine and led to the showcase game, in the order it was made, with the version each one came in: Scarfrunner (before the engine), Emberwell and the Perspective Lab (v0.1.0), the stress test (v0.3.0) and Emberdeep (v0.6.0). The Mocap Lab stays under Tools.
- **Tools**: Temporary is in the order its prototypes were made, not newest first. Each card says the page it led to: Shapes vs props, then the free camera room, the 3D world lab and the stress test as a 3D world (built after the lab, `docs/LAB-3D.md`). Vesper's interface comes last.
- **Tools**: `src/labs.json`: a section's `line` (numbered, with each page's `made`) and `short` (its name in the bar at the top); an entry's `next` (the page it led to). `labs-test` checks that each `next` is on the list and that each page of a line has its `made`.
- **Docs**: `README.md` describes the sections.

## 0.33.0 (2026-10-12)

The Labs page, restructured.

- **Tools**: the Labs page has four sections. **Play** holds Emberdeep, Emberwell and Scarfrunner. **Starter kits** has a tile for each kit, plus the all-in-one file and its compact edition. **Tools** holds the Mocap Lab, the Perspective Lab and the stress test. **Temporary** follows them.
- **Tools**: each section has a line saying what it holds. A bar at the top jumps to each section, with its count, and marks the one on screen.
- **Tools**: a card opens its page from anywhere on it. The button that repeated the title is gone (54 links, not 65), and the chips are only the other places to start. On a desktop the cards sit in columns.
- **Tools**: Temporary cards come newest first and lead with their question, with the date and how long ago it was. What each one is folds under "What it is".
- **Tools**: `src/labs.json`: a section's `about` line. An entry's `links` are only the other places to start (the title opens the page).
- **Docs**: `README.md` describes the new Labs page.

## 0.32.1 (2026-10-12)

Codex's review of 0.32.0, the player's zoom.

- **Engine**: the quarter second before a zoom is drawn at its new size is counted in steps unscaled by `timeScale`. In slow motion it took four times as long, and with the game stopped (`timeScale` 0) the zoom stayed a scaled preview for good.
- **Engine**: a zoom carried into a scene with less room (2x into the brawler's 1.5x) starts from that scene's end, so the first step out moves it. It took two steps before.
- **Engine**: a game's own setting called `zoom` stays its own: it shows on the settings screen and isn't read as the player's camera zoom. Only the engine's Camera zoom is left off where no scene lets the player zoom.
- **Docs**: `game.upright` reads the game's screen (`r.W` x `r.H`): a phone held upright with `expand: true`. A fixed `res` keeps its own shape on any phone, so `camera.tall` has no tall picture to fill there.
- **Tools**: `standard-test`: the zoom drawn after a quarter second at `timeScale` 0, a carried zoom moving at the first step, a game's own `zoom` setting kept, and Camera zoom left out of a game with no zoom (112 checks).

## 0.32.0 (2026-10-12)

The player's own camera zoom in every kit, on top of the zoom the designer starts each scene at.

- **Engine**: a scene's `camera: { zoom: [min, max], start, tall, wheel }` (or the game's, `new E.Game({ camera })`). Within `zoom` the player zooms the camera with the mouse wheel (a trackpad's pinch too), `-` and `=` (keys no action uses), a two-finger pinch on a phone, and Settings, Display, Camera zoom. `zoom: false` turns it off; a function of the game gives a range per screen shape.
  - The player's zoom is kept (`settings.zoom`, a factor on top of the game's: it carries across scenes and screen shapes), and `game.zoom` is the two together.
  - Each change shows `ZOOM 1.65x` (`MIN`, `MAX` at the ends): the number to give `start` when tuning by feel.
  - `start` is the zoom a scene starts at, `tall` the one on a screen held upright (`game.upright`), applied again as the phone turns. `resetCamera()` goes back to it.
  - `wheel: false` leaves the wheel to the game. `game.zoomBy(k)` zooms as the player would (a button of the game's own), `game.zoomRange()` reads the range, `input.zoom()` the zoom asked for since the last step, `input.pinching` a pinch in progress.
- **Engine**: a pinch is two fingers on the canvas moving apart or together, both of them. A thumb steering the stick beside a resting finger isn't one, and the stick and taps go on as they were. Once it is one, it takes over the stick and the tap.
- **Rendering**: while the player pinches, turns the wheel or slides the setting, the world already drawn is scaled about the camera's focus under the HUD, a preview. The new zoom is drawn a quarter second after they stop. A new size bakes the floor, walls and props again (about 0.4 s in the adventure), so it happens once, not at every step: a pinch with every step drawn hitched for up to 0.9 s in the adventure.
- **Rendering**: a `TileMap` keeps its baked wall blocks for its last four views, not one: back to a zoom or turn already seen is about 20 ms, not 120.
- **Engine** (agent edition): `game.upright`; `zoomBy` and `zoomRange` do nothing there, as `setZoom` doesn't.
- **Characters** (the starter kits, `src/starter/`): the kits declare their cameras.
  - The adventure zooms .85x to 2x on a wide screen and 1x to 2x held upright, where its forest is sized for 1x. The platformer zooms .75x to 2x and starts at 1.5x upright (`tall`), the brawler .75x to 1.5x and starts at 1.5x upright, and the RPG .75x to 2x, 1.5x upright.
  - The animation lab starts at 1.5x (`start`), the stealth kit zooms .75x to 2x, and the shooter's is off (its playfield is the screen).
  - The shell's own wheel, `-` and `=` and its upright fit (`fitZoom`) are gone: the engine does them. `0` resets the player's zoom too.
- **Tools**: `phone-test` section 6, zoom (50 checks):
  - Two fingers apart and together zoom, the hero standing; a thumb steering beside a resting finger zooms nothing; the zoom is kept across a reload.
  - Settings' slider zooms; the shooter has none.
  - The brawler starts at 1.5x upright and 1x on its side, and the player's .8 makes them 1.2x and .8x.
  - On a computer the wheel, `-` and `0` work.
- **Docs**: `API.md`, `AI_GUIDE.md` (Scenes, Camera), `README.md` and `docs/STANDARD-FEATURES.md` (touch, settings): the player's zoom and the `camera` option.

## 0.31.3 (2026-10-12)

The owner tested the adventure on the Galaxy S25: smooth with Frame rate on Auto.

- **Docs**: D25 and D26 in `docs/DECISIONS.md` confirmed by that test (the readings D26 waited for).

## 0.31.2 (2026-10-12)

Codex's review of 0.31.1.

- **Tools**: `replay.mjs --pacing`:
  - A stall that spans a change of refresh counts each second's share at that second's refresh: a 2.5 s stall from 60 Hz into 120 Hz read 299 refreshes missed, all at 120 Hz, and now reads 209.
  - A session begun hidden (a tab opened in the background: only its showing is recorded) leaves that time out too, and the hidden count is of gaps.
  - `phone-test`'s made-up session begins hidden (0.31.1: 537 refreshes missed, now 299).

## 0.31.1 (2026-10-12)

Codex's review of 0.31.0: the session a phone sends must replay, and read, true.

- **Engine**: a replay's pause menu has Save session too (doing nothing): the recorded tap on it landed on the next button, Quit to title, so a session saved from the menu replayed to Quit's question.
- **Tools**: `replay.mjs --pacing`:
  - Each second's refresh is read from that second (a phone with adaptive refresh changes it): a 60 Hz stretch after 120 Hz read as half its refreshes missed.
  - Time the page was hidden (its recorded visibility events) is left out: a locked screen read as minutes of missed refreshes.
  - A stall of seconds is spread over the seconds it took, each its own column (it filled one, and shifted the rest).
- **Tools**: `phone-test`: the session saved from the menu replays exactly and ends on the pause menu (0.31.0: on Quit's question); `--pacing` on a made-up session of 120 Hz, 60 Hz, hidden time and a stall (0.31.0: 1018 refreshes missed, now 299) (43 checks).

## 0.31.0 (2026-10-12)

A report of choppy play from a phone, with its evidence: the device's own refreshes, recorded and read in a second.

- **Engine**: a recorded page (`?record=1`, `E.session.record(true)`) has Save session in the standard pause menu: the session to the share sheet on a phone (a download elsewhere). A phone has no console to call `E.session.share()` from.
- **Tools**:
  - `replay.mjs --pacing`: no replay, the device's refreshes as the session recorded them (a frame's time is its refresh's): the refresh (the shortest gap that recurs), how many were missed and how unevenly, second by second. A 120 Hz phone dropping frames reads at a glance.
  - `phone-test`: a recorded adventure's pause menu, tapped on an emulated phone, has Save session, and it shares the session with its frame times (41 checks).
- **Docs**: `AI_GUIDE.md` (sessions), `CLAUDE.md` (bug reports).

## 0.30.1 (2026-10-12)

Codex's review of 0.30.0.

- **Engine**:
  - Frame rate 60 halves a screen of exactly 100 Hz too (a measured refresh wobbles: 95 Hz and up now).
  - Drawn every other refresh, 90 gaps of one and a half refreshes or more in a row mean the display slowed, and its refresh is read afresh (a GPU behind lets the refresh between through some of the time). Picked 60 on a 120 Hz phone that then dropped to 60 Hz, the readout said 120 HZ (EVERY 2) for good. Both editions.
  - A game made with `pace: false` draws every refresh unless the player picks Frame rate 60 (their 60 did nothing).
- **Tools**: `phone-test`: on the virtual clock, 60 on a 100 Hz screen, a display dropping to 60 Hz while at 60, and `pace: false` with the player's 60 (each fails on 0.30.0) (40 checks).
- **Docs**: the `pace` option's doc comment.

## 0.30.0 (2026-10-12)

The frame rate in the player's hands, as popular phone games put it: Settings, Display, Frame rate.

- **Engine**: Settings, Display, Frame rate (`game.settings.frameRate`): Auto (the engine's call, as before: every refresh while the game keeps up, every other one, evenly, when it can't), 60 (every other refresh on a screen of 100 Hz and up: 60 a second on a 120 Hz phone) or Full (every refresh, always). A phone whose GPU Auto misreads gets an even 60 by the player's choice, and the three side by side show on the device what the pacing does. Full edition (the agent edition has no settings screen: Auto).
- **Tools**: `phone-test`: on the virtual clock, Frame rate 60 draws every other refresh with light frames, Full every refresh with its GPU behind, and Auto paces it again (37 checks).
- **Docs**: `API.md` (the standard settings), `AI_GUIDE.md` (a phone's frame), `game.drawEvery`'s doc comment.

## 0.29.2 (2026-10-12)

Codex's review of 0.29.1, and a flaky check that turned out to be a bug: the frame pacing could lock itself up from the first frame.

- **Engine** (frame pacing, both editions):
  - The first frame's gap is no longer read as a refresh: it is timed from `start()`, not from one, and came in at 4 to 7 ms on a 120 Hz screen. Read, the refresh passed for 200 Hz, and a game whose frames turned costly within its first 90 (before others replaced it) stayed every other refresh for good, drawing each anyway, unevenly (a GPU behind: 49% of the gaps 16.7 ms). Since 0.29.0.
  - The hold after refreshes are missed goes back to 3 s once the game has drawn every refresh for 10 s (it only grew: after a few slow moments, any later one held a minute).
  - Drawn every other refresh, gaps shorter than one and a half refreshes are still read, so a display that changes its refresh rate meanwhile is followed (only the skipped refresh's double gap is left out).
- **Tools**: `phone-test`: the pacing on a virtual clock, in a page of its own (the test owns `performance.now` and the display's refreshes; deterministic, a minute of play in seconds): a costly frame from the first refresh, a GPU behind, the 3 s hold, its doubling and its reset, a display that drops to 90 Hz and rises to 144 Hz while paced (on 0.29.1, 8 of those 9 checks fail). The GPU-behind check no longer follows the costly runs on one page (their history paced it whatever the GPU did), and the light frame's check moved to the virtual clock (on a busy machine, real timers miss refreshes, which the engine is right to pace) (35 checks).
- **Docs**: D26 in `docs/DECISIONS.md` amended.

## 0.29.1 (2026-10-12)

The frame pacing of 0.29.0 only saw a frame's own cost (its JavaScript). A phone's GPU draws after it, out of the page's sight: one that falls behind at 120 Hz misses refreshes at random, which reads as choppy as before.

- **Engine**: frame pacing also counts the refreshes missed between frames drawn at each: when more than about one in five is missed (the GPU behind), it draws every other refresh, evenly, for 3 s, then tries each again (6 s the next time, 12... up to a minute). The display's refresh is measured only while each refresh is drawn (two apart, a GPU behind skips the one between and a 120 Hz screen passed for 60, turning the pacing off). Both editions (D26).
- **Tools**: `phone-test`: the 120 Hz screen's GPU falls behind (busy 5 and 11 ms by turns after each light frame, a refresh while busy skipped): drawn every other refresh, 90% of the gaps 16.7 ms (0.29.0: every refresh, 48% 16.7 ms and the rest 8.3), and every refresh again once it keeps up (30 checks).
- **Docs**: `game.drawEvery`'s doc comment and `AI_GUIDE.md` (a frame that misses the refresh, its GPU's part too), D26 in `docs/DECISIONS.md`.

## 0.29.0 (2026-10-12)

The adventure was still choppy on a Galaxy S25 (a 120 Hz screen) with its GPU lighting off: its frame didn't fit a 120 Hz refresh, so frames came 8 and 17 ms apart at random.

- **Engine**:
  - A fast screen (90 Hz and up) that a game's frames can't keep up with is drawn every other refresh, evenly, instead of at random; the updates still run at every refresh, and a game whose frame fits keeps the full refresh. `game.hz` (the display's refresh, measured) and `game.drawEvery` (1 or 2); `new E.Game({ pace: false })` draws every refresh as before. Both editions (D25, its own commit).
  - `r.actor(..., { every: 2, key })`: a background character's finished image (outline, rim light) is drawn again for a frame before it is drawn anew, at the place it stands now: townsfolk animate at half rate, as classic games' do, and a phone's frame goes to the hero and the foes. Not while it flashes, with a ghost, x-ray or GPU lighting.
  - Settings, Display, Show frame rate: at the top of the screen, frames drawn a second, the screen's refresh (and EVERY 2 when paced) and a frame's cost in ms, to read a game's speed on the device itself.
- **Characters** (the starter kits, `src/starter/`), adventure: the townsfolk and pets animate every other frame (its frame about 13 ms here before, 11 now: they were 5 of it); Lighting's Auto reads the main pointer (a phone with a stylus has a fine one too, and got GPU lighting).
- **Tools**: `phone-test`: a 120 Hz screen (frames on an 8.33 ms grid): it reads 120 Hz, a 10 ms frame is drawn every other refresh with most gaps 16.7 ms, a light one every refresh, `pace: false` every refresh (28 checks).
- **Docs**: `API.md` (`every`, `key`, the readout), `AI_GUIDE.md` (a phone's frame: 8.3 ms at 120 Hz, background characters at half rate, the readout), D25 in `docs/DECISIONS.md`.

## 0.28.0 (2026-10-12)

The first real-phone test of the kits: four things found in ten minutes, fixed, and a phone test that finds them in one.

- **Engine**: `input.steer = 'drag'`: a finger anywhere on the screen (the buttons aside) steers by `input.drag()`, with no stick drawn under it. The stick only took a finger on its own half of the screen.
- **Characters** (the starter kits, `src/starter/`):
  - Shooter: a thumb anywhere steers the ship, and the ship goes 1.5x as far as the thumb, so one swipe over two thirds of the screen crosses it. It took a thumb on the left half only, one to one: to cross the screen you lifted it and swiped again, and a touch on the right half did nothing.
  - Brawler: the street on the screen is the street you can walk. The camera stops at a fight's lock, so the screen's edge is the wall (Final Fight), and a lock never falls inside the screen (a wide one starts the fight at its edge). A wave used to stop the hero at a line in the middle of the street, with more of it in sight.
  - Adventure: Settings, Adventure, Lighting: Auto (GPU lighting on a computer, Fast on a phone), GPU or Fast. GPU lighting draws each frame twice and lights every pixel, which a phone's frame rate paid for; the floor is lit already.
  - RPG: on a touch screen the battle is played with big buttons a thumb hits (38 px tall, 44 CSS px and more on a phone), after mobile RPGs: a 3 x 2 grid of the commands and AUTO (the party fights by itself: heals the weakest, sweeps a crowd, hits the weakest foe), then a button per target with its HP, and BACK. The party's cards sit above the grid on a phone held upright, beside it on its side. A tap on a fighter still targets it; keys and a pad keep the command list.
- **Tools**:
  - `npm run test:phone` (`tools/phone-test.mjs`): the kits on an emulated phone, upright and on its side, in about a minute: the first tap on each title starts it, one swipe crosses the shooter's screen from anywhere, no brawler street in sight beyond where the hero can walk, Fast lighting and a frame in budget in the adventure, the RPG's buttons thumb-sized, a turn played by taps and AUTO fighting on (24 checks). With the fixes reverted it fails where the phone did. `test:changed` runs it for any change to the kits.
  - The shooter and the brawler have `state()` for tests, as the other kits do; `window.__game.titleMenu`.
- **Docs**: `AI_GUIDE.md` (smart phone controls: steering from anywhere, thumb-sized buttons, a camera that shows only walkable ground), `API.md` (`steer`), the README and `CLAUDE.md` (`npm run test:phone`).

## 0.27.5 (2026-10-12)

The full test after v0.27.4 failed in `stress-world` (its jump check), at random; the cause was in the check, not the game.

- **Tools**: `stress-world-test`: the jump check holds the press for 6 steps, as the game's input buffer holds one. A stray hit from the fight before it starts a hit-stop that skips steps, and swallowed a press that lasted only one (the hero "rose 0.0 units").

## 0.27.4 (2026-10-12)

From Codex's review of v0.27.2: three ways the RPG's portrait zoom fell short.

- **Characters** (the starter kits, `src/starter/`):
  - A phone held upright zooms in again for every new game. After the title or game over, the next RPG battle (or platformer or brawler level, after Retry) started at 1x: the shell still took it for the game it had already fitted.
  - RPG: the Gargoyle grows with the zoom as the other fighters do (its painted frames are cached at 1x and are now drawn at the zoom, pixels kept square). On a phone held upright it stayed small.
  - RPG: tapping a foe or ally counts anywhere on the fighter at any zoom. At 1.5x the top of the Dread Knight's helmet and the fighters' sides missed.

## 0.27.3 (2026-10-12)

A phone's first tap on a title sometimes did nothing: the kits' game entry needed a second tap about one time in five.

- **Engine**: a phone's first tap goes full screen, and the full-screen change clears the input (held keys, the stick). When it landed before the next step it wiped the tap too. A tap that has landed now still counts, and is placed on the screen when it lifts (where it touched what was drawn), not a step later after full screen has moved the canvas.
- **Tools**: `standard-test`: a tap whose full-screen change lands before the next step, with the canvas moved, still picks the entry it touched (108 checks).

## 0.27.2 (2026-10-12)

The RPG kit's two known nits on a phone: the seam where the plaza meets the painted grass, and small fighters on a phone held upright.

- **Engine**: a `TileMap` floor's contact shadow (`ao`) falls only along walls, not along the map's edge. A floor that runs on past the map (a painted ground, a backdrop) no longer meets it in a dark line. Both editions.
- **Characters** (the starter kits, `src/starter/`), RPG:
  - A phone held upright comes in to 1.5x, as the platformer and brawler do, and the two sides close up (closer together across, a little deeper in rank) so the whole fight still fits: the fighters are as big as a wide screen shows them. Turned on its side, they step back to their wide places; the player's own zoom holds until the shape changes.
  - The backdrop is painted for the zoom too, and its ground laid from the plaza's far edge on: one horizon across the screen, with no hill feet hanging below the treeline beside the plaza on a wide screen.
- **Docs**: `AI_GUIDE.md` says so.

## 0.27.1 (2026-10-12)

- **Characters** (the starter kits, `src/starter/`): the shooter's playfield is the whole screen on a wide one (a phone on its side, a desktop): the ship flies edge to edge and the waves spread to match, with no dimmed sides or gold rules. It was a 272-pixel column in the middle.
- **Docs**: `AI_GUIDE.md` says so.

## 0.27.0 (2026-10-12)

Every kit actually full screen on a phone, with a way back from every menu and controls made for thumbs.

- **Engine**:
  - On a touch screen the corner's menu button stays at the top right in play: it is the touch START (it pauses into the menu, or opens it on a title). START is no longer among the bottom touch buttons. Without the corner, a START of its own sits in the same place.
  - Every menu screen has a close button at the top right (where the menu button was), a back arrow at the top left when it is over another screen, and a sideways swipe on it goes back a screen.
  - The phone's back gesture steps back in the game before it leaves the page: an entry of the game's own in the page's history, added on a tap while there is somewhere to go back to. `game.back()` closes a menu screen, takes a scene's own `back()` (a sub-menu), or pauses play into the menu; at a title the next back leaves. `backGesture: false` leaves it out. The agent edition pauses.
  - Full screen comes back when a game starts on a phone after a gesture left it; only turning it off (the corner, the menu, `fullscreen.toggle()`) is kept. Settings version 2 forgets a version-1 `fullscreen: false` once (D24, its own commit).
  - `input.touchSet(a, label, show)`: a context button, relabelled or hidden while it has nothing to do (a hidden one lets go and leaves `touchArea()`).
  - `input.drag()`: how far the stick's finger moved this step, to steer one to one.
  - `game.cornerArea()`: where the corner's buttons cover the screen, to keep a HUD clear of them.
  - Pages get `overscroll-behavior: none`: no pull to refresh, no sideways swipe off the page.
- **Characters** (the starter kits, `src/starter/`):
  - Adventure: the rooms sit in a world that goes on past them (forest canopy above and below, the shrine's stone under the shrine), so a phone held upright is filled with world instead of a deck. A camera setting (Settings, Adventure, or C): Rooms slides screen by screen as Zelda's does, Scroll follows the hero. The HUD sits in the corners (the hero and hearts top left, gems, keys and a map of the rooms top right); the TALK button shows only beside someone and says NEXT in a dialog.
  - RPG: the HUD band on the bottom edge at every size and the battle in the space above it, a tall screen's sky darkening to the first stars. No touch buttons: tap a command, then a foe or ally; tap the commands (or back) to go back.
  - Platformer and brawler: a phone held upright zooms in to 1.5x, so the level and the street fill it; the player's own zoom holds until the shape changes. The brawler's enemy panel moves clear of the menu button.
  - Shooter: on a touch screen the ship follows the thumb one to one and fires by itself (no FIRE button); the HUD keeps clear of the menu button.
  - Stealth: ATTACK says TAKE DOWN when a takedown is in reach, BLOCK says PARRY in a guard's wind-up.
  - The game-over screen's back goes to the title. The page's "? API" button hides on a touch screen and fades after a few seconds on a desktop.
- **Docs**: the API card, `AI_GUIDE.md` (filling a screen edge to edge, smart phone controls), `docs/STANDARD-FEATURES.md`, the README; D24 in `docs/DECISIONS.md`. `examples/scarfrunner-side.html` (the prototype before the engine) fills a phone held upright and goes full screen at its first tap.
- **Tools**: `standard-test`: the corner's menu in play as the touch START, close and back buttons and a swipe on menu screens, the back gesture, `touchSet`, `drag`, full screen coming back with a new game, settings version 2 (107 checks).

## 0.26.3 (2026-10-11)

Two fixes from the review of v0.26.1's clicks and taps.

- **Engine**:
  - A click or tap counts when it lifts within a few pixels of where it landed, not when it lands. A thumb put down on a menu entry or a dialog to drag the touch stick no longer picks the entry or turns the page.
  - Any touch on the canvas makes the device touch (`input.lastDevice`), on the stick's half or not, so prompts switch to the touch buttons' names after a tap on the right half too.
- **Tools**: `standard-test`: a drag across a menu entry picks nothing, and a tap on the stick-free half makes the device touch (101 checks).

## 0.26.2 (2026-10-11)

The asset store plan, ready to run start to finish.

- **Docs**: `docs/HANDOFF-ASSETS.md`:
  - Section 12's prompt runs all five phases to completion in one go. Phase 0's gate is judged by the agent without waiting. Licenses stay CC0, and the paid benchmark waits for a yes (with no answer it is skipped). Each merged phase's Codex review is handled in a follow-up.
  - A new section 14 logs each merged phase, so a fresh session resumes where the last one stopped.
  - Phases take the next minor version instead of fixed numbers, which v0.26.0 and v0.26.1 overtook.
  - The manual budgets are re-measured at v0.26.1 (the agent header has about 97 tokens left).

## 0.26.1 (2026-10-11)

The kits' title menu could only be worked with keys or a gamepad: a click on an entry did nothing, and a phone, with no touch buttons on a title, could not get past it at all.

- **Engine**:
  - `E.Menu` answers to the pointer: a click or tap on an entry picks it, and the mouse over one moves the cursor. Every menu drawn with `menu.draw(r)` gets it: the kits' title and game over, and any game's.
  - A tap on an `E.Dialog`'s box finishes the line, then turns the page, as confirm does (a scene with no confirm button, like the brawler's boss taunt, no longer strands a phone).
  - `input.clicked()`: where a click or tap on the canvas landed, in screen pixels, for the step after it (for a HUD button of a game's own); `input.pointer()`: the mouse in screen pixels; `input.screenPoint(cx, cy)`.
  - `expand: { maxW, maxH }` never cuts the screen below `res` (a cap smaller than it is lifted to it). Both editions.
- **Characters**:
  - The kits' title says how on each device: "Tap a game to play it" on a touch screen, "Arrows + Enter or click" with keys.
  - From the review of v0.26.0: the brawler draws its foreground wall at every zoom (the camera keeps its band); the adventure's deck is measured from the hero's room in every view (isometric too); the RPG's HUD band moves right of the touch buttons when the player has put them on the left.
- **Tools**: `standard-test`: a tap and a click on a menu entry pick it, a tap beside it does not, a tap on a dialog turns the page (100 checks).
- **Docs**: `API.md`, `AI_GUIDE.md` and `docs/STANDARD-FEATURES.md` say menus and dialogs take taps and clicks.

## 0.26.0 (2026-10-11)

The starter kits are full screen at any shape (desktop, ultrawide, tablet, a phone either way up) with no black bars, and playable by touch. They were fixed 320x240 boxes (the shooter 240x320) letterboxed on every screen of another shape.

- **Engine**:
  - `expand: true` (a game's option, or a scene's): `res` becomes the least the screen shows, and the picture grows to fill the window at any shape with no bars (`r.W` x `r.H` grows; a 16:9 monitor shows about 427x240 of `'ps1'`, a phone held upright 320x690). `expand: { maxW, maxH }` caps it. Both editions.
  - The touch stick and a gamepad's left stick, pushed past halfway, press `up` / `down` / `left` / `right` as the d-pad does, so menus, dialog choices and the Platformer's ladders work with them. Before, a phone could not move a menu's cursor or climb a ladder. Both editions (the agent edition has no touch stick).
  - A bottom `E.Dialog` keeps clear of the touch buttons: beside them where it fits, else above them. `input.touchArea()` says where the buttons cover the screen, for a game's own prompts.
- **Characters** (the starter kits, `src/starter/`):
  - Every slice fills any screen with `res: 'ps1', expand: true` and a HUD anchored to the screen's edges, and makes something of the extra space:
    - Adventure: a wider screen shows the neighbouring rooms under a dim curtain. A taller one keeps the room at the top and lays the HUD out on a deck below it, with a map of the rooms; dialog opens on the deck.
    - Platformer: an upright phone lifts the level onto a band of soil, clear of the buttons, and the skies hang from the level's foot.
    - Brawler: an upright phone lifts the street onto a foreground wall, and wave spawns come from just past the screen's edge however wide it is.
    - Shooter: the playfield stays 272 wide, so the game plays the same, and is as tall as the screen. A wider screen shows the valley going on to each side, painted by the same functions, baked in strips as it scrolls in and dimmed beyond gold rules.
    - RPG: the sunset backdrop is painted at the screen's size, its ground the plaza's own grass and light. The HUD band sits on the bottom edge, or on a tall screen under the battle with a deck below; it slides clear of the touch buttons.
    - Stealth and the animation lab: their messages and timeline stay clear of the touch buttons. The lab gets touch buttons (replay, slow, hold) and its top bar drops below the corner's buttons.
  - Prompts name the player's own keys, after rebinding and on a gamepad (`prompt('attack', 'Sword')`, `input.label`), instead of hard-coded keys. That covers the HUD hints, the stage cards and the NPCs' lines. On a touch screen a hint the buttons already give is left out.
  - The title: a sixth hero in the lineup, the stealth slice's hooded assassin (one hero per genre slice). The ledge sits on the screen's bottom edge at any height, and the logo drops below the corner's buttons where it would reach them. START picks on the title and game-over menus, so a phone can start a slice. Game over is centred.
- **Tools**:
  - `tools/check.mjs --size 390x844@3` checks a game at any window size and pixel density (2 and up is a touch device). Its report says how much of the window the picture `covers` (1: no bars).
  - `standard-test`: expand at five shapes, the touch stick's directions, and a dialog clear of the touch buttons (98 checks).
  - The build's deep-link list for the full edition names `#stealth`.
- **Docs**:
  - `API.md`, `AI_GUIDE.md`, the agent edition's header and `docs/STANDARD-FEATURES.md` describe `expand`, what fills the extra space (the kits show four ways), the sticks' directions and `touchArea()`. `README.md` says the kits fill any screen.
  - The handoff package's template game fills any screen too (`expand: true`), its title and end screens centred, its prompt the player's own key.

## 0.25.5 (2026-10-11)

Two more details in the asset store plan, from a review of v0.25.4.

- **Docs**: `docs/HANDOFF-ASSETS.md`:
  - A body's span for shape collision runs from its feet to `z + h`. `E.Body` has no height today, so Phase 1 adds `h`, defaulting to a standing actor's.
  - `flip` is part of a raster's cache key, since it now mirrors the shape itself.

## 0.25.4 (2026-10-11)

A last precision pass on the asset store plan, from a review of v0.25.3.

- **Docs**: `docs/HANDOFF-ASSETS.md`:
  - A shape's `flip` mirrors the shape in its own axes before `facing`, unlike `r.prop`'s screen-space flip, so drawing and collision agree in every view.
  - A solid shape's collision box has a bottom as well as a top, so a body wholly below it passes under.
  - `sources` is keyed by download, and an entry's `src` is that key; entries never copy the record.

## 0.25.3 (2026-10-11)

More corrections to the asset store plan, from a review of v0.25.2.

- **Docs**: `docs/HANDOFF-ASSETS.md`:
  - A shape's `facing` means what a rig's does: where its front points, with 0 east. It defaults to π/2 (south), the direction shapes are written facing.
  - Collision for solid shapes is stated as requirements for Phase 1: the same placement as `r.shape`, and height-aware. `map.block` stops walkers, not jumpers, and is a whole tile wide.
  - `r.shape` has no `solid`, since `r.prop` has none to mirror.
  - TileMap gets `floorMat` for every floor cell, with `floorMats` per tag overriding it.
  - Each downloaded archive is one hashed source record that its entries name.
  - The recipe draws a set's shape by its qualified id.

## 0.25.2 (2026-10-11)

Corrections to the asset store plan, from a review of v0.25.1.

- **Docs**: `docs/HANDOFF-ASSETS.md`:
  - A facing at run time is in radians, as everywhere in the engine; only angles written in asset data are degrees.
  - A raster's cache key includes the shape's parameters, so two uses of one generator never share pixels.
  - Collision is gameplay, never drawing: a game registers a solid shape's footprint (`E.shapeFoot`) before its updates, and `r.shape`'s `solid` stays the renderer's option.
  - A set's ids are qualified by its name, so sets never overwrite each other or the core library.
  - Cutting a set carries the whole chain of shapes it `use`s.
  - The ledger keeps a hash of every downloaded file.
  - TileMap's material option is `floorMats`, since `floors` is the map's cache of baked floors.
  - A platform tile type keeps `style`, which picks its geometry, and gains `mat`.

## 0.25.1 (2026-10-11)

A plan for an asset store: objects, materials and pictures that agents write as data or translate from public libraries.

- **Docs**: `docs/HANDOFF-ASSETS.md`, the plan for the next releases. Most art families are closed today: 38 billboard props, wall faces, roofs and tile styles. Emberdeep adds its own walls by patching private engine methods, and builders read the source to find asset names.
  - Planning probed the idea. Eight objects written as 71 to 330 characters of data each (primitives with named materials) were drawn by a small depth-buffered renderer in every view and facing, with `E.tones` shading. Each read as itself in every view, and each with a matching prop looked at least as good as it.
  - The plan, in five phases:
    - a look gate with kill criteria (a Temporary lab);
    - an open material registry for floors, walls, roofs, tiles and shapes, plus `r.shape` and a core library (full engine);
    - a store of CC0 libraries converted with provenance and fit (Kenney, KayKit, ambientCG, CC0 pixel packs), with importers, sheets and an Asset Lab;
    - Emberdeep, the starters and the template game using it;
    - measuring tokens and look against canvas code and the benchmark.
  - It recommends extra (xhigh) effort and ends with the prompt that runs it.
- **Docs**: `docs/FEEDBACK-LOG.md` notes which parts of the two threshold themes (the look, reading the source) the plan takes up and which stay open.

## 0.25.0 (2026-10-11)

Emberdeep shows the engine's newer parts: perception, paired actions, the boot, rumble and the tools' handle.

- **Emberdeep**: Wardens (`32-wardens.js`). From depth 3, one to three hooded Wardens walk a beat on each level without a boss, a lantern on a staff, sweeping its light at each end. Each one's mind is an `E.Suspicion` fed by `E.sees` down its lantern cone (130 units, cut short by walls); `r.sightCone` draws exactly that cone on the floor, colored by its state: calm, notice ('?': it stops and turns), search (it walks to where it saw you and looks round), alert ('!'). Alert, it rings its bell for 1.4 s with its lantern held high (a stagger restarts it; `r.marker` points to it, on screen or at its edge), and the alarm wakes every monster that hears it (`E.hears`: 320 units, halved through a wall). A Warden that never rang leaves its tithe: gold and a magic item or better. A hit, or a noise it hears, tells it where you are.
- **Emberdeep**: executions and takedowns (`23-executions.js`), the engine's paired `E.ACTIONS.takedown` in play. A humanoid monster your hit staggers or crits at or under a quarter of its life (elites at 15%) reels for 2 s, its outline flickering, and E within 40 units executes it: the hero leaps onto it (the aerial takedown) and both bodies play one action. E within 22 units behind a Warden that hasn't raised the alarm takes it down silently (the ground takedown). Each gives back 6% of his life and a dodge charge; he can't be hurt while it plays. The target comes from `E.targets` (the nearest he can see), with a marker over its head and the prompt '[E] Execute the Skeleton'. An execution is heard 110 units away, a takedown 40: monsters that hear it wake with their packs. The autopilot executes whatever it can, so the title's demo shows them.
- **Emberdeep**: knocked flat, the hero gets up through the engine's `E.ACTIONS.getUp` (he sits up, comes to one knee and stands, untouchable until he is up; a dodge still rolls him out of it), where he popped straight back up.
- **Emberdeep**: the controller rumbles (`97-rumble.js`, the engine's `input.rumble`) with every screen shake, a blow taken (harder the more life it took), a crit (ten a second at most), a perfect dodge, an elite's or a boss's fall, a level and his death. Controls has a Vibration slider: the engine's `game.settings.rumble`, saved with the player's other choices.
- **Emberdeep**: the page's boot screen is Emberdeep's (`game.start({ boot })`): its title, an ember accent, lines of its own ("Whetting the longsword", "Filling the Wardens' lanterns") and two real steps: every monster's reach measured once (it was measured on each kind's first spawn) and the composed depths' order worked out ahead.
- **Emberdeep**: `game.debug`: `snapshot()` (mode, depth, level, mechanics, foes, the Wardens' states, the hero) is what `tools/check.mjs` prints and `tools/replay.mjs` logs; `teleport(x, y)` moves the hero.
- **Emberdeep**: the gallery's fifth reel, MOVES: the engine's actions on the hero, on a set of a stone block and a low wall (`r.box`) built to face the camera in any view: the execution and the takedown on real monsters, getting up, climbing up and down, hopping down, vaulting, a roll. `#gallery/moves/<name>` opens one.
- **Emberdeep**: Developer knobs for the new rules: execution threshold, reeling time and heal (Combat), a Warden's sight, its ring time and the alarm's reach (Monsters).
- **Docs**: `src/emberdeep/DESIGN.md`: the new parts, the BUS events `execute` and `alarm`, the `takedown` archetype flag, `m.hear` and `makeNoise`, and "What Emberdeep shows of the engine": a map from each engine part to where the game shows it, and what it leaves out on purpose. `README.md`: Wardens, executions, the MOVES reel, E and vibration in the controls.

## 0.24.0 (2026-10-11)

A boot for every game: a loading screen while there is work, and a report to screenshot when a game can't start.

- **Engine**: `game.start({ scenes, scene, boot: { title, version, steps: [[label, fn]], messages, min, checks, accent } })` runs the game's heavy setup one step a frame behind a boot screen: the system's checks (engine, browser, screen, canvas, GPU, sound, storage, input), each step with its time, a progress bar and lines of the game's own ("Counting the bells"; the engine's own when it gives none: "Reticulating splines"), then a warm-up frame drawn under it, so play starts without a hitch. A step may return a promise; headless and with `loop: false` the steps run at once (`game.booted`, `game.bootError`). The lines draw no numbers from the game's random stream.
- **Engine**: any error before play (a failing step, a script error, an error in the first update or draw) turns the screen into a report a player can screenshot: what failed, the error and where, a short code (`E3-` and six hex digits), and the system's lines, with Try again, Copy report and Continue. After play, errors keep the red box, which now ends with the report's short line. `E.diagnose()` gives the report at any time (`.text`, `.short`, and each field).
- **Engine**: `E.bootSplash(title)`: the screen's markup for the very start of a page's `<body>`. It shows from the first paint with a bar that moves while the page's scripts load (a CSS animation the browser runs on its own), and says so if the game's script never runs. The engine takes it over when it runs, and it goes once the game has drawn; `boot: false` takes it away at once. Both editions have the boot.
- **Emberdeep**: its page shows the boot screen from its first paint: on a phone-speed CPU at about 0.16 s, where it was 1.6 s of black.
- **Tools**: `tools/build.mjs` turns `<!-- @boot Title -->` into the splash (from the engine, so they never drift); the starter files, Emberdeep, Emberwell, Vesper's interface and the handoff template have it. `tools/check.mjs` and `tools/agent-test.mjs` count the failure report as the error box. `tools/standard-test.mjs`: 94 checks with the boot's.
- **Docs**: the boot in `AI_GUIDE.md` ("Standard features"), the API card, the agent edition's and the full engine's headers, `README.md` and `docs/STANDARD-FEATURES.md`. `docs/DECISIONS.md` D22 (the API index's budget rises to 37,000) and D23 (the boot, and errors before play as a report).

## 0.23.0 (2026-10-11)

Standard features in every game: what the owner's quality prompt asked of each game after it was built, now built in.

- **Engine**: every `new E.Game` has a pause menu (full engine) on its pausable scenes: Resume, the game's own items, Settings, Controls, Full screen, Help and Quit to title (it asks first, with Keep playing focused), by keys, mouse, gamepad or touch. Escape or B goes back a screen, P or Start closes the menu, and the game sees none of those presses. `menu: false` brings back the canvas PAUSED overlay.
- **Engine**: `game.settings`: the player's choices, saved per game with a version (`settings:` + the page's path, or `id`), every value checked when it loads (a bad one falls back to its default, blocked storage plays on with `saved: false`), applied at once: full screen, pixel scaling, sound, volume, music, effects, sound in the background, reduce motion, screen shake, screen flashes, the controller and touch settings, the bindings. A game adds its own with `menu: { settings: [...] }` and reads `game.settings.key`; `set`, `reset(group)`, `define`, `keys`, `spec`, `onChange`.
- **Engine**: the Controls screen and `input.rebind(action, 'keys' | 'pad', code)`: a key, mouse button or gamepad button rebound by pressing it; a conflict is said and changes nothing; Escape, Enter, the F keys, Start, the arrow keys and the d-pad stay with the menus; `unbind`, `resetBindings`; bindings survive scene changes (`input.use`) and are saved. `menu: { controls: { attack: 'Sword', debug: false } }` names actions or hides them.
- **Engine**: `game.fullscreen` (`supported`, `on`, `standalone`, `enter`, `exit`, `toggle`): the whole page; a phone's first tap goes full screen, and once the player leaves it the game never forces it back; refusals are noted; where it can't (an iPhone) the settings say to Add to Home Screen, and the page carries the home-screen app tags. `fullscreen: 'button' | false`.
- **Engine**: the corner: a menu button and a full-screen button at the top right inside the safe area, shown on titles, pauses and game overs, when the mouse nears the top, and (the menu) on a touch screen without touch buttons. `game.menu(name)` opens the menu, or the settings over a title. `corner: false`.
- **Engine**: a pausable scene pauses by itself when the page is hidden, the window loses focus or the controller in use is unplugged ("Controller disconnected"), and only the player resumes; `game.pause(reason)`, `game.resume()`, `game.pauseReason`; `autoPause: false`. A hidden page's sound sleeps unless "Sound in the background" is on.
- **Engine**: `input.label(action)`: the action's key or button on the device in use, after rebinding, for prompts ('Space', 'Left click', 'A', '✕'); `input.codeLabel(code)` (the keyboard's own letters where the browser gives its layout); `input.glyphs` and `padStyle()` (Xbox, PlayStation, Nintendo or positions, from the controller's name or the setting). `ui.hud({ prompt: { act } })` shows it.
- **Engine**: `input.rumble(strength, seconds)` and `stopRumble()` where a controller has an actuator; `game.hitFx` rumbles a gamepad (`rumble: false` skips it), scaled by the Vibration setting and stopped on pause, focus loss and unplugging. `game.shake` and `game.flash` follow the Screen shake and Screen flashes settings.
- **Engine**: touch: the START button is the menu (it starts a title and pauses a scene in play, as a gamepad's Start does: `Act:menu`); the touch buttons follow the player's settings (always, automatic or hidden; right or left side; size; opacity), sit inside the safe areas, and appear on a laptop's touch screen once it is touched; the stick has a dead zone (`stickDeadzone`, 12%) and is lifted when the screen resizes or turns.
- **Engine**: a phone's page: a viewport reaching the safe areas (pinch zoom left alone) where the page has none, and no page gestures, selection or callouts on every game's canvas. A fixed `res` fills a high-density screen (`screen.scale` 'auto', or 'sharp' and 'fill'; the Pixel scaling setting), so a phone loses no fifth of its screen to black bars.
- **Engine**: the agent edition has `game.settings`, `game.fullscreen`, the corner (its menu button pauses and resumes), the pausing and `input.label`; the menu screens are the full engine's.
- **Emberdeep**: its full screen goes through `game.fullscreen`; it keeps its own menus (`menu: false, corner: false, fullscreen: 'button'`), as do the labs with panels of their own.
- **Docs**: `docs/STANDARD-FEATURES.md`: the quality prompt's requirement matrix (what is built in, already met, the game's job or deferred), the presets' action coverage and the verification. "Standard features" in `AI_GUIDE.md`, the API card (its budget rises to 15,000: D20), the agent edition's header and the full engine's header (8a): adjust them, don't rebuild them, and what stays each game's job. `docs/DECISIONS.md` D21 (on by default), `docs/FEEDBACK-LOG.md` F5.
- **Tools**: `tools/standard-test.mjs` (`npm run test:standard`): 72 checks on both editions, in Node and in Chromium (a desk and emulated phones). The contract test's shell checks follow the new pause screen. The starter's API card button moves left of the corner.

## 0.22.4 (2026-10-11)

- **Tools**: `tools/ed-character-test.mjs` waits in game time, not on the wall clock: a second of it after a character arrives in town, 0.35 s of it while D is held, and for the game to take a tap on a skill button (up to 5 s) rather than a fixed 120 ms. On a loaded machine the browser draws fewer frames, each worth at most 50 ms of game time, so the hero was still arriving in town when the test pressed D; the check failed in the full run after v0.22.3 ("moved 0.2 units") though nothing it covers had changed.

## 0.22.3 (2026-10-11)

The Vesper round closed out.

- **Docs**: `docs/FEEDBACK-LOG.md` marks the benchmark's runs, left waiting on the owner when the plan ended, as taken up in v0.22.1 and v0.22.2.
- **Tools**: `.gitignore` keeps `temp-feedback/`, the folder where builders' feedback lands before it is read, out of the repository.

## 0.22.2 (2026-10-11)

The benchmark's other two briefs.

- **Docs**: `DOCTRINE.md`'s measures get the Breath of the Wild village and the Arkham predator room. Both first builds pass the check and their own tests, neither patched the engine, both scored 6/10; about 27.9k and 26.2k tokens of game code, 209k and 278.8k output tokens, $12.75 and $16.50. The Assassin's Creed row's count of reads below the header is corrected from 18 to 13 (the stricter count below).
- **Docs**: `docs/FEEDBACK-LOG.md` F3 (Breath of the Wild) and F4 (Arkham): the source read for the same things in all three runs (the rig's pose keys, joints and colours; how `Dialog` holds play and takes choices); the look and `E.Shell` unused now at their thresholds (three sources each); a new theme, climbing any wall and gliding written by the games (`E.Mover` climbs ledges only).
- **Tools**: `tools/agent-bench.mjs` counts a whole session: an agent woken again by its background tasks sends a result for each turn, and the Arkham row first read 3k output tokens, its last turn alone (the session's tokens now come from `modelUsage`, its subagents included). A script that only loads the engine (a heredoc, `node -e`) no longer counts as reading its source, and importing the tool for its functions no longer runs its command line.

## 0.22.1 (2026-10-11)

The benchmark's first run.

- **Docs**: `DOCTRINE.md`'s measures get their first row. The Assassin's Creed brief, given to Claude Code (Opus 5.5) with the handoff package: about 27.5k tokens of game code (Vesper wrote ~50k), a first build that passes the check and its own test, no engine patch, the engine read below its header 18 times, and 6/10 from the judge. The other two briefs didn't complete (memory pressure on the machine; not run). D19 answered.
- **Docs**: `docs/FEEDBACK-LOG.md` F2, the run's points: what it read the source for (the rig's state keys, preset lists, the song format and more), now at its threshold with F1; the look; the canvas interface instead of `E.Shell`.
- **Tools**: `tools/agent-bench.mjs` writes the agent's stream to disk as it comes (a run can be watched, and a stopped one keeps what it did), says when an API error cut a run off (a usage limit, a budget), measures the game code the agent wrote (its tests apart; output tokens include thinking, so they don't compare with code), and keeps the judge's answer when it has no score.

## 0.22.0 (2026-10-11)

The North Star's measures get a tool. Phase 5 of the Vesper plan.

- **Tools**: `tools/agent-bench.mjs` (`npm run bench`): it copies `dist/handoff/` into an empty directory outside the repository, hands a brief to a fresh coding agent there (`claude --safe-mode`: none of this machine's instructions, skills, plugins, hooks or MCP servers; or `codex exec`), and records its output tokens, cost, turns and wall time, whether its first build passes `tools/check.mjs` and its own `game/test.mjs` (the package's template game alone doesn't count), whether it read the engine below its header, searched it or patched it, and a vision judge's 1-10 score of the check's screenshots against the PS1/N64 bar. One table row per run, ready for `DOCTRINE.md`. `--dry-run` sets up and starts nothing, `--rescore` scores a finished run again, `--selftest` checks the stream reader and the scoring on fixtures.
- **Tools**: three briefs in `tools/agent-bench/briefs/`: Assassin's Creed (Vesper's, the baseline), a Breath of the Wild village with climbing and stamina, and a Batman: Arkham predator room; the judge's rubric in `tools/agent-bench/judge.md`. `npm test` runs the selftest (suite `bench`).
- **Docs**: `DOCTRINE.md` (the measures have a tool; runs wait on the owner, D19), `README.md`.

## 0.21.0 (2026-10-11)

An HTML interface for modern adaptations, built from data. Phase 4 of the Vesper plan.

- **Engine**: `E.Shell` (section 21d), an HTML interface over the game: the screens a modern adaptation writes by hand (title, pause, settings, help, results, a district map with a waypoint, or your own) from specs, and HUD pieces from each step's state (an objective with its distance and whether it is above or below, status, pips and bars, counts, a hold-to-interact prompt, a tip, the place's name, a control bar, on-screen buttons, a minimap drawn from a `TileMap` with markers), plus toasts and a tutorial card. It holds no game state: values come in every step and buttons call back (or tap an input action). With a pause spec it follows `game.paused`. The game's input moves its focus (keys, d-pad, stick; sliders turn) and is held back from the game while a screen is open; touch taps. Built-in settings (sound, volume, reduce motion) apply themselves and every setting is saved with `E.store`. It honors reduced motion and the safe-area insets, CSS variables theme it, it is headless-safe, and `game.dispose()` takes it away. `game.shell` is the one over a game.
- **Engine**: the agent edition has a stand-in `E.Shell` that does nothing (it warns once), so full-engine code runs there without its interface.
- **Tools**: a Temporary lab, "Vesper's interface on E.Shell" (`examples/vesper-ui.html`, `/vesper-ui`): Vesper's whole interface rebuilt over a small stand-in game. It comes to 2,090 cl100k tokens (`src/vesper-ui.ui.js`), against the 15.2k of HTML, CSS and glue Vesper wrote by hand: 14%, under the plan's quarter.
- **Tools**: `tools/contract-test.mjs` holds the shell to its word: the HUD shows what it is given, the pause screen follows `game.paused`, the game's input moves the focus and is held back while a screen is open, a button's act reaches the game, settings apply, toasts time out, `dispose()` takes it away, and headless it keeps its screens' names.
- **Docs**: `API.md` (one line), `AI_GUIDE.md` ("Shell"), `README.md`, the engine's header; D18 records its pull request.

## 0.20.0 (2026-10-11)

A third-person kit: a ground controller that climbs, vaults and leaps between roofs, timed actions, guards that see, hear and search, and a stealth starter. Phase 3 of the Vesper plan.

- **Engine**: `E.Mover`, the ground views' answer to `Platformer`: a `Body` that walks, runs, sprints and sneaks with acceleration, jumps with coyote time and a buffer (once a press: a press in the air during a leap no longer jumps again), and on a jump press climbs a ledge, vaults a low wall at a run, leaps a gap (aiming for the far side's landing) or hops down; it rolls out of a long fall, sets `hurt` past `hurtAt`, keeps its last safe spot for `respawn()`, and takes `game.input` or an AI's intent. `hero.rigState()` feeds the rig.
- **Animation**: `E.ACTIONS` and `E.Action`: timed actions of several beats that move a body along a curve and pose its rig: `climbUp` (backwards to climb down), `vault`, `hopDown`, `roll`, `getUp` and `takedown`, a paired action that drives two bodies at once. Beats where it can be cut short (`canCancel`), invulnerable frames, `otherState()` for the victim's rig, and your own actions in the same form. Timings seeded from the animation survey, judged on filmstrips in the iso, three-quarter and side views.
- **Animation**: the rig's traversal states: `hang` (gripping a ledge against the wall), a sneaking gait (`crouch` while moving: shorter, lower strides), a sprint lean (`sprint`), a heavy landing (`land`, or `rig.land(strength)`: the knees give and, hard enough, a hand goes to the ground) and a forward roll (`flip`, Emberdeep's dodge roll moved into the rig, lifted so the head never dips through the floor).
- **Engine**: perception through the height rules: `E.sees(observer, target, { map, range, fov })` → `{ seen, d, angle, exposure }` (three points on the target against every top; crouching and the target's own `exposure` hide it), `E.hears(listener, noise, map)` (halved through a wall), and `E.Suspicion`, a guard's mind that rises with sight and nearness, decays, and names a state (calm, notice, search, alert), with the last place it saw or heard the target; an alert guard that loses it searches a while.
- **Engine**: `FlowField` option `jump`: links roofs across a gap a jump clears (by `map.landing`'s rules). In such a field a climb costs one plus its rise in cells, so a chase leaps rather than drop to the street and climb back. `flow.next(x, y)` → `{ x, y, z, kind: 'walk' | 'climb' | 'drop' | 'jump', edge }`: where to head and when to press jump.
- **Engine**: maps built in code: `new E.TileMap({ w, h })` starts as open floor, `{ floor, blocked }` options, `map.fill(cx, cy, w, h, id)` and `map.setFloor(cx, cy, tag, block)`.
- **Engine**: `E.Input.THIRDPERSON`: move, Shift sprint, Space jump and parkour, C crouch, E interact, J attack, K block, L dodge, Q use, M map, and a pad layout.
- **Rendering**: `r.sightCone(observer, { map, range, fov, color, alpha })`, a dithered fan cut short where walls hide a body; `r.marker(x, y, z, { label, color })`, an objective marker that becomes an arrow at the screen's edge; `footprint: [x0, y0, x1, y1]` for `r.queue`, `r.prop` and `r.sprite`, so a big thing (a canopy over a tower) sorts over every block under it.
- **Art**: facades from wall-type options: `windows`, `door`, `shutters`, `balcony` and `arch`, placed by a hash of the cell so a street varies; and `types[id].decorate(face)`, a painter called as each wall face is baked (cached with the wall).
- **Engine**: the agent edition gets the small pieces: `map.fill`, `map.setFloor`, the open `{ w, h }` map, `E.sees`, `E.hears` and `r.marker`. There `r.sightCone` does nothing (it warns once), and `E.Mover`, `E.Action` and `E.Suspicion` throw an error that names the full engine.
- **Engine**: the STEALTH starter (`src/starter/70-stealth.js`, `dist/kits/my-3d2dge-stealth.html`, `/kits/stealth`): a rooftop district at dusk with facades and a belfry; three guards (one on a roof) that patrol, notice, search and chase across roofs; telegraphed swings and a parry; takedowns from behind and from above; hiding crouched in tall grass; the ledger as a checkpoint and the east gate as the exit, with markers; touch buttons.
- **Emberdeep**: the hero's dodge roll is the rig's roll now (the rig state `flip`), in play and in the character menu's preview; Emberdeep's own copy is gone. It reads the same, half a pixel higher at its lowest.
- **Tools**: `tools/contract-test.mjs` holds the kit to its word: the Mover climbs, vaults, leaps, hops down, rolls, takes fall damage, jumps once a press and respawns; actions (your own, paired, invulnerable, cancellable); perception; jump links and `next()`; maps built in code; and in Chromium, footprints, the decorate hook, the marker's edge arrow and the cut sight cone (211 checks over both editions).
- **Tools**: `tools/doctrine-check.mjs`: the API index's budget is 34,000 tokens (D18); Emberdeep no longer reaches into the rig's `_cheat`, so it is no longer grandfathered there.
- **Docs**: `API.md` (the Mover and stealth in a paragraph, a genre-playbook row), `AI_GUIDE.md` ("Mover and actions", "Perception", maps built in code, facades, footprints, jump links, a stealth recipe), the agent edition's header (its new pieces, a playbook line, the kit), `README.md` (the kit, the slice, genre coverage), the Labs page's kits.

## 0.19.0 (2026-10-11)

The handoff package: a coding agent given one folder can build, test and check a game on the full engine without reading the engine's source. Phase 2 of the Vesper plan.

- **Engine**: a game's lifecycle (both editions): `game.stop()`, `game.start()` with nothing (resumes), `game.dispose()` (stops the loop, removes every listener the engine added to the window, the document, the canvas and its buttons, closes the sound, drops the GPU lighting), and `game.advance(seconds, { draw })`, exact fixed steps at once without `requestAnimationFrame`. `new E.Game({ loop: false })` runs only by `advance`.
- **Engine**: headless games (both editions): `new E.Game({ headless: true })`, the default where there is no DOM (Node), has no screen, renderer, sound or DOM input; scenes update and `draw` is skipped. Its screen is sized as a 1280 x 720 window would size it, and canvases made while a game loads (sprites) are stand-ins whose drawing does nothing. `input.tap(action)` presses an action for one step and `input.hold(action, on)` holds it, beside `press(code)` and `release(code)`.
- **Engine**: `game.debug`, a game's own handle for tests and tools (`{ snapshot(), teleport(x, y, z) }`): `tools/check.mjs` prints `snapshot()` and `tools/replay.mjs` logs it at the end of a replay.
- **Engine**: every public name has a doc comment (723 of them), and about 110 members that were public only by name are private now (`_`): the renderer's scratch canvases, the lighting's and the GPU lighting's buffers, the input's bookkeeping, the rig's internal weights. No game or tool used them. Both editions.
- **Docs**: `API-INDEX.md`, the API index: every public name, one line each, with its signature, its default and what it does, grouped by the engine's sections, with the units and the height rules at the top and two examples. Names the agent edition lacks are marked. 27,270 tokens, under a budget of 30,000 (`docs/DECISIONS.md` D17).
- **Tools**: `tools/api-index.mjs` writes the index from the engine (`--missing` lists names without a description); `tools/build.mjs` runs it and writes `dist/handoff/`; `tools/doctrine-check.mjs` fails when the index is stale or a public name has no description, checks the index's budget, and keeps `docs/FEEDBACK-LOG.md` from losing a source or a point, as it does the decisions log.
- **Tools**: `dist/handoff/`, the handoff package (text only): the readable engine and the agent edition, `API.md`, `API-INDEX.md`, `AI_GUIDE.md`, `tools/check.mjs`, `filmstrip.mjs` and `replay.mjs` (they work outside the repository), a `package.json` pinning Playwright 1.63.0, and `game/`, a template game (a rooftop thief: climbing with `map.ledge`, a guard with `map.sight`, scenes, a HUD) with a headless test. The site serves it at `/handoff/`; `node tools/handoff.mjs --zip <file>` zips it for a chat (outside the repository).
- **Tools**: `tools/contract-test.mjs` runs every fenced example in `API.md` and `API-INDEX.md` on both editions, the lifecycle (advance, tap, hold, dispose taking its listeners away, `loop: false`), `Body.step`, and the template game's test and page. `tools/labs-test.mjs` checks the site serves `/handoff/`.
- **Docs**: the engine's header (tests, and what the handoff package holds instead of repository paths), the agent edition's header (one line on tests), `API.md`, `AI_GUIDE.md` ("Testing without a browser", "The handoff package"), `README.md` (the package in "Share it with an AI model", the index in the docs list), `DOCTRINE.md`, `CLAUDE.md`.

## 0.18.0 (2026-10-11)

One spatial API with height: collision, standing, sight, reach and navigation read heights the same way. Phase 1 of the Vesper plan.

- **Engine**: the height rules, in both editions and written once (`E.HEIGHTS`, the engine's section 1, `API.md`, `AI_GUIDE.md`): a body's `z` is its feet, a cell's top is `map.height(cx, cy)`, a body stands on the highest top within `z + 2`, eyes at `z + 30` see a target at `z + 22` (a size-1.3 Humanoid; a body's own `eye` and `chest` override them), and the same level is `|dz| <= 8`.
- **Engine**: queries on a `TileMap` (both editions). `map.ray(a, b, { eye, target })` walks every cell between two points (no gaps) and says where it stops; `map.sight(a, b)` sees over a planter lower than the eyes and down from a roof, where `los()` only looks across the ground. `map.standable(x, y, z, r)`; `map.ledge(from, dir)`, the nearest top to pull up onto and where the hands grip; `map.landing(from, dir)`, a spot across a gap that a jump arc clears; `map.drop(from, dir)`, what lies past the edge ahead; `map.arcClear(a, b, apex, r)`. A direction is an angle or a ground vector.
- **Engine**: `E.targets(from, list, { range, arc, facing, dz, sight: map, filter })` gives the eligible targets nearest first, on the same level by default (melee auto-aim, lock-on, takedowns, interaction prompts); `E.sameLevel(a, b)`; `E.inArc(a, facing, b, range, halfAngle, dz)` takes an optional height limit (left out, it stays flat, so Emberdeep plays as before).
- **Engine**: `new E.FlowField(map, { step, climb, drop })` walks the tops a body can stand on: a guard on a roof gets a field across the roofs, and with `climb` and `drop` it chases between levels. With no options paths stay on the floor as before (walls no higher than 2, which bodies already walk over, are walkable now; no game has one).
- **Tools**: `tools/contract-test.mjs` checks each query on small maps (a roof edge, a kerb, a gap with and without a pole in it, a planter, a guard above the hero), on both editions.
- **Docs**: `API.md` (a heights paragraph), `AI_GUIDE.md` ("Heights: roofs, ledges, sight and reach", with an example), the agent edition's header.

## 0.17.5 (2026-10-10)

The clock is an exact fixed step: the same inputs play the same game at 60, 90, 120 or 144 Hz. Phase 0 of the Vesper plan.

- **Engine**: the clock (both editions). Each frame's real time (at most 50 ms) fills an accumulator, and each whole 1/120 s of it runs one update of `dt = 1/120 * game.timeScale`; the rest waits for the next frame (`game.alpha`, 0..1, for a game that wants to interpolate). 60 Hz runs two steps a frame and 120 Hz one, as before; 90 and 144 Hz now run the same steps as 60 Hz instead of steps of 1/180 and 1/144 s, so a jump peaks at the same height on every screen. Slow motion makes steps shorter, never fewer (Emberdeep's perfect dodges stay smooth); above speed 1 a step is split so none is longer than 1/120 s. Paused or at `timeScale` 0, input still ticks. The engine's header promised this before and didn't keep it.
- **Engine**: flow fields follow the map (both editions). `map.block()` bumps `map.version` when a cell changes, and `FlowField.update` rebuilds when the target's cell or the map's version changes: a bridge blocked with `block()` or a door opened with `set()` reroutes at the next update, where before the field kept the old paths until the target moved to another cell.
- **Engine**: `game.fps` counts real frame time (both editions); it never read under 20 before, because it added up the 50 ms-clamped time. `game.stats.frameMs` is the real time too.
- **Engine**: `audio.duck(on)` (both editions): quieter music under a game's own pause or map screen. Vesper reached for the private `_duck`, which the engine reset every step.
- **Engine**: the first frame always updates before it draws (with `dt` 0 when its time is short of a step), as the old clock did; the Mocap Lab draws what its first update sets.
- **Engine**: a recorded session starts when the page has loaded, as its replay does (`E.session`): frames wait for it, and the person's inputs that come before it are held back. Chromium's own pointer move, as a page lays out under the cursor, reached the recording before Emberdeep listened and reached the game in the replay, so Emberdeep's sessions diverged at their first checksum wherever the page loaded slowly: `npm run test:replay` failed this way on v0.17.4 too.
- **Tools**: `tools/contract-test.mjs` (`npm run test:contract`, a suite of `npm test` and `test:changed`): one test per documented behavior an agent relies on, on both editions. Now: the same inputs at 60, 90, 120 and 144 Hz give the same state bit for bit, steps of 1/120 s, slow motion, pause and timeScale 0, the frame counter, flow fields that follow `block()` and `set()`, `audio.duck`. Run against v0.17.4 it fails 27 of its 42 checks.
- **Tools**: `tools/filmstrip.mjs --hz 144` records on a virtual display at another refresh rate.
- **Docs**: the engine's header (item 6), the agent edition's header, `API.md` (rule 1, `duck`, flow fields), `AI_GUIDE.md` (hard rule 1, the frame order, why recorded sessions replay) and `DOCTRINE.md` describe the new clock; `docs/DECISIONS.md` D16 supersedes D4's substeps.

## 0.17.4 (2026-10-10)

Corrections to the Vesper plan.

- **Docs**: `docs/HANDOFF-VESPER-FEEDBACK.md`: the fixed-step clock keeps today's runs only at normal speed. In slow motion its steps get shorter rather than fewer: Emberdeep slows to 0.3-0.4, where fixed game-time steps would update on only about 60% of frames. Old and new clocks are compared with a seeded filmstrip against the build before, since the determinism and replay tests compare a build with itself. If nobody answers about spending on the benchmark runs, the plan's call is to run nothing. `Land_Three_Point` is already Emberdeep's landing clip.

## 0.17.3 (2026-10-10)

The first feedback from a model that built a game on the engine, checked against the code, with a plan for the next steps.

- **Docs**: `docs/HANDOFF-VESPER-FEEDBACK.md` checks a GPT-6 model's Assassin's Creed adaptation, Vesper, against the code. Every claim it made about the engine holds. The step size follows the refresh rate, so physics differs at 144 Hz, though the header says it doesn't. Flow fields go stale when the map changes. Sight, reach and navigation ignore height. The engine file points to docs and tools it doesn't include, so the model read the source to find 28 undocumented members. The plan, in phases: an exact fixed-step clock and flow fields that follow the map, then one height-aware spatial API, a handoff package (lifecycle, headless runs, a checked API index, contract tests, tools and a template), a third-person kit (actions, a ground controller, navigation over heights, perception, facade hooks, footprint sorting, a stealth starter), an HTML UI shell, and a benchmark with fresh agents. It recommends xhigh effort for the work.
- **Docs**: `docs/FEEDBACK-LOG.md` keeps builders' feedback points that we did not act on, counted by theme, so a pattern shows when the same point comes back. `CLAUDE.md` says how to process feedback, and `README.md` lists the log.

## 0.17.2 (2026-10-10)

The portable math checked in Safari's own engine.

- **Tools**: `tools/cross-engine-math.cjs` (`npm run test:cross-engine`; needs Bun, `BUN=/path/to/bun`) runs the same code in V8 and in JavaScriptCore, Safari's engine. With native math the two engines gave different bits, both for 2.8 million math results and for the engine's Humanoid animated for 3,000 steps. With the portable math they gave the same bits for both, so a session recorded in Safari replays in Chromium as it played. Without Bun it says so and passes.
- **Docs**: `AI_GUIDE.md` (recorded sessions); `docs/DECISIONS.md` D15 records the result.

## 0.17.1 (2026-10-10)

A session recorded in any browser replays in Chromium bit for bit: an iPhone's Safari included.

- **Engine**: portable math while recording and replaying (`E.session.math`). `Math.sin`, `cos`, `tan`, `atan`, `atan2`, `asin`, `acos`, `exp`, `log`, `log2`, `log10`, `pow`, `hypot` and `cbrt` are built from exact operations only, so browsers that round these differently in the last bit (Safari and Chromium do) play a session the same. `sin`, `cos`, `atan`, `atan2`, `exp` and `log` follow fdlibm and give Chromium's own bits on every one of 200,000 random inputs each; large angles stay exact to about 1e12. Outside a session the browser's own are used.
- **Tools**: `tools/replay-test.mjs` records Emberdeep in a browser whose own math is one unit in the last place off everywhere and replays it in Chromium: every checksum matches (without the portable math, the same session diverges at its first checksum).
- **Docs**: `AI_GUIDE.md`, `API.md`, the engine's section 23, `DOCTRINE.md`; `docs/DECISIONS.md` D15.

## 0.17.0 (2026-10-10)

Play sessions recorded on any device replay exactly in a headless browser, so a bug seen on a phone happens again where an agent can look at it.

- **Engine**: `E.session` (section 23). `E.session.record(true)` records every later page load (`?record=1` for one): a seed for `Math.random`, every display frame's time (the clock reads it during the frame), every input from the person or the device with the frame it arrived before (keys, pointer and touch, wheel, clicks and form edits, focus, visibility, resize, full screen), gamepad readings, the media queries the game asked, the safe-area insets, the screen and the save at the start, and a checksum every 60 frames. `E.session.save()` gives the JSON, `E.session.share()` the share sheet on a phone or a download elsewhere. `game.stateHash = () => [...]` adds a game's own state to the checksum. While recording, the GPU lighting is off and update/draw timings read 0 ms.
- **Emberdeep**: Developer → Guide → Record a session: turn recording on, see how long this session has run, save it for a bug report. Its checksum includes the hero, the level and the crowd.
- **Tools**: `tools/replay.mjs` (`npm run replay -- session.json`) replays a session in headless Chromium at the recorded screen, frame by frame, with `--to`, `--shots`, `--log` and `--page`, and reports the first checksum that differs. `tools/replay-test.mjs` (`npm run test:replay`, a suite of `npm test` and `test:changed`): sessions recorded in real time at a desk and on a phone by touch in Emberdeep, and in a starter game, replay with every checksum matching and the same end state; a session with one key press taken out diverges.
- **Docs**: `API.md`, `AI_GUIDE.md` ("Recorded sessions"), `README.md`, the engine's header and `CLAUDE.md` say how to record and replay; the agent edition's header says the full engine has it. `DOCTRINE.md` marks replay done; `docs/DECISIONS.md` D14 (D12 points to it).

## 0.16.1 (2026-10-10)

Escalation by what a revert can undo.

- **Docs**: `DOCTRINE.md` and `CLAUDE.md`: in the engine tier a reversible call (anything a revert undoes) is made at once, in its own commit, flagged in the pull request and logged; only a call that reaches outside the repository or can't be reverted waits on the 15-minute wake-up timer. `docs/DECISIONS.md` D13; D11 points to it.

## 0.16.0 (2026-10-10)

The agent edition catches up with the full engine, a joint's position gets a public name, and sound stops shifting the game's random numbers.

- **Animation** (agent edition): a motion clip now turns the face, belt and toes with the body and the head, as in the full engine (`Humanoid._offsets`: a cartwheel goes upside down, the face follows the clip's head), and the cape trails behind the body's turn, not its facing alone. Both reached the full engine on 2026-10-06, after the agent edition was cut from it, and were never ported.
- **Engine**: `rig.worldOffset(p)`, in both editions: where a point in the rig's own frame (a joint in `rig.J`, or one offset from it) sits from its feet. It is what the private `rig._w` did; the starter games and the arena use the public name now, so models that copy them learn it. `API.md`, `AI_GUIDE.md` and the agent edition's header document it.
- **Engine** (agent edition): `cam.offset`, where the camera's focus sits on screen ([0, -40] keeps it above on-screen buttons), as in the full engine.
- **Engine**: the chip synth draws its own random numbers (both editions). It drew from `Math.random` only while sound existed, ran unmuted and wasn't throttled, so sound shifted every random number the game drew after it; now the same seed and inputs play the same game with sound on, off or muted.
- **Docs**: `DOCTRINE.md` and `CLAUDE.md`: an escalation arms a 15-minute wake-up timer (`send_later` in cloud sessions) and keeps working; a deviation with a case is welcome. `docs/DECISIONS.md` D10 (the owner kept D3 to D6), D11 (the timer) and D12 (replaying recorded sessions: the plan, and its trigger); D4 and D6 point to what changed.
- **Tools**: `tools/doctrine-check.mjs` no longer grandfathers `_w` in the starters and the arena, and points a new use of it at `rig.worldOffset(p)`.

## 0.15.0 (2026-10-10)

The doctrine adopted: what the engine optimizes and ten principles for an engine built for AI coding agents, with a check for each one this repository can hold, and existing code grandfathered rather than rewritten.

- **Docs**: `DOCTRINE.md`, the doctrine (agent-readable, agent-operable, verifiable without a display, assets as code and data, deterministic, the GPU rule, common ground, quality under the hood, pin what agents know, discovery first), then how each principle applies here, what was grandfathered and which check holds it. `docs/DECISIONS.md`, the decisions log, never cleaned up: the adoption and nine calls (D1 to D9), among them the engine keeping Canvas 2D, determinism coming from the test harness, one-file pages, and the token budgets for the manuals.
- **Docs**: two tiers. Prototypes are the Temporary labs: a change confined to one merges without a version bump or a changelog line, may reach past the engine's API, and notes any deviation in its `labs.json` entry (`deviates`, shown on the Labs page; the two 3D labs keep three.js's WebGL 2 fallback). Everything else is the engine tier. `CLAUDE.md` says how to deviate, escalate and record a call.
- **Tools**: `tools/doctrine-check.mjs` (`npm run doctrine:check`, run with the version and syntax checks by `npm test` and `npm run test:changed`): no binary file outside the approved list; the agent edition's header under 10,000 tokens and the API card under 13,500; no new use of the engine's private members outside `engine/` in the engine tier (today's uses are grandfathered by area, a prototype's are listed as the engine's to-do list, `--todo`; first on it, `rig._w`, which the starter games use); and no entry gone from the decisions log.
- **Tools**: `tools/determinism-test.mjs` (`npm run test:determinism`, a suite of `npm test` and `test:changed`): a fight in Emberdeep (a pack spawned on depth 3) and in the brawler starter, each played twice under the filmstrip's virtual clock and seeded randomness, must match pixel for pixel. `tools/filmstrip.mjs --expect-same` exits 1 when compared runs differ.

## 0.14.1 (2026-10-09)

Dead weight out: plans that were finished or never built, a dated audit and an unused tool. Every linked lab stays.

- **Docs**: `docs/ANIMATION-RESEARCH.md` is gone (a survey of famous animations and a build list of ones to ship ready-made, never started), and so is `docs/CONTROLS-AUDIT.md` (the 2026-09-29 controls audit, long done). `docs/LAB-3D.md` keeps the 3D labs' decisions, trade-offs, contents, build and lessons and drops the finished plan's milestones, judging criteria, fallbacks and scope. `docs/MOCAP.md` drops its "Looking ahead" list of open questions; `docs/DAN.md` drops what building Dan changed in the tools (0.8.0 below has it).
- **Tools**: `tools/slice-test.mjs` is gone: nothing used it, and the genre kits (`dist/kits/`) are already the engine, the shell and one slice.

## 0.14.0 (2026-10-09)

The 3D-drawn stress test is retired: two clear tools remain, the engine for 2D and its classic "3D" views, and the 3D world for real 3D.

- **Rendering**: `/stress-3d` (the 2D stress test's game drawn by three.js) is gone, and its links open the 3D world stress test (`/stress-world`). The engine already does the light "3D" (classic views, side scrolling with depth, WebGPU lighting, no libraries); real 3D is the 3D world, which keeps its cameras, filters, lights, cards and puppets. The 2D stress test points to the 3D world for chase, first-person and fly cameras.
- **Engine** (2D stress test, `src/stress.game.js`): the hooks the 3D page drew through are gone (`HOOKS`, the depth camera's pose, the extra `window.__game` fields); the game plays and draws as before.
- **Tools**: `tools/stress-test.mjs` (`npm run test:stress`, a suite of `npm test` and `test:changed`) checks the 2D stress test's cameras (a `?cam=` link, a fixed camera, side scrolling, side scrolling with depth), moved out of `tools/lab3d-test.mjs`, which now checks the 3D world lab only. A change to the 2D stress test no longer runs the 3D suites.
- **Docs**: `docs/LAB-3D.md` says why the 3D-drawn stress test was retired and keeps what it taught (rules that never read the drawing, no stalls mid-fight, a three.js r182 instancing bug); the Labs page drops it.

## 0.13.0 (2026-10-09)

The stress test built again from the ground up as a 3D game, with Rapier physics, sharing only the animation system.

- **Rendering**: a new temporary lab, the stress test as a 3D world (`/stress-world`, Labs → Temporary). It tries to do what the 2D stress test does (a torch-lit hall, walkers, slimes and wisps that take turns to attack, waves, a particle storm, the same panel and benchmark) the way a 3D game would, and may feel different: it isn't a head-to-head. three.js r182 on WebGPU or WebGL 2; characters as Cards (the engine draws them, from the camera's turn and tilt, at about the screen's pixel size) or Puppets; the engine's views as real 3D cameras in perspective or orthographic (O), side scrolling with depth (M), a custom turn and tilt, chase, first person, fly and fixed (F), with links; walls facing an outside camera cut low and pillars between it and the fight cut to stumps; the 3D stress test's filters (cel, pixel, bloom, FXAA); fog that starts past the hero; resolution at the engine's pixels, balanced or full.
- **Engine** (the lab's game, `src/stress-world/20-sim.js`): Rapier 0.19.3 (SIMD) in the engine's own units with z up, so rigs, moves and reaches read as in the 2D games. The hero is a character controller that walks, dashes, jumps (Space) onto low walls and galleries, climbs stairs and slopes, pushes crates and shoves monsters aside. Every monster is a rigid body: the 2D page's AI sets the velocity each wants and the physics resolves the crowd (no separation code); knockback is momentum; big hits throw bodies up and the fallen fly and slide (Launches); 0 to 300 crates and barrels; solver iterations on the panel. A flow field over the walkable grid takes the crowd up the stairs after the hero. A scripted 600-step fight hashes to the same state on WebGPU and WebGL 2.
- **Art**: the hall is ASCII text (`src/stress-world/10-hall.js`), the 2D hall's layout from the same seeds plus a raised rune dais with a sloped edge and two galleries up stairs; colliders, floor heights, the walkable grid and meshes all come from it. Every texture is drawn by code: the 2D hall's floor, brick walls and low walls, pillars with plinths and capitals, crates and barrels, braziers with flames.
- **Rendering** (3D stress test): no more hitches when a crowd first needs a new card atlas page. three.js r182 keeps the matrices of an instanced mesh with 1,000 or fewer instances in a uniform buffer named after the mesh, so every page (25 to 49 cards) compiled its own shader and GPU pipeline the first time it was used, past the two pages the warm-up made (about 50 cards on screen). Pages now have room for more than 1,000 cards and read their cells from one named attribute, so they all share one shader: from 36 to 1,200 cards on screen no pipeline is built.
- **Tools**: `tools/stress-world-test.mjs` (`npm run test:stress-world`, a suite of `npm test` and `test:changed`): the banned-API rules, both backends, the same proof hash, a fight in both looks with no GPU pipeline built mid-fight (nor when the crowd grows past the atlas pages the warm-up made), kills and launches, a jump, the stairs to a gallery with monsters following, a crate knocked about, every camera and filter, W walking away from a fixed camera, the benchmark's report. The benchmark and metrics split CPU time into physics, logic and drawing. `tools/lab3d-test.mjs` checks the 3D stress test with a 400-monster crowd of cards too.
- **Docs**: `docs/LAB-3D.md`, the stress test as a 3D world; the Labs page lists it with its question and links.

## 0.12.1 (2026-10-08)

The 2D page's side scrolling with depth stays sharp zoomed out.

- **Rendering** (2D stress test): the depth view (Mode 7) draws at the screen's own resolution, one buffer pixel per screen pixel, so its characters, drawn by the engine at the size their distance gives, are sharp near or far, zoomed in or out (at the page's own pixel size a zoomed-out hero was a few blocky pixels). Its damage numbers and notes are drawn as large as at the page's own pixel size; the engine's lighting pass and its particles are skipped under it (it draws its own). The engine's pixel size comes back with depth off.
- **Tools**: `tools/lab3d-test.mjs` checks that the depth view draws at the screen's resolution and that the pixel size returns after.
- **Tools**: faster pushes. `npm run test:changed` (`tools/test-run.mjs`) runs the version and syntax checks and only the suites that cover the changed files (read from git against main; version-number-only changes, the build's output and the changelog don't count; the engine, the build or the dependencies run everything), with why it chose each and how long each took; `npm run test:which` shows the choice. `npm test` runs every suite through the same runner, with timings. `CLAUDE.md`: push and merge once `test:changed` passes, then run the full suite in the background and fix forward or revert.

## 0.12.0 (2026-10-08)

Depth for side scrolling, the Mode 7 way on the 2D page and in real perspective on the 3D one, and sharp characters when the 3D page zooms out.

- **Rendering** (both stress tests): side scrolling with depth (M, `?view=side&depth=1`). A perspective camera on a rail follows the hero sideways and keeps him 110 to 260 units away, so he shrinks walking into the hall and grows coming back. The 2D page draws it as SNES games did, Mode 7: the floor a screen row at a time from the map's own floor texture, then walls, braziers, telegraphs, trails and every character back to front, each drawn by the engine at the size its distance gives (crisp, not a scaled sprite); torchlight as warm pools on the floor. The 3D page puts a real perspective camera at the same pose. The mouse aims at the floor through the same projection.
- **Rendering** (3D stress test): at the balanced or full resolution the engine draws each card as fine as the picture's own pixels (cells up to 256 pixels, outlines one engine pixel thick), so zoomed out the characters are sharp, not small sprites blown up; at the engine's pixels nothing changes.
- **Tools**: `tools/lab3d-test.mjs` checks the depth view on both pages (the 2D page draws the crowd, and the hero shrinks and grows with depth; the 3D page takes a perspective camera) and the cards' detail at the full resolution.
- **Docs**: `docs/LAB-3D.md`, side scrolling with depth and sharp cards; Labs links to both.

## 0.11.0 (2026-10-08)

The stress tests, head to head: the same cameras on both pages, the 3D page's own cameras and filters, and no more stalls mid-fight.

- **Rendering** (3D stress test): no stall when a fight starts. The first frame draws every batch, atlas page, trail and floor shape once, empty, so their GPU pipelines exist before they are needed (again after a filter change); each effect pool shares one material; the card atlas is fixed 512-pixel pages that are never remade, and only the pages in use upload and get outlined. A 50-monster fight in both looks builds no pipeline (the last version built four, the 1% low of 34 fps at 50 monsters); as a fight starts, the cards' worst frame drops from 72 to 29 ms and their median from 31 to 16 ms (headless WebGL 2).
- **Rendering** (3D stress test cameras, 1 to 4): chase (behind the hero, in front of walls), first person (his eyes) and fly (WASD, Q and E, Shift), mouse steering once a click captures it (Esc frees it); F fixes any of them where it is, a fixed 3D camera while you play; `?cam3=` links. The hero's controls follow the camera (W walks away from it, he aims where it looks), and cards are drawn from its turn and tilt. P now switches the resolution (X also swung the sword).
- **Rendering** (3D stress test filters, N): Clean, Comic cel (shade bands, ink strength, ink width, colour punch) or Pixel (pixel size, colours per channel, dither) on the entire scene, the characters and objects, or the environment, with bloom and FXAA: TSL in `PostProcessing`, on WebGPU and WebGL 2, with an MRT mask the character and object materials write while a filter is on. `?fx=`, `&fxto=`, `&bloom=1`, `&fxaa=1`.
- **Rendering** (3D stress test): a resolution menu (engine pixels, balanced at half the screen's, full; P cycles; `?res=`).
- **Engine** (both stress tests): full screen, and start in full screen (remembered on the device; the first click or key enters it, as browsers require); the side scrolling view, a custom view (turn, tilt, height boost, on top of zoom and turn), fix camera here (F: it stays put while the hero moves on) and Copy camera link (`?cam=`, the free camera room's format, opens the same camera on either page); the engine's own looks, dithered translucency (`E.style.trans`) and the readable characters tilt (`E.style.charPitch`).
- **Tools**: the benchmark's table and report give game logic, drawing and CPU ms for each step, and the report names the camera, the engine looks and (3D) the filter. `tools/lab3d-test.mjs` also checks the 3D stress test's cameras (W walks away from a fixed camera), its filters, that no GPU pipeline is built mid-fight, and the 2D stress test's cameras (a `?cam=` link, a fixed camera staying put, side scrolling).
- **Docs**: `docs/LAB-3D.md`, the 3D stress test's cameras, filters, engine looks and the warm-up; Labs entries with links to each camera and filter.

## 0.10.0 (2026-10-08)

The stress test drawn in real 3D by three.js, for a head-to-head with the engine's own renderer (`docs/LAB-3D.md`, *The 3D stress test*).

- **Rendering**: the 3D stress test (`/stress-3d`, Labs → Temporary → Stress test in 3D): the stress test's hall, hero, walkers, slimes, wisps and the fallen drawn by three.js r182 (WebGPU, or WebGL 2; `?backend=webgl` forces it) with the engine's own camera (view, zoom, turn, height boost, shake), so it frames and aims like the 2D page. Two looks (C switches): **Card** (the engine draws each character onto a card in the hall, from one sprite atlas) and **Puppet** (3D parts on the same joints in shared instanced batches, with outlines, torchlight and shadows). X switches between the engine's pixels and full resolution.
- **Rendering** (combat): telegraph arcs on the floor during wind-ups, blade and claw trails as ribbons, bolts with their own lights, every particle kind, damage numbers and notes in the engine's pixel font. The lights are a fixed set: up to 30 torches (the two nearest the hero cast shadows), up to four wisp and four bolt lights.
- **Engine** (stress test): the 3D page runs the 2D page's game code unchanged and replaces only the loop's drawing step, so gameplay, controls, the panel, its metrics ("Drawing (CPU)" is timed the same way) and the benchmark are the same on both. The game hands the 3D page its map, torches, shots and frame numbers, and the benchmark's report names the renderer that drew it.
- **Tools**: `tools/lab3d-test.mjs` also checks the 3D stress test on WebGL 2 and WebGPU: a fight with every monster kind in both looks, the panel's numbers, the hero under the keys, no errors; and keeps its rules (no `WebGLRenderer`, `ShaderMaterial`, compute or GPU read-backs) in `src/stress3d/`.
- **Docs**: `docs/LAB-3D.md` describes the 3D stress test, where it differs from the 2D page and why, and a three.js r182 bug to remember (an `InstancedMesh` of more than 1,000 instances with `DynamicDrawUsage` never sends its changes to the GPU).

## 0.9.0 (2026-10-08)

A temporary lab that puts our characters in a fully 3D world, to see what carries over (the plan and its trade-offs: `docs/LAB-3D.md`), and the camera labs that led to it.

- **Rendering**: the 3D world lab (`/lab-3d`, Labs → Temporary): a stone room built from a text map in real 3D with three.js r182 (`WebGPURenderer`: WebGPU, or WebGL 2 by itself; `?backend=webgl` forces it) and Rapier 0.19.3 (SIMD), every texture and shape drawn by code (the floor is the engine's own `E.tex.flagstone`). Sun shadows, flickering torches, walls cut away on the camera's side as the engine does, outlines in the engine's outline color, fog, and a pixel-art pass that draws the engine's 240 lines.
- **Rendering** (cameras): the engine's five views as orthographic cameras with its exact height boost (in the projection only), turned 45° at a time; and the cameras real 3D gives for free: a free orbit, a first-person fly camera and a third-person chase camera. Fix camera puts any of them in the address.
- **Animation**: the rigs, every move, the mocap player and Dan's body run unchanged in 3D, two ways, alone or side by side: **Card** (the engine draws the character from the camera's angle onto a card facing it: the exact look, flat, at one depth) and **Puppet** (3D parts hung on the same joints, listed as data, e.g. `['limb', 'hipL', 'kneeL', 1.45, 1.2, 'pants']`: real depth, light and shadow, any camera; the look an approximation). A mocap figure plays CMU and hero clips; Dan swings on a timetable.
- **Engine** (gameplay): the hero walks a lap or you play it (WASD, J or a click swings the engine's three-hit combo, K or Space dashes), moved by Rapier's character controller: it slides along walls, shoves crates and knocks them flying. Gameplay runs on the CPU at a fixed 60 Hz and never reads the renderer: 600 scripted steps give the same state hash on WebGPU and WebGL 2, shown on the page.
- **Rendering** (earlier labs in this release): the free camera room (`/free-camera`): any orthographic camera the engine can give (turn, tilt, zoom, move, fix) and a fly mode on a small renderer of its own, to show what the engine can't do; and the shapes comparison (`/shapes-compare`).
- **Tools**: `tools/vendor-3d.mjs` vendors the two libraries into `vendor/` at pinned versions with checksums (`--check` verifies them); `tools/lab3d-test.mjs` (in `npm test`) checks the checksums and the lab's rules (no `WebGLRenderer`, `ShaderMaterial`, `onBeforeCompile`, compute or GPU read-backs), opens the lab on WebGL 2 and WebGPU (headless, on a stand-in canvas), compares the hashes, plays it and saves a picture of every camera and look. `tools/build.mjs` can join a folder into one ES module (`@inline-module`) and take a file's first section (`@inline-head`).
- **Docs**: `docs/LAB-3D.md`, the plan: why three.js r182 and Rapier 0.19.3 (releases the models know well, not the newest), the GPU rule, Card versus Puppet, what an agent reads.

## 0.8.1 (2026-10-07)

The engine files now tell an AI agent what lies outside them, and how to take from it.

- **Docs**: a map of the store outside the engine files, where an agent reads: at the end of the agent edition's manual (about 600 tokens), in the full engine's header, in `API.md` (so in every genre kit) and in `AI_GUIDE.md` ("Where to find more"). It lists the 325 curated motion clips and 2,548 motion-capture takes, Emberdeep's worked examples (monster and boss bodies, heroes whose bodies are not people, skills) and the genre kits. Each step has its command: search the catalogs or `node tools/cmu.mjs ledger <word>`, cut the clips a game needs into a small set with `tools/anim-set.mjs`, play them on any Humanoid with `src/mocap/mocap.js`. The map also says the store's files are large: search them, never read one whole. Clips play on the agent edition too (tested); the full engine also turns the face and hair with a clip.
- **Tools**: `npm run test:agent` checks the map: every path it names in the four places exists, and its recipe works (the ledger search, the cut of a curated clip and a motion-capture take, both played on the agent edition's Humanoid). `tools/version.mjs` also writes and checks the version the README states (it said 0.7.0 through 0.8.0).

## 0.8.0 (2026-10-07)

A third playable character, adapted from concept art, and what building it taught the character tools.

- **Characters**: Dan, the Brood-Scythe (`src/emberdeep/22-char-dan.js`, `?character=dan`): a stalking alien beast with two bone scythes for forearms, a horned crown, a spined back, a tail and egg sacs on its hips, about 1.25x the Wanderer. Its custom body has reverse-kneed legs with three-taloned feet, arms solved with IK, scythes that swing on springs, a swaying tail and a slump when it falls; its egg sacs swell and glow as they ripen. Six skills of its own: **Reap** (right, left, then a scissor cut), **Pounce** (a leap that lands impaling), **Harvest Whirl**, **Hatch** (ripe sacs become broodlings that hunt and bite), **Frenzy** (a roar: faster attacks, leech) and **Brood Burst** (a void blast that grows with the brood). Every kill ripens one of six sacs, shown over the skill bar. Its own save, arrival (drops, lands in a crouch, roars), title loop and menu notes. On the autopilot it clears depths 1-10 in 0.73x the Wanderer's time with no deaths.
- **Characters** (the body contract): a body may list the bones that keep their length (`rig.bones`); a character may `prime(h)` its own resource for casts outside real play (the gallery's demos, the sandbox's unlimited resources, the character test); a skill may hold the autopilot back until it is ready (`bot: { ready(h) }`).
- **Tools**: the character sheet measures a body's own bones (a Humanoid's limbs by default) instead of the Humanoid's on every body, and a pop is now a joint that jumps in one step against the steps around it, so a long blade's fast, steady sweep is not flagged. The balance run is repeatable at last (the game's clock now moves only with its steps: slow motion, the death panel and the performance governor read the real clock, so two runs of one hero drifted apart after depth 5), and its summary compares each depth once, with the time and deaths of every try.
- **Emberdeep**: the autopilot measures its progress along the way it wants to go: pressed against a solid prop, the push-out jittered it back and forth fast enough that it never counted as stuck, and a run could stall in place.
- **Docs**: `docs/DAN.md` (from the concept art to the game), and the recipe in `docs/CHARACTERS.md` with the new hooks.

## 0.7.0 (2026-10-07)

Everything merged since 0.6.0 (none of it had bumped the number), plus versioning and the tools for adding a playable character.

- **Tools** (versioning): one number everywhere (`tools/version.mjs`, checked by `npm test`), a deploy-time build stamp (`tools/stamp.mjs`, run by the host), shown in the game and the labs; this changelog; `CLAUDE.md` with the rules for every change.
- **Characters**: playable characters are a registry, `def('characters', id, spec)`, like monsters and skills. Every place the game treated the Wanderer and Codex differently (16 checks of Codex's name in 7 files) now asks the character's entry: its body, starting skills and gear, save slot, stats, arrival, title pose, menu preview, paper doll, captured clips and its own animation layers. A new hero is a file of its own and needs no edits to shared code. Nothing a player sees changed: the existing suites pass and before-and-after filmstrips of both heroes match pixel for pixel.
  - The body contract (what the game calls on a hero's rig) is written down in `src/emberdeep/18-characters.js` and checked: `checkRig(id)` drives a body through 14 states, two facings and every view, and names each broken part.
  - A character's `look` sets its Humanoid look under the gear; its Echo and paper doll wear it too.
  - `tools/ed-character-test.mjs`: what every hero must do (its entry and body, the menu and its own save, movement and the dodge, its starting skills, every shared skill with its body, its Echo, the paper doll, arriving in a depth, a potion, a knockdown, death and revival, every view, the title, the gallery, a phone held upright). `npm test` runs it for every registered hero.
  - `tools/ed-sheet.mjs`: the character sheet, one image of the hero in every state and view, a turnaround and game scale on every theme's floor, with numbers a model can trust more than its eye: size per view, palette depth, contrast against each floor, and motion lints (pops, feet sliding, joints under the floor, stretching bones). The same image and numbers every run.
  - `npm run character:check -- <id>`: syntax, build, the character test and the sheet, with a short summary.
  - `npm run new:character -- <id> --body humanoid|custom`: a hero that already passes every check (a dressed Humanoid, or a custom body that keeps the contract) with two skills of its own. `npm test` checks both templates.
  - `tools/ed-balance.mjs --character <id>`: the autopilot plays depths with a hero and with the Wanderer, stepped by hand and seeded (fast, and the same every run), and compares time, deaths and level. Skills say how the bot should use them (`bot: { heal: .65 }`) instead of being special-cased by name.
  - `docs/CHARACTERS.md`: the recipe, from a brief to a checked hero.
- **Emberdeep**:
  - Codex, the Unwritten: a second playable character with its own procedural rig, six signature spells and a separate save.
  - A developer sandbox and an explained tuning panel (every rule number a knob, with search, tiers and reset); customizable keyboard, mouse, gamepad and touch controls; difficulty sliders in 1% steps.
  - Fills a phone held upright, with full screen and a phone HUD.
  - The hero plays 15 captured moments (landing, three deaths, victory, level-up, listening, reaching for loot, flinching and more).
  - The death panel waits for the hero's fall to land.
- **Mocap**: ready-made animation as readable key poses an AI model can read and edit: a glTF importer, retargeting onto the Humanoid, the Mocap Lab, both Quaternius libraries (88 clips), Mesh2Motion (177 clips), 60 moments cut from the CMU motion capture database and every one of its 2,548 takes in the lab's library, with a ledger of all of them. The hero turns, tilts and rolls with a clip; the sword can be put away.
- **Engine**: the agent edition, the essential engine and its manual in one readable file for AI coding agents (`dist/my-3d2dge-agent.js`).
- **Tools**: repeatable, comparable filmstrips (`--seed`, `--compare`); gallery deep links; contact sheets for animation sets; the Labs page (every lab, test page and demo, one tap away); Claude Code cloud sessions (a SessionStart hook, `CHROMIUM_PATH`); the checker's report says which build it checked.
- **Docs**: the README's prop count (38, not 39).

## 0.6.0 (2026-09-28)

- **Art**: the PS1 / N64-era look kit: HD characters (shaded limbs, faces, outfits, hair, armor, sizes), hue-shifted shading (`E.tones`, `E.ramp`), parallax backdrops, textured tiles and wall materials, procedural props, explosions, smoke and fire, the 5x7 font and extruded titles.
- **Animation**: the move library (`E.MOVES`, `E.Combo`), poses and stances, side-view chops, weapon trails, camera zoom and turn; the animation lab kit.
- **Emberdeep**: the signature game, a hack-and-slash that goes down forever: skills and the passive tree, monsters and bosses, loot, Emberhold, one new mechanic per depth, the gallery, the autopilot.
- **Tools**: genre kits and single-file editions for AI remakes; the hosted site.

## 0.5.0 (2026-09-27)

- Renamed to my-3D2dge; genre kits and single-file editions for AI remakes.

## 0.4.0 (2026-09-28)

- **Tools**: the single-file AI edition, the API card, the starter game and the headless checker.

## 0.3.0 (2026-09-28)

- **Rendering**: the stress test with a benchmark; crowd optimizations (culling, direct draw, cached walls, shadows and glows, faster rig projection), runtime resolution, frame stats.

## 0.2.0 (2026-09-28)

- **Rendering**: optional WebGPU lighting (shadows, wrap light, glow, heat shimmer) with a Canvas fallback.

## 0.1.0 (2026-09-28)

- **Rendering**, **Animation**: views, rigs, the renderer, lighting and the first examples (as the CO55 2D engine).
