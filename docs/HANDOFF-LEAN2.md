# Handoff: the lean repo, second pass (fourteen kits out, nine modules with them)

> **Status (2026-12-18, at v0.181.1): stages 0 to 4 merged; stage 5, the owner's answer, in progress.** He answered
> [For the owner](#for-the-owner) on 2026-12-18 (D277): what is no longer necessary goes, the calls the reviews left him
> included, since git keeps it. [Progress](#progress) says what has landed; [Resume](#resume) how to pick it up. The
> owner's word is D274 and D277. Baseline: v0.177.0, tracked files about 80.6 MB (58.2 of it built), 17 kits, 14 modules;
> at v0.181.0, 58.6 MB, 3 kits, 5 modules. The first pass is D268 (`git show 13cf4f0:docs/HANDOFF-LEAN.md`); its lesson
> is in [The sweep](#the-sweep): search the prose too.

## The owner's word (2026-12-18, D274)

"The rest are cool, but I don't think they add value. The value anymore, it was an attempt to get weaker models to make
games but they would just make bad version of the games that look like a my-3d2dge." "The goal is to lean up the repo,
make it easier for agents to use when they are handed it and reduce the cost and complexity to iterate and improve the
core engine/game." His answers the same day: keep the 2D shooter, 3D action and 3D shooter; the modules no kept game
uses go too; plan it, then do it.

1. **Fourteen kits go**, with everything registered for them: `src/starter/` 10-adventure, 20-platformer, 33-pinball,
   34-artillery, 40-rpg, 45-roguelike, 47-tactics, 48-rts, 49-sim, 50-brawler, 55-fighting, 60-animlab, 64-sky;
   `src/starter3d/` 40-horror. About 14 MB of the repository (each kit's own page in `dist/kits/` is most of it).
2. **Nine modules go**, the ones only those kits loaded: fight, gen, grid, mesh, physics, rpg, story, strategy, terrain.
   No kept kit, Emberdeep, lab or template loads one (checked at v0.177.0); `mode7` stays for the stress test, `arcade`
   for the shooter, `dualsense`, `hub` and `hub-world` for Emberdeep. Three comments name one of them and take any object
   of its shape: Mode 7's `m7.mesh` (any `{ draw }`), the 3D engine's `world.unlock` (any inventory with `has` and
   `remove`), the minimap's `fog`: they say the shape instead.
3. **What their going leaves** goes or shrinks: the 2D kit frame with one slice left, the suites built on many kits, the
   docs that describe them, and core names only the removed kits called (a list for the owner, as D273's was).

**Stays:** the 2D shooter (`src/starter/30-shooter.js`), 3D action (`src/starter3d/10-action.js`) and 3D shooter
(`src/starter3d/30-shooter.js`), each with its kit page and its place in the handoff package; Emberdeep and its
playground; the modules arcade, mode7, dualsense, hub, hub-world; the engine's Shell (the handoff's template game uses
it); the history (CHANGELOG's old sections, `docs/DECISIONS.md`, `docs/FEEDBACK-LOG.md`).

## Stages

Each is one pull request: open it as a draft before the first line (D267's claim), then CLAUDE.md's steps (version,
changelog, rebuild, `npm run test:changed`, GitHub's `tests` green on its last commit, squash-merge `vX.Y.Z: ...`). A
change to the engine or the build runs every suite: start it in the background.

### Stage 1: the fourteen kits (a minor version)

- Delete each slice and its `.lines.json`, 3D horror's in `src/starter3d/`; the asset sets only they inline
  (`src/assets/sets/` adventure, platformer, rpg, brawler, animlab) and their `@inline-with` lines in
  `src/starter.template.html`; any other set or catalogue only they used (`rg` each).
- Registries: `SLICES` in `src/starter/00-shell.js` (and `starter.slice.<id>.about` in its lines), `05-families.js`;
  `src/starter3d/00-shell.js`, its lines, `05-families.js`; `SLICES` and `SLICES3D` in `tools/build.mjs`; the kit routes
  in `tools/routes.json`; `src/labs.json` (section `kits`, and the To check cards in `check`); `BOTS` and `BOTS3D` in
  `tools/kit-bots.mjs`.
- Suites that name them: `tools/phone-test.mjs` (the most), `kits-test.mjs`, `kits-node-test.mjs`, `kit3d-test.mjs`,
  `catalogue-test.mjs`, `assets-test.mjs`, `agent-bench.mjs`, `determinism-test.mjs`, `replay-test.mjs`,
  `standard-test.mjs`, `quarter-test.mjs`, `labs-test.mjs`, and every count of kits a suite holds.
- Emberdeep: the Workshop's anvil (`?play=2d`) and doorway (`?play=3d`) in `src/emberdeep/57-quarter.js` stay and open
  one and two kits; `src/emberdeep/DESIGN.md`.
- Words: README (the files table, the kit lists, Genre coverage), API.md's playbook, AI_GUIDE.md's genre recipes (a
  recipe stays only if it stands without its kit), `docs/KITS.md`, `docs/CONTROLS.md` (its table's rows) and the other
  `docs/CONTROLS-*.md`, `docs/CHARACTERS.md`, `docs/STANDARD-FEATURES.md`, `src/handoff/README.md` and the package's
  index, CLAUDE.md, AGENTS.md, `docs/HANDOFF-OWNER.md` (the To check cards), `docs/HANDOFF-MOVES.md` (B1's proof films
  the 2D kits: the shooter and Emberdeep's pages carry it now).

### Stage 2: the nine modules (a minor version)

- `engine/modules/` fight, gen, grid, mesh, physics, rpg, story, strategy, terrain; their suite `tools/fight-test.mjs`
  and fixture `tools/fixtures/army.html` (with the phone case on it); their cases in `tools/contract-test.mjs` (both
  editions: Mode 7's checks that draw an `E.Mesh` take a plain `{ draw }`) and `tools/modules-test.mjs`; their rows in
  `tools/test-run.mjs`, `tools/api-index.mjs`, `tools/doctrine-check.mjs`; the card's module list, AI_GUIDE.md, README,
  `engine/modules/README.md`, the agent edition's header; the three comments above.
- Then the code those leave: `rg` each name the removed code exported or called, in both editions; what only served it
  goes.

### Stage 3: what is left to slim, and done (a minor version)

- The 2D kit frame with one slice: the families menu and the title's list of slices, the kit diet if one kit no longer
  needs its own; the suites on what remains (the Shell's phone checks on the handoff's template game where the shooter
  doesn't carry them); `docs/KITS.md` down to what a kit still is.
- For the owner: the core's names that only the removed kits called, with their sizes; they stay until he says.
- The reviews' stage-3 items below.

### Stage 4: the suites, what runs when (a patch or minor version)

- The reviews' stage-4 items below, then an audit of the rest: each suite's minutes on GitHub's last full run, what it
  guards, what else guards it; the single-move suites in one harness where they share their map and rig; every cut a
  line in `docs/DECISIONS.md`.
- Last: the sweep prints nothing; this plan's status says done, with each stage's version and commit; it folds.

### Stage 5: what the owner's answer cuts (two pull requests, minor versions)

The owner's word (2026-12-18, D277): "Remove anything that is no longer necessary and is dead weight. Remember, it's
always going to be in the Git if we actually need it." So:
- **5a, the core code:** every name in [For the owner](#for-the-owner) but `input.pan()` (in use), in both editions, with
  its tests and its words; a recipe or playbook row that stood on one says how to do without it, or goes if it cannot.
- **5b, what no longer earns its place around it:** the handoff package (`src/handoff/`, `dist/handoff/`,
  `tools/handoff.mjs`, the build's assembly of it, its tests and words): a handoff is now the core 2D game by its URL, the
  2D engine file or the 3D engine file. The road's early demos (Scarfrunner, Emberwell, the perspective lab, the stress
  test: their pages, sources and `tools/stress-test.mjs`): the Hall of the Road keeps their plaques as history, as it keeps
  the Waystone Hall's; and `mode7` with them (the module, its views checks and fixture). The resting language suite
  (`tools/ed-lang-test.mjs`): CLAUDE.md says where it is in git, for when translation starts (D261).
- **Not cut, and why:** the three kits (the owner moves them out himself); the Mocap Lab and the Asset Lab (tools in use);
  the agent edition and the two engine files (the handoffs); the logs (`CHANGELOG.md`, `docs/DECISIONS.md`,
  `docs/FEEDBACK-LOG.md`: CLAUDE.md says they are never cleaned up, a rule only the owner changes); the version's churn
  across files (a process, not weight).
- Last: the sweep prints nothing; the status says done, with each stage's version and commit; the plan folds.

## What the reviews found

On 2026-12-18 the owner had two other models review this plan and the repository, read-only, at v0.177.1: GPT 6.3
Astra (ultra, through Codex) and Gemini 4 Carbon (high, through Antigravity). Every claim below was checked in the code
before it was taken; what proved wrong is at the end, so nobody checks it again.

**Into stage 1** (each breaks the stage if left): the build never deletes a kit page it stops writing
(`tools/build.mjs` cleans only `dist/handoff/`), and `kits-test`/`kits-node-test` scan `dist/kits/`: the fourteen
pages are `git rm`'d. `tools/modules-test.mjs` opens the adventure page and `tools/fight-test.mjs` the fighting page:
the fight suite retires here. One family left makes the title a plain `E.Menu` (`src/starter/00-shell.js`, `menuOf`),
which `kits-test` must expect. The Workshop's mannequin opens `?play=2d#animlab` (`57-quarter.js`, `quarter-test.mjs`):
it opens the playground instead. The Notice Board's paging test needs more To check cards than remain;
`replay-test.mjs` opens a removed card (`#at/check/roguelike_on_your_phone`) and the brawler's two-player scene.
Leftovers of the first pass: AGENTS.md's `kart` commands, `src/handoff/README.md`'s vehicles, the Labs list's "seven
3D games", the agent edition's "22 genres; 7 more in 3D", the six removed modules in `tools/lines.mjs`'s `MOD`.

**Into stage 2:** the nine modules export more than the sweep named (`E.FIGHT_KEYS`, `Match`, `FightSelect`, `tint`,
`Turns`, `needs`, `choose`, `overlay`, `tooltip`: in the sweep now). Some core checks live inside the module tests that go
(`tools/contract-test.mjs`: input zones, a dialog's tap, input gestures, the free camera): they move out first. The 3D
engine's parts only 3D Horror or the first pass's kits called (camera zones, `world.unlock`/`world.through`, tank
controls, `_behindPose`) go if no kept 3D kit calls them.

**Into stage 3:** the combined 2D page (`dist/my-3d2dge.html`, 2.8 MB) plays the shooter alone after stage 1: it retires
and `?play=2d` opens the shooter's page (and the 3D page the same way, if the play file can carry the two 3D kits
without it). Both `05-families.js` go with it. The kit diet (`tools/diet.mjs`, `DIET` in `tools/build.mjs`) costs more
than it saves with three kits: every new engine section needs a `DIET` row, and an edit to `tools/build.mjs` runs every
suite; it goes, the kit pages' growth measured and said. The five labs that inline the readable 1.3 MB engine (arena,
asset lab, mocap lab, perspective lab, stress test) take the minified core, about 3.5 MB, unless the play file grows.
The Codex pictures (`docs/assets/`, 1.2 MB, showing the old body: D142) go; README and `docs/CODEX.md` link the
playground's yard. `tools/ed-balance.mjs` goes (balance is the players', D254). Searching: the handoff package gets an
`.ignore` of its own (its `vendor/`, the asset and mocap sets: 6 MB an agent's `rg` reads today), and the repository's
`.ignore` takes in the same bulk data and the `.tsv` import ledgers (`src/*/catalogs/*.tsv`, 0.6 MB).

**Into stage 4:** a change to Emberdeep's docs (`src/emberdeep/DESIGN.md`, `TUNING.md`) selects 25 suites today, the
party simulation's 40 minutes among them, though no tool reads either: docs select none. On `test:changed` the hub suite
runs quick (4 minutes) and the full one (25) only when `vendor/hub/` changes, and in `npm test` and main's run. An asset
set selects only the kits that inline it. The slow Emberdeep suites get a quick tier for `test:changed`.

**The owner's calls** (not taken; each saves a lot and changes more than this plan's word covers):
1. Stop committing the handoff package (`dist/handoff/`, 12 MB, about 10 after this pass): it would be built
   (`node tools/handoff.mjs --zip`) instead of downloaded from the repository.
2. Retire the road's early demos (arena, perspective lab, stress test, Scarfrunner: about 4.2 MB of `examples/`, the
   Hall of the Road's exhibits) and the `mode7` module, which only the stress test's side view still loads.
3. Stamp the version into the module headers at build time instead of rewriting them in every release (a release
   rewrites about 100 files today).
4. The resting language suite (`tools/ed-lang-test.mjs`, D261): kept until translation starts, or deleted and fetched
   from git then.

**Checked and not taken:** "seven uncalled tools" (`ed-play` is run by the suites and the playground's test;
`anim-sheet`, `to-glb`, `ed-smoke`, `cross-engine-math` are documented tools with their scripts; only `ed-balance` goes);
`src/assets/sets/tavern.js` "orphaned" (the Asset Lab carries every set); the agent bench's five era briefs (they still
measure building without a kit, 3 KB).

## The suites

Stage 4's audit (2026-12-18). A suite's minutes are its time in the full run after stages 1 and 2 (`npm test` on the
owner's machine, six at a time: 30 min 45 s in all; the run after stage 1 agrees within a minute a suite), and a new
form's as run for this stage (two at a time, beside other agents' runs). What runs when is `tools/test-run.mjs`: its
table, `SUITES`, holds each suite's paths, minutes and quick form, and `npm run test:which` (`--list`) now says about
how long a choice takes, by those minutes, which deal the shares on GitHub's machines too.

- **A doc selects the suites that read it.** A `.md` under `src/` or `engine/` selects only a suite that names it whole,
  never one by its folder: no tool reads Emberdeep's `DESIGN.md` or `TUNING.md` (`rg` over `tools/` finds comments), nor
  the modules' README. Contract names the three docs it reads that selected nothing (`docs/ASSETS.md`, the handoff
  package's two READMEs); `docs/CHARACTERS.md`, `docs/ASSETS.md` and `docs/ASSET-IMPORT.md` no longer select the suites
  that read none of them (`ed-character`, `new-character`, `assets`).
- **Quick forms on `test:changed`**; `npm test` and main's run take the whole, where what a quick form leaves out is
  found and fixed forward. `hub` is one suite where it was `hub` and `hub-full`: its quick plan on a change, the whole
  when `vendor/hub/` or the test itself changes. `ed-party-sim` runs the census, one hero alone, a party of two, the
  rules, twins and halves, in three parts, but the whole when the party's own files change (`19-heroes.js`,
  `85-join.js`, `86-party.js`, `87-versus.js`, `88-split.js`, the sim, `tools/page.mjs`). `ed-attract` runs two clips
  (a boss's depth, the town) and no real-time run, but the whole when the attract mode's files change (`90-scenes.js`,
  `91-attract.js`, `91-reel.js`, the test, `tools/filmstrip.mjs`); `ed-reel` plays every clip to its end, with no
  browser, on every change to Emberdeep. The suites over ten minutes are these three and the resting `ed-lang`;
  `ed-party` (8 minutes) and `ed-reel` (7) stay whole.
- **An asset set** selects the kits that inline it (their templates' `@inline-with`), not every kit; the suites that
  read every set (`assets`; `labs` and `catalogue`, through the Asset Lab) and Emberdeep's (`ed-scenes`) as before.
- **`package.json`'s scripts** alone select the four quick checks; any other field, a dependency, still selects every
  suite (`--files` can't tell the two apart, and counts it a dependency).
- **The moves are one suite.** The 22 suites of the bodies' moves (E.Platformer's, E.Mover's, the Humanoid's head), each
  a process, a row, an npm script and a line of every run, are `moves`: their files in `tools/moves/`, changed in their
  path alone, run in turn in one process by `tools/moves-test.mjs` (160 s alone), each one's checks under its name.
  `node tools/moves/<name>.mjs` runs one alone, and a new move's suite dropped into the folder runs with them.
- **A change to the runner** selects `modules`, which checks the runner's choice for a module.

| Suite | Min | What it guards (and what else does) | Changed |
| --- | --- | --- | --- |
| version, syntax, doctrine, map | 0.0 | one version and its changelog; Emberdeep's joined script; binaries, the API boundary, the logs; what the map names | none: always run |
| look | 0.0 | a picture carried through a job's log (the Look workflow) | |
| ed-words | 0.0 | Emberdeep's lines files and its code agree | |
| ed-controls | 2.9, alone | Emberdeep's real keys, mouse, touch and pads | |
| ed-codex | 0.7 | Codex's own rules: his pages, glide, spells, a keg in his gauntlets (ed-character: what every hero owes) | |
| ed-character | 2.5 | what every hero owes, each hero | not selected by `docs/CHARACTERS.md` |
| new-character | 1.4 | the two character templates pass the character test | not selected by `docs/CHARACTERS.md` |
| ed-moves | 2.5 | the hero's moves: inert in play, each reaction when it should | |
| ed-playground | 1.8 | the Gallery's playground: every hero, both versions, both places, a phone | |
| ed-tune | 0.1 | Settings' tuning | |
| ed-scenes | 0.3 | the depths' set dressing from the store | |
| ed-lang | 12, resting | Emberdeep in the three test languages | rests (D261) |
| ed-reel | 6.8 | every clip and moment to its end, with no browser | |
| ed-attract | 15.9 | `window.attract` in Chromium: every clip from the title, idle, input, real time, `?noui` | quick: 5.0 |
| ed-party-sim | 44.4 | several heroes, with no browser (ed-party: what needs a screen, real keys and pads) | quick: 12.4, in three parts |
| ed-party | 8.2 | the party's screen, keys and pads | |
| bench | 0.0 | the agent bench's own machinery | |
| standard | 0.3 | what every game gets, on both editions | |
| phone | 1.7 | the shooter on a phone; pacing, sessions, menus, flicks and the Shell's bands on its page; a game with no touch | kits: below |
| kits | 1.4 | each kit's title, its proof twice, its bot, its words | kits only; an asset set runs its own kits |
| kits-node | 0.3 | the 2D kit's bot to its end in Node (kits does it in Chromium) | kits only; the same |
| contract | 0.5 | every documented behavior on both editions; the cards' examples and paths; the handoff package | selected by the three docs it reads |
| agent | 0.6 | the agent edition: its examples, its coverage, a subset of the full | |
| motion | 0.4 | transitions, the weather, the screen filter (10f and 10g are on the owner's list) | |
| players | 0.2 | `game.players`: joining, half keyboards, pads, the split screen | |
| traversal | 0.6 | the Platformer's moves filmed twice, the same pixels (moves holds their numbers) | |
| moves | 3.1 | the bodies move by move, with no browser | 22 suites made one (2.7 alone) |
| views | 0.5 | mode7's views and the chunked floor (mode7: the owner's call 2) | |
| modules | 0.3 | a module's path, by a fixture module and its kit; the runner's choice for it | selected by the runner |
| clips | 0.1 | the clip player, on both editions | |
| mocap | 2.8 | the Mocap Lab: every clip of every set on both figures | |
| ed-clips | 0.8 | the hero's captured moments in Emberdeep | |
| determinism | 1.4 | the same seed, the same pixels: Emberdeep (three), the shooter, two players | kits: the shooter's case |
| replay | 2.2 | sessions replay exactly: Emberdeep, the play file, the shooter, two players | kits: the shooter's case |
| assets | 0.0 | shapes, materials, the store, the games' cut sets | not selected by its two docs |
| labs | 1.9 | the Labs page and every route of the play file | kits: their routes |
| quarter | 1.6 | the Lantern Quarter and the play file's home | kits: the anvil and the door |
| audio | 3.4, alone | the music clock | |
| stress | 0.2 | the stress test's cameras (the owner's call 2) | |
| catalogue | 0.0 | 52in1's checker on Emberdeep's page and the play file | |
| hub-sim | 0.4 | 52in1's round with no browser: every mode on the fixture, both editions | |
| hub | 21.0 | 52in1's harness: the fixture, the play file's whole plan, Emberdeep's finish | one suite with `hub-full`; quick: 4.4 |
| ed-hub | 5.5 | Emberdeep's round, step by step | |
| ed-net-sim | 1.4 | the shared world, whole copies, with no browser | |
| ed-net-census | 3.6 | everything the world makes, filed for the other copies | |
| ed-net | 5.6 | the shared world in Chromium | |
| package | 0.3 | the package for 52in1 and its covers | |
| kit3d | 3.1 | the 3D engine (its rules, quick start, shapes, lock-on, first person) and the 3D kits | kits: below |

About how long, as `--list` reckons it (`--jobs 6`) on the measured minutes: before, the old table's choice; after,
the new one's:

| A run | Before | After |
| --- | --- | --- |
| every suite (`npm test`, main's run) | 76 jobs: 152 min of work, about 31 six at a time | 55 jobs: 152 min, about 31 |
| an Emberdeep doc (`src/emberdeep/DESIGN.md`) | 33 jobs: 116 min, about 22 | the 4 quick checks: seconds |
| Emberdeep's code (`src/emberdeep/30-monsters-core.js`) | 33 jobs: 116 min, about 22 | 30 jobs: 73 min, about 15 |
| the engine (`engine/my-3d2dge.js`) | 76 jobs: 152 min, about 31 | 52 jobs: 93 min, about 21 |

A full run stays where it was. No suite left guards only what the lean passes took (they took theirs with them: `fight`,
the fourteen kits' cases), and the pairs that look alike guard one thing from two sides: with a browser and without
(`kits` and `kits-node`, `ed-party` and `ed-party-sim`, `ed-attract` and `ed-reel`, `hub` and `hub-sim`), or one hero
and every hero (`ed-codex` and `ed-character`). Its time is Emberdeep's and 52in1's, some 125 of its 152 minutes of
work and `hub`'s whole plan its longest job (21), which this stage weakens in no way; its other floor is the two suites
that run alone at its end (`audio`, `ed-controls`: 6.3 minutes), which time real sound and frames and so run by
themselves.

**The kits' share**, to go with them (the owner's direction, 2026-12-18: the kits are no longer handoffs; 3D action and
3D shooter will most likely leave the repository and the 2D shooter become a game of its own; the handoffs are the core
2D game, `dist/my-3d2dge.js` and `dist/my-3d2dge-3d.js`). Kept passing, not grown: `kits` (1.4 minutes) and `kits-node`
(0.3), whole; in `kit3d` (3.1) each kit on both backends, the package's kit pages and the kits on a phone, about 1.7
(38, 15 and 29 of its 143 seconds alone; the rules, the quick start, shapes, lock-on and first person stay with the 3D
engine); in `phone` (1.7) the shooter's own cases, about 0.5 (its first tap, the thumb drag, the zoom, its arcade frame:
24 of its 91 seconds alone), while pacing, sessions, the menus, the flicks and the Shell's bands (about 1.2) run on its
page and need another when it goes, as the touchless case has its fixture; a case each in `determinism` and `replay`
(the shooter's), the kits' routes in `labs`, the Workshop's anvil and door in `quarter`, the package's kits in
`contract` and their cut sets in `assets`, seconds each. `modules` proves a module's path through a fixture kit, the
runner chooses kits for a module or a set, and `tools/kit-bots.mjs` is the kits' alone. About 4.5 of a full run's 152
minutes of work.

## For the owner

The core's public names that no kept code calls any more (counted at stage 3): Emberdeep, the three kits, the labs, the
handoff templates, the modules and the 3D engine call none of them, and no tool does but a test of that very name. **Answered
(2026-12-18, D277): they go, in stage 5a.** Each is still in the API card and the index, so a builder may use one: the RTS, tactics, fighting and
horror recipes are built on several. Sizes are the readable engine's (`engine/my-3d2dge.js`, 1.33 MB): about 50 KB in
all, some 4% of it. Each removal would be a commit of its own, with its tests and its words.

| Name | Callers left | Size | What removing it takes |
| --- | --- | --- | --- |
| `input.box()`, `input.longPress()`, `input.doubleTap()` (section 5) | contract-test's gestures | 8 lines (0.6 KB), and some 10 lines of the gesture code (1.5 KB) | the box mode, the long-press timer and the double tap in `_gesture` and `tick` (the pan mode stays: a swipe is a quick pan); the card's input line, the RTS row and recipe |
| `input.pan()` | **in use**: E.Menu scrolls a long list under a finger by it, and `cam.free` reads it | 3 lines | stays, unless E.Menu reads the drag itself |
| `input.zones` | contract-test's zones | 7 lines (0.6 KB), and some 10 lines of checks in the pointer's handlers and `feed` (1.5 KB) | those checks; the card's touch line |
| `game.cam.free` (`_freeCam`, `_screenToGround`) | contract-test's free camera (two cases) | 21 lines (2.1 KB), and 6 lines of the camera's doc | the step's call; the card's camera line, the RTS and sim rows and recipes |
| `r.pick` and the `{ pick }` option | contract-test's pick | 4 lines (0.6 KB), and some 6 lines where actors, sprites, props and shapes keep a pick box and the frame gathers them (1.5 KB) | the card's `r.actor` options, the RTS row and recipe |
| `map.pick` | contract-test's map.pick | 33 lines (2.6 KB), and its copy in the agent edition | both editions (the agent edition stays a subset); the Tactics row and recipe (`_walk` stays: ray and sight use it) |
| section 10h, input sequences: `input.sequence()`, `input.motion()`, `input.history` | contract-test's sequences | 50 lines (4.3 KB) | the card's moves line, the fighting recipe |
| `E.SpatialHash` (section 19) | agent-test's coverage scene; api-index's instance name | 28 lines (1.8 KB), and 20 (1.6 KB) in the agent edition | both editions, agent-test, api-index, the card's line |
| section 9b, spans: `r.queueSpan` | contract-test's spans | 16 lines (1.8 KB) | the renderer's note that points to it |
| section 10d, tweens and scripts: `game.tween`, `game.script`, `E.until`, `E.all`, `E.any`, `E.Tween`, `E.Script` | contract-test's tweens and scripts | 103 lines (7.6 KB) | the card's Motion and timing (its full-script example), 16 lines of `AI_GUIDE.md` (cutscenes, waves), 28 of the index |
| section 10f, transitions: `game.go`'s wipe, iris, mosaic, swirl, dissolve | contract-test; the motion suite | 39 lines (3.6 KB); the black and white fades are the core's | the motion suite's transitions, `game.go`'s warning that names them |
| section 10g, weather: `game.weather` | contract-test; the motion suite | 92 lines (7.0 KB) | the motion suite's weather (with 10f, all of that suite but the screen filter) |
| section 10k, save slots: `game.saves`, `menu: { saves }`, the pause menu's Save and Load | standard-test's saves (Emberdeep keeps its own) | 124 lines (11.3 KB), and the engine's 25 `engine.saves.*` lines (1.1 KB), which every page's game-lines block carries | standard-test's saves cases, the Shell's hook, the card (4 lines), `AI_GUIDE.md` (6), the index (24), `docs/STANDARD-FEATURES.md` |
| 3D: `world.reach` | kit3d-test's 3c | 15 lines (1.1 KB) | that check, the 3D manual's line |
| 3D: `world.flashlight` and the world's spot lights (`spots`) | none | some 23 lines (2.5 KB): the method, its lights, their step | the 3D manual's lines, the horror row |
| 3D: the things `door`, `trunk`, `typewriter` | kit3d-test's reach check makes a door (the 3D shooter's doors are its own code) | 31 lines (2.8 KB), their sizes and the door's block | the 3D manual's list of things and its door line, `docs/ENGINE-3D.md`, the horror row and recipe (doors, an item box, saves at a typewriter) |

## The sweep

Must print nothing on main after stage 3 (the history and this plan left out). The first pass searched names and paths
only and missed prose ("the stealth kit", a controls table's rows): read the second search's hits by eye.

```
rg -P -n '(10-adventure|20-platformer|33-pinball|34-artillery|40-rpg|45-roguelike|47-tactics|48-rts|49-sim|50-brawler|55-fighting|60-animlab|64-sky|starter3d/40-horror)\b|my-3d2dge-(adventure|platformer|pinball|artillery|rpg|roguelike|tactics|rts|sim|brawler|fighting|animlab|sky|3d-horror)\b|kits/(adventure|platformer|pinball|artillery|rpg|roguelike|tactics|rts|sim|brawler|fighting|animlab|sky|3d-horror)\.|modules/(fight|gen|grid|mesh|physics|rpg|story|strategy|terrain)\.js|(?<![\w.])E\.(FightStage|Fighter|FightAI|FIGHT_KEYS|Match|FightSelect|tint|Turns|needs|choose|overlay|tooltip|Grid|Fog|GridMover|Mesh|Physics|RPG|Story|Strategy|Clock|Terrain|gen)\b|fight-test|fixtures/army|#at/check/[a-z_]*(adventure|platformer|pinball|artillery|rpg|roguelike|tactics|rts|sim|brawler|fighting|animlab|sky|horror)' src tools docs engine AGENTS.md CLAUDE.md README.md API.md AI_GUIDE.md DOCTRINE.md package.json -g '!docs/DECISIONS.md' -g '!docs/FEEDBACK-LOG.md' -g '!docs/HANDOFF-LEAN2.md'
rg -i -n '\b(adventure|platformer|pinball|artillery|rpg|roguelike|tactics|rts|sim|brawler|fighting|animlab|sky|horror)( kit|''s kit| slice|:)' src tools docs engine AGENTS.md CLAUDE.md README.md API.md AI_GUIDE.md -g '!docs/DECISIONS.md' -g '!docs/FEEDBACK-LOG.md' -g '!docs/HANDOFF-LEAN2.md' -g '!CHANGELOG.md'
```

False friends: Emberdeep's own words (its Gallery's platformer side course, its rpg rules and roguelike floors are its
own code, not the kits'), the genre names a recipe or the controls standard keeps for builders, the Platformer body
(engine section 16: Emberdeep's side course uses it), the asset catalogues' tags.

## Progress

| Stage | What | Version | Commit | Status |
| --- | --- | --- | --- | --- |
| 0 | this plan, D274 | v0.177.1 | `288ef7a` | merged (#352) |
| 1 | the fourteen kits | v0.178.0 | `9b6767c` | merged (#353) |
| 2 | the nine modules | v0.179.0 | `3816fae` | merged (#354) |
| 3 | what is left to slim, the owner's list | v0.180.0 | `eab740a` | merged (#355) |
| 4 | the suites: what runs when, the audit | v0.181.0 | `d7663b5` | merged (#357) |
| 5 | the owner's answer (D277): this plan's stage 5 | v0.181.1 | | in its pull request |
| 5a | the core code nothing calls | | | |
| 5b | the handoff package, the early demos and mode7, the resting language suite; the plan folds | | | |

## Resume

Work on a branch from main, one stage per pull request. Before each stage: `git fetch origin main`, rebase (AGENTS.md,
"When main has moved"), read this plan's Progress, run the sweep to see what is left. Push a stage's work as it goes, so
a session that stops loses little. When a stage merges, fill in its row here in the next stage's first commit.
