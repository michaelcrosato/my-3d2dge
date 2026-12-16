# Handoff: Emberdeep on 52in1, the notes of the parts in flight

> **Status (2026-12-14, at v0.151.2):** what each part built on a branch of its own and not yet landed holds: its changelog lines, its decisions, what it measured and looked at, and what to redo at its rebase. Part of [HANDOFF-52IN1.md](HANDOFF-52IN1.md). Each branch is on origin; its WIP commit is the part's whole work. A section goes when its part lands; the file goes with the last. Paths under `scratch/` were a working session's scratch files and are gone (logs, screenshots, probes): run the checks again rather than look for them.

## L-1, the package

Branch `claude/52in1-part-l` (`8953e343`). Built and reviewed (20 findings). Lands after K. Its review rewrote Part M (the play file replaces the build on the wall; the foundry question).


Worktree `.claude/worktrees/part-l`, branch `claude/52in1-part-l`, on Part E's v0.149.0
(`87bf6466`). Nothing committed, no version bumped, no `npm test` / `test:changed` run (as asked). The tree is rebuilt
(`node tools/build.mjs`): Part E's commit carried no rebuilt pages, so the built files differ from HEAD by Part E's
build as well as this part's; take them from a fresh build after the rebase, as always. The notes as they stood
before the review fixes: `part-l-notes.before-review-fixes.md` beside this file.

- The CHANGELOG lines below go into the section `node tools/version.mjs` opens: a **minor** (L-1: Tools and Docs).
- Decisions are **D169 to D173** here (D168 was the last at v0.149.0; the review folded the old D171 away). F to K
  land first and take numbers: renumber at the rebase (AGENTS.md, "When main has moved") and fix the range in the
  plan's Part L note ("*At Part L-1 (D169 to D173):*"), its L2 line ("D169, D170"), the "Found at Part L-1 (D172)" line
  under the plan's call 2, Part M ("D172"), its Progress row, `tools/catalogue-test.mjs` (D172 in the two ACCEPTED
  reasons and the "never accepted" comment and message) and the cross-references inside D169 to D173 (D168, D148,
  D146 stay). `Landed in: vX.Y.Z` in each, and "L-1 vX.Y.Z" in the Progress row, take the version.
- The plan's status line (top of `docs/HANDOFF-52IN1.md`) was not touched (F to K rewrite it): at landing, add L-1,
  "the play file's title in zh-XC next (a version of its own), then L-2, then M, the owner's".
- **`test:changed` no longer runs every suite:** `tools/build.mjs` is untouched now (the clock lives in
  `tools/filmstrip.mjs`, exported). `node tools/test-run.mjs --list --base HEAD` picks 19 suites besides the four that
  always run: ed-lang, ed-attract, kits, contract, motion, players, traversal, views, determinism, replay, labs,
  quarter, catalogue, hub (--quick), package (ed-attract about 15 min and kits about 8 under load are the long ones).
- On main, v0.148.2 changed `tools/ed-lang-test.mjs` (lines 418 to 482, the bag's screens); this part changes its
  header (lines 17 to 20) and one rule (about line 323): they should rebase without a conflict.

#### Files

New: `tools/package.mjs`.
Changed: `tools/filmstrip.mjs` (exports `repeatable`, the one copy of the repeatable clock, with pads from
`window.__pads`; its command runs only when it is the script run), `tools/ed-attract-test.mjs` (imports the clock; the
attract test's `--page`), `tools/stamp.mjs` (exports), `tools/catalogue-test.mjs` (`--package`, `--online`,
`--library`, the dialog pattern, `ACCEPTED` with the online notes and what they mean), `tools/hub-test.mjs` (the finish
on any Emberdeep named), `tools/ed-lang-test.mjs` (a control drawn after a text by its own overlay covers it, in a
panel or not), `tools/test-run.mjs` (the `package` row; filmstrip in the `ed-attract` row), `src/labs.template.html`
(one line: the list intro's route keeps `?lang=`), `.gitignore` (`examples/PACKAGE/`), `AGENTS.md` (a "Find it fast"
row; the package in "What is what"), `docs/DECISIONS.md` (D169 to D173), `docs/HANDOFF-52IN1.md` (Part L as built, the
zh-XC title before L-2, Part M rewritten, a line under call 2, Progress row). `tools/build.mjs` is not changed.

#### CHANGELOG lines

**Tools**
- `tools/package.mjs`: the package for 52in1 (the plan's Part L), after a build: `games/emberdeep-vX.Y.Z.html`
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
  package to `examples/PACKAGE` (git-ignored, never cleaned by the build) only when all of them pass (D169 to D171, D173).
- `tools/filmstrip.mjs` exports its repeatable clock (`repeatable`; pads from `window.__pads`), and runs its command
  only when it is the script run: `tools/ed-attract-test.mjs` and the package's covers use the one copy (D170).
- `tools/stamp.mjs` exports its stamp (`stampOf`, `stampText`); `npm run stamp` is unchanged.
- `tools/catalogue-test.mjs --package <dir> [--online | --library <games.json>]`: 52in1's checker on a package, each
  game held to its page with its covers counting, named, stamped and marked as the package's; the wall's two notes
  written down with what they mean (the Emberdeep on the wall is an early build of this one; the play file's build there
  is replaced, as 52in1's import never adds one), and "emberdeep is on the wall" a failure (D172).
- `tools/ed-lang-test.mjs`: a control its own overlay draws after a text, partly over it, counts as covering it outside
  a panel too (a title's button over its subtitle), where a window over the HUD still hides what it covers.
- `tools/hub-test.mjs` plays Emberdeep's finish on any Emberdeep named (a package's copy too);
  `tools/ed-attract-test.mjs --page <file>` plays another copy of the page.
- The play file's list: its intro's Play Emberdeep → keeps the address's `?lang=`, as every other link of the list
  does (the package's check found it dropping it).

**Docs**
- `AGENTS.md`: a row for the package and its checks, and the package in "What is what"; the plan's Part L as built
  (L1 to L3, the checker's notes online, the play file's title in zh-XC to fix before L-2, Progress) and Part M (the
  play file replacing the build on the wall, the owner's question on the early Emberdeep there, what ingest leaves to the
  session); D169 to D173.

#### Decisions (docs/DECISIONS.md, appended)

- D169 the package's six covers: the title, then moments of play chosen by reading their frames (`at` per cover:
  molten-throne 20 s, proving-grounds 15 s, codex 5 s; the play file's Hall of the Road by `#museum` with H); the
  faces accepted (both titles Emberdeep's face, as is the foundry Emberdeep's; the version line and TO CHECK on them;
  the menu over the hero's feet), each later build's covers coming with its replacement
- D170 the covers on the repeatable clock, one copy of it (filmstrip's, exported: no file of its own, so the build and
  the handoff package are untouched), the stamp on the commit's date
- D171 where the package is written (a trial under check-output/, the default; the hand-in only by `--check`, built in
  `check-output/package-handin`, moved to `examples/PACKAGE` once every check passes, the old one deleted first), and
  when a dirty tree is refused (the hand-in only; `--force` stamps `-dirty`)
- D172 the checker's online notes accepted with what they mean (the namesake an early build of this Emberdeep; the
  play file's note a replacement, since ingest never adds a build), "emberdeep is on the wall as ..." a failure
- D173 no npm script for the package

#### The review of L-1: what was done (19 points)

| # | Point | Done |
| --- | --- | --- |
| 1 | Part M's ingest would put the play file in as a second game | real: checked against 52in1's `scripts/ingest.mjs` (`freePath` refuses a name whose `classify()` key is on the wall; the reviewer's probe run read-only: `my-3d2dge-v0.149.0-2.html`, slug `my-3d2dge-v0-149-0-2`; `placeStrips` keeps `covers/my-3d2dge/`), its `docs/nightly-import.md` ("A new build of a game on the wall") and commit `fcd2ed83` (the hand replacement). Part M rewritten: the old build and covers out first, the added.json date kept, what the dry run should show; ACCEPTED's reason for the play file's note says so; D172 |
| 2 | `drive-emberdeep-foundry` is an early build of this Emberdeep | real: its games.json entry (Emberdeep, tagline and engine my-3D2dge, Opus 5.5) and page ("Emberdeep · my-3D2dge", `version: '0.6.0'`, Emberhold 17 times, the Cinder King 6). ACCEPTED's reason corrected; Part M opens with the owner's question (replace it, keeping its slug, plays and ratings, or keep both); D172; a "Found at Part L-1" line under the plan's call 2 |
| 3 | Part M says ingest translates and pushes | real (ingest writes games/, covers/ and data records only; big strips wait in `.cache/strips/` for `pnpm strips:upload`). Part M names the steps after ingest: `translate.mjs --games` and `--catalogue`, the added.json date, `pnpm strips:upload`, the tests, PATCH-NOTES, commit and push; later builds' covers come with each replacement |
| 4, 7 | molten-throne at 14 s: the King see-through, the hero in a flash | real: probed 15 to 22 s at the covers' size; `at: 20` (the King whole, his flaming sweep at the hero uppercutting a husk, the throne behind). Per-cover `at` in GAMES (Emberdeep's 91-reel.js untouched: its own version, and F to K change the clips) |
| 8 | proving-grounds at 16 s: hero idle, a queue of husks; "chain lightning" wrong | real: `at: 15` (the Frost Nova round the hero in the pack); the notes' wording fixed |
| 11 | codex at 12 s: lower half empty floor | real: probed 4 to 7 s; `at: 5` (the Codex in flight over a fight: slimes, swordsmen, the clock well's edge) |
| 9 | the play file's face is Emberdeep's; its two play frames Emberdeep-only, the Hall of the Road lost | real: the play file's cover 1 is now the Hall of the Road (`#museum`, 2 s in, the HUD hidden by the player's H: exhibits, Wren the curator), its own place as the wall's cover shows today; cover 2 the Codex (not in Emberdeep's strip). The title stays (the standard's "title or opening view"): D169 records the shared face (three tiles with the foundry), TO CHECK and the version line, as accepted |
| 5 | title covers carry the stamp and TO CHECK (stale on the wall) | recorded, not hidden: hiding needs Emberdeep's title to change (outside tools and docs). D169 and Part M: since every later build is a replacement (ingest keeps a strip), each build's covers come with it, so the version and the count are the build's own |
| 6, 19 | `--test` writes a `-dirty` package into examples/PACKAGE; a failed `--check` leaves one | real: the default `--out` is `check-output/package`; only `--check` writes `examples/PACKAGE`, deleting the old one first, building in `check-output/package-handin` and moving it only when every check passed; `--out examples/PACKAGE` without `--check` refused; a run that finds another build's package there says so; D171 |
| 10 | the play file's zh-XC title overlaps; `--check` misses it | real (pre-existing, Emberdeep's `titleMenu` with seven entries and a three-row key line). Not fixed here (Emberdeep's file, its own version): logged in the plan as the step before L-2. `--check` now runs `tools/ed-lang-test.mjs <play file> --screens title`, and ed-lang-test now counts a control its own overlay draws after a text outside a panel (it only did inside one): the play file's title fails in zh-XC (desktop), every other title (3 languages x 3 sizes) passes, and Emberdeep's own 324 screens all pass with the rule (a first, broader try caught windows over the HUD: narrowed to the text's own overlay) |
| 12 | repeatability holds; at L-2 the clean stamp; the hero under the menu | no change; the new covers are byte for byte the same in two runs; L-2 confirms the clean stamp (the hand-in refuses a dirty tree); the menu over the hero's feet recorded in D169 for the owner |
| 13 | `tools/build.mjs` changed (D171): test:changed runs everything | real: folded the clock into `tools/filmstrip.mjs` (exported, the command behind a main guard), `tools/clock-lib.mjs` and the HANDOFF entry gone, build.mjs untouched; the handoff's filmstrip runs from inside `dist/handoff` (`--seed 1`); `test-run --list` picks 19 suites, not all |
| 14 | clock-lib missing from five rows | moot with 13 (every row that lists filmstrip.mjs covers the clock); filmstrip added to the ed-attract and package rows |
| 15 | no suite runs the handoff's filmstrip | moot with 13 (filmstrip is one file again, as before L-1) |
| 16 | handoff README doesn't describe clock-lib | moot with 13 |
| 17 | package row lacks tools/vendor-hub.mjs | real: added (with filmstrip, 56-town.js and 57-quarter.js for the Hall of the Road's route) |
| 18 | the header's "refuses to call current" | real: reworded (a rebuild leaves the old package until the tool runs again; each run says when it finds another build's; hand in only what --check has just written) |
| (summary) | the rest holds | nothing to do |

#### Calls made (where the brief and the code differ; the code as built wins)

1. **The clock lives in `tools/filmstrip.mjs`, exported** (the brief: `tools/clock-lib.mjs`). A file of its own would
   have to travel into the handoff package beside filmstrip (a change to `tools/build.mjs`, so `test:changed` runs
   every suite); filmstrip exporting it, its command behind a main guard (as `tools/stamp.mjs` and `vendor-hub.mjs`),
   keeps one copy and the build untouched (D170).
2. **The dirty-tree rule and where it writes:** only the hand-in (`--check`, `examples/PACKAGE`) refuses a dirty tree;
   a trial under `check-output/` (the default now) is stamped `-dirty`. The hand-in is staged and moved only when every
   check passes (D171).
3. **`document.documentElement.dir === 'rtl'`** (the brief) is not what 52in1's languages standard asks ("set `dir`
   on `<html>` only in a layout built to mirror"); the page sets `<html lang>` and `E.lang.dir`, as B5's test checks.
4. **The list's `?lang=`:** `--check` holds every link of the play file's `?list` to the language; its first run found
   the intro's Play Emberdeep dropping it. Fixed with one line in `src/labs.template.html`.
5. **Covers' timing:** frames counted from the settled boot, the boot screen's fade waited out without a step.
6. **The covers' seconds and the Hall of the Road** (the brief: each clip's own `shot`, and two scenes for each game):
   GAMES names each cover's second, read off the frames; the play file's cover 1 is the Hall of the Road by its route,
   the HUD hidden by H (no clip shows it; Emberdeep's clips are not this part's to change) (D169).
7. `--check`'s screenshots and logs go to `check-output/package-check/` (fill/, lang/, ed-lang/, play-lang/).
8. The pin check reads 52in1's live files and compares hashes itself (nothing written).

#### Every check's result (after the review fixes)

On this branch (stamped `87bf646-dirty 2026-12-14`), v0.149.0, the tree rebuilt after the fixes.

- `node tools/package.mjs --test` (trial, `check-output/package`): **all 21 checks passed**, 61 s. Its offline
  checker run: both games pass (107 and 77 checks), the notes as before (navigator.hid twice, the kits' two `prompt(`).
- Repeatability: a second `--test` into another folder gave the six covers byte for byte (md5 below).
- **Final `node tools/package.mjs --check --force` (the hand-in path, stamped `-dirty`, built in
  `check-output/package-handin`): 50 of 51 checks passed, 23.6 min; the one failure is the play file's zh-XC title
  (`play-lang`, the known defect above), so `examples/PACKAGE` was not written (the fake stale one deleted first) and the
  package stays in `check-output/package-handin`.** Each part:
  - the six covers as in `--test`, byte for byte the same as the trial's (a third run, under load);
  - pin: 52in1's live `lib/hub/` files are the pinned ones (client 1.4.0);
  - `node tools/catalogue-test.mjs --package check-output/package-handin --online`: all passed (3,518 games on the
    wall; 107 and 77 checks with the screenshots; every note written down, the two online ones with their new reasons;
    Emberdeep's entry 816 B, 4.5 MiB and 23.7 MiB with 79 translations; the play file's head 101,886 B, its file
    14,910,051 B; both stamped, named `<slug>-v0.149.0.html`, standing alone in Emberdeep only). The checker's own list
    online, word for word as before: Emberdeep `! the page opens a controller itself (navigator.hid) ...` and `! the wall
    already shows a game called "Emberdeep" (drive-emberdeep-foundry): this one would show as "Emberdeep (Opus 5.5
    xhigh)", and a "nameTag" in data/overrides.json can choose other words`; the play file the navigator.hid note, the
    two `prompt(` lines (97483, 98320) and `· my-3d2dge is on the wall as my-3D2dge: this is its build 0.149.0`. "All 2
    games pass." Offline (in `--test`): the same but the two online notes;
  - fill: both games at 1600, 2100, 1200 x 900 (and the resizes), 390 x 844 and 844 x 390 at 3x touch: the canvas the
    whole viewport, OX and OY 0 but 844 x 390 (OX -2, as before); no error;
  - the play file's title, `#quarter` and `?list` in en-XA, zh-XC, ar-XB: all 9 passed (191 links each with `lang=`);
  - `node tools/ed-lang-test.mjs` on the package's Emberdeep: all 324 screens passed (238 s);
  - `node tools/ed-lang-test.mjs` on the package's play file `--screens title`: FAILED 1 (zh-XC desktop: the subtitle
    "中生生来 • ..." at 108,33 212x15 under NEW GAME at 155,41 118x17); the other 8 title screens pass;
  - `node tools/ed-attract-test.mjs --page <its Emberdeep>`: all passed (826 s);
  - `node tools/hub-test.mjs <its Emberdeep> --no-fixture`: all 10 passed (209 s), the finish 114 s.
- Also: `node tools/determinism-test.mjs` all passed; `node tools/motion-test.mjs` 30 passed (both use filmstrip's
  `--seed`); `node tools/catalogue-test.mjs` (the pages, offline) all passed.
- Guards: `--check` on this dirty tree refused (the paths named); `--out examples/PACKAGE` without `--check` refused;
  `--test --check`, `--out check-output/package-handin`, `check-output/package-check/x`, `check-output`, a scratch
  path, `examples` refused before anything is deleted; a trial with a stale `examples/PACKAGE` (a fake v0.148.0 file)
  printed the note and left it; the `--check --force` run deleted it first. The move into `examples/PACKAGE` on
  success (`renameSync`, two lines) is not yet run end to end: the zh-XC title holds it back; L-2's run is its first.
- `node tools/ed-lang-test.mjs examples/emberdeep.html` with the new rule: all 324 screens passed (253 s). On the
  package's play file, `--screens title`: 1 problem, zh-XC desktop, the subtitle under NEW GAME (8 of 9 pass).
- `node dist/handoff/tools/filmstrip.mjs game/index.html --seed 1` from inside `dist/handoff` (rebuilt: no
  clock-lib.mjs there now): works; `node tools/filmstrip.mjs examples/emberdeep.html --seed 1` works; `import
  './tools/filmstrip.mjs'` runs nothing and exports `repeatable`.
- `node tools/doctrine-check.mjs` ok (a fake `examples/PACKAGE` unseen); `node tools/map-check.mjs` ok;
  `node tools/version.mjs --check` ok; `node tools/ed-syntax.mjs --all` ok; `node tools/api-index.mjs --missing` 0 of
  1,715; `node tools/test-run.mjs --list --base HEAD`: 19 suites and the four always (no "everything").
- Not run: `npm test`, `npm run test:changed` (as asked).

#### What each cover shows (read, all six)

md5 (two runs): emberdeep 0 `d0a19925`, 1 `5687c419`, 2 `9304ead1`; my-3d2dge 0 `3b4d2230`, 1 `276f4431`,
2 `10942edc` (the titles unchanged since L-1).

- `emberdeep/0.jpg` (538.6 KB): Emberdeep's title 3.6 s in: the EMBERDEEP logo, "WANDERER · THE EMBERBOUND
  SWORDSMAN", the hero on his teal rune circle between braziers, NEW GAME / CHARACTER / PROVING GROUNDS / GALLERY /
  SETTINGS (NEW GAME over his feet), the key line, the faint version and stamp line (`87BF646-DIRTY` here).
- `emberdeep/1.jpg` (614.5 KB): `molten-throne` at 20 s: the Cinder King whole at the left (crown, red cape, his
  outline), his flaming sweep crossing the floor to the right, where the Wanderer uppercuts a husk (both solid), the
  throne and its crowned banner top right, rune circles on the floor.
- `emberdeep/2.jpg` (583.5 KB): `proving-grounds` at 15 s: the hero in the middle of his Frost Nova, a ring of ice
  spikes round him and the small foes of the pack, embers and a burning brazier, stone blocks, a husk coming in at the
  right edge.
- `my-3d2dge/0.jpg` (544.8 KB): the play file's title: the same scene with EVERY PAGE and TO CHECK · 31 LEFT in its
  seven-entry menu (the hero above NEW GAME).
- `my-3d2dge/1.jpg` (421.6 KB): the Hall of the Road (`#museum`, the HUD hidden): the lit museum room, its plinths and
  cases (ISO, SCARFRUNNER · MADE BEFORE THE ENGINE, YOU ARE HERE), the bookcase, candelabra and a banner, the hero on the
  red rug beside Wren, CURATOR; nothing of the HUD.
- `my-3d2dge/2.jpg` (749.0 KB): `codex` at 5 s: depth 9's clockwork floor, the Codex in flight (quill and pages) over a
  red attack telegraph, slimes and swordsmen fighting at the left, the lamp-bearer, gears, the clock well's edge.

None is a loading, blank, error or debug screen; no two alike (mean differences 35.1 to 79.9 levels); nothing over
the play frames but the game's own (the hall's plaques and the curator's name; the scenes under `?noui` with nothing).

#### What is left

- **Before L-2, a version of its own (Emberdeep):** the play file's title in zh-XC at 1280 x 720 (`titleMenu`,
  `src/emberdeep/90-scenes.js`: seven entries from a three-row key line reach the subtitle). Until it lands, `--check`
  fails one check (`play-lang`). Then rerun `node tools/ed-lang-test.mjs <the play file> --screens title`.
- Land L-1: rebase onto main (F to K), renumber D169 to D173, `node tools/version.mjs <minor>`, the lines above,
  rebuild, `npm run test:changed` (19 suites), push, squash merge, the full `npm test`.
- L-2 (patch, Docs): on main after the merge and the title's fix, `node tools/build.mjs && node tools/package.mjs
  --check` (clean tree: the clean stamp; the package lands in `examples/PACKAGE` only if every check passes), read the
  six covers again and choose the seconds anew where F to K changed the clips (GAMES `at`; the probe
  `scratch/l2fix/probe.mjs` takes a clip at several seconds as the covers do), paste
  the checker's online notes into the plan's Part L, Progress and status "waiting for the owner", and the one-line ask
  for Part M with its question (the early Emberdeep on the wall). Nothing is published: `pnpm ingest` is the owner's.
- If K's card or F's moments change Emberdeep's head (modes, `hub:moment`), the harness plan in `--check` follows the
  head by itself; `catalogue-test`'s PAGES entry (Emberdeep's session tags) is K's/F's to update, and the package mode
  reads the same entry.


## The title's room in taller letters (a translation fix, parked)

Branch `claude/title-room` (`016e9351`). Done and verified, parked by the owner's rule that translation work comes last: it lands with the other language fixes, just before L-2.


Worktree `.claude/worktrees/fix-title`, branch `claude/title-room`, on main v0.149.0
(f9af7458). Not committed, no version taken (the next free patch number, e.g. 0.149.1, is the lander's). Two rounds:
the first fix, then a verifier's findings and the second round below (round 2 replaces what round 1 said where they
differ).

#### The bug

The play file in `?lang=zh-XC` at 1280 x 720 (the game 427 x 240): its title has 7 items, rows of 18 px in the device's
taller letters, so the menu ran up from the legend to y 41, over the subtitle (y 34 to 50). On main, in zh-XC and
ar-XB, the play file's menu runs over the head at most sizes once it has a save, and the logo's depth rows run into the
subtitle at every size (where the letters are taller `E.font.title` draws the logo's pixel letters 8 px lower at scale 3,
11 at scale 4). English runs over the head too where the play file has a save on a short phone (568 x 320 and 454 x 320
on its side: 5 px under CONTINUE; 320 x 454 upright: the logo under the buttons).

#### What changed (as it stands after round 2)

- `src/emberdeep/90-scenes.js`
  - `titleHead(wrap, small)` (new): the title's head as drawn and measured. The logo drawn `UI_px({ scale })` higher
    where the letters are taller, clear of the subtitle (its ink a pixel under English's at scale 3, two at scale 4:
    UI_px is about what the letters sink, not exactly; said so in the comment). The subtitle wrapped to `wrap` (W - 8:
    one row wherever it fits, so English draws the same). `w`: the width the head takes round the middle (the logo's
    depth and outline, the line's shadow). `foot`: the logo's capitals and depth, or the subtitle's rows
    (`E.font.height`) plus its shadow, plus a row where the device draws the letters (Arabic's hang a pixel under
    their row: round 1 reckoned it a row short). `small`: the short screen's head (scale 3, the line at 34).
  - `titleMenu(n)`: the menu starts under `titleHead().foot`: exactly at it in the pixel font (English: exact; main's
    own layouts kept), 2 px under it where the device draws the letters (reckoned, not measured). Where its rows won't
    fit under the head: the gaps close to a pixel; then, but under a finger, the rows shrink no shorter than their words
    (`UI_bh(11)`); then two columns either side of the hero. **Rows a finger tall (touch, upright or on its side) never
    shrink** (round 2): on its side, where two columns of them won't fit under the head, they stand either side of the
    head from the frame's top (columns at `cx ± max(76, head w + 8)/2`, a notch's inset clear; the head's small form
    and the subtitle wrapped to the room between them where it must). Last resort, where nothing fits: two columns as
    tight as they go, a finger's rows standing over the head (main's behaviour); reached only on a squarish phone on its
    side with big pixels (454 x 320 at 3x: the game 341 x 240, no room beside the logo), not on any size the suites play
    nor the standard's phones at their own pixel ratios.
  - the title's draw takes the logo, the subtitle, their places and the band from the menu's head (`M.hd`); the dark
    band behind the head is as deep as the head (`max(64 + top, foot + 3)`: 64 in English as before).
- `src/emberdeep/DESIGN.md` (round 2): its touch paragraph's line on the title on its side now says the columns stand
  either side of the head where they won't fit under it, and that finger rows never shrink to fit.
- `tools/ed-lang-test.mjs`
  - Part L's cover rule (8953e343's hunk, applied as is): a text in no panel is flagged where a control its own overlay
    draws after it covers part of it (a title's button over its subtitle).
  - the play file's title, `play-title`: where the page walked is examples/emberdeep.html and index.html is built, each
    language and size opens index.html on a page of its own and reads its title **with a save** (round 2: CONTINUE too,
    its longest menu: 9 items on a phone). `--screens play-title` asked for anywhere else now fails with what it needs
    (round 1 ran nothing and said "all passed: 0 screens").
  - two title checks (round 2), on `title` and `play-title`: the logo's capitals, outline and depth (their rows: the
    record keeps each title's scale) clear of the line under it; and on a touch screen every button at least 44 CSS px
    each way (docs/CONTROLS-TOUCH.md rule 9; `rec.css`, CSS px a game pixel, and `rec.touchy` added to the record).

#### Round 2: the verifier's findings, each

1. REAL, fixed: on a phone on its side the play file's 9 items in zh-XC / ar-XB were shrunk to 24-28 game px rows
   (37.3 to 40.5 CSS px) on 844x390@3, 667x375@2, 568x320@2, 740x360@4. Now the rows stay a finger tall and, where two
   columns won't fit under the head, stand either side of it. Measured: every touch title of 288 (both pages, 18 phone
   and tablet sizes, en, en-XA, zh-XC, ar-XB, with and without a save) has every button at least 44.0 CSS px. The round
   1 tightening would also have shrunk an upright phone's rows (one column first, rows to their words): 320 x 454 at 2x
   would have had 37 px rows; it now goes to two columns of finger rows. No deviation to log: rule 9 and 10 hold.
2. MINOR, fixed: English moved at 740x360@4 with a save (main 0 px clear). The clearance is now 0 in the pixel font
   (its foot is exact), so main's layout stands: 132 of 144 English and en-XA phone titles and 56 of 56 desktop ones the
   same text for text and box for box as main; the 12 that moved all ran over the head on main (the play file with a save
   at 454x320@2, 480x320@2, 568x320@2 and 454x320@3 on its side, and at 320x454@2 upright, with and without a save).
3. MINOR, fixed in the words: the logo's ink is 1 px lower than English at scale 3 and 2 px at scale 4 (UI_px is about
   what the letters sink; exact would need the engine's ascent, which E.font does not give). The comment, these notes and
   the changelog line no longer say it keeps its English place.
4. MINOR, fixed: the foot now counts a row more where the device draws the letters; zh-XC and ar-XB menus under the head
   sit at least 2 px clear of the real ink at every size (desktop 112 titles: least 2; phones, under the head: least 2).
5. NIT (tests), fixed: the logo check fails main's play file in zh-XC and ar-XB at all three of the suite's sizes
   (`ed-lang-test.mjs check-output/main/index.html --screens title`: 7 failures, the logo over the line under it at
   desktop, upright and side in both, plus Part L's cover rule at zh-XC desktop); `--screens play-title` on another
   page fails with "the play file's title is read where the page walked is examples/emberdeep.html and index.html is
   built". The finger check proved itself by a copy with its bar raised to 46: it flagged the side title's 45.0 CSS px
   rows (a game pixel 1.67) and passed the desktop.
6. PRE-EXISTING, left: the Arabic legend's rows and the Arabic subtitle's ink vary from load to load; an Arabic label's
   ink hangs 1 px under its 17 px button on main as here (desktop rows in ar-XB are 17 on main too: UI_bh(13) = 17).
   Which labels it shows on varies with the load.

#### CHANGELOG lines (for the section the lander opens)

**Emberdeep**
- The title's menu stays under its head in every language: the subtitle reckoned in the language's font, the menu's rows
  closing up where they won't fit over the legend, then (with a mouse) no taller than their words, then in two columns
  either side of the hero (the play file's seven items in Chinese or Arabic ran over the subtitle at a laptop's size).
  Rows a finger tall never shrink: on a phone on its side, where two columns won't fit under the head (the play file's
  nine with a save, in Chinese or Arabic), they stand either side of it. The logo drawn higher where the letters are
  taller, clear of the subtitle. English draws as it did wherever its menu cleared the head.

**Tools**
- ed-lang-test: a text in no panel under a control its own overlay draws after it is a problem (a title's button over
  its subtitle: Part L's rule); the play file's title is a screen of its own, `play-title`, read with a save (its longest
  menu); on both titles the logo's letters keep clear of the line under it and, on a touch screen, every button is 44
  CSS px or more (CONTROLS-TOUCH rule 9); `--screens play-title` where it can't be read fails.

#### Results (round 2)

Probe: `scratch/fix-title2/probe3.mjs` (the verifier's probe2 with more sizes and a
finger measure: each title drawn once more onto a blank canvas, text by text, for the real ink), analysis `analyze3.mjs`.
main = main's built pages (v0.149.0, sha1 checked), after = this worktree.
- Phones and tablets (`fix-title2/phones/`, `phones.log`): both pages x 18 sizes (390x844@3 and 844x390@3,
  667x375@2, 568x320@2, 740x360@4, 932x430@3, 375x667@2, 320x568@2, 360x740@4, 1024x768@2 and 768x1024@2, 454x320@2 and
  320x454@2, 640x360@3 and 360x640@3, 430x932@3, 480x320@2, 454x320@3) x 4 languages x save or none = 288 titles.
  - a button under 44 CSS px: main 0, after 0 (smallest 44.0).
  - the head's ink under a button, or buttons over each other or off the screen: main 156 titles, after 5, all at
    454x320@3 (the last resort above: 4 in the play file, ar-XB / zh-XC / en-XA with a save and ar-XB without; 1 in
    Emberdeep's page, ar-XB with a save). Main ran over the head there too, worse (a button off the top).
  - beside the head: 14 titles (the play file with a save in zh-XC and ar-XB at 844x390, 667x375, 568x320, 740x360,
    454x320@2, 480x320, 640x360), rows 44-45 CSS px, gaps of 4; e.g. `phones/after/play-side-zh-XC-save.png`,
    `play-se2side-zh-XC-save.png` (the subtitle in two rows between the columns), `play-s9side-ar-XB-save.png`.
  - English and en-XA: 132 of 144 the same as main (all 12 that moved ran over the head on main), including
    740x360@4 with a save (MINOR 2): menu at 56, the subtitle's ink foot 56, rows 33/37 as main.
- Desktop (`fix-title2/desk/`, `desk.log`): both pages x 1280x720, 1600x900, 2100x900, 1200x900, 1920x1080, 1024x600,
  800x450 x 4 languages x save or none = 112: main 56 titles with the head under a button or the logo into the
  subtitle, after 0; English and en-XA 56 of 56 the same as main; zh-XC and ar-XB at least 2 px clear of the ink.
- No page errors in any of the 400.

Commands:
- `nice -n 19 node tools/build.mjs`: built; run twice, index.html and examples/emberdeep.html byte for byte the same;
  only those two built files differ from main.
- `node tools/ed-syntax.mjs --all`: ok, 51 files. `node tools/ed-words.mjs --strict --ids`: ok.
- the language suite on main's play file with the new checks: FAILED 7 (as in 5 above), 47 s.
- the suites test-run chose: see "Suites (round 2)" below.

#### Suites (round 2)

The suites `test-run --list` chooses for 90-scenes.js and ed-lang-test.mjs, all of them, nice, in three lanes at once
(the machine's load 6 to 12), ed-hub alone after; logs in `scratch/fix-title2/suites/`:
- version, syntax, doctrine, map, ed-words: ok (0 to 1 s each; doctrine and map again after the DESIGN.md edit: ok)
- ed-lang: exit 0 in 283 s: all passed, 333 screens in en-XA, zh-XC, ar-XB (play-title with a save among them; the new
  title checks on all 18 title screens)
- ed-controls 172 s (8 scenarios), ed-codex 38 s (5), ed-character 108 s (wanderer, codex, dan), new-character 52 s,
  ed-tune 5 s, ed-scenes 15 s, ed-reel 238 s, ed-clips 45 s (41 checks), determinism 29 s, replay 129 s, labs 221 s
  (190 links; the play file's 10 pages letter for letter, 124 routes), quarter 86 s, catalogue 2 s, hub 97 s (13),
  ed-hub 87 s, ed-attract 987 s (all 77 passed, "9.5 s idle on the title starts nothing, 10.5 s the first clip"): all
  exit 0.
- the language suite on main's play file with the new checks (`fix-title2/lang-main-play.log`; main's page copied into
  check-output for it, since removed): FAILED 7, as in finding 5.
- the final build after every edit: index.html and examples/emberdeep.html byte for byte the builds the suites ran.

#### Left as it was (seen, not in this brief)

- Where one column only just fits under the head (zh-XC/ar-XB at 1920x1080 in the play file with a save, gaps of 2),
  the hero, who stands just above the menu, is behind the logo and the subtitle; English's own TV play file with a save
  already has his head behind the subtitle, so a rule giving him room would move English: not done.
- On a phone held upright the play file's 8 or 9 rows stand so low that the camera's reach (±150) can't lift the hero
  above them: he is behind the first button, on main as here.
- Two columns are filled left column first in Arabic too (as the phone on its side always has).
- 454 x 320 at 3x on its side (a game 341 wide): nothing fits a finger's rows clear of the head; they stand over it as on
  main. Pages or a third column would do it; not built for a size no suite plays and no phone of the standard has.


