# Handoff: the hero's moves

> **Status (2026-12-19): every item is built**, Part 0 to Part H, and each can be tried in the playground
> ([Progress](#progress) says in which pull request, and the switch that turns it on), and the one circuit through the
> yard is run whole ([The bigger playground](#the-bigger-playground)). Left: [the owner's calls](#the-owners-calls-open).
> **One agent has the whole plan since 2026-12-19** (the owner's word; three shared it until then).
> [Working on it side by side](#working-on-it-side-by-side) says what that changes, the names the moves share, and what
> to read.
> Audited on 2026-12-18 against the code at v0.170.2 (the engine, the playground, the suites, the controls standard,
> the 52in1 plan): what it said of the engine that the code does not bear out is corrected where it stood, and what it
> left out is in [What every part stands on](#what-every-part-stands-on), [Part 0](#part-0-mend-first) and
> [The owner's calls, open](#the-owners-calls-open).
> Written 2026-12-17 at v0.170.1. The owner's goal: one core character that fits almost any game made on the engine (a
> platformer, an action RPG, a town to roam like a crime sandbox, a stealth game, a farm) and looks great doing it, its
> movement so fluid that moving is fun for its own sake, as the first courtyard of Super Mario 64 is. General movement
> and answers to the world come first; a few attacks are enough. It is the engine's standard figure (`E.Humanoid`) that
> learns them, so every game made with it has them; Emberdeep's other heroes, bodies of their own, take what fits them.
> Each move is tried in the playground (Emberdeep's Gallery, PLAYGROUND: `examples/emberdeep.html#playground`, D259),
> where a builder is sent to see what a body can do, and the owner judges it there, on 52in1, once its build is handed
> in (by hand, a part at a time: [How a move lands](#how-a-move-lands), 5).

**Where it comes from.** On 2026-12-17, at the owner's word, two briefs went to four models. The first (what the engine
is, what the hero does today, the goal, and six questions: missing movement, reactions, things in the world, what makes
movement fun, the best-loved moves in games, the bigger playground) went to Grok 4.7 and MetaMuse 1.3
(`muse-spark-1.3`) first; GPT 6.3 Astra (high) and Gemini Carbon 4 (high) then made the list to include, with the
first two answers in hand. The second (the controller, and the animation system as it is) went to all four at once.
Every suggestion was checked against the engine: about a dozen were already there (Part A), the rest are this plan or
[Later, and left out](#later-and-left-out). Each item says who asked for it, by the shortest name: Grok, Muse, Astra,
Carbon, or all four.

**What the hero has** (v0.170.0; the playground shows it, but for what the next paragraph names): a run whose speed is
the stick's push, with weight, a skid, a natural gait, sprinting with stamina, crouching, crawling, sneaking, limping,
wading, its feet on stairs, strafing a lock; a jump, double and triple jumps, a long jump, a backflip, a side flip, a
wall kick (and, from the side, a wall slide), a ground pound, a dive into a belly slide and a roll out (a wall met in
the dive's flight bonks it), stomps; ledges (hanging, shimmying round corners, lowering to hang, climbing up, kicking
away), poles, monkey bars and ropes hand over hand, a rope swing (pumped, let go with its speed), a zip line, vaulting
and hopping down; swimming at the surface and climbing out onto a low bank; carrying, throwing, setting down, pushing
and pulling crates; riding a raft and a lift (a solid that moves carries what stands on it: section 21g); a lever, a
chest, a herb, a bench, an axe, a rod, a bow, a twirl; a sword combo, a spin cut, a block and parry, a dodge roll, a
roll out of a fall landed at a run; pushing at a wall run into head-on, teetering at a drop, arms out on a beam,
flailing in a long fall, a flinch and a shove when hit, knocked out and getting up, panting when out of breath; idling
(glancing, stretching, tapping a foot, sitting, dozing) with a head that looks at things.

**Whose each of these is** (the audit, 2026-12-18; it decides what a game made on the engine gets, and B11's lists):
- **One body's only.** The Platformer alone has the wall slide, and much of Parts C to E already: ladders, slopes with
  momentum, ice, conveyors, springs and crumbling blocks (a tile's `friction`, `carry`, `bounce`, `crumble`), one-way
  and moving platforms, a jump cut short by letting go (`cut`), a ceiling that stops a jump (`hitCeiling`), a crouch
  into a box half as tall, swimming under water, a landing squashed by its speed, a dash, air jumps, a wall cling
  (sections 16 to 16c). The Mover alone has the weighted run, the sprint and its stamina, sneaking, limping, wading,
  the lock, poles, the zip line, the vault and the hop down, crates pushed and pulled, the dodge roll, the beam and
  the panting. Where this plan gives the Mover what the Platformer has, it takes the Platformer's names, as sections
  17e to 17p did.
- **The playground's own code, and the Wanderer's alone** (`93-playground.js`: its poses, its `find` machine, its
  clips): the lever, the chest, the herb, the bench, the axe, the rod, the bow, the spin cut, the guard's block and
  parry (the bow and the guard run on the engine's aim and guard since #484), and since v0.170.2 the use
  button and the stick's turn that twirls. The sword combo is the
  engine's `E.Attack` and `E.Combo`, wired by the page; the feet on stairs are the body's `stepDown` and the rig
  state `ground`, both passed by the page. None of these is `E.Mover`'s: a game made on the engine has none of them
  until Parts F and G move them into it.
- **In the engine, and not to be done in the yard today**: climbing any wall and gliding (A1, A2), and five the first
  writing missed (A4 to A9): sneaking, the hop down, the vault at the blocks built for it, the climb onto a bank, the
  dive from the ground; on the side course the Platformer's ladders, slopes, ice and conveyors.

**How it is animated today** (section 11, `E.Humanoid`; `src/mocap/mocap.js`): one procedural poser. Each step the
figure reads the body's state and moves some thirty weights toward their targets at rates chosen move by move (crouch,
sprint, hang, landing, gait...); the joints are positions in its own frame; one named pose at a time blends in from a
registry (`E.Humanoid.pose`); knees and elbows are placed from where feet and hands should be; the walk's phase comes
from the length of the step; a cape and hair are simulated points and the head looks on its own. Captured clips play
by name over it, whole or the upper body only, and own the body until they end. There is no order of layers, no
general system of contacts or of added reactions, no matching of a move's end to the run's step, and no bus of events
but the clips' cues: Part B builds them, before the new moves. What is there to build on, and what the first writing
did not say: the weights' rates and a clip's fades are in seconds of game time (`dt`), and a game snaps a pose at once
with `rig.update(0, ...)` or `rig.update(1, ...)`; a move that takes the body for a time is an `E.Action` (section 17b:
its beats, the beat that may be cut short, the window in which hits miss, its pose each step), which is half of B2
already; `E.ik3` is the two-bone solve; `rig.debug(r)` draws the skeleton; the natural gait (state `gait`) plants its
feet, and with the state `ground` stands each on its own height. And a pose here is not only a picture: games read
the joints ([What every part stands on](#what-every-part-stands-on), 2).

**What is missing**, in one line: the frame the moves are built in (Part B), the joins between the moves (landing,
recovering, steering in the air), ground that is not flat (slopes, ice, low ceilings: the ground views have no slope,
no ceiling and one height of body; a moving floor carries the body already, and only its pose is missing), the rest of
a climb and of the water (ladders, reaching for a lip, going in and under, treading: the ground views' water has no
depth), the controller's room for what a game adds and the everyday verbs a town and a dungeon share (doors, switches,
carrying by weight, setting down, turning to face), and reactions that make the body answer the world.

## How a move lands

Every item below lands the same way, in a pull request of its own or, where two items are one change in the code, in
one they share (the gait's clock with the rise into stride, B6 and C1). No version and no changelog with it: those
change at a release (`CLAUDE.md`).

1. **In the engine**, procedural first: a state of the body (`E.Mover`, sections 17 to 17q, or the Platformer, 16b to
   16f) and its pose (`E.Humanoid`, section 11), for any body size, in every view, through Part B's frame (an action
   with its mask, its contacts, its events). A captured clip only where a motion is too human to fake (a hand on a
   handle, food to the mouth), and then through the same action slot, with its hands and feet placed by the contacts.
   **Behind a switch, always**, so that a new option on an existing class defaults to today's behavior and every kit, lab
   and Emberdeep plays exactly as before: a move by an option of the body, as `climbAny`, `glide`, `acrobatics` and `analog` are; a change to how the
   figure itself moves by a state key, a rig's option or `E.style`, as `gait` is. Which of them later become the
   default is the owner's, a decision each ([What every part stands on](#what-every-part-stands-on), 1). A reaction that
   only shows comes with `lively`, whose own contract is that it never changes how the body moves (sections 16c, 17g);
   one that moves the body (a stumble, a slip, a hop off hot ground, a breakfall, the bonk) comes with a switch of its
   own. In a section of its own, so it reads apart and the figure works with it left out (a builder's copy can drop it;
   the kit diet, which did, retired with D274). A doc comment for every name, its section's header for its options.
2. **In the playground**: a station, a sign over it and its words (three lines a station today: `playground.sign.*`,
   `playground.say.*` and `playground.now.*` in `93-playground.lines.json`; lines, and no more than lines: nothing is
   laid out for another language until the owner starts translations, D261), on every hero, at an address a tool can
   open ([The bigger playground](#the-bigger-playground)). The playground's files are one agent's, IY's: the others'
   pull requests say what to build there ([The rules for each of you](#the-rules-for-each-of-you), 3 and 4). A body
   that cannot do a move skips it (the BODY CONTRACT of `18-characters.js`: B11); mass is the only thing that changes
   a shared move's timing.
3. **Checked**: the pull request's `tests` job, which for any change to the engine is every suite (the table in
   `tools/test-run.mjs`; 11 to 14 minutes on 2026-12-18), because far more than `ed-playground` holds these sections:
   the bodies' moves (`moves`: every file of `tools/moves/`), `traversal`, the rig's (`clips`, `mocap` and `contract`),
   Emberdeep's (`ed-moves`, `ed-character`, `ed-codex`, `ed-reel`, `ed-party-sim`) and
   every kit's. Beside them the move's own test (a file of `tools/moves/`, where the bodies' move suites are: `moves`
   runs them all), with the case each of those suites has (off by default: its rig state has no new key, and nothing
   else changes); Part B's checks that need no pixels (a locked foot's drift, a hand's distance from its target, the
   limbs' lengths, the time from a press to the first shift of weight: until B12 has them, the move's own test
   measures it); a filmstrip at real size (`--scale 1`) in each of the yard's four views (`?view=iso`, `threequarter`,
   `topdown`, `brawler`: a strip is one view, so four runs; the side course is `side`), repeatable
   (`node tools/filmstrip.mjs ... --seed 1`), with `--compare <the page before> --expect-same` for whatever the change
   must not have touched; and the rules of feel below.
4. **Written down once** (the owner's pass for agents, 2026-12-18: each move used to be described in full in four places,
   and an agent had to read past all of it). The whole of it goes in **its section's header in the engine**: what it does,
   its options and their numbers, what to read, what wins over it, an example. A doc comment for every public name gives
   the index its lines (a field the section reads is there too, with the header's sentence for it). The card (`API.md`,
   Bodies) gets **one row of the Mover's or the Platformer's table**: the option, what the body does then in a short
   sentence, what to read, the section; a check fails when the row names what the engine hasn't. **The guide (`AI_GUIDE.md`)
   gets nothing**: the bodies' part of it has gone into the headers. Beside those, only where the item changes what they are for: the clip card
   (`docs/CLIPS.md`), `docs/CHARACTERS.md` and the BODY CONTRACT, `docs/CONTROLS.md` (Part F), Emberdeep's `DESIGN.md`
   (The playground: a line); and your line in [Progress](#progress).
5. **Judged by the owner**, on 52in1, in the playground's new version. A build reaches 52in1 by hand, never on a
   merge (`git show c90d6af:docs/HANDOFF-52IN1.md`, Part M: `node tools/package.mjs --check` on a clean main, about 45 minutes, then
   the owner's own ingest and push); the build there, v0.171.9 (2026-12-18), has the playground and not yet Part A's
   stations (v0.173.0). So what is judged there is a hand-in: a part, or a few moves, at a time. Until one
   goes in, a move is judged from its filmstrips and from its page in the repository. A move goes into Emberdeep's
   game ("as in the game") only at the owner's word, one at a time ("I like the new run, but not the new swing"), each
   such word noted in this plan's Progress; what that costs is a list of its own
   ([What every part stands on](#what-every-part-stands-on), 8).

**What it costs.** A change to the engine runs all 64 jobs of the suites, a change to the playground's files 41 of them,
a doc the four quick checks (2026-12-18; `npm run test:which` says it for the change you have). So an item is a pull
request of its own; only stations are worth landing a few at a time.

## What every part stands on

What the first writing did not say, found by reading the code on 2026-12-18. Each binds every part below.

1. **Today's figure stays.** The rule above is one reason. The other is this plan's own step 5: the playground's "as
   in the game" version and its "new moves" version draw the same class, `E.Humanoid`, so a change to the base poser
   with no switch lands in the game the day it merges and leaves the owner nothing to judge it against (D259: "a new
   run can be judged beside the game's"). So Part B's frame and Part C's feel come behind a state key, as the natural
   gait does (the state's `gait`, else the rig's own option, else `E.style.gait`; 0 is today's walk, untouched), the
   playground's new version turns each on, and each default changed afterwards is a decision of the owner's. The same
   holds for the Mover: a tap that hops (C5), air control by commitment (rule 5) and a bonk off a sprint (C6) change
   every scripted jump in the suites and every game on the Mover unless they are options.
2. **A pose is not only a picture.** Shots, bolts and strikes leave from `rig.hand()` and `rig.tip()` (Emberdeep's
   skills and monsters, and the 3D action kit's strikes); every humanoid monster's reach is measured on a
   spare rig with `rig.update(1, ...)` (`30-monsters-core.js`, and the 3D action kit the same way); `checkRig` fails a
   body whose hand or tip moves more than .01 with a look, "so a look would move a shot". So an added breath, a
   spring, a carried blend or a locked foot (B4, B5, B7, B9) changes play and replays in those games unless `hand()`
   and `tip()` stay where the solve has them while an attack or a cast is on. `rig.update(0, ...)` and
   `rig.update(1, ...)` must still snap the whole pose, which a carried blend would break: the frame needs a public
   way to empty every weight, spring and carried offset at once. That is the open call D174 (the Wanderer's bolt
   leaves up to 8 units off after a calm pose, "the fix is a small public engine way to empty them, in both
   editions"): Part B settles it, in B2. Kept as they are: `E.Humanoid.pose(id, (J, w, rig) => ...)`, a class that
   extends the Humanoid (a game's own; none in the repository since D274), and game code that writes `rig.J` after
   `update` (Emberdeep's flask).
3. **Time is game time.** Every rate here is in seconds of `dt`, and a step is 1/120 s times the game's `timeScale`:
   slow motion makes steps shorter, never fewer, and a pause still runs them with `dt` 0 (section 10). So a blend, a
   tap, a hold and a window are measured in game seconds, never in the wall clock and never as a count of steps: a
   count would finish during a pause, and would run four times fast against the body in the slow motion B12 judges
   by. Input's own clock keeps game time too (D105). Where the four answers said "four to ten steps", read .03 to .08
   s. A choice left to chance (which fidget) comes from the rig's own seeded stream, never `Math.random`: sections 11
   and 16b to 17q draw it once, in the figure's constructor, and the suites hold the fidgets' order.
4. **One 2D engine, and the 3D engine.** The agent edition, the copy cut down by hand, is gone since 2026-12-19 (the owner's
   call): nothing is ported to it, and no suite runs twice. A suite loads the engine with `load({ ... })`, no edition's
   name before the options. The 3D engine has no figure of its own: it draws `E.Humanoid` from `rig.J`, so a change to the
   poser reaches the 3D kits, and a new move of the Mover's does not.
5. **Three bodies, two of them no Humanoid.** The Wanderer is an `E.Humanoid`; Codex is `CodexRig`, a floating folio
   with detached gauntlets and no legs; Dan is `DanRig`, on reverse-kneed legs of three bones. In the playground's new
   version one Mover, with one set of numbers, drives all three through `rigState()`. Locked feet and a two-bone reach
   (B7, B8) fit the first alone; for the other two every new state key is a line in a rig of their own and a row of
   `CHAR_STATES` (`18-characters.js`; `npm run character:check`), and the plan's "on every hero" means that work, or
   a body that skips the move by its contract.
6. **What the playground's file pins.** `tools/ed-party-sim.mjs` counts the literal `ED.hero` and `game.input` in
   `93-playground.js` (5 and 6 today, comments included), `tools/ed-words.mjs` wants a key line's action to be a key
   of a `..._INPUT` or `..._KEYS` literal, and `ed-playground` presses its keys by name. A station, a key or a tool's overlay changes each.
7. **Online, and replays.** Each copy of a shared world derives a hero's animation from the rig state that is sent
   (`hubFrame`, `98-hub.js`: his place, facing and speed, and each scalar key of his rig state; arrays and objects are
   dropped; a move travels as one numbered code): a new scalar key travels by itself (what it may be: [The names you
   share](#the-names-you-share)), a contact (a point and a window) does not, and the host's copy of a pose decides
   where a shot leaves. A session records the inputs and a checksum of `game.stateHash()`, not events (section 23):
   B10's events are derived again on a replay, with nothing to log them into, and "the same on every replay" is
   checked by putting the mover's and the rig's state into the playground's `stateHash`. B13's "draws less" is drawing
   only: where a hand feeds play, or a copy has no camera at all (a host's), nothing is left unsolved.
8. **Into Emberdeep's game.** Emberdeep keeps its own controller: no `E.Mover` ever holds its hero, and a move comes
   in as a pose, or as a hero action under the game's own keys (D172; `24-moves.js`). The game has no jump (✕ is the
   dodge) and no pad button free (□ △ ○ L1 R1 R2 the skills, L2 the potion, the d-pad the map, labels, portal and
   use, the right stick the aim). What a move owes there: its row, `def('moves', id, { ... })` (`18-characters.js`, "one
   row a move": its pose for both bodies of their own, the checks, the other screens, the gallery, its stage), a place in
   `NET_ACTS` if it has a press, the hero taken as `h` (the party's census), the autopilot, the reel's moments and `TUNING.md`'s table of them, and the covers' chosen
   seconds read again (D241). Part G of `git show c90d6af:docs/HANDOFF-52IN1.md` is the record of the first eight.
9. **Three large pieces of engine work, not one**, each in the tile map: slopes (D1), clearance
   (D6: a body's height by its stance, and a ceiling), and water with depth (E8).

## The rules of feel

Every move, old and new, is held to these (the four answers agree on most; where one alone said it, it is named):

1. **Answer on the next step.** The first shift of weight shows on the tick after the press. A jump pressed a little
   early still happens (the buffer: 0.12 s in the Mover today, 0.13 in the Platformer) and one pressed just after
   walking off an edge too (coyote: 0.1 s and 0.09). Never wait for an anticipation to finish, and never hold back a
   take-off to read how long a button is held: where one button has a tap and a hold, the tap's move starts on the
   press and the hold changes it as it goes (C5's jump), or the plan names the tap as this rule's exception (F3).
2. **Anticipate without delay.** The squash of a jump happens as the body rises, not before it; a start leans into the
   first step; a heavy lift or a charged blow may take longer, ordinary movement never.
3. **Keep momentum until something spends it.** Run feeds jump, jump feeds dive, dive feeds slide, slide feeds roll, roll
   feeds run. A skid, a hard landing, a wall and a hit spend speed; a change of animation never does.
4. **Every move has more than one way out**, chosen by the stick: held, the recovery runs straight on (a landing's first
   step is the run's, a roll rises into stride, a vault carries over); let go, it settles and stands. Held to this
   too are the actions there are (section 17b): the climb up is .9 s and lets go in its first beat alone, the vault
   .5 s with no way out, the get-up a second. Each is given its ways out with C1, or named as rule 2's heavy move.
5. **Air control by commitment**: generous on the ordinary jumps, little on a long jump, a dive, a wall kick or a pound,
   so a choice of move has a cost (Carbon, Muse).
6. **One curve, never buckets.** A step down, a soft landing, a deep one and the three-point landing are one scale of the
   speed met; a disturbance, a correction, a stumble and a knockdown are another; a light lift, a two-handed one and a
   haul another. Nearly the same event never draws entirely different poses.
7. **Contact convinces.** Hands stay on ledges, handles, ropes and loads; feet stay planted, on moving ground too; a hand
   reaches before a thing moves and lets go after its work is done.
8. **Design for thirty pixels.** Limbs clear of the torso (from above, a hand in front of the chest disappears), elbows
   and knees out, extremes held three or four frames, big changes of height. A pose should read as a black silhouette;
   the three blows of a combo go to three different sides (Grok, Carbon).
9. **The parts finish at different times.** The head leads, the chest turns, the hips follow, the feet find support,
   hair, cape and the scholar's paper edges settle last, bounded and the same every time.
10. **The camera is not the body.** Poses, contacts and facing live in the world: turning the view never restarts a move
    or slides a planted foot, and no pose changes with the view. A shadow on the ground under a body in the air is what
    shows its height from above. Two to four frames of hit-stop sell a parry or a stomp (`game.freeze(s)`, which
    takes seconds: .03 to .07).
11. **The controller is in charge.** Animation obeys collision, clearance, traction, which hands are free and what holds
    the body up: no standing up under a low ceiling, no foot planted on air, no clip moving the body through a wall.
    (In the ground views there is no ceiling to obey yet, and a body is one height whatever its stance: D6.)
12. **The same inputs give the same motion.** Blends, taps and holds are measured in game time (`dt`), never in
    seconds of the wall clock, and not as a count of steps either, which a pause and slow motion would break
    ([What every part stands on](#what-every-part-stands-on), 3); idle life may choose among its fidgets, from the
    rig's own seeded stream; a jump never varies.

## Part 0. Mend first

**0.21 to 0.26: six faults of the engine, open.** Found while Part A's stations were measured, and each shown again in
Node on 2026-12-18, at 729fb26e. They are faults and no moves: mend each with no switch, its case in a test. 0.21 to 0.25
are TM's (the Platformer and its map), 0.26 is P's ([who they are](#working-on-it-side-by-side)).

- **0.21. Down on a ladder's top crouches and never climbs down**, with `crouch` on: the crouch takes the step
  (`_travStep`, section 16c) before the ladder's code in `update` is reached. Two seconds of down: still on top; with
  `crouch` off he climbs down. *Mended:* no crouch starts with a ladder under his feet, so down climbs down it, with
  `momentum` too (it ducks as `crouch` does).
- **0.22. With `momentum` a body at rest on a slope cannot start up it**: the slope's push makes its speed the other way,
  which the stick's own way takes for a turn and brakes to nothing, every step (`_travStep`). Two seconds of the stick
  up the slope: 0 units; with `momentum` off, 195. *Mended:* a turn is his own speed against the stick, and a slope's
  push alone is none: 183 up a slope of one cell to a row in two seconds, 185 with `momentum` off.
- **0.23. A belt against him can take his speed for good** (a tile's `carry`): on the step his own speed is exactly the
  belt's against it, `update` takes the sum, nothing, for a wall's stop and leaves his speed at nothing. His speed grows
  7.5 a step, so a belt of 60 carries him 79 the wrong way in three seconds at a run of 100; against one of 64 he gets
  103 forward. The knocked body's step has the same sum (section 16d). *Mended* in both steps: a sum of nothing is a
  wall's stop only where a wall was met. Against the belt of 60 he gets 115 forward.
- **0.24. A dash off a ledge sinks .08** in its first step in the air (gravity is taken off a dash only in the air, and
  that step began on the ground), so over a gap it meets a far edge of its own height too low, stops at it and slides
  down to a hang. In both editions. *Mended* in both: the step that leaves the ledge gives that fall back, and a dash
  over a gap lands on a far edge of its own height.
- **0.25. A slope of one cell to a row stops a body 9 wide dead at cells' edges on the way up**: its edge meets the next
  cell's block 4.5 under its top, more by what it moved that step, and a step up is 5 (`stepUp`, section 16). One of two
  cells to a row does not. In both editions. *Mended* in both: the block a slope runs up to is the slope going on,
  whatever `stepUp` is (`_mx`), for a body of any width at any speed. One 12 wide never got up at all, and one 8 wide
  stopped at twice a run.
- **0.26. Every hop down takes .34 s, whatever the drop**: `E.ACTIONS.hopDown` (section 17b) works out how much longer a
  deeper one should take (`A.scale`: 1.15 for a drop of 10, 1.61 for 48), and nothing reads it. *Mended:* it sets the
  beat's length now, .34 s on the level, .39 from 10, .55 from 48.
- **0.27. Up a stair of slopes the side views' body goes in jumps, and down in jumps** (TM's; seen with D2, #470).
  Since 0.25's mend its edge, meeting the block a slope runs up to, was put on that block's top there and then: up by
  half its own width in a step (4 for a body 8 wide, 6 for one 12 wide, half that on a slope of two cells to a row),
  level to the corner, and on. Down, that block held its trailing edge as long, and it dropped as far in a step. And
  at a walk down any slope it went in a sawtooth of a third of a unit. The figure's hips ride over the jumps since D2;
  the body, its shadow and the camera did not. *Mended* (#475): the body stays on the slope under its middle. The
  block a slope runs up to is no wall and no floor to its edge (`_rampEnd`, in `_mx`, `_mz`, `_probe` and
  `_surfaceBelow`, section 16), which goes in under the block's corner, in the air over the slope too; and a body on
  a slope is on it, not within half a unit of it. It is on the line at every step, up and down, at a walk and a run.
  A wall on that block and a block the slope does not reach stop it as before, and a level with no slope is as it
  was, number for number.
  One case that mend left, which the repository's automated review saw in #475: a body lower than half its width has
  its head in under that corner too, and to `_mz` the block was still a ceiling there, so a jump put it under the
  slope, in the floor (a body 24 wide and 8 high, over a unit and a half of each cell; the hero's own body never).
  *Mended* (#478): that block is no ceiling to a body on its slope or in the air over it; under the slope, in a gap
  below the block, a jump meets the block as before.
- **0.28. A long shape is sorted by one point, the one it was placed at** (`r.shape`, section 21e), so beside an open
  door's far end a body before the leaf was drawn behind it, and beside a fence's ends as well: of the bodies that
  stand all round a run of fence six lengths long one in three was drawn on its wrong side, of those round a door's
  leaf one in eight. The yard sorted its doors and its fences by where its one hero stands (`sortNear`), which is
  wrong as soon as two bodies stand at two ends. *Mended* (#486): a solid (`map.solid`, `map.fixture`) half as long
  again as it is wide, or longer, whose one point does not do in the view is drawn in slabs across the screen, each
  sorted by its own piece of the footprint. Side by side they are the same picture, pixel for pixel. No body round a
  leaf, a fence, a cart, a table, a bench or a log is on its wrong side, in five views at every turn, on the floor: on a
  terrace, where a thing sorts after the blocks under it, 7 to 14 in a hundred of those right beside one still are (11 to 36
  before). What stands on
  one goes after the slabs its picture is over, so a body before a counter is drawn over the jar on it and bodies on a
  raft keep their own order; who sits in one is drawn over it, or under it, as before. Two faults of the same rule
  went with it, of solids of any size: a body under one held off the floor (a beam, a bridge) was drawn over it from
  its middle on, and a body on one that itself stands on a roof or on another (a bridge from roof to roof) was drawn
  behind it (`tools/moves/long-shapes.mjs`, by the order and by rays). What one point sorts, and what is no solid, is
  drawn as it was, so Emberdeep's own game is too; in the yard the wall no longer swallows half of the stone shelf he
  sidles along. The fenced corner, the yard's dearest, costs a quarter of a millisecond more a frame of 7; a long
  shape in slabs some 35 millionths of a second each, were there two hundred on the screen. `sortNear` is gone. A
  solid whose `o` has a `bias` is sorted whole still: the yard's rides and its bench, whose riders and parts go by the
  one point.
- **0.29. A crank taken on the move stops after one winding**, the button still held; from a stand it winds on. A
  body's speed adds to its reach (`within`, section 24: 16% of a second of it), but nothing brought the body that much
  nearer: told to stand to the crank, it stopped 9 units out of its reach, wound it once with its hand 12 units from
  the handle, and the next winding found it out of reach. Every thing it stands to had it: a valve, a drawer, a lock,
  a door pulled or slid, their hands 8 to 11 units off. *Mended* (#486): it comes on while it reaches, at about the
  speed it came with, and stands within its reach as its hands get there; held, the crank is wound to its end at a
  walk, a run and a sprint, and one who would slide on past a thing turns back to it. Only speed toward the thing
  counts for these, and only where it could come to stand (from a crank's far side it was taken through the posts).
  The yard no longer walks him up to a crank first (`atHand`); the step or two to a thing further off still
  (`hs.want`) stays, for the prompt.
- **0.30. `setDown` leaves a thing half over an edge, and in another** (section 19y): it asked only that the thing's
  middle be on the top, and knew of nothing the game had put there. Of the places it chose round a table five in six
  had some of the thing over the edge. *Mended* (#486): the whole of its foot stands on the top, the nearest such
  spot to straight ahead, and on a top narrower than the thing its middle on the top's. The body turns to a spot at
  its side and steps nearer to one its hands would not reach. On a roof it hangs over no edge of that either: to one
  side then, or behind, or he keeps it. `setDown: { things }` tells it what else there is: a thing goes beside what
  stands there, a full top is no top, and the floor is asked the same. `setDownSpot()` says where it would go, for a
  prompt. The yard's copy of the rule (`surfaceAhead`) asks it, and he no longer walks right up to the table first.

The side course had its ways round the first five (A9, at its end). They are gone (#369).

**0.1 to 0.7: done, v0.171.4** (D265). Seven faults stood under this plan: six the repository's automated review had reported on
two merges (v0.169.0, the weighted run; v0.170.0, the playground), each read again in the code on 2026-12-18 and still
there, and one this audit read in the playground's legend. None was caught by a suite, so each was mended with its
case in a test (0.1 to 0.3 and 0.7 in `ed-playground`, 0.4 in `labs`, 0.5 and 0.6 in `mover-analog`, which needs no
browser). What each was, and how it was mended:

- **0.1. Leaving the playground dropped the player's own controls**: `playExit()` put the default `INPUT` map back,
  and the game version's map was built from the defaults too. The way out is now the game's own `applyControls`
  (`61-controls.js`), and the game version's map is made at each use from the player's keys and the playground's two.
- **0.2. The view stayed side-on after the side course**: the engine sets a scene's `view` before its `enter`, when
  the view the page had can no longer be read. The course now takes its view in its own `enter`, keeps the page's, and
  puts it back on the way out.
- **0.3. A looping clip played on after the Gallery's CLIPS reel was left**: the reel's clip now lets go of the hero
  when any other entry is taken.
- **0.4. The Labs page's Playground entry opened Emberdeep's title**: its entry in `src/labs.json` has its `at`.
- **0.5. A rig on uneven ground kept its feet's old heights through a teleport**: a move of more than 24 times its size
  in a step now starts `_gf` fresh, as it did the cape and the hair. B7 and D2 lock feet to those heights.
- **0.6. A wading rig's depth was multiplied by its size**: the depth is now turned into the rig's own units as it comes
  in, so every size is drawn as deep as the water is. With it a sized rig's wading walk goes by the depth against its
  own legs (at size 1.5 in water 4.5 deep the wade's weight is .75, where it was 1): B11's "lengths in the body's own
  units". Nothing drawn today changes: no kit wades, and Emberdeep's heroes are size 1.
- **0.7. On a pad a line was printed with no key** where a move has no button there. v0.171.0 replaced that legend (a
  slot with no key on the device is left out); what was left of the fault was one how-to line, the twirl's on the
  side course, which ended "or" with nothing after it. A station's how-to that names a key the device has none for is
  now left out, and the turn of the stick and the twirl's key are a line each.

Seen beside them and left as they are, each a small thing for the part named:

- a jump of less than 24 times a rig's size to another height still eases its feet there at 60 units a second (with
  `frame` on they are never more than a leg's reach over the ground, since B7: at the foot of a slide he hung 25 up);
- a rig never stands deeper than seven tenths of its hips, so a rig of size .5 in water 4.5 deep is drawn 4.06 deep
  (E8);
- in the game version a key the player has put on N or G does both its own work and the playground's (Part F);
- since v0.171.0 the side course has the game's menu, and a view chosen in its Settings while on the course is
  overridden on the way out by the view the page had on the way in (Part F);
- a Labs link to a part of Emberdeep's own page (`#playground`, `#gallery/clips`) opened where Emberdeep is already
  that page changes the address and nothing else: nothing there listens for it (read in the code, not seen; the
  bigger playground's addresses).

**Seen from above (filmed 2026-12-18, at v0.171.0).** At the owner's word, every move of the yard was filmed from the
view it opens in (Isometric) and from Top-down (V, or Settings), a strip a move on the repeatable clock
(`tools/filmstrip.mjs`'s `repeatable`), the hero put at each station by the yard's handle (`__ed.PG.inYard`) and the
stick given by hand: the Wanderer's every move in the new version, his blows, dodge and run in the game version, and
Codex's and Dan's runs, blows and rolls in both versions, their jumps in the new. Most of it reads as well from above as from the side: the run
and its tricks, the rolls, the dive, the slam, the sword, the spin cut, the bow, the hits, the fall and the getting up,
the crawl, the idles, the bench, the chop, the fishing. What looked off follows, each a thing the code can mend: first
what Top-down alone gets wrong (0.8 to 0.13), then two faults of the engine that show in every view (0.14, 0.15), then
smaller ones of the yard's (0.16 to 0.20). What the view does by its nature is last, and is not a fault.

**Why Top-down comes apart.** In a view steeper than 70 degrees the engine draws figures and shapes from a lower,
sprite-like angle, so their faces show (`E.charView`, section 3): a unit of height is about 1.2 pixels on the screen, as
in Three-quarter. The world's own floor, walls, poles and lines are drawn from the view's real angle, 80 degrees, where
a unit of height is a third of a pixel. The yard draws what he holds and hangs from on the world's scale (`r.w`, or a
world body carried at a height) and his body on the figure's, so the two meet at his feet and part as they rise: by
some 25 pixels at his raised hands. Isometric and Three-quarter draw heights alike for both, so Top-down alone shows it.
The game mends it where its own hero meets it: the lip he hangs from over a pit (`24-moves.js`, `MOV_tall` and
`MOV_drawZ`: what hangs is drawn at its height times 3.5), and the loot in his hand (`41-loot.js` projects it through
the figure's view). The yard's moves have nothing of the kind. One rule mends 0.8 to 0.13: what he holds or hangs from
is drawn on his scale. A hold above the ground draws his body at the hold's height H plus (z − H) × `MOV_tall`, so his
hands come to it (the game's rule, from a lip at 0 to one at any height); a thing he carries is drawn at his feet's
height plus its rise above them × `MOV_tall`; what is in his hand, and the axe left in the trunk, is projected through
the figure's view, as the loot is. Every move of this plan that touches the world needs the same before it goes into
the game (Part E's climbing, Part F's hands).

- **0.8. A carried pot or slime is drawn on his chest, not over his head** (Top-down): his hands are up over his head,
  and the pot, or the dizzy slime, covers him from belt to chin and leaves from there when he throws it.
- **0.9. Hanging from a ledge, he seems to stand on its top with his arms raised** (Top-down): his hands are some 25
  pixels over the lip and his body over the ledge's top, in the catch, the hang, the shimmy and the lowering alike.
- **0.10. On the monkey bars his hands are well above the bars**, which cross him at the waist (Top-down).
- **0.11. The rope swing's rope ends at his hips**, not at his hands over his head (Top-down). The zip line runs through
  his body instead of to his hands; it shows less, the line running toward the camera.
- **0.12. The gem from the chest is held at his hip while his hand is raised over his head** (Top-down), and the herb
  he picks is drawn a little below his hand.
- **0.13. The axe left in the tree is drawn twice its length, at the trunk's foot, its haft reaching out to him**, and
  the cuts his blows leave are at the foot too (Top-down: drawn on the flat scale beside a trunk drawn on the tall one;
  in his hands the axe is right). The lever's handle is likewise at its box's foot.
- **0.14. Letting go of the monkey bars, the rope or a pole with crouch also starts a ground pound**, in every view (the
  pole's found by its test, after the filming): the press
  lets go, and on the next step the jumps' code reads the button, still held, as a new press, so he tucks and slams (off
  the bars, down into the pond). The acrobatics keep the crouch button's last state only on the steps they run (`_acH`,
  section 17e); a rail's step and a swing's (sections 17p, 17n) return before them, so the state they find is old. Keep
  it on every step: every game on the engine has the fault.
- **0.15. He teeters, arms wheeling, in the middle of the lift whenever it is up**, in every view. The lively reactions
  test for a drop with `map.heightAt`, which knows only the tiles, while the body stands on `map.groundAt`, which knows
  the solids too (section 17g): on a raised solid every spot is an edge (the lift; by the same code, a crate's top).
  Test the drop on `groundAt`.
- **0.16. Seen from the south, he hides what he works at**: talking to the villager he steps in to arm's length straight
  at him, so from the south (the camera looks north) the villager is wholly behind him and only his words show; at the
  lever and the herb his back is to the camera and his hands are hidden. The chest already turns him to the camera with
  what he found; at the villager, step in to one side of him.
- **0.17. The stations' signs are drawn over him**: the RAFT plate stays where the raft is moored and the raft carries
  him through it, the BENCH plate cuts through him as he sits, the LEDGE plate covers his waist as he hangs and the LEVER
  plate the lever's top, where his hand goes. Keep a plate off him, as `signs()` keeps one off the HUD's words.
- **0.18. Pushing a crate, his body is drawn well behind his shadow** (Top-down; in Isometric the crate hides it): the
  shadow, his body's place, is under his hands at the crate's face, and the lean puts his feet some 15 units back.
- **0.19. A jump off the rope with the stick at rest catches the rope again** as he comes down under it (the yard waits
  .4 seconds after a let-go, then takes hold again if he is under it), so he lets go, tucks, and is hanging again.
- **0.20. The cape**: starting a walk it flips out flat behind him, as in a gale, before it hangs; after a quick turn
  (the twirl, the chest's turn to the camera) it swings out to his side and, edge-on, is drawn as a thin dark stick at
  his hip for about half a second.

**Mended in v0.171.2** (D263): 0.8 to 0.19, each filmed again from both views. What he holds or hangs from is drawn on
his figure's scale in a steep view, as fits each: the bars and the rope's frame stand as tall as the figures, and he as
tall over the ground under him from the moment he takes them until he lands (so a drop from them falls down the screen);
from a ledge's lip, the world's, his figure is drawn down (`MOV_drawZ` with `h.holdZ`, easing in and out); what he
carries or sends flying is on his scale until it lands, what is in his hands goes through his figure's view, and the
yard's own props are drawn as a shape is. The zip line was left as it was (drawn tall it would start far above the tower,
and it shows little), and with the camera turned across it the cable ran past his belt: since the audit of 0.183.0 it is
drawn as tall as the figures too, over the way from the roof its one post stands on down to the grass at its other, he
hangs on the same scale, and a strap runs from the cable to his fists. The engine's two (0.14, 0.15) are mended in
sections 17e and 17g, each with its case in the rail, swing, pole and reactions suites; the yard's, with section 9 of
`tools/ed-playground-test.mjs`. **0.20, the cape, mended in v0.171.9**, in the engine's cloth (on every figure that wears
one, both editions): its swing about the
shoulders that hold it now dies away (its own damping, beside the air's drag), and it lies on the back, turning with
it but for a little it lags. A walk's start lifts it 30 degrees where it was 59 and a run's 60 where it was 95, a run
still trailing it at about 50; after a twirl, a turn about or the chest's turn to the camera it is behind him, not out at
his side edge-on (a twirl still flares it). Its cases in the contract suite, both editions. It went ahead of B1
(the cloth is one of B1's layers, secondary motion): B1 takes the cloth into that layer as it stands, its cases with it.

**What the view does, and is not a fault.** Running east or west is seen from above in profile, where the head is a
round of hair with a sliver of face and the stride looks shorter in the leg than in Isometric; the pose is the same and
sound (he leans 5 degrees walking, 10 running, 24 sprinting). Height is small from above: a jump, the fall from the
tower, the zip line's drop and the lift's ride show mostly in the shadow. And Codex's body shows no swing for the
yard's sword in the new version, having no sword in its contract (`18-characters.js`): a move that does not fit
Codex's body or Dan's is fine, the owner has said (2026-12-17).

## Part A. What the engine has and the playground doesn't show

**Side by side:** A1, A2, A4 to A8 and A9's side-course items are built (v0.173.0). A9's yard stations are built too (#400); A3's rule is built with C9 (#446: `swingDive`), and its station is IY's. ([Working on it side by side](#working-on-it-side-by-side))

No new engine code, but for A3: the playground's yard turns on what the Mover already does, and each gets its station
and sign. (Under each item, what its station needs, from the code and from headless runs of the yard's own numbers on
2026-12-18.)

- **A1. Climbing any wall on stamina** (`climbAny`, section 17c): latch on, climb up, down and along, round corners, a
  climb jump, pull up at the top, let go when the breath runs out. A cliff by the tower. *Muse asked for it (a stamina
  climb with a tired slip), Astra put it later, Grok and Carbon would keep it out of the core. The call: an option a
  game turns on, shown here.* The station: `climbAny` is one switch on the whole body, and with it on a jump at a wall
  latches on instead of kicking off (the wall kick is for "a body without climbAny"), at a hang the stick held away
  takes hold of the face below instead of letting go, and a glide into a wall takes hold. So the page turns it on by
  place, while he is at the cliff, or the yard loses its wall kick. Free climbing starts only where the ledge climb
  refuses, so the cliff stands higher than `climbMax` (82). And the breath never runs out on a tower: a climb spends
  9 a second at 34 of wall a second, so the yard's 100 of stamina lasts some 378 units, nearly four towers. The
  station gives the cliff a stamina of its own. The tired slip is not there (out of breath it lets go and falls): E3.
  *Built, v0.173.0 (D270):* a cliff of rock east of the tower and the terrace, its top level with
  the roof (100: cells 34 to 42 of rows 2 and 3, and cells 38 to 42 of rows 4 to 6), so the roof is reached by it too
  (and from the terrace, 46 high, by the ledge climb: 54 is within `climbMax`, so only from the ground is free
  climbing the one way up it). The face he climbs is its south one, five cells wide at y 112, with open ground before
  it: it looks at the camera in all four views. (First built as a bay behind a spur: filmed, the spur hid the whole
  climb in the isometric view, the yard's own, and he was a silhouette on the rock until he stood on top.)
  `climbAny` is on by place (`CLIFF`: the rock and a margin round it) and while he holds a
  wall, so he goes on wherever the face takes him; everywhere else it is off. The stamina is the yard's one breath of
  100, and the cliff's own is what a climb costs: `tire.climb` 36 a second and `tire.climbJump` 30 where the engine's
  are 9 and 14, on the yard's body (he climbs nowhere else). A sign, two how-to lines, the words CLIMBING (on any wall
  he holds) and LOST GRIP, the legend's CLIMB and DROP while he is on it, and the address `.../cliff` (its reset point 32
  units south of the face, facing it). Measured in the yard itself: a jump within reach of the face takes hold; the stick up
  climbs 77.9 of it in 2.3 s and he pulls himself up and stands on top, 17 of his breath left (the same on the face
  as it stands now); out of breath on the rock he lets go and falls, and out of breath a jump at it takes no hold;
  lowered over its lip from the top, the stick held away takes hold of the face below (measured on the first
  building, as was a climb along it and round its corners: 95 units at its foot before the breath ran out); and at the tower's south wall, outside the
  place, the same two presses are a jump and a wall kick. What the measure did not bear out: a second plain climb
  straight after the first does not run out, since on the ground the breath comes back at 35 a second (95 of the 100
  by the time he is down and back at the wall); it runs out on a climb that takes longer. A slower breath at the
  cliff, or one kept apart from the sprint's, is the owner's to ask for. And where this item says free climbing
  starts only where the ledge climb refuses: that holds from the ground (the ledge climb is tried first); in the air
  a climber's jump press takes hold of any wall whose top is more than `vault` over his feet, a ledge's too.
- **A2. Gliding on updrafts** (`glide`): a jump in the air opens it, it sinks slowly, steers, rides an updraft. A launch
  ledge on the tower and a fan below it. *Grok, Astra and Carbon put it later, Muse would skip it: here as an option, for
  the same reason.* The station: an updraft is the Mover's `lift` (a speed, or a function of the mover), so the fan is
  the page setting `lift` where he flies over it; and the engine draws no sail (the rig hangs by its hands), so the
  page draws one.
  *Built, v0.173.0 (D270):* the launch ledge is the cliff's top (A1), level with the tower's roof
  and reached from it or by the climb, over the face he climbs; the fan is in the ground 64 units south of its edge.
  `glide` is on by place too, east of the terrace (`GLIDE_X`: the cliff's top over the climbed face and the field
  under it): with it on everywhere a
  jump press in the air a little early for a wall kick, or after letting go of the rope, a pole or the bars, would
  open the sail in the rest of the yard; open, it flies on wherever he steers. The updraft is the body's `lift`, a
  function: 64 a second up within 26 units of the fan, fading out over the last 40 under 170 (`FAN`). The page draws
  the sail over his hands, and the fan: a grate, its
  blades turning, streaks of air rising. Two signs (the ledge, the fan), three how-to lines, the words GLIDING and
  RISING ON THE UPDRAFT, the legend's LET GO, and the address `.../glide` (its reset point on the cliff's top, 56
  units back from its south edge, facing it). Measured in the yard itself: a jump off the edge and a jump press in the air
  opens it 132 up; it sinks at 26 a second and flies at 72, his rig hanging by its hands; over the fan he goes in
  126 up and comes out 154 up, rising at 64; the stick steers it; he comes down 7.1 s after it opened with no fall,
  unhurt, 42 of his breath spent (6 a second); held over the fan he rises to 170 and stays; a press closes the sail,
  and from there it is a fall like any other (170: hurt); and at the yard's start a jump press in the air opens
  nothing. A straight flight south from the fan clears the yard's south wall (64) and ends on its top: the field is
  as long as the yard, and a glide from 100 up goes 277 units before the fan adds to it.
- **A3. The swing let go into the dive**: the rope's release already keeps its speed (`release()`, and `swingHop` on a
  jump press; `swingPump` is how hard the stick pumps); its pose becomes the dive's, the chest facing where the arc
  goes (all four: the Spider-Man swing). *Engine code after all:* a flung body is in the plain jump's pose today and
  turns to the stick, and `dive()` cannot stand in for it, since it sets a speed of its own over the one the release
  kept. The flung body's pose in `rigState()` is a small engine change behind its switch, and lands with C9's chain.
  *Built (Progress):* `swingDive: true` (section 19p). Flung off a rope at 60 a second or faster, the rig's state says
  `dive`, the way its flight goes, and it faces the way it flies, not the stick; .15 of a second before the ground the
  word ends and its feet come under it, and it lands as it did. Its flight is what it was, step for step; `dive()` in
  it is the dive itself, which lands sliding; with `plunge` it meets the water as a dive does.
  *In the playground (#451):* `swingDive: true` on the yard's new body. Its station is the rope over the channel
  (`rope_swing`), with a third line of how-to. Swung by the stick and let go on the upswing at 230 a second, he flies
  as a dive for a third of a second, facing where he flies though the stick is held back, and the word ends .14 of a
  second before he lands on his feet east of the channel, with his speed. Let go at the top of a swing it is a fall.
  Swung north and let go on the upswing he reaches the pond and goes in as a dive (`plunging`), the word kept to the
  surface. The band says DIVING OFF THE ROPE while his figure is told `dive` and he is in no trick: the body has no
  word of its own for it.
- **A4. Lowering into a hang and dropping** from the top of a ledge (section 17j) and the climb out of water onto a low
  bank (`swimReach`): both there; each gets a place where it is the way on (the tower roof, the moat's bank). The
  lowering is on in the yard already (a slow walk off the 52 ledge hangs from it). The bank is new: every shore of
  the yard is level, and `swimReach` is 26, so the bank stands 26 or less over the water. (In the headless runs a
  swimmer also got out at a lip of 36 and 44, by a hop and the ledge catch, and not at 27 to 33: measure it again when
  the bank is built, and build no bank in that gap.)
  *Built, v0.173.0 (D270):* **the roof**: the tower's east edge, over the terrace of A7: a sign on
  the roof, three how-to lines (the third names the walk key, so a pad is not shown it) and the address `.../roof` (its
  reset point 24 units in from the edge, facing it). Measured in the yard itself: at a walk (34 a second) off the edge
  he lowers himself to hang, his feet at 70 under the lip at 100; crouch lets go and he comes down 24 onto the terrace,
  unhurt; at a run he goes off without a hang and falls the 54, unhurt too. Over the ground the lowering is what
  makes the drop safe: off the roof's south edge, lowered and let go is a fall of 70, unhurt (`hurtAt` 72), and run
  off it a fall of 94 onto the steps, hurt. **The bank**: six cells of the pond's north shore, 20 high (cells 4 to 9
  of row 1): a sign, a how-to, the words CLIMBED OUT, and the address `.../bank` (its reset point on the sand at its
  west end). Measured: from there he walks into the pond, swims along and up to the bank, and a jump press is the
  climb out onto it. And measured again as this item asks, a swimmer before a lip of each height (the bank's height
  changed for the measure): the climb out from 4 to 26; not out at 28, 30 and 32; a hop off the surface, the lip
  caught and a pull up at 34 to 44; not out from 46. The gap is the engine's own: `swimReach` is 26, and a lip is
  caught only over a drop of 34 or more (`LEDGE_DROP` and 4). No bank stands in it.
- **A5. The bonk**: a dive met by a wall at speed knocks the body back (`bonked`), in its flight only: a dive that has
  landed and slides into the wall just stops. So the wall stands where the dive is still in the air, and the yard's
  roll button, which dives in the air only today, dives from a run on the ground too, as the engine's `dive()` does
  (and see C6).
  *Built, v0.173.0 (D270):* a buttress against the yard's north wall in its new north-east corner
  (cells 43 and 44 of row 1, 84 high), at the end of a clear run north; and the roll button: in the air a dive as
  before, and on the ground at a run (over eight tenths of `run`, 68 a second) a dive too, the way the stick is
  pushed, by the engine's own `dive()`; slower, and locked onto a slime at any speed, it is the roll it was. A sign,
  two how-to lines, the word BONK with a thud and a shake, the help's line for the dive, and the address `.../bonk`
  (its reset point 51 units from where he meets the wall, facing it). The buttress is 84 because a lower wall's top
  is caught after the bonk: a lip is caught within 36 of his feet, and a jump and a dive take them up to 38 up, the
  bonk's own toss some 5 more (measured with the buttress's height changed: at 52 and at the yard wall's own 64 he
  ends hanging from its top in several of twenty timings of the jump and the dive, at 72 and more in none). Measured
  in the yard itself (the dive off the ground goes up at 92 a second and along at 136, some 36 units of flight, so it
  is pressed nearer the wall than that): on the ground at 85 a second the button pressed 30 units
  from the wall is a dive, and the wall meets it in the air: bonked 2.4 up, thrown back at 45 a second and up at 80,
  down on his feet; from further back, pressed 58 from the wall, the dive has landed before it and slides in: no
  bonk, he just stops, as this item says; a jump and the button in the air is the dive and the bonk it was; at a
  walk and from a stand the button rolls. (`ed-playground` has a hook for the word that has risen, `PG.said`.)
- **A6. Sneaking**: the Mover sneaks in a crouch only without `crawl`, and the yard's body crawls. A place where the
  crouch sneaks (long grass by the village corner, the page switching `crawl` there), or the call that the crawl
  takes its place and "sneaking" leaves the list above.
  *Built, v0.173.0 (D270):* a patch of long grass four cells square (cells 35 to 38 of rows 11 to
  14: x 560 to 624, y 176 to 240), south of the terrace and east of the villager and his bench, on the yard's new
  ground. Its cells carry a floor tag of their own (`tall`), and each step the page sets the body's `crawl` by the
  floor under his feet: off on `tall`, on everywhere else. The floor there is a darker grass and the page draws its
  tufts (three to a cell, 8 to 12 high, to his thighs, swaying, each sorted with what stands in it; in Top-down as tall
  beside him as in the other views, `MOV_tall`). A sign, a
  how-to, the band's word SNEAKING (it rises as he starts, as CRAWLING does), and the address `.../grass` (south of
  the patch, facing it). Measured in the yard itself, crouched and walking north from the reset point: on the yard's
  grass he crawls at 19.2 a second on hands and knees (`crawlSpeed`, `sneak` * .6); from the patch's edge the same
  crouch is a sneak on his feet at 32 (`sneak`), the rig's sneaking crouch; out of its far side he crawls again; the
  patch's 64 units take 2.0 s (a crawl would take 3.3). On his feet he runs through it at 85 as anywhere, and a crouch
  taken inside it sneaks from its first step. The game version's hero walks over it as over any grass (the game
  knows no such tag).
- **A7. The hop down**: an analog body hops down only from a drop its own jump would land hurt from and no deeper than
  `hopMax`: 38 to 48 at the yard's numbers (gravity 700, a jump of 220, `hurtAt` 72, `hopMax` 48). The yard's tops are
  3, 6, 9, 16, 24, 52, 64 and 100. A terrace in that window.
  *Built, v0.173.0 (D270):* a terrace 46 high against the tower's east side (cells 34 to 37 by 4 to
  7: four cells square), on ground the yard gained: it is ten columns wider to the east (46 by 28 cells), everything
  it had where it was, its east wall moved out. A sign, a how-to, the word HOP DOWN, and the address
  `.../terrace` (its reset point on the terrace's north side, facing its south edge). Measured in the yard itself: a
  jump pressed 7.5 units short of the edge, at a run (85 a second) or at a walk (34), is the hop down, on the ground
  .35 s later, unhurt; the same jump pressed 34 short of the edge is his own jump and lands hurt (a fall of 79.7); and
  with the terrace's height changed for the measure he hops down from 38, 40, 42, 44, 46 and 48, jumps unhurt from 36
  and less, and jumps and lands hurt from 50 and more: the window is the one this item says. The press has to come
  within 10 units of the edge (`_parkour` looks that far for the drop), or within the coyote time after it. (Seen on
  the way: every hop down is .34 s, whatever the drop: 0.26.)
- **A8. The vault**: the knee-high blocks "to vault" are 16 high and the Mover vaults a wall up to `vault`, 14: a
  running jump at them climbs or clears them. Blocks of 14 or less, or `vault: 16` on the yard's body.
  *Built, v0.173.0 (D270):* `vault: 16` on the yard's body, the blocks left at 16. Of the two it is
  the one that changes nothing else: `vault` is read in two places only (the running jump at a low wall, and what a
  climber takes for a kerb), and the yard has no other top between 14 and 16, where lower blocks would be other blocks
  to every move that meets them. A sign over the blocks by the poles, a how-to, the word VAULT as it begins, and the
  address `#playground/yard/<hero>/<version>/vault` (its reset point 32 units south of the block, facing it). Measured
  in the yard itself (no browser: the built page in `tools/page.mjs`): a jump pressed 15.5 units from the block's face
  at 83 units a second vaults it (highest 21, down beyond it at once); with `vault: 14` the same press is a plain jump
  (highest 33.7, neither a vault nor a climb: an analog body on the move jumps a step under 19.4 as it runs); from a
  stand a jump at the block climbs onto it, as before.
- **A9. What else the bodies have and no station shows**: on the side course a ladder, a slope with `momentum`, ice
  and a conveyor (a tile's `friction` and `carry`), a one-way platform, and the Platformer's `dash`, `airJumps` and
  `wallCling`, all off there; in the yard a takedown and the climb down (section 17b), the rope reeled in and paid out
  (`swingReel`), a block pushed in whole steps (`shove: { grid }`), a gap the jump is helped across (`gapAssist`).
  *Built, the side course's items, v0.173.0 (D271; the yard's are still to come):* eight
  stations on 87 new columns east of the wall jump's shaft (the course is 221 by 22 cells, everything it had where it
  was, its east wall moved out), each with a sign, its how-to, its words and an address
  (`#playground/side/<hero>/<station>`: `ladder`, `hill`, `dip`, `ice`, `belt`, `airjump`, `dash`, `cling`; its reset
  point a row of `SIDE_SPOTS`). `momentum`, `airJumps`, `dash` and `wallCling` are each one switch on the whole body,
  and on for the whole course each takes a move from its older stations (measured with all four on: down and jump is a
  charge or a roll, the backflip and the long jump gone; the dash button in the air dashes, the dive moved to down and
  dash; in the wall jump's shaft he clings where he slid). So the page turns each on by place, set each step, as the
  yard's are (`sideSwitches`, `SIDE_ON`), and the older stations give the same numbers as before (19 runs of them in
  Node, the body, the crates and the slimes sampled every fourth step, on the page before and after).
  **The ladder and the planks** (`ladder`): a ladder up the shaft's east face to its top (column 131, 256 units: the
  way down from the wall jump, and back up) and five planks beside it, one-way tiles 48 apart (columns 132 to 135,
  their tops 112 to 304). Up takes hold in its middle and climbs at 67 a second, 3.8 s to the top, where he stands on
  it; a jump with the stick lets go; a jump goes up through a plank and lands on it (a jump rises 56); down and jump
  from a stand drops through one (at a run it is the long jump, as on the ground). **The hill** (`hill`) and **the
  dip** (`dip`): one cell to a row up four rows (since #369; two cells to a row before), a top twelve cells long, down
  again to a dip six cells wide, and a ramp of two cells to a row up three rows to a plateau the rest of the course
  stands on (112 up); momentum on from the hill's foot to the ramp's top. A run east off the top with the stick held
  reaches 215 a second at the slope's foot (his run 100, momentum's top 220) and is back at 100 on the plateau; down
  on the slope at a run rolls, half his height, to 220, and the roll is spent on the ramp and ends on his feet 26 up
  it; a run up the hill's west side keeps his 100; in the dip down held from a stand and jump pressed charges in place
  (the engine's .3 a press, less .4 a second while it is held: one press read .25, three .74), and down let go is off
  rolling at 179 to 220. **Ice** (`ice`, a tile's `friction` .15, eight cells):
  a run let go slides 29.9 units in .6 s (4.1 on the ground), a run takes .7 s and 37.5 units to start, a turn .5 s.
  **The belt** (`belt`, a tile's `carry`, eight cells, its marks drawn by the page): it carries him 60 a second as he
  stands (64 until #369); against it his run covers 40 a second, with it 160. **The air jump** (`airjump`, `airJumps: 1` round a gap
  six cells wide): one jump comes down 18.8 short of its far edge; a second press at the first's top is a second jump
  (169 up to 216) and lands 17 past it; pressed from "rising at 100" to "falling at 300" it crosses. **The dash**
  (`dash`, 260 a second for the engine's .22 s, round a gap three cells wide under a roof two rows up, its far side
  level since #369): the dash button at a run in the last cell before the edge flies level over the gap, 57 units, and
  lands beyond it; begun sooner it is spent over the gap, and he catches the far lip and climbs out; a jump there meets
  the roof and comes down in the gap. **The wall cling** (`cling`, before the course's
  east wall): a jump at it with the stick held to it takes hold at the jump's top (56 over the floor) and holds;
  a jump press leaps off (away at 108, up at 278); down or the stick away lets go. The leap says its own word (LEAP
  OFF THE WALL), over the one the leap's moment of stun raises.
  Three calls the engine's own behaviour made, each shown on the page with the call taken back. A switch stays on
  while what it started lasts: momentum while he rolls or charges (the engine ends a roll only in its momentum step:
  by place alone a roll that left the hill never ended, half his height ten seconds on and for good), the dash while it
  lasts (by place alone a dash that left its place hung still in the air for 18 of its 26 steps); the cling needs
  none (it does not read its switch once it holds) and has it all the same.
  What the measures found in the engine is 0.21 to 0.25 ([Part 0](#part-0-mend-first)). Until they were mended (#366)
  the page went round them: the dash's gap had its far side a row lower; his crouch was off while his feet were on a
  ladder's top; momentum was off for the step in which he stood on a slope, slower than 8 a second, with the stick held
  up it (`sideSwitches`); the belt was 64, not 60; and the hill was two cells to a row. All five went in #369: the body
  does these itself now, and the hill's ramp alone keeps two cells to a row, so the course has both.
  And on the older course, two word faults the measures showed, mended with
  these stations: the JUMPS station's how-to and the help's row said "again in the air" of the double jump, which this
  body makes as it lands (the chain), and with a true air jump on the course the two would have read alike: they say
  "again the moment a jump lands"; and each wall jump in the shaft raised KNOCKED BACK (seven of seven): a wall jump
  sets the body's `stun` for .12 s to keep the stick from steering him back, and the page's word for a knock read
  `stun` alone. On the course it now reads a hit's stun (the body's `invulnerable`), so a wall jump and the leap off the
  east wall raise none and a knock still does. A third the pictures showed: a sign's plate is left out while it
  would be drawn over him, and the course looked for him where the yard's hero was last drawn, so a plate crossed his
  figure as he jumped by it; it is given his own feet now (`PG.platesOverHim`, for the case). One more is F2's, not mended here: on a pad the d-pad's right and down
  both move him and are the playground's hero and version buttons, and these stations use down for the roll, the
  charge and the drop through a plank; by the stick they are as written.
  *Built, the yard's (#400):* five stations, each with a sign, its how-to, its words and an address
  (`#playground/yard/<hero>/new/<station>`). **The gap** (`gap`): an island of the hills' height three cells south of
  the ramps' top. `gapAssist` was on all along and nothing showed it: a jump at the edge at a walk is aimed for the
  far side and lands on it, and with the help off the same jump comes down in the gap, as his run's does (a sprint's
  crosses by itself). **The climb down** (`climbdown`): at an edge of the strip's and the field's tops, 28 to 82
  over what is below, the use button's prompt is the way down: `mover.play('climbUp', { to: map.ledge(foot, back),
  from: foot, reverse: true })`, the foot from `map.drop`. He turns his back to the drop, lowers himself to hang and
  lets go. **The takedown** (`takedown`): a sentry at a post east of the ramps' top, his back to the south. Behind
  him the use button plays `mover.play('takedown', { other })`, and from the top beside his post `{ aerial: true }`,
  a leap down onto him; `action.otherState()` is his figure's state; he lies two seconds and gets up (`getUp`), to
  be taken down again. **The blocks** (`blocks`): two stone blocks on a paved court, a tile to a cell, inside a curb
  of the lowest stone step (he steps over it; no block goes up a step, so they stay in their court). Beside one of
  them the body's `shove` is `{ grid: 16 }`, by what he stands at as the page's other switches are by place: a push
  let go as the block begins to move still finishes its tile; a crate goes as far as he pushes it, as before. **The
  rope** (`rope_swing`, the old station, now with an address): on the rope the sprint button reels it in to 40 and
  the pull button pays it out to 100 (`swinging.len`, at the engine's `swingReel`); by touch the two buttons say
  REEL and PAY OUT.

## Part B. The animation system's foundations

**Side by side:** P's: B1 then B2, and nothing else of the figure's beside those two; then B3, B5, B9, B4, B6 with C1, B7, B8, B10, B11, B13. B12's tools are IY's, the first of them now. ([Working on it side by side](#working-on-it-side-by-side))

All four, asked about the system as it is: keep the procedural figure (it fits any size and any body, and it reads at
thirty pixels) and build the frame around it before the new moves, so sixty of them compose instead of each adding
weights, rates and contact hacks of its own. The first step changes nothing on screen: today's poser is split into the
layers below with the same joints, proved by a short list of filmstrips (the run in four facings, a jump, a hang, a
carry, an attack) staying the same pixels (Grok). Each later item lands with its own checks.

That first step's proof is wider than a short list, and most of it exists:
`tools/filmstrip.mjs --compare ... --expect-same` films Emberdeep's pages beside the build before (the page before is
in git: `git show <commit>:examples/emberdeep.html`) and fails on a pixel; it carries most of the proof now,
Emberdeep's heroes, monsters, gallery and playground holding the figure's moves.
`node tools/kits-test.mjs --compare <the kits before>` does the same for the one 2D kit left since D274, the shooter
(its title and its play); new is a check in Node that compares every joint, in every state of `CHAR_STATES` and each
build of body, with the engine before. A warning from the log: the built-in poses (cheer, cast, guard, kneel, crouch, wave, hips, block, down,
die) are the rig's own solve, and the last plan that moved them onto the pose registry was refused, since "as `(J, w)`
functions they would blend differently and change what every game shows" (F8.10). The split keeps the solve's own
order wherever a pose leans on it. And every item after the first comes behind the frame's switch, with the hands a
game shoots from left where the solve has them ([What every part stands on](#what-every-part-stands-on), 1 and 2).

- **B1. One order of layers, every step** (all four): the controller decides (intent, collisions, support, what the
  body is doing) → the base (the gait, swimming, climbing, gliding, sliding, crouching, sitting: today's weights) → one
  action over it, the whole body or masked (a pose function or a clip, in the same slot) → added reactions → contacts
  and locked feet, knees and elbows solved → secondary motion (the head's look, cape, hair, a weapon's sway) → the joints
  and the events published. The poser reads the controller's state; it never asks the world and never moves the root
  (Grok). A weapon's sway is drawn only: `tip()` stays where the solve has it, since shots leave from it.
  *Built (the pull request is in [Progress](#progress)):* `update` is a list of steps (`_read`, `_weigh`, `_clock`, `_strike`, the
  solve, the moves, the limbs, the tilt, the cloth, the look, the trail), and the solve another (the trunk, where the feet and
  the hands go, the ground, the arms and legs, the blade, lying down). What each weight is has a layer and a public name
  (`E.Humanoid.LAYERS`, `rig.layers()`; tilt, roll and spin are angles of the whole body and are in none). What the code did
  not bear out: today's poser cannot be put in the order above and keep its numbers. Its layers alternate: in the hands the
  flinch lies under the aim, the held poses and the ladder; half of the base (swimming, crawling, sitting, swinging) is laid
  after the blow and the limbs' solve; a landing and a flinch are terms of the trunk's one sum. The flinch alone, laid after
  the held poses, moved a joint on 1,843 steps of a test of 65,840, by up to 8.9; laid last, on 3,267, by up to 13.7. So each
  stands where it stood, named. The cloth has moved to its place at the end; in the solve the trunk is finished before the
  feet, and the ground and the limbs are passes of their own. The order above is for B2's frame, behind its switch.
  `tools/figure-same.mjs` holds a figure to an older engine's bit for bit (14 s):
  every state and every state into every other, odd steps, clips, bodies at play. The list of states this part first asked to
  compare sees too little alone: it caught 48 of 120 numbers changed by a billionth. Run the tool for any change to the figure
  that must not show with its switch off, and add a state to it with each new name.
- **B2. An action, defined once** (Astra, Grok, Muse): what starts it, its mask, its priority, what may interrupt it and
  when, its blend in and out (a few hundredths of a second read crisp: Grok, Muse), its contact windows, its events,
  and how it moves the body. A pose function and a captured clip obey the same contract. A clip never owns the body:
  an early exit hands the motion back over a moment, so nothing slides (all four). It grows from what is there:
  `E.Action` and `E.ACTIONS` (section 17b) already define a move of the body by its beats, the beat that may be cut
  short, the window in which hits miss and its pose each step, and the Mover plays them. The clip player's contract
  today is the other way round ("A clip owns the body until it ends or is stopped", one mask, `upper`:
  `src/mocap/mocap.js`, `docs/CLIPS.md`), so this item changes what builders were told, behind the frame's switch, on
  both editions, with `clips` green. With it comes the one call that empties every weight, spring and carried offset
  at once, so `rig.update(0, ...)` still snaps: the fix D174 has waited for.
  *Built first, on its own (Progress):* that call, `rig.snap(state)`, on both editions, and in `E.Humanoid` the method `_rest()`,
  what a pose starts from. It empties every field of the figure's that starts with `_` but a short list of what it keeps
  (`SNAP_KEEPS`), so a weight or a spring you add is emptied with no word of yours, as long as its name starts with `_`; one that
  starts at something other than nothing gets its line in `_rest()`. Give it all of what the body is doing (`vx`, `vy`, `gait`),
  or a run starts again from a stand. `tools/moves/snap.mjs` drives a figure through every state of `tools/figure-states.mjs`,
  snaps it, and names any field that is not a new figure's: add your new state keys there.
  *Built, the rest of it (Progress):* section 11c, one text in both editions. An entry of `E.ACTIONS` says all of an action
  (`pose`, `mask`, `side`, `fade`, `out`, `loop`, `stay`, `rank`, `cancel`, `until`, `may`, `walk`, `contacts`, `on`, `word`, `instead`;
  the section's header is the manual). Three ways to play it, by who has to know: `hero.play('drink')` for anything the game
  must know about (a door, a drink, a pick-up: it runs on the body's clock, so Codex and Dan have it too, its beats and events; its picture is a line in a rig of their own); `rig.play('wave')` for what
  is only to be seen; and **a word of the state** for the pose of a rule TM wrote: an entry named `bonk` with `word: true` shows
  while the state says `bonk`, at the beat it names, and passes over the words in `instead` (`word: v => ...` says how a word that counts or names a side is read).
  `Mocap.action(set, clip, o)` makes an entry of a clip. The figure lays them after every pose of the body's own and before the limbs' lengths; `hand()`
  and `tip()` answer without it during a blow, an aim or a cast, and a blow's wind-up starts from the joints without it. What lets go
  stands still and fades over `out` (a hit that cuts a roll upside down is B5's, below). New calls, so no switch; `frame` turns on what changes for
  the clips a game plays today (`docs/CLIPS.md`): the day it is on, the playground's hard landing needs `until: null`
  (`93-playground.js`, `Land_Three_Point`). **Left to C1:** the ways out of the moves of the body (a roll, a vault, a hop
  down, the get-up) keep today's rule, `until` and `may` on them included. The tests:
  `tools/moves/act.mjs` (the contract), `act-figure.mjs`, `act-body.mjs`, `act-clip.mjs`.
  *In the playground (#405):* a bench, in the yard's new version. The semicolon chooses one of `E.ACTIONS` (by the
  engine's name), the apostrophe plays it on the hero (`mover.play`), the backslash holds one moment of it on his
  figure through the state's `act`, `actBeat` and `actU` while he walks. A move of the body plays where the yard gives
  it what it needs (a ledge, an edge, a low wall, the cliff, the sentry) and says what it needs where it does not; a
  line under the place's label names whatever action is on him, its beat and how far through it is, so with time
  stopped a move is read a step at a time. The touch bar has ACT, the menu three rows. `PG.acts` and `PG.act(...)` are
  the same by hand, for a test. Any entry added to `E.ACTIONS` is on the bench with no word here. One entry is the
  page's own until the engine has a pose for it: `pgKneel` (the whole body, `until: 'move jump'`): take it out, or
  over, when there is a better. (`pgDrink`, one arm's, stood beside it until the engine had `drink`: #457.)
- **B3. Masks, few** (all four): the whole body, the upper body, one arm (either: a light carry leaves the other free to
  press or open; Carbon), the head. Carrying, aiming, gesturing and reacting compose instead of each needing a
  combination of its own. (A clip has the one mask today, the upper body.)
  *Built (Progress):* `'all'`, `'upper'`, `'arm'` (the side's), `'armL'`, `'armR'`, `'head'`, and several actions at once on a body or a figure
  where their masks share no joint (`hero.does('lantern')`); what overlaps takes the other's place or is refused. Each has a place of
  its own in the state (`act`, `act2`, `act3`), and what was letting go where one begins is kept whole beneath it till it is in. Tests: `tools/moves/act-many.mjs`. What a
  body carries over its head, pushes or climbs is the base's still (`hold`, `push`, ...), and an action goes over it.
  *In the playground (#417):* the bench plays several at once. Two more entries of the page's own: `pgLamp` (`mask:
  'armL'`, `stay: true`: a lantern held out in his left hand, which the yard draws; a crouch, or the bench's play on it
  again, puts it away) and `pgWave` (`mask: 'armR'`). With the lantern held he walks, waves and cuts with the sword;
  the drink, which wants the left arm, takes its place, and so does the kneel, which is the whole body's. The bench's
  line names every action on him, and `PG.acts.all` lists them for a test.
- **B4. Added reactions** (all four): small offsets over whatever the body does, each a spring that settles (Carbon),
  with a cap on what they add together, so wind, a bump and a landing at once still read; one at a time over the action,
  a second only if it is a hit (Grok). Idle breathing and the shift of weight are added too, and die within a step or
  two of a move (Grok). None of them moves `hand()` or `tip()` while an attack or a cast is on.
  *Built (Progress):* section 11e, behind `frame`, the full engine; its header says how. A reaction is an entry of `E.REACTIONS`, one drawn
  extreme in six bends of the body (the lean ahead and aside, the turn, the drop, the tuck, the arms), all through one spring. A state that
  says its name shows it, from the side its name and `From` give (`joltFrom`); `rig.react(name, { k, from })` is only to be seen. There are `hurt`
  (with `hitFrom` and `hitK`; the trunk's flinch, its arms are G8's still), `brace`, `jolt` and `headHit`. C8, G2 to G5 and G8 each add a line there,
  and an arm or a foot of theirs is an action that answers the same word (`word: (v, s) => ...`, null: not now; a foot's with a mask of
  its own in `E.MASKS`). A new word that is an angle goes into the `angles` of `E.Hub`'s track too (`engine/modules/hub.js`), as its three are. Nothing here moves a foot: a
  wider stance, a step or a hop is B7's and the rules'. The landing's pose, over the solve's, is section 11p's. `tools/moves/react.mjs`.
  *In the playground (#431):* the bench has the four after its actions (`reactHurt`, `reactHeadHit`, `reactBrace`,
  `reactJolt`). Played, one is a call on his figure (`rig.react`) from the side chosen, light, middling and full in
  turn; the bench's third control takes the next side (ahead, his right, behind, his left).
- **B5. Changes that keep motion** (Carbon, Astra): when one move gives way to another, the jump in each joint's place
  and speed is carried and eased out over .03 to .08 s (inertialization), so only the new move runs and an
  interrupt in the middle of a change is clean. No graph of every pair of moves: the controller stays the only graph of
  states (all four).
  *Built (Progress):* section 11d, behind `frame`, the full engine; its header says how. It needs no list of pairs: a joint that goes
  faster than any pose eases has leapt. Over every state of `tools/figure-states.mjs` into every other, the changes that move a
  joint over 20 units in a step go from 1,279 to 4, all four a blow begun half way, which play never does. B9's limbs are in it,
  and since B9 in an action's fades too. `tools/moves/carry.mjs` (`--matrix`: every pair).
  *In the playground (#412):* `frame: true` in the state of the yard's new figure and the side course's; the game
  version stays without, for the two to be told apart. With it a clip of the whole body lets go of a body that moves,
  so three of the yard's captured moves that begin while he is still slowing say `until: null` (the hard landing, the
  reach at the lever, the listening): the page ends them as it did. What it does there, by the joints' worst step in
  the world about his own place: the bench's roll cut by a hit 18 units to 4, a backflip cut by one 15 to 5, the rope let
  go at a run 11 to 3, a turn about in the side view 15 to 9. The skeleton tool's lines say `CARRY` while it is on.
- **B6. The gait's clock** (all four): one phase from the distance walked (as today), kept through everything that is not
  a full-body move of the feet; when a roll, a landing or a get-up ends, the phase is set from the foot that is forward,
  so the run picks up on the right step (C1 stands on it). `rig.phase` is in the BODY CONTRACT, and Emberdeep sounds a
  footstep each time it passes a half turn: a phase that is set skips no footfall's sound and fires none twice.
  *Built, with C1 (Progress):* section 11g, behind `frame`, the full engine; its header says how. What measuring did not bear out: the phase
  is not set from a foot at the let-go. Of 24 phases tried at the end of each of 20 moves the best is nearly always one place: one foot under
  the body with its weight on it, the other passing it. So while a move has the feet the clock goes there by itself and waits, and whenever the
  move lets go the first step is a whole one. Out of the air the left foot stands (the jump's pose leads with the right knee), not the one that
  is forward. It crosses no half turn on the ground, so a roll has no footstep, where a quarter were heard inside moves and the next one double.
  A new word of the state whose move has the feet goes into `FEET_OFF` there. The feet that still slid while a pose let go of them (off a knee, off hands
  and knees, out of a crouch, a hard landing at a run) are B7's. `tools/moves/stride.mjs`.
- **B7. Feet that stay put** (all four): a foot that has planted is held where it stands, in the frame of what it stands
  on (a raft carries it), until it lifts; a big turn or a long stretch lets it go; on ice it slides. A pixel of skate
  shows from above (Carbon). Some of it is there: the natural gait plants its feet and times its last footfall to a
  stop (`halt`), with the state `ground` each foot stands on its own height, a raft carries the body
  (`body.riding`), and `mover-analog` measures the slip (under 1.5 units a second at the ninth tenth) and the limbs'
  stretch. The lock itself, in the frame of what the foot stands on, is the work, after 0.5.
  *Built (Progress):* section 11i, behind `frame`, the full engine; its header says how. What measuring said first: straight ahead at an even pace
  the gait's feet are nearly still in the world (under half a unit), and were drawn sliding all the same, 2 to 4 pixels a step from the side and in the isometric
  view, 6 to 9 up and down the screen from above, for a figure is drawn turned a little to the eye and, in a steep view, from a lower one. So there are two halves: a foot that is down
  is kept where it stands (3 to 12 units of slide in a stop, a turn, a sidestep, a flinch or off a knee, 21 in a hard landing at a run, 90 in a wind: now under 1), and every foot is drawn where
  the ground under it is (under half a pixel in every view). Where the pose holds a foot down that can't stay it takes a step of its own, so he closes his feet after a stop.
  New to the state: `rideX`, `rideY`, `rideTurn`. To read: `rig.planted` (B12's locked feet). Left to D2: on a hill the hips trail the ground by the
  ease meant for stairs, as they did: too high downhill, too low uphill. Left to C2's pose: the hand of a three-point landing goes along with a body that runs on. Left as it is: a body shoved
  aside by a solid says no speed and glides. At a push and a pull a foot is down once it has gone still over the ground (that pose has its feet in the floor while they swing), and a leg is drawn
  longer than it is on the move alone. On a hill as steep as 1 a foot that comes down further off than his leg reaches stands up to 3 over it (D2). Stepping to and fro
  under an aim or a load he is off both feet a fifth of the time, the price of steps that do not slide. `tools/moves/feet.mjs`.
- **B8. Contacts** (all four): a limb, a point, a weight and a window, published by the controller (a hand on a lip, a
  rung, a handle, a crate; the hips on a seat). Two-bone IK reaches it at the limb's true lengths, knees and elbows
  bending the right way; a reach that falls short bends the body (a crouch, a lean: effort for free; Carbon); the root
  never moves to satisfy a hand (Grok). The poles, bars and ropes move onto it when they are next touched (Grok).
  `E.ik3` is the two-bone solve there is, and `checkRig` already fails a hand more than 3 from the lip or the rope it
  holds.
  *Built (Progress):* section 11j, the full engine; its header is the manual, with a door, a lever and a chest to copy, which `tools/moves/contacts.mjs` runs as they stand there. Who has the thing says a point
  of the world for a limb: an action by its `contacts` (they were there since B2, and nothing drew them), a rule or a game by four numbers of the state (`E.contact`), and other screens are sent those. The
  figure does the rest, so no pose is needed: the engine's first door is five lines and has none. What measuring said first, hands from what they hold in real play, the three builds: a lip 1 to 2 units, the
  pull up over it up to 15 (the arms stayed up in the air while the edge went down past him), a block 1 to 4.5, two who hand a thing over up to 6; and 3 to 5 pixels of it were the drawing's, which turns a
  figure up to half a radian to the eye. Now under a unit in the world and under a pixel in every view. What it did not bear out: the hips on a seat are no contact, they are where the body is (F14); and a hand
  that lags to be smooth arrives late, so the body follows a thing that moves exactly, and only the way to it is eased. **Moved onto it**, with `frame`: the lip, along it and up over it, in both bodies (17j, 17b, 16c),
  the block (17m); and hand to hand (11h), always. **Left where they were**, for when they are next touched: the pole (.1 off), the ladder (.7, its pose knows the rungs: E4), the rope (a game draws it to
  `rig.hand()`, so it always meets), the rail (2.7 off, the chibi 5: hands told hand over hand were on the bar to .1 and his swing read worse), a wall climbed by its face (4.3 short of it, the worst there
  is: the pose stands off, hands and feet), the loads (0 to 5, the chibi's pot the worst).
- **B9. Blends that keep the limbs whole** (Carbon): hands and feet blend round the body (an angle, a distance and a
  height about the chest and the hips), not in straight lines through it, and the knees and elbows are solved after, so
  no limb shrinks and no hand cuts through the chest in the middle of a blend.
  *Built (Progress):* for the actions (section 11c, both editions), where a pose eases in, lets go or gives way to the next: the hand
  goes round the chest, the elbow turns about the arm, each limb keeps its length, and a turn once chosen is kept to. A foot goes
  straight: under the hips there is nothing to go round; so does a hand where the body itself turns over (two trunks 60 degrees
  apart and more) and where both hands hold one thing. **Left over:** a hand that passes close by its own shoulder, or a foot by its
  hip, can still turn the elbow or the knee over in a step (the hero set's Victory, let go of near its end: 10 units). No switch: no game shows such a fade yet, and the figure is main's to the
  bit. A change of move that leaps is B5's, which carries the limbs the same way. `tools/moves/act-figure.mjs`.
- **B10. One bus of events** (all four): footsteps, a contact made and lost, a window opened and closed (a parry's, a
  hit's), a release, from the step clock, for procedural moves and clips alike, each fired once. A session records
  inputs and a checksum, not events, so a replay derives them again; the check that it does is in the checksum
  ([What every part stands on](#what-every-part-stands-on), 7).
  *Built (Progress):* section 11l, always on, for nothing to ask for; its header is the manual, with one loop to copy, which `tools/moves/events.mjs` runs as it stands there. `rig.events`, read right after `rig.update`: what the figure did in
  that step, of seven kinds (`step`, `jump`, `land`, `splash`, `hold`, `release`, `beat`), each with its place and how hard. The figure works them out from the state it is given and from its own feet and hands, so a hero, a guard and another
  player's figure have them alike, from above and from the side, and nothing is sent for it. What measuring said first, 124 plays of the yard and the side course: the walk's clock (`rig.phase`) passes its half turn .07 to .2 s after the foot
  is down, and has none for 480 of the 756 feet that come down (a stop's closing step, stepping round on the spot, a lunge); so a step is a foot that was up and is down, with the switch or without, and a captured clip needs no mark in it. A window
  opens as its beat begins, and the next event of that name has it as its `was`. Beside what truly happened to both bodies at random play, at 30 to 400 steps a second: 50 of 50 splashes, 105 of 107 landings, 117 of 117 jumps, 313 of 316 footfalls, 382 of 382 beats of
  a blow, each in its step; on another screen, sent one state in four, every landing and splash and nine steps in ten. Half a millionth of a second a step. Tried and left: calls (`hero.on = { step, ... }`) given to the body, which lends its figure
  an ear: it told the thing thrown and who was stomped on too, but stood in five sections, put a function into the state, and told another screen less. **What it can replace:** in Emberdeep's own game the footsteps (`20-hero.js`, `h.stepPh`), at the owner's word, for they would come a tenth of a second sooner and at a slow walk too.
  What play hangs on stays the body's (`landed`, `stomp()`, `threw`) and an action's `on`. `CodexRig` and `DanRig` have them by the last line of their `update` (`E.eventsOf`); Codex has no feet, so no steps, and neither tells the beats of the rules' words or a contact, which are an `E.Humanoid`'s.
  *In the playground (#484):* no switch. One loop for the yard and the side course (`feel`, `CUES`), read once a step after his figure's update: a foot that comes down, pitched by the floor under it, with a little dust from a run on bare ground and at a
  sprint on grass; a jump, a landing and its dust, the water with a ring, a hand that takes hold; and the beats of a bonk, a bumped head, a hop off the coals and a fire put out. It stands in place of the sounds and the edges the yard kept by hand, but for a cut's swing and a
  stumble's scuff. The others near him are heard too, by how far off they are: the villager, the two sentries, the sparring partner, and the street's people at under half. Codex and Dan have the words' cues by the body's own flags (`cuesOf`). `PG.felt` counts them for a test. Emberdeep's `game.stateHash` does not yet.
- **B11. The three bodies by one dial** (all four): mass (with stiffness, damping, bank and stride), read by the
  controller and the poser alike; lengths in the body's own units (its leg, its arm), so a size changes nothing; each
  body lists what it can do, and a move it cannot do never starts. The lists are the BODY CONTRACT's, which is there;
  two of the three bodies are no Humanoid and take each new state in a rig of their own
  ([What every part stands on](#what-every-part-stands-on), 5); 0.6 comes first.
  *Built (Progress):* section 11m, the full engine; its header is the manual. Three words said to the body, options and fields of both: `mass`, `size`, `moves`; `hero.can(name)` asks; `rigState` tells the figure the first two where they are not 1, so
  another screen's figure has them too, and Codex and Dan ease by the mass in their own rigs. Three laws do all of mass: what its legs do takes √mass as long and gives √mass as far; another's push leaves 2M / (M + m) of itself; what flies, falls,
  hangs or floats has no mass in it. Measured at .5, 1, 2 and 4, the analog body (1 is the body there was): to a run .25, .35, .50 and .70 s; a sprint to a stand .21, .30, .42, .59; thrown about at a run .43, .61, .86, 1.22; a roll .42, .60, .85,
  1.20; a climb up .64, .90, 1.27, 1.80; a stagger's shove 41, 31, 16 and 7 units. Every top speed and every jump the same to the last digit, for a level is built on them; with one tile of run-up the heaviest jumps .7 of 53 short.
  **What measuring did not bear out:** a heavy walk is no slower of step (the speed is the level's, the leg as long as it was): its feet are down longer, under hips that ride lower and sink further (2.3 units a step at 4, 1.5 at 1), and it goes over the
  foot that bears it. Bank, lean, stiffness and damping want no word: a slower turn leans less, and every spring of the figure's runs on the one clock. And a body cannot say "this hit is a stagger to me": what a hit is stays the hit's, only its shove changes.
  **The sizes.** The figure was nearly free of its size in its natural gait; the body was not: told r and h alone, at 2 it caught neither a lip at its own reach nor a rail, and its rope ended 18 of its own units under its hands; at .5 its hands were 23
  short of the lip it hung from. `size` mends both, and only where it is said, since sized figures and wide bodies stand in games: of 498 states a figure of size 2 stood otherwise in 125, now in 12 (a slope's, a slide's given no length). Given its
  speeds times its size it runs joint for joint as at 1. The level's, at any size: speeds, the jump, `step`,
  `climbMax`, `vault`, `hopMax`, `rollAt`, `hurtAt`, `E.HEIGHTS`. **The lists.** `moves: ['ledge', 'roll']` is all it can do, `moves: { roll: false }` all but that; what it can not never starts, whoever asks, and what would have followed does. Emberdeep's
  units have had a `mass` of the same meaning all along, its hero 1.6: the engine minds a mass only where one of its own bodies was told one. Of 54 of the engine's states the Wanderer shows 53, Codex and Dan 21 each: their lists (`21-codex.js`,
  `22-char-dan.js`) are of those and of what has a stand-in, the playground's to read; `checkRig` goes on asking for every pose, for the game's own hero still swims, carries, hangs and swings whatever his list says. **Seen at 30 to 40 pixels:** a start, a stop, a turn, a landing, a roll and a blow tell 4 from 1 and 1 from .5 at once; an even run
  tells 4 and hardly 2; a stand tells 4 alone. `tools/moves/mass.mjs`.
  *In the playground (#484):* two rows of START AS (`startAs('weight')`, `startAs('size')`; `bodyAs`): his weight (his own, half, double, four times) and his size (his own, half, one and a half, double), his at once and at every start, and never told to the body
  until chosen. The captured getting-up goes by the body's own time (`1.53 / mover.action.duration`). Every station of the south side was worked at each weight and each size: at double he does not fit a doorway one cell wide, the passage he does, and the tall wall is his low cover; at half the low wall is his tall one, and what is over his
  head (the wheel, the switch, the crank, the book, a saddle) says TOO HIGH FOR HIM. The heroes' own weights and lists are as they were: the owner's to say.
- **B12. Tools to judge motion** (all four): in the playground, slow motion and a step at a time; the skeleton over the
  figure, its phase, its layers' weights, its contacts and its locked feet drawn (Grok, Astra); the same move in all
  four views side by side at real size (Carbon); checks that need no pixels (a locked foot's drift, a hand's distance
  from its target, the limbs' lengths, the ground never pierced, the time from a press to the first shift of weight,
  each event fired once); a matrix that interrupts every move with every other and looks for pops (Carbon, Muse).
  There to build on: `rig.debug(r)` draws the skeleton, the Gallery has a slow motion (Z, at .3), `mover-analog`
  measures a planted foot's slip and the limbs' stretch, the character sheet (`tools/ed-sheet.mjs`) lints sliding
  feet, pops and joints under the floor, `checkRig` the grip. New are the time from a press to the first shift of
  weight, the matrix, the four views on one sheet (a filmstrip is one view a run) and an address for each station.
  The owner judges on a phone: each tool has its button in the playground's touch bar, and its words are lines. What
  the tools draw P publishes, each under a public name: the layers and their weights with B1, the locked feet with B7, the
  contacts with B8.
  **Built, the first three** (#391): in the playground the comma is slow motion (three tenths, the Gallery's), the
  full stop stops time and then lets one step of the game through a press (1/120 s whole, whatever the slow motion;
  held, twenty a second; the label counts the steps and their milliseconds, which is the time from a press to
  whatever is watched for), and the slash is the sheet: the yard's four views side by side at the game's own size,
  in the new version. Each is a button of the touch bar (SLOW, STOP then STEP, 4 VIEWS) and, the first and the last,
  a row of the menu, for a pad. For the sheet the engine's split screen takes a view for each viewport
  (`game.splitScreen(4, { views: [...] })`, section 10j; `tools/moves/views.mjs`): one scene in several views at
  once, for any game.
  **Built, the skeleton, the layers and three measures** (#407): X draws the figure's skeleton over it and, under the
  place's label, his stride (the gait's phase) and what poses him, layer by layer with the weights (`rig.layers()`,
  B1's names), in the yard's both versions and on the side course, over him in every view of the sheet; the touch
  bar's BONES, a row of the menu; a second press leaves the skeleton without its lines, a third takes it away. Under the layers, three of the checks that need no pixels, read live on any hero
  (`bonesStep`; `PG.bones` for a test): how far his worst limb is from its true length, how far a foot is under the
  ground he stands on (the yard's new version), each the worst of the last second, and the time from a press to his
  first shift of weight (hips, chest, height or speed). It draws and measures what the engine publishes: P, when B7
  and B8 publish the locked feet and the contacts, a public name for each is all it needs (`bonesDraw`,
  `bonesLines`, `bonesStep` in `93-playground.js`), and the locked foot's drift and the hand's distance from its
  target are two more lines there. Left of B12: those (with B7, B8), each event fired once, and the matrix, which
  B5's suite has (`tools/moves/carry.mjs --matrix`, #402).
- **B13. Crowds**: fifteen joints are cheap, so every figure is posed every step and a replay never depends on the
  camera (Grok); what is far or off screen draws less, fewer capes and hair simulated and its contacts not refined
  (Astra, Carbon, Muse), as drawing only, never in the simulation. Off screen means off every view of a split
  screen, and a host's copy of a shared world has no camera: where a hand feeds play nothing is left unsolved.
  *Built (Progress):* nothing in the figure, three things in section 9 (`r.actor`, `r.visible`), for every game with no word of its own. What measuring said: a figure is posed in 5 millionths
  of a second a step (with `frame`, a cape and long hair 15, of which the cape 2.5, the hair .7, a contact nothing but while a hand is told a point, then 8), and drawn in 500: in Emberdeep's own
  horde of 150 the whole of the posing is 3% of a frame, the capes and the hair .05%, and putting the drawn bodies' pictures together 73%. A cape left alone off screen and settled as its owner comes
  in is 3 to 12 units from where it would have been and takes half a second and more to come back, to save .6 of the 26 thousandths a frame of 150 such figures takes: not built. What was: a body's picture (its outline, itself,
  its lit edge) is put together on one small sheet in place of three canvases of 256 x 256, pixel for pixel the same, in under half the time where the browser draws by its processor and a tenth less on a graphics card; a body whose picture is wholly outside the frame is not put
  together at all (a third of those drawn, in the isometric view); and what is outside the viewport being drawn is off the screen (Emberdeep's own line for it in `88-split.js` has gone). `every` with `key`, the
  one word a game may say for a crowd, drew all of it anew on the same frame and showed one viewport's picture in another's view: they take turns now, each view with its own. Found then, and mended
  since (#487): `hand()`, `tip()` and `head()` turned with the view the figure was last drawn in, 2 units at most from above, 7 from the side, so one never drawn, a host's, held its hand that much elsewhere; in a step
  they are the body's own now, and while a frame is drawn where the picture has them. Found, and left: a blow in a side view goes by the picture's plane once it has been drawn (`swingPlane: 'side'`
  says it outright); and its cape, which hangs from the shoulders as the eye has them, is 1 to 3 units from where a twin's is that was drawn all along, for .8 s after it is first seen, with no leap.
  The same picture in Firefox and in WebKit too. `tools/crowd-test.mjs`.

**The proof** (Astra): sprint, jump, land on the moving raft, run on, reach for a handle, open a door, run on: smooth,
at once, and the same on every replay. When that sequence is right, the frame is ready for the rest of the list.
The raft is in the yard today. The handle and the door are Part F's (F7, F8), four parts on, so the proof's one door
is built here with B8, as the first contact's test piece (a door pushed open by its latch), and F8 makes the rest.

**Left out of the system** (all four): a node graph of animation states; a weight and a rate of its own for every new
move; poses stacked without a cap; clips that take the body; poses that change with the view; blends in seconds of the
wall clock (game time is what they are measured in: rule 12); motion matching (a research project on a figure this
size: Grok).

## Part C. The feel: the courtyard test

**Side by side:** the rules are TM's, now, each behind its switch, in this order: C5, C6, C3, C2, C4. The poses are P's, after B2, each once its rule has merged. C1 is P's, with B6; C8 P's, after B4; C7 P's, after D6; C9, with A3, TM's, after C1 to C6. ([Working on it side by side](#working-on-it-side-by-side))

The first milestone (Astra's words): **sprint, jump, steer in the air, land, dive, slide, roll, sprint**, in both
directions, at every speed, with all three heroes and in every view, until someone does it again and again because it
feels good. Then the hill of Part D makes it **sprint, hill, slide, jump, land, roll, sprint**. The feel is mostly the
controller's; the pose reads what it decided (Grok: one jump pose with its numbers, one landing with its).

- **C1. Rise into stride** (Grok, Astra, Carbon): the end of a landing, a roll, a slide, a crouch or a climb is already
  the run when the stick is held, on the right foot (B6); let go, it settles. Half is there on an analog body: a
  roll's last beat comes up running at the speed the stick asks for, and with the natural gait a light landing at a
  run is run through. The slide, the crouch and the climb up (.9 s, let go of in its first beat alone) are the work.
  *Built (Progress):* section 19r, `riseRunning: true` on the Mover and, for its slide, its climb up and its get-up, on the Platformer. With the
  stick held, from the move's start until it runs: the climb up .9 s to .7, the slide .41 to .17 (it ends as it has slowed to a run; with
  crouch held it slides on), the get-up 1.72 to 1.5 and hits miss as long as ever; a vault and a hop down keep the speed brought to them, where
  they ended at rest. A landing and a crouch let go of had nothing to end: the body ran already, and now the figure does (B6). An entry of
  `E.ACTIONS` names the beat it comes up in by `rise`. Rule 2's heavy moves, paid in full: the landing of a slam, a bonk, a hit's flinch.
  In the playground: on in the yard since #486 (the circuit found it off); the side course's body has not got it.
- **C2. A weighted landing, as one curve** (all four): hips and knees absorb by the speed met, from a step down to a deep
  crouch and on to the three-point landing (`rig.land(strength)` today, in a few steps); after a long fall at speed, a
  roll or a stumble on (with G1). Today the Mover sends three strengths, by how far it fell and not how fast: .4 for
  a fall over 6, 1 from `rollAt` (26, less than the body's own height, and 1 already puts a hand down) and 1.2 from
  `hurtAt` (72); a fall of 26 or more landed on the move plays the landing roll. The Platformer's landing squashes by
  its speed already. One curve of the speed met takes the three's place, behind its switch.
  *In the playground (station):* the yard's new body is made with `landBySpeed: true`, and its station is the drop
  garden (`#playground/yard/<hero>/new/drops`), the first ground of the bigger playground: the yard is twelve columns
  wider to the east (58 x 28), and against the new strip's north wall stand five tops, two cells by three, rising
  westward: 12, 24, 48, 68 and 80. A run south off each lands at .15, .34 and .74 of 1 (his knees alone, ever
  deeper), off the fourth he rolls out of it, and with the stick pulled back in the air a hand goes down (1.07); off
  the highest he lands hard (1.26, the fall that hurts). The fourth is 68 where #376 says 64: a run off a top of
  exactly 64 is a fall of 63.95 by the step he leaves it on, .9999 of 1, and neither the hand nor the roll came. The
  tops are stairs from their east end (a jump at each face), a walk off one of 48 or more lowers him to hang first
  (A4), and no sail opens over the garden (a press in the air there is the landing's own), but after a leap off the cliff's top,
  for the circuit. `PG.inYard.landing` keeps
  the yard's last landing for a tool (`{ land, roll, hurt }`). The page is 2,369 bytes larger for it.
- **C3. Steering in the air** (Grok, Astra, Carbon): chest, hips and knees turn toward the stick in flight, so the
  landing already faces the way out; the air control itself by commitment (rule 5).
  *In the playground (station):* the yard's new body is made with `airSteer: true`. It has no station of its own: it is
  every jump in the yard, and the long run to the bonk's wall shows it best (`#playground/yard/<hero>/new/bonk`, from
  further south). Measured there: a jump out of a full sprint flies 78 units and lands at the sprint's 125 a second
  (56, landing at 85, without the switch); the stick let go in the air, he sails 71 and lands at 95 (31, and stopped);
  thrown across, the flight bends and keeps its speed; pulled back, he brakes to a stop at 49. Every station's own
  move is as it was: the playground's browser checks pass unchanged with the switch on.
- **C4. Walking off an edge** (Astra): a step that finds no ground becomes a fall without a jump: the foot searches, the
  hips drop, the arms open. With `ledge` on, a walk off an edge already turns and lowers itself to a hang (A4): this
  is the edge left at a run, or one with nothing to hold.
  *In the playground (#386):* the yard's new body has `walkOff: true`, and the drop garden is this rule's station
  too: a run off any of its tops is a fall with no jump, a jump off the same top is not. There is nothing to see of
  it until its pose: the word is `PG.inYard.mover.offEdge`.
- **C5. A jump by the button** (the Platformer has it, the ground views' body not): a tap a hop, held the full jump,
  the body leaving the ground on the press either way. *Not a charged squat (Muse asked for one; Astra and Carbon were
  against it).* As the Platformer's `cut` (the share of its rise kept when the button is let go), and an option of the
  Mover's: an AI's intent and every scripted `jumpPressed` in the suites hold nothing down, and they keep the full
  jump. To check with it: an analog body on the move chooses to jump a step it would else have climbed by the full
  jump's height (`_parkour`), and a tapped hop must still clear the step it chose.
  *In the playground (#371):* the yard's new body has `cut: .45`. From a stand a tap rises 8 units and a hold 34, with
  everything between; the page's own intents for him (while he aims, while his hands are busy) say whether jump is
  held.
- **C6. The bonk, everywhere it belongs** (the owner's question: Mario's wall): a long jump, a dive or a full sprint into
  a wall bounces off it and sits down hard, then shakes it off; walking into one pushes at it, as now. Today a run, a
  sprint, a jump and a long jump all stop dead at the wall and show the push .12 s on; the dive in its flight alone
  bonks, back onto its feet (the sitting down is new). The same touch of a wall also starts the ledge catch, the wall
  kick, a climber's latch, the push and a crate's shove: the item says which wins. An option, since a sprint that can
  knock the body down changes every game on the Mover.
  *In the playground (station):* the yard's new body is made with `bonk: true`, and its station is the buttress
  the dive had (`#playground/yard/<hero>/new/bonk`): from the reset point a full sprint north has its speed by the wall
  and is thrown back, sat down and shaking it off in a second (a jump press as he sits: .7 s); a run leans; a dive and
  a long jump bonk and sit. The buttress's west half is now a lower wall (52), where a long jump catches the lip and
  no bonk comes: the catch winning.
- **C7. A head bump** (Astra, Carbon): a jump or a stand-up into a ceiling or an overhang: the head ducks into the
  shoulders, the rise stops, the fall begins. The Platformer's rise is stopped already (`hitCeiling`), with no pose
  for it. The ground views have no ceiling: a solid overhead that the body's 32 of height reaches pushes it out
  sideways, and a jump goes on rising. So this waits for D6's clearance and lands after it, out of this part's order.
- **C8. Start and stop** (Muse): a lean into the first step, a settle of the chest on the stop (the stop on both feet is
  there, and on the analog body the lean into the start), the cape and hair carrying on past it (rule 9).
  *Built (Progress):* section 11k, behind `frame`, the full engine, with D2. Nothing has to be said: the figure reads both off its own speed, so every body has them, on any gait. What measuring said first: at a stop
  he leant back 9 degrees and faded upright, with no settle; and the cape and the hair swung past and back by themselves, so they were left alone. Now the chest is 22 degrees ahead .06 s after the stand (9 out of a walk),
  the knees and the arms take it, he comes back past upright and is at rest .4 s on, the cape after him; and from the first step of a start it is thrown ahead (17 degrees at .07 s, where it was 8). They are entries of `E.REACTIONS`
  (`start`, `stop`), through 11e's one spring. A stop played whole as he stands looked snapped: it begins in the last two fifths of the braking. A tap of the stick nods him, 18 degrees where it was 9. `tools/moves/walk.mjs`.
- **C9. The chains, audited** (Grok, Astra, Carbon): every pair of moves in rule 3's chain hands over its speed and its
  pose; a test runs the chain and measures the speed at each join.
  *Built (Progress):* `tools/moves/chain.mjs` runs the chains on the yard's body and measures the ground it covers on
  the step before each join, on the join's own step and in the .2 of a second after. Run, jump, dive, slide, roll out
  and run keep their speed at every join, at a sprint, a run and half a stick, in every direction; so do the
  courtyard's chain, three jumps in a row, the long jump, the hill's slide with a jump off it, and a rope's release.
  What spends speed is what rule 3 names: the slide's grip, a hard landing's stumble, a wall, and the ground under a
  body going faster than the stick asks. One join did not hold: the roll a landing is rolled out of began at 165 for
  a sprint's 125, ended at rest, and came up at two thirds of a run. `rollOn: true` (section 19o) is its mend: the body
  rolls on under its own speed, 125 through the roll and out of it with the stick held, slowing to a stand without.
  *In the playground (#451):* `rollOn: true` on the yard's new body. Its station is the drop garden as it stands
  (`drops`), with a fourth line of how-to: a run off the fourth top lands at 85 a second in a roll that is the body's
  own state (`PG.inYard.mover.rolling`), no action, is never under 85 through its .48 of a second, and is running at
  85 after it; with the stick let go as he lands he slows through it and stands. A jump pressed a fifth of the way
  through it is not taken; pressed in its last moments he jumps as he comes up. The band says ROLLING ON, and the
  landing the yard keeps for its tools says he rolled, by either roll. A sprint off that top lands at 125 and rolls at
  125, but the hill's foot stands 108 units south of the top's edge and a sprint's flight and roll take 114: he meets
  it in the roll's last tenth.

## Part D. Ground that is not flat

**Side by side:** TM's: D1, then D3 and the rules of D4 and D5, and D6 later. P's: D2 and the poses of D4 and D5 after B7, those of D3 and D6 after B2, each once its rule has merged. ([Working on it side by side](#working-on-it-side-by-side))

The largest piece of engine work outside the animation system, and one of three (clearance, D6, and water with depth,
E8, are the others): the ground views' height map is in steps today. The side views have much of this part already,
and the Mover takes their names: a slope tile (its `from` and `to` heights) with `momentum`, a tile's `friction` (ice)
and `carry` (a conveyor), moving platforms, a crouch into a box half as tall that stands again only where there is
room, a ceiling that stops a jump.

- **D1. Slopes in the ground views**: a cell's floor may rise from one side to another, so a hill is a hill; the height
  map, the body and the drawing all learn it, in every view. What reads a floor's height today, and learns the slope
  with it: the map's `heightAt`, `groundAt`, `collide`, `standable`, `ledge`, `wall`, `landing`, `drop` and `ray`
  (so sight and hearing, section 17d), the solids of section 21g, the floor baked for each view, shadows and lights,
  the flow field.
  *In the playground (#388):* the yard's hill station (`#playground/yard/wanderer/new/hills`), in the east strip
  south of the drop garden: a long hill three cells wide, up two cells to a level top (32) and down its far side, a
  grade of 1; south of it a gentle ramp, four cells to the same height (a half), with a steep one beside it, one cell
  (2). The gentle ramp's south flank rises from the floor beside the way to the steep one. No switch on the body.
- **D2. Slope gait and uneven footing** (Grok, Astra, Carbon): short steps uphill, long ones down, the torso leaning to
  the grade (the whole body tips only a little: Grok); each foot on its own height on rocks, curbs and hillsides, the
  pelvis between them, the feet locked to the ground's height and its slope (B7).
  *Built (Progress):* section 11k, behind `frame`, the full engine; its header says how. What measuring said first: uneven ground was there since B7 (curbs, stairs and cells of 0 to 3; a foot is now down on it as it lands, where it was up to 2.8 over it), and a hill was worse than "the hips trail it": the solve follows the ground at a stair's pace, 60 a second, so a run up a long hill of 1 sank him 39 under it, a sprint 73, and down one he ran with a foot 11 over it.
  So on a slope the pose is made as on the level and laid on the hill after it: hips 8.4 to 12.1 over it (10.2 to 11.7 on the level) where they were -73 to 18, and no foot that stands more than 1.3 off it. He leans toward the hill, up, down and across. His steps are two thirds as long up a
  grade of 1; down they are as long as ever to a half and a fifth shorter down 1: long ones there were tried, and a walk became a run. `rig.phase` is the distance's still, so footsteps come oftener uphill, one for each foot that comes down,
  the same on a replay. A boot turned along the slope was tried and does not show at this size. Lying, crawling on his belly and sliding he lies along the hill. Mended since (#487): `hand()` in a blow, an aim and a cast trailed a hill (up a long one of 1 at a run, 27 under the hand that is seen), and is the level's now, within 2.5 of it (7 in a blow). **Left as it is:**
  without `frame` the figure still sinks; at a hill's end the words alone (another screen, a game with no `ground`) have the foot ahead up to 6 off for a step; past a grade of 2 his knees go into it. `tools/moves/walk.mjs`.
- **D3. The downhill slide** (all four: Mario 64's hill): past the steepest walkable grade the feet scrabble and the body
  sits into a slide it steers and can jump out of, keeping its speed; a lip at the bottom to launch from.
  *In the playground (#395):* the yard's slide (`#playground/yard/wanderer/new/slide`, and `.../lip`), in the field:
  twenty-six columns more to the yard's east (84 x 28), the slide against their north wall. A top of 96, nine cells
  wide, and a hill down from it to the south in three cells, each falling 32 (a grade of 2); south of its west five
  columns the flat ground to slide out on, and in its east four the lip, three cells from the foot: a rise of 16 in
  one cell that ends in a drop. West of the top a stone step half its height is the way up, two climbs. It falls to
  the south, not to a side: a slope that falls east or west turns its face from the isometric view's camera or
  toward it, and a tall top anywhere but against the north wall hides what stands behind it. The switch is
  `hillSlide: true` on the yard's body, all over the yard; D1's hills say `slide: false` and are walked as they
  were (its long hill has a grade of 1, over the .8 he stands on, and its station is his feet on a slope).
- **D4. Slippery ground** (all four): ice, mud, oil, wet stone (a floor's tag): a foot shoots away, the arms wheel, the
  stride saves it or it sits down and gets up; at speed, turns and stops slide; locked feet slide too (B7).
  *In the playground (#396):* east of the slide, four stations (`#playground/yard/wanderer/new/rink`, `icehill`, `mud`,
  `oil`): a rink of ice twelve cells by twelve with a post in its middle; an icy slope down onto it from a snowy
  top of 32, four cells each falling 8 (a half: walked on any other ground, a slide on ice); a strip of mud along
  the rink's south side; a patch of oil five cells by five in the open (at a run he is on it a second, what a
  turn needs to put him down: three by three was too small). Two columns of grass stand between the rink and the
  yard's east wall, so what slides off the ice sitting stops on grass (the yard is 86 x 28). The switch is
  `traction: true` on the yard's body and `friction: { ice: .15, mud: .6, oil: .05 }` on its map.
- **D5. Moving floors** (Astra, Carbon): on a raft, a lift or a cart, the feet held to it (B7), the knees flex against
  its acceleration and the weight leans into its turn; a tremor widens the stance. The carrying is there (section 21g:
  a solid that moves takes what stands on it along, up and round, `body.riding`; the suite `ride`; the yard's raft and
  lift): the body's answer is the work.
  *In the playground (#400):* `brace: true` on the yard's body; the lift and the raft are its station as they stand,
  and BRACING is on the band while the push is over a fifth. On the lift it reaches .42 as it starts and stops. On
  the raft it is .04 at the most: the raft swings to and fro as a sine, 11 units a second squared at its ends where
  `braceFull` is 300, so there is no jolt as it sets off and next to no lean as it turns.
- **D6. Low ceilings, and the clearance they need**: under a low beam the body ducks as it passes, a crouch the ceiling
  forces, and under a lower one it crawls. New physics in the ground views, where a body is 32 high whatever its
  stance (a crawling body is stopped by a beam it should pass under) and nothing stops a rise from below: a height by
  stance (standing, crouched, crawling), a ceiling that stops a jump, and a look for room before standing up, as the
  Platformer's crouch has. Rule 11 and C7 stand on it.
  *Built, the pose of `duck` (Progress):* laid on in section 11e, behind `frame`: the back over first, then the knees, until the top of his head is as low as the ceiling makes it (it was 5.8 over the underside of a beam at 26), his face still ahead, with the gait, a load
  and a blow going on over it. It is no entry of `E.REACTIONS` (their cap leaves the head in the stone) nor of `E.ACTIONS` (`headHit` would take its place just as the head meets the beam). `tools/moves/over-under.mjs`.
  *In the playground (#437):* `clearance: true` on the yard's new body (`crawl` was on). Along the south wall east
  of the wire (its station `beams`): four beams across a lane, each a solid of the map's above the ground on two
  posts, their undersides at 40, 26, 16 and 8 (`BEAMS`, `PG.beams`). Walking east from the station's reset point he
  passes under the first at his full height, ducks under the second by half at his own pace (85 a second), goes
  down on hands and knees for the third and is up again 7 units past it (11 before #442's rule), and stops 7 short of the
  fourth's middle.
  A jump under the first stops 8 up, where the open gives him 44, and he drops straight down; a crouch let go under
  the second stays 26 high until he is out. The yard says HEAD BUMP on `headHit` and DUCKING while `ducking` is
  over .2. The lift is the yard's one other solid above the ground: a body under it as it comes down is pressed
  into a duck and a crawl before it is pushed aside.

## Part E. Climbing and water

**Side by side:** TM's: the rules of E3 (with E2's `kickOff`), E4 and E5, and E8 after D6. P's: the poses of E2, E3, E5 and E6 after B2, of E1, E4 and E7 after B8, and E8's once its rule has merged. ([Working on it side by side](#working-on-it-side-by-side))

- **E1. Reaching for a lip** (Grok, Astra, Carbon): in a jump with a ledge in reach, the arms go up and forward (a
  contact: B8), so the catch reads at thirty pixels and is something to aim for.
  *What B8 leaves to it:* the rule alone. Where a jump will catch a lip, its `rigState` says both hands there as 17j does hanging (`HOOKS.holds(extra, left, right)`): what is not yet in reach the arms are held
  out to, straight, and in the air the body does not bend. They are there .1 s after it is said.
  *Built (Progress):* in both bodies, with `frame`. `rigState` runs the catch's own tests along the jump as it goes then, .24 s ahead and step by step, and says both hands where it will hang. It keeps nothing and changes nothing of the body. Every catch of 744 jumps in the ground
  views and of 549 in the side views was said before it came (the hand under 1 from the lip as he takes it, where it was 12); of 1,033 with the stick thrown about in the air 8 said one that did not come. 20 to 50 millionths of a second a step in the air.
  The state says the lip's height too (`hangZ`, with `shimmy` 0: a climb from the floor says no shimmy, and is lowered by half), so from above he is drawn down to it while he reaches and not at the catch (section 11j). `tools/moves/over-under.mjs`.
- **E2. Kicking off from a hang** (Muse, Astra, Carbon): from a hang, a jump away from the wall: the knees coil and the
  feet push the body out (dropping and lowering are there). So is the kick itself, in both bodies: a jump with the
  stick held away from the wall leaves backwards at most of a run's speed. Its pose, the coil and the push, is the
  work.
- **E3. A slipping grip** (all four: Shadow of the Colossus): out of breath or hit while hanging or climbing, one hand
  loses its hold, the body drops a little and the hand slaps back on; a second miss lets go.
  *In the playground (#410):* `gripSlip` and `kickOff` are on in the yard's new body and the side course's. The yard has
  a wall to hang from in the field (`#playground/yard/wanderer/new/grip`: a jump climbs it, a slow step off its far
  edge hangs him) and a weight that swings along the face he hangs from, once round in 4.4 seconds. In the middle of
  the wall it passes him every 2.2 s: the first hit takes a hand off, the second takes him off. At an end of its swing
  it comes once a round and he holds every time, by one hand and then the other. Out of breath on the cliff a hand
  comes off, he sags and then drops. The band says ONE HAND OFF while `slipHand` is set, and KICK OFF rises as the
  rig's state says `kickOff`. P: the poses will show here as they land, with nothing more to do in the yard.
- **E4. Ladders in the ground views** (all four): get on from the foot or from the top, opposite hand and foot on the
  rungs (contacts, and the gait's clock: Carbon), swing over the top, slide down held, leap off. The Platformer has
  ladders; the Mover none. The rig has the pose (the state `climb`: hand over hand on a ladder); the side course has
  no ladder to show the Platformer's (A9). The beast climbs its own way or not at all.
  *In the playground (#414):* two stone towers 64 high in the open south-east of the yard's tree, four cells between them,
  a ladder up the inner face of each (`LADDERS`, the yard's body's `ladders`; `pgLadder<height>` draws them; the list's third is the circuit's). Each ladder stands
  4 out from its wall on stand-offs, so the two are 56 apart, the leap's distance, where the towers' faces are whole
  cells. The west tower's top is two cells by three, to walk on. The band says ON THE LADDER and SLIDING DOWN; the leap
  says KICK OFF, E3's word. The side course's body says `rungs: 8`. Until P's pose he is drawn as on a wall he climbs.
- **E5. Going into water** (all four): feet first or a steep dive goes in straight, a flat fast dive belly-flops, and both
  become the swim. (Today every way in is the swim at once, with a splash by how fast it fell.)
  *In the playground (#418):* `plunge: true` on the yard's new body and the side course's. Nothing new is built: the
  pond's low bank (20 high, its station `bank`) is what he jumps and dives from, and the sand of its south shore is the
  level shore. Off the bank a jump or a walk goes in feet first; a sprint, a jump and the roll button in the air go in
  clean and he glides 48 on; from the sand a dive at a run is the belly flop. The band says GOING UNDER, DIVING IN or
  BELLY FLOP while `plunging` says which, and the flop's step (`flopped`) has a slap and a shake. The bank's how-to has
  two more lines.
- **E6. Treading water** (all four): still in deep water, upright, the arms sculling wide (it reads from above), the legs
  kicking under. (Today it lies level and still.)
  *Built (Progress):* still in deep water he comes up out of the stroke by himself: upright, the surface at his chest with a line of foam round it, the arms sculling on it 1.7 to 2.5 arms' lengths apart, the legs kicking in turn, faint under it. He stands up below a twelfth of his quickest and
  lies down again from a seventh, through one spring that a change of mind half way turns back, so a tapped stick only leans him: down in .4 s, up in .7 s from full speed. It is the level swim's own pose (`TREAD`, section 16c), not an entry over it, so a hit, a load, a gesture and the head lie on it as they
  did. A plunge and a break of the surface end in it where he stays, he goes under out of it, and at a bank his hands stay clear as his head does. Between the two no joint goes more than 1 unit in a step of 1/120 s, whenever in the sweep he goes or stops. The side views' body, held up at the surface, hangs upright there
  too (it says `swimPitch`). The classic style, which draws no water over a body, keeps the level swim. `tools/moves/over-under.mjs` (21 of its checks fail without it; and the suite can fail in `moves-test` now, where its `process.exitCode` was not heard).
- **E7. Climbing out, in full** (all four: Wind Waker): hands on the bank, the chest over, a knee up, standing or running
  on: the pose of A4's climb, its hands on contacts.
  *Built (Progress):* it wanted no new pose: the ladder's top (`overTop`) serves, once the rule says where the edge is (`lipX`). A move of the body may say words with the switch on alone (`framed` in what its `at` gives back: section 17b), so every climb up over a ledge has it, in
  both bodies, out of the water or not: the hands press down, the chest goes over, a foot comes up beside them and stays 1.5 past the edge as he stands up out of it. `tools/moves/over-under.mjs`.
- **E8. Under the water** (Astra and Carbon should; Grok must): the body pitches with the stick and strokes, and breaks
  the surface with the head thrown back. The Platformer swims under water already (in a water tile it sinks slowly,
  strokes on each jump and leaps out at the surface). The ground views need more than the water drawn so a body under
  it shows: water there is a floor's tag on a blocked cell, with no depth, and a swimmer out of breath "goes under" as
  a hazard does. The tile map learns a depth of water: the third large piece of engine work, and
  last in the part.
  *In the playground (#438):* `swimUnder: true` on the yard's new body, and the yard's map says how deep its deep
  water is (`depth: { deep: 40 }`: the pond, the channel south of it and the coals' pool). Toward the pond's east
  shore the bed comes up in two shelves, 26 and 14 (`POND`, set by the cell with `map.setDepth`). Its station is
  `dive`, on the pond's west shore. Crouch held takes him down to the bed in a second and a quarter; let go, he is
  afloat again 229 steps on; a press of jump is a kick of 7.6 units in a tenth of a second, where letting go gives
  1.8. Under water each shelf stops him at its edge until he has risen over it. The yard says UNDER WATER and rings
  the surface where he goes under and comes up (`pondStep`, `PG.pond`). It gives him no breath to run out of
  (`breathMax` is not set): the yard has no meter for one. Down on the bed he swims beneath the raft (since #442's
  rule; it was a wall to him at any depth before), and at the surface it is a wall to him still.
  *Built, the pose (Progress):* `swimPitch` and `surface` (section 11p), in both bodies. What was there: as he went under he leapt 18 up, and was drawn solid at any depth, swimming the crawl level. Now he lies the way he points and swims by strokes, a jump press being a kick; he is drawn
  through the water, the fainter the deeper; and he breaks the surface to the chest with his head thrown back. Out onto a level shore his feet step up from under it. For IY: in the yard the page's caption covers him when he is 40 deep. `tools/moves/over-under.mjs`.

## Part F. The controller, and everyday things

**Side by side:** F1 to F6 are IY's, now. F7 to F14 go whole (rule and pose) to whoever has finished their own list: F10 to F13 after B3, the rest after B8. ([Working on it side by side](#working-on-it-side-by-side))

The second brief asked the four whether the controller needs a selection wheel like Grand Theft Auto V's (the owner's
idea, to open up the buttons). All four: **never for moves**. Every move in this plan comes from the stick, a tap or a
hold, the body's state and the world in front of it; a wheel would make the player name the move before the ledge, the
door or the ice made it plain. What a game adds (weapons, tools, items, gestures) is a choice that stays until it
changes: that gets slots, and a wheel where a game has many. The engine offers them; a game decides whether it has
them at all.

**The map as it is** (the playground's new version, `NEW_INPUT` in `93-playground.js`, read on 2026-12-18; in the
names of the standard, `docs/CONTROLS.md`, which writes the pad the PlayStation way: this part's X and Y are its □ and
△). The left stick, the d-pad, WASD and the arrows move; ✕ or Space jumps; ○ or C crouches (in the air the pound;
with the hands full it sets the thing down); □, J or the left click is the sword (and throws what is held); △ or E is
the use: talk, open, pick up, throw (since v0.170.2; on the side course they grab and throw); the twirl is a quick
full turn of the stick, or T or the right click (V too on the side course), with no face button of its own (since
v0.170.2); L1, F or K pulls, and guards; R1 or L rolls (in the air, the dive); L2 or R, held, locks; R2 (by its
travel), L3 or Shift sprints; L2 with R2 draws the bow; Create or V changes the view, and `[` and `]` turn it 45
degrees (keys only); Options or Esc opens the menu (since v0.171.0: the game's pause panel with the playground's
rows, the way back to the Gallery its last); N or d-pad right is the next hero, G or d-pad down the
other version. Nothing reads the right stick, R3 or the touchpad. Touch: eight buttons (block, lock, use, crouch,
roll, sprint, sword, jump), three to a row; the twirl there is the stick's turn alone.

**Since F1 and F2** (#365) that map has changed in four places: the d-pad no longer moves (its four are the slots, with
the keys 1 to 4); N and G have R3 and the touchpad's click beside them, not the d-pad; □, J or the left click uses what
the hands have ready, so the bow is that button's and the chord of the triggers is gone (L2 only locks, R2 only
sprints); and the touch bar has a fifth button, for the next thing. The right stick is read by an open wheel alone.

**What binds this part** (the audit):
- **The standard.** One action a key in a scene ("a key that both attacks and talks is a bug"): until v0.170.2 the
  attack button was also the use, and d-pad right and down still both walk the hero and switch him, which F2 mends.
  Common
  actions never need a chord or a stick's click (`docs/STANDARD-FEATURES.md`): the bow's chord goes (F1). The d-pad is
  for quick actions in play where the stick moves (`docs/CONTROLS-PAD.md`, 4), which is F2's slots; but every preset
  of the engine has the d-pad on the moves and keeps it there whatever is bound (`FIXED_CODES`), and the menus are
  driven by it, so the slots come with a preset that frees the d-pad in play, as an option.
- **The keyboard.** The number keys 1 and 2 are the shared keyboard's start, pause and join (`KEY_HALVES`), and half a
  keyboard has eight buttons where the third-person map has nine actions already: slots and a wheel are a pad's and a
  whole keyboard's, and two at one keyboard go without them.
- **Emberdeep's own game** has no button free and no jump ([What every part stands on](#what-every-part-stands-on),
  8): nothing bound here goes into the game with a move.
- **What a change to these maps touches.** In the playground: its maps and touch set (`PG_KEYS`, `NEW_INPUT`,
  `SIDE_INPUT`, `gameInput`, `touchSet`), and since v0.171.0 the foot's slots (`HINTS`, `HINT_WORDS`), the prompts and
  the stations' how-to lines (`HOWTO`), the menu's rows and Keys & help's groups (`pauseRows`, `helpGroups`), with
  their lines (`playground.hint.*`, `.prompt.*`, `.howto.*`, `.help.*`, `.button.*`), `ed-playground`'s presses and
  its phone's list, and the census's count. In the engine:
  the presets, the actions' names for the Controls screen (the engine names 22; `twirl`,
  `pull`, `walk`, `lock`, a slot or a wheel show under a fallback until they are named), `API.md`,
  `docs/STANDARD-FEATURES.md` and the table by genre in `docs/CONTROLS.md`.
- **The owner's play test of the standard** on real devices is still open (`git show c90d6af:docs/HANDOFF-CONTROLS.md`): this part
  changes the third-person row before it has been played.

- **F1. One readied thing** (Grok, Astra, Carbon): the hands hold one thing at a time (nothing, the sword, the bow, a
  tool; a carried thing for as long as it is carried); the attack button (□, J, the left click) does what it does: a
  tap its light use (the combo, a shot), held its charged one (the spin cut, the bow drawn, aimed with the right
  stick, the run slowed). It draws itself (F11). The bow leaves the chord of both triggers, which fights a lock at a
  sprint (Grok, Carbon). That chord is the lock held (L2) with the sprint's trigger (R2) as the draw, in the
  playground's own code and for the Wanderer alone. Off the triggers, the draw is how long □ is held, in game time,
  and no longer the trigger's travel: named, since the standard gives the triggers to "fire and aim". The tap's shot
  starts on the press and the hold draws on from it (rule 1). This one is the playground's own code, as the bow and the
  blows are there today (F13 moves the bow into the engine), and may share a pull request with F2: alone it has only the
  number keys to ready a thing by.
  **Built** (#365, with F2), in the yard's new version, for a person's body (another body has no slots: J is its
  strike). The hands have the sword, the bow or nothing; a carried thing still has the button while it is carried, and
  the axe and the rod stay where the use button takes them up. With the bow: the press nocks, a tap's arrow leaves a
  fifth of a second after it at three tenths of the bow's strength, and held it draws on to full in about a second of
  game time; let go on the way, it looses at what it had reached. With the sword the tap is the combo and the hold the
  spin cut, as before. Put away, the attack press takes out what he had and uses it on that same press (the sword
  drawn and the cut are one press: the least of F11; the bow comes into the hand as it is readied). Not here: the aim
  by the right stick (F4).
- **F2. Quick slots, and a wheel where a game wants one** (all four): the d-pad's four directions are four slots
  (three things and put away; Carbon), the number keys on a keyboard. A game with more holds a button for one wheel
  (the d-pad's up for things, its down for gestures; Carbon) and picks with the right stick while the body moves on.
  It never pauses or slows the game (it is input, logged for the replay: Grok, Carbon, Muse), equipping never fires
  the thing, and it never makes a move by itself. (The playground's hero and version keys leave the d-pad when the
  slots come: for R3 and the touchpad's click, which nothing reads, beside N and G; a pad with no touchpad has the
  menu's rows.) A wheel is new interface (the engine has menus and a HUD prompt, nothing radial) and new input (the
  right stick is `input.padAim`); what the mouse and the keys do in it is part of the item. A session records the
  pad's axes, so the pick replays.
  **Built** (#365, with F1). In the engine: `E.Input.slots(preset)` (a copy of a preset, its d-pad's up, right, down
  and left as `slot1` to `slot4`, with the keys 1 to 4 where the preset has them free; every preset itself is as it
  was), `input.nav(way)` and `input.dpad(way)` (the menus keep the d-pad: `E.Menu`, `E.Dialog` and the Shell read
  them), and `E.Wheel`, opened by its action held a quarter of a second, the tap before that the game's own. In it the
  right stick lights the entry it points at, the mouse the entry that lies its way from the middle (a click on one
  picks it), an entry's key lights it (the slots' keys, in the playground), and two actions a game may bind step round
  it (the mouse's wheel; not bound in the playground, where the wheel zooms the view). Letting go picks.
  In the playground:
  up the sword, right the bow, down put away, left an empty slot (the yard has two things for the hands, so the fourth
  waits for a third); up held is the wheel of his things, down held the wheel of four gestures (held poses of the
  engine's). Since the tap comes first, holding down puts the thing away before its wheel opens: a gesture wants his
  hands free anyway. Two at one keyboard have no slot keys, as this part's audit said. By touch one button of the bar
  takes the next thing; a wheel by touch waits for F6. Its suite: `tools/moves/slots.mjs`.
- **F3. The use button, one prompt** (all four): △ does the one thing in front of the body (with E: the third-person
  preset's own action, `interact`); when two are, a set order (a seat, a person, a fixture, a pickup: Grok) and no
  flicker between them (Astra), the right stick choosing between them (Grok); while carrying, a tap throws and a hold
  sets down (Grok, Carbon, Muse). Taps and holds are measured in game time (Muse asked for steps: rule 12). In the
  playground since v0.170.2, as its own code: △ or E talks, opens, picks up and throws, on the press; the attack
  button still throws what is held; a crouch press sets down. Not built: the prompt, the set order, the choice
  between two things, and the hold that sets down. On that last: a tap is told from a hold only at the release, so
  "a tap throws" makes the throw wait for the button to come up, which would be rule 1's one exception; as built the
  throw is on the press and the set-down on crouch, and the plan keeps that unless the owner wants the hold. The
  right stick cannot choose between two things and turn the camera wherever two things stand near: the order is
  F4's. And the parts of the rest are there: Emberdeep's own game has a use button with one prompt (`heroPrompt`,
  `promptUse`, `townUse`: the waystone first, then the nearest, its touch button named by the verb), and the engine
  has `E.targets` and the Shell's HUD prompt. The engine's use button is made of those, and the playground's
  `inReach()` gives way to it.
  **Built** (#372). In the engine, both editions: `E.Use`. Each step the game gives it the things that can be used
  now; it has the earliest kind of its order (a seat, a person, a fixture, a pickup, or the game's own), of one kind
  the nearest, in front of the body (a range from the thing's rim, an arc, a height, a little further at a run), and
  keeps to it: another of its kind takes its place only when nearer by 4 units, and it is kept a quarter past the reach
  it was taken at. `update()` answers the thing on the press; `use.prompt` and `use.label()` are the prompt's, which
  the game shows (the playground's own line over the foot, as since v0.171.0). In the playground: the yard's things
  go to it each step (`usable()`), each with how it is used (`useHow`: the bench a seat, the villager a person, the
  chest, the lever, the tree and the rod fixtures, the herb, the pots and a dizzy slime pickups), and the old chain of
  tests is gone. Kept as built, for the reasons above: the throw on the press, the set-down on crouch. Not built, and
  the owner's to want: the right stick choosing between two things (`use.choose(thing)` and `use.all` are there for
  it; F4 has the order of the stick's jobs). Its suite: `tools/moves/use.mjs`.
- **F4. The right stick**: it turns the camera (the views' turn, on keys today), and aims while the bow is drawn (Grok,
  Astra, Carbon). One order, since this part gives it four jobs: with a wheel open it picks; with an aim held it
  aims; else it turns the camera; and it chooses between two things in reach only if the owner wants that over the
  camera there. The turn is by steps: the keys turn the view 45 degrees a press (`game.rotateView`), and a map bakes
  its floor and walls for each view it is seen from, so a turn that follows the stick freely is a cost to measure
  before it is promised. In the standard the right stick aims in a 2D game and turns the camera in a 3D one, and in
  Emberdeep's own game it aims: the engine offers both, a game chooses. On a keyboard the mouse aims the bow (the
  standard, 3).
  **Built** (#375). In the engine: `game.aimAngle(body)`, the way the player aims or null: the right stick through
  the view while it is pushed, else from the body to the mouse's point where the mouse aimed last; with `since`, a
  mouse left lying since the aim began aims nothing. The turn needed nothing new: the stick's sides are codes a game
  binds (`PadRAxisLeft`, `PadRAxisRight`), `input.repeat` turns on while one is held, and each step is the keys' own
  `game.rotateView(45)`. The order is the game's to keep, and the playground keeps it (`stickStep`, the yard's new
  version): an open wheel, else the drawn bow's aim, else the view's turn, a step at once, another after .45 s and
  then every .3 s; a push begun for a wheel or an aim turns nothing until the stick is back in the middle. He turns
  to the aim (the Mover's lock, with a point 200 units that way) and the arrow flies there. Not built, and the
  owner's to want: the stick choosing between two things in reach, and a turn that follows the stick freely (the
  cost above is not measured). Its suite: `tools/moves/aim.mjs`.
- **F5. The twirl's turn of the stick** (the owner: the twirl should not take a whole button; first in the
  playground, where △ becomes the use button): a quick full turn of the stick at its rim, Super Mario Odyssey's spin;
  a turn back, or one that passes near the middle, is not one, so turning round never twirls (Grok); its key stays
  (T, the right mouse button) and the legend says it, as a spin of the stick is hard to find (Muse); a game may
  switch it off (Carbon). The engine takes it as an option of the twirl, for every game and for the Platformer too.
  The first half is in the playground since v0.170.2, as its own code (`stickSpun`): the turns of the last .55 s
  are summed while the stick is out past seven tenths, a pass near the middle starts it over and a turn back takes
  off what it had. The second half, the engine's option, is left, and the code says this of it. The page reads the
  move itself, so the keyboard's eight ways, the d-pad and a touch stick make the turn too, and "at its rim" is
  seven tenths. Input sequences (the engine's old section 10h, cut as unused) could not say it (eight directions off the move actions,
  pressed past half, passing over what does not match): in the engine it is an angle counted inside the twirl. The
  Controls screen can neither list nor rebind a gesture, and a pad has no key to print for it: its how-to there is
  the turn of the stick alone (0.7).
  And on the side course nothing keeps a turn from also being, on its way round, a crouch, a ground pound (down, in
  the air) or a grab of the hook (up): for the Platformer the option guards those, or is a game's to turn on.
  **Built, the engine's half** (#384): `twirlSpin: true` on an `E.Mover` or an `E.Platformer` (off unless a game
  asks; `twirlSpinTime` .55, `twirlSpinRim` .7). The count is the playground's, moved inside the twirl's step
  (`_twirlSpun`): read from what `update()` is given, an input's `move()` or an intent's `move`, and for the
  Platformer's intents from its left and right, up and down. The playground's own `stickSpun` is gone: the yard's body
  and the side course's are made with the option. For the Platformer it is the game's to turn on, with no guard: the
  section says what a turn passes on its way.
- **F6. Touch** (Astra, Carbon): eight buttons (jump, crouch, the readied thing, use, guard, roll, lock, and the slots),
  sprint at the stick's outer ring. Eight is today's count, so this is another eight and no fewer. Since v0.170.2 the
  use button stands where TWIRL stood, and the twirl on a phone is the stick's turn alone. "The slots" is one button
  that opens a row under the thumb, or four more.
  The engine's touch stick has no outer ring (its push ends at 1, at the stick's radius): sprint at the rim is the
  touch assist the 3D shooter has (the stick pushed past .9, while `input.assist` is on), with a SPRINT button
  when assists are off, since touch is an add-on that must not change how the game plays (`docs/CONTROLS.md`).
  **Built** (#379), in the playground's yard (the new version). The eight keep their places, and a person's body has
  a ninth in their corner: THINGS, "the slots" as one button. A tap opens the wheel of his things (`wheel.show()`)
  beside the buttons, in the thumb's reach and under none of them (`wheelBeside`, from where the engine says its
  entries stand); a tap on an entry readies it; a second tap of the button is the wheel of his gestures, a
  third, or a tap beside a wheel, closes it; the button says what its next tap does. The bar's button that took the
  next thing is gone. With the touch assists on, sprint is the stick past nine tenths (`rimStep` holds the sprint
  action as its button would) and the SPRINT button is hidden, its place kept, but for the rod, whose CAST and REEL
  it is; with the assists off it is there and the rim is a run, as before. A how-to line names the rim where it
  would name the button. Not built: four more buttons for the slots (the wheel serves), and nothing for Emberdeep's
  own game, whose touch set is its own.
- **F7. Reach and operate** (all four): press a button, flip a switch, turn a valve or a crank, open a drawer, try a key;
  a floor plate stamped on; the near hand reaching a contact (B8), the body turning to it as part of the action. The
  lever stays the long pull. There today, as the playground's own code and the Wanderer's alone: the poses `reach`,
  `touch` and `aloft`, the lever (a captured clip), the chest, the herb, and `inReach()`; in Emberdeep's game a
  level's uses and their clips. The engine has no switch, valve, crank, drawer or key: the things, as solids a game
  places, and the action that works them, move into the engine with this item.
  *Built (Progress):* section 24, in the ground views, with no switch. `map.fixture(id, x, y, z, o)` places a
  thing as a solid and gives its `E.Fixture`: `button`, `switch`, `valve`, `crank`, `drawers`, `lock`, `plate`,
  each a shape whose part moves with a param, and `E.FIXTURES` says how each is worked, a game's own beside them.
  `thing.update(dt)` each step, before the bodies; `hero.operate(thing)` works it. He turns to it as he reaches. A
  button and a switch are one arm's, on the move too; the others he stands to: both hands on a valve's rim, hand
  over hand, a sixth of a turn to each grip; a crank's handle round under one hand, and on with the next round
  while the button asks; a drawer out to him; a key into a keyhole, and a locked thing rattled; a floor plate
  stamped on, his knee up and his foot down, and down too under who stands on it. No pose is written: each is an
  action of contacts (B8), so the figure bends to what is low and keeps its hands on what moves. The lever, the
  chest and the herb stay the playground's. Not built: a thing worked from a seat, a wheel that springs back,
  and the side views.
  *In the playground (#484):* no switch. The workshop of the south side's house (its station `handwork`; `GROUNDS.house`,
  `PG.ground('house')`): the valve fills a tub, the button rings a bell, the switch lights a lamp, the crank hoists a
  sack in three windings and goes on while the button is held, the drawer has a key in it, the lock opens the safe
  beside it, and the plate puffs a grate, stamped on or stood on. The use button does all of it and its prompt names the
  act. His speed adds to his reach, so a prompt came up as he walked at a thing and went out as he stopped: a press
  from a step too far off is kept, and he takes the step (`standIn`, `hs.want`).
- **F8. Doors** (all four): the near hand takes the latch, pushes through or steps back pulling, slides one aside; a
  locked one rattles and the hand comes off; at a sprint a shoulder barges an unlocked one (Carbon). Gates and hatches
  too. The 2D engine has no door with a latch: a cell opened (`map.set(cx, cy, 0)`), the prop `door` (a picture) and a
  solid turned on its hinge (`map.moveSolid`, section 21g) are the parts; the 3D SHOOTER has doors of its own
  (they swing in their frames). B's proof builds the first (Part B, The proof).
  *What B8 leaves to it:* the first door is in the header of section 11j, a solid of the game's with an entry of `E.ACTIONS`: pushed open by its latch from either side, from a stand, at a walk and at a run.
  `E.pointOn(solid, point)` is its latch in the world as it turns, `E.nearHand(body, point)` the side. Left: a door pulled, to open it or to shut it (the same contact, the body stepping back under it: his hand moves no body), one slid aside,
  the rattle of a locked one, the shoulder at a sprint, gates and hatches, and whether a door of the engine's own (its turn, its lock) is worth a name.
  *Built (Progress):* in section 24, as four more fixtures: `door`, `gate`, `slider`, `hatch`, placed by
  `map.fixture` with the hinge at the shape's origin. The solid itself turns on its hinge or slides, so a shut one
  stops a body and an open one lets it through. `hero.operate(door)` works it from either face. Pushed, it is one
  arm's and he walks on: from a stand it starts slowly (a spring: it is heavy), on the move it sets out at his own
  pace, so taken as soon as it is in reach, at a walk, a run or a sprint, he loses no step against an open doorway.
  One that comes toward him (`opens: 1`, or shut from the face it shuts toward) is pulled: he steps back out of
  its swing, away from its hinge, quickest at first, his hand on the latch all through, and the leaf comes no
  faster than he steps clear, so it never moves him. A slider goes aside under his hand; a hatch is lifted with
  both hands and falls shut if let go under half way; a locked one is tried, three tugs, and one with a keyhole
  takes a key from either face. `door.update(dt, [hero])` lets a shoulder at a sprint burst a shut one that is not
  locked: `barged` is said, and he is never slowed. No pose is written. A door of the engine's own is worth its
  name: the pull's step back and the pace of a push are not a game's to write. Not built: two leaves that open
  as one, a door held open for someone, a door on the side views; the door in the header of 11j stays as it is.
  *In the playground (#484):* no switch. Six stations, in and behind the house: `door`, pushed on the run (he is never
  under 76 of his 85) or burst at a sprint (125, not slowed); `pull`; `slider`; `locked`, which rattles until he has the
  workshop's key, unlocks at one press and opens at the next; `gate`, into a fenced corner; and there `hatch`, over a
  cellar that is a picture. A door is any body's to open, so Codex and Dan are shut in nowhere, and the store is reached
  by the study too. As in the game they stand open, and are as they were left when he is back.
- **F9. Setting down** (Grok, Astra, Carbon): a crouch, the load lowered onto the floor, a table or a shelf at its
  height, the hands open, the body rises (`putDown()` sets it down today, and so does a crouch press, on the floor
  alone; the heights and the pose are the work).
  *Built (Progress):* `setDown: true` (section 19y), with `grab`, in the ground views. `putDown()`, and crouch with
  his hands full, look ahead first for a top more than a step over his feet and no more than 26 over them (a wall
  type's, or a solid's), with room for the thing and its middle on it: he sets it there, a little further in where
  the edge is in the way (the whole of it on the top, and beside what stands there, since 0.30). A heavy thing in both arms goes no higher than 8 over his belly. With no such top, the
  floor: ahead, else to one side, else behind. The load is lowered by how far it goes, .2 to .6 of a second: .45 from over his
  head to the floor, .3 to a table. The pose is the hold's own, which follows the thing down: he bends and gives at
  the knees to the floor and stays up at a table.
  *In the playground (#484):* `setDown: true` on the yard's new body. The house's store (its station `setdown`): a parcel he
  bears over his head, a jug in one hand, a cask in both arms, a table 16 high and a shelf 24 high. Before either, his
  hands full, the use button is the setting down (Set it on top; `surfaceAhead`), and the cask is offered the table alone;
  anywhere else it throws as ever, and a crouch lowers the thing to the floor. A full top is offered no more.
- **F10. Carrying by weight** (Grok, Astra, Carbon): a light thing in one hand (a torch, a lantern, a mug, a key: the
  one-arm mask, B3) with every gait and the jump left free; a heavy one against the belly in both arms (the upper mask
  and two contacts, a wider stance, a shorter step: Grok), no sprint, no jump (a boulder, an anvil, a body). There is
  one carry today, over the head (`take`: it runs at `holdSpeed`, jumps and does not sprint). The first writing did
  not say whether it stays: the call here is that it does, as the carry of what is thrown (a pot, a stunned slime),
  beside these two.
  *In the playground (#440):* no switch. On the open ground east of the pond (its station `carry`): a lantern
  (`carry: 'hand'`) and a boulder (`carry: 'arms'`), each an `E.Body` (`CARRY`, `carryStep`, `PG.carry`), taken
  with the use button as the pots are. The lantern is taken at a run with no step lost, and he sprints at 125,
  jumps and crouches with it; the use button then sets it down (`mover.putDown`) and the attack button throws it,
  33 units. The boulder he stops for, has in his arms 35 steps on, and bears at 27.5 a second, with no sprint and
  no jump; either button heaves it to 18 units from where he stood, and crouch sets it down. The yard says CARRYING
  IN ONE HAND and CARRYING IN BOTH ARMS. A press of the use button on a thing its prompt shows but his hands do not
  yet reach is kept for three tenths of a second (`reachFor`): at a run the prompt leads him by a moment. They are
  clear of the slimes, whose knock would take them out of his hands, and a sprint into a wall drops the lantern, as
  any knockdown does.
- **F11. Drawing and putting away on the move** (Grok, Astra, Carbon): the hand to the hip or the back, the weapon out
  or away, the legs going on (the sheathed state is there: the change is the work). It is the rig's state `sheathe`,
  with the natural gait only: the blade at the hip, eased in with no hand going to it, and on by itself when both
  hands are busy. The back is new.
  *In the playground (#441):* no switch, and no new key. The yard's slots play them: the third, which puts the
  sword away, calls `mover.sheathe()`, and the first, or the second for the bow, `mover.unsheathe()` or `sheathe()`
  as the blade's place asks (`setReady`). The third pressed again while it is away moves it between his hip and his
  back (`PS.stow`, written to the figure's `stow`): ON HIS BACK, AT HIS HIP. At a run of 85 the blade is home 26
  steps after the press and in his hand 19 steps after the draw's, with no step lost; in a jump it goes on through
  the flight. The attack's and the guard's draw are at once, their blow being on the same press. Where no action
  can play (his right hand full, a body just made at a reset point) the yard writes `mover.sheathed` itself
  (`bladeStep`). The figure is told the blade's place by the body now, not by the page.
- **F12. Turning to face** (Grok, Carbon): talking, trading or using a thing from where it stands, the head first, then
  the shoulders, then two steps of the feet; any input takes over at once. (There: the head's `lookAt`, section 11b,
  the Mover's `notice`, and its `lock`, which keeps its face to a thing.)
- **F13. Aiming on the move** (Carbon): the bow drawn or a throw cocked while strafing, the chest pitched up or down to a
  target above or below (F1, F4). (The playground's bow already steps while it is drawn, and the rig aims up and
  down with `aim` while it points: the chest's pitch, and the move into the engine, are the work.)
  *Built (Progress):* `aim: true` (section 19a), in the ground views: the yard's bow as a rule of the body's. The
  attack button's press brings the bow up and nocks in .19 of a second, held it draws to full in .87 more, and let
  go it looses: `loosed` is the draw the arrow leaves with, .3 for a tap to 1, for the one step, and what flies is
  the game's. He steps at 1 less .45 of the draw of his speeds and does not sprint. `aimAt`, the game's each step
  (`game.aimAngle`, a lock, a point): he turns to it and keeps to it, and goes aside, back and in under it; with
  none he turns as he walks. `aimYaw` and `aimPitch` are the way of the shot. The poses (`E.ACTIONS.aimBow`, and
  `E.ACTIONS.aimThrow` with `aimPose: 'throw'`), of the upper body: the bow arm out along the aim, the string
  hand back to the face, the chest turned its bow shoulder to the mark and pitched up or down with the aim; or
  the throwing arm cocked back over the shoulder and thrown through. The bow in his hands is still a game's to
  draw.
  *In the playground (#484):* `aim: true` on the yard's new body while the bow is ready (or a ball), so the attack button is what it
  was: a tap a light shot, held the draw. At the range (its station `aim`) he walks along a bank 12 high with the string
  back, and three marks stand before it, one over him (66), one at his chest (33), one at his feet (7): at 40 a second
  he keeps his face to the one he is before, leans back or down to it and hits it. With keys alone he aims at the
  nearest mark and keeps to it while the string is back; the mouse or the right stick picks one; the lock takes one too.
  A rack has the bow and a basket has balls: the throw, with `aimPose: 'throw'`, his until he readies something else. The
  two captured bow clips play no more in the yard.
- **F14. A seat to ride** (Grok, Muse, Carbon; Astra later; the owner named the crime sandbox): get in and out of a seat
  (a cart, a car, a boat, a horse), the hips on the seat and the hands on the wheel, the reins or the oars (contacts),
  the body taking the ride's motion and leaning into a turn (Red Dead Redemption 2's weight). A seat is a thing of the
  world; the ride, and what the stick does while seated, are a game's (△ still gets out). No seat that a Mover rides
  exists: the bench is the playground's (a pose and three captured clips). What carries a body is section 21g's
  moving solid, which `tools/moves/ride.mjs` holds: a cart or a boat is one of those with a seat on it.
  *Built (Progress):* section 19z, in the ground views: two calls and no switch. `hero.sit(seat)` from on his feet
  beside it, his hands empty: he swings on in .3 of a second and is then where the seat is and faces as it faces
  on every step, whatever its solid does; his own speed is 0, no wall or water touches him, and `seatStick` is the
  stick for the game to drive by. A seat is an object of the game's: `at`, the middle of its top, a point of the
  solid it is `on` (or of the world), `facing`, `legs` (how far under it his feet rest), `astride`, `hands` (two
  points: the reins, the wheel, the oars, told to the figure as contacts), `out`, `reach`, `keep`. `E.seat(seat)`
  makes it a thing `E.Use` takes, so △ gets him on and off; `stand()` or a jump press (not with `keep`) gets him
  off beside it, clear of its solid, and a hit throws him off. The figure (`E.ACTIONS.seat`): hips on the seat,
  thighs out and shins down, or a leg down each side; thrown back as the ride gathers speed and forward as it
  brakes, leaning into a turn; and on a seat that goes up and down (a horse's gait) his hips go with it and his
  back takes it up, so his head rides nearly level.
  *In the playground (#484):* no switch. Four stations at the range (`RIDES`): `cart`, with a stove that drives it and a
  bar he steers by (78 a second, 128 with the sprint button; the stick pulled back, it brakes and backs round); `horse`,
  astride, the reins in his hands (a walk of 40 with the walk key, a trot of 96, a gallop of 176: his hips go 3.8 up and
  down and his head 1.3); `boat`, rowed on a pond with his back to the way it goes; and `seat`, a bench. The use
  button gets him on and off, a jump press off, and while he rides two lines say how it is driven and how he gets off. They go
  where the ground is level and free, so the lane is a road; walls, things and people stop them, and the street's people
  walk round one left standing among them. Out on the pond there is no shore to step to: he stays in, and it says so.

## Part G. Reactions

**Side by side:** the rules of G1, G5, G7 and G8 are TM's, each behind a switch of its own; the poses of G1, G5 and G8 are P's, after B4 (G7's is the roll's, there today). G2, G3 and G4 after B4, and G6 after B3, go whole to whoever has finished their own list. ([Working on it side by side](#working-on-it-side-by-side))

Short layers over what the body is doing (B4), each from a real event: a skilled runner is never tripped at random, and
no reaction steers the player off a cliff (Astra). Those that only show come with `lively`; those that move the body
(G1, G5, G7, and D4's slip) are states of the controller behind a switch of their own, since `lively` never moves a
body. What a hit does today (section 17h): a flinch, a shove from the hitter that turns the body to face it, a
knockdown and the get-up, and a moment after in which hits miss.

- **G1. Stumbling and catching it** (all four: Uncharted): a shove, a curb at a sprint or a messy landing: the chest
  pitches, a hand brushes the ground (a short contact), two quick steps, and the run goes on. It is a short state of its
  own, not an added layer (Grok).
  *In the playground (#421):* `stumble: true` on the yard's new body. In the south field, east of the eight, a straight
  to sprint along eastward: a kerb across it, a stone flat six cells long and 6 high (`KERB`; its station `kerb`), and
  64 past its far end a wire pegged across the same straight (`WIRE`, `wireStep`; its station `wire`), which trips a
  body crossing it on its feet faster than 50 (`mover.trip()`: a walk is 38) and twangs. No ledge is built: the drop
  garden's third top is 48, and a run off it lands at .74. The band says TRIPPED UP THE KERB, STUMBLING ON or TRIPPED
  while `stumbling` lasts, with a scuff and a little dust on its first step, until P's pose. Two more things in the
  yard land in the rule's band on the move and now stumble: the third of a triple jump (.92) and the side flip (.82).
- **G2. Startled, and looking back** (all four): a near miss or a sudden noise: the shoulders rise, the head snaps round,
  the weight rocks back and settles; running from something, the head and shoulder turn back while the legs run on.
  *Built (Progress):* two calls (section 19u), in the ground views; no switch, the game says when and at what.
  `hero.startle(arrow)`: his shoulders rise, his head snaps round to it, his trunk is thrown back from it and settles
  through the reactions' spring (`E.REACTIONS.startle`, so it shows with the frame's switch on); `startled` is the
  half second of it. `hero.lookBack(wolf)`: while he moves away from the thing, it behind him and within 300, he
  glances back over the shoulder it is on, the first glance at once, each .7 of a second with 1.3 between;
  `looksBack` is 1 or -1 during a glance. Neither changes his speed or his way: started and chased at random he
  moves step for step as a body that was not.
  *In the playground (#484):* no switch. Two stations in the street. `startle`: while he stands on the marked ground a small
  cannon turns to him, its fuse burns, and the ball passes him at some 15 units: he starts, and walking his legs go on at
  85. It reads best with his back to it, so his reset point stands him so. `lookback`: a dog asleep by its kennel wakes
  with a bark as he comes within 36 (he starts), runs after him, and he looks back at it over a shoulder as he runs;
  a sprint off its ground loses it, and when it has him it only plays.
- **G3. Bumping into people** (all four): a shoulder turned in, the hands up, half a step aside, the walk going on: a
  town with people in it.
  *Built (Progress):* `hero.bump(person)` (section 19t), in the ground views; no switch, the game says who is there:
  `for (const p of people) if (hero.bump(p)) ...`, each step after his update. Where they touch he is moved out of
  them (he gives way, they are not moved), his speed is turned along their side and he keeps .85 of it, never under
  .6 of that while the stick still pulls him into them: a run met dead on is past them .15 of a second later than on
  open ground. Met dead on he goes round by his own right; with a wall on one side of them, round the other; with a
  wall on both he stands. `bumping` is 1 or -1, the side they are on, until .2 of a second after the last touch, and
  `bump()` is true on the step he first touches them: the game's cue for what they do (`bumped` is them).
  *In the playground (#484):* no switch. The street's station `bump`: eight people walk round it, and he turns a shoulder and
  goes on past at 85. The one he bumped stops, says a word and looks after him; stood in their way he is walked round,
  and so is a ride left there. An arrow, a ball or a pot that meets one of them is minded the same way. A door burst at
  a sprint turns his shoulder in too (`bumping`), so the yard says BUMPING PAST only for a person.
- **G4. Bracing against a force** (all four): wind, a current, a conveyor: the body leans into it, the stance widens, a
  forearm shields the face; the cape, hair and paper stream back.
  *In the playground (#449):* `forces: true` on the yard's new body, and three stations. **The wind** (`wind`), in the
  north-east corner, east of the icy slope: a strip ten cells by three where, while he is on it, a gust blows from the
  east (`map.wind = [-180, 0]`) for 2.2 seconds in every five, with a rock across two of its three rows (`GALE`,
  `PG.forces`). Standing in it he is blown back at 36 a second, braced at .9 with a forearm before his face; crouched
  he gives 9 units in half a second for 16 standing; running into it he gains 24.5 in half a second (42.5 in still
  air) and sprinting 42; a jump on the spot comes down 48 downwind; behind the rock he is in the lee and does not
  move. A whole gust takes him 78 units back from the reset point, to a cell short of the wall at the strip's west
  end. A map has one wind and only his body minds it, so the yard sets it by where he is: off the strip the air is
  still. **The belt** (`belt`), south of the strip: eight cells by two of the floor `belt`, which the map's `carry`
  table has going east at 50 (`YBELT`). Stepping on is a jolt (brace 1, by a belt), then he rides at 50 with no speed
  of his own; a running jump along it flies 79 units for 50 on the grass beside it; against it he makes 35 a second.
  **The current** (`current`), the channel south of the pond: each of its cells runs south at 30, by `map.setCarry`
  (`STREAM`). Afloat with the stick let go he is carried 30 a second, and under the surface the same; swimming against
  it he makes 12.5; left to it he is set on the sand at the channel's south end. Afloat in the channel his station is
  the current's, with its how-to, though the rope's sign hangs nearer over the same water. The band says IN THE WIND,
  IN THE LEE, ON THE BELT and IN THE CURRENT, each by where he is, and the yard draws the gust as streaks and marks
  that travel on the belt and on the water.
- **G5. Pulling back from harm** (all four): hot ground or spikes: the foot snaps up, a hop on the other; caught burning,
  a run with the arms high.
  *In the playground (#423):* `hotGround: true` on the yard's new body, and a floor tagged `hot` in the yard's map. At
  the south field's west end (its station `coals`): a bed of coals six cells long and three wide to cross from the
  west (`COALS`); south-east of it, off the line he crosses on, a brazier whose touch sets him alight for three seconds
  (`BRAZIER`, `mover.burning`); and south of the bed a pool of deep water in a ring of sand, a second's run from the
  brazier. What a hop costs here is a tick and sparks and no heart (`coalsStep` reads `stung`): the yard is for trying
  the move, and three hops would have him down. The band says HOT FOOT and ON FIRE; alight he trails flames, and the
  pool leaves a puff of steam. A run across the bed is five hops, a walk twelve.
- **G6. A blow on the guard** (Grok, Astra, Carbon: Sekiro): the guard holds, the knees give, the back foot slides; a
  parry stays the wider shape. (The guard was the playground's own code until #484: one pose, `block`, for the block and
  the parry both, told apart by a timer, a word and a sound. The guard moves into the engine first, and the parry's
  wider shape is new.)
  *Built (Progress):* `guard: true` (section 19x), in the ground views. The block button held on his feet is a
  guard: `guarding`, with the figure's own `pose: 'block'` (`'guard'`, his fists, with the blade put away). Behind
  it he keeps the way he faces and steps back, aside and in at half his speeds. `knock()` from within 1.25 radians
  of his face does not land: it answers false, `blocked` is who struck, his knees give (`E.REACTIONS.guardHit`)
  and he slides back on his feet by the blow's weight, 2.8 units for a stagger's blow and 7.8 for a knockdown's,
  moved and not thrown. Met within .3 of a second of the press it is a parry: `parried`, no slide, and the wider
  shape (`E.ACTIONS.parry`: the weapon arm swept out across the blow). A blow from his side or behind, an
  unblockable one and a forced one land as they would. What it costs the one who struck is the game's.
  *In the playground (#484):* `guard: true` with `guardButton: 'pull'` on the yard's new body, on while the sword is what he has
  ready and no crate or block is beside him; the yard's own block and parry are gone. The street's station `guard`: a
  sparring partner on a patch of sand strikes two light blows and a heavy one in turn, his blade flashing .37 of a
  second before each lands. Held, the guard stops them and he slides back 2.5, 2.5 and 7.3; pressed on the flash it is
  a parry, the partner reels, and a cut then floors him. The swinging log and the hanging weight go through a guard
  (`{ unblockable: true }`); the drill sentry's blows from in front are stopped by it.
- **G7. The breakfall** (Carbon, Grok: Super Smash Bros.): jump or roll pressed as a knockback lands turns it into a roll
  back onto the feet; otherwise the knockdown as now. (Today a jump pressed while it lies there gets it up at once
  and quicker, and a roll is refused while it is knocked.)
  *In the playground (#427):* `breakfall: true` on the yard's new body and the side course's. In the south field,
  between the measured wall and the eight (its station `log`): a log hung by two ropes from a beam on two posts,
  swinging east and west (`LOG`, `logStep`), which throws a body it meets down the way it goes, once a pass
  (`mover.knock(way, { down: true })`). The yard's roll button is `dodge(way)` while he is thrown down in the air,
  the way the stick is pushed, and a dive in the air otherwise, as it was. On `breakfell` the yard says ROLLED OUT OF
  IT, with a thump and dust. Thrown from a stand he is 44 steps in the air: nothing pressed he has his feet again
  208 steps after the hit, a press in time 116, a jump once he lies there 147. Nothing on the side course throws
  him down yet: its switch is on for when something does.
- **G8. Hits by side and weight** (Muse; Astra's scale, rule 6): from a flinch to a stagger to a knockdown, the body
  thrown away from the side it was hit on (the shove is already from the hitter: the upper body's answer is the work).
  *In the playground (#433):* `hitSides: true` on the yard's new body and the side course's. In the south field's
  east end, past the mud (its station `drill`): a marked ground with a second sentry (`DRILL`, `drillStep`,
  `PG.drill`). While the hero is on the ground the sentry walks round him and cuts at him every 1.9 seconds, with
  the three weights in turn (`mover.knock(sentry, { weight })`), so every side takes each of them; a hero who runs
  takes the light one and stumbles on (the yard's `stumble` is on). The yard says which it was. Stood still he is
  moved 3 units by the flinch and has the stick again 18 steps on, 31 by the stagger and 35, 58 by the knockdown
  and 207, each straight away from the sentry with his facing kept. Off the ground the sentry walks home to its
  post. Nothing on the side course hits by weight yet: its switch is on for when something does.

## Part H. Social and everyday life

**Side by side:** after B3 (H6 after D6 as well) each goes whole to whoever has finished their own list. ([Working on it side by side](#working-on-it-side-by-side))

The next tier: each serves several kinds of game, none is needed to move well. Gestures are actions in place, written
as a file of joint offsets or a short clip, not new code each (Grok, Astra).

- **H1. Pointing, shrugging, shaking the head, hands up** (Grok, Carbon): a full-arm point with the head along it; a
  shrug; a "no"; both hands high, backing off at a weapon's point (a crime sandbox's and a stealth game's guards share
  it).
  *Built (#429):* section 11f of the full engine. A gesture is a table (`E.GESTURES`; `E.gesture(name, table)` adds
  one): where each hand goes from its shoulder in arm lengths, how far the shoulders lift and the chest leans, how the
  head turns, and a sway about any of them. It is played as an action of the rank `gesture` (`hero.play('shrug')`,
  `rig.play('no')`), so there is no switch: nothing shows until a game plays one. The four: `point` (the arm goes where
  the head looks, the state's `lookAt`), `shrug`, `no`, `handsUp` (it stays, and the body keeps half its speed under
  it: backing off is the game's own walk). The head is turned by 11b's own turn, through a wrap of `HOOKS.head` in 11f;
  11b itself is as it was. Its suite: `tools/moves/gestures.mjs`. In the playground: the wheel of gestures has the four
  after its own, and the station `#playground/yard/wanderer/new/gestures` (the south field, between the eight and the
  kerb), where his point goes to the station's sign and the stick pulled back backs him off under his hands.
- **H2. Giving and receiving** (all four): the arms out with the thing, or a hand meeting it and drawing it in.
  *Built (#445):* section 11h of the full engine. Four more of 11f's tables, of the rank `work`: `give` and
  `receive` (one arm: the hand four fifths of an arm out, before the middle of the chest, so a right hand meets a
  right or a left), `offer` and `accept` (both arms, for a thing borne in both). Their arms go where the head looks,
  so two who look at one another reach toward one another. `E.handOver(giver, taker, { pass, arms, side,
  takerSide })` plays a pair on two bodies or figures and calls `pass` as the hands meet: .24 seconds in (both arms:
  .34), while the giver's hand is held out. Cut short before that, `pass` is never called. No switch: nothing shows
  until a game plays one. The engine moves no thing and no body: whose the thing is, where it is drawn and where the
  two stand (an arm and a half apart, face to face) are the game's. Its suite: `tools/moves/handover.mjs`. In the
  playground: at the station `carry`, with the lantern in his hand and within 20 units of the villager (25 and 30 at
  one and a half and double size), the use button gives it to him, and with empty hands takes it back (`handStart`,
  `handStep`, `PG.hand`). The yard eases the hero to 13.3 units from him (10, 16.7 and 20 at half, one and a half and
  double size: by both their arms) until the hands meet, has the lantern in the giver's hand until then and in the
  taker's after, and tells the villager's figure `carryHand` while he holds it. `offer` and `accept` are on the
  bench, with every other action.
- **H3. Eating and drinking** (all four): the hand to the mouth with the elbow out and the head tipped back, so it reads
  from above (Emberdeep's flask is drunk with IK already, in the game's own code: `def('leftArm', 'flask', ...)`, `20-hero.js`).
  *Built (#457):* two actions of the full engine, in a section of its own (11n), as two more of the gestures'
  tables. `hero.play('drink')` is lift, swig, lower, 1.16 seconds: the head tips back, the hand goes up with the
  mouth, and the elbow is out and over the shoulder; `on.swig` is the moment. `hero.play('eat')` is lift, bite,
  chew, lower, 1.4 seconds: the head comes down to the hand, then the hand is at the chest while the head comes up
  and nods once more; `on.bite` is the moment. The left hand unless `{ side: 1 }`; mask `'upper'`, rank `'work'`; a
  body walks on under either and a crouch ends it. The engine draws no flask and takes nothing from a bag. A pose of
  a gesture's table may now say `fromHead: true`: its hands are placed from the head's middle in head radii and turn
  with the head, so the hand meets the mouth on every build (placed from the shoulder, as the tables were, it missed
  a bulky figure's mouth by two thirds of a head radius). Tests: `tools/moves/eat-drink.mjs`, and two checks in
  `tools/moves/gestures.mjs`. In the playground the bench plays both, with a flask and an apple the yard puts in his
  hand (`mealStep`), and there a swig or a bite mends a heart; the page's own `pgDrink` is gone. Emberdeep's own flask is as it was: putting the engine's drink into the game is the
  owner's call (rule 7).
- **H4. Reading and examining** (all four): a book or a map held wide, the head down; a thing held up and turned.
  *Built (Progress):* section 19w of the full engine: two more of 11f's tables, of the rank `work`, so there is no
  switch and nothing shows until a game plays one. `hero.play('read')`: both hands out before the chest, under the
  shoulders and wide of them, the chest bent over it and the head down; his eyes go down the page once and he
  holds, until it is let go, walking on under it at half his speed. `hero.play('examine')`: the side's hand up
  before the chin, in to his middle, the head down to it; through the turn the hand rocks twice and the head goes
  with it; 1.95 seconds. A jump or a crouch lets go of either. What is held is the game's to draw (`rig.hand(side)`).
  Its suite: `tools/moves/read-examine.mjs`.
  *In the playground (#484):* no switch. The house's study (its station `read`): a book on a stand and an idol on a plinth, each
  a fixture of the yard's own, so his hand goes to it first. He turns to the camera with it, as he does with the chest's
  gem, and the yard draws it in his hands. The book he reads standing or walking (43 of his 85), a line of it at a time over
  him, until the use button puts it back; the idol he holds up, turns and puts back.
- **H5. Kneeling to work** (Carbon): one loop on a knee for picking a lock, searching, tending, reviving, lighting a
  fire, crafting on the ground.
  *Built (Progress):* `hero.kneelAt(thing, { time })` (section 19v), in the ground views; no switch, the game says
  when and at what. He stops, turns to the thing and goes down on a knee (the figure's own `pose: 'kneel'`); down
  after .3 of a second, he bends over it and his hands go round one after the other (`E.ACTIONS.work`), `worked`
  counting the seconds for a bar of the game's. With a time, `workDone` is true on the step the work comes to it
  and he gets up; with none he works until `kneelAt(null)`. The stick or a jump gets him up at once, with no
  `workDone` (`hold: true` leaves that to the game), and so do a hit and an action. On a knee his crouch is on, so
  he is as low as a crouch to sight, and he bumps no one.
  *In the playground (#484):* no switch. In the garden behind the house (its station `kneel`): a traveller who is hurt (3 seconds of
  work; he gets up and thanks him), a cold fire (2) and a locked coffer (2.6), a bar over him for how far it has come.
  The stick or the use button gets him up before it is done, and what he has done stays done: the next time he kneels to it he goes on
  from there. Each is to be done again a while after, once he is away from it.
- **H6. The crouch slide** (Muse, Astra, Carbon: Mirror's Edge): crouch at a sprint drops onto a hip, feet first, under
  a bar, and pops back up running (the belly slide stays the dive's). Crouch pressed at a run already arms the long
  jump (section 17e: crouch at a run, then jump): the slide is that press with no jump after it, and the item says
  how the two share it. Under a bar it needs D6's clearance.
  *In the playground (#443):* the switch is on in the yard's new body (`crouchSlide: true`). Nothing new is built:
  D6's beams are its station (`#playground/yard/wanderer/new/beams`), with a fifth line of how-to, and the band says
  CROUCH SLIDE while he is on his hip. By the yard's own buttons, whose crouch is a toggle: a tap at a sprint slides
  him 33 units in .3 of a second and he is up at 95 a second with no crouch left on; held, he slides 73 units and
  ends in a crouch, which stays until a tap; at a run the press is the crouch it was; a jump a tenth of a second
  after the press is the long jump. Held from 30 units before the third beam (16 up) he is under it at 98 a second,
  where the crawl goes at 27. A tap takes him under only when it comes 20 to 33 units before the beam: nearer, the
  beam has slowed him already and the press is a crouch; farther, the slide's .3 of a second is over before the beam
  and he crawls. So the how-to says to hold.
  *Since (#448, TM's):* a tapped slide goes on to a bar ahead of it, so the far end of that window is some 70 units now
  (under the bar at 61 a second from 50 before it); the near end is as it was. The how-to could say tap again.
  *In the playground (#452):* the fifth line of how-to says tap again. By the yard's own button a tap at a sprint from
  68 to 18 units before the third beam's near edge takes him under it on his hip: tapped as he passes the second beam,
  46 before it, he is never under 80 a second and is up 10 units past it. Tapped 78 before it the slide is over first
  and he crawls under at 21; 10 before it the beam has him on his knees already.
- **H7. Sidling and squeezing** (Grok, Astra, Carbon): back or chest to the wall along a narrow shelf, or turned sideways
  through a gap one body wide; the beast skips it.
  *Built (Progress):* `sidle: true` (section 19q), in the ground views. On a shelf no wider than 12 from a wall's face
  to a drop of 16 or more his back goes to the wall and the stick shuffles him along it at 28 a second; he does not
  step over the edge or off the shelf's end, a quarter of a second of the stick held straight out steps off all the
  same, and a jump is a jump. Into a gap between two facing walls, from 6 wide up to his own width, he turns a shoulder
  to it, is as thin as the gap until he is out, and goes through at 24 a second, either way, with no jump in it. A
  map's cells are wider than either: the shelf and the gap are `map.solid` shapes (two slabs 7 apart; a shape 8 deep
  on a wall's face), and `sidleShelf: 18` sidles along a shelf one cell wide.
  *In the playground (#454):* `sidle: true` on the yard's new body, and two stations in the south field, between the
  ring's eight and the gestures' ground (`NARROW`, `PG.narrow`). **The shelf** (`sidle`): a wall 68 high with a top 40
  high at either end of its south face, and between the tops a stone shelf 80 long and 8 deep at their height. Walking
  east off the west top he is sidling after 28 steps, his back to the wall, and shuffles along it at 28 a second, with
  or without the sprint button; at the east top he turns and walks on. With the stick let go he stands there sidling.
  The stick straight out for a tenth of a second leaves him there; held, he steps off after .26 of a second and drops
  the 40, unhurt. **The gap** (`squeeze`): two stones 40 long and 30 high, 7 apart, the gap running north and south so
  that the views that look from the south see him in it from its mouth (run east and west, the near stone hid all of
  him but his outline). Walked into from the south he is squeezing after 27 steps, a quarter turn to the gap and 3
  wide for his 5, and goes through at 24 a second; a jump there is not taken, and the stick south backs him out, the
  same shoulder leading. The band says SIDLING and SQUEEZING THROUGH. Each sign stands by its own thing, clear of the
  ring's sign and the gestures', which reach that field too: a station is read by the nearest sign.
- **H8. Cover and peeking** (all four: Metal Gear Solid): against a low or a tall wall, the head and a shoulder lean out
  past the edge, a long way, so it reads at thirty pixels; forward vaults low cover.
  *Built (Progress):* `cover: true` (section 19s), in the ground views. The stick held square into a wall for a
  quarter of a second, at less than a sprint, puts his back to it: `inCover` is `'tall'` where the wall rises 32 or
  more over his feet and `'low'` from 18, where he goes down on his heels and sight sees him as crouched. The stick
  along the wall shuffles him at 30 a second and stops him at its end with all of him behind it; held on, he leans
  his head and a shoulder out past the corner (`peeking`: `'left'` or `'right'`), and `peekAt` is where his eyes are,
  9 out. Behind low cover the stick toward the wall turns him to it and raises his head over the top (`'over'`): he
  is seen while he looks. The stick held out from the wall leaves; a jump vaults low cover up to 26 high where there
  is floor beyond. `takeCover()` and `leaveCover()` are for a game with a button for it. The map's own edge is no
  cover.
  *In the playground (#484):* `cover: true` on the yard's new body, round the street's two walls alone (its station `cover`): a low
  one (22) and a tall one (40) with a gap between, and behind them a lookout who throws tomatoes at what he sees, a head
  that peeks out too. What he sees is light on the ground, and dark behind both walls. New in the engine with it:
  `coverArc`, how far off square into a wall still takes cover (40 degrees left out; the yard says .9), for in the
  isometric view one key goes 45 degrees to every wall and never took it.

## Later, and left out

**Later**, each when a game needs it or the parts above are done: a wall run (Grok should; Astra and Carbon later: it
needs routes made for it); lying in a bed and getting up (Grok, Muse, Carbon; Astra later); petting an animal (Muse,
Astra, Carbon); tools for a farm (dig, hoe, pour: the axe's rhythm of wind-up, strike, follow-through and recovery, as
Stardew Valley's; Grok, Astra, Carbon); weather (shivering, wiping the brow, shaking off water: all four); a drowning
gasp (Grok, Carbon), a shock (Grok, Carbon) and other elements (Astra: a game's own); pushing a cart, rowing, poling a
boat (Muse, Carbon); dances (the libraries have them, in the Mocap Lab; the Gallery's CLIPS reel plays the two sets
Emberdeep's page carries, which hold none); a four-legged run for the beast (Carbon).

**Left out of the core**: an air dash (Muse and Astra later, Carbon never: a thirty-pixel body has many shapes in the air
already); a charged jump squat (C5 instead); face, finger and wrist acting (invisible from above); more weapon combos,
finishers and powers (the four agree the fighting is enough); one-game gimmicks (a thrown cap, a returning axe, a
grapple-zip: Muse, Carbon); a wheel for moves (Part F). Free climbing and gliding stay options a game turns on (Part
A), never the default.

## The bigger playground

**Side by side:** IY's, an area as its part lands. ([Working on it side by side](#working-on-it-side-by-side))

The yard grows (two or three times the 36 x 28 cells it had; 46 x 28 since Part A's stations, 58 x 28 since the drop garden, 84 x 28 since the slide, 86 x 28 since the rink, 86 x 38 since the measured wall, 86 x 58 since the south side, 86 x 80 since the cottage, 86 x 103 since the grounds for hands) into a place that exercises the whole body and is fun to be in,
each part adding its stations as it lands. One circuit runs through it with no menu, no load and no forced stop
(Astra, Grok, Carbon): **yard, hill, moat, tower, roof, hillside, yard**:

1. Sprint across the yard, turn back, dive, slide and roll back into a run.
2. Vault a fence, run up the hill over some rocks, long-jump off its crest into the moat.
3. Swim to the dock, tread, haul out; ride the raft to the tower.
4. Up the ladder, onto a ledge, shimmy round a corner, up onto the roof.
5. Lower over the far side, drop, wall-kick across a gap; or the rope, the zip line, the glider.
6. Carve down the steep side of the hill, jump its lip, land, roll and run back into the yard.

*Built (#486):* `#playground/yard/<hero>/new/circuit`, every hero, some 24 to 27 seconds round at a sprint (20 to 48 for a clumsy or a slow
follower of the arrows). Driven first by script, by a person's own keys, by the stick and by touch, on the ground as it stood; what stopped him was
mended and nothing else built. Eleven arrows painted on the ground show the way (`CIRCUIT`, `wayDraw`; the new version alone), and no clock, no count
and no gate. The legs, with their times by keys, and where the yard that was built offered another way than the six lines:

| Leg | The way | Seconds |
|---|---|---|
| 1 yard | west across it from the start (a dive, a slide and a roll out fit on the way), over a fence | 2.8 |
| 2 hill | up a hill, off its crest in a long jump | 2.1 |
| 3 moat | the pond: under, up, and a swim to the shallows of its east shore; ashore running | 3.5 to 5.5 |
| 4 tower | along past the tower, over the stone steps, up a ladder onto the terrace, a jump for the cliff's lip, up | 4.5 to 6 |
| 5 roof | along the cliff's top, off its east end, the sail, down onto the slide's stone step, a jump, up | 5.4 to 6 |
| 6 hillside | along the slide's top, down it, off its lip, over the long hill, home | 5.2 to 6 |

- **No turn back on leg 1.** The yard's room for one is north of the beam, and the beam hides it in the isometric view. The way turns about
  twice all the same, in the pond and on the slide.
- **The raft is not on the line.** It goes to and fro in the pond and never to the tower, and to wait for it would be the one forced stop. It
  crosses where he comes down: sometimes he lands on it. A swimmer who pushes straight at its side is carried with it until he goes round or
  jumps up onto it.
- **The low bank is not either.** From it the way to the tower runs behind the ledge (52 high), which hides it. It is there for who wants to haul out.
- **Leg 4's corner is a choice.** A jump at the tower's wall from the terrace hangs him there, and hand over hand round the corner is 3 seconds more.

What was built for it, the older stations where they were, but for the raft's lever (two cells and a half east, out from behind the hill, whose crest hid
it whole in the Brawler view) and the vault's reset point (half a cell west, out of the fence's line: he comes out of the vault running): the fence (one more knee-high block, two cells, where the lane to the hill crosses it), the
hill at the pond's south-east corner (a crest of 32, as the hills'), a ladder up the terrace's south face, one cell more of the slide's stone step, to
come down on, and a rim knee high over the cliff's back: he comes up there running north with two cells of top before him, and a hand a fifth of a
second late on the turn ran him off it, down behind the rock where no view shows him. What was mended on him, each found by driving it: `riseRunning`
(C1) was never on in the yard, so he stood still after the vault and after each climb; the sail opened for two cells past the cliff's end and no
further, a quarter of a second at a sprint, and now for all of a leap off it (`offCliff`); and, in the engine (17q), a body turned back along a wall
at less than a skid's pace slid on the wrong way for as long as the wall ran, and now its feet stop it.

The longest he is still on it is a quarter of a second, hanging at a lip. Round the other way it goes too, by the drop garden's tops in place of the
slide, in some 35 seconds. At START AS it goes at every weight and at size 1.5 and 2; at size .5 two lips, the cliff's over the terrace and the
slide's over its step, want a jump from a stand beside them. With no breath left at the cliff's end the sail does not open, and he comes down on the
garden's tops, unhurt. A sprint held the whole way round spends his breath by the end, let go in the water and on the climb it does not. Codex and Dan
go round it as the Wanderer does, by the same body at the same pace; their figures pass over what they have no pose for. Its check
(`tools/ed-playground-test.mjs 26`) steers each hero by the arrows themselves, by keys, and says each leg's time: a station put in the way fails it
there. The page is some 22,000 bytes larger for #486: 2,700 of them the yard's, the rest the engine's (0.28 to 0.30).

What growing it touches: the yard is one Emberdeep world in one file. The play file's home goes without it
(`tools/play.mjs`, THE PLAYGROUND APART), so it holds up nobody's title there, only who goes in (D259 kept the clip
libraries off the page for that): each pull request that adds to it says how much (a size is known, never a limit:
D252). Every station gets an address (`#playground/yard/<hero>/<version>/<station>`): the reset point beside it, what a
filmstrip and `tools/check.mjs` open, and what `ed-playground` walks. And each station's lines, keys and counts are
pinned ([What every part stands on](#what-every-part-stands-on), 6).

*Built with Part A's stations:* the address has its fourth part (`99-start.js` reads it; the version stays optional
before it, the hero does not: the first name after the place is the hero's. A name that is no station opens the yard
at its start; before, an address of four parts matched nothing and opened the title). A station's reset
point is a row of `YARD_SPOTS` in `93-playground.js` (`[x, y, z, the way he faces]`: he stands there at rest, facing the
station; in the game version the game's hero stands on the open ground nearest it), `PG.spots` gives them to a tool and
`PG.spot(id)` puts the new version's body back at one, whole and on his feet whatever he was doing. The stations that have one so far are Part A's; the yard's
older stations have signs and no address yet.

*And with A9's on the side course:* a station of the course has an address too, `#playground/side/<hero>/<station>`
(the course has one version, so the station follows the hero; `99-start.js` read it already, and the course did
nothing with it). Its reset point is a row of `SIDE_SPOTS`, the same shape (`[x, 0, z, the way he faces]`: 1 east, -1
west). `PG.spots` gives a tool the stations of the place he is in and `PG.spot(id)` puts him at one of them: no name
is a station of both places, so a name says which. The course's older stations have signs and no address yet.

The stations beside it (most of the four answers' lists agree):

| Where | What stands there | What it tries |
|---|---|---|
| Open yard | a long straight, circles, a figure eight, tight corners | gait, braking, banking, sprint and stamina, strafing (Part C) |
| Hill | a gentle side, a steep face, a curved run, a launch lip; grass, mud, ice | slopes, the slide, slipping, jump distance (Part D) |
| Obstacle lane | curbs, uneven steps, fences in a row, a low bar, a low ceiling | feet, vaults, the crouch slide, ducking, the head bump |
| Drop garden | platforms ever higher over flat and sloping ground | walking off, landings by height, air steering, rolls (Part C) |
| Tower | a ladder, a pole, ledges with inner and outer corners, a wall-kick shaft, monkey bars, a cliff to climb | Part E, A1, A4 |
| High crossing | a beam, the rope swing, the zip line, a lift, a swinging platform, the glide ledge and its updraft | balance, swinging, letting go, moving floors, A2 |
| Moat | a beach, a deep pool, a low bank and a high one, a current, a dock, the raft, the fishing rock | wading, going in, treading, climbing out, a current (Part E, G4) |
| House | doors (push, pull, sliding, locked), a window, an alley gap, cover walls; inside a bench, stairs, a chest, switches at three heights, a table, a book, food, a bed | Parts F and H |
| Workshop and garden | a light parcel, a heavy stone, crates, a torch, herbs, the tree, the lever, soil | carrying, setting down, pushing, chopping (Part F) |
| Village corner | people walking a loop, a counter, someone to talk to, an animal | bumping, turning to face, giving, gestures (G3, Part H) |
| Reaction lane | a wind fan, a slippery patch, hot coals, a sudden sound, spaced so no two overlap | Part G |
| Training yard | the dummies, a dummy that strikes back, targets above and below | the fighting there is, the guard, the breakfall, aiming (F13, G6 to G8) |

Three tools the playground needs as much as its stations (Astra, Grok, Carbon), beside Part B's (B12):

- **A measured wall**: an ankle step, a vault, a climb, a jump-and-grab and a lip out of reach side by side, marked every
  four units: reach and size problems show at once, on every hero.
  *Built (#416):* in ten new rows south of the yard, the south field (the yard is 86 x 38), a wall five parts long,
  each two cells by one: 3, 16, 40, 68 and 84 high (`MEASURES` in `93-playground.js`), with a rule up each south face,
  a mark every 4 and a longer one every 16 (`pgRule<h>`). The heights are what the yard's body does, measured a height
  at a time against one wall: up to 3 he walks up; 4 to 32 a jump at a run lands on; 36 to 44 the jump catches the top
  and he pulls up with no hang; 48 to 68 he hangs by his hands and climbs; 72 to 80 only a jump from a stand beside the
  wall catches; from 84 nothing does. Its address is `#playground/yard/<hero>/new/measure`; N takes the next hero to
  the same marks. The south field is where the next two tools and the stations to come have room.
- **A camera ring**: a figure eight to run while the view goes round isometric, three-quarter, top-down and the
  brawler's (the yard's four: `iso`, `threequarter`, `topdown`, `brawler`; side-on is the side course's) and turns;
  slow motion; the body at its real size, and as a black silhouette. A move that reads in one view only is not done
  (Grok).
  *Built (#420):* O is the ring: the yard's view goes to the next of its four every two and a half seconds of the
  game's time and turns an eighth each time round (`toolRing`, `ringStep`), a line under the place's name saying where
  it is; off, the view and its turn are as they were. In the south field a figure eight is drawn on the ground
  (`EIGHT`: two rings of 44, 553 round): with the ring on and the stick let go he runs it by himself (`ringRun`), a
  sprint with its button, a walk with the walk key, and the stick takes him back. B draws him as a black shape
  (`toolShade`: the figure's own picture filled as it is drawn), in both places and both versions. The slow motion is
  B12's and runs under the ring; the body is at the game's own scale in every view. Each has a row of the menu. Its
  address is `#playground/yard/<hero>/new/ring`.
- **Starting again at once**: a reset point by each station, and stamina, injury, a carried weight and the speed of
  approach set without playing for them.
  *Built (#425):* the reset points were there (each station's address, `YARD_SPOTS`). Y is the start: back at the
  reset point of the station he is at, or was last at (`startAgain`). The menu's START AS row opens four more, each its
  next choice at a press: his breath (full, half, spent), his hearts (3, 2, or 1 and limping), his hands (empty, or a
  pot lifted: the tool's own, a fourth beside the yard's three) and how he arrives (standing, or at a walk, a run or a
  sprint on the step he is put there, the way the station faces, until the stick is touched: `startRun`). The label
  says what he starts with. The side course has Y and the reset point alone. A pot thrown now breaks where it lands,
  as the yard meant: the engine takes `thrown` off a body on the step its flight ends, and the yard read `thrown`.

**The south side** (the ground the House, the Village corner, the Reaction lane and the Training yard of the table above stand on). Twenty
new rows south of the south field: the yard is 86 x 58. The old south wall is gone but for the fourteen cells the beams stand against, a lane
two cells wide runs from wall to wall (rows 38 and 39), and off it lie three grounds, each 14 or so rows deep: **the house** (columns 2 to 27:
F7, F8, F9, H4, H5), **the street** (30 to 55: G3, G2, G6, H8) and **the range** (58 to 83: F13, F14). The circuit is untouched: nothing north of
the old wall moved. Each ground has its name on a board over the lane, and a section of its own in `93-playground.js` with the hooks the yard
calls by name (`south('step', dt, I)` and the rest: THE SOUTH SIDE there lists them), so a station there touches no other's lines. What it
costs: the map is made as the yard opens, so its size is not in the page; its floor is baked in squares as the camera comes to them; the
game version's flow field has half as many cells again (4,988). Calls made, where the choice was open:

- **The guard** is the engine's (`guard`, G6), on the button that blocked already: F, K or L1, where there is no crate or block to pull. The
  preset's own `block` is that same K and L1 (and the right mouse button, the yard's twirl), so no other was to be had. A slime met on it
  bounces off and slides him back a little; the log and the hanging weight go through it, as they throw him down on purpose.
- **The bow** runs on the engine's aim (`aim`, F13): the same button, the same times. Its two captured clips (the pull back, the release) no
  longer play: they are level, and the engine's pose leans up and down to what he aims at. The Clips reel has them still.
- **Cover** (`cover`, H8) is the stick into a wall, in the street alone. On everywhere, the stick held into any wall for a
  quarter of a second turns his back to it: he would lean on none, and turn away from a switch on a wall as he walked up to it. (A jump out of
  cover under a ledge does catch it still.)
- **Weight and size** (B11) are two rows of START AS, not of the menu itself: by touch that has its fourteen rows, all a phone has room for.
- **The use button** ends what it began: up from a seat, the book closed (`held()`), and the band's word for it is the thing's own (`useHow`'s `word`).
  By touch its button had never shown in the new version (the touch layer shows it by the game's prompt, which the new version has none of):
  it comes up now wherever there is something to use.
- **Who stands where the grounds meet.** A ground tells the others what they must mind, through two hooks: `people()`, whom a ride stops for
  (the street's people, the sparring partner, the dog, the lookout, the hurt traveller), and `parked()`, what people walk round (the cart and the
  horse). `goods()` is what can be thrown at them.

## The best-loved moves, and what this hero takes from each

The idea of a move, rebuilt in this skeleton at this size: never a game's data, character or look. What the four answers
named, and where it lands here:

| Game | What makes it feel so good | Here |
|---|---|---|
| Super Mario 64 | a hill is a toy; each jump in a chain has its own shape; the wall kick leaves harder than it came | D3, rule 3; the jumps are there |
| Super Mario Odyssey | dive, roll and run are one motion, with no dead pose; a spin of the stick | C1, C9, F5 |
| A Short Hike | walking, running, climbing and jumping are one easy flow over any ground | Part C, D2 |
| Celeste | an intention counts though the press comes a little early or late; the hair shows the move after the body | rule 1, rule 9 |
| Breath of the Wild | climb anywhere on stamina, a grip that slips before it fails, a glider | A1, A2, E3 |
| The Wind Waker, Ocarina of Time | big readable efforts on a small figure; out of the water hands, then a knee | rule 8, E7 |
| Prince of Persia | traversal decided while moving: ledges, drops, releases | Part E, A3, A4 |
| Mirror's Edge | obstacles keep your speed: over, under, a roll after | H6, C1 |
| Uncharted | a stumble with a hand on the ground and the run going on; a vault as long as the run-up | G1, rule 6 |
| Shadow of the Colossus | hanging has weight; a grip fails one hand at a time | E3 |
| Inside | the whole body loads before a heavy thing moves | F10; the crate push |
| Journey | the cloth keeps moving after the body stops | rule 9 |
| Sekiro | a guard and a deflection read differently at a glance | G6 |
| Dark Souls | the same roll, longer for a heavier body | B11 |
| Spider-Man | the chest faces where the swing goes; the release is a dive | A3 |
| Hades | moves cancel into each other | rule 4, B2 |
| Red Dead Redemption 2 | the rider's hips take the horse's gait; a turn is a lean | F14 |
| Super Smash Bros. | a knockdown turns into a roll at the right press | G7 |
| Stardew Valley | a tool's rhythm: wind up, aim, commit | F1; later, the farm's tools |
| Metal Gear Solid | a peek breaks the corner with the head and a shoulder | H8 |
| Grand Theft Auto V | a wheel for what a player carries | F2 (for things, never for moves) |

## The owner's calls, open

What the audit could not settle from the code or the repository's rules. Each has the call the plan goes by until
the owner says otherwise (D260):

1. **Whose default.** Everything of Parts B and C lands behind a switch, by the repository's rule. Which of them
   become every game's default, and when, is the owner's, a decision each.
2. **Hand-ins.** A build reaches 52in1 by hand. The plan goes by one at the end of each part; more often is the
   owner's to ask for.
3. **The throw and the set-down**: as v0.170.2 built it, the use button throws on the press (the attack button
   too) and a crouch press sets down. F3's "a tap throws and a hold sets down" (three of the four answers) makes the
   throw wait for the release. The plan goes by what is built.
4. **The right stick where two things are in reach**: the camera, or the choice between the two (Grok). The plan
   goes by the camera, and the set order chooses.
5. **The camera's turn**: by steps of 45 degrees, as the keys turn it, or freely with the stick. The plan goes by
   steps until a free turn's cost is measured.
6. **The bow off the triggers** gives up the trigger's travel as its draw. The plan goes by F1 as it was written;
   the other way is to keep the pair and move the sprint.
7. **The carry over the head** stays, beside F10's two.
8. **Touch**: one button for the slots, or four. The plan goes by one.
9. **Sneaking** in the yard: a place where the crouch sneaks, or the crawl in its place (A6). The plan goes by a
   place.
10. **D174**, open since 2026-12-14: `rig.snap(state)` at the press is its fix (the hand then leaves exactly as from a stand, at a
    stand, a walk and a run; `tools/moves/snap.mjs`). The picture jumps with it, 9 units out of the panting pose and 20 out of the
    stretch, in the step the skill starts. Whether Emberdeep's skills call it is the owner's.
11. **The end of a move that is already the run** (C1, `riseRunning`) is on in the yard's new version since the circuit, and in no other place.
    Whether the side course has it too, and then Emberdeep, is the owner's, by how it feels on the circuit.
12. **A clock on the circuit.** None is built: a lap takes some 25 seconds, and a clock would make a race of it. It could be one line under the
    place's label that shows the last lap and keeps nothing.
13. **What the heroes weigh** (B11). The yard's START AS sets it for a try, and each hero starts at 1. Proposed: the Wanderer 1, Codex 2, Dan .7.
14. **The start at a near miss** (G2) is a small move at the yard's size. It stays as the engine has it; bigger is the owner's word.

## Working on it side by side

**Since 2026-12-19 one agent has the whole plan** (the owner's word): every row below is that agent's, the playground's
files too, so a move and its station may go in one pull request and nothing waits for another's. What follows is how it
was shared out until then, and how it is again if the owner hands a part to somebody else; the names and the rules of a
move stand either way.

Three agents shared what was left (the owner, 2026-12-18), with no way to talk to each other: this file, the pull requests
and the code are all you share. The prompt you were given says which you are: **P**, **TM** or **IY**. Read `CLAUDE.md`
first, then [How a move lands](#how-a-move-lands), [What every part stands on](#what-every-part-stands-on),
[The rules of feel](#the-rules-of-feel) and this section; the items themselves as you come to them. What is said here of
the code was read at 729fb26e (2026-12-18).

**Who has what.** The code in your row is yours to change, and nobody else's.

| You | Your code | Your items, in order |
|---|---|---|
| **P**, the figure | the rig and its head (sections 11, 11b) and the actions (17b); the figure's poses that stand in the bodies' sections: `_movePose` (16c), `_twirlPose` (16f), `HOOKS.afloat` (17i), `HOOKS.pole` (17o); `src/mocap/` where B2 reaches it; `18-characters.js`, `21-codex.js`, `22-char-dan.js`; `docs/CLIPS.md`, `docs/CHARACTERS.md` | 0.26; B1, B2; B3, B5, B9, B4; B6 with C1; B7, B8, B10, B11, B13; and between them the poses, each as it opens: C2, C3, C4, C6, C7, C8, D2 to D6, E1 to E8, G1, G5, G8 |
| **TM**, the body and the ground | the Mover (17, 17c to 17k, 17m to 17q) and the Platformer (16b to 16e), but for those poses; the maps (13, 13b, 14, 16, 21g) | 0.21 to 0.25; the rules of C5, C6, C3, C2, C4; D1 (with `grade` and `camber`, for D2); D3 and the rules of D4 and D5; the rules of E3 (with `kickOff`, for E2), E4, E5, G1, G5, G7, G8; D6 (with `headHit`, for C7); E8; and C9 with A3 as soon as C1 has merged |
| **IY**, the buttons and the playground | input (5, 10l) and what F1 to F4 draw or turn: the view (10), the prompt and the wheel (21, 21d); the twirl, but for its pose (16f, 17l); `61-controls.js`; the playground's three files (`93-playground.js`, `93-playground.lines.json`, `tools/ed-playground-test.mjs`); `docs/CONTROLS.md` and the notes beside it; `DESIGN.md`, The playground | F1 and F2 (one pull request may hold both), F3, F4, F6, the engine's half of F5; B12's first tools (slow motion, a step at a time, one move in every view); A9's yard stations (the takedown, the climb down, the rope reeled in and paid out, the block in whole steps, the helped gap); then the rest of B12 (the layers drawn once B1 is in, the checks that need no pixels, the matrix of interruptions) and the three tools of [The bigger playground](#the-bigger-playground); and between any two of these, oldest first, the switches and stations the others' merged pull requests ask for |

A **rule** is what the body decides, a **pose** how the figure shows it. A rule goes into the Mover; the Platformer
gets it only where the item names that body. The rest of the engine and of Emberdeep is nobody's: an item that needs a
line there says so in its pull request. Emberdeep's own game (`20-hero.js`, `24-moves.js`) changes only at the owner's
word, a move at a time.

**Where two of you meet.** In each of these, whoever finds the other's draft open in the same section takes their own next
item first, and comes back.

- **A rule and its pose**, where an item has both: between them is the rig's state, by
  [the names below](#the-names-you-share). The rule merges first, behind its switch, with today's pose.
- **A rule that takes the body for a time** (C6, D4, G1) is, until B2 has merged, a state of the Mover's in its own
  section, as the knock's flinch is (17h), and no entry of `E.ACTIONS`: those are P's (17b), and B2 changes what an
  entry is.
- **P in TM's sections**, three times: B8 (the contacts, published where the hands hold: 17j, 17m to 17p), C1 with B6 (the
  end of a slide in 17e, `_anOut` in 17q) and B11 (the mass, in 17c and 17q).
- **TM in P's**, once, with D1: a roll keeps the height it began at (`E.ACTIONS.roll`, 17b), so on a slope it would end in
  the ground or over it.
- **The twirl**, which is IY's (16f, 17l): TM adds to `_twNo` each new state a twirl must not start in (one it does
  not name is whirled out of), and to `_twRig` a name that has to show in one. And IY adds F5's guard where the
  Platformer reads up and down (16b, 16c).
- **The playground**: every move has its switch turned on there and a station, and only IY edits its files (rules 3 to 5).
- **The engine's one file**: changes in different sections merge as text, so a green pull request stays green while the
  others merge. Never commit what the build writes: GitHub does, on main (`CLAUDE.md`, Rules).

### What opens when

TM's list waits for nobody, but for C9 with A3, which want C1. IY's waits for nobody, but for B12's drawing of the layers
and their weights, which wants B1. For the rest the frame comes before the poses: B1 splits today's poser into its layers
with the same pixels, B2 gives every move one way to be an action, and a pose, a mask, a contact or a reaction written
before those two would be written twice.

| Once this has merged | P | Open to whoever has finished their own list: an item at a time, whole (its rule and its pose) |
|---|---|---|
| (now) | 0.26, B1 | |
| B1 | B2 (D174 is settled in it) | |
| B2 | B3 and on, in the order above; E6; and the poses of C2, C3, C4, C6, D3, D6, E2, E3, E5 and E8, each once TM's half has merged | |
| B3 (masks) | | F10, F11, F12, F13 (with F1 and F4), G6, H1 to H5, H7, H8 |
| B4 (added reactions) | C8; the poses of G1 (with C2's roll or stumble), G5 and G8 | G2, G3, G4 |
| B7 (locked feet) | D2; the poses of D4 and D5 | |
| B8 (contacts) | E1, E7; E4's pose (with B6's clock) | F7, F8 (its first door is built with B8 itself), F9, F14 |
| D6 (clearance) | C7 | H6 |

An item of the last column puts its pose and its action in a section of its own, through B2's frame (`E.Humanoid.pose`,
`E.ACTIONS`), and P's sections stay P's. Where it has to change a body's section it gives way as P does: not while TM has
a draft open there. A row of `CHAR_STATES` (`18-characters.js`) is anyone's to add.

### The names you share

`rigState()` says what the body is doing, and `Humanoid.update(dt, s)` draws it: where one of you writes the rule and
another the pose, the name between them has to be the same. So they are fixed here. All the new ones are free today: in
the engine, in Emberdeep's own bodies and in what its shared world sends (checked 2026-12-18). TM sends them (what a game
has to say, the game does), P reads them.

| Name | Its value | What it says | Item |
|---|---|---|---|
| `land` (there today) | 0 to 1.5, on the step it lands | how hard, by the speed met, on one curve: under 1 the knees alone, from 1 a hand to the ground (`rig.land`) | C2 |
| `steer` | radians | in the air: where the stick points, from the way it faces. Never exactly 0 (0 is not sent): straight ahead is .0001 | C3 |
| `faceTo` | radians, + to its right | turning to a thing from where it stands (with `lookAt`, the thing): where the thing is from the way its feet point, as far as its shoulders have followed | F12 |
| `offEdge` | `true` | in the air off an edge, with no jump | C4 |
| `bonk` | `'back'`, `'sit'`, `'shake'` | thrown back off a wall; sat down hard; shaking it off | C6 |
| `headHit` | 1, dying away in .2 s | its head has met a ceiling | C7 |
| `dive` (there today) | radians above level | flung off a rope: the way its flight goes | A3 |
| `grade`, `camber` | rise over run (1 is 45 degrees) | the slope under it: ahead of it (+ uphill), and toward its right hand (+ rising). The side views' body says `grade` with `frame` | D1, D2 |
| `slideOn` | `'seat'`, `'hip'` | sliding feet first: down a hill; out of a sprint | D3, H6 |
| `hipSlide` | `true` | with `slideOn: 'hip'`: the word the slide's pose answers (`E.ACTIONS.hipSlide`) | H6 |
| `slip` | 0 to 1 | how far its feet have gone from under it (1: it goes down) | D4 |
| `brace`, `braceDir`, `braceBy` | 0 to 1; radians; `'floor'`, `'belt'`, `'wind'`, `'water'` | something pushes it: how hard, which way, what (a floor it rides by how that speeds up or turns). A floor's `braceDir` is never exactly 0 (0 is not sent, and a floor with no way only shakes): straight ahead is .0001 | D5, G4 |
| `duck` | 0 to 1 | how far a low ceiling presses it down (1: to its crouch) | D6 |
| `kickOff` | 1, dying away in .25 s | it has kicked off backwards from a hang | E2 |
| `slipHand` | -1 or 1 | the hand that has lost its hold (1: the right) | E3 |
| `rungs` | world units | with `climb`, on a ladder: how far apart its rungs are | E4 |
| `climbSlide` | `true` | with `climb`: sliding down, holding on | E4 |
| `rungZ` | world units | with `rungs`: how far its feet are above the rung under them (0 to `rungs`) | E4 |
| `overTop` | 0 to 1 | going over a ladder's top, or coming down from it: 0 on the rungs, 1 standing on the top | E4 |
| `ladder` | world units | with `rungs` or `overTop`: how far ahead of its middle the ladder stands (`hangZ` beside `rungs`: the ladder's top over its feet) | E4 |
| `plunge` | `'feet'`, `'dive'`, `'flop'` | how it goes into the water, until it swims | E5 |
| `swimPitch` | radians above level | under water (`swim` with no `afloat`): the way its body points. Never exactly 0 (0 is not sent): level is .0001. The side views' body says it with `frame`, and still at the surface too | E8 |
| `surface` | 1, dying away in .45 s | it has come up from under the water (the side views' body, with `frame`: or leapt out of it) | E8 |
| `lipX` | world units, never 0 | with `overTop`, going up over a lip and not a ladder's top: how far ahead of its middle the edge is (behind it: below 0); with `frame` | E7 |
| `atWall` | true | a wall has stopped it in this step, so no stop throws its chest on into the stone (section 11k); both bodies say it, with `frame` | D2 |
| `stumble` | 0 to 1 | how far through a stumble it is | G1 |
| `hotFoot` | -1 or 1 | the foot it snatches up off something that hurts (1: the right) | G5 |
| `burning` | `true` | it is on fire (the game says so, as it does `limp`) | G5 |
| `act`, `actN`, `actSide` | an entry of `E.ACTIONS`; one number, never falling, that says which play it is and how far on; -1 (the left hand) | what the body is doing for a while (`hero.play`, `hero.doing`): the engine sends them by itself | B2 |
| `act2`, `act3` (with their `actN2`, `actSide2`, ...) | the same | a second and a third thing it does at once, where their masks share no joint | B3 |
| `act` with `actBeat`, `actU` | a beat's name; 0 to 1 through it | the same by hand, for a station or a picture that shows one moment | B2 |
| `frame` | `true` | Part B's switch (else the rig's option `frame`, else `E.style.frame`) | B2 |
| `jolt`, `joltFrom` | 1, dying away in .2 s; radians | shoved or shaken by what has no word of its own; the side it comes from (as `hitFrom`) | B4 |
| `hitFrom`, `hitK` | radians; 0 to 1 | with `hurt`: where the blow came from; its weight (a flinch .3, a stagger .6, off its feet 1). Never exactly 0 while `hurt` lasts (0 is not sent). A body that can be hit again while it is hurt lets it die away, so the next blow shows as it rises: the Mover and the Platformer say all of it for .05 s, then let it die away to a tenth of it as the stun ends (a knockdown's in half a second) | G8 |
| `faceArm` | 0 to 1 | braced by a wind in its face (`braceBy: 'wind'`): a forearm up before its face, how far (`E.ACTIONS.faceArm`) | G4 |
| `rideX`, `rideY`; `rideTurn` | world units a second; radians a second | how fast what it stands on (a solid that moves, a belt, a platform) carries it over the ground, and turns it, over and above its own speed; with `frame` on alone | B7 |
| `handL`, `handR`, `footL`, `footR`, each with `handLX`, `handLY`, `handLZ`, ... | 0 to 1; world units | that limb is on that point of the world, how much of it (`E.contact`, an action's `contacts`) | B8 |
| `carryHand`, `carryArms` | -1 or 1; 0 to 1 | with `hold`, once the thing is up: carried in one hand (1: the right); borne in both arms against the belly (half its width, over 16) | F10 |
| `sidle` | -1 to 1, never 0 | its back to a wall on a narrow shelf: how fast it shuffles toward its right hand, as a share of `sidleSpeed` (standing there: .0001) (`E.ACTIONS.sidle`) | H7 |
| `squeeze` | -1 or 1 | turned sideways in a gap too narrow for its shoulders: the shoulder that leads (1: the right) (`E.ACTIONS.squeeze`) | H7 |
| `cover` | `'low'`, `'tall'` | its back to a wall in cover: down on its heels behind a low one, flat against a tall one (`E.ACTIONS.cover`) | H8 |
| `peek` | -1 to 1, never 0 | in cover at the wall's end: how far it leans its head and a shoulder out past the corner, + to its right (`E.ACTIONS.peek`) | H8 |
| `peekUp` | 0 to 1, never 0 | behind low cover, turned to the wall: how far it has risen off its heels to look over the top (`E.ACTIONS.peekUp`) | H8 |
| `bump` | -1 or 1 | a shoulder turned in past someone it has bumped into, its hands up before its chest: the side they are on (1: its right) (`E.ACTIONS.bump`) | G3 |
| `startle`, `startleFrom` | 0 to 1; radians, + to its right | startled by a near miss or a sudden noise: how much, and where it came from (none: from ahead, or from nowhere); with `lookAt`, what it was (`E.REACTIONS.startle`) | G2 |
| `lookBack` | -1 or 1 | a glance back at what it runs from: the shoulder it looks over (1: its right); with `lookAt`, the thing (`E.ACTIONS.lookBack`) | G2 |
| `work` | 0 to 1, never 0 | on a knee (with `pose: 'kneel'`), its hands at work: how far through one turn of them; with `lookAt`, down at them (`E.ACTIONS.work`) | H5 |
| `guardHit`, `guardHitFrom` | 0 to 1; radians, + to its right | a blow has met its guard: the blow's weight, for .3 s, and where it came from (not said from dead ahead): the knees give (`E.REACTIONS.guardHit`) | G6 |
| `parry` | 0 to 1, never 0 | it has parried a blow: how far through the .35 s it shows (`E.ACTIONS.parry`, the wider shape) | G6 |
| `mass` | .1 to 16, never 1 | how heavy the body is, while that is not 1: the figure's springs, its landing and its walk go by it (section 11m) | B11 |
| `size` | .1 to 16, never 1 | how big the body is, while that is not 1: the figure is that big, and every length of its state is the world's (section 11m) | B11 |
| `seat`; `astride` | units; `true` | on a seat (`hero.sit`): how far under the seat's top its feet rest, so how high its hips are over its feet; a leg down each side (`E.ACTIONS.seat`) | F14 |
| `seatLean`, `seatBank` | radians, never 0 | how the ride throws a seated body: + forward (it brakes), - back (it gathers speed); + toward its right, into a turn; .3 at the most | F14 |
| `seatGive` | units, never 0 | how far the seat is over (+) or under where it rides, a horse's gait: its hips go with it and its back takes it up; 2 at the most | F14 |
| `aimBow`, `aimThrow` | 0 to 1, never 0 | it aims (`aim: true`): how far through the draw its arms are, .3 up and nocked, 1 the full draw, and on a moment after the shot (`E.ACTIONS.aimBow`); with `aimPose: 'throw'`, a throw cocked (`E.ACTIONS.aimThrow`). With them `aim`, the rig's own word, is the way up (+) or down: the chest pitches with it | F13 |
| `aimLoose` | 0 to 1, never 0 | it has loosed: how far through the .4 s after the shot (the string hand off the string; the throw gone through) | F13 |

Drawn, in section 11p of the engine (its header says how each looks): `bonk`, `stumble`, `slip`, `hotFoot`, `burning`, `hurt` with `hitK`, `offEdge`, `steer`,
`kickOff`, `plunge`, `swimPitch`, `surface`, `headHit`, `land` (with `frame`), `rungs`, `climbSlide`, `overTop` (with `lipX` the climb up over a lip), `slipHand`, and `slideOn: 'seat'`. Each shows wherever its rule's word is
sent, with no switch of its own. With `frame`: `grade` and `camber` (the walk on a slope: section 11k) and `duck` (section 11e). A start and a stop have no word: the figure reads them off `vx` and `vy` (11k).

How to use them:

- **A word is heard too** (`rig.events`, section 11l): the entry that answers it tells its beats by itself (`{ type: 'beat', name: 'bonk', beat: 'back' }`). A new word for a thing the hands hold goes into `evHeld` there.
- **An angle** is in radians from the way it faces, + toward its right hand (as `bank`), or + up (as `dive`).
- **A name is there only while its move lasts, and only with its switch on.** With the switch off the state is today's, to
  the letter: the case each suite of `tools/moves/` has.
- **Beside a new name the rule sends today's nearest ones**, so the body looks right before its pose is drawn (for `bonk`:
  `hurt`, then `sit`). The pose, once drawn, goes by the new name and passes over those.
- **A value is a number, `true` or one word**, at most 16 letters: Emberdeep's shared world sends nothing else. It sends
  `true` as 1 and leaves out 0 and `false`, so test for truth and let a missing name mean 0. Its copies see one step in
  four: a thing that happens on one step is a number that dies away.
- **A state of its own**: an action, the water, a knock, a lip, a pole, a rail, a rope, a wall, a glide and a twirl each
  return theirs from `rigState()` before its last line, so a name for one of those goes into that section's own piece
  (`_swRig`, `_knRig`, `_lgRig`, `_plRig`, `_rlRig`, `_sgRig`, `_twRig`).
- **Another name, when an item turns out to need one**, is added to the table by the pull request that first uses it:
  three letters or more (the shared world keeps the shorter ones), and none of today's. Those are
  `x y z vx vy vz facing air run ground gait lean bank halt tired limp wade sprint crouch crawl attack aim point pose clip
  stance expr spin tilt roll flip tuck aerial dash hurt down land lookAt sheathe climb hang hangZ shimmy pole poleSlide
  swing swingMove gripZ wallslide swim afloat stroke room dive slide slam leap reach skid spring hold toss push pull
  teeter balance pant look stretch tap sit doze flail`, and for other bodies than the Humanoid
  `squash squint flap walk charge lift crumble jaw sway writhe dead dan codexPose codexStroke`.
- **Contacts** are `handR` and its like: say them with `E.contact`, or with an action's `contacts` (section 11j), never letter by letter.

### The rules for each of you

1. **A checkout of your own**: a git worktree or a clone, never a folder another agent may be in. `npm ci` in it once.
2. **Say what you have in hand.** An item is a pull request, opened as a draft with its first commit and titled
   `Moves <item>: <what it does>`, with the half it is where the item has more than one: `Moves C6, rule: ...`,
   `Moves C6, pose: ...`, `Moves C6, station: ...`. Of two drafts for the same half the older has it, and one with no push
   in two days is free again. Before each item list what there is, oldest first, and read (`gh pr view <number>`) what is
   new since your last look:

   ```bash
   gh pr list --state all --limit 300 --search "Moves in:title sort:created-asc" --json number,title,state,isDraft,mergedAt
   ```

3. **What another of you has to know goes in the description**: there is no other way to tell them. A change to the engine
   ends with **For the playground** (the switch and its value, what to build, what the owner should try and see) and,
   where there is something, **For P**, **For TM** or **For IY** (a fault seen in their code, a name added to the table,
   what a document of theirs has to say). A fault in another's code is a line there, not a fix. IY's line in
   [Progress](#progress) names the pull request it answers.
4. **Only IY edits the playground's three files**, so a move's station follows in a pull request of IY's. To see yours
   before that, rebuild, and film it in the yard with its switch set from outside (`jumpSpeed` here stands for yours):

   ```bash
   node tools/filmstrip.mjs "examples/emberdeep.html?view=iso#playground/yard/wanderer/new" --seed 1 --scale 1 --steps "wait:3000 | eval:__ed.PG.inYard.mover.jumpSpeed = 300 | down:KeyD | wait:400 | rec:16:3 | press:Space | wait:900 | up:KeyD" --out check-output/move.png
   ```

   `eval:__ed.PG.spot('vault')` puts him at a station, with a fresh body, so it goes before the switch; `PG.inYard.rig` is
   his figure, and `tools/page.mjs` runs the same page in Node, for numbers.
5. **Squash-merge as soon as `tests` is green** on your last commit, then merge main into whatever else you have open.
   Nobody changes another's branch. A red main comes before your next item: whoever merged last into the run that failed
   mends it or takes the merge back, whoever's code it is. And a change that rightly makes a check of
   `ed-playground-test.mjs` false corrects that check itself, in the same pull request.
6. **Keep going.** When an item has merged take your next; when that one has to wait take the one after it; when your list
   is done take one of the last column above. An item that turns out wrong or larger than this plan says is corrected
   here, in its own pull request.
7. **The owner's word** is needed for what `CLAUDE.md` lists, for a switch that becomes every game's default, for a move
   put into Emberdeep's own game and for a build on 52in1. Every other call is yours: make it, and say why in the pull
   request.

## Progress

Each of you adds a line to your own list, in the item's pull request: the item, the pull request, the switch that turns it
on. The table under the lists is what was there before the work was shared out.

### P

- 0.26, the hop down's time: #367. No switch (a fault).
- B1, the poser in its layers: #367. No switch: the figure is the same, bit for bit. (A game's own pose that moved more than
  the joints, the rig's spin or its cape, would differ: the cape follows it now. None here does.) `rig.layers()` for a tool.
- B2, its first part, `rig.snap(state)`: #383. No switch: a call nobody makes until a game does.
- B2, the frame: actions (`hero.play`, `rig.play`, a word of the state, `Mocap.action`): #390. Switch: none for what is new (it is off until
  something is played); `frame` for a whole-body clip letting go by itself.
- B5, a change of move keeps its motion, with what B9 asks of the limbs in it: #402. The switch: `frame` (the rig's option, the
  state's word, or `E.style.frame = true` for a game).
- B3, several actions at once, by their masks: #409. No switch: a second one runs only when a game plays it.
- B4, small answers of the body: #422. The switch: `frame`. For TM: a floor's push whose way is exactly 0 is not sent to other screens; send a small number.
- B9, an arm half way between two poses (the hand round the chest, the elbow about the arm), in the actions of both editions: #428. No switch. Nothing for TM or IY to do.
- B6 with C1, the first step out of a move and the rise into stride: #435. The switches: `frame` for the figure, `riseRunning: true` for the
  body (the yard's Mover, the side course's Platformer). For TM: lines of it stand in 17c (the step), 17e (the slide), 17h (the get-up), 16c, 16d.
- B7, feet that stay put: #460. The switch: `frame`. For TM: both bodies say `rideX`, `rideY` and `rideTurn` while something carries them (lines of it stand in 21g, 19n, 16 and 16b); a new way of
  carrying a body sets `_rdR` ([vx, vy, turn], for the step) too. For IY: `rig.planted` is the skeleton tool's locked feet; and `yardGround` gives back the body's own height where the ground is more than a step from it,
  which on a hill puts a foot ahead of him in the air or in the ground: let it go to 7 where `mover` is on a slope.
- B8, contacts: #463. No switch for what a figure is told; `frame` for what the engine's own rules tell it. For TM: lines of it stand in 16c (`_travRig`), 17j (`_lgHands`) and 17m (`_shRig`); a new thing held by the hands says
  where in its own piece of `rigState`: `HOOKS.holds && HOOKS.holds(extra, left, right)`. For IY: `rig.contacts` is the skeleton tool's contacts, and its `off` the hand's distance from its target; the yard's lever, chest, herb and
  villager's hand can have `contacts` in their entries in place of the poses `reach` and `touch`; and a station with the header's door. A check of the yard's that reads a hand on a lip or a crate reads it on the edge now.
  From above the figure itself is drawn lower by a lip (it was `MOV_drawZ`'s, which still does it for Codex and Dan): what the yard draws on him goes down by `rig.lowered` too, as `bodyPt` does.
- The poses of C2, C3, C4, C6, C7, D3, D4, E2, E3, E4, E5, G1, G5 and G8 (section 11p): #447. No switch of their own: each answers its rule's word. For TM: both bodies on a
  ladder now say `hangZ` and `ladder` beside `rungs`; a side view's ladder tile draws its rungs at 2, 6, 10 and 14 of a cell where `rungs: 8` says 0 and 8. For IY:
  the bench has sixteen more actions, and the words show at the stations there are.
- B10, what a figure did in a step: #477. No switch: a list, `rig.events`, that nobody reads until a game does. For IY: one loop after `rig.update` (the header's) gives the yard and the side course, which sound no footstep today, steps, landings, hands and blows;
  the readers it can take over are named under B10; the skeleton tool can list the last second's, which is B12's "each event fired once", to be seen; and a count of them in the playground's `stateHash` (`told += rig.events.length`) has a replay check them. For TM:
  a new word whose thing the hands hold goes into `evHeld` (11l), one whose move has the feet into `FEET_OFF` (11g).
- D2 with C8, the walk's weight (section 11k): #470. The switch: `frame`. Nothing to say but `grade` and `camber`, which the Mover says, and the Platformer now with `frame` (a line of it stands in 16b, one in 16c), and `atWall`, which both say (a body of a game's own may). For TM: the side views' body goes up a ramp of 1 by
  jumps of 5 at each cell's seam; the hips ride over them, the body, its shadow and the camera do not. For IY: two lines of yours came with it, or a foot went
  into the yard's hill: `yardGround` lets the ground go to 32 from his height on a slope (the steep ramp's whole height), and the side course's figure is told its `ground`. The bench has three more reactions (`reactSlope`, `reactStart`, `reactStop`).
- E8's pose, E7, E1 and the pose of D6's `duck`: #470. The switch: none for `swimPitch` and `surface` in the ground views; `frame` for the rest. For TM: lines of it stand in 16b, 16c, 17b, 17c, 17i, 17j (`_lgAir`'s tests are split so that a jump can ask them ahead) and 19i, and the Mover's plain steering is a method now (`_steer`, section 17), so that the look ahead flies by it; a move of the
  body may give `framed: {...}` beside `state`. For IY: all of it shows at the stations there are (`dive`, `bank`, `grip`, `beams`); the bench has two more actions (`swimPitch`, `surface`).
- E6, treading water: #483. The switch: `frame`. No new word: the figure goes by `swim`, `afloat` and how fast it goes (`stroke`, or `vx` and `vy`). For TM: three lines of it stand in 16b (the side views' body, still at the surface, says `swimPitch`), the pose in 16c, its drawing in 17i. A body that is to float dead needs
  a word of its own before a game of drowned men turns the switch on (Emberdeep says `swim`, `afloat`, `stroke: 0` for one): it would tread water. For IY: it shows at `dive` and `bank`, with the stick let go.
- B11, what a body is (section 11m): #479. `mass`, `size` and `moves` on both bodies, and `can(name)`: no switch, each is as it was until it is said. For TM: lines of it stand in 16b to 16d, 16f, 16h, 17 to 17c, 17e, 17f, 17h to 17j, 17l to 17p, 17s, 17u, 19b, 19d, 19f, 19h, 19l, 19n, 19o, 19q, 19s to 19v, 19x to 19z and 24. What a new
  move's legs do in a time of its own takes `* (this._mk || 1)` where its option is left out, and an entry of `E.ACTIONS` says `legs: true`; a length of its arms or legs takes `* (this._su || 1)`; the switch of a new move goes into `MOVER_MOVES` (17c) or `PLAT_MOVES` (16b), and
  `play` may answer null for a body that has not the move. For IY: three lines give the yard's bodies and the side course's what their character says (`const C = characterOf(PGH);`, then `m.mass = C.mass; m.moves = C.moves;` in `makeMover`, and
  `mass: C.mass, moves: C.moves` in the side course's `new E.Platformer`; and the same two fields in `setHero`, once `PGH` is the new hero, on `PS.place === 'side' ? hero : mover` where there is one: a place makes its body before its hero, and N changes the hero under the body): Codex is 2, Dan .7, and the two lose there what their rigs have no pose for (walls, poles, ladders, acrobatics, crawling, cover and the rest), so it is the owner's word first. A station can ask
  `mover.can('poles')` before it says what to press, and a row of the menu that sets `mover.mass` (.5, 1, 2, 4) and `mover.size` shows it best. The yard's captured
  getting up (`LayToIdle`) then takes its speed from the body: `speed: 1.53 / mover.action.duration`, 1.5 as now at a mass of 1, or a heavier one gets up twice.
- B13, crowds: #468. No switch: the same picture for less, in section 9 (nobody's). Nothing in the figure, and no word to say. Where a game has dozens on the screen at once and some matter little,
  `{ every: 3, key: t }` on `r.actor` is the one word there is (section 9, A CROWD).
- After every item was built, faults found by playing the moves' random checks with other seeds, and mended (#487; no switch, each a fault): round a lip's outer corner the body went through
  the corner (as near as a third of a unit at its own size, inside it when thinner), and at sizes 1.5 and 2 it could not go round one at all; climbing any wall it leapt 10 units round a corner in one step and
  turned a quarter at once, and with the stick held to one side of the screen it went back and forth between two faces at the tower's far corners, in every view (`tools/moves/mover-climb.mjs`, new); a
  climber the game put somewhere else climbed on inside a wall; a jump pressed in the swing onto a lip was lost; a climb up from partway up a slope sank into it; a flank lower than a ledge counted as
  one where the slope rose on behind it; a ledge under a beam lower than the body (or with a thing standing on it) was climbed into; a breakfall counted in water a body swims in; `hand()`, `tip()` and
  `head()` in a step went by the last drawing; and the aimed hand on a hill was the owner's call 11, settled with the rest.

### TM

- 0.21 to 0.25, the side views' body and its map: #366. No switch (five faults); their cases in `tools/moves/footing.mjs`.
- 0.27, the side views' body on a ramp's own line: #475. No switch (a fault, seen with D2: #470's note for TM); its cases in `tools/moves/footing.mjs`. A low, wide body's jump at a ramp's corner, which the automated review saw in #475: #478.
- 0.28 to 0.30, a long solid's slabs, a thing come up to that is taken on the move, and the whole of what is set down on the top: #486. No switch (three faults: a solid is drawn in slabs
  by `r.shape` given its own `o`, whole when that has a `bias`), but for `setDown: { things }`, what else stands about, and `hero.setDownSpot()`, where it would go. Their cases:
  `tools/moves/long-shapes.mjs`, `mover-operate.mjs` and `mover-doors.mjs`, `mover-setdown.mjs`. With them a body with `analog` turned back along a wall stops first (17q; `mover-analog.mjs`).
- C5, the rule (a jump as high as the button is held): #368. The switch: `cut` (`new E.Mover({ cut: .45 })`), the Platformer's name; an intent holds the button with `jump: true`. No pose.
- C6, the rule (a bonk off a wall met flat out): #370. The switch: `bonk` (`new E.Mover({ bonk: true })`). The rig's state says `bonk` beside today's `hurt`, then `sit`; the pose is P's.
- C3, the rule (it keeps its speed in the air and steers by what it committed to): #373. The switch: `airSteer` (`new E.Mover({ airSteer: true })`); `airDrag`, `airTurn`, and each move's share in `E.Mover.STEER`. The rig's state says `steer` in the air; nothing beside it; the pose is P's. Since #439 `steer` is never exactly 0: straight ahead is .0001.
- C2, the rule (a landing as hard as the speed it met the ground with, on one curve): #376. The switch: `landBySpeed` (`new E.Mover({ landBySpeed: true })`); `landFrom`, `landHand`. The rig's `land` takes every value from 0 to 1.5; the pose is P's.
- C4, the rule (it says when it has gone off an edge with no jump): #380. The switch: `walkOff` (`new E.Mover({ walkOff: true })`). The rig's state says `offEdge: true` while it falls free; nothing beside it; the pose is P's.
- D1, slopes in the ground views, in both editions: #382. The switch: a wall type with `slope` (`types: { 5: { h: 24, slope: 'e' } }`; `h0` for the next cell of a hill); a map with none is what it was. New: `map.topAt`, `map.slopeAt`, `map.slopes`. The rig's state says `grade` and `camber` on one; the gait is P's (D2).
- D3, the rule (past the steepest grade it walks, it sits down and slides): #385. The switch: `hillSlide` (`new E.Mover({ hillSlide: true })`); `steep`, `scrabble`, `seatPull`, `seatTop`, `seatTurn`, `seatBrake`, `seatGrip`; a slope's type may say `slide: true` or `slide: false`. The rig's state says `slideOn: 'seat'` beside today's `sit`; the pose is P's.
- D4, the rule (slippery ground: the map's grip, and a body that minds it): #387. The map: `friction` by floor tag and by wall type, `map.frictionAt`. The switch: `traction` (`new E.Mover({ traction: true })`); `slipGain`, `slipEase`, `slipDown`. The rig's state says `slip`, and down `slip: 1` beside today's `sit`; the pose is P's.
- D5, the rule (it says what it feels of the floor it rides): #389. The switch: `brace` (`new E.Mover({ brace: true })`); `braceFull`, and `tremor` for the game to set. The rig's state says `brace`, `braceBy: 'floor'` and `braceDir`; a belt, wind and water are G4's; the pose is P's. Since #439 `braceDir` is never exactly 0: straight ahead is .0001.
- E3, the rule (a grip that slips before it fails), with E2's `kickOff`: #392. The switches: `gripSlip` and `kickOff` (`new E.Mover({ gripSlip: true, kickOff: true })`, and the Platformer's the same); `slipTime`, `slipDrop`, `gripRest`. The rig's state says `slipHand` (-1 or 1) on the steps a hand is off, and `kickOff` (1 dying away in .25 s) after a kick off a hang, in both bodies; the poses are P's. The Mover's section is 19: section 17 has no letter left, and the index reads a section's number as digits and one letter at most, so the ground views' body goes on at 19, 19b and so on.
- E4, the rule (ladders in the ground views): #394. The switch: a list of ladders (`new E.Mover({ ladders: [{ x, y, h, face }] })`); `ladderSpeed`, `ladderSlide`, `ladderMount`; `new E.Platformer({ rungs: 8 })` for the side views' word. The rig's state says `climb` with `rungs`, `rungZ` and `climbSlide`, and `overTop` over the top (`rungZ` and `overTop` are new to the table); the poses are P's. Mended in #458 (what #447 met): the side views' body counts `rungZ` from where the rungs are. `rungs: true` is the rungs the map's own ladder tile draws (a quarter of a cell apart, the lowest an eighth of a cell up: 2, 6, 10 and 14 in a cell of 16); a number with `rungAt` (the height of any one rung, 0) is a game's own ladder. `rungs: 8` alone is what it was.
- E5, the rule (going into water: feet first, in a dive, flat on its belly): #397. The switch: `plunge` (`new E.Mover({ swim: true, plunge: true })`, and the Platformer's the same); `plungeMin`, `plungeSteep`, `plungeTime`. `plunging` and `flopped` to read. The rig's state says `plunge` (`'feet'`, `'dive'`, `'flop'`) beside the swim's words; the pose is P's.
- G1, the rule (it stumbles and catches itself: a curb at a sprint, a hard landing on the move, a trip): #401. The switch: `stumble` (`new E.Mover({ stumble: true })`); `stumbleTime`, `stumbleAt`, `curb`, `stumbleLand`, `stumbleTurn`; `hero.trip(from)` for the game. `stumbling` and `stumbled` to read. The rig's state says `stumble` (0 to 1) beside its run; the pose is P's. The Mover only.
- G5, the rule (it pulls back from ground that hurts its feet, and runs when it is on fire): #403. The switch: `hotGround` (`new E.Mover({ hotGround: true })` for floors tagged `'hot'`, or `hotGround: ['coals', 'spikes']`); `hotHop`; `hero.burning` for the game to set, true or seconds. `stung` and `hotFoot` to read. The rig's state says `hotFoot` (-1 or 1) in a hop and `burning` while it lasts; the poses are P's. The Mover only.
- G7, the rule (the breakfall: jump or roll pressed as a knockdown lands is a roll back onto its feet): #408. The switch: `breakfall` (`new E.Mover({ breakfall: true })`, and the Platformer's the same); `breakfallTime`. `breakfell` to read. The figure is the roll's (the roll action in the ground views, `flip` in the side views): no new name. Both bodies.
- G8, the rule (hits by side and weight: a flinch, a stagger, a knockdown, and the body keeps its facing): #413. The switch: `hitSides` (`new E.Mover({ hitSides: true })`, and the Platformer's the same); `knock(from, { weight })`, 0 to 1 or `'flinch'`, `'stagger'`, `'down'`. The rig's state says `hitFrom` (from the way it faces: 0 in front, + toward its right hand, pi behind) and `hitK` while it is hurt or down; the upper body's answer is P's. With `stumble`, a flinch that meets a Mover running is a stumble. Both bodies. Since #439 `hitK` is the whole weight for .05 s and then dies away to a tenth of it as the stun ends, never 0, so a second blow shows as it rises (what B4 asked of TM).
- D6, the rule (low ceilings: a body as tall as its stance, a duck, a forced crawl, room to stand up, a head bump): #415. The switch: `clearance` (`new E.Mover({ clearance: true })`); its heights are its own `h`, `crouchH` (20) and `crawlH` (12). `hero.ducking` is how far a ceiling presses it down, `hero.headHit` 1 on the step its head meets one. The rig's state says `duck` and `headHit`: the ducked walk is P's, and C7 can stand on `headHit`. A roll and the other actions keep their height: see the pull request. The ground views only. Since #442 it minds the way it goes, not all round: down once and up once under a beam, and a lift it stands beside is not over it (what #437 met).
- E8, the rule (under the water: the tile map's water has a depth, and the ground views' body swims under it): #419. The map, in both editions: `depth: { water: 48 }` by floor tag, `depth` in a legend entry, `map.setDepth(cx, cy, d)`, `map.depthAt(x, y)`. The switch: `swimUnder` (`new E.Mover({ swim: true, swimUnder: true })`): crouch held swims down, jump held up, a jump press is a stroke; `hero.underwater` is how far under it is, and `breathMax` the seconds it can stay. The rig's state says `swim` with no `afloat`, and `swimPitch`: the pose and the drawing of a body under the surface are P's. The ground views only. Since #442 it meets the map's solids at its own depth, lying `swimH` (12) high: it swims under a raft, a sunken thing is a wall and its top a bed, and under a solid it comes up no further than its underside (what #438 met).
- F10, whole (carrying by weight: a light thing in one hand, a heavy one in both arms): #426. No switch on the body: a thing says how it is carried (`new E.Body({ carry: 'hand' })`, or `'arms'`), and one that says nothing goes over the head as it did. In one hand every gait and the jump are free; in both arms it goes at `heavySpeed` with no run and no jump. The rig's state says `carryHand` or `carryArms` beside `hold`, and `E.ACTIONS.carryHand` and `E.ACTIONS.carryArms` are their poses (one arm; the upper body). The heavy carry's wider stance and shorter step, and its two contacts, are left for B8 and the gait. The ground views only.
- F11, whole (drawing and putting away on the move): #430. `hero.sheathe()` and `hero.unsheathe()` are actions of the right arm (`E.ACTIONS.sheathe`, `E.ACTIONS.unsheathe`), so the legs and the other hand go on; `hero.sheathed` says where the blade is, and the rig's state says `sheathe` from the moment it is home. Where it is kept is the figure's: `new E.Humanoid({ stow: 'back' })` wears it across the back, the hilt over the right shoulder; left out, at the left hip as it was. With the natural gait, as the state's `sheathe` is. One line in the weapon's drawing (section 11) is the only change to the figure outside the section. The ground views only.
- H6, whole (the crouch slide): #432. The switch: `crouchSlide` (`new E.Mover({ crouchSlide: true })`); `hipSliding`; `slideFrom`, `slideDrag`, `slideTurn`, `slideMin`, `slideEnd`, `slideH`. Crouch pressed at a sprint is the slide, and a jump in its first .3 of a second is still the long jump: the slide is that press with no jump after it. With `clearance` it is as low as on hands and knees while it slides. The rig's state says `slideOn: 'hip'` and `hipSlide`, and `E.ACTIONS.hipSlide` is the pose. The ground views only. Mended in #448: with the button let go it slides on to a bar on its way that it can slide under, where the bar is no farther off than its speed still carries it, so a tap from 15 to 70 units before a bar 16 up goes under it (15 to 40 before).
- F12, whole (turning to face): #434. `hero.faceTo(thing)` turns it to a thing from where it stands: its head at once, its shoulders .12 of a second on, its feet from .3 in two steps; `hero.facingTo`, `hero.faced` (the game's cue), `faceNear`. Any input takes over at once, and so does anything that takes the body. The rig's state says `lookAt`, the thing, and `faceTo`, and `E.ACTIONS.faceTo` is the pose: the upper body turned about the hips. The ground views only.
- G4, whole (bracing against a force: the wind, a current, a belt): #444. The switch: `forces` (`new E.Mover({ forces: true })`). The map, in both editions: `carry: { tag: [vx, vy] }` by floor tag, `carry` in a legend entry, `map.setCarry(cx, cy, v)`, `map.carryAt(x, y)`, and `map.wind`. `hero.force`, `forceBy`, `forceDir`, `carried` and `lee`; `windHold`, `windGive`, `windAir`, `windFull`, `carryFull`. The rig's state says `brace`, `braceBy` (`'wind'`, `'water'`, `'belt'`) and `braceDir`, and `faceArm` with a wind in its face (`E.ACTIONS.faceArm`). Left for P: the wider stance, and the cape and the hair in a wind. The ground views only. Mended in #453 (what #449 met): the speed of a belt it leaves goes with it through the air as part of `carried`, not as its own speed for the air to take, so a jump on the spot comes down where it stood on the belt (it came down 30 short, going backward over it) and a jump off the belt's end lands with the belt's speed; set ashore by a current its first dry step is no jolt and says no belt; and the words for a crouch in the wind say what it does: it holds against twice as much (a wind of 180: 36 a second standing, 18 crouched).
- C9 with A3, the rule (the chains, audited; the roll that keeps its speed; the dive off a rope): #446. The audit is a suite, `tools/moves/chain.mjs`: every join of rule 3's chain measured, on the yard's body. Two switches came of it. `rollOn` (`new E.Mover({ rollOn: true })`, section 19o): the roll a landing is rolled out of is no longer the action, which began faster than the body landed and ended at rest, but the body's own state: `hero.rolling` (0 to 1), `rollTime` (.48), `rollTurn` (1); the rig's state says the roll's own `flip` and `crouch`, with the speed it has, so the pose is the one there is. A dodge and a breakfall are the action still. `swingDive` (`new E.Mover({ swingDive: true })`, section 19p): flung off a rope the rig's state says `dive` and it faces its flight; `swingDiveAt` (60), `swingDiveUp` (.15). For P, in the pull request: the dodge's roll still ends at rest, and what a pose could do for the roll's last moments and the dive's.
- H7, whole (sidling and squeezing): #450. The switch: `sidle` (`new E.Mover({ sidle: true })`, section 19q). `hero.sidling`, and `hero.squeezing` (1 or -1: the shoulder that leads); `sidleShelf` (12), `sidleDrop` (16), `sidleSpeed` (28), `sidleOff` (.25), `squeezeGap` (6), `squeezeSpeed` (24). In a gap its `r` is the gap's, and its own again once there is room. The rig's state says `sidle` (how fast toward its right hand, never 0) or `squeeze` (the shoulder that leads), and `E.ACTIONS.sidle` and `E.ACTIONS.squeeze` are the poses: the arms low along the wall and the head turned the way it goes; the leading arm out along the gap. A corner's two walls are no gap, and a shelf with a wall close across it is a corridor. The ground views only. For P, in the pull request: the legs are the walk's still. Mended in #455 (what #454 met): stepping off takes the stick more out than along (.8 of its length out, where .7 let a keyboard's diagonal, .707, step him off after a quarter of a second).
- H8, whole (cover and peeking): #456. The switch: `cover` (`new E.Mover({ cover: true })`, section 19s). `hero.inCover` (`'low'`, `'tall'`), `hero.peeking` (`'left'`, `'right'`, `'over'`), `hero.peekAt` (where its eyes are while it peeks), `hero.takeCover()`, `hero.leaveCover()`; `coverAfter` (.25), `coverLow` (18), `coverTall` (32), `coverSpeed` (30), `coverVault` (26), `coverReach` (3), `peekReach` (9). Behind low cover its `crouch` is on, so `E.sees` sees it lower, and off while it looks over. The rig's state says `cover`, and `peek` or `peekUp`; `E.ACTIONS.cover`, `E.ACTIONS.peek` and `E.ACTIONS.peekUp` are the poses, whole-body ones: on its heels behind low cover, leaning from the hips past a corner, risen with its hands on the wall's top. A jump behind low cover is the vault action (P's), with floor beyond. The ground views only. For P, in the pull request: the legs under a shuffle are the walk's still.
- G3, whole (bumping into people): #459. No switch: a call, `hero.bump(thing)` (section 19t), for each person near, each step after its `update`; the thing is anything with `x`, `y` and `r` (`z`, `h`). It gives way and the thing is not moved; `true` on the step it first touches it. `hero.bumping` (1 or -1: the side they are on), `hero.bumped` (the thing, until its next step); `bumpKeep` (.85), `bumpTime` (.2), `keep` in the call. Round them it goes by the side it was passing on, its own right when met dead on, the open side where a wall shuts the other, and it stands where walls shut both; it is never moved into a wall. The rig's state says `bump` (1 or -1), and `E.ACTIONS.bump` is the pose, of the upper body: the near shoulder turned in, both hands up before the chest, the head inclined to them. In the air, in an action, knocked, afloat, on a hold, sidling, squeezed or in cover it bumps nothing. The ground views only. What the other person does is the game's.
- G2, whole (startled, and looking back): #461. No switch: two calls (section 19u). `hero.startle(from, o)`: `from` a thing, a point, a world angle or nothing; `o`: `k` (.8), `time`; `hero.startled` (seconds left), `hero.startledBy`; `startleTime` (.5); true when it took (not in an action, knocked, afloat or on a hold; while one lasts only a stronger one). The rig's state says `startle`, `startleFrom` and `lookAt`; `E.REACTIONS.startle` is the look, a reaction (11e): it shows with the frame's switch on. `hero.lookBack(thing)`, `lookBack(null)`: `hero.lookingBack` (the thing), `hero.looksBack` (1 or -1 during a glance: the shoulder); `glanceTime` (.7), `glanceEvery` (1.3), `lookBackNear` (300). It glances while it is on its feet, moving away from the thing faster than 20, the thing behind it. The rig's state says `lookBack` and `lookAt`; `E.ACTIONS.lookBack` is the pose, of the upper body: the chest and the arms turned back about the hips. Neither call changes its speed or its way. The ground views only.
- H5, whole (kneeling to work): #464. No switch: a call, `hero.kneelAt(thing, o)` (section 19v): `thing` a thing, a point, `true` (where it stands) or `null` (up); `o`: `time`, `hold`. `hero.kneeling` (the thing), `hero.worked` (seconds of work), `hero.workDone` (true for a step as timed work ends); `kneelDown` (.3), `workTurn` (.9). It stops, turns to the thing and kneels; the stick (over .3), a jump, a hit or an action gets it up, and `hold` keeps the stick and a jump from it. On a knee its `crouch` is on, it bumps no one and no twirl begins. The rig's state says `pose: 'kneel'` (the figure's own), and once it is down `work` and `lookAt`; `E.ACTIONS.work` is the pose, of the upper body: the trunk bent over the work, both hands low before it going round in turn. The ground views only.
- H4, whole (reading and examining): #466. No switch: two tables of `E.GESTURES` played as actions (section 19w, the full engine), of the rank `work` and the upper body: `read` (beats `open`, `read`; it stays, and the body keeps half its speed under it) and `examine` (beats `lift`, `turn`, `lower`; 1.95 s; `{ side: -1 }` the left hand). A jump or a crouch lets go of either; a gesture does not take their place, a move or a hit does. No new word of the state: a body says `act` as for any action. The engine draws nothing in the hands. Its suite: `tools/moves/read-examine.mjs`.
- G6, whole (a blow on the guard): #467. The switch: `guard` (`new E.Mover({ guard: true })`, section 19x); the button is `block` (`E.Input`'s, or an intent's `block: true`; `guardButton` names another), and the switch may be turned on and off as the game goes. `hero.guarding`, `hero.guardFor` (seconds the button has been down), `hero.blocked` (who struck the guard, through the next update), `hero.parried`; `guardPace` (.5), `guardPose` (`'block'`), `guardArc` (1.25), `guardSlide` (60), `guardGrip` (240), `guardShow` (.3), `parryTime` (.3); `knock(from, { unblockable: true })` goes through. The rig's state says `pose: 'block'`, and `guardHit` with `guardHitFrom`, or `parry`; `E.REACTIONS.guardHit` and `E.ACTIONS.parry` are the poses. The ground views only. For IY, in the pull request: the yard's own guard can go, and the bench has a seventh reaction. For P: the figure's `block` and `guard` are yours as they stood.
- F9, whole (setting down): #469. The switch: `setDown` (`new E.Mover({ grab: true, setDown: true })`, section 19y). `putDown()` and crouch set a thing on a top ahead, from a step to `setDownTop` (26) over its feet (a heavy one to 8 over its belly), and the load takes `setDownTime` (.16) and its way at 120 a second, .2 to .6 s. No new word: the rig's state says `hold` all the way down, and the pose is the hold's. The ground views only. For IY, in the pull request: the yard's lantern and boulder can go on the bench or a crate's top with the switch alone.
- F14, whole (a seat to ride): #471. No switch: two calls, `hero.sit(seat, o)` and `hero.stand()` (section 19z). A seat: `{ at, on, facing, legs (7), astride, hands, out, reach (16), keep }`, and `seat.rider` is who is on it; `E.seat(seat)` gives it `kind: 'seat'` and `x`, `y`, `z` for `E.Use`. `hero.seated` (the seat), `hero.seating` (`'in'`, `'out'`, null), `hero.seatStick` ([x, y], the stick, the game's to drive by); `seatIn` (.3), `seatOut` (.25), `seatFull` (500). The rig's state says `seat` (and `astride`), `seatLean`, `seatBank`, `seatGive`, the hands' points with `frame` on, and `rideX`, `rideY`, `rideTurn`; `E.ACTIONS.seat` is the pose. The ground views only. For IY, in the pull request: the yard's bench can be a seat, and what a cart in the yard needs. For P: the pose is whole-body and reads the state; the feet's rest on a seat is not a contact.
- F13, whole (aiming on the move): #472. The switch: `aim` (`new E.Mover({ aim: true })`, section 19a); the button is `attack` (`E.Input`'s, or an intent's `aim: true`; `aimButton` names another), and the switch may be turned on and off as the game goes. `hero.aiming`, `hero.nocked`, `hero.drawn` (0 to 1), `hero.loosed` (the draw a shot left with, for the one step: the game's cue), `hero.aimAt` (the game's: an angle, a thing, a point, or null), `hero.aimYaw`, `hero.aimPitch`; `aimNock` (.19), `drawTime` (.87), `aimTap` (.3), `aimSlow` (.45), `aimCool` (.22), `aimFollow` (.4), `aimPose` (`'bow'`, `'throw'`). The rig's state says `aimBow` (or `aimThrow`), `aim` and `aimLoose`; `E.ACTIONS.aimBow` and `E.ACTIONS.aimThrow` are the poses. The ground views only. For IY, in the pull request: the yard's bow can run on it, and what stays the yard's (the arrow, the bow's drawing, the captured clips). For P: an engine weapon for the bow is yours if you want one.
- F7, whole (reach and operate): #473. No switch: `map.fixture(id, x, y, z, o)` places a thing and returns its `E.Fixture` (section 24; `new E.Fixture(solid, o)` for a solid already placed), and `hero.operate(thing, o)` works it (`o`: `key`, `dir`, `to`, `side`); `hero.operating` is the thing meanwhile. The seven: `button`, `switch`, `valve`, `crank`, `drawers`, `lock`, `plate`, shapes of the engine's with a `t` (or an `a`) for the part, and `E.FIXTURES` (`way`: `press`, `flip`, `turn`, `crank`, `pull`, `key`, `stamp`; `hand`, or `hub` and `rim`; `params`, `steps`, `range`, `front`) takes a game's own. A fixture: `update(dt, bodies)` before the bodies' updates, `draw(r)`, `work(o)`, `set(at)`, `within(body)`; `at`, `to`, `on`, `worked`, `changed`, `refused`, `locked`, `user`, `by`; `kind: 'fixture'` and `x`, `y`, `z` for `E.Use`. The rig's state says the hands' points (a foot's, for the plate) as any contact and `lookAt`, the thing; the actions are `opPress`, `opFlip`, `opPull`, `opTurn`, `opCrank`, `opKey`, `opRattle`, `opStamp`, with no pose. The ground views only. For IY, in the pull request: what the yard needs to have one, and that the bench lists eight more actions that show nothing played bare. For P: nothing asked; a wrist that turns with a key would be yours.
- F8, whole (doors): #474. Four more fixtures of section 24: `door`, `gate` (`way: 'swing'`), `slider` (`'slide'`), `hatch` (`'lift'`), placed by `map.fixture` with the hinge at the shape's origin; the solid itself turns or slides (`map.moveSolid`), a hatch's stays (`still`). `hero.operate(door)` goes by the face he is at: `opPush` (one arm's, he walks on, and on the move the door sets out at his pace), `opDraw` (pulled: he steps back out of its swing, the leaf no faster than he clears it), `opSlide`, `opLift` (both hands), `opRattle` for a locked one, `opKey` where it has a `keyhole`. A fixture's new fields: `opens` (0 away from whoever opens it, 1 toward its front alone, -1 away alone), `open`, `travel`, `off`, `heavy`, `still`, and its state `swung`, `barged`; `update(dt, bodies)` lets one of `bodies` at a sprint burst a shut door with a shoulder (the bump of 19t). No new word of the rig's state. The ground views only. For IY, in the pull request: what a door in the yard needs, and four more actions on the bench. For P: nothing asked; the door in 11j's header still stands.

### IY

- **F1, F2** (one readied thing; quick slots and a wheel): #365. The switch: a layout made with
  `E.Input.slots(preset)` (every preset keeps its d-pad on the moves), and `E.Wheel` where a game wants a wheel. In the
  playground: the yard's new version, for a person's body.
- **0.21 to 0.25, station** (what #366 asks of the playground): #369, its account of the item; it went in with #365.
  No switch: the side course without its five ways round (the ladder's top, a stand on a slope, the belt at 60, the
  dash's gap level, the hill one cell to a row).
- **C5, station** (what #368 asks of the playground): #371, its account; it went in with #365. The switch: `cut: .45`
  on the yard's new body (`PG.inYard.mover.cut`).
- **F3** (the use button, one prompt): #372, its account; it went in with #365. The switch: a game makes an `E.Use`
  and gives it its things; nothing changes for one that does not. In the playground: the yard's new version.
- **C6, station** (what #370 asks of the playground): #374. The switch: `bonk: true` on the yard's new body
  (`PG.inYard.mover.bonk`). Its station is the yard's bonk station (`#playground/yard/wanderer/new/bonk`): the tall
  wall for the bonk, the lower one beside it for the catch that wins over it.
- **F4** (the right stick, one order): #375, its account; it went in with #377. The switch: nothing changes for a game that does not ask;
  `game.aimAngle(body)` is the aim, and the stick's sides are codes to bind for a turn by steps. In the playground: the
  yard's new version (a wheel's, else the drawn bow's aim, else the view's turn; the mouse aims the drawn bow too).
- **C3, station** (what #373 asks of the playground): #377. The switch: `airSteer: true` on the yard's new body
  (`PG.inYard.mover.airSteer`). No station of its own: every jump in the yard.
- **F6** (touch): #379, its account; it went in with #381. No switch: nothing of the engine's changes. In the
  playground: the yard's new version by touch (THINGS and the wheels beside the buttons; sprint at the stick's rim
  with the touch assists on).
- **C2, station** (what #376 asks of the playground): #381. The switch: `landBySpeed: true` on the yard's new body
  (`PG.inYard.mover.landBySpeed`). Its station is the drop garden (`#playground/yard/wanderer/new/drops`), in a strip
  twelve columns wide added to the yard's east.
- **C4, station** (what #380 asks of the playground): #386. The switch: `walkOff: true` on the yard's new body
  (`PG.inYard.mover.walkOff`). Its station is the drop garden, as #380 says.
- **D1, station** (what #382 asks of the playground): #388. No switch: ten wall types of the yard's map slope
  (`hill(h, h0, to)`). Its station is the yard's hills (`#playground/yard/wanderer/new/hills`).
- **B2, its first part, in the playground** (what #383 asks): #388, with the hills. No switch: a station's reset
  (`PG.spot(id)`) snaps his figure to a stand there (`rig.snap`), in the yard and on the side course.
- **B12, its first three tools** (slow motion, a step at a time, one move in every view): #391. The switch, in the
  engine: `views` of `game.splitScreen` (a split without it is what it was). In the playground: the comma, the full
  stop and the slash, the touch bar's SLOW, STOP and 4 VIEWS, and two rows of the menu.
- **B2, in the playground** (what #390 asks of it: play anything of `E.ACTIONS` on the hero, and one moment of one):
  #405. No switch of the engine's: the bench calls `mover.play` and passes the state `act`, `actBeat`, `actU`. In the
  playground: the semicolon, the apostrophe and the backslash, the touch bar's ACT, three rows of the menu.
- **B12, the skeleton, the layers and three measures**: #407. No switch of the engine's: the tool reads `rig.J` and
  `rig.layers()`. In the playground: X, the touch bar's BONES, a row of the menu.
- **B5, in the playground** (what #402 asks of it): #412, its account; it went in with #414. The switch: `frame: true` in the figure's state, the
  yard's new version and the side course (`PG.inYard.rig`, `PG.onSide.rig`). No station of its own: every change of
  move there, and the bench (`;`, `'`) to cut one short by hand.
- **E5, station** (what #397 asks of the playground): #418. The switch: `plunge: true` on the yard's new body
  (`PG.inYard.mover.plunge`) and the side course's. Its station is the pond's bank as it stands
  (`#playground/yard/wanderer/new/bank`).
- **B3, in the playground** (what #409 asks of it: something held in the left hand while the right does another):
  #417, its account; it went in with #418. No switch of the engine's. In the playground: the bench's `pgLamp` and
  `pgWave`.
- **G7, station** (what #408 asks of the playground): #427. The switch: `breakfall: true` on the yard's new body
  (`PG.inYard.mover.breakfall`) and the side course's. Its station is the swinging log
  (`#playground/yard/wanderer/new/log`).
- **The bigger playground, starting again at once** (the third of its three tools): #425, its account; it went in
  with #427. No switch. In the
  playground: Y, the menu's START AS row and its six.
- **H6, in the playground** (what #432 asks of it): #443. The switch: `crouchSlide: true` on the yard's new body
  (`PG.inYard.mover.crouchSlide`). Its station is D6's beams (`#playground/yard/wanderer/new/beams`).
- **F11, in the playground** (what #430 asks of it: a button for the blade, and a toggle for the back): #441, its account;
  it went in with #443. No
  switch. In the playground: the slots (1 and 3 on the keys, up and down on a pad's d-pad, the wheel of his things),
  and the third again for his back.
- **F10, station** (what #426 asks of the playground): #440, its account; it went in with #443. No switch: the things say how they are carried. Its
  station is the lantern and the boulder (`#playground/yard/wanderer/new/carry`).
- **E8, station** (what #419 asks of the playground): #438, its account; it went in with #443. The switch: `swimUnder: true` on the yard's new body
  (`PG.inYard.mover.swimUnder`), and `depth` in the yard's map. Its station is the pond's west shore
  (`#playground/yard/wanderer/new/dive`).
- **D6, station** (what #415 asks of the playground): #437, its account; it went in with #443. The switch: `clearance: true` on the yard's new body
  (`PG.inYard.mover.clearance`). Its station is the four beams (`#playground/yard/wanderer/new/beams`).
- **G8, station** (what #413 asks of the playground): #433. The switch: `hitSides: true` on the yard's new body
  (`PG.inYard.mover.hitSides`) and the side course's. Its station is the drill ground
  (`#playground/yard/wanderer/new/drill`).
- **B4, in the playground** (what #422 asks of it: buttons that call `rig.react` with a side): #431, its account; it
  went in with #433. The switch is
  `frame`, which the yard's new body had on. In the playground: the bench's four reactions, its play and its third
  control.
- **H7, stations** (what #450 asks of the playground): #454. The switch: `sidle: true` on the yard's new body
  (`PG.inYard.mover.sidle`). Its stations are the shelf and the gap (`#playground/yard/wanderer/new/sidle`,
  `squeeze`).
- **H3** (open to anyone: whole, its rule and its poses): #457. No switch: either shows when a game plays it
  (`hero.play('drink')`, `hero.play('eat')`; section 11n, the full engine; a gesture's pose may say `fromHead`,
  section 11f). In the playground: the bench (`;` chooses, `'` plays), in place of the page's own drink.
- **H6, the tip after #448** (what #448 asks of the playground: the beams' fifth line of how-to could say tap again):
  #452. No switch. In the playground: that line, and a check of the tap by the yard's own button.
- **C9 with A3, stations** (what #446 asks of the playground): #451, its account; it went in with #452. The switches: `rollOn: true` and `swingDive:
  true` on the yard's new body (`PG.inYard.mover.rollOn`, `swingDive`). Their stations are the drop garden and the
  rope, as they stand (`#playground/yard/wanderer/new/drops`, `rope_swing`).
- **G4, stations** (what #444 asks of the playground): #449, its account; it went in with #452. The switch: `forces: true` on the yard's new body
  (`PG.inYard.mover.forces`). Its stations are the windy strip, the belt and the channel's current
  (`#playground/yard/wanderer/new/wind`, `belt`, `current`).
- **H2** (open to anyone: whole, its rule and its poses): #445. No switch: a pair shows when a game plays it
  (`E.handOver(giver, taker, { pass })`; the actions `give`, `receive`, `offer`, `accept`; section 11h, the full
  engine). In the playground: the lantern and the villager, at `#playground/yard/wanderer/new/carry`.
- **H1** (open to anyone: whole, its rule and its poses): #429, its account; it went in with #433. No switch: a gesture shows when a game plays its
  action (`E.GESTURES`: `point`, `shrug`, `no`, `handsUp`; section 11f, the full engine). In the playground: the wheel
  of gestures and `#playground/yard/wanderer/new/gestures`.
- **G5, station** (what #403 asks of the playground): #423. The switch: `hotGround: true` on the yard's new body
  (`PG.inYard.mover.hotGround`), and the floor tag `hot`. Its station is the coals, the brazier and the pool
  (`#playground/yard/wanderer/new/coals`).
- **G1, stations** (what #401 asks of the playground): #421, its account; it went in with #423. The switch: `stumble: true` on the yard's new body
  (`PG.inYard.mover.stumble`). Its stations are the kerb and the wire (`#playground/yard/wanderer/new/kerb`, `wire`),
  with the drop garden's third top for the landing.
- **The bigger playground, the camera ring** (the second of its three tools): #420. No switch. In the playground: O
  and B, two rows of the menu, `#playground/yard/wanderer/new/ring`.
- **The bigger playground, the measured wall** (the first of its three tools): #416, its account; it went in with
  #418. No switch. In the playground: `#playground/yard/wanderer/new/measure`, in ten new rows south of the yard.
- **E4, station** (what #394 asks of the playground): #414. The switch: `ladders` on the yard's new body
  (`PG.inYard.mover.ladders`), and `rungs: 8` on the side course's. Its station is the two towers and their ladders
  (`#playground/yard/wanderer/new/ladders`).
- **E3, station** (what #392 asks of the playground): #410, its account; it went in with #414. The switches: `gripSlip: true` and `kickOff: true` on the
  yard's new body and the side course's. Its station is the hang wall and its swinging weight
  (`#playground/yard/wanderer/new/grip`), with the cliff for the breath.
- **D3, station** (what #385 asks of the playground): #395. The switch: `hillSlide: true` on the yard's new body
  (`PG.inYard.mover.hillSlide`). Its station is the yard's slide (`#playground/yard/wanderer/new/slide`, and `lip`
  for its lip), in new ground east of the strip: the yard is 84 x 28.
- **D4, station** (what #387 asks of the playground): #396. The switch: `traction: true` on the yard's new body
  (`PG.inYard.mover.traction`) and the map's `friction` table. Its stations are the rink, the icy slope, the mud and
  the oil (`#playground/yard/wanderer/new/rink`, `icehill`, `mud`, `oil`), east of the slide: the yard is 86 x 28.
- **D5, station** (what #389 asks of the playground): #400, with A9's. The switch: `brace: true` on the yard's new
  body (`PG.inYard.mover.brace`). Its station is the yard's lift and raft as they stand.
- **A9's yard stations** (the helped gap, the climb down, the takedown, the block in whole steps, the rope reeled in
  and paid out): #400. No switch of the engine's is new: `gapAssist` was on, the actions and `shove: { grid }` and
  `swinging.len` are the engine's as they stood. In the playground: `#playground/yard/wanderer/new/gap`,
  `climbdown`, `takedown`, `blocks`, `rope_swing`.
- **F5, the engine's half** (the twirl's turn of the stick): #384. The switch: `twirlSpin` (`new E.Mover({ twirlSpin:
  true })`, the Platformer the same). In the playground: the yard's body and the side course's, in place of the
  page's own count.

- **F7, station** (what #473 asks of the playground): #484. No switch. Its station is the house's workshop (`#playground/yard/wanderer/new/handwork`).
- **F8, stations** (what #474 asks of the playground): #484. No switch. Its stations: `door`, `pull`, `slider`, `locked`, `gate`, `hatch` (`#playground/yard/wanderer/new/door` and so on).
- **F9, station** (what #469 asks of the playground): #484. The switch: `setDown` on the yard's new body (`PG.inYard.mover.setDown`), with `{ things }` since #486. Its station is the house's store (`#playground/yard/wanderer/new/setdown`).
- **F13, station** (what #472 asks of the playground): #484. The switch: `aim` on the yard's new body, on while the bow or a ball is ready (`PG.inYard.mover.aim`). Its station is the range's bank and its three marks (`#playground/yard/wanderer/new/aim`).
- **F14, stations** (what #471 asks of the playground): #484. No switch. Its stations: `cart`, `horse`, `boat`, `seat` (`#playground/yard/wanderer/new/cart` and so on).
- **G2, stations** (what #461 asks of the playground): #484. No switch. Its stations are the street's cannon and its dog (`#playground/yard/wanderer/new/startle`, `lookback`).
- **G3, station** (what #459 asks of the playground): #484. No switch. Its station is the street and its people (`#playground/yard/wanderer/new/bump`).
- **G6, station** (what #467 asks of the playground): #484. The switch: `guard` on the yard's new body, on while the sword is ready (`PG.inYard.mover.guard`; `guardButton: 'pull'`). Its station is the sparring partner (`#playground/yard/wanderer/new/guard`).
- **H4, station** (what #466 asks of the playground): #484. No switch. Its station is the house's study (`#playground/yard/wanderer/new/read`).
- **H5, station** (what #464 asks of the playground): #484. No switch. Its station is the garden behind the house (`#playground/yard/wanderer/new/kneel`).
- **H8, station** (what #456 asks of the playground): #484. The switch: `cover` on the yard's new body, on in the street (`PG.inYard.mover.cover`), with `coverArc: .9`, the engine's new option. Its station is the two walls and the lookout (`#playground/yard/wanderer/new/cover`).
- **B10, in the playground** (what #477 asks of it): #484. No switch: the yard and the side course read `rig.events` in one loop (`feel`; `PG.felt`).
- **B11, in the playground** (what #479 asks of it): #484. No switch of the yard's: `mass` and `size` are two rows of the menu's START AS (`PG.startAs('weight', i)`, `PG.startAs('size', i)`).
- **The bigger playground, the circuit** (its one way round): #486. The switch: `riseRunning: true` on the yard's new body (`PG.inYard.mover.riseRunning`), C1's, which the yard had not. In the playground:
  `#playground/yard/wanderer/new/circuit`, its arrows (`PG.circuit`), and the sail that opens over the drop garden after a leap off the cliff's top.

Four items in one merge: each merge of another's change to the engine rebuilds the same built files, so a pull request
is in conflict again by the time its tests are through, and four in a row would each have waited their turn. They
stand on one another (the same three files), were tested together, and each keeps its own pull request as its account.
Three more went in the same way, with #414: E3's station, B5 in the playground and E4's station, each built on the
one before while the tools under them waited their turn. And three more with #418: the measured wall, B3 in the
playground and E5's station. And two with #423: G1's stations and G5's. And two with #427: the
bigger playground's third tool and G7's station. And three with #433: H1, B4 in the playground and G8's station.
And five with #443: D6's, E8's and F10's stations, and F11 and H6 in the playground. And three with #452: G4's stations, C9's and
A3's, and H6's tip after #448. And thirteen with #484, the south side: each ground of it was built beside the others on one floor plan, then joined.

### Before the work was shared out

| Part | What | Where it went | Left |
|---|---|---|---|
| 0 | mend first: the faults that stood under this plan (0.1 to 0.7 from reviews of the code, 0.8 to 0.20 from the yard filmed from above) | v0.171.2 (0.8 to 0.19), v0.171.4 (0.1 to 0.7), v0.171.9 (0.20) | 0.21 to 0.26, found since |
| A | what the engine has, in the playground | v0.173.0 (A1, A2, A4 to A8: seven stations of the yard; A9's side-course items: eight of the side course; an address for each); A9's yard stations (#400) | A3 |
| B | the animation system's foundations | | all |
| C | the feel: the courtyard test | | all |
| D | ground that is not flat | | all |
| E | climbing and water | | all |
| F | the controller, and everyday things | v0.170.2 (the first halves of F3 and F5, in the playground's own code) | the rest |
| G | reactions | | all |
| H | social and everyday life | | all |
| | the bigger playground | v0.173.0 (ten columns east of the tower, 87 east of the side course's shaft; a station's address and reset point in both) | each part's stations as it lands |
