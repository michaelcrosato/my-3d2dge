# What everyday, farm, survival, social, party, sports and vehicle games need that the hero cannot do

Read 2026-12-22 on `main` at `2721bfae` (clean, and left so). Paths are in ``: **E** = `engine/my-3d2dge.js`, **P** = `src/emberdeep/93-playground.js`; a number after either is a line. (11f) is a section of the engine; its header is its manual.

**How it was checked.** API.md and docs/HANDOFF-EVERYDAY.md whole; docs/HANDOFF-MOVES.md's head and rules, Part H, "Later", the bigger playground and the owner's open calls; the headers of sections 11, 11c, 11e, 11f, 11h, 11j, 11l to 11n, 11p, 16c, 17b, 17f, 17g, 17i, 17j, 17l to 17q, 19a, 19e, 19i, 19j, 19m to 19o, 19q, 19s to 19z, 21g and 24; every entry of `E.ACTIONS`, `E.GESTURES`, `E.FIXTURES`, `E.MOVES`, `E.REACTIONS` listed by loading the engine; the yard's stations, signs, wheel, street and range; the manuals of Emberdeep's parts for its hero, moves, elements, mechanics, themes, town and party; all 329 clips by name, the 2,548 raw takes searched by word. "Tried" means I made a body and stepped it.

**Every candidate was drawn.** 72 mocks, as real entries of `E.ACTIONS` on the engine's own figure in the Wanderer's colours, at size 1 (some 40 pixels tall with his outline), drawn by the real engine and looked at. "Reads" below is what the pictures show, not a guess. They are in `life/` (part 11 says which is which); the poses with their numbers are in `mocks.js` there, to start from.

---

## 1. What it comes to

1. **Moving about is complete, and so is a house; what lies between them is not.** He climbs, swims, glides and rides, and he can open, sit at, cook on, read and sleep in whatever a house holds. There is nothing for his hands to do on a farm, by a stable, on a stage, on a ball ground, on a river, in the snow, or with a friend.
2. Nineteen games, a minute each, listed motion by motion in part 6: 137 entries are there already, 153 are not (the same ones come back from game to game). What is missing comes down to 25 gaps.
3. **Most asked for: feelings with the whole body (13 of 19 games), pouring and scattering (11), an animal to touch (10), tools for the ground, carts and music (9 each).**
4. **One small thing opens two of the largest.** A gesture's table (11f) may name hands and a head and nothing else (E:7646), so no table can jump, kneel, step or turn. With hips, feet, a hop and a turn in it, dances and feelings are data. Pouring, music, a thing held high and a glass to the eye are data today: nobody has written them.
5. **The one celebration there is shows its opposite.** Pose `cheer` keeps his hands beside his head (25.0 to 27.3 up; the top of his head is at 27.7: E:5685). At this size that is a man in despair.
6. **Two bodies hardly ever do a thing together.** Of 82 actions, one moves two bodies: a takedown. A hug, a high five, a hand up, a dance, a leg up, somebody on his back or at his hand: none.
7. **Three candidates turned out to be there already**: a bicycle (a seat astride, his feet told as contacts), a bat's flat swing (an attack's data), sitting on bare ground (a seat half a unit high). I drew or stepped each.
8. **Some do not read at this size and should stay out**: a clap before the chest, a hand at the chin, a stamp, a call through two hands. A hug, a high five and a led hand read only when the two stand across the view.
9. Of the plans' "Later" list, six are due now (petting, a farm's tools, weather, carts, dances, the elements), rowing has been built since, and F1 should come in halves: the side view's `play` first.
10. **For Emberdeep the best of these change how a depth is played**, not only how he looks: the light carried in the Lightless Maw (11), the shield ridden on the ice (16), the runaway cart in the Mines (5), the lost delver on his back (10), a line of lamp oil (8), a keg caught and thrown back (12).

## 2. The gaps, ranked

Score: how much the playground lacks without it (10: a hole anyone would name). Size, by the two plans' own items: S a table or an entry or two; M an item, with its rule, its station and its suite; L a section of its own, in several pull requests. Games: how many of the nineteen want it (part 6).

| # | What he cannot do | Score | Size | Games | Does it read at this size |
|---|---|---|---|---|---|
| 1 | [Tools for the ground, in both hands: hoe, pick, spade, scythe, net, axe](#g1) | 9 | M | 9 | at once |
| 2 | [An animal petted, coaxed, held](#g2) | 9 | M | 10 | by the crouch and the animal |
| 3 | [Whole-body gestures, and dances on the beat](#g3) | 8 | M | 8 | at once |
| 4 | [Feelings with the whole body](#g4) | 8 | S | 13 | joy, grief, despair, knee slide at once; a clap only overhead |
| 5 | [A cart by its handles, and what rolls](#g5) | 8 | M | 9 | at once |
| 6 | [Cold, heat and wet](#g6) | 8 | M | 7 | fire and shaking at once; the shiver by its breath |
| 7 | [An animal's own figure](#g7) | 8 | L | 10 | at once |
| 8 | [Pour, scatter, throw a bucketful](#g8) | 7 | S | 11 | by what flies |
| 9 | [Music: a lute, a pipe, a drum, a horn](#g9) | 7 | S | 9 | at once, the pipe by its line |
| 10 | [Carried on the back, or on a shoulder](#g10) | 7 | M | 8 | at once |
| 11 | [Held high](#g11) | 7 | S | 8 | at once |
| 12 | [What flies: caught, batted, bowled](#g12) | 7 | M | 7 | at once, but a bounced ball |
| 13 | [A hug, a high five, a handshake, a toast](#g13) | 7 | M | 6 | across the view only |
| 14 | [Pulled up out of the ground, and shaken](#g14) | 7 | S | 6 | at once |
| 15 | [A rope hauled hand over hand](#g15) | 7 | M | 6 | at once |
| 16 | [A board, blades, a sledge](#g16) | 7 | L | 5 | at once |
| 17 | [Helped up off the floor](#g17) | 6 | S | 1 | at once |
| 18 | [Led by the hand, or on a rope](#g18) | 6 | M | 4 | the rope at once; a hand across the view only |
| 19 | [Shocked, frozen, drowning, cowering](#g19) | 6 | M | 3 | at once |
| 20 | [A raft poled, a canoe paddled, a wheel stood at](#g20) | 6 | M | 5 | at once |
| 21 | [The side view's everyday body (F1)](#g21) | 6 | L | 1 | at once |
| 22 | [Work at a wall, and at a desk](#g22) | 5 | S | 6 | at the far walls; the desk well |
| 23 | [Walks with a mood](#g23) | 5 | M | 3 | at once |
| 24 | [A glass to the eye, a hand over the eyes](#g24) | 4 | S | 5 | the spyglass only |
| 25 | [A leg up](#g25) | 4 | M | 0 | at once |

**The order I would build them in.**
- **First 3** (the table with hips and feet): 4 is then tables too, and 8, 9, 11 and 24 nearly are today. Six gaps for little more than the price of one.
- **Then 1, 2, 5 and 6**, the four that whole kinds of game hang on, each its own item with its own station.
- **Then 10, 12, 13, 14, 15 and 17**: hands and a second body. 13, 17 and 18 share one way of bringing two bodies to their places.
- **7 and 16** are the two large ones: an animal's figure (2 and 18 are poorer without it; the yard's dog and horse carry them till then), and riding on one's feet.
- **21's first half** any time after 3: it brings every table to the side view at once.
- 19, 20, 22 to 25 as games ask; 19 sooner if Emberdeep takes it.

---

## 3. The gaps, one by one

Each has: what the body does; what needs it; what I saw; the closest thing today and why it is not it; how it could be built; where it would stand in the yard; what Emberdeep could do with it. The numbers in `mocks.js` are in the figure's own frame, [ahead, right, up] from his feet at size 1: his hips are 11.6 up, his shoulders 19.7, the middle of his head 24.3, an arm is 9.2 long.

<a id="g1"></a>
### 1. Tools for the ground, in both hands: hoe, pick, spade, scythe, net, axe  (score 9, size M, 9 of 19 games)

- **Hoe, pick:** his weight goes onto the back foot and the tool up over his right shoulder, higher than his head (a third of 1.1 s); down before him in a tenth of a second, the knees and the trunk with it; it bites and he hangs over it a moment; the hoe is drawn back toward him through the soil, the pick worked loose.
- **Spade:** a foot on its shoulder and his weight down on it; he levers it back; up and round over his left side, the earth flying off; back (1.7 s).
- **Scythe:** low and flat from his right to his left, a step to each sweep (1.3 s). **Net:** over his head, down on the ground before him, and held there while he looks into it (1.1 s). **Axe:** the yard's own, at a trunk.

- *Needed by:* Farm, survival, mining, treasure and bug-catching games. The owner's goal names a farm among the games this one hero must fit (docs/HANDOFF-MOVES.md:12-14), and no tool for one exists. In the walk: Stardew Valley, Animal Crossing, Harvest Moon, Don't Starve, A Short Hike, Pokemon's towns, Zelda's villages, Sea of Thieves, A zoo game.
- *Reads:* The best of all I drew: the tool goes from over his head to the ground, the largest change of height any move here has. The earth that flies and the mark it leaves are half of it. Seen in `farm-iso.png` (hoe, dig), `last-iso.png` (scythe), `held-iso.png` (net), and from above in `steep-top.png`, `steep-3q.png`.
- *Closest today:* `E.MOVES.twohand` (E:6516) draws nearly the same chop (first two rows of `farm-iso.png`), but it is a blow: .6 s, at a foe's height, with nothing under it, no bite and no draw. The yard's axe is the page's own pose `chop` (P:188) and a captured clip, for one tree and for the Wanderer alone (P:3502-3524). `kneelAt` (19v, E:16740) has his hands low and no tool.
- *How:* One call for them all, `hero.useTool(spot, { tool, held })`: he stops, steps to the tool's length from the spot as `workAt` steps up to a counter (E:16828-16835), and strikes. `struck` is true on the step it lands: the game's cue for the clod, the chip, the sound, what the ground gives. Held, the next stroke follows; the stick ends it only on the way back (a tool commits: the plan's own line on Stardew Valley, HANDOFF-MOVES.md:1950). The poses are entries of `E.ACTIONS` that answer a scalar word of the state, so another screen sees them; the tools are weapons of the figure (`E.Humanoid.weapon`, E:6392). Numbers to begin with: `hoe`, `dig`, `scythe`, `net` in `mocks.js`.
- *To start from:* The store has a spade (`kenney-pirate:tool-shovel`, `kenney-graveyard:shovel`); no hoe, pick, scythe or net. Captures: `CMU:Dig`, `CMU:Rake_Leaves`, `CMU:Chop_Wood`, raw takes 79_04, 80_05.
- *In the yard:* A plot in the cottage's garden: a row to hoe, an X to dig at, a stone to break, long grass to mow, a moth for the net.
- *Emberdeep:* **Stirred earth.** A patch that something lies under, in any theme: hold the use key through three spadefuls while the noise carries (`makeNoise`, 23-executions.js:41), and up comes a cache, or a coffin whose owner is in it. In the Stormglass Mines the pick breaks a charged shard out of a seam, to throw as a pylon of his own.

<a id="g2"></a>
### 2. An animal petted, coaxed, held  (score 9, size M, 10 of 19 games)

- **A small one** (its back under his hips): he goes to its side and down on his heels, one hand on its shoulder, the other along its head and neck, to and fro, 1.2 s a stroke. **A tall one** (a cow, a horse): he stands at its neck, a long stroke down from over his head to his chest, a short way back. With a brush in the hand the same stroke grooms.
- **Coaxing:** down on his heels, still, a flat hand held out low with something on it, until it comes. **Held:** picked up into the crook of an arm, the other hand stroking, at his own walking pace.

- *Needed by:* Ten of the nineteen games have an animal the player touches; it is what players of them remember. In the walk: Stardew Valley, Animal Crossing, Harvest Moon, The Sims, Don't Starve, Pokemon's towns, Zelda's villages, Spiritfarer (from the side), Death Stranding, A zoo game.
- *Reads:* By his going down to it and by the animal: it leans into the hand, its tail goes, a heart rises. The stroke itself is three pixels of hand. `animals-iso.png`, `hold_cat` in `last-iso.png`, `steep-*.png`. Calling with two hands at the mouth does not read (it looks like a point): give it a sound and a mark, or leave it out.
- *Closest today:* `kneelAt` has both hands going round low before his own knee; `reach` (24) puts a hand on a point once and takes it out again; `take` lifts an animal over his head or, with `carry: 'arms'`, against his belly at .55 of his walk with no run and no jump (E:15684, 15689, 15691). Nothing keeps a hand on a thing that moves by itself. The yard asks for this one: its dog runs him down and sits before him, "it only wants to play" (P:2223, 2329-2343), and no button answers it.
- *How:* `hero.pet(animal, { hold })`: kneeling's way up to a thing, its turn and its knee, with one hand held to a point that follows the animal (a contact's `at` is asked at every step: 11j, E:7919-7921). The animal says where, `{ pet: { from: [..], to: [..] } }` in its own frame; low or tall by its height against his hips. `petted` counts the seconds. `carry: 'cradle'` is one more word for `_cwKind`, at his whole pace.
- *To start from:* No animal in the store (see 7). Numbers: `pet`, `pet_tall`, `coax`, `hold_cat`.
- *In the yard:* The hound at its kennel (petted, it stops chasing him and follows), the horse at the range (tall), a cat on the cottage's step to pick up.
- *Emberdeep:* **The tavern cat** can today only be struck (`onHit`, 56-town.js:1506-1509); a stroke before a descent is a little luck for that one. Duchess caught at a walk and handed to Pip ends his chase. **A stray hound** found in the deep, coaxed with a potion, comes along (`ED.allies`), growls at a Warden before he sees one and at what the dark hides.

<a id="g3"></a>
### 3. Whole-body gestures, and dances on the beat  (score 8, size M, 8 of 19 games)

- A gesture's table that may also say where the hips and the feet go, a hop and a turn; and beats that can be counted in the music's own.
- With that, as data: a groove (hips and arms side to side, a step to each), a jig (a knee and the other arm up, turn about, a hop to each), a spin; and for two, hand in hand and round one another.

- *Needed by:* Festivals, parties, taverns, school balls, crowds; and every feeling in 4 needs the same table. In the walk: Stardew Valley, Animal Crossing, Harvest Moon, The Sims, Mario Party, Sea of Thieves, Rocket League's crowd, A school game.
- *Reads:* The jig and the dance for two at a glance, the groove as it moves: `feel2-iso.png`, `people2-iso.png`, `pairs-across.png`.
- *Closest today:* `E.GESTURES` (11f, E:7591): a pose may name hands, elbows, aim, shrug, lean, head and fromHead, and nothing else (E:7646); asked for `hips`, `footL`, `hop` or `spin` it throws (tried). The eight captured dances (two Charlestons, a salsa, a breakdance, four grooves) are not on the playground's page (HANDOFF-MOVES.md:1766), keep a tempo of their own, play on a Humanoid alone, and a whole-body clip owns the body (docs/CLIPS.md). In the yard nobody can dance.
- *How:* In 11f: the pose keys `hips: [ahead, right, up]`, `feet`, `footL`, `footR: [ahead, out, up]` from where they stand, `hop`, `turn`; a foot not named stays planted (11i). A table may say `time: 'beat'`: its beats last beats of `game.audio` (`audio.pos`, `onBeat`: E:17759, 18010). For two, `E.together(a, b, 'round')`, each hand on the other's by the contact `E.handOver` makes (`meet`, E:7799-7807).
- *To start from:* Numbers: `groove`, `jig`, `m_duo`. Raw captures to look at: 18_15 with 19_15 (the chicken dance, two people), 60_01 with 61_01 (salsa for two), 143_35 (the Macarena), 93_04 with 93_05 (the Charleston side by side).
- *In the yard:* A small stage, the beat shown on its boards, the villager for a partner; the street's people stop and sway.
- *Emberdeep:* **Finch's terrace** (he plays on it all day, 56-town.js:1451-1476): dance to him, keep his beat, and go down with a buff. **An element of its own, the Drumming Halls:** rings on the floor light on the beat; a blow or a step that falls on it is stronger, and the monsters move on it too.

<a id="g4"></a>
### 4. Feelings with the whole body  (score 8, size S, 13 of 19 games)

- **Joy:** a squat, then up off the floor with both arms over his head and his feet apart. **Grief:** bent, both hands at his face, his shoulders shaking, drops falling. **Despair:** both hands on his head, turning from side to side. **Laughter:** leant back, his hands on his belly, his shoulders going.
- **Clapping** over his head. **The slide on his knees**, arms wide, out of a run. The crowd's wave: arms up, one after another.

- *Needed by:* Thirteen of the nineteen games: the most asked for of all. A win, a loss, a gift, a crowd. In the walk: Animal Crossing, The Sims, A Short Hike, Untitled Goose Game, Overcooked, Mario Party, Mario Golf, Mario Tennis, Pokemon's towns, Moonlighter, Sea of Thieves, Rocket League's crowd, A school game, A zoo game.
- *Reads:* Joy, grief, despair and the knee slide at once: `feel-iso.png`, `cheer-iso.png`. Laughter wants its sound. A clap reads only with the hands high, and best from behind; a stamp and a hand at the chin do not read at all (`feel2-iso.png`): leave those two out.
- *Closest today:* Pose `cheer`, and it is not one: measured, his hands go from 25.0 to 27.3 up beside a head whose top is at 27.7 (E:5685), never over it, his feet on the floor. Beside my "despair" it is the same picture (`cheer-iso.png` against `feel-iso.png`). The wheel has eleven gestures (P:749) and no feeling but that one. The clip `Victory` (on the page) leaps with a fist up, for the Wanderer alone.
- *How:* Tables of 3 (without it, five poses written in code: M). `cheer` stays as it is: today's figure stays (HANDOFF-MOVES.md:149), and Emberdeep plays it for bosses' roars, an ascent and a new ring; `joy` takes its place on the wheel.
- *To start from:* Numbers: `joy`, `cry` (grief), `dismay` (despair), `laugh`, `applaud` (the clap), `knee_slide`.
- *In the yard:* A second round of the gestures' wheel; the street's people cheer his bullseye and laugh when the log floors him.
- *Emberdeep:* **A wheel of feelings for the party and the 52in1 rooms**: there is none (no "emote" in `src/emberdeep`). Two or four on a screen with a boss just down is where it is worth most. Each hero wins in his own way.

<a id="g5"></a>
### 5. A cart by its handles, and what rolls  (score 8, size M, 9 of 19 games)

- **Pushed:** he takes the two handles and walks behind it, leant in, his arms low before him; the stick turns him and the cart swings round ahead; let go, it runs on a little, and downhill it runs away. **Pulled:** between the shafts, the cart behind him, bent forward, his arms back, long hard steps.
- **Rolled:** a snowball, a barrel, a boulder: his hands walk over its top, one after the other, as it turns. **Round:** the same against a capstan's bar.

- *Needed by:* Barrows, trolleys, prams, mowers, hand carts, mine carts, a ship's capstan, a snowman. In the walk: Animal Crossing, Harvest Moon, Overcooked, Mario Party, Zelda's villages, Death Stranding, Sea of Thieves, A school game, A zoo game.
- *Reads:* At a glance, from every side: `carts-iso.png`. In a steep view the cart has to be drawn on the figure's scale, as the yard's held things are (`MOV_tall`, 24-moves.js:822): `steep-top.png` shows the hands and the handles apart without it.
- *Closest today:* `shove` (17m, E:13789): a block goes "straight along its own axis". Tried with the stick 24 degrees off it: 46.8 along, 0 across; it has no handles and stops when he does. `drag` (19j): backward only; tried, 25.6 in a second away from the sack and .5 toward it. `sit` drives a cart from its seat (P:2533). Nothing is pushed where he steers, nothing pulled with his face to his way.
- *How:* `hero.push(cart, { pull, roll })`: the cart is a solid with `handles` (two points of its shape); it and he turn as one about his feet; it goes where `map.solidFits` lets it, as the yard's rides do (`rideFits`, P:2545), by `map.moveSolid`, so what lies on it rides along (21g). Let go, it keeps its speed and a slope adds to it. The trunk's poses exist (17m's push and pull); his hands go on by contacts.
- *To start from:* The core's `cart`, `kenney-fantasy-town:cart`, `kenney-holiday:sled-long`; no barrow. Numbers: `m_push`, `m_haul`, `m_roll`.
- *In the yard:* A barrow by the cottage's sacks, the hills to lose it on, a snowball at the edge of the rink.
- *Emberdeep:* **The Mines already lay rails with ore carts standing on them, as scenery** (51-themes.js:713, 1074-1095). Shove one: it runs the rails through a pack, or carries him, or is loaded with kegs and is a bomb on wheels. **In the Rime Deep, a snowball** rolled till it is as tall as he is, and let go down a lane of ice (its foes "bowl each other over" already).

<a id="g6"></a>
### 6. Cold, heat and wet  (score 8, size M, 7 of 19 games)

- **Cold:** shoulders up, arms wrapped round him, bent, the whole of him trembling by a pixel, a white breath every second; walking, his arms stay wrapped. **At a fire:** down on his heels, both palms to it, then rubbed together.
- **Heat:** the back of a hand across his brow and the sweat flung off. **Wet:** he drips; standing, he throws himself to and fro like a dog, drops flying all round.

- *Needed by:* Survival, snow, deserts, rain, water. All four outside models asked for it (HANDOFF-MOVES.md:1764). In the walk: Stardew Valley, Animal Crossing, The Sims, Don't Starve, Zelda's villages, Death Stranding, Rocket League's crowd.
- *Reads:* The fire and the shaking at once. The shiver by its breath and its tremble (one still frame of it is only a man bent over). The brow from in front; from behind only the flung drop tells it. `weather-iso.png`.
- *Closest today:* `faceArm`, a forearm before his face in a wind (19n, E:16026); `burning` (19e, E:15312); `pant` and `tired` for breath; five fidgets, none of weather (17g, E:13198). The clip `MESH2MOTION:Shivering` (.25 s) is not on the page. Harrow wipes his brow at the forge by the town's own IK (56-town.js:1065).
- *How:* Three words the game sets on the body as it sets `limp` and `burning`: `cold`, `hot`, `wet`, 0 to 1 (scalars, so they travel online by themselves: HANDOFF-MOVES.md, What every part stands on, 7). Entries of `E.ACTIONS` answer them, of the upper body and the rank `gesture`, so whatever he does takes their place; a body left alone shivers where it would stretch. `hero.warm(fire)` is `kneelAt` with that pose and takes the cold off; `hero.shake()` takes the wet off.
- *To start from:* Numbers: `shiver`, `warm_hands`, `wipe_brow`, `shake_off`. The breath and the drops are particles.
- *In the yard:* Snow and a brazier by the rink; out of the pond he is wet; off the coals he is hot.
- *Emberdeep:* **The Rime Deep's own danger, read off his body.** He already gathers chill, five stacks to frozen solid (05-elements.js:21-31), and shows only a blue tint. Let it show as shivering and breath. The braziers of that depth burn blue (51-themes.js:1236): one struck with fire burns red, and is an island; his hands to it, the chill is gone and stays off for a while. Out of a canal he is wet, and storm finds him easier until he shakes it off.

<a id="g7"></a>
### 7. An animal's own figure  (score 8, size L, 10 of 19 games)

- A figure on four legs as the Humanoid is one on two: a dog, a cat, a sheep, a cow, a horse, a deer, a boar, a wolf. It walks, trots and gallops with feet that stand where they stand; sits, lies, grazes, shakes, looks round; leans into a hand, carries a rider, is led. And a bird on two: a hen, a goose, that pecks, flaps and runs.

- *Needed by:* It is the other half of 2 and 18, the mount of every riding game, and a hero for games whose player is an animal. In the walk: Stardew Valley, Animal Crossing, Harvest Moon, The Sims, Don't Starve, Untitled Goose Game, Pokemon's towns, Zelda's villages, Spiritfarer (from the side), A zoo game.
- *Reads:* The yard's dog and horse prove it at this size (P:2347, 2519-2524).
- *Closest today:* `E.Blob` (12, E:8371) with ears and a tail: Emberdeep's cat and hen. The yard's dog is drawn by the page, its horse is a shape with three gaits, the page's too (P:2506-2524). The asset store has no dog, cow, horse, sheep or hen (searched).
- *How:* A section of its own, `new E.Beast({ kind, size, colors })` with the Humanoid's manners: `update(dt, state)`, `draw`, `lookAt`, `events` for its steps. The horse's table of gaits is the seed (each leg's swing, knee, share of the round on the ground, and lag: P:2506). `rig.back()` is the point for a hand and a seat. Its words: sit, lie, graze, shake, petted.
- *To start from:* The Later list's "four-legged run for the beast" (HANDOFF-MOVES.md:1767) is Dan's, a rig of his own (22-char-dan.js): this gait could serve him.
- *In the yard:* It takes the place of the page's dog and horse; a paddock with a cow, two sheep and hens.
- *Emberdeep:* None of its 29 bodies goes on four legs. **Wolves** that circle and go for whoever is alone, **a boar** that charges and cannot stop on ice, the hound of 2.

<a id="g8"></a>
### 8. Pour, scatter, throw a bucketful  (score 7, size S, 11 of 19 games)

- **Pour:** a hand low before him with the can tipped, swept slowly from side to side as he walks. **Scatter:** a hand into the bag at his hip and out in a wide flat arc (1 s). **Throw:** the bucket swung back low at his right in both hands, and out in a sheet before him (.9 s).

- *Needed by:* Eleven of the nineteen games: crops, hens, fires, a leaking boat, a dirty elephant. In the walk: Stardew Valley, Animal Crossing, Harvest Moon, The Sims, A Short Hike, Untitled Goose Game, Overcooked, Pokemon's towns, Spiritfarer (from the side), Sea of Thieves, A zoo game.
- *Reads:* By the water, the seed and the arc of the arm: `carts-iso.png` (water), `farm2-iso.png` (sow), `held-iso.png` (bucket).
- *Closest today:* `sweep` (19w, E:16926): both hands on a broom, side to side at a walk. `MESH2MOTION:Farm_Watering` pours for 3.8 s on one spot.
- *How:* Two tables of 11f of the rank `work`, as `sweep` is: `pour` (looped, half his pace, until a jump or a crouch), `scatter` (`on.cast` is the moment). The bucket wants the hips and feet of 3. The game draws what flies from `rig.hand(side)`.
- *To start from:* `kenney-survival:bucket`; no can. Numbers: `water`, `sow`, `bucket`.
- *In the yard:* The cottage's pump fills the can (it stands there), the plot of 1 drinks it, the hens get the corn.
- *Emberdeep:* **Lamp oil.** Walk a black line round a pack with the flask, and one Ember Bolt lights it from end to end. It floats down a canal, runs with a gale, melts rime. A bucket cools a magma vent for a few seconds: a stone to stand on.

<a id="g9"></a>
### 9. Music: a lute, a pipe, a drum, a horn  (score 7, size S, 9 of 19 games)

- **Lute:** across his chest, one hand up its neck, the other over the strings, his weight from foot to foot. **Pipe:** both hands at his mouth, his elbows out, swaying. **Drum:** at his belly, his hands up high and down in turn. **Horn:** leant right back, one hand at his mouth, the other on his hip, and held.

- *Needed by:* Nine of the nineteen games: shanties, bands, crowds, songs that call a horse or grow a garden. In the walk: Animal Crossing, The Sims, Mario Party, Pokemon's towns, Zelda's villages, Spiritfarer (from the side), Sea of Thieves, Rocket League's crowd, A school game.
- *Reads:* Lute, drum and horn at once; the pipe by its line across his face and his sway. `rope-music-iso.png`.
- *Closest today:* Nothing in the engine. In Emberhold Finch plays a lute, by the town's own IK and drawing (56-town.js:1451-1476).
- *How:* Four tables of 11f, looped, half his pace, their beats the music's (3's `time: 'beat'`), `on.note` for a sound; over a seat they work already (a seat lets a mask play over it: 19z).
- *To start from:* No instrument in the core or the store. Raw captures: 79_17 (a violin), 79_18 (drums), 79_19 (a piano).
- *In the yard:* Four instruments on a rack by the stage of 3, playing over the yard's own music, on its beat.
- *Emberdeep:* **The war horn:** every monster in earshot comes, at once, which is what a cluster of kegs and a blood rush want; and it drives fear out of the party. **The drum, for two or more:** one beats it, and the others' blows that fall on the beat hit harder.

<a id="g10"></a>
### 10. Carried on the back, or on a shoulder  (score 7, size M, 8 of 19 games)

- **On his back:** he goes down for it, a pack or a person; his hands under its knees or at the straps, bent forward, short steps, no sprint; a tall load sways, and he steps under it. **On a shoulder:** a log, a sack, a ladder: one arm over it, the other hand free.

- *Needed by:* Rescue, porters, timber, a child at the zoo, a friend home from the ball. In the walk: The Sims, Mario Party, Mario Golf, Mario Tennis, Moonlighter, Death Stranding, Rocket League's crowd, A school game, A zoo game.
- *Reads:* The best of the carries: twice the outline, or a line right across him, from any side. `people2-iso.png`, `steep-*.png`.
- *Closest today:* `_cwKind` knows `hand` and `arms`; anything else rides over his head (E:15684). The everyday plan put "a load on one shoulder" off until a game asks (HANDOFF-EVERYDAY.md:186-187); eight of these nineteen do.
- *How:* `carry: 'back'` and `carry: 'shoulder'` in 19j: where it rides (`_cwAt`, E:15694), its pace (`_cwPace`, E:15691), what his hands may still do (with a shoulder load, what one free hand works: 24's HANDS FULL). A person carried says `borne`, a pose of its own.
- *To start from:* Numbers: `m_back`, `m_ridden`, `m_shoulder`. Clips of a carry in the arms exist; none on the back.
- *In the yard:* By the lantern and the boulder: a log and a pack; and the hurt traveller, whom he can take to the cottage's bed.
- *Emberdeep:* **The lost delver.** Somebody lies hurt in a depth. On his back they go to the waystone: slower, no roll, one-handed skills, and the packs go for them; set down, he can fight. Each one brought home stays in Emberhold and has something to give. In a party, a fallen friend is carried out of the fire before he is raised.

<a id="g11"></a>
### 11. Held high  (score 7, size S, 8 of 19 games)

- One arm straight up with the thing over his head, the other free, at every gait: a torch, a lantern, an umbrella, a flag, a balloon. With both arms: a trophy, a scarf, a sign.

- *Needed by:* Caves, rain, parades, crowds, a zoo's balloon. In the walk: Animal Crossing, Don't Starve, Untitled Goose Game, Mario Golf, Mario Tennis, Pokemon's towns, Zelda's villages, Rocket League's crowd, A zoo game.
- *Reads:* It makes him a third taller, with a light or a roof on top. `held-iso.png`, `steep-*.png`.
- *Closest today:* `carry: 'hand'` holds at the waist, the pose fixed there (E:15749-15754): `handZ` moves the thing and not the hand. The page's own `aloft` shows a find for a moment (P:106-109).
- *How:* `carry: 'high'` in 19j, or `thing.raise` 0 to 1, eased, so that a button lifts a lantern and lowers it. One arm's pose.
- *To start from:* Numbers: `m_high`. Lanterns and flags are in the store, a torch among the props (`r.prop`); no umbrella.
- *In the yard:* The carry station's lantern and a dark corner for it; an umbrella by the cottage's door.
- *Emberdeep:* **Carry the light** (`dark`, depth 11). Its lanterns stand on posts and burn down (47-mechanics-b.js:211-219, 316). Take one, hold it up, and the light goes where he goes: what comes into it is Exposed. That hand is busy, the oil runs out, and set down it is a place to fight by. Walking from light to light becomes carrying one. (`ed-levels.md` came to the same.)

<a id="g12"></a>
### 12. What flies: caught, batted, bowled  (score 7, size M, 7 of 19 games)

- **Caught:** a quarter of a second before it comes both hands go out to meet it, high or low, a step under it; they close and give with it to his chest. Too soon or too late, it hits him. **A keeper's dive:** flat out to one side, his arms long.
- **Batted, driven, served:** wound round to his right, through flat, wrapped over his left shoulder and held there. **Bowled:** his arm back, down over his front knee and through, the back leg out behind him.

- *Needed by:* Sports, playgrounds, two cooks and a tomato. In the walk: A Short Hike, Overcooked, Mario Party, Mario Golf, Mario Tennis, Pokemon's towns, Spiritfarer (from the side), A school game.
- *Reads:* The bat, the bowl and the keeper at once; the catch when he faces us or across. A ball bounced at his side is hidden from behind. `ball-iso.png`, `other-iso.png`.
- *Closest today:* `take(ball)`, called at every step, does catch one in flight (tried: at 15 units, 12 up), but no hand goes out to it, and he lifts it over his head (E:13101). The flat swing in both hands is there as data (`{ hand: 'both', plane: 'ground', a0: 2.1, a1: -1.9 }`, tried: `now-iso.png`): it wants a name and a held end. The throw is there (`aim`, 19a; `toss`).
- *How:* `hero.catch(ball, { window })`: foreseen as a jump's lip is (17j: his hands go up .24 s before a catch it will make, E:13514-13518), timed as a parry is (19x, E:16954). `E.MOVES.bat`, `drive`, `putt`, `serve`. `E.ACTIONS.bowl` and `keeper`.
- *To start from:* Numbers: `catch`, `bat`, `bowl`, `keeper`, `bounce`. Captures: `MESH2MOTION:Golf_Drive`; raw 124_07 (a baseball swing), 64_11 (a putt), 141_10 and 141_11 (toss and catch).
- *In the yard:* The range has a basket of balls: somebody throws them back; a green with a hole; nine pins at the lane's end.
- *Emberdeep:* **The parry's cousin.** Catch a bone-thrower's bone, a flask or a keg out of the air at the right moment, and the next press throws it back at whom he aims (a keg already flies and bursts for him: `MOV_fly`, 24-moves.js:519). **Batter,** a skill: the flat of the blade sends a keg, a rime crystal or a skull across the room.

<a id="g13"></a>
### 13. A hug, a high five, a handshake, a toast  (score 7, size M, 6 of 19 games)

- Two who face each other step to their distance. **Hug:** arms round, heads past each other, a slow rock, and apart (2.2 s). **High five:** the arm back, up on the toes, the hands meet over their heads with a flash (.9 s). **Handshake:** three shakes at the waist. **Toast:** the mugs touch, high, and they drink.

- *Needed by:* Friends, a match that is over, a guest who says goodbye. In the walk: The Sims, Mario Golf, Mario Tennis, Zelda's villages, Spiritfarer (from the side), Rocket League's crowd, A school game.
- *Reads:* When the two stand across the view: `pairs-across.png` (the raised hands between them; in the hug one shape with two heads). Along the view one hides the other: `people-iso.png`. So the game stands them across it. The handshake is the weakest: it is `give`'s picture.
- *Closest today:* `E.handOver` (11h, E:7799) brings two hands to one point between two bodies, once, at .62 of the smaller one's height; nobody steps up, no arm goes round. The clip `CMU:Shake_Hands` is one half of one.
- *How:* `E.meet(a, b, 'hug' | 'five' | 'shake' | 'toast', { met })` in 11h: `handOver`'s pattern with a walk to the distance first (a floor seat's way, 19z). `along`, the line on the ground they stand on, is the game's to give, across its view for choice: the engine must not ask the camera (rule 10, HANDOFF-MOVES.md:236). Null when either cannot.
- *To start from:* Numbers: `m_five`, `m_hugA`, `m_hugB`. Raw captures: 20_11 with 21_11 (a high five, walking), 141_22, 22_04 to 22_07 (a hand on a shoulder).
- *In the yard:* The villager; the street's people, after a bump.
- *Emberdeep:* **After a boss,** two heroes side by side and one press: a high five, and a short haste for both. Pip's hug when Duchess is home. A toast at the tavern before a descent.

<a id="g14"></a>
### 14. Pulled up out of the ground, and shaken  (score 7, size S, 6 of 19 games)

- Both hands low on it, his seat down; he strains back, once, twice; it gives, and he goes back a step with it up before his face (1.6 s; more strains, the deeper it sits). **Shaken:** both hands on a trunk, three jerks, and what is in it falls.

- *Needed by:* Turnips, weeds, a sword in a stone, fruit in a tree. In the walk: Stardew Valley, Animal Crossing, Harvest Moon, Mario Party, Zelda's villages, Spiritfarer (from the side).
- *Reads:* At once, from any side: the change from a squat to a man thrown back. `farm2-iso.png`, `carts-iso.png` (with the root).
- *Closest today:* `take` lifts from the floor and nothing holds it back; `opLift` lifts a hatch by its handle (24). `MESH2MOTION:Farm_Harvest` is not on the page.
- *How:* Two entries of `E.ACTIONS` that stand, both hands on the thing by contacts: `pullUp` with `pulls` and `on.give`, `shakeIt` with `on.shake`. At `give` the thing is `take`n.
- *To start from:* Numbers: `pullup`. `kenney-nature` has crops in stages.
- *In the yard:* Turnips in the plot, a sword in a stone that comes on the third try, the tree (it stands there) with apples in it.
- *Emberdeep:* **A pack's banner,** planted in its midst, makes it stronger. Strain at it for a second and a half with all of them on him, and it is his: the banner's strength for ten seconds. And a unique that stands in a stone: one strain a visit, and it comes on the third depth.

<a id="g15"></a>
### 15. A rope hauled hand over hand  (score 7, size M, 6 of 19 games)

- Set back on his heels, his feet ahead of him, one hand after the other takes the rope and draws it past his hip. When the load wins he is pulled a step; let go, it runs out. Two on one rope: a tug of war.

- *Needed by:* Sails, wells, bells, a drawbridge, a stubborn goose, a party. In the walk: Don't Starve, Untitled Goose Game, Mario Party, Zelda's villages, Death Stranding, Sea of Thieves.
- *Reads:* By the lean and the straight line of the rope. `rope-music-iso.png`.
- *Closest today:* 17m's `pull`: leant back, his hands still. `crank` and `pump` wind and pump (24). On a swinging rope he is reeled in himself (`swinging.len`, 17n). No hand changes over on a rope.
- *How:* `hero.haul(rope)`: the rope a thing with where it comes from, its `load` and how far it is `out`; `hauled` is what this step brought; the load pulls back. Two bodies on one: the difference of their pulls moves both. And a way `haul` for `E.FIXTURES`: a hoist, a portcullis, a bell.
- *To start from:* Numbers: `haul`. Raw captures: 18_03 with 19_03 (one pulls, one resists), 81_07.
- *In the yard:* The workshop's sack hoisted by its rope; the bell; a tug with the villager over a puddle.
- *Emberdeep:* **The portcullis:** hold and haul while the room is held (alone, a time well holds it for him, in a depth that has both). **The Brood Mother's thread:** she waits high in the dark on it until she is woken (33-beasts.js:1054). Haul on it, and she comes down before she is ready, on her back, at his feet: a better way to open that fight than walking into it.

<a id="g16"></a>
### 16. A board, blades, a sledge  (score 7, size L, 5 of 19 games)

- **Board** (a snowboard, a skateboard, a surfboard, a shield): side on to the way he goes, knees bent, arms out, leaning into each turn; a foot off to push on the flat; a jump takes the board with him. **Blades:** long strokes, a leg out behind to each side in turn, the other arm across. **Sledge:** sat, his knees up, the rope in his hands; or a run and a leap onto it.

- *Needed by:* Five of the nineteen, and whole genres beside them: skating, snowboarding, surfing. The yard's own purpose is that moving be fun for its own sake (HANDOFF-MOVES.md:14-16). In the walk: Mario Party, Pokemon's towns, Zelda's villages, Death Stranding, A school game.
- *Reads:* Beautifully: a man side on to his way is an outline nothing else here has, and his track behind him tells the turn. `boards-iso.png`, `steep-*.png`.
- *Closest today:* `hillSlide` sits him down where a slope is too steep (17x, E:14749); `traction` lets him slip (17y, E:14833); `brace` answers a floor that moves (17z). A seat can be astride, a bed or a hiding place, never stood on (19z, E:17112): a sledge can be ridden today, a board cannot.
- *How:* A seat with `stand: 'board'`: his feet on it, side on, the ride's lean its carve (`seatBank` is told already). Its rule of speed is its own: a slope pulls, an edge grips, a push on the flat. Blades are a gait of the analog body where the ground is ice: strokes from the stick, the edge to brake.
- *To start from:* Numbers: `m_board`, `m_skate`, `m_sled`. `kenney-holiday:sled-long`; no board, no skates. Raw captures: 134_01 to 134_15 (a skateboarder: go, push, lean, pump, stop).
- *In the yard:* The hills, the slide and its lip, and the rink stand there waiting for it.
- *Emberdeep:* **Ride the shield.** A leap, and he is down a sheet of rime on it, side on, bowling over what the ice already makes slide, and off its edge over a gap; on stone it throws sparks and dies out. A mobility skill anywhere, twice itself on ice. (The levels are flat, DESIGN.md:1190: the ice gives the way, not a hill.)

<a id="g17"></a>
### 17. Helped up off the floor  (score 6, size S, 1 of 19 games)

- He bends with a hand down; the one on the floor reaches up and takes it; he leans back and up the other comes, a step together (1.5 s).

- *Needed by:* Team sports, a schoolyard, every game for two. In the walk: A school game.
- *Reads:* At once, from any side: `people-iso.png`, `pairs-across.png`.
- *Closest today:* Of the engine's 82 entries one alone moves two bodies, `takedown` (E:12075; asked of them all). `getUp` is alone (E:12064). The yard's hurt traveller is knelt to and then gets up by himself (P:1937, 2028).
- *How:* `E.ACTIONS.helpUp`, paired as `takedown` is (17b), a contact for the two hands, `on.up`. Then `hero.play('helpUp', { other })`.
- *To start from:* Numbers: `helpup`, `m_helped`. Raw captures: 22_01 with 23_01 (one sits, the other pulls him up).
- *In the yard:* It ends the kneeling at the traveller, and the sparring partner he has floored.
- *Emberdeep:* **The party's raise.** Today he kneels beside his friend while a ring fills (`TUNE.coopRaise`, 1.5 s: 86-party.js:28-36), and the friend then stands up on his own. Let the last beat be the hand.

<a id="g18"></a>
### 18. Led by the hand, or on a rope  (score 6, size M, 4 of 19 games)

- His arm held back, the other's held forward, a pace behind and to a side. They go where he goes, trot when he runs, hang back at a drop or a dog, and he leans. On a rope the same at a longer reach: an animal that balks has to be pulled.

- *Needed by:* A child, a blind man, a cow, a class on a trip. In the walk: Harvest Moon, Zelda's villages, A school game, A zoo game.
- *Reads:* The rope always (`held-iso.png`). The hand only across the view (`pairs-across.png`): along it the arms are lost between the two (`people-iso.png`).
- *Closest today:* Nobody in the engine follows by a hold. `E.contact` would keep a hand on a moving point (11j, E:7968); `drag` pulls a thing along the floor.
- *How:* `hero.lead(other, { by: 'hand' | 'rope', len })`: the other walks by its own legs, held within `len` by a soft limit; both hands on one point by contacts; a jump, a hit, a snag lets go. `other.ledBy`.
- *To start from:* Numbers: `m_lead`, `m_led`, `m_rein`. Raw captures: 22_08 with 23_08 (hand in hand, walking), 18_07 with 19_07.
- *In the yard:* A child lost in the street, to be brought to the cottage; the cow of 7 on a rope.
- *Emberdeep:* **The lamplighter's girl.** In the Lightless Maw she knows the way and lights each lantern she passes. She goes at his hand; that hand is not free; what hunts in the dark goes for her.

<a id="g19"></a>
### 19. Shocked, frozen, drowning, cowering  (score 6, size M, 3 of 19 games)

- **Shocked:** thrown stiff, arms and legs out, jerking, lines of light on him. **Frozen:** stock-still as he was, in a block, and he breaks out of it. **Drowning:** his head back, an arm up, under, up, under. **Cowering:** down, his arms over his head, trembling.

- *Needed by:* Survival, storms, swimming, earthquakes; a crowd that is afraid. In the walk: Don't Starve, Zelda's villages, Death Stranding.
- *Reads:* All four at once: `other-iso.png`, `last-iso.png` (frozen).
- *Closest today:* `burning` and `hotFoot` are the only ones (19e). Coming up from a dive he throws his head back already (`surface`, 11p, E:7264); out of breath he is `inHazard` at once and nothing is seen (19i, E:15565-15568). `headHit` has his arms over his head for a fifth of a second. `CMU:Duck_Thrown_Object` cowers.
- *How:* Four words of the state, 0 to 1, each with its entry. `frozen` holds the last pose (no step, no breath, no cloth) and draws nothing new; the ice round him is the game's.
- *To start from:* Numbers: `shocked`, `drown`, `cower`, `frozen`.
- *In the yard:* A fence that bites, by the coals; the pond with his breath spent.
- *Emberdeep:* **Every status on every body is a tint and a few sparks** (`statusTint`, 05-elements.js:88-97): frozen, shocked and afraid look alike but for the colour. Give each a body, the hero's and every humanoid monster's: a fight then reads without colours, for those who cannot tell them apart too. Frozen, the player shakes himself out.

<a id="g20"></a>
### 20. A raft poled, a canoe paddled, a wheel stood at  (score 6, size M, 5 of 19 games)

- **Poled:** the pole goes in ahead over the side; he leans on it and walks his hands down it as the raft goes by; he draws it up again (2 s). **Paddled:** on his knees, a reach ahead and a pull at his side (1.2 s). **At the wheel:** hand over hand on an upright wheel, his weight thrown into the turn.

- *Needed by:* Rivers, ferries, ships. In the walk: Don't Starve, Mario Party, Zelda's villages, Spiritfarer (from the side), Sea of Thieves.
- *Reads:* The pole is a line taller than he is that goes down as he bends: at once. The paddle well, the wheel by itself. `boats-iso.png`.
- *Closest today:* Rowing is done since the plan was written: the yard's boat, a seat whose hands the page moves (P:2535, 2590-2597). The yard's raft goes by itself, by a lever. `valve` (24) is a wheel that lies flat.
- *How:* He stands on the solid and it carries him already (21g). `E.ACTIONS.poleRaft`, looped, `on.push` the moment the raft gets its push; `paddle` over a seat; for the wheel a way `steer` for `E.FIXTURES`: upright, both hands, held, its `at` following the stick.
- *To start from:* Numbers: `pole_raft`, `paddle`, `helm`. `kenney-pirate:tool-paddle`, `kenney-pirate:boat-row-large`. Raw capture: 79_95 (rowing).
- *In the yard:* The pond's raft, with a pole on it: he takes it where he likes.
- *Emberdeep:* **The Drowned Aqueduct by raft.** At the head of a canal lies a raft and a pole: down it he goes, between banks full of what cannot swim, loosing bolts from the deck; the tide gives him speed, and some of them jump.

<a id="g21"></a>
### 21. The side view's everyday body (F1)  (score 6, size L, 1 of 19 games)

- Seen from the side, he opens a door, sits down, eats, reads, waves, works at a counter, dances, hugs.

- *Needed by:* One of the nineteen, Spiritfarer, but then all of it, and every side-scrolling town. In the walk: Spiritfarer (from the side).
- *Reads:* As well as from above, or better. Drawn: today's drink, read, bow, sit and kneeling work, and ten of the mocks (`side-now.png`, `side-new.png`). Only the wave is poorer, the hand going to and fro beside the head.
- *Closest today:* `E.Platformer` has `take`, `toss`, `putDown`, `knock`, `stomp`, `twirl`, `swingFrom`, and none of `play`, `does`, `operate`, `reach`, `rap`, `sit`, `stand`, `kneelAt`, `workAt`, `leanOn`, `faceTo`, `bump`, `startle`, `lookBack`, `drag`, `sheathe` (asked one by one). `rig.play` shows a gesture on the figure alone, "only to be seen" (11c, E:6649). The side course has sixteen stations, all of them moving about.
- *How:* In two halves. **First `play` and `does`** (M): the ground body's `_do`, `_doStep`, `_busy` (E:12299-12330) on the other one, and its state said (E:12888). Every table then works from the side: the greetings, a meal, a book, a gift, and all of 3, 4, 8, 9 and 11 as they come. **Then doors, seats and work** (L), when a side-view game is made, as the plan decided (HANDOFF-EVERYDAY.md:197).
- *In the yard:* A lit room on the side course: a friend to greet, a table with a meal.
- *Emberdeep:* none: Emberdeep is never seen from the side.

<a id="g22"></a>
### 22. Work at a wall, and at a desk  (score 5, size S, 6 of 19 games)

- **At a wall:** one hand going wide over an upright face, up and along, his weight following: paint, wash, write on a board, paste a bill. **At a desk:** seated, one hand writing, the other flat, his head down to it.

- *Needed by:* Schools, workshops, ships with holes in them, a goose's painter. In the walk: The Sims, Untitled Goose Game, Moonlighter, Spiritfarer (from the side), Sea of Thieves, A school game.
- *Reads:* At the two far walls of the isometric view, by the arm over his head and by what changes on the wall; at the two near ones he is hidden. The desk by his bent head. `last-iso.png`.
- *Closest today:* `workAt` takes any height (tried 26 and 40): both hands go round on one spot, 1.4 units wide (E:16868), and no face is asked for. Washing a window was left to a clip on one spot (HANDOFF-EVERYDAY.md:185). Seated, `workAt` answers true and does nothing (part 7); `play('work', { loop: true })` moves his hands at lap height.
- *How:* `workAt(wall, { face: true, wide: 12 })`: the hand along the face by contact. On a seat, `workAt` lets the seat keep his legs, as gestures do.
- *To start from:* Numbers: `wall_work`, `m_write`. Raw captures: 15_04, 15_11 (washing windows, painting).
- *In the yard:* A fence to paint by the garden; a desk in the cottage.
- *Emberdeep:* **A door sealed by a sign.** The sign stands on another wall of the same depth; he has to trace it with his hand on the door, slowly, while whatever is about comes. Codex, who writes, does it twice as fast.

<a id="g23"></a>
### 23. Walks with a mood  (score 5, size M, 3 of 19 games)

- A skip, a march, a stagger, on tiptoe, an old man's with a stick, a sulk.

- *Needed by:* People: a town where each one walks his own way; drink, joy, a parade. In the walk: The Sims, Sea of Thieves, A school game.
- *Reads:* The stagger, the stick, the sulk and tiptoe at once, the skip by leaving the ground, the march by its arms. `walks-iso.png`.
- *Closest today:* `limp`, `tired`, `wade`, sneaking. A figure's options do not help: with the natural gait `lift` and `swing` change nothing at all, `hunch` and `lean` bend only the trunk (measured: part 7). So the eight people of the yard's street have one walk between them (P:2198-2206).
- *How:* A word `mood` answered in the gait (11k is the model): offsets on the walk's own clock (`rig.phase`), so no foot slides. (Beware: `rig.play` lets go of a whole-body action as the figure moves, unless the entry says `until: null`: E:6899. It hid my first drawings.)
- *To start from:* Numbers: `walk_skip`, `walk_march`, `walk_stagger`, `walk_tiptoe`, `walk_stick`, `walk_sad`. Raw captures: subjects 120, 132, 137 (walks in every style).
- *In the yard:* The street's people, one each; START AS gets a row.
- *Emberdeep:* **Spore-drunk.** A puff in the Brood Warrens and for three seconds he staggers and his way wanders with him: burst nests from afar. In Emberhold Bram marches his round and somebody old goes by with a stick.

<a id="g24"></a>
### 24. A glass to the eye, a hand over the eyes  (score 4, size S, 5 of 19 games)

- Both hands at his face with a spyglass, a camera, a pair of binoculars, turning slowly; or one hand flat over his brow, leaning out to look.

- *Needed by:* Pirates, tourists, birdwatchers. In the walk: Animal Crossing, A Short Hike, Zelda's villages, Sea of Thieves, A zoo game.
- *Reads:* The spyglass by its line; a camera and the bare hand poorly. `held-iso.png`.
- *Closest today:* The side view's `look` has a hand over his eyes (16c, E:10673); the ground body has nothing.
- *How:* Two tables of 11f with `fromHead` hands, `stay`; the camera going out ahead is the game's.
- *To start from:* Numbers: `spyglass`.
- *In the yard:* A glass on a stand on the cliff's top: the view goes out over the yard.
- *Emberdeep:* At a rim of the void, a look across it: the rooms over there are drawn on the map, and what waits in them is marked.

<a id="g25"></a>
### 25. A leg up  (score 4, size M, 0 of 19 games)

- One goes down with his hands cupped; the other steps in, and is thrown up to a lip out of reach of both; and he can reach down for the first.

- *Needed by:* Games for two on one screen; none of the nineteen.
- *Reads:* At once: one figure over the other. `other-iso.png`.
- *Closest today:* `takedown` is the only paired entry; `ledge` catches the lip (17j).
- *How:* `E.ACTIONS.legUp`, paired; the thrown one's flight ends in 17j's catch; `on.up`. The hand down is 17.
- *To start from:* Numbers: `m_boostA`, `m_boostB`.
- *In the yard:* By the measured wall, whose last part (84) is out of anybody's reach.
- *Emberdeep:* none today: its levels are flat (DESIGN.md:1190), and there is nothing to lift anybody onto.

---

## 4. The "Later" and "Left out" lists, judged again

| What was put off | Where | Now |
|---|---|---|
| petting an animal | HANDOFF-MOVES.md:1762 | **Build: 2.** The yard's own dog asks for it (P:2223) |
| tools for a farm: dig, hoe, pour | HANDOFF-MOVES.md:1763 | **Build: 1 and 8.** A farm is one of the games the owner named for this hero (HANDOFF-MOVES.md:12-14) |
| weather: shivering, wiping the brow, shaking off water | HANDOFF-MOVES.md:1764 | **Build: 6**, with a fire to warm at, which reads best of the four |
| a drowning gasp; a shock and other elements | HANDOFF-MOVES.md:1764-1765 | **Build: 19**, sooner for Emberdeep than for the yard |
| pushing a cart | HANDOFF-MOVES.md:1765 | **Build: 5**, with pulling and rolling |
| rowing | HANDOFF-MOVES.md:1765 | **Built since**: the yard's boat (F14; P:2535, 2590-2597). A cut of it could move into the engine with 20 |
| poling a boat | HANDOFF-MOVES.md:1765 | **Build: 20**, with the paddle and the wheel |
| dances | HANDOFF-MOVES.md:1766 | **Build: 3.** The clips are no answer: not on the page, their own tempo, one body, the Wanderer alone |
| a four-legged run for the beast | HANDOFF-MOVES.md:1767 | Dan's, in Emberdeep. 7's gait could serve him |
| a wall run | HANDOFF-MOVES.md:1761 | Not of my field |
| lying in a bed | HANDOFF-MOVES.md:1762 | Built (B7) |
| face, finger and wrist acting | HANDOFF-MOVES.md:1770 | Right: it cannot be seen |
| not seen at this size: typing, a page turned, a dish scrubbed, a door knob, teeth, a mirror, coins, a keyhole | HANDOFF-EVERYDAY.md:181-183 | Right. I add: a clap before the chest, a hand at the chin, a stamp, a call through two hands |
| clips already: dancing | HANDOFF-EVERYDAY.md:185 | 3, as above |
| clips already: push-ups, meditating | HANDOFF-EVERYDAY.md:185 | Leave them: one spot, one game |
| clips already: washing a window on one spot | HANDOFF-EVERYDAY.md:185 | 22: a hand that goes wide over a wall reads; a hand going round does not |
| one game's: a load on one shoulder | HANDOFF-EVERYDAY.md:186-187 | **Build, in 10**: it reads best of every carry, and eight of the nineteen want 10 |
| one game's: a bell rope | HANDOFF-EVERYDAY.md:186 | A use of 15 |
| one game's: a bucket that spills | HANDOFF-EVERYDAY.md:186 | 8's bucket, thrown on purpose |
| one game's: a coat put on, a washing line | HANDOFF-EVERYDAY.md:186 | Leave them |
| F1, doors and seats for the side view | HANDOFF-EVERYDAY.md:170-172, 197 | **21, in halves**: `play` and `does` now, doors and seats when a side-view game is made |

---

## 5. What is there already, so that nobody builds it twice

| Motion | Its name | Section |
|---|---|---|
| walk, run, sprint, sneak, crouch, crawl, limp, tire, wade | `E.Mover`, `analog`, `limp`, `wade` | 17c (E:12101), 17q (E:14380) |
| every jump; roll, dive, twirl | `acrobatics`, `dodge`, `dive`, `twirl` | 17e (E:12910), 17b (E:11923), 17l (E:13731) |
| climb a wall, a ledge, a ladder, a pole or rope, a rail; glide; swing | `climbAny`, `ledge`, `ladders`, `poles`, `rails`, `glide`, `swingFrom` | 17c, 17j, 19b, 17o, 17p, 17n |
| swim, dive in, swim under, be carried by a current, lean into a wind | `swim`, `plunge`, `swimUnder`, `forces` | 17i, 19c, 19i, 19n |
| lift over the head, carry in a hand or in both arms, throw, set down on a table | `take`, `carry`, `toss`, `setDown` | 17f (E:13076), 19j (E:15653), 19y (E:17038) |
| drag a sack or a body; push and pull a block | `drag`, `shove` | 19j, 17m (E:13789) |
| doors, gates, hatches, drawers, cupboards, curtains, blinds, windows, buttons, switches, wheels lying flat, cranks, pumps, keys, candles, hearths | `operate`, `map.fixture` | 24 (E:19292) |
| reach into or onto a thing; knock | `reach`, `rap` | 24 |
| sit on a chair, a bench, a chair at a table, bare ground; lie in a bed; hide in a wardrobe or a barrel; ride a horse, a cart, a boat | `sit` with `front`, `tuck`, `lie`, `inside`, `astride`, `hands` | 19z (E:17112). Bare ground: `E.seat({ at: [x, y, .5], legs: .5 })`, tried |
| **ride a bicycle** | `sit` with `astride`, and `E.contact('footL', ...)`, `E.contact('footR', ...)` in `rigState` | drawn: `now-iso.png`; the contacts' own manual names a pedal (E:7923). What is missing is the bicycle, not a move |
| **swing a bat flat, with both hands** | `new E.Attack({ hand: 'both', plane: 'ground', a0: 2.1, a1: -1.9, z0: -2, z1: -2, reach: 6.5 })` | drawn: `now-iso.png` |
| kick a ball; forehand, backhand, smash; drive in a post | `E.MOVES.kick` (for a ball lower: `z0: 0`, not tried), `slash`, `backslash`, `overhead` with the tool as his weapon | 11 (E:6507) |
| throw a ball, draw a bow | `aim`, `aimPose: 'throw'` | 19a (E:17505) |
| kneel to weed, plant, milk, mend, tend, light a fire, pick a lock | `kneelAt` | 19v (E:16740) |
| cook, wash up, knead, craft at a top; lean on a rail or a wall | `workAt`, `leanOn` | 19v |
| sweep, read, look closely at a thing | `sweep`, `read`, `examine` | 19w (E:16896) |
| eat, drink, seated too | `eat`, `drink` | 11n (E:8342) |
| give and take, pay | `E.handOver` | 11h (E:7763) |
| wave, nod, no, shrug, point, beckon, bow, hands up, an ear to a door | the gestures | 11f (E:7591) |
| turn to somebody, bump past people, start, look back | `faceTo`, `bump`, `startle`, `lookBack` | 19m, 19t, 19u |
| glance, stretch, tap a foot, sit down, doze, pant, balance, teeter, push at a wall | `lively` | 17g (E:13198) |
| pass out, lie, get up | `pose: 'die'`, `'down'`, `getUp` | 11, 17b |
| fell a tree, fish, pick a herb, open a chest | the playground's own code and clips, for the Wanderer alone: a game made on the engine has none of the four (a chest's lid is written out, to copy, in 11j: E:7955) | P:188, 217, 109, 3502-3524 |

---

## 6. The nineteen games, a minute each

What the body does in it: first what is there, with its name; then what is not, with the gap's number.

### Stardew Valley: a morning on the farm, a tree, a cow, a gift in town, the Flower Dance

- **There:** gets out of bed, lies down at night (`sit`, a seat with `lie`); goes out by the door (`operate`); walks, runs (`E.Mover`); picks a flower, a berry, an egg (`reach`); puts crops in the chest, hay in the trough (`reach`, `setDown`); milks on a knee (`kneelAt`); eats, drinks (`eat`, `drink`); gives a present (`E.handOver`); turns to who he talks to (`faceTo`); rides (`sit`, `astride`); fights in the mine (`E.Attack`); passes out (`pose: 'die'`); fells a tree, fishes (the yard's page alone).
- **Missing:** hoes a row, breaks a stone with a pick, reaps with a scythe → **1**; pets the cow, the hens, the dog → **2, 7**; sows, waters → **8**; pulls up a parsnip → **14**; dances the Flower Dance, in pairs → **3**; comes in out of the rain or the snow → **6**.

### Animal Crossing: a round of the island: bugs, trees, holes, a neighbour, the Saturday concert

- **There:** runs, creeps up on a beetle (`sneak`); picks up fruit and shells (`reach`, `take`); pushes and pulls furniture (`shove`); climbs the ladder (`ladders`); dives for shellfish (`swimUnder`); sits on a stump (`sit`); aims a slingshot (`aim`); starts at the wasps and runs, looking back (`startle`, `lookBack`); gives, takes (`E.handOver`); waves, nods, shrugs, points (gestures (11f)); fishes (the yard's page alone).
- **Missing:** brings the net down, digs a hole and fills it → **1**; waters the flowers → **8**; shakes a tree → **14**; rolls a snowball → **5**; pets the neighbour's cat → **2, 7**; laughs, weeps, sulks, jumps for joy: the reactions → **4**; claps and dances at the concert → **3, 4**; plays a pipe → **9**; holds an umbrella, a balloon, a torch → **11**; shivers in the snow, mops his brow in August → **6**; takes a picture → **24**.

### Harvest Moon: the barn, the field, the festival

- **There:** lifts a hen and sets her down (`take`, `putDown`); milks, shears (`kneelAt`); opens the gate (`operate`); throws a ball for the dog (`toss`); drives in a fence post (`E.Attack('overhead')`, a hammer for a weapon); rides (`sit`); gives, eats, sleeps (11h, 11n, 19z).
- **Missing:** hoe, sickle, hammer and stone → **1**; brushes and pets cow, horse, dog; whistles them in → **2, 7**; leads the cow out → **18**; sows, waters, throws corn to the hens → **8**; pulls a radish → **14**; wheels the hay → **5**; the festival's dance → **3**.

### The Sims: a kitchen, a sofa, a quarrel, a party

- **There:** cooks, washes up (`workAt`); eats at the table (`sit` with `tuck`, `eat`); sleeps, dozes, reads (19z, 17g, 19w); mends the sink (`kneelAt`); mops (`sweep`); leans on the counter (`leanOn`); knocks, answers the door (`rap`, `operate`); points, shrugs, waves (11f); swims (`swim`); faints (`pose: 'die'`).
- **Missing:** hugs, shakes hands → **13**; laughs, weeps, rages, cheers → **4**; dances, alone and with a partner → **3**; plays the guitar, the violin, the drums → **9**; paints at an easel, writes at a desk → **22**; pets the cat → **2, 7**; carries a child on his back, a baby in his arms → **2, 10**; waters the plants → **8**; shivers, sweats → **6**; strolls, sulks, swaggers: a walk for a mood → **23**.

### Don't Starve: wood, stone, a fire before dark, winter

- **There:** picks berries, sets a trap (`reach`, `setDown`); lights the fire (`kneelAt`); holds a torch at his side (`carry: 'hand'`); eats (`eat`); flees, looking back (`lookBack`); sleeps in a bedroll (`lie`); feeds the pig (`E.handOver`); rides a beefalo (`sit`); fights (`E.Attack`).
- **Missing:** fells a tree, breaks rock, digs up a bush, nets a butterfly → **1**; shivers, warms himself, mops his brow → **6**; a torch or an umbrella over his head → **11**; struck by lightning, frozen → **19**; wins the beefalo over → **2, 7**; paddles his raft → **20**; hauls up the sail → **15**.

### A Short Hike: up the mountain, a shovel, a ball on the beach

- **There:** runs, jumps, climbs, glides, swims (`E.Mover`); sits and looks out (`sit`); talks, gives (`faceTo`, `E.handOver`); drives a motor boat (`sit`); fishes (the yard's page alone).
- **Missing:** digs, breaks a stone → **1**; waters a flower that throws him up → **8**; keeps a ball in the air → **12**; looks through the viewer → **24**; the top: arms up → **4**.

### Untitled Goose Game: a village and its goose

- **There:** kneels to weed (`kneelAt`); sweeps (`sweep`); sits with the paper (`sit`, `read`); picks up what was stolen (`reach`); starts at a honk (`startle`); shuts the gate (`operate`); throws a dart (`aim`).
- **Missing:** the goose: waddles, flaps, honks, grabs → **7**; waters the bed → **8**; pulls the rake back from it → **15**; shoos it, throws up his hands → **4**; nails up a sign, paints it → **22**; stands under an umbrella → **11**.

### Overcooked: two cooks, one kitchen, a fire

- **There:** chops, stirs, washes (`workAt`); carries a plate, a crate (`take`, 19j); sets it on the counter (`setDown`); throws a tomato across (`toss`); dashes, slips (`dodge`, `traction`); pushes a table (`shove`); serves (`E.handOver`).
- **Missing:** catches the tomato → **12**; puts the fire out → **8**; wheels a trolley → **5**; cheers, despairs → **4**.

### Mario Party: four minigames and the stars

- **There:** jumps, ducks, climbs a pole (17e, 19h, 17o); winds a crank, pumps (`operate`); gets a seat first (`sit`); hides (`inside`); balances (`lively`); throws (`toss`); is knocked flat (`knock`).
- **Missing:** a tug of war → **15**; paddles a raft → **20**; skates, sledges → **16**; catches what falls → **12**; pulls up turnips, shakes a can → **14**; rolls a ball ahead of him → **5**; drums in time → **9**; copies a dance → **3**; wins, loses → **4**; carries his partner → **10**.

### Mario Golf, Mario Tennis: a drive, a putt; a serve, a rally, the net

- **There:** steps aside, his face to the net (`lock`); forehand, backhand, smash (`E.Attack`, his racket the weapon); dives for the ball (`dive`); gets his breath (17g); reads the green on a knee (`pose: 'kneel'`).
- **Missing:** the golf swing and its held end, the putt, the serve → **12**; shakes hands at the net → **13**; a fist, or his head in his hands → **4**; the caddy's bag → **10**; an umbrella over the green → **11**.

### Pokemon's towns: a route, a town, the underground

- **There:** hops down a ledge (`hopDown`); cycles (`sit`, `astride`, his feet told as contacts); surfs on a back (`sit`); throws a ball (`toss`, `aim`); pushes a boulder (`shove`); is spotted (`startle`); gives, picks a berry (11h, `reach`); fishes (the yard's page alone).
- **Missing:** pick and hammer underground → **1**; pets, feeds, plays with it → **2, 7**; waters the berries → **8**; skates, rides a board → **16**; catches the ball that comes back → **12**; a lamp held up in a cave → **11**; plays the flute → **9**; cheers with it → **4**.

### Zelda's villages: a village, its children, a cave under it

- **There:** rolls, climbs, glides, swims (`E.Mover`); lifts a hen, throws a pot (`take`, `toss`); hits a switch, opens a door (`operate`); reads a sign, cooks (19w, `workAt`); rides (`sit`); creeps, hides in a barrel (`sneak`, `inside`).
- **Missing:** digs, mines, nets a bug → **1**; pets the dog, calms the horse → **2, 7**; leads the horse, a child by the hand → **18**; plays the horn, conducts → **9**; draws the sword from the stone → **14**; hauls a chain → **15**; slides down on his shield → **16**; shivers on the peak, sweats in the desert → **6**; a torch held up → **11**; holds the tiller → **20**; looks through the telescope → **24**; is hugged → **13**; struck by lightning, frozen → **19**; rolls a snowball → **5**.

### Moonlighter: the shop opens; a thief

- **There:** sets out his goods (`setDown`, `reach`); sweeps (`sweep`); a customer weighs a thing, shrugs, shakes his head (`examine`, 11f); takes the money (`E.handOver`); dives at the thief (`dive`); fights, rolls, sleeps (11, 17b, 19z).
- **Missing:** a customer jumps for joy, or rages at the price → **4**; the pack on his back → **10**; paints his sign → **22**.

### Spiritfarer (from the side): the boat: a garden, a kitchen, a guest who needs a hug

- **There:** runs, jumps, climbs a ladder, a rope (`E.Platformer`); lifts and throws a crate (`grab`).
- **Missing:** opens a door, sits down, cooks, eats, gives, sleeps: all of it, from the side → **21**; hugs a guest → **13**; plays to the plants → **9**; waters → **8**; pulls up a crop → **14**; pets the cat and the sheep → **2, 7**; catches a falling star → **12**; saws and paints → **22**; steers → **20**.

### Death Stranding: a tall load, a river, a night in the snow

- **There:** stumbles and catches himself (`stumble`); wades, is swept off (`wade`, `forces`); climbs, uses a ladder (17c, 19b); leans into the wind (`forces`); throws a parcel (`toss`); sits, stretches, dozes (19z, 17g); drinks (`drink`); rides (`sit`).
- **Missing:** the load on his back, swaying; a body on his back → **10**; rocks the child → **2**; pulls a line of carts behind him → **5**; rides the floating carrier → **16**; lowers himself and his load by a rope → **15**; shakes off the rain, shivers → **6**; gasps for breath → **19**; calls, to hear the echo → **2**.

### Sea of Thieves: the anchor, the sails, a fight, a shanty

- **There:** carries a chest (`carry: 'arms'`); reads the map, the compass (19w); climbs, swims, rows (19b, 17i, the yard's boat); drinks, sits, sleeps (11n, 19z); fights (`E.Attack`); points, waves (11f).
- **Missing:** stands at the wheel → **20**; hauls on the sails → **15**; walks the capstan round → **5**; bails → **8**; nails planks over a hole → **22**; digs up the chest → **1**; looks out through his glass → **24**; plays a shanty → **9**; dances → **3**; staggers, drunk → **23**; a laugh, a cheer → **4**.

### Rocket League's crowd: a goal

- **There:** sits, stands up (`sit`, `stand`); points, waves (11f); cheers: today his hands at his head (`pose: 'cheer'`).
- **Missing:** jumps, claps, head in his hands, the wave → **4**; a scarf, a flag, a sign held up → **11**; a drum, a horn → **9**; hugs who is beside him, slaps his hand → **13**; a child on his shoulders → **10**; sways and sings → **3**; shivers in the stand → **6**.

### A school game: a lesson, a break, the ball

- **There:** sits, reads (`sit`, `read`); puts his hand up (`pose: 'wave'`); passes a note (`give`); throws a paper ball (`aim`); cycles (`sit` and foot contacts); hides in a locker (`inside`); picks a lock (`kneelAt`); shoves past (`bump`); runs, looking back (`lookBack`); climbs the rope (`poles`).
- **Missing:** writes, at his desk and on the board; sprays a wall → **22**; catches → **12**; skateboards → **16**; mows the lawn → **5**; dances at the ball → **3**; plays in the band → **9**; laughs, weeps, leads the cheers → **4**; shakes hands, a high five, a hug → **13**; is helped up → **17**; a friend on his back → **10**; walks in a line, hand in hand → **18**; swaggers, sulks, marches → **23**.

### A zoo game: the round before the gates open, and after

- **There:** opens the cages (`operate`); carries a sack (19j); works the pump (`operate`); sweeps (`sweep`); leans on the rail (`leanOn`); points, eats an ice cream (11f, `eat`); rides (`sit`).
- **Missing:** the animals themselves → **7**; strokes, brushes, holds out food, carries a lamb, whistles → **2**; shovels the dung, nets a runaway → **1**; wheels the barrow → **5**; throws feed, washes the elephant → **8**; leads one on a rope, a child by the hand → **18**; claps → **4**; takes pictures → **24**; a balloon → **11**; a child on his shoulders → **10**.

---

## 7. Found on the way

- **On a seat, `kneelAt`, `workAt` and `leanOn` answer true and do nothing.** `_kwFree` (E:16784) asks for a dozen things that have the body and not for `seated`; the next step then drops the work. `drag` and `rap` answer false there, as they should. Repeat it: `node life/kneelseat.mjs`. (22 wants the work to go on; until then the answer should be false.)
- **`cheer` never lifts a hand over his head** (E:5685): `cheer.mjs`, `cheer-iso.png`. Emberdeep uses it for a boss's roar, an ascent and a new ring, so it wants a switch or a new name, not a change in place.
- **With the natural gait the figure's options `lift` and `swing` do nothing** and `hunch` and `lean` bend the trunk alone: `mood.mjs` measured the same foot (4.8 up), hand (6.9 ahead) and bob (1.5) with `lift` 9, `swing` 9 and `stride` 4 as with none.
- **`rig.play` gives a whole-body entry `until: 'move'` of its own** when it neither stays nor says (E:6899). It is the right default and a trap for a walk with a mood: such an entry says `until: null`.
- **From steeply above, what stands on the ground comes apart from his hands** (the figure is drawn taller than the world there: D263): the cart's handles and the hole he digs in `steep-top.png`. A builder draws both on the figure's scale (`MOV_tall`, 24-moves.js:822), as the yard does with what he carries.
- **The guide has a recipe for sports and none for a farm, a life or a party game** (AI_GUIDE.md:262; searched for crops, harvest, cooking).

## 8. Looked at and left out

| What | Why |
|---|---|
| a clap before the chest, a hand at the chin, a stamp, calling through two hands | drawn (`feel2-iso.png`, `animals-iso.png`): they do not read |
| a bicycle, a bat's swing, sitting on the ground | there already (part 5) |
| shooing with both arms, a thumb up, a salute, hands together in prayer, a yawn | a table each of 11f, today, by whoever wants one; not a gap |
| a jumping rope, hopscotch, a sack race, a three-legged race, a limbo, a hula hoop | one minigame each |
| a pole vault over a stream, a shot out of a cannon | one game each; the jump and the throw are there |
| shooting from the saddle | `aim` says no on a seat (19a, E:17513): a true gap, but of fighting, not of this field |
| brushing teeth, typing, telephoning, flipping coins | not seen at this size, as the plan says |
| a swing in a playground, a see-saw | a seat on a thing that moves; only the legs' kick is missing |
| getting dressed | the outfit changes, and that is the picture |

## 9. What each owes Emberdeep

- **Emberdeep has its own controller.** A move comes in as a pose or as a hero action of `24-moves.js`, never as `E.Mover`'s (HANDOFF-MOVES.md:197). So of each gap above the pose carries over and the rule is written again there.
- **Three bodies, two of them no person** (HANDOFF-MOVES.md:180): Codex is a folio with two gauntlets and no legs, Dan goes on reversed knees. Every new word of the state is a line in their rigs and a row of `CHAR_STATES` (18-characters.js). Kind to all three: 5, 8, 10, 11, 12, 15 (hands, or a thing between two hands: they answer `hold` already). Hard on Codex: 3, 14, 16, 20, whose picture is legs.
- **No button is free on a pad** but the use key by a prompt (HANDOFF-MOVES.md:197-200). Good: nearly all of these are "come to a thing and press".
- **Every word a scalar, 0 to 1, so that it travels online by itself** (HANDOFF-MOVES.md:189-192); a hand on a point travels as four numbers (11j, E:7938).
- The sibling maps came to some of these from the other side, with where each would go in code: `ed-levels.md` part 12 (a light carried, a slide on the ice, the cart ridden), `ed-town.md` part 9 (Duchess caught, the tavern). `engine-vs-playground.md` scores tools 6, cold 4 and dances 3 where I have 9, 8 and 8: it starts from what the clips hold, I from what the games ask.

## 10. Where they could stand in the yard

Four places, each with several stations, and most of what they need stands there today:

| Place | What stands there now | What it would try |
|---|---|---|
| **The farm**, in the cottage's garden and south of it | the pump, the sacks, the fence | 1, 5, 7 (a paddock), 8, 14, 18 (the cow), 2 |
| **The fairground**, a new ground beside it | - | 3, 4, 9 (a stage with the beat on its boards), 12 (a green, nine pins), 13, 15 (a tug over a puddle) |
| **Winter**, round the rink and the hills | the rink, the icy slope, the slide and its lip | 6 (snow, a brazier), 16, 5's snowball |
| **The pond** | the raft, the bank, the current | 20, 19 (his breath spent), 6 (wet) |

And in the street the people themselves: 23 (a walk each), 13, 17, 18 (a lost child).

## 11. The pictures, and how to draw more

Each row of a sheet is one mock from its start to its end, first turned to the camera, then away. Size 1, the isometric view, three times as large as the screen shows it.

| Picture | Holds |
|---|---|
| `farm-iso.png` | the engine's `twohand` today, hoe, dig |
| `farm2-iso.png` | water (its drops missing: see the next), sow, pull up (its root missing) |
| `carts-iso.png` | push a cart, pull a cart, roll a ball, water, pull up |
| `animals-iso.png` | pet a dog, pet a cow, coax, call |
| `people-iso.png`, `people2-iso.png` | help up, high five, hug, lead by the hand; on his back, a log, a dance for two |
| `pairs-across.png` | the pairs, turned across the view |
| `weather-iso.png` | shiver, warm hands, wipe the brow, shake off |
| `boards-iso.png` | board, skate, sledge |
| `ball-iso.png` | catch, bat, bounce, bowl |
| `feel-iso.png`, `feel2-iso.png`, `cheer-iso.png` | joy, grief, laughter, despair; clap, stamp, think, groove, jig; today's cheer beside joy, the knee slide, today's wave |
| `rope-music-iso.png` | haul, lute, flute, drum, horn |
| `boats-iso.png` | pole, paddle, helm, bicycle |
| `held-iso.png` | a torch, an umbrella, a net, a bucket, a spyglass, an animal on a rope |
| `walks-iso.png` | skip, march, stagger, tiptoe, a stick, a sulk (in place) |
| `other-iso.png`, `last-iso.png` | cower, shock, drown, a leg up, the keeper, the knee slide; a wall, a scythe, frozen, a desk, a cat in the arms |
| `now-iso.png` | the engine's own words today: pedals, a seat on the ground, sit, doze, a flat two-handed swing, kneeling work, pull |
| `steep-top.png`, `steep-3q.png` | twelve of them from above and three-quarter |
| `side-now.png`, `side-new.png` | from the side: today's drink, read, bow, wave, sit, kneeling work; hoe, a tall animal, jig, joy, lute, help up, hug, haul, a torch, shiver |

`node shot.mjs <out.png> <view> <mock,mock,...> [size] [facings in radians]` in that folder draws a sheet with the engine from the repository (a page opened from a file, no server, nothing written to the repository). A mock is one `def(name, seconds, loops, pose)` in `mocks.js`; `stand()`, `arm()` and `leg()` there place a trunk, a hand, a foot. They are drawings to judge by, not engine code: no action's timing, contact or cloth is finished.

## 12. Not checked

- **In motion.** I looked at sheets of seven moments, not at films. The groove, the shiver and the mood walks live by their movement and may read better, or worse.
- Pairs other than helping up, in the steep views; the side view for sixteen of them only; none of it in the brawler's; only size 1, one build, one outfit. Codex's and Dan's bodies not at all.
- **The sizes** are judged from how the two plans' items came out, not from a trial.
- How often each game of part 6 uses a motion: the walks are from knowledge of the games, not from playing them.
- The headers of 17r to 17z, 19 to 19d, 19f to 19h, 19k, 19l and 19p: their rows on the card only.
- Emberdeep's balance, its autopilot and its suites against any idea here; whether the ideas suit its pace is for the Emberdeep maps.
- The 3D engine's games. `DESIGN.md` beyond its registries, plan of depths, floor tags and hero parts.

