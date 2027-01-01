# Changelog

What each release changed. The version changes at a release (a hand-in to 52in1, or when the owner asks), not at every
merge: `node tools/version.mjs X.Y.Z` writes the number everywhere and opens its section here, written from the merges
since the last release (`git log --oneline`). Every version before 0.180.0, one section a merge, is in git:
`git show d7663b5d519a7541b638c0926e997f9742591919:CHANGELOG.md`.

## 0.187.0 (2027-01-01)

Emberdeep now takes a hero from one device to another. Open the same game on 52in1 with the same account and
choose Continue. A game played offline still saves on that device.

- **Saves.** Each of the three heroes and each local guest has a slot. Older slots open where they did before.
  Personal bests and permanent town rewards survive a deliberate fresh start. A damaged or newer save waits
  for permission before replacement. The second device keeps its own controls, graphics, sound and language.
  If the device refuses a save, you can play on and a guest can rejoin until you close the page. A warning tells
  you when you would be leaving without a save.
- **Multiplayer.** A guest's unevenly delivered inputs play out at their original spacing. Other players take up
  their new room sooner. A short hitch in the display no longer asks a remote hero to make up every step at once.
  A torch leaves the throwing hand on the swing. A climber's feet settle on the same floor for everyone.
- **The fight.** Look for a marked knee. Tap to finish, hold and let go to throw. Codex can close from quill
  range. Climb a spent giant and fight from its back. The Cinder King braces with his blade. A close camera
  keeps each rider with the blow, including on a split screen. Wild beasts, sleeping packs, doors and gates
  have their own answers to a fight.
- **The descent.** Find the books of Ember Guard, Batter and Shield Ride, then the Silk Hook. Pull a shield
  away, draw a friend to safety, run along a wall or swing across a chasm. Bring a pillar down, haul the Brood
  Mother out of the dark, work the gears, turn a table into cover or hold a door.
- **Emberhold.** Bring eight lost delvers home. Pull a friend to their feet and celebrate a victory together.
  Eat at the Last Coal, take on Varr, dance, hang a trophy, strike hot steel and try the result on the straw man.
- **Builds and shows.** Make a throw, parry, vault or ride the heart of a build. Six powers, two uniques and
  three paths of stars support those choices. The Gallery, ten new clips and three quick challenges show them
  in play. Existing balance values and the `?moves=off` option stay in place.
- **For builders.** The Playground's farm, works, green and Spring Court bring it to 131 stations. The yard
  checks account for 429 engine names. The shared-world module paces inputs by default for predicted avatars.
  The play file uses the 52in1 session client 1.6.0 and Saves v1.

## 0.186.0 (2026-12-23)

Emberdeep is played with the hands: a foe on its knees is finished or thrown, chests open, bridges fall, light is carried,
a dog comes along. Its menus are in its own pixels, and it is seen from three sides, one of them new. 31 merges since the
build of 0.185.0. **A new game no longer opens in the town: it falls straight into depth 1**, and the town is the hero's first
homecoming. No old number of the balance was tuned; `?moves=off` plays without the hands (not the game of before: its
levels are others now).

- **Emberdeep, the first minutes**: the first two depths are laid out by hand, without a word of text (his keys show where he
  looks, each until he has pressed it once): a lit chest where he lands, foes that kneel instead of dying, a fire that runs
  from keg to keg to a wall with light behind it, a tome that gives a skill nobody can buy, and at the end a giant who takes
  hold of him and can be climbed and ridden. The first homecoming is the whole town in a ring round him.
- **Emberdeep, the fight**: a foe that can be had sinks to its knees with the key over it: a tap finishes it (24 ways, by the
  place, the foe and the weapon), held it is lifted overhead and thrown into its pack. Every foe falls by what struck it. What
  ails a body is seen on it: statues in ice, reeling, burning, wet, afraid. The dodge answers the room (over a low wall, a
  backflip off a tall one, a slide on ice), and the third blow of a chain answers the stick.
- **Emberdeep, the depths**: chests, barred, cursed, and from depth 3 some that bite; barrels, crates and pots that burst; altars;
  rope bridges that come down with whoever is on them; an ore cart, chains and cages; the blade driven into a rune; a lantern to
  carry and throw; a sluice to wind; seven depths with a shape of their own; the way down is a leap into the waystone, and each
  depth has its own landing. From depth 2 on a stray dog that comes along for good, wolves that hunt as a pack, a boar, a
  pack's banner to pull out of the ground.
- **Emberdeep, the town**: its people talk with their hands and have a life of their own; a wheel of feelings (the use button
  held where there is nothing to use; EMOTE by touch) has him wave, bow, dance or sit, and they answer.
- **Three views**, everywhere: isometric, top-down and **from the side**, which is new: the world is cut open where the hero
  stands, so nothing in front hides him, and up and down still walk him through it. The three-quarter and the brawler view are
  gone from the engine, Emberdeep, the playground and the Asset Lab.
- **Menus**: Settings (a new layout; a search that knows a player's words: "dog", "fps", "god mode") and the character select are
  drawn in the game's own pixels, for a mouse, the keys, a pad and a finger. The title: Continue (once there is a game), New
  Game, which leads to the character select, Proving Grounds, Playground, Multiplayer, Gallery, Settings.
- **The playground** (on the title now) is one yard, with a farm, a fair, a gorge, a range, a sand ring and a row of fourteen
  things that ail him; 73 stations; and charades: a hat full of cards, the stage, and a crowd that guesses. Its side course went.
- **Gone**: the Mocap Lab and every captured clip nothing plays (36 stay: `docs/CLIPS.md`), its importers, the To check cards
  and the Notice Board.
- **Engine, the figure and what it does** (off until a game asks; a game that says none of it draws the same figure to the bit):
  falls and deaths by what struck him, finishers and the throw (25 to 27), eighteen ailments (28), a second hand for a shield, a
  blade or a torch, gestures with the whole body, holds and mounts (31), animals, tools, heavy things (34), other ways along,
  friends, every ground verb from the side (37), a ball caught out of the air (38). The names: `API.md`, `API-INDEX.md`.
- **Engine, the side view of a tile map** (13g): `view: 'side'` on an `E.TileMap`; `r.cut`, `map.cutAt`, `map.air`, `map.haze`,
  `map.laid`; `{ gives: true }` for scenery that is not to hide him; `r.shows(x, y, z)`. A game that used `threequarter` or
  `brawler` makes the view itself: `new E.View(id, label, yaw, pitch, scale, zBoost)` (`API.md`, Views). `r.actor`'s `own`:
  a drawing that rubs out or tints what it finds gets a picture of its own.
- **Mended before it went out**, of what six critics found in it: a body that climbed out of the floor left 155 KB behind for
  good; with outlines off foes rubbed holes into the floor; a cape shot across the screen in a gust; another's throw put an error
  box on the guests' screens in versus; Pip stood in the portal; a finger could not stroke the dog, and a light carried for five
  seconds was thrown through the wheel; every held-back tip came at once in depth 3; a second player read raw tags off the
  first tome; in a split both players' keys stood over one foe. And a mouse at rest no longer takes the focus from the keys.
- **What it costs**: there is more in it. The middle frame's work, against 0.185.0 (`tools/bench.mjs`, one run on a desktop with other
  work on it): the town 3.4 -> 4.0 ms, depth 1 4.2 -> 4.4, depth 5 4.0 -> 5.1; the title is there a tenth of a second later from a
  disk and about half a second over a slow line. The play file is 12.6 MB, where it was 11.7.
- **Tools**: a test file a station (`tools/stations/`), sixty suites for what hands do (`tools/hands/`), any move filmed for the three
  heroes in the three views (`tools/move-film.mjs`), and a check of what a shared world's copies move for themselves
  (`hub-sim --purity`).

## 0.185.0 (2026-12-22)

Emberdeep's frames are three to nearly five times lighter than in 0.184.0, it opens faster, and it no longer fills a
phone's memory when the hero falls; the playground's animations are mended, every finding of their audit; the 3D kits
open from a disk. 11 merges since the build of 0.184.0. How the game plays, its balance and its look are as they were.

- **Emberdeep, faster** (#514, #523; measured with `node tools/bench.mjs --against` the build of 0.184.0): a frame's
  work on a desktop, the middle one: the town 9.6 -> 2.9 ms, depth 1 10.4 -> 3.3, depth 9 18.9 -> 6.3, a wave of a
  hundred foes 26 -> 5.5; the longest frame on the way into a place 350-570 -> 50-100 ms. On a phone's screen with the
  page slowed four times depth 5 holds 60 frames a second and depth 9 has 40, and the way from the title into town
  stands still for a sixth of a second.
- **Emberdeep, a leak**: every fall of the hero left some 150 MB behind for good (each wall block, prop and shape kept
  at every zoom of the camera's lean-in), so a phone's browser could give the page up after a few. Six falls took the
  browser from 340 MB to 1.2 GB; now it stays at some 310, and the lean-in is smooth.
- **Emberdeep, what shows**: a tree, a post or a tall wall whose foot is just under the screen's edge is there, where it
  came in late; monsters that only stand or walk move their limbs sixty times a second, whatever the screen's rate.
- **The start**: the play file's engine runs as soon as its part of the file is in, while the rest is on its way; over a
  quarter less to fetch before the title (1,736 -> 1,254 KB); no loading step of the game's own.
- **Engine, how a frame is made** (section 4b): in memory, handed to the browser once a frame. Canvas lighting is added
  up a row at a time, in whole numbers; floors are baked in squares as the camera comes to them; GPU lighting starts the
  first time it is switched on. `new E.Game({ memory: false })` (`?memory=off` on Emberdeep) goes back to the browser's
  canvases, which also draw where a browser alters what a page reads from them.
- **Engine, new**: `r.ahead(fn, { x, y, z, zoom, ms })`, the next place's pictures made before he comes to it, a few
  milliseconds a frame, and `r.late`; a zoom that glides is drawn from pictures made for one close by. A game whose boot
  has no steps starts once the script that calls `start()` has ended (`game.booted` as before).
- **Engine, the figure**: with `E.style.frame` on (the playground has it), a vault puts a hand on the wall's top and
  swings the legs round it, nothing of him in the wall, and a figure hanging by its hands stays on them however fast its
  body rises.
- **Emberdeep, the playground**: the side course's rope ends in his fists and the glider's sail hangs from his hands, at
  every size; the bench shows every action it plays, on a button, a crank or a door put before him, or says what it
  needs; Y, G and N leave no blow going; the zip line, the fishing float, the boat and the saddle fit him in every view;
  the bow is out of the hand that is wanted, he drinks from a flask and eats an apple, an arrow and a ball start at his
  hand at every size, and the lantern goes from hand to hand at all four; no word stands over the move it names.
- **The 3D kits** (3D action, the 3D shooter) carry three.js and Rapier in the page, so they open by a double-click; 3D
  starts in a browser without WebGPU too.
- **When something fails**, the error screen says the cause first and in plain words: a script the page lost, and why (a
  page opened from a disk, a file missing on the server), then the first real error; in Firefox and Safari too.
- **Tools**: `tools/bench.mjs` (frames, places, turns, falls, the start; `--phone`, `--rate`, `--profile`); a suite that
  holds the frame in memory to the browser's own drawing (`tools/memory-test.mjs`); 52in1's catalogue checker as it is
  today (a game may be up to 100 MiB there).

## 0.184.0 (2026-12-21)

The everyday moves (`docs/HANDOFF-EVERYDAY.md`: every item built but F1, doors and seats for the side view, which waits
for a game that needs them), each reviewed and its faults mended before it landed: 23 merges since the build of 0.183.0.
Like the moves before them, the new ones change nothing a game already shows until it uses them; Emberdeep's own game is
as it was.

- **Emberdeep, the playground**: a cottage south of the yard's back lane (the yard grows from 58 rows to 80), with a
  kitchen, a hall with stairs up to a landing and a trapdoor with a ladder down through it, a bedroom and a garden, and a
  station for each new move (`#playground/yard/<hero>/new/<station>`): `meal` (a meal at the laid table, seated), `hands`
  (hands full), `chair`, `table`, `stairs`, `drawers`, `cupboard`, `shelf`, `curtains`, `blind`, `window`, `candle`,
  `hearth`, `bed`, `trapdoor`, `counter`, `lean`, `sweep`, `pump`, `gestures`, `knock`, `drag`, `hide` and `sneak`.
- **Engine, sitting and lying**: seated, his arms are his own (a drink, a bite, a book, a point, a nod show over the seat);
  a seat on the floor is walked up to from its front, round its solid, and sat back onto; the chair at a table pulled out by
  its back, stepped into and tucked in under him; a bed (a seat with `lie`): sat on at its side, turned onto and lain along
  on his back, up again the same way.
- **Engine, the hands**: with one thing in a hand the other works what one hand works and he sits down with it; with both
  arms full a door is shouldered open; into a drawer and out with the thing, and back (`hero.reach`); a cupboard's and a
  wardrobe's light leaves; curtains parted by both hands and a blind pulled down by its hem; a casement swung in by its
  latch and a sash lifted by both hands; a candle and a hearth lit and put out by a hand; work standing at a counter
  (`hero.workAt`); a hand pump, stroke after stroke under one hand; a broom, both hands on its handle, swept side to side
  as he walks (the `sweep` gesture).
- **Engine, the house**: stairs ready to use (`map.stairs`, the core library's stairs, the body's `stairs` switch); a hatch
  with `hole` opens the way down through a raised floor and is floor shut, its ladder taken feet first and left head first.
- **Engine, people and stealth**: four greetings (a wave, a nod, a beckon and a bow); a knock (`hero.rap`); leaning on a
  top or against a wall (`hero.leanOn`); dragging a sack or a body (`hero.drag`); hiding inside a wardrobe (a seat's
  `inside`: hidden, unseen by `map.sight` and `E.sees`); a door opened a crack (`operate(door, { crack: true })`) and an
  ear to it (the `listen` gesture). A gesture of the side's own arm played with the left hand is mirrored whole, its lean
  and its head's turn too.
- **A press of the use button is never lost**, however early on the run up to a thing it comes. Engine: a seat he walks to
  is sat on from as far off as the button offers it (its `reach` is 40 where none is given); on his way he picks a side
  that is open, and stops at a drop; kneeling, at work and leaning, the stick still held from the walk up waits until it
  is let go of or pushed another way. In the yard he takes the last steps to a ride, a piece of work, a thing to pick up
  and the wardrobe himself, at half his size and at twice it too, never off a top or into deep water.

## 0.183.0 (2026-12-20)

The hero's moves, finished (`docs/HANDOFF-MOVES.md`: every item built; what is left are the owner's own calls), and the
faults found after: 8 merges since the build of 0.182.0. Like the moves before them, the new ones are behind switches and
change nothing until a game turns them on; the playground has them on.

- **Emberdeep, the playground**: one run round the whole yard, with arrows painted on the ground
  (`#playground/yard/wanderer/new/circuit`, any hero, some 25 seconds at a sprint). South of the yard a house, a street and
  a range, with a station for each of the eleven newest moves: doors pushed, pulled, slid, locked and burst, a crank, a
  drawer, a lock, a parcel set on a table, a book to read, kneeling to work, people to bump into, a cannon that startles and
  a dog that makes him look back, a sparring partner to block, walls to take cover behind, a bow on the move, a cart, a
  horse, a boat and a bench. His steps and landings are heard by the floor under him, and START AS sets his weight and his
  size.
- **Engine, the figure**: he drinks and eats (the hand to the mouth, the head back or down to the bite); still in deep water
  he treads it, upright, arms wide on the surface; with the stick held, the end of a climb, a vault, a roll or a slide is
  already the run (`riseRunning`, on in the yard).
- **Engine, the ground views' body**: round an outer corner, hanging from a lip or climbing any wall, he goes round at his
  own pace, as far off it as he holds on, never through it; climbing, with the stick held to one side of the screen he no
  longer flickers between two faces at a tower's far corners. A long solid shape (a door's leaf, a fence, a counter) is
  drawn in order along its whole length. A crank or a drawer is taken on the move, and `setDown` puts the whole of a thing
  on a table. Mended too: a climber the game moves elsewhere lets go; a climb from partway up a slope, a ledge under a low
  beam, a breakfall into water he swims in, a jump pressed in the swing onto a lip.
- **Engine, where a shot leaves from**: `hand()`, `tip()` and `head()` are the body's own in a game step, the same whatever
  the camera and whether the figure has been drawn (a host's copy in a shared world never is); while a frame is drawn they
  are where the picture has them. On a hill the aimed hand is the one that is seen (it was up to 27 units under it).
- **Engine**: a malformed color draws magenta and warns; a scene's `propSize` ends with the scene; `input.hold('move')` and
  wall types frozen with `Object.freeze` mended; the 3D engine's gates and crouches mended; the manuals corrected.
- **Emberdeep**: the wyrm no longer skids away from the hero as it rears for its tail sweep, so the sweep can strike.
- **Tools**: a suite for climbing (`tools/moves/mover-climb.mjs`); the playground's suite in five shares; GitHub's machines
  share the suites evenly again; the pad's cursor has a check; 52in1's test files as they are today (its moments now show
  the next one's cue through its 3-2-1).

## 0.182.0 (2026-12-19)

The hero's moves (`docs/HANDOFF-MOVES.md`): 100 merges since 0.181.0, most of them one move each. Almost every one is behind a
switch of its own and changes nothing until a game turns it on; the playground has them on.

- **Emberdeep, the playground**: the yard is more than twice as big, and its stations have an address each
  (`#playground/yard/wanderer/new/hills`). New to try: hills to walk and slide down, ice, mud and oil, coals, wind, a belt and a
  current, beams to duck and crawl under, a shelf to sidle along and a gap to squeeze through, a pond with a depth, ladders, a
  wall to hang from, a drop garden, a trip wire, a swinging log, a measured wall, things to carry in one hand or both arms.
  For looking closely: slow motion and a step at a time, four views at once, the skeleton, a camera ring, his black shape, and a
  bench that plays any action. By touch: a Things button, and a sprint at the stick's rim.
- **Engine, the figure**: feet that stay where they came down, also on a hill and on what moves; hands and feet on a point of
  the world (a latch, a rung); a change of move that keeps its motion; several actions at once; small answers to a hit, a jolt,
  a wind; his weight in a start, a stop and a slope; the arms up for a lip in reach; poses for a bonk, a stumble, a slip, a
  plunge and more. The switch is `frame`.
- **Engine, the ground views' body**: slopes, slippery ground and water with a depth in the tile map; a jump as high as its
  button is held, landings by speed, steering in the air; ladders, a grip that slips, swimming under the surface; bracing,
  stumbling, the breakfall, hits by side and weight, a guard and a parry; the crouch slide, ducking, cover, sidling; carrying by
  weight, setting down, a blade drawn on the move; a seat to ride, aiming on the move; buttons, valves, cranks, drawers, locks
  and doors worked by hand.
- **Engine**: `rig.events`, what a figure did in a step (footsteps, landings, hands, beats), for a game's sounds and dust; a
  crowd's pictures in under half the time; quick slots, a wheel and one use button; gestures, reading, kneeling to work, a thing
  given and taken. One 2D edition: the agent edition is retired.
- **Engine, what a body is**: `mass`, `size` and `moves`, said once to either body: a heavy one is slower to set off, to stop and
  to turn, and lands deeper; a big one reaches as far as its arms do; a move left out of its list never starts. Nothing changes
  for a body that says none.
- **Engine, the side views**: five faults of the Platformer's footing mended, and it goes up and down a ramp on its own line. A
  stick pushed part way clings, kicks off and catches a ledge as the arrow keys do.
- **Emberdeep**: in versus, a roll the host has heard of saves him though it begins a step later. The cape and the hair go with a
  body that tilts or rolls.
- **Tools**: GitHub builds and commits the built files on main, and a green `tests` job is the gate for a merge; the suites take
  about a third of the time.

## 0.181.0 (2026-12-18)

- **Tools**: a change runs the suites it can break (D276, `docs/HANDOFF-LEAN2.md` stage 4): a doc selects only the suites
  that read it (an edit to Emberdeep's `DESIGN.md` now runs the four quick checks, not 33 jobs); an asset set only the
  kits that inline it; `package.json`'s scripts alone only the quick checks. On `test:changed` the slowest suites run a
  quick form (the hub, `hub-full` merged into it; the party simulation 44 minutes to 12; the attract mode 16 to 5),
  whole in `npm test`, on main and when their own files change. An engine edit's run goes from about 31 minutes to 21,
  an Emberdeep code edit's from 22 to 15.
- **Tools**: the 22 move suites are one, `moves` (`tools/moves/`, `npm run test:moves`); `--list` says how long a choice
  takes, on the measured minutes. Nothing is removed: every suite still guards something that stays.
- **Docs**: the plan's The suites: each suite's minutes, what it guards, what changed, and the kits' share, marked to go
  with them. The lean repo's second pass is done but for the owner's list (For the owner).

## 0.180.0 (2026-12-18)

- **Engine**: one page a kit (D275, `docs/HANDOFF-LEAN2.md` stage 3): the combined pages `dist/my-3d2dge.html` and
  `dist/my-3d2dge-3d.html` retire; the play file carries each kit's own page (`?play=shooter`, `?play=3d-action`,
  `?play=3d-shooter`) and the old addresses lead there; the families menus go. The kit diet goes (`tools/diet.mjs` and
  the build's `DIET`): a kit carries the whole minified engine, the shooter 346k tokens, 3D action 367k, 3D shooter
  441k (the owner's word: the kits are not handoffs any more). A new engine section needs no row in the build.
- **Engine**: the five labs (arena, asset lab, mocap lab, perspective lab, stress test) take the minified core: 9.75 MB
  to 6.28 MB; Emberdeep keeps the readable engine.
- **Emberdeep**: the Workshop's anvil is the shooter's station and its door 3D action's; the 3D shooter stands beside the
  door. In the play file the kits' settings start fresh and three To check cards show untried again: their routes moved.
- **Tools**: the Codex pictures' tool (`tools/ed-codex-showcase.mjs`) and `tools/ed-balance.mjs` (D254) go; the suites
  check the old addresses land on their kits. The bulk data leaves default searches: the imported asset and mocap sets
  and the `.tsv` ledgers (`.ignore`), and the handoff package has an `.ignore` of its own: a broad `rg` reads 36% less
  in the repository and 96% less in the package; a named path or `rg -uu` still reads them.
- **Docs**: the Codex pictures (1.2 MB, the old body) go: README and `docs/CODEX.md` link the playground's yard, and no
  approved binary file is left. `docs/HANDOFF-LEAN2.md` gains For the owner: about 50 KB of core code nothing kept
  calls (tweens and scripts, weather, save slots, transitions, input sequences, gestures, picking, the free camera,
  `E.SpatialHash`, three 3D things), for his call. CLAUDE.md and a route no longer name what went.
