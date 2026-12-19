# Motion clips: captured movement, played by name

The engine animates its figures with code: walking, running, jumping, attacking, climbing. A clip is for what code
animation has no answer to: a cheer, sitting down, a fall and getting up, a dance, sweeping a floor. Clips are captured
or hand-animated movement stored as readable key poses, and they play on any `E.Humanoid`, at its own build, over its
own animation. 329 are in the repository (`src/mocap/sets/`); a game loads the few it plays. Both the full engine and
the agent edition play them. Read this card whole before you play one.

## Play one

```html
<!-- after the engine, each a plain script: the format, the player, then a set -->
<script src="src/mocap/readable.js"></script>
<script src="src/mocap/mocap.js"></script>
<script src="src/mocap/sets/hero.js"></script>
```

```js
const rig = new E.Humanoid({ build: 'heroic' });
Mocap.drive(rig, MOCAP.HERO);                      // once: the rig can play this set's clips (rig.clips)
rig.clips.play('Victory');                         // a one-shot: fades in, plays once, lets go by itself
rig.clips.play('PickUp_Table', { mask: 'upper' }); // arms and chest only: the legs keep walking
rig.clips.play('Death01', { hold: true });         // stays in its last pose until stop() or the next play
rig.clips.play('LayToIdle');                       // one clip into the next: it crosses over, no jump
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
  `if (!rig.clips.is('Dance_Loop')) rig.clips.play('Dance_Loop')`. Called every step, the clip stays on its first pose
  (the engine says so once in the console).
- **Or name it in the state, and it plays while it is named:** `rig.update(dt, hero.rigState({ clip: sitting ?
  'Sitting_Idle_Loop' : null }))` plays it when the name changes and lets go on null (`clip: [name, options]` for
  options). A one-shot played over the state's loop (`rig.clips.play('Head Nod')` while it sits) goes back into the loop.
- **A whole-body clip owns the body.** While it plays, do not walk the body (pass the Mover no input), or the figure
  slides: `hero.update(dt, map, rig.clips.is('Death01') ? {} : game.input)`. For a gesture the player may walk out of,
  `until: 'move'` lets go the moment the body walks. For something done while walking, `mask: 'upper'`.
  With the frame on (`E.style.frame = true` for a game, the rig's option or the state's `frame: true` for one figure) it never
  owns the body for good: it lets go by itself as the body walks, strikes, aims or casts, unless it has a mask, holds its
  last pose (`hold`), travels (a fifth of the hip height or more), or you gave an `until` (`null`: never). One the state
  names comes back as the body stands (not a one-shot that had run to its end). A clip you start as the body slides to a
  stop, such as a landing, needs `until: null`.
- **A clip can be an action** (`E.ACTIONS`, the engine's section 11c), with all an action has: a mask (one arm too), beats
  that are told as they begin, a rank, what ends it, the same picture on every screen:
  `E.ACTIONS.wave = Mocap.action(MOCAP.HERO, 'Victory', { mask: 'upper', until: 'jump' })`, then `hero.play('wave')`, or
  `rig.play('wave')` for a figure with no body. `side: -1` in the entry says the clip is a left-handed one; played for the
  other hand (`hero.play('wave', { side: -1 })`) it is the clip in a mirror. During a blow, an aim or a cast it never moves
  where the hand is read.
- **A clip that travels** (a roll, a dash; tools say "travels") moves its root. The player gives what it carried the
  body each step, `rig.clips.moved` ([forward, to its right], world units); add it to the body, turned by its facing:

```js
rig.update(dt, hero.rigState());
const [f, s] = rig.clips.moved;
if (f || s) { const c = Math.cos(hero.facing), n = Math.sin(hero.facing); hero.x += c * f - n * s; hero.y += n * f + c * s; map.collide(hero); }
```

- **A moment in a clip** (the hit of a swing, a foot landing, a hand on a lever) is a cue: `rig.clips.play('Interact',
  { cues: [[.6, () => door.open()]] })`. `tools/anim-strip.mjs` prints the moments worth a cue.
- **A wrong name throws**, names the clips close to it and lists the set's: `no clip "Victroy" in the set HERO. Did you
  mean "Victory"?`. So does an option that is none, and a set that is not loaded.

## Find one

Seen first, played: Emberdeep's Gallery has a CLIPS reel, every clip its page carries (HERO, YARD) played by name on a
figure, with the line that plays it, and a playground where a hero does every move the engine has (in the engine's
repository `examples/emberdeep.html#gallery/clips` and `#playground`; the Mocap Lab, `examples/mocap-lab.html`, plays
every set). Searched by words:

```
node tools/anim-find.mjs "sit down"             every set, best match first: SET:Name, length, loops or once, travels or in place, tags, what the body does
node tools/anim-find.mjs sword --once --travels  filters: --loop, --once, --travels, --set NAME, --top 12
node tools/anim-find.mjs --set HERO              a whole set
```

| set | file | clips | what |
|---|---|---|---|
| HERO | `src/mocap/sets/hero.js` | 15 | a small set to start with: cheers, a nod, hits, deaths, getting up, reaching, a chest, listening |
| YARD | `src/mocap/sets/yard.js` | 20 | what Emberdeep's playground plays: a wave, a nod, talking, sitting down and getting up, a chest, a bow drawn and loosed, chopping, fishing, a landing, deaths |
| QUATERNIUS | `src/mocap/sets/quaternius.js` | 88 | a game's everyday moves: idles, walks, sitting, sword and pistol, rolls, dances, emotes, farming |
| MESH2MOTION | `src/mocap/sets/mesh2motion.js` | 177 | the same and more: ladders, ledges, crawling, a bow, backflips, dodges, flying, fishing, golf |
| CMU | `src/mocap/sets/cmu.js` | 64 | motion capture of people: gaits, kicks and punches, falls, chores (sweeping, digging, carrying), dances |

All are free to use in a game: Quaternius and Mesh2Motion are CC0, the CMU database is free for all uses. Each set's
header carries its credit, and a set you cut keeps it. In code, `Mocap.load(MOCAP.QUATERNIUS).find('sit down')` gives
the same search, and `lib.names` every name.

## See one, with no browser

```
node tools/anim-strip.mjs src/mocap/sets/hero.js --clips Victory,Death01
```

It plays each clip through the player on a figure and prints, per clip: its length, whether it loops, whether it
travels and how far, a table of eight frames in words (the body standing, crouched, lying, in the air; turn and lean;
where each hand is; the feet), and the moments worth a cue (when the feet leave the ground, the fastest hand or foot,
the head's lowest point). It also writes the frames as a picture (`check-output/anim-strips/<set>-1.png`: a row per
clip, left to right, each frame with its time) for a model that reads images. Options: `--frames 8`, `--view side`
(any of the engine's views), `--facing 0`, `--rig '{"build":"heroic","size":1.2}'` (your figure's own options),
`--no-png`. Names in two sets: `SET:Clip`. Read the words first; they are enough to choose a clip and time a cue.

## Take the few you play

A page should load the clips it plays, not a library: HERO is 75 KB, MESH2MOTION 819 KB, six clips about 46 KB.

```
node tools/anim-set.mjs src/mocap/sets/quaternius.js --clips Sitting_Enter,Sitting_Idle_Loop,Sitting_Exit --name MINE --out mine.js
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
step with `rig.mocapW` and `rig.mocapMask`: a game may drive that by hand, and the player is how not to. Importing
another animation library (Blender, FBX, BVH files), and the 2,548 raw takes of the CMU database, are the repository's
(`docs/MOCAP.md` there).
