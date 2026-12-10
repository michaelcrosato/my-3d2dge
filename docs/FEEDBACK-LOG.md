# Feedback log

This file keeps the points we did **not** act on from models (and people) who built games on the engine. The same point
coming back from later sources is how a pattern shows, so it can be weighed again. What we do act on goes into a plan
(`docs/HANDOFF-*.md`) and then into the changelog.

- **Sources.** Each round of feedback is a source, numbered `F1`, `F2`, ..., newest last. Each point not acted on gets one
  line (`F1.1`, ...) with a theme.
- **Status.** Each point is one of three:
  - **no**: not a problem for what the engine is for;
  - **deferred**: valid, but not now, with when to take it up;
  - **watch**: handled indirectly, or too early to tell.
- **Patterns.** The themes table counts sources. A theme reaches its threshold at three sources, or at two from different
  model families. Then the next plan takes it up and decides again. When that plan is done, the theme says **taken up**
  and its row and points say in which version; a later source on it counts afresh.
- **Never cleaned up**, like `docs/DECISIONS.md`. A point taken up later is marked **Taken up in v0.x.y** and kept.

## Themes

| Theme | Status | Sources | Take it up when |
| --- | --- | --- | --- |
| Passages under roofs and bridges (one column per cell) | deferred | F1 | a second source asks; the stealth starter needs a bridge it can't fake |
| Side-scroller and shooter kits unused by modern third-person games | no | F1 | if third-person games keep skipping them, give their package a leaner manual |
| Melee helpers (`E.Attack`, `E.Combo`) bypassed | watch | F1 | a game built after the height-aware queries and actions still bypasses them |
| GPU lighting unused | taken up | F1, F6 | reached: two model families (F6.5: no lighting of any kind). The next plan (`docs/HANDOFF-NEXT.md`, v0.51.5; folded in v0.59.1, `git show 4746448:docs/HANDOFF-NEXT.md`) takes it up: rethink its space in the manuals. **Taken up in v0.54.0**: lighting is the Look target's step 9 and the hand-back checklist's; canvas lighting leads, GPU lighting falls back to it by itself; the template and the STEALTH slice are lit (D45, `docs/HANDOFF-NEXT.md`, phase 2) |
| One fixed custom view, views never switched | watch | F1 | three sources: make one view the default for third-person kits and their checks |
| Reading the engine's source (F1: its size) | taken up | F1, F2, F3, F4, F6; since v0.53.0: F7 | reached: two model families. The next plan (`docs/HANDOFF-NEXT.md`, v0.51.5; folded in v0.59.1, `git show 4746448:docs/HANDOFF-NEXT.md`) takes it up: F2.1, F3.1 and F4.1 list what the index and cards lack. `docs/HANDOFF-ASSETS.md` (v0.25.1) takes up the asset names (props, textures, presets) and four garbled index lines; `docs/HANDOFF-API-INDEX.md` (folded into D38 to D42 in v0.43.3) takes up the index's part in v0.42.2: the facts F2.1, F3.1 and F4.1 went to the source for, the instance names, and a check that keeps 25 such lookups answered (D39); F6 read the source 3 times (F3: 11), each after a search of the index (F6.1), and `map.bounds`' return is taken up in v0.43.2 (lookup 26); the cards' part is still open. **Taken up in v0.53.0**: the card says where to look a name up and gains what the runs read the source for (the rig's traversal keys, THIRDPERSON's keys, `map.bounds`, the fade, `game.hitstop`, `Dialog`'s modality and constructor, the hood's colour), and the index heads its lettered sections (`docs/HANDOFF-NEXT.md`, phase 1). **Since v0.53.0:** F7, one source (F7.1): three of five runs read below the header, 17 reads, mostly the doc comments the index and the modules' headers carry; two tripped the split rule, not in a row, so the index stays whole (D43) |
| The look below the PS1/N64 bar | taken up | F2, F3, F4, F6; since v0.59.0: F7 | reached: three games at 6/10. The next plan (`docs/HANDOFF-NEXT.md`, v0.51.5; folded in v0.59.1, `git show 4746448:docs/HANDOFF-NEXT.md`) takes it up (F2.2, F3.2, F4.2). `docs/HANDOFF-ASSETS.md` (v0.25.1) takes up objects, foliage, materials and contact shadows (done in v0.35.0 to v0.38.0, the plan folded into `docs/ASSETS.md` and `docs/ASSET-IMPORT.md`; the judge's re-run, F6: 5/10 with the core library's shapes, D36); the hero's x-ray dither and three-quarter walls stacking into flat planes are still open. **Taken up in v0.56.0**: the x-ray (F2.2, F3.2): in the smooth style a translucent tint with an outline, shown only when something taller than the knees hides the body; grass, crates and barrels don't hide by default (D46, `docs/HANDOFF-NEXT.md`, phase 4). **Taken up in v0.57.0**: wall faces take the shapes' light, with lit top edges and corner creases, so iso's two faces differ and a pillar stands off the wall behind it (F4.2); a ground view's floor runs past the map into one colour, so no view shows a void (F6.2) (D47, `docs/HANDOFF-NEXT.md`, phase 5). **Since v0.59.0:** F7, one source (F7.2): 3, 6, 5, 7 and 7, two era runs at the bar |
| `E.Shell` unused, the interface drawn on the canvas | taken up | F2, F3, F4, F6 | reached: three games with modern interfaces skipped it. The next plan (`docs/HANDOFF-NEXT.md`, v0.51.5; folded in v0.59.1, `git show 4746448:docs/HANDOFF-NEXT.md`) takes it up (F4.3). **Taken up in v0.55.0**: the STEALTH slice's and the template game's HUDs are `E.Shell`'s HTML (the objective with its distance, health, status, a takedown prompt, toasts, the results); `AI_GUIDE.md` says when a HUD is HTML (`docs/HANDOFF-NEXT.md`, phase 3) |
| Climbing any wall and gliding written by the game (`E.Mover` climbs ledges) | taken up | F3, F4, F6 | reached: three games wrote their own (F6.4). The next plan (`docs/HANDOFF-NEXT.md`, v0.51.5; folded in v0.59.1, `git show 4746448:docs/HANDOFF-NEXT.md`) takes it up. **Taken up in v0.58.0**: `E.Mover` climbs any wall, opt-in (`climbAny`: take hold on the ground or in the air, climb up and along as the screen shows it, round corners, climb jumps, pull up, let go; `map.wall` finds the face); the STEALTH slice's hero climbs any wall and the template's hero is a Mover that climbs its roof (D48, `docs/HANDOFF-NEXT.md`, phase 6). **Taken up in v0.59.0**: `E.Mover` glides, opt-in (`glide`: sink, steer, updrafts with `lift`, no fall damage; a glider at a wall takes hold), and climbing, climb jumps, gliding and sprinting spend stamina (`staminaMax`); the template's hero glides off its roof under a sail, with a stamina bar (D48, `docs/HANDOFF-NEXT.md`, phase 7) |
| Not verified on physical phones or native GPUs | no | F1, F8 | a game heads to production (principle 10) |
| Saves, checkpoints and objectives written by the game | watch | F1 | three sources write the same checkpoint or objective code |
| Music written by the game for stealth and chases | watch | F1 | two more sources: built-in `stealth` and `chase` songs |
| Production hardening asked of every game (PWA, wake lock, folds, physical devices, other gamepad mappings) | deferred | F5 | a game heads to production (principle 10) |
| Settings nothing honors yet (frame-rate limit, brightness, text size, HUD scale) | deferred | F5 | the engine or a game has something they would change |
| Assists each game writes (aim assist, auto-fire, hold or toggle, captions) | watch | F5 | two builders write the same assist: the engine gets it, as a standard setting |
| A dialogue piece in `E.Shell` (talking characters are `E.Dialog` on the canvas) | watch | F4 | a source built after v0.55.0 still draws its interface on the canvas, or its prompts collide with the dialogue (F4.3) |
| A turned three-quarter view (yaw 0: pillars lay their tops on the wall behind) | watch | F4 | a source after v0.57.0 still sees three-quarter walls and pillars as flat planes (F4.2): a small yaw is the owner's call |
| Pitched roofs for `TileMap` types (the stealth starter's belfry draws one with `r.queue`) | deferred | none yet | a source asks for roofs |
| GPU lighting in headless checks (WebGPU in `tools/check.mjs`'s browser) | deferred | F1 | a game leads with GPU lighting and its checks need to see it; canvas lighting shows in every check (D45) |
| The look's remainder: small figures that merge when they overlap (F4.2), empty fields (F6.2) | taken up | F7 (F7.2: the kart's empty fields, the tactics map's overlapping units; before it, none: the parts of F4.2 and F6.2 the next plan left; they predate it, so they don't count afresh; F2.2's foliage and F3.2's pines and thin shadows predate the asset store's foliage and contact shadows, v0.35.0 to v0.38.0, and F6 didn't repeat them) | reached (F7, after v0.59.0): the next plan takes it up. No plan did until `docs/HANDOFF-FINISH.md`'s A1 found it (v0.108.6): `docs/HANDOFF-LOOK.md` takes it up and decided again (the look target's two lines, no engine change), carried out after that plan's A3. **Taken up in v0.108.9**: the card's look target and the guide's Visual craft say small units read apart (rigs through `r.actor`, outlined sprites, a palette a side: the TACTICS slice) and open ground is dressed like a room (the KART slice); no engine change. A later source counts afresh |
| What the cards point to, not in the handoff package (the genres' slices, the 3D engine) | taken up | F7 | the next change to the handoff package: it carries the slices and the 3D engine, or its cards say where the kits are (F7.3). **Taken up in v0.85.0**: the package carries every 2D kit's game readable (`kits/`: a page that plays each, their table, a headless test), its README starts an agent from its genre's kit, and its pages say the 3D engine and its kits are on the site and in the repository (D73). **Since v0.85.0:** F9, one source (builders find the 3D engine hard to find from the package). **Taken up in v0.91.0**: the package carries the 3D engine, `vendor/`, every 3D kit's game readable (`kits/3d-<id>.js`) and a 3D template (`game3d/`); `tools/check.mjs` serves a 3D page; its README opens with a map, and the index and the card say where a 3D name is (D85) |
| A genre module the card names, unused (the game writes its own) | watch | F7 | a second source writes what its genre's module does (F7.4); since v0.85.0 the handoff package carries the kits, each built on its genre's modules (D73) |
| The benchmark's own measures (what counts as drawn, the views the check shows, one bar for every brief) | deferred | F7 | the next change to the benchmark (F7.5) |
| A headless game that differs from the page (`game.go` switching at once in tests) | no | F8 | never: the same inputs give the same state with any renderer or none (principle 5); tests advance past the fade or set `game.fadeTime = 0` |
| Maps beyond a height field (voxels and floors over floors, hex floors with picking) | deferred | F8 | a second source asks; the grid module's hex grids and 3D's levels meanwhile |
| Rigs beyond the Humanoid and the Blob in the core (four legs, wings, serpents) | deferred | F8 | a second source asks; Emberdeep's crawlers, serpent and Watcher are its own |
| The 3D engine's level as data that changes in play, a headless stand-in for it, a crawler's cells | deferred | F8 | a second source asks, or the CRAWLER kit needs a secret wall |
| Cinematic cameras (shots along a rail with line of sight) | deferred | F8 | a second source asks |
| Perception's tuning (suspicion that never decays while seen) | watch | F8 | a second stealth game tunes it by hand |
| The pseudo-3D road square by default (one focal length) | deferred | F8 | the owner picks the ROAD kit's look with a retuned camera; `square: true` meanwhile |
| The rig's built-in poses as data on its pose registry | no | F8 | a built-in pose a game needs to change can't be (the registry's poses lay over the solve: a game's own pose does it) |
| `E.Shell` on a phone and a TV (its HUD buttons, two buttons lit, the toast's hidden place, the map's labels, a panel's words a pad can't scroll, the tip mid-screen) | deferred | F10 | a second source, or a plan of its own for the Shell on touch and at ten feet |
| Input maps and reads (the touchpad in every map, no idle time, `input.move()` noting a steer) | deferred | F10 | a second source, or a plan of its own for input |
| Lighting and glow (no tier for phones, an emissive draw through a sign) | deferred | F10 | a second source, or a plan of its own for lighting |
| State a game must reset (`start({ boot: false })` booting for good, `rotateView`'s turn outliving a scene) | deferred | F10 | a second source, or a plan of its own |
| Sound before a gesture (`hitFx`'s own sound) | deferred | F10 | a second source, or a plan of its own for sound |
| Colours as arrays (a floor colour's glow read as an alpha) | deferred | F10 | a second source, or a plan of its own |
| Pages inside the play file (no way home on a pad, storage in a hub's frame) | deferred | F10 | the owner's answers to the front door's questions 5 and 3 (`docs/HANDOFF-FRONT.md` section 8), or a second source |
| The engine's words no language reaches (attributes: the corner's full-screen label, the touch buttons' and a HUD bar's `aria-label`) | deferred | F10 | a second source, or the next engine pass on languages |

## Sources

### F1 · 2026-10-10 · Vesper: The Ninth Bell (Assassin's Creed)

- **Builder:** GPT-6 Astra Pro (OpenAI), in a ChatGPT cloud workspace with a shell, Node 24 and headless Chromium 131;
  no web research.
- **Handed:** the full engine as one file, `my-3d2dge.js` v0.17.2 (`dev-build`), and nothing else.
- **Built:** an isometric stealth and parkour mission in one offline HTML file. That is about 50k cl100k tokens of game
  code (30% UI, 16% facades, 16% traversal, sight, guard AI and takedowns), an engine patch (`vesper-1`: the clock,
  flow-field revisions, the FPS counter) and 16 simulation checks.
- **Used:** the renderer, views, `TileMap`, `Body`, `FlowField`, `Humanoid`, input, camera, particles, audio, the font
  and storage.
- **Acted on:** the plan `docs/HANDOFF-VESPER-FEEDBACK.md` (deleted when done; `git show
  8b736f5:docs/HANDOFF-VESPER-FEEDBACK.md`), in six releases: the clock and the caches (v0.17.5, D16), one height-aware
  spatial API (v0.18.0), the handoff package with the API index and contract tests (v0.19.0, D17), a third-person kit
  (v0.20.0, D18), an HTML UI shell (v0.21.0) and the benchmark (v0.22.0, D19).
- **Where its output went** (about 50k cl100k tokens of game code, the engine excluded; the benchmark's baseline):
  UI 15.2k, 30% (HTML 2.8k, CSS 7.7k, glue 1.5k, HUD and minimap 2.2k, results 1.0k: `E.Shell` now, which rebuilds it in
  2.1k); facades and cached detail drawing 7.9k, 16% (the decoration hook and facade options); traversal, guard AI,
  takedowns, perception and markers 7.8k, 16% (the spatial queries, `E.Mover`, `E.ACTIONS`, perception); city layout,
  dressing and floors 6.6k, 13% (the game's content); the simulation core 4.6k, 9% (the game's rules); setup, input,
  rigs and drawing 4.1k, 8% (the `THIRDPERSON` preset and the stealth starter); saves and checkpoints 1.9k, 4% (F1.8);
  music and sound 1.8k, 4% (F1.9). It also ran its own 1/60 s substeps inside the engine's update, not trusting the clock.
- **Plan items not done:**
  - The traversal clip set (Phase 3, item 2: cut from the motion store where code couldn't match a clip): not needed,
    the rig's code states met the bar on filmstrips. The store has them if a game wants captured motion: `ClimbUp_1m_RM`,
    Climb Wall, Ledge Hang, Pipe Climb, Crawl, `Walk_Stealth`, `Run_Stealth`, `Crouch_Walk`, Roll, `Dive_Roll`,
    `Land_Three_Point` and the NinjaJump pair (the Quaternius, Mesh2Motion and CMU catalogs).
  - The benchmark's runs (Phase 5): the tool is built; the runs spend money and wait on the owner (D19). **Taken up in
    v0.22.1 and v0.22.2:** the owner said yes, and all three briefs ran (F2, F3, F4; `DOCTRINE.md`'s measures).
- **Not acted on:**
  - **F1.1** · kits unused · "PlatformMap, Platformer, Blob, bullets, and projectile patterns: these systems did not
    fit the required movement or actors." **No:** they are for other genres.
  - **F1.2** · melee helpers bypassed · "Combat needed explicit rules for height, perception, and takedowns."
    **Watch:** the plan fixes the cause (height-aware tests, actions, perception) and leaves the helpers as they are.
  - **F1.3** · GPU lighting unused · "A single Canvas view kept rendering and verification consistent." **Watch.**
    **Taken up in v0.54.0.**
  - **F1.4** · one fixed custom view, for the same reason. It made its own view (yaw 45, pitch 35, scale 1.27) and
    never switched. **Watch.**
  - **F1.5** · passages under things · "The single-column map model also prevents walkable passages beneath roofs or
    bridges." **Deferred.** The likely shape, when it is taken up, is one solid span per cell: a type gets `base`, so it
    is solid from `base` to `h` instead of from 0. Then collision lets a body pass under when its top is below `base`;
    `groundAt` picks the floor or the deck by the body's `z`; `ray` passes under; `FlowField` gets two nodes in such
    cells; the wall baker draws the span and its underside; and draw order uses footprints (v0.20.0). Spike it first: a
    bridge over a canal and an arch over a street, walked over, walked under and seen through.
  - **F1.6** · file size · "The large source file and references to companion tools that were not supplied increased
    inspection work." **No:** reading the source was a symptom of the missing docs and tools, which the plan
    supplies. Input tokens are cheap, and one file is how the engine ships (D5).
  - **F1.7** · device performance · "They do not establish performance on physical phones or native GPUs." **No:**
    principle 10, discovery first.
  - **F1.8** · game-side systems · it added objective and checkpoint-validation modules (1.9k tokens for saves).
    **Watch:** that is game logic until several games write the same thing.
  - **F1.9** · music · seen in its code, not said: it wrote its own quiet, pursuit and win songs (1.8k tokens with its
    sound effects). **Watch.**

### F2 · 2026-10-11 · the benchmark's Assassin's Creed run ("The Acre Memory")

- **Builder:** Claude Code (Opus 5.5) with `--safe-mode` (none of this machine's instructions or tools), run by
  `tools/agent-bench.mjs`; its brief was Vesper's (F1), minimal.
- **Handed:** the handoff package v0.22.0 (`dist/handoff/`) in an empty directory.
- **Built:** an isometric Acre of sandstone roofs: climbing, guards with sight, takedowns, portrait dialogue, a minimap,
  a title. About 27.5k tokens of game code and a 4.3k-token headless test, in 39 minutes and 185.6k output tokens
  (thinking included); its first build passes `tools/check.mjs` and its test. The subscription's usage limit cut it off in
  its last read-through. It wrote its own headless playthrough bot (a `FlowField` picking the way, input only) to test
  the whole mission. It didn't patch the engine. The judge: 6/10, "strong SNES-era work rather than PS1 polish".
- **Not acted on (yet):**
  - **F2.1** · reading the source · it read the engine below its header 18 times (13 by v0.22.2's stricter count, which
    leaves out scripts that only load the engine), for: the third-person kit's own
    sections (17b-17d) rather than their index lines; the rig's state keys (`flip`, `hang`: the index lists rig methods
    and fields, not what `rig.update` takes); the backdrop and prop preset names and the backdrop's `sun`; `emissive`;
    `px.blend`; the song format (`steps`, `bpm`); `E.Combo`, `E.Attack` and `game.hitFx`; how `Dialog` holds play;
    hats and hoods; the actor box's size. **Threshold** (with F1): the next plan takes it up, likely as index entries
    for option and state keys, preset lists and the song format. **Taken up in v0.53.0.**
  - **F2.2** · the look · flat lighting, unshaded foliage, and the hero drawn as cyan x-ray dither while he stands in a
    rooftop recess (the stealth starter's `xray` default). **Watch.**
    **Taken up in v0.54.0 (the lighting) and v0.56.0 (the x-ray).**
  - **F2.3** · `E.Shell` unused · it drew its interface on the canvas (`Dialog` with portraits, `E.ui` boxes). The brief
    didn't ask for HTML. **Watch.** **Taken up in v0.55.0.**

### F3 · 2026-10-11 · the benchmark's Breath of the Wild run ("Wild Heights")

- **Builder:** Claude Code (Opus 5.5) with `--safe-mode`, run by `tools/agent-bench.mjs`; the minimal Breath of the
  Wild village brief.
- **Handed:** the handoff package v0.22.1 in an empty directory.
- **Built:** a Kakariko-style village in iso and three-quarter views: climb any wall on a stamina wheel, sprint, swim,
  a paraglider with a bonfire updraft, four Spirit Orbs that each teach one move, a second wheel from the statue, a
  tower to wake, an ending with stats; talking villagers with portraits. About 27.9k tokens of game code and a 4.3k-token
  headless test (48 checks), in 38 minutes, 209k output tokens and $12.75; its first build passes the check and its
  test. No engine patch. The judge: 6/10, "solidly SNES-plus": a warm, well-dressed village, but flat two-tone pines,
  thin shadows, the hero's x-ray dither, and a camp label running into the HUD.
- **Not acted on (yet):**
  - **F3.1** · reading the source · 11 reads below the header, for: the rig's pose weights (`cheer`, `kneel`) and limb
    poses; the level legend; the song format; the pixel scale and the touch stick; the view's camera (`set`); `Body`'s
    collision and ground; the backdrop's drawing; the texture names; the Mover's `dir`; `Dialog.say` and its choices.
    The rig and `Dialog` are what all three runs looked up. **Threshold** (the theme's). **Taken up in v0.53.0.**
  - **F3.2** · the look · flat pines, thin shadows, and the x-ray dither on the hero behind trees, which the judge took
    for a rendering glitch (as in F2.2). **Threshold** (the theme's). **Taken up in v0.56.0 (the x-ray).**
  - **F3.3** · `E.Shell` unused · its HUD (hearts, orb and rupee counters, the objective line) and dialog are drawn on
    the canvas, and they collide with world labels. **Threshold** (the theme's). **Taken up in v0.55.0.**
  - **F3.4** · climbing and gliding · it wrote its own climb-any-wall (latching, moving round corners, climb jumps,
    pulling up onto the top: about an eighth of its code) and its own ground movement and paraglider on `E.Body`;
    `E.Mover` climbs ledges and vaults but has no free climbing on a wall face and no glide. **Watch.**
    **Taken up in v0.58.0 and v0.59.0.**

### F4 · 2026-10-11 · the benchmark's Arkham run (the Great Hall)

- **Builder:** Claude Code (Opus 5.5) with `--safe-mode`, run by `tools/agent-bench.mjs`; the minimal Arkham predator
  room brief.
- **Handed:** the handoff package v0.22.1 in an empty directory.
- **Built:** the Great Hall: gothic windows, Joker graffiti, bookshelves, fire drums and lamps, ten gargoyles; six
  armed thugs on patrols, seeing in cones (better in light) and hearing noise, growing afraid as the room empties;
  grapple between gargoyles, glide, silent, drop, inverted and glide-kick takedowns, detective mode with heart rates
  through walls; the Joker heckling with a portrait, music that switches when spotted, a title and win or lose screens.
  It uses the third-person kit (`E.Mover`, `E.ACTIONS`, `E.sees`, `E.hears`, `E.Suspicion`, `r.sightCone`, `r.marker`,
  `FlowField`, `facades`) and `E.Attack`. About 26.2k tokens of game code and a 4.1k-token headless test (48 checks);
  278.8k output tokens with its subagents, $16.50, 41 minutes working and 77 in all: it then waited on a reviewing
  subagent that never reported, until `claude -p` stopped it after 10 minutes. Its first build passes the check and its
  test. No engine patch. The judge: 6/10, "above SNES level but short of the PS1 bar": a well-dressed hall with warm
  light pools, but small, lightly shaded figures, a three-quarter view of flat overlapping wall planes, and the button
  prompts sitting on the dialogue box.
- **Not acted on (yet):**
  - **F4.1** · reading the source · 29 reads below the header, most for the third-person kit's own code (`Mover`, the
    actions, perception: lines 4320-4790, twice) rather than its index lines; then the rig's joints, colours and hood;
    `Dialog`'s modality and its options; the game's lifecycle (`pausable`, `hitstop`, the fade); `r.actor`'s box;
    `hitFx`; `sightCone`; `FlowField`; `E.Attack`. **Threshold** (the theme's). **Taken up in v0.53.0.**
  - **F4.2** · the look · small, lightly shaded figures that merge when they overlap; in three-quarter, walls and
    pillars stack into flat planes. **Threshold** (the theme's). **Taken up in v0.57.0 (the walls).**
  - **F4.3** · `E.Shell` unused · its prompt bar, threat panel and portrait dialogue are canvas boxes, and the prompts
    overlap the dialogue. The three games all wanted a modern interface and none found `E.Shell` worth it: the package
    names it in `API.md` and `AI_GUIDE.md` but the starters and the template game don't use it. **Threshold** (the
    theme's): the next plan decides whether the template and the stealth starter should. **Taken up in v0.55.0.**
  - **F4.4** · gliding · its glide is its own, on top of `E.Mover`; the grapple it wrote as an `E.ACTIONS` entry, as the
    kit means. **Watch** (with F3.4). **Taken up in v0.59.0.**

### F5 · 2026-10-11 · the owner's quality prompt (controls, display, accessibility)

- **Builder:** none: the owner's "Universal Game Controls, Display, Accessibility, and Quality Upgrade" prompt (v2),
  which they sent to builders after a game was done, because games came back without full screen, settings or
  rebinding.
- **Taken up in v0.23.0:** the standard features every game gets (D21); the requirement matrix, the action coverage and
  the verification are in `docs/STANDARD-FEATURES.md`.
- **Not acted on (yet):**
  - **F5.1** · production hardening · a PWA manifest and offline play, wake lock, folds and hinges, verification on
    physical phones, an iPhone and controllers, gamepads without the standard mapping, analog trigger values. **Deferred**
    (principle 10: done when a game heads to production).
  - **F5.2** · settings nothing honors yet · a frame-rate limit, brightness, text size and HUD scale: the prompt says not
    to offer a setting with no effect. **Deferred** until the engine or a game has something they would change.
  - **F5.3** · assists and gameplay accessibility · aim assist, auto-fire, hold or toggle for sustained actions,
    subtitles and sound captions, target lock: only the game knows its mechanics; `menu.settings` gives them a place and
    the manuals ask for them. **Watch.**

### F6 · 2026-10-15 · the benchmark's Breath of the Wild re-run ("Hateno Heights")

- **Builder:** Claude Code (Opus 5.5) with `--safe-mode`, run by the instrumented `tools/agent-bench.mjs` (D41) from a
  cloud session; the minimal Breath of the Wild village brief, the brief of F3, approved by the owner (D36, D38).
- **Handed:** the handoff package v0.43.1 (the asset store, the answering index) in an empty directory.
- **Built:** a hillside village in three-quarter view (M for iso): plaster and timber houses with tile roofs from the
  materials, a watchtower, a pond, a plateau and a 176-high spire; climb any wall on a stamina wheel, climb-jumps,
  vaulting, sprinting, a paraglider from an elder on the plateau, falls that hurt, four orbs to find, a title and win or
  game-over screens; a village elder in a dialog box. It placed its benches, signs, crates and trees as core shapes from
  a data list (`r.shape`, `map.solid`). About 14k tokens of game code and a 2.5k-token headless test (31 checks), in 13
  minutes, 66.1k output tokens and $3.43 (the judge $0.12); its first build passes the check and its test. No engine
  patch. The judge: 5/10, "solid SNES level": clean sprites, props and tiles, but mostly empty grass, flat lighting, and
  in iso a black void under a clipped sky, buildings as flat cutouts, a lone hedge block.
- **Read:** the index 8 times by search (4.8k tokens) and once by its first 40 lines, never whole; `API.md` whole (twice),
  `AI_GUIDE.md` in four ranges and by search, `docs/ASSETS.md` in one range.
- **Not acted on (yet):**
  - **F6.1** · reading the source · 3 reads below the header (F3: 11), each within three calls of a search of the index:
    the input presets' code (it grepped the engine for `THIRDPERSON` first; the index names that preset's keys and
    actions in prose), how the pixel primitives fill (the index gives their signatures), and what `map.bounds` returns
    (not in the index: taken up in v0.43.2, lookup 26). That is 3 of its 8 searches followed by the source, which
    reopens the index's split by D38's rule. **Threshold** (the theme's). Taken up in v0.43.4: the index names `px`'s
    members as games write them (`px.disc`, not `E.px.disc`) and each input preset's actions (lookups 27, 28); the
    owner kept the index whole, and the split now reopens only on two runs in a row (D43). **Taken up in v0.53.0.**
  - **F6.2** · the look · 5/10 against F3's 6/10 on the same brief and model, with objects from the core library
    (no store set): the judge saw empty fields, flat lighting, and the iso view's black void under the backdrop and
    flat building faces. **Threshold** (the theme's).
    **Taken up in v0.54.0 (the lighting) and v0.57.0 (the void, the walls).**
  - **F6.3** · `E.Shell` unused · hearts, the orb counter and the objective drawn on the canvas with `E.ui`; the elder
    talks in `E.Dialog`. **Threshold** (the theme's). **Taken up in v0.55.0.**
  - **F6.4** · climbing and gliding · its own climb-any-wall, climb-jump, stamina and paraglider on `E.Body`, without
    `E.Mover`. **Threshold** (the theme's: the third source). **Taken up in v0.58.0 and v0.59.0.**
  - **F6.5** · lighting unused · neither `game.lights` nor GPU lighting; the judge: "almost no lighting depth".
    **Threshold** (the theme's: F1 and F6, two model families). **Taken up in v0.54.0.**

### F7 · 2026-10-29 · the benchmark's five era briefs (Pac-Man, Street Fighter II, Super Mario Kart, Final Fantasy Tactics, Resident Evil)

- **Builder:** Claude Code (its default model) with `--safe-mode`, run by `tools/agent-bench.mjs` from a cloud session,
  one run per brief, one after another: the era briefs of v0.81.2 (`tools/agent-bench/briefs/`), on the owner's yes of
  2026-10-29 (D66 had skipped them). One run each: signals, not measures.
- **Handed:** the handoff package v0.84.0 (the full engine with every module, `modules/`, the agent edition, the
  cards, the asset store, the `game/` template) in an empty directory.
- **Built:** each a game from a title screen to an end, its own headless test passing and the check reporting no
  errors; $9.16 together (the agents $8.91, the judge $0.25), 61 minutes.
  - **Pac-Man** ("PAC-MAZE"): the 28 by 31 maze, four ghosts that each pick their own target (one chases, one aims four
    tiles ahead with the original's up-and-left quirk, one doubles a line, one retreats when near), scatter and chase,
    blue ghosts whose eyes run home, fruit, levels that speed up, an initials table in `E.store`, an attract mode. About
    14.1k tokens of game code and a 5k-token test, in 9 minutes, 64.5k output tokens and $1.27. The benchmark counts its
    first build as failing: the maze is thin lines on black, 5.9% of the screen, under the 10% it takes as something
    drawn (F7.5). It wrote its own score, lives, table, attract mode and maze movement (F7.4). The judge: 3/10, "a
    faithful arcade Pac-Man clone ... 1980s arcade or NES rather than PS1/N64-era 2D".
  - **Street Fighter II** ("STREET CLASH"): two fighters (a quarter-circle one and a charge one), six buttons, specials,
    supers, throws, high and low blocks, best of three on a 99-second clock, a CPU at three levels, two players on one
    keyboard, training. It rests on the fight module (`E.Fighter`, `E.Match`, `E.FightAI`, `E.FightSelect`), which it
    read whole first: about 8.8k tokens of game code and a 5.3k-token test, in 15 minutes, 69.8k output tokens and
    $2.11. The judge: 6/10, a sunset harbour and a styled interface "clearly beyond SNES", but stiff, sparsely shaded
    fighters with flat faces, and a palette-swapped mirror match.
  - **Super Mario Kart:** eight drivers on a Mode 7 circuit (`E.Mode7`, `E.Car`, `E.Race`, `E.Path`), five laps, a
    rocket start, hops and drifts that charge two boosts, item boxes, wrong-way and final-lap calls, a minimap, results.
    About 12.7k tokens of game code and a 2.7k-token test, in 11 minutes, 61.1k output tokens and $1.63. The judge:
    5/10, a lit sky, mountains and a clean HUD, but blocky karts, empty fields, and "a huge black slab" across the iso
    view: a view the game never uses, shown because it didn't set `views` (F7.5).
  - **Final Fantasy Tactics** ("Ashen Lion Tactics"): a 12 by 12 iso map of five heights that turns in quarters, five
    jobs a side, turns by charge time with the next turns listed, moves and jumps by height, side and back attacks,
    spells with areas, an enemy that holds until provoked, a briefing, mouse and touch. On the grid module (`E.Grid`,
    `E.Turns`): about 16.1k tokens of game code and a 4.7k-token test, in 17 minutes, 93.2k output tokens and $2.32.
    The judge: 7/10, the first era run at the bar: textured grass and stone, a sunset sky, a cohesive panelled
    interface with portraits; a small floating map and a plain title.
  - **Resident Evil** ("The West Wing"): five rooms, each under its own fixed camera (the 2D engine's views, turned per
    room: "the handoff has no 3D engine", F7.3), tank controls, an aimed pistol with few bullets, zombies that rise and
    grab, a key, a crest puzzle from a diary page, herbs to mix, an item box and a typewriter (`game.saves`), a boss and
    a lift to the end, candlelight (`game.lights`). About 21.1k tokens of game code and a 4.1k-token test, in 10
    minutes, 68.5k output tokens and $1.58. The judge: 7/10, candle glows and a vignette giving the room mood and depth;
    a sparse room, a blotchy marble floor and a small hero.
- **Read:** every run read `README.md` and `API.md` whole and searched `AI_GUIDE.md`. The index: Pac-Man 2 searches,
  Street Fighter 2, the kart none, Tactics 5, Resident Evil 9 and one range (1% of it); never whole. Below the
  engine's header: Pac-Man and Resident Evil never; Street Fighter 4 reads, the kart 5, Tactics 8 (F7.1). None patched
  the engine.
- **Not acted on (yet):**
  - **F7.1** · reading the source · three runs read below the header, 17 reads in all, mostly the doc comments over a
    constructor or a method, which the index and the modules' headers carry too. Street Fighter: the players' section (two
    players on one keyboard: `allowJoin`, `addPlayer`, `halfKeys`), `input.sequence` and `motion`, the keys every
    preset shares, `E.Backdrop`'s options, the fight module's constructors (after reading its file whole). The kart: `E.Mode7`'s and `TileMap`'s constructors, `input.use` and the keys a player may
    bind, `E.Path`, never once searching the index (it read the modules' headers and grepped the engine). Tactics: the
    grid module's own code (`reach`, `side`, the shapes, the threat map), `E.tint`, the turn keys (Q and E). Street
    Fighter tripped D43's split rule (1 of 2 searches, one command grepping the engine and the index together for
    `addPlayer`, `allowJoin` and `halfKeys`, all three in the index) and Tactics did (3 of 5); the kart between them and
    Resident Evil after did not, so no two runs in a row trip it and the index stays whole. **Watch** (the theme's
    first source since v0.53.0).
  - **F7.2** · the look · 3, 6, 5, 7 and 7. Two runs reach the bar (Tactics, Resident Evil: lit, textured, a cohesive
    interface); the misses are thin dressing (the kart's empty fields, a sparse room, a floating map), stiff or blocky
    figures (the fighters, the karts), units that overlap (Tactics), and Pac-Man drawing its 1980 source faithfully,
    which the brief's "an adaptation" allows and the PS1/N64 bar scores as NES (F7.5). **Watch** (the theme's first
    source since v0.59.0). The empty fields and the overlapping figures are the look's remainder (F4.2, F6.2), which
    waited for a source after v0.59.0: **reached**, the next plan takes it up. **Taken up in v0.108.9**
    (`docs/HANDOFF-LOOK.md`: the look target's two lines).
  - **F7.3** · what the cards point to, not in the package · the API card's playbook names a slice to copy for each
    genre ("Copy slice": ARCADE, FIGHTING, KART, TACTICS, 3D HORROR), the guide says "Start from the ARCADE slice"
    and "Copy the closest starter slice" (in "the single file"), and the survival-horror row builds on the 3D engine
    (`camera.zones`, `world.through`). The handoff package carries none of them: no kit, no slice, no 3D engine; its
    README says to copy `game/` (a third-person template). No run found a slice; Resident Evil said so and built its
    fixed cameras on the 2D views. **Deferred:** the next change to the handoff package takes it up: the package
    carries the slices (`src/starter/`'s genre files) and the 3D engine, or its cards say the kits are on the site.
  - **F7.4** · a genre module the card names, unused · Pac-Man read the card whole, whose playbook row builds the
    golden age on `E.Arcade` (score, lives, extra lives, initials, tables, the attract mode) and `E.GridMover`, and wrote
    all of it itself, though the full engine its page loads carries both. Resident Evil kept its own bag rather than `E.RPG`'s. The other three
    built on their modules. **Watch:** a second source writes what its genre's module does.
  - **F7.5** · the benchmark's own measures · "first build passes" counts a build as drawn when more than 10% of a
    screenshot is filled, which Pac-Man's maze on black (5.9%) is not, though the check and its test pass; the check
    shows every view of a game that doesn't set `views`, and the judge scored the kart's iso view, where its Mode 7
    road isn't drawn; and the judge holds every brief to the PS1/N64 bar, a 1980 source too. **Deferred:** the next
    change to the benchmark: a measure of drawn that a dark screen passes (its colours, its spread), the check saying
    when a game sets no `views`, and the briefs saying the look they want.

### F8 · 2026-11-04 · the cc-matrix run: 96 builds of 24 plans (Opus xhigh and medium, Sonnet medium, Haiku medium)

- **Builder:** Claude Code headless, run by the owner's cc-matrix dashboard (`~/dev/cc-matrix`): 24 plans by Opus 5.5
  at max effort, each built four times, by Opus 5.5 at xhigh and medium, Sonnet 5.5 and Haiku 5.5 at medium, on
  Nov 3 and 4. Each brief a spiritual successor to a game, a film or a show (The Wire, Time Crisis, Wipeout HD, Big
  Buck Hunter, NBA Jam, Eye of the Beholder ...), controller first, for a TV, with an attract mode and the AI Hub's
  multiplayer. Weighed Opus first, then Sonnet; Haiku cut features and said so.
- **Handed:** the handoff package v0.85.2 from GitHub (its README, the cards, the engine readable, the kits).
- **Built:** 96 games, every one starting headless without an error (the run's audit, `~/dev/cc-matrix/audit.json`);
  the median Opus build about 1.7 MB. 79 changed the engine (all 48 Opus, 20 Sonnet, 11 Haiku), most the same few
  lines over and over: measured by diffing each build's copy against v0.85.2 (`docs/HANDOFF-MATRIX.md`, Where this
  comes from). What they liked most, nearly all of them: headless play (`game.advance`, `game.debug`).
- **Acted on:** v0.86.0 (the quick ones: the glyphs default, the font's symbols, `Dialog`'s voice, `audio.bus`, the
  rig's `NaN`, the music's offset, input's scripted taps, kept timers, the floor bakes, `window.Mocap`), and the plan
  `docs/HANDOFF-MATRIX.md` (the rest: the hub's Create + Options, headless draws, `E.store`, the floor bake's zoom, a
  perspective camera, the Humanoid's registries, the TV menus, the 3D engine's bugs, racing tracks): landed in v0.87.0
  to v0.89.0, its two prototypes (the perspective camera, racing tracks) the Gallery, Track and Fork Labs in v0.89.1,
  when the plan went (its text: `git show 5f44010:docs/HANDOFF-MATRIX.md`).
- **Not acted on (yet):**
  - **F8.1** · a headless game that differs from the page · the run's audit asked that `game.go` switch scenes at once
    in tests (21 runs waited out the fade without knowing). **No:** a headless game is the page's twin (principle 5:
    the same inputs, the same state, with any renderer or none), so a replay or a test proves what a player sees. The
    card and the handoff README now say to advance past the fade (`game.fadeTime`) or set it to 0.
  - **F8.2** · maps beyond a height field · DragonQuiltBuilders (Opus xhigh and medium) built a voxel world and its own
    renderer ("the engine map is a height field"); Brigantime (Opus medium) asked for hex TileMap floors with picking.
    **Deferred:** a second source asks (the x-ray's exact boxes they also hit are in the plan, 3.8).
  - **F8.3** · rigs beyond the Humanoid and the Blob · Brigantime (Opus xhigh): four-legged, winged and serpentine rigs
    with named moves, "a monster-heavy game has to build its whole bestiary". **Deferred:** a second source asks.
  - **F8.4** · the 3D engine's level as data that changes in play · EyeOfTheBoltHolder (Opus xhigh: secret walls,
    trapdoors; Opus medium: a crawler's cells, doors and wall features), Skiller7 (Opus medium: a headless stand-in for
    `World3D`'s level, rays and projection). **Deferred:** a second source asks, or the CRAWLER kit needs one.
  - **F8.5** · cinematic cameras · Skiller7 (Opus xhigh): shots along a rail with line-of-sight checks. **Deferred.**
  - **F8.6** · perception's tuning · Bentou2 (Opus xhigh): `E.Suspicion` never decays while the target is seen, so a
    faint exposure still builds up. **Watch.**
  - **F8.7** · the 50 ms frame cap · SnipeoutHD, Skiller7, EyeOfTheBoltHolder: under software rendering game time
    crawls, so tests had to wait on state. **No:** by design (a frame past 50 ms gives up its time); the plan's card
    line (Part 8) says to wait on state.
  - **F8.8** · real devices · the goal checks asked for a real pad, sound heard and a person playing, which no headless
    run can give. **No** for the engine (principle 10); the run's own fix is cc-matrix's.
  - **F8.9** · the road square by default · OutBloom (Opus xhigh) and DenshaDeHalo (Opus xhigh) wrote square projections
    for `E.Road` (it scales x by half the width and y by half the height: on a wide screen the world is squashed). The
    plan (`docs/HANDOFF-MATRIX.md` 3.7) put it behind an option first, then the default with the ROAD kit retuned.
    v0.89.0 has the option (`square: true`, and `road.ahead(h, r)` to draw the camera where the car stands at the screen's
    foot on any screen). **Deferred**, the default: filmed on the ROAD kit, square needs the camera 1.8 times farther
    back on a wide screen (the road narrow and far, the car off the screen) or a new field of view and camera height,
    and the stretched road is the arcades' own look (OutRun). Which look the kit takes is the owner's call.
  - **F8.10** · the built-in poses on the pose registry · the plan (`docs/HANDOFF-MATRIX.md` 4.1) moved every built-in
    weapon, hat and pose onto the Humanoid's registries, as the proof that they are enough. The weapons and hats are
    there (v0.89.0, the same pixels in five views, both styles, swings and all). **No**, the poses: cheer, cast, guard,
    kneel, crouch, wave, hips, block, down and die are the rig's own solve (the hands on the hips need the elbows' IK,
    a kneel moves the hips the feet hang from, die and down drive the fall), not a pose laid over the joints after it;
    as `(J, w)` functions they would blend differently and change what every game shows. A game's own held pose
    (`E.Humanoid.pose(id, (J, w) => ...)`) lays over the solve, the poses the 37 builds patched in.

### F9 · 2026-11-07 · builders: the newer 3D engine is hard to find from the handoff package

- **Builder:** coding agents that built on the handoff package, relayed by the owner (2026-11-07), with the owner's ask
  to relook at the package's structure and docs after its recent changes. One source; the agents' runs are not here.
- **Handed:** the handoff package v0.90.0.
- **Checked against the code:** the package had no 3D engine (D73 left it out: a step at the end of its README and a
  sentence under the kits' table pointed to the repository); `API-INDEX.md`, which the README says to search for a name,
  holds no 3D name (`World3D` found nothing); the package's `tools/check.mjs` opened a page from the disk, where a 3D
  page's modules don't load, and measured the game's canvas, which a 3D game leaves clear; the repository's README and
  `docs/ENGINE-3D.md` named four of the seven 3D kits.
- **Acted on:** v0.91.0 (D85): the package carries the 3D engine, `vendor/`, every 3D kit's game readable and a 3D
  template; the check serves a 3D page and reads its picture; the README opens with a map and says 2D or 3D first; the
  index and the card point at the 3D manual; the drift fixed.
- **Not acted on (yet):** none of the source's points. (A 3D kit still has no headless test in Node, the 3D world baking
  its textures on a page: F8.4's stand-in, which waits as F8.4 says.)

### F10 · 2026-12-10 · the Waystone Hall's builders (A1 to A7, v0.109.0 to v0.115.0)

- **Builder:** the coding agents that built the play file's front door from `docs/HANDOFF-FRONT.md`, a part a pull
  request, each part a workflow of its own (a check of the plan's facts against the code, the build, an adversarial
  review checked by skeptics), from 2026-12-08 to 2026-12-10. One source: the gaps are the hall's builders' own,
  found as the parts went (1 to 6 while designing, 7 to 11 at A4, 12 to 14 in A6's facts check, 15 to 17 in A6's
  build and review, 18 and 19 in A7's facts check, 20 while building A7).
- **Handed:** the repository, the engine at each part (v0.108.12 to v0.114.0), under the plan's rule of no engine
  change (its section 10).
- **Built:** the Waystone Hall (`src/front/`, its contract `src/front/DESIGN.md`): Emberdeep's Rune Hall on the engine,
  a station for every page of `src/labs.json`, the Board's notes to try, the Ember Gate's Continue, toys between pages,
  on a phone, a desktop and a TV, in any language a page carries; `index.html`'s home since v0.113.0 (D123).
- **Acted on:** worked around in the hall, on the public API, with no engine change (each workaround is in its code and
  `src/front/DESIGN.md`); the engine itself is unchanged by them.
- **Not acted on (yet):**
  - **F10.1** · `E.Shell` on a phone and a TV · the Shell's HUD buttons (`.esh-hb`) are about 27 px, under the 44 px
    touch standard. The hall makes every action a touch button (`touchButtons`, 44 px and more) and none an `.esh-hb`.
    **Deferred:** a second source, or a plan for the Shell on touch.
  - **F10.2** · pages inside the play file · the starters (`?play=2d`, `?play=3d`) and three carried labs (Scarfrunner,
    the Vehicle Lab, the Track Lab) have no way home on a pad but Back or the hub; an "All pages" item in the engine's
    pause menu for pages inside the play file would be an engine change (the front door's owner question 5).
    **Deferred:** the owner's answer.
  - **F10.3** · pages inside the play file · `E.store`'s comment says a sandboxed frame such as the hub's has no
    storage, where 52in1's catalogue says its games keep theirs (owner question 3). The hall works either way, its
    marks lasting the visit without storage. **Watch:** the owner's answer, from a device.
  - **F10.4** · input maps and reads · `THIRDPERSON`'s map lacks the touchpad's Pad17, which `docs/CONTROLS.md` gives
    every map; the hall and Emberdeep bind it by hand. **Deferred:** a second source, or the next change to the maps.
  - **F10.5** · lighting and glow · the engine has no lighting tier for phones: the adventure kit's "fast" lighting is
    its own pointer rule, so each game makes its own (the hall's, D131). **Deferred:** a second source.
  - **F10.6** · state a game must reset · `game.start({ boot: false })` leaves the game booting for good (the flag is
    set before that option's early return, and only a boot's end or a failed step clears it), so every later
    `game.go()` is held; the standard test checks `boot: false` only for the splash and the first scene. The hall never
    passes `boot`. **Deferred:** an engine fix with its test, in a plan of its own.
  - **F10.7** · `E.Shell` on a phone and a TV · the Shell fills a screen's first button with gold and rings the focused
    one, so once a pad moves the focus two buttons are lit, the gold the brighter (at ten feet it reads as the
    cursor). The hall moves the gold with a shown focus in its own CSS. **Deferred.**
  - **F10.8** · `E.Shell` on a phone and a TV · a hidden toast is wholly off the window only while it stands at the
    Shell's top: a game that brings it lower works the hidden offset out again (the hall's -78 px). **Deferred.**
  - **F10.9** · `E.Shell` on a phone and a TV · the Shell's map draws its labels in a fixed 12 px canvas font on a
    720 px canvas scaled to fit: about 5 CSS px on an upright phone. No hall-side fix (a tap there opens the directory,
    which names the wings). **Deferred.**
  - **F10.10** · `E.Shell` on a phone and a TV · the Shell scrolls a panel only to keep the focused button in view, so
    a screen whose buttons fit but whose words overflow can't be read to its end with a pad. The hall scrolls its
    panels by the right stick. **Deferred.**
  - **F10.11** · `E.Shell` on a phone and a TV · under 640 px the HUD's tip stands mid-screen, where on an upright phone
    a long tip covers the followed hero. The hall stands it under its bar. **Deferred.**
  - **F10.12** · sound before a gesture · `game.hitFx` plays its sound through `game.audio` unless `sound: false`, and
    that first call makes the AudioContext, even before any gesture (a pad's press is none). The hall turns it off and
    plays its own after its gesture flag. **Deferred:** a second source.
  - **F10.13** · input maps and reads · the engine keeps no idle time (`input.anyPressed()` is one step's actions):
    Emberdeep's title and the hall each count their own. **Watch:** a third game counting its own.
  - **F10.14** · state a game must reset · a scene resets its view and the weather is cleared, but `rotateView`'s turn
    outlives the scene (kept by `setView`): a game resets it with `game.resetCamera()`. **Watch.**
  - **F10.15** · colours as arrays · `px.col` reads an array of four as `#rrggbbaa` (its fourth number an alpha out of
    255), while a floor colour's fourth number is its glow, so a floor colour handed to `r.groundRing` draws nothing:
    every station's ring was so drawn, unseen, from A2 until A6 drew it in a CSS colour. **Deferred.**
  - **F10.16** · input maps and reads · `input.move()` is a read with a side effect (it notes the stick as steered,
    which the flick rule reads), so a game can't ask whether a move is held without changing how the next flick is
    read. The hall reads it only where its walk already does. **Watch.**
  - **F10.17** · lighting and glow · `r.prop` takes no `solid`: under the canvas lighting an emissive draw comes back
    over the lit frame through everything but a wall or a body, so a glow behind a sign or a crate shows on its face.
    The hall draws its embers in depth instead. **Deferred.**
  - **F10.18** · the engine's words no language reaches · the corner's full-screen button sets its `aria-label` and
    `title` to a hard-coded "Full screen" or "Leave full screen", beside its own lines `engine.shell.fullscreen` and
    `engine.shell.fullscreen_leave`. The hall passes `fullscreen: false`, so there it never shows: a gap seen on other
    pages. **Deferred:** the next engine pass on languages.
  - **F10.19** · the engine's words no language reaches · each touch button's `aria-label` is its raw action id
    ('confirm', 'swing', 'waystone'), never its label; under `?lang=en-XA` at 390x844 the hall's three read so.
    **Deferred:** the next engine pass on languages.
  - **F10.20** · the engine's words no language reaches · a HUD bar's `aria-label` is its label, its value, a
    hard-coded "of" and its max ("Life 3 of 5"). The hall shows no bar; a kit with one reads so under any language.
    **Deferred:** the next engine pass on languages.
