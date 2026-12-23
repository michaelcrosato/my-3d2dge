# Handoff: hands

> **Status (2026-12-22): begun.** What the hero does alone is built (`docs/HANDOFF-MOVES.md`, `docs/HANDOFF-EVERYDAY.md`). This is the rest: what bodies do
> to each other, what is done to a body, and what hands find to do in Emberdeep's deep. [Progress](#progress) says what is on main.

**What the owner asked** (2026-12-22, word for word): "1) make sure there are no additional animations needed for the playground, if there are implement them
2) determine when which animations can be added to emberdeep and implement them, make the additions to the gameplay feel meaningful and cool, we can add depth
the gameplay mechanics, add new level designs, mechanics, nothing off the table, including animations that are specific to emberdeep (that may not have a place
in the playgrounds scope)".

## What was found

Nine readers went over the engine, the playground and Emberdeep on 2026-12-22, each on a part of its own; four looked for what the hero cannot do (one name by name
against the engine, one by 110 action games, one by 19 everyday ones, one by what is done to a body), five for how Emberdeep is made and where a move would matter in play. They drew
some 200 trial pictures and tried what they proposed on a running page. Their reports (450 KB, with line numbers) are on the machine that made them, in
`check-output/hands-2026-12-22/maps/` (never committed); what a builder needs of them is quoted in each package's pull request. What they agree on:

- **Alone he can do nearly everything. With another body, almost nothing.** Of the engine's 82 actions one moves two bodies: the takedown.
- **What is done to him hardly shows.** He falls one way (on his back, whatever struck him), dies one way, gets up like a plank; one status has a body (burning). In Emberdeep
  a stunned foe stands and breathes, a frightened one runs as it always runs, and every foe with a person's body dies by one pose.
- **The playground's movement is whole and its fighting is not there:** 18 of the engine's 24 blows have no station, nor has a spell, a fist, or a dodge that is not a roll.
- **Out of doors** there is no tool, no animal to touch, no dance, no music, no cart; and the side view's body has every jump and not one verb.
- **Emberdeep's levels are full of fights and empty of anything else.** Half of every level's rooms lie off the way to the waystone, with nothing in them but more foes. Some 23
  props a level look as if they held something, and none can be touched: the treasure is drawn already and does not open.
- **The one execution is played about every five seconds at depth 1** (18 of 44 kills in a minute and a half), always the same, and its two bodies never touch.
- **Every boss can be ridden, brought to its knees and thrown down with words the engine has today**, and none is: the only answer to a boss is where to stand.

## How a package lands

As a move of `docs/HANDOFF-MOVES.md` does (its [How a move lands](HANDOFF-MOVES.md#how-a-move-lands), [What every part stands on](HANDOFF-MOVES.md#what-every-part-stands-on) and
[The rules of feel](HANDOFF-MOVES.md#the-rules-of-feel)), with these differences:

1. **One package, one pull request, three places:** the engine's part (behind its switch, in a section of its own), its station in the yard, and what Emberdeep does with it. Whoever draws a
   move sees it in the game it is for. A package that is Emberdeep's alone has no engine part.
2. **Emberdeep takes them** (the owner's word above): a move no longer waits for a word of its own. What it keeps: `?moves=off` plays the game as before Part G; the balance is the players'
   (no old number is tuned; a new one is a knob in `01-tune.js` with its row in `TUNING.md`); no new button (a use is pressed, held, or pressed with the stick pushed; a new blow is a skill in a slot).
3. **Three heroes.** Codex and Dan show every new word or a word they have: `hold`, `toss`, `hang`, `down`, `kneel`, `hurt`, `air`, `flail`, `crouch`, `sit` work on all three today.
4. **Everywhere it can be met:** a party, a split screen, versus (off where it would be unfair, and said so), a shared world (its things, effects and words filed), another's ghost, the
   autopilot (it takes nothing new but in a show, and gets itself out of whatever takes hold of it), Codex's and Dan's own starts, a phone.
5. **Levels stay the levels they are:** what is new in a level is placed after it is built, from a random stream of its own. In a 52in1 round, a clip and a moment (`HUB.active`, `ED.staged`) what
   changes a level's making stays off; how bodies move is the same everywhere.
6. **Looked at alone first.** Before a move goes into the yard or the game: `node tools/pose-strip.mjs <action or spec.js> --view all --measure`, from every side, at the size it is played, for each hero (`--hero codex`); again after every change to its pose.

## The packages

Each has a letter (A: the engine, the yard and Emberdeep; B: Emberdeep alone) and the reports it stands on.

**The ground.** *G1, Emberdeep's:* a foe being finished is not pushed off its mark, nor a foe from under a body well over it; a foe launched over the void falls; a boss that charges into a wall is dazed; `heldBy` for a
foe in somebody's hands; one landing for every flying body, which strikes what it meets (a keg lights, a nest bursts); a list of a level's uses (press, hold, press with the stick) for whatever a package places; a thing files its own
words for a shared world; one call after a floor has changed. *G2, the yard's:* four new grounds south-east of the cottage's lane (the ring, the row, the fair, the farm) with a section each, and `tools/pose-strip.mjs`, which plays an action on one figure or two from several sides on one picture.

**A1. Falls.** *The engine:* down by the way he was struck (back, face, side) and up again from each; four more deaths (on the face, to the knees, stiff, burnt) and one down a wall; thrown through the air he turns over; against a wall he is flat on it, slides down and sits; down, the
stick scrambles him back and a roll turns him aside; a hit taken low leaves him low; the fall that hurts. *The yard:* the ring's thrower, a dummy that dies by what it was struck with. *Emberdeep:* foes and heroes fall, tumble and die by what struck them; heavy blows lay a foe flat and it gets up again; packs rise out of the floor.
(gaps-reactions 1 to 4, 12, 21, 22; gaps-action 8, 15; engine-vs-playground 5.1, 5.5; ed-foes 8.)

**A2. Finishers and the throw.** *The engine:* paired actions: the heave (a body up over his head and away), a boot, into the wall, run through and booted off the blade, a blade down through one that lies, the cut whose foe stands a moment longer; the takedown done with hands on. *The yard:* the ring, on the sparring partner and the sentry.
*Emberdeep:* a registry of finishers, chosen by the place, never the last one again; use with the stick pushed seizes a reeling foe and hurls it that way; what it meets answers; a frozen one is shattered; the reel is in the foe's body. (ed-foes 2, 3, 4, 11; gaps-action 2, 5, 26; ed-hero C.)

**A3. The step and the blade.** *The engine:* a dodge that is a step (back, aside, a sway); the blade's cut by how he stands (falling, running, from a crouch, held in both hands); a dash that strikes; the shoulder charge; fists and kicks as a readied thing; a gathered burst, a taunt. *The yard:* the ring. *Emberdeep:* the roll answers the room (over a low wall on one hand,
off a tall one in a backflip, a slide on ice through the pack), with the stick let go a step back; the chain's third blow goes where the stick says; a perfect dodge opens the one who struck; up off the floor swinging; a dive off a launch arc or a rope. (ed-hero A, D, E, H, J; ed-levels 4, 9, 11; gaps-action 3, 23, 22; engine-vs-playground 5.2 to 5.4, 5.12.)

**A4. What ails him.** *The engine:* one table (`E.AILMENTS`, `hero.ail(name, { time, from })`): shocked, frozen, held fast, reeling, afraid, deafened, sick, coughing, cold, blinded, lifted, asleep; how much of him each leaves; a skin of ice, stone or gold. *The yard:* the row, a plate for each. *Emberdeep:* every status on every body with a person's shape, foes and heroes;
a foe shoved to the brink totters. (gaps-reactions 5 to 8, 13 to 15, 19, 23 to 27, 33; gaps-action 7, 9, 30; gaps-life 6, 19; ed-hero K; ed-foes 12.)

**A5. The whole body speaks.** *The engine:* the gestures' tables with hips, feet, a hop, a turn and the music's beat: joy, grief, laughter, anger, a call for help, talk, waiting with folded arms, sitting down on the ground, prayer, a salute, a toast; a groove, a jig, a dance for two; a lute, a pipe, a drum, a horn; pouring, scattering; a thing held high.
*The yard:* the fair. *Emberdeep:* the town's people talk with their hands, sit, eat, lean and hand over what was bought; a homecoming after a great deed; a wheel of feelings for a party; dancing to Finch. (gaps-life 3, 4, 8, 9, 11; engine-vs-playground 5.14, 5.16, 5.18, 5.28, 5.29; ed-town 9.9, 9.10.)

**A6. The other hand.** *The engine:* what the left hand holds, beside the right's (a shield, a second blade, a torch); the shield's guard, its blow and its charge; a guard that breaks, a blade thrown back off stone; the bow drawn in his hands; a long gun and its loading; blows and shots from a saddle and out of cover. *The yard:* the ring and the range. *Emberdeep:* a guard that parries,
an art to be found and slotted; a Bulwark's shield taken from it; the shield under his feet, down the ice. (gaps-action 4, 6, 9, 12, 18; engine-vs-playground 5.6, 5.10, 5.19; ed-hero B; ed-town 9.4; ed-foes 16.)

**A7. Tools and beasts.** *The engine:* a tool's stroke in both hands (hoe, pick, spade, scythe, axe, hammer, net), a thing strained out of the ground, a tree shaken; an animal petted, coaxed, held in an arm; a four-legged figure (`E.Beast`). *The yard:* the farm. *Emberdeep:* ore to mine, a hoard to dig up, a pack's banner to pull out, the cat to stroke, Duchess to catch, a hound that comes along.
(gaps-life 1, 2, 7, 14; gaps-action 14, 25; engine-vs-playground 5.11; ed-town 9.12.)

**A8. Heavy things.** *The engine:* loads that push back: a pillar toppled, a chain hauled hand over hand, a gate held up overhead, a door held shut, a great wheel walked round; a cart by its handles, a boulder rolled. *The yard:* a works. *Emberdeep:* in the rooms and depths of B3 and B4. (gaps-action 16, 17, 21, 29; gaps-life 5, 15.)

**A9. Ways.** *The engine:* a run along a wall and up it, a board and a rail ridden standing, skates, a sledge, a bar swung round, a hook thrown and hauled on, a rope down a wall, a belly crawl. *The yard:* the hills, the rink, the tower. *Emberdeep:* the hook as an art; the wall beside a gap run across; bars over the void. (gaps-action 10, 13, 18, 20, 28, 31; gaps-life 16; engine-vs-playground 5.17.)

**A10. Friends.** *The engine:* carried over the shoulder or on the back, helped up, a hug, a high five, a toast, led by the hand or on a rope, a leg up; fallen, he crawls. *The yard:* the hurt traveller, the villager. *Emberdeep:* lost delvers found in the deep, carried out, who then live in Emberhold; a fallen friend crawls to the one who comes and is pulled up by the hand.
(gaps-life 10, 13, 17, 18, 25; gaps-action 15, 26, 32; gaps-reactions 11, 16, 28, 29.)

**A11. The side view's verbs.** `E.Platformer` gets `play` and `does` (every gesture then works from the side), a roll, a backstep, a crouch slide, pushing and pulling, a guard, doors and levers, a seat, kneeling, a glide and a zip line; the course gets a room to use them in, and things that hit back. (gaps-reactions 9, 10, 18, 30 to 32, 35; gaps-action 11; gaps-life 21; engine-vs-playground 5.13.)

**A12. What flies, and loose ends.** Catching, batting, bowling, a keeper's dive; out of breath under water; the ground shaking; a court for the jumps; a door kicked in; walks with a mood; work at a wall and at a desk; what the page draws for itself and every game wants (a chest, a find held up, the bow, the wound-up blow, "walk the last steps and then do it", the way down by a button); the small faults the readers found.

**B1. Holds and rides.** Foes that take hold of him (a husk clinches, a Brute hugs and slams, a crawler lands on his back, the Wyrm's jaws), short, warned of, broken by force or at once by a friend; and he takes hold of them: up on a dazed Brute's shoulders and into its own pack; onto a boss in the moment it is spent, holding on while it bucks; a boss's balance worn down until it falls. *The engine:* seized and breaking free, a seat that fights back, a stab from it. (ed-foes 1, 5, 6, 7; gaps-action 1, 19, 24, 27.)

**B2. Treasure.** The hoards already drawn open: a lid lifted quietly or split at once and heard; barred, cursed, and a chest that bites; barrels, pots and crates burst from blows and rolls; a great find held up; his head turns to what is hidden; altars to kneel at, a boon for a price; a camp's fire to rest by once a level. (ed-town 9.1, 9.5, 9.8; ed-levels 5, 16.)

**B3. Rooms made by hand.** Rooms written as rows of letters and set into the rock beside a level's own, off the way: a vault behind a gate and a windlass, a barrow, a ring where the doors shut and three waves come, a cell with somebody in it, a terrace with stairs (the picture raised, the rules flat); shut by what the depth is about (a cracked wall and a keg, a blood lock, three pylons); something in the caves' empty pockets and on the islets. More low walls. (ed-levels 3, 5, 9, 10, 18; ed-town 9.2, 9.7.)

**B4. One thing to do in every depth.** Carry the light (11); bridges that fall and foes that hang by their fingers (3); ride the ore cart (8); wind the sluice (14); drive the blade into a rune, a nest, a pylon (2, 7, 8); a pillar across a gap; ride the gale (4); haul the Brood Mother down on her thread (10); a gear walked round (9). (ed-levels 12 and 13; gaps-action 10.)

**B5. Down, and in.** He leaps into the waystone and the next depth begins with that fall going on, each theme landing him its own way; through a portal he steps. Packs at rest (round a fire, asleep, one on watch) that a careful player can take. (ed-levels 14; ed-foes 10, 17.)

**B6. Emberhold.** The tavern and its talk of what lies below, a meal before a descent, a strongbox carried home to be broken on the anvil, trophies, the iron struck by hand. (ed-town 9.3, 9.6, 9.11, 9.12.)

**B7. Five depths more.** When the rest stands: new layouts and elements built on it, with a boss at the end that is made to be climbed; all at once, since each new element deals the endless depths anew. (ed-levels 6, 7, 17.)

## The order

G1 and G2; then A1, A2, A3, A5, B2 and B4's first half side by side; then A4, B1, B3, B4's second half, A6, A7; then A8 to A12, B5, B6; then B7 and a release. Fights first, since a player meets them every second; what a level holds next; the town and the yard's far corners after.

## Decided

The owner has handed design calls to the agent before (2026-12-20: "just make those decisions for me you know best"). Each has its reason:

1. **Everything the four gap readers scored 6 or more is built**, and less where it comes free with a neighbour. What cannot be seen at a figure's size stays out: a clap before the chest, a hand at the chin, a stamp, a safe's dial, covering a yawn.
2. **No jump and no guard button in Emberdeep.** No pad button is free, its floor is flat, and what a jump would be for the roll does (A3). A guard is a skill in a slot (A6).
3. **Real height stays out of Emberdeep's rules** (a hundred lines assume a flat floor). A terrace is a raised picture over flat rules (B3), which was tried and reads.
4. **A finisher is the game's choice, the throw is the player's:** use alone finishes (life and a roll back, as now); use with the stick pushed hurls (no life back, but the room gets hit). So the good stays with whoever wants the quick way.
5. **A foe's hold is short:** a second and a half at most, one at a time in a level, always warned of, never from off the screen.
6. **Sadness, hunger and a hug between two who overlap** hardly read; the first two stay out, the hug is stood across the view (A10).

## Progress

Each package's line goes here, in its pull request: the package, the pull request, its switches, its stations, and what was decided.
