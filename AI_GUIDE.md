# my-3D2dge guide: making a good game with it

The card (`API.md`, the top of `dist/my-3d2dge.js`) says what the engine does.
This guide says how to make a game with it that looks and plays well: remaking a classic, the look, animation, filling any screen, a recipe for each genre, and what Emberdeep taught about big games.
Search it for what you need; its paths are the repository's (github.com/michaelcrosato/my-3d2dge).

## Remake workflow (port, remaster, reimagine, remix)

1. **Name the core loop.** Mega Man: run, jump, shoot, reach the boss.
   Zelda: explore rooms, fight, find keys, open doors. 1942: dodge, shoot, survive waves, beat the boss.
   Write it as one sentence at the top of the game.
2. **Pick the view and the bodies** from the card's genre table. `res: 'ps1'` with `expand: true` fills any screen.
3. **Start from the card's quick start** nearest to your game, or from a whole game to read (the card's More), never from an empty file. Ship only your own game.
4. **Rebuild the content.** Levels are text rows with a legend, enemies are small factories, items are sprites. Keep the original's layout ideas but make your own maps; for a remix, change the rules on purpose.
5. **Modernize.** Much of it is there: coyote time, jump buffering, hit-stop, shake, light, pausing, saves, touch. Choose the moves that make the hero a joy to move.
6. **Tune the feel** with the card's numbers, then look at it with the skeleton drawn (`rig.debug(r)`) and in slow motion (`game.timeScale = .25`).
7. **Verify**: play it by script in Node, and with a browser run `tools/check.mjs` and look at its screenshots.

## The look: aim for PS1 / N64 era 2D, not NES
Players judge a remake in the first screenshot.
The engine's defaults reach SNES quality by themselves; games reach the PS1/N64 bar (Symphony of the Night, Metal Slug, Legend of Mana, Klonoa) when they use every layer of the look kit.

**Why games look cheap, and the fix for each:**
- *Tiny stick characters.* Use the HD Humanoid (the default) at `size: 1.2-1.4` on a 320x240 `res`, pick a `build` (`'heroic'` for tall heroes, `'bulky'` for brawlers and bosses, `'chibi'` for Mana-style RPGs),
  and dress every character: outfit, hair, hat, armor, sleeves, cape, and a palette of 4-6 colors per character (skin, hair, cloth, pants, boot, trim).
  Give enemies different silhouettes (hunch, bulky, blobs with `ears`, `horns`, `wings`, `feet`, `tail`, `mouth: 'fangs'`).
  Use poses (`pose: 'cheer'` on victory, `'cast'` for spells, `'guard'`, `'kneel'`, `'down'` for the defeated) instead of leaving everyone in the idle stance.
- *Empty backgrounds.* Side views get an `E.Backdrop` (a preset or custom layers of mountains, castle, forest, city, clouds, fog) with parallax.
  Ground views get textured floors from `E.tex.*` with floor tags (water, lava shimmer), and walls with a material:
  `face: 'stone' | 'rock' | 'plank' | 'timber' | 'plaster' | 'hedge'` and `roof: 'tiles' | 'slab' | 'leaves' | 'grass'`.
  Never leave every wall the same brick.
- *Flat colors.* Shade everything with `E.tones(hex)`: `deep` and `sh` on the shadow side, `base`, `lt` on lit edges, a `hi` sparkle. Shadows lean cool, highlights warm; never shade by only darkening.
- *Bare rooms.* Put 3-8 props on every screen with `r.prop`: candles, chandeliers and stained-glass windows in castles; crates, barrels, signs and lamps in towns; trees, bushes, flowers, rocks and grass outdoors;
  crystals, bones, skulls, cobwebs and vines in caves; awnings, lanterns, streetlamps, hydrants, trash cans and fire drums on streets; sandbags, cactus and palms in deserts; mushrooms in forests.
  Tint props with `color` so they match the palette, and set `E.style.propSize = 1.4` when heroes are size 1.2+ so a door is taller than the hero.
- *Units that merge.* Units a genre keeps small (tactics, strategy, a crowd) must read apart where they overlap:
  draw them as rigs through `r.actor`, which outlines each (`r.outline`), or as sprites with `{ outline: true }` (a sprite has no outline by default), and give each side its own palette.
- *Empty fields.* Open ground (a track's infield, an overworld, the land round a pitch) is dressed like a room: stripes or a texture on the field, rows of trees and props past its edges, a backdrop over its horizon.
- *Weak hits.* Every hit gets hit-stop (`game.freeze(.06)`, .04 to .08 s), shake, sparks and a sound.
  Every death and explosion gets `particles.explosion(x, y, z, size)` and, for big ones, `game.flash`.
  Pickups get `particles.glints`.
- *NES typography.* Use the default 5x7 font with a drop shadow for HUD text, `E.ui.box` gradient panels and bars, and `E.font.title` with a 3-4 color gradient and extrusion for logos.
  A modern adaptation (Assassin's Creed, Breath of the Wild, Arkham) wants an HTML HUD instead: `E.Shell` (section 21d); its dialogue stays `E.Dialog` with portraits.
- *Faceless dialog.* Every talking character gets a portrait: `talk.say(lines, { name, portrait: rig })`, and `rig.drawPortrait(g, x, y, 40)` on HUDs and RPG party and status screens.
- *Muddy lighting.* Use lights for mood, not darkness: a few warm lights (`r.prop(..., { light: true })`) over an ambient of .4-.6; GPU lighting in top-down dungeons.

**Art recipes by classic** (combine with the genre recipes below):
- *Symphony of the Night:* `res: 'ps1'`, the `'castle-night'` backdrop, PlatformMap `stone` tiles with `moss` and `brick` walls, `'back'` tiles for the rear wall, candles and candelabras every few tiles, chandeliers,
  stained-glass `window` props, banners and statues.
  The hero is `build: 'heroic'`, `outfit: 'coat'`, `hair: 'long'`, `cape`, pale skin and silver hair, and the sword chops in the screen plane by itself in the side view;
  enemies are skeletons (`build: 'skeleton'`, add `outfit: 'robe'` and a staff for a lich), bats (`Blob` with `wings: true, mouth: 'fangs'`), cobwebs and vines on the walls.
- *Metal Slug:* the `'desert'` backdrop, `ground` and `metal` tiles, crates, barrels, sandbags, palms and cactus, `broken` pillars,
  `particles.explosion` everywhere (with `particles.ground` set so debris bounces on platforms), `bulky` soldiers with `weapon: 'gun'`, `point: true` while firing, and screen shake on every blast.
- *Legend of Mana / Secret of Mana:* the `topdown` view, `E.tex.grass` / `dirt` / `water` floors by floor tag (a river with `block: true` and a plank bridge),
  houses of `timber` or `plaster` walls under `tiles` roofs, `hedge` walls with `leaves` tops and `rock` cliffs with `grass` tops, trees, bushes, flowers, fences and mushrooms as props,
  `chibi` characters with `face: { eyes: 'big' }` and bright palettes, rabbites (`Blob` with `ears: 'rabbit', feet: true`), and dialog boxes with portraits.
- *Klonoa and 2.5D platformers:* PlatformMap in a view of your own, tilted a little (`new E.View('tilt', 'Tilted', 0, 25, 1.5)`: tiles show their top faces), a bright `'day'` or `'forest'` backdrop, props in front of and behind the play plane (`y` of -12 and +12),
  and a soft camera `lead`.
- *Final Fight / Streets of Rage:* a view of your own that looks along the street (`new E.View('street', 'Street', 0, 25, 1.5)`), a long street TileMap with brick and `plaster` building walls, awnings, streetlamps, hydrants, trash cans and burning fire drums along the sidewalk,
  `bulky` heroes and thugs with varied palettes, and big impacts.

## Animation: fluid, varied, readable
Broken animation ruins a good-looking game faster than flat art. The Humanoid rig animates procedurally, so use its vocabulary instead of moving joints by hand:
- **Moves, not raw specs.** `new E.Attack('overhead')`, `new E.Combo(['jab', 'cross', 'hook', 'uppercut'])`.
  Every move in `E.MOVES` winds up, strikes with a lunge, step, lean and twist, follows through, holds, and eases back to the stance.
  It never sweeps backwards through its own arc.
- **A move set per character.**
  A knight gets `overhead`, `thrust` and `spin`; a mage `cast`; a rogue `jab`, `thrust` and `backslash`; a monk `jab`, `cross`, `roundhouse` and `flyingkick`; a brute `haymaker`, `bash` and `sweep`; a beast `claw`.
  Two heroes must never share one swing.
- **Stances and poses between attacks.**
  Brawlers walk with `stance: 'guard'`, knights with `stance: 'ready'`.
  Win with `pose: 'cheer'`, cast with `'cast'`, block with `'block'` (weapons) or `'guard'` (fists), duck with `'crouch'`, taunt with `'hips'` or `'wave'`, fall with `down`, die with `'die'` (stagger, knees, topple),
  and climb ladders with `climb: true`.
  Faces act too: `expr: 'smile' | 'shout' | 'angry' | 'wince'`, and a Dialog portrait's mouth moves while its line types.
- **Heads that look** (`lookAt`, section 11b).
  Choose what is worth a look (the nearest pickup within a few steps, the speaker, the door that just opened) and drop the key the rest of the time: a head that tracks everything reads as a turret.
  `'camera'` is a look out at the player: a wink, a shrug, a hero kept waiting.
  A `lively` hero needs none of this for its own life.
- **A natural walk** (`gait`, or an `analog` Mover, which asks for it). Emberdeep's playground shows every walk, on every hero: `examples/emberdeep.html#playground`.
- **Enemies telegraph.** Give enemy attacks a longer `wind` (.2-.35 s) than the hero's, so players can read and dodge them. Flash and knock back on hit, lie `down` on death.
- **Check the motion.** `node tools/filmstrip.mjs game.html#scene --steps "... rec:16:2 press:KeyJ" --crop x,y,w,h` records the swing frame by frame.
  Look for the wind-up, the strike and a clean settle.
  Add `--seed 1` for a repeatable strip, and `--compare before.html` (a copy of the page from before your change) to see exactly which pixels your change moved.

## Filling any screen, a phone's too
With `res` and `expand: true` there are no bars: a 16:9 monitor shows about 427 x 240 of `'ps1'`, an ultrawide 640 x 270, a phone held upright 320 x 690.
The game's job is what fills the extra space, edge to edge, with the HUD over the world's corners and never a band of nothing.
- **A wider screen** shows more level (the rooms beside the one in play, dimmed a little), or widens the play area itself (a shoot-'em-up's waves spread across it).
- **A taller one** shows more world (the land round the rooms, a sky darkening to stars), zooms a side view in (a scene's `camera.tall`), or lifts the level onto a band below it (soil, a foreground wall).
  A painted backdrop is painted at the screen's size and zoom, its ground meeting the floor's edge.
- **Keep clear** of `game.input.touchArea()` (a phone's buttons) with prompts and of `game.cornerArea()` (the menu button) with the HUD.
- **On a phone make the controls smart**: a button only when it has something to do (`input.touchSet`:
  TALK beside someone), taps on what you see (a battle's commands and foes), a thumb that steers from anywhere (`input.steer = 'drag'`), what a phone player shouldn't have to hold done for them (a ship fires by itself),
  buttons a thumb hits (44 CSS px and more), and a camera that never shows ground a fighter can't walk to.
- **Keep a phone's frame**: a 120 Hz screen gives 8.3 ms, and frames that miss it are drawn every other refresh.
  Draw background characters at half rate (`r.actor(..., { every: 2, key })`) and leave GPU lighting to a computer.
  Settings, Display, Show frame rate reads it on the device.

## Genre recipes
Start from the card's quick start closest to your game. For real 3D, use [my-3dworlds](https://github.com/michaelcrosato/my-3dworlds). The header of `my-3dworlds/engine/my-3dworlds.js` has the 3D manual and quick start.

**Side-scroller (Mario, Mega Man, Castlevania).** The card's second example is a whole one.
- Enemies are boxes moved by `level.move(e, dt)` with your own gravity: turn at `hitWall`, and at ledges using `groundBelow`.
- Stomp with `hero.stomp(e)`: true on the step the hero comes down on the enemy's top, and it springs off.
- Pits: `hero.z < -40`. Spikes: `level.touching(hero, 'hazard')`.
- Its further moves (a crouch, ledges, wall jumps, water, ropes, the acrobatics, hands, hits, stomps, twirls) are options: the card's Platformer table, and the headers of sections 16c to 16f.
  Build the levels for the ones you turn on: a gap 6 tiles wide wants the long jump, a ledge 5 or 6 tiles up the triple or the backflip, a floor of `crumble` tiles the ground pound, a 1 tile gap under a wall the slide.

**Zelda-like adventure.**
- Build rooms with `TileMap` rows and set `game.cam.room = [roomW, roomH]`.
- The hero is an `E.Mover` (or a plain `Body` moved by `game.view.screenDirToGround(...game.input.move())`). A sword swing is an `E.Attack` with `hits(foes, f => E.inArc(...), ...)`.
- Talk with `Dialog`, and open a locked door with `map.set(cx, cy, 0)` after checking a key count. Only run enemies in the hero's room, and freeze everything while `cam.moving`.

**Beat-'em-up (Final Fight, Streets of Rage).**
- Look along the street in a view of your own (`E.VIEWS.street = new E.View('street', 'Street', 0, 25, 1.5)`) with a long `TileMap` floor strip (walls along the top edge only) and `cam.bounds` that scroll right.
- Heroes and thugs are `Body` + `Humanoid` with `weapon: null`. Punches are attack specs with `blade: 0`; kicks use `kick: true, z0: 6, z1: 9`.
- Hits need `E.inArc` plus a small y difference (same lane). Knock down with `body.push(dx, dy, 120)` and let gravity drop them.
- A second player drops in (`game.allowJoin({ max: 2, onJoin })`): a hero of its own driven by its input, foes going for the nearer hero, `cam.frame(heroes)` instead of `follow`, game over when both are out.

**Fighting game (Street Fighter II, Darkstalkers).** The side view and two Humanoids (sized about 2.2 to 2.7 at 320x240) on `Platformer` bodies that face each other.
- A move is an `E.Attack` of an `E.MOVES` name with frame data of your own (startup, active, recovery at 60), damage, hit- and block-stun and a guard (low, overhead); hold back to block.
  Specials are read from the last second of input you keep (`'236'` then attack, `'623'`, `'41236'`, a charge as a direction held then its opposite); `game.hitFx` gives the hit-stop.
- To read them, keep the last second of input: each step the direction as a numpad digit (2 down, 3 down-forward, 6 forward; mirrored when the fighter faces left) when it changes, and the buttons pressed.
  A move is its digits in that order within .45 s, then its button (which may land with the last direction).
  A cheat code is the same over a longer window.
- Rounds, the clock and the KO are scenes and a timer; a CPU reads the same state each step and picks from its moves with `E.rng(seed)`, so a match repeats. Two players: `game.allowJoin({ max: 2 })`, an input each.

**Shoot-'em-up (1942, Gradius).** A whole one to read: `src/starter/30-shooter.js`, a vertical stage and then a horizontal one.
- Use `view: 'overhead'` so world x/y equal screen pixels; `res: [240, 320]` for a vertical stage, `[320, 240]` for a horizontal one, with `expand`.
- Ships are sprites or vector parts drawn by code; a timeline array spawns waves by time or by how far the camera has come; enemies move on formulas (sine lines, dives aimed with `E.pattern.aim`) or along `E.Path`s.
- Flyers keep up with the camera: each step add the scroll to their position (and to the bullets'), while the ground and the rock stay put.
- Horizontal stages (Gradius, R-Type): the rock above and below is two functions of x (`highY(x)`, `lowY(x)`) drawn in columns and tested for crashes;
  a power bar is a cursor that capsules move along, a button taking the lit slot; options follow the ship's past path (a ring of its positions, an option every 12 behind);
  a mid-boss loops a closed `E.Path` while the scroll waits.
- Bosses fire `E.pattern.ring` and `spread`, each attack telegraphed. A bomb clears `shots.clear('foe')`. The end: `E.Arcade`'s continue, then initials and the table (the arcade module).

**Golden-age arcade (Pac-Man, Galaga, Asteroids).**
- One fixed screen (`res: [232, 270]` or `[320, 240]` with `expand`): centre the playfield and fill the rest with cabinet art drawn by code, or let the field be the whole screen (the rocks wrap at its edges).
- `new E.Arcade(game, { id, lives: 3, extra: [10000] })` keeps the score, lives, two players' turns (each one's stage in `p.save`), the continue, the tables with initials and the attract mode;
  `cab.update(dt)` each step and `cab.draw(r, box)` after the game.
- A maze is rows of cells; a body moves cell to cell and keeps a turn asked early until the first opening; a chaser picks, at each cell, the open way nearest its own target (never straight back).
  Moths fly in on `E.Path`s and turn with `r.sprite`'s `rot`; rocks drift with `E.wrap` and draw at every edge they cross.
- Each game's demo is its own bot, playing the real rules; a remaster (light, rigs, glow) with the classic look one key and one setting away.

**Flight, and into the screen (Pilotwings, Final Fantasy VI's airship, Space Harrier, After Burner).** Use my-3dworlds.
- The world: an open one (`terrain`: hills two kilometres across, a sky dome and fog) or a level of text rows.
  The craft is an actor with `fly: true` (no gravity) and a heading, a pitch, a roll and a speed of your own: the stick banks it (the bank turns it:
  `yaw += sin(roll) * k * dt`) and pitches it, a dive gaining speed and a climb losing it; each step set its `vx`, `vy` and `vz` from them.
- The camera rides behind it: the `'chase'` camera, or a `'fixed'` one you set each step behind the craft (`camera.fixed = { x, y, z, yaw, pitch, roll, fov }`), whose `roll` tilts the horizon as it banks.
  Into the screen (Space Harrier): the camera moves forward at a steady speed and the hero flies a little ahead of it; foes come from the far end.
- A shot or a ring is a 3D test: `world.ray` along a shot's path; a ring is flown through when the craft crosses its plane within its radius.
  Lock-on (After Burner): `world.project(x, y, z)` puts each bandit on the screen, and what stays near the reticle locks; missiles home on it.

**JRPG (Dragon Quest, Final Fantasy).**
- The field is a scene of `TileMap`s: a town, a world map (past 128 x 128 cells its floor bakes in chunks: paint woods and peaks into `floorTex`, block them), dungeons;
  a map's floor tag leads to another (an exit, a cave's mouth).
  Walk a `Body` with the stick; the other members follow the leader's trail.
- People talk through `E.Dialog` (`talk.say(lines, { name, portrait, choices, onChoice })`): their lines, flags and quests are the game's own data, a choice's answer setting a flag or starting a scene (a shop's window,
  the inn's night, a boss's fight).
- The party is the game's own: members with stats, levels and gear, a bag, gold. An encounter comes every so many steps walked (`E.rng`): a flash into the battle scene (`game.go(battle, data, { fade: 'white' })`).
- Battles are a scene in the `side` view with rigs lined up, a `Menu` of commands and a queue of actions (an ATB battle, Final Fantasy's). Each action steps forward, swings, applies damage and steps back.
- Saves: the party, the flags, the map and the place in `E.store`, a key a slot; a crystal to save at, the inn's autosave, Continue and Load on the title.
  Windows are `E.ui` boxes and `Menu`s, rows a thumb's height on a phone.

**Puzzle (Tetris, Dr. Mario, Puyo Puyo).**
- The field is an array of cells drawn in screen pixels (`r.overlay`) over a painted stage; every rule is a small function:
  spawn, fits, kicks (SRS), lock (half a second, reset by a move up to 15 times), clear, gravity (the guideline's curve by level).
  A bag of seven from `E.rng`, a next queue, hold, a ghost.
- `input.repeat('left', .17, .05)` gives the delayed auto-shift. Touch: `input.steer = 'drag'` and `input.drag()` move a cell a step of the thumb, `input.clicked()` (a tap) turns, a quick flick drops or holds.
- Versus: one field's state swapped in and out (save and load its variables) to step and draw two side by side from one seed, each read through its own player's input;
  two lines or more cleared send rows to the other, rising at its next piece.
- Matching games (Puyo, Columns, match-3): a flood fill from each cell over its neighbours of the same colour gives the groups;
  pop those of four or more, let what is above fall, and count each round that pops as a chain.

**Roguelike (Rogue, Mystery Dungeon, Shiren).**
- A floor is rows you generate from a seed (`E.rng(seed)`: rooms joined by corridors, the spawns written in as letters) and read by a `TileMap` legend;
  a `FlowField` to the hero gives the monsters their way, and `map.sight` what sees whom.
  What the hero has seen is a set of cells, the rest drawn dark.
- Turns: the hero acts on a key, then every monster takes its turn (a fast one twice) and steps its way toward the hero, or strikes when it is next to it.
- The game is turn-based but its pictures are not: each step eases the actor from its cell to the next over .13 s (`E.ease`) and the rigs walk through it.
  The stairs are `game.go(scene, { depth })`.
  A bot that plays to the end is the best test: pathing, fighting and items all exercised.

**Tactics (Final Fantasy Tactics, Tactics Ogre, Fire Emblem).**
- The map is a `TileMap` whose cells are all blocks at their heights (a base of 16 so the earth shows at its edges;
  a level is `E.HEIGHTS.level`, 8), in the `iso` view turned a quarter at a time (`game.rotateView(90)`) and zoomed (`camera: { zoom }`).
- The cursor: keys step it cell by cell (turn the screen's direction into the map's with `view.screenDirToGround`), and the pointer or a tap puts it on the cell whose top is drawn under it:
  the tops' diamonds (`r.w` of each top's corners at its height), tested nearest the camera first.
  The camera looks at the cursor's top.
- A move range is a walk out from the unit, cell by cell, while its moves last, over steps no higher than its jump (`map.height`), round foes and through allies; tint those tops under the units.
  Blows from the back or the side hit harder; a bow's arc is `map.arcClear(from, to, apex)`, reaching further from higher up.
- Turns: each unit's charge fills by its speed and the first full acts (a move, an act, or both), or phases (each side in turn).
  The AI scores every cell it can reach and every blow from there, less the danger of the place; the same state gives the same turn, so a bot that plays the battle with it is the test.

**Visual novel (Phoenix Wright, Snatcher, Clannad).**
A painted backdrop per scene (`r.overlay`), the speaker's rig large (`rig.drawPortrait(g, x, y, 120, { zoom: 2 })`, its expression by `rig.update(dt, { expr: 'smile' })`),
and `E.Dialog` for the lines and choices (`talk.say(lines, { name, portrait, choices, onChoice })`); the script is the game's data, its flags the routes.
Keep what was said for a backlog, turn the pages on a timer for auto and at once for skip (choices still wait), and save to `E.store`.

**Real-time strategy (Dune II, Warcraft II, Command & Conquer, StarCraft).** The pointer is the engine's; the rules and the camera are the game's.
- Kinds are data (a unit's hp, speed, attack, range, sight, cost and time; a building's size, what it makes; a resource's amount).
  A building blocks its cells (`map.block`), so the `FlowField` each order walks goes round it.
- The camera: keys, the screen's edge (`input.pointer()`) and a drag on open ground (`input.pan()`) move its focus (`game.focus`), kept inside the map.
  A click selects the unit nearest the ground point under it (`game.mouseGround()`, within the unit's size); a box is a left drag of your own (`input.pointer()` from the press to the release, drawn in `r.overlay`);
  a crowd draws with `every: 3, key: u` (each body redrawn every third frame); the minimap is E.Shell's (`ui.hud({ minimap: { map, markers, fog } })`).
  On a phone a tap selects or orders, a drag on open ground pans, a pinch zooms.
- Buildings are `E.SHAPES` entries drawn with `r.shape(id, x, y, 0, { mats: { team: '#3a6ad0 cloth' } })` (one entry, each side's colors).
  The enemy's plan keeps counts (eight footmen): what it loses it makes again.
  A bot that gives your side an AI of its own plays the match to its end, the same each time: the game's test.

**Theme park or city sim (Theme Park, RollerCoaster Tycoon, SimCity).**
- Paths are the TileMap's floor tags (`map.setFloor(cx, cy, 'path')`); guests walk them (a `FlowField` to each ride's door, the rest of the grass blocked to it).
  A ride fits on open grass with a path beside it, its door the path cell nearest its front.
- Guests carry money and needs (fun, hunger, thirst, tired) that rise each step, and take the ride or shop that serves them best for the walk and the price.
  They queue, ride, pay, think aloud ("THIS LINE IS TOO LONG"), and leave when tired, broke or at closing; the rating is how happy they leave.
- Time runs at `game.timeScale` 0, 1, 2 or 4 (more fixed steps a frame, not longer ones); night is `game.lights` on the rides.
  Moving rides are shapes too: a generator's `params` (an angle in 16 or 24 steps) or `facing` (32 steps) each make a still picture, kept, so a turning carousel costs what a still one does.

**3D-era remake (Mario 64, Ocarina, Crash).**
- Use the `iso` view (`topdown` and `side` for the player to switch to) with a `TileMap` whose wall heights are platforms (h 8, 16, 24...): walls lower than the hero's feet are walkable, so the level is a height map you platform across.
- The hero is an `E.Mover` with `acrobatics`, `ledge`, `analog` and `cut`, then `poles`, `rails`, `swim` and `hillSlide` where the level has them: the card's table, a section each.
- A hill to slide down: a top, two or three cells falling 2 to 1 (`{ h: 96, h0: 64, slope: 'w' }`, `{ h: 64, h0: 32, slope: 'w' }`, `{ h: 32, slope: 'w' }`), flat ground to slide out on,
  and for a launch a short rise that ends in a drop.
  Ice (`friction`) wants a wide corner where the path turns.

**Third-person stealth and parkour (Assassin's Creed, Metal Gear, Tenchu).**
```js
const map = new E.TileMap({ rows: CITY, legend: { '#': 1, A: 2, ',': { floor: 'grass' }, '@': 'hero' },
  types: { 1: { h: 64, cut: true }, 2: { h: 40, face: 'plaster', roof: 'tiles', windows: true, door: { chance: .5 } } } });
const hero = new E.Mover({ x, y }), guard = new E.Mover({ x: gx, y: gy, walk: 30, run: 70 });
guard.mind = new E.Suspicion(); guard.flow = new E.FlowField(map, { climb: 56, drop: 56, jump: 60 });
// scene: { view: 'iso', views: ['iso', 'topdown', 'side'], input: 'THIRDPERSON', touch: ['jump', 'attack', 'block', 'crouch'], ... }
// update: hero.exposure = hero.crouch && map.floorAt(hero.x, hero.y) === 'grass' ? 0 : 1; hero.update(dt, map, game.input);
//         const st = guard.mind.update(dt, E.sees(guard, hero, { map, range: 110 }), hero);
//         goal: 'alert' the hero, 'search' guard.mind.last, else the next patrol point; guard.flow.update(goal.x, goal.y);
//         const nx = guard.flow.next(guard.x, guard.y);   // walk toward nx; jump for a 'climb' or 'jump' once nx.edge < guard.r + 4
//         guard.update(dt, map, { move, jumpPressed });   rig.update(dt, hero.rigState({ attack: slash.state }));
// draw:   map.drawFloor(r); map.queueWalls(r); r.sightCone(guard, { map, range: 110 }); actors; r.marker(goal.x, goal.y, goal.z, { label: 'LEDGER' });
```
- Roofs a jump apart (three or four cells, heights within 11 up and 18 down of each other), several heights, and `cut: true` on the walls nearest the camera so the street stays visible.
- Takedowns: from behind (same level, close, outside the guard's view, not alert) or from a roof above (`aerial: true`); mark the guard down, and feed its rig `act.otherState()` while the action plays.
- Telegraph guards' swings (`new E.Attack('overhead', { wind: .38 })`) and let a block in the wind-up's last moments parry and stun them.
- A checkpoint where the objective is taken: respawn there, and reset the guards.

**Breakout and Asteroids.** Each on the game's fixed step, so a run is the same at any refresh rate.
- Breakout: the ball moves in small steps (a few a frame at speed, so it never skips a brick), bouncing off the walls, the bricks it hits (each taken out) and the paddle,
  whose speed and the place it is hit turn the ball; nudge its angle away from flat.
- Asteroids: rocks drift and spin, wrapping at the edges (`E.wrap`); circles that meet bounce apart by their masses; a rock that splits is removed and two smaller ones added at its place with its speed.

**Artillery (Scorched Earth, Worms).** A side view at a whole scale (`new E.View('artillery', 'Island', 0, 0, 1, 1)`); the ground a height for each column (Scorched Earth's), drawn as columns.
- A blast lowers the columns in its circle, hurts each soldier by its distance and throws it; the soldiers stand on the columns, the teams take turns, each sending its next one still standing.
- A shot steps its own flight (gravity, the wind) until the ground is above it.
  The CPU tries its shots in simulation with the same step, scores the blasts they would make and fires the best with a little error (`E.rng`).
- On a phone: `input.steer = 'drag'`; while `input.stickOn`, add up `input.drag()`: the shot goes the other way, its power the pull's length; let go fires.

**Survival horror (Resident Evil, Alone in the Dark).**
Use my-3dworlds. Each room its own fixed camera (`camera.fixed` set from the room the hero stands in: boxes and poses of your own, the cut a few units into the next room so a border never flicks),
tank controls if the player likes (up walks along `hero.facing`, left and right turn it), a pistol held to aim (`camera.lock(hero, foes)`), doors,
an item box and a typewriter as things of your own (`E.World3D.THINGS.door = (pen, t) => ...`; a locked door opens when the bag holds its key), saves in `E.store`, a light at the hero's hand (`world.light`,
placed each frame ahead of `hero.facing`) and fog.

**Sports (Sensible Soccer, NBA Jam, Tecmo Bowl).** Two against two in a walled cage, up to four players.
- The field is a `TileMap` cage in `topdown` (boards that cut low before the camera, nets); the ball and the players are `E.Body`s.
  The ball bounces off the ground and the boards (`bounce`), and curls: turn its velocity a little across its path each step while the shooter pushes sideways (aftertouch).
- A pass leads the teammate (aim where it is going, not where it is); a lob over a defender is `E.arc(from, to, gravity, { apex })`, the throw that lands at its feet;
  a shot's power fills a meter while its button is held and goes on letting go.
- The players a person doesn't run play by formation, by where the ball is: with it, the other one runs ahead on the far side; without it, the nearer presses and the other covers the goal.
  `game.allowJoin({ max: 4 })` lets players 2 to 4 in, each taking a side's next player.

**First-person dungeon (Wizardry, Dungeon Master, Eye of the Beholder).**
Use the `'fixed'` camera from my-3dworlds at the party's eyes over a level of 2 x 2 tiles a cell; each step and quarter turn eases the camera over a moment (`E.ease`), so the view glides.
Gates are things of your own that rise (`E.World3D.THINGS`); the monsters step cell to cell toward the party; the automap is the cells the party has seen;
in real time (Dungeon Master) or the dungeon waits for the party (Wizardry).
The party's portraits sit under the view (`rig.drawPortrait`).

**Twin-stick shooter (Robotron 2084, Smash TV).** A `Body` hero in a room.
- One fixed room in `topdown` (`res: [320, 240]`, `expand`): the hero a `Body` moved by `input.move()`, the left stick or WASD;
  it fires the way the right stick points (`input.padAim`), else toward the mouse (`input.pointer()` to a ground point;
  `game.aimAngle(hero)` answers both as one angle, or null), else the way it moves, a shot every 0.08 s from an `E.Bullets` pool (`plane: 'ground'`).
- Waves spawn from the room's edges by a timeline; grunts walk straight at the hero, others wander, hulks can't be killed, humans to rescue for points.
  `game.shake(2)` and `game.freeze(.03)` on every kill keep it loud; `E.Arcade` keeps the score, the lives and the table.

**Bomberman.** A grid of cells in `overhead` or `topdown`.
- Hard blocks on the even cells, soft ones to break; players and foes move cell to cell, keeping a turn asked early until the first opening.
- A bomb is a cell with a fuse; its blast runs out cell by cell in four lines up to its range, stopping at a hard block, breaking the first soft one and lighting the bombs in its way (a chain).
  Power-ups drop from broken blocks: range, bombs, speed, a kick.
- Two to four players on one machine: `game.allowJoin({ max: 4 })`, an input each (`game.players[i]`).

**Gauntlet.** A `TileMap` dungeon in `topdown` or `iso`.
- Up to four heroes (`game.allowJoin({ max: 4 })`, `cam.frame(heroes)`), health draining by the second, food and potions, keys for doors.
- Generators spawn monsters until destroyed; hundreds of them walk one shared `E.FlowField` toward the nearest hero (one field for all, recomputed when a hero crosses a cell),
  drawn as rigs with `{ every: 3 }` (kept images) to stay fast.

**Frogger.** Lanes of cells in `overhead`: the frog hops a cell per press; each lane a row of cars or logs moving at its own speed (`x += v * dt`, wrapping at the screen's edge).
On a road a car's box kills; on the river the frog rides a log (add its speed) and drowns off one.
Five homes at the top; a clock bar per life.

**Sokoban.** Text rows (`#` walls, `$` crates, `.` goals, `@` you) as an array of cells; a move pushes a crate when the cell beyond is free; won when every goal has a crate.
Keep each move's state for undo (Backspace) and a reset; count moves and pushes.

**Sonic without the loops (Sonic the Hedgehog's speed on flat ground and slopes).**
A Platformer with momentum, `new E.Platformer({ momentum: true })` (speed builds up and carries, slowing on the way up a slope and gathering on the way down:
tiles of `kind: 'slope'`), a roll on down at speed, rings that scatter when hit (`E.Bullets` fired with `grav`) and are lost after a while, springs and long camera leads (`game.follow(hero, { lead: 60 })`).
Loops and walls run round need a ground of any angle the Platformer doesn't have: leave them out.

**Cinematic platformer (Prince of Persia, Flashback, Another World).**
A Platformer with ledges and a crouch, `new E.Platformer({ ledge: true, crouch: true })`: a step is a fixed distance, a jump a fixed arc (no control in the air), a ledge grabbed and climbed in steps,
a run that needs room to stop. Screens one at a time (`game.cam.room`).
Animation is the point: the Humanoid's moves at their full key poses, or a captured clip (`docs/CLIPS.md`) for what code can't do; a sword fight is two Humanoids with `E.Attack`s and a guard, in the side view.

**Light guns (Time Crisis, The House of the Dead, Virtua Cop).**
On rails (or a 2D screen of `overhead` sprites): the camera rides an `E.Path` (`world.camera` following the rail's point), foes pop out from behind cover on a script by distance, and the player aims with the pointer:
a click (a tap on a phone) at `input.pointer()` hits the nearest foe whose `world.project(x, y, z)` point lies within its size on the screen of it and that the camera sees (`world.clear` from the camera's pose);
the reticle is drawn at the pointer.
Reload by shooting off the screen (or a button); a pedal to take cover (a button that lowers the camera behind cover).
Each enemy's shot is telegraphed by a ring that closes.

**Indoor corridor shooter (Doom, GoldenEye 007) in my-3dworlds.**
Read the first person of `my-3dworlds/src/games/30-shooter.js`: its gun, hitscan (`world.ray`), recoil and hit markers, with a level of text instead of its terrain (`level: { rows }`:
corridors of walls, doors that slide or swing as that game's do, locked to keys, lifts as platforms).
Monsters are mobs that walk the level's flow field toward you and fire when `world.clear` says they see you; the camera is `'fixed'` with `capture: true`, turned by `camera.takeMouse()`.
GoldenEye adds aiming down the sights (the overlay's fov) and guards that react to where they are shot.

**Mash-ups.** The systems don't depend on each other. Some examples:
- a platformer with Zelda rooms: `cam.room` in the side view;
- a shooter with RPG shops: scenes plus `Menu`;
- a brawler with bullet-hell bosses: `Bullets` with the `'ground'` plane;
- a puzzle game with dialog cutscenes: `Dialog`.

## Building a big game: lessons from Emberdeep
`examples/emberdeep.html` is the engine's signature game: an endless Diablo-style hack-and-slash of about 2 MB of code, built from some fifty source files.
Its structure (`src/emberdeep/DESIGN.md`) scales to any large game.

- **A spine, then content.** A small core defines:
  - the shared state;
  - one damage pipeline for every unit;
  - a handful of effect verbs (projectile, nova, ground area, telegraph, strike, meteor, chain, beam, wave, pull);
  - the hero's action model;
  - the monster runtime;
  - the level builder;
  - the UI kit.
  Content never edits the core.
- **Registries make a language.**
  Every part is registered: `def('skills' | 'archetypes' | 'affixes' | 'bosses' | 'patterns' | 'itemBases' | 'powers' | 'mechanics' | 'themes' | 'layouts' | 'npcs', id, spec)`.
  Parts refer to each other by id and combine freely.
  A monster is an archetype × an element × affixes × depth scaling × a palette.
  A level is a layout × a theme × mechanics × a monster pool.
  A boss is a body × an element × patterns.
- **An event bus instead of hooks everywhere.**
  Legendary powers, passive keystones, mechanics and tips listen to `hit`, `kill`, `skill`, `dodge`, `step` and `draw` events and check whether they apply.
  Adding a power never touches the combat code.
- **Procedural forever.** A recipe per depth draws from the registries.
  Past the hand-planned depths it composes new combinations in a fixed order (every pair of mechanics, then every triple), recolors themes by depth, varies packs (elements, shared affixes, giants, swarms)
  and assembles bosses from a pattern library.
  Both sides of the power curve grow exponentially, the monsters' a little faster.
- **New animation on the rigs.** Post-process the Humanoid's joints after `rig.update`:
  - a dodge roll turns every joint around the hips;
  - drinking re-solves one arm with `E.ik3`;
  - held tools are drawn from the hand and elbow joints.
  New creature rigs (IK-legged spiders, a path-following serpent) are posed in 3D and projected with `view.p`.
- **Test like a player.**
  - An autopilot drives the hero through a virtual input for balance runs and an attract-mode demo.
  - Scripted headless playtests (`tools/ed-play.mjs`) keep a big game honest.
  - A Gallery scene plays every skill and monster for visual review.

## Taking from Emberdeep
Emberdeep registers every part on one line, so one search lists them all: `grep -nE "def\(['\"](archetypes|characters|skills)" src/emberdeep/*.js` gives the 29 monster, boss and dummy bodies (with tags:
beast, spider, flying, ranged...), the 3 heroes and the skills (Codex's six come from one helper in `29-codex-skills.js`).
Bodies that are not people are classes: `grep -n "^class " src/emberdeep/*.js` (an eight-legged crawler with IK legs, a burrowing serpent, a floating eye with a beam, Codex the living book,
Dan the scythed beast on reverse-kneed legs).
Perception and paired actions in play: `32-wardens.js` (a sentry's mind from `E.Suspicion` and `E.sees`, its cone from `r.sightCone`, an alarm heard through `E.hears`)
and `23-executions.js` (`E.ACTIONS.takedown` on the hero and a monster at once, the target from `E.targets`).
They lean on the game's helpers and shared state, so adapt them rather than paste them; `docs/CHARACTERS.md` is the recipe for a new body and what makes one read at game scale.

## Performance
- **The frame** is drawn in memory (section 4b), so `E.px`, sprites, copies, alpha and blends cost what the pixels they touch cost. A path, `fillText`, a canvas gradient or a turn on `r.ctx`
  is the browser's: a box round each such call goes there and back. Many of them a frame: draw the thing once into an `E.mkCanvas` and copy that.
- **Rigs:** drawing one costs far more than posing it (a crowd: `every: 3` in `r.actor`), its outline and lit edge about a sixth of the drawing.
- **Walls, floors and PlatformMap chunks** are baked once per view. A map with `chunks: true` bakes its floor in squares as the camera comes to them, so a level's first picture doesn't wait for all of it.
- **Canvas lighting** costs the same however many lights there are and however far they reach.
- **GPU lighting** starts up when it is first switched on: `game.enableGPU({ map, enabled: false })` offers it for nothing. `node tools/bench.mjs` measures a frame.
- **Particles** are capped at 900 (`game.particles.max`) and bullets at 800 per pool.
- **Crowd separation:** bucket them by cell each step (a `Map` from cell to list) and test the neighbouring cells, not all pairs.
