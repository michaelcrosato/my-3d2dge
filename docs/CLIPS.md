# Motion clips: captured movement, played by name

The engine animates its figures with code: walking, running, jumping, attacking, climbing. A clip is for what code
animation has no answer to: a dance, a breakdancer's helicopter, somebody acting a bear, a cheer, sitting down. Clips are
captured or hand-animated movement stored as readable key poses, and they play on any `E.Humanoid`, at its own build, over
its own animation. The repository has 36, in one set (`src/mocap/sets/yard.js`, `MOCAP.YARD`), listed below: all
of them are played in Emberdeep's playground (twenty-one of them as charades, at the fair: `#playground/yard/wanderer/new/charades`)
and shown in its Gallery. A game loads the few it plays. Read this card whole before you play one.

## Play one

```html
<!-- after the engine, each a plain script: the format, the player, then a set -->
<script src="src/mocap/readable.js"></script>
<script src="src/mocap/mocap.js"></script>
<script src="src/mocap/sets/yard.js"></script>
```

```js
const rig = new E.Humanoid({ build: 'heroic' });
Mocap.drive(rig, MOCAP.YARD);                      // once: the rig can play this set's clips (rig.clips)
rig.clips.play('Victory');                         // a one-shot: fades in, plays once, lets go by itself
rig.clips.play('Interact', { mask: 'upper' });     // arms and chest only: the legs keep walking
rig.clips.play('Sitting_Enter', { hold: true });   // stays in its last pose until stop() or the next play
rig.clips.play('Sitting_Exit');                    // one clip into the next: it crosses over, no jump
rig.clips.stop();                                  // lets go: the rig's own animation takes the body back
rig.update(dt, hero.rigState());                   // as always: it also steps the clip, so there is no clock to keep
```

- **play(name, options):** speed (1), fade (seconds in, and across from the clip before it: .12; 0 = at once), out
  (seconds to let go: .2), loop (the clip's own; true goes round, false plays a loop once), hold, mask ('upper'), at
  (seconds into the clip to start from), blade (true: a held sword follows the clip's fist), until ('move': lets go when
  the body walks; or a function (state, rig) => true), then (what follows a one-shot: a name, [name, options] or a
  function), cues ([[seconds, fn], ...]: fn at that moment of the clip, every time round a loop).
- **Read back, instead of flags of your own:** `rig.clips.name` (the clip on the body, or null), `is(name)`, `playing`,
  `time`, `dur`, `done` (a one-shot reached its end), `w` (its weight, 0 to 1), `speed` (set it to change pace; 0 pauses).
- **play starts the clip over, every time it is called.** Call it once, when it should start: on a key press, or
  `if (!rig.clips.is('Salsa_Loop')) rig.clips.play('Salsa_Loop')`. Called every step, the clip stays on its first pose
  (the engine says so once in the console).
- **Or name it in the state, and it plays while it is named:** `rig.update(dt, hero.rigState({ clip: sitting ?
  'Sitting_Idle_Loop' : null }))` plays it when the name changes and lets go on null (`clip: [name, options]` for
  options). A one-shot played over the state's loop (`rig.clips.play('Head Nod')` while it sits) goes back into the loop.
- **A whole-body clip owns the body.** While it plays, do not walk the body (pass the Mover no input), or the figure
  slides: `hero.update(dt, map, rig.clips.is('Victory') ? {} : game.input)`. For a gesture the player may walk out of,
  `until: 'move'` lets go the moment the body walks. For something done while walking, `mask: 'upper'`.
  With the frame on (`E.style.frame = true` for a game, the rig's option or the state's `frame: true` for one figure) it never
  owns the body for good: it lets go by itself as the body walks, strikes, aims or casts, unless it has a mask, holds its
  last pose (`hold`), travels (a fifth of the hip height or more), or you gave an `until` (`null`: never). One the state
  names comes back as the body stands (not a one-shot that had run to its end). A clip you start as the body slides to a
  stop, such as a landing, needs `until: null`.
- **A clip can be an action** (`E.ACTIONS`, the engine's section 11c), with all an action has: a mask (one arm too), beats
  that are told as they begin, a rank, what ends it, the same picture on every screen:
  `E.ACTIONS.hello = Mocap.action(MOCAP.YARD, 'Wave_Hello', { mask: 'upper', until: 'jump' })`, then `hero.play('hello')`, or
  `rig.play('hello')` for a figure with no body. `side: -1` in the entry says the clip is a left-handed one; played for the
  other hand (`hero.play('hello', { side: -1 })`) it is the clip in a mirror. During a blow, an aim or a cast it never moves
  where the hand is read.
- **A clip that travels** (a bear's lumber, a robot's walk) moves its root. The player gives what it carried the body each
  step, `rig.clips.moved` ([forward, to its right], world units); add it to the body, turned by its facing:

```js
rig.update(dt, hero.rigState());
const [f, s] = rig.clips.moved;
if (f || s) { const c = Math.cos(hero.facing), n = Math.sin(hero.facing); hero.x += c * f - n * s; hero.y += n * f + c * s; map.collide(hero); }
```

- **A moment in a clip** (the hit of a swing, a foot landing, a hand on a lever) is a cue: `rig.clips.play('Interact',
  { cues: [[.6, () => door.open()]] })`. `tools/anim-strip.mjs` prints the moments worth a cue.
- **A wrong name throws**, and names the clips close to it: `no clip "Victroy" in the set YARD. Did you mean "Victory"?`.
  So does an option that is none, and a set that is not loaded.

## Find one

Read the list here, and see them move in Emberdeep's Gallery: its CLIPS reel plays each on the hero, with the line that
plays it (`examples/emberdeep.html#gallery/clips`; one of them, `#gallery/clips/yard:salsa_loop`). In code,
`Mocap.load(MOCAP.YARD).find('sit down')` searches the names, tags and descriptions, and `lib.names` is every name.

| clip | seconds | | what the body does |
|---|---|---|---|
| `Idle Listening` | 1.7 | loops | weight on one leg, a hand on the hip, the head cocked |
| `Idle_FoldArms_Loop` | 2.5 | loops | the arms folded, shifting its weight: waiting |
| `Idle_Talking` | 3.7 | loops | stands and talks with its hands |
| `Head Nod` | 0.9 | once | nods yes |
| `Wave_Hello` | 2.3 | once, travels | waves with a raised hand, swaying, and ends where it began |
| `Victory` | 1.7 | once | jumps up with a fist raised, and lands |
| `Land_Three_Point` | 1.4 | once | drops from above into a crouch, one hand on the ground |
| `Interact` | 2.0 | once | reaches out at chest height and works something: a lever, a door, a box |
| `Sitting_Enter` | 1.3 | once | sits down onto a seat |
| `Sitting_Idle_Loop` | 1.7 | loops | seated, at rest |
| `Sitting_Exit` | 1.0 | once | stands up from the seat |
| `Bow Pull Back` | 1.3 | once | raises a bow, nocks, and draws to the face |
| `Bow Release` | 0.5 | once | looses: the drawing hand springs back, the bow arm held out |
| `TreeChopping_Loop` | 1.0 | loops | swings an axe from over the shoulder into a trunk |
| `Fishing_Cast` | 3.0 | once | swings a rod back over the shoulder and casts |
| `Fishing_Reel` | 1.4 | loops | holds the rod out and turns the reel |
| `Fishing_Catch` | 2.0 | once | jerks the rod up and pulls the fish in |
| `Gorilla_Walk_Loop` | 0.9 | loops | hunched, knuckles low, a rolling heavy walk on the spot |
| `Frankenstein_Walk_Loop` | 2.5 | loops | stiff legs, arms straight out ahead, a lurching walk on the spot |
| `Zombie_Walk_Loop` | 1.4 | loops | slumped forward, one step dragged, on the spot |
| `Zombie_Rise` | 3.4 | once | flat on its back, an arm goes up, it sits, gets a foot under it and stands, hunched |
| `Zombie Yell` | 3.7 | once | leans into a roar, its hands drawn up, and slumps again |
| `Bear` | 6.0 | once, travels | lumbers bent double, and rears up with a paw out |
| `Monkey` | 6.0 | once, travels | scratches, looks about, hops round |
| `Dragon` | 6.0 | once, travels | arms for wings, a prowl and a roar |
| `Chicken` | 6.0 | once | elbows for wings, pecks and struts, a step out and back |
| `Ghost` | 6.0 | once, travels | glides, its arms floating up |
| `Robot` | 6.0 | once, travels | stiff, jerky steps, its arms in straight lines |
| `Breakdance_Helicopter` | 7.1 | once, travels | goes down on its hands, sweeps its legs round under it, and ends upside down |
| `Salsa_Loop` | 2.0 | loops | quick steps forward and back, the hips swaying |
| `Charleston_Loop` | 1.3 | loops | knees in and out, the arms swinging |
| `Dance Body Roll` | 6.5 | once | body rolls, waves of the arms, and a dip |
| `Dance Reach Hip` | 2.5 | once | hip pops, then one arm reaches high and points |
| `Jumping_Jacks_Loop` | 1.1 | loops | the feet apart as the arms swing overhead, and together again |
| `Pushup` | 1.5 | loops | push-ups, the body held straight |
| `Flying Forward Super` | 0.5 | loops | flies face down, both arms stretched ahead |

What a clip sits on or holds is the game's to draw: the seat, the bow, the axe, the rod. All are free to use in a game: those
of Quaternius and Mesh2Motion are CC0, those of the CMU motion capture database free for all uses. The set's header carries
the credit, each clip names its library (`src`), and a set you cut keeps both.

## See one, with no browser

```
node tools/anim-strip.mjs src/mocap/sets/yard.js --clips Victory,Zombie_Rise
```

It plays each clip through the player on a figure and prints, per clip: its length, whether it loops, whether it
travels and how far, a table of eight frames in words (the body standing, crouched, lying, in the air; turn and lean;
where each hand is; the feet), and the moments worth a cue (when the feet leave the ground, the fastest hand or foot,
the head's lowest point). It also writes the frames as a picture (`check-output/anim-strips/<set>-1.png`: a row per
clip, left to right, each frame with its time) for a model that reads images. Options: `--frames 8`, `--view side`
(any of the engine's views), `--facing 0`, `--rig '{"build":"heroic","size":1.2}'` (your figure's own options),
`--no-png`. Read the words first; they are enough to choose a clip and time a cue.

## Take the few you play

A page should load the clips it plays, not all of them: the set is 299 KB, three short clips of it 11 KB.

```
node tools/anim-set.mjs src/mocap/sets/yard.js --clips Sitting_Enter,Sitting_Idle_Loop,Sitting_Exit --name MINE --out mine.js
```

Then `<script src="mine.js"></script>` and `Mocap.drive(rig, MOCAP.MINE)`. It takes several set files; a name that is
in two of them is picked as `SET:Clip`. The first set's proportions lead, and every clip keeps its library's record.

## Test it headless

The player needs no screen, so a game's own Node test can say that a clip played, held, let go or carried the body.
Put `rig.clips.name`, `time` and the body's place in `game.debug.snapshot()`, step with `game.advance(seconds)`, press
with `game.input.tap('action')`. The pattern: load the engine, `src/mocap/readable.js`, `src/mocap/mocap.js`, the set
and the game into one `vm` context whose `window` is itself (`tools/clips-test.mjs` does so for the player's own
checks). Give the rig a seed (`new E.Humanoid({ seed: 7 })`): its own blinks and fidgets are then the same every run,
and so is the pose a test reads.

## Edit one, or write one

A set is text. Each clip is a line of facts (`"dur"`, `"loop"`, `"tags"`, `"desc"`) and its key poses, three lines
each, in whole numbers a model can read and change: where the hips are, how the body, chest and head turn and lean,
which way each arm and leg points and how far it bends. The legend is at the top of every set file. Change a number,
run `tools/anim-strip.mjs` on the file, read what the body does now. A clip's `"loop": true` makes it go round.

## Underneath

`src/mocap/mocap.js`'s header is the manual of the player and of what it is made of: `Mocap.load(set)` gives a library
(`lib.clip(name)`, `lib.sample(clip, t)` a pose, `lib.find(words)`), and a driven rig takes a pose in `rig.mocap` each
step with `rig.mocapW` and `rig.mocapMask`: a game may drive that by hand, and the player is how not to.

These 36 were cut from 329: Quaternius' two libraries, Mesh2Motion's, and 64 moments of the CMU database. The four sets,
the importer that made them readable (glTF, Blender, FBX and BVH files), the tools for CMU's 2,548 takes, and the Mocap
Lab, a page that played every clip, are in git, at commit 32e44be6: `git show 32e44be6:docs/MOCAP.md` is their manual, with
where to find more animation, and `git show 32e44be6:src/mocap/catalogs/quaternius.json` (or mesh2motion.json, cmu.json)
lists what each clip is. For one that is only there, put that commit in a folder beside this one, and cut from its sets here:

```
git fetch --depth 1 origin 32e44be61ccfd8c2542603db9de2ccbc640f924c      # (a shallow clone only: it has not got the commit)
git worktree add --detach ../clips 32e44be6
node tools/anim-set.mjs ../clips/src/mocap/sets/quaternius.js --clips Dance_Loop,Death01 --name MINE --out mine.js
```

Another library is imported there, as that manual says, and cut from the same way.
