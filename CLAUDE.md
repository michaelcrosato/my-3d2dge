# my-3D2dge: the rules and the map

my-3D2dge is a 2D game engine for AI models (`engine/my-3d2dge.js`), its agent edition (`engine/my-3d2dge-agent.js`), the 3D engine that puts a real 3D world under a game (`engine/my-3d2dge-3d.js`, `docs/ENGINE-3D.md`), the starter games (`src/starter/`, `src/starter3d/`), the labs, and Emberdeep, the signature game (`src/emberdeep/`, its contract `src/emberdeep/DESIGN.md`), which is also the play file's home at `index.html`'s root. `README.md` is the tour.

This file is the one set of instructions for every agent: the rules of a change, then the map. `AGENTS.md` is a link to it, so the agents that load `AGENTS.md` read these same words. The rules are for what merges into this repository's `main`. An agent that takes the engine to build a game of its own (the handoff package `dist/handoff/`, whose `README.md` is its map, a kit in `dist/kits/`, or `dist/my-3d2dge-agent.js`) may change its copy in any way it sees fit (the owner's word, D76).

**Setup, once per checkout:** `npm install --no-package-lock` (Playwright, terser, acorn, gpt-tokenizer). Without them the build skips the kits and leaves scripts unminified, saying so only in a warning, and the suites can't open a page.

## The doctrine

`DOCTRINE.md` says what this engine optimizes and why; these rules are how.

- **Two tiers.** Prototypes are the Temporary labs (`src/labs.json`, Temporary: each with its date and the question it answers). Everything else is the engine tier: the engine, the agent edition, the starters and kits, Emberdeep, the kept labs and demos, the mocap store, the tools and the docs.
- **A prototype** carries only what makes it fast to build and easy to judge: a page that plays at a link, and its `labs.json` entry as its pitch. It may reach past the engine's API, and may deviate from any principle except binary assets (say so in one line, `deviates` in its entry). It graduates by leaving Temporary, and is then held to the engine tier.
- **Feedback from a builder** (a model or person who made a game on the engine): check each point against the code, put what you adopt in a plan (`docs/HANDOFF-*.md`), and log every point you don't act on in `docs/FEEDBACK-LOG.md`, counted by theme. That log is never cleaned up.
- **Deviating in the engine tier:** a reversible call (anything a revert undoes: code, design, a dependency, a doc) is made at once, in its own commit, flagged in the pull request and logged; whoever disagrees reverts it. A call that is hard to undo (it reaches outside the repository: deleting what others rely on, publishing, spending, a license) waits for the owner's answer: escalate (which principle, your recommendation, why) and keep working on what doesn't depend on it; if the work ends first, leave that call undone and say so in the pull request (D277). Every call made without the owner's answer, and every exception, goes in `docs/DECISIONS.md`, which is never cleaned up. A deviation with a case is welcome: variation is how discovery works.

## Sources and built files

- Edit the sources: `engine/`, `src/`, `tools/`, the docs. Never edit `examples/`, `dist/`, `index.html` or `API-INDEX.md` by hand (but for `examples/scarfrunner-side.html`): change the source and rebuild (`node tools/build.mjs`), and commit what it writes. Claude Code's settings refuse those edits, and `vendor/`'s (`.claude/settings.json`). Every public name in the engine needs a doc comment (`node tools/api-index.mjs --missing` lists those without), or a `_` to make it private.
- A rebuild of an unchanged tree changes nothing: the build is byte for byte repeatable.
- No dependencies in the engine or the games, no binary files (images, sounds, models; `node tools/doctrine-check.mjs` lists the approved ones), no network. Match the code around you (dense, commented, plain JavaScript).
- Outside `engine/`, use the engine's public API, not its private members (names starting with `_`); a prototype may. Gameplay takes time only from `dt` and the game's clocks, and randomness only from `Math.random` or `E.rng`, so the test harness can replay it exactly.
- `vendor/` holds the 3D engine's two pinned libraries (three.js r182, Rapier 0.19.3; D27), loaded by its pages only, and in `vendor/hub/` 52in1's own files: the session client a page pastes unmodified, the session harness and the catalogue's checker (D147). Never edit them: `node tools/vendor-3d.mjs` and `node tools/vendor-hub.mjs` fetch them, `--check` verifies them. The 3D engine's header is its manual; keep it true when the engine changes.
- A system several genres share, that the core doesn't need, is a module: `engine/modules/<name>.js`, loaded after the core, its header its manual, only the public API (`engine/modules/README.md`). A kit carries the modules its slice names (`@modules` in its header).
- When a file is moved, renamed or deleted, this file and `README.md` stop naming it in the same change: `node tools/map-check.mjs` fails while one names a path or an npm script that is not there, or a doc in `docs/` is missing from the map. `CHANGELOG.md`'s older sections and `docs/DECISIONS.md` keep the old name: they are the history.

## Versioning: every engine-tier change merged to main

A change confined to prototypes (a Temporary lab's own sources and its `labs.json` entry) skips these steps; its commit says which build it is.

1. Bump the version: `node tools/version.mjs X.Y.Z` (minor for features, patch for fixes, while the major number is 0; a change to the docs alone is a patch). It writes the number everywhere it lives and opens a section in `CHANGELOG.md`.
2. Fill in that section: one line for each change, under the parts it touched (**Rendering**, **Animation**, **Art**, **Mocap**, **Engine**, **Emberdeep**, **Characters**, **Tools**, **Docs**). A module and a kit's game go under **Engine**, a kit's line opening with its name (`SHOOTER: ...`).
3. Rebuild: `npm run test:changed` does it first (below). `npm test` fails while any place disagrees with `package.json` or the changelog has no section.
4. When you report work, give the version and the commit (`v0.7.0`, `a1b2c3d`). A built page shows its own (`My3D2dge.versionLabel()`, Emberdeep's title and Settings); `tools/stamp.mjs` fills in the commit in a copy made to share.

**Size is never a limit** (D252, the owner's word): no file, page, manual or kit has a cap or a budget, and nothing is held back, trimmed or put off to fit one. The build and `npm run doctrine:check` say the sizes.

## Checks

- Before pushing: `npm run test:changed`. It rebuilds, then runs the four quick checks (version, syntax, doctrine, map) and every suite that covers a file you changed (read from git against main; a change that only bumps version numbers doesn't count), several at a time where the machine has room (`--jobs N`; D255). What failed beside others runs once more alone before it counts; the results are its last lines. A change to the engine, the build or the dependencies runs every suite. `npm run test:which` shows the choice, and why, without running it.
- Push and merge as soon as it passes (squash merge, titled `vX.Y.Z: what it does` as every commit on main is). GitHub then runs every suite on main: a failure there is fixed forward at once, or the merge reverted (D277). One run of main goes at a time, and of the merges that land meanwhile only the newest is run next, so a run covers every merge before its commit.
- **GitHub's machines** (D264; `.github/workflows/tests.yml`, six side by side, each a share: `tools/test-run.mjs --shard i/6`) run a pull request's suites, read against main as it would merge, and every suite on main; by hand too (Actions, Tests, Run workflow). Its job `tests` is the one answer for a commit. Where your machine has no browser, this is how a change's suites run: push the branch, open the pull request as a draft, and merge when `tests` is green on its last commit (`gh api repos/<owner>/<repo>/commits/<sha>/check-runs`; a failed share's log names the suite: `gh api repos/<owner>/<repo>/actions/jobs/<id>/logs`). A suite that fails only there is the test's to mend.
- **A browser.** The quick checks and the suites marked `no browser` in the `SUITES` table of `tools/test-run.mjs` run in Node alone; the rest open a page in Chromium. In cloud sessions the hook (`.claude/hooks/session-start.sh`) installs the packages and sets `CHROMIUM_PATH` where the image has a Chromium. Where `echo $CHROMIUM_PATH` prints nothing and Playwright has no browser of its own, `npx playwright install chromium` gets one, once.
- **Pictures without a browser** (D266): start the workflow Look (`.github/workflows/look.yml`) on your branch with the commands that take them (`node tools/check.mjs <page>`, `node tools/filmstrip.mjs ... --out check-output/<name>.png`), save its job's log, and `node tools/look.mjs --read <the log>` writes them under `check-output/look/`; its header has the call. A change that draws something is not done until its pictures have been read: the suites say a page works, not that it looks right.
- Quick checks, in seconds, with no browser:

```
npm run version:check                 # one version everywhere, and its section in the changelog
node tools/ed-syntax.mjs --all        # Emberdeep's joined script parses
node tools/ed-words.mjs --total       # Emberdeep's English still in its code (--ids: its lines files and code agree)
npm run doctrine:check                # binaries, the API boundary, the logs; the manuals' and kits' sizes
node tools/map-check.mjs              # this file and README.md name only what exists; every doc is on the map
node dist/handoff/game/test.mjs       # the template game plays headless, as a builder would run it
node dist/handoff/kits/test.mjs       # the 2D kit plays in Node, and its proof gives the same hash twice
node tools/kits-node-test.mjs shooter # the kit's own file in a stand-in page: its title, its proof, its bot to the end
```

  With a browser: `node tools/check.mjs <page>` looks at a page, `npm run test:phone` plays the kits on an emulated phone.
- A bug report with a session file (Settings → Tools → Record a session in Emberdeep; anywhere else `?record=1`, then the pause menu's Save session): `node tools/replay.mjs <file> --shots <frames> --log "<js>"` plays it back exactly, headless (`--pacing` for choppy play); replay it again after the fix.
- Look at what you changed: read the screenshots, record a filmstrip for any animation (`node tools/filmstrip.mjs ... --seed 1`, `--compare <the page before>` to prove a change touches only what it should).

## When main has moved

Other agents merge to main several times a day, and each version rewrites the number wherever it lives, the top of the changelog and most built files, so a branch a few hours old no longer merges. Before you take a version number, bring main in with a merge, not a rebase: the pull request is squash-merged anyway, and a merge needs no amend or forced push, which agents' safety checks stop.

```
git fetch origin main && git merge origin/main
git show HEAD:CHANGELOG.md | head -40          # your changelog lines, for the new section below
git diff --name-only --diff-filter=U           # what conflicts: settle by hand only a file you edited by hand
git checkout --theirs -- <every other path>    # main's side (in a merge --theirs is main; git rm a path main deleted)
git add -A && git commit --no-edit
node tools/version.mjs <the next number>       # then your lines into the section it opened
npm run test:changed                           # it rebuilds the built files from the merged sources
git add -A && git commit -m "vX.Y.Z: what it does" && git push
```

Where you changed a file beyond its version number, keep your change and main's number. Give the pull request the new number in its title (it becomes the squash commit's). The next free decision number (`docs/DECISIONS.md`) is settled then too.

**Which suites run again** (D272). A branch whose suites had passed, and under which main then moved, runs again only what the merges under it could have changed: `node tools/test-run.mjs --list --files <the files those merges changed, comma-separated, those that only carry the version left out>` names their suites, and the ones your own change also calls for must pass again (`--files` without `--list` runs them), with the four quick checks. The rest stand on the run you have, as long as each built page your suites open is the same on both trees byte for byte, its version aside (`git show <commit>:examples/<page>.html | sed 's/<its version>/V/g' | sha256sum`, for both trees). Say in the pull request which run each stands on.

## Emberdeep

- **Balance is the players'** (D254, the owner's word): don't tune the game, measure its fairness or hold a change back for it unless the owner asks; players set it to themselves (Settings: Difficulty, Tuning). A thing that can't do what it was made to do (a blow that never lands) is a bug: mend it, and leave the numbers be.
- **No translation work until the owner starts it** (D261, the owner's word): nothing is translated, and no screen is laid out, checked or mended for another language. The suite `ed-lang` rests (`WAITING` in `tools/test-run.mjs`; `--waiting` runs it), a new screen owes its language lists nothing, and a failure that is only a layout in another language is written down in the pull request, not mended. Keep every word a line all the same (`E.t`): it is what the pass will read. That pass is the owner's own, by hand (D253); 52in1 translates nothing.
- New parts plug into the registries with `def(kind, id, spec)` (`DESIGN.md`); shared files stay as they are wherever a registry or a BUS event will do.
- A new playable character: `docs/CHARACTERS.md`, `npm run new:character -- <id>`, then `npm run character:check -- <id>` after every change.

## The map

| Path | What it holds | Edit it? |
| --- | --- | --- |
| `engine/` | the 2D engine in one file (`my-3d2dge.js`, in numbered sections), the agent edition, the 3D engine and the modules (`modules/`) | yes |
| `src/` | what the build inlines into pages: the kits' games, Emberdeep, the labs, the handoff package's own files, the motion-capture and asset stores | yes |
| `tools/` | the build, the checks, the suites, the importers; each file's header says what it does and how to call it | yes |
| `docs/` and the root's `.md` files | the manuals, the standards, the plans and the logs | yes, but for `API-INDEX.md` |
| `dist/`, `examples/`, `index.html`, `API-INDEX.md` | written by `node tools/build.mjs`, but for `examples/scarfrunner-side.html` (by hand), the CMU library (examples/cmu-lib, `node tools/cmu.mjs library`, kept out of git: D268) and the package for 52in1 (`node tools/package.mjs`, git-ignored) | never by hand |
| `vendor/` | three.js and Rapier for the 3D engine; in `vendor/hub/`, 52in1's client, harness and catalogue checker | never: `node tools/vendor-3d.mjs`, `node tools/vendor-hub.mjs` |

| You want | Open |
| --- | --- |
| why the engine is built this way, and what each check holds | `DOCTRINE.md` |
| an engine name: its signature, units, defaults and what it does | `rg -n "hitFx" API-INDEX.md`: a line a public name. What a line leaves out (an option's defaults) is in the header of its section, or of the name's own |
| the code behind an engine feature | its section of `engine/my-3d2dge.js`: every section and its line, `grep -n -E '^ \* [0-9]+[a-z]?\. [A-Z]' engine/my-3d2dge.js` (the first fifteen are the header's own points); one, `grep -n '^ \* 10j\. ' engine/my-3d2dge.js` |
| a system several genres share (an arcade's frame, Mode 7, a DualSense's extras, 52in1's sessions and a world shared on them) | `engine/modules/<name>.js`, whose header is its manual; how one is written and tested: `engine/modules/README.md`; its own checks in `tools/contract-test.mjs` (search it for the module's name) |
| real 3D (a perspective camera, physics) | `engine/my-3d2dge-3d.js`, whose header is its manual; `docs/ENGINE-3D.md` |
| the agent edition | `engine/my-3d2dge-agent.js` (sections: `grep -n '^// ---- ' engine/my-3d2dge-agent.js`), a curated copy of the engine: a fix to the full engine is ported to it by hand |
| a genre kit's game | `src/starter/<NN>-<genre>.js`, its words in `<NN>-<genre>.lines.json`, between `00-shell.js` and `90-start.js`; the page `src/starter.template.html`; built into `dist/kits/my-3d2dge-<genre>.html` (the play file carries it as `?play=<genre>`). A 3D kit: `src/starter3d/`. A kit describes itself in several places (`docs/KITS.md`, "Registered where kits are") |
| how a genre is added, which system goes where, what a kit is | `docs/KITS.md` |
| Emberdeep | `src/emberdeep/<NN>-<part>.js`, joined in name order into one script that shares one scope; its contract `src/emberdeep/DESIGN.md`, its numbers `src/emberdeep/TUNING.md`. A new playable character: `docs/CHARACTERS.md` (the two made so far: `docs/CODEX.md`, `docs/DAN.md`) |
| Emberdeep's scenes, the attract mode and its moments | `src/emberdeep/91-attract.js`, `src/emberdeep/91-reel.js`; DESIGN.md, "Scenes and the attract mode"; tests `tools/ed-reel-test.mjs` (no browser) and `tools/ed-attract-test.mjs`. A clip: `examples/emberdeep.html?noui=1#scene/<id>`; a moment: `examples/emberdeep.html?moment=<id>` |
| two to four heroes in one world | `src/emberdeep/19-heroes.js`, `src/emberdeep/86-party.js`; joining on one device `src/emberdeep/85-join.js`; versus `src/emberdeep/87-versus.js`; the split screen `src/emberdeep/88-split.js`; DESIGN.md, "Several heroes"; tests `tools/ed-party-sim.mjs` (no browser) and `tools/ed-party-test.mjs` |
| the play file | `index.html`: `tools/play.mjs` packs every page into it |
| the list of every page (the Labs page) | `src/labs.json`, drawn by `src/labs.template.html` into `examples/labs.html` |
| a lab or a demo | `src/<name>.game.js` and `src/<name>.template.html` (its scripts come in by `<!-- @inline path -->` lines); `tools/build.mjs` (its `builds` list) says which page of `examples/` each makes; the section of `src/labs.json` its entry sits in says its tier |
| what a builder agent is handed | `src/handoff/` and the manuals it carries: `API.md` (the card, read whole), `AI_GUIDE.md` (the guide, searched), `API-INDEX.md` |
| the controls every game plays to | `docs/CONTROLS.md`, and what was learned: `docs/CONTROLS-PAD.md`, `docs/CONTROLS-TOUCH.md`, `docs/CONTROLS-TV.md`, `docs/CONTROLS-PLAYBOOK.md` |
| what every game gets with no code; a game in the player's language | `docs/STANDARD-FEATURES.md`; `docs/LANGUAGES.md` |
| 52in1: a page's catalogue tags, the hub's rules, sessions and shared worlds | `src/emberdeep/DESIGN.md`, "Sessions (52in1)", which names where each standard lives; `vendor/hub/`; the modules `engine/modules/hub.js` (`E.Hub`) and `engine/modules/hub-world.js` (`E.HubWorld`); Emberdeep's round `src/emberdeep/98-hub.js`, its shared world `src/emberdeep/98-net.js`; tests `tools/catalogue-test.mjs`, `tools/hub-sim.mjs` (no browser), `tools/hub-test.mjs`, `tools/ed-hub-test.mjs`, `tools/ed-net-test.mjs` |
| the package for 52in1 (the play file and its three covers) | `node tools/package.mjs` after a build (`--test` a trial under `check-output/`, `--check` every check before the hand-in; its header says the rest). Handing it in is the owner's: `docs/HANDOFF-OWNER.md` |
| Mode 7 (a camera over a flat floor) | `engine/modules/mode7.js`, and the stress test's depth view (`src/stress.game.js`, `?view=side&depth=1`) |
| objects and materials as data; the asset store | `docs/ASSETS.md`, `docs/ASSET-IMPORT.md`, `src/assets/` |
| what a body can do: every move and captured clip, seen and tried before you write a line | Emberdeep's playground: `examples/emberdeep.html#playground` (the yard: every hero, N the next, G as the game plays him or with the new moves), `#playground/side` (the side course), `#gallery/clips`; a station by its address (`.../yard/wanderer/new/cliff`, `#playground/side/wanderer/hill`) for a check or a filmstrip. Source and manual `src/emberdeep/93-playground.js`, test `npm run test:playground`, contract DESIGN.md ("The playground"), the moves to come `docs/HANDOFF-MOVES.md`; every clip: the Mocap Lab (`examples/mocap-lab.html`) and `docs/CLIPS.md` |
| a captured move played on a rig by name (`rig.clips.play`) | `docs/CLIPS.md`, `src/mocap/mocap.js`, `tools/anim-find.mjs`, `tools/anim-strip.mjs`, `tools/anim-set.mjs`, `src/handoff/clips/`, `npm run test:clips` |
| motion capture as readable key poses: importing a library, the format, retargeting | `docs/MOCAP.md`, `src/mocap/` |
| which suites cover the files you changed, and about how long they take, or for files you haven't changed yet | `npm run test:which` (the `SUITES` table of `tools/test-run.mjs`: each suite's paths, minutes and quick form); `node tools/test-run.mjs --list --files engine/modules/arcade.js,src/starter/30-shooter.js` (commas, no spaces) |
| the work in flight, and what waits on the owner | `docs/HANDOFF-*.md`: each is a plan that opens with its status |
| why a thing is the way it is | `docs/DECISIONS.md` |
| what builders asked for that was not done | `docs/FEEDBACK-LOG.md` |
| what a version changed | `rg -n "E.Arcade" CHANGELOG.md` (search it: it is long). A hit's version is the nearest `## X.Y.Z` above it: `awk '/^## [0-9]/{v=$2} /E\.Arcade/{print v": line "NR}' CHANGELOG.md` |

### The shorthand

| You read | It is | Find it |
| --- | --- | --- |
| D76 | a decision: a deviation, an exception, or a call made without the owner's answer | `grep -n '^## D76 ' docs/DECISIONS.md` |
| F7, F7.1 | a round of feedback from a builder, and one point of it | `grep -n '^### F7 ' docs/FEEDBACK-LOG.md` |
| A8, B1, Part C | a part of a plan | `rg -n "B1" docs/HANDOFF-*.md` |
| section 10j, or a bare (16c) | a numbered section of `engine/my-3d2dge.js` | `grep -n '^ \* 10j\. ' engine/my-3d2dge.js` |
| `git show 24aee29:docs/HANDOFF-GENRES.md` | a plan or a doc folded away: its text at that commit | a shallow clone lacks the commit: get its full hash (`gh api repos/michaelcrosato/my-3d2dge/commits/24aee29 --jq .sha`), then `git fetch --depth 1 origin <the full hash>` |
| principle 5 | one of the doctrine's ten | `DOCTRINE.md` |
| the owner | the person who owns this repository, briefs the work and reviews it on a phone | |
| the card, the index, the guide | the manuals a builder reads | `API.md`, `API-INDEX.md`, `AI_GUIDE.md` |
| a slice, a kit | one genre's small game; the single file that carries the engine and one slice (the editions that carried every slice retired with D274) | `src/starter/`, `dist/kits/` |

### Searching, reading and diffs

- **Search with `rg`.** `.ignore` keeps what the build writes out of a search, so `rg rotateView` reads the sources; name a built folder to search it (`rg rotateView dist/`), or `rg -uu` for everything. A plain `grep -r` reads every minified copy: give it the folders (`grep -rn rotateView engine src tools docs`).
- **A diff reads the sources.** `.gitattributes` makes `git diff`, `git show` and `git grep` say a built file differs without printing it; `git diff --text dist/my-3d2dge.js` prints it all the same.
- **Search these, never read them whole:** `engine/my-3d2dge.js` (over a megabyte), the agent edition and the 3D engine below their headers, `CHANGELOG.md`, `API-INDEX.md`, `AI_GUIDE.md`, `docs/DECISIONS.md` and the longer plans. A minified file is megabytes on one line: never print one. A source line can be long too (a paragraph of `README.md`): `rg -o '.{0,60}rotateView.{0,60}'` prints a match with what is around it.
- **The stores' bulk imports are out of a search too** (`src/assets/sets/kenney-*.js` and the like, `src/mocap/sets/cmu.js`, the ledgers `src/*/catalogs/*.tsv`): search their JSON catalogues, or `node tools/asset-find.mjs "barrel"`, `node tools/anim-find.mjs "sit down"`; name an import to search it.
- **A cloud session's clone is shallow** (`git rev-parse --is-shallow-repository`): when a thing was added is in `CHANGELOG.md`, not in what `git log` says.
