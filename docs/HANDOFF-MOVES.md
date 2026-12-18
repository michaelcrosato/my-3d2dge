# Handoff: the hero's moves

> **Status (2026-12-17, written at v0.170.1): a plan; nothing of it built yet.** The owner's goal: one core character that fits almost any game made on the engine (a
> platformer, an action RPG, a town to roam like a crime sandbox, a stealth game, a farm) and looks great doing it, its
> movement so fluid that moving is fun for its own sake, as the first courtyard of Super Mario 64 is. General movement
> and answers to the world come first; a few attacks are enough. It is the engine's standard figure (`E.Humanoid`) that
> learns them, so every game made with it has them; Emberdeep's other heroes, bodies of their own, take what fits them.
> Each move is tried in the playground (Emberdeep's Gallery, PLAYGROUND: `examples/emberdeep.html#playground`, D259),
> where a builder is sent to see what a body can do, and the owner judges it there, on 52in1, as it lands. Parts A to H
> land in order, each as versions of its own, and each part's row in [Progress](#progress) says where it went.

**Where it comes from.** On 2026-12-17, at the owner's word, two briefs went to four models. The first (what the engine
is, what the hero does today, the goal, and six questions: missing movement, reactions, things in the world, what makes
movement fun, the best-loved moves in games, the bigger playground) went to Grok 4.7 and MetaMuse 1.3
(`muse-spark-1.3`) first; GPT 6.3 Astra (high) and Gemini Carbon 4 (high) then made the list to include, with the
first two answers in hand. The second (the controller, and the animation system as it is) went to all four at once.
Every suggestion was checked against the engine: about a dozen were already there (Part A), the rest are this plan or
[Later, and left out](#later-and-left-out). Each item says who asked for it, by the shortest name: Grok, Muse, Astra,
Carbon, or all four.

**What the hero has** (v0.170.0; the playground shows it): a run whose speed is the stick's push, with weight, a skid,
a natural gait, sprinting with stamina, crouching, crawling, sneaking, limping, wading, its feet on stairs, strafing a
lock; a jump, double and triple jumps, a long jump, a backflip, a side flip, a wall slide and wall kick, a ground pound,
a dive into a belly slide and a roll out (a wall met at speed bonks it), stomps; ledges (hanging, shimmying round
corners, lowering to hang, climbing up), poles, monkey bars and ropes hand over hand, a rope swing (pumped, let go with
its speed), a zip line, vaulting and hopping down; swimming at the surface and climbing out onto a low bank; carrying,
throwing, pushing and pulling crates; a lever, a chest, a herb, a bench, an axe, a rod, a bow, a twirl; a sword combo, a spin cut, a block and parry, a dodge roll; pushing at a wall run into head-on, teetering at
a drop, arms out on a beam, flailing in a long fall, a flinch and a shove when hit, knocked out and getting up, panting
when out of breath; idling (glancing, stretching, tapping a foot, sitting, dozing) with a head that looks at things. In
the engine but not yet in the playground: climbing any wall on stamina and gliding on updrafts (Part A).

**How it is animated today** (section 11, `E.Humanoid`; `src/mocap/mocap.js`): one procedural poser. Each step the
figure reads the body's state and moves some thirty weights toward their targets at rates chosen move by move (crouch,
sprint, hang, landing, gait...); the joints are positions in its own frame; one named pose at a time blends in from a
registry (`E.Humanoid.pose`); knees and elbows are placed from where feet and hands should be; the walk's phase comes
from the length of the step; a cape and hair are simulated points and the head looks on its own. Captured clips play
by name over it, whole or the upper body only, and own the body until they end. There is no order of layers, no
general system of contacts or of added reactions, no matching of a move's end to the run's step, and no bus of events
but the clips' cues: Part B builds them, before the new moves.

**What is missing**, in one line: the frame the moves are built in (Part B), the joins between the moves (landing,
recovering, steering in the air), ground that is not flat (slopes, ice, moving floors, low ceilings), the rest of a
climb and of the water (ladders, reaching for a lip, going in and under, treading), the controller's room for what a
game adds and the everyday verbs a town and a dungeon share (doors, switches, carrying by weight, setting down, turning
to face), and reactions that make the body answer the world.

## How a move lands

Every item below lands the same way, in its own version:

1. **In the engine**, procedural first: a state of the body (`E.Mover`, sections 17 to 17q, or the Platformer, 16) and
   its pose (`E.Humanoid`, section 11), for any body size, in every view, through Part B's frame (an action with its
   mask, its contacts, its events). A captured clip only where a motion is too human to fake (a hand on a handle, food
   to the mouth), and then through the same action slot, with its hands and feet placed by the contacts. Off by
   default where it changes a game's level design (a game turns it on: `climbAny`, `glide` today); a reaction comes with
   `lively`. A doc comment for every name, its section's header for its options.
2. **In the playground**: a station, a sign over it and its word (`93-playground.lines.json`), on every hero. A body that
   cannot do a move skips it (its list of what it can do: B11); mass is the only thing that changes a shared move's
   timing.
3. **Checked**: its test (the `mover-*` suites, `ed-playground`), Part B's checks that need no pixels (a locked foot's
   drift, a hand's distance from its target, the limbs' lengths, the time from a press to the first shift of weight), a
   filmstrip at real size in all four views (`node tools/filmstrip.mjs ... --seed 1`), and the rules of feel below.
4. **Written down**: the guide's recipe (`AI_GUIDE.md`, Animation), the changelog, a row here.
5. **Judged by the owner**, on 52in1, in the playground's new version. A move goes into Emberdeep's game ("as in the
   game") only at the owner's word, one at a time ("I like the new run, but not the new swing"), each such word a
   decision in `docs/DECISIONS.md`.

## The rules of feel

Every move, old and new, is held to these (the four answers agree on most; where one alone said it, it is named):

1. **Answer on the next step.** The first shift of weight shows on the tick after the press. A jump pressed a little
   early still happens (the buffer, 0.12 s today) and one pressed just after walking off an edge too (coyote, 0.1 s).
   Never wait for an anticipation to finish, and never hold back a take-off to read how long a button is held.
2. **Anticipate without delay.** The squash of a jump happens as the body rises, not before it; a start leans into the
   first step; a heavy lift or a charged blow may take longer, ordinary movement never.
3. **Keep momentum until something spends it.** Run feeds jump, jump feeds dive, dive feeds slide, slide feeds roll, roll
   feeds run. A skid, a hard landing, a wall and a hit spend speed; a change of animation never does.
4. **Every move has more than one way out**, chosen by the stick: held, the recovery runs straight on (a landing's first
   step is the run's, a roll rises into stride, a vault carries over); let go, it settles and stands.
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
    shows its height from above. Two to four frames of hit-stop sell a parry or a stomp (`game.freeze`).
11. **The controller is in charge.** Animation obeys collision, clearance, traction, which hands are free and what holds
    the body up: no standing up under a low ceiling, no foot planted on air, no clip moving the body through a wall.
12. **The same inputs give the same motion.** Blends, taps and holds are counted in steps, never in seconds of the
    clock; idle life may choose among its fidgets; a jump never varies.

## Part A. What the engine has and the playground doesn't show

No new engine code: the playground's yard turns on what the Mover already does, and each gets its station and sign.

- **A1. Climbing any wall on stamina** (`climbAny`, section 17c): latch on, climb up, down and along, round corners, a
  climb jump, pull up at the top, let go when the breath runs out. A cliff by the tower. *Muse asked for it (a stamina
  climb with a tired slip), Astra put it later, Grok and Carbon would keep it out of the core. The call: an option a
  game turns on, shown here.*
- **A2. Gliding on updrafts** (`glide`): a jump in the air opens it, it sinks slowly, steers, rides an updraft. A launch
  ledge on the tower and a fan below it. *Grok, Astra and Carbon put it later, Muse would skip it: here as an option, for
  the same reason.*
- **A3. The swing let go into the dive**: the rope's release already keeps its speed (`swingPump`); its pose becomes the
  dive's, the chest facing where the arc goes (all four: the Spider-Man swing).
- **A4. Lowering into a hang and dropping** from the top of a ledge (section 17j) and the climb out of water onto a low
  bank (`swimReach`): both there; each gets a place where it is the way on (the tower roof, the moat's bank).
- **A5. The bonk**: a dive met by a wall at speed knocks the body back (`bonked`); a wall stands at the end of the slide
  lane so it can be tried (and see C6).

## Part B. The animation system's foundations

All four, asked about the system as it is: keep the procedural figure (it fits any size and any body, and it reads at
thirty pixels) and build the frame around it before the new moves, so sixty of them compose instead of each adding
weights, rates and contact hacks of its own. The first step changes nothing on screen: today's poser is split into the
layers below with the same joints, proved by a short list of filmstrips (the run in four facings, a jump, a hang, a
carry, an attack) staying the same pixels (Grok). Each later item lands with its own checks.

- **B1. One order of layers, every step** (all four): the controller decides (intent, collisions, support, what the
  body is doing) → the base (the gait, swimming, climbing, gliding, sliding, crouching, sitting: today's weights) → one
  action over it, the whole body or masked (a pose function or a clip, in the same slot) → added reactions → contacts
  and locked feet, knees and elbows solved → secondary motion (the head's look, cape, hair, a weapon's sway) → the joints
  and the events published. The poser reads the controller's state; it never asks the world and never moves the root
  (Grok).
- **B2. An action, defined once** (Astra, Grok, Muse): what starts it, its mask, its priority, what may interrupt it and
  when, its blend in and out in steps (a few steps read crisp: Grok, Muse), its contact windows, its events, and how it
  moves the body. A pose function and a captured clip obey the same contract. A clip never owns the body: an early exit
  hands the motion back over a few steps, so nothing slides (all four).
- **B3. Masks, few** (all four): the whole body, the upper body, one arm (either: a light carry leaves the other free to
  press or open; Carbon), the head. Carrying, aiming, gesturing and reacting compose instead of each needing a
  combination of its own.
- **B4. Added reactions** (all four): small offsets over whatever the body does, each a spring that settles (Carbon),
  with a cap on what they add together, so wind, a bump and a landing at once still read; one at a time over the action,
  a second only if it is a hit (Grok). Idle breathing and the shift of weight are added too, and die within a step or
  two of a move (Grok).
- **B5. Changes that keep motion** (Carbon, Astra): when one move gives way to another, the jump in each joint's place
  and speed is carried and eased out over four to ten steps (inertialization), so only the new move runs and an
  interrupt in the middle of a change is clean. No graph of every pair of moves: the controller stays the only graph of
  states (all four).
- **B6. The gait's clock** (all four): one phase from the distance walked (as today), kept through everything that is not
  a full-body move of the feet; when a roll, a landing or a get-up ends, the phase is set from the foot that is forward,
  so the run picks up on the right step (C1 stands on it).
- **B7. Feet that stay put** (all four): a foot that has planted is held where it stands, in the frame of what it stands
  on (a raft carries it), until it lifts; a big turn or a long stretch lets it go; on ice it slides. A pixel of skate
  shows from above (Carbon).
- **B8. Contacts** (all four): a limb, a point, a weight and a window, published by the controller (a hand on a lip, a
  rung, a handle, a crate; the hips on a seat). Two-bone IK reaches it at the limb's true lengths, knees and elbows
  bending the right way; a reach that falls short bends the body (a crouch, a lean: effort for free; Carbon); the root
  never moves to satisfy a hand (Grok). The poles, bars and ropes move onto it when they are next touched (Grok).
- **B9. Blends that keep the limbs whole** (Carbon): hands and feet blend round the body (an angle, a distance and a
  height about the chest and the hips), not in straight lines through it, and the knees and elbows are solved after, so
  no limb shrinks and no hand cuts through the chest in the middle of a blend.
- **B10. One bus of events** (all four): footsteps, a contact made and lost, a window opened and closed (a parry's, a
  hit's), a release, from the step clock, for procedural moves and clips alike, each fired once, logged for the replay.
- **B11. The three bodies by one dial** (all four): mass (with stiffness, damping, bank and stride), read by the
  controller and the poser alike; lengths in the body's own units (its leg, its arm), so a size changes nothing; each
  body lists what it can do, and a move it cannot do never starts.
- **B12. Tools to judge motion** (all four): in the playground, slow motion and a step at a time; the skeleton over the
  figure, its phase, its layers' weights, its contacts and its locked feet drawn (Grok, Astra); the same move in all
  four views side by side at real size (Carbon); checks that need no pixels (a locked foot's drift, a hand's distance
  from its target, the limbs' lengths, the ground never pierced, the time from a press to the first shift of weight,
  each event fired once); a matrix that interrupts every move with every other and looks for pops (Carbon, Muse).
- **B13. Crowds**: fifteen joints are cheap, so every figure is posed every step and a replay never depends on the
  camera (Grok); what is far or off screen draws less, fewer capes and hair simulated and its contacts not refined
  (Astra, Carbon, Muse), as drawing only, never in the simulation.

**The proof** (Astra): sprint, jump, land on the moving raft, run on, reach for a handle, open a door, run on: smooth,
at once, and the same on every replay. When that sequence is right, the frame is ready for the rest of the list.

**Left out of the system** (all four): a node graph of animation states; a weight and a rate of its own for every new
move; poses stacked without a cap; clips that take the body; poses that change with the view; blends in seconds of the
clock; motion matching (a research project on a figure this size: Grok).

## Part C. The feel: the courtyard test

The first milestone (Astra's words): **sprint, jump, steer in the air, land, dive, slide, roll, sprint**, in both
directions, at every speed, with all three heroes and in every view, until someone does it again and again because it
feels good. Then the hill of Part D makes it **sprint, hill, slide, jump, land, roll, sprint**. The feel is mostly the
controller's; the pose reads what it decided (Grok: one jump pose with its numbers, one landing with its).

- **C1. Rise into stride** (Grok, Astra, Carbon): the end of a landing, a roll, a slide, a crouch or a climb is already
  the run when the stick is held, on the right foot (B6); let go, it settles.
- **C2. A weighted landing, as one curve** (all four): hips and knees absorb by the speed met, from a step down to a deep
  crouch and on to the three-point landing (`rig.land(strength)` today, in a few steps); after a long fall at speed, a
  roll or a stumble on (with G1).
- **C3. Steering in the air** (Grok, Astra, Carbon): chest, hips and knees turn toward the stick in flight, so the
  landing already faces the way out; the air control itself by commitment (rule 5).
- **C4. Walking off an edge** (Astra): a step that finds no ground becomes a fall without a jump: the foot searches, the
  hips drop, the arms open.
- **C5. A jump by the button** (the Platformer has it, the ground views' body not): a tap a hop, held the full jump,
  the body leaving the ground on the press either way. *Not a charged squat (Muse asked for one; Astra and Carbon were
  against it).*
- **C6. The bonk, everywhere it belongs** (the owner's question: Mario's wall): a long jump, a dive or a full sprint into
  a wall bounces off it and sits down hard, then shakes it off; walking into one pushes at it, as now.
- **C7. A head bump** (Astra, Carbon): a jump or a stand-up into a ceiling or an overhang: the head ducks into the
  shoulders, the rise stops, the fall begins.
- **C8. Start and stop** (Muse): a lean into the first step, a settle of the chest on the stop (the stop on both feet is
  there), the cape and hair carrying on past it (rule 9).
- **C9. The chains, audited** (Grok, Astra, Carbon): every pair of moves in rule 3's chain hands over its speed and its
  pose; a test runs the chain and measures the speed at each join.

## Part D. Ground that is not flat

The one large piece of engine work outside the animation system: the ground views' height map is in steps today.

- **D1. Slopes in the ground views**: a cell's floor may rise from one side to another, so a hill is a hill; the height
  map, the body and the drawing all learn it, in every view.
- **D2. Slope gait and uneven footing** (Grok, Astra, Carbon): short steps uphill, long ones down, the torso leaning to
  the grade (the whole body tips only a little: Grok); each foot on its own height on rocks, curbs and hillsides, the
  pelvis between them, the feet locked to the ground's height and its slope (B7).
- **D3. The downhill slide** (all four: Mario 64's hill): past the steepest walkable grade the feet scrabble and the body
  sits into a slide it steers and can jump out of, keeping its speed; a lip at the bottom to launch from.
- **D4. Slippery ground** (all four): ice, mud, oil, wet stone (a floor's tag): a foot shoots away, the arms wheel, the
  stride saves it or it sits down and gets up; at speed, turns and stops slide; locked feet slide too (B7).
- **D5. Moving floors** (Astra, Carbon): on a raft, a lift or a cart, the feet held to it (B7), the knees flex against
  its acceleration and the weight leans into its turn; a tremor widens the stance.
- **D6. Low ceilings**: under a low beam the body ducks as it passes, a crouch the ceiling forces (the crawl is there for
  lower).

## Part E. Climbing and water

- **E1. Reaching for a lip** (Grok, Astra, Carbon): in a jump with a ledge in reach, the arms go up and forward (a
  contact: B8), so the catch reads at thirty pixels and is something to aim for.
- **E2. Kicking off from a hang** (Muse, Astra, Carbon): from a hang, a jump away from the wall: the knees coil and the
  feet push the body out (dropping and lowering are there).
- **E3. A slipping grip** (all four: Shadow of the Colossus): out of breath or hit while hanging or climbing, one hand
  loses its hold, the body drops a little and the hand slaps back on; a second miss lets go.
- **E4. Ladders in the ground views** (all four): get on from the foot or from the top, opposite hand and foot on the
  rungs (contacts, and the gait's clock: Carbon), swing over the top, slide down held, leap off. The Platformer has
  ladders; the Mover none. The beast climbs its own way or not at all.
- **E5. Going into water** (all four): feet first or a steep dive goes in straight, a flat fast dive belly-flops, and both
  become the swim.
- **E6. Treading water** (all four): still in deep water, upright, the arms sculling wide (it reads from above), the legs
  kicking under.
- **E7. Climbing out, in full** (all four: Wind Waker): hands on the bank, the chest over, a knee up, standing or running
  on: the pose of A4's climb, its hands on contacts.
- **E8. Under the water** (Astra and Carbon should; Grok must): the body pitches with the stick and strokes, and breaks
  the surface with the head thrown back. Needs the water drawn so a body under it shows: last in the part.

## Part F. The controller, and everyday things

The second brief asked the four whether the controller needs a selection wheel like Grand Theft Auto V's (the owner's
idea, to open up the buttons). All four: **never for moves**. Every move in this plan comes from the stick, a tap or a
hold, the body's state and the world in front of it; a wheel would make the player name the move before the ledge, the
door or the ice made it plain. What a game adds (weapons, tools, items, gestures) is a choice that stays until it
changes: that gets slots, and a wheel where a game has many. The engine offers them; a game decides whether it has
them at all.

- **F1. One readied thing** (Grok, Astra, Carbon): the hands hold one thing at a time (nothing, the sword, the bow, a
  tool; a carried thing for as long as it is carried); the attack button (X, J) does what it does: a tap its light use
  (the combo, a shot), held its charged one (the spin cut, the bow drawn, aimed with the right stick, the run slowed). It
  draws itself (F11). The bow leaves the chord of both triggers, which fights a lock at a sprint (Grok, Carbon).
- **F2. Quick slots, and a wheel where a game wants one** (all four): the d-pad's four directions are four slots (three
  things and put away; Carbon), the number keys on a keyboard. A game with more holds a button for one wheel (the d-pad's
  up for things, its down for gestures; Carbon) and picks with the right stick while the body moves on. It never pauses
  or slows the game (it is input, logged for the replay: Grok, Carbon, Muse), equipping never fires the thing, and it
  never makes a move by itself. (The playground's hero and version keys leave the d-pad when the slots come.)
- **F3. The use button, one prompt** (all four): Y does the one thing in front of the body; when two are, a set order
  (a seat, a person, a fixture, a pickup: Grok) and no flicker between them (Astra), the right stick choosing between
  them (Grok); while carrying, a tap throws and a hold sets down (Grok, Carbon, Muse). Taps and holds are counted in
  steps (Muse).
- **F4. The right stick**: it turns the camera (the views' turn, on keys today), and aims while the bow is drawn (Grok,
  Astra, Carbon).
- **F5. The twirl's turn of the stick** (the owner: the twirl should not take a whole button; first in the
  playground, where Y becomes the use button): a quick full turn of the stick at its rim, Super Mario Odyssey's spin; a turn back, or one that passes
  near the middle, is not one, so turning round never twirls (Grok); its key stays (T, the right mouse button) and the
  legend says it, as a spin of the stick is hard to find (Muse); a game may switch it off (Carbon). The engine takes it
  as an option of the twirl, for every game and for the Platformer too.
- **F6. Touch** (Astra, Carbon): eight buttons (jump, crouch, the readied thing, use, guard, roll, lock, and the slots),
  sprint at the stick's outer ring.
- **F7. Reach and operate** (all four): press a button, flip a switch, turn a valve or a crank, open a drawer, try a key;
  a floor plate stamped on; the near hand reaching a contact (B8), the body turning to it as part of the action. The
  lever stays the long pull.
- **F8. Doors** (all four): the near hand takes the latch, pushes through or steps back pulling, slides one aside; a
  locked one rattles and the hand comes off; at a sprint a shoulder barges an unlocked one (Carbon). Gates and hatches
  too.
- **F9. Setting down** (Grok, Astra, Carbon): a crouch, the load lowered onto the floor, a table or a shelf at its
  height, the hands open, the body rises (`putDown()` sets it down today; the heights and the pose are the work).
- **F10. Carrying by weight** (Grok, Astra, Carbon): a light thing in one hand (a torch, a lantern, a mug, a key: the
  one-arm mask, B3) with every gait and the jump left free; a heavy one against the belly in both arms (the upper mask
  and two contacts, a wider stance, a shorter step: Grok), no sprint, no jump (a boulder, an anvil, a body).
- **F11. Drawing and putting away on the move** (Grok, Astra, Carbon): the hand to the hip or the back, the weapon out
  or away, the legs going on (the sheathed state is there: the change is the work).
- **F12. Turning to face** (Grok, Carbon): talking, trading or using a thing from where it stands, the head first, then
  the shoulders, then two steps of the feet; any input takes over at once.
- **F13. Aiming on the move** (Carbon): the bow drawn or a throw cocked while strafing, the chest pitched up or down to a
  target above or below (F1, F4).
- **F14. A seat to ride** (Grok, Muse, Carbon; Astra later; the owner named the crime sandbox): get in and out of a seat
  (a cart, a car, a boat, a horse), the hips on the seat and the hands on the wheel, the reins or the oars (contacts),
  the body taking the ride's motion and leaning into a turn (Red Dead Redemption 2's weight). A seat is a thing of the
  world; the ride, and what the stick does while seated, are a game's (Y still gets out).

## Part G. Reactions

Short layers over what the body is doing (B4), each from a real event: a skilled runner is never tripped at random, and
no reaction steers the player off a cliff (Astra).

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
  parry stays the wider shape.
- **G7. The breakfall** (Carbon, Grok: Super Smash Bros.): jump or roll pressed as a knockback lands turns it into a roll
  back onto the feet; otherwise the knockdown as now.
- **G8. Hits by side and weight** (Muse; Astra's scale, rule 6): from a flinch to a stagger to a knockdown, the body
  thrown away from the side it was hit on (the shove is already from the hitter: the upper body's answer is the work).

## Part H. Social and everyday life

The next tier: each serves several kinds of game, none is needed to move well. Gestures are actions in place, written
as a file of joint offsets or a short clip, not new code each (Grok, Astra).

- **H1. Pointing, shrugging, shaking the head, hands up** (Grok, Carbon): a full-arm point with the head along it; a
  shrug; a "no"; both hands high, backing off at a weapon's point (a crime sandbox's and a stealth game's guards share
  it).
- **H2. Giving and receiving** (all four): the arms out with the thing, or a hand meeting it and drawing it in.
- **H3. Eating and drinking** (all four): the hand to the mouth with the elbow out and the head tipped back, so it reads
  from above (Emberdeep's flask is drunk with IK already).
- **H4. Reading and examining** (all four): a book or a map held wide, the head down; a thing held up and turned.
- **H5. Kneeling to work** (Carbon): one loop on a knee for picking a lock, searching, tending, reviving, lighting a
  fire, crafting on the ground.
- **H6. The crouch slide** (Muse, Astra, Carbon: Mirror's Edge): crouch at a sprint drops onto a hip, feet first, under
  a bar, and pops back up running (the belly slide stays the dive's).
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
boat (Muse, Carbon); dances (the libraries have them, and the Gallery's CLIPS reel plays what Emberdeep carries); a
four-legged run for the beast (Carbon).

**Left out of the core**: an air dash (Muse and Astra later, Carbon never: a thirty-pixel body has many shapes in the air
already); a charged jump squat (C5 instead); face, finger and wrist acting (invisible from above); more weapon combos,
finishers and powers (the four agree the fighting is enough); one-game gimmicks (a thrown cap, a returning axe, a
grapple-zip: Muse, Carbon); a wheel for moves (Part F). Free climbing and gliding stay options a game turns on (Part
A), never the default.

## The bigger playground

The yard grows (two or three times its 36 x 28 cells) into a place that exercises the whole body and is fun to be in,
each part adding its stations as it lands. One circuit runs through it with no menu, no load and no forced stop
(Astra, Grok, Carbon): **yard, hill, moat, tower, roof, hillside, yard**:

1. Sprint across the yard, turn back, dive, slide and roll back into a run.
2. Vault a fence, run up the hill over some rocks, long-jump off its crest into the moat.
3. Swim to the dock, tread, haul out; ride the raft to the tower.
4. Up the ladder, onto a ledge, shimmy round a corner, up onto the roof.
5. Lower over the far side, drop, wall-kick across a gap; or the rope, the zip line, the glider.
6. Carve down the steep side of the hill, jump its lip, land, roll and run back into the yard.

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
- **A camera ring**: a figure eight to run while the view goes round isometric, three-quarter, top-down and side-on and
  turns; slow motion; the body at its real size, and as a black silhouette. A move that reads in one view only is not
  done (Grok).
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

## Progress

| Part | What | Version | State |
|---|---|---|---|
| A | what the engine has, in the playground | | not started |
| B | the animation system's foundations | | not started |
| C | the feel: the courtyard test | | not started |
| D | ground that is not flat | | not started |
| E | climbing and water | | not started |
| F | the controller, and everyday things | v0.170.2 (F5: in the playground, Y the use button) | started |
| G | reactions | | not started |
| H | social and everyday life | | not started |
| | the bigger playground: each part's stations as it lands | | not started |
