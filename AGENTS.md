# my-3D2dge: the map

For an agent (or a person) about to change this repository: what is where, what to open for a task, how to search, and
what the shorthand means. It says where things are; **`CLAUDE.md` says how a change is made, and you read it before you
change anything.** Its rules hold for every agent, whatever its name: which files the build writes and nobody edits, the
version every change takes, the checks before a push.

Building a game on the engine instead? Then this file is not for you: take the handoff package (`dist/handoff/`, whose
`README.md` is your map), a genre kit (`dist/kits/`) or the agent edition (`dist/my-3d2dge-agent.js`). That copy of the
engine is yours to change in any way you see fit (D76).

## What is what

Most of the repository is what the build writes: about 130 of its 150 MB. The sources are about 15 MB.

| Path | What it holds | Edit it? |
| --- | --- | --- |
| `engine/` | the 2D engine in one file (`my-3d2dge.js`, in numbered sections), the agent edition (`my-3d2dge-agent.js`), the 3D engine (`my-3d2dge-3d.js`) and the modules (`modules/`) | yes |
| `src/` | what the build inlines into pages: the kits' games, Emberdeep, the labs, the handoff package's own files, the motion-capture and asset stores | yes |
| `tools/` | the build, the checks, the test suites, the importers. Each file's header says what it does and how to call it | yes |
| `docs/` and the root's `.md` files | the manuals, the standards, the plans and the logs | yes, but for `API-INDEX.md` |
| `dist/`, `examples/`, `index.html`, `API-INDEX.md` | written by `node tools/build.mjs` (but for `examples/scarfrunner-side.html`, written by hand, and `examples/cmu-lib/`, written by `node tools/cmu.mjs library`) | never by hand: change the source and rebuild |
| `vendor/` | three.js and Rapier, pinned for the 3D engine | never: `node tools/vendor-3d.mjs` |

## Find it fast

| You want | Open |
| --- | --- |
| the rules of a change (versions, the build, the checks, deviations) | `CLAUDE.md` |
| why the engine is built this way, and what each check holds | `DOCTRINE.md` |
| the tour: what the engine does and every page to try | `README.md` (70 KB: read the part you need) |
| an engine name: its signature, units, defaults and what it does | `rg -n "hitFx" API-INDEX.md`: one line a public name, written from the engine's doc comments |
| the code behind an engine feature | its section of `engine/my-3d2dge.js`. Every section and its line: `grep -n -E '^ \* [0-9]+[a-z]?\. [A-Z]' engine/my-3d2dge.js` (the first fifteen are the header's own points). One of them: `grep -n '^ \* 10j\. ' engine/my-3d2dge.js` |
| a system several genres share (grids and turns, races, fights, an RPG's rules, songs) | `engine/modules/<name>.js`, whose header is its manual; how one is written and tested: `engine/modules/README.md` |
| real 3D (a perspective camera, physics) | `engine/my-3d2dge-3d.js`, whose header is its manual; `docs/ENGINE-3D.md` (`docs/LAB-3D.md` is the record of the two labs it grew from, since deleted) |
| the agent edition | `engine/my-3d2dge-agent.js` (sections: `grep -n '^// ---- ' engine/my-3d2dge-agent.js`). It is a curated copy of the engine: a fix to the full engine is ported to it by hand |
| a genre kit's game | `src/starter/<NN>-<genre>.js`, its words in `<NN>-<genre>.lines.json`. Every kit carries `00-shell.js` before its slice and `90-start.js` after it; `05-families.js` is the title menu of the editions with every slice. `src/starter.template.html` is the page; the build writes `dist/my-3d2dge.html` and `dist/kits/my-3d2dge-<genre>.html`. A 3D kit: `src/starter3d/` |
| how a genre is added, which system goes where, the kit diet | `docs/KITS.md` |
| Emberdeep, the signature game | `src/emberdeep/<NN>-<part>.js`, joined in name order into one script that shares one scope. Its contract: `src/emberdeep/DESIGN.md`. Its numbers: `src/emberdeep/TUNING.md`. A new playable character: `docs/CHARACTERS.md` (the two made so far: `docs/CODEX.md`, `docs/DAN.md`) |
| the play file | `index.html`: `tools/play.mjs` packs every page into it. `CLAUDE.md`'s first paragraph says which page is its home |
| the list of every page (the Labs page) | `src/labs.json`, drawn by `src/labs.template.html` into `examples/labs.html` |
| a lab or a demo | `src/<name>.game.js` and `src/<name>.template.html`; `tools/build.mjs` (its `builds` list) says which page of `examples/` each makes |
| what a builder agent is handed | `src/handoff/` (the package's own files) and the manuals it carries: `API.md` (the card, read whole), `AI_GUIDE.md` (the guide, searched), `API-INDEX.md`. Their token budgets: `DOCTRINE.md`, `npm run doctrine:check` |
| the controls every game plays to | `docs/CONTROLS.md`, and what was learned: `docs/CONTROLS-PAD.md`, `docs/CONTROLS-TOUCH.md`, `docs/CONTROLS-TV.md`, `docs/CONTROLS-PLAYBOOK.md` |
| what every game gets with no code; a game in the player's language | `docs/STANDARD-FEATURES.md`; `docs/LANGUAGES.md` |
| the Mode 7 and pseudo-3D kits | `docs/MODE7.md` |
| objects and materials as data; the asset store | `docs/ASSETS.md`, `docs/ASSET-IMPORT.md`, `src/assets/` |
| motion capture as readable key poses | `docs/MOCAP.md`, `src/mocap/` |
| which suites cover the files you changed | `npm run test:which` (the `SUITES` table of `tools/test-run.mjs`) |
| the work in flight, and what waits on the owner | `docs/HANDOFF-*.md`: each is a plan that opens with its status |
| why a thing is the way it is | `docs/DECISIONS.md` |
| what builders asked for that was not done | `docs/FEEDBACK-LOG.md` |
| what a version changed | `rg -n "E.Race" CHANGELOG.md` (460 KB: search it) |

## The shorthand

The docs and the comments cite each other by short names. What each one is, and how to find it:

| You read | It is | Find it |
| --- | --- | --- |
| D76 | a decision: a deviation, an exception, or a call made without the owner's answer | `grep -n '^## D76 ' docs/DECISIONS.md` |
| F7, F7.1 | a round of feedback from a builder, and one point of it | `grep -n '^### F7 ' docs/FEEDBACK-LOG.md` |
| M3, A8, B1, Part C | a part of a plan | `rg -n "M3" docs/HANDOFF-*.md` |
| section 10j, or a bare (16c) | a numbered section of `engine/my-3d2dge.js` | `grep -n '^ \* 10j\. ' engine/my-3d2dge.js` |
| principle 5 | one of the doctrine's ten | `DOCTRINE.md` |
| the owner | the person who owns this repository, briefs the work and reviews it on a phone | |
| the card, the index, the guide | the manuals a builder reads | `API.md`, `API-INDEX.md`, `AI_GUIDE.md` |
| the play file | every page of the repository in one file | `index.html` |
| a slice, a kit, an edition | one genre's complete small game; the single file that carries the engine and one slice; a single file that carries every slice | `src/starter/`, `dist/kits/`, `dist/my-3d2dge.html` |
| the engine tier, a prototype, a Temporary lab | the two tiers of work and their rules | `CLAUDE.md`, "The doctrine" |

## Searching, reading and diffs

- **Search with `rg`.** `.ignore` keeps what the build writes out of a search, so `rg rotateView` reads the sources. Name
  a built file or folder to search it (`rg rotateView dist/`), or `rg -uu` for everything. A plain `grep -r` reads
  every minified copy: give it the folders (`grep -rn rotateView engine src tools docs`).
- **A diff reads the sources.** `.gitattributes` makes `git diff`, `git show` and `git grep` say that a built file
  differs or matches without printing it. `git diff --text dist/my-3d2dge.js` prints one all the same.
- **Search these, never read them whole:** `engine/my-3d2dge.js` (1 MB), `engine/my-3d2dge-agent.js` and
  `engine/my-3d2dge-3d.js` below their headers, `CHANGELOG.md`, `API-INDEX.md`, `AI_GUIDE.md`, `docs/DECISIONS.md` and
  the longer plans in `docs/`. A minified file is megabytes on one line: never print one.

## When main has moved

Other agents work here at the same time, and main takes several versions a day. Every one of them rewrites the
version wherever it lives, the top of the changelog and most of the built files, so a branch a few hours old no longer
merges. Before you take a version number: `git fetch origin main`, rebase, and read what landed. A conflict in
`dist/`, `examples/`, `index.html` or `API-INDEX.md` is never settled by hand: take either side, finish the rebase, run
`node tools/build.mjs` and commit what it writes. The next free decision number (`docs/DECISIONS.md`) is settled then too.

## Checks that need no browser

`CLAUDE.md` has the checks a change must pass. These run anywhere Node does, in seconds, and say a lot:

```
npm run version:check                 # one version everywhere, and its section in the changelog
node tools/ed-syntax.mjs --all        # Emberdeep's joined script parses
npm run doctrine:check                # binaries, the manuals' budgets, the API boundary, the logs
node tools/map-check.mjs              # this file, CLAUDE.md and README.md name only what exists; every doc is on this map
node dist/handoff/game/test.mjs       # the template game plays headless, as a builder would run it
node dist/handoff/kits/test.mjs kart  # a 2D kit plays in Node, and its proof gives the same hash twice (every kit without a name)
```

The other suites open a page in Chromium. Where `echo $CHROMIUM_PATH` prints nothing and Playwright has no browser of
its own, `npx playwright install chromium` gets one, once.
