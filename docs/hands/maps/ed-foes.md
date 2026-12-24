# Emberdeep's monsters, wardens, bosses and executions: how they run, and what fights could become

Read at commit 2721bfae (main). `30:337` means line 337 of `src/emberdeep/30-monsters-core.js`; every part is named by
its number (10 combat, 20 hero, 23 executions, 24 moves, 30 monsters-core, 31 monsters, 32 wardens, 33 beasts, 35
bosses-core, 36 bosses, 45/46/47 mechanics, 98 net). `engine:12075` is `engine/my-3d2dge.js`.
**Measured** and **filmed** mean I ran the committed built page (`examples/emberdeep.html`) headless; the scripts and the
pictures are listed in section 18. Lengths are world units (16 = one tile; the hero is 27 tall).

Contents: 0 In short. 1 The bodies. 2 How a monster runs. 3 Holding, carrying and throwing one. 4 The paired execution
today. 5 A second, a third, a tenth. 6 A monster that takes hold of the hero. 7 Bosses ridden, held, toppled.
8 Telegraphs and choices. 9 What physical play there is already. 10 Bugs found on the way. 11 Animations: there or
missing. 12 Openings. 13 Depth by depth. 14 The order to build in. 15 Hooks. 16 Constraints and traps. 17 Not checked.
18 Evidence.

---

## 0. In short

- **The bodies are ready, the rules are not.** Nine of the ordinary archetypes, the Warden and five of the seven bosses
  are full Humanoids: they can be gripped, thrown, knocked flat, hung from a ledge, sat down and ridden with words the
  engine already has. I filmed nineteen short mock-ups of such moments with today's words; they read at once.
- **Combat today is hit, shove, dodge.** Nothing takes hold of anything. A foe never lies down and gets up; a reeling foe
  shows it only by a flickering outline; no monster can grab; no boss can be stopped, unbalanced, climbed or broken.
- **There is one paired move among the engine's 82 actions** (`takedown`), and the game plays it about once every five
  seconds: 18 of the 44 Humanoids killed in 90 seconds at depth 1 died by that one clip (measured, autopilot).
- **That clip never touches.** The rule that keeps monsters out of the hero (30:337) shoves the victim 3.6 to 4.0 units
  off its mark in every frame of it (measured on four bodies), and the silent one falls backward through the hero.
- **A second execution costs about fifteen lines.** I wrote a wall slam as a normal `E.ACTIONS` entry; gripping with the
  word `hold` it plays with all three heroes (filmed). A plainer one, picked by place, ran through today's `exeStart` with
  no change to it: 31 times in 270 seconds of play at three depths, with no error.
- **Thrown and launched bodies need a landing.** The chasm swallows a flying body, wind and time domes bend its flight;
  kegs, vents, crystals, nests, pylons, eggs, lanterns and altars do not notice it. And on depth 13 a foe launched over the
  void is snapped 100 units back onto the island (a bug; one line mends it, tested).
- **The biggest gains, in my order:** ride the bosses; hurl a reeling foe where you point; let every depth's element take
  a body; finishers chosen by place; bring the giants down; monsters that take hold of you.

---

## 1. The bodies

### 1.1 Humanoids (E.Humanoid): everything the hero's figure can be told, they can be told

"Tall" is the top of the head, measured on the built page. The hero: 27.3 tall, r 4.5, mass 1.6 (20:19).

| Kind | Where | r | Tall | Mass | In its hands | minDepth (weight in the pool) | Holding or throwing it |
|---|---|---|---|---|---|---|---|
| husk | 30:508 | 5 | 26.8 | 1 | nothing (claws, a haymaker) | 1 (14) | the hero's size: the ideal body to lift |
| skeleton | 30:511 | 5 | 30.0 | 1 | sword | 1 (12) | light; can come apart |
| knight | 30:516 | 6 | 29.2 | 2, armor 12 | sword | 2 (7) | heavy: a shove, a trip, a short throw |
| bonethrower | 31:269 | 5 | 30.4 | 1 | throws bones | 2 (8) | light |
| cultist | 31:337 | 5 | 31.2 | 1 | staff | 3 (4) | light |
| warden | 32:27 | 5 | 31.8 | 1 | staff, bell, light | 3 (0: placed one by one, `noPack`) | `takedown: true` |
| bulwark | 31:702 | 6 | 28.8 | 2.5, armor 14 | sword and shield | 4 (4) | the shield is a handle |
| brute | 31:517 | 8 | 41.9 (size 1.5) | 3, armor 8 | nothing | 5 (3) | too heavy to lift; big enough to ride |
| monk | 31:628 | 5 | 31.4 | 1 | bare fists | 5 (4) | light, guards |
| duelist | 31:584 | 5 | 31.2 | 1 | sword | 6 (4) | light, sidesteps |

Humanoid bosses: boneking (36:552, a staff), colossus (36:602, sword and shield, armor 30), fleshtitan (36:634, bare
hands), reaver (36:690, six blades), cinderking (36:1009). Size, as composed (1.9 to 2.4) or set (the King's 2.3, 36:1205):

| Boss | Tall | Shoulder height |
|---|---|---|
| Bone King | 57 to 72 | 42 to 53 |
| Colossus | 55 to 70 | 41 to 53 |
| Flesh Titan | 52 to 64 | 41 to 51 |
| Reaver | 59 to 75 | 45 to 57 |
| Cinder King | 66.4 (r 11) | about 50 |

A boss is made by `spawnBoss` (35:13-30): `m.mass = 99` (35:18), `m.r = (arch.r || 5) * m.scale * .8` (35:23), and
`m.arch = Object.assign(Object.create(arch), { ai: 'boss', stagger: false })` (35:24).

### 1.2 Bodies of their own

| Kind | Where | Body | r | Tall | Mass | Its pose is told by |
|---|---|---|---|---|---|---|
| slime | 30:521 | E.Blob | 6 | 12.4 | 1 | `m.blobState` (30:357) |
| bat | 31:777 | E.Blob, flies | 4 | 8.4 | 1 | `m.blobState` |
| imp | 31:836 | E.Blob | 5 | 10 | 1 | `m.blobState` |
| bloater | 31:909 | E.Blob | 8 | 16 | 2 | `m.blobState` |
| mireslime | 31:958 (splits twice, 31:947) | E.Blob | 9 | 19 | 2.4 | `m.blobState` |
| wisp | 30:524 | a drawn disc, flies | 5 | about 10 | 1 | `m.ai.charge` |
| crawler | 33:360 | BST_Crawler (33:86) | 4.5 | 13 | .8 | `m.bp`: crouch, rear, fang, lunge, hurt, curl, dash (98:328 lists them) |
| webspinner | 33:570 | BST_Crawler | 5 | 15 | 1 | `m.bp` |
| broodling | 33:590 | BST_Crawler, size .5 | 2.6 | 8 | .35 | `m.bp` |
| burrower | 33:851 | BST_Serpent (33:607) | 4.5 | 16 | 1.2 | `m.hz`, `bstJaw`, `bstSway`, `bstWrithe` (33:784-806) |
| eye | 33:992 | BST_Eye (33:863) | 5.5 | hovers at 22 | .9 | `bstLook`, `bstCharge` |
| Brood Mother | 33:1085, 33:1092 | BST_Crawler, size 3.2 | 17.9 | head 54 | 99 | `m.bp`, `rig.bz`, `bstLift` |
| Wyrm | 33:1212, 33:1218 | BST_Serpent, 24 segments, head radius 12.5, body 9.2 to 2.6 | per coil | rises to 70 and more | 99 | `m.hz`, `bstJaw`, `bstSway`, `bstWrithe` |

### 1.3 How much of a depth is Humanoid

By spawn weight of each planned depth's pool (measured from `levelPool`, 50:62): depth 1 63%, 2 57%, 3 58%, 4 58%, 5 60%,
6 55%, 7 34%, 8 45%, 9 60%, 10 34%, 11 35%, 12 56%, 13 63%, 14 55%, 15 40%, from 16 on 46%. Depth 1's pool: husk 14,
skeleton 12, knight 7, slime 10, wisp 7, bonethrower 8, bat 7 (`levelPool` takes `minDepth <= depth + 1`).
So Humanoid play carries about half of the game, and depths 7, 10 and 11 want beast play of their own (opening 13).

Who turns up where (a pool is the theme's kinds whose `minDepth` is at most the depth + 1: 50:59-62; from 16 on, everything):

| Kind | Planned depths | Kind | Planned depths |
|---|---|---|---|
| husk, skeleton, knight, slime, wisp, bat | all | monk | 4, 5, 6, 9, 13 |
| bonethrower | 1, 2, 3, 4, 8, 12, 15 | duelist | 9, 12, 13, 14 |
| cultist | 2, 3, 4, 5, 11, 12 | crawler | 3, 4, 7, 8, 10, 11, 15 |
| bulwark | 3, 4, 5, 9, 14 | webspinner | 7, 8, 10, 11, 15 |
| **brute** | **4, 8, 12, 15** | burrower | 4, 6, 7, 8, 10, 11, 15 |
| bloater | 2, 7, 10, 11, 12, 14 | imp | 5, 8, 11, 12, 15 |
| mireslime | 2, 7, 10, 11, 14, 15 | eye | 7, 9, 10, 11, 12, 15 |
| warden | placed apart, from 3 (32:21) | | |

Composed bosses (from depth 20, every fifth: 50:51, 35:171): 20 Flesh Titan, 25 Colossus, 30 Bone King, 35 Reaver, 40 Flesh
Titan, 45 Bone King, 50 Reaver, 55 Colossus, 60 Flesh Titan, 65 Reaver, 70 Bone King. **All of them are Humanoids**: whatever
works on one works on every boss of the endless game.

---

## 2. How a monster runs

### 2.1 The order of a step (90:55-77)

1. `floorEffects` on every hero and monster (90:61; water slows, ice slides, web slows, lava burns: 50:303-310).
2. Every hero: `updateHero` (90:62). An action of his (`h.act.update`) moves him here.
3. `updateFoes` (90:63), then corpses, effects, things, drops (90:64), allies (90:65).
4. The level's mechanics (90:67), then `BUS.emit('step')` (90:70): the executions' own step runs here (23:96).
5. The leash, prompts, paths, camera (90:71-75).

So the hero moves first and **the monsters' step runs after him and may move whatever he is holding**: the cause of most of
the traps below. Something that must sit exactly in his hands is placed in a `'step'` listener, after both.

### 2.2 One monster's step (`updateFoes`, 30:301-341), in order

1. The dead go to `ED.corpses` (30:303). Attack tokens are counted: `m.atk || m.tok || m.ai.state === 'wind'` (30:305).
2. Its clock: `dt = dt0 * foeClock(m)` (30:310, 344): a time dome's `m.timeK` times the Monster speed setting.
3. Timers: flash, outline, `m.stunT`, `m.kbT` (30:311). A body still spawning stops here (30:312).
4. Statuses tick (30:313).
5. **In the air** (30:315-319): `if (m.air || (m.z > 0 && !m.canFly && m.arch.ai !== 'pouncer' && !(m.boss && m.pat) && !m.leaping))`:
   gravity 520, no mind, and on landing `m.stunT = Math.max(m.stunT, .35)`; it lands on its feet. Nothing in the game sets
   `m.leaping`: it is a free hook for "off the floor on purpose". This branch ends the step (`continue`): **a body in the air
   is not pushed out of the hero** and not separated from its neighbours (30:364, 368).
6. **Over a pit** outside the chasm mechanic (30:321-325): it sinks and is dead in half a second, credited to
   `m.hitBy`. The chasm stages its own fall (46:168-184).
7. **Frozen or stunned** (30:326-332): `const frozen = m.st.freeze || m.st.stun`: no mind, no `arch.update`, no affix update,
   its speed dies away.
8. Else fear (30:328) or its mind (30:329), `arch.update` (30:330), affixes (30:331).
9. It moves (30:333), drifts (30:334), collides (30:336; a body with `kbT`, `air`, `canFly` or `z > 2` may cross a pit: 20:363).
10. **It is pushed out of every hero** (30:337): `R = m.r + h.r + 2`, unless `m.canFly`.
11. Its body is posed (`animFoe`, 30:348-359): for a Humanoid the state words from its speed, stagger and swing, then
    **`m.rigState` merged last**, so any word of the engine's can be put on any Humanoid monster by writing `m.rigState`.
12. Neighbours are eased apart (`separate`, 30:361-371).

### 2.3 Hit, stagger, shove, launch

- `dealDamage` (10:105) ends in `tgt.react(hit)` (10:131), which is `foeReact` (30:115-138).
- A hit of knockback over 20 shoves it: `knock` (10:151-156): speed `kb / mass`, up `up / sqrt(mass)`; **`if (m >= 99) return;`**
  (10:152), so no boss moves; a flyer is never launched (10:155).
- Poise: at most 3 staggers a second, 2 for an elite (30:128-129); each `m.stunT = .18`, or `.3` over kb 150 (30:130). A blow of kb over
  60 breaks a wind-up (30:131). Bosses and `stagger: false` take none (30:122).
- Friction lives only in `AI.move` (30:209: 120 a second while staggered, else 500). **A body whose mind does not call
  `AI.move` glides for ever**: remember it in any new state.
- Measured, own mind on: husk kb 90 goes 22 units, 160 57, 215 89, 250 113; knight 250 39; brute 250 21. Launches: up 90 is .33 s and
  7 high; 150 is .71 s and 21 high; 180 is .85 s and 30 high.

### 2.4 The mind

- `AI.aware` (30:194-207): any monster within 150 with a clear line, or within 60, wakes **with its whole pack**, whichever way
  it faces. Only Wardens have a cone and an ear (32-wardens.js; `m.hear`, 32:38).
- Turns: `maxAttackers` is 3 + a quarter of the depth, 8 at most (30:181); a new wind-up starts at least about .22 s after the last (30:187).
- The melee mind is 30:220-243; the richer fighters use `MON_fight` with plans, combos and leaps (31:88-132); specials are a
  runtime `m.sp = { kind, update }` (Brute 31:391-477, Duelist 31:553-583, Monk 31:604-627).
- `m.arch.react(m, hit)` (30:136) is how a kind answers a blow: the Brute ignores staggers in a slam or a charge
  (`react(m) { if (m.sp) m.stunT = 0; }`, 31:530), the Cultist's rite breaks at kb 100 (31:347), the Warden's ring restarts (32:97).
- `m.onBeforeHit` (31:45 `MON_guard`) is how a guard eats a blow (Monk 31:611, Bulwark 31:657).

### 2.5 Statuses (05:62-84)

Stun and fear are refused by bosses: `if ((id === 'stun' || id === 'fear') && u.boss) return;` (05:65); a boss never freezes
(05:29: `!u.boss`). `statusSpeed` is 0 under stun or freeze (05:81-82). A hit's own `stun` is written at 10:130.
The code may still write `m.st.stun = { t, p: 0 }` by hand, as `exeStart` does (23:61).

### 2.6 Death

`killUnit` (10:139-149), then `foeDie` (30:139-160): an overkill (a blow over 45% of its life) throws the body (30:145-148); a corpse lies
1.6 s (30:372). The topple is the figure's own `rig.dieT` (30:387). `m.gone = true` leaves no body.

### 2.7 What a monster never does today

- **It never lies down and gets up.** Only the raised dead rise (31:170-188). `down` (0..1) and `E.ACTIONS.getUp` (engine:12064)
  work on every Humanoid monster as they are: filmed on a husk and a knight (`mock-flat.png`).
- **Reeling has no pose.** `m.reelT` only makes the outline flicker (23:99). The monster keeps its mind and goes on attacking.
- It never sits, eats, dozes, leans, flinches from fire, slips on ice, totters at an edge. All these words work on it
  today: filmed on husks and skeletons (`mock-words.png`: burning, teeter, slip, stumble, hotFoot, sit, doze, eat, cover,
  peekUp; engine:7374, 11367, 7358, 7349, 7371, 16427-16562).

---

## 3. Holding one still, carrying one, throwing one

### 3.1 What holds it today, and what goes wrong (measured: a husk written to the hero's hands, 28 up, every step)

| How it is held | What the monsters' step still does to it |
|---|---|
| `st.stun` alone (what `exeStart` does, 23:61), z over 0 | the airborne branch runs (30:315): it is pulled .02 aside and .04 down a step; with a neighbour at 6 units it is pulled .78 aside |
| `st.stun` and `leaping` | not falling, but pushed 11.5 units out of the hero every step (30:337) |
| `st.stun` and `canFly` | stays. (What the mock-ups use: a trick, since `canFly` also means "flyer" to the executions, the pits, the floors, the wind and death) |

### 3.2 The least change that does it properly (tried on a copy of the built page: `patch.mjs`, `patched.mjs`)

One field, `m.heldBy` (kegs already use the name, 24:458), read in three places:

```js
// 30:313, after tickStatus: in someone's hands it has no mind, no gravity, no shove; it is let go when nobody holds it any more
if (m.heldBy) { const q = m.heldBy; if (q.alive && !q.dead && q.act && q.act.holds === m) { animFoe(m, dt); continue; } m.heldBy = null; m.untargetable = false; m.air = m.z > 0; }
// 30:364  if (!e.alive || e.air || e.heldBy || e.exeBy) continue;
// 30:368  if (b === e || b.air || b.heldBy) continue;
```

Measured with it: 0.00 aside, 0.00 down, with a neighbour at 6 units; let go of, it falls and lives.

When the hold begins, also: `m.atk = m.sp = m.plan = null; m.tok = false; m.vx = m.vy = 0; m.untargetable = true`, and
**cancel its warnings**: `for (const f of ED.fx) if (f.kind === 'tele' && f.owner === m) f.cancelled = true;` A telegraph fills by its
own clock and fires while its owner lives (10:325-326: `if (!f.cancelled && (!f.owner || f.owner.alive)) { ... f.then(f) }`), so a held Brute's
slam would still land where he no longer is.

### 3.3 The hero's side: the keg is the template

`MOV_lift` (24:455-487) is a whole carry: the action `MOV_carry` with `rig: { hold: [ahead, up, half its width, its height] }`, walking at
`TUNE.carrySpeed`, a skill's press parked in `h.slotQ` read as "throw" (24:469-473), the throw `toss: 0..1` leaving his hands at .4 of
.24 s (24:478, 408), the aim `MOV_aim` (24:502), the landing place `MOV_landAt` (24:512), and `end()` that sets the thing down however the
action ends: a hit, a roll, a flask, his death (24:484). The level's end lets go too (24:1246). Prompts: `heroPrompt` from `MOV_heroStep`
(24:1188-1200), which gives way to any prompt that is there already (`promptOf(h)`), the execution's above all.

Filmed with today's words (`mock-carry.png`): he takes a husk by the middle, swings it overhead, walks with it, hurls it into a wall. The
recipe: hero `{ hold: [.5, up, 5, 8] }`, `up` = head + 2; the husk `rigState { down: 1, hurt: true, expr: 'wince' }` across him at `z = up + 3`; thrown,
`air = true`, 260 on, 60 up, its facing turning 11 rad/s; the wall test `map.heightAt(ahead) > z + 4` (as SKM_bowl's, 26:502).
`down: 1` lays a body on its back with its head 14.1 behind its spot and its feet 9.8 ahead (measured): centre it about 2 off his axis.

### 3.4 The grip: use the word `hold`, not contacts (measured on the three heroes' bodies: `bodies3.mjs`)

| Words told | Wanderer | Codex | Dan |
|---|---|---|---|
| `hold: [8, 14, 4, 8]` | hands at 8, -4 and 4, 18 | 8, -5 and 5, 18 | 8, -5 and 5, 18 |
| `hold: [.5, 30, 5, 8]` | -1 to 2, 4 aside, 29 | 1, 7 aside, 31 | 1, 2 aside, 30 |
| `E.contact('handL', ...)`, `('handR', ...)` | on the point | **nothing** | **nothing** |
| `seat` with `astride` | rides | **nothing** | **nothing** |
| `tilt`, `bank`, `crouch: true` | yes | **nothing** | **nothing** |
| `pose: 'kneel' / 'crouch'`, `down`, `hurt` + `air` + `flail`, `hang`, `sit` + `doze`, `attack` with any E.move | yes | yes | yes |

`hold`, `toss`, `down`, `hang`, `flail`, `sit`, `doze`, `teeter`, `pant` are in the body contract (18:43-86, its test rows CHAR_STATES 18:126), so every grip
written in `hold` works for all three heroes with no new pose. Filmed: one wall slam, three heroes (`mock-entry.png`, `mock-entry-codex.png`,
`mock-entry-dan.png`). The Wanderer's hands may have contacts on top of it.

### 3.5 The throw and the landing

A body from his hands (28 high, 60 up, 160 on) flies 102 units in .63 s (measured); a keg's range is 40 to `TUNE.kegThrow` 110 (01:38).
**What answers it today** (measured, a husk thrown at each depth's own element: `thrown.mjs`, `thrown2.mjs`):

| Depth, element | The thrown body | The thing |
|---|---|---|
| 1 powder keg | stops at it, unhurt | not lit |
| 2 warding circle | takes the circle's Exposed as any foe inside does | counts it |
| 3 chasm | **falls, credited to the hero** | |
| 4 gale lane | the wind speeds a body in the air (46:605) | |
| 5 magma vent; lava | unhurt by the vent; lava burns it 8% every half second (50:309) | vent not set off |
| 6 rime crystal | unhurt | whole |
| 7 nest, 10 egg, 11 lantern, 12 altar, 8 pylon | unhurt | nothing |
| 9 time dome | flies on at 30% speed: 102 units in 2 s: a slow motion you can walk round | |
| 13 the void | **comes back** (a bug, below) | |
| 14 deep water | flies across; nothing | |

Every one of those things already has `onHit` or a trigger, so a landing that calls `hitThing(t, hit)` (10:44) on what the body meets is all
they need: keg 45:62, rime 46:828, nest 46:962, pylon 46:1129, vent 36:1258 (`prime`, 36:1249-1261), lantern 47:318, altar 47:471, egg 33:504.
The crash itself exists twice and could be one function: `MKB_crash` (47:671-678: a share of the hero's hit, 12% of its life, a stun,
the neighbours bowled over within 20) and `MKA_slam` (46:862-871: into a wall, with the thing it hits struck too).

**The bug.** Outside the chasm mechanic, a foe *launched* over the void is not lost: as it lands `m.kbT` has run out, so the collision puts it back
on the edge. Measured on depth 13: 12 launched out over it (kb 160, up 150), up to 113 units out, **0 fell**: each stood on the island again the
next step. The chasm mechanic guards against exactly this (`m.kbT = Math.max(m.kbT || 0, .03)`, 46:174). The mend, in the landing (30:317):
`if (over a pit) m.kbT = Math.max(m.kbT, .05)`: 12 of 12 fell. It holds for depth 13 and every composed depth of islands without the chasm.

### 3.6 Weight

`knock` already divides by mass (10:153). A natural rule from the table in 1.1: up to 1.2 (husk, skeleton, bonethrower, cultist, duelist, monk,
warden, slime, crawler, burrower) he lifts and hurls; 2 to 2.5 (knight, bulwark, bloater, mireslime) he heaves a short way or drives; 3 (brute) he cannot
move but can climb; 99 is a boss. An elite's `stoneskin` doubles the mass (30:529), a scaled pack's grows with its size squared (30:496).

---

## 4. The paired execution today

### 4.1 From the hit to the corpse (23-executions.js)

1. **It reels**: a hero's hit on a living Humanoid (not a boss) at or under `TUNE.exeLife` (.25; elites 60% of that) with knockback over 20, a stun or
   a crit sets `m.reelT = game.time + TUNE.exeWindow` (2 s) (23:48-54; knobs 01:70-72).
2. **Who can be taken**: `exeKind` (23:20-24): alive, not already taken (`exeBy`), no boss, no flyer, not in the air, not frozen, `m.rig instanceof E.Humanoid`; `'silent'` for an
   archetype with `takedown: true` that is not alarmed, from more than 1.9 rad off its facing; else `'finish'` while it reels.
3. **Which one**: `exeTarget` (23:27-32): the nearest he can see, 40 units for a finish, 22 for a silent one, plus its radius (`EXE.range`, 23:18).
4. **The press**: prompt, key and autopilot in `EXE_step` (23:103-112). The autopilot takes every one it can (23:105). A marker hangs over it (23:113-118).
5. **`exeStart(h, m, kind)`** (23:58-77): one `new E.Action('takedown', { body: h, other: m, aerial, speed })`. The foe is held by
   `m.st.stun` (23:61), marked `m.exeBy = h`; the hero is untouchable for its length (23:62). Each step the action moves both; the hero's words are
   `A.rigState()`, the foe's `A.otherState()` written into `m.rigState` (23:69-70). **The rules hang on the names of two beats**: `strike` starts the blow's
   effects (23:71), `recover` (or the end) kills it (23:72).
6. **The blow**: hit stop .04 s, slow motion .4 for .22 s (`slowMo(.4, .22, 'execute')`), sparks (23:78-85).
7. **It drops**: `killUnit` with tags `execute`, `melee`; `m.rig.dieT = 1` so the corpse lies as the action left it; +6% life, a dodge back; a noise of 110
   (silent 40) that wakes others (`makeNoise`, 23:41-45); BUS `execute` (23:86-93).

### 4.2 The engine's entry (engine:12075-12097) and how to write one

`beats` reach .2, strike .22, drop .45, recover .2; aerial: leap .38, strike .18, drop .45, recover .25 (so 1.07 s silent, 1.05 s for a finish at speed 1.2).
`setup(A)` may change `A.beats` (and, for an entry that moves the body, their names: `checkEntry` only holds entries with a `pose` to them, engine:6741).
`at(A, beat, u)` returns `{ x, y, z, state, other: { x, y, z, state } }`; `Action._apply` puts both bodies there (engine:6786-6804). `otherState()` is the
victim's words (engine:6878). `contacts: [{ limb, on: [beats], at: A => [x, y, z] }]` puts a hand on a point, easing over .15 s (engine:6853-6863).
The manuals: section 11c (engine:6643-6690), 17b (engine:11923-11936), contacts 11j (engine:7917-7970).
**`takedown` is the only one of the 82 entries with an `other`** (checked in the engine). Handing a thing over (`E.handOver`, engine:7799) is two actions side by side, not a pair.

### 4.3 What is wrong with it today

- **They never touch.** `at` puts the two 7.5 to 10.8 apart; 30:337 then pushes the victim out to `m.r + h.r + 2`: drawn 11.5 (husk, warden), 12.5 (knight), 14.5 (brute) apart: 3.6 to 4.0
  units off its mark in every beat (measured, `exepos.mjs`). `&& !m.exeBy` in that line puts it at 0.0 (tried on the copy, all four bodies).
- **The silent one falls through him.** Its victim faces away and `down` lays a body backward, over the 7.5 units where he stands (filmed: `exe-takedown.png`).
- **A plank.** The victim's words are `hurt` for a tenth of a second and then `down` (engine:12093-12095). It does not see him come, does not buckle, holds
  its sword up as it lies. He is on his feet again before it starts to lean (filmed: `exe-execution.png`).
- **Nothing shows that it can be had** but a flickering outline (23:99) and the marker.
- **Always the same**, wherever and whoever.

### 4.4 How often, and where (measured: the autopilot, Wanderer, 90 s a depth, `exerate.mjs`)

| Depth | Killed | Humanoids | Reeled | Executed | Of those, with a wall within 30 | With a pit near |
|---|---|---|---|---|---|---|
| 1 | 88 | 44 | 29 | 18 | 6 | |
| 3 to 4 | 82 | 52 | 30 | 20 | 10 | 6 (9 more foes fell in pits) |
| 5 | 24 | 7 | 5 | 4 | | |
| 8 | 35 | 27 | 24 | 15 | 15 | |
| 12 | 50 | 25 | 29 | 14 | 10 | |
| 15 | 13 | 9 | 9 | 8 | 6 | |

- A solid thing stood by 9 of depth 8's 15; a keg by none at depth 1 (kegs are few and go off early).
- **Silent takedowns: none in any of these runs.** Only Wardens take them, they come from depth 3, one to a depth and two from depth 8 (32:21), and the autopilot does not sneak.
- A person will be slower and choosier; how much was not measured.

---

## 5. A second, a third and a tenth execution

### 5.1 The smallest way there, proven

`exeStart` knows nothing of the pose: it needs a paired entry whose beats include one named `strike` and one named `recover` (23:71-72). So:

- **A wall slam written as an ordinary entry** (`stage-entry.js`, filmed `mock-entry.png`): reach, grab, drive into the wall, crash, blow, slide down it, recover: 1.56 s, both hands within 2.0 units
  of its shoulders through the drive and the crash (measured), the foe left sitting dead against the stones. About fifteen lines, all with words the engine has: the hero `hold` or two contacts, `run`, `lean`,
  `attack: E.move('cross', u)`; the foe `hurt`, `air`, `flail`, then `sit` and `doze`.
- **Chosen by place, through the game's own unchanged `exeStart`** (`second.mjs`): an entry whose `setup(A)` looks for a wall within 44 units behind the foe (five directions about his push) and otherwise
  hands over to the engine's own. The autopilot played it 90 s each at three depths:

| Depth | Went into a wall | The engine's own | Errors | Ended off open floor |
|---|---|---|---|---|
| 1 | 7 | 10 | 0 | never |
| 4 | 10 | 3 | 0 | never |
| 8 | 14 | 5 | 0 | never |

So place is never scarce: 41 to 77% of these executions had a wall within three tiles of the foe, on the side he came from or thereabouts. It also shows the need of a rule against repeats, or the wall becomes the new only clip.

### 5.2 A registry for the tenth

`REG` (00:105-110) takes a new kind with one word; `def('finishers', id, spec)` then works as for everything else (00:112). A sketch (not run in this form; its parts were):

```js
// 23-executions.js. A FINISHER: how a foe that can be had is felled. when(h, m, at): 0 no, else how well it fits here; at: what is about them, looked up once
def('finishers', 'wall', { kind: 'finish', action: 'edWall', when: (h, m, at) => at.wall && light(m) ? 3 : 0, opts: (h, m, at) => ({ wall: at.wall }),
  strike(h, m, A) {}, fell(h, m, A) {}, verb: TX('execution.verb.wall') });
// at: { ang, wall: [x, y] | null, pit: [x, y] | null, thing: a hittable or primeable thing | null, floor: the tag under m, near: another reeling foe | null }
function exePick(h, m, kind) {
  const at = exeAbout(h, m), F = Object.values(REG.finishers).filter(f => f.kind === kind).map(f => [f, f.when(h, m, at)]).filter(q => q[1] > 0);
  // never the last one again while another fits; ties by rnd (it moves bodies: play, not decoration)
  ...
}
```

- `exeTarget` (23:27) stays as it is (which foe); `exePick` says how; `exeStart(h, m, kind, id)` plays `E.ACTIONS[F.action]`.
- The entries themselves are the game's (`E.ACTIONS.edWall = {...}` in 23, or a new part 23b): an entry added by a game is played by `E.Action` like any other (engine:6692-6695).
- Keep `strike` and `recover` as beat names, or name them in the spec.

### 5.3 The place tests

| About them | The test | Where |
|---|---|---|
| a wall behind the foe | `map.solidAt(x, y)` along the push, every 2 units to 44; or `map.heightAt(x, y) > z + 4` | 26:502, 35:103 |
| a pit behind it | `map.floorAt(x, y) === 'pit'` and no wall: `MOV_pit(L0, x, y)` | 24:195, 30:321 |
| the lip itself, and the way out over it | `MOV_lip(L0, to, x, y)` -> `{ x, y, nx, ny }` | 24:749 |
| lava, water, deep, ice, web, blood under the foe | `map.floorAt(m.x, m.y)` | 50:260 `STD_TAGS`, 50:303 |
| a keg, vent, crystal, nest, pylon, egg, lantern, altar | `L.things` with `t.hittable && !t.dead` near the line; `eachThing` (10:40) | table in 3.5 |
| another reeling foe | `E.targets(h, ED.foes, { filter: reach })` gives them all, nearest first | 23:30 |
| a brazier, a prop | `L.props`, `L.torches` | |

### 5.4 Who chooses: the game, or the player

A finisher picked only by the game is a show; the player's own word makes it a decision. The cheapest honest one: **the stick**. E with the stick at rest is the quick finish (life and a dodge back, .9 s,
where he stands); E with the stick pushed **sends the foe that way** (into the pack, the wall, the pit, the keg), without the heal. One key, no new button, works on a pad and on a phone
(the Use button and the stick: 23:109). The prompt can name what the push would do ("Hurl", "Over the edge"). `MOV_stick(h)` (24:724) is the read: his push on the ground, whoever drives him.

### 5.5 By weapon and by hero

- The Wanderer's weapon is a blade 7 (dirk, 41:21) to 16 (headsman, 41:47) long, or a staff: `h.rig.o.weapon` is `'sword'` or `'staff'`, `h.rig.o.bladeLen` its length (40:48-58). Three families are enough: short (9 and
  under: in close, under the ribs), long (run through, a boot to pull it free), great (14 and over: one overhead), and the staff (hook the ankle, the butt on the chest). `E.move(name, u, phase)` has
  24 strikes to build them from (engine:6507): slash, overhead, rising, thrust, plunge, twohand, uppercut, haymaker, elbow, knee, axekick, bash and others.
- For a two-handed grip put the blade away as the ledge does: `MOV_sheathe(h, act, on)` (24:998-1001); in my film the sword still sticks out of his fist.
- Codex has no fists: its hands float. Its own words are `codexPose` and `codexStroke` (21:165-186): a finisher of its own is the book that shuts on the foe and gains a page. Dan's are `s.dan`: coil, pounce, impale,
  roar, hatch, burst (22:58-73); his is the pounce with both scythes that already exists as a skill (22:544-552), and a kill ripens his brood (22:419).

### 5.6 By monster

An archetype may name its own: `finish: 'skullpull'` beside `takedown: true` (32:27), read by `when`. What the bodies offer: a skeleton comes apart (a skull to throw), a bulwark's shield and a cultist's staff can be taken,
a brute can be climbed (section 6 and opening 6).

**Beasts** need three things: lift the `m.rig instanceof E.Humanoid` gates (23:21, 23:50, 98:241); write the victim's pose where its body reads it (table 1.2: `m.blobState`, `m.bp`, `m.hz` with `bstSway`) instead of `m.rigState`; a reel they can show.
`E.Action` moves any `other` with x, y, z (engine:6803), so the pairing itself works for them.

**Frozen foes** are refused today (23:21, `m.st.freeze`). They should be the best of all: the body is ice, no pose is needed, `MKA_shatter` (46:874) already breaks it and chills its neighbours. E on a frozen foe, any
body, any depth with frost: one stamp.

### 5.7 Ten, with what each needs

| # | Finisher | When | Words for the two | New |
|---|---|---|---|---|
| 1 | Into the wall | a wall within 44 | proven: hold, run, cross; hurt, air, sit, doze | nothing |
| 2 | Boot over the edge | a pit within 24 behind it | `E.move('kick')`; hurt, air, flail, then `hang` for a breath (filmed `mock-pit.png`) | the let-go |
| 3 | Into the works | a keg, vent, nest, pylon, crystal, altar, brazier within 60 of the push | hold, toss; down in flight | the hoist (a pair with hands on it) |
| 4 | Shatter | frozen, any body | `E.move('axekick')` | nothing |
| 5 | Heads together | a second reeling foe within 16 | hold with its half width going 12 to 3; hurt, down | the second victim (the game places it: an action knows one `other`) |
| 6 | Boot on the chest | it lies flat (opening 8) | `E.move('plunge')`, foot as a contact; down | nothing |
| 7 | Held under | water or lava underfoot | kneel, hold low; down, flail | a struggle |
| 8 | His own blade | weapon family | thrust, then kick to pull it out; hurt, kneel, down | the pull-free |
| 9 | Its own gear | bulwark, cultist, bonethrower, skeleton | grab, wrench, use | taking a thing off a rig (`rig.o.shield`, `rig.o.weapon` to null, as 24:999) |
| 10 | Up its back | brute | seat, astride, plunge (filmed `mock-brute.png`) | a ride for Codex and Dan |

### 5.8 Every other reader of an execution, to keep in step

20:237-246 (his auto-attack holds back from a foe he can have) · 19:135 (the slow motion is quiet in a party) · 32:131 (a Warden being taken shows no cone) · 41:413-419 (the Executioner's power kills outright under 15%: with
finishers it could make them reel instead) · 86:56 (an execution comes before raising a friend) · 92:90-93, 237-242, 320 (the gallery's reel) · 98:173 (what is told: `[monster, silent ? 1 : 0, x, y]`: **the finisher's id and the way he pushed must be
added**, or the host plays another one) · 98:239-244 (the host plays it) · 98:317, 375 (flag 128: being executed) · 98:403-407 (it was not to be had after all) · 98:504 (a foe in the player's own hand is not moved by the host's records) ·
98:523 (no correction meanwhile) · 98:732 (a bot's) · tools/ed-party-sim.mjs:405, 495-499.

---

## 6. Could a monster take hold of the hero?

**None does today**: no monster part calls `startAction`. The nearest things: the vortex affix drags him by `h.drift` (31:1164-1171), webs and water slow him, a heavy blow lays him flat (`knockDown`, 20:134-145, called from
20:123 for kb 200 and over).

**Everything it needs is there.** It is an action of the hero's that the monster starts, the mirror of `MOV_carry`:

```js
startAction(h, { name: 'MON_held', by: m, cancel: false, interrupt: false, noDown: true, collide: false, moveK: 0, z: 0, face: null, rig: {},
  update(dt) { if (!m.alive || m.stunT > 0 || m.air || m.holding !== h) return false;   // its stagger, its death, a friend's blow: he is free
    ... his place from its hands; struggle from heroInput(h) ...; return true; }, end() { m.holding = null; h.z = 0; ... } });
```

- The flags are read by the hero's step already: `cancel: false` (no roll, no skill: 20:271), `interrupt: false` (20:124), `noDown` (20:135), `collide: false` (20:329, so nothing pushes him out of walls: put him down on open floor),
  `z`, `face` (20:318, 321), `noShadow`, `quiet` (24:66).
- `m.holding` keeps the monster's own mind at the hold: as a special `m.sp = { kind: 'grab', update }` like the Brute's slam and charge (31:391-477), it counts as an attacker (`tok`, 30:305).
- The level's end lets go by itself: `h.act.collide === false` (24:1246). A seat that leaves or is moved ends its action too (19-heroes.js; DESIGN.md, Several heroes).
- **The way out must be read from `heroInput(h)`** (19:48), never from player 1's keys: rolls pressed, or the stick thrown from side to side. It must be short (a second and a half at most) and always escapable; a grab that is only waited out is the most hated thing in the genre.
- **The warning**: a reach is a telegraph like any other (`FX.telegraph` arc or line, `owner: m`) with its own colour and its own sound, dodged by a roll and not by a guard.
- The autopilot must answer it (it presses `dodge`), or every balance and soak run at that depth hangs in a grab.
- In a party: the held hero's friend frees him with any blow that staggers. This is worth more than the grab itself: a reason to look after each other. `PTY_leash` leaves an action with `collide: false` alone (86:107).

**Filmed** (`mock-grab.png`): a Brute reaches, closes its arms on him, lifts him, slams him into the floor, he lies flat. Every pose is today's: the Brute `rigState { hold: [about 10, 9 -> 23 -> 43, 3.4, 10] }`, then `attack` with `E.MOVES.twohand` at
size 1.5; the hero `{ air: true, hurt: true, flail: .8, expr: 'wince' }`, then `{ down: 1 }`. All of the hero's keys are in the three bodies' contract. It reads at once.
Also filmed (`mock-jaws.png`): **the Wyrm bursts up under him with its mouth open and shakes him in its jaws**: `m.hz` -30 to 74 in .4 s, `bstJaw`, `bstSway` swinging; his place from the mouth: `seg[0]` + facing x its radius x 1.05, .55 of the radius under it; the hero
`{ air, hurt, flail, roll }`. The best picture of the whole set beside the ride on its neck.

**Online** a hold moves a player's own hero, so it must travel as a knockdown does: the host says so in his numbers (`h.NET_hu`, 98:302-310) and his copy begins it part way through (`netDown`, `netInto`: 98:811-815); the monster's side: `m.rigState` sends only numbers,
words and yes/no (98:347), so **`hold` (a list) does not reach the other screens**: send it as `sp.kind` does (the Brute's is already named in NET_FOE: 98:329) or by the archetype's `net: { read, put }`.

Who should: husk (clinch: it drags at him, slows him while its friends come: from depth 1), brute (bear hug and slam: 4, 8, 12, 15), crawler (leaps on his back: 3, 4, 7, 8, 10, 11, 15), webspinner (reels him in on a strand, `h.drift`), Wyrm (jaws), Flesh Titan (picks him up and throws him at a wall),
Brood Mother (pins him under two legs). Never a pack of ten at once: one hold at a time in the level.

---

## 7. Can a boss be ridden, held on to, toppled?

### 7.1 Not today: every door is shut, by design

- Shoved: `if (m >= 99) return;` (10:152). Staggered: `const stag = m.boss ? 0 : ...` (30:122). Stunned or feared: 05:65. Frozen: 05:29. Launched: `react` never reaches `knock` with `up` (30:123 needs `stag`).
- Measured on the King: a blow of kb 400, up 200, stun 2 with five stacks of frost: he moved 1.7 units and was chilled.
- Pulled (`FX.pull`): `if (u.boss ...) return` (10:481). Kicked into others: exempt (26:489-527). Executed: 23:21.
- A phase change is the only thing that stops one: `m.pat = null; m.introT = 1.2` (35:48), and the King's vents, which scald 3% of his life and expose him (36:1285-1288).

### 7.2 But the bodies can, all of them (filmed)

| Mock-up | Picture | Words |
|---|---|---|
| On the King's shoulders, stabbing | `mock-ride-king.png` | hero `seat: 5, astride: true, seatBank` swinging .28 |
| On the Wyrm's neck as it rears | `mock-ride-wyrm.png`, the best of them | the same |
| On the Brood Mother's back | `mock-ride-brood.png` | the same |
| Clinging to the King's back, each of the three heroes | `mock-cling-*.png` | hero `hang: true, hangZ: 26` |
| In the Wyrm's jaws | `mock-jaws.png` | air, hurt, flail |
| The King brought to his knees, then flat on his back, the hero on his chest | `mock-topple.png` | King `pose: 'kneel'`, then `down: 0..1`; hero `attack` plunge |
| On a Brute's shoulders, its swing sent into its own pack | `mock-brute.png` | seat, astride, both hands on its head |

Where to sit (world units, S the boss's size): the King and any Humanoid boss `b.rig.worldOffset([shC[0] - 1.2, shC[1], shC[2] + .4])` from `b.rig.J.shC`; the Wyrm `b.body.rig.seg[3]`, up .9 of its radius; the Brood Mother `b.body.rig.L(-1.5, 0, 3.4)` with `rig.bz`.
The hero's z is the seat's less 5 (his legs hang: `seat: 5`). On the King's chest as he lies: 14 x S x .42 behind his spot, 5.2 x S high (12 at his size).

### 7.3 What a ride needs, found by making it

1. **Run it as the boss's own pattern**, not as a stun: `b.pat = { ridden: h, rig: {}, update(dt) { ...the bucking...; return h.act && h.act.on === b; } }`. A stun also stops `arch.update` (30:326-332), and with it the arena's step, the coils and the Wyrm's `untargetable` (36:709, 33:1181-1210).
   A phase change clears `m.pat` (35:48): **that is the natural throw**: he is shaken off as the boss roars.
2. **Cancel its warnings** as it is mounted (10:326), as for any held body (3.2).
3. **The push** (30:337) shoves the boss out of the hero: the King moved 15.5 units in a step (measured), and my first mock-up slid across the arena. Skip it for the boss he is on.
4. **Draw order**: he is drawn behind it, as an outline through it. `h.drawBias` (20:438) mends it: 40 on the King; its sign goes by which way the boss faces on screen (behind its head or before it), as the playground does (93-playground.js:3821).
5. **The strike over the seat**: a full-body `attack` does not show over the seat's pose. The seat lets a masked entry lie over it (`under`, engine:6684-6687; engine:17478): the stab wants a small `mask: 'upper'` entry of its own.
6. **Codex and Dan have no seat** (3.4: nothing moves). Their way of holding on is there all the same: **`hang` with `hangZ`: he clings to the boss's back by his hands.** Filmed on the King with all three heroes
   (`mock-cling-wanderer.png`, `-codex.png`, `-dan.png`): it reads for each, with no new pose. The grip: `b.rig.worldOffset([shC[0] - 2.6, shC[1], shC[2] + .6])`; the hero's z is the grip's less his head's height (26), `hangZ` the same.
   Build the cling first, for everyone; the Wanderer's seat, higher up, is a second place to climb to. A new pose for the two others would be a row in `CHAR_STATES` (18:126).
7. Camera: `lookAfter` already rises with his height (90:79).
8. A party: another hero fights on below; the boss's blows still land on them. Online: the ride is the rider's, the boss's bucking the host's.

### 7.4 When: the moments in which a boss is spent today

| Moment | How long | Where |
|---|---|---|
| The King's (and any boss's) sword driven into the floor: `firewave` | .47 s after the last ring | 36:230-249 |
| `kingsummon`: the sword in the stone | .45 to 1.3 s into it | 36:1115-1135 |
| `spinattack` ends dizzy | .9 s | 36:291-294 |
| `sweepbeam`'s end | 1.1 s | 36:252 |
| `scuttle` into a wall: the Brood Mother on her knees | 1.4 s | 33:1137-1141 |
| `charge` into a wall | should be the same; today nothing (bug, section 10) | 35:103 |
| `wyrmdive`'s end: it breaches and hangs | .95 s | 33:1254-1257 |
| `wyrmburst`: it towers over the hole | 1.15 s | 33:1273 |
| `tailsweep`: it lingers, reared | 1.3 s | 33:1318 |
| `spitring`: spent, swaying | about 1 s | 33:1333 |
| Any boss on an erupting vent | the scald, Exposed | 36:1285-1290 |

So every boss has one or two places where a hero who has watched may leap on. Nothing has to be added to them but the door.

### 7.5 Toppled

A Humanoid boss answers `pose: 'kneel'`, `hurt`, `down` at any size, and the King's death already staggers him with `rig.dieT` (36:1192). The Brood Mother has crouch, hurt and curl (her legs fold: `bp.curl`); the Wyrm has no legs to take: it is *pinned* (its neck held down: `hz` low, `bstSway`
to the floor) rather than toppled. What is missing is the **reason** he falls: a balance of his own (opening 5).

---

## 8. How bosses warn, and where a player has a choice today

### 8.1 The machine

A boss stalks to within 40 (35:54), waits a gap (`ph.gap`, .5 to 1.0 s in the bosses' phases, times .8 to 1.2: 35:51), then picks at random a pattern whose `range` holds the distance and that is not the last one (35:55-62). A pattern is `{ update(dt) -> still going, rig }`; its warnings are `FX.telegraph`
shapes: circle, arc, line, ring (10:320-340), red and filling; the shock ring shows its **gap** in blue (36:329-339); venom pools are green. The body winds up with it (`E.move` specs with long winds: `BOS_mv`, `BOS_DRIVE` 36:201).

### 8.2 Every pattern, timed on a hero who stands still (`windows.mjs`)

Seconds from its start to its first blow, its last, its end, and how long the boss stands open after its last blow (the pause between patterns comes on top).

| Pattern | Where | First | Last | Over | Open after | What he can do about it today |
|---|---|---|---|---|---|---|
| kingcombo | 36:1085 | .54 | 2.21 | 2.77 | .56 | a slash, a backslash, an overhead that sends fire along the floor: leave the arc, or roll through each |
| slam | 35:82 | 1.0 | 1.0 | 1.61 | .61 | he leaps: leave the circle |
| firewave | 36:230 | 1.85 | 1.85 | 2.32 | .47 | stand in a gap between the spokes; the next ring is turned, so move over |
| kingsummon | 36:1115 | - | - | 1.76 | - | the husks, or him |
| meteorrain | 36:210 | 1.49 | 1.67 | 1.77 | .10 | keep walking |
| inferno | 36:1137 | .66 | 2.82 | 3.46 | .63 | three or four whirls after him, each throwing fire: out of the circle every time |
| charge | 35:95 | .92 | .92 | 1.68 | .76 | step out of the lane (a wall behind him: nothing comes of it, section 10) |
| cleave | 35:130 | .75 | .88 | 1.37 | .49 | leave the arc |
| nova | 35:109 | .96 | | .96 | 0 | between the bolts of the ring |
| sweepbeam | 36:252 | 1.58 | 1.71 | 2.81 | 1.10 | outrun it, then punish |
| spinattack | 36:275 | 1.24 | 2.54 | 3.71 | 1.17 | keep away, then punish him dizzy |
| leapchain | 36:300 | 1.04 | 3.32 | 3.93 | .61 | three leaps, a circle each, the last with a ring of waves |
| shockring | 36:366 | 2.26 | 2.26 | 2.61 | .35 | the wall's one gap, shown in blue, blow after blow |
| spiral | 36:387 | 1.96 | 1.96 | 2.76 | .80 | into the widening gaps between the arms |
| groundspikes | 36:407 | 1.62 | 1.62 | 2.01 | .39 | off the lines |
| teleportstrike | 36:438 | 1.34 | 1.34 | 1.95 | .61 | roll as he comes back; he cannot be hit 28% of it |
| mirror | 36:503 | - | - | 1.11 | - | find the real one |
| enrage | 36:532 | .63 | | 1.14 | .51 | hit him, or wait |
| summon | 35:119 | - | - | 1.21 | - | |
| leapslam | 33:1103 | 1.15 | | 1.76 | .61 | leave the circle |
| webspray | 33:1117 | 1.14 | 1.21 | 1.52 | .31 | off the fan |
| scuttle | 33:1127 | .86 | | 1.74 | .88 | **bait it into a wall: 1.4 s on her knees** |
| broodeggs | 33:1146 | - | - | 1.61 | - | break the eggs, or her |
| venompools | 33:1160 | .87 | | 1.32 | .46 | where to stand next |
| wyrmdive | 33:1228 | 1.57 | 1.62 | 3.50 | 1.87 | off the lane; it cannot be hit 48% of it, then hangs |
| wyrmburst | 33:1261 | 1.50 | 3.47 | 3.86 | .39 | keep walking, hit it while it towers (49% unhittable) |
| spitring | 33:1322 | - | - | 2.36 | - | through the rings |
| tailsweep | 33:1285 | 2.40 | | 4.02 | 1.62 | **stand by its head**, inside the sweep |
| cavein | 33:1338 | 1.31 | 1.41 | 2.51 | 1.10 | out of the circles |

In a minute of play the King and the Brood Mother are in a pattern 65 to 77% of the time and always hittable; the Wyrm cannot be struck 51% of its first phase and 30% of its third (a coil in reach 42% and 29% of the time; coils are hitboxes: 33:1030-1040).

### 8.3 So where is the choice?

**There**: which gap to stand in (firewave, shockring, inferno); greed (hit now or after the last swing); baits (scuttle into a wall, any boss onto a vent: 36:1285); adds or boss (kingsummon, broodeggs); the real one among images (mirror); by the head in the tail sweep; any coil will do.
**Not there**: every answer is a place to stand. He cannot stop a pattern, turn it, spoil it by force, unbalance its owner, take its weapon, break a part, get on it, use what it throws, or turn its slam on its own husks. A fight at depth 5 and one at depth 55 are read and answered with the same two verbs.

---

## 9. The physical play that is there already (build on it, not beside it)

- **Spinning Kick** (unlocked at level 5: `SKM_bowl`, 26:491-527): a kicked foe bowls over up to three, slams into a wall (stun .9), shoves things; bosses, flyers and mass 4 and more exempt. This is a thrown body's whole landing, already written.
- **The juggle** (26:41-66): a launched foe is held up by melee blows; with the text "JUGGLE".
- **Ice** (46:735-763, `MKA_slam` 46:862): knocked foes slide, slam, bowl. **Chasm** (46:168-184). **Gale** (46:575-606). **Launch pads** throw foes too: `MKB_launchFoe`, `MKB_crash` (47:586, 662-678).
- **Kegs in his hands** (24:404-582). In the playground he already picks up and throws dizzy slimes (93-playground.js:3141-3142; the engine's hands: engine:13076-13092).
- **The Brute** bowls other foes in his charge (31:454) and dazes himself on a wall for 1.4 s, Exposed (31:460-471): the best physical read among the ordinary monsters.
- **Guards that force opens**: the Bulwark's shield at kb 200 or a blast (31:662), the Monk's (31:611-627), the Cultist's rite at kb 100 (31:347), the Warden's bell by any stagger (32:97).
- **Bloater** (31:858-909) bursts on foes as well as on him; its swelling kills any shove (`m.vx *= .85`, 31:862), so it cannot be kicked into its friends, which is the first thing one tries.
- Loot that rewards it already: **Ninepins** (41:300-318: a foe knocked at kb 110 and over is a missile), **Skyfall** (41:319-324: a launched foe takes 50% more and crashes with a shock wave), Seismic, Juggernaut's bash. A thrown body must send its hits through `dealDamage` with its real `kb` so that these two take it up by themselves.
- At depth 1 the Wanderer has Blade Dance and Ember Bolt (18:114) and nothing else: **every bit of this play comes later or by luck**. Openings 2, 3, 4 and 10 are his from the first room.

---

## 10. Bugs found on the way (each measured; each mend tried on a copy of the page, then a minute of autopilot at depths 1, 3, 5, 13 and 25: no error)

| # | What | Evidence | Mend |
|---|---|---|---|
| 1 | An execution's victim is pushed off its mark, so the two never touch | 3.6 to 4.0 units in every beat, four bodies | `&& !m.exeBy` in 30:337: 0.0 |
| 2 | **A foe launched over the void (depth 13, and islands without the chasm) comes back** | 12 of 12 stood on the island again, from up to 113 units out | 30:317, as it lands over a pit: `m.kbT = Math.max(m.kbT, .05)`: 12 of 12 fall |
| 3 | A boss that charges into a wall does not notice: 35:103 sets `b.stunT = 1`, which the boss's mind never reads (35:41-64) | he walks on in the same step; the next pattern .87 s later | the pattern keeps itself 1.4 s, `this.crash`, as `scuttle` does (33:1137-1141): the next pattern 2.35 s after |
| 4 | The silent takedown drops the Warden backward through the hero | `exe-takedown.png` | lay it forward, or step aside with its shoulders in his hands (opening 11) |
| 5 | A warning goes on filling, and strikes, while its owner is held | 10:325-326; measured with the King held .83 s | cancel them when a hold begins (3.2) |

3 is "something that can't do what it was made for" by the project's own rule (CLAUDE.md, Emberdeep): the shake, the boom and the stun are all there, only nobody listens.

---

## 11. The animations: what is there, what is new

"There" means a word or an entry of the engine that I put on a body in this game and looked at. P: it would earn a place in the playground too; E: Emberdeep's own.

| Moment | There | New, and how big |
|---|---|---|
| Hoist a body overhead, walk, hurl it | `hold`, `toss`, `down` (`mock-carry.png`) | the **grab-and-heave pair**: his hands go to its belt and collar and it leaves the floor kicking (P, a second paired action; the yard's dizzy slimes and the sentry can be thrown) |
| A body in flight | `down`, `hurt`, `flail`, turning by `facing` | a **tumble**: limbs loose, head over heels (P; `rig.spin` turns the whole figure) |
| Into a wall, sliding down it | `hurt`, `sit`, `doze` (`mock-entry.png`) | nothing |
| Knocked flat and up again | `down`, `getUp` (`mock-flat.png`) | falling **face down** and pushing up from it: `down` only knows the back (engine:5857); useful for the hero too (P) |
| Reeling | `pose: 'kneel'`, `pant`, `hurt`, `bank` (`mock-flat.png`) | a proper **sway** that says "now": knees going, head rolling (P, small) |
| Hanging from the lip by the fingers, stamped on, hauled up | `hang`, `hangZ`, `climbUp`, `opStamp` (`mock-pit.png`, `mock-climb.png`) | the haul: a pair, one lying down with an arm over the edge (P: a rescue in the side course; E: a party's raise at a chasm) |
| Bear hug, slam | `hold`, `twohand`, `flail`, `down` (`mock-grab.png`) | a struggle in the arms (small) |
| Clinging to a great back | `hang` (all three heroes: `mock-cling-*.png`); `seat` with `astride` (the Wanderer: `mock-ride-*.png`) | the **leap on**, a **masked stab from the seat**, the **throw off**; a seat for Codex and Dan (E; the seat's stab also serves the yard's horse and cart) |
| A giant brought down | `kneel`, `down` (`mock-topple.png`) | the fall itself: slow, one knee, the hand out, the other knee (E: a pair of eases over existing words) |
| On fire, on ice, at the edge, on hot stone | `burning`, `slip`, `teeter`, `stumble`, `hotFoot` (`mock-words.png`) | nothing |
| At rest: sitting, dozing, eating, on watch | `sit`, `doze`, `eat`, `leanWall`, `work`, `lookBack` (`mock-words.png`) | **starting up from it** (P, small: the yard's sleepers) |
| Dragging a body | `pull`, `hold` low | walking backward bent over it (P: useful for the crate station too) |
| Beasts | Blob squash and look; crawler crouch, rear, curl; serpent sway, writhe | crawler on its back, legs going (E); slime wrung or flat (E); a worm pulled straight out of its hole (E) |

---

## 12. Openings

Size: S, a few places and no new pose; M, a part of its own with some new poses and most of its readers; L, new rules, several bodies and every mode (party, online, phone). Score: how much better the game would be, 10 the most. In the order I would argue for them.

### 1. Get on the boss (L, 10)

**Play.** Each boss has a moment when it is spent (7.4). In it, a leap onto its back is offered: `E`. On it he holds on while it bucks: lean the stick against the lurch or lose grip; each stab costs grip and hurts far more than from the floor. The decision, every second: one more stab, or jump
off on my own terms before it throws me into its own fire. Each boss gives the ride its own reason: **the King**: his head turns where you lean, so his blade falls on his own husks, and over a vent he burns; **the Brood Mother**: up there is the egg sac: cut it and no more eggs, and she can be steered into a wall;
**the Wyrm**: get off before it dives, or go down with it and come up in its jaws; **the Colossus**: the shoulder plate comes off; **the Reaver**: it has arms that reach its own back.
**Moves.** The cling (`hang`, all three heroes, there) first; then leap-on, masked stab, throw-off; the Wanderer's `seat` and `astride` (there).
**Where.** Ridden pattern in 35:51; the door in the patterns' spent moments (7.4); 30:337; 20:438 (`drawBias`); 10:326; `CHAR_STATES` 18:126.
**Risk.** Draw order as the boss turns; Codex and Dan; the camera on a phone; online the ride must be the rider's. Balance: bosses die faster; the grip decides how much, and it is a knob.

### 2. A reeling foe is a weapon (M, 10)

**Play.** E with the stick at rest: the execution as now (life, a dodge back). E with the stick pushed: he snatches the foe up and hurls it that way. Into its pack: they go down like pins. Into the wall, the pit, the keg, the vent. So every weak foe is a question: heal, or ammunition; and where? Held a moment longer it is a shield: a bonethrower's
bones hit the husk in his arms. It is his from the first room of the first depth, for the poorest build.
**Moves.** `hold`, `toss`, `down` are there; new: the heave (paired), the tumble.
**Where.** 23:103-112 (the press), 24:404-582 (the carry), 3.2 (`heldBy`), 26:491 (its landing on others), 41:300 (Ninepins takes it up by itself).
**Risk.** The autopilot must not (every run would shift): only in a show (`B.show`, as `botKeg` 93-autopilot.js:245). Heavy ones refuse: say so. Online: a foe in his hand is already spared the host's records (98:504, by `exeBy`).

### 3. Every depth takes a body (M, 9)

**Play.** What a thrown, kicked or slammed foe *hits* answers: a keg lights, a vent goes off, a crystal bursts and freezes them all, a pylon charges, a nest bursts, a lantern swings alight, the altar drinks (section 13). Each depth's new element is then learnt by throwing somebody at it, and the endless game's pairs of elements multiply it.
**Moves.** None new.
**Where.** One landing function for every flying body (throw, launch, kick), called at 30:317 and in the flight: `hitThing` (10:44) on what it meets; `MKB_crash` and `MKA_slam` folded into it; bug 2.
**Risk.** Chain reactions a player cannot read: one new thing per throw, with its own sound. The mechanics' own tests.

### 4. Finishers by place, by weapon, by foe (M, 9)

**Play.** Section 5: the wall behind it, the pit, the keg, a frozen one, two at once, its own shield. The game picks the fitting one and never the same twice; where the player stands and which way he pushes decides it, so fights are steered toward walls and edges.
**Moves.** 1, 4 and 6 of the ten are made of what is there; three or four small pairs are new.
**Where.** `REG.finishers`, 23:58, 5.2 to 5.8.
**Risk.** Length: a second and a half in the middle of a pack is long: keep them at 1.0 to 1.3 s and let a roll cut the last beat. Views: a wall in front of the camera hides it (choose walls away from the camera by `game.view`).

### 5. Bring the giant down (L, 9)

**Play.** A boss has a **balance** besides its life: heavy blows, blasts, bodies thrown at him, a wall he charged into, a vent, stabs from his back wear it down; standing off lets him find his feet again. Empty: he goes to one knee; a last push and he falls, his whole length, on whoever is under him: and there he lies for a few seconds with the hero on his chest. Parts take their own blows:
the Colossus's shield, the Bone King's staff, a Reaver's arm, the King's crown: gone, that pattern is gone. The last phase ends in a finisher of his own instead of a last tick of damage.
**Moves.** `kneel`, `down` (filmed at size 2.3), plunge; new: the slow fall; each boss's end.
**Where.** 35:41-64 (a new state before the pattern), 30:122 (`stag` 0), 36:709 (the arena step), 35:171 (`composeBoss`: which parts it has), 36:1172 (the King's own death as the model).
**Risk.** It changes how long bosses live: a knob; the clips that play a boss to its fall (91-attract.js:317), the King's staged death (36:1172), the phases' own roar (36:733), which must not collide with a fall.

### 6. The Brute is a mount (M, 8)

**Play.** From depth 4 the biggest thing in the pack (4, 8, 12, 15 and always past them). Dazed on a wall (he does that to himself: 31:460) or reeling: up on his shoulders. He runs mad with you: lean to steer, and his fists go through his own pack (filmed). Three swings and he shakes you off, or you ride him into the pit and jump. It is the boss ride in small, and teaches it.
**Moves.** `seat`, `astride`, both hands on his head (there, the Wanderer); the cling for the others.
**Where.** 31:391-477 (his slam and charge as the ridden verbs), 31:454 (bowling other foes is written already).
**Risk.** Three hero bodies; walls: he must not carry you through one (`collide` stays on for him, off for you).

### 7. They take hold of you (L, 8)

**Play.** A husk that is let near clinches: you drag it, slow, till you shake it off or throw it (its grip is your grip). A Brute's hug and slam. A crawler on your back: roll to crush it. The Wyrm's jaws. Every one is announced, dodged by a roll, escaped by force, and **broken at once by a friend's blow**.
**Moves.** Section 6: there (filmed two); new: a struggle, a crawler on the back.
**Where.** `m.sp` specials (31:391), `startAction(h, ...)`, 98:302-310 for the shared world.
**Risk.** The most disliked verb in games when it is long or unavoidable. One at a time, a second and a half, never from off the screen. The autopilot must answer.

### 8. Down, and up again (M, 8)

**Play.** Heavy blows, throws and shoves lay Humanoids **flat**; they lie, push themselves up and come again (or do not: a boot on the chest is a finish for the quick). So a fight has a rhythm of standing and fallen: crowd control you can see. Trip a charging knight, sweep three, choose which one gets up.
**Moves.** `down`, `getUp` (filmed), plunge or axekick; new: face down.
**Where.** 30:115-138 (a knockdown over a weight of blow by mass), 30:317 (landing on its back instead of its feet), a `m.lieT` beside `stunT`.
**Risk.** Foes on the floor are out of the fight: it is a kind of stun, so it must be earned (kb 200 and over; elites resist). A swing drawn at chest height still strikes a body on the floor (the cone is flat: 10:165; the engine's `hits` asks only the test it is given: engine:6447), so aim blows at a lying foe downward or it looks wrong.

### 9. Fingers on the edge, hands over the lip (M, 8)

**Play.** On depths with a drop (3, 13, islands): a Humanoid kicked over catches the lip and hangs there by its fingers. It will climb back in four seconds. Stamp, or let it, or haul it up and throw it at its friends. And the other way: **hands come over the edge of the bridge you are standing on**, two, five, ten, and the first over the lip is the one you did not stamp on.
**Moves.** `hang`, `climbUp`, `opStamp`: there (both filmed: `mock-pit.png`, `mock-climb.png`).
**Where.** `MKA_fall` 46:179, 30:321, the hero's own hang as the model (`MOV_lip`, `MOV_ashore`, `MOV_hideUnder`: 24:730-760, 832; `m.drawExtra` 30:414), a spawn of its own for the ambush.
**Risk.** The void's shadow and draw order at the far lip (the near one is easy); kills by the pit are free today and would sometimes take a stamp more.

### 10. Packs at rest (M, 8)

**Play.** Some packs are not waiting for you: husks round a fire, a skeleton asleep against a pillar, a brute gnawing on something, two talking, one on watch who turns his head. Walk and they do not hear you, run and they do (`E.hears` is there: 23:41). Take the watch from behind, then the sleeper, or roll a keg into the fire. From the first depth, where today stealth does not exist at all: every foe within 150 sees you, whichever way it looks (30:194-207).
**Moves.** `sit`, `doze`, `eat`, `leanWall`, `work`, `lookBack`: there, on their bodies (filmed). New: starting up.
**Where.** 30:194 (`aware`: a resting pack hears and looks instead), 30:485 (`spawnPack`: `rest: true` for one pack in four), 23:20-24 (`takedown` for a monster at rest, not only for a kind), the Warden's mind as the model (32:55-122).
**Risk.** The game is a hack and slash: it must be a gift, never a demand; a woken rest pack fights as always. The autopilot walks in as it does now.

### 11. The two executions done properly, and a reel you can see (S, 8): do it first

**Play.** Nothing new to learn: the moment that is played every five seconds becomes the best second of the fight. Hands on, the blade in and pulled out, its knees going, its weapon falling. The silent one: a hand over the mouth, let down quietly on the side away from him. The reeling foe sways on its knees with its guard down, so the invitation is in the body and not in the outline.
**Moves.** `hold`, `kneel`, `hurt`, `getUp`'s knee beat; new: the sway.
**Where.** engine:12075 (its `other` words, its gap), 30:337 (`exeBy`), 23:48-54 and 23:99 (`m.rigState` while it reels; whether it still attacks is a choice: today it does).
**Risk.** The clips and moments that show it (91-reel.js; tools/ed-reel-test.mjs, ed-attract-test.mjs) if its length changes: keep 1.05 s.

### 12. Bodies that feel the floor (S, 7)

**Play.** A foe on fire runs beating at itself and lights the next; on ice its feet go; shoved to the brink it **totters for half a second: any touch now sends it over**; on hot stone it hops; in the gale it leans. The elements stop being colours on a number. The totter is a real choice: finish this one with a finger, or guard your back.
**Moves.** `burning`, `slip`, `teeter`, `stumble`, `hotFoot`, `brace`: there (filmed).
**Where.** 30:355 (the words merged into its state, from `m.st.burn`, `m.traction`, the pit ahead), 46:168 for the totter.
**Risk.** Almost none; sixty bodies at once: the words are cheap, their effects need a cap.

### 13. Beasts by hand (M, 7)

**Play.** Flip a rearing crawler on its back and it kicks there, belly up; seize a burrower as it surfaces and haul the whole worm out of its hole; kick a swelling bloater into the pack like a ball, with its fuse running; swat a bat out of the air; tread a slime flat, or throw it as the yard's slimes are thrown.
**Moves.** New small poses for each body (section 11); the hero's are there.
**Where.** 33:86 (`bp`), 33:812 (the burrower's rise), 31:862 (the bloater's swell kills every shove: lift it), 30:357 (blobs).
**Risk.** Four bodies, four pieces of work: take the bloater's kick first (S by itself, and the funniest).

### 14. Foes that use their hands (M, 7)

**Play.** A Brute with nobody in reach picks up a husk and throws it at you: roll, or stand and let your blade meet it, or catch it. It lifts your kegs too. A Bonethrower's javelins stick in the wall and can be pulled out. What you can do to them they can do, and seeing it done is how a player learns he can.
**Moves.** The same heave and tumble as opening 2, at size 1.5 (the Brute's hands reach: filmed in the hug).
**Where.** 31:391-477 (a third special), 31:196-269 (the thrower), the flight of opening 2.
**Risk.** A body thrown from off the screen; one thrower at a time.

### 15. A wall hurts a boss (S, 6)

Bug 3 first. Then: `charge`, `leapchain`, `leapslam` and `scuttle` into a pillar bring the pillar down and the boss to his knees, so the arena's own stones are the weapon (as the Brood Mother's wall is today) and there are fewer of them each time. **Where** 35:103, 33:1137. **Risk** arenas with no wall in reach.

### 16. Take its shield (M, 6)

A Bulwark's shield can be broken today by kb 200 or a blast (31:662). Let it also be **taken**: E at its edge, a wrench, and it is on his arm for three blocks, or thrown flat through a line of them. **Where** 31:649-702, `rig.o.shield`. **Risk** a second thing in the Wanderer's left hand; Codex and Dan.

### 17. Without a sound (M, 6)

The Warden laid down is still a body in the light of the next one: drag it off by the heels. Ring its bell yourself and stand aside: the pack comes to the bell. **Where** 32:94-122, 23:41, the corpse list (30:372). **Moves** the drag (new, wanted in the playground too). **Risk** few Wardens to a depth: with opening 10 it is worth more.

---

## 13. Depth by depth: what a body in the air would do

| Depth | Element | Thrown, kicked or slammed into it | Already there to call | Which openings shine |
|---|---|---|---|---|
| 1 | powder | lights the keg, and is on it when it goes | keg `onHit` 45:62 | 2, 4, 10, 11 |
| 2 | wards | thrown **into your circle**: you grow by each foe inside (46:264, 313) | works | 2: the circle is a place to bring them |
| 3 | chasm | over the edge, fingers, a stamp; hands come up | 46:179 | 9, 4 |
| 4 | gale | thrown downwind it flies on (46:605, there) | works | 2, 6 (the first Brute) |
| 5 | magma, the King | on a vent: the vent goes off under it (`prime`, 36:1249); in the lava: hot feet; the first ride, his blade on his own husks | 36:1258 | 1, 5, 12 |
| 6 | ice | into a crystal: all are frozen; frozen: E shatters; thrown flat it slides the length of the room | 46:828, 874 | 4, 12 |
| 7 | brood | through a nest; crawlers on your back | 46:962 | 13, 7 |
| 8 | pylons | against a pylon: it charges, and arcs through whoever still flies | 46:1129 | 2, 6 |
| 9 | time dome | **it hangs in the air at a third of the speed** (measured: 2 s to fly 102 units): throw one in, walk round, hit it three times before it lands | works | 2, 8 |
| 10 | webs, the Brood Mother | stuck in the silk, alight with the web; the second ride: the sac, the wall | 33:494 | 1, 5, 13 |
| 11 | dark | into a lantern: light falls on them all; hands from the dark | 47:318 | 3, 7, 10 |
| 12 | blood rush | on the altar: it drinks and bursts, the streak goes on | 47:471 | 4 (quick finishers keep the streak: length matters here) |
| 13 | launch pads, the void | over the side (bug 2 first); onto a pad: thrown on to where you will be | 47:586 | 9, 2 |
| 14 | flood | a splash, and a storm through the pool; held under | 47:739 | 4 (7 of the ten) |
| 15 | quake, the Wyrm | thrown on a red line: the fissure takes it; the neck, the jaws | 33:1412 | 1, 7 |
| 16 and on | pairs, triples; composed Humanoid bosses | every pair above at once; every boss can be ridden and brought down | 35:171 | 5 (its parts vary by body), 1 |

---

## 14. The order to build in

1. **The ground** (S): bugs 1, 2, 3; `heldBy`; one landing for flying bodies. Tried here already, line by line.
2. **Opening 11** (S), with 12's totter if there is time: everything after looks better for it.
3. **2 and 3** (M, M): the throw and what it hits. The whole game changes with these two.
4. **4 and 8** (M, M): the registry, and lying down (boot on the chest is a finisher).
5. **9, 6** (M, M).
6. **1, then 5** (L, L): the ride needs the ground, the Brute is its rehearsal.
7. **10, 7, 14, 13** as the depths want them.

Each stands alone: any prefix of this list is a finished game.

---

## 15. Hooks

| Name | Where | Use |
|---|---|---|
| `exeKind`, `exeTarget`, `exeStart`, `EXE_strike`, `EXE_fell` | 23:20, 27, 58, 78, 86 | who can be had, which one, the paired action, the blow, the kill |
| beats named `strike` and `recover` | 23:71-72 | all that `exeStart` asks of a paired entry |
| BUS `execute` `{ h, m, kind }` | 23:92 | powers, tips, the shared world (98:665) listen; add the finisher's id |
| `m.reelT`, `m.exeBy` | 23:53, 60 | open to be taken; being taken |
| `m.rigState` / `m.blobState` / `m.bp` / `m.hz, bstJaw, bstSway, bstWrithe` | 30:356, 357; 33:276, 784 | any pose on any body, merged last |
| `m.leaping` | 30:315 | nobody sets it: off the floor without falling |
| `m.canFly = true` for a while | 30:315, 337; 36:716 | what the Brute's slam (31:405) and bosses' leaps do; it also makes it a flyer to the executions, the pits and the wind |
| `m.sp = { kind, update }` | 31:391-477 | a monster's special: the place for a grab, a throw |
| `m.arch.react(m, hit)`, `m.onBeforeHit` | 30:136, 31:45 | how it answers a blow; how a guard eats one |
| `m.hear(k, noise)`, `makeNoise` | 32:38, 23:41 | a noise in the world, and a mind of its own for it |
| `m.drawExtra(g, ox, oy, view)` | 30:414 (the hero's: 20:437) | draw over or cut into the body: hidden under a lip |
| `m.falling`, `MKA_fall` | 46:179-184 | the chasm's staged fall |
| `h.act` with `rig, z, face, collide, noDown, cancel, interrupt, moveK, end()` | 20:55, 124, 135, 271, 300, 318-329 | anything that carries or holds the hero |
| `MOV_lift`, `MOV_aim`, `MOV_landAt`, `MOV_fly` | 24:455, 502, 512, 519 | a carry and an aimed throw, whole |
| `MOV_lip`, `MOV_ashore`, `MOV_hang`, `MOV_hideUnder` | 24:749, 730, 771, 832 | hanging from and climbing over a lip |
| `MOV_stick(h)`, `heroInput(h)`, `heroKeys(h)`, `heroPrompt(h, text, verb, fn)` | 24:724, 19:48, 19:51, 23:108 | his push, his keys, his prompt, for any of four heroes |
| a held press | 86:28-35 (`PTY_raiseStart`) | the model for "hold interact" |
| `SKM_bowl`, `MKA_slam`, `MKB_crash` | 26:491, 46:862, 47:671 | the three landings a body has today: make them one |
| `hitThing(t, hit)`, `eachThing` | 10:44, 40 | what a body strikes in the level |
| `b.pat = { update(dt) -> keep, rig }` | 35:51 | a boss's state of any kind: ridden, kneeling, flat |
| `AI.target(m)`, `AI.strike(test, fn, done)`, `AI.takeTurn(m)` | 30:169, 185, 187 | whom it acts on; whom it hits; whose turn it is |
| `h.drawBias` | 20:438 | draw him before or behind a big body |
| `def(kind, id, spec)`, `REG` | 00:105-112 | a new kind of content is one word in `REG` |
| `knob(...)` | 01-tune.js, as 01:70-72 | every new number |

---

## 16. Constraints and traps

- **Balance is the players'** (CLAUDE.md): no number that exists is changed; a new verb brings its own knobs with a line in 01-tune.js.
- **Every word is a line** (`TX`, the part's `.lines.json`); no translation work. **Only the public API**, time from `dt`, play's dice from `rnd` (or `Math.random`, cosmetic apart). Built files are never committed. What draws is looked at.
- **The autopilot takes every execution** (23:105, 98:732) and drives every balance run, soak, clip and moment. A longer execution, another landing place, a throw it may choose, all shift them (91-reel.js, 91-attract.js; tools/ed-reel-test.mjs, ed-attract-test.mjs). Give it the old answer unless `h.bot.show` (as `botKeg` 93-autopilot.js:245).
- **tools/ed-moves-test.mjs, part 1**: with `MOV.off` and without, every step's `Math.random` calls and every body's place must agree until `MOV.applied` turns true. A verb gated by `MOV.off` sets `MOV.applied = true` when it acts, and draws no dice before.
- **tools/ed-party-sim.mjs**: a census of every literal `ED.hero` and `game.input` (use `AI.target`, `heroOf`, `heroInput`, `standing()`); a monster's blow strikes every hero in reach; each hero his own `h.exeCur` (it sets `m.reelT` by hand: :495-499); `execute`'s slow motion is quiet in a party (:405-406; a new one goes in `PTY_quiet`, 19:135).
- **Online** (98-net.js): the host decides; a client plays only its own hero ahead. What a hero does is told as a number, an aim and a few plain values (`netDid`, 98:173); a monster's pose travels only as numbers, words and yes/no (98:347), a body of its own by the archetype's `net` (98:324-331); a new level thing needs an entry in `NET_THING`, an effect its maker in `NET_MAKERS`:
  `node tools/hub-sim.mjs --page examples/emberdeep.html --census` fails until it has.
- **The body contract**: a new pose word of the hero's needs a row in `CHAR_STATES` (18:126) and an answer in Codex and Dan (tools/ed-character-test.mjs). `hold`, `toss`, `down`, `hang`, `flail`, `sit`, `doze`, `teeter`, `pant` have all three.
- **`rigState` merges last** (30:356), over `attack` and `hurt` too: whoever sets it must put it back to null, or the body is stuck in it (`exeStart` does in `end()`, 23:75).
- **A figure that only stands is posed every other step** (30:353), unless `m.atk`, `m.sp`, `m.air`, a boss or `stunT > 0`: a held body whose limbs must sit exactly in his hands needs one of these, or it lags a step.
- **A boss's `arch` is wrapped twice** (35:24, 36:879): read it from `m.arch`, never keep it.
- **A body without `AI.move` never slows** (30:209).
- **Hit stop runs on the slowed clock** (23:81): keep freezes short inside a slow motion.
- **The hero's place in an action is not checked for walls with `collide: false`** (20:329): whoever puts him down finds open floor (`botWalkable`, `MOV_ashore`).
- The page's own rule for a chained kill: the Executioner's power (41:413) kills outright under 15% on any hit, so its wearer hardly ever sees an execution.

---

## 17. Not checked

- 33-beasts.js:373-425 (repainting the webs) and 36-bosses.js:1328-1396 (where magma is laid, its ambience) I did not read; DESIGN.md only in ranges.
- The mock-ups are staged scenes: the hero untouchable, the foe held by hand each step. They show that the bodies and the words can, not that the play is good. Filmed in the isometric view on one map each, at one facing; the seat only with the Wanderer; Codex and Dan in the wall slam and clinging to the King. Not the top-down view, a phone, a split screen.
- Nothing tried online, in a party or in versus.
- The four mends were tried on a copy of the built page (minified), a minute of autopilot at five depths, no error; no test suite of the repository was run, on them or on anything.
- The rates are the autopilot's, one run of 90 seconds a depth (one seed): the order of size, not a statistic. How often a person executes is unknown.
- What a lifted, thrown or lying crowd costs a frame was not measured.
- Whether holding `E` and pushing the stick is comfortable on a phone was not tried.

---

## 18. Evidence

All under `foes/` (it may be cleared: copy what is wanted).

**Pictures** (filmstrips, left to right, top to bottom)

| File | Shows |
|---|---|
| `exe-execution.png`, `exe-takedown.png` | the two executions as they are, in the gallery's reel |
| `mock-entry.png`, `mock-entry-codex.png`, `mock-entry-dan.png` | the wall slam as one `E.ACTIONS` entry, with the three heroes |
| `mock-wall.png` | the first sketch of it, with a blow after |
| `mock-carry.png` | a husk lifted overhead, carried, hurled into a wall |
| `mock-pit.png` | a skeleton booted over the edge, hanging by its fingers, falling |
| `mock-climb.png` | three of them climbing out of the chasm |
| `mock-flat.png` | a husk and a knight knocked flat and getting up; two ways to reel |
| `mock-words.png` | foes on fire, slipping, stumbling, tottering, sitting, dozing, eating, taking cover |
| `mock-grab.png` | the Brute's hug and slam |
| `mock-brute.png` | riding the Brute through its own pack |
| `mock-ride-king.png`, `mock-ride-wyrm.png`, `mock-ride-brood.png` | riding the three set bosses |
| `mock-cling-wanderer.png`, `mock-cling-codex.png`, `mock-cling-dan.png` | each hero holding on to the King's back by his hands |
| `mock-topple.png` | the Cinder King on his knees, then on his back, the hero on his chest |
| `mock-jaws.png` | the hero in the Wyrm's jaws |

**Scripts**: `table.mjs` (sizes), `pools.mjs` (who turns up where), `exerate.mjs` (executions a minute), `physics.mjs` (shoves, launches), `boss.mjs`, `windows.mjs`, `live.mjs` (bosses), `hold.mjs` (what keeps a body in his hands), `exepos.mjs` (off its mark), `bodies3.mjs` (words on the three heroes),
`thrown.mjs`, `thrown2.mjs`, `air48.mjs` (bodies thrown at things), `pit13b.mjs` (the void), `second.mjs` (a second finisher through `exeStart`), `patch.mjs` with `patched.mjs` and `soak.mjs` (the mends on a copy). `film.mjs <stage.js> <out.png> [hash] [frames] [every] [crop] [cols] [scale] [wait] [wait after] [query]` films any `stage-*.js`.
