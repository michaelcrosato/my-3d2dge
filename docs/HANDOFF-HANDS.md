# Handoff: hands

> **Status (2026-12-23, evening): paused by the owner, a good half built.** Everything below [What was found](#what-was-found) is the plan as it was made; what is true today is said first.

## The goal, in the owner's words

The prompt this work was started with (2026-12-22, set as the session's goal):

> So we now should look to 1) make sure there are no additional animations needed for the playground, if there are implement them
> 2) determine when which animations can be added to emberdeep and implement them, make the additions to the gameplay feel meaningful and cool, we can add depth the gameplay mechanics, add new level designs, mechanics, nothing off the table, including animations that are specific to emberdeep (that may not have a place in the playgrounds scope)

And its end (2026-12-23): "lets start winding what we have going on down now, make a handoff-whatever.md, so we can pick this up later [...] retain the original prompt [...] in the handoff, your goal will be consider cleared when you commit, push and merge."

## Where it stands

Nothing is running. 52in1 still has v0.185.0.

**On main** (#526 to #552; each is told in [Progress](#progress)). The engine has every move the survey found missing (sections 25 to 38). The yard has a station for each but those of the farm's work, the works and the green. Emberdeep has
the whole first wave: foes that fall and die by what struck them, 24 finishers, the lift and the throw, a dodge and a blade that answer the room, trunks that open (and one that bites), bridges that fall, ore carts, chains and cages, the light
carried, the blade driven into a rune, the sluice, every ailment seen on the body that has it, seven depths with a shape of their own, the first two laid out by hand with the first art and a giant to ride, a town that is glad of him, a wheel
of feelings, a hound that comes along, wolves, a boar, a pack's banner.

**Half-built, each on a branch of its own, all pushed.** Each parses, builds and passes the quick checks as it is, but where it says otherwise.

| Branch | What it is | How far it is | What is next |
|---|---|---|---|
| `claude/wave-places` | critics' finds about places | all eight mended in the code | run its suites to the end (homecoming, banner, altars, edge-bridges, heard; `hub-sim`) |
| `claude/wave-touch` | critics' finds by touch | five of six. Open: two placers (the hound's, the sluices') make the step into a depth up to 18 ms longer | that one, its suites |
| `claude/wave-bodies` | critics' finds about bodies | six of eight. Open: depth 3's waystone is held by wisps out over the void; the burnt dead are too light on bright floors | those, a check for the leak it mends, then `ed-print-test` and `hub-sim --purity`: far foes are posed less often now |
| `claude/wave-hands` | critics' finds about hands | four of eleven (whose key stands over a foe, a burning foe in his hands, Whirlwind and the use key, the pad's sign in a hug) | the other seven |
| `claude/wave-words` | critics' finds about words | two of nine: tips come one at a time and never over a fight, and that what he finds is for wearing is said first. `ed-party-sim --only census` still wants its rows | the other seven |
| `claude/hands-yard-works` | Y78: the farm's tools and beasts, the works | built, reviewed, its 17 findings worked through. The beasts' suite had four failures being looked at (the way from the east, the time home takes, a push at the fence, the corner) | each finding checked against the branch, then merge |
| `claude/hands-green` | A12y: the green's games, and the closing check that every engine name has a station | built, reviewed, its findings worked through but for one: clubs taken at a ball far from the bag | that one, its suites, then merge after Y78 |
| `claude/hands-rooms` | B3b: rooms and gates made by hand | built (its commits tell it), never reviewed | review, mend, merge |
| `claude/hands-bosses` | B1b: every boss worn down, climbed, ridden, brought down, with an end of its own | built, never reviewed | review, mend, merge |
| `claude/hands-at-rest` | B5b: packs at rest that a careful player can take | built, all 65 suites of `ed-hands-test` green one commit before its last; its reviewer was stopped before writing anything down | settle nine files with main, review, mend, merge |
| `claude/hands-arts` | A6g: the arts he finds | the guard with its parry, the shield ridden and the batter are whole, each with runes, films and a suite; the Bulwark's shield is begun | the shield, its census row and `ed-words --check`; where each art lies |
| `claude/hands-beasts` | B9: beasts by hand | one step in: falls, deaths, flinches, ailments, the finisher and the lift for slime, spider, bat, eye, wisp, worm, bloater | what a hundred of them cost a frame, then review |
| `claude/hands-side-course` | A11c: the side view's verbs in the yard's side course | built and mended, then **held**: the owner is taking the side course out | nothing; it can go when the owner says so |

**Faults on main that six critics found, mended on those branches and nowhere else.** They played the first wave as a newcomer, a veteran, two players, by touch, by eye and from the engine room: five found it better than v0.185.0, the engine room as sound and dearer.
No release before at least these are in:

- Every body that climbs out of the floor leaves about 178 KB behind for good: 4 MB a minute in the Proving Grounds (`wave-bodies`).
- With outlines off, or whenever the game drops them to keep its pace, foes rub black boxes out of the floor (`wave-bodies`). In a gust the Wanderer's cape shoots across the screen (`wave-bodies`).
- In versus over 52in1, another's shoulder throw puts the engine's red error box on the other guests' screens (`wave-places`).
- At the first homecoming Pip stands in the portal, and the way to the merchants leads back through it (`wave-places`).
- By touch the hound cannot be stroked, and a light carried for five seconds is thrown through the wheel of feelings (`wave-touch`).
- In depth 3 every tip held back until then comes at once, over the fight (`wave-words`). A second player who reads the first tome sees raw tags (open).

**A frame** costs a tenth to a third more than in v0.185.0, a slowed phone 20 to 40 %; `wave-bodies` wins back a third to three quarters of that by posing foes nobody sees an eighth as often.

**Decided by the owner since** (2026-12-23, in a session of its own, branches `claude/cleanup-*`): the playground's side course goes, and so do the three-quarter and the brawler view everywhere, the Mocap Lab and To check; iso and top-down stay and
a side view of the ground world comes; the main menu, Settings and the character select are drawn anew. That session has the title, `62` to `64`, the UI kit's windows, the engine's views and `93-door.js`. What its views ask of the branches above, once they are on main:
- Tests that loop over views use `['iso', 'topdown', 'side']` (`GAME_VIEWS` of `tools/ed-page.mjs`, in place of `GROUND_VIEWS`); an engine suite that wants a tilted view takes `ownViews(E)` of `tools/engine-lib.mjs` (`steep`, `low`).
- What is drawn by `r.queue` as scenery says `{ gives: true }`, so that it does not hide him from the side; `r.shape`, `r.prop` and walls do so by themselves. A name or a bar over a thing asks `r.shows(x, y, z)` first.
- From the side `view.toGround` is null (`screenDirToGround` works), and a check that wants something lower on the picture does not hold: all stand on one line there.
- The playground is one yard, so it has no place to ask for: `PG.state()` has no `place`, `PG.onSide` and the scene `playside` are gone, `HOWTO` is one table (`HOWTO[id]`), `station(id)` in `tools/stations/lib.mjs` has no `side`, and the Gallery has no reel for it.
- Its lines' notes begin "The Playground (on the main menu): a walled yard where ..." now, all 1,400 of them. So before `claude/hands-yard-works` and `claude/hands-green` take main in, let their file say it too, or every line they add beside another is a conflict:
  `sed -i 's/The Playground (Gallery > Playground): a walled yard and a side-on course where the player/The Playground (on the main menu): a walled yard where the player/' src/emberdeep/93-playground.lines.json`
- The fair has charades now: a hat by the stage's ramp, and the boards for whoever acts (`CARDS`, `card` in `93-playground.js`; the show knows it as `cards`).

### Next, in this order

1. **The critics' mends**: the five `wave-` branches to the end, together one request or two. They merge cleanly with main as it was at #552.
2. **A release** with the cleanup session's work (0.186.0; nothing of it is written yet). Say in its notes that a new game no longer opens in the town: it falls straight into depth 1. Then **ask the owner** about 52in1.
3. **The yard**: Y78, then A12y with its closing check. With them the first half of the goal is done. `E.ACTIONS.goIn` (in at a doorway) loses its only station with the side course: give it a doorway, or its reason in `tools/yard-names-test.mjs`.
4. **Rooms, bosses, packs at rest**: each reviewed, mended, merged, in that order.
5. **Beasts by hand and the arts** to the end, the same way.
6. **What is not begun**: the hook (A9g), Emberhold inside (B6), what is heavy (B4c), the lost delvers (A10g), builds (B8), the show (B10, last). Their specs are [at the end](#specs-of-what-is-begun-and-of-what-is-not).

**Waits on the owner:** whether `claude/hands-side-course` may be deleted; and 52in1, once there is a release.

### How to pick it up

- **A branch into a worktree:** `git worktree add ../my-3d2dge-<name> <branch>`, with `node_modules` linked from the main checkout.
- **Main into one of these branches: merge `claude/hands-trunk`, never main itself.** They were cut before their ground was squashed into main, and a merge of main would clash with every line of it. The trunk is main's own content with both histories.
  When main has moved: `git commit-tree origin/main^{tree} -p claude/hands-trunk -p origin/main -m "Main as it stands"`, and point `claude/hands-trunk` at what that prints. With main as of #552 all of them merge cleanly but `hands-green` and `hands-yard-works`
  (`93-playground.js` and two files of `tools/` each) and `hands-at-rest` (nine files, `20-hero.js` and `23-executions.js` among them).
- **How a package was built:** one agent builds, a second that owes it nothing reviews (pictures first), a third mends; then whoever ran it looked at the pictures, merged the trunk, ran the suites that hold it, and opened the request. The bot Codex comments minutes later and was nearly always right.
- **On the machine this was made on**, `check-output/hands-2026-12-22/m2/` (git-ignored) has the rest: `BUILDER.md` and `GAME-HALF.md` (the builders' briefs, with what two waves taught), `specs/`, `reports/` (every builder's, reviewer's and mender's; `chair-*.md` are the six critics',
  `weigh.md` their findings sorted, with where and how to mend each; `review-Y78.md`, `review-A12y.md`), `maps/` (the survey), and helpers: `wt.sh` (a worktree), `trunk.sh`, `pr.sh` (prechecks, pushes, opens), `build-packages.js` (the script for the
  Workflow tool: `from: 'review'` starts a package at its review, `from: 'mend'` with `findings: <file>` at its mend).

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
9. **Since the plan was made:** a hit that must leave a life leaves it, whatever a mastery adds to it. The play file's home goes without the playground, and going in is a door that loads the file again (#552). The first two depths hold nothing that `OPN.only` (`59-opening.js`) does not name, and no tip.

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
- **B7, a depth's own shape** (#546; `52-layouts.js`, `52a-shapes.js`). Depth 4 is four windy halls round a well; 8 one ring of rails, ridden once round from its station; 9 three gears that carry
  whoever stands on them; 12 a nave whose lamps flare up before him with every kill; 14 four locks, one canal without a bridge and a walk round it. The islands have a long bridge that falls behind
  him, the caves a great heart and pockets that always hold something. Depths 1 and 2 keep their halls, prop for prop. Knob `gearSpeed`.
  Decided: a layout may return a plan the mechanics ask first (`L.plan`); nobody sees a hero land in the five; one ride is one round, since nothing touches him on it; the long bridge and the carts are
  off in a race. Left out: a yard station, the falling bridge in clips.
- **A4, the game's half, what ails them** (#547; `30-foe-ails.js`, `24e-hero-ails.js`, `54c-braziers.js`). Every status shows on every foe with a person's body, on all three heroes and on every boss,
  on beasts as far as it was cheap; lightning leaps between the wet, a foe totters at a brink, a hero shakes himself out of the ice, a boss's roar has him hold his ears, a shield throws a blade back,
  a red brazier burns whoever is knocked through it. Group *Hands: what ails them*.
  Decided: a stunned foe reels standing and never kneels (that is the sign of one that can be had); illness is worn over the walk and steps back for a blow; fire does not spread by touch. Left out:
  beasts by hand (B9).
- **B3a, the opening, the first vault and the first art; B1a, the Brute** (#548; `59-opening.js`, `48-rooms.js`, `28a-arts.js`, `34a-holds.js`, `34b-hold-bodies.js`). A first visit from the title is
  visit 89 of depth 1 and 470 of depth 2, laid out beat by beat, the way told by light and the rest by signs. The Brute's hug, torn open or slammed; dazed, it is climbed and ridden. Knobs: *Hands:
  rooms and arts*, *Holds and rides*. Switches `?opening=on|off`.
  Decided: 470 instead of 147; depth 1 is the chosen one until he has the art; nothing is placed in these two that `OPN.only` does not name; no tip there; on its knees a tap finishes a Brute and a
  hold climbs, dazed any press climbs; a ride always ends; what is painted is what is taken. Left out: vaults elsewhere (B3b), more arts (A6), the bosses (B1b).
- **A5, the game's half, Emberhold and the wheel of feelings** (#549; `56b-town-life.js`, `89-feelings.js`, `96-hero-manners.js`). The seven talk with their hands and use the place; the first
  homecoming, a Warden felled for the first time and a depth deeper than ever are each met once, the big two by the whole town; use held with nothing to use opens a wheel of fourteen feelings.
  Decided: no new button; shopkeepers who come out serve him where they stand; older saves are quiet; the last captured clips are deleted. Left out: the wheel in the line-up before a round, acts for
  two between heroes.
- **A9 and A10, the yard's halves** (#550). A gorge south of the yard: walls to run along, a shaft, bars, a rail, a rope, a hook, a court of jumps; a wounded man carried home, a lost child, a lad who
  gives a leg up and is thrown over, a villager to greet. Twenty-four stations.
  Decided: each rule of section 35 is on only where its station stands; the stick is bent to a narrow line he runs at, he is never moved; out of hearts with somebody near to come he sinks onto his
  face and crawls.
- **What each copy of a shared world moves for its own picture is filed** (#545): `netFile({ local })`, and main runs `--purity` after every merge.
- **A7, the game's half, beasts** (#551; `54c-hound.js`, `34-fangs.js`, `54d-banner.js`). A stray over its master's grave in depth 2 that is his for good once he has held out his hand: it keeps at his
  heel, holds whoever is about to hurt him, leads him to chests and growls at a false one; wolves from depth 4 that go round whoever is alone; a boar with a lane; a banner strained out of the ground;
  the hen and the cat in town.
  Decided: the hound cannot kill and cannot be lost; a hit that must leave a life leaves it whatever a mastery adds (`leaves`, in `dealDamage`); wolves and boars at nought in Settings are none. Left
  out: Codex ducking under a wolf (it floats).
- **P1, the title first** (#552; `tools/play.mjs`, `tools/shed.mjs`, `93-door.js`). The play file's home goes without the playground and without what nothing in it makes; Gallery > Playground is a
  door that loads the file again. 1,581 KB before the title against 1,799 (and 1,257 in v0.185.0).
  Decided: half a second behind v0.185.0 on a slow phone is accepted; the game asks its own address whether the file is there before it lets the page go.

## Specs of what is begun, and of what is not

As they were given to a builder, or would have been. `maps/` and `m2/` are the folders named under [How to pick it up](#how-to-pick-it-up); a prefix such as `TVN_` marks a part's private names.

### A6g. The arts he finds (begun: `claude/hands-arts`)

Worktree ~/dev/my-3d2dge-a6g, branch claude/hands-arts, cut from the whole first wave. The engine's part is on main (section 30, "The other hand": the guard, the parry, the bash, what an arm wears; section 27/33's charge and slides), and so is the yard's (93-playground.js: its racks and its range show every one of these pictures: look at them there first). Nothing of the yard is yours.
Read first: `28a-arts.js` whole (what an art is, the tome, ART_learn, the sign over its slot; the first art, the shoulder charge, is there from the find to the last body: your model in everything), DESIGN.md "Hands", `48-rooms.js` (its header: how a tome gets into a depth), `24b-step-and-blade.js` (the perfect dodge and the riposte: the parry must be told apart from them at a glance), `30-foe-ails.js` (a shield knocked aside, a blade that glances off). Reports: maps/ed-hero.md (2.4, 6 "A guard", opening B; m2/hero/parry.mjs), ed-foes.md (opening 16), gaps-life.md (gap 16), gaps-action.md (gaps 4, 6, 18), and maps/critic-*.md for A6.

**What an art is for.** A new way to move, not a bigger number: he who has it plays another game. Each must be a decision every time (when to raise it, where to ride, what to bat) and must have one moment that makes somebody laugh or shout. All three heroes have every one of them, each with a body of its own: the Wanderer, Codex (a book: its covers shut like a wall, it rides its own back board, it bats with the flat of its folio), Dan (both scythes crossed, the plate of its own forearm to ride, a swat).

1. **Guard** (held; the key let go lowers it). He walks behind it at half his pace and can turn; what comes from ahead stops on it, costs ember and pushes him back a little, the weight of the blow in his knees; at no ember it is beaten down and he stands open for a moment. **Raised as the blow falls (about a sixth of a second) it is a parry**: a clang, the world holds its breath for two frames, the striker is thrown open and reels (it can be had by a finisher where it is weak enough), a bolt or a bone goes back where it came from, a shield is knocked wide. What cannot be stopped goes through and is seen to (the floor's own, a blast, a Brute's fist, a hold: say it with the same colour as the holds' warning). A bash out of it: the attack key while it is up, short, throws one off its feet. Never better than the roll at everything: from behind and the sides it does nothing.
2. **Ride the shield.** A leap, and he is standing on it, side on, down whatever is before him: he steers it by leaning, what is small is bowled over, who is by the side is cut by a blow in passing; on stone it throws sparks and dies out after a room's length, on ice, oil, water and down a gust twice as far, off a rim over the gap (a gap he could not jump: say how far, it never ends in the void by itself), into a wall it bucks him off onto his feet. The next blow after the leap off is a plunge.
3. **Batter.** The flat of the blade: a keg, a crystal, a skull, a bone on its way, a bolt, a bomb, a slime, a bat, a head of what he has slain goes across the room, along the way he looks (as the throw finds its mark: 23b-throw.js), and does there what it does. Swung at a person it only turns them round. What flies past him is slowed a little for him while he winds up, so that a bolt can be met.
4. **The Bulwark's shield** (no art, for anybody): broken off its arm it lies there; use snatches it up and wears it for three blocks (in front, nothing to hold), or, attack held, it is flung flat through a line and lies spent.
Two runes for each art, that change what it does and not how much, as the others' runes do.

**Where they lie** (one table, `ART_LIES`, that a room by hand can ask: the rooms are being built beside you, 48c-room-book.js on claude/hands-rooms; do not wait for them): the guard in depth 3 (archers over the chasm: the first bolt goes back to one), batter from the Cinder King's first fall (5: it lies in the light where he fell), the shield ridden in depth 6 (ice). A tome on its stand in its light in a room off the way that shows it, with somebody guarding it; past 15 and on later visits whatever he has not read is somewhere now and then. The panel already says where one that is not known is said to lie. Codex's and Dan's six are full: it waits in the panel. Not in rounds, versus or races; the autopilot of the shows may use one it is given (botStep: a guard raised at a bolt it sees coming is a good picture), the plain one never learns them.

Your own files: a new part each where it is long (28b-..., 28c-...), their lines beside them. Not yours: 62, 63, 64, the UI kit's windows, 93-playground.js, 34a/34b/35* (bosses), 48* (rooms), 36-bosses.js. The hook (A9g) comes after you and is an art too: leave it a place in the table (10: what the Brood Mother hung by).

### B9. Beasts by hand (begun: `claude/hands-beasts`)

Worktree ~/dev/my-3d2dge-b9, branch claude/hands-beasts, cut from the whole first wave (falls, finishers, the throw, ailments, wolves, the boar and the hound are in it). Reports: maps/ed-foes.md (1.2, 5.6, opening 13), the bodies in 30, 31, 33. Read DESIGN.md "Hands" and the headers of 30-foe-falls.js, 30-foe-ails.js, 23-executions.js (EXE_BEASTS), 23b-throw.js and 34-fangs.js: the wolf and the boar already have all of this (FNG_wear), and are the model.

Half of all foes have no person's body, and beside the people, who now fall, stagger, freeze, are seized, thrown and finished in twenty ways, they still flicker and pop. Do for them what was done for people, **each in its own way, from what it is**:
- **Falls and deaths**: a crawler on its back, legs going, then curled; a slime wrung, flattened, burst (by what struck it); a bat that spins down; an eye that rolls away; a wisp that gutters; a burrower hauled out whole and limp; an imp that tumbles; a bloater that goes round the room like a let-go balloon before it bursts. At least two for each kind that is met often, chosen by the blow (from above, along, by fire, by ice).
- **Ailments** they do not show yet: frozen, shocked, stunned, afraid, burning, wet.
- **Struck**: a flinch that has a direction; a reel when it is nearly done for, that offers what the people's kneeling offers: **the finisher** (one short one for each body, for the three heroes) and **the lift and the throw** (a crawler by two legs, a bat by its wings, a slime by the scruff: it sags through his fingers).
- **By foot and hand**: a kicked bloater swells and flies (today every shove kills it: 31-monsters.js, look for the bloater's onHit); a boot flips a rearing crawler on its back, where it is open; an eye can be booted like a ball into the pack.
The bosses are not yours (the Brood Mother and the Wyrm are being ridden on claude/hands-bosses), nor the wolf, the boar and the hound.
Cheap: a crowd of them is a hundred; measure a frame with a hundred of each before and after (as 30-foe-ails.js's suite does). Whatever you add to a body is worn only while it is so.
What is told over the wire: the same words as people's (foeTold), so that a guest sees it: hub-sim's --purity stays clean.

### A9g. The hook, a wall to run along, bars over the void

Worktree ~/dev/my-3d2dge-a9g, branch claude/hands-hook. Cut from the arts (A6g): the hook is an art like them. The engine's part is on main (section 35, "Ways": the hook, wall run, bars, rail, skates, rope), and so is the yard's (93-playground.js, the gorge: a station of each; `tools/stations/hook.mjs`, `wall_run`, bars: look there first at what each looks like when it is right, and at what the yard learnt: each rule of section 35 is on only where it is meant, the stick bent to a narrow line he runs at, he is never moved). Nothing of the yard is yours.
Read first: 28a-arts.js and the arts beside it (ART_LIES has a place for this one: 10), 23b-throw.js (how a throw finds its mark, flingFoe, the pack as skittles), 17-hands.js, 48-rooms.js and 48b-hands-b.js (edges, fingers on the lip, islets), 24-moves.js (the roll over a gap, the rope down into the chasm), DESIGN.md "Hands". Reports: maps/gaps-action.md (gaps 10, 13, 18, 20, 28, 31; section 4 frame D), ed-levels.md (depths 3 and 13).

1. **The hook** (an art; what the Brood Mother hung by: it lies in the light where she first fell, and the panel says so). One press throws it where he looks, and what it bites answers by its weight:
   - *the light come to him*: off their feet, through the air, down at his boots on their knees or their backs, his to finish or to lift; one that hangs back (an archer, a caster) is what it is for;
   - *a shield comes off its arm* and lies there (28b's shield: anybody may snatch it up);
   - *a keg, a crystal, a skull, a pot* comes into his hands, lit or not;
   - *what will not come he goes to*: a Brute, a boss, an elite: over the heads of what stands between, both boots first; into a spent giant's back and he is up on it;
   - *a ring*, over any gap, and a lip (his own fingers on it, and up);
   - *a friend* over a gap to him, or out of a crowd's middle.
   Held, on a light one: it goes round him on the line once, bowling its own over, and flies on where he looks as he lets go. Two runes: two lines at once, and what they bite is knocked together; a line that stays in one for three seconds, so that it goes where he goes.
   The line is drawn taut, hangs when it is slack, and the bite, the pull and the landing are three different sounds.
2. **A wall to run along** (3 and 13, and the mixes that have a chasm): where rock stands beside the void between two pieces of floor, or a slab of it is set there by hand: he runs at it along its line and is over, body leaning out, a blow on the way for who stands beside, off it with a kick. A short way, or a way to an islet with something on it. Never the only way.
3. **Bars over the void** (13, one place; a room by hand may ask for it): three in a row; he leaps, swings, flies to the next; let go over a pack and it is a plunge.
All three heroes, each its own way (Codex is carried on its line like a kite; Dan's own claw is the hook). A show's autopilot does each when it is staged. Not in rounds and versus (hooks of friends only). A shared world: the line and who hangs on it are seen by all (foeTold, netFile; `hub-sim --purity` clean).

### B6. Emberhold, inside and by hand

Worktree ~/dev/my-3d2dge-b6, branch claude/hands-town, cut from the whole first wave (the town's life is in it: 56b-town-life.js: read its header whole). Reports: maps/ed-town.md (2, 4, 6.9, 6.10, 8, 9.6, 9.11, 9.12), gaps-life.md. A house one walks into: `INSIDE` in 57-quarter.js.
Another session is taking the Notice Board out of the square, "To check" out of the Workshop and the Mocap Lab out of everything, and redoes the title, the menus, Settings and the character screen: 57-quarter.js, 60-ui-core.js's windows, 62, 63 and 64 are its files. Yours is a part of its own (`57b-tavern.js`, prefix TVN_, its lines beside it) and small hooks in 56-town.js.

What it is for: the town is where he is somebody. Every one of these must be worth doing the fifth time, take no longer than he wants, and stand in nobody's way who only runs from the stone to the smith and back.

1. **The tavern lets him in.** Its door is drawn open and lit already. Inside: a hearth, a bar, a keeper at work behind it (a new person: name, look, a manner), one who leans, two who eat, the cat, Finch by night on a table's edge. People in it use the place as the square's do.
   - *He takes a stool and eats*: one of three meals, for gold: a boon for the next depth (an altar's twin, 54b-altars.js, with no price but the coin; the numbers are knobs). It is seen on him as he goes down (a warm breath, a full flask).
   - *The room talks while he eats, and the talk is true*: the next depth's name, its element, its boss, what is shut there and how it opens (recipe(depth, visits + 1), measured right ten times in ten), in the voices of the people there. Never a wall of text: a line at a time over a head.
   - *He buys the room a drink* (a word on the wheel, or the bar): everybody up, mugs high (E.gesture toast, E.together clink), one long cheer.
   - *Up on the table*: he dances there, and the room stamps along (TWL's dance is the model).
   - *An arm on the table*: one who has never been beaten sits with his sleeve rolled up. A stake in gold; two hands locked, elbows on the wood (section 31's tide between two is the engine's half of it; the picture is new: look at it from both views); presses against his weight, a shove when he breathes in, mugs jumping, the room round them. He can be beaten by whoever watches him, not by whoever hammers a key. Won: the stake, and his line on the wall. Two players may sit down at it against each other.
2. **Trophies.** What a boss leaves the first time it falls (a crown, an egg sac, a tooth, a horn: one for each planned boss, in its own shape: `36-bosses.js` parts; bosses held and ridden are being built beside you on claude/hands-bosses: take the fall's event, touch none of its files) he has over his head as he steps out of the stone, and the homecoming (56b, 6) is for it. He carries it into the tavern and hangs it up himself: a wall that fills, each with its place empty and named before. Whoever comes in later sees what has been done. Saved; older saves have theirs hung already.
3. **Strike the iron.** At Harrow's, after the panel's Temper: the hammer is his if he takes it (use held by the anvil; walk on and Harrow does it, as now). Three blows on glowing steel, each best as it glows whitest; the steel is drawn longer by each; Harrow holds the tongs and says what he thinks of each by his face and hands. What a good blow gives is one knob, small. His hands know it after: the third time is quicker than the panel.
4. **A straw man in the forge yard**: takes any skill, sways, sheds straw, loses its head (Pip runs after it and puts it back), shows its numbers. Worn powers work on it.
Codex and Dan have no seat: give their bodies one (a book settles on a stool; Dan squats on it), it is wanted for all of this.
Two players at once, a shared world (the square is shared: what of this is seen by a friend who stands there?), ?moves=off (the door is only drawn), a phone, a pad.

### B4c. What is heavy, in the depths

Worktree ~/dev/my-3d2dge-b4c, branch claude/hands-weights, part `48e-heavy.js` (prefix HVY_). Cut when the bosses (B1b) and the rooms (B3b) are in: read 35a-boss-rides.js, 35b-giants.js, 48c-room-book.js, 48d-gates.js (their headers) first, and the engine's section 34 ("Heavy things": topple, haul, bear, hold shut, walk round, roll) and what the yard's works makes of it (93-playground.js). Old spec: B4-depths.md, "B4c". Reports: maps/ed-levels.md (12), gaps-action.md (gap 21, 16, 17), ed-foes.md (openings 3, 9).
1. **A pillar is bait** (3, 10, any depth with a Brute or a boss that charges): a cracked one stands where big things run. What runs into it brings it down along its own way: on itself, on its pack, or across a gap, where it lies as a bridge. By hand: he sets his shoulder to it and rocks it past its balance (held; whoever is near comes for him meanwhile), down it goes the way he pushed.
2. **The Brood Mother's thread** (10): she waits high in the dark until she is woken. Before that, use held at the thread's end: hand over hand he hauls her down, and she lands on her back at his feet before she is ready (spent, as B1b has it: the first ride is his). Let go too soon and she is up again and awake.
3. **The gears** (9, whose floor is three great gears since #546): a bar in the hub, he leans on it and walks: the gear turns with everybody on it, faster or back the way it came; run at the end it flings them. The middle gear had no axle for a bar: give it one where nothing stands on it.
4. **A table thrown over** (the barracks, the throne room, a camp): on its side it stops bones and bolts for as long as it lasts, and a blow sends it sliding into them.
5. **A door held shut** while a fuse burns or a friend winds: his back to it, it jumps under every blow from the other side; let go and they fall in over one another. Where a room by hand has a door that shuts.
Each loads before it moves: he leans, his feet slip, then it goes. All three heroes. The bots finish every level without any of it.

### A10g. The lost delvers, and friends

Worktree ~/dev/my-3d2dge-a10g, branch claude/hands-friends-game, cut when the rooms (B3b: a cell, a cage over the void, BUS 'freed') and the town by hand (B6) are in. The engine's part (section 36, "Friends") and the yard's (93-playground.js: the wounded man carried home, the lost child led by the hand, the leg up, the villager greeted: tools/stations/) are on main. Reports: maps/gaps-life.md (gaps 10, 13, 17, 18, 25), gaps-action.md (gaps 15, 26, 32), gaps-reactions.md (11, 16, 28, 29), ed-town.md (6.10, 7), ed-hero.md (7.3).

**Eight people went down before him.** They have names, and Emberhold asks after them before he finds the first. One is in some depths (never the first; the first of all by the third or the fourth), each somewhere that is a scene of its own: behind bars, in a cage over the void, under a beam he must bear while they crawl out, asleep in silk, at a lip by the fingers, frozen in ice, hidden among a camp's sleepers, on a throne's steps in chains.
- *He frees them, and they are glad*: a hug, a hand up off the floor; then they cannot walk far. **Over his shoulder to the stone**: slower, one arm to fight by, no roll; the packs go for them, and they beat with their fists on whoever comes too near behind him. Set down they cower behind a pillar, throw what lies about, or fight a little; one of them holds a door. A child is led by the hand, and runs when he runs.
- *It is his choice every time*: the hoard room or the waystone, a fight or a way round. Lose the fight and they are carried off, not killed: they are somewhere deeper another day.
- **Whoever comes home stays for good** (a saved field): has a place in the square or the tavern, a line for each time he comes up, somebody who is glad of them, and something to give that he feels in the next depth: the cook a fourth meal, the map maker the hoards on his map, the archer a bolt from behind at the start of a fight, the mason a bridge that holds, a child for Pip to run with... each small, each a knob, none needed.
- The eighth is the one nobody asks after.
**A fallen friend** (two or more on one screen, or a shared world) crawls towards who comes, and is pulled up by the hand (60 % of the time it took); after a boss two side by side and one press: a high five; a friend lifted and thrown is in already.
Not in rounds, races and versus. The show's autopilot can bring one home. Older saves: all eight are down there.

### B8. New verbs in a build

Worktree ~/dev/my-3d2dge-b8, branch claude/hands-builds. After A2, A3, A6 and B1 are on main. Files: 28-progression.js, 40-loot-core.js, 41-loot.js, 15-stats.js, their lines, TUNING.md. In the endless game a move becomes a build: today the triggers of composed powers hold no finish, throw, parry, dodge-over or opened lid (40-loot-core.js 766 to 789).
1. Triggers for the BUS's hands events (finished, hurled, crashed, parried, vaulted, opened, mounted) in the composed powers, with effects that suit them.
2. Six or so named powers and two uniques that are about a verb: a hurled foe bursts where it lands; a finisher at a wall gives the roll back; a parry throws the blow's element back; the first blow off a vault or a wall kick cannot miss and staggers all it meets; what is thrown comes back to the hand; a rider's grip never tires while the boss bleeds...
3. One keystone and three notables in the constellation for a hero who fights with his hands (Might), one who never touches the ground (Grace), one who lets the depth do the killing (Fortune).
4. Harrow and the Mystic can put them on; the panel says them plainly.
The seeded heroes (versus, 52in1's round, the clips, the moments) stay what they are: new triggers and powers are kept out of seeded kits (m2/hero/newskill.mjs as a case).

### B10. The show (last)

Worktree ~/dev/my-3d2dge-b10, branch claude/hands-show. Files: 91-reel.js, 92-gallery.js, 91-attract.js, 93-autopilot.js, tools/ed-reel-test.mjs, ed-attract-test.mjs, package.mjs's covers. What a visitor of 52in1 sees first can hold none of it as the rules stand (staged scenes leave out what changes a level's making).
1. New clips appended (the old takes keep their numbers), each a botStep that does it well: a throw into the pack and off the edge; three finishers by their places; the King climbed; the Wyrm's neck; the light carried through the Maw; a hoard opened, and the one that bites; a bridge brought down with a pack on it; the cart through the mines; the ring where the doors shut. A scene's spec may ask by name for what is otherwise off when staged.
2. One or two moments for 52in1's round (a throw, a ride), measured as the others are (TUNING.md).
3. The Gallery: every finisher, hold, ride, fall and ailment in its reels, for the three heroes: the one place to look at the animations that are Emberdeep's alone.
4. The covers chosen again.
