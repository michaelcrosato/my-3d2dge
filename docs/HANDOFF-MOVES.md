# Handoff: the hero's moves

> **Status (2026-12-18, at v0.173.0): a plan, with Part 0 done (v0.171.9: the cape, 0.20; v0.171.4: the seven faults
> that stood under it, 0.1 to 0.7; v0.171.2: what looked off from above, 0.8 to 0.19), its first piece in the
> playground (v0.170.2: the use button, and the twirl by a turn of the stick) and seven of Part A's stations in the
> yard and eight on the side course (v0.173.0: A1, A2, A4 to A8, and A9's side-course items, each at an address of
> its own);
> nothing else of it built yet. Audited on 2026-12-18 against the code at v0.170.2**
> (the engine, the playground, the suites, the controls standard, the 52in1 plan): what it said of the engine
> that the code does not bear out is corrected where it stood, and what it left out is in
> [What every part stands on](#what-every-part-stands-on), [Part 0](#part-0-mend-first) and
> [The owner's calls, open](#the-owners-calls-open); D260 lists the calls the audit made without the owner. **Filmed
> from above on 2026-12-18 at v0.171.0** (every move of the yard, from Isometric and from Top-down): what looked off,
> and why, is in [Part 0](#part-0-mend-first), 0.8 to 0.20: mended in v0.171.2 (D263) and the cape in v0.171.9.
> **Who can work on what at the same time, and when**, is in
> [Working on it side by side](#working-on-it-side-by-side) (2026-12-18, the owner's word).
> Written 2026-12-17 at v0.170.1. The owner's goal: one core character that fits almost any game made on the engine (a
> platformer, an action RPG, a town to roam like a crime sandbox, a stealth game, a farm) and looks great doing it, its
> movement so fluid that moving is fun for its own sake, as the first courtyard of Super Mario 64 is. General movement
> and answers to the world come first; a few attacks are enough. It is the engine's standard figure (`E.Humanoid`) that
> learns them, so every game made with it has them; Emberdeep's other heroes, bodies of their own, take what fits them.
> Each move is tried in the playground (Emberdeep's Gallery, PLAYGROUND: `examples/emberdeep.html#playground`, D259),
> where a builder is sent to see what a body can do, and the owner judges it there, on 52in1, once its build is handed
> in (by hand, a part at a time: [How a move lands](#how-a-move-lands), 5). Part 0, then Parts A to H, land in order,
> each as versions of its own, and each part's row in [Progress](#progress) says where it went.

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
  parry (the engine has the pose `block`; the timing that makes a parry is the page's), and since v0.170.2 the use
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

Every item below lands the same way, in a version of its own or, where two items are one change in the code, in a
version they share (the gait's clock with the rise into stride, B6 and C1; a slope with its gait, D1 and D2):

1. **In the engine**, procedural first: a state of the body (`E.Mover`, sections 17 to 17q, or the Platformer, 16b to
   16f) and its pose (`E.Humanoid`, section 11), for any body size, in every view, through Part B's frame (an action
   with its mask, its contacts, its events). A captured clip only where a motion is too human to fake (a hand on a
   handle, food to the mouth), and then through the same action slot, with its hands and feet placed by the contacts.
   **Behind a switch, always**, which is the repository's rule for every addition to the engine (`docs/KITS.md`: a new
   option on an existing class defaults to today's behavior, and every kit, lab and Emberdeep plays exactly as
   before): a move by an option of the body, as `climbAny`, `glide`, `acrobatics` and `analog` are; a change to how the
   figure itself moves by a state key, a rig's option or `E.style`, as `gait` is. Which of them later become the
   default is the owner's, a decision each ([What every part stands on](#what-every-part-stands-on), 1). A reaction that
   only shows comes with `lively`, whose own contract is that it never changes how the body moves (sections 16c, 17g);
   one that moves the body (a stumble, a slip, a hop off hot ground, a breakfall, the bonk) comes with a switch of its
   own. In a section of its own, with its row in `DIET` (`tools/build.mjs`), so a kit whose game never calls it does
   not carry it and the figure works with it left out. A doc comment for every name, its section's header for its
   options.
2. **In the playground**: a station, a sign over it and its words (three lines a station today: `playground.sign.*`,
   `playground.say.*` and `playground.now.*` in `93-playground.lines.json`; lines, and no more than lines: nothing is
   laid out for another language until the owner starts translations, D261), on
   every hero, at an address a tool can open ([The bigger playground](#the-bigger-playground): there is none for a
   station today). A body that cannot do a move skips it (the BODY CONTRACT of `18-characters.js`: B11); mass is the
   only thing that changes a shared move's timing.
3. **Checked**: `npm run test:changed`, which for any change to the engine is every suite (74 rows in
   `tools/test-run.mjs`; 50 to 60 minutes at v0.168.1, D255), because far more than the `mover-*` suites and
   `ed-playground` hold these sections: the Mover's other suites (`stomp`, `twirl`, `shove`, `swing`, `pole`, `rail`,
   `ride`), the Platformer's (`acrobatics`, `lively`, `grab`, `knock`, `traversal`), the rig's (`lookat`,
   `lively-head`, `clips`, `mocap`, and `contract` and `agent` on both editions), Emberdeep's (`ed-moves`,
   `ed-character`, `ed-codex`, `ed-reel`, `ed-party-sim`; `ed-lang` rests, D261) and every kit's. Beside them the
   move's own test, with the case each of those suites has (off by default: its rig state has no new key, and
   nothing else changes);
   Part B's checks that need no pixels (a locked foot's drift, a hand's distance from its target, the limbs' lengths,
   the time from a press to the first shift of weight); a filmstrip at real size (`--scale 1`) in each of the yard's
   four views (`?view=iso`, `threequarter`, `topdown`, `brawler`: a strip is one view, so four runs; the side course
   is `side`), repeatable (`node tools/filmstrip.mjs ... --seed 1`), with `--compare <the page before> --expect-same`
   for whatever the change must not have touched; and the rules of feel below.
4. **Written down**: the guide (`AI_GUIDE.md`: Animation, and its own parts on the Platformer, the Mover and the
   Humanoid), the card (`API.md`, Movement and physics, and Characters: `contract` runs its examples), the clip card
   (`docs/CLIPS.md`) where what a clip may do changes, `docs/CHARACTERS.md` and the BODY CONTRACT where a body of its
   own must answer a new state, Emberdeep's `DESIGN.md` (The playground), `docs/CONTROLS.md` for anything of Part F,
   the changelog, a row here.
5. **Judged by the owner**, on 52in1, in the playground's new version. A build reaches 52in1 by hand, never on a
   merge (`git show c90d6af:docs/HANDOFF-52IN1.md`, Part M: `node tools/package.mjs --check` on a clean main, about 45 minutes, then
   the owner's own ingest and push), and the build that plan says is on the wall, v0.169.1, is older than the
   Gallery's playground (v0.170.0). So what is judged there is a hand-in: a part, or a few moves, at a time. Until one
   goes in, a move is judged from its filmstrips and from its page in the repository. A move goes into Emberdeep's
   game ("as in the game") only at the owner's word, one at a time ("I like the new run, but not the new swing"), each
   such word a decision in `docs/DECISIONS.md`; what that costs is a list of its own
   ([What every part stands on](#what-every-part-stands-on), 8).

**What it costs.** The parts hold 82 items (71 as first written, Part 0's seven and four the audit added to Part A). At
a full run of the suites for each change to the engine, one version an item is some seventy hours of suites before
the last merge, so an item shares a version wherever the code makes them one, and Part A's stations, which touch the
playground's file alone (fewer than half the suites), land a few at a time.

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
2. **A pose is not only a picture.** The fighting module makes its hurt and hit boxes from the rig's joints
   (`engine/modules/fight.js`, `_boxes`); shots, bolts and strikes leave from `rig.hand()` and `rig.tip()` (Emberdeep's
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
4. **Two editions, and the 3D engine.** The agent edition has a simpler Humanoid and Platformer and no Mover or
   Action (they throw "only in the full engine"); its API need only be a subset (`agent-test`), but
   `src/mocap/mocap.js` runs on both (`clips` holds it), so B2's one slot for a pose and a clip has to work on the
   agent edition's figure, and the tile map is in both (`mover-sweep` runs in both), so D1's slopes are a change to
   two files. The 3D engine has no figure of its own: it draws `E.Humanoid` from `rig.J`, so a change to the poser
   reaches the 3D kits, and a new move of the Mover's does not.
5. **Three bodies, two of them no Humanoid.** The Wanderer is an `E.Humanoid`; Codex is `CodexRig`, a floating folio
   with detached gauntlets and no legs; Dan is `DanRig`, on reverse-kneed legs of three bones. In the playground's new
   version one Mover, with one set of numbers, drives all three through `rigState()`. Locked feet and a two-bone reach
   (B7, B8) fit the first alone; for the other two every new state key is a line in a rig of their own and a row of
   `CHAR_STATES` (`18-characters.js`; `npm run character:check`), and the plan's "on every hero" means that work, or
   a body that skips the move by its contract.
6. **What the playground's file pins.** `tools/ed-party-sim.mjs` counts the literal `ED.hero` and `game.input` in
   `93-playground.js` (5 and 7 today, comments included), `tools/ed-words.mjs` wants a key line's action to be a key
   of a `..._INPUT` or `..._KEYS` literal, `ed-lang` reads four of its screens in three test languages at four
   sizes (resting since D261: it is not run, and not kept up, until the owner starts translations), and
   `ed-playground` presses its keys by name. A station, a key or a tool's overlay changes each.
7. **Online, and replays.** Each copy of a shared world derives a hero's animation from the rig state that is sent
   (`hubFrame`, `98-hub.js`: his place, facing and speed, and each scalar key of his rig state; arrays and objects
   are dropped; a move travels as one numbered code): a new scalar key travels by itself, a contact (a point and a
   window) does not, and the host's copy of a pose decides where a shot leaves. A session records the inputs and a
   checksum of `game.stateHash()`, not events (section 23): B10's events are derived again on a replay, with nothing
   to log them into, and "the same on every replay" is checked by putting the mover's and the rig's state into the
   playground's `stateHash`. B13's "draws less" is drawing only: where a hand feeds play, or a copy has no camera at
   all (a host's), nothing is left unsolved.
8. **Into Emberdeep's game.** Emberdeep keeps its own controller: no `E.Mover` ever holds its hero, and a move comes
   in as a pose, or as a hero action under the game's own keys (D172; `24-moves.js`). The game has no jump (✕ is the
   dodge) and no pad button free (□ △ ○ L1 R1 R2 the skills, L2 the potion, the d-pad the map, labels, portal and
   use, the right stick the aim). What a move owes there: its pose in both rigs of their own and its row of
   `CHAR_STATES`, its ghost code (`MOV_GHOSTED`), a place in `NET_ACTS` if it has a press, the hero taken as `h` (the
   party's census), the autopilot, the reel's moments and `TUNING.md`'s table of them, and the covers' chosen
   seconds read again (D241). Part G of `git show c90d6af:docs/HANDOFF-52IN1.md` is the record of the first eight.
9. **Three large pieces of engine work, not one**, each in the tile map both editions carry: slopes (D1), clearance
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

- a jump of less than 24 times a rig's size to another height still eases its feet there at 60 units a second (B7);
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
yard's own props are drawn as a shape is. The zip line is left as it was (drawn tall it would start far above the tower,
and it shows little). The engine's two (0.14, 0.15) are mended in sections 17e and 17g, each with its case in the rail,
swing, pole and reactions suites; the yard's, with section 9 of `tools/ed-playground-test.mjs`. **0.20, the cape,
mended in v0.171.9**, in the engine's cloth (on every figure that wears one, both editions): its swing about the
shoulders that hold it now dies away (its own damping, beside the air's drag), and it lies on the back, turning with
it but for a little it lags. A walk's start lifts it 30 degrees where it was 59 and a run's 60 where it was 95, a run
still trailing it at about 50; after a twirl, a turn about or the chest's turn to the camera it is behind him, not out at
his side edge-on (a twirl still flares it). Its cases in the contract suite, both editions. It went ahead of B1, which
the lanes had it wait for (the cloth is one of B1's layers, secondary motion): B1 takes the cloth into that layer as it
stands, its cases with it.

**What the view does, and is not a fault.** Running east or west is seen from above in profile, where the head is a
round of hair with a sliver of face and the stride looks shorter in the leg than in Isometric; the pose is the same and
sound (he leans 5 degrees walking, 10 running, 24 sprinting). Height is small from above: a jump, the fall from the
tower, the zip line's drop and the lift's ride show mostly in the shadow. And Codex's body shows no swing for the
yard's sword in the new version, having no sword in its contract (`18-characters.js`): a move that does not fit
Codex's body or Dan's is fine, the owner has said (2026-12-17).

## Part A. What the engine has and the playground doesn't show

**Side by side:** lane Y, the yard: taken. A1, A2 and A4 to A8 are built, and A9's side-course items with them (v0.173.0); A9's yard items follow in the same lane, and A3 waits for C9. ([Working on it side by side](#working-on-it-side-by-side))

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
  page draws one, as the handoff package's game does.
  *Built, v0.173.0 (D270):* the launch ledge is the cliff's top (A1), level with the tower's roof
  and reached from it or by the climb, over the face he climbs; the fan is in the ground 64 units south of its edge.
  `glide` is on by place too, east of the terrace (`GLIDE_X`: the cliff's top over the climbed face and the field
  under it): with it on everywhere a
  jump press in the air a little early for a wall kick, or after letting go of the rope, a pole or the bars, would
  open the sail in the rest of the yard; open, it flies on wherever he steers. The updraft is the body's `lift`, a
  function: 64 a second up within 26 units of the fan, fading out over the last 40 under 170 (`FAN`). The page draws
  the sail over his hands as the handoff package's game does (`src/handoff/game/game.js`), and the fan: a grate, its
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
  the way: `E.ACTIONS.hopDown` says its beat lasts longer the deeper the drop and works out a scale for it, which
  nothing reads: every hop down is .34 s. The engine's, for Part C.)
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
  *Built, the side course's items, v0.173.0 (D271; the yard's four are still to come):* eight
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
  dip** (`dip`): two cells to a row up four rows, a top, down again to a dip six cells wide, and a ramp up three rows
  to a plateau the rest of the course stands on (112 up); momentum on from the hill's foot to the ramp's top. A run
  east off the top with the stick held reaches 220 a second on the slope (his run 100, momentum's top 220) and is back
  at 100 on the plateau; down at a run rolls, half his height, to 220, and the roll is spent on the ramp and ends on
  his feet 26 up it, 1.0 to 1.6 s after it began; in the dip down held from a stand and jump pressed charges in place
  (the engine's .3 a press, less .4 a second while it is held: one press read .25, three .74), and down let go is off
  rolling at 179 to 220. **Ice** (`ice`, a tile's `friction` .15, eight cells):
  a run let go slides 29.9 units in .6 s (4.1 on the ground), a run takes .7 s and 37.5 units to start, a turn .5 s.
  **The belt** (`belt`, a tile's `carry`, eight cells, its marks drawn by the page): it carries him 64 a second as he
  stands; against it his run covers 36 a second, with it 164. **The air jump** (`airjump`, `airJumps: 1` round a gap
  six cells wide): one jump comes down 18.8 short of its far edge; a second press at the first's top is a second jump
  (169 up to 216) and lands 17 past it; pressed from "rising at 100" to "falling at 300" it crosses. **The dash**
  (`dash`, 260 a second for the engine's .22 s, round a gap three cells wide under a roof two rows up, its far side a
  row lower): the dash button at a run, anywhere from the edge to 64 short of it, flies level over the gap and lands
  beyond it; a jump there meets the roof and comes down in the gap. **The wall cling** (`cling`, before the course's
  east wall): a jump at it with the stick held to it takes hold at the jump's top (56 over the floor) and holds;
  a jump press leaps off (away at 108, up at 278); down or the stick away lets go. The leap says its own word (LEAP
  OFF THE WALL), over the one the leap's moment of stun raises.
  Three calls the engine's own behaviour made, each shown on the page with the call taken back. A switch stays on
  while what it started lasts: momentum while he rolls or charges (the engine ends a roll only in its momentum step:
  by place alone a roll that left the hill never ended, half his height ten seconds on and for good), the dash while it
  lasts (by place alone a dash that left its place hung still in the air for 18 of its 26 steps); the cling needs
  none (it does not read its switch once it holds) and has it all the same. The dash's gap has its far side a row
  lower. And his crouch is off while his feet are on a ladder's top.
  What the measures found in the engine (not mended here: the body's rules are lane M's): (1) with `crouch` on, down
  on a ladder's top crouches and never climbs down, the crouch taking the step before the ladder's code is reached
  (two seconds of down: crouched, still on top); (2) with `momentum` a body at rest on a slope cannot start up it:
  the slope's push makes its speed the other way, which the stick's own way takes for a turn and brakes to nothing,
  every step (the stick held up the slope for two seconds: 0 units; down it, or after a jump, he goes). The page
  leaves momentum off for the step in which he stands on a slope, slower than 8 a second, with the stick held up it;
  (3) a tile's `carry`: on the step his own speed is exactly the belt's against it, the engine takes the sum, nothing,
  for a wall's stop and leaves his speed at nothing. His speed grows 7.5 a step, so on a belt of 60 he never got past
  52.5 against it from a stand and was carried 79 units the wrong way in three seconds; the belt is 64; (4) a dash off
  a ledge sinks .08 in its first step in the air (gravity is taken off a dash in the air, and that step began on the
  ground), so over a gap it meets a far edge of its own height .08 too low, stops at it and slides down to a hang
  (four presses of four); (5) a slope of one cell to a row stops a body 9 wide dead at each cell's edge on the way up
  (in 12 runs of 12): its edge meets the next cell's block 4.5 under its top, more by what it moved that step, and a
  step up is 5 (`stepUp`); the hill is two cells to a row. And on the older course, two word faults the measures showed, mended with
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

## Part B. The animation system's foundations

**Side by side:** lane P, the poser: one agent, B1 then B2, and nothing else of the figure's beside those two. From B3 on in the order the lanes' table gives. B12's tools are lane Y's: the first of them can start now. ([Working on it side by side](#working-on-it-side-by-side))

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
- **B3. Masks, few** (all four): the whole body, the upper body, one arm (either: a light carry leaves the other free to
  press or open; Carbon), the head. Carrying, aiming, gesturing and reacting compose instead of each needing a
  combination of its own. (A clip has the one mask today, the upper body.)
- **B4. Added reactions** (all four): small offsets over whatever the body does, each a spring that settles (Carbon),
  with a cap on what they add together, so wind, a bump and a landing at once still read; one at a time over the action,
  a second only if it is a hit (Grok). Idle breathing and the shift of weight are added too, and die within a step or
  two of a move (Grok). None of them moves `hand()` or `tip()` while an attack or a cast is on.
- **B5. Changes that keep motion** (Carbon, Astra): when one move gives way to another, the jump in each joint's place
  and speed is carried and eased out over .03 to .08 s (inertialization), so only the new move runs and an
  interrupt in the middle of a change is clean. No graph of every pair of moves: the controller stays the only graph of
  states (all four).
- **B6. The gait's clock** (all four): one phase from the distance walked (as today), kept through everything that is not
  a full-body move of the feet; when a roll, a landing or a get-up ends, the phase is set from the foot that is forward,
  so the run picks up on the right step (C1 stands on it). `rig.phase` is in the BODY CONTRACT, and Emberdeep sounds a
  footstep each time it passes a half turn: a phase that is set skips no footfall's sound and fires none twice.
- **B7. Feet that stay put** (all four): a foot that has planted is held where it stands, in the frame of what it stands
  on (a raft carries it), until it lifts; a big turn or a long stretch lets it go; on ice it slides. A pixel of skate
  shows from above (Carbon). Some of it is there: the natural gait plants its feet and times its last footfall to a
  stop (`halt`), with the state `ground` each foot stands on its own height, a raft carries the body
  (`body.riding`), and `mover-analog` measures the slip (under 1.5 units a second at the ninth tenth) and the limbs'
  stretch. The lock itself, in the frame of what the foot stands on, is the work, after 0.5.
- **B8. Contacts** (all four): a limb, a point, a weight and a window, published by the controller (a hand on a lip, a
  rung, a handle, a crate; the hips on a seat). Two-bone IK reaches it at the limb's true lengths, knees and elbows
  bending the right way; a reach that falls short bends the body (a crouch, a lean: effort for free; Carbon); the root
  never moves to satisfy a hand (Grok). The poles, bars and ropes move onto it when they are next touched (Grok).
  `E.ik3` is the two-bone solve there is, and `checkRig` already fails a hand more than 3 from the lip or the rope it
  holds.
- **B9. Blends that keep the limbs whole** (Carbon): hands and feet blend round the body (an angle, a distance and a
  height about the chest and the hips), not in straight lines through it, and the knees and elbows are solved after, so
  no limb shrinks and no hand cuts through the chest in the middle of a blend.
- **B10. One bus of events** (all four): footsteps, a contact made and lost, a window opened and closed (a parry's, a
  hit's), a release, from the step clock, for procedural moves and clips alike, each fired once. A session records
  inputs and a checksum, not events, so a replay derives them again; the check that it does is in the checksum
  ([What every part stands on](#what-every-part-stands-on), 7).
- **B11. The three bodies by one dial** (all four): mass (with stiffness, damping, bank and stride), read by the
  controller and the poser alike; lengths in the body's own units (its leg, its arm), so a size changes nothing; each
  body lists what it can do, and a move it cannot do never starts. The lists are the BODY CONTRACT's, which is there;
  two of the three bodies are no Humanoid and take each new state in a rig of their own
  ([What every part stands on](#what-every-part-stands-on), 5); 0.6 comes first.
- **B12. Tools to judge motion** (all four): in the playground, slow motion and a step at a time; the skeleton over the
  figure, its phase, its layers' weights, its contacts and its locked feet drawn (Grok, Astra); the same move in all
  four views side by side at real size (Carbon); checks that need no pixels (a locked foot's drift, a hand's distance
  from its target, the limbs' lengths, the ground never pierced, the time from a press to the first shift of weight,
  each event fired once); a matrix that interrupts every move with every other and looks for pops (Carbon, Muse).
  There to build on: `rig.debug(r)` draws the skeleton, the Gallery has a slow motion (Z, at .3), `mover-analog`
  measures a planted foot's slip and the limbs' stretch, the character sheet (`tools/ed-sheet.mjs`) lints sliding
  feet, pops and joints under the floor, `checkRig` the grip. New are the time from a press to the first shift of
  weight, the matrix, the four views on one sheet (a filmstrip is one view a run) and an address for each station.
  The owner judges on a phone: each tool has its button in the playground's touch bar, and its words are lines.
- **B13. Crowds**: fifteen joints are cheap, so every figure is posed every step and a replay never depends on the
  camera (Grok); what is far or off screen draws less, fewer capes and hair simulated and its contacts not refined
  (Astra, Carbon, Muse), as drawing only, never in the simulation. Off screen means off every view of a split
  screen, and a host's copy of a shared world has no camera: where a hand feeds play nothing is left unsolved.

**The proof** (Astra): sprint, jump, land on the moving raft, run on, reach for a handle, open a door, run on: smooth,
at once, and the same on every replay. When that sequence is right, the frame is ready for the rest of the list.
The raft is in the yard today. The handle and the door are Part F's (F7, F8), four parts on, so the proof's one door
is built here with B8, as the first contact's test piece (a door pushed open by its latch), and F8 makes the rest.

**Left out of the system** (all four): a node graph of animation states; a weight and a rate of its own for every new
move; poses stacked without a cap; clips that take the body; poses that change with the view; blends in seconds of the
wall clock (game time is what they are measured in: rule 12); motion matching (a research project on a figure this
size: Grok).

## Part C. The feel: the courtyard test

**Side by side:** each item's rule is lane M's and can start now, behind its switch (C5, C6, the air control of C3, the curve of C2, C4); each item's pose is lane P's and waits for B2. C1 lands with B6, C8 waits for B4, C7 for D6, C9 for the six before it. ([Working on it side by side](#working-on-it-side-by-side))

The first milestone (Astra's words): **sprint, jump, steer in the air, land, dive, slide, roll, sprint**, in both
directions, at every speed, with all three heroes and in every view, until someone does it again and again because it
feels good. Then the hill of Part D makes it **sprint, hill, slide, jump, land, roll, sprint**. The feel is mostly the
controller's; the pose reads what it decided (Grok: one jump pose with its numbers, one landing with its).

- **C1. Rise into stride** (Grok, Astra, Carbon): the end of a landing, a roll, a slide, a crouch or a climb is already
  the run when the stick is held, on the right foot (B6); let go, it settles. Half is there on an analog body: a
  roll's last beat comes up running at the speed the stick asks for, and with the natural gait a light landing at a
  run is run through. The slide, the crouch and the climb up (.9 s, let go of in its first beat alone) are the work.
- **C2. A weighted landing, as one curve** (all four): hips and knees absorb by the speed met, from a step down to a deep
  crouch and on to the three-point landing (`rig.land(strength)` today, in a few steps); after a long fall at speed, a
  roll or a stumble on (with G1). Today the Mover sends three strengths, by how far it fell and not how fast: .4 for
  a fall over 6, 1 from `rollAt` (26, less than the body's own height, and 1 already puts a hand down) and 1.2 from
  `hurtAt` (72); a fall of 26 or more landed on the move plays the landing roll. The Platformer's landing squashes by
  its speed already. One curve of the speed met takes the three's place, behind its switch.
- **C3. Steering in the air** (Grok, Astra, Carbon): chest, hips and knees turn toward the stick in flight, so the
  landing already faces the way out; the air control itself by commitment (rule 5).
- **C4. Walking off an edge** (Astra): a step that finds no ground becomes a fall without a jump: the foot searches, the
  hips drop, the arms open. With `ledge` on, a walk off an edge already turns and lowers itself to a hang (A4): this
  is the edge left at a run, or one with nothing to hold.
- **C5. A jump by the button** (the Platformer has it, the ground views' body not): a tap a hop, held the full jump,
  the body leaving the ground on the press either way. *Not a charged squat (Muse asked for one; Astra and Carbon were
  against it).* As the Platformer's `cut` (the share of its rise kept when the button is let go), and an option of the
  Mover's: an AI's intent and every scripted `jumpPressed` in the suites hold nothing down, and they keep the full
  jump. To check with it: an analog body on the move chooses to jump a step it would else have climbed by the full
  jump's height (`_parkour`), and a tapped hop must still clear the step it chose.
- **C6. The bonk, everywhere it belongs** (the owner's question: Mario's wall): a long jump, a dive or a full sprint into
  a wall bounces off it and sits down hard, then shakes it off; walking into one pushes at it, as now. Today a run, a
  sprint, a jump and a long jump all stop dead at the wall and show the push .12 s on; the dive in its flight alone
  bonks, back onto its feet (the sitting down is new). The same touch of a wall also starts the ledge catch, the wall
  kick, a climber's latch, the push and a crate's shove: the item says which wins. An option, since a sprint that can
  knock the body down changes every game on the Mover.
- **C7. A head bump** (Astra, Carbon): a jump or a stand-up into a ceiling or an overhang: the head ducks into the
  shoulders, the rise stops, the fall begins. The Platformer's rise is stopped already (`hitCeiling`), with no pose
  for it. The ground views have no ceiling: a solid overhead that the body's 32 of height reaches pushes it out
  sideways, and a jump goes on rising. So this waits for D6's clearance and lands after it, out of this part's order.
- **C8. Start and stop** (Muse): a lean into the first step, a settle of the chest on the stop (the stop on both feet is
  there, and on the analog body the lean into the start), the cape and hair carrying on past it (rule 9).
- **C9. The chains, audited** (Grok, Astra, Carbon): every pair of moves in rule 3's chain hands over its speed and its
  pose; a test runs the chain and measures the speed at each join.

## Part D. Ground that is not flat

**Side by side:** lane T, the tile map: D1 can start now, beside every other lane; D6 after it, never the two at once. D3 follows D1; D2, D4 and D5 wait for B7's locked feet as well. ([Working on it side by side](#working-on-it-side-by-side))

The largest piece of engine work outside the animation system, and one of three (clearance, D6, and water with depth,
E8, are the others): the ground views' height map is in steps today. The side views have much of this part already,
and the Mover takes their names: a slope tile (its `from` and `to` heights) with `momentum`, a tile's `friction` (ice)
and `carry` (a conveyor), moving platforms, a crouch into a box half as tall that stands again only where there is
room, a ceiling that stops a jump.

- **D1. Slopes in the ground views**: a cell's floor may rise from one side to another, so a hill is a hill; the height
  map, the body and the drawing all learn it, in every view. What reads a floor's height today, and learns the slope
  with it: the map's `heightAt`, `groundAt`, `collide`, `standable`, `ledge`, `wall`, `landing`, `drop` and `ray`
  (so sight and hearing, section 17d), the solids of section 21g, the floor baked for each view, shadows and lights,
  the flow field. In both editions' tile maps.
- **D2. Slope gait and uneven footing** (Grok, Astra, Carbon): short steps uphill, long ones down, the torso leaning to
  the grade (the whole body tips only a little: Grok); each foot on its own height on rocks, curbs and hillsides, the
  pelvis between them, the feet locked to the ground's height and its slope (B7).
- **D3. The downhill slide** (all four: Mario 64's hill): past the steepest walkable grade the feet scrabble and the body
  sits into a slide it steers and can jump out of, keeping its speed; a lip at the bottom to launch from.
- **D4. Slippery ground** (all four): ice, mud, oil, wet stone (a floor's tag): a foot shoots away, the arms wheel, the
  stride saves it or it sits down and gets up; at speed, turns and stops slide; locked feet slide too (B7).
- **D5. Moving floors** (Astra, Carbon): on a raft, a lift or a cart, the feet held to it (B7), the knees flex against
  its acceleration and the weight leans into its turn; a tremor widens the stance. The carrying is there (section 21g:
  a solid that moves takes what stands on it along, up and round, `body.riding`; the suite `ride`; the yard's raft and
  lift): the body's answer is the work.
- **D6. Low ceilings, and the clearance they need**: under a low beam the body ducks as it passes, a crouch the ceiling
  forces, and under a lower one it crawls. New physics in the ground views, where a body is 32 high whatever its
  stance (a crawling body is stopped by a beam it should pass under) and nothing stops a rise from below: a height by
  stance (standing, crouched, crawling), a ceiling that stops a jump, and a look for room before standing up, as the
  Platformer's crouch has. Rule 11 and C7 stand on it.

## Part E. Climbing and water

**Side by side:** nothing here opens yet. E2, E5 and E6 wait for B2; E1, E4 and E7 for B8; E3's rule is lane M's and its pose waits for B2; E8 is lane T's third piece, after D6. ([Working on it side by side](#working-on-it-side-by-side))

- **E1. Reaching for a lip** (Grok, Astra, Carbon): in a jump with a ledge in reach, the arms go up and forward (a
  contact: B8), so the catch reads at thirty pixels and is something to aim for.
- **E2. Kicking off from a hang** (Muse, Astra, Carbon): from a hang, a jump away from the wall: the knees coil and the
  feet push the body out (dropping and lowering are there). So is the kick itself, in both bodies: a jump with the
  stick held away from the wall leaves backwards at most of a run's speed. Its pose, the coil and the push, is the
  work.
- **E3. A slipping grip** (all four: Shadow of the Colossus): out of breath or hit while hanging or climbing, one hand
  loses its hold, the body drops a little and the hand slaps back on; a second miss lets go.
- **E4. Ladders in the ground views** (all four): get on from the foot or from the top, opposite hand and foot on the
  rungs (contacts, and the gait's clock: Carbon), swing over the top, slide down held, leap off. The Platformer has
  ladders; the Mover none. The rig has the pose (the state `climb`: hand over hand on a ladder); the side course has
  no ladder to show the Platformer's (A9). The beast climbs its own way or not at all.
- **E5. Going into water** (all four): feet first or a steep dive goes in straight, a flat fast dive belly-flops, and both
  become the swim. (Today every way in is the swim at once, with a splash by how fast it fell.)
- **E6. Treading water** (all four): still in deep water, upright, the arms sculling wide (it reads from above), the legs
  kicking under. (Today it lies level and still.)
- **E7. Climbing out, in full** (all four: Wind Waker): hands on the bank, the chest over, a knee up, standing or running
  on: the pose of A4's climb, its hands on contacts.
- **E8. Under the water** (Astra and Carbon should; Grok must): the body pitches with the stick and strokes, and breaks
  the surface with the head thrown back. The Platformer swims under water already (in a water tile it sinks slowly,
  strokes on each jump and leaps out at the surface). The ground views need more than the water drawn so a body under
  it shows: water there is a floor's tag on a blocked cell, with no depth, and a swimmer out of breath "goes under" as
  a hazard does. The tile map learns a depth of water, in both editions: the third large piece of engine work, and
  last in the part.

## Part F. The controller, and everyday things

**Side by side:** lane I, the buttons: F1 to F4 and F6 can start now, beside every other lane. F7 to F14 are poses and wait for lane P: F10, F11, F12 and F13 for B3, the rest for B8. ([Working on it side by side](#working-on-it-side-by-side))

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
  its phone's list, and the census's count (`ed-lang`'s screens too, once translations start: D261). In the engine:
  the presets
  (and, by hand, the agent edition's), the actions' names for the Controls screen (the engine names 22; `twirl`,
  `pull`, `walk`, `lock`, a slot or a wheel show under a fallback until they are named), `API.md`, `AI_GUIDE.md`,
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
  starts on the press and the hold draws on from it (rule 1).
- **F2. Quick slots, and a wheel where a game wants one** (all four): the d-pad's four directions are four slots (three
  things and put away; Carbon), the number keys on a keyboard. A game with more holds a button for one wheel (the d-pad's
  up for things, its down for gestures; Carbon) and picks with the right stick while the body moves on. It never pauses
  or slows the game (it is input, logged for the replay: Grok, Carbon, Muse), equipping never fires the thing, and it
  never makes a move by itself. (The playground's hero and version keys leave the d-pad when the slots come: for R3
  and the touchpad's click, which nothing reads, beside N and G.) A wheel is new interface (the engine has menus and
  a HUD prompt, nothing radial) and new input (the right stick is `input.padAim`); what the mouse and the keys do in
  it is part of the item. A session records the pad's axes, so the pick replays.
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
- **F4. The right stick**: it turns the camera (the views' turn, on keys today), and aims while the bow is drawn (Grok,
  Astra, Carbon). One order, since this part gives it four jobs: with a wheel open it picks; with an aim held it
  aims; else it turns the camera; and it chooses between two things in reach only if the owner wants that over the
  camera there. The turn is by steps: the keys turn the view 45 degrees a press (`game.rotateView`), and a map bakes
  its floor and walls for each view it is seen from, so a turn that follows the stick freely is a cost to measure
  before it is promised. In the standard the right stick aims in a 2D game and turns the camera in a 3D one, and in
  Emberdeep's own game it aims: the engine offers both, a game chooses. On a keyboard the mouse aims the bow (the
  standard, 3).
- **F5. The twirl's turn of the stick** (the owner: the twirl should not take a whole button; first in the
  playground, where △ becomes the use button): a quick full turn of the stick at its rim, Super Mario Odyssey's spin;
  a turn back, or one that passes near the middle, is not one, so turning round never twirls (Grok); its key stays
  (T, the right mouse button) and the legend says it, as a spin of the stick is hard to find (Muse); a game may
  switch it off (Carbon). The engine takes it as an option of the twirl, for every game and for the Platformer too.
  The first half is in the playground since v0.170.2, as its own code (`stickSpun`): the turns of the last .55 s
  are summed while the stick is out past seven tenths, a pass near the middle starts it over and a turn back takes
  off what it had. The second half, the engine's option, is left, and the code says this of it. The page reads the
  move itself, so the keyboard's eight ways, the d-pad and a touch stick make the turn too, and "at its rim" is
  seven tenths. The engine's input sequences (section 10h) cannot say it (eight directions off the move actions,
  pressed past half, passing over what does not match): in the engine it is an angle counted inside the twirl. The
  Controls screen can neither list nor rebind a gesture, and a pad has no key to print for it: its how-to there is
  the turn of the stick alone (0.7).
  And on the side course nothing keeps a turn from also being, on its way round, a crouch, a ground pound (down, in
  the air) or a grab of the hook (up): for the Platformer the option guards those, or is a game's to turn on.
- **F6. Touch** (Astra, Carbon): eight buttons (jump, crouch, the readied thing, use, guard, roll, lock, and the slots),
  sprint at the stick's outer ring. Eight is today's count, so this is another eight and no fewer. Since v0.170.2 the
  use button stands where TWIRL stood, and the twirl on a phone is the stick's turn alone. "The slots" is one button
  that opens a row under the thumb, or four more.
  The engine's touch stick has no outer ring (its push ends at 1, at the stick's radius): sprint at the rim is the
  touch assist the 3D shooter has (the stick pushed past .9, while `input.assist` is on), with a SPRINT button
  when assists are off, since touch is an add-on that must not change how the game plays (`docs/CONTROLS.md`).
- **F7. Reach and operate** (all four): press a button, flip a switch, turn a valve or a crank, open a drawer, try a key;
  a floor plate stamped on; the near hand reaching a contact (B8), the body turning to it as part of the action. The
  lever stays the long pull. There today, as the playground's own code and the Wanderer's alone: the poses `reach`,
  `touch` and `aloft`, the lever (a captured clip), the chest, the herb, and `inReach()`; in Emberdeep's game a
  level's uses and their clips. The engine has no switch, valve, crank, drawer or key: the things, as solids a game
  places, and the action that works them, move into the engine with this item.
- **F8. Doors** (all four): the near hand takes the latch, pushes through or steps back pulling, slides one aside; a
  locked one rattles and the hand comes off; at a sprint a shoulder barges an unlocked one (Carbon). Gates and hatches
  too. The 2D engine has no door with a latch: a cell opened (`map.set(cx, cy, 0)`), the prop `door` (a picture) and a
  solid turned on its hinge (`map.moveSolid`, section 21g) are the parts; the 3D engine has a door among its things,
  whose names this one takes. B's proof builds the first (Part B, The proof).
- **F9. Setting down** (Grok, Astra, Carbon): a crouch, the load lowered onto the floor, a table or a shelf at its
  height, the hands open, the body rises (`putDown()` sets it down today, and so does a crouch press, on the floor
  alone; the heights and the pose are the work).
- **F10. Carrying by weight** (Grok, Astra, Carbon): a light thing in one hand (a torch, a lantern, a mug, a key: the
  one-arm mask, B3) with every gait and the jump left free; a heavy one against the belly in both arms (the upper mask
  and two contacts, a wider stance, a shorter step: Grok), no sprint, no jump (a boulder, an anvil, a body). There is
  one carry today, over the head (`take`: it runs at `holdSpeed`, jumps and does not sprint). The first writing did
  not say whether it stays: the call here is that it does, as the carry of what is thrown (a pot, a stunned slime),
  beside these two.
- **F11. Drawing and putting away on the move** (Grok, Astra, Carbon): the hand to the hip or the back, the weapon out
  or away, the legs going on (the sheathed state is there: the change is the work). It is the rig's state `sheathe`,
  with the natural gait only: the blade at the hip, eased in with no hand going to it, and on by itself when both
  hands are busy. The back is new.
- **F12. Turning to face** (Grok, Carbon): talking, trading or using a thing from where it stands, the head first, then
  the shoulders, then two steps of the feet; any input takes over at once. (There: the head's `lookAt`, section 11b,
  the Mover's `notice`, and its `lock`, which keeps its face to a thing.)
- **F13. Aiming on the move** (Carbon): the bow drawn or a throw cocked while strafing, the chest pitched up or down to a
  target above or below (F1, F4). (The playground's bow already steps while it is drawn, and the rig aims up and
  down with `aim` while it points: the chest's pitch, and the move into the engine, are the work.)
- **F14. A seat to ride** (Grok, Muse, Carbon; Astra later; the owner named the crime sandbox): get in and out of a seat
  (a cart, a car, a boat, a horse), the hips on the seat and the hands on the wheel, the reins or the oars (contacts),
  the body taking the ride's motion and leaning into a turn (Red Dead Redemption 2's weight). A seat is a thing of the
  world; the ride, and what the stick does while seated, are a game's (△ still gets out). No seat that a Mover rides
  exists: the bench is the playground's (a pose and three captured clips). What carries a body is section 21g's
  moving solid, which `tools/ride-test.mjs` holds: a cart or a boat is one of those with a seat on it.

## Part G. Reactions

**Side by side:** waits for B4 (G6 for B3). The three that move the body (G1, G5, G7) have a rule each, lane M's, behind a switch of its own; G7's can follow B2. ([Working on it side by side](#working-on-it-side-by-side))

Short layers over what the body is doing (B4), each from a real event: a skilled runner is never tripped at random, and
no reaction steers the player off a cliff (Astra). Those that only show come with `lively`; those that move the body
(G1, G5, G7, and D4's slip) are states of the controller behind a switch of their own, since `lively` never moves a
body. What a hit does today (section 17h): a flinch, a shove from the hitter that turns the body to face it, a
knockdown and the get-up, and a moment after in which hits miss.

- **G1. Stumbling and catching it** (all four: Uncharted): a shove, a curb at a sprint or a messy landing: the chest
  pitches, a hand brushes the ground (a short contact), two quick steps, and the run goes on. It is a short state of its
  own, not an added layer (Grok).
- **G2. Startled, and looking back** (all four): a near miss or a sudden noise: the shoulders rise, the head snaps round,
  the weight rocks back and settles; running from something, the head and shoulder turn back while the legs run on.
- **G3. Bumping into people** (all four): a shoulder turned in, the hands up, half a step aside, the walk going on: a
  town with people in it.
- **G4. Bracing against a force** (all four): wind, a current, a conveyor: the body leans into it, the stance widens, a
  forearm shields the face; the cape, hair and paper stream back.
- **G5. Pulling back from harm** (all four): hot ground or spikes: the foot snaps up, a hop on the other; caught burning,
  a run with the arms high.
- **G6. A blow on the guard** (Grok, Astra, Carbon: Sekiro): the guard holds, the knees give, the back foot slides; a
  parry stays the wider shape. (The guard is the playground's own code today: one pose, `block`, for the block and
  the parry both, told apart by a timer, a word and a sound. The guard moves into the engine first, and the parry's
  wider shape is new.)
- **G7. The breakfall** (Carbon, Grok: Super Smash Bros.): jump or roll pressed as a knockback lands turns it into a roll
  back onto the feet; otherwise the knockdown as now. (Today a jump pressed while it lies there gets it up at once
  and quicker, and a roll is refused while it is knocked.)
- **G8. Hits by side and weight** (Muse; Astra's scale, rule 6): from a flinch to a stagger to a knockdown, the body
  thrown away from the side it was hit on (the shove is already from the hitter: the upper body's answer is the work).

## Part H. Social and everyday life

**Side by side:** waits for B3; H6 for D6 as well. ([Working on it side by side](#working-on-it-side-by-side))

The next tier: each serves several kinds of game, none is needed to move well. Gestures are actions in place, written
as a file of joint offsets or a short clip, not new code each (Grok, Astra).

- **H1. Pointing, shrugging, shaking the head, hands up** (Grok, Carbon): a full-arm point with the head along it; a
  shrug; a "no"; both hands high, backing off at a weapon's point (a crime sandbox's and a stealth game's guards share
  it).
- **H2. Giving and receiving** (all four): the arms out with the thing, or a hand meeting it and drawing it in.
- **H3. Eating and drinking** (all four): the hand to the mouth with the elbow out and the head tipped back, so it reads
  from above (Emberdeep's flask is drunk with IK already, in the game's own code: `heroDrinkPose`, `20-hero.js`).
- **H4. Reading and examining** (all four): a book or a map held wide, the head down; a thing held up and turned.
- **H5. Kneeling to work** (Carbon): one loop on a knee for picking a lock, searching, tending, reviving, lighting a
  fire, crafting on the ground.
- **H6. The crouch slide** (Muse, Astra, Carbon: Mirror's Edge): crouch at a sprint drops onto a hip, feet first, under
  a bar, and pops back up running (the belly slide stays the dive's). Crouch pressed at a run already arms the long
  jump (section 17e: crouch at a run, then jump): the slide is that press with no jump after it, and the item says
  how the two share it. Under a bar it needs D6's clearance.
- **H7. Sidling and squeezing** (Grok, Astra, Carbon): back or chest to the wall along a narrow shelf, or turned sideways
  through a gap one body wide; the beast skips it.
- **H8. Cover and peeking** (all four: Metal Gear Solid): against a low or a tall wall, the head and a shoulder lean out
  past the edge, a long way, so it reads at thirty pixels; forward vaults low cover.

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

The yard grows (two or three times the 36 x 28 cells it had; 46 x 28 since Part A's stations) into a place that exercises the whole body and is fun to be in,
each part adding its stations as it lands. One circuit runs through it with no menu, no load and no forced stop
(Astra, Grok, Carbon): **yard, hill, moat, tower, roof, hillside, yard**:

1. Sprint across the yard, turn back, dive, slide and roll back into a run.
2. Vault a fence, run up the hill over some rocks, long-jump off its crest into the moat.
3. Swim to the dock, tread, haul out; ride the raft to the tower.
4. Up the ladder, onto a ledge, shimmy round a corner, up onto the roof.
5. Lower over the far side, drop, wall-kick across a gap; or the rope, the zip line, the glider.
6. Carve down the steep side of the hill, jump its lip, land, roll and run back into the yard.

What growing it touches: the yard is one Emberdeep world in one file, on the page that is the play file's home, and
the play file opens once its home's part has arrived (D251; D259 kept the clip libraries off that page for it), so
each part's changelog says what it added to the page (a size is known, never a limit: D252). Every station gets an
address (`#playground/yard/<hero>/<version>/<station>`): the reset point beside it, what a filmstrip and
`tools/check.mjs` open, and what `ed-playground` walks. And each station's lines, keys and counts are pinned
([What every part stands on](#what-every-part-stands-on), 6).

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
- **A camera ring**: a figure eight to run while the view goes round isometric, three-quarter, top-down and the
  brawler's (the yard's four: `iso`, `threequarter`, `topdown`, `brawler`; side-on is the side course's) and turns;
  slow motion; the body at its real size, and as a black silhouette. A move that reads in one view only is not done
  (Grok).
- **Starting again at once**: a reset point by each station, and stamina, injury, a carried weight and the speed of
  approach set without playing for them.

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
10. **D174**, open since 2026-12-14: B2's call that empties every weight at once is its fix.

## Working on it side by side

The owner asked (2026-12-18) that the plan say what can be worked on at the same time, and when, so that more than
one agent can take a piece. It can, in lanes. What follows is read from this plan's own cross-references and from
where each item's code lives in the engine; where two items were not shown to be apart they are in one lane. An agent
that finds an item needs more than its row says corrects the row in its own pull request (D267).

**What sets the limits.**

1. **Merges come one at a time, whoever writes.** Every merge bumps the version and rebuilds the pages, so the second
   of two branches never merges as it stands: it fetches, rebases, takes the next version and decision number,
   rebuilds and lets its suites run again (`AGENTS.md`, "When main has moved"). For a change to the engine that is
   every suite, 30 to 50 minutes on GitHub's machines (D264); for the playground's files alone, fewer than half of
   them; for a doc, four quick checks. So the writing goes side by side and the merging is a queue. A branch that
   waited costs a rebuild, not a rewrite, as long as its lane kept to its own files. And since D272 it runs again
   only the suites that read what the merge ahead of it changed, the rest standing on the run it has: with three
   agents merging 20 to 45 minutes apart and a run of 36, a branch that ran everything again after each never
   landed (Part A's stations passed twice and were re-fitted three times on 2026-12-18).
2. **Three places where everything meets.** `engine/my-3d2dge.js`, one file: two agents in one of its sections at
   once rewrite each other, and two in different sections merge as text. The playground (`93-playground.js`, its
   lines file, `tools/ed-playground-test.mjs`): every item's station lands there. And the logs every merge adds to
   (this file's Progress, `CHANGELOG.md`, `docs/DECISIONS.md`): written last, on the day of the merge.
3. **The frame comes before the poses.** B1 splits today's poser into its layers with the same pixels, and B2 gives
   every move one way to be an action. A pose, a mask, a contact or a reaction written before those two is written
   twice. What can go ahead of them is whatever is not a pose: the controller's rules behind their switches, the
   tile map, the buttons, the playground.

**The lanes.** One agent in a lane at a time; the lanes run beside each other.

| Lane | What it owns | Its items, in their order | Opens |
|---|---|---|---|
| **P, the poser** | the figure (section 11, 11b) and its actions (17b), the agent edition's figure, `src/mocap` where B2 reaches it, the rows of `CHAR_STATES` and the two rigs of their own | B1, B2; then B3, B5, B9, B4; B6 with C1; B7, B8, B10, B11, B13; and after them the pose of every item marked "pose" below | now |
| **M, the body's rules** | the Mover (17c, 17e to 17q) and the Platformer (16b to 16f): what the body decides, each rule behind a switch of its own, its state published for the poser to read | C5, C6, C3 and C2 and C4 (the rule of each), C9 with A3; later E3, E5, G1, G5, G7, G8 (the rule of each) | now |
| **T, the tile map** | the tile map in both editions (section 13), the flow field (14), solid shapes (21g), the floor's drawing, and the lines of the body (17, 17c) that read a floor's height | D1, then D6, then E8: the three large pieces, never two at once; D3 and D4 behind D1 | now |
| **I, the buttons** | input (section 5, 10h, 10l), `61-controls.js`, the playground's key maps and touch set, `docs/CONTROLS.md` | F1, F2, F3, F4, F6, the engine's half of F5 | now |
| **Y, the yard** | the playground's three files and nothing in the engine | Part A's rest (A9), B12's tools that need no layer (slow motion, a step at a time, one move in every view), each area of the bigger playground as its part lands | now: this lane is taken (the session that built A1 to A8) |

**Who may run beside whom.** P, T, I and Y touch different sections: any of them beside any other. M beside P: yes,
M writes a rule and the state key it publishes, P reads it. M beside T: with care, both reach into 17c (the body's
step): each names the functions it changes in its pull request, and whoever merges second reads the other's diff
before it rebases. Never beside themselves: two agents in P before B2 has merged; two of T's three pieces; two
agents adding stations to the yard in the same week without the rule below.

**When each item opens.** "Rule" is the controller's half (lane M), "pose" the figure's (lane P): where an item has
both, the rule can merge first, behind its switch, with today's pose.

| Opens | Items |
|---|---|
| **now** | B1 (P). D1 (T). C5, C6's rule, C3's air control, C2's curve, C4's rule (M). F1, F2, F3, F4, F6 (I). A9, B12's first tools (Y) |
| **when B1 has merged** | B2 (P); B12's drawing of the layers and their weights (Y) |
| **when B2 has merged** | B3, B4, B5, B9 and B6 with C1, in P's order; the pose of C2, C3, C4, C6, E2, E5, E6; E3's rule and pose; G7; D174 is settled here |
| **when B3 has merged** (masks) | F10, F11, F12, F13 (with F1 and F4), G6, H1 to H5, H7, H8 |
| **when B4 has merged** (added reactions) | C8, G2, G3, G4, G5, G8, and G1 with C2's roll or stumble |
| **when B7 has merged** (locked feet) | D5; D2 and D4's feet (each also behind D1) |
| **when B8 has merged** (contacts) | E1, E7, E4 (with B6's clock), F7, F8 (its first door is built with B8 itself), F9, F14, B13 |
| **when D1 has merged** | D3, D4's sliding, the hill of the bigger playground; then D6 |
| **when D6 has merged** | C7, H6, rule 11; then E8 |
| **when C1 to C6 have merged** | C9, and A3 with it |

**The rules for an agent taking a piece.**

1. **Claim it before the first line.** Look at the open pull requests, then open your own as a draft at once, its
   title starting with the lane and the item ("P, B1: ..."). The draft is the claim: nobody else starts an item that
   has one, and a draft with no push in two days is free again.
2. **Stay in your lane's files.** A fault seen in another lane's file is a line in your pull request's description,
   not a fix.
3. **A station without a quarrel.** Until the yard's stations are data (below), an item's station is added as one
   block: its rows at the end of each list (`YARD_SIGNS`, `YARD_SPOTS`, `HOWTO.yard`, the map's fills), its ground in
   the area the bigger playground gives its part, its cases as a new section at the end of
   `tools/ed-playground-test.mjs` before the phone's, its lines at the end of their group. Two such blocks merge as
   text. An engine change may merge before its station, the station following in a version of lane Y's.
4. **No machine with a browser is needed.** A pull request's suites run on GitHub's machines (D264), and the
   workflow Look takes its pictures there (D266): `CLAUDE.md`, Checks. Read both before you merge.
5. **Merge as soon as you are green; then tell the queue.** After your merge every open draft of this plan is behind:
   its owner rebases as rule 1 of the limits says. Nobody rebases another's branch.
6. **The rules of this repository hold for each agent alone**: every engine addition behind a switch, a decision
   entry for every call, no translation work (D261), and nothing goes to 52in1 but by hand.

**What would let more run at once.** Two changes, neither made yet, each its own item for lane Y: the yard's stations
as data (one object a station: its cells, sign, reset point, how-to and test's driver), so that a station is a file's
worth of its own and no list is shared; and the suites dealt by the minutes each took on GitHub's machines last time,
not the table's, since the six shares run from 18 to 48 minutes today and the slowest sets the wait.

## Progress

| Part | What | Version | State | Lane, and when it opens |
|---|---|---|---|---|
| 0 | mend first: twenty faults that stood under this plan (seven from reviews of the code, thirteen from the yard filmed from above) | v0.171.2 (0.8 to 0.19), v0.171.4 (0.1 to 0.7), v0.171.9 (0.20) | done | done |
| A | what the engine has, in the playground | v0.173.0 (A1, A2, A4 to A8: seven stations of the yard, and an address for each); A9's side-course items: eight stations of the side course, and an address for each (D271) | started: A9's yard items next, A3 with C9 | Y: taken |
| B | the animation system's foundations | | not started | P: B1 now, one agent |
| C | the feel: the courtyard test | | not started | M: its rules now; P: its poses after B2 |
| D | ground that is not flat | | not started | T: D1 now |
| E | climbing and water | | not started | after B2 and B8; E8 after D6 |
| F | the controller, and everyday things | v0.170.2 (F5: in the playground, Y the use button) | started | I: F1 to F4 and F6 now; the rest after B3 and B8 |
| G | reactions | | not started | after B4 |
| H | social and everyday life | | not started | after B3 |
| | the bigger playground: each part's stations as it lands | v0.173.0 (ten columns east of the tower, 87 east of the side course's shaft; a station's address and reset point in both) | started | Y |
