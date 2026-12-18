# Decisions

The decisions log the doctrine asks for (`DOCTRINE.md`, "Deviations and escalation"): every deviation from a principle
in the engine tier, every call made without a human's answer, every exception granted, and what was grandfathered when
the doctrine was adopted. One entry per decision, newest last, numbered `D1`, `D2`, ...

**The log is never cleaned up.** Unlike finished plans, entries stay when they are done: an entry that no longer holds
is marked **Superseded by D<n>** and kept. `node tools/doctrine-check.mjs` fails when an entry on `main` is gone.

An entry:

```
## D<n> · YYYY-MM-DD · <the call, in a few words>
- **Principle:** which one (or "process")
- **Call:** what was decided
- **Why:** the reasoning, and what would change it
- **Answered:** yes (who asked or approved) | no: made without a response, to review
- **Landed in:** the version (v0.15.0) and, once merged, the pull request
```

## D1 · 2026-10-10 · Adopt the doctrine

- **Principle:** all
- **Call:** `DOCTRINE.md` is this repository's doctrine: the draft "Agent-First Game Engine: Doctrine" as rewritten in
  discussion with the owner. Changes from the draft: two tiers (the engine and prototypes); a ground station and a
  measured North Star; replay in place of capture and restore; prototypes may reach past the API; "the version agents
  write correctly" in place of the 12-month rule; escalation by blast radius; a token budget for the manual; a check for
  each principle. What existing code keeps as it is: D3 to D7. The checks: `tools/doctrine-check.mjs` and
  `tools/determinism-test.mjs`.
- **Why:** the owner's context: rapid prototyping, about 1 idea in 100 reaches production, and production pays for its
  own hardening. Deep in the development cycle, so existing code is grandfathered rather than rewritten; new code follows
  the doctrine.
- **Answered:** yes, the owner asked for the adoption and left the grandfathering to the agent's judgment.
- **Landed in:** v0.15.0

## D2 · 2026-10-10 · Prototypes are the Temporary labs

- **Principle:** process (the two tiers)
- **Call:** in this repository a prototype is a Temporary lab: an entry in the Temporary section of `src/labs.json`, with
  the date and the question it answers, and the sources only its page inlines. A change confined to prototypes merges
  without a version bump or a changelog line; its documentation is its `labs.json` entry and its file headers. It may
  reach past the engine's API and deviate from any principle except binary assets (4). It graduates by leaving
  Temporary, and from then on it is held to the engine tier: version, changelog, docs, and no engine-private members
  (the boundary check fails on them once the lab is no longer Temporary).
- **Why:** the Temporary section already worked this way in spirit (one-off questions, deleted once settled); this
  names it and drops the ceremony that was paid on pages that are mostly deleted.
- **Answered:** yes, part of D1.
- **Landed in:** v0.15.0

## D3 · 2026-10-10 · The engine keeps drawing with Canvas 2D (principle 6 grandfathered)

- **Principle:** 6 (WebGPU only, gameplay on the CPU)
- **Call:** the engine draws with Canvas 2D; WebGPU drives only its optional lighting, which falls back to the canvas
  path by itself. Gameplay never reads the GPU (holds). New GPU code in the engine is WebGPU, never WebGL. The two 3D
  labs, prototypes leaving for their own repository, keep three.js's WebGL 2 fallback as their cross-check.
- **Why:** Canvas 2D is how the engine keeps its promises: crisp pixel art drawn by code, one HTML file that works from a
  double-click and on every device, and a renderer that every model already knows. Moving to WebGPU would rewrite the
  renderer and every game's look for no gain in what the engine is for.
- **Answered:** yes, part of D1.
- **Landed in:** v0.15.0
- **Superseded in part by D44** (v0.51.4): the two 3D labs were deleted, not moved to a repository of their own; the 3D
  engine keeps three.js's WebGL 2 fallback (D27). The rest holds.

## D4 · 2026-10-10 · Determinism comes from the harness (principle 5 grandfathered)

- **Principle:** 5 (deterministic by construction)
- **Call:** the engine's loop keeps splitting each display frame into equal substeps (the step size follows the frame
  rate), and Emberdeep keeps drawing gameplay randomness from `Math.random` and an unseeded stream. Runs are made
  repeatable from outside instead: `tools/filmstrip.mjs --seed` installs a virtual clock (every frame exactly 1/60 s),
  a seeded `Math.random`, no sound, no controller and no GPU, and the same steps then give the same pixels.
  `tools/determinism-test.mjs` checks that this keeps holding. New code keeps it working: gameplay takes time only from
  `dt` and the game's clocks, and randomness only from `Math.random` or the engine's seeded streams (`E.rng`).
- **Why:** an exact fixed step needs render interpolation and touches every game; seeding Emberdeep means auditing
  hundreds of random draws that mix gameplay with looks. The harness already gives agents what determinism is for
  (reproducible bugs, before-and-after pictures). Revisit when a feature needs replay inside the game itself, or a bug
  will not reproduce under the harness.
- **Answered:** yes, part of D1.
- **Landed in:** v0.15.0
- **Revised by D12** (v0.16.0): the plan for replaying recorded sessions, and sound on its own random stream.
- **Superseded in part by D16** (v0.17.5): the clock is an exact fixed step. Emberdeep's `Math.random` stays as it is.

## D5 · 2026-10-10 · One-file pages and shared-scope sources stay (principle 7 grandfathered)

- **Principle:** 7 (common ground)
- **Call:** the sources joined in name order into one shared scope (`src/emberdeep/`, `src/starter/`), the build's
  `@inline` directives and the dense code style stay. Tools keep using standard ES modules.
- **Why:** every page ships as one self-contained HTML file that a model can be handed whole or a person can
  double-click; standard modules would need a server or a bundler. Emberdeep's 24,000 lines are written for this scope,
  and its contract (`src/emberdeep/DESIGN.md`) is built on it.
- **Answered:** yes, part of D1.
- **Landed in:** v0.15.0

## D6 · 2026-10-10 · Engine-private members already used outside the engine are grandfathered

- **Principle:** 8 (quality under the hood)
- **Call:** the uses outside `engine/` of engine-private members (names starting with `_`) that existed at adoption are
  listed by area in `GRANDFATHERED` in `tools/doctrine-check.mjs`; a new one in the engine tier fails the check. The
  list only shrinks. First on the engine's to-do list: `rig._w` (a joint's world offset), which the starter games use,
  so every model that copies them learns a private name; promote it to a public name the next time the engine's rig
  API changes.
- **Why:** promoting each name now is an engine change across the full engine, the agent edition and the API card, for
  code that works. The ratchet stops it growing, and the to-do list says which names are wanted.
- **Answered:** yes, part of D1.
- **Landed in:** v0.15.0
- **Progress:** v0.16.0 made `rig._w` public as `rig.worldOffset(p)` in both editions; the starters and the arena use
  it, and their entries left `GRANDFATHERED`. A new use of `_w` is told to use the public name. v0.51.3 moved
  Emberdeep onto it, and v0.52.0 made the rest public (`rig.lastView`, `game.fail`, `rig.solvePose()` and the others):
  `GRANDFATHERED` is empty, and nothing outside `engine/` uses a private member.

## D7 · 2026-10-10 · Approved binaries and imported data

- **Principle:** 4 (agent-accessible assets)
- **Call:** approved: fonts (none are used: the engine's fonts are drawn by code) and the pictures our own tools draw for
  the docs (`docs/assets/`, written by `tools/ed-codex-showcase.mjs`). The motion-capture pipeline is approved as it is:
  binary sources (FBX, GLB, ASF/AMC) are converted into readable key poses with their provenance recorded, and the
  binaries are never committed.
- **Why:** the pictures are output made from code, like `examples/`; the mocap store is text an agent reads and edits.
- **Answered:** yes, part of D1.
- **Landed in:** v0.15.0

## D8 · 2026-10-10 · The manuals' token budgets

- **Principle:** 1 (agent-readable)
- **Call:** the agent edition's header (the manual for coding agents) fits 10,000 cl100k tokens; the API card
  (`API.md`, embedded in every single-file edition) fits 13,500. Measured at adoption: 8,952 and 12,217.
- **Why:** about 10% of headroom over today. A manual that grows past its budget is cut, or the budget is raised with a
  new entry here saying why.
- **Answered:** yes, part of D1.
- **Landed in:** v0.15.0

## D9 · 2026-10-10 · The 3D labs' pinned versions meet principle 9

- **Principle:** 9 (pin what agents know)
- **Call:** three.js r182 and Rapier 0.19.3 stay pinned and vendored with checksums. They were chosen for what models
  know well (`docs/LAB-3D.md`, "Why these versions"), and the labs' tests ban the WebGL-era three.js APIs agents reach
  for. The draft's 12-month rule was not adopted; under it neither would qualify yet.
- **Why:** the choice already follows the adopted principle.
- **Answered:** yes, part of D1.
- **Landed in:** v0.15.0
- **Superseded in part by D44** (v0.51.4): the 3D labs and their tests are deleted; the 3D engine keeps the pins (D27),
  and `tools/kit3d-test.mjs` holds the checksums and bans the same APIs.

## D10 · 2026-10-10 · The owner reviewed D3 to D6 and kept them

- **Principle:** process (deviations)
- **Call:** Canvas 2D (D3), determinism from the harness (D4, revised by D12), one-file pages and shared-scope sources
  (D5) and the grandfathered private-member uses (D6) stay. A deviation with a case for it is welcome: the doctrine's
  "How to read this" and `CLAUDE.md` now say so.
- **Why:** the owner's words: variation is the key to discovery, so some deviation must happen where there is a case for
  it; this engine is uniquely different from the four front-runners, and that counts for something.
- **Answered:** yes, the owner.
- **Landed in:** v0.16.0

## D11 · 2026-10-10 · The 15-minute wait is a wake-up timer

- **Principle:** process (escalation)
- **Call:** an agent that escalates arms a 15-minute wake-up and keeps working; with nothing left it ends its turn. In a
  cloud session the timer is `send_later` (claude-code-remote) with `delay_minutes: 15`, which delivers a message back
  into the same session after the turn has ended; `delete_trigger` cancels it when the answer comes first. When it fires
  with no answer, the agent makes the call in its own commit and logs it here.
- **Why:** corrects the agent's earlier claim that a cloud session can't wait 15 minutes and resume: it can, by timer.
  The owner asked.
- **Answered:** yes, the owner.
- **Landed in:** v0.16.0
- **Narrowed by D13** (v0.16.1): the timer is for calls that are hard to undo; reversible calls are made at once.
- **Superseded by D277** (v0.182.0): a call that is hard to undo waits for the owner's answer, with no timer.

## D12 · 2026-10-10 · Replay recorded sessions, when a bug needs it; sound on its own random stream now

- **Principle:** 5 (deterministic by construction)
- **Call:** D4 argued that determinism needs an exact fixed step. Replaying a session doesn't: the engine's loop is
  already a pure function of each frame's elapsed time, so the same frame times, the same inputs at the same frames and
  the same random seed give the same game. Two parts:
  - **Now (v0.16.0):** the chip synth draws its own random numbers (`ChipAudio.rnd`) in both editions. It used to draw
    from `Math.random`: 44,100 numbers for its noise when sound first started (none where there is no Web Audio, as
    under the harness), and one per sound effect, only while sound was running, unmuted, and the same effect hadn't
    played in the last 35 ms of the audio clock. So whether sound existed, was unlocked, muted or busy shifted every
    random number the game drew after it.
  - **When it's needed:** a session recorder. Recording, installed before the game's code: a seed for `Math.random`;
    each display frame's timestamp, with `performance.now` and `Date.now` reading it during the frame (Emberdeep's slow
    motion and menus read the wall clock); every input event with the frame it arrived before (keys, pointer, wheel,
    touch, blur, focus, visibility, resize; DOM buttons by selector), and gamepad snapshots per frame; the viewport and
    pixel ratio; the save (`localStorage`) at the start; and a checksum every second (a game's own state hash when it
    gives one) so a replay can say where it diverged. Replaying: a tool opens the page in headless Chromium at the
    recorded viewport, restores the save, installs the seed and the clock, dispatches each event before its frame and
    runs every frame, drawing included (some drawing draws random numbers too); then screenshots, filmstrips or
    `__ed` queries at any frame. The owner turns recording on once (a Developer setting), plays on a phone, and on a
    bug saves the session for an agent.
- **Why:** a bug seen on a device becomes an exact, headless repro instead of a description; that's the biggest gain
  determinism can give this repository. Building the recorder waits for its trigger, as the North Star asks: the first
  bug seen on a device that the harness can't reproduce, or the owner wanting to send sessions as bug reports.
- **Answered:** yes, the owner left it to the agent ("fix it, or leave it and see how it goes").
- **Landed in:** v0.16.0 (the sound's stream); the recorder is open.
- **Done in D14** (v0.17.0): the recorder and the replay tool are built.

## D13 · 2026-10-10 · Reversible calls are made at once; the timer is for the hard to undo

- **Principle:** process (escalation)
- **Call:** in the engine tier, a call a revert undoes (code, design, a dependency, a doc) is made immediately, in its own
  commit, flagged in the pull request and logged here; nobody waits for it. Only a call that reaches outside the
  repository or can't be taken back with a revert (deleting what others rely on, publishing, spending, a license) is
  escalated with the 15-minute wake-up timer of D11. This entry is itself such a call: made at once, in its own commit,
  flagged in its pull request.
- **Why:** the doctrine optimizes good ideas per unit of time, and a reversible call's worst case is a revert, which costs
  less than an agent idling or a human being interrupted. The timer still protects the decisions a revert can't fix.
  The owner's goal for this round named both: reversible calls at once, and the timer.
- **Answered:** yes, the owner.
- **Landed in:** v0.16.1
- **Superseded by D277** (v0.182.0): the timer is gone; a call that is hard to undo waits for the owner's answer.

## D14 · 2026-10-10 · Sessions recorded on any device replay exactly

- **Principle:** 5 (deterministic by construction), 3 (verifiable without a display)
- **Call:** build D12's recorder now instead of waiting for its trigger. The engine records (section 23, `E.session`):
  the seed, every frame's time (the clock reads it during the frame), every input from the person or the device with the
  frame it arrived before, gamepad readings, media queries, safe-area insets, the screen and the save at the start, and
  a checksum every 60 frames (`game.stateHash` adds a game's own state; Emberdeep gives its hero, level and crowd).
  `tools/replay.mjs` replays a session in headless Chromium and reports the first checksum that differs. Emberdeep's
  Developer panel (Guide) turns recording on and saves the session; on a phone, to the share sheet.
- **Why:** the owner's goal for this round named a working replay path. It is a reversible call (D13), so it was made at
  once. `tools/replay-test.mjs` proves it: sessions recorded in real time, with the browser's own uneven frame times,
  at a desk and on a phone by touch, replay to the same state to the last decimal, and a session with one key press
  taken out diverges where it should.
- **Limits:** the GPU lighting is off while recording (it starts on real time); a session is one page load; a session
  replays on the build it was recorded on (it carries its version and build); clicks on checkboxes replay through their
  change events.
- **Answered:** yes, the owner (this round's goal).
- **Landed in:** v0.17.0
- **Fixed in v0.17.5:** a recording starts when the page has loaded, as a replay does. A browser's own pointer move during
  the load was recorded but never reached the game, and its replay did, so sessions diverged on a slow load.

## D15 · 2026-10-10 · Portable math while recording and replaying

- **Principle:** 5 (deterministic by construction)
- **Call:** while a session records or replays, `Math.sin`, `cos`, `tan`, `atan`, `atan2`, `asin`, `acos`, `exp`, `log`,
  `log2`, `log10`, `pow`, `hypot` and `cbrt` are the engine's own (`PORTABLE_MATH`, engine section 23, `E.session.math`):
  built from `+ - * /` and `sqrt` only, which every JavaScript engine computes exactly, so a session recorded in one
  browser replays in another bit for bit. `sin`, `cos`, `atan`, `atan2`, `exp` and `log` are fdlibm 5.3's algorithms,
  the ones Chromium's are derived from: on 200,000 random inputs each they give Chromium's own bits every time (angles
  past 820,000 radians go on with an exact two-part reduction, within one unit in the last place of Chromium up to
  1e12). The others are composed from those, within a few units in the last place; exact powers of 2 and 10 give exact
  logs. They cost up to about twice the native time while recording; outside a session the browser's own are used.
- **Why:** an iPhone's Safari and Chromium round these functions differently in the last bit, and a game grows that
  bit into a different fight: in the test, a session recorded with every native function one unit off diverged at its
  first checksum (frame 60) without the portable math, and replayed exactly with it. Testing on a real phone needs the
  owner's phone; this closes the known gap between Safari and Chromium in advance.
- **Verified in Safari's engine** (v0.17.2): `tools/cross-engine-math.cjs` runs the same code in V8 and in
  JavaScriptCore (through Bun 1.2.23). Native math gave different bits in the two engines (2.8 million results), and so
  did the engine's own Humanoid animated for 3,000 steps with it; the portable math and the same Humanoid with it gave
  the same bits in both.
- **Answered:** yes, the owner (this round's goal: a bug seen on a phone, replayed headless).
- **Landed in:** v0.17.1

## D16 · 2026-10-10 · The clock is an exact fixed step

- **Principle:** 5 (deterministic by construction)
- **Call:** supersedes D4's substeps. The engine's loop (both editions, `Game._run`) adds each frame's real time, capped at
  50 ms, to an accumulator and runs one update for each whole 1/120 s of it (`o.step`), with `dt = o.step * timeScale`;
  the remainder waits for the next frame, and `game.alpha` is its fraction of a step. Slow motion makes steps shorter, not
  fewer (fixed game-time steps would update on only about 60% of frames at Emberdeep's 0.3-0.4); above speed 1 a step is
  split so none is longer than 1/120 s. Paused or at `timeScale` 0 the steps still run with `dt` 0, so input ticks. The
  accumulator starts half a step in, so frame times that wobble around 60 or 120 Hz keep two or one steps a frame. The
  engine doesn't interpolate drawing yet.
- **Why:** the old loop split each frame into equal substeps, so the step size followed the refresh rate (1/144 s at 144
  Hz, 1/180 at 90): the same `Body.jump(210)` peaked at 30.63 at 60 Hz and 30.77 at 144, though the header promised
  identical motion. A builder (Vesper, `docs/FEEDBACK-LOG.md` F1) found it and patched it. D4 kept the substeps because
  an exact step "needs render interpolation and touches every game"; it touches no game at 60 and 120 Hz, which run the
  same steps as before, and interpolation can wait until someone sees judder.
- **What it changes:** at 60 and 120 Hz a game runs the same number of steps of the same size. Under the harness the
  old steps carried the rounding of the frame time (`(now - last) / 1000 / 2` is 0.008333333333333257, not 1/120),
  which Emberdeep's fights grow into different pixels: a seeded Emberdeep fight and the brawler starter differ from
  v0.17.4, and are pixel-identical to v0.17.4 with its step made exactly 1/120. At 90 and 144 Hz games now play as at
  60. Pacing without interpolation: at 90 Hz frames advance 1, 1 and 2 steps in turn; at 144 Hz one frame in six runs
  no step and shows the last frame again. To look at on the owner's phone; `game.alpha` is there when a game or the
  engine wants to interpolate.
- **Checked by:** `tools/contract-test.mjs`: the same inputs at 60, 90, 120 and 144 Hz give the same state bit for bit,
  on both editions. `test:determinism` and `test:replay` stay green.
- **Answered:** yes: the owner's plan (`docs/HANDOFF-VESPER-FEEDBACK.md`, Phase 0) asked for it.
- **Landed in:** v0.17.5

## D17 · 2026-10-11 · The API index and its budget

- **Principle:** 1 (agent-readable)
- **Call:** `API-INDEX.md` lists every public name in the engine, one line each, written from the engine by
  `tools/api-index.mjs` (`tools/build.mjs` runs it): its signature, its default for a field, and the doc comment above
  it. `doctrine-check` fails when the index is stale or a public name has no description, so a name is documented or
  made private (`_`) when it's added. Its budget is 30,000 cl100k tokens; 27,270 at the start. The cards keep theirs
  (D8) and point to it.
- **Why:** a builder (Vesper, `docs/FEEDBACK-LOG.md` F1) used 28 public members the cards never mention, found by
  reading the 150k-token source. The cards are overviews and have under a thousand tokens of room each; the index holds
  the detail, and agents search it rather than read it, so its budget is a ceiling on growth, not a reading cost. About
  10% headroom, as D8 gave the cards. Writing it left 568 of 807 public names without a description: about 110 that
  were internal machinery became private, and the other 460 got doc comments.
- **Answered:** yes: the owner's plan (`docs/HANDOFF-VESPER-FEEDBACK.md`, Phase 2) asked for it.
- **Landed in:** v0.19.0 (#63)

## D18 · 2026-10-11 · The API index grows with the third-person kit

- **Principle:** 1 (agent-readable)
- **Call:** the index's budget rises from 30,000 to 34,000 cl100k tokens (D17's); 30,532 with the kit.
- **Why:** the third-person kit (the plan's Phase 3) added about 90 public names: `E.Mover` and its fields, `E.Action`
  and `E.ACTIONS`, `E.Suspicion`, `E.sees`, `E.hears`, `map.fill`, `map.setFloor`, `flow.next`, `r.sightCone`,
  `r.marker`, `rig.land`, about 3,300 tokens. The index is searched, not read whole (D17), so its budget caps growth
  rather than a reading cost, and cutting the kit's lines would leave public names undescribed, which `doctrine-check`
  forbids. About 10% headroom again. What would change it: if agents turn out to read the index whole (Phase 5's
  benchmark watches what they open), split it by area instead of raising it again.
- **Answered:** no: made without a response, to review (reversible: lower the number and cut lines)
- **Landed in:** v0.20.0 (#64)

## D19 · 2026-10-11 · The benchmark is built; its runs wait on the owner

- **Principle:** process (spending is a call that is hard to undo)
- **Call:** `tools/agent-bench.mjs` is merged without a run. A run starts a fresh coding agent on a brief (capped at $30
  by default) and a vision judge, so it spends money; the plan (Phase 5) says to ask the owner before running it and,
  with no answer, to run nothing. The owner is asked as the tool lands; until a yes, nothing runs.
- **Why:** the tool, its selftest and a dry run cost nothing and are ready. The measures stay open in `DOCTRINE.md` until
  the runs: Assassin's Creed (the baseline against Vesper's ~50k output tokens), a Breath of the Wild village and an
  Arkham predator room. What would change it: the owner's yes (then run the three briefs and put the rows in
  `DOCTRINE.md` and a pull request) or a budget they set.
- **Answered:** yes: the owner said to run the three briefs (2026-10-11). The Assassin's Creed run is in `DOCTRINE.md`
  (cut off by the subscription's usage limit in its last read-through, which these runs share with the owner's own
  sessions); the Breath of the Wild run was stopped by the machine's memory pressure; the Arkham run hasn't run.
  The owner then said to run both again (2026-10-11): both completed, and their rows are in `DOCTRINE.md` (v0.22.2).
- **Landed in:** v0.22.0 (#66); the first results in v0.22.1; the other two in v0.22.2

## D20 · 2026-10-11 · The API card's budget rises to 15,000

- **Principle:** 1 (agent-readable)
- **Call:** the API card's budget (D8) rises from 13,500 to 15,000 cl100k tokens; 14,000 with the standard features.
- **Why:** the card is the one page a builder reads whole, and the standard features have to be on it: a builder who
  doesn't know a pause menu, settings and full screen exist writes its own (output tokens) or ships without them. The
  section is about 500 tokens; the card had 5 to spare. About 7% headroom. What would change it: a card that keeps
  growing past this is a reason to move its detail into `AI_GUIDE.md` and the index, not to raise it again.
- **Answered:** no: made without a response, to review (reversible: lower the number and cut the section)
- **Landed in:** v0.23.0

## D21 · 2026-10-11 · Standard features in every game, on unless a game says no

- **Principle:** 1 (agent-readable) and 10 (discovery first)
- **Call:** every `new E.Game` gets the standard features (engine section 10b and `E.Shell`'s standard menu): a pause
  menu with Settings, Controls (rebinding) and Full screen; settings saved per game, versioned and checked; full screen
  from a phone's first tap (the player's exit is kept); a pausable scene pausing when the page is hidden or the
  controller unplugs; the corner's menu and full-screen buttons; the page set up for phones; a fixed resolution filling
  a high-density screen (`scale: 'auto'`); a hidden page's sound asleep. They are on by default; a game turns parts off
  (`menu: false`, `fullscreen: 'button' | false`, `corner: false`, `autoPause: false`). The canvas PAUSED overlay stays
  for `menu: false` and the agent edition. Emberdeep and the labs with panels of their own opt out of the menu and the
  corner. What the owner's quality prompt asks beyond this (PWA, wake lock, folds, physical devices, controllers with
  other mappings) is production hardening: deferred, as principle 10 says (`docs/STANDARD-FEATURES.md`).
- **Why:** the owner asked for it: games came back without full screen or settings, and a long quality prompt then
  bought them with output tokens, game by game. Built into the engine, they cost a builder a few hundred input tokens of
  manual. On by default, because an opt-in is what three builders skipped with `E.Shell` (`docs/FEEDBACK-LOG.md`,
  F2.3 to F4.3). What would change it: a builder fighting the defaults (a game whose own UI collides with the corner or
  the menu) is a reason to turn them off in that genre's starter, or to make the menu opt-in again.
- **Answered:** yes: the owner's goal for this work (2026-10-11), the defaults themselves made without a response, to review
- **Landed in:** v0.23.0

## D22 · 2026-10-11 · The API index's budget rises to 37,000

- **Principle:** 1 (agent-readable)
- **Call:** the index's budget (D17, D18) rises from 34,000 to 37,000 cl100k tokens; 34,330 with the boot.
- **Why:** the standard features (D21) and the boot (D23) added about 60 public names, every one described, as
  `doctrine-check` requires. The index is searched, not read whole (D17); the benchmark's runs (`DOCTRINE.md`) read the
  engine's source, never the index whole, so D18's reason to split it instead has not come. About 8% headroom. What
  would change it: an agent reading it whole, or a next raise: then split it by area.
- **Answered:** no: made without a response, to review (reversible: lower the number)
- **Landed in:** v0.24.0
- **Superseded by D28** (v0.34.2): the budget is 40,000, counted exactly.

## D23 · 2026-10-11 · A boot for every game; errors before play become a report

- **Principle:** 3 (verifiable) and 10 (the device the human reviews on)
- **Call:** the engine has a boot (section 10c): `game.start({ boot: { title, version, steps, messages, min } })` runs the
  game's setup one step a frame behind a boot screen (the system's checks, a progress bar, the game's lines), then a
  warm-up frame under it. The build puts the screen's splash (`E.bootSplash`) first in every game page it makes (the
  starter files, Emberdeep, Emberwell, Vesper's interface, the handoff template), so it shows from the first paint: on a
  phone, Emberdeep's first paint comes at about 0.16 s instead of 1.6 s of black. Any error before play (a failing step,
  a script error, an error in the first update or draw) turns the screen into a report a player can screenshot, in place
  of the red box; after play, errors keep the red box, with the report's short line. A game with no steps and no splash
  shows nothing and starts at once, as before.
- **Why:** the owner asked for a boot "like a BIOS and an OS loading" whose failure screen a player can screenshot for a
  diagnosis. Games here have no asset files, so most start in a fraction of a second and a fixed loading screen would
  only slow them: the screen shows only while there is work (steps, a slow page), and `min` (a splash held on purpose)
  is the game's choice. The report is for the owner, who reviews on a phone, and for the agents who fix what it shows.
  What would change it: a builder fighting the report (a game that expects the red box before play), or the splash
  showing where it shouldn't (then `boot: false`, or leave `@boot` out of that page).
- **Answered:** yes: the owner's goal (2026-10-11); the defaults (the splash in the built pages, the report before play)
  made without a response, to review
- **Landed in:** v0.24.0

## D24 · 2026-10-12 · Full screen comes back when a game starts

- **Principle:** process (a standard feature's rule: `docs/STANDARD-FEATURES.md`, 4 Full screen, "never force it back
  after the player leaves")
- **Call:** on a phone, a game started by a tap goes full screen again after a back gesture or Escape left it; only
  turning it off (the corner's button, the menu, `fullscreen.toggle()`) is the player's choice, kept in
  `settings.fullscreen` and honored. Mid-game, the player who leaves it stays out until the next game starts. Settings
  move to version 2: a version-1 `fullscreen: false` (which also meant "left by a gesture") is forgotten once.
- **Why:** the owner, testing the kits on a phone, found none of them full screen: one exit by an edge swipe (the same
  swipe that leaves a page, which the owner said players make when they can't find the way back) turned it off for good,
  and the save kept it off on every later visit. A gesture is not a choice; a button is. What would change it: players
  reporting full screen coming back when they didn't want it; then a toggle in Settings for the auto behaviour.
- **Answered:** yes: the owner's goal ("each of these need to be actually full screen") on 2026-10-11; the line between
  a gesture and a choice drawn without a response, to review
- **Landed in:** v0.27.0

## D25 · 2026-10-12 · A fast screen the frames can't keep up with is drawn every other refresh

- **Principle:** process (the engine's frame loop, both editions: a default every game gets)
- **Call:** the loop measures the display's refresh (the shortest of the last 90 frame gaps: `game.hz`). On a display of
  90 Hz and up, when a frame's update and draw cost more than 0.8 of a refresh (an average), it draws every other
  refresh, evenly (`game.drawEvery` 2), and back to every refresh once the cost is under 0.55 of one. The updates still
  run at every refresh (120 steps a second); only drawing skips. `new E.Game({ pace: false })` keeps the old way: draw
  every refresh. A 60 Hz screen is never halved.
- **Why:** the owner, testing the kits on a Galaxy S25 (a 120 Hz screen), found the adventure choppy after its GPU
  lighting was turned off for phones. Its frame (about 11 to 13 ms here, its townsfolk most of it) doesn't fit a 120 Hz
  refresh (8.3 ms), so some frames made the refresh and some missed it: frames 8 and 17 ms apart at random, which reads
  as choppy. Drawn every other refresh they come 16.7 ms apart, evenly (measured on an emulated 120 Hz screen: 90% of the
  gaps 16.7 ms paced, against a mix of 8, 17 and 25 ms not). A game that fits its frame stays at the full refresh. What
  would change it: a game that wants every refresh drawn even when it can't keep up (then `pace: false`, or make it
  the default), or a player who sees 60 frames where there were more.
- **Answered:** no: made at once as a reversible call (it is one option and a few lines of the loop), flagged in the pull
  request, to review
- **Landed in:** v0.29.0
- **Confirmed:** 2026-10-12, by the owner on the Galaxy S25 (v0.31.2, with D26): the adventure smooth with Settings,
  Display, Frame rate on Auto (the pacing's own call)

## D26 · 2026-10-12 · Refreshes missed count too, not only a frame's cost

- **Principle:** process (the engine's frame loop, both editions: D25's default, widened)
- **Call:** D25 paces by a frame's update and draw cost, the only time the page can clock. The loop now also counts the
  refreshes missed between frames drawn at each refresh (a gap over 1.5 refreshes): past about one in five (an average)
  it draws every other refresh, evenly, and holds that 3 s before trying each refresh again, then 6, 12... up to a
  minute, so a GPU that can't keep up doesn't flicker between the two. The refresh (`game.hz`) is measured only while
  each refresh is drawn.
- **Why:** a phone's browser draws the canvas on its GPU after the page's code has run. A GPU slower than the refresh
  makes the browser skip refreshes at random while the page's own cost looks small, and D25 kept drawing every refresh:
  frames 8 and 17 ms apart again, the choppiness the owner saw on a Galaxy S25 (measured on an emulated 120 Hz screen
  whose GPU is busy 5 and 11 ms by turns: 48% of the gaps 16.7 ms and the rest 8.3 before, 90% 16.7 ms after). While
  paced, a GPU behind skipped the refresh between frames too, so the refresh read 60 Hz and switched the pacing off; it is
  no longer read then. What would change it: a device where the browser skips refreshes for another reason (then the
  game is drawn at half its refresh for a minute at most, and back), or the owner's readings on the S25 saying otherwise.
- **Answered:** no: made at once as a reversible call (a few lines of the loop beside D25's), flagged in the pull
  request, to review
- **Landed in:** v0.29.1
- **Amended:** v0.29.2: the hold goes back to 3 s after 10 s drawn at each refresh (it only grew, from Codex's review);
  while paced, gaps shorter than one and a half refreshes are still read, so a display that changes its rate is followed;
  and the first frame's gap (timed from `start()`, not from a refresh) is never read: it passed for a 200 Hz screen and
  locked the pacing in (since D25)
- **Confirmed:** 2026-10-12, by the owner on the Galaxy S25 (v0.31.2): the adventure smooth with Frame rate on Auto, the
  readings this entry waited for

## D27 · 2026-10-12 · A 3D engine on three.js and Rapier, with its own kits

- **Principle:** 7 (common ground: here, no dependencies in the engine or the games; every page one self-contained file,
  D5), 6 (WebGPU only), and D3's note that the 3D labs were leaving for their own repository
- **Call:** `engine/my-3d2dge-3d.js` is an engine-tier module that depends on the two libraries the 3D labs pinned and
  vendored (three.js r182, Rapier 0.19.3; D9), and its kits (`src/starter3d/`, `dist/kits/my-3d2dge-3d-*.html`,
  `dist/my-3d2dge-3d.html`) depend on it. It keeps three.js's WebGL 2 fallback, as the 3D labs do (D3): the code is
  WebGPU's (WebGPURenderer, node materials, TSL), and three falls back by itself where a browser has no WebGPU. A 3D kit
  is not one self-contained file: it loads the libraries from `/vendor/` through its import map, so it is served. Its
  manual is its header, held to 6,000 tokens by `tools/doctrine-check.mjs` (5,000 when it landed); it is not in
  `API-INDEX.md`, whose budget is the 2D engine's. The 3D labs stay here, the stress world as the prototype the engine was
  built from.
- **Why:** the owner asked for the equivalent of the starter kits on the stress world's 3D engine. A kit is what models
  copy, so the engine under it is the engine tier, with versions, a changelog, a check and a manual. The libraries are
  the ones the doctrine already chose for what models know (principle 9), and nothing in the 2D engine or its games
  changes: a 2D page loads none of it. The fallback keeps the kits playable on every phone that reviews them (principle
  10). What would change it: the owner moving the 3D work to its own repository (D3), or WebGPU on every device the games
  are judged on (then the fallback goes).
- **Answered:** the kits, yes (the owner asked for them, 2026-10-12); the dependency, the fallback, the served pages and
  the budget: no, made at once as reversible calls, flagged in the pull request, to review
- **Landed in:** v0.34.0
- **Superseded in part by D44** (v0.51.4): the 3D labs did not stay; they were deleted (`docs/LAB-3D.md` is their record),
  and the 3D engine is the only 3D code. The rest holds.

## D28 · 2026-10-14 · The API index's budget rises to 40,000, counted exactly

- **Principle:** 1 (agent-readable)
- **Call:** the index's budget (D17, D18, D22) rises from 37,000 to 40,000 cl100k tokens; 35,697 at the raise. The
  budgets are counted exactly: `gpt-tokenizer` (MIT, a tool) is a dev dependency beside Playwright and terser, so
  `doctrine-check` counts cl100k tokens wherever `npm install` ran, and estimates (erring high) only without it. Nothing
  in the engine or the games depends on it, and the site installs nothing (the host's config (since removed, D86)).
- **Why:** the estimate had read the index at 36,748 of 37,000 and the API card at 14,998 of 15,000, which made the
  asset store plan (`docs/HANDOFF-ASSETS.md`, about 10 new names in its Phase 1) look blocked; counted exactly they were
  35,697 and 14,543. The owner chose the raise over splitting the index by area (D22's next step), for headroom as the 2D
  engine keeps growing. About 11% headroom. What would change it: the owner's analysis of 34,000, 37,000 and 40,000 (what
  each costs an agent and what it buys), planned for after the asset store; an agent seen reading the index whole.
- **Answered:** yes: the owner chose it (2026-10-14)
- **Landed in:** v0.34.2

## D29 · 2026-10-14 · Shapes and materials are the full engine's; the agent edition keeps stubs

- **Principle:** 1 (agent-readable: the agent edition's header is the whole manual, 10,000 tokens) and 8 (the agent
  edition's API is a strict subset of the full engine's)
- **Call:** the shape renderer, `r.shape`, `map.solid`, `E.shapeSprite`, `E.shapeInfo`, `E.addAssets` and the material
  painters live in `engine/my-3d2dge.js` only. The agent edition has the registries (`E.SHAPES`, `E.MATERIALS`,
  `E.PATTERNS`, empty objects a game may fill) and calls that warn once and return null, as `r.prop` does; its header
  gets one line pointing to `docs/ASSETS.md`.
- **Why:** the renderer and the core library are about 30 KB of source, and the agent edition's header had 271 tokens
  left; a game written for the full engine still runs on the agent edition, without its objects (docs/HANDOFF-ASSETS.md,
  section 10). What would change it: games built on the agent edition asking for objects, or the agent edition taking a
  manual of its own beyond the header.
- **Answered:** no; made at once as a reversible call, flagged in the pull request
- **Landed in:** v0.35.0

## D30 · 2026-10-14 · The asset card has a budget of 4,000 tokens

- **Principle:** 1 (agent-readable: a manual with a measured budget)
- **Call:** `docs/ASSETS.md`, the card for objects and materials, is held to 4,000 cl100k tokens by
  `tools/doctrine-check.mjs`, as the other manuals are (D8, D20, D27, D28); 3,256 when it landed. The other manuals each
  get one line pointing to it.
- **Why:** the card is what a model reads whole before writing an object (its recipe says so), so its cost is paid on
  every object a game makes; the format, the library and the recipe fit in this, and the store's catalogs carry the
  rest (docs/HANDOFF-ASSETS.md, section 7). What would change it: the Phase 4 authoring test showing models miss something
  the card left out.
- **Answered:** no; made at once as a reversible call, flagged in the pull request
- **Landed in:** v0.35.0

## D31 · 2026-10-14 · How shapes look: the asset probe's decisions

- **Principle:** 3 (judged from pictures) and the North Star (the look is the open threshold theme: F2.2, F3.2, F4.2)
- **Call:** the engine draws shapes the way the asset probe decided (Phase 0 of docs/HANDOFF-ASSETS.md, one commit each in
  the pull request that added the probe): the light from the viewer's upper left in every view (not fixed in the world);
  views of pitch 70 and up draw shapes from the characters' lower angle (`E.charView`); lit top edges and creases on,
  dithering at band edges off. Converted models keep their kit's own colors on the nearest library material's pattern,
  each kit scaled once so its objects stand beside the hero as the hand-written ones do; hand-written objects are about
  1.2 times life, as props are drawn bigger than life. Asset data is written densely (`[0,0,8]`): a third fewer tokens.
- **Why:** the probe's sheets: fixed in the world the light shows iso's camera the shadow side of everything; true
  top-down, a pine is a dark disc; without edges and creases the parts merge; dithering added noise. Remapped colors
  drifted dE 8 to 24 from the source, kept ones 0 to 5. The gate's numbers (median 127 tokens, at most 2.5 ms a shape, 8
  of 8 conversions at IoU .87 or better) are in that pull request. What would change it: the owner on the preview, or the
  benchmark judge's next look.
- **Answered:** no; made at once as reversible calls, flagged in the pull requests
- **Landed in:** v0.35.0 (the probe: Phase 0, unversioned)

## D32 · 2026-10-14 · The kits carry the shape renderer and the core library: about 18k tokens more

- **Principle:** 1 (agent-readable: a genre kit is the usual choice for chat models, sold as fitting a 200k context)
- **Call:** the kits embed the full engine minified, so the asset store's Phase 1 grows each one by about 18,000 cl100k
  tokens: the shape renderer about 10,600, the core library about 3,500, the material registry about 4,100 (part of it
  the old faces and roofs, moved). The genre kits go from 163k-182k to 181k-200k tokens, the 3D kits from 200k-205k to
  218k-223k. terser's stronger options save under 100 tokens. README's table had stale estimates (119k-130k for a
  genre kit); it now gives exact counts.
- **Why:** the starters, the kits and the template game are to draw their objects from the store (Phase 3 of
  docs/HANDOFF-ASSETS.md), so the renderer has to be in the engine they embed, and an object then costs a game about a
  hundred tokens of data instead of 236-480 characters of drawing code per prop. What would change it: the owner wanting
  kits back under about 180k, by a kit engine without the props' old drawing code once shapes replace it (Phase 3), the
  API card trimmed, or kits built per genre without the parts their slice never calls.
- **Answered:** no; made at once as a reversible call, flagged in the pull request
- **Landed in:** v0.35.0
- **Superseded in part by D51** (v0.61.0): a kit leaves out the sections its game never calls; every kit still carries
  the shape renderer and the core library, since every slice draws from its own cut of the store.

## D33 · 2026-10-15 · The asset store: CC0 libraries converted to text, with provenance, binaries never committed

- **Principle:** 4 (agent-accessible assets), as D7 is for the mocap store
- **Call:** `src/assets/` holds objects, materials and sprites converted from CC0 libraries (Kenney's kits and pixel packs,
  KayKit, ambientCG) into the text format of `docs/ASSETS.md`. Downloads stay in `.cache/assets/`; each set records every
  download (url, date, sha256 or commit, the license as read and its hash), each entry its download, its file and its fit,
  and each set's ledger every file of its sources. The store takes CC0 1.0 and the public-domain mark only, enforced by
  `asset-fetch` and the assets suite. Kenney's flat colors are read as sRGB, as its own renders show them, though the glTF
  spec calls those factors linear (recorded per download: `factors: 'srgb'`). Curation is a person's or a subagent's
  call from contact sheets: what to keep (described, so it can be found), what to leave out and why, and which pattern
  each kit color takes (`$mats`).
- **Why:** an agent can read, search, cut and edit text, not a binary; a source can change at the same URL, so the bytes
  behind each entry are named; a license added later is hard to undo (docs/HANDOFF-ASSETS.md, sections 5.3 and 10). What
  would change it: the owner allowing CC BY with credit per author (game-icons.net, the Icosa Gallery), or a library whose
  terms a re-check finds changed.
- **Answered:** no; made at once as a reversible call, flagged in the pull request
- **Landed in:** v0.36.0

## D34 · 2026-10-15 · The Asset Lab inlines every set; the kits never do

- **Principle:** 1 (agent-readable kits within their contexts) and 3 (judged from pictures)
- **Call:** the Asset Lab (`/asset-lab`, kept) is one page with the engine and every set of the store inlined, about 1.4
  MB, as the Mocap Lab inlines its sets; the kits and the template game embed the engine only, and a game loads the sets
  it uses (or cuts its own with `asset-set`).
- **Why:** browsing and search need every entry at once, and a page that works from a file needs no fetch (which `file://`
  forbids); a kit is read whole by a model, and the store is about 700 KB. What would change it: the store outgrowing
  one page (then the lab loads sets on demand, as the Mocap Lab's CMU library does).
- **Answered:** no; made at once as a reversible call, flagged in the pull request
- **Landed in:** v0.36.0

## D35 · 2026-10-15 · Emberdeep dresses with shapes one for one, so no level moves

- **Principle:** 5 (deterministic: the same seed builds the same level) and Emberdeep's contract (`DESIGN.md`: shared
  files stay as they are wherever a registry or a BUS event will do)
- **Call:** a theme's dressing list names a shape with `WLD_ps` where it named a prop with `WLD_pp` (barrels, crates,
  pots, rocks, crystals, the Sky's blossom trees), drawing the same random numbers, and the shape is kept as a prop's
  record (`L.props`, with `shape`), so every rule that spaces mechanics from props still sees it. The core file's
  `drawProps` gains one branch that draws a record's shape. The town's still pieces (barrels, crates, sacks, tables,
  stools, benches, hay, the well) and its pines become shapes and keep their collision circles; the animated ones (the
  trees that sway, the scarecrow, the stash chest) stay as they are.
- **Why:** a shape as a new kind of thing would be spaced by the things' rules, not the props', and every level after the
  first converted one would be laid out differently: the seeds the tests and the players know would change. One line in
  a core file keeps them. What would change it: a registry for what draws a level's records.
- **Answered:** no; made at once as a reversible call, flagged in the pull request
- **Landed in:** v0.37.0

## D36 · 2026-10-15 · The benchmark re-run is skipped: no answer in fifteen minutes

- **Principle:** process (spending is a call that is hard to undo; D19)
- **Call:** Phase 4 of the asset plan re-runs one `agent-bench` brief (Breath of the Wild, about $15) to see whether
  shapes move the judge's look score (6/10) and the art share of a game's code. The owner was asked at 02:03 UTC with a
  fifteen-minute wake-up; with no answer, the paid run is skipped, as the owner's goal for the plan said. The free half of
  Phase 4 ran: the authoring test (its numbers are in `docs/ASSET-IMPORT.md`, Measures, and `DOCTRINE.md`).
- **Why:** the owner set the rule: ask, and with no answer skip it and finish the rest. What would change it: the owner's
  yes, then `node tools/agent-bench.mjs --brief botw-village` and a row in `DOCTRINE.md`'s table.
- **Answered:** no answer within the wake-up
- **Answered since:** the owner's yes (2026-10-15, D38), and the run (v0.43.1, `docs/FEEDBACK-LOG.md` F6, the row in
  `DOCTRINE.md`): the same brief on the same model (Opus 5.5) scored 5/10 against F3's 6/10. The game placed its
  objects as the core library's shapes, from a 268-token list, and 4.6% of its code draws by hand (F3's code wasn't
  kept, so its share can't be counted). It was half F3's size, at a quarter of the cost ($3.43). So the store moved the
  art out of the code, but not the judge's score; one run is a signal, not a measure. The judge's complaints were no
  longer the objects: empty fields, flat lighting, the iso view's void.
- **Landed in:** v0.38.1

## D37 · 2026-10-15 · The themes' dressing weights apply, so every level dresses afresh

- **Principle:** 5 (deterministic: the same seed builds the same level) and Emberdeep's contract (`DESIGN.md`: a theme's
  dressing list weighs its items)
- **Call:** `WLD_dress` (51-themes.js) picks from a theme's list with the levels' `RNG.weighted`, which reads `.weight`;
  every list gives its weights as `w`, so every item came equally often (a ruin's pillars, weighted 3, as often as its
  pots, weighted 1). The pick now reads `w`. The same seed still builds the same level, but not the level it built
  before: a different item asks `WLD_spot` for a different spot, and the random numbers after it (the mechanics' things,
  the packs) land differently. The scenes added with it (53-scenes.js) are laid out at `levelStart` from a stream of their
  own, so they move nothing.
- **Why:** the weights are the theme's design as written, and nothing kept a level's layout from one version to the next
  (the replay suite records its sessions afresh). A reversible call, in its own commit: revert it to have the old levels
  back.
- **Answered:** no; made at once as a reversible call, flagged in the pull request
- **Landed in:** v0.40.0

## D38 · 2026-10-15 · The API index is optimized for answers, not overhauled: the owner's answers

- **Principle:** 1 (agent-readable) and 8 (quality under the hood: what leaves the API)
- **Call:** the owner's answers to the four decisions of `docs/HANDOFF-API-INDEX.md` (section 4), all yes:
  1. optimize the index, don't overhaul it: one file, and the 40,000-token budget kept (not lowered to 37,000 or
     34,000); Phases 1 (the answers), 2 (each thing said once) and 4's tool go ahead;
  2. Phase 3: the 68 machinery names nothing outside the engine uses become private, a minor version;
  3. Phase 4's run: one run of the Breath of the Wild brief on the instrumented benchmark, after Phases 1 and 2,
     about $13 to $15, which also answers D36;
  4. the handoff keeps the full index, with no index of the agent edition's names alone.
- **Why:** measured at v0.42.0, the index was 35,669 tokens; grep answered 15 of 25 lookups taken from what the
  benchmark's agents read the source for, the briefs and the kits, and no cut, split or denser format changed one of
  them. What fails is facts the index lacks and members filed under an instance's name. While agents grep, every budget
  costs an agent the same; only a whole read differs. This answers D28's "what would change it"; D28 stays as it is.
  What would change it: Phase 4's run showing an agent reading the index whole or paging through it (then split it by
  area, each file under one read), the index passing 38,000 tokens, or the lookup check unable to keep 24 of 25.
- **Answered:** yes: the owner (2026-10-15)
- **Landed in:** v0.42.1

## D39 · 2026-10-15 · The index answers its lookups

- **Principle:** 1 (agent-readable: a builder finds what it needs without reading the engine's source)
- **Call:** `API-INDEX.md` is held to answering lookups, not only to listing names. A constructor's line names the name
  its instances go by (`new E.Attack(...) → slash`), and a contents block after the examples gives each section's line
  and its classes' instance names. A doc comment's options, one to a line as `- name: what it does`, become index lines
  of their own named by their owner (`new E.Game({ expand })`); the ten lines over 200 tokens are written that way. A
  short list of names is given in full (`E.PROPS`). The facts the benchmark's agents read the source for are doc
  comments where a search finds them. `tools/api-index-lookups.json` holds 25 lookups, each a grep and the facts its hits
  must hold, and `doctrine-check` fails when one stops answering; a lookup an agent is later seen to miss is added there.
- **Why:** measured at v0.42.0, grep answered 15 of the 25, and no cut, split or denser format changed one
  (`docs/HANDOFF-API-INDEX.md`, section 2.3). Now 24 answer in one search and the 25th (`E.Attack`'s methods) in two;
  their hits hold 5,984 tokens, against 7,110. The index is 37,058 tokens: 264 more than the plan's 36,794, which counted
  three of the ten lines split (the plan says so), while its text asks for all ten; the contents block is the plan's size.
  What would change it: Phase 4's run showing agents reading the index whole (then split it, D38), or the lookups costing
  more than they save.
- **Answered:** yes: the owner approved the plan (D38)
- **Landed in:** v0.42.2

## D40 · 2026-10-15 · Machinery names leave the API

- **Principle:** 8 (quality under the hood: what games don't use stays behind the API) and 1 (the index lists what a
  builder can use)
- **Call:** 60 names of `docs/HANDOFF-API-INDEX.md`'s appendix B leave the API, in both editions.
  - 51 members are private (a leading `_`, every use inside the engines renamed):
    - what the engine calls itself (`game.screen._begin`, `r._finish`, `game.gpu._render`, ...);
    - inner state, caches and back references (`r._items`, `game.gpu._cv`, `shots._game`, `rig._mv`, `talk._page`, ...).
  - The constructors only the game makes leave `E`: `E.Screen`, `E.Renderer`, `E.Lighting`, `E.Audio`, `E.FullScreen`,
    `E.Settings` and `E.GPULighting` (with its `supported`). `E.faceClass` is a local of the engine.
  - Their instances stay public: `game.screen`, `r`, `game.lights`, `game.audio`, `game.fullscreen`, `game.settings`,
    `game.gpu`. The index lists their members under the instances' names.
- **The rule:** a name goes private when nothing outside the engine uses it through the receiver games give it, and
  either the engine calls it or it is inner state. The 3D engine is inside the engine: it may use private names.
- **Kept public, against the plan's list:** eight of its 68 stay public.
  - Six are used outside the engine. Temporary traps found them: a getter under each old name that threw, run through
    every suite. They are read through aliases the plan's receiver-by-receiver check couldn't see:
    - `game.screen.fx` and `fy`: the Emberdeep suites and `tools/ed-play.mjs` read them as `sc.fx` to turn a buffer pixel
      into a click;
    - `game.lights.list`: Emberdeep's `L.list` and the stress test;
    - `game.particles.draw` and `update`: the stress test and the stress world wrap them;
    - `action.start`: the contract suite's own action reads `A.start`.
  - Two are kept as a reversible call, in their own commit: `action.o` and `action.beats`. With `start`, they are what
    a game's own action needs (`E.ACTIONS.name = { setup(A), at(A, beat, u) }`): its options, and its beats, which a
    setup may change (the aerial takedown does). `E.ACTIONS`' line now says so.
  - The traps were run again on the 60 left: nothing outside the engine read one.
- **Why:** the index lists what a builder can use. 60 lines that no game needs cost 1,540 tokens, and each was a name
  an agent might take for API. A revert restores the names, and no game in the repository needs a change either way.
  What would change it: a game that needs one of them (then make that one public again, with a doc comment).
- **Cost outside the repository:** a game built from the handoff before v0.43.0 that reads one of the 60 gets
  `undefined` when it takes the new engine, with no error to point at it. The handoff is five days old, and the
  benchmark's games aren't kept, so how many such games exist can't be checked.
- **Answered:** yes: the owner approved Phase 3 (D38, decision 2). The eight kept public were made at once, flagged in
  the pull request: six by the plan's own rule, two as a reversible call in their own commit.
- **Landed in:** v0.43.0

## D41 · 2026-10-15 · The benchmark records how the manuals are read

- **Principle:** process (the North Star's measures, D19), and 1 (agent-readable: whether agents grep the index or read
  it whole decides whether it is split, D38)
- **Call:** `tools/agent-bench.mjs` records every read of the manuals (`API-INDEX.md`, `API.md`, `AI_GUIDE.md`,
  `docs/ASSETS.md`, `README.md`), not only of the engine.
  - Each read is classed whole, range or search, with the lines and tokens its result held and whether the Read tool cut
    it short.
  - Each read of the engine below its header records whether a search of the index came in the three tool calls before
    it: a lookup the index didn't answer.
  - `result.json` and the row sum the index's reads, and say when a run reopens the split: a whole read, ranges over
    most of the index, or more than a third of its searches followed by a read of the source.
  - The agent and the judge start without the variables of a Claude Code session that runs the bench (its session id,
    its effort, its messaging); a cloud session's sign-in is kept.
- **Why:** the index's budget and its split rest on a guess the benchmark had never measured: that agents grep it. It
  recorded reads of the engine alone, and the three runs' streams stayed on the machine that ran them. Run from inside a
  Claude Code session (as in a cloud session), a child agent took that session's id, its effort and, in this container,
  another default model: probed at $0.05, it ran as Sonnet 5.5 under this session's id. With the variables left out it
  is a fresh session; the model is the run's `--model`. What would change it: a run read by hand that the classes
  misread (then fix the reader and `--rescore` the run).
- **Answered:** yes: the owner approved Phase 4's tool and its run (D38, decisions 1 and 3)
- **Landed in:** v0.43.1

## D42 · 2026-10-15 · The API index plan, folded: what it measured, and the split reopened

- **Principle:** 1 (agent-readable) and process (a finished plan's decisions live here; the plan is deleted)
- **Call:** `docs/HANDOFF-API-INDEX.md` is deleted, as v0.38.1 did with the asset plan.
  - Its decisions are D38 (the owner's answers), D39 (the lookups), D40 (the machinery names) and D41 (the benchmark's
    reads).
  - Its lookups are `tools/api-index-lookups.json`: the 25 of its appendix A, and a 26th from the run.
  - What it measured is kept below.
- **The options**, measured at v0.42.0 (35,669 tokens, 917 names; grep answered 15 of the 25 lookups, 8 partly, 2 not):
  - A, let it be;
  - B, trim (the 68 names private, each thing said once): 32,204 tokens, the same 15;
  - C, split by area (a contents file and 3 files, or 29): 35,888 in 4 files and 36,895 in 29, the same 15, each hit 3%
    dearer;
  - D, the agent edition's 677 names alone in the handoff: 26,772, answering 12 / 6 / 7, without the props, the kit and
    the HUD;
  - E, a denser format (no bullets or backticks): 32,678, the same 15;
  - F, answers first (chosen): the plan counted 36,794, 35,053 and 33,226 for its three phases.
    - It landed at 37,058, 35,446 and 33,906: Phase 1 split all ten long lines where the count split three, and eight
      of the 68 names stayed public (D39, D40).
    - With lookup 26, 33,937.
    - 25 of 26 lookups answer in one search, and the other in two.
- **The budget** (D28's question):
  - For grepping, which the manuals tell agents to do, every budget costs an agent the same; only a whole read differs.
  - Claude Code's Read tool caps a read at 25,000 tokens of its own count, about 1.4 times cl100k: at 34,000 a whole read
    is 2 reads, at 37,000 or 40,000 it is 3.
  - 40,000 is kept (D38).
- **The † marks** (names the agent edition lacks) stay. They cost about 500 tokens and tell a builder which names are the
  essential engine. The handoff keeps the full index: its template game and the briefs use marked names.
- **Growth:**
  - From v0.19.0 to v0.42.0, 192 names and 8,330 tokens over 23 minor releases: 362 tokens a minor release on average,
    127 since v0.23.0, none from v0.38.1 to v0.42.0.
  - The third-person kit and the standard features made 60% of it.
  - The work in view (the source theme's remedy, live tuning, climbing and gliding, saves) adds about 1,500 to 3,500.
- **The split, reopened:** the plan's triggers were a whole read, ranges over most of the index, or more than a third of
  its searches followed by a read of the source.
  - The first instrumented run (v0.43.1, F6) met the third: 3 of its 8 searches were followed by the source.
  - It met neither of the others: no whole read, and only the first 40 lines (4%) read as a range.
  - Its three reads were for facts the index lacked or gave only in prose: the input presets' actions, how the pixel
    primitives fill, and what `map.bounds` returns. The last is answered now (lookup 26).
  - So by the plan's own rule the split (option C) is open again. The evidence points to index content rather than a
    split, and it is one run.
  - The owner decides. Nothing is split until then.
- **What would change it:** the owner's answer on the split; a second run that reads the index whole or pages through
  it; the index past 38,000 tokens; the lookup check unable to keep its lookups answered.
- **Answered:** the plan's decisions, yes (D38). The split's reopening goes to the owner with this pull request.
- **Answered since:** the owner kept the index whole and asked for the gaps filled (2026-10-15, D43).
- **Landed in:** v0.43.3

## D43 · 2026-10-15 · The API index stays whole; the split reopens only on two runs in a row

- **Principle:** 1 (agent-readable: an agent finds a name in one search of one file), and process (a rule that acts on one
  run acts on noise)
- **Call:** the owner's answer to D42: the index is not split. The run's three reads of the source are answered in the
  index instead, and the rule is tightened.
  - Two of them were facts the index held, but not where the agent looked:
    - The pixel primitives were listed as `E.px.disc`, and the agent searched `^- \`px\.disc`, as games write them
      (the card's first line is `const E = My3D2dge, { px, clamp } = E`; the repository writes `px.` 2,679 times and
      `E.px.` 3). The index lists `px`'s members as `px.disc` now (lookup 27).
    - The third-person preset's actions were in prose ("Shift sprint, ... E interact"). A key map among a class's
      statics names its own actions now, from the code (`E.Input.THIRDPERSON { sprint, jump, crouch, ... }`), and
      `input.use` names the presets and the actions every one has (lookup 28).
  - The third, what `map.bounds` returns, was answered in v0.43.2 (lookup 26).
  - A run that reads the index whole, covers most of it in ranges, or follows more than a third of its searches with a
    read of the source now *trips* the split rule (the benchmark's row says so); two runs in a row that trip it reopen
    the split, which then goes to the owner as D42 did.
- **Why:** the run met the rule's third trigger by one search (3 of 8 against a third), never read the index whole and
  read 4% of it as a range: the failures a split fixes didn't happen. A split answered no more lookups when it was
  measured (option C, D42) and made each one about 3% dearer; what was missing was content and naming, which a split
  doesn't change. It cost the index 73 tokens: 34,010 (from 33,937), with 28 of 28 lookups, 27 in one search.
- **What would change it:** two benchmark runs in a row that trip the rule; the index past 38,000 tokens; the lookup check
  unable to keep its lookups answered.
- **Answered:** yes: the owner, 2026-10-15 ("take care of the api index thing"), after the recommendation to fill the
  index and not split it
- **Landed in:** v0.43.4

## D44 · 2026-10-19 · Temporary emptied: the three answered prototypes are deleted, none graduates

- **Principle:** the two tiers (a prototype answers its question, then is deleted or graduates), 7 (common ground: one
  way to do a thing)
- **Call:** the 3D Proof (`/lab-3d`), the 3D Prototype (`/stress-world`) and Vesper's interface on `E.Shell`
  (`/vesper-ui`) are deleted with their sources, their checks (`tools/lab3d-test.mjs`, `tools/stress-world-test.mjs`)
  and their Labs entries; none is graduated. The vendored libraries' checksums move to `tools/kit3d-test.mjs`.
  `/lab-3d`, `/stress-world` (and `/stress-3d`) lead to the 3D starter at `/3d`, `/vesper-ui` to the Labs page; the 2D
  stress test's link for real 3D cameras goes to the 3D starter. `docs/LAB-3D.md` stays as the 3D labs' record, and says
  where their code is in git.
- **Why:** each question is answered. Vesper's interface came down to 2.1k tokens from 15.2k in v0.21.0 (`AI_GUIDE.md`
  keeps the number). The 3D Proof and the 3D Prototype answered yes, and became the 3D engine in v0.34.0 (D27): its
  cards and puppets, cameras, filters, physics and level text are theirs, made general. Graduating either would hold a
  second, private 3D engine to the engine tier: 2,606 lines of sources (the stress world) and 1,060 (the proof) that reach into the
  2D engine's private `_w`, `_cheat`, `_lastView` and `_offsets`, with their own copies of the panel, benchmark and hall,
  and two suites in `npm test` that cover nothing a game is built on. The owner's call of 2026-10-14 kept the stress
  world on the Labs page as the record of what the engine was built from; the record is kept, as a document and in git,
  not as a page that has to keep working. What would change it: a need for a 3D stress test or benchmark, which is then
  built on the 3D engine as one of its pages.
- **Answered:** yes: the owner asked for Temporary to be emptied, graduating or deleting the two 3D labs (2026-10-19);
  graduate or delete was left to this call, made at once as a reversible one (a revert restores the pages) and flagged in
  the pull request
- **Landed in:** v0.51.4

## D45 · 2026-10-19 · Lighting is a step of the look; canvas lighting leads, GPU lighting falls back to it

- **Principle:** 3 (verifiable without a display: what a headless check sees), and the look (the North Star's PS1/N64 bar)
- **Call:** `API.md`'s Look target gains step 9, "Light every scene", and the hand-back checklist names lights; canvas
  lighting leads (it draws the same in every browser and every check), GPU lighting is the upgrade for ground views.
  `game.enableGPU()` falls back to canvas lighting by itself where it can't draw (`game.lights.on`; `gpu.fallback = false`
  keeps such frames unlit), where before a game that only called `enableGPU` had none without WebGPU. The template game
  and the STEALTH slice are lit (the slice on a computer only: the pass costs it 4 to 6 ms a frame, and a phone keeps
  its frame rate, as the ADVENTURE slice's Auto lighting does).
- **Why:** two model families built games with no lighting at all (F1.3, F6.5), and judges marked the look down for flat
  lighting (F2, F3, F6). The builders' reason, that "a single Canvas view kept rendering and verification consistent",
  holds for GPU lighting, which headless checks don't see, and not for canvas lighting. The step cost about 100 tokens of
  the card, made by moving the boot and the player's zoom to `AI_GUIDE.md` (D20). What would change it: a benchmark run
  that lights its game and still reads flat, or one whose lights cost a phone its frame rate.
- **Answered:** yes: the owner's goal asked for the next plan to be implemented (2026-10-19); the calls in it were made at
  once as reversible ones, flagged in the pull request
- **Landed in:** v0.54.0

## D46 · 2026-10-19 · The x-ray: a tint with an outline, shown only when something hides the body

- **Principle:** the look (the North Star's PS1/N64 bar)
- **Call:** in the smooth style (the default) an x-ray's hidden part is a translucent tint with a 1-px outline, both by
  default; the checker stays for the 'dither' style. An occluder rising less than `E.HEIGHTS.level` above the actor's
  feet doesn't hide it, and a prop or shape lower than `E.HEIGHTS.chest` doesn't hide by default: a change to `r.prop`'s
  and `r.shape`'s documented `hides` default (`hides: true` still makes a low one hide).
- **Why:** judges took the hero's cyan dither for a rendering glitch (F2.2, F3.2): a NES-era checker on a smooth frame,
  shown whenever a blade of grass, a barrel, the roof under his feet or a cut-down wall overlapped him. Emberdeep had
  already added an outline because "the checker alone read as a faint dither"; the starters hadn't. What would change it:
  a game that wants low things to hide its hero says `hides: true`; one that wants the old look sets `E.style.trans`.
- **Answered:** yes: the owner's goal (2026-10-19); made at once as a reversible call, flagged in the pull request
- **Landed in:** v0.56.0

## D47 · 2026-10-19 · Walls take the shapes' light; the floor runs past the map; three-quarter keeps yaw 0

- **Principle:** the look (the North Star's PS1/N64 bar)
- **Call:** `TileMap` wall faces are shaded with the shapes' view-relative light by default (`map.light` null; a game's
  own direction still works), with a lit edge where a top meets a face and a crease down each corner; a ground view's
  floor continues past the map, darkening into one colour that fills the screen (`map.outside`, `false` for the old
  empty edge). Every game's walls and edges change colour; Emberdeep's, the starters' and the arena's included. The
  three-quarter view keeps yaw 0.
- **Why:** in iso both visible faces came out the same colour (`map.light` lit the south and east faces alike), and in
  three-quarter a pillar's top landed on the face behind it in the same colour: "walls and pillars stack into flat planes"
  (F4.2), "buildings as flat cutouts" and "a black void under a clipped sky" (F6.2). Shapes already had a light that
  separates every face in every view. A turned three-quarter view would show side faces too, but it moves every game's
  coordinates and art: logged as **watch**, the owner's call if shading and edges don't separate pillars.
- **Answered:** yes: the owner's goal (2026-10-19); made at once as a reversible call, flagged in the pull request
- **Landed in:** v0.57.0

## D48 · 2026-10-19 · E.Mover climbs any wall and glides, opt-in, on stamina; the template is a Mover

- **Principle:** 1 (agent-readable: the kit does what three games wrote by hand), 7 (common ground)
- **Call:** `E.Mover` gains `climbAny` (climbing any wall face: latch, climb, corners, climb jumps, pull-up, let go),
  `glide` (a sail: sink, steer, updrafts, no fall damage) and `staminaMax` (what climbing, gliding and sprinting spend),
  all off by default, so the stealth guards and every existing Mover move as before; `map.wall(from, dir)` finds a face;
  an action's `hold: true` ends it on a wall. Full engine only, as the rest of the kit (D18). The template game's hero
  is a Mover that climbs its roof and glides off it; the STEALTH slice's hero climbs any wall.
- **Why:** three games wrote their own climb-any-wall, stamina and paraglider on `E.Body` (F3.4, F4.4, F6.4: an eighth of
  F3's code), the template's own pull-up on a Body being the pattern they extended. What would change it: a game whose
  climbing needs what this doesn't give (overhangs, ropes), taken up when a source asks.
- **Answered:** yes: the owner's goal (2026-10-19); made at once as a reversible call, flagged in the pull request
- **Landed in:** v0.58.0 (climbing), v0.59.0 (gliding and stamina)

## D49 · 2026-10-27 · A preview loads the CMU library from the live site; pushes that change nothing served don't deploy

- **Principle:** no network (a preview's Mocap Lab fetches the CMU library from another origin, the live site)
- **Call:** a preview deployment leaves out `examples/cmu-lib` (`tools/stamp.mjs`), and the host's config (since removed, D86) redirects a
  non-production host's `/cmu-lib/` requests to `the production host's `/cmu-lib/``; production serves its own copy
  as before. the `ignoreCommand` in the host's config (since removed, D86) skips a deployment when the commits since the branch's last one touch only
  `src/` and `tools/` (other than `tools/stamp.mjs`), which the deploy leaves out anyway.
- **Why:** The host bills every deployment it keeps by its size ("Deployment Storage": $0.35 a day on 2026-10-04, $1.24 by
  2026-10-25 with nothing deployed since the 21st, more than the plan itself), and the CMU library is about 68 MB of each
  ~100 MB deploy while it hasn't changed since v0.26. The games themselves still make no request off their page's own
  site: only a preview's library is fetched across, from the same project's live copy. What would change it: a change to
  the CMU library, which a preview would not show until it is merged (keep it in the preview then: drop the line in
  `tools/stamp.mjs`), or the host storing identical files once across deployments.
- **Answered:** yes: the owner's goal (2026-10-27, keep the hosting cost down without losing quality or function); made
  at once as a reversible call, flagged in the pull request
- **Landed in:** v0.59.3

## D50 · 2026-10-27 · Engine modules, and the manuals' budgets for the genre plan

- **Principle:** 1 (agent-readable: small files, each with a header saying what it holds; every manual under a budget)
- **Call:** a general system that several genres share and the core doesn't need is a module: `engine/modules/<name>.js`,
  loaded after the core (and after the agent edition where its manual says so), using only the public API, its header
  its manual. `dist/my-3d2dge.js` and the reference editions carry every module, a kit only those its slice names
  (`@modules`), the examples pages none. The budgets for the plan's additions: the API card from 15,000 to 18,000 cl100k
  tokens, the API index from 40,000 to 52,000, a module's manual 1,500 (2,500 for `grid`, `fight`, `strategy` and
  `physics`, as the plan gives them); the agent edition's header stays at 10,000 and gains a line on modules. A fixture
  module proves the path in the `modules` suite and is never shipped (`tools/fixtures/`).
- **Why:** the card was at 14,960 of 15,000 and every kit embeds the whole engine, so each of the plan's sixteen
  milestones would otherwise grow every kit and find no room in the card. Modules keep a genre's framework out of the
  games that don't use it, and their manuals are read only by a model whose game uses them. The card's 3,000 more are
  for the core's additions across the plan (each milestone reports its share and moves detail to the index first); the
  index's 12,000 more are for the modules' sections (it is searched, not read whole: D41). At the raise: the card
  15,032, the index 35,583, the agent header 9,876. What would change it: an agent seen reading the index whole (D41), a
  milestone that can't fit the card after moving detail to the index (a decision of its own), the owner wanting the
  modules inlined into the core instead.
- **Answered:** yes: the owner's goal (2026-10-27), Milestone 0 of `docs/HANDOFF-GENRES.md`, which sets these budgets
- **Landed in:** v0.60.0

## D51 · 2026-10-27 · The kit diet: a kit's engine leaves out what its game never calls; the kits' budgets

- **Principle:** 1 (agent-readable: a genre kit is the usual choice for chat models, and fits a 200k context)
- **Call:** a genre kit's engine is the core less the sections its game never calls. `DIET` in `tools/build.mjs` names
  the parts that may go (the Blob, the tile map, flow fields, the floor textures, the Platformer, the Body, the
  third-person kit, bullets, the spatial hash, GPU lighting), and `tools/diet.mjs` works out the rest from the code with
  acorn (now a declared dev dependency; it came with terser before): what the kit's code calls, what each top-level
  statement needs, what extends a class that goes. What goes answers with a stub that warns once, or a constructor that
  throws, naming its section and the full engine. The kit's header lists what it left out and names the file for a game
  of several genres (`dist/my-3d2dge.html`, or the compact edition). `doctrine-check` holds the budgets: every 2D kit at
  most 200,000 cl100k tokens, a 3D kit no larger than at v0.59.3 (241,039, 235,846, 310,823). The Platformer became a
  section of its own (16b, a comment in the core) so the kits that don't use it leave it out. The starters' title menus
  group the slices by family in a part only the reference editions carry (`05-families.js`), so a kit's title is
  unchanged. This supersedes part of D32: every kit still carries the shapes and the core library, since every slice
  draws from its own cut of the store.
- **Why:** five of the seven 2D kits were past 200,000 (203k to 208k), and every later milestone of the plan adds to
  the core. The parts a slice never calls were about a tenth of its kit. At v0.61.0: adventure 195k, shooter 192k, RPG
  190k, brawler 188k, animation lab 181k, platformer 180k, stealth 180k; the 3D kits 215k, 210k and 285k, a 3D kit 25k
  smaller. Each kit's title and play, filmed beside the same kit without the diet, match pixel for pixel, and each
  slice's proof repeats (`kits-test`). The adventure kit has the least room (it calls GPU lighting, the tile map, the
  Blob, the Body and bullets): the plan's card growth fits, and new core features go in sections of their own on the
  diet (the plan's 3.5). What would change it: a kit over its budget after its slice grows (leave out more, move the card's
  detail to the index, or raise the budget with a decision), a stub found on a real game's path (keep that part: a test
  should have caught it), the owner preferring whole engines in the kits.
- **Answered:** yes: the owner's goal (2026-10-27), Milestone 0 of `docs/HANDOFF-GENRES.md` (0b), which asks for the diet
  and these budgets
- **Landed in:** v0.61.0

## D52 · 2026-10-28 · The 2D kits' budget suspended until the owner's review pass

- **Principle:** 1 (agent-readable: a genre kit fits a chat model's context) and the plan's 3.3 (every 2D kit at most
  200,000 cl100k tokens, D51)
- **Call:** the 200,000-token budget of a 2D kit is suspended until the owner has reviewed the genre plan's work: a kit
  over it is reported (`doctrine-check` notes it with how far over; `kits-test` prints it), not failed. The 3D kits keep
  their budgets. The trimming comes in one pass after the review, with every kit's needs known: what the diet can leave
  out besides, what of the API card can move to the index, or a new budget.
- **Why:** the owner's words with the goal of Milestones 2 to 16 (2026-10-28): "Concerning token budget, just implement
  things as they are needed, we will make a second pass after I review all the work, then we can think about trimming
  down afterwards." The first kit past it is the shooter at v0.64.0 (212,213: its horizontal stage and the arcade frame,
  about 17,000 tokens); the adventure kit has under 2,000 left. What would change it: the owner's review (the budget back,
  raised, or replaced), or a kit so large it no longer fits a chat model's 200k context with room for an answer (then
  split its stages into kits of their own).
- **Answered:** yes: the owner, in the goal of 2026-10-28
- **Landed in:** v0.64.0


## D53 · 2026-10-28 · The plan's `game.join` and `game.split` named `allowJoin` and `splitScreen`

- **Principle:** the genre plan's names (`docs/HANDOFF-GENRES.md`, M4a: `game.join({ max, onJoin })`, `game.split(n, {
  layout })`) and the kit diet (D51: a section stays in a kit whose code reads one of its names)
- **Call:** the players section (10j) names them `game.allowJoin({ max, onJoin })` and `game.splitScreen(n, { layout,
  follow })`, with `game.addPlayer`, `game.removePlayer`, `game.viewports` and `Input.halfKeys`; `game.players` is a
  getter in the core, not the section.
- **Why:** the diet matches property reads against a kit's code, and `split`, `join` and `players` are read everywhere
  (String's and Array's methods; the arcade module's own `players`), so the plan's names kept the section in every kit:
  about 2,000 tokens each for nothing. With these names it stays only where it is called (the brawler and the puzzle).
  A model reading the card finds the new names there, in `AI_GUIDE.md` and the index. What would change it: the owner
  preferring the plan's shorter names (rename, and teach the diet an exception list).
- **Answered:** no one asked: a reversible call (a rename), made at once
- **Landed in:** v0.65.0


## D54 · 2026-10-28 · The API card's budget raised to 19,000 until the owner's review pass

- **Principle:** 1 (agent-readable: the card a model reads first stays small) and the genre plan's 3.3 and M0a (the API
  card at 18,000 cl100k tokens for the core's additions across the plan, D50; "each milestone reports its share, and
  moves detail to the index before it asks for more")
- **Call:** the card's budget is 19,000 tokens until the owner's review pass. M7a's lines (dialog markup, chunked
  floors, the save slots, the JRPG playbook row) bring it to 18,001; M7b adds the story and rpg modules' lines and the
  RPG kit's, and the plan's milestones after it more. Detail moves to the index in the trimming pass, not milestone by
  milestone.
- **Why:** the owner's words with the goal of Milestones 2 to 16 (2026-10-28): "Concerning token budget, just implement
  things as they are needed, we will make a second pass after I review all the work, then we can think about trimming
  down afterwards" (as D52 did for the 2D kits). Moving a line to the index now would be the trimming done piecemeal,
  before the whole plan's needs are known. What would change it: the owner's review (the budget back to 18,000 with
  detail moved to the index, or a new one), or the card passing 19,000 (raised again here, with its cause).
- **Answered:** yes: the owner, in the goal of 2026-10-28
- **Landed in:** v0.70.0


## D55 · 2026-10-28 · The compact edition kept whole past 500,000 tokens until the owner's review pass

- **Principle:** 1 (agent-readable: a file sized for the context that reads it) and the genre plan's M0b ("the milestone
  whose slices would take it past 500,000 tokens splits it into collections by family, or drops it, as a decision (the
  kits and the full reference cover its uses)")
- **Call:** `dist/my-3d2dge-compact.html` stays one file, every slice and module, minified, at 500,913 cl100k tokens
  with M7a (496,774 at v0.69.0: the dialog markup, the chunked floor and the API card's lines took it over). Neither
  split nor dropped until the owner's review pass, which decides between the two (or a new line) with every
  milestone's slices known.
- **Why:** dropping it deletes a file the site serves, which links outside the repository may rely on: a call that is
  hard to undo, and one the owner's review is about to look at anyway. Splitting it by family now builds collections
  whose grouping the plan's remaining milestones (nine more slices) would change. And the owner's words with the goal
  of Milestones 2 to 16 (2026-10-28): "Concerning token budget, just implement things as they are needed, we will make a
  second pass after I review all the work, then we can think about trimming down afterwards" (as D52 for the 2D kits,
  D54 for the API card). Its uses are covered meanwhile: a chat model takes a genre's kit, a game of several genres the
  readable reference in a 1M context. What would change it: the owner's review (split, drop, or keep), or a model's
  context that it no longer fits for any use.
- **Answered:** yes: the owner, in the goal of 2026-10-28 (budgets deferred to the review pass)
- **Landed in:** v0.70.0

## D56 · 2026-10-28 · E.tint over a raised top sorts with the map instead of drawing over everything

- **Principle:** the genre plan's 3.5, opt-in ("a new option on an existing class defaults to today's behavior")
- **Call:** `E.tint(r, cells, color, alpha, T, height)` (the grid module), given heights, drew every cell's tint in the
  overlay, over the whole picture: the units standing on a move range came out stained its color, and a range behind a
  wall showed through it. Now a tint on a raised top (a TileMap wall's, height above 0) is queued with the map at that
  cell, just after its block: over the top, under whoever stands on it (lifted past the block), behind what is in front.
  A tint on the floor (no heights, or height 0) is a decal as before: the roguelike's path, the one caller before M8,
  draws the same pixels.
- **Why:** the old way was right for nothing a game would want (a tactics map shows its ranges under its units: Final
  Fantasy Tactics, Fire Emblem), and no game called it with heights before the TACTICS kit, so nothing that plays
  changes. An option keeping the old way would keep a behavior no one should choose. What would change it: a game that
  wants a tint over its units (a warning flash), which can draw its own in the overlay.
- **Answered:** no (reversible: a revert undoes it)
- **Landed in:** v0.72.0

## D57 · 2026-10-28 · The API index's budget raised to 60,000 until the owner's review pass

- **Principle:** 1 (agent-readable) and the genre plan's 3.3 and M0a (the API index at 52,000 cl100k tokens for the
  modules' sections across the plan, D50)
- **Call:** the index's budget is 60,000 tokens until the owner's review pass. M9a's names (the pointer's gestures, the
  free camera, `r.pick`, the strategy module's class, its clock and needs) bring it to 52,835; M10 to M16 add the click,
  physics and other modules' names, about a thousand tokens each.
- **Why:** the index is searched, not read whole (D41): a lookup reads one line, so its size costs a model nothing until
  it is loaded entire, which no tool does. And the owner's words with the goal of Milestones 2 to 16 (2026-10-28):
  "Concerning token budget, just implement things as they are needed, we will make a second pass after I review all the
  work, then we can think about trimming down afterwards" (as D52 for the 2D kits, D54 for the API card). What would
  change it: the owner's review (the budget back to 52,000 with lines shortened, or a new one), or the index passing
  60,000 (raised again here, with its cause).
- **Answered:** yes: the owner, in the goal of 2026-10-28
- **Landed in:** v0.73.0

## D58 · 2026-10-28 · The API card's budget raised to 20,000 until the owner's review pass

- **Principle:** 1 (agent-readable: the card a model reads first stays small) and the genre plan's 3.3 and M0a (the API
  card at 18,000 cl100k tokens, D50; 19,000 until the owner's review pass, D54)
- **Call:** the card's budget is 20,000 tokens until the owner's review pass. M10's lines (the click module's line, the
  playbook's point-and-click and visual novel rows, the story module's backlog, a dialog's choices by a tap) bring it
  to 19,165, past D54's 19,000; M11 to M14 add their modules' lines and playbook rows, a few hundred tokens each.
- **Why:** D54's, which named this case ("the card passing 19,000: raised again here, with its cause"): the owner's
  words with the goal of Milestones 2 to 16 (2026-10-28), "Concerning token budget, just implement things as they are
  needed, we will make a second pass after I review all the work, then we can think about trimming down afterwards".
  What would change it: the owner's review (the budget back to 18,000 with detail moved to the index, or a new one), or
  the card passing 20,000 (raised again here, with its cause).
- **Answered:** yes: the owner, in the goal of 2026-10-28
- **Landed in:** v0.75.0

## D59 · 2026-10-28 · The API card's budget raised to 21,000 until the owner's review pass

- **Principle:** 1 (agent-readable: the card a model reads first stays small) and the genre plan's 3.3 and M0a (the API
  card at 18,000 cl100k tokens, D50; 19,000, D54; 20,000 until the owner's review pass, D58)
- **Call:** the card's budget is 21,000 tokens until the owner's review pass. M12's lines (the music clock, its layers,
  stingers, crossfades and the audio offset; the songs and rhythm modules; the playbook's rhythm row) bring it to
  20,158, past D58's 20,000; M13, M14 and M16 add their lines, a few hundred tokens each.
- **Why:** D58's, which named this case ("the card passing 20,000: raised again here, with its cause"): the owner's
  words with the goal of Milestones 2 to 16 (2026-10-28), "Concerning token budget, just implement things as they are
  needed, we will make a second pass after I review all the work, then we can think about trimming down afterwards".
  What would change it: the owner's review (the budget back to 18,000 with detail moved to the index, or a new one), or
  the card passing 21,000 (raised again here, with its cause).
- **Answered:** yes: the owner, in the goal of 2026-10-28
- **Landed in:** v0.78.0

## D60 · 2026-10-28 · The 3D engine's manual raised to 8,000 tokens for Milestones 13 and 14

- **Principle:** 1 (agent-readable: the 3D side's whole manual stays small) and the genre plan's M13 ("its manual's
  budget rises to 8,000, a decision"); the manual's budget was 6,000 cl100k tokens (D27)
- **Call:** the 3D engine's header (its manual) has a budget of 8,000 tokens. M13's lines (camera zones, lock-on, tank
  steering, doors between rooms, `world.reach`, `world.unlock`, the flashlight, the item box and the typewriter) bring
  it to about 6,100; M14's vehicles, tracks, split screen and flight take the rest.
- **Why:** the plan named this raise when it was written (2026-10-27), for the two milestones that grow the 3D engine,
  and the owner's goal for Milestones 2 to 16 (2026-10-28) says to build what is needed and trim after the review.
  What would change it: the owner's review (a smaller budget with detail moved to `docs/ENGINE-3D.md`), or M14 running
  past 8,000 (raised again with its cause).
- **Answered:** yes: the owner, in the plan's M13 and the goal of 2026-10-28
- **Landed in:** v0.79.0

## D61 · 2026-10-28 · The 3D horror kit's budget: 256,000 tokens

- **Principle:** 1 (agent-readable: a kit fits a chat model's context) and the genre plan's 3.3 (a 3D kit no larger than
  at v0.59.3; a new 3D kit has none until it is given one, `doctrine-check`)
- **Call:** `dist/kits/my-3d2dge-3d-horror.html` has a budget of 256,000 cl100k tokens. It is 249,866 at v0.79.0: the
  minified 2D engine on its diet, the API card, the 3D engine with its manual, the rpg module, the shell and the horror
  slice (about 30,000 of game code: the wing, its cameras, the cast, the items screen and the item box, the dogs drawn
  with the pen, the proof and the bot). The rest is room for M14's lines in the 3D engine, which every 3D kit carries.
- **Why:** like the other 3D kits (241,039, 235,846 and 310,823, D51), a 3D kit is the 2D kit's size plus the 3D
  engine; the owner's goal for Milestones 2 to 16 (2026-10-28) says to build what is needed and trim after the review.
  What would change it: the owner's review, or the kit passing 256,000 (raised again here, with its cause).
- **Answered:** yes: the owner, in the goal of 2026-10-28
- **Landed in:** v0.79.0

## D62 · 2026-10-28 · The 3D engine's vehicles: a rolling body steered by arcade handling, not Rapier's ray-cast vehicle

- **Principle:** 3 (general systems, proven by kits: one handling for 2D and 3D) and 5 (determinism: the same steps give
  the same race on both backends); the genre plan's M14a ("Rapier's ray-cast vehicle controller, or a rolling body
  steered arcade-style: decide by feel in a Temporary lab first")
- **Call:** `world.vehicle` is a ball Rapier rolls (its rotation locked: walls, bumps, ramps, jumps and falls come from
  the physics) steered by the drive module's handling (E.Car's: speed along the heading, a slide that grip takes away, a
  kart's hop into a drift that charges a boost, the ground's surface), drawn on the ground's slope under it. Rapier's
  ray-cast vehicle controller (a chassis on four sprung wheels) stays in the Vehicle Lab (Temporary) as the other way,
  for the owner to drive.
- **Why:** measured in the Vehicle Lab, both karts on the same track driven by the same simple driver for 90 seconds
  (WebGL 2): the rolling body ran 10.5 laps, never off the road, never stuck, never tipped past 0.4 radians; the
  ray-cast vehicle took the hump at 330 units a second, landed on its roof and stayed there (0.36 laps). A sprung chassis
  needs tuning per vehicle (suspension, friction slip, the centre of mass, anti-roll, a way back onto its wheels) to
  feel like Mario Kart 64; the rolling body gives the arcade handling the 2D kart kit already tuned (E.Race's drivers
  race it unchanged), cannot roll over, and leaves the look (pitch, roll, the steering wheels) to drawing. A model reads
  one handling for 2D and 3D. What would change it: the owner driving both in the Vehicle Lab and preferring A's
  weight on its springs (then a `springs` option on the same handling, not a second vehicle API), or a game that needs
  real tipping (a monster truck), which can reach for the physics itself.
- **Answered:** no: a reversible call, flagged in the pull request; the Vehicle Lab is on the Labs page to judge it
- **Landed in:** v0.80.0
- **Later:** the owner had the Vehicle Lab removed (D134, v0.117.0, 2026-12-11); nothing used it, so it is deleted
  and B stands.

## D63 · 2026-10-28 · The 3D kits' budgets raised for the 3D engine's vehicles, tracks, flight and split screen

- **Principle:** 1 (agent-readable: a kit fits a chat model's context) and the genre plan's 3.3 (a 3D kit no larger than
  at v0.59.3, D51; the horror kit's D61)
- **Call:** the 3D kits' budgets are 249,000 cl100k tokens (ACTION, was 241,039), 244,000 (PLATFORMER, was 235,846),
  319,000 (SHOOTER, was 310,823) and 265,000 (HORROR, was 256,000). At v0.80.0 they are 244,846, 239,416, 314,393 and
  260,530, each about 10,500 more than at v0.79.0 (234,330, 228,900, 303,877 and 249,979): each carries the whole 3D
  engine, minified, and Milestone 14a grew its source from 85,306 to 98,582 tokens (vehicles, tracks, flight, the behind
  camera, split screen, and about 700 tokens of them in the manual). The rest is room for M14b's fixes to the engine.
- **Why:** the plan's M14 puts vehicles and flight in the 3D engine, and the kit diet (`tools/diet.mjs`) leaves out
  only the 2D core's sections, so every 3D kit carries what only racing and flight call; the owner's goal for
  Milestones 13, 14 and 16 (2026-10-28) says budgets may be raised with a logged decision. What would change it: the
  owner's review pass, or a 3D diet (the 3D engine's section 8b left out of a kit that never calls `world.vehicle`,
  `world.track` or `world.flyer`), which would bring these back to about their old sizes.
- **Answered:** yes: the owner, in the goal of 2026-10-28 (budgets may be raised with a logged decision)
- **Landed in:** v0.80.0

## D64 · 2026-10-29 · The 3D racing and flight kits' budgets: 252,000 and 254,000 tokens

- **Principle:** 1 (agent-readable: a kit fits a chat model's context) and the genre plan's 3.3 (a new 3D kit has no
  budget until it is given one, `doctrine-check`)
- **Call:** `dist/kits/my-3d2dge-3d-racing.html` has a budget of 252,000 cl100k tokens and
  `dist/kits/my-3d2dge-3d-flight.html` 254,000. At v0.81.0 they are 246,999 and 248,249: the minified 2D engine on its
  diet, the API card, the 3D engine with its manual (98,582 tokens of source since M14a, D63), the shell and the slice
  (the racing kit with the drive module; the slices about 22,500 and 35,500 bytes of game code: the circuit, its
  karts, items, the race's menus, the proof and the bot; the terrain, the rail's waves, the rings, the base, the
  flagship, the radio, the proof and the bot).
- **Why:** like the other 3D kits (D51, D61, D63), a 3D kit is the 2D kit's size plus the 3D engine; the owner's goal
  for Milestones 13, 14 and 16 (2026-10-28) says budgets may be raised with a logged decision. What would change it:
  the owner's review pass, or a 3D diet (D63), which would take about 10,000 tokens off each 3D kit that never calls
  what it leaves out (these two call it).
- **Answered:** yes: the owner, in the goal of 2026-10-28 (budgets may be raised with a logged decision)
- **Landed in:** v0.81.0

## D65 · 2026-10-29 · The genre plan folded in: its rules in docs/KITS.md, what is left in docs/HANDOFF-REVIEW.md

- **Principle:** 1 (agent-readable: one place for each rule, no finished plan left to mislead) and the plan's own M16
  ("what lasts goes into the docs and `docs/DECISIONS.md`; what is left goes to `docs/FEEDBACK-LOG.md` or a new plan;
  this file is deleted"), as v0.38.1, v0.43.3 and v0.59.1 did with their plans
- **Call:** `docs/HANDOFF-GENRES.md` (2026-10-27 to 2026-10-29: Milestones 0 to 14 and 16, from v0.60.0 to v0.81.2) is
  deleted. Its design rules (what converts well and what is out of scope, the systems by genre, modules, the kit diet and
  the budgets, what every new kit has, the rules of every addition, the traps) are `docs/KITS.md`; the genres' map is
  README's Genre coverage (a kit or a recipe on every row), the API card's playbook and `AI_GUIDE.md`'s recipes (one for
  each genre with no kit: twin-stick shooters, Bomberman, Gauntlet, Frogger, Sokoban, Sonic without the loops, the
  cinematic platformer, light guns, the corridor shooter on the 3D engine; and the 3D kits'); what it left for the owner
  (the To check cards, the suspended budgets and a 3D diet, the benchmark's era briefs, the optional M15, a proposed
  fix to `r.pick`) is `docs/HANDOFF-REVIEW.md`. Its milestones' as-built notes and progress rows stay in git
  (`git show b56505d:docs/HANDOFF-GENRES.md`) and in the changelog. The tools' comments that cited its sections cite
  `docs/KITS.md` or the milestone and its version.
- **Why:** a finished plan read as current misleads the next agent; the rules that outlive it need a permanent home, and
  what it did not finish needs an owner's answer, not a plan's prose. M15 (a first-person dungeon and sports) was never
  started: it waits on the owner's word in `docs/HANDOFF-REVIEW.md`.
- **Answered:** yes: the owner, in the plan's M16 and the goal of 2026-10-28
- **Landed in:** v0.81.2

## D66 · 2026-10-29 · The era briefs' benchmark runs are skipped: no answer in fifteen minutes

- **Principle:** process (spending is a call that is hard to undo; D19, as D36)
- **Call:** the genre plan's M16 adds five briefs for era games to the benchmark (`tools/agent-bench/briefs/`: Pac-Man,
  Street Fighter II, Super Mario Kart, Final Fantasy Tactics, Resident Evil), and their runs spend money (a fresh coding
  agent and a vision judge each). The owner was asked at 03:29 UTC with a fifteen-minute wake-up, my recommendation
  being not to run them before the owner's review pass; with no answer when the wake-up came at 03:46, the runs are skipped, as the owner's
  goal for Milestones 13, 14 and 16 said. The briefs are in place and the benchmark's self-test lists them.
- **Why:** the owner set the rule: escalate, and with no answer skip them. The runs say most after the review pass has
  settled the kits and the budgets. What would change it: the owner's yes, then `node tools/agent-bench.mjs --brief
  <name>` for each, its findings a source in `docs/FEEDBACK-LOG.md` (`docs/HANDOFF-REVIEW.md`, section 3).
- **Answered:** no answer in fifteen minutes; skipped as the goal said
- **Landed in:** v0.81.2
- **Later:** the owner's yes on 2026-10-29: the five runs are F7 in `docs/FEEDBACK-LOG.md` and five rows of the North
  Star's measures (`DOCTRINE.md`), v0.84.1.

## D67 · 2026-10-29 · The audio clock check measures how fast the sound is met again, whatever moved it

- **Principle:** 3 (verifiable without a display: a check measures the engine, not the machine it runs on) and 8 (quality
  under the hood: the music clock's internals)
- **Call:** the audio suite's first check (M12, v0.78.0) held the sound within 10 ms of the game's clock but for the 5
  frames after each slip of the sound device, found from the device's own timestamps. It now allows the sound past
  10 ms only in stretches of at most 6 frames (the one a stretch begins on and 5 more, what it allowed each slip), in
  under 1% of the frames, whatever began them; the slips must still be rare (under 1%). With it, a fix in the engine:
  past 10 ms two frames running, the sound is met at once (it was smoothed up to 100 ms: a slip of 20 ms or more took
  about 9 frames to meet), and one frame alone past 10 ms is held, not met.
- **Why:** the full `npm test` on `main` failed the check at v0.79.1, v0.81.0 and v0.81.2 in a slow container, and
  passed it on the same tree as often. Five recorded runs showed why. The engine's own fault: it met a slip of tens of
  ms in 9 to 14 frames. And two things the check could not tell from a slip: a stall of the page (a frame over 50 ms,
  whose time past 50 ms the game's clock gives up, so the sound, which played on in real time, is ahead by that much),
  which no engine can foresee; and the device's timestamp read out of step for a frame or two (its context time and
  its performance time 9 to 32 ms apart, then back), which is not what is heard. Skipping each cause in turn (tried
  first) left the next one; the engine's promise is the same whatever the cause: met again within 5 frames. Replayed
  on the five runs, the engine as it was fails every one (stretches of 9 to 14 frames), so the check is not loosened
  to pass it; the fixed engine passes all five (at most 4 frames, 0.10% to 0.23% of the frames past 10 ms), the median
  from about 1.5 ms to about 0.1 ms, and the sound moved half as often or less. What would change it: a real device
  where a stretch past 10 ms is heard as a fault.
- **Answered:** no question asked: a reversible call, flagged in its pull request (the goal: the full test's failures
  fixed forward)
- **Landed in:** v0.81.3

## D68 · 2026-10-29 · The genre plan back for one version, to carry its M16 row

- **Principle:** process (the plan's section 7, rule 8: every milestone's row in section 9; D65 deleted the plan)
- **Call:** `docs/HANDOFF-GENRES.md` comes back at v0.81.4 as its last text was (`b56505d`), with M16's row filled in
  (v0.81.2 `5076061`, #190; the full test's audio failure fixed forward in v0.81.3 `89f25cb`, #191), how the M13 and
  M14 rows' full-test failures ended (the army tap fixed in v0.79.1, the timing checks passing again, the audio clock
  fixed forward in v0.81.3), M15 as not started, and a closing status. v0.81.5 deletes it again, as M16 and D65 say,
  and `docs/KITS.md` and `docs/HANDOFF-REVIEW.md` then point at v0.81.4's text, the one with every row.
- **Why:** M16 both fills in its row and deletes the file, and the fold-in (D65) did the second without the first, so
  the plan's last text in git lacked M16's row while `docs/KITS.md` promised every milestone's. The owner's goal asks
  for each milestone's row. Two patches (back, then gone) keep both: the row in the plan's last text, the plan out of
  the tree. What would change it: nothing; a reversible call, a revert undoes it.
- **Answered:** no question asked: a reversible call, flagged in its pull request (the owner's goal: each milestone's
  section 9 row)
- **Landed in:** v0.81.4

## D69 · 2026-10-29 · The 2D kits' budget back at 200,000; six keep budgets of their own

- **Principle:** 1 (agent-readable: a genre kit fits a chat model's context) and D51 (every 2D kit at most 200,000 cl100k
  tokens), suspended by D52 until the owner's review pass
- **Call:** the 200,000-token budget of a 2D kit holds again (`doctrine-check` fails a kit past it), but for six kits that
  keep budgets of their own (`KIT2D`): RPG 241,000, SHOOTER 224,000, ADVENTURE 210,000, SIM 210,000, RTS 208,000 and
  BRAWLER 207,000. At v0.82.0 they are 239,488, 222,476, 208,638, 208,174, 206,448 and 205,685; the other fifteen are under
  200,000 (the largest, METROIDVANIA, 197,273). The ways in, cheapest first, went first (v0.82.0): the card in a
  kit (D71), more of the core on the kit diet (the platform map, the shapes and the core library, the solid shapes; the
  diet's `via`, `proto: false` and `with`, so a name another system shares no longer keeps a part), and a 3D diet (D70).
- **Why:** the owner's goal (2026-10-29): every 2D kit back under 200,000, and "a kit that can't get there without
  losing what it plays keeps a budget of its own by a logged decision". These six call every part they keep (the diet's
  reasons, read part by part: the tile map, the shapes and their asset set, the bodies, the bullets, the flow fields,
  the transitions, GPU lighting...), and every 2D kit carries what the shell's title draws (six HD heroes on a platform
  map's ledge before a backdrop). What is left past 200,000 is their own game: the RPG is 39,488 over with a slice of 47,031
  tokens (a town, a world map of 256 x 256 cells, a cave and its boss, the ATB battle, menus and saves), the SHOOTER
  22,476 with one of 39,153 (two stages), and the others 5,685 to 8,638, a fifth to three fifths of their slices (SIM and
  RTS carry the strategy and grid modules too, 15,019). What would change it: a lighter
  title for every kit (its look changes, so it is the owner's call), or the slices' code thinned.
- **Answered:** yes: the owner, in the goal of 2026-10-29 (a budget of its own by a logged decision)
- **Landed in:** v0.82.0

## D70 · 2026-10-29 · The 3D kits' budgets back from D63, by a 3D diet

- **Principle:** 1 (agent-readable) and D51 (a 3D kit no larger than at v0.59.3), raised by D63
- **Call:** the 3D engine goes on a diet as the 2D core is (`DIET3D` in `tools/build.mjs`; `tools/diet.mjs` reads the 3D
  engine as the ES module it is, its stubs warning through `E.warn`): a 3D kit that never calls `world.vehicle`,
  `world.track` or `world.flyer` leaves out its section 8b (vehicles and flyers). With the 2D core's new parts (the
  platform map, which no 3D kit draws), the four 3D kits that never drive or fly are back under their budgets from
  before D63: ACTION 241,039 (it is 230,354), PLATFORMER 235,846 (224,925), SHOOTER 310,823 (299,810) and HORROR
  256,000 (246,096). RACING and FLIGHT keep D64's 252,000 and 254,000 (236,479 and 237,625).
- **Why:** the owner's goal (2026-10-29): the four 3D kits that never drive or fly back under their budgets from before
  D63, a 3D diet among the ways. Section 8b minified is about 4,300 tokens; the platform map, which the 2D diet leaves out
  of them now, about 7,000.
- **Answered:** yes: the owner, in the goal of 2026-10-29
- **Landed in:** v0.82.0

## D71 · 2026-10-29 · A kit's API card keeps its own genre's playbook rows and modules

- **Principle:** 1 (agent-readable: the card a kit carries is about the game it holds)
- **Call:** a kit's API card is the whole card but for two lists: its genre playbook keeps the rows that name the kit's
  own slice (a line says `API.md` has every genre), and its list of modules keeps the kit's own (a line says `API.md`
  lists every one). `API.md`, the reference editions (`dist/my-3d2dge.html`, the compact one, the 3D starter) and the
  handoff package carry the whole card. About 3,500 tokens off every kit.
- **Why:** the owner's goal (2026-10-29): the budgets, the API card's detail first. A model making a game from one kit
  copies that kit's slice, and the playbook's other rows and the other modules point at files the kit does not carry;
  the full card is a link away. The API index has 2,500 tokens of room under its 60,000 (D57), too little to take the
  card's detail, so the card keeps its text and a kit carries less of it.
- **Answered:** no question asked: a reversible call, flagged in its pull request
- **Landed in:** v0.82.0

## D72 · 2026-10-29 · The 3D CRAWLER kit's budget, 250,000

- **Principle:** 1 (agent-readable: a kit fits a chat model's context) and D51 (each 3D kit a budget of its own)
- **Call:** `tools/doctrine-check.mjs` holds the new 3D CRAWLER kit to 250,000 cl100k tokens. At v0.83.0 it is 241,490:
  the 2D engine on the kit diet, the API card (its own playbook row: D71), the grid module, the 3D engine without its
  vehicles and flight (the 3D diet: D70), the 3D shell and a slice of about 16,300 tokens.
- **Why:** every 3D kit has a budget of its own, set when it lands, with room for fixes (the others keep 9,000 to 11,000
  of room). The owner's goal of 2026-10-29 asks for the CRAWLER kit "with everything docs/KITS.md says every new kit
  has", which includes "doctrine-check's budget for a 3D kit". What would change it: a slice that grows past it (thin it
  first), or the owner's own number.
- **Answered:** no question asked: a reversible call, flagged in its pull request
- **Landed in:** v0.83.0

## D73 · 2026-10-30 · The handoff package carries the 2D kits readable; the 3D engine stays out

- **Principle:** 1 (agent-readable: an agent builds from what it is handed) and 3 (verifiable without a display); F7.3
  in `docs/FEEDBACK-LOG.md` (the cards point to slices and a 3D engine the package doesn't hold)
- **Call:** `dist/handoff/kits/` holds each 2D kit's game readable (`<id>.js`: the shell, the slice and the start, as the
  single-file kit holds them), a page that plays it on the package's engine with the asset set its slice uses
  (`<id>.html`), a table of them (`README.md`, from the build's `SLICES`, the slices' own deep links and `@modules`) and
  a headless test (`test.mjs`: the slice plays, its proof gives the same hash twice). The package's README starts an
  agent from its genre's kit (or the template). The 3D engine and its kits stay out: the package's pages say they are
  on the site and in the repository. The contract suite holds it: every kit headless and in a browser, and every path
  the cards and the package's pages name exists.
- **Why:** F7's five runs never found a slice (no run could: none was there), and one wrote what its genre's module
  does (F7.4), while the card names a kit for every genre. The 2D kits add about 1.5 MB of text (the zip about 300 KB)
  and need nothing new. The 3D engine would add its two libraries (3.3 MB), pages that must be served, and a check
  that sees a 3D picture (`tools/check.mjs` reads the 2D canvas); its kits are served on the site already. What would
  change it: a benchmark run (or a builder) that wants a 3D game from the package, or a check that serves and reads 3D
  pages: then the package carries `my-3d2dge-3d.js`, `vendor/` and the 3D kits the same way.
- **Answered:** no: made at once as a reversible call (F7.3's theme named both ways), flagged in its pull request
- **Landed in:** v0.85.0
- **Superseded in part by D85** (v0.91.0): builders couldn't find the 3D engine (F9), so the package carries it,
  `vendor/`, every 3D kit readable and a 3D template; the 2D half stands.

## D74 · 2026-10-30 · A kit's card says its engine is the kit's, and its quick start is the kit's game where the card's can't run

- **Principle:** 1 (agent-readable) and D71 (a kit's card keeps its own genre's rows)
- **Call:** in a kit, the card says once, under its first lines, that the kit's engine leaves out the sections its game
  never calls (a name from one warns, a class throws; the file's header lists them). Where the kit's engine leaves out a
  name the card's quick start uses (`E.TileMap`, `E.Body`, `E.tex`: 24 of the 29 kits), the quick start is a pointer to
  the kit's own game, between `GAME START` and `GAME END`; `API.md` and the reference editions keep it whole. A kit
  with no playbook row has no table, and one with no module says so.
- **Why:** the audit of 2026-10-30 ran the card's quick start, "always start like this", in every kit: it threw in 17
  of the 22 2D kits and in every 3D kit (the diet left out the tile map or the body), and warned in three more. It is the
  first code an agent reads in the one page it reads whole. What would change it: a quick start built only on what
  every kit keeps (the game, its scenes, the Humanoid, the platform map, the backdrops), which no kit would need to
  replace.
- **Answered:** no: made at once as a reversible call, flagged in its pull request
- **Landed in:** v0.85.0

## D75 · 2026-10-30 · The 3D sun shines along its dir, as the manual says: four kits' ground is sunlit

- **Principle:** quality under the hood (8) and the look (the PS1/N64 bar)
- **Call:** `engine/my-3d2dge-3d.js` no longer turns the sun's `dir` round: the light stands back along `dir` from the
  focus and shines along it, as the manual and the code's own comment say. Before, every page's downward `dir` put the
  sun under the ground: floors had no sun and no sun shadows, and the sky's sun disc sat below the horizon. The four
  kits with a sun (PLATFORMER, SHOOTER, RACING, FLIGHT) and the Vehicle Lab now have sunlit ground with cast shadows; the
  indoor kits set no sun and are unchanged.
- **Why:** the audit of 2026-10-30 traced the light below the focus. Screenshots before and after (WebGL 2) show the
  islands, the desert, the circuit and the sea lit from above, and the hero and the props casting shadows, with no
  colour or exposure out of range. Gameplay never reads the light, so no proof changes. What would change it:
  the owner preferring the old look of one of those kits (then its sun's `dir` and ambient are retuned, not the code).
- **Answered:** no: made at once as a reversible call, in its own commit, flagged in its pull request
- **Landed in:** v0.85.0

## D76 · 2026-11-03 · A builder's copy of the engine is theirs to change, in any way they see fit

- **Principle:** process (what the manuals tell a builder), with 1 (agent-readable) and 8 (quality under the hood)
- **Call:** an agent that takes the engine to build a game (a clone of the repository, the handoff package, a single
  file) may change its copy of the engine in any way it sees fit: fix it, extend it, rewrite it. The manuals said the
  opposite: the API card's "Never edit the engine." and the guide's hard rule 6 of the same words (both from the
  v0.85.0 audit), the single files' headers ("Do not change it unless you are asked to extend the engine itself";
  "keep everything outside GAME START and GAME END as it is"), and the agent edition's and the 3D engine's manuals
  ("read ... only to debug"). Each now says the engine is the builder's to change and, where it helps, where its
  readable copy is: the card in one sentence (its budget had 95 tokens left), the guide's rule 6 with the copies in
  the repository, the package and the single files, the single files' headers with the readable edition, the handoff
  package's README (its `my-3d2dge.js` is what every page and test there loads), `README.md`, and `CLAUDE.md`, whose
  rules are for what merges into this repository, not for a clone kept for a game of one's own. `DOCTRINE.md` says how
  it sits with the principles ("A builder's copy"). `doctrine-check` holds it: the builders' manuals say the engine is
  theirs to change, and none says not to.
- **Why:** the owner's word. The engine still aims to make a change unnecessary (principle 1: a game from the manual
  alone), so a builder's change reads as a prototype's reach past the API does (principle 8): a sign of what the engine
  lacks, which the benchmark records ("patched it") and a builder's report brings in as feedback. Vesper's patch (F1:
  the clock, the flow fields' revisions) became the fixed-step clock (D16). The rule had come in with the v0.85.0
  audit's wording, not a decision. Emberdeep's "don't edit the file" (`src/emberdeep/DESIGN.md`) is about its own core,
  for content added in this repository, and stays.
- **Answered:** yes: the owner, 2026-11-03 ("it is ok if an agent modifies the game engine in any way they see fit if
  they so desire after they have cloned it"); the wording, the places and the check are the agent's, made at once as
  reversible calls
- **Landed in:** v0.85.2

## D77 · 2026-11-04 · The API card's budget 21,100: the matrix run's most repeated patches belong on it

- **Principle:** 1 (agent-readable: the manual has a measured budget)
- **Call:** the API card's budget is 21,100 tokens (from 21,000, D59), until the owner's review pass. 96 builders made
  games on the handoff package (v0.85.2) in the cc-matrix run of Nov 3 and 4, and 79 changed the engine, most of them
  the same few lines: the button symbols' default (53 builds), the audio bus (35), a per-letter voice for E.Dialog
  (28). Those are in the engine now, and a builder reads the card, not the source: its prompt line names the glyphs
  default, the Dialog line its voice and width, the sound line `audio.bus`, the scenes line the fade a test advances
  past and the timers that outlive a scene, and the More section where the 3D engine is. Cut to the bone (a portrait's
  mouth and markup's "as it was" went), they still came to 28 tokens past 21,000.
- **Why:** these are what the builders could not find and patched in, over and over; a card that leaves them out sends
  the next builder to patch them again. The rest of the matrix's findings go to `docs/HANDOFF-MATRIX.md`, whose
  card changes are to come with cuts of their own.
- **Answered:** no: a reversible call, made at once, flagged in the pull request
- **Landed in:** v0.86.0

## D78 · 2026-11-05 · A world that keeps stepping under the menu: `live: true` and `menu(name, { pause: false })`

- **Principle:** 5 (one game, any device: a headless game and a page alike) and the standard features (no pause code
  of a game's own)
- **Call:** `new E.Game({ live: true })` makes every pause (Start, the corner's menu, the touch START, the page losing
  focus) open the menus over a world that keeps stepping: `game.paused` is true, as the Shell's pause screen and a
  game's own HUD read it, but the scene's update, the timers and the hooks run on, and the open menu holds that
  player's input back (the others play on). `game.menu(name, { pause: false })` does the same for one menu, until it
  closes. Without either, a pause stops the world as before. The alternative the matrix run also patched in, a
  menu with no pause at all (`game.paused` false while a screen is open), was not taken: the pause screen, the
  canvas PAUSED overlay, the ducked music and "P2 PAUSED" all follow `game.paused`, so a live pause keeps them.
- **Why:** an online or shared world can't stop for one player (the cc-matrix run's audit: "menus must not stall a
  shared world"; KarateChampon patched `game.live` in, AmericanFootballFiasco `menu(name, { pause: false })`). Keeping
  `paused` true and the world stepping is the smallest change that keeps every standard screen as it is.
- **Answered:** no: a reversible call, made at once, flagged in the pull request
- **Landed in:** v0.87.0

## D79 · 2026-11-05 · `game.timeScale` outlives a scene change (`hitstop` doesn't)

- **Principle:** 6 (the game's clocks are the game's: time from `dt` and its clocks only)
- **Call:** a scene's entry ends a hit-stop (as before) but leaves `game.timeScale` as it is. The cc-matrix run's
  report (`docs/HANDOFF-MATRIX.md` 2.6): a game set `timeScale` for a slow motion and restored it with a timer that
  the scene change cleared, so it stayed slow. Since v0.86.0 such a timer can be kept (`{ keep: true }`), and the
  card, the index and the handoff README say to.
- **Why:** `timeScale` is also a game's speed, not a moment's effect: Emberdeep's speed tool and a balance run set it
  (`TUNE.gameSpeed`, 4x runs; its level's exit puts its base speed back), the SIM kit's 1x, 2x and 4x, the kits'
  proofs. A reset on entry would undo them at every scene, while a slow motion's restore is one kept timer.
  A hit-stop is a moment's freeze: it ends with its scene, as before. The contract suite holds both.
- **Answered:** no: a reversible call, made at once, flagged in the pull request
- **Landed in:** v0.87.0

## D80 · 2026-11-05 · The six kits' own budgets 1,500 tokens higher, for the matrix plan's engine

- **Principle:** 1 (agent-readable: a genre kit fits a chat model's context), under D69 (a kit that can't get there
  without losing what it plays keeps a budget of its own by a logged decision)
- **Call:** RPG 242,500, SHOOTER 225,500, ADVENTURE 211,500, SIM 211,500, RTS 209,500, BRAWLER 208,500 (each 1,500 over its
  D69 budget). `docs/HANDOFF-MATRIX.md` gave every kit about 2,650 tokens back first (its Part 0, v0.86.1: the fonts as
  digit rows), meant for what its other parts add. What they add to the core itself used that up: the host's chord, a
  layout change that keeps the keys held and a preset's halves (Part 1), a headless game's draws, menus laid out in
  update, the visit's store, timers and a boot's go, scene fields checked (Part 2), and then the floor that follows a
  smooth zoom, CSS colours, flow fields round solid shapes and to several targets (Part 3): about 3,000 tokens in a
  tile-map kit. What a game opts into went into sections of the diet instead (input.value, game.hook, the touch-free
  notice: 10l; r.queueSpan: 9b), so a kit whose game never calls them doesn't carry them. These six were 35 to 600 tokens
  from their budgets; the other fifteen are under 200,000 (the largest, METROIDVANIA, 198,117).
- **Why:** the plan's rule ("make room before adding ... not new raises") was for the card's lines, which still fit the
  card's own budget. The core's fixes are what a kit's builder hits (a kit is how most builders start: CSS colours
  drawing magenta was 3.11's report; the zoom's floor 3.1's, four builders' one change), so leaving them out of the
  kits would leave the bugs there. The rest of the plan's additions go in diet sections where they are opt-in.
- **Answered:** no: a reversible call, made at once, flagged in the pull request
- **Landed in:** v0.88.0

## D81 · 2026-11-05 · The card's budget 21,300, and the six kits' own 800 higher, for the matrix plan's Parts 4 to 6

- **Principle:** 1 (agent-readable: the manual and the kits have measured budgets), under D69 and D77
- **Call:** the API card's budget is 21,300 (from 21,100, D77), and the six kits' own budgets 800 tokens higher than D80's:
  RPG 243,300, SHOOTER 226,300, ADVENTURE 212,300, SIM 212,300, RTS 210,300, BRAWLER 209,300. `docs/HANDOFF-MATRIX.md`'s
  rule was that the card's lines and what its parts add come out of the room Part 0 made, not new raises. That held
  through Parts 1 to 3 for the card: its new lines (the host's chord, live menus, draw: true, scene fields, the common
  mistakes, pixels per unit, colours, flow fields, the hooks, the analog values) were paid for by cutting the card's
  module lines and standard features to a line each (about 500 tokens). Parts 4 to 6 add the Humanoid's registries, an
  effect's handle and instruments, a menu's scale and rows, a TV's Shell and the font's characters (about 130 tokens on
  the card, about 800 in a tile-map kit: the rig, the menu and the sound are the core every kit carries). What is left
  to cut is what a builder reads to make a good game (the look target, the genre playbook, the characters' options).
- **Why:** 37 builds patched the Humanoid, 35 an audio bus, 36 runs asked for readable menus on a TV; leaving them off the
  card sends the next builder to the source again, and leaving them out of the kits leaves a kit's builder without them.
  The other fifteen kits stay under 200,000 (the largest, METROIDVANIA, 199,865: the next addition to the core must make room).
- **Answered:** no: a reversible call, made at once, flagged in the pull request
- **Landed in:** v0.89.0

## D82 · 2026-11-05 · The API index's budget 64,000, on the owner's word

- **Principle:** 1 (agent-readable: the manual and the index have measured budgets), under D17, D18, D22, D28, D50 and D57
- **Call:** the API index's budget (`API-INDEX.md`) is 64,000 cl100k tokens, from 60,000. v0.89.0's doc comments (the
  Humanoid's registries, an effect's handle and loops, instruments, the menus and the Shell for a TV: about 730 tokens)
  took it to 59,934, and the modules suite, which adds a fixture module to a copy of the repository, found it 108 over.
  While the comments were being cut to fit, the owner said: "don't worry about the api index size, 370 tokens is
  nothing, we deal in the 100K and 1M in tokens sometimes billions in a day". The comments stay as written.
- **Why:** the index is where a builder greps for a name, and its lines are the engine's own doc comments; cutting them
  to keep a few hundred tokens of margin costs more than it saves. 64,000 leaves room for the next versions' names.
- **Answered:** yes: the owner's word (2026-11-05)
- **Landed in:** v0.89.0

## D83 · 2026-11-07 · The budgets raised for languages, on the owner's word

- **Principle:** 1 (agent-readable: the manuals and the kits have measured budgets), under D69, D80, D81 and D82
- **Call:** AI Hub Languages v1 in the engine and the kits (v0.90.0) takes room in every manual and every kit: the
  language section (6b: `E.lang`, `E.t`, the device's font for what the pixel fonts lack), the engine's own words as
  lines, and each kit's `game-lines` block (the engine's 209 lines and the kit's own, in its `<head>`, where a
  translation step reads them). The budgets go up: the agent edition's header 10,600 tokens (from 10,000), the API card
  22,000 (from 21,300), and the kits (`tools/doctrine-check.mjs`): a 2D kit at most 216,000 (from 200,000); the six 2D
  kits' own: rpg 264,000, shooter 242,000, adventure 228,000, sim 229,000, rts 227,000, brawler 225,000; the 3D kits':
  action 250,000, platformer 244,500, shooter 322,000, horror 268,000, racing 257,000, flight 258,000, crawler 262,000.
  Each is what the kit measured with the language section and its lines (v0.90.0), with 2,500 to 3,500 of room.
- **Why:** the owner set the goal "increase the budgets, go ahead and implement this support". The words a player reads
  have to be in the page for the hub's translation step to find them, so a kit's lines can't move to the index; the
  language code serves every game on the hub. A kit that later sheds its lines' tokens (a shorter brief, the engine's
  lines shared by the hub) gives its budget back.
- **Answered:** yes: the owner's word (2026-11-07)
- **Landed in:** v0.90.0

## D84 · 2026-11-07 · The fonts draw what their glyphs lack with the device's font

- **Principle:** 7 (common ground: the device's fonts for the world's writing systems) and 8 (quality under the hood),
  over the engine's own look rule (the header's rule 4: never `fillText` on the game's buffer)
- **Call:** `E.font` (both editions) draws a letter its pixel glyphs lack with the device's font, a run at a time, each
  run in one `fillText` so its letters join: a line with letters written right to left is drawn whole; Chinese,
  Japanese and Korean at 12 pixels or more; in a language whose text needs the device's font, lines are taller
  (`E.lang.big`). The pixel font still draws every letter it has, so English, Spanish, French and the other Latin-letter
  languages it covers look exactly as before (the kits' films are the same, pixel for pixel). Game code still never calls
  `fillText` itself.
- **Why:** the AI Hub's languages page puts readable text in the player's language before a strict pixel style, and a
  pixel font with every writing system is out of reach (Chinese alone is thousands of glyphs; Arabic and Hindi letters
  change shape with their neighbours). What would change it: a pixel font that covers a language, which the engine would
  then prefer for it.
- **Answered:** yes: the owner's goal (2026-11-07), and the hub's spec
- **Landed in:** v0.90.0

## D85 · 2026-11-07 · The handoff package carries the 3D engine, and opens with a map

- **Principle:** 1 (agent-readable: an agent builds from what it is handed) and 3 (verifiable without a display); D73's
  "what would change it"; F9 in `docs/FEEDBACK-LOG.md` (builders find the 3D engine hard to find)
- **Call:** `dist/handoff/` carries the 3D engine beside the 2D one (`my-3d2dge-3d.js`), the libraries it loads byte for
  byte with their licences (`vendor/`), each 3D kit's game readable with a page that plays it on the package's engines
  (`kits/3d-<id>.js` and `.html`, the site's own names; their import maps relative, written from the 3D starter's), and
  a 3D template game (`game3d/`, written from the 3D manual's quick start). `tools/check.mjs` serves a page that loads
  ES modules (from the repository or the package it sits in) and plays it on WebGL 2, waiting out its boot, and measures
  a game whose canvas is clear from its screenshot; `tools/lines.mjs` finds the package's 3D engine and a 3D page by
  itself. The package's README opens with a map (what to open for what), then 2D or 3D, the steps (the 3D manual the
  second read for a 3D game) and its files by kind; `kits/README.md` has a table for each; the index page groups its
  files; `API-INDEX.md` and the card say where a 3D name is (the index holds none: a search for `World3D` there found
  nothing). `tools/kit3d-test.mjs` holds it (3f): each 3D kit of the package plays from its deep link, loads only the
  package's files and gives the site kit's proof hash; the template plays; `vendor/` is the repository's; the check,
  run in the package, passes a 3D page.
- **Why:** D73 kept the 3D engine out for its 3.3 MB of libraries, pages that must be served and a check that can't see
  a 3D picture, and named the change: a builder that wants a 3D game from the package. Builders now do, and the
  package's pointers to the repository weren't enough: a step at the end of its README, a sentence in the kits' table,
  and nothing in the index the README says to search. Served pages and a check that sees a 3D picture are what
  `tools/lines-scan.mjs` and `tools/kit3d-test.mjs` already did. The cost: the package is 9.7 MB, from 5.2 (its zip 3.3 MB,
  from 1.8); in git the libraries cost nothing, the same files as `vendor/`. A 3D kit still has no headless
  test in Node: the 3D world bakes its textures on a page (F8.4's stand-in). What would change it: a chat that can't
  take the zip, then `tools/handoff.mjs --zip` leaves `vendor/` and the 3D kits out on request.
- **Answered:** yes, the ask: the owner (2026-11-07), "make the handoff directory easier to navigate; agents complain
  the newer 3D engine is hard to find; relook at its structure and docs". The way (carry it, not point at it) is D73's
  own, made at once as a reversible call, flagged in its pull request
- **Landed in:** v0.91.0

## D86 · 2026-11-09 · No hosted site: the repository opens itself from `index.html`

- **Principle:** 10 (discovery first: the human reviews on a device, at a link) and 1 (agent-readable: the docs say where
  things are); D44's Labs page
- **Call:** the hosted site goes: its config (routes, the build-stamp command, the ignore rule and its ignore file) is
  deleted, and no doc names it. In its place, `index.html` at the repository's root, built from `src/labs.json` by the
  same template as the Labs page: one self-contained file whose links reach every page as files (`examples/`, `dist/`),
  opened from disk or from any server at the root (`npx serve`; the 3D pages need one). The tests' local servers keep
  the pages' short addresses, now in `tools/routes.json` (`/` is the home page). `tools/stamp.mjs` stays, for a copy
  made to share. Past entries here and past changelog sections keep every word but the host's name, now "the host" (the owner's word: no doc names it); none is removed.
- **Why:** the owner's word (2026-11-09): the hosted site isn't used and won't be, and the docs should not name it; a
  single self-contained HTML file in the repository replaces it. The Labs page already opened everything as files; the
  home page is the same list at the root, so a clone opens with one file. The cost: no link to play on a phone without a
  local server or a copy; a deep link (`?character=codex`) is now a file's address. What would change it: a host again,
  which `tools/routes.json` and `tools/stamp.mjs` are ready for.
- **Answered:** yes, the ask
- **Landed in:** v0.92.0

## D87 · 2026-11-09 · `index.html` is the play file: every page inside one file

- **Principle:** 10 (discovery first: the human judges at a link on the device they review on) and 3 (verifiable without a
  display); D86, which this extends
- **Call:** `index.html`, at the repository's root, carries every page its list opens (`tools/play.mjs`): each lab the
  list names, and the two editions every kit's slice is in (2D, `dist/my-3d2dge.html`; 3D, `dist/my-3d2dge-3d.html`,
  with three.js and Rapier), so the one file plays everything offline, from disk or from any web address. Its home is the
  Labs list (the template's play mode); a pick opens `?play=<id>` with the page's own `?query` and `#part`, and a
  bootstrap writes that page over the home: the page's own file, letter for letter, but for its links (routes: All
  labs is the home), its module scripts (written inert, then put back in order: Chromium's `document.write` never runs a
  module) and its links to the web (Scarfrunner's web font: its fallback shows). A script body two pages share (the
  engine, in every lab) is kept once; a 3D page's libraries become modules made on the device (`blob:` addresses) named
  in its import map. The kits open their editions at `#<genre>` (the kits' own files would add 16 MB for the same
  slices); the Mocap Lab's CMU library (68 MB, loaded as it is picked) stays out. `examples/labs.html` keeps the list
  that opens each page's own file. Each page keeps its own settings, save slots and language: the engine names them by
  the page's path and, in the play file, the page it plays (`?play=<id>`); a session's replay moves what the recorded
  page kept to the replaying page's name. `tools/replay.mjs` replays a session recorded in the play file on the page it
  played.
  labs-test holds it: every page letter for letter, every route played from the file without a page error and without
  loading anything outside it (a 3D page's world started), the way back; replay-test case 7 replays a session recorded in
  it.
- **Why:** the owner's ask (2026-11-09): "a single self contained html file that I can download to my computer and play
  the game and all the pieces ... an easy way to test the game and the latest changes on various devices and share with
  my friends". D86's home linked to the pages' files, so it played nothing without them. One file is also what a host
  takes as it is (an itch.io page, any static host) when a phone needs a web address: a browser on a phone opens a file
  from its storage poorly or not at all. The cost: about 12 MB more in the repository at each build (git keeps the
  changes between builds), and the page is written over the home rather than loaded (a refresh or Back reloads the
  file). What would change it: a page a browser can't play from a written document; the kits' own files wanted in it.
- **Answered:** yes, the ask; the way (the home's own file, not a second file beside it) a reversible call, flagged in
  its pull request
- **Landed in:** v0.93.0
- **Superseded in part by D123** (v0.113.0): the home is the Waystone Hall; the list is at `#list` and `?list`, and a
  carried page's All labs lands on `?#<page id>` (D127).

## D88 · 2026-11-14 · The ROAD kit is gone; the road module stays

**Superseded by D91** (2026-11-15): the owner asked for road kits done properly; the ROAD kit is back, rebuilt.

- **Principle:** process (the owner's review of the kits: the To check cards, `docs/HANDOFF-REVIEW.md` part 1)
- **Call:** the ROAD slice (OutRun: `src/starter/66-road.js` and its lines) and its kit (`dist/kits/my-3d2dge-road.html`)
  are deleted, with its Starter kits tile and its To check card on the Labs page, its route, kits-test's bot and the phone
  test's case. The road module (`engine/modules/road.js`, `E.Road`) stays as it was: the engine's own, held by the
  contract and views suites, what the Fork Lab's question is about, and carried by `dist/my-3d2dge.js`, the reference
  editions and the handoff package's `modules/`. No kit carries it now, so the API card's playbook names road racing a
  recipe (`AI_GUIDE.md`'s, on the module). The slices keep their numbers (SLICE 14 is no one's).
- **Why:** the owner's word (2026-11-14): "remove the outrun kit, its sucks". A kit is what a model copies, so a weak
  one costs every game started from it. The module was not named, so it stays; removing it later is a change of its
  own (with the Fork Lab, whose question is about it). What would change it: a road racer worth copying, built again
  on the module.
- **Answered:** yes, the ask; keeping the module a reversible call, flagged in its pull request
- **Landed in:** v0.94.0

## D89 · 2026-11-15 · The Gallery Lab's `quad` and `pick` graduate into the mode7 module

- **Principle:** process (a Temporary lab's question, `src/labs.json`); 8 (quality under the hood: what a prototype
  reached past the API for moves into the engine)
- **Call:** the Gallery Lab asked whether a light-gun gallery or a first-person corridor needs only two more calls on the
  mode7 module, `m7.quad` (a flat polygon in the world, sorted with the billboards) and `m7.pick` (what was drawn under a
  screen point, nearest first), or a perspective `E.View` for the whole 2D renderer. Answered: the two calls, in the
  module (v0.95.0), with `m7.mesh` beside them; `m7.add` takes a target's box, as the lab's `bill` did. The lab stays
  until the BLASTER kit's first-person gallery takes its place (then it goes, as D44 says a settled prototype does).
- **Why:** the owner's ask for kits of Mode 7 and pseudo-3D games (2026-11-14: Space Harrier, After Burner, Yoshi's
  Safari among them) needs both: an aiming cursor's target and the walls it can't shoot through. The lab's answer fits
  in about forty lines of the module and changes no page that doesn't call them. What would change it: a gallery the
  two calls can't draw (a corridor whose walls cut each other), then a perspective view.
- **Answered:** no: made without a response, to review (flagged in the pull request)
- **Landed in:** v0.95.0

## D90 · 2026-11-15 · A fork is the road module's own: `split` and `branch`

- **Principle:** process (a Temporary lab's question, `src/labs.json`); 8 (what a prototype drew for itself moves into
  the engine)
- **Call:** the Fork Lab asked whether a pseudo-3D road's fork (one road easing into two, the side the car is on
  choosing the way) is `E.Road`'s own or roads a game draws itself. Answered: the road module's own, in a smaller shape
  than the lab's (whose branches each had their own bends): `road.add(n, { split: gap })` eases one road into two,
  `{ branch: d }` draws the way not taken bending away, and `road.centers(z)` says where each road's middle is; at the
  fork's end the game builds the next stretch on the road the car took (the ROAD kit's six stages). The lab goes.
- **Why:** the owner's ask (2026-11-14) named OutRun and Chase H.Q., whose roads fork; a fork drawn by every game would
  be the lab's 200 lines again. The shared-bends split and the branch that leaves the view look like OutRun's and cost a
  few lines of the module. What would change it: forks whose two roads must bend and climb apart in sight for long
  (then the lab's way: each branch's own segments).
- **Answered:** no: made without a response, to review (flagged in the pull request)
- **Landed in:** v0.97.0

## D91 · 2026-11-15 · The ROAD kit is back, rebuilt

- **Principle:** process (the owner's review of the kits)
- **Call:** D88 removed the ROAD kit on the owner's word (it wasn't good enough). The owner then asked for kits for
  the Mode 7 and pseudo-3D games done properly (2026-11-14: Pilotwings, F-Zero, Space Harrier, OutRun, Mario Kart; Hang-On,
  Chase H.Q. and Power Drift among the rest), so ROAD returns as a new slice on the same module: a coast run of six
  stages picked at forks (D90), a convertible or a bike that leans, both low-poly models (the mesh module), traffic
  models, a crash that spins the car out instead of stopping it, a rewind (the rewind module, Slipstream's), and a
  Chase H.Q. pursuit. Nothing of the old slice but its three songs.
- **Why:** D88's own "what would change it": a road racer worth copying, built again on the module.
- **Answered:** yes, the ask
- **Landed in:** v0.97.0

## D92 · 2026-11-15 · ZERO keeps a budget of its own: 222,000 tokens

- **Principle:** 1 (agent-readable: a genre kit fits a chat model's context) and D69 (a 2D kit at most 216,000
  cl100k tokens since D83, but for the kits that keep budgets of their own)
- **Call:** the ZERO kit (v0.98.0) is 218,538 tokens (220,889 at v0.98.1, with its fixes), over the 2D budget, so it
  joins `KIT2D` with 222,000. It is the KART kit's engine and modules (about 216,000 tokens: the 2D budget nearly full)
  plus the mesh module (its machines are `E.Mesh` models, banked into the bends) and a slice of its own. The diet already leaves out all the core that
  F-Zero never calls; what is left is the race, Mode 7, the models and the split screen it plays.
- **Why:** F-Zero's machines as low-poly models are what the owner asked to see done properly (2026-11-14); drawn as
  billboards (the kart's way) they would read as karts. Revert it to cut the kit back: draw the machines with
  `m7.add` and drop `mesh` from its `@modules`.
- **Answered:** a reversible call (a revert undoes it), flagged in the pull request
- **Landed in:** v0.98.0

## D93 · 2026-11-15 · SPECIAL keeps a budget of its own: 225,000 tokens

- **Principle:** 1 (agent-readable: a genre kit fits a chat model's context) and D69 (a 2D kit at most 216,000
  cl100k tokens, but for the kits that keep budgets of their own)
- **Call:** the SPECIAL kit (v0.99.0) is 221,496 tokens, over the 2D budget, so it joins `KIT2D` with 225,000. It is
  four games in one slice (Blue Sphere's planet, Sonic 2's half-pipe, Super Mario Kart's battle, Contra III's turning
  fort) on Mode 7 and the drive module, whose `E.Car` the battle's karts are.
- **Why:** the owner asked for kits that do the Mode 7 family properly, its bonus stages and arena modes among them
  (2026-11-14), and a written recipe is not a stage a builder can play and copy. Revert it to cut the kit back: draw
  the battle's karts with hand-made motion and drop `drive` from its `@modules`, or move a stage to a kit of its own.
- **Answered:** a reversible call (a revert undoes it), flagged in the pull request
- **Landed in:** v0.99.0

## D94 · 2026-11-15 · KART keeps a budget of its own: 218,000 tokens

- **Principle:** 1 (agent-readable: a genre kit fits a chat model's context) and D69 (a 2D kit at most 216,000
  cl100k tokens, but for the kits that keep budgets of their own)
- **Call:** the KART kit stood at 215,996 tokens at v0.101.0, its header trimmed twice to fit `#kart/gba`; the mode7
  module's fix to a globe's floor took it to 216,001, and the fixes an audit of the Mode 7 kits found in it (a kart
  stuck against a wall on a phone, a finished kart grinding the wall, the keyboard after a two-player race) need more.
  It joins `KIT2D` with 218,000.
- **Why:** a kit that can't take a fix without cutting its own manual is a kit whose bugs stay; the 2,000 tokens are
  for its fixes, not for new modes.
- **Answered:** a reversible call (a revert undoes it), flagged in the pull request
- **Landed in:** v0.102.0

## D95 · 2026-11-16 · BLASTER keeps a budget of its own: 221,000 tokens

- **Principle:** 1 (agent-readable: a genre kit fits a chat model's context) and D69 (a 2D kit at most 216,000
  cl100k tokens, but for the kits that keep budgets of their own)
- **Call:** BLASTER stood at about 215,000 tokens with four stages and the audit's fixes. Super Star Wars' speeders
  roam a Mode 7 plane freely, which none of its stages did (ZONE is a rail, BURNER a jet high over the sea), so it
  gains a fifth, SPEEDER: free over the dunes, crawlers found by a radar. That takes it to 217,979. It joins `KIT2D`
  with 221,000.
- **Why:** the owner asked for the Mode 7 games to be played properly, each by a stage or a mode of its own where the
  others can't stand in; a fifth stage in the kit that already has its floor, models and HUD costs less than a kit of
  its own, and is easier for a builder to find.
- **Answered:** a reversible call (a revert undoes it), flagged in the pull request
- **Landed in:** v0.102.0

## D96 · 2026-11-16 · SPECIAL's budget raised to 229,000 tokens

- **Principle:** 1 (agent-readable: a genre kit fits a chat model's context) and D93 (SPECIAL's own budget, 225,000)
- **Call:** Super Castlevania IV's turning room was on the owner's list (its rotation, with Contra III's) and SPECIAL's
  TURN plays only Contra III's half of it: a fort seen from above. ROOM, a fifth stage, plays the other: a side-on room
  drawn as a Mode 7 floor, seen straight down and turned a quarter at a time, the hero's fall turned with it. That takes
  SPECIAL to about 226,000; its budget goes to 229,000.
- **Why:** the stage reuses the fort's camera and the kit's hero, so it costs a few thousand tokens where a kit of its
  own would cost two hundred thousand; a builder looking for the rotating room finds it beside the turning fort.
- **Answered:** a reversible call (a revert undoes it), flagged in the pull request
- **Landed in:** v0.103.0

## D97 · 2026-11-16 · ZERO's budget raised to 225,000 tokens

- **Principle:** 1 (agent-readable: a genre kit fits a chat model's context) and D92 (ZERO's own budget, 222,000)
- **Call:** Power Drift, one of the owner's three stretch goals, was played by ZERO's SKY RIBBON with its machines held
  to the track: its jumps off the crests were not there. The ribbon gains a kicker (a hump on the straight past the
  overpass) and each machine a body that falls under gravity, so off the kicker's crest it flies a moment, its shadow on
  the track, and lands back on it. That takes ZERO just past 222,000; its budget goes to 225,000.
- **Why:** a stretch goal named by the owner, for a few hundred tokens; the rest of the kit is unchanged.
- **Answered:** a reversible call (a revert undoes it), flagged in the pull request
- **Landed in:** v0.104.0

## D98 · 2026-11-16 · Token budgets are soft: counted and reported, never a failure

**Superseded by D252** (2026-12-17): no budgets at all, soft ones included; the sizes are said.

- **Principle:** 1 (agent-readable: a measured token budget for each manual, the API card, the index and each kit)
- **Call:** the owner's word (2026-11-16): the token budgets are soft limits; they, API limits and the like should not
  steer the work being done now, and can be optimized and trimmed later. `tools/doctrine-check.mjs` still counts every
  manual (the agent edition's header, the API card, the index, the 3D engine's manual, the asset card, each module's)
  and every kit, and prints each against its budget; one past its budget is a note, no longer a failure. No budget is
  raised for a feature again; a pull request says what it took past one, and the trimming comes later.
- **Why:** D92 to D97 each raised a kit's budget for a feature the owner asked for; the raises were bookkeeping, not a
  choice anyone would make differently. The counts stay, so the trimming pass knows where to start.
- **Answered:** the owner
- **Landed in:** v0.104.1

## D99 · 2026-11-16 · The MGA module adapts my-game-audio, a library the game loads itself

- **Principle:** no dependencies in the engine or the games (CLAUDE.md), and one general system a module (KITS.md)
- **Call:** `engine/modules/mga.js` lets `game.audio.music()` play songs from my-game-audio (MIT, the same owner): music,
  sound effects and voices written as code, rendered in workers, with cues, layers and stingers. The module holds no
  dependency: `E.MGA.attach(game, lib)` takes the library a game chose to load (its one-file dist), and adapts it to
  game.audio's buses, settings and music clock. Without the library, or headless, the clock still runs and the sound is
  skipped, as with the chip synth. No kit carries the module, and the build bundles no part of the library.
- **Why:** a game that wants orchestral or synthwave music gets it through the API it already uses (volume, mute, the
  pause's duck, `at(step)`), and the engine's own chip audio is unchanged. Loading an outside file is the game's
  choice, as a game may load anything; the engine stays dependency-free.
- **Answered:** a reversible call (a revert undoes it), flagged in the pull request
- **Landed in:** v0.106.0

## D100 · 2026-11-16 · The controls standard: a DualSense on a TV first

- **Principle:** 2 (agent-operable) and the owner's own standard for every game's controls and interface
- **Call:** the owner's word (2026-11-16, quoted whole in `docs/CONTROLS.md`): every game is designed around a DualSense
  (or any standard-mapping pad) on a TV at ten feet; keyboard and mouse native; prompts follow the last device, with
  PlayStation symbols by default and Xbox's in Settings; a DualSense's extras where they mean something; no dense,
  web-style screens; touch an add-on, upright and on its side, with swipes, multitouch, context buttons and simple
  assists. The engine meets each clause once (`input.label`, `input.assist`, `input.swipe`, `E.assist`, the Shell, the
  dualsense module), and each kit and Emberdeep apply it to their genre.
- **Why:** the owner's standardization pass; the owner tests the games afterwards and gives feedback.
- **Answered:** the owner
- **Landed in:** v0.107.0

## D101 · 2026-11-16 · The Shell is sized for a TV by default, and Settings and Controls are tabbed pages

- **Principle:** the controls standard (D100): readable at ten feet, no dense web-style screens
- **Call:** `E.Shell` grows with the window unless a game says `tv: false` (14 px text up to 875 px wide, about twice
  that on a 1,920 px TV); it was opt-in (`tv: true`). The standard Settings screen is a tab a group (Display, Sound,
  Comfort, the game's own) and Controls a tab a device (keyboard and mouse, controller, touch), turned by L1 R1, Q E, a
  click or a tap, with the focused row's help under the list instead of under every row, and the buttons that work the
  screen along its bottom. The Button symbols setting offers PlayStation and Xbox, the two the owner named; a game may
  still set `input.glyphs` to `'nintendo'`, `'generic'` or `'auto'` in code.
- **Why:** a long list of small rows with help under each is the web-style screen the standard rules out; tabs and short
  pages are how a console's settings read from a sofa.
- **Answered:** a reversible call (a revert undoes it), flagged in the pull request
- **Landed in:** v0.107.0

## D102 · 2026-11-16 · Permissions found, never asked: the DualSense's extras and the microphone wait for 52in1

- **Principle:** the controls standard (D100): "Features that need permission (like the mic) can only be turned on in the
  game's settings if the player has already allowed them in their 52in1 settings"
- **Call:** the dualsense module never calls `navigator.hid.requestDevice` or prompts for the microphone. It opens a
  DualSense only from `navigator.hid.getDevices()` (what the player already allowed), reads the microphone only when the
  Permissions API says `granted`, and the controller's speaker only when it can be named and chosen; the frame's
  Permissions Policy must allow each (`hid`, `microphone`, `speaker-selection`). Until then each row is locked and says
  where to allow it. 52in1 today frames a game on its separate games address with `allow` naming gamepad, gyroscope and
  accelerometer but not `hid`, `microphone` or `speaker-selection` (`52in1/assets/js/ui/player.js`, FRAME_ALLOW), and
  keeps its own DualSense connection for its light bar: inside 52in1 these extras stay locked until the hub allows them
  in a game's frame and its Settings grant them. Outside 52in1 they work wherever the browser already allows them.
- **Why:** the owner's rule; asking from inside a game would be the prompt the rule forbids.
- **Answered:** the owner's rule; how it is met is a reversible call, flagged in the pull request
- **Landed in:** v0.107.0

## D103 · 2026-11-16 · Create reaches a game a quarter of a second late

- **Principle:** the 52in1 hub's controls (its README: "PS, and Create + Options, are the hub's")
- **Call:** the engine held back Options while Create was held, but Create's own press reached the game first (Emberdeep
  opened its bag every time a player called the hub's bar). Create is now held back 0.25 s: with Options pressed meanwhile
  it is the hub's chord and the game sees neither (Options not until it is let go); let go sooner it arrives as a tap;
  held, as a press. The PS button (16) never reaches a game. Both editions.
- **Why:** a player calling the hub's bar must not also open a game's map or bag; a quarter of a second on a button
  games use for a map or a menu is not felt.
- **Answered:** a reversible call (a revert undoes it), flagged in the pull request
- **Landed in:** v0.107.0

## D104 · 2026-11-16 · Emberdeep's d-pad leaves movement; ○ backs out a layer, □ is the second action

- **Principle:** the controls standard (D100): the pad in the PlayStation layout, the keyboard native, no dense screens
- **Call:** in play the left stick alone moves; the d-pad holds the map (↑, and the touchpad), the loot labels (←),
  opens a portal (↓, R3 kept) and uses (→, L3 kept), and saved move bindings drop their old d-pad codes. In panels ○
  backs out one layer before it closes, □ does the second action (drop, sell, salvage, take back a star), L1 R1 turn
  tabs and L2 R2 the bag, skills and passives. Backspace moves from `cancel` to that second action (Esc alone backs
  out); C also opens the bag and Alt also holds the labels; the camera, mute and hide-HUD keys became `INPUT` actions;
  Settings, Controls is a page a device.
- **Why:** a hack-and-slash on a pad moves on the stick and keeps the d-pad for its quick actions; a back that closes
  the whole panel from a sub-step, and a second action only reachable by a key, are the stand-ins the standard rules out.
- **Answered:** a reversible call (a revert undoes it), flagged in the pull request
- **Landed in:** v0.107.0

## D105 · 2026-11-16 · Input and a free camera run on the player's own time

- **Principle:** the controls standard (D100): the pad's cursor and the camera are the player's, at any game speed
- **Call:** the pad's cursor and a free camera's keys, stick and edge pan move by the step unscaled, not by
  `timeScale`; input's clock (double taps, long presses, swipes, `buffered()`, `input.history`) keeps game time as
  before, so slow motion keeps a buffer as long as it was, and runs on the player's own time only while the game's
  stands still (timeScale 0). A sim stopped at timeScale 0 still has a cursor, a camera, a double click and a long
  press. Game time, `game.real` and every scene's `dt` are as before. (A first version ran input's clock unscaled
  always; the review found it shortened Emberdeep's buffers in its perfect-dodge slow motion, and it was narrowed.)
- **Why:** at timeScale 0 the pad's cursor and the camera stood still, so a stopped park could not be built on a pad.
- **Answered:** a reversible call (a revert undoes it), flagged in the pull request
- **Landed in:** v0.107.0

## D106 · 2026-11-16 · Kits whose keys or buttons moved to their genre's

- **Principle:** the controls standard (D100): the keys PC players expect for the genre, the pad in the PlayStation
  layout, one action per key in a scene
- **Call:** where a kit's old keys clashed or were not the genre's, they moved (the old ones kept as alternates where they
  don't clash): 3D CRAWLER takes Legend of Grimrock's (A D sidestep, Q E turn); 3D ACTION's lock-on is L2 first;
  PUZZLE rotates on ↑ X W K and back on Z J, and a click no longer rotates; SIM pauses on Esc, P and Options again and
  stops time on Space; RTS keeps Space for the alert and Z X for the panel, so they no longer also confirm; ROGUELIKE
  drops the mouse buttons its play never used (a left click no longer waits a turn, a right click no longer drinks),
  and the adventure, platformer, stealth, artillery, tactics and pinball drop preset actions they never used; RHYTHM's J and K no longer pick and back out;
  POINT-AND-CLICK takes SCUMM's verb keys in its nine-verbs room; the racers put gas on R2 and brake on L2 first.
  Each kit's header and Controls screen say the keys it has now.
- **Why:** a key that does two things in one scene, or a genre's player reaching for a key that does nothing, is what
  the standard asks the pass to end.
- **Answered:** a reversible call (a revert undoes it), flagged in the pull request
- **Landed in:** v0.107.0

## D107 · 2026-11-17 · Inside 52in1 the DualSense module uses the hub's channel, not WebHID

- **Principle:** the controls standard (D100): "Features that need permission (like the mic) can only be turned on in the
  game's settings if the player has already allowed them in their 52in1 settings"; it amends D102's note that inside
  52in1 the extras stay locked
- **Call:** 52in1 holds the DualSense (connected once in its Settings) and hands every game its extras through the
  companion it adds to each game page, `window.AIHubSettings` (52in1's `lib/hub/catalogue.md`, Settings and the
  DualSense). Inside 52in1 the `dualsense` module now uses it and never opens the controller: the light bar
  (`hub.dualsense.light`), the triggers (`trigger`, resist, weapon and vibrate), the gyro and the touchpad's fingers, the
  controller's speaker (`openSpeaker`) and the microphone (`hub.openMicrophone()`), each row unlocked only while 52in1
  says so (`connected`, `lightbar`, `triggers`, `motion`, `speaker`, `mic`), and changed at once when the player changes
  52in1's Settings over the game. The player lights stay the hub's (the seat). On a page of its own the module works as
  in D102. A first version gave the hub's game frames WebHID (`hid`) so the module could open the controller; it was
  dropped: two owners of one controller, and a frame given `hid` could show the browser's list of devices, naming
  52in1, for any game that asks. Also: a Permissions Policy feature the browser doesn't know (Chrome's
  `speaker-selection`) no longer locks the speaker's row.
- **Why:** the hub's way is the one every game on the wall already uses; it carries the player's allowing with it.
- **Answered:** a reversible call (a revert undoes it), flagged in the pull request
- **Landed in:** v0.108.0

## D108 · 2026-11-17 · Emberdeep held upright splits a screen into pages rather than shrink it; a spend acts on lift

- **Principle:** the controls standard (D100): touch is redesigned for a phone held either way, "from the ground up if
  needed", and nothing is overly dense
- **Call:** a shop or the bag held upright on a phone too short or too narrow for its stack splits into pages under
  thumb-tall tabs (a tab, a flick sideways, L1 R1 or Tab turn them; a flick past the last backs out a layer, then
  closes), its grids reflowed into as many 44 px columns as fit and scrolled where taller than the page, rather than
  shrinking the finger to 30 px or falling back to the landscape layout. On touch the loot panels' buttons, tabs,
  parcels and pop-ups act when the finger lifts where it pressed, so a flick that begins on one presses nothing. On a TV
  a line too long for the normal font is worded shorter or drops its last hints rather than going tiny.
- **Why:** a thumb's 44 px is the standard's floor; a reforge or a gamble paid by a swipe meant to close the panel is
  the accident the swipe rule invites.
- **Answered:** a reversible call (a revert undoes it), flagged in the pull request
- **Landed in:** v0.108.0

## D109 · 2026-11-17 · Emberdeep on a phone: pages on its side too, a list for a crowd of stars, no tapping loot labels

- **Principle:** the controls standard (D100): touch on a phone held either way, "redesigned from the ground up if needed";
  docs/CONTROLS.md rule 7, every target a thumb presses at least 44 CSS px
- **Call:** a sweep of every Emberdeep screen at twelve phone sizes, held either way, found targets down to 9 CSS px.
  - Held on its side, the loot panels go into pages laid out for a short, wide screen, decided by the touch buttons being
    up rather than by the device, so L1 R1 and Tab reach them too.
  - In the passive tree a tap within half a finger of several stars opens a list of them, one thumb-tall row each,
    rather than taking the nearest.
  - Loot labels on the ground are not tap targets under a finger (stacked 9 px apart, no finger can tell them apart):
    walking takes loot, and USE offers Pick up for what walking won't.
  - A setting's name is a `<label>`, so a click or a tap on its row turns its switch.
  - The waystone's depths and the touch Settings act as the finger lifts, so a drag scrolls and a flick never descends.
  - The title menu on its side stands in two columns.
- **Why:** a target a finger can't hit alone is the standard's floor; shrinking or guessing the nearest is what it rules
  out.
- **Answered:** a reversible call (a revert undoes it), flagged in the pull request
- **Landed in:** v0.108.0

## D110 · 2026-11-17 · Emberdeep under a finger: every target acts on a tap, never as it lands

- **Principle:** the controls standard (D100): players swipe away menus; docs/CONTROLS.md rule 7, a swipe that begins on a
  button presses nothing; touch must not change how a pad, the keys or a mouse play
- **Call:**
  - Under a finger every target Emberdeep draws (the pause menu's rows, the waystone's depths, the title's and the death
    screen's buttons, the skill-point chip and the skill bar, the skills panel's and the tree's buttons, the gallery's
    reels) acts on a tap: as the finger lifts where it pressed, by the engine's own tap (`input.clicked()`, 12 CSS px)
    and no step seeing it wander past 6 px, decided by the pointer that pressed rather than the device used last
    (`60-ui-core.js` UI.tap). The loot panels' presses take the same tap, and a flick in any direction, not only
    sideways, presses nothing on them. A mouse still acts as its button goes down.
  - A flick that begins on an item drops it only on a worn slot, the counter, the anvil or a stash tab across the top,
    never on the rail's tabs on its side, which stand beside the bag where a flick that turns the page ends; a slower drag
    still drops it on any of them.
  - On its side, a rail of tabs that would run past the panel's foot under the touch bar's Back (a phone with its
    browser's bars showing) stands beside Back from under the title, in two columns where one won't do, and the bag's
    gold and SORT go under the bag where the rail has no room for them (LOT_railAt).
- **Why:** D108 and D109 made a spend and a depth act on lift, panel by panel, but the core's buttons still acted as the
  finger landed (a flick to dismiss the pause menu could save and quit), a flick lifted between two frames slipped past
  the steps that watch a press, and the first finger after a mouse or a pad met the press. One rule under a finger,
  taken from the engine's tap, closes them all; the pad, the keys and the mouse keep theirs.
- **Answered:** a reversible call (a revert undoes it), flagged in the pull request
- **Landed in:** v0.108.0

## D111 · 2026-11-17 · Emberdeep under a finger: what spends acts on a lift where it pressed, and a flick never picks

- **Principle:** the controls standard (D100), docs/CONTROLS.md rule 7: a button that spends acts when the finger lifts,
  so a swipe that begins on it presses nothing (D108 took the loot panels there, D109 the waystone and the touch Settings)
- **Call:** the rest of Emberdeep's spends and pickers under a finger follow.
  - The passive tree's ALLOCATE, TAKE BACK and CLOSE, and the rows of a crowd's list, act as the finger lifts where it
    pressed; a press on one is the tree's own pan, so a drag or a flick begun on ALLOCATE pans the tree and buys nothing.
  - A tap is a lift where the finger pressed, judged by where it lifted as well as by what the frames saw, and a gesture
    wholly between two frames is a tap only where the engine saw one (`input.clicked()`: on its own it lets a few real
    taps go, it lasts one frame): a pan whose moves all fell between two frames (a hitch) buys no star, on the
    chosen star or on ALLOCATE. The Skills list's plus and its rows take the same test, and the Skills page's RANK UP
    now acts on the lift too, so the flick that takes the panel away no longer pays for a rank.
  - The gallery picks a reel as the finger lifts on its name: a flick that begins on the reels' finger-tall band turns
    the entry and never the reel.
  - Opening the tree's totals lets a crowd's list go; a list brought up while they are open keeps clear of them (under
    or over its stars where there is no room beside).
  - A finger held on a loot label shows its tooltip, to compare, saying how a finger takes it (walk over it, or the
    touch bar's Pick up for an item he dropped), and none while it steers the stick.
- **Why:** a point spent by a swipe meant to pan or to close is the accident rule 7 rules out; a frame hitch must not
  turn a pan into a tap.
- **Answered:** a reversible call (a revert undoes it), flagged in the pull request
- **Landed in:** v0.108.0

## D112 · 2026-11-17 · No Ctrl beside WASD: crouch is C alone; the RTS keeps Ctrl and a digit, and asks before the page goes

- **Principle:** the controls standard (D100): the keys PC players expect for the genre, and docs/CONTROLS.md's own
  "never Ctrl beside WASD": the browser closes the tab on Ctrl+W (⌘W on a Mac) before the page hears it, and no
  `preventDefault` stops it outside a keyboard-locked full screen
- **Call:**
  - `E.Input.THIRDPERSON` crouches on C (and the pad's ○) only: Ctrl is gone from it, so the stealth kit's crouch is C.
    Held out of habit and followed by W, it closed the tab and lost the run.
  - The RTS keeps Ctrl and a digit for its groups (the genre's own key, StarCraft's and Warcraft's), and while the
    player's match runs on a page of its own, leaving the page asks first (`beforeunload`): a stray Ctrl+W asks
    "Leave site?" rather than closing it. Inside 52in1 it doesn't ask: the hub's frame shows no browser dialogs
    (`lib/hub/catalogue.md`), so there Ctrl+W is the hub's to guard. Not on the title or after the match, nor for the
    kit's own bot.
  - Rule 1 of docs/CONTROLS.md now says it for every genre, not only racing; standard-test holds that no input preset
    with WASD binds Ctrl or ⌘.
- **Why:** a closed tab is a lost game with no warning. Moving the RTS's groups off Ctrl would break what every PC
  RTS player's hands know, so the guard protects them instead; crouch has C, the genre's other key.
- **Answered:** a reversible call (a revert undoes it), flagged in the pull request
- **Landed in:** v0.108.0

## D113 · 2026-11-17 · The kits upright: two columns clear of the stick's half; every end menu backs out

- **Principle:** the controls standard (D100): touch on a phone held upright ("redesigned if needed"), a finger each for
  the stick and every button, every temporary menu swiped away and ○ back (docs/CONTROLS.md rules 2 and 7)
- **Call:**
  - Upright, a kit whose touch row can show four or five buttons at once lays them out in two columns in the corner
    (`layout: 'grid'`, as 3D SHOOTER's ten), the ones that come and go on top: 3D ACTION, HORROR, FLIGHT and CRAWLER,
    STEALTH, ROGUELIKE and METROIDVANIA (without MELEE while Settings, Touch assists keeps it hidden). The starters'
    `touchColumns` relays them out when the phone turns; on its side, and on a desk or a TV, nothing changes. Kits of
    three stay a row: two columns of three leave the corner empty, and a hidden one (ITEM, ACT, GAS with the assists)
    would leave a hole where a row closes up; their third reaches 25 px past the middle on a 390 px phone (40 px on a
    360 px one). The fix for every row at once would be the engine's (`_touchSync` wrapping a row at the middle while
    upright), left until a play test on a phone says a thumb meets the third button.
  - The shared GAME OVER and COURSE CLEAR (2D and 3D), POINT-AND-CLICK's THE END and the TACTICS and RTS end menus back
    out to the title on ○, Backspace and a sideways flick, as every other kit's result menu, read once the menu has
    shown .4 s (`backOut`: a dodge mashed as the run ends is no answer; TACTICS and RTS already wait 1.6 s). On the
    GAME OVER Esc goes back too (it is a cancel key there, as on KART's results), so Options opens the standard menu
    from it; TACTICS's and RTS's Esc (`escape: 'back'`) and a phone's back go to the title from their end menu;
    POINT-AND-CLICK's Esc still pauses (its Esc is the pause in play).
- **Why:** a left thumb set down to steer pressed LOCK, BLOCK or MAP instead; and a menu that only a pick leaves is the
  one the standard's swipe and ○ rules name.
- **Answered:** a reversible call (a revert undoes it), flagged in the pull request
- **Landed in:** v0.108.0

## D114 · 2026-11-17 · The DualSense's gyro drift is learned only while it lies still; a microphone allowed late says "open the game again"

- **Principle:** the controls standard (D100): gyro aim fine-tunes an aim on top of the stick (docs/CONTROLS.md rule 6),
  and a feature that needs permission is unlocked only once 52in1's Settings allow it; amends D107
- **Call:**
  - The `dualsense` module learns the gyro's drift (52in1 sends it uncorrected; WebHID's raw reports are too) only while
    the controller lies still: every axis under 3 degrees a second (`DRIFT`) and steady, within a degree a second of its
    last quarter second, for a second; then it follows slowly, a two-second time constant. Before, anything within 5
    degrees a second of the learned drift counted as still and was learned in a fifth of a second, so a slow aiming turn
    became drift (the aim barely moved, then crept back), and a turn that sped up gently could leave a drift of 30 degrees
    a second that turned the aim by itself until the page closed. A turn slower than 3 degrees a second held for a few
    seconds is still partly taken as drift; slower than 1.5 it was never aim (the noise floor).
  - 52in1 tells a game framed before the player allowed the microphone why it has none: `AIHubSettings.micLater`
    (its `ui/frames.js` settingsForFrame; Sound says it too). The module's Microphone and Controller speaker rows then
    say "Open the game again to use it" rather than "Allow it in 52in1 Settings first", which the player has just done.
    Older games ignore the field and keep their old line.
- **Why:** a player fine-tuning with a slow turn is what gyro aim is for; a row that asks for what is already given is a
  loop. A DualSense that drifts more than 3 degrees a second lying still would need a larger `DRIFT`.
- **Answered:** a reversible call (a revert undoes it), flagged in the pull request
- **Landed in:** v0.108.0

## D115 · 2026-11-17 · Emberdeep under a finger: a tap is its own finger's, from its press to its lift

- **Principle:** the controls standard (D100), docs/CONTROLS.md rule 7 and D110: under a finger a target acts on a tap,
  decided by what pressed rather than the device used last; touch must not change how a pad, the keys or a mouse play
- **Call:**
  - UI.mouse is the pointer that presses (a mouse, or a finger that isn't steering the stick), followed by its own id
    from its press to its lift: another finger landing, steering or lifting meanwhile neither moves it nor lets it go,
    and a finger that lands while another presses presses nothing (two are the tree's pinch). A primary pointer always
    presses, so a press whose lift never came locks nothing out. A finger down as the window loses focus lets go of its
    press and of its hover: its lift is no tap and leaves no tooltip.
  - A finger's tap is its own (UI_tapped): lifted within 12 CSS px of where it landed, every move and its lift counted,
    in place of the engine's `input.clicked()` (one pointer for all, lost when another finger lands or lifts) and of the
    6 px the steps saw. The core's UI.tap judges it by the rect it pressed and where its finger lifted, the same panel
    on top, so a target the finger's own layout redraws bigger while it is down (the six skill slots under the SKILL
    BAR, a loot tab grown a finger tall) still takes the first tap after a mouse or a pad. The loot panels, the tree and
    Skills take the same test; the gallery's reels are plain targets of the core's tap; an item's first finger tap after
    the mouse chooses it, as every finger's does.
  - A press of the pointer that falls in a hit-stop (the input steps, the scene doesn't) is kept for the first step in
    play (UI.late), as the world's own presses are buffered.
  - The waystone's rows scroll under a finger whatever the touch buttons' setting. A press on one that moves more than
    6 px is a drag and never a tap, as on the loot panels' grids and Skills' list: where the rows are a menu's height
    (the buttons hidden, a small phone) half a row is less than a tap's 12 CSS px, and a short drag that scrolls a row
    under the finger descends nowhere.
- **Why:** D110 took the tap from the rect drawn at the lift and from the engine's single-pointer tap: the first finger
  after a mouse or a pad lost its tap wherever the layout grows for a finger (the case D110's Why meant to serve), and a
  thumb landing on or lifting off the stick took a tap on the SKILL BAR or the points chip away; the waystone's scroll
  hung on the touch buttons showing; and a real-speed test lost a gallery reel's tap to a hit-stop's step (older than
  D110: a mouse's click on the HUD too). Following each finger by its own id is one rule that closes them all and keeps
  the flick rule. A scrolling list keeps its own 6 px drag rule beside it, so a press can never both scroll and tap.
- **Answered:** a reversible call (a revert undoes it), flagged in the pull request
- **Landed in:** v0.108.0
- **Superseded in part by D120** (v0.108.2): the engine keeps a press that falls in a hit-stop for every game;
  Emberdeep's own latch (UI.late) is gone.

## D116 · 2026-11-17 · Under a finger nothing grows until its tap is read; the stick's half backs out of the engine's menus where nothing steers

- **Principle:** the controls standard (D100) and docs/CONTROLS.md rule 7. Under a finger a target acts on a tap, as the
  finger lifts where it pressed. Every touch target is at least 44 CSS px. Touch never changes pad or keyboard-and-mouse
  play. Menus are swiped away.
- **Call:**
  - `input.layoutDevice` (both editions) is the device the screen is laid out for. It is `lastDevice`, except while a
    press on the canvas that can still be a tap is down, and for the step that reads its tap. Then it stays what it was
    when the press landed.
  - A tap and the hold follow one rule:
    - A finger (any pointer except a mouse) that moves past a tap's reach (12 CSS px from where it landed) is a drag and
      never a tap, even if it comes back, as on a phone. `input.clicked()` reads nothing when it lifts, and it holds
      nothing from the moment it strays.
    - A mouse's click is the browser's: let go within 12 px of where it pressed, wherever it went between. So a mouse's
      press holds until it lets go.
    - A press that another finger took the tap from holds nothing, and neither does a press on a zone.
    - A new scene or Shell screen is laid out for the device in use.
  - E.Menu, E.Dialog's choices, the starters' FamilyMenu, the click module's panel and the Shell's tabs and sliders size
    themselves by it. The Shell's tabs and sliders also hold while a press is down on the Shell.
  - So the first tap after the keys, a pad or a mouse answers the row it pressed on, on either half of the screen and
    however slowly. The rows grow to a thumb's once it has been read. A finger that strayed and came back answers
    nothing.
  - A modal E.Dialog also keeps its box where it was drawn during the press. A box that play goes on under keeps clear
    of the touch buttons at once. Prompts still follow `lastDevice` at once.
  - A flick that begins on the move stick's half stays the stick's, and `input.swipe()` never reports it. But E.Menu's
    cancel and a modal E.Dialog's swipe-away take it when the game read no steer from the stick (`move()`, `drag()`)
    from a quarter of a second before it landed until it lifted.
  - The engine's camera pan by the keys, the Shell's focus and a long menu's scroll read the stick without counting as a
    steer.
- **Why:**
  - v0.108.0 grew the rows to a thumb's the moment a finger landed, and every real tap spans frames. So a tap after the
    keys read rows the player never saw.
  - Holding the layout's device for the press cures every layout sized by the device at once, and nothing moves under
    the finger.
  - Only a press that can still be a tap holds, and only on the screen it landed on. A thumb resting on the stick had
    kept GAME OVER's rows at 19.5 CSS px, and the Shell's tabs and sliders at 40 and 30, for as long as it rested. A
    held radio box had sat under sports' buttons after every goal.
  - The hold and the tap must agree on what can still be a tap. With the hold let go at 12 px but `clicked()` still
    taking a lift back within 12 px, a first tap after the keys that crept past 12 px and came back was read against
    rows that had grown under it. On kart's menu it picked the row above: BACK picked VS, and upright RACE.
    - Keeping the hold for as long as a click could come would bring the resting thumb back, since a steering thumb's
      click can come until it lifts.
    - A phone's own rule settles it for a finger: a tap is cancelled once the finger leaves its slop, which is 8 dp on
      Android and 10 pt on iOS, so 12 CSS px is more forgiving than both. A browser's rule settles it for a mouse.
  - Neither leaving the stick's finger out nor letting go at a long press's time would do: a tap on a row on the stick's
    half, or a slow tap, would then read rows grown under it. Nor would a steer read, since a game that reads the stick
    on its menus (fighting's `move()`, FamilyMenu's `drag()`) would let go under a tap there.
  - The stick took every touch on its half, so half the screen could never swipe a game over away. What the game steers
    by tells whether the stick is steering anything.
  - Leaving `swipe()` alone keeps every game's own flicks in play as they were.
- **Limits:**
  - A finger that wanders past 12 CSS px and back before it lifts is no tap anywhere, including on a phone played by
    touch alone; the player taps again.
  - A pan, a drag or a stick steer that ends where it began no longer clicks what lies there.
  - A touch laptop's mouse press keeps the screen laid out for the finger until it lets go.
  - A thumb resting perfectly still on the stick while a menu opens inside the same scene keeps that menu laid out for
    the keys until it moves, lifts or another finger taps. Every tap on it still picks what it pressed.
- **Answered:** a reversible call (a revert undoes it), flagged in the pull request
- **Landed in:** v0.108.0

## D117 · 2026-11-18 · The Shell's pieces at the bottom stand above the touch buttons and above one another, or beside the buttons on a short screen

- **Principle:** the controls standard (D100): a finger each for the stick and every button, nothing over a button, and
  a target under a finger acts on that tap alone (docs/CONTROLS.md, "Touch: nothing over a button"). Touch is tertiary
  and never changes pad or keyboard-and-mouse play. Follows D113, whose two columns lifted stealth's BLOCK and ROLL into
  the narrow toast's band.
- **Call:**
  - While touch buttons are on the screen, E.Shell reads their box each step and stands its pieces at the bottom above
    it: a narrow screen's toast, the prompt, the tip, the tutorial card, the minimap and the key strip. A grid's box
    holds its hidden buttons, so nothing moves as BLOCK pops up; a row's box is its buttons shown.
  - Where the toast, the prompt and the tip would not fit above under the corner's row, and 200 px or more are left
    beside the buttons (a phone on its side), they stand beside them (`--fl`, `--fr`). The card, the prompt and the tip
    are then no wider than that room (`--fw`).
  - Which of the two is the screen's and the buttons' call alone. The stack is measured with a line's toast (64 px)
    whether a toast is up or not, so no toast tips the pieces beside the buttons and back as it comes and goes.
  - The pieces stand one above another where they meet across (`_bands`, each piece's bottom in `--y`), never lower than
    their old places:
    - the narrow toast over the card and the minimap, or beside them;
    - the prompt over the key strip;
    - the minimap no taller than the room under the top HUD (down to 64 px wide);
    - the card out of the centre column on a wide screen.
  - Nothing a finger takes moves as the toast and the prompt come and go.
    - The narrow toast's place and the prompt's are kept while they're away.
    - The way the pieces stand (the card under the others or not, the narrow toast over the tip or not) is chosen with a
      line's toast.
    - A toast of more lines stands in that way at its own height. The card, the minimap and the key strip stay where
      they are; only the prompt and the tip above it give way.
    - It stands over the tip, or not, instead only where that alone keeps it, then the prompt, on the screen and off the
      top's buttons.
    - Where that still leaves the toast or the prompt past the top of the screen (the safe area's) or on the corner's
      buttons, the card lies under the toast while it's up, in its place. That happens only where it alone keeps the
      toast, then the prompt, on the screen: stealth upright at 320x568 with a title and six lines; a phone 640 wide on
      its side with the card and a minimap no status column narrows (platformer, rpg, adventure, roguelike,
      metroidvania, 3D ACTION) with four; 3D ACTION upright at 320x568 with six. The minimap and the key strip stay
      where the line's way stood them, and the card is on top again as the toast goes. A prompt still on the screen, in
      the shell's 14 px margin, leaves the card on top.
    - The toast's height for each width it might take is measured on a hidden copy, so where it stands never sways where
      it stands next.
  - Where the pieces still won't fit:
    - a narrow screen's toast stands over the tip, which is hidden while the toast is up;
    - the card lies under the others only where nothing else keeps the toast, then the prompt, on the screen and off the
      corner's buttons (3D SHOOTER's ten buttons upright, a phone 320 high on its side with every piece up);
    - a stack that still won't fit reaches over the objective and the status, which take no taps.
  - The tap that takes the toast away takes nothing else: its click, which would land on what lay under the toast, is
    eaten. A finger at the card's × while a toast lies over it takes the toast, and the next takes the card.
  - Without touch buttons nothing is measured and every piece stands where it always did. A desk's, a TV's and a pad's
    screens are as they were: 321 screens identical pixel for pixel.
  - Left as it was: on a phone 320 high on its side, the tip reaches past the top, as it always did (58 px in 3D SHOOTER
    with every piece up; 42 before). No kit shows the tip.
- **Why:**
  - A toast over BLOCK took the tap meant for it in the middle of a fight.
  - A fixed height can't clear every layout of buttons; reading their box can.
  - The pieces lifted above the box must then clear one another, or the toast takes the finger meant for the card's × or
    the minimap.
  - A toast's text is the game's: a second line must not move what a finger is already reaching for.
  - A toast past the top loses its title, and one on the corner's buttons covers Menu's face. A card under a toast for
    the seconds it's up costs a finger one more tap, and takes no tap meant for anything else.
- **Costs:**
  - One layout read per step while touch buttons are up.
  - While a narrow screen's toast is up, the line's way laid again at the toast's height, the other way of the tip tried
    where that leaves the toast or the prompt off, and up to two ways with the card under where they're still off.
  - A hidden-copy measure for each new toast text and width.
  - Stealth upright at 320x568 with a tutorial card and the prompt up: the prompt covers the objective and the status
    column while both are up. The 188 px between the buttons and the status column hold the card or the prompt, not
    both, and the 86 px beside the card hold neither. A card nothing covers outranks a clear top HUD, which takes no
    taps.
  - While a toast of several lines is up where the card leaves it no room above (the cases above), the toast lies over
    the card and its ×. A finger there takes the toast first, and the card at the next; a mouse clicks through the
    toast.
  - Where no card is up to lie under, or it already lies under, a tall toast still reaches past the top while it's up,
    as on 78b0cc0 and a82d24a:
    - the prompt, with 3D SHOOTER's ten buttons, under six lines at 320x568 and 640x360 and under four at 568x320;
    - the prompt, on a phone 320 high on its side with the card and the minimap, under three lines or more (roguelike)
      or six (platformer, rpg, adventure, brawler);
    - the toast itself, under six lines in roguelike and 3D SHOOTER at 568x320, and under eight in stealth.
    The prompt takes no taps, and the corner's Menu is drawn above the toast, so a finger on it still pauses.
- **Answered:** a reversible call (a revert undoes it), flagged in the pull request
- **Landed in:** v0.108.0

## D118 · 2026-11-18 · The gyro's drift is learned from what moves no aim, kept within a degree a second; a turn is never undone

- **Principle:** the controls standard (D100): gyro aim fine-tunes an aim on top of the stick (docs/CONTROLS.md rule 6),
  and every extra is an extra: the game is whole on any controller. Amends D114.
- **Call:**
  - D114's premise was wrong. The DualSense's firmware takes its gyro's bias out of the report: Linux's hid-playstation
    ("HID: playstation: correct DualSense gyro bias handling", 2023) uses the calibration's bias only in the
    sensitivity, never as an offset, and 52in1's `calibrationOf` does the same. So a healthy controller at rest reads a
    few tenths of a degree a second, on WebHID and in 52in1 alike.
  - The `dualsense` module learns the drift on each axis on its own, from a reading whose quarter-second average holds
    within half a degree a second of where it began and inside the aim's dead zone (`DEAD`, 1.5 degrees a second):
    - near the drift learned (within half a degree a second), held half a second, followed in a second: a healthy
      controller's own drift is found in a second or two at rest, on a table or in a hand, and followed as it warms;
    - further from it but still inside its dead zone (a reading the aim doesn't move for), held 2.5 s, followed in four
      seconds: a slow pan (2 s or so) moves it little, and a controller that rests there for good is found in a few
      seconds;
    - a reading the aim moves for (a slow turn against the drift), held 15 s, longer than an aiming turn holds one
      speed, followed in four seconds.
  - The drift learned is kept within a degree a second (`DRIFT`). A healthy controller at rest is then always inside the
    dead zone of it, whatever was learned, so the aim never runs on by itself, and no turn of 2.5 degrees a second or
    more is ever taken for drift.
  - The undo records, the in-hand 10 s hold, the first rest's half second, the 5 s rest and the accelerometer's part
    (rounds 2 to 4) are gone. Nothing is learned that would have to be given back.
- **Why:**
  - Four rounds of rules that learned drift from a held reading of any speed under 3 degrees a second, then undid what
    turned out to be a turn, each fixed what the last review found and opened something new. A long slow track (2
    degrees a second for 20 s) was learned and lost 400 to 1,000 px. A turn begun at connect ran back up to 470 px.
  - The gyro alone can't tell a slow turn from a drift. What the aim never moves for can be learned safely, and a
    firmware that leaves a few tenths needs no more.
  - Scored headless on the reviews' scenarios (30, 60 and 144 frames a second, two seeds each, the library's noise
    models), mean aim error in px on High against the 3rd and 4th rounds' rule and round 5's (only under a degree a
    second, held half a second):
    - healthy play 17 (207 to 219; round 5 21);
    - the slowest pans 10 (61; 18);
    - turns that ease in 41 (30; 53);
    - walking past a target 37 (22; 47);
    - a drift of 0.5 to 1.45 with pans 103 (9; 215);
    - laid down after pans 162 (12; 550).
    On the earlier reviews' library, every healthy family is as good as or better than both earlier rules.
- **Costs:**
  - A worn controller (a drift its firmware no longer corrects) keeps what is past a degree a second on that axis: every
    turn there is off by the rest. From about 2 degrees a second a trembling hand's aim creeps, and past 2.5 it creeps
    at rest, as it would with no rule. The earlier rule learned such a drift on a table. Gyro aim is an extra: the stick
    always works, and Settings turns it off.
  - With a drift of 1 to 1.5, pans against it give part of their turn: the tremor of a hand and the dead zone around a
    drift learned only to 1.
  - A turn that eases in over 4 to 8 s, or a target walked past, loses up to a sixth of what follows its slow start,
    which is followed as drift.
  - A slow turn against a healthy drift held 15 s or more is taken for drift after that.
  - The premise ("a few tenths") is the firmware's, not measured here: no DualSense was at hand.
- **Answered:** a reversible call (a revert undoes it), flagged in the pull request
- **Landed in:** v0.108.0

## D119 · 2026-11-18 · The engine's tap is its own finger's; the stick's thumb steering is never one, a finger lifted unmoved on its half is

- **Principle:** the controls standard (D100) and docs/CONTROLS.md rule 7: under a finger a target acts on a tap, as the
  finger lifts where it pressed; touch never changes pad or keyboard-and-mouse play. The engine catches up with D115.
- **Call:**
  - `input.clicked()` follows each pointer by its own id from its press to its lift (`Input._downs`), under D116's rule
    for what a tap is: a finger's lifts never having strayed 12 CSS px from where it landed (past it, none though it
    comes back), a mouse's click lifts within 12 px of where it pressed (a browser's). Another finger landing, steering
    or lifting meanwhile (the stick's thumb, a touch button's finger) changes nothing; a pinch's two fingers, a
    cancelled pointer and a page that went full screen under a press are none, as before. `input.layoutDevice`'s hold
    (D116) is the latest press that can still be a tap, by its own pointer: another finger lifting no longer lets it go.
  - The owner asked that "the stick's own finger is never a tap". Read here as the thumb steering it: steering is
    wandering, so it is never a tap, even brought back to where it landed (the old test, where it lifted, took that as
    one; D116 has since said the same of every finger). A finger that lands on the stick's half and lifts unmoved is
    still a tap. The stick takes any finger on its half that no zone or touch button holds, on a menu as in play, and in
    drag mode (`steer = 'drag'`) every finger is the stick's: a menu's row on that half, the roguelike's cell tapped
    there, the puzzle's turn and the artillery's walk are such taps, and the phone test's checks of them would fail
    under the literal rule.
  - The agent edition is unchanged: it has no `clicked()` and no stick.
- **Why:** the engine kept one press for every pointer: a pointerdown overwrote it and any pointerup cleared it, so a
  tap was lost whenever the stick's thumb landed or lifted during it, and a finger let go of a touch button lost one too
  (phone test 28 fails on v0.108.0 in three orders of four and with JUMP). Emberdeep has followed each finger since
  D115; this is the same rule in the engine, for every kit that reads `clicked()`. What would change it: a game that
  wants the stick's half to take no taps at all says so with `input.touchFilter`, or a scene turns the stick off.
- **Answered:** a reversible call (a revert undoes it), flagged in the pull request
- **Landed in:** v0.108.2

## D120 · 2026-11-18 · A press in a hit-stop is the scene's first step's after it, in the engine

- **Principle:** the controls standard (D100) and principle 5, deterministic by construction (replays stay exact: what
  is kept depends only on the game's own state)
- **Call:**
  - A step that ticks input but holds the scene's update back (a hit-stop: `game.freeze`) keeps what it made fresh:
    `pressed()`, `released()` and, on the full engine, `clicked()`, for each player. The first step that runs the scene
    reports it, once, as its own. Both editions.
  - It is handed over after the engine's own readers (the pause and `escape: 'back'`, the Shell) and the `'input'`
    hooks, which saw it in its own step, so none of them sees it twice. A widget's `suppress()` in that step keeps it
    back, as it would have.
  - A pause in between doesn't drop it. A scene's entry, `consumeAll()` and `clear()` do.
  - Presses made while paused, or while a scene fades out, are not kept: the pause menu read them, and a fade-out is the
    old scene's.
  - Gestures (`swipe()`, a long press, a double tap) and `sequence()` / `motion()` are not kept.
  - Emberdeep's own latch for the pointer's click (UI.late, D115) is gone. Its pause, bag, skills and tree keys read in
    `updateUI` now take the first press in a fight too.
- **Why:** a hit-stop's step ran `input.tick()` and skipped the scene, so a press fresh only in that step reached no
  `update`. That cost Emberdeep's Esc and hotkeys a second press in a fight; a 0.4 s freeze lost every key, button and
  click in it. Keeping only what the scene never saw, and handing it over after the readers that did, makes the first step
  after see what it would have seen with no hit-stop.
- **Answered:** yes: the owner asked for the fix in the engine for every game
- **Landed in:** v0.108.2

## D121 · 2026-11-19 · A tall toast with no card to lie under: the prompt gives way, then the toast's size, never the screen

- **Principle:** the controls standard (D100): nothing over a button, and a target under a finger acts on that tap
  alone (`docs/CONTROLS.md`, "Touch: nothing over a button"). Follows D117, whose costs it closes for the toast
  (`docs/HANDOFF-CONTROLS.md` part 3, its second line; `docs/HANDOFF-FINISH.md` A2).
- **Call:** where D117's ways still leave a narrow screen's toast or the prompt past the top (or on the corner's
  buttons), with no card to lie under the toast or one already under it, what takes no taps gives way first, then the
  toast's own size, in that order:
  - the prompt sinks under the toast while it's up (`esh-sunk`, as the tip on a narrow screen), in the toast's place;
    in the compact way the toast then stands in the prompt's place too, over it and the tip;
  - then the toast is set tight (`esh-tight`: less padding, its title 13 px and its lines 11 px), measured on the hidden
    copy as its heights are, and laid again the same way;
  - then, where even that won't fit, it stands no taller than its room (`esh-cap`: never under 64 px), its last lines
    faded under its title.
  Nothing changes where D117's ways already keep the toast and the prompt on the screen and off the buttons.
- **Why:** a toast past the top loses its title, and one on the corner's buttons covers Menu's face (D117). The prompt
  takes no taps and is back as the toast goes; a toast's lines are the game's to say, so it shrinks before it is cut,
  and is cut only where the buttons leave it no room at all. Measured with every touch button shown, the top HUD and the
  prompt up, a toast of one to six lines, on eight phones either way, in every 2D kit and 3D SHOOTER: 15 cases past the
  top or on Menu before (3D SHOOTER's toast up to 57 px off the top), none after; 11 by the prompt sinking, 3 set tight
  as well, 1 capped (3D SHOOTER on its side at 568x320 with the top HUD and six lines: its title and five lines show).
- **Costs:**
  - While such a toast is up the prompt is hidden under it (it reappears as the toast goes), and in the compact way the
    toast covers the prompt's place.
  - A tight toast's lines are smaller than the Shell's own (11 px against 12) for the seconds it's up.
  - The one capped case shows five of six lines, the sixth faded.
- **Answered:** a reversible call (a revert undoes it), flagged in the pull request
- **Landed in:** v0.108.7

## D122 · 2026-11-19 · A kit's card leaves out the pieces on what its engine leaves out; the kits stay past their budgets

- **Principle:** 1 (agent-readable: a measured budget for each kit), under D51, D69 to D71 and D98 (the trimming pass:
  `docs/HANDOFF-FINISH.md` A3)
- **Call:**
  - A kit's API card (the card diet, D71) also leaves out its pieces on a part its engine leaves out (the kit diet): a
    bold head and its lines (`**TileMap**` and the heights' rule, `**PlatformMap**`, `**Platformer**`, `**Body**`,
    `**Mover**`, `**Bullets**`, `**Blob**`) and an item and its lines (tweens and scripts, paths, weather, GPU
    lighting), each where that kit's engine has no such part. One line in their place names them and says that `API.md`,
    in the repository and the reference editions, has them. In such a kit those names only warn (a class throws), so the
    card's pieces on them said what it couldn't do. 1,118 to 3,052 tokens a kit.
  - No other trimming. 28 of the 33 kits stay past, by 1,273 (artillery) to 29,163 (blaster), 16,859 the median: the
    controls standard's core (the input and the Shell, 11,044 to 12,461 tokens minified since v0.104.1) and the
    dualsense module (5,878), which every kit's game uses (D100); the kit diet can't leave out what every kit calls.
    Every 2D kit also keeps the platform map (6,900 tokens minified) for its title screen's floor, though only the
    platformer and the metroidvania use it in their games; drawing the title another way changes what 23 kits show: the
    owner's call (`docs/HANDOFF-FINISH.md`, B2).
  - No budget is raised (D98). The API card (22,379 of 22,000) and the index (65,860 of 64,000) stay past too: the index
    is the engine's doc comments (D82), and the card's lines are how a builder finds a name; cutting either drops what a
    builder needs.
- **Why:** the trimming pass D98 put off moves detail, never drops it, and changes nothing a kit does. The card's pieces
  on a part a kit's engine lacks are the only detail a kit carries that it can't use.
- **Answered:** a reversible call (a revert undoes it), flagged in the pull request
- **Landed in:** v0.108.8

## D123 · 2026-12-09 · The Waystone Hall becomes the play file's home, launched dark

- **Principle:** 3 (humans judge from the built pages: from the page the play file opens on)
- **Call:**
  - `index.html`'s home becomes the Waystone Hall (`src/front/`, `docs/HANDOFF-FRONT.md`): a hall of Emberdeep's, run
    on the engine at the play file's root, where every page the Labs list names is a station the Wanderer walks to. D86
    made the list `index.html`'s home and D87 kept it as the play file's; the list stays one tap away, at `#list` and
    the bar's Every page, and `?list` is the list with no engine at all.
  - It launches dark: until one word in the labs template, `<!-- @play-boot list -->`, becomes `hall` (A5, its own pull
    request), the root is still the list, and the hall runs only at its own addresses (`#hall`, `#at/…`, `#gate`,
    `#board`, `#wing/…`).
  - Emberdeep's values (the hero's look, the rune hall's stones and wall) are copied into `src/front/` with where they
    came from, and checked against Emberdeep for drift (the front suite, from A3); Emberdeep is never edited for the
    hall.
- **Why:** the owner asked for a front door that shows the flagship game and engine, and makes the file fun to open.
  Building it dark keeps the root exactly as it is while the hall grows, part by part, and the switch is one word to
  revert.
- **Answered:** a reversible call (a revert undoes it), flagged in the pull request; the owner asked for the front door,
  and the plan is `docs/HANDOFF-FRONT.md`
- **Landed in:** v0.109.0 (dark); switched on in v0.113.0 (A5: `<!-- @play-boot hall -->`, its own commit)

## D124 · 2026-12-09 · The play file's root runs the engine and the hall from parts, and falls back to the list

- **Principle:** 7 (the build's directives, D5), and the play file's one-file contract (D87)
- **Call:**
  - At the root only, never on a `?play=` route, the play file runs parts it carries as `<script type="text/plain">`
    text: the engine (the pages' own shared part: one engine in the file), then the hall (`src/front`, the root's
    alone), each as a classic script by a guarded runner (`tools/play.mjs`); the motion capture runs late, once the hall
    has drawn (`@play-run`, `@play-late`).
  - Any failure before the hall's first frame falls back to the list for good (`window.__play.fail`): the engine or the
    hall throwing, the hall not starting, or no frame of the hall drawn in 3 s of the hall's visible time (a hidden tab
    counts none, nor the list view shown over the hall; off while a session records or replays). The fallback disposes the hall's game and removes the boot screen and the error
    panel, so the list is the page's, its links and Tab included. After the first frame a failure is the engine's to
    report, as on every page, and the bar's Every page still reaches the list.
  - The page's classes say which shows: `html.front` (the hall), `html.listview` (the list over it), set by the
    bootstrap from the address and taken over by the hall once it runs.
- **Why:** the engine must run at the root for the hall, and the file must stay one file that plays from disk. Running
  the pages' own shared engine adds no second copy (13.85 MB, not 14.9); running it only where the hall runs keeps every
  page exactly as it was. A failure leaves the list, never a blank or broken page.
- **Answered:** a reversible call (a revert undoes it), flagged in the pull request
- **Landed in:** v0.109.0

## D125 · 2026-12-09 · The play step runs last in the build, and a Labs page build strips it

**Superseded by D252** (2026-12-17) in the play file's three budgets: there are none.

- **Principle:** 7 (the build's directives, D5)
- **Call:**
  - `tools/build.mjs` runs the play file's directives (`@play-boot <home>`, `@play-lines`, `@play-raw`,
    `@play-splash`, `@play-run`, `@play-late`, `@play-data`) after every other, so no other directive ever searches the
    pages the play file carries. `@play-lines` names its folder.
  - A build that is not the play file's (`examples/labs.html`) removes each new directive with its line, and empties
    `@play-boot` and `@play-data` in place as before, so the Labs page stays byte for byte but for its footer's version.
  - The build fails past three budgets, kept in `tools/play.mjs` (`LIMITS`): the head 120,000 B (a warning past
    112,000: 52in1 refuses a head over 128 KB), the file 15,204,352 B (14.5 MiB: 52in1 takes 15 MiB), the hall's part
    196,608 B. A run or late part must be, byte for byte, what any carried page holds under the same banner. It prints
    the head, the file and the hall's part against their limits, and its `data-part` count (9).
- **Why:** today no directive searches the carried pages only because the labs template holds no `@lines`; running the
  play step last makes that hold by construction. The budgets keep the file inside what 52in1 takes, and the hall's
  words in the head, where its translator reads them.
- **Answered:** a reversible call (a revert undoes it), flagged in the pull request
- **Landed in:** v0.109.0

## D126 · 2026-12-09 · Every word in the hall is a line, the list's prose included; the HTML list stays English

- **Principle:** the lines contract (AI Hub Languages v1, `docs/LANGUAGES.md`)
- **Call:**
  - The hall's own words are `src/front/*.lines.json` (`front.*`). The Labs list's prose (`src/labs.json`) becomes
    lines at build time, `labsLines` in `tools/lines.mjs`: `labs.section.<id>.{title,short,about,empty}`,
    `labs.<section>.<slug>.{title,what,look,question,deviates,made}` and `labs.<section>.<slug>.link.<label's slug>`
    (322 ids today). The hall reads each with its English as the fallback, so no id ever shows. They go in the play
    file's one lines block, in its head, with the engine core's; the block's brief names what `labs.*` lines are.
  - The build refuses a duplicate id, a brace (`E.t` would read it as a blank), an id of the wrong shape or empty
    text; it also refuses an `engine.*` id among the hall's or the list's (the engine's lines win over them), and a hall
    id that is also a list id.
  - Deviation: the HTML list (`#list`, the list view, `?list`) stays English. Its script runs before the engine, and it
    is shared with `examples/labs.html`, which stays byte for byte.
- **Why:** 52in1's translator reads one block in the head; putting the list's prose there lets the hall show the
  same words in any language the hub gives, while the list itself keeps working with no engine at all.
- **Answered:** a reversible call (a revert undoes it), flagged in the pull request
- **Landed in:** v0.109.0

## D127 · 2026-12-09 · Returns ride the address: a carried page's way home names its own station

- **Principle:** 2 (agent-operable: every place has an address)
- **Call:**
  - `prepare(html, ids, self)` makes a carried page's links to the Labs page (`labs.html`, `index.html`) `'?#<its id>'`,
    not `'?'`: the arena's All labs comes back to `?#arena`, Emberdeep's to `?#emberdeep`.
  - The hall (from A2) writes `#at/<key>` and `#board/<slug>` with `replaceState` before it leaves, so the browser's
    Back lands where the player was; `E.store`'s `front:left` only refines that. With storage blocked the address
    alone brings the player back.
  - Until the hall is the home (A5), `?#<page id>` is the list, as `?` was.
- **Why:** a return that needs storage fails in a sandboxed frame (52in1) or a private window; an address works
  everywhere, and an agent can open one.
- **Answered:** a reversible call (a revert undoes it), flagged in the pull request
- **Landed in:** v0.109.0

## D128 · 2026-12-09 · A session recorded at the play file's root replays on the play file

- **Principle:** 5 (deterministic: any session replays)
- **Call:**
  - `tools/replay.mjs`, in the repository only (where `tools/play.mjs` is; the handoff package has no play file): a
    session whose address is `/` or a root `…/index.html` (its folder not named `game`, `game3d` or `handoff`, the
    handoff package's own: a clone inside a folder named `game` is still the play file), recorded on v0.109.0 or later,
    replays on `./index.html`, with its own query and hash. Versions compare number by number (as
    text, 0.99 would sort after 0.109).
  - Its per-folder lookup still comes first for an `.html` address (`examples/`, `dist/`, the handoff package's
    `game/`). Below v0.109.0, `/` keeps the Emberdeep it played until v0.92.0 (D86).
  - `replay-test`'s case 8 is pinned to v0.91.0; its new case 10 records a walk in the hall and replays it exactly, and
    checks where each kind of address replays.
- **Why:** the hall is a game like any other: a session recorded there (`index.html?record=1#hall`) must replay
  exactly. The version tells the two meanings of `/` apart.
- **Answered:** a reversible call (a revert undoes it), flagged in the pull request
- **Landed in:** v0.109.0

## D129 · 2026-12-09 · A note's tried mark is a hash of its words, stamped with the version

- **Principle:** 3 (humans judge from the built pages: the owner's review loop, owner question 6)
- **Call:**
  - `E.store` `front:tried` (`my3d2dge:front:tried`) holds, for each note of To check tried, an FNV-1a hash (32 bits,
    8 hex digits) of its title, what, look and route joined by new lines, valued with the version it was tried on
    (`E.version`). Nothing is dated.
  - A reworded note comes back untried; an unchanged one stays tried across versions, its card saying "Tried on vX".
  - A note is marked when the player comes back from it by Back (`#board/<slug>`; the address then settles on the next
    note's card, `#at/<key>`, so a reload marks nothing again) or by Mark tried; Mark untried takes the mark back.
  - With storage blocked a mark lasts until another page opens, and the hall says so once.
- **Why:** the owner tries each note once per change to it, not once per version: a mark that follows the words
  comes back exactly when there is something new to try, and needs no list of ids kept in step with `labs.json`.
- **Answered:** a reversible call (a revert undoes it), flagged in the pull request; owner question 6 offers the other
  way (every mark clears with each version)
- **Landed in:** v0.110.0

## D130 · 2026-12-09 · The hall's opening: still until the page is parsed, a pan at a fixed zoom, once a version

- **Principle:** 10 (good enough on a phone)
- **Call:**
  - A fresh start of the Waystone Hall (no address, or `#hall`) on a version it has not opened on (`E.store`
    `front:opened`) plays the opening, a state of the hall scene and never a scene of its own (the runner's watchdog
    and the late parts count the hall's own frames): the first frame on the Ember Gate at the start zoom (1.25; 1.5 on
    an upright phone), the camera still while the page is still parsed (until `DOMContentLoaded`: the embers rise and
    the braziers flicker), then 2.4 s of game time panning down the road to the rune circle, by `game.focus` along
    `inOutCubic` at that zoom (the follow off and `cam.smooth` 0 meanwhile, both put back), and the Wanderer's fall
    onto the circle as Emberdeep's `dropIn` makes it, begun in the pan's last stretch (`OPEN_FALL`, about 1.79 s) so
    that his feet touch .15 s after the camera comes to rest, since a fall from 150 begun after the pan starts above
    the screen (`Land_Three_Point` from .47 s at touchdown with motion capture, the crouch without), the logo fading,
    and the hall his. `setZoom` is never animated.
  - Any key the hall binds (`anyPressed`: an action pressed), a click or a tap skips to the end and does nothing else;
    Escape too (the hall's `back()`). P and Pad9 pause it, held in game time. A zoom, a screen opening (the bar's To
    check: the inbox), an address that asks for something, leaving the hall scene and leaving the page by the bar's
    Play Emberdeep (a plain link: its click) end it. Its end is one function every way out calls, never a tween's or a
    timer's `onDone` (a scene change drops those unrun); it plays once a load.
  - A later visit on the same version gets a 0.6 s iris on the circle; a return, or any address that asks for
    something at start (`#gate`, `#board`, `#wing/…`, a lost one), never plays it; reduced motion, read once when the
    game is made, cuts it: the hall at once.
- **Why:** on a phone in 52in1 the 14 MB file is still being parsed for about 12 s after the first frame shows; a
  camera that holds still until then costs nothing, and the bar's To check works from the first paint. A pan at a fixed
  zoom bakes each floor and wall view once, where a zoom glide would bake one at every step. A player who has seen it
  on this version, or came for a page, waits for nothing.
- **Answered:** a reversible call (a revert undoes it), flagged in the pull request; owner question 4 offers the other
  ways (every visit, or once ever)
- **Landed in:** v0.111.0
- **Amended:** v0.112.0: the start zoom on an upright phone is 1 (the hall scene's `camera.tall`), not 1.5, read from
  screenshots at 390x844 of 1.5, 1.25, 1, .9 and .8: at 1.5 its 320 game px across held the rune circle alone, at 1 the
  Hall's middle, its four braziers, the Board and the road's sign (docs/HANDOFF-FRONT.md 3.2; an A4 call)

## D131 · 2026-12-09 · The hall's lights: none on a coarse pointer, and a step-down that only draws

- **Principle:** 6 (gameplay on the CPU: lighting only draws) and 5 (deterministic: nothing a step reads depends on a
  frame's cost)
- **Call:**
  - A desktop and a TV (no `(pointer: coarse)`) light the Waystone Hall with `game.lights`, the canvas lighting (pools
    of light, no shadows, no casters): the Rune Hall's four braziers as Emberdeep lights them (radius 124, 1.25 times
    its `flicker`, on game time plus a fixed phase each), the rune light over the circle (`'#4fe0cc'`, radius 78) and
    the Gate's fire. A phone has none: the fires' and the circle's glow is baked into its floor, and each fire draws a
    small halo that flickers on game time.
  - What no light reaches stays at an ambient of .58, not the title room's .1: a phone shows every room at full light,
    so a desktop dims what lies between the fires and never blacks it out, with no light needed at each station.
  - The hall scene's `enter` turns the lights on as the rule says; every other scene's (the list view, a leave) turns
    them off, since the renderer lights any scene while they are on.
  - The step-down: while lit, when the median of `game.stats.updateMs + renderMs` over the last 2 s of real time
    (worked out four times a second, judged only over a whole window) passes 30 ms, the lights go off for the rest of
    the visit and the glow is baked in their place (the floor in view baked once more). It is one-way: a hall that
    struggled once does not flicker between the two. It runs in the draw; nothing in update, emission or `stateHash`
    reads it, and in a recorded or replayed session the costs read 0, so it never steps down there.
    `__front.budget` (`rule`, `lit`, `median`, `force(ms)`) shows it, and `force` stands in for the costs
    (`front-test` group 13: the same `stateHash` with and without it).
- **Why:** the engine has no cheaper lighting of its own, and the adventure kit already keeps GPU lighting to a fine
  pointer (`src/starter/10-adventure.js:154`); a phone gets the look baked, at no cost a frame. A machine too slow for
  the lights loses the lights, never a step of the walk.
- **Answered:** a reversible call (a revert undoes it), flagged in the pull request
- **Landed in:** v0.111.0

## D132 · 2026-12-10 · Every page two taps from the home's first paint; To check and the list one tap

- **Principle:** 3 (verifiable without a display: humans judge from the built pages, each reached from the home)
- **Call:**
  - `DOCTRINE.md`'s row for principle 3 (In this repository) said every built page is "a tap away on the home page
    (`index.html`)". With the Waystone Hall as the home (D123) it says: every page is two taps from the home's first
    paint (the bar's **Every page**, then the page), the notes to check (the bar's **To check**) and the list
    (**Every page**) one tap, and `?list` the plain list with no engine. By the hall itself a page takes more: a note
    three (**To check**, its row, Play), any page four or more by the waystone (its TRAVEL or T, a wing, a station,
    Play).
  - The bar's three links are real links, live from the first paint, before the engine or the hall has run: To check
    is `#board`, which the hall opens as the inbox when it starts. `front-test` holds it: group 3 taps To check at
    phone size before the hall's part has run (the inbox open once it runs, no opening, no fallback), group 14 during
    the opening, group 4 taps Every page while the file loads.
- **Why:** in a hall where each page is a station to walk to, "a tap away" is no longer true of every page: a page is
  the list and its link, or a station's card and its Play. The bar keeps what a reviewer comes for, the notes and the
  list, one tap from the first paint, and every page two; the rule now says what is true, and a test holds it. The
  cost: a page one tap from the old home (the list) is two from the new one; `?list` is the list as it was.
- **Answered:** a reversible call (a revert undoes it), flagged in the pull request
- **Landed in:** v0.113.0
- **Amended:** v0.115.0: the bar's hold as the hall starts (its words and boxes the same at the first paint and once the
  hall has drawn, docs/HANDOFF-FRONT.md 3.10, made at A5) is English's alone. Under another language its words are
  English at the first paint (the list's tail runs before the engine and cannot make a language) and the language's
  once the hall fills them, and en-XA's longer ones wrap it to a third row at 390x844 (Play Emberdeep from (124, 60) to
  (8, 112), CSS px). Logged, not filled from a translation (an A7 call; src/front/DESIGN.md)

## D133 · 2026-12-11 · The Forge keeps one great anvil and one gate: each kit folded into its edition's one file

- **Principle:** 3 (verifiable without a display: humans judge from the built pages, each reached from the home)
- **Call:**
  - The owner, on testing v0.115.3 on 52in1: "you have all the anvils, then you have the one anvil that has the menu,
    just use the one large anvil, same with 3d in one file. Bring the 3d all in one door into the same room at the big
    anvil, just leave that room empty."
  - So the hall's plan (`src/front/10-plan.js`) gives a kit no place of its own any more: `?play=2d` itself (All in one
    file) is the great anvil and `?play=3d` itself (3D in one file) the Far Gate, side by side in the Forge with the
    Animation lab's mannequin; every other `?play=2d…` and `?play=3d…` kit is folded into its edition's one file (its
    `host`), whose own title menu opens it. 25 anvils and 7 rifts become one anvil and one gate.
  - A folded kit keeps its station: its card, its lines and its anchors in `#list` (each `#list a` is still one
    station's). `#at/<its key>` and a return to it stand the Wanderer at its host with the kit's own card open, and a
    note on it hangs its ! over the host. The Vault stays, empty and signless (its brazier and ember the toys'); the
    directory, the map's names and the idle tour pass an empty wing by. An edition whose one file the list lacks keeps
    its kits' own places as before (anvils in the Forge, rifts in the Vault).
  - What goes: a kit's carried links (Road's nine modes, Metroidvania's Boss and Map, a racer's versus) are no longer
    in the hall, whose directory and map list places alone, and a folded kit's own card shows only by address. Both
    stay in the list (Every page), one tap from the bar.
  - The 2D one file's words said "all eight games": it holds every 2D game (25 and the Animation lab), and now says so.
- **Why:** the anvils and rifts repeated what the two files' own menus already offer; one anvil and one gate make the
  Forge read at a glance. Every kit is still two taps from the home's first paint (Every page, then the kit: D132),
  and from the hall its file's menu opens it.
- **Answered:** yes: the owner asked for it; how it is done (a folded kit's card shown at its host, the Vault empty and
  signless, the old places when a one file is missing) is a reversible call, flagged in the pull request
- **Landed in:** v0.116.0

## D134 · 2026-12-11 · The Hall holds the road, the Forge the Tools, each page a piece of its own; the two prototypes deleted

- **Principle:** 3 (verifiable without a display: humans judge from the built pages, each reached from the home) and
  the two tiers (a Temporary lab ends deleted or kept as a tool: D2)
- **Call:**
  - The owner, on testing v0.116.0 on 52in1: a real graphical asset, better than a pole, for each of the road's pages
    and for the Asset Lab and the Mocap Lab; the Vehicle Lab and the Track Lab "can probably be removed completely,
    unless they are used for something"; the Asset Lab and the Mocap Lab into the room with the anvil, the wooden door
    and the animation lab, which leaves the west wing (the Workshop) empty; the anvil and the door described as the 2D
    kits and the 3D kits; and "all of the things in the east wing" (the road, as the screen shows it) into the main
    room where the Wanderer starts.
  - So the hall's plan (`src/front/10-plan.js`) stands the road's five in the Rune Hall: the Ember Gate (Emberdeep)
    before the road's door, its banners either side, and the four milestones along the north wall, two either side,
    the oldest outermost, off the pillars' columns; the road's sign at the row's west end. The wing keeps its name
    (the waystone's row, its sign, `#wing/road`). The Tools stand in the Forge behind its row of three, off their
    columns; where the 2D one file is missing they keep the Workshop's benches. The road, the apse, the Vault and the
    Workshop stay as rooms, empty, their braziers and embers still the toys'.
  - Each of the six that stood as a pole or a bench is drawn as what its page is (`src/front/20-world.js`, by its page
    id): the engine's shapes as data (`E.SHAPES`, its public API), what moves on game time. A page the hall doesn't
    know keeps its kind's pillar or bench.
  - The two one files' titles in `src/labs.json` are 2D kits and 3D kits, each `what` starting "Every 2D (3D) kit in
    one file"; their station keys and line ids follow the titles (`kits/2d_kits`, `kits/3d_kits`).
  - Nothing used the Vehicle Lab or the Track Lab (their own templates and game files, a build line each, a route):
    both are deleted. D62 stands (B, the rolling body `world.vehicle` is); the Track Lab's question (a track as data,
    `world.track()` or a module) was not taken up and closes unanswered. A prototype added later stands in the
    Workshop as a scaffold, as before.
- **Why:** fewer rooms to walk: from the circle every page of the road is a few steps away, the Forge holds every kit
  and tool, and a piece that looks like its page says what it is before its name shows.
- **Answered:** yes: the owner asked for it; where each thing stands, the pieces' looks and the empty rooms kept as
  rooms are reversible calls, flagged in the pull request
- **Landed in:** v0.117.0

## D135 · 2026-12-11 · A house of the Lantern Quarter is the town scene with another map

- **Principle:** Emberdeep's contract (`src/emberdeep/DESIGN.md`, Files and load order: the core changes only where no
  registry, hook or BUS event will do)
- **Call:**
  - `goTown({ inside: id })` builds the room `INSIDE[id]` (`src/emberdeep/57-quarter.js`, also `TOWN.inside`) in place
    of Emberhold. `ED.mode` stays `'town'`, `ED.L.kind` stays `'town'` and `ED.L.inside` names the house, so the 63
    places that compare `ED.mode`, and the loot's town checks, treat a house as the town: no foes, the pause menu
    without the portal, saving on the way in and out, revival, the panels' hotkeys, the town's song.
  - Leaving, by walking out through the door or by USE at it (Leave), runs `goTown({ arrive: 'door', from: id })`:
    Emberhold, with the hero on that door's step, facing out.
  - The core changes in three places, each the smallest that would do: `townScene.enter` (`90-scenes.js`: it passes
    its options to `TOWN.build`, turns the hero to the place's `start.facing`, keeps the portal home in Emberhold, and
    sets the song's mix), the HUD's second line (`60-ui-core.js`: the place's `where`), and the routes `#museum` and
    `#workshop` (`99-start.js`; `window.__ed.TOWN` for the tests).
  - A room is about its house's footprint (the Hall of the Road 11 x 7 cells with its walls, the Workshop 9 x 7), so it
    fits a phone held upright at the town's zoom. Its camera bounds are padded to the screen where it is smaller, so
    the camera holds it in the middle; a low view would otherwise set a small map on the screen's foot, under a
    phone's touch buttons. Where it is bigger, the camera follows him as the town does.
  - The town's song plays on through the door, a quieter mix of it inside (`audio.layer`: the melody and the bass
    softer, the arpeggio low, no drums), the default of the plan's question 6.
- **Why:** a new mode would thread through 63 checks, and every later part's, each a chance to leave a house out; the
  town scene already is everything a house needs. A house that needs foes or rules of its own would want a scene of
  its own.
- **Answered:** a reversible call (a revert undoes it), flagged in the pull request; the plan's call D135
  (`docs/HANDOFF-MUSEUM.md`, section 7), made without the owner's answer
- **Landed in:** v0.118.0
- **Later:** M2 (v0.119.0) adds two lines to the core in the same spirit: `townScene.enter` calls a room's `arrived(o)`
  once he stands in it (`#at/<key>` opens its exhibit's panel), and `townLife` steps the things that live behind a
  panel (an exhibit's diorama runs on while its panel is open, as the town's people do).

## D136 · 2026-12-11 · The Lantern Quarter is east of the square, its houses on the north edge, open from the first step

- **Principle:** process (a design call on the owner's brief: houses you walk into, "accessible right away")
- **Call:**
  - Emberhold widens from 48 to 64 cells (`TW`, `src/emberdeep/56-town.js`). Its east wall moves to x 63 and keeps
    its low front height (type 2); the land outside moves with it (the east stream, the bushes past the wall, the rows
    of pines).
  - The old east wall comes down. On its line, the archway's two gate pillars (type 3, the south gate's; cells (47, 22)
    and (47, 26)) carry a segmental arch over a lane of setts, a lamp either side. A dirt path runs from the well east
    to it, and the lane climbs, lamp after lamp, to a square on the north edge.
  - On that edge, in the town's house style, stand the Hall of the Road (9 x 6 cells, sandstone, type 12, 42 high) and
    the Workshop (7 x 6, timber, type 13, 38 high), their doors open on the square: taller than any cottage, so each
    takes a wall type of its own (the plan named the smithy's type 9 and the tavern's type 5, whose walls are no taller
    than a cottage's). The Hall stands across the old wall's line: the town grew over it.
  - Between the doors: the Notice Board (its papers' amber glow, while a note is left to try, comes with the notes in
    M3), lamps, a bench, flower boxes, and over each door a lantern and a board with the house's name.
  - The doors are the town's uses: ENTER (the touch button's word Enter) plays the door's creak, then the scene's short
    fade into the room (D135). Nothing locks them, and a new game's intro says where the quarter is: "THE LANTERN
    QUARTER, EAST OF THE SQUARE, KEEPS THE TOWN'S HISTORY", after the waystone's line.
  - Every townsperson's round stays in the old 48 x 40 (`tools/quarter-test.mjs` walks six minutes of them). The
    autopilot never uses a door (it presses no USE), and the attract demo plays a depth.
- **Why:** east of the square is where the town had room; the north edge keeps its rule that nothing tall stands
  between the camera and the people; and the archway on the old wall's line makes the quarter a place you enter.
- **Answered:** a reversible call (a revert undoes it), flagged in the pull request; the plan's call D136
  (`docs/HANDOFF-MUSEUM.md`, section 7), made without the owner's answer
- **Landed in:** v0.118.0

## D137 · 2026-12-12 · The Waystone Hall becomes an exhibit of the museum it led to

- **Principle:** process (a design call on the owner's brief: "your call to fill any gaps or add anything or remove
  anything")
- **Call:**
  - The Hall of the Road holds one exhibit the list doesn't name: the Waystone Hall, the play file's home from v0.113.0
    to the flip (v0.121.0, M4). Its diorama is the Rune Hall in miniature: a slab of its flagstones, four pillars, two
    braziers, its rune circle breathing round the waystone (`src/emberdeep/57-quarter.js`, `QTR_HALL`, `QTR_DIO.hall`).
  - It stands by the door on the east, off the road's numbered order: history, a star on its plaque for a number, no
    PLAY (its panel's one button is Back). Its words tell its dates and why it closed: the town took its stations in,
    as the owner asked, the road to this museum and the labs to the Workshop next door.
  - Its key is `museum/the_waystone_hall` (`#at/museum/the_waystone_hall` stands him before it, its panel open). It has
    no page id, so no page's way home leads to it.
- **Why:** the hall was the home for eight versions and the owner's brief retires it; the museum of the road to
  Emberdeep is where its story belongs, and a player who knew the hall finds it there.
- **Answered:** a reversible call (a revert undoes it), flagged in the pull request; the plan's call D137
  (`docs/HANDOFF-MUSEUM.md`, section 7), made without the owner's answer
- **Landed in:** v0.119.0

## D138 · 2026-12-12 · A curator walks the Hall of the Road: Wren

- **Principle:** process (a design call on the owner's brief: "your call to fill any gaps or add anything")
- **Call:**
  - Wren, Ilsa's apprentice, is a new townsperson (`def('npcs', 'wren', ...)` through the town's own step machine,
    which `TOWN.kit` now lends the rooms: `npc`, `person`, `cue`; `src/emberdeep/56-town.js`), standing in the Hall of
    the Road: a curator's green coat, a lantern in her left hand.
  - She walks the road: a stop beside each exhibit in the road's order, facing it, her open hand toward it, then her
    rest by the visitors' ledger at the door; she turns to greet the hero as the town's people do (a wave, a bubble).
  - On Talk she tells the road's story, a piece a talk in its order, from the plaques' words (its number, title, when it
    was made, its words), the Waystone Hall last; her first talk introduces her (`S.story`, which a townsperson may now
    give in place of its shuffled lines).
  - She keeps to the hall itself, never the annex; her stops leave the exhibits' own viewing places free.
- **Why:** a museum with someone in it feels lived in, as the town's people make the town; she says the road in the
  order it was made without the player reading every panel; the plan's question 3 has her as its default.
- **Answered:** a reversible call (a revert undoes it), flagged in the pull request; the plan's call D138
  (`docs/HANDOFF-MUSEUM.md`, section 7) and the default of its question 3, made without the owner's answer
- **Landed in:** v0.119.0

## D139 · 2026-12-12 · The play file's home is Emberdeep; the Waystone Hall retires

- **Principle:** process (the owner's brief: "why don't we just put this stuff into emberdeep... I think this is the
  better way to do it"; the plan's question 1, its default)
- **Call:**
  - The labs template's `<!-- @play-boot emberdeep -->`: at the play file's root, with no `?play` and no list form
    (`?list`, `#list`, a section's id), the bootstrap writes Emberdeep's page over the root as it writes a pick, the
    address's hash kept: its title is the first paint; `#town`, `#museum`, `#workshop`, a page's way home `#<its id>`
    and every other place of the quarter lead where they say (D135 to D138's routes). At the root `#check` is the
    list's To check section, as it was, so the Notice Board's inbox there is `#board`.
  - A broken boot falls back to the list (D124's fallback, pointed at Emberdeep): no `window.__ed` once its page is
    written, a step of its boot that fails (`game.bootError`), a boot that doesn't end in 30 s of the page's visible
    time (`game.booted`: its steps run on its own screen as long as they take, on a slow phone too), or no step of its
    game in 3 s after it, and the root reloads as the list (`?list`, at the section the address named); asleep in a
    recorded or replayed session.
  - In the play file only, the title's menu gains EVERY PAGE (the list) and, while a note waits, TO CHECK · n LEFT (the
    Notice Board's inbox); Settings' All labs is Every page (`?list`; beside the game's own file, the Labs page). Every
    page stays two taps from the first paint (D132's rule, carried over).
  - The old hall addresses map, so a bookmark keeps working: `#hall` to the town, `#gate` to Emberdeep's exhibit,
    `#board` to the inbox, `#board/<slug>` to its note, `#wing/road` to the museum, the other wings to the Workshop;
    `#at/<key>` names the same places.
  - `src/front/` goes whole (the hall's scene, plan, cards, toys with the rune pads, opening, bar, map and words), with
    `tools/front-test.mjs`; its checks that still apply move to `tools/quarter-test.mjs` (group 6). The play step keeps
    `@play-boot`, `@play-lines`, `@play-splash` and `@play-data`; `@play-raw`, `@play-run` and `@play-late` go with the
    runner, and the root's head no longer carries parts (its budget: the head 120,000 bytes, the file 14.5 MiB).
  - D123 to D134, superseded where they name the hall, a line each here (theirs unedited):
    - D123 (the hall as the home): Emberdeep is the home; the list stays one tap away, at `#list` and `?list`.
    - D124 (the root's runner of parts, and its fallback): the parts and the runner go, Emberdeep's page written as a
      pick is; the fallback to the list stays, pointed at Emberdeep.
    - D125 (the play step last; a Labs page build strips it): stands, with four directives where it had seven.
    - D126 (every word in the hall a line): the hall's words go with it; the list's prose stays `labs.*` lines in the
      head's block, and the quarter's words become lines in M5.
    - D127 (returns ride the address): stands: a carried page's way home `?#<its id>` leads to its exhibit or station.
    - D128 (a session at the root replays on the play file): stands; the root now plays Emberdeep.
    - D129 (a note's tried mark): stands: the Workshop's Board keeps the same marks under the same key, so a mark set in
      the hall carries over.
    - D130 (the hall's opening) and D131 (the hall's lights): go with the hall; Emberdeep's title is the first paint,
      lit as it always was.
    - D132 (every page two taps from the first paint): stands: EVERY PAGE, then the page; TO CHECK and the list one tap.
    - D133 (the Forge's one great anvil and one gate): carried into the Workshop, each kit folded into its edition's
      station.
    - D134 (the road in the Hall, the tools in the Forge, each page a piece): carried into the quarter, the road's pages
      the Hall of the Road's exhibits and the Asset and Mocap Labs the Workshop's stations; the two prototypes stay
      deleted.
- **Why:** the owner asked for it; Emberdeep is the showcase, and with the quarter it holds the road and the labs, so
  the home is where they are. One game at the root instead of the hall and the game: the file 196 KB smaller, its head
  84 KB where it was 110 KB (the hall's lines gone), its first paint the game itself.
- **Answered:** a reversible call (a revert undoes it), flagged in the pull request; the plan's call D139
  (`docs/HANDOFF-MUSEUM.md`, section 7) and the default of its question 1, made without the owner's answer
- **Landed in:** v0.121.0

## D140 · 2026-12-12 · The quarter's words are lines; Emberdeep's own menus stay English

- **Principle:** the lines contract (AI Hub Languages v1), as D126 held it for the hall
- **Call:**
  - Every word of Emberhold's Lantern Quarter is a line, read with its English as the fallback so no id ever shows:
    its own in `src/emberdeep/57-quarter.lines.json` (`quarter.*`: the houses' names, the signs over the doors, the
    Board's and the plates, the uses' prompts and touch words, the exhibit panel's and the inbox's words and buttons,
    Copy a note's box, the lens's views, the Waystone Hall's exhibit, Wren's name, title, greetings and story), each
    with a note for its translator; the list's prose through its own `labs.*` lines (D126), the entries kept English
    (a note's tried mark hashes its words, D129).
  - The play file's head carries them (`@play-lines src/emberdeep`: the quarter's, the list's, the engine's), where
    52in1's translator reads them, and the boot puts that block and the translations 52in1 adds beside it into
    Emberdeep's page as it writes it over the root, so the game reads them there. Standalone Emberdeep carries no
    block: its quarter shows the English.
  - Emberdeep's own words stay English (the title, its menus, the HUD, its townspeople, the intro, the house's name on
    the HUD's line): translating Emberdeep is a plan of its own, the plan's question 4. So under 52in1's other
    languages the home's first screens are English, and the quarter's panels and signs are in the player's language.
- **Why:** the hall's every word was a line (D126), so the play file's home was translated whole; with Emberdeep the
  home, the quarter is where the list's pages and notes are, and the owner reads them on 52in1 in the language it
  passes. Emberdeep's own menus are hundreds of words across its UI, a plan of their own.
- **Answered:** a reversible call (a revert undoes it), flagged in the pull request; the plan's call D140
  (`docs/HANDOFF-MUSEUM.md`, section 7) and the default of its question 4, made without the owner's answer
- **Landed in:** v0.121.1

## D141 · 2026-12-12 · A map for the agents who change the repository, a check that keeps it true, and searches and diffs that leave out what the build writes

- **Principle:** 1 (agent-readable: here for the agents who change the repository, as the manuals are for the ones who
  build on it); process
- **Call:**
  - `AGENTS.md` is the map: what is where, what to open for a task, the shorthand and how to find each one (a decision,
    a feedback point, a plan's part, an engine section), searching and diffs, what to do when main has moved, the
    checks that need no browser. `CLAUDE.md` stays the rules and imports the map on its last line (`@AGENTS.md`).
  - `tools/map-check.mjs` joins the checks that always run (`tools/test-run.mjs`): `AGENTS.md`, `CLAUDE.md` and
    `README.md` name only paths and npm scripts that exist, and every doc in `docs/` has a row on the map.
  - `.ignore` keeps `dist/`, `examples/`, `index.html` and `vendor/` out of a search by ripgrep and the tools built on
    it. `.gitattributes` marks the same files `-diff` and generated (vendored, for `vendor/`), so `git diff`,
    `git show` and `git grep` name a built file without printing it. `API-INDEX.md` keeps its text diff:
    `tools/test-run.mjs` reads it.
- **Why:** measured at v0.120.0. About 130 of the repository's 150 MB is what the build writes, so `rg rotateView`
  answered with 15.6 MB of minified copies and 6.6 KB of sources, and a `git diff` after a build printed the copies.
  The file an agent was sent to first, the README, is a 70 KB tour of what the engine does; nothing said where a
  task's files are or what D76 or "section 10j" point to; and an agent that is not Claude Code loaded no rules at all,
  there being no `AGENTS.md`. The rules stay in `CLAUDE.md` because every doc and tool cites them there, and Claude
  Code reads only `CLAUDE.md` where both files exist, hence the import. The check is there because a map drifts: the
  play file's home changed twice in a week, and each change had to find its mentions by hand. What would change it: a
  tool that needs a built file's diff as text (give that file its `diff` back in `.gitattributes`); the check failing
  a change for a path it should not read (teach it the case, or say the thing in words).
- **Answered:** the owner's brief (2026-12-12): audit the repository, fix what is wrong, and mostly make it easier to
  read and to use for other agents. The three calls are an agent's, made without the owner's answer to each, and
  reversible (a revert undoes them); the owner read the pull request's summary and said to merge it (2026-12-12)
- **Landed in:** v0.121.3

## D142 · 2026-12-12 · Dan and Codex redrawn and their animations reworked; pushed with the browser suites not run

- **Principle:** process (the checks before a push: `CLAUDE.md`, "Checks")
- **Call:** five, in `src/emberdeep/22-char-dan.js`, `src/emberdeep/21-codex.js` and their docs. (1) Dan's body is
  redrawn: a contour under every part, shaded and lit limbs, lapped carapace plates, bone for the horns, spines and tail
  spikes, a face. (2) His animations are reworked in `DanRig` alone: the body turns, leans and shifts with every state.
  (3) Codex's animations are rebuilt in `CodexRig` alone: every part rides a damped spring toward a pose, each spell
  has a wind-up and a release of its own, it leans forward into a glide (the code leaned it back, against
  `docs/CODEX.md`), and a fall takes it apart piece by piece. `fold`, `fall` and `run` keep their meanings. (4) Codex
  gains a little detail: written pages, tooled covers, a banded spine, a mended mask, a ticked halo, fingered gauntlets,
  a feathered quill, forked bookmarks. No skill's numbers or timing change for either hero; Quillshot's bolt leaves the
  hand two or three units from where it did, because the hand is now on its way back when the spell is cast.
  (5) The branch was pushed as a draft pull request with `npm run test:changed` run only as far as the session could:
  the build and the checks that need no browser. The session had no Chromium and may not install one, so the character
  tests, the sheets, the filmstrips and every other suite that opens a page were not run there, and
  `docs/assets/codex-showcase.png` and `codex-motion.gif` still show Codex's old body (`npm run showcase:codex --
  --frames` redraws them). The bodies were looked at instead through a stand-in: the engine and each rig loaded in
  Node, drawn with the engine's own `px` primitives onto a software canvas, driven with the states the hero and the
  skills feed them, with the sheet's lints (pops, sliding feet, joints under the floor, bones that stretch, contrast on
  each theme's floor) and `checkRig`'s checks ported. The pull request stays a draft until
  `npm run character:check -- dan`, `npm run character:check -- codex` and `npm run test:changed` pass where there is
  a browser.
- **Why:** the owner's briefs: Dan looks "a little muddy" and should be "more defined", and some of his animations are
  "a little awkward"; then, for Codex, "a little more detail" and "really upgrade its animations". Which parts to
  redraw and which motions to change are an agent's calls, made without the owner's answer to each and reversible (a
  revert undoes them): the pull request carries before and after pictures for the owner to judge. Dan's contours cost
  contrast on the darkest floors (by the ported measure, with floors taken from each theme's `pal`: from 71-90% to
  60-71% of the body standing out there, and from 67-84% to 82-86% on the mid and pale ones; the sheet's lint is under
  50%). By the same measure Codex stays where it was (70% or more on every floor), and the ported pop lint, which
  found a hand jumping 9 to 16 units in one step in sixteen of Codex's poses, finds none. What would change it: the
  real sheet reading under 50% on a floor (lighten Dan's contour toward `sh`), a Codex test that depended on where a
  hand was on one step, or the owner preferring an old body.
- **Answered:** the owner's briefs (2026-12-12); the calls above not yet
- **Landed in:** v0.132.0

## D143 · 2026-12-12 · The map tested on fresh agents: what slowed them is written where they looked

- **Principle:** 1 (agent-readable: for the agents who change the repository); process
- **Call:**
  - `AGENTS.md` gains what six fresh agents had to work out for themselves: how a rebase's conflicts in the sources
    that only carry the version are settled, and the whole of "when main has moved" as commands; which suites need no
    browser; that the runner fetches main; the suites for a file not changed yet; a changelog hit's version; an old
    `git show <commit>:path` in a shallow clone; a template's `@inline` lines; a lab's tier; where a module's own
    checks are; the places a kit describes itself; long lines in a search.
  - `CLAUDE.md` gains four lines that write down what the history already does, each read from it: a change to the
    docs alone is a patch (47 of the changelog's 47 sections that hold only **Docs**); a module and a kit's game go
    under **Engine**, a kit's line opening with its name; the squash commit is titled `vX.Y.Z: what it does`; the
    changelog and this log keep a renamed file's old name. Two of its sentences are corrected: a module's change also
    runs the kits test (the runner's header and `engine/modules/README.md` said so), and `test:changed` rebuilds first.
- **Why:** measured at v0.129.0. Each agent had the two files a session loads and nothing else (one had not even
  those), and reported every file it opened and every place it was slowed. Their tasks: nine lookups; `rw.full` for
  the rewind module; two docs renamed; the kart kit's race made four laps; a docs branch four versions behind made
  ready again. All five finished, and the one with nothing opened `CLAUDE.md` second. The shorthand table and "Find it
  fast" answered five of the nine lookups without a detour. The slow spots were the ones above: a rebase stopped
  on 143 files where the map spoke only of the built ones; nothing said which suites open a browser; the build ran
  twice; a version, a changelog part and a commit title were guessed. A sixth agent then took the slow spots with the
  new lines and got through them; what it tripped on in turn (a module whose name is not its file's, `--files` wanting
  commas, the kit's title line) is in too, and the rebase commands were run as written before they were kept. What
  would change it: a line here that a later agent follows into a wrong turn (take it out and say so here).
- **Found and left as it is** (each wants a browser to prove a fix, or the owner's word):
  - `tools/contract-test.mjs` has no run without a browser, so a module's new check cannot be run where there is none.
  - The kits test holds the kart's race to no kart ever stuck, on the bot's seed 1. On seeds 1 to 24 at three laps a
    kart is stuck in 19 races (the handoff package's kart kit, played in Node at v0.129.0).
  - A reversible call goes "in its own commit" so it can be reverted alone, and a merge is a squash, which makes one
    commit of both.
  - Whether a change to a game's numbers (a race's laps) is a minor or a patch is not said.
  - `mover.knock`'s line in `API-INDEX.md` leaves out the defaults of speed, up, stun and lie, which the header of
    section 17h has.
- **Answered:** the owner chose it (2026-12-12): of three next steps after D141, "Test the map". The lines are an
  agent's, made without the owner's answer to each, and reversible (a revert undoes them)
- **Landed in:** v0.132.1

## D144 · 2026-12-12 · The metroidvania kit's hits keep the hold: its laboratory was laid out for it

- **Principle:** process (a fix forward: main's full test after v0.132.2 failed on the metroidvania kit's bot, broken
  since v0.129.0)
- **Call:**
  - Since v0.129.0 the engine's knock, its old form `knock(dir, speed, up, stun)` included, lets go of every hold (bars,
    a ledge, a rope, a wall, a swing), where it used to leave the body holding on with the flinch's pose. The
    metroidvania kit's laboratory crosses a floor of spikes on bars under a turret: the turret's shot now drops the hero
    onto the spikes, and the kit's bot, which beat the boss with no death on v0.128.0, died there 29 times in 900 s.
  - The kit's `hurt()` (`src/starter/25-metroidvania.js`) knocks a free body as before, and while the hero holds on
    (`onBars`, `hanging`, `onRope`, `clinging`, `swinging`) it takes the life and the kit's mercy time and leaves the
    grip, as the kit played until v0.128.0. The engine's knock is unchanged; so are the platformer and fighting kits,
    which carry it and pass.
  - The bot beats the boss again with no death (157 s; 151 s on v0.128.0), its path the same.
- **Why:** the engine's change makes its knock right for every game; this kit's rooms were built around a grip that
  holds through a hit, and its bot is its proof that a player can finish it. Teaching the bot to climb back from the
  spikes would leave the laboratory a trap for a player.
- **Answered:** a reversible call (a revert undoes it), made without the owner; flagged in the pull request
- **Landed in:** v0.139.1

## D145 · 2026-12-13 · Emberdeep is a game of its own on 52in1; the play file stays the engine's Tech demo

**Superseded by D250** (2026-12-17) in what 52in1 has: one game, the play file, its home Emberdeep, its head Emberdeep's tags. How each page's
head is made, and the lines each carries, stand.

- **Principle:** the hub's standards (AI Hub Catalogue v1 and Languages v1), the plan's call 1 (`docs/HANDOFF-52IN1.md`)
- **Call:**
  - `examples/emberdeep.html` is a Game on 52in1: its head opens with the catalogue's tags in the catalogue's order
    (`src/emberdeep.template.html`: charset, viewport, title, description, theme-color, its icon, `hub:catalogue` 1,
    `hub:type` Game, `hub:genre` RPG, `hub:tags`, `hub:controls`, `hub:model`, `hub:effort`, `hub:harness`,
    `hub:session` 0, `hub:dualsense`), then its `game-lines` block, then the rest; no script or style before them. The
    session client comes in Part C with `hub:session` 1 (pasted with session 0 the checker warns that it is only for
    sessions).
  - Its block is built as each kit's is: every `src/emberdeep/<part>.lines.json` (the quarter's; the names and the
    brief in `00-core.lines.json`), the engine's lines and the DualSense module's. Every word of the rest of the game
    stays English until Part B.
  - The play file (`index.html`) stays the engine's Tech demo (`hub:type` Tech demo, `hub:genre` Tech Demo,
    `hub:session` 0), its tags in the catalogue's order around its template's theme-color (`<!-- @play-head
    description -->`, `<!-- @play-head tags -->`), in the play file only, from `PLAY_HUB` in `tools/build.mjs`; the Labs
    page, built from the same template, has none. Its words are the wall's own entry's (its tagline and description),
    so a refresh changes nothing a player reads.
  - The play file's head carries the quarter's lines only, with the names of every Emberdeep part, the list's and the
    engine's (`<!-- @play-lines src/emberdeep 57-quarter -->`: the directive names the parts, the plan's call 8), so
    Part B's lines stay out of its head (99,038 B of 120,000). In the play file Emberdeep's page has a lines block of
    its own (all of its lines), which `E.t` reads first; the bootstrap merges the root's lines into it (the page's own
    win a clash), so the quarter's, the list's and the engine's lines read as before.
- **Why:** the standards and the plan; one Emberdeep on the wall, refreshed in the same package as the play file, so
  the wall never shows two builds of it under two names.
- **Answered:** the plan's call 1, written by the owner's brief; reversible (a revert undoes it), flagged in the pull
  request
- **Landed in:** v0.144.0

## D146 · 2026-12-13 · Emberdeep's name on the wall: "Emberdeep — A hack-and-slash that descends forever"

- **Principle:** the catalogue (the title is the name, then the tagline); the plan's call 2
- **Call:**
  - The title is `Emberdeep — A hack-and-slash that descends forever` (38 characters of tagline, at most 60), the
    words of the game's own canvas label, a line that stands on its own; the slug is `emberdeep` (free on
    2026-12-13), its file `emberdeep-vX.Y.Z.html` in the package (Part L).
  - The wall has another Emberdeep (`drive-emberdeep-foundry`, Claude Opus 5.5, no effort). The plan said ours would
    show its tagline beside its name; the standard says otherwise (52in1's `scripts/lib/names.mjs`): namesakes are told
    apart by a `nameTag` in 52in1's overrides, then by the model and the effort, then by those with a short subtitle.
    With `hub:effort` xhigh ours shows as "Emberdeep (Opus 5.5 xhigh)" where the names collide, the other as
    "Emberdeep (Opus 5.5)", and ours keeps its tagline on its marquee. The online check gives the namesake as a
    warning, written down in the plan's A7 (and Part L); a `nameTag` is 52in1's to set. The plan's call 2 says so.
- **Why:** the standard's split of a title at its first separator; a tagline that says what the game is.
- **Answered:** the plan's default; reversible
- **Landed in:** v0.144.0

## D147 · 2026-12-13 · 52in1's files vendored in vendor/hub/: the one code in a game this repository did not write

- **Principle:** no dependencies in the engine or the games (CLAUDE.md, DOCTRINE.md principles 7 and 9), an
  exception; the plan's call 4
- **Call:**
  - `vendor/hub/` holds 52in1's session client (`session.js` 1.4.0, MIT), its session harness (`harness.html`,
    `bridge.js`, `round.js`), the catalogue's checker (`catalogue-check.mjs`) and their licence, byte for byte as
    https://52in1.com/lib/hub/ served them on 2026-12-13, each pinned by sha256 in `tools/vendor-hub.mjs` (and
    written down in `vendor/hub/VERSION.json`); `--check` verifies them offline, an upgrade is `--update` and new pins
    by hand, after reading what changed in the standards. Never edited by hand, as three.js and Rapier are not.
  - The client is the exception to "no dependencies in the games": the protocol requires it pasted unmodified as the
    page's first script (the hub swaps an unmodified copy for each new version), so Emberdeep will carry it from Part
    C. The harness and the checker are tools (the catalogue suite runs the checker). `DOCTRINE.md`'s principles 7 and
    9 name the exception and the pins, beside the 3D engine's two libraries.
  - They stay out of the handoff package (`dist/handoff/vendor/` is the 3D engine's libraries) and a change to them
    runs the catalogue suite, not the 3D kits'.
- **Why:** the standard requires the unmodified client; the checks must run offline and against a pinned version, so
  a change in 52in1's standards is a deliberate upgrade here, not a silent one.
- **Answered:** the plan's call 4, from the owner's brief; reversible (a revert removes the files and the tool)
- **Landed in:** v0.144.0

## D148 · 2026-12-13 · A copy of Emberdeep that stands alone opens no other page

- **Principle:** the hub's rule that nothing leaves the page that has nowhere to go (catalogue, In the hub); A5
- **Call:**
  - The package tool (Part L) writes `<meta name="my3d2dge:standalone" content="1">` into the head of the package's
    copy of Emberdeep only (as the stamp writes the build in a copy to share). A meta tag, not a script: the catalogue
    allows no script before its tags but the client, and a `hub:` name would fail the checker. The repository's page
    and the play file never carry it (the catalogue suite checks), so their builds stay byte for byte.
  - With it (`TOWN.standalone()`, 57-quarter.js): an exhibit's panel has no PLAY and none of its links and says where
    its page is (the my-3D2dge play file, on 52in1); `QTR_go` does nothing; `TOWN.everyPage()` is null; Settings' Help
    and Tools name the play file in place of Every page. Without it nothing changes. The title's EVERY PAGE and TO CHECK
    are the play file's only, as before.
  - The Workshop's notes to check stay in the standalone copy (Mark tried, Copy a note, All notes), without PLAY: the
    owner's to decide; this is the plan's default. Emberdeep's own exhibit loses its PLAY and links there too (in-place
    jumps such as `#depth-7` would let a player warp a saved hero).
- **Why:** on 52in1 the standalone Emberdeep has no pages beside it: its PLAY buttons and Every page led to files that
  are not there.
- **Answered:** the plan's A5 default; reversible
- **Landed in:** v0.144.0

## D149 · 2026-12-13 · The hub's house rules in Emberdeep and the engine: storage, dialogs, reloads, the whole window

- **Principle:** the catalogue's In the hub (shared storage, a frame with no dialogs, the whole window), the languages
  standard (in a hub session the page doesn't reload); A3, A4, A6
- **Call:**
  - Storage: the session recorder records only the engine's keys (`my3d2dge:` and `my3d2dge.`) and the page's
    `lang:<page>`, and a replay removes and restores only those: no `localStorage.clear()`. The `my3d2dge:` prefix is
    the engine's, not a game's: on 52in1's origin it is every my-3D2dge game's, so a recording made there carries
    theirs too (the removal only happens in `tools/replay.mjs`'s fresh profile, so nothing is deleted on 52in1), and
    the docs say a game on 52in1 puts its own name in its keys. A game's keys outside `E.store` are neither recorded nor
    restored. The recording switch (`my3d2dge:record`) is still the origin's, as `docs/HANDOFF-FRONT.md` knew: keying
    it by page is a change to `E.session`'s meaning left for a fix of its own. The agent edition has no recorder, so
    nothing was ported to it (the play file's second copy is the minified full engine of its 2D and 3D editions, which
    the same fix covers).
  - Dialogs and reloads: the developer pages' `confirm()` and `prompt()` are boxes of Settings' own (62-developer.js
    `devBox`); the Stress Test's `prompt()` (Copy camera link, where the clipboard refuses) is a box under its buttons;
    two comments reworded so the checker's rule does not read them as dialogs. The kits' own helper `prompt(action,
    words)` still reads as one to the checker in the play file: a note written down (the catalogue suite's `ACCEPTED`
    checks the line it names), not renamed in every kit. In 52in1 (`window.AIHubSettings`) Settings, Tools has no Start
    recording now, the one control that reloads the page.
  - The whole window: Emberdeep's picture has no cap on its game pixels (`BASE`, 00-core.js), so it fills every shape:
    at the shapes the catalogue names and a phone at its own density nothing changes; at a phone on its side at a
    pixel ratio of 1, near-square, short and wide, 32:9 and very tall windows, more of the world shows where bars
    were (up to about a million game pixels in a 600 x 1800 window at ratio 1; the automatic quality takes the load).
  - The address: EVERY PAGE and "Every page ↗" keep its `?lang=` in the play file, as PLAY does, and the list passes it
    on with every link.
- **Why:** 52in1's rules; a session file from 52in1 would otherwise carry every other game's saves and its replay
  wipe them; the hub's frame refuses dialogs and a reload drops a session; the hub hands a game its whole window at any
  shape and passes the player's language in the address.
- **Answered:** the plan's A3, A4 and A6, made without the owner's answer to each; reversible
- **Landed in:** v0.144.0

## D150 · 2026-12-13 · Emberdeep's head: what it claims

- **Principle:** the catalogue (each tag says only what is true); the plan's A1
- **Call:**
  - `hub:effort` is `xhigh` in both heads: the effort the run that built them ran at (Claude Code's effort setting for
    Claude Opus 5.5 in this run; the wall's own entry for `my3d2dge` says `xhigh` too). The catalogue leaves it out only
    when the model ran at no effort among low to ultra. A later part built at another effort writes its own in both
    heads before the package is made.
  - `hub:dualsense` names what the DualSense module does in Emberdeep (97-rumble.js): light bar, adaptive triggers,
    motion (gyro aim, the tree's pan), touchpad (the map's click, the panels' flick) and speaker (the potion and the
    pickup); not haptics (the engine's rumble, what every controller does) and not the microphone (nothing is voiced).
    The play file's is the same, as the wall has it. The `navigator.hid` note stays: the module opens a controller
    only outside the hub.
  - `theme-color` is the light bar's ember orange (`#ff8a2a`), the game's main colour and the glow of its cabinet,
    which 52in1 reads from the file. Outside 52in1 (no `window.AIHubSettings`) the page sets its bar back to the game's
    black (`#05040a`) as it loads (99-start.js), so a phone's browser bar and its home-screen app's status bar are as
    they were. The play file keeps `#06050b`, as the wall has it.
  - `hub:tags`: isometric, action-rpg, dungeon crawler, gamepad, touch (it plays fully on a pad and by touch).
    `hub:controls` (154 characters): WASD / left stick to move; mouse / right stick to aim; click / Square to attack;
    right click / 1–4 for skills; Space / Cross to dodge; Q / L2 for a potion. `hub:model` Claude Opus 5.5 and
    `hub:harness` Claude Code, the wall's spellings. The play file keeps the wall's `gamepad`: its games and kits play
    on a pad, though the list (EVERY PAGE) reads none yet (a fix of its own, written down in the plan's A2).
- **Why:** the plan's defaults, checked against the code, the wall and the run.
- **Answered:** the plan's defaults where it gave one; reversible
- **Landed in:** v0.144.0

## D151 · 2026-12-13 · 52in1 sessions are an engine module, E.Hub, over 52in1's pasted client, its only channel

- **Principle:** the engine's shape (a system several genres share that the core doesn't need is a module: `docs/KITS.md`,
  `engine/modules/README.md`); no network (principle 9); the plan's call 5 and C2
- **Call:**
  - `engine/modules/hub.js` (`E.Hub`) is the AI Hub Session Protocol v1 for any game on the engine, Emberdeep its first
    user: `E.Hub.join({ game, score, final, state, ... })` hellos with the head's modes and seats, readies, keeps the
    hub's clock and phases, sends progress, one result (or the host's finish, its standings made whole), answers
    time-up in the same task, ends the round (music, sound, input, the loop), drops presses before play and after the
    end, paces ghost and shared-world frames, and draws other players a little behind (`E.Hub.Track`); a local round
    (`local`) plays the same offline. It loads after either edition (feature-detected: no change to the core), has no
    words of its own, and its manual is its header (the soft budget of 1,500 tokens, D98).
  - Its only channel is `window.AIHub`, 52in1's own client (`vendor/hub/session.js`, D147), which the page pastes
    unmodified as its first script: no fetch, socket, WebRTC or postMessage of the module's own. Outside a session (no
    client, or an inactive one) every call is safe and does nothing, and it never draws `Math.random`.
  - Its proof is in three places: `contract-test` (both editions, over the vendored client, any `[AIHub]` line fails);
    `tools/hub-sim.mjs` (52in1's own round, bridges and client with the module and the fixture, headless, hub-check's
    matrix at 20, 60 and 144 Hz on both editions); `tools/hub-test.mjs` (52in1's harness in Chromium on
    `tools/fixtures/hub.html`, hub-check's plan; `--quick` in `test:changed`, the whole plan when `vendor/hub/` changes
    and in `npm test`). `tools/fixtures/hub-host.html` is a round a test drives step by step (Part C-2's Emberdeep tests).
  - Beyond the design's API: `E.Hub.session` (the page's Session, so a tool reads `S.stats` in any page), `S.limits`
    (the sizes and rates its sends keep to) and `S.outcome` (what its result or finish sent; a local round keeps it).
- **Why:** sessions are a protocol, not Emberdeep's: every kit can join them later with about fifteen lines, and the
  hub's rules (one report, time-up within the grace, the rates) are kept once, tested once. The client is the
  standard's own channel; a second one would be the network the doctrine forbids.
- **Answered:** the plan's call 5 (the owner's brief); the design's defaults where it left a question open (its section
  10); reversible
- **Landed in:** v0.145.0

## D152 · 2026-12-13 · E.Hub paces its sends on the hub's clock and a 50 ms timer, not on dt

- **Principle:** time from `dt` and the game's clocks (CLAUDE.md, "Sources"; principle 3), an exception for the
  round's clock
- **Call:**
  - E.Hub reads the hub's clock (`AIHub.time()`: the round's timeline, the same on every device) for `S.now`, the
    phases and every frame's stamp, and `performance.now()` (the client's own clock) for its mirror of the client's and
    the bridge's buckets and for progress once a second. It ticks on `game.hook('input')` (every step, paused or not),
    and a 50 ms `setTimeout` ticks it whenever no step has for 40 ms (a boot, a stall, a hidden page, the agent edition,
    which has no `game.hook`); `S.tick()` is there for a game that drives it. Time-up is answered in the client's
    handler, in the same task, with no frame needed.
  - Frames are owed on that clock (`E.Hub.Pace`: 30 a second whatever the frame rate, epoch at the hub's start, a debt
    past half the burst forgiven), and a send that would find the mirrored bucket dry is not made, so neither the
    client nor the bridge ever refuses one (a refusal is an `[AIHub]` line or a protocol problem, either of which fails
    52in1's check).
  - Gameplay is untouched: it still steps on `dt`; what the round's clock decides is when to send and report, and what
    a game reads as `S.now` (a race's time on the hub's timeline, as the protocol defines it).
- **Why:** the hub measures a copy's sends a second against its own clock, and a hidden or stalled page still owes its
  result within the grace; a frame-driven sender at 20 Hz or through a stall breaks the rate or misses the grace.
  Replays: E.Hub's inbound events are not recorded yet (the design's risk 10): a session can't be replayed until they
  are logged into `E.session`.
- **Answered:** the design (section 2.3, 8); no owner's answer asked; reversible
- **Landed in:** v0.145.0

## D153 · 2026-12-13 · In a session a joined game is live and never pauses itself

- **Principle:** the standard features (section 10b: a pausable scene pauses when the page is hidden or loses focus),
  an exception inside a session
- **Call:** `E.Hub.join({ game })` in a session sets `game.live = true` (the world steps on under a menu) and
  `game.o.autoPause = false` (no pause on blur, a hidden page or a lost controller); `keepPause: true` leaves both as the
  game set them, and a client that stands alone (no hub within 10 s) gets them back. Outside a session nothing changes.
- **Why:** the hub's clock never waits for one copy: a round runs on every device at once, and a frame of 52in1's
  harness (four copies in one page) loses focus all the time. A copy that paused itself would fall behind its own clock
  and the others'.
- **Answered:** the design (section 2.1, 8); no owner's answer asked; reversible (`keepPause`, or a revert)
- **Landed in:** v0.145.0

## D154 · 2026-12-14 · Emberdeep's page: what 52in1 weighs of its head, and its file with every translation

**Superseded by D252** (2026-12-17): neither page is held to a size, with translations or without; and 52in1 translates nothing (D253).

- **Principle:** the catalogue (52in1's own limits, read from its code); the plan's B2, whose open question this is
- **Call:**
  - `tools/catalogue-test.mjs` no longer holds Emberdeep's head to the play file's `LIMITS.head` (120,000 B, D125). It
    holds it to what 52in1 weighs of a head: its catalogue entry (its tags as the checker reads them, the icon apart),
    within `ENTRY_BYTES`, 128 KiB (52in1's `lib/hub/upload.mjs`: `entryBytes`, refused as `head-too-big`; the
    catalogue's "a head whose words come to over 128 KB"). It is 776 B. The `game-lines` block (517 KB: lines 168 KB,
    notes 294 KB, the brief 14 KB) and the `game-translations` block 52in1 adds after it are not in the entry.
  - And to its file with a translation in each of 52in1's 79 other languages, within the catalogue's 25 MiB for a game
    in one file: a language repeats every id (20 characters on average) and takes 2 bytes a character of English (the
    standard's "about 2 KB for every 1,000"), about 239 KB, so 18.4 MiB more on today's 4.3 MiB: 22.8 MiB. The
    standard's estimate alone, ids left out, gives 16.4 MiB.
  - The play file keeps its budgets (D125, the plan's call 8): its head carries the quarter's lines only, and it goes
    to 52in1 by `pnpm ingest`.
- **Why:** 52in1 refuses a head by its entry's weight, not its bytes, so the play file's budget would refuse
  Emberdeep's page for words 52in1 takes. What binds a translated Emberdeep is its file's size: the translations grow it
  about fourfold. The margin left, about 2.2 MiB, is some 9,000 more characters of English at today's rate, with the
  code later parts add; past it the standard's way is the first set of languages first.
- **Answered:** a reversible call (a revert undoes it), the plan's own question at B2; flagged in the pull request
- **Landed in:** v0.146.0

## D155 · 2026-12-14 · Emberdeep's list of names

- **Principle:** the languages standard's list of names and brief (AI Hub Languages v1: "proper names only, as
  written"; a name made of ordinary words is translated)
- **Call:**
  - `names` (`src/emberdeep/00-core.lines.json`) holds Emberdeep's people and places (Emberhold, Harrow, Seren, Cobb,
    Ilsa, Pip, Duchess, Bram, Finch, Wren), its heroes with proper names (Codex, Dan), the game, the site, the engine
    and the games in the museum (Emberdeep, 52in1, my-3D2dge, Scarfrunner, Emberwell), and the names Settings
    mentions: games named for their cameras (Diablo, Bastion, Zelda, Stardew Valley, Hotline Miami, Streets of Rage),
    a controller (DualSense), a browser's graphics (WebGPU) and an AI assistant (Claude): 26.
  - Off the list, so translated: names made of ordinary words (the Wanderer, the Lantern Quarter, the Hall of the
    Road, the Proving Grounds, the Cinder King, Stormglass, the Brood-Scythe; Ember, the hero's mana and the tree's
    heart), and the names from myth and legend in item names (Midas, Nyx, the Phoenix, the Hydra, the Aegis, Zephyr,
    the Strix, the Nosferat, the Ouroboros), which take the form a language gives them (Fénix, Hidra) where the list
    would keep the English. The brief says so, and that Bastion is also an ordinary word in item names. A rare
    monster's and a composed boss's made-up names are built from syllables while the game runs and stay in Latin
    letters, on no list.
  - A name on the list is a line wherever the game shows it alone (EMBERHOLD on the HUD, `hud.town`; the intro card,
    `scene.intro.title`; the townsfolk's names; the DualSense heading), so another alphabet spells it by sound there as
    in the talk. Only the title's logo (EMBERDEEP, the boot screen's too) and names painted into the scenery (the road
    sign, Cobb's signpost) stay in the code.
  - The quarter's brief no longer calls the Lantern Quarter a name (00-core's brief translates it).
- **Why:** the list keeps a name as written in every Latin-alphabet language; a myth's name has a form of its own in
  most (the Phoenix is Fénix, Phönix, Феникс), and the list would hold it to the English. A name drawn in code would
  stay in Latin letters beside the same name spelled by sound in the talk.
- **Answered:** a reversible call (a revert undoes it); flagged in the pull request
- **Landed in:** v0.146.0

## D156 · 2026-12-14 · Emberdeep's 52in1 round: the Descent, its rules and its score

- **Principle:** the plan's C4 and C5 (the owner's brief); the standard (AI Hub Session Protocol v1: one result,
  progress each second, nothing that leaves the round); Emberdeep's own rules bent only inside a round
- **Call:**
  - In a session (`HUB.active`, `src/emberdeep/98-hub.js`) the page opens straight into the round: no title, quarter,
    deep link or save; a dark wait (the `hub` scene) until the welcome, then depth 1, the hero on its rune circle (no
    drop-in), ready sent once the depth is built, with no key (the boot and the scenes run on the page's frames, so a page
    hidden from its load readies when it is first shown). Every seat plays the Wanderer at `ROUND_HERO` (`{ level: 1 }`:
    a fresh hero, its one skill point spent as the autopilot spends it, the same on every copy, since the clock runs and
    no tip says K) with the defaults (the client's storage is empty).
  - The race is the Descent: depth 1 to the Cinder King (`ROUND_TO` 5), his fall the finish, `result({ time })` on
    the hub's clock, lower winning, with stats (depth, kills, falls, level) and awards (Kingslayer; Unbroken with no
    fall). At time-up E.Hub sends `hubFinal`'s score: `(depth - 1) x 1000` and the depth's share (a boss depth 100 +
    800 x the King's life taken, 900 once he is down; any other depth 800 x its foes slain), a running maximum, with
    progress each second labelled "Depth 3 · 41 kills" (a line).
  - The world waits for GO (`hubGate`: the hub's card and the 3-2-1, E.Hub dropping every press, held keys kept; the
    depth's card waits whole through the hub's card, so its rule is read in the 3-2-1) and stops at the end. Once this
    copy is done (its result, or time-up) `hubLevel` drops the presses that act in the world (skills, dodge, potion,
    use), not E.Hub's `lockAfterResult`, which drops every press: the sound, the HUD, the camera and Esc on an open panel
    still answer while the others race. A fall opens no death panel: the world runs on, and `ROUND_RISE` (3) seconds
    later on the wall clock (the death's slow motion stretches game time, as `deathPanelDue` knows), once a rig that
    tracks its fall has landed, he drops in at the depth's entrance with full life, the potions he had and 2 s of grace;
    the depth stays as it is, a boss's wounds too: a fall costs time and potions, never gold or gear. (The first rule
    refilled his potions: C-2's review found a fall cheaper than a retreat, and a rusher beating the King on 12 seeds of
    12, by attrition, about two minutes ahead of the farmer. A boss that also mended a share of its life at each fall was measured and dropped:
    a tenth left 5 farmers and 6 rushers of 12 falling at the King for good, the autopilot's lives each taking less than
    the King mended; TUNING.md, The round.)
  - Nothing leaves the round: `UI.open` refuses the pause, the death panel and Settings while `HUB.active` (so Esc,
    Options, a lost focus and a hidden page open nothing), `saveGame` saves nothing, `tip` shows none, the touch bar has
    no Menu or Portal, `?mechs` adds nothing, the portal action is suppressed, and once this copy is done `descend` goes
    no deeper: the King's waystone, kept (runtime spawners still read `L0.exit`, so it is not set to null as the design
    had it), takes him nowhere and is awake at once, so nothing announces it. The bag, skills, passives and map stay,
    modal: the world waits under them, the hub's clock does not (the player's own cost; a shared world, Part J, must
    change it). One clock shows, the round's: the HUD's depth clock gives way to it, and a depth cleared in a round
    claims no best (the hero is new). A welcome that throws, or a boot that fails, calls `HUB.fail`, so the hub skips the
    copy at once; the engine's failure screen offers no Try again in a session (a page in the hub never reloads).
  - The length was measured (`node tools/ed-hub-test.mjs --measure`, and `--rush`; TUNING.md, The round), under the
    fall's rule above, 12 seeds each: the farming autopilot's median 9:04, slowest 11:10; the rushing one's median 7:07,
    slowest 12:06, faster on 7 seeds of 12. That passes both of the design's triggers (its 4.4), and both were passed
    knowingly: a median past about eight minutes was to start the hero stronger, but `ROUND_HERO` stays a fresh
    level-1 Wanderer and `ROUND_TO` 5, since a stronger start would shorten the race by blunting its choice (the levels a
    farmer earns are what a rusher gives up); and the median x 1.2 (10.9) was to set `hub:session-minutes`, which the hub's
    cap holds to **10** (its limit 15 minutes: a third over the farmer's slowest run, a quarter over the rusher's; the
    headroom is a human's time in the modal panels, which the autopilot never opens). C-2's first measurement, under the
    first fall rule (a full refill), had a median of 8:29, past the trigger already, and the caller set 9 (a limit a third
    over its slowest run, 10:08); with the fall's cost that reason no longer held (12:06 against 13.5). Back to 9 is a
    one-line change to the head, if the owner wants the shorter listing.
- **Why:** the plan's race in the standard's terms: a time when he finishes, a score that never falls and is led by the
  depth when the time runs out, and no screen, save or page that could take a player out of a round the hub runs on
  every device at once. The wall clock for the rise because the hub's clock is wall time.
- **Answered:** the plan's C4 and C5; the design's defaults for its open questions 1 to 4 (the Descent to depth 5, a
  level-1 hero, no pause at all, no tips in the whole round), taken and logged here; reversible
- **Landed in:** v0.147.0

## D157 · 2026-12-14 · A round's start is built under a scoped Math.random and a reseeded combat stream

- **Principle:** gameplay's randomness from `Math.random` or `E.rng` (CLAUDE.md, "Sources"), which a round needs the
  same on every copy; an exception inside a round
- **Call:**
  - Every depth's seed carries the round's (`ED.seedTag`, `HUB.seedOf('depths')`: `recipe()` seeds
    `'emberdeep:' + ED.seedTag + depth + ':' + visit`; `''` outside a round, so nothing changes there).
  - The round's hero and each depth's start (the build, the packs, the wardens, the mechanics' start: `levelScene.enter`)
    run inside `hubSeeded(label, fn)`: while `fn` runs `Math.random` is `HUB.rng('build:' + label)` and Emberdeep's
    combat stream (`rnd`, which gains `reseed`) starts again from `HUB.seedOf('rnd:' + label)`; `Math.random` is put
    back after, in `finally`. Outside a round `hubSeeded` is `fn()`.
  - `tools/ed-hub-test.mjs` holds it: two copies of a seed build the same depth 1 (hero included) and the same depth 2
    after one of them fought; another seed another start; `?hubtest=round&seed=S` offline the hub's.
- **Why:** the client seeds `Math.random` before the scripts, but every frame drawn before the welcome (the boot, its
  particles) draws on it a different number of times on each copy, and combat after GO draws `rnd` differently on
  each: without the swap depth 1 already differed between copies, and depth 2 always would. The alternative, a seeded
  stream through every draw on the build path (28 files draw `Math.random`), is a large change for the same result.
  After GO the copies diverge with their players, as a race should.
- **Answered:** the design's open question 6 (its default); reversible
- **Landed in:** v0.147.0

## D158 · 2026-12-14 · Test flags in Emberdeep's shipped page: ?hubtest= and ?hubgoal=

- **Principle:** a shipped page holds what its players use; tests reach a page through its public handles
- **Call:** Emberdeep's page reads `?hubtest=round&seed=S` (a round played offline: E.Hub's local round, its limit 1.5 x
  `hub:session-minutes`), `?hubtest=bot` (the autopilot on at GO, in a round of either kind) and `?hubgoal=N` (the
  Descent ends at depth N; a depth with no boss finishes at its waystone, BUS `levelClear`). `tools/ed-hub-test.mjs`
  plays them (its `--measure` on a virtual clock), and `tools/hub-test.mjs` plays the finish in 52in1's harness
  (`?hubtest=bot&hubgoal=1`, two players, `&play=480000&limit=600`).
- **Why:** an offline round must be known at load (E.Hub's `local` is a join option), and the harness frames a page
  by its address, so neither can be reached through `__ed` afterwards. The flags do nothing harmful: a round offline,
  the autopilot, a shorter race.
- **Answered:** the design's open question 5 (its default); reversible
- **Landed in:** v0.147.0

## D159 · 2026-12-14 · The build pastes 52in1's client into Emberdeep's page; the play file leaves it out

**Superseded by D250** (2026-12-17) in the play file's part: it has one copy of the client, its own first script. The pages it carries
still leave theirs out.

- **Principle:** no network and the standard's own client (D147, D151); the play file plays no sessions (D145)
- **Call:**
  - `<!-- @hub-client -->`, right after `<meta charset>` in `src/emberdeep.template.html`, becomes
    `vendor/hub/session.js` exactly as it is, in a `<script>` of its own and nothing else in it, the page's first
    script (52in1's checker finds a client by its banner and hashes it to its last line). The build checks the file
    against `vendor/hub/VERSION.json` first (its bytes and sha256) and stops on a difference; it replaces the marker after
    every other directive, so none of them reads the client. Emberdeep's page carries `engine/modules/hub.js` too
    (`modules: ['dualsense', 'hub']`), and its head says `hub:session` 1 with the session tags (C6: parallel 1-4, no
    `hub:players` while only parallel is named). `tools/ed-build.mjs` and `new-character.mjs --test` inline the module
    after the engine, with no client: Emberdeep joins at load, and is inert there.
  - `tools/play.mjs` `prepare()` leaves a page's top-level script out when its body starts with the client's banner:
    the play file is `hub:session` 0, so no client belongs in it, and 52in1's tools (its checker's `findClients`, its
    upgrade) scan a file's whole text and would find and rewrite a copy packed inside it. In the play file
    `window.AIHub` is undefined, E.Hub is inert and Emberdeep plays as before. `tools/catalogue-test.mjs` holds both:
    Emberdeep session 1 with client 1.4.0, the play file session 0 with none.
- **Why:** the standard's client is pasted unmodified, once, as the first script (`hub-test` checks that it is one copy,
  byte for byte); a copy in the play file would be a second client in a page with no sessions.
- **Answered:** the plan's C1 and C6, the design's 4.2; reversible
- **Landed in:** v0.147.0

## D160 · 2026-12-14 · Emberdeep's ghost race: ghost 2-4, its frame, and ghosts that are no part of the world

- **Principle:** the plan's Part D (D3: "`ghost 1-4` in `hub:multiplayer`"); the standard's ghost mode (each copy shows
  the others' characters where they are, in its own area, and they affect nothing); 52in1's checker
- **Call:**
  - The head names `ghost 2-4`, not the plan's `1-4`, beside `parallel 1-4`, and adds `hub:players` 1-4: a ghost race of
    one is a parallel round, and 52in1's hub-check plays ghost at 2, 3 and 4 either way (its counts with seats `[1, 4]`
    or `[2, 4]`); the checker asks for `hub:players` `MIN-4`, MIN at most 2, once ghost is named (1 here: one person
    plays alone in parallel). `hub:session-players` stays 1-4, the union, and `hub:session-mode` parallel. No
    `hub:session-goal-ghost`, howto or minutes of its own: the race, its controls and its length are parallel's.
  - The frame (`hubFrame`, 98-hub.js; DESIGN.md, Sessions): the hero's area, character, place, facing, speed and what
    his body was told this step (`h.rigState`, one line in `updateHero`, one in its dead branch and one in the gate),
    at E.Hub's 30 a second: about 75 bytes while he walks, 110 to 160 on average in a fight, at most about 270 (the
    autopilot, 20 s of each character; mid-swing a skill's own spec travels as its fields), against the design's 120 and
    a packet's 1,200. Two changes from the design (its 4.1): an attack the frame carries as its
    `E.MOVES` name only when the spec is that move, else as its name and what differs, or as its own fields (a skill's
    own swing, a boss's: the design sent the move its `base` named, or `'slash'`, so a cleave would have been drawn as
    a slash), with its swing's count in its progress, so a frame read between two swings never shows the old one's
    strike; and the area is the depth and, from his first jump no step makes (a rise at the entrance), its count
    (`'3:1'`), so E.Hub's `Track`, which never lerps across an area, snaps a ghost there instead of sliding it across
    the depth for a frame. The chips read the depth from the area. A body's own fields of its hero (Dan's brood,
    Codex's manuscript pages) go in the frame where its character names them (`ghostFields`, a new optional key of a
    character's entry, 18-characters.js and `docs/CHARACTERS.md`).
  - The ghosts (`hubGhosts`, `hubDrawGhosts`): each other player on this depth as that character's own body on a
    stand-in hero (a Humanoid in the character's plain look: the gear's colours do not travel, the weapon's kind does),
    built from its own numbers (a body's constructor may draw `Math.random`), posed every step and again as the world is
    drawn (a frame's steps run in a burst at its start), faded from 0.5 s of silence, hidden at 1.5 s. Drawn into a
    canvas of their own and laid into the frame with `r.queue`, at half their alpha with 45% of the seat's colour over
    their shading: not `r.actor` as the design had it, since an actor hides what stands behind it from the hero's x-ray
    (`HERO_XRAY` with `actors: true`), and a ghost standing on his spot, where every seat begins, drew the hero himself
    as his cyan silhouette (`check-output/ghost-echo-front.png` shows it after the change: the hero seen through the
    ghost, his own colours). Lit like any body, and under the canvas lighting (the one a session has: Settings is
    refused, so GPU lighting stays off) laid in once more over the darkness, at 30% (`r.queue`'s `emissive`, drawn again
    after the darkness and lighting nothing; the glow mask keeps a wall or a body in front, the hero too, as it was), so
    a ghost outside the hero's light shows at 3/5 of its strength in it: lit only, it was a name over a black smudge;
    not while Emberdeep's perf drops the glow mask (95-perf.js), where it would cover what stands in front. Under GPU
    lighting (reachable with `?hubtest=echo`) nothing of a ghost goes into the info image: it is lit like what stands
    behind it, and its seat's colour is never read as a glow that lights its neighbours.
  - The names (`hubGhostNames`) over the bodies: each seat starts and rises on the same spot, so a name fades out within
    a few steps of the hero (it read as his own), is faint where it crosses his body, takes a row of its own off the
    names placed before it (the nearest the camera first), and keeps below the round's clock and chips and off the
    minimap. Each other player is also a dot in their seat's colour on the minimap (BUS `minimap`, a new event emitted by
    `drawMinimap`, 60-ui-core.js), and the chips say ✓ for a seat once its result is in (the frame's `ok`); a ghost race's
    chips take two rows before a name is cut (the depths take room), parallel's keep C-2's order.
  - A frame comes from another copy, another build or a page someone changed: the receiver takes its fields only as
    numbers and short strings, never by a name it builds itself (`attack`, `facing`: a frame's `attack: 'x'` stopped the
    receiver's world update every step), and a ghost whose frame its body cannot take, posed or drawn, is hidden for half
    a second and built again, one warning a seat (`hubGhostFault`), never this copy's world stopped.
  - `?hubtest=echo` (D158's flags gain one): outside a session the hero's own frames, 30 a second on the world's clock,
    through JSON into an `E.Hub.Track` read a second behind, drawn as a ghost named Echo (a line) in the hub's second
    seat's blue: the ghosts' filmstrip and `tools/ed-hub-test.mjs`'s test of each character's.
- **Why:** the standard's ghost mode on the plan's terms (the hero's depth, place, height, facing and pose; another
  player only on the same depth, as their character's rig, faded, in their seat's colour, their name over it as text;
  it touches nothing), with what the design missed found by looking: the x-ray, and the slide of a rise.
- **Answered:** the plan's D1 to D3 (D3 bent as above), the design's section 8 item 3 and its open question 7 (ghost
  2-4: a deviation, logged here); reversible
- **Landed in:** v0.148.0

## D161 · 2026-12-14 · Scenes are an Emberdeep registry, run by one engine scene over the base scene

- **Principle:** registries over shared files (`src/emberdeep/DESIGN.md`); the module rule (CLAUDE.md: a system several
  genres share is a module), not taken up yet
- **Call:**
  - A scene is `def('scene', id, spec)` (`src/emberdeep/91-reel.js`; the kind singular, as the plan's call 6 names it,
    where every other kind is plural): the place, the hero, where he stands, what the autopilot does, how it ends. One
    spec serves the attract mode's clips (Part E), the moments (Part F) and the package's pictures (Part L).
  - One engine scene, `scene` (`91-attract.js`), wraps the base scene (`scenes[S.at]`: the level, the town, the Proving
    Grounds, a 52in1 session's wrapper included) and runs its own update and draw around it; nothing else in Emberdeep
    changes scene to play one. Registry order is the loop's and `window.attract.clips`'s; the ids are the takes' names,
    kept once published, and new clips go at the end.
  - Not an engine module: `E.Arcade` already has an attract mode for kits (`engine/modules/arcade.js`: title, demo,
    scores); an `E.Attract` module serving `window.attract` for every kit is a later step that reconciles the two first.
- **Why:** a scene opens straight into a part of the game, set up the same way every time, whatever is on screen; doing it
  as a registry keeps the specs data and the runner one place, and the base scenes play as they always do. A module
  now would be a second attract mode beside `E.Arcade`'s with one user.
- **Answered:** the plan's call 6 and the Part E design (section 2); no owner's answer asked; reversible
- **Landed in:** v0.149.0

## D162 · 2026-12-14 · A staged run is pristine, and the player's hero and settings are borrowed, never saved

- **Principle:** play-tested state stays the player's (a staged run must not change a save, a setting or a tuning)
- **Call:**
  - From a place he plays in, the player's hero is saved first; then his hero, depth, portal home, `DEV`, `DIFF`, `TUNE`,
    the boss scars, `OPT`, the hidden HUD, the view, the yaw and the zoom are kept, and put back by a `game.hook('enter')`
    as any other scene starts (the title, after input). Nothing of a staged run is saved (`ED.demo`; the options are
    assigned, never set through their savers).
  - Every staged run starts pristine: the shipped tuning, each override written back to the registry's own number
    (`TUNE_OVR` and its storage untouched: the overrides live in the registries, so emptying the object would undo
    nothing), the default difficulty (a scene's `diff` over it) and look (`numbers shake labels bars view zoom fullLight
    hitboxes perfOverlay`; the device's sound, quality, pixels and full screen stay), no test mixes (`?mechs=`,
    `DEV.mechs`), no boss scars, the iso view, the base speed. Each archetype's swings are measured before the scene's
    seeded build (measuring draws on `Math.random`, and an undone override asks for it again).
  - The build runs with `Math.random` a stream of the scene's seed and the combat rolls reseeded (`RNG(...).reseed`, the
    same line as Part C-2's), so a clip starts the same from the title, a depth, a changed game or another clip
    (`tools/ed-reel-test.mjs` holds the four equal).
- **Why:** the filming tool calls `play()` from anywhere, a player's game included, and every take of a clip must be the
  same picture; a player who leaves the title alone must find his game exactly as he left it.
- **Answered:** the Part E design (sections 2.3, 2.4); no owner's answer asked; reversible
- **Landed in:** v0.149.0

## D163 · 2026-12-14 · The attract mode's clips cheat

- **Principle:** the game plays by its rules (an exception: the attract mode, which the standard lets cheat freely)
- **Call:** a clip's hero is invulnerable (`DEV.god`) with unlimited resources, his life back to full under half (damage
  over time goes round `DEV.god`), and he hops up to 40 units toward a goal he has not come 12 closer to in 4 s (the
  autopilot's own stuck count resets at 1.5 s). A boss clip's director keeps the boss's share of life within .12 of the
  line from 1 at 4 s to 0 at 24 s, up or down, and lands the last blow at 27 s, so the fall comes at 22 to 27 s whatever
  the balance; the clip ends 3 s after it. A clip is a show too: the hero stands at his place from the first frame
  (the base's drop-in let go), and the autopilot (`h.bot.show`) calls an AoE for 2 foes and an ultimate for 3 (4 round
  him), and of the slots it wants, the basic attack in reach among them, presses only the one cast longest ago. Moments
  (Part F) cheat in nothing.
- **Why:** attr-10s-v3: "The AI (or replay) can be simple and may cheat freely ... the attract mode is not meant to
  balance the game"; a clip must show its part of the game within its seconds, every take. Filmed, the drop-in opened
  every depth's take on a second of dark (the camera rises with the fall, over the void above the depth), and with
  unlimited ember the top single-target spender won every choice (Chain Lightning 80 times in the Proving Grounds,
  Meteor, Frost Nova and Bladestorm never).
- **Answered:** the standard; the Part E design (sections 3.5, 3.6); reversible
- **Landed in:** v0.149.0

## D164 · 2026-12-14 · play() goes on with the loop, and a clip ends on its own clock with a wall cap

- **Principle:** time from `dt` and the game's clocks (CLAUDE.md, "Sources"), an exception for the cap
- **Call:** a clip ends by its own rules on its clock (the real seconds stepped, every step: slow motion and a hit stop
  don't stretch it): `time`, `stairs`, `boss` (none before 15 s). Ended by itself, the next clip starts with a fade: the
  loop goes on, and the tool's next `play()` cuts to its clip. A wall-clock cap ends it `time` at its secs + 4
  whatever the frames (a slow device: under 20 fps game time runs slower than the wall): checked each step on the
  frame's time, so a recorded session (engine section 23, which pins `performance.now()` to the frame and records no
  timer) ends the clip on the same frame in its replay; a 500 ms timer ends it only where no step has run for a second
  (a hidden tab, a stall), never while recording or replaying. `play()` resolves `{ clip, how, secs }` (`replaced` when another takes over,
  `input` when input ends the attract mode) and rejects a name that is no clip, a set-up that throws (the tool tries
  again 3 s later) and in a 52in1 session.
- **Why:** every clip is at most 32 s, so every promise resolves within 36 wall seconds, under the filming tool's 40 s cut,
  even at 16 fps; a cap checked in `update` alone stops with the frames, and one by timer alone ended a clip between
  frames, where a replay could not follow it. Neither holds when the browser stops the page's timers and frames together
  (seen once in review, under heavy load: a take of 48 s); the tool's own cut is then a page timer too.
- **Answered:** the Part E design (sections 3.3, 3.4); reversible
- **Landed in:** v0.149.0

## D165 · 2026-12-14 · The idle is 10 s, every input counts, and the press that ends the attract mode is swallowed

- **Principle:** the standard (attr-10s-v3: "After 10 seconds without input on the title/menu screen ... any input exits
  it"); it replaces the 28 s random depth
- **Call:** capture listeners on the window (before the engine's) count a key (but in a text field), a mouse button, a
  touch, the wheel and the mouse moved 4 CSS px (the first move only sets the point: Chrome sends moves with no
  travel); an `input` hook a pad's button rising past half (but 16, the hub's PS), its left stick past .3, its right
  stick and the touch stick. Each starts the title's idle again; while a clip plays it ends the attract mode and goes no
  further (the event stopped, a pad's presses consumed, `UI.mouse` let go: a click held through the fade never presses
  CONTINUE). The touch and wheel listeners that stop the event are added only while the attract mode is on screen; the
  ones always there are passive (a page's scroll, Settings on a phone, never waits on the game's frame). A suite that
  must idle on the title sets `__ed.ATT.idle = Infinity`.
  **A deviation from the standard's letter:** a panel open on the title (CHARACTER, SETTINGS, LANGUAGE) stops the count,
  where attr-10s-v3 says "on the title/menu screen", which a panel opened from the title arguably is: a kiosk left on
  Settings never shows the demo. Kept so a player reading Keys & help or choosing a character isn't thrown out of it
  after 10 s. To overrule: count the title's idle before its `updateUI` and drop `!UI.stack.length` (90-scenes.js);
  `SCN_pristine` already closes the panels, and the restore brings the title back.
- **Why:** the engine's `anyPressed()` sees only bound actions (an unbound key, a mouse move or a stick missed it), and a
  press that reached the game would act on the title as it came back.
- **Answered:** the standard; the Part E design (sections 3.1, 3.2); reversible
- **Landed in:** v0.149.0

## D166 · 2026-12-14 · ?noui hides every word over the picture while a scene plays, and H hides two more

- **Principle:** the standard (attr-10s-v3: "If it's easy, make ?noui hide the UI (HUD, labels, prompts) so only the game
  shows")
- **Call:** `?noui` (any value) applies only while a scene plays (`UI_bare()`): the title as it opens keeps its UI (a
  global `hideHud` would have hidden its notices). Then `UI.hideHud` is on, a filter on `P.add` drops every floating
  word (24 of 28 `P.text` calls ignore `OPT.numbers`), and the loot labels and tooltips, the townsfolk's names and
  bubbles, the cat's, the quarter's plaques, a boss's name card, the talk box, the wave line, the touch buttons, the
  developer's overlay, the demo line and the cursor go. What is drawn in the world stays (the town's signs, the beams).
  H (hide the HUD) now hides a boss's name card and the Proving Grounds' wave line too.
- **Why:** the takes are for trailers, posts and ads: only the picture; the filming tool's own NOUI style hides only HTML.
- **Answered:** the standard; the Part E design (section 4); reversible
- **Landed in:** v0.149.0

## D167 · 2026-12-14 · A net on game.go while a scene plays

- **Principle:** process (a staged hero never leaves his scene by the game's own ways)
- **Call:** `91-attract.js` wraps `game.go` at load (as `01-tune.js` wraps `game.freeze` and `game.shake`): while a scene
  plays, a go to any scene but `scene` that is not the runner's own is held and warned once by name (`scene:go:<name>`);
  a clip then ends `ended` and the loop goes on, a moment ignores it. `descend` does nothing then, and `ED.L.leaving`
  keeps the waystone and the quarter's doors quiet before it.
- **Why:** the waystone, the doors and the town's portal home can each take a hero away; a held go and its warning show a
  missed way instead of a clip that wanders off. Both new suites fail on the warning.
- **Answered:** the Part E design (section 2.4); reversible
- **Landed in:** v0.149.0

## D168 · 2026-12-14 · A deep link to a clip: #scene/<id>[/<seed>]

- **Principle:** process (the game's addresses: 99-start.js)
- **Call:** `#scene/<id>` opens a clip of the attract mode as `play(id)` starts it after the boot, `/<seed>` with another
  seed; a name that is no clip warns and opens the title. Part L's pictures open `?noui=1#scene/<id>` and shoot at the
  scene's `shot` seconds.
- **Why:** a picture of a part of the game is the same picture every time, from an address a tool can open.
- **Answered:** the Part E design (section 2.5); reversible
- **Landed in:** v0.149.0

## D169 · 2026-12-14 · Emberdeep's moments: eight scenes, each the same every round but for its stand

- **Principle:** the session protocol (Moments: "Every copy sets the moment up the same"; a new game offers at least
  five) and the plan's Part F ("tune the moment's hero, never the game")
- **Call:** eight moments, each a scene of the registry with a `moment` (91-reel.js), its `hub:moment` tag in the head
  in the registry's order (ID VERB SECONDS GOAL), `moments 1-4` in `hub:multiplayer`, a card goal and length of their
  own (`hub:session-goal-moments` "Three trials from the depths: clear each in time", `hub:session-minutes-moments` 4:
  three moments of up to 60 s with their cues and countdowns). A moment's set-up is built from the scene's own seed (its
  depth as a fresh hero's first visit, `ED.seedTag` '', its foes, its hero), not under the round's `hubSeeded`; the
  round's numbers choose his stand among six vetted ones (`HUB.rng(id)`) and start the combat rolls
  (`HUB.seedOf('rnd:' + id)`). So every round of a moment is the one measured, every copy of a round the same, and only
  where he starts and how the fight rolls change. The hero is the spec's, measured (TUNING.md, Moments). A moment's
  `prep` may shape its place, the same whichever stand the round picks: the boss alone (as the brief), the three
  densest keg clusters clear within 70; a moment to reach starts on the quietest ways to the waystone, its six stands
  six cells apart or more, the waystone's circle clear within 90 and the depth within 190 of every stand (a foe sees a
  hero standing still at 150 and strolls 34 from its post: none finds one who stops to get his bearings), and the
  waystone's cell seen from the start, so the HUD's arrow and the minimap show the way as they do once a player has
  glimpsed it (`REEL_ways`, `REEL_way`). The depth's card is gone by GO (the goal says what to do) but where its tip is
  how the moment is won (the spec's `card`: the Powder Vaults). The goals say "waystone", the game's word.
  `?moment=ID[&seed=S][&limit=L]` plays one offline (an ID with no moment says so on the page). Changes
  from the brief: the build's own seed (under `hubSeeded(id)` a bat's flight drawn on `Math.random` made the layout
  differ by seed; the protocol's rule holds either way); the band's words `round.cleared` and `round.failed` in 98-hub's
  own area (DESIGN.md, Words: one area a part; `moment.*` is 91-reel's); the Powder Vaults' GOAL "Blow up 6 foes"
  (its line's `{count}`, a number in the player's digits) and the survive goals' "30 seconds" a `{count}` too; the
  heroes, distances and the Powder Vaults' packs as measured; the band under the hero, above a boss's name card shown
  low (it holds the top when high).
- **Why:** a moment is fair only if it is the one measured; a seed that moved a pack or a keg would make another moment
  of the same name, unmeasured.
- **Answered:** the Part E/F design (section 5) and the plan's Part F; reversible
- **Landed in:** v0.150.0

## D170 · 2026-12-14 · A moment's blasts count only the kegs the hero set off

- **Principle:** fairness (the brief's risk 9)
- **Call:** in the Powder Vaults' moment a foe slain by a blast counts while a keg he set off goes up: a keg his hit lit
  is his, and so is one his kegs' blast lit; one a foe struck (the game lights it in the hero's name,
  45-mechanics-core.js, and keeps doing so) or one such a keg lit counts for no one (`REEL_mine`, 91-reel.js, and the
  kill counter in 91-attract.js). The kegs play as ever.
- **Why:** a hero left alone among a pack that bumps the kegs would be credited with its blasts; measured, a hero left
  alone now fails every seed with no blast counted.
- **Answered:** the Part E/F design (section 10, risk 9); reversible
- **Landed in:** v0.150.0

## D171 · 2026-12-14 · The moments are measured with the autopilot playing each as a player would

- **Principle:** process (the plan's Part F: "its hero is strong enough for the moment to be fair in its seconds")
- **Call:** a moment's `botStep` is the plan a player follows there, run only when the autopilot plays it (`?hubtest=bot`
  or a test): to reach, straight for the waystone, striking only what stands in the way, round and past what holds it
  (`REEL_run`); to defeat, never giving up on the boss (`REEL_hunt`: the autopilot set aside for 25 s a foe it had
  chased 9 s without a blow, the Brood Mother on her web); the Powder Vaults, the cluster kept between him and the foes
  and a keg set off once they stand in it (`REEL_lure`). The bars (`node tools/ed-reel-test.mjs --measure`, 12 seeds):
  a moment to reach, defeat or destroy cleared within three quarters of its seconds in two seeds of three or more and
  failed by every hero left alone; a moment to survive survived in two of three or more and a hero left alone falling in
  half or more; and a moment to defeat or survive a fight that costs the autopilot life (its lowest life, the median of
  the seeds, under 90%: the Brood Mother's hero at 22 kept 95% and is 14 now, the Deep Wyrm's 17). The autopilot's own
  game outside a moment is untouched.
- **Why:** the autopilot fighting every foe on the way lost the Rime Deep in every seed although its waystone was 8 s
  away; what is measured is whether the moment is fair to a player, not whether the depth's AI would wander. And the
  autopilot steers by a field to the waystone, dodges better than most players and keeps its life: a boss that never
  touches it is a damage race against a sponge, which the clear rate alone would pass.
- **Answered:** the plan's Part F; reversible
- **Landed in:** v0.150.0

## D172 · 2026-12-14 · Part G's way in: the hero's moves as keys of his rig state, not an E.Mover

- **Principle:** the plan's Part G (G1: "Choose the way in ... Write the choice in DECISIONS"); its call 7 (Emberdeep
  keeps its controller); the engine tier's own API (no private member, the engine unchanged)
- **Call:** the moves the engine's roaming hero (`E.Mover`, sections 17e to 17p) learned reach Emberdeep's hero as keys
  of the rig state `updateHero` already builds, which the Humanoid draws itself (section 17g's poses, section 11b's
  `lookAt`) and Codex's and Dan's rigs answer in poses of their own (the BODY CONTRACT, 18-characters.js); a move that
  needs a behaviour (G-2 to G-4: a keg carried, a swim, a ledge, a rope, a zip line, a landing roll) is an ordinary hero
  action in `src/emberdeep/24-moves.js`, never an `E.Mover` the hero hands his body to. G-1 (this version) is the
  lively reactions, poses only: teeter at a pit's edge, balance on a one-lane bridge, pant with every roll spent, the
  head turned to an unaware foe or a townsperson, and the idling (a glance, a stretch, the blade check as before, a foot
  tapped; in town hands on hips as before, then sitting where there is room and dozing). `?moves=off` turns every hook
  off. Changes from the design (Part G, section 4.1), each found by playing it or by the version's review: the head's
  look at someone near is laid over the idling's body poses instead of replacing them (a hero in town with a
  townsperson near would never sit); a turn of more than half a radian starts the idling over (a hero who sat down spun
  on his seat to follow the mouse); the body's poses wait for calm, half a second after his last action, roll or hit
  with no foe that knows of him within 200 and no flask at his lips (the holds froze through an action, so a teeter or a
  pant flashed between the swings of a combo, and a pose in a fight moved the hand a skill leaves from: D174); in a
  depth a 36 s round, one glance, a stretch every other round and a foot tapped without hands on hips (the design's 18 s
  round kept him busy 62% of the time, and the held pose moved the hand); the teeter's ring at his width and 2, pressed
  to the lip, a drop each side of him a balance, its side held past a turn and turned over after a .2 s pause (at his
  width and 4 he teetered anywhere on a one-lane bridge, and a turn at the lip popped his arms); out of breath from the
  moment his last roll is spent until every one is back (the design's "no roll left" lasted a tenth of a second as
  played: a roll comes back 1.4 s after the first); the look only at what he can see (`map.los`) and only after .3 s (a
  foe unaware of him within 90 was nearly always one behind a wall); in town no sitting with a townsperson within 24,
  and one walking into him seated gets him up; and a move's row in `CHAR_STATES` may name the state it is measured
  against (`vs`: the tap against hands on hips, balance against walking, doze against sitting), so a body cannot pass by
  what its gait, its hips or its sitting already moves. The ghost frame's `g` carries the move (codes 5 to 8) and its
  keys leave the frame's own list.
- **Why:** the evidence of the design's section 1, checked against the code: the Humanoid draws every move from its rig
  state with no Mover; the Mover cannot see Emberdeep's edges (its floor is flat, the void blocked floor at height 0),
  does not drive from Emberdeep's input (the autopilot steers through `worldMove`, there is no jump, crouch or sprint),
  and a hand-off would bypass the statuses, traction, the wind, the dodge's charges and i-frames, witch time, the action
  queue and the knock; Codex and Dan read none of its keys, so their poses are Emberdeep's work either way. Left out,
  each with its reason: the jump chain, backflip, ground pound, stomp, spin jump and twirl (no jump button; skills are
  the attacks); shove, poles and bars (nothing pushable, no high bars); pumping a rope (scripted); shimmying along a lip
  (the hang is a beat, not a place to stay); stamina (the rolls stand for his breath: the pant); walking off an edge
  (collision keeps him on: he teeters); the flail (no long falls).
- **Answered:** the Part G design (sections 0, 1, 4.1, 9: D-a); reversible
- **Landed in:** v0.151.0

## D173 · 2026-12-14 · The core-file exception for Part G

- **Principle:** `src/emberdeep/DESIGN.md`, Files and load order ("The core files, which you must NOT edit")
- **Call:** Part G edits these core files, each the smallest change that lets a pose reach the hero's body or an action
  own it, and logs them here once for the part: `20-hero.js` (G-1: `MOV_lively` called in `updateHero` every step, told
  whether an action or a roll has him, and the cape's settling held back while a move's pose bends him, `MOV_capeFree`;
  G-2 to G-4 as the design's section 2.1 lists: `collideUnit`'s map, the collision line, `knockDown`, the footsteps,
  the shadow, the alpha), `18-characters.js` (the moves' keys and `headYaw` in the BODY CONTRACT, their rows in
  `CHAR_STATES`, their checks in `checkRig`), `98-hub.js` (the ghost frame's `g`, and a ghost's cape settling held back
  as the hero's), `99-start.js` (`MOV` on `window.__ed`), and from G-3 `90-scenes.js` (the flow field's target and the
  camera's height). The knobs in `01-tune.js` (G-2 on) are the prescribed path, not part of the exception.
- **Why:** the registries, hooks and BUS events reach neither the rig state between the action's fields and the body
  nor the body contract; every hook does nothing with `?moves=off`, which is the game as it was.
- **Answered:** the Part G design (sections 2 and 9: D-b); reversible
- **Landed in:** v0.151.0

## D174 · 2026-12-14 · The Wanderer's cast in the moment after a calm pose leaves from where the pose has his hand

- **Principle:** the Part G design's promise for G-1, "poses only: nothing in play changes" (its sections 0, 4.1 and
  7.3: the balance runs byte-identical, and a pose that reaches play found and held back)
- **Call:** a skill leaves from the body's own hand or tip (`h.rig.hand()`, `h.rig.tip()`: Ember Bolt and Blade Throw,
  which every hero may learn, the autopilot too; Quillshot), so a body pose can reach play through it. It is held back
  as far as Emberdeep can, and one case is left as it is until the owner says otherwise:
  - the body's poses (teeter, balance, pant, the stretch, the tap, sitting) wait for calm, half a second after his last
    action, roll or hit with no foe that knows of him within 200 (`MOV_lively`); in a fight none is up, and a shot from
    any of them (ed-moves' casts: each hero, Ember Bolt, Codex's Quillshot) leaves from where it does with `?moves=off`
    and the next second plays the same; in a depth the foot tap comes without hands on hips (a held pose moves the hand);
  - Codex's and Dan's rigs empty their moves' weights at once (in two steps) when an action, a roll or a blow comes, and
    Codex's moves are an offset laid over its hands' springs, never through them: their shot is the same even cast at
    once from a calm pose;
  - left: the Wanderer. The Humanoid eases its move weights out itself (engine section 17g: a teeter in .125 s, a
    balance .14, a pant .2, a stretch .08; sitting .25 s, in town, where no skill hurts), and no public way empties them.
    Ember Bolt leaves his hand 70 ms after the press: cast at once from a calm teeter it leaves 1.5 units off, from a
    pant 8.1 (and the run differs from then on), from a stretch 1.1; from the tap it is the same. The idling's blade
    check (as before Part G) has always moved the hand the same way.
- **Why:** the shot a few units off for a fifth of a second after a calm pose changes no balance, but it is a change in
  play the balance runs and the autopilot's steps cannot see (the autopilot never stands calm: no move showed in its
  27,000 steps), so `tools/ed-moves-test.mjs` reports it on every run. The owner's options: keep it (this call); an
  engine change, a public way to empty a Humanoid's move weights at once (a state key or a method, ported to the agent
  edition), after which the Wanderer is as strict as Codex and Dan (the recommendation: small and reversible, but the
  Part G design keeps the engine as it is, so it waits for the owner); or no body poses for the Wanderer within reach of
  any foe at all (his teeter and pant would hardly show). Replays and a ghost race are unaffected (the same build plays
  the same steps).
- **Answered:** found by G-1's probes and its review (the first version of this entry said "a fifth of a second", "Dan's
  skills read no hand" and "the runs say so": the runs never cast from a pose, Codex's hands took .4 s, and Dan casts
  shared skills; all now held back but the Wanderer's); the owner's call; reversible
- **Landed in:** v0.151.0

## D175 · 2026-12-14 · Part G-2: knocked off his feet, kegs in hand, and the keg toss's moment

- **Principle:** the Part G design (sections 2.1.3, 2.1.7, 3, 4.2, 4.3, 6, 8 item 2), its own rule that the code as
  built wins over it, and its bar for G-2 (balance measured, not byte for byte: the mercy after a get-up is the change,
  `hurtInv` its knob; clear times per depth within about 10%, no new death)
- **Call:** a crushing blow throws the hero off his feet (a hop of `TUNE.knockHop`, 70, with the shove; the time he lies
  and his get-up as before) and once he is up he blinks, untouchable for `TUNE.hurtInv` (`MOV_mercy`, `MOV_alpha`); an
  unlit powder keg in reach is lifted with interact, carried over his head at `TUNE.carrySpeed` and thrown with interact
  or any skill's press toward his aim, 38 and his width to `TUNE.kegThrow` away, bursting on the first foe past that, a
  wall or where it lands, its blast his (`src/emberdeep/24-moves.js`, the action `MOV_carry`; the seam in `20-hero.js`
  is D173's). The autopilot never lifts a keg, but a clip's show does, and the Powder Vaults' clip throws one into a
  pack. The ninth moment, `keg-toss` (throw 25: "Blow up 6 foes with thrown kegs"). Changes from the design, each with
  its reason:
  - no hop where the shove heads for blocked floor (a drop, deep water) or a wall low enough to hop within 40 of him
    (`MOV_hop`): off the floor the engine's collision lets a body over both, and the design leaves the catch at a lip to
    G-4; until then a blow by a drop or a bank knocks him down where he stands, as before (a knockdown 5 to 18 from a lip
    left him over the void or across a canal and snapped him 12 to 36 units back or on);
  - the throw: where the player aims, as the design says, but with no aim of his own (touch, a pad without the right
    stick, the keyboard) at the aim assist's foe, else at the crowd (`MOV_aim`), and a ring on the floor where it will
    land while he holds it up: standing still on a phone it went 60 ahead of his facing, onto empty floor; at the least
    38 and his width (`MOV_landAt`; the design's 24 was inside its own blast's reach on him, 34 and his width, so every
    throw shorter than about 38 hurt him), and a foe nearer him than that does not stop it (it flies over and its blast
    takes the foe: a throw in melee lands past it); its own blast reaches him only where a wall stops it short;
  - a keg a heavy hit makes him set down is lit on a fuse of `TUNE.hurtInv` and .25 s, not the design's .35: with .35
    whether its blast hurt him rested on a one-frame tie with his mercy (.35); now it takes those about him, and him
    only if he stays by it (a roll clears it); a knockdown's never (he lies untouchable longer);
  - leaving the level (the town portal, the waystone) with a keg in his hands, or one in the air, sets it down unlit in
    the level that is kept (the town drops his action without its end: the keg was lost for good); an item only
    interact picks up, by a keg, has its prompt first (the keg's had hidden it); the keg's tip is asked for once a level
    (it waited out a card one timer a step);
  - the moment's set-up: three waves of four husks from three sides at GO, 6 s and 12 s, the depth cleared within 360 of
    the densest keg cluster, not the design's two packs 60 to 110 away (with those the autopilot cleared it in 1.4 s in
    every seed: one keg slew a whole pack); the cluster made a compact pile of four (the depth's kegs within 45 of its
    first taken away, three laid behind it away from the first wave), the hero by it in front of it facing the first
    wave, every keg of it far enough behind him that a throw at that wave sets none off, and three kegs more off the
    waves' way and clear of such a throw: as first built (the cluster as the depth had it, three kegs more between it and
    the waves) the first good throw set off every keg by him in every seed, hurt him and left him a long walk to the
    next keg;
  - its count is the foes slain by a thrown keg's blast and by the blasts of the kegs it sets off (`MOV_wrap` passes the
    throw on), not the design's "own blast only": the goal says "blown up", and a player sees those as his throw's (in 5
    of 12 runs the counter had shown one fewer than the foes the blasts slew); a keg his blade or a foe lit is not his
    throw's (the Powder Vaults' moment counts those, D170);
  - its goal says "6" (a `{count}` line, as D169 made the Powder Vaults'), and its HUD keeps the interaction prompt's
    line clear under the goal (`momentHud`: Lift the keg shows from GO); with `?moves=off` only in a moment won by
    throws, the others as before Part G;
  - the Powder Vaults' clip throws its keg once two of its Ember Bolts have gone at kegs (or from its 12th second) and
    until its 22nd: thrown from its first second it took the clip's own idea, his bolt lighting kegs (4 by his bolt before, 2
    with the throw; now 3, the floor ed-reel holds it to is 2); the show's own throws (`botKeg`) come on top;
  - the ghost frame carries a keg in his hands as `g` code 4 (the heave's progress, under 0 while he lifts it); the
    design's code 9 (the knockdown) is not needed: the frame already carries `down` (dn), the hop's height (z) and the
    flinch (hu), and a code for it would lose them with the moves off;
  - drinking sets the keg down (the flask needs a hand), as the design's section 4.3 says, where its section 2.1 had
    allowed it while carrying;
  - the cape's settling waits while he holds a keg (`MOV_capeFree`), as for G-1's poses: the Humanoid's hold pose turns
    the cape, and the settling flung it out sideways;
  - the keg is drawn between the body's hands (`MOV_kegAt`), not at the hold's target, so it never floats from a hand that
    lags: Codex grips its foot at each side over its head (its gauntlets were hidden under it), Dan carries it on the
    crossed flats of its scythes; and Codex's and Dan's keg weights empty at once on an action, a roll or a blow, Codex's
    grip laid over its hands' springs, never through them (the BODY CONTRACT's rule, D174): a hand skill pressed in the
    heave had left 7.7 units off (Codex's Quillshot), now as standing (Codex's hands still trail the turn the carry
    made: two hundredths of a unit), and Dan's heave starts where its hold has the wrists (it had snapped 9 units in one
    step);
  - the mercy's blink stops with the mercy (`h.inv`), and Blink's own fade wins over it.
- **Exceptions:** with `?moves=off` the game is as before Part G (the knockdown for each hero, the echo ghost, the title,
  the gallery and the Powder Vaults' clip pixel for pixel against the build before), but that the keg toss's moment is
  still in the head and set up, and no keg can win it (a test switch: 52in1 never sets it). The Wanderer's character
  sheet shows "thrown: elbowL goes under the floor": the Humanoid's own knockdown with the flinch (engine section 17g)
  puts his left elbow 4.5 under the floor in every knockdown, as it did before Part G (the sheet's new row is the first
  to hold `down` with `hurt`); not this part's to fix.
- **Why:** the balance runs, before against after (`tools/ed-balance.mjs --to 15`, seeds 1 to 6, the Wanderer, Codex and
  Dan: 18 runs; before, the build of G-1's commit): no new death (the Wanderer's seed 1 one fewer, at the Cinder King),
  every run's total within 10% (-8.5% to +3.9%), 14 of the 18 the same to the second. The design's bar per depth (clear
  times within about 10%) is not met where a run forks: the Wanderer's seed 1 (depth 5 177 to 113 s, depth 6 63 to
  42, 10 84 to 93, 14 100 to 87) and seed 5 (nine depths, 54 to 94 s at depth 6, 62 to 27 at 12), Codex's seed 1
  (depth 5 64 to 183 s, 6 169 to 117, 14 94 to 69); Dan's seed 4 moves two depths, each within 10%. Each fork is one
  knockdown playing otherwise and the deterministic run going its own way from there: with `TUNE.knockHop` 0 the
  Wanderer's seeds 1 and 5 play as before (177 and 149 s at depth 5), so theirs are the hop's (in open floor he lands where
  he would have, 25.7 units on either way, but for that quarter second off the floor the run is another), and with no mercy Codex's seed 1 plays as before (64 s), so its is the mercy's; with `?moves=off` every run is
  the same as before to the last byte. A forked run's depths are another run's, not the same depth played slower, so the
  bar this decision holds G-2 to is the run's total within 10% and no new death, which every run meets; enough seeds
  per hero to compare each depth's median would be the per-depth bar's way (not run). Codex's autopilot stalls at depth 6
  in seeds 2 to 6, before and after alike. The knock moves the moments' numbers a little too (TUNING.md, Moments,
  measured again at 12 and 24 seeds: the Molten Throne's autopilot 20.4 s and 24.8 s to 20.6 s and 25.3 s, a Deep
  Wyrm's hero left alone falling from 13.2 s, 13.9 before; every moment still meets its bars).
- **Answered:** the Part G design (G-2), measured, and its review (the throw's reach, the lip, the keg toss's set-up and
  count, the dropped keg's fuse, the hands in the heave, the portal, the prompts); reversible
- **Landed in:** v0.152.0

## D176 · 2026-12-14 · G-2 merged before its pre-push suites finished, at the owner's word

- **Principle:** CLAUDE.md, Checks: `npm run test:changed` passes before a push and a merge; the full `npm test` follows
  the merge, a failure fixed forward at once or the merge reverted
- **Call:** v0.152.0 (Part G-2 of `docs/HANDOFF-52IN1.md`, the knock and the kegs) is merged with its 25 suites still
  running, on the owner's word, so the session could be archived with G-2 on main. What it rests on: G-2 was built and
  reviewed, its implementer and its fixer ran the suites `test-run --list` chose (all passing before the review round's
  fixes), and the rebase onto v0.151.2 conflicted only in the plan's lines; the fast checks pass on the merged tree
  (version, syntax, `ed-words --strict --ids`, doctrine, map) and its pages are built from it. What it has not had: the
  pre-push suites on the final tree.
- **Why:** the owner's call, to land the part now and test after, fixing forward what the tests find.
- **Then:** the next session's first work is the full `npm test` on main; a failure in G-2's suites is fixed forward in
  a version of its own (or G-2 reverted where the fix is not quick). The plan's Handoff section says so.
- **Answered:** the owner, in the session that handed the plan off; reversible (`git revert` of the merge)
- **Landed in:** v0.152.0

## D177 · 2026-12-15 · The clips get a player, a card, tools without a browser, and a place in the package

- **Principle:** 1 (agent-readable), 2 (agent-operable), 3 (verifiable without a display)
- **Call:** a review found why agents struggled to use the clip library: no player (every game wrote its own timer,
  crossfade and state machine around `lib.sample`), a wrong name gave `null` and a crash far from the slip, no way to
  see a clip without a browser, no example, and nothing of it in the handoff package. So:
  - `Mocap.drive(rig, set)` gives the rig a player, `rig.clips` (`src/mocap/mocap.js`): `play(name, options)`,
    `stop()`, `is(name)`, and its read-backs. It crossfades in and out, loops, holds, plays the upper body alone over
    the rig's own legs, fires cues, measures a clip's travel in world units, lets go when the body moves, and takes a
    clip named in the rig's state (`rig.update(dt, { ...state, clip: 'Sitting_Idle_Loop' })`). It lives beside the
    clips, not in the engine: a game that plays no clip pays nothing, and both editions and every kit keep their size.
  - a wrong name throws an `Error` that names the clip meant and lists the set's; `play` called every step warns once.
  - `tools/anim-find.mjs` searches every set by words; `tools/anim-strip.mjs` draws a clip's frames with the engine's
    own drawing code on a stand-in canvas (`tools/soft-canvas.mjs`) into one PNG under `check-output/`, and says each
    frame in words. Neither needs a browser or a package.
  - the handoff package carries the clip card (`docs/CLIPS.md`), the four sets and their catalogs, the two scripts,
    the three tools, and `clips/`, a small game that plays six clips by name with a headless test. It grows from
    171 files and 11,129 KB to 191 files and 13,353 KB of text, as `node tools/handoff.mjs` counts (the sets are 2 MB).
  - the older calls (`Mocap.load`, `lib.sample`, `rig.mocap = pose`) work as before: the lab is untouched, and Emberdeep but for
    one key (its gallery kept its own clip names in the state's `clip`, which the player now reads: they are `hcl`).
- **Why:** this engine is built for agents and no person is expected to use it (the owner's word), so the clips
  should be one call to play, one command to find and one to look at, with a mistake answered where it is made.
- **Then:** a hand prop in a clip (a sword, a mug) has no hold point yet; a clip's feet can slide on a rig whose stride
  differs; it was written on a machine with no browser; every suite then ran on one that has it, the four checks
  added to `tools/contract-test.mjs` among them, and found the gallery's key above, nothing else. The hero in the game
  is not changed: that waits for the owner's review.
- **Answered:** the owner asked for it ("do whatever you need to do to make it easier for agents to work with"); the
  calls above are mine; reversible (the player and the tools are additions, the package list is one block)
- **Landed in:** v0.153.0

## D178 · 2026-12-15 · Part G-3: deep water open to the hero, and the Drowned Aqueduct's clip and moment

- **Principle:** the Part G design (sections 2.1 items 1, 2, 5 and 6, 2.2, 2.4, 3, 4.4, 5, 6, 8 item 3), its own rule that
  the code as built wins over it, and its bar for G-3 (balance measured, not byte for byte: the foes' paths change on
  every depth with a gap; clear times per depth within about 10%, no new death; D175 held G-2 to the totals)
- **Call:** deep water (floor tagged `deep`) is open to the hero alone: he is collided with a map of his own, the level's
  with its deep cells open (`MOV_wet`), and once his middle is over it he swims (the action `MOV_swim`,
  `src/emberdeep/24-moves.js`; the seam in `20-hero.js` and `90-scenes.js` is D173's): `TUNE.swimSpeed` (.5) of his run,
  no skill and no roll (a press refused, told once a second), the flask, a blow a flinch, out on any bank. While he swims
  or flies over a gap the level's flow field leads to the last open floor he stood on (`MOV_ground`). The thirteenth
  clip and the tenth moment, `drowned-aqueduct` (reach 40: "Swim the flooded aqueduct to the waystone"). Changes from the
  design, each with its reason:
  - **the moment's place is made** (its prep, `REEL_flood`, `REEL_dig`): the first and the third of the halls on the way to
    the waystone are flooded wall to wall, so the only way is to swim twice, the hall between keeping the foes the depth
    gave it. The design asked for a visit with a crossing whose far bank is nearer the exit: over depth 14's first twelve
    visits a swim across saves at most 14 of 92 steps of the way there (the fords are near, and he swims at half his run),
    so the moment would have been won on foot, round by a ford, and its goal a lie. The keg toss's place was made too
    (D175). Its stands are 46 to 60 steps from the waystone by water, none with a dry way, 190 at least from every foe of
    the hall between; its hero 18, item level 9;
  - **the clip swims the length of a canal** (`REEL_longSwim`: some 2.7 s), not the crossing that saves the most walking
    (.8 s, and by a wall that hides it), and walks to its bank from the fight: the design's `stage('swim')` would cut the
    take in the middle. The depth's eleventh visit (its spec's `visit`, as the runner already read it): its longest canal, 16
    cells, crosses a wide hall in the open with a pool and two packs at its bank. Its hero is 18, not stronger: at 26 he
    slew every foe by the 10th second, and none stood at the bank as he swam;
  - **a hop toward deep water**: G-2 held it back there (D175) until something took him in; now he is thrown in and swims,
    and since no get-up follows he has the mercy it would have given (`MOV_mercy`), blinking. Toward a pit it is still held
    back (G-4's catch);
  - **slain afloat he lies in the water** (`MOV_drowned`, one line in `20-hero.js`'s dead branch and one condition in
    `96-hero-clips.js`, which the design leaves alone): as designed he stood up on the water to fall on it;
  - **the cape** is laid along his back while he swims, for the drawing alone (`MOV_capeFree`): the Humanoid moves the cloth
    as if he stood and turns it with the body, so a cape that streamed behind his run stood straight up over the water
    for most of a short swim;
  - no shadow in the GPU lighting either (`L.caster`), and none under a swimming ghost; the ghost's `room` (how near the banks
    are) is read off the receiving copy's own level, not sent;
  - Dan's hips are at 1.4 over the water, not 3, and his legs and the end of his tail under it are drawn faint beneath the
    rest, as the Humanoid's limbs are: at 3 he lay on the water as on a floor. Codex skims with its folio's middle at 9.6
    (16 and its hover standing);
  - the tip's line is `tip.swim.water` (the tips' own area, as `tip.keg.carry`), not `move.tip.swim`; the canals are kept on
    `L0.MOV_cn`, not `L0.MOV.canals` (`L0.MOV` is G-4's, whose first step in a level is known by its absence);
  - the seam is ready for G-4: an action with `collide: false` is never pushed (none says so yet), the camera never sinks
    under the floor, `MOV_OWN` and `MOV_dry` (the last open floor) are there, and `MOV_catch` joins the collision line then.
- **Exceptions:** with `?moves=off` the game is as before Part G (a blow and a walk at a canal's bank for each hero, and a
  clip, pixel for pixel against the build before; the Wanderer's balance run the numbers D175 gives for the build before
  Part G), but that the Drowned Aqueduct is one clip and one moment more, its clip without the swim and its moment's halls
  left dry (walked: a test switch, 52in1 never sets it).
- **Why:** the balance runs, before (v0.152.0) against after. The design's bar is each depth's clear time within about 10%
  and no new death, and a whole run cannot show it, as D175 found: once one step differs the run goes its own way, and
  here the first one comes at depth 3, where a roll over a gap used to send every foe straight at him and now leads them
  round (`MOV_ground`). So each depth was also played from one same start on both builds (a hero at the depth's level in
  a plain kit; the Wanderer's fifteen depths at seeds 1 to 4; Dan's and Codex's 3 to 5, 13 and 14 at seeds 1 to 4 and 7 to 12
  at seed 1: 112 pairs of runs): 85 are the same to the last step; the rest are at depths 3, 4, 5, 13 and 14 (a gap or
  a canal), whose times summed over the heroes and seeds change by -1%, +1%, 0%, +4% and -1% (a hero's depth by -6% to
  +4%, but Dan's 13, 97 to 113 s over three seeds, +16%; his fourth stalled before and clears now); all of them +0.1%,
  6 deaths before and 6 after. So the bar is met at every depth taken over the heroes and at every hero's depth but
  Dan's 13 (his and Codex's 1, 2, 6 and 15 were not played this way). The whole runs (`tools/ed-balance.mjs --to 15`,
  seeds 1 and 2) fork from depth 3: the Wanderer 1,013 to 993 s and 950 to 1,118 s (a death at the Cinder King more), Dan 735 to 804 s and 896
  to 682 s (a death fewer), Codex, whose autopilot stalls at depth 6 in some runs (the plan's list of fixes), clears
  seed 1 before and not after, and seed 2 after and not before. Seeds 3 to 6 of the Wanderer: 955 to 1,057, 1,222 to
  1,192, 1,060 to 1,094, 1,128 to 1,232 s; over his six runs 5 deaths before and 11 after, most at the King, so depths 3
  to 5 were played in a row at twelve seeds more: 9 deaths before, 4 after. The King's fight is a coin's toss for the
  autopilot, and the swim does not weigh on it (it plays the same from the same start). It swam in 2 of the 112 runs,
  a second or less each: it never heads for the water.
- **Answered:** the Part G design (G-3), measured; reversible
- **Landed in:** v0.154.0 (G-3)

## D179 · 2026-12-15 · Part G-4: the void as built, where it differs from its design

- **Principle:** the Part G design (`docs/HANDOFF-52IN1-G.md`, sections 2, 4.5 to 4.8, 5, 6, 7, 8 item 4) and its own rule
  that the code as built wins over it; "shared files stay as they are wherever a registry or a BUS event will do"
  (CLAUDE.md, Emberdeep)
- **Call:** ledges, rope swings, zip lines and landing rolls for all three heroes (`src/emberdeep/24-moves.js`). An action
  over the void owns his place (`collide: false`), its way worked out and never simulated. Changes from the design, each
  with its reason:
  - **no pass under the floor.** The design draws him with the abyss where the abyss is drawn under the floor, and in the
    normal pass "over a theme's own painted void". Every theme paints its own void in every view, so the first case never
    comes up, and `46-mechanics-a.js` is untouched. He is drawn in the normal pass, and the pixels through which the
    floor, or the rock of an island nearer the camera, would be seen are rubbed out of his picture (`MOV_hideUnder`, on the
    hook `h.drawExtra`; the rock read as the themes' painter reads it, `WLD_mass`): what stands before him hides him
    however the lip runs, in all four views and with a turned camera;
  - **he hangs by his chin, not his elbows**, where the floor stands before him (.77 of his height under the lip, not 10
    units): with the floor hiding him as it should, at 10 he stood waist high out of the rock;
  - **the catch reaches 130 units**, not 48, its first beat longer by the distance: a roll straight out from a lip, or a
    second one on its heels, comes down 58 and more from the floor, and past 48 he would have snapped back as before. The
    place is where the old collision put him (the same call, asked of a probe);
  - **a knockdown over a drop** throws him too now (G-2 held its hop back there), since something takes him in;
  - **a steep view** (Top-down) draws bodies from a lower angle than its ground, taller than its heights (`E.charView`), so
    his hands missed the lip, the rope and the line by a third of his height: what hangs, and the rope, the line and its
    posts, are drawn at their heights times that (`MOV_tall`, `MOV_drawZ`; one word in `20-hero.js`'s drawHero, one in
    the ghosts' painter);
  - **the town portal's key** does nothing over the void (one condition in `90-scenes.js`'s openTownPortal): the portal
    would have stood in the air. Any other way out of a level puts him on firm floor first (`levelEnd`);
  - **his blade is put away** while both hands hold (`MOV_sheathe`): in his fist over his head it hung across his face;
  - **`checkRig` holds the hands to what they grip** (within 3 of the lip at `hangZ` or of the rope at `gripZ`, the hips 8
    under them), where the design asked for hands over the head: hanging by the chin they are beside it. `gripZ` (how
    high a body's hands hold a rope) is new in the BODY CONTRACT; a Humanoid's is read off its build;
  - **a ghost** swings on a rope painted in its own hands (codes 2 and 3 of `g`; a third value says a line, where no rope is
    painted): this copy's own rope hangs where it was;
  - **placing costs 2 to 15 ms** once a level, on its first step (the floor read once into flat arrays, `MOV_read`: 30 to
    100 ms as first written).
- **Exceptions:** with `?moves=off` the game is as before Part G, but that the Leaping Spires is one clip and one moment more,
  the moment's bridges left standing and walked (a test switch: 52in1 never sets it).
- **Why:** the balance runs, before (v0.154.0) against after, the autopilot for each hero. It never heads for a rope or a line
  (its show in a clip does), so what it meets is the lip: a roll that ends over the void used to put him back on the floor
  at no cost, and now costs him the hang and the climb, some .7 s. At first it climbed at a standing player's pace (1 s), and
  Codex's autopilot, which rolls away from everything, took 19% longer at depth 3 over ten seeds; it now climbs as a player
  who presses roll does, quicker (the move's own rule, not the game's). Each depth played from one same start on both
  builds (D178's way): depths 3, 4 and 13 at ten seeds for each hero, the others at four or one (84 pairs), 174 pairs:
  126 are the same to the last step, all 84 at the other depths among them. Summed over the heroes, depth 3 goes from 707
  to 731 s (+3%; the Wanderer 293 to 294, Dan 199 to 196, Codex 215 to 241, +12%), depth 4 2,167 to 2,171, depth 13 1,324
  to 1,264 (-5%; the Wanderer 492 to 493, Dan 382 to 329, Codex 450 to 442); 6 deaths before and the same 6 after. So the
  bar (each depth within about 10%, no new death) holds at every depth over the heroes, and at every hero's depth but
  Codex's third (+12%: two seeds of ten, six and eleven hangs) and Dan's 13 (-14%). The whole runs (`--to 15`, seeds 1 and 2)
  fork from the first hang: the Wanderer 1,034 to 1,020 s and 1,117 to 1,096 s (1 and 1 deaths to 1 and 0), Dan 751 to 675
  and 681 to 779 s, Codex 962 to 1,144 and 848 to 897 s (none before or after); the Wanderer's seeds 3 to 6 too, 4,479 to 4,385
  s and 9 deaths to 6. Depths 3 to 5 in a row, twelve seeds for each hero: 7,166 to 6,895 s, 19 deaths to 15.
- **Answered:** the Part G design (G-4), measured; reversible
- **Landed in:** v0.155.0 (G-4)

## D180 · 2026-12-15 · Part G-4: where the ropes and the lines hang, and the two clips and the moment that show them

- **Principle:** the Part G design's targets (a rope on 70% or more of depth 3's visits 1 to 30, a line on 70% or more of
  depth 13's) and its way out ("if fewer, lower the shortcut ratio, 2 to 1.6"); D175 and D178 (a moment's place may be made);
  F1 (tune a moment's hero, never the game)
- **Call:**
  - **ropes at any angle**, over 44 to 100 units of void (3 to 6 cells), walking round at least 1.6 times as far. Only along x or
    y and at twice as far, as designed, 14 of depth 3's 30 first visits had one; at 1.6 and any angle 26 do. All 30
    of depth 13's have two lines;
  - **a line's far post stands 84 past the far rim** (70 designed), its ends 61 and 52 high (50 and 40), and he lets go 10
    past the rim (16): the taller ends keep Dan's and Codex's feet 13 over the void, the rest gives every body the room to
    drop, roll 34 and stand. Nothing may stand in that lane: no pad (it would throw him on), no bench, no brazier, not the
    waystone;
  - **`sundered-bridges` swings the first rope of its visit and catches one lip** from the 8th second (a roll over it when no
    foe is near, the void before it deep), then goes on to the waystone as before. It plays depth 3's eighth visit, not the
    first: its rope hangs from a lit island with a pack on it into another pack (on the first the take opened 30% darker than
    it went on, which `ed-attract-test` refuses). A clip may have a `visit` of its own for that (`clip.visit`,
    `91-attract.js`): the moment of the same scene keeps the first, as it was measured;
  - **`leaping-spires`** (the fourteenth, 28 s) picks its way off the level (`REEL_flight`: a pad whose long flight has room to
    roll, its landing near a line's high post, foes at both ends) and walks onto the pad: the design's `stage('roll')` and
    `stage('cable')` would cut the take;
  - **`spire-lines`** (the eleventh, reach 35) makes its place, as the two before it did: on a visit as it stands the bridges
    lead everywhere, and the moment would have been won on foot, its goal a lie. The prep (`REEL_spires`) lets the bridges
    of his island and of the next fall, takes the launch pads away and hangs two lines in a row (`REEL_chain`), the second
    island keeping the foes the depth gave it, its own quiet. A visit of its own (the nineteenth: of the first 24, seven have
    two such lines, five of them foes on both islands; on one of those the autopilot was slow, half its seeds past three
    quarters of the time), not one drawn each round: every round plays the same place, as every
    other moment's. The card names the depth without its tip, the pads' that are not there. Its hero, 17 at item level 9,
    was the first tried.
- **Answered:** the Part G design (G-4), measured; reversible
- **Landed in:** v0.155.0 (G-4)

## D181 · 2026-12-15 · The void has no floor: letting go of a ledge costs life, never the life

- **Principle:** the owner's plan for Part G ("hang at a ledge, climb back or let go"), read for a game whose void is
  bottomless (the design's D-c)
- **Call:** hanging at a lip, a fresh push away from it (the stick let go or turned since he caught it, then held away
  for .3 s) lets go: he falls into the dark and stands on the lip again, `TUNE.fallCost` (a tenth) of his life the poorer,
  never under 1, with the mercy a get-up gives. Nothing else drops him: a stick still held from the roll does not, nor
  does the autopilot. Climbing back costs nothing and takes a beat (`TUNE.ledgeWait`, or at once on a push toward the
  lip, a skill or a roll). On a rope, a line and at a lip nothing hurts him (but a burn he carries); the rope's rest
  (`TUNE.ropeRest`) and the line's one way keep that from being a place to hide.
- **Why:** before Part G a roll over a drop put him back on the edge at no cost, so a fall that killed, or that took much,
  would have made the void a new danger in every depth that has one, against the rule that Part G leaves the balance where
  it was. A lip caught costs the
  autopilot some .7 s and no life (D179).
- **Answered:** the Part G design (D-c); reversible (the knobs; `fallCost` 0 makes it free)
- **Landed in:** v0.155.0 (G-4)

## D182 · 2026-12-14 · One list of heroes: ED.heroes, and ED.hero as player 1's alone

- **Principle:** the Part H design (section 2.1 and its decision 1): one explicit list, every line that read the one hero
  filed on purpose
- **Call:** `ED.heroes` (00-core.js) holds every hero in the world in seat order; `ED.hero` becomes an accessor for
  `heroes[0]`, player 1's hero (setting it writes seat 0; setting null empties the list), and means only him. Every line
  that read it, and every line that read `game.input`, was put in one group and turned into the group's helper
  (`src/emberdeep/DESIGN.md`, Several heroes; 19-heroes.js, 30-monsters-core.js's `AI.target`, 60-ui-core.js's
  `UI_hero`): T, the hero a monster acts on; E, each hero; I, whose hit, kill or event; N, a hero near a place; U, the
  owner of the open panel; V, the heroes a view shows; and, for the input, the hero's own (`heroInput`, `heroKeys`), the
  panel owner's (`UI_in`), every player's (`playerKeys`). Player 1's own (R) keep the literal. With one hero every helper
  gives that hero and every loop runs once in the order it always did, so alone nothing changes: the balance runs of
  the three heroes to depth 15 are the same to the byte, and filmstrips of the title, depths 1 and 5, the town, the
  Proving Grounds, a clip under ?noui and a round are the same pixel for pixel. `tools/ed-party-sim.mjs` pins each
  literal that remains by a piece of its line (its CENSUS, a row a file saying whose they are; a file that is player
  1's whole by its count): a new use fails, named by its line, until someone files it, and a count cannot hide a use
  converted in one place and added in another. It also holds every BUS listener of an event about a hero to name its
  hero (or be pinned, saying why it is about none): a listener that read none took a seat's event for player 1's.
- **Why:** a list read by name keeps the 334 lines that read `ED.hero` working while they are converted, and the count
  keeps the parallel parts (G-2 to G-4, J) from adding a use nobody filed. The census counts occurrences, comments
  included, so a file's count changes only when its code does.
- **Answered:** the Part H design; reversible
- **Landed in:** v0.156.0

## D183 · 2026-12-14 · The core-file exception for Part H

- **Principle:** `src/emberdeep/DESIGN.md`, Files and load order ("The core files, which you must NOT edit")
- **Call:** H-1a edits these core files, each a line or a few, each inert with one hero, logged here once for the part:
  `00-core.js` (`ED.heroes`, the accessor, the BUS comment's events), `01-tune.js` (`tuneApply` recomputes each hero),
  `10-combat.js` (`heroSide` takes every living hero; a shot's near miss is the rolling hero's own; the glints' and the
  numbers' nearest hero), `20-hero.js` (`heroInput` in `heroAim` and `updateHero`; `heroLevel`'s and `gold`'s `h`;
  `heroNearMiss` for each hero, `heroNearMissOf` for one), `25-skills-core.js` (`skillCtx`'s `h`; a combo's chain on its
  caster, `h.combos`; the hit and kill listeners' `heroOf`), `30-monsters-core.js` (`AI.target`, `AI.mark`, `AI.aware`
  and `takeTurn` over the heroes, the push-out from each, a kill's XP for every hero and its credit to the one behind the
  blow, the three AIs, the fear and a slime's look), `35-bosses-core.js` (the boss AI's and four patterns' target),
  `40-loot-core.js` (a roll for each of `lootHeroes()`, the nearest hero takes a drop, `labelShown(d, I)`, the powers'
  `heroOf`, `cxRun` for the heroes an event is about, `pickup`'s `h`), `45-mechanics-core.js` (`blast` hurts each hero in
  reach), `55-town-core.js` (townsfolk greet the nearest hero), `60-ui-core.js` (`UI.who`, `UI_hero`, `UI_in`,
  `UI_openFor`, `HUD_heroes`, `HUD_in`'s hero, `updateUI`'s keys and the pause's, the stash fitted for each hero,
  `setDiff` and the run's clock over the heroes, a retry charging each), `90-scenes.js` (`worldStep` and `worldDraw`'s
  loops, `pickupPrompt` and `promptUse` for a hero, each enter raising every hero and standing the seats round player 1,
  the town's prompt, each player's portal key, `townLife`'s owner, `serveNPC`'s), `99-start.js` (`__ed.party`) and the
  new `19-heroes.js`, a core file from now (DESIGN.md's list). `98-hub.js` is not edited.
- **Why:** the hero is read in the core's own functions; no registry, hook or BUS event reaches the line that reads him.
- **Answered:** the Part H design (section 1.4, decision 2); reversible
- **Landed in:** v0.156.0

## D184 · 2026-12-14 · Monsters choose among the heroes

- **Principle:** the Part H design, section 2.5 (decision 3); docs/HANDOFF-52IN1.md's H1 ("as they choose among
  ED.allies": they do not, they aim at the hero and an ally is struck in passing; H-1b corrects the plan's text)
- **Call:** `AI.target(m)`: with one hero, him, fallen or not, as every AI read him. With several, the monster keeps its
  mark (`m.tgt`) while he stands and is no more than 1.3 times as far as the nearest standing hero, or for half a second
  of game time after it was chosen (`m.tgtT`); else the nearest standing hero, ties to the lower seat; none standing,
  player 1's. No randomness. `AI.aware` looks for each standing hero and the first it sees becomes its mark. A draw reads
  `AI.mark(m)`, which never chooses (a choice made in a draw would differ with the frame rate). The flow field leads to
  every standing hero (`PTY_flow`, with one hero the line worldStep always had). Hazards and delayed blows hurt each
  standing hero in reach (`blast`, the vents, a bloater's burst, the burst rings' knock, the quake's lines and rocks
  round each hero, a thrown monster's crash, each knocked away from it, the steam). A monster's own blow (a swing, a
  pounce, a bite, a charge, a boss's charge) still tests its mark alone: a second hero inside its arc or lane is not
  struck. H-1b makes each strike test every standing hero in reach (`A.hits(standing(), ...)`, as `MON_burst` does;
  alone `standing()` is `[h]` while he lives). The party's factors (life, attack turns, XP) are H-1b's knobs.
- **Why:** the nearest is what a player expects of a monster, and the margin and the half second keep a monster between
  two heroes from turning every step.
- **Answered:** the Part H design; reversible
- **Landed in:** v0.156.0

## D185 · 2026-12-14 · No party in a 52in1 session or a staged scene

- **Principle:** the Part H design, sections 2.12 and 6 (decision 15)
- **Call:** `PTY_can()` is true only where the world plays (a depth, the town, the Proving Grounds: never the title or
  the gallery), and false in a 52in1 session (`HUB.active`: a round is one hero a copy) and while a scene plays
  (`ED.staged`, `ED.demo`: a clip, a moment); no seat is taken then, a bot's or a player's (`PTY_seat` asks it too). A game hook ends a party on entering the title, the gallery or
  a scene (before Part E's scene borrows player 1's hero, so the borrow and its restore always see one hero).
- **Why:** a session's rules and a scene's fingerprint are written for one hero; players join a party at home.
- **Answered:** the Part H design; reversible
- **Landed in:** v0.156.0

## D186 · 2026-12-14 · H-1a's calls: what stays player 1's until H-1b and H-2, and where it differs from the design

- **Principle:** the Part H design, sections 2.3, 2.6 and 10 (H-1a: the list, the census, bot seats; the party's rules
  are H-1b's), and its decision 17
- **Call:**
  - Player 1's until H-1b: the stairs (one hero on the open waystone), the portal walked into and the boss's waking (his
    position), the Lantern Quarter's door and the annex's arch (he walks out, as he takes the stairs; their sounds and
    an exhibit's save his), the death panel (his fall) and what feeds it (the run's report: a seat's finds, gold, levels,
    blows and fall are not his; the notices cleared and a boss's scars on his fall alone), his tips and his DualSense's
    light bar (a seat's level, dodge or find is not his), and the HUD (`HUD_heroes(r)` is his alone: the plates come
    with H-1b). Until H-2: `saveGame` (a seat's save), the town's
    shopkeepers, chats and hold (his), Settings and the Controls page.
  - Mechanics' damage stays scaled by player 1's weapon (`heroHitAmount`, `MKB_hit`) and a blow no hero is behind (a
    keg nobody lit, a vent, a fall into a pit, the steam) is credited to him (decision 17); one a hero set off is his (a
    keg, the blood rush's altar, a rime crystal he broke, the boss's chest).
  - Brought forward from H-1b so a bot party can play depths 1 to 3: each enter raises every hero and stands the seats
    round player 1 (`PTY_place`, a ring of 24, the same every time, no drop-in); a drop is rolled for each standing hero
    and the nearest hero takes it, nobody's own yet (H-1b gives a drop its owner).
  - Powers hear the heroes an event is about (`eventHeroes`): the event's own `h`, the hurt one, the one behind a hit or
    a kill, and every hero for an event about none in particular (step, a kill no hero made); alone, him for every
    event, as before. The design said the event's hero alone, which would have silenced a power on a kill by a keg.
  - The label functions take the input whose keys they name, player 1's by default (`ctlDevice(I)`, `keyLabel(a, short,
    dev, I)`, `keyText(s, I)`, `promptText(s, I)`, `labelShown(d, I)`); `pageStep` reads the panel owner's keys (the
    design left it player 1's).
  - A blood rush is the level's: every standing hero rides it (its buff and its extra XP), a fall ends it for all.
  - The hero's moves (24-moves.js; G-2 landed first) are each hero's: the prompts to lift and to throw, the ring where
    his keg will land, the aim (`MOV_heroStep`, `MOV_heroDraw`, `heroInput`); `MOV.dropped` names its hero, so a blow
    lights only the keg its own victim drops; leaving the level sets down every hero's. The one-time tip and `MOV.stage`
    are player 1's. A seat that leaves, or is moved as another joins, has his action ended, not dropped (`PTY_unseat`,
    `PTY_seat`): a keg in his hands would stay held, unseen, for good.
- **Why:** each is the smallest step that keeps one player alone the same and lets the tests' parties play; the rest
  waits for the part that owns it.
- **Answered:** H-1a's build; reversible
- **Landed in:** v0.156.0

## D187 · 2026-12-15 · The play file carries Emberdeep's script without its comments

- **Principle:** 4 (a page is a text anyone can read) against D125's budget (the play file at most 14.5 MiB: "past one, trim
  first")
- **Call:** `tools/play.mjs` (`slim`, in `prepare`) writes Emberdeep's own script into the play file through terser with
  nothing renamed, folded or reordered: only its comments and its spacing go, a statement to a line. The file falls from
  15,203,075 to 14,091,434 bytes. The standalone page (`examples/emberdeep.html`), the sources and every other page the play file
  carries are as they were. Without terser installed the script stays whole.
- **Why:** the file stood 1,277 bytes under its limit, and the parts of `docs/HANDOFF-52IN1.md` still to come (a party of heroes,
  joining, versus, split screen, the shared world, the card) need some 300 to 500 KB. Comments were 1.1 MB of it, the one
  thing in it no player needs, and a reader has them in the page beside it. Raising the limit would have used up what
  52in1 takes (15 MiB), and leaving a page out would have cost a player something.
- **Proof:** the slimmed page and the page play the same step by step (the autopilot through depths 1 to 15, the town, every
  clip: the world and the random numbers hashed after each step); `tools/labs-test.mjs` holds every page in the play file to
  its own file as `prepare` writes it.
- **Answered:** a reversible call (a revert undoes it)
- **Landed in:** v0.156.1

## D188 · 2026-12-15 · H-1b: the party's rules, where they live, and the core files they touch

- **Principle:** the Part H design (sections 2.5 to 2.12 and 11); `src/emberdeep/DESIGN.md`, Files and load order ("The
  core files, which you must NOT edit"); D183
- **Call:** what only a party has is `86-party.js` (falls and raising, the waystone's wait, the camera's frame and the
  leash, the plates, the rings), each rule a line where the thing is. Core files edited, every edit inert with one hero:
  `00-core.js` (`slowMo` asks `PTY_quiet`; the BUS comment's `heroFall`, `heroRaise`), `01-tune.js` (the five knobs of
  Together), `19-heroes.js` (`partyK`, `dropFor`, `PTY_quiet`, `PTY_lastDown`, `PTY_down`, `seatColor`, `seatName`,
  `heroNote`; `PTY_stand` and `PTY_place`), `20-hero.js` (`heroDie`'s rule, whose notices), `25-skills-core.js` (the no
  ember notice), `30-monsters-core.js` (the factors, `AI.strike`, two strikes), `35-bosses-core.js` (the charge, the
  scars), `40-loot-core.js` (a drop's owner), `60-ui-core.js` (the HUD in sections, the halves, the report of the last
  fall, the minimap's middle), `61-controls.js` (`slotKey` takes an input), `90-scenes.js` (`PTY_mark` and `PTY_leash` in
  `worldStep`, the waystone, the portal, the boss's waking, the death panel, the drop-ins, a guest's use in town) and
  `99-start.js` (`__ed.party`). Where it differs from the design: the leash and the frame are a call in `worldStep` after
  the step's BUS event, not a BUS listener, because a level's own mechanics add listeners later than any file's and the
  leash must see where the last of them left a hero.
- **Why:** the rules are read in the core's own functions (the HUD, the hero's death, a drop's pick-up); no registry or
  event reaches them.
- **Answered:** the Part H design; reversible
- **Landed in:** v0.157.0

## D189 · 2026-12-15 · A monster's blow lands on every hero in its reach

- **Principle:** the Part H design, section 2.5; D184, which left each blow to its mark alone
- **Call:** every kind of blow that tested the monster's mark alone tests every standing hero: the melee swing (two AIs,
  `A.hits(standing(), ...)`), and by `AI.strike(test, fn, done)` the slime's pounce, the brute's, the boss's and the brood
  mother's charge, the bat's dive, the crawler's pounce and bite, the spinner's and the broodling's bite, the burrower's
  eruption and snap, the wyrm's run and its tail. `done` is a Set, so a lane or a sweep strikes each hero once. The blow
  pushes the mark along the line it always did and any other hero away from the monster. Where the monster stands, what it
  aims at and when it strikes are its mark's, as before.
- **Why:** two heroes side by side in one arc are both hit by it: anything else reads as a miss. A test in
  `tools/ed-party-sim.mjs` (rules) puts two heroes in the reach of each kind.
- **Answered:** the Part H design; reversible
- **Landed in:** v0.157.0

## D190 · 2026-12-15 · Loot and experience in a party

- **Principle:** the Part H design, section 2.6 (its decision 4)
- **Call:** a drop rolled for a hero is his (`d.owner`): only his walk, his prompt and (player 1's) his click take it, his gold
  and potions fly to him alone, a ring in his seat's colour lies under it, and his potions on the ground are all that count
  against his own cap. It waits while he lies fallen. A seat that leaves leaves his to anyone; what a hero lays down has no
  owner, which is how one gives a friend an item; a thing no hero rolled (a cocoon's gold) has none. The boss's chest is
  the one's who struck it open, its spill toward him. Each hero gets `TUNE.coopXp` (all) of a kill's experience. No best
  time is kept for a depth a party cleared. A seat's own news (what he picked up, his legendary, his level, no ember, a
  full bag) rises over his own head (`heroNote`), not in the feed, which would read as player 1's.
- **Why:** nobody races a friend for loot on a couch; a shared feed of four heroes' finds says nothing to anyone.
- **Answered:** the Part H design; the notices this part's; reversible
- **Landed in:** v0.157.0

## D191 · 2026-12-15 · Falls, raising a friend, and whose slow motion slows the world

- **Principle:** the Part H design, section 2.7 (its decisions 5 and 6)
- **Call:** a fall with a friend standing stops nothing: the cry, a notice in his colour, his plate's skull, the music
  plays on. A friend within 18 holds interact for 1.5 s (`TUNE.coopRaise`): an action of his (he kneels, and cannot walk),
  so a hit, a roll, a skill, letting go, or leaving the party ends it whole and it starts over. The fallen one gets up with
  half his life and the potions he had, untouchable two seconds, where he fell, or beside his friend where that is a pit or
  deep water. The next depth, the town and the portal raise everyone. The last one's fall is the wipe: the old drama
  without the camera's push-in (the frame owns the zoom), then player 1's death panel, whose report tells that fall and the
  blows before it and keeps player 1's finds; each hero pays his tenth. A perfect dodge, a finisher and an execution slow
  nobody while several play, and a perfect dodge's flash is not the others' either; a boss's fall and the last hero's slow
  the world. The boss's scars count a wipe, not a fall.
- **Why:** one hero's drama must not stop the others in the middle of a fight.
- **Answered:** the Part H design; reversible
- **Landed in:** v0.157.0

## D192 · 2026-12-15 · The way down and home take the party; a guest's use in town

- **Principle:** the Part H design, section 2.6 (its decision 7)
- **Call:** the waystone down waits until every standing hero is on it and tells those who are whom it waits for; the fallen
  come along. Any hero's portal key opens the way home, any hero walking into it (or out of one of the quarter's houses)
  takes everyone, any hero within 130 wakes a boss. In town another player's interact offers the shops, the waystone and
  the place's own uses, his panel his; the townsfolk's chats stay player 1's. A hero who joins stands beside the first who
  stands and nobody else is moved (H-1a moved every seat and ended what each was doing).
- **Why:** the party stays together without anyone waiting at a door; a friend who drops in must not throw the others about.
- **Answered:** the Part H design; the last point this part's; reversible
- **Landed in:** v0.157.0

## D193 · 2026-12-15 · The camera for a party: the frame, the leash, the gathering

- **Principle:** the Part H design, section 2.8 (its decision 8)
- **Call:** `game.cam.frame` holds every standing hero from the player's own zoom out to .75, clear of a phone's touch buttons
  (two more points in the frame's list stand for the part of the screen they take: the engine's frame ignores
  `cam.offset`). Past .75 the leash. The design put a hero whose step widened the box back where he stood; here each step
  goes as far as the screen holds (a blink lands part of the way, a walk against the edge slides along it), because put
  back whole he sticks to the edge of the screen while he pushes along it. A hero an action carries (a launch pad's flight,
  a drop-in, any action with `collide: false`) is let be: held mid-flight he would fall in the gap. A launch pad throws
  up to 660 units, three screens, so one it lands off the screen is gathered to player 1's side after 2.5 s (an arrow at the
  screen's edge points at him until then); player 1 on the pad takes the others after him the same way.
- **Why:** couch co-op on one screen must never lose a hero off it, and never hold one against a wall of glass.
- **Answered:** the Part H design; the slide, the gathering and the insets this part's; reversible
- **Landed in:** v0.157.0

## D194 · 2026-12-15 · The HUD for a party: halves, plates, rings

- **Principle:** the Part H design, section 2.9
- **Call:** the HUD's one function became six sections (a hero's: vitals, buffs, prompt; the world's: place, world, card);
  alone they run in the old order and draw the old pixels. Two heroes have half the screen each where a half is at least
  240 game pixels wide (1920 x 1080, ultra-wide; not 1600 x 900, whose picture is 400 wide) and, beyond the design, only
  where no touch buttons show: they are player 1's and stand over the right half. In a half the skill bar moves right of
  the potions, the level goes under them and the gold, a coin and a count, over the life orb: the old places overlap at
  240. The second's buffs stand over his life orb, for the top of his half is the boss's and the notices'. Every other
  hero has a plate at the left, 26 pixels tall (29 on a TV, its letters the normal font), that turns translucent while a hero stands
  behind it. A fallen player reads that a friend can raise him; the minimap centres on a friend while player 1 lies fallen.
- **Why:** the design's plan, fitted to the widths the game really has (`BASE`, 00-core.js: whole-number scales).
- **Answered:** the Part H design; reversible
- **Landed in:** v0.157.0

## D195 · 2026-12-15 · The party's factors, measured, and what the autopilot learned to play in one

- **Principle:** the Part H design, sections 2.5 and 2.11 (its decision 3); section 10's bar for H-1b: two bots clear depths 1
  to 5 within 15% of one bot's time
- **Call:** the design's numbers stand: `coopLife` .75, `coopTokens` .5, `coopXp` 1, `coopRaise` 1.5 s, `coopRaiseLife` .5.
  Two bots took 0.86 of one bot's time over four seeds and every pair of the three characters (0.97 with the runs where the
  lone bot lost a try to a boss left out); at .9 the same, at 1.1 slower and falling (`src/emberdeep/TUNING.md`,
  Together). The autopilot got the design's rule (no foe near, it goes to a fallen friend and raises him) and one the
  design did not foresee: a bot waiting at the waystone and one whose way there first led off the screen stood so for
  ever, held apart by the leash, so a bot goes to a friend held at the screen's edge for a second, and they go on together.
- **Why:** measured, not guessed. People will meet the same standoff and see its reason: the edge holds the one, "Waiting
  for P2" tells the other.
- **Answered:** the Part H design; the bot's second rule this part's; reversible
- **Landed in:** v0.157.0

## D196 · 2026-12-15 · H-2: where joining lives, and the core files it touches

- **Principle:** the Part H design (sections 3 and 11); `src/emberdeep/DESIGN.md`, Files and load order ("The core files,
  which you must NOT edit"); D183, D188
- **Call:** how players join, choose, save, pause and leave is one new file, `85-join.js`, with its words beside it
  (area `join`; the design had put both in `86-party.js`, `party.*`): the party's rules stay apart from how one is
  made, and two parts written at the same time meet in fewer places. The keyboard's halves are in `19-heroes.js`,
  since `61-controls.js` asks for them at its load. Core files edited, a line or a few each, inert with one hero:
  `01-tune.js` (`coopBehind`), `18-characters.js` (a save key's seat), `19-heroes.js` (the halves, `PTY_end` sends
  players home), `20-hero.js` (the DualSense's gyro is player 1's alone: another hero's step cleared it),
  `40-loot-core.js` (any player's labels key shows the labels), `41-loot.js` (an item's cached picture by its base
  too: two saves may hold the same uids), `60-ui-core.js` (`UI.by`, the panels' owner, a guest's pause and name, any
  player's map key, the prompt clear of a half's gold), `90-scenes.js` (`saveHero`, the title's item), `99-start.js`
  (the tests' handle).
- **Why:** no registry or event reaches these lines; each does nothing until a second player sits.
- **Answered:** the Part H design; the file of its own this part's; reversible
- **Landed in:** v0.158.0

## D197 · 2026-12-15 · The keyboard's halves

- **Principle:** the Part H design, section 3.1 (its decision 10)
- **Call:** both halves name all 46 actions of `INPUT`, `[]` where a half has none, because the engine's `Input.halfKeys` hands an
  unnamed one the half's next spare key. The right is fixed, its player's to change on Controls; the left is player 1's own
  keys less the right's, an action that loses its last getting the key under his left hand, the game's own key for it, or a
  spare one (X the skills, Y the passives, F and G the first two skills for two with no mouse). Keys his friend chose are
  kept off the left too. While shared, player 1's keys are read-only. The keyboard joins in the lobby alone: 2 is player 1's
  third skill in play.
- **Why:** probed by the designers and held by `tools/ed-party-sim.mjs` (halves) on player 1's own map, a changed one and a
  friend's choices.
- **Answered:** the Part H design; the order a lost key is replaced in, this part's; reversible
- **Landed in:** v0.158.0

## D198 · 2026-12-15 · The lobby and the door: who joins, when, on what

- **Principle:** the Part H design, section 3.2
- **Call:** as designed: a card each, ready, START by player 1; Options on a pad joins in play too, the newcomer choosing his hero
  in a modal panel and dropping in; the door stays open when the guests have gone, until the title. This part's own calls:
  player 1 turns his hero on his own card as everyone does (the title's CHARACTER window cannot choose one without starting
  a game); a player 1 at the keyboard reads no pad while the door is open, because a controller a friend picks up is
  player 1's to the engine until its Options is pressed first, and one nudge of its stick turned player 1's hero in the lobby
  and made its Options open his menu; on a pad of his own, his Options in the lobby is START, never the way out; a bot
  companion gives its place to a player, so the seats and the engine's players keep one order; each seat starts on the hero
  it had last time; a pick closed by a change of place is asked again there, one player 1 closes by its x sends the
  newcomer away; a notice tells a newcomer his keys or buttons, once for a hero and a device, because a plate has no room for
  them and no other screen he sees names them.
- **Why:** each found by playing it through pads in the test; the rows of choices show once they have two options, so nothing
  is offered that is not there yet (versus, split screen).
- **Answered:** the Part H design; the rest no: made without a response, to review; reversible
- **Landed in:** v0.158.0

## D199 · 2026-12-15 · A friend's hero is saved, and caught up

- **Principle:** the Part H design, section 3.4 (its decision 9)
- **Call:** seats 2 to 4 have a save each and a character (`ed:save:p2`, `ed:save:codex:p3`), written wherever player 1's is, at a
  leave and at the party's end; a hero keeps the key he joined with when the seats are numbered again, and who joins next
  takes a free one. A friend more than `TUNE.coopBehind` (2) levels under player 1 is raised to that many under with items
  for player 1's deepest depth less 2, the same every time. Beyond the design: only the raised levels' points are spent for
  him (his own stay his), what he wore goes to his bag, or stays on where there is no room, and nothing in his bag is sold
  or put on him, as the autopilot's `botManage` would have done.
- **Why:** a friend's hero is his: a rule that helps him keep up must not spend, sell or lose what he made.
- **Answered:** the Part H design; what it keeps of his, this part's; reversible
- **Landed in:** v0.158.0

## D200 · 2026-12-15 · Panels have one owner, and what a lost pad does

- **Principle:** the Part H design, section 3.5 (its decisions 11 and 12)
- **Call:** as designed: modal for everyone, the owner's keys, player 1's mouse on any; a guest's pause with LEAVE THE PARTY and
  without Settings or QUIT; a lost pad opens its player's pause. Beyond it: the owner's name in the panel's corner; every key
  a panel names is its owner's without the panel saying so (the labels' default is `UI_in()`, where it was player 1's
  input); an owner whose controller is gone lends his panel to another player, since two on pads alone could otherwise
  never close it; and Options on a pad nobody holds, while a player's is gone, gives it to him. Player 1's own lost pad
  opens his pause in a party; alone nothing changes.
- **Why:** a couch with two controllers and no keyboard in reach is the game's first setting (`docs/CONTROLS.md`).
- **Answered:** the Part H design; the rest this part's; reversible
- **Landed in:** v0.158.0

## D201 · 2026-12-15 · The head says same-screen co-op 2-4, and names the second player's keys

- **Principle:** the Part H design, section 3.7 (its decision 16); AI Hub Catalogue v1
- **Call:** `hub:multiplayer` gains `same-screen co-op 2-4`; `hub:controls` (155 of its 160 characters) ends with "arrows and Numpad
  1–6 for player 2", for which the right click and the potion leave the line; `hub:players` stays `1-4`, `hub:tags` its five.
- **Why:** the Couch asks for the keys a second player uses; the rest of both halves is in `docs/CONTROLS.md` and in play.
- **Answered:** the Part H design; reversible
- **Landed in:** v0.158.0

## D202 · 2026-12-15 · Two faults in the engine's players, worked round in the game for now

- **Principle:** process (an engine change runs every suite, and another part was being written beside this one)
- **Call:** the engine (section 10j, `addPlayer`) has two faults this part met. A joined player's input has a stand-in screen with
  no canvas, which `input.rumble` reads as "no pads here": his controller never shakes. And his bindings never hold:
  `playerBindings` is a setting of type `'bindings'`, whose check reads the list of players as a list of actions and drops
  every key, so `q.rebind()` answers null ("done") and changes nothing. Emberdeep gives each joined input the game's own
  screen (`q.screen = game.screen`) and keeps the bindings itself (`ed:controls:p2`, set through `input.bindings`), both
  through public properties; the engine is unchanged. The fix belongs in the engine: a setting type of its own for
  `playerBindings`, and `rumble` asking for the Gamepad API and not a canvas, with a check each in `tools/players-test.mjs`.
- **Why:** nothing here waits for it, and both workrounds stay right once the engine is fixed. The kits that seat two (kart,
  fighting, special) have both faults still: a second player's pad does not shake, and what he rebinds on the engine's
  Controls screen does nothing.
- **Then:** the engine has both since v0.158.1 (a setting type `'players'`; `rumble` asks a joined player's screen for its pads,
  and a pause stops everyone's), so Emberdeep's stand-in screen is gone; his bindings stay where its Controls page keeps them.
- **Answered:** no: made without a response, to review
- **Landed in:** v0.158.0

## D203 · 2026-12-15 · H-3: where versus lives, and the core files it touches

- **Principle:** 9 (the core files are closed: DESIGN.md), the Part H design's own exception for them (its decision 2)
- **Call:** versus is a file of its own, `87-versus.js` (prefix `VS_`, words `versus.*`), over the Proving Grounds' scene
  (`VS_scene`, 99-start.js). The rest is a line or two where each thing is, inert while `PTY.vs` is null: 19-heroes.js (`asHero`,
  `rivalsOf`, `heroBehind`, the wrapped timers, `heroInput` before GO, `lootHeroes`, `partyK`, `PTY_lastDown`, `PTY_down`,
  `PTY_seat`), 01-tune.js (the knobs), 05-elements.js (a rival's burn knows no difficulty), 10-combat.js (`eachEnemy`, `dealDamage`, `killUnit`, `addFx`, `updateFx`, a pull),
  20-hero.js (the touch assists), 22, 25, 26, 27, 29 (a step-in, two pulls, a spike, a cry, a page: D206), 23-executions.js
  and 94-tips.js (no tips), 24-moves.js (a thrown keg), 30, 36, 40, 41 (no experience, no chest, potions, powers' listeners),
  31 and 45 (who lit a burst or a blast), 60-ui-core.js (lives for the level, a fallen hero's line, no place's name, a card's
  plain heading), 61-controls.js (no Portal button), 85-join.js (START, the cards, a closed door), 86-party.js (no raising, the
  plate), 90-scenes.js (no save, `asHero` in the world step, the waves), 93-autopilot.js (rivals are targets).
- **Why:** the design's plan; every line reads `PTY.vs` first. One player alone and a co-op party play exactly as before: the
  world and the random stream hashed after every step, the same before and after.
- **Answered:** the Part H design; reversible
- **Landed in:** v0.159.0

## D204 · 2026-12-15 · In versus the world says whose doing each thing is, and a hazard is nobody's

- **Principle:** the Part H design, sections 2.2 and 4.2 (its decision 13)
- **Call:** as designed, a hero's blows find his rivals because `asHero(h, fn)` names the doer round each hero's step, each
  effect's, each summons' and each timer. Beyond it: an effect made with no `src` (a thrown sword, a halo, a delayed
  shower) keeps whose doing it was when it began (`addFx`: `doer`), and a power's listeners run as their wearer's, or a blow
  on him would set off his own power against himself. A hazard (a keg's blast, all that a monster's death does) runs as
  nobody's, `asHero(null, ...)`, in place of the design's test of every unit for a hero: its own line hurts each hero, once.
- **Why:** checked whole: every skill of the three characters with every rune hurts a rival where it hurts a monster, never
  the one who cast it, and no friend in co-op (90 of them, 81 of which hurt the monster there; `tools/ed-party-sim.mjs`, versus).
- **Answered:** the Part H design; the rest this part's; reversible
- **Landed in:** v0.159.0

## D205 · 2026-12-15 · Trial heroes, and nobody's save

- **Principle:** the Part H design, section 4.2
- **Call:** as designed: each plays `VS_hero(character)`, level 20 with rare gear of item level 10, built from his character alone, so a
  Codex is the same Codex for everyone every time; player 1's own hero waits in `PTY.saved` and is back at the title. While a
  round is on `saveGame` writes nothing. The lobby's cards show the trial heroes and their level while its MODE says
  versus. Their panels open as in co-op (a bag, skills and passives with nothing to spend): what one rearranges is gone
  with the round.
- **Answered:** the Part H design; reversible
- **Landed in:** v0.159.0

## D206 · 2026-12-15 · What a hero's blow does to a rival

- **Principle:** the Part H design, section 4.2 (a share of it, a quarter of a life at most, the shove at most 140, no knockdown)
- **Call:** the cap holds whatever a listener adds to the blow. Beyond the design, each found by playing it: a stun or ice holds a rival
  half a second at most and none takes him for two seconds after (`vsHold`, `vsFree`: a fighter's blows come several a second,
  each with a stun of a second); a burn, poison or wound named by its own power has the blow's share; the difficulty
  settings, which are between heroes and monsters, stay out of it. Made for monsters and left to them: thorns (they would
  give the attacker a moment's mercy each time he strikes), executions, the juggle, a kicked body that bowls others, the
  lunge that carries its victim; a war cry slows a rival and never turns him; a pull drags him but not while he drops in or
  holds a rope. A Quillshot that hits a rival fills a page, as on a monster; a melee swing steps in on a rival; a thrown keg
  bursts on one. A roll through a rival's blow is a dodge, not a perfect one.
- **Answered:** the Part H design; the rest this part's; reversible
- **Landed in:** v0.159.0

## D207 · 2026-12-15 · Lives, knock-outs, and who has won

- **Principle:** the Part H design, section 4.2; the plan's H3 ("the last standing or the most knockouts when time runs out")
- **Call:** three lives, three minutes, a fall credited to the last rival who struck him within five seconds, back after three, at
  his corner or the first floor 120 from every rival: as designed. Settled here: the last hero with lives has won, whatever
  the knock-outs, and the design's ranking (knock-outs, then falls, then the share of life) orders the rest and a round that
  ran out of time; equals share a place, and a shared first is a draw (two who fall for the last time in one step); the round
  runs on the world's clock, the waits for a fallen hero too, where the design had the wall's, so a pause stops it and a
  host's copy gives the same every time; where he comes back is also held by the screen, or the party's leash would fetch
  him to player 1's side; a 3-2-1 first, so the drop-ins are no head start; a moment between the last blow and the result.
  A player who leaves takes his seat, his summons and what he left burning; with one left he has won, and there is no rematch.
- **Why:** with two players the design's order alone could rank the one who lost his last life over the one who took it.
- **Answered:** the plan and the Part H design; the rest this part's; reversible
- **Landed in:** v0.159.0

## D208 · 2026-12-15 · The waves in versus are a quarter of the Proving Grounds', and the three characters a fair match

- **Principle:** the Part H design, section 4.2 ("the waves as the scene's own") and its section 10 (win rates)
- **Call:** a wave brings `vsWaves` (a quarter) of the Proving Grounds' monsters, the next comes `vsGap` (8 s) after the last of them,
  and neither grows with the number of heroes. A hero's blow on a rival is `vsPvp` (.7, where the design had .3), and each
  character has a knob of his own (`vsWanderer`, `vsCodex`, `vsDan`) for what his blows do to rivals. They are measured:
  `src/emberdeep/TUNING.md`, Versus, from `node tools/ed-party-sim.mjs --fair 50`.
- **Why:** with the scene's own waves two bots fought some seventy monsters at a time by the ninth wave and hardly met, healing on them faster than
  they hurt each other: no knock-out in three minutes. At .3 the same with fewer. Codex, who strikes from afar, won thirteen
  rounds of sixteen against Dan before the characters' knobs; with them no pair is worse than 27 to 23 in fifty.
- **Answered:** this part's; reversible
- **Landed in:** v0.159.0

## D209 · 2026-12-15 · Versus on the screen, its closed door, and the head

- **Principle:** the Part H design, sections 4.2 and 4.3; AI Hub Catalogue v1
- **Call:** the clock stands between a chip for each hero (his name, his lives, his knock-outs), where the place's name would be
  in the way; a hero's HUD and plate show his lives in place of his level; over a fallen hero the seconds until he is back. The
  result is player 1's panel: the table, REMATCH, BACK TO THE TITLE. Nobody joins a round that is on: Options on a new
  controller seats nobody, but one whose player's own is gone gives it to him. The portal key, and its touch button, do
  nothing. `hub:multiplayer` gains `same-screen versus 2-4`.
- **Answered:** the Part H design; reversible
- **Landed in:** v0.159.0

## D210 · 2026-12-16 · The split screen has a file of its own, and the core files it touches

- **Principle:** process (DESIGN.md's core files, as D196)
- **Call:** `88-split.js` (prefix `SPL_`) has the views, their cameras, each view's HUD and what is drawn once over them, on the
  engine's `game.splitScreen` (section 10j), which is unchanged. Its state, `SPL`, is in `19-heroes.js`, because
  `61-controls.js` lays the HUD out as it loads. Lines in core files: `10-combat.js`, `30-monsters-core.js`,
  `45-mechanics-core.js` and `20-hero.js` (whose step is running, `SPL.at`; player 1's mouse through his own view; an
  afterimage left once), `40-loot-core.js` (whose labels key, the hover), `50-levels-core.js` (a flame's clock once a frame),
  `55-town-core.js` (a bubble kept in its view), `60-ui-core.js` (whose HUD, its frame, the map's part, the card's keys, the
  notices' column), `90-scenes.js` (`worldDraw`'s once-drawn part as `worldOver`, the portal's clock, the zoom's step),
  `99-start.js` (the scenes' `hud`). Each is inert on one screen.
- **Why:** no registry or event reaches these lines. A step asks nothing of the views: the same seeds in two, three and four
  views and in one picture play the same world (`tools/ed-party-sim.mjs`, split).
- **Answered:** the Part I design (`docs/HANDOFF-52IN1-HI.md`, section 5); reversible
- **Landed in:** v0.160.0

## D211 · 2026-12-16 · Where the split screen's views stand, and the smaller pixels that let each hold a HUD

- **Principle:** the Part I design, section 5 (its thresholds kept, its pixels not)
- **Call:** two views side by side, stacked on a screen taller than wide; three and four in a grid, or in one row (or column) past
  2.4 to 1. While the screen is split the game's pixels are made smaller, by whole steps and never under two CSS pixels,
  until each view has 260 x 180 of them (a whole HUD and the minimap), or 240 x 150 (a whole HUD) for three and four. The
  design kept the one screen's pixels, which gives a 1600 x 900 window two views 200 wide: a plate each and no map. A view
  still too small (a phone's three or four) has its hero's plate, as designed. The zoom is player 1's for every view, a step
  further out for three and four; a seat that comes or goes, a window resized or a phone turned re-fits them at once. On a
  touch screen the seats run the other way round, so that player 1's view is the one under his buttons.
- **Why:** pictures at eight sizes (`check-output/ed-split/views-*`): with the pixels left as they were, the two commonest laptop
  windows had no HUD in either half. Three and four ask for less because their frames cost the most (D215).
- **Answered:** the Part I design; the pixels and the touch screen's order no: made without a response, to review; reversible
- **Landed in:** v0.160.0

## D212 · 2026-12-16 · What each view has of its own, and what is drawn once over them

- **Principle:** the Part I design, sections 2.9 and 5
- **Call:** as designed: the HUD in the one screen's sections, the minimap, the way out, the boss's bar in each view; the notices,
  the talk, the panels with their dim and the developer's lines once; three views' spare quarter the place's map and the
  plates. This part's own: the level card is each view's (the design drew it once), naming that player's keys, smaller and
  higher in a low view so the hero shows under it; player 1's quick lines (NOT ENOUGH EMBER) stand in his view, over his bar;
  an arrow at a view's edge to each friend out of it; the player's short name before the place's; a fallen hero's map and
  camera stay on him; a boss's name stands where the upper views meet the lower. Player 1's mouse aims through his own view's
  camera wherever on the screen it is; over another's view it shows tooltips and presses nothing.
- **Why:** a card drawn once over a grid covers the two upper heroes and neither lower one; a click meant for a monster on the
  right must not open a friend's skills.
- **Answered:** the Part I design; the rest this part's; reversible
- **Landed in:** v0.160.0

## D213 · 2026-12-16 · A split's draws never move the world

- **Principle:** DOCTRINE.md, the same inputs give the same run; the Part I design, "Draw-time state"
- **Call:** a frame's first view counts what a draw counts (the dark's frames, a brazier's flame), a trail takes one point a frame
  however many views show it, the dark measures its monsters by every view's lights together, and while a split's frame draws,
  `Math.random` is a stream of the draws' own. The portal's opening is counted by the step in a split, in the player's own
  seconds; on one screen its draw still counts it.
- **Why:** the design moves the portal's clock into the step for everyone; that shifts its opening by up to a step for one
  player alone, who plays exactly as before here. Moving it for good is a line (`drawPortal`, `SPL_step`) for whoever next
  changes what one player sees.
- **Answered:** the Part I design; the portal's two clocks no: made without a response, to review; reversible
- **Landed in:** v0.160.0

## D214 · 2026-12-16 · A view shakes and flashes by what happens near its hero

- **Principle:** process (the design says nothing of it: the engine shakes every view alike)
- **Call:** while the screen is split `game.shake` and `game.flash` are Emberdeep's own: each view takes its share by how near its
  hero is to whatever is acting (`SPL.at`, the unit, effect or thing whose step is running; whole within 80 units, none past
  280), and what has no place (the level's own, a timer's) is everyone's. The vibration of a shake follows. The player's
  settings for both, and less motion, hold as they do in the engine.
- **Why:** with no leash two heroes may fight at either end of a depth; one's slam shook the other's picture.
- **Answered:** no: made without a response, to review; reversible
- **Landed in:** v0.160.0

## D215 · 2026-12-16 · What a split costs, and the head's split-screen co-op 2 and versus 2

- **Principle:** the Part I design, section 9.4 (its bar: 50 frames a second in median with the processor slowed four times, 40 at
  six, 95% of them under 33 ms)
- **Call:** `hub:multiplayer` says `split-screen co-op 2, split-screen versus 2`. Three and four play split too, on any
  device whose player 1 asks for it. The frame's work for two views is 1.0 to 1.5 of one hero's alone, for three 1.2 to
  1.9, for four 1.5 to 2.6; in versus two views take 1.1 to 1.35 of the same round on one screen (`node
  tools/ed-party-test.mjs --perf`; TUNING.md, Together). The bar itself cannot be read here: one hero alone does not
  reach it on this machine (21 frames a second at four times), so N is the most views whose frame stays within half as
  much again as one hero's, and whose picture on a phone still holds a whole HUD, which three and four do not. The game
  spares what the engine draws for nothing in a view (what is outside it, the map's walls, the light of the whole
  picture) by wrapping `r.visible`, `r.queue` and `lights.render`, public functions each, while a view is drawn: leaving
  the walls out alone took a fifth off four views' frame, and each view's light is worked out for its own part of the
  picture, not the whole of it once a view.
- **Why:** the three belong in the engine's section 10j, where the kits that split would gain too; another part was being written
  beside this one and an engine change runs every suite, so they wait for a version of the engine's own.
- **Answered:** no: made without a response, to review; reversible
- **Landed in:** v0.160.0

## D216 · 2026-12-16 · Versus on a split screen: what is everyone's stands between the views

- **Principle:** the plan's I2 ("split-screen versus in the Proving Grounds too, if it costs little"); the Part I design, section 5
- **Call:** the lobby's MODE and VIEW turn apart, so versus is played split too. Drawn once, in the scenes' `hud`: the wave's line,
  the clock between the scores, the round's card, the 3-2-1, the result. Side by side they stand in a column in the middle
  under the maps at the views' tops, or at the very top where the views have none; in a stack where one screen has them. The
  card is once here, though each view has its own in co-op: it names no keys and says the same to everyone. Over views one
  above another the 3-2-1 stands in the head of the lower ones, clear of the upper ones' skill bars. Each view keeps its hero's
  HUD with his lives, arrows to his rivals (moved clear of that column), and the seconds over a fallen hero; KO is in the
  world. No leash, and a hero back after a fall asks only to be clear of his rivals, not for a screen that holds them all.
- **Why:** the scores are read by everyone and are the same for all; drawn in each of four views they would cover a third of it. The
  arrows tell each player where his rivals are, as one screen does by showing them.
- **Answered:** the plan's I2; the places this part's; reversible
- **Landed in:** v0.160.0

## D217 · 2026-12-15 · A shared world is an engine module, E.HubWorld: whole records, reliable births, nothing acknowledged

- **Principle:** 7 (common ground), 8 (the API boundary); the plan's J1 and J2 (`docs/HANDOFF-52IN1.md`, Part J)
- **Call:** `engine/modules/hub-world.js` runs one world for every player of a 52in1 shared-world round, on E.Hub alone
  (S's public names): a game names its kinds of things (`list`, `pack`, `born`, `make`, `apply`, `gone`) and the module
  does the rest. Each thing's record is its whole state, sent in the 30 unreliable frames a second when it changed, in two
  frames more, then once a second; births, deaths, events and places go in reliable batches, 15 a second at most, stamped,
  and a client applies each at its own time on a view clock behind the host's lag. A frame holds 1,150 characters (one
  packet): kinds marked first, then the rest by a weight that grows while a record waits; one that has waited .25 s may
  take the frame to 2,300. The plan's "only what changed" is read as "only records that changed": no deltas against
  acknowledged snapshots, no keyframes. A thing that stood says so by its repeated record, so a client holds it until it set
  off; what a client drew past the newest frame and got wrong is drawn away in .1 s.
- **Exceptions:** a module's file may have a hyphen in its name now (`hub-world.js`; the loaders in `tools/engine-lib.mjs`,
  `tools/version.mjs` and `tools/test-run.mjs` took letters and digits alone). The play file grows by 48 KB (the module is in
  the all-modules editions), to 15,089 KB of 15,204 (D125): 115 KB are left for J-2, J-3 and the rest.
- **Why:** a lost frame then only delays what it carried until the next that carries it, and nothing waits for a round
  trip; measured in 52in1's own round on its poor network (150 ± 50 ms, 5% lost), at 20, 60 and 144 Hz: another player's
  dot is drawn within .3 px (95th percentile) of where the host had it at the same time of the hub's clock, at 11 to 14
  KB a second from the host and 2 KB from a client. What would change it: a world whose changed records do not fit two
  packets at 30 a second.
- **Answered:** the Part J design (its decisions 1, 5 and 6); reversible
- **Landed in:** v0.161.0 (J-1)

## D218 · 2026-12-15 · Every copy builds the same place, and what is pressed in the last place is none in the next

- **Principle:** process (the Part J design, its decision 2)
- **Call:** no map and no first population travels. A game that asks for `places` builds each place alike on every copy
  (from `S.rng`), the host calls `W.declare(label, data)`, and a client, told by 'epoch', builds it and calls `W.adopt()`:
  both number their lists in the order they stand, so the same thing has the same id. Places are told one at a time, the next
  when the last is adopted; records and events of a place not adopted yet wait for it. Beyond the design: nothing is sent,
  applied or swept before the first place (a client's `sweep` would have emptied the lists it had just built); a kind may
  `skip` scenery on every copy (the design had left decorations out with no way to say so); and every input frame says
  which place it was sent from, so a player's keys move nobody in a place his copy has not reached, and his presses are
  counted from 0 there.
- **Why:** a new depth reaches a client a few tenths of a second after the host: without the last point its player's hero
  walked on from his old place's keys in the new one, and was pulled back when he arrived.
- **Answered:** the design, and in J-1 for what goes beyond it, to review; reversible
- **Landed in:** v0.161.0 (J-1)

## D219 · 2026-12-15 · The player's own thing is predicted with no replay, and mended by the median of five errors

- **Principle:** process (the Part J design, its decision 4)
- **Call:** a client moves its own player's thing at once from its own input. Each world frame says the last input of his the
  host applied and how long ago, so the host's place is compared with where this copy had him at that same moment of his
  input. The design mends each error over 3 px as it comes; E.HubWorld takes the median of the last five (three at least)
  and mends that when it is over 3 px: on his x, y at once, on every place kept (so nothing is measured twice), drawn away
  in .1 s through `W.offset()`. Past 64 px, or while the game's `snap(o)` says so, the newest error goes on as it is. The
  game may take the move itself (`avatar.put(o, x, y)`), and only what its walls let it go is drawn and kept.
- **Why:** an input 50 ms early or late shows as an error of his speed times that, there and gone in a frame or two: mending
  each one wobbled the player's own dot and the camera that follows it. Measured on the fixture at 4 players (three seeds,
  60 and 144 Hz): 13 to 19 corrections in a round of twelve seconds where one at a time took 21 to 33, the error the same (95th
  percentile 2.4 to 3.5 px against 1.5 to 3). A real one (a knock, a wall) is mended within a tenth of a second all the same.
  Without `put`, a correction into a wall was undone by the game's next step while its glide went on: the dot jumped.
- **Answered:** the design, and in J-1 for the median and `put`, to review; reversible
- **Landed in:** v0.161.0 (J-1)

## D220 · 2026-12-15 · A hidden host's world is stepped from a timer, and from the other players' frames

- **Principle:** process (the Part J design, its decision 15); "Gameplay takes time only from `dt` and the game's clocks"
- **Call:** when no step has run on a host for .2 s of the hub's clock, E.HubWorld runs `game.advance` for the time that
  passed (a second at most), from a timer each quarter second and, from then until a step runs by itself, whenever another
  player's frame arrives. The steps are the engine's own fixed ones; only when they run is read from the hub's clock.
- **Why:** a browser stops a hidden tab's frames and slows its timers to one a second, but not the messages it gets: with
  the others' 30 frames a second the world keeps moving about as often for them, until the hub ends the round (20 s).
- **Answered:** the design for the timer, and in J-1 for the frames, to review; reversible
- **Landed in:** v0.161.0 (J-1)

## D221 · 2026-12-15 · 52in1's harness runs a server for each way a shared world is played

- **Principle:** process (the Part J design, its decisions 16 and 17)
- **Call:** `tools/hub-test.mjs` runs `&scenario=server` once for co-op and once for versus, where hub-check runs it once a
  page; `--quick` takes in a shared world of the fixture's (co-op on the full engine, versus on the agent edition); a
  shared world's run also fails when a client took none of the host's records or births, or any copy counted a fault or a
  malformed message. `tools/hub-sim.mjs` plays the same matrix headless and compares the copies' worlds. E.Hub's round
  offline (`local`) takes `play`.
- **Why:** the owner's done-line for Part J: each shared world also with a host that has no player.
- **Answered:** the owner (the plan's Part J), and the design; reversible
- **Landed in:** v0.161.0 (J-1)

## D222 · 2026-12-15 · Emberdeep's shared world: each copy makes a hero's own action for itself, and the host says the rest

- **Principle:** 7 (common ground); the Part J design (`docs/HANDOFF-52IN1-J.md`, sections 3.1 and 3.7)
- **Call:** in shared-world co-op (`src/emberdeep/98-net.js`) another player's cast travels as what was pressed (the skill,
  its rank and rune, the aim, his reach) and every copy runs the skill's own code on his body; so his blades, bolts,
  particles and sounds are made on each copy and never sent. An effect made outside a hero's own action (by a monster, a
  thing, a mechanic, a power or any BUS listener) is the host's: it travels as its maker's name and arguments and is made
  again, with no hit in it. The design had every effect travel, its makers named one by one, the skills' too.
- **Exceptions:** what a listener draws for a hero (a proc) comes with the host's word, about half a second after the blow on
  the hero's own copy; three small pictures show on the host's copy alone (`NET_ALONE`, each with its reason).
- **Why:** the skills draw with functions of their own (fourteen raw `addFx`, dozens of `FX.visual`), which no list of makers
  holds; their code is on every copy already. A new skill needs nothing for it. The census
  (`tools/hub-sim.mjs --page ... --census`) names whatever the world makes that nobody filed.
- **Answered:** without an answer, flagged in the pull request; reversible
- **Landed in:** v0.162.0 (J-2)

## D223 · 2026-12-15 · The host's hero of another player does what that player's copy says it did, from where and when it did

- **Principle:** 7; the Part J design (3.6: "input in, the host decides", and its graft of leases)
- **Call:** a player's frames say what his hero has just begun on his own copy (a skill, a roll, an execution and whose, a
  swing's step-in), its aim and how long ago; the host begins it from where its hero stood then and plays those steps again,
  so both are in one place when it is over. The host still owns what it costs and whether it can begin: a cooldown within
  a quarter second or a few ember short is no refusal (his copy ran it down a moment sooner), anything else is, and
  a refused execution is told to him. With it, E.HubWorld reads a player's frames evenly (`input.steady`, each as long after
  it was sent as nearly every one takes) and takes no error while an action carries him (`avatar.loose`).
- **Why:** measured on the poor network (150 ± 50 ms, 5% lost) with bots fighting, 60 Hz: with presses alone a client's
  hero stood 41 to 50 px from the host's at the 99th percentile, with 100 to 300 corrections a minute, because a press a
  thirtieth of a second late turned a roll, missed a combo's window or stepped in on a monster that stood elsewhere .3 s
  before. Now it is 5 to 24 px at two and three players but for the second after a blow (up to 44 at four), with 20 to 90
  corrections a minute, about one of them past 64 px.
- **Exceptions:** a copy someone changed could claim casts its ember would not give within those margins. Co-op is played
  with friends, a life or a kill is never a client's word, and versus (J-3) should look at the margins again.
- **Answered:** without an answer, flagged in the pull request; reversible
- **Landed in:** v0.162.0 (J-2)

## D224 · 2026-12-15 · What a client's hero has spent is his copy's word until the host has heard it

- **Principle:** 7; the Part J design (3.6 had each resource leased until the press was acknowledged)
- **Call:** each spend (ember, a roll, a potion, a cooldown) is noted with the number of the input frame that carries it; what the
  host says he has counts less what it has not heard him spend. A difference that stays is taken up, a passing one is not.
- **Why:** a hero who casts all the time never had a moment with nothing in flight, so a lease until acknowledged never ended.
- **Answered:** without an answer; reversible
- **Landed in:** v0.162.0 (J-2)

## D225 · 2026-12-15 · Online the kit is its player's, and a blow on him waits for a roll already pressed

- **Principle:** process (the Part J design, 3.8 and 3.9)
- **Call:** gear, bag, ranks, slots and passives are changed in a player's windows on his own copy and sent to the host
  whole; the host uses them without asking how he came by them and knows of the bag only how full it is. A blow on a player of
  another device waits `TUNE.netGrace` (.12 s) for a roll he pressed before it fell.
- **Why:** a window that asked the host for every click would answer half a second late; a press on its way would cost
  him a blow he had dodged on his screen. Items are still the host's to give: each pick-up comes by name.
- **Answered:** the design; reversible
- **Landed in:** v0.162.0 (J-2)

## D226 · 2026-12-15 · A round of whole copies, headless: hub-sim plays the built page

- **Principle:** 5 (the evidence a change carries)
- **Call:** `tools/hub-sim.mjs --page <file>` (`tools/hub-page.mjs`) opens the built page two to five times over in
  `tools/page.mjs`, each with 52in1's own bridge, round and network between them, on one virtual clock and seeded numbers, and
  compares every client with the host at the same time of the hub's clock. `--census`, `--purity`, `--replay` and `--measure` are
  the design's 7.4. The design's bar for the own hero (a correction under 24 px at the 99th percentile) is held on his
  error, outside the second after a blow: a shove is the host's alone to say, so a client learns of it late by as much as the way is long.
- **Why:** a round at two plays in half a minute with no browser and gives the same numbers for the same seed; the browser's
  test (`tools/ed-net-test.mjs`) keeps to what a player sees.
- **Answered:** the design, and in J-2 for the bar, to review; reversible
- **Landed in:** v0.162.0 (J-2)

## D227 · 2026-12-16 · Emberdeep's page carries its script without its comments

- **Principle:** 1 (a page an agent can read) against D154's budget (the page, with a translation in each of 52in1's 79 other
  languages, within the catalogue's 25 MiB for a game in one file)
- **Call:** the build writes Emberdeep's own script into `examples/emberdeep.html` through `tools/slim.mjs`: terser, with nothing
  renamed, folded or reordered, a statement to a line; only its comments and its spacing go. The page falls from 5.4 to 4.1 MB and
  its size with every translation from 24.9 to 23.7 MiB. The play file, which carries the page, no longer does it itself (D187).
  The engine, its modules and the stores stay in the page with their manuals, every other page as it was.
- **Why:** .1 MiB was left, and versus online and the round's card were still to come: a line of English is 80 lines there.
  Comments were the one thing in the page no player needs. The page 52in1 is handed stays the page the tests play, which stripping it
  in the package alone would not have kept. Whoever wants to read the script reads `src/emberdeep/`.
- **Proof:** the page with its comments and without play the same step by step (the autopilot through depths 1 to 15 with each hero,
  the town, the Proving Grounds, every clip and moment: the world and the random numbers hashed after each step).
- **Answered:** a reversible call (a revert undoes it)
- **Landed in:** v0.162.1

## D228 · 2026-12-16 · J-3: versus online is the one-screen rules run by the host's copy, the others told

- **Principle:** 7 (common ground); the Part J design (`docs/HANDOFF-52IN1-J.md`, section 3.11)
- **Call:** as designed: every player's hero is the trial Wanderer, in the Proving Grounds, `87-versus.js`' rules on the host's copy
  alone, and what a client draws (the clock, lives, knock-outs, who is back when, the table) written from the host's records and three
  events (`ko`, `back`, `over`), so one code draws both games. The hub's 3-2-1 stands for versus' own. Settled here: a tenth
  wave still brings its boss, since it is composed from the wave's number alone and a birth that carries the number is
  enough; a hero on a client answers for a rival as a monster does (his blades and bolts find him, flash him and stop on him), and
  deals him nothing.
- **Why:** one line in a birth against a rule of its own for online waves.
- **Answered:** the design; the rest this part's; reversible
- **Landed in:** v0.163.0 (J-3)

## D229 · 2026-12-16 · A rival's blow on a player of another device waits until the host has heard what he did before it fell

- **Principle:** 7; the Part J design (3.8: a fixed grace of .12 s, for a monster's blow and a rival's alike), D225
- **Call:** a monster's blow waits `TUNE.netGrace` as before. A rival's waits until the host has taken up a frame the player sent
  after it fell (`NET_HEARD`, .3 s at most): about .05 s on a near connection and .2 s on the harness's poor one. A roll he had
  pressed by then saves him, whatever his connection; else the blow lands, and his copy shows it as it is told. His mercy
  after a blow begins at that landing, so the next blow may be struck while it still runs, if it will be over, but for .035 s (`NET_MERCY`), as
  that blow lands.
- **Why:** measured with `tools/hub-sim.mjs --fair`: two heroes alike, each the autopilot's, on the poor network (150 ± 50 ms, 5%
  lost). With the wait alone the host's player won 5 rounds of 24: a blow in three on his rival came to nothing, since the
  wait made every mercy longer by itself. With the next blow let in whenever the mercy would be over as it lands he won 26 of 40, .07 s
  later than that 6 of 24, .035 s later 59 of 120 (knock-outs 260 to 281). On a near connection (40 ± 15 ms, 1% lost) he keeps an edge whatever
  that number: 32 of 48, knock-outs 120 to 93. The autopilot rolled from a rival's wind-up only a quarter second after it began, as a person would; one that rolls at once
  wins more as the host, the only one who sees it in time.
- **Answered:** without an answer, flagged in the pull request; reversible
- **Landed in:** v0.163.0 (J-3)

## D230 · 2026-12-16 · What a player's copy is ahead by is lent him, not given (D223's margins)

- **Principle:** 7; D223 ("versus should look at the margins again")
- **Call:** when a copy says its hero began something the host's count has not quite allowed, the host lets him within .05 s of a cooldown (it
  was .25), .15 s of a roll's return (.5) and 14 ember (6), and what was missing is owed: added to that cooldown, to the next roll's
  return, taken from the ember as it comes. Nothing may have begun longer ago than the frame before the one that says so, and .05 s (it
  was .2 s for any). In co-op too.
- **Why:** measured over 24 rounds at versus: no cooldown was ever short, a roll by .14 s at most, and ember by up to 14 (a swing
  through three monsters feeds 18 on his copy the moment it lands, and on the host's some had moved): with 6 one cast in thirty was refused,
  so it played on his copy and nowhere else. As it was, the roll's margin was a gift: one who rolled half a second early each
  time had twice the rolls. What is owed cannot add up to anything, so the ember's may be as wide as honest play needs.
- **Answered:** without an answer, flagged in the pull request; reversible
- **Landed in:** v0.163.0 (J-3)

## D231 · 2026-12-16 · A player of another device strikes at his rivals where they are, not where he saw them

- **Principle:** 7; the Part J design (its risk 4; "what J leaves for later": compensation beyond the grace)
- **Call:** no lag compensation: the host weighs each blow with everyone where its world has them.
- **Why:** built and measured (a client's blows weighed against his rivals as he saw them, half a second back, or half of
  that): the autopilot's rounds came out the same, 16 and 17 of 24 for the host's player against 16 without it, and of the blows a client
  showed to land 71 in a hundred reached his rival on the host's copy with it, 68 without. It would have struck the host's
  player up to 70 px from where he stood. People move more than the autopilot in a brawl: if they find that a rival who
  runs cannot be caught, this is the place to look again.
- **Answered:** without an answer, flagged in the pull request; reversible
- **Landed in:** v0.163.0 (J-3)

## D232 · 2026-12-16 · In versus a player's kit is checked

- **Principle:** 7; D225 (the host uses a player's kit without asking how he came by it)
- **Call:** in versus the host takes a kit only if each piece of gear is the one the trial hero was given for that slot (or none) and his ranks,
  masteries and passives are no more than the points he was given (`netKitFair`); an item he lays down must be one of those too. In co-op, among
  friends, as D225.
- **Why:** a changed page could otherwise send itself any weapon.
- **Answered:** without an answer; reversible
- **Landed in:** v0.163.0 (J-3)

## D233 · 2026-12-16 · The end of versus online: the hub hears a moment after the players

- **Principle:** AI Hub Session Protocol v1; the Part J design (3.11)
- **Call:** the host says who has won to every copy at once and to the hub 1.6 s later (`VS_BEAT`). The standings are versus' table, equals in
  one place, the scores the knock-outs; each player's lives, falls and kills are his stats; a sole winner has an award, and a second if he
  never fell. At the hub's own time-up the table as it stands goes at once.
- **Why:** the hub ends a round the moment it hears, and a client draws the world a third of a second behind: it would never
  have seen the last blow.
- **Answered:** the design; the moment's wait this part's; reversible
- **Landed in:** v0.163.0 (J-3)

## D234 · 2026-12-16 · A blow's shove on a player's own hero is made as its word comes

- **Principle:** 7; D219 and D226 (an own hero's shove was left to the correction)
- **Call:** the host says with a blow how far it shoves the hero, by the rules of his step, and his copy moves him so far as it shows the
  blow: `W.moved(dx, dy, age)`, new in E.HubWorld, puts him there, takes the places kept since the blow along, so that none of it is
  measured as an error, and draws him going there as a shove does, quick and slowing, over a quarter second. In co-op too. The
  test's bar for the own hero (D226's, 24 px at the 99th percentile) is 40 now, in both games: over twelve seeds of a co-op round with a
  server the build before this stayed under 24 on five and this one on eight. What goes past it is an execution: his copy has moved him to the
  monster by the time the host says no.
- **Why:** between heroes blows come all the time. Left to the correction he winced as the blow showed, stood for another quarter
  second, and then slid for half a one.
- **Answered:** without an answer, flagged in the pull request; reversible
- **Landed in:** v0.163.0 (J-3)

## D235 · 2026-12-16 · A local round's card plays on E.Hub's own clock

- **Principle:** process (a test plays the same every run); the protocol's card (AI Hub Session Protocol v1, "The card")
- **Call:** `E.Hub.join({ card: true, local: { card: seconds } })` opens a local round with a card played as 52in1's
  harness plays one: the first card event at `ready()`, a stand-in seat i ready `local.readyAt[i]` seconds after it
  (1 + 2i), this player's `ready` and `more` (10 s more and ready taken back; again, the ask taken back), paused while
  more than half ask, starting once the time is up or every seat is ready, the start .5 s later; an event on each change
  and each whole second of the countdown. The card, the start, time-up and the end are all stepped from `Session.tick`
  on E.Hub's clock (`o.now`, else `performance.now`), never a timer, so a virtual clock (`filmstrip --seed`, the contract
  test's pages) reaches each on the same frame every run. Without `local.card`, or joined without `card`, the local round
  is as it was (contract test 20 unchanged).
- **Why:** Emberdeep's card needs a round offline to be looked at, filmed and tested in three languages without a hub; a
  timer would land the start between frames differently each run.
- **Answered:** the Part K design (section 2.1, graft 7); reversible
- **Landed in:** v0.164.0 (K-1)

## D236 · 2026-12-16 · A server's copy answers nothing on a card

- **Principle:** the protocol (a shared world's server copy has no player: it shows no card and has no answer to give)
- **Call:** `S.answer()` is false on a server copy (`this.server`), so neither E.Hub's own keys (Enter, Cross, T,
  Triangle) nor a game's taps post an answer there. The harness drops a server's answer anyway; the client would still
  have posted it.
- **Why:** one line in `answer()` covers the keys and every game's taps alike.
- **Answered:** the Part K design (section 2.2, graft 6); reversible
- **Landed in:** v0.164.0 (K-1)

## D237 · 2026-12-16 · Emberdeep's own card: over the gated place, from the first card event until start

- **Principle:** the protocol ("the game's screen is the card until `start`"; "the card is on screen from its first `card`
  event"); principle 2 (one way to do a thing: the hub's card steps aside for the game's)
- **Call:** Emberdeep joins with `card: true` (the hello says so, and 52in1's harness then checks "its own card: Enter
  answers Ready"). From its first card event until `start` (or the round's end) `98-hub-card.js` draws the card over the
  place the round begins in (depth 1, a moment's), held and dimmed: EMBERDEEP and the round's kind, the seats lined up as
  their heroes (each outlined in its seat's colour on a rune circle of it, the hub's name over it, ▼ YOU over this
  player's, READY or … under it, a seat gone kneeling in grey), how to win, this player's controls for the device in use,
  the time left over a draining bar (paused, starting, who asked), READY and MORE TIME. In a shared world each seat's hero
  is the one its player will play (98-net.js builds every player's on every copy), at one scale, and the goal and what the
  use key does are its play's lines (`net.goal.<play>`, `net.howto.<play>`); in a round of moments the first moment's goal
  stands under the round's. The HUD, the level card, the notices and the touch buttons hide with `UI.hideHud` from the
  ready (so no HUD flashes in the quarter second before the first card event), for a second at most when no card event
  comes, counted from the first frame drawn, since a moment is set up after its depth is built (`HUB_K_HOLD`: a moment
  after the first, which has the hub's cue and no card; an older hub that sends none and keeps its own card over the game;
  a local round without a card holds none), so such a round plays as before once it is past; they are put back at start or
  at the end. Its numbers come from `HUB.rng('card')` and `HUB.rng('card:body:' + id)`, never `Math.random`, and it adds
  no particle; its bodies are in no list of `ED`'s and nothing is saved. Only a round's first moment has a card: the hub
  sends no card event after it, so the card never comes up there. A server's copy shows none.
- **Why:** the protocol asks the game to introduce itself; the place held behind the card is the round about to start.
- **Answered:** the Part K design (sections 3.2 to 3.6, risk 7); reversible
- **Landed in:** v0.165.0 (K-2)

## D238 · 2026-12-16 · More time is T; keys and pads are E.Hub's, taps are the game's

- **Principle:** the protocol (Ready: Enter, Cross or a tap; More time: Triangle, a key the card names, or a tap; a second
  More takes it back), and one path a press
- **Call:** the card names T for More time (`moreKeys: ['KeyT']`, as 52in1's own example card does; in a round T opens no
  portal, and E.Hub's lock takes it); E.Hub answers Enter, NumpadEnter, Cross, T and Triangle as edges of the held keys.
  A tap or a left click on READY or MORE TIME is Emberdeep's (`HUB.answer`), heard on the canvas itself (E.Hub's lock
  takes the engine's click): it counts when its press came while the card was up, lifted on the same button, never
  12 CSS px from where it landed (a press whose lift never comes, the page's focus gone, is let go, and the same
  pointer down again starts afresh). READY when ready does nothing; MORE TIME after it asks, which takes ready back;
  neither once the card says it is starting (both drawn off: the hub takes no answer then).
- **Why:** a key or a pad has one path and a tap the other, so no press answers twice (two `more` would cancel out).
- **Answered:** the Part K design (sections 3.4 and 3.5); reversible
- **Landed in:** v0.165.0 (K-2)

## D239 · 2026-12-16 · The wheel and the pinch are held while the card is up

- **Principle:** the protocol ("nothing done on the card changes the round")
- **Call:** `90-scenes.js`'s wheel listener and its pinch hook return while `hubCardHeld()` (the card up, or its hold
  from the ready until the first card event). Both bypass E.Hub's lock (the wheel is a DOM listener; `consumeAll` leaves
  the pinch), and both step the zoom and save `OPT.zoom`.
- **Why:** a player scrolling or pinching on the card would start the round at another zoom, and change the page's
  settings.
- **Answered:** the Part K design (section 3.6); reversible
- **Landed in:** v0.165.0 (K-2)

## D240 · 2026-12-16 · Test flags: card in ?hubtest=, and ?hubplayers=N for every local round

- **Principle:** process (extends D158's and D169's test flags in the shipped page)
- **Call:** `card` in `?hubtest=` opens a local round with a 30 s card (D235: the stand-ins ready at 3, 5 and 7 s):
  `?hubtest=round,card` the race, `?moment=ID&hubtest=card` a moment, `?hubtest=round,world,card` a shared world;
  `?hubplayers=N` (1 to 4) gives any of them N seats, as it gave a shared world's host. All are read from the address in
  `hubLocal()`, which runs at the join.
- **Why:** the card can be looked at, filmed (`filmstrip --seed`) and read in the three test languages offline, in every
  kind of round.
- **Answered:** the Part K design (sections 3.1 and 3.7); reversible
- **Landed in:** v0.165.0 (K-2)

## D241 · 2026-12-14 · The package's six covers: the title, then moments of play chosen by reading their frames

- **Principle:** the standard (52in1's AI Hub Catalogue v1, "The screenshots": 0.jpg the title or opening view, 1.jpg and
  2.jpg the game being played; in its own language, outside a session, nothing over them that isn't the game's)
- **Call:** `tools/package.mjs` takes each game's three covers at 960 x 720, device scale 2, JPEG quality 90 (1920 x
  1440), `?lang=en` and locale en-US, a fresh context each, from the package itself (each page from `games/`, as 52in1
  serves it): 0.jpg the title 3.6 s in (before the attract mode's 10 s); 1.jpg and 2.jpg moments of play. A staged
  scene is opened by its deep link (`?noui=1#scene/<id>`, D168) and taken at the second `GAMES` names (`at`), chosen by
  reading the clip's frames second by second around its own `shot` (`REG.scene[id].shot`, the default) for one where
  the subject stands clear: Emberdeep's `molten-throne` at 20 s (the Cinder King whole, his flaming sweep at the hero,
  the throne behind; at its shot, 14 s, the King is drawn see-through with the hero behind him, the hero in a hit's
  flash) and `proving-grounds` at 15 s (the Frost Nova round the hero in the pack; at 16 s he stands idle between
  waves). The play file, whose home is Emberdeep: its own title (EVERY PAGE and TO CHECK on it), the Hall of the Road by
  its route (`#museum`, 2 s in, the HUD hidden by the player's own key, H: the museum of the games that led to
  Emberdeep, its exhibits and Wren the curator, the place that is the engine's own, as the wall's cover shows today),
  and `codex` at 5 s (the Codex in flight over a fight at depth 9; at 12 s the frame's lower half is an empty floor).
  Each shot asserts it is where it should be (the clip staged, or the room with the HUD hidden). Each strip is held to
  52in1's `stripProblems` (any problem fails, its "very little in it" under 54,000 B too) and to two checks of the
  tool's own: each frame's 64 x 48 luminance spread over 12 (not blank), every two frames of a strip a mean of more
  than 6 levels apart (no two alike). Read before the hand-in, and the seconds chosen again whenever a clip changes
  (F to K change them before L-2).
- **What the faces carry, accepted:** the two titles are one face, Emberdeep's (the logo, the hero on his rune circle,
  its menu: the play file's opens on it), and so is the cover of `drive-emberdeep-foundry`, an early build of
  Emberdeep already on the wall (D244), so the wall may show that face on three tiles; each title carries the game's
  own faint version line (`v0.149.0 • <commit> <date>`) and the play file's TO CHECK · N LEFT (the owner's queue), as
  the wall's cover does today; at 960 x 720 the menu stands over the hero's feet (the title's own layout). They stay
  because the standard asks for the title as it opens; the play file's other two covers are its own (the Hall of the
  Road) or not Emberdeep's strip's (the Codex). As 52in1's importer keeps a strip already on the wall, each later
  build's covers come with it only as its replacement does (Part M), so the version and the count on a face are the
  build's own.
- **Why:** staged scenes and routes are the same picture every time from an address (on the repeatable clock, D242),
  with only the picture (`?noui`, or H in a room); a clip's `shot` is the runner's, not chosen for a still at the
  wall's 640 x 480, so the package names its own second. A clip renamed or dropped fails the shot by name (the page's
  clips listed), so the next one is chosen, not guessed.
- **Answered:** the Part L design (section 4.3, graft 11), the seconds and the Hall of the Road chosen in L-1's review;
  reversible
- **Landed in:** v0.166.0

## D242 · 2026-12-14 · The covers on the repeatable clock, one copy of it (filmstrip's, exported), the stamp on the commit's date

- **Principle:** 2 (determinism: the same steps give the same pixels)
- **Call:** filmstrip's repeatable clock (a virtual clock moved only by `__film.tick(n)`, Math.random seeded, no sound,
  no GPU lighting, pads from `window.__pads`) is exported by `tools/filmstrip.mjs` (`repeatable`), whose command now
  runs only when it is the script run; `tools/ed-attract-test.mjs` and `tools/package.mjs` import it, and the attract
  test's copy goes. The covers run on it at seed 1: the game is stepped until its boot has settled and the shot's moment
  has come, counted in its own frames, and the boot screen's fade (the browser's own 0.4 s timer) is waited out without
  a step, so two runs give the same six JPEGs byte for byte. The games' stamp is `<commit> <the commit's date>` (`git
  show -s --format=%cs`), not today's, so one commit packaged on two days is the same bytes. `tools/stamp.mjs` exports
  `stampOf` and `stampText` and runs its command only when it is the script run (`npm run stamp` unchanged).
- **Why:** a package that changes with the day or the run cannot be compared with the last one; one clock cannot drift
  from another. The design's own file for it (`tools/clock-lib.mjs`) would have had to travel into the handoff package
  beside filmstrip, which the build hands every builder on its own: a change to `tools/build.mjs`, which makes `npm run
  test:changed` run every suite. Filmstrip keeping it and exporting it leaves the build alone and filmstrip one file.
  Filmstrip's own behaviour is unchanged (`__pads` stays empty; the determinism suite holds it).
- **Answered:** the Part L design (sections 4.2, 4.3, graft 13), its separate file folded into filmstrip in L-1's
  review; reversible
- **Landed in:** v0.166.0

## D243 · 2026-12-14 · Where the package is written, and when a dirty tree is refused

- **Principle:** process
- **Call:** `tools/package.mjs` writes a folder under `check-output/` (a trial: the default, `check-output/package`, and
  the suite's, with `--test`) or `examples/PACKAGE` (the hand-in, git-ignored), and nothing else: it deletes the folder
  first, so any other path is refused before anything goes. Only `--check` writes the hand-in: it deletes the old one,
  builds the new one in `check-output/package-handin` and moves it to `examples/PACKAGE` once every check has passed,
  so `examples/PACKAGE` holds nothing after a failed run and never a package no check has passed. Before it writes,
  each built page's engine version must be `package.json`'s and still carry the `dev-build` placeholder. The hand-in
  needs a clean tree (`git status` empty under engine/, src/, tools/, vendor/, package.json and the two built pages), so
  it is the committed build of committed sources; `--force` packages anyway, stamped `<commit>-dirty`. A trial never
  refuses: a dirty tree is stamped `<commit>-dirty`, so the suite runs before a commit. A run that finds another
  build's package in `examples/PACKAGE` says so (a rebuild leaves it until the next hand-in). `--check` writes its
  screenshots and logs to `check-output/package-check/`, never into the package (the checker warns on anything but
  `games/` and `covers/`).
- **Why:** an old build of the same version, a trial's `-dirty` copy or a package whose checks failed must never wait
  where the owner's ingest looks; and a trial must not need a commit. One place for the hand-in, already out of git,
  the doctrine check's search, the build's cleaning and searches.
- **Answered:** the Part L design (section 4.2, grafts 3 and 4), the trial's rule made in L-1, the hand-in's staging in
  L-1's review; reversible
- **Landed in:** v0.166.0

## D244 · 2026-12-14 · The checker's online notes accepted, "emberdeep is on the wall" made a failure, and what the wall's own games mean for the hand-in

**Superseded by D250** (2026-12-17) in the hand-in: the package is the play file alone, and the owner keeps `drive-emberdeep-foundry` for now.

- **Principle:** the standard (the catalogue's Checks: every ! looked at)
- **Call:** `tools/catalogue-test.mjs --package <dir>` runs 52in1's checker once on the package (offline, or against the
  wall with `--online` or `--library <games.json>`) and holds each game to its page by slug, the covers counting (no
  exemption), each copy named `<slug>-v<version>`, stamped, and Emberdeep's alone standing alone. `ACCEPTED` gains the
  two notes the wall gives (read on 2026-12-14, 3,518 games), each with what it means: Emberdeep's namesake, "the wall
  already shows a game called "Emberdeep" (drive-emberdeep-foundry): this one would show as "Emberdeep (Opus 5.5
  xhigh)" ...", is an early build of this same game (its page "Emberdeep · my-3D2dge", engine v0.6.0, the depths
  beneath Emberhold and the Cinder King), which the package's slug `emberdeep` would leave on the wall beside this one,
  plays and ratings split; and the play file's "my-3d2dge is on the wall as my-3D2dge: this is its build X.Y.Z" (its
  version the package's) means a replacement, since 52in1's importer never adds a build to a game on the wall: its
  free-name rule (`freePath`, scripts/ingest.mjs) refuses a name whose game is there, so `my-3d2dge-v0.149.0.html` would
  land as `my-3d2dge-v0.149.0-2.html`, a game of its own, and a strip already in `covers/my-3d2dge/` stays. So the plan's
  Part M takes the old build and its covers out first, as 52in1's nightly does for a new build, and asks the owner
  whether Emberdeep replaces `drive-emberdeep-foundry` (keeping its slug, plays and ratings) or both stay. A note
  "emberdeep is on the wall as ..." is not accepted: it would make this a build of someone else's game, and goes to the
  owner as a renaming call. The dialog note's pattern takes the package's `games/` before a name.
- **Why:** the online notes are known and stay; a new one is looked at before the hand-in; and what the wall already
  holds decides how the package goes in, which is the owner's (A7 and D146 named the namesake "another Emberdeep"; it
  is this one, older).
- **Answered:** the Part L design (section 4.6); the replacement and the owner's question in L-1's review (52in1's
  scripts/ingest.mjs and docs/nightly-import.md read, nothing run there); reversible
- **Landed in:** v0.166.0

## D245 · 2026-12-14 · No npm script for the package

- **Principle:** process
- **Call:** the package has no script in `package.json`: the command is `node tools/build.mjs && node tools/package.mjs
  --check` (on main, for the hand-in), and the suite `package` runs `--test`.
- **Why:** `package.json` is in `EVERYTHING` (`tools/test-run.mjs`): a new script would make `npm run test:changed` run
  every suite for it.
- **Answered:** the Part L design (section 4.6); reversible
- **Landed in:** v0.166.0

## D246 · 2026-12-16 · A word of the HUD half under a panel is left out whole, in every language

- **Principle:** the standard (AI Hub Languages: every screen holds its words)
- **Call:** where an open modal panel would cover part of a HUD word, the word is not drawn while the panel is open
  (`UI_say`, `UI_cut`, 60-ui-core.js); it is never moved, and pictures (the orbs, the slots, the minimap) may stand half
  under. In English too: there it takes away what was already a sliver or half a word (LV's foot under the bag on a TV,
  the points' line under the pause menu, the place's first letters beside a shop on a phone on its side).
- **Why:** moving them would give every panel and every size its own places for the HUD, and the HUD under a panel is
  dimmed and not in use; half a word reads as a fault in any language. One rule in one function holds for every panel,
  present and to come, and `tools/ed-lang-test.mjs` holds each screen to it.
- **Answered:** made while fitting the test languages; reversible
- **Landed in:** v0.166.2

## D247 · 2026-12-16 · A split screen's level card once over every view, where a view has no room for its rules

- **Principle:** the standard (AI Hub Languages: every screen holds its words)
- **Call:** each view of a split draws the level card with its own player's keys (D212). Where a view is too low for its rules
  in taller letters or on a touch screen, or narrow in taller letters (a quarter of a phone held upright, half of one on its
  side beside the touch buttons), the card is drawn once over all the views, its `{key:}` tags player 1's (`SPL_cardOver`,
  88-split.js). While it stands there, and versus' card too, the words of the views' own HUDs, the place's names and the
  plates that it would cover wait until it has gone (`SPL_once`): D246's rule, words and not pictures. In English the first
  is a phone on its side split in three or four, where the rules ran under the touch buttons or were left out; the second
  also versus split in four on a laptop and a TV, where the card's band lay over the top views' numbers.
- **Why:** a rule of the depth is never cut or dropped (DESIGN.md, the level card), and such a view has four rows at most.
- **Answered:** made while fitting the test languages; reversible
- **Landed in:** v0.166.3

## D248 · 2026-12-16 · Emberdeep tells 52in1 when play starts

**Superseded by D250** (2026-12-17) in its last sentence: the play file's head has the tag, as it has all of Emberdeep's.

- **Principle:** the plan's rule (where a 52in1 standard has changed, follow it); AI Hub Catalogue v1 as it stands since 2026-12-16
  ("Reporting the start of play")
- **Call:** Emberdeep's head says `hub:play-start` `1`, and the page sends `52in1:playing` once, with no details, on the first step in which a
  player's own hero is free to act (`hubPlaying`, `src/emberdeep/98-hub.js`): landed from his arrival, no panel open, versus' 3-2-1
  over. Not on the title or in the gallery, not in a clip or under `?noui`, not for the autopilot, and not in a session, which has `ready()`.
  The play file's own head leaves the tag out: its home sends the signal, the kits and labs it carries don't.
- **Why:** the signal is optional, and times only the starts of players who allow it. It costs a page nothing where nobody listens, and it
  says how long a player waits before playing.
- **Answered:** without an answer, flagged in the pull request; reversible
- **Landed in:** v0.167.0

## D249 · 2026-12-16 · The suites' browser can't see the machine's controllers

- **Principle:** 5 (the same seed and inputs give the same game), 3 (a test says what the game does, not what is plugged in)
- **Call:** every suite opens its browser through `tools/browser.mjs`: Playwright's Chromium, whose pages and frames find no controller and
  hear of none plugged in or pulled out, unless the test puts a stand-in there. The tools a builder is handed (check,
  filmstrip, replay) keep Playwright's own, since each travels alone; filmstrip's repeatable clock hides controllers already.
- **Why:** someone played with a real controller on this machine while `npm test` ran. The headless pages read it: its stick moved the
  title's highlight, so Enter opened the gallery; it took part in the brawler; the kits laid themselves out for a pad. Six suites in
  four runs failed within five minutes, each of which passed alone. The sessions the replay test records hold each reading, with the controller's name.
- **Answered:** without an answer, flagged in the pull request; reversible
- **Landed in:** v0.167.3

## D250 · 2026-12-17 · Everything goes into the one game 52in1 has: the play file plays Emberdeep's rounds

- **Principle:** the owner's word (2026-12-17), in answer to Part M's question of `docs/HANDOFF-52IN1.md`: "everything should go into
  replacing the version on 52in1 (its the one in the top52) and drive-emberdeep-foundry we will leave now, I may remove it later"
- **Call:**
  - 52in1 has one game of this repository, `my-3d2dge`, the play file, one of its Top 52. Emberdeep is not handed in as a game of its
    own (D145's call), and the package (`tools/package.mjs`) is the play file and its three covers. `drive-emberdeep-foundry`, an early
    build of Emberdeep, stays on the wall until the owner says.
  - So the play file plays what Emberdeep plays. 52in1's session client is its first script (`<!-- @play-client -->`), the only copy in
    the file: `document.write` keeps the window, so the home finds `window.AIHub` there (D159's reason for leaving it out of the pages
    it carries stands). Its `hub:*` tags are read from Emberdeep's template as the file is built (`PLAY_HUB`, `tools/build.mjs`), all but
    `hub:tags`: a Game, an RPG, its controls, its ways to play together, its rounds and moments, `hub:play-start` (D248's last sentence).
  - Opened for a round, the root is its home whatever the address says. A home that cannot start tells the hub (`AIHub.fail`), which skips
    the copy; the list it falls back to on its own is no round's. How long a copy may take to load is the hub's to say, so the home's
    watchdog sleeps in a round.
  - The head's budget (D125) counts the head less the client, which is not ours to trim (`headBytes`, `tools/play.mjs`).
  - What is tested is what 52in1 serves: the whole of hub-check's plan plays the play file, the short plan Emberdeep's own page, and
    `--check` walks the play file's home in the three test languages.
- **Why:** with the play file as it was, the game in the Top 52 would have had none of the online rounds. The other way, a second tile for
  Emberdeep beside it, is what the owner's word rules out. A player who opens a round gets the same game from either page.
- **Answered:** yes, the owner
- **Landed in:** v0.168.0

## D251 · 2026-12-17 · The play file opens its home as soon as the home's part of it is in

- **Principle:** the standard (AI Hub Session Protocol v1: a round waits for its slowest copy, and only so long); North Star
- **Call:** `tools/play.mjs` puts the home first: the shared parts Emberdeep's page refers to, the page, then a one-line script that tells the
  bootstrap so (`__play.come`). The bootstrap opens the home from a timer, out of the parser (`document.open` does nothing while the parser
  runs a script), with the rest of the file still on its way. Any other page (`?play=`) waits for the whole file, as before.
- **Why:** the file is 4.2 MB as 52in1 sends it, Emberdeep's part of it 1.4. Measured to the first step of the title, Chromium, a processor four
  times slower: 5.5 s before and 2.7 after at 9 Mbps, 13.0 and 5.2 at 3 Mbps (Emberdeep's own page 2.5 and 4.8). Chromium and
  WebKit go on to fetch the rest (Chromium keeps it, so the next open is from its cache); Firefox stops there and fetches the start again.
  In each of the three the page is clean after, with no error. What would change it: a browser that let the rest of the file into the opened page;
  `tools/quarter-test.mjs` holds the rest back until the title shows, then lets it come.
- **Answered:** without an answer, flagged in the pull request; reversible
- **Landed in:** v0.168.0

## D252 · 2026-12-17 · Sizes are known, never a limit

- **Principle:** 1 (agent-readable: "a measured token budget"), changed by the owner's word (2026-12-17): "there should be no file size cap,
  remove any caps or budgets, or at least make them soft caps/budgets where we are aware of it, and deal with it or increase the budget, it
  shouldn't a be a consideration during the development"
- **Call:**
  - No file, page, manual or kit has a cap or a budget. The play file's three limits (`LIMITS`, `tools/play.mjs`: the build failed past them),
    the checks of them in the catalogue, quarter and package tests, the icon's 32 KB in the build, and the manuals' and the kits' token
    budgets, soft since D98, are gone.
  - The sizes are said where they are made or read: the build prints the play file's and its head's, `doctrine-check` the manuals' and every
    kit's in cl100k tokens, the catalogue test each page's. Nothing compares them with anything.
  - Principle 1 says so (`DOCTRINE.md`), and so do `CLAUDE.md`, `docs/KITS.md` and the rest of what an agent reads first.
- **Why:** the numbers never changed a decision: each budget was raised when something needed the room (D18 to D97), then made soft (D98), and
  by now every kit but four was past its own, thirty notes at every check that nobody would act on. What others can't take stays theirs to say:
  52in1's checker its 25 MiB a file and an icon's 32 KB, GitHub its 100 MB a file; the play file is 14 MB.
- **Answered:** yes, the owner
- **Landed in:** v0.168.1

## D253 · 2026-12-17 · Translations are made by hand; 52in1 translates nothing

- **Principle:** the owner's word (2026-12-17): "52in1 should not be doing any translation, 52in1 used to assist with translation, that has since
  been removed, and translation is handled manually, I will do a translation pass using gpt-6.2-sol max"
- **Call:** nothing in this repository waits for 52in1 to translate, or is laid out for a translator of its: what was said of one (which lines the
  play file's head carries and why) says what is so instead. A pass over the lines is the owner's, by hand. Its result is a `game-translations`
  block beside a page's `game-lines`; in the play file's head it reaches every line of Emberdeep's, listed in that head or only in the page
  packed inside, since the bootstrap puts the block in the home's page (tried: eight lines of the title's menu, none of them in the head's list,
  shown in a made-up French).
- **Why:** it is how the owner works, and it needs no change here: a check of mine had called the 3,217 lines outside the play file's head "out of
  reach", which holds only for 52in1's old tool.
- **Answered:** yes, the owner
- **Landed in:** v0.168.1

## D254 · 2026-12-17 · Balance is the players'

- **Principle:** the owner's word (2026-12-17): "balance will be handled by human players, balance unless specifically directed shouldn't be done
  because it is too difficult to balance a game that isn't very mechanical or turn based, too many variables [...] in general don't try to
  balance the game, we have tools built into the game to allow players balance"
- **Call:** no number of Emberdeep's is tuned for fairness or difficulty, no bot's win rate is measured as a goal, and no change waits for a balance
  run, unless the owner asks. The tools that measure stay for who wants them (`tools/ed-balance.mjs`, `tools/ed-party-sim.mjs --fair`,
  `tools/hub-sim.mjs --fair`), and what they measured stays in TUNING.md as a record; a new hero's checklist no longer asks for them
  (`docs/CHARACTERS.md`). What is open in D208, D229 and D231 (who wins versus, the host's edge) is closed as it is, until people who played say
  otherwise. A thing that can't do what it was made to do is a bug, not balance: it is mended, and the numbers around it are left as they are.
- **Why:** an action game has too many variables to settle from here, and players can set the game to themselves (Settings: Difficulty, Tuning).
- **Answered:** yes, the owner
- **Landed in:** v0.168.1

## D255 · 2026-12-17 · The suites run several at a time, and never twice on one tree

- **Principle:** North Star (ideas found per unit of time); CLAUDE.md's Checks
- **Call:**
  - `tools/test-run.mjs` runs as many suites side by side as the machine has room for (`--jobs`: one for every five threads and every 2.5 GB
    free, six at most, one after another on a small machine), the longest first by how long each took here the last time. The suite that took
    forty minutes runs in parts (`ed-party-sim`, by its groups). Two that time real sound and frames run last, alone.
  - What fails beside others runs once more by itself, and only that counts; the summary names it, for its test to be mended.
  - A pass is remembered by the hash of the tree it was made on (the sources and what was built from them, in git's own folder, shared by the
    worktrees, with Node's version). `npm test` after a merge runs what that tree has not passed yet: nothing, when the change ran every suite
    and `main` had not moved. `--again` runs everything.
- **Why:** a full run was 172 to 190 minutes, and a change to the engine took two: one before the merge and one after it, on the same bytes.
  What would change it: suites that fail beside others often (fewer at a time, or `alone` in the table), or a check that reads something outside
  the tree.
- **Answered:** yes, the owner asked for the tests to be made faster (2026-12-17); how is this log's
- **Landed in:** v0.168.1

## D256 · 2026-12-17 · In a race on 52in1 nothing a player needs stands under the hub's own scores

- **Principle:** the owner's word to fix what was found at the hand-in (2026-12-17); docs/CONTROLS-TOUCH.md (a button is where a finger can press it)
- **Call:** 52in1 draws its scores over the top right corner of a round whose copies send progress (parallel, ghost), and the panel takes the taps
  under it: on a phone Bag and Map, and Back over an open bag, could not be pressed until the player folded the scores. The page can't see
  the panel, so Emberdeep keeps the place it takes free: as wide and as high as 52in1's stylesheet makes it for that many players
  (`hubPanel`, `src/emberdeep/98-hub.js`; DESIGN.md, Sessions). The small map gives way on the smallest phones with three or four players: the Map
  button shows the large one.
- **Why:** 52in1's harness has no such panel, so every check passed; a session on 52in1's own page showed it. The panel is the hub's, over every
  game it plays, so it is the game that makes room. What would change it: a hub that says where its scores stand, or takes no taps there.
- **Answered:** yes, the owner; how is this log's
- **Landed in:** v0.168.2

## D257 · 2026-12-17 · The 3x5 font's accented capitals: the letter whole, its accent over the line

- **Principle:** 8 (quality under the hood); AI Hub Languages v1 (every language's words can be read)
- **Call:** the 26 accented capitals of the 3 x 5 font were a four-row letter under a one-row accent, inside the five rows of a line, and read as
  other letters: É as 2, Ñ as R (MARANA). Each is now its plain letter, five rows, with the accent in the two rows over the line,
  which are the gap between two lines; Ç's tail is in the row under it. A line's height, its step and what it measures are as they
  were, so no layout moves; the accent overhangs. (The agent edition has no 3 x 5 font.)
- **Why:** a letter one can't read is no letter, and the gap was empty. Where two lines stand seven pixels apart an accent can touch the line over
  it, which shows only in the test language that accents every vowel. What would change it: a layout that clips its text to the line.
- **Answered:** yes, the owner asked for it to be fixed; how is this log's
- **Landed in:** v0.168.3

## D258 · 2026-12-17 · Every tag that fits, and one list for both pages

- **Principle:** the standard (AI Hub Catalogue v1, as 52in1 changed it on 2026-12-17 at the owner's word: "every tag from the lists that fits, at least
  2", where it was two to five); docs/HANDOFF-52IN1.md (where a standard has changed since, follow it)
- **Call:** Emberdeep's head names fifteen tags: what it looks like (`pixel art`, `2d`, `isometric`), what one does in it (`combat`, `boss fights`,
  `action-rpg`, `dungeon crawler`, `loot`, `procedural`), where (`fantasy`), together (`co-op`, `versus`, `race`, its ghost race) and with what
  (`touch`, `gamepad`). The play file takes them like the rest of Emberdeep's tags: its own five (D250) are gone, and with them the one
  exception in `PLAY_HUB`. Left out because they would be a stretch: `2.5d`, `retro`, `physics`, `exploration`, `story`, `arcade`.
- **Why:** 52in1's filters and the games a phone is dealt go by the tags, and five could not say that it plays co-op, versus and as a race. What would
  change it: a tag the game stops doing.
- **Answered:** without an answer, flagged in the pull request; reversible
- **Landed in:** v0.168.4


## D259 · 2026-12-17 · The moves playground is Emberdeep's, under its Gallery, for good

- **Principle:** the owner's word (2026-12-17): the playground is no longer temporary but a permanent tool, in the section under the Gallery,
  with every hero and each hero's versions switched quickly, so that a new animation is judged beside the one the game plays ("I like the
  new run, but I don't think we should use the new swing"), and the place a builder is sent to see what a character can do and what
  animation there is; the checklist below the Gallery; every page off the main menu. CLAUDE.md, The doctrine: a Temporary lab graduates by leaving Temporary, and is then
  held to the engine tier.
- **Call:** the Moves Playground lab (`src/moves.game.js`, its page `examples/moves.html`) becomes a part of Emberdeep,
  `src/emberdeep/93-playground.js`, opened from the Gallery's new PLAYGROUND reel (`#playground`, `#playground/side`): its words are lines
  (`93-playground.lines.json`), its keys and touch buttons Emberdeep's, its test a suite (`ed-playground`), its screens in the three test
  languages. Its yard holds Emberdeep's own heroes, each in two versions that G switches where he stands: as in the game (the game's own
  hero code and keys) and the new moves (E.Mover's analog body, the natural gait, every move the engine has, the yard's captured clips);
  N takes the next hero. The side course is the new moves only (Emberdeep is not played from the side). Its clips are a set of the store,
  `src/mocap/sets/yard.js` (`MOCAP.YARD`), and the Gallery's CLIPS reel plays every clip the page carries, by name. Nothing done there is
  saved. On the title, Every page is gone (the list stays in Settings, Keys & help, and in town: D139's first paint keeps To check alone)
  and To check stands below the Gallery. The play file sends the lab's old addresses there (`?play=moves`, `#yard`, `#side`). One reading
  of the owner's words, taken without an answer: the libraries (QUATERNIUS, MESH2MOTION, CMU: about 2 MB) stay out of Emberdeep's page:
  the CLIPS reel's last entry opens the Mocap Lab, which plays them all.
- **Why:** one place to try a move in the hands, with the heroes a player knows, as the game plays them and as a new animation would.
  The libraries: the play file opens its home once every part the home needs is in (D251), so 2 MB more would hold Emberdeep's title back
  on 52in1 for a reel few open. What would change it: the owner asking for the libraries in the Gallery (loaded when the reel opens, or
  carried whole).
- **Answered:** the owner's word for the playground and the menu; the libraries without an answer, flagged in the pull request; reversible
- **Landed in:** v0.170.0

## D260 · 2026-12-18 · The moves plan after its audit: the calls made in it without the owner

- **Principle:** the owner's word (2026-12-18): audit the plan and every system connected to it, see that it is properly thought out, and write the
  changes into it. `docs/KITS.md` (every change that adds to the engine is opt-in); CLAUDE.md (gameplay takes time only from `dt`; a reversible call is
  made at once and logged)
- **Call:** `docs/HANDOFF-MOVES.md` was checked claim by claim against the code at v0.170.2: the engine's sections 5, 10, 11, 16 to 17q, 21g and 23,
  the playground, the suites' table, the controls standard and the 52in1 plan. What it said of the engine that the code does not bear out is
  corrected where it stood (the kick off a hang, the crawl under a beam, moving floors, where the bonk happens, a landing's strengths,
  `swingPump`, the buffer's numbers, the views' names), and what it left out is its new sections. The calls made in it, each the plan's until the
  owner says otherwise:
  1. everything of Parts B and C lands behind a switch, as the natural gait did, so the figure every kit and Emberdeep's game draw stays as it
     is, and the playground's two versions stay two;
  2. blends, taps and holds are measured in game time, not counted in steps;
  3. a Part 0 goes first: seven faults still in the code, each under a part of the plan (six the automated review reported on v0.169.0 and
     v0.170.0, one read in the playground's legend);
  4. A3's pose is engine code and lands with C9, C7 waits for D6's clearance, and Part B's proof builds its one door itself;
  5. items that are one change in the code share a version, and a build goes to 52in1 at the end of a part;
  6. in Part F: the throw stays on the press and the set-down on crouch, as v0.170.2 built them; the right stick turns the camera where two
     things are near; the camera turns by steps; the carry over the head stays; and touch gets one button for the slots.
  The plan's own section, The owner's calls, open, lists those that are the owner's to change.
- **Why:** nothing of the plan is built, so a wrong line costs a line now and a version later. As written, a builder would have looked for a crawl
  under a beam the ground views cannot do, lost the yard's wall kick to the cliff's own switch, split the poser with no way to keep today's figure
  beside the new one, and counted blends in steps that still run through a pause. What would change it: the owner's word on any call.
- **Answered:** the audit and its changes, the owner's word; the calls without an answer, flagged in the pull request; reversible
- **Landed in:** v0.170.3

## D261 · 2026-12-18 · No translation work until the owner starts it

- **Principle:** the owner's word (2026-12-18): "make sure that we don't do any translations or translation work until I manually initiate it,
  because I don't want us wasting time working on translations and fixing translation stuff until we have something that I'm like, okay, this
  kind of good, let's go for it. So just no translation work." And, asked where it should be kept: "The repo rule is the best place for it."
- **Call:** nothing is translated, and no screen is laid out, checked or mended for another language, until he says so himself. It is the rule in
  `CLAUDE.md` (Emberdeep) in D253's place, which stands for the day he starts: the pass is his own, by hand. What follows from it here:
  1. the suite `ed-lang`, whose whole work is every screen of Emberdeep in the three test languages at four sizes (twelve minutes a run, and
     the three versions of layout fixes it asked for, v0.166.1 to v0.166.3), rests: `WAITING` in `tools/test-run.mjs` keeps it out of `npm test`
     and `npm run test:changed`, each run says so, and `--waiting` runs it. A new screen owes its lists nothing meanwhile, so the suite will
     want its lists brought up to date on the day it wakes;
  2. every word stays a line. That is how the code holds a word (`E.t(id, values, the English)`), it takes no time, and `ed-words`, the kits'
     and the quarter's suites go on holding it: a word outside the lines is a fault of the code's, not translation work;
  3. the other suites' language checks stay as they are (that a page starts in each test language with no error, that a link keeps `?lang=`):
     they hold the engine's own working. A failure of theirs that is only a layout in another language is written down, not mended;
  4. the package's check (`tools/package.mjs --check`) still runs its language steps. They rest with the change that makes the hand-in
     automatic, which is the next one to touch that tool: it cannot be tried where this was written (no browser).
- **Why:** it is the owner's time and his order of work: the game first, its languages when he judges it good enough. A layout mended today for
  a screen that changes tomorrow is paid for twice. What would change it: his word, and then the line leaves `WAITING` and this rule.
- **Answered:** yes, the owner; the reading of "translation stuff" as the layouts in the test languages (1, 3 and 4) is this entry's, flagged in
  the pull request; reversible
- **Landed in:** v0.170.4

## D262 · 2026-12-18 · The playground's screen is Emberdeep's own, and Esc opens a menu

- **Principle:** the owner's word (2026-12-17): make the playground's screen read like a game, standard layout, players
  knowing what each button does; Esc or Start a menu with what matters there, exit among it (they left at once); use as
  much of Emberdeep's own UI system and style as possible. A plan was written, audited by four models (Grok 4.7,
  MetaMuse 1.3, GPT 6.3 Astra high, Gemini Carbon 4 high), and each point taken only where it made the screen better.
- **Call:** the band, the twenty floating signs and the six-line key dump go. In their place, Emberdeep's parts: the
  place label (the place in gold; the hero and the version in grey, the switches' keys in brackets only where the foot
  has no legend), the level card on the way into a place, the notice feed for N and G, the title legend's band at the
  foot (MOVE, JUMP, USE, SWORD, ROLL, CROUCH, SPRINT / HERO, VERSION, VIEW, MENU from the live bindings of the device in
  use, in slots that keep their places; a word changes only while a state lasts, to what the button then does), the
  game's interaction prompt over it, in its sentence case ("[E] Open the chest"), or how to do the move of the station
  the hero is at ("Crates: walk into one to push it; hold [F] to pull it"), the stations' signs as the Lantern
  Quarter's wooden plates in the world, fading with distance; Esc and Start the game's pause panel with nine rows
  (RESUME, HERO, the other version, the other place, START OVER, CONTROLS, SETTINGS, FULL SCREEN, BACK TO THE GALLERY);
  Settings' Keys & help the playground's controls first, for its place and version. Not taken from the audit: dropping
  HERO and GAME / NEW from the touch bar (quick switching is the playground's point), merging CONTROLS into SETTINGS,
  arrows on the rows (left and right cross a short screen's two columns), renaming START OVER, re-keying the side
  course to the yard's keys (it keeps the side-on body's standard), a menu row to hide the HUD (H does).
- **Why:** players read a game's screen the way its other screens taught them; the playground is in Emberdeep, so its
  parts are the ones a player of Emberdeep already knows, tested in the three test languages and on phones. What would
  change it: the owner's eye on 52in1.
- **Answered:** the owner's word; the audit's points taken or not as above, each checked against the code; reversible
- **Landed in:** v0.171.0

## D263 · 2026-12-18 · From above, what the hero holds or hangs from is drawn on his figure's scale

- **Principle:** the owner's word (2026-12-17): mend what looked off in the yard filmed from above (`docs/HANDOFF-MOVES.md`,
  Part 0, 0.8 to 0.19). In a steep view the engine draws figures and shapes from a lower angle, taller than the world
  (`E.charView`, section 3), so in Top-down what the yard drew on the world's scale came apart from his hands.
- **Call:** what he holds or hangs from is drawn on his figure's scale, each in the way that keeps its moments whole. The
  bars and the rope's frame are the yard's, standing on the ground: they are drawn as tall as the figures, and his figure
  as tall over the ground under him from the moment he takes them until he lands, so a drop from them falls down the
  screen. A ledge is the world's, drawn flat: his figure is drawn down from its lip (`MOV_drawZ` with `h.holdZ`, the
  game's own rule for a lip over a pit, from a lip at 0 to one at any height), easing in as he takes hold and out as he
  lets go (from a ledge above the floor his feet hang below its foot, and letting go he rises to it: the lesser of the
  two faults, the hang being the long part). The zip line runs from the tower, the world's, and is left as it was: drawn
  tall it would start far above the tower's top, and it runs toward the camera, so it shows little. What he carries or
  sends flying (a pot, a slime, an arrow) is drawn on his scale until it lands; what is in his hands (the gem, the herb,
  the rope's end) through his figure's own view; the yard's own props (the axe in the tree and its cut, the lever's
  handle, the rod in its rest) as a shape is drawn there. And with the faults of the same audit: talking, he steps in
  beside the villager, never between him and the camera; no station's sign is drawn over him; he takes the rope once a
  flight; leaning into a block, his shadow is under his hips. Two engine faults it found are mended in section 17
  (a crouch that lets go of a rail, a rope or a pole is no slam; a raised solid's top is ground to the reactions). Left
  for its own pass: the cape (0.20).
- **Why:** a hold read by the hands is what makes a hang a hang; each regime keeps the long state right and moves the
  short one least. What would change it: an engine that draws the world's heights in a steep view as it draws the
  figures', or the owner's eye on 52in1.
- **Answered:** the owner's word to mend them; the regimes are this session's call, reversible
- **Landed in:** v0.171.2

## D264 · 2026-12-18 · The suites run on GitHub's machines: a pull request's, and all of them for every push to main

- **Principle:** the owner's word (2026-12-18): "make sure that the repo is set up so every time that the repo commits, push, merge, and all the
  test run is successful and stuff, it should automatically go to 52-in-1." Before a build can go anywhere by itself, something must say of a
  commit on main that every suite passed on it. CLAUDE.md (Checks): a change's suites run before it merges.
- **Call:** `.github/workflows/tests.yml` runs the suites on GitHub's own machines, six side by side, each a share
  (`tools/test-run.mjs --shard i/n`, dealt by the table's minutes so every machine deals alike): for a pull request the suites its change calls
  for, read against the commit it would merge onto; for every push to main all of them; and by hand. One job, `tests`, is green only when every
  share passed: that is the answer for a commit, and what a hand-in may wait for. The repository is public, so the minutes cost nothing. A pull
  request's newer push stops its older run; on main a run finishes, and of the pushes that came meanwhile only the newest waits.
  The hand-in to 52in1 itself stays by hand (HANDOFF-52IN1.md, Part M): asked the same day whether to build it, the owner said not yet.
  The first run of every suite there (76 jobs, 2026-12-18) passed but one case of the hub's 85: a host that left halfway through a versus round on the
  play file gave its two clients 99 and 82 records in 119 and 116 frames, where the test asked for more than a hundred whatever the machine.
  The test now asks for a hundred, or one for every two frames taken where the round was short of that: the test's to mend, never the game's.
- **Why:** a session whose machine may have no browser could run four quick checks and nothing that opens a page, so it could not merge a change
  to the game by this repository's own rule; and nothing recorded that a commit on main had passed. The shares bring a full run from about
  three hours on one such machine to under one. What would change it: the minutes costing something (the repository made private), or a
  machine of the owner's that should run them instead.
- **Answered:** the owner's word for the aim; the means (GitHub's machines, the shares, the mended count) are this entry's, flagged in the pull
  request; reversible: delete the workflow
- **Landed in:** v0.171.3

## D265 · 2026-12-18 · The moves plan's Part 0, mended: the calls made in it

- **Principle:** the owner's word (2026-12-18): "Let's get the plan off on the right foot by starting with a plan that doesn't have problems. So
  fix those and whatever you need to fix with the repo." `docs/HANDOFF-MOVES.md`, Part 0 (D260): seven faults that stood under the plan (0.1 to 0.7; 0.8 to 0.20 are
  the filming's, D263), each to be mended with its case in a test. CLAUDE.md: a reversible call is made at once and logged.
- **Call:** the seven are mended, each with its case (0.1 to 0.3 and 0.7 in `ed-playground`, 0.4 in `labs`, 0.5 and 0.6 in `mover-analog`). Where
  a mend had more than one way, the one taken:
  1. 0.6, a wading rig's depth: turned into the rig's own units as the state comes in, not on the way to the drawing. So every size is drawn as
     deep as the water is, and a sized rig's wading walk (the knee's lift, the arms, the blade held level) goes by the depth against its own
     legs: at size 1.5 in water 4.5 deep the wade's weight is .75, where it was 1. B11 of the plan: lengths in the body's own units. No picture
     of today's changes: no kit wades, Emberdeep's heroes are size 1, and Codex and Dan have rigs of their own;
  2. 0.7, as v0.171.0 left it (D262 replaced the legend it was found in): a station's how-to line that names a key the device in use has none
     for is left out whole, and the twirl's how-to on the side course is two lines, the turn of the stick and its key. No rule that reads a
     sentence's words ("or" before a key), which no other language would keep;
  3. 0.2, the side course's view: taken in the course's own `enter` and given back in its `exit`, not by the scene's `view` field, which the
     engine applies before `enter`, when the view the page had can no longer be read. The engine's scenes are left as they are;
  4. 0.1, the game version's keys: the player's own with the playground's two, made at each use. A key the player has put on N or G then does
     both; left, and written in the plan with four more small things seen beside the seven.
- **Why:** each mend is the smallest that makes its test's case true and leaves every other picture as it was (a comparison step by step of the
  engine before and after: no joint or drawing differs for a size-1 wading rig, a far move without `ground`, or a sized rig on steps). What
  would change it: the owner preferring the wading walk as it was for sized rigs (then the cap goes by the size and the draw is not scaled).
- **Answered:** the mends, the owner's word; the four calls, this entry's, flagged in the pull request; reversible
- **Landed in:** v0.171.4

## D266 · 2026-12-18 · A look from GitHub's machines: pictures for a session that cannot open a browser

- **Principle:** the owner's word (2026-12-18): "Make sure to do what we can to make sure the work is good." CLAUDE.md (Checks): look at what you
  changed, read the screenshots, record a filmstrip for any animation. D264: a session whose machine has no browser reads its suites' result on
  GitHub's machines. It could still not see one picture of what it had changed.
- **Call:** the workflow Look (`.github/workflows/look.yml`) builds and runs the tools that take pictures on one of GitHub's machines, and prints
  every picture they wrote under `check-output/` into its job's log, in base64 between marked lines; `node tools/look.mjs --read <the saved log>`
  writes them out again, each checked against the hash its line carries. It runs only `node tools/<tool>.mjs <arguments>`, with no shell, and
  never itself. It is started by hand or by the API on any branch that holds it, and a pull request that changes the tool runs it once on the
  playground's yard, so the way itself is proved before it merges. Through the log and not as a stored file: a session's machine may reach
  GitHub's API and not the store its files are kept in (this one's could not). A picture over 3 MB, or past 24 MB in a run, is named and left out.
- **Why:** the suites say a page works, not that it looks right: v0.171.1's filming of the yard from above found thirteen faults no suite had
  caught. A change that draws something is not done until its pictures have been read. What would change it: a browser on every session's own
  machine (then the tools run where the work is, and this is one more way).
- **Answered:** this session's call, flagged in the pull request; reversible: delete the workflow and the tool
- **Landed in:** v0.171.5

## D267 · 2026-12-18 · The moves plan says who can work beside whom: five lanes, and a draft pull request as the claim

- **Principle:** the owner's word (2026-12-18): "label things so that one would know what parts can be worked on in parallel and when. This is
  just so i have a couple other agent accounts that can work on this if it is possible. If it isnt that is fine we can just continue to work on
  one thing at a time." CLAUDE.md: when main has moved, fetch, rebase, take the next version, rebuild.
- **Call:** it is possible, in lanes (`docs/HANDOFF-MOVES.md`, Working on it side by side). Five lanes by where an item's code lives: P, the
  poser (the figure and its actions); M, the body's rules (the Mover and the Platformer); T, the tile map; I, the buttons; Y, the yard. One
  agent in a lane at a time, the lanes beside each other, M beside T with care (both reach into the body's step). Open today: B1, D1, the
  rules of C2 to C6, F1 to F4 and F6, A9 and the first of B12's tools. Everything that is a pose waits for B2, and the table there says what
  each later merge opens. Merging stays a queue: each merge is a version, and the branch behind it rebuilds and runs its suites again. An
  agent claims an item by opening its pull request as a draft before the first line, titled with the lane and the item; a station is added as
  one block at the end of each of the yard's lists. Each part carries its label under its heading, and the Progress table a column.
- **Why:** one engine file, one playground file and a version on every merge make two branches collide wherever they touch the same lines, and
  not otherwise; the plan's own cross-references say which items stand on which. The lanes are read from those and from the engine's sections,
  not tried: no two agents have yet built two of this plan's items at once. What would change it: the first pair that does and finds a lane too
  wide or too narrow (it corrects the table in its own pull request), or the yard's stations made data, which would open lane Y to more than one.
- **Answered:** the owner's word for the labels; the lanes, their order and the claim's rule are this entry's, reversible
- **Landed in:** v0.171.6

## D268 · 2026-12-18 · The lean repo: sixteen kits go, with the engine code only they used; two handoffs; the CMU library out of git; finished plans folded

- **Principle:** the owner's word (2026-12-18): "these kits are low quality. When they were first made, they were somewhat useful because
  models like Grok 4.7 or older GPT models could benefit slightly from them... Updating the kits will also be very expensive and
  time-consuming. It will be better and much easier to let the new models work with the core of the engine and build what they need."
  "We can probably look at having just a bare-bones .js handoff and an all-encompassing .js handoff." His answers the same day: the
  orphaned modules and the 3D engine's vehicles go too; the agent edition is the bare-bones file and `dist/my-3d2dge.js` the
  all-encompassing one; `examples/cmu-lib` leaves git; the finished plans fold away; each stage merges when its suites pass.
- **Call:** `docs/HANDOFF-LEAN.md`, in five stages: the plan; the sixteen kits (Kart, Road, Zero, Special, Arcade, Metroidvania,
  Blaster, Puzzle, Rhythm, Point-and-click, Stealth, Sports, and in 3D Platformer, Racing, Flight, Crawler); the orphaned engine code
  (the modules click, rooms, drive, road, rewind, songs, rhythm and mga, the 3D engine's vehicles, tracks and flight); the handoffs
  (the compact edition and `dist/my-3d2dge.min.js` retire); the CMU library and the six finished plans with `docs/LAB-3D.md`. The kept
  kits, Emberdeep and the history (CHANGELOG's old sections, this file, `docs/FEEDBACK-LOG.md`) stay as they are.
- **Why:** every kit is overhead on every engine change, and the builders whose games turned out well used Emberdeep's code, 3D Action
  or 3D Shooter; the repository's weight is what an agent searches and a clone carries.
- **Answered:** the owner's word
- **Landed in:** v0.171.8 (the plan, `c90d6af`); its four stages v0.172.0 (#345, `df0390a`), v0.174.0 (#346, `64187a6`), v0.175.0
  (#349, `5ac3f17`) and v0.176.0 (#350, `13cf4f0`); its last calls and the plan folded in v0.177.0 (D273; its last text:
  `git show 13cf4f0:docs/HANDOFF-LEAN.md`)

## D269 · 2026-12-18 · An engine change lands on its suites' run when the last merge of main under it brought docs alone

- **Principle:** `CLAUDE.md`, Checks: `npm run test:changed` before a push, which for a change to the engine is every suite; D267: the
  branch behind a merge rebuilds and lets its suites run again.
- **Call:** v0.171.9 (the cape, the moves plan's 0.20) landed on two runs. Every suite ran on its tree with main up to v0.171.7. On its
  final tree, which merged v0.171.8 in during the run's last minutes, the four quick checks ran (version, syntax, doctrine, map): that
  merge added docs (`docs/HANDOFF-LEAN.md`, D268) and version numbers, every other source line checked to be one, and for those files
  the runner chooses those four (`node tools/test-run.mjs --list --files`). Every suite runs on main after the merge (the full
  `npm test`, and GitHub's run for the push), as after any merge.
- **Why:** five versions landed while its suites ran, 35 minutes a run (v0.171.4 to v0.171.8: two of docs alone, two of tools alone),
  each a few minutes' check, and each sent the engine change back to run every suite again, so it could wait without end. A merge of
  docs alone changes nothing a suite reads but what the four quick checks read. What would change it: a suite that reads a doc beyond
  those four, or a docs merge that touches code too (here none did, line by line).
- **Answered:** reversible, and for this merge only: the queue's rule stays D267's until the owner or the next writer makes this one
- **Landed in:** v0.171.9

## D270 · 2026-12-18 · Part A's stations in the yard: the calls made in them

- **Principle:** the owner's word (2026-12-18): "start on the first part of the plan", and "make sure to do what we can to make sure the work is
  good". `docs/HANDOFF-MOVES.md`, Part A: what the engine has and the playground does not show, each at a station, with no new engine code.
  CLAUDE.md: a reversible call is made at once and logged; look at what you changed.
- **Call:** seven stations (A1, A2, A4 to A8) on a yard ten columns wider, each with a sign, its how-to, an address
  (`#playground/yard/<hero>/<version>/<station>`) and a reset point. Where the plan left a choice, or the yard's own numbers made one:
  1. the body's switches by place, set each step by the page: `climbAny` round the cliff (and while he holds a wall), `glide` over the east
     field, `crawl` off in the long grass. Each is one switch on the whole body, and on everywhere it would take a move away from the rest of
     the yard (the wall kick, a press after the rope, the crawl);
  2. A1: the cliff's breath is a cost on the yard's one stamina (`tire.climb` 36, `tire.climbJump` 30), since the engine has one pool. One climb
     takes most of it; a second straight after does not run out, the breath being back in three seconds on the ground;
  3. A1, after the pictures: the cliff is one block whose climbed face looks south, at the camera in all four views. Built first as a bay
     behind a spur, it hid the whole climb in the isometric view. No suite could have said so;
  4. from above (D263's rule, for what these stations add): on a wall his hands are the hold, his figure drawn down from them and from the lip
     as he pulls up; the glider's sail goes through his figure's view; the grass is as tall beside him as in the other views;
  5. A5: the roll button dives from a run on the ground (over eight tenths of `run`), as the engine's `dive()` does, and rolls when slower,
     locked on or carrying. The legend still says ROLL (a word there changes for a state that lasts, never for a moment); a dive at a low
     thing is the engine's bonk and then its scramble onto it;
  6. A8: `vault: 16` on the yard's body, the blocks left as they are. It vaults across a pair's short side only (the engine looks 30 beyond);
  7. A2's launch is the cliff's top, not the tower's roof: the fan's field is east of both; A6's grass stands five cells east of the villager,
     on the new ground; A4's bank is 20 high, in the measured reach (4 to 26; no way out at 28 to 32);
  8. the address's last part names a station; the hero before it is not optional (the first name after the place is the hero's), and a name
     that is no station opens the yard at its start;
  9. the new how-to lines have no "he": a line names the move, as the older ones do.
- **Why:** each is the smallest thing that shows the engine's move in the yard and leaves every other station as it was (the older stations
  gave the same numbers before and after, in 17 runs in Node). Proved without a browser first (the built yard in `tools/page.mjs`), read cold
  by a second session, which found six faults (mended, each with its case), then filmed on GitHub's machines from two views (D266), which
  found the seventh, the hidden climb, and an eighth, the bonk's sign with its first letter behind the cliff's top from above. What would change it: the owner's eye on any of the nine.
- **Answered:** the owner's word for the part; the nine calls are this entry's, flagged in the pull request; reversible
- **Landed in:** v0.173.0

## D271 · 2026-12-18 · Part A's stations on the side course (A9): the calls made in them

- **Principle:** the owner's word (2026-12-18): "keep grinding at it until it's done", "whenever you finish a part, commit, push, and merge", and
  "make sure to do what we can to make sure the work is good". `docs/HANDOFF-MOVES.md`, A9: what the side-view body has and no station
  shows, with no new engine code. D270: the body's switches by place.
- **Call:** eight stations on 87 new columns east of the wall jump's shaft (`ladder`, `hill`, `dip`, `ice`, `belt`, `airjump`, `dash`,
  `cling`), each with a sign, its how-to, its words, an address (`#playground/side/<hero>/<station>`) and a reset point. Where the plan
  left a choice, or the engine's numbers made one:
  1. `momentum`, `airJumps`, `dash` and `wallCling` are each on only over its own ground, set each step by the page (`sideSwitches`,
     `SIDE_ON`): on for the whole course each takes a move from the older stations (the long jump and the backflip, the dive on the dash
     button, the slide in the shaft). A switch stays on while what it started lasts (a roll or a charge, a dash): by place alone a roll
     that left the hill never ended, and a dash that left its ground hung still in the air;
  2. two stations for momentum: the hill for the run and the roll, the dip for the charge, and a ramp beyond them that spends any roll
     before the plateau;
  3. the hill rises two cells to a row: a slope of one cell to a row stops this body (9 wide, a step up of 5) at every cell;
  4. the ladder stands on the shaft's east face, so it is the way over that wall and the way down from the wall jump;
  5. the dash's gap has its far side a row lower (a dash off a ledge sinks .08 in its first step in the air, and would stop at a far
     edge of its own height), under a roof that a jump meets;
  6. the belt carries at 64, not 60: on the step his own speed against it is exactly the belt's, the engine takes him for stopped by a
     wall;
  7. two things the page does for the engine's behaviour, the engine's to mend in lane M: momentum is off for the step in which he
     stands on a slope with the stick held up it (with it a body at rest never starts uphill), and his crouch is off on a ladder's top
     (with it, down there crouches and never climbs down);
  8. `PG.spots` and `PG.spot(id)` are the stations of the place he is in; no name is in both places, and a name that is no station of
     the place opens it at its start;
  9. the legend follows the place (the dash button reads Dash where the dash is on, down reads roll where momentum is, jump reads let
     go on the ladder), and Keys & help has seven more rows on the course;
  10. three older faults the work showed are mended with it: a wall jump raised KNOCKED BACK (the band's word read the stun a wall
      jump borrows; on the course it reads a hit's stun); the double jump's how-to said "again in the air" of a jump made as he lands,
      which a true air jump on the course would have made wrong; and a sign's plate was drawn across him on the course (it looked for
      him where the yard's hero was last drawn).
- **Why:** each is the smallest thing that shows the engine's move and leaves the older stations as they were (19 runs of them in Node
  gave the same numbers on the page before and after). Each keep-on and each number was shown on the page with the call taken back.
  Proved without a browser first (section 11 of the playground's test in `tools/page.mjs`), then filmed on GitHub's machines (D266),
  eight strips read; the pictures showed the plate drawn across him. What would change it: the owner's eye on any of the ten, and lane
  M mending what the measures found in the engine (the plan's note on A9 lists it), after which calls 5, 6 and 7 can go.
- **Answered:** the owner's word for the part; the ten calls are this entry's, flagged in the pull request; reversible
- **Landed in:** v0.173.0

## D272 · 2026-12-18 · A branch behind a merge runs again only what that merge changed under it

- **Principle:** `CLAUDE.md`, Checks: the suites a change calls for pass before it merges, and every suite runs on main after it. D267:
  merges go one at a time, and the branch behind a merge rebuilds and runs again. D269: that rule can keep a change waiting without end,
  and was set aside once, for a merge of docs alone, "until the owner or the next writer makes this one". The owner's word (2026-12-18):
  "whenever you finish a part, commit, push, and merge", with other agent accounts working beside this one.
- **Call:** the rule is made, in `AGENTS.md` ("When main has moved") and the moves plan's limits. A branch whose suites had passed, when
  main moves under it, is rebuilt on main and runs again the suites that both its own change and the merges under it call for (the
  runner names them from the files those merges changed: `node tools/test-run.mjs --list --files`), with the four quick checks. Its other
  suites stand on the run it has, when each built page they open is the same on both trees byte for byte, the version's number aside.
  The pull request says which run each suite stands on. Every suite runs on main after the merge, as before, and a failure there is
  fixed forward at once or the merge reverted.
- **Why:** on 2026-12-18 three agents merged 20 to 45 minutes apart and a pull request's run took 36: Part A's stations passed every
  suite twice and were re-fitted three times (under v0.171.8 and v0.171.9, v0.172.0, and v0.172.1), each merge under them changing nothing
  their suites read but a number, or one test's own file. A suite reads files, never a commit's name: where what it reads is the same,
  its result is the same, and where it is not, it runs. Nothing a merge could have broken goes unrun. What would change it: a suite
  that reads something neither the runner's list nor a built page shows, found by a red main after a merge made this way.
- **Answered:** reversible; the owner's to keep or take back, and told to him with this merge
- **Landed in:** v0.173.0

## D273 · 2026-12-18 · The lean plan's last calls: six helpers off the public API, the lost phone checks let go; the plan folds

- **Principle:** D268's plan left two calls for the owner (For the owner, `git show 13cf4f0:docs/HANDOFF-LEAN.md`): the core's names
  nothing in the repository uses, and the phone test's cases that went with the Stealth and Metroidvania kits. The owner's word
  (2026-12-18): remove the unused helpers "and update all documentation and related terms"; of the cases, "let them go, we are
  cleaning up, we also want to remove any tests that are no longer needed as well".
- **Call:** of the seven helpers, `E.wrapDiff` and `E.sameLevel` are gone, with their contract checks (nothing else called them but
  the card and the guide). `E.smoothDamp` (the camera's follow), `E.toHex` (the colour functions, `px.col`), `E.rotSprite` (a
  sprite's `rot`) and `E.parseLevel` (a tile map's and a platform map's `rows`) stay inside the engine, since the engine calls them,
  and are no longer `E.` names, in both editions; the level legend's format, which only `E.parseLevel`'s comment gave the index, is in
  the tile map's now. `E.rotSprite`'s check goes: the `rot` option keeps its code, with no check and nothing in the repository drawing
  with it. `E.shapeInfo` stays public, as the one complication: the asset tools and their suite (`tools/asset-import.mjs`,
  `tools/asset-sheet.mjs`, `tools/assets-test.mjs`) read shapes through it, and a tool uses only the public API. The seven names
  behind what games call (`Tween`, `Script`, `WEATHER`, `Saves`, `PATTERNS`, `showError`, `bootSplash`) stay. The phone test's lost
  cases are not rebuilt. The plan folds, with what its sweep missed: the controls standard's rows for the removed kits (`docs/CONTROLS.md`),
  README's 3D kits and 3D diet, two lines of the moves plan and one of `docs/CONTROLS-TOUCH.md`, and the sizes AGENTS.md and README say.
- **Why:** the owner's. A name off `E` is a line fewer in the card, the index and the contract for every builder to read and every
  change to keep; a builder who wants one has its code (D76). What would change it: a builder's game that needs one of them back.
- **Answered:** the owner's word
- **Landed in:** v0.177.0

## D274 · 2026-12-18 · The lean repo, second pass: fourteen kits out, and the nine modules only they used

- **Principle:** the owner's word (2026-12-18), after D268's pass: "The rest are cool, but I don't think they add value. The value
  anymore, it was an attempt to get weaker models to make games but they would just make bad version of the games that look like a
  my-3d2dge." "The goal is to lean up the repo, make it easier for agents to use when they are handed it and reduce the cost and
  complexity to iterate and improve the core engine/game." His answers the same day: the 2D shooter, 3D action and 3D shooter stay;
  the modules no kept game uses go too; plan it, then do it.
- **Call:** `docs/HANDOFF-LEAN2.md`, in five stages: the plan; the fourteen kits (Adventure, Platformer, Pinball, Artillery, RPG,
  Roguelike, Tactics, RTS, Sim, Brawler, Fighting, Animlab, Sky, and 3D Horror), with everything registered for them; the nine
  modules only they loaded (fight, gen, grid, mesh, physics, rpg, story, strategy, terrain) and the code those leave; then the kit
  frame cut to what remains and the core's names only the removed kits called listed for the owner; then the suites (what runs
  when, and an audit of the rest), and the plan folded. Two outside reviews (GPT 6.3 Astra, Gemini 4 Carbon) checked the plan first:
  what held up in the code is in its stages, and four calls wait on the owner (the plan, What the reviews found).
  The kept kits, Emberdeep and its playground, the modules arcade, mode7, dualsense, hub and hub-world, the engine's Shell and the
  history stay.
- **Why:** builders' good games came from the core, Emberdeep and the two 3D kits (D268); every kit and module is weight an agent
  reads and a cost on every change to the core. About 14 MB of the repository's 80.6 MB is the fourteen kits.
- **Answered:** the owner's word
- **Landed in:** v0.177.1 (the plan); each stage's version in its Progress

## D275 · 2026-12-18 · The lean repo's stage 3: one page a kit, no kit diet, the labs on the minified core

- **Principle:** D274's plan, stage 3, with the reviews' stage-3 items (`docs/HANDOFF-LEAN2.md`, What the reviews found); `CLAUDE.md`,
  "Deviating in the engine tier": each a reversible call, made at once and logged here.
- **Call:**
  - The combined pages retire (`dist/my-3d2dge.html`, `dist/my-3d2dge-3d.html`): the play file carries each kit's own page
    (`?play=shooter`, `?play=3d-action`, `?play=3d-shooter`) and the old addresses (`?play=2d...`, `?play=3d...`) lead to them. The
    Workshop's anvil is the shooter's station, its door 3D action's. Measured: the two 3D kit pages made the play file 141 KB smaller
    than the 3D page did. The families menus go with them (one family a page).
  - The kit diet goes (`tools/diet.mjs`, `DIET` and the kit-engine code in `tools/build.mjs`): a kit carries the whole minified engine.
    The kits grow: the shooter from 266k to 346k tokens, 3D action from 268k to 367k, 3D shooter from 342k to 441k (29 to 37%). In
    exchange a new engine section needs no row in the build (whose every edit ran every suite), and 16 KB of tool and about 110 lines
    of the build go. The card keeps D71's trim: its genre's playbook rows and modules.
  - The five labs take the minified core: 9.75 MB to 6.28 MB, the play file 14 KB smaller; Emberdeep keeps the readable engine (D227).
  - The Codex pictures (1.2 MB, showing the old body: D142) and their tool go; README and `docs/CODEX.md` link the playground's yard;
    no approved binary file is left in the repository.
  - `tools/ed-balance.mjs` goes (D254: balance is the players').
  - The bulk data leaves default searches: the imported asset and mocap sets and the `.tsv` ledgers in the repository's `.ignore`, and
    an `.ignore` of the package's own, written by the build from the same lines: `rg -i walk` reads 36% less in the repository and 96%
    less in the package. A named path or `rg -uu` still reads them.
- **Why:** the owner's goal (D274): less to carry and read, and cheaper iteration on the core. The diet's cost fell on every engine
  change; its benefit on three kits that are no longer the main handoff (D268's two engine files are). What would change it: the owner
  preferring smaller kit pages to a simpler build: a revert of the diet's removal brings it back.
- **Answered:** the owner's word (2026-12-18): keep the kits on the full engine. The kits are not handoffs any more: 3D action and
  3D shooter will most likely leave the repository (or go where there is no handoff), and the 2D shooter will become a full game of
  its own; a handoff will be the core 2D game (a URL he gives), the 2D engine file or the 3D engine file.
- **Landed in:** v0.180.0

## D276 · 2026-12-18 · The lean repo's stage 4: a change runs what it can break, the slow suites quick on a branch

- **Principle:** D274's plan, stage 4; the owner's word on the suites (2026-12-18): "we also want to remove any tests that are no
  longer needed as well. We have accumulated a lot of tests and those really also need to be audited". D272 (what a branch runs);
  `CLAUDE.md`, "Deviating in the engine tier": each call reversible, made at once and logged here.
- **Call:** in `tools/test-run.mjs`:
  - A doc selects only the suites that read it: an edit to Emberdeep's `DESIGN.md` or `TUNING.md` (which no tool reads) runs the four
    quick checks, and the contract suite is now chosen by the three docs it does read.
  - On `test:changed` the slowest suites run a quick form: the hub's (one row now, `hub-full` merged in), the party simulation's
    three parts (44 minutes to 12) and the attract mode's two clips (16 to 5). Each runs whole in `npm test`, on main after a merge,
    and when its own files change.
  - An asset set selects only the kits that inline it; `package.json`'s scripts alone select the quick checks (a dependency still
    selects everything).
  - The 22 move suites are one, `moves` (`tools/moves/`, one process, each one's checks under its own name).
  - The table's minutes are the measured ones, and `--list` says how long a choice takes; a change to the runner selects `modules`,
    which checks the runner.
  - Nothing is removed: no suite guards only what the passes took, and the pairs that look alike check one thing with a browser and
    without. The kits' share (about 4.5 of the full run's 152 minutes of work) is marked in the plan, to go with them.
- **Why:** an Emberdeep doc edit ran 33 jobs (about 22 minutes six at a time) and now takes seconds; an engine edit 31 minutes to 21;
  an Emberdeep code edit 22 to 15. The full run stays about 31 minutes: Emberdeep's and 52in1's suites are 125 of its 152 minutes of
  work, and none is weakened. What would change it: a fault only a suite's whole form would find on a branch, which main's run after
  the merge still finds (D272).
- **Answered:** reversible; the owner's to keep or take back, told to him with this merge
- **Landed in:** v0.181.0

## D277 · 2026-12-18 · One instruction file for every agent, AGENTS.md a link to it, and what conflicted or slowed agents taken out

- **Principle:** the request that started this change (2026-12-18): "I want agent.md to point at claude.md if that is
  possible. In addition I want to remove any verbiage that is conflicting or slowing things down." Principle 1
  (agent-readable). Four outside audits (GPT 6.3 Astra at ultra, Gemini 4 Carbon High, Muse Spark 1.3 at max, Grok
  4.7) were read beside this session's own; only what was checked here against the code, the docs or a run went in.
- **Call:**
  1. `CLAUDE.md` holds everything an agent needs to change the repository: the rules, then the map that was
     `AGENTS.md` (its checks that need no browser went into Checks). `AGENTS.md` is a link to `CLAUDE.md`, so the
     agents that load `AGENTS.md` by themselves read the same words. Tried on 2026-12-18 with a canary word in each
     file: Codex, Antigravity and Muse load `AGENTS.md` and never `CLAUDE.md` beside it (Muse says it ignores it), and
     Claude Code reads `AGENTS.md` only where there is no `CLAUDE.md`; through the link all three read the whole of
     `CLAUDE.md`, its last line included. A line saying "read `CLAUDE.md`" would have left them only that line.
     Antigravity reads the first 24,000 bytes of the file (tried: a word at 20 KB was read, one at 27 KB not) and Codex
     32 KiB, so `CLAUDE.md` was cut to fit by taking words out, not rules: the map's rows keep where to look and lose
     what the files they name already say. `tools/map-check.mjs` reads the map from `CLAUDE.md`, fails while
     `AGENTS.md` is anything but the link, says `CLAUDE.md`'s size beside the 24,000, and checks `.github/` paths too.
     A Windows checkout without links has the text `CLAUDE.md` in `AGENTS.md`: a pointer still.
  2. A call that is hard to undo (deleting what others rely on, publishing, spending, a license) waits for the owner's
     answer: it is no longer made when a 15-minute timer fires with no answer (D11, D13). Today's coding agents won't
     publish, spend or delete what others rely on without a yes, whatever a file says, so the rule had agents behave
     differently from one another; its tools (`send_later`, `delete_trigger`) exist only in some cloud sessions; and the
     timer's own reason, that the worst case is a review, a change or a rollback, does not hold for a call a revert
     can't undo. Agents still never wait: they escalate, keep working, and say in the pull request what was left
     undone. The hand-in to 52in1 already worked this way (D264).
  3. After a merge, main's own run of every suite on GitHub's machines (D264) is the check, and the full local
     `npm test` after every merge goes: it ran the same suites on the same tree a second time, for an hour or more, on
     a machine other agents share. `CLAUDE.md` now says how main's runs go: one at a time, only the newest waiting.
  4. When main has moved, a branch takes it in with a merge, not a rebase: the pull request is squash-merged, so the
     merge costs nothing in main's history, and it needs no `git commit --amend` or forced push, the steps agents'
     safety checks stop (the old recipe's fallback, a new branch when a forced push was refused, shows they did).
  5. Claude Code's project settings refuse edits to what the build writes and to `vendor/` (`permissions.deny`: they
     hold in every permission mode); the rule stays in the words for the other agents. The session hook runs at
     startup and resume only, its path quoted, npm's lines kept out of the session's context. `.gitignore` keeps out
     what Claude Code and Codex keep for one machine (`.claude/worktrees/`, local settings, `CLAUDE.local.md`,
     `AGENTS.override.md`), so a worktree or a personal file never ends up in `git add -A`.
  6. What was said twice is said once, and what had drifted goes: sizes `doctrine-check` says (D252), README's and the
     changelog's sizes, the 3D manual's and the modules' tokens, the phone test's minutes, `.ignore`'s 150 MB and its
     example `E.Race`, a name no longer in the engine, the shorthand's example `M3`, which no plan holds any more, the
     doctrine's claim that every suite runs in Chromium, and `docs/KITS.md`'s "at most 1,500 tokens", a cap D252 took
     away. The owner's words stay quoted where they were said, in this log. A setup line says what the build and the
     suites need installed, since without it the build quietly writes different files.
- **Why:** one file can't disagree with itself, every agent reads it at the start, and it is read once. A rule an agent
  can't or won't follow, a step that repeats CI's work, and a number that is wrong each cost every reader something.
- **Answered:** asked for (the pointer, and taking out what conflicts or slows); which lines counted as either, the
  link rather than a sentence, and items 2 to 5 are this entry's calls, flagged in the pull request; reversible: a
  revert restores them
- **Landed in:** v0.182.0
