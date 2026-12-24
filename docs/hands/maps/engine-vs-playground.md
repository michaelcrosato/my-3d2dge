# The engine against the playground, name by name

Read 2026-12-22 on `main` at `2721bfae` (clean, and left so). Paths are in ``:
**E** = `engine/my-3d2dge.js`, **P** = `src/emberdeep/93-playground.js`. A line number after either is that file's.

How it was checked:
- the engine's registries dumped by loading it in Node (`engine-headless.mjs`), every section header 11 to 11p, 16 to 16i, 17 to 17z, 19 to 19z and 24 read whole;
- P read whole but for its HUD and touch-layout code;
- the tables in part 2 and part 4 made by script (`evp/enginemap.mjs`, `evp/clipmap.mjs`): no registry name and no clip is left out, and every station named exists in the page's own lists;
- the built page (`examples/emberdeep.html`, from a local file, headless Chromium) asked for its bench's list, its body's switches, its combo, and what the attack and guard buttons really do (`evp/probe.mjs`, `evp/probe.json`);
- 24 attacks, 73 clips and the words no station shows drawn in the isometric view at the game's size and looked at (`evp/pics/*.png`). **"Reads" below means I looked at the picture.**

The scratch folder is `evp/`.

---

## 1. What it comes to

1. **The movement is complete.** Every switch and call of `E.Mover` has a place in the yard but five small ones: `faceTo` (19m), `tremor` (17z), `breathMax` (19i), `takeCover()` by a button (19s; the stick does it), and stamina spent on a lip, a pole, a rail, a rope and in the water (`tire.*`). All 20 fixtures, all seat options and all three carries are placed. Of 82 actions and 10 reactions, four have no station but the bench: `offer`, `accept`, `faceTo`, `jolt`.
2. **The fighting is not there.** `E.MOVES` has 24 attacks (E 6507-6536). The hero of the new version makes three: `slash`, `backslash`, `spin` (P 3390; seen on the built page). `thrust` and `overhead` show only inside the takedown; `throw` only on the lookout. **Eighteen have no place at all**: every fist, every kick, `rising`, `plunge`, `twohand`, `cast`, `bash`, `claw`. With the blade put away the attack button draws it again (P 3632-3637), so he cannot fight with his hands; in the air the button gives the same flat `slash` as on the ground (probe: `slash wind air`).
3. **Nothing of magic and nothing of guns**: pose `cast`, `E.MOVES.cast`, the weapon `gun` with `point` and `aim`, pose and stance `guard` (bare fists up) are built and shown nowhere in the playground (the Gallery's POSES reel shows the held ones: `92-gallery.js` 65-69).
4. **The jumps a run strings together** (triple, long, backflip, side flip, wall kick, pound) work everywhere in the yard and have no station there: one row each in Keys & help (P 1268) is all that tells of them, and the spin jump has not even that (a word rises once he has done one). On the side course the triple, the long jump, the backflip and the side flip are not even in the help (P 1274).
5. **Three of the engine's own pictures are hidden on the Wanderer by captured clips** (P 3695-3700), and one of them is poor: `getUp` (E 12064) tips him up like a plank (`evp/pics/getup-engine.png`), which every other figure in the yard shows (the sentry, the sparring partner, the traveller). And a knockdown lies him on his back from whichever side he is hit (E 5755; `evp/pics/knock.png`): struck from behind he flies forward and lands on his back.
6. **The clips**: 221 of the 329 show what the engine or the playground has; 108 do not, in 17 themes. The ones worth a move, by how much they would add and whether they read: a dodge that is a step (back, aside), falling on the face and getting up from there, a guard that breaks and a reel, a shield, the tools of a farm and a mine, a dash that strikes, a belly crawl, a cower, a sit on the ground, a kick at a door.
7. **The reverse**: of what the page draws for itself, six things belong in the engine (a chest that opens with what was in it held high, the bow in his hands, the wound-up blow, the reel, a tool's swing, "walk the last steps and then do it"), and five are the engine's already and could go from the page (part 3).

---

## 2. Every engine name, and where a player sees it

### 2.1 How the playground shows a thing

| way | what | where |
|---|---|---|
| a station with an address (`#playground/yard/wanderer/new/<id>`) | 83 in the yard | `YARD_SPOTS`, P 3059-3098 |
| a sign with no address | 19 in the yard, marked * below: `monkey_bars raft ledge_jump lift zip_line poles beam crates slimes chest herb lever shallows talk bench tree rod steps fan`; four more signs are the grounds' boards | `YARD_SIGNS`, P 3035-3055 |
| the side course | 16 signs, 8 of them with an address: `ladder hill dip ice belt airjump dash cling`; without: `jumps ledge pound_it carry swim rope_bars swing_up wall_jump` | `SIDE_SIGNS` P 1342, `SIDE_SPOTS` P 1348 |
| the gestures' wheel | 11: `wave cheer hips kneel nod beckon bow point shrug no handsUp` | P 749; station `gestures` |
| the things' wheel, the slots | sword, bow, put away (hip or back); **the fourth slot is empty** | P 748 |
| the menu's START AS | breath, hearts (the limp), hands, pace, weight, size | P 442-446 |
| the bench (keys ; ' \\, three menu rows) | all 82 actions, 3 of the page's own, 10 reactions: a tool to judge by, chosen by its code name out of a list of 95 | P 515-666 |
| Keys & help | the jumps, the sword, the lock | P 1266-1280 |

"None" in the tables means: no station, no wheel, no slot. The bench has every action and reaction all the same (its check: `tools/ed-playground-test.mjs` 3374).

### 2.2 Actions (`E.ACTIONS`, 82)

| name | E line | where |
|---|---|---|
| `bonk` | 7337 | `bonk` |
| `stumble` | 7349 | `kerb` `wire` `drops` `drill` |
| `slip` | 7358 | `rink` `oil` |
| `hotFoot` | 7371 | `coals` |
| `burning` | 7374 | `coals` |
| `hurt` | 7387 | `drill` `slimes`* side `carry` |
| `offEdge` | 7408 | `drops` |
| `steer` | 7416 | any jump with the stick across it |
| `kickOff` | 7437 | `grip` `roof` side `ledge` |
| `plunge` | 7463 | `bank` side `swim` |
| `swimPitch` | 7474 | `dive` side `swim` |
| `surface` | 7493 | `dive` side `swim` |
| `headHit` | 7500 | `beams` |
| `rungs` | 7523 | `ladders` `trapdoor` side `ladder` |
| `climbSlide` | 7535 | `ladders` |
| `overTop` | 7541 | `ladders` `ledge_jump`* `cliff` side `ledge` side `ladder` |
| `overWall` | 7554 | `vault` `cover` |
| `slipHand` | 7565 | `grip` `cliff` |
| `slideOn` | 7575 | `slide` `icehill` `lip` |
| `point` | 7705 | the gestures' wheel (`gestures`) |
| `shrug` | 7706 | the gestures' wheel (`gestures`) |
| `no` | 7707 | the gestures' wheel (`gestures`) |
| `handsUp` | 7708 | the gestures' wheel (`gestures`) |
| `wave` | 7710 | the gestures' wheel (`gestures`) |
| `nod` | 7711 | the gestures' wheel (`gestures`) |
| `beckon` | 7712 | the gestures' wheel (`gestures`) |
| `bow` | 7713 | the gestures' wheel (`gestures`) |
| `listen` | 7714 | `sneak` |
| `give` | 7788 | `carry` (to the villager) |
| `receive` | 7789 | `carry` (taken back) |
| `offer` | 7790 | **none** (the bench alone) |
| `accept` | 7791 | **none** (the bench alone) |
| `drink` | 8361 | `meal` |
| `eat` | 8363 | `meal` |
| `rap` | 11949 | `knock` |
| `climbUp` | 11961 | `ledge_jump`* `measure` `terrace` `climbdown` |
| `climbJump` | 11985 | `cliff` |
| `vault` | 11992 | `vault` `cover` |
| `hopDown` | 12014 | `terrace` |
| `roll` | 12030 | `bonk` `hills` `log` |
| `getUp` | 12064 | `log` `drill` `guard` (the Wanderer wears the clip LayToIdle over it; the sparring partner, the sentry and the traveller of `kneel` show the engine's own) |
| `takedown` | 12075 | `takedown` |
| `carryHand` | 15749 | `carry` `hands` `setdown` |
| `carryArms` | 15756 | `carry` `hands` `setdown` |
| `sheathe` | 15815 | the slots (3, and the first again) |
| `unsheathe` | 15825 | the slots |
| `hipSlide` | 15917 | `beams` |
| `faceTo` | 15989 | **none** (the bench alone) |
| `faceArm` | 16093 | `wind` |
| `sidle` | 16374 | `sidle` |
| `squeeze` | 16387 | `squeeze` |
| `cover` | 16542 | `cover` |
| `peek` | 16551 | `cover` |
| `peekUp` | 16562 | `cover` |
| `bump` | 16634 | `bump` `door` |
| `lookBack` | 16729 | `lookback` |
| `work` | 16861 | `kneel` `counter` |
| `leanTop` | 16877 | `lean` |
| `leanWall` | 16887 | `lean` |
| `read` | 16920 | `read` |
| `examine` | 16923 | `read` |
| `sweep` | 16926 | `sweep` |
| `parry` | 17021 | `guard` |
| `seat` | 17478 | `cart` `horse` `boat` `seat` `meal` `chair` |
| `aimBow` | 17634 | `aim` `slimes`* |
| `aimThrow` | 17635 | `aim` |
| `opPress` | 19805 | `handwork` `candle` `hearth` |
| `opFlip` | 19806 | `handwork` |
| `opPull` | 19807 | `handwork` `drawers` |
| `opTurn` | 19808 | `handwork` |
| `opCrank` | 19809 | `handwork` `pump` |
| `opKey` | 19810 | `handwork` `locked` |
| `opRattle` | 19811 | `handwork` `locked` |
| `opStamp` | 19812 | `handwork` |
| `opPush` | 19813 | `door` `gate` `sneak` |
| `opShoulder` | 19814 | `hands` |
| `opDraw` | 19815 | `pull` `cupboard` `hide` `window` |
| `opSlide` | 19816 | `slider` |
| `opLift` | 19817 | `hatch` `trapdoor` `window` |
| `opPart` | 19818 | `curtains` |
| `opRoll` | 19819 | `blind` |
| `reach` | 19820 | `drawers` `cupboard` `shelf` |

### 2.3 Reactions (`E.REACTIONS`, 10)

| name | E line | where |
|---|---|---|
| `hurt` | 7147 | `drill` `guard` `slimes`* |
| `headHit` | 7148 | `beams` |
| `brace` | 7149 | `wind` `belt` `current` `lift`* `raft`* |
| `jolt` | 7150 | **none** (the bench alone) |
| `land` | 7504 | `drops` `measure` |
| `slope` | 8103 | `hills` |
| `start` | 8105 | any start |
| `stop` | 8107 | any stop |
| `startle` | 16726 | `startle` `lookback` |
| `guardHit` | 17017 | `guard` |

### 2.4 Attacks (`E.MOVES`, 24)

| name | E line | where |
|---|---|---|
| `slash` | 6509 | the attack button (first cut); the drill's and the sparring partner's blow |
| `backslash` | 6510 | the attack button (second cut) |
| `spin` | 6514 | the attack button (third cut, and the wound-up one) |
| `thrust` | 6513 | `takedown` (his strike from behind) alone |
| `overhead` | 6511 | `takedown` (his strike from above), `guard` (the partner's heavy blow) |
| `throw` | 6533 | `cover` (the lookout's, never his) |
| `rising` | 6512 | **none** |
| `plunge` | 6515 | **none** |
| `twohand` | 6516 | **none** |
| `jab` | 6518 | **none** |
| `cross` | 6519 | **none** |
| `hook` | 6520 | **none** |
| `uppercut` | 6521 | **none** |
| `haymaker` | 6522 | **none** |
| `elbow` | 6523 | **none** |
| `kick` | 6525 | **none** |
| `roundhouse` | 6526 | **none** |
| `sweep` | 6527 | **none** |
| `flyingkick` | 6528 | **none** |
| `knee` | 6529 | **none** |
| `axekick` | 6530 | **none** |
| `cast` | 6532 | **none** |
| `bash` | 6534 | **none** |
| `claw` | 6535 | **none** |

The version AS IN THE GAME (the G key) has the Wanderer's two chosen skills (`blade`, `ember` at first: `18-characters.js` 114) on three dummies: what it shows is whatever his save has chosen, never named.

Looked at from the isometric view (`evp/pics/moves1..3.png`): **read well** `overhead rising twohand thrust spin slash backslash` (the blade's line leaves the outline), `kick roundhouse sweep flyingkick axekick` (the leg does); **read a little** `haymaker hook uppercut throw cast`; **hardly** `jab cross elbow knee bash claw` (an arm of four or five pixels before the chest) and `plunge` (the blade hides before the legs).

### 2.5 Fixtures (`E.FIXTURES`, 20)

| name | E line | where |
|---|---|---|
| `button` | 19427 | `handwork` |
| `switch` | 19428 | `handwork` |
| `valve` | 19429 | `handwork` |
| `crank` | 19430 | `handwork` |
| `drawers` | 19432 | `handwork` `drawers` |
| `lock` | 19434 | `handwork` |
| `plate` | 19435 | `handwork` |
| `door` | 19436 | `door` `pull` `hands` `knock` `sneak` |
| `gate` | 19437 | `gate` |
| `slider` | 19438 | `slider` |
| `hatch` | 19447 | `hatch` `trapdoor` |
| `pump` | 19431 | `pump` |
| `cupboard` | 19439 | `cupboard` |
| `curtains` | 19440 | `curtains` |
| `candle` | 19441 | `candle` |
| `hearth` | 19442 | `hearth` |
| `blind` | 19443 | `blind` |
| `wardrobe` | 19444 | `hide` |
| `casement` | 19445 | `window` |
| `sash` | 19446 | `window` |

Their options: `opens: 1` (P 2054), `locked` with a key, `drawer: 1, 2` (P 2901), `flip`, `hole` (P 2889), `crack` (P 3004), `latch` (the candle and the hearth), `work()` with no hand (P 2777), a fixture of the page's own (`pgStand`, `pgPlinth`, `pgIronDoor`: P 1950, 1957). Shown nowhere: `latch` on a button or a plate; `dir`. **There is no chest among them** (part 3).

### 2.6 Held poses and stances (E 5221-5223, 5364)

| state | where |
|---|---|
| `pose: 'cheer'` | the wheel. After three slimes the Wanderer plays the clip Victory in its place (P 3716) |
| `'hips'` | the wheel; the fidget that taps a foot |
| `'kneel'` | the wheel, `kneel` |
| `'crouch'` | crouching anywhere, standing still |
| `'block'` | `guard` |
| `'wave'` | the traveller's thanks at `kneel` (P 2111); his own wave is the gesture |
| `'down'` / `down: 1` | `log`, `drill`; under the clip Death_B on the Wanderer |
| `'twirl'` | T, the right mouse button, or a full turn of the stick; side `carry` |
| `'cast'` | **none** |
| `'guard'` (fists up) | **none**: the guard draws the sword on its first step (P 3723; probe: `pose block`) |
| `'die'` | **none**: out of hearts he plays the clip Death01 (P 3477) |
| `stance: 'ready'` | locked on (R, held near a slime, the sparring partner, a mark) |
| `stance: 'guard'` | **none** |

### 2.7 The state's other words (sections 11 and 16c)

| word | where |
|---|---|
| `gait lean bank halt ground frame` | always on (P 3772) |
| `sprint`, `tired`, `pant` | a long sprint; START AS, breath spent |
| `limp` | on his last heart; START AS |
| `wade` | `shallows`* |
| `sheathe`, stow at the hip or the back | the slots |
| `mass`, `size` | START AS |
| `grade`, `camber` | `hills` |
| `climb` | `cliff`; `hang hangZ shimmy`: `roof`, `ledge_jump`*, `grip` |
| `pole poleSlide` | `poles`*; `balance`: `beam`* |
| `swing swingMove` | `rope_swing`, `monkey_bars`*, `zip_line`* |
| `swim afloat stroke room` | `bank`, `dive`; side `swim` |
| `crawl: 'knees'` | `beams` |
| `crawl: true` (on his belly) | the side course, down held and a step: no station asks for it, and no gap there is low enough to need it |
| `flip tuck aerial spin` | the roll, the flips, the twirl |
| `dive slide` | `bonk`; `slam`: side `pound_it`; `leap` (the long jump): **no station** |
| `reach` (arms up, a knee lifted) | side `wall_jump` |
| `skid` | the stick thrown back at a run |
| `push pull gripZ` | `crates`*, `blocks`, `drag` |
| `wallslide` | side `wall_jump` |
| `teeter` | side `jumps`; any edge of the yard |
| `look` | side course, up held: no station; the glance |
| `stretch tap sit doze` | left alone 4 s and more; no station |
| `flail` | a fall from the roof or the tower |
| `hold toss` | `slimes`* (pots); side `carry`; `spring`: `slimes`* |
| `dash` | side `dash` |
| `point`, with `aim` (a gun held out) | **none** |
| `expr` | `shout` and `wince` come by themselves; `smile` and `angry` nowhere (a face is four pixels) |
| `tilt`, `roll` | `roll`: the shoulder against a post, `lean`; `tilt`: none, a game's own |
| `run` in place | running at the slide from below (`slide`, its fourth line) |
| `act actBeat actU actSide` | the bench's "hold a moment of it" |
| `handR handL footL footR` (contacts) | the house, the cottage, the rides |
| `lookAt` | everywhere: `notice` (P 3306) |
| `duck` | `beams`; `hidden`: `hide`; `hitFrom hitK`: `drill`; `startleFrom`: `startle`; `guardHitFrom`: `guard` |
| `brace` with `braceBy` wind, belt, water, floor | `wind`, `belt`, `current`, `lift`*, `raft`* |
| `brace` with no way (the ground shakes) | **none** |
| `rideX rideY rideTurn seatLean seatBank seatGive seatHold astride` | `cart`, `horse`, `boat` |

### 2.8 The ground body's switches and calls (`E.Mover`)

On from the start (P 3299): `acrobatics grab lively hitSides clearance crouchSlide forces rollOn swingDive sidle swim swimUnder ledge shove staminaMax poles rails analog crawl wade cut bonk airSteer landBySpeed twirlSpin walkOff hillSlide traction brace gripSlip kickOff plunge stumble hotGround breakfall guard cover aim setDown riseRunning`, with `ladders` (P 3300) and `stairs` (P 3301). By place: `climbAny` at the cliff (P 3680), `glide` over the east field (P 3682), `crawl` off in the long grass so that a crouch sneaks (P 3685), `cover` in the street (P 3667), `shove: { grid }` by the stone blocks (P 3684).

| section | station | | section | station |
|---|---|---|---|---|
| 17e chain, long, backflip, turnflip, slam, wallkick | **none**: Keys & help | | 19 gripSlip, kickOff | `grip`, `cliff` |
| 17e dive | `bonk` | | 19b ladders | `ladders`, `trapdoor` |
| 17f grab | `slimes`* | | 19c plunge | `bank` |
| 17g push, teeter, fidget, fall, tired | no station; `beam`* for balance | | 19d stumble | `kerb`, `wire`, `drops` |
| 17h, 19g hits | `drill` | | 19e hotGround | `coals` |
| 17i swim, 19i swimUnder | `bank`, `dive`, `current` | | 19f breakfall | `log` |
| 17j ledge | `ledge_jump`*, `roof`, `measure` | | 19h clearance | `beams` |
| 17k stomp | `slimes`* | | 19j carry, drag | `carry`, `hands`, `drag` |
| 17l twirl | Keys & help; the spin jump **none** | | 19k sheathe | the slots |
| 17m shove | `crates`*, `blocks` | | 19l crouchSlide | `beams` |
| 17n swing | `rope_swing` | | 19m faceTo | **none** |
| 17o poles | `poles`* | | 19n forces | `wind`, `belt`, `current` |
| 17p rails | `monkey_bars`*, `zip_line`* | | 19o rollOn | `drops` |
| 17q analog, lock | `ring`; the lock: Keys & help | | 19p swingDive | `rope_swing` |
| 17r cut | any jump | | 19q sidle, squeeze | `sidle`, `squeeze` |
| 17s bonk | `bonk` | | 19r riseRunning | anywhere, the stick held |
| 17t airSteer | any jump | | 19s cover | `cover` |
| 17u landBySpeed | `drops` | | 19t bump | `bump` |
| 17v walkOff | `drops` | | 19u startle, lookBack | `startle`, `lookback` |
| 17w, 17x slope, slide | `hills`, `slide`, `lip`, `icehill` | | 19v kneelAt, workAt, leanOn | `kneel`, `counter`, `lean` |
| 17y traction | `rink`, `mud`, `oil` | | 19w read, examine, sweep | `read`, `sweep` |
| 17z brace | `lift`*, `raft`* | | 19x guard | `guard` |
| 17c climb, vault, hop, gap, takedown | `measure`, `vault`, `terrace`, `gap`, `takedown`, `climbdown` | | 19y setDown | `setdown` |
| 17c climbAny, glide | `cliff`, `glide`, `fan`* | | 19z seat, 19a aim | 2.10; `aim` |

**Never used by the page** (counted by `rg`): `faceTo(`, `tremor`, `breathMax`, `takeCover(`, `leaveCover(`, `offer`/`accept` or `handOver(..., { arms: true })`, `carrySide` by hand, `moves`, `tire.hang|pole|rail|swing|swim`, `lockStance`, a pole or a rail that moves, `perch: false`.
**Used, but one option of it never shown**: `drag()` takes "a body knocked down" (E 15669) and `carry: 'arms'` "a body" (E 15660): the page has a sack and a boulder.

### 2.9 The side body (`E.Platformer`)

On (P 1361): `crouch ledge wallJump acrobatics lively grab hitSides twirlSpin gripSlip kickOff rungs plunge breakfall`; by place (P 1355, 1374): `momentum airJumps dash wallCling`.

| switch or move | where |
|---|---|
| ledge, wall jump and slide, ladder, one-way planks, momentum (roll, charge), air jump, dash, cling, rope, bars, swing, swim, crumble, spring, ice, belt, stomp, twirl, grab, double jump, pound | a station each |
| `knock({ down: true })`, the fall, the get-up (16d) | **none**: only a slime hits him there, at a stagger's weight (P 1450; tried in Node: `downed` stays false) |
| `breakfall` (16h) | **switched on and unreachable**: nothing throws him down |
| `gripSlip` (16g) | **switched on and unreachable**: nothing hits him on a hold |
| `riseRunning` (19r) | **off**: the owner's open call 11 (`docs/HANDOFF-MOVES.md` 1979) |
| the belly crawl under a gap (`crouch`) | no gap; his dash's roof is 32 up and he is 28 |
| triple, long, backflip, side flip | work; no station, no how-to, no row in the help (P 1274) |
| tile kind `hazard` | none on the course |

No action, gesture, fixture, seat, guard, aim or cover on this body at all: left until a side-view game needs them (`docs/HANDOFF-EVERYDAY.md`, F1).

### 2.10 Seat options (19z)

| option | where |
|---|---|
| `on at legs` | every seat |
| `facing` | `boat` (his back to the way it goes: P 2535) |
| `astride` | `horse` |
| `hands` (both) | `cart`, `horse`, `boat`. One hand held and one free: none |
| `out` | the table's chairs, the range's bench, the wardrobe, the boat's shore |
| `reach` | by the call (P 2540, 3010) |
| `keep` | `hide` |
| `front` | `chair`, `seat` |
| `tuck` | `table`, `meal` |
| `lie` | `bed` |
| `inside`, `hidden` | `hide` (a wardrobe; no barrel, no crate) |
| what he does seated: eat, drink | `meal`; read, examine, point, shrug, give on a seat: possible, not asked for |
| a blow, an aim or a throw from a seat | none, **and none in the engine**: the body does not aim from a seat (E 17513; tried on a real body: `aiming` stays false), and a blow given to a seated figure is not seen at all, the seat's pose holding the whole of him (`evp/pics/holds2.png`). A rider cannot fight |

### 2.11 Carried things (17f, 19j, 19y)

Over the head: the pots and a dizzy slime (`slimes`*), the parcel (`setdown`). In one hand: the lantern, the jug (`carry`, `hands`). In both arms: the boulder, the cask, the sack (`carry`, `setdown`, `hands`). Set on a table or a shelf: `setdown`. Thrown at a place: `aim`'s ball is the aim, not `toss({ at })`. Hand to hand with one hand: `carry`, both ways; with two arms: **none**. Dragged: `drag`, a sack.

### 2.12 Where the Wanderer shows a clip and not the engine's picture

| moment | clip | P line | the engine's own |
|---|---|---|---|
| thrown down | Death_B | 3699 | `down: 1` |
| getting up | LayToIdle | 3700 | `getUp` |
| landing hurt | Land_Three_Point | 3695 | `land` over 1 |
| out of hearts, and up again | Death01, LayToIdle | 3477-3478 | pose `die`, `getUp` |
| the old bench | Sitting_Enter, _Idle_Loop, _Exit | 3490-3497 | a seat with `front` |
| the pond's lever | Interact | 3620 | the fixture `switch` |
| listening, nodding | Idle Listening, Head Nod | 3619, 3601 | gesture `nod`; no listening pose |
| three slimes | Victory | 3716 | pose `cheer` |
| the tree, the rod | TreeChopping_Loop, Fishing_* | 3513-3571 | nothing |
| the villager | Idle_FoldArms_Loop, Idle_Talking, Wave_Hello | 3266-3270 | nothing, nothing, gesture `wave` |

So a builder who judges the engine's fall and its get-up by the Wanderer judges a capture he will not have unless he loads the set.

---

## 3. The reverse: what the page does with code of its own

### 3.1 Wanted in the engine

| what | P lines | why a game maker wants it | as what | size |
|---|---|---|---|---|
| **A chest**: he kneels in, lifts the lid, turns to the camera with what was inside held high | poses `reach` 109, `aloft` 259; 3471, 3604-3612; `pgChestOpen` 3120 | the most common thing in any adventure. `E.FIXTURES` has none (E 19427-19447) and `E.SHAPES.chest` has no lid to move; section 11j's header has one only as an example (E 7955) | `E.FIXTURES.chest` (way `lift`, `stays: true`, a shape with `t`), and a gesture `aloft` with an item in the hand (it reads very well: `evp/pics/pgposes.png`) | S |
| **The bow in his hands**: two limbs, the string to his fingers, the nocked arrow | weapon `swordbow` 151-185, `bowStep` 3237 | section 19a aims a bow the engine does not draw ("a game's to draw", E 17533). Twelve lines everyone would write again | `E.Humanoid.weapons.bow`, driven by the state's `aimBow` | S |
| **The wound-up blow**: knees bent, chest turned away, the blade trailing, light running up it | pose `coil` 140; 3729-3741; the glint 153-158 | a held attack is standard in action games; `E.Attack` has no held wind-up | a pose `coil`, or `E.Attack.hold()` with `charge` 0 to 1 | S |
| **The reel** (dizzy after a parry) | pose `pgDizzy` 2235; the stars 2460 | the engine says what a parry is and leaves what it does to the striker to the game (E 16960) | a word `dizzy` 0 to 1 with a bigger sway than the page's (it moves the head three pixels: weak without the stars) | S |
| **A tool's swing** (the axe): wound up, struck, wrenched free, on a clock with a hit in it | pose `chop` 188, the axe 243-258, the rhythm 3502-3530 | wood, ore, hoeing, hammering, digging are one loop with another end | an action `swing` with beats and a `hit` cue, a contact on the thing | M |
| **"Take the last steps, then do it"** | `stepTo` 1977, `hs.want`, `cs.want`, `k.want`, `rideWant`, `reachFor`: the same dozen lines five times (1971-1984; 2078, 2939, 2855, 2641, 1790) | a press made at a run is never lost. Only seats and `workAt` walk up by themselves in the engine | `hero.approach(thing, then)`, or `operate(thing, { walk: true })` | S |
| **The way down by a button** | `downAt` 3163, `DOWN` 3152, 3621 | `climbUp` reversed, but finding the edge, the foot and the ledge back is twenty lines | `hero.climbDown()` | S |
| **Fishing**: the rod drawn back by the trigger, cast, bite, reeled in | pose `fish` 202, 3531-3589, the rod and the line 219-250 | a farm or a story game wants it whole | a module, `engine/modules/fishing.js` | M |
| **A lamp held out before him** | `E.ACTIONS.pgLamp` 284 | a torch in the dark; `carryHand` holds a thing low at his side, where its light does not lead | a third way to carry in one hand: `carry: 'torch'` | S |
| **Rides that drive**: gathering way, braking, turning by speed, stopping for people, sliding along a wall | `rideStep` 2555, `rideFits` 2545; the horse's gaits 2506-2512 | `E.seat` is the rider's half; the ride's half is here | a module `ride.js`; the horse's legs (walk, trot, gallop) with it | M |
| **People who walk a round and make way** | `crowdAt` 2209, `folkStep` 2244 | any town | a module, or an example in the guide | M |

### 3.2 A game's own, and right where it is

The hearts and the knock-out (3473), the slimes and pots, the raft and the lift, the gusts' clock (1744), the coals' brazier (1803), the trip wire (1816), the swinging log and weight (1659, 3276: two pendulums, one of them would do), the drill (1680), the sparring partner's telegraph and flash (2274), the cannon (2301), the lookout (2378), the wardrobe's and the kitchen's order of parts (2775, 2828: decided so in `docs/HANDOFF-EVERYDAY.md`, B2), the meal (2969), the dog (2329, 2347: drawn with Emberdeep's beast brushes, so not the engine's to take), the circuit, the ring, the sheet, the skeleton, the bench.

### 3.3 The engine's by now, and still the page's (could go)

| what | P lines | the engine's |
|---|---|---|
| the old bench: his walk to it, turn, sit, get up, pose `seat`, three clips | 130, 3482-3500 | a seat with `front` (19z), as the range's bench and the bedroom's chair are |
| the pond's lever, pose `touch` | 121, 3603-3607 | `E.FIXTURES.switch` |
| `pgKneel` | 272 | pose `kneel`, `kneelAt(true, { time })` |
| `pgWave` | 290 | gesture `wave` |
| pose `reach` with `reachLow` 1 (the herb) | 109 | `hero.reach([x, y, 1])`: the knees give by themselves (E 19402) |
| turning to the villager | 3591-3600 | `hero.faceTo(vill)` (19m), which nothing shows |

`pgWave` and `pgKneel` are used by the bench's own tests (`tools/ed-playground-test.mjs` 2064, 3278).

---

## 4. The captured clips

329 clips in three libraries (`HERO` and `YARD` are cut from them). Q = QUATERNIUS, M = MESH2MOTION, C = CMU; a blank in a name is written _. Every one is in one of the two lists.

### 4.1 Motions that neither the engine nor the playground has (108 clips, 17 themes)

| theme | clips | does it read from above at 30 pixels (looked at: `evp/pics/c1..c9.png`) | the closest today | worth it |
|---|---|---|---|---|
| **A dodge that is no roll** (7) | M:Dodge_back, _left, _right (and _RM), C:Cartwheel | aside: yes, strongly (he drops to half his height, one leg long). Back: a little (a leg out, a hop); it wants more. The cartwheel: strongly | `roll` (E 12030), the backflip (a jump) | **yes** |
| **Falls that are not on the back, and up from them** (5) | C:Fall_On_Face, C:Get_Up_Face_Down, C:Get_Up_From_Side, M:Death_A (on his side), M:Death_C (rolls over) | yes, strongly: no face to be seen, the arms under him, the push up on them | `down: 1`, always the back (E 5755); `getUp` | **yes** |
| **A shield, and a guard that breaks** (8) | Idle_Shield, Shield_OneShot, Shield_Dash_RM, Idle_Shield_Break (Q and M) | the hold does not (an arm across the chest) but with a shield drawn on it; the charge does (low, an arm flung back); the break does (the arm out, off his heels) | `guard` (19x): the weapon upright, and it never breaks (E 16950) | **yes**, the break first |
| **A dash that strikes** (2) | Q and M:Sword_Dash_RM | yes, strongly: head at the waist, both arms wide | `slash` at a run; `thrust` lunges 3 units | **yes** |
| **Tools** (10) | Farm_Harvest, _PlantSeed, _Watering (Q and M), C:Dig, C:Rake_Leaves, C:Chop_Wood, C:Wash_Window_Loop | dig, harvest, plant: yes (bent double, down on the ground). Raking: a little. Chopping over the head: yes. Watering: not without the can and the water. The window: an arm up | `chop` (the page's), `kneelAt`, `sweep` | **yes**, as one loop |
| **Fear** (1) | C:Duck_Thrown_Object | yes, strongly: a ball on the ground | `startle`, the hands of `headHit` | yes |
| **Rest on the ground** (1) | M:Meditate | yes: a small triangle | the fidget `sit`, after 21 s left alone | yes |
| **Talk** (11) | Idle_Talking, Sitting_Talking, Idle_FoldArms, Idle_Listening, Idle_TalkingPhone, Idle_Rail_Call | folded arms: a little. The rest: no (a hand moves two pixels). Talk wants gestures larger than life | `nod`, `shrug`, `beckon`; arms folded only against a wall (`leanWall`) | yes, written, not taken from the clips |
| **A door kicked in** (1) | M:Kick_Breach | a little: a leg out for a fifth of a second; the door says the rest | the shoulder at a sprint (24) | yes, with the kicks |
| **Power, flight, floating** (5) | M:Power_Up, Levitate_Entrance, Levitate_Idle, Flying_Forward, Flying_Forward_Super | flying: strongly. Floating: by the gap to his shadow. Gathering power: a crouch that shakes; the glow does the rest | `glide` (a sail over him) | later, with magic |
| **A gun fired and loaded** (4) | Pistol_Shoot, Pistol_Reload (Q and M) | not by the body: by the flash and the barrel | `point`, `aim` | with the gun |
| **Cold, sickness** (2) | M:Shivering, C:Hurt_Stomach_Walk_Loop | shivering: yes, hunched and small. The stomach: a little | `limp`, `pant` | later (the plan's own list) |
| **Feelings and signs** (8) | M:Angry, Help_Two_Arms, Confused, Insult, Reject, Salute, C:Curtsey, C:Shake_Hands | anger (both arms flung wide) and the call for help (both overhead): yes. The curtsey dips: a little. Salute, confused, insult, no with crossed arms, a handshake: no | the eleven gestures; a salute is the manual's example (E 7613) | two of them |
| **Dances** (8) | Dance_Simple, _Charleston, _Body_Roll, _Reach_Hip, C:Salsa_Loop, C:Charleston_Loop, C:Breakdance_Helicopter, Q:Dance_Loop | the Charleston, the body roll and the breakdance: yes; the simple one and the salsa: hardly | none | as clips; left out of the plan |
| **Exercise and sport** (6) | M:Jumping_Jacks, Pushup, Golf_Drive, Golf_idle, C:Jumping_Jacks_Loop, C:Hop_One_Foot_Loop | jacks and push-ups: strongly; golf: no | none | as clips |
| **A gait of one's own** (9) | M:Run_Anime, Run_Stealth, Walk_Large, NinjaJump_* (Q and M) | the ninja run (low, arms back): yes; the heavy walk: a little | `mass`, the rig's `hunch`, `lean`, `stride` | no |
| **Monsters** (20) | Zombie_* (Q, M, C), M:Zombie_Rise, M:Zombie_Yell, C:Frankenstein_, Gorilla_Walk_Loop, Bear, Chicken, Devil, Dragon, Ghost, Monkey, Robot | the shamble, the stiff arms, the knuckle walk and the rise from the ground: yes | `hunch`; `claw` | for Emberdeep, not for the hero |

### 4.2 What the other 221 show, and what has it

| the engine's or the playground's | clips | |
|---|---|---|
| reference pose | Q:A_TPose, M:Rest_Pose | 2 |
| pg chest (reach, aloft; a hatch lid is opLift) | Q:Chest_Open, M:Chest_Open | 2 |
| climbUp | Q:ClimbUp_1m_RM, M:ClimbUp_1m_RM | 2 |
| eat, drink (11n) | Q:Consume, M:Consume, M:Consume_Item, C:Drink_Water | 4 |
| crouch, sneak (17c) | Q:Crouch_Fwd_Loop, Q:Crouch_Idle_Loop, M:Crouch_Idle, M:Crouch_Walk, M:Walk_Stealth, C:Crouch_Walk_Loop, C:Sneak_Loop | 7 |
| seat with hands (19z) | Q:Driving_Loop, M:Driving | 2 |
| kneelAt, work (19v) | Q:Fixing_Kneeling, M:Fixing_Kneeling, C:Search_Ground | 3 |
| hurt by side and weight (19g) | Q:Hit_Chest, Q:Hit_Head, M:Hit_Chest, M:Hit_Head | 4 |
| knock down (17h), its own fall on the back | Q:Hit_Knockback, Q:Hit_Knockback_RM, M:Hit_Knockback, M:Hit_Knockback_RM, M:Death_B | 5 |
| pose 'die' (11): a stagger, the knees give, he topples onto his back | Q:Death01, M:Death_D | 2 |
| getUp (17b) | Q:LayToIdle, M:LayToIdle, C:Get_Up_From_Back | 3 |
| idle, glance, tap, stretch (17g) | Q:Idle_Loop, M:Idle_A, M:Idle_Subtle, C:Waiting_Loop, C:Looking_Around, C:Stretch_Yawn | 6 |
| gesture 'no' | Q:Idle_No_Loop, M:Idle_ShakeOff | 2 |
| gesture 'nod' ('yes') | M:Head_Nod, Q:Yes, M:Yes | 3 |
| gesture 'wave' | C:Wave_Hello, M:Help_One_Arm | 2 |
| gesture 'shrug' | C:Shrug | 1 |
| gesture 'bow' | M:Greeting | 1 |
| pose 'cheer', the yard's Victory | M:Victory, M:Victory_Fist_Pump, M:Cheer_One_arm, M:Cheering_Two_Hands | 4 |
| leanTop (19v) | Q:Idle_Rail_Loop, M:Idle_Rail | 2 |
| operate (24), contacts (11j) | Q:Interact, M:Interact | 2 |
| reach (24) | Q:PickUp_Table, M:PickUp_Table | 2 |
| walk, jog, run, sprint: the natural gait (17q) | Q:Jog_Fwd_Loop, Q:Sprint_Loop, Q:Walk_Loop, M:Jog, M:Sprint, M:Walk, M:Run_Female, M:Walk_Female, C:Run_Loop, C:Walk_Loop, Q:Walk_Formal_Loop, M:Walk_Formal | 12 |
| lock: aside and back with his face to it (17q) | M:Strafe_left, M:Strafe_right, M:Walk_Backwards, C:Walk_Backwards_Loop | 4 |
| stepping round on the spot, faceTo (11, 19m) | M:Turn_Left_180, M:Turn_Left_90, M:Turn_Right_180, M:Turn_Right_90 | 4 |
| jump, land, landBySpeed (17c, 17u) | Q:Jump_Land, Q:Jump_Loop, Q:Jump_Start, M:Jump_2, M:Jump_2_RM, M:Jump_air, M:Jump_Land, M:Jump_Start, M:Land_Three_Point, M:Run_Jump, C:Run_Jump_Over | 11 |
| backflip, turnflip, dive and roll out, slam (17e) | M:Backflip, C:Backflip, C:Jump_Twist, C:Dive_Roll, M:Attack_Ground_Pound | 5 |
| roll (17b) | Q:Roll, Q:Roll_RM, M:Roll, M:Roll_RM | 4 |
| skid (17q) | C:Run_Quick_Stop | 1 |
| duck (19h) | C:Duck_Under | 1 |
| hipSlide (19l) | Q:Slide_Start, Q:Slide_Loop, Q:Slide_Exit, M:Slide, M:Slide_Exit, M:Slide_Start | 6 |
| push, pull (17m) | Q:Push_Loop, M:Push | 2 |
| carryArms (19j) | Q:Walk_Carry_Loop, M:Walk_Carry, C:Carry_Heavy_Box, C:Pick_Up_Box | 4 |
| sit, seat (19z) | Q:Sitting_Enter, Q:Sitting_Exit, Q:Sitting_Idle_Loop, M:Sitting_Enter, M:Sitting_Exit, M:Sitting_Idle, C:Sit_Down_Get_Up | 7 |
| a bed (19z: lie), doze | M:Sleeping | 1 |
| swim, treading, swimPitch (17i, 19i) | Q:Swim_Fwd_Loop, Q:Swim_Idle_Loop, M:Swim_Fwd, M:Swim_Idle, C:Breaststroke_Loop | 5 |
| ladder, wall, ledge, pole (19b, 17c, 17j, 17o) | M:Climb_Ladder, M:Climb_Wall, M:Ledge_Hang, M:Pipe_Climb, M:Ladder_Idle, C:Climb_Ladder | 6 |
| glide (17c) | M:Glide | 1 |
| pant (17g), limp (17q) | M:Kneeling_Tired, M:Tired_Hunched, M:Idle_Hurt, C:Wounded_Walk_Loop | 4 |
| aimBow (19a) | M:Bow, M:Bow_Pull_Back, M:Bow_Pull_Hold, M:Bow_Release | 4 |
| aimThrow (19a), E.MOVES.throw | Q:OverhandThrow, M:OverhandThrow, M:Throw_Object | 3 |
| guard, pose 'block' (19x) | Q:Sword_Block, M:Sword_Block | 2 |
| sweep (19w) | C:Sweep_Loop | 1 |
| the page's own chop and fish | Q:TreeChopping_Loop, M:Chop_Tree, M:Fishing_Cast, M:Fishing_Catch, M:Fishing_Reel, C:Fishing | 6 |
| slash, backslash, stance 'ready' (E.MOVES) | Q:Sword_Attack, Q:Sword_Attack_RM, M:Sword_Attack, M:Sword_Attack_RM, Q:Sword_Idle, M:Idle_Sword, Q:Sword_Regular_B, Q:Sword_Regular_B_Rec, M:Sword_Regular_B, M:Sword_Regular_B_Rec | 10 |
| E.MOVES, engine only (no station): thrust, overhead | Q:Sword_Regular_A, Q:Sword_Regular_A_Rec, Q:Sword_Regular_C, Q:Sword_Regular_Combo, M:Sword_Regular_A, M:Sword_Regular_C, M:Sword_Regular_C_RM, M:Sword_Regular_Combo, C:Sword_Lunge | 9 |
| E.MOVES, engine only (no station): fists | Q:Melee_Hook, Q:Melee_Hook_Rec, Q:Punch_Cross, Q:Punch_Jab, M:Melee_Hook, M:Melee_Hook_Rec, M:Punch_Cross, M:Punch_Jab, M:Fighting_Left_Jab, M:Fighting_Right_Jab, C:Boxing_Jab, C:Punch_Combo, C:Stepping_Punch | 13 |
| E.MOVES, engine only (no station): kicks | C:Front_Kick, C:Roundhouse_Kick, C:Side_Kick, C:Jump_Kick | 4 |
| engine only (no station): pose and stance 'guard' | Q:Punch_Enter, M:Fighting_Idle, C:Boxing_Guard_Loop, M:Defend, C:Block_Combo | 5 |
| engine only (no station): pose 'cast', E.MOVES.cast | Q:Spell_Simple_Shoot, M:Spell_Simple_Shoot, M:Two-hand_Blast, Q:Spell_Simple_Enter, Q:Spell_Simple_Idle_Loop, Q:Spell_Simple_Exit, M:Spell_Simple_Enter, M:Spell_Simple_Idle, M:Spell_Simple_Exit | 9 |
| engine only (no station): the gun, point and aim | Q:Pistol_Aim_Down, Q:Pistol_Aim_Neutral, Q:Pistol_Aim_Up, Q:Pistol_Idle_Loop, M:Pistol_Aim_Down, M:Pistol_Aim_Neutral, M:Pistol_Aim_Up, M:Pistol_Idle | 8 |
| engine only (no station): the leap's cut, plunge and overhead in the air | M:Sword_Attack_Air_Vertical | 1 |
| the page's own pgDizzy (the sparring partner's) | M:Dizzy | 1 |
| the page's own pgLamp (the bench's) | Q:Idle_Lantern_Loop, M:Idle_Lantern, Q:Idle_Torch_Loop, M:Idle_Torch | 4 |
| the side body alone: crawl on his belly (16c) | M:Crawl, M:Crawl_RM | 2 |

Forty-nine of these show a thing the engine has and **no station shows** (the rows "engine only"): the fists, the kicks, the guard with bare fists, the cast, the gun, the leap's cut, the thrust and the overhead.

### 4.3 Beyond the sets

The raw CMU library (`src/mocap/catalogs/cmu-takes.tsv`, 2,548 takes) has more on the themes above, uncut: 47 takes with a cartwheel, 52 with a kick, 51 with a punch, 2 digging, 20 side steps, 15 on stairs, 7 on tiptoe, 6 drunk, 8 laughing, 3 handstands. No take has a shield, a dodge, a clap or a jump rope in its words. I counted words; I looked at none.

---

## 5. The gaps, one by one

Score: how much the playground lacks without it, 1 to 10. Size: S a table, a pose or a station; M a section of its own; L more than that. "Station" says where it would stand; the yard is 86 by 80 cells and its south-east (the range, columns 58 to 83, rows 41 to 55) and the cottage's garden (rows 72 to 78) have open ground.

### 5.1 Getting up as a body does  (score 8, size S)

- **The body:** From flat on his back he draws his knees up and sits, a hand behind him on the floor; puts one foot under him; goes up over that knee with a hand on it, and stands. The beats and the 1.02 seconds stay as they are (lie, sit, kneel, stand).
- **Who needs it:** Every game with a knockdown: it is the longest single look a player gets at him.
- **Does it read:** Looked at. Today's reads as a board tipped up from the head end; the captured LayToIdle at the same size reads as a man getting up (bent knees, a hand on the floor).
- **The closest today:** E.ACTIONS.getUp (17b, engine line 12064). Its sit beat only takes `down` from 1 to .45 on a straight body. The Wanderer hides it in the yard under the clip LayToIdle (93-playground.js 3700); the sentry, the sparring partner and the traveller show it.
- **Station:** log, drill, guard as they are; and the clip taken off the Wanderer there. Tried in the scratch folder: `sit: true` in the sit beat with `down` going to 0 is most of it.
- **Emberdeep:** The hero himself gets up by it after every crushing blow (20-hero.js 142): the mend shows in the game at once, with nothing else touched.

### 5.2 Fists and kicks: he fights with his hands  (score 8, size M)

- **The body:** With the blade put away his fists come up. Presses throw a jab, a cross and a hook, each a step with the shoulders turned into it; held, a haymaker, the arm back past the shoulder and the whole trunk thrown behind it. Out of a run, a crouch or a jump it is a leg: a front kick (knee up, then out), a sweep at the ankles, a flying kick; a roundhouse closes the string.
- **Who needs it:** Brawlers and fighting games; stealth (no noise, no blood); any adventure where he is disarmed.
- **Does it read:** Looked at. Roundhouse, sweep, kick and flying kick read (a leg well outside the outline); haymaker, hook and uppercut a little; jab, cross, elbow and knee hardly (an arm of four or five pixels), so the punches need their step and a spark at the fist.
- **The closest today:** E.MOVES jab, cross, hook, uppercut, haymaker, elbow, kick, roundhouse, sweep, flyingkick, knee, axekick (engine 6518-6530) and pose and stance `guard` (5367): all built, none on any station. Put away, the attack button draws the sword (93-playground.js 3632), and the fourth quick slot is empty (748).
- **Station:** a fourth thing in the empty slot, "Fists", and a straw man in the south field; a sparring partner who also fights with his hands.
- **Emberdeep:** The skills and the monk have them already (Thunder Fists, the kick, the uppercut). New: while his thrown blade is out of his hand his basic attack is fists, so Blade Throw has a price.

### 5.3 The blade's cut by how he stands: from above, in a run, from a crouch, with both hands  (score 8, size S)

- **The body:** Pressed in the air he brings the blade down over his head and lands in it; with crouch held he turns it point down and drops on it. Out of a run or a roll he lunges, point first. Out of a crouch he cuts upward and leaves the ground with it. Held from a stand, both hands go over the head and come down together.
- **Who needs it:** Every action game with a sword: it is what makes one button five moves.
- **Does it read:** Looked at. Overhead (standing and in the air), rising, two-handed and thrust read best of all attacks: the blade is a line against the ground. The plunge does not on a standing body; it needs the drop.
- **The closest today:** E.MOVES overhead, rising, thrust, plunge, twohand (engine 6511-6516). The new version's hero makes slash, backslash and spin alone (93-playground.js 3390); a press in the air is the ground's slash (seen on the built page); thrust and overhead show only inside the takedown (engine 12093).
- **Station:** the slimes' pen or a straw man, with a how-to line a cut.
- **Emberdeep:** His basic blade answers what he was doing, with no new button: out of a roll a thrust that runs one foe through and carries on, off a launch pad or a zip line an overhead that lands as a small slam.

### 5.4 A dodge that is a step: back, left, right  (score 8, size M)

- **The body:** With the stick let go the roll button is a hop back: the front foot pushes, both feet leave the floor, he lands a body's length off still facing what he faced. Locked on and pushed aside, he throws himself low that way, one leg long behind him, a hand near the floor, and is up in a third of a second.
- **Who needs it:** Duels, boss fights and shooters, anything with a lock-on: a roll turns him over and loses the turn to strike back; a step keeps both.
- **Does it read:** Looked at. Aside reads strongly (half his height, twice his width). The hop back reads a little: it wants more height, the trunk ahead of the feet, and dust.
- **The closest today:** `hero.dodge(dir)`, the action `roll` (engine 12030, 12332): over his head whichever way he goes; the backflip is a jump (17e). Clips Dodge_back, Dodge_left, Dodge_right.
- **Station:** the drill or the sparring partner (`drill`, `guard`), whose blows it is for.
- **Emberdeep:** The dodge with the stick let go: a step back that keeps his aim, costs less than a roll and can be struck out of at once; the roll stays the way through a crowd.

### 5.5 Falling on his face or his side, and getting up from there  (score 7, size M)

- **The body:** Hit from behind he pitches forward, his hands go out before him and he lands flat on his chest; hit from a side he goes down on that shoulder. Then he pushes up on both arms, draws a knee under him and stands, facing the way he fell.
- **Who needs it:** Any game with hits from all sides: he flies the right way today and lands the wrong way up.
- **Does it read:** Looked at. Strongly: no face, the arms under him, and the push up is a shape of its own.
- **The closest today:** `knock` with `hitSides` (19g) throws him away from the blow, and the figure lies face up whichever side it came from ("rotate the whole skeleton backward", engine 5755; drawn from four sides: evp/pics/knock.png). Clips Fall_On_Face, Get_Up_Face_Down, Get_Up_From_Side.
- **Station:** drill (its second line already promises it).
- **Emberdeep:** A foe felled from behind lies on its face and takes longer to rise; the hero turns to every blow, so his own fall can stay.

### 5.6 A guard that breaks, and a body that reels  (score 7, size S)

- **The body:** One heavy blow too many on the guard throws the weapon arm up and out, the trunk back and a foot behind: a third of a second wide open. Reeling, after that or a parry, the trunk goes round over the hips, the head a beat behind it, the arms hanging, until he shakes it off.
- **Who needs it:** Any game with a guard and a parry: it is what they win and what they cost.
- **Does it read:** Looked at. The break reads (an arm flung out of the outline). The reel hardly: the page's moves the head some three pixels, the captured one less; it wants twice the sway, and stars.
- **The closest today:** The guard of 19x never breaks (engine 16945-16953). The reel is the page's own pose pgDizzy, worn by the sparring partner alone (93-playground.js 2235); the engine leaves both to the game (16960). Clips Idle_Shield_Break, Dizzy.
- **Station:** guard: the partner's heavy blow, met by a guard that has taken two already, breaks it.
- **Emberdeep:** Two rules that have no body today: a foe he could execute "reels" by a flickering outline (23-executions.js), and the Bulwark's broken guard is a word over its head (31-monsters.js, MON_shieldBlock).

### 5.7 A spell cast  (score 7, size S)

- **The body:** Both hands gather, go up over the head and are driven forward together as the spell leaves. Held, he stands with his hands out and the light between them for as long as the button is down. A quick one is a single hand thrust out, the other back.
- **Who needs it:** Half of all role-playing and action games; the engine's bodies can do it and a builder never sees it here.
- **Does it read:** Looked at. The arms over the head do, the hands before the chest do not; the light and what flies do the rest.
- **The closest today:** E.MOVES.cast (engine 6532) and pose `cast` (5364), the staff as a weapon (6327): built, shown nowhere in the playground (the Gallery's POSES reel has the pose). Clips Spell_Simple_*, Two-hand Blast.
- **Station:** the range: a staff on the bow's rack, a bolt at the three marks.
- **Emberdeep:** It has its casts. New: a spell held on for a stronger second beat, by a rune.

### 5.8 The jumps a run strings together, at a station  (score 6, size M)

- **The body:** A court where each jump has its reason: a gap six cells wide for the long jump, a ledge that only a chain's third jump or the backflip reaches, two facing walls to kick up between, a floor to pound through, a turn at speed into the side flip.
- **Who needs it:** Platformers of every kind; and it is the engine's showiest movement, which a visitor has to find in a list of keys.
- **Does it read:** Not looked at here; the moves plan filmed them from above (docs/HANDOFF-MOVES.md, Seen from above).
- **The closest today:** E.Mover's acrobatics (17e: chain, long, backflip, turnflip, slam, wallkick): on in the yard, taught only by Keys & help (93-playground.js 1268); the spin jump (17l) is named nowhere. On the side course the triple, the long jump, the backflip and the side flip are not even listed there (1274).
- **Station:** the range's east end or a new ground; no animation to make.
- **Emberdeep:** none: he has no jump.

### 5.9 A knocked-out body dragged off, carried, hidden  (score 6, size S)

- **The body:** After a takedown both hands take the body under its arms, he leans back and walks backward with it, its heels trailing. Let go, it lies there. In both arms it is a slow walk, the body across his chest.
- **Who needs it:** Stealth games; rescues; carrying a friend off a field.
- **Does it read:** Not looked at with a body; the plan calls the drag unmistakable, and a sack's is.
- **The closest today:** `hero.drag(thing)` takes "a body knocked down" (engine 15669) and `carry: 'arms'` "a body" (15660): the page has a sack and a boulder, and the sentry gets up after 2.2 seconds (93-playground.js 3286).
- **Station:** takedown: the sentry stays down until he is let lie, and the use button takes him.
- **Emberdeep:** A Warden taken down in silence and dragged out of the next one's sight keeps the alarm from being raised.

### 5.10 A shield on his arm  (score 6, size M)

- **The body:** The left forearm comes up across the chest with the shield on it and he walks behind it. A press drives it out from the shoulder. At a sprint he drops the shoulder behind it and charges, and what he meets is thrown.
- **Who needs it:** Knights, gladiators, any game with a sword and something in the other hand.
- **Does it read:** Looked at. The hold does not by itself (an arm on the chest): the shield drawn on it does. The charge reads (low, the other arm flung back).
- **The closest today:** the guard with pose `block`, the weapon held upright (19x); E.MOVES.bash (engine 6534), on no station. A figure has nothing for its left hand. Clips Idle_Shield, Shield_OneShot, Shield_Dash_RM.
- **Station:** guard, from a stand beside the sand.
- **Emberdeep:** The Bulwark and the Colossus have one drawn by hand. For the hero: an off-hand find that wards a blow while it is held.

### 5.11 A tool's work: dig, hoe, pick, plant, pull up, water  (score 6, size M)

- **The body:** Both hands on the haft: it goes back over the shoulder, comes down, bites, and is wrenched free, again at each press. A spade goes in under the foot and the earth is thrown aside. Planting and pulling up are a deep bow to the ground and a hand that comes up with the thing.
- **Who needs it:** Farming, mining, crafting and survival games: their main verb.
- **Does it read:** Looked at. Digging, planting and pulling up strongly (bent double, down at the ground); the swing over the head yes; raking a little; watering not without the can and the water.
- **The closest today:** the page's own chop at the tree (93-playground.js 188, 3502), `kneelAt` and `sweep`. No looped swing in the engine. Clips Dig, Chop_Wood, Rake_Leaves, Farm_Harvest, Farm_PlantSeed, Farm_Watering.
- **Station:** a bed of earth in the cottage's garden.
- **Emberdeep:** A seam of ore in the mine and a mound of loose earth: three swings, with the depth going on around him, for a shard or what lies under it.

### 5.12 A dash that strikes  (score 6, size S)

- **The body:** Out of a sprint or a roll he drops his head to his waist, both arms wide, crosses four cells low along the ground and cuts through what he passes; he comes up out of it at a skid.
- **Who needs it:** Action games and duels; the answer to a foe who keeps his distance.
- **Does it read:** Looked at. Strongly: the lowest and widest of the attacks.
- **The closest today:** a slash at a run is the standing one; E.MOVES.thrust lunges three units (engine 6513); the side body's dash has no blow. Clip Sword_Dash_RM.
- **Station:** the slimes, or a row of straw men.
- **Emberdeep:** Attack pressed in the last third of a roll: the roll ends in the cut. It would sit beside the Lunge, which costs ember.

### 5.13 The side course hits back  (score 5, size S)

- **The body:** Something there throws him down (he lies, gets up, or rolls out of it in time), something hits him on the ladder or the bars (a hand off its hold, then back), and one gap is low enough that he must go through it on his belly.
- **Who needs it:** Side-scrollers: four rules of that body are on or built and cannot be met.
- **Does it read:** Not looked at from the side here; the same poses are seen from above at the yard's log, grip wall and beams.
- **The closest today:** `knock({ down: true })` (16d), `breakfall` (16h) and `gripSlip` (16g), both switched on and out of reach (93-playground.js 1361, 1450); `crouch` with no gap for it; `riseRunning` off (the owner's open call 11).
- **Station:** a swinging log and a weight as the yard's, and a crawl way under the hill.
- **Emberdeep:** none.

### 5.14 Someone talking, and someone waiting  (score 5, size S)

- **The body:** Talking: one forearm up and the hand out and round, then the other, the weight going from foot to foot, the head nodding on the stress. Waiting: the arms cross on the chest and stay, a hip out. The same two on a seat.
- **Who needs it:** Every town in every game: they are what people do when nothing happens.
- **Does it read:** Looked at. Folded arms a little. The captured talk hardly: a hand moves two pixels. Written larger than life, the hand going out past the shoulder, it would.
- **The closest today:** the gestures (11f) have no talk and no folded arms; `leanWall` folds them against a wall alone (engine 16887). The villager's are captures (93-playground.js 3270). Clips Idle_Talking, Sitting_Talking, Idle_FoldArms, Idle Listening.
- **Station:** talk, and two of the street's people.
- **Emberdeep:** The town's people while they speak and while they wait; the same tables for a party at rest.

### 5.15 The ground shakes  (score 5, size S)

- **The body:** Feet apart, knees bent, both arms out and moving, for as long as the ground does and as hard; still again as it stops.
- **Who needs it:** Earthquakes, a giant's steps, a ship, a train, a collapsing hall.
- **Does it read:** Looked at. Yes: both arms leave the outline.
- **The closest today:** `mover.tremor` (17z, engine 14898): built, a number the game writes; the page never does.
- **Station:** the hand work's floor plate, or the cannon: stamped on, the ground shakes.
- **Emberdeep:** The Quake (depth 15): the floor shivers 1.1 seconds before each fissure (33-beasts.js 1447). He braces through that second, and so do the foes: the warning is in every body on the screen.

### 5.16 Down with his head covered  (score 5, size S)

- **The body:** He drops into a tight ball, knees to his chest, both arms over his head, trembles there, looks up, and rises.
- **Who needs it:** Horror, shooters under fire, townspeople in a raid; the hero under falling rock.
- **Does it read:** Looked at. Strongly: a ball on the ground.
- **The closest today:** the reaction `startle` (engine 16726), the hands of `headHit` (7500), a crouch. Clip Duck_Thrown_Object.
- **Station:** startle: crouch held as the cannon fires.
- **Emberdeep:** A frightened foe that gives up the fight; the town's people when a boss is heard from below.

### 5.17 On his belly, seen from above  (score 5, size M)

- **The body:** From a crouch he lies down flat and pulls himself along by his elbows, a knee drawn up at each pull; he stays as low as his chest is deep, and gets up only where there is room.
- **Who needs it:** Stealth, war games, vents and low tunnels.
- **Does it read:** Looked at. Strongly: his whole length on the ground.
- **The closest today:** `crawl: true` is the side body's alone (engine 10967); the ground body's crawl is on hands and knees, 12 high (19h), and the yard's fourth beam, 8 high, stops him (93-playground.js 1701). Clips Crawl, Crawl_RM. Its blade is not put away in that pose (seen in the picture).
- **Station:** beams: the last beam becomes passable.
- **Emberdeep:** none.

### 5.18 Sitting down on the ground to rest  (score 5, size S)

- **The body:** He folds his legs and goes down onto them, a hand on each knee, his back straight, and breathes; a hand to the floor and he is up.
- **Who needs it:** Campfires, waiting, meditation, healing by rest.
- **Does it read:** Looked at. Yes: a small triangle, unlike any other pose.
- **The closest today:** the fidget `sit`, which comes by itself after some 21 seconds alone (17g), and the state's `sit`; no call to do it. Clip Meditate.
- **Station:** the gestures' wheel.
- **Emberdeep:** A rest at a depth's way out: five breaths on the ground turn embers into life, broken by the first foe that sees him.

### 5.19 A gun in his hand  (score 5, size M)

- **The body:** The arm goes out level along the aim and up and down with it while his legs walk any way. A shot kicks the hand up and the shoulder back. To load, the gun comes to his chest and the other hand works at it.
- **Who needs it:** Shooters, westerns, science fiction.
- **Does it read:** Looked at. The aim does by the barrel. The kick and the loading do not by the body (captured): the flash and the sound carry them.
- **The closest today:** the weapon `gun` (engine 6317) with the state's `point` and `aim` (5374): built, on no station; no kick and no loading. Section 19a's aim knows a bow and a throw. Clips Pistol_*.
- **Station:** aim: a third thing beside the bow and the ball.
- **Emberdeep:** none.

### 5.20 A door kicked in  (score 5, size S)

- **The body:** Square to the door he brings the knee up to his chest, drives the leg out flat at the latch, the door flies open, and he comes down through it.
- **Who needs it:** Action and police games; a locked door with no key.
- **Does it read:** Looked at. A little: the leg is out for a fifth of a second; the door flying says the rest.
- **The closest today:** the shoulder at a sprint (24), which a locked door stops (engine 19370); E.MOVES.kick (6525), a foot contact (11j). Clip Kick_Breach.
- **Station:** locked: a second way in.
- **Emberdeep:** A walled-up side room: kicked in it wakes the pack behind it, opened by its lever it does not.

### 5.21 Turning to face whom he talks to  (score 4, size S)

- **The body:** His head goes to the other at once, the shoulders a moment after, then the feet come round in two steps, half the way each.
- **Who needs it:** Any game with talk or trade.
- **Does it read:** Looked at, on a real body. A little: the head and the chest are round before the feet have stepped; it is small, and it is what makes two people look at one another.
- **The closest today:** `hero.faceTo(npc)` (19m, engine 15935): built; the page turns him to the villager with code of its own (93-playground.js 3591-3600), so only the bench shows it.
- **Station:** talk: the page's own easing taken out.
- **Emberdeep:** The town: he turns to whoever speaks, and they to him.

### 5.22 Gathering power  (score 4, size S)

- **The body:** Low on bent knees, fists clenched at his sides, the chest pulled down over them and shaking harder as it builds; let go, he throws himself open.
- **Who needs it:** Charged attacks, transformations, a shout.
- **Does it read:** Looked at. The crouch does; the shaking is a pixel, so the glow says how far.
- **The closest today:** the page's own `coil` for the spin cut (93-playground.js 140), pose `crouch`. Clip Power Up.
- **Station:** the slimes, with the held cut.
- **Emberdeep:** Warcry and Meteor, which wind up in a plain crouch today (27-skills-spells.js 852, 468).

### 5.23 Floating and flying  (score 4, size M)

- **The body:** He rises a hand's breadth, knees drawn up and one arm out, and bobs there; pushed on he lies flat along his way, arms ahead or at his sides, and banks into his turns.
- **Who needs it:** Superheroes, ghosts, mages, dream games.
- **Does it read:** Looked at. Flying strongly (flat, clear of his shadow); floating by the gap to the shadow alone.
- **The closest today:** the glide under a sail (17c), the rope's dive (19p); no flight of his own. Clips Levitate Entrance, Levitate Idle, Flying Forward, Flying Forward Super.
- **Station:** the east field, by the fan.
- **Emberdeep:** A spectral boss's second phase; the mage in the town, who hovers in a kneel today.

### 5.24 A cartwheel  (score 4, size S)

- **The body:** Aside at a run: one hand down, the other, both legs over in a wide V, and up, still going, with his face where it was.
- **Who needs it:** Acrobats, dancers, a dodge with style.
- **Does it read:** Looked at. Strongly: hands down, legs up, four limbs spread.
- **The closest today:** the side flip and the roll. Clip Cartwheel.
- **Station:** with the dodge's steps.
- **Emberdeep:** The look of a second dodge in a row, aside.

### 5.25 Cold  (score 4, size S)

- **The body:** Shoulders up, both arms hugged round himself, bent a little and shaking; he walks on under it with short steps.
- **Who needs it:** Snow, survival, fear.
- **Does it read:** Looked at. Yes, by the hunch and the lost arms; the shaking is a pixel.
- **The closest today:** none; the moves plan has the weather under Later. Clip Shivering.
- **Station:** the rink, or the wind's strip.
- **Emberdeep:** The hero's chill builds by stacks to a freeze (05-elements.js 21-30): hugging himself harder at each stack, his body tells the count.

### 5.26 A monster's walk, and a rise out of the ground  (score 3, size M)

- **The body:** A shamble: the trunk hung forward, one leg dragged, the arms dead. The rise: a hand through the earth, the back, then a lurch onto the feet.
- **Who needs it:** Horror and dungeon games, for whoever comes at him.
- **Does it read:** Looked at. The rise, the shamble, the knuckle walk and the stiff arms all do.
- **The closest today:** the rig's `hunch` and `lean`, E.MOVES.claw. Clips Zombie_Rise, Zombie_Walk, Gorilla_Walk_Loop, Frankenstein_Walk_Loop.
- **Station:** none: a figure in the street, if any.
- **Emberdeep:** Strong: a pack fades in over six tenths of a second today (30-monsters-core.js 78, 395). Risen out of the floor it can be seen coming, and struck while it is half out.

### 5.27 A thing given and taken with both arms  (score 3, size S)

- **The body:** He holds the load out before his belly, the other's two hands come under it, and it is drawn in.
- **Who needs it:** Trade, rescue, quests.
- **Does it read:** Looked at. Hardly without the load between them.
- **The closest today:** `offer` and `accept`, `E.handOver(a, b, { arms: true })` (11h, engine 7763-7791): built, on the bench alone.
- **Station:** carry: the villager takes the boulder too.
- **Emberdeep:** none.

### 5.28 Anger, and a call for help  (score 3, size S)

- **The body:** Both arms flung wide and down, twice, with a stamp. Or both arms high over the head, crossing and parting.
- **Who needs it:** Talk without words; people in trouble at a distance.
- **Does it read:** Looked at. Both do. Salute, confusion, insult and a refusal with crossed arms do not.
- **The closest today:** eleven gestures on the wheel, none with both arms high but `handsUp` and `cheer`. Clips Angry, Help_Two_Arms.
- **Station:** the wheel.
- **Emberdeep:** A lost miner to find, seen from across the dark.

### 5.29 Dancing  (score 3, size S)

- **The body:** A loop on the beat: hips, arms and a turn; the Charleston's knees; a spin on the back.
- **Who needs it:** Music games, parties, a joke.
- **Does it read:** Looked at. The Charleston and the breakdance do, the simple groove hardly.
- **The closest today:** eight clips play by name; the moves plan leaves dances to the libraries. None is on the playground's page.
- **Station:** the wheel, with one clip in the yard's set.
- **Emberdeep:** The town's fire, and the party's waiting room.

### 5.30 Out of breath under the water  (score 3, size S)

- **The body:** The last three seconds: the strokes quicken, a hand goes to the throat, bubbles; then he goes limp and sinks, and is ashore.
- **Who needs it:** Any game with diving.
- **Does it read:** Not looked at: no clip has it.
- **The closest today:** `breathMax` (19i, engine 15565): built, not set by the page, and with no picture of its own; the plan has a drowning gasp under Later.
- **Station:** dive.
- **Emberdeep:** The Drowned Aqueduct, if he ever swims under.

### 5.31 A jolt  (score 2, size S)

- **The body:** Thrown back from it, the shoulders turned, settling through the spring.
- **Who needs it:** A shove, a shock, a door that hits him.
- **Does it read:** Looked at. For two frames.
- **The closest today:** the reaction `jolt` (11e, engine 7150): built, on the bench alone.
- **Station:** the log's near miss.
- **Emberdeep:** none.

### 5.32 The engine's own death  (score 2, size S)

- **The body:** A stagger, the knees give, he topples and lies.
- **Who needs it:** Every game without the clips.
- **Does it read:** Looked at. Yes.
- **The closest today:** pose `die` (engine 5369): built; out of hearts the yard plays the clip Death01 (93-playground.js 3477).
- **Station:** out of hearts, for a body with no clips.
- **Emberdeep:** Monsters use it.

### 5.33 A walk of his own: heavy, sly, swaggering  (score 2, size M)

- **The body:** The same gait with another carriage: arms held off a big body; pitched forward with the arms trailing; hips that swing.
- **Who needs it:** Telling people apart in a crowd.
- **Does it read:** Looked at. The low run with trailing arms does; the heavy walk a little.
- **The closest today:** `mass` (11m) and the rig's `hunch`, `lean`, `stride`, `swing`. Clips Walk_Large, Run_Anime, Walk_Female.
- **Station:** the street's eight people.
- **Emberdeep:** none.

### 5.34 Exercise and sport  (score 1, size S)

- **The body:** Push-ups, jumping jacks, a golf swing, hopping on one foot.
- **Who needs it:** One game each.
- **Does it read:** Looked at. Push-ups and jacks strongly; golf no.
- **The closest today:** clips by name.
- **Station:** none.
- **Emberdeep:** none.

---

## 6. Found on the way

- **`getUp` is a plank** (E 12064-12072). Its sit beat says `down` from 1 to .45 and nothing else, so the straight body tips up about its feet to 45 degrees, then kneels. Tried in the scratch folder: with `sit: true` beside a `down` that goes to 0 he sits up with his legs before him and gets a knee under him (`evp/pics/getup-tried.png`, `evp/getup2.mjs`): most of the mend is one line.
- **A knockdown from behind lies him face up** (E 5755-5759, and no word of the side in it). The `drill`'s second line promises the way he goes ("hit from behind he goes forward"), and he does go forward, onto his back. `hitFrom` is in the state already.
- **A rider cannot fight** (part 2.10): from the horse, the cart and the boat neither a cut nor an arrow. The bow's pose does lie over the seat when the figure is told it (`evp/pics/holds2.png`, rows 5 and 6), so a mounted archer is a matter of the body's rule; a mounted cut needs the seat's pose to give the arm. No clip has either, so it is in no list above; a game with a horse will ask for it first.
- **The bare-fisted guard cannot be reached** in the yard: P 3723 takes the blade out as the guard goes up.
- **An attack in the air** is the ground's (`bladeFree`, P 3139, does not ask whether he is on it). It is the cheapest gap to close: `E.MOVES.overhead` drawn in the air reads (`evp/pics/e2.png`, sixth row).
- **The belly crawl with a sword in the hand** lays the blade across his face and into the floor (seen on the built page: `evp/pics/page-side-crawl-crop.png`; and `evp/pics/bodies.png`, fourth row): a blade is put away by itself for hands and knees (`_kneesW`) and not for the belly (`_crawlW`; E, `update`, the line that sets `_sheW`). Down held and a step anywhere on the side course shows it.
- **The plan's own words on fighting**: "more weapon combos, finishers and powers (the four agree the fighting is enough)" are left out of the core (`docs/HANDOFF-MOVES.md` 1769). That was about adding attacks. The eighteen are in the core already; what is missing is a place to see them.

## 7. Not checked

- I did not play the yard by hand, station by station: that each shows what it says is the page's own test's word (`tools/ed-playground-test.mjs`), which I read in part and did not run.
- P's HUD, signs, plates and touch-layout code (P 960-1284) I read only where it lists keys, rows and wheels.
- "Reads" was judged in the isometric view, facing the south-east, on a plain ground, still frames nine to a move: not in motion, not in the other three views, not in Emberdeep's light.
- Codex's and Dan's bodies: what they show of all this is another question; the tables are the Wanderer's.
- The 3D engine, the starter kits and the other examples: whether one of them shows the eighteen attacks (3D action does use some) was not followed up.
- The raw CMU takes were counted by words in their descriptions, not seen.
- Sizes (S, M) are a reading of the code, not a trial; only the get-up's one line was tried.
- Whether `offer`/`accept`, `jolt` and `faceTo` look right on the bench in the page: drawn by me from the engine alone (`faceTo` and `tremor` on a real body, `evp/pics/bodies.png`), not on the page.
