# my-3D2dge: the map

For an agent (or a person) about to change this repository: what is where, what to open for a task, how to search, and
what the shorthand means. It says where things are; **`CLAUDE.md` says how a change is made, and you read it before you
change anything.** Its rules hold for every agent, whatever its name: which files the build writes and nobody edits, the
version every change takes, the checks before a push.

Building a game on the engine instead? Then this file is not for you: take the handoff package (`dist/handoff/`, whose
`README.md` is your map), a genre kit (`dist/kits/`) or the agent edition (`dist/my-3d2dge-agent.js`). That copy of the
engine is yours to change in any way you see fit (D76).

## What is what

Most of the repository is what the build writes: about 39 of its 59 MB. The sources are about 16 MB, and `vendor/` the
other 4.

| Path | What it holds | Edit it? |
| --- | --- | --- |
| `engine/` | the 2D engine in one file (`my-3d2dge.js`, in numbered sections), the agent edition (`my-3d2dge-agent.js`), the 3D engine (`my-3d2dge-3d.js`) and the modules (`modules/`) | yes |
| `src/` | what the build inlines into pages: the kits' games, Emberdeep, the labs, the handoff package's own files, the motion-capture and asset stores | yes |
| `tools/` | the build, the checks, the test suites, the importers. Each file's header says what it does and how to call it | yes |
| `docs/` and the root's `.md` files | the manuals, the standards, the plans and the logs | yes, but for `API-INDEX.md` |
| `dist/`, `examples/`, `index.html`, `API-INDEX.md` | written by `node tools/build.mjs` (but for `examples/scarfrunner-side.html`, written by hand, the CMU library (examples/cmu-lib, written by `node tools/cmu.mjs library` and kept out of git: D268), and the package for 52in1, which `node tools/package.mjs` writes into `examples/` after a build: git-ignored, since its covers are pictures, and never cleaned by the build) | never by hand: change the source and rebuild |
| `vendor/` | three.js and Rapier, pinned for the 3D engine; in `vendor/hub/`, 52in1's session client, session harness and catalogue checker | never: `node tools/vendor-3d.mjs`, `node tools/vendor-hub.mjs` |

## Find it fast

| You want | Open |
| --- | --- |
| the rules of a change (versions, the build, the checks, deviations) | `CLAUDE.md` |
| why the engine is built this way, and what each check holds | `DOCTRINE.md` |
| the tour: what the engine does and every page to try | `README.md` (70 KB: read the part you need) |
| an engine name: its signature, units, defaults and what it does | `rg -n "hitFx" API-INDEX.md`: one line a public name, written from the engine's doc comments. What a line leaves out (an option's defaults) is in the header of the section it names, or of the name's own |
| the code behind an engine feature | its section of `engine/my-3d2dge.js`. Every section and its line: `grep -n -E '^ \* [0-9]+[a-z]?\. [A-Z]' engine/my-3d2dge.js` (the first fifteen are the header's own points). One of them: `grep -n '^ \* 10j\. ' engine/my-3d2dge.js` |
| a system several genres share (an arcade's frame, Mode 7, a DualSense's extras, 52in1's sessions and a world shared on them) | `engine/modules/<name>.js`, whose header is its manual; how one is written and tested: `engine/modules/README.md`. A module's own checks are in `tools/contract-test.mjs`, run on both editions: search it for the module's name |
| real 3D (a perspective camera, physics) | `engine/my-3d2dge-3d.js`, whose header is its manual; `docs/ENGINE-3D.md` (`git show c90d6af:docs/LAB-3D.md` is the record of the two labs it grew from, since deleted) |
| the agent edition | `engine/my-3d2dge-agent.js` (sections: `grep -n '^// ---- ' engine/my-3d2dge-agent.js`). It is a curated copy of the engine: a fix to the full engine is ported to it by hand |
| a genre kit's game | `src/starter/<NN>-<genre>.js`, its words in `<NN>-<genre>.lines.json`. Every kit carries `00-shell.js` before its slice and `90-start.js` after it. `src/starter.template.html` is the page; the build writes `dist/kits/my-3d2dge-<genre>.html` (the play file carries it as `?play=<genre>`). A 3D kit: `src/starter3d/`, its page `dist/kits/my-3d2dge-3d-<genre>.html`. A kit describes itself in several places, so a fact such as the shooter's two stages is changed in each: its line on the title menu (`about` in `SLICES`, `src/starter/00-shell.js`, and `starter.slice.<id>.about` in `src/starter/00-shell.lines.json`), its description in `tools/build.mjs` (`SLICES`: a change to the build runs every suite), and the rest of `docs/KITS.md`, "Registered where kits are" |
| how a genre is added, which system goes where, what a kit is | `docs/KITS.md` |
| Emberdeep, the signature game | `src/emberdeep/<NN>-<part>.js`, joined in name order into one script that shares one scope. Its contract: `src/emberdeep/DESIGN.md`. Its numbers: `src/emberdeep/TUNING.md`. A new playable character: `docs/CHARACTERS.md` (the two made so far: `docs/CODEX.md`, `docs/DAN.md`) |
| Emberdeep's scenes, the attract mode's clips (`window.attract`, `?noui`), and the moments that use them | `src/emberdeep/91-attract.js` (the runner, the borrow and restore, the loop and its input, `window.attract`'s play) and `src/emberdeep/91-reel.js` (the clips, in the loop's order, and the moments); `src/emberdeep/DESIGN.md`, "Scenes and the attract mode" and, for the moments (their rules and HUD in `98-hub.js`), "Sessions (52in1)"; their tests `tools/ed-reel-test.mjs` (no browser; `--measure`: TUNING.md's Moments) and `tools/ed-attract-test.mjs`. A picture of a clip: `examples/emberdeep.html?noui=1#scene/<id>`; a moment offline: `examples/emberdeep.html?moment=<id>` |
| Emberdeep with two to four heroes in one world | `src/emberdeep/19-heroes.js` (the list and the helpers every line asks who it is about) and `src/emberdeep/86-party.js` (the party's rules, camera and plates); players joining on one device (the lobby, a pad or half the keyboard, their saves, pauses and keys): `src/emberdeep/85-join.js`; versus, the heroes turned on each other: `src/emberdeep/87-versus.js`; the split screen, a view each: `src/emberdeep/88-split.js`; `src/emberdeep/DESIGN.md`, "Several heroes"; their tests `tools/ed-party-sim.mjs` (no browser; `--only census`, a second, says which line reads player 1's hero) and `tools/ed-party-test.mjs` |
| the play file | `index.html`: `tools/play.mjs` packs every page into it. `CLAUDE.md`'s first paragraph says which page is its home |
| the list of every page (the Labs page) | `src/labs.json`, drawn by `src/labs.template.html` into `examples/labs.html` |
| a lab or a demo | `src/<name>.game.js` and `src/<name>.template.html`, which takes its scripts in with `<!-- @inline path -->` lines; `tools/build.mjs` (its `builds` list) says which page of `examples/` each makes. The section of `src/labs.json` its entry sits in says whether it is a Temporary lab (`grep -n '"id"' src/labs.json`) |
| what a builder agent is handed | `src/handoff/` (the package's own files) and the manuals it carries: `API.md` (the card, read whole), `AI_GUIDE.md` (the guide, searched), `API-INDEX.md`. Their sizes: `npm run doctrine:check` |
| the controls every game plays to | `docs/CONTROLS.md`, and what was learned: `docs/CONTROLS-PAD.md`, `docs/CONTROLS-TOUCH.md`, `docs/CONTROLS-TV.md`, `docs/CONTROLS-PLAYBOOK.md` |
| what every game gets with no code; a game in the player's language | `docs/STANDARD-FEATURES.md`; `docs/LANGUAGES.md` |
| a page on 52in1: its head's catalogue tags, the hub's rules, sessions | `src/emberdeep/DESIGN.md`, "Sessions (52in1)" (the standards, each with where it lives; the plan they were built by, done and folded: `git show c90d6af:docs/HANDOFF-52IN1.md`; the hand-in is the owner's, `docs/HANDOFF-OWNER.md`); `vendor/hub/` (the client, the harness, `catalogue-check.mjs`); `node tools/catalogue-test.mjs` checks Emberdeep's page and the play file offline; sessions are the module `engine/modules/hub.js` (`E.Hub`), a world shared by its players `engine/modules/hub-world.js` (`E.HubWorld`, on E.Hub), both proved by `node tools/hub-sim.mjs` (52in1's round headless, seconds) and `node tools/hub-test.mjs` (52in1's harness in Chromium on `tools/fixtures/hub.html`, then the play file, the game 52in1 has (`my-3d2dge`, its head's tags Emberdeep's: `PLAY_HUB`, `tools/build.mjs`), and Emberdeep's own page; `tools/fixtures/hub-host.html` is a round a test drives step by step); Emberdeep's shared world is `src/emberdeep/98-net.js` (its DESIGN.md, A shared world (52in1)), proved by `node tools/hub-sim.mjs --page examples/emberdeep.html` (whole copies, no browser) and `node tools/ed-net-test.mjs`; Emberdeep's round is `src/emberdeep/98-hub.js` and its card before one `src/emberdeep/98-hub-card.js` (its DESIGN.md, Sessions (52in1)), driven by `node tools/ed-hub-test.mjs` (`--measure`: the round's length) |
| the package for 52in1 (the play file and its three covers, as the hub's importer takes them in), and its checks | `node tools/package.mjs` after a build: a trial under `check-output/` (`--test`, the suite's), `--check` every check before the hand-in (the checker against the wall, the harness, a browser, the attract test), the package moved into place for it only when all of them pass; its header says what it writes and why. The stamp is `tools/stamp.mjs`'s, the covers run on filmstrip's repeatable clock (`tools/filmstrip.mjs` exports it). Handing it in is the owner's: the plan's Part M |
| Mode 7 (a camera over a flat floor, the SNES's) | the module, `engine/modules/mode7.js` (its header is its manual), and the page that rides it, the stress test's depth view (`src/stress.game.js`, `?view=side&depth=1`); the Mode 7 family's six kits are all gone (D268, D274): `git show c90d6af:docs/MODE7.md` |
| objects and materials as data; the asset store | `docs/ASSETS.md`, `docs/ASSET-IMPORT.md`, `src/assets/` |
| what a body can do: every move and the captured clips, seen and tried before you write a line (start here when you build a game) | Emberdeep's playground, under its Gallery: `examples/emberdeep.html#playground` (the top-down yard: every hero, N the next, G the hero as the game plays him or with the new moves), `#playground/side` (the side course) and `#gallery/clips` (each clip the page carries, played by name, with its line); a tool sees it too: `node tools/check.mjs "examples/emberdeep.html#playground/yard/codex/new"`, and a station by its own address (the yard's `.../yard/wanderer/new/cliff`, the side course's `#playground/side/wanderer/hill`: its reset point, for a check or a filmstrip). Its source and manual `src/emberdeep/93-playground.js`, its test `npm run test:playground`, its contract `src/emberdeep/DESIGN.md` ("The playground"), the moves still to come `docs/HANDOFF-MOVES.md`; every clip of the libraries: the Mocap Lab (`examples/mocap-lab.html`) and `docs/CLIPS.md` |
| a captured move played on a rig by name (`rig.clips.play`): finding, seeing, cutting, playing a clip | `docs/CLIPS.md` (the clip card), `src/mocap/mocap.js` (the player), `tools/anim-find.mjs`, `tools/anim-strip.mjs`, `tools/anim-set.mjs`, the package's example `src/handoff/clips/`, `npm run test:clips` |
| motion capture as readable key poses: importing a library, the format, retargeting | `docs/MOCAP.md`, `src/mocap/` |
| which suites cover the files you changed, and about how long they take | `npm run test:which` (the `SUITES` table of `tools/test-run.mjs`: each suite's paths and minutes, and the quick form of the longest). For files you have not changed yet: `node tools/test-run.mjs --list --files engine/modules/arcade.js,src/starter/30-shooter.js` (commas, no spaces) |
| the suites on GitHub's own machines: a pull request's, and all of them for every push to main | `.github/workflows/tests.yml` (six shares side by side: `node tools/test-run.mjs --all --shard 2/6 --list` says what a share holds); its job `tests` answers for a commit. How to read it: `CLAUDE.md`, Checks |
| pictures from a real browser where the machine has none (a screenshot, a filmstrip, read before a change that draws something merges) | the workflow Look (`.github/workflows/look.yml`) run on your branch, then `node tools/look.mjs --read <its job's log>`; the header of `tools/look.mjs` has the call. `CLAUDE.md`, Checks |
| the work in flight, and what waits on the owner | `docs/HANDOFF-*.md`: each is a plan that opens with its status |
| why a thing is the way it is | `docs/DECISIONS.md` |
| what builders asked for that was not done | `docs/FEEDBACK-LOG.md` |
| what a version changed | `rg -n "E.Arcade" CHANGELOG.md` (460 KB: search it). A hit does not carry its version, which is the nearest `## X.Y.Z` above it: `awk '/^## [0-9]/{v=$2} /E\.Arcade/{print v": line "NR}' CHANGELOG.md`. No hit for a module's name: search for its file (`modules/hub-world.js` is `E.HubWorld`) |

## The shorthand

The docs and the comments cite each other by short names. What each one is, and how to find it:

| You read | It is | Find it |
| --- | --- | --- |
| D76 | a decision: a deviation, an exception, or a call made without the owner's answer | `grep -n '^## D76 ' docs/DECISIONS.md` |
| F7, F7.1 | a round of feedback from a builder, and one point of it | `grep -n '^### F7 ' docs/FEEDBACK-LOG.md` |
| M3, A8, B1, Part C | a part of a plan | `rg -n "M3" docs/HANDOFF-*.md` |
| section 10j, or a bare (16c) | a numbered section of `engine/my-3d2dge.js` | `grep -n '^ \* 10j\. ' engine/my-3d2dge.js` |
| `git show 24aee29:docs/HANDOFF-GENRES.md` | a plan or a doc folded away: its text as it stood at that commit | a shallow clone lacks the commit. Get its full hash (`gh api repos/michaelcrosato/my-3d2dge/commits/24aee29 --jq .sha`, or the commit's page on GitHub), then `git fetch --depth 1 origin <the full hash>`, and the `git show` answers |
| principle 5 | one of the doctrine's ten | `DOCTRINE.md` |
| the owner | the person who owns this repository, briefs the work and reviews it on a phone | |
| the card, the index, the guide | the manuals a builder reads | `API.md`, `API-INDEX.md`, `AI_GUIDE.md` |
| the play file | every page of the repository in one file | `index.html` |
| a slice, a kit | one genre's complete small game; the single file that carries the engine and one slice (the pages that carried every slice, the editions, retired with D274) | `src/starter/`, `dist/kits/` |
| the engine tier, a prototype, a Temporary lab | the two tiers of work and their rules | `CLAUDE.md`, "The doctrine" |

## Searching, reading and diffs

- **Search with `rg`.** `.ignore` keeps what the build writes out of a search, so `rg rotateView` reads the sources. Name
  a built file or folder to search it (`rg rotateView dist/`), or `rg -uu` for everything. A plain `grep -r` reads
  every minified copy: give it the folders (`grep -rn rotateView engine src tools docs`).
- **The bulk data is out of a search too:** the stores' imports from the CC0 libraries (`src/assets/sets/kenney-*.js`,
  `kaykit-*.js`, `ambientcg.js`; `src/mocap/sets/cmu.js`, `mesh2motion.js`, `quaternius.js`) and the importers' ledgers
  (`src/*/catalogs/*.tsv`). What each entry is stays searchable in its JSON catalogue beside it, which the find tools read
  (`node tools/asset-find.mjs "barrel"`, `node tools/anim-find.mjs "sit down"`), and so do the games' own cuts
  (`src/assets/sets/emberdeep.js`, `shooter.js`, `action3d.js`, `tavern.js`; `src/mocap/sets/hero.js`, `yard.js`). To
  search an import, name it (`rg barrel src/assets/sets/kenney-furniture.js`) or `rg -uu`. The handoff package has an
  `.ignore` of its own (`dist/handoff/.ignore`, the build's: its `vendor/` and the same imports).
- **A diff reads the sources.** `.gitattributes` makes `git diff`, `git show` and `git grep` say that a built file
  differs or matches without printing it. `git diff --text dist/my-3d2dge.js` prints one all the same.
- **Search these, never read them whole:** `engine/my-3d2dge.js` (1 MB), `engine/my-3d2dge-agent.js` and
  `engine/my-3d2dge-3d.js` below their headers, `CHANGELOG.md`, `API-INDEX.md`, `AI_GUIDE.md`, `docs/DECISIONS.md` and
  the longer plans in `docs/`. A minified file is megabytes on one line: never print one.
- **A source line can be long too:** a row of a table here, a paragraph of `README.md` (two KB).
  `rg -o '.{0,60}rotateView.{0,60}'` prints a match with what is around it, where `rg -n` prints the whole line.
- **A cloud session's clone is shallow** (`git rev-parse --is-shallow-repository`): its `git log` stops a few commits
  back. When a thing was added is in `CHANGELOG.md`, not in what `git log` says of a file.

## When main has moved

Other agents work here at the same time, and main takes several versions a day. Every one of them rewrites the
version wherever it lives, the top of the changelog and most of the built files, so a branch a few hours old no longer
merges. Before you take a version number: `git fetch origin main`, rebase, and read what landed. A conflict in
`dist/`, `examples/`, `index.html` or `API-INDEX.md` is never settled by hand: take either side, finish the rebase, run
`node tools/build.mjs` and commit what it writes. The next free decision number (`docs/DECISIONS.md`) is settled then too.

The rebase also stops on about thirty sources that only carry the version (`package.json`, the engine and its
modules, `API.md`, `AI_GUIDE.md`, `README.md`) and on the top of `CHANGELOG.md`. Where you changed nothing else in the
file, take main's side: in a rebase that is `git checkout --ours <path>`, the names being the other way round there.
Where you did, keep your change and main's number. Let your old changelog section go, finish the rebase, then
`node tools/version.mjs <the next number>`, put your lines in the section it opens, rebuild, and give the commit its
new number in the title (`vX.Y.Z: what it does`, as every commit on main has). With one commit on the branch:

```
git fetch origin main && git rebase origin/main
git show REBASE_HEAD -- CHANGELOG.md           # your changelog lines: keep them for the new section
git diff --name-only --diff-filter=U           # what conflicts: look for a file you edited by hand, and settle it by hand
git checkout --ours -- <every other path>      # main's side (git rm a path main deleted)
git add -A && GIT_EDITOR=true git rebase --continue
node tools/version.mjs <the next number>       # then your lines into the section it opened
npm run test:changed                           # it rebuilds first
git add -A && git commit --amend -m "vX.Y.Z: what it does"
```

A branch that was pushed before the rebase needs `git push --force-with-lease`; where a forced push is refused, push
it under a new branch name and open its pull request there.

**Which suites run again** (D272). A branch whose suites had passed, and under which main then moved, runs again only
what the merges under it could have changed. `node tools/test-run.mjs --list --files <the files those merges changed,
comma-separated, the ones that only carry the version left out>` names the suites they call for; those of them your own
change also calls for must pass again on the rebuilt branch, with the four quick checks, and the rest stand on the run
you have, as long as each built page your suites open is the same on both trees byte for byte, its version's number
aside (`git show <commit>:examples/<page>.html | sed 's/<its version>/V/g' | sha256sum`, once for the tree that
passed and once for the rebuilt one). Say in the pull request which run each stands on. Without this, three agents
merging 20 to 45 minutes apart send each other back to a run of 36 minutes for good, as they did on 2026-12-18. Every
suite still runs on main after each merge, and a failure there is fixed forward at once.

## Checks that need no browser

`CLAUDE.md` has the checks a change must pass. These run anywhere Node does, in seconds, and say a lot:

```
npm run version:check                 # one version everywhere, and its section in the changelog
node tools/ed-syntax.mjs --all        # Emberdeep's joined script parses
node tools/ed-words.mjs --total       # Emberdeep's English still in its code, file by file (--ids: its lines files and code agree)
npm run doctrine:check                # binaries, the API boundary, the logs; it says the manuals' and the kits' sizes (never a limit: D252)
node tools/map-check.mjs              # this file, CLAUDE.md and README.md name only what exists; every doc is on this map
node dist/handoff/game/test.mjs       # the template game plays headless, as a builder would run it
node dist/handoff/kits/test.mjs       # the 2D kit, the shooter, plays in Node, and its proof gives the same hash twice (a name picks a kit)
                                      # two seconds and a 600-step proof: its whole bot (the horizontal stage to its core battleship) is the next line's
node tools/kits-node-test.mjs shooter # the kit's own file in a stand-in page (tools/page.mjs): its title, its proof, its bot to the end
                                      # (every 2D kit without a name; --dir <dir> plays another build's kits). No pixels and
                                      # no 3D kits: those are tools/kits-test.mjs, in a browser
```

Of the suites `npm run test:which` chooses, the four that always run (version, syntax, doctrine, map) and the ones
marked `no browser` in the `SUITES` table (`grep -n 'no browser' tools/test-run.mjs`) run in Node alone; take every
other one to open a page in Chromium.
Where `echo $CHROMIUM_PATH` prints nothing and Playwright has no browser of its own, `npx playwright install chromium`
gets one, once. Where none may be installed, GitHub's machines run the suites for a pull request and for every push to
main (`.github/workflows/tests.yml`; `CLAUDE.md`, Checks): push the branch, open a draft, read its job `tests`. `test:which` and `test:changed` fetch main before they compare:
`npm run test:which -- --base origin/main` compares with the main you have.
