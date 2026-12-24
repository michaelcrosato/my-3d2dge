# What the playground's hero still cannot do that action games need

Read on `main` at `2721bfae` (v0.185.0), 2026-12-22. Nothing in the repository was changed.

**E** is `engine/my-3d2dge.js`; a number after it is its line. A bare file name is one of `src/emberdeep/`. "Tested" means I stepped a body in Node and read what it did (section 2). "Picture" is one of mine: a mock of the move on the engine's own figure at its real size (41 pixels tall with its hair in the isometric view), in the isometric, three-quarter and side views, left to right; and again at thirty pixels, in the isometric and the top-down view.

## 1. The short answer

1. **Alone, he can do nearly everything. With somebody else he can do almost nothing.** The engine has 82 actions and one of them moves two bodies: `takedown` (E 12075). Nobody can take hold of him but to lift him like a crate, he can hold nobody but over his head, and no foe can be finished but from behind or from above. That is the first gap in 39 of the 110 games I walked through and touches every genre.
2. **A blow has one way to end.** He is thrown on his back whichever way he was hit, stops dead at a wall, never loses his guard, never feels his blade ring off stone, never reels, is never shocked. In Emberdeep the words GUARD BROKEN float over a figure that only flinches.
3. **He has no left hand.** No shield, no second blade, no two-handed gun. What he holds is a registry of three things, all for the right (E 6291, 6317, 6327).
4. **Heavy things slide or open; none falls, rolls, rises by a chain or has to be held up.**
5. **His dodge turns him the way it goes:** back from a foe, he shows it his back. There is no step.
6. **A wall is for climbing, hanging and kicking off; not for running along.** Nor does he ride anything standing up.
7. **From a saddle or a gunner's seat he cannot fight, nor shoot out of cover.** On a seat, in cover, on a hip slide, a pole, a rope and afloat a blow is swung and not seen; on a seat and in cover the aim does not begin.
8. **The side view's body has 17 public members where the ground views' has 43:** it has the jumps, and of the verbs only lifting and throwing.
9. 32 gaps are real: 4 score 9, 7 score 8, 10 score 7, 8 score 6, 3 score 5. All but one were drawn first, in whole or in their main shape (the side view's is a body's and not a move's); four read weakly at thirty pixels (being chilled, a hand along the blade, the hold from behind, loading a gun) and say so.
10. They rest on five frames (section 4). The words of a struck body come first: each is small, and every fight in Emberdeep would show them.

## 2. How each thing was checked

- **The engine:** `API.md` whole; the headers of sections 11 to 11p, 16b to 16i, 17b to 17z, 19 to 19z (all 26 letters), 21g and 24; its lists dumped by loading it in Node (82 actions, 10 reactions, 24 blows, 20 fixtures, 18 gestures); every word a missing move might go by, searched for in it.
- **Tested**, with maps and bodies of my own (scripts `t2.mjs` to `t15.mjs`):

| what was asked | what it did |
|---|---|
| struck from behind, thrown down | flies 57.8 the way he faces, lies on his back: head 13.7 behind his middle, facing unchanged |
| thrown into a wall at a knockdown's speed | `vx` 0 on the step he meets it, no bonk, lies at its foot |
| carried by another, the stick pushed and jump pressed | state `{ z: 33, air: true }`; nothing else, he stays |
| hurled by another | state `{ air: true }` all the way: the jump's pose |
| lying, the stick held back 1.7 s | moved .00 |
| `dodge` straight back from a lock | 72 steps, 34 units, facing 3.14 throughout: his back to the foe |
| forty heavy blows on a guard, a tenth of a second apart | none lands, `guarding` still true |
| a slash in each state: how far the blade hand goes, ahead, across and up | standing 8 / 11 / 3; in the air, crouched, hanging, on a ladder, lying as far or further. On a seat, astride and on a hip slide 0 / 0 / 0; in cover 1 / 0 / 0; on a pole 1 / 0 / 1; on a rope 2 / 0 / 1; afloat no more than the stroke |
| the aim held on a saddle, and in cover | `aiming` 0 steps of 100, 0 of 80 |
| a sprinting jump at a slant into a wall | 55 steps of `hitWall`, then the floor |
| falling 50 held into a wall | 45 steps; 45 in the open |
| on a climbed wall, jump with the stick to the side | 0.0 across, 24.0 up |
| climbing a solid, and the solid then moved 40 | climbs it; carried 40.0, still on |
| a four-line fixture of my own, `way: 'lift'`, from 3 to 29 high | he squats, has it over his head in half a second, lets go |
| `hero.sit(E.seat({ at: [x, y, 0], legs: 0 }))` | sits on the ground |

- **Drawn:** `action-notes/mock.mjs` draws several figures and simple props in a cell with no browser; `m1.mjs` to `m7.mjs` hold the moves. **Their poses are in the rig's own units** (hips, shoulders, hands, feet, blade), so a builder can lift them as first key poses. The pictures: `action-notes/m1.png` to `m7.png` (mocks), `m1-small.png` to `m7-small.png` (the same at thirty pixels, isometric and top-down), `t1.png`, `t4.png`, `t6.png`, `t9.png`, `t11.png` (the engine as it is).
- **The pictures, row by row** (each row: six moments in the isometric view, six in three-quarter, six from the side):

| picture | rows |
|---|---|
| m1 | 1 seized, two knees (gap 2); 2 thrown over the shoulder (2); 3 hugged, and breaking free (1); 4 the riposte (5); 5 blades locked (27) |
| m2 | 1 the step back (3); 2 the step aside (3); 3 along a wall (10); 4 the blade thrown back (9); 5 the guard broken (9); 6 shocked (7) |
| m3 | 1 the capstan (17); 2 the chain (29); 3 the pillar (21); 4 the table (21); 5 the gate held up (16); 6 out of the stone, and held up (14) |
| m4 | 1 riding a board or a rail (18); 2 down a rope (28); 3 round a bar (20); 4 over the shoulder (26); 5 scrambling back (15); 6 face down, and up (8); 7 on a wall, and down it (8); 8 the shield (4) |
| m5 | 1 gathered, and the burst (22); 2 the blade lit (22); 3 held from behind (24); 4 a hand up (15); 5 hauled in on a hook (13); 6 a blow from the saddle (6); 7 the boulder (17); 8 the door held (16) |
| m6 | 1 chilled (7); 2 sick (7); 3 blinded (7); 4 the charge (23); 5 the long gun, and loading it (12); 6 the pick (25); 7 cowering, and at prayer (30); 8 the beast that bucks (19) |
| m7 | 1 the sway (3); 2 turning over in the air (8); 3 the friend lifted (32); 4 the taunt (22); 5 the leap aside (31) |

- **The games:** ten to a genre, from memory, a typical minute of each (section 7). The numbers of games below are counted from that table by script (`walk.mjs`). They say how often a move is met, not how much it matters: a genre may rest on a move five games have.

## 3. The gaps, ranked

Score: how much the playground lacks without it (1 to 10). Size: S one pull request, a pose or a table with a small rule; M a rule, its figure and a station; L several. The sizes are my estimates.

| # | gap | score | size | games of 110 | genres of 11 |
|---|---|---|---|---|---|
| 1 | [Held fast, and breaking free](#g1) | 9 | L | 39 | 11 |
| 2 | [A foe seized and thrown](#g2) | 9 | L | 28 | 9 |
| 3 | [A dodge that is a step](#g3) | 9 | M | 27 | 9 |
| 4 | [A shield, and anything in the off hand](#g4) | 9 | M | 24 | 10 |
| 5 | [Finishing moves from the front and on the ground](#g5) | 8 | M | 39 | 11 |
| 6 | [Fighting from a saddle, a gunner's seat and cover](#g6) | 8 | M | 30 | 11 |
| 7 | [What ails him shows: shocked, chilled, sick, blinded](#g7) | 8 | M | 30 | 10 |
| 8 | [Thrown the way he was hit](#g8) | 8 | M | 27 | 8 |
| 9 | [Thrown open: the blade thrown back, the guard broken, the body reeling](#g9) | 8 | M | 21 | 7 |
| 10 | [A run along a wall, and up it](#g10) | 8 | M | 10 | 4 |
| 11 | [The side view's body has almost no verbs](#g11) | 8 | L | 7 | 4 |
| 12 | [A long gun in two hands, and loading it](#g12) | 7 | M | 37 | 9 |
| 13 | [A hook thrown, and what it bit hauled in](#g13) | 7 | M | 20 | 9 |
| 14 | [Pulled out, and held up](#g14) | 7 | S | 19 | 6 |
| 15 | [Down and still in it](#g15) | 7 | M | 12 | 6 |
| 16 | [A weight borne: a gate held up, a door held shut](#g16) | 7 | M | 11 | 6 |
| 17 | [A bar walked round, a cart pushed, a boulder rolled](#g17) | 7 | M | 9 | 6 |
| 18 | [Sliding on his feet: a rail, a shield, ice](#g18) | 7 | M | 8 | 4 |
| 19 | [Holding on to a beast that bucks](#g19) | 7 | L | 8 | 5 |
| 20 | [Round a bar](#g20) | 7 | M | 6 | 3 |
| 21 | [Toppled and flipped](#g21) | 7 | M | 5 | 5 |
| 22 | [Between the blows: a war cry, the blade lit, a taunt](#g22) | 6 | S | 27 | 8 |
| 23 | [The shoulder charge](#g23) | 6 | M | 17 | 7 |
| 24 | [Held from behind](#g24) | 6 | M | 14 | 5 |
| 25 | [A heavy tool's swing: pick, hammer, spade](#g25) | 6 | M | 12 | 5 |
| 26 | [Over the shoulder](#g26) | 6 | S | 11 | 3 |
| 27 | [Blades locked](#g27) | 6 | M | 5 | 2 |
| 28 | [Let down a wall on a rope](#g28) | 6 | M | 5 | 4 |
| 29 | [Hauled hand over hand](#g29) | 6 | M | 3 | 2 |
| 30 | [Fear and awe: cowering, praying](#g30) | 5 | S | 8 | 5 |
| 31 | [A wall's other ways: a leap aside, a slide down](#g31) | 5 | S | 5 | 4 |
| 32 | [A friend lifted up a wall, and a hand down after](#g32) | 5 | M | 5 | 4 |

`engine-vs-playground.md` (beside this file) came at some of these from the captured clips: its 5.4 is gap 3, 5.5 gap 8, 5.6 gap 9, 5.10 gap 4, 5.11 gap 25, 5.12 gap 23, 5.16 gap 30, 5.19 gap 12, 5.22 gap 22, 5.25 a part of gap 7. It also lists what the engine has and the yard never shows (fists, kicks, the gun, the cast): not gaps, and not repeated here.

## 4. Five frames, and the order they give

| frame | what it is | the gaps on it | first |
|---|---|---|---|
| **A. Words of a struck body** | an entry of `E.ACTIONS` that answers a word of the state and dies away (11p); no rule, or a line of one | 7, 8, 9, 22, 30, and the pose half of 1 | 9: recoil, guard broken, reeling |
| **B. Two bodies, one rule that lasts** | `takedown` places two bodies for a fixed time; this is the same held until one of them ends it: a holder, a held, who is winning. `E.Action` with `other` already runs on any two bodies, a Mover or not | 1, 2, 5, 15, 19, 24, 27, 32 | 5 (fixed time, needs nothing new), then 1 |
| **C. A load that pushes back** | 24's fixtures go where the hand takes them; these resist: a part that creeps up while he works and slips back when he rests | 14, 16, 17, 21, 25, 29, and the haul of 13 | 21 |
| **D. Ways along walls and lines** | a list the game names and a catch, as poles, rails and ladders are | 10, 18, 20, 28, 31 | 18: rails met from above |
| **E. What a hand holds** | a registry for the left hand beside the right's | 4, 12, 14, 26 | 4 |

By themselves: 3 (a second entry beside the roll), 6 (two rules that shut the blow and the aim out), 11 (a clock for actions on the other body), 23.

**The order I would build in:** frame A (each small, each seen at once in both games), and 3 beside it; 5; then 1, and on it 2, 27, 24; frame C from 21; 4; frame D; 6; 19; 11 last, for it is the largest and Emberdeep has no use for it.

**Two things that hold for all of them:**

- **Emberdeep's hero is no `E.Mover`** ("no E.Mover ever holds him", 24-moves.js:5). A rule built in the Mover gives the game nothing; the pose does. So build each in two halves: the pose as an entry that answers a word (or a paired action run by `new E.Action`, as the execution is, 23-executions.js:58-60), and the rule beside it. Codex and Dan have bodies of their own: a new word wants a stand-in there and a row in `CHAR_STATES` (18-characters.js:126).
- **Section 19 has no letter left** (19, 19a to 19z are all taken; 17 ran out before it: E 14940-14941). What comes next needs a new number: 25 is free.

## 5. Each gap

**What he does**, **The rule** and what the playground could have are proposals. Under **In Emberdeep**, what has a file and a line beside it is there today; the rest is proposal.

<a id="g1"></a>
### 1. Held fast, and breaking free

Score 9. Size L. 39 of 110 games, 11 of 11 genres.

- **What he does.** A foe's arms close round him and he is jerked off his feet: arms pinned, legs kicking. He wrenches from side to side, harder at each press, until the hold bursts: his arms fly open, the holder is thrown back a step, he lands in a wide stance. The same rule pins him on his back under a beast, wraps him in a web or a net, and keeps one foot in a trap.
- **Who needs it.** Horror and soulslikes above all, brawlers, 3D adventures, action RPGs (a web, a net, ice): the one thing a foe can do to him that is not a blow.
- **The rule, as I would write it.** `foe.seize(hero, 'hug')`, or `'pin'`, `'bound'`, `'foot'`; a thing of the game's may be the holder. `hero.seizedBy` is who, `hero.gripLeft` 1 to 0 what is left of the hold: each press, and each turn of the stick from side to side, takes some; it creeps back; at 0 `brokeFree` is true for a step, the holder is shoved off, the mercy time runs. What it costs a second is the game's. A hit on the holder ends it. A body driven by an intent breaks out by the same word, so it works for a foe he holds (gaps 2 and 24).
- **Does it read?** Yes, at once: he hangs a third of his height off the floor, legs going, and the break throws four arms wide. Picture m1, row 3.
- **The closest today.** A body in another's hands: `heldBy`, section 17f ("then stands still in the hands", E 13086-13087; its step is one line that returns, E 12600). It takes no input and is drawn in the jump's pose: tested, its state is `{ z: 33, air: true }` with the stick pushed and jump pressed. Emberdeep stops him only by a freeze or a stun, which he waits out, his figure not stepped, or its flinch held (05-elements.js:81-83; 20-hero.js:348); a web is a slow floor (33-beasts.js:367); no file has a word for struggling.
- **Start from.** 17f for who places whom each step (`T.x = x`, E 13184); 19x for a number that wears down and mends (`_gdPre`, E 16983); two words, `seize` and `seized`, each an entry of E.ACTIONS that answers a word, as in 11p.
- **In the playground.** The street: a wrestler beside the sparring partner; by him a net that falls and a trap in the grass.
- **In Emberdeep.** The Grave Brute and the Flesh Titan hug; a pouncing crawler pins him on his back; the Brood Mother's web wraps him (depth 10), and fire frees him; frozen, he cracks the ice by his own presses; hands out of the floor in the Crimson Rush (depth 12). In a party a friend's blow frees him: the first thing there one hero does for another in the middle of a fight.
- **Mind.** The other foes must hold back while he is held. The autopilot must press. Online it wants a message of its own, as the execution has (98-net.js:241).

<a id="g2"></a>
### 2. A foe seized and thrown

Score 9. Size L. 28 of 110 games, 9 of 11 genres.

- **What he does.** He steps in and takes a foe by the collar; a knee or two doubles it over; then he turns under it and throws it: ahead over his shoulder onto its back, behind him in a fall, or with a shove that sends it reeling into the others.
- **Who needs it.** Every beat-'em-up is built on it; stealth, hack and slash, open-world fist fights, pirates in a tavern.
- **The rule, as I would write it.** `hero.seize(foe)` from in front and within an arm; 1.6 s at the most. The attack button is the knee; with the stick it is the throw, by the way it points: ahead, back, aside; a jump lets go. The thrown one flies as a tossed body does (`thrown`, `crashed`: 17f) and lies as gap 8 has it. Small foes, or any whose guard is broken (gap 9).
- **Does it read?** The throw reads best of all that two bodies can do: one over the other's head, then flat beyond him. The hold by itself is two bodies run together, so it is kept short and the held one jerks. Picture m1, rows 1 and 2.
- **The closest today.** `take()` and `toss()` (17f; E 13101, 13114): over the head from any side, the held one hanging in the jump's pose, and any Mover, stunned or not (tested; the card says a stunned one). `takedown` (17b, E 12075): one fixed kill, from behind or from above.
- **Start from.** `takedown`: an entry of E.ACTIONS whose `at()` returns `other` places both bodies, and `new E.Action(name, { body, other })` runs on any two, a Mover or not. The knees and the throws are three such entries; only the hold between them needs gap 1's rule.
- **In the playground.** The slimes' pen has bodies to hurl; the sparring partner to seize.
- **In Emberdeep.** Seize a reeling foe in place of executing it, and throw it: over the edge (depth 3), into the lava (depth 5), onto a stormglass pylon (depth 8), into its own pack. A kicked body bowls the others over already (26-skills-melee.js:491), and there is a power called Ninepins (41-loot.js:300): the rest of the machine is there.
- **Mind.** Ten kinds of foe have a person's body (30-monsters-core.js:508-516, 31-monsters.js, 32-wardens.js); a slime is lifted and thrown as a ball.

<a id="g3"></a>
### 3. A dodge that is a step

Score 9. Size M. 27 of 110 games, 9 of 11 genres.

- **What he does.** His face still to the foe, he springs back off his front foot, low, and lands wide with his blade up; or aside, off the outer foot. With the stick let go he only sways: the trunk thrown back under the cut, his feet where they were.
- **Who needs it.** Soulslikes, hack and slash, locked-on adventure (Ocarina of Time), brawlers with a weave: wherever one foe is watched. A roll is for a crowd.
- **The rule, as I would write it.** `hero.step(dir)`: .22 s, some 26 units; hits miss from .04 to .18; he keeps the way he faces, or his lock. From .16 a blow may leave it. A second follows at once, a third waits a quarter second. `dodge()` stays the roll: with a lock the button steps, held it rolls.
- **Does it read?** By its travel, the wide low landing and a puff at the foot; the pose alone is a small change. The sway reads very well: a body bent back under a blade. Pictures m2, rows 1 and 2; m7, row 1.
- **The closest today.** `dodge(dir)` rolls (17c, E 12104), and turns him round: dodged straight back from a lock he has his back to the foe the whole way (tested: facing 3.14 for all 72 steps, 34 units). The side views' body has a dash (16b); the backflip is a jump (17e). The figure has a pose for the state's `dash`, bent low.
- **Start from.** The roll's entry (E 12030), with three pictures by the way it goes against the way he faces. Captured references: Dodge_back, Dodge_left, Dodge_right (MESH2MOTION).
- **In the playground.** The sparring partner's sand: his heavy blow is made for it.
- **In Emberdeep.** A perfect dodge slows the world already (20-hero.js:172-178). With no stick pushed, a step back from the foe he faces, and a thrust out of it: an answer to one foe as the roll is to many. Codex folds back, Dan skitters.

<a id="g4"></a>
### 4. A shield, and anything in the off hand

Score 9. Size M. 24 of 110 games, 10 of 11 genres.

- **What he does.** A round shield hangs at his left side as he runs. He raises it: his left side comes forward, the disc before his chest, the blade back and ready, and he walks in behind it. A blow stops on the disc. He drives it into a face. When both hands are wanted it goes onto his back.
- **Who needs it.** Soulslikes, Zelda and its kin, action RPGs, police and knights as foes in anything; and what else a left hand holds: a second blade, a pistol, a torch.
- **The rule, as I would write it.** `new E.Humanoid({ off: 'shield' })`: a registry beside the weapons', `E.Humanoid.off(id, { draw, rest, back })`. With 19x, `guardPose: 'shield'`; crouched behind it he is covered from above too; a blow with the left hand (`bash`).
- **Does it read?** By the disc: ten pixels of plain colour, at his side or before him. The clearest guard there can be. Picture m4, row 8.
- **The closest today.** The guard is his weapon held upright, or bare fists (19x, E 16942-16944). What he can hold is a registry of three, all for the right hand: sword, gun, staff (E 6291, 6317, 6327). There is no shield in the engine. Two games drew a thing in the left hand by themselves: Emberdeep's Bulwark (31-monsters.js:656, 678) and the yard's bow (93-playground.js:151).
- **Start from.** The Bulwark's kite shield (31-monsters.js:677-700) is a shield drawn front and back and shaded; the pose is `E.ACTIONS.parry`'s neighbour (E 17021).
- **In the playground.** The sparring partner; a rack with a shield in the house's workshop; the lookout's tomatoes to stop.
- **In Emberdeep.** The hero has no guard: his only defence is the roll (20-hero.js:269-282). A shield in a slot of its own is a second way to play: hold it to walk in, press on the blow to turn it back, ride the gale behind it (depth 4), slide on it (gap 18). The biggest change to play on this list. The figure and the rule are M; with loot, stats and balance it is L.
- **Mind.** A new defence moves the balance, which is the players' and the owner's.

<a id="g5"></a>
### 5. Finishing moves from the front and on the ground

Score 8. Size M. 39 of 110 games, 11 of 11 genres.

- **What he does.** A foe thrown open: he steps in, runs it through, holds a beat, sets a foot to its chest and pushes it off the blade. A foe on its back: he stands astride it, drives the blade down with both hands and wrenches it out. A big one: up off its knee, the blade down behind the collar.
- **Who needs it.** Soulslikes (the riposte), hack and slash, stealth caught from the front, brawlers and shooters that end the fallen.
- **The rule, as I would write it.** Three entries beside `takedown`, each with its `other`: `riposte`, `groundStab`, `fell`. The game asks for one by how the foe stands: from behind, open, down, big.
- **Does it read?** Best on the ground (one stands over one who lies), then the push off the blade; the thrust itself is short. Picture m1, row 4.
- **The closest today.** `takedown` (E 12075): the same thrust from behind each time, or from above. It goes round to the back by itself, so from the front there is none. `plunge` is the blow down with no pair (E 6515).
- **Start from.** Copy `takedown`: about twenty lines each.
- **In the playground.** The sparring partner once parried (he reels for 2.8 s now and a cut floors him), and the sentry from the front.
- **In Emberdeep.** The execution is one animation for every foe, all game (23-executions.js:57-78, `new E.Action('takedown', { body: h, other: m, aerial })`). Three more, chosen by how the foe stands, need no new rule there: that line takes another name. In the Crimson Rush (depth 12) the one on the ground is quick and keeps the streak alive.

<a id="g6"></a>
### 6. Fighting from a saddle, a gunner's seat and cover

Score 8. Size M. 30 of 110 games, 11 of 11 genres.

- **What he does.** Astride, he leans out and sweeps the blade low past the horse's shoulder, to either side; or lets go the reins, turns in the saddle and draws. On a gunner's seat he turns with the gun. In cover he leans out past its end, shoots, and is back.
- **Who needs it.** All eleven genres have a game that wants one of the three: horse archers, turrets, carts, cover shooters.
- **The rule, as I would write it.** `seat.fights: true`: the seat keeps his legs and lets a blow and an aim have the rest. `seat.turns`: he and the gun turn with his aim. In cover the aim button leans him out where a peek would; let go, it looses and he is back in .2 s.
- **Does it read?** Yes: the blade up over the horse's back; the lean out of cover is the peek that is there. Picture m5, row 6.
- **The closest today.** A blow on a seat is not shown: through a whole slash his hand never leaves his lap (tested; picture t4, rows 2 and 4). Nor is one in cover, on a hip slide, on a pole, on a rope or afloat, while from a lip, a ladder, the air, a crouch or his back it is (tested: how far the hand goes). An aim does not begin on a seat, nor in cover (`_amFree`, E 17538; tested: 0 steps of 100, 0 of 80). What may play over a seat is a drink, a book, a point, a nod (19z, E 17199).
- **Start from.** The seat's `under` (11c, E 6684; E 17199-17206), and 19s's peek with 19a's draw laid on it. For the rest, what 11p does for a ladder and a lip: the arm goes from where the pose has the shoulder (E 7272).
- **In the playground.** The range: marks along the horse's road; a gun on a post; a low wall before the marks.
- **In Emberdeep.** A mine cart on its rails stands in the mine as dressing (51-themes.js:713): ride it through the Stormglass Mines (depth 8), cutting at what leaps on. A ballista on the Leaping Spires (depth 13).

<a id="g7"></a>
### 7. What ails him shows: shocked, chilled, sick, blinded

Score 8. Size M. 30 of 110 games, 10 of 11 genres.

- **What he does.** Shocked: rigid, arms and legs flung out, shaking on the spot, then down on a knee. Chilled: arms about himself, small stiff steps, his breath. Sick: doubled over a hand on his belly, lurching. Blinded: a forearm over his eyes, the other hand feeling ahead.
- **Who needs it.** Every genre but one: a trap, a gas, a taser, a poison, cold water. Of the 110 games 30 show one.
- **The rule, as I would write it.** Words the game sets, as `burning` is (19e): seconds, or a share. The body minds them: shocked it cannot move, chilled it is slow to start, blinded the stick wanders a little. Water passes a shock on; a fire ends a chill.
- **Does it read?** Shocked: at once, an X with sparks. Sick and blinded: well. Chilled: weakly; the narrow outline, the shake and the breath have to do it together. Pictures m2, row 6; m6, rows 1 to 3.
- **The closest today.** `burning` is the only one there is (19e, E 15324); `tired` and `limp` (17q) and `faceArm`, a forearm against the wind (19n, E 16025), are near. The moves plan put shock and weather under Later (HANDOFF-MOVES.md:1764-1765).
- **Start from.** `burning`'s word and pose (11p). Four small ones: each S.
- **In the playground.** A reaction lane beside the coals: a coil that sparks, a cold spring, a bad mushroom, a puff of smoke.
- **In Emberdeep.** Twelve statuses (05-elements.js:18-49), told by sparks, a tint or a word: a stunned foe is a flinch held (30-monsters-core.js:355-356), a chilled one the same figure at three quarters of its pace. With these the player sees who is shocked, on the hero and on ten kinds of foe, with no icon.

<a id="g8"></a>
### 8. Thrown the way he was hit

Score 8. Size M. 27 of 110 games, 8 of 11 genres.

- **What he does.** A great blow turns him over in the air. From behind it throws him onto his face, and he pushes himself up on his arms. Into a wall he hits it flat, slides down it and sits. And he dies the way he was struck: on his back, on his face, crumpled to his knees, down a wall.
- **Who needs it.** Whoever fights: brawlers, hack and slash, shooters, 3D adventures. Of the 110 games 27.
- **The rule, as I would write it.** In `knock` with `hitSides` (19g): over a weight of 1.2 the flight turns over; struck from behind he lies on his front and gets up another way; a wall met at 90 or faster is a `splat`, then 17s's sit and shake. `pose: 'die'` takes the same side and weight.
- **Does it read?** The turn in the air and the slide down a wall read at once, face down by the cape and the hair where his face was. Pictures m7, row 2; m4, rows 6 and 7.
- **The closest today.** A knockdown is always on the back: `_knRig` says `down: 1` (E 13386) and the figure is turned "backward so it lies flat, face up" (E 5755). Tested: struck from behind he flies 58 units the way he faces and lies on his back, his head behind him. Thrown at a wall he stops dead, speed 0, no bonk. A thrown body flies in the jump's pose. There is one death (E 5369).
- **Start from.** The figure can do two of the four now: `flip`, `aerial` and `spin` turn it over in the air (E 5218), and the belly slide lies on its front (E 11312). Captured: Fall_On_Face, Get_Up_Face_Down (CMU). Splat hands over to 17s's `_bkStep` (E 14603).
- **In the playground.** The swinging log with a wall behind it; the drill sentry's heavy blow from behind.
- **In Emberdeep.** Every foe with a person's body dies one death, `pose: 'die'` (30-monsters-core.js:387). A kicked body "tumbles" by turning on its heel, `m.facing += dt * 13` (26-skills-melee.js:497), and one slammed on a wall stands there flinching. Four deaths and a real tumble are the most seen change on this list: every kill shows one.

<a id="g9"></a>
### 9. Thrown open: the blade thrown back, the guard broken, the body reeling

Score 8. Size M. 21 of 110 games, 7 of 11 genres.

- **What he does.** His cut meets stone or a shield: the blade springs back over his shoulder and he after it, half a step. His guard takes one blow too many: his arms fly wide, he staggers back, the point drops to the ground. Struck once too often he reels: feet planted, the trunk going round, the head after it, arms hanging.
- **Who needs it.** Soulslikes and hack and slash rest on it: when it is his turn. Brawlers, duels, a drunk pirate.
- **The rule, as I would write it.** `blade.recoil()` on an E.Attack: the blow is over, .28 s of it, no chain. `guardMax`: a guard wears by the weight of what it stops, mends while it is down, and at nothing `guardBroken` is true for 1.1 s. `hero.dizzy = 2`: the game's to set, as burning is; the stick drifts him, no blow and no guard.
- **Does it read?** Of everything drawn for one body these read best: the arms leave the outline. Picture m2, rows 4 and 5.
- **The closest today.** `E.Attack` can start, hit and cancel, no more. A guard never gives: 40 heavy blows a tenth of a second apart, none lands and it still stands (tested). "What a blocked blow costs the one who threw it (a recoil, a dizzy spell after a parry) is the game's" (E 16960). The yard's partner has a flinch for the one and a pose of the page's for the other (93-playground.js:2297, 2235).
- **Start from.** 11p's words that die away from 1 (`kickOff`, `headHit`, E 7500); `pgDizzy` (93-playground.js:2235) moved in as it is. Captured: Idle_Shield_Break, Dizzy. Three, each S.
- **In the playground.** The sparring partner on both ends of it; a stone post to cut at.
- **In Emberdeep.** The Bulwark's shield is knocked aside by a rule that is there, and the player is told by the words GUARD BROKEN over its head while it flinches; his own blade "bounces off" as a shove (31-monsters.js:662-671). Whom he may execute is told by an outline that flickers (23-executions.js:99). Give all three their body.

<a id="g10"></a>
### 10. A run along a wall, and up it

Score 8. Size M. 10 of 110 games, 4 of 11 genres.

- **What he does.** At a run and a slant he leaves the ground onto the wall and goes on along it, his feet on the face, the whole body leaning out from it, a hand brushing the stone. The line rises, levels, falls; he kicks off across, or catches a lip. Head-on, two steps go straight up it and his hands find a top no jump of his reaches.
- **Who needs it.** Parkour is this move (Prince of Persia, Mirror's Edge, Titanfall 2); hack and slash and 3D platformers have it too. The plan set it aside as Later: "it needs routes made for it" (HANDOFF-MOVES.md:1761-1762).
- **The rule, as I would write it.** `wallRun: true`: on a jump press, or in the air, going along a face 40 high or more at a run or faster and within 55 degrees of it: .9 s at a quarter of the fall, his speed his own. A jump leaves it out and ahead; a lip, a pole, a rail or the next wall takes over; the wall's end drops him. Head-on, the two steps add 18 to his reach.
- **Does it read?** Yes, in every view: nothing else leans so. Picture m2, row 3.
- **The closest today.** The wall kick (17e, E 12921). A sprinting jump at a slant into a wall slides along it for 55 steps and falls (tested).
- **Start from.** `map.wall` (E 8889) gives the face; the analog body's bank and gait the picture; 17e's kick the way off.
- **In the playground.** The cliff's north face, beside a gap too wide to jump.
- **In Emberdeep.** Its levels are flat and its rules count on it. But the rope and the line carry him over the void in an action that owns his place (24-moves.js:73-75), and this can be a third: where a wall runs beside a gap, run it across. The Sundered Bridges (depth 3), the Leaping Spires (depth 13).

<a id="g11"></a>
### 11. The side view's body has almost no verbs

Score 8. Size L. 7 of 110 games, 4 of 11 genres.

- **What he does.** From the side he moves, and lifts a box and throws it, and that is all. He cannot open a door, pull a lever, push a crate, raise a guard, aim, sit on a bench, drink, hide, or be seized.
- **Who needs it.** A whole view: side-on stealth (Mark of the Ninja), puzzle platformers (a crate to push), Metroid and Castlevania, Prince of Persia, side-on horror.
- **The rule, as I would write it.** First `hero.play()` on `E.Platformer`: 11c's actions run on the Mover's clock alone, and drinks, gestures, a reach, a hit's words all come with it. Then the crate pushed and pulled; doors and levers (`operate`); a guard; the aim; last the seats and hiding.
- **Does it read?** It is the best view of all for it: every arm shows.
- **The closest today.** 17 public members beside the Mover's 43. It has `take`, `toss` and `putDown` (16c); it has no `play`, `dodge`, `operate`, `reach`, `sit`, `kneelAt`, `faceTo`, `startle`, `sheathe`, `takeCover`, `drag` (listed from the engine); none of the switches `guard`, `aim`, `cover`, `shove`, `crouchSlide`, `stumble`, `setDown` (API.md:431-445). It is more than the plan's F1, doors and seats, "built when a side-view game needs them" (HANDOFF-EVERYDAY.md:168-172, 197-201).
- **Start from.** The Mover's `play`, `_do` and `_doStep` (E 12299-12327), some thirty lines. The fixtures keep their state in themselves so that "a port has less to move" (HANDOFF-EVERYDAY.md:199-200).
- **In the playground.** The side course: a crate, a door, a lever and a guard who strikes, between the ladder and the hill.
- **In Emberdeep.** None today: Emberdeep is not played from the side.

<a id="g12"></a>
### 12. A long gun in two hands, and loading it

Score 7. Size M. 37 of 110 games, 9 of 11 genres.

- **What he does.** Both hands on it: across his chest as he runs, up to the shoulder to aim, a kick at each shot that rocks him back. To load, the muzzle drops, the left hand goes to his belt, comes up and slaps it home.
- **Who needs it.** Shooters from above, horror, heists, stealth: 37 of the 110 games, nine genres.
- **The rule, as I would write it.** A weapon with `both: [ahead, up]` has his left hand on it in every stance (a contact: 11j). `aimPose: 'gun'` for 19a. `hero.play('reload', { on: { in() {} } })`: muzzle down .25, belt .35, in .15, up .3; he walks on under it.
- **Does it read?** The gun by its length. Loading it fairly at forty pixels and hardly at thirty: the muzzle going down is all there is, so it wants a sound and a clip that falls. Picture m6, row 5.
- **The closest today.** `weapon: 'gun'` is a pistol in the right hand, the left arm hanging, or swinging as he runs (E 6317; picture t11, rows 1 and 2). Nothing loads.
- **Start from.** `E.Humanoid.weapon` with a draw of its own; 19a's draw and follow-through. Captured: Pistol_Reload, two-handed aims (QUATERNIUS).
- **In the playground.** The range, a third thing on its rack.
- **In Emberdeep.** None for the heroes. A crossbow for a husk that keeps its distance.

<a id="g13"></a>
### 13. A hook thrown, and what it bit hauled in

Score 7. Size M. 20 of 110 games, 9 of 11 genres.

- **What he does.** He whirls it once and throws; the line snaps tight. A light foe is yanked off its feet and lands sprawling before him. A heavy thing comes hand over hand while he leans back against it. A thing that will not come brings him to it.
- **Who needs it.** Zelda, Sekiro, Devil May Cry's Snatch, a lasso, a harpoon, a tow cable: 20 of the 110. The plan left "a grapple-zip" out as one game's gimmick (HANDOFF-MOVES.md:1771-1772); the pull is not one.
- **The rule, as I would write it.** `hero.hook(at)`: 19a's throw, a line that flies at 300 to `hookLen` (110). The game says what it bites; mass says the rest: lighter is yanked (.25 s), its like is hauled, heavier or fixed reels him in.
- **Does it read?** Yes: the line, and two bodies leaning apart. Picture m5, row 5.
- **The closest today.** `swingFrom` reels him to a point (17n, E 13916). `aimThrow` throws (E 17635). `pull` and `drag` walk backward with a thing at his feet (17m, 19j, E 15669). Nothing comes to him from afar.
- **Start from.** 19a for the throw, 17n for the reel, 19j's pull for the hauling pose.
- **In the playground.** Across the pond: a crate on the far bank, a slime, a ring.
- **In Emberdeep.** Over the chasms (depth 3): a foe hooked on the far side comes through the void. The shield torn off a Bulwark. A keg dragged into a pack. One skill, a rune for each.

<a id="g14"></a>
### 14. Pulled out, and held up

Score 7. Size S. 19 of 110 games, 6 of 11 genres.

- **What he does.** Astride it, both hands low, he heaves: it shifts, sticks, shifts; it comes all at once and he goes back a step with it over his head. Then one arm straight up and his face to it: look what I have.
- **Who needs it.** Adventure of every kind: the sword in the stone, the find held up; a torch, a lantern, a sword raised to the light. 19 of the 110.
- **The rule, as I would write it.** `hero.pullOut(thing, { pulls: 3 })`: a press a heave; `pulled` true as it comes. `hero.play('aloft')`, a table of 11f's: up .3, held .9, or kept up while he walks: a find, a torch, a banner.
- **Does it read?** Both, very well: a crouch, then a figure half as tall again. Picture m3, row 6.
- **The closest today.** The yard has `aloft` (the chest's gem) and `pgLamp` as poses of its own page (93-playground.js:259, 284): not the engine's, and the Wanderer's alone. `reach` and `take` lift nothing that resists.
- **Start from.** Move the page's `aloft` into 11f's tables. Two small ones.
- **In the playground.** The chest as it is; a blade in a stone by the cliff.
- **In Emberdeep.** A legendary picked up flies to his hands, its name over him, and he does nothing (41-loot.js:1080-1088). Let him hold it up a second in its own light. A blade in a stone, one to some depths: three heaves with the pack coming. In the Lightless Maw (depth 11) the lantern held up widens the light and slows his step.

<a id="g15"></a>
### 15. Down and still in it

Score 7. Size M. 12 of 110 games, 6 of 11 genres.

- **What he does.** Thrown down he does not lie there: he pushes himself back along the ground on hands and heels, his face to what stands over him, or rolls aside. Beaten, he crawls on his elbows. A friend gives him a hand: the arm goes down, takes hold, and both lean back as he comes up.
- **Who needs it.** Co-op of every kind, horror, brawlers: the seconds after a knockdown, which are nothing today.
- **The rule, as I would write it.** Down, the stick scrambles him back at 26, a roll press rolls him aside, a jump gets him up as it does. `hero.fallen = true` (the game's): he crawls at 10 and does nothing else. `friend.raise(hero)`: a paired action, a second long.
- **Does it read?** The scramble and the hand up at once; the crawl is the prone one the figure has. Pictures m4, row 5; m5, row 4.
- **The closest today.** Down, the stick does nothing: .00 units in 1.7 s (tested). `kneelAt` tends one who lies there (19v). The figure crawls prone on its elbows (16c, E 11194), but the ground views' body never asks for it.
- **Start from.** 17h's `_knStep` (E 13364), where the stick is passed over; `getUp` for the hand's other half.
- **In the playground.** The hurt traveller behind the house: raised by the hand; the drill sentry, who comes on.
- **In Emberdeep.** In a party the fallen lies as the dead do and a friend kneels by him until a ring fills (86-party.js:28-33). Let him crawl toward the friend, and end it with the hand that pulls him up. The best moment for two players on this list, for little.

<a id="g16"></a>
### 16. A weight borne: a gate held up, a door held shut

Score 7. Size M. 11 of 110 games, 6 of 11 genres.

- **What he does.** He squats, takes the gate's foot, heaves it to his chest, gets under it and locks his arms: knees shaking he holds it while the others go through, then lets go and it falls behind him. Or his back is to a door that is being beaten in: each blow jolts him and opens it a hand's breadth, and he drives it shut.
- **Who needs it.** Horror (hold the door), hack and slash (God of War's gates), adventure with a friend, heists.
- **The rule, as I would write it.** A fixture's way `bear`: its part goes up with his heave and stays up only while he holds it (`bearing`); his breath runs down; he may shuffle on under it. `hero.holdShut(door)`: `door.ram(k)` from the other side pushes against him.
- **Does it read?** The gate is one of the strongest pictures of all. The door reads from the side and three-quarter; facing away in the isometric view only the jolts do. From straight above the gate is a line. Pictures m3, row 5; m5, row 8.
- **The closest today.** A way `lift` takes a thing from his shins to over his head in half a second and lets go of it (a four-line fixture of my own, tested: hands 7 to 26 high). `leanOn` a wall is a rest (19v, E 16771).
- **Start from.** 24's `opLift` (E 19817) that does not end; a way needs a word in WAYS (E 19418).
- **In the playground.** The house's gate; a door with a dog behind it.
- **In Emberdeep.** A gate at a depth's end that comes down: one holds, three go through; alone, hold it, slip under, or prop it with a pillar (gap 21). Hold a door while a fuse burns.

<a id="g17"></a>
### 17. A bar walked round, a cart pushed, a boulder rolled

Score 7. Size M. 9 of 110 games, 6 of 11 genres.

- **What he does.** His chest to a bar and his hands on it, he leans and walks, and the great wheel goes round with him. A cart goes before him by its handles and steers as he turns. A boulder rolls ahead of his hands, one over the other on it, and downhill runs away from him.
- **Who needs it.** Pirates (the capstan), adventure and puzzle, heists; the plan's Later has "pushing a cart" (HANDOFF-MOVES.md:1765).
- **The rule, as I would write it.** 17m's shove, with a say in where the thing may go: `pushable: { hub: [x, y] }` a circle, `{ wheels: true }` ahead and turning with him, `{ rolls: true }` any way, on by itself down a slope and over what is in its way. Two at one wheel push twice as hard.
- **Does it read?** The wheel is the best moving thing there is from above. The boulder reads by itself turning. Pictures m3, row 1; m5, row 7.
- **The closest today.** A shoved block slides "straight along its own axis" (17m, E 13794). A valve is turned from a stand (E 19304), a crank by one hand (E 19309).
- **Start from.** 17m; `map.moveSolid` with a facing turns a solid and carries who stands on it (21g).
- **In the playground.** A capstan by the pond that hauls the raft in; a barrow on the lane; a boulder on the hill.
- **In Emberdeep.** Gears turn in the floor of the clockworks as dressing (51-themes.js:742): walk one round to wind a time well up again (depth 9). A sluice in the Aqueduct that draws the tide down (depth 14). A boulder sent down the Shuddering Descent (depth 15).

<a id="g18"></a>
### 18. Sliding on his feet: a rail, a shield, ice

Score 7. Size M. 8 of 110 games, 4 of 11 genres.

- **What he does.** Sideways on, knees deep, arms out wide: down a rail, on a shield down a bank, over ice before the wind. He leans to steer, hops, and lands on it again.
- **Who needs it.** 3D platformers (grinding), Breath of the Wild's shield, pirates, anything downhill.
- **The rule, as I would write it.** `rails: [{ ..., ride: true }]`: come down on it and he rides it on his feet, as `slide: true` has him hang under it. `hero.board = true` on a slope or ice: 17x's slide standing up, steered by leaning, a jump off at any time.
- **Does it read?** The clearest outline of all I drew, in every view. Picture m4, row 1.
- **The closest today.** A steep hill is slid down sitting (17x, E 14749); a line is hung from (17p, E 14241); a beam is walked, arms out (17g, E 13203); on ice his feet go from under him (17y, E 14833).
- **Start from.** 17p's list and catch, met from above; 17x for the hill.
- **In the playground.** The slide and the rink; a rail beside the zip line.
- **In Emberdeep.** The Rime Deep (depth 6): a shield under his feet, through the pack. And the way down itself: today he cheers on the waystone for .8 s and the screen fades (90-scenes.js:542-546). A chute between two depths is ten seconds of play where there are none.

<a id="g19"></a>
### 19. Holding on to a beast that bucks

Score 7. Size L. 8 of 110 games, 5 of 11 genres.

- **What he does.** He leaps onto its back and lies low, both hands in its hide. It bucks: his hips fly up, his arms stay. It stops: up goes the blade, and down. Held too long with no breath left he is thrown off, turning over.
- **Who needs it.** Shadow of the Colossus, God of War's cyclops, Breath of the Wild's lynel, a wild horse, Golden Axe.
- **The rule, as I would write it.** `hero.mount(beast)`: the takedown's leap, then a seat that fights him: `beast.buck`, 0 to 1, throws his hips and spends his breath; a press between bucks stabs; the stick turns its head a little; a jump leaves it.
- **Does it read?** Yes: the beast does half of it. Picture m6, row 8.
- **The closest today.** A seat astride a solid with a horse's gait (19z, `seatGive`, E 17194). `climbAny` holds on to a solid that moves (tested: carried all 40.0 of its 40.0 units), and with `gripSlip` a hand slips first (19). Nothing throws him but a hit.
- **Start from.** 19z for the ride, 19 for the grip, `takedown` with `aerial` for the leap.
- **In the playground.** The horse, before it is tamed.
- **In Emberdeep.** The Brood Mother (depth 10) and the Deep Wyrm (depth 15), on its back as it breaches; a charging Brute ridden into its own pack. The moment a boss is remembered by.

<a id="g20"></a>
### 20. Round a bar

Score 7. Size M. 6 of 110 games, 3 of 11 genres.

- **What he does.** He catches a bar that crosses his way, his legs swing through, up and over, the whole body wheeling round his hands; he lets go at the top of it and flies, or stands up on the bar.
- **Who needs it.** Prince of Persia, Tomb Raider, Mirror's Edge, Psychonauts, Mario Odyssey: the move that joins a jump to a jump.
- **The rule, as I would write it.** A rail met square on, `bar: true`. It takes the speed he came with; the stick pumps; past a speed he goes right round. A jump lets go with the speed he has then, by where he is in the turn; up at the top stands him on it.
- **Does it read?** Yes: a body end over end round a point. Picture m4, row 3 (there the cape and the tunic's hem stayed behind: they must turn with him, as the roll's do).
- **The closest today.** A rail is gone along hand over hand, with a sway at the catch (17p, E 14226-14240). `swingFrom` is a rope (17n). A pole's top is a perch (17o, E 14060).
- **Start from.** 17n's pendulum with a rope as long as his arms.
- **In the playground.** Three bars in a row between the monkey bars and the zip line.
- **In Emberdeep.** A chain of three over the void, placed as the ropes are (24-moves.js:82-84): the Leaping Spires (depth 13).

<a id="g21"></a>
### 21. Toppled and flipped

Score 7. Size M. 5 of 110 games, 5 of 11 genres.

- **What he does.** His shoulder to the pillar, his feet digging in: it rocks, comes back, rocks further; then it goes by itself and he stumbles after it. A table is quicker: he takes its edge, heaves, and drops down behind it.
- **Who needs it.** Enter the Gungeon's tables, bridges made of what stood by the gap, pillars on a crowd. Few of the 110 have it, and those that have are remembered for it.
- **The rule, as I would write it.** A fixture's way `topple`: its part creeps up as he pushes and sinks back when he rests; past its balance it falls away from him, `fell` on the step it lands, and lies there as long as it was tall: a bridge, a wall, a crush. `quick` for a table: .35 s, then low cover that sight and shots stop at.
- **Does it read?** By the thing: the best kind; from straight above the table does and the pillar less. Picture m3, rows 3 and 4.
- **The closest today.** `shove` slides a block upright (17m, E 13789). At a wall he only leans (17g, E 13201). No fixture falls over.
- **Start from.** 24's fixture with its solid turned as a door's is (`map.moveSolid`); 19s takes the cover.
- **In the playground.** The range: a cracked column across a ditch; a table before the marks.
- **In Emberdeep.** Every hall has pillars (50-levels-core.js:4, cell 2) and none can be touched. A cracked one falls on a pack, or across a chasm as a bridge (depth 3). A table flipped against the bone javelins.
- **Mind.** A fallen one changes the floor and the paths: ed-levels.md, section 11, has what that costs.

<a id="g22"></a>
### 22. Between the blows: a war cry, the blade lit, a taunt

Score 6. Size S. 27 of 110 games, 8 of 11 genres.

- **What he does.** He gathers, crouched, fists shut, shaking; then bursts open, chest out, arms flung back. He runs his left hand up the blade and fire follows it. Blade on his shoulder, he beckons: come on.
- **Who needs it.** Hack and slash, brawlers, action RPGs with a buff. 27 of the 110.
- **The rule, as I would write it.** Three plays in place: `burst` (gathered as long as the game asks, the burst a beat), `light` (a beat at which the blade takes), `taunt` (looped).
- **Does it read?** The burst by going from small to wide; the taunt yes. The blade by the light that climbs it and not by the hand: without the light there is nothing to see. Pictures m5, rows 1 and 2; m7, row 4.
- **The closest today.** The held poses `crouch`, `cast` and `cheer` (E 5221), and 11f's `beckon`.
- **Start from.** 11c entries; captured: Power Up, Angry (MESH2MOTION).
- **In the playground.** The wheel of gestures.
- **In Emberdeep.** Its fighting code says `pose: 'crouch'` 31 times, `'cast'` 17 and `'cheer'` 12 (parts 20 to 47, 86 and 90): the war cry is a crouch and a cheer (27-skills-spells.js:855-857), and so is a boss's roar (36-bosses.js:755). The cheapest way to give skills and bosses that share three shapes a shape each.

<a id="g23"></a>
### 23. The shoulder charge

Score 6. Size M. 17 of 110 games, 7 of 11 genres.

- **What he does.** Low and long behind his shoulder he runs straight through them: the small are bowled over, a big one stops him with a jolt they both feel.
- **Who needs it.** Action RPGs, brawlers, anything with a shield or a bull. 17 of the 110.
- **The rule, as I would write it.** `charge: true`: the attack button at a sprint, a second at the most, hardly steered. `hero.charged(foe)` is true once for each he meets, as `twirlHit` is. A door bursts, a wall is a bonk.
- **Does it read?** Yes, in every view: nobody else is that low and that long. Picture m6, row 4.
- **The closest today.** A door is burst at a sprint in the `bump` pose (24, E 19370). `bash` is a shove from a stand (E 6534).
- **Start from.** 24's burst and 17l's `twirlHit`. Captured: Shield_Dash.
- **In the playground.** The straight in the south field: straw men in a row.
- **In Emberdeep.** A melee skill of a shape he has not: with the shield (gap 4), or through a wall of bone.

<a id="g24"></a>
### 24. Held from behind

Score 6. Size M. 14 of 110 games, 5 of 11 genres.

- **What he does.** An arm round the neck: the man goes up on his toes, his blade drops. Backward with him step by step, his body between them and the archers; or tighter, till his legs go, and down onto the floor without a sound.
- **Who needs it.** Stealth: eight of its ten games. Heists, pirates, Hotline Miami.
- **The rule, as I would write it.** Gap 1's rule, the hero the holder: `hero.seize(guard, 'behind')`. The stick walks the two backward at 24; the attack button held is sleep in 1.6 s; then he lowers him. A shot from ahead hits the man.
- **Does it read?** Fairly at forty pixels, poorly at thirty: two bodies in line. The dropped blade and the kicking legs have to be large. Picture m5, row 3.
- **The closest today.** `takedown` strikes and lets fall (E 12075); `drag` comes after it (19j, E 15669).
- **Start from.** Gap 1.
- **In the playground.** The sentry at his post.
- **In Emberdeep.** The Warden: silenced, and walked before him as a shield against what its bell woke.

<a id="g25"></a>
### 25. A heavy tool's swing: pick, hammer, spade

Score 6. Size M. 12 of 110 games, 5 of 11 genres.

- **What he does.** A pick: up over the shoulder, a breath, and down; it sticks, he wrenches it out. A hammer the same, through a wall. A spade: driven in, a foot on it, levered back, the earth tossed aside.
- **Who needs it.** Pirates dig, heists break walls, miners mine; the plan's Later has the farm's tools (HANDOFF-MOVES.md:1763).
- **The rule, as I would write it.** `hero.workAt(thing, { tool: 'pick' })`: 19v's work with a stroke in place of kneading: lift, hold, strike, stick, wrench; `struck` on the beat it bites. Tables, one a tool.
- **Does it read?** Yes: the tool over his head. Picture m6, row 6.
- **The closest today.** `twohand` is the blow without the work (E 6516). The yard's axe is a pose and a clip of the page's (93-playground.js:188). Captured: Dig, Chop_Wood, Rake_Leaves (CMU).
- **Start from.** 19v, and the page's `chop`.
- **In the playground.** The tree as it is; a rock and a patch of earth beside it.
- **In Emberdeep.** Ore in the Stormglass Mines (depth 8) for the smith. A cracked wall with a room behind it. A grave that is a hoard, or a husk.

<a id="g26"></a>
### 26. Over the shoulder

Score 6. Size S. 11 of 110 games, 3 of 11 genres.

- **What he does.** Down on a knee and up with a man across his shoulder, head and arms hanging behind; off at a slow run, one hand on him and the other free; a shrug lays him down.
- **Who needs it.** Stealth and heists: bodies and bags. 11 of the 110.
- **The rule, as I would write it.** A fourth `carry: 'shoulder'` (19j): .8 of his walk and his run, no sprint; the free hand opens doors, and may cut.
- **Does it read?** The best of the carries: one body folded over another. Picture m4, row 4.
- **The closest today.** Three carries: one hand, both arms, over the head (19j, E 15655-15662). Left out of the everyday plan, "if a game asks" (HANDOFF-EVERYDAY.md:186-187).
- **Start from.** `_cwKind`, `_cwAt`, `_cwPace` (E 15684-15702): a third kind beside two.
- **In the playground.** The sentry once he is down; the sack in the garden.
- **In Emberdeep.** A lost miner, hurt: carried to the waystone with one arm to fight by. A fallen friend carried out of the fire.

<a id="g27"></a>
### 27. Blades locked

Score 6. Size M. 5 of 110 games, 2 of 11 genres.

- **What he does.** Two blades meet and stay: both lean in, edge to edge, shaking, sparks between them; then one is thrown back, his arms wide.
- **Who needs it.** Duels: hack and slash, samurai, a boss with a sword as large as his.
- **The rule, as I would write it.** Gap 1's rule between two who stand: by the game's word, or when two blows meet, `lock` goes from -1 to 1 by who presses better, a second or two; the loser is thrown open (gap 9).
- **Does it read?** Superbly: two bodies make an A with a cross on it. Picture m1, row 5.
- **The closest today.** A parry is one body's, and over in .35 s (19x, E 16954).
- **Start from.** Gap 1.
- **In the playground.** The sparring partner's third blow.
- **In Emberdeep.** The Cinder King's greatsword and the Duelist, once a fight.

<a id="g28"></a>
### 28. Let down a wall on a rope

Score 6. Size M. 5 of 110 games, 4 of 11 genres.

- **What he does.** His back to the drop, he sits out over the edge with his feet on the face; springs out, the rope runs, his feet meet the wall again lower; a last one and he is down, or in at a window, feet first.
- **Who needs it.** Stealth, heists, climbing.
- **The rule, as I would write it.** `hero.ropeDown({ x, y, z, len })`: the stick lets the rope run, a jump is a bound of 16; the attack button kicks in through what is before his feet.
- **Does it read?** From the side and three-quarter well; in the isometric view on a wall that faces it. Picture m4, row 2.
- **The closest today.** `climbAny` goes down hand by hand; a ladder's slide (19b, E 14984); `swingFrom` with a longer `len` lets him down hung by both hands (17n, E 13916).
- **Start from.** 17n's `len`, 17c's wall.
- **In the playground.** The cliff's face, beside the climb.
- **In Emberdeep.** A way into a depth, or out of one, in place of the fade.

<a id="g29"></a>
### 29. Hauled hand over hand

Score 6. Size M. 3 of 110 games, 2 of 11 genres.

- **What he does.** A chain hangs from the dark. He reaches as high as he can, takes hold and sits his whole weight down on it; the other hand goes up. Something heavy rises. Let go, it runs back.
- **Who needs it.** Sails, anchors, drawbridges, bells, cages. Only three of the 110 show it plainly; I had thought more.
- **The rule, as I would write it.** A fixture's way `haul`: a pull a press, held it goes on; its part rises by a share each, slips back a little between them, and runs back when he is hit or lets go. The same rope level is a tug of war.
- **Does it read?** Yes: tall, squat, tall, squat. From straight above the chain is a point and he alone shows it. Picture m3, row 2.
- **The closest today.** The pump: one hand, a stroke a press (24, E 19306, 19431). The crank (E 19309).
- **Start from.** `pump` with two hands in turn, as the valve has them.
- **In the playground.** The house's gate, by a chain.
- **In Emberdeep.** Chains with hooks and cages hang in the themes as dressing (51-themes.js:593). Haul one while they come: a side vault's gate, a prisoner's cage, the sluice (depth 14).

<a id="g30"></a>
### 30. Fear and awe: cowering, praying

Score 5. Size S. 8 of 110 games, 5 of 11 genres.

- **What he does.** Down on his heels, both arms over his head, trembling. Or on both knees, his hands together and his head bowed.
- **Who needs it.** Horror, soulslikes; and people round a fight, who today stand and watch.
- **The rule, as I would write it.** Two of 11f's tables, kept until let go. A startle past a strength ends in the first.
- **Does it read?** Yes, both. Picture m6, row 7.
- **The closest today.** `pose: 'kneel'` is on one knee with the blade at his side, `handsUp` stands, `bow` stands (11f).
- **Start from.** Tables.
- **In the playground.** The wheel of gestures; the street's people when the cannon goes off.
- **In Emberdeep.** Foes the war cry has frightened, with no way out (the `fear` status: 05-elements.js:46). A prisoner in a cage. A prayer at a blood altar (depth 12).

<a id="g31"></a>
### 31. A wall's other ways: a leap aside, a slide down

Score 5. Size S. 5 of 110 games, 4 of 11 genres.

- **What he does.** On a climb he coils and springs a body's length to the side, and his hands slap on. Falling beside a wall he puts a hand and a foot to it and slides, slower, looking for the kick.
- **Who needs it.** Climbing (Jusant), 3D platformers with a wall slide (Mario Odyssey).
- **The rule, as I would write it.** With `climbAny` a jump press goes the way the stick points, 26 to a side. `wallSlide: 60` on the ground views' body, as the side views' has it.
- **Does it read?** Yes. Picture m7, row 5.
- **The closest today.** `climbJump` goes up alone: with the stick held to the side, 0.0 across and 24.0 up (E 11985; tested). Falling held into a wall takes the ground views' body 45 steps, as in the open (tested); the slide is the side views' alone (16c, E 10679).
- **Start from.** `climbJump`; 16c's slide.
- **In the playground.** The cliff; the wall-kick shaft.
- **In Emberdeep.** None: nothing is climbed.

<a id="g32"></a>
### 32. A friend lifted up a wall, and a hand down after

Score 5. Size M. 5 of 110 games, 4 of 11 genres.

- **What he does.** One makes a step of his hands; the other sets a foot in it and is thrown up to the lip; then he lies down on the top and reaches an arm back.
- **Who needs it.** Adventure with a companion, co-op.
- **The rule, as I would write it.** `E.boost(a, b, { to })`: both bodies in one action; then `climbUp` with a hand for the lip.
- **Does it read?** Yes: one on top of the other. Picture m7, row 3.
- **The closest today.** `E.handOver` is two bodies and a thing (11h); `climbUp` is one body's (E 11961).
- **Start from.** `climbUp`, `takedown`.
- **In the playground.** The measured wall: the part no jump reaches.
- **In Emberdeep.** Little: its walls lead nowhere. A ledge for two in a party's side vault.

## 6. What the plans set aside, judged again

| set aside | where | now |
|---|---|---|
| a wall run | HANDOFF-MOVES.md:1761 | **build**: gap 10. The routes it "needs" are a gap with a wall beside it |
| tools for a farm | :1763 | **build** what action shares: the pick, the hammer, the spade (gap 25). Hoeing and pouring belong to daily life, another's part |
| shivering | :1764 | **build**, as one of four ailments (gap 7); by itself it reads weakly |
| wiping the brow | :1764 | no: a hand to the face, unseen at this size |
| shaking off water | :1764 | small (3): the drops read, the body does not. `splash` out of the water with a ring of drops is nearly it |
| a drowning gasp | :1764 | small (4, S). It is owed all the same: `breathLeft` runs to 0 and the next step is the hazard, with no sign before it (19i, E 15565-15567). Hands to the throat, and bubbles, since a body under the water is drawn faint |
| a shock | :1765 | **build**: gap 7 |
| other elements | :1765 | a frozen body is a figure not stepped, with ice drawn on it: a game's own. Breaking out of it is gap 1 |
| pushing a cart | :1765 | **build** with the capstan and the boulder: gap 17 |
| rowing | :1765 | done since: the yard's boat is rowed, his hands on the oars (93-playground.js:2504) |
| poling a boat | :1765 | not action; after gap 29 it is that haul turned upside down |
| dances, petting an animal | :1762, :1766 | not action: daily life's, another's part |
| a four-legged run | :1767 | not the hero's: it wants a body of its own (L, 4). The yard's dog and horse are drawn by the page. Dan runs on two legs (docs/DAN.md, Run) |
| "more weapon combos, finishers and powers" | :1770-1771 | the combos: agreed, the 24 blows are enough. **The finishers: no longer.** One execution for every foe is the case for gap 5 |
| an air dash | :1769 | agreed: a body this size has shapes enough in the air |
| a grapple that zips him to a point | :1772 | agreed, `swingFrom` reels him in. The pull the other way is gap 13 |
| a load on one shoulder | HANDOFF-EVERYDAY.md:187 | **build**: gap 26, the carry that reads best |
| F1, doors and seats for the side view | HANDOFF-EVERYDAY.md:168-172 | larger than it was written: but for lifting and throwing no verb runs on that body (gap 11). `play()` comes before doors |
| a bell rope | HANDOFF-EVERYDAY.md:186 | one pull of gap 29 |

## 7. The walk: eleven genres, ten games each

The middle column is what his body does in a typical minute that the engine has; the last is what it lacks, by gap.

### Action RPG

| game | he does, and the engine has it | he does, and it is missing |
|---|---|---|
| Diablo II | runs, cuts, casts, leaps on a crowd, whirls, kicks open chests and barrels, reads a scroll, drinks, staggers, dies | **4** blocks and smites with a shield; **7** slowed blue by cold; **22** war cries; **23** charges |
| Diablo IV | runs, casts, climbs, squeezes through a crack, slides down a bank | **1** is held, and breaks free; **3** evades in a step; **6** attacks out of the saddle; **9** foes stagger open; **22** shouts |
| Path of Exile 2 | rolls, casts, aims a bow on the move, plants a trap, drinks | **4** shield raised; **6** fights from the saddle; **7** chilled, shocked, frozen; **9** foes stunned open; **22** war cries; **23** shield charge |
| Torchlight II | runs, slams, pulls levers, fishes, sends a pet to town | **4** shield, or a pistol in each hand; **7** shocked, frozen; **12** a cannon in both hands |
| Grim Dawn | runs, cuts, casts, breaks walls and barrels | **4** shield blows; **12** a rifle in both hands; **22** war cry; **23** shield charge |
| A Link to the Past | cuts, winds up a spin, lifts and throws pots and rocks, pushes and pulls, swims, bonks off a wall, falls down a hole | **1** taken by a hand from the ceiling; **4** shield before him; **7** shocked, frozen; **13** hookshot; **14** pulls the sword from the stone, holds up what he finds; **23** runs with the blade out; **25** shovel, hammer |
| Secret of Mana | cuts, winds a blow up, is shot from a cannon, sleeps at an inn | **7** poisoned, frozen, dazed: each a body of its own; **13** whips across a gap; **25** axe through a rock |
| Ys Origin | jumps, cuts in the air, dashes, falls and lands | **22** bursts with power; **30** prays at a statue |
| Bastion | rolls, swings a hammer, draws a bow, falls out of the sky and gets up | **4** shield; **9** a blow thrown back off it; **12** musket |
| Kingdom Hearts II | cuts in the air, guards, glides, casts, rolls | **5** a finish for each foe; **8** foes thrown turning; **19** rides a big one; **22** bursts into a form |

### Soulslike

| game | he does, and the engine has it | he does, and it is missing |
|---|---|---|
| Demon's Souls | walks, rolls, kicks, drinks, climbs, pulls a lever, stabs in the back | **1** seized; **3** hops back; **4** walks behind a raised shield; **5** ripostes from the front; **9** guard broken |
| Dark Souls | rolls, kicks, drops on a head, sits at a fire, slides down a ladder, leans on a fog wall | **1** eaten by a chest; **3** backstep; **4** shield; **5** riposte; **7** poisoned; **9** his blade rings off a wall, his guard breaks; **22** a hand along the blade lights it |
| Dark Souls III | rolls, draws a bow, climbs, opens a great door with both arms | **1** seized; **3** quickstep; **4** shield, or a blade in each hand; **5** criticals from the front; **9** poise broken; **22** the blade lit; a war cry |
| Bloodborne | cuts, drinks, climbs, opens a gate, runs down stairs | **1** lifted off the ground; **3** steps, never rolls when locked; **4** a pistol in the left hand; **5** an arm through a dizzy foe; **22** fire rubbed on the blade; **30** prays |
| Elden Ring | jumps, sneaks, rolls, rides, picks herbs on the move, crafts on a knee | **1** seized by a boss; **3** steps; **4** shield; **5** a stroke down through a broken stance; **6** fights from the saddle; **7** frost, poison, rot; **9** stance broken; **22** war cries |
| Sekiro | deflects, sidles, hangs and shimmies, drops on a head, swims under, eats a sweet | **1** thrown by an ogre; **3** side steps; **5** deathblows from the front; **9** posture broken; **13** a hook from roof to roof; **30** rests before an idol |
| Nioh 2 | draws and sheathes, cuts from three stances, drinks | **1** seized; **3** side steps; **5** grapples a spent foe, stabs a fallen one; **7** shocked, poisoned; **9** out of breath, wide open; **30** prays at a shrine |
| Lies of P | guards, opens doors, climbs, drinks | **1** seized; **3** steps; **5** a stroke to end a staggered one; **7** shocked; **9** foes stagger; **13** a wire that pulls them in; **22** grinds the blade on his arm |
| Hollow Knight | jumps, clings, kicks off walls, dashes, dives, kneels to mend | **9** thrown back by his own blow on stone; **11** sits on a bench, pulls a lever, reads a map (side view) |
| Salt and Sanctuary | climbs, drops, drinks | **3** steps; **4** shield; **5** riposte; **11** guards, rolls, opens doors (side view); **30** prays |

### Hack and slash

| game | he does, and the engine has it | he does, and it is missing |
|---|---|---|
| Devil May Cry 5 | launches, cuts in the air, shoots, jumps off heads | **2** seizes and slams; **3** steps aside; **8** foes turning in the air; **10** runs up a wall; **13** snatches a foe to him; **22** taunts, bursts; **27** blade against blade |
| Bayonetta | flips aside, kicks, shoots, runs on, swings a street lamp | **1** held by a boss; **3** slips a blow by a hair; **5** a finish for each foe; **20** whirls round a pole; **22** taunts |
| God of War III | cuts, climbs, shimmies, swings from a hook, walks a beam, pushes blocks | **1** held; **2** seizes: tears, rams or throws; **5** finishes; **16** heaves a gate over his head; **17** walks a great crank round; **19** rides a cyclops; **27** locked, straining |
| God of War (2018) | throws an axe, climbs, squeezes, rows, sits | **1** pinned; **4** shield; **5** tears a stunned one apart; **9** foes stunned open; **16** lifts a gate; **19** rides an ogre; **29** pulls chains; **32** lifts the boy up |
| Ninja Gaiden Black | kicks off walls, throws stars, guards, runs, swims | **2** throws in the air, head first; **3** slips aside; **5** stabs the fallen; **9** guard broken; **10** runs along walls; **22** gathers power |
| Hades | cuts, casts, throws, calls, fishes | **3** dashes; **4** a shield thrown and raised; **8** foes slammed into walls; **12** loads a great gun; **21** brings a pillar down on them; **22** bursts; **23** charges behind it |
| Metal Gear Rising | runs, slides under, vaults, parries | **1** held by a gorilla; **2** throws a giant; **5** finishes; **9** staggers them with a parry; **22** bursts; **27** blades locked |
| Dynasty Warriors 8 | cuts through crowds, eats, climbs a ladder, rides | **6** cuts from a horse, mans a ballista; **8** crowds thrown turning; **22** bursts and poses; **23** charges; **27** duels lock |
| Onimusha | kicks, draws a bow, opens doors, works puzzles | **1** shakes off what holds him; **5** stabs the fallen |
| Nier: Automata | cuts in the air, glides, swims, fishes, rides | **3** evades; **5** leaps on a stunned machine and stabs down; **6** fights from a boar; **8** bodies thrown; **22** taunts |

### Stealth

| game | he does, and the engine has it | he does, and it is missing |
|---|---|---|
| Metal Gear Solid | crawls, hugs a wall, peeks, knocks on it, hides in a locker, climbs | **2** throws; **7** cold, gassed, shocked; **12** a rifle in both hands; **24** chokes and drags backward; **28** ropes down a tower |
| Metal Gear Solid 3 | crawls on his belly, climbs trees, hangs, wades, eats, mends himself | **1** is thrown and held; **2** throws; **6** shoots from a sidecar; **7** sick, feverish; **12** long guns; **24** holds a man as a shield |
| Metal Gear Solid V | crawls, dives flat, rides, holds up, climbs a crack | **2** throws; **6** shoots from a horse, mans a gun; **12** long guns; **24** holds and questions; **26** carries men on his shoulder |
| Splinter Cell: Chaos Theory | sneaks, hangs from a pipe, picks locks, rides a zip line, looks through a door | **12** a rifle; **24** seizes and questions, pulls a man over a rail; **26** over the shoulder, and laid down; **28** ropes down, in at a window; **31** braced between two walls |
| Thief II | sneaks, leans, climbs a rope and a lip, picks locks, reads, swims | **26** over the shoulder |
| Hitman | drags, hides a body, climbs a pipe, sweeps among sweepers, leans, sits | **2** pushes a man over a rail; **6** shoots from cover; **12** long guns; **16** forces a door with a bar; **24** strangles |
| Dishonored | slides, vaults, drops on a head, leans, reads | **1** seized by weepers; **4** blade in one hand, pistol in the other; **5** ends a parried man; **13** pulls things to him; **24** chokes; **26** over the shoulder |
| Assassin's Creed II | climbs, dives, walks a beam, hides on a bench and in hay, rows, drops on a head | **2** seizes and throws; **5** takes his weapon and ends him; **6** fights from a horse; **10** two steps up a wall; **24** pulls a guard over a ledge; **26** carries a body |
| Mark of the Ninja | jumps, clings, crawls in vents, hangs | **11** doors, hiding, cover, a kill (side view); **13** hook; **26** carries a body; **30** guards made mad with fear |
| Tenchu | hugs walls, sneaks, flips, swims, drops on a head | **3** steps; **5** a kill for each side; **13** hook; **24** from behind |

### Brawler

| game | he does, and the engine has it | he does, and it is missing |
|---|---|---|
| Final Fight | jabs, kicks in the air, whirls, lifts a pipe, breaks crates, eats off the floor | **1** held by a giant; **2** seizes, knees, throws; **8** bodies thrown turning; **23** foes that charge |
| Streets of Rage 4 | jabs, uppercuts, whirls, catches a thrown bottle | **1** held and thrown; **2** seizes, swaps sides, throws back; **4** police with shields; **7** shocked; **8** bodies off the walls; **23** rushes |
| Double Dragon | punches, kicks, climbs, swings a bat | **1** held for another to hit; **2** knees by the hair, throws over the shoulder; **5** sits on a fallen man and punches; **17** rolls barrels and boulders |
| TMNT: Shredder's Revenge | jabs, slides, dives, eats pizza | **2** slams to and fro, throws at the screen; **3** dodge step; **7** shocked, flattened; **8** bodies on walls; **15** pulls a friend up; **18** boards; **22** taunts; **23** shoulder charge |
| Golden Axe | cuts, kicks, drops blade first, casts | **2** throws; **6** fights from a beast; **19** beasts that throw their rider; **23** butts at a run |
| River City Ransom | punches, kicks, lifts anything and hurls it, eats, reads | **2** throws a man at men; **5** kicks the fallen; **8** bodies thrown |
| Castle Crashers | cuts, juggles, draws a bow, eats | **2** throws; **4** shield; **6** fights from a beast; **15** pumps a friend back to life; **25** digs |
| D&D: Shadow over Mystara | cuts, slides, throws oil, picks locks, casts | **4** shield; **8** bodies thrown; **23** rushes |
| Sifu | parries, sweeps, vaults, kicks a stool, throws a bottle | **2** throws down stairs; **3** sways and ducks; **5** an end for each place; **8** bodies into walls; **9** structure broken; **21** furniture kicked over |
| Yakuza 0 | jabs, kicks, swings a bicycle, drinks | **2** seizes, swings by the legs; **3** steps and sways; **5** sits on him and punches; **7** drunk; **9** reeling; **22** roars, taunts |

### Platform adventure

| game | he does, and the engine has it | he does, and it is missing |
|---|---|---|
| Super Mario 64 | every jump, dives, slides, climbs, hangs, swims, bonks, burns, dozes | **2** swings Bowser by the tail; **7** shocked, choking in gas, shivering; **14** holds the star up; **18** surfs a shell |
| Super Mario Odyssey | rolls, dives, ground pounds, crouches, rides, sits | **7** cold and heat; **14** holds the moon up; **20** round a pole and off; **31** slides down a wall |
| Banjo-Kazooie | flutters, climbs, swims, glides, digs his heels in on a slope | **7** nipped by cold water; **14** dances with the piece; **23** charges beak first |
| Ocarina of Time | rolls, pushes, crawls, climbs, swims, rides, throws, fishes | **1** held by the dead; **3** side hops, backflips when locked; **4** shield; **6** a bow from the saddle; **7** frozen, shocked; **13** hookshot; **14** the sword from the stone; every find held up; **25** hammer |
| The Wind Waker | sidles, hangs, swings on a rope, glides, hides in a barrel, sails | **1** taken by a hand; **4** shield; **5** rolls behind and leaps; **6** a cannon from the boat; **7** shocked; **14** holds it up; **25** hammer |
| Jak and Daxter | spins, dives, rolls, rides, fishes | **12** a long gun (the second game); **14** dances with the cell; **18** a board (the second game); **23** punches at a run |
| Ratchet & Clank | glides, swings a wrench, swings from a point, wall-jumps | **3** flips aside; **6** mans a turret; **12** long guns; **17** walks a great bolt round; **18** grinds a rail |
| Psychonauts | climbs, floats, walks a wire, throws | **1** a hand out of the water takes him; **7** set alight, dazed; **18** grinds a rail; **20** swings round a trapeze |
| Sly 2 | sneaks, perches on a point, climbs a pipe, swings from a hook, hides under a table | **2** Murray hurls guards; **5** a slam from behind; **18** slides standing on a wire |
| A Hat in Time | double jumps, dives, swings from a hook, walks a rope | **10** runs up a wall; **14** holds the hourglass up; **22** taunts |

### Climbing and parkour

| game | he does, and the engine has it | he does, and it is missing |
|---|---|---|
| Prince of Persia: The Sands of Time | walks beams, climbs columns, hangs, swings on ropes, kicks off walls, drinks | **3** springs over a foe; **5** stabs the fallen; **10** runs along walls and up them; **17** walks a great wheel round; **20** round a bar and off |
| Mirror's Edge | slides, vaults, rolls out of falls, rides a zip line, shoulders a door | **5** takes a gun from a hand; **10** runs along walls; **12** long guns; **20** round a bar |
| Uncharted 2 | climbs, stumbles, swings on a rope, winds a crank, wades | **1** grabbed; **2** grapples; **6** shoots from cover and from a ledge; **7** limping, holding his side; **12** long guns; **15** a wounded man on his arm; **16** a gate held up; **24** pulls a guard over a ledge; **32** lifts a friend up a wall |
| Tomb Raider (2013) | draws a bow, zip-lines, squeezes, crouches through a cave, sits at a fire | **1** held, and struggles; **5** finishes; **7** cold and hurt, arms about herself; **10** scrambles up a wall; **12** long guns; **13** pulls walls down with a rope; **14** a torch held up; **15** scrambles on the ground, shooting; **16** forces a door with an axe; **31** leaps aside on an ice wall |
| Shadow of the Colossus | jumps, hangs by a failing grip, rides, swims, rolls | **6** a bow from the saddle; **8** thrown, tumbling; **14** the sword held up to the light; **19** holds on as it shakes him; **30** kneels in prayer |
| Dying Light 2 | vaults, slides, kicks both feet, glides, balances | **1** grabbed by the dead; **3** steps aside; **5** stamps on a head; **10** runs along walls; **13** hook; **14** a lamp held up; **20** round a bar |
| Titanfall 2 | slides, double jumps, mantles, rides a zip line | **5** finishes; **10** runs along walls; **12** long guns; **13** hook; **19** rides a titan's back |
| Breath of the Wild | climbs anything, glides, swims, sneaks, throws, eats, chops | **3** side hops, backflips; **4** shield; **6** a bow from the saddle; **7** shivers, sweats, shocked, frozen; **8** thrown, tumbling; **9** throws a blow back with it; **14** the sword from the stone; **17** sends boulders down a hill; **18** surfs a shield; **19** tames a horse, mounts a lynel; **21** fells a tree across a gap |
| Jusant | climbs hold by hold, rests, squeezes, wades | **10** runs along the wall on his rope; **28** lets himself down on a rope; **31** leaps aside to a hold |
| Celeste | jumps, dashes, climbs, clings, slips, is carried by a floor | nothing: the side views' body has all of it |

### Pirates and swashbuckling

| game | he does, and the engine has it | he does, and it is missing |
|---|---|---|
| Sid Meier's Pirates! | thrusts, slashes, parries, swings on a rope, sneaks | **3** ducks and jumps a cut; **22** taunts; **25** digs for a chest |
| Assassin's Creed IV: Black Flag | climbs rigging, swings aboard, dives, swims under, drinks, opens a chest | **1** wrestles a shark; **2** throws in a tavern; **4** two blades, or a pistol; **5** ends two at once; **6** mans a swivel gun; **13** harpoons; **24** holds a man as a shield; **25** digs up a chest |
| Sea of Thieves | carries a chest in both arms, climbs, swims, drinks, eats, plays | **6** loads and fires a cannon; **7** sick; **9** reels drunk; **12** loads a blunderbuss; **13** hauls a harpoon line; **14** a lantern held up; **15** pulls a friend up; **17** walks the capstan round; **25** digs; **29** hauls the sails |
| Monkey Island 2 | picks up, gives, pushes, pulls, swings on a rope | **25** digs |
| Uncharted 4 | climbs, swings on a rope, drives, swims, sneaks | **1** held for another to hit; **2** grapples; **6** shoots from cover; **12** long guns; **13** throws a hook; **17** pushes a cart about; **18** slides down scree on his feet; **28** ropes down; **29** hauls a winch cable; **32** lifts Sam up |
| LEGO Pirates of the Caribbean | cuts, jumps, builds on his knees, rides | **6** fires a cannon; **9** walks drunk; **13** pulls with a hook; **17** pushes a wheel round; **25** digs |
| One Piece: Pirate Warriors 4 | cuts through crowds, leaps, flies in the air | **2** seizes; **8** crowds thrown turning; **13** long arms that pull; **22** bursts; **23** rushes |
| Prince of Persia (1989) | runs, leaps, hangs, climbs, draws and sheathes, drinks | **8** dies by each trap in its own way; **11** fences, guards, opens a gate (side view) |
| En Garde! | kicks a barrel into a man, swings on a chandelier, parries, vaults a table | **3** steps aside; **8** men kicked down the stairs; **9** foes reeling; **22** taunts, salutes |
| Shantae and the Pirate's Curse | jumps, floats on a hat, slams down | **11** talks, opens doors (side view); **14** dances with what she won; **23** rushes through walls |

### Shooter from above

| game | he does, and the engine has it | he does, and it is missing |
|---|---|---|
| Hotline Miami | swings, throws his gun, bursts a door into a man | **5** ends a fallen man with his hands; **8** bodies thrown against walls; **12** long guns; **24** holds a man as a shield |
| Enter the Gungeon | rolls, slides over a table, opens chests, falls down a pit | **12** loads each gun its own way; **14** holds up what he finds; **17** rolls a barrel; **21** flips a table for cover |
| Nuclear Throne | rolls, swings a shovel, shoots | **4** a shield; **8** bodies thrown; **12** long guns |
| Smash TV | runs one way and shoots another | **8** blown to pieces |
| GTA 2 | runs, punches, burns, drives, puts his hands up | **2** pulls a driver out; **7** shocked; **8** run down; **12** long guns |
| Alien Swarm | rolls, mends a friend, sets a gun down, welds | **1** something on his face; **6** mans a gun; **12** long guns, loaded on the beat; **16** a door sealed and held |
| Cannon Fodder | runs, swims, throws grenades, slides on ice, gets into a tank | **8** blown up; **12** long guns; **15** wounded men writhe |
| Helldivers | dives flat, crawls, throws, kneels at a panel | **6** mans a gun; **12** loads, or loads for a friend; **15** helps a friend up; **22** salutes |
| Ikari Warriors | aims one way and runs another, throws grenades, drives a tank | **8** deaths by each weapon; **12** long guns |
| The Ascent | rolls, crouches, hacks | **3** steps; **6** shoots over cover; **8** bodies burst; **9** foes staggered; **12** long guns |

### Horror

| game | he does, and the engine has it | he does, and it is missing |
|---|---|---|
| Resident Evil 2 | limps, pushes shelves, turns a crank, climbs a desk, mixes herbs | **1** bitten, and shoves it off; **5** stamps on a fallen one; **7** bent over a wound, poisoned; **12** long guns, loaded shell by shell |
| Resident Evil 4 | kicks a stunned foe, jumps through a window, pushes a cupboard, rides | **1** held from behind, by the throat; **2** suplexes; **5** ends the fallen; **6** shoots from a cart; **12** rifle; **16** holds a door against them; **26** Ashley carried off; **27** knife against chainsaw; **32** lifts her up, catches her |
| Silent Hill 2 | limps, rows, pushes a statue, reaches into a hole, jumps down one | **1** strangled; **5** stamps; **12** rifle |
| Dead Space | aims, crawls through a duct, works a panel | **1** dragged off by the leg, and struggles; **5** stamps; **6** mans a cannon; **12** a cutter in both hands |
| Amnesia | opens drawers, turns a wheel, hides, creeps | **14** a lantern held up; **15** crawls, fainting; **16** holds a door shut; **30** cowers |
| Alien: Isolation | hides in a locker, peeks, crawls in a vent, rewires | **1** seized; **12** loads round by round; **14** a torch, a tracker held up; **16** forces a door |
| Outlast | runs looking back, hides under a bed, squeezes, vaults, limps | **1** held by the throat; **8** thrown through a window; **14** a camera held up; **16** bars a door |
| Fatal Frame II | walks, runs, opens doors, looks into things | **1** seized by a ghost; **14** a camera held up |
| Signalis | aims, sneaks past, reads, mends herself | **1** seized; **5** stamps, burns the fallen; **12** long guns |
| Left 4 Dead 2 | shoves, runs, mends a friend, gives pills | **1** pinned, choked, ridden; **6** mans a gun; **7** blinded; **8** thrown by a giant; **12** long guns; **13** dragged by a tongue; **15** down and shooting, pulled up; **23** carried off at a run; **32** pulled up from a ledge |

### Heist

| game | he does, and the engine has it | he does, and it is missing |
|---|---|---|
| Payday 2 | vaults, ties hands on a knee, sets a drill, opens a safe, rides a zip line | **4** police behind shields; **6** shoots from cover; **7** shocked by a taser; **8** kicked flat; **12** long guns; **15** down, and pulled up; **26** bags on the back, and thrown |
| Grand Theft Auto V | climbs, drives, dives, floats under a sail, puts his hands up | **2** pulls a driver out; **6** shoots from cover and from a car; **12** long guns; **22** taunts; **24** an arm round a neck; **26** a bag on the back; **28** ropes down, in at a window |
| Monaco | sneaks, picks locks, hides in a bush, climbs a ladder | **15** pulls a friend up; **24** knocks out from behind; **25** digs through walls |
| Teardown | runs, crouches, carries, drives, lays a plank | **12** long guns; **13** a cable that pulls; **21** brings a tower down; **25** a sledgehammer through a wall |
| Gunpoint | leaps, rolls, falls and gets up | **5** sits on a guard and punches; **11** doors, lifts, switches (side view); **31** clings and creeps on a wall |
| The Swindle | jumps, clings, slides down a wall | **11** doors, computers, hiding (side view) |
| Invisible, Inc. | sneaks, peeks through a door, takes cover, drags a body | **7** shocked; **15** a friend put back on his feet; **24** sits on a man to keep him down |
| Heat Signature | swings a wrench, throws, slips through a door | **8** thrown into space, turning; **26** carries a man out |
| Red Dead Redemption 2 | rides, sits at a fire, holds up a train, picks a lock, limps | **1** wrestled down, attacked by a wolf; **2** wrestles; **6** shoots from the saddle and from cover; **7** cold, coughing; **12** long guns; **13** lasso; **19** breaks a wild horse; **22** greets or taunts; **23** tackles; **26** a tied man on his shoulder |
| Thief Simulator | picks locks, climbs in at a window, hides under a bed, opens drawers | **16** forces a door with a bar |

## 8. Looked for, and there

| the motion | what covers it |
|---|---|
| dropping in from a height, a hand to the ground, a roll out of it at speed | `landBySpeed` 17u (E 14675), `rollOn` 19o (E 16169), the `land` reaction (E 7270) |
| thrown down, and rolled out of it by a press | `breakfall` 19f (E 15378) |
| a flinch, a stagger, a knockdown, by the side and the weight | `hitSides` 19g (E 15412) |
| running into a wall, sitting down, shaking it off | `bonk` 17s (E 14552) |
| burning; hopping over coals; tripped; slipping on ice | 19e (E 15312), 19d (E 15232), 17y (E 14833) |
| out of breath, limping with a hand to the thigh, wading | `tired`, `limp`, `wade` 17q (E 14406-14413) |
| a stab in the back, a drop onto a foe from above | `takedown` 17b (E 12075) |
| springing off a head | `stomp` 17k (E 13667) |
| a stunned foe lifted overhead and hurled | `take`, `toss` 17f (E 13076) |
| dragging a body; hiding in a wardrobe or a barrel | `drag` 19j (E 15669); a seat with `inside` 19z (E 17147) |
| a guard, the slide back, a parry | 19x (E 16931) |
| a kick, a knee, an elbow, a shove, a launcher, a blade driven down | `E.MOVES` (E 6507-6536) |
| a bow drawn on the move, a throw cocked and let go | `aim` 19a (E 17505) |
| cover, peeking round and over; an ear to a door; a knock; a door opened a crack | 19s (E 16403), `listen` (E 7610), `rap` (E 19374), `crack` (E 19364) |
| hands up; beckoning; pointing; giving and taking | 11f (E 7591), 11h (E 7763) |
| a door burst with a shoulder at a sprint | `barged` 24 (E 19370) |
| under a bar on a hip, through a gap sideways, along a shelf, over a wall | 19l (E 15842), 19q (E 16253), `vault` 17b |
| a rope swung on and reeled in to a ring; a zip line; monkey bars; a pole and its top | 17n (E 13904), 17p (E 14226), 17o (E 14048) |
| riding a horse, a cart, a boat; rowing it | 19z (E 17112); the yard's rides (93-playground.js:2500-2504) |
| up out of a hole, head first; down into it | a hatch with a ladder 24 (E 19345), `overTop` (E 7277) |
| under the water, and up out of it with the head thrown back | 19i (E 15548), `surface` (E 7264) |
| looking back as he runs; starting at a bang | 19u (E 16648) |
| winding a windlass from a stand; a wheel hand over hand; a lever; a plate stamped on | `crank`, `valve`, `switch`, `plate` 24 (E 19303-19317) |
| sitting down on the ground | a seat with `legs: 0` (tested) |
| a gate lifted from the floor | a fixture of one's own, `way: 'lift'` (tested): it is the holding that is missing (gap 16) |
| holding on to something that moves | `climbAny` on a moving solid (tested): it is the bucking that is missing (gap 19) |
| a body turning over in the air; a crawl on the belly | the figure's words `flip`, `aerial`, `spin` (E 5218) and `crawl: true` (E 11194): no body says the first when hit, nor the second in the ground views |
| a find held up; a lantern held out; reeling; chopping | poses of the yard's page, not the engine's (93-playground.js:259, 284, 2235, 188) |

## 9. Small ones, and dropped ones

Real, and not worth a place in the ranking:

| motion | size, score | why |
|---|---|---|
| hovering, floating up | S, 4 | casters and ghosts; the shadow under him does it. Captured: Levitate |
| forcing a door or a lid with a bar | S, 4 | the lean on a long bar reads; it is gap 16's `bear` with a bar in it |
| an upright wheel (a ship's helm) | S, 4 | 24's `turn` lies flat, "a crank's handle goes round the shape's own x" (E 19351-19352); a wheel that faces him wants a hub turned up |
| swinging a foe round by the legs and letting go | S, 4 | an entry on gap 2, and a great one: Bowser by the tail |
| balancing on a rolling log or a ball | M, 3 | few games |
| braced between two walls | S, 3 | almost no level has the place. Not drawn |
| a friend led by the hand | M, 3 | two games. Not drawn |
| whistling, a finger to the lips, a spyglass or a camera at the eye | S, 3 | a hand to the face; the ring of sound or the change of view tells it |

Dropped: picking a pocket, a safe's dial, covering the ears (unseen at this size); a headbutt, a double fist, a back kick (rows of `E.MOVES`, not motions of a new kind); taking a foe's weapon (a trick of drawing on gap 5).

## 10. One thing to do in each depth

What the gaps could give the fifteen planned depths (`PLAN`, DESIGN.md:221-237). `ed-levels.md` beside this file has how a level is made and what a change of the floor costs; its first finding is that a level is "almost empty of anything else to do".

| depth | its element | what he could do there | gaps |
|---|---|---|---|
| 1 The Powder Vaults | kegs | roll a great cask down the hall, lit | 17 |
| 2 The Warded Halls | rune circles | pull the blade out of a ward stone while they come | 14 |
| 3 The Sundered Bridges | chasms | throw one over the edge; topple a pillar across; run the wall beside the gap | 2, 21, 10 |
| 4 The Howling Galleries | wind | behind a shield, into it, and carried by it | 4 |
| 5 The Molten Throne | vents, the Cinder King | blades locked with his greatsword; the riposte that ends him | 27, 5 |
| 6 The Rime Deep | ice | a shield under his feet; chilled, he shows it | 18, 7 |
| 7 The Brood Warrens | nests | pinned by what leaps on him, and it thrown off | 1 |
| 8 The Stormglass Mines | pylons | the pick in a vein; the cart on its rails; a shock seen in the body | 25, 6, 7 |
| 9 The Stilled Clockworks | time wells | walk a gear round to wind a well up | 17 |
| 10 The Webbed Lair | webs, the Brood Mother | wrapped, and torn free; onto her back | 1, 19 |
| 11 The Lightless Maw | the dark | the lantern held up, slowly, and what it shows | 14 |
| 12 The Crimson Rush | the streak | a finish for each way they lie; hands out of the floor | 5, 1 |
| 13 The Leaping Spires | launch runes | bars and rails over the void; a ballista | 20, 18, 6 |
| 14 The Drowned Aqueduct | the tide | haul the sluice's chain, or walk its wheel, and the water goes down | 29, 17 |
| 15 The Shuddering Descent | the quake, the Deep Wyrm | hold the falling gate; ride the Wyrm as it breaches | 16, 19 |
| between any two | the waystone: `pose: 'cheer'` for .8 s and a fade (90-scenes.js:542-546) | go down: a chute on his shield, a rope over the lip | 18, 28 |
| every fight | | the step; the way they are thrown and die; whom he may finish, seen in the body | 3, 8, 9, 5 |
| two to four heroes | a friend knelt by until a ring fills (86-party.js:28-33) | the fallen crawls to him, and is pulled up; a hit frees a friend who is held; the gate one holds for three | 15, 1, 16 |

## 11. Found on the way

- **A body on a seat can guard, unseen.** With `guard: true` and the block button held on a saddle, `guarding` is true, a heavy blow from ahead does not land and he keeps his seat, while the figure shows only the seat (tested). `_gdFree` (E 16965) does not name `seated`; the aim's `_amFree` (E 17538) does.
- **A blow can hit and not be seen.** `E.Attack` counts its hits wherever the body is; on a seat, in cover, on a hip slide, a pole, a rope and afloat the figure does not show it (tested: gap 6).
- **`take()` takes any Mover,** standing and free, though the card says "a stunned `E.Mover`" (API.md:367) (tested). The game has to ask first.
- **Emberdeep says in words and flickers what its bodies cannot show:** GUARD BROKEN over a Bulwark that flinches (31-monsters.js:662-666), "the blade bounces off" as a shove to the hero (671), an outline that flickers for "you may execute this" (23-executions.js:99). Those are the first places for gap 9.
- **Its fighting code leans on three held poses:** `crouch` 31 times, `cast` 17, `cheer` 12 (parts 20 to 47, 86 and 90; counted by search).

## 12. Not checked

- Nothing was run in a browser and the built page was not opened. The pictures are the engine's figure drawn by the engine's own code, posed by me against a plain ground: they show whether a shape reads, not how the move feels, nor how it looks in a crowd or in Emberdeep's light. The brawler's view was not drawn. Nor were the reel (the yard's page has one), a shot out of cover, or a blade or a pistol in the left hand.
- The games are from memory; none was played or looked up for this. A detail of one may be wrong; the counts lean on my choice of ten.
- Codex's and Dan's bodies: which of these they could show was not tried.
- No cost was measured, in bytes or in milliseconds. The sizes S, M and L are judgment.
- Online play: only the execution's message was read (98-net.js:241). Two bodies held together across two screens are the hard case, and I did not look into it.
- The 3D engine and the starter games were not looked at.
