# Emberdeep's hero and his moves: what a builder needs

Read on 2026-12-22 at commit 2721bfae (main, clean; game v0.185.0). Nothing in the repository was changed.
Paths are relative to ``. A bare file name (`20-hero.js:300`) is in `src/emberdeep/`;
`engine:NNNN` is `engine/my-3d2dge.js`.
"Measured" means I ran the committed page in memory (`tools/page.mjs` on `examples/emberdeep.html`); the scripts and
pictures are in `hero/` and listed in section 13.

## 0. The short of it

- A new move is a plain object handed to `startAction(h, act)` whose `update(dt)` returns true while it goes on. It
  dresses the body by writing `this.rig`. No `E.Mover` ever holds this hero, and nothing new has to be registered.
- **The Wanderer can wear almost all of the engine's newer poses today, with no switch and no code**: his body is the
  engine's Humanoid, and a rig key with the word's name is enough. **Codex and Dan ignore every one of those words
  silently** (measured: no joint moves at all). So the price of a new pose is Codex and Dan.
- **No button is free on a pad, and touch has a full grid.** The room for depth is in the buttons that exist: what a
  roll does when something stands in its way, what interact does when held, what the third press of the basic attack
  does with the stick, and a skill in an empty slot.
- I ran four moves in memory in the real game, on real levels: a **vault** over a low wall (all three heroes), a **kick
  off a tall wall** over a pack (all three), a **parry** that opens a foe to the execution that exists (the Wanderer),
  and a **foe lifted overhead and thrown into the chasm** (the Wanderer: it died there, credited to him). All four work with the action
  contract as it is.
- **The one engine-room fault that every move over heads meets**: a foe is pushed out of the hero however high he is
  (`30-monsters-core.js:337` has no height test). Measured: at height 0, 30 and 45 the same foes are shoved the same
  12, 17 and 17 units. Mend that line first, or he will herd the pack along under him.

## 1. One step of the hero

`worldStep` (`90-scenes.js:55-77`) clears every prompt (59-60), steps each hero (62), then the foes, corpses, effects,
things, drops and allies, then the mechanics, then sends BUS `'step'` (70), where the moves' and executions' prompts are
made, then the pick-up's prompt (72). After it the scene runs what interact does (530).

`updateHero(h, dt, o)` (`20-hero.js:246-356`), in order:

| Lines | What |
|---|---|
| 249-255 | timers, buffs, statuses |
| 256-262 | the dead hero's branch (returns) |
| 265-267 | life and ember come back; a dodge charge comes back |
| 268 | `heroAim` gives his stick (`md`, `mlen`) and aim; `sp = statusSpeed(h)` (0 while stunned or frozen) |
| 271 | may he roll: `h.dodges > 0 && h.dodgeT <= 0 && sp > 0 && (!h.act \|\| h.act.cancel !== false)` |
| 272-273 | a roll he may not start yet waits: .35 s, up to 1.2 s through an action with `cancel: false` |
| 274-281 | the roll starts: his action ends (`endAction`), charge spent, `h.inv` set, BUS `'dodge'` |
| 287-295 | the six slots: a press is buffered .16 s; into a busy action it waits in `h.slotQ` (.5 s, up to 1.2 s through `cancel: false`); a held key goes on; on touch the basic attack may go by itself |
| 297 | a channel (`hold`) whose key is up gets `act.release = true` |
| 298 | the flask |
| 300 | **`if (!h.act.update(dt * k * sp, h)) endAction(h)`** (k is `act.speed`, 1 if absent) |
| 304 | a push on the stick ends an action that is `free` |
| 306-308 | BUS `'strike'` as `act.rig.attack` turns `active`, once a swing |
| 312-319 | movement: the roll's own, or his run times `act.moveK`; **`h.z = act && act.z !== undefined ? act.z : 0`** |
| 321-324 | facing: `act.face` at 30 radians a second, else the roll's way, else his aim at 10 |
| 326-329 | his place, the wind's drift, then the collision, unless `act.collide === false` or he has just caught a ledge |
| 337-338 | the body's state is built, then **`Object.assign(rs, act.rig)`**: the action's keys win over all |
| 343-344 | the idle blade check; `MOV_lively` (idle poses, teetering, panting) when no action or roll runs |
| 346-347 | the roll's flip (not for a body with `ownLayers`: Codex); `h.rigState = rs` (what another copy is sent) |
| 350-355 | (not Codex) wounded lean, footsteps unless `act.quiet`, the cape |

Two things follow that surprise people:

- **He has no height of his own.** `h.z` is an action's or the roll's, reset to 0 every other step (318). There is no
  gravity, no "on the ground". A move in the air must say `this.z` each step.
- **While stunned or frozen his action's `update` is still called, with `dt` 0** (300: times `sp`). Never divide by `dt`.

## 2. A hero action from start to end

The contract is the header of `20-hero.js:3-7`, and `startAction`/`endAction` at 55-59:

```js
function startAction(h, act) { if (h.act && h.act.end) h.act.end(true); act.t = 0; h.act = act; return act; }
function endAction(h) { if (h.act && h.act.end) h.act.end(false); h.act = null; }
```

`end(cut)` is told true only when another action takes its place. `act.t` is set to 0 once and never advanced by the
game: the action does `this.t += dt` itself.

### Every field the game reads

| Field | Default | Meaning, and who reads it |
|---|---|---|
| `name` | none | a string for the lists that know actions by name (section 2.3), and sent online as `an` (`98-net.js:300`). Mark it `/* not words */` (section 10) |
| `update(dt, h)` | required | returns true while it goes on; false ends it (`20-hero.js:300`) |
| `end(cut)` | none | clean-up. **Not called when he leaves the level** (2.2) |
| `rig` | none | keys laid over the body's state each step (338) |
| `moveK` | **.3** | the share of his run he keeps (316). Write 0 to stand still: leaving it out lets him creep |
| `face` | none | an angle to hold (321); `null` or absent: he turns to his aim |
| `z` | 0 | his height (318) |
| `speed` | 1 | times his action's clock (300); skills give `h.atkMul` |
| `cancel` | allowed | `false`: a roll waits, a hit does not end it (271, 124). `'skill'`: a skill may start over it (`25-skills-core.js:41`) |
| `interrupt` | allowed | `false`: a heavy blow does not end it, but a roll may (124) |
| `noDown` | off | `true`: a crushing blow is a flinch and does not throw him down (135) |
| `free` | false | true in the follow-through: a skill may start (`25:41`), moving ends it (`20:304`), an execution may start (`23-executions.js:28`) |
| `moveCancel` | allowed | `false`: moving does not end it though it is free (304) |
| `hold`, `release`, `slot` | none | a held channel: `hold: true`; `release` is set when its slot's key is up (297). Example: `26-skills-melee.js:221` |
| `collide` | on | `false`: the action owns his place. No collision (329), no town portal (`90-scenes.js:32`), a level's end calls `end()` (`24-moves.js:1246`), the party's leash (`86-party.js:107`), versus' pulls (`87-versus.js:84`) and the online correction (`98-net.js:523`) leave him alone, no deep water or pit catches him (`24:611, 680, 741`) |
| `quiet` | off | no footsteps (`20:354`) |
| `noShadow`, `smear`, `ghost`, `alpha`, `draw(r)` | none | drawing: 425-443; `alpha` at `24:399` |
| `skill`, `gained`, `atk`, `combo` | none | set for a skill's action by `useSlot` (`25:35-52`) and `swingAction` (`25:74`) |

On him, for the drawing: `h.drawExtra(g, ox, oy, view)`, `h.drawBias`, `h.fade` (`20:430-443`).

### 2.1 What ends it: measured, one case at a time (`ends.mjs`)

| What happens | What the action gets |
|---|---|
| a light blow (8% of life) | nothing, it goes on |
| a heavy blow (over 12% of life) | `end(false)`, gone. With `interrupt: false` or `cancel: false`: goes on |
| a crushing blow (`kb >= 200` or `knockdown`: `20:123`) | `end(true)`, the action `down` takes its place, **even with `cancel: false`**. Only `noDown` holds, and then even a blow of over 12% as well does not end it (the two tests are an `if` and its `else`: 123-124) |
| a roll pressed | `end(false)`. With `cancel: false` the press waits |
| a skill pressed | not `free`: it waits in `slotQ`. `free`: `end(true)`, the skill starts |
| the stick pushed | only if `free` |
| the flask | nothing; the action must look at `h.potionT` itself (as the keg does: `24:464`) |
| **the portal key (T)** | **`end(true)`, even with `cancel: false`**. Only `collide: false` is safe |
| stunned, frozen | `update(0)` each step |
| slain | `end(false)` (`heroDie`, 150-165) |
| down to the next depth, up to town | **nothing.** `h.act` is simply set to null (`90-scenes.js:375, 515, 601`; `19-heroes.js:289`), unless it has `collide: false` or is named `MOV_carry`: those get `end(false)` in the level they are leaving (`24:1245-1249`) |

So an action that holds a thing (a foe, a hidden sword, a door) must do one of three things: own his place
(`collide: false`), be added to the condition at `24:1246`, or keep a safety net of its own, as the melee skills do for
the thrown sword (a `'step'` and a `'levelEnd'` listener that give it back: `26-skills-melee.js:128-132`).

### 2.2 A template that has been run

This is the vault I ran on all three heroes, tidied (`vault.mjs`). For a move with one of the engine's own actions that moves the
body (`rap, climbUp, climbJump, vault, hopDown, roll, getUp, takedown`: the entries with an `at`):

```js
function MOV_vault(h, to, top) {
  if (MOV.off || !h || !h.alive || h.dead || !ED.L) return false;
  MOV.applied = true;                                    // it changes play: tools/ed-moves-test.mjs, check 1
  const A = new E.Action('vault', { body: h, to, top, map: ED.L.map });
  startAction(h, { name: 'MOV_vault' /* not words */, cancel: false, interrupt: false, noDown: true, quiet: true,
    collide: false, moveK: 0, face: A.facing, z: 0, done: false, rig: A.rigState(),
    update(dt) {
      this.t += dt; MOV_hold(h);                         // 24-moves.js:722: his speed 0, no drift, untouchable .15 s
      const on = A.update(dt); this.z = h.z;             // the entry wrote h.x, h.y, h.z: updateHero would put z back to 0
      const s = A.rigState({ frame: true }); delete s.frame; this.rig = s;   // (the extra words, without the switch)
      if (!on) this.done = true; return on;
    },
    end() { if (!this.done) { /* put him on firm floor: MOV_ashore, 24-moves.js:730 */ } } });
  return true;
}
```

- `this.z = h.z` each step is needed because of `20:318`.
- `A.rigState()` carries `x, y, z, vx, vy` (`engine:6876`). For an entry with **no** `at`, laid over a hero who walks,
  delete those five keys, or his picture is a step behind him (some .7 units at a run).
- `rigState({ frame: true })` adds the words that some entries only say with the newer switch (`overWall` with
  `wallTop`, `wallIn`, `wallOut`). Deleting `frame` again keeps the switch itself off.
- If an action's `update` starts another action (a landing that rolls out), it must return **true**, or line 300 ends
  the new one at once. `24:1064` and `47-mechanics-b.js:645` do so.

The best worked examples in the game, shortest first: `MOV_roll` (`24:1086-1093`), the raise of a friend
(`86-party.js:28-35`, held), the execution (`23:58-77`, two bodies in one action), the whirlwind (`26:205-262`, a
channel), the keg (`24:455-487`, lift, walk, aim, throw, set down), the ledge (`24:771-815`).

### 2.3 Lists that know an action by its name

A new action falls into these or out of them by its name; look at each:

`MOV_OWN`, `MOV_FLY` (`24:621`: who is not taken by the water), `MOV_waters` 684, the level's end 1246,
`PTY_RIDES` (`86:104`), `PTY_raise` (`86:56, 158, 168`), the online copy: `98-net.js:253, 269, 651` (slot presses are
passed on only in `MOV_carry` and `MOV_hang`), 519 and 523 (no correction during `dropin`, `execute`),
the launch pad (`47-mechanics-b.js:578, 597`), the autopilot in the water (`93-autopilot.js:111`), Juggernaut's `down`
(`28-progression.js:310`), the captured clips' `dropin` (`96-hero-clips.js:90, 102`), and the filmed scenes
(`91-reel.js:104, 265, 321-324, 592, 641, 710`).

### 2.4 Being hit, and the hooks for it

`h.onBeforeHit = heroBeforeHit` (`20:28, 167-171`) is called for every blow by `10-combat.js:124`:
`if (tgt.onBeforeHit) { amt = tgt.onBeforeHit(hit, amt); if (amt <= 0) return 0; }`. Returning 0 stops the blow whole: no
life, no shove, no status. **This is where a guard goes.** `hit.src` is who struck (`hit.src.x, y`), `hit.kb` the shove,
`hit.tags` what kind it is. The game already has a full block-and-guard-break written this way, for a monster:
`MON_monkBlock` (`31-monsters.js:611-627`), with the front arc by `MON_front` (48).

A perfect dodge is `heroDodgedHit` (172-179) and the near miss (191-196): both ask `h.dodgeT > .1`, so an action that
takes the roll's place (a vault, a wall kick) **is never a perfect dodge** unless those two lines learn of it. It gives
`h.perfectT = 1.1 * TUNE.perfectSlow` and slow motion; nothing reads `perfectT` to reward a blow today
(all its readers: `20:174, 191, 249, 251, 310`, `10-combat.js:348`).

## 3. What the Wanderer can wear today, free

### 3.1 How a pose reaches him

A key in `act.rig` (or written into `rs` beside `MOV_lively`, `20:344`) goes to `E.Humanoid.update`. An entry of
`E.ACTIONS` (82 of them) with a `word` is shown while the state says its name: no switch, no call. The manual of that is
`engine:6643-6700`; how each looks is section 11p, `engine:7235-7292`; every word's value is in
`docs/HANDOFF-MOVES.md:2060-2110`.

**Values, the usual mistakes.** Several words are 1 *dying away*, so `true` shows only the first instant: `kickOff`
(.25 s), `headHit` (.2 s), `surface` (.45 s), `jolt` (.2 s). Several run 0 to 1: `stumble`, `slip`, `parry` (.35 s),
`work`, `overTop`, `aimBow`, `aimThrow`, `aimLoose`. Several are a side, -1 or 1: `hotFoot`, `slipHand`, `bump`,
`lookBack`, `squeeze`, `carryHand`. Some take a word: `bonk` `'back' | 'sit' | 'shake'`, `plunge`
`'feet' | 'dive' | 'flop'`, `cover` `'low' | 'tall'`, `slideOn` `'seat' | 'hip'`. 0 is never sent to another copy: use
.0001 for "straight ahead".

**A word can be shut out.** The words of "hit, tripped, burnt" (but `bonk`) give way to a blow, an aim, a `pose`, a load, a hold, a climb, the water
(`engine:7239`, `taken` at 7326). So `rig: { pose: 'crouch', stumble: .4 }` shows no stumble.

**None of the words moves a shot.** While he strikes, points or casts, `hand()` and `tip()` answer without them. The
game's older idle poses can move a shot, which is D174 (`docs/HANDOFF-MOVES.md`, the owner's call 10).

### 3.2 Measured: how far each moves a joint of the Wanderer (his height is 26), no switch on

Right values over their time (`words.mjs`, `states.mjs`):

| Group | Words (largest joint movement) |
|---|---|
| hit and tripped | `bonk` 14.5, `stumble` 18-20, `slip` 16, `hotFoot` 16, `burning` 16-17, `hurt` with `hitK` and `hitFrom` 14 (plain `hurt` 8), `headHit` 10-14 |
| in the air | `kickOff` 10.7, `offEdge` 10, `steer` 6, `aerial` with `flip` 21, `dive` 20, `slam` 12, `leap` 14 |
| water | `plunge` 21, `surface` 16-19 |
| walls and cover | `cover: 'low'` 9, `cover: 'tall'` 2, `peek` 9, `sidle` 5, `squeeze` 9, `bump` 7-9, `overWall` 11 |
| on the move | `hipSlide` 13-17, `slideOn: 'seat'` 16, `sprint` 11, `crouch` 6, `crawl` 22, `skid` 11, `slide` 24, `lookBack` 3-4 |
| hands | `parry` 10-12, `aimThrow` 13, `aimBow` 13, `faceArm` 11.5, `carryArms` 8, `work` (with `pose: 'kneel'`) 8, a hand on a point of the world (`handR`, `handRX`, `handRY`, `handRZ`) 9 |
| by name: `act: 'drink'`, `actN` 0 to 1 | `drink`, `eat`, `wave`, `point`, `bow`, `read`, `examine`, `sweep` 4-8; `no`, `nod` move only the head |
| climbing | `climb` 16, `pole` 16, `rungs`, `climbSlide`, `overTop`, `slipHand` 20 |

**Which read at this size.** I looked at them drawn as the game draws him, one facing, in the isometric view (`sheet-a, b, c-wanderer.png`,
`sheet-hits.png`). Clear: parry, hip slide, low cover, peek, sidle, a throw cocked, stumble, hot foot, burning, bonk,
off an edge, kneeling at work, twirl, drinking. Hardly different from standing: tall cover, push, pull, carrying in the
arms, pointing.

**Nothing without the engine's newer switches** (`frame`, `gait`; both off in Emberdeep): `halt, limp, tired, wade,
brace, duck, grade, startle, jolt, guardHit`, and `sheathe`, `unsheathe` by name. The switch can be given for a moment
in the state itself (`rig: { frame: true, ... }`).

### 3.3 The engine's actions that move a body

`climbUp, climbJump, vault, hopDown, roll, getUp, takedown, rap`. The game uses four: `getUp` (`20:134-145`, `86:41`),
`takedown` (`23:59`), `climbUp` (the ledge, `24:771`), `roll` (`24:1087`). `vault` works as it is (section 13).

### 3.4 Blows he has and never throws

`E.MOVES` has 24. The hero's skills use fewer; **never thrown by any hero: `flyingkick, sweep, bash, cross, hook, claw,
kick`** (searched in `20` to `29` and `47`); `overhead` is only Dan's scissor cut (`22-char-dan.js:486`) and the airborne execution. Drawn at the game's size
(`sheet-blows-wanderer.png`): the **sweep** (a low leg going round), the **bash** (both hands, blade up and down) and the
**hook** (a wide flat cut) read well; `flyingkick` and `kick` read weakly from the front three-quarter side.
**On Codex all six look nearly alike** (`sheet-blows-codex.png`: a small swing of a gauntlet or the quill). **On Dan** they come out as
one scythe drawn back and swung low (`sheet-blows-dan.png`), and `bash` as both scythes: usable, but not told apart. So a new blow for all three needs
Codex's and Dan's own strokes, as their skills have.

### 3.5 Two switches, looked at (`sheet-gait.png`, `sheet-hits.png`)

- A blow from the side with `hitFrom` and `hitK` throws both his arms out to the far side and turns him away from it:
  far clearer than today's flinch, which is the same whatever side it came from. It needs no switch for the arms (14
  units against 8); with `frame: true` the trunk goes too.
- `gait` swings his free arm more in the run. A matter of taste, and it changes every picture: the owner's.

## 4. Codex and Dan

### 4.1 What they do with a key they do not know: nothing, and say nothing

The contract says so in words (`18-characters.js:48`: "unknown keys are ignored"). Measured with every word of 3.2: the
largest movement of any joint is **0.0** for both, no warning, no error. The only guard against it is a row in
`CHAR_STATES` (`18:126-144`): `checkRig` (153-224) then fails a body whose joints move less than 1 unit.

What they do answer today:

| Key | Codex (`21-codex.js`) | Dan (`22-char-dan.js`) |
|---|---|---|
| a guard | `stance: 'guard'` or a cast of `'block'`, i.e. `pose: 'block'` (378-389): the folio shut before him. **Not `pose: 'guard'`** | `stance: 'guard'`, `pose: 'block'` or `pose: 'guard'` (68, 199): scythes crossed |
| kneel, crouch, dash | fold (153-157) | W.low and the dash |
| `cast` | yes | yes |
| `hurt`, `air`, `down`, `die`, `cheer`, `wave` | 494, 508 and on | the W weights at 35-36 |
| the moves of `24-moves.js`: `stretch, tap, sit, doze, teeter, balance, pant, lookAt, hold, toss, swim, hang, hangZ, swing, reach` | weights 183-200, poses 403-647 | weights 79-91, body 143-171, arms 193-241 |
| their own: | `codexPose`: quill, seal, folio, revision, orbit, finale | `dan`: coil, pounce, impale, hatch, roar, burst |

### 4.2 What a new pose costs in each

- **Wanderer**: nothing if the engine has the word (3.2). Otherwise `E.Humanoid.pose(id, (J, w, rig) => ...)`
  (`engine:6399`) or an entry of `E.ACTIONS`.
- **Codex** (`CodexRig`: a floating folio with detached gauntlets): a weight in the constructor and in the list at
  183-200, then `if (lv.x > 0) { ... }` that moves the gauntlets `P.L`, `P.R`, the quill `P.q` and the lift. It must stay
  an **offset laid over the springs**, never fed through them (comment at 399-402, taken back out at 460-465): otherwise
  the pose moves where his spells leave from.
- **Dan** (`DanRig`: reverse knees, scythe arms): a weight in `W` (35-36), an `mv(...)` line (79-91) for how fast it
  comes and goes, one `pose([ahead, out, up], pitch, yaw, weight)` line for each arm (193-241), hips and tilt terms at
  143-171 if the body moves.
- **All three**: the contract's comment (`18:43-85`), a row in `CHAR_STATES` (126-144), the table in
  `docs/CHARACTERS.md`, the template of `tools/new-character.mjs` (its weights at 101, its minimal answers at 146-161),
  and, if it is to be in the gallery's POSES reel, a row at `92-gallery.js:65-83` (**`tools/ed-moves-test.mjs:357` pins
  "fifteen rows more"**).
- Cheap ways round it, all seen on screen: `air`, `dash`, `crouch`, `kneel` and the guard already read on all three. My
  wall kick uses `air` and `dash` for Codex (he folds) and Dan (he tucks), and it looks right (`sheet-wallkick.png`).

Their other differences that bite: Codex is 32 high, Dan 34, the Wanderer 26 (`h.head`); both have radius 5; rolls
last .32 s at 245 and .24 s at 270, against .27 at 255 (`21:1246`, `22:670`, `18:110-116`); **Codex and Dan start with
all six slots full, the Wanderer with two** (`18:110-116`, `21:1235`, `22:665`); Codex has `ownLayers` (1269: he draws
his own roll, flask and wounds). `h.rig instanceof E.Humanoid` is false for both.

## 5. The interact button

### 5.1 How a thing asks for it

`heroPrompt(h, text, verb, fn)` (`19-heroes.js:155-158`): the line, the one short word for the touch button, what the
press does. The text is `'{key:interact} ' + TX('area.prompt.x')`. Player 1's goes to `UI.prompt`, a seat's to
`h.prompt`; `promptOf(h)` (166) says whether one is there. It is drawn by `HUD_prompt` (`60-ui-core.js:648`), with the
key of the device in use (`promptText`, `61-controls.js:146-155`). It lasts one step: it is asked again every step.

`promptUse(h)` (`90-scenes.js:99`) runs `fn` when interact is **pressed**. A use that is **held** passes `fn: null` and
reads `heroInput(h).down('interact')` itself (the raise: `86-party.js:55-59`).

### 5.2 Who comes first in a depth

The first to set it wins, in the order of the `'step'` listeners, which is file order:

1. An execution or a silent takedown (`23:103-112`). It sets the line with `fn: null` and takes the press itself, in
   that same step.
2. `MOV_heroStep` (`24:1188-1208`), only in a depth, with no prompt yet, no panel open, not a bot, and `heroFree(h)`
   (`20:418`: alive, no action, no roll): throw the keg he holds; else an item that only interact picks up comes first
   (it calls `pickupPrompt` itself); then lift a keg; then a rope or a line.
3. A fallen friend (`86:55-59`), which **replaces** a move's prompt but not an execution's (`!h.exeCur`).
4. The pick-up of an item (`90:72, 90-95`), for a hero with no prompt yet.
5. The waystone says "descending" (`90:542`), with no press: it needs none.

A new thing in the world goes into `MOV_heroStep`, before or after the keg by how near it is; the execution keeps the
first place because it is short-lived. **A new depth-wide thing has no list to join**: `L.uses` is the town's alone.

In the town `townUse` (`90:423`) takes the waystone within 22 first, then the nearest person or entry of `L.uses`; on a
pad a tap talks and a hold does the second thing (`TOWN_HOLD`, 402-419: .35 s). That tap-or-hold is the only place the
game uses one, and a pattern to copy for "tap executes, hold seizes".

## 6. The buttons

`INPUT` is `00-core.js:40-54`, 46 actions. What plays use:

| Action | Keyboard and mouse | Pad (Xbox names; PlayStation) | Touch |
|---|---|---|---|
| move | WASD, arrows | left stick | stick |
| s0 (basic) | left click, J | X (□) | big button |
| s1 | right click, L | Y (△) | yes |
| s2 | 1 | B (○) | yes |
| s3, s4 | 2, 3 | LB, RB | yes |
| s5 | 4 | RT | yes |
| dodge | Space, Shift | A (✕) | yes |
| potion | Q | LT | yes |
| interact | E, Enter | L3 **and** d-pad right | only while there is a prompt |
| portal | T | R3 **and** d-pad down | in the menu bar (`61:728`) |
| bag | I, B, C | View (Create) | in the menu bar |
| map | Tab | d-pad up **and** the touchpad | in the menu bar |
| labels | Z, left Alt | d-pad left | - |
| aim | mouse | right stick | by assist |
| skills, tree, pause, camera, mute, HUD | K; P; Esc; V - = [ ] 0; M; H | Menu (Options) for pause | menu bar |

**Free (measured, `keys.mjs`, against the page's own map):**

- Keyboard: **F, G, N, O, R, U, X, Y, 5 to 9**, the middle and the two side mouse buttons, right Alt. Not Ctrl:
  `docs/CONTROLS.md:59` bars it beside WASD, because Ctrl+W closes the tab. With two players at one keyboard the left
  half has X, Y, N and 5 to 9 left (`PTY_SPARE`, `19:198`).
- Pad: **none.** Three actions sit on two buttons each (use, portal, map), so one of each pair could be given up, but
  the free one would then be L3, R3 or a d-pad arrow: none a thumb can press while it steers and aims.
- Touch: **none.** A fixed grid of nine in three columns: the six slots, dodge, potion, Use (`61-controls.js:699-705`), squeezed on a phone on its side
  (809-841). A tenth is a fourth row. But an empty skill slot's button is hidden, so a skill in slot 3 costs nothing.

**What one more action costs**: a row in `CONTROL_ACTIONS` (`61:6-21`) and its line `action.<name>`; `INPUT`; the
shared keyboard's two halves (`PTY_RIGHT`, `PTY_LEFT`, `19:185-198`); `NET_ACTS` (`98-net.js:37`) if it does something
in the world; `ROUND_DONE_ACTS` (`98-hub.js:33`); `TOUCH_NAMES` (`61:98`) and the grid; the join screen's keys
(`85-join.js:128`); `docs/CONTROLS.md`; and `tools/ed-party-sim.mjs:620` pins `acts.length === 46`. The plan's own
finding is the same: "Emberdeep's own game has no button free and no jump: nothing bound here goes into the game with a
move" (`docs/HANDOFF-MOVES.md:1241`).

**A guard.** As a button of its own: all of the above, and on a pad it would have to take a skill's place. As a **held
skill in a slot**: no button at all; the pattern (`hold: true`, `act.release`) exists (`26:221`), the poses exist on all
three bodies, and the hook that stops a blow exists (2.4). That is the way.

**A jump.** Not worth a button. His height is an action's alone (`20:318`), the floor has no height he could land on,
blows and shoves ignore height, and no pad button is free. What a jump would be for (over a wall, over a pack, over a
gap) is reached by what a roll does when something stands in its way (opening A), and the gap has the rope and the
ledge already.

## 7. The others who see him

### 7.1 Another player's ghost (52in1's race: each plays his own copy)

`hubFrame` (`98-hub.js:284-320`) sends his place, facing and speed, then **every key of `h.rigState` by its own name**
if it is a finite number, `true` or a short word, and its name matches `^[a-z][A-Za-z0-9]{0,23}$` and is not one of the
frame's short names (`HUB_KEYS`, 247) or its own (`HUB_OWN`, 248). Dropped: arrays, objects, `false`, and 0. `true`
arrives as 1 (only `dash`, `hurt` and `air` are turned back into `true`: 330).

**So a new move whose rig keys are numbers, `true` or words needs no ghost code at all.** Measured (`ghost.mjs`): `parry`,
`hipSlide`, `cover`, `sidle`, `act` with `actN`, `crouch`, `push`, `climb`, `handR` with its point, `stance`, `seat` all
arrive on the ghost and show. Give a key three letters or more: `p`, `q` and the like are the frame's own.

`MOV_ghost(rs, head)` (`24:346-357`) is for the older moves, packed as `g: [code, value]`: 1 swimming, 2 hanging, 3 rope
or line, 4 a keg in his hands, 5 teeter, 6 out of breath, 7 sitting, 8 balance. `MOV_GHOSTED` (358) lists the keys they
replace, `MOV_unghost` (362-370) puts them back. **A code is needed only for an array (`hold`) or for something the game
draws at his hands** (`hubGhostPaint`, `98-hub.js:447`, paints the keg and the rope). A seized foe is one of those.

What is drawn by the game and not by the rig (afterimages, `act.draw`, `drawExtra`) does not show on a ghost.

### 7.2 One world on several devices (`98-net.js`; `DESIGN.md`, "A shared world")

- His own hero answers at once on his copy; the host's copy of him does the same a moment later, from where he stood
  then (`netDone`, `netCatch`, 203-237). Told are: a slot's skill (0 to 5), a roll (6: from the BUS event `'dodge'`,
  662), an execution (7) and a swing's step-in (8). Interact, potion, dodge and the slots go as presses (`NET_ACTS`, 37).
- **A move from a prompt needs nothing**: the same press is seen by the host's hero beside the same thing.
- **A move that takes the roll's place** must still emit `'dodge'`, or the host never hears of it, and the two copies
  each decide from their own place; near the edge of the reach they can differ. Send which it was and to where (a code
  of its own beside 6, 7, 8) if that shows.
- Others see him by the rig frame, plus `an`, his action's name (300), as a stand-in action (849-855). A stand-in has
  `collide: false` only for the hang and the rope (854).
- A skill's cast is sent and each copy runs the skill's own `cast` (642, 858). The next press of a combo is sent as
  `again` with his aim and the point he aims at, **not his stick** (180, 880).
- Only the host deals damage. A blow on a player elsewhere waits up to `TUNE.netGrace` **for a roll he had already
  pressed** (`netGraced`, 686). Nothing waits for a guard: online a parry's window would be the host's, unless this
  learns the press.
- Slot presses while an action runs reach the host's hero only in `MOV_carry` and `MOV_hang` (253, 269, 651).
- The correction leaves him alone in `collide: false`, `dropin`, `execute` (523) and loosens above 1.35 times his run or
  with `act.z > 0` (519).
- To be filed, checked by `node tools/hub-sim.mjs --page examples/emberdeep.html --census`: a new kind of thing in
  `L.things` in `NET_THING` (441), a new mechanic in `NET_MECH` (477), a function that makes effects outside a hero's
  own action in `NET_MAKERS` (78-91). A foe carried by a hero is in the foe's record already by its place; that it is
  held (`exeBy`) travels as a flag (317).

### 7.3 A party on one screen (`86`), versus (`87`), a split screen (`88`)

- Take the hero as `h` everywhere: `heroInput(h)` for stick and aim, `heroKeys(h)` for keys (null for a bot's seat),
  `heroSeat(h)` true for players 2 to 4 (no tips for them). The census in `tools/ed-party-sim.mjs:82` counts each literal
  `ED.hero` and `game.input`.
- The step after the heroes pulls the party back onto one screen (`PTY_leash`, 114). It leaves alone who has
  `collide: false` or is in `MKB_launch` or `dropin` (104-107). A long move without `collide: false` can be cut short by it.
- **A seat that leaves has his action ended; one who is moved as another joins has it dropped** (`19:264, 289`).
- In versus no blow knocks down or lifts (`VS_blow`, `87:78`). A move that looks for foes must add
  `rivalsOf(h)` (`19:74`) or it does not see the other player.
- In a split each view draws the world in the same step. A draw never changes the world and never draws from
  `Math.random` for play: it is swapped for another stream meanwhile (`88:115-121`). What must happen once a frame asks
  `viewFirst(r)` or `viewOnce(r, o)` (89-92). Loop over `viewHeroes(r)` to draw each hero's own things.
- In the steep views (from above) a height looks shorter; anything drawn at his hands or feet over a pit goes by
  `MOV_drawZ(h, view)` (`24:823-826`).

## 8. The autopilot

It plays every balance run, the attract mode's clips and the test that the moves are inert. It presses the same virtual
buttons a player does (`h.bot.input`), and drives a hero unless `h.bot.manual` (`93-autopilot.js:263-264`).

- **It must not take a new thing, except in a show** (`h.bot.show`): the runs are compared with older ones. The pattern:
  `MOV_heroStep` gives a bot no prompt and calls `botKeg(h); botRope(h)` instead (`24:1192`); both start with
  `if (!B || !B.show || B.manual) return` (`93:245, 254`). Executions are the exception: it takes every one (`23:105`).
- **It must get out of whatever the world does to it.** Thrown into deep water it swims for the nearest bank (111-114);
  on a ledge it climbs back by itself. A new trap (a web that holds him, a foe that grabs him) needs its line at the top
  of `botThink`.
- **It rolls and it fires skills by their tags.** What a roll does in front of a wall, it does too, unless the hook asks
  `h.bot`. A held skill is held by it only if tagged `channel` (229-233, 214).
- **A new skill changes every hero it builds**, because it learns skills with `rnd.pick(fresh)` over all it may have
  (86-87). Measured (`newskill.mjs`): one more shared skill without `noAuto` gives the trial Wanderer other skills; with
  `noAuto: true` all three trial heroes stay the same (the precedent is `29-codex-skills.js:410`). Codex and Dan, with six
  slots full from the start, did not change either way.
- New floor that kills goes into `BOT_BAD_FLOOR` (21), which `PTY_open` (`19:293`) reads too.
- It sees no height. For it, `botWalkable` (22) decides.
- How often a roll meets stone, measured (`hook.mjs`, one minute of its play, fresh level 1 hero kept alive): depths 1,
  2, 4, 6, 8 gave 18, 19, 48, 26, 30 rolls; **a tall wall stood within 60 ahead of 5, 8, 18, 11, 10 of them** (about a
  third), a low wall ahead of 2, 0, 0, 0, 1, a tall wall right at his back in 2, 4, 8, 1, 6.

## 9. Which random numbers a new thing may draw

| Stream | What it is | A new move |
|---|---|---|
| none | poses, idles, everything in a `draw` | must draw none that matter. `24-moves.js`'s poses draw none (its header, line 7) |
| `Math.random` | the world's: particles, damage spread, the monsters' minds | may, for its own effects, **only once it changes play anyway** (`MOV.applied = true` first): one more draw moves every later one. Never in a draw. In scenes and rounds it is a seeded stream (`98-hub.js:74`, `91-attract.js`) |
| `rnd` (`00-core.js:149`) | combat and loot rolls, reseeded by rounds, scenes and seats | only for a roll of its own in play; never in a draw, never while a level is built |
| the level's `R` (`RNG(rec.seed)`, `50-levels-core.js:355`), given to `place(L0, R)` and `decorate` | everything placed in a level | **never one draw more.** It moves all that is placed after it, at every seed: the filmed clips, the moments, `hubFingerprint` and the tests that hold them |
| **its own**, `RNG('emberdeep:<name>:' + L0.rec.seed)`, after the level is built | the pattern of the ropes and lines (`MOV_place`, `24:899-906`, on the level's first step) | **this one**, for anything new in a level |

A depth in a 52in1 round is built alike on every copy only if what builds it depends on the seed alone. A set-up that
looks at a setting of one device, or at the hero's gear, breaks the round (`netPrint` compares the lists).

## 10. What must hold, and what a test pins

- **`?moves=off` plays the game as before**, and the autopilot's 600 steps at depths 1 to 15 are the same with the
  moves off and on until `MOV.applied` turns true (`tools/ed-moves-test.mjs:5-, 107-113`). Start every new move with
  `if (MOV.off) return false;` and set `MOV.applied = true` where it first changes play.
- **Every word a player reads is a line** in `24-moves.lines.json` (or its part's): `lines`, `notes` for the
  translators, `max` for the touch verb (10). An action's name in the code looks like a word to the checker: put
  `/* not words */` after it. `node tools/ed-words.mjs --ids` and `--strict` hold both.
- **Do not tune numbers** (`CLAUDE.md`). A new number is a knob in `01-tune.js`, with its row in `TUNING.md`.
- **The 52in1 round's hero is a level 1 Wanderer** (`ROUND_HERO`, `98-hub.js:32`) whose spare point the autopilot
  spends. Another starting skill or another skill it may learn changes the round, its balance and its measured limits.
- **The filmed clips and the moments** (`91-reel.js`) name their skills and stand on exact layouts; a change to a level's
  build, a roll or a basic attack changes what they show (`tools/ed-reel-test.mjs`), and the covers were chosen at given
  seconds (D241).
- **Records in a shared world are small**, 75 to 270 bytes a hero's frame as measured: a few scalar keys, not a pose.
- `heroFree(h)` (`20:418`) is what "may he do something now" means to every prompt.
- **The moves' files**: a new move of the hero is state on him (`h.MOV_x`), a part in `MOV_heroStep(h)`, a part in
  `MOV_heroDraw(h, r)`, an `end()` that lets go (`DESIGN.md:725-733`).

Traps, each met while reading or trying:

1. `moveK` left out is .3, not 0 and not 1.
2. A foe is pushed out of him at any height (`30-monsters-core.js:337`).
3. A roll never passes a foe: it shoves it ahead. Measured (`rollinto.mjs`): a husk (mass 1), a knight (2), a bulwark
   (2.5) and a brute (3), each stunned, were pushed 67 to 70 of the 74 units he rolled, and he ended in front of each. "Dodge
   through" needs the foe set aside for that step.
4. A foe lifted off the floor falls by itself: `m.z > 0` and no flight means the falling branch takes it
   (`30:315`), unless `m.leaping`, or its place is written again each step after the foes have moved.
5. Blows ignore height: `hitCone` and `hitCircle` (`10-combat.js:158, 165`) test the ground alone.
6. A thrown foe lands where its arc ends: at a throw of 230 across and 90 up the husk flew over the whole gap and stood
   on the far side; at 140 and 40 it came down in the dark and died (`seize.mjs`, `seize2.mjs`). Aim the arc at the spot.
7. A level's exit does not call `end()` (2.1).
8. The portal key goes through `cancel: false` (2.1).

## 11. The knobs the openings touch

Two rolls at the start (`20:22`), one back each 1.4 s (`01-tune.js:33`). Mercy after a hit .35 s (35). A humanoid struck
hard at or under .25 of its life reels for 2 s (70-71; an elite at .6 of that: `23:51`), and executing it gives .06 of his life and
a roll back (72; `23:89`). A perfect dodge slows the world 1.1 s (120). Depths: 1 kegs, 2 wards, 3 chasm and ropes, 4 gale,
5 magma and the Cinder King, 6 ice, 7 brood, 8 pylons, 9 time wells, 10 webs and the Brood Mother, 11 the dark, 12 blood
rush, 13 launch pads and lines, 14 flooded canals, 15 quake and the wyrm (`50-levels-core.js:11-28`); past 15 two to four
of these at once, a composed boss every fifth (47-57). So what a hero can do **with his own body and the pack before him**
is there at depth 1 and at 20; what hangs on one element is not.

## 12. Openings

Scores are how much better I think the game would be, 1 to 10.

### A. The roll answers the room: vault a low wall, kick off a tall one (M, 9)

**Play.** He rolls at a low wall and goes over it on one hand, the pack goes round. He is backed against a wall by
a pack of eight: he rolls **into** the wall and comes off it in a backflip over their heads, behind them. Today the stone
simply stops the roll. Being cornered turns from the worst place in a room into the best, if you dare to turn your
back; a low wall turns from furniture into a line of defence. No new button, no word to read: the press everyone knows.
A skill pressed in the flight (it waits in `slotQ`) becomes the blow he lands with.

**Moves.** Vault: the engine's, run on all three heroes over a real low wall of depth 1: .50 s, 17 high, ending on the exact spot
(`vault.mjs`, `sheet-vault.png`). Kick: an action of its own: `wallslide` and `kickOff` or `aerial` with `flip` for the
Wanderer, `air` and `dash` for the other two: .58 s, 30 high, 62 far, drawn and looked at (`wallkick.mjs`,
`sheet-wallkick.png`): a clean backflip on the Wanderer, a folded folio, a tucked beast.

**Where.** `20-hero.js:274-281`, between the angle `a` and `h.dodgeT = dodgeTime`: ask
`ED.L.map.wall(h, a, { reach })` (gives `x, y, nx, ny, top`), then `MOV_vault` or `MOV_wallkick`, written beside
`MOV_roll` (`24:1086`). Keep the charge spent and `BUS.emit('dodge', { h })`, so every power that hangs on a roll
(`40-loot-core.js:693, 770`, `41-loot.js:345`, `28-progression.js:313`, `27-skills-spells.js:796`) and the shared world
work. Mend `30-monsters-core.js:337` to leave a foe alone when he is a body's height over it. Let `20:174` and `191` count
it as a roll, so a vault through a blow is a perfect dodge.

**Level design.** Low walls exist only in some of the big halls' rooms (35% of them, three cells long:
`50-levels-core.js:209`) and in arena vaults (`52-layouts.js:209`): on four visits I counted 3, 0, 4, 3 walls at depth
1; 1, 5, 3, 1 at depth 2; none in most caves and islands. A pass of its own stream that lays more, a broken line of them
where a pack stands, archers behind them, makes the vault matter; they stop low shots already (a bolt bursts where the floor is higher
than it: `10-combat.js:219`).

**Risk.** The autopilot rolls into walls a third of the time: give it the plain roll (`!h.bot || h.bot.show`), or every
balance run changes. In my run three of five husks were within 30 of where he landed, partly because he herded them there: fix
line 337 first, then judge the distance. Online the two copies may choose differently at the margin (7.2).

### B. Stand your ground: a guard that parries (M, 9)

**Play.** Everything today says roll. A held skill says stay: it stops what comes from the front, he walks at half pace
behind it, and each blow it stops costs him something (ember is there to be spent). Raise it as the blow falls and it is a
parry: the foe's swing breaks, it stands open and reels. **E then executes it**: the finisher that exists becomes a prize
for nerve, where today it asks for a foe at a quarter of its life. A bolt met by a parry goes back where it came from. Against a
crowd from all sides it is wrong, against a brute's slam it is a thrill. The Wanderer's third slot is empty at depth 1.

**Moves.** None new. `stance: 'guard'` or `pose: 'block'` on all three; `parry` 0 to 1 in .35 s on the Wanderer (Codex:
the folio flung open, Dan: the scythes thrown apart, a small pose each). **Run in memory** (`parry.mjs`): the swing of a husk at full life
met at .12 s of the guard, no life lost, its swing cut, the prompt "Execute the Husk" up, E pressed, the husk slain.

**Where.** A skill `def('skills', 'guard', { character? , noAuto: true, ... })` as a channel: `26-skills-melee.js:221`
for `hold` and `release`; the blow at `20:167` (`heroBeforeHit`: 0 to stop it); the front by `MON_front`'s way
(`31:48`); breaking a guard, already written for the monk (`31:611-627`); reeling by `m.reelT` (`23:51-53`). For the
monsters: unblockable blows are those of area and floor (`hit.tags`).

**Risk.** Given as a starting skill it changes the 52in1 round and the newcomer's first minute; given as a skill to
learn (unlock 2) with `noAuto` it changes neither. A parry that opens a foe at any life is strong: a knob, off elites by the rule
at `23:51`. Online the parry's window is the host's (7.2).

### C. Seize a foe and throw it (L, 9)

**Play.** A small foe that is staggered or reeling: tap E executes it (life and a roll back), **hold E** and he has it
over his head. Then the room decides: into the chasm, into the lava, onto a keg, into its own pack (they go down like
pins), off a bridge. The kill you take against the room you could clear: a real choice every time, and a sight.

**Moves.** `hold` and `toss` on all three bodies, as with the keg; for the foe `down`, `hurt`, or arms flailing as in
the fall (`46-mechanics-a.js:192-202`). **Run in memory** (`seize.mjs`, `seize2.mjs`): a husk held .9 s over the
Wanderer's head, never more than .2 across and 1.6 up from his hands; thrown at the chasm of depth 3 it fell in and
died, credited to him, with its experience.

**Where.** Held like an execution's victim (`23:60-61, 70`: `m.st.stun`, `m.exeBy`, `m.atk = null`, `m.rigState`), its
place written each step; the prompt beside the keg's in `MOV_heroStep` (`24:1188`); tap or hold as in the town
(`90:402-419`). The flight and the crash exist twice: `SKM_bowl` (`26:491-528`, the kick: wall slams, up to 3 foes
bowled over, dominoes) and `MKB_crash` (`47:670`). The pit takes a thrown foe by itself (`MKA_fallCheck`, `46:168-179`),
as long as it comes down over it.

**Risk.** The largest: a foe in his hands in the monster loop (trap 4), slain while held, he slain while holding, the
level left (2.1), a friend's blow; a record and a ghost code; none of the big ones, no bosses, no flyers. In versus, off.

### D. The basic attack ends where the stick says (S to M, 8)

**Play.** The third press of the chain is always the spin. Let the stick choose: **toward the foe**, a lance thrust that
runs through the line behind it; **away**, a parting cut and a hop back out of reach; **still**, the spin. The button
pressed most in the whole game gets a decision in every chain, from the first husk to depth 60, and nothing to
learn before it is fun: whatever you do, something good comes out.

**Moves.** `thrust`, `spin` are there; away: `rising` or `sweep` with a hop (`z` and `air`). Dan's third is a
scissor cut and Codex's basic a stream of quills: each needs its own two (Dan: impale, a tail sweep; Codex: a lance of
quills, a page burst that pushes him back).

**Where.** `again` at `25-skills-core.js:168`: before `act.combo.press()`, swap `combo.moves[2]` by the stick (the chain
is a plain list, `engine:6466-6483`); its hit row in `BLADE_HIT` (`25:141-142`); Dan's at `22:508-520`; Codex's in
`29-codex-skills.js:227`.

**Risk.** `again` goes online with the aim and not the stick (`98-net.js:180`): send the choice. The autopilot always pushes toward
its foe: keep the spin for it. The clips show the spin.

### E. Riposte: a perfect dodge is an opening (S, 7)

**Play.** Roll through a blow, the world slows, and today that second is only time. Let the basic attack in it be a
lunge **at the one who struck**, from wherever he is, that breaks its stance and leaves it reeling if it is a man. The
reason to roll late and toward, not early and away.

**Moves.** The thrust out of a roll exists (`25:154-158`), but goes the way he rolled, often away from the foe. Point it.
For Dan the pounce, for Codex a folded page dart: both in their skills already.

**Where.** `heroDodgedHit` (`20:172-179`): keep `hit.src` (`h.MOV_open = hit.src`); `25:154`: if `h.perfectT > 0` and it
stands, face it and close the gap; end `perfectT` with it.

**Risk.** With `TUNE.perfectSlow` at 0, `perfectT` is 0: use a clock of its own. In a party nothing slows, the opening
still counts. He cannot run past a foe (trap 3): let the blow throw it aside, as the piercing lunge does (`26:310-313`).

### F. Sprint, and what you can do out of one (M, 7)

**Play.** A cleared level is a long walk. After two seconds or so of running with no foe that knows of him he leans into a sprint.
Out of it the roll is a slide on the hip that takes the legs from under a line of small foes, and the basic attack a
flying kick or a running cut: **how you enter a fight** becomes a choice (creep and take one from behind, or arrive).

**Moves.** `sprint`, `hipSlide` with `slideOn: 'hip'`, `flyingkick`: all free on the Wanderer. Codex folds and
skims, Dan already runs low: `dash` and `crouch` serve.

**Where.** `20:312-319` (his top speed), the calm of `MOV_lively` (`24:222`: no foe aware within 200); the slide at
`20:274`; the kick at `25:154`.

**Risk.** Faster walking shortens every measured run and every clip: a player's only, off for bots, and a knob. Above
1.35 times his run the online correction lets go of him (`98-net.js:519`).

### G. First blood: anyone who has not seen you can be taken from behind (M, 7)

**Play.** Measured as he lands on a first visit (`aware.mjs`): depth 1 has 94 foes, none aware; 45 are humanoid and 18
of them have their back to him; at depth 12, 107 foes, 54 humanoid, 27 with their back to him. Yet stealth is for the Wardens
alone. Walk slowly behind a pack's last man, E, down he goes without a word, and the next. One noise and the seven others turn.

**Moves.** The silent takedown (`E.Action('takedown')`, from behind), `crouch` for the creep, a `lookAt` for the foes.

**Where.** `exeKind` (`23:20-24`): the `m.arch.takedown` condition; `AI.aware` (`30-monsters-core.js:194-205`), which
wakes a pack at 150 units with a clear line **whatever way it faces**, or at 60 through anything: it needs a rule for slow
steps and turned backs, which the Wardens' senses have (`E.sees`, `32-wardens.js:4-9`). The noise is there
(`makeNoise`, `23:41`).

**Risk.** It changes how every fight in the game begins, so it needs the owner's eye. Pace: a hack-and-slash that waits
is slower. As a rule of certain rooms (sleepers at a camp, a barracks) it is safe and better.

### H. Get up swinging (S, 6)

**Play.** On his back in a ring of foes he has one answer, the roll. A skill pressed while he lies becomes a low sweep
round him as he rises, that takes the nearest off their feet: the answer when no roll is left.

**Moves.** `sweep` (it reads well) with the last beats of `getUp`; Dan's tail and Codex's folio open in a ring: a pose each.

**Where.** `knockDown` (`20:134-145`): from 60% of the time on, read `h.slotQ` as `MOV_lift` does (`24:469`).
**Risk.** Online the slot press while `down` is not passed on (`98-net.js:253`): add the name.

### I. Take a brand (M, 6)

**Play.** Every level has braziers (`L.torches`, `50-levels-core.js:379`). E takes a burning brand in the left hand: kegs
light at a touch, webs burn away (fire over a web is found by itself: `33-beasts.js:368-370, 462`), his own circle of
light in dark places, a thrown fire. It is out after a while, or in water. One simple thing that means something else at each depth.

**Moves.** `carryHand: -1` with a small `hold`, or the left hand on a point (`handL`); `aimThrow`. Codex: the gauntlet;
Dan: in the jaw. In the dark (depth 11) the braziers are taken out of `L.torches` and are things (`47:231`): start there.
**Risk.** Overlaps with the lantern rules of the dark; a new light each hero (the budget of lights).

### J. Let go with a blow (S to M, 6)

**Play.** On a rope or a line a skill's press waits and a roll does nothing (`24:1006-1073`). Let the press **drop him
onto whoever is under**: a plunge with a ring of dust. The ride, which he only watches today, becomes aiming.

**Moves.** `plunge` the blow (the launch pad's landing has it: `47:628-650`), poses on all three.
**Where.** `MOV_swing`, `MOV_ride`; only over floor (`MOV_near`'s walk test). **Risk.** Depths 3, 13 and mixed ones
only; slot presses online (`98-net.js:253`).

### K. The floor and the blow show in his body (S, 6)

**Play.** No new rule, but the game tells you with his body what it tells you now with numbers: on fire he beats at his chest, on
hot stone he hops, on ice a foot goes, in the quake he stumbles, in the gale his arm is before his face, a heavy blow from the
left throws him to the right.

**Moves.** All free on the Wanderer: `burning`, `hotFoot`, `slip`, `stumble`, `faceArm` (with `braceDir`), `hurt` with
`hitFrom` and `hitK`, `plunge`, `surface`. Codex and Dan need two or three poses between them; the leaned-away hit is the one worth it.

**Where.** Beside `MOV_lively` at `20:344` (keys only, no random numbers); the blow's side is `h.hitA` (set in
`heroReact`, `20:115`). `true` for `burning`; the others as in 3.1.
**Risk.** They do not move his shots (3.1), but they change the look of a fight: judge it in the game. A word under an
action's `pose` is not shown.

**Which first.** A, B and D are there at depth 1, need no level to be rebuilt to be good (A's vault gains from more low
walls), and each makes a button better that a player already presses. C is the showpiece. K is polish that costs
the players nothing to learn. A and C both need line 337 of `30-monsters-core.js` mended or worked round.

## 13. What I ran

All in `hero/`, on the committed page, no browser, no error reported by the page in any.

| Script | What it showed |
|---|---|
| `ends.mjs`, `leave.mjs` | section 2.1's table |
| `states.mjs`, `words.mjs`, `hits.mjs` | section 3.2's numbers; Codex and Dan answer none of the engine's newer words |
| `ghost.mjs` | which keys reach a ghost (7.1) |
| `keys.mjs` | the free keys (6) |
| `lows.mjs` | low walls counted, four visits a depth |
| `vault.mjs`, `vaultstrip.mjs` | the vault on three heroes; `sheet-vault.png` |
| `wallkick.mjs` | the wall kick on three heroes; `sheet-wallkick.png` |
| `parry.mjs` | guard, parry, reel, execution, against a husk's own swing |
| `seize.mjs`, `seize2.mjs` | a husk lifted and thrown, over the gap and into it |
| `over.mjs` | foes are shoved from any height |
| `rollinto.mjs` | a roll pushes any foe ahead |
| `hook.mjs` | how often a roll starts at a wall |
| `aware.mjs` | how foes stand as a depth begins |
| `newskill.mjs` | what one more skill does to the heroes the autopilot builds |
| `blows.mjs`, `gait.mjs`, `sheet.mjs` | the pictures `sheet-*.png` |

The prototypes set the action on `h.act` directly and are not product code: the parry set the foe's reeling itself, the
throw aimed by hand, the wall kick was started by the script and not by a roll.

## 14. Not checked

- No browser: nothing seen in the game's own frame, moving, with its light, effects and camera. The figures were drawn
  alone, in the isometric view, one facing (the wall kick and the vault along one level axis). The three-quarter, top-down
  and brawler views were not looked at.
- No test suite was run.
- D to K were not built, only read for: the finishers, the riposte, the sprint, stealth, the sweep from the floor, the brand, the drop
  from a rope. Of G only the count of foes was measured.
- Nothing was tried in a real shared world, a party, versus or a split; sections 7.2 and 7.3 are from the code and `DESIGN.md`.
- `85-join`, `87-versus`, `88-split`, `98-hub` and `98-net` were skimmed for what they ask of a hero's action, not read
  whole; of `26` to `29`, `31` to `36`, `40` to `47` and `56`, `57` only the parts named here.
- Whether any of it feels good, and any balance: neither can be told from here.
- Line numbers were read at 2721bfae; those written with `~` are near, not exact.
