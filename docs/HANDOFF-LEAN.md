# Handoff: the lean repo (sixteen kits out, two handoffs, less to carry)

> **Status (2026-12-18, at v0.176.0): done.** The four stages are merged, one pull request each: the sixteen kits
> (v0.172.0, #345, `df0390a`), the orphaned engine code (v0.174.0, #346), the handoffs (v0.175.0, #349) and the CMU
> library with the finished plans (v0.176.0, this one); [Progress](#progress) has each. [The sweep](#the-sweep) prints
> nothing; the tracked files went from 171,192,867 bytes (v0.171.7) to about 80.4 MB. What waits on the owner is in
> `docs/HANDOFF-OWNER.md`; what this plan left for the owner, in [For the owner](#for-the-owner). It is temporary: it
> folds away (`git show <its last commit>:docs/HANDOFF-LEAN.md`) when the owner has read For the owner.

## The owner's word (2026-12-18, D268)

The kits are low quality and costly to keep updated; frontier models build better from the core and Emberdeep (the
games that turned out well used Emberdeep's code, 3D Action or 3D Shooter). So:

1. **Sixteen kits go**, with everything registered for them (`docs/KITS.md`, "Registered where kits are"):
   `src/starter/` 15-pointclick, 25-metroidvania (`MVANIA`), 31-blaster, 32-arcade, 35-puzzle, 37-rhythm, 65-kart,
   66-road, 67-zero, 68-special, 68-sports, 70-stealth; `src/starter3d/` 20-platformer (`PLAT`), 50-racing, 60-flight,
   70-crawler. Their rows in README, API.md and AI_GUIDE.md go (a recipe stays only if it stands without its kit), with
   the asset sets `stealth.js` and `platformer3d.js`; `docs/MODE7.md` shrinks to Sky or folds into `docs/KITS.md`.
2. **Orphaned engine code goes:** the modules click, rooms, drive, road, rewind, songs, rhythm and mga (mga has no user
   today); the 3D engine's vehicles, tracks and flight (section 8b and its manual section, then `DIET3D` and the 3D diet
   if nothing is left for it to leave out). Then whatever only served what went, each proven with `rg`. A general core
   feature that nothing uses today stays, listed under [For the owner](#for-the-owner).
3. **Two engine files are the handoffs:** the bare-bones `dist/my-3d2dge-agent.js` and the all-encompassing
   `dist/my-3d2dge.js` (with `dist/my-3d2dge-3d.js` beside it), both in `dist/handoff/` with the kept kits.
   `dist/my-3d2dge-compact.html` and `dist/my-3d2dge.min.js` retire; the every-kit pages (`dist/my-3d2dge.html`,
   `dist/my-3d2dge-3d.html`) stop being offered as handoffs, kept only while the play file needs them.
4. **`examples/cmu-lib` (68 MB, 40% of the tracked bytes) leaves git** and goes in `.gitignore`; the Mocap Lab and every
   recipe that names it say how to make it (`node tools/cmu.mjs all`, then `node tools/cmu.mjs library`).
5. **Finished plans fold away** (cited as `git show <sha>:docs/X.md`): HANDOFF-52IN1, -MUSEUM, -FRONT, -REVIEW,
   -CONTROLS, -FINISH and `docs/LAB-3D.md`. What still lasts moves first into the living doc that owns it, and every
   open owner item into a new short `docs/HANDOFF-OWNER.md`. HANDOFF-MOVES stays.
6. Each stage merges as soon as `npm run test:changed` and GitHub's `tests` job pass (CLAUDE.md).

**Stays:** the 2D kits adventure, platformer, shooter, brawler, fighting, pinball, artillery, sky, rpg, roguelike,
tactics, rts, sim and animlab; the 3D kits action, shooter and horror; Emberdeep and its Playground; the modules the kept
kits use (arcade, mode7 and mesh for Sky, grid, gen, physics, terrain, story, rpg, strategy, fight, dualsense, hub,
hub-world). "The road to Emberdeep" (the Hall of the Road, `src/labs.json` section `line`) is Emberdeep's history, not
the Road kit. The history keeps the old names: CHANGELOG's old sections, `docs/DECISIONS.md`, `docs/FEEDBACK-LOG.md`.

## Stages

Each is one pull request: open it as a draft before the first line (D267's claim), then CLAUDE.md's steps (version,
changelog, rebuild, `npm run test:changed`, GitHub's `tests` green on its last commit, squash-merge `vX.Y.Z: ...`).
A change to the build or the engine runs every suite (an hour or more here: start it in the background).

### Stage 1: the sixteen kits (a minor version)

**Where it stands (PR #345, v0.172.0):** done, all of the above but `kit3d-test.mjs`'s vehicles (stage 2) and
`docs/ENGINE-3D.md` (stage 2). False friends the sweep allows: Sky's `FLIGHT` family and its tagline (FLIGHT SCHOOL),
Emberdeep's `CRAWLER` rig (`src/emberdeep/33-beasts.js`), the Hall of the Road's `road` in `tools/quarter-test.mjs`.

- Delete each slice and its `.lines.json`; `src/assets/sets/stealth.js`, `platformer3d.js` and their `@inline-with`
  lines in `src/starter.template.html` and `src/starter3d.template.html`.
- Registries: `SLICES` in `src/starter/00-shell.js` (and `starter.slice.<id>.about` in `00-shell.lines.json`),
  `05-families.js`; `src/starter3d/00-shell.js`, its lines, `05-families.js`; `SLICES` and `SLICES3D` in
  `tools/build.mjs`; the kit routes in `tools/routes.json`; `src/labs.json` (section `kits` and the To check cards in
  `check`); `BOTS` and `BOTS3D` in `tools/kit-bots.mjs`.
- Tests that name them: `tools/phone-test.mjs` (the most), `kit3d-test.mjs`, `kits-test.mjs`, `test-run.mjs`,
  `catalogue-test.mjs`, `assets-test.mjs`, `agent-bench.mjs`, `determinism-test.mjs`, `quarter-test.mjs`, and every
  count of kits or stations a suite holds.
- Words: README (the files table, the starter's list of slices, Genre coverage), API.md's playbook, AI_GUIDE.md's genre
  recipes, `docs/KITS.md`, `docs/MODE7.md`, `docs/CONTROLS-PAD.md`, `docs/CONTROLS-PLAYBOOK.md`, `docs/CHARACTERS.md`,
  `src/handoff/README.md`, `src/emberdeep/DESIGN.md` and `57-quarter.js` (the Workshop: look at it after), CLAUDE.md,
  AGENTS.md. Sky's own words name its siblings (`64-sky.lines.json`).
- Watch for false friends: the arcade *module* stays; `#road`-like anchors of the Hall of the Road; `CRAWLER` and the
  like as Emberdeep's own words (`src/emberdeep/33-beasts.js`); the CMU ledger's categories
  (`src/mocap/catalogs/cmu-takes.tsv`, data: excluded from the sweep).

### Stage 2: the orphaned engine code (a minor version)

**Where it stands (v0.174.0, PR #346):** the eight
modules and `tools/mga-test.mjs` gone; the audio suite plays five songs kept in its fixture (`tools/fixtures/audio.html`);
the views suite without the road's view; `contract-test.mjs` without the rooms, drive, click, road and rewind checks (the
story's log, auto and skip and a dialog's tap kept in `storyLog`); the 3D engine without section 8b (its manual's section
now "The behind camera, a tipped pen, split screen"); the build without the 3D diet; `kit3d-test.mjs` without its
vehicles page; the words (API.md, AI_GUIDE.md, README, KITS.md, ENGINE-3D.md with the four removed 3D kits' entries,
CONTROLS.md, the package's README, the index's note, the mesh module's header). Coverage that went with it: the 3D split
screen's check stood on the vehicles page (the split screen itself stays, and Emberdeep's split screen has its own suite).

- `engine/modules/` click, rooms, drive, road, rewind, songs, rhythm, mga (`tools/engine-lib.mjs` finds modules by
  file, so deleting one removes it from every build); their tests: `tools/mga-test.mjs`, their cases in
  `contract-test.mjs` (both editions) and `modules-test.mjs`, `audio-test.mjs` (songs, rhythm) with
  `tools/fixtures/audio.html`, `views-test.mjs` with `tools/fixtures/views.html` (E.Road; mode7 stays), their rows in
  `test-run.mjs`, their lines in `api-index.mjs`, `doctrine-check.mjs`, the card's module list and the index.
- The 3D engine: section 8b (`world.vehicle`, `world.track`, `world.flyer`) and the manual's "## Vehicles, tracks,
  flight"; `docs/ENGINE-3D.md`; in `tools/build.mjs` `DIET3D`, `kitEngine3d` and `dietLine3d` once nothing is left to
  diet; `kit3d-test.mjs`'s vehicle cases. The 3D manual's size is said, never a limit (D252).
- Then the dead code those leave: `rg` each name the removed code exported or called; what only served it goes. The
  agent edition is a curated copy: port the removals to it by hand where it has them.

### Stage 3: the handoffs (a minor version)

- `tools/build.mjs`: drop the compact edition and `dist/my-3d2dge.min.js`; the every-kit pages stay only as the play
  file's pages (`LABS_PID`, `tools/play.mjs`) if it still needs them, and stop being offered as handoffs.
- The words that offer handoffs: README's "Share it with an AI model", `src/handoff/README.md` and the package's index
  (`SAY`, `GROUPS` in the build), API.md, AI_GUIDE.md, the engines' headers, a kit's header (`dietLine`), CLAUDE.md and
  AGENTS.md.

### Stage 4: the CMU library and the finished plans (a minor version)

- `git rm -r --cached examples/cmu-lib`, a line in `.gitignore`; `src/mocap.game.js` (its `?set=library` says how to
  make the folder when it is missing), `tools/mocap-test.mjs` (its library check only where the folder is),
  the recipes in `engine/my-3d2dge-agent.js` (lines 375 and 376: `npm run test:agent` checks their paths),
  AI_GUIDE.md, `docs/MOCAP.md`, AGENTS.md's table; `tools/routes.json` keeps serving the folder where it is.
- Fold the six plans and LAB-3D.md: move what lasts (the 52in1 standards and sessions into `src/emberdeep/DESIGN.md`
  and the docs it names; LAB-3D's record into `docs/ENGINE-3D.md` as a pointer), the open owner items into
  `docs/HANDOFF-OWNER.md` (REVIEW parts 1 and 6; CONTROLS' play test; FINISH Part B and the Part C that waits on it;
  FRONT's section 8 questions 2, 3, 5, 6 and 10; 52IN1's Part M, the hand-in), then cite each by its last commit
  everywhere it is named (code comments included), and `git rm` it. `node tools/map-check.mjs` keeps the map true.
- Last: set this plan's status to done, with each stage's version and commit.

## The sweep

Must print nothing on main after stage 4 (the history, this plan and the CMU ledger's data are left out; `FLIGHT` and
`CRAWLER` are not searched bare: Sky's family and its FLIGHT SCHOOL, and Emberdeep's CRAWLER rig, are false friends;
the Hall of the Road's `road` is not searched either):

```
rg -P -n '(15-pointclick|25-metroidvania|31-blaster|32-arcade|35-puzzle|37-rhythm|65-kart|66-road|67-zero|68-special|68-sports|70-stealth|starter3d/(20-platformer|50-racing|60-flight|70-crawler))|my-3d2dge-(pointclick|metroidvania|blaster|arcade|puzzle|rhythm|kart|road|zero|special|sports|stealth|3d-platformer|3d-racing|3d-flight|3d-crawler)\b|kits/(pointclick|metroidvania|blaster|arcade|puzzle|rhythm|kart|road|zero|special|sports|stealth|3d-(platformer|racing|flight|crawler))\.|\b(POINTCLICK|MVANIA|BLASTER|PUZZLE|RHYTHM|KART|ZERO|SPECIAL|SPORTS|STEALTH|RACING)\b|modules/(click|rooms|drive|road|rewind|songs|rhythm|mga)\.js|E\.(Click|Walkbox|World|Car|Race|Road|Rewind|Songbook|Rhythm|MGA)\b|\bworld\.(vehicle|track|flyer)\b|DIET3D|my-3d2dge-compact\.html|my-3d2dge\.min\.js|(?<![:\w/])docs/(HANDOFF-(52IN1|MUSEUM|FRONT|REVIEW|CONTROLS|FINISH)|LAB-3D|MODE7)\.md' src tools docs engine AGENTS.md CLAUDE.md README.md API.md AI_GUIDE.md DOCTRINE.md package.json .gitignore -g '!docs/DECISIONS.md' -g '!docs/FEEDBACK-LOG.md' -g '!docs/HANDOFF-LEAN.md' -g '!src/mocap/catalogs/cmu-takes.tsv'
git ls-files examples/cmu-lib | wc -l   # 0
```

At v0.171.7 the first version of it hit 96 files; on the stage 4 branch it prints nothing.

## For the owner

General core features that nothing in the repository names once the kits are gone (they stay; say if one should go).
Of the core's 122 names on `My3D2dge`, 14 appear nowhere in the kept code (the kits, Emberdeep, the labs, the handoff
package, the modules, the mocap and asset stores, the 3D engine): `wrapDiff`, `smoothDamp`, `toHex`, `sameLevel`,
`rotSprite`, `parseLevel`, `shapeInfo`; and seven that back what the games do call (`Tween` and `Script` behind
`game.tween` and `game.script`, `WEATHER` behind `game.weather`, `Saves` behind `game.saves`, `PATTERNS` behind
`E.pattern`, `showError`, `bootSplash`). The first seven are a builder's helpers; none was a removed kit's alone.

Coverage that went with a kit (stage 1): the phone test's bands cases on the Stealth kit (the Shell's toast beside its
minimap, a toast taller than a line on its side, all of the HUD at once, its fight's parry toast, a laptop's touch
screen) and the tall toasts on Metroidvania and Stealth. The Shell itself is unchanged; a fixture page with a minimap
and an objective could carry those cases again (`tools/fixtures/`), if the owner wants them back.

## Progress

| Stage | What | Version | Commit | Status |
| --- | --- | --- | --- | --- |
| 0 | this plan, D268 | v0.171.8 | `c90d6af` | merged |
| 1 | the sixteen kits | v0.172.0 | (this merge) | merged (PR #345) |
| 2 | the orphaned engine code | v0.174.0 | | merged (PR #346) |
| 3 | the handoffs | v0.175.0 | | merged (PR #349) |
| 4 | the CMU library, the finished plans | v0.176.0 | | merged (its PR) |

## Resume

Work on a branch from main (a cloud session: its own branch name), one stage per pull request. Before each stage:
`git fetch origin main`, rebase (AGENTS.md, "When main has moved"), read this plan's Progress, run the sweep to see
what is left. Push a stage's work as it goes (small commits), so a session that stops loses little. When a stage
merges, fill in its row here in the next stage's first commit.
