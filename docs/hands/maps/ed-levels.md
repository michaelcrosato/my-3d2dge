# Emberdeep: levels, mechanics, layouts, themes, scenes, and what moves could do there

Read on main at 2721bfae (v0.185.0). Every line number is of a file in `src/emberdeep/` unless
it says `engine` (`engine/my-3d2dge.js`) or `tools/`. "Measured" and "seen" mean I ran it: on the built page, with no browser
(`tools/page.mjs`) or in Chromium (`tools/ed-play.mjs`), changing the running page only. My scripts and pictures are in
`ed-levels/` (section 16). Nothing in the repository was changed.

## 0. The short answer

1. A level is flat, full of fights, and almost empty of anything else to do. It has no door, key, lever, secret, breakable or
   rest, and a chest only where a boss dies. About 23 props a level look like they hold something and none can be touched
   (section 10).
2. New things to do need no new "mechanic". Ropes and zip lines came in without one: placed by a part of their own, from a
   random stream of their own, where an existing mechanic makes sense of them (24-moves.js:899-906). That keeps every existing
   level as it is. It is the pattern to copy.
3. Hand-made rooms work today. I stamped a 10 x 7 vault, written as rows of letters, into the solid rock beside a room after
   the level was built, in five themes: floors, walls, cutaway, minimap and lights all came out native (section 5).
4. Changing the floor in play is cheap now: 7 to 16 ms in one frame, not the "visible hitch" the comments warn of. One trap:
   the themes' caches must be dropped, or a fallen bridge leaves a ghost of its planks (section 11).
5. Walkable height is the expensive one. The engine has it; at least 67 lines of the game's own code set or compare a z with 0. A cheap way
   exists: keep the rules flat and raise the picture. I proved it in the page with one hook and it reads well (section 9).
6. The mechanic that gains most from a move is **the dark** (depth 11): carry the light. After it the ice (slide), the chasm
   (bridges that fall, foes that hang on) and the flood (a sluice wheel to wind).

## 1. How a level is made, and from which random streams

`levelScene.enter` (90-scenes.js:499-524), in this order:

| step | where | random stream |
|---|---|---|
| `recipe(depth, visit)`: theme, layout, mechanics, boss, name, seed | 50-levels-core.js:32-54 | `RNG('emberdeep:' + ED.seedTag + depth + ':' + visit)` (50:33); its first draw is `seed` (50:36) |
| the composed mix, past depth 15 | 50:87-108 `comboAt` | `RNG('emberdeep:combos:' + k)` (50:97): the same for every player |
| `buildLevel(rec)`: `layout.gen(R)` | 50:354-356 | **R** = `RNG(rec.seed)` (50:355), one stream for all that follows |
| pillars and low walls off the two rune circles; map, `blocked`, cutaway, flow field | 50:365-375 | none |
| braziers | 50:379-392 | R |
| `theme.decorate(L0, R)` | 50:393 | R |
| each mechanic's `place(L0, R)`, in the order of `rec.mechs` | 50:395 | R |
| props, torches and decorations left in water, lava, void or wall go (`sunk`) | 50:399-402 | none |
| `L0.packs`: every room but `rooms[0]`; champions; the rare at the exit | 50:404-411 | R |
| `enterWorld`, `populate` (the packs spawned, the boss) | 90:135, 50:449 | `RNG(rec.seed + 99)` (50:450) |
| each mechanic's `start(L0)` | 90:514 | its own affair |
| the hero placed, `dropIn`, the card, music, save | 90:515-522 | |
| `BUS.emit('levelStart')` | 90:523 | the listeners' own streams, below |
| first step: ropes and lines, `MOV_place` | 24-moves.js:899, 24:902 | `RNG('emberdeep:moves:' + seed)` |

`levelStart` listeners run in file order: 24:1241, **the wardens** 32:151 (stream `seed + 313`, 32:154), 36:908, **the test mixes** 46:240
(`seed + 101 * k`, 46:248) and 47:990 (`seed + 4242`, 47:994), **the scenes** 53:178 (`Math.imul(seed, 2654435761) ^ 0x5ce4e5`, 53:166), then 60, 70, 93, 94, 98.

What follows from the table:

- An extra draw inside a mechanic's `place`, a theme's `decorate` or a layout's `gen` moves everything drawn after it, the packs
  included. New content takes **its own stream** from `L0.rec.seed`.
- Back through a town portal the level is resumed: each mechanic's `start` runs again, `levelStart` does not (90:503-510). What is
  placed on `levelStart` stays on `L0`; what listens with scope `'level'` was cleared (90:501) and must be put back in `start`, or
  listen globally and ask whether the level has it.
- Online, each copy enters the same scene with the host's depth (98-net.js:609), so `levelStart` runs on every copy and content
  drawn from the seed is alike everywhere.

## 2. A mechanic, from start to end

The manual is 45-mechanics-core.js:1-20; the reference is the kegs (45:37-49, 45:51-75).

**Registration.** `def('mechanics', id, { ... })`. Read by code: `name title adj noun color icon tip brief lure act move zone depth place
start update draw bossOnly`. `weight` and `themes` are in the manual and on every mechanic, and **nothing reads them** (searched: `.themes`
is read of archetypes only, 50:61). `depth` is read only for a mechanic that is not in the plan, to order it by age (50:90).

**Words.** Each is a line `mech.<id>.<field>` in the `.lines.json` beside the part that registers it, with a note for the
translator; other words get ids of their own (`mech.chasm.leap`). `node tools/ed-words.mjs --ids` fails on a literal, an unused line
or a missing one. `brief` is about 40 characters. `lure`, `act`, `move`, `zone` are sentence pieces: `lvlSynergy` builds the card's
"Together:" line from them (50:149-164), and `LVL_SYNERGY` (50:132) holds the nine hand-written pairs. A planned boss depth can have
`depth.lair.<mech>_<boss>` (50:123).

**Icon.** `icon(g, x, y, s)`, drawn in a 16 x 16 square times s, with `px`. It shows on the HUD (60-ui-core.js:595), on a buff
(60:362, by `UI_BUFF_MECH` 60:341) and on the card (60:745).

**Card.** `levelCardInfo` (50:168) to `showCard` (60:1000): 6 s the first time, else 4 (90:517-519). `h.seenMech` remembers.

**Minimap.** A thing's `mapColor`: a dot once its cell has been seen (60:955). A hidden thing with `mark: true` puts a dot and stays out of the
others' placement checks (the rope's lips, 24:937; the wind's marks, 46:552).

**Things.** `addThing(L0, { kind, x, y, r, solid, hittable, mapColor, onHit(hit), update(dt, L), draw(r) })` (45:21). Every attack of the hero's
side strikes hittable things (10-combat.js:40-44), so a thing you hit needs no input code. `keep: true` holds a dead one in the list
(45:22). Solid ones push units out as circles, whatever their height (20-hero.js:365).

**Sound.** `sfx('name', { vol, pitch })` or a recipe inline (`sfx([{ wave, freq, to, dur, vol }])`, as 46:189); `A.define(name, [...])` for one of
its own (33-beasts.js:70).

**Light.** `L.add(x, y, z, radius, strength, { color })` in `draw`, every frame. `L.heat` shimmers, `L.caster` casts. `{ emissive }` on a decal
or a queued drawing keeps it bright.

**Prompts.** `heroPrompt(h, '{key:interact} ' + TX(...), TX(verb), fn)` each step he is near (19-heroes.js:155; how the ropes do it, 24:1188-1213). It
gives the touch button its word too. An item to pick up goes first (`pickupPrompt`, 90:90).

**A move.** `startAction(h, { name, cancel, moveK, face, rig, update(dt), end() })` (20-hero.js:55). `rig` goes straight into the body's state (20:338).
For an action that owns his place: `collide: false`, `z`, `noDown`, `noShadow`, `quiet`, `interrupt: false`, and an `end()` that puts him on firm
floor however it is cut short (24:771-815 is the model).

**Filing it.** Online: every new thing kind in `NET_THING` and every mechanic in `NET_MECH`, `{}` where it needs nothing (98-net.js:441, 98-net.js:477); effects by a
maker in `NET_MAKERS` (98-net.js:78) or a reason in `NET_ALONE` (98-net.js:1053). `tools/hub-page.mjs` fails on anything unfiled. The autopilot: a bad floor in
`BOT_BAD_FLOOR` (93-autopilot.js:21). Settings > Tools lists every mechanic by itself (62-developer.js:707).

**Tests that will run it unasked.** `tools/ed-party-sim.mjs` part 6 plays every id in `REG.mechanics` at depth 2 with a party of bots (`tools/ed-party-sim.mjs` from line 578), in the crypt's halls:
a mechanic must be placeable there. Its census fails on a new literal `ED.hero` or `game.input`.

A skeleton in the house style:

```js
/* ---------- WINCHES: what it is, the rule and the exploit, in three lines ---------- */
def('mechanics', 'winch', { name: TX('mech.winch.name'), title: TX('mech.winch.title'), adj: TX('mech.winch.adj'), color: '#c8a070', depth: 16,
  tip: TX('mech.winch.tip'), brief: TX('mech.winch.brief'), lure: TX('mech.winch.lure'), act: TX('mech.winch.act'),
  icon(g, x, y, s) { /* 16 x 16 */ },
  place(L0, R) {   // R is the level's own stream: fine here, the mechanic is part of the recipe
    for (let i = 0; i < n; i++) { const p = MKB_spot(L0, R, { edge: 1, gap: 28 }); if (p) addThing(L0, WNC_winch(p[0], p[1], R)); } },
  start(L0) { L0.WNC = L0.things.filter(t => t.kind === 'WNC_winch'); BUS.on('kill', e => { ... }, 'level'); },   // runs again after a portal
  update(L0, dt) { for (const h of ED.heroes) if (heroFree(h)) ... heroPrompt(h, ...); },   // never ED.hero: serve every hero
  draw(L0, r) { for (const h of viewHeroes(r)) ... } });   // a split screen draws once a view
```

`MKB_spot` (47-mechanics-b.js:24), `MKB_reach` (47:47) and `MKB_bfs` (47:40) are top-level and free to use. The matching helpers of 46 (`MKA_free`, `MKA_room`,
`MKA_reach`, `MKA_carve`, `MKA_leaps`) are inside a block and are not.

## 3. The fifteen mechanics: what he does, and the move that is missing

| depth | mechanic, where | what he does with it now | moves it has | what it lacks |
|---|---|---|---|---|
| 1 | powder 45:37 | strikes kegs; lifts, carries, throws them (24:455) | hold, toss | rolling one, kicking one on |
| 2 | wards 46:264 | stands in a circle | none | anything to *do* in it |
| 3 | chasm 46:465 | knocks foes in; rolls over 1-2 cells; swings a rope; hangs at a lip | rope, hang, climb, teeter, balance | bridges that fall; foes that hang on |
| 4 | gale 46:555 | is pushed; knocks foes down a lane | none | riding the wind |
| 5 | magma 36:1385 | baits vents; strikes one to set it off early | none | |
| 6 | ice 46:699 | knocks foes: they slide, slam, bowl each other over; strikes rime | none: on ice he runs in place | sliding himself |
| 7 | brood 46:899 | strikes nests | none | tearing one open by hand |
| 8 | pylons 46:1073 | strikes pylons to charge them | none | the carts and rails beside them |
| 9 | timewell 47:73 | fights inside domes | none | |
| 10 | webs 33:1375 | burns silk, breaks cocoons | none | cutting himself or a friend free |
| 11 | dark 47:219 | strikes lanterns, fights by them | none | **taking the light with him** |
| 12 | bloodrush 47:399 | keeps a kill chain; touches altars | none | |
| 13 | launch 47:558 | stands on pads, is thrown, slams down; rides a zip line | spin, plunge, landing roll, line | choosing where he comes down |
| 14 | flood 47:739 | shocks and scalds foes in water; swims canals | swim | a hand on the tide |
| 15 | quake 33:1434 | leads foes onto the red lines | none | |

Numbers a builder needs:

- **Ice.** Standing on it sets `traction` to .12 (50:307), but not above z 2 (50:304), and a roll runs at z 2.1 and more (20:314). So a roll over ice is a
  normal roll, and he skates after it in a running pose. Foes get `_mkaSlide` 1.6 from a blow (46:740), keep skating over 70 a second (46:752), bowl others
  over above 110 (46:757), and slam into walls over 95 (`MKA_slam` 46:862).
- **Dark.** A foe at light .5 or more is Exposed and takes 1.2 times; under .3 it takes half (47:218, 47:267-270). `MKB_lightAt` (47:291) adds up **every** light of the last
  frame except the hero's own glow, marked by place and radius (47:276). So a lantern's light in his hand would expose foes by itself. A lantern lights 44 to
  140 units (47:359) and burns 32 s.
- **Launch.** The flight is `MKB_arc` (47:557): .75 to 1.7 s, 44 to 72 high; `cancel: false` (47:628); it lands on the pad's twin, always.
- **Flood.** The tide is one number, `S.phase` (`MKB_tide` 47:833), 28 s a cycle (47:738). Turning it is setting that number, and the shared world sends it already (98-net.js, `NET_MECH.flood`).
- **Chasm.** A foe over a pit is taken out of the fight at once (`MKA_fallCheck` 46:168, `MKA_fall` 46:179), falls for 1 s, and pays in full at the edge (`MKA_fallDone` 46:203).

## 4. Layouts, themes, scenes: what is there and what stands empty

- **halls** (50:184), 52 x 52: about 10 rooms, 1,050 floor cells, 7 to 11 low-wall cells, 2 to 4 pillars.
- **islands** (52-layouts.js:70), 56 x 56: 6 to 7 islands, bridges two cells wide over a tree plus one or two loops (`WLD_tree` 52:47, 52:87).
  **Seven islets a level are unreachable on purpose** ("scenery", 52:88-94).
- **caves** (52:124): about 10 chambers. **Five dead-end pockets "(loot, ambushes, somewhere to catch your breath)"** (52:149-155) are never put in `rooms`, so
  nothing is ever placed in them.
- **arena** (52:192, `bossOnly`): `rooms[0]` is the arena, two side rooms `kind: 'vault'` (52:203) with packs in them and no treasure, the antechamber in `rooms.extra`.
- **ring** (52:220), 58 x 58: a gallery round a well of void; half the time a bridge crosses "a tiny platform in the middle" (52:239-244), always empty.

A layout returns `{ w, h, cells, tags, rooms, start, exit, exitRoom }`. `rooms[0]` is where he lands (no packs), but in the arena. Cells: 0 floor, 1 rock, 2 pillar, 3 low wall,
4 and up "theme extras" (50:4), which no theme defines.

Measured on 20 visits: the shortest way to the waystone is 65 cells (halls), 69 (caves), 51 (islands), 28 (arena). About half the rooms are off it (4.8 of 10.4 in
halls, 5.6 of 10.5 in caves, 2.8 of 6.5 on islands), and there is no reason to go but more foes. **That is where treasure and set pieces belong.**

**Themes** (51-themes.js; crypt is 50:226): `ruins` 1165, `forge` 1200, `frost` 1231, `fungal` 1258, `mine` 1287, `clockwork` 1314, `abyss` 1340, `ossuary` 1369, `sky` 1397,
`aqueduct` 1431, `cavern` 1458. Each has a palette, wall faces, a floor painter, `decorate`, `ambience`, light and song. Living decorations (`WLD_DECO` 51:506) that ask to be used: hanging **chains**, some with a cage
(51:594), **carts** on rails (51:714; `WLD_rails` 51:1074), turning **cogs** and **gears** (51:760, 51:743), **coffins** (51:799), **waterfalls** (51:825).

**Scenes** (53-scenes.js): set dressing on `levelStart`, "nothing here is solid or hittable" (53:9). All twelve themes can have the "treasure nook" of closed
trunks (`SC.hoard` 53:49); a camp with a fire and a bedroll is in ruins, fungal and mine (`SC.camp` 53:50), and the cavern has one with a tent (53:116).

## 5. A room built by hand: where, from which stream, proved

**Proof.** `ed-levels/stamp.js`, run in the page at depths 1, 4, 6, 8 and 11. It writes a room as rows of letters, finds solid rock beside a room with one cell of rock all round, cuts a
one-cell doorway, sets the cells with `map.set`, adds four braziers and a chest. Seen (`shots/room.png`, `room6.png`, `room8.png`, `room11.png`): walls get their theme's faces, near walls
are cut down (`deepCutaway` reads cells live, 50:416), the floor and the minimap follow, and the boss's chest lands in it and offers itself (I did not strike it). No error, no warning. In the dark (depth 11) lit braziers break
the mechanic's premise: use its lanterns there.

**Room to spare** (measured, 24 levels of each layout; the room, a margin of rock and a doorway):

| size | halls | caves | arena | ring |
|---|---|---|---|---|
| 5 x 5 | 24 of 24 | 24 | 24 | 24 |
| 7 x 6 | 24 (6.8 places a level) | 24 (9.7) | 24 (10.4) | 24 (17) |
| 9 x 8 | 15 (1.7) | 24 | 24 | 24 |
| 12 x 9 | 7 | 16 | 10 | 24 |

Islands have no rock. There it is the islets: 7.1 a level, 6 cells in the middle case (13 at most), 75 units of void to the nearest rim in the middle case; 4.5 a level have 4 cells or
more within 100, a rope's reach (measured on 40 levels).

**Where it goes.** A new part between 47 and 53, such as `48-rooms.js`, on `levelStart`:

```js
BUS.on('levelStart', ({ L: L0 }) => {
  if (!L0 || L0.kind !== 'level' || L0.RMS || HUB.active || ED.staged) return;   // (rounds, clips and moments as they are, to begin with)
  const R = RNG('emberdeep:rooms:' + L0.rec.seed); L0.RMS = [];
  // find a place; map.set / map.setFloor the cells; L0.map.floors = {} once at the end (it is before the first frame);
  // (L0.rooms.extra || (L0.rooms.extra = [])).push({ x, y, w, h, cx, cy, kind: 'made' });   // not L0.rooms
  // addThing(...) what stands in it; L0.RMS.push(...)
});
```

- **After 46 and 47**, so test mixes are in; **before 53**, so the scenes keep clear of what stands there and may dress it.
- **`rooms.extra`, not `rooms`**: `WLD_spaces` puts extras last (51:404), so the scenes of the other rooms stay as they are; and nobody's `R.pick(L0.rooms)` changes.
- **Never touch `L0.packs`**, and only add props at the end: `tools/ed-scenes-test.mjs` rebuilds the level from its seed and compares both. A room's guards come from `spawnPack(x, y, { rng: R, n, pool, instant: true })` (30-monsters-core.js:485).
- The flow field follows by itself: `map.set` raises `map.version`. The `L0.flow.tx = -1` seen in 46 and 47 does nothing any more (`FlowField.update` compares its key and the version: engine:9827).
- Ropes are placed on the first step, after this: a carved room's rim may get one.
- **Nothing he needs goes behind anything he may fail to open.** Check with `MKB_reach` before and after.
- Clips and moments are pinned to visits and to exact places (91-reel.js; TUNING.md, Clips and Moments). Skip staged scenes, as the test mixes do (46:244), or measure all of them again.

**What can be a room.** A grammar of about ten hand-written plans, each a few rows, with letters for pillar, low wall, chest, lantern, foe, lever, gate, pit, water. Turning and mirroring a
plan gives eight. The planned descent can be sure of one a depth; composed depths one or two.

## 6. A new layout

Forty to sixty lines: `def('layouts', id, { name /* not words */, gen(R, o) {...} })`. `WLD_rect`, `WLD_blob`, `WLD_tree`, `WLD_bfs`, `WLD_farthest` (52:16-66) do most of the work. The exit must be
reachable on foot without a move (bots, and players who never learn the rope). It must hold for every theme and every mechanic at once (DESIGN.md, the planned descent). It is
used by every composed depth from then on (next section), unless it says `bossOnly: true`, which keeps it out of the draw (50:47) for a planned depth or a part to ask for by name.

## 7. What one more mechanic or layout does to everything else

Measured over depths 16 to 60:

| added | what changed |
|---|---|
| one more mechanic | **0 of 45 composed depths keep their mix or their name**; theme, layout, seed and boss stay (45 of 45) |
| the same with `bossOnly: true` | nothing: 45 of 45 the same (and it is never dealt) |
| one more layout | 28 of 45 keep their layout; all else stays |

Why: `comboAt` shuffles every pair of all ids (50:87-104), and the layout is `R.pick` over the list (50:47).

- **The planned descent** is `PLAN` (50:11-28). A 16th row makes `PLANNED` 16: composed depths then start at 17, every mix after moves, and each theme's hue turns by another amount (`depth - PLANNED`, 50:48). DESIGN.md's table,
  `ed-scenes-test` (depths 1 to 15) and `hub-page`'s census (1 to 15) name the number.
- **Seeds and rounds.** Players keep `visits` a depth and best times, not seeds, so nothing saved breaks. In a 52in1 round every copy must run the same build anyway.
- **So:** hang new things to do on existing mechanics and themes (as ropes on `chasm`, lines on `launch`), and register a new mechanic only for something worth a depth of its own, once, several together.

## 8. A level's life: what is animated, and what is not

- **Each step** (`worldStep`, 90:55-79): floor effects, heroes, foes, corpses, effects, things, drops, allies, each mechanic's `update`, ambience, `BUS 'step'`, reveal, flow. **Each frame** (`worldDraw`, 90:100-125): sky, `drawBack`, floor, `drawUnder`, walls, torches,
  props, things, exit, portal, drops, corpses, foes, heroes, effects, each mechanic's `draw`, `BUS 'draw'`, HUD.
- **He arrives** always the same way: `dropIn(h, 150)` (90:143): falls in the air pose, shouting, lands, dust, a ring, a shake; .35 s crouched. The Wanderer plays a captured three-point landing (96-hero-clips.js:39, 96-hero-clips.js:91), Codex glides down folded (21-codex.js:1271), Dan drops
  curled and roars (22-char-dan.js:684). In a 52in1 round he just stands there (90:516).
- **He leaves**: .7 s on the waystone within 12 of it (90:540-543); then the action `ascend` (90:545), which is the pose `cheer` with glints for .8 s, and the screen fades. The line on screen says "descending" (90:542). **Nothing shows him go down.** The same cheer is in 91-attract.js:159 and at a
  round's win (98-hub.js:609).
- **The waystone** rises out of the floor in 1.4 s when the boss falls (50:485).
- **Home and back**: `openTownPortal` (90:31), a cast; back, he stands by the portal's place (90:506). No motion of stepping through.
- **A boss** wakes as a hero comes within 130 (90:536) and leaves a chest that falls from above and opens to a blow (36-bosses.js:807-834).

## 9. Height: can he walk on a raised floor, stairs, a ramp, a wall's top?

**Not today, by choice.** DESIGN.md:1190 leaves out "heights and roofs (its levels are flat: a hack-and-slash's floor)". Walls are barriers and nothing else.

**The engine side is ready** (measured, `raised.js`: a place 24 high with a ramp two cells long). `FlowField` finds the way up the ramp from both sides and down again; `groundAt` gives the height under a body; `map.sight` sees down
from the top. A body whose z follows `groundAt` walks up and over. A body whose z is kept at 0 is stopped part of the way up the ramp.

**What in the game assumes a flat floor:**

| system | line | what it assumes |
|---|---|---|
| the hero | 20-hero.js:318 | `h.z = act && act.z !== undefined ? act.z : 0;` every step. The roll starts from 0 (20:314), a death falls to 0 (20:259) |
| foes | 30-monsters-core.js:315-322 | whatever is in the air lands at 0; corpses the same (30:373) |
| things in the way | 20:365 | a solid thing pushes at every height |
| hits | 10-combat.js:28-34, 10:158, 10:165 | circles and cones on the plan, no z: a sword on the floor hits a man on a wall |
| shots | 10:219 | `if (map && map.heightAt(nx, ny) > p.z)`: a bolt at z 10 stops at any rim (and at a 12-high low wall). The hit test has only an upper bound (10:228) |
| beams, waves | 10:424, 10:456 | the wave stops at anything solid |
| "open floor" | engine:8670 | `walkable()` is `cell === 0 && !blocked`: a top is **not** walkable. Packs (30:488), `randomFloor` (50:427), `MKB_spot`, `MKA_open`, the bots (93:22), the scenes (53:126), kegs (45:52) all ask it |
| sight | engine:8800 | `los` stops at anything solid: 30:192, 30:200, 31:35 (six callers), 32:145, 33:568, 33:990, 27:388, 24:290, 98-net.js:242 |
| shadows and marks | 30:409 | foes' at 0; telegraphs and scorches at 0. The hero's already asks `groundAt` (20:432) |
| the mouse | 20:217, engine:4031 | `mouseGround()` is the floor at 0: on a terrace the aim is off |
| light | engine, `lights.render` | measured on the plane at 0 |
| loot | 40-loot-core.js:593-594 | stops at walls, rests at 0 |

**Three ways, and what one raised place costs:**

- **A. Real height**: L to XL. Every row above, then bots, online and tests. Not worth it for this game.
- **B. Raise the picture, keep the rules flat**: M to L. The cells stay floor (`0`), so paths, hits, sight, loot, bots and online need nothing. A level says `lift(x, y)`, and the renderer adds it to every point it projects.
  **Proved** in the page (`lift.js`; `shots/lift1.png` to `lift3.png`): a terrace 16 high with three cells of stairs. Bodies, shadows, braziers, damage numbers and attack marks all stood on it and it reads as a real terrace; a ring across the rim breaks down the side, which looks right.
  It took replacing `r.w`, and keeping baked walls out of it. A game may use only the public API, so it needs one public hook in the engine. Still to do: the mouse's ground point, the lights (shifted by the same amount), and
  the rim: with nothing there he drops 16 in one step. Close it with a row of low wall, or make it the hop down.
- **C. A perch**: S to M. An action that owns his place, like the rope: `{ collide: false, z: 12 }` on a low wall, a statue's foot, a coffin. **Proved** (`raise.js`, `shots/raise1.png`): he stands on it, foes gather at the foot. By the code hits are on the plan, so they still reach him (in my
  short run nobody had struck yet): an advantage for a moment, not a hiding place.

Take C with the vault (section 12, 11), B for one showpiece room if the look is wanted, never A.

## 10. Everything he can do in a level besides fighting

| what | how | where |
|---|---|---|
| gold, potions, items | walk over; interact for what the filter hides or he dropped | 90:90, 40-loot-core.js |
| kegs | strike; lift, carry, throw | 45:60, 24:455 |
| gaps of one or two cells | roll | 46:453, 20:314 |
| a rope over 44 to 100 | interact | 24:1006 |
| a zip line, 120 to 260 | interact | 24:1045 |
| a lip | caught by itself; push or roll to climb, push away to let go | 24:771 |
| deep water | walk in and swim | 24:636 |
| rune circles, time wells, the wind | stand in them | 46:264, 47:73, 46:555 |
| launch pads | stand on one | 47:558 |
| rime, nests, pylons, lanterns, vents, cocoons, eggs | strike | 46:827, 46:961, 46:1128, 47:317, 36:1249, 33:1357, 33:502 |
| blood altars | touch or strike | 47:470 |
| silk | burn it | 33:452 on |
| a Warden's back, a reeling foe | interact: takedown, execution | 23-executions.js:108 |
| a boss | come near to wake it; strike its chest | 90:536, 36:826 |
| town portal; the waystone | T, walk in; stand on it | 90:31, 90:540 |
| a fallen friend | hold interact | 86-party.js |
| the flask, the map | their keys | |

**There is none of:** doors, gates, keys, levers, chests outside boss depths, anything breakable, secrets, shrines, rest, captives, traps he can set, stairs, height.

Measured on one visit of each planned depth: 23 props a level look as if they held something (59 barrels, 43 small and 21 large trunks, 39 urns, 37 open boxes, 31 crates, 28 stacks, 27 pots, 22 kegs), 7 campfires, 8 bedrolls. None does anything.

## 11. Changing the floor while it is played

Measured in Chromium on this desktop, the map's own drawing in the frame of the change (.2 ms in every other frame):

| change | ms, once |
|---|---|
| one cell to pit; one cell to wall | 11 to 12; 7 to 9 |
| twelve cells to pit | 7 to 12 |
| eight cells of a bridge, the theme's caches dropped too | 12.5 to 15.8 |
| the whole floor (`map.floors = {}`) | 39 to 65 |

The floor is baked in squares of 64 pixels (engine:8562), and `map.set`, `setFloor` and `fill` drop only those they touch (engine:8686). "A bake costs a visible hitch" (47:733) is true of `floors = {}` alone. A phone was not measured.

**The trap.** The themes keep their masks and cliffs by the identity of `map.floors` (51:66, 51:88, 51:97, 51:109), which a small change does not replace. Seen: a bridge dropped in play left a lattice of its planks in the air (`shots/fallen_false.png`). With

```js
L0._wmk = L0._wm = L0._wrc = L0._wray = null;   // the theme's masks and cliffs: made again from the floor as it is now
```

after the change it is right (`shots/fallen_true.png`). Make that one function in 51-themes.js. Two more: a new pit gets its cliffs from `MKA_pitStep` within half a second (46:148), and `L0.mkaLeaps` (the chevrons of a leap) is worked out once, in `place` (46:484), so they stay over a gap that has changed.

## 12. Openings

Size: S is one part, M adds states, online and tests, L is several parts. Score: how much better the game would be, 1 to 10. "Exists" means the engine's Humanoid shows it today; Codex and Dan have only the poses in `CHAR_STATES` (18-characters.js:126-145), so every new one needs theirs or a fallback.

### 1. Carry the light (dark, depth 11). M, 9
Interact at a lit lantern unhooks it. He walks with his own circle of light: every foe in it is Exposed. It burns down as he goes, a heavy blow knocks it from his hand, and he can throw it: it breaks into a pool of fire and light.
*The decision:* his light goes where he goes or stays where he fights; and when to spend it. Today he can only run from post to post.
- **The motion.** A lantern swinging from the left hand, held up when he stops, a one-armed overarm throw. The sword arm must stay free. **Checked:** a hand pinned to a world point (`E.contact('handL', ...)`) is exact while he runs, but a blade swing pulls it 8 to 12 units off; the blade's own path does not move at all. So do it as the
  flask is done: a layer after `rig.update` that solves the left arm in his own frame (`heroDrinkPose`, 20-hero.js:380, called at 20:351), and draw the lantern at `rig.hand('L')`. Not an action: an action would block his skills.
- **Hooks.** `MKB_lantern` 47:317, the light sum 47:291 (his carried light counts by itself; his own glow is told apart by place and radius, 47:276), the prompt 24:1188, the throw's arc `MOV_fly` 24:519, `NET_THING.MKB_lantern`.
- **Risk.** The light is read from the last drawn frame: a host that draws nothing must be looked at. The flask uses the same arm. Balance is the players'.

### 2. Bridges that fall (chasm, islands). M, 9
Some bridges are cracked. Three heavy blows, a slam or a keg cut them; or they give way behind him when a pack follows. Whoever is on it falls. He runs the last planks as they drop, or jumps, or catches the lip.
*The decision:* cut the way behind you and lose the short way back, or keep it. Leading a pack onto it is the best trap in the game.
- **The motion.** Exists: teeter, balance, hang, climb, the falling foes. New: planks tilting under his feet, a stamp to break the last rope.
- **Hooks.** Bridge cells are tagged (52:85-87); only loop bridges may go (`WLD_tree` returns them, but the layout does not keep which: find them with `MKB_reach` on a trial). `map.setFloor(cx, cy, 'pit', true)`, the caches (section 11), `MKA_fallCheck` 46:168. **Proved** in the page: it looks right and costs one frame of about 14 ms.
- **Risk.** Never cut the level in two. Recompute the leap hints. The bot must not stand on one.

### 3. Rooms made by hand, and islets worth reaching. L (a first five rooms: M), 9
A vault behind a gate with a crank; a barrow whose lid he heaves off; a ring of low walls where the doors shut and three waves come; a well with a rope down to a ledge; the caves' empty pockets and the ring's empty platform given a reason. Islets with a chest that only a rope reaches.
*The decision:* about half the rooms are off the way and hold only foes. Now there is a reason to go, and a choice (hurt, short of flasks, is it worth it?).
- **The motion.** `opCrank`, `opTurn`, `opPull`, `opShoulder`, climbing, the rope. The engine's own fixtures need an `E.Mover`, which this hero is not: draw the shape as a thing (`r.shape(id, x, y, z, { params })`) and pose him by `act.rig = E.contact(...)`. **Checked:** a hand follows a moving lever's knob with no gap.
- **Hooks.** Section 5, all of it.
- **Risk.** Never between him and the exit. Clips and moments.

### 4. Slide on the ice (ice, depth 6). S, 8
On ice the roll becomes a slide: down on one hip, blade out, keeping its speed until the ice ends. He goes through a pack like a ball through pins, and a wall stops him hard.
*The thrill:* today his foes have all the fun on the ice and he runs in place.
- **The motion.** `hipSlide` exists (checked: hips at 3.4, head at 12.8). New: the stop against a wall (`bonk` exists), a slide standing up out of a run.
- **Hooks.** The roll 20:271-283 and 20:312-314; his speed after it is already kept by traction .12 (50:307). The bowling is written for foes (46:757-762): call the same for him.
- **Risk.** He must be able to stop on the waystone. Codex and Dan need a slide of their own.

### 5. Things that open and break. M, 8
Trunks open under his hands (one knee, both hands on the lid, half a second, a noise that wakes the room; a hit stops it). Barrels, pots, urns and crates burst from blows and rolls. Now and then one bites.
*The decision:* open it with foes near, quietly or not at all. And the simple joy of rolling through crates, which the genre has always had.
- **The motion.** The Wanderer has a captured chest opening already, used only at the stash (`chest`, 96-hero-clips.js:43). New: a kick for a trunk, a flinch from a mimic.
- **Hooks.** Props to turn into things: after 53's scenes (`scn: 1` records), or better, chosen by the scenes themselves. The boss's chest has a lid that opens, light and loot (36:807-862): split it from its fall. `makeNoise` 23:41.
- **Risk.** `ed-scenes-test` holds the level's own props to a fresh build: hide a prop and put a thing in its place, never remove it. File each kind.

### 6. Foes that hang on (chasm). M, 8
A man knocked over the edge may catch the lip and hang there. Leave him and he climbs back; stamp on his fingers and he falls, for a little more. Some drag at your ankle.
*The decision:* two seconds to finish it, in the middle of a fight.
- **The motion.** `hang`, `climbUp`, `slipHand` and `opStamp` exist. New: the look down and the stamp as one blow.
- **Hooks.** Between `MKA_fallCheck` and `MKA_fall` (46:168-179), for foes with a Humanoid's rig; `MOV_lip` 24:749 finds the lip, `MOV_hideUnder` 24:832 hides what the floor covers.
- **Risk.** A foe under the edge must not block a boss's death or a level's count. Online: `netFall` (46:229).

### 7. Wind the sluice (flood, depth 14). M, 8
A wheel by each big canal. Hand over hand he winds the tide up or drains it.
*The decision:* flood the room and shock everyone in it, or drain it and walk across. Three seconds with both hands on the wheel, in a fight.
- **The motion.** `opTurn` by contacts; the store has a `valve`. New: straining when it sticks.
- **Hooks.** `S.phase` in `MKB_tide` (47:833); the hub already sends it.
- **Risk.** The tide is one for the level: with several heroes, one at a time.

### 8. Ride the cart (the mine, depth 8). M, 8
Push a cart along its rails into a pack, or jump in and ride it through, striking left and right, and leap off before it hits the end.
*The thrill:* it is a cart on rails. The rails are laid and the carts stand there (113 rail cells a level, 5 carts seen).
- **The motion.** `push` and `sit` exist. New: crouched in the cart holding its rim, the vault in, the leap out.
- **Hooks.** `WLD_rails` 51:1074 keeps the way each cell runs (`L0._wrd`); the cart is a decoration of its own stream: make it a thing. Collision as `MKA_slam` 46:862.
- **Risk.** It is a solid that moves; the ends of the rails; the camera at speed.

### 9. Dive off the arc (launch, depth 13). S, 8
Any skill pressed in the air breaks the flight: he folds and dives, blade first, where he aims.
*The decision:* today the pad decides everything after the first step. Now he picks the pack.
- **The motion.** `plunge` exists and is used at the end of the arc. New: the fold at the top.
- **Hooks.** `MKB_launchHero` 47:625; the ring that shows where a keg lands (24:1227) can show where he will.
- **Risk.** Over the void: clamp to floor with `botWalkable`. The leash of a party lets riders go (86:104).

### 10. A gate and its winch. M, 7
Drop a portcullis on a pack, or behind you. Foes go round or batter it down.
- `map.set` for the gate (paths follow), `opCrank` with both hands, `opShoulder` for holding it. Best as part of the rooms (3).

### 11. Over the low walls, and up on things. M, 7
Roll at a low wall and he vaults it. Interact by a statue's foot or a coffin: he climbs it, and from there any melee press is a plunge.
- **Checked:** `E.Action` runs on a plain body: a vault over a 12-high wall in .5 s, a climb in .9 s, a hop down in .4 s; `MOV_hang` uses it the same way (24:796).
- **But** (measured): only halls have walls worth it: 9.6 cells a level that can be vaulted straight; caves .8, islands .6, arena 4.3. It needs level design to go with it: more low walls, in the made rooms first.

### 12. Ride the gale (depth 4). M, 7
Roll downwind in a gust and he spreads his cape, is carried down the lane, and lands in a slam. The wind already carries bodies in the air, at 160 a second (46:605).
- New pose for three bodies: arms out, cape filled. The engine's side view has a glide to start from. Give him `MKA_wind` (46:529), which is inside 46's block.

### 13. Chains and cages (clockwork, ossuary, forge). M, 7
Take a hanging chain and swing round it, boots out, through everyone; or cut a cage down on a pack.
- `swing` exists; the chains hang there as decorations (51:594), some with a cage. New: the kick on the swing.

### 14. Go down, and arrive. S, 7
He leaps up and dives into the waystone, blade or arms first, and the next depth begins with that fall going on. Each theme lands him its own way: a skid on ice, out of water, on a bridge that shakes.
- Now it is a cheer and a fade (section 8). Hooks: 90:545, `dropIn` 90:143, 91-attract.js:159, 98-hub.js:609. It is what a player sees most often of all.
- **Risk.** Keep it under a second: people race.

### 15. Drive it in (wards, brood, pylons). S to M, 6
A held interact with the blade in both hands, driven down: into a rune circle (everyone in it bound, then blasted; the circle is spent), into a nest as it opens, into a pylon to earth it all at once.
- `plunge` and `kneel` exist. It gives three depths where he only stands or strikes one thing to *do*.

### 16. Sit by the fire. S, 6
At a camp he sits and mends once a level, slowly, blade across his knees; there may be something in the dark.
- `sit` exists. The camps are there in four themes, one in a few levels. A made room (3) can always have one.

### 17. New layouts. L, 7
Built for moves, one planned depth or a composed one each: **the locks** (chambers in a line, canals and sluices between), **the line** (one rail loop through every room), **the causeway** (one long bridge that falls behind him), **the keep** (a court, gates, low walls, a dais raised by way B). See sections 6 and 7 for what a new one re-deals.

### 18. A terrace with stairs. L, 6
One showpiece room, by way B of section 9. The hop down from its rim and the plunge into the crowd are the reason; the look is the prize.

## 13. Which mechanic gains most from a new move

**The dark.** Its whole rule is where the light is, and he cannot move it. One move turns a rule that is told to him into one he plays with, and most of it is there: the light sum, the Exposed state, the lantern, the keg's throw. Next the **ice** (cheapest for what it gives), then **chasm** (falling bridges and hanging foes together), then **flood**. **Wards, brood,
pylons, timewell, magma, bloodrush and quake** have no move at all; of these the wards and the pylons gain most from one (15), and the pylons' depth from the carts (8).

**In what order.** First the ice slide, the dive and the descent (all S). Then the light and the bridges. Then the rooms with chests in them, which everything after can live in. New layouts and any 16th depth last, together, since each re-deals the composed depths.

## 14. What must not break, and traps

- **Seeds.** No extra draw from R in `gen`, `decorate` or `place` of what exists. Clips and moments are pinned to a depth, a visit and a place (91-reel.js; TUNING.md); `ed-moves-test` counts ropes on depth 3's first 30 visits (21 at least) and lines on depth 13's.
- **`ed-scenes-test`**: props and packs begin with exactly those of a fresh `buildLevel(rec)`; nothing marked `scn` inside the build.
- **`?moves=off`** plays as before Part G (24:98); a new move of this kind returns early under `MOV.off` and sets `MOV.applied` when it first changes play.
- **Every hero.** `ED.heroes`, `heroPrompt(h, ...)`, `viewHeroes(r)`; no new literal `ED.hero` or `game.input` (the census in `ed-party-sim` fails). Split screens draw once a view: step nothing in `draw`.
- **Three bodies.** `checkRig` holds each to `CHAR_STATES`; an unknown state is ignored, so Codex and Dan would stand still in a move they have no pose for.
- **Online.** File things, mechanics and effects (section 2). Ghosts carry a move by a code (24:346).
- **Leaving.** `levelEnd` must end an action that holds something (24:1245). A portal keeps the level.
- **The way out.** Every carving keeps `MKB_reach`. The bots finish levels without ever using a rope or a line; keep it so.
- **Words.** Every one a line with a note. No translation work.
- **Numbers.** Balance is the players'; don't tune what exists.
- **Four views**, one from straight above, where what hangs is drawn taller (`MOV_tall` 24:822, `MOV_drawZ` 24:823).
- **`h.z`** is set every step from the action (20:318): a z set from outside is lost.

## 15. Not checked

- No play by a person: whether any opening is fun is my judgement.
- The proofs were seen in the isometric view on one desktop. Not in the other three views, not on a phone, not with GPU lighting, not in a split screen, not online.
- Way B's lights, mouse and sorting were not built; three pictures showed no wrong order.
- Online code was read only for its registries and where a level is entered. I did not trace when things are numbered against `levelStart`.
- Bosses' patterns, the monsters' own code and the town were not read. 51-themes was read for structure, dressing and caches, not for its floors.
- The count of 67 lines is a search of the gameplay parts for a z set or compared with 0; there are other flat assumptions without a 0 in them (section 9's table).
- Sizes are estimates.

## 16. My scripts and pictures

In `ed-levels/`: `b.mjs` (what planned levels hold), `c.mjs` (one more mechanic or layout), `d.mjs` (places for a room), `e.mjs` (islets), `f.mjs` (props and things), `g.mjs` (the way, low walls), `raised.js` (height in the engine), `acts.js` (vault, climb, hop, a hand on a lever), `lamp.js` (a hand and a
swing), `stamp.js` (a made room), `lift.js` and `raise.js` (height in the game), `bake.js`, `fall.js`, `fallcost.js` (the floor changed in play); `shots/` holds the pictures named above. The `.mjs` run with node; the `.js` go to `engine-headless.mjs` or to `tools/ed-play.mjs` as `evalfile:`.
