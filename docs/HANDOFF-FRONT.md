# Handoff: the front door (the Waystone Hall)

> **Status (2026-12-10, at v0.115.3):** done. A1 to A8 are merged, v0.109.0 to v0.115.1 ([Progress](#progress)), and
> the Waystone Hall has been the play file's home since v0.113.0 (A5). Main's full `npm test` passes after A8: all 32
> suites in 74 min 36 s, after v0.115.2's fix forward of one test check (the run after A8 had passed 31 of 32); after A7
> it passed all 32 in 77 min 38 s. Written 2026-12-08 at
> v0.108.11 (`d033d37`) from a survey of the play file, its build and tests, Emberdeep, the devices and 52in1, from four
> designs scored by three judges, and from measurements in headless Chromium (section 2.3); section 2 is the play file
> before the hall. Each part checked the line numbers it relied on against the main before it (A8's against v0.115.0);
> the rest are v0.108.11's: search by name where they have moved. What lasts lives in `src/front/DESIGN.md`,
> `docs/DECISIONS.md` (D123 to D132), `docs/FEEDBACK-LOG.md` (F10: section 9's gaps) and the README. It is temporary: it
> stays while section 8 waits on the owner (`docs/HANDOFF-FINISH.md` B1 and Part C), then goes (its text stays in git;
> A8's section lists what cites it).

The plan for the play file's home: the page `index.html` opens at its root, which 52in1 shows as my-3D2dge's entry.
Until v0.113.0 it was the Labs list (`src/labs.template.html`, built in play mode by `tools/build.mjs:151`), a static
column of 75 cards. This plan replaced it with **the Waystone Hall**: Emberdeep's Rune Hall, running live on the
engine, where every page of `src/labs.json` is a place to walk to. It was for the agents that built it (section 11 has
the prompts they ran) and is for the owner, who answers section 8.

**The brief (from the owner, with a screenshot of the list as 52in1 shows it):** "make a plan to replace (this front
end), with something that reflects a frontend of our flagship game and game engine (hint use the my-3d2dge) and make
it fun, like what https://github.com/michaelcrosato/shardfall did."

**The plan in brief:**
1. **The home is a place, not a list.** You stand in Emberdeep's Rune Hall, drawn by the engine from the first frame:
   braziers, the rune circle, and the Wanderer dropping onto it in a motion-captured landing. Every page is a station
   to walk to; stepping onto its ring raises one card with one big **Play**.
2. **The stations are made from `src/labs.json` at run time,** from the list's own links: a new kit, note or section
   needs no edit here (section 3.3).
3. **The flagship knows you.** The Ember Gate reads Emberdeep's save: "Continue as Wanderer, level 7".
4. **It is fun between pages:** a sword kata on training dummies, cold braziers to light, seven embers to find, and
   rune pads that turn the running engine's own knobs and show the call that did it (section 3.5).
5. **The owner's review gets faster.** To check is one tap from the first paint, on a bar over everything; each note
   costs one tap, and coming back opens the next.
6. **Nothing else changes.** The 11 pages the file carries (127 routes) play letter for letter; `labs-test`'s
   contract for the root holds (`#list` keeps its 192 links); `?list` is today's list with no engine at all; any
   failure before the hall's first frame falls back to the list at once; after it, the engine reports it
   (`game.fail`) and the bar's Every page still works.
7. **It landed safely.** No engine change. It launched dark at `#hall` (A1 to A4) and was switched on by one word,
   `<!-- @play-boot hall -->` (`src/labs.template.html:8`), in A5's pull request (v0.113.0, `bc4153d`; the flip its
   own commit there, with the tests that follow it), which a revert undoes. Only A1 touched the build and paid the full
   suite; A2 to A7 each ran three suites (replay, labs, front) and the fast checks; A8, docs only, the fast checks
   alone.

## Read this first

- `CLAUDE.md`, `DOCTRINE.md`, `docs/CONTROLS.md`, `src/emberdeep/DESIGN.md`, then this file.
- The code this plan changes, whole: `tools/play.mjs` (123 lines), `src/labs.template.html`, `tools/build.mjs:286-350`
  (the directives), `tools/labs-test.mjs`, `tools/test-run.mjs:18-66`, `tools/replay.mjs:70-95`,
  `tools/replay-test.mjs:160-195`, `tools/lines.mjs`.
- The code it copies from and never edits: `src/emberdeep/00-core.js`, `18-characters.js`, `20-hero.js`,
  `50-levels-core.js:453-479` (the braziers' flicker, drawing and light: copy `flicker` and the two drawing functions,
  never `drawTorches`, section 10), `55-town-core.js`, `56-town.js:786-833` and `:1196-1258` (Ilsa as Emberhold draws
  her: her rig, her circlet, her lantern), `70-audio.js`, `90-scenes.js:1-20`, `:120-140` (`dropIn`, the landing) and
  `:170-250`, `92-gallery.js:18-42` (the training dummy: its spring, its draw and react's push), `96-hero-clips.js`,
  `99-start.js`; `src/stress.game.js:43-66`; `src/starter/10-adventure.js:151-162`; `src/starter/90-start.js`.
- For A4, also: the engine's cut walls (`isFront`, engine:6394-6401), the Shell's map and minimap (engine:10276,
  :10337-10347, :10543, :10563-10650), the 3D edition's renderer (`engine/my-3d2dge-3d.js:319-325`) and its physics'
  build (`tools/vendor-3d.mjs:19-21`), and the hall's `20-world.js`, `40-cards.js` and `99-start.js` as A3 left them.

## How to work

- Every part follows `CLAUDE.md`: a branch, the version section 6 names (or, if main has moved past it, the next free
  version, the shift recorded in Progress), its `CHANGELOG.md` lines, `node tools/build.mjs`, `npm run test:changed`,
  a pull request squash-merged as soon as it passes, then the full `npm test` in the background (a failure is fixed
  forward at once, or the merge reverted). Report each with its version and commit, and fill in its row in
  [Progress](#progress): a part's commit exists only once it is squash-merged, so the next pull request adds it; after
  A8, a closing update at the next patch adds A8's commit and the full test's result. A fix forward is its own pull
  request at the next free patch (v0.109.1, …); the parts keep their minor versions, and A8 and the closing update
  take the next free patches.
- One part, one pull request, in the order of section 6. Branch each from a freshly fetched `origin/main` after the
  previous merge: `test:changed` measures against the merge-base (`tools/test-run.mjs:76-78`), so a stale branch counts
  A1's build edits again and runs every suite.
- Run `npm run test:which` before every push. After A1 it must name no path in `EVERYTHING` (`tools/test-run.mjs:54`:
  `engine/`, `tools/build.mjs`, `tools/engine-lib.mjs`, `package.json`, `package-lock.json`; a version bump alone
  doesn't count, :88-99). If it does, stop, and move that edit out of the part.
- A reversible call is made at once, in its own commit, flagged in the pull request and logged in `docs/DECISIONS.md`
  (D122 is the last at v0.108.11); this plan's are D123 to D132, section 7. Those are the plan's names for its calls:
  each takes the next free number when it is logged; if an unplanned call is logged first, or main has taken a number
  meanwhile, the plan's later numbers move up past it, and this file's references move with them in the same pull
  request (the shift recorded in Progress). A call that is hard to undo follows `CLAUDE.md` (escalate, a 15-minute
  wake-up, then the call), except publishing anything (a 52in1 upload, a host, a repository setting), which this run
  never makes; none is in this plan. `docs/DECISIONS.md` and `docs/FEEDBACK-LOG.md` (F9 was the last source at
  v0.108.11; A7 added F10) are never cleaned up.
- Set up first. On the owner's machine: `npm install --no-audit --no-fund --no-package-lock`, then
  `npm install --no-save --no-audit --no-fund --no-package-lock playwright@1.63`. A cloud session's start hook installs
  and sets `CHROMIUM_PATH`. Keep no `package-lock.json`: the test runner counts one as a change to everything. Without
  `acorn` and `terser` the build skips the kits, saying so only in a warning.
- Run each background `npm test` in its own worktree of the merged main, never in the checkout you work in: every
  `npm test` and `test:changed` first rebuilds `index.html`, `examples/` and `dist/` (`tools/test-run.mjs:135`), and
  so does every build of the next part. In the background:
  ```
  git fetch -q origin main && git worktree add --detach /tmp/front-main-A<N> origin/main &&
    ln -s "$PWD/node_modules" /tmp/front-main-A<N>/node_modules &&
    (cd /tmp/front-main-A<N> && npm test > ../front-main-A<N>.log 2>&1);
  git worktree remove --force /tmp/front-main-A<N>
  ```
  On the owner's machine, one browser suite at a time (`docs/HANDOFF-FINISH.md`: 20 GB, `earlyoom`): the next part's
  `test:changed`, `check.mjs` and filmstrips wait for that run. In a cloud session they may overlap: run the
  overlapping `test:changed` with `FRONT_TIMING=report`, so the front suite's timings report and never fail
  (section 5).
- Look at what you change: screenshots at phone (390x844) and TV (1920x1080) sizes, and a filmstrip of any animation,
  compared with the previous part's build (the build overwrites `index.html`, so take it from main):
  `mkdir -p check-output && git show origin/main:index.html > check-output/front-before.html`, then
  `node tools/filmstrip.mjs index.html#hall --out check-output/front-<what>.png --steps "…" --compare
  check-output/front-before.html#hall` (always an `--out` under `check-output/`: section 5's Filmstrips).

## 1. What the owner asked, and what it means here

| The brief | Here |
| --- | --- |
| "replace this front end" | the root of `index.html`: the Labs list as 52in1 shows it. The 11 pages the file carries (`?play=<id>`) stay as they are, and so does `examples/labs.html`, but for its footer's version, which every bump changes, the `key` sentence A2 adds to `labs.json`'s `$about` and the head comment A5 rewords |
| "a frontend of our flagship game" | Emberdeep's own world: its Rune Hall title room (`src/emberdeep/90-scenes.js:189-203`), palette, sounds, hero, Ilsa's waystone, and a Gate that continues your save |
| "and game engine (use the my-3d2dge)" | it runs on `engine/my-3d2dge.js`, the copy the carried pages already share (no second megabyte), on the public API only, and it shows the engine off (section 3.7) |
| "make it fun, like Shardfall" | Shardfall's model (section 2.2): a place you walk; landmarks with one-button cards; the game as a gate that knows you; toys between pages |

## 2. What is there today

### 2.1 The play file

- `index.html` is 13,748,408 B, with an 8,567 B head (the bytes before `</head>`). 52in1 takes one page of at most
  15 MiB, refuses a head over 128 KB, keeps a game's storage under the game's own keys (never `clear()`), holds any
  game whose code sends its own page elsewhere for a quick look, and passes `?lang=` (its catalogue).
- `tools/build.mjs:151` builds it from `src/labs.template.html` with `play: true` and an intro holding **Play Emberdeep
  →**. `tools/play.mjs` makes what it carries:
  - `pages(root)`: each `labs.json` page found in `examples/`, plus `2d` (`dist/my-3d2dge.html`) and `3d`
    (`dist/my-3d2dge-3d.html`): 11 pages;
  - `prepare(html, ids)`: links become routes; a link to `labs.html` or `index.html` becomes `'?'` (:54);
  - `pack()`: script bodies of at least 20,000 characters (`SHARE`, :21) that two pages share become shared parts;
    parts, pages and the 3D libraries are emitted as `<script type="text/plain">` data, with each `<` that could open a
    comment or a script tag escaped as U+E000 (:106) and a part's mark U+E001;
  - `boot()`, in the head: at the root it sets `window.__play = { page, ids }` and returns (:73-74); on `?play=<id>`
    it hides the body and `document.write`s the page at `DOMContentLoaded` (:75-95; the hide at :75-77, the write at
    :90); an unknown id shows a "missing"
    paragraph (:80).
- The engine is one shared part (`56dd1065d05c` at v0.108.11, about 1 MB), about 0.07 MiB into the file. A script
  placed right after it can run it long before the file has parsed (2.3).
- The root's list: the IIFE in `src/labs.template.html` builds `#list` from the inlined `labs.json` (:99): sections
  with their ids (:123), and `article.card`s with a main link (`h3 a`) and `.links` (`L.links.filter(([, add]) =>
  carried(add))`, :141;
  `?set=library` is not carried, :115). Routes come from `play()` (:108-112). Today `labs.json` holds check 31,
  line 5, kits 35 (8 of them 3D), keep 2 and temporary 2: 75 entries, and 192 links at the root (127 routes).
- `tools/labs-test.mjs` holds the root to a contract, which this plan keeps (its lines as of v0.112.0: of the parts, A1
  alone has edited it):
  - the first `h1` reads `my-3D2dge` (:97);
  - the `#list a` links number the Labs page's less the one not carried (192), all `?play=` routes on the home's
    path (:101-102);
  - `__play.ids()` lists the pages, and `__play.page(id)` is the page's file as `prepare()` makes it (:110-112);
  - every route plays, loading nothing but the file (:114-132);
  - the way back (`a.to-labs` on `?play=arena`, and Emberdeep's **All labs ↗**) reaches an address without `?play=`
    whose first `h1` is right (:150-157).
- Emberdeep already sends its own frame home: **All labs ↗** calls `location.assign('labs.html')`
  (`62-developer.js:776`, `64-menu.js:176`), which the file carries as `location.assign('?')`.

### 2.2 Shardfall's model

From reading the owner's other game: a walkable plaza of glowing stations, each with a card that rises when you are
near it and one big button; the game itself as a rift that knows you ("Continue as NAME, level N"); a teleport list of
every station; coming back puts you in front of the station you left; no attract mode.

### 2.3 What planning measured

Headless Chromium on a 4-core 2.3 GHz Xeon, from `file://` unless a link is named. "4x" is CPU throttling; the phone
link is 9 Mbps and 60 ms at 4x, at 390x844@3. The probes were scratch pages with the readable engine at the top of a
13 MB file, as A1 lays it out.

| What | Measured |
| --- | --- |
| waiting for `DOMContentLoaded` (the whole file) | 3.4 s at 40 Mbps and 4x; 11.7 s at 10 Mbps |
| the engine run right after its part | ready at 0.5 s and at 1.6 s on those links |
| a scratch hall's first frame | 80-89 ms on a desktop; 452-644 ms at 4x (file://); on the phone link, served, the runner is reached at about 1.3 s, so the first frame comes at about 1.6-2 s |
| today's home, first paint | 100-140 ms; 280 ms at 4x; 252 ms on the phone link |
| a 3D page opening | about 11.5 s on a desktop; about 28 s at 4x |
| a phone at 4x | unlit: 11.9 fps panning at a fixed zoom, 18.1 resting; lit: 6.7 and 8.6; a `setZoom` glide 2-3 fps (the walls re-bake at every zoom, engine:6414-6418; the floor past 1.25x, :6339-6373) |
| 1x, median ms (p90) | phone: 3.9 unlit, 10.9 lit, the pan 3.6 (10.2); desktop: 2.6 unlit, 8.8 lit; TV 1920x1080: 2.3 unlit, 10.0 lit |
| `labs.json`'s words as lines | 322 ids, a 61,259 B block; the engine core's block is 14,005 B |
| slugs as keys | full slugs give 75 unique keys; a 24-character cap collides (`check/the_controls_standard_on`: "The controls standard on a TV" and "... on a phone") |

## 3. The design

### 3.1 The first ten seconds

1. **The head** (111,557 B at A6, never over 120,000 B: 4.8) carries the bootstrap, the lines block and the CSS. The
   bootstrap sets `html.front`: the hall will run.
2. **First paint:** the engine's boot splash (`#e3-boot`, "Starting · my-3D2dge v…"), and over it a static bar
   (z-index 41 to the splash's 40, engine:3913-3917) of three real 44 px links, live from this moment: **To check ·
   31 left** (`#board`), **Every page** (`#list`), **Play Emberdeep** (`?play=emberdeep`). The list's tail writes the
   count into `#front-count`, beside the words' `data-line` span, never inside it (`fillPage()` sets that element's
   whole text: 3.10), in the words the hall writes there later, "N left", so the bar never moves as it starts (3.10).
3. **First frame:** the runner, after all the run parts (`tools/play.mjs:216-217`), runs the engine's part and then
   the hall's (:157-182). The hall draws the Ember Gate at
   Emberdeep's resting zoom (1.25, `src/emberdeep/00-core.js:82`; 1 on an upright phone, `camera.tall`, A4): the logo
   MY-3D2DGE, ash falling, the Gate's fire. The engine takes over the page's `#e3-boot` when it loads (engine:4030) and
   closes it once the hall has drawn two frames (:3670); the hall never passes `boot` to `game.start` (section 10).
4. **Until `DOMContentLoaded` the camera holds still**; embers rise and braziers flicker. Any tap, click or press skips
   to the end. The hall's update reads `I.anyPressed() || I.clicked()` (engine:1192, :1213: a click is not a press)
   and `consumeAll()`s it, so the press does nothing else (a click would also walk him, `99-start.js:92`, :100).
   `back()` returns true during the opening, so Escape skips instead of pausing (engine:3596). P and Pad9 still pause
   (before the update, engine:3596, :3603): the opening holds under the menu, in game time. A bar link (`to()`,
   `99-start.js:109-119`), an `arrive()` and a zoom by the wheel, a pinch or - and = (applied before the update,
   engine:3604: the hall sees `game.zoom` leave the start zoom) end it too, so no pan runs at a zoom the player chose.
5. **From `DOMContentLoaded`:** the hall runs the late motion-capture parts, and the camera pans from the Gate down the
   road to the rune circle: 2.4 s of game time, `inOutCubic`, by `game.focus` at a fixed zoom, never a `setZoom` glide.
   While it runs, `game.follow(null)` (the hall's `enter` follows him, `99-start.js:78`, and a follow re-focuses after
   every update, engine:3617-3621) and `cam.smooth = 0` (a locked camera, engine:3346; the default .18, engine:3020,
   trails the pan, and `_enter` never puts it back, so the opening does). The first frame focuses the Gate with
   `cam.snap`. The pan ends on the circle at z 16, so `game.follow(hero)` (z 16 by default, a snap: engine:3319) takes
   over without a jump.
6. **The landing:** the Wanderer falls onto the circle as Emberdeep's `dropIn` falls him (`90-scenes.js:123-130`, copied
   with provenance): z from 150 under `vz -= 520·dt`, in the `{ air: true, expr: 'shout' }` pose, then at touchdown
   dust (14, speed 70), a ring `'#bff6ff'`, a shake of 4, the thud (heard only after a gesture) and `rig.kick(-6)`, and
   a .35 s crouch. The fall is the hall's in every case. At touchdown `Land_Three_Point` plays from .47 s (fade .06,
   out .3: `96-hero-clips.js:39`, started when his feet touch, as :91 starts it) where Mocap is present; without it the
   crouch alone. `30-hero.js` poses and draws him at a literal z of 0 (:11, :35, :40): all three must read `hero.z`.
   The logo fades, the circle pulses, Ilsa turns.
7. **Control:** the stick, WASD or the d-pad at once; Ilsa's first line as a toast; the title song from the first
   key, click or tap (a pad press unlocks no sound: 3.9).

Later visits: the same version (`front:opened`) gets a 0.6 s iris on the circle; a return (`#at/…`, `#board/…`,
`#<page id>`) irises on the station left and never plays the opening; nor does any address that asks for something
at start (`#gate`, `#board`, `#wing/…`, a lost one: `routeOf`, `50-arrive.js:25-42`): the opening plays only for an
empty route (no hash, or `#hall`). Reduced motion cuts the opening (either iris becomes a plain fade by itself:
engine:3523, :3666) (D130, owner question 4).
Either iris is a `game.go` transition from a `blank` scene that draws only the background, since `go()` plays none before a scene runs
(3.6's Transitions); a bfcache restore irises from the `leave` scene instead (3.6's Coming back).

The opening is a state of the hall scene (its update and draw), never a scene of its own: the watchdog and the late
parts wait on the hall's own drawn frames (`__front.frames`, `99-start.js:73`, :142; `tools/play.mjs:171-181`). It ends
in one function (the hero followed again, `cam.smooth` back, the logo gone, `front:opened` written, Ilsa's line). Its
last step calls it, and so do a skip, an `enter` of the hall once it has begun, and anything that leaves the hall
scene during it (L, the bar's Every page, Play, a waystone jump). It never runs only from a tween's or a timer's
`onDone`: a scene change cancels those without it (engine:3549, :4048, :4075). Re-entering the hall never restarts it.

Made at A3, from the opening's filmstrip: the fall begins in the pan's last stretch, at its second
`2.4 + .15 - √(2·150/520)` (about 1.79 s: `OPEN_FALL`, `50-arrive.js`), so his feet touch .15 s after the camera comes
to rest. A fall from 150 is above the screen at the start zoom for its first half: begun after the pan, it left the
circle empty for half a second and then showed him for a quarter of one, mostly under the logo's band. The pan still
runs to its end, at its own pace, and control comes once the pan and the crouch are both done, so every landing below
comes about .6 s sooner than it says.

Made at A3, the rest of the opening's calls (`OPEN`, `openingKind`, `openBegin`, `stepOpening` and `openEnd` in
`50-arrive.js`):
- What a load plays is its `kind` (`__front.opening.kind`, beside the `phase` 4.6 names): `'full'`, `'iris'` (a later
  visit of the version), `'cut'` (reduced motion on a first visit: the hall at once, with no fade, the version kept as
  opened; a later visit under reduced motion keeps its iris, which the engine draws as a plain fade) or `'none'` (any
  address that asks for something). Its phases: `'armed'` until the hall's first `enter`, then `'gate'`, `'pan'`,
  `'fall'`, `'land'` and `'done'`.
- The first frame looks at the Gate's ring (the cell south of its arch; the Gate's slot where the list has no
  Emberdeep) at z 16. The Wanderer waits at z 150 out of sight (`hero.hidden`: nothing drawn, not even his shadow)
  until his fall begins. A skip lands him on the circle at once (no dust, no clip) and follows him again.
- At touchdown the circle pulses (a ring of the runes' lit teal from 8 out past the rim, `particles.ring`), Ilsa
  watches him for 2.5 s wherever he stands (`ilsa.look`, `30-hero.js`) and the logo starts to fade. On an iris or a
  cut visit the logo shows as before, until the first input, a screen or a step off the circle.
- Beyond the ends 3.1 lists, the bar's Play Emberdeep ends it by its click (a plain link: it leaves the page with the
  hall scene running, and Back would play the opening again; `99-start.js`), and `stand()` (an address's place,
  `__front.go`), `debug.teleport` and a screen found open end it too. P and Pad9 hold it under the pause menu; a
  resume by P is a press, so it skips. Ilsa's line comes at its end when nothing is open, else once the screen closes
  (the hall's update welcomes as before).
- `stateHash` gains his height (whole units) and the opening's phase; `debug.snapshot()` both.
- `30-hero.js` copies `HCL_play`, `HCL_stop` and `HCL_step` word for word (`96-hero-clips.js:60-84`, `clamp` as
  `E.clamp`) with two moments (`land`, `levelUp`: :39, :49); `clips()` makes the library the first time a step finds
  `window.Mocap` (null before); moving faster than 20 cuts a clip, as `HCL_cancel` does (:103). The fist pump (A3 item
  8) is a wish set at the runes' flare, played once he stands still if that is within 3 s (:94-98).
- Tests: `front-test`'s `hallRuns` skips the opening (`hallDrawn` waits for the frames alone), so each group's first
  key is its own; `replay-test`'s case 10 lets the opening play out before its first key, so its session replays the
  opening too.

Expected, from 2.3, on the 9 Mbps phone link (a phone through 52in1): first paint at about 0.3 s (To check usable from
then), the first frame at about 1.6-2 s, `DOMContentLoaded` at about 12.5 s (the 14 MB file; 2.3: 11.7 s at 10 Mbps),
and an untouched landing about 4 s after it, because frames are capped at 50 ms (engine:3494-3497); a real phone's 1x
is far faster. On a desktop: the first frame under 0.1 s, the landing at about 3 s. On a TV (4x desktop standing in):
the first frame at about 0.5 s, the landing at about 4.7 s.

### 3.2 The map

74 x 62 cells of 16 world units (taller when the plan has an Annex: `10-plan.js:90`), in Emberdeep's iso view (north,
-y, is up-right on screen). Coordinates are cells; the drawing is a schematic, not to scale.

```
 x: 0          15 17         29   35          46 49 51                   71 73
 y0                +----------- GATE APSE (17..46, 0..13) -----------+
                   |  Codex banner   EMBER GATE (32,3)   Dan banner  |
                   |  falling ash (particles) · one cold brazier     |
 y13               +-----------+  ROAD (29..35)  +-------------------+
                               | (32,18) Stress test |     +----- VAULT (51..71, 18..38) -----+
                               | (32,23) Perspective |     | FAR GATE (61,20): 3D in one file |
                               | (32,28) Emberwell   |     | 7 rifts on an arc (9 slots)      |
                               | (32,33) Scarfrunner |     | the 3D notice on every card      |
 y36 +-- WORKSHOP --+  +-------+-- north door 30-34 -+--+  +--------- door 58-61 --------------+
     | (1..15,      |  | RUNE HALL (17..46, 36..59)     |  +------ FORGE (49..73, 40..61) -------+
     |  36..60)     |  | pillars  (23,41) (39,41)       |  | anvils in rows of 6 (30 slots)     |
     | benches (4): |  | braziers (27,44) (37,44)       |  | Animation lab: a mannequin         |
     |  Mocap Lab   W  | NOTICE BOARD (19,42)           E  | GREAT ANVIL (61,51): All in one    |
     |  Asset Lab   |  | RUNE CIRCLE (32,48) + 6 pads   |  |   file                             |
     | scaffolds(4):|  | WAYSTONE (44,46), ILSA (42,46) |  | one cold brazier, one ember        |
     |  Vehicle Lab |  | braziers (27,52) (37,52)       |  |                                    |
     |  Track Lab   |  | pillars  (23,53) (39,53)       |  |                                    |
     |              |  | DUMMIES (29,57) (32,57) (35,57)|  |                                    |
 y59 |              |  +---- south door (Annex only) ---+  +------------------------------------+
 y60 +--------------+       ANNEX (y62 and down, through the south door x30-34 y59-62): unknown sections and any
                            overflow, sized to fit
```

- Doors (`DOORS` and `SOUTH`, `10-plan.js:18`; cut at :91-96): the road to the Gate's apse x30-34 at y13; the Hall to
  the road x30-34 at y36; west x15-17 y46-49; east x46-49 y50-53; the Forge to the Vault x58-61 y38-40; south to the
  Annex x30-34 y59-62, only when the plan has one.
- The view: scene options `view: 'iso'`, `views: ['iso', 'threequarter']`, `camera: { zoom: [.75, 2], start: 1.25,
  tall: 1 }` (engine:3351-3368; `tall` 1.5 until A4, below). The hall never animates the zoom; the VIEW pad's change is one step.
- Walls: the stress test's rune-hall wall, type 1 (`h 46`, `cut`, `cutH 7`: `src/stress.game.js:59-66`): in each view
  a wall is cut down to 7 when floor lies behind it, away from the camera (engine:6396-6401), whoever stands there.
  The engine reads cell 0 behind a wall as floor, and the hall's void is cell 0 (`10-plan.js:90`), so left alone it
  cuts the far walls too: 414 of the 452 type-1 cells in iso, 24 of the Hall's north wall's 25 (the other 5 are the
  door). The stress test escapes this only because its far walls sit on the map's edge, where `cell()` is -1
  (engine:5960). A4 sets `map.isFront = (cx, cy, v) => …` (public: engine:6394-6395) right after `20-world.js:43`: the
  engine's test (engine:6396-6400) with `cell === 0 && !isVoid(x, y)` (`20-world.js:15`) in place of `cell === 0`.
  That cuts 220 in iso and leaves the north wall standing but for x35, by the door. It also corrects `20-world.js`'s
  header (:4-5), which repeats the old claim. The Wanderer is drawn with `r.actor(…, { xray: HERO_XRAY })`
  (Emberdeep's, `20-hero.js:403`, copied at `30-hero.js:9`, :57), so his silhouette shows through anything in front;
  Ilsa is outlined as Emberdeep's townsfolk are (`30-hero.js:183-190`) and is not seen through walls. `E.TileMap`
  chunks on.
- Sightlines, as he walks (the camera follows him at 1.25, `99-start.js:78`: 427 game px wide on a 1280x800 desktop,
  480 on a 1920x1080 TV, 20 px of Δx−Δy a cell): from the circle the picture holds the Hall's middle (the Board, the
  four braziers, two of the dummies). The north door sits at the top-right edge on a TV and just past it on a
  desktop, with Ilsa and the east door at the same right edge; the west door lies past the left one. Walking north
  brings the road up-right with the Gate's fire at its end (once the north wall stands: the Walls bullet). Inside the
  Forge the great anvil comes into view. The opening's pan travels the road, so the first thing anyone sees is how the
  world fits together.
- Upright phone: `camera.tall` is the start zoom while the screen is taller than 1.3 times its width (engine:3131,
  :3139): 1.5 in place of 1.25. On a 390x844@3 phone the picture is 320 x 693 game px (engine:706-708), so at 1.5 it
  holds the circle, two of the braziers ((27,44), (37,52)) and the east dummy (35,57). The Board (−168), Ilsa (+288),
  the waystone (+336), the other two dummies (−216, −288) and the other two braziers (±216) sit past the sides (24 px
  of Δx−Δy a cell against a half-width of 160). A4's phone pass picks one: keep 1.5 and say so, or use a `tall` of
  about .8, which frames the Board, Ilsa and the dummies. The waystone is a press away (TRAVEL); the map's phone path
  is 3.6's.
  Made at A4, from screenshots at 390x844@3 of 1.5, 1.25, 1, .9 and .8: `tall` is 1 (`99-start.js`). At 1.5 the
  picture held the circle, one brazier and two pillars, the rest floor: nothing to walk to. At 1 it holds the Hall's
  middle: its four braziers, both pillars, the Board, the Workshop's and the road's signs, and the Forge's at the
  edge (16 px of Δx−Δy a cell: the Board at −112, Ilsa at +192, just past the side); in the Forge a dozen anvils and
  their **!** at once. The Wanderer stands about 45 CSS px tall there (67 at 1.5), and pixel art draws at its own size.
  Below .9 the bottom third of the picture is the void south of the Hall, and his ring and the stations' grow small
  for a thumb. Group 14 holds the opening at the scene's `camera.tall` on every frame at 390x844@3.

### 3.3 Stations

**Made at run time from the list's own data.** A pure function, `plan(LABS, cards)` (`src/front/10-plan.js`), places
them. `LABS` is `labs.json`, already inlined in the list's IIFE; `cards` are the list's own anchors, which a play-only
tail at the IIFE's end (`src/front/page/list-tail.js`) exports, when `window.__play` exists, as `window.__play.labs = {
data: LABS, cards: [[section index, entry index, main anchor, [[label, anchor], …]], …] }`, each card's anchors paired
with `L.links.filter(([, add]) => carried(add))` (:145) in the order the IIFE made them (it keeps no reference to
them: the tail walks `#list` again, a `section.sec` a section, an empty one with no grid, :131, each `article.card`
its `h3 a`, then its `.links a`). A new kit, note or section needs no edit here: the list
makes its anchor, `plan()` gives it a slot, and `labsLines()` (3.10) its words.

**Keys:** `<section id>/<slug>`. The slug is the entry's `key` (optional: it keeps a slug through a retitle), else its
title:
1. NFD-normalised, with U+0300-U+036F removed;
2. lowercased;
3. each run of `[^a-z0-9]+` replaced by `_`;
4. `_` trimmed from both ends.

Link labels use the same rule. `tools/lines.mjs` and `src/front/10-plan.js` hold the same function, each naming the
other. `plan()` and `labsLines()` throw on a duplicate.

| Section | Wing | How |
| --- | --- | --- |
| `check` (31) | the Notice Board (19,42) | one station whose card is the inbox (3.4). Each note also hangs a bobbing **!** over its target: the station outside `check` whose main anchor's route (play id and hash) is the note's; else the one with a carried link of that route; else the first station outside `check` with the same play id; else the Board alone. "Roguelike on your phone" (`?play=2d#roguelike`) marks the Roguelike anvil; "The controls standard on a TV" (`?play=emberdeep`) marks the Gate; "Shooter: the horizontal stage" (`?play=2d#shooter/horizontal`) marks the Shooter anvil through its Stage 2 link (the Fighting, Kart and RACING notes likewise, through Training, Race and Race). Today every note finds its own station in the first two steps; by play id alone those four would mark the Adventure anvil and the 3D action rift |
| `line` (5) | the road | Emberdeep (`page: emberdeep`) is the Ember Gate (32,3); the others are milestones in `labs.json` order from the Hall north, 5 cells apart (2.5 apart past 4; past 8, the Annex) |
| `kits` (35) | by the route the list made (`play()`, `src/labs.template.html:112-116`), never by a title | `?play=2d…` to the Forge: the genre kits and the Animation lab (a mannequin) on anvils in rows of 6 (30 slots); All in one file (`?play=2d`) the great anvil (61,51). `?play=3d…` to the Vault: 3D in one file (`?play=3d`) the Far Gate (61,20); the slices rifts on an arc (9 slots) |
| `keep` (2) | the Workshop | benches (4 slots): Mocap Lab, Asset Lab |
| `temporary` (2) | the Workshop | scaffolds (4 slots): Vehicle Lab, Track Lab. Standing on a scaffold's ring shows its question as the HUD's tip (`tip: { title, text }` in the hall's one `hud()` call a step, A4's item 5), and its card leads with it (`40-cards.js:58`). At 259 and 433 characters a question is too long for words drawn in the world (on a phone the longer tip runs to about 8 lines) |
| any other | the Annex | a room south of the Hall sized to its entries, a row of 8 plinths (or more rows) per section in the list's order, each section's sign at its first row's west end, and the Annex's name at the Hall's south door. Any wing's overflow goes there too: nothing is ever dropped |

Coverage: each of the 192 `#list a` is reachable from exactly one card (75 main anchors and 117 carried links).

Made at A4: the Animation lab's mannequin is a seeded `E.Humanoid` (bald, a sleeveless shirt, no weapon, in pale wood
tones) on a low wooden stand in its anvil's slot, the slot's hearth kept beside it as every anvil's; it faces its ring
and takes a pose in turn every 2.5 s of game time (hips, cheer, guard, wave, cast, kneel), stepped in update, never in
draw (`MANNEQUIN`, `20-world.js`). Each scaffold carries a small sign at its front corner, within the scaffold's own
cell: the sign its question is on, read as the HUD's tip while the Wanderer stands on its ring, since the words are
too long for the world. A Temporary lab whose entry has no question shows no tip.

### 3.4 Cards, the Gate and the inbox

**A station's card** is an `E.Shell` screen with 44 px buttons and the focus on Play.
- Kicker: the wing and the section ("THE FORGE · STARTER KITS"); on the road and the Board, whose sections name their
  wing, the section alone ("THE ROAD TO EMBERDEEP", "TO CHECK"). Title: the entry's title. Text: its `what`; for a note
  "Look for: <look>"; for a Temporary lab its question, "Deviates: …", "Led to: …" and "Added <date> · <age>" (the age
  as the list's `age()` works it out, `src/labs.template.html:122`: words on a card, never game state); for the road
  "Made <made>".
- Status: for a note, "Tried on vX" or "Not tried yet". On every card whose page is the 3D edition (`play` `'3d'`: the
  Vault's eight, and the five 3D notes on the Board: HORROR, 3D ACTION, RACING, FLIGHT, CRAWLER), the 3D notice. It
  checks, without loading the 3D libraries: WebGL 2 (one throwaway `getContext('webgl2')` on a 1x1 canvas, released
  with `WEBGL_lose_context`, once a visit, the answer kept); WebAssembly with SIMD (`WebAssembly.validate` of a module
  holding one v128 instruction, since the vendored Rapier is its SIMD build: `tools/vendor-3d.mjs:19-21`); and import
  maps (`HTMLScriptElement.supports('importmap')` where `supports` exists). It names what is missing, or says the 3D
  edition takes a while to open (2.3 timed about 11.5 s in headless Chromium drawing WebGL in software; no real device
  has been timed, so the line gives no number). It informs, and never disables Play. The 3D edition draws with WebGPU
  where there is one, else with WebGL 2 (`engine/my-3d2dge-3d.js:319-325`); WebGL 2 is the floor the notice asks for,
  since a WebGPU adapter is only asked for asynchronously, and a browser with WebGPU but no WebGL 2 is the one case it
  misreads (it only informs).
- Buttons: **Play** (the entry's main anchor), one per carried link with its label, **Back**. A note adds **Open and
  record** (its route with `&record=1` added to its query, before the `#` where the route has one: `withParam`,
  `00-core.js` since A7; the TV note, whose route has none, opens `?play=emberdeep&record=1`), **Mark tried** or **Mark
  untried**, **Next note ▸**, **All notes**, and **Copy a note** (`<title> · <E.diagnose().short> · <route>`, `.short`
  being `v<version> · <build> · <browser> · <screen> · <scene>`, engine:3956).
- Open and record: the card says where the session is kept: save it from that page's pause menu (Save session), or in
  Emberdeep from Settings · Tools · Save this session, before coming back, because Back drops it (a recording lives
  only in that page's memory: engine:11532-11541).
- Copy a note: the clipboard may be missing (`navigator.clipboard` undefined at an insecure http address) or refuse
  (`writeText` rejects in a frame without clipboard-write, with no user activation, or with no focus). Then the same
  text shows in a read-only `<textarea>` of the hall's own (set as its `.value`), focused and selected with
  `setSelectionRange(0, length)`, so ⌘C or Ctrl+C copies it: keys typed in a text field never reach the game
  (engine:849-857), whereas over a selected paragraph the engine prevents Ctrl+C's default, C being bound to the
  hall's inbox (`00-core.js:55`). The field is never put into a Shell screen's DOM after `ui.show`, because each render
  replaces that DOM (engine:10591). It has its own Escape and Back, since an Escape typed in it reaches nothing else.
  The screen is the same whatever the clipboard answers (section 10's determinism).
- Made at A4 (`40-cards.js`): a note's buttons run Play, its links, **Open and record**, Mark tried, Next note ▸, All
  notes, **Copy a note**, Back, and its words end with where Open and record's session is kept: "save the session from
  that page's pause menu (Save session) before you come back; Back drops it", the pause menu's button named by the
  engine's own line (`engine.shell.save_session`), or for Emberdeep's note its own menu, Settings · Tools · Save this
  session (`src/emberdeep/62-developer.js:463`, English there). Copy a note's text is the note's title as the card
  shows it, `E.diagnose(game).short` and its route, joined by " · ". Copied, the card is drawn again in place (the same
  screen, its focus kept) with "Copied: <the text>" as its last words; refused or missing, with "Not copied: this page
  can't reach the clipboard here." and the box over it. The box is the hall's own element in the Shell's root beside its
  screen layer (`ui.root`: the Shell's scale on a TV, its look and its safe-area padding), drawn as a screen over
  another (the note's title, the words saying how to copy it, the text box, Back), at z-index 3 over the Shell's close
  and back. While it shows, the Shell's screen layer is inert, so a pad's moves and ✕ never reach the card behind it
  (a redraw's focus can't leave the text box); ○, Escape (the card's own `back`, which closes the box first), an Escape
  typed in the text box and its Back close it, Copy a note focused again; the card closing by any other way (the pause
  menu over it, the list view) closes it too. The 3D notice is the card's last line before the note's words on saving:
  "The 3D edition needs WebGL 2, WebAssembly with SIMD and import maps: this browser has them. It takes a while to
  open.", or "... This browser lacks <what it lacks, `E.lang.list`>: it may not open here."; its checks run the first
  time a 3D card opens and are kept for the visit (a module of one `i8x16.splat`, `SIMD_WASM`; the context released
  with `WEBGL_lose_context`; import maps asked only where `HTMLScriptElement.supports` exists).
  Made at A4, from the review: in a recorded or replayed session (`E.session.recording` or `.replaying`) Copy a note
  asks no clipboard and shows the box: the clipboard's answer is no part of the session's record, and the box changes
  what the next ○ or Escape closes, so a session recorded where the clipboard refused (a frame, an http address)
  replayed elsewhere lost an input (section 10). And "Copied" or "Not copied" stay only while the same card is drawn
  again (Mark tried, the clipboard's answer): opened afresh (from the hall, the inbox, after Back) it says nothing of an
  earlier copy.

**The Ember Gate's card** (the `line` section's Emberdeep entry) reads Emberdeep's save and never writes it.
- The character is `E.store` `ed:character`, default `wanderer` (`18-characters.js:55`); its save is `ed:save` for the
  Wanderer and `ed:save:<id>` for the others (`characterSaveKey`, :60, :72-77). `E.store` keys are the same on every
  page of the file (only settings, save slots and language are per page: engine:93-99), so the root reads what
  Emberdeep wrote. A save counts only as Emberdeep's `loadSave` counts it: an object with `v`
  (`90-scenes.js:11-13`; section 5 checks the guard for drift); the card shows its `level` and `maxDepth`.
- With a save: **Continue as Wanderer, level 7 · Depth 5 reached**. The Continue of the character that `ed:character`
  names (default `wanderer`, an unknown id counting as the Wanderer, as `characterId` does, `18-characters.js:51`) is
  the list's own Town link, which opens that character (`?play=emberdeep#town`: it loads the save, `99-start.js:6`,
  and arrives at the waystone, `:14`). A Continue of any other character with a save, the Wanderer included, is an anchor the
  hall makes from the Town link's href with `withParam` (`src/front/00-core.js` since A7), never in `#list` (section 10),
  `?play=emberdeep&character=<id>#town`: **Continue as Codex, level 3** while the Wanderer is the one
  named. When the named character has no save, the Town link stays on the card as **Town**.
- **Begin the descent** (the main anchor, `?play=emberdeep`), first when there is no save; then the entry's links
  (Depth 7, Proving Grounds, Gallery, Bestiary: husk, Three-quarter view).
- A bad save (unparsable, which `E.store.get` returns as its fallback, engine:325, or without a truthy `v`) shows no
  Continue and throws nothing. A save with `v` but no usable `level` or `maxDepth` shows Emberdeep's defaults, level 1
  and depth 1 (`makeHero`, `20-hero.js:19`, :22, then the save over them, :24), since Emberdeep continues it. The
  characters' ids, names and colours are copied with provenance (`18-characters.js`, `21-codex.js:441`,
  `22-char-dan.js:517`) and checked against `__ed.CHARACTERS` (section 5).
- Made at A3: every Continue reads "Continue as <name>, level N · Depth M reached" (one line, `front.gate.continue`,
  so a translator has one form; above, Codex's had no depth), the heroes' names lines of their own
  (`front.hero.<id>`, in the part's `names`), the one Emberdeep opens with first, then the others in Emberdeep's order,
  the first focused. The anchor the hall makes for another hero's Continue is put in the page, hidden, only while the
  leave scene clicks it, and taken out again (as the language's copy already was: `50-arrive.js`); the heroes, the
  choice's key and default and the save slots are `HEROES`, `ED_CHOICE` and `saveKeyOf` in `05-look.js`, and
  `gateActs` and `edSaves` in `40-cards.js`.

**The inbox** (the Board's card): a paged Shell list, 6 rows a page at ten feet, of the notes in `labs.json` order.
Untried notes are bright; tried ones are dimmed with "Tried on v…". The first untried note has the focus; choosing one
opens its card.

**Tried marks** (D129): `E.store` `front:tried` holds, for each note tried, an FNV-1a hash of its words (title, what,
look and route) with the version it was tried on. A reworded note comes back untried; an unchanged one stays tried
across versions, its card saying "Tried on vX" (owner question 6).

### 3.5 Fun

**The first minute.**
1. The landing (3.1).
2. Ilsa speaks, two or three lines. The first time (`front:opened` unset): "The waystone remembers every page this
   engine has made. Touch it and go anywhere." On a return (`#at/…`, `#board/…`) and on any later load: "Back
   already? The Board still holds {count} notes.", a line with plural forms (`one`: "… holds {count} note."), filled
   with `{ count: untried().length }`: `E.t` picks a form by `values.count` alone (engine:1906). When every note is
   tried: "Every rune is lit. Emberdeep waits." Her waystone is the directory (3.6).
   Made at A3: she speaks in an `E.Shell` toast under her name, for 6 s. She greets once a visit, the first time the
   hall shows with nothing open over it (`welcome()`, `30-hero.js`): at once on a plain load, and once the card or
   the inbox an address opened is closed, so no card hides her word; an address that names no place keeps its own
   toast, and she stays quiet that visit. A fresh start (no hash, or `#hall`) writes `front:opened` then; the opening
   (D130) calls `welcome()` at its end. TALK by her takes her lines in turn: her first line, then the notes left (every
   note tried: the last line; no notes at all: her first line).
   Made at A6: she also says her last line ("Every rune is lit. Emberdeep waits.") as the last rune flares (`stepRunes`
   calls `ilsaSay('done')`, `60-toys.js`), so the moment every note is tried has her word with the flare, the chime and
   the fist pump, whether the mark was made by a card, a return or another page; the flare's own rule holds (never on a
   load that finds every rune lit). Group 8's flare checks read `__front.ilsa.said === 'done'`.
   Made at A6, from the review: the flare waits while a Shell screen is open (Mark tried keeps the last note's card up,
   a return's mark opens the inbox) and comes, her line and the fist pump with it, as the screen closes; her welcome,
   waiting for the same close, says nothing then. Under the screen they had played unseen, and a return said her line
   twice. Group 8 marks the last note on its card and by a `#board/<slug>` return.
3. South of the circle, by the Hall's south wall, three training dummies at (29,57), (32,57) and (35,57) (3.2), on
   cells `plan()` blocks (section 10: `E.TileMap` copies `blocked` when it is made, `20-world.js:44`; the Annex's door,
   x30-34 at y59, is still reached between them). **SWING** plays Emberdeep's kata as an `E.Combo` chain: slash,
   backslash, spin, thrust (`90-scenes.js:177`). Each SWING is one press of the chain, read as the engine's own example
   reads it (`input.buffered('swing') && combo.press()`, then consumed: engine:5626; a press is held .15 s, :1156),
   since `press()` refuses one during a hit's wind or active (:5644-5649): a press in a hit's recover, or within the
   Combo's .3 s window after it, chains to the next, and a later one starts over at the slash. Each hit throws
   `game.hitFx(x, y, z, { sound: false, angle })` (its sparks, impact star, hit-stop and rumble; its own sound off, since
   it would call `game.audio.sfx` itself, engine:3302, and make the AudioContext before the hall's gesture flag: 3.9)
   and the hall's own `sound('clang')` (`70-audio.js:29`), and the dummy it strikes wobbles on Emberdeep's
   training-dummy spring (3.7). The fourth step, the thrust, ends the kata with a chime and knocks all three dummies
   (each `hit(angle from him, 3 + kb·.02)`, react's push, `92-gallery.js:42`; the spring's `hit`, :22): a finisher of
   the hall's own. A swing's hit test is the game's (`Attack.hits`, engine:5611), and even Emberdeep's ranges
   (`BLADE_HIT`, `25-skills-core.js:134-135`: 27-38 units, the spin all round at 34) fall short of the outer dummies,
   48 units either side of the middle one.
   Made at A6 (`60-toys.js` `stepKata`): the finisher knocks all three where the thrust lands on a dummy (any of them,
   from any ring), so a kata swung elsewhere in the hall knocks nothing across it; each dummy it knocks takes its own
   `hitFx` and counts a hit. The reach and arc are Emberdeep's Blade Dance's (`BLADE_HIT`'s range, half and kb, copied,
   group 10), a dummy's `r` of 5 (its archetype's, `92-gallery.js:19`) added to the reach, as `E.inArc` adds it.
   Made at A6, from the review (`60-toys.js` `swing`): standing still, each SWING turns him to the nearest dummy within
   the thrust's reach, as Emberdeep's aim assist turns its hero to the foe nearest (`src/emberdeep/20-hero.js:204-208`):
   a key or a stick leaves him facing the way he walked, where only the spin (all round) landed and the thrust's
   finisher almost never came; group 18 swings from the ring facing away.
4. Walking is browsing: a ring glows under every station, **!** marks bob over stations with untried notes, and
   stepping onto a ring shows its name over it; USE, a click or a tap opens its card (a card that opened by itself
   would take the next Enter as Play: section 5's group 6 opens one with Enter).

**Verbs:** **USE** (the action `confirm`; its touch label follows what is near: OPEN, LIGHT, TALK or USE), **SWING**,
**WAYSTONE**. A cold brazier and a pad are found by a near test of the toys' own, run before `nearest()` in the hall's
update: `nearest()` reads only `P.places` (`99-start.js:3-7`), and as places they would also be ringed, drawn by
`PROP` and `TALL` and dotted on the map (`20-world.js:159`, :171-173; `40-cards.js:340-341`), while `openPlace` hands
an unknown key to `card()`, which opens nothing (`40-cards.js:184`, :323). Their prompt and touch label are new lines
(`front.prompt.light`, `front.prompt.use`; `front.touch.light`, `front.touch.use`). The pad's tip, the embers' count
and the toys' prompts all go in `hudFor`'s one `ui.hud()` call (`99-start.js:64-69`): each call hides what it leaves
out, so a tip set anywhere else is gone at the next step.

**Toys.**
- *Braziers.* The Hall's four burn from the first frame (the flagship look is Emberdeep's lit title room). Six cold
  ones wait at fixed cells in `plan()` (blocked): one each in the Forge, the Vault and the Workshop, two on the road,
  one in the Gate's apse. LIGHT one and it catches, with embers and a chime; all six make the Gate's fire roar. Kept in
  `front:braziers`.
  Made at A6 (`60-toys.js` `gateSize`): the Gate's fire is 1 plus .07 for each brazier lit and .03 for each ember found,
  .15 more while all six burn, and a burst of up to .35 more for 1.6 s as it roars (the sixth) or flares (the seventh
  ember), with a ring of sparks and a spray of embers there; its flames' height, its halo's radius and its light's
  radius go by it (its light's intensity by half as much), and its flames are held under the lintel's top plus 6, so a
  roaring fire licks over the lintel rather than towering past it.
- *Embers* (the seven to find; in code a name of their own, never `EMBERS`, the brazier particles at `05-look.js:46`,
  nor `SPARKS`, `60-toys.js:30`: the parts share one scope, 4.5). Seven hide at fixed cells (`plan()`; never in the
  Annex, which only an overflowing list makes): one each on the road, in the apse, the Forge, the Vault and the
  Workshop, one behind the Board, one behind a pillar (named, never counted by wing: the hall's wings, `10-plan.js:31`,
  include the Board and the Annex, and today's list makes no Annex). Walking over one picks it up, with a sparkle and
  "Embers 3/7" in the HUD; all seven make the Gate flare, and the Wanderer pumps a fist when he stops (Victory Fist
  Pump, `96-hero-clips.js:22`; A3's wish, `60-toys.js:35`: within 3 s of the pickup, standing still, with motion capture
  only, `30-hero.js:40-42`). Kept in `front:embers`.
  Made at A6, from the review (`60-toys.js` `drawFinds`): an ember is drawn in depth, never emissive. Under the canvas
  lighting an emissive draw comes back over the lit frame through all but a wall or a body (section 9, gap 17), and the
  one behind the Board shone on its face on every desktop and TV; lit, the embers now take the floor's light, a little
  dimmer there than on a phone, and the Board hides its own as a phone's does (group 18 reads its pixels).
- *Rune pads,* six round the circle and RESET. Each USE changes the running engine while he stays in the Rune Hall
  (A6 item 4), and a tip shows the public call that did it (a `{code}` value in a line):

| Pad | The call |
| --- | --- |
| VIEW | `game.setView('threequarter')`, and back |
| TURN | `game.rotateView(90)`, a quarter turn a press, back to 0 after four (the yaw, engine:3103; `game.resetCamera()` undoes it, :3106). A4 placed the signs' words, Ilsa and the cut walls from views at yaw 0 only: the hall at each yaw is read on screenshots (the signs' words, Ilsa, the waystone), and group 5's sign check runs at the four yaws |
| WEATHER | `game.weather = { kind: 'rain' }`, then snow, ash, leaves, sand, then `null` (clear skies). Cosmetic, on its own seeded stream (engine:4228-4233), so a replay is untouched; the engine's ash falls across the view, beside the hall's own ash particles (A3). The hall's `enter` sets it again while he stays in the Rune Hall, since the engine clears it at every scene change (engine:4248) |
| LAMP | flips the canvas lighting from the rule's choice: on a phone on, on a desktop or a TV off (its tip `game.lights.enabled = true` or `= false`). The lights follow the pad's own record, never read back from `game.lights.enabled`, since a replay never steps down (`25-lights.js:9-11`). Each flip re-bakes the floor in view, its baked glow in while unlit and out while lit (`floorTex` reads the lamp beside `lit()`, `20-world.js:24-27`, then `map.floors = {}`, as `stepDown` does, `25-lights.js:31`). On a phone the step-down judges LAMP's lights too (`budgetFrame` judges only `lit()` today, :45) and turns them off past 30 ms; from then LAMP lights nothing for the visit (the step-down is one-way: `stepDown` returns once `LIGHT.down`, :30), and its tip says so |
| FILTER | `game.screen.filter = 'scanlines'`, then crt, then the player's own (`game.settings.filter`: Settings › Display › Screen filter writes `screen.filter` too, engine:3707, so a cycle that ended at `'clean'` would throw away a player's Scanlines or CRT). Drawn only at a scale of 2 or more and never under a test harness (engine:740): the test checks the setting, and the look is judged on a device |
| SLOW | `game.timeScale = .25` for 4 s, restored by `game.after(1, …, { keep: true })` (one game second at .25), whose handle SLOW keeps and cancels on a second SLOW and on RESET (`after` returns `{ cancel() }`, engine:3325: a first SLOW's timer would cut a second one short). `leave()`, a waystone jump, `pageshow` and the hall's `enter` already set `timeScale` back to 1 (`50-arrive.js:77`, :193; `40-cards.js:319`; `99-start.js:78`) |
| RESET | restores the view (`game.setView('iso')`, the scene's) and its turn (`game.resetCamera()`, engine:3106; `setView` keeps the turn, :3091), the weather (`null`), the lights (`lightsFor(true)`, `25-lights.js:27`), the filter to the player's own setting (`game.screen.filter = game.settings.filter`) and time (`timeScale` 1, SLOW's timer cancelled); leaving the Rune Hall does too (A6 item 4) |

- Made at A6, the toys' cells (`10-plan.js` `TOY_CELLS`, each clear of every slot, ring and sign, and every one
  reached from the circle: group 18): the cold braziers at (50,59) in the Forge (by its west wall, off every anvil's
  column: in the iso view an anvil's ! stands over the cells behind it, and at A6's first cell, (61,45), the kart
  anvil's ! stood on the bowl and its pick covered the flame; corrected at the review, group 18 now checks each toy
  clear of every ! and pick), (65,34) in the Vault, (8,47) in the Workshop, (30,21) and (34,26) on the road (either side of its
  milestones' column, x32) and (40,8) in the apse; the embers at (34,31) on the road, (19,2) in the apse, (72,41) in the
  Forge's far corner, (70,37) in the Vault's, (2,59) in the Workshop's, (18,41) behind the Board and (38,40) behind the
  north-east pillar; the pads five cells out from the circle's centre, clockwise from the north (VIEW (32,43), TURN
  (36,45), WEATHER (36,51), LAMP (32,53), FILTER (28,51), SLOW (28,45)), and RESET at (32,55), south of them on the way
  to the dummies. A pad is a dark plate on the floor ringed in the runes' teal (RESET's in gold) with a glyph of its own,
  bright while he stands on it or what it set holds; it has no name as a word (4.8). Its near test is 9 units, a cold
  brazier's 24 (any side of its cell), an ember is picked up within 10.
- Made at A6, the HUD's toys (`99-start.js` `hudFor`, `60-toys.js` `padTip`): a pad's tip shows once it has been used,
  while he stands on it: "Ran {code}" (`front.pad.ran`), the call that ran; before a use its prompt alone ("Use") says
  what to do, so a tip never names a call that has not happened (LAMP's adds `front.pad.down` once the step-down has
  unlit the device). The embers' count shows from the first one found ("Embers 1/7") to the end of the visit and on
  every later load that has found one, never "0/7" over a first visit's opening.
- *Runes,* one per To check note round the circle's rim (31 today), each lit when its note is marked tried. All lit:
  the circle flares, a chime, a fist pump.
- Made at A3: the flare's sparks draw on the hall's own stream (`E.rng`: `SPARKS`, `60-toys.js`), never `Math.random`:
  another page's mark flares it (a `storage` event), which a recorded session does not hold, so a counted draw
  (engine:11433-11435) would put the replay off.

**Idle** (never while `game.reduceMotion`, read each step, since Settings › Reduce motion changes it, engine:3714).
The engine keeps no idle time (`input.anyPressed()` is this step's actions alone, engine:1192), so the hall counts its
own, in game time, only while the hall shows with nothing open (no Shell screen, no opening, not paused: the hall's
update runs under a Shell screen, `99-start.js:88-102`), set back to 0 by any action pressed (`anyPressed()`), a click
or tap, a held move (`input.move()`), the pointer moving, a zoom or the right stick (as Emberdeep's title counts,
`90-scenes.js:211-213`), and at the opening's end. After 8 s the Wanderer runs Emberdeep's title kata in the air
(`titleKata`, `90-scenes.js:178-188`, copied with provenance and drift-checked: a 12 s pose loop with no hits, each
move stretched to .6 s). After 30 s, one loop of a camera-only tour (the road, the Gate, the Forge, the Vault, the
Workshop, back): the follow off and `game.focus` stepped at a fixed zoom, as the opening's pan does (`50-arrive.js:145`,
:156; the follow re-focuses after every update, engine:3617-3621). Any input ends it, and the follow comes back on
(`game.follow(hero)`, as `openEnd` does, :182).
Made at A6 (`60-toys.js` `stepIdle`): the idle kata starts at its loop's first move (`titleKata` read from 3.2 s in,
where its slash begins, `IDLE_AT.moves`), so at 8 s he swings at once rather than 3.2 s later; the tour runs its stops
at 140 units a second, each leg eased (`inOutCubic`, at least 2 s) and a 1.2 s pause at each stop, about 30 s in all,
its last leg back to him; once round, the follow comes back and the kata goes on, the tour not again until an input
has reset the clock. The clock is set back by a walk he was sent on and by a swing under way, as well as by input; a
Shell screen holds it (not counted, not reset) and ends a kata or a tour.

**Small rewards:** the Board's plaque counts down; the bar reads "To check · 4 left"; Ilsa's line changes; the Gate's
fire grows with the braziers and embers (its halo, flames and light, never a re-bake: 3.8's Lights).

**Left out on purpose:** scores, timers, fail states and locks (every station is open from the first frame, and no toy
gates a page); a gameplay attract demo; section 10's list.

### 3.6 Navigation and returns

**The waystone is the directory.** Ilsa's stone (44,46) opens from anywhere with △, T, the WAYSTONE button or the
pause menu's Directory: two short Shell lists, never tabbed (Q and E switch tabs only on a tabbed screen,
engine:10226) and never a dense web screen (`docs/CONTROLS.md:23`):
1. the wings with their counts: To check · 27 left, The road (5), The Forge (27), The Vault (8), The Workshop (4),
   [The Annex (n)], Every page;
2. that wing's stations, paged.

Picking one carries the Wanderer there with a swirl and opens its card; the directory reopens at the wing used last.
It is the pad's path to every page: the map's pick is pointer-only (engine:10563-10565).

**The map.** M, Tab, Create (Pad8) or the touchpad click (Pad17) open the Shell map of the plan, and so does a **Map**
item A4 adds to the pause menu (beside Directory, To check and Every page, `40-cards.js:13-18`: a phone's only way in,
with no `.esh-hb` button, 3.8), with the wings, the **!** marks and the Wanderer. A click on a station closes the map
and carries the Wanderer there with a swirl, opening its card, as the directory does (`jump(key)`,
`40-cards.js:317-321`). A click on open floor closes it (`ui.hide()` first: `onPick` runs with the map still open,
engine:10565, and an open screen ends a walk, `30-hero.js:27`) and walks there. A walk across the map takes up to
about 21 s today (from the Gate's ring to the Far Gate) and nears the 30 s give-up with an Annex (`30-hero.js:32`). On
a coarse pointer the map is about 4 CSS px a cell (the Forge's anvils 12-16 px apart at 390x844), so a tap there opens
the directory at the nearest wing (`directoryAt(w)`, `40-cards.js:315`) rather than picking a station. On desktop and
TV the Shell's minimap sits bottom-right (engine:10147); a click on it opens the map.
A call, flagged with A4's others (made in A4's facts check, 68e5de2): the plan as reviewed had a click or a tap on a
station walk him there; a jump with a swirl, as the directory's, spares the walks of up to 21 s, and on a phone a tap
opens the directory, a station there being a few pixels across.

Made at A4: a click picks the place whose thing is within 1.2 cells of it (the nearest), else walks to the cell's
middle if he can stand there; a click on a wall or the void does nothing. The map shows a dim dot for every place, so
a station can be aimed at, and over each place with a note left a diamond in the **!**'s colour labelled **!**. The
wings' names sit on each room's open floor, clear of its stations (`MAP_AT`, `40-cards.js`); the road's in the apse,
where the road ends at the Gate, since the road itself is five cells across; the Annex's only where the list makes
one. The pause menu's **Map** comes right after Directory; the screen is titled "Map of the hall", its words saying
what a click does (on a coarse pointer, what a tap does). "A coarse pointer" is read as the lights read it
(`LIGHT.rule`, `25-lights.js`), so the minimap shows and a click picks a station exactly where the lights are lit.
The minimap takes no fog (the Shell's minimap draws the cells only, so its void and floor share a colour there): the
large map is the one that names the wings. On a screen wider than tall (a TV, a desktop, a phone on its side) the
map stands beside its words, as tall as the screen (a grid in `page/head.html` under a container query on the Shell's
screen), 959x803 CSS px at 1920x1080 against 440x368 stacked; upright it stays under them, capped so nothing scrolls.

**The list view.** `#list`, the bar's Every page, L, or the pause menu's Every page show today's list in place:
`html.listview` shows `main` and hides the canvas, the touch buttons go, and the bar's Every page becomes **Back to
the hall** (`#hall`). The hall switches to a list scene whose input map holds cancel (Escape, Backspace, Pad1: A1's `LIST_KEYS`,
`src/front/00-core.js`) and, from A2, the pad's d-pad up and down (the previous or next link, focused and scrolled to)
and Pad0 (follow the focused link), each under an action name of its own, never `start` or `pause` (`Input.use` adds
`Act:menu` to those: section 10), so Tab, Enter, Space and the arrows stay the browser's.
Without the switch the list would be trapped: the engine calls `preventDefault` on every bound code (engine:854-858),
and `stop()` only cancels the frame (:3463). ○, Escape or Back to the hall return. `?list` is today's page with no
engine at all.

**Deep links.** The hall reads `location.hash` at start, on `hashchange` and on `pageshow`:

| Hash | What happens |
| --- | --- |
| none | the hall (until A5's flip: today's list) |
| `#hall` | the hall, in every part |
| `#at/<section>/<slug>` | arrive at that station |
| `#gate` | the Gate's card |
| `#board` | the inbox, at the page of the next untried note, its row focused |
| `#board/<slug>` | a return from a note (below): the note marked tried, then the address settles (`replaceState`) on the next note's card, `#at/<key>`, or on `#board` when none is left, so a reload marks nothing again |
| `#wing/<section>` | the directory, at that wing |
| `#<page id>` | arrive at that page's station (one outside To check first); until A5's flip, today's list |
| `#list`, and `#<section id>` for every section of `labs.json` (today `#check`, `#line`, `#kits`, `#keep`, `#temporary`) | the list view, scrolled to that section (the IIFE gives each section its id, :127); the hall reads the ids from `__play.labs.data.sections` (`__play.lists` holds the same forms, 4.3) |
| anything else | the Wanderer put on the circle, and a toast (an address that names one of an object's own properties, `#at/constructor`, is anything else too) |

`plan()` throws when a section id equals a hall word (`hall`, `gate`, `board`, `at`, `wing`, `list`) or a page id.

**Leaving** (Play, or a link on a card):
1. `E.store` `front:left = { key, v, lang }` (no date), where `lang` is the address's `?lang=`, if any (and, made at A7,
   `page`, the page left: below);
2. `history.replaceState` to `#at/<key>`, or `#board/<slug>` for a note;
3. a 0.35 s swirl in game time with the portal sound (a plain fade under reduced motion);
4. `anchor.click()` on the list's own anchor, so the address is exactly the one the list opens. Or, on an anchor the
   hall makes from that anchor's `href` with `withParam` (`00-core.js` since A7: another hero's Continue at the Gate,
   `character=<id>`; Open and record, `record=1`), put in `document.body`, hidden, only while the `leave` scene clicks
   it, then taken out (`leaveScene`, `50-arrive.js`); never in `#list`. With `?lang=` in the address the hall clicks a
   copy with `&lang=` put before the `#` (a made copy of a made anchor for Open and record).
   Made at A7 (a call, its own commit): under `?lang=` the list's own anchors carry it. Once the plan has read their
   addresses (a route keys a note's tried mark, `40-cards.js` `HASH`), the hall's start puts `&lang=` before each `#list
   a`'s `#` (`carry`, `00-core.js`; `99-start.js`), so a page followed in the list view (a click, Enter, the pad's ✕),
   opened from another tab, or left by a card's Play or link opens in the address's language, and the leave scene clicks
   the list's own anchor there too; a copy is made only for an anchor the hall makes without it (Open and record's). No
   anchor is added, and without `?lang=` `#list` is the list's own, letter for letter (labs-test reads it so). The
   other way the plan offered, a click handler that copies each followed anchor, would leave a new tab or a copied
   address in English.

**Transitions.** Iris and swirl are `game.go` transitions (engine:3520-3535); `seconds` is each way. Entering a scene,
the hall again included, clears the weather (engine:4248), the particles and the camera's follow (:3552), and the
timers and tweens not kept (:3549, :4048), and it resets the scene's view and start zoom (:3554, :3563). A waystone
jump is `game.go('hall', { at: key }, { fade: 'swirl', seconds: .35, at: { x, y, z } })`. The hall's `enter(data)` sets
the follow again (the ash is particles, A3, never the weather), plus the VIEW, WEATHER and LAMP pads' choices while the
Wanderer stands in the Rune Hall (A6 item 4; TURN needs none: the yaw outlives a scene, engine:3103, kept by `setView`,
:3091, and `rotateView` adds to it). SLOW's restore and every toy tween take `{ keep: true }`. A fade steps on the
scaled `dt` (engine:3509-3510, :3594), so `leave()` and a waystone jump set `game.timeScale = 1` before `game.go`.
Leaving swirls out for .35 s into a `leave`
scene whose
`enter` clicks the anchor (the old scene freezes while it fades out, :3594). `go()` plays no transition before a scene
runs (:3534), so a reload's iris starts from a `blank` scene that draws only the background: `game.start({ scenes,
scene: 'blank' })`, whose first update calls `game.go('hall', data, { fade: 'iris', seconds: .3, at })`; the iris closes
unseen on the frozen blank for its first .3 s (:3594, :3539) and opens on the hall in the next .3 s.

**Coming back** to the station left:
- The browser's Back lands on `#at/<key>` or `#board/<slug>` on the address as it was, its path and query kept
  (`index.html#at/<key>`; `index.html?lang=fr#at/<key>`): `leave()` replaces only the hash (`50-arrive.js`), and
  only a carried page's All labs gives `?#` (below). So does the hub's back, if it steps the frame's history (owner
  question 10). A bfcache restore comes through `pageshow` with `persisted`, in the `leave` scene (Transitions,
  above): entering it cleared any pause (engine:3549), and `pagehide` paused it only if that scene is pausable
  (`pauseReason` `'focus'`, engine:3200, :3177); nothing resumes it (:3176). After its own leave the hall calls
  `game.resume()` if `game.paused`, whatever the reason (it was the hall that left), clears its Shell stack and
  leaving state, goes back to the hall with an iris (`game.go('hall', { at: key }, { fade: 'iris', … })`, 3.1), and
  opens the return's card: the station's own, or after a note the next note to try's (3.4).
- A carried page's All labs lands on `?#<page id>`: `prepare(html, ids, self)` maps a carried page's `labs.html` and
  `index.html` links to `'?#' + self` (D127, landed in A1: `tools/play.mjs:65`; `pack` passes each page's id, :190,
  and the root's own run and late parts are prepared with none, so theirs stay `'?'`, :196). The pages with one: arena (Emberwell),
  perspective-lab and stress-test (milestones), mocap-lab and asset-lab (benches), emberdeep (the Gate: Settings,
  **All labs ↗**).
- `front:left` refines the arrival when its page matches. Nothing needs storage: with storage blocked the hash alone
  brings you back (section 5's group 7, with `localStorage` throwing: by Back from A2, by All labs from A5).
- On a return the left record describes (the hash names its page or key) with no `?lang=` in the address, if
  `front:left` has a `lang`, the hall puts `lang=` back into the address with `history.replaceState` and calls
  `E.lang.load()` again (engine:1844), and `fillPage` on the bar, before the game starts (`returned()` in
  `50-arrive.js`, run at the hall's start in `99-start.js`); it then clears `front:left`. Every word the hall shows is
  worked out as it shows, so all of them come back in that language. What the engine made at `new E.Game` (`00-core.js`,
  before that start) does not: the corner's menu label (engine:3864, shown on a phone) keeps the language of the
  address as it came.
  A7 either logs this or puts the language back before `00-core.js` makes the game (A7 item 1). With storage
  blocked, the browser's language shows.
  Made at A7 (a call, its own commit): the language goes back before the game is made. `front:left` names the page
  left too (`{ key, v, lang, page }`, `leave()`), so `00-core.js` can tell a return it describes (`#at/<key>`,
  `#board/<slug>` or `#<page>`) before the plan is made: it puts `lang=` into the address and calls `E.lang.load()`
  just before `new E.Game`, so the corner's menu label comes back in the language with every other word (section 5's
  group 7 reads it as `[Méñú ··]` after an All labs from `?lang=en-XA#at/line/emberwell`). `returned()` still checks
  the record against the plan and forgets it, and puts the language back itself only for a record with no `page`,
  left by v0.114.0 or earlier (after the game is made: its corner keeps the address's first language).
  Made at A7, from the review: any load forgets the record, whether or not it describes it (`returned()` at the start,
  a list view's start, a back-forward cache restore outside the `leave` scene). The bar's Play Emberdeep leaves the hash
  as it was (its Back comes to the hall as it was left, not to the Gate's card), so its Back describes no return, and
  the record it kept brought that language back to a much later All labs from a page left without one. Only a
  station's leave and the bar's Play Emberdeep (once the hall runs) write `front:left`: a page followed from the list
  view carries `?lang=` out (A7 item 2) but comes back by its All labs in the browser's language (Back keeps it).
  Section 5's group 7 reads both: the bar's Play and Back leaving no record, and a list view's start and a restore in
  the hall scene forgetting one.
- Scarfrunner, the Vehicle Lab, the Track Lab and the starters (`?play=2d`, `?play=3d`) have no labs link: their way
  home is Back or the hub (owner question 5).

**The one-tap rule.** One tap or press from the first paint: To check and Every page (the bar, C and L, the pause
menu). Any page is two: Every page and then the page. By the hall itself a page takes more: a note three (To check,
its row, Play), any page four or more by the waystone (TRAVEL or T, a wing, a station, Play). `?list` stays the
literal list. `DOCTRINE.md:188` is amended to say so (D132, A5). Section 5's group 3 taps To check before the hall
runs (from A5), group 14 during the opening, and group 4 Every page while the file loads.

**The To check flow.**
- On a phone: tap **To check · 27 left** (it works during the splash and the opening, a real link above the canvas,
  and it ends the opening); the inbox opens at the page of the first untried note, its row focused; tap it, and its
  card opens with Play focused; tap Play, or Open and record; come back (Back, the page's All labs, or the hub's back
  if it steps the frame's history): the hall marks the note tried, lights its rune, and opens the next untried note's
  card with Play focused. One tap per note after the first. Mark untried undoes a mark; Copy a note puts a ready
  report on the clipboard.
- On a TV: L1 (the inbox) or the pause menu's To check; ✕ on the note, ✕ on Play; back in the hall, ✕ again plays the
  next. ○ goes back, △ opens the waystone, ✕ on Open and record records that one load (saved from that page's pause
  menu before coming back: 3.4).

### 3.7 The engine on show

The front door is a live demo of the engine, on its public API only.

| Part | What the hall uses |
| --- | --- |
| Scenes | `E.Game` scenes: the hall, and the list scene with its own input map |
| Camera | iso and three-quarter views (`setView`, `rotateView`: engine:3092-3106); the player's own zoom (wheel, -/=, pinch); `game.focus` pans; `go()` with an iris or a swirl (engine:3520-3535; what a scene change resets: 3.6's Transitions) |
| World | `E.TileMap` with chunks and cut walls; `E.tex` floors with baked glow; `E.PROPS` (sign, crystal, pillar, banner, door) and `E.SHAPES` (anvil, table, crate, fence: `20-world.js:79-89`, :120, :125); Emberdeep's braziers as Emberdeep draws them (`queueBrazier`, `05-look.js:41`). If A4 should also show torch, cobweb, chest, lantern, bench, shelf and barrel, give them wing cells in `plan()` (section 10: blocked before `20-world.js:44`) |
| Logo | `E.font.title` |
| Lights | desktop and TV: `game.lights` (canvas lighting: pools of light, no shadows; shadows need `game.enableGPU`, out of scope in section 10) from the braziers, the rune light and the Gate; phones: baked glow and emissive discs |
| Particles and weather | embers, dust, sparks (`game.particles`, `game.hitFx`); ash over the Gate: `game.particles` emitted over the Gate and the road at a fixed rate in update (like the embers), or `game.weather = { kind: 'ash' }` set only while the camera frames the road and cleared when it leaves (and set again in the hall's `enter`); `game.weather` for the WEATHER pad |
| Characters | two `E.Humanoid`s: the Wanderer in `HERO_LOOK` with the cape (`20-hero.js:10-13`), Ilsa as Emberhold draws her: a heroic build (size 1.02), armour, a tunic, a blonde ponytail under a gold circlet (no helmet), a cape, a sword, and a teal lantern raised in her left hand (`src/emberdeep/56-town.js:1216-1258`, `townNPC('ilsa')`: her rig :1219-1220; the circlet `ilsaCirclet` :1204-1215; the lantern as `paintItem` draws it, :829-833, held up by the rig hook's IK, :786-805 and :1227; its light `L.add(…, 52, .65 × fl, { color: '#6fd6cc' })` with her own `fl = .9 + .1·sin 7t·sin 3.3t`, :1244-1246; copied with provenance). `55-town-core.js:107-109` is the fallback green's waykeeper, built only when no `TOWN.build` is set (`90-scenes.js:272`), and `56-town.js:1841` sets one |
| Motion | motion capture (`src/mocap`): `Land_Three_Point` and Victory Fist Pump, driven as `96-hero-clips.js` drives them; `30-hero.js` loads the clips when it first needs them, after `__play.late` has run (`Mocap.load(window.MOCAP.HERO)` then, null before), never at load time as `96-hero-clips.js:30` does: the late parts run after the hall's part; `E.Combo` for the kata, its `state` given to the rig as `attack` in `poseHero` (`30-hero.js:48-52`). A swing stops a playing clip at once (`HCL_stop(h, .07)`, as `96-hero-clips.js:102` does for any action: the hall stops a clip only when he moves, `30-hero.js:44`, and a clip drives his whole body, :103), and a wished celebration waits until the chain is idle (`!combo.busy` added to `30-hero.js:42`'s test, as `96-hero-clips.js:95` waits for `!h.act`). His swing's ribbon is drawn by `hero.rig.drawSmear(r)` in `drawHero` (`90-scenes.js:236`, engine:5418; `30-hero.js:54-58` draws none); the landing's fall is Emberdeep's `dropIn`, copied with provenance (`90-scenes.js:123-130`: gravity 520, then a .35 s crouch), the same with Mocap or without: Mocap adds only `Land_Three_Point` at touchdown (`96-hero-clips.js:39`, :91), and `30-hero.js` reads `hero.z` in `rig.update` and `r.actor` (3.1); the dummies' wobble is Emberdeep's training-dummy spring, copied with provenance (`src/emberdeep/92-gallery.js:18-23`: `hit(ang, k)` adds velocity, `update(dt)` springs back at 90 with damping 7, the lean clamped to ±1.2) |
| `E.Shell` | cards, the waystone directory, the inbox, the pause menu's items, toasts, the map (its void blacked out by a `fog` of the plan's floor, `20-world.js:15`, and its canvas capped by the hall's own CSS so the map screen fits a 16:9 window without scrolling; `onPick` reads the canvas's drawn size, engine:10565) and minimap, the HUD counts |
| The controls standard | glyphs by `input.label`; `touchButtons` and `touchSet` relabels; the pad; the corner button; one action per key |
| Words | every word a line: `E.t`, `?lang`, the en-XA pseudo-locale |
| Sessions | `?record=1`, Save session, exact replays (`tools/replay.mjs`) |
| Comfort | `game.timeScale` (SLOW), `game.screen.filter` (FILTER), reduced motion |

How it teaches: each wing's sign carries its name (today the name alone: `signWords`, `20-world.js:55`) and, beneath it,
a line saying what lives there, wrapped with `E.font.wrap(line, 160)` (engine:1702: three rows for the Forge's and the
Workshop's, two for the Vault's and the road's; unwrapped, three of the four are wider than a phone's 320 px), each a
`front.wing.<id>.line` line (the Forge: "Each anvil is a starter kit: one genre in one file, on the public API"; the
Vault: "Each rift is a 3D slice: the same game API over a real 3D world"; the Workshop: "The tools the engine is made
with, and prototypes still being judged"; the road: "Every game that led to Emberdeep"). A4 adds them with the wings
(items 1-4). Each card carries its entry's `what`, and a note's `look`. Each pad shows the call that changed the hall,
so a person or a model learns the API by touching it. The Vault's notice says what 3D needs and costs, and Ilsa explains
the waystone. That is how Shardfall's rooms teach: what the room shows, what to try, and the controls in the glyphs of
the device in use.

Made at A4: the sign's words stand above the sign, the name and its line beneath it, both on the overlay (the name
in the sign's pale gold, the line dimmer), so neither covers the board; the line shows always, not only when near,
since it is what tells a first-time visitor what a wing holds. The Annex's sections' signs and its name carry no
line (the list's sections have none). Made at A4, from the review's screenshots: the Forge's sign stands at (45,54)
and the Workshop's at (18,50), south of their doors' mouths (`10-plan.js` `SIGNS_AT`); north of them, at (45,49) and
(18,45), the words, drawn over every figure, covered Ilsa and the Wanderer at the waystone and ran into the Board's
name, in both views.

### 3.8 Devices

**Pad and TV, at ten feet.** The hall's Shell takes the engine's default scale, which grows with the window
(`40-cards.js:13`; engine:10231-10232: 2.19 at 1920x1080, 1.46 at 1280x800, 1 on a phone), and its screen buttons are
at least 44 px. At 16:9 sizes a page of 6 rows with its ◂ Previous and Next ▸ overflows the panel: 374 CSS px of
content at 1920x1080 for about 535 (engine:10152, :10156, :10159, :10169; the directory's wings screen, about 440, too).
So the TV pass fits a page to the panel (rows a page from the room it has) and checks `.esh-mod`'s `scrollHeight`
against its `clientHeight` at 1920x1080 and 1280x800. The bar gets a ten-foot size of its own in CSS, since the
Shell's scale does not reach it (`page/head.html:13`); the engine's 44 px corner button stays as it is (no engine
edits). One action per key
(`docs/CONTROLS.md:58`), but for the pairs the engine's menu keys make (`MENU_KEYS`, engine:1537-1540: Escape in
cancel and pause; Enter, NumpadEnter and Pad9 also in `start` where the map keeps it, as `ADV_KEYS` does; group 11);
the keys mirror the adventure kit's `ADV_KEYS` (`src/starter/10-adventure.js:160-162`):

| Action | Pad | Keys |
| --- | --- | --- |
| move | the stick, the d-pad | WASD, the arrows |
| confirm (USE) | ✕ Pad0 | E, F, Enter, NumpadEnter, Space, Z |
| cancel | ○ Pad1 | Escape, Backspace, K |
| swing | □ Pad2 | J, X |
| waystone | △ Pad3 | T |
| inbox | L1 Pad4 | C |
| map | Create Pad8 (a tap) and the touchpad Pad17 | M, Tab |
| pause | Options Pad9 | P, Escape |
| the list view | | L |

- USE's action is `confirm`, as in `ADV_KEYS`: a Shell screen presses its focused button only on `confirm`
  (engine:10801, :10811) and holds every other action back from the game while it is open (:10803), so Enter, Space
  and ✕ bound under another name would press nothing on a card or list. Its touch button is relabelled with
  `touchSet('confirm', E.t('front.touch.open', …), near)`, as the adventure kit does
  (`src/starter/10-adventure.js:336`), not with an `action.confirm` line, which would fix confirm's one touch name for
  every moment (`_actionCaps`, engine:1050, read by `input.label(a, 'touch')`, :987). The Shell's hints name no action
  (:10597-10603), and confirm is never a Controls row (menu actions are not rebindable, :940).
- `escape: 'back'` (read only in a pausable scene with Escape in pause, engine:3596) lets Escape reach the scene's own
  `back()` before the pause when no Shell screen is open; a Shell card closes on cancel by itself (engine:10801-10812).
- Pad17 is bound beside Pad8 by hand (`docs/CONTROLS.md:64`: the touchpad opens the map, always with another button as
  well; the engine's `THIRDPERSON` map lacks it, engine:1584-1587; Emberdeep binds it too, `00-core.js:42`). Pad16 (PS)
  is never bound; Create's quarter-second hold and the Create+Options chord are the engine's (engine:1427-1434).
- At the first pad input (`input.lastDevice` becomes `'gamepad'`: engine:1120, :1388) the bar fades to 0.35 in the
  hall only (`html.front`). The list view's pad focuses the bar's own links (`55-list.js:7`), so there it stays whole.
  Glyphs: the Shell's hints already draw ✕ and ○ for a pad (engine:10597-10604, PlayStation symbols by default, :839).
  Any keys strip the hall adds names actions as `{ act }` (`ui.hud({ keys })`), never a written key.
- A click on a station walks there (a BFS over the plan's walkable cells) and opens it. The wheel and -/= are the
  player's zoom.

**Touch, upright.** `camera.tall` 1 (A4; engine:3362-3365; read at :3139 while `game.upright`, :3131; what it frames:
3.2). The stick on the left; USE and WAYSTONE (its touch label TRAVEL: WAYSTONE clips in a 62 px circle) on the right
(`99-start.js:76`), and SWING from A6, with the kata (`touch: { buttons: ['confirm', 'swing', 'waystone'] }`, always
shown, so USE alone comes and goes, at the row's far end: engine:1039-1043; its label is `action.swing`'s,
`00-core.lines.json:5`, through `_actionCaps`, engine:1050), all
`touchButtons` (engine:1034-1047) of at least 44 px (the player's Button size, 62 by default, 44 at least, engine:3726), USE relabelled by `touchSet` and hidden when nothing is near.
No in-play prompt names SWING today (`hudFor`'s is by act `confirm` alone, `99-start.js:67`; the pause menu's controls
list it): by the dummies `hudFor`'s prompt names SWING's key or button (`{ act: 'swing', label: say('action.swing',
null, 'Swing') }`) as USE's names a place's, and not on touch, where SWING's own button says it.
None of the touch buttons is an `.esh-hb` HUD button (about 27 px, engine:10128-10134). The Shell map is a pointer's:
on a phone its pick is about 4 CSS px a cell (one canvas, engine:10563-10565), no 44 px target, so its way in there is
the pause menu's Map, and a tap on it opens the directory at the nearest wing, never a station (3.6). The bar's links
run along the
top, 44 px tall and at least 60 px clear of the engine's corner button. While a Shell screen is open the bar is
hidden or kept clear of it: it stands over the Shell (z-index 41 over 20, `page/head.html:12`, engine:10124), over
its Back at the top left (engine:10154, shown on any screen over another, :10582) and, wrapped to two rows on a phone
(`05-look.js:118-119`), over a tall card's top (the Shell starts its screens at 60 px, engine:10152). A tap on a
station walks there. On a page of its own, the phone's
back gesture closes a card (engine:3207 pushes the guard, :3211 reads it; `game.back()`, :3237-3243: an open Shell
screen first, then the scene's `back()`, then the pause menu). Inside a frame such as 52in1's, the engine installs no
guard, the gesture steps the page's history, and a card closes with its Back or ○. On `html.front`, already since A1
(`page/head.html`): `overscroll-behavior: none` (the engine sets it too, engine:3876), the canvas's `touch-action:
none` and the bar's `manipulation`, the bar's top and left inside the safe area, and the stage fixed at `inset: 0`,
which follows the browser's bars as `100dvh` would. A4 adds the bar's right-hand reserve with the insets: `max-width:
calc(100% - 128px - env(safe-area-inset-left) - env(safe-area-inset-right))` (today `calc(100% - 128px)`,
`page/head.html:12`), so it stays 60 px clear of the corner's menu button on a notched phone on its side. On its side:
the same without the tall zoom, the bar compact.
Made at A4, the phone pass (`page/head.html`, `40-cards.js` `shellChanged`): the bar is hidden (`html.front-shell`,
`visibility: hidden`, its place kept) only while a Shell screen lies under it, measured on every change of the
Shell's screen layer (a `MutationObserver` on `ui.root`) and on a resize: the Shell's Back (on any screen over another)
or the open screen's panel meeting the bar's box, or Copy a note's box showing. Over a screen clear of it (a short
card, the pause menu on a phone, any screen on a desktop that starts below it) it stays, so its Every page still
closes an open menu (section 5's group 4). Where the Shell's toast comes down from the top (wider than 640 px: a phone
on its side, a desktop, a TV) it comes 48 Shell px lower, below the bar, which covered Ilsa's name on a phone on its
side, and goes 48 px higher (the TV pass: else its last lines stayed showing under the bar once gone; group 17). On
its side the bar takes one row (844 px wide, 47 of inset each side: about 420 px of links in 622), so it needs nothing
more to be compact. The page has no touch gesture of its own (`touch-action: none` on `html.front` and its
body; a scroller, a tall card's box or the text box, gives panning back to what is in it, and a pinch on the bar or a
card no longer zooms the page), and is `100dvh` tall where the browser knows it (100% else). A call, flagged with A4's
others: the plan as reviewed asked for `touch-action: manipulation` on `html.front`, which keeps pinch-zoom; `none` was
chosen because a pinch on the bar zoomed the page fivefold under `overflow: hidden`, stranding the player, while the
canvas had been `none` since A1 and the Shell's screens already pan only (`.esh-sh *{touch-action:pan-y}`,
engine:10153), so the bar's pinch is all it takes away: no pinch-zoom of the bar's words on a phone (the trade-off).
Made at A4, from the review: under 640 px the engine stands the HUD's tip mid-screen (`bottom: calc(var(--pb) +
262px)`, engine:10150), where on an upright phone a scaffold's question, 8 to 10 lines, covered him and the scaffold
he stood at; the hall stands it under the bar instead (`page/head.html`, its top the bar's foot plus 8 px,
`--front-bar-b`, which `shellChanged` keeps as the bar wraps, `40-cards.js`). Every target the hall makes
is 44 CSS px or more at 390x844@3 and is what a tap at its centre hits; group 12 tests each, the safe areas with
Chromium's own inset override (`Emulation.setSafeAreaInsetsOverride`) and the gestures as touches a phone sends
(`Input.dispatchTouchEvent`).
Made at A5, from the flipped root's screenshots at 1920x1080: on a later visit the logo stands over the circle until
the first input (3.1), and Ilsa's line ("Back already? …", 6 s) came down from the top over it, the toast across the
logo's words. Wider than 640 px, while the logo is to show, a toast now comes up from the foot of the screen instead
(`html.front-logo`, `99-start.js` `logoToast`, drawn only; `page/head.html`), clear of the logo and of the TV's
minimap, and keeps that place until it has gone (.5 s after), so a key that fades the logo never moves it; its place
changes only while it is hidden, with no slide. An upright phone keeps its toast at the foot, where the logo never
reaches. Group 14 tests it at 1280x800 (a reload's iris).
Made at A4, from the Shell's screens measured at 1920x1080 (the TV pass, `page/head.html`): in one column a page of
the inbox or of a wing overflowed its panel by 173 Shell px at the Shell's default scale (2.19), the directory by 69,
the pause menu by 66 and a note's card by 339, and a page fitted to the room (rows a page from it) held three rows. So
on a landscape window 900 px or more across and 500 or more tall each of the hall's screens stands in two columns, its
words (kicker, title, text, footer and hints) left and its buttons right, in a panel 780 Shell px wide; where the
Shell's scale is 1.22 or more (the window 1,070 px or more across and 602 or more tall) its buttons are 36 Shell px
tall with 6 between: 79 CSS px at 1920x1080 and 53 at 1280x800, never under 44. A page keeps its six rows (`PER`), and
the directory, a page of the inbox and of a wing and the pause menu stand unscrolled at 1920x1080, 1280x800 and
1024x768 (group 17 reads them and the map at the first two sizes). A note's card does not (corrected at the review: the
one note first measured was short): its buttons all stand beside its words, but the words of 28 of the 31 notes run
past the panel's foot at 1920x1080 (the road's by 517 px), 24 at 1280x800 and 15 at 1024x768, and the Shell scrolls a
panel only to keep the focus in view (engine:10593, :10829), so a pad never reached their last lines (Look for, the
tried mark, the 3D notice, Open and record's save): the right stick scrolls them (below). The
settings, the controls and the map (`.esh-wide`) keep their own layouts, and a phone, upright or on its side, its one
column. The buttons stay one list in one column, so the d-pad (which steps the Shell's focus through a list, never a
grid) moves down them as before.
Made at A6, from the toys' screenshots (`page/head.html`): the Shell stands its tip at the screen's middle with
`left: 50%`, so it shrank to half the window's width: RESET's call ran to nine rows on an upright phone and four at
1920x1080, its top over his feet. A hall's tip is now as wide as its words, up to 34em (the window less its insets
where that is less), so RESET's call takes four rows on a phone and three on a TV, and a tip stands clear of the TV's
minimap at the bottom right; a scaffold's question takes fewer, longer rows too. And on a screen 640 px or narrower
the HUD's column (the embers' count, at the top right) stands under the bar's foot, as the tip does, and hides while a
tip shows there: the bar's second row had run under "Embers 7/7". Made at A6, from the review: the tip had stood below
the count, 54 px lower, where on a 375x667 phone RESET's five rows covered him; group 18 reads it there.
Made at A4, from the review (`99-start.js`, the input hook): while a Shell screen is open the right stick scrolls its
panel (`.esh-sh .esh-mod`), 600 px a second at full tilt (`game.input.padAim`: DOM only, nothing the game reads, and a
replay's recorded pad readings scroll it alike); group 17 scrolls the longest note's card to its last words and back.
The Shell has no pad scroll of a panel's words of its own (section 9).
Made at A4 (`99-start.js` `hudFor`): by a place the hall names USE's key or button in the engine's own glyph, the
Shell's prompt by act (`prompt: { act: 'confirm' }`: E on a keyboard, ✕ on a pad, A with Xbox symbols), under the
engine's Interact, saying Open, or Talk by Ilsa (`front.prompt.*`), at the foot of the screen; not on touch, where
USE's own button says it. The name over a place said where he stood but not which button opened it, and at ten feet
with a pad nothing did.
Made at A4, the TV pass (`page/head.html`, `99-start.js`, `40-cards.js`): over the hall the bar's words grow with the
window as the Shell's do, from 15 px up to 937 px across to 30 at 1,875 (`--bs`, the engine's ten-foot rule), its
links 2.93 times that (44 px on a phone, 88 at 1920x1080) and its gaps with them; the list view keeps its 15 px. A
`game.hook('input')` reads `input.lastDevice` every step, paused or not, and sets `html.front-pad` while it is
`'gamepad'`: the bar fades to .35 in .4 s (at once under reduced motion) and is whole again at a key, a click or a
touch; in the list view, whose pad steps through the bar's links, it stays whole. The Shell's hints are the engine's
own (✕ Select and ○ Back once a pad is in use). The map's pick is a pointer's, so with a pad in use its words name the
waystone's button instead (`front.map.pad`, its `{key}` `input.label('waystone')`: △), read again whenever the Shell
draws the screen for another device. The directory pages by pad as A2 made it: ✕ on Next ▸ turns the page and the
focus stays there, the d-pad steps the rows, and up from the first row is Next ▸; group 17 reaches every station so,
the 75 in about 390 presses. Measured by group 15 at A4 (best of 3, on the build's machine, four times): the desktop's
first frame 172-209 ms; at 390x844 and 4x, 931-1,179 ms; on the slow link a first paint at 180-208 ms and a first frame
at 1.9-2.0 s; at 1x a frame's median cost 4.4-6.2 ms on a phone (unlit), 11-13.3 on a desktop and 11.6-14 on a TV (lit).
Made at A4 (`page/head.html`), one highlight at ten feet: the Shell fills a screen's first button with gold and rings
the focused one with a 2 px line, so once the d-pad moved the focus off the first, two buttons were lit, the gold the
brighter (at ten feet it reads as the cursor). Where the focus shows (a key or a pad moved it) the focused button takes
the gold and the first goes plain; after a click or a tap no focus shows, and the first keeps its gold. Group 17 reads
it.
Made at A4, from the review (`40-cards.js`): the hall's Shell paper is opaque (`theme: { paper: '#0e1216' }`, the
engine's own colour without its .86): over the screen's .8 dim the signs' bright words and Ilsa's toast read through
the map, the directory and a card at ten feet, and a world label through the tip on a phone. Groups 12 and 17 read it.

**52in1.**
- `new E.Game({ fullscreen: false })` (engine:54-55): the hub frames the game, so the home never offers full screen.
  PS and Create+Options stay with the hub.
- `?lang` comes from the hub: `E.lang` reads it (engine:1844-1861), its own picker stays away (:1884), and the hall
  carries it into the routes its cards open (since A2, a copy of the anchor with `&lang=`: `50-arrive.js:89-91`) and
  back from a way home that drops it (`front:left`, 3.6). Two ways out dropped it until A7 (A7 item 2): the bar's Play
  Emberdeep (`page/bar.html:4`) and the list view's links (`#list a`, followed by the browser or by the pad's ✕,
  `55-list.js:19`); A7 carries it on both (the bar's from the first paint, `page/list-tail.js`, and the list's own
  anchors under `?lang=`: 3.6's Leaving, made at A7). The file has a `game-lines` block and no `game-translations` block, so a language it lacks shows
  as English: under `?lang=de`, `E.lang.code` is `en` and `asked` `de` (engine:1850, :1866-1880), and only the address
  keeps `de`; en-XA, the test language, the engine makes itself.
- Storage only through `E.store` (its `my3d2dge:` prefix): `front:left`, `front:tried`, `front:opened`,
  `front:braziers`, `front:embers`; never `clear()`, never the hub's keys. Everything works with storage blocked, its
  marks lasting the visit (owner question 3).
- Nothing uses WebHID or the light bar: inside 52in1 the DualSense reaches a page only through the hub's channel
  (`engine/modules/dualsense.js:7-8`), and the hall needs none of it.
- The file stays at most 14.5 MiB and the head at most 120,000 B (4.8).

**Accessibility.** Every action has a key. The list view is plain HTML with the browser's own Tab and Enter. Shell
cards are DOM buttons with real text. The **!** marks are shapes, not only colour. Sounds are decoration. The bar's
words are real text, translated by `data-line`.

**Reduced motion** (the media query, engine:3005, or Settings › Reduce motion, :3714): no pan (a cut), no idle kata and
no idle tour (3.5), no shake on the kata (the engine's own: `shake()` does nothing under `reduceMotion`, engine:3288,
and `hitFx` shakes through it, :3298), plain fades for the iris and the swirl (engine:3520-3525, drawn so at :3666), the
landing a plain appearance. Embers still drift.

**Lights** (D131).
- Desktop and TV (no coarse pointer): `game.lights`, the canvas lighting (pools of light, no shadows: no
  `lights.caster` calls, 3.7). Braziers r124 at `1.25 * flicker(t)`, using Emberdeep's `flicker`
  (`src/emberdeep/50-levels-core.js:454`: `.9 + .05·sin 13t + .04·sin 29t + .04·sin 7.3t`), t in game time plus a fixed
  phase per brazier (never `Math.random` in draw); the rune light r78 at `.55 + .12·sin 1.7t`, `#4fe0cc`; the Gate's
  fire.
- Lit, everything outside a light falls to `ambient` (the canvas lighting fills the frame with it, engine:2150;
  Emberdeep's title room uses .1, `90-scenes.js:200`, its core .14, `00-core.js:57`). The hall's ambient is high
  enough, or a light stands at the road and at every station, that nothing a phone shows goes dark on a desktop.
  `lights.enabled` is set in the hall's `enter` (where the rule and the step-down allow) and cleared in the other
  scenes' (the renderer lights any scene while it is on, engine:2871-2872).
- Phones (`(pointer: coarse)`): no `game.lights`. The glow is baked into the floor around the braziers, the circle and
  the Gate (fixed at load: `FIRES`, `20-world.js:19`), plus cached emissive discs, whose flicker reads game time, never
  `Math.random`. The six cold braziers' glow is never baked: a phone shows a lit one by its halo (`fireHalo`,
  `05-look.js:88-92`), the same during the visit and on a later load. The Gate's growth (3.5) is its halo's radius and
  its flames' height on a phone, and its light's radius and intensity when lit (`queueGate` given a size,
  `05-look.js:96`; its light, `20-world.js:168`), never a re-bake. Its roar is the fire's look; the sound is a chime
  (3.9's four sounds). The adventure kit has a pointer rule of its own for GPU lighting (on only with `(pointer: fine)`,
  `src/starter/10-adventure.js:154`), and the engine has no "fast lighting" of its own. The hall's rule is canvas lights
  unless `(pointer: coarse)`, so a TV keeps them.
- Made at A3: the ambient is .58 (`HALL_AMBIENT`, `05-look.js`), so no station needs a light of its own; a fire's halo
  is drawn only while unlit (lit, its light is its glow, as in Emberdeep, and a disc over it reads as a glass ball).
- The step-down is render-only: when the median `updateMs + renderMs` (engine:3051-3053) passes 30 ms over 2 s,
  lights go off and the baked glow on. It never touches update, emission or game state, and nothing in the hall reads
  the frame rate. It is one-way: once stepped down, the lights stay off
  for the rest of the visit (a hall that struggled once does not flicker between the two; A3). From A6 it also judges
  the lights the LAMP pad turns on (3.5), whose own record it never changes.

### 3.9 Look and sound

Every value from Emberdeep is copied with a provenance comment and a drift check in `front-test` (section 5).
Emberdeep's files are never edited.
- Emberdeep's core: `bg '#05040a'`, the iso view, the resting zoom 1.25 (`00-core.js:55`, `:82`).
- The Rune Hall title room (`90-scenes.js:189-203`): the pillars, four 2x2 blocks of wall type 2 (:195; Emberdeep's type
  2: h 36, `'#6a6280'` over `'#4a4360'`, line `'#302a40'`, course 10, roof `'slab'`, `50-levels-core.js:228`), added to
  the hall's `WALLS` (`20-world.js:11`, as `PILLAR_WALL`, `05-look.js:14`) and set in `plan()`'s cells and blocked
  (section 10); ambient `.1` (:200; 3.8 on what lies outside a light); the rune light on the circle (:237: `'#4fe0cc'`,
  radius 78, `.55 + .12·sin 1.7t`); the logo (:241: colours `'#fff6c8'`, `'#ffd36a'`, `'#ff8a3a'`, `'#b83a1a'`, depth 3,
  scale 3 below a height of 260, else 4) and the version text's colour `'#6f6788'` (:248, where Emberdeep draws its own
  upper-cased `'v… • build'` at the bottom right; the hall shows `E.versionLabel()`'s text, engine:92, as it is);
  braziers `'#ff9a4a'`, each a light at height 16 with radius 124 (7.75 cells) and intensity 1.25 × `flicker`, on a body
  of radius 4.5 (`90-scenes.js:198`, `50-levels-core.js:454`, `:476`).
- The stress test's rune hall (`src/stress.game.js:43-44`, `:59-66`): wall type 1 (`'#57506a'` over `'#3d3750'`);
  `RUNE` and `RUNE_HI` for the runes and pads; the moss colour.
- Characters: `HERO_LOOK` for the Wanderer (`20-hero.js:10-13`); the characters' colours on the Gate's banners; Ilsa
  as Emberhold draws her (`56-town.js:1216-1258`: the circlet, the ponytail, the sword, the lantern in her left hand;
  3.7), on her own blocked cell beside the waystone, not on its ring.
- Made at A3: Ilsa stands two cells west of the stone, at (42,46), her ring (42,47). Emberhold has her three cells
  east of its stone (`ILSA_AT`, `56-town.js:1202`; `WS`, :40), but east of the hall's stone the Hall's east wall
  (column 46) stands in front of her and hides her feet. She is outlined as Emberdeep's townsfolk are (`drawNPC`,
  `55-town-core.js:62-70`), not seen through walls as the Wanderer is; her lantern's IK runs after each step's pose
  (Emberdeep's rig hook runs it in the draw), at full weight.
- Made at A3: the rune circle stands on a cell's centre (the hall's `CIRCLE`), Emberdeep's on a cell's corner, so the
  braziers stand half a cell over, each on its own cell's centre at Emberdeep's distance from the circle (the pillars,
  whole cells, stand exactly where Emberdeep's do); the Ember Gate is two posts and a lintel of the pillars' stone
  with a sheet of fire between them, its posts blocked cells; the banners hang on the apse's north wall either side of
  it, in Codex's and Dan's colours (`21-codex.js:444`, `22-char-dan.js:518`); moss grows only beside type-1 walls, as
  Emberdeep's rule has it (`50-levels-core.js:323-324`).
- Props: the Forge's anvils glow at their hearths; the Vault's rifts are crystals ringed with drifting motes; the
  Workshop has benches with crates, and scaffolds of fence and planks.
- Particles: embers from the braziers at a fixed rate in update; dust on the landing; sparks on hits (the Vault's motes
  are drawn, not particles: three a rift on game time, `motes()`, `20-world.js:71-78`); and ash over the Gate:
  `game.particles` emitted over the Gate and the road at a fixed rate in update (like the embers), or `game.weather = {
  kind: 'ash' }` (its own seeded stream, engine:4228-4231) set only while the camera frames the road and cleared when it
  leaves (and set again in the hall's `enter`).
- Made at A3: the ash is `game.particles` (grey bits, a few embers among them) over the Gate's apse and the road at a
  fixed rate in update, never `game.weather`.
- The logo: `E.font.title` MY-3D2DGE at scale 3 in Emberdeep's title colours, over the Gate during the opening, its
  top below the bar's measured bottom (`#front-bar`'s `getBoundingClientRect`, in logical pixels: the bar wraps to two
  rows on a phone, `src/front/page/head.html`), never at Emberdeep's top + 5 or 14, with `E.versionLabel()` small
  beneath, as a line too: `E.t('front.version', { version: E.versionLabel() }, '{version}')`, so en-XA brackets it
  (a bare `'v0.111.0 · dev-build'` is a drawn word to `lines-scan`, `tools/lines-scan.mjs:55`). The logo is a line
  (`front.logo`), noted "do not translate". After the opening the same `front.version` line is the waystone
  directory's footer (the `stone` screen's `footer`, engine:10575, set in `directory()`, `40-cards.js:301`, and in a
  wing's, :312).
- Made at A3: the logo takes Emberdeep's scale (3 under a height of 260, else 4), one smaller while the word would not
  fit the width, over Emberdeep's dark band (bg at .55, `90-scenes.js:240`) drawn from the top down to the version's
  foot, so the version's dim `'#6f6788'` reads over any floor. The logo shows on a fresh load of the hall (no card,
  no return) and fades at the first input, an open screen or a step off the circle (`LOGO_A`, `99-start.js`); in the
  opening (D130) it shows from the first frame and starts to fade as his feet touch (3.1).
- Sound (`src/emberdeep/70-audio.js:7`, `:8`, `:9`, `:13`, `:39-42`, copied with provenance into `70-audio.js`):
  portal, clang, thud and chime defined with `game.audio.define` (they are Emberdeep's, not engine presets: `sfx()`
  only warns on an unknown name, engine:8528). The title song is passed as the copied object, `game.audio.music(SONG)`,
  as Emberdeep's `playSong` passes it (`70-audio.js:44`): `music('title')` would play the engine's own `E.songs.title`
  (bpm 112, engine:8725-8726). Portal on leaving, clang on hits (the hall's `sound('clang')`, `hitFx` given `sound:
  false`, since it would call `game.audio` itself: 3.5), thud on the landing, chime for braziers, runes and embers.
  Nothing sounds before a gesture: the hall keeps its own flag, set by the first `pointerdown`, `keydown` or
  `touchstart` (the events the engine resumes on, engine:8450; a pad press is none of
  them), and until it is set nothing calls `game.audio` (the context is made at the first call, engine:8436, and may
  run with no gesture: headless Chromium's does, and so may a frame that lets audio play). The title song starts then;
  a song started earlier would begin mid-loop (it is clocked on `game.real`, engine:8583, :8685). 52in1's music and
  effects volumes apply through the engine's audio.
- Made at A3: the four sounds are defined at the first gesture too (`define` makes no context, but then every
  `game.audio` call waits behind the flag); the song stops (a .4 s fade) while the list view shows and starts again
  in the hall; the portal also sounds on a waystone jump, which swirls as a leave does.

### 3.10 Words

Every word a player reads is a line, read with `E.t(id, values, English)` (engine:1894-1898). Without the English
`E.t` shows the bare id, so the hall always passes it.
1. **The hall's own words** are `src/front/*.lines.json` beside the parts (`front.*`, and `action.*` for its own
   actions' names, never `action.confirm`: 3.8), read by `gameLines` (`tools/lines.mjs:48-69`), which throws when two
   parts give one id different words (:55). The engine's lines are merged after and silently win (:65). Every engine
   id starts with `engine.`, so no hall or labs id may start with `engine.`: given the labs lines as `extra`, as
   `@play-lines` gives them (`tools/build.mjs:324-327`), `gameLines` throws on one that does (:63), and on a `labs.*` id
   that is also a hall id (:61). Each line sits in the lines file of the part that says it (`partLines`,
   `tools/lines.mjs:47`), but two kinds live in `00-core.lines.json`: an action's name, beside the map that binds it
   (`action.*`; `action.swing` is said by `99-start.js:71` too), and the bar's words (`front.bar.*`, said by
   `page/bar.html`, `page/list-tail.js:20`, `40-cards.js:48` and `99-start.js:157-158`), since `page/` files have no
   lines file of their own (the build reads the folder's `.js` parts alone, `tools/build.mjs:325`). The proper names
   (Ilsa, MY-3D2DGE) sit in that file's `names` (`docs/LANGUAGES.md:31`). A count is always `{count}`: `E.t` picks a
   line's plural forms by `values.count` alone (engine:1906).
2. **`labs.json`'s prose** becomes lines at build time through a new export, `labsLines(labs)` in `tools/lines.mjs`:
   `labs.section.<id>.{title,short,about,empty}`, `labs.<section>.<slug>.{title,what,look,question,deviates,made}` and
   `labs.<section>.<slug>.link.<label slug>`: 322 ids at A6, a 61,259 B block. Each slug is made by 3.3's rule (from an
   entry's `key`, else its title; a link's from its label), the same function in `tools/lines.mjs` and
   `src/front/10-plan.js`, each naming the other. It throws on a duplicate id, a brace (`E.t` would read it as a
   placeholder; `labs.json` has none), an id outside `tools/lines.mjs:25`'s pattern, or empty text. The hall calls
   `E.t('labs.kits.rpg.what', null, L.what)`: the English is the data itself, so no id ever shows.
3. **The block:** `@play-lines src/front` (the play build only) writes one `#game-lines` block into the head: the
   hall's lines, the labs lines and the engine core's (about 13.7 KB, 262 ids): 93,087 B with the hall's 96 lines and
   their notes at A6. The head comes to 111,557 B at A6 (4.8) against the build's limit of 120,000 B (a warning past
   112,000). The head is where 52in1's translator looks;
   `E.lang` finds the block anywhere (engine:1844-1861). The block's `brief` (one string) gains one sentence covering
   every `labs.*` line: "Lines with ids starting labs. are the Labs list's prose; page, kit and engine names stay as
   they are." No `notes` entry per `labs.*` line: 322 of them would add about 39 KB to the head.
4. **The bar's words** carry `data-line` only on elements that hold words alone, English until the engine runs:
   `<a href="#board" id="front-check"><span data-line="front.bar.check">To check</span> · <b id="front-count"></b></a>`
   (`page/bar.html:2`; the `<b>` empty until the tail fills it, `page/list-tail.js:23`).
   `E.lang.fillPage()` (engine:1971) fills those elements, setting each one's whole `textContent` to `E.t(id)` with no
   values, so a count inside one would go. The tail writes only `#front-count`: the line's English (it runs before the
   engine: no `E.t`). The hall writes it too, "N left" as `E.t('front.bar.left', { count: n }, '{count} left')`
   (`barCount`, `40-cards.js:48`), fills the spans with `fillPage` (`99-start.js:204`; again on a return that puts the
   language back, `50-arrive.js:66`), and swaps Every page's span for Back to the hall while the list shows
   (`99-start.js:157-158`).
   Made at A5, from the review: the tail wrote the bare number, and the hall's words for it moved the bar under a
   finger aimed at the first paint (D132; at 390x844 "31" for "31 left" wrapped Every page to the second row, and a
   returning reviewer's "9 left" moved it back). The tail now writes the hall's own: `front.bar.left`'s English, read
   from the head's block, filled with the notes not yet tried, counted by the hall's own marks (the same hash:
   `page/list-tail.js` and `40-cards.js` each name the other). In another language the bar's words still change when
   the engine runs, as `fillPage`'s do: the tail cannot make en-XA (only the engine fakes it), so at 390x844 en-XA's
   longer words wrap the bar to a third row once the hall runs (Play Emberdeep from (124, 60) to (8, 112), CSS px; at
   1920x1080 it stays one row). D132's hold is English's alone. A7 logs that in `src/front/DESIGN.md` and an Amended
   line under D132, or has the tail fill the spans from a `game-translations` entry that exactly matches `?lang`, where
   52in1 adds one (A7 item 1). Group 3 holds the bar's words and boxes from the first paint to the hall's, at 390x844
   and 1920x1080, with and without marks, in English (`tools/front-test.mjs:283-300`).
   Made at A7 (a call, its own commit): logged, not filled. D132's hold is English's alone: under another language
   the bar's words are English at the first paint and the language's once the hall runs, and en-XA's longer ones wrap
   it to a third row at 390x844 (measured at A7: Every page at (8, 60), Play Emberdeep from (124, 60) to (8, 112), CSS
   px; one row at 1920x1080), so a tap aimed at Play Emberdeep in the first second can land on the canvas. The tail
   filling the spans from a `game-translations` entry that exactly matches `?lang` would hold it only for a language
   52in1 has translated (the file has none today, and none can make en-XA before the engine), at the cost of a second
   reading of `E.lang`'s choice in the body. Logged in `src/front/DESIGN.md` and in an Amended line under D132.
5. **The HTML list stays English** (`#list`, the list view, `?list`), a logged deviation (D126): its IIFE runs before
   the engine, and it is shared with `examples/labs.html`, which must stay byte for byte but for the footer's version,
   which every bump changes, and for the two edits A2 and A5 make (`$about`'s `key` sentence, the head comment).
6. Code in a pad's tip is a value, not words:
   `E.t('front.pad.ran', { code: "game.setView('threequarter')" }, 'Ran {code}')`. So is the version label, inside its
   own line (`front.version`, 3.9). A6's other words: the prompts and touch labels by a cold brazier and a pad
   (`front.prompt.light`, `front.prompt.use`; `front.touch.light`, `front.touch.use`, in `99-start.lines.json` beside
   OPEN and TALK); the HUD's `counts` label (`front.hud.embers`, "Embers", its value `'3/7'` a number, not words:
   `ui.hud({ counts })`, engine:10357); LAMP's phone tip; and each pad's name if it is drawn as a word (else shown as
   its call, a value). SWING's name is already `action.swing`'s (`00-core.lines.json:5`). Each in the lines file of the
   part that says it, with its note for the translator (about as much again as the English: 4.8).
7. The boot splash's words are the engine's own, as on every page.

## 4. How it is built

### 4.1 The template (`src/labs.template.html`)

Everything added is a play-only directive: a non-play build removes each new one with its line, and empties
`<!-- @play-boot list -->` and `<!-- @play-data -->` in place, as it empties today's two (`tools/build.mjs:303-305`),
keeping their blank lines (`examples/labs.html:8` and `:739`), so `examples/labs.html` stays byte for byte but for the
footer's version, which every bump changes (`src/labs.template.html:164`). No build var is added: every play-only
piece of markup, CSS or code lives in `src/front/`.
- In the head: `<!-- @play-boot list -->` (today's `<!-- @play-boot -->` with its default home; A5 makes it `hall`),
  `<!-- @play-lines src/front -->`, and `<!-- @play-raw src/front/page/head.html -->`: the hall's CSS, every rule under
  `html.front` or `html.listview`, including `html:not(.front) #e3-boot{display:none!important}` (the splash's display
  is an inline style).
- At the start of the body: `<!-- @play-splash my-3D2dge -->` (the build's `bootSplash`, `tools/build.mjs:292-293`)
  and `<!-- @play-raw src/front/page/bar.html -->` (the bar and `<canvas id="front-screen">`, shown only under
  `html.front`).
- `main` is untouched: the `h1`, the intro, `nav#jump`, `#list` and the footer.
- The list's IIFE gains a last line, `<!-- @play-raw src/front/page/list-tail.js -->`: it begins with
  `if (!window.__play) return;`, then sets `__play.labs` and the bar's count, inside the IIFE's scope. The IIFE runs on
  every `?play=` route too (the root's body is parsed before `DOMContentLoaded`'s `document.write`), where boot sets no
  `__play` (only the home's branch makes it, `tools/play.mjs:86`, `window.__play` at :98): there it ends at the guard.
- After the IIFE: `<!-- @play-run engine/my-3d2dge.js -->`, `<!-- @play-run src/front -->`,
  `<!-- @play-late src/mocap/readable.js -->`, `<!-- @play-late src/mocap/mocap.js -->`,
  `<!-- @play-late src/mocap/sets/hero.js -->` (Emberdeep's own order: `src/emberdeep.template.html:53-56`), then
  `<!-- @play-data -->`.

### 4.2 `tools/build.mjs` (A1 only)

- It parses the new directives. A non-play build removes each new one (`@play-lines`, `@play-raw`, `@play-splash`,
  `@play-run`, `@play-late`) together with its line, and replaces `<!-- @play-boot list -->` (`hall` from A5) and
  `<!-- @play-data -->` by nothing, keeping their lines, as today (:304-305; the test at :303 and the literal replace
  at :305 must both match the new `@play-boot <home>` form). Any other edit to the template, a comment included, shows up in `examples/labs.html`.
- It runs the play step last, after `@lines` and every `@inline`. Today it runs first (:303-307), so later directives
  run over the carried pages: their `<` is U+E000, so no `<!-- @… -->` in them matches, but `@lines`' finder (:309-312)
  is a bare `@inline-parts (\S+)` and would search them if the template held `<!-- @lines -->` (it holds none, and no
  carried page holds the text `@inline-parts`): last is a safeguard. `@play-lines` names its folder.
- It makes run bodies with the helpers `@inline` and `@inline-parts` use (`read()` escapes `</script`, :286;
  :315-344), and hands them to `pack`.
- It fails on: a head (the bytes before `</head>`) over 120,000 B (a warning past 112,000); an `index.html` over
  15,204,352 B (14.5 MiB); a `src/front` part over 196,608 B; a run or late file whose prepared body is not byte for
  byte the body that carried pages hold under the exact banner `/* ---- inlined from <file> ---- */` (for files a
  carried page inlines). The 3D starter's minified engine, under
  `… (minified; the readable engine is in the repo) ---- */`, is a different body and is skipped.
- The head's warning and its failure state the room left and the remedy: "retire To check notes the owner has tried
  (about 1.3 KB of lines each); the block stays in the head for 52in1's translator: src/front/DESIGN.md".
- The three limits live in `tools/play.mjs` (exported; the build and `front-test`'s group 1 read them), so a later
  raise runs `labs`, `replay` and `front`, not every suite. Past a limit, trim first; a raise is a reversible call in
  its own commit, flagged and logged.
- Its play-file line (:306) prints the number of `data-part` elements: 9 from A1 (4.3).
- An unchanged tree still rebuilds byte for byte.

### 4.3 `tools/play.mjs` (A1 only)

- `prepare(html, ids, self = '')`: a link to `labs.html` or `index.html` becomes `'?' + (self ? '#' + self : '')`;
  `pack` passes each page's id. Today only Emberdeep's game script (2.26 MB, in one page) holds such a link inside a
  script over `SHARE`, so no shared part changes; a labs link inside a shared script would unshare it and grow the
  file by its size, so the build's count of `data-part` elements must not drop below 9.
- `pack(root, { run, late, lists, home })` prepares each run or late body inside `<script>…</script>`, as a page's
  script is prepared, hashes it, and force-shares it: a page carrying the same body refers to it by its mark, even
  under `SHARE`. It emits each body once, in template order, as `<script type="text/plain" data-part="<hash>"
  data-file="<file>">`: the run parts, then a runner script, then the late parts (`data-late`), then the data
  (everything `pack` emits today, :99-123: the other shared parts, the pages, the 3D libraries).
- `boot(ESC, MARK, LISTS, HOME)`, in the head, gives the root `window.__play = { page, ids, part, run, fail, hall,
  lists, late }`:
  - `page` and `ids` as today (:73-74);
  - `part(file)`: a run part's text;
  - `run(file)`: appends a classic `<script>` whose text is the part and `//# sourceURL=play:/<file>`, with a window
    `error` listener around the append to catch a throw; each file runs once. Classic, so the mocap files' top-level
    names are global (`tools/ed-syntax.mjs`'s `PAGE` lists `Mocap`);
  - `hall`: true when there is no `?list` and either `HOME === 'hall'` or the hash is a hall form (`hall`, `at/`,
    `gate`, `board`, `wing/`);
  - `fail(why)`: disposes the hall's game if there is one, so its listeners, touch controls and sound go
    (`try { const g = (window.__front && __front.game) || (window.My3D2dge && My3D2dge.current); if (g && g.dispose)
    g.dispose(); } catch (e) {}`; engine:3464-3478; `My3D2dge.current` is the latest game, engine:3071, and at the
    root only the hall makes one); sets `__play.failed`, so the hall starts nothing after it; then removes
    `html.front`, `#e3-boot` and `#my3d2dge-error`, shows `main`, maps a hall hash to its list section (`#board` to
    `#check`), and logs why. A throw before the engine has drawn two frames lands in the boot screen's report inside
    `#e3-boot` (engine:2917, :3670, :4030), which `fail` already removes; one after lands in the red panel (:2919);
  - `lists`: `LISTS`, so the hall reads the same list forms;
  - `late`: the late files, in order.
- `boot` sets `html.front` when `hall` is true and the hash is not a list form (`LISTS`: `list` and every section's
  id, i.e. `['list', ...labs.sections.map(S => S.id)]`, read from `src/labs.json` when the build calls `pack`, which
  takes them as `lists`; today `check`, `line`, `kits`, `keep`, `temporary`); with a list form it sets
  `html.listview`, and keeps the classes in step on `hashchange` until the hall takes over.
- On `?play=` routes nothing changes: the body is hidden, then `DOMContentLoaded`, then `document.write`. The missing
  page's branch (:80) also removes `#e3-boot`.
- The runner does nothing unless `window.__play && __play.hall`. Then it runs the engine part and checks
  `window.My3D2dge`, runs the hall part and checks `window.__front`, and on any failure calls `__play.fail` at once.
- A watchdog falls back if the hall scene has drawn no whole frame (`__front.frames === 0`) after 3 s of the hall's
  *visible* time from `DOMContentLoaded`: `requestAnimationFrame` stops in a hidden tab, so a hall opened in a
  background tab counts no time until it is shown. Its timers are slowed or stopped too, so a tick counts only when the
  page was visible at both its ends, and never more than 250 ms (the first tick once shown can span minutes). The list
  view's time is not the hall's (`html.listview`: a hall opened at `#list` draws only the list scene), so its first
  frame of the hall is guarded once the player goes there. It is off while `E.session` records or replays (recording
  frames wait for readyState `complete`, engine:11517).
- The hall runs the late parts at `DOMContentLoaded`, after its first frame: never on the first frame's path.

### 4.4 Boot order in `index.html`

1. The head: the bootstrap, the lines block, the CSS (the Labs page's, then the hall's).
2. The body: the splash, the bar and its canvas.
3. `main`, and the list's IIFE with its tail.
4. The engine part: the pages' own shared copy, at about 0.16 MiB (behind the head).
5. The hall part.
6. The runner.
7. The late motion-capture parts.
8. The data: the other shared parts, the pages, the 3D libraries (today's order, `tools/play.mjs:108-121`).

### 4.5 `src/front/`

The parts are joined in name order into one script by `@play-run`'s folder form, wrapped in an IIFE as Emberdeep's
are (`src/emberdeep/00-core.js:22`; the hall's opens at `src/front/00-core.js:28` and closes at the end of
`99-start.js`). One scope: a name declared in two parts is a SyntaxError (`ed-syntax` catches it), and a top-level
read of a `const` a later part declares (`P`, `map`, `hero`, `F`) is a TDZ error at load, which it does not.

| File | Holds | Part |
| --- | --- | --- |
| `00-core.js` | the header (the hall's manual); constants; the `front:*` store helpers; `new E.Game({ canvas: 'front-screen', res: 'ps1', expand: true, view: 'iso', bg: '#05040a', fullscreen: false })`; the input maps | A1, A2, A6 (the `toys` handle in the header's list) |
| `05-look.js` | what the look adds beyond `20-world.js`'s palette, walls, floor and props (A2's `PAL`, `RUNE`, `RUNE_HI`, `VOID`, `WALLS`, `floorTex`, `PROP`, `TALL`: `20-world.js:9-11`, :23-42, :79-89): the brazier and logo values, the pillars' wall type (put into `WALLS`), glow; constants and functions only, no top-level read of `P`, `map` or `hero` | A3, A4, A6 (the Gate's fire by size, `queueGate`; a cold brazier's bowl needs no change: `drawBrazierBase`, :24, can be queued from `60-toys.js` as it is) |
| `10-plan.js` | `plan()`, pure: slugs, keys, wings, slots, the Annex, the **!** targets | A2, A4 (the mannequin's kind; the Forge's and the Workshop's signs south of their doors), A6 (the toys' cells, blocked before `20-world.js:44` makes the map: the map copies `blocked`, engine:5926, the walk's `FlowField` reads the map, `30-hero.js:17`, and the click reads `walkable`, `20-world.js:56`) |
| `25-lights.js` | the lights' rule by the pointer, `lightsFor(hall)` (each scene's `enter`), the step-down (`budgetFrame()`, called by the hall's draw) and `LIGHT`, which `__front.budget` reads (3.8, D131) | A3, A6 (LAMP and the step-down) |
| `20-world.js` | the TileMap and rooms from the plan; doors, rings, signs, the **!** marks (A2, :123) | A1 (one room), A2, A3 (the pillars, the Hall's four braziers and the Gate drawn), A4, A6 (the toys drawn from `drawWorld`; the Gate's light growing, :168) |
| `30-hero.js` | the Wanderer, Ilsa, movement, motion capture (his pose takes the kata's from `60-toys.js`) | A1 (walking), A2 (walking where sent), A3, A6 |
| `40-cards.js` | station and Gate cards, the inbox, the waystone, the pause menu's items, the map | A2, A3, A4 |
| `50-arrive.js` | hashes, `leave()`, returns, `pageshow`, the opening | A2, A3 |
| `55-list.js` | the list view's pad: its scroll and follow (A1's list scene, `follow()`, `to()` and Back to the hall are in `99-start.js`; the pause menu's Every page is in `40-cards.js`, with the hall's other pause items) | A2 |
| `60-toys.js` | the dummies (Emberdeep's spring and draw, `92-gallery.js:18-42`) and the kata (`E.Combo`, `titleKata`), braziers, embers, pads, runes, idle | A3 (the runes), A6 |
| `70-audio.js` | sounds and the song | A3 |
| `99-start.js` | the scenes, start, the handles | A1, A2, A3 (the `opening` and `budget` handles, the opening in the hall scene, `stateHash`), A4 (the map's key in the hall scene's update, its one `hud()` call a step, the leave and blank scenes clearing it), A6 (SWING in the touch buttons and the update, the toys' USE, `hudFor`, the `toys` handle, `stateHash`, `snapshot`) |

Also in `src/front/`: `*.lines.json` (the words); `page/` (`head.html`, `bar.html`, `list-tail.js`, spliced by
`@play-raw`: not run parts, since `@play-run` and `ed-syntax` read only the folder's own `.js`); and `DESIGN.md` (the
contract, A7).

### 4.6 Handles, for agents and tests

- `window.__front = { game, ui, hero, frames, card, leaving, arrival, redirect, plan(labs, cards), layout, stations,
  station(key), near(), go(key), open(key), leave(key, label), list(on), tried: { on(key), mark(key, on), left() } }`
  at A2 (`src/front/99-start.js:10-40` as A4 left it; `frames`: the hall scene's whole draws, which the runner's
  watchdog reads). A3 adds `opening: { phase, skip() }` (its step by name, `'done'` at its end) and `budget: { rule,
  lit, median, force(ms) }` (`rule`: the lights' rule's choice by pointer, apart from the step-down; `lit`: the lights
  on now; `median`: the last 2 s's median `updateMs + renderMs`; `force(ms)`: each frame's cost read as `ms` from now
  on, null the real one, for group 13) and `ilsa: { said, talk() }` (the kind of line she said last, `'first'`, `'back'`
  or `'done'`; TALK by her). Each has a doc comment and a place in the header's handle list
  (`src/front/00-core.js:23-26`). Made at A3: `opening`
  also has `kind` (`'full'`, `'iris'`, `'cut'` or `'none'`: 3.1), and its phases are `'gate'`, `'pan'`, `'fall'`,
  `'land'` and `'done'` (`'armed'` before the hall's first `enter`, `'none'` where it never plays). `hero` is the Wanderer's
  object: his `E.Humanoid` is `hero.rig`, and the clip he plays `hero.HCL` (`{ id, … }`, as `96-hero-clips.js:64`
  keeps it), so the clip needs no handle of its own. Made at A4: `map: { open(), marks(), tiles }` (the map, fresh;
  its markers as drawn now, a **!** the one labelled `'!'`; the `E.TileMap` the hall stands on, its walls and its
  `isFront`: `99-start.js`, the header's handle list). A6 adds `toys`: `kata { step, phase }` (the chain's step, -1
  before its first hit, and its hit's phase, null when idle), `dummies [{ x, y, ax, ay, hits }]` (each one's lean and
  the hits it has taken), `braziers [{ x, y, lit }]` and `light(i)`, `embers [{ x, y, got }]` (one is taken by walking
  over it: `debug.teleport` onto it and a step), `gate` (the Gate's fire's size, growing with the braziers and embers),
  `pads` (the pads' own record: view, turn, weather, lamp, filter, slow) and `use(pad)`, and `idle { t, mode }` (its
  clock, and `null`, `'kata'` or `'tour'`), each with its doc comment and a place in the header's handle list. SWING
  needs no handle: `game.input.tap('swing')` is the engine's own (engine:1132). Made at A6: `gate` is `{ size, roar,
  roared, flared }` (the fire's size; all six braziers lit; the game time its roar, at the sixth, and its flare, at the
  seventh ember, began this visit, null when not: a load that finds them all plays neither), `use(pad)` returns the
  call it ran (its tip's `{code}`, null for no such pad), and `pads.lamp` is LAMP's flip of the rule's choice
  (`LIGHT.lamp`, `25-lights.js`).
- `window.__game = { game, front: __front }`: the house's shape (`src/starter/90-start.js:9`), read as `__game.game`
  by `tools/labs-test.mjs:183` and `tools/phone-test.mjs:133`.
- `game.debug = { snapshot(), teleport(x, y) }` (`99-start.js:202-205`): `tools/replay.mjs` logs `debug.snapshot()`
  when given no `--log` (`tools/replay.mjs:129`). From A6 the snapshot (today the runes and the flare among the toys,
  :203) gains the toys' state as `stateHash` holds it.
- `game.stateHash`: the hero's place (tenths of a unit; his height, whole units) and facing, the open screen and card,
  a leave under way and the opening's step (A1-A3, `99-start.js:201`). From A6 it adds the toys' state as the hall
  records it: the kata's step and phase, the dummies' leans (hundredths), the lit braziers and found embers
  (bitmasks), the pads' own record (view, turn, weather kind, lamp, filter, slow) and the idle mode. It never includes
  `game.lights.enabled` or anything else the step-down changes (group 13 holds the hash equal with and without
  `budget.force(40)`, `tools/front-test.mjs:1519-1540`). The engine adds the frame, the draws, the time, the camera and
  the scene (engine:11496); it all goes into the session's checksum (engine:11494-11499), so without the toys' bits a
  replay would see a pad only where it moves the camera (VIEW, TURN) or the time (SLOW).
- `performance.mark('front:frame')` at the first frame.

### 4.7 Replay (D128)

`tools/replay.mjs` keeps its `?play=` branch first (:77-82), then, for an `.html` address, its per-folder lookup
(:94, which skips `./index.html`). The rule for a root `index.html` comes after that lookup's miss and before the error
(:95; the error :101), and the `/` rule is version-gated (:91, then Emberdeep at :92). In the repository only (where
`tools/play.mjs` exists, :90; the handoff package has none), a session whose path is `/` or a root `…/index.html` (its
folder not named `game`, `game3d` or `handoff`, the handoff package's own: a clone inside a folder named `game` is
still the play file), recorded at v0.109.0 or later, replays on `./index.html` with its own query and hash (:76, :103).
Versions compare number by number (:89): as strings, `0.99.0` sorts after `0.109.0`. Below v0.109.0, `/` keeps the
Emberdeep it played until v0.92.0 (D86, :92; its comment :87-88). A session recorded inside 52in1 carries the hub's
file name; where `replay.mjs` finds no page it says to give one with `--page`, and its message names `index.html`
(:101).

Record the hall with `index.html?record=1#hall` (the query before the hash: engine:11396), or from A5 with
`index.html?record=1` (the root is the hall); never with
`E.session.record(true)`, which sets a flag for the whole origin (engine:11387). What keeps a hall session exact: time
only from `dt` and the game's clocks; randomness only from `Math.random` or `E.rng`, never in `draw` (the weather has
its own seed); in a session the late parts run before frame 0, since recording frames wait for `complete`; and the
opening's branch comes from `E.store`, which a replay restores (engine:11416-11425).

### 4.8 Budgets

| What | Today | With the hall | Limit (the build fails past it) |
| --- | --- | --- | --- |
| `index.html` | 13,748,408 B at v0.108.11; 13,851,202 B at A1; 13,900,199 B at A2 (v0.110.0); 13,963,214 B at A3 (v0.111.0); 13,996,089 B at A4; 13,998,649 B at A5; 14,034,019 B at A6; 14,037,803 B at A7 | about 14.0 MB (code 150-190 KB, lines about 90 KB, CSS and markup about 6 KB) | 15,204,352 B (14.5 MiB; 52in1 takes 15 MiB) |
| the head | 8,567 B at v0.108.11; 91,166 B at A1; 97,915 B at A2; 100,499 B at A3 (its lines 86,133 B, the bootstrap's script 5,860 B, the hall's CSS 1,933 B); 109,497 B at A4 (its lines 91,701 B, the hall's CSS 5,363 B); 109,817 B at A5 (its lines the same, the hall's CSS 5,637 B); 111,557 B at A6 (its lines 93,030 B, the hall's CSS 6,048 B: bodies, as A3 and A4 count them; with their tags 93,087 and 6,063 B. The build's log, `tools/build.mjs:338`, gives the head, the file and the part: A7 measures the lines and the CSS the same way); 111,549 B at A7 (its lines 93,030 B, the hall's CSS 6,040 B: bodies; with their tags 93,087 and 6,055 B) | about 111-114 KB (corrected at A4, which alone passed the first estimate of 104-106: 8.6 KB before the hall; the bootstrap 3.8 KB more, its script 5.9 KB for the list's 2.1 KB; the hall's CSS 1.9 KB at A1, 5.4 KB at A4, 6.0 KB at A6; the lines 76.9 KB at A1, 83.6 KB at A2, 86.1 KB at A3, 91.7 KB at A4, 93.0 KB at A6, about the same at the end: below) | 120,000 B, a warning past 112,000 (52in1 refuses over 128 KB) |
| the `src/front` part | 15,581 B at A1; 57,707 B at A2; 118,138 B at A3 (78,470 B under the limit for A4 to A7); 142,015 B at A4 (54,593 B under it); 143,021 B at A5 (53,587 B under it); 176,651 B at A6 (19,957 B under it); 180,032 B at A7 (16,576 B under it) | 150-190 KB (near its top: A3 alone added about 60 KB) | 196,608 B |
| readable copies of the engine | 1 | 1 | 1 (`front-test` counts the exact banner); the 3D starter keeps its own minified engine (about 0.5 MB) |

At A3 the head is 100,499 B: 11,501 B under the warning and 19,501 B under the limit (A3's lines, Ilsa's, the logo, the
version, the Gate's card and the opening, took 2,584 B). At A4 it is 109,497 B: 2,503 B under the warning and 10,503 B
under the limit. A4 took 8,998 B: its lines 5,568 B (the wings' signs, the map, Copy a note, Open and record, the 3D
notice, the prompts; their notes for the translator about as much again as the English), and the hall's CSS 3,430 B (the
bar at ten feet, the toast, Copy a note's box, the map, the two columns, the highlight, the phone's tip; the review cut
its comments to one-line pointers, 3.8 saying what each rule is for). At A5 it is 109,817 B: 2,183 B under the warning
and 10,183 B under the limit (the part 143,021 B). At A6 it is 111,557 B: 443 B under the warning and 8,443 B under
the limit. A6 took 1,740 B, within the 1.7-2.7 KB forecast: its lines 1,329 B (the prompts and touch labels, the
embers' count, a pad's tip and LAMP's phone line; a pad shows its call, the `{code}` value in its one tip line, never a
name of its own as a word; SWING's name is A1's, `action.swing`), the hall's CSS 411 B (a tip as wide as its words, the
phone's HUD column). The part is 176,651 B (A6 added 33,630 B), 19,957 B under its limit: room for A7's code (`?lang`
on the bar's Play Emberdeep and the list view's links, A7 item 2; its DESIGN.md, README and logs are no part of it).
Corrected in A7's facts check: `lines-scan` finds no straggler at A6 (at `#hall`, and at `#board` with `--keys down`),
so A7 may add no lines. The head then stays near 111.6 KB, 443 B under the warning and about 8.4 KB under the limit,
unless an owner's answer or a word A7's new checks find adds lines. A7's `?lang` code belongs to the part, not the
head. If the head does pass the warning (the build only warns, `tools/build.mjs:334`), the remedy below is A7's.
At A7 (its final numbers, from the build's log and the head measured as bodies): the head is 111,549 B, 451 B under
the warning and 8,451 B under the limit. A7 added no line (group 16's whole pass found no straggler: the HUD, the
directory and every id the hall names were lines already), and its one change to the head is the CSS comment's pointer,
now to `src/front/DESIGN.md`, 8 B shorter. The part is 180,032 B (A7 added 3,381 B: a return's language put back
before the game is made, `?lang=` on the bar's Play Emberdeep and the list's anchors, the comments that cite
DESIGN.md, a record no return reads forgotten), 16,576 B under its limit, and the file 14,037,803 B (3,784 B more, the
tail's line among them), 1,166,549 B under its own.
Where the warning comes: retire tried To check notes first (about 1.3 KB of lines each: the 31 notes' `labs.check.*`
lines average 1,260 B at A2), then move the CSS only a screen or the HUD reads (about 3 KB: the toast, Copy a note's
box, the map, the two columns, the highlight) out of the head, into a `<style>` the hall's part adds at its start,
before any screen (a reversible call). To check is meant to empty: retire tried notes before moving the lines' block out
of the head, which would hide it from 52in1's translator and needs a logged deviation first.

## 5. Tests

**A new suite, `front`** (`tools/front-test.mjs`, `npm run test:front`). It serves the repository as `labs-test` does
(`tools/routes.json`), uses `CHROMIUM_PATH`, takes about 4-6 minutes, and with `FRONT_TIMING=report` (set by
`test-run --all`) prints its timings and never fails on them. Its groups, each with the part that adds it:

1. **Build shape (A1).** One `/* ---- inlined from engine/my-3d2dge.js ---- */` in `index.html`; the head at most
   120,000 B, the file at most 15,204,352 B, the `data-file="src/front"` part at most 196,608 B; every run and late
   part has `data-file`, and `readable.js`, `mocap.js` and `sets/hero.js` appear once each; `examples/labs.html` holds
   no `@play`, `front-bar` or `game-lines`; `labsLines` throws on a fixture with a duplicate title, a brace and an
   empty field.
2. **Routes untouched (A1).** On `?play=arena`, `?play=emberdeep`, `?play=2d#rpg` and `?play=3d#horror` (its first
   2 s): no `window.__front`, no `html.front`, `My3D2dge.current` the page's own game (`__ed.game` for Emberdeep),
   `#front-bar` hidden, no page errors. `?play=nope`: the missing notice, `#e3-boot` gone, the bar and the canvas
   hidden, no `__front`. `?list`: no `window.My3D2dge`, no `html.front`, 192 `#list a`.
3. **Dark launch (A1; flipped in A5).** Until A5, the root is today's list with no engine, and `#hall` runs the hall.
   From A5, the root runs the hall, and `#list` shows the list view: `html.listview`, `main` visible, 192 `#list a`.
   The group reads the home from the template's `@play-boot` (`tools/front-test.mjs:139`) and branches on it
   (:216-232), so the word flips it with no edit; its hall branch (:222-232) first runs in A5, which makes its `#list`
   case wait for the list scene: `hallRuns` (:224) waits 20 s (:212) for hall frames a `#list` load never draws, then
   its fallback passes. From A5 too, To check tapped before the hall runs (D132's one tap from the first paint): the
   root at 390x844@3 with touch, served with everything from the engine's run part on held back; once it runs, the
   inbox open at `#board`, no opening, no fallback (A5's list). And the bar holds still as the hall starts: its three
   links' words and boxes at that first paint and once the hall has drawn, the same (at 390x844 with no note tried
   and with 22, and at 1920x1080; 3.10, made at A5).
4. **Fallback (A1).** A copy of `index.html` in `check-output/` whose hall part is `throw new Error(1)`: `html.front`
   gone, `main` visible and `#e3-boot` gone within 200 ms of `DOMContentLoaded`. A copy whose hall defines `__front`
   but never starts: back to the list by `DOMContentLoaded` + 3.5 s. A copy whose hall throws in its first draw: after
   the watchdog's fallback, no `#my3d2dge-error`. A good copy opened hidden and shown after 5 s, emulated, since
   headless Chromium never hides a page: an init script makes `document.visibilityState` `'hidden'` and
   `document.hidden` true, holds `requestAnimationFrame` callbacks and stops `setInterval`'s ticks (a hidden tab's
   timers are slowed or frozen); 5 s after `DOMContentLoaded` it flips both, ticks each interval once (the whole time
   hidden behind it, before any frame), runs the held callbacks (later calls go to the real `requestAnimationFrame`)
   and dispatches `visibilitychange`: no fallback by `DOMContentLoaded` + 9 s, and frames counting. As a control, the
   never-starting copy opened the same way falls back about 3 s after it is shown, not 3 s after `DOMContentLoaded`.
   After each fallback, Tab to the first `#list a` and press Enter: the address gains `?play=`. A hall whose address
   turns to `#list` before it runs (a tap on the bar's Every page during the load) starts in the list view and is
   still there, unfailed, 4.5 s on: the bar reads Back to the hall, no corner button of the hall's shows, the bar
   never covers the list's jump bar (scrolled or not), Back to the hall brings the hall, and L and Escape go to the
   list view and back (each asserted where it lands); with the pause menu open, Every page closes it and one Escape
   brings the hall back. The copy that throws in its first draw, started at `#list`: no fallback while the list shows,
   then Back to the hall falls back. Every page tapped while the file still loads (served with its late parts held
   back): at the list's top once the load ends. A late part that throws (an init script swaps the first one's text) gives one warning and no error
   panel, no console error and no fallback.
5. **Plan (A2; the Annex drawn A4).** `__front.stations.length` is the number of `labs.json` entries, the keys are
   unique, and the Gate is the `line` entry whose page is `emberdeep`. Every `#list a` is exactly one station's main or
   link anchor (the element itself), and `E.lang.has(id)` (engine:1886) is true for every `labs.*` id the hall reads:
   the ids built from the list, and the ids the hall itself asks `E.t` for while every card, the inbox and the waystone
   open (en-XA can't tell a wrong id: it fakes the English given). `__front.plan(data + 100 extra kits + a 'misc'
   section)` places every entry (the overflow and `misc` in the Annex), a BFS from the circle reaches every ring, no two
   stations outside `check` share a cell (the notes are all the Board's), and two calls give equal plans. That stretched
   plan is only computed, never drawn, and today's list makes no Annex (every wing has room): from A4, a hall whose list
   has one (entries added by a test before the hall's part runs, since `P` and `map` are made once, `20-world.js:9`,
   :44: an init script, or a copy of `index.html` in `check-output/` whose inlined `labs.json` gains a section the hall
   doesn't know, as group 4 makes its copies) draws its Annex with its plinths and signs, and its screenshot is read.
   Made at A4, from the review: each wing sign's words (its name, and its line in rows of 160 px) stand clear of
   Ilsa, the waystone and the Board, their names as shown when near, and him on their rings, in both views (a box test
   in game px through `game.view`).
6. **Walk and cards (A2; the map, Copy a note, Open and record and the 3D notice A4).** Teleported onto a station's
   ring, `near()` is its key; Enter opens its card with `document.activeElement` on Play; Escape closes it. A click on a
   station's place on screen walks there and opens it; a click on an anvil itself (`r.pick`), from the cell behind it,
   walks round it to its ring; a click on the floor by a wall walks to that cell and stops. An address the hall doesn't
   know (`#nowhere`, `#at/constructor`, `#wing/__proto__`) puts him on the circle with a toast. The waystone's T, after
   a jump into the Forge, opens again at the Forge. From A4: M opens the map with one **!** marker per `markedPlaces()`
   entry (counted in the markers M hands the Shell's map: its `show` wrapped to keep them); a click on a station's
   point on its canvas closes it, carries the Wanderer there and opens that card; a click on open floor closes it and
   walks there. Copy a note hands `navigator.clipboard.writeText` a text holding
   `E.versionLabel()` and the note's route (an init script stubs `writeText` to keep what it is given and resolve). With
   `writeText` stubbed to reject, and again with `navigator.clipboard` undefined, it shows the text box: a `<textarea>`
   holding the same text, selected. `game.stateHash()` is the same in all three cases (Playwright can grant the
   clipboard but never deny it), and in a recorded session (`?record=1`) the box shows with `writeText` willing and
   never called; the same note's card opened again after Back says nothing of the copy. `replay-test`'s case 11
   replays a hall session recorded with `writeText` refusing (the box, closed by Escape, then the card) where it would
   resolve, every checksum and input matched. Open and record on a note whose route has a `#` (Roguelike on your
   phone) opens `?play=2d&record=1#roguelike`, and on the TV note `?play=emberdeep&record=1`; there
   `My3D2dge.session.recording` is
   true, as replay-test's case 7 waits for it (a route never sets `__play`, so the root's runner returns and the page's
   own engine records). A Vault card and a 3D note's card (HORROR) show the 3D notice; with an init script making
   `getContext('webgl2')` return null, the notice names WebGL 2; and Play still goes (the address becomes `?play=3d…`,
   and the test does not wait for the slice to open).
7. **Leave and return (A2).** Play on Emberwell's card: the address becomes `?play=arena`, and the history entry
   before it `#at/line/emberwell`; its `a.to-labs` leads to `?#arena`. `page.goBack()` from `?play=arena` lands on
   `#at/line/emberwell` (the address left, `#hall`, replaced: `history.length` one more than before Play) with the hero within 2 cells of Emberwell; the same with `localStorage` throwing (an init
   script). Until the flip (A5), `?#arena` is today's list, since a `#<page id>` is not a hall form while the home is
   the list (4.3): A2 asserts the address and no `html.front`, in the first pass only (`if (!init)`,
   `tools/front-test.mjs:832-839`); under a hall home it asserts the address alone (:838). From A5, `?#arena` itself
   arrives at Emberwell, its card open, the hero within 2 cells, also with `localStorage` throwing: the group reads the
   home as group 3 does (:139), and A5 writes the arrival's check and runs the half in both passes (A5's list).
   From A7 (`?lang`), with storage, in the first pass only (a return's language rides `front:left`; with storage
   blocked the browser's language shows, 3.6): from `?lang=en-XA#at/line/emberwell`, Play (the focused button read as
   `My3D2dge.t('front.card.play', null, 'Play')`, as group 16 reads Copy a note) goes to `?play=arena&lang=en-XA`. Its
   All labs (`?#arena`: the page drops the whole query, `tools/play.mjs:65`) comes back to `?lang=en-XA#arena` with
   Emberwell's card open, `E.lang.code` `en-XA`, the card and the bar pseudo-localised and `front:left` gone
   (`returned()`); a later `index.html` with no hash is `en`. From `?lang=de`, a card's Play, the bar's Play
   Emberdeep and a list-view link each keep `lang=de` in the address (read from the address: `E.lang.code` stays `en`,
   the file having no `de`, 3.8). The round trip held at A6 already, as far as this says; the bar and the list are A7's
   (A7 item 2). As built at A7 the check reads more, so it fails at A6: the corner's menu label `[Méñú ··]` (the
   language put back before the game is made, 3.6) and the bar's Play Emberdeep carrying `lang=en-XA` after the return;
   under `?lang=de` a card's link, Open and record, the Gate's Continue and another hero's too, all 192 `#list` anchors
   carrying it and none without `?lang`; and (from A7's review) the bar's Play Emberdeep then Back leaving no
   `front:left`, so a later All labs comes back with no old language, and a list view's start and a back-forward cache
   restore in the hall scene each forgetting one. Copied from the loop above, three of its steps don't hold under
   `?lang`: its `NOSTORE` pass (the language comes back only through storage), its wait for a button reading `'Play'`
   (under en-XA it reads "[Pláy ··]", so its `.catch` lets it time out after 5 s, asserting nothing) and All labs'
   `!u.search`.
8. **The inbox loop (A2).** `#board`: the focused row is the first untried note; Play leaves with `#board/<slug>`.
   After `page.goBack()`: `game.paused` is false, `front:tried` holds the hash of that note's words with `E.version`,
   the next untried note's card is open with Play focused, and the bar's count is one fewer. Mark untried takes the
   mark back, and a reload at the settled address marks nothing again; a note whose words changed shows untried.
   From the middle (the first seven notes and the ninth tried): the inbox opens on page 2 at the eighth, and its
   Play, then Back, opens the tenth's card. The bar's To check opens the inbox twice running; Next note ▸ from a card
   with no links opens the next card with Play focused; the inbox's Next ▸ keeps the focus; a mark made in another
   page (a `storage` event) updates the bar's count. Playwright turns the back-forward cache off
   (`--disable-back-forward-cache`), so `goBack()` reloads the page. The restore path is tested on the live hall
   (3.6), from the `leave` scene: an init script stubs `HTMLAnchorElement.prototype.click`, so Play on a note's card
   swirls into `leave` and stays; then `game.pause('focus')` and
   `dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }))`: the hall scene again, `game.paused`
   false, no pause screen, and the next untried note's card open with Play focused. It is tested once for real, in a
   browser launched with `ignoreDefaultArgs: ['--disable-back-forward-cache']` and an init script that records
   `pageshow` (its `goBack()` waits for `commit`: a page from the cache fires no `load`): Play must leave and Back must come to the next note's card either way; when `persisted` was not seen the
   test also prints `performance.getEntriesByType('navigation')[0].notRestoredReasons`, so a cache refusal for an
   unrelated reason (the page loads again) does not break the suite. From A3: the runes, none lit on a fresh store,
   one more lit per mark with no flare until the mark that lights the last (`debug.snapshot()`'s `runes` and
   `flare`), no flare on a reload that finds them all lit, nor at a mark there that keeps them lit (a plain reload
   marks nothing), and another page's last mark (a `storage` event) flaring them with no draw of `Math.random`; and the
   waystone directory's footer, `E.versionLabel()`'s text (group 14 checks it again after the opening).
9. **The Gate (A3).** In a `?play=emberdeep` page, start (`__ed.startGame`, which makes and saves the hero:
   `90-scenes.js:140`), set the level and save with `__ed`'s own `saveGame`; choose a character with
   `__ed.selectCharacter(id)`, which writes `ed:character` (`63-character-menu.js:2-4`), or by hand only through
   `My3D2dge.store.set` (`E.store` holds JSON under `my3d2dge:`, engine:324-326: a raw `localStorage` string fails to
   parse and reads as `wanderer`). Then
   the root at `#gate`: the first button reads "Continue as Wanderer, level N", and clicking it gives
   `?play=emberdeep#town` with Emberdeep's hero at level N. With `ed:character` `codex` and saves at `ed:save` and
   `ed:save:codex`: the first button reads "Continue as Codex, level N" and opens `?play=emberdeep#town` with
   `__ed.CHAR.selected === 'codex'` and Codex at level N; "Continue as Wanderer" opens
   `?play=emberdeep&character=wanderer#town` with the Wanderer at his level. With `ed:character` `wanderer` and the
   same saves, the second Continue opens `?play=emberdeep&character=codex#town`. With no save, the card holds the
   Town anchor. A corrupt save (unparsable, or without `v`): no Continue, no error; one with `v` and no `level`: a
   Continue at level 1, as Emberdeep continues it (3.4). The `ed:*` keys are the same before and after 20 s in the hall.
   Made at A3: Ilsa's checks sit in group 6 (her first line and `front:opened`, TALK in turn, the form for one note,
   the all-tried line, a later load, a return, an address that names no place), the TALK label in group 12, her words
   and the Gate's card under en-XA in group 16, and the check of no sound before a gesture opens group 14 (the
   opening's own checks follow it, with A3 item 5). The front suite's paths also gain `63-character-menu.js`, which
   group 10 reads for the key a choice is written to. The root at `#gate` is loaded again, at most twice, when it
   reads none of the `ed:*` keys the page before it held: Chromium, under load, now and then gives a `file://` page
   just loaded storage without them for its whole visit (the next load reads them); the suite says when it did.
10. **Drift (A3).** Every value the hall copies from Emberdeep (3.1, 3.4, 3.7 to 3.9) equal to Emberdeep's, read from
    `__ed` where it has them, else parsed from the sources: the characters (ids, names, colours, and each one's save
    key: `__ed.characterSaveKey(id)` against the hall's copy of `C.saveKey || 'ed:save:' + id`, `18-characters.js:60`,
    :77), the choice's key `ed:character`, its default `wanderer` and the unknown-id rule (`18-characters.js:55`, :51);
    `HERO_LOOK` and `HERO_XRAY` (`20-hero.js:10-13`, :403); `SAVE_KEYS`' `level` and `maxDepth`; `bg` and the resting
    zoom (`00-core.js:55`, :82); the title room's pillars (wall type 2, `50-levels-core.js:228`), its ambient (:200,
    where the hall uses it), its rune light (`'#4fe0cc'`, 78, `.55 + .12·sin 1.7t`: `90-scenes.js:237`) and the logo's
    colours (:241); the braziers' colour, `flicker` (`50-levels-core.js:454`) and light (height 16, radius 124,
    intensity 1.25: :476); the stress test's rune colours and wall recipe; Ilsa (`__ed.REG.npcs.ilsa`: its `rig`,
    `items()` and circlet, `56-town.js:1216-1258`); the landing's fall (`dropIn`'s 520 and .35 s,
    `90-scenes.js:123-130`); the dummies' spring (its 90 and 7 and its ±1.2 clamp, `92-gallery.js:23`, its `hit`, :22,
    and react's push, `3 + kb·.02`, :42), the kata's moves (`KATA`, `90-scenes.js:177`) and `titleKata`'s timings for
    the idle (:178-188) (A6, with the dummies and the idle); the four sounds (`__ed.game.audio.presets`, engine:8427)
    and the title song (`__ed.REG.songs.title`), read live; `Land_Three_Point` and Victory Fist Pump present in
    `window.MOCAP.HERO.clips` (and `Mocap.load(window.MOCAP.HERO).clip(name)` not null, as `96-hero-clips.js:62` finds
    them). And `loadSave`'s guard: in a `?play=emberdeep` page, a save without `v` makes
    `__ed.loadHeroOrNew('wanderer')` a new level-1 hero and the Gate shows no Continue, while one with `v: 1` loads in
    both (the save under test at a level above 1, its slot named, since the default is `CHAR.selected`,
    `90-scenes.js:139`), or parse `if (!s || !s.v) return null` and `o.v = 1` from `90-scenes.js`. From A4 (the review):
    the menu an Emberdeep note's card names for Open and record's session, Settings · Tools · Save this session
    (`front.card.record.ed`), read from `64-menu.js` (the Settings form, :202; its Tools tab, :17) and `62-developer.js`
    (:463), both among the front suite's Emberdeep paths (`tools/test-run.mjs`).
11. **Controls (A2).** In the hall scene's map no code is in two actions except the pairs `MENU_KEYS` makes
    (engine:1537-1540): Escape in cancel and pause (`escape: 'back'` needs Escape in pause and a pausable scene,
    engine:3596), and, where
    the map keeps `start` as `ADV_KEYS` does (`src/starter/10-adventure.js:160-162`), Enter and NumpadEnter in confirm
    and start and Pad9 in start and pause. USE is the map's `confirm`, so J and X are SWING's alone (`MENU_KEYS`' KeyJ
    and KeyX leave confirm and cancel, as `ADV_KEYS` drops them), and `DEFAULT`'s skill (KeyL) goes. No code of the
    moves, swing, waystone, inbox, map or the list view (L) is in any other action; `map` holds Pad8 and Pad17, no
    action holds Pad16, and `escape` is `back`. The list scene's map holds no Enter, Space, Tab or arrow. In the list
    view, entered from `#hall` with L (until the flip, A5, a `#list` load is the plain list with no engine):
    `game.sceneName` is the list scene; a click on every `nav#jump a` keeps `html.listview`; Tab to a `#list a` and
    press Enter: the address gains `?play=`.
12. **Touch (A2; every target A4), 390x844@3 with touch.** Every touch button and bar link is at least 44x44 (A2;
    `tools/front-test.mjs:1271-1284`). From A4 every target the hall makes is too: the touch buttons, the bar's links,
    the Shell's buttons and its close and back (`.esh-nav`) on a station's card, a card opened from the inbox, the
    inbox, the directory and a wing's page, and Copy a note's box. Each is what a tap at its centre hits
    (`document.elementFromPoint` is it or inside it), so none lies under the bar; and every bar link's box is at least
    60 px from the corner button's box. No hall action exists only as an `.esh-hb` button. From A4, too: the pause
    menu's Map opens the map, and a tap on it opens the directory at the wing nearest the tap, never a station (3.6);
    no minimap shows (`(pointer: coarse)`). Made at A4, from the review: on a scaffold's ring its question, the
    Shell's tip, stands under the bar, its foot above his head and the scaffold's top, on opaque paper.
13. **Lights (A3).** With `(pointer: coarse)` emulated, `game.lights.enabled` is false after 3 s; on a desktop the
    lights' rule says lit (`__front.budget.rule`, apart from the step-down: real frame costs vary on a loaded machine,
    and in a recorded or replayed session they read 0, `performance.now` being the frame clock, engine:3406, :11438).
    `__front.budget.force(40)` turns the lights off within 2 s, and the `stateHash` over 300 frames is the same
    with and without it. Fixed forward in v0.115.2, after main's full test after A8 failed it once: the check holds the
    page lit by `force(5)` from its first frames, then `force(40)` turns it off within 2 s with the median exactly 40, on
    any machine (a busy machine's real frames, 30 ms and more, had stepped it down with a real cost the median, 34.7 ms;
    reproduced at a 1.8x CPU throttle). On a desktop, `game.lights.enabled` is false in the list view (L).
14. **Opening (A3), at 1280x800.** `game.zoom` is 1.25 on every frame from the first to the landing (1 at
    390x844@3, `camera.tall` from A4); the camera stays put until `DOMContentLoaded`; a key, a click and Escape skip it (Escape opens no
    pause menu); at 390x844@3 with touch, a tap on the canvas skips it, and a tap on the bar's To check during it
    opens the inbox; with Mocap present, the landing plays `Land_Three_Point` from its .47 s at touchdown
    (`__front.hero.HCL.id` is `'land'` and `__front.hero.rig.mocap` set, as `96-hero-clips.js:64`, :83 keep them; the
    fall before it is the hall's either way), and without Mocap the crouch alone; a reload on the same version
    irises; `#at/…`, `#gate`, `#board` and `#wing/…` never open it; reduced motion, set before `goto` (a context made
    with `reducedMotion: 'reduce'`, `open()`'s `ctxo`, `tools/front-test.mjs:1675`: the engine reads it once, at
    `new E.Game`, engine:3005), cuts it; `game.audio.ctx` stays null (no
    `game.audio` call: 3.9) through the opening and the landing until the first key, click or tap, and the title song
    plays after it (headless Chromium here makes a running `AudioContext` with no gesture, so the check is the hall's
    own gate, not the browser's policy). After the opening, the open waystone directory shows `E.versionLabel()`'s
    text in its footer (3.9).
    Made at A3: the still camera is read on `/front-slow` (the play file with its late parts held), each frame's
    camera, zoom and phase recorded by an init script: its target is the Gate's ring while the page loads, with no
    motion capture yet; then the phases run in order. Without Mocap (`__play.late` emptied) the crouch holds for its
    .35 s with no clip. Each skip also leaves him where he was, says Ilsa's first line (the bar's To check: once the
    inbox closes) and keeps the version as opened, and each starts the title song (a key, a click, a tap); P holds the
    opening paused; the bar's Play Emberdeep during it, followed for real, brings Back to an iris on the circle. The
    sound check lets the opening play out untouched before its first key. Group 8's runes check gains the fist pump
    (`hero.HCL.id` `'levelUp'` after the last mark); group 10 compares dropIn's values and use, the clip player
    (`HCL_play`, `HCL_stop`, `HCL_step`, the two moments, a celebration's 3 s) and Ilsa's kick as she speaks, her turn
    and smile when near and her shadow (`56-town.js:912`, `55-town-core.js:56`, :63).
15. **Timing (A4; best of 3, reported only under `--all`).** Each run in a fresh context: a reload finds
    `front:opened` (written at the opening's end, `50-arrive.js:179`) and starts with the blank scene's .6 s iris
    (`99-start.js:206-208`), so its `front:frame` comes late. Each run's CDP session (`ctx.newCDPSession(page)`) is set
    before its `goto`, since the suite's `open()` navigates as it opens (`tools/front-test.mjs:168-173`), and its
    `goto` waits only for `commit` (the 14 MB take about 12.5 s to `load` at 9 Mbps). The desktop first frame
    (`front:frame`), reported. At 390x844@3 and 4x (`Emulation.setCPUThrottlingRate`, rate 4), from `file://`: the
    first frame at most 1,500 ms. On the slow link (`Network.enable`, then `Network.emulateNetworkConditions` with
    `offline` false, `downloadThroughput` 1,125,000, which is bytes a second: 9 Mbps; `uploadThroughput` -1; `latency`
    60; and 4x, at 390x844@3, served over HTTP at `SITE + '/#hall'`, since CDP's throttle does not apply to
    `file://`): the first paint (`performance.getEntriesByName('first-paint')`) at most 600 ms. The first frame is
    reported, not asserted: about 1.32 MB precede the runner at A3 (from byte 1,316,576), which is reached at about
    1.3 s, and the first frame comes at about 1.6-2 s (2.3). At 1x at phone, desktop and 1920x1080 sizes over 3 s: the
    median `renderMs + updateMs` under 30 ms, as `tools/phone-test.mjs:237-249` measures it. On the lit sizes
    `__front.budget.force(0)` is set first and `__front.budget.lit` is reported with it: the step-down, one-way, would
    otherwise turn the lights off mid-window (`25-lights.js:45`) and the median would read the unlit hall.
16. **Lines (A2; the whole pass A7).** `node tools/lines-scan.mjs index.html '#hall'` (drawn text, Ilsa's toast, the
    pause menu, Settings and Controls) and `node tools/lines-scan.mjs index.html '#board' --keys down` both find no
    words outside a line (group 16's first check in `tools/front-test.mjs`). At `#board` it never confirms: `down` only
    moves the focus, so the inbox stays open, `game.menu()` only pauses under it (engine:3185-3191, :10766), and the
    scan reads the inbox's first page, then Settings and Controls; the pause menu is the `#hall` scan's. With
    lines-scan's default keys (confirm, start) `#board` would play the first note and scan Emberdeep, which has no
    lines. Neither scan reads an attribute (the corner's labels are `aria-label` and `title`, engine:3856-3866) or the
    HUD's prompt and tip (`.esh-pr` and `.esh-tip` sit on the Shell's root, outside `.esh-col`, the one HUD element it
    reads: engine:10235-10238, `tools/lines-scan.mjs:48`).
    `front-test` also reads the Shell's HTML itself (group 16, after the scans), under `?lang=en-XA#board`:
    every page of the inbox (each by its Next ▸), a station's card, the Gate's card with a Continue, the map, a note's
    card, Copy a note's box with the card's words after it, and a Vault card's notice. Each text of `.esh-sh` with
    three letters or more carries en-XA's brackets or accents (lines-scan's own test, `tools/lines-scan.mjs:55`; a
    card's paragraphs are one text node, so it splits them on new lines), and a road card shows no Made in its raw
    English. The visible text of `#front-bar` is pseudo-localised; on a phone, the touch labels (A2) and Ilsa's welcome
    and TALK toasts (A3).
    From A7, the desktop HUD too: the prompt and its hint (`.esh-pr`), a scaffold's question and a pad's call
    (`.esh-tip`), and the embers' count (`.esh-vit`: inside `.esh-col`, which lines-scan reads, but no scan finds an
    ember); and the waystone directory with a wing's page. And from A7, statically: every literal id the hall's parts
    pass to `say()` (`src/front/*.js`, the two `follow()` swaps into the bar's span in `99-start.js` among them) and
    every `data-line` in `page/bar.html` is in the file's block (`E.lang.has`, engine:1886), and the English each
    literal `say()` passes, the bar's `data-line` text and the `WING_EN`, `SIGN_EN`, `ILSA_EN` and `HEROES` tables give
    is their line's English in the block (the line shows; the English given shows only where the block lacks it, so a
    drifted one would be English nobody reads: A7's pass found `front.toast.unkept.text`'s so). en-XA fakes a missing
    line's English (the English given, engine:1898, bracketed like any line, :1907, `max` being undefined, never false),
    so neither lines-scan nor a bracket check can tell; and group 5's watch covers only the `labs.*` and `front.*` ids
    asked while the cards, the inbox and the waystone open (`tools/front-test.mjs:514-523`). At A6 each of the 75 whole
    literal ids is a line; four more are built from a prefix (`'front.wing.' + w`, `20-world.js:65`, :71;
    `'front.ilsa.' + kind`, `30-hero.js:214`; `'front.hero.' + v.id`, `40-cards.js:252`; `'labs.section.' + S.id`,
    `20-world.js:62`), checked for each value the code gives them. Prove the check can fail (an id renamed in a part,
    then restored).
17. **Pad and TV (A4), 1920x1080 with a stubbed `navigator.getGamepads()`** of 18 buttons (Pad17 included; group
    14's stub, `tools/front-test.mjs:1606-1607`, has 17 and presses ✕ alone). Each press is held a few frames and let
    go between presses, since the engine reads the pad once a step (engine:1368, :1389). The opening is skipped first
    (`hallRuns`), since a press during it only skips it (`50-arrive.js:152`). △ opens the waystone; every station is
    reachable by wing, page and item presses (the d-pad and ✕); the bar's opacity is 0.35 after a pad input, read once
    its fade has ended; the minimap is shown, at the bottom right (engine:10147), read with no Shell screen open (it
    hides under one, engine:10543, and a jump arrives with the station's card open, `40-cards.js:319-320`). Create
    (Pad8) opens the map as a tap let go within .25 s or a hold past it, never with Options down (engine:1427-1436).
    At 1920x1080 and 1280x800 no Shell screen the hall opens scrolls (`.esh-mod`'s `scrollHeight` at most its
    `clientHeight`: a page of the inbox and of a wing, the directory's wings, the map; 3.8).
    Made at A4: each press is held until the engine's input has read it down (`input.padPrev`) and let go until it has
    read it up, so none is lost or doubled on a slow machine; the stations are reached wing by wing (△, the wing's row,
    Next ▸ until the station's row is on the page, its row, ✕: carried there with its card open; ○ closes it), and the
    Board's 31 notes through the directory's To check (the inbox's pages and rows, each card over it). The group also
    reads the bar's ten-foot size, its .35 after a pad's press and whole again at a key, the mouse and in the list view,
    the prompt's E and then ✕, the hints' ✕ and ○, the map's words naming △, and the pause menu unscrolled too; and the
    gold moving with the focus, and the Shell's toast below the bar and, once gone, above the window. From the review:
    every screen it measures is on opaque paper.
    The longest note's card (it overflows at both sizes) is scrolled to its last words and back by the right stick.
    After the d-pad's press he is stood on the ring again before the prompt is read (three held steps carry him off it
    on a slow machine).
18. **Toys (A6).** Through `__front.toys` (4.6; A6 adds it to `F`, `99-start.js:10-40`: today `__front` has no toy
    handle, `go(key)` and `open(key)` reach only `P.placeOf`'s keys, `10-plan.js:117`, and SWING is bound,
    `00-core.js:56`, but read nowhere) and the engine's own input (`game.input.tap('swing')`, engine:1132):
    - The kata: four SWINGs on the middle dummy's ring play slash, backslash, spin and thrust (`toys.kata.step` 0 to
      3); each hit wobbles the dummy it strikes (its `ax`/`ay` off 0, its `hits` one more), and the thrust knocks all
      three. The test steps frame by frame (below) and taps SWING only once the handle reads the last hit in its
      recover, or within the Combo's .3 s window after it (`press()` refuses one in wind or active, engine:5644-5649;
      each hit's hit-stop holds the scene for .035 s and more, :3298, :3605).
    - Six braziers lit through `toys.light(i)` set `front:braziers`, and the sixth makes the Gate roar (`toys.gate`);
      seven embers picked up (`game.debug.teleport` onto each, then a step) set `front:embers`, the HUD reads "Embers
      n/7" after each, and the seventh brings the Gate's flare and the fist pump (`hero.HCL.id` `'levelUp'`, with
      Mocap, as group 8 reads it, `tools/front-test.mjs:1053-1069`); a reload with all lit and all found shows the Gate
      roaring with no flare or fist pump played again (the runes' rule, `FLARE.wasAll`, `60-toys.js:13-20`).
    - Each pad, by `toys.use(pad)`, changes its engine state, read through the engine's own values: VIEW
      `game.baseView.id` `'threequarter'` and back; TURN `game.yaw` 90 more; WEATHER `game.weather.kind` rain, snow,
      ash, leaves, sand in turn, then `null`; FILTER `game.screen.filter` scanlines, crt, then the player's own
      (`game.settings.filter`: `'clean'` in a fresh context; the setting only, never drawn under a harness, engine:740);
      SLOW `game.timeScale` .25, and 1 again after one game second, stepped. LAMP at 1280x800, lit by the rule:
      `game.lights.enabled` false, then true again; at 390x844 with touch, where the rule leaves them off,
      `budget.force(0)` first, then LAMP: true; then `force(40)`: off again within 2.5 s (group 13 reads 2 s; real
      frames, on a busy machine), its tip saying so. Each pad shows its tip, with the call's text, in the hall's one
      `hud()` call (`99-start.js:64-69`): every pad's, RESET's among them, read against the call `use(pad)` returns.
    - RESET restores what was there before the first pad: the view (`baseView` iso, `yaw` 0), no weather, the lights as
      the rule and the step-down say (`lit()`), the filter as the player's Settings have it (`game.settings.filter`),
      and `timeScale` 1. The pads' choices survive the list view (L) and back while he stays in the Rune Hall
      (`rotateView`'s yaw is the engine's to keep; VIEW, WEATHER and LAMP the hall's `enter` sets again), and walking
      out of the Rune Hall, or a waystone jump out of it, restores them all.
    - The idle, stepped rather than waited, as group 13 steps (`tools/front-test.mjs:1519-1540`): after `hallRuns`, in
      one `evaluate`, `G.stop()`, then `G.advance(1 / 60)` 1,860 times for the kata and 2,100 for the tour, with no
      draw, reading `__front.toys.idle` after each step (one `advance(35)` would run its 4,200 steps with nothing read
      between them; `advance` has no 50 ms cap, engine:3486-3492). The idle clock runs on the hall's update `dt` alone,
      from the opening's end (`openEnd`) and from each input, and counts no `__front` call (`hallRuns`' skip is no
      input); `game.timeScale` is never used to hurry it (it is SLOW's, and the hall's `enter` puts it back to 1). The
      idle kata starts after 8 s. After 30 s the camera tours with the follow cleared (`game.follow(null)`, as the
      opening does: a follow re-focuses after every update, engine:3617-3621): `game.cam.x` and `cam.y` change from
      step to step while `game.zoom` stays the same throughout. A key ends it (`G.input.tap('up')`, read at the next
      `advance`): at the next step `toys.idle.mode` is `null`, and the follow is back on him (`cam.tx` and `cam.ty` at
      his place within a few steps).
    - In a context made with `reducedMotion: 'reduce'` (`open(PLAY + '#hall', { ctxo: { viewport: { width: 1280,
      height: 800 }, reducedMotion: 'reduce' } })`, as group 14 does at `tools/front-test.mjs:1675`: `open()` navigates
      as it opens, :174-180, so `emulateMedia` would come too late, the engine reading the media once, at
      `new E.Game`, engine:3005), with `game.reduceMotion` true, no idle kata or tour starts within 35 s, stepped. The
      same holds in a normal context once `game.settings.set('motion', true)` is set (engine:3714): the idle reads
      `game.reduceMotion` at the moment it would start.

**`tools/labs-test.mjs` (A1).** The outside-request listener (:93) also watches the root's own loads: `outside` is
declared (:92) and the listener registered before the loop over the root (:94-104); `outside = []` before each
`page.goto(href)` there; and after each root load every entry fails (`the play file (${where}) loaded ${u}, outside the
file`, :99), with `SITE + '/'` counted as well as `PLAY` as the file itself. :112 compares with
`prepare(file, ids, id)`. `?list` runs no engine (:105-107). It passes the flip as written: the root's `h1` (:97,
:156) is read by its text, there though hidden under the hall (`html.front main{display:none}`,
`src/front/page/head.html:9`); the list's IIFE still builds the 192 `#list a` (:100-102); `window.__play` is made at
the root in both states (`tools/play.mjs:98`); and the way back (:150-157) needs no `?play=` in `?#arena`.

**`tools/replay-test.mjs` (A1).** Case 8 pins `S.version = '0.91.0'` beside its `S.href` (:177), so it still replays on
Emberdeep. A new case 10 records `index.html?record=1#hall` (`index.html?record=1` from A5, its replay's page check,
:232, and its header, :19-24, with it) and replays it with every checksum matched and the same end state (its probe: the
hero's place and facing, the scene, the frame, the screen and the card, :207): in A1 a walk across the room; from A2 the
waystone to the Forge (T, the Forge, its first anvil: the swirl carries him there and opens its card), that card closed
with Escape, and a walk; from A3 the opening played out first (:211). From A6, between the opening and T, while he is
still in the Rune Hall, a pad and the kata, reached by recorded input alone: keys, or a click on the floor by the pad or
the dummies, which walks him there (`clickAt`, `99-start.js:50-57`: a cell he can stand on), then USE or J. Never
`__front.*` or `teleport`, which no session records (only the person's own trusted events are, engine:11490-11491), so a
call made while recording never replays and the checksums part. The pad is one the checksum sees (VIEW and TURN move the
camera, SLOW changes `game.time`: engine:11496; any other only through the toys' bits in `stateHash`), ended before T by
RESET or by SLOW's own restore, since the later walk's keys turn with the view (`30-hero.js:25`). Then J four times by
the dummies, each press in the last hit's recover (3.5). The recording checks that the pad took and a dummy was hit, as
it checks the anvil's card (:218, :228), and the probe gains the pad's setting and the dummies' hits. Checks of
`replay.mjs`'s choice (:233-248), each a spawn like the one `replay()` makes (:61), with `--to 0`, matching its
`on file:` line (`tools/replay.mjs:105`, printed before the browser starts; the exit code is not asserted: `--to 0` still
waits for the page to replay): a session at `/` pinned to 0.91.0 gives Emberdeep; one at `/?record=1#hall` on 0.109.0
gives `index.html` (a hall address, so the engine starts in A1); `/game/index.html`, run with `cwd: 'dist/handoff'` and
the package's own `tools/replay.mjs`, keeps `game/index.html`. From A5, also `/?record=1` on 0.113.0, giving
`index.html`.

**`tools/test-run.mjs` (A1).** The `front` suite (after `labs`), its paths `src/front/`, `src/labs.template.html`,
`src/labs.json`, `src/mocap/`, `tools/play.mjs`, `tools/lines.mjs`, `tools/lines-scan.mjs`, `tools/routes.json`,
`tools/front-test.mjs`, the Emberdeep files the drift check reads (`src/emberdeep/` `00-core.js`, `18-characters.js`,
`20-hero.js`, `21-codex.js`, `22-char-` (a prefix: `npm run new:character` writes `src/emberdeep/22-char-<id>.js`,
and the drift check reads every character), `50-levels-core.js`, `55-town-core.js`, `56-town.js` (Ilsa: A3 adds it,
`tools/test-run.mjs:49-50`, not an `EVERYTHING` path, :59), `70-audio.js`, `90-scenes.js`,
`92-gallery.js`, `96-hero-clips.js`, `99-start.js`, each a whole path but `22-char-`) and `src/stress.game.js`.
`replay`'s paths gain `src/front/`. `syntax` also runs `node tools/ed-syntax.mjs --all --dir src/front` (the suites
run in a shell, :137, so `&&` joins them). `--all` sets `FRONT_TIMING=report`. Afterwards
`npm run test:which -- --files src/front/60-toys.js` names `labs`, `replay`, `front` and the three `*` suites, and no
`EVERYTHING` path (at v0.113.0: version, syntax, doctrine, replay, labs and front; A6's change, the hall's part,
`front-test` and `replay-test`, runs those six). The README's line (:357) goes from 31 to 32 with the build,
and about an hour.

**Filmstrips** (read, not asserted): for the opening (A3) and the kata (A6), against the previous part's build, saved
from main first: `git fetch origin main && mkdir -p check-output && git show origin/main:index.html >
check-output/front-before.html`, then `node tools/filmstrip.mjs index.html#hall --out check-output/front-<what>.png
--steps "…" --compare check-output/front-before.html#hall`. Always give `--out` under `check-output/` (ignored by git):
without it the tool writes `filmstrip.png` in the working directory (`tools/filmstrip.mjs:35`), an untracked binary that
`doctrine:check`, and so `test:changed`, fails on (it lists untracked files too, `tools/doctrine-check.mjs:55`).
`--compare` implies `--seed 1` (:36). Each film is a first visit in a fresh page (:82), so the opening plays first:
Escape skips it (the hall's `back()`, `99-start.js:116`). Steps are split on ` | ` when an `eval:` holds spaces (:34);
an `eval:` that throws ends the run (:97), so use only what both builds have (`game.debug.teleport`, `__front.hero`);
`press:` holds the key 60 ms (:94). The strip is the game's buffer alone (:66), never the HUD or a tip. The kata's (A6):
`node tools/filmstrip.mjs index.html#hall --out check-output/front-kata.png --compare
check-output/front-before.html#hall --steps "wait:300 | press:Escape | wait:300 |
eval:My3D2dge.current.debug.teleport(X, Y); __front.hero.facing = -Math.PI / 2 | wait:200 | rec:40:2 | press:KeyJ |
wait:350 | press:KeyJ | wait:350 | press:KeyJ | wait:450 | press:KeyJ | wait:800"`, X, Y the middle dummy's ring, facing it
(north), each J within the last hit's recover or the .3 s after (the moves' phases, engine:5673-5678, and each hit's
hit-stop). From A6 both builds have `__front.toys`, so the eval can read them: `eval:const d = __front.toys.dummies[1];
My3D2dge.current.debug.teleport(d.x, d.y + 16); __front.hero.facing = -Math.PI / 2` (520, 936 at v0.114.0: the dummies
on cells (29,57), (32,57) and (35,57), each ring the cell south, `10-plan.js:41`). Against A5's build, which has no
dummies, read A and use B only as the before; against A6's, compare both.
A film cannot follow a leave (Play loads `?play=<id>`, a new document, and an eval that navigates ends the run, :97),
so a return is filmed as a fresh load at its own hash, which is D127's return by the hash alone (a fresh context has no
`front:left`). The return's (A7): `node tools/filmstrip.mjs "index.html#at/line/emberwell" --out
check-output/front-return.png --compare "check-output/front-before.html#at/line/emberwell" --steps "rec:24:2 |
wait:900"`: the iris from the blank scene onto Emberwell's station, with no opening (no first key: a return never plays
it, and its card is HTML, outside the strip).

## 6. The parts

Each part is one pull request at the version named, in this order. Every part after A1 changes only `src/front/`,
its tests, docs and the template's lines (A2 also one sentence of `src/labs.json`'s `$about`), and runs `labs`,
`replay`, `front` and the three `*` suites (A8, docs only, the three `*` alone).

### A1. The plumbing and a first room (dark) · v0.109.0

Every edit to the build and the shared tooling, so no later part reopens them:
1. `tools/play.mjs`: `prepare`'s `self`; `pack`'s `run`, `late`, `lists` and `home`; `boot`'s `part`, `run`, `fail`,
   `hall`, `lists` and `late`; the runner and the watchdog (4.3); the three limits, exported (4.2).
2. `tools/build.mjs`: the `@play-*` directives, the play step last, non-play builds stripping the new ones and
   emptying `@play-boot` and `@play-data` in place, the budgets, the hash match and the `data-part` count it prints
   (4.2).
3. `tools/lines.mjs`: `labsLines` (3.10), with 3.3's keys (the slug, an entry's `key`, a throw on a duplicate).
4. `tools/test-run.mjs` and `package.json` (`test:front`): section 5.
5. `tools/labs-test.mjs`, `tools/replay.mjs` (D128), `tools/replay-test.mjs` (cases 8 and 10): section 5.
6. `tools/front-test.mjs`: groups 1 to 4.
7. `src/labs.template.html`: every directive of 4.1, with `@play-boot list`, so the root is still today's list.
8. `src/front/`: a first room, at `#hall` and the other hall hashes only: `00-core.js`; `20-world.js` (the Rune Hall's
   floor and walls, plain); `30-hero.js` (the Wanderer walking, a plain `E.Humanoid`); `99-start.js` (the scene,
   `game.start`, the handles of 4.6); `page/head.html`, `page/bar.html` (the bar), `page/list-tail.js` (`__play.labs`
   and the bar's count); a sign whose words are a `labs.*` line, to prove the block end to end. Every word a line.
9. `README.md`: :357's count, 31 to 32 with the build, and its time, about an hour; `test:front` in that list; and a
   line in This writes (:344-350): "`index.html`, the play file: every page inside one file, its home the Labs list"
   (A5 makes it the Waystone Hall). `docs/DECISIONS.md`: D123 (dark), D124 to D128.
10. The comments that call the list the home, worded for both states (the Labs list while `@play-boot list`, then the
    Waystone Hall, `src/front`, with the list at `#list` and `?list`; D123): `tools/build.mjs:128-129` and
    `:149-150`, `tools/play.mjs:1-4`, `:8` and `:15-16`, `tools/labs-test.mjs:7`, `:10` and `:83-84`,
    `tools/replay.mjs:6-9` and `:84-86`, and `tools/replay-test.mjs:14-15`. After A1 `tools/build.mjs` is an
    `EVERYTHING` path and `tools/play.mjs` is A1's alone, so the flip (A5) edits none of them.

Suites: every one, since `tools/build.mjs` and `package.json` are `EVERYTHING` paths: the 30 and `front`, about an
hour (the last full run took 57 min 47 s). No other part pays this. If one unrelated suite flakes, rerun it alone.

Done when:
1. `node tools/build.mjs` twice leaves `git status` clean, and `git diff -U0 origin/main -- examples/labs.html` shows
   one changed line only, the footer's version (`my-3D2dge v0.108.x · dev-build` becomes
   `my-3D2dge v0.109.0 · dev-build`, `src/labs.template.html:164`).
2. The build prints the head, the file and the `src/front` part against their limits, and fails past each (tried
   once by lowering a limit locally, not committed).
3. `index.html` holds one readable engine banner (`/* ---- inlined from engine/my-3d2dge.js ---- */`; the 3D starter
   keeps its own minified engine) and 9 `data-part` elements, the count the build prints: the 8 bodies shared at
   v0.108.11 (the engine and the three mocap files, `src/mocap/readable.js`, `mocap.js` and `sets/hero.js`, now the
   run and late parts; `engine/modules/dualsense.js`, `engine/modules/mode7.js`, `engine/my-3d2dge-3d.js` and the API
   card) and `src/front`'s part. The eight are compared with v0.108.11's by each body's first non-empty line, version
   numbers normalised (`/\d+\.\d+\.\d+/g`, as `tools/test-run.mjs:91` does), never by hash: the bump changes the five
   that carry the version (the engine, `dualsense.js`, `mode7.js`, the 3D engine, and the API card in its heading).
4. The root and `?list` are today's list with no `window.My3D2dge`; `#hall` draws the room, with `__front.frames`
   counting.
5. The four routes run no hall code and show no bar (each page's own boot splash is its own); `?play=nope` shows the
   missing notice with no splash, bar or canvas.
6. The throwing and the never-drawing copies fall back to the list; the hidden one (emulated) does not, and the hidden
   never-starting one falls back only after it is shown.
7. `labs-test`, `replay-test` (case 8 pinned, case 10 exact) and `front-test` pass, and `test:changed` is green.
8. Squash-merged, and the full `npm test` started in the background.

### A2. The stations, the cards and the review loop (dark) · v0.110.0

1. `10-plan.js`: `plan()` (3.3). `src/labs.json`'s `$about` gains "key (optional): the station's slug, kept through a
   retitle (the hall's key and its labs.* line ids, src/front/DESIGN.md)": like any `labs.json` edit, this also
   changes `examples/labs.html`'s inlined copy.
2. `20-world.js`: the rooms from the plan, plain: the Hall, the road, the Gate's apse, the Forge, the Vault, the
   Workshop, and the Annex when needed; doors, plinths, rings and signs.
3. `40-cards.js`: station cards (3.4, less the Gate's save, Copy a note and Open and record); the waystone directory;
   the Board's inbox and tried marks (D129); the pause menu's Directory, To check and Every page.
4. `50-arrive.js`: the hashes, leaving, coming back, `pageshow` (3.6).
5. `55-list.js`: the list view's pad, its scroll and follow (3.6). A1 made its scene, `follow()`, `to()`, L, and Back
   to the hall in the bar, in `99-start.js`, its keys in `00-core.js`; the pause menu's Every page is item 3's.
6. The bar's "N left" kept current as notes are tried (A1 writes it once, from every note); C (L is A1's); a click to
   walk.
7. The words, as lines.
8. `front-test` groups 5 to 8, 11, 12 (the bar and the touch buttons) and 16; `replay-test` case 10 adds a card.
   `docs/DECISIONS.md`: D129.

Done when `front-test` proves: one station per entry, and each of the 192 `#list a` reachable from exactly one card;
the plan with 100 extra kits and an unknown section; walking and cards; leaving and coming back by Back (and by All
labs from A5), also with storage blocked; the inbox loop at one tap a note; the list view's Tab and Enter; the scenes'
input maps. `test:which` names no `EVERYTHING` path; `test:changed` is green; merged.

### A3. Emberdeep's look, the Gate and the opening (dark) · v0.111.0

1. The look (3.9), with provenance comments and drift checks: the pillars (wall type 2, in `plan()`'s cells and
   blocked), the Hall's four braziers lit from the first frame, the Gate.
2. The lights (3.8, D131): an ambient high enough, or a light at the road and every station, that nothing a phone
   shows goes dark on a desktop (lit, everything outside a light falls to `ambient`: engine:2150; Emberdeep's title
   room uses .1, `90-scenes.js:200`); `lights.enabled` set in the hall's `enter` and cleared in the other scenes' (the
   renderer lights any scene while it is on: engine:2871-2872).
3. The logo, below the bar, and the version label, both lines; after the opening the label is the waystone
   directory's footer (3.9).
4. The Ember Gate's card (3.4).
5. The opening (3.1, D130), as a state of the hall scene (its update and draw), never a scene of its own: the
   watchdog and the late parts wait on the hall's own drawn frames (`__front.frames`, `99-start.js:73`, :142;
   `tools/play.mjs:171-181`). The landing's fall is the hall's, as Emberdeep's `dropIn` makes it; `30-hero.js` reads
   `hero.z`.
6. Sound (3.9): the four sounds defined, the title song passed as its object, nothing before the first gesture.
7. Ilsa and her three lines (3.5 item 2): the first one while `front:opened` is unset, the return line on a return
   (`#at/`, `#board/`) and on any later load, the all-tried line once `untried()` is empty (A6's item 6 then only
   checks it). The waystone is A2's (its crystal at (44,46), `20-world.js:80`, opened by T, △, Travel and the
   Directory); A3 adds Ilsa beside it, as Emberhold draws her (3.7), on her own blocked cell, not on its ring (44,47).
   She is a place `nearest()` returns (it reads only `P.places`, within 10 units: `99-start.js:3-7`), so USE and the
   touch button read TALK (`front.touch.talk`: `99-start.lines.json` holds only `front.touch.open` and
   `front.touch.waystone`). Her lines are in her part's lines file, with Ilsa and MY-3D2DGE in its `names` (3.10).
8. The runes, one per note, round the circle's rim: decals drawn each frame from the tried marks, `RUNE` unlit and
   `RUNE_HI` lit, placed with the baked glyph band at 48.5 (`20-world.js:21-25`), never baked into the floor (a mark
   would re-bake it). The all-lit flare fires when a mark makes every rune lit (`markTried`, `40-cards.js:34-40`; a
   return's mark, `50-arrive.js:48`; another tab's, `40-cards.js:25`), never on a load that finds them lit already or
   when there are no notes; its chime sounds only after a gesture, and its fist pump (Victory Fist Pump, speed 1.2,
   `96-hero-clips.js:49`) plays only with Mocap present. The **!** marks over the notes' targets are A2's
   (`20-world.js:123`, `r.marker`, which bobs, and not under reduced motion: engine:2458) and stay as they are.
9. `front-test` groups 9, 10, 13 and 14; `tools/test-run.mjs`: `56-town.js` among the front suite's Emberdeep paths
   (Ilsa). `docs/DECISIONS.md`: D130, D131.

Done when `front-test` proves: the opening (the start zoom throughout, still until `DOMContentLoaded`, skipped by a
key, Escape, a tap or a click, the bar's To check opening the inbox during it, the landing's clip at touchdown, an
iris on a second load, never on `#at/`, `#gate`, `#board` or `#wing/`, cut under reduced motion); no sound before a
gesture; the lights' rule and the step-down (the same `stateHash`); the
Gate's Continue (Wanderer and Codex; a corrupt save); no `ed:*` key written; the drift checks; the version label
visible with the directory open. The opening's filmstrip has been read; `test:changed` is green; merged.

### A4. The wings dressed, the map, and the devices (dark) · v0.112.0

Still dark: until A5 the root is today's list, so this part's checks and screenshots, and any try on a device, open
`index.html#hall` (or another hall hash), and nothing here waits on the flip.

1. The Forge: the anvils and the great anvil are A2's, their hearths A3's (`20-world.js:65-70`, :82). A4 adds the
   Animation lab's mannequin. `plan()` gives the kit whose route is `?play=2d#animlab` (by route, never by title: 3.3;
   today the anvil at (56,59)) the kind `mannequin` on its anvil slot (`10-plan.js:68`). `20-world.js` gets a
   `PROP.mannequin` (a posed `E.Humanoid` drawn with `r.actor(…, { pick: p.key })`, or `r.prop('statue', …)`) and a
   `TALL.mannequin`: `drawWorld` calls `PROP[p.kind]` for every place and puts its **!** and name at `TALL[p.kind]`
   (`20-world.js:122-123`, :126), so a kind without both throws in draw. `front-test` picks the Forge's anvils by kind
   `'anvil'` (`tools/front-test.mjs:457`, :469), so the mannequin drops out of those checks.
2. The Vault: the rifts' crystals and the Far Gate are A2's, their motes A3's (`20-world.js:71-78`, :83). A4 adds the
   3D notice to every card whose Play opens `?play=3d…` (`s.play === '3d'`: the Vault's eight and the five 3D notes on
   the Board), as 3.4 says: it checks WebGL 2, WebAssembly with SIMD and import maps, names what is missing, informs,
   and never disables Play (`card()` has no notice today, `40-cards.js:55-82`).
3. The Workshop: the benches and scaffolds are A2's, their crates and planks A3's (`20-world.js:84-85`). A4 shows a
   scaffold's question as the HUD's tip while the Wanderer stands on its ring (3.3).
4. The road's milestones and the Annex's plinths and signs are A2's (`10-plan.js:59-62`, :76-88; `20-world.js:81`, :86,
   :125). A4 proves the Annex drawn: a test adds entries to the list before the hall's part runs (`P` and `map` are
   made once, `20-world.js:8`, :43; group 5), and its screenshot is read, since today's list makes no Annex. The wings'
   signs gain their lines (3.7's How it teaches), and `map.isFront` keeps the far walls standing (3.2's Walls).
5. The Shell map and the minimap (none exists yet: `KEYS.map`, `00-core.js:55`, is read nowhere).
   - The hall scene's update (`99-start.js`) opens `ui.show('map', { map, at: hero, markers, labels, onPick })` on
     `I.pressed('map')` with no screen open, and so does the pause menu's Map (3.6): the **!** as markers with
     `label: '!'` (`markedPlaces()`, `40-cards.js:43`), and the wings' names as `labels` in world units (marker labels
     and `labels` draw only on the large map, engine:10641, :10648). Its void is blacked out by a `fog` of the plan's
     floor, and the map screen fits a 16:9 window without scrolling (3.7's `E.Shell` row; section 10). `onPick` hides
     the screen first (3.6).
   - It calls `ui.hud({ … })` once a step, with `minimap: { map, at: hero, markers: [{ x, y, kind: 'diamond', color:
     '#ffcc55' }], onClick: () => openMap(), camera: true }` only where `LIGHT.rule` holds (no coarse pointer,
     `25-lights.js:14`; `at` reads `hero.facing`, in radians, `30-hero.js:13`). That is the single `hud()` call the
     scaffolds' tip (item 3) and A6's counts join: each `hud()` call hides the pieces it leaves out
     (engine:10337-10347).
   - The leave and blank scenes clear it with `ui.hud()`: nothing hides it on a scene change (only a Shell screen does,
     engine:10543), so it would stay over the swirl and the iris.
6. Copy a note (`<title> · E.diagnose().short · <route>`; where the clipboard is missing or refuses, a read-only
   `<textarea>` of the hall's own, selected; the same screen whatever the clipboard answers) and Open and record
   (`&record=1` added to the route's query, before its `#` where it has one, by an anchor the hall makes, which the
   leave scene clicks; the card says to save the session on that page before coming back): 3.4.
7. The TV pass at 1920x1080 (and 1280x800): a page of the inbox and of a wing (paged since A2, 6 a page,
   `40-cards.js:16`), the directory's wings and the map each fit their panel at the Shell's default scale (2.19 at
   1920x1080), without scrolling; the bar at a ten-foot size of its own; the Shell's hints showing ✕ and ○ after a pad
   press; the bar at 0.35 after a pad input, in the hall only (3.8).
8. The phone pass: the upright framing read from screenshots (`camera.tall` 1.5 was set, `99-start.js:59`, and group
   14 holds it; keep it or lower it, 3.2: made 1 at A4; overscroll and touch-action are in since A1); the bar's right-hand reserve
   with the safe-area insets, and the bar compact on its side; the bar off the Shell's screens (it covers the Shell's
   Back and, wrapped on a phone, a tall card's top); 44 px for every target A4 adds (the map on touch: a tap opens the
   nearest wing's page of the directory, 3.6) (3.8).
9. `front-test` groups 5 (the Annex drawn), 6 (the map, Copy a note, Open and record, the 3D notice), 12 (every
   target), 15 and 17.

Done when `front-test` proves: every touch target the hall makes is at least 44 px at 390x844@3 and is what a tap at
its centre hits (none under the bar), and a tap on the map opens the directory at the nearest wing; a stubbed pad at
1920x1080 reaches every station through the waystone; M opens the map with one **!** marker per `markedPlaces()`
entry, and a click on a station's point on its canvas closes it, carries the Wanderer there and opens that card; no
Shell screen the hall opens scrolls at 1920x1080 or 1280x800 (the map, a page of the inbox and of a wing, the
directory); the minimap shows at 1920x1080 and not under `(pointer: coarse)`; an Annex made by a test is drawn; Copy a
note puts the version and the route on the (stubbed) clipboard, and with the clipboard refused or missing shows the
text box, selected, with the hall's state the same either way; Open and record opens the note's route with
`&record=1` before its `#` (where it has one), and there `My3D2dge.session.recording` is true; a Vault card and a 3D
note's card show the notice, and Play still goes; the slow-link run reports a first paint under 600 ms and its first
frame, best of 3; all at `#hall`. Screenshots of every wing (the Annex's included) at phone and TV sizes have been
read, the Hall's north wall standing in both views; `test:changed` is green; merged.

### A5. The flip: the Waystone Hall becomes the home · v0.113.0

Its own pull request. It comes after A4, so the home it switches on already has its phone and TV passes, its 44 px
targets and group 15's timing, all proved at `#hall`; the owner's list below rests on them. The flip is its own
flagged commit: `<!-- @play-boot list -->` becomes `<!-- @play-boot hall -->` (`src/labs.template.html:8`). With it:
- `DOCTRINE.md:188` amended (D132): every page two taps from the home's first paint; To check and the list one tap;
  `?list` the plain list. D123 recorded as landed (its Landed in, `docs/DECISIONS.md:2389`, "switched on in A5",
  names v0.113.0), and D87, under its entry only (after its Landed in, :1605), marked
  "**Superseded in part by D123** (v0.113.0): the home is the Waystone Hall; the list is at `#list` and `?list`, and a
  carried page's All labs lands on `?#<page id>` (D127)".
- The README's lines on the home now name the hall: :5; :121, the Labs row (`examples/labs.html`), where only the
  play file's clause changes ("carries the same list with every page inside it, at `#list` and `?list` beside its
  home, the Waystone Hall") and its All labs parenthetical (in the play file, All labs comes back to that page's
  station in the hall: `tools/play.mjs:10`, `src/front/50-arrive.js:36-40`); :125; :351, the line A1 added to This
  writes; and :368, `test:front`'s, which says "the dark launch" ("its build, its routes, the launch (the root runs the
  hall, `#list` and `?list` the list), the fallback to the list"). The versions paragraph (:401), `CHANGELOG.md:6` and
  `tools/stamp.mjs:2` stay true with no edit: the home shows its build under the logo on a fresh start
  (`src/front/05-look.js:126`; `99-start.js:207`), in the waystone directory's and a wing's footer (`40-cards.js:289`,
  :301, :312) and in the list view's footer (`src/labs.template.html:164`).
- The template's head comment (`src/labs.template.html:13-15`, "this list as its home" at :14), which
  `examples/labs.html` (:12-14) and `index.html` carry too: the flip's one change there but the footer's version, a
  comment `labs-test` doesn't read, noted in the pull request. Its new words hold none of `@play`, `front-bar` or
  `game-lines`: group 1 fails on any of them in the Labs page (`tools/front-test.mjs:155-156`; section 10). For
  example: "index.html, at the repository's root, is the play file: every page it links to inside it
  (tools/play.mjs), its home the Waystone Hall (src/front) with this list at #list and ?list, so the one file plays
  everything, from disk or from any server."
- The hall's own header (`src/front/00-core.js:7-8`: "Until the flip (A5) the root is still the list, and the hall
  runs only at its own addresses (#hall, #at/..., #gate, #board, #wing/...).") becomes "Since the flip (A5, v0.113.0)
  the root runs it; #list shows the list over it, and ?list is the list with no engine." It is the one dark-launch
  sentence left in `src/front`. A1 worded its tools' comments for both states (A1's item 10), so the flip edits none of
  those; the comments beside the tests A5 changes go with them (below).
- `docs/HANDOFF-FINISH.md` B1: its pointer to the To check cards (:52) becomes the Notice Board (or `index.html#list`),
  and it gains the front door to play, on a phone through 52in1 and on a TV with a DualSense: the landing, the bar's one
  tap, a note's round trip, a kit note's round trip inside 52in1 by the hub's back and by the phone's
  (`docs/HANDOFF-FRONT.md` section 8, question 10), the Gate's Continue; on the phone from a web address, the back
  gesture with a card open closes it, and in 52in1, where a card closes with its Back or ○, does the gesture step the
  frame back or close the game (the engine pushes its back guard only in a page of its own, engine:3207, :3211; 3.8);
  on the TV, the list view by pad. Not a To check note: a note's link must be a `?play=` route (labs-test,
  `tools/labs-test.mjs:102`), and the home is none.
- `docs/HANDOFF-FINISH.md` B2 gains a row for D123 to D132: "the front door: the Waystone Hall as the home (dark
  until v0.113.0), the root's early engine and its fallback, the build's play step, the hall's words, returns by the
  address, the replay of the root, tried marks, the opening, phones unlit, DOCTRINE's one-tap rule", landed in
  "v0.109.0 to v0.113.0 (`docs/HANDOFF-FRONT.md`)".
- Noted in the pull request, not edited: Emberdeep's All labs tooltip ("The Labs page: every lab, test page and
  demo", `src/emberdeep/62-developer.js:776`, `64-menu.js:176`), wide of the mark in the play file, where All labs
  comes back to the hall: Emberdeep is never edited for it (D123). The two To check notes that say "the home page"
  (`src/labs.json:14`, :21) keep their words: still true, and a reword would bring their tried marks back untried
  (D129).
- `front-test` (section 5):
  - Group 3 follows the word by itself: it reads `@play-boot` from the template (`tools/front-test.mjs:139`) and
    branches on it (:216-232). Its hall branch (:222-232) first runs here. Its `#list` case waits for the list scene
    (`__front.game.sceneName === 'list'`), not for `hallRuns` (:224), which waits 20 s (:212) for hall frames a `#list`
    load never draws (the list scene starts it: `src/front/99-start.js:179`, :208; `frames` counts only the hall's
    draws, :110), then passes by its fallback: 40 s lost, never a failure. Its label (:211) and the header's line for
    it (:8-9) say "the launch", the header naming the tap below too.
  - Group 3 also taps To check before the hall runs: D132's one tap from the first paint, which no test makes today
    (group 4's load-time tap is Every page, once `window.__front` exists, :357-368; group 14 taps To check after
    `hallDrawn`, :1566-1567; group 15 times the first paint and taps nothing, :1653-1658). The root at 390x844@3 with
    touch, served with everything from the engine's run part on held back, as `/front-slow` holds back the late parts
    (:118-126, its cut at :124; this one at `data-file="engine/my-3d2dge.js"`, byte 178,701 of v0.112.0's file, the
    bar's To check at 110,469). Tap `#front-check` once it shows, then release the rest: `location.hash` is `#board`,
    `__front.ui.screen` is `'inbox'`, `__front.opening.kind` is `'none'` and `__play.failed` is false. Before the
    runner the link is a plain `href="#board"` (`src/front/page/bar.html:2`), the bootstrap keeps `html.front` for it
    (`tools/play.mjs:128-129`), and the hall starts at the inbox (`50-arrive.js:28`, :136; `99-start.js:179`). Prove
    it can fail (the hall's start made to ignore `#board`, then restored).
  - Group 7's All labs half (:832-839) asserts the arrival when the home is the hall, and runs in both passes (out of
    `if (!init)`, :832), so with `localStorage` throwing too (D127: the address alone). After the click it waits for
    `__front.game.sceneName === 'hall' && __front.ui.screen === 'card'` (a return irises in from the blank scene,
    `99-start.js:208`), then asserts `location.hash === '#arena'` (only a mark settles the address,
    `50-arrive.js:51`), `__front.card === 'line/emberwell'` and the hero within 2 cells of
    `__front.station('line/emberwell')` (`routeOf`, `50-arrive.js:36-40`). Its comment (:833-834) and the header's
    line (:34-35, "the list until the flip, A5") say so.
- `replay-test`'s case 10 recorded at `index.html?record=1` (`tools/replay-test.mjs:207`), in the flip's commit or
  after it: before the word flips the bare root runs no engine, and `record()` waits 60 s for a recording and throws
  (:46). Its replay's page check (:228) becomes `onFile('index.html') + '?record=1,'` (`tools/replay.mjs` prints the
  session's own query and hash after the file: :76, :103, :105), and its header (:19-22) names the new address. Its
  choice checks (:232-236) keep their `#hall` rows and gain `/?record=1` on 0.113.0, giving `index.html` (the served
  home's own address from A5).

Done when: the root opens the hall, and `#list` shows the list over it (group 3); `labs-test` passes as A1 left it
(the `h1`, `tools/labs-test.mjs:97`; the 192 links, each a `?play=` route on the file's own path, :101-102; the pages
letter for letter, :112; both ways back, :150-157); `?list` is today's list with no engine; a carried page's All labs
(`?#arena`) arrives at its station with its card open, with storage blocked too (group 7); the bar's To check, tapped
before the hall runs at phone size, opens the inbox (group 3); case 10 records at the bare root and replays on the play
file; `test:changed` is green; squash-merged; and the full `npm test` in the background is green or fixed forward.

### A6. The toys · v0.114.0

1. The kata at the dummies (3.5 item 3): the dummies on cells `plan()` blocks; `E.Combo` slash, backslash, spin,
   thrust, one press a step (`input.buffered`); `hitFx` with `sound: false` and the hall's clang; the dummies' wobble;
   the thrust's finisher knocking all three. The chain's `state` given to the rig as `attack` in `poseHero`
   (`30-hero.js:48-52`); a swing stops a playing clip at once (`HCL_stop(h, .07)`, as `96-hero-clips.js:102`), and a
   wished celebration waits until the chain is idle (`!combo.busy` in `30-hero.js:42`'s test); his swing's ribbon drawn
   by `hero.rig.drawSmear(r)` in `drawHero` (3.7's Motion row). SWING in the touch buttons and `hudFor`'s prompt by the
   dummies (3.8).
2. Six cold braziers to light (`front:braziers`), at fixed cells (3.5), found by the toys' own near test (3.5's
   Verbs); the Gate's fire grows with each, and roars when all are lit (its halo, flames and light, never a re-bake:
   3.8's Lights).
3. Seven embers (`front:embers`), the HUD's count (in `hudFor`'s one call), the Gate's flare, and the fist pump when he
   stops (A3's wish); none replayed on a load that finds them all (the runes' rule).
4. The six rune pads and RESET with their `{code}` tips (3.5's table). The pads keep their own record, never read
   back from the engine. While he stands in the Rune Hall (`inHall`, `20-world.js:14`) the hall's `enter` sets VIEW,
   WEATHER and LAMP again from it, after `arrive(d)` has put him where he lands (`99-start.js:84`): a waystone jump,
   or the list view and back, re-enters the scene, which resets the view and clears the weather (engine:3554, :4248),
   and `enter` resets the lights and the time (`99-start.js:78-79`; SLOW ends there, its record and its timer with it).
   TURN needs no re-set: the yaw outlives scenes (engine:3103) and `rotateView` adds; nor FILTER, which the engine
   keeps too. When he leaves the Rune Hall, walking or by a jump, the record clears and RESET's restore runs
   (`game.resetCamera()`, engine:3106, and `game.screen.filter = game.settings.filter` among it).
5. Idle (3.5): the hall's own clock, counted only with nothing open and set back by any input; the kata at 8 s
   (`titleKata`, copied), the camera tour at 30 s (the follow off, then back), neither while `game.reduceMotion`.
6. (Ilsa's all-tried line is A3's: `ilsaKind`, `30-hero.js:203-206`, tested by group 6, `tools/front-test.mjs:681`,
   :697.) Made at A6 (3.5 item 2): she also says it as the last rune flares (`stepRunes` calls `ilsaSay('done')`), and
   group 8's flare checks read `__front.ilsa.said === 'done'`.
7. `__front.toys` (4.6: the kata, the dummies, the braziers and `light`, the embers, the Gate, the pads and `use`, the
   idle), in the header's handle list (`00-core.js:23-26`); the toys' bits in `game.stateHash` and `debug.snapshot()`
   (`99-start.js:201`, :203), never `lights.enabled`. `front-test` group 18, stepped (group 13's way), and its
   header's list (`tools/front-test.mjs:1-98`, groups 1-17 today); group 10's drift for the copies (the dummies'
   spring, `92-gallery.js:21-23`, and react's push, :42; `KATA`, `90-scenes.js:177`, and `titleKata`'s timings,
   :178-188); `replay-test` case 10 adds a pad and the kata, reached by recorded keys or clicks before the waystone, its
   probe and header (:19-24, :207) with them. The kata's filmstrip skips the opening with a first key
   (`50-arrive.js:152` consumes it), then presses J four times, each within its step's recover (engine:5673-5678; the
   command in section 5's Filmstrips). Progress gets A5's commit (`bc4153d`).
8. Section 9: the three engine gaps found checking A6's facts (12 to 14), and those found while building it and at its
   review (15 to 17), for A7's log.

Done when `front-test` drives every toy through `__front.toys` and the engine's input (group 18); no toy's state reads
a real clock or the frame rate (`game.fps`, `game.hz`, `game.stats`, `performance.now`, `Date.now`): group 18 steps
them by `game.advance`, drawing a frame only where a check reads one (the swing's ribbon, the toys clear of the !s, the
Board's ember, LAMP's phone check and the run at 60 and 120 frames a second), and LAMP's step-down only draws, as A3's
does; the toys' bits are in `game.stateHash`; case 10 replays exactly; and the kata's filmstrip (`--out` under
`check-output/`, `--compare` implying `--seed 1`) has been read; `test:changed` is green; merged.

### A7. Languages, budgets, filmstrips and docs · v0.115.0

1. Languages. At v0.114.0 `lines-scan` at `#hall` and at `#board --keys down` reports no word outside a line (group 16
   has run both since A2: `tools/front-test.mjs:1806-1810`), and under en-XA the desktop HUD (the prompt with its
   hint, a scaffold's question, the embers' count), the directory, a wing's page and the toasts read as lines too:
   there are no stragglers. A7 extends group 16 to what lines-scan cannot see (section 5, group 16: the desktop HUD,
   the directory with a wing's page, and every literal id `say()` asks for, checked against the block statically,
   since en-XA fakes a missing line's English) and makes a line of anything those checks find. Two seams under another
   language, each an A7 call (its own commit, written in where the call goes): the bar wraps to a third row under
   en-XA at 390x844 once the hall runs (3.10 item 4: D132's hold is English's alone), logged in `src/front/DESIGN.md`
   and an Amended line under D132, or the tail filling the bar's spans from a `game-translations` entry that exactly
   matches `?lang`; and the corner's menu label, made at `new E.Game` (`00-core.js:50`), which after a return that
   put the language back keeps the address's first one (3.6's Coming back), logged, or the language put back before
   the game is made.
2. `?lang` on every way out. The hall's own leaves have carried it since A2 (a card's Play, its links, Open and record
   and the Gate's Continue, as a copy with `&lang=`: `50-arrive.js:74-79`, :89-91), and `returned()` puts it back on a
   return (:61-69, `99-start.js:203`). A7 adds it to the two ways that drop it: the bar's Play Emberdeep
   (`page/bar.html:4`, a static `?play=emberdeep`; its click at `99-start.js:184-189` only ends the opening), which also
   writes `front:left` for the Gate so Emberdeep's All labs (`?#emberdeep`, `tools/play.mjs:65`) brings the language
   back; and, under `?lang`, the list view's anchors (`#list a`, followed by the browser or by the pad's ✕,
   `55-list.js:19`), with `#list` as labs-test reads it (no anchor added; its 192 hrefs as they are without `?lang`).
   Both get tests (section 5, group 7). 3.8 says what the file can show under a language it lacks.
3. The owner's answers to section 8, where any came. Otherwise the proposed defaults stand: D129 and D130 already
   record questions 6 and 4 (their Answered lines), and the rest (each "nothing changes") go in `src/front/DESIGN.md`'s
   open questions and the owner's message. Each default is still what the code does at v0.114.0 (checked in A7's facts
   check).
4. The budgets' final numbers recorded here (4.8): the head, the file and the part from the build's log
   (`tools/build.mjs:338`), the lines block and the hall's CSS measured as bodies, as 4.8's rows count them.
5. Filmstrips of the opening, the kata and a return, with `--compare` against A6's build, taken from main
   (`git fetch origin main && mkdir -p check-output && git show origin/main:index.html > check-output/front-before.html`).
   The opening and the kata at `index.html#hall` with `--compare check-output/front-before.html#hall` (the kata's
   command in section 5's Filmstrips, its eval reading `__front.toys`, which both builds have). The return at its own
   hash on both sides: `node tools/filmstrip.mjs "index.html#at/line/emberwell" --out check-output/front-return.png
   --compare "check-output/front-before.html#at/line/emberwell" --steps "rec:24:2 | wait:900"` (no first key: a return
   never plays the opening, and its card is HTML, outside the strip). Each with an `--out` under `check-output/`:
   section 5's Filmstrips.
6. `src/front/DESIGN.md`, shaped like `src/emberdeep/DESIGN.md` (its "Files and load order" first, :14, its "Testing"
   last, :279), the contract the build's head error already names (`HEAD_ADVICE`, `tools/play.mjs:31`):
   - the files and their load order (4.5's table; one scope; no top-level read of a later part's `const`);
   - stations from `labs.json` and the plan's rules (`plan()` pure; keys `<section>/<slug>`; the slug equal to
     `tools/lines.mjs`'s, `10-plan.js:12-14`; kits by route, never by title; a section id never a hall word or a page
     id, `10-plan.js:57-58`; a duplicate key throws, :64);
   - the words (every word a line, `front.*` with a note each, the two kinds in `00-core.lines.json`: 3.10; D126);
   - the handles (4.6, the header's list);
   - replay and determinism (4.7, D128; section 10's Determinism);
   - Emberdeep never edited, its values copied under group 10's drift check (D123);
   - the budgets (`LIMITS`, `tools/play.mjs:30`) and the rule for a full head: retire To check notes the owner has
     tried (about 1.3 KB of lines each), then move the CSS only a screen or the HUD reads into a `<style>` the hall's
     part adds (4.8), and keep the lines block in the head for 52in1's translator (moving it is a logged deviation);
   - how to add a wing: a new `labs.json` section lands in the Annex with no edit (`10-plan.js:10`, :89); a wing of its
     own is `ROOMS` (:18), `DOORS` (:19), `SLOTS` (:21), `WINGS` (:31, the directory's order), `SIGNS_AT` (:32) and
     the routing (:89) in `10-plan.js`, `wingFor` (`50-arrive.js:21`, so `#wing/<section id>` reaches it), and its
     `front.wing.<id>` and `.line` lines with their notes (`20-world.lines.json`), clear of `TOY_CELLS` (:41);
   - the traps that last (section 10), the open questions (section 8, as item 3 says) and the engine gaps (section 9,
     F10);
   - the tests (`npm run test:front`, its groups, `FRONT_TIMING=report`; `replay-test`'s case 10).
   And the hall's header (`src/front/00-core.js:2-8`) names `src/front/DESIGN.md` as the contract and says every part
   has landed (A1 to A7: today :7 says "the look, the Gate's save, the map, the toys and the languages follow"). The
   comments that cite this plan for a lasting rule cite DESIGN.md, which carries it: 20 lines in `src/front`
   (`page/head.html:2`, 3.8's CSS; `00-core.js:2`, :37; `05-look.js:1`; `10-plan.js:1`, :34; `25-lights.js:1`;
   `30-hero.js:109`; `40-cards.js:57`, :90, :160, :224, :325; `50-arrive.js:1`, :106; `60-toys.js:1`, :62, :367;
   `70-audio.js:1`; `99-start.js:9`, 4.6's handles), and `tools/front-test.mjs:1` and `tools/test-run.mjs:47`
   (section 5's tests).
7. The README: the Waystone Hall in `## Try it` (:108), beside the Labs row (:121, its play file's clause as A5 left
   it).
8. `docs/FEEDBACK-LOG.md`: a source `### F10 · <date> · the Waystone Hall's builders (A1 to A7, v0.109.0 to
   v0.115.0)`, in F8's form (Builder; Handed: the engine at each part; Built: the hall; Acted on: worked around in the
   hall, no engine change; Not acted on (yet)), with the nineteen gaps of section 9 (eleven at A4, fourteen from A6's
   facts check, seventeen after A6's build and review, nineteen from A7's facts check; made at A7, a twentieth found
   while building it, a HUD bar's `aria-label`, logged as `**F10.20**` under the last theme) as points `**F10.1**` to
   `**F10.19**`, each `· theme · text. **Deferred:** …` (or **Watch:**). The log counts sources per theme (a theme's
   threshold is three sources, or two from different model families: `docs/FEEDBACK-LOG.md:13-14`), and
   `doctrine:check` reads only `### F<n>` and `**F<n>.<m>**` (`tools/doctrine-check.mjs:156`). The Themes table gains a
   row per new theme, its Sources `F10` (one source, so none at its threshold), its Take it up when a second source or
   a plan of its own: E.Shell on a phone and a TV (1, 7 to 11), input maps and reads (4, 13, 16), lighting and glow
   (5, 17), state a game must reset (6, 14), sound before a gesture (12), colours as arrays (15), pages inside the play
   file (2, 3: owner questions 5 and 3), the engine's words no language reaches (18, 19).
9. `CLAUDE.md`: in its opening paragraph, "the front door, the Waystone Hall at `index.html`'s root (`src/front/`, its
   contract `src/front/DESIGN.md`)"; among the fast checks, `node tools/ed-syntax.mjs --all --dir src/front`.
10. Progress gets A6's commit (`d70ce02`) and main's full test after A6 (its suites and time, as A5's row gives them).

Done when: `lines-scan` still reports no unlined words at `#hall` (drawn text, Ilsa's toast, the pause menu, Settings
and Controls) and at `#board --keys down` (drawn text, the inbox's first page, Settings and Controls; with the default
keys it plays the first note and scans Emberdeep, which has no lines: group 16's form, its first check);
the corner's words are attributes, which it never reads (the engine's words logged under item 8); `front-test` finds
the inbox, a station's card, the bar, the directory and the desktop HUD pseudo-localised, and every literal id the hall
asks for in the block (group 16); a route opened under `?lang=de` has `lang=de` in its address, whether it comes from a
card's Play, Open and record, a link, the Gate's Continue, the bar's Play Emberdeep or the list view (the test reads
the address: `E.lang.code` stays `en`, the file having no `de`); an All labs round trip from
`?lang=en-XA#at/line/emberwell` comes back pseudo-localised (with storage: group 7), and a later visit with no `?lang`
and no return hash is not; `doctrine:check` passes (no untracked binary: every strip under `check-output/`; no
engine-private `_` name in `src/` or the modules; the feedback log's F10 written as `### F10` and `**F10.<n>**`
points, nothing removed; no code after a `//` comment); the filmstrips have been read and `--compare` touches only what
each change meant to (the opening's version line under the logo differs by the bump alone, `05-look.js:127`; the kata
and the return should match pixel for pixel); `test:changed` is green; merged.

### A8. Fold the plan in · v0.115.1

This file marked done, with each part's version and commit (A8's, its version only) and the last full `npm test`'s
result (after A7); the decisions' "Landed in" lines checked (D123 to D132 all have theirs, v0.109.0 to v0.113.0:
`docs/DECISIONS.md:2391` to :2581); D132's Amended line for the bar's language (3.10 item 4) was added at A7 (its
call, `docs/DECISIONS.md:2582`), so A8 adds one, as D130's v0.112.0 one is (:2531), only where an owner's answer to
section 8's question 4 or 6 amends D130 or D129; the CHANGELOG section. What lasts lives in `src/front/DESIGN.md`
(A7). A8 also adds to `docs/HANDOFF-FINISH.md`, the owner's tasks and the agent's work after the answers, which says
nothing of section 8 but question 10: in B1's front-door bullet, "and section 8's ten questions
(`docs/HANDOFF-FRONT.md`), each with a default that stands until you answer"; in Part C, "**The front door:** each
answer to `docs/HANDOFF-FRONT.md` section 8 becomes a change (D130 or D129 amended for questions 4 and 6;
`src/front/DESIGN.md`'s Open questions brought up to date); then that file goes, every reference to it repointed (A8's
list)"; and this file beside `docs/HANDOFF-REVIEW.md` and `docs/HANDOFF-CONTROLS.md` among those that go before it,
in its Status (:8-9) and Part C's handoffs line (:107-109). The file stays while section 8 waits on the owner, then
goes as finished plans do (its text stays in git); when it goes, what still cites it (`docs/HANDOFF-FINISH.md:55`,
:59-60 and :85; its Status, :9, and Part C, :102-104 and :108, where its lines go with it; `src/front/DESIGN.md:9`,
and its Open questions' "the plan's section 8";
`docs/FEEDBACK-LOG.md:59`, the Pages inside the play file theme's Take it up when, and :398, F10's Builder) adds
`git show <the commit before the one that deletes it>:docs/HANDOFF-FRONT.md` beside the path (the last commit that
holds its final text, as in `git show b2cc5a1:docs/HANDOFF-COOP.md`), as
the feedback log does for `docs/HANDOFF-NEXT.md` (`git show 4746448:docs/HANDOFF-NEXT.md`); the comments that cite
its sections by number (`tools/front-test.mjs:596`, :615, :748, :797, :1196, :1439, :1536, :1575, :1604, :1637,
:1731; `src/front/30-hero.js:221`'s "A3 item 5") cite `src/front/DESIGN.md`'s sections by name or lose the number (a
change to them and to `src/front/DESIGN.md` runs front, replay and labs, not the fast checks alone); the decisions
that name it (D123, D130, and D132's A7 Amended line) keep their words. Done when the full `npm test` after A7 is green
(or its failures were fixed forward), [Progress](#progress) lists v0.109.0 to v0.115.0 with their commits and A8's
row its version, and `test:changed` is green; merged.

Then one more pull request at the next free patch (v0.115.2 unless a fix forward took it): Progress brought up to date
(A8's row its commit; the full test's row as `docs/HANDOFF-FINISH.md` gives it: passed, after v0.115.1 and A8's
commit, "`npm test` on main: all 32 suites in <time> (<date>)"), the Status block at v0.115.2 saying A1 to A8 are
merged and the full `npm test` passes after A8, and its CHANGELOG section's **Docs** line, as v0.108.11 (`d033d37`)
did for `docs/HANDOFF-FINISH.md`'s Part A.

## 7. The doctrine: calls made without the owner

Each is reversible (a revert undoes it), made in its own commit, flagged in its pull request and logged in
`docs/DECISIONS.md` in the house's form (`## D<n> · date · the call`, then Principle, Call, Why, Answered, Landed in).

| D | Part | The call | Principle |
| --- | --- | --- | --- |
| D123 | A1, landed in A5 | the Waystone Hall replaces the Labs list as `index.html`'s home (D86 made the list `index.html`'s home; D87 kept it as the play file's). It launches dark at `#hall` and is switched on by one word, `@play-boot hall`, in its own pull request; `#list` and `?list` keep the list one tap away. Emberdeep's values are copied with provenance and drift checks, never shared by editing Emberdeep | 3 (humans judge from the built pages, from the home) |
| D124 | A1 | the root runs the engine early through text/plain run parts and a guarded runner, only at the root and never on a `?play=` route; the engine's body is the pages' own shared part (one copy); the hall's part is the root's alone; any failure before the hall's first frame falls back to the list at once, and a watchdog counts visible time only; after the first frame the engine reports a failure (`game.fail`) and the bar's Every page still works | 7 (the build's directives, D5) |
| D125 | A1 | `tools/build.mjs` runs the play step last, so no directive searches the carried pages; `@play-lines` names its folder; a non-play build strips every new `@play-*` with its line and empties `@play-boot` and `@play-data` in place, as today, keeping `examples/labs.html` byte for byte but for the footer's version, which every bump changes | 7 |
| D126 | A1 | every word in the hall is a line: the hall's own in `src/front/*.lines.json`; `labs.json`'s prose as `labs.<section>.<slug>.*` lines through `labsLines`, in the head's block (at most 120,000 B). Deviation, logged: the HTML list stays English | the lines contract (AI Hub Languages v1) |
| D127 | A1 | returns ride the address: `prepare`'s `'?#<page id>'`, and `#at/<key>` and `#board/<slug>` through `replaceState`; `E.store` `front:left` only refines them, so the hall works with storage blocked | 2 (agent-operable: deep links) |
| D128 | A1 | `replay.mjs` keeps its `?play=` branch first (`tools/replay.mjs:77-82`) and, for an `.html` address, its per-folder lookup (:94); then, in the repository only, a `/` or root `index.html` session (its folder not named `game`, `game3d` or `handoff`) recorded at v0.109.0 or later (compared by number) replays on `./index.html` (:89-91, :95); below that, `/` keeps the Emberdeep it played until v0.92.0 (D86, :92); `replay-test`'s case 8 pinned at 0.91.0 (`tools/replay-test.mjs:175`) | 5 (deterministic: any session replays) |
| D129 | A2 | tried marks keyed by an FNV-1a hash of the note's words and stamped with the version: a reworded note comes back untried, and the card says "Tried on vX" | the owner's review loop (owner question 6) |
| D130 | A3 | the opening keeps the camera still until `DOMContentLoaded`, then pans by focus for 2.4 s at a fixed zoom; `setZoom` is never animated; it plays in full only on the first visit of a version, any input skips it, reduced motion cuts it | 10 (good enough on a phone) |
| D131 | A3 | no engine lights on coarse pointers (baked glow and emissive discs); desktop and TV lit, with a render-only step-down at a 30 ms median frame over 2 s; nothing reads the frame rate | 6 (lighting only draws) and 5 |
| D132 | A5 | `DOCTRINE.md:188` amended: every page two taps from the home's first paint (Every page, then the page); To check and the list one tap; `?list` the plain list | 3 |

## 8. Questions for the owner

Each has a proposed default the run goes ahead with; an answer becomes a change in A7, or later.
At A7 the owner had not answered: the proposed defaults stand (A7). D129 and D130 record questions 6 and 4 (their
Answered lines); the rest, each "nothing changes", are in `src/front/DESIGN.md`'s Open questions, and each is still what
the code does (checked in A7's facts check; question 2's facts brought up to date by A7's call on the list's anchors).
1. **The name.** "The Waystone Hall", after Ilsa's waystone, which is the directory. Or "The Rune Hall" (Emberdeep's
   own name for the room) or "The Ember Gate". It is no line today: the hall never shows its name (its rooms are
   lines: `front.wing.hall` is "The Rune Hall", `src/front/20-world.lines.json:8`). The name lives in the docs A5 and A7
   write (the README, :5, :121, :125, :351, :368; `DOCTRINE.md:188`; D123 and D132 with D87's mark,
   `docs/HANDOFF-FINISH.md` B1 and B2, :52, :55, :84; `CLAUDE.md`, `src/front/DESIGN.md`), in comments
   (`src/front/00-core.js:2`, `page/head.html:2`, `page/list-tail.js:2`, the tools' headers: `tools/build.mjs:129`,
   :298, `tools/play.mjs:3`, `tools/labs-test.mjs:8`, :86, `tools/replay.mjs:10`, :85, `tools/replay-test.mjs:19`,
   `tools/test-run.mjs:47`, `tools/front-test.mjs:1`), in the Labs template's head comment
   (`src/labs.template.html:14`, which every build copies into `examples/labs.html` and `index.html`), in two suites'
   printed headings (`tools/front-test.mjs:238`, `tools/replay-test.mjs:207`), in the lines block's brief
   (`src/front/00-core.lines.json:24`) and in the build's log (`tools/build.mjs:338`). So a new name is a docs,
   comments and template change, rebuilt; the logged decisions keep their words.
2. **52in1's hold.** 52in1 holds a game for a quick look when its code sends its own page elsewhere. The hall leaves by
   clicking a real anchor after your tap or press: the list's own, or, when the address carries `?lang=` (as 52in1
   passes it) or for another hero's Continue or Open and record, a hidden copy it makes and appends to the page for that
   click (the `leave` scene, `leaveScene` in `src/front/50-arrive.js`). Since A7 the list's own anchors carry `?lang=`
   where the address has it (3.6's Leaving), so under 52in1 a card's Play clicks the list's own anchor too, and only
   Open and record's is a copy. The file already sends its frame home from Emberdeep's All labs. Is a click on a real
   anchor from a game's handler fine, or should the cards show a real link? Proposed: the click on a real anchor after
   your tap or press, as the hall does since A2 (`leaveScene`'s `a.click()`); if 52in1 holds the hall's Play, the cards
   show a real link.
3. **Storage in 52in1's frame.** Its catalogue says games keep their storage; the engine's comment (engine:321-323)
   says a sandboxed frame has none. The hall works either way, but tried marks, the opening's once a version and the
   Gate's Continue need storage. Which is it on your devices? Proposed: nothing changes; without storage the marks
   last the visit (3.8).
4. **The opening.** Proposed: in full on the first visit of each version, else a 0.6 s iris, never on a return. Or
   every visit, or once ever.
5. **The way home.** On a TV the starters (`?play=2d`, `?play=3d`) and a lab, Scarfrunner (and the Vehicle Lab and the
   Track Lab, until v0.117.0 deleted them: D134), have no way home but the hub. Should the engine's pause menu gain an
   "All pages" item for pages inside the play file? That is an engine change: its own plan and a full suite. Proposed:
   not in this run (no engine change: section 10); their way home stays Back or the hub.
6. **Tried marks.** Proposed: a note stays tried until its words change. Or every mark clears with each version.
7. **`ed:card`.** Should Emberdeep publish a small card (name, level, depth) for the front door, through a part
   listening on its BUS, instead of the hall reading its save under a drift check? Proposed: no; the hall reads the
   save, never writes it, under the drift check (section 10's Out of scope, 9).
8. **The DualSense's light bar,** a colour per wing (through the hub's channel)? Out of this run's scope.
9. **Is this the plan `docs/HANDOFF-FINISH.md`'s B3 waits for** (the plan that replaces co-op)? If so, B3 can point
   here. Proposed: B3 stays as it is until you say.
10. **The hub's back.** 30 of the 31 notes open the 2D or 3D edition, which have no All labs link. Inside 52in1 a
    note's round trip needs the hub's back (or a phone's back gesture) to step the frame back to `#board/<slug>`.
    Does it, or does it close the game? Proposed: nothing changes in the hall; if the hub's back closes the game, the
    reopened file opens on the rune circle (`routeOf` in `src/front/50-arrive.js`), and the note stays untried until
    its card's Mark tried (`40-cards.js:204`; D129).

## 9. Engine gaps, for the feedback log

Found while designing; none is fixed here (no engine change). A7 logs each in `docs/FEEDBACK-LOG.md`, counted by
theme, as a candidate for a plan of its own.
1. Shell HUD buttons (`.esh-hb`) are about 27 px, under the 44 px touch standard (engine:10128-10134).
2. The starters (`?play=2d`, `?play=3d`) and three carried labs (Scarfrunner, the Vehicle Lab, the Track Lab) have
   no way home on a pad (owner question 5).
3. `E.store`'s comment says a sandboxed frame such as the hub's has no storage (engine:321-323); 52in1's catalogue says
   its games keep theirs.
4. `THIRDPERSON`'s map (Pad8, engine:1587) lacks the touchpad's Pad17, which `docs/CONTROLS.md:64` gives every map;
   the hall and Emberdeep bind it by hand.
5. The engine has no lighting tier for phones: "fast" lighting is the adventure kit's (`10-adventure.js:151-156`), so
   each game makes its own pointer rule.
6. `game.start({ boot: false })` leaves the game booting: engine:3434 sets `this._booting` before that option's early
   return (:3437), and only a failed boot step or the boot's end clears it (:3442, :3455), so every later `game.go()`
   is held for a boot that never ends (:3526). `tools/standard-test.mjs:499-500` tests `boot: false` only for the
   splash and the first scene.

Found while building A4 (its builders and its review), each worked around in the hall or left:
7. The Shell fills a screen's first button with gold (`.esh button.pri`, engine:10161) and rings the focused one with a
   2 px line (:10162), so once a pad's d-pad moves the focus two buttons are lit, the gold the brighter (at ten feet it
   reads as the cursor). The hall moves the gold with a shown focus in its own CSS (`page/head.html`, 3.8).
8. A hidden toast sits at `top: var(--pt)` moved up by its height and 30 px (engine:10137), so it is wholly off the
   window only while it stands at the Shell's top; a game that brings it lower must work out the hidden offset again
   (the hall's -78 px, `page/head.html`, 3.8).
9. The Shell's map draws its labels and its markers' labels in a fixed 12 px canvas font (`(large ? 12 : 7) + 'px '`,
   engine:10640; a theme sets only the family) on a 720-px canvas scaled to fit: about 5 CSS px on an upright phone
   (312 CSS px wide at 390x844). No hall-side fix: there a tap opens the directory, which names the wings anyway (3.6).
10. The Shell scrolls a panel only to keep the focused button in view (`scrollIntoView`, engine:10593, :10829): a
    screen whose buttons all fit but whose words overflow can't be read to its end with a pad. The hall scrolls its
    panels by the right stick (3.8).
11. Under 640 px the HUD's tip stands at `bottom: calc(var(--pb) + 262px)` (engine:10150), mid-screen on an upright
    phone, where a long tip covers the followed hero. The hall stands it under its bar (3.8).

Found while checking A6's facts (at v0.113.0), each worked around in the hall:
12. `game.hitFx` plays its sound through `game.audio` unless `sound: false` (engine:3302), and that first call makes
    the AudioContext (engine:8436), even before any gesture from a pad: the hall turns it off and plays its own (3.5).
13. The engine keeps no idle time: `input.anyPressed()` is one step's actions (engine:1192); Emberdeep's title
    (`90-scenes.js:211-213`) and the hall each count their own (3.5's Idle).
14. A scene's `view` resets the view (engine:3554) and the weather is cleared (:4248), but `rotateView`'s turn outlives
    the scene (:3103, kept by `setView`, :3091): a game resets it with `game.resetCamera()` (:3106). (The screen filter
    outliving a scene is no gap: it is the player's Settings › Screen filter, engine:3707.)

Found while building A6, each worked around in the hall:
15. `px.col` reads an array of four as `#rrggbbaa` (`toHex`, engine:172, :370: its fourth number an alpha out of 255),
    while a floor colour's fourth number (`floorTex`, the stress test's `RUNE` and `RUNE_HI`) is its glow: a floor
    colour handed to `r.groundRing` draws nothing. Every station's ring was so drawn, unseen, from A2 until A6 drew it in
    a CSS colour (`RUNE_COL.on`).
16. `input.move()` is a read with a side effect: it notes the stick as steered (`_steerAt`, engine:1194), which the
    flick rule reads (a flick the game read no steer for backs a menu out), so a game can't ask whether a move is held
    without changing how the next flick is read. The idle reads it only where the hall's walk already does (no Shell
    screen open, `60-toys.js` `stepIdle`).
17. `r.prop` takes no `solid` (its queue's options, engine:2535): under the canvas lighting an emissive draw comes back
    over the lit frame through everything but a wall or a body (engine:2783, :2873-2877), so a glow behind a sign or a
    crate shows on its face. The hall draws its embers in depth instead (3.5; found at A6's review).

Found while checking A7's facts (at v0.114.0): two engine words no language reaches, which `lines-scan` cannot see
(they are attributes, and it reads text nodes alone, `tools/lines-scan.mjs:48`):
18. The corner's full-screen button sets its `aria-label` and `title` to a hard-coded 'Full screen' or 'Leave full
    screen' (engine:3268), beside its own lines `engine.shell.fullscreen` and `engine.shell.fullscreen_leave`
    (engine:2064; its first label is the line, :3865). The hall passes `fullscreen: false`, so there it never shows
    (engine:3264): a gap seen on other pages.
19. Each touch button's `aria-label` is its raw action id ('confirm', 'swing', 'waystone': engine:1100), never its
    label; under `?lang=en-XA` at 390x844 the hall's three read so.

Found while building A7 (reading the Shell's HUD for group 16's desktop pass), not in the hall:
20. A HUD bar's `aria-label` is its label, its value and a hard-coded ' of ' and its max (engine:10365: "Life 3 of 5"),
    the only other engine word in an attribute that no language reaches. The hall shows no bar (its HUD is the embers'
    `counts`), so no hall-side work is needed; a kit with a life bar reads so under any language.

## 10. Traps, and what is out of scope

**Traps.**
- `labs-test`'s root contract is the hard edge: the first `h1` (no `h1` in the splash, the bar or any Shell screen the
  hall shows: only the Shell's title screen has one, engine:10549), the 192 `#list a` (the hall clicks them and never
  adds anchors to `#list`), and `page(id)` against `prepare(file, ids, id)`.
- After A1, no part touches an `EVERYTHING` path: no engine edit, no `tools/build.mjs`, no `package.json`.
- The template's head comment ships in `examples/labs.html` (:12-14) and `index.html` too, and front-test's group 1
  fails if the Labs page holds `@play`, `front-bar` or `game-lines` (`tools/front-test.mjs:155-156`): A5's rewording
  names none of them (not `@play-boot hall`, not the bar's id).
- The run part for the engine must equal the carried pages' shared part byte for byte: build it as `@inline` builds
  it (`'\n/* ---- inlined from ' + file + ' ---- */\n' + read(file) + '\n'` inside its `<script>`), then prepare it.
  The build fails on a mismatch, and `front-test` counts one banner.
- `prepare`'s `self` must unshare nothing (4.3): watch the build's count of `data-part` elements (9 from A1, 4.2).
- Splice every `@play-*` output with a function replacer (`html.replace(d, () => text)`), as `tools/build.mjs:324-330`
  does: the engine's text holds `$'` (engine:9788).
- `requestAnimationFrame` stops in a hidden tab, and recording frames wait for readyState `complete`: the watchdog
  counts visible time only and sleeps in a session.
- `game.start({ boot: false })` leaves the game booting (engine:3434-3437), so every later `game.go()` is swallowed
  (:3526): never pass `boot`. The engine takes over the page's `#e3-boot` when it loads (engine:4030) and closes it
  once the hall has drawn two frames (:3670).
- `30-hero.js` loads the clips when it first needs them, after `__play.late` has run (`Mocap.load(window.MOCAP.HERO)`
  then, null before), never at load time as `96-hero-clips.js:30` does: the late parts run after the hall's part.
- `E.t(id)` without the English shows the id.
- With the English, an id that is no line shows the English, and under en-XA bracketed like any line (engine:1898,
  :1907): neither `lines-scan` nor a bracket check finds a missing line. Check the ids against the block (group 16,
  from A7).
- The file has no `game-translations` block, so under a real `?lang` (`de`) `E.lang.code` is `en` (engine:1850,
  :1866-1880): a test that the language is carried reads the address, never `E.lang.code` (3.8, group 7).
- `lines-scan` at `#board` takes `--keys down`: its default keys (confirm, start) play the first note and scan
  Emberdeep, which has no lines. Neither scan reads an attribute or the HUD's prompt and tip (group 16).
- A filmstrip cannot follow a leave (an eval that navigates ends the run, `tools/filmstrip.mjs:97`): film a return as
  a fresh load at its own hash (section 5's Filmstrips).
- The engine calls `preventDefault` on every bound code, whatever the modifier, except in a text field (engine:849-857):
  the list view needs its own scene's map, and Copy a note's fallback is a `<textarea>`, since over a selected
  paragraph ⌘C or Ctrl+C is the hall's C, the inbox (`00-core.js:55`), its default prevented.
- `.esh-hb` buttons are about 27 px: touch actions are `touchButtons`. `THIRDPERSON` lacks Pad17: bind it.
- No `setZoom` animation (2-3 fps at 4x on a phone), and no "fast lighting" in the engine.
- `E.session.record(true)` sets a flag for the whole origin: record with `?record=1` only. A session Open and record
  makes on a 3D note records, but `tools/replay.mjs` opens `?play=3d` as `dist/my-3d2dge-3d.html` from disk
  (`tools/replay.mjs:77-81`, :103), where its `/vendor/` import map cannot load (a 3D page is served: D27). Replay it
  on the play file instead, with `--page "index.html?play=3d#<part>"`, whose bootstrap makes the libraries into blob
  modules (`tools/play.mjs:138-146`).
- Emberdeep's save: read only, counted as its `loadSave` counts it (a truthy `v`, nothing more: a save without `level`
  is a level-1 hero to Emberdeep, 3.4), its key from `characterSaveKey`. `E.store` values are JSON under `my3d2dge:`
  (engine:324-326): a raw `localStorage` string fails to parse and reads as the fallback.
- Determinism: time from `dt` and the game's clocks, randomness from `Math.random` or `E.rng`, never in `draw`. The idle
  clock (A6) counts the hall scene's update `dt` with no screen open, restarting at the opening's end and at every
  input; `__front` calls and `teleport` are no input (group 9's 20 s wait, `tools/front-test.mjs:1128`, now sees the
  idle kata, harmlessly; group 15's frame-cost window, :1747-1748, starts .5 s after `hallRuns`' skip, so the clock must
  restart at the opening's end or the idle can fall inside it). `stepRunes` keeps its name and draws nothing from
  `Math.random` (group 8 counts the draws made with it on the stack, :1073-1074: new toys' draws there break it, and a
  rename makes it pass while testing nothing); a toy celebration another page's `storage` event can start draws from
  `E.rng`, as `SPARKS` does (`60-toys.js:30`). The list's `age()` reads `Date.now()`: words on a card only, never state.
  Nothing the browser answers outside a session's record may change state either. Copy a note opens the same screen (or
  none) whether `writeText` resolves or rejects, its outcome showing only as words in it (and the box, which takes the
  next Escape: so in a recorded or replayed session it asks no clipboard and shows the box, made at A4), and the 3D
  notice's checks change only its words: `game.stateHash` holds `ui.screen` (`99-start.js:201`), and a replay's events
  are untrusted, so they give no user activation (engine:11571-11582).
- `ed-syntax` knows only Node's globals and its BROWSER and PAGE lists (`tools/ed-syntax.mjs:31-40`). Write any other
  browser name through `window.`: `window.history`, `window.__play`, `window.top`, `window.PageTransitionEvent`,
  `window.removeEventListener`, `window.HTMLScriptElement`, `window.WebGL2RenderingContext`, …. (`WebAssembly`,
  `navigator` and `document` it knows.)
- The head: about 1.3 KB of lines a note; retire notes rather than move the block.
- The list's tail runs inside the IIFE: it sees `LABS`, `carried` and `list`, and publishes only `window.__play.labs`.
  It runs on every route too, where boot sets no `__play` (only the home's branch makes it, `tools/play.mjs:86`, `window.__play` at :98):
  A1 guards it with `if (!window.__play) return;` (`src/front/page/list-tail.js:5`), so it writes `__play.labs` only
  when `window.__play` exists.
- `prepare` runs over the root's own parts too (`tools/play.mjs:196`), and its link rule rewrites any whole quoted
  string that is an `.html` path: a literal `'index.html'`, `'labs.html'` or `'examples/arena.html'` in `src/front`
  would silently become `'?'` or `'?play=arena'`. The hall takes every page address from the list's anchors, never
  from an `.html` literal.
- Timing tests: best of 3, reported only under `--all`, never asserted while the background full run goes.
- The touch back guard (engine:3207-3211): a touch's `pointerup` pushes a history entry, and a later move to a `#`
  link fires `popstate`, which the engine reads as the back gesture (`game.back()`: the pause menu). The hall changes
  its own hash with `window.history.pushState` and handles the bar's `#` links in code; a plain `href="#list"` would
  pause the game on a phone.
- A 74x62 map (4,588 cells, under the default's 128x128: engine:5894, :5953) needs `chunks: true` given, or its whole
  floor bakes into one map-sized canvas at each view (engine:6273), drawn as one image (:6380). The hall gives it
  (`20-world.js:44`).
- Show a hidden canvas again, then call `game.screen.resize()`: it measured nothing while hidden.
- Count a frame once its draw has finished, so a draw that throws never counts: the hall scene's `draw` ends with
  `F.frames++` (the first frame's mark; the watchdog and the late parts wait on it). Never count another scene's draws
  for the watchdog: a hall opened at `#list` draws only the list scene, and counting those left the hall's own first
  frame unguarded; the watchdog counts no time while `html.listview` shows instead. The never-drew, throws-in-draw and
  started-at-`#list` cases rest on it.
- Close the Shell's screens on the way to the list view (`shell.hide()`) before hiding its root: a menu left open,
  unseen, takes the list's first Escape.
- A tap on Every page while the file still loads: once the load ends the browser scrolls to the address's `#list`,
  past the bar; `html.listview #list{scroll-margin-top:100000px}` keeps that scroll at the page's top.
- Listeners on the window run in the order they were added, a capturing one included (Chromium), so the engine's
  `error` listener, added when its part runs, would show its error panel for a part that throws before the caller could
  stop it. The bootstrap adds its own in the head, first, and takes a part's error while the part runs (4.3).
- The engine never calls `E.lang.fillPage`: the hall calls it for the bar's `data-line` words.
- `__play.fail` and the late parts warn with `console.warn`, never `console.error`: the replay and every page check
  count console errors as failures.
- A served page's browser asks for `/favicon.ico` by itself (not a request the page makes): a check that fails on
  console errors leaves that one out.
- `Input.use` adds `Act:menu` to the scene's map for `start` and `pause`: the list view's own map has neither (cancel,
  and from A2 the pad's link keys under names of their own, 3.6).
- The screen measures its canvas (`getBoundingClientRect`, engine:696-698): a game made while the stage is hidden is a
  pixel wide. The bootstrap sets `.front` for a hall address before the hall's part runs (`tools/play.mjs:128-129`),
  so the game is made on a laid-out canvas; one opened at `#list` is refitted on the way back (the trap above).
- The opening's camera: a follow re-focuses after every update (engine:3617-3621), so a `game.focus` in update loses to
  the hall's `game.follow(hero)` (`99-start.js:78`; the opening's end, `50-arrive.js:182`), and `cam.smooth` .18
  (engine:3020) trails a pan, which no scene change resets (:3552). The opening, and A6's idle tour, clear the follow,
  set `cam.smooth = 0` where they pan, and put both back from one function (the opening's `openEnd`, 3.1; the tour's
  end at any input, and from the hall's `exit` and `enter`).
- A scene change cancels the tweens and timers not kept, without their `onDone` (engine:3549, :4048, :4075): what an
  end must do (the opening's) runs from one function the leaving paths call too (3.1).
- The media query is read once, when the game is made (engine:3005); a test makes its context with
  `reducedMotion: 'reduce'` (`open()`'s `ctxo`, group 14, `tools/front-test.mjs:1675`), since `open()` navigates as it
  opens (:174-180). Settings › Reduce motion changes `game.reduceMotion` later (engine:3714): the idle kata and tour
  read it each time they would start.
- The hall's hero is posed and drawn at a literal z of 0 (`30-hero.js:11`, :35, :40): a fall shows nothing until those
  read `hero.z`.
- Sound: a context may run with no gesture (headless Chromium's does) and a pad press resumes none (engine:8450), so the
  hall calls no `game.audio` before its own gesture flag (3.9), and `game.hitFx` does it for the hall unless told not to
  (engine:3302): the kata calls `hitFx(x, y, z, { sound: false, angle })`, then `sound('clang')`, and the idle kata hits
  nothing. `music('title')` plays the engine's song (engine:8725): pass Emberdeep's as its object. Portal, clang, thud
  and chime are Emberdeep's: `game.audio.define` them.
- Emberdeep's braziers: copy `flicker`, `drawBrazierBase` and `drawBrazierFlame` (`50-levels-core.js:454-469`), the
  colour spelled `'#ff9a4a'` exactly (the flame's colours key on that string, :461-462), its `b.t` set from game time
  plus a fixed phase, and the light's numbers (:476). Never `drawTorches`: its clock steps 1/60 a draw (:473) from a
  `Math.random` phase (`90-scenes.js:198`), and its `L.heat`, `shadow: true` and `L.caster` (:474, :476-477) are GPU
  lighting's (engine:2128-2137).
- `E.TileMap` copies `blocked` when it is made (engine:5926; `cells` it keeps by reference, :5921), at `20-world.js:44`:
  the pillars', braziers' and Ilsa's cells, any cell A4's dressing stands on (a mannequin moved off its slot, a torch, a
  wider Far Gate), and A6's three dummies and six cold braziers go into `plan()`'s cells and blocked
  (`10-plan.js:106-116`). The click reads them there (`walkable`, `20-world.js:56`, at `99-start.js:57`), and the walk
  reads the map's copy of them (`30-hero.js:17`). After :44 only `map.set` and `map.block` reach the map (they bump its
  version, engine:5962, :5998), and `P` must follow them: a cell blocked later with `map.block` alone stops the walk but
  not the click.
- The canvas lighting lights any scene while `lights.enabled` is on (engine:2871-2872): the list, blank and leave
  scenes clear it.
- Cut walls: the engine's `isFront` reads cell 0 behind a wall as floor (engine:6396-6400), and the hall's void is cell
  0 (`10-plan.js:90`), so its far walls are cut too unless `map.isFront` asks `!isVoid` as well (3.2's Walls).
- The Shell map: `_map` paints floor and void the same `'#1f2b2c'` (engine:10634), so the hall shows as one sheet of
  floor unless a `fog` (`{ visible: ([x, y]) => !isVoid(x, y), seen: () => false }`, duck-typed: engine:10650)
  blacks the void out; the fog paints after the markers and labels, so those sit on floor. Its canvas is 720 wide at
  `width: 100%` (engine:10564, :10167) in an `.esh-wide` box, so at 16:9 sizes the map screen scrolls (about 418 CSS
  px left for 596 at 1920x1080), and `_render` focuses Back, under the map, with `scrollIntoView` (:10592-10593),
  which scrolls the map's top away as it opens: cap the canvas in the hall's CSS. `onPick` runs with the map still
  open (:10565), and an open screen ends a walk (`30-hero.js:27`): hide it first.
- The minimap is a HUD piece: each `hud()` call hides the pieces it leaves out (engine:10337-10347), so the hall makes
  one call a step with every piece; it hides under a Shell screen (:10543) but not on a scene change, so the leave and
  blank scenes clear it. `.esh-mini` shows a pointer cursor, but a click reaches only `onClick` (:10147, :10255-10258).
- The bar stands over the Shell (z-index 41 over 20): over its Back at the top left (engine:10154, on any screen over
  another, :10582) and, wrapped on a phone, over a tall card's top. A 44 px target under it is no target (3.8).
- Ilsa: `55-town-core.js:107-109` is the fallback green's waykeeper (helmet, lantern in the right hand, no sword),
  built only without `TOWN.build`; the Ilsa players meet is `56-town.js:1216-1258` (3.7).
- Emberdeep's version text (`90-scenes.js:248`) is its own upper-cased `'v… • build'`, not `E.versionLabel()`, and a
  bare version string drawn is a word to `lines-scan`: draw it through `front.version` (3.9).

**Out of scope.**
1. Publishing anywhere: a 52in1 package or upload, a host, the repository's settings. Hard to undo, and never made in
   this run, even when an escalation's 15-minute wake-up fires unanswered: say so in the pull request and go on
   without it.
2. Any change to `engine/` or `engine/modules/` (section 9).
3. Booting only a deep-linked 3D slice; a 3D hall; drawing with WebGL or WebGPU in the front door (the 3D notice's
   check asks for one 1x1 WebGL 2 context once a visit, keeps the answer, and releases the context at once with
   `WEBGL_lose_context`: 3.4).
4. Pip's hide-and-seek, NPCs beyond Ilsa, the statue, shrines, mannequin and prop carousels, cabinets and families,
   a RECORD lectern.
5. LANGUAGE and SONG pads, the light bar per wing, a gameplay attract demo.
6. Translating the HTML list (D126) and the boot splash's words.
7. Kit cards naming their modules, or "ask a model for one like it".
8. Edits to the starters' shells (`src/starter/00-shell.js`, `src/starter3d/00-shell.js`) or to Emberdeep's files.
9. An `ed:card` contract, unless the owner asks (question 7).
10. Changing any route, `examples/labs.html`'s markup, or how a carried page behaves.

## 11. Effort and the prompts

The run (A1 to A8, v0.109.0 to v0.115.1, 2026-12-09 to 2026-12-10) used these, a workflow per part (a check of the
plan's facts, the build, an adversarial review checked by skeptics); they are kept as given, their line numbers
v0.108.11's.

Run it at extra (xhigh) effort: A1 changes the build every page goes through, and a subtle mistake there (a second
engine copy, a route that changes, a session that won't replay) costs more than the time to get it right. Where the
session can run multi-agent workflows, use one per part: check the facts the part relies on, build it, then review
the diff adversarially against this plan, `CLAUDE.md` and `labs-test`'s contract before pushing.

**The whole run, as one goal** (Claude Code's `/goal`):

```
/goal docs/HANDOFF-FRONT.md is carried out to the end: parts A1 to A8 are squash-merged into main in order, A1 to A7
as v0.109.0 to v0.115.0 (a minor each) and A8 as the next patch (v0.115.1 unless a fix forward took it), or, if main
has moved past one, the next free version (and the next free D numbers), with each shift recorded in Progress. Each
part has its CHANGELOG section and its row in the plan's Progress table (a part's commit added by the next pull
request; a last one, at the next patch, adds A8's commit and the full test's result), and the plan's calls are in
docs/DECISIONS.md (D123 to D132, numbered as How to work says). index.html's root opens the Waystone Hall while ?list
and #list still give the Labs list, and a full `npm test` on main after A8 passes every suite. The transcript shows,
for each part, the `npm run test:which` choice (no EVERYTHING path after A1), the `npm run test:changed` result and
the merge commit; at the end, on main, `grep -E '^## 0\.1(09|1[0-9])\.' CHANGELOG.md`,
`grep -E '^## D(12[3-9]|1[3-9][0-9]) ' docs/DECISIONS.md`, the Progress table and the full `npm test` summary (front
among the passed: its group 3 is the root's hall and list); and a last message to the owner with what to try on 52in1
(a phone, a TV), the calls made without them and section 8's questions.
How: read CLAUDE.md, DOCTRINE.md, docs/CONTROLS.md, src/emberdeep/DESIGN.md and the whole plan first; its "How to
work" and CLAUDE.md are the rules. One part per pull request, in order, on your session's branch restarted from a
fresh origin/main after each merge; you may open and squash-merge these pull requests and the closing update yourself,
and the fix-forward or revert ones CLAUDE.md calls for. For each part run a workflow: check the facts it relies on
against today's code (line numbers are from v0.108.11; fix the plan in the same pull request where it is wrong), build
it, then review the diff adversarially against the plan, CLAUDE.md and labs-test's root contract before pushing. Keep:
no engine/ edit but the version numbers tools/version.mjs writes; no binary files, dependencies or network; public API
only outside engine/; time only from dt and the game's clocks, randomness only from Math.random or E.rng; every word a
player reads is a line; every carried page letter for letter. Each reversible call in its own commit, flagged and
logged. Publish nothing (no 52in1 upload, no host, no repository settings), even when an escalation's wake-up fires
unanswered. Section 8's questions take the plan's defaults unless the owner has answered. Read your screenshots at
phone and TV sizes and the filmstrips the plan names. Stop early, with the goal unmet, only if a part's suites still
fail after three rounds of fixes, main's full test fails and neither a fix nor a revert makes it pass, or the work
cannot go on without something this goal rules out (publishing, an engine/ edit); then say where it stands, in
Progress and in the transcript.
```

**One part at a time:**

```
Read CLAUDE.md, DOCTRINE.md, docs/CONTROLS.md and src/emberdeep/DESIGN.md, then docs/HANDOFF-FRONT.md. Carry out part
A<N> exactly as it says, on one branch and in one pull request, at the version it names (if main has moved past it,
the next free version and D numbers, the shift recorded in Progress). Before writing code, check the facts it relies
on against the code (line numbers are as of v0.108.11; search by name) and fix the plan where it is wrong, in the same
pull request. Run `npm run test:which` before pushing: after A1 it names no EVERYTHING path. Add the tests the part
names and make them pass. In the pull request, fill in its row in Progress (version, what you measured, anything left
over) and any commit Progress still lacks: a part's commit exists only once it is merged. When it is merged, start the
full `npm test` in the background, in a worktree of main as How to work says; a failure there is fixed forward in its
own pull request at the next free patch, or the merge reverted. After A8, one more pull request at the next patch adds
A8's commit and the full test's result. Publish nothing (no 52in1 upload, no host, no repository settings). Report
the version and the merge commit, with the `npm run test:which` choice and the `npm run test:changed` result.
```

## Done means

- A1 to A8 merged in order, each with its version (v0.109.0 to v0.115.0, A8 at the next patch; the next free ones if
  main has moved past them), changelog lines, pull request and row in [Progress](#progress); a last pull request
  fills in A8's commit and the full test.
- `index.html`'s root is the Waystone Hall; `#list` and `?list` keep the list; `labs-test`'s root contract (2.1)
  holds.
- The full `npm test` on main passes after A8's merge.
- The owner has, in one message: what to try (on 52in1 on a phone and on a TV), the calls made without them
  (D123 to D132), and the questions of section 8.

## Progress

| Part | State | Version and commit | Notes |
| --- | --- | --- | --- |
| this plan | written | v0.108.12 | from a survey at v0.108.11 (`d033d37`), four designs, three judges and the measurements of 2.3; then a review whose 97 kept findings (of 100) were applied and checked, A4 and A5 swapped so the devices come before the flip |
| A1 the plumbing and a first room | merged | v0.109.0, `a5dbf42` | D123 to D128; the plan's line numbers checked against v0.108.12 and corrected where they were wrong (2.1, 3.3, 3.8, 4.1, 4.2, 4.4, 4.7, A1's tests and list), and twelve traps added to section 10 from the build |
| A2 the stations, the cards and the review loop | merged | v0.110.0, `f039a02` | D129; the plan's facts checked against v0.109.0 and corrected (3.4, 3.6, 4.5, A2's list, section 5's groups 5 to 8 and 16, `tools/play.mjs`'s lines); an adversarial review's 36 findings (35 confirmed by two skeptics) applied, its tests among them. Main's full test after A1 was stopped at its 15th suite (the 14 before it passed) to run on A2 instead; after A2, 31 of 32 suites passed, front among them: phone's "blaster upright: a tap squarely on a foe" found no foe on the screen while A3's build ran beside it, and passed three runs of three alone on main (a flake under load, in a kit A2 does not touch) |
| A3 Emberdeep's look, the Gate and the opening | merged | v0.111.0, `f6d5b1e` | D130, D131; the plan's facts checked against v0.110.0 and corrected (3.1, 3.4, 3.5, 3.7 to 3.10, 4.5, 4.6, 4.8, section 5's groups 8 to 14, section 10's traps), A3's calls written in where they were made; the opening's filmstrip read and the fall moved into the pan's last stretch; an adversarial review's 16 findings: 15 applied with their tests (11 confirmed by two skeptics, 4 split and confirmed by the fixer), 1 refuted. Main's full test after A3: all 32 suites passed in 65 min 20 s |
| A4 the wings dressed, the map, and the devices | merged | v0.112.0, `3b62211` | no new D; D130 amended (an upright phone at zoom 1); the plan's facts checked against v0.111.0 (59 points) and corrected; A4's calls written in where they were made (3.2, 3.3, 3.4, 3.6 to 3.8), each in its own commit; screenshots of every wing, the map, the cards and the bar read at 390x844 and 1920x1080; an adversarial review's 28 findings: 26 confirmed by two skeptics and applied with their tests, 1 split and applied in part (section 5's present-tense citations), 1 refuted (the mannequin's poses are within item 1); section 9 gains five engine gaps. Main's full test after A4: all 32 suites passed in 74 min 31 s |
| A5 the flip | merged | v0.113.0, `bc4153d` | D132 (`DOCTRINE.md`'s one-tap rule amended); D123 landed and D87 superseded in part; the flip (`@play-boot hall`) in its own commit, the tests that hang on it with it, so one revert undoes it (the docs commit and D132's row go with it); the plan's facts checked against v0.112.0 and corrected (2.1, 3.6, 4.7, section 5's groups 3 and 7, A5's list and Done when, A7 item 7, section 7's D128, section 8's defaults, a trap in section 10); A5's calls written in where they were made (3.8 Ilsa's line at the foot under the logo, 3.10 the bar's count from the first paint), each in its own commit; screenshots of the root's first paint, the opening, a later visit, To check at the first paint, `?list`, `#list` and `?#arena` read at 390x844 and 1920x1080, and the root's opening filmstripped against v0.112.0's `#hall` (identical, pixel for pixel); an adversarial review's 13 findings: 11 confirmed by two skeptics and applied with their tests (the bar's reflow under a finger at the first paint, D132's tap counts, README's Back, the flip's clean revert, group 14's logo release), 2 refuted. Main's full test after A5: all 32 suites passed in 74 min 51 s (a first run, stopped at its `kits` suite by the session's 30-minute limit on a background command with every suite before it passing, was run again whole) |
| A6 the toys | merged | v0.114.0, `d70ce02` | no new D; the plan's facts checked against v0.113.0 (53 points, 48 confirmed by a skeptic) and corrected (3.5, 3.6 to 3.10, 4.5 to 4.8, section 5's groups 8, 10, 14, 18 and replay-test, the Filmstrips paragraph, sections 9 and 10); A6's calls written in where they were made (3.5, 3.8), each in its own commit with its code where it changed specified behaviour; section 9 gains gaps 12 to 17; screenshots of every toy read at 390x844 (and 375x667, 360x640 for RESET's tip) and 1920x1080, and the kata's filmstrip (`--seed 1`) read against v0.113.0, with its thrust; an adversarial review's 26 findings: 19 confirmed by two skeptics and applied with their tests (the kata missing unless he faced a dummy, the Forge's brazier on an anvil's !, the last rune's flare under a card and said twice, RESET's tip over him on short phones, a pad's tip after its undo, the Board's ember glowing through it, four vacuous checks), 4 split (2 applied), 3 refuted. Main's full test after A6: all 32 suites passed in 77 min 40 s |
| A7 languages, budgets, filmstrips and docs | merged | v0.115.0, `24626b7` | no new D; D132 amended (the bar's words under a language); the plan's facts checked against v0.114.0 (35 points, 33 confirmed by a skeptic) and corrected (A7's list and Done when, 3.6, 3.8, 3.10, 4.8, section 5's groups 7 and 16, section 8, A8); section 9 gains gaps 18 to 20 (F10.18 to F10.20) and section 10 four traps; no straggler word found (`lines-scan` clean at `#hall` and `#board`), the check made stronger instead; A7's calls written in where they were made (3.6, 3.10), each in its own commit; `src/front/DESIGN.md` written; the README, `CLAUDE.md` and `docs/FEEDBACK-LOG.md` (F10) updated; screenshots under en-XA and `?lang=de` read at 390x844 and 1920x1080, and the opening, the kata and a return filmstripped against v0.114.0 (identical); an adversarial review's 10 findings: 7 confirmed by two skeptics and applied with their tests (a `front:left` record no return read brought an old language back later; the docs' claim that All labs always brings the language back; stale references), 2 split and applied, 1 refuted (the list's links before the hall runs: the plan's design). Main's full test after A7: all 32 suites passed in 77 min 38 s |
| A8 fold the plan in | merged | v0.115.1, `17a72ac` | no new D; docs only; the plan's facts checked against v0.115.0 (13 points: 11 confirmed by a skeptic and applied, 2 refuted, one of them applied in the skeptic's form) and corrected (A8's list of what cites the plan and its closing update, the brief's item 7, section 11, How to work, A1's and A7's rows); the Status, the intro and Progress say the plan is done; D123 to D132's Landed in lines checked against git log (all there and true: none changed, no owner's answer to amend D129 or D130); `docs/HANDOFF-FINISH.md` gains section 8's questions (B1), the front door's line in Part C and this file among those that go, F10 as the last source and B2's two amendments |
| fix forward | merged | v0.115.2, `004d416` | main's full test after A8 passed 31 of 32 suites in 75 min 5 s: `front`'s group 13 failed once, `force(40)` reading a median of 34.7 ms (a busy machine's real frames, 30 ms and more, stepped the lights down with a real cost the median); the check now holds the page lit by `force(5)` first, so `force(40)` turns the lights off within 2 s with the median exactly 40 on any machine (reproduced at a 1.8x CPU throttle; seen to fail with `budget.force` a no-op); the step-down's code unchanged; it took v0.115.2, so this closing update is v0.115.3 |
| the full test | passed | after v0.115.2, `004d416` | `npm test` on main: all 32 suites, one at a time, in 74 min 36 s (2026-12-10) |
