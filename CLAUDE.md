# my-3D2dge

A 2D game engine for AI models (`engine/my-3d2dge.js`; a hand-curated agent edition, `engine/my-3d2dge-agent.js`; a 3D engine, `engine/my-3d2dge-3d.js`), its kits (`src/starter/`, `src/starter3d/`), and Emberdeep, the signature game (`src/emberdeep/`, its contract `src/emberdeep/DESIGN.md`), packed with every page into the play file `index.html`. `README.md` is the tour. `AGENTS.md` is a link to this file, so every agent reads these rules. They are for what merges into `main`; a copy of the engine taken to build a game of one's own is that builder's to change freely. Delete what is no longer needed: git keeps it.

Setup, once per checkout: `npm ci` (Playwright, terser, acorn). If a browser check can't start and `$CHROMIUM_PATH` is unset: `npx playwright install chromium`.

## Rules

- **Edit sources, never what the build writes.** `dist/`, `examples/`, `index.html` and `API-INDEX.md` come from `node tools/build.mjs`: rebuild, and commit them with the source. `vendor/` is fetched (`node tools/vendor-3d.mjs`, `node tools/vendor-hub.mjs`), never edited.
- **The engine and the games:** plain, dense, commented JavaScript; no dependencies, no binary files, no network. Games and modules use only the public API (no `_names`). Gameplay time comes from `dt` and the game's clocks (never `Date.now`, `performance.now` or timers), randomness from `E.rng` or `Math.random` (cosmetic randomness apart), so a session replays exactly. Every public name has a doc comment (`node tools/api-index.mjs --missing`); keep `API.md` and the 3D engine's header true; port a fix to the agent edition where it has that code. A system several games share is a module (`engine/modules/<name>.js`, its header its manual; `engine/modules/README.md`).
- **Before merging:** a green `tests` job on the pull request's last commit (`gh pr checks <number> --watch`). GitHub runs the quick checks and the suites your change can break, and fails when a committed built file isn't what the build writes (`.github/workflows/tests.yml`). `npm run test:changed` runs the same suites on your machine: optional, for an answer sooner. A change that draws something is done when you have looked at its pictures (`node tools/check.mjs <page>`, `node tools/filmstrip.mjs ... --seed 1`; with no browser, the workflow Look: the header of `tools/look.mjs`). Then a squash merge, titled with what it does. Every suite runs on main after it; a failure there is fixed at once or the merge reverted.
- **A conflict with main:** `git fetch origin main && git merge FETCH_HEAD` (never a rebase or a forced push); settle the files you edited by hand, `git rm` what main deleted, rebuild (`node tools/build.mjs`), then `git add -A && git commit --no-edit && git push`.
- **The version:** don't bump it or touch `CHANGELOG.md` in a normal change (ignore the `vX.Y.Z:` titles in `git log`). It changes at a release, a hand-in to 52in1 or when the owner asks: `node tools/version.mjs X.Y.Z`, its section in `CHANGELOG.md` written from `git log --oneline` since the last one, a rebuild. A build shared from the repository says `dev-build`: give its commit with it.
- **Ask the owner first** before anything a revert can't undo: publishing (the hand-in to 52in1 is the owner's), spending, a license, deleting what others rely on. Keep working on the rest; every other call you make yourself, and say why in the pull request.

## Emberdeep

- Balance is the players': don't tune numbers or measure fairness unless the owner asks (players set it in Settings). Something that can't do what it was made for is a bug: fix it, leave the numbers.
- No translation or other-language layout work until the owner asks for it. Every player-facing word stays a line (`TX(id)`, its words in the part's `.lines.json`), so that pass will have everything; the suite that held every screen to the test languages is in git (`git show d7663b5d519a7541b638c0926e997f9742591919:tools/ed-lang-test.mjs`).
- The parts share one scope, joined in file-name order. Prefer the registries (`def(kind, id, spec)`) and BUS events for new content, and change shared code where the change belongs. A new hero: `docs/CHARACTERS.md`.

## Finding things

- Search with `rg`: `.ignore` keeps built files, `vendor/` and the bulk asset and motion sets out (name a path, or `rg -uu`). Never read a minified file whole, nor these: `engine/*.js` below their headers, `API-INDEX.md`, `AI_GUIDE.md`, `src/emberdeep/DESIGN.md`, `tools/contract-test.mjs`.
- An engine name: `rg -n "name" API-INDEX.md`. An engine section: `grep -n -E '^ \* [0-9]+[a-z]?\. [A-Z]' engine/my-3d2dge.js`. Work in flight, and what waits on the owner: `docs/HANDOFF-*.md`. A bug report's session file: `node tools/replay.mjs <file>`.
- Retired docs: `D76` and `F7.1` cite the decisions and feedback logs, which are in git with the doctrine, the kits' manual and the old changelog: `git show d7663b5d519a7541b638c0926e997f9742591919:docs/DECISIONS.md` (or docs/FEEDBACK-LOG.md, DOCTRINE.md, docs/KITS.md, CHANGELOG.md). A shallow clone fetches that commit first: `git fetch --depth 1 origin d7663b5d519a7541b638c0926e997f9742591919`.
