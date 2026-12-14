# Handoff: Emberdeep on 52in1, the design of Part G, the hero's new moves (G-1 to G-4)

> **Status (2026-12-14, at v0.151.2):** G-1 landed as v0.151.0 (`e2b86def`). G-2 (the knock and the kegs) is built and reviewed on branch `claude/52in1-part-g2` (commit `da97865e`, WIP: its final suites not yet run; its notes are in [HANDOFF-52IN1-NOTES.md](HANDOFF-52IN1-NOTES.md)). G-3 (swimming) and G-4 (the void: ledges, ropes, zip lines, landing rolls) are not started: build them from sections 4.4 to 4.8 and 8 below. This is the frozen design the implementing agents were briefed with, part of [HANDOFF-52IN1.md](HANDOFF-52IN1.md) (the plan, its status and its rules); where the code as built differs, the code wins, and the parts landed since it was written moved line numbers (re-find a line by its quoted text). Paths under `scratch/` were a working session's scratch files and are gone. This file goes when its parts have landed.

---


Read at main `d7d92d69` (v0.145.0); every `file:line` below is the file as it stands there (re-find a line by its quoted
text once Parts B to F have moved it). Part B (every word a line, `TX`/`CAPS`/`TXS` in 00-core.js, one
`<part>.lines.json` per file) is in progress; Parts C-2, D, E and F land before G (the plan's order), so this design
writes its words as lines from the start, adds its clips to Part E's scene registry, its moments to Part F's, and one
field to Part D's ghost frame. Where E or F has not landed when a G version is ready, that version's clip or moment
waits for it; nothing else in G depends on them.

Built from Design 1 (the winner: the smallest change that meets the plan as written), with Design 2's grafts, and every
factual error of both fixed against the code (section 12 lists them).

---

## 0. The answer in one page

- **G1, the way in:** Emberdeep keeps its controller (the plan's call 7). Every move reaches the bodies as rig-state keys
  the engine's Humanoid already draws; the few behaviours are ordinary hero actions (`startAction`) in one new file,
  `src/emberdeep/24-moves.js` (prefix `MOV_`, handle `MOV`). No `E.Mover` ever holds the hero.
- **The seam:** seven small edits in `20-hero.js`, two lines in `90-scenes.js`, one word in `99-start.js`, new rows and
  checks in `18-characters.js`, eight knobs in `01-tune.js`. Logged as one core-file exception (section 9).
- **The engine does not change:** nothing to port to the agent edition, no API docs, no `API-INDEX.md` change.
- **What the moves are:** lively idles, a knock that throws him off his feet with mercy after it, carrying and throwing
  powder kegs, swimming in deep water, catching a ledge (and climbing back or letting go), a rope across a chasm, a zip
  line between spires, and a roll out of a long launch. Each for the Wanderer (the Humanoid's own poses), Codex and Dan
  (their own rigs).
- **Off switch:** `?moves=off` (or `__ed.MOV.off = true`) makes every hook do nothing: the game plays exactly as the
  build before Part G. Tests and `--compare` filmstrips use it.
- **Four minor versions,** each with its clips and moments (plan G3): G-1 lively (poses only: balance output
  byte-identical), G-2 knocks and kegs, G-3 swimming, G-4 the void.

---

## 1. G1: the way in, and why (evidence fixed against the code)

| Question | What the code says |
|---|---|
| Does the Humanoid draw the Mover's states without a Mover? | **Yes.** They are plain rig-state keys. `_movePose` (doc 8191-8204, body from 8205) reads `swim/afloat/stroke/room`, `swing/swingMove`, `hold/toss`, `teeter`, `look`, `stretch`, `tap`, `sit`, `doze`, `balance`, `pant` (weights at 8212); `HOOKS.pose = _movePose` (8427) is called from `Humanoid.update` (4933). The Humanoid reads `hang/hangZ` (4846: "hangZ: its top above the feet"), `down` (4871), `flip` (4937), and `lookAt` through `HOOKS.head` (4942; the hook at 5757: a point, a thing, `{ yaw, pitch }` or `'camera'`). The afloat drawing is `HOOKS.afloat` (5358, defined 9806). Emberdeep inlines the full engine (`src/emberdeep.template.html:78`) and already builds the state each step (20-hero.js:321-331). |
| Can `E.Mover` see Emberdeep's edges? | **No.** `TileMap.height()` is 0 on every floor cell (engine 6112); the void is blocked floor at height 0 (50-levels-core.js:371-372). The Mover's teeter needs `z − heightAt ≥ 8` (`low()`, 9656), its ledge a wall face over a drop (17j, 9884). Only its swim would work (`_swMap`, 9827, with `swim: ['deep']`). |
| Does it drive from Emberdeep's inputs? | **No.** The Mover reads `ctl.move()` and `ctl.map`; the autopilot's input returns `[0, 0]` from `move()` and steers through `worldMove` (93-autopilot.js:13; 20-hero.js:198). Emberdeep has no jump, crouch or sprint (00-core.js:38-50), which the Mover's pull-up and climb-out are bound to. |
| What would a hand-off bypass? | Status speed (`sp`, 20-hero.js:252, 284, 310, 330); `traction`, `speedK`, `drift` (300, 311-312; ice 50-levels-core.js:306, wind 46-mechanics-a.js:597, launch 47-mechanics-b.js:618); dodge charges and i-frames (255-265; `h.inv` in `dealDamage`, 10-combat.js:107); witch time (236); the action queue (`h.act`, `h.slotQ`, 273-274); solid things (`collideUnit`, 342-347); the knock (10-combat.js:146); the near miss (175-188); the mocap wrapper (96-hero-clips.js:106-112). The Mover's knock also has its own numbers (90/120, mercy .6: 17h, 9723-9785) where Emberdeep has `TUNE.hurtInv` .35 (01-tune.js:35). |
| Do Codex and Dan gain anything from a Mover? | **No.** `CodexRig.update` (21-codex.js:121) and `DanRig.update` (22-char-dan.js:46) read none of these keys: their poses are Emberdeep's work either way. |

**What needs no seam,** because every behaviour is an ordinary `h.act`:
- `useSlot` refuses while a non-free action runs (25-skills-core.js:38), and the controller parks the press in
  `h.slotQ` (20-hero.js:273); with `cancel: false` the dodge refuses (255) and parks in `h.dodgeQ` (256);
- the touch auto-basic returns while a non-free action runs (heroAutoBasic, 20-hero.js:227);
- `exeTarget` returns null (23-executions.js:27), so no execution prompt while he swims, carries or hangs;
- the captured clips stop (`HCL_cancel`, 96-hero-clips.js:102) and a hit clip never starts (149);
- statuses and floor effects act through `sp` and `h.speedK`, which an action sets in its own `update` (run at 284,
  before 300 reads them; `floorEffects` runs earlier, 90-scenes.js:57).

---

## 2. The seam: every core edit, exactly

`DESIGN.md:22-46` names these files "core: must NOT edit". Part G edits four of them (and adds knobs to `01-tune.js`,
which `DESIGN.md:50` prescribes). One decision covers all of it (section 9, D-b). Each edit lands in the version that
needs it.

### 2.1 `src/emberdeep/20-hero.js` (seven edits, about fifteen lines)

1. **`collideUnit(u, map)`** (342-347), G-3: an optional map for the non-foe branch:
   `else (map || L0.map).collide(u);` (345).
2. **The hero's collision** (313), G-3 (the `MOV_catch` call joins in G-4):
   ```js
   const bx = h.x, by = h.y; if (!(act && act.collide === false) && !MOV_catch(h)) collideUnit(h, MOV_wet(ED.L));   // an action over the void owns his place; a landing on the void catches the lip; deep water is open to him (24-moves.js)
   ```
   (`act` is the action captured at 293.)
3. **`knockDown`** (127-136), G-2: a hop, a flinch afloat or hanging, mercy after the get-up:
   ```js
   function knockDown(h, t = .45) {
     if (h.act && h.act.noDown) return;   // afloat or hanging: the blow is a flinch (24-moves.js)
     const f = h.hitA !== undefined ? h.hitA : h.facing; h.facing = f;
     let up = null, z = 0, vz = MOV_hop();   // thrown off his feet: a short hop with the shove (TUNE.knockHop; 0 with ?moves=off)
     startAction(h, { name: 'down', cancel: false, moveK: 0, face: f, z: 0, rig: { down: 1 }, update(dt) {
       this.t += dt; this.cancel = this.t >= t * .6; h.inv = Math.max(h.inv, .2);
       if (vz || z > 0) { vz -= 520 * TUNE.gravity * dt; z = Math.max(0, z + vz * dt); if (!z) vz = 0; this.z = z; this.rig = { down: 1, hurt: z > 0 }; }
       if (this.t < t) return true;
       if (!up) { up = new E.Action('getUp', { body: h, speed: 1.8 }); up.update(.22 / 1.8); }   // (he already lies flat: from its 'sit')
       const going = up.update(dt); this.rig = up.rigState(); if (!going) MOV_mercy(h); return going;
     } });
   }
   ```
   With `?moves=off` (`MOV_hop()` 0, `MOV_mercy` a no-op) it is exactly today's knockdown (`z: 0` gives the same `h.z`
   as an undefined `act.z` at 302). The hop's z passes the 2-unit step (engine 6136), so a blow near a lip carries
   him over the void; he comes down there and the seam's catch takes the lip (G-4).
4. **The lively hook,** G-1, right after 327 (the blade check), before the roll's `flip` (329):
   ```js
   if (!act && h.dodgeT <= 0) MOV_lively(h, rs, dt, town, mlen);   // idles, an edge, a beam, out of breath (24-moves.js)
   ```
   It runs for every body (before the `ownLayers` return at 332).
5. **Footsteps** (336), G-3: `... && h.z < 1 && !(act && act.quiet)) sfx('step', ...)`: no footsteps afloat (the swim
   runs at 42 u/s, over the 30 that sounds a step).
6. **No shadow afloat or hanging** (414), G-3: `if (!h.dead && !(h.act && h.act.noShadow)) r.shadow(...)`.
7. **The mercy blink and the hidden hang** (418), G-2: `alpha: h.dead ? 1 : h.fade !== undefined ? h.fade : MOV_alpha(h)`.
   `h.fade` stays Blink's (27-skills-spells.js:914, 935, 951, 957) and wins while it runs.

Left alone on purpose: the wound layer (334) may lay its hand on his side while he sits or pants below a third of his
life (it reads as wounded and winded); drinking (282) is allowed afloat and while carrying (one hand).

### 2.2 `src/emberdeep/90-scenes.js` (two lines, G-3)

- **68,** the flow field aims at his last dry cell while he swims, hangs or flies over the void:
  `if (L0.flow && h.alive) { const g = MOV_ground(h); L0.flow.update(g[0], g[1]); }`.
  Why: `FlowField.update` runs `d.fill(1e9)` (engine 6942) before it returns on a target with no seed (6952), and
  `FlowField.dir` then steers straight at the target (7001-7003); `AI.steer` uses it (30-monsters-core.js:152). Today,
  every launch arc and every dodge over a gap sends melee foes straight at him, into walls and banks.
- **70,** the camera's height: `8 + Math.max(0, h.z || 0) * .7`, so hanging (z −26) and letting go (to −80) never pull
  the view under the floor.

### 2.3 `src/emberdeep/99-start.js` (one word, G-1)

`window.__ed` (38) gains `MOV`.

### 2.4 `src/emberdeep/18-characters.js` (G-1, rows added in each version)

- `CHAR_STATES` (82-88): rows may carry a fourth element `o`: `{ move: true }` (the joints must move),
  `{ look: true }` (the head must turn), `{ below: true }` (joints may go under the floor: lying in water). Rows per
  version: section 5.
- The BODY CONTRACT comment (33-48) names the new keys (section 5) and one new field, `headYaw` (radians: where the
  head is turned now; the Humanoid has it).
- `checkRig` (96-143): for each row, after the existing checks, as plain sentences in `problems` (so `ok` turns false
  and `ed-character-test` fails as it does today):
  - `move` rows: every one of `hipC, shC, head, handL, handR` within 1 unit (× `o.size`) of where idle puts it, at the
    same facing → "*label*: the body stands as at idle: a move it ignores (see the BODY CONTRACT)";
  - `look` rows: `Math.abs(rig.headYaw || 0) < .3` → "*label*: the head does not turn (headYaw)";
  - `swim`: the hips' world height at least 3 under idle's; `hang`: both hands' world height above the head's;
  - `below` rows use −40 instead of −12 as the far-point floor (121).

### 2.5 `src/emberdeep/01-tune.js` (the prescribed path: `DESIGN.md:50`)

New group `'Moves'` in section `'hero'`, tier 2 (`ed-tune-test` checks default within range, `about`, `where`):

| id | label | default | min | max | step | unit | version |
|---|---|---|---|---|---|---|---|
| `knockHop` | Knockdown hop | 70 | 0 | 85 | 1 | u/s | G-2 |
| `carrySpeed` | Carrying speed | .8 | .3 | 1 | .01 | x | G-2 |
| `kegThrow` | Keg throw range | 110 | 40 | 200 | 5 | (units) | G-2 |
| `swimSpeed` | Swimming speed | .5 | .2 | 1 | .01 | x | G-3 |
| `ledgeWait` | Hang before climbing | .6 | 0 | 3 | .05 | s | G-4 |
| `fallCost` | Letting go of a ledge | .1 | 0 | .5 | .01 | x (of life) | G-4 |
| `ropeRest` | Rope rest | 2.5 | 0 | 10 | .1 | s | G-4 |
| `zipTop` | Zip line top speed | 150 | 60 | 300 | 5 | u/s | G-4 |

`knockHop`'s max keeps the hop under every low wall (types 3 are 11-12 high: `h − step` 9; a hop of 85 peaks at 6.9).
`hurtInv`'s `about` (35) adds "and again for this long after you get up or climb back". All in `TUNING.md`'s
"Every setting" (a Moves group) and its "Where do I change…?" (how heavy knocks feel, how the moves feel).

---

## 3. The new file: `src/emberdeep/24-moves.js`

Loads after the executions (the precedent for a prompt, a key and the bot: 23-executions.js:95-105) and before the
skills. Load-time code uses only 00-23 (BUS, `RNG`, `TUNE`); everything else (MKA_*, MKB_*, `botWalkable`) is called at
run time, in one scope. Use function declarations for anything a rig or `20-hero.js` calls (hoisted; no TDZ). Public
engine API only (no `_` members; `npm run doctrine:check`).

### 3.1 State and handle

```js
const MOV = {
  off: qs.get('moves') === 'off',   // every hook does nothing: the game as before Part G
  applied: false,                   // set the first time a move changes play this run (the inert test stops comparing there)
  flying: [],                       // thrown kegs in the air
  dropped: null,                    // { k, t }: the keg a hit just made him set down (lit by the 'hurt' listener)
  tossing: false, tossKills: 0,     // kills by a thrown keg's own blast (the keg-toss moment)
  stage(name) { ... },              // put the hero at a move's thing on this level and start it: true, or false when the level has none
  ropes: () => (ED.L && ED.L.MOV || {}).ropes || [], cables: () => ..., canals: () => MOV_canals(ED.L)
};
```
Per level (`L0.MOV`, made on the level's first step: 3.3): `{ ropes: [], cables: [], canals: null }`. Per hero:
`h.MOV_safe` (his last point on dry, open floor, a reused array), `h.blinkUntil`, the lively timers `h.MOV_te`,
`h.MOV_bal`, `h.MOV_pa`.

### 3.2 Functions

| Function | Called from | Does |
|---|---|---|
| `MOV_lively(h, rs, dt, town, mlen)` | 20-hero.js hook (2.1.4) | writes idle keys into `rs` (4.1) |
| `MOV_hop()`, `MOV_mercy(h)`, `MOV_alpha(h)` | knockDown, drawHero | the hop's speed; mercy (`h.inv`, `h.blinkUntil`); the draw alpha (blink, hidden hang, fading fall) |
| `MOV_lift(h, k)`, `MOV_throw(h, at)`, `MOV_setDown(h, k)` | prompts, the bot's show mode, `stage` | carrying (4.3) |
| `MOV_wet(L0)` | 20-hero.js:313 | the map with deep water open (4.4) |
| `MOV_ground(h)` | 90-scenes.js:68 | `[h.x, h.y]`, or `h.MOV_safe` when his cell is not walkable |
| `MOV_swim(h)` | the step listener, `stage` | the swim action (4.4) |
| `MOV_catch(h)` | 20-hero.js:313 | true when it started a ledge catch (4.5) |
| `MOV_hang(h, to)` | MOV_catch, `stage` | the hang, the climb, letting go |
| `MOV_drawUnder(r)` | 46-mechanics-a.js, MKA_abyss | the hanging or falling hero under the floor |
| `MOV_place(L0)`, `MOV_ropes(L0, R)`, `MOV_cables(L0, R)`, `MOV_canals(L0)` | the step listener (first step), tests | placement (4.6, 4.7, 4.4) |
| `MOV_swing(h, rope)`, `MOV_ride(h, cable)` | prompts, `stage` | rope and zip line actions |
| `MOV_roll(h, dir)`, `MOV_rollOk(L0, x, y, dir)` | MKB_launchHero, the zip line's end | the landing roll (4.8) |
| `MOV_lookYaw(rig, s, base)` | CodexRig, DanRig | the head's yaw for a `lookAt` (a point, a thing or `{ yaw }`), clamped ±1.25 |
| `MOV_ghost(rs)`, `MOV_unghost(g)` | Part D's 98-hub.js | the ghost frame's `g` field (6.3) |

The actions are named `MOV_carry`, `MOV_swim`, `MOV_hang`, `MOV_rope`, `MOV_cable`, `MOV_roll` (`MOV_OWN` set).
Their flags, read by the seam and the listeners: `collide: false` (the action owns his place), `noDown`, `noShadow`,
`quiet`, `drawUnder`, `alpha`. **An action that owns his place** sets, every step in its `update`: `h.x`, `h.y`
(or velocities that land him on its path), `this.z`, then `h.vx = h.vy = 0; h.traction = 0; h.drift = null;` so the
controller's movement (300-311) adds nothing (it still integrates `h.vx` at 310 and the wind's `h.drift` at 311), and
`h.inv = Math.max(h.inv, .15)` while it is over the void (as `MKB_launchHero` does, 47-mechanics-b.js:618). It runs on
`dt * sp` (284): a frozen hero hangs where he is until he thaws.

### 3.3 Listeners (all `'global'`)

- **`'step'`** (after `updateHero`, before the flow update at 90-scenes.js:68), in order, each skipped when `MOV.off`:
  1. `h.MOV_safe` = his point when his cell is `map.walkable` (G-3).
  2. First step in a level (`L0.MOV === undefined`, `ED.mode === 'level'`): `MOV_place(L0)` from
     `RNG('emberdeep:moves:' + L0.rec.seed)`. On the first step, not at `levelStart`: 24 sorts before 46 and 53, whose
     `levelStart` listeners add `?mechs=` mixes (46-mechanics-a.js:239-250) and the scenes' props (53-scenes.js); by
     the first step both are there, the level's own streams are untouched, and `ed-scenes`' comparison holds.
  3. Swim entry (G-3), the thrown kegs' flight (G-2), the ropes' sway and rest (G-4).
  4. The prompt (G-2, G-4): only when `!UI.prompt` (the execution's, set in its own earlier `'step'`, wins), never for a
     bot (as `pickupPrompt`, 90-scenes.js:75), in `ED.mode === 'level'`. It sets all three, `UI.prompt`,
     `UI.promptVerb`, `UI.promptFn` (90-scenes.js:56); `promptUse` (427, 484) calls `promptFn` on interact, and
     `pickupPrompt` (66) stays quiet behind it.
  5. One-time tips: `tip('move.<id>', TXS('move.tip.<id>'), '#bff6ff')` (94-tips.js:7).
- **`'draw'`:** the held and flying kegs, the ropes and their lip marks, the cables (the posts are things).
- **`'hurt'`** (G-2): a keg set down by the hit that just landed (`MOV.dropped.t === game.time`) is lit:
  `fuse = .35; src = h` (any hit lights a keg).
- **`'kill'`** (G-2): while `MOV.tossing`, `MOV.tossKills++`.

### 3.4 Words: `src/emberdeep/24-moves.lines.json` (`{ lines, notes, max }`, a note on every line)

| id | English | where | max |
|---|---|---|---|
| `move.prompt.lift` | Lift the keg | prompt (`'{key:interact} ' + TX(...)`) | |
| `move.prompt.throw` | Throw the keg | | |
| `move.prompt.swing` | Swing across | | |
| `move.prompt.ride` | Ride the line | | |
| `move.verb.lift` `.throw` `.swing` `.ride` | Lift, Throw, Swing, Ride | the touch Use button (61-controls.js:723-724) | 10 |
| `move.swim.refused` | No skills or rolls while swimming | notice, `CAPS(TX(...))`, at most once a second | |
| `move.tip.keg` | Lift a powder keg ({key:interact}), then throw it ({key:interact} or any skill): it bursts where it lands | | |
| `move.tip.swim` | Deep water: you swim, slowly, and can't fight or roll until you climb out | | |
| `move.tip.ledge` | Over the edge, you hang on: push toward it or roll to climb back | | |
| `move.tip.rope` | A rope over the gap: swing across ({key:interact}) | | |
| `move.tip.cable` | A line between the spires: ride it down ({key:interact}) | | |

The gallery's new rows' names and captions go in the gallery's lines file, in the form Part B gave the POSES reel; the
moments' goals as Part F wrote its own. `node tools/ed-words.mjs` (Part B) lists nothing left.

---

## 4. The moves

### 4.1 Lively (G-1; poses only, nothing in play changes)

`MOV_lively` returns at once when `MOV.off`, in the gallery (`ED.mode === 'gallery'`) or while `rs.pose === 'cheer'`.
It never calls `Math.random`. The first that applies wins:

| Reaction | When | Keys |
|---|---|---|
| **teeter** | a level with pits (`L0.mkaPit`), speed under 12 (stopped, or pushing into the edge: collision holds him), any of 8 samples on a ring at `h.r + 4` over `MKA_pitAt`, held .05 s (17g's ring, 9668-9671) | `teeter: d·facing ≥ −.2 ? 1 : −1` (+1 the drop ahead, −1 behind), `lookAt: [x + dx·16, y + dy·16, −14]`, `expr: 'shout'`, `pose: null` |
| **balance** | speed over 3, `MKA_pitAt` on both sides at `8 + h.r` across his velocity and not under him, held .08 s (17g, 9675-9676): MKA_breaks' one-lane bridges (46-mechanics-a.js:428) | `balance: true`, `lookAt: { yaw: 0, pitch: −.32 }` |
| **pant** | no dodge charge left (`h.dodges <= 0`: Emberdeep's stand-in for stamina), speed under 30, held .4 s | `pant: true`, `pose: null` |
| **look at** | an unaware foe within 90 (`!m.ai.aware`, alive, targetable), or in town a townsperson within 40 (`ED.L.npcs`) | `lookAt: [m.x, m.y, head height]` |
| **the idle timetable** | `h.idleT` (318), below | |

In a level (`c = h.idleT % 18`, from 3 s; the existing blade check at 327 keeps its windows `c ∈ [0, 1.4) ∪ [9, 10.4)`,
idleT > 5):

| c (s) | 3-5.5, 12-14.5 | 6-7.4 | 9-10.4 | 15-17 |
|---|---|---|---|---|
| | glance: `lookAt: { yaw: .9 · sin(2πu) · b, pitch: 0 }` | `stretch: b` | blade check (327, unchanged) | `pose: 'hips', tap: true` |

`u` is the progress through the window and `b` its envelope (17g's: `ease.inOut(clamp(u·3.2))·(1 − ease.inOut(clamp(u·3.2 − 2.2)))`, 9715).

In town (the hips at idleT > 6 stay, 324): glance 3-5.5; hips 6-12; stretch 12-13.4 (`pose: null`); tap 14-18 (with
hips); hips 18-22; from 22 `sit: true` (`pose: null`) and from 36 `doze: true` too, when the cell `h.r + 7` ahead is
walkable floor with no solid thing on it; without room the tap and hips go on (`c = (idleT − 22) % 18`).

**Poses:**

| | Wanderer | Codex (`CodexRig.update`, 21-codex.js:121; a pose target per key, on its springs) | Dan (`DanRig`, a new `W` weight per key, 22-char-dan.js:34, eased as 55-70, solved in `_pose`, 105) |
|---|---|---|---|
| look | `HOOKS.head` turns the head only | the mask turns (`P.look`, eased) | the head yaws on its neck |
| stretch | the Humanoid's | the covers fan, the gauntlets up | arches back, scythes raised |
| tap | hips and a tapping foot | a gauntlet drums the cover | a talon taps |
| sit, doze | the Humanoid's | the folio settles open on the floor, the mask resting; dozing it nods and the leaves slow | down on its hocks, tail curled; dozing the head sinks, the eyes dim |
| teeter | the Humanoid's, looking down | the folio pitches over the drop, the gauntlets wheel | rears, scythes spread, tail lashing |
| balance | arms out | the gauntlets spread wide | the scythes out wide |
| pant | hands on knees | sags, the covers riffle | head low, flanks heaving, sacs pulsing |

Every custom pose only moves joints by eased weights (the sheet's pop lint: `tools/ed-sheet.mjs`). The heads' turns
move `J.head` only, never a hand or `tip()`: skills fire from `rig.hand()` (Ember Bolt, 25-skills-core.js:181).

### 4.2 Knock (G-2; every fight)

- **Already there:** the flinch and the turn to the blow (20-hero.js:112, 307), the knockdown and the getUp with a tech
  roll from 60% of it (127-136), the Wanderer's mocap staggers (96-hero-clips.js:147-150).
- **New:** a crushing blow (kb ≥ 200 or `knockdown`, 118) throws him off his feet: a hop of `TUNE.knockHop` (70 u/s:
  peak 4.7, airborne about .27 s) carried by the shove `heroReact` gives (115), landing on his back (`down: 1`,
  `hurt` while airborne); the time he lies and the get-up keep their lengths. Getting up (and climbing back, 4.5) gives
  `TUNE.hurtInv` of mercy: `h.inv` and `h.blinkUntil`. `MOV_alpha` blinks him: `Math.floor(game.time * 12) & 1 ? .4 : 1`,
  a steady .7 when `game.reduceMotion`.
- **Afloat or hanging:** `noDown`: a flinch only.
- **Poses:** none new: Codex's `lying` (21-codex.js:159) and Dan's `fall` (22-char-dan.js:57) read `down`.
- No stun is added.

### 4.3 Carry and throw (G-2; depth 1's `powder`, and any mix with kegs)

- **Kegs:** things of `kind: 'keg'` made by `makeKeg` (45-mechanics-core.js:56-70; placed by `powder`, 33-43). An
  unlit keg's `update` does nothing (`fuse < 0`, 60): no edit to the core file is needed.
- **Lift:** the prompt "Lift the keg" when `heroFree(h)` (399), not swimming, and an unlit keg (`fuse < 0`, not `dead`,
  not held, not flying) is within `h.r + k.r + 8`. Interact starts `MOV_carry`:
  - the keg: `heldBy = h; solid = false; hittable = false; hidden = true` (so `drawThings` skips it, 45:20; blasts and
    his own swings cannot reach it through `eachThing`, 10-combat.js:41; `MOV.applied = true`);
  - the action: `moveK: TUNE.carrySpeed`, `cancel: true` (a dodge sets it down), interrupt left as default (a hit over
    12% of his life ends it, 119), not `free` (skills park in `h.slotQ`);
  - .3 s lift: `hold: [lerp(d0, .5, k), (h.head + 4) · k, 5, 12]` ([ahead, up, half width, height] from the feet in
    world units, engine 8391-8393), the keg drawn at that point (`r.prop('barrel', x, y, z, { color, size: 1.1 })` and
    its fuse dot, its colour from `k.v` as `makeKeg` picks it, 66); then held over his head at `h.head + 4`;
  - `x, y` of the keg follow him every step (anything that reads its place sees him).
- **Throw:** interact (prompt "Throw the keg") or any skill press: the carry's `update` takes `h.slotQ`, clears it.
  - At `[h.tx, h.ty]` (heroAim's target: the mouse's ground point, the pad's or the assist's aim, 20-hero.js:213),
    distance clamped to 24…`TUNE.kegThrow`.
  - A .24 s `toss` (0→1, with `hold`); at .4 the keg leaves his hands. It flies `T = clamp(dist / 220, .25, .55)` on
    `z = lerp(z0, 0, u) + 48u(1 − u)`.
  - It bursts on the first foe it meets (`hypot < m.r + 5` and `z <` its head height), on a wall
    (`L0.map.heightAt(x, y) > z`, at its last open point), or where it lands. A burst: `hidden = false`, at that point,
    `fuse = .01`, `src = h`: the keg's own `update` blasts next step (`blast(x, y, 34, heroHitAmount(4.5), { src })`,
    45-mechanics-core.js:62), credited to him. Its `update` is wrapped once so `MOV.tossing` is true while its own blast
    runs (`MOV.tossKills`).
  - Over a pit it is gone (falls); over deep water it is put out (a ring, `sfx('bloop')`).
  - No BUS `'skill'` is emitted, so no rune, power or manuscript page reacts to it.
- **Setting it down:** the carry's `end()` (called by `startAction` with `true` and by `endAction` with `false`: 55,
  58) sets it down unlit at `h.r + 6` ahead (at his feet if that is a pit; on `h.MOV_safe` if he is in deep water;
  into the dark, `dead`, if he is over the void). A dodge, a drink and any other action set it down unlit; a hit that
  ends the carry (a heavy one, or a knockdown) sets it down and the `'hurt'` listener lights it (fuse .35, src h).
  Small hits do not end the carry, and the held keg cannot be hit.
- **Poses:**

  | Wanderer | Codex | Dan |
  |---|---|---|
  | `hold` then `toss` (the Humanoid's, 8391-8400) | the gauntlets raised under the keg, the covers flat; the throw flings both forward | both forearms raised, the keg on the crossed flats of the scythes over the crown; a two-armed heave |
- **Autopilot:** never lifts a keg (no prompts for bots), so balance runs stay comparable. With `h.bot.show` (6.1):
  ≥ 3 foes 40-110 away (`botCrowd`), an unlit keg within 18, no foe within 30: lift, then throw at the crowd's centre.

### 4.4 Swim (G-3; depth 14's canals, any `deep`)

- **Water:** `flood` digs canals two cells wide across rooms of 8 × 8 or more, each with a two-cell ford, kept only
  when nothing is cut off (47-mechanics-b.js:750-761): swimming is always a shortcut, never the only way.
- **`MOV_wet(L0)`:** `L0.map`, or (when the level has deep cells) a cached `Object.assign(Object.create(map), { blocked })`
  with every deep, floor-cell's `blocked` cleared, keyed by the map and `map.version` (as the Mover's `_swMap`,
  9827-9833). Every write to `blocked` today is at build time (50-levels-core.js:372, 46-mechanics-a.js:422-423,
  47-mechanics-b.js:757-759, 51-themes.js:435); DESIGN.md gains the rule that a runtime block uses `map.block(cx, cy)`
  (engine 6108) or bumps `map.version`, or the swim view and every flow field go stale.
- **Getting in:** with the wet map he walks, rolls or is knocked into a canal. The step listener starts `MOV_swim` when
  his centre cell is `deep`, `z < 1`, `dodgeT <= 0`, he is alive, and no `MOV_OWN`, `MKB_launch` or `dropin` action
  runs; any other action ends first (as the Mover's `_swPost`, 9850). A ring and `sfx('bloop')`; a carried keg is set
  down on `h.MOV_safe`.
- **`MOV_swim`:** `moveK: 1` (an action without `moveK` moves at .3: 300), `cancel: false`, `interrupt: false`,
  `noDown`, `noShadow`, `quiet`. Each step:
  - `h.speedK = (h.speedK === undefined ? 1 : h.speedK) * TUNE.swimSpeed` (`speedK` is reset to undefined every step,
    312: never `*=` it bare); `h.traction = Math.min(h.traction ?? 1, .35)` (acceleration ×.35);
  - `this.face` turns toward his velocity at `16 × .4` rad/s (the controller then holds it: 305);
  - a refused press: `h.slotQ` or `h.dodgeQ` set → both cleared, and the `move.swim.refused` notice at most once a
    second (no skill goes off when he climbs out);
  - rig: `{ swim: true, afloat: true, stroke: |v| / his swim top, room: [ahead, behind] }`, `room` the distance to the
    nearest non-deep cell along ± his facing within 26 (the Mover measures walls, 9846; Emberdeep's banks are floor);
  - it ends when his centre cell is not deep: a ring, and he walks out (every bank is level).
- **What follows for free:** a foe's storm hit on him or an ally in the water arcs to the hero side in the same body of
  water (`MKB_conduct`, 47-mechanics-b.js:851-855); water puts out his burning (893-895). Potions work afloat.
- **Foes:** `MOV_ground` aims the flow field at his last dry cell (2.2), so melee foes gather at the bank; within 64
  and in sight they still steer straight at him (`AI.steer`, 30-monsters-core.js:152) and stop at the bank. Ranged
  foes keep firing.
- **Autopilot:** it never paths into water (its own field over the dry map, 93-autopilot.js:143; `BOT_BAD_FLOOR.deep`,
  21). Knocked in, `botThink` (92) heads out at once, after its potion line: if `h.act.name === 'MOV_swim'`,
  `botLavaOut(h, the goal's angle)` (40-44) gives the way, and it returns.
- **Poses:**

  | Wanderer | Codex | Dan |
  |---|---|---|
  | the Humanoid's afloat swim, its limbs seen through the water (`HOOKS.afloat`, 5358) | skims at half its hover, nose down, the covers half shut, the gauntlets paddling, the leaves trailing; a wake ring | flat (tilted about 75°) with the hips at 3, head and crown up, scythes folded mantis-wise, the tail sculling; a wake ring |

  The wake rings (`P.ring`) are MOV's, for Codex and Dan only (the Humanoid's afloat draws its own).
- **`MOV.canals()`:** for each canal (connected deep cells), the crossing where walking round by the ford is longest:
  `{ near: [x, y], far: [x, y], gain }`, best first. Used by `stage('swim')`, the clip and the moment.

### 4.5 Ledge (G-4; the void of the islands and ring layouts, chasm rifts, sinkholes)

- **The catch** (`MOV_catch(h)`, at the seam before collision): when not `MOV.off`, in a level or the Proving Grounds,
  with pits (`L0.mkaPit`), alive, `dodgeT <= 0`, `h.z <= 2` (collision would treat blocked floor as solid: engine
  6136), his centre over `MKA_pitAt`, and no `MKB_launch` or `dropin` action. A probe `{ x, y, r: h.r, z: 0 }` through
  `L0.map.collide` says where collision would put him (`to`); if it moved him between .5 and 48 units onto open floor,
  `MOV_hang(h, to)` and the collision is skipped. This catches every way of coming down on the void: a roll that ends
  over it (its last step is at z 2.1, so collision lets it pass, and the next is at 0: 298, 302), a knockdown's hop
  (4.2), a Leap or Blink that lands there, an execution at a lip. Today each of those snaps him to the nearest open
  side; now he catches that side.
- **`MOV_hang(h, to)`:** `collide: false`, `cancel: false`, `interrupt: false`, `noDown`, `noShadow`, `quiet`, owns his
  place, `h.inv` kept up; `MOV.applied = true`; a carried keg falls into the dark.
  - `n` is the unit vector from `to` toward him; the edge, the first point from `to` toward him over the pit; the hang
    spot, `edge + n · .8 h.r`; his facing, toward the lip.
  - **Depth:** 26, or 10 where the theme paints its own void and the pit lies away from the camera
    (`!MKA_under(L0) && n · (view.fx, view.fy) <= .2`; `view.fx, fy` points toward the camera): there his legs would
    show over the floor in front of the lip, so he catches it on his elbows.
  1. **Over** (.18 s): to the hang spot, z eased to −depth; rig `{ hang: u > .3, hangZ, air: u <= .3 }`.
  2. **Hang:** rig `{ hang: true, hangZ: depth }`. He climbs after `TUNE.ledgeWait` (.6 s); at once when the stick
     points toward the lip (`md · −n > .5`), when a skill is parked (`h.slotQ`: left in place, so it goes off once he is
     up, within its 1.2 s), or for a bot; quickly (speed 1.6) when a roll is parked (`h.dodgeQ`, cleared).
  3. **Climb:** `new E.Action('climbUp', { body: h, from: { x, y, z: −depth }, to: { x: to.x, y: to.y, z: 0, facing, edge }, speed })`
     (engine 8750-8768), its hang beat skipped (`A.update(.28 / speed)`, as knockDown skips getUp's sit, 20-hero.js:133);
     each step `this.rig = A.rigState(); this.z = h.z`. He ends exactly on `to`, where collision would have put him: no
     new place to get stuck. Then `MOV_mercy(h)`.
  4. **Let go** (the plan's "or lets go"): a *fresh* push away from the lip (the stick released or pointed elsewhere at
     some moment of this hang, then held away, `md · n > .5`, for .3 s), so a player still holding the stick from the
     blow does not fall by accident. He drops to −80 and fades over .45 s (`this.alpha`), then stands on `to` with
     `TUNE.fallCost` of his life gone (`h.hp = Math.max(1, h.hp − h.maxHp · fallCost)`, a damage number, never fatal)
     and mercy. Emberdeep's void has no floor: letting go is a fall back to the edge at a cost.
- **The draw:**
  - where the abyss is drawn under the floor (`MKA_under(L0)`, 46-mechanics-a.js:100; true in `?view=topdown`, where
    the themes' raycast is off, 51-themes.js:110, and for themes without a painted void), `MOV_alpha` is 0 in the normal
    pass and `MKA_abyss` draws him after the fallers (one line at 145: `MOV_drawUnder(r);`) with
    `r.actorNow(h.x, h.y, h.z, fn, { outline: true, alpha })` (engine 2676), so the lip's floor hides what hangs below
    it, as it does for falling monsters (`MKA_drawFall`, 213-226);
  - over a theme's own painted void, in the normal pass: at full depth when the pit lies toward the camera (he hangs in
    front of the painted cliff), at 10 otherwise (above); the fall when letting go at `z × .3`, as fallers are drawn
    there.
  - The judge is the filmstrip in four views and with a turned camera (7.4).
- **Poses:**

  | Wanderer | Codex | Dan |
  |---|---|---|
  | the Humanoid's hang, then climbUp's beats | the gauntlets gripping the lip at `hangZ`, the folio dangling below, the mask looking up | the scythe tips hooked over the lip, the body hanging straight, the legs and tail dangling |

### 4.6 Rope swing (G-4; levels with `chasm`: depth 3's islands, chasm mixes)

- **Placement** (`MOV_ropes(L0, R)`, at most 2):
  - straight runs along x or y of **3 to 6** `MKA_pit` cells between two open cells A and B (each `MKA_free` with
    `tagOk`, so never a rail, a bridge or lava; 46-mechanics-a.js:30-41). `MKA_leaps` takes only gaps of 1 or 2
    (446-452), so a 3-cell gap gets a rope and nothing is offered twice;
  - both reachable from the start (`MKB_bfs`, 47-mechanics-b.js:40-46), and a real shortcut: walking from A reaches B
    only in at least twice the gap plus one, in cells;
  - never in a boss arena (a room of `kind: 'arena'`: 52-layouts.js:202; in the islands layout `rooms[0]` is the start
    island, not an arena), both lips 60 or more from every rune (`L0.runes`), midpoints 96 apart;
  - the lip spots: A and B moved toward the gap until `h.r + 1` from its edge, checked open by a probe collision.
  - Placement keeps clear of the scenes' props and other things (`MKA_free`'s `prop`, `thing`), uses only `R`, and
    marks each lip on the minimap with a `mark: true, hidden: true` thing (as the gale's lanes, 46-mechanics-a.js:547).
  - Measured target: a rope on at least 70% of depth-3 visits 1-30 (ed-moves-test). If fewer, lower the shortcut
    ratio (2 → 1.6), and say so in the changelog.
- **Geometry:** `D` is the lip-to-lip distance, `M` its middle, `R = h.head + 2` the reach (feet to hands, hanging).
  The hook straight over `M` at `H = 2 + R + L` with `L = ((D/2)² + 64) / 16`, so his feet run 10 → 2 → 10 and never
  dip under the floor plane. A 3-cell gap: `L` 58, `H` 88; a 6-cell gap: `L` 183, `H` 213.
- **The rope:** at rest it hangs over `M`, its end at `z 2 + R`, swaying `±.08` rad on game time; drawn from its end up
  toward the hook, fading out above z 96 (it rises into the dark: no hook is drawn). A pale tie-ring decal at each
  lip.
- **The swing** (prompt "Swing across" within 14 of a lip spot, the rope not resting): `MOV_rope`, `collide: false`,
  owns his place, invulnerable throughout; `rope.busy` while used (for Parts H and J).
  1. **Reach** (.25 s): the rope swings to his raised hand; rig `{ reach: true }` (the Humanoid's arms-up reach).
  2. **Swing** (`.5 + D / 180` s, eased in and out): along the circle from −θ0 to +θ0
     (`θ0 = asin((D/2) / L)`); rig `{ swing: θ }` (+ toward his front); the rope drawn to `h.rig.hand('R')`.
  3. **Land** (.15 s) on the far lip spot, `land: .5`.
  The rope swings back and settles; it **rests `TUNE.ropeRest` (2.5 s)** before it can be taken again, so it cannot
  become a loop of invulnerability beside a fight.
- **Poses:** Wanderer the Humanoid's swing; Codex both gauntlets on the rope, the folio swung under them by the angle,
  the leaves streaming; Dan the scythes crossed over the rope, the body swung by the angle, the tail trailing.
- **Autopilot** with `show`: a rope is a link; it takes it when `B.flow.d` at the far lip plus 4 is less than at the
  near lip (93-autopilot.js:143-149).

### 4.7 Zip line (G-4; levels with `launch`: depth 13's islands, launch mixes)

- **Placement** (`MOV_cables(L0, R)`, at most 2): pairs of rim cells (open, `MKA_free`, next to a pit) on two
  different islands, 120 to 260 apart, both reachable, walking round at least twice the straight line; every cell
  under the line is floor or void (no wall: `map.cell` 0 along it), none within 10 of a torch; not repeating a pad pair
  (neither end within 48 of the two pads of one `MKB_pad` pair, `kind: 'MKB_pad'` with `.to`); posts 60 from runes,
  24 from pads; ends 96 from another cable's. Measured target: a line on at least 70% of depth-13 visits 1-30.
- **Geometry:** the high end is the one nearer the start by path (it carries him on). The high post (a solid thing,
  `kind: 'MOV_post'`, r 3, top 52, `mapColor`) stands 16 inside its island behind the rim; the low post (top 42)
  stands 70 inside the far island, beyond the landing lane, so the landing and its roll never meet it. The cable runs
  from the high post at z 50 to the low post at z 40. The run-out from the far rim to the low post is walkable
  (`botWalkable` every 8 units).
- **The ride** (prompt "Ride the line" within 14 of the high post, on its island side; none at the low end: one way):
  `MOV_cable`, `collide: false`, owns his place, invulnerable, `noShadow` while over the void.
  1. **Hop** (.2 s) to the handle just past the post, feet at the cable's height minus `R`.
  2. **Slide:** speed eases up (220 u/s²) to `TUNE.zipTop`; feet at the cable's height minus `R` (22 → about 14: never
     under 12 over the void); rig `{ swing: −.3 · v / zipTop, swingMove: false }`: both hands up, the body trailing
     (the Mover's line, 17p, 10699-10703).
  3. **Off** 16 past the far rim: he lets go with his speed, drops (.2 s) and rolls (4.8) along the line.
- **Poses:** the swing poses, the body trailing; Dan's scythes rasp sparks off the cable (`P.sparks` at his hand).

### 4.8 Landing roll (G-4; a launch pad's long arc, the zip line's end)

- In `MKB_launchHero` (47-mechanics-b.js:613-638), after `MKB_padLand` (633), when the flight was long
  (`T ≥ 1.1`, so `D ≥ 240`: `MKB_arc`, 550) and `MOV_rollOk(L0, q.x, q.y, ang)` (the floor 12, 24 and 34 ahead is
  `botWalkable`), the recovery (634-636) becomes the roll; otherwise he crouches as today.
- `MOV_roll(h, dir)`: `new E.Action('roll', { body: h, dir, dist: 34, map: ED.L.map, speed: 1.4 })` (engine 8811-8838:
  with a map it stops at walls and blocked floor), .43 s; `this.rig = A.rigState({ dash: true })` (the Humanoid rolls
  on the action's `flip`; Codex and Dan show their dodge on `dash`); `h.inv` kept while `A.invulnerable`.

---

## 5. The bodies (G2)

- **`CHAR_STATES` rows** (18-characters.js:82-88; `[label, state, seconds, o]`):

  | Version | Rows |
  |---|---|
  | G-1 | `look about` `{ lookAt: { yaw: .9, pitch: 0 } }` .6 `{look}`; `stretch` `{ stretch: 1 }` .6; `tap` `{ pose: 'hips', tap: true }` .6; `sit` `{ sit: true }` 1; `doze` `{ sit: true, doze: true }` 1.5; `teeter` `{ teeter: 1, expr: 'shout' }` .6; `balance` `{ balance: true, vx: 30 }` .6; `out of breath` `{ pant: true }` .8 (all `{move}` but look about) |
  | G-2 | `thrown` `{ down: 1, hurt: true, z: 8 }` .3; `carry` `{ hold: [.5, 30, 5, 12] }` .6; `throw` `{ hold: [.5, 30, 5, 12], toss: .6 }` .3 (`{move}`) |
  | G-3 | `swim` `{ swim: true, afloat: true, stroke: .6, vx: 40 }` .6 `{move, below}` |
  | G-4 | `hang` `{ hang: true, hangZ: 26 }` .5; `rope swing` `{ swing: .8 }` .5; `zip line` `{ swing: −.3, swingMove: false, vx: 120 }` .5 (`{move}`) |

  The hang row stays at z 0 (hands 26 over the feet): at z −26 it would trip the sheet's under-the-floor lint
  (`tools/ed-sheet.mjs:118`) and `checkRig`'s far point (121) for every body.
- **`tools/ed-sheet.mjs`:** bands from the width (52): `bands = Math.max(1, Math.ceil((LW + CHAR_STATES.length * CW * SC) / 2000))`
  (29 rows need about four); the under-the-floor lint (118) skips rows with `below`.
- **The contract** (18-characters.js:33-48) lists the new keys: `lookAt`, `stretch`, `tap`, `sit`, `doze`, `teeter`,
  `balance`, `pant`, `hold`, `toss`, `swim`, `afloat`, `stroke`, `room`, `hang`, `hangZ`, `swing`, `swingMove`,
  `reach`, and `headYaw`.
- **`checkRig`'s checks** (2.4): no body can ignore a move silently.
- **CodexRig** (21-codex.js): one pose target per key in the style of its branches (210-260), on its springs, and
  `this.headYaw` from its eased mask turn. **DanRig** (22-char-dan.js): one `W` weight per key (34), eased (55-70), its
  terms in `_pose` (105), solved with `E.ik3`, and `this.headYaw`. Both use `MOV_lookYaw` for a `lookAt`.
- **The template** (`tools/new-character.mjs`, its custom body's `update`, 109-116): a minimal answer to each key (the
  hips sink for swim, both hands up for hang and swing and hold, a lean for teeter, and so on) and `headYaw`, so
  `node tools/new-character.mjs --test` stays green.
- **The gallery's POSES reel** (92-gallery.js:47-54) gains the same rows with lines for their names and captions. A
  state may be a function of time: at 254, `Object.assign({...}, typeof p[1] === 'function' ? p[1](GAL.t) : p[1])`
  (255's `p[1].down` reads undefined on a function), so the rope swings (`t => ({ swing: .7 * Math.sin(t * 2.4) })`)
  and the stroke runs. The swim row draws a pool under him (an `r.decal` ellipse in the flood's water colour) and keeps
  `afloat`.
- **Docs:** `docs/CHARACTERS.md` §4 (A custom body: the move keys and `headYaw`, what each must show, the checks);
  one line each in `docs/CODEX.md` and `docs/DAN.md`.
- Run `npm run character:check -- wanderer`, `-- codex`, `-- dan` after every change to a body.

---

## 6. Clips, moments and ghosts (G3)

### 6.1 Part E's clips (`def('scene', ...)`, each 15 to 35 s; the filming tool cuts at 40)

The attract mode runs with `DEV.god` (E2), and `dealDamage` returns before `heroReact` for him (10-combat.js:106): no
blow ever knocks him down there. So a clip **stages** each move with `MOV.stage(...)` and drives the autopilot with
`h.bot.manual = true` (93-autopilot.js:200) where it must go somewhere; `h.bot.show` (4.3, 4.6) is an optional extra
for the free-play parts of the loop.

| Clip | Version | Depth | What happens | Length |
|---|---|---|---|---|
| `powder-vaults` (Part E's) | G-2 | 1 | gains a keg thrown into a pack: `stage('throw')` at a pack beside it | E's length, ≤ 35 |
| `drowned-aqueduct` | G-3 | 14 | 0-12 s the autopilot fights a pack in a pool with Chain Lightning slotted (the arc through the water); 12 s `manual`, `stage('swim')` at the best crossing (`MOV.canals()[0]`), `worldMove` across, out on the far bank; then free play | 25 s |
| `leaping-spires` | G-4 | 13 | `stage('roll')`: a long pad pair's arc, the slam, the landing roll; a fight at the landing; `stage('cable')`; a fight where it lands | 30 s |
| `sundered-bridges` (Part E's) | G-4 | 3 | gains `stage('rope')`, and `stage('ledge')`: caught at a lip, the climb | E's length, ≤ 35 |

Each clip's seed is a visit whose build has its thing (a rope, a canal crossing, a line): `ed-moves-test` prints the
first such visits (7.1). Part E's browser test (E6) checks each `play()` resolves within 40 s.

### 6.2 Part F's moments (`hub:moment ID VERB SECONDS GOAL`, set up from `AIHub.rng(info.moment)`)

| Moment | Version | Set-up | Cleared when |
|---|---|---|---|
| `keg-toss throw 25 Blow up six foes with thrown kegs` | G-2 | depth 1; the hero beside a cluster of four kegs or more, two packs (husks) 60 to 110 away, more kegs between | `MOV.tossKills >= 6` (kills by a thrown keg's own blast) |
| `drowned-aqueduct reach 40 Swim the flooded aqueduct to the stairs` (F's table) | G-3 | depth 14 at a visit with a crossing whose far bank is nearer the exit by path; the hero on its near bank | he stands on the exit waystone |
| `spire-lines reach 35 Ride the lines across the spires to the stairs` | G-4 | depth 13: the set-up draws visits from the moment's stream until a build has a line (at most 8; with a placement rate of 70% all eight fail about once in 15,000, and then the longest candidate is placed whatever its shortcut); the hero at its high post's island | he stands on the exit waystone |

The moment's hero is tuned for the moment (F1), never the game. Each goal is at most 60 characters; IDs at most 24;
`throw` and `reach` are on the protocol's list (https://52in1.com/lib/hub/README.md, Moments).

### 6.3 Part D's ghost frame

Part D's frame is built by `hubFrame()` from `h.rigState` (the hub brief, 4.1). Part G adds one field, from G-1 on,
extended by each version: `g: MOV_ghost(rs)`, `0` or `[n, v]`:

| n | 1 swim | 2 hang | 3 swing | 4 hold | 5 teeter | 6 pant | 7 sit | 8 balance | 9 down |
|---|---|---|---|---|---|---|---|---|---|
| v | stroke | hangZ | angle | toss 0..1 | ±1 | | 1 dozing | | 0..1 |

`hubGhosts` merges `MOV_unghost(f.g)` into the seat's rig state, and draws a ghost at `Math.max(z, −10)` (a ghost
hanging at −26 would show its legs over the floor in front of the lip). A ghost with `hold` draws a keg over its hands;
the level's ropes are drawn for the local hero only (every copy has the same ropes, from the level's seed).

---

## 7. Tests and how to run them

### 7.1 `tools/ed-moves-test.mjs` (new, Chromium)

Opens `examples/emberdeep.html?test=moves`, waits for `__ed`, seeds `Math.random` as `tools/ed-sheet.mjs` does, steps
the game by hand as `tools/ed-character-test.mjs`'s `run` does (`g._step(1 / 60)`, a frame every six), records page
errors and `my-3D2dge`/`EMBERDEEP` warnings (none allowed). A visit is chosen by `h.visits[d] = k − 1` before
`__ed.descend(d)` (90-scenes.js:407). It prints, for the clips and filmstrips, the first visits of depth 3 with a rope,
13 with a line and 14 with a crossing. Groups land with their version:

1. **Inert** (G-1): the autopilot 600 steps at each of depths 1-15, once with `MOV.off` and once with it on and
   placement off (`MOV.noPlace`), same seed: the count of `Math.random` calls each step and the hero's and foes'
   places must match at every step until `MOV.applied` turns true (never, in G-1).
2. **Lively** (G-1): in a level `lookAt` set at 4 s, `stretch` at 6.5, the blade check at 9.5, `tap` at 16; in town
   hips at 7 s, `stretch` at 12.5, `sit` at 25, `doze` at 37; at a lip `teeter` within .3 s with the right sign; on a
   one-lane break `balance`; with `h.dodges = 0` `pant` after .4 s; an unaware foe at 60 turns the Wanderer's
   `rig.headYaw`. Nothing in the gallery.
3. **Knock** (G-2): a crushing blow lifts him (z peaks over 3), `down` lasts its `t`, `h.inv ≥ hurtInv` after the
   get-up, `MOV_alpha` alternates .4 and 1, and is .7 with `game.reduceMotion`; with `?moves=off` the knockdown's z
   stays 0.
4. **Carry** (G-2): the prompt and the touch verb show near a keg; the lift; his speed at most `carrySpeed` of his run;
   `blast()` beside him leaves the held keg unlit; throws at 30, 60 and 110 land within 6 and hurt a `dummy` there
   (92-gallery.js:19; a BUS `'hit'` with tag `blast`); a throw at a foe in the way bursts on it; no BUS `'skill'`; a
   dodge sets it down unlit; a knockdown sets it down lit; a kill by the thrown blast is credited to him and counted
   in `MOV.tossKills`.
5. **Swim** (G-3, a crossing at depth 14): he is afloat; his speed at most `swimSpeed` of his run; a skill press spends
   no ember and starts nothing, and nothing goes off after he climbs out; a roll press does not roll; a crushing blow
   leaves the swim running; he walks out on the far bank; a foe's storm hit on him in the pool arcs to an ally in it;
   burning is put out; foes' `L0.flow.d` at their cells stays under 1e9 while he swims (the target is his last dry
   cell); the autopilot knocked in is out within 3 s.
6. **Ledge stress** (G-4, depths 3 and 13): 200 rolls and 200 thrown knockdowns into rifts and the islands' void, each
   ending standing exactly where a probe collision from the catch said (within 1 unit), within 1.6 s, with no damage
   taken; then a Leap landing on the void caught the same way; a fresh push away loses `fallCost` (never under 1 hp)
   and stands him on the lip; walking at a lip never crosses it.
7. **Ropes and lines** (G-4, visits 1-30): the placement rules hold (lengths, distances, runes, arenas, pads); a rope
   on at least 70% of depth-3 builds and a line on at least 70% of depth-13 builds; each, taken from ten approaches,
   ends on its far lip, invulnerable throughout, feet never under 2 (rope) or 12 (line) over the void; no prompt at a
   line's low end; a used rope offers no prompt for `ropeRest`.
8. **Roll** (G-4): a long pad pair rolls, a short one crouches; 100 landings and 20 line ends all end on open floor.

`SUITES` row (tools/test-run.mjs, beside `ed-character` at 25):
`['ed-moves', 'node tools/ed-moves-test.mjs', ['src/emberdeep/', 'src/emberdeep.template.html', 'tools/ed-moves-test.mjs']]`.

### 7.2 Existing suites

| Suite | Change |
|---|---|
| `ed-character` | "takes the moves" for every character: `stage()` at depths 1 (carry, throw, knock), 3 (ledge, rope, teeter), 13 (cable, roll), 14 (swim); each starts and ends with finite joints, no error or warning; `checkRig(id).ok` already covers the new checks. Its knockdown check (189-216) still sees `act.name === 'down'` (depth 1 has no lip by the start) |
| `new-character` | the template answers the move keys |
| `determinism` | a case `emberdeep-moves`: `examples/emberdeep.html?mechs=flood#depth-1`, a pack spawned beside a keg, `stage('throw')`, then `stage('swim')` (G-3; the throw alone in G-2): two runs, pixel for pixel |
| `ed-codex` | a throw spends no manuscript page and starts no spell (G-2) |
| `ed-scenes` | unchanged and must pass: placement runs on the first step, from its own stream, after the scenes |
| `ed-tune` | lists the new knobs (automatic: defaults in range, `about`, `where`) |
| `ed-controls`, `ed-clips`, `replay`, `quarter`, catalogue | rerun as chosen; `ed-controls` must see the Use button's new words |

### 7.3 Not suites: run for each version, results in its pull request

- `node tools/ed-balance.mjs --character wanderer|codex|dan --to 15 --seed 1` (and `--seed 2` from G-2 on), before and
  after (`--page` a copy of the page built from main before the change):
  - **G-1: byte-identical output** for all three. If not, a lively pose reached play (a hand a skill fires from,
    4.1): find it with the inert group and hold it back;
  - **G-2 to G-4:** clear times per depth within about 10%, no new death. If not, tune the move (`hurtInv`, `knockHop`,
    `ropeRest`), never the game.
- `node tools/ed-smoke.mjs --from 1 --to 20 --character <id>` for all three: no errors.
- `npm run character:check -- <id>` for all three; read each sheet (`check-output/sheet-<id>.png`).

### 7.4 Filmstrips (G3: one for each move and character, read before it lands)

Cropped on the hero (`--crop`: the camera keeps him at the buffer's centre), `--seed 1`, for `<id>` in `wanderer`,
`codex`, `dan`, into `check-output/moves/`. A move on a level:

```
node tools/filmstrip.mjs "examples/emberdeep.html?character=<id>#depth-<n>" --seed 1 --out check-output/moves/<id>-<move>.png \
  --steps "wait:3000 | eval:__ed.ED.hero.visits[<n>] = <visit − 1>; __ed.descend(<n>) | wait:3500 | eval:__ed.DEV.god = true; __ed.MOV.stage('<move>') | rec:32:2"
```

| Move | Depth | Notes |
|---|---|---|
| knock | 1 | no `DEV.god`; also `--compare` against the page before with `?moves=off` (only the hop and the blink differ) |
| carry, throw | 1 | |
| swim | 14 | a crossing's visit |
| ledge, letgo | 3 | also `?view=threequarter`, `?view=topdown`, `?view=brawler`, and after `press:BracketLeft` ×3 (a turned camera): the under-floor draw and the elbows-on-the-lip case |
| rope | 3 | a rope's visit |
| cable, roll | 13 | a line's visit |
| teeter | 3 | `rec:24:4` |
| pant | 1 | `eval:__ed.ED.hero.dodges = 0` |
| idle, town | `#town` | `--steps "wait:3000 \| eval:__ed.ED.hero.idleT = 0 \| rec:42:60"`: 42 frames a second apart, glance to doze |

And each new pose in the gallery: `"examples/emberdeep.html?character=<id>#gallery/poses/<name>"`, `--steps "wait:200 | rec:16:4"`.

### 7.5 Running

```
node tools/ed-syntax.mjs --all && npm run doctrine:check && npm run version:check   # fast, while working
node tools/build.mjs && node tools/ed-moves-test.mjs                                 # the new suite
npm run test:which                                                                   # what test:changed will run
npm run test:changed                                                                 # before every push (it rebuilds first)
npm test                                                                             # after the merge, in the background
```

---

## 8. Order of work: four minor versions, each with the whole flow of CLAUDE.md

Each: `git fetch origin main` and rebase first (AGENTS.md, "When main has moved"); `node tools/version.mjs X.Y.0`;
changelog lines under **Emberdeep**, **Characters** (the bodies), **Tools**, **Docs**, each naming what was left out
and why; `node tools/build.mjs`; `npm run test:changed`; push; squash merge titled `vX.Y.0: ...`; the full `npm test` in
the background, a failure fixed forward at once. Report the version and the commit.

1. **G-1, the hero idles like he lives there** (poses only).
   - `24-moves.js` (MOV, `?moves=off`, `MOV.applied`, `MOV_lively`, `MOV_lookYaw`, `MOV_ghost` with codes 5-8,
     `MOV.stage('teeter' | 'pant')`); the hook in 20-hero.js (2.1.4); `__ed.MOV` (99-start.js).
   - Rows, contract and checks in 18-characters.js; lively poses and `headYaw` in CodexRig, DanRig and the template;
     the gallery rows; ed-sheet's bands.
   - `tools/ed-moves-test.mjs` (inert, lively) and its `SUITES` row; Part D's `g` field.
   - Decisions D-a and D-b (section 9); DESIGN.md: `24-moves.js` in its "Core features" list, its "What Emberdeep shows
     of the engine" table (the Humanoid's move poses: the hero's moves), the seam; CHARACTERS.md, CODEX.md, DAN.md.
   - Balance: byte-identical. Filmstrips: idle in town, teeter, pant, the gallery's new poses.
2. **G-2, knocked off his feet, and kegs in hand.**
   - knockDown and drawHero's alpha (2.1.3, 2.1.7); knobs `knockHop`, `carrySpeed`, `kegThrow`, `hurtInv`'s text.
   - `MOV_hop`, `MOV_mercy`, `MOV_alpha`, carrying and throwing, the step, draw, hurt and kill listeners, the prompts
     and tip, `stage('knock' | 'carry' | 'throw')`, the bot's show mode for kegs; the lines file.
   - Rows thrown, carry, throw; the hold and toss poses; `g` codes 4 and 9.
   - ed-moves-test (knock, carry), ed-character's "takes the moves", the determinism case, ed-codex.
   - The `powder-vaults` clip's throw; the `keg-toss` moment. TUNING.md's Moves group.
   - Balance measured (the mercy after a get-up is the change; `hurtInv` is its knob).
3. **G-3, swimming.**
   - `collideUnit`'s map, line 313 (wet map, the `collide: false` skip), footsteps, shadow (2.1.1, 2.1.2, 2.1.5,
     2.1.6); 90-scenes.js:68 and 70; knob `swimSpeed`.
   - `MOV_wet`, `MOV_ground`, `MOV_swim`, the entry, `MOV_canals`, `stage('swim')`, the notice, the tip, wake rings;
     the autopilot's way out.
   - The swim row (`below`), checkRig's swim check and the `below` floor, ed-sheet's lint skip; the swim poses; the
     gallery's pool; `g` code 1.
   - ed-moves-test (swim), the determinism case's swim, ed-character's swim.
   - The `drowned-aqueduct` clip and moment. DESIGN.md: `deep` is open to the hero (the floor-tag line), the runtime
     block rule, the actions' flags `collide`, `noDown`, `noShadow`, `quiet`.
   - Balance measured (the flow target changes paths on depths 3 and 13 too: launches and rolls over gaps).
4. **G-4, the void: ledges, ropes, lines and landing rolls.**
   - `MOV_catch` at 313; knobs `ledgeWait`, `fallCost`, `ropeRest`, `zipTop`.
   - `MOV_hang` (climb, let go), `MOV_drawUnder` and its line in `MKA_abyss` (46-mechanics-a.js:145); ropes; cables;
     `MOV_roll` and the roll in `MKB_launchHero` (47-mechanics-b.js:633-636); `stage('ledge' | 'letgo' | 'rope' |
     'cable' | 'roll')`; the tips; the bot's show mode for ropes.
   - Rows hang, rope swing, zip line; checkRig's hang check; the poses; `g` codes 2 and 3.
   - ed-moves-test (ledge stress, ropes and lines, roll); ed-character's void moves.
   - The `leaping-spires` clip, the `sundered-bridges` clip's rope and ledge, the `spire-lines` moment.
   - Decision D-c; the plan's Progress row for G (the four versions and their commits); DESIGN.md's `drawUnder`,
     `alpha`.

---

## 9. Decisions to log (`docs/DECISIONS.md`; numbers are the next free when each lands: D154 was next at v0.145.0, and Parts B to F take some first)

- **D-a (G-1). Part G's way in:** the moves reach the bodies through the rig state the hero already builds, and the
  behaviours are Emberdeep actions in `24-moves.js`, not an `E.Mover` the hero hands his body to (the evidence of
  section 1; the plan's call 7, G1). Ropes and lines are scripted paths along routes checked when the level starts,
  never simulations: they cannot strand him, differ between frame rates or desync a replay. Left out, each with its
  reason: the jump chain, backflip, ground pound, stomp, spin jump and twirl (no jump button; skills are the attacks);
  shove, poles and bars (nothing pushable, no high bars; the plan); pumping a rope (scripted); shimmying along a lip
  (the hang is a beat, not a place to stay); stamina (dodge charges stand in for breath: the pant); walking off an edge
  (collision keeps him on: he teeters); the flail (no long falls).
- **D-b (G-1). The core-file exception for Part G** (`DESIGN.md:22-46`): `20-hero.js` (2.1: `collideUnit`'s map, the
  collision line, knockDown, the lively hook, footsteps, the shadow, the alpha), `18-characters.js` (2.4),
  `90-scenes.js` (68, 70), `99-start.js` (38). Each is the smallest change that lets an action own the hero's body or
  a pose reach the rig; the registries, hooks and BUS events reach neither. The knobs in `01-tune.js` are the
  prescribed path (`DESIGN.md:50`), not part of the exception.
- **D-c (G-4). The void has no floor:** letting go of a ledge is a fall back to the lip that costs `fallCost` of his
  life (never fatal), on a fresh push away only; the plan's "or lets go", read for a game whose void is bottomless.
  Also recorded: mercy after every get-up and climb, and invulnerability on the rope and the line (with the rope's rest
  and the line's one way), measured by the balance runs.

---

## 10. Files

**New:** `src/emberdeep/24-moves.js`, `src/emberdeep/24-moves.lines.json`, `tools/ed-moves-test.mjs`.

**Changed:**

| File | Change | Version |
|---|---|---|
| `src/emberdeep/20-hero.js` | the seam (2.1) | G-1 to G-4 |
| `src/emberdeep/18-characters.js` | rows, contract, checks | G-1 to G-4 |
| `src/emberdeep/01-tune.js`, `src/emberdeep/TUNING.md` | knobs | G-2 to G-4 |
| `src/emberdeep/90-scenes.js` | 68, 70 | G-3 |
| `src/emberdeep/99-start.js` | `__ed.MOV` | G-1 |
| `src/emberdeep/21-codex.js`, `src/emberdeep/22-char-dan.js` | the poses, `headYaw` | G-1 to G-4 |
| `src/emberdeep/46-mechanics-a.js` | one line in `MKA_abyss` | G-4 |
| `src/emberdeep/47-mechanics-b.js` | the landing roll | G-4 |
| `src/emberdeep/92-gallery.js` (+ its lines) | rows, states as functions of time, the pool | G-1 to G-4 |
| `src/emberdeep/93-autopilot.js` | out of the water; the show mode | G-2 to G-4 |
| `src/emberdeep/98-hub.js` (Part D) | the `g` field | G-1 to G-4 |
| Part E's scene file(s) and Part F's moments | clips, moments | G-2 to G-4 |
| `src/emberdeep.template.html` | the new `hub:moment` tags (as F writes them) | G-2 to G-4 |
| `tools/ed-sheet.mjs`, `tools/new-character.mjs`, `tools/ed-character-test.mjs`, `tools/determinism-test.mjs`, `tools/ed-codex-test.mjs`, `tools/test-run.mjs` | sections 5, 7 | |
| `src/emberdeep/DESIGN.md`, `docs/CHARACTERS.md`, `docs/CODEX.md`, `docs/DAN.md`, `docs/DECISIONS.md`, `docs/HANDOFF-52IN1.md`, `CHANGELOG.md` | | |

**Untouched:** the engine, the agent edition, `45-mechanics-core.js` (an unlit keg's update does nothing; MOV sets its
flags), `10-combat.js`, `61-controls.js` (the Use button already says `UI.promptVerb`), `96-hero-clips.js`,
`23-executions.js`. No new file in `docs/`, so `AGENTS.md`'s map needs no row (`node tools/map-check.mjs`).

---

## 11. Risks

| Risk | What covers it |
|---|---|
| A body below the lip drawn wrong in some view (the under pass, the painted void, a turned camera) | the depth rule (4.5), the fallers' two paths as precedent, the ledge strips in four views and turned |
| Core-file edits against DESIGN.md | small, listed in D-b, each with `?moves=off` restoring today's behaviour |
| A sturdier hero: mercy after get-ups and climbs; invulnerable hang, rope and line | balance runs per version; `hurtInv`, `ropeRest`; the rope rests, the line goes one way, nothing in boss arenas |
| The ledge catch covers every landing on the void (rolls, hops, Leap, Blink, executions): more cases than the stress test throws | it ends exactly where today's collision put him; the stress test adds a Leap; a catch further than 48 away is left to today's snap |
| Lively poses leaking into play through `rig.hand()` (skills fire from it) | the inert group and G-1's byte-identical balance; poses start only after 3 s idle (pant and teeter after .4 and .05 s still) |
| The keg throw is a strong ranged blast | the brief invites exploits; the bot never carries, so balance runs stay comparable |
| A stale wet map or flow field if a later mechanic blocks floor at run time without `map.block` | the rule in DESIGN.md (G-3) |
| Foes pressing at the bank while he swims | the flow target fix; check for jitter in the swim strips |
| Fifteen new poses in each custom rig | the sheet's lints (pops, stretched bones, under the floor except swim), `checkRig`'s move checks |
| The play file's budgets (D125: a head of 120,000 B, a file of 14.5 MiB); the standalone page under 25 MiB with translations | about 40 KB of code and 20 lines; measure each version (`quarter` suite, the catalogue check) |
| Parts H and J: a held keg, a busy rope, a hanging hero are world state | everything takes `h`; `rope.busy`; the keg's id and `g` go in J's frames |
| A rope or line too rare to show | the 70% targets in ed-moves-test; the clips and moments pick visits that have one |

---

## 12. Corrections to the two designs (fixed above; do not copy the originals)

**Design 1**
- *The flow field while he swims:* `FlowField.update` fills every distance with 1e9 (engine 6942) before it returns on a
  target with no seed (6952), and `dir` then steers straight at him (7001-7003): melee foes walk at him into banks;
  they did not "wait at a dry cell". Fixed by `MOV_ground` (2.2).
- *`h.speedK *= swimSpeed`* is NaN: `speedK` is undefined every step (312) unless water or web set it
  (50-levels-core.js:305-307). Fixed (4.4); the swim also needs `moveK: 1` (an action without one moves at .3, 300).
- *"`MKA_leaps` leaves out 1 to 3":* it takes gaps of 1 or 2 (46-mechanics-a.js:446-452). Ropes take 3 to 6.
- *Line numbers:* CodexRig.update 121 (not 126); drawThings' hidden skip 45-mechanics-core.js:20 (not 22); Dan's `W`
  22-char-dan.js:34 (not 33); the keg's update 59-63, its blast 62 (not 62-66); `TileMap.height` 6112 (not 6113-6114);
  `CHAR_STATES` 82-88 (not 82-87).
- *The core-file exception* named only 20-hero.js, 18-characters.js and 01-tune.js; it also needs 90-scenes.js and
  99-start.js, and 01-tune.js is not an exception (D-b).
- *"`end(true)` sets the keg down" for a dodge or a big hit:* `endAction` calls `end(false)` (58); only `startAction`
  passes true (55). The carry's `end` sets it down either way (4.3).
- *The held keg stayed hittable* (`hittable: true`, 45:57; any hit lights it, 58) and *a thrown keg with fuse .01 kept
  `src` null* (only `onHit` sets it), so its blast credited nobody. Fixed (4.3).
- *Not handled:* the camera's height follows `h.z` (90-scenes.js:70); the shadow drew while he hung or swam (414); an
  action with `collide: false` still moves by `h.vx` (310) and the wind (311). Fixed (2.1, 2.2, 3.2).
- *The town idle filmstrip* (`wait:3500` then `rec:40:12`) covered about 3.5 to 11.5 s and never reached sit (22) or
  doze (36): now `rec:42:60` from idle 0.
- *The rope and the line were invulnerable with no rest:* the rope rests 2.5 s, the line is one way.

**Design 2** (its ideas grafted, its errors not)
- *The void's draw:* `MKA_ownVoid` is false whenever `WLD_cliff` returns null, and the raycast is off above pitch 84
  or with no ground direction (51-themes.js:108-110), so in `?view=topdown` `MKA_under` is true: a body hanging in the
  normal pass would show over the floor. Fixed by the under pass (4.5).
- *G-1 was not inert:* the flow target changes paths whenever his cell is blocked. Here G-1 is poses only and the flow
  target lands with the swim (G-3), measured.
- *The sheet:* a hang row at z −26 and the afloat swim trip `ed-sheet.mjs:118` for every body, the far-point test
  `p[2] < −12` (18-characters.js:121), and 14 more rows break the two-band layout (ed-sheet.mjs:52). Fixed (2.4, 5).
- *Line numbers:* Dan's `W` 34 (not 37); 17h begins at 9723 (not 9741); the Mover's mercy is in 17h's text and
  `_knHit` (9733, 9759), not 9750.
- *Plan deviations:* it dropped "or lets go" (kept, D-c), put every clip and moment in a last version (each version
  brings its own), and edited core files without logging the exception (D-b).
- *Clips:* no durations (given, 15-35 s); `powder-toss` was a second depth-1 clip beside E3's Powder Vaults (the throw
  joins that clip instead); `spire-lines` needs a guaranteed line (its set-up, 6.2).
- *The rope's ring at z 100* would leave the frame (the camera looks at z 8; `MKB_arc` keeps apexes at 72 or under,
  47-mechanics-b.js:550): the rope here rises into the dark with no hook drawn, and the hero's feet stay between 2 and
  10.
