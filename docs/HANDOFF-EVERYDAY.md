# Handoff: everyday moves

> **Status (2026-12-21, v0.184.0): built, every item but F1**, doors and seats for the side view, which waits for a
> side-scrolling game that needs them ([what was decided](#decided)). Each item, its pull request, its switch and its
> station: [Progress](#progress). The everyday moves the hero needed, inside a house first: the chair at a table, the
> meal at it, a drawer reached into, curtains and blinds, a cupboard, a bed, work at a counter, a lean, a knock, a
> wave. What the figure had before them, what was missing or wrong (each checked in the code), the items in the order
> they were built, and what is left out and why. Builds on `docs/HANDOFF-MOVES.md`, whose rules every item here keeps
> ([How an item lands](#how-an-item-lands)).

**What the owner asked** (2026-12-20): "a plan for more basic animations that would be necessary, including but not
limited to animations used inside a house or building: pulling out a chair, sitting down on a chair, opening a door,
pulling down a blind, closing some blinds, opening a drawer, taking something out of a drawer, walking up and down
stairs. A quick pass for common animations we may have missed. Simple everyday tasks. Have each of the models give
ideas, review all the suggestions, see which ones we need and which we don't."

**Where the ideas come from.** The owner's list; a pass over the engine, its fixtures, gestures, actions and its 364
captured clips; and one brief to four outside models, by the moves plan's short names: Carbon (Gemini 4 Carbon High),
Grok (Grok 4.7), Muse (MetaMuse 1.3) and Astra (GPT 6.3 Astra). Astra did not answer: its first try stopped at the
owner's usage limit, its second at a sign-in that had run out (`codex login` again). What it adds comes in here when it
does. Each item says who asked for it ("all three" are Carbon, Grok and Muse). Every claim they made about the engine
was checked against the code before it went in here ([Checked](#checked)), and an idea is here only where it is worth
building: seen at a figure's size, and of use to more than one kind of game.

## What the figure has today

As of v0.183.0 (2026-12-20):

- **Things worked by hand** (section 24, `map.fixture`): doors pushed on the move, pulled, slid aside, locked and
  unlocked with a key, burst at a sprint; gates; floor hatches lifted; a chest of drawers; buttons, switches, valves,
  cranks, floor plates. The engine's lever is the switch; the playground's pond lever is its own code.
- **The body** (`E.Mover`): sitting on a seat (19z: a bench, a cart, a horse, a boat); kneeling to work (19v);
  reading a book or a map and examining a thing (19w); eating and drinking (11n); giving, offering, receiving and
  accepting (11h); pointing, shrugging, a no and hands up (11f); carrying in one hand, in both arms or over the head
  (19j); setting a thing down on a table or a shelf (19y); taking, throwing, putting down (17f).
- **Stairs**: each foot is put on the height it stands on, and the walk leans on a slope (11i, 11k), once a game sets
  the body's `step` and `stepDown` to its riser and gives the figure its `ground`: the playground sets both to 3 for
  its stone steps.
- **Furniture** in the core library, as pictures and solids: `chair`, `table`, `bed`, `shelf`, `well`.
- **Clips** (`docs/CLIPS.md`, played by name): sitting down, sitting, getting up, talking, listening, waiting, waving, a
  nod, reaching, chopping, fishing, cheering, dancing. In git with their libraries (Underneath, there): sitting and
  talking, sleeping, lying down and up, sweeping, washing a window, digging, raking, planting, watering, harvesting,
  picking up from a table, picking up and carrying a box, pushing, shaking hands, greeting, a salute, on the phone, looking
  around, searching the ground, stretching and yawning, shivering.

## What is missing or wrong

Each checked in the code on 2026-12-20:

1. **Seated, the arms do nothing.** `eat`, `drink`, `read`, `examine`, `give`, `point` and `shrug`, played on a seated
   body, start and show nothing: the hands stay in the lap. The seat's pose holds the whole body. A meal at a table
   cannot be shown. (Suspected by Grok; tested.)
2. **With anything in his hands he can work nothing and sit on nothing.** `operate` refuses a body that holds a thing
   (`_opFree`), even one carried in one hand, so a lantern or a parcel and a door never go together; so does `sit`
   (`_seFree`); and a thing put in his hands on a seat throws him off it (`_seStep`). (Carbon, Grok.)
3. **`sit()` swings him onto the seat in a third of a second from anywhere within reach, through whatever stands
   between.** Called from behind a chair he passes through its back. There is no walking up to the seat's front and
   turning; the playground does that with code of its own. (Carbon; tested.)
4. **Drawers**: one chest, and only its top drawer moves. Nothing goes in or comes out: in the playground the key rises
   out of the drawer by itself. (Grok, Carbon, Muse.)
5. **Stairs need settings.** No shape for a flight. A body steps up 2 by itself (`step`), less than a house's riser,
   and any step down is a fall until the game sets `stepDown`. (Carbon, Grok.)
6. **The side views' body** (`E.Platformer`) has no doors, no seats, no kneeling and no actions of its own. (All three.)
7. **Nothing for a window**: no curtain, blind, window, cupboard, lamp or bed that does anything; the chair, the table,
   the bed and the shelf are solids to look at. (All three.)
8. **No greeting among the gestures**: a no, but no nod; no wave, no beckon, no bow. The clips have a wave, a nod, and
   a greeting with a hand on the chest and a bow of the head.

## How an item lands

As a move of `docs/HANDOFF-MOVES.md` lands (its [How a move lands](HANDOFF-MOVES.md#how-a-move-lands)): a pull request
each; behind a switch where it changes what a game already sees; in a section of its own; written once, in its
section's header, with one row on the card; a station in the playground's house or street (the south side, #484)
with its address, sign and words; a check in `tools/moves/` that fails without it; the figure looked at in film strips
in every view; Emberdeep's own game unchanged until the owner says so, a move at a time. Beside those:

- **The thing does the acting.** At 30 pixels a hand on a cord does not read and a curtain sliding across a window
  does. Each item says what reads; what does not is not built.
- **Furniture is the library's.** A fixture or a seat uses the core shapes (`chair`, `table`, `bed`, `shelf`) where
  one fits, and adds a shape where none does (a cupboard, curtains, a stair flight).
- **One reach.** Wherever the hand goes into or onto something (a drawer, a shelf, a cupboard, a table, a chest), it is
  one action at the point's own height, a squat for a low one and the toes for a high one (B2 below).

## The plan

### Part A. What blocks everyday life

Fixes and missing pieces under the rest: without them a house's moves cannot be shown at all.

- **A1. The arms free while seated** (Grok, Carbon; tested: what is missing, 1). The seat keeps the hips and the legs.
  The arms are the seat's only where the seat gives hands (the reins, a wheel, the oars); otherwise they rest in the lap
  until a gesture or a work action plays over them: eating, drinking, reading, examining, giving and taking, pointing,
  shrugging, talking. At a table the forearms may rest on its top between. *Reads:* the cup to the head, the book before
  the chest. *Station:* the house's table.
- **A2. Hands full** (Carbon, Grok; what is missing, 2). With one thing in one hand (`carry: 'hand'`), the free hand
  works a fixture (a latch, a drawer, a switch); he sits holding it; a thing handed to him on a seat stays with him.
  With both arms full, a door is pushed open with a shoulder or a hip, never pulled, and nothing else is worked.
  *Reads:* the door opening as he walks through with the parcel.
- **A3. Sitting down walks up and turns** (Carbon; what is missing, 3). A seat that stands on the floor (a chair, a
  bench, a stool) is sat on from its front, as a fixture with a front is worked only from before it (section 24): he
  walks to its front, turns his back to it and sits, as the playground's bench does today with code of its own, and
  never passes through a table or a chair's back. The seats that move (a cart, a horse, a boat) keep their swing.
- **A4. Stairs, ready to use** (the owner; Carbon, Grok; what is missing, 5). A `stairs` shape in the core library (a
  flight of risers of a house's height). One switch of the body sets its `step` and `stepDown` to the riser and says
  the ground to the figure, so a body walks up and down a flight with no fall and no stop. A flight in the playground's
  house. No new pose: the feet and the walk's weight do it. A hand on the rail is not built (it does not read).

### Part B. A house's things

- **B1. The chair at a table** (the owner; Carbon, Grok, Muse). He takes the chair's back with both hands and steps
  back, and it slides out about half his body. He steps in, turns to the table, sits, and the chair goes in under him.
  Getting up is the same backward: the chair out, up, out of it, the chair pushed in. With the stick held he leaves
  at once and the chair stays out. The chair is a solid that moves (`map.moveSolid`), and the seat goes with it. A hit
  throws him off and leaves the chair where it is. *Reads:* the chair sliding, the turn to the table. *Station:* the
  house's table, two chairs.
- **B2. Into a drawer, and out with the thing; put back** (the owner; all three). Drawers at three heights, any of
  which opens. One action for every reach into or onto a thing: the near hand opens the drawer, the other goes in to a
  point at its own height (a squat for the lowest, the toes for a high shelf), the thing comes into the hand on one
  beat (what it is, and its picture, are the game's), and the hand comes out; a second press, or the action's end,
  shuts the drawer. Put back is the same reversed. The same reach takes from a shelf, a table's top, a chest and a
  cupboard. *Reads:* the bend or the stretch, and the thing appearing in the hand. *Station:* a dresser and a shelf.
- **B3. A cupboard or a wardrobe** (Carbon, Grok, Muse). A small door, one leaf or two, at the height of a hand,
  pulled open with one hand and no step back (it is light), then B2's reach. A wide leaf reads; a narrow one does not.
- **B4. Curtains and a blind** (the owner; all three). Curtains: two panels drawn apart or together, the hands sweeping
  wide at the shoulders, a step along with each panel where the window is wide. A blind: pulled down by its hem, one
  hand overhead, or let up. What the room's light and a guard's sight do with them is the game's (the fixture says
  open or shut). *Reads:* cloth moving across a window that faces the camera. A blind on a wall seen from straight
  above hardly reads; it is built for the views that show it.
- **B5. A window** (Carbon). A casement swung open or a sash lifted, and shut. Climbing through it is the vault the
  body has; a quiet climb of its own waits for a game that needs one.
- **B6. A lamp, a candle, a hearth** (Carbon, Muse). Lit or put out by a hand to the wick, a press at a point. The
  light is the game's. *Reads:* by the light changing; the move itself is small.
- **B7. A bed** (Muse; left for later in the moves plan, built in this one: [decided](#decided), 1). A seat to lie on:
  walked up to, sat on its side, then lain down along its top and still, as a body knocked down lies (`downed`), and
  up again as the get-up gets him up (`getUp`); the captured `Sleeping` and `LayToIdle` (in git with their libraries)
  show the way. The blanket is the game's. *Reads:* well. *Station:* the house's bed.
- **B8. Down into a cellar and up out of it** (Carbon). Through an open hatch: feet first onto the ladder or the stairs
  under it, head first up out of it.

### Part C. Work and rest

- **C1. Work standing at a counter** (Carbon, Grok, Muse). Kneeling to work, standing: square to a counter, a stove, a
  workbench, a sink or a desk, the hands working at its height. Stirring, kneading, washing, wiping, writing and
  hammering are one loop; the prop and the sound make the difference. *Reads:* the lean over the counter and the
  elbows working. *Station:* the house's kitchen.
- **C2. Leaning** (all three). The forearms on a counter or a rail, or a shoulder against a wall, held until he moves.
  Held to the counter by contacts, so the arms meet it. *Reads:* in the three-quarter and side views; from straight
  above he only gets shorter.
- **C3. Sweeping on the move** (Grok). The upper body's sweep while he walks slowly; the broom is the game's to draw.
  The captured clip (in git with its library) sweeps on one spot.
- **C4. Water** (Carbon, Muse). A hand pump worked up and down (a fixture); a bucket drawn up at a well is the crank's.

### Part D. People

- **D1. Greetings** (Carbon, Muse). A wave, a nod, a beckon and a bow, as gesture tables (11f): no code of their own.
- **D2. A knock** (Muse, Carbon). Two or three raps with the fist on a door, a step back to wait. A contact on the
  door's face and a beat for each rap (the game's sound). Grok thinks it does not read; the arm's swing and a sound do.
- Paying at a stall (Muse) is a give and a take: a line in the manual, no move.

### Part E. Stealth and heavy things

- **E1. Dragging a body or a sack** (all three). Both hands low, leaning back, walking backward: the pull the body has
  for a crate, for a body knocked down or a heavy thing on the floor. *Reads:* unmistakably.
- **E2. Hiding in a wardrobe, a crate, a barrel** (Grok, Muse). In, the door shut, not seen (`map.sight`); out again. A
  seat he is inside of.
- **E3. Doors for sneaking** (Carbon, Grok). Opened a crack to look through, shut behind him as he goes through, an
  ear to it.

### Part F. The side views

- **F1. Doors and seats for the Platformer** (all three). `operate` for a side view's door, `sit` for a bench or a
  chair, `kneelAt`. A side-scrolling town needs these before any new move of its own; they are built when a side-view
  game needs them ([decided](#decided), 2).

## The order

A1, A2, A3, A4; then B1, B2 with B3, B4, B6; then C1, C2; D1, D2; E1, E2; then B5, B7, B8, C3, C4 and E3; F1 when a
side-view game needs it. Part A first: the chair, the drawer and the meal at the table need it.

## Left out, and why

- **Not seen at this size**: typing fingers, turning a page, scrubbing a dish, a door knob turned, a blind's slats
  tilted, a hand on a stair rail, brushing teeth, a mirror, counting coins, peeping at a keyhole (a pose and nothing
  else).
- **A placement, not a move**: two leaves that open as one (two doors placed side by side).
- **Clips already**: dancing and push-ups (`docs/CLIPS.md`); meditating, sweeping and washing a window on one spot, in git
  with their libraries.
- **One game's**: a coat put on (only where the outfit changes), a bell rope, a washing line, a bucket that spills, a
  load on one shoulder (Grok: a fourth carry, if a game asks).
- **Later**, as the moves plan has them: petting an animal, the weather (shivering, wiping the brow, shaking off water),
  pushing a cart, rowing, the farm's tools.

## Decided

The owner left this plan's three calls to the agent (2026-12-20: "just make those decisions for me").

1. **The bed** (B7): built, in its place in the order. A house wants one, and it costs little: a bed is a seat to lie
   on, and the figure already has the lying (`downed`) and the getting up (`getUp`).
2. **The side views** (F1): built when a side-view game needs them, not before. Emberdeep and the playground's house
   are ground views, and no side-view game here needs a house yet; built now, they would wait for a game to use them.
   Meanwhile the new fixtures and seats keep their state and their timing in the thing itself, not in the ground body,
   so a port has less to move.
3. **The order**: as above. Part A first, because the chair, the drawer and the meal at the table need it; then the
   house's things the owner named (the chair, the drawer, the blinds); then work, people and stealth.

## Checked

What the models said of the engine, checked in the code on 2026-12-20, and whether it held:

| Claim | By | Held? |
| --- | --- | --- |
| `operate` refuses a body carrying anything, even in one hand | Carbon, Grok | Yes (`_opFree`) |
| `sit` refuses one carrying anything, and a thing in the hands throws him off the seat | Carbon | Yes (`_seFree`, `_seStep`) |
| `sit` passes through tables and chair backs | Carbon | Through a chair's back, yes (tested). A table as deep as the core one keeps the seat out of reach. |
| Seated, eating, drinking and reading show nothing | Grok (not sure) | Yes (tested; pointing and shrugging too) |
| Only the top drawer moves; nothing is inside | Carbon, Grok, Muse | Yes |
| No stair shape; `step` 2; a step down a fall without `stepDown` | Carbon, Grok | Yes |
| The Platformer has no doors or seats | Carbon, Grok, Muse | Yes (no `operate`, `sit`, `kneelAt`, `play`) |
| The engine has a lever | the brief | No: the engine's is the switch; the pond's lever is the playground's own (Carbon) |
| The clips have no knock or beckon | Carbon (not sure) | Yes: none among the 364 |
| The playground's bench walks him up and turns him with code of its own | Carbon | Yes (`93-playground.js`, the bench) |

## Progress

Each item's line goes here, in its pull request: the item, the pull request, the switch that turns it on.

- **A1, the arms free while seated**: [pull request 492](https://github.com/michaelcrosato/my-3d2dge/pull/492). No switch:
  what changes is what a seat used to hide (a seated body played an action and showed nothing). The seat's pose is an
  entry that lies under (section 11c's `under`): what has a mask and a lower rank is laid over it, posed from it.
  Decided: a hand the seat holds (the reins, a wheel, the oars) stays the seat's, so what moves it answers null there,
  a nod goes on, and with one hand held the other is free; sat down on such a seat with a book in hand, he lets go of
  it; what the seat would hide (a whole body's action under its rank) or that would take it away (a masked one of its
  rank or over) answers null, ranked as the figure ranks it, by the entry; a jump press that gets him off is no jump,
  so a book read on the seat is read on as he stands; an action over the seat eases to and from it as he sits or
  stands, and one cut short lets go over the seat as it does standing.
  The forearms on the table between bites are left to B1, whose chair brings him to the table's edge. Station: the
  cottage, a new ground south of the back lane where the yard's south wall stood (the yard grows from 58 rows to 80),
  since the house has no room left for the plan's kitchen, bedroom and stairs; its kitchen's laid table
  (`#playground/yard/<hero>/new/meal`), where he sits and eats his meal by himself. Checks: `tools/moves/mover-seat-arms.mjs`,
  and part 27 of `tools/ed-playground-test.mjs`.
- **A2, hands full**: [pull request 493](https://github.com/michaelcrosato/my-3d2dge/pull/493). No switch: what changes is
  what used to be refused (operate and sit with anything in the hands). With one thing in one hand the free hand works
  what one hand works, whatever the side asked: a button, a switch, a drawer, a key, a crank, a door pushed or pulled, a
  slider, a plate (a foot); with both arms full, or a thing over the head, a door it would push is shouldered open
  (`opShoulder`), and nothing else. `hero.canOperate(thing)` says whether operate would take it now. A light thing is sat
  down with and kept on a seat; a heavy one taken on a seat gets him up with it. Decided: a wheel and a hatch want both
  hands, so a light thing refuses them; a locked door with full arms is not tried (trying is a hand's); the book and
  the idol in the house are not offered with a thing in the hand (both hands hold them); on a seat that holds the hand
  a light thing is in, it goes to the other hand, and on one that holds both he does not sit with it. Station: the
  cottage's hall (`#playground/yard/<hero>/new/hands`): its front door, a jug and a sack; the house's doors are offered
  with full hands too. Checks: `tools/moves/mover-hands-full.mjs`, and part 27.
- **A3, sitting down walks up and turns**: [pull request 494](https://github.com/michaelcrosato/my-3d2dge/pull/494). The
  seat's `front` (true, or the distance before it where he turns): a seat that stands on the floor is walked to (seating
  `walk`), round its solid from behind it or beside it, never through it or anything else, turned from and sat back
  onto with no hop; got up from with a step forward. Seats without it swing as before. Decided: the solid's box is
  measured as the seat faces, from the seat's point, so a seat at a bench's end goes round the nearer end; the way is
  kept in the seat's frame, so it goes with a seat that moves; from beside it with that side shut he goes round its
  back; what the seat would not show is let go of when the sit is asked, as on any seat; on the way the stick pushed
  anew, a jump, a crouch, stand() or a hit ends the walk, and with no way on (a table before the seat) he gives up
  after .7 s without getting nearer; on the way the use key lets him go on, and its word is still the seat's; the
  range's bench is a seat on the floor too. Station: the cottage bedroom's chair standing free
  (`#playground/yard/<hero>/new/chair`). Checks: `tools/moves/mover-seat-front.mjs`, and part 27.
- **A4, stairs, ready to use**: [pull request 495](https://github.com/michaelcrosato/my-3d2dge/pull/495). The switch: the
  body's `stairs` (true: a riser of 3, a tenth of a standing body; or the riser's height): step and stepDown made at
  least that, and its figure told the ground so each foot stands on its step. The core library's `stairs` and
  `map.stairs(x, y, z, { facing, n, rise, tread, w })`, a solid per step. Decided: a solid per step, not one box (a solid
  is one box with one top), so each step sorts on its own too; the yard's body takes the switch in place of the step and
  stepDown it set by hand; the switch makes them a hair over the riser (a step's top, summed from its parts, may be a
  rounding over it, as a flight on a floor at no round height is); a flight one cell wide is no beam, so a lively body
  holds no arms out on it. Station: the cottage hall's flight up to a landing (`#playground/yard/<hero>/new/stairs`).
  Checks: `tools/moves/mover-stairs.mjs`, and part 27.
- **B1, the chair at a table**: [pull request 496](https://github.com/michaelcrosato/my-3d2dge/pull/496). The seat's
  `tuck` (true: 9 out; or how far): a chair at a table is walked to behind it, its back taken in both hands as he steps
  back and it slides out (seating `pull`), stepped into from its side with no hop, and it goes in under him (`tuckIn`),
  he on it facing the table; getting up is the same backward (`tuckOut`, `out`, `push`), and with the stick held as he
  steps off he goes at once and it stays out. Decided: 9 out, a chair's depth, the least that lets him step in (half
  his height pulled it into the room for nothing); where it stands in is read from where its solid stands, so a game
  puts it back with `map.moveSolid`; one that is out already is not pulled again; with a light thing in one hand the
  free hand takes the back; a hit throws him off and leaves the chair where it is. Station: the cottage kitchen's table,
  both chairs (`#playground/yard/<hero>/new/table`; the meal at the same table now pulls its chair out too). Checks:
  `tools/moves/mover-chair-table.mjs`, and part 27.
- **B2 with B3, into a drawer and out with the thing, put back; a cupboard or a wardrobe**: [pull request
  497](https://github.com/michaelcrosato/my-3d2dge/pull/497). No switch: what is new is new (a chest's middle and bottom
  drawers, `hero.reach`, the `cupboard` and `wardrobe` leaves and bodies); a chest placed alone pulls its top drawer as
  before. Any of a chest's three drawers opens (`new E.Fixture(chest.solid, { map, drawer: 1 })`, each its own param on
  the one solid; `drawer.inside()` a point in it as far out as it is). `hero.reach(at, { side, on: { take } })`: one hand
  in to a point at its own height and out again (in, take, out), the knees giving for one that is low and the arm going
  up for one that is high, the thing coming into the hand on the take beat, what it is and its picture the game's. A
  cupboard's or a wardrobe's leaf is `light`: pulled with one hand and no step back, at a steady pace, and burst by no
  shoulder. Decided: one PR for the two, as the plan's order pairs them (a cupboard is a light door and then B2's
  reach); the opening hand is operate's, the reach the other; with a light thing in one hand the reach is the other
  hand's, and with both arms full there is none; the order of the parts (out, in, shut) is the game's to call, so the
  playground does it, not the engine; the middle and bottom drawers have no keyhole of their own; a light leaf steps
  him back only out of its swing, if he stands in it; a high shelf is reached with the arm up, the knees straight (no
  rising on the toes yet); the wardrobe is placed with E2, which hides in it. Stations: the
  cottage kitchen's back wall (`#playground/yard/<hero>/new/drawers`, `cupboard`, `shelf`). Checks:
  `tools/moves/mover-reach.mjs`, and part 27.
- **B4, curtains and a blind**: [pull request 498](https://github.com/michaelcrosato/my-3d2dge/pull/498). No switch: two
  new fixtures, `curtains` (way `part`) and `blind` (way `roll`), and their shapes. Curtains are parted to their sides by
  both hands on their inner edges at the shoulders, sweeping wide (`opPart`), and drawn together the same way; a blind
  is pulled down by its hem with one hand overhead (`opRoll`), from under it, and let up, the hand going up with it. `on` says open for curtains, shut
  for a blind; what the room's light and a guard's sight do with them is the game's. Decided: curtains want both hands,
  so with a thing in one hand they are refused (`canOperate` says false) while the blind is pulled by the free hand;
  curtains are worked only from before their middle (`front`), so both hands reach their panels at full spread, and the
  playground steps him there; left mid-way, curtains and a blind pulled down stay where they were left;
  the window is 24 wide, so no step along with the panels (that waits for a window wide enough to want it). Stations:
  the cottage bedroom's back wall (`#playground/yard/<hero>/new/curtains`, `blind`). Checks:
  `tools/moves/mover-window.mjs`, and part 27.
- **B6, a lamp, a candle, a hearth**: [pull request 499](https://github.com/michaelcrosato/my-3d2dge/pull/499). No switch:
  two new fixtures and their shapes, `candle` (on its stick) and `hearth` (against a wall, logs on its bed), each a press
  that latches: lit by a hand to the wick or down to the logs, and put out the same way; `on` says lit. The light is the
  game's (the shapes' flame glows; `game.lights` where a game has them). Decided: a lamp is the house's lamp and switch
  already (a game's own shape for its light), so the new two are the candle and the hearth; with a thing in one hand the
  free hand lights them; the candle is reached from the table's edge, not across it; a thing standing on another (the
  candle on its table) is no ceiling for a body that minds its head, so it does not crawl at the table; the hearth stands
  on the back wall, its fire seen from before it. Stations: the candle on the cottage kitchen's table, the hearth on its back wall
  (`#playground/yard/<hero>/new/candle`, `hearth`). Checks: `tools/moves/mover-light.mjs`, and part 27.
- **C1, work standing at a counter**: [pull request 500](https://github.com/michaelcrosato/my-3d2dge/pull/500). No switch:
  `hero.workAt(thing, { time, hold, height })`, kneeling's machinery on its feet (`working` is the thing; `worked` and
  `workDone` as kneeling's). It stops, walks up to the counter's face if a step or two off, squares up to it (the
  nearest point of a solid's box, not its middle), and its hands work on its top, going round, the trunk leant over it
  the more the lower it is. Decided: stirring, kneading, washing, wiping, writing and hammering are this one loop, the
  prop and the sound the game's; the walk up to the face goes on only while it gets nearer, a second at the most. Station:
  the cottage kitchen's counter, kneading dough (`#playground/yard/<hero>/new/counter`). Checks:
  `tools/moves/mover-kneel.mjs` (section 11), and part 27.
- **C2, leaning**: [pull request 501](https://github.com/michaelcrosato/my-3d2dge/pull/501). No switch:
  `hero.leanOn(thing, { wall, height, side, hold })`, kneeling's machinery again (`leaning` is the thing; no work is
  counted). Its forearms on a counter's or a rail's top, the trunk bent over it from the hips till its elbows rest there,
  the hands crossed before it (`E.ACTIONS.leanTop`); or with `wall` a shoulder against a wall, its side to it, the body
  rolled to it, its arms folded (`leanWall`). Held until it moves: `leanOn(null)`, the stick or a jump ends it. Decided:
  it walks up to a solid's face first, as workAt does; the shoulder is the one that was nearer; the sword goes to his
  hip while he leans or works. Station: the cottage bedroom's sideboard and post (`#playground/yard/<hero>/new/lean`).
  Checks: `tools/moves/mover-kneel.mjs` (section 12), and part 27.
- **D1, greetings**: [pull request 502](https://github.com/michaelcrosato/my-3d2dge/pull/502). No switch: four gesture
  tables of the engine's (section 11f), no code of their own: `wave` (the hand up beside the head, to and fro three
  times), `nod` (the head down and up twice; the arms not its own), `beckon` (the hand out at the waist, drawn in and out
  again three times: come here) and `bow` (the chest and the head forward, the hand to the chest, held, and up). Decided:
  the manual's example of a game's own table, which was a nod, is a salute now; the playground's wheel of gestures plays
  the engine's wave where it held a pose of its own, and has the other three. Station: the yard's wheel of gestures
  (`#playground/yard/<hero>/new/gestures`, hold the third slot). Checks: `tools/moves/gestures.mjs` (section 10), part 21,
  and part 27.
- **D2, a knock**: [pull request 503](https://github.com/michaelcrosato/my-3d2dge/pull/503). No switch:
  `hero.rap(door, { raps, side, on })`, an action that has the body (`rap`, section 17b): his fist to the face of the door
  he stands at, two or three raps (the hand on it at each and off it between), and a step back to wait; its moments
  `rap1`, `rap2`, `rap3` and `back` are for the game's sounds and its answer. A point of the world in place of a door
  raps there. Decided: a knock has the body (he stands to it), so a hit ends it; at a door he is not before, `rap` is
  null. Station: the cottage's front door from the garden, shut: the use key knocks first, nobody comes, and the key
  then opens it (`#playground/yard/<hero>/new/knock`). Checks: `tools/moves/mover-rap.mjs`, and part 27.
- Paying at a stall, the plan's line under D: a give and a take (section 11h's hand to hand) and its manual's line;
  no move of its own.
- **E1, dragging a body or a sack**: [pull request 504](https://github.com/michaelcrosato/my-3d2dge/pull/504). No switch:
  `hero.drag(thing)`: a thing on the floor before it (a sack, a body knocked down: any `{ x, y, z, r }`, an E.Body),
  taken by both hands low; the stick away from it walks him backward with it at `dragSpeed` (26 a second), the thing
  kept that far before his feet; toward it, or let go of, he stands holding on; where there is no floor for it, or a
  step, neither goes. `dragging` is the thing and `thing.draggedBy` the body. Decided: the stick's way and not its
  reach sets the pace (a drag is slow at the most); a hit, an action, a jump or a crouch let go; not with a thing in his
  hands, on a seat or at work; the figure is 17m's pull, leant back, its hands told on the thing. Station: a sack too
  heavy to lift in the cottage's garden (`#playground/yard/<hero>/new/drag`). Checks: `tools/moves/mover-drag.mjs`, and
  part 27.
- **E2, hiding in a wardrobe**: [pull request 505](https://github.com/michaelcrosato/my-3d2dge/pull/505). No switch: a
  seat with `inside: true` (section 19z) is one he gets into, with no hop: once in, `hidden` is true, `map.sight` sees him
  not, and his rig's state says `hidden` for the game to draw him not; out again (a jump, `stand()`, a hit) he is seen as
  he steps out. Decided: hiding is a seat, so a crate or a barrel is the same words with another `at`, and the door is the
  game's (the playground's wardrobe opens its leaves, steps him in, shuts them behind him, and opens them to let him out,
  and he is hidden only while they are shut);
  the engine leaves the drawing to the game, because a game knows what it draws. Station: the bedroom's wardrobe
  (`#playground/yard/<hero>/new/hide`). Checks: `tools/moves/mover-hide.mjs`, and part 27.
- **B5, a window**: [pull request 506](https://github.com/michaelcrosato/my-3d2dge/pull/506). No switch: two new
  fixtures and their shapes, raised on a wall's face over the window the wall draws. A `casement` leaf (one of a pair, the
  right one `flip: true`) is light, as a cupboard's: swung in toward his side of the wall by one hand on its latch at his
  chest, and shut again. A `sash` is a lid (way `lift`): its lower sash lifted by both hands on its bottom rail from his
  waist to his chest, and pulled down, and with `stays` (a new fixture option) it stays where it is let go of, where a
  hatch's lid falls shut. Decided: the casement opens inward, toward the room, so the cameras see it swing, and from
  beside its swing he needs no step back; it is worked from either side of its swing (no `front`), since the leaf itself
  turns, but not from behind the face it hangs on; the sash wants both hands, so not with a thing in one, while the
  casement takes the free hand, and a body too small to reach its top lifts it as far as it reaches; climbing through a
  window with a low sill is the vault the body has, as the plan says, once nothing solid is in the way (a sash's solid is
  its whole frame: the game takes it away for that), and the playground's windows are in a wall too high to climb. Station: between the bedroom's curtains and its blind
  (`#playground/yard/<hero>/new/window`). Checks: `tools/moves/mover-window.mjs` section 7, and part 27.
- **B7, a bed**: [pull request 507](https://github.com/michaelcrosato/my-3d2dge/pull/507). No switch: a seat with
  `lie: true` (section 19z) is a bed, its `at` where the hips lie on its top and its facing the way the feet point. He
  walks up to the bed's side nearer him (round it, as to a front seat; the other side where there is no room beside that one), turns his back to it and sits on its edge, then
  swings his legs up and round and lies down along it on his back: the rig's `down`, as a body knocked down lies (.45 as
  he sits up along it, 1 on his back). `stand()` or a jump gets him up the same way, the get-up's lie and sit, onto the
  edge and off it with a step forward on that side; a hit throws him off. `seatLie` (.9 s) times either. Decided: the
  bed is a seat, so everything a seat has (the use button, a hit, another hero) works on it as it does on a chair; the
  pose is the knocked-down body's, which the figure already has, rather than a captured `Sleeping`, so every hero lies
  the same way; the blanket stays the game's. Station: the bedroom's back corner, the engine's own bed shape, its head
  to the wall (`#playground/yard/<hero>/new/bed`). Checks: `tools/moves/mover-bed.mjs`, and part 27.
- **B8, down through a hatch and up out of it**: [pull request 508](https://github.com/michaelcrosato/my-3d2dge/pull/508).
  No switch: a hatch with `hole: true` (section 24): open past half way its own solid is out of its map, so in a raised
  floor (solids round a gap it lies over) the way down is open, and shut it is back. The rest is the ladder the body has
  (section 19b): one in the gap, its head at the gap's edge, takes him down feet first (the stick held out over the gap:
  he turns round and steps down onto it) and up head first (over its top onto the floor); the game sets `ladder.over`
  to the hatch's `on`, so a shut hatch is a ceiling. Decided: the map has no floor below the ground, so the way down is
  from a raised floor, the hall's landing, into a shaft under it, which is the cellar's move whatever lies below; the
  hatch's lid stays its own shape and the dark of the hole is the game's to draw; it is worked from the landing only,
  so nobody shuts it on his own head. Station: the trapdoor in the landing at the top of the hall's stairs
  (`#playground/yard/<hero>/new/trapdoor`). Checks: `tools/moves/mover-hatch.mjs`, and part 27.
- **C3, sweeping on the move**: [pull request 509](https://github.com/michaelcrosato/my-3d2dge/pull/509). No switch:
  `sweep`, one more of the gestures' tables (section 19w, beside `read` and `examine`): both hands on a broom's
  handle, one steep shaft (the left at the chest, the right down it at the hip, the line through them meeting the
  floor before him), the chest bent over it and the head down, the broom going to one side and
  the other a stroke a beat, looped until it is let go, the body walking on under it at half its speed. A jump or a
  crouch lets go. Decided: a table and not a capture, so it plays on the walk, upper body only, on every build (the
  captured `Sweep_Loop` sweeps on one spot); the broom is the game's to draw from `rig.hand(side)`, and the playground
  draws its handle through the higher hand to its head on the floor before him. Station: the broom against the hall's
  west wall (`#playground/yard/<hero>/new/sweep`). Checks: `tools/moves/read-examine.mjs` section 8, and part 27.
- **C4, water**: [pull request 510](https://github.com/michaelcrosato/my-3d2dge/pull/510). No switch: a new fixture,
  `pump`, and its shape: a hand pump whose handle goes down and up under one hand, a stroke a press, and held it goes
  on. It is a crank with no hub (way `crank`, its turns the strokes, four to its way), its hand the handle's end, so
  everything a crank has (held, the next stroke follows; at its end it goes back) is the pump's too. Decided: the water
  is the game's, while the pump is worked; a bucket drawn up at a well is the crank the engine has, as the plan says,
  so it needs nothing new. Station: the cottage garden's pump, its handle to the west and its spout toward the
  cameras (`#playground/yard/<hero>/new/pump`). Checks: `tools/moves/mover-pump.mjs`, and part 27.
- **E3, doors for sneaking**: [pull request 511](https://github.com/michaelcrosato/my-3d2dge/pull/511). No switch:
  `operate(door, { crack: true })` opens a door a crack and no more (.14 of its way), pushed or pulled as it would be,
  never swung on past it by his walking pace and with no step back; worked again it opens the rest of its way. An ear
  to a shut door is one more gesture table, `listen` (section 11f): the chest leant in, the head turned away from the
  side's hand so that ear is to the door, the hand flat on it; it stays until the stick or a jump lets go. Shutting it
  behind him as he goes through is the door's own pull from its far side. Decided: a crack is a door's `to` and not a
  new way, so a game's own door has it for nothing; listening is a pose and not a sense, what he hears is the game's.
  Station: the door between the hall and the bedroom, shut as the front door is (`#playground/yard/<hero>/new/sneak`; the
  game version stands it open, as it does the front door):
  the use key a crack, the rest of its way, shut; crouched at it shut, an ear to it. Checks: `tools/moves/mover-doors.mjs`
  section 12, and part 27.
