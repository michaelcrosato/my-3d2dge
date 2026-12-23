# Adding a playable character to Emberdeep

A playable character is one file.
It registers with `def('characters', id, spec)` (`src/emberdeep/18-characters.js`), and every place the game treats heroes differently asks that entry:
its body, starting skills and gear, save slot, stats, arrival, title pose, paper doll, captured clips.
No shared file changes. This page is the recipe, from a brief to a checked hero; the header of `18-characters.js` is the reference for every field.

## The loop

```
npm run new:character -- <id> [--body humanoid|custom] [--name "Ranger"] [--title "The Far-Sighted"]
npm run character:check -- <id> [--quick]     # after every change: syntax, build, the character test, the sheet
npm run test:changed                          # optional: the suites GitHub will run on your pull request (CLAUDE.md)
```

1. `new:character` writes `src/emberdeep/22-char-<id>.js`, a hero that already passes every check: an entry, a body (a dressed Humanoid, or a custom body that keeps the contract) and two skills of its own.
2. Change one thing (the brief, the look, a skill), then run `character:check` (`--quick` skips every shared skill and the phone while you iterate).
   Read its summary and the sheet image (`check-output/sheet-<id>.png`); open the test's screenshots (`check-output/character-<id>/`) only when something failed.
3. Play it: `examples/emberdeep.html?character=<id>#town`, or one gallery entry: `#gallery/poses/fall`, `#gallery/skills/<skill id>` (add `?view=topdown` to change the view).
   The playground puts him beside the others, as the game plays him and with the new moves: `#playground/yard/<id>/game` (G switches, N takes the next hero).
   For an animation, record a filmstrip: `node tools/filmstrip.mjs "examples/emberdeep.html?character=<id>#gallery/skills/<skill>" --seed 1 --steps "wait:200 rec:16:20"`.
   To judge one move, by its hands and feet and from every side, before it is in the game: `node tools/pose-strip.mjs <action or spec.js> --hero <id>` (its header is the manual).
   A move of the game's beside the other heroes', in the four views on one sheet, at the size a player sees it: `node tools/move-film.mjs ledge --hero wanderer,<id>` (its header has the rest; `--list` the names).

## 1. The brief, first

Write it before any code, in the entry's `desc` and `style` and the file's header comment. A brief that answers these keeps every later choice consistent:

- **Who**: who it is and why it goes down, in a sentence. The game has no story; a line is enough.
- **Silhouette**: three words that tell it from the Wanderer and Codex at 40 pixels tall (a hood and floating hands; a broad shield; a tail and a crouch).
- **Motion language**: how it moves and turns (grounded strides, a hover with inertia, quick hops), and how it dodges (a roll, a fold, a blink).
- **Combat**: its role and its starting skills as verbs (cleave, pin, pull, mark). One should hurt what stands in front of it; the character test checks that.
- **Palette**: three materials, each shaded with `E.tones(color)` (deep, shadow, base, light, highlight). Shadows lean cool and highlights warm by themselves.
- **Readability**: it must read at game scale in all four of the game's views (iso, three-quarter, top-down, brawler) on every theme's floor. The sheet measures this.

## 2. Pick the body

| | `--body humanoid` (the default) | `--body custom` |
|---|---|---|
| What it is | The engine's `E.Humanoid`, dressed with the entry's `look` (build, outfit, hair, hat, armor, colors) under the gear | A class of your own, drawn with `px` and `E.tones`, that keeps the body contract |
| What it gets for free | Every move of `E.MOVES`, every pose, IK legs and arms, cloth cape and hair, captured clips, the somersault dodge, the IK potion, the wounded hunch, weapon trails, portraits | Nothing: it animates everything itself (`ownLayers: true`) |
| What it costs | A `look` and a `kit`: tens of lines | A body: Codex's is about 990 lines (its file's formatter puts one argument on a line), Dan's about 310 |
| Pick it when | The hero is a person | The hero is not a person (a book, a wisp, a beast), or the body is the point |

## 3. The entry

`def('characters', id, spec)` in your file.
The required fields are `name`, `title`, `color`, `desc`, `style`, `skills` (1 to 6 starting skill ids, slotted LMB, RMB, then 1-4) and the movement numbers `speed`, `acceleration`, `dodgeTime`,
`dodgeSpeed` (the Wanderer: 84, 1000, .27, 255).
Every hook is optional and falls back to the Wanderer's behavior:

| Field | What it changes |
|---|---|
| `look` | Its Humanoid look under the gear (any `E.Humanoid` option and `colors`); the Echo and paper doll wear it too |
| `rig(h, look, over)` | Its body: return a custom rig (`over` carries the Echo's spectral colors, for a body that wants them) |
| `ownLayers: true` | It animates its own dodge, potion and wounds (the Wanderer's layers would bend a Humanoid's joints) |
| `poses: { row: pose }` | A custom body's own poses for the moves, by the ids of their rows (the hero's moves, below) |
| `ghostFields: [names]` | The hero's own fields its body reads (Dan: `['brood']`), sent with a 52in1 ghost race's frames so its ghost on the other copies wears them; the body is otherwise posed from its rig state alone (`98-hub.js`) |
| `clips: false` | No captured clips (a Humanoid hero plays the HERO set's moments by default) |
| `head`, `r` | How tall it is (bars and effects sit there) and its collision radius (26 and 4.5) |
| `aloft` | For a body of its own (no `Humanoid`): how high it holds a foe or a friend over its head, clear of all that is up there (`head` and 4 without it; Codex, with a halo, 43) |
| `mass`, `moves: [names]` | How heavy it is (1) and the moves its body has a pose for (left out: all), where the engine's bodies wear it, in the playground's new version: the engine's section 11m. Its rig eases by `dt / Math.sqrt(s.mass \|\| 1)`. The game's own hero reads neither, so `checkRig` asks for every state whatever they say |
| `stats(h, add)` | Flat bonuses: `add('ember', 25)` (stat names: `15-stats.js`) |
| `prime(h)` | Fill its own resource for a cast outside real play: the gallery's demos, Tools' unlimited resources and the character test call it (Dan: a ripe brood) |
| `init(h)` | Fields of its own on every new or loaded hero (Codex: its manuscript pages) |
| `kit(h)` | Its starting gear, over the shared kit (longsword, tunic, shoes, cape) |
| `dropIn(h, from)` | Its own arrival in town, in the Proving Grounds and as a friend joins (returns an action, see `20-hero.js`); without one, on a knee and a hand. Into a depth its theme lands it (`58-way-down.js`): a Humanoid as the Wanderer; a body of its own by its id in each `def('landings', ...)`, as Codex and Dan. The leap (`leapIn`) takes it right under the floor |
| `titlePose(t)` | Its rig state over the title screen's 12 s loop |
| `preview(h, part, t)` | Extra rig state for the character menu's preview (part 0 idle, 1 run, 2 dodge, 3 cast) |
| `titleZoom`, `dollHeight` | Framing on the title ([1.05, 1.75]) and on the paper doll (31) |
| `menuNotes(el, C)` | Extra lines in the character menu |
| `saveKey` | Its save slot (default `ed:save:<id>`) |

Its own rules (a resource, a passive) go in its file as `BUS.on(...)` listeners that check `h.character === '<id>'`, the way Codex's manuscript pages do in `29-codex-skills.js`.

## 4. A custom body

The body contract is the comment block at the top of `18-characters.js`: `update(dt, s)`, `draw(g, ox, oy, view)`, `drawSmear(r)`, `drawPortrait(g, x, y, size)`, `kick(v)`, `hand(side)`, `head()`, `tip()`,
`worldOffset(p)`, joints `J` (at least `hipC`, `shC`, `head`, `handL`, `handR`, `bladeDir`), options `o` (at least `size`), colors `C`, `x, y, z, facing, t, phase`, and `headYaw` (the hero's moves, below).
`__ed.checkRig('<id>')` drives it through every state and view and names what is missing; the character test runs it first.

What makes a custom body look like it belongs:

- **Ease every weight.** Each state (`dash`, `down`, `pose`, `attack`) moves a number toward its target with `approach(w, target, dt * rate)`, and the joints are built from those numbers.
  A pose that sets a joint directly snaps, and the sheet flags it as a pop.
- **Project through the view.**
  Points in its own frame go through `worldOffset`, then `view.p(...)`; use `E.charView(view)` so faces stay readable in steep views, and keep it in `this.lastView` (held items and effects use it).
- **Sort its parts** by `view.depth(...)` and draw far to near, so an arm passes behind the body when it turns away.
- **Pixel rules**: only `px.*` and the engine's primitives, whole pixels, `E.tones` for every material. No `ctx.arc`, no gradients.
- **Stand each part off the next.**
  A body painted part over part in neighboring tones reads as one mass at 45 pixels.
  Put each part down first a pixel wider in its own deepest tone (`E.tones(c).deep`), then in its color: where an arm crosses the chest, that pixel is the line between them.
  Shade the underside and light the top of every limb (`DanRig.draw`'s `cap`; `docs/DAN.md`, "Reading at game scale").
- **Keep bones rigid.** Solve a limb with `E.ik3` (a hip to a hock, a shoulder to a wrist) and build a spine as one length at an angle, then list those pairs in `rig.bones` (`[['hipL', 'kneeL'], ...]`):
  the sheet measures exactly those for stretching.
  A Humanoid's limbs are measured without it; a custom body that lists none has nothing measured.
- **Blend directions as angles.** A blade's direction blended as a vector passes through zero when two poses point opposite ways and flips; blend its pitch and yaw instead (`DanRig` does).
- **Swing on a spring.** A strike's wind-up, sweep and recovery driven through a critically damped spring gathers speed and settles instead of jumping a frame where one phase hands over to the next.
- Start from the template (`--body custom`), from `CodexRig` in `21-codex.js` (a floating body) or from `DanRig` in `22-char-dan.js` (a beast on reverse-kneed legs with a tail).

**The hero's moves** reach every body as words of the rig state: a number, true, a short word.
Each is one row, `def('moves', id, { ... })`, in the file of whoever made the move; `18-characters.js` ("one row a move") has the manual, the names a pose is made of, and a row to copy.
A Humanoid wears them by itself (the engine's). For a custom body:

- **It is never still.** Where it has no pose for a move, its body is told the nearest that every body has (the row's `like`: a crouch, a flinch, a sit).
- **It gets its own as you go**: in its entry, `poses: { cold: { hands: [4, 1, 20], shake: .3 }, vault: [[0, { ... }], [1, { ... }]] }`, by the row's id (`REG.moves` has them all: struck, lie_face, cold, vault, seat ...; how it dies, by what kills it and from where: die_back, die_face, die_side, die_burnt, die_worn, die_stiff, die_heap, die_blown, and get_up_by).
  A pose says where its parts go, or in `add` what is added to where they are; numbers, keys along the move's number, or a function.
  Codex's and Dan's, in the rows themselves, are two to look at: the gallery and `npm run character:check -- codex` draw them.
- **Its update asks for them**, as the template's does: `rowStill` (caught in ice, it is held as it was), then `rowStep`, whose state it goes by from there on; then it lays each pose over the rest,
  the hands last and never through what they swing on, so that a skill leaves from where it would have (D174). A body that lifts its flask says with which hands (`rowStep`'s sixth argument).
  `this.names` lists the names it reads: `checkRig` holds every row to them, and tries each on the body, as it stands and in `add`, in a move's row and in an idle's.
- The first five are the idle's, in the template's entry: `stretch`, `foot_tap`, `teeter` (`rig.drop`: 1 the drop ahead, -1 behind, turned over smoothly), `balance`, `out_of_breath`.

These are the body's own code, for they go by a head's turn, a lip, a rope, a keg or the water (`24-moves.js`); each eased in and out like any other weight:

| Key | When | What it must show |
|---|---|---|
| `lookAt` | an unaware foe or a townsperson near him, a glance about, a drop or a bridge to look down at | the head turned there (`MOV_lookYaw(this, s)` and `MOV_lookPitch(this, s)` give the yaw and the pitch), and `this.headYaw` saying how far it is turned now. Only the head: never a hand or the tip, which skills fire from |
| `sit`, `doze` (with `sit`) | left alone in town where there is room | down on the floor; dozing, the head down and the eyes dim |
| `hold` ([ahead, up, half its width, its height] from the feet, world units) | a powder keg lifted and carried (G-2) | both hands (or what stands for them) at the keg: on its sides while it is low, under it or gripping its foot over the head. The game draws the keg between `hand('L')` and `hand('R')` (`MOV_kegAt`: its foot at the hands' height over the head, its middle there while it is low), so the hands are where it is held, never hidden under it |
| `toss` (0..1, with `hold`) | the keg thrown | the hands swung from over the head forward and down, the body thrown after them; the keg leaves them at .4 |
| `down` with `hurt` and `z` over 0 | a crushing blow throws him off his feet (G-2) | the knockdown in the air: a flinch while he flies, flat on his back once he lands (the knockdown's own pose) |
| `swim` with `afloat` (`stroke` 0..1; `room`: [ahead, behind]) | in deep water (G-3) | down in the water or skimming low over it, its surface at `z` 0: the hips at least 3 under where they stand, the body along its way, strokes as quick as `stroke`. `room` is how near a bank is to its middle each way (undefined past 26): a long body lies clear of it. What is under the surface is best drawn faint, beneath the rest (Dan's `draw`); the game adds the rings of its wake |
| `hang` with `hangZ` | hanging by a lip over the void (G-4), facing it | both hands (or what stands for them) on the lip, `hangZ` over its feet and just ahead of it, the body hanging from them, 8 under at least: `hangZ` is its whole height where the drop is toward the camera and about its chin where the floor stands before it, and there the head should show over the lip. The game hides what is under the floor behind it (`MOV_hideUnder`), and gives the climb `hang`, then `air` and `crouch` |
| `swing` (radians, + its feet toward its front; `swingMove: false` down a line) | on a rope, down a zip line (G-4) | both hands together on the rope, straight over its place and `this.gripZ` up (1.25 of its height without it), wherever its body is; the body hanging from them, turned about them by that angle |
| `reach` | about to take one (G-4) | the hands thrown up for it |
| `air` with `flail` | letting go of a lip, falling into the dark (G-4) | falling: the pose it has in the air does |

`checkRig` holds a body to every row, whoever made it: a move that leaves `hipC`, `shC`, `head`, `handL` and `handR` (and the feet, where it has them)
all within a unit of where the body stands without it is reported (`tap: the body stands as it does without the move: a move it ignores`;
the tap is measured against hands on hips, a doze against sitting, a balance against walking), so is a swim whose hips are not 3 under idle's (its joints alone may go under the floor:
the row's `below`), and so are hands more than 3 off the lip or the rope they hold, or hips not 8 under them (`rope swing: its hands are 12.9 off the rope`),
and so is a head that does not turn for a `lookAt` (`look about: the head does not turn (headYaw ...)`) or a hand or the tip that turns with it (`look about: hand('R') moves with the head`).
Let an action, a roll or a blow empty the weights of those that are its own code at once (the template's and Codex's and Dan's ease out at 30 a second then; a keg's `hold` and `toss` too, once it is gone from the state):
a skill leaves from the hand, and a pose still easing out would move the shot (D174; a skill pressed during the heave goes off as the throw ends, D175). `rowStep` does it for the rows.
The sheet draws every row, the gallery's POSES reel those with an entry in it, and the character test plays every row's stage.
The template answers each one minimally; make the answer its own (`docs/CODEX.md`, `docs/DAN.md`).

## 5. Skills

A skill is `def('skills', id, spec)`; the spec is documented at the top of `25-skills-core.js`.
Add `character: '<id>'` to keep it the hero's own.
The templates show the two common shapes: a melee swing (`swingAction` with an `E.Attack`, any move of `E.MOVES`) and a projectile (`FX.bolt` from `h.rig.hand('L')`).
`26-skills-melee.js` and `27-skills-spells.js` hold many more patterns (leaps, channels, novas, summons).
Give the autopilot what it needs: `tags` (melee, proj, aoe, channel, movement), `kind` (basic, core, mobility, ultimate) and, for a heal, `bot: { heal: .65 }`;
a skill that spends a resource of the hero's own says when it is worth casting with `bot: { ready: h => h.brood > 1 }`.

The basic attack has two lines more (`src/emberdeep/24b-step-and-blade.js`, DESIGN.md's Hands: the step and the blade). Its cast begins with `const own = STB_basic(h, ctx); if (own) return own;`: the lunge after a perfect dodge
and the cut out of a sprint (`STB_LUNGES`, `STB_FALLS`: how his body shows the lunge and the blow he comes down with; without an entry the Wanderer's lunge, and a skill that goes off as he lands).
A chain of three asks `STB_third(h, combo, WAYS)` before each press, `WAYS` his last blow toward the foe and away from it, and goes on by `again: (h, act, ctx) => STB_again(h, act, WAYS, ctx.held)`; one that has no chain counts its strokes (`STB_count`); either way its spec says `third: true`.

## 6. Reading the checks

**The character test** (`tools/ed-character-test.mjs`) fails with the reason in one line. It checks that:
- the entry is complete and the body keeps the contract;
- the hero is picked in the menu and saves to its own slot, and survives a reload;
- it moves and dodges;
- its starting skills cast and one of them hurts;
- every shared skill works with its body, and its Echo has its body;
- it shows on the paper doll;
- it drops into a depth, drinks, is knocked down, dies and is revived;
- it takes the moves: knocked off its feet, a keg lifted, carried and thrown, a canal swum, and every move whose row has a stage (`MOV.stages()`), its hands where they hold;
- it plays in every view, on the title and in the gallery, and on a phone held upright;
- the game throws no error and the engine prints no warning.

`--only moves,void` does the checks named and what they stand on, in seconds (its header has their names).

**The sheet** (`tools/ed-sheet.mjs`) is one image: every state in every view, a turnaround, and game scale on each theme's floor. Its numbers and what to do about each:

| It says | Do this |
|---|---|
| a pop: a joint jumps far in one step (against the steps around it: a fast, steady sweep is not one) | Ease that pose's weight instead of setting the joint |
| its feet slide while it stands | Keep the feet still in idle; sway the hips instead |
| a joint goes under the floor | Clamp it (`Math.max(1, z)`) or lift the pose |
| a bone stretches | Solve the limb with `E.ik3` so its length holds |
| it nearly vanishes in one view | Give it size or a shape in that view (top-down shows the head and shoulders) |
| a note: a Humanoid's limbs not measured in the moves' rows | Nothing: the hero's moves (stretch, sit, out of breath, ...) are the engine's own poses there (section 17g), which bend its arms and legs without `E.ik3`; a custom body's are its own and are measured |
| few colors | Shade each material with `E.tones` (3 to 5 tones) |
| only n% of it stands out on a floor | Lighten or darken a big area, or add a light trim or glow; the renderer's dark outline does not help on dark floors |

**Balance is the players'** (D254): give the hero numbers that feel right in the gallery and a depth, and leave it there.
Nobody measures him against the others or tunes him to them unless the owner asks; players set the game to themselves in Settings (Difficulty, Tuning), and people who played him say what should change.

## 7. Done

- [ ] The brief is in the file and in `desc` and `style`.
- [ ] `npm run character:check -- <id>` passes and the sheet has nothing left to look at that you did not choose.
- [ ] It looks right in all four views and plays well in the gallery and a depth.
- [ ] The pull request's `tests` job is green.
