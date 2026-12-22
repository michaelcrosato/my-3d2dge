# Emberdeep playground animation audit · v0.183.0

**Fix the side-course swing first.** The Wanderer keeps swinging while the rope ends up to 31 pixels above his hands. The glider and vault show related problems. The hands lose the sail on the updraft, and the trailing foot sinks into the block on landing. All three moves can keep their current timing.

> **Checked again on 0.184.0 (main at `dc3d90ab`), 21 December 2026:** the replay below was run on an archive of that commit. All eleven findings and the three
> further improvements still stood, with the numbers given here. Each says below what became of it. Finding 4 had grown from fifteen previews to nineteen.

Reviewed 21 December 2026 against release [`d9022a12`][release] and its [packaged build `577c5cd7`][build]. The local checkout was still on 0.182.0 and the remote branch already included later work. All source lines and observations below refer to **0.183.0**. I ran the packaged `examples/emberdeep.html` from an isolated Git archive. No source or build changes.

| Priority | Findings | Why now |
| --- | --- | --- |
| High | 1–3 · Swing, glider, vault | Visible in ordinary traversal at the default size. The player appears to let go or pass through something. |
| High | 4–5 · Action previews, interrupted attacks | The playground can show an idle pose for an action or carry an old attack into a fresh comparison. |
| Medium | 6–9 · Zip line, fishing, boat, bow | A particular camera, transition or equipped item breaks an otherwise convincing motion. |
| Medium | 10–11 · Shots and handoffs | The size control exposes incorrect launch positions and breaks the immediate return of a lantern. |

**To try a station**, open `examples/emberdeep.html?view=topdown#playground/yard/wanderer/new/glide` from this build. Replace `glide` with a station name below. For the side course, use `examples/emberdeep.html#playground/side/wanderer`. Comma slows time. Period freezes and steps. Slash shows four views in the new yard. At the action bench, semicolon selects the next entry and apostrophe plays it.

The [replay instructions](#replay-the-evidence) generate the named filmstrips. Frame numbers start at zero. Pixel distances use the game’s 427 × 240 buffer at a 1280 × 720 viewport. World units refer to the simulation.

## Traversal

### 1. The rope ends in midair on the side course

> **Fixed in [#516](https://github.com/michaelcrosato/my-3d2dge/pull/516).** The line is drawn to his two fists: 1.6 px off at worst, from 31.3. Half of the gap was his figure, not the line: the engine
> eased a hanging body's hips to its own height as over steps, so he sank under his hold as he rose. The swing's physics are as they were.

**See `rope.png`, frames 4–8.** Jump right from the west edge of the swing pit, hold Up to catch the rope and keep pushing right. Near the right apex the rope ends well above both fists. It reconnects on the return without a release or another grab.

I measured the shortest screen distance from either hand to the drawn rope segment. Of 146 attached frames sampled at 60 Hz, **42 exceeded 10 px**, with a **31.3 px** maximum. The same route also showed smaller separations on Codex and Dan. Their silhouettes differ, so the Wanderer is the clearest test.

[The side renderer][swing] ends the line at `hero.z + hero.h`.
That point follows the collision body while the animated torso swings and rotates.
[The yard][yardrope] already connects its rope to a hand.
Use the visible grip for the side line, or solve the hands to the pendulum endpoint if a fixed apparent length matters.
Leave the swing physics alone.
Check both reversals, first catch and release.
During a settled grip the line should meet a fist within about two pixels.

### 2. The sail rises away from the glider's hands

> **Fixed in [#516](https://github.com/michaelcrosato/my-3d2dge/pull/516).** A line from each fist to that side of the canopy, 0 px off in the four views at half, his own and double size, from the first
> frame. The drop of his hands on the updraft was the engine fault of finding 1.

**See `sail.png`, especially frames 6–9.** In Top-down, run south from `glide`, jump near the edge, open the sail and cross the fan. As the body tucks on the updraft, both arms drop while the two lines stay high. The lower point of the lines is visibly suspended above the character.

[The sail][sail] uses one fixed point 30 units above the feet. The hands settled near 27.9 units high in descent and fell to about 21.6 on the rise. In Top-down the mean distance from the closer hand to the lines grew from **7.6 px** during descent to **14.9 px** in the updraft. I sampled steps 18–34 after opening and the rising steps from 65–119. The gap was also visible in the other three views.

Draw a short bar between the two visible grips, with a line to each end, or attach each line directly to its hand. Ease the grips into place as the sail opens. Check the lift, the descent and the transition between them at half, normal and double size. Include the first few frames, when the canopy appears before the arms are up.

### 3. The trailing foot cuts through the vault block

> **Fixed in [#517](https://github.com/michaelcrosato/my-3d2dge/pull/517).** With the frame's switch on a vault plants the free hand on the wall's top and swings the
> legs round the side of it and through ahead: no foot, knee or shin goes into the yard's block at half, his own or double size, and 0.8 units at worst into the
> street's low wall. The body's way, its time and its exit speed (85 and 125) are the same step by step.

**See `vault.png`, frames 2–5.** Run north from `vault` and jump when the body first passes `y = 304`. The run resumes cleanly, but the rear boot disappears into the far edge as the body comes down. A side view of the same move also reads more like a tuck jump than a supported vault.

At simulation step 56 after the jump press, counting from zero, the left foot was at **(405.96, 272.12, 9.25)** during `land` in Top-down.
The block spans `272 ≤ y < 288` and its top is at 16.
That puts the joint **6.75 units below the top** while still inside the block.
I repeated the jump at a run and a sprint, pressing as the body crossed `y = 304`, `300` or `296`.
The worst penetration in each trial was between 5.2 and 6.75 units.
None of the six trials registered a hand target in `rig.contacts`.

Keep the existing exit speed.
Tuck or advance the trailing leg until it clears the far edge.
A brief free-hand plant on the near edge would make the move easier to distinguish from a jump.
Check actual terrain height under each transformed foot throughout [the vault action][vault], including the [street's low cover][cover].
The current [Bones calculation][bones] skips `B.action` and [the walking ground helper][ground] discards large height differences.
Bones reported **0.0 under** in the measured vault.
A separate check for solid intersections would catch it.

## Playback and comparison

### 4. Fifteen action previews advance without showing the selected move

> **Fixed in [#518](https://github.com/michaelcrosato/my-3d2dge/pull/518).** Nineteen of the bench's entries showed nothing by then. The work of his hands now has a thing of the engine's under it, conjured before him
> at his size and gone after; an aim is the real one, drawn and let fly; `steer` is the stick pushed one way and the other; `sheathe` goes through the slots. Six
> entries that need a place say which. The check wants a joint moved or the notice, not progress.

**See `crank.png`.** At `gestures`, choose `opCrank` and play it. The label goes from REACH to TURN while the arms stay idle. At `handwork`, holding Use at the actual crank produces a visible reach and circular motion.

I tried all 81 bench entries and compared playback with a matched idle run. For the following 15, a second 281-step comparison found **no change above 10⁻¹² in any `rig.J` component**. Head orientation can still vary. The action is accepted and its clock runs.

- The twelve fixture actions are `opPress`, `opFlip`, `opPull`, `opTurn`, `opCrank`, `opKey`, `opRattle`, `opStamp`, `opPush`, `opDraw`, `opSlide` and `opLift`.
- `aimBow`, `aimThrow` and `steer` also need motion or aim values. All three were still active after 281 steps.

Separately, `sheathe` with the default sword ready returned an action that disappeared by the first simulation step. [The slot logic][blade] cancels the request because the selected slot still wants a drawn sword.

[The bench][bench] checks prerequisites for body moves such as `vault`.
It calls `mover.play` directly for the fifteen entries above.
Give these previews a working target or representative state.
Where that is impractical, use the existing notice to name the station and input.
Route sheathing through the slot logic.
Test for a visible pose, a changed prop or an explicit prerequisite.
Checking progress alone misses all fifteen cases.

### 5. A sword swing survives a reset or a round trip through Game

> **Fixed in [#518](https://github.com/michaelcrosato/my-3d2dge/pull/518).** Y, G and N still his hands: the cut and what was chained onto it, the spin's winding up, its ring and its light. What he has ready stays
> his. Checked in the wind-up, the strike, the recovery and the coil, by both keys: no blow, no step and no speed for a second after.

**See `reset.png`.** At `gestures`, tap J for about 33 ms and immediately press G. After 1.25 seconds in Game, press G again with no attack input. The old wind-up resumes, strikes and steps forward. Pressing Y during the same wind-up also leaves the attack running. The fresh body moved from `y = 464` to `466.23` without another key.

[Station reset][reset] and [version changes][version] replace the mover and clear several actions, but the yard's combo object persists.
Game bypasses its update, so [the active beat][attack] waits until New resumes.
Cancel the combo, any queued strike and residual spin effects when replacing the body.
Keep the selected slot.
Test both shortcuts in wind-up, strike and recovery.
After a standing reset, there should be no attack layer, lunge or hit until the next press.

## Camera, props and timing

### 6. Turning Top-down sideways puts the zip line at the rider's belt

> **Fixed in [#519](https://github.com/michaelcrosato/my-3d2dge/pull/519).** The cable is drawn as tall as the figures over the way from its one foot to its other, and so is its rider: 0.1 px from the middle of his fists
> at 0 degrees, 4.3 at 45 and 5.6 at 90 either way, with a strap from it to each. The posts and the tower stand where they stood.

**See `zip.png`.** Jump south from the tower onto the cable and turn the Top-down camera 90°. The hands stay overhead while the line crosses the waist. The [earlier handoff][deferred] acknowledged this compromise because the default angle hides it. Rotation makes it conspicuous.

In 70 frames mid-ride, the nearer hand averaged **3.6 px** from the cable at 0°, **16.7 px** at 45° and **27.6 px** at 90°.
[The line][rail] uses world height.
[The rider][hold] gets the height correction for bars and ledges but skips it on a sliding rail.
Keep both posts anchored and ease the rider down from the local cable height using [the existing hold offset][drawz].
Check both directions of rotation and the handoff to free fall.
The cable should stay between the hands without moving the tower.

### 7. The fishing float leaves the line during a cast

> **Fixed in [#519](https://github.com/michaelcrosato/my-3d2dge/pull/519).** One place a view for the float and for the end of its line: 0.7 px apart at worst, thrown short, far, and wound back with a fish. It leaves the
> rod at his scale and lands at the world's. The yard draws the line, which a long cast ran out of his figure's picture.

**See `float.png`, frames 1–6.** Cast at full power from the west bank in Top-down. The red float travels below the end of the line. They meet as the float reaches the water, then separate again when pulled back.

[The rod and line][rod] draw in the character's projection. [The airborne float][float] uses the world's projection. Comparing the two projected endpoints gave a maximum separation of **53.2 px outbound**, **38.8 px returning** and **0.33 px on the water** in the sampled cast. Isometric and Brawler agreed to rounding precision.

Compute one screen endpoint per view and use it for both the line and the float. Keep water rings at the point of impact. Compare the endpoints during a short cast, a full cast and a retrieval with a fish. A check at rest alone misses this.

### 8. The near side of the boat covers a player still on shore

> **Fixed in [#519](https://github.com/michaelcrosato/my-3d2dge/pull/519).** He counts as aboard once his middle is in over the boat's side, getting in and getting out, in the four views. Seated, the order is as it was.

**See `boat.png`, frames 1–5.** Approach the south shore in Three-quarter and press E. The near hull suddenly passes in front of the Wanderer's head while his boots are still on sand. Brawler cuts across his chest. The pose looks correct once seated.

On the first displayed frame after boarding began, the hero had moved only **0.19 world units** toward the boat.
[The shared draw order][order] already treated him as aboard, placing [the near hull and oar][parts] in front.
Use his actual position relative to the near rim during entry and exit.
Keep the existing seated order for rowing.
Test from shore, halfway across the rim and seated, including the reciprocal dismount.

### 9. The Wanderer lifts the bow to his mouth to eat or drink

> **Fixed in [#520](https://github.com/michaelcrosato/my-3d2dge/pull/520).** The bow is out of that hand while work has it or puts it on something, and back within a third of a second, done or broken off. A gesture leaves
> it there. He drinks from a flask and eats an apple, which the yard draws.

**See `drink.png`, frames 2–7.** At `gestures`, press 2, then play `drink` or `eat` from the bench. The bow follows the left hand across the face. With `pgLamp`, the same hand displays both a lantern and a bow.

[The bow visibility check][bow] handles reading, examining and riding, but leaves `bow.out = 1` through the swig, bite and lamp hold.
[Weapon drawing][weapon] then attaches the bow to the occupied hand.
Stow it temporarily while an action owns that hand and restore it on completion or cancellation.
Keep it for compatible moves such as the right-arm wave.
A small flask and a bite of food drawn by the playground would also distinguish the two new actions at native size.
Their different head tilts already work.

## Start As and body size

### 10. Shots launch from the wrong height at every non-default size

> **Fixed in [#520](https://github.com/michaelcrosato/my-3d2dge/pull/520).** A shot starts at `rig.hand()`: 0.0 units off at the four sizes, from either hand, standing and walking, and all sixteen hit their mark.

**See `ball.png`, frames 1–2.** At `aim`, choose double size, take a ball from the basket, face the middle target and release a full throw. The ball moves from the raised hand to the lower back before flying forward. Half size puts it above the hand. The bow has the same error.

I measured the distance in world units from `rig.hand()` just before release to the new projectile before its first flight step. The table shows a stationary throw or shot at full draw from `(1048, 770, 12)` facing north. The same pattern held while walking and in all four views.

| Size | Left hand to arrow | Right hand to ball |
| --- | ---: | ---: |
| Half | 11.70 | 12.38 |
| Normal | 0.00 | 0.00 |
| One and a half | 10.33 | 12.52 |
| Double | 19.55 | 24.69 |

[`arrowLoose`][shot] rotates a raw local joint and adds the body position without applying the size.
[The release's hand API][handapi] already supplies a camera-independent world point in a game step.
Use the appropriate side and account for [the update order][step], since the release currently precedes the new pose.
Keep the existing aim and arc.
Extend [the range test][rangetest] to check the origin as well as the hit.
A successful bullseye can conceal a bad launch.

### 11. A successful lantern handoff moves larger heroes out of return range

> **Fixed in [#520](https://github.com/michaelcrosato/my-3d2dge/pull/520).** The two stand apart by both their arms, each at its owner's size, and the range that offers it back goes with that. It crosses as the hands
> touch, both ways, at the four sizes.

**See `give.png`.** At `carry`, give the lantern to the villager from 19 units west, then press E again without walking. The second prompt is **Talk** at 1.5× and 2×. [The station][words] promises that E takes the lantern back.

[The approach][approach] eases the pair toward [a gap based entirely on the hero's arm length][handoff]. The villager stays normal-sized. The resulting distances were **13.34**, **20.01** and **26.68** units at 1×, 1.5× and 2×. [The return prompt][prompt] requires strictly less than 20. The double-size strip shows the lantern crossing the gap while the hands remain apart.

Choose a shared meeting point from both reaches and keep the final stance within the same range used to offer the return. Transfer at contact. Check giving, receiving and interrupting the handoff at all four sizes. Preserve the rule that walking away leaves the lantern with the villager.

## Further improvements worth making

- **Protect the animation from its own labels.**
  **Fixed in [#521](https://github.com/michaelcrosato/my-3d2dge/pull/521)**: the move's word and the place's name each take the first place on the screen that is clear of him and his sail, and the name goes as a move is named.
  Start immediately at `glide` in Isometric or Brawler.
  The opening title and GLIDING overlap the canopy, then RISING ON THE UPDRAFT crosses the hands and head even after the title fades.
  [The feed and title][hud] occupy fixed screen bands.
  Let the move word yield to the projected hero and held prop, or put it above the controls when the character is high.
  Check a fresh load, a later run and the four-view sheet.
- **Align the horse's saddle and rider.**
  **Fixed in [#519](https://github.com/michaelcrosato/my-3d2dge/pull/519)**: his hips and legs go by the pose of the horse that is drawn, 0.00 units off at every gait, and his chest and head go smoothly, as they did.
  At `horse`, trot east in Brawler and advance one frame at a time.
  [The horse mesh][horse] samples eight poses per cycle, while [the seat][ride] follows continuous phase.
  Over 24 display frames per gait the seat target and rendered saddle height differed by up to 0.33 units walking, 1.20 trotting and 1.32 galloping.
  Sample the displayed saddle and the rider's support from the same phase.
  Preserve the softer head motion and check hoof contacts before increasing the pose count.
- **Let the traveller finish standing before announcing it.**
  **Fixed in [#521](https://github.com/michaelcrosato/my-3d2dge/pull/521)**: it is said as he is on his feet, beside the wave. The bar and the time are as they were.
  At `kneel`, ON HIS FEET AGAIN appears while the traveller is flat on his back. [Work completion][work] starts the get-up and announces its result together. Trigger that message when [the get-up finishes][stand], beside the wave. Keep the progress bar and completion time unchanged.

## What to preserve

The transition from horizontal swimming to upright treading at `dive` reads clearly, with a distinct kick below the surface and a smooth return to a stroke.
The raised elbow and backward tilt of `drink` distinguish it from the lowered head and chew of `eat` when the hand is free.
On the circuit all three heroes finished, and the sprinting vault exited at 125 units per second.
Fixing contacts should preserve that momentum.

## Coverage and limits

- All **711 checks** passed across the five [playground test groups][groups]. All **85 movement suites** passed across six partitions of `tools/moves-test.mjs`.
- I reviewed seeded Chromium filmstrips from the four yard views and the side course, including all eight named side stations. I compared movement, attacks and dodges for Wanderer, Codex and Dan in New and Game. Most detailed joint and prop checks use the Wanderer, the playground's human rig.
- I used 60 Hz captures with seed 1 and separate 120 Hz simulation probes for individual steps. Some probes repositioned the hero through the page’s test interface to repeat an approach. I reran all eleven replay commands in a second archive and compared the PNGs byte for byte. Every pair matched.
- Coverage is sampled. The test groups include simulated touch and controller input. I did not test physical devices, the hosted 52in1 build or the later Everyday additions. I treated hero-specific abilities as intentional and did not assess balance.

## Replay the evidence

These captures run on the archived build with the repository's Playwright installation. Run the block from the repository root with the dependencies and Chromium already installed. It prints a temporary directory for the PNGs and leaves the checkout untouched. The setup steps place the hero or choose a bench entry. The game's own inputs then drive the moves.

<details>
<summary>Generate the eleven filmstrips with Bash</summary>

```bash
(
  set -eu
  work=$(mktemp -d)
  printf 'Playground strips in %s\n' "$work"
  git archive 577c5cd77899519fb4c020b620ea307c804f8422 | tar -x -C "$work"
  ln -s "$PWD/node_modules" "$work/node_modules"
  cd "$work"

  capture_playground_strip() {
    name=$1
    route=$2
    steps=$3
    shift 3
    node tools/filmstrip.mjs "examples/emberdeep.html$route" --seed 1 --scale 1 \
      --out "$name.png" --steps "$steps" "$@"
  }
  yard='#playground/yard/wanderer/new'
  top="?view=topdown$yard"

  capture_playground_strip rope '#playground/side/wanderer' \
    'wait:2500 | eval:Object.assign(__ed.PG.onSide.hero,{x:1750,z:64,vx:0,vz:0}) | wait:500 | down:KeyD | wait:100 | down:Space | down:KeyW | wait:800 | rec:12:6' \
    --crop 124,35,176,160 --cols 4

  capture_playground_strip zip "$top/roof" \
    'wait:2300 | eval:__ed.PG.inYard.mover.place(488,92,100) | wait:400 | down:Space | down:KeyS | wait:450 | up:KeyS | eval:__ed.game.rotateView(90) | wait:300 | rec:8:10' \
    --crop 112,22,202,163 --cols 4

  capture_playground_strip sail "$top/glide" \
    'wait:3000 down:KeyS wait:717 press:Space wait:67 press:Space rec:10:7' \
    --crop 139,32,150,127 --cols 5

  capture_playground_strip float "$top/dive" \
    'wait:2500 | eval:Object.assign(__ed.PG.inYard.mover,{x:26,y:174,facing:-Math.PI/2}) | wait:500 | press:KeyE | wait:800 | down:ShiftLeft | wait:750 | up:ShiftLeft | wait:150 | rec:12:4' \
    --crop 0,35,235,165 --cols 4

  capture_playground_strip boat "?view=threequarter$yard/boat" \
    'wait:2500 | eval:__ed.PG.inYard.mover.place(1240,780,0) | wait:400 | rec:12:2 | wait:50 | press:KeyE' \
    --crop 142,80,145,138 --cols 4

  capture_playground_strip ball "?view=brawler$yard/aim" \
    'wait:2500 | eval:__ed.PG.startAs("size",3) | eval:window.b=__ed.PG.ground("range").basket | eval:Object.assign(__ed.PG.inYard.mover,{x:b.x-12,y:b.y-5,z:12,facing:0.4}) | wait:400 | press:KeyE | wait:700 | eval:Object.assign(__ed.PG.inYard.mover,{x:1048,y:770,z:12,facing:-Math.PI/2}) | wait:600 | down:KeyJ | wait:1300 | rec:8:1 | wait:33 | up:KeyJ' \
    --crop 140,24,148,158 --cols 4

  capture_playground_strip vault "$top/vault" \
    'wait:2500 down:KeyW wait:333 down:Space wait:383 rec:12:1' \
    --crop 150,28,128,142 --cols 6

  capture_playground_strip drink "?view=brawler$yard/gestures" \
    'wait:2500 | press:Digit2 | wait:700 | eval:__ed.PG.act("drink") | rec:8:7 | press:Quote' \
    --crop 156,49,115,105 --cols 4

  capture_playground_strip crank "$yard/gestures" \
    'wait:2500 | eval:__ed.PG.act("opCrank") | press:Quote | rec:4:14' \
    --cols 2

  capture_playground_strip reset "$yard/gestures" \
    'wait:2500 down:KeyJ wait:33 up:KeyJ down:KeyG wait:50 up:KeyG wait:1250 rec:12:2 wait:33 press:KeyG' \
    --crop 145,59,135,125 --cols 4

  capture_playground_strip give "$top/carry" \
    'wait:2500 | eval:__ed.PG.startAs("size",3) | wait:300 | down:KeyW | wait:167 | press:KeyE | up:KeyW | wait:650 | eval:Object.assign(__ed.PG.inYard.mover,{x:421,y:184,z:0,vx:0,vy:0,facing:0}) | wait:350 | rec:6:14 | wait:33 | press:KeyE' \
    --cols 2
)
```

</details>

[release]: https://github.com/michaelcrosato/my-3d2dge/commit/d9022a12cf233a377446639cc9e558237462f25e
[build]: https://github.com/michaelcrosato/my-3d2dge/commit/577c5cd77899519fb4c020b620ea307c804f8422
[swing]: https://github.com/michaelcrosato/my-3d2dge/blob/577c5cd77899519fb4c020b620ea307c804f8422/src/emberdeep/93-playground.js#L1361-L1364
[yardrope]: https://github.com/michaelcrosato/my-3d2dge/blob/577c5cd77899519fb4c020b620ea307c804f8422/src/emberdeep/93-playground.js#L3412-L3415
[sail]: https://github.com/michaelcrosato/my-3d2dge/blob/577c5cd77899519fb4c020b620ea307c804f8422/src/emberdeep/93-playground.js#L3366-L3371
[bones]: https://github.com/michaelcrosato/my-3d2dge/blob/577c5cd77899519fb4c020b620ea307c804f8422/src/emberdeep/93-playground.js#L640-L647
[ground]: https://github.com/michaelcrosato/my-3d2dge/blob/577c5cd77899519fb4c020b620ea307c804f8422/src/emberdeep/93-playground.js#L2620
[blade]: https://github.com/michaelcrosato/my-3d2dge/blob/577c5cd77899519fb4c020b620ea307c804f8422/src/emberdeep/93-playground.js#L703-L725
[bench]: https://github.com/michaelcrosato/my-3d2dge/blob/577c5cd77899519fb4c020b620ea307c804f8422/src/emberdeep/93-playground.js#L534-L569
[reset]: https://github.com/michaelcrosato/my-3d2dge/blob/577c5cd77899519fb4c020b620ea307c804f8422/src/emberdeep/93-playground.js#L2793-L2813
[version]: https://github.com/michaelcrosato/my-3d2dge/blob/577c5cd77899519fb4c020b620ea307c804f8422/src/emberdeep/93-playground.js#L834-L848
[attack]: https://github.com/michaelcrosato/my-3d2dge/blob/577c5cd77899519fb4c020b620ea307c804f8422/src/emberdeep/93-playground.js#L3222-L3228
[rail]: https://github.com/michaelcrosato/my-3d2dge/blob/577c5cd77899519fb4c020b620ea307c804f8422/src/emberdeep/93-playground.js#L3444-L3456
[hold]: https://github.com/michaelcrosato/my-3d2dge/blob/577c5cd77899519fb4c020b620ea307c804f8422/src/emberdeep/93-playground.js#L3266-L3275
[rod]: https://github.com/michaelcrosato/my-3d2dge/blob/577c5cd77899519fb4c020b620ea307c804f8422/src/emberdeep/93-playground.js#L163-L168
[float]: https://github.com/michaelcrosato/my-3d2dge/blob/577c5cd77899519fb4c020b620ea307c804f8422/src/emberdeep/93-playground.js#L3340-L3349
[order]: https://github.com/michaelcrosato/my-3d2dge/blob/577c5cd77899519fb4c020b620ea307c804f8422/src/emberdeep/93-playground.js#L2470-L2475
[parts]: https://github.com/michaelcrosato/my-3d2dge/blob/577c5cd77899519fb4c020b620ea307c804f8422/src/emberdeep/93-playground.js#L2539-L2548
[bow]: https://github.com/michaelcrosato/my-3d2dge/blob/577c5cd77899519fb4c020b620ea307c804f8422/src/emberdeep/93-playground.js#L2721-L2730
[weapon]: https://github.com/michaelcrosato/my-3d2dge/blob/577c5cd77899519fb4c020b620ea307c804f8422/src/emberdeep/93-playground.js#L169-L179
[shot]: https://github.com/michaelcrosato/my-3d2dge/blob/577c5cd77899519fb4c020b620ea307c804f8422/src/emberdeep/93-playground.js#L2731-L2736
[step]: https://github.com/michaelcrosato/my-3d2dge/blob/577c5cd77899519fb4c020b620ea307c804f8422/src/emberdeep/93-playground.js#L3168-L3172
[approach]: https://github.com/michaelcrosato/my-3d2dge/blob/577c5cd77899519fb4c020b620ea307c804f8422/src/emberdeep/93-playground.js#L2739-L2745
[handoff]: https://github.com/michaelcrosato/my-3d2dge/blob/577c5cd77899519fb4c020b620ea307c804f8422/src/emberdeep/93-playground.js#L1650-L1675
[prompt]: https://github.com/michaelcrosato/my-3d2dge/blob/577c5cd77899519fb4c020b620ea307c804f8422/src/emberdeep/93-playground.js#L1021-L1027
[hud]: https://github.com/michaelcrosato/my-3d2dge/blob/577c5cd77899519fb4c020b620ea307c804f8422/src/emberdeep/93-playground.js#L1106-L1121
[horse]: https://github.com/michaelcrosato/my-3d2dge/blob/577c5cd77899519fb4c020b620ea307c804f8422/src/emberdeep/93-playground.js#L2374-L2392
[ride]: https://github.com/michaelcrosato/my-3d2dge/blob/577c5cd77899519fb4c020b620ea307c804f8422/src/emberdeep/93-playground.js#L2448-L2453
[work]: https://github.com/michaelcrosato/my-3d2dge/blob/577c5cd77899519fb4c020b620ea307c804f8422/src/emberdeep/93-playground.js#L1896-L1902
[stand]: https://github.com/michaelcrosato/my-3d2dge/blob/577c5cd77899519fb4c020b620ea307c804f8422/src/emberdeep/93-playground.js#L1978-L1980
[vault]: https://github.com/michaelcrosato/my-3d2dge/blob/577c5cd77899519fb4c020b620ea307c804f8422/engine/my-3d2dge.js#L11059-L11070
[cover]: https://github.com/michaelcrosato/my-3d2dge/blob/577c5cd77899519fb4c020b620ea307c804f8422/engine/my-3d2dge.js#L15411-L15433
[deferred]: https://github.com/michaelcrosato/my-3d2dge/blob/577c5cd77899519fb4c020b620ea307c804f8422/docs/HANDOFF-MOVES.md#L437-L445
[drawz]: https://github.com/michaelcrosato/my-3d2dge/blob/577c5cd77899519fb4c020b620ea307c804f8422/src/emberdeep/24-moves.js#L822-L826
[handapi]: https://github.com/michaelcrosato/my-3d2dge/blob/577c5cd77899519fb4c020b620ea307c804f8422/API-INDEX.md#L696
[rangetest]: https://github.com/michaelcrosato/my-3d2dge/blob/577c5cd77899519fb4c020b620ea307c804f8422/tools/ed-playground-test.mjs#L2653-L2676
[words]: https://github.com/michaelcrosato/my-3d2dge/blob/577c5cd77899519fb4c020b620ea307c804f8422/src/emberdeep/93-playground.lines.json#L594-L597
[groups]: https://github.com/michaelcrosato/my-3d2dge/blob/577c5cd77899519fb4c020b620ea307c804f8422/tools/test-run.mjs#L56-L57
