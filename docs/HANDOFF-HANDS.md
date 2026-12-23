# Handoff: hands

> **Status (2026-12-22): begun.** What the hero does alone is built (`docs/HANDOFF-MOVES.md`, `docs/HANDOFF-EVERYDAY.md`). This is the rest: what bodies do
> to each other, what is done to a body, and what hands find to do in Emberdeep's deep. [Progress](#progress) says what is on main.

**What the owner asked** (2026-12-22, word for word): "1) make sure there are no additional animations needed for the playground, if there are implement them
2) determine when which animations can be added to emberdeep and implement them, make the additions to the gameplay feel meaningful and cool, we can add depth
the gameplay mechanics, add new level designs, mechanics, nothing off the table, including animations that are specific to emberdeep (that may not have a place
in the playgrounds scope)".

## What was found

Nine readers went over the engine, the playground and Emberdeep on 2026-12-22, each on a part of its own: four looked for what the hero cannot do (one name by name against
the engine, one by 110 action games, one by 19 everyday ones, one by what is done to a body), five for how Emberdeep is made and tested and where a move would matter in play. They
drew some 200 trial pictures and tried what they proposed on a running page. Then three critics read the plan: a player, an engineer, and one who looked for what was missing. All
twelve reports (550 KB, with line numbers) are on the machine that made them, in `check-output/hands-2026-12-22/maps/` (never committed); what a builder needs of them is said here
and in each package's pull request.

- **Alone he can do nearly everything. With another body, almost nothing.** Of the engine's 82 actions one moves two bodies: the takedown.
- **What is done to him hardly shows.** He falls one way (on his back, whatever struck him), dies one way, gets up like a plank; one status has a body (burning). In Emberdeep a stunned foe
  stands and breathes, a frightened one runs as it always runs, and every foe with a person's body dies by one pose.
- **The playground's movement is whole and its fighting is not there:** 18 of the engine's 24 blows have no station, nor has a spell, a fist, or a dodge that is not a roll. Out of doors
  there is no tool, no animal to touch, no dance, no music, no cart; and the side view's body has every jump and not one verb.
- **Emberdeep's levels are full of fights and empty of anything else.** Half of every level's rooms lie off the way to the waystone, with nothing in them but more foes. Some 23 props a level
  look as if they held something, and none can be touched: the treasure is drawn already and does not open.
- **The one execution is the most seen moment of the game** (the autopilot, which takes every one: 10 to 13 a minute at depth 1, a quarter of all play), always the same, and its two bodies never touch.
- **Every boss with a person's body can be ridden, brought to its knees and thrown down with words the engine has today** (filmed; the Wyrm can be ridden and pinned, the Brood Mother folds her legs),
  and none is: the only answer to a boss is where to stand.
- **A play on 52in1 lasts 4.8 minutes.** The first two depths are the only ones most people see; every newcomer gets the same two levels there, and they are a poor stage.

## How a package lands

As a move of `docs/HANDOFF-MOVES.md` does (its [How a move lands](HANDOFF-MOVES.md#how-a-move-lands), [What every part stands on](HANDOFF-MOVES.md#what-every-part-stands-on) and
[The rules of feel](HANDOFF-MOVES.md#the-rules-of-feel)), with these differences:

1. **Three places:** the engine's part (behind its switch, in a section of its own), its station in the yard, and what Emberdeep does with it. The engine's half goes first, in a pull request of its own, so that
   others can stand on it; the yard's and Emberdeep's half follows, by whoever will have looked at the move in the game it is for.
2. **Emberdeep takes them** (the owner's word above): a move no longer waits for a word of its own. What it keeps: `?moves=off` plays the game as before Part G; the balance is the players'
   (no old number is tuned; a new one is a knob in `01-tune.js` with its row in `TUNING.md`); no new button; a new blow is a skill in a slot.
3. **One rule for the use button:** a tap does it, a hold takes it in hand, letting go throws it (at the cursor with a mouse, where the stick points on a pad). In a fight it offers only bodies, kegs and ways out.
4. **It is met by itself, and costs no delay.** A wordless sign in the world for each new thing (a foe on its knees with the key over its head, a trunk ajar and lit, light behind a cracked wall, a bridge that creaks), no new tip
   in depths 1 and 2, foes do it first where they can. No kneeling at lids, no waiting, no slow walks with something in his arms, no errands.
5. **Three heroes.** Codex and Dan have a pose of their own for each word, one row a move (`def('moves', ...)`, 18-characters.js).
6. **Everywhere it can be met:** a party, a split screen, versus (off where it would be unfair, and said so), a shared world, another's ghost, the Proving Grounds, a phone. The autopilot takes nothing new but in a show, and gets
   itself out of whatever takes hold of it; the suites play the show.
7. **Levels stay the levels they are:** what is new in one is placed after it is built, from a random stream of its own; not in a race's round, nor in a clip or a moment that does not ask for it by name.

## The packages

G: the ground. A: the engine, the yard and Emberdeep. B: Emberdeep alone.

**G1a. One owner of a foe's body:** `foeAct`, a foe held, a foe thrown, one crash that strikes what it meets, the faults mended (an execution's victim shoved off its mark, a foe launched over the void that comes back, a boss that charges a wall unhurt). **G1b. One door for what a depth
holds:** where new things may stand, uses, held uses, a floor that changes, the show autopilot in the suites. **G1c. One row a move for three heroes.** **G2. The yard's new grounds** (the ring, the row, the fair, the farm), racks, `tools/pose-strip.mjs`. **G3.** `tools/move-film.mjs`,
`tools/stations/`, test filters that cannot run nothing. **G4.** One set of sounds, events and rumbles for hands.

**A1. Falls.** Down by the way he was struck and up again from each; deaths that tell what killed (on the face, to the knees, stiff, burnt, a heap, blown away, down a wall); thrown through the air he turns over; against a wall he slides down it. *Emberdeep:* foes and heroes fall, tumble and die by what struck them; heavy blows lay a foe flat
and it gets up again; packs rise out of the floor. The Wanderer's captured clips that lie over exactly this go, where the new is better.

**A2. Finishers and the throw.** Paired actions: the heave and the hurl, a boot, into the wall, run through, a blade through one that lies, the cut whose foe stands a moment longer; the takedown done with hands on. *Emberdeep:* a tap finishes, by the place, the foe and the blade, never the same twice, short by rule and long by merit; a hold seizes the foe and letting go
hurls it: into its pack, the wall, the pit, the keg, and what it meets answers. Beasts too. A Brute does it to him.

**A3. The step and the blade.** A dodge that is a step; the blade's cut by how he stands; a dash that strikes, the shoulder charge, fists and kicks, a gathered burst. *Emberdeep:* the roll answers the room (over a low wall, off a tall one in a backflip, through a pack on ice); the chain's third blow goes where the stick says; a perfect dodge opens the one who struck; up off the floor
swinging; a dive off a launch arc or a rope.

**A4. What ails him.** One table of ailments with a body for each: shocked, frozen, held fast, reeling, afraid, deafened, sick, coughing, cold, hot, wet, blinded, lifted, asleep; a skin of ice, stone or gold. *Emberdeep:* every status on every body, so that a fight reads without colours.

**A5. The whole body speaks.** Gestures with hips, feet, a hop, a turn and the music's beat: feelings, talk, prayer, dances, four instruments, pouring, a thing held high. *Emberdeep:* the town's people talk with their hands and use the place; a homecoming; feelings for a party (use held with no prompt up).

**A6. The other hand.** A shield, a second blade, a torch, the bow drawn, a long gun; a guard that breaks; blows and shots from a saddle and out of cover; a spell cast at a station. *Emberdeep:* arts, skills nobody can buy with a level, found and read: a guard that parries, the shield ridden, the flat of the blade; a Bulwark's shield taken from it.

**A7. Tools and beasts.** A tool's stroke, a thing strained out of the ground, an animal petted and held, a four-legged figure (`E.Beast`). *Emberdeep:* a pack's banner pulled out, the cat stroked, Duchess caught, a hound that comes along; wolves and a boar.

**A8. Heavy things.** Loads that push back: toppled, hauled, held up overhead, held shut, walked round; a cart by its handles, a boulder rolled. *Emberdeep:* in B3 and B4. **A9. Ways.** A run along a wall, a board and a rail ridden standing, a sledge, a bar swung round, a hook, a rope down a wall, a belly crawl. *Emberdeep:* the hook as an art; bars over the void.
**A10. Friends.** Over the shoulder, on the back, helped up, a high five, led by the hand, a leg up; fallen, he crawls. *Emberdeep:* lost delvers brought home, who then live there; a fallen friend pulled up by the hand; a friend thrown. **A11. The side view's verbs.** **A12. What flies, and loose ends**, with the closing check that every name the engine has can be met in the yard.

**B1a. The Brute:** his hug and slam, and the hero up on his shoulders, his fists through his own pack. **B1b. The bosses** ridden, worn down, brought down, each with an end of its own; the crawler on his back, the Wyrm's jaws.

**B2. Treasure.** Every trunk that is drawn answers a blow; one to three a depth hold a prize, one bites, one is cursed; barrels and crates burst; a great find held up; altars, a boon for a price; a camp's fire that fills him once.

**B3a. The first two depths,** chosen and staged, with a cracked wall, the first vault and the first art behind it. **B3b. Rooms made by hand:** vaults shut by what the depth is about, a ring where the doors shut and three waves come, a cell with somebody in it, more low walls.

**B4. One thing to do in every depth:** a) the light carried through the dark (11), the blade driven into a rune, a nest, a pylon (2, 7, 8), the sluice (14), the gale ridden (4); b) bridges that fall and fingers on the edge (3), the ore cart (8), chains and cages (9, 12); c) the pillar as bait, the Brood Mother's thread (10), the gear walked round (9).

**B5. Down, and in.** He leaps into the waystone and lands in the next depth, each theme its own way; a new game falls straight into depth 1; packs at rest that a careful player can take. **B6. Emberhold:** the tavern and its true talk, trophies, the iron struck by hand. **B7. A depth's own shape:** new layouts for the planned depths that share the halls today.
**B8. New verbs in a build:** triggers, powers, a keystone. **B9. Beasts by hand.** **B10. The show:** clips, moments, the gallery, the covers.

## The order

1. **The ground:** G1a, G1b, G1c, G2, G3, G4.
2. **The first wave, what most people will see:** A1, A2, A3 whole, B1a, B2, B5's way down, B4's bridges and the blade in the rune, then B3a on top of them. Beside it the yard's halves of A4, A5 and A6. Then a release for the owner to play and to decide on 52in1.
3. **The second:** A4 to A7, B1b, B3b, the rest of B4, B5's packs at rest, B9, B10.
4. **The third:** A8 to A12, B6, B7, B8.

One package at a time on a foe's body (A1, A2, A4, B1), one on the hero's (A3, A6, A9, A10), a few side by side on the levels, the yard and the town.

## Decided

The owner has handed design calls to the agent before (2026-12-20: "just make those decisions for me you know best"). Each has its reason:

1. **No jump and no guard button in Emberdeep.** No pad button is free, its floor is flat, and what a jump would be for the roll does (A3). A guard is an art in a slot (A6).
2. **Height stays out of Emberdeep's rules,** and a raised picture over flat rules too: a man below would still hit the man above.
3. **The throw is a hold and not a push of the stick:** whoever runs at a foe has the stick pushed already (measured).
4. **A finisher is short by rule** (.6 s) **and long by merit** (an elite, the last of a pack, the place used).
5. **Three holds and no more:** held until you shake free is one trick, however it is dressed. Never the common husk, never in the first minute.
6. **Left out of Emberdeep** though the reports asked for them: a windlass that calls a room (it is awake already), lids knelt at, a strongbox carried home, ore and digging, a cask rolled, five depths past the fifteenth (almost nobody would see them: B7 puts the new shapes where people walk).
7. **Left out altogether,** because it cannot be seen at a figure's size: a clap before the chest, a hand at the chin, a stamp, a safe's dial, sadness, hunger.
8. **The 3D engine and the starter kits get nothing of their own:** the 3D engine draws the same figure, so new poses reach it for nothing; a shield, a tool or a skin drawn in 2D does not.

## Progress

Newest last. Pull requests are of `michaelcrosato/my-3d2dge`.

- **G3, tools** (#526). `tools/move-film.mjs` (a moment of the game, three heroes, four views, one sheet, with numbers), `tools/stations/` (a file a station, pressed on the first frame its prompt shows, at three sizes), test filters that refuse a name that is none, `ed-words --check`. Found and left for A12: the hearth's prompt
  at half size along the wall does nothing when pressed, at double size he lights it out of reach; the pump has no prompt at half size.
- **G4, sounds and events** (#527). 52 sounds (`hnd_...`), `sfxAt`, `sfxBody`, `sfxRun`; 23 events through one checked call, `handsEvent`; the pad's rumble. Judged by measuring (`tools/ed-sounds.mjs`), heard by nobody yet.
- **A4, the engine's half** (#528, section 28). `E.AILMENTS`, `hero.ail`, a word a state from 0 to 1, `E.SKINS`; `guardMax`, `totter`, `recoil`.
- **G1b, one door for what a depth holds** (#530). `17-hands.js`: placers, uses, held uses, `changeFloor`, the show, the print of the levels, `tools/ed-hands-test.mjs`. Switches: `?place=off`, `?show`.
- **G2, the yard's new grounds** (#532). The farm, the fair, the row (fourteen numbered plates) and the ring (`#playground/yard/<hero>/new/farm`, `fair`, `row`, `sand_ring`), stations as blocks, racks and the things on them, the second page of the gestures' wheel, `tools/pose-strip.mjs`. Decided: the ring's address is `sand_ring`,
  since `ring` is the camera ring's; a thing says itself which peg it hangs on, so no two packages share a list; Codex and Dan do there what they have hands for.
- **The engine's half of A1, A2, A3, A5 and A6** (#529). Sections 25 (down and up again), 26 (two bodies), 27 (the step and the blade), 11f and 29 (the whole body speaks), 30 (the other hand). `tools/figure-same.mjs` holds the bodies too, not only the figure.
- **G1c, one row a move for three heroes** (#531). `def('moves', ...)`: a word, a pose for Codex and one for Dan, read by both rigs, ghosts, shared worlds, the gallery and a new hero's template; 51 stand-ins; `def('leftArm', ...)`, one owner of the left arm at a time.
- **G1a, one owner of a foe's body** (#533). `foeAct`, `foeWears`, `holdFoe`, `flingFoe`, one `foeCrash`; `tools/ed-print-test.mjs`, the print of play: written anew (`--write`) by whoever changes play, with the reason in the commit.
- **The engine's half of B1, A7, A8, A9 and A10** (#534). Sections 31 (holds: seized and torn free, a mount that fights him), 32 (tools), 33 (beasts: `E.Beast`), 34 (heavy things), 35 (ways: along a wall, round a bar, on a rope, a rail, a board, skates, a sledge, on his belly, the hook), 36 (friends). Decided: two bodies drawn as one is `E.drawTogether`;
  the Brute's hug is the action `bearHug` and a man's leap that pins another `tackle`, since `E.together`, `hug` and `pounce` were taken. Three sections built side by side had taken one another's names without a word: `quick-check` now fails on a name given twice.
- **A3, the game's half, the step and the blade** (#535). The dodge answers the room (over a low wall, off a tall one over a pack when cornered, along ice, a step back with the stick let go), the third blow goes where the stick says, a perfect dodge opens whoever struck, a skill pressed lying is a sweep, pressed in a fall a dive,
  two clear seconds are a sprint with a running cut out of it; all three heroes. Only hands and a show's autopilot have it, so the bots' runs are the same to the step. Knobs (Hero, Step and blade): `stepBack`, `slideHit`, `openTime`, `openHit`, `openElite`, `riseHit`, `diveHit`, `sprint`, `sprintAfter`, `dashHit`. Stations: `five_cuts`, `fists` (the fourth slot), `quick_step`, `dash`, `charge`.
  Decided: what carries him off waits for a press, never a held key or the touch assist; a flip only where a wall leaves less than 16 units of the roll; a crash on ice only after 110; elites reel from a riposte only at half life, bosses never; no sprint and no opening against a rival; the town's low walls stay a roll. Left out: the war cry, burst and taunt (A5, A6), crates (B2); clips and covers show it only where their spec says `hands: ['step']`.
- **B5, items 1 and 2, the way down and in** (#536, `58-way-down.js`). He leaps into the waystone's ring blade first and falls on into the next depth, which lands him its own way (twelve landings, three heroes); a new game falls straight into depth 1; through a portal he steps, a hand first; whoever blinks is drawn into a line of light. `?moves=off` brings back the cheer and the plain drop,
  but a new game still begins below, and the Wanderer's captured landing is gone. No knobs, no stations. Decided: no theme takes a step longer than before (held by a test) and a press shortens it, since it is met thirty times an evening; a landing is never cut while he is off the floor; the town's stone opens a ring beside itself. Left: packs at rest and a Warden laid down (items 3 and 4), which level a newcomer gets (B3a), set pieces under a race's ghosts.
- **B2, treasure** (#537, parts `54-treasure.js`, `54a-mimic.js`, `54b-altars.js`). Chests of four kinds (plain, barred, cursed, one that bites), 18 props that break, the powder keg's mark, a great find held up, nine altar boons, the camp's fire, chests on the map and in a depth's last line. `?moves=off` places none of it. Knobs (Loot, Treasure): `chestLoot`, `chestHand`, `chestLeast`, `chestMost`, `chestBarred`, `chestCursed`, `chestBites`, `breakLoot`, `moteEmber`, `altarOdds`, `fireHeal`.
  Decided: a hand gets more than a blow, which breaks the flask and scatters the coins; irons take three blows but one keg or body; the tongue hauls him in and a roll tears him loose; chests and altars stand where the straight way sees them; a boon of darkness darkens his own screen only; one altar a depth, the others dark; no tips. Left out: a quiet held opening of the lid, gallery poses of the four new rows.
- **B4, part b, edges, rails and chains** (#539, `48b-hands-b.js`). Rope bridges that fall with whoever is on them, fingers on the lip and a heel on them, hands up over a bridge's edge, the ore cart ridden, chains swung round, cages brought down. Placers `bridges`, `fingers`, `carts`, `chains`; off with `?moves=off`, `?place=off`, in a race's rounds and in versus.
  Knobs (Physics & world, Hands: edges and rails): `bridgeHolds`, `bridgeCuts`, `lipCatch`, `lipHang`, `cartSpeed`, `cartHit`, `chainHit`, `cageHit`. No stations. Decided: only a pack awake and near a hero weighs on a bridge; one the way needs drops a lane; no blade cuts one from out on its planks, nor while somebody fights him on his own bank; chains and cages from depth 1 on; a use for a fight is offered in the midst of his swings. Left out: a scream of its own, carts outside the mine.
- **A1, the game's half, falls** (#539, `30-foe-falls.js`, `24d-hero-falls.js`). Every foe with a person's body dies by what killed it and from where, and lies as it fell for 14 s; bones come apart, ice breaks; a heavy blow lays a foe flat and it gets up; undead climb out of the earth, spiders come down on a thread. The three heroes are knocked down, die and get up by the same rules. Knobs (Combat, Falls): `floorKb`, `floorTime`, `floorRest`, `corpseTime`, `iceBurst`, `riseTime`.
  Stations: `thrower`, `straw_knight`. Decided: the Wanderer's six captured clips of deaths, the rise and hits are deleted; bosses are never floored and keep their end; no old number is changed. Left out: beasts' falls (B1, B9), versus.
- **A5, the yard's half** (#538). At the fair: four instruments that play the tune's own parts, eight people who answer the wheel and come to a show that the camera shows, dances alone and with the dancer, a stand with a lantern, an umbrella and a flag that the fair answers. At the farm: a can, a seed bag and thirty-six beds with birds. The gestures' wheel has three pages, for Codex and Dan too (`24b-feelings.js`). Stations: `crowd`, `stage`, `music`, `stand` (fair), `garden`, `beds` (farm).
  Decided: what he plays is a layer of the song, so it is always on its beat and only his extra strokes are judged; the fair has a song of its own at the dances' pace; the shed's pegs and the green's south half are left to A7 and A12. Left out: the bucket; toast, talk, pray, hopak and the slide on his knees for Codex and Dan; all of the game's own half.
- **A2, the game's half, finishers and the throw** (#541, `23-executions.js`, `23b-throw.js`). A foe that can be had is on its knees with the key over its head; a tap finishes it, one of 24 ways by place, foe and weapon; a hold lifts it and letting go hurls it. The Brute throws too; a friend on the same device can be thrown. Time inside a finisher at depths 1, 2 and 4: 5.6, 15 and 12.3 % (before: 17.3, 39.8, 36.6). Knobs `exeFrozen`, `foeThrow`, `foeCarry`, `foeGrip`. Station `finish`.
  Decided: tap and hold, never the stick; the foe dies as the blow lands and its corpse plays the rest; the crowd in front is seen through rather than moved; the autopilot finishes persons only, beasts, ice and throws in a show alone; no new tip before depth 3. Left out: the finisher up a Brute's back (B1a's ride), another device's hero thrown.
- **A4 and A6, the yard's halves** (#540). The row: fourteen plates, each with a thing that winds up from the foot and strikes once (coil, lamp, magnet, bell, scarecrow, web, whirligig, ice vent, mire, mushroom, gas pipe, toadstools, spring, brazier), a stone face and a perch. The ring: shield, second blade, torch, and a shieldman to open. The range: bow, crossbow, long gun, staff, a low wall with knaves beyond it, a gun on a post, turnips and gongs from the saddle.
  Decided: running past a plate is always safe, standing on it is a choice; one rule for all three left-arm things: from behind the guard the attack button is the blow that opens; whoever stands at a sign to read is let be. Codex and Dan show every ailment and take none of the arms.
- **B4, part a, the light, the tide and the rune** (#543, `48a-hands-a.js`). The blade driven into a rune, a nest, a pylon; the lantern and the brand; the gust ridden; the sluice. Group *Hands: light, tide and rune* in Settings.
  Decided: a circle with a crowd in it has the use button before a foe that can be had, anything else after; two fires stand in reach of the way in depth 1; a light in the hand is a layer on the left arm, no action. Left out: oil, a chest on the canal's bed, the tide wound higher.
- **A11 and A12, the engine's halves** (#542, sections 37 and 38). With them every move the plan found missing is in the engine. The side view's body has every ground verb as an option; catching, throwing, strokes, moods, washed ashore, work at a wall and a desk, a door kicked in, a sail. Two who have hold of each other are drawn as one by themselves (`oneWith`).
  Decided: the ground body's code is run on the side body, not written again; `E.drawTogether` stays as a thin call for beasts drawn by a game. Left out for the side body: aim, cover, shoving by a grid.
