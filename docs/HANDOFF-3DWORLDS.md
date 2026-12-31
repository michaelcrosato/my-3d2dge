# Handoff: the 3D engine gets a repository of its own

> **Status (2026-12-31): a plan. Nothing is built or moved yet.** Written against my-3d2dge `4bfcbb59` (v0.186.0) and revised
> after two audits ([The audits](#the-audits)). Three pull requests: one here, one in my-3dworlds, one here. The first and the
> last wait until whoever is at work in this repository has merged.

## What the owner asked

> I am looking to separate my-3d2dge-3d.js from my-3d2dge if possible, and put it https://github.com/michaelcrosato/my-3dworlds,
> along with my-3d2dge-3d-action.html, and my-3d2dge-3d-shooter.html. (2026-12-31)

And then: a detailed plan, audited by two outside models whose findings are checked before they count, and planning only
for now, because another agent is at work in my-3d2dge.

## Where it ends

- **my-3dworlds** has the 3D engine, its two games, three.js, Rapier, and their tests and manual. It runs on one file
  from here, the built `my-3d2dge.js`, which it keeps as a pinned copy and updates when it chooses.
- **my-3d2dge** has no 3D file. The 2D engine, Emberdeep and the 2D shooter play as before. The play file goes from 13.8 to
  10.0 MB.
- 3D depends on 2D. Nothing in 2D depends on 3D.

## What is known

Each of these was tried on 2026-12-31 in scratch copies of `4bfcbb59`.

| What | How it was tried |
|---|---|
| Nothing here needs the 3D engine | A copy of this repository without any 3D file, its build changed in eight lines. `dist/my-3d2dge.js`, the 2D shooter's page and `API-INDEX.md` came out byte for byte the same. Emberdeep's page differs only in its list of kits. |
| The tests agree, as far as they were run | 24 of the 62 suites were run on that copy, among them those that open the play file's other pages. Eight failed, each because it names a 3D file or page: version, quick, map, contract (1 check of 415, a path in `API.md`), modules, labs, assets, quarter. The other 38 were not run. |
| The 3D side needs one file from here | A folder with only the 3D files, the two libraries and `dist/my-3d2dge.js` passed the whole of `tools/kit3d-test.mjs`, on WebGL 2 and WebGPU. |
| Its pages can be built from that one file | Both games, built from it by a trial script, opened from a disk in Chromium, Firefox and WebKit with no error. They gave the same proof hashes as today's kits (action `e5789dee`, shooter `ec689003`). They are 5.5 and 5.7 MB; today's are 5.4 and 5.6. |
| Old addresses do no harm | Without the 3D pages, `?play=3d-action`, `?play=3d` and `?play=3d#shooter` open the list and say that the file has no such page. `#at/kits/3d_action` and `#3d-action` open the title. No errors. |
| The Workshop needs no new layout | Looked at without its 3D door in all three views: a lantern over an open stretch of wall. |
| A recorded 3D session replays | A short session of the action game, replayed with `tools/replay.mjs`: 80 of 80 frames, the same hash. |
| The boundary is small | The 3D engine uses 23 public names of the 2D engine and three private ones. Its games write one private field that has a public way already ([The contract](#the-contract)). |
| The two already change apart | 135 commits touched the 3D engine since 1 December, and 127 of them only changed its version number. |

## Decisions

1. **The engine and both games move together.** The games are the engine's tests: its proof runs, phone checks and pictures
   all play them.
2. **my-3dworlds takes the one built file, `dist/my-3d2dge.js`, pinned by commit and checksum**, as three.js and Rapier are
   pinned today. It is what builders are handed and what the 3D manual names. A new version costs git about 48 KB (measured
   over 461 of them). Not the 2D sources: that would be a second build of the 2D engine to keep. Not a submodule: a whole
   clone for one file. Not npm: nothing is published there. Not a fork: new moves of the figure reach 3D through this file.
3. **Every change to the 3D code happens here, before the move,** under the tests that already hold it. The move itself then
   changes no code.
4. **Copy first, rename second,** in two commits. If a proof changes, there is one possible cause.
5. **New names:** `engine/my-3dworlds.js`, `dist/my-3dworlds.js`, `dist/my-3dworlds-action.html`,
   `dist/my-3dworlds-shooter.html`. `my-3d2dge.js` beside `my-3d2dge-3d.js` is easy to mix up. `E.World3D` keeps its name,
   because every 3D game and manual uses it.
6. **Its own version, from 1.0.0.** The 2D engine is at 0.186, so nobody takes one number for the other.
   `vendor/my-3d2dge/VERSION.json` says which 2D build it runs on.
7. **A fresh history.** The old commits cite pull requests by number, and GitHub would link those to the wrong ones in a new
   repository. Most of them only change a version number. The new README names the last commit here that had the files.
8. **Tools are copied and cut down, not shared.** A shared package would be a third thing to keep.
9. **Public names only across the boundary.** The rule here is that games and modules use only the public API, and the 3D engine
   becomes one of them.
10. **No stub is left for the old file.** The README, the card, the guide and the index say where 3D is.
11. **The 3D door in Emberhold's Workshop goes.** It opened a page that the play file will no longer carry.
12. **No scheduled run tries the newest 2D engine.** To try one, move the pin on a branch and let Tests run.

## The steps

### Before starting

- **Steps 1 and 3** need this repository free: no open pull request, no branch at work, and main's last merge tested green
  (`gh pr list`, `git ls-remote --heads origin`, `gh run list -w tests.yml --branch main --limit 3`).
- **Step 2** can be prepared on a branch while step 1 waits. It is merged after step 1.
- **This page gives names, not line numbers**, since other work lands first. Repeat the inventory at the commit you start
  from. Whatever it finds that this page does not name gets a decision before it is touched:
  ```
  rg -n -i --hidden 'my-3d2dge-3d|World3D|starter3d|three-0\.182|rapier|kit3d|vendor-3d|ENGINE-3D|action3d|look3d|door3d|touchColumns|3d[-_ ](action|shooter|engine|kit|world|starter)' . --glob '!.git/' --glob '!docs/HANDOFF-*'
  ```
  Some of its answers stay for good: `CHANGELOG.md`, `tools/check.mjs` (it serves any page that loads modules),
  `tools/moves/friends.mjs`, and Kenney's "3D kits" in `tools/asset-fetch.mjs` and `docs/ASSET-IMPORT.md`.

### Step 1: my-3d2dge gets ready

One pull request here. A player sees no difference.

1. **Three public names in the 2D engine**, each with a doc comment. The 3D engine here uses them at once.
   - `E.advise`, in place of `E._advise` (section 1c).
   - `rig.hairPts`, a getter on `E.Humanoid` for `_hairPts`: the long hair's points, as `rig.capeL` is the cape's. It gives the
     live points, not copies: the 3D engine moves them for a frame and puts them back.
   - `rig.eyeTurn`, a getter and a setter for `_cheat`: how far `draw()` last turned the figure toward the camera. Whoever draws
     the body himself sets it to 0.

   `tools/figure-same.mjs` reads both `_hairPts` and `hairPts`, so it would call two equal figures different (tried: 40 false
   differences). It reads `rig.hairPts || rig._hairPts` instead (tried: the same, bit for bit).
2. **The 3D games stop writing a private field.** `00-shell.js`, `10-action.js` and `30-shooter.js` each set `g._c = null` once. The
   public way is `E.px.reset(g)`. (Tried, with point 1: the whole 3D test passes on both backends, and both hashes are unchanged.)
3. **The contract check** in `tools/contract-test.mjs`: the parts that only 3D uses ([The contract](#the-contract)) are there and do what
   they are for. Its message says that my-3dworlds needs them, so the next clean-up here does not take them for dead code. The
   check of `GPUShaderStage` needs a context whose `window` is itself; the suite's usual one has none.
4. **The 2D checks that only the 3D test makes today.** Part 4 of `kit3d-test` is the one place that holds these parts of the 2D
   engine: five and ten touch buttons in two columns right of the middle, the Shell's notices clear of them on four phones
   held either way, and a notice of six lines, with a card up and without one. Give `tools/phone-test.mjs` a fixture page with
   five and with ten buttons (`touchButtons(list, { layout: upright ? 'grid' : 'row' })`).
   - Its own `bands` does the measuring (tried on the trial page: five buttons are clear at all eight sizes). With ten it has to allow
     what `kit3d-test`'s copy allows: a card under the other notices, and a tip that reaches past the top.
   - It asks for exactly five and ten buttons, so that a lost one fails.
   - The fixture goes on the `phone` suite's list in `tools/test-run.mjs`, or a change to it alone tests nothing.

   A trial page of 20 lines passed `kit3d-test`'s checks unchanged.
5. **`tests.yml` empties `dist/` and `examples/` before it builds,** as `built.yml` does. Without this, step 3 goes wrong in silence
   ([Traps](#traps), 1 and 2). It belongs in the workflow, not in the runner: on a person's machine `examples/PACKAGE/` may hold a
   hand-in that git does not know. (Tried: the runner does not take the emptied folders for a change.)
6. **`docs/CONTROLS.md`** names the 3D starter's `touchColumns` as the way to lay out four or more buttons. Point it to the fixture.

**Done when:** Tests is green, and both proof hashes are what they were. `rg '_advise|_hairPts|_cheat|g\._c\b' engine/my-3d2dge-3d.js src/starter3d`
finds nothing. The new checks fail when they should: with a `hairPts` that gives copies, with no setter for `eyeTurn`, and with
the fixture's buttons left in a row on an upright phone.
**Undo:** revert it.

### Step 2: my-3dworlds stands on its own

One pull request in my-3dworlds. Nothing here changes.

1. **Copy** the files of [What moves](#what-moves) from one commit with `git archive`, under their old names. Only the 2D engine's file
   goes straight to its new place in `vendor/my-3d2dge/`: in `dist/` the first build would delete it. Take the commit once its
   "Built files" run is done ([Traps](#traps), 3). **From here until step 3 is merged, the 3D files here are frozen.**
2. **Bring the tools** ([Tools](#tools)), pointed at the old names. A `package.json` of its own, with Playwright and terser at the versions
   here and a lock file made anew. And what every checkout here has: `.gitignore`, `.gitattributes`, `.ignore`,
   `.claude/settings.json` (no edits to `dist/` and `vendor/`) and the cloud sessions' hook, with the names in them changed.
3. **Prove it:** the whole 3D test, on WebGL 2 and WebGPU. Both games give the same proof hash as the kits here *at the same
   commit*. (The hashes above are `4bfcbb59`'s. A change to the figure or its moves may change them.)
4. **Rename** in a second commit, and prove it again. The old names also stand in:
   - the 3D engine's header (its first line, the address, the paths under "Host it") and its error messages (`my-3D2dge 3D:`)
   - the page template: its comment, two labels, its directives, and the script that finds the manual by `inlined from
     engine/my-3d2dge-3d.js`
   - the build's two patterns that find a page's words (`@inline-module (src\/starter3d)`, `@inline-esm engine\/my-3d2dge-3d\.js`),
     `lines.mjs`, and the page test's patterns for a file's name and the manual's first line

   The 3D manual also names `API.md`, `docs/ASSETS.md` and `docs/LANGUAGES.md`, which stay here. They get their repository's name. The
   ids of the games' words (`starter3d.*`) stay as they are.
5. **Write the papers:** `README.md` (what it is, the two games to play, what to hand an AI model, where the older history is),
   `CLAUDE.md` with `AGENTS.md` as a link to it, `CHANGELOG.md` with 1.0.0, `LICENSE`, and `docs/ENGINE.md` from
   `docs/ENGINE-3D.md`. `CLAUDE.md` says: edit sources, never `dist/`; never edit `vendor/`; a change to the 2D engine is made in
   my-3d2dge and reaches here by a new pin; how to move the pin ([Afterwards](#afterwards)); a green Tests run before a merge.
6. **Set up GitHub's side.** (Looked up on 2026-12-31: Actions is on there, with the same token rights as here.)
   - `tests.yml`, for pull requests, pushes to main and by hand. One job is enough: `npm ci`, Playwright's Chromium, `npm test`. It
     refuses a pull request that carries a built file, as here.
   - `built.yml`, as here, for `dist/` alone. The pages have to be downloadable, because people open them by a double-click.

**Done when,** before the merge: Tests is green with both backends run; both pages, built where you are, open from the disk in
Chromium, Firefox and WebKit; somebody has looked at the pictures of both games, as cards and as puppets. After the merge: GitHub has
committed `dist/`, and both pages, downloaded from there, open by a double-click.
**Undo:** nothing outside my-3dworlds has changed.

### Step 3: 3D leaves my-3d2dge

One pull request here, once step 2 is merged.

1. **Prove the freeze:** `git diff <step 2's commit> origin/main -- <what moved, but for the 2D engine's file>` shows version numbers at
   most. Compare the tools that were copied in the same way. Anything else goes to my-3dworlds first.
2. **Remove** what moved, but not what was only copied: `LICENSE` and `dist/my-3d2dge.js` stay. Do not delete built files either: the
   pull request would be refused, and GitHub's own build removes the 3D ones after the merge.
3. **Change** the files of [What changes here](#what-changes-here).
4. **Prove it on the other side before the merge.** In a checkout of my-3dworlds: `node tools/vendor.mjs --engine <this branch's own
   dist/my-3d2dge.js>`, build, and the whole test. Commit nothing of it.
5. **Look at the Workshop** in all three views.

**Done when:** Tests is green (a change to the build picks every suite, three of them in their short form). The inventory finds only
pointers to my-3dworlds and what stays for good. `dist/my-3d2dge.js` differs from before only in its manual and its comments. After
the merge, "Built files of ..." has removed the three built 3D files, and Tests is green on that commit. No run starts there by
itself, since GitHub's own push starts none: `gh workflow run tests.yml --ref main`.
**Undo:** `git revert` brings every file back, and GitHub builds the pages again.

### Afterwards

- **Moving the pin,** whenever my-3dworlds wants something new from the 2D engine. Nothing waits for it. On a branch there:
  `node tools/vendor.mjs --engine <commit>`, build, test. Compare both proof hashes with the ones before: a difference needs a
  reason in the 2D engine's changes. Play both games for a minute, since the proof scripts its own controls, and look at the
  pictures.
- **The points under [For the owner](#for-the-owner).**
- **This page goes** when all of it is done. What an agent in my-3dworlds needs from it is by then in that repository's
  `docs/ENGINE.md`.

## File by file

### What moves

| Here | In my-3dworlds, after the rename |
|---|---|
| `engine/my-3d2dge-3d.js` | `engine/my-3dworlds.js` |
| `src/starter3d/` (four parts, each with its `.lines.json`) | `src/games/`, the same file names |
| `src/starter3d.template.html` | `src/game.template.html` |
| `src/assets/sets/action3d.js` | `src/assets/action3d.js` |
| `vendor/three-0.182.0/`, `vendor/rapier3d-simd-compat-0.19.3/` | the same |
| `dist/my-3d2dge.js` and `LICENSE`, copies | `vendor/my-3d2dge/`, with a `VERSION.json` |
| `docs/ENGINE-3D.md` | `docs/ENGINE.md` |
| `tools/kit3d-test.mjs`, `tools/vendor-3d.mjs` | [Tools](#tools) |

About 6,800 lines and 3.3 MB of libraries.

### Tools

| In my-3dworlds | From here | What changes |
|---|---|---|
| `tools/build.mjs` | the parts of `tools/build.mjs` that a 3D page uses: `packImportmap`, `LIB_LOADER`, `withSections`, and the directives `@boot`, `@lines`, `@inline`, `@inline-raw`, `@inline-with`, `@inline-esm`, `@inline-module`, `@pack-importmap` | It empties `dist/` first. `minify` comes straight from terser. The 2D engine is the pinned file, without a list of modules: it has all four. Its manual is cut off before it is minified, or each page carries the card twice; a line with its name, version, address and licence stays. The card for `@inline-raw` is taken from that manual, from `# my-3D2dge API card` to `# my-3D2dge guide`, and the build fails unless each stands there once. Every `</script` in what is put into a page is escaped, in the card too. The boot splash is `E.bootSplash`, run from the pinned file in `node:vm`. A page carries the 2D engine's licence text beside the two libraries'. |
| `tools/lines.mjs` | the same | It loads the engine from the pinned file, not through `engine-lib.mjs`. It fails when it finds no 3D settings; today it gives none without a word. The functions for the Labs list go. |
| `tools/vendor.mjs` | `tools/vendor-3d.mjs` | It also fetches the 2D engine. `--engine <commit>` takes `dist/my-3d2dge.js` and `LICENSE` from `raw.githubusercontent.com/michaelcrosato/my-3d2dge/<the full commit>/` (tried: the same bytes), never by a branch's name; `--engine <file>` takes a build of your own. It looks for the contract's `E` names in it and writes the commit, version, sizes and sha256 to `VERSION.json`. `--check` needs no network. |
| `tools/test-3d.mjs` | `tools/kit3d-test.mjs` | Paths. Its own two page addresses in place of `tools/routes.json`. `decodePNG` comes from a small file cut out of `tools/asset-lib.mjs`. The quick start's test takes the script tags from the manual, not its own. It fails when WebGPU was left out; today it only notes it, and GitHub's log does not show the note. The Shell's notices stay behind: they test the 2D engine, through its private parts, and step 1 has them. |
| `tools/test-pages.mjs` | the 3D half of `tools/kits-test.mjs` | Each page from the disk, asking for nothing else, with WebGPU's names deleted as in Firefox on Linux; its title, its manual, its proof run twice, and the three test languages. The action page has its barrel's set, whose absence the game hides. `--browsers chromium,firefox,webkit`; GitHub runs Chromium. |
| `tools/check.mjs`, `tools/replay.mjs`, `tools/browser.mjs` | the same | Nothing. Each stands alone. |
| `tools/version.mjs` | the same | Its own list of places. |
| `tools/quick-check.mjs` | new and short | No binary files. Every path the docs name is there. None of the four private names of step 1 in `engine/` or `src/`. |

`npm test` builds, then runs the version, vendor and quick checks, `test-pages` and `test-3d`: about ten minutes on GitHub.
`tools/filmstrip.mjs` stays behind: it films the 2D canvas alone, so a 3D page shows only its HUD.

### What changes here

| File | Change |
|---|---|
| `tools/build.mjs` | Out: the 3D slices and kits, `dist/my-3d2dge-3d.js`, the minified 3D engine, `packImportmap`, `LIB_LOADER`, `@inline-esm`, `@inline-module`, `@pack-importmap`. The play file's description and introduction no longer say "in 2D and 3D", nor the 2D kit's header "both engines". |
| `tools/version.mjs`, `package.json` | The 3D engine leaves the list of places and `files`. |
| `tools/lines.mjs` | `engine3dLines`, the `threeD` option and `--3d` go. |
| `tools/test-run.mjs` | The `kit3d` suite goes, with the 3D paths of `kits`, `assets`, `labs` and `catalogue`, `NOT_EVERYTHING`'s entry, and the 3D halves of `carriers` and `inliners`. |
| `tools/kits-test.mjs`, `tools/kits-node-test.mjs`, `tools/phone-test.mjs` | The 3D branches and comments go. |
| `tools/labs-test.mjs` | Its second page for "each page keeps its own settings" becomes Emberdeep's. The old 3D addresses now have to open the list with its message. |
| `tools/quarter-test.mjs` | `door3d` and the 3D kits' places go. With one kit left nothing is folded, so both parts that open a folded kit go too (`#at/<kit>`, and the translated panels), or get a second prototype to fold. Two counts ask for more than four: the Workshop has three panels then, and four uses. Nothing else in the suite fails (run). |
| `tools/assets-test.mjs`, `tools/catalogue-test.mjs` | `action3d` goes from the list of cut sets. A reason no longer names the 3D starter. |
| `tools/routes.json`, `tools/play.mjs` | The two kit addresses, and the words about three.js, Rapier and the 3D editions. |
| `tools/api-index.mjs`, `tools/quick-check.mjs` | "Real 3D is not here" points to my-3dworlds. So does the note by `E.World3D`. |
| `src/labs.json`, `src/labs.template.html` | The two entries, the section's sentence on 3D, and both signposts for AI models. |
| `src/emberdeep/57-quarter.js`, its `.lines.json`, `src/emberdeep/DESIGN.md` | The door's drawing, its slot, and the split of kits into 2D and 3D. Folding stays: prototypes past the one spare place use it. The note on `quarter.panel.in` takes another example. |
| `engine/my-3d2dge.js` | Comments only: those that name the 3D engine's file say my-3dworlds. `GPUShaderStage`'s stand-in stays, with its reason. |
| `README.md`, `CLAUDE.md`, `API.md`, `AI_GUIDE.md` | Where 3D is said to be. The guide's four recipes on the 3D engine stay, since it still runs on this one. They say where it is, and name its files by their new repository ([Traps](#traps), 7). |
| `docs/CONTROLS.md` | The rows with the two 3D games' controls go to my-3dworlds, with the sentence on the 3D shooter and the one on `kit3d-test`. |
| `docs/ASSETS.md`, `docs/ASSET-IMPORT.md`, `docs/LANGUAGES.md`, `docs/CONTROLS-TOUCH.md`, `docs/CONTROLS-PLAYBOOK.md`, `docs/HANDOFF-OWNER.md`, `.ignore` | A sentence or two each. |

## The contract

What my-3dworlds takes from `my-3d2dge.js`.

**Only 3D uses these.** Nothing here would miss them, so they look like dead code. The check of step 1 holds them:

- `E.shapeMesh`, `E.materialTile`, and `E.advise` (new)
- `rig.hairPts` and `rig.eyeTurn` (new)
- a clear canvas with `bg: null` (`game.screen.clear`)
- a view of its own named `card`, `new E.View('card', ...)`, handed to `rig.draw`: section 36 gives two bodies in one picture the room that such
  a card has
- `window.GPUShaderStage` where the browser has none: three.js r182 stops without it

**The rest are public names that games here use too.** This is the 3D engine's own list, for whoever changes one. Its two games use more of
the public API, as any game does. What holds all of it is that the pin only moves with the 3D tests green.

- **`E`, the engine:** `Game Input TAU View angDiff approach approachAng clamp ease font hash2 hex lang lerp noise2 session shade shapeBox tex
  tones warn`
- **`E`, its build:** `bootSplash`, `lang.engineLines()`
- **A figure:** `C J capeL capeR draw facing o spin sq trail update x y z`. The cape's and the trail's points are moved for a frame and put
  back, like the hair's
- **The game:** `H W alpha baseView headless hitstop hook input particles paused real screen settings shaking view yaw zoom`
- **Its screen:** `H OX OY S W canvas clear dpr`. **Its input:** `aimSource consumeAll down lastDevice look mouse move padAim release`. **Its
  particles:** `draw ground list`; the 3D engine sets `ground`, puts a `draw` of its own over theirs and keeps two fields on them.
  **The renderer:** `overlay viewport`

## Traps

1. **A pull request here cannot delete a built file, so its tests still see the old ones.** The runner builds without emptying the
   folders. `kits-test` lists `dist/kits/`, so with its 3D branches gone it would take the old 3D pages for 2D kits and fail.
2. **The other half of it is silent.** While `dist/my-3d2dge-3d.js` still lies there, a doc that names it passes. After the merge
   GitHub's build deletes it, and the next pull request fails in someone else's hands. Step 1 closes both.
3. **`dist/` on main is right only once the "Built files" run of the last merge is done.** That run pushes a "Built files of ..." commit,
   or says that main has them already, as after `4bfcbb59`. Copy and pin only after it.
4. **A proof hash is not a constant.** Compare with the same commit's kits, never with a number from a page.
5. **52in1 puts its own three.js and Rapier under the games it serves:** 0.188.0 and 0.21.0 on 2026-12-31, where the pins are 0.182.0 and
   0.19.3. That matters again only if my-3dworlds is ever handed in there. Then both games need a run on those in three browsers
   first.
6. **A raw link shows a page as text.** GitHub answers `text/plain` for it, with `?download=` too. Link the file's page on GitHub, which
   has a download button, as the README here does.
7. **Two checks here take a path in backticks for this repository's own.** With the other repository's name in front they pass:
   `my-3dworlds/src/games/30-shooter.js`.

## For the owner

1. **The licence of my-3dworlds.** It has none. Proposed: MIT. Everything that moves is public under MIT here already, so it gives nobody
   anything new. Step 2 is not merged without your word.
2. **52in1.** The live entry keeps both 3D games until the next hand-in after step 3, and then they leave it. That is the default. An
   entry of their own would be a decision of yours.
3. **The new repository's settings,** as here: squash merges only, branches deleted after a merge.
4. **Prompts and configurations outside these two repositories** that send a builder to a 3D file here need the new address.

## The audits

GPT-6.3 Astra (47 points) and Gemini 4 Carbon High (20) read the first version of this page on 2026-12-31. Each point was checked
against the code, a run or a live page before it counted: 37 hold, 17 hold in part, 9 were left with a reason, 4 are wrong. Their
reports, a line on every point and the trial scripts are on the owner's machine, outside git, in
`check-output/3dworlds-plan-audit-2026-12-31/`.

- **What changed most:** the preparation comes first, which saves a pull request and a release on private names. The private field in
  the games. The tools that move (`replay.mjs` in, `filmstrip.mjs` out). The weekly trial run, which would have failed on its own
  checksum, is gone. The town test's two counts. The proof on the other side before anything is removed here.
- **What did not hold:** a gap in the Workshop (looked at in three views), a second failing check of the cards (run: one), 15 MB of
  history for every new pin (measured: about 0.2), and doubt about 52in1's own three.js (read in the live page).
- **What was argued and not taken:** pinning four source files or a fork in place of the one built file (decision 2).
