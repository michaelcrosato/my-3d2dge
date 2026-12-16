# Handoff: Emberdeep on 52in1, the design of Part J, the shared world (co-op and versus online)

> **Status (2026-12-15):** J-1, the module with its fixture game, is built (v0.161.0, D217 to D221), and J-2, Emberdeep's co-op (v0.162.0, D222 to D226): where it differs from sections 3 to 7, "Co-op as built", below; and J-3, versus (v0.163.0, D228 to D234): "Versus as built". Where `E.HubWorld` as built differs from section 2: "The module as built", below. This is the frozen design the implementing agents were briefed with, part of [HANDOFF-52IN1.md](HANDOFF-52IN1.md) (the plan, its status and its rules); where the code as built differs, the code wins, and the parts landed since it was written moved line numbers (re-find a line by its quoted text). Paths under `scratch/` were a working session's scratch files and are gone. This file goes when its parts have landed.

**Co-op as built** (J-2; `src/emberdeep/98-net.js`, whose header and comments are the manual, DESIGN.md, "A shared world
(52in1)", and D222 to D226). What the sections below do not say:
- **Effects** (3.1, 3.7): a hero's own action is made by every copy from his cast (`netSayCast`, `netCast`, events `cast`,
  `again`, `act`, `dodge`, `drink`), never sent; `NET_by` is whose action runs. Makers (`netMaker`, `NET_MAKERS`) carry only
  the host's own. An effect's death at its own time is not told.
- **The own hero** (3.6): not his presses but what he began is played on the host (`netDid`, `netDone`, `netCatch`; kinds 0 to 5 a
  slot, 6 a roll, 7 an execution, 8 a swing's step-in), from where he stood then. The module gained `input.steady`, `avatar.loose`,
  a built thing's first record and a slower guess past the newest. No lease until acknowledged: a ledger of what the host has not heard him spend
  (`NET_X.spent`). A shove is made as its word comes (`netShoved`, since J-3); a knockdown starts as soon as it is heard, as far into it as it is old (`netDown`).
- **A client's whole step** runs with `ED.heroes` his own hero alone, and the mechanics with no monster in sight but those in
  `NET_MECH` that `sees`.
- **All wraps are made as such a round begins** (`netWrap`): the core files carry a check of `ED.net` each, and nothing else runs
  outside one.
- **The vitals** (`netVitPack`) carry his last hurt, ember, rolls, cooldowns and buffs' ends; the kit's message the bag's count, not
  the bag.
- **Section 5's edits** differ: `swingStep` is a function of 25-skills-core.js (so his step-in can be his copy's), three
  powers' pictures functions of 41-loot.js (`LOT_shell`, `LOT_cross`, `LOT_arc`), `PTY_offer(h)` one of 86-party.js, `hubPose` and `hubHero(c)` of 98-hub.js; 61-controls.js, the title and the saves are untouched (H-2's).
- **For K:** `netHero(pid)` is the hero of a player (the design's `netHeroOf`), his `label` and `color` the hub's. The goal as a line
  (`net.goal.co_op`, 3.15) is K's to add with the code that shows it: `ed-words --ids` fails a line nobody shows.

**Versus as built** (J-3; `98-net.js`, its part "versus"; DESIGN.md, A shared world, Versus; D228 to D234). Where it differs from 3.8, 3.11 and the file list:
- There is no `netProving`: `netScene(S0, 'proving')` wraps the Proving Grounds as it wraps a depth, over `hubLevel(VS_scene(provingScene), 'proving')`; the copy
  readies in `netEnter` (`hubBuilt`). `PTY.vs` is set in `netJoined`, its `ready` 0.
- The heroes are `VS_hero('wanderer')` with no seed of the round: it has one of its own.
- The grace for a rival's blow is not .12 s but until the host has heard (D229); D223's margins are lent (D230); a client's blow is weighed with no
  compensation (D231); the kit is checked (D232); `HUB.finish` comes `VS_BEAT` after `over` (D233).
- A client steps with `PTY.all` every hero, so that its own hero's and his rivals' effects meet heroes there; and `netAs(h, ...)` is `asHero(h, ...)` too.
- A boss's birth carries its wave's number (`v`), and both copies compose it (`proveBoss`, 90-scenes.js).
- On the way, for co-op as well: another player's summons stay on every copy (Dan's brood died at once on the others': `isHero` knew only the
  copy's own hero while they ran); what a cast costs is not given back while the cast still waits on the host (`netVitPack`'s last); a blow loosens
  the own hero's step on the host alone, where it does at the right time, and its shove is made with the wince (`netShoved`, the module's `W.moved`: D234); a drop-in at a rise is as old as the host's; no error of place is measured while he lies
  fallen; a mastery's ranks travel with the kit; a thing born goes from where it was born to its first record, which may be .2 s late in a crowd, where it stood and then jumped (the module's `_first`: a slime's halves); an execution is played where his copy saw the monster, thrown since or not (within 90 px, where it was 48: `netExecute`); and the camera and the map are on the hero in the 3-2-1 of every round (`hubLook`).
- **For K:** the goal as a line is `net.goal.versus`, to add with the code that shows it; the head has `hub:session-goal-versus`. The Proving Grounds' own card
  (VERSUS, three lives each, the rule) shows in the 3-2-1 (`VS_enter`).

**The module as built** (J-1; its header and doc comments are the manual, `rg -n '^- .W\.' API-INDEX.md` its names).
What J-2 should know that section 2 does not say:
- `places: true` in the join's options: Emberdeep's, since every copy builds its depths. Until the first `declare` or
  `adopt` nothing is sent, applied or swept, and `W.epoch` is 0.
- A kind also takes `skip: o => bool` (scenery, on every copy: never numbered, sent or swept: Emberdeep's decorations) and
  `why: o => data` (the host's: a death's data, asked when the thing is found gone, so the game keeps it on the thing as it
  dies). `born` giving null: the thing is this copy's alone. `apply` is given a fourth argument, `rate(k)`: field k's
  change a second in the stretch drawn now (the walk's `vx`, `vy`).
- `make` may push its thing on the list or leave that to the module; a thing it makes nothing of is passed over. `gone` is
  not called for a thing the client's own step had ended already.
- An input frame is `{ w, i, p, ...extra }`: extras may not be named `w`, `i` or `p`. One sent from another place than the
  world's is as no input, its `extra` `{}`: read extras with that in mind (the aim `g`, the move `m`).
- `W.input(S.me)` is this copy's own player's input in the same shape, on a host and a client alike, so one step can drive
  every hero; `W.input(id)` of another player is null on a client.
- `avatar` takes `at(rec)` (its place in a record: `[rec[0], rec[1]]` or `[rec.x, rec.y]` by default) and `put(o, x, y)`
  (the move of a correction through the game's own walls: give it). Its kind always goes first in a frame. The errors are
  mended by the median of the last five (D219).
- `W.ref(o)` gives `{ '@': [kind, id] }`, and on a host names a thing made this very step (its birth goes first); `W.deref(v)`
  goes through arrays and objects. `W.on('message')` is told in a step, never between.
- `of().pressed(a)` is read once a step, in the input hook: a press that is made and consumed inside one step (the
  autopilot's `press`, `?hubtest=bot`) is never seen. Give `of` an input whose presses last until the next step.

---


The brief for the agents who build Part J of `docs/HANDOFF-52IN1.md`. It is Design 1 (the smallest design that passes
every shared-world run) with the reviewer's thirteen grafts from Design 2, and every factual error of both fixed
against the code (section 13 lists them: do not copy the originals). It builds on H and I's world of several heroes
(`design-HI-frozen.md`): read that first.

**Lines.** Paths are under `src/emberdeep/` unless named. Line numbers are main's at v0.147.0 (`1ff564ac`), or "D's":
Part D landed while this brief was written, as v0.148.0 (`d7e9b588`), with the lines of its worktree, so D's lines are
main's at v0.148.0. There C-2's `98-hub.js` moved: `HUB_TEST` l. 25 (the `hubLocal` comment l. 27-29), `hubLocal` 30,
`hubSeeded` 38, `hubHero` 46, `hubJoined` 55, `hubFallen` 105, `hubFinish` 115, `hubFinal` 133, `hubFingerprint` 149 (its
sorts l. 151-152), the rise count 481, `HUB.ready()` 496. Parts E to I move many more: find a site by the text quoted,
never by the number alone.

**What lands first, in this order:** D (ghost: `hubFrame`, `hubRigState`, the ghosts), E (`def('scene')`, the attract
mode, `ED.staged`, the `game.go` wrapper, `?noui`), F (moments: `hubRoundState()`, `hubLocal`'s `?moment=` branch),
G (`24-moves.js`), H (`ED.heroes`, `19-heroes.js`, `86-party.js`, `87-versus.js`), I (`88-split.js`). J sits on their
seams and changes none of their rules; section 4 names what it takes from each and the lines it adds to their files.
K and L come after J (`design-KL-frozen.md`).

**Probes** (nothing in the repository edited):
- `scratch/hijkl/jsmall-probe.mjs` runs Emberdeep's built page in `tools/page.mjs`
  (`node <path> '#depth-3'` from the repository). Re-run for this brief (randomness is unseeded, so each run differs a
  little): at depth 3, 36 to 37 foes at the start, a birth record of about 235 B (8.5 to 8.7 KB for all), a pose
  record of 31 B; over 20 s of the autopilot at 30 frames a second, 16 to 17 foes change pose a frame at the median
  and 21 to 25 at p95, so 556 to 579 B, 726 to 849 B and at most about 1,200 B of foes a frame; 24 to 26 effects born
  (about 210 B each as flat objects); an item about 195 B, the gear 811 B. The Proving Grounds' wave 1: 562 B median,
  772 B p95. Depth 3's 11 things are all decorations.
- Design 2's probes (same folder, `jprobe*.mjs`) measured depth 5 (the Cinder King: 16 to 24 foes, up to 38 areas and
  scorches alive at once) and depth 9 (123 to 129 foes). J-2 measures both under this scheme (section 6).

---

## 0. In one page

- **The host runs the world; every copy builds the same place.** A depth's map, props, things and first population
  come from the round's seed under C-2's `hubSeeded('depth:' + d)` (98-hub.js:65). No map travels. The host's epoch
  carries what makes the build agree (the depth's visit, the seats in player-id order) and a print of the lists in build
  order; each copy numbers its lists in that order and checks the print.
- **Three kinds of traffic:**
  - **records:** each thing's absolute state when it changed (sent again in the next two frames: a lost last change
    never waits for the refresh), or when it has not been sent for a second; one world frame per stream frame,
    unreliable, filled by priority (heroes and the boss first, then foes by their distance to a standing hero);
  - **births and deaths:** runtime spawns, effects (by their maker's name and arguments), drops;
  - **events:** a new depth, a pick-up, a fall, the finish.

  Births, deaths and events are reliable, batched at most 15 a second, and applied at their own time on each client's
  view clock.
- **No world acknowledgements, no keyframes.** Records are absolute and births reliable, so a lost frame only delays
  what it carried until the next frame that carries it (its tails, else the refresh a second later). This drops
  hub-design 7.2's deltas against acknowledged snapshots. The one acknowledgement is each client's last applied input
  number, with how long ago it was applied.
- **A client decides nothing.** Four gates stop it (`dealDamage`, `killUnit`, `hitThing`, `updateDrops`' pick-up); a
  sweep removes what its local step spawned; its mechanics run with the monsters hidden. It predicts only its own hero
  (walk, roll, casts and their effects); its hits flash at once (an echo, no damage); everything else is the host's,
  drawn a little behind.
- **Prediction without replay.** The client logs its hero's place each step and the time it sent each input frame.
  When a world frame acknowledges frame *n* applied δ ago, the error against its own place δ after sending *n* goes on
  the hero at once and on every logged place after that moment, and is drawn away through an offset that fades in
  .1 s; it snaps past 64 and through a rise, a leap, an execution or a rope.
- **`E.HubWorld`** (`engine/modules/hub-world.js`, "Needs: hub", about 400 lines) is generic: kinds of things, epochs,
  events, input frames and an input per player on the host, the view clock, the avatar's correction, held replicas, the
  sweep, a hidden host stepped from a timer.
- **Emberdeep** gets one new file, `98-net.js` (prefix `net`/`NET_`), with its lines, and about forty lines elsewhere
  (section 5), each inert outside a shared world.
- **Three minor versions** (J-2 may split): J-1 the module with the fixture; J-2 shared-world co-op; J-3 versus.

## 1. What the run asks, and what is there (checked)

**52in1's harness** (`vendor/hub/harness.html`, hub-check: 2, 3 and 4 players on the poor network, host-leave at 3,
a server at 2) asks:
- hello, and ready with no key;
- every remaining copy, the server too, sending at least 0.9 × min(30, the page's frame rate) messages a second while
  the round plays (harness.html:589-616);
- traffic both ways (l. 629);
- the host's finish within the 5 s grace, a valid result; with `scenario=server`, the server as host, with sends
  (l. 636-640); with the host leaving, `void` and `host-left` (l. 642-643);
- at 3 and 4 players the last copy leaves mid-round (l. 588);
- no protocol problem (l. 649-650), no error or dialog. It presses keys on every copy but a server (l. 571).

**`tools/hub-test.mjs`** also fails on `[AIHub]` lines, page errors and `S.stats.refused`; `my-3D2dge: E.Hub` lines are
notes, not failures (l. 123 at v0.147.0, 125 at v0.148.0). That prefix also catches `E.HubWorld`'s own warnings, so J's
checks read its fault count (7.5).

**There already:**
- **E.Hub** (`engine/modules/hub.js`):
  - a shared world streams at `min(30, max(R/2, R - 10))` with R = 60, so 30 a second (l. 278-281);
  - the host calls `o.world`, else `o.state`; a server `o.world` or nothing; every other copy `o.state` to the host
    (l. 400); `b = { bytes, n, t }` (l. 406); frames owed in one tick share one `t` (l. 402);
  - an unreliable frame over 1,200 B warns once, a note (l. 417);
  - one-offs go once the bucket keeps the stream's next second in reserve, else wait, 64 deep (l. 426, 441-442);
  - every frame with data reaches `S.on('frame', (s, from, t, n))` (l. 452), duplicates of `t` included, while
    `Track.push` drops a frame with a `t` it holds (l. 128);
  - at time-up a host with no outcome finishes `{ standings: [present] }` (l. 325); `finish()` makes the standings whole
    from the players present (l. 484-490);
  - the local round (`localClient`, l. 192-209) can be a shared world with stand-in seats, but its welcome's `play` is
    always `null` (l. 195).
- **The fixture** (`tools/fixtures/hub.html`) plays `shared-world co-op 2-4` by hand (l. 16, 45, 61).
- **C-2** (`98-hub.js`): `hubSeeded` (l. 31-35), `hubHero` (39-45), `hubJoined` (48), `hubLevel` (61-79), `hubGate`
  (83-91), `hubFallen` (97), `hubFinish` (107), `hubFinal` (125), `hubFingerprint` (141, which sorts its foes and drops,
  l. 143-144: it checks the set, not the order), `HUB.ready()` at the first `levelStart` (l. 204).
- **D** (`98-hub.js` at v0.148.0): `hubFrame(b)` (l. 211: a hero's pose in about 75 to 160 B, its sender state in
  `HUB_TX`, l. 182), `hubRigState(s)` (l. 250), the ghosts (`hubGhosts`, l. 276, reading `HUB.others()` and skipping
  any frame whose `a` is not a string, l. 280-282; `hubGhostStep`, l. 294), `?hubtest=echo`.
- **H:** `ED.heroes`, `heroInput`, `heroKeys`, `PTY_NONE`, `AI.target`, personal loot, the stairs that wait, raising,
  `asHero`, plates, versus (`87-versus.js`), `PTY.view`, `PTY_quiet`, `seatColor`, the census test.

Emberdeep naming `shared-world` alone would pass on E.Hub's beats and its default finish. J is what makes the copies
show one world.

## 2. The module: `engine/modules/hub-world.js`, `E.HubWorld`

No words; the public API of the engine and E.Hub only (`S.on`, `S.send`, `S.track`, `S.players`, `S.host`, `S.me`,
`S.isHost`, `S.server`, `S.now`, `S.playing`, `S.mode`); private state is `this._x` on its own classes. It never draws
`Math.random`. It loads after either edition and after `hub` (its header says "Needs: hub", as `strategy.js` says
"Needs: grid."). Its header is its manual (a soft 1,500 tokens, D98): terse, detail in the doc comments that feed
`API-INDEX.md`.

### 2.1 API (times in seconds)

```js
const W = E.HubWorld.join(S, {           // S: an E.Hub session; every call is inert unless the round is a shared world
  game,                                  // ticks on game.hook('input'), registered after E.Hub's (else call W.tick() each step)
  kinds: { name: {                       // the same names in the same order on every copy
    list: () => array,                   // host and client: the game's own live array (the sweep splices it)
    id: o => n,                          // a stable id of the game's own (a player's things: the player id); default: numbered
    pack: o => rec,                      // host: its record (a JSON array or flat object); null: births only
    born: o => data, make: (id, data) => o,   // host: what a client needs to make it; client: the thing made from it
    apply: (o, rec, dt) => {},           // client: the record as sampled at W.now
    gone: (o, why) => {},                // client: it went (why: the death's data), at its time
    prio: o => n,                        // host: weight added each frame while its record waits (default 1)
    held: o => bool,                     // client: while true its records wait (its own prediction holds it), at most 1 s
    local: o => bool,                    // client: one of the list's the sweep keeps with no id (an own predicted effect)
    lerp: [...], angles: [...], area: k, first: false, refresh: 1 } },
  input: { actions: [...], of: () => input, extra: () => ({...}) },   // client: what it samples; keys i and p are the module's
  avatar: { kind, get: () => o, snap: o => bool },                    // client: its own predicted thing
  frame: 1150, most: 2300, tail: 2, stale: .25, delay: .1 });         // soft and hard bytes a frame, resends, the view's delay
W.active, W.host, W.server, W.client, W.epoch, W.now   // W.now: a client's view time, S.now - the host's lag - delay, eased
W.world(b), W.state(b)                   // E.Hub.join's world and state
W.declare(label, data)                   // host: a new place: ids forgotten, each list numbered afresh as it stands
W.adopt(data)                            // client: the same numbering, after building the same place
W.event(type, data, { to })              // host: reliable, in order, applied at its time on each client
W.send(data)                             // client: a one-off to the host (its 'message')
W.on('epoch' | 'event' | 'message' | 'leave' | 'fault', fn)
W.input(id)                              // host: a player's input, shaped as an engine input (2.5)
W.apply(dt), W.sweep(), W.correct(dt)    // client: what is due at W.now; local spawns removed; the avatar's error drained
W.offset()                               // client: the avatar's draw offset [dx, dy] while a correction fades
W.idOf(o), W.get(kind, id), W.known(o), W.ref(o), W.deref(r), W.stats
E.HubWorld.plain(v, ref)                 // v's JSON-plain part: things as W.ref, functions dropped, depth 4, arrays 64
```

### 2.2 Wire formats

- **World frame** (`world(b)`, the `d` of E.Hub's frame): `{ w: epoch, k: { pid: [n, ms] }, r: { kind: [[id, ...rec] |
  { i: id, ...rec }] } }`. `k` is each client's last applied input number and the milliseconds since it was applied.
- **Event batch** (`S.send`, reliable): `{ w, e: [[t_ms, 'b', kind, id, data] | [t_ms, 'x', kind, id, why] |
  [t_ms, 'g', type, data]] }`; one batch to all, and one to each player an event names (`to`).
- **Input frame** (`state(b)`): `{ i: heldBits, p: [press counts mod 256], ...extra }`. E.Hub stamps `t` and `n`.

None of these has a string `a`, so D's `hubGhosts` passes them by on every copy (98-hub.js:282 at v0.148.0).
Emberdeep's extras (3.6) avoid `a` and `c` all the same, and every name E.Hub's Track reads (`x`, `y`, `z`, `f`, `vx`,
`vy`).

### 2.3 The host

- **Packing** (`world(b)`): a new object in a list gets an id and its birth; one gone from its list gets a death; a
  record is due when its JSON changed, for `tail` frames after its last change (graft 13), or when `refresh` passed.
- **The budget** (graft 2): `first` kinds go first, whole. Every other due record adds `prio(o)` to its waiting score
  each frame; records go highest first up to `frame` bytes (1,150: one packet); a record waiting longer than `stale`
  goes on past that, up to `min(b.bytes, most)`. Sending resets the score.
- **Events:** one `S.send` every other stream frame, or at 8 KB pending (so at most 45 messages a second with the
  stream, under 60), split above 15,000 B. Events named `to` a player go in their own batch.
- **Inputs** (graft 5): `S.on('frame')` queues each client's frames; the tick applies them once each, in order of `n`
  (a frame older than the last applied is dropped: the next one's counts carry its presses). Held bits come from the
  newest; presses from the counts' increases, each queued as one press (`pressed` for a step, `buffered` until consumed
  or its window passes). After .5 s with no frame a player's held keys are let go. `k[pid]` carries the last `n` applied
  and the milliseconds since.
- **The hidden host:** on a host or a server, a 250 ms timer runs `game.advance(min(1, gap))` when no step has run for
  200 ms (a hidden tab's frames stop; its timers run about once a second). Past 20 s hidden the hub voids the round
  anyway (README, Leaving; round.js:946-948).

### 2.4 The client

- **The sampler:** a second of `(t, rec)` per thing; at `W.now`: `lerp` fields lerped, `angles` the short way, others
  from the older sample, never across a change of `area`; past the newest, carried on along the last motion for .2 s,
  then held. A sample more than 1.5 frames after the one before starts from the one before at its own time less a frame,
  so a thing that stood still does not slide over the gap. Records for an unborn id wait a second; an older epoch's are
  dropped; a newer epoch's (and its events) wait until `adopt`.
- **The view clock:** `W.now = S.now - d`, `d` following `S.track(S.host).lag + delay` at a tenth of time's pace, as
  E.Hub's `Track.view` does.
- **Held replicas:** while `held(o)` is true, its records wait (at most 1 s), then apply from the newest.
- **The sweep** (`W.sweep()`): every object of a list with no id that `local(o)` does not keep is spliced out and given
  `gone(o, 'swept')`.
- **Inputs:** each tick the module counts the presses of `actions` on `of()` (a `pressed(a)` not pressed the step
  before) and keeps the held bits; `state(b)` sends them with `extra()`, and logs `{ n: b.n, t: game time }`.
- **Correction** (graft 1): each step the module logs the avatar's place with the game time (a second of it). A world
  frame whose `k[me] = [n, ms]` is newer than the last one used gives the host's place for the avatar (its record in that
  frame) and the moment to compare: `t_n + ms / 1000` on the client's own timeline. The error is the host's place minus
  the logged place at that moment. Under 3 px it is dropped. Otherwise it goes on the avatar at once and on every logged
  place after that moment (so the next acknowledgement never measures it again), and `W.offset()` starts at minus the
  error and fades to nothing in .1 s, so the hero is drawn where he was. Past 64, or while `avatar.snap(o)`, the offset
  is zero (a snap).
- **Faults:** every callback is caught: `stats.faults`, one `E.warn` per kind; a fault in one thing never stops the world.

### 2.5 `W.input(id)`

Every method `makeBotInput` has (`93-autopilot.js:11-15`: `move`, `buffered`, `consume`, `pressed`, `released`, `down`,
`repeat`, `press`, `clear`) and `suppress`, `consumeAll`, `label()` (''), `rumble()` and `stopRumble()` (nothing), `n`
(the newest frame's number) and `extra` (its extras). A game dresses it with what its hero reads.

## 3. Emberdeep: `98-net.js`

Loads after `98-hub.js` (`h` before `n`) and `98-hub-card.js` (K's, `-` before `.`), before `99-start.js`. At load it
defines functions, wraps a few engine and game functions (each a pass-through outside a shared world), registers its
listeners and runs `const NET = E.HubWorld.join(HUB, {...})`. `ED.net` (a new field of `00-core.js`'s `ED`) is `null`,
`'host'` (a server too: `NET.server`) or `'client'`. The gates in the core files read `ED.net`, never `NET` (a `const`
of a later file: no temporal dead zone at load).

### 3.1 J1: the world, kind by kind

| Kind | List · id | Record | Birth | On a client |
|---|---|---|---|---|
| `hero` | `ED.heroes` · `h.pid` | D's `hubFrame(null, h)` (its sender state per hero, 4), `first`, `area: 'a'` | none: every copy builds every seat (3.11) | own: the avatar; others: place, facing and the body posed by D's posing, factored out (4) |
| `vit` | `ED.heroes` · `h.pid` | `[hp, maxHp, ember, maxEmber, potions, dodges, level, xp, gold, flags, kills, st, bf, hu, rz, cd]`, plus lives and KOs in versus; `prio` 8; about 60 B quiet, up to 150 B in a fight | none | others: plates and life; own: 3.6 |
| `foe` | `ED.foes` · build order at the epoch, then as seen | `[x, y, z, facing, hp‰, flags, atk (index, phase, t) or 0, statuses, ...arch.net]`, 31 B; `prio`: boss 10, within 300 of a standing hero 4, within 600 1.5, else .5 | `{ k, x, y, el, e, af, sc, lv, nm, pal, mh, pk, bs }`, about 235 B | made by `spawnMonster` / `spawnBoss` under `hubSeeded('spawn:' + id)` with the sent palette; apply sets the fields, `vx, vy` from the sampled motion (for the walk) and an `E.Attack` at its phase and `t`; gone: `netFoeGone` (3.7), into `ED.corpses` (`updateCorpses` topples it, 30-monsters-core.js:331) |
| `thing` | `L0.things` numbered at the epoch, decorations left out; later ones only of a runtime kind | the fields in `NET_THING[kind]` (keg: fuse, dead, x, y, z and G's carrier; nest: hp, dead; pylon: on; ward: on, n; bosschest: lid, opened, landed, x, y, z; egg: x, y, z, hatch, dead; default: dead, hp, on, open); `prio` 3 | runtime kinds by factory: `bosschest` (36-bosses.js:807), `bst_egg` (33-beasts.js:500), others the census finds | runs its own `update` under the gates (a lit keg counts down and blasts as a visual); the host's fields overwrite; `held` while the own hero carries or threw it. A thing added later on a client that is not a runtime kind (G's posts, placed on each copy's first step from the level's seed) is `local`: kept, static, no id |
| `drop` | `ED.drops` · as seen | `[x, y, z, rest]`; `prio` 2 | `{ kind, item, n, owner, x, y, z, vx, vy, vz }`, about 250 B | falls locally from its birth's velocities (`updateDrops`' first part, the same physics); its place follows the record only once the record rests (gold flying to its taker); gone `why`: the taker's pid |
| `fx` | `ED.fx` · as seen | none | a maker's call, `{ v: name, a: E.HubWorld.plain(args), o: owner pid }` (3.7) | the maker run again with its arguments, as a visual; not made when `o` is this copy's (its own prediction shows it); `local`: an effect this copy's own hero owns (`heroOf(f.src \|\| f.owner) === ED.hero`) |
| `ally` | `ED.allies` · as seen | `[x, y, z, facing, alive]`; `prio` 4 | `{ mk: 'echo' \| 'brood', o: pid, ... }` (`SKS_echo` 27-skills-spells.js:699, `DAN_broodling` 22-char-dan.js:363) | made by its maker; its AI runs under the gates; the records correct place and life. An ally the client's own cast made locally is swept: the host's birth brings it a round trip later |
| `level` | `[ED.L]` · 0 | `[whole seconds of L0.t, exit.open, leaving, PROVE.wave, the versus clock in whole seconds, the stairs' waiting pids, ...NET_MECH[id].read(L0) for each mechanic, G's ropes' busy]`, `first` | none | set; a change plays the host's notice and sound (3.7) |

**Never sent:** the map, props, torches and decorations (built alike), particles and sounds (made on each copy:
3.7), the flow field (monsters' AI).

`arch.net` names the fields a custom body or `arch.draw` reads (31, 33, 36). They are added where the census, the
purity test or the paired screenshots show a gap (7.4, 7.6): content lines, not core edits.

`NET_MECH[id] = { read(L0), write(L0, v), sees }` holds the visual state of a mechanic that the host's events feed and a
client's never do (graft 9): the blood rush's streak (`L0.MKB_rush`, fed by `kill` at 47-mechanics-b.js:416 and drawn
at 417), the wards' state, and what the census finds. `sees: true` lets its update see the monsters on a client (3.5).

### 3.2 Epochs: every copy builds the same place

**On the host.** `netScene(S0)` wraps the level scene and `netProving(S0)` the Proving Grounds (99-start.js:8). Their
`enter` runs `S0.enter(o)` (C-2's `hubLevel`: under `hubSeeded('depth:' + d)`; the proving under `hubSeeded('proving')`)
with `ED.heroes` ordered by player id for the call (put back own-first after), so placement, drop-ins and anything they
draw are the same on every copy. Then `NET.declare('depth:' + d, data)`, `data = { go: [scene, o], visit, seats,
print }`:
- `visit`: the depth's visit as recorded on the id-ordered first hero (90-scenes.js:444-445 seeds the level from
  `recipe(depth, visit)`; graft 8);
- `seats`: the player ids in the world at the build (a leave that reached one copy before another must not change the
  party's factors);
- `print`: `netPrint()`, an FNV-1a hash of the foes (kind, `x | 0`, `y | 0`, `maxHp | 0`), the numbered things (kind,
  `x | 0`, `y | 0`) and the drops, **in build order** (C-2's `hubFingerprint` sorts, l. 143-144, so it checks the set,
  not the order the ids rely on).

Then the host reseeds its combat rolls, `rnd.reseed(HUB.seedOf('combat:' + label))`, and its world stream starts again
(3.13).

**On a client.** Depth 1 is built at the welcome on every copy (3.11). A later depth is built on the host's epoch event:
the seats set to `data.seats`, the id-ordered first hero's `visits[d] = data.visit - 1`, then `game.go(...data.go)` with
the host's own data (the first depth's `round: true` only where the host had it, so drop-ins agree). Its `enter` runs as
the host's, then `NET.adopt(data)` numbers its lists and compares `netPrint()` with `data.print`. A mismatch calls
`HUB.fail('world out of step at depth ' + d)`, which counts as that player leaving (README, Leaving); the tests require
none. An epoch event that arrives before the client's own build waits for it.

### 3.3 The host

The world is H's `worldStep` with each remote player a seat. Each seat hero has:
- `h.pid`, `h.color` (the hub's seat colour, checked against `/^#[0-9a-f]{3,8}$/i` as D does), `h.label` (the hub's name,
  cut to 12 characters, drawn as text);
- `h.net`, `NET.input(pid)` dressed as `heroAim` reads an input (20-hero.js:200-218): `aimSource: 'bot'`, `aimAt` the
  extras' aim point `g`, `worldMove` the extras' move `m` (/ 100), `padAim: null`, `lastDevice` from `v`, `assist` from `s`.

`netScene`'s host `update` is `S0.update(dt)` (C-2's `hubLevel`: the gate, the portal suppressed, `levelScene.update`,
`hubFallen()`), then `hubFallen(h)` for every other seat, then the kits received (3.9). `netProving`'s is `hubGate`,
the portal suppressed, then `S0.update` (H's `VS_scene`: falls are its lives and respawns, never `hubFallen`).

### 3.4 The server (J3)

`netJoined` on a server makes every seat remote (`ED.heroes` all players, by id). `heroKeys` returns `h.net` first
(section 4), so no local input drives any hero; `heroes[0]` is the first seat's remote hero, and `ED.hero` means it (H's
R lines: section 4). Its camera follows the first standing hero by `90-scenes.js:72`'s formula; `HUD_heroes(r)` gives
none, so every hero is on a plate (graft 6); `A.mute(true)`; its input hook runs `game.input.consumeAll()` every tick.
E.Hub never calls its `state` (hub.js:400); the harness presses nothing there (harness.html:571). It readies at its
first `levelStart` like every copy.

### 3.5 J2: the client's step

`netScene`'s and `netProving`'s client `update` is `if (hubGate(dt)) return; netClient(dt);`, never `S0.update`:

```
tuneStep(); ED.t += dt; slowMoStep(); updateUI(dt) (its return ignored: 3.10); game.input.suppress('portal')
clear the prompt triple
floorEffects(h, dt); updateHero(h, dt)            the own hero, predicted; what it spawns is its own
updateFx(dt); updateThings(L0, dt); updateDrops(dt); allies' update    under the gates (a drop's fall; no pick-up)
mechanics' update                                  under the gates, the monsters hidden (unless NET_MECH[id].sees)
torches; ambience; BUS 'step'                     under the gates (each listener filed: 3.16)
NET.apply(dt); GRID.build(ED.foes)                 births, deaths, records due at W.now; the crowd grid for the next step
for (m of ED.foes) animFoe(m, dt); updateCorpses(dt)
NET.sweep(); NET.correct(dt)
the own hero's prompts: pickupPrompt(h), the stairs' (netStairsPrompt), H's raise, G's and the execution's (their
  own 'step' listeners, for this copy's hero); reveal(L0, h, ...); the camera at 90-scenes.js:72's formula, plus the offset
```

Its interact press goes to the host in its input frames; no stairs, portal, `promptUse`, flow field or `updateFoes`
runs on a client. **The monsters hidden:** `ED.foes` an empty list and `GRID.m` an empty map for the call, put back in
`finally` (no file keeps a reference to `ED.foes` at load, and nothing assigns it: checked), so what a mechanic does to
its own hero is predicted (the gale, the launch pads, 47-mechanics-b.js:567-576, the flood) and what it does to
monsters is the host's.

**The gates** (one first line each):
- `dealDamage` (10-combat.js:104): `if (ED.net === 'client') return netEcho(tgt, hit);` (always 0; 3.7);
- `killUnit` (l. 134) and `hitThing` (l. 43): `if (ED.net === 'client') return;`;
- `updateDrops` (40-loot-core.js:605), before `if (!h || !h.alive) continue;`: `if (ED.net === 'client') continue;`.

So no hit, status, kill, loot, XP, gold, fuse or pick-up is decided on a client, whatever runs there; `BUS` `hit`,
`kill`, `bossDown`, `levelClear`, `gold` and `pickup` never fire on one. The direct writes outside these (a status's
tick, 05-elements.js:56; a hit listener's extra damage, 25-skills-core.js:62-63, 28-progression.js:328 and 422,
41-loot.js:317) are in listeners of `hit` or in monsters' updates, which never run on a client, or on the own hero,
whose life is the host's.

### 3.6 The client's own hero: input, prediction, leases, correction

**Its input frame:** `NET.input.of = () => heroInput(ED.hero)` (`PTY_NONE` while its panel is open: 3.10; its bot's
input under `?hubtest=bot`), actions `s0`-`s5`, `dodge`, `potion`, `interact`, `labels`; extras `m` (the world move ×
100, rounded: `I.worldMove || game.view.screenDirToGround(...I.move())`), `g` (the aim point `[h.tx, h.ty]` to a tenth,
so the mouse, the pad, the gyro and the touch assist are the player's own), `v` (`k`, `p` or `t`: the device), `s` (the
touch assist). About 60 to 90 B, 30 a second.

**What it predicts:** its place, roll, potion pose and casts (`updateHero` on `game.input`), with their effects (their
damage none: the echo shows a hit). **The leases:** what it spends (`ember`, `potions`, `dodges`, `cds`) is taken from
the host only from records acknowledging the input number of its last cast, drink or roll (BUS `skill`, `dodge`, and a
wrap of `drinkPotion`, 20-hero.js:394), so no orb, flask or charge flickers back.

**From the host:**
- **life**, sampled at `W.now`, so a blow lands with the swing drawn (a potion's heal shows when the host's does);
- **statuses and buffs**, from the newest record (they steer the prediction: a freeze lands as early as it can);
- **a hurt** (`hu`: a count, the angle, the knockback, a knockdown flag): a new count runs `heroReact`'s reaction on the
  own hero (20-hero.js:114, with a stand-in hit: the flash, the wince, the knock, the knockdown), its sound and rumble;
- **levels:** a higher `level` runs `gainXp`'s level-up body once per level (20-hero.js:69-71: the level, the points,
  `computeStats`, BUS `heroLevel`) and `levelUpFx(h, up)` (l. 75), then sets `xp`; the points it grants are the kit's
  (3.9), so the host's grant and the client's agree;
- **gold:** set from the record, with the coin sound and the `+n` (`updateDrops`' l. 610 feedback), no BUS `gold`;
- **a fall:** `dead` sets `h.dead`, `h.alive = false`, `h.deadAt = wallClock()` (C-2's rising count, 98-hub.js:189)
  and the dead branch of `updateHero` plays the fall (20-hero.js:245-249); clearing it runs `reviveHero` and a snap.

**The correction** is the module's (2.4), with `avatar: { kind: 'hero', get: () => ED.hero, snap }`, `snap` true while
the host's `vit` flags or the own action say a rise, a leap, an execution or G's rope or zip line (an action that owns
his place). The hero is drawn at his place plus `NET.offset()`: H's `worldDraw` hero loop calls `netDrawHero(h, r)` for
him while `ED.net` (the offset added for the draw alone), and the camera adds it too.

**Held replicas:** a foe under the own hero's execution (`m.exeBy === ED.hero`, 23-executions.js:60) and a keg he carries
or threw take no records until the host's say the same or a second passes (the module's `held`).

### 3.7 What a client shows

**Effects by their makers.** On the host, each FX verb but `FX.visual` (the verbs: 10-combat.js:201-490) and each named
maker the census files (at least `BOS_wave`, 36-bosses.js:166, and `BOS_ringWave`, l. 341, whose raw `addFx` no verb
wrap sees) is wrapped at load (`NET_MAKERS`): while `ED.net === 'host'` and no maker is already running, its call is
recorded as an `fx` birth `{ v, a: E.HubWorld.plain(args, NET.ref), o }`, `o` the owner's pid when `heroOf` of its source
is a hero. A callback a maker schedules (`game.after`, `game.every`) runs as part of that maker (J wraps both again, as
H does), so a burst's columns come with it, never twice. A client runs the maker again with its arguments dereferenced
(a unit's ref to its replica) and gates in force. A function argument (`FX.visual`'s draw, a telegraph's `then`) is
dropped: a client's copy is a visual. A raw `addFx` outside any maker is filed by the census (7.4): its function becomes a
maker, or it is listed as not shown, with why.

**Derived feedback** (no particle or sound channel):

| The host's change | A client shows |
|---|---|
| a foe's hp‰ falls | its flash (`rimT` on elites and bosses, as `foeReact`, 30-monsters-core.js:103-109) and a `damageNumber`, unless an echo flashed it in the last .3 s |
| a foe dies (`x`, why `[ang, share]`) | `netFoeGone(m, why)`: `foeDie`'s visible part only (30-monsters-core.js:129-141 and 146: the throw along the blow, the gore, the elite's sound), never its rules (l. 142-145: affixes' `onDie`, XP, kills); `foeDie` itself is untouched, so the order of its `Math.random` draws is unchanged |
| a boss's `dormant` clears | `wakeBoss(m)` (35-bosses-core.js:33: sound, shake, song, the scars notice, BUS `bossWake`, whose listeners are stings and holds) |
| an attack turns active | the swing (the record's `atk`) |
| the own hero's `hu` count | 3.6 |
| any hero's level rises | `levelUpFx` |
| `exit.open` | `scene.waystone_wakes` and its chime (90-scenes.js:471) |
| a wave | `scene.wave`'s notice |
| its own drop born at rarity 3 or more | `dropLoot`'s notice and sound (40-loot-core.js:582) |
| an event `heroFall`, `heroRaise`, `ko`, `left` | H's lines and J's `net.left`, in the reader's language |

**The echo** (graft 3): on a client, `netEcho(tgt, hit)` in `dealDamage`'s gate: when `heroOf(hit.src)` is this copy's
hero and the target is a replica that is not a hero, its flash (or `rimT`), `rig.kick(2)` and a small spark, at once;
`tgt.netEchoT = game.time`; no number, no event, 0 damage. The host's hp fall brings the number.

### 3.8 Dodge grace (graft 11)

On the host, `NET_grace` chains on a remote hero's `onBeforeHit` (20-hero.js:28, 158): a blow from a foe or a rival hero
that `heroBeforeHit` lets through, on a hero not rolling, returns 0 and waits up to `TUNE.netGrace` (.12 s of game time;
group 'Together', 01-tune.js). If a frame from that player applies a dodge press stamped (its frame's `t`) at or before
the blow's hub time, the blow is dropped; otherwise it lands through `dealDamage` again with `hit.netLanded` set to the
amount (the grace's `onBeforeHit` returns it, so neither mitigation nor the evade roll runs twice; statuses roll once,
there). The grace covers the input's travel (about 150 ms), not the view's delay (risk 5). Checked by the bot win rates
of versus (J-3) and by the deaths a minute of a remote bot against the host's in co-op (J-2).

### 3.9 The kit is the player's

Panels act on the client's hero. Its kit goes to the host whenever a panel changes it, as `W.send`:
- `{ kit: { gear, skills, slots, tree, pts }, q, pk }` at once (at most 4 a second: it changes the fight);
- `{ bag, q, pk }` at most once a second (a full bag of 40 items is about 8 KB, gear 811 B: the probe).

`q` counts this client's kit messages; `pk` is the last pick-up it has taken. The host applies the kit (`Object.assign`,
`refreshPowers`, `computeStats`, `dressHero`), then puts back the items it gave that hero by pick-ups numbered after
`pk` (kept in `h.NET_picks`), so a host-side pick-up and a kit in flight never overwrite each other (graft 4). It records
`h.kq = q` (sent in `vit`: the tests read it) and sends the event `look` (the gear's looks, for every copy's drawing).
A pick-up of a remote hero's drop is the death of that drop with `why` = his pid, plus the event `pick { n, item }` to
him: his client pushes the item (BUS `pickup`) and sets `pk = n`; one its bag has no room for goes back as
`{ drop: item }`, which the host drops at his feet. The host grants level points as `gainXp` does; the client grants
the same on the record's level (3.6), so `pts` agrees.

### 3.10 J6: panels

- `updateUI` returns `(UI.modal && !ED.net) || (DEV.paused && !DEV.steps)` (60-ui-core.js:171): the world never waits
  for a panel online; how modal panels work is unchanged. The DOM panels (Settings, languages, the character menu, the
  quarter's copy box) cannot open in a round.
- H's `heroInput` gains `ED.net && UI.top() && UI_hero() === h ? PTY_NONE :`, so a hero stands while his own panel is
  open, and a client's frames go neutral (it samples `heroInput(ED.hero)`).
- Pause, death and Settings are refused in a session already (60-ui-core.js:22). The executions' prompt already waits
  while `UI.modal` (23-executions.js:98).

### 3.11 J4: co-op, versus, the finish

`hubJoined` gains `if (HUB.mode === 'shared-world') return netJoined(info);` after `ED.round` (F's `hubRoundState()`) and
`ED.seedTag` are set. `netJoined`:
- sets `ED.net` (`'host'` when `HUB.isHost`, a server included; else `'client'`);
- builds every player's hero alike on every copy, in player-id order: co-op, `hubSeeded('hero:' + pid, () =>
  hubHero(character))` with `character = ['wanderer', 'codex', 'dan'][k % 3]`, `k` the seat's index (graft 7); versus,
  `hubSeeded('versus:' + pid, () => VS_hero('wanderer'))`, the mirror match: every seat H's trial Wanderer (a session has
  no menu);
- sets `pid`, `color`, `label`, `h.net` (host, remote seats); `ED.heroes = [own, ...others]` (a server: all, by id);
  `PTY.mode` (`'coop'` or `'versus'`, from `HUB.play`), `PTY.view = 'net'`;
- goes to depth 1 (`{ depth: 1, round: true }`), or to the Proving Grounds, on every copy at once; `HUB.ready()` comes
  at the first `levelStart` (98-hub.js:204).

**Co-op:**
- One descent: H's stairs wait for every standing hero and take the party; a client sees "Waiting for P2" from the
  level record's waiting pids.
- A fall is raised by a friend (H's hold; the fallen hero's `rz` draws the ring on every copy) or rises at the entrance
  after `ROUND_RISE` (`hubFallen(h)`).
- The King's fall (or `?hubgoal`'s waystone) reaches `hubFinish`, which gains `if (HUB.mode === 'shared-world') return
  netFinish(true);`. `netFinish(won)` does nothing on a client; on the host it sets `R0.done`, sends `HUB.finish({
  standings: [present], won, scores: { pid: kills }, stats: { pid: { depth, kills, falls, level } }, awards })` (the
  finish's stats and awards are per player, `{ id: { name: value } }`, README, Scoring; round.js:929-931; their names in
  the host's language) and the event `over` (each client sets `R0.done`; C-2's banner).
- Time-up: `hubFinal` gains `if (HUB.mode === 'shared-world') return netFinal(why);`, giving `{ standings: [present],
  won: false, scores, stats }` (E.Hub's own default would finish too, l. 325, but with no `won`, scores or per-player
  stats).

**Versus:**
- H-3's rules run on the host (`VS_scene` with `PTY.vs` set on every copy); its waves are births.
- The versus clock is H's `TUNE.vsTime` (180 s of game time) online too; the hub's own limit is the backstop. At time-up
  (`netFinal`), the ranking as it stands.
- 87-versus.js's end gains `if (ED.round) return netVersusEnd(rank);`: `finish({ standings: H's ranking as tie groups
  (KOs, then fewer falls, then the larger share of life), scores: { pid: KOs } })` and the event `over`. No result panel
  in a session; the banner names the winner with H's `versus.result.winner` and the hub's name (a draw: H's line).
- On a client, `PTY.vs`'s clock and each hero's lives and KOs are written from the records, so H's draws work unchanged.

**Leaving:** a player who leaves loses his seat (the `hero` and `vit` deaths on clients; his drops become anyone's, H's
rule). The host leaving voids the round (`host-left`), and E.Hub stops every copy.

### 3.12 Rules every copy keeps online

- **No slow motion:** `PTY_quiet(id)` returns true while `ED.net` (00-core.js:202's `slowMo` asks it first).
- **No hit stop:** `98-net.js` wraps `game.freeze` once more (`ED.net` drops it), as 01-tune.js:140-141 and
  10-combat.js:56-58 wrap it; `01-tune.js` is untouched. `HITSTOP.hard` (10-combat.js:57) calls the earlier freeze
  directly, and its one caller is `heroDie`'s drama (20-hero.js:152), whose condition gains `&& !ED.net`.
- A world that waits for one copy's player would stop everyone's: nothing online waits (panels 3.10, no pause).

### 3.13 J5: randomness

`src/emberdeep/*.js` has 989 `Math.random()`, 187 `rnd` and 23 `RNG(` or `E.rng(` (checked with `rg -o`).

| Where | How |
|---|---|
| a place's build (layouts, `populate`'s `RNG(seed + 99)` at 50-levels-core.js:449-452, mechanics' `place` and `start`, decorations, wardens, the boss) | `hubSeeded` swaps `Math.random` for `HUB.rng('build:' + label)` and reseeds `rnd` (98-hub.js:31-35): the same on every copy, checked by the print |
| the world's play on the host: AI (30-36), damage variance and crits (10-combat.js:109-112), statuses (l. 124-125), loot (`rnd`, 40-loot-core.js:587-594), patterns (`rnd`, 149 in 36-bosses.js), mechanics' timings | `netScene`'s and `netProving`'s host update runs with `Math.random` = one `HUB.rng('world:' + label)` stream, kept across steps and put back in `finally`; the `game.after` and `game.every` callbacks the host schedules run under it too; `rnd` reseeded from `HUB.seedOf('combat:' + label)` at each epoch. So the plan's J5 holds (randomness from `AIHub.rng`), and the host's world is a function of the seed and the inputs it applied, but for C-2's rise and H's respawn, which read the wall clock |
| a client's own hero (20, 22, 25-29) | prediction, corrected |
| a client's visuals: particles, trails, replayed makers, mechanics, draws | its own `Math.random`, free to differ |
| a client's births | under `hubSeeded('spawn:' + id)` with the sent palette; a custom body's own rolls may differ (cosmetic) |
| the seats' heroes | `hubSeeded('hero:' + pid)` / `('versus:' + pid)`, which also covers `E.Humanoid`'s one unseeded draw (engine l. 4766) |

### 3.14 J6: the head (`src/emberdeep.template.html`)

- `hub:multiplayer` gains `shared-world co-op 2-4` (J-2) and `shared-world versus 2-4` (J-3).
- `hub:session-goal-co-op` "Descend together and slay the Cinder King" (41 characters);
  `hub:session-howto-co-op` "WASD to move; mouse to aim; click or 1–4 for skills; E to raise a friend" (72);
  `hub:session-minutes-co-op` from J-2's measurement.
- `hub:session-goal-versus` "Knock out your rivals in the Proving Grounds" (44); `hub:session-howto-versus` "WASD to
  move; mouse to aim; click or 1–4 for skills; Space to dodge" (67); `hub:session-minutes-versus` 3 (H's clock).
- The checker takes these names (`MODE_TEXT`, catalogue-check.mjs:70; a shared world's word is its play, l. 871) and
  lengths (goal 60, howto 80: l. 54-56, 876-879). `hub:session-players` stays 1-4 (the union of the online modes' seats,
  l. 866-868), `hub:players` 1-4 (l. 894-900), `hub:session-mode` parallel, `hub:tags` at its five (l. 761).

### 3.15 Words: `98-net.lines.json` (area `net`)

`net.wait` ("Waiting for the host", while a client's epoch has not come 2 s after its own build), `net.left` ("{name}
left"), and for K's card `net.goal.co_op` and `net.goal.versus` (the head's goals as lines, in the player's language).
Versus words are H's (`versus.*`), co-op's banner C-2's (`round.*`). Each line has a note; `node tools/ed-words.mjs
--strict --files src/emberdeep/98-net.js` and `--ids` pass.

### 3.16 What runs on a client, by listener

A client runs BUS `step` for its own hero's sake. From reading (main, v0.147.0), the twelve global listeners and the one
level listener (`rg -n "BUS\.on\('step'"`; v0.148.0 adds D's `?hubtest=echo` one, 98-hub.js:422, which never runs in a
session, and moves 36-bosses.js's to l. 873) fall in three groups; the purity test (7.4) is the judge, and DESIGN.md
files each:
- **run, for the own hero:** 23-executions.js:96 (prompt and key), 26-skills-melee.js:129, 27-skills-spells.js:959,
  28-progression.js:304, 41-loot.js:99, 46-mechanics-a.js:229 (pits: the own hero's fall is predicted; a replica's is
  skipped, a line there), 47-mechanics-b.js:64 (`MKB_apply`, level scope), 93-autopilot.js:199 (the own bot), 95-perf.js:15;
- **run, visual:** 33-beasts.js:489 (fire through webs), 36-bosses.js:870 (the bosses' burning and ambience);
- **filed if the purity test flags them** (an `ED.net === 'client'` return, or a skip of replicas): 31-monsters.js:189
  (`MON_riseStep` on replicas), 33-beasts.js:308 (pounces).

H's 86-party `step` listener runs on a client only for its prompts (the raise prompt, from the fallen hero's `rz`);
raising, the leash, the frame, drop-ins and lost pads are the host's. 87-versus.js's listeners are the host's.

## 4. Seams: what J takes from C to I, and adds to their files

| Part | J takes | J adds to its files |
|---|---|---|
| C (98-hub.js, hub.js) | `hubSeeded`, `hubHero`, `hubLevel`, `hubGate`, `hubFallen`, `ED.round`, `ED.seedTag`, the chips, the banner, `ROUND_RISE`, `HUB_GOAL` | `hubJoined`, `hubFinish`, `hubFinal`: one dispatch line each; `hubFallen(h = ED.hero)`; `hubHero(c = ROUND_HERO.character)`; `hubLocal`'s `world` branch (below); `hubHud`'s rise count only for this copy's own hero, none on a server. `hub.js` (J-1): `localClient`'s welcome takes `play: L.play \|\| null` |
| D (ghost) | `hubFrame`, `hubRigState`; its ghosts skip J's frames (no string `a`) | `hubFrame(b, h = ED.hero)`, its sender state per hero (`ED.hero` keeps `HUB_TX`, others `h.HUB_tx`, sharing `HUB_TX.specs`), so D's frames stay byte for byte; the body-posing part of `hubGhostStep` (l. 300-312 at v0.148.0, from `hubRigState(s)` to the cape, less the ghost's own `G.shown` line) factored into `hubPose(body, rig, C, s, step, G)`, called by the ghosts and by J's replica heroes; a ghost also takes its stand-in's life and fall from the frame, a replica hero from `vit`. D's frames and ghost draws unchanged (7.7) |
| E (scenes) | `ED.staged` (no staging in a session: `play()` rejects), the `game.go` wrapper (a client's `go` passes: `ED.staged` is null), page.mjs's `clock(ms)` | nothing |
| F (moments) | `hubRoundState()`; moments are their own mode | J's dispatch lines go first in `hubJoined` and `hubFinal`; `hubLocal`'s `world` branch beside F's `?moment=` one |
| G (moves) | its interact moves predicted on the own hero and decided by the host; `MOV_ground` for the host's flow; G's carrier field on kegs, `rope.busy` (G's 10, "for Parts H and J"); G's posts placed on each copy's first step | the carrier in `NET_THING.keg`, `held` for a carried or thrown keg, the ropes' busy in the level record, the rope and zip line in `avatar.snap` |
| H (several heroes) | `ED.heroes`, `heroInput`, `heroKeys`, `PTY_NONE`, `AI.target`, personal loot, the stairs, raising, versus, `asHero`, `heroOf`, plates, `HUD_heroes`, `seatColor`, the census test | `heroKeys(h)`: `h.net \|\|` first (a server's first seat keeps its interact: prompts 90-scenes.js:92, raising, executions 23-executions.js:106, G's moves); `heroInput`'s panel line (3.10); `PTY_quiet` true while `ED.net`; `heroDie`'s drama `&& !ED.net`; `seatColor` takes `h.color` first; plates and rings read `h.label` before the input's name; `PTY.view` gains `'net'` (frame, leash and halves only for `'same'`; `HUD_heroes(r)` gives `[ED.hero]`, none on a server); no prompt drawn over a head with `h.net`; the worldDraw hero loop calls `netDrawHero` while `ED.net`; 86-party's step listener on a client (3.16); 87-versus.js's end line and its listeners host-only; `netGrace` among the 'Together' knobs; `98-net.js` in the census table (group R) |
| I (split) | nothing: a session is one player a device (`'net'` is not `'split'`) | nothing |
| K (after J) | — | J gives K: `netHeroOf(pid)` (each seat's hero on every copy, for `hubCardHero`), `net.goal.*` lines, `ED.round` set in a shared world, and `?hubplayers` in `hubLocal` (K then adds only `card`) |

**H's R lines in a session** (player 1's: 107 at v0.147.0; `rg -n 'ED\.hero' src/emberdeep | wc -l` gives 322 at v0.147.0,
325 at v0.148.0): `ED.hero` is this copy's own hero on a host and a client; on a server it is the first seat's remote
hero. So on a server the fallbacks that credit a sourceless hit to player 1 (30-monsters-core.js:284, 36-bosses.js:
1245-1292, 45-mechanics-core.js:61, 46-mechanics-a.js:28, 204, 823, 1138, 47-mechanics-b.js:660) credit him, and
mechanics' damage scales with his weapon (45-mechanics-core.js:76, 47-mechanics-b.js:20), as on any host with its own
player first: H's decision 17, unchanged. The round's HUD, tips, touch bar and light bar are the own hero's (none on a
server).

**`hubLocal`** (98-hub.js:23-27) gains, reading `qs` only (it runs from the join at 00-core.js:60, before this file's
`const`s exist, as its comment says): `?hubtest=round,world` gives `{ seed, mode: 'shared-world', play: qs.get('hubplay')
=== 'versus' ? 'versus' : 'co-op', players: clamp(+qs.get('hubplayers') || 2, 1, 4), limit }`: a host world with stand-in
seats, offline, for filmstrips and the census (graft 10). With `bot` every seat runs the autopilot on the host.

## 5. Every edit outside the new files (J's exception for the core files)

| File | Where | Change |
|---|---|---|
| 00-core.js | l. 60 | the join gains `world: b => NET.world(b)` and `state: b => ED.net ? NET.state(b) : hubFrame(b)` |
| 00-core.js | `ED`, l. 66-83 | `net: null` |
| 01-tune.js | the 'Together' knobs (H) | `netGrace: .12` |
| 10-combat.js | l. 43, 104, 134 | the gates |
| 19-heroes.js (H) | `heroKeys`, `heroInput`, `PTY_quiet`, `seatColor` | section 4 |
| 20-hero.js | `heroDie`'s drama | `&& !ED.net` |
| 40-loot-core.js | l. 605 | the pick-up gate |
| 60-ui-core.js | l. 171; `HUD_heroes` (H) | the return; `'net'` |
| 86-party.js, 87-versus.js (H) | | section 4 |
| 90-scenes.js | H's `worldDraw` hero loop | `netDrawHero` while `ED.net` |
| 98-hub.js | `hubLocal`, `hubHero`, `hubJoined`, `hubFallen`, `hubFinish`, `hubFinal`, the rise count (l. 23, 39, 48, 97, 107, 125, 189 at v0.147.0; 30, 46, 55, 105, 115, 133, 481 at v0.148.0); D's `hubFrame`, `hubGhostStep` | section 4 |
| 99-start.js | l. 8, 41 | `level: HUB.active ? netScene(hubLevel(levelScene)) : levelScene`, `proving: HUB.active ? netProving(VS_scene(provingScene)) : VS_scene(provingScene)`; `__ed.net` |
| content files | 31:189, 33:308, 46:229 and what the purity test flags | a client's return or a replicas' skip, each filed in DESIGN.md |
| `engine/modules/hub.js` | `localClient`, l. 195 | `play: L.play \|\| null` |
| `tools/build.mjs` | l. 168 | `modules: ['dualsense', 'hub', 'hub-world']` (a change to the build runs every suite) |

All of it is inert outside a shared world: `ED.net` is null, the wraps pass their calls through, and H's 9.3 runs stay
byte-identical.

## 6. Bandwidth against the limits

The hub's limits: 16 KB a message; 60 a second, bursts 120; 320 KB/s, bursts 640 KB (README, `send()`).

| Traffic | Size | Rate | Per copy |
|---|---|---|---|
| input frame | 60 to 90 B | 30/s | under 3 KB/s from a client |
| kit | 1 to 2 KB; the bag up to about 8 KB | on change, at most 4/s and 1/s | a few KB/s at most, mostly nothing |
| world frame | heroes 75 to 160 B each (D) + `vit` 60 to 150 B when changed; foes 556 to 579 B median, 726 to 849 B p95 at depth 3 for one hero; held to 1,150 B, past it to 2,300 B for stale records | 30/s | about 35 KB/s, at most about 70 |
| births at a depth's start | none (8.5 KB saved at depth 3) | | |
| births in play | foe about 235 B, effect about 200 B, drop about 250 B | batches at most 15/s | 2 to 10 KB/s; a wave about 25 KB in two parts |

Messages: at most 45 a second from the host, about 31 from a client. Bytes: under a quarter of the limit.

With four heroes, the heroes and their `vit` take about 600 to 800 B of a frame, so foes get the rest by priority:
those near a standing hero stay at 30 a second, far ones are refreshed less (graft 2), and the stale rule caps their
wait. Late Proving Grounds waves (about 120 foes, 3.7 KB a frame unbudgeted) and depth 5 (up to 38 areas and scorches)
are measured by J-2 and J-3 (`__ed.net.stats`, section 7.4): frame bytes p50 and p99, KB/s, near and far staleness p95
and p99, correction p95. If far foes stay stale past .25 s at p95, `frame` goes to 2,300 (two packets; E.Hub's one
`hub-packet` note): the measured choice is written in TUNING.md ("Shared world") and the plan's notes.

## 7. Tests

### 7.1 `tools/contract-test.mjs` `hubWorld(ed)` (J-1; both editions; on its `hubPage` and `hubGame` stand-ins)

A host page and two or three client pages joined to stub sessions linked by a queue with loss and lag, on one clock:
- inert outside a shared world; ids; births before records; records only when changed, with their tails and their
  refresh; `first` kinds, the budget by priority, the stale cap;
- events in order, once, at their time, chunked under 15 KB, `to` one player; epochs, `declare` and `adopt`;
- the sampler (lerp, angles, area, carry-on, no slide); held records; the sweep;
- presses counted and recovered after a lost frame, applied once, from `frame` events with duplicate `t`; the silent
  let-go; acknowledgements with their milliseconds;
- the correction (dead zone, the log shifted once, the offset fading, the snap);
- a server never calls `state`; the hidden host's `advance`; a throwing callback counted; the header's example.

### 7.2 The fixture (J-1)

`tools/fixtures/hub.html`'s shared world on `E.HubWorld`: the dots, the client's own dot predicted and corrected, a spark
born and dying each second, a 20 KB batch every 4 s; co-op and versus (dots that tag each other); its head gains
`shared-world versus 2-4`.

### 7.3 `tools/hub-sim.mjs` (no browser)

J-1, on the fixture (its matrix: shared world 2, 3 and 4, host-leave at 3, a server at 2; at 20, 60 and 144 Hz; both
editions):
- each client's view of each dot within 4 px p95 of the host's at the same hub time, never a step over three frames'
  travel; its own dot within 6 px p95;
- every press applied exactly once; every event once and in order; no fault; bytes printed; the same seed twice the same
  numbers.

J-2 adds `--page examples/emberdeep.html`: each copy is Emberdeep in `tools/page.mjs`, opened with `before: w => {
w.parent = stand-in }` (page.mjs's existing hook runs after `w.parent = w` and before the scripts, l. 133-135; graft 12),
its messages delivered with `w.dispatchEvent(new w.Event('message', { source, data }))` as hub-sim's own copies are fed
(l. 78-85), each page's clock on the virtual one (`tick`, or E's `clock(ms)` alone for a hidden page). Under
`?hubtest=bot&hubgoal=2`, 2 and 3 copies at 60 Hz, co-op:
- prints equal at depths 1 and 2 (no `HUB.fail`);
- foes on a client within 6 px p95 of the host's at the same hub time, and never moving more than the host's own motion
  over the span plus three frames' travel;
- the own hero's correction under 24 px p99;
- the heroes descending together; `won: true` before time-up;
- no page error, no fault, nothing refused.

`--quick` (co-op at 2) is the SUITES row's. About four minutes in full (each page boots in about 23 s: the probe).

### 7.4 `tools/hub-sim.mjs --page ... --census`, `--purity`, `--measure`, `--replay` (J-2)

- **Census** (graft 10): one plain page (no session) with `__ed.net.census(true)` (the makers record as on a host,
  nothing is sent), travelling with `__ed.devTravel(d)` through depths 1 to 5 under three round seed tags
  (`__ed.ED.seedTag`, as a round sets it; required), the Proving Grounds' waves 1 to 20 and a bestiary pass
  (`devSpawn`), then depths 6 to 15 and every mechanic through `DEV.mechs` (coverage, so a longer round meets nothing
  unfiled; 46-mechanics-a.js:242 reads it at `levelStart`). It fails until every thing kind is filed (`NET_THING`
  fields, a runtime factory, or static), every effect made (census mode acts as a host) was born by a maker or is filed
  as not shown with a reason (an unfiled one is named by the function that made it, a stack line, census mode only), and
  every mechanic has its `NET_MECH` entry or 'none' with why.
- **Purity:** on each client, `__ed.net.purity()` snapshots every replica after `NET.apply`; the next step, before
  `NET.apply`, any field local code changed that `apply` does not write and `NET_LOCAL[kind]` (its animation fields:
  `flash`, `rimT`, the rig's) does not list fails, naming the kind and the field.
- **Measure:** 2, 3 and 4 heroes at depths 1 to 5 and the Proving Grounds' late waves: section 6's figures, into
  TUNING.md and the plan's notes.
- **Replay:** the host keeps its applied inputs by step under `?hubtest=netlog`; a fresh page replays them from the
  epoch (the same seats, the same seeds, `game.advance(1 / 120)` with `clock(1000 / 120)` so the wall clock replays too)
  and must reach the same world hash. The host is seeded in every round (3.13), so Design 1's `?hubtest=seedhost` is not
  needed: `netlog` only keeps the log.

### 7.5 `tools/hub-test.mjs` (52in1's harness)

- `planOf` (l. 72-86 at v0.147.0, from l. 74 at v0.148.0) runs a server once per shared-world play, not once a page:
  the owner's "each shared world also with a host that has no player".
- For a page with `__ed.net`: every client applied records and births, and no copy counted a fault.
- Emberdeep's shared worlds make ten runs (co-op and versus at 2, 3 and 4, host-leave at 3, a server at 2); the fixture's
  ten more. Four copies of Emberdeep ready within 12 s of the round (its own check).

### 7.6 `tools/ed-net-test.mjs` (new; Chromium; the scripted hub `tools/fixtures/hub-host.html` at `latency=150&jitter=50&loss=5`; pictures in `check-output/net/`, read before each version lands)

1. Paired host and client screenshots at one hub time: depths 1 to 5 and the King; the same foes within 8 px.
2. A client's KeyD moves its hero on the next frame and meets the host's place within .3 s, unsnapped.
3. Its skill's bolt shows at once and its hit flashes (the echo), then the host's number and kill.
4. The stairs take both; "Waiting for" shows on the first one there.
5. Its bag open: both worlds move, its hero stands; an equip reaches the host (`kq`) and the look shows on the other
   copy; a pick-up on the host reaches its bag.
6. A server round: plates for every hero, no sound, its keys inert.
7. Versus (J-3): a KO, the standings and scores, the winner's banner.
8. A hidden host: its frame's `requestAnimationFrame` made a no-op and `document.hidden` reported true; the world still
   advances (a client's foe keeps moving) and frames still flow.
9. A bestiary pass (`devSpawn`) for `arch.net` gaps, host against client.
10. G's moves on a client: a keg carried, a rope taken, nothing jumping.
11. A filmstrip of a client's walk and fight under `?hubtest=round,world,bot&hubplayers=3` (the host's view) and of a
    client in the scripted hub.

### 7.7 Determinism and one player alone

- Prints at every depth 1 to 5 and the Proving Grounds (7.3, 7.4); `netPrint` in build order.
- Outside a session nothing changes: H's 9.3 procedure in every version (`ed-balance` digit for digit against the build
  before; `filmstrip --compare --expect-same` at the title, `#depth-3`, `#depth-5`, `#depth-11`, `#proving`, `#town` and
  `?hubtest=round`), plus `?hubtest=echo` with `--expect-same` (D's ghosts through the factored `hubPose`).

### 7.8 SUITES (`tools/test-run.mjs`)

- `['ed-net-sim', 'node tools/hub-sim.mjs --page examples/emberdeep.html --quick', ['src/emberdeep/', 'src/emberdeep.template.html', 'engine/modules/hub-world.js', 'engine/modules/hub.js', 'tools/hub-sim.mjs', 'tools/page.mjs']]`, marked `// (no browser: ...)`.
- `['ed-net-census', 'node tools/hub-sim.mjs --page examples/emberdeep.html --census', ['src/emberdeep/', 'tools/hub-sim.mjs']]` (no browser; a few minutes).
- `['ed-net', 'node tools/ed-net-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'engine/modules/hub-world.js', 'tools/ed-net-test.mjs', 'tools/fixtures/hub-host.html']]`.
- `hub-sim`'s and `hub`'s rows gain `engine/modules/hub-world.js`; `contract` covers `engine/modules/` already.

## 8. The order of work (each a minor version, numbered after `git fetch origin main` and a rebase, after I)

| Version | What lands | Head | Proof |
|---|---|---|---|
| **J-1** "E.HubWorld: one world for every player" | `engine/modules/hub-world.js`, its header and doc comments; `hubWorld` contract tests; the fixture's shared world on it (co-op and versus); hub-sim's shared-world checks; hub-test's server run per play; `localClient`'s `play`; `engine/modules/README.md`, API.md's modules list, AI_GUIDE.md's modules line, AGENTS.md's 52in1 row | the fixture's | contract on both editions; hub-sim's matrix; the fixture's harness runs (`node tools/hub-test.mjs --mode shared-world`) |
| **J-2** "Emberdeep's shared-world co-op" (may split: J-2a the world, the view and the server; J-2b prediction, correction, echo, kit, grace, feedback) | `98-net.js` and its lines, section 5's edits but versus, D's two factorings, the head's co-op line and card lines, hub-sim `--page`, `--census`, `--purity`, `--measure`, `--replay`, `ed-net-test` 1-6, 8-11, DESIGN.md "A shared world (52in1)", TUNING.md "Shared world" | `shared-world co-op 2-4` and its card | co-op 2, 3, 4, host-leave 3, server 2 in the harness; the census and purity clean; minutes measured; H's 9.3 |
| **J-3** "Emberdeep's shared-world versus" | `netProving`, `netVersusEnd`, the versus records, `ed-net-test` 7, a bot run of 30 rounds (win rates host against remote) | `shared-world versus 2-4` and its card | versus 2, 3, 4, host-leave 3, server 2; `npm run test:catalogue` |

If J-2 is split, J-2a's sim deals the shared world itself (hub-sim's round takes the mode from its own matrix); if
`createRound` will not deal a mode the hello did not name, J-2a lands the head's co-op line too, and says in its pull
request that the own hero answers a round trip late until J-2b (the README asks for at once).

Each version follows CLAUDE.md:
- `node tools/version.mjs X.Y.0`; the changelog's lines (the module under **Engine**, Emberdeep under **Emberdeep**, the
  suites under **Tools**, the plan and DESIGN.md under **Docs**);
- the build (`node tools/build.mjs`) and `npm run test:changed` (it rebuilds first);
- while working: `node tools/ed-syntax.mjs --all`, `npm run doctrine:check` (the module's manual budget, the API
  boundary: no `_` members), `node tools/api-index.mjs --missing`, `node tools/map-check.mjs`, `node tools/ed-words.mjs
  --ids`, `node tools/hub-sim.mjs --page examples/emberdeep.html --quick`;
- push, a squash merge titled `vX.Y.Z: what it does`, the full `npm test` in the background, a failure fixed forward;
- the plan's Progress row J and its notes (measured figures, the catalogue's offline notes); filmstrips of a client's
  walk and fight, and the screenshots of 7.6, read before landing. The online catalogue check on the package is Part L's.

## 9. Files

- **New:** `engine/modules/hub-world.js`; `src/emberdeep/98-net.js` and `98-net.lines.json`; `tools/ed-net-test.mjs`.
- **Changed:** section 5's sources; `src/emberdeep.template.html`; `tools/fixtures/hub.html`, `tools/hub-sim.mjs`,
  `tools/hub-test.mjs`, `tools/contract-test.mjs`, `tools/test-run.mjs`, `tools/build.mjs`; the docs:
  `engine/modules/README.md`, `API.md`, `AI_GUIDE.md`, `src/emberdeep/DESIGN.md` (its Sessions section's "a shared world
  must make them non-modal: Part J" replaced), `src/emberdeep/TUNING.md`, `docs/HANDOFF-52IN1.md`, `docs/DECISIONS.md`,
  `AGENTS.md`, `CHANGELOG.md`.
- **The engine:** no change; the module runs after either edition.

## 10. Decisions to log (`docs/DECISIONS.md`; numbers settled at each rebase)

1. **The scheme:** absolute records with tails and a refresh, unreliable; births, deaths and events reliable and timed;
   no acknowledged deltas or keyframes (hub-design 7.2's dropped); the plan's "only what changed" read as "only records
   that changed".
2. **Every copy builds the same place:** the epoch with its visit and seats, the build with seats by player id, the print
   in build order; a client that differs fails (`HUB.fail`, which counts as leaving).
3. **A client decides nothing:** the gates, the sweep, the monsters hidden from a client's mechanics, the makers run
   again as visuals, derived feedback, the echo.
4. **Prediction without replay:** the own hero only; the leases; life at the view's time, statuses at once; the
   correction with the log shifted and the drawn offset; held replicas. (Hub-design 7.2's replay is impossible:
   `updateHero` cannot be rewound.)
5. **Inputs** from `frame` events, presses counted, a silent player let go after .5 s.
6. **Priority by distance under the frame budget,** the stale cap, the measured budget.
7. **The kit is the player's,** with `q` and the pick-ups merged back by `pk`.
8. **Panels never stop the world online;** the hero stands.
9. **No slow motion, hit stop or death drama online.**
10. **Effects by their makers' names and arguments;** no particle or sound channel.
11. **Dodge grace** for remote heroes, `TUNE.netGrace` .12 s.
12. **Randomness:** the host's step and its timers on `HUB.rng('world:' + label)`, `rnd` per epoch (the plan's J5).
13. **Characters:** co-op by seat (Wanderer, Codex, Dan), versus the mirror Wanderer; versus on H's clock.
14. **The server:** plates, mute, no keys, the camera on the first standing hero.
15. **The hidden host** stepped from a timer.
16. **hub-test runs a server for each shared-world play.**
17. **Test flags:** `?hubtest=world` with `hubplayers` and `hubplay`, `netlog` (with D158's); E.Hub's local round takes
    `play`.
18. **The head:** the two modes and their card lines and minutes.
19. **J's exception for the core files:** section 5, each line inert outside a shared world.

## 11. Risks

1. **Code that runs on a client and moves replicas** (the step listeners, the mechanics' level listeners, things):
   the gates stop decisions, `NET.apply` overwrites records each step, the sweep removes spawns, the monsters are hidden
   from mechanics; the purity test and the paired screenshots find the rest, each filed in DESIGN.md.
2. **Effects and bodies a client cannot make** (raw `addFx` at 14 skill sites in 26, 27 and 29 and 3 boss sites in 36,
   `FX.visual`, custom bodies' fields): the census fails until each is filed; `arch.net` for bodies.
3. **A build that differs** (an `enter` drawing from an unseeded source, a later part's draw that depends on the party):
   the print at every depth catches it before release; at run time it fails that copy.
4. **The own hero runs about .3 s ahead of the world drawn:** a shot can look like a miss and hit. The echo answers at
   once; accepted for co-op hack-and-slash, measured.
5. **Blows seen late:** a remote player sees a wind-up about .29 s after the host starts it (the host's lag p90 186 ms
   plus the .1 s delay, hub-design 7.6), and the grace covers only the input's travel. Measured (remote deaths a minute
   against the host's, versus win rates); `netGrace` is a knob; a longer grace is the follow-up if they differ.
6. **Four or five copies of a 4 MB page in one harness page:** a client's step is lighter (no AI, no flow field); the
   harness asks only for what the page can draw (l. 610-612); readiness at 4 is checked.
7. **Four heroes and late waves saturate the frame:** far foes refresh slower; measured; the budget may go to two
   packets.
8. **Reliable messages wait behind a lost one** (a few hundred ms): births and kits come late, never wrong.
9. **A stalled stairs:** one player idle in his bag holds the descent (H's rule); a session timeout is a later call.
10. **D to I moving a seam** (`hubFrame`'s state, `hubGhostStep`, `heroKeys`, `PTY.view`, plates, G's carrier field):
    J-1 and J-2 start by checking each against main and write any change in the plan's notes.
11. **The play file's budget** (14.5 MiB, D125): the module rides in every page that carries `hub` and in the all-modules
    editions; J-1 measures what it adds.
12. **The replay** reads the wall clock for rises and respawns: the page's clock is the virtual one, so it replays; a
    window with no fall is the fallback if it does not.

## 12. What J leaves for later

A jitter buffer for remote heroes' inputs (if the own hero's correction p95 is over 6 px), an ally adopted from the own
cast instead of swept, lag compensation for dodges beyond the grace, and joining a shared world in progress (the hub has
no late joins).

## 13. Errors in the two designs, fixed here (do not copy the originals)

**Design 1:**
1. "No key is `a` or `c`" was false for client frames: its extras carried the aim point as `a`. It passed D's ghosts only
   because they want a string `a` (98-hub.js:282 at v0.148.0). The aim is `g` here, and no extra uses `a`, `c` or a
   name E.Hub's Track reads.
2. "Ids in build order, checked by `hubFingerprint(false)`": that fingerprint sorts the foes and the drops (98-hub.js:
   143-144), so it checks the set, not the order the ids rely on. `netPrint` hashes the lists in build order, things
   included.
3. The correction never shifted the stored positions, so each acknowledgement measured the same error again for a round
   trip and the hero overshot. Fixed by graft 1 (2.4), with the moment compared taken from the acknowledgement's
   milliseconds.
4. J5: "`Math.random` stays unseeded as the protocol says": the README only says the client does not seed it; the plan's
   J5 asks for `AIHub.rng`. The host's step, its timers and its combat rolls run on the round's streams here (3.13),
   logged.
5. `page.mjs` needs no `o.parent` or `page.message`: `o.before(window)` already runs after `w.parent = w`
   (tools/page.mjs:133-135).
6. The kit is not "about 1 KB": the gear alone is 811 B and an item about 195 B, so a full bag is about 8 KB. The bag
   travels apart, at most once a second.
7. Records sent only "when changed" left a lost last change stale until the 1 s refresh, then a jump: the tails fix it.
8. Line numbers: `E.Humanoid`'s unseeded draw is at engine l. 4766 (not 4763); `DAN_broodling` at 22-char-dan.js:363
   (not 362).

**Design 2 (where its grafts are taken):**
1. `hubLocal` read `HUB_TEST`, which throws a ReferenceError: `hubLocal` runs from the join at 00-core.js:60 before
   98-hub.js's `const`s exist (98-hub.js:18, its comment at l. 20-22). J's branch reads `qs`, as l. 24 does.
2. "`hubFinal` returns a score, which a shared world's finish would refuse": false. `finish()` makes the standings whole
   from the players present and passes the stats (hub.js:484-490); what is missing is `won`, the scores and the
   per-player stats.
3. "D's `HUB.others(ED.depth)` never lists it": D calls `HUB.others()` with no area (98-hub.js:280 at v0.148.0),
   listing every player; its ghosts skip these frames by the type of `a` (l. 282).
4. A server's first seat: `h.bot` fixes movement only. H's `heroKeys(heroes[0])` is `game.input`, so its interact
   (prompts, 90-scenes.js:92; raising; executions, 23-executions.js:106; G's moves) died. `heroKeys` returns `h.net`
   first here.
5. `PTY.view = 'same'` on a server turned on H's frame and leash, leashing remote heroes to the server's viewport. It is
   `'net'` everywhere.
6. No rule for slow motion and hit stop online: H keeps 'bossdown' and the last fall's 'death', and `game.freeze`
   (01-tune.js:140-141) froze the host's world while clients predicted at full speed. Section 3.12.
7. Inputs through `S.track(id).since()`: `Track.push` drops a frame with the same `t` (hub.js:128), and frames owed in one
   tick share one `t` (hub.js:402). Inputs come from `S.on('frame')` here (hub.js:452).
8. Mechanics never updated on a client, then `BUS.clear('level')`: the own hero was never pushed by the gale, launched
   by a pad (47-mechanics-b.js:567-576) or slowed by the flood, and the mechanics' `'level'` draw listeners
   (47-mechanics-b.js:417) went too. Here they run with the monsters hidden.
9. 200 B a frame of cosmetics could not carry the emitters (`P.add` alone has 144 call sites) and effects as puppets
   lost their own trails: effects are their makers run again here, particles made on each copy.
10. Its network input had no `rumble` or `label`, which H's rumble and key-label lines call through `heroKeys`: the
    module's input has both (2.5).
11. Gates in 10-combat.js and 45-mechanics-core.js reading `NET`, a `const` of a later file, risk a temporal-dead-zone
    error at load: the flag is `ED.net` here, on `00-core.js`'s `ED`.
12. Engine l. 4763 is 4766.
