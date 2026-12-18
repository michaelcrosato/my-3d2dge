# my-3D2dge: rules for every change

my-3D2dge is a 2D game engine for AI models (`engine/my-3d2dge.js`), its agent edition (`engine/my-3d2dge-agent.js`), the 3D engine that puts a real 3D world under a game (`engine/my-3d2dge-3d.js`, `docs/ENGINE-3D.md`), the starter games (`src/starter/`, `src/starter3d/`), the labs, and Emberdeep, the signature game (`src/emberdeep/`), which is also the play file's home at `index.html`'s root: its Lantern Quarter holds the road (the Hall of the Road) and the labs (the Workshop). Start with `README.md`; Emberdeep's contract is `src/emberdeep/DESIGN.md`.

These rules are for changes to this repository: what merges into its `main`. An agent that clones it to build a game of its own may change the engine in any way it sees fit, and needn't follow them (the owner's word, D76).

**The map is `AGENTS.md`**: what is where, what to open for a task, how to search, and what D76 or section 10j means. Claude Code loads it with this file (the import on the last line); any other agent reads it first. Go where it points before you read the whole of `README.md`, the tour.

## The doctrine

`DOCTRINE.md` says what this engine optimizes and why; these rules are how. Its last section says how each principle applies here and what was grandfathered when it was adopted.

- **Two tiers.** Prototypes are the Temporary labs (`src/labs.json`, Temporary: each with its date and the question it answers). Everything else is the engine tier: the engine, the agent edition, the starters and kits, Emberdeep, the kept labs and demos, the mocap store, the tools and the docs.
- **A prototype** carries only what makes it fast to build and easy to judge: a page that plays at a link, and its `labs.json` entry as its pitch. It may reach past the engine's API, and may deviate from any principle except binary assets (say so in one line, `deviates` in its entry). It graduates by leaving Temporary, and is then held to the engine tier.
- **Feedback from a builder** (a model or person who made a game on the engine): check each point against the code, put what you adopt in a plan (`docs/HANDOFF-*.md`), and log every point you don't act on in `docs/FEEDBACK-LOG.md`, counted by theme so patterns show. That log is never cleaned up.
- **Deviating in the engine tier:** a reversible call (anything a revert undoes: code, design, a dependency, a doc) is made at once, in its own commit, flagged in the pull request and logged; whoever disagrees reverts it. A call that is hard to undo (it reaches outside the repository: deleting what others rely on, publishing, spending, a license) waits: escalate (which principle, your recommendation, why), arm a 15-minute wake-up (in cloud sessions `send_later` with `delay_minutes: 15`; `delete_trigger` cancels it if a human answers first) and keep working on what doesn't depend on the answer, ending your turn when nothing is left; when the wake-up arrives with no answer, make the call in its own commit and say so in the pull request. Every such call, and every exception, goes in `docs/DECISIONS.md`, which is never cleaned up. A deviation with a case is welcome: variation is how discovery works.

## Sources and built files

- Edit the sources: `engine/`, `src/`, `tools/`, the docs. Never edit `examples/`, `dist/`, `index.html` or `API-INDEX.md` by hand: run `node tools/build.mjs` and commit what it writes (`index.html`, the play file, carries those pages inside it: `tools/play.mjs`). Every public name in the engine needs a doc comment (`node tools/api-index.mjs --missing` lists those without), or a `_` to make it private.
- A rebuild of an unchanged tree changes nothing: the build is byte for byte repeatable.
- No dependencies in the engine or the games, no binary files (images, sounds, models; `node tools/doctrine-check.mjs` lists the approved ones), no network. Match the code around you (dense, commented, plain JavaScript).
- Outside `engine/`, use the engine's public API, not its private members (names starting with `_`); a prototype may. Gameplay takes time only from `dt` and the game's clocks, and randomness only from `Math.random` or `E.rng`, so the test harness can replay it exactly.
- `vendor/` holds the two pinned libraries of the 3D engine (three.js r182, Rapier 0.19.3; `docs/ENGINE-3D.md`, D27), loaded by its pages only (the 3D starter and kits, which are served for it), and in `vendor/hub/` 52in1's own files: the session client a page pastes unmodified, the session harness and the catalogue's checker (D147). Never edit them: `node tools/vendor-3d.mjs` and `node tools/vendor-hub.mjs` fetch them, `--check` verifies them. The 3D engine's header is its manual (about 7,200 tokens); keep it true when the engine changes.
- A system several genres share, that the core doesn't need, is a module: `engine/modules/<name>.js`, loaded after the core, its header its manual (about 1,500 tokens), only the public API (`engine/modules/README.md`). A kit carries the modules its slice names (`@modules` in its header).
- When a file is moved, renamed or deleted, the files an agent opens first stop naming it in the same change: `AGENTS.md`, this file and `README.md`. `node tools/map-check.mjs` fails while one of them names a path or an npm script that is not there, or a doc in `docs/` is missing from the map. The older sections of `CHANGELOG.md` and the entries of `docs/DECISIONS.md` keep the old name: they are the history. `.ignore` keeps what the build writes out of a search and `.gitattributes` out of a diff (`AGENTS.md`, Searching, reading and diffs).

## Versioning: every engine-tier change merged to main

A change confined to prototypes (a Temporary lab's own sources and its `labs.json` entry) skips these steps; its commit says which build it is.

1. Bump the version: `node tools/version.mjs X.Y.Z` (minor for features, patch for fixes, while the major number is 0; a change to the docs alone has always been a patch). It writes the number everywhere it lives and opens a section in `CHANGELOG.md`.
2. Fill in that section: one line for each change, under the parts it touched (**Rendering**, **Animation**, **Art**, **Mocap**, **Engine**, **Emberdeep**, **Characters**, **Tools**, **Docs**). A module and a kit's game go under **Engine**, a kit's line opening with its name (`KART: ...`).
3. Rebuild (`node tools/build.mjs`). `npm test` fails while any place disagrees with `package.json` or the changelog has no section.
4. When you report work, give the version and the commit (`v0.7.0`, `a1b2c3d`). A built page shows its own: `My3D2dge.versionLabel()`, the Emberdeep title, its Settings (Keys & help), the Labs page (`dev-build` in the repository; `tools/stamp.mjs` fills in the commit in a copy made to share).

**Size is never a limit** (D252, the owner's word): no file, page, manual or kit has a cap or a budget. The build and `npm run doctrine:check` say the sizes, so they are known; nothing is held back, trimmed or put off to fit one.

## Checks

- Before pushing: `npm run test:changed`. It runs the version, syntax, doctrine and map checks and every suite that covers a file you changed (read from git against main; a change that only bumps version numbers doesn't count), says why it chose each and how long each took. It rebuilds first (so the build need not be run by hand just before it), runs several suites at a time where the machine has room (`--jobs N`; D255), runs what failed beside others once more alone before it counts, and the results are its last lines. A change to the engine, the build or the dependencies runs them all (the 3D engine alone runs the 3D kits' suite: only its pages load it; a module runs contract, agent, modules, and the kits and phone tests of the kits that carry it, kit3d for a 3D kit). `npm run test:which` shows the choice without running it.
- Push and merge as soon as it passes (squash merge, titled `vX.Y.Z: what it does` as every commit on main is). Then run the full `npm test` in the background: every suite that has not passed on that very tree yet (all of them once `main` has moved, none when the change ran every suite; `--again` runs them all). A failure there is fixed forward at once, or the merge reverted. In cloud sessions the hook (`.claude/hooks/session-start.sh`) sets `CHROMIUM_PATH` where the image has a Chromium, and says so where it has none: `npx playwright install chromium`, once.
- Fast ones while working: `node tools/ed-syntax.mjs --all`, `npm run version:check`, `npm run doctrine:check` (binaries, the API boundary, the decisions log; it says the manuals' and the kits' sizes), `node tools/check.mjs <page>`, `npm run test:phone` (the kits on an emulated phone, about seven minutes: what a player finds in ten).
- A bug report with a session file (Settings → Tools → Record a session in Emberdeep; anywhere else `?record=1`, then the pause menu's Save session): `node tools/replay.mjs <file> --shots <frames> --log "<js>"` plays it back exactly, headless (`--pacing`: the device's refreshes, missed ones second by second, for choppy play); replay it again after the fix.
- Look at what you changed: read the screenshots, record a filmstrip for any animation (`node tools/filmstrip.mjs ... --seed 1`, `--compare <the page before>` to prove a change touches only what it should).

## Emberdeep

- **Balance is the players'** (D254, the owner's word): don't tune the game, measure its fairness or hold a change back for it unless the owner asks. There are too many variables to balance it from here; players set it to themselves (Settings: Difficulty, Tuning), and a number changes when people who played ask. A thing that can't do what it was made to do (a blow that never lands) is a bug: mend it, and leave the numbers be.
- **No translation work until the owner starts it** (D261, the owner's word, 2026-12-18): nothing is translated, and no screen is laid out, checked or mended for another language, until he says so himself. "I don't want us wasting time working on translations and fixing translation stuff until we have something that I'm like, okay, this kind of good, let's go for it." So the suite that lays every screen out in the three test languages (`ed-lang`) rests: `npm test` and `npm run test:changed` leave it out and say so (`WAITING` in `tools/test-run.mjs`; `--waiting` runs it), a new screen owes its list nothing for now, and a failure that is only a screen's layout in another language is written down in the pull request, not mended. Keep every word a line all the same: that is how the code holds its words, it costs nothing, and it is what a pass will read. When he starts it, the pass over the lines is his own, by hand (D253): 52in1 translates nothing, so nothing here waits for it or is shaped for it.
- New parts plug into the registries with `def(kind, id, spec)` (`DESIGN.md`); shared files stay as they are wherever a registry or a BUS event will do.
- A new playable character: `docs/CHARACTERS.md`, `npm run new:character -- <id>`, then `npm run character:check -- <id>` after every change.

## The map

@AGENTS.md
