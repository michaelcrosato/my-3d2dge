# Handoff: the lean repo, second pass (fourteen kits out, nine modules with them)

> **Status (2026-12-18, at v0.179.0): stages 0 to 2 merged (this plan, D274; the fourteen kits; the nine modules);
> stage 3, the kit frame and the owner's list, next.** Stages 1 to 4
> follow, one pull request each, in order. Two outside reviews checked it before it landed ([What the reviews
> found](#what-the-reviews-found)): what held up in the code is in the stages; four calls wait on the owner. [Progress](#progress) says what has landed; [Resume](#resume) says how to
> pick it up. The owner's word is D274. Baseline: v0.177.0, tracked files about 80.6 MB (58.2 of it built), 17 kits,
> 14 modules. The first pass is D268 (`git show 13cf4f0:docs/HANDOFF-LEAN.md`): it took 16 kits, 8 modules, the CMU
> library and the finished plans, and its lesson is in [The sweep](#the-sweep): search the prose too.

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
| 2 | the nine modules | v0.179.0 | | in its pull request |
| 3 | what is left to slim, the owner's list | | | |
| 4 | the suites: what runs when, the audit, done | | | |

## Resume

Work on a branch from main, one stage per pull request. Before each stage: `git fetch origin main`, rebase (AGENTS.md,
"When main has moved"), read this plan's Progress, run the sweep to see what is left. Push a stage's work as it goes, so
a session that stops loses little. When a stage merges, fill in its row here in the next stage's first commit.
