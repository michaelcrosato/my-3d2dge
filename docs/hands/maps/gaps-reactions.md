# What the playground's hero still does not show: reactions, states and joins; the side view; two bodies

Read against `main` at `2721bfae` (v0.185.0). Nothing in the repository was changed, built or served.
"Engine" below is `engine/my-3d2dge.js`; "yard" is `src/emberdeep/93-playground.js`.

## 0. How this was checked

- **Read**: the card, the headers and the code of 11, 11c to 11p, 16b to 16i, 17b, 17c, 17g, 17h, 17s, 17y, 19c to 19j, 19n, 19u, 19v; the two handoffs;
  the yard's stations and words; Emberdeep's elements, statuses, hero, foes, party and clips.
- **Run**: the engine headless, with the yard's own body (its switches copied from yard:3299) and the side course's (yard:1361), on small maps: each move
  played to its end and timed.
- **Seen**: the figure drawn by the engine's own `draw` on `tools/soft-canvas.mjs` into scratch, at the yard's scale (34 px tall in iso at zoom 1; Emberdeep
  plays at 1.25). For each gap that claims "it reads" I drew a **prototype** of the pose and looked at it. So "reads" below is a look, not an opinion.
- **Files**, all in `reactions/`: `h.mjs` (the harness), `joins1.mjs`, `joins2.mjs` (the times),
  `beam2.mjs`, `cling.mjs`, `takedown.mjs`, `side.mjs` (the defects), `proto.mjs` and `proto3.mjs` to `proto7.mjs`, `launched.mjs` (the prototypes, in the
  row-of-numbers format of section 11p, so the rows can be lifted). The pictures are the `.png` beside them, named at each gap.

## 1. The finding, in short

1. **The body has no "being acted upon".** What the hero does by himself is very complete. What is done to him is thin: a flinch, a stagger, a fall on his back,
   a hop off coals, fire, a slip, a bonk. Searched for, poison, sick, shiver, afraid, fear, choke, cough, petrify, asleep and drown are on no line of the engine; shock, dizzy, dazed
   and revive are in comments alone (a ring of particles, a game's example, a stun, what kneeling is for). The words for a status are two: `burning` (engine:7374, rule in 19e) and `limp` (17q).
2. **He falls one way, dies one way and gets up one way.** `_lie()` (engine:5751) tips the finished skeleton backward about its feet, whatever hit him; death
   is the same tip after a buckle (engine:5369); the get-up is that tip played backward, so he rises like a plank, his seat off the floor and no hand down.
   This one function is behind the four weakest pictures I found.
3. **Joins no longer leap** (11d carries every change over .08 s, and the repo tests it), but .08 s is all there is between lying on his belly and standing.
   Four small defects came out of the joins (section 2): they are mends, not moves.
4. **The side view lacks rules, not pictures.** I drew 14 of the ground body's poses in the side view (roll, hip slide, push, pull, guard, glide, wall climb,
   kneeling to work, wind, fire, stumble, hot foot, bonk): all are there and read. What is missing is code in `E.Platformer`.
5. **Most of the statuses read very well at 34 pixels**, better than many moves already built, because a status changes the whole silhouette and lasts.
   Three do not (a hug, sadness, hunger) and are left out.
6. **For Emberdeep this is the richest seam.** Its foes are stunned, frozen, shocked, poisoned, frightened and launched all the time, and for none of it has
   the figure a pose of its own: a stunned foe stands and breathes (`30-monsters-core.js:326-355`), a frightened one runs as it always runs (328), human-figure foes die by one pose (387; the Cinder King has a death of his own, the bloater bursts),
   a launched one lands on its feet (317).

## 2. Mend first: four defects the joins turned up

| | What happens | Where | Seen |
|---|---|---|---|
| D1 | **A hit taken low stands him up.** On hands and knees or in a crouch, a flinch or a stagger draws him at full height, then he drops down again. Under a beam 16 high the crown of his head goes to 27.2 (flinch) and 29.5 (stagger), through the wood; crouched under a beam 22 high, 26.5. The rule is right all along (the body's own `h` stays 12 to 16): only the figure is wrong. The get-up under a low beam does the same (27.6). | `_knRig()` says `{ hurt: true, expr: 'wince' }` and no stance (engine:13386, used at 12891); `getUp`'s last beat says no stance either (12070) | `j-hits.png`; `node beam2.mjs` |
| D2 | **The side body flinches as it leaps off a wall it clings to.** The leap sets `stun = .12` (engine:10824) and the rig's state says `hurt: this.stun > 0` (10570): 15 steps of `hurt`. The wall jump beside it does not (10905 and 11038 make it a `reach`). Seen at the side course's `cling` station. | engine:10824, 10570 | `j-cling.png`; `node cling.mjs` |
| D3 | **The takedown's victim falls backward through the man who stabbed him from behind.** The attacker ends at x 192, the victim stands at 200 facing away, and lying his head is at 185.5. Emberdeep's executions use this action. | `takedown` (engine:12075) says `down`, and `_lie` only tips backward (5751) | `takedown.png` |
| D4 | **Thrown forward, he lands on his back.** With `hitSides` a blow from behind throws him the way he faces (19g), and he still goes down face up, feet first. | `_knRig` `down: 1` (13386), `_lie` (5751) | `knock-behind.png` |

D3 and D4 go with gap 2; D1 is gap 22; D2 is one line, or gap 34.

## 3. The list

Score: how much the playground lacks without it. Size: S one entry and a station, M a rule with it, L a system.

| # | Gap | Score | Size | | # | Gap | Score | Size |
|---|---|---|---|---|---|---|---|---|
| 1 | Getting up off the ground | 9 | M | | 20 | Appearing and vanishing | 6 | S |
| 2 | Thrown down the way the blow sends him | 8 | S | | 21 | A fall that hurts | 6 | S |
| 3 | Dying by what killed him | 8 | M | | 22 | Hit where he is: low, kneeling, under a beam | 6 | S |
| 4 | Launched, tumbling through the air | 8 | S | | 23 | Held up in the air | 6 | S |
| 5 | Frozen solid, or turned to stone, and out of it | 8 | M | | 24 | Coughing in smoke | 6 | S |
| 6 | Held fast: a web, a mire, a snare | 8 | M | | 25 | Shivering | 6 | S |
| 7 | Shocked | 8 | S | | 26 | Shaking off water | 6 | S |
| 8 | Reeling | 8 | S | | 27 | Put to sleep | 6 | M |
| 9 | Side view: roll, backstep, crouch slide | 8 | M | | 28 | Down but not out | 6 | M |
| 10 | Side view: hands on the world (F1) | 8 | L | | 29 | A leg up | 6 | M |
| 11 | Carried by another | 8 | M | | 30 | Side view: climbs walls, lowers himself | 6 | M |
| 12 | Slammed into a wall | 7 | S | | 31 | Side view: guard and parry | 6 | M |
| 13 | Cowering, and running in panic | 7 | S | | 32 | Side view: glide and zip line | 6 | M |
| 14 | Hands over the ears | 7 | S | | 33 | Blinded, feeling his way | 5 | S |
| 15 | Sick, doubled over | 7 | S | | 34 | A push off every hold | 5 | S |
| 16 | Helped to his feet, hauled over a lip | 7 | M | | 35 | Side view: wind, fire, stumble, hard landing | 5 | M |
| 17 | Out of breath under water | 7 | M | | 36 | Locked blade to blade; a tug of war | 5 | M |
| 18 | Side view: pushes and pulls a block | 7 | M | | 37 | The glide's own body | 5 | S |
| 19 | A skin for the whole figure: ice, stone, gold, soot | 7 | S | | 38 | Rain and heat | 4 | S |
| | | | | | 39 | The sleepwalker's walk | 4 | S |

**One rule under eleven of them.** 5, 6, 7, 8, 13, 14, 15, 23, 25, 27 and 33 are the same thing to a body: a word with a time, that takes some of the control away
and is shown. Built one by one they are eleven switches. Built as one table they are one M and then ten S:

- a table in the engine's way, `E.AILMENTS.shocked = { pace: 0, turn: 0, hands: false, ends: 'time' }`: the share of his pace he keeps, whether he may turn, jump, strike,
  what ends it (time, a press struggled so many times, a hit), and what he holds (drops it or not);
- one call for both bodies, `hero.ail('shocked', { time: .6, from })`, `hero.ails('shocked')` answering the seconds left, `hero.ail('shocked', null)` ending it; `burning` and `limp` stay as they are;
- the figure's side is only the word in the rig's state and an entry of `E.ACTIONS` that answers it (`word`, section 11c), as `burning` is. The figure walks the
  state's own keys (engine:6935, `for (const k in s)`), so a word costs nothing until it is said. A foe with no `E.Mover` (Emberdeep's) says the word itself.
- A word whose pose has the feet (frozen, held up, asleep, slammed) must go into `FEET_OFF` (engine:7739), and every new key wants its row in `tools/figure-states.mjs`.

---

## 4. The gaps

### 1. Getting up off the ground (M, 9)

**Now.** One action, `getUp` (engine:12064-12073): beats lie, sit, kneel, stand. Its "sit" is `st.down = 1 - .55 * ease.inOut(u)`: the lying board tipped to 45 degrees about the feet,
the seat in the air, the arms at the sides. See `getup.png`: from the side he is raised like a plank. The yard hides it: on the Wanderer it plays captured
clips over it (`Death_B`, `LayToIdle`: yard:3699-3701). Everyone else shows the plank: the traveller he tends (yard:2028), the sparring partner (2278), the sentry
taken down (3288), the side course, Emberdeep's hero in every knockdown (`20-hero.js:142`) and every raised friend (`86-party.js:43`).

Out of every other low place there is nothing at all, only the blend. Timed with the frame's switch on, from the word's end to upright:

| He was | Upright after | How he looks between |
|---|---|---|
| flat on his front (a dive's slide, stick let go; engine:11128, 13037) | .07 s | tipped up like a board, arms still spread (`belly-stop.png`) |
| the same, stick held (`riseRunning`) | .08 s | the same, running |
| on hands and knees, crouch let go | .09 s | the knees still on the floor under a standing trunk (`crawl-up.png`) |
| after a ground pound | .10 s | |
| on a hip, or on his seat at a hill's foot | .13 s | |
| swimming, onto a level shore | .15 s | `ashore.png` |
| on his seat after a slip on ice (`slipped = 0`, engine:14878) | about .2 s | lifted off his seat (`slip-up.png`) |
| sat down, left alone (fidget), then the stick | .42 s | running at 84 a second before he is off the floor (`sit-run.png`) |
| dozing | .42 s | no start, no hand: raised like a lift (`doze-wake.png`) |

**The body.** One set of rises, by how he lies, each slow or quick:
- *from his back* (.9 s): the shoulders come up with the knees; a hand goes behind him; he sits; over onto one knee with a hand ahead; up.
- *from his front* (.72 s): the hands under the shoulders, the chest pressed up, the knees drawn in, a foot ahead, up. Its last half is the rise off hands and knees.
- *from his seat*: the back's last half.
- *quick* (.25 to .3 s, the stick held): the same keys, and he is already going: laid over the run, never a stop. Control must not wait for a picture (19r's rule).
- to one side with a roll, on the roll button, where the game wants it.

**Reads:** yes, at once: `j-rise.png`. The bent knee, the hand on the floor and the head coming up first are four different silhouettes where the plank has one.

**How.** `getUp` keeps its times. A word `rise` (0 to 1, its sign or a name for back or front) said `framed`, as `climbUp` says `overTop` (17b's header: words said with the frame's switch on alone), and an entry
of `E.ACTIONS` with the rows of appendix A. The slide's, the slip's, the crawl's and the fidget's ends start the quick one. The rows hold on the heroic, bulky and skeleton builds with a sword in hand (`j-builds.png`).

**Emberdeep:** every knockdown and every raise at once. And it makes a floored foe possible: today a launched foe lands on its feet (`30-monsters-core.js:317`). Down on its back
for half a second and then up is a window to strike it (the ground slam, an execution), read from its pose.

### 2. Thrown down the way the blow sends him (S, 8)

**Now.** See D3 and D4. `hitFrom` is already told to the figure while he is down (19g), and unused by the fall.

**The body.** Struck from in front: on his back, as now. From behind: the chest thrown out, the arms flung, down on his face and a small bounce. From a side: half round and down on that hip, then the shoulder.
He lies as he fell, and gets up from there (gap 1).

**Reads:** yes (`p-dieFront.png`): face down the hair and the soles show, face up the face and the chest.

**How.** `_lie` stays the fall on his back. Down with `|hitFrom|` over 2.1 radians says `prone` and shows the row PRONE (appendix A) with the same clock (`downW`). `takedown` says it for its victim.

**Emberdeep:** executions fall away from the blade; foes a lunge or a dash passes through go down on their faces. Its hero turns to each blow (`20-hero.js:136`), so for him it stays as it is.

### 3. Dying by what killed him (M, 8)

**Now.** `pose: 'die'` (engine:5369): a flinch, the knees give, he topples backward (`j-die.png`: the same picture whether struck from the front or behind). The clip sets have six deaths, three on Emberdeep's page
(`96-hero-clips.js`), which play on a driven person alone. The yard shows one clip (yard:3477).

**The body.** A table, `E.DEATHS`, picked by name or by `hitFrom`:
- *back* (today's), *front* (gap 2's fall, and he stays);
- *sinks* (worn down): the knees go, he kneels, sways, goes over on his side and curls;
- *stiff* (frozen, stone): held as he was in the middle of his step for half a second, then over like a post, with a small bounce, to shatter if the game says so;
- *burnt*: the arms beat, onto the knees with them still up, down on his face;
- *shocked*: gap 7's star, then every string cut at once: straight down in a heap;
- *blown*: gap 4's flight, and he does not rise;
- *crushed*: flat for a beat, for a boulder or a press (`kick` squashes by .3 at the most: engine:5377).

**Reads:** all of them, and apart from each other: `j-deaths.png`. The stiff one is the best picture in this report.

**Emberdeep:** its human-figure foes (husk, skeleton, knight, bone thrower, cultist, brute, duelist, monk, bulwark, warden and more) go through one line (`30-monsters-core.js:387`); only the Cinder King has a death of his own (`36-bosses.js:1174`), and the bloater bursts (`31-monsters.js:876`). The element of the killing blow is known
there (`e.st`, `hit.el`): frost stiff, storm in a heap, fire burnt, venom sinking, a `kb` over 200 blown. The most seen change of anything here.

### 4. Launched, tumbling through the air (S, 8)

**Now.** Thrown 28 units up by a hit (`up: 200`) he hangs upright in the flinch, one arm out, stiff, all the way up and down (`launch-now.png`): the words are `air` and `hurt`. The same for a person thrown by another (`carry-over.png`: `threw`, `thrown`).

**The body.** `launched` 0 to 1 by his flight: folded back over the blow, the arms and legs trailing; over the top the legs come past the head; down onto his back or his front (gap 2). A long flight goes round once more.

**Reads:** yes (`p-launched.png` in `j-launch.png`): he is level in the air where everything else is upright.

**Why:** brawlers, action games, anything with explosions or a juggle. **Closest:** `flail` (17g: a long fall, upright), `bonk: 'back'`'s THROWN row (engine:7331), which is a third of it and only for a wall met running.

**Emberdeep:** uppercuts, kegs, the leap's landing, launch pads (13) and boss slams all launch foes, who fly as `hurt: ... || m.air` (`30-monsters-core.js:355`). The hero off a pad too.

### 5. Frozen solid, or turned to stone, and out of it (M, 8)

**Now.** No word. A game can hold a figure still by not calling `rig.update`, or by `update(0, ...)`; Emberdeep does (`20-hero.js:348`, `30-monsters-core.js:349`) and draws a shell of ice. Nothing leads in or out: he is simply running again.

**The body.** *Caught*: he stops in the pose he has, mid-stride, breath and blink with it, and slides on by the ground's grip. *Strain*: the last third trembles a pixel, more at each press. *Out*: he bursts from it, arms and legs flung to a star
for three frames, then a shudder (gap 26's shake, half as long). Stone is the same with no tremble: it cracks and he steps out, or he topples (gap 3).

**Reads:** the hold does by itself, because everything else on screen moves (first seven frames of `p-dieStiff.png`); with gap 19's skin nobody can miss it (`p-cast.png`).

**Rule:** no control; a push shoves him along like a block; struggle presses shorten it; a hit may break it.

**Emberdeep:** the hero is frozen .6 s, foes 1.2 (`05-elements.js:29`). A frozen foe pushed over the ice as a block into the next one is the Rime Deep's own rule (`mech.ice.tip`: "the frozen shatter, one into the next") made visible. Presses to break free give the hero something to do in it.

### 6. Held fast: a web, a mire, a snare (M, 8)

**Now.** Nothing. Mud is a grip (17y: `friction: { mud: .6 }`) and shows as slower starts. Emberdeep's web is a number, `speedK * .45` (`50-levels-core.js:308`): the hero runs on the spot of a slower run.

**The body.** The feet stay. He leans out over them toward where the stick points, a long way (55 degrees), one arm reaching, and is drawn back; again with each press. The last one tears free: he stumbles out of it (19d's stumble, there already).
In a mire he also sinks: `wade`'s cut at the surface (section 11), deeper the longer he stands, the arms coming up; out by a rope or a friend (gap 16).

**Reads:** yes, one of the clearest: a body tilted far off feet that do not move (`p-stuck.png`). From above too, for the lean shows in every direction.

**Closest:** `pull` (17m: leant back from a block), `brace` (11e: a small lean).

**Rule:** no steps; he may still turn, strike and use a thing; `hold` counts down by presses or by the stick going round; fire, a cut or a friend frees him at once.

**Emberdeep:** the Webbed Lair (10): the webspinner's shot (`33-beasts.js:537`, today a slow) and the Brood Mother pin him, and one Ember Bolt at his own feet burns him free. A foe knocked into silk hangs there as a target. Cocoons (`BST_cocoon`, 33-beasts.js:1357) with someone alive in them.

### 7. Shocked (S, 8)

**Now.** Nothing. `jolt` (engine:7150) is one nudge of the trunk held .05 s and wants the frame's switch.

**The body.** A rigid star that flickers between two poses twelve times a second, arms flung wide and high, knees locked, head back, for .3 to .8 s; what he holds drops or does not, the game's; then he sags onto a knee, smoking.

**Reads:** the best of the statuses: the arms double his width and the two poses alternate (`p-shocked.png`; with a sword `p-b-heroic-shock.png`).

**Why:** traps, fences, magic, water and wires in any game with an element. **Emberdeep:** the pylons (8), and the Drowned Aqueduct (14), where "a storm hit on anything in the water arcs through the whole pool": the whole pack jerking
together shows the rule. Emberdeep's shock is a mark of 3 seconds, not a stun: a jerk of .2 s as it lands, a twitch each second after.

### 8. Reeling (S, 8)

**Now.** In the yard alone: `pgDizzy`, "a held pose of this page's own" for the sparring partner (yard:2235). The hero cannot be dizzy; no other game has it. `bonk: 'shake'` is .35 s. A clip `Dizzy` is in the largest set, in place only, and not on the page.

**The body.** The trunk goes round over the hips, the head after it, the arms hanging, a foot put out each time round to catch him. Walking, he goes where the stick says and a little to one side and the other, crossing his feet; near a wall he puts a hand on it.

**Reads:** yes: a tall thing swaying against a grid of upright ones (`p-dizzy.png`).

**Rule:** walks only; the stick's way turned by a slow swing of up to 50 degrees; the stick shaken from side to side clears it sooner.

**Emberdeep:** stun, from the quake (15), parries, bashes and the flood of `stun:` in its skills, shows a foe breathing calmly once `stunT` is out (`30-monsters-core.js:326-355`). Reeling says "now": it is the window an execution wants.

### 9. Side view: a roll, a backstep, a crouch slide (M, 8)

**Now.** Run: down at a run (100 a second) and six steps later he creeps at 48, crouched: no slide. With `momentum` down is a long roll, and then the long jump and backflip are gone (yard:1351). There is no `dodge()`; `dash` goes the way he faces and turns him about when the stick is back
(`node side.mjs`). A breakfall's roll exists (16h), so half the code does.

**The body.** *Roll*: a forward somersault through things, .4 s, 45 units, hits missing in its middle. *Backstep*: a hop back facing the same way, .2 s. *Crouch slide*: down and jump, or down at a run: on a hip, feet first, half as tall, under a one-tile gap, up running.

**Reads:** the poses are drawn already and look right from the side (rows 1 to 3 of `sideposes.png`).

**Why:** the slide is Mega Man's, the backstep Castlevania's, the roll every side-scrolling fighter's since Dead Cells. The most missed of all. **How:** `dodge(dir)`, `crouchSlide: true` by the Mover's names (12332, 19l). **Emberdeep:** none.

### 10. Side view: hands on the world: F1 (L, 8)

**Now.** Asked of the two classes, the side body has none of: `play does dodge respawn dive faceTo sheathe unsheathe bump startle lookBack kneelAt workAt leanOn drag sit stand operate canOperate reach rap trip`.
So a side-view hero cannot open a door, pull a lever, sit, kneel, drink as an action of the body, or be startled. `rig.play` draws a gesture on him, but the game is not told.

**What to bring, in this order.** (1) `play`, `does`, `doing`: with those every gesture, the drink, the meal, reading, a give and a take come by themselves. (2) `operate` for a door in the picture's plane, a lever, a button, a chest; and a door in the back wall:
he turns into the picture (drawn already: `side-in.png`), walks in and is gone. (3) `sit`, `kneelAt`. (4) `startle`, `faceTo` (to the reader, for a talk).

**Reads:** yes: from the side a hand on a lever is in profile, clearer than from above. **Judged again:** "when a side-view game needs it" has been the reason to wait; the side course is that place, and it shows none of this. The fixtures keep their state in the thing (the
everyday plan's Decided 2), so it is a port. **Emberdeep:** none.

### 11. Carried by another (M, 8)

**Now.** `take()` lifts "a stunned E.Mover" (17f, and the card), and the one lifted stands upright in the air over the hands, or in front of the bearer's face, in the pose of a jump: his state says `air` and `hurt` and nothing else (engine:12600; `j-two.png`). The bearer is right, the borne is not.

**The body.** Four ways, by the thing's own word as today (`carry`): *in both arms*: lying across them, the head hanging at one side and the shins at the other, an arm trailing, swinging with the step; *over a shoulder*: folded at the hips, the head and arms down the back; *on the back*: arms round the neck,
knees at the sides, awake; *overhead*: level across the two hands. Set down, laid down; thrown, gap 4.

**Reads:** in the arms and on the back very well, over the shoulder well enough (`j-two1.png`).

**How.** The bearer's `rigState` is there (`carryArms`); the borne needs a word (`borne: 'arms' | 'shoulder' | 'back' | 'over'`) from `heldBy`, a quarter turn, and `_cwAt`'s place.

**Why:** rescue and escort (Ico, Resident Evil 4), hostages, a wounded friend, a wrestler's throw. **Emberdeep:** a goal the game does not have: someone alive in the dark (cut from a cocoon, dug from a fall), borne to the waystone in both arms: no strikes, a slow walk, and the dark coming. In a party, a fallen friend carried out of a fight and raised where it is quiet.

### 12. Slammed into a wall (S, 7)

**Now.** Thrown at a wall at 260 a second he stops and stands there flinching (`wall-now.png`). The splat exists for one who runs into it himself (`bonk`, 17s; SPLAT, engine:7330).

**The body.** Flat on it with his back, arms and legs spread, a beat; down it onto his seat, the chin on his chest; then up (gap 1).

**Reads:** yes (`p-slammed.png` in `j-launch.png`): a star, then a heap at the wall's foot. **How:** the step a knocked body has `hitWall` with more than some speed left (`_knStep`, engine:13365); the game's cue `slammed`.

**Emberdeep:** "Foes knocked on ice slide far and slam into walls" (`mech.ice.tip`; `46-mechanics-a.js:865`), and the gale's lanes: they would show it.

### 13. Cowering, and running in panic (S, 7)

**Now.** Nothing. `handsUp` is surrender. `burning`'s arms, over a run, are near a panic, but they beat at flames.

**The body.** *Cowers*: down to half his height, both arms over the head, shrunk away from what frightens him, trembling. *Flees*: a run with the hands up and open by the head, looking back (19u's `lookBack` is there), a stumble now and then.

**Reads:** very well: a ball with elbows (`p-afraid.png`). **Why:** crowds under attack, horror, stealth's civilians, a foe who gives up.

**Emberdeep:** `fear` (the war cry's: `27-skills-spells.js:135`) is a normal run away. Weak foes cower and can be finished, the rest run with their hands up; the townsfolk, if the town is ever attacked.

### 14. Hands over the ears (S, 7)

**Now.** Nothing: `startle` (19u) is half a second, for a bang; `listen` is the opposite.

**The body.** Both hands clap over the ears, the elbows straight out to the sides, the head down between them, the knees given; he can hardly walk; it ends with a shake of the head.

**Reads:** surprisingly well from above: the elbows make a bar across his head that no other pose has (`p-loud.png`).

**Why:** a monster's roar, a siren, a bell, an alarm, a banshee. **Emberdeep:** its bosses roar as they wake and at each phase (`36-bosses.js:752`), and it does nothing. A roar that pins whoever is near, unless he rolls through it, stands behind stone or has a guard up at that moment, is a boss mechanic told by one pose.

### 15. Sick, doubled over (S, 7)

**Now.** Nothing. `pant` (17g) is bent over with hands on knees, standing only; `tired` (17q) a slump on the move. Clips `Hurt_Stomach_Walk_Loop`, `Wounded_Walk_Loop` are in the CMU set, not on the page.

**The body.** An arm across the belly, the other on the thigh, the head low, a dragging walk; every couple of seconds he stops and doubles right over, twice.

**Reads:** yes; the doubling is a drop of a third of his height (`p-sick.png`). **Emberdeep:** poison stacks to 10 (`05-elements.js:40`) and shows a green tint: bent at three, retching at six, so its weight is seen on foe and hero. A foe that retches drops its blow.

### 16. Helped to his feet, hauled over a lip (M, 7)

**Now.** `kneelAt` tends someone, who then gets up alone by the plank (yard:2028). `E.handOver` (11h) can bring two hands to one point.

**The body.** One leans down and reaches a hand; the other, sat up, takes it; the first throws his weight back and the other comes up onto his feet; a clap on the shoulder. *Over a lip*: the one above goes down on his chest, takes the wrist of the one who hangs, and draws him up.

**Reads:** yes from three quarters and the side, the two arms making one line (`j-two2.png`); in iso with the pair one behind the other, less: turn them across the view. **How:** `E.helpUp(a, b, { raised() {} })` as `handOver` is made: two entries, contacts on one point.

**Emberdeep:** the party's raise is a kneel and a bar (`86-party.js:33`); its end becomes this. A friend hanging from a chasm's lip (3, 13) is hauled up by whoever is near.

### 17. Out of breath under water (M, 7)

**Now.** The one end in the yard with no picture at all: at the last of `breathLeft` he is `inHazard` (engine:15645), and the yard calls `respawn()` on that step (yard:3720): he is gone from under the water and stands ashore, dry.

**The body.** *Running out* (the last quarter): the stroke goes ragged, the hands to the throat, the legs kick, bubbles. *Up in time*: `surface` (there), then at the edge a cough or two (gap 24). *Too late*: limp, the back up, the arms and legs hanging, rising slowly; then, washed up on the shore, coughing it out on hands and knees (gap 21's row) and up.

**Reads:** afloat and near the surface yes (`p-drowns.png`); deep, only the bubbles do: the figure is drawn faint. **Judged again** ("a drowning gasp", left for later): build it; it also covers a swimmer out of stamina (17i).

**Emberdeep:** the Aqueduct (14) has deep canals and no breath: a sluice gate to swim under is a new crossing. Foes thrown into deep water, which they may not enter, drown there.

### 18. Side view: pushes and pulls a block (M, 7)

**Now.** He leans on a crate and it does not move: `pushing: 1`, the crate at 100 as it was (`node side.mjs`). The Mover's `shove` (17m) has no twin; its two poses read from the side (rows 5 and 6 of `sideposes.png`).

**The body.** Hands on it, shoulder in, the block grinding along at 30 a second; the pull button or the stick back: leant away, walking backward. Off an edge the block falls and he teeters.

**Why:** the verb of the cinematic platformer (Limbo, Inside, Another World), and a step up to a ledge in any. **How:** a solid of `solids` marked `pushable`, moved by the body, its own fall the level's (`level.move`). **Emberdeep:** none.

### 19. A skin for the whole figure: ice, stone, gold, soot (S, 7)

**Now.** `flash` with `flashMix` lays one flat colour over him (engine:3305): at .42 the ice of Emberdeep (`05-elements.js:90`) is a pale wash, and more loses the shading. `rig.C` may be changed as it plays (engine:5129), key by key.

**What.** One word, `skin: 'ice' | 'stone' | 'gold' | 'soot' | 'venom'`, or `{ to: '#8c8c94', k: .9 }`: every colour he is drawn with drawn toward one, its light and dark kept, eased in, from the feet up where it creeps.

**Reads:** more surely than any pose, from every side and at half the size (`p-cast.png`, last strip of `j-last.png`: stone, ice, gold, venom, soot). It says which status, the pose says how bad.

**How:** a table of the rig's colours mapped once per skin and kept, as the draw reads them. **Emberdeep:** frozen and chilled by degrees, petrified by a gaze (the Eye, 33-beasts.js:992), gilded, sooted by a keg for a few seconds, a hero who wades out of the blood altar.

### 20. Appearing and vanishing (S, 6)

**Now.** `respawn()` and `place()` put him there standing (engine:12335-12337): no figure of it. The nearest is a landing with `land` 1 and more, which Emberdeep uses for its drop from above.

**The body.** *Arrives*: curled low over a knee, a hand on the floor, as the light gathers; drawn up open; stands. *Goes*: the arms drawn in, a spin, thinning upward with the hands over the head, gone.

**Reads:** yes (`p-arrive.png`, `p-vanish.png`). **Why:** checkpoints, warps, portals, summons, a save statue. **Emberdeep:** the waystone, the portal, Blink, the Echo, bosses that teleport, a hero back in a versus round (`87-versus.js:140`).

### 21. A fall that hurts (S, 6)

**Now.** Past `hurtAt` (72) the body says `hurt` for a step and lands at 1.2 (engine:12715, 14703): the crouch with a hand down that a brisk landing has, upright .3 s later (`hurt-fall.png`, a fall of 100). The rule knows he is hurt and the figure does not.

**The body.** The legs go from under him: hands and knees, the face near the floor, a breath, a knee, up: 1.2 s, cut short by the stick after the first third.

**Reads:** yes (`p-splat.png`). **Emberdeep:** a fall into the chasm costs life and stands him on the lip (`24-moves.js`, `TUNE.fallCost`): put him there on hands and knees; a pad's landing missed.

### 22. Hit where he is: low, kneeling, under a beam (S, 6)

D1. The flinch in the stance he has: on hands and knees the head goes down between the shoulders and an elbow gives; on a knee he rocks; in a crouch `E.REACTIONS.hurt` over the crouch is enough. `_knHit` clears `crouch`: keep what he was in for the stun, and say it from `_knRig`; the get-up under a low roof ends in the crawl.
**Reads:** it is the lack that reads: he jumps to his feet to be hit. **Emberdeep:** none until he crawls.

### 23. Held up in the air (S, 6)

**Now.** Nothing: `gliding` and `hang` hold him by his hands, `flail` is a fall.

**The body.** Hung from the chest by nothing: the head back, the arms down and out, the legs paddling, turning slowly; held by the throat both hands go to it. Let go, he drops and lands (gap 21) or breaks the fall (19f).

**Reads:** yes, for his shadow stays on the floor under him (`p-lifted.png`). **Why:** telekinesis, a tractor beam, a tyrant's grip, a bubble. **Emberdeep:** the hero's own `voidrift` on small foes; a grab by the Flesh Titan or the Reaver, wriggled out of by presses.

### 24. Coughing in smoke (S, 6)

**The body.** A fist to the mouth and the trunk jerked down twice, and once more, less; walking he holds a sleeve over his face. The upper body's: he goes on.
**Reads:** yes: two quick bobs of a quarter of his height with an elbow out (`p-cough.png`). **Closest:** `drink` (11n: a hand to the mouth). **Emberdeep:** the smoke after kegs (1), a bloater's gas, spores (7), the Aqueduct's scalding steam: a sign that he stands in something, before the numbers say it.

### 25. Shivering (S, 6)

**The body.** The arms hugged round the chest, the shoulders up, the head down in them, a tremble of one pixel, a stamp of the feet now and then; walking, short steps under the same arms.
**Reads:** fairly: his outline loses its arms and quivers; a puff of breath and the skin of gap 19 make it sure (`p-cold.png`). **Closest:** a clip, `Shivering`, a quarter of a second long, in a set not on the page. **Judged again** ("weather"): yes, this one.
**Emberdeep:** the Rime Deep's idle; and chill's five stacks: each one shakes him more, so he sees the freeze coming.

### 26. Shaking off water (S, 6)

**The body.** A quarter crouch, then the trunk twisted one way and the other three times in .6 s, the head and the arms after it, drops flying; he straightens. Any step ends it.
**Reads:** yes: the arms change sides (`p-shakeOff.png`), and the drops do the rest. **Closest:** none (the clip `Idle_ShakeOff` shakes the head "no"). **Judged again** ("weather"): yes; the yard's pond, rope and current all end with a wet hero who stands as if dry.
**Emberdeep:** out of a canal; it puts out his burn, and a wet hero takes more from storms until he does it.

### 27. Put to sleep (M, 6)

**Now.** `doze` (17g) sits and nods after half a minute; a bed is a seat with `lie` (19z). Nothing falls asleep, and nothing wakes: the stick lifts him.
**The body.** The head drops, he catches it; drops again, the knees go, he sinks, goes over on his side and curls; his back rises and falls. Woken: a start (19u), up on an elbow, up (gap 1).
**Reads:** yes: a comma on the floor (`p-curled.png`); a "z" helps. **Why:** sleep darts, gas, spells; guards; survival's night. **Emberdeep:** packs found asleep, by a fire, some nodding: go round them, or take one before the rest wake. A new kind of room for the price of one pose.

### 28. Down but not out (M, 6)

**The body.** On an elbow and a hip, a hand to his side; he drags himself a body's length at a time, slowly, the way the stick points; a hand up when a friend is near. Then gap 16.
**Reads:** yes; low and long, one arm reaching (`p-dragsOn.png`). **Closest:** `downed` (still), the elbows' crawl (`crawl: true` in the rig's state).
**Why:** every co-op shooter; a stealth victim crawling for help. **Emberdeep:** a fallen friend lies dead until raised (`86-party.js`): let him crawl toward help and out of the fire.

### 29. A leg up (M, 6)

**The body.** One sets his back to the wall, knees bent, hands cupped low; the other runs in, a foot in the hands, and is thrown up; he catches the lip (17j), turns and hauls the first one up (gap 16).
**Reads:** very well: two bodies in a stack, then one flying (`j-two2.png`). **Closest:** `climbUp`, `hanging`. **Why:** co-op and companions. **Emberdeep:** a party's way to a high ledge with a chest, alone out of reach; or none.

### 30. Side view: climbs the wall he clings to, and lowers himself off an edge (M, 6)

**Now.** `wallCling` holds and leaps (engine:10821-10828): up and down on the stick only let go. A ledge is caught in a fall; he cannot let himself down from one (the Mover can: 17j's `lower`).
**The body.** Hand over hand up the face at 34 a second, over the top as on a ledge, on a breath that runs out (Celeste's rule: `staminaMax`, there on the Mover). Down at an edge: turned about, over it, hanging. **Reads:** row 8 of `sideposes.png`. **Emberdeep:** none.

### 31. Side view: guard and parry (M, 6)

**Now.** The figure has `pose: 'block'` (row 4 of `sideposes.png`; it is quiet from the side with no shield) and the parry; the body has no `guard` (19x). **The body** as the Mover's: held, he keeps his facing, half pace, slides back on a blow; pressed in time, the wide sweep. **Why:** side-scrolling fighters with weight. **Emberdeep:** none.

### 32. Side view: a glide and a zip line (M, 6)

**Now.** Neither: `rope` and `bars` tiles are the side's holds. The Mover's `glide` (17c) and `slide: true` rails (17p) have no twins. **The body:** both hands up on a sail, a slow fall, up a draught; or a line sloped across the level that he slides down. **Reads:** rows 7 and `swing`. **Why:** a second way to cross a gap is what a platform level is built of. **Emberdeep:** none.

### 33. Blinded, feeling his way (S, 5)

**The body.** A forearm over the eyes, the other hand out, sweeping from side to side; short steps; it finds a wall and follows it.
**Reads:** half: from the front the reaching arm is foreshortened (`p-blinded.png`); the screen's light must do its part. **Closest:** `faceArm` (engine:16093), the arm alone, which a game may say itself.
**Emberdeep:** the Lightless Maw (11): out of every light he goes with a hand before him; the Eye's flash closes his own light for two seconds.

### 34. A push off every hold (S, 5)

**Now.** The coil, the shove and the turn (`ACTIONS.kickOff`, engine:7437) are said off a lip (13628, 10775) and a ladder (15117) only. Off a climbed wall (12801), a pole, a wall kick (13069: `reach`) and the side's wall jump he turns about in three frames into an ordinary jump (`j-wall.png`, `j-kicks.png`).
**The body:** the one there is. Set `_koT` there too; with it D2's flinch goes. **Reads:** as the ladder's does (`ladder-off.png`). **Emberdeep:** none.

### 35. Side view: wind, fire, a stumble, a hard landing (M, 5)

**Now.** None of `forces`, `burning`, `hotGround`, `stumble`, `landBySpeed`, `rollOn`: the side body knows one landing squash and a crouch after a long fall. All the poses read from the side (rows 10 to 14 of `sideposes.png`). `level.wind`, a tile's `hot`, and the same names. **Why:** a gale across a rooftop is a level. **Emberdeep:** none.

### 36. Locked blade to blade; a tug of war (M, 5)

**The body.** *The lock*: two blows that meet; both push, blades crossed at the chest, feet dug in, one giving ground and then the other; the loser is thrown back open. *The tug*: a rope, both leant back over their heels, a step won, a step lost; let go, the other sits down.
**Reads:** the tug very well; the lock across the view, less along it (`j-contest.png`). **Closest:** `pull`, `push`, `block`. **How:** `E.contest(a, b, { k })`: one number for both, driven by presses. **Emberdeep:** the duelist, the warden and a boss's greatsword: his blow and theirs landing on one step lock for a second.

### 37. The glide's own body (S, 5)

**Now.** The sail opens by the page's hand (`sailK`, yard:3124); the figure is `hang: true` from first to last (engine:12901): two arms up, still, whatever the speed or the turn (`j-glide.png`).
**The body.** *Opens*: jerked up by the arms, the legs swinging through. *Flies*: laid back a little, the legs trailing by the speed, swung out in a turn (`bank` is not told while gliding). *Lands*: the legs ahead, a running step, the arms down. *Lets go*: a drop of the arms. **Reads:** yes; it is the longest-held pose in the yard. **Emberdeep:** if a sail comes to the gale (4) or the spires (13).

### 38. Rain and heat (S, 4)

Rain: a hunched run under one arm (`p-rain.png`: reads). Heat: the back of the hand across the brow, flung off (`p-hot.png`: the flick reads, the wipe does not). Idles by the place he is in, no rule. **Judged again:** the weather's weakest part; build it with 25 and 26 or not at all. **Emberdeep:** the forge's idle; rain if the town gets any.

### 39. The sleepwalker's walk (S, 4)

The arms straight out ahead, the head to one side, his legs his own but slow and not where the stick says. **Reads:** from the side and three quarters (`p-entranced.png`), not from the front. For charm, a siren, a puppet, a possessed townsman; the possessed one jerks between gap 7's two poses at a third of the speed. **Emberdeep:** a curse that draws him step by step toward the Eye until he is hit.

---

## 5. Already there (considered and struck off)

| Asked for | The engine's |
|---|---|
| burning | `hero.burning`, `E.ACTIONS.burning` (19e, 11p); hot ground: `hotFoot` |
| weak, spent | `tired` and `limp` on the move (17q), `panting` at a stand (17g); Emberdeep's hand to his side (`heroWoundPose`) |
| slowed, hasted | the figure's clock: `rig.update(dt * k)`; his stride goes by his speed |
| heavy | `mass` (11m) |
| wind | `forces`, `brace`, `faceArm` (19n) |
| bright light | `faceArm` answers its word from any game: `rig.update(dt, hero.rigState({ faceArm: 1 }))` (engine:16093; drawn, `p-faceArm.png`) |
| earthquake | `tremor`, `brace` by the floor: arms thrown out (17z, 11e; `p-brace.png`) |
| a bang, a near miss | `startle` (19u) |
| triumph | `pose: 'cheer'`; clips `Victory`, `Victory Fist Pump`. (Holding a found thing up is the yard's own pose, `aloft`, yard:259: it could move into 11f) |
| dozing, a bed | `fidget: 'doze'` (17g), a seat with `lie` (19z) |
| coming up for air | `surface` (11p) |
| lying drowned | Emberdeep's `MOV_drowned` (`24-moves.js`), its own |
| a hand slipping, a blow on the guard, a bumped head, slipping, tripping | `slipHand`, `guardHit`, `headHit`, `slip`, `stumble` |
| pushing somebody | `knock` on him, and `E.MOVES.bash` for the one who pushes; bumping past, `bump` (19t) |
| tending, reviving on a knee | `kneelAt` (19v) |
| giving, taking | `E.handOver` (11h) |
| dragging a body | `drag` (19j); the borne one's side of it is gap 11's |
| surrender | `handsUp` (11f) |

## 6. Judged and left out

- **A hug**: drawn (`q-hug.png`, last of `j-two2.png`): two figures with one outline. It needs faces. A pat on the shoulder at the end of 16 says it better.
- **Sadness, crying, hunger**: a head two pixels lower (`p-sad.png`); hunger is gap 15 with a smaller word. `tired` at .6 does for a sad walk.
- **Laughing, itching, yawning**: gestures, and small.
- **A swarm of bees**: `burning`'s arms with no fire; a game may say that word.
- **Riding on shoulders awake, a human shield**: gap 11 and combat.
- **Of the plans' "Later", not in my part** and not judged here: a wall run, petting an animal, the farm's tools, a cart pushed, rowing and poling, dances, the beast's four-legged run.

## 7. The plans' "Later", in my part, judged again

| Later then | Now |
|---|---|
| Weather: shivering | build (25) |
| Weather: shaking off water | build (26) |
| Weather: wiping the brow | only with the others (38): it hardly reads |
| A drowning gasp | build, and the washing up after it (17) |
| A shock and other elements | build first of all: 7, and the table under eleven of them (section 3) |
| F1, doors and seats for the side view | build, but `play` first (10); and before it the roll and the slide (9), which a side-scroller misses more |

## 8. An order that shares work

1. D1, D2 (small: the stance he had kept for the length of the stun and said by `_knRig`; and a leap that is no `hurt`).
2. The rows for lying and rising: 1, 2, 21, D3, D4. They are the feet of almost all that follows.
3. What throws him: 4, 12, then 3 (it reuses PRONE, the curl, the star, the flight).
4. The table of ailments with 7, 8, 6, 5 and the skin 19; then 13, 14, 15, 24, 25, 33 as single rows; 23, 27.
5. Two bodies: 11, 16, 28, 29.
6. The side view: 9, 10 (its `play` first), 18, then 30 to 32 and 35.
7. 17, 20, 26, 34, 37, 36, 38, 39.

**Where in the playground.** The eleven ailments want one place, not eleven: a row of marked plates on open ground, each with its thing (a coil, an ice vent, a web, a mire, a bell, a gas pipe, a lamp, a scarecrow, a ring of toadstools, a magnet over a plate), each trying itself on whoever steps
on it, with the band's word (`now.*`) as `ON FIRE` has. A second plate that throws him (up, at a wall, from behind) shows 1, 2, 4 and 12. A dummy who dies by the last element used on him shows 3. The traveller in the garden is there already to be carried and helped up.

**What must hold** (the plans' own rules): each word shows the value it has at any step, also where a screen sees one step in four; nothing here takes control longer than its rule says; a game that says none of these words is the same to the bit (`tools/figure-same.mjs`); Codex and Dan have bodies of their own, so for Emberdeep each word they
should show wants a row in the BODY CONTRACT (`18-characters.js:43`, `CHAR_STATES` at 126).

## 9. Not checked

- **No browser and no page.** The figure alone on a flat ground, still frames, no lights, no particles, no motion at speed. A tremble of one pixel (25) and a flicker of twelve a second (7) must be seen moving: the second also for players sensitive to flashing (the option for less motion).
- The prototypes are first drafts: no tests, no carry into or out of them looked at beyond the first frames, hands not checked against walls. Looked at on another build than the default, with a sword: 1 on the heroic, the bulky and the skeleton; 7 on the heroic; 3 (sinks) on the bulky; 6 on the skeleton. The rest on the default build with empty hands.
- Codex's and Dan's bodies; the shared world's messages (what a new word costs to send); the 3D engine; the time any of it takes to run.
- The side body's switches were read and a few were run; not its behaviour on slopes, belts and moving platforms with the moves proposed.
- That a move is "most missed" in side-scrollers is my knowledge of the games named, not a count.
- Emberdeep's numbers: every suggestion for it is an idea with the line it hangs on, none was tried.

---

## Appendix A. The rows

In section 11p's format (engine:7293 on): `h` the hips [ahead, aside, up] by their standing height; `t` the trunk [leant ahead, aside, turned]; `g` the hips turned; `n` the head over the shoulders; `y` the face [turned, tipped]; `R`, `L` a hand from its shoulder [ahead, out, up] by the arm's length;
`r`, `l` a foot [ahead, out, up] by the leg's; `b` the blade's way. `kl`, `kr`: the way a knee bends, where not ahead (my addition: 11p's `draw` takes one way for both). `G0 = { g: [0], b: [0, .9, .1] }`; `both(arm, P)` sets both hands. B: this step's own.

```js
// 1. from his back (.96 s)
LIE  = both([.02, .16, -.95], { ...G0, h: [-.155, 0, .13], t: [-1.5, 0, 0], n: [-1.5, 0], r: [.82, .17, .04], l: [.82, .19, .04] })
CURL = { ...G0, h: [-.14, 0, .15], t: [-.75, 0, .1], n: [-.05, 0], R: [.72, .05, -.25], L: [-.1, .4, -.9], r: [.5, .2, .02], l: [.66, .24, .03] }
SAT  = { ...G0, h: [-.16, 0, .17], t: [.12, .1, .25], n: [.55, 0], R: [.7, .02, -.3], L: [-.55, .45, -.82], r: [.34, .22, 0], l: [.56, .28, 0], kl: [.6, 1, .5] }
OVER = { ...G0, h: [0, .02, .4], t: [.86, .12, -.2], n: [.95, 0], R: [.62, .3, -.6], L: [.62, .42, -.78], r: [.34, .22, 0], l: [-.42, .22, .06], kl: [1, .3, -.3] }
PUSH = { ...G0, h: [.06, .02, .7], t: [.62, .06, -.1], n: [.6, 0], R: [.42, .02, -.66], L: [.1, .46, -.75], r: [.3, .2, 0], l: [-.4, .2, .1] }
along(B, [[0, LIE], [.2, LIE], [.33, CURL, ease.outQuad], [.48, SAT], [.55, SAT], [.72, OVER], [.86, PUSH], [1, B]], u)
// 1. from his front (.72 s); from hands and knees: from .56 on
PRONE = both([.3, .32, .12], { ...G0, h: [.1, 0, .13], t: [1.5, 0, 0], n: [1.35, 0], r: [-.82, .16, .04], l: [-.8, .2, .04], kr: [0, .3, -1], kl: [0, .3, -1] })
PRESS = both([.72, .34, .1], { ...G0, h: [.06, 0, .2], t: [1.02, 0, 0], n: [.75, 0], r: [-.8, .18, .04], l: [-.78, .2, .04], kr: [0, .3, -1], kl: [0, .3, -1] })
FOURS = both([.86, .16, .2], { ...G0, h: [-.12, 0, .5], t: [1.28, 0, 0], n: [1, 0], r: [-.5, .18, .06], l: [-.5, .18, .06], kr: [1, .2, -.6], kl: [1, .2, -.6] })
FOOT  = { ...G0, h: [.02, 0, .55], t: [.9, .05, .1], n: [.8, 0], R: [.5, .1, -.55], L: [.7, .3, -.55], r: [.36, .2, 0], l: [-.45, .2, .08], kl: [1, .3, -.3] }
along(B, [[0, PRONE], [.18, PRONE], [.38, PRESS, ease.outQuad], [.56, FOURS], [.76, FOOT], [1, B]], u)
// 2, 3. struck from behind: seconds T
HIT   = { ...G0, h: [.1, 0, .94], t: [-.3, 0, 0], n: [-.7, 0], R: [-.4, .8, .3], L: [-.3, .85, .2], r: [.1, .2, 0], l: [-.2, .2, .05], b: [.3, .8, .3], y: [0, .3] }
GOING = { ...G0, h: [.24, 0, .62], t: [.95, 0, 0], n: [.6, 0], R: [.6, .6, .3], L: [.4, .7, .3], r: [.1, .2, 0], l: [-.4, .2, .1], b: [.3, .8, .3] }
FACE  = { ...G0, R: [.55, .5, .1], L: [.2, .6, -.2], h: [.2, 0, .13], t: [1.5, 0, 0], n: [1.42, .2], r: [-.7, .2, .04], l: [-.66, .1, .05], kr: [0, .3, -1], kl: [0, .3, -1] }
along(B, [[0, B], [.06, HIT, ease.outQuad], [.16, HIT], [.34, GOING, ease.inQuad], [.46, FACE, ease.inQuad], [.54, { ...FACE, h: [.2, 0, .2], t: [1.42, 0, 0] }], [.62, FACE]], T)
// 3. sinks: seconds T; from 1.25 on the curl (proto.mjs, 'curled': set by joints, on his side)
KNEES = { ...G0, h: [-.12, 0, .52], t: [.2, 0, 0], n: [.8, 0], R: [.1, .1, -.95], L: [.36, -.45, -.4], r: [-.42, .2, .04], l: [-.42, .2, .04], kr: [1, .2, -.5], kl: [1, .2, -.5] }
along(B, [[0, B], [.4, KNEES, ease.inQuad], [.6, KNEES], [1, { ...KNEES, t: [.34, .22, 0], n: [1, .3] }], [1.25, { ...KNEES, h: [-.1, .12, .3], t: [.4, .95, 0], n: [.7, 1.1] }, ease.inQuad]], T)
// 3. stiff: the joints kept from the first step, held .5 s, turned about the feet to his side by u * u over .45 s, a bounce of .09 radians dying away (proto5.mjs)
// 4. launched, u 0 to 1 through the flight; f = .06 * sin(13 t)
mixed(both([.35, .5, .35 + f], { ...G0, h: [0, 0, .95], t: [-1, .1, 0], n: [-1.5, .1], r: [.5, .16, .72 + f], l: [.34, .22, .6 - f], y: [0, .2] }),
      both([-.2, .7, .5 + f], { ...G0, h: [0, 0, .95], t: [-2.1, .2, .3], n: [-2.7, .2], r: [.3, .2, 1.25 + f], l: [.05, .26, 1.15 - f] }), u)
// 6. held fast: c 0 to 1, out in 55 % of .8 s and back
mixed({ h: [0, 0, .92], t: [.12, 0, 0], g: [0], n: [.2, 0], R: [.2, .4, -.8], L: [.2, .4, -.8], r: [-.05, .26, 0], l: [.02, .26, 0], b: [.3, .4, -.8] },
      { h: [.3, 0, .8], t: [.92, .06, .3], g: [0], n: [.62, 0], R: [.5, .3, .5], L: [-.1, .62, .5], r: [-.05, .26, 0], l: [.02, .26, 0], b: [.5, .4, .5] }, c)
// 7. shocked: the two, .08 s each
{ h: [0, 0, 1], t: [-.16, 0, .1], g: [0], n: [-.2, .1], R: [.12, .8, .52], L: [.2, .74, .2], r: [.12, .34, 0], l: [-.05, .3, .02], b: [.2, .4, .9], y: [0, .3] }
{ h: [.02, 0, .9], t: [.12, 0, -.14], g: [0], n: [-.02, -.14], R: [.26, .66, -.02], L: [-.02, .84, .56], r: [.2, .3, 0], l: [-.12, .36, 0], b: [.5, .5, .4], y: [.2, .1] }
// 8. reeling: c, n the cosine and sine of the way round (1.3 s); a that angle
{ h: [-.06 * c, .1 * n, .9], t: [.16 + .24 * c, .3 * n, .16 * n], g: [0], n: [.36 + .46 * cos(a - .8), .5 * sin(a - .8)], R: [.22 + .1 * c, .42 - .2 * n, -.78], L: [.22 + .1 * c, .42 + .2 * n, -.78],
  r: [.1 + .06 * c, .24 + .16 * max(0, n), .1 * max(0, n)], l: [-.02 + .06 * c, .24 + .16 * max(0, -n), .1 * max(0, -n)], b: [.4, .3, -.85] }
// 12. slammed, u over .8 s
FLAT = both([-.1, .86, .3], { ...G0, h: [-.12, 0, .98], t: [-.06, 0, 0], n: [-.12, .1], r: [.02, .26, .1], l: [0, .28, .06], y: [0, .3] })
SEAT = { ...G0, h: [-.12, 0, .17], t: [.02, .06, 0], n: [.75, .15], R: [.05, .4, -.86], L: [.05, .4, -.86], r: [.62, .26, 0], l: [.44, .34, 0], kl: [.6, 1, .5], y: [0, -.2] }
along(B, [[0, FLAT], [.3, FLAT], [.7, SEAT, ease.inQuad], [1, SEAT]], u)
// 13. cowers, a tremble of .025 aside at 48 radians a second
{ h: [-.18, 0, .5], t: [.7, 0, 0], g: [0], n: [1.15, 0], R: [.32, -.12, .62], L: [.42, -.05, .5], r: [.16, .16, 0], l: [-.02, .18, 0], b: [.1, .5, -.8], y: [0, -.4] }   // elbows [.7, 1, .1]
// 14. the ears: this, and each hand then put to the side of the head (its middle, 1.05 head radii out), the elbow [.2, 1.4, -.1]
{ h: [-.08, 0, .8], t: [.36, 0, 0], g: [0], n: [.7, 0], r: [.14, .24, 0], l: [-.08, .26, 0], b: [.1, .5, .8] }
// 15. sick, and the heave
{ h: [-.1, 0, .88], t: [.56, .06, 0], g: [0], n: [.95, .05], L: [.3, -.5, -.62], R: [.44, .1, -.86], r: [.16, .2, 0], l: [-.06, .22, 0], b: [.1, .5, -.8] }
{ h: [-.2, 0, .7], t: [1.12, 0, 0], g: [0], n: [1.7, 0], L: [.3, -.5, -.5], R: [.6, .1, -.62], r: [.18, .24, 0], l: [-.02, .26, 0], b: [.1, .6, -.7] }
// 21. the fall that hurts, seconds T of 1.22
CRUMP = both([.8, .3, .2], { ...G0, h: [-.1, 0, .3], t: [1.3, 0, 0], n: [1.7, 0], r: [-.42, .22, .04], l: [-.4, .24, .04], kr: [1, .3, -.5], kl: [1, .3, -.5] })
along(B, [[0, B], [.1, CRUMP, ease.outQuad], [.24, CRUMP], [.42, { ...FOURS, n: [1.9, 0] }], [.62, { ...FOURS, n: [1.9, 0] }], [.86, KNEE], [.94, KNEE], [1.22, B]], T)
KNEE = { ...G0, h: [-.02, 0, .56], t: [.7, .06, .1], n: [1.1, 0], R: [.46, .02, -.6], L: [.6, .35, -.75], r: [.36, .2, 0], l: [-.45, .2, .08], kl: [1, .3, -.3] }
```

The rest are in the files: `proto.mjs` (8, 13 to 15, 23 to 27, 33, 38, 39), `proto4.mjs` (11, 16, 29: two figures and where each stands), `proto5.mjs` (3), `proto6.mjs` (28, 36), `proto7.mjs` (17, 19 to 21), `launched.mjs` (4, 12).

## Appendix B. The pictures

All in `reactions/`. Rows are iso over side, or iso, three quarters, side.

| Picture | Shows |
|---|---|
| `getup.png`, `getup-toward.png` | the engine's get-up today |
| `belly-stop.png`, `crawl-up.png`, `slip-up.png`, `sit-run.png`, `doze-wake.png`, `j-ends.png` | the ends of low moves today |
| `knock-front.png`, `knock-behind.png`, `takedown.png`, `j-die.png` | falls, the takedown and death today |
| `j-hits.png`, `j-cling.png` | D1, D2 |
| `j-wall.png`, `j-pole.png`, `j-kicks.png`, `j-glide.png` | holds let go of and pushed off, the glide |
| `j-two.png`, `drag-body.png` | one body carrying, throwing and dragging another today |
| `j-rise.png` | prototypes: up from the back, the front, the back seen from behind |
| `j-deaths.png` | prototypes: forward, sinking, stiff, burnt |
| `j-launch.png` | launched and thrown at a wall: today, then the prototype, each |
| `j-p1.png` | prototypes: shocked, reeling, sick |
| `j-p2.png` | shivering, cowering, hands over the ears, blinded, coughing |
| `j-p3.png` | held fast, held up, shaking off water, the sleepwalker |
| `j-p4.png` | curled asleep, sad, rain, heat |
| `j-two1.png`, `j-two2.png` | in the arms, over a shoulder, on the back; helped up, a leg up, a hug |
| `j-contest.png` | blade lock, tug of war, dragging himself on |
| `j-last.png` | the fall that hurts, arriving, vanishing, drowning, the skins |
| `j-builds.png` | the rise and the shock on the heroic build, the rise and the sinking death on the bulky, the rise and being held fast on the skeleton |
| `sideposes.png` | fourteen of the ground body's poses from the side, in this order: hip slide, roll, roll back, guard, push, pull, glide, climb, kneel and work, wind, stumble, burning, hot foot, bonk |
