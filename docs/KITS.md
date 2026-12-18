# Genres, systems and kits: how the engine grows

How my-3D2dge covers the era's games (the early 80s to the late PS1), and the rules for adding to that: which system goes
where, how a module is made, what a kit carries, what every kit has, and the traps. These were the design rules of
the genre plan (`docs/HANDOFF-GENRES.md`, 2026-10-27 to 2026-10-29: Milestones 0 to 14 and 16; folded in at v0.81.2,
and again at v0.81.5 after a last version with M16's row, D65 and D68; its full text with every milestone's as-built
note and progress row in `git show 24aee29:docs/HANDOFF-GENRES.md`).

Where a genre stands today: README's **Genre coverage** (a kit or a recipe on every row), the API card's playbook (each
genre, its view, its modules, and the kit to copy where it has one) and `AI_GUIDE.md`'s **Genre recipes**. Three genres
have a kit (D274): the 2D shooter, 3D action and the 3D shooter.

## What converts well

A genre converts well when:
1. its play reads in one of the engine's views, or under one of the 3D engine's cameras;
2. its art can be drawn by code: rigs, shapes, sprites, materials, backdrops;
3. its rules are deterministic gameplay on the CPU;
4. a vertical slice of it fits a kit (20k to 45k tokens of game code) and plays on a phone;
5. it needs nothing the engine can't make: video, voice, licensed music.

**Out of scope**, each with what covers it instead: online play (the co-op plan, scrapped in v0.108.3 for another
plan; its text: `git show b2cc5a1:docs/HANDOFF-COOP.md`); text adventures and parsers; realistic simulations (Gran Turismo's driving, flight simulators: arcade handling only); 3D
fighting (the 3D engine's puppets could make one: no kit until a builder asks); extreme sports (a 3D
trick system); loops in a side-scroller (the Platformer's momentum stops at slopes); video, voice, licensed music, MMOs,
level editors, mod tools; card and board games (a recipe on the pointer, if a builder asks); production
hardening (principle 10: when a game heads to production).

## General systems, proven by kits

A system enters the engine because several genres use it, and a kit is the example a model copies. No genre's rules go
in the core.

| System | Where | The genres it serves |
| --- | --- | --- |
| a throw's arc (`E.arc`) | core | sports' lobs, grenades, leaps to a ledge |
| tweens, scripted sequences, paths | core | cutscenes, waves and dives, moving platforms, racing lines, rails, menus |
| animated, rotated and scaled sprites; wrap-around | core | arcade, shooters, racing's billboards, space |
| transitions, weather, a screen filter | core | every genre |
| input sequences | core | fighting moves, cheat codes, rhythm |
| a camera window, framing several targets | core | platformers, local players, racing |
| scores, tables, lives, attract mode | module `arcade` | arcade, shooters, puzzles, pinball, brawlers |
| two to four players, split screen | core | fighting, co-op, versus puzzles, racing, artillery, sports |
| side-view traversal | the core's Platformer | platformers, cinematic platformers |
| Mode 7 | module `mode7` | world maps, flying |
| save slots, dialog markup, big ground maps | core | every long game |
| picking under the cursor | core | tactics, strategy, point-and-click, board games |
| a free camera; selection by the pointer (a box, a long press, a double tap) | core | RTS, builders, sims, tactics |
| a music clock, layers | core audio | every genre's music |
| the controls standard: prompts by device, swipes, touch layouts and assists, the pad's cursor; a DualSense's light bar, adaptive triggers, gyro, touchpad, speaker and mic | core input and Shell, module `dualsense` | every genre (`docs/CONTROLS.md`) |
| play together online on 52in1: parallel, ghost, moments, a shared world | module `hub` | any game with a score, a time or a finish |
| one world for every player of a 52in1 session, co-op or versus | module `hub-world` (needs `hub`) | a game whose players share a world |
| lock-on | the 3D engine | 3D action, horror, shooters |

## Modules

A system several genres share that the core doesn't need is a module: one small file, `engine/modules/<name>.js`, loaded
after the core, its header its manual (about 1,500 cl100k tokens: `doctrine-check` counts it, never a limit, D252), using
only the core's public API. `engine/modules/README.md` is the authority: the header's form, which editions a module
loads after, how the builds and the tools take it (`tools/engine-lib.mjs`), its tests (a change to a module runs
`contract`, `agent`, `modules`, `kits` and the phone test of the kits that carry it). A kit carries the modules its
slice names (`@modules arcade dualsense` in the shooter's header). The index gets a section per module, the API card one line.

## What a kit carries

- **The whole core**, minified with its manual kept, the API card and one slice, with the modules its slice names
  (`@modules arcade dualsense` in the shooter's header) and the ones those need, each minified after it. The kit diet (a
  kit's engine less the sections its game never called) retired with D274: with three kits it cost more than it saved (a
  row for every new engine section, and an edit to the build, which runs every suite), and the kits grew by about 80,000
  tokens (the 2D shooter) and 99,000 (each 3D kit) without it. The play file carries one minified core for every kit and
  lab.
- **The card in a kit:** a kit's API card keeps its genre playbook's rows for the kit's own slice and its list of modules
  for the kit's own; `API.md` and the handoff package carry the whole card (D71).
- A core addition that not every game calls goes in a section of its own (a `/* ====` banner), even inside another (21g,
  the solid shapes, out of 21e's shapes), so it reads apart from the rest and a builder's copy can drop it.
- **Sizes are known, never a limit** (D252): `doctrine-check` prints every kit's, in thousands of cl100k tokens, and the
  manuals'. The 2D kit, the shooter, is some 346,000 today, the 3D ones 367,000 (action) and 441,000 (the shooter);
  nothing is held back or trimmed to fit a number.

## What every new kit has

- A title, play and an end (a win, a loss or the results), then back to the title; the standard features (pause menu,
  settings, rebinding); `pausable: true` in play.
- **Any screen:** `res: 'ps1', expand: true` (or its own `res`, with `expand`), the extra space filled with its own world,
  the HUD anchored to `r.W` and `r.H`. A game of one fixed screen fills the sides with cabinet art drawn by code.
- **A phone:** touch controls that fit the genre, tap targets of at least 44 CSS pixels, and a case in
  `tools/phone-test.mjs` (a 3D kit: `tools/kit3d-test.mjs`'s phone section).
- **The controls standard** (`docs/CONTROLS.md`): a DualSense on a TV first, the genre's keys and the mouse where the
  genre uses it, every prompt from `input.label`, readable at ten feet, the DualSense's extras where they mean something
  (`@modules dualsense`), and touch upright and on its side with swipes, context buttons and simple assists gated on
  `input.assist`.
- **The look target** (PS1 / N64 era 2D): backdrops, materials, lighting, dressed HD rigs, effects, the title font, and
  `check.mjs` with no look notes. A kit of 1980 games plays as a remaster, with the classic look one key away.
- **Sound:** an effect for every action, and at least one original song of its own in the step sequencer's format.
- **For agents:** a deep link (`#<id>`, and `#<id>/<part>` to jump in), `window.__game`, `game.debug.snapshot()`, a proof
  (`<SLICE>.run(n)`: the same hash twice; a 3D kit's the same on WebGL 2 and WebGPU) and a bot (`<SLICE>.bot()`) that
  plays to the end, with its expectation in `tools/kit-bots.mjs` (`BOTS`, `BOTS3D`): `kits-test` plays it in a browser,
  and `kits-node-test` plays a 2D kit's where there is none, in a stand-in page.
- **Original:** its names, characters, levels and songs are its own. The docs may name the games it is in the style of;
  the game never uses their names, characters, logos or music.
- **Registered where kits are:** the shell's `SLICES`, `tools/build.mjs` (`SLICES` or `SLICES3D`: a line on what it
  plays, which the kit's header and the handoff package's table of kits show), `tools/routes.json`'s kit routes,
  `src/labs.json` (Starter kits, and a To check card), README's tables, the API card's playbook. Its deep links are named in its slice's header (`#<id>/<part>`: the build reads them there), and
  the handoff package carries each kit's game by itself (`kits/<id>.js`, a 3D kit's `kits/3d-<id>.js`: D73, D85).

## Every change that adds to the engine

- **Opt-in.** A new option on an existing class defaults to today's behavior. Every existing kit, lab and Emberdeep plays
  exactly as before (filmstrips compared), and every suite passes.
- **Deterministic (principle 5).** Time comes from `dt` and the game's clocks, gameplay randomness from `E.rng` or
  `Math.random`, cosmetic randomness from the screen's own stream. Nothing in gameplay reads the audio clock, the screen
  or the GPU. A module's contract tests run at 60, 90, 120 and 144 Hz.
- **Common ground (principle 7).** The names and algorithms agents already know: Penner's easings, generator coroutines,
  breadth-first flow fields, numpad notation for fighting moves, the SNES's Mode 7. A system agents may know under
  another engine's name (Phaser's tweens, Unity's coroutines) says so in its manual.
- **Decisions** (a deviation) go in `docs/DECISIONS.md`, in a commit of their own, flagged in the pull
  request.

## Traps

- **Changing a default.** Compare filmstrips of every page a change could reach.
- **The audio clock in gameplay.** Only the music clock on game time; the sound follows it, never the other way round.
- **Cosmetic randomness on the gameplay stream.** A draw made only when something is on screen breaks replays.
- **Two players on one keyboard.** Many keyboards drop a third or fourth key held at once (ghosting): the two halves'
  presets keep each player's keys apart, and pads are best for four.
- **Touch and the pointer.** A drag that pans and a drag that selects; a tap that walks and a tap that acts. Decide once
  per module and write it in its manual.
- **Per-pixel loops** (Mode 7, a fog of war, a ground baked in chunks): measure them on the phone test's emulated
  phone, at the PS1 resolution.
- **The manuals.** Write what the work needs; a detail few games use goes to the index, which is searched, not read whole.
- **Timing checks on a slow machine.** The phone suite's timing checks fail in a slow container, `main` alike: run one on
  `main` in the same container before reading it as a change's, and run browser work beside `npm test` only when its
  timing checks don't matter. A check that excuses the machine's hiccups one cause at a time fails on the next cause:
  have it measure the promise itself, as the audio suite's clock check does (D67: past 10 ms only in short stretches).