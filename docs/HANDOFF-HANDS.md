# Handoff: hands

> **Status (2026-12-30, UTC)** — Step 8 of 9, the show, is in #571. After the green merge and the built files, continue with **step 9, the six critics and the remaining finds**. The second 52in1 milestone is live through michaelcrosato/52in1#54. The plan is open.
> Read `CLAUDE.md`, this handoff and [the builder notes](hands/builder.md) in full before working. Check the newest Tests run on main. A failure there comes first.

## The goal, in the owner's words

The prompt this work was started with (2026-12-22, set as the session's goal):

> So we now should look to 1) make sure there are no additional animations needed for the playground, if there are implement them
> 2) determine when which animations can be added to emberdeep and implement them, make the additions to the gameplay feel meaningful and cool, we can add depth the gameplay mechanics, add new level designs, mechanics, nothing off the table, including animations that are specific to emberdeep (that may not have a place in the playgrounds scope)

And its end (2026-12-23): "lets start winding what we have going on down now, make a handoff-whatever.md, so we can pick this up later [...] retain the original prompt [...] in the handoff, your goal will be consider cleared when you commit, push and merge."

## Where it stands

**The first half of the goal is done** (#560). Each of the engine's 429 actions, reactions, moves, fixtures and things has a place in the yard, or a reason why not, and `tools/yard-names-test.mjs` holds the two to each other. With the farm's beasts and tools, the works and the
green and the Spring Court the yard has 131 stations that show one.

**Of the second half** the whole first wave is out (0.186.0): foes that fall and die by what struck them, 24 finishers, the lift and the throw, a dodge and a blade that answer the room, trunks that open (and one that bites), bridges that fall, ore carts, chains and cages, the light
carried, the blade driven into a rune, the sluice, every ailment seen on the body that has it, seven depths with a shape of their own, the first two laid out by hand with the first art and a giant to ride, a town that is glad of him, a wheel of feelings, a hound, wolves, a boar, a pack's banner.

**Since the first wave** the bosses and their rides, rooms and gates, sleeping packs, beasts by hand and three arts with the Bulwark's shield (#561) have each had a new independent review in all three views with the three heroes. See Progress for the repairs.
The Spring Court (#563) has handsprings, a handstand, a pike and a layout in the playground. Its jump and vault variations remain choices for builders. Emberdeep keeps its own roll and traversal rules.

**What it costs** (`tools/bench.mjs`, this against 0.186.0, one run on a desktop, 2026-12-24): the middle frame in the town 3.2 to 3.4 ms, depth 1 3.9 to 4.6, depth 5 the same, depths 9 and 14 5.3 to 5.6 and 5.0 to 5.6, the Proving Grounds and a crowd of 150 the same. The longest frame on the way
into a depth grew most in depth 8 (86 to 157 ms) and 12 (93 to 126): the placers of the rooms and of the packs at rest are where to look. The title is there some 40 ms later.

**What six critics found** in the first wave: all ten that had to be mended before a release are, and 18 more. The eleven still open and a later finding about close views of a giant are in [`docs/hands/open-finds.md`](hands/open-finds.md).

### Next, in this order

9. **The six critics and the remaining finds.**

An open find goes best with whatever of these touches the same part. Two packages that share no file can be built side by side: one at a time on a foe's body, one on the hero's, a few on the levels, the yard and the town. When all of it is done, `docs/hands/` goes, this file says so in its status, and the second half is done. The owner requested updates to the existing 52in1 wall and Lab entry at milestones and completion. There is no release or version bump.

### Continuing after #571

- Fetch all branches. Use the latest green main for the last review. Keep the eleven remaining original finds and the later close-up check in [the critics' list](hands/open-finds.md) until each has been verified.
- Include the cloud run of the Playground plates in the engine-room review. In `tools/stations/ailments.mjs`, 42 pages opened together exceeded Chromium’s navigation limit both on unchanged main and on #570. Holding three contexts at once let all 213 visits pass the full suite. Keep every assertion and timeout. A visit that throws must report its own failure.
- The wall and Lab have had both interim updates. Check the latest live catalogue against the pins before the final hand-in. On 29 December, during the second hand-in, 52in1 added its optional Saves v1 notice. Its updated checker accepted this package. Leave account sync to the owner.
- An older branch, `claude/beautiful-heisenberg-i2lsbg`, preserved useful work that was missing from the earlier main. The first reviews and books have already been reconciled. For step 9 inspect `b14eb2df`, `51afe72e`, `f41f91df` and `40835416` on that history.
  They contain earlier attempts at the remaining finds. Reproduce each on current main, port only what still holds and keep newer work. Leave the old branch alone. Never merge its older handoff or generated files.
- Each numbered step has one pull request. The owner requires a builder, a separate reviewer who looks at the pictures before the code and plays, and a separate mender. The coordinator also inspects the three heroes in iso, top-down and side.
  After the final push check the Codex bot's issue comments, reviews and inline threads. Request `@codex review` if the final head has no review. Resolve findings with tests, wait for the exact head's green `tests` job, squash and refresh main. Keep this file true on every merge.
- The bot's **Built files** commit follows the squash. Fetch again before making the next branch or a package. For the final proof, if that latest main commit has no Tests run, dispatch `gh workflow run tests.yml --ref main` and wait for all shares and `tests` on that SHA.
- The owner explicitly asked for the **existing 52in1 wall and Lab entry** to be refreshed at the pause, after step 6 and when finished. These are same-version updates. At resume, check both `data/games.json` and `data/lab.json` on 52in1 for `my-3d2dge`. The first milestone followed #566 in michaelcrosato/52in1#53. The second followed #569 in #54 there.
  Build a clean checkout at the matching main tip, run `node tools/package.mjs --check --out check-output/hand-in`, then follow Part M of `git show c90d6af:docs/HANDOFF-52IN1.md` and the current hosting repository's replacement procedure.
  Use a separate branch and pull request in `michaelcrosato/52in1`. Preserve the listing, first date and existing language tables. Update its caption and patch note, scan the wall and Lab, check the site and verify the deployed bytes and three covers. No release or version bump.
  The original wall date matters to the challenge draw. Use 52in1’s `pickChallenges` on the deployed entry for both lists. Check that it deals the sprint, throw and climb together and that it still plays the older eleven singly.
  No generated files belong in an engine pull request. Never push to main in either repository. If a merge is refused, keep the pull request green, note why and work on from that branch.
- At the end, six independent critics play the whole game as a newcomer, a veteran, a pair, by touch, by eye and from the engine room. Mend all must-fixes and all still-valid open finds. Put owner-only questions in [the owner's list](HANDOFF-OWNER.md). Preserve decisions and reasons in the design notes.
  Only then delete `docs/hands/`, remove its links and mark this plan done. The final reply needs fresh `gh api` proof for steps 1–9, Tests on the latest main SHA, a clean main build, `node tools/quick-check.mjs`, `node tools/yard-names-test.mjs`, no open task PRs, the handoff status and the player-facing outcome.

### How to go on, in a cloud session

- **The machine.** `.claude/hooks/session-start.sh` has run `npm ci` and set `CHROMIUM_PATH` to the image's own browser. Prove it once: `node tools/build.mjs && node tools/check.mjs examples/emberdeep.html`. (Playwright's own download may lie outside the network's list.) A command is cut off
  after two minutes unless it asks for more, ten at the most: longer ones run in the background, their log read once they have ended.
- **GitHub, by `gh api`.** There `gh pr` and `gh issue` may be refused; these are not (`R=repos/michaelcrosato/my-3d2dge`):
  - open one: `gh api $R/pulls -f title="..." -f head=claude/<name> -f base=main -F body=@body.md --jq .number`
  - its checks, till the job `tests` has ended: `gh api "$R/commits/$(git rev-parse HEAD)/check-runs?per_page=50" --jq '.check_runs[] | "\(.status) \(.conclusion) \(.id) \(.name)"'`; what a share says: `gh api $R/actions/jobs/<id>/logs | grep -E "FAIL"`
  - what Codex wrote, some minutes after it was opened: `gh api $R/pulls/<n>/comments --jq '.[] | "\(.path):\(.line) \(.body)"'` (nearly always right: check it, mend it, give it a test)
  - merge: `gh api -X PUT $R/pulls/<n>/merge -f merge_method=squash -f sha=$(git rev-parse HEAD) -f commit_title="... (#<n>)"`
- **Branches** are `claude/<name>`, cut from today's main, one a package. A pull request that waits while main moves merges main in (`CLAUDE.md`, A conflict with main). GitHub deletes a merged one by itself; one that was given up may not let itself be deleted from there: name it in the last report, for the owner.
- **Push after every step.** A cloud machine that stands idle can be taken away, and what was not pushed with it.
- **How a package was built, and what paid off every time:** one agent builds, a second that owes it nothing reviews (pictures first), a third mends; whoever runs it looks at the pictures themself, runs the suites that hold it, and opens the request.

## What was found

Nine readers went over the engine, the playground and Emberdeep on 2026-12-22, each on a part of its own: four looked for what the hero cannot do (one name by name against
the engine, one by 110 action games, one by 19 everyday ones, one by what is done to a body), five for how Emberdeep is made and tested and where a move would matter in play. They
drew some 200 trial pictures and tried what they proposed on a running page. Then three critics read the plan: a player, an engineer, and one who looked for what was missing. All
twelve reports are in [`docs/hands/maps/`](hands/maps/) (550 KB, their line numbers those of 2026-12-22): search them for what a package touches, never read them whole. What a builder needs
of them is said here and in each package's pull request.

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
- **What was half-built, the yard** (#560). Y78, the farm's seventeen beasts and nine tools and the works; A12y, the green and the closing check (`tools/yard-names-test.mjs`: every name of the engine's lists has a place).
  Decided: one button for a beast and the same again for more; nobody is hurt; each game on the green is one button and the stick, the day's bests are not saved; a stroke has one pose for Codex and Dan, the hound's; the corner that three views leave on the playground's sheet is dark, and the word of a move stands in it (three viewports in a grid: section 10j). Left out: tools for Codex and Dan.
- **What was half-built, the game** (#561). B1b, B3b, B5b, B9 and what there was of A6g, joined, so that each is tested beside the others; what came out as they met is told in the pull request.
  Decided: a boss at a wall or at a phase's end is spent before anything else comes of it; a pack that has planted its banner is not laid to rest; a giant's body and a small spider's have one set of words; three arts without a book are told of to nobody; a knob named twice stops the page.
- **The five reviews** (#564). Five reviewers played the current game before they read its code, then checked a separate build of the candidate repairs (the source branch ended at `e40094fe`). Each found cases the earlier reviews missed. All three heroes were filmed in isometric, top-down and side views.
  - Bosses. Keep the last blow and rider together through a change of phase, hero or connection. A second blow on the same step cannot skip an awake boss's opening. Track the arc across the picture on the way up, over the back and down to the finishing blow. Even a flat leap can disappear behind the boss bar.
    Vault over a low back so that the rider never hangs below the floor. The two balance questions in HANDOFF-OWNER.md stand.
  - Rooms. A sealed door counts the bodies thrown by its own launch rune, even where they land outside the room. A webbed door in depth 10 has a source of fire for everybody. A gate is held for both players and the captive's rescue can be tried again after an interruption.
  - At rest. A sleeping pack should wake to a player or a danger in play, never to where a placer puts it. A quiet haul stays quiet and a working bell keeps its body. If somebody gets back up after a knockdown, the chance for an ambush bonus has passed.
  - Beasts. A slain beast can slip off a wall and the bloater's warning follows it on every screen. Its last burst has to finish even if the picture of the body goes away. Its warning comes back with it on returning from town, whether it was killed or had just begun to swell.
  - Arts. The Bash and Batter must reach their marks, the guard must give the next press back to the blade, and a shield must come to rest even in a narrow corridor. The three books still wait for their places.
  - Testing. A single group of playground cases had taken 44 minutes. Group the growing hands, moves and station suites by their measured time. Every file still runs and a new one gets a place automatically.
- **A6g, the books of the arts** (#565). A book now teaches its use where the player finds it. A light leads to Ember Guard across the chasm in depth 3, with a javelin to send back. Batter lies where the Cinder King falls in depth 5. One coal for each reader gives the swing a target even after the room is clear. Shield Ride waits beyond a straight run of ice in depth 6, with a line of foes for the return trip.
  A waystone route never needs an art. An unread book can turn up on a return visit further down, or beyond depth 15. The Skills panel gives directions without a purchase or a hover. A full set of skills stays in place. A guest sees the key for the new art on their own plate. A late arrival who finds a chest where the book should be learns when to return.
  With no free slot, the next direct opening of Skills selects the new art for that player. Reaching Shield Ride used to take Codex 25 presses on a controller. Tapping a particular slot still chooses that slot. The sentry across the chasm holds its post for one real throw. A missed angle must never call a second sentry on top of it.
  A companion leaves those keepers on watch until they are roused, so the first fight and the decision to go for a book are the player's.
  The placement table leaves depth 10 for the hook. The level print changes only where books and their rooms are placed, apart from the placer's empty rows. The third visit to depth 3 keeps all four sides in the ledge tests.
- **A9g, the hook and the ways over a chasm** (#566). The Brood Mother's thread lies by her chest in depth 10. A ring in reach of the reader gives the first cast a target. A tap brings a light foe to the hero's boots. Hold through the tug and it bowls over the pack before flying where the player lets go. Twin Barbs knocks two together and Leash tows one. Shields, kegs, pots, skulls and crystal heads can all come loose. A heavy foe draws the hero across instead, straight onto the back of a spent giant. Dan casts a claw and Codex rides like a kite.
  A wall run in depths 3 and 13 and later chasms can end in a kick. Three bars over the void in depth 13 give a plunge into the pack. The old paths remain. A player can refuse an ally's line and the only hook in a round is the rescue of a friend hanging from a ledge. There is no hook in versus. A closed grate stops the line even if it falls during the pull.
  For the owner's first 52in1 milestone the game took 52in1’s 1.5.0 round client. The shared world fits one update in 1,100 bytes and an old packet cannot offer the same kick twice.

- **B6, Emberhold inside and by hand** (#567). Walk into the Last Coal. Pick a stool for the meal, stay for a line at a time about the next descent, buy the room a round or dance on the table. Mira reads the same visit as the stone. A seat is free until the first bite. A meal waits through the portal for a fresh depth and belongs to its buyer.
  - At Varr’s table the chance to push is in his breath. A hasty press spends the chance. A second player may sit down before any money changes hands. Their grip turns around the line between planted elbows, and a clean win over Varr goes on the wall.
  - Each hero brings home a crown, an egg, a tooth and, from beyond the planned depths, a horn. Set one in place with both hands. Older deeds hang already. The first lift takes the place of the automatic victory gesture, and a step aside leaves even Dan’s horns clear of the peg.
  - Temper still works at the counter. Take the hammer for three blows on white steel, or walk on. After two pieces the weapon can go straight on the anvil. Harrow holds it with the tongs. Try the result on the straw man. Pip runs after its head and jumps to put it back. No kills, treasure or experience from practice.
  - The independent playthrough caught a missed second press at Varr’s table, mastery and lingering damage absent from the straw man’s total, and a warning lost across a split. Keep a fresh press while the players sit down, count damage after modifiers, and bring an offscreen speaker’s line to the listener’s edge clear of the map.
  - Dan draws his free arm in as he lifts his cup. The meal and the seat have separate poses, so that a hand released by one is still the other’s. Each body can brace for a shove before the elbows settle.
  - Every local seat shares the room and yard. The online rounds have no way home. With the moves off the tavern stays closed and the smith keeps the hammer. The checks and films are `tavern`, `arm`, `trophies` and `forge`. The knobs are in the Tavern and Economy groups.

- **B4c, what is heavy** (#568). Take two heaves at a cracked pillar or get a Brute to charge it. Its shadow shows where it will fall. Lure a pack under it, or make a crossing if the far bank is near enough. It can land on the one who pushed it.
  - In the Brood Mother’s nest, pull down the loose end before she wakes. Both hands bring her down spent, ready to ride. Let go or send a friend in first and she takes back the slack and drops as before.
  - Work a bar on any of the three gears in depth 9. Gold turns the train faster, blue takes it back the other way. Run the last steps to throw off the foes on that wheel. A friend stays on. Only one player drives the train at a time.
  - Turn a table onto its edge. A bone or bolt that actually meets the boards stops there. Before the last hit breaks it, strike it to send it through the pack. At the barracks, brace the doors against the rush for as long as the fuse burns, or let the pack fall over itself.
  - One Brute in a pack now staggers at half life, even if the hit caught it on the floor. Give it time to recover and it reaches for you. The number falls clear of the climb key. An extra press no longer ends the ride at once. On a phone the lifting tip names Execute and the climb tip leaves out the key.
  - The review found that a third player could duck under the iron while the oak was held. Leave the lever free, but keep the two holds apart. Count a shot anywhere on the upturned boards, including the ends.
  - A queued attack gives way to a press at the silk. When he pulls her down, the bar alone gives her name on every screen. A second title covered the climb. In profile, the floor shows teeth moving with the wheel. Give each side of a split its own clear sight of the grips.
  - Keep a foot planted while the other finds its next spot. Dan brings his hocks under him at the table and curls his tail along the planks when he turns his back to the door. Codex catches the same rising lip in the gauntlets.
  - The camera checks caught a lost dismount by the Silk Hook. Count its cast as part of the climb. The extra press still does nothing on the way up and the first deliberate leap works on arrival.
  - The films and checks are `weights`, `gears`, `timber` and `holds`. The opening keeps its own giant. No crossing, gear, door or ride is needed for the way to the stone. The old settings stand. Turn off the moves for the old doors and gears.

- **A10g, the lost delvers and friends** (#569). Wind Ketta out of the void, hold a beam for Penn, chip Gant free, lift Sere’s gate, untie Kitt quietly or wake the camp, tear the silk from Tovi, pull Vey up the ledge and break Tarn’s chains. The people in town ask after seven. The bell founder is the one nobody mentions.
  - Take a hand, hoist a shoulder, or run with the child. Fight with the free arm. Set them down and they take cover, defend themselves or hold an oak door. The pack can take them too. Catch the thief before it gets away, or look for them lower down.
  - Keep the room's old prize. Give the next press to the person just freed. A mark waits on the map. A portal can leave them waiting, and only the waking stone counts. A show can do it by itself without changing a save.
  - Give each a job and somebody who missed them. A fourth supper, crosses on the map, a bridge that holds, a covering shot, a trimmed fuse, a head start, a belt light and a last warning bell. The book is the hero’s own. The rescue counts for everyone who went along.
  - A fallen friend crawls to someone in sight. Take their hand for a pull in 60% of the old time. A friend within reach comes before a kneeling foe unless you aim at that foe. A tap together after a boss gives a high five. Both moves work on one screen, on separate halves and in a shared world. The original raise remains with moves off.
  - The review caught a rescue lost to the waystone during the last lift, a second press that could take a foe when two friends had just let go and an unintended shot that could light powder behind the hero. Finish the lift first, keep the same hands within reach for the retry and give Sere only the shot she can make without breaking anything.
  - At close zoom lean towards the high cage as the handle turns. Keep the call clear of the map and the roll tip. Leave room round the hands while the prize flies up. When a blow knocks somebody down, let their passenger unfold on the way to the ground. At Ketta's stool turn on one heel, then let the other take the weight.
  - The browser check still expected a pull to take a second and a half. Check the original time on the original raise and nine tenths on the new one, both with the same life restored.
  - 52in1 published a new round client on 28 December. For this hand-in take its 1.6.0 file whole. If the host never answers, full screen works again. A premature finish or a second result now warns in the harness. The protocol stays at 1 and the build stays at 0.186.0.
  - See `rescue`, `delvers`, `friends` and `keepsakes` in `tools/films/` and the checks beside them in `tools/hands/`. The first two depths, the competitive games, the old settings and the distant routes through each depth stay as they were.

  - **Second hand-in.** From the built files `518814e8` after #569. The same wall and Lab entry and all three covers were verified on the deployed `ee52279d` (michaelcrosato/52in1#54). The original date, the nine existing language tables and 0.186.0 stayed. The separate large-image archive still needs the owner’s Cloudflare access.

- **B8, powers and the constellation** (#570). Build around a throw, a guard, a leap, a finish, a ride or a piece of the room. The seven new triggers can pair with every effect on a deep legendary. Six named powers and two uniques give familiar moves another use.
  - The Ferryman’s Gloves let the same body come back into the hands for a second throw. Hold to choose a new direction. The gloves can also catch a shield. A deliberate skill takes priority over the catch, even on a phone. The Last Tether holds a rider’s grip while the boss bleeds.
  - Red Hand, Stormwing and Gilt Edge head three optional roads. Their nine notables can work with gear or with another player. The original 199 stars, the deep rings and the automatic spend keep their places.
  - Harrow can bind the first fitting hands essence on a worn rare where salvage was disabled. Seren offers every choice. Ranks are visible, the long list scrolls, and a finger can preview a power without committing or paying through the note.
  - The review caught an empty throw trigger on objects, two hands that turned away from a catch in profile, a phone that attacked before the catch, and names over a lid. Count each release once, pose the pair together, leave room for the catch and let the kick read before the words.
  - Let a returned Eye roll from the second throw. A quiet lift stays quiet, even with a weapon from a lid. A delayed spell earns Wingshear on release. A chain of accidents through kegs or rolling Eyes cannot pay for itself. On a full constellation page, the existing page keys and shoulders can reach the last total.
  - Codex caught a second skater paying out when the first was moved by gear. Carry the cause through every collision. It also caught the rider’s local grip consulting the host’s check for damage. The rider can use the time left on the wound. The host still owns the damage. No amulet enters a round.
  - All 25 previous scenes, the versus kits and a two-seat round kept their starts in independent play. A comparison with #569 also covered the next draw. In a two-seat check all 420 combinations fired for the right wearer.
  - Read the reasons in `src/emberdeep/DESIGN.md`, **Hands: paths and powers**. See `hand-powers`, `stars` and `return` in `tools/films/`. Tests compare the ordinary and fixed pools, the very next draw, which hero has the power, the two shopkeepers and saves.

- **B10, the show** (#571), from the built files `28fa797b` after #570. The first 14 takes keep their numbers. Ten follow them, using the heroes’ own buttons. A clip names the placers it needs. Nothing on its path can be skipped by the ordinary pilot's hop.
  - Counter the first swing, carry the husk out and throw it through the rank and over the edge. At the Aqueduct take a wall finish, two heads and a fall into the water. Climb the King and the Wyrm and ride each one down.
  - Carry light through the Maw. Open a hoard and then a cursed one. Let a lid bite, get up swinging and fight it. Cut a loaded bridge, take a full circuit through the mine and strike a gong that closes the door behind the hero until three waves are beaten.
  - Try the throw and the climb in a round. For a third, the ice crossing in 15 seconds. It has exactly the original start. The previous eleven challenges are longer and dealt singly. Without a third short one the hub would deal neither new one.
  - In the Gallery, Moves now gives each finisher its partner and its place. See both halves of a rescue, a grip, a break and a ride. Poses plays a fall to its landing and an ailment to its release. Keep the same reels, views and controls and put the saved hero and settings back.
  - The review caught the demo teaching four finishes to someone still on the title, a key above a defeated pack after the result and the countdown over the King's face. Count only the player's own lessons. Withdraw Execute and Leap on the result frame. On a wide screen count to the right of the crown.
  - All 25 previous starts, including their numbers, equipment, scenery and clocks, matched #570. Each quick round cleared at twelve seeds. Leaving the hero alone failed at every seed. See the measured runs of all ten new clips in `src/emberdeep/TUNING.md`.
  - The wall frames follow the Wanderer extending the sword, Dan letting go just before the pack, and the book opening over the Wyrm. The dated listing can draw all three quick challenges. Keep its first date.
  - Read the staging decisions under **Scenes and the attract mode** in `src/emberdeep/DESIGN.md`. The checks are `ed-reel-test`, `ed-attract-test`, `show-depths`, the `show-` and `gallery-` files in `tools/hands/`, and `catalogue-test`. With moves off the previous loop, moments and Gallery entries remain.

## Package specifications

As they would have been given to a builder. `maps/` is [`docs/hands/maps/`](hands/maps/); a prefix such as `TVN_` marks a part's private names.

### B6. Emberhold, inside and by hand

Branch `claude/hands-town`. The town's life is `56b-town-life.js`: read its header whole. Reports: docs/hands/maps/ed-town.md (2, 4, 6.9, 6.10, 8, 9.6, 9.11, 9.12), gaps-life.md. A house one walks into: `INSIDE` in 57-quarter.js.
The Notice Board is out of the square, "To check" out of the Workshop and the Mocap Lab out of everything, and the title, the menus, Settings and the character select are new (#558). Yours is a part of its own (`57b-tavern.js`, prefix TVN_, its lines beside it) and small hooks in 56-town.js.

What it is for: the town is where he is somebody. Every one of these must be worth doing the fifth time, take no longer than he wants, and stand in nobody's way who only runs from the stone to the smith and back.

1. **The tavern lets him in.** Its door is drawn open and lit already. Inside: a hearth, a bar, a keeper at work behind it (a new person: name, look, a manner), one who leans, two who eat, the cat, Finch by night on a table's edge. People in it use the place as the square's do.
   - *He takes a stool and eats*: one of three meals, for gold: a boon for the next depth (an altar's twin, 54b-altars.js, with no price but the coin; the numbers are knobs). It is seen on him as he goes down (a warm breath, a full flask).
   - *The room talks while he eats, and the talk is true*: the next depth's name, its element, its boss, what is shut there and how it opens (recipe(depth, visits + 1), measured right ten times in ten), in the voices of the people there. Never a wall of text: a line at a time over a head.
   - *He buys the room a drink* (a word on the wheel, or the bar): everybody up, mugs high (E.gesture toast, E.together clink), one long cheer.
   - *Up on the table*: he dances there, and the room stamps along (TWL's dance is the model).
   - *An arm on the table*: one who has never been beaten sits with his sleeve rolled up. A stake in gold; two hands locked, elbows on the wood (section 31's tide between two is the engine's half of it; the picture is new: look at it from both views); presses against his weight, a shove when he breathes in, mugs jumping, the room round them. He can be beaten by whoever watches him, not by whoever hammers a key. Won: the stake, and his line on the wall. Two players may sit down at it against each other.
2. **Trophies.** What a boss leaves the first time it falls (a crown, an egg sac, a tooth, a horn: one for each planned boss, in its own shape: `36-bosses.js` parts; bosses are held, ridden and brought down in 35a-boss-rides.js and 35b-giants.js: take the fall's event) he has over his head as he steps out of the stone, and the homecoming (56b, 6) is for it. He carries it into the tavern and hangs it up himself: a wall that fills, each with its place empty and named before. Whoever comes in later sees what has been done. Saved; older saves have theirs hung already.
3. **Strike the iron.** At Harrow's, after the panel's Temper: the hammer is his if he takes it (use held by the anvil; walk on and Harrow does it, as now). Three blows on glowing steel, each best as it glows whitest; the steel is drawn longer by each; Harrow holds the tongs and says what he thinks of each by his face and hands. What a good blow gives is one knob, small. His hands know it after: the third time is quicker than the panel.
4. **A straw man in the forge yard**: takes any skill, sways, sheds straw, loses its head (Pip runs after it and puts it back), shows its numbers. Worn powers work on it.
Codex and Dan have no seat: give their bodies one (a book settles on a stool; Dan squats on it), it is wanted for all of this.
Two players at once, a shared world (the square is shared: what of this is seen by a friend who stands there?), ?moves=off (the door is only drawn), a phone, a pad.

### B4c. What is heavy, in the depths

Branch `claude/hands-weights`, part `48e-heavy.js` (prefix HVY_). It stands on the bosses (B1b) and the rooms (B3b): read 35a-boss-rides.js, 35b-giants.js, 48c-room-book.js, 48d-gates.js (their headers) first, and the engine's section 34 ("Heavy things": topple, haul, bear, hold shut, walk round, roll) and what the yard's works makes of it (93-playground.js). Reports: docs/hands/maps/ed-levels.md (12), gaps-action.md (gap 21, 16, 17), ed-foes.md (openings 3, 9).
1. **A pillar is bait** (3, 10, any depth with a Brute or a boss that charges): a cracked one stands where big things run. What runs into it brings it down along its own way: on itself, on its pack, or across a gap, where it lies as a bridge. By hand: he sets his shoulder to it and rocks it past its balance (held; whoever is near comes for him meanwhile), down it goes the way he pushed.
2. **The Brood Mother's thread** (10): she waits high in the dark until she is woken. Before that, use held at the thread's end: hand over hand he hauls her down, and she lands on her back at his feet before she is ready (spent, as B1b has it: the first ride is his). Let go too soon and she is up again and awake.
3. **The gears** (9, whose floor is three great gears since #546): a bar in the hub, he leans on it and walks: the gear turns with everybody on it, faster or back the way it came; run at the end it flings them. The middle gear had no axle for a bar: give it one where nothing stands on it.
4. **A table thrown over** (the barracks, the throne room, a camp): on its side it stops bones and bolts for as long as it lasts, and a blow sends it sliding into them.
5. **A door held shut** while a fuse burns or a friend winds: his back to it, it jumps under every blow from the other side; let go and they fall in over one another. Where a room by hand has a door that shuts.
Each loads before it moves: he leans, his feet slip, then it goes. All three heroes. The bots finish every level without any of it.

### A10g. The lost delvers, and friends

Branch `claude/hands-friends-game`, after Emberhold inside (B6). The rooms have a cell and a cage over the void already, and tell of it (`48c-room-book.js`, `RMB_captive`; BUS `freed`). The engine's part (section 36, "Friends") and the yard's (93-playground.js: the wounded man carried home, the lost child led by the hand, the leg up, the villager greeted: tools/stations/) are on main. Reports: docs/hands/maps/gaps-life.md (gaps 10, 13, 17, 18, 25), gaps-action.md (gaps 15, 26, 32), gaps-reactions.md (11, 16, 28, 29), ed-town.md (6.10, 7), ed-hero.md (7.3).

**Eight people went down before him.** They have names, and Emberhold asks after them before he finds the first. One is in some depths (never the first; the first of all by the third or the fourth), each somewhere that is a scene of its own: behind bars, in a cage over the void, under a beam he must bear while they crawl out, asleep in silk, at a lip by the fingers, frozen in ice, hidden among a camp's sleepers, on a throne's steps in chains.
- *He frees them, and they are glad*: a hug, a hand up off the floor; then they cannot walk far. **Over his shoulder to the stone**: slower, one arm to fight by, no roll; the packs go for them, and they beat with their fists on whoever comes too near behind him. Set down they cower behind a pillar, throw what lies about, or fight a little; one of them holds a door. A child is led by the hand, and runs when he runs.
- *It is his choice every time*: the hoard room or the waystone, a fight or a way round. Lose the fight and they are carried off, not killed: they are somewhere deeper another day.
- **Whoever comes home stays for good** (a saved field): has a place in the square or the tavern, a line for each time he comes up, somebody who is glad of them, and something to give that he feels in the next depth: the cook a fourth meal, the map maker the hoards on his map, the archer a bolt from behind at the start of a fight, the mason a bridge that holds, a child for Pip to run with... each small, each a knob, none needed.
- The eighth is the one nobody asks after.
**A fallen friend** (two or more on one screen, or a shared world) crawls towards who comes, and is pulled up by the hand (60 % of the time it took); after a boss two side by side and one press: a high five; a friend lifted and thrown is in already.
Not in rounds, races and versus. The show's autopilot can bring one home. Older saves: all eight are down there.

### B8. New verbs in a build

Branch `claude/hands-builds`. What it speaks of (A2, A3, A6, B1) is on main. Files: 28-progression.js, 40-loot-core.js, 41-loot.js, 15-stats.js, their lines, TUNING.md. In the endless game a move becomes a build: today the triggers of composed powers hold no finish, throw, parry, dodge-over or opened lid (40-loot-core.js 766 to 789).
1. Triggers for the BUS's hands events (finished, hurled, crashed, parried, vaulted, opened, mounted) in the composed powers, with effects that suit them.
2. Six or so named powers and two uniques that are about a verb: a hurled foe bursts where it lands; a finisher at a wall gives the roll back; a parry throws the blow's element back; the first blow off a vault or a wall kick cannot miss and staggers all it meets; what is thrown comes back to the hand; a rider's grip never tires while the boss bleeds...
3. One keystone and three notables in the constellation for a hero who fights with his hands (Might), one who never touches the ground (Grace), one who lets the depth do the killing (Fortune).
4. Harrow and the Mystic can put them on; the panel says them plainly.
The seeded heroes (versus, 52in1's round, the clips, the moments) stay what they are: new triggers and powers are kept out of seeded kits.

### B10. The show (last)

Branch `claude/hands-show`. Files: 91-reel.js, 92-gallery.js, 91-attract.js, 93-autopilot.js, tools/ed-reel-test.mjs, ed-attract-test.mjs, package.mjs's covers. What a visitor of 52in1 sees first can hold none of it as the rules stand (staged scenes leave out what changes a level's making).
1. New clips appended (the old takes keep their numbers), each a botStep that does it well: a throw into the pack and off the edge; three finishers by their places; the King climbed; the Wyrm's neck; the light carried through the Maw; a hoard opened, and the one that bites; a bridge brought down with a pack on it; the cart through the mines; the ring where the doors shut. A scene's spec may ask by name for what is otherwise off when staged.
2. One or two moments for 52in1's round (a throw, a ride), measured as the others are (TUNING.md).
3. The Gallery: every finisher, hold, ride, fall and ailment in its reels, for the three heroes: the one place to look at the animations that are Emberdeep's alone.
4. The covers chosen again.
