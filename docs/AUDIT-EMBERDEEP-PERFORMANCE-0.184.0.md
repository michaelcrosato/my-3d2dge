# Emberdeep performance audit · v0.184.0

**Keep the new renderer. Narrow the playground’s wall searches next.** In a temporary test with the browser CPU slowed 4×, filtering out distant objects raised the yard from **33 to 58 FPS**. In a separate replay covering all 83 stations, the original and filtered searches returned the same contacts. Movement and sampled pictures matched.

In the main game, the **solo death zoom** triggered up to 568 new canvases in a single frame. Start by avoiding work on distant scenery and reusing the static artwork. The **crypt floor** trial was the lowest-risk loading improvement, saving 12.7 ms on re-entry with exact matches at 40 image checkpoints. Leave **Skip off-screen animation** off by default. It changed loot with identical inputs.

Reviewed 21 December 2026.
The comparison is between [the last build before #514](https://github.com/michaelcrosato/my-3d2dge/commit/436015b00f7898356574a426fea594bac54fe2dd) and [the optimized build](https://github.com/michaelcrosato/my-3d2dge/commit/693054b9d5c1729ddace86c815c384e81a2b2e5a), both 0.184.0.
The checkout was still 0.182.0.
I benchmarked isolated exports.
The performance branch `06c88df3` merged during the audit.
Its tree matches [the merged source](https://github.com/michaelcrosato/my-3d2dge/commit/b2a988ca5c6135d92991c7fbb5f05b8903b4db95), and both HTML files built for the tests matched the new build byte for byte.
The trials ran in disposable copies.
Only this report was added to the checkout.

## What changed for a player

On the test desktop the new build stayed near the 60 Hz limit. In town and the early depths, shorter draws left more time for busy frames. The biggest visible gain came in crowds.

| Scene | Before → after, live FPS | Median frame work, ms | p95 frame work, ms | Frames over 16.7 ms, out of 900 |
|---|---:|---:|---:|---:|
| Town | 60 → 60 | 9.2 → 3.7 | 11.1 → 5.4 | 13 → 0 |
| Depth 1 | 60 → 60 | 10.1 → 4.6 | 12.3 → 6.6 | 4 → 0 |
| Depth 5 | 60 → 60 | 13.4 → 4.8 | 15.3 → 5.9 | 14 → 0 |
| Depth 9 | 50.8 → 60 | 18.2 → 8.0 | 20.6 → 9.9 | 848 → 0 |
| Depth 14 | 60 → 60 | 11.8 → 5.3 | 13.3 → 6.5 | 13 → 0 |
| Proving Grounds, wave 8 | 54.1 → 60 | 26.9 → 7.8 | 34.6 → 9.2 | 900 → 0 |

**Live FPS** counts completed draws over elapsed time on the packaged `index.html` with automatic quality on, one nine-second sample per build and scene. The live depth 5 test starts near the boss. Fights can take different paths, and a draw count cannot measure physical display scanout.

**Frame work** uses [the repo benchmark](https://github.com/michaelcrosato/my-3d2dge/blob/b2a988ca5c6135d92991c7fbb5f05b8903b4db95/tools/bench.mjs#L34-L70) on `examples/emberdeep.html` at fixed full quality, the same seed and inputs, and 300 frames per pass.
The table uses medians of three passes, with order reversed on the second.
The times include update and draw and exclude browser presentation.
The p95 is the 95th percentile, a measure of slower frames.
The last column counts frames over budget across all passes.

Drawing accounted for most of the improvement.
Depth 9’s median update cost moved from 2.4 to 2.3 ms while drawing fell from 15.7 to 5.7 ms.
The crowded wave’s draw fell from 24.6 to 5.9 ms.
Across these six tests **1,792 of 5,400** frames exceeded 16.7 ms before the change and **none** did afterward.
The longest optimized frame in this sample was 13.5 ms.
Level loads, camera changes and death sequences have their own results below.

**Image and play checks.**
[The renderer suite](https://github.com/michaelcrosato/my-3d2dge/blob/b2a988ca5c6135d92991c7fbb5f05b8903b4db95/tools/memory-test.mjs#L164-L191) passed, including 400 randomized drawing runs and the game with memory rendering on and off.
I also compared the build before #514 against the optimized build at 136 checkpoints in 13 scenarios, including the two late-game falls.
The sampled hero and enemy state, depth, drop and effect counts matched throughout.
At most 104 of 131,104 pixels (0.079%) in a sampled frame differed by more than three channel levels out of 255.
The yard and side course had zero pixels beyond that threshold.
I inspected frames from town, combat and both playgrounds.
These spot checks cannot cover every effect or device.

### Where a slower processor still struggles

Three paired nine-second runs per case at 844 × 390 CSS pixels, 3× device scale and 4× CPU slowdown, using the performance cores. The GPU stayed at desktop speed. The table shows medians. Ranges cover all three optimized runs. Low quality is the share of draws for which the automatic quality setting reduced detail.

| Live scene | Before → after FPS | Optimized range | Optimized p95 draw gap | Draws at low quality | Stepped seconds per real second |
|---|---:|---:|---:|---:|---:|
| Depth 5 boss | 18.9 → 52.6 | 33.3–53.7 | 25.1 ms | 0% | 1.00 |
| Depth 9 | 10.3 → 19.3 | 17.9–20.0 | 79.9 ms | 70% | 0.83 |
| Proving Grounds | 10.5 → 21.7 | 12.4–23.7 | 60.5 ms | 60% | 0.94 |

**Depth 9 is the clearest remaining combat problem.**
The median update was 27.2 ms and drawing was 23.5 ms, with six simulation steps per draw.
In the desktop profile, [posing enemies](https://github.com/michaelcrosato/my-3d2dge/blob/b2a988ca5c6135d92991c7fbb5f05b8903b4db95/src/emberdeep/30-monsters-core.js#L334-L344) took 14% of all sampled frame work.
Separate purely visual geometry from the pose data used by gameplay before trying to reuse work across those steps.
The depth 5 boss fight stayed at full quality for two runs and dropped detail for 68% of draws in the third.
Host load and different live paths matter.
In an earlier, separately scheduled pass, the optimized Proving Grounds reached 39.3 FPS.
These stress tests help identify slow scenes.
Actual phone speeds will vary.
Two separate spot checks of the two-view wave gave 14.1 and 18.9 FPS.
The side course stayed near 60 FPS.

The yard also reached six simulation steps per draw.
[The game clock](https://github.com/michaelcrosato/my-3d2dge/blob/b2a988ca5c6135d92991c7fbb5f05b8903b4db95/engine/my-3d2dge.js#L3411-L3418) accepts up to 50 ms of elapsed time per frame, then runs 1/120-second steps.
Sustained gaps above 50 ms can slow play itself.
Preserve that timing rule, input polling, aim, camera movement, particle counts, outlines and lighting while removing repeated work.

## Changes worth testing first

### 1. Limit the objects considered by each yard wall search

[The yard](https://github.com/michaelcrosato/my-3d2dge/blob/b2a988ca5c6135d92991c7fbb5f05b8903b4db95/src/emberdeep/93-playground.js#L3655) asks the mover for its pose, including how to reach a ledge.
The profile put about 18% of total frame work into checking for an approaching ledge in `rigState`, rising to 21% when including other ledge-face queries.
In a 360-frame run, **4,270 wall searches accounted for 300,120 of 303,840 height queries**.
One frame reached 1,780 height queries against a map with 113 solids.
See [Mover ledges](https://github.com/michaelcrosato/my-3d2dge/blob/b2a988ca5c6135d92991c7fbb5f05b8903b4db95/engine/my-3d2dge.js#L13287).

I filtered the list **once per wall search**, retaining the original order, then used the existing exact wall and height tests.
The test kept any object within the search reach plus the body radius, two tiles, two extra units and the sum of the object’s half-width and half-depth on both axes.
The conservative bounds rejected 97.7% of candidate pairs in the station sweep.
In the first live pair, the median draw gap with the hero above ground fell from 56.8 to 16.7 ms.
At ground level it changed from 17.5 to 17.0 ms.

| Yard test | Original | Filtered |
|---|---:|---:|
| Desktop median update / p95, ms | 2.4 / 4.8 | 1.4 / 2.0 |
| Desktop median frame work / p95, ms | 6.5 / 8.2 | 4.7 / 6.6 |
| 4× slower page, live FPS | 33.0 | 58.0 |
| 4× slower page, p95 gap between draws | 63.3 ms | 20.6 ms |
| Gaps over 50 ms in nine seconds | 77 | 0 |
| Time stepped per real second | 0.91 s | 1.00 s |

Medians of three paired passes per timing test.
The original runs ranged from 31.0 to 33.4 FPS and the filtered runs from 57.5 to 58.7.
Both stayed at full quality.
The separate station replay took 56 frames per station with alternating directions and jumps.
All **65,612** wall results, including **3,234 hits**, matched.
So did **4,648** movement records and **775** frame hashes.
The route visited every station but did not exercise every possible interaction.

**Implementation direction.**
Pass a short local candidate list through the engine’s [tile map](https://github.com/michaelcrosato/my-3d2dge/blob/b2a988ca5c6135d92991c7fbb5f05b8903b4db95/engine/my-3d2dge.js#L8316) wall search.
Keep the full map authoritative.
The test swapped the list just for a call and restored it afterward.
Production code should pass candidates directly so nested queries see the complete map.
Preserve moving solids, lifts, stairs, slopes, rotated footprints, doors and hatches.
Test grabs at the reach limit and geometry that moves in the same step.
Use the existing movement and playground suites alongside the station replay.

### 2. Reuse static art during the death zoom

The longest sustained slowdown in the extended runs came from the [solo death camera](https://github.com/michaelcrosato/my-3d2dge/blob/b2a988ca5c6135d92991c7fbb5f05b8903b4db95/src/emberdeep/20-hero.js#L146-L162).
During the slow-motion fall, [each update sets a slightly different zoom](https://github.com/michaelcrosato/my-3d2dge/blob/b2a988ca5c6135d92991c7fbb5f05b8903b4db95/src/emberdeep/20-hero.js#L256-L261).
On depth 33, one change was from 1.25× to just 1.25216×.
That frame created **568 canvases**.
Allocation stacks led to wall baking, prop sprites, shapes and shadows.
The floor’s map version was unchanged.

| Seeded run | First dead frame | Median frame while alive | Median while zoom changes | Moving frames above 16.7 ms | Canvas elements created on those frames |
|---|---:|---:|---:|---:|---:|
| Depth 33 | 116 | 8.6 ms | 27.4–27.5 ms | 120/120 | 53,678 |
| Depth 61 | 246 | 11.8–12.0 ms | 28.9–29.7 ms | 101/101 | 27,225 |

Two passes each, 60 warm-up draws plus 300 measured.
Frame indices start at 1 before warm-up.
These are creation counts.
The test did not measure retained memory.
The depth 61 recording ends during the zoom.
Holding the scale fixed for comparison brought the median over frames 130–261 on depth 33 down to 7.9–8.5 ms and frames 260–360 on depth 61 to 11.7–12.5 ms.
Those windows include brief pauses between zoom updates.
Triggering the same fall with the game’s test controls on depths 1 and 9 produced 19.0 and 23.8 ms median work on changing zoom frames in single runs.
This can affect early play too.

**First step.**
Reject distant, unlit static dressing before [`drawProps`](https://github.com/michaelcrosato/my-3d2dge/blob/b2a988ca5c6135d92991c7fbb5f05b8903b4db95/src/emberdeep/50-levels-core.js#L481) asks for a sprite.
A conservative visibility test for unlit props, with padding for size and zoom, cut canvas creation during the depth 33 zoom from 53,678 to 40,568 and median work from 27.4–27.5 to 23.1–23.8 ms.
All 1,200 frame hashes matched across depths 1, 9, 33 and 61.
Depth 61 saw no consistent timing improvement, and the single depth 1 trial was slower.
Use full projected extents including shadow, overhang and the character projection.
Keep off-screen lights, effects and anything with a simulation side effect.

**Bigger opportunity.**
Reuse immutable wall and prop geometry, material work and scratch buffers while the camera is moving.
Keep the exact scale for projection, sprite placement, depth order, animation and HUD.
Reuse a finished raster only if all inputs that determine its pixels match.
Verify the entire zoom at native pixel size, especially wall edges, foreground occlusion, smoke, glows, labels and the final settled view.
Holding the scale fixed was a diagnostic only.
Retain the full zoom curve and the hero’s fall timing.

### 3. Compute crypt wall adjacency once per cell

[`cryptFloor`](https://github.com/michaelcrosato/my-3d2dge/blob/b2a988ca5c6135d92991c7fbb5f05b8903b4db95/src/emberdeep/50-levels-core.js#L312-L328) asks whether a type-1 wall touches a cell for every floor pixel. It also computes unneeded distances to faraway rune circles. The new chunks reduce how much floor gets drawn, but these calculations still happen whenever fresh chunks are needed.

The probe stored one tri-state byte per cell, resetting when the map object or `map.version` changed. It rejected pixels outside the rune’s padded square before calling the original distance function. It preserved the original tests near edges, including the distinction between type 1 and other walls. These numbers measure both changes together.

| Longest frame in a 42-frame window | Current | Trial |
|---|---:|---:|
| Enter depth 2 from depth 1 | 62.6 ms | 53.6 ms |
| Return to depth 1 | 61.9 ms | 49.2 ms |
| Switch to three-quarter | 49.5 ms | 34.5 ms |
| Rotate left 45° | 49.5 ms | 35.1 ms |
| Zoom in to 1.5× | 41.6 ms | 24.9 ms |
| Zoom back to 1.25× | 11.9 ms | 12.0 ms |

Five paired runs, alternating order.
All 40 sampled images and state digests matched on the title, depths 1 and 2 and the Proving Grounds, including camera changes.
Also test wall removal and replacement, the first view after returning through a portal and any code that writes cells directly without bumping the version.
This is a crypt-specific saving.
The [town](https://github.com/michaelcrosato/my-3d2dge/blob/b2a988ca5c6135d92991c7fbb5f05b8903b4db95/src/emberdeep/56-town.js#L251) and [other themes](https://github.com/michaelcrosato/my-3d2dge/blob/b2a988ca5c6135d92991c7fbb5f05b8903b4db95/src/emberdeep/51-themes.js#L63-L74) have their own floor functions.

### 4. Bring the first town visit closer to the cost of a return

[The town already keeps its map](https://github.com/michaelcrosato/my-3d2dge/blob/b2a988ca5c6135d92991c7fbb5f05b8903b4db95/src/emberdeep/56-town.js#L1533-L1542). On a route alternating town with dungeon visits, the longest frame of the first entrance took 145 ms, the second visit 50 ms and the third 18 ms. Building town accounted for about 13 ms of the first. Most went into the first picture.

- With normal keyboard events from the packaged title, Enter to the first town draw took **482 ms** on desktop and **1,016 ms** at 4× slowdown.
  That includes the intentional [300 ms fade](https://github.com/michaelcrosato/my-3d2dge/blob/b2a988ca5c6135d92991c7fbb5f05b8903b4db95/src/emberdeep/00-core.js#L67).
  The median of the longest gaps was 185 ms on desktop and 710 ms under slowdown across three starts per case.
  Keep the fade’s duration.
- From that fresh start, `V`, `[` and `=` produced longest waits of 40, 47 and 38 ms on desktop and 128, 147 and 98 ms under slowdown. A different route through several depths before returning to town produced a 120.5 ms frame at the end of the zoom, 117.2 ms inside `drawFloor`. On the reverse zoom the longest frame took 5.9 ms. The 120.5 ms is route-specific.
- [The town creates 71 pines](https://github.com/michaelcrosato/my-3d2dge/blob/b2a988ca5c6135d92991c7fbb5f05b8903b4db95/src/emberdeep/56-town.js#L1793-L1794), [including the north and west rows](https://github.com/michaelcrosato/my-3d2dge/blob/b2a988ca5c6135d92991c7fbb5f05b8903b4db95/src/emberdeep/56-town.js#L1922-L1923).
  A conservative screen-bounds check before requesting each pine excluded 58 on entry.
  In five paired runs the first town frame went from 154.7 to 137.0 ms.
  The [pine placements](https://github.com/michaelcrosato/my-3d2dge/blob/b2a988ca5c6135d92991c7fbb5f05b8903b4db95/src/emberdeep/56-town.js#L798) vary in scale, facing and material.
  Include these in the test.
  All 480 image hashes matched during a camera sweep through five positions and multiple views.

**Next trial.**
Prepare only the first visible floor chunks and static art during spare time on the title or the existing fade.
Keep town entry, fresh NPCs, sound, save writes, random draws and interaction timing where they are.
Bound work per frame and discard it on a view or destination change.
Check the first title input and a direct deep link too.
Moving a hitch earlier would defeat the purpose.

## Loading and travel

The packaged game starts before the entire download has arrived.
[The one-file loader](https://github.com/michaelcrosato/my-3d2dge/blob/b2a988ca5c6135d92991c7fbb5f05b8903b4db95/tools/play.mjs#L205-L211) places Emberdeep first and calls `__play.come()` as soon as the required parts arrive.
Keep that order.
The [new packaging](https://github.com/michaelcrosato/my-3d2dge/blob/b2a988ca5c6135d92991c7fbb5f05b8903b4db95/tools/play.mjs#L75-L85) shrank the complete file from 13.57 to 12.50 MB and the part needed to begin from 5.79 to 4.68 MB.
The standalone development page grew by 70 KB.
Use the packaged file to judge download performance.

| Source of `index.html` | Before | Optimized | With the page CPU slowed 4×, before → optimized |
|---|---:|---:|---:|
| Local disk | 657 ms | 439 ms | 1,802 → 1,391 ms |
| HTTP, gzip | 1,977 ms | 1,518 ms | 3,006 → 2,365 ms |
| HTTP, Brotli | — | 1,389 ms | — → 2,256 ms |
| HTTP, uncompressed | — | 4,098 ms | — |

Each time is the median from navigation to completion of the second title draw.
Five fresh browser contexts per desktop case and three per slowed case, using the same browser process per batch.
HTTP was a local server with 10 Mbit/s download and 40 ms of added latency.
Gzip level 6 and Brotli quality 6 were precomputed.
Dashes indicate unmeasured cases.
This does not establish how 52in1 serves the file.

**Hosting check.**
Inspect the actual HTML response’s `Content-Encoding` before doing any build work.
The optimized startup portion compressed separately was 1.45 MB with gzip and 1.27 MB with Brotli.
If HTML arrives uncompressed, enabling compression has the largest loading payoff in this test.
If gzip is already present, Brotli saved about **129 ms** here.
Preserve the downloadable file and test opening it offline.

On the optimized gzip route, the first content appeared at 88 ms, the largest reported paint at 1,444 ms and the second game draw at 1,518 ms.
There was no measured layout shift.
Paint entries point at the loading UI.
The game is a canvas, so those paint events and a page load event cannot tell us when players see the game.
The longest startup task was 199 ms on desktop and 805 ms at 4×.
A separate browser trace attributed about 140 ms to evaluating inline scripts, including compilation.
Only the game document was requested.
There are no external image or audio requests to defer.

| Longest frame during a transition | Depth 2 | Depth 3 | Depth 5 | Depth 8 | Depth 12 | First town visit |
|---|---:|---:|---:|---:|---:|---:|
| Before, ms | 561 | 407 | 361 | 339 | 401 | 520 |
| Optimized, ms | 60 | 75 | 57 | 63 | 63 | 157 |

Medians of three passes of [`bench.mjs --only places`](https://github.com/michaelcrosato/my-3d2dge/blob/b2a988ca5c6135d92991c7fbb5f05b8903b4db95/tools/bench.mjs#L78-L85), one route from depth 1. These numbers describe the single longest frame, excluding the rest of the fade. The same tool’s standalone title test went from **562 to 356 ms** over nine starts per build.

## What to keep unchanged

### Leave “Skip off-screen animation” off by default

The existing [graphics switch](https://github.com/michaelcrosato/my-3d2dge/blob/b2a988ca5c6135d92991c7fbb5f05b8903b4db95/src/emberdeep/64-menu.js#L124) lets [`animFoe`](https://github.com/michaelcrosato/my-3d2dge/blob/b2a988ca5c6135d92991c7fbb5f05b8903b4db95/src/emberdeep/30-monsters-core.js#L334-L345) skip a distant humanoid’s pose.
Some poses drive other systems.
On depth 5, [the Cinder King’s blade velocity controls ember emission](https://github.com/michaelcrosato/my-3d2dge/blob/b2a988ca5c6135d92991c7fbb5f05b8903b4db95/src/emberdeep/36-bosses.js#L999-L1017).
The embers draw from [the combat random stream](https://github.com/michaelcrosato/my-3d2dge/blob/b2a988ca5c6135d92991c7fbb5f05b8903b4db95/src/emberdeep/00-core.js#L135-L149) also used by [loot rolls](https://github.com/michaelcrosato/my-3d2dge/blob/b2a988ca5c6135d92991c7fbb5f05b8903b4db95/src/emberdeep/40-loot-core.js#L575-L585).

- With the benchmark’s seed 5, the first change in combat random calls came from `BOS_kingEmbers` on frame 2. The same slime died at the same location on frame 309. The default run dropped nothing. Enabling the switch produced 16 gold. The bot’s position diverged by frame 328. Repeating both runs gave the same result.
- With fixed controls in place of the bot, the same slime kill on frame 489 produced no drop versus eight gold. Hold the stick up on frames 61 through 300, attack from frame 131 and otherwise stand still. Use the same seed, fixed clock and input order as the kit’s `lodproof.mjs`.
- A temporary exception that kept boss rigs running eliminated the recorded state and random-call differences in both sequences. Pictures still differed from frame 90 with the bot and 390 with fixed input. The exemption alone is insufficient for automatic use.

Keep any pose that feeds a projectile, strike, event or random decision independent of visibility.
Longer term, give purely cosmetic effects their own random stream and preserve existing replay behavior when migrating.
Test with matching controls, random sequences, camera positions and replay states before changing this option.
Keep the existing [automatic quality thresholds](https://github.com/michaelcrosato/my-3d2dge/blob/b2a988ca5c6135d92991c7fbb5f05b8903b4db95/src/emberdeep/95-perf.js#L11-L23) unchanged.
Dropping detail earlier would work against the goal.

### Other trials and their limits

- **Split screen.**
  In 300 Proving Grounds frames, 12.3% of humanoid and blob draws across two views and 58.0% across four repeated the same body, view parameters and subpixel offset within that frame.
  Reusing a finished actor with a fresh key per frame changed 2 of 27 split-screen checkpoints.
  Keep [per-view composition](https://github.com/michaelcrosato/my-3d2dge/blob/b2a988ca5c6135d92991c7fbb5f05b8903b4db95/src/emberdeep/88-split.js#L114-L136) for lighting, occlusion, outlines, flashes and shake.
  A safer experiment would share only the underlying pose geometry or an unlit body layer.
  Require matching pictures in every pane before treating these counts as savings.
- **Depth 9.**
  [Upright gears](https://github.com/michaelcrosato/my-3d2dge/blob/b2a988ca5c6135d92991c7fbb5f05b8903b4db95/src/emberdeep/51-themes.js#L759-L775) draw their geometry five times for an outline.
  A one-pass trial using the renderer’s actor outline matched 21 checkpoints, including view and zoom changes.
  Median drawing moved from 6.0 to 5.65 ms, but one of four pairs regressed substantially.
  Recheck across themes before generalizing it.
  The full-quality profiles put 13–27% of sampled frame work into lighting across town and the four standard depths, and 27% into actor composition on the crowded wave.
  Only part of each cost could be saved.
- **Further minification.** Shortening local names while keeping function and class names saved 37,933 Brotli bytes before boot and about 23 ms in the median of five network runs. The margin is small relative to run variation. Retain the [readable names and useful error locations](https://github.com/michaelcrosato/my-3d2dge/blob/b2a988ca5c6135d92991c7fbb5f05b8903b4db95/tools/slim.mjs#L1-L8).

## Make the benchmark catch these cases

The [current harness](https://github.com/michaelcrosato/my-3d2dge/blob/b2a988ca5c6135d92991c7fbb5f05b8903b4db95/tools/bench.mjs#L42-L51) multiplies maximum HP by 50 once, then refills current HP.
During the first simulated frame, [stat computation](https://github.com/michaelcrosato/my-3d2dge/blob/b2a988ca5c6135d92991c7fbb5f05b8903b4db95/src/emberdeep/15-stats.js#L65-L79) brought the maximum back from 4,100 to 82.
Refilling an already dead character does not revive them.
A separate replay confirmed that the optimized build’s standard scenes stayed in normal play through the measured windows.
The later-depth results include the fall unless the harness separates those frames.

1. Record scene, whether the hero is alive, zoom, steps, quality changes and final position alongside the timings.
   Flag an unintended death.
   Measure the fall deliberately in its own pass.
   For a separate endurance run the existing [developer invulnerability switch](https://github.com/michaelcrosato/my-3d2dge/blob/b2a988ca5c6135d92991c7fbb5f05b8903b4db95/src/emberdeep/10-combat.js#L108) kept the depth 33 and 61 heroes alive.
   Their median work was 8.3 and 12.1 ms in a single 240-frame pass.
   Invulnerability can change combat reactions, so label these separately.
2. Add a repeatable yard run, side-course movement, cold view turns, zoom reversals and a pair of overlapping split views. The side course has [its own platformer](https://github.com/michaelcrosato/my-3d2dge/blob/b2a988ca5c6135d92991c7fbb5f05b8903b4db95/src/emberdeep/93-playground.js#L1307-L1321). Waiting on `ED.L` or tracking `ED.hero` misses it. Use `PG.onSide.hero`.
3. Compare update and draw work with elapsed draw intervals, especially p95 and gaps over 50 ms. Track `game.real` against wall time. Check title readiness on `index.html`, then a real New Game and the first town draw. Compare identical seeded inputs, state and pixels with full quality fixed before checking the default adaptive path.

## Scope and reproduction

Measured on an i9-13900K, RTX 3060 Ti, Ubuntu 26.04, Node 24.22.3, Playwright 1.63.0 and isolated Chromium 153.0.8010.12.
Hardware acceleration was verified through ANGLE.
Default isometric view, canvas lighting, desktop 1920 × 1080 at 1× (480 × 270 logical), touch emulation 844 × 390 at 3× (507 × 234 logical in solo play).
The machine was shared.
Some diagnostic repeats used logical CPUs 0–15 to reduce scheduler variation.
Depth 12 went from 22 late frames out of 240 in the first sweep to 0 and 4 on repetition.
Depth 13 had 2, 5 and 1.
Those counts do not point to a reproducible level-specific issue.

Coverage included all 15 planned depths and 16, 33, 61, 101 and 202, town, title, the yard, side course and the Proving Grounds.
Most tests use the Wanderer.
Codex and Dan were spot-checked on depth 9.
Automated fights used the game’s bot and disabled audio.
The keyboard tests left audio enabled.
These results do not measure physical phone thermals, controller latency, display scanout, multiplayer network load or the hosted 52in1 session.

Reproduce the core comparison with the repo’s dependencies installed, from a checkout containing the two revisions. Output goes to a temporary directory.

```bash
set -e
repo=$(git rev-parse --show-toplevel)
work=$(mktemp -d)
mkdir "$work/before" "$work/after"
ln -s "$repo/node_modules" "$work/node_modules"
git -C "$repo" archive 436015b0 index.html examples/emberdeep.html | tar -x -C "$work/before"
git -C "$repo" archive b2a988ca | tar -x -C "$work/after"
cd "$work/after"
node tools/build.mjs
node tools/bench.mjs examples/emberdeep.html --against ../before/examples/emberdeep.html --frames 300
node tools/bench.mjs ../before/examples/emberdeep.html --against examples/emberdeep.html --frames 300
node tools/bench.mjs examples/emberdeep.html --against ../before/examples/emberdeep.html --frames 300
node tools/bench.mjs --at depth-33,depth-61 --frames 300 --only frames
node tools/memory-test.mjs
```

The separate `emberdeep-benchmark-kit.zip` contains the measurement scripts, raw observations, CSV tables, CPU profiles, build hashes and run commands. Its `main` folder denotes the older baseline. Its `perf` folder contains the optimized source now on main.
