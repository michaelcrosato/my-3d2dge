# my-3D2dge API index (v0.187.0)

Every public name in `engine/my-3d2dge.js` and its modules (`engine/modules/`: a section each, after the core's), one line each: its signature (and default, for a field) and what its doc comment says (a long one's options on lines of their own: `new E.Game({ expand })`). Written by `node tools/api-index.mjs` from the engine itself; `quick-check` fails when a public name has no description here. Search it for a name; `API.md` is the overview.

**Real 3D** lives in [my-3dworlds](https://github.com/michaelcrosato/my-3dworlds). Find `E.World3D`, `world.hero` and `world.camera` in the manual at the top of `my-3dworlds/engine/my-3dworlds.js`. The built module is `my-3dworlds/dist/my-3dworlds.js`.

## Units and the height rules

| Quantity | Unit |
| --- | --- |
| Distances, positions, sizes in the world | world units: one floor tile is 16; x east, y south, z up |
| Speeds, gravity | world units per second, per second squared |
| Time, `dt` | seconds (`dt` is one fixed step: 1/120 s of real time times `game.timeScale`) |
| Angles, `facing`, `dir` | radians: 0 east, π/2 south (a direction may also be a ground vector `[dx, dy]`) |
| Screen positions | pixels of the game's own low-resolution buffer (`game.screen.W` × `H`) |
| Colors | `'#rrggbb'` strings |

- A body's `z` is its feet. A cell's top is `map.height(cx, cy)`: 0 on the floor; a wall is solid from 0 up to its `h`.
- A body stands on the highest top within `z + 2` under its footprint (`E.HEIGHTS.step`, `Body.step`).
- Eyes are at `z + 30` and a target is seen at `z + 22` (`E.HEIGHTS.eye`, `chest`; a body's own `eye` and `chest` override them).
- Two things are on the same level when `|dz| <= 8` (`E.HEIGHTS.level`), unless a call says otherwise.
- Collision, standing, sight (`map.sight`, `map.ray`), reach (`E.targets`, `E.inArc` with `dz`) and navigation (`E.FlowField`) all follow these rules. `E.dist` is 3D; `E.overlap` is flat.

## Examples

Each runs in `tools/contract-test.mjs`.

```js headless
// a game with no display, in Node or a test: fixed steps, scripted input, its state
const E = My3D2dge, game = new E.Game({ headless: true, res: 'snes' });
const hero = new E.Body({ x: 40, y: 40, r: 5 });
game.start({ update(dt) { hero.vx = game.input.move()[0] * 80; if (game.input.pressed('jump')) hero.jump(210); hero.update(dt); }, draw() {} });
game.input.hold('right'); game.input.tap('jump');
game.advance(0.25);   // 30 fixed steps of 1/120 s, at once
if (!(hero.x > 55 && hero.z > 20)) throw new Error('the hero should run right and be in the air');
game.dispose();
```

```js heights
// a guard on a roof, a hero in the street: sight, reach and a climb read heights the same way
const E = My3D2dge, map = new E.TileMap({ rows: ['#######', '#.....#', '#..RR.#', '#######'], legend: { '#': 1, R: 2 }, types: { 1: { h: 80 }, 2: { h: 40 } } });
const guard = { x: 56, y: 40, z: 40, facing: Math.PI }, hero = { x: 36, y: 40, z: 0, r: 5 };
if (!map.sight(guard, hero)) throw new Error('eyes on a roof see down into the street');
if (E.targets(guard, [hero], { range: 60 }).length) throw new Error('not on the same level: no melee target');
const up = map.ledge(hero, 0);   // east, toward the roof
if (!up || up.z !== 40) throw new Error('a ledge to climb onto the roof');
```

## Contents

The line each section starts on, and the name its classes' instances go by: `E.Attack: slash` lists its members as `slash.start`.

- 116 The engine object (E = My3D2dge)
- 127 Math
- 199 1c. Advice
- 203 Pixel primitives
- 222 Sprite frames, turns and swaps
- 227 Views (projections); E.View: view
- 255 Screen; game.screen
- 278 Input; E.Input: input
- 380 Pixel fonts
- 392 Languages
- 426 Lighting; game.lights
- 445 Particles; E.Particles: game.particles
- 466 Renderer; r
- 523 Game; E.Game: game
- 650 Standard features; settings, fullscreen
- 667 10c. Boot
- 672 10e. Paths; E.Path: path
- 682 Humanoid rig; E.Attack: slash, E.Combo: combo, E.Humanoid: rig
- 794 11c. Actions; E.Action: action
- 826 11e. Reactions
- 840 11f. Gestures
- 845 11h. Hand to hand
- 849 Dance and music
- 853 11j. Contacts
- 858 11l. Events
- 862 Blob rig; E.Blob: blob
- 882 Beasts; E.Beast: beast
- 918 Tile map; E.TileMap: map
- 1003 Materials
- 1024 Flow field; E.FlowField: flow
- 1042 Texture helpers for floortex functions
- 1053 Platform map; E.PlatformMap: level
- 1093 Platformer; E.Platformer: hero
- 1278 Body; E.Body: body
- 1302 Two bodies
- 1307 17c. Mover; E.Mover: mover
- 1740 Catching
- 1745 Ways
- 1751 Ailments
- 1757 17d. Perception; E.Suspicion: suspicion
- 1774 Friends
- 1780 Tools
- 1786 The step and the blade
- 1791 19z. Mover a seat to ride
- 1795 Holds; E.Hold: hold, E.Ride: ride
- 1857 Down, and up again
- 1861 Bullets; E.Bullets: shots
- 1881 Audio; game.audio
- 1915 Backdrops; E.Backdrop: backdrop
- 1923 21c. Props
- 1928 21e. Shapes
- 1940 21g. Solid shapes
- 1944 Things worked by hand; E.Fixture: fixture
- 1975 Heavy things; E.Heavy: heavy
- 2006 Ui; E.Dialog: talk, E.Menu: menu, E.Use: use, E.Wheel: wheel
- 2112 21d. Shell; E.Shell: shell
- 2141 Gpu lighting (webgpu); game.gpu
- 2162 Sessions
- 2172 Module arcade: the coin-op's frame: scores, high-score tables and initials, lives, credits, turns, cards, the attract mode (engine/modules/arcade.js); E.Arcade: arcade
- 2207 Module dualsense: a DualSense's extras: light bar, adaptive triggers, gyro aim, touchpad, speaker and mic (engine/modules/dualsense.js)
- 2213 Module hub: 52in1 sessions: a round with up to four players, each on their own device (engine/modules/hub.js)
- 2224 Module hub-world: one world for up to four players over a 52in1 session: the host's copy runs it, every other shows and plays it (engine/modules/hub-world.js); E.HubWorld: W

## The engine object (E = My3D2dge)

- `E.DEG: 0.017453292519943295`: π/180, one degree in radians (angle * DEG)
- `E.TAU: 6.283185307179586`: 2π, a full turn in radians
- `E.build: "dev-build"`: the commit this copy was built from, a placeholder in the repo that tools/stamp.mjs replaces in a copy made to share (e.g. 'a1b2c3d 2026-10-07')
- `E.current: null`: the latest game made (My3D2dge.current, for tools and tests)
- `E.name: "my-3D2dge"`: the engine's name, 'my-3D2dge'
- `E.version: "0.187.0"`: the release (package.json, written everywhere by node tools/version.mjs)
- `E.versionLabel()`: 'v0.7.0 · a1b2c3d 2026-10-07': the label to show on screens and in reports
- `E.warn(key, msg)`: one console warning per distinct problem, prefixed so tools (and people) can spot engine advice: warn(key, message)

## 1. Math

- `E.HEIGHTS: eye, chest, level, step`: the numbers of THE HEIGHT RULES, which collision, standing, sight, reach, navigation and drawing all read (section 13's header gives the rules), in world units above a body's feet. The defaults fit a size-1.3 Humanoid; a body's own eye and chest override these (crouching lowers them)
- `E.V3`: small 3D vector helpers on [x, y, z] arrays
- `E.V3.add(a, b)`: a + b
- `E.V3.dot(a, b)`: dot product
- `E.V3.len(a)`: length (Math.hypot takes five times as long and leaves its numbers to be cleared away: where a frame asks by the thousand, a square root)
- `E.V3.lerp(a, b, t)`: the point t of the way from a to b
- `E.V3.mul(a, s)`: a scaled by s
- `E.V3.norm(a)`: unit vector the same way
- `E.V3.rz(v, a)`: v turned by angle a (radians) about the z axis
- `E.V3.sub(a, b)`: a - b
- `E.angDiff(a, b)`: the shortest signed turn from angle a to angle b, -π..π (radians)
- `E.angleTo(a, b)`: ground angle from a to b (radians, 0 = east, PI/2 = south)
- `E.approach(a, b, s)`: a moved toward b by at most s, never past it: approach(speed, top, accel * dt)
- `E.approachAng(a, b, s)`: angle a turned toward b by at most s radians: facing = approachAng(facing, target, turnSpeed * dt)
- `E.arc(a, b, g, o = {})`: the throw from a to b ({ x, y, z }) under gravity g (units a second squared, pulling z down): a lob to a teammate's feet, a grenade, a leap to a ledge. o: { apex: how far it rises over the higher end (24), or time: the seconds it flies, or speed: a launch speed (the lower arc that reaches; null when it can't) } -> { vx, vy, vz, t }
- `E.bayer(x, y)`: the 4 x 4 ordered-dither threshold 0..1 at pixel (x, y): pixel on when value > bayer(x, y)
- `E.chance(p)`: true with probability p (0..1)
- `E.clamp(v, a, b)`: v kept between a and b
- `E.ctx2d(c)`: a canvas's 2D context with smoothing off (crisp pixels)
- `E.dist(a, b)`: distance between two objects with x, y (and optional z)
- `E.ease`: easing curves for u 0..1: linear, outQuad, inQuad, inOut (inOutQuad), outCubic, outBack (it overshoots a little more than Penner's: 1.9), and the rest of Penner's set (sine, quad, cubic, back, elastic and bounce, each in, out and inOut: inSine, outSine, inOutSine, ...), the names every tween library uses (section 1b)
- `E.ease.inBack(u)`: pulls back before it goes
- `E.ease.inBounce(u)`: bounces, then leaps away
- `E.ease.inCubic(u)`: slower start than inQuad
- `E.ease.inElastic(u)`: wobbles, then springs away
- `E.ease.inOut(u)`: slow start and end
- `E.ease.inOutBack(u)`: pulls back, then overshoots
- `E.ease.inOutBounce(u)`: bounces at both ends
- `E.ease.inOutCubic(u)`: slow start and end, quicker between
- `E.ease.inOutElastic(u)`: wobbles at both ends
- `E.ease.inOutQuad()`: slow start and end: inOut's other name
- `E.ease.inOutSine(u)`: slow start and end (the gentlest)
- `E.ease.inQuad(u)`: slow start, fast end
- `E.ease.inSine(u)`: slow start (the gentlest)
- `E.ease.linear(u)`: even speed
- `E.ease.outBack(u)`: overshoots past 1, then settles: pop-ups, landings
- `E.ease.outBounce(u)`: drops and bounces to rest
- `E.ease.outCubic(u)`: fast start, smooth stop
- `E.ease.outElastic(u)`: springs past and wobbles to rest
- `E.ease.outQuad(u)`: fast start, smooth stop (gentler than outCubic)
- `E.ease.outSine(u)`: smooth stop (the gentlest)
- `E.hash2(x, y)`: a fixed random number 0..1 for whole-number grid coordinates (texture specks, scatter that never flickers)
- `E.hex(h)`: '#rrggbb' or '#rgb', rgb(), rgba(), hsl(), hsla(), a basic CSS name ('orange', 'navy') or an [r, g, b] array -> [r, g, b]
- `E.hsl(hh, s, l)`: '#rrggbb' from hue (degrees), saturation and lightness (0..1)
- `E.ik3(a, b, L1, L2, hint)`: two-bone IK in 3D: returns [joint, end]. hint points the way the joint should bend.
- `E.inArc(a, facing, b, range, halfAngle, dz)`: melee cone on the ground: is b (with optional radius r) within range of a and within halfAngle of facing? dz (optional) also limits the height difference, so a hero on a roof can't hit a guard in the street (left out, height is ignored)
- `E.lerp(a, b, t)`: a + (b - a) * t: the point t of the way from a to b (t 0..1)
- `E.lerpAng(a, b, t)`: an angle t of the way from a to b by the shorter way round
- `E.mix(h1, h2, t)`: the color t of the way from h1 to h2 ('#rrggbb')
- `E.mkCanvas(w, h)`: a new canvas of w x h pixels (scratch images and sprite sheets). With no document (Node: a headless game) a stand-in whose drawing does nothing, so sprites and other images made while a game loads don't stop it
- `E.noise2(x, y)`: smooth value noise 0..1 over the plane (one bump per whole unit): blotches, clouds, wobble
- `E.overlap(a, b)`: circles on the ground plane: { x, y, r }
- `E.overlapBox(a, b)`: side-view boxes: { x (center), z (feet), w, h } (the Platformer / PlatformMap convention)
- `E.pick(list)`: a random item of list (Math.random)
- `E.prune(list, fn)`: remove items in place: prune(bullets, b => b.dead)
- `E.ramp(c, n = 5, strength = 1)`: a ramp of n colors from dark to light around a base color (hue shifted), for palettes and gradients
- `E.rand(a = 1, b)`: rand() 0..1, rand(b) 0..b, rand(a, b) a..b
- `E.randInt(a, b)`: whole number from a to b, both included
- `E.rng(s)`: a seeded random stream: const R = E.rng(42); R() gives 0..1, the same numbers for the same seed (mulberry32)
- `E.shade(h, a)`: shade('#336699', -0.3) darker, (+0.3) lighter. Hue-shifted like painted pixel art: darker drifts cool, lighter drifts warm
- `E.store`: saved data that survives reloads (localStorage, JSON). Never throws. Where there is no storage (Node, a sandboxed frame such as the AI Hub's) or it is blocked or full, a value is kept for the visit instead
- `E.store.clear()`: forget every key (all of this engine's on the page's origin): tests that make several games in one process
- `E.store.get(key, fallback = null)`: the value saved under key (any JSON), or fallback
- `E.store.remove(key)`: forget key
- `E.store.set(key, value)`: save value (any JSON) under key; false when it lasts for this visit only (no storage, blocked or full)
- `E.targets(from, list, o = {})`: the things in list that `from` can reach, nearest first, each as { target, d (ground distance), dz, angle (from -> it) }: melee auto-aim, lock-on, takedowns, interaction prompts. o: { range, arc (half angle around facing, radians; default all round), facing (default from.facing), dz (most height difference, default E.HEIGHTS.level), sight: map (only those its eyes see), filter: t => bool }. A target's r adds to the range
- `E.toHsl(h)`: a color's hue (degrees), saturation and lightness (0..1): toHsl('#e05a3a') -> [h, s, l]
- `E.tones(c, strength = 1)`: five shades of a color for painted-looking pixel art: { deep, sh, base, lt, hi }. Shadows drift toward blue-violet, highlights toward warm yellow (strength 0..2, default 1).
- `E.wrap(v, lo, hi)`: v wrapped into lo..hi (hi left out): wrap(-1, 0, 10) is 9, wrap(330, 0, 320) is 10. A world whose edges meet (Asteroids, a looping stage): x = E.wrap(x, 0, W)

## 1c. Advice

- `E.advise(name, o, C, { whole = false, from = 'o' } = {})`: E.advise(name, options, names, { whole, from }): warn once about a likely misspelling during development. names is an array of known options or a class that reads them (from 'o' by default). whole warns about every unknown option.

## 2. Pixel primitives

- `E.px`: the pixel primitives: px.rect, px.line, px.dot, px.disc, px.poly, px.sprite, ... (each snaps to whole pixels)
- `px.blend(g, a, mode, fn)`: draw fn() at alpha a (stepped, like PS1 hardware) with a blend mode: 'normal', 'add', 'multiply', 'screen' (E.style.trans = 'dither' dithers instead)
- `px.col(g, c)`: c: any CSS colour, or E.hex's [r, g, b]
- `px.ddisc(g, cx, cy, r, c, a, wx = 0, wy = 0)`: soft disc that fades toward its edge (glows, smoke, dust): stepped alpha rings, or dithering in 'dither' style
- `px.disc(g, cx, cy, r, c)`: a filled circle
- `px.dot(g, x, y, c)`: one pixel
- `px.ell(g, cx, cy, rx, ry, c)`: a filled ellipse
- `px.glow(g, e = 1)`: GPU lighting: what follows glows (0..1). No effect in Canvas mode, so call it freely.
- `px.line(g, x0, y0, x1, y1, c, w = 1)`: a line w pixels thick, no smoothing
- `px.poly(g, pts, c)`: a filled polygon through [[x, y], ...]
- `px.polyDither(g, pts, c, a, wx = 0, wy = 0)`: translucent polygon: a = 0..1 opacity (stepped alpha, or a dither pattern in 'dither' style). wx/wy = world pixel offset for the pattern
- `px.rect(g, x, y, w, h, c)`: a filled rectangle, snapped to whole pixels
- `px.reset(g)`: forget the color cache (after drawing on g with the canvas API directly)
- `px.sprite(g, spr, x, y, flip = false)`: draw a sprite with its top-left corner at buffer pixel (x, y). flip mirrors it left-right; or o: { flip, rot (radians: turned about its center in whole pixels, cached in `steps` steps a turn, 16 by default), steps, scale (nearest-neighbour) }
- `E.sprite(rows, colors = {}, scale = 1)`: Pixel sprite written as strings. Each character is one pixel; colors maps a character to a hex color; '.' and ' ' are transparent. scale (whole number) enlarges each pixel. const COIN = E.sprite(['.yy.', 'yYYy', 'yYYy', '.yy.'], { y: '#f0b020', Y: '#fff0a0' }); Draw it with r.sprite(x, y, z, COIN) (depth sorted) or px.sprite(g, COIN, sx, sy).
- `E.style: trans`: Translucency style. 'alpha' (default, PS1 / N64 / SNES color math): real transparency in 1/8 steps, plus blend modes. 'dither' (NES, Game Boy, Genesis look): ordered-dither patterns. Set E.style.trans = 'dither' for the older look. gait: true gives every E.Humanoid of the game the natural walk and run (its state's gait: section 11).

## 2b. Sprite frames, turns and swaps

- `E.anim(frames, fps = 8, o = {})`: frames to play: anim([spr1, spr2, spr3], fps = 8, { loop: true, pingpong: false }), or anim(sheet, 8, { frames: 4 }) for several frames side by side in one sprite's rows. Draw it with r.sprite(x, y, z, a, { t }) (t: its clock, seconds; the game's time by default); a.frame(t) is the sprite at time t, a.index(t) its number, a.duration one play (seconds)
- `E.recolor(spr, map)`: a copy of a sprite with its colors swapped (palette swaps: the second player, a hurt flash, a stronger enemy): recolor(spr, { '#3a8a4a': '#8a3a4a', h: '#e0b040' }), each key a color or one of the sprite's own characters

## 3. Views (projections)

- `E.VIEWS: iso, topdown, side, overhead`: the ready-made views: iso (yaw 45, pitch 30), topdown (80), side (0) and overhead (90, scale 1: world x/y = screen pixels); new E.Game({ view: 'iso' }) and game.setView('side') take their names. One of your own joins them by its name: E.VIEWS.street = new E.View('street', 'Street', 0, 25, 1.5)
- `E.VIEW_ORDER: iso, topdown, side`: the order game.nextView() cycles through when a game doesn't set game.views ('overhead' is left out)
- `new E.View(id, label, yaw, pitch, scale = 1, zBoost = 1) → view`: new E.View(id, label, yaw, pitch, scale, zBoost): an orthographic camera (degrees; scale = screen pixels per world unit; zBoost stretches heights)
- `view.depth(x, y, z = 0)`: true camera depth: use it to sort parts inside one object
- `view.groundDirToScreen(dx, dy)`: the other way: the push of the stick on screen that sends a body that way over the ground: input.hold('move', view.groundDirToScreen(1, 0)) walks a test's hero east in any view
- `view.label`: its name for people, in the player's language where the engine has a line for it (engine.view.<id>: the standard views'); a label of a view's own stays as given
- `view.order(x, y, z = 0)`: painter's order for whole objects standing on the ground
- `view.p(x, y, z = 0)`: world -> projected screen pixels (not yet camera-relative)
- `view.screenDirToGround(dx, dy)`: a direction the player pushed on screen (x right, y down) -> normalized ground direction
- `view.set(yaw, pitch, scale = 1, zBoost = 1)`: change the angles and scale in place (game.setView and rotateView use their own copies); returns the view
- `view.toGround(sx, sy)`: projected screen point -> ground point (z = 0). null in side view
- `view.ax`, `view.ay`: screen x = ax * x + ay * y (the projection's first row)
- `view.bx`, `view.by`, `view.bz`: screen y = bx * x + by * y + bz * z (the second row; bz < 0 lifts things up the screen)
- `view.dx`, `view.dy`, `view.dz`: the direction toward the camera, for true depth (view.depth)
- `view.fx`, `view.fy`: the ground direction that points at the camera (the front of a wall faces it)
- `view.id`: its name ('iso', or yours)
- `view.inv`: the inverse of the ground projection (screen -> ground at z 0), null in side views
- `view.isSide`: a side view (pitch 1 or less: x right, z up, y is depth)
- `view.isTop`: looking straight down (pitch 89 or more)
- `view.pitch`, `view.yaw`: the same angles in radians
- `view.pitchDeg`: the tilt, 0 side view to 90 straight down
- `view.scale`: screen pixels per world unit
- `view.yawDeg`: the turn about the up axis, degrees (0: north is up the screen; iso is 45)
- `view.zBoost`: how much heights are stretched on screen (1 = true)
- `E.charView(view)`: the view a rig in `view` is drawn from (the sprite-like angle above; the view itself outside pitch 40-89)

## 4. Screen

- `E.RES: nes, snes, gb, gbc, gba, genesis, md, pce, n64, ps1, wide`: classic console resolutions for new Game({ res: 'snes' }) (width x height in pixels)
- `game.screen.clear`: true when the game's bg is null (or 'transparent'): the buffer and the canvas are cleared instead of filled, so a picture under the canvas shows through the game's (a 3D world drawn by my-3dworlds/engine/my-3dworlds.js)
- `game.screen.clientToScreen(cx, cy)`: browser client coords -> projected screen pixels (same space as view.p)
- `game.screen.memory`: true while the frame is drawn in memory (section 4b); false: on the browser's canvas
- `game.screen.resize()`: fit the buffer to the canvas again (on window resize; after changing sizing options, setOptions does it)
- `game.screen.setOptions(o)`: change sizing at runtime, e.g. { minH: 400, maxW: 1080, maxH: 660 } to pull the camera back
- `game.screen.setScale(v)`: how a fixed resolution fills the screen: 'sharp' | 'fill' | 'auto' (see scale)
- `game.screen.H = 200`, `game.screen.W = 320`: the buffer's size in game pixels
- `game.screen.OX = 0`, `game.screen.OY = 0`: the letterbox margins on the canvas, in canvas pixels
- `game.screen.S = 3`: the whole-number scale up to the canvas
- `game.screen.buf`: the low-resolution buffer the game draws into (W + 2 by H + 2 pixels; null when headless, a stand-in when a headless game draws: o.draw)
- `game.screen.canvas`: the page's canvas (null in a headless game); o: the sizing options (the game's o)
- `game.screen.ctx`: its 2D context (r.ctx is the same)
- `game.screen.dpr = 1`: the device pixel ratio used (at most 3)
- `game.screen.filter = 'clean'`: 'clean' | 'scanlines' | 'crt', drawn over the picture as it is presented, never on the buffer, and not under a test harness (navigator.webdriver). game.settings.filter sets it
- `game.screen.fx = 0`, `game.screen.fy = 0`: its sub-pixel part (0..1, applied when presenting)
- `game.screen.ix = 0`, `game.screen.iy = 0`: the camera's whole-pixel offset this frame
- `game.screen.listeners = []`: functions called after every resize
- `game.screen.portrait`: true while the screen is taller than wide (a phone held upright)
- `game.screen.scale = 'auto'`: how a fixed resolution fills the screen: 'sharp' (whole-number scale, every pixel the same size, black bars unless o.expand grows the picture into them), 'fill' (the largest fit, pixels a device pixel apart in size) or 'auto' (fill on high-density screens, phones and tablets, where that difference can't be seen; sharp elsewhere). game.settings.scale sets it

## 5. Input

- `new E.Input(screen, map, signal) → input`: signal: an AbortSignal that removes every listener this adds (game.dispose()). A screen without a canvas (headless) gets no DOM listeners: input comes from press(code), release(code), tap(action) and hold(action, on)
- `E.Input.DEFAULT { attack, dash, skill, jump }`: top-down / isometric action (Zelda, Diablo): Space dashes, J or click attacks
- `E.Input.MENU`: the moves and the menu's keys alone: a game's own preset starts from it ({ ...E.Input.MENU, fire: [...] }), so the Controls screen lists only the actions it reads (not DEFAULT's attack, dash, skill and jump)
- `E.Input.PLATFORMER { jump, attack, dash, skill }`: side-scrollers (Mario, Mega Man): Space / Z / K jump, X / J attack or shoot, Shift / C dash
- `E.Input.SHMUP { fire, bomb }`: shoot-'em-ups (1942, Gradius): Space / Z / J fire (hold for autofire), X / K bomb
- `E.Input.THIRDPERSON { sprint, jump, crouch, interact, attack, block, dodge, use, map }`: third-person action and stealth (Assassin's Creed, Metal Gear): WASD / stick move, Shift sprint, Space jump and parkour, C crouch (a toggle; never Ctrl beside WASD, where Ctrl+W closes the tab: D112), E interact, J attack, K block, L dodge, Q use, M map. Pad: A jump, B crouch, X attack, Y interact, LB block, RB dodge, LT use, RT or L3 sprint, Back map
- `E.Input.halfKeys(preset, side)`: a preset for half a keyboard ('left' or 'right'): its moves and menu keys, the preset's other actions on its buttons in order, and the preset's gamepad codes (Input.halfKeys(Input.SHMUP, 'right') -> fire on . and Numpad 1, bomb on /). A preset's own halves come first: preset.halves = { left: { pass: ['KeyR'] }, right: { pass: ['KeyL'] } } (an action a menu reads beside confirm would take confirm's F otherwise)
- `E.Input.slots(preset, o = {})`: a layout with quick slots (docs/CONTROLS.md, Quick slots and the wheel): a copy of a preset in which the d-pad's four leave the moves for slot1 to slot4 (up, right, down, left: clockwise from the top), which the number keys 1 to 4 press too (a digit the preset already uses stays its own; o.keys false: no digits). The left stick and the keys move as before, and the engine's menus, dialogs and Shell screens go on answering to the d-pad (input.nav, input.dpad). What a slot readies is the game's, and readying a thing never uses it: const game = new E.Game({ input: E.Input.slots(E.Input.THIRDPERSON) }); if (game.input.pressed('slot2')) ready = 'bow'; Two at one keyboard go without the keys (the number keys are a half's start and join: Input.halfKeys gives a half no slot key); a pad keeps its d-pad's four
- `input.anyPressed()`: any action pressed this step (title screens: "press any button")
- `input.assist`: true while the player plays by touch (lastDevice 'touch') and Settings, Touch assists is on (the default): the time for a game's touch assists (an attack or a shot by itself, the throttle held, aim nudged onto a target). Never true on a gamepad, keyboard or mouse, so an assist gated on it leaves their play as it is
- `input.bindButtons(root)`: wire every element with data-act="<action>" inside root to the action
- `input.bindings`: the player's bindings over the preset: { action: { keys: [codes], pad: [codes] } } (game.settings.bindings keeps them)
- `input.bound(a, device = this.lastDevice)`: does action a have a key or button on that device ('keyboard': a key or a mouse button; 'mouse': a mouse button or the wheel; 'gamepad'; 'touch': a touch button)? A prompt for one that has none can point to the menu instead
- `input.buffered(a, win = .15)`: was it pressed within the last `win` seconds and not yet consumed? (input buffering)
- `input.clear()`: Release all devices and discard buffered input on focus loss or a modal transition.
- `input.clicked()`: where a click or tap on the canvas landed, in screen pixels [x, y] (the HUD's space: r.W, r.H), during the step after it lifted within 12 CSS px of where it pressed; else null. A tap is its own finger's: that pointer went down and came up, whatever other fingers did meanwhile (the stick's thumb landing, steering or lifting, a touch button let go). A press that drags away is none, the stick's thumb steering too, and a finger that strayed past 12 px is none though it comes back, as on a phone (a mouse's click is a browser's: lifted near where it pressed, wherever it went between); a finger on the stick's half lifted unmoved is a tap. Menus and dialogs answer to it; a HUD button of your own can: if (hit(input.clicked())) ...
- `input.codeLabel(code, short = false)`: a code as a person reads it: 'W' (or the keyboard's own letter there), 'Space', '↑', 'Left click', and a gamepad button by its symbol on the controller in use ('A', '✕', 'B'...; glyphs picks the family). short: true, the form for a small badge ('LMB', 'Spc', '↑' for the d-pad's; one with words in it a line, engine.key.short.mouse0)
- `input.consume(a)`: mark a buffered press of action a as used, so buffered(a) is false until the next press
- `input.consumeAll()`: forget every pending press (after closing a menu or dialog, so the same press does not also attack; the pad cursor's ✕ too, so its release clicks nothing)
- `input.cursorSnap(points, radius = 14)`: points the pad's cursor eases onto when the stick lets go near one ([[x, y]] or { x, y }, screen pixels; null: none), within radius pixels
- `input.down(a)`: is the action held right now?
- `input.dpad(a, how = 'pressed')`: the d-pad's own button for a direction ('up' | 'down' | 'left' | 'right') where the layout gave the d-pad to quick slots (dpadSlots; in any other layout the moves have it, and this is false): pressed this step, or with how 'down' held. The engine's menus, dialogs and Shell screens read it beside the moves, so the d-pad drives them whatever it readies in play, and nothing a menu suppresses hides it
- `input.drag()`: how far the touch stick's finger moved since the last step, in screen pixels [dx, dy] (the HUD's space), or null while no finger holds it: to steer one to one (a shooter's ship follows the thumb) instead of by the stick's direction
- `input.feed(type, x, y, o = {})`: a pointer event in screen pixels, as the browser's would give: feed('down' | 'move' | 'up', x, y, { touch: false, button: 0 }) (a test's or a bot's mouse and fingers: clicks and pans follow), or feed('zoom', x, y, { k: 1.1 }): a wheel's notch or a pinch about that point, or feed('swipe', x, y, { dir: 'left' }): a flick that began there (swipe() reads it next step)
- `input.hit(boxes, p = this.pointer())`: which of a HUD's boxes ([x, y, w, h] or { x, y, w, h }, screen pixels) a point is over: its index, or -1. p: the pointer (the mouse, or the pad's cursor) by default; hit(boxes, input.clicked()) the one clicked or tapped
- `input.hold(a, on = true)`: hold an action down (on) or let it go (false), as its key would; hold('move', [x, y]) pushes the stick that way on screen (view.groundDirToScreen gives the push for a way over the ground), hold('move', false) lets it go
- `input.label(a, device = this.lastDevice, o)`: the key or button to show in a prompt for action a, on the device the player used last (or the one named: 'keyboard' | 'mouse' | 'gamepad' | 'touch'), with their bindings: input.label('jump') -> 'Space', '✕' (or 'A' with Xbox symbols). o: { short: true } the form for a small badge ('LMB', 'Spc'), all: true every one it has there
- `input.layoutDevice`: the device the screen is laid out for: lastDevice, except while a press on the canvas can still be a tap and for the step that reads its tap, when it stays the one it was as the press landed (on the screen it landed on: a new scene or Shell screen is laid out for the device in use). A finger moved past a tap's reach (12 CSS px: a thumb steering, no tap though it comes back), or one a newer press landed after (the latest that can still be a tap holds it) holds nothing; a mouse's press holds until it lifts (its click may come back). A layout sized by the device (a thumb's rows by touch: E.Menu's, E.Dialog's choices, a menu of the game's own) reads it, so a tap answers what was under the finger as drawn when it pressed and the rows grow after it; prompts read lastDevice
- `input.look()`: how far a finger that is not the stick's dragged this step, in screen pixels [dx, dy], or null: a camera's look on a touch screen (the left thumb on the stick, the right one turning the view)
- `input.mouseScreen()`: mouse position in projected screen pixels, or null
- `input.move()`: movement intent in screen directions: x right, y down, length <= 1
- `input.moveLabel(device = this.lastDevice)`: the move keys or stick as a prompt names them, on the device used last (or the one named): 'WASD', '↑↓←→', 'L stick', the touch screen's 'Stick'
- `input.nav(a, delay = .3, rate = .08)`: a menu's direction: repeat(a) for 'up' | 'down' | 'left' | 'right' (pressed, then repeating while held), and the d-pad's own button that way where the layout gave the d-pad to quick slots (dpad). E.Menu and E.Dialog read their cursor by it; a menu of the game's own does too: if (input.nav('down')) row++
- `input.padStyle()`: the controller family whose symbols label() shows: glyphs, or with glyphs 'auto' the one its name says
- `input.pan()`: [dx, dy] how far a drag moved this step, in screen pixels (the HUD's space): one finger on open ground, or a mouse's middle or right button; else null. E.Menu scrolls a long list under a finger by it
- `input.pinching`: true while two fingers pinch (a game's own one-finger drag waits for it: the pinch is not a pan)
- `input.pointer()`: the pointer in screen pixels [x, y] (the HUD's space): the mouse's, or the pad's cursor while it is in use (padCursor); null before the mouse has moved over the canvas
- `input.press(code)`: press a key or button code ('KeyJ', 'Mouse0', 'Pad0', 'Act:attack') as if the person did: scripted input, tests, bots
- `input.pressed(a)`: true only during the first update step after the press (menus, jumps, one-shot actions)
- `input.rebind(a, device, code)`: bind action a to one code for a device ('keys' = keyboard and mouse, 'pad' = gamepad), in place of that device's codes: input.rebind('attack', 'keys', 'KeyF'). Returns null when done, the action that already uses the code (nothing changes: free it first), or 'reserved' for the codes the menus keep (Escape, Enter, F keys, Start, the d-pad). The arrow keys and the d-pad always move as well
- `input.rebindable(a, map = this.preset)`: can the player rebind action a? Every action but the menu's (start, pause, confirm, cancel: they are how a player gets back to the menu), and those the game hides with new E.Game({ menu: { controls: { a: false } } })
- `input.release(code)`: let go of a code pressed with press()
- `input.released(a)`: true only during the first update step after the action was let go
- `input.repeat(a, delay = .3, rate = .08)`: pressed, then repeats while held (after `delay` s, every `rate` s): menu cursors, puzzle pieces
- `input.resetBindings()`: forget the player's bindings: every action back to its preset's codes
- `input.rumble(strength = .5, seconds = .15)`: shake the gamepad: strength 0..1 for seconds (scaled by rumbleScale; nothing where the controller can't). Returns true when it rumbled
- `input.screenPoint(cx, cy)`: browser client coords -> screen pixels [x, y] (the HUD's space, with no camera), or null without a canvas
- `input.setPointer(x, y)`: put the pad's cursor at [x, y] in screen pixels (a game's cycling through hotspots)
- `input.stopRumble()`: stop a rumble now (pause, focus lost, unplugged)
- `input.suppress(a)`: Suppress a held action until the next tick (a HUD widget owns the pointer this step).
- `input.suppressCode(code)`: A widget owns this button; other devices bound to the same action still work.
- `input.swipe(take = false)`: a quick one-finger flick on the canvas (a touch screen): { dir: 'left' | 'right' | 'up' | 'down', x, y } (where it began, in screen pixels) during the step after the finger lifted, else null. take: true uses it up, so nothing else reads it this step. Swiping away is the touch standard's way out of what is temporary: E.Dialog skips its text, E.Menu cancels, game.note and the Shell's toast, card and screens go by themselves; a game's own canvas menu or banner reads it: if (input.swipe(true)) close(). A flick that begins on the move stick is the stick's: none here (E.Menu's cancel and E.Dialog's skip take it, where the game read no steer from the stick a moment before)
- `input.swipeOn(el, fn)`: a touch screen's flick on an element of the page's own (a dialog, a panel of HTML over the game): fn(dir) with 'left' | 'right' | 'up' | 'down', as swipe() reads one on the canvas. Returns a function that stops it
- `input.tap(a)`: press an action for one update step, as a quick tap of its key (scripted input, tests, an AI): pressed() and down() are true in the next step, released() in the one after
- `input.tick(dt, own = dt)`: advance input by one step: read the gamepad and turn presses since the last step into this step's pressed() and released() (the engine calls it every step: dt its clock's step, game time; own the player's own, which moves the pad's cursor at any game speed)
- `input.touchArea()`: where the touch buttons cover the screen, in screen pixels { x0, y0, x1, y1 } (the same space as r.W and r.H), or null while none show: keep a prompt or a box clear of it (a bottom E.Dialog does by itself)
- `input.touchButtons(actions, o = {})`: On-screen buttons for phones and tablets (shown on touch screens; the player's settings can show them always or hide them, put them on the left, and size them): input.touchButtons(['jump', 'attack'], { labels: { jump: 'A', attack: 'B' }, force, layout, slide }). layout: 'row' (the default; a row too long for the screen wraps upward), 'diamond' (up to four, as a pad's face: the actions in the order bottom, right, left, top), 'grid' (two columns), 'arc' (the first big in the corner, the rest round it, the circle widened so they never overlap); slide: true lets a finger slide from button to button (a fighter's punch to kick) instead of holding the first. The other half of the screen is a move stick (past halfway it presses up, down, left and right too, as a d-pad does: menus and ladders). START is the corner's menu button, top right: it opens the menu, or pauses a pausable scene into it (without the corner a START button there starts a title and pauses, as a gamepad's Start)
- `input.touchSet(a, label = null, show = true)`: one touch button as the moment changes: its label (TALK beside someone, NEXT in a dialog; null: its own) and whether it shows (false: nothing for it to do here). Cheap to call every step: input.touchSet('confirm', near ? 'TALK' : null, near || talking). In the row layout the others close up round a hidden one, so a button that comes and goes in play goes first in the row (the far end from the corner), where its coming and going moves no other under a thumb; one a thumb holds while another must not move (AIM and FIRE) stays shown and is relabelled instead
- `input.unbind(a, device)`: take away action a's codes for one device ('keys' or 'pad'); the arrow keys and d-pad stay on the moves
- `input.use(map)`: switch key layout at runtime: input.use(E.Input.PLATFORMER) or input.use('SHMUP'). The player's own bindings (bindings, set by rebind() and the Controls screen) are laid over it. Every preset (E.Input.DEFAULT, PLATFORMER, THIRDPERSON, SHMUP) has the moves (up, down, left, right) and the menu's actions (start, pause, confirm, cancel). The keys held stay held (down() in the new layout, not pressed() again), and a press no step has seen counts in it
- `input.value(a)`: how far action a is pressed, 0 to 1: a gamepad button by its travel (the triggers, even short of a press), a stick's direction (PadAxisUp ..., or up / down / left / right on the touch stick) by its push, any other code held 1
- `input.zoom()`: the camera zoom the player asked for since the last step, as a factor (1.1: 10% closer, .9: farther; 1: none): the wheel, - and = and a pinch, where the scene lets them zoom. The game applies it (game.zoomBy)
- `input.zoomPoint()`: [x, y] where the last zoom was asked for: the mouse pointer for the wheel, between the fingers for a pinch; null when the keys zoomed (about the screen's middle)
- `input.aimSource = 'move'`: what aims right now: 'move' | 'mouse' | 'pad'
- `input.clock = 0`: seconds of input time (the steps' dt added up)
- `input.deadzone = .18`: how far a gamepad stick moves before it counts (0..0.8)
- `input.dpadSlots`: true where that layout gave the d-pad's four to quick slots (E.Input.slots: its dpad is 'slots'), so they are no moves in play
- `input.glyphs = 'playstation'`: the gamepad's button symbols for label(): 'playstation' (the default: the standard is a DualSense) | 'xbox' (the Controller setting's other choice) | 'auto' (from the controller's name) | 'nintendo' | 'generic' (positions)
- `input.held`: the key and button codes down right now ('KeyD', 'Mouse0', 'Pad0', 'Act:jump')
- `input.invertMoveX`, `input.invertMoveY = false`: the move stick turned round (the Controller settings)
- `input.keysTo = null`: the other players' inputs the keyboard's codes go to as well (players sharing it, each with half its keys: game.players)
- `input.lastDevice`: 'keyboard' | 'mouse' | 'gamepad' | 'touch', the last one used (show the right button prompts)
- `input.map`: each action's codes ({ jump: ['Space', 'Pad0', 'Act:jump'] }); every action also answers to 'Act:<name>' (DOM buttons with data-act, tap, hold)
- `input.mouse`: { cx, cy } its page position, active once it has moved over the canvas, t the input clock when it last moved
- `input.names = null`: the actions' names on the Controls screen ({ attack: 'Sword' }; false hides one from rebinding: the game's menu.controls); onBindings(b): called with the player's new bindings (the game saves and applies them)
- `input.pad = 'any'`: the gamepad this input reads: 'any' (the first connected one another player hasn't: player 1's), an index (a joined player's own), or null (none)
- `input.padAim = null`: its right stick, or null when centered
- `input.padAxes = []`: the gamepad's raw axes
- `input.padCursor = false`: true gives the gamepad a cursor (a game the mouse plays: point-and-click, strategy): while the pad is the device in use, the left stick moves pointer(), ✕ clicks there (clicked()), the engine draws it; a scene's cursor: true sets it. setPointer(x, y) puts it somewhere, cursorSnap(points, radius) eases it onto things
- `input.padId = ''`, `input.padIndex = null`: the gamepad in use (null and '' without one)
- `input.padLost = false`: true for the step after the gamepad in use was unplugged (a pausable scene pauses)
- `input.padMove = [0, 0]`: the gamepad's left stick after the dead zone
- `input.padPrev = []`: which gamepad buttons were down at the last step
- `input.padValues = []`: each gamepad button's travel, 0 to 1 (the triggers; input.value reads them)
- `input.pinches = false`: true reads a pinch (zoom()) even where the scene doesn't zoom the camera: a game with a zoom of its own
- `input.preset`: the layout last given to use() (E.Input.DEFAULT, PLATFORMER, SHMUP or your own)
- `input.rumbleScale = .6`: vibration strength 0..1 (0 = off; game.settings.rumble sets it)
- `input.screen`: the game's screen (mouse positions are read through it)
- `input.steer = 'stick'`: 'stick' (a stick drawn under the thumb) or 'drag' (a finger anywhere on the screen but the buttons steers by drag(), with no stick drawn: a shooter's ship that follows the thumb)
- `input.stick = [0, 0]`: the touch stick's direction [x, y], length <= 1
- `input.stickDeadzone = .12`: the part of that radius a thumb moves before the stick counts (0..0.5)
- `input.stickId`: the pointer (finger) holding the touch stick
- `input.stickOn = false`: a finger is on it
- `input.stickRadius = 44`: how far (CSS pixels) a finger drags for full tilt
- `input.stickSide = 'left'`: 'left' or 'right', the half of the screen the stick lives on
- `input.touchEnabled = true`: false turns the touch stick off
- `E.assist`: the touch standard's assists (docs/CONTROLS.md): what makes up for a thumb on glass. Gate each on input.assist, so a gamepad, a keyboard or a mouse plays as before. Targets are { x, y } objects (bodies, foes) or [x, y] pairs, in the same space as the point given (world units, or screen pixels)
- `E.assist.aim(x, y, dx, dy, targets, o = {})`: aim assist: the direction (dx, dy) from (x, y) turned onto the target that lies nearest it within cone radians either side (default .35, about 20 degrees) and range, as a unit vector [dx, dy]; the direction given, made a unit, when none does (or [0, 0] for none). o: { cone, range }
- `E.assist.nearest(x, y, targets, range = Infinity)`: the target nearest (x, y) within range, or null: nearest(hero.x, hero.y, foes, 120) (a target with dead or hp <= 0 is skipped)

## 6. Pixel fonts

- `E.font`: Pixel fonts. 'normal' (default) is a 5x7 proportional font with lower case; 'tiny' is the 3x5 upper-case font. text(g, str, x, y, color, opts) where opts is an outline color, false, or { font: 'normal' | 'tiny', outline: '#0b0814' | false, shadow: '#000' (1 px drop shadow), gradient: ['#fff', '#8ad'] (top to bottom), scale: 1, align: 'left' | 'center' | 'right', wrap: maxWidthPx, lineGap, glyphs: false (✕ ○ □ △ in the text's colour, not the PlayStation buttons' own: prompts from input.label() draw them in theirs) } '\n' starts a new line. Returns { w, h } of the drawn block. title(...) draws big logo text. A letter the font lacks (Chinese, Cyrillic, Arabic, Hindi ...) is drawn with the device's font, a run at a time (section 6b): a line with letters written right to left is drawn whole, and in a box (wrap) starts at its right edge; in a language whose text needs the device's font (E.lang.big) lines are taller, to fit it.
- `E.font.covers(s, o)`: true when the font draws every letter of s itself (none from the device's font). opts: { font }
- `E.font.default`: the font used when none is named: 'normal' (5 x 7) or 'tiny' (3 x 5)
- `E.font.height(lines = 1, o, lineGap)`: the height in pixels of that many lines (with o's scale and font, and lineGap between them)
- `E.font.lineHeight(o)`: pixels from one line to the next
- `E.font.text(g, s, x, y, color = '#ffffff', o = '#0b0814')`: draw text at (x, y) (its top-left; align: 'center' or 'right' moves it) in color. o: an outline color, or { outline (a color; false: none; left out or true: dark), shadow, gradient, scale, align, wrap, font }; returns { w, h }
- `E.font.title(g, s, x, y, o = {})`: Big logo text for title screens: scaled glyphs with a vertical color gradient, an outline and an extruded 3D edge. title(g, 'CASTLE OF NIGHT', x, y, { scale: 3, colors: ['#fff6c8', '#ffd36a', '#e07a2a'], outline: '#1a0c10', depth: 3, depthColor: '#6a2a1a', align: 'center' })
- `E.font.width(s, o)`: width in pixels of the widest line. opts: a scale number or { font, scale }
- `E.font.wrap(s, maxW, o)`: split text into lines no wider than maxW pixels

## 6b. Languages

- `E.lang`: the player's language: the page's lines and translations, the language chosen, E.t's work (see the section's header)
- `E.lang.asked`: the address's ?lang=, or null
- `E.lang.available`: the languages the page has, its own first
- `E.lang.big`: true when the language's text needs the device's font (lines grow to fit it: section 6)
- `E.lang.choose(code)`: the player picks a language (the Language menu): kept under 'lang:' + the page's path, and the page starts again in it. Headless (no page to reload) it changes at once
- `E.lang.code`: the language shown ('en', 'es-419', or a test language)
- `E.lang.compare(a, b)`: names sorted in the player's language: list.sort(E.lang.compare)
- `E.lang.control(a)`: the key, button or touch label that does action a on the device in use (the latest game's input.label); set it to a function of your own for a game without E.Game's input
- `E.lang.date(d, o)`: a date in the player's language (o: Intl.DateTimeFormat's)
- `E.lang.dir`: 'ltr' | 'rtl', the language's direction (set it where text is drawn: the fonts and E.Dialog do)
- `E.lang.engine(lines)`: an engine part's own lines (my-3dworlds' or a module's), English by id: engineLines() lists them with the rest
- `E.lang.engineLines()`: the engine's own lines by id, in English: put them in the page's game-lines block (tools/lines.mjs does) for the translation step to translate the menus with the game
- `E.lang.fake(line, max, code = this.code)`: a test language's line, made from the game's own before its blanks are filled: accented and longer in brackets (en-XA, exactly max wide when there is one), Chinese characters without spaces (zh-XC), Arabic letters (ar-XB)
- `E.lang.fillPage(root = typeof document !== 'undefined' ? document : null)`: HTML in the page with data-line="id" gets its line (and the direction); call it once the page has loaded
- `E.lang.has(id)`: true when the game's lines (or the engine's) have this id
- `E.lang.keys(text)`: text a game draws itself (not a line) with its {key:action} tags filled: E.font.text(g, E.lang.keys('{key:jump} to jump'), ...) shows the player's own key or button for it, on the device used last
- `E.lang.letters(s)`: whole letters in s, tags left out (a Chinese, Japanese or Korean character is one)
- `E.lang.list(a, o)`: a list joined in the player's language: list(['Pip', 'Vex', 'Lynx']) is 'Pip, Vex, and Lynx' in English
- `E.lang.load(o)`: read the page's two blocks and choose the language (the first E.t does it; call it again after changing them). o, in place of the page and the address (Node, tests): { lines: a game-lines object, translations, lang }
- `E.lang.name(code)`: a language's name in that language, for the Language menu: Español latinoamericano, 繁體中文
- `E.lang.num(n, o)`: a number in the player's language: num(12500) is 12,500 in English, 12.500 in German (o: Intl.NumberFormat's)
- `E.lang.offer()`: true when the Language menu should offer a choice: the page has two languages or more and the address names none (with ?lang= the hub's own menu is in charge)
- `E.lang.pick(available, asked = this.asked, quiet = false)`: the language to show among available: asked (?lang=), then the player's saved choice, the browser's languages, the game's own. A code matches in full, then the same language in the same writing, then the same language (a browser set to zh-TW gets zh-Hant before zh-Hans; es-MX gets es-419). quiet: neither storage nor the browser (Node, tests)
- `E.lang.pieces(line, by)`: what a typewriter reveals one step at a time: whole letters (whole words in Arabic script), a {tag} one step of its own. by: 'grapheme' or 'word' to choose
- `E.lang.source`: the game's own language (its game-lines block's)
- `E.lang.sourceLength(text)`: the original line's letter count for text E.t gave in another language (E.Dialog types it over the original's time), or 0
- `E.lang.t(id, values, fallback)`: a line in the player's language: E.t('hud.lives', { count: 3 }). values fill its {blanks} (a number in the language's format, wrapped in Unicode isolates in a right-to-left language, with a sign or a % beside it and values side by side or over a ' / ': LANG_RUNS); {count} picks a plural form ({ zero, one, two, few, many, other }); {key:jump} is the key or button that does jump on the device in use; other tags ({c=#hex}, {w=.5}) stay for E.Dialog. A translation missing, empty or broken shows the game's own line (Critical), an id in neither the game's lines nor the engine's shows fallback, else the id itself
- `E.lang.test`: true in a test language (en-XA, zh-XC, ar-XB)
- `E.lang.upper(s)`: capitals in the player's language (Turkish i is İ)
- `E.lang.width(line)`: a line's width for max: whole letters, a Chinese, Japanese or Korean character counting two; tags count nothing
- `E.t(id, values, fallback)`: E.t(id, values): E.lang.t, a line in the player's language

## 7. Lighting

- `game.lights.add(x, y, z, radius, intensity = 1, o)`: radius in world units; intensity ~0.5..1.5. opts: { color: '#ffaa55' (both lightings), shadow: true (GPU lighting: walls and casters block it) }
- `game.lights.caster(x, y, r, top)`: something that blocks light (GPU shadows): a cylinder of radius r from the floor up to height top
- `game.lights.heat(x, y, z, width, strength = 1)`: heat shimmer above a point (GPU only). width in world units, strength ~0.5..1.5
- `game.lights.on`: true when the canvas lighting draws this frame: enabled, or standing in for GPU lighting the game turned on that can't draw (no WebGPU, still loading, a side view); gpu.fallback = false keeps such a frame unlit
- `game.lights.refresh()`: rebuild the darkness bands after changing dark, levels or glow (lights.dark = [r, g, b]; lights.refresh())
- `game.lights.render(r)`: darken the frame by the lights (the renderer calls it after the queue, when enabled)
- `game.lights.ambient = .15`: how lit unlit places are, 0 (black) .. 1
- `game.lights.dark = [10, 6, 24]`: the color of darkness, [r, g, b]
- `game.lights.darkness = .9`: how dark the darkest places get, 0..1 (the smooth style, E.style.trans 'alpha')
- `game.lights.enabled = false`: false (the default) turns the canvas lighting off
- `game.lights.glow = [255, 200, 140, 0]`: the color, [r, g, b, a], where light is brightest
- `game.lights.glowAt = 1.7`: the light level (1 = fully lit) above which it glows
- `game.lights.levels = [.9, .7, .48, .26, .08, 0]`: the darkness of each lighting band, darkest first (dithered between them)
- `game.lights.list = []`: this frame's lights from add()
- `game.lights.screen = false`: true measures lights on the screen, not the ground (side views and PlatformMaps do it by themselves)
- `game.lights.tint = .32`: how strongly lights add their own color, 0..1

## 8. Particles

- `new E.Particles(game) → game.particles`: game.particles; game: its game
- `game.particles.add(p)`: add one particle { x, y, z, vx, vy, vz, life, max (seconds), g (gravity, > 0 pulls down), drag, bounce (0..1), kind: 'dust' | 'spark' | 'bit' | 'ember' | 'ring' | 'text', color, size }; returns it, or null when full
- `game.particles.bits(x, y, z, n, colors)`: n pieces of debris that fly, fall and bounce (colors: a list to pick from)
- `game.particles.draw(r)`: queue them for drawing (the renderer calls it)
- `game.particles.dust(x, y, z, n, o = {})`: n puffs of dust from (x, y, z) that drift and fade. o: { speed: 30, color, size }
- `game.particles.explosion(x, y, z, size = 1, o = {})`: a full explosion in one call: fireball, smoke, sparks, debris, shockwave ring, screen shake and flash, sound. explosion(x, y, z, size = 1, { debris: ['#6a5a4a'], sound: true, flash: true })
- `game.particles.fire(x, y, z, n = 6, o = {})`: fireball puffs for explosions and fire breath
- `game.particles.glints(x, y, z, n = 5, color = '#fff6c0', spread = 10)`: twinkling star glints for magic, treasure and pickups
- `game.particles.impact(x, y, z, size = 6, color = '#ffe070')`: a hit star at the point of impact: impact(x, y, z, size = 6, color)
- `game.particles.ring(x, y, r0, r1, color, dur = .35, z = 0)`: a ring on the ground growing from radius r0 to r1 over dur seconds (shockwaves, landings)
- `game.particles.smoke(x, y, z, n = 4, o = {})`: rising smoke puffs: smoke(x, y, z, n, { size, color, dark, light })
- `game.particles.sparks(x, y, z, n, dir = null, o = {})`: n bright sparks thrown from (x, y, z), every way or around angle dir (radians). o: { color, speed }
- `game.particles.text(x, y, z, text, color = '#fff2c4', o = {})`: floating number or word: text(x, y, z, '12', color, { scale: 2, bounce: true }) (bounce: lands and holds, Final Fantasy style)
- `game.particles.update(dt)`: move and age them by dt (the engine calls it every step)
- `game.particles.ground = null`: null (the floor is z 0), or (x, y, z) -> the floor's height under a particle (a side-scroller's platforms, a 3D level: my-3dworlds/engine/my-3dworlds.js sets it), asked again when a particle enters a new 8-unit cell
- `game.particles.list = []`: the live particles
- `game.particles.max = 900`: at most this many at once (add() skips the rest)
- `game.particles.textUnder = false`: false (a 'text' particle, a damage number, draws over every r.overlay of the frame), or true to draw them under the game's own overlays (its HUD, its windows: a word floating up from the world never covers an open window)

## 9. Renderer

- `r.H`: the screen's height in game pixels
- `r.W`: the screen's width in game pixels
- `r.actor(x, y, z, drawFn, o = {})`: Queue a character. drawFn(g, ox, oy) must draw with (ox, oy) as the projected position of world point (x, y, z). The engine adds outline, rim light, hit flash, afterimages and x-ray silhouettes. opts: {outline=true, rim=true, flash=false, alpha=1, xray=false, ghost:{color, life, alpha, owner}, hides, top, bias, every, key, own, large, emissive (it stays bright under lighting, as r.queue's)}
- `r.actor({ xray })`: true shows the actor's hidden part (a translucent tint with a 1-px outline, r.xrayColor and r.xrayOutline; a checker in E.style.trans 'dither') wherever a wall, a prop or shape at least chest high, or anything queued with hides is drawn in front of it (not one rising less than E.HEIGHTS.level, 8, above its feet: the roof it stands on, a cut-down wall); xray: { color, outline (false: none), actors } picks the colors, and with actors: true other bodies drawn in front hide it too (a hero lost in a crowd keeps his shape)
- `r.actor({ hides })`: true: this actor counts as an x-ray occluder even when no x-ray actor asked for actors
- `r.actor({ top })`: its top's height, as r.queue's: one under the other's knees (-99, say) hides nobody (whom a hero has hold of, or up over his head)
- `r.actor({ ghost })`: ghost.owner (any {x, y, z}, usually the actor itself) keeps its afterimages sorted behind the live body
- `r.actor({ every, key })`: every: n, key (any object, the character's own): its finished image is drawn again for n - 1 frames before drawFn runs again, at the place it is now (a background character animating at a lower rate, as classic games' townsfolk do: a phone's frame keeps the time for the ones that matter), a crowd's in turns; not while it flashes, with a ghost, x-ray or GPU lighting
- `r.actor({ own })`: true: its drawing rubs out or tints what it finds (clearRect, 'source-atop', pixels read and put back), so g is always a picture of its own. Left out, one with no outline, no rim and nothing else to be made of it is handed the frame itself, which is quicker: what it rubbed out there would be the floor, and whoever stands behind it
- `r.actor({ large })`: true gives it a 768 by 768 image of its own with 512 pixels above the feet. Its feet may be that much farther out of the frame, without moving its place in the queue (a rider up on a giant at close zoom)
- `r.actor({ wrap })`: [w, h], as r.sprite's: a world that wraps round shows the actor across each edge it crosses
- `r.actor({ footprint })`: [x0, y0, x1, y1], as r.sprite's: the ground under one wider than a cell, up on wall blocks or on a hill: the next block would cover an end of it (rig.footprint: a rider's board, a man flat on his belly)
- `r.actorNow(x, y, z, drawFn, o = {})`: draw an actor at once, over what is drawn so far, not sorted by depth (a pass of the game's own: a body falling into a void painted over the level), with r.actor's options (outline, flash, alpha, ...)
- `r.ahead(fn, o = {})`: pictures made ahead: r.ahead(fn, { x, y, z, zoom, ms }) runs fn(r), the drawing of a place the player is about to come to, or of a part of it, for the pictures that needs and for nothing else: the floor's squares, wall blocks, shapes and props are made and kept, as they are in play, and none of it is seen, lit or sorted. x, y, z: the point the camera will look at there; zoom: its zoom (the one now); ms: how long it may take (3). What there was no time for is left, and ahead returns false: ask again in the next frame's draw, until it says true (each call makes one picture at least). For a scene with time to spare, a title or a menu: the way in is then a frame like any other. fn may draw whatever it draws in play, and must move nothing, as ever; its actors are left out, being drawn anew every frame. Give a large place in parts, a fn for each, so that no frame walks the whole of it. A game's own picture, painted when it is first drawn, asks r.late first. What fn throws, ahead throws
- `r.bh`: the buffer's height (H + 2)
- `r.box(g, x0, y0, z0, x1, y1, z1, top, side)`: extruded box prop (crate, pedestal, table). Call inside a queue fn with its g.
- `r.bw`: the buffer's width (W + 2: a pixel of margin each side for the sub-pixel camera)
- `r.ctx`: the low-resolution buffer's 2D context: draw on it with E.px
- `r.decal(fn, o)`: draw on the floor before the queue. opts.emissive (0..1) makes it glow under GPU lighting
- `r.depthMark(x, y, z = 0, color = '#ffe08a')`: in a side view of a tile map (section 13g): an arrow in the earth under a body at (x, y, z) that says which way it stands from the line everybody seems to stand on: up, farther into the picture (push up to reach it), down, nearer. A second and a third for every two cells more; nothing for one that is on the line, nor in any other view. Call it in draw, before the HUD
- `r.glowDisc(g, cx, cy, rad, color, a)`: a glow drawn at once, in screen pixels, inside a queue or an overlay: r.glowDisc(g, px, py, radius, color, a), a 0..1; a world point's pixel is r.w(x, y, z). From a cache: additive light rings (alpha style) or a dithered disc (dither style)
- `r.groundArc(x, y, r0, r1, a0, a1, color, alpha = 1, z = 0, g = this.tgt)`: a band of a ring on the ground from radius r0 to r1 and angle a0 to a1 (radians): melee telegraphs, sight cones
- `r.groundDisc(x, y, rad, color, alpha = 1, z = 0)`: a dithered disc lying on the ground (radius in world units, z its height): shadows, auras, area attacks
- `r.groundPts(x, y, rad, n = 18, z = 0)`: n screen points round a circle of radius rad on the ground at (x, y), height z: the outline of a ring or a fan
- `r.groundRing(x, y, rad, color, alpha = 1, z = 0)`: a ring lying on the ground (radius in world units)
- `r.late`: ask it just before painting a picture that is then kept: true in a drawing run by r.ahead once its time is up (leave it for the next frame); false in any other
- `r.marker(x, y, z = 0, o = {})`: an objective marker over a world point: a bobbing diamond (and its label) while it is on screen, an arrow at the screen's edge pointing to it while it is off (offscreen: false hides it then). o: { label, color: '#ffd040', offscreen: 'arrow', font: 'tiny' (the label's; 'normal' reads from a sofa) }
- `r.overlay(fn)`: draw fn(g) on top of everything, in screen pixels (HUD, dialog, menus)
- `r.ppu`: pixels per world unit on the ground here: the view's scale times the zoom (iso 1.41, the others 1.5, overhead 1, at zoom 1). Rigs, maps and props grow with it; a sprite's pixel is a screen pixel at zoom 1 unless drawn with world: true
- `r.prop(name, x, y, z, o = {})`: set dressing from E.prop: r.prop('torch', x, y, z, { size, color, flip, light: true, halo: true, bias, hides, footprint }) feet on the world point; flames animate and glow. light: true also adds a warm light to game.lights. A prop at least chest high (E.HEIGHTS.chest, 22: a pillar, a statue, a lamp) drawn in front of an x-ray actor shows the actor's silhouette through it; a lower one (grass, a crate, a barrel) doesn't; hides: true or false says so.
- `r.queue(x, y, z, fn, o)`: queue a depth-sorted draw. fn(g) draws into g. opts: {bias, occluder, hides, xray, emissive, solid (hides a glow behind it), footprint, box, top} occluder: a wall (x-ray silhouettes show through it, it sorts as a block). hides: only lets x-ray silhouettes show through it (props, sprites, bodies), nothing else changes. gives: scenery: in a side view it gives way where it stands nearer the eye than the cut (section 13g; an occluder, what hides and what has a footprint do unasked; false: it stays). box: [x0, y0, x1, y1], what it covers in buffer pixels: an occluder joins the x-ray only where its box meets a silhouette (without one, a 48 x 140 box round its foot: give a long wall its box); top: its top's height (one under the knees hides nothing). It sorts by its one point (x, y, z): a long thing that other things stand along sorts wrong somewhere: queue it a cell-long piece at a time (r.shape does so with a long solid)
- `r.shadow(x, y, rad, alpha = .5, color = '#0c0818', z = 0)`: soft contact shadow under a character: a cached dithered ellipse, correct for the current view. z = height of the surface it falls on (0 = floor; the top of a block or platform otherwise)
- `r.shape(id, x, y, z = 0, o = {})`: Queue a shape standing at (x, y, z), feet on the point, depth sorted like an actor: r.shape(id | entry, x, y, z, o). It sorts by that point. A long solid (map.solid, map.fixture: drawn with its own o) that no one point can sort, a door's leaf beside its far end, a fence, a counter, is sorted slab by slab along itself, so any number of bodies before it and behind it are drawn right at every turn of the view (on the floor; up on a wall block, most of them: section 21g); but whole when its o has a bias, or it is drawn with a flash, see-through or x-ray. o: { facing (radians, where its front points; default PI/2, south, as written), scale, mats: { slot: material }, flip (mirror it x to -x before facing), params (a generator's: { h: 30 }), bias, hides (x-ray silhouettes show through it: by default when it stands at least E.HEIGHTS.chest, 22, high), footprint, light (add its lights to game.lights), shadow (default true), charView (default true: steep views draw it from the characters' lower angle), flash, alpha, xray }
- `r.shows(x, y, z = 0, h = 16, at = this.cut)`: is what stands at (x, y, z) in the picture as far as walls go? In a side view of a tile map (section 13g) not where one stands between it and the line, whichever way: a name, a bar or a sign over it would hang on a wall. In every other view yes. h: how tall it is (16); at: the line it is asked for (the one being drawn; between two frames of a split screen, a viewport's own: viewport.cut)
- `r.sightCone(obs, o = {})`: an observer's view on the ground: a dithered fan fov wide (radians) about its facing, out to range, cut short where the map hides a body's chest (map.ray, the height rules), draped over the ground below. o: { range: 120, fov: 1.6, facing, map, eye, color: '#ffe080', alpha: .3, rays }. Call it in draw (it is a decal: under walls and bodies)
- `r.sky(colors, o = {})`: background of dithered color bands, top to bottom: r.sky(['#0b1030', '#3b2d6b', '#e0806a']). Call first in draw.
- `r.sprite(x, y, z, spr, o = {})`: Queue a pixel sprite (from E.sprite) standing at world point (x, y, z). Depth sorted like an actor. opts: { flip, anchor: 'bottom' (feet on the point, default; E.shapeSprite's: its own feet) | 'center' | 'top', glow: 0..1, bias, flash, outline, alpha, xray, ghost (the last five use the actor path), t (an E.anim's clock: spr may be one), rot (radians, about its center: anchor 'center' unless given), steps (16), scale, world: true (it grows with the view's scale, as rigs and maps: r.ppu pixels a unit), wrap: [w, h] (a world that wraps round: a copy across each edge it crosses; w alone wraps x) }
- `r.starfield(o = {})`: scrolling star dots for space and night skies. opts: { count: 70, speed: 30 px/s, dir: 'down' | 'up' | 'left' | 'right', colors, layers: 3, seed }
- `r.text(str, x, y, color = '#ffffff', o)`: HUD text in screen pixels, drawn on top and never lit: r.text('SCORE 120', 4, 4, '#fff', { align, scale, outline })
- `r.textAt(x, y, z, str, color = '#ffffff', o = {})`: text floating at a world point (names, prompts): r.textAt(x, y, z, 'OPEN', '#ffe08a')
- `r.tgt`: current draw target for ground helpers (switches during GPU info and overlay passes)
- `r.view`: the view this frame is drawn in (the game's, with zoom and turn)
- `r.visible(x, y, z = 0, mx = 60, up = 30, down = 90)`: is a world point near the visible area (on a split screen: near the viewport being drawn)? margins in pixels (characters extend upward from their feet)
- `r.w(x, y, z = 0)`: world -> buffer pixel coords
- `r.cut = null`: in a side view of a tile map, the world y this frame is cut open at (section 13g); null in any other
- `r.game`: its game; items: this frame's queue (sorted by depth when the frame ends)
- `r.glowMask = true`: false lets emissive glows show over everything under canvas lighting (cheaper: the default keeps walls and bodies in front of a glow dark)
- `r.gpu = false`: true during a frame drawn with GPU lighting (draw code can check r.gpu)
- `r.ix`, `r.iy`: the camera's whole-pixel offset this frame (a world point is at r.w(x, y, z) on the buffer)
- `r.outline = '#140c1c'`: the color of the 1-pixel outline round every actor
- `r.rim = '#ffe2b8'`: the rim light's color on actors' lit edges
- `r.rimAlpha = .28`: its strength 0..1
- `r.xrayColor = '#8fe3ff'`: the default color of x-ray silhouettes
- `r.xrayOutline = '#e8fdff'`: the default 1-px outline round a silhouette's hidden part (null for none)

## 10. Game

- `new E.Game(o = {}) → game`: new E.Game({ canvas, view, views, res, expand, input, bg, step: 1 / 120, loop: true, headless: false, menu, fullscreen: 'tap', corner: true, backGesture: true, autoPause: true, live: false, id, pace, camera }). The standard features (section 10b) every game gets: menu, fullscreen, corner, backGesture, autoPause.
- `new E.Game({ res })`: a fixed resolution ('ps1' or [w, h]), whole pixels
- `new E.Game({ expand })`: true makes res the least the screen shows and grows the picture to fill the window, any shape, no bars (expand: { maxW, maxH } stops it growing there)
- `new E.Game({ bg })`: the color behind everything, or null: the canvas is clear, and the game draws its HUD and menus over a picture under it (a 3D world, my-3dworlds/engine/my-3dworlds.js)
- `new E.Game({ headless })`: no screen, renderer, sound or DOM input (tests, tools, a simulation in Node, where it is the default): scenes update and draw is skipped; drive it with advance() and input.press / release / tap / hold
- `new E.Game({ draw })`: true (headless): draw runs each advance on a stand-in renderer, its errors in game.errors
- `new E.Game({ loop })`: false makes a game in a page that runs only by advance()
- `new E.Game({ memory })`: false leaves every frame to the browser's canvases (by default a frame is drawn in memory: section 4b)
- `new E.Game({ menu })`: the pause, settings and controls screens ({ items, settings, controls, quit } adjusts them, false leaves them out)
- `new E.Game({ fullscreen })`: 'tap' (a phone goes full screen at its first tap and when a game starts, unless the player turned it off), 'button' (only when asked) or false
- `new E.Game({ corner, backGesture })`: corner: the menu and full-screen buttons (top right); backGesture: a phone's back steps back in the game first (false: it leaves the page)
- `new E.Game({ autoPause })`: a pausable scene pauses when the page is hidden or loses focus
- `new E.Game({ live })`: true: a world that never stops for one player (online, a shared screen): a pause opens the menus over it, the scene's update goes on (game.paused says a menu is up) and the menu holds that player's input back
- `new E.Game({ id })`: the name the player's settings are saved under (the page's path)
- `new E.Game({ pace })`: false draws every refresh of a fast display even when the frames can't keep up (by default it draws every other one, evenly), unless the player picks Frame rate 60
- `new E.Game({ camera })`: the camera of every scene without its own (a scene's camera option: the player's zoom, start)
- `game.H`: the screen's height in game pixels (W is its width)
- `game.W`: internal buffer size in pixels (HUD layout)
- `game.addPlayer(o = {})`: a player in now: { pad: index } (a gamepad) or { keys: 'right' } (the keyboard's right half; player 1 takes the left). Returns its input (null when four play already)
- `game.advance(seconds = this.o.step, o = {})`: run the game for `seconds` of real time in exact fixed steps, at once, without requestAnimationFrame: tests, tools and headless runs (advance(1) is 120 updates). o.draw: then draw one frame (not in a headless game). A headless game made with draw: true draws one frame each advance, on a stand-in renderer, so a draw error lands in game.errors (a test that catches what a player would see break). Returns the updates run
- `game.after(seconds, fn, o = {})`: run fn once after `seconds` of game time. Cleared on scene change, unless { keep: true } (a site's clock, a watcher of the whole game: it outlives scenes). Returns { cancel() }
- `game.aimAngle(from, o = {})`: where the player aims from a body on the ground ({ x, y }): an angle in radians, or null while nothing aims. The right stick while it is pushed (through the view: up on the stick is up the screen), else the mouse where it was the last to aim (from the body to the point under it). o: dead (3: a pointer nearer the body than this many world units is no aim), since (a time of input.clock, when the aim began, say: a mouse that has neither moved since then nor has a button down is no aim, so a pointer left lying over the game does not aim for a player on the keys), input (a player's own; default game.input). The stick aims in a ground view, as the standard has it (docs/CONTROLS.md); a game that turns its camera by the stick reads it for that instead
- `game.allowJoin(o = {})`: let players join, up to max (2..4): Start on a gamepad no one holds, or 2 on the keyboard (o.keys: false not); onJoin (input, number) as each does. allowJoin(false) closes it (the names split and join are String's and Array's)
- `game.back()`: a step back, as a phone's back gesture asks for (the engine calls it for one; a back button of the game's own can): the open menu screen goes back one; else the scene's own back() takes it (it returns true when it did); else a scene in play pauses into the menu, and a paused one goes on. Returns false where there is nowhere to go (a title)
- `game.cornerArea(o)`: where the corner's buttons (menu and full screen, top right; the touch START) cover the screen, in screen pixels { x0, y0, x1, y1 } (r.W and r.H's space), or null while none show: keep a HUD clear of it. o: { pinned: true } only where the menu button stays in play (a touch screen), so a HUD doesn't jump as the mouse nears the top
- `game.dispose()`: end the game for good: stop the loop and remove everything the engine added to the page (its listeners on the window, the document, the canvas and the buttons, the touch controls, the GPU lighting's canvas) and close the sound. Tests and tools that make many games call it; the canvas stays
- `game.enableGPU(o = {})`: turn on WebGPU lighting: where it can't draw (no WebGPU, a side view) the canvas lighting stands in, with its own ambient (game.lights.ambient) and the same lights. opts: { map, bands, ambient, fallback, ... }
- `game.every(seconds, fn, o = {})`: run fn every `seconds` of game time. Cleared on scene change, unless { keep: true }. Returns { cancel() }
- `game.fail(where, e)`: report an error in game code without stopping the game: logged once per place and message, kept in game.errors and shown on the error panel (the engine reports its own callbacks' errors this way): game.fail('power ' + id, err)
- `game.flash(color = '#ffffff', seconds = .12, strength = 1)`: flash the whole screen with a color for `seconds` (dithered fade out): hits, explosions, lightning. Shorter when reduceMotion, dimmer by the player's settings.flashes
- `game.focus(x, y, z = 0)`: camera follows this world point. Side-scrollers: game.focus(x, 0, z)
- `game.follow(target, o = {})`: keep the camera on an object automatically (instead of calling focus every update). opts: { z: extra height to look at (default 16), lead: look ahead in the facing / moving direction }. follow(null) stops.
- `game.freeze(s)`: hit-stop: the game stands still for s seconds (.04-.08 for a hit); input still ticks, and a key, button or click pressed or let go in it is pressed(), released() or clicked() on the first step after it, once
- `game.go(name, data, o = {})`: switch scene: game.go('play', { level: 2 }). It fades through black (dithered) unless opts.fade is 0 (a cut) or another number of seconds; opts.fade 'white' fades through white instead ('black' is the plain fade), each way taking opts.seconds (.4)
- `game.hitFx(x, y, z, o = {})`: everything a good hit needs in one call: hit-stop, shake, an impact star, sparks along the hit direction, a sound, a damage number and a rumble on a gamepad. hitFx(x, y, z, { power: 1, angle, damage, color, sound: 'hit', rumble: true })
- `game.hook(kind, fn)`: a function of the game's own on the engine's clock: kind 'input' fn(dt) every step, paused or not, after the input is read (a host's guard, an idle timer); 'step' fn(dt) every update step in play, before the scene's update (an attract mode's watcher); 'enter' fn(name, data) as a scene starts. Returns a function that removes it
- `game.joinPrompt()`: how a player joins, in the player's own words and symbols: 'Press Options on a controller, or 2 on the keyboard' (Menu with Xbox symbols; only the controller where allowJoin's keys are off). A join screen's line, with no START or 2 written into it
- `game.menu(name, o)`: open the menu (the corner's menu button and the touch START do it): a pausable scene (or a game started without scenes) pauses on its pause screen; any other scene, a title, waits under the settings. menu('settings') or menu('controls') opens that screen. Without a menu (menu: false) it pauses a scene in play. o: { pause: false } opens it over a world that keeps stepping, as game.live does for every pause. Returns true when a menu opened
- `game.mouseGround()`: the mouse's point on the ground: [x, y] in world units (an array, not { x, y }), or null with no mouse over the canvas. On a split screen whose viewports have views of their own (splitScreen's views): through the viewport the pointer is over, by its camera and its view; null between two
- `game.nextView(dir = 1)`: cycle through game.views (or every view): bind it to a key for players who like to switch
- `game.note(text, seconds = 1.2)`, `game.shownNote`: a short notice at the top of the screen (zoom level, saved, ...): game.note('ZOOM 1.5x', 1). game.shownNote is the one showing, { text, end } (end in game.real seconds), or null: a game that draws it its own way takes it and sets shownNote to null
- `game.onView(f)`: call f(view) whenever the view changes (re-bake caches, move HUD)
- `game.pause(reason = 'player')`: pause the game, saying why ('player' | 'focus' | 'controller' | 'menu': pauseReason); returns true if it paused. The player resumes (Escape, Start, Resume); resume() does it from code
- `game.players`: the players: [game.input (player 1), ...the ones who joined (game.allowJoin, game.addPlayer: section 10j)]; each an input with player (1..4), name ('P1'), color (E.PLAYER_COLORS) and device. A game of one: [game.input]
- `game.removePlayer(p)`: a player leaves (its input, or its number, 2 to 4); player 1 has the whole keyboard back when no one shares it
- `game.resetCamera()`: undo setZoom and rotateView: the scene's own zoom again (camera.start, or camera.tall on a screen held upright; 1 without), no turn. The player's zoom stays (settings.zoom)
- `game.resume()`: take the game out of pause (and close the pause screen)
- `game.rotateView(deg)`: turn the camera around the vertical axis in ground views: game.rotateView(45) (degrees). Side views never turn
- `game.setView(v)`: switch the view: an id from E.VIEWS ('iso', 'side', ...) or a View; keeps zoom and turn
- `game.setZoom(z)`: camera zoom on top of the view: game.setZoom(1.5) (.5 .. 3), the game's own; where the scene lets the player zoom (camera.zoom), theirs multiplies it (game.zoom is the two together). Characters, maps, props, particles and lights are drawn by code, so they re-rasterize crisply at the new size; HUD text and overlays stay the same. A zoom that glides (a little further every step: a camera leaning in) costs next to nothing: walls, props and shapes are drawn from their pictures for a zoom a few percent off, scaled, each made anew in its turn, and all are crisp an eighth of a second after it holds still.
- `game.shake(a)`: shake the screen by a (pixels, decaying; at most 10 in all); none when reduceMotion, scaled by the player's settings.shake
- `game.shaking`: how hard the screen shakes now (0 still, up to 10): shake() adds to it and it dies away. A camera of the game's own (a my-3dworlds scene's) shakes by it
- `game.splitScreen(n, o = {})`: split the screen into n viewports (2 to 4; 0 or 1: one screen again), o: { layout: 'auto' (side by side on a wide screen, stacked on a tall one; a grid for 3 or 4) | 'columns' | 'rows' | 'grid', follow: [targets], z: 16, gap: 1, views: [a view for each viewport: an id of E.VIEWS or a View; a hole, or no list: the game's own] }. With views the one scene is seen in two to four views at once, each with the camera's zoom and turn on it: viewport.view is the chosen one (null: the game's), and game.view is the viewport's own while its camera is worked out and while it is drawn, so a scene draws by r.view as ever. The moves still go by the game's own view (setView)
- `game.start(hooks)`: Start the loop. Either one scene: game.start({ update(dt), draw(r) }) or several: game.start({ scenes: { title: {...}, play: {...} }, scene: 'title' }) A scene is { enter(data), exit(), update(dt), draw(r), back(), pausable, view, views, input, res, expand, touch, camera } (all optional). start() with nothing resumes a stopped loop. A headless game, or one made with loop: false, runs only by advance().
- `game.start({ view, views, input, res, expand, touch, cursor })`: a scene's, applied when it starts: input ('PLATFORMER'), res ('snes'), expand (true), touch (['jump', 'attack'], or { buttons, layout: 'diamond', slide: true }: touchButtons' options), cursor (true: the pad's cursor, input.padCursor); res and expand stay until another scene sets them
- `game.start({ back })`: a scene's back() takes a phone's back gesture (game.back()) first: return true when it went back somewhere (a sub-menu closed); escape: 'back' lets Escape ask it first too, before the pause (a PC's Esc closes the open window)
- `game.start({ camera })`: a scene's { zoom: [.75, 2], start: 1, tall: 1.5, wheel: true }: the player zooms the camera within zoom (the wheel, - and =, a pinch, Settings, Camera zoom: theirs, kept, on top of the game's; false or none: they can't; a function of the game: a range per screen shape, g => [g.upright ? 1 : .85, 2]), from start, the zoom it starts at (tall: on a screen held upright, game.upright; 1 without); wheel: false leaves the mouse wheel to the game
- `game.start({ boot })`: { title, version, steps: [[label, fn]], messages, min, checks, accent } runs the boot first (section 10c): the steps one a frame behind the boot screen (all at once when headless or loop: false); boot: false hides a splash
- `game.stop()`: stop the loop; the game keeps its state, and start() resumes it
- `game.upright`: true while the game's screen (r.W x r.H) is upright, taller than 1.3 times its width: a phone held upright, with expand: true (a fixed res keeps its own shape on any phone, so it is never upright there). A scene's camera.tall zoom applies then: it zooms a tall picture in to fill it
- `game.viewports`: a split screen's viewports ({ i, x, y, w, h, cam, view, focus(x, y, z), follow(target, { z }): game.splitScreen; view: its own, where the split gave it one, or null), or [] on one screen
- `game.zoomBy(k, at = null)`: the player zooms the camera by a factor (1.1: 10% closer, .9: farther), as the wheel, - and = and a pinch do (a zoom button of the game's own can): within the scene's camera.zoom range, kept as their setting (settings.zoom, on top of the game's zoom), and noted at the top of the screen ('ZOOM 1.65x': the number a scene's camera.start takes). Does nothing where the scene doesn't let the player zoom. at: where on the screen it was asked for, [x, y] (the wheel's pointer, a pinch's middle: input.zoomPoint() says it), or null (a pad's trigger, a button). Returns the zoom
- `game.zoomRange()`: the zooms the player may take the camera to here, [min, max] (the scene's camera.zoom, or the game's; a function of the game gives one per screen shape or level), or null where they can't (camera.zoom false or none)
- `game.alpha = .5`: the fraction of a fixed step (0..1) of real time not yet run: interpolate drawing with it if motion must be smooth at any refresh rate. The accumulator starts half a step in, so frame times that wobble keep a steady step count
- `game.audio`: chip-sound synthesizer: game.audio.sfx('jump'), game.audio.music(song)
- `game.baseView`: the chosen view without zoom and turn
- `game.bootError = null`: the error a boot step failed with (the game did not start), or null
- `game.booted`: a promise of the game once its boot (start's boot option, section 10c) has run and it has started: await it in a test whose boot steps return promises
- `game.cam`: camera
- `game.cam.x`, `game.cam.y`: the camera's position in projected pixels (its top-left corner)
- `game.cam.vx`, `game.cam.vy`: how fast it is moving there
- `game.cam.tx`, `game.cam.ty`, `game.cam.tz`: the world point it is following (focus sets it)
- `game.cam.smooth`: seconds of lag
- `game.cam.bounds`: clamp rect
- `game.cam.snap`: true makes it jump there at the next step instead of gliding (a new level, a teleport)
- `game.cam.room`: [w, h] world units for screen-by-screen rooms
- `game.cam.moving`: sliding between rooms
- `game.cam.offset`: [dx, dy] screen pixels from the screen's centre to where the focus sits (above a phone's touch buttons: [0, -40])
- `game.cam.window`: [w, h] screen pixels, a dead zone round the focus it moves in before the camera follows (Super Mario World's; [48, 0] for sideways only)
- `game.cam.snapY`: true follows a followed body's height only when it lands (onGround) or nears the screen's edge (side-scrollers)
- `game.cam.frame`: keeps every one of them (anything with x, y, z) in view, centered between them and zoomed out (no further than min) when they spread apart, until frame(null)
- `game.debug = null`: a game's own handle for tools and tests: game.debug = { snapshot() { return {...} }, teleport(x, y, z) {...} }. tools/check.mjs prints snapshot() and tools/replay.mjs logs it at the end
- `game.disposed = true`: true after dispose()
- `game.drawEvery = 1`: 1, or 2 while a fast display (a 120 Hz phone) refreshes quicker than the game can draw (a frame's cost, or refreshes missed: its GPU behind): every other refresh is drawn, evenly, instead of random ones missed (the updates still run every refresh). The player's Frame rate setting (game.settings.frameRate: 'auto', '60', 'full') can fix it at 2 or 1
- `game.errors = []`: the errors caught in update and draw, each { where, scene, message, stack }, once per kind
- `game.fadeTime = .22`: seconds for the dithered fade between scenes (0 = instant cuts)
- `game.fps = 60`: frames drawn per second over the last half second of real time
- `game.fullscreen`: full screen: game.fullscreen.toggle(), .on, .supported
- `game.gpu = null`: the WebGPU lighting after enableGPU(), or null
- `game.headless`: true for a game with no display (o.headless, or no DOM: Node)
- `game.hitstop = 0`: seconds of hit-stop left (freeze: a scene's entry ends it)
- `game.hz = 60`: the display's refresh rate, measured
- `game.input`: keyboard, mouse, gamepad and touch, read as actions (pressed, down, move, ...)
- `game.lights`: canvas lighting (lights.enabled, lights.add in draw)
- `game.live`: true (o.live): a pause opens the menus over a world that keeps stepping (an online or shared world can't stop for one player): paused is true and the scene's update goes on, the menu holding the player's own input back
- `game.o`: the options the game was made with, the defaults filled in (view, res, expand, minW, minH, maxW, maxH, bg, step, input, loop, headless)
- `game.particles`: dust, sparks, debris and text in the world
- `game.pauseOverlay = true`: false hides the engine's PAUSED overlay (a game drawing its own pause screen)
- `game.pauseReason = null`: why the game paused: 'player' | 'focus' (the page was hidden) | 'controller' (unplugged) | 'menu', or null
- `game.paused = false`: true while paused (a pausable scene toggles it on 'pause'; steps still run, scenes don't update)
- `game.r`: the renderer handed to draw(r) (null when headless)
- `game.real = 0`: seconds the game has stepped through, pauses and hit-stop included (blinking HUD, notes)
- `game.reduceMotion`: the player asked for less motion (prefers-reduced-motion): shake and flashes are softened
- `game.scene = null`: the scene running
- `game.sceneName = null`: its name ('main' for a game started with one scene)
- `game.scenes = null`: the scenes given to start(), by name
- `game.screen`: the low-resolution screen (its W, H, scale and buffer)
- `game.settings`: the player's choices (game.settings.volume, game.settings.set('volume', .5), your own from menu.settings), saved and applied (section 10b)
- `game.shell = null`: the E.Shell over this game (an HTML interface: screens and HUD), or null
- `game.stats`: per-frame timings (ms) and counts, for profiling overlays
- `game.stats.updateMs`, `game.stats.renderMs`: milliseconds the last frame spent updating and drawing
- `game.stats.frameMs`: the real time since the last frame
- `game.stats.steps`: the updates it ran
- `game.stats.items`: what it queued for drawing
- `game.stats.actors`: actors drawn
- `game.stats.culled`: actors skipped off screen
- `game.time = 0`: game seconds since start (it stops during pause and hit-stop, and slows with timeScale)
- `game.timeScale = 1`: game speed, 1 normal, .25 slow motion, 0 stopped (it outlives a scene change: a game's speed setting; restore a slow motion with a kept timer)
- `game.view`: the view the game draws in now (the chosen one, with zoom and turn: read it, change it with setView)
- `game.views`: views this game is designed for (view cycling and the checker use it). null = every view
- `game.yaw = 0`: its turn in degrees on top of the view (rotateView)
- `game.zoom = 1`: the camera's zoom now (1 = as the view is): the game's (setZoom, a scene's camera.start) times the player's (settings.zoom: the wheel, a pinch), within the scene's camera.zoom range
- `E.PLAYER_COLORS: #4a8aff, #ff4a4a, #4ad860, #ffd040`: the players' colors: player 1 blue, 2 red, 3 green, 4 yellow (game.players)
- `E.showError(title, e)`: show an error in the red box at the top of the page (the engine does it for errors in update and draw); a click hides it. Before play has started it shows on the boot screen instead, as a report a player can screenshot, the first error at its head and what came of it under it. When a script of the page did not load, it says so in plain words: before the error, or after it once the game plays

## 10b. Standard features

- `settings.default(key)`: a setting's default value
- `settings.define(sp)`: add a setting: { key, label, type: 'toggle' | 'slider' | 'select', value, min, max, step, options: [[value, label]] or [value], help, group: 'Game', apply(game, value) }. Its saved value is loaded (when it is a valid one) and applied; it shows on the settings screen. Returns its value
- `settings.keys(group)`: the keys of a group's settings, in order ('Display', 'Sound', 'Comfort', 'Controller', 'Touch', 'Game'), or every key
- `settings.reset(group)`: put a group's settings ('Sound'), one setting ('volume') or, with no name, all of them back to their defaults; a game's saves are not touched
- `settings.set(key, v)`: change a setting: checked (a slider kept in range, a choice among its options), saved, applied, onChange told. Returns the value kept (the old one when v is not a valid value)
- `settings.spec(key)`: the spec a setting was defined with (its label, type, range, options), or undefined
- `settings.saved`: false when the last save failed (storage blocked or full: the choices last for this visit)
- `fullscreen.enter(quiet)`: go full screen. Browsers allow it only from a tap, click or key press: call it from one (a button, the menu, a key's update step). Returns a promise of whether it worked (a refusal is kept in failed and noted on screen, unless quiet)
- `fullscreen.exit()`: leave full screen (Escape and the phone's back gesture do it too)
- `fullscreen.on`: true while the page is full screen
- `fullscreen.standalone`: true when the page was opened from a home screen as an app (no browser bars: nothing to go full screen from)
- `fullscreen.supported`: true where this page can go full screen (not an iPhone, which has Add to Home Screen instead; not a frame without permission; not headless)
- `fullscreen.toggle()`: full screen on or off, as the player asked (the corner's button, the menu): their choice is kept in settings.fullscreen, so a game starting on a phone goes full screen by itself only while they haven't turned it off
- `fullscreen.failed = null`: game: the game it serves; failed: why the last request was refused (a message), or null

## 10c. Boot

- `E.bootSplash(title = '')`: the boot screen's markup, for the very start of a page's <body>: it shows from the first paint, its bar moving while the page's scripts load (a pure CSS animation), and says so if the game's script never runs. The engine takes it over
- `E.diagnose(game = E.current)`: the report a bug needs, at any time (and on the boot screen when a game can't start): { engine, game, time, page, browser, device, screen, canvas, gpu, sound, storage, input, scene, errors, text (all of it, one line each, for a screenshot or a bug report), short (one line) }. game: the game to report on (E.current)

## 10e. Paths

- `new E.Path(points, o = {}) → path`: new E.Path(points, { closed: false, smooth: null }): points [x, y, z] (z optional) or { x, y, z } (a side view's height is z); closed runs back to the first; smooth: 'catmull' curves through every point (Catmull-Rom); at(d), nearest(x, y, z), draw(r) below
- `path.at(d)`: the point d along it: { x, y, z, angle (its heading on the ground, radians: 0 east), d } (closed: d wraps round; open: held at the ends)
- `path.draw(r, color = '#ffe070')`: draw it over the scene to see it (debugging): a line, and a dot at each of its points
- `path.nearest(x, y, z)`: the distance along it of its point nearest (x, y) on the ground (and z, when given): a racer's progress round a track, a rail's grab point
- `path.closed`: it runs back to the first
- `path.length`: world units from end to end (round, when closed)
- `path.points`: the points it was made from, [x, y, z] each

## 11. Humanoid rig

- `new E.Attack(spec = {}, over) → slash`: new E.Attack(spec) or new E.Attack('slash', { reach: 9 }): a name from E.MOVES plus overrides
- `slash.active`: true while the strike can connect
- `slash.busy`: true from the wind-up to the end of the recovery (thrown back off something hard, until that is over: recoil)
- `slash.cancel()`: stop the swing at once (hurt, dodged into)
- `slash.follow()`: on to the follow-through now, whatever was left of the strike: a cut in the air has landed. Returns the attack
- `slash.hits(targets, test, fn)`: during 'active', call fn(target) once per swing for each target where test(target) is true. Returns how many were hit
- `slash.hold(phase = null)`: hold the swing at the end of a phase ('wind': drawn back, for as long as a button is held; 'active': a cut in the air, until it lands), or let it go on (nothing). Returns the attack
- `slash.recoil(s = .28)`: the blade has met stone, or a shield: the swing is over and his arm is thrown back for s seconds (.28). It stays busy, hits nothing and starts nothing until then. False where no swing was on
- `slash.recoiling`: 1 as it is thrown back, dying away to 0: rig.update(dt, { ..., recoil: slash.recoiling }) shows it (section 28)
- `slash.start(canCancel = false)`: begin a swing if idle (or when canCancel and already recovering). Returns true if it started
- `slash.state`: what Humanoid.update wants as `attack` (null when idle)
- `slash.u`: 0..1 progress through the current phase
- `slash.update(dt)`: advance the swing by dt seconds; returns the phase that began during it ('active' = play the swing sound), or null
- `slash.hit`: the targets this swing has hit (each is hit once)
- `slash.phase = null`: 'wind' | 'active' | 'recover', or null when idle
- `slash.spec`: the move: seconds of wind, active and recover, and its shape for the rig (a0, a1, z0, z1, reach, hitAt)
- `slash.t = 0`: seconds into the phase
- `new E.Combo(specs, o = {}) → combo`: new E.Combo(items, { window: .3 }): items are move names, specs or Attacks
- `combo.active`: true while the current hit can connect
- `combo.busy`: true while a hit of the chain is swinging
- `combo.cancel()`: stop the chain; the next press starts it over
- `combo.current`: the Attack of the current hit
- `combo.hits(targets, test, fn)`: the current hit's hits(targets, test, fn): fn(target) once per swing where test(target) is true
- `combo.press()`: start or continue the chain. Returns true if a hit started
- `combo.recoil(s)`: the current hit has met stone, or a shield: Attack.recoil, and the chain is broken: the next press starts it over
- `combo.recoiling`: 1 as it is thrown back, dying away to 0, for the rig's recoil
- `combo.state`: what Humanoid.update wants as `attack` (null when idle)
- `combo.update(dt)`: advance the current hit; returns the phase that began, as Attack.update
- `combo.idle = 99`: seconds since the last hit ended
- `combo.moves`: the Attacks
- `combo.step = -1`: the index of the current hit (-1 before the first)
- `combo.window`: seconds after a hit ends that a press still chains
- `new E.Humanoid(o = {}) → rig`: new E.Humanoid({ size: 1.3, build, weapon, off, outfit, hair, hat, sleeves, armor, hood, cape, colors, ... }): a character rig posed from math every step (API.md, "Characters", lists the options); update(dt, state) each step, draw(g, ox, oy, view) inside r.actor. hat: 'cap' | 'band' | 'crown' | 'helmet' | 'pointed' (or { style, color }; E.Humanoid.hat adds one); weapon: 'sword' | 'gun' | 'staff' | 'bow' | 'crossbow' | 'rifle' (E.Humanoid.weapon adds one); off: what its left hand holds, 'shield' | 'kite' | 'buckler' | 'blade' | 'torch' | 'lantern' | 'book' (E.Humanoid.off adds one; o.off changes it), lit: false puts its flame out, lefty: true has it left-handed (section 30); hood: true (drawn in colors.hair); draw: { under(g, Q, rig), over(g, Q, rig) } the game's own drawing before and after the body (Q: the joints on screen, [x, y, depth]: outfits, accessories); seed: its own random stream (blinks, its clock); mass: how heavy it is, 1 as ever (section 11m), where its state says none; skin: the material it is drawn through, a statue's 'stone' or 'gold' (E.SKINS: section 28), where its state says none
- `E.Humanoid.LAYERS`: the layers of what poses a Humanoid, in the order rig.layers() lists them (they are laid on in an order of their own): 'base' (what the body is doing: it walks, climbs, swims, sits), 'action' (a blow, a held pose, a dive, a clip), 'reaction' (a flinch, a landing, a teeter), 'contact' (feet on their ground, arms and legs at their lengths) and 'secondary' (the head's look, the cape, the hair, the weapon's trail). rig.layers() says what is on in each now
- `E.Humanoid.hat(id, draw)`: a hat of the game's own: draw(h) with h.at(forward, right, up) a point round the head on screen, h.r its radius there, h.c its color (o.hat.color), h.dk a darker one, h.g, h.rig
- `E.Humanoid.hats`: the hats a Humanoid may wear, by id: the built-ins (cap, band, crown, helmet, pointed) and a game's own
- `E.Humanoid.off(id, spec)`: a thing of the game's own for a figure's left hand (or a built-in replaced): { kind: 'shield' | 'blade' | 'light' | 'book' | 'thing', length: from the hand to its far end, rest: how he carries it, back: where it is kept while both hands are wanted, flame, drowns, hangs, color, draw(w): in both styles } (section 30). new E.Humanoid({ off: id }) holds it
- `E.Humanoid.offs`: what a Humanoid's left hand may hold, by id: the engine's (shield, kite, buckler, blade, torch, lantern, book) and a game's own (section 30)
- `E.Humanoid.pose(id, fn)`: a held pose of the game's own: fn(J, w, rig) moves the joints (the rig's frame: forward, right, up) toward the pose by w, 0..1, which eases in and out as state.pose names it or not (blended over the rig's solve). It moves J alone: the cape and the hair are simulated after it, so rig.capeL is still the step before's there
- `E.Humanoid.poses`: the held poses of a game's own, by id (the built-in poses are the rig's own solve: state.pose names either)
- `E.Humanoid.thing(id, spec)`: a thing of the game's own for a figure's hands (section 29): E.Humanoid.thing(id, { draw(w), points, both }). The state's heldR or heldL, or a table's thing, says its id; draw(w) draws it, among the body's parts by depth
- `E.Humanoid.things`: the things a Humanoid draws in its hands, by id: { draw(w), both, points }: the engine's (lute, pipe, drum, horn, can, bag, bucket, mug, torch, lantern, flag, umbrella, trophy, gem, and section 36's rope) and a game's own (E.Humanoid.thing)
- `E.Humanoid.weapon(id, spec)`: a weapon of the game's own (or a built-in replaced): { length: the tip's distance from the hand (a number, or rig => one; tip() and the swing's trail), rest: [forward, right, up] the way it points held at rest, blade: true (a swing smears along it), draw(w): its drawing in both styles (w.style, w.at(t), w.push(depth, fn), w.u: rig._weaponDraw); held in both hands, both: [ahead along it, up] is where the left goes on it (and carry, stock, stow: 'back', tip: section 30) }
- `E.Humanoid.weapons`: the weapons a Humanoid may hold, by id: the built-ins (sword, gun, staff; bow, crossbow and rifle, held in both hands: section 30) and a game's own
- `rig.contacts`: what its hands and feet are on (section 11j): [{ limb: 'handL', ..., x, y, z: the point in the world, w: 0 to 1, how far it has it, off: how far from it the limb is, world units }]; [] when nothing
- `rig.debug(r)`: skeleton overlay for debugging, draws straight into the buffer
- `rig.does(name)`: the action it plays itself by that name, or null: rig.does('wave') (several at once, where their masks share no joint: section 11c)
- `rig.draw(g, ox, oy, view)`: draw into g with (ox, oy) = projected position of the rig's root
- `rig.drawPortrait(g, x, y, size = 40, o = {})`: a close-up bust for dialog boxes and menus, drawn live from the rig (blinks, hair and hats included): rig.drawPortrait(g, x, y, 40, { zoom: 3, turn: .6, bg: '#1a2050', frame: true }) // inside r.overlay(g => ...) zoom: pixels per world unit (3 = face fills the frame), turn: 0 = facing you, .6 = three-quarter. The bust stays upright while the rig kneels or lies down (upright: false shows the real pose); cape: false hides the cape; tint: '#808080' greys it out (a KO'd party member).
- `rig.drawSmear(r, colors = ['#ffffff', '#dff8ff', '#8fe0f2', '#4bb1d4'])`: motion smear for the current swing, queued in front of the rig
- `rig.eyeTurn`: Turn toward the camera in radians at the last draw. A renderer drawing the body itself sets it to zero.
- `rig.flame()`: where the flame of what it carries is now, [x, y, z] in the world (a torch's, a lantern's: the option off, section 30), for the game's light: const f = rig.flame(); if (f) game.lights.add(f[0], f[1], f[2], 80, 1, { color: '#ffb060' }); null with none, or with it out
- `rig.footprint`: the ground that what slides under him takes up, a board or a sledge, or he himself flat on his belly (section 35): [x0, y0, x1, y1] in the world, else null. On a hill or up on wall blocks, hand it to r.actor({ footprint: rig.footprint }), or the next block toward the eye covers an end of it
- `rig.hairPts`: Live points of the long hair, like capeL and capeR. Null before the first step or without long hair. A renderer can move them for a frame and must put them back.
- `rig.hand(which = 'R')`: world position of a hand ('R' holds the weapon): spawn bullets, sparks or thrown things here. In a step of the game it is the body's own, the same whatever the camera and whether the figure has been drawn or not, so a shot leaves from one place on every screen and in every replay; asked for while a frame is drawn, it is where the picture has the hand (a view from the side shows a figure turned a little to the eye: the option cheat). So do tip() and head()
- `rig.head()`: world position of the head (for speech bubbles, portraits, halos)
- `rig.heldAt(point)`: where a point of a thing in its hands is, in the world (section 29): rig.heldAt('spout') of the can, 'mouth' of the bucket, 'flame' of the torch and the lantern, 'bell' of the horn, a game's own thing's points. null when it holds none that has it
- `rig.kick(v)`: a squash-and-stretch kick: + stretches (a jump), - squashes (a landing, a hit)
- `rig.land(strength = 1)`: a heavy landing: knees bend deep and spring back over a moment; strength 1 or more drops a hand to the ground (a three-point landing), .3-.6 is a soft one. Call it on the step the body lands
- `rig.layers(all = false)`: what poses it now, layer by layer (E.Humanoid.LAYERS): [{ name, layer, w }], each thing whose weight w is over 0 (to 1, and a landing to 1.5); layers(true): every name there is, in the same places each time, the ones that are off at 0. A name is the state key that asks for it, where there is one ('pose kneel' and 'stance ready' by key and value, a game's own pose too: 'pose ' and its id). tilt, roll and spin turn the whole body by an angle and are no weights. For a tool that shows how a pose is made; it changes nothing
- `rig.lowered`: how far down the screen draw moved it last, pixels of that view: in a view steeper than 70 degrees, for the lip it hangs by, and in every one for the bar it swings about (section 35); else 0. What a game draws on it goes as far (section 11j)
- `rig.planted`: where its feet stand, with the frame's switch on: { L, R }, each [x, y, z] in the world, or null while it is in the air or a move has it (section 11i)
- `rig.play(name, o = {})`: play an action on the figure alone (section 11c): rig.play('wave'), over whatever its body does; only to be seen, on the figure's own clock. name: an entry of E.ACTIONS or one written in place; o: side, speed, reverse, loop, stay, begin, thing, bpm, fade, out, rank, until, on. One of the whole body (no mask, no until, not stay) lets go as the body walks; a blow, an aim or a cast ends one that has the hand it uses; a hit, a fall or death ends any under rank 'hit' (a flinch or a death of its own needs that rank); and an action of the state's of its rank or more ends it, while it shows over a lower one (and over a word that is itself a gesture). Returns the E.Action (rig.action while it plays), or null when its may says no or what plays does not give way
- `rig.react(name, { k = 1, from } = {})`: show one of E.REACTIONS on this figure now, over whatever it does, only to be seen: rig.react('jolt', { from: 1.2, k: .6 }). k: how much of it, 0 to 1; from: where it comes from, radians from the way it faces, + toward its right hand (left out: the entry's own, else ahead). With the frame's switch on (section 11e); without it, or before the figure's first update, nothing shows and it returns false
- `rig.snap(state = {})`: the figure exactly in that state's pose now, as if it had been in it for long: every weight, spring, timer, blend and clip it had is emptied first. state: what update takes (where it stands, vx and vy, gait: all of what the body is doing, or a run starts again from a stand); what it leaves out of where it stands and faces stays as it is. Its clock, its blinks and its random stream go on, the walk's phase stays in its own half turn (no footstep twice, none lost), the cape and the hair hang afresh; a landing (land) is left out, a clip the state names is on at once, from its start. For a respawn, a cut, a figure taken from a pool; and before a blow or a cast that must leave the hand as from a stand, whatever pose it was in. Returns the figure
- `rig.solvePose()`: set the joints J from the rig's state this step (update calls it, and a portrait); a clip player may wrap it on one rig: const base = rig.solvePose; rig.solvePose = function () { base.call(this); ...move J... }
- `rig.tip(which)`: world position of the weapon tip (sword tip, gun muzzle, staff orb, a bow's grip); tip('L'): the far end of what the other hand holds (its blade's, a torch's, the middle of a shield's face), null where that is empty (section 30)
- `rig.update(dt, s = {})`: s: { x, y, z, vx, vy, facing, dash, hurt, attack, air, point } air: true while jumping or falling (legs tuck), point: true to hold the weapon hand forward (aiming a gun) attack: { spec, phase: 'wind' | 'active' | 'recover', u: 0..1 }. spec.kick = true swings the right foot instead of the hand also aim (radians up), crouch, sprint, climb, hang (hangZ: the top it hangs from, above the feet), pole (on a pole that far ahead of its middle; vz: its speed along it; poleSlide: sliding down it), flip: 0..1 (a roll; below 0: backward, a backflip; tuck: 0..1 how tight; aerial: true in the air, about the body's middle), spin (radians: the body turned about its upright axis, a twist), pose: 'cheer' | 'cast' | 'guard' | 'kneel' | 'crouch' | 'wave' | 'hips' | 'down' | 'die' | 'block' or one of E.Humanoid.pose's, tilt (radians: the whole body forward about the feet, a dive) and roll (sideways), stance: 'guard' | 'ready', down: 0..1, vz (with climb: the climbing speed), land: k (a heavy landing), mass (1; the option mass where it says none): how heavy it is, and size: how big, as its body's rigState says them (section 11m), expr: 'smile' | 'shout' | 'angry' | 'wince', run: 0..1 (run in place), act: an entry of E.ACTIONS it is doing (actBeat: the beat, actU: 0..1 through it, actSide: -1 for the left hand, actThing: what it holds in place of the entry's own thing, section 29; actFrom: beside its actN, the place of the beat it began with): hero.play's, by rigState; and an entry that answers a word of the state shows while the state says it (section 11c). frame: true, the frame's switch for this figure (else its option frame, else E.style.frame): a change of move keeps its motion (section 11d), its body answers what touches it (section 11e: hurt with hitFrom and hitK, jolt, headHit, brace), out of a move its first step is a whole one (section 11g), a foot that has come down stands where it came down (section 11i; rideX, rideY, rideTurn: how fast what it stands on carries it and turns it), afloat and all but still it treads water (section 16c), and a whole-body clip lets go by itself (Mocap.drive) off: what its left hand holds, in the place of the option off; pose 'shield', parryBy, guardHit, aimBow, aimGun, aimLoose, aimTurn, empty, fights, leanOut, leanUp, board, boardLean, boardPush, boardLow: what is done with it, with a weapon held in both hands, from a seat, out of cover and on a thing that slides (section 30) handR: 0..1, with handRX, handRY, handRZ: its right hand is on that point of the world, and the body bends to it; handL, footL, footR the same (E.contact writes the four words, an action's contacts say them by themselves: section 11j) heldR, heldL: what it holds in that hand and draws there, an id of E.Humanoid.things ('torch', 'lantern', 'mug': section 29), but while an action has the hand for a thing of its own; carryHigh: 0..1, its right arm up over its head with it (0..-1: its left), carryTrophy: 0..1, both (section 19j) lookAt: what its head turns to look at (a thing, a world point [x, y, z], a ground direction [dx, dy] or { yaw, pitch }: section 11b) gait: true walks and runs the natural way (opposite arm and leg, planted feet, a run with both feet off the ground, bent arms that pump, hips and shoulders that turn against each other; in the air, with the state's vz, a knee and an arm thrown up as it rises, a tuck at the top, the legs reaching down as it falls): the analog Mover's rigState carries it (section 17q); a rig made with the option gait: true has it in every state, and E.style.gait = true gives it to every rig of a game; without it the walk is today's. lean (radians: its weight thrown forward as it speeds up, back as it brakes) and bank (radians: leant into a turn, + toward its right hand) tip the body from the feet up and leave the feet where they are. halt: true (with the natural gait): braking to a stand, it times its last footfall to the moment it stops and stands on both feet. ground: (x, y) => the height of the ground at a world point (say (x, y) => map.heightAt(x, y)): on steps and broken ground each foot stands on what is under it and its hips ride over the lower foot, rising and sinking smoothly where its own z steps (ground further than about half a leg above or below its z is a wall or a drop, and does not count; nor, with the frame's switch on, does any while it hangs by its hands: hang, climb, pole, swing). grade, camber (with the frame's switch on): the slope it stands on, rise over run ahead of it and toward its right hand, as a body's rigState says them: it walks and leans as on that slope (section 11k). tired (0..1, with the natural gait): out of breath on the move, it slumps as it goes, its head down and its arms hanging. limp (0..1, with the natural gait): hurt in its left leg, it steps off that foot quickly and short, drops onto it, and holds the thigh; standing, it rests that leg. wade (world units, with the natural gait): it stands that deep in shallow water: drawn in the HD style that much lower and cut at the surface, its legs showing faintly through the water and rings spreading from them (colors.ripple); on the move it lifts its knees high and holds its arms out. sheathe: true (with the natural gait) puts a blade in its hand away at its hip and frees the hand, for a talk, a handshake or any move the game plays with both hands; stow: true does it at any gait, while both his hands are on somebody (section 26)
- `rig.worldOffset(p, o)`: where a point in the rig's own frame ([forward, right, up]; a joint such as rig.J.head, or one offset from it) sits in the picture, in world units from the rig's feet: add rig.x, y, z for the world point, or project it to draw at a joint. Pass { physical: true } for a point in play, without the turn towards the eye from the last drawing. hand(), tip() and head() already make that choice.
- `rig.C`: its colors (skin, hair, cloth, pants, boot, belt, cape, capeIn, metal, hilt, eye, ...), the defaults with o.colors over them; change one and it shows at the next draw
- `rig.J`: its joints this step in its own frame ({ hipL, kneeL, footL, shC, head, handR, ... }; rig.worldOffset(J.handR) gives one in the world)
- `rig.atkZ = 10`: the height of the weapon hand during an attack
- `rig.blink = 2`: seconds to the next blink
- `rig.capeL = null`: the cape's left edge points (null until it has a cape and has moved)
- `rig.capeR = []`: the cape's right edge points
- `rig.dieT`: pose 'die': a stagger, the knees give, then the body topples
- `rig.downW`: how far down it is, 0..1 (state down, pose 'down' or 'die'): it falls faster and faster and gets up steadily
- `rig.events = []`: what it did in its last step, read right after update: [{ type: 'step' | 'jump' | 'land' | 'splash' | 'hold' | 'release' | 'beat', x, y, z, k, ... }], [] for nothing (section 11l)
- `rig.expr`: the face shown ('smile', 'shout', 'angry', 'wince'), or null
- `rig.facing = 0`: the angle it faces, radians
- `rig.headPitch = 0`: how far its head is tipped up (+) or down (-) now, radians
- `rig.headYaw = 0`: how far its head is turned to a side now, radians (+ toward its right hand: state lookAt turns it, section 11b; 0 in a copy without it)
- `rig.hop`: how high an attack's hop lifts it now
- `rig.hurtW = 0`: 0..1, how far into the hurt flinch
- `rig.lastView`: drawSmear projects the trail with the same view
- `rig.lunge`: how far the body leans into an attack now, world units
- `rig.mocapTilt = null`: the frames its body and its head are turned to by a clip or by an action's pose, { body, head }, each 3x3 with columns forward, right, up
- `rig.o`: its options, with the build's proportions and the defaults filled in (size, build, weapon, outfit, ...; legUpper, torso, headR and the other lengths are at size 1)
- `rig.phase = 0`: the walk cycle's phase, radians (a foot takes the weight at each half turn; with the frame's switch on it waits while a move has the feet: section 11g)
- `rig.poseW`: held poses: 'cheer' (item get, victory), 'cast' (both hands forward), 'guard' (fists up), 'kneel', 'crouch', 'wave', 'hips' (hands on hips), and down: 0..1 (knocked flat). stance: 'guard' (fists up while moving) | 'ready' (weapon held forward)
- `rig.reach = 7`: how far it reaches forward
- `rig.spin = 0`: the body's extra turn during a spinning move, radians
- `rig.sq = 0`: squash and stretch, -0.45..0.45 (kick adds to it)
- `rig.sqV = 0`: its speed
- `rig.t`: seconds of its own clock (idle breathing, blinks)
- `rig.trail = []`: recent points of the blade (or fist) tip, for the swing's smear
- `rig.x = 0`, `rig.y = 0`, `rig.z = 0`: where its feet are (from the last update)
- `rig.action`: Mocap.action(set, clip, o) makes an entry out of a clip mask what of the figure it moves: 'all' (or left out), 'upper', 'arm' (the side's), 'armL', 'armR', 'head' side 1 or -1: the hand it uses (the play's option wins) fade .06, out .1 seconds .. (section 11c)
- `rig.clips`: Captured motion plays over it: clips (its player, once Mocap.drive(rig, set) has given it a set: rig.clips.play(name), docs/CLIPS.md) (section 11)
- `rig.side`: E.ACTIONS.drink = { beats: [['lift', .2], ['swig', .5], ['lower', .2]], mask: 'arm', side: -1, until: 'crouch', pose(J, w, rig, A) { J.handL = .. (section 11c)
- `rig.thing`: A play's own option thing is held in place of the entry's, on every screen that has its state: hero.play('aloft', { thing: 'gem' }) (section 11c)
- `E.MOVES: slash, backslash, overhead, rising, thrust, spin, plunge, twohand, jab, cross, hook, uppercut, haymaker, elbow, ... (47)`: a library of named attacks with timing and body motion (anticipation, lunge, step, twist, hop). new E.Attack('overhead'), new E.Attack('thrust', { reach: 10 }), new E.Combo(['jab', 'cross', 'hook', 'uppercut']) rig.update(dt, { ..., attack: E.move('roundhouse', .5) }) // any move at any moment, for previews and cutscenes The same move works on every build and in every view: heights are relative to the shoulders (rel: true), reaches scale with arm length, and horizontal swings turn into screen-plane swings in side views. A move's spec fields:
- `E.MOVES { a0, a1, z0, z1 }`: a0 / a1 angles (+ = the right side, or up in the screen plane), z0 / z1 heights
- `E.MOVES { reach, r0, r1, hand, plane, blade }`: reach, or r0 / r1 (an extending thrust); hand: 'R' | 'L' | 'both', plane: 'side' (always vertical), blade: 0 (no trail)
- `E.MOVES { wind, active, recover }`: the phases' seconds
- `E.MOVES { kick, spin, lunge, hop, crouch, lean, twist, hold }`: the body's motion (kick: true swings the right foot)
- `E.MOVES { body, hitAt, far, arc, falls }`: drawn with the whole body, by those rows of E.BLOWS; the share of the strike before it can hit; how far and how wide it reaches; it lasts until it lands (section 27, which adds cut, backcut, roundcut, lance, launcher, cleave, skycut, skewer, dashcut, lead, straight, swing, wallop, boot, legsweep, skykick, wheelkick and risesweep, and says which fits how somebody stands: E.strikeFor)
- `E.knockback(from, target, speed = 160, up = 0)`: push a target away from a point (attacker): uses target.push (E.Body) or its vx / vy. up = upward speed (knock into the air). Where one of the two was told a mass they share it out by both (section 11m)
- `E.move(name, u = .5, phase = 'active')`: any move from E.MOVES at any moment, for previews and cutscenes: rig.update(dt, { ..., attack: E.move('roundhouse', .5) }) (u 0..1 through phase)

## 11c. Actions

- `E.ACTIONS: bonk, stumble, slip, hotFoot, burning, hurt, offEdge, steer, kickOff, plunge, swimPitch, surface, headHit, rungs, ... (267)`: what a body or a figure can do for a while, by name: { beats, pose, mask, until, on, ... } (section 11c). Those that move the body (climbUp, climbJump, vault, hopDown, roll, getUp) are section 17b's (turnOver is section 25's), those of two bodies (takedown, boot, heave, hurl and more) section 26's. Add your own: E.ACTIONS.name = { beats, setup, at }; setup(A) and at(A, beat, u) get the action: its options A.o, A.start (where the body began), A.body; setup may change A.beats. Play one: mover.play('takedown', { other })
- `new E.Action(name, o = {}) → action`: new E.Action(name, { body, to, other, dir, dist, top, aerial, reverse, speed: 1, side, rank, until, on, loop, begin, thing, bpm, audio }): play E.ACTIONS[name] on a body (and on o.other for a paired action). One that moves the body (at) does it itself: run update(dt) every step instead of its physics, and feed rigState() to the rig. Each body ends standing where the action put it
- `action.andState(extra)`: the same for the second one, where an action has two of them (o.and: section 26's headsTogether)
- `action.canCancel`: true during a beat marked as one the action may be cut short in (spec.cancel)
- `action.cancel()`: stop now: the bodies stay where they are
- `action.contacts()`: what its limbs hold now (spec.contacts): [{ limb, x, y, z, w }, ...] in the world. w is 1 through its beats; it rises over the .15 s before them and falls over the .15 s after, so a hand is there before the thing moves
- `action.finish(now)`: let one that goes round, or stays, come to its own end (cancel() is at once, from wherever it is). One that goes round in a part of its way (keep): the beat it is in is played out, and then the beats that come after that part (he stands up again); one that goes round whole, or a phrase, plays its round out; one that holds its last moment is over at its next step. finish(true) is at once and yet its own end: what comes after that part begins now, wherever in it he is (two who dance let go of each other and bow: section 29); one that has not come to that part yet, or has nothing after it, is over
- `action.gives(rank = 'work')`: may an action of this rank take its place now?
- `action.invulnerable`: true while hits should miss (spec.safe: [from, to] of the action's progress)
- `action.otherState(extra)`: the rig state for the other body of a paired action (the victim of a takedown)
- `action.part()`: of a paired action: the one who does it goes his own way from here, and it runs on for the other alone (parted is true): keep calling update(dt), and otherState() for the other's figure, till it is done. So a roll or the next blow cuts a finisher short, and whom it was done to still flies and falls (section 26). On a body that plays it, its action is over at once. Returns the action
- `action.rank`: its rank: 'gesture', 'work', 'move' or 'hit'
- `action.rigState(extra)`: the rig state for the body (merge extra over it): x, y, z, its speed, facing and the beat's pose
- `action.u`: 0..1 through the whole action (a loop: through this time round)
- `action.update(dt)`: move the bodies one step; returns true while the action runs (false once it has ended)
- `action.beat`: the name of the beat playing now
- `action.beats`: [[name, seconds], ...]
- `action.body`, `action.other`: the bodies it moves
- `action.done`: it has ended (or was cancelled)
- `action.duration`: the action's length in seconds (o.speed shortens it)
- `action.finished`: it ran to its end
- `action.name`: the action's name
- `action.o`: the options it was given
- `action.parted = false`: it runs on for the other alone (part())
- `action.side`: the hand it uses, 1 the right, -1 the left
- `action.spec`: its E.ACTIONS entry
- `action.start`: where the body was when it began
- `action.t = 0`: seconds played
- `E.MASKS: upper, armL, armR, head, arms`: the joints each mask of an action moves, by its name: 'upper', 'armL', 'armR', 'head' ('all' is every joint, 'arm' the arm of its side)

## 11e. Reactions

- `E.REACTIONS`: the small answers of a figure's body, by name: { lean, turn, drop, tuck, arms, from, k, hold, keep, thrown, hit }, or (s, rig) => one, made from its state (section 11e). A state that says the name shows it; rig.react(name, { k, from }) plays one. Add your own
- `E.REACTIONS.brace(s)`: braceDir: the way it is pushed; a floor that only rises or shakes pushes no way: its knees and arms alone
- `E.REACTIONS.guardHit`: a blow on its guard, among the figure's small answers (section 11e): thrown a little back from it, the knees giving
- `E.REACTIONS.headHit`: its head meets a ceiling: down between the shoulders
- `E.REACTIONS.hurt(s)`: a blow: thrown away from hitFrom, by hitK (a flinch at .3, a stagger at .6, off its feet at 1)
- `E.REACTIONS.jolt`: shoved, startled, shaken: what has no entry of its own
- `E.REACTIONS.land(s, rig)`: how far the trunk goes down over the knees (the hand is 11e's own, HOOKS.react). A clip of the whole body that lands it is left alone
- `E.REACTIONS.slope(s)`: leant toward the hill, whichever way that is; down it the knees give and the arms go out
- `E.REACTIONS.start(s, rig)`: thrown ahead as he sets off
- `E.REACTIONS.startle`: the figure's start, a reaction of its own (section 11e): the shoulders up round the head, the trunk thrown back from what it was and turned to its side, the knees given a little; it plays once and settles through the reactions' spring
- `E.REACTIONS.stop(s, rig)`: carried on past his feet

## 11f. Gestures

- `E.GESTURES: point, shrug, no, handsUp, wave, nod, beckon, bow, listen, joy, pump, grief, despair, laugh, ... (49)`: the gestures' tables by name (section 11f): point, shrug, no, handsUp, the greetings wave, nod, beckon and bow, joy, grief, anger and the other feelings and signs, the dances and the music (section 29), and a game's own. Each is played as the action of its name (hero.play('shrug'), rig.play('no')); E.gesture(name, table) adds or changes one
- `E.gesture(name, T)`: E.gesture(name, table): a gesture of a game's own, or one of the engine's changed (section 11f). The table is kept in E.GESTURES and its action written to E.ACTIONS, to be played as any: hero.play(name), rig.play(name). table: { beats, mask, side, stay, loop, keep, cues, time, bpm, until, walk, fade, out, rank, thing, stow, turnabout, legs, on, poses: { beat: pose }, sway: { beat: { times, ... } } }; a pose: { hand, elbow, handL, handR, elbowL, elbowR, hands, elbows, aim, shrug, lean, head, fromHead }, and one of the whole body also { hips, feet, footL, footR, knees, kneeL, kneeR, bend, hop, turn, kneel, sit, blade, face, ease }. A slip in it is said in plain words at once. Returns the action's entry

## 11h. Hand to hand

- `E.handOver(giver, taker, o = {})`: E.handOver(giver, taker, o): one gives a thing and the other takes it (section 11h). Plays give and receive (o.arms: offer and accept, for a thing borne in both arms) on two bodies or figures and calls o.pass(give, take) at the moment the taker's hand has met the giver's, unless either was cut short before it. o.side, o.takerSide: 1 or -1, each one's hand (the right). Returns [the giver's action, the taker's], or null when either cannot start now: then neither plays

## 29. Dance and music

- `E.together(a, b, name = 'round', o = {})`: E.together(a, b, name, o): two do a thing together that moves them both: 'round' (a dance, hand in hand and round one another), a greeting ('highFive', 'hug', 'handshake', 'clink': section 36), or an action of a game's own whose at() returns other (section 17b). a is a Mover (it plays it, as hero.play(name, { other: b })) or any { x, y, z, facing }; b any such. Returns the E.Action, or null when a can't now. Each step, for a that is no Mover, act.update(dt); act.rigState() is a's figure's state and act.otherState() b's; act.finish() ends the dance at the end of its phrase, act.cancel() at once (section 29)

## 11j. Contacts

- `E.contact(limb, at, w = 1)`: E.contact(limb, [x, y, z], w = 1): the words of a figure's state that say a limb ('handL', 'handR', 'footL', 'footR') is on that point of the world, w how much (0 to 1): rig.update(dt, hero.rigState(E.contact('handR', p))). {} with no point (section 11j)
- `E.nearHand(body, at)`: E.nearHand(body, [x, y]): the hand of a body ({ x, y, facing }) on the side a point is on: 1 the right, -1 the left, for an action's side (section 11j)

## 11l. Events

- `E.eventsOf(rig, dt, s)`: E.eventsOf(rig, dt, s): what happened to a figure in this step, the list an E.Humanoid keeps as rig.events (section 11l). For a figure class of a game's own, the last line of its update(dt, s): this.events = E.eventsOf(this, dt, s); it goes by x, y, z, facing, o.size and the joints in J: footL and footR for steps, handL and handR for holds

## 12. Blob rig

- `new E.Blob(o = {}) → blob`: new E.Blob({ R: 6.5, colors, ears, horns, wings, feet, tail, mouth, face }): a squash-and-stretch rig for slimes and jellies; blob.update(dt, state) each step, blob.draw(g, ox, oy, view) in an r.actor
- `blob.draw(g, ox, oy, view)`: draw(g, ox, oy, view). Creature features from the constructor options: ears: 'rabbit' | 'cat', horns: true, wings: true (flapping bat wings), feet: true, tail: true, mouth: true | 'fangs', face: 'front' (eyes always on the camera side, for Mana-style monsters) update(dt, { flap: 0..1, hang: true }) slows or folds the wings and hangs a bat upside down from its anchor.
- `blob.kick(v)`: a squash kick: + stretches (a hop), - squashes (a landing, a hit)
- `blob.update(dt, s = {})`: s: {squash target -0.4..0.4, look:[dx,dy] ground dir, squint}
- `blob.C`: its colors: dk, base, lt, spec, eye, pupil
- `blob.flap`: the wings' speed now, 0 (folded) .. 1
- `blob.flapP`: the wing beat's phase
- `blob.hang`: roosting upside down
- `blob.look = [1, 0]`: where its eyes look, a ground direction
- `blob.o`: its options (R: the radius, 6.5; ears, horns, wings, feet, tail, mouth, face, colors)
- `blob.scale = 1`: drawing scale (1)
- `blob.sq = 0`: squash -0.45..0.45 (- flat, + tall)
- `blob.sqV = 0`: its speed
- `blob.squint = false`: eyes narrowed
- `blob.t = 0`: its clock, seconds
- `blob.target = 0`: the squash it springs toward
- `blob.walk`: 0..1, how fast it is walking (its feet patter)

## 33. Beasts

- `E.BEASTS: hound, wolf, cat, boar, horse, sheep, cow, deer, hen`: what kinds there are, by name. Each is numbers: its lengths, its trunk, its head, its tail, its paces and its coats (section 33's A KIND OF YOUR OWN). E.BEASTS.fox = { ...E.BEASTS.wolf, legs: .8 } is one more
- `E.BEAST_ACTS: graze, drink, sniff, dig, sit, lie, sleep, roll, bow, scratch, groom, rear, held, alert, ... (37)`: what a beast can do beside standing and going, by name: { beats, rows, stir, much, keep, stay, still, fade, out } (section 33's ONE OF YOUR OWN). beast.play(name) plays one, and a word of the state by its name shows it
- `new E.Beast(o = {}) → beast`: new E.Beast({ kind: 'hound', size: 1, coat, colors, young, legs, long, fat, head, antlers, collar, tack, seed, mass, skin, lively: true, draw, charView }): a figure on four legs, posed from numbers every step (section 33). kind: a name of E.BEASTS, or a kind of the game's own; coat: one of that kind's coats by its name; colors: over the coat's; young: true, a cub, a foal, a lamb; legs, long, fat, head: how much of each it has (1); antlers: true, or how large; collar: a colour; tack: true, or its leather's colour: a saddle and a bridle; update(dt, state) each step, draw(g, ox, oy, view) in an r.actor
- `beast.actor(r, o = {})`: it in this frame, sorted as long as it is: beast.actor(r), or beast.actor(r, { flash, alpha, outline, ... }) with r.actor's own options, after its shadow (r.shadow(b.x, b.y, beast.shadow)). A long one is one picture sorted a piece at a time, from its tail to its nose: so whoever strokes its neck, stands at its side or walks round it is before it or behind it as he ought to be, where a thing drawn at one point has him on the wrong side of it from half the ways it may look. One that is ridden goes just under its rider, who needs no bias
- `beast.coat(q = .5, round = 0)`: world position of a point on its coat: q along its back, -.1 at the tail to 1.1 at the withers, and on to 2 at the back of its head; round: from the top of the back (0) down its right side, radians (below 0 its left)
- `beast.does(name)`: the act it plays by that name now, or null
- `beast.draw(g, ox, oy, view)`: draw into g with (ox, oy) = where its feet stand on the screen, in an r.actor of the game's own: r.actor(b.x, b.y, b.z, (g, x, y) => beast.draw(g, x, y, r.view)). beast.actor(r) does that, and sorts it better
- `beast.head()`: world position of its head's middle (a speech bubble, a lookAt)
- `beast.kick(v)`: a squash-and-stretch kick: + stretches (a jump), - squashes (a landing, a hit)
- `beast.mouth()`: world position of its mouth: what it bites, carries or drinks from is here
- `beast.petSpot(who = {}, side)`: where to stand to stroke it: { x, y, facing, side (1: at its right, -1 its left), tall (stood up to; else he goes down to it) }. who: { x, y, r, size }; side: which of the two (left out: the one he is on already)
- `beast.play(name, how = {})`: one of its acts, played by itself over whatever its state says: beast.play('howl'), 'shake', 'bite', a game's own (E.BEAST_ACTS): once through its beats, or with loop: true till finish() (it stays sat, asleep, at its grass; it howls again and again). how: speed (1), side (1 or -1), loop, on: { beat: () => ..., end } called as its beats begin. A blow of hitK .5 and more, a fall, death, a hand that lifts it and ice end it, and end is told. Returns { name, beat, u, done, finish(), cancel() }, or null for no such act
- `beast.saddle(o)`: its back as a seat to ride (section 19z): hero.sit(horse.saddle()). The same one each time, and it goes where its back goes at each of its updates: update the beast before its rider. o: along (.56: where on its back, 0 the hips, 1 the shoulders), legs (12.5: how far under it his feet hang), hands (true: on the reins; false: his own), and what else a seat takes (reach, out, keep, fights: true)
- `beast.shadow`: about how wide its shadow is: r.shadow(b.x, b.y, beast.shadow)
- `beast.snap(state = {})`: it exactly in that state now, as if it had been so for long (a cut, a first frame): no act on its way in, no foot on its way
- `beast.stroke(from, u = 0, tall = this._tallFor(from))`: where a stroking hand's palm is on its coat, in the world: from: whose hand it is ({ x, y }, or the way to him, radians in the world); u: 0 to 1 along one stroke. A low one is stroked from the crown of its head down its neck and back; one whose neck is as high as his hands (tall: left out, over 14.5 units, by his size) down the side of that to its shoulder
- `beast.tall`: how high its back is over its feet as it stands, world units
- `beast.toJSON()`: what it is in words: 'beast'. So a rider's state, whose astride is the beast itself, can be sent to another screen as JSON (there the game puts its own beast in that place)
- `beast.update(dt, s = {})`: s: { x, y, z, vx, vy, facing } and, each left out when it is not so: air: true off the ground (vz: its speed up), ground: (x, y) => the height of the ground there, or grade and camber (its slope ahead and toward its right), size, mass, gait: 'walk' | 'trot' | 'canter' | 'gallop' | 'bound' (left out: by its speed) lookAt: what its head turns to (a thing { x, y, z, h }, a point [x, y, z], a direction [dx, dy], { yaw, pitch }); nose: 0..1 with noseX, noseY, noseZ: its mouth is at that point of the world a word of E.BEAST_ACTS: sit, lie, sleep, graze, drink, sniff, dig, roll, scratch, groom, rear, alert, held, petted (petFrom, petU), prowl, gather, snarl, afraid, dizzy, charge, paw, skid, buck: true or how much of it, 0..1; bow, shake, call, howl, bite, leap, gore, kick, crash, tumble: true (it runs through) or how far through it is, 0..1 hurt: true, hitFrom (radians from the way it faces, + to its right), hitK (0..1.5); down: 0..1 with lie: 'left' | 'right' (the side it lies on); pose: 'die'; borne: 'over' | 'limp'; frozen: 0..1; skin, skinK (E.SKINS)
- `beast.worldOffset(p)`: where a point in the beast's own frame ([ahead, to its right, up]; a joint such as beast.J.head) is in the world, from its feet: add beast.x, y, z
- `beast.C`: its colours (coat, under, back, ear, paw, muzzle, nose, eye, tail's tip, ...): its coat's with o.colors over them; change one and it shows at the next draw
- `beast.J`: its joints this step in its own frame, [ahead, to its right, up]: hip, chest, neck, head, mouth, tail, footHL, footHR, footFL, footFR (beast.worldOffset(J.head) gives one in the world)
- `beast.K`: the kind it is made of, to its own measure (E.BEASTS' fields)
- `beast.action = null`: what it plays by itself (beast.play), the newest of several, or null
- `beast.events = []`: what it did in its last step, read right after update: [{ type: 'step' | 'jump' | 'land' | 'beat', x, y, z, k, ... }]
- `beast.facing = 0`: the way it faces, radians
- `beast.gait = 'stand'`: how it goes now: 'stand', 'walk', 'trot', 'canter', 'gallop', 'bound' (a deer) or 'run' (a hen)
- `beast.o`: its options, with the defaults filled in
- `beast.rests`: how high its two ends are as it lies on its belly, its side and its back
- `beast.sq = 0`: squash and stretch
- `beast.sqV = 0`: how fast that goes
- `beast.t`: seconds of its own clock
- `beast.x = 0`, `beast.y = 0`, `beast.z = 0`: where it stands (from the last update)

## 13. Tile map

- `new E.TileMap(o = {}) → map`: Walls standing on a floor (top-down, isometric, from the side). Either { rows: [...ASCII...], legend: { '#': 1, '@': 'hero' }, types, floorTex } (recommended) or { w, h, cells: [ids...], floor: [tags...], blocked: [0 | 1...], types, floorTex } (built in code: fill, setFloor; with no cells it starts as open floor).
- `new E.TileMap({ rows, legend })`: the level as ASCII rows, top row first, one character a tile ('.' and ' ' empty); legend maps a character to a number (a wall type id, 0 empty), a string (a spawn tag: the cell stays empty and spawns gets { tag, ch, cx, cy }) or { tile, floor, spawn, block } (block: nobody walks there). PlatformMap reads them the same
- `new E.TileMap({ types })`: types[id] = { h, top, side, line, course, cut, cutH, face, roof }
- `new E.TileMap({ types[id].face })`: the wall's material (E.MATERIALS): 'brick' (default) | 'stone' | 'rock' | 'plank' | 'timber' | 'plaster' | 'hedge' | 'none' | any material id or '#hex pattern'
- `new E.TileMap({ types[id].roof })`: the top's material: 'speckle' (default) | 'plain' | 'tiles' (roof shingles) | 'slab' (paving) | 'leaves' | 'grass' | any material id or '#hex pattern'
- `new E.TileMap({ floorTex })`: floorTex(x, y, floorTag, view) -> [r, g, b] or [r, g, b, glow]
- `new E.TileMap({ floorMat, floorMats })`: a material for the floor, floorMats: { tag: material } for tagged cells (in place of floorTex)
- `new E.TileMap({ block })`: ['water', 'lava'] floor tags nobody can walk on (or put block: true in a legend entry)
- `new E.TileMap({ friction })`: { ice: .15, mud: .6 } how well the floor of a tag holds a foot (types[id].friction: a top's; section 13d)
- `new E.TileMap({ chunks })`: bake the floor in squares near the camera (true, false; by default a map of more than 128 x 128 cells)
- `map.arcClear(a, b, apex = 20, r = 0)`: does a jump arc from a to b (feet, { x, y, z }) clear every top on the way? The arc is a parabola peaking apex above the higher end; r > 0 also checks a track on each side of it. Jumps, throws, aerial takedowns
- `map.block(cx, cy, on = true)`: mark a cell blocked or free at runtime (a bridge appears, lava cools). The cheap change: paths and bodies follow it, nothing is drawn anew
- `map.bounds(view, tall)`: projected pixel bounds of the whole map for this view, { x0, y0, x1, y1 } with an 8-pixel margin (camera clamping: game.cam.bounds = v => map.bounds(v))
- `map.carryAt(x, y)`: how fast the floor or the water carries what is on it at the world point (x, y), [vx, vy] in world units a second: the cell's own (its legend entry's carry, or map.setCarry's), else its floor tag's (the map's carry table, { tag: [vx, vy] }), else [0, 0]. A wall has none
- `map.cell(cx, cy)`: the wall type id at a cell (0 = floor, -1 outside the map)
- `map.center(cx, cy)`: the world point at a cell's center
- `map.collide(b)`: push a circle { x, y, r } out of walls. If the body has a number z, walls lower than z + step (default 2) do not block it (it is standing or jumping above them), and blocked floor stops it only at floor level. A body whose centre is in a wall leaves by the nearest side open to it. Returns true when it touched a wall.
- `map.depthAt(x, y)`: how deep the water is at the world point (x, y): the cell's own depth (its legend entry's, or map.setDepth's), else its floor tag's (the map's depth table, { tag: units }), else 0. A wall has none
- `map.drawFloor(r)`: draw the baked floor (first thing in draw, after r.sky); walls come from queueWalls(r)
- `map.drop(from, dir, o = {})`: what lies past the edge ahead: the first drop of more than step within reach (default 12) of `from` in direction dir, and the ground a body of its radius lands on just past it: { x, y, z, fall } or null (no edge, or a wall first). AI that won't walk off roofs, hop-downs, fall warnings
- `map.fill(cx, cy, w, h, id)`: put wall type id in every cell of a w x h block of cells (0 clears them): build maps in code
- `map.find(tag)`: first spawn with this tag ({ x, y, z, cx, cy }), or null
- `map.findAll(tag)`: every spawn with this tag
- `map.fixture(id, x, y, z = 0, o = {})`: place a thing worked by hand: map.fixture(id, x, y, z, o) -> an E.Fixture (section 24), its solid placed as map.solid places one (o: facing, scale, flip, and the fixture's own: locked, latch, step, turns, at, ...). id: 'button', 'switch', 'valve', 'crank', 'drawers', 'chest', 'lock', 'plate', 'door', 'gate', 'slider', 'hatch', 'cupboard', 'wardrobe', or a shape of your own with an entry of E.FIXTURES (or a way in o). null for an unknown shape
- `map.floorAt(x, y)`: floor tag from the legend ({ floor: 'water' }) at a world point, or null
- `map.floorBytes()`: the bytes the baked floors hold now (each view's, chunks and the lighting's canvases counted): what a big map's floor costs in memory
- `map.frictionAt(x, y, z = 0)`: the grip of the ground under the world point (x, y) for feet at z (0 to 1; 1: as ground does): the friction of the wall type whose top they stand on (types[id].friction), else of the floor's tag there (the map's friction table, { tag: grip }), else 1
- `map.groundAt(x, y, r = 0, z = 1e9, step = 2)`: highest surface under a circle footprint that a body at height z can stand on (floor = 0)
- `map.height(cx, cy)`: a cell's top: its wall's h, 0 on the floor, 1e9 outside the map (the height rules: E.HEIGHTS)
- `map.heightAt(x, y)`: wall height at a world point (0 on the floor; on a slope, section 13c, its top under that point)
- `map.isFront(cx, cy, view)`: is wall cell (cx, cy) in front of what the camera looks at, so cutaway cuts it down to its type's cutH (6 by default) in this view? A game may replace it on its map (map.isFront = (cx, cy, view) => ...)
- `map.landing(from, dir, o = {})`: where a jump from `from` in direction dir lands across a gap: past the first drop ahead (a top more than step below its feet), the nearest spot min..max away that rises at most rise and falls at most drop from its feet, stands above the gap's bottom, has room to stand, and that a jump arc peaking apex above the higher end clears (arcClear). { x, y, z, d } or null (a wall before any gap, or nowhere to land). o: { min: 35, max: 83, rise: 11, drop: 18, apex: 20 }
- `map.ledge(from, dir, o = {})`: a ledge to climb: in direction dir from `from`, the nearest top that rises min..rise above its feet within reach, with room to stand past the edge, looking straight ahead and spread radians to each side (a gap first means a jump: landing). { x, y, z (the spot to stand on top), rise, facing (the angle climbed), edge: [x, y] (where the hands grip) } or null. o: { reach: 18, min: 4, rise: 82, spread: .28, h: from.h } (h: how tall it is there: no solid shape in its way)
- `map.los(x0, y0, x1, y1)`: line of sight across the ground (true if nothing solid in between). It ignores heights: sight() is the one that sees over a low wall and from a roof
- `map.moveSolid(sol, x, y, z, o)`: move a solid: map.moveSolid(sol, x, y, z, o) places it anew as map.solid placed it (x, y, z: where it stands now, each as it was when left out; o: placement options to change, { facing } turns it) and returns it. Call it before the bodies' updates: a body standing on its top goes with it (body.riding), one beside it is pushed out of its way. Draw it where it is: r.shape(sol.shape, sol.px, sol.py, sol.z, sol.o). The map's version stays as it is, so a flow field reads the solid's new place when the map next changes (map.version++ once it has come to rest)
- `map.queueWalls(r)`: queue every visible wall box. Call once per frame after drawFloor.
- `map.ray(a, b, o = {})`: the first cell top that rises above the straight segment from a to b ({ x, y, z } world points; o.eye and o.target lift each end): { clear, t (0..1 along it), x, y, z } where it stops (b's point when clear). It walks every cell the segment crosses, not samples; a top level with the segment doesn't block it, and outside the map is solid
- `map.set(cx, cy, v)`: put wall type v at a cell (0 opens it: a door, a broken wall); bumps version, so caches and flow fields rebuild
- `map.setCarry(cx, cy, v)`: have one cell carry at a speed of its own: [vx, vy] ([0, 0]: not at all; null: its floor tag's again)
- `map.setDepth(cx, cy, d)`: give one cell a depth of water of its own (0: none there; null: its floor tag's again)
- `map.setFloor(cx, cy, tag, block)`: give a cell a floor tag ('water', 'grass', what floorTex and floorAt read), and block it (deep water, lava) or not
- `map.sight(a, b, o = {})`: can a's eyes (z + eye) see b's chest (z + chest)? E.HEIGHTS gives both unless o ({ eye, target }) or the bodies' own eye and chest say otherwise. A guard sees over a planter lower than its eyes, and down from a roof; a body hidden (inside a wardrobe or a barrel: its hidden) it sees not
- `map.slopeAt(x, y)`: the ground's slope at a world point: [gx, gy], its rise over run eastward and southward (1 is 45 degrees; [0, 0] on the level, on a wall's top and off a slope: section 13c)
- `map.slopes()`: true when one of the map's wall types is a slope (section 13c: types[id].slope). Read from the types when the map is made and again whenever its cells change (set, fill): a type made a slope later counts from then
- `map.solid(id, x, y, z = 0, o = {})`: make a shape solid in this map: map.solid(id | entry, x, y, z, o) with r.shape's placement (facing, scale, flip, params; and height, its top's height over its foot where that is not its shape's: E.shapeBox) -> the solid ({ x, y (the footprint's middle), z, top, hx, hy, c, s, shape, px, py (where it was placed), o (its placement options, a copy), moved (map.moveSolid has moved it) }; map.solids holds them; what stands on one sorts after it). A body overlapping its span in height is pushed out of its footprint; one coming down onto it lands on its top; one wholly below passes under. Register solids before the bodies' updates; drawing never sets them. sol.pushable = true lets a mover with shove push and pull it (section 17m)
- `map.solidAt(x, y)`: solidCell at a world point
- `map.solidCell(cx, cy)`: true where a cell has a wall (or is outside the map); walkable() also counts blocked floor
- `map.solidFits(sol, x, y, z, o)`: would a solid stand free at a place? map.solidFits(sol, x, y, z, o): true when the solid, placed as map.moveSolid would place it (x, y, z: each as it is when left out; o: placement options to change), overlaps no wall, no other solid and not the map's edge, and has floor on its own level under all of it: no drop, no step, no blocked floor. It moves nothing: a block of the game's asks before it moves, and so does a mover's shove (section 17m)
- `map.stairs(x, y, z = 0, o = {})`: a flight of stairs made solid in this map, a solid per step, so a body walks up it a step at a time: map.stairs(x, y, z, o) places the core library's stairs (section 21f) with its foot, the middle of its first step's front, at x, y, z, climbing the way it faces (o.facing: radians, south by default, as any solid's; scale, flip) -> { steps: [the solids, from the foot up], n, rise, tread, top: the height of its last step }. o: n (6 steps), rise (3: a house's), tread (5 deep), w (16 wide). A body walks up and down it on its feet with step and stepDown at least its rise: E.Mover's stairs
- `map.standable(x, y, z, r = 5, step = HEIGHTS.step, h = 0)`: can a body of radius r stand at (x, y) with its feet at z? Nothing under its footprint rises above z + step (it would collide), no blocked floor (water, lava) is under it at floor level, and a top within step below z holds it up. With h, how tall it is, no solid shape (map.solid) is in its way either: a crate that stands there, a beam low over it
- `map.toCell(x, y)`: world point -> [cx, cy] cell (center(cx, cy) goes back)
- `map.topAt(cx, cy, x, y)`: the height of cell (cx, cy)'s top under the world point (x, y), taken at the point of the cell nearest it: a wall's h, 0 on the floor, 1e9 outside the map, and on a slope (section 13c) from its h0 (0) at its low side to its h
- `map.walkable(cx, cy)`: true where a body can walk: no wall and not a blocked floor (water, lava). Pathfinding uses this.
- `map.wall(from, dir, o = {})`: the wall face a body touches or faces: from `from`, in direction dir (an angle or [dx, dy]), the first point within reach whose top rises more than a step above its feet. { x, y (on the face), nx, ny (the face's normal, out toward the body), top (how high it rises there), bottom (the floor at its foot), facing (the angle into it) } or null. Cells give axis faces; a map.solid box, the face back along dir. o: { reach: from.r + 4 }
- `map.T`: the tile size in world units (16)
- `map.air`: the color the distance takes there ('#hex'; undefined: the dark's, or a dusk blue)
- `map.ao`: contact shadow width (world units) along the foot of walls; 0 turns it off
- `map.blocked`: cells nobody can walk on (deep water, lava, pits): legend { floor: 'water', block: true } or TileMap { block: ['water'] }
- `map.carry`: { tag: [vx, vy] } for the cells with that floor tag: how fast the floor or the water there carries what is on it, world units a second (no entry: it does not), for the bodies that mind it (section 13f). A legend entry says its cells' own ({ floor: 'belt', carry: [60, 0] }), and map.setCarry one cell's
- `map.cells`: the wall type id of every cell, row by row (index cy * w + cx; change one with set)
- `map.chunks`: the floor baked in squares of 64 screen pixels as the camera comes to them (its colors and the GPU lighting's canvas both), the far ones let go, so a 256 x 256-cell map costs what the screen shows, and any map's first picture waits for what it shows, not for the whole floor; a change to cells re-bakes only the squares over them. True, false, or by default when the map has more than 128 x 128 cells
- `map.cutAt`: where a side view cuts the map open, a y or (renderer) => y (undefined: where the camera looks)
- `map.cutaway`: walls between the camera and the floor drop low (types with cut: true; false turns it off)
- `map.depth`: { tag: units } for the cells with that floor tag: how deep the water is there, its bed that far under its surface (no entry: none), for the bodies that swim under it (section 13e). A legend entry says its cells' own ({ floor: 'water', block: true, depth: 20 }), and map.setDepth one cell's
- `map.floorBudget`: the bytes the floor's bakes may hold (64 MB): past it the least recently used go (floorBytes())
- `map.floorMat`: a material (E.MATERIALS id or '#hex pattern') for every floor cell
- `map.floorMats`: { tag: material } for the cells with that floor tag, over floorMat (untagged cells have the tag null). Either stands in for floorTex
- `map.floorTags`: each cell's floor tag from the legend ('water', 'lava', ...), row by row, or null for a map built from cells
- `map.floorTex`: floorTex(x, y, tag, view) -> [r, g, b], the floor's color per pixel
- `map.floors`: the baked floor images by view (floors = {} re-bakes them after floorTex changes)
- `map.friction`: { tag: grip } for the cells with that floor tag: how well the floor holds a foot there (1, or no entry: as ground does; ice .15), for the bodies that mind it (section 13d). A wall type says its top's: types[id].friction
- `map.h`, `map.w`: the map's size in cells
- `map.haze`: how much of it (1; 0: none)
- `map.laid`: were a floor tag's stones laid by hand, so that flags show on the cut: true, false or (tag) => either (undefined: by the tag's name). All four are the game's to set (section 13g)
- `map.light`: null shades wall faces with the shapes' light (from the viewer's upper left: a face toward it lit, the other face of a corner a shade darker, in every view), or a direction [x, y, 0] the light comes from
- `map.outside`: the ground beyond the map (ground views): undefined continues the map's floor past its edge, darkening into one color that fills the rest of the screen, a color ('#2a2630') fades into that, false leaves it empty
- `map.shimmer`: animated sparkle on floor cells tagged 'water' or 'lava'
- `map.spawns`: spawn points from the ASCII rows: { tag, ch, cx, cy, x, y, z } (x, y = cell center)
- `map.types`: the wall types by id ({ h, top, side, face, roof, cut, ... })
- `map.version = 0`: counts every change to cells and blocked cells (set, block), so caches and flow fields know to rebuild (map.version++ tells them of a change of your own; the walls' pictures too, which let a cell that is only blocked or freed go by)
- `map.wind`: [wx, wy], the air's own speed over the whole map, world units a second, the game's to set a gust at a time (null: still air), for the bodies that mind it (section 13f)
- `map.solids`: ... body will stand paths a flow field links a slope to the cells at its foot and its head, and to a slope beside it solids a solid shape finds no footing on a slope (solidFits) drawing its block is a wedge in every view: its top by t.top and t.roof, .. (section 13c)

## 13b. Materials

- `E.MATERIALS: brick, stone, rock, plank, timber, plaster, hedge, speckle, plain, tiles, slab, leaves, grass, flagstone, ... (61)`: the materials by id: { color, pattern, ...its numbers, ramp, glow } or a painter of a surface (face, roof, floor, tile); add your own: E.MATERIALS.oak = { color: '#8a5a36', pattern: 'planks', bw: 3 }. Any material id takes '#hex pattern key=value' too
- `E.PATTERNS`: the patterns, by name: (s, m) => a tone step (-1 .. +2) at a point s of a surface, for a material m's numbers. Add your own: E.PATTERNS.waves = (s, m) => Math.sin(s.u / (m.size || 3)) > .8 ? 1 : 0
- `E.PATTERNS.bark(s)`: fissures running up a trunk; a cut end shows its rings
- `E.PATTERNS.bricks(s, m)`: running bond, bw x bh (6 x 3), mortar a step darker (mortar: its step)
- `E.PATTERNS.cloth(s, m)`: a fine weave and soft folds (fold .9)
- `E.PATTERNS.crate(s, m)`: a framed and braced crate side (frame 2 wide, a diagonal brace, boards bw 3 inside); lids are planks
- `E.PATTERNS.foliage(s, m)`: leaf clumps (size 3.5), each lit at its top and dark at its foot, a few bright leaves
- `E.PATTERNS.glaze(s)`: a glossy shine where the light is strongest, a few specks
- `E.PATTERNS.metal(s, m)`: hard light (a shine where lit, darker in shade); rivet: a rivet every rivet units
- `E.PATTERNS.noise(s, m)`: soft patches (scale 4)
- `E.PATTERNS.none()`: the light's bands alone
- `E.PATTERNS.planks(s, m)`: boards bw wide (3) with joints and butt ends every len (14); along u on lids and flat sides, along v (staves) on turned surfaces; dir: 'v' turns them on flat faces
- `E.PATTERNS.shingles(s, m)`: staggered rows of roof tiles (course 2.5, bw 4)
- `E.PATTERNS.speck(s, m)`: dark and light specks (amount .08)
- `E.PATTERNS.stones(s, m)`: irregular stones (Voronoi cells about size across, 5) with dark joints and a lit rim
- `E.PATTERNS.thatch(s, m)`: straw in overlapping courses (course 3)
- `E.PATTERNS.tiles(s, m)`: square tiles size (4) with grout
- `E.material(id, local, kind = 'material', depth = 0)`: a material ready to draw: { q (its entry), ramp (five [r, g, b], dark to light), hexes (the same as '#rrggbb'), pat (its pattern), glow }. id: an id (looked up in local first, a set's own, then E.MATERIALS), a shorthand string or an entry; kind names the surface, for the warning when the id is unknown (then null)

## 14. Flow field

- `new E.FlowField(map, o = {}) → flow`: new E.FlowField(map, { step: 2, climb: 0, drop: 0, jump: 0 }): distances over the tops a body can stand on (E.HEIGHTS). With no options it covers the floor (and walls no higher than step, which bodies walk over); a target on a roof gets a field across the roofs it connects to
- `new E.FlowField({ step, climb, drop })`: next-door cells connect when their tops differ by at most step, or going up by up to climb and down by up to drop (agents that climb walls or hop down)
- `new E.FlowField({ jump })`: (world units) links tops across a gap that a jump clears, straight along a row or column, by map.landing's rules (up to jumpRise higher, 11, and jumpDrop lower, 18): an agent with E.Mover's leap chases across roofs. With jump, distances are travel: a jump of k cells costs k, and a climb 1 plus its rise in cells (climbing is slow), so a chase leaps a gap rather than drop into the street and climb back up
- `flow.dir(x, y, fx, fy)`: normalized ground direction to walk from (x, y) toward the target (straight at it where the field doesn't reach)
- `flow.next(x, y)`: the next cell to head for from (x, y): { x, y, z (its center and top), kind: 'walk' | 'climb' | 'drop' | 'jump', edge (how far (x, y) is from the side of its cell it leaves by) }, or null where the field doesn't reach (or at the target). An AI standing on the ground presses jump for a 'climb' or a 'jump' once edge is under its radius plus a little (E.Mover climbs or leaps; a press in the air would be kept for the landing)
- `flow.update(x, y)`: aim the field at a world point, or at several (update([[x, y], ...]): each cell leads to the nearest, the heroes a horde chases); it rebuilds only when a target's cell or the map (map.version) changes. A map.solid shape standing on the floor raises the cells under it to its top (a crate is walked round, a low step climbed)
- `flow.climb`: how much higher a next-door top may be (an agent that climbs walls)
- `flow.d`: each cell's distance in steps to the target cell (1e9 where it can't get there), row by row
- `flow.drop`: how much lower (an agent that hops down)
- `flow.jump`: the widest gap jumped (world units, 0 = none)
- `flow.jumpDrop`, `flow.jumpRise`: how much higher and lower a jump may land
- `flow.map`: the map it paths over
- `flow.step`: the height difference walked over freely (2)
- `flow.tx = -1`, `flow.ty = -1`: the target's cell
- `flow.version = -1`: the map's version it was built for

## 15. Texture helpers for floortex functions

- `E.tex`: floor textures for a TileMap's floorTex(x, y), each giving [r, g, b] at a world point; as materials too: floorMat: 'grass'. Each has colors of its own, and takes yours as hex colors: E.tex.grass(x, y, { base: '#4a7a3a' })
- `E.tex.checker(x, y, o = {})`: checkerboard tiles (castle floors, bonus rooms). o: { a, b, size }
- `E.tex.dirt(x, y, o = {})`: dirt, sand or snow: base color with soft noise and specks. o: { base, dark, light }
- `E.tex.flagstone(x, y, o = FLAG_PAL, size = 16)`: stone flagstones in running-bond rows. o: { stones: [a few], mortar, hi, lo, speck } colors; size: a stone's (16)
- `E.tex.grass(x, y, o = {})`: grass with darker tufts and a few flowers. o: { base, dark, light, flower } hex colors
- `E.tex.plain(x, y, o = {})`: plain color with light noise, for roads, carpets and space floors. o: { base, amount }
- `E.tex.planks(x, y, o = {})`: wooden floor boards running along x. o: { base, dark, line }
- `E.tex.water(x, y, o = {})`: water with static ripple lines (baked, so it does not move). o: { base, dark, light }

## 16. Platform map

- `new E.PlatformMap(o = {}) → level`: { rows: [...ASCII, top row first...], legend: { '#': 1, '@': 'hero' }, types: { 1: {...} }, tile: 16, depth: 16 }. Tile kinds: 'solid' (default) | 'oneway' | 'ladder' | 'slope' | 'hazard' | 'deco' | 'back'
- `level.bounds(view)`: projected pixel bounds of the level for this view (use for game.cam.bounds)
- `level.cell(cx, cz)`: tile id at column cx, row cz (cz = 0 is the bottom). Left and right of the level are solid walls unless edges: 'open'
- `level.cellsTouching(b, what)`: tiles overlapped by a body box { x, z, w, h }: [{ cx, cz, id, kind }] (optionally only one kind or id)
- `level.center(cx, cz)`: a cell's center -> [x, z]
- `level.crumble(cx, cz, holds = .5, respawn = 3)`: start a crumbling block at a cell going, once (it falls away after holds seconds and comes back after respawn more; 0: never; update(dt) runs them, each step); returns its record
- `level.draw(r)`: draw the level as the background layer: call right after r.sky() and before anything else
- `level.drawWater(r, alpha = .45)`: draw the water tiles see-through over what is in them (call it after the actors are queued: an overlay)
- `level.find(tag)`: the first spawn with this tag ({ x, y: 0, z, cx, cz }), or null
- `level.findAll(tag)`: every spawn with this tag
- `level.fixture(id, x, y, z = 0, o)`: place a thing worked by hand, as map.fixture does (section 24): level.fixture('switch', x, -6, z, { facing: 0 }), level.fixture('door', x, -8, z, { facing: Math.PI }). -> its E.Fixture: update(dt, [hero]) each step before the bodies, draw(r) each frame, hero.operate(it)
- `level.groundBelow(x, z)`: top of the highest solid or one-way tile at or below height z in this column, or null over a pit
- `level.height`: the level's height in world units (width is its width)
- `level.kind(cx, cz)`: a cell's kind: 'solid', 'oneway', 'ladder', 'slope', 'hazard', 'deco' or 'back', null when empty ('solid' outside)
- `level.kindAt(x, z)`: kind() at a world point
- `level.lane()`: the level as a map of the ground views (section 13), for what asks for one: a lane through it, two cells into the picture and two out of it. E.pairFor(hero, foe, { map: level.lane }); an action a body plays has it by itself (section 37)
- `level.move(b, dt, solids)`: Move a body { x, z, vx, vz, w, h } (x = center, z = feet, vz > 0 = up) by its velocity, colliding with the level. Sets b.onGround, b.onOneWay, b.hitWall (-1 left, 1 right, 0), b.hitCeiling, b.bumped ({ cx, cz, id } of a ceiling tile hit from below, for ? blocks and bricks) and b.ground (the moving solid it stands on). One-way tiles hold the body from above unless b.drop > 0. solids: optional array of extra boxes { x, z, w, h, vx, vz, oneway } (moving platforms, elevators, crates) that also carry what stands on them.
- `level.moveSolid(sol, x, y, z, o)`: move a solid of the level's, as map.moveSolid does; what stands on it goes with it
- `level.set(cx, cz, id)`: put tile type id at a cell (0 clears it; cz counts from the bottom row); bumps version
- `level.slopeZ(cx, cz, x)`: surface height of a slope tile at world x
- `level.solid(id, x, y, z = 0, o)`: place a shape in the level and make it solid, as map.solid does (section 21g): level.solid('crate', x, y, z, o). y is its depth, 0 the play plane: what stands clear of that is behind who walks there, or before him. -> the solid; draw it with r.shape(s.shape, s.px, s.py, s.z, s.o)
- `level.solidAt(x, z)`: true where a world point is inside a solid tile
- `level.solids()`: the shapes placed in the level (level.solid, level.fixture: section 37), as a tile map's: draw each with r.shape(s.shape, s.px, s.py, s.z, s.o) (a fixture draws itself: s.thing)
- `level.toCell(x, z)`: a world point -> [cx, cz]
- `level.touching(b, what)`: does the body box overlap a tile of this kind ('hazard', 'ladder', ...) or id?
- `level.update(dt)`: run the crumbling blocks one step: a block falls away when its time is up, and comes back after its respawn
- `level.width`: width and height of the level in world units
- `level.wind()`: the wind over the level, the game's to set (a gust at a time), for a body with forces (section 37): a number, over 0 to the right, or [wx, 0]; null: still air
- `level.T`: the tile size (16)
- `level.cells`: stored bottom row first: cz = 0 is the lowest row and z grows upward
- `level.crumbling`: the blocks going ({ cx, cz, id, t: seconds before it falls, back })
- `level.depth`: how deep tiles are drawn in tilted views, world units (the tile size)
- `level.edges`: 'solid' (the default) makes the level's left and right edges walls, 'open' lets bodies walk off them
- `level.h`, `level.w`: the level's size in cells
- `level.spawns`: spawn points: { tag, ch, cx, cz, x, y: 0, z } with x = cell center and z = bottom of the cell (feet)
- `level.types`: the tile types by id, with their defaults filled in ({ kind, style, side, top, ... })
- `level.version = 0`: counts every change to the cells (set)

## 16b. Platformer

- `new E.Platformer(o = {}) → hero`: a side-scroller character body with modern, forgiving controls (coyote time, jump buffering, variable jump height, optional double jump, wall jump, dash, ladders, knockback). const hero = new E.Platformer({ x, z, w: 8, h: 22 }); update: hero.update(dt, level, game.input) (or an intent object for enemies: { x: -1..1, jump, jumpPressed, up, down, dash }) then read hero.onGround, hero.jumped, hero.landed, hero.facing (1 or -1), hero.climbing, hero.air draw a Humanoid with rig.update(dt, hero.rigState()) Units: world units per second. One tile = 16. A 285 jump with gravity 800 clears about 3 tiles.
- `hero.ail(name, o)`: something ails it, a word of E.AILMENTS (section 28): hero.ail('stuck'), hero.ail('afraid', { time: 2, from: ghost, k: .8 }), hero.ail('stuck', null): over with it, hero.ail(null): with all of them. time: its seconds (the entry's own; Infinity: until it is let go); from: what it is from (a thing with an x, or -1 or 1, the way it drives him); k: how strong, 0 to 1. True when it took
- `hero.ailing`: what ails it, or null: { name: the one that shows, whole: it has no control at all, hands, jump: does it leave them (a swing of the game's waits for hands), pace, turn: the share of its speeds, sway }
- `hero.ails(name)`: how much of an ailment is left, 1 as it takes it and 0 when it has none: if (hero.ails('frozen')) ...
- `hero.can(name)`: would it do that move, where the world lets it? hero.can('ledge'), hero.can('dive'): false for one its moves leave out, and for one whose switch is off (section 11m). Ask it for a sign, a prompt or an AI; where a ladder is, is the map's to say
- `hero.canOperate(thing, o)`: would operate(thing, o) take it now (section 24)?
- `hero.dodge(dir, dist = 34 * this.size)`: a dodge roll the way dir says (the stick's x, a side: 1 or -1, an angle; left out, the way it faces), dist far (34 times its size): hits miss in its middle. It stops at a wall, follows a slope, and off an edge it is thrown out over it, still rolling. Returns the action, or null: it is not on its feet and free. Thrown down it is a try at a breakfall in the air; lying (falls) it rolls up onto its feet that way, or with no way turns over where it is
- `hero.does(name)`: what it is doing by that name, or null (section 11c)
- `hero.drag(thing)`: drag a thing along the floor, walking backward (section 19j)
- `hero.faceTo(thing)`: turn to face a thing from where it stands, for a talk (section 19m): facingTo, faced. A point nearer the player than it is ([x, 20]) turns it out of the picture, to him. null lets it go
- `hero.invulnerable`: true while hits should miss: flinching from a hit, thrown down (downed), or in the mercy time after: if (!hero.invulnerable && level.touching(hero, 'hazard')) { hp--; hero.knock(-hero.facing, {}); }
- `hero.kneelAt(thing, o)`: go down on a knee and work with its hands (section 19v): kneeling, worked, workDone; null: up again
- `hero.knock(dir, speed = 130, up = 170, stun = .3)`: a hit. knock(dir, speed, up, stun) pushes the body the way dir (-1 or 1) and it flinches without control for stun seconds: it always lands, as ever. knock(from, o) is the fuller hit (section 16d), the Mover's by the same names. from: who or what hit it (anything with an x: it is thrown the other way) or the way it is thrown (-1 or 1); o: { speed, up, stun, down: true (a hard hit: it is thrown down, lies there and gets up by itself), lie: the seconds it lies (.35), mercy: the seconds hits miss after it (.6), turn: false (it keeps its facing), force: true (it lands even while hits miss) }. Either way it lets go of a ledge, a rope, bars, a wall and a swing, and a roll, a charge and a trick end. Returns true when the hit landed
- `hero.leanOn(thing, o)`: lean on a thing until it moves (section 19v): leaning
- `hero.lookBack(thing)`: what it runs from, glanced back at (section 19u); null lets it be
- `hero.mass`: how heavy it is: 1 as it always was, 2 twice that, .5 half (an option, and to be set at any time: armour put on). Its starts, stops, turns and rolls, and what a blow does to it, go by it, and its rigState tells its figure (section 11m)
- `hero.operate(thing, o)`: work a thing by hand (section 24): a switch, a door, a valve, placed by level.fixture. operating is the thing
- `hero.place(x, z)`: put it somewhere, standing, with nothing left of what it was doing: no hold, swing, dash, trick, hit or thing in its hands
- `hero.play(name, o = {})`: do an action for a while, as the ground views' body does (section 11c): hero.play('drink'), a gesture, a two-bodied one ({ other }). One that leaves the way it goes to its own step goes on over that (doing); one that moves the body (roll, turnOver, takedown) has it until it ends (action), through this level's floors and walls. Returns the E.Action, or null where the ground body's play would
- `hero.putDown()`: set what it holds down on the ground just ahead (behind, when a wall is in the way). Returns the thing, or null when it holds nothing, stands on nothing or has no room for it
- `hero.quickstep(dir, o)`: a quick step (section 27), its face kept where it is or to its lock (hero.lock = foe): back, in, or with no way a sway on the spot, and so where there is no room behind it to step back. dir: the stick's x, a side, an angle. Returns the action; true: the press is taken, and the step comes as soon as it may; null
- `hero.rap(thing, o)`: knock on a door (section 24)
- `hero.reach(at, o)`: reach into a thing or onto it, and out again (section 24): at: [x, y, z]
- `hero.release(up = 0)`: let go of a swing, keeping its speed (up: an extra upward speed)
- `hero.rigState(extra)`: state for Humanoid.update: rig.update(dt, hero.rigState({ attack }))
- `hero.sheathe()`: put its blade away on the move (section 19k): sheathed
- `hero.sit(seat, o)`: get onto a seat (section 19z): seated, seating, seatStick. E.seat({ at: [x, 0, z + 7], facing: 0 (east), front: true }) is a chair in profile, facing: Math.PI / 2 one that looks out at the player; lie: true a bed
- `hero.size`: how big it is, as its figure's size: 1 as it always was, 2 twice as tall (an option, and to be set at any time, where there is room). Its own lengths go by it, where its hands reach among them, and its rigState tells its figure; its speeds and its jump stay (section 11m)
- `hero.stand()`: get off the seat it is on (section 19z)
- `hero.startle(from, o)`: start at a near miss or a bang (section 19u). from: a thing, a side (1 or -1), or nothing
- `hero.stepping()`: which quick step it is in: 'back' | 'in' | 'sway', or null (section 27)
- `hero.stomp(thing, o)`: come down on a thing's top and spring off it (stomps: section 16e): if (hero.stomp(foe)) hurt(foe). thing: { x, z, w, h } (x its middle, z its feet; vz when it moves up or down); o: { bounce: the share of its jump speed it springs with (1), reach, band }. Returns 'stomp', 'slam' (out of a slam) or false; false in a copy without that section
- `hero.swingFrom(x, z, len)`: hang from a point (a grapple's hook, a whip's ring): a pendulum from (x, z) to its hands, len long (the distance now by default); left and right pump it, jump lets go with its speed (release() does too)
- `hero.take(thing, reach = 6 * this.size)`: pick up a thing within reach of its side (grab: true; reach: 6): any box { x, z, w, h } with x its middle and z its foot, as a body's are (a crate, a bomb, a stunned enemy's body). It stands on the ground, turns to the thing and lifts it over its head. Returns true when it took hold: holding is then the thing, and thing.heldBy the body. Until it lets go it runs at holdSpeed (.8 of its run) and does no trick, crouch or climb; toss() throws the thing and putDown() (or down, on the ground) sets it down; catching a ledge, bars or a ladder, swimming and a knock let go of it
- `hero.toss(o = {})`: throw what it holds: ahead and a little up (with up held: straight up), or at o.vx, o.vz. The thing is thrown (thing.thrown: the body) with its speed; an E.Platformer flies on it until it lands or meets a wall (crashed: the thrower, that one step). Returns the thing, or null when it holds nothing or is still lifting it
- `hero.trip(from, o)`: trip it (with stumble: true: section 19d), the way from says: a side, or away from a thing
- `hero.twirl()`: ask for a twirl (twirls: section 16f): it whirls round where it runs, jumps or falls, its arms flung out, for twirlTime seconds, and once each time it is in the air a twirl lifts it. A jump made while it whirls is a spin jump: higher, slow to fall, whirling until it lands. It starts as its step ends (twirled). Returns true when it can start now: not with one on or just over, its hands full, knocked, ducked, rolling, dashing, in a dive, a slam, a long jump or a flip, or holding on to something; false in a copy without that section
- `hero.twirlHit(thing, reach)`: true once a twirl for each thing its arms reach: if (hero.twirlHit(foe)) hurt(foe). thing: { x, z, w, h } (x its middle, z its feet); reach: how far past its own sides the arms reach (twirlReach: 8)
- `hero.twirling`: true while it twirls, 'jump' in a spin jump (section 16f)
- `hero.unsheathe()`: draw its blade on the move (section 19k)
- `hero.update(dt, level, ctl = {}, solids)`: move it one step: ctl is game.input or an intent { x: -1..1, jump, jumpPressed, up, down, dash } (enemies, bots); solids: moving platforms [{ x, z, w, h, vx, vz }] to stand on
- `hero.workAt(thing, o)`: work standing at a thing: a counter, a bench (section 19v): working
- `hero.accel = 900`, `hero.airAccel = 650`, `hero.decel = 1100`: how fast it speeds up and slows down on the ground and in the air
- `hero.air = false`: in the air, not climbing
- `hero.airJumps = 0`: extra jumps in the air (1 = double jump)
- `hero.breakfell = false`: with breakfall, true on the step a knockdown's landing is turned into a roll back onto its feet, the game's cue; it lasts that step: section 16h
- `hero.buffer = .13`: seconds a jump pressed before landing is kept
- `hero.climb = 70`: ladder speed
- `hero.climbing = false`: on a ladder
- `hero.coyote = .09`: seconds a jump still works after walking off a ledge
- `hero.cut = .45`: the share of upward speed kept when jump is let go early (short hops)
- `hero.dash = 0`: dash speed (0 = no dash)
- `hero.dashTime = .22`: seconds a dash lasts
- `hero.dashing = 0`: seconds of dash left
- `hero.downed = false`: a hard hit threw it down, until it is up again
- `hero.drop = 0`: seconds left of dropping through a one-way platform
- `hero.facing = 1`: 1 right, -1 left
- `hero.fallGravity = 1150`: while falling (snappier landings)
- `hero.gravity = 800`: while rising
- `hero.h = 22`, `hero.w = 8`: its box (x is its center, z its feet)
- `hero.hanging`: the ledge it hangs from ({ dir, top, cx }), or null
- `hero.hitWall`: keep wall contact while holding toward it
- `hero.holding`: the thing it holds, or null
- `hero.jump = 285`: the jump's starting speed
- `hero.jumped = false`, `hero.landed = false`: it jumped or landed this step
- `hero.lifting`: true while it lifts the thing or sets it down (it stands still)
- `hero.maxFall = 330`: the fastest fall
- `hero.mercy = 0`: seconds left in which hits miss (knock: section 16d)
- `hero.onBars`: the bars it hangs from ({ z }), or null
- `hero.onGround = false`: standing on something
- `hero.onRope = null`: true while on a rope (section 16c sets them)
- `hero.run = 95`: top running speed
- `hero.stompN = 0`: how many it has stomped since it last stood on the ground
- `hero.stomped = false`: 'stomp' or 'slam' on the step it came down on a thing's top and sprang off it (stomp: section 16e), else false
- `hero.stun = 0`: seconds of knockback left (no control)
- `hero.swinging`: the point it swings from ({ x, z, L: the length, a: the angle, w: the angular speed }), or null
- `hero.twirled = false`: 'twirl' on the step a twirl starts, 'lift' when it lifted it in the air, or 'jump' when a jump became a spin jump (twirl: section 16f), else false
- `hero.vx = 0`, `hero.vz = 0`: its speed
- `hero.wallJump = false`: jumps off walls
- `hero.wallSlide = 70`: the slowest fall against a wall
- `hero.x = 0`, `hero.z = 0`: its feet's position (side view: x right, z up)
- `hero.y = 0`: its depth (0)
- `hero.acrobatics`: acrobatics (true: all of them (section 16c)
- `hero.action`: DOING THINGS play(name, o), does(name), doing, action (11c) every entry of E.ACTIONS: a gesture, a drink, a pair ({ other }) (section 37)
- `hero.bonked`, `hero.jumpN`, `hero.skidding`, `hero.trick`: a wall met at speed knocks it back (bonked) trick names the move it is in ('double', 'triple', 'long', 'backflip', 'turnflip', 'slam', 'dive', 'slide', 'rollout', or null), jumpN the jump of a chain (1 to 3), skidding a turn at speed (section 16c)
- `hero.breakfall`: the side views' body, thrown down by a hard hit (knock(from, { down: true }): section 16d), turns its landing into a roll back onto its feet, as the ground views' does (section 19f, by the same names) (section 16h)
- `hero.breakfallTime`: in time no more than breakfallTime seconds (.2) before it lands: it rolls (.4 s, some 36 units: the stick's way if it is pushed, else the way it was thrown) and is on its feet, facing the way it rolled, with the mercy time still to come (section 16h)
- `hero.burning`, `hero.stumbling`: burning (true, or seconds: the game's) and it runs about stumble: true (19d) trip(from), a low box (curb, 10) met at a run, a landing between stumbleLand (.7) and a roll's: stumbling, stumbled (section 37)
- `hero.caught`: A ledge caught, a ladder, water and a knock let go of it (section 16c)
- `hero.chainBoost`, `hero.diveSpeed`, `hero.longSpeed`, `hero.slamSpeed`, `hero.slideGrip`: Its numbers: chainBoost ([1.15, 1.32] of jump), longSpeed (run * 1.9), diveSpeed (run * 1.6), slamSpeed, slideGrip (300) (section 16c)
- `hero.charge`: With momentum, down is the roll and the charge: the long jump and the backflip are the other bodies' (section 16c)
- `hero.climbAny`, `hero.crouchSlide`, `hero.falls`, `hero.glide`, `hero.guard`, `hero.landBySpeed`, `hero.shove`, `hero.stumble`: const hero = new E.Platformer({ x: 40, z: 16, crouch: true, ledge: { lower: true }, hitSides: true, crouchSlide: true, shove: true, guard: true, climbAny: true, glide: true, stumble: true, landBySpeed: true, falls: true }) (section 37)
- `hero.climbSpeed`: ... soon as its hands have it (wallCling, which it needs not say), and there up and down take it hand over hand at climbSpeed (34), over the top where there is room to stand, and down to the floor (section 37)
- `hero.climbUp`, `hero.clinging`, `hero.crouching`, `hero.rolling`, `hero.sprung`, `hero.swimming`: State for the rig and the game: crouching, hanging, climbUp, clinging, swimming, onRope, onBars, swinging, rolling, charge, sprung, splash (section 16c)
- `hero.crashed`, `hero.wall`: A thrown E.Platformer flies on that speed until it lands or meets a wall: crashed is its thrower, that one step (section 16c)
- `hero.crawlSpeed`, `hero.pump`, `hero.swimSpeed`: Numbers: crawlSpeed (a share of its run: .45), swimSpeed (run * .7), pump (how hard the stick drives a swing: 4) (section 16c)
- `hero.crouch`, `hero.ledge`, `hero.wallCling`: Options: crouch (down crouches into a box half as tall: crawl under a gap), ledge (catch a ledge falling past it: hang, climb up with up or jump, drop with down), wallCling (hold onto a wall pressed in the air (section 16c)
- `hero.dragging`: drag(thing), dragging (19j) (section 37)
- `hero.exhausted`: at nothing left (exhausted) it lets go, and holds on again at a third ledge: { lower: true } down pressed at a brink turns it about and lets it down to hang from the lip (.43 s), and held as it creeps off one, it swings round on its belly and .. (section 37)
- `hero.facingTo`, `hero.sheathed`: sheathe, unsheathe, sheathed (19k) faceTo(thing), facingTo, faced (19m) turned to who speaks, from where it stands (section 37)
- `hero.falling`, `hero.landedHard`: after a long fall it flails (falling: seconds) and lands in a crouch (landedHard: true that step (section 16c)
- `hero.fell`: how far, on that step (section 37)
- `hero.fidget`: { fidget: false } leaves one out) has the body show what it is doing besides moving (section 16c)
- `hero.fidgetWait`: seconds before the first, 4) (section 16c)
- `hero.flopped`: It stops nearly dead with the biggest splash, and flopped is true that step (a slap, a laugh, a sting: the game's) (section 19c)
- `hero.force`: { force: true } lands all the same (never on a carried body) (section 16d)
- `hero.forces`: at its end, and by a jump, it is let go of with its speed WHAT BEFALLS IT forces: true (19n) level.wind: a number (over 0: to the right), or [wx, 0] (section 37)
- `hero.glideMin`: ... jump press in the air that nothing else has a use for (no coyote time, no wall to jump off, no air jump left, glideMin (24) over the ground) opens a sail: gliding, down at glideSink (26), along at glideSpeed (72) by the stick (section 37)
- `hero.glideSink`: ... coyote time, no wall to jump off, no air jump left, glideMin (24) over the ground) opens a sail: gliding, down at glideSink (26), along at glideSpeed (72) by the stick (section 37)
- `hero.glideSpeed`: ... off, no air jump left, glideMin (24) over the ground) opens a sail: gliding, down at glideSink (26), along at glideSpeed (72) by the stick (section 37)
- `hero.gliding`: ... use for (no coyote time, no wall to jump off, no air jump left, glideMin (24) over the ground) opens a sail: gliding, down at glideSink (26), along at glideSpeed (72) by the stick (section 37)
- `hero.grab`: A lookAt of the game's wins: hero.rigState({ lookAt: coin }) grab (true (section 16c)
- `hero.gripRest`: a second while a hand is off, or within gripRest seconds (3) of the last slip, knocks it off (section 16g)
- `hero.gripSlip`: the side views' body, holding on by its hands (a lip, a wall it clings to, a ladder, a rope, bars), does not let go at the first hit, as the ground views' does not (section 19, by the same names) (section 16g)
- `hero.ground`: stomped is 'stomp' or 'slam' on that step, and stompN counts the things stomped since it last stood on the ground (a combo's score) (section 16e)
- `hero.guarding`: The stick lets it go guard: true (19x) held by block (guardButton names another action), or an intent's block: guarding, blocked, parried, guardMax, guardLeft, guardBroken, guardPose (section 37)
- `hero.hardFall`: the seconds that takes, .7) wall a body with wallJump slides down a wall with a hand and a foot on it (wallSliding: the wall's side), and its jump off the wall kicks away instead of flinching head its head has a life of its own (section .. (section 16c)
- `hero.heldBy`: The thing has heldBy while it is held (and is not solid: leave it among the body's solids) and thrown once it is thrown (section 16c)
- `hero.hidden`: left out, the nearest door that stands open there, within 40, and with none straight in from where it stands), turns into the picture, goes dist (16) that way and is gone: hidden, for the game to draw it not (its y says how far in it is, to fade it by) (section 37)
- `hero.hipSliding`: ... crouchSlide: true (19l) down pressed at a run (slideFrom: .8 of its run, or faster) drops it on a hip, feet first: hipSliding, half as tall (section 37)
- `hero.hitCeiling`, `hero.onOneWay`: What level.move says of it each step, as of any box it moves: hitCeiling, bumped, onOneWay (it stands on a one-way tile) (section 16c)
- `hero.hitSides`: the side views' body takes a hit by its weight and on the side it came from, as the ground views' does (section 19g, by the same names) (section 16i)
- `hero.holdSpeed`, `hero.holdZ`, `hero.tossSpeed`, `hero.tossUp`: Its numbers: holdSpeed (.8 of its run), holdZ (how high over its feet the thing rides: its height * 1.3 + 1, over a rig's head), tossSpeed (run * 2.3), tossUp (jump * .45).  (section 16c)
- `hero.hotFoot`, `hero.hotGround`, `hero.stung`: (A floor that carries does so with no switch: section 16c) hotGround: true (19e) a tile type with hot: true, or a name, hot: 'coals' (hotGround: ['coals'] names those that count): it hops from foot to foot: stung, hotFoot, hotHop (section 37)
- `hero.hurt`: it was hurtAt or more, where the game says one (falls: onto its hands and knees) falls: true (25) with hitSides, thrown down it lies by the side it was struck on (lying), turns over in a long flight (tumbleFrom: .5 s, which a hard hit .. (section 37)
- `hero.hurtAt`: hurt: it was hurtAt or more, where the game says one (falls: onto its hands and knees) falls: true (25) with hitSides, thrown down it lies by the side it was struck on (lying), turns over in a long flight (tumbleFrom: .5 s, which a hard hit .. (section 37)
- `hero.idle`: where there is room it sits down, and later dozes off (idle: seconds left alone (section 16c)
- `hero.kickOff`: true is a word of its own: a jump from a hang with the stick held away from the wall kicks off backwards, as it did, and the rig's state then says kickOff, 1 dying away in a quarter of a second (section 16g)
- `hero.kneeling`, `hero.leaning`, `hero.workDone`, `hero.working`: lie: true is a bed, its facing where the feet are kneelAt, workAt, leanOn, kneeling, working, leaning, workDone (19v) (section 37)
- `hero.landFrom`: ... landBySpeed: true (17u) here by how far it fell from the top of its flight (its falls soon go no faster: maxFall): under landFrom (3) nothing, 1 at landHand (twice as high as it jumps): its knees, a hand to the floor, and on the move from 1 .. (section 37)
- `hero.landHand`: ... far it fell from the top of its flight (its falls soon go no faster: maxFall): under landFrom (3) nothing, 1 at landHand (twice as high as it jumps): its knees, a hand to the floor, and on the move from 1 on a roll (rollOn: one that keeps its .. (section 37)
- `hero.lift`: a number, or hero => one: up that fast instead (a draught) (section 37)
- `hero.lively`: lively (true: all of them (section 16c)
- `hero.looking`: ... wheels its arms (teetering: the drop's side) look up held standing still: it leans back, a hand over its eyes (looking: pan the camera by it) fidget left alone it glances round, stretches and taps a foot (section 16c)
- `hero.lookingBack`, `hero.looksBack`, `hero.startled`: startle(from), startled, lookBack(thing), lookingBack, looksBack (19u) (section 37)
- `hero.lying`: lying (falls) it rolls from there up onto its feet, and with no way turns over where it is quickstep(dir, o) (27) back (26), in, or with no way a sway on the spot (section 37)
- `hero.momentum`: jump leaps off), momentum (slopes speed it up downhill and slow it uphill, past its run speed up to top (section 16c)
- `hero.moves`: the moves it has, by name, or { roll: false }, those it has not (left out: all; section 11m) (section 16c)
- `hero.onRail`, `hero.rails`: The sail is the game's to draw rails: [{ x, z, x2, z2, slide }] (17p) hand over hand under a rail, or down a line (slide: true, or its top speed): onRail, caught, railSpeed (34), railSlide (150) (section 37)
- `hero.operating`: shoveStep: how far it went this step (dust, a scrape) operate(thing, o), canOperate, reach(at, o), rap(door, o), operating (24) what level.fixture has placed: doors, switches, drawers, a valve, a plate.. (section 37)
- `hero.plunge`: how a body goes into the water, in both bodies by the same names (section 19c)
- `hero.plungeMin`, `hero.plunging`: By how it met the water, plunging says which until it swims: 'feet' feet first: a jump or a fall that met the water at plungeMin (150 units a second) or faster (section 19c)
- `hero.plungeSteep`: 'dive' in a dive, steeply (plungeSteep: .75 radians from level, or more): it goes in straight and keeps its way, gliding on under the surface, and comes up swimming further on (section 19c)
- `hero.plungeTime`: A plunge lasts plungeTime seconds ({ feet: .35, dive: .5, flop: .6 }: give the ones to change) (section 19c)
- `hero.pulling`: pulling (section 37)
- `hero.pushing`: push held against a wall it stands at, it leans in and shoves (pushing: the wall's side) teeter stopped with most of its width over a drop, it sways and wheels its arms (teetering: the drop's side) look up held standing still: it leans back, .. (section 16c)
- `hero.riseRunning`: with the stick held, the end of a slide, a climb up or a get-up is already the run (true; section 19r) (section 37)
- `hero.rollOn`: ... 1 at landHand (twice as high as it jumps): its knees, a hand to the floor, and on the move from 1 on a roll (rollOn: one that keeps its speed) (section 37)
- `hero.rungAt`: A game that draws its own gives a number, how far apart they are (8, say), and rungAt, the height of any one of them (0) (section 19b)
- `hero.rungs`: rungs on it (new E.Platformer({ x, z, rungs: true })) says where their rungs are, and with it its rig state says rungs, rungZ, hangZ and ladder too, and turns its back (section 19b)
- `hero.seated`: const hit = use.update(dt, hero, [hero.seated || seat, door]) (section 37)
- `hero.shoveDelay`, `hero.shoveSpeed`: Run head-on at it, on the floor it stands on, and after shoveDelay (.25 s) it goes ahead at shoveSpeed (30) (section 37)
- `hero.shoveStep`: how far it went this step (dust, a scrape) operate(thing, o), canOperate, reach(at, o), rap(door, o), operating (24) what level.fixture has placed: doors, switches, drawers, a valve, a plate.. (section 37)
- `hero.shoving`: the box its hands are on (its of: the placed shape), or null (section 37)
- `hero.slammed`: slammed is true the step it lands (a crumbling block goes at once, a spring throws it higher), and a jump as it rises goes higher dive the dash button in the air (with down held, where the body has a dash of its own), or on the ground with no .. (section 16c)
- `hero.slideDrag`: slideDrag (90 a second, each second (section 37)
- `hero.slideEnd`, `hero.slideMin`: on ice so much less: a tile type's friction) slows it, as long as down is held, for slideMin (.3 s) at the least, until it is slower than slideEnd (half its run) (section 37)
- `hero.slideFrom`: ... there (9), and where there is no room for one back it is the sway crouchSlide: true (19l) down pressed at a run (slideFrom: .8 of its run, or faster) drops it on a hip, feet first: hipSliding, half as tall (section 37)
- `hero.slipHand`: slipHand says which (1: the right, -1: the left (section 16g)
- `hero.slipTime`: a first hit (knock, but for one that throws it down: { down: true }) is a slip: one hand loses its hold for slipTime seconds (.45) and slaps back on (section 16g)
- `hero.splash`: Its splash is the smaller (section 19c)
- `hero.splatted`: true on the step a wall takes it (a thud, dust, a shake) A game does the rest: the blow, its speed and what it costs (section 25)
- `hero.sprinting`: ... him, door.update(dt, [hero]), flies open before his shoulder (barged) where he runs into it at his full run (sprinting) and at 100 or more: for the last .14 s he comes at it low behind that shoulder (the state's charging: 27), and it gives as .. (section 37)
- `hero.stamina`: A ladder costs no stamina: it is a rest (section 19b)
- `hero.staminaMax`, `hero.tire`: With staminaMax it tires: tire: { climb: 9 (a second (section 37)
- `hero.staminaRegen`: a quarter of it hanging on), climbJump: 14 }, back at staminaRegen (35 a second) on its feet (section 37)
- `hero.stompBounce`: hero.stompBounce sets it for good (section 16e)
- `hero.stroke`: Tiles: 'water' (it swims: less gravity, drag, a stroke on each jump, a leap out at the surface (section 16c)
- `hero.swingZ`: It hangs with its feet swingZ under it (30.5 times its size: a heroic rig's fists are 36.5 over its feet, a bulky one's 33.5) (section 37)
- `hero.teetering`: ... shoves (pushing: the wall's side) teeter stopped with most of its width over a drop, it sways and wheels its arms (teetering: the drop's side) look up held standing still: it leans back, a hand over its eyes (looking: pan the camera by it) fidget .. (section 16c)
- `hero.threw`: holding is the thing (lifting: still on its way up or down), threw true the step after a throw (section 16c)
- `hero.thrown`: from: who or what hit it (anything with an x: it is thrown the other way), or the way it is thrown (-1 or 1) (section 16d)
- `hero.top`: } // any other touch } stomp(thing, o) is true on the step the body, falling, has its feet on the thing's top: { x, z, w, h } (x its middle, z its feet, as the body's own box: an E.Platformer, a solid, a box of your own) (section 16e)
- `hero.twirlFall`: 0: no spin jump, the jump is a plain one), whirls on at a steady pace for as long as it is in the air, and falls at no more than about twirlFall of its jump speed (.5 (section 16f)
- `hero.twirlJump`: A jump made while it whirls, or a twirl that starts within a tenth of a second of one, is a spin jump (twirled is 'jump', and twirling is 'jump' until it lands): it leaves twirlJump times as fast (1.14, three tenths higher (section 16f)
- `hero.twirlLift`: In the air, a twirl that finds it rising slower than twirlLift of its jump speed (.5 (section 16f)
- `hero.twirlReach`: twirlHit(thing, reach) is true once a twirl (a spin jump is one with the twirl it began in) for each thing ({ x, z, w, h }) within reach of its sides (twirlReach: 8, the arms' length) and level with it: the game says what a hit costs the thing (section 16f)
- `hero.twirlSpin`: and with twirlSpin: true a quick full turn of the stick, section 17l's: on a side view the turn passes down and up on its way, so where down ducks or pounds, or up takes hold of something, the game says whether it wants it) (section 16f)
- `hero.twirlTime`: It starts as the step ends: twirled is 'twirl' on that step, and for twirlTime seconds (.45) twirling is true (section 16f)
- `hero.twirlTurns`: The rig turns twirlTurns times (2), fast and then slower, in the held pose 'twirl' (state pose: 'twirl' with spin: any rig may be asked for it, where this section is) (section 16f)
- `hero.vy`: how fast it goes through the depth (section 37)
- `hero.wallSliding`: hardFall: the seconds that takes, .7) wall a body with wallJump slides down a wall with a hand and a foot on it (wallSliding: the wall's side), and its jump off the wall kicks away instead of flinching head its head has a life of its own (section .. (section 16c)

## 17. Body

- `new E.Body(o = {}) → body`: new E.Body({ x, y, r: 5, ... }); stepDown: the drop it walks down without falling (unset: any drop is a fall; give it step's height for stairs: an E.Mover's stairs does both); heldBy: the mover carrying it (an E.Mover with grab: it rides in those hands and its own update leaves it there); mass: how hard a thing with one hits (1; knock's from, a block pushed: section 11m)
- `body.jump(v = 220)`: leave the ground with upward speed v (only when standing). Returns true if it jumped
- `body.place(x, y, z = 0)`: put it somewhere, standing still (a teleport, a checkpoint, a test's start): place(x, y, z), z the top it stands on
- `body.push(ix, iy, iz = 0)`: add an impulse (knockback, explosion): push(vx, vy, vz)
- `body.update(dt, map)`: move it one step: speed, friction, walls (map.collide: lower walls are walked onto), gravity and the ground under it (map.groundAt)
- `body.bounce = 0`: 0..1, how much speed it keeps off walls and the floor
- `body.bounced = false`: it hit the ground and bounced up this step (dust, a thud)
- `body.crashed`: that mover, the one step its flight ends, on the ground or at a wall
- `body.friction = 0`: slows vx and vy per second (0 = none)
- `body.gravity = 700`: pulls z down (world units per second squared)
- `body.groundZ = 0`: the height of what is under it
- `body.h = 32`: its height (32, a standing actor's: it spans z to z + h, so it passes under a solid shape above that and walks into one in that span)
- `body.hitWall = false`: it touched a wall this step
- `body.landed = false`: it landed this step
- `body.onGround = true`: standing
- `body.r = 5`: its radius
- `body.riding = null`: the solid shape under its feet (map.solid's), or null: one that map.moveSolid moves takes it along (section 21g)
- `body.step = 2`: the height it walks up without jumping (E.HEIGHTS.step)
- `body.thrown = null`: the mover that threw it, while it flies (a touch on an enemy then is a hit)
- `body.vx = 0`, `body.vy = 0`, `body.vz = 0`: its speed, world units per second
- `body.x = 0`, `body.y = 0`, `body.z = 0`: its position (z = feet)

## 26. Two bodies

- `E.aloft(body, other, o = {})`: one body carried over another's head, across both hands (section 26): where it is to be this step, { x, y, z, facing }, heavy (how much longer it takes him than one like himself: go that much slower) and the words of both, his (over whatever he does) and its. o: facing (his, left out: body.facing), rig, otherRig (their figures, where the bodies have none), lump (it is no person)
- `E.pairFor(body, other, o = {})`: which of section 26's pairs fits these two, where and as they stand: { name, o } for hero.play(name, o) or new E.Action(name, { body, ...o }) (tight: true: it is too tight here for any better); null where none does. o: map (a TileMap: it looks for the wall, the edge, the water and the room by itself, and offers what leaves both on floor), or what the game knows better: wall (how far beyond the other, or false), out and drop (over an edge, or false), down, behind, above (true or false); and (a second one beside it); view (no wall that would stand before them, seen so); not (a name, or a list of the last ones, the newest last: the best that is none of them, and where all are, the one that was longest ago); all (true: a list of every one that fits, the best first); reach (44: no farther off than this); rig, otherRig, lump, knees

## 17c. Mover

- `new E.Mover(o = {}) → mover`: new E.Mover({ x, y, z, r: 5, ... }): any of its fields, below, as options. An E.Body: it has body.jump, push and the body's fields too
- `E.Mover.STEER`: E.Mover.STEER: with airSteer (section 17t), the share of its air control each acrobatic move leaves a body, by the move's name (mover.trick): { triple, turnflip, rollout, backflip, wallkick, long, dive, slam }. A move it does not name leaves all of it (1)
- `mover.ail(name, o)`: something ails it, a word of E.AILMENTS (section 28): hero.ail('stuck'), hero.ail('afraid', { time: 2, from: ghost, k: .8 }), hero.ail('stuck', null): over with it, hero.ail(null): with all of them. time: its seconds (the entry's own; Infinity: until it is let go); from: what it is from ({ x, y }), or the way it drives him (an angle or [dx, dy]); k: how strong, 0 to 1. True when it took
- `mover.ailing`: what ails it, or null: { name: the one that shows, whole: it has no control at all, hands, jump: does it leave them (a swing of the game's waits for hands), pace, turn: the share of its speeds, sway: how far the stick wanders }
- `mover.ails(name)`: how much of an ailment is left, 1 as it takes it and 0 when it has none: if (hero.ails('frozen')) ...
- `mover.barTurn()`: how far round a bar he is (a rail with bar: true: section 35), radians, 0 under it and PI over it; null when he is on none
- `mover.bump(thing, o)`: bump into someone on its way, and past them (section 19t). Call it for each person near, each step, after the body's update: thing is anything with x, y and r (z, its feet, 0; h, its height, 28). Where they touch, it is moved out of them, its speed is turned along their side so its walk goes on, and it turns a shoulder in: bumping is 1 (they are to its right) or -1 until bumpTime (.2 s) after the last touch. Returns true on the step it first touches them, the game's cue for what they do, and bumped is them until its next step. o: { keep: the share of its speed it keeps (bumpKeep, .85) }
- `mover.can(name)`: would it do that move, where the world lets it? hero.can('poles'), hero.can('roll'), hero.can('backflip'): false for one its moves leave out, and for one whose switch is off (section 11m). Ask it for a sign, a prompt or an AI; where a ladder is, is the map's to say
- `mover.canClimbDown(dir)`: is there an edge he could climb down from (climbDown): { x, y, z: the edge, to, from: what E.ACTIONS.climbUp is told }, or null
- `mover.canOperate(thing, o)`: would operate(thing, o) take it now, its hands as they are (section 24)? It does nothing: for a prompt, or E.Use's list
- `mover.canPet(animal, o = {})`: would hero.pet(animal, o) begin from where he stands (section 32)? For a game that offers it by a prompt: false with a fence between them, with no room for him on either side of it, too far off, or as he is busy. Nothing is begun and nobody moved. It goes over the ground of his way there, so ask it of what is in his reach, a few times a second
- `mover.catch(ball, o = {})`: catch a thing out of the air (grab: true; section 38): hero.catch(ball, { window: .3, reach }) is the press. His hands go out to where it comes by, and wait for it so long; it is in them if it comes within reach of the line of his body meanwhile (10.4 and its radius). Then holding is the ball, as if he had taken it, snatched is true for that step and caughtFrom is who threw it; toss({ at: hero.caughtFrom }) sends it back, out of the very catch if it is asked for so soon. Closed on nothing, fumbled is true for a step, and for .3 s they catch nothing. Returns the action, or null: he is busy, or his hands are, or it is not coming, or from behind him
- `mover.charged(thing, reach = 4 * (this._su || 1))`: true once a charge (charge: true, section 27) for each thing its shoulder meets: if (hero.charged(foe)) foe.knock(hero, { down: true }). thing: { x, y, r, h, mass }; one twice as heavy as it is (chargeStop) stops it, with a jolt; reach: past its own edge (4 times its size). A game asks it each step, after update
- `mover.climbDown(dir)`: down off the edge he stands at, by a button (section 38): he turns his back to it, lowers himself till he hangs, and lets go: for a drop too deep to hop, 28 to 82 (climbMax). dir: which way the edge is; else the way he faces, and either side of that. canClimbDown(dir) says whether there is one: { x, y, z, to, from }, or null. Returns the action, or null
- `mover.dashCut(dir, o = {})`: a dash that strikes (section 27): four cells low along the ground toward dir (an angle or [dx, dy]; the way it faces), through whatever it passes, and up out of it at a skid; dashHit says what it met. o: { dist: 64 times its size }. Returns the action, or null: it is not on its feet and free
- `mover.dashHit(thing, reach = 9 * (this._su || 1))`: true once a dash (dashCut) for each thing it goes through or its blade passes: if (hero.dashHit(foe)) hurt(foe). thing: { x, y, r, h } (z: its feet, 0); reach: how far past its own edge the blade goes (9 times its size)
- `mover.dive(dir)`: throw itself forward into a dive (acrobatics: section 17e), toward dir (an angle or [dx, dy]; default its facing): in the air, or off the ground it stands on. It lands sliding on its front; a jump then rolls it out onto its feet. Returns true when it dived
- `mover.dodge(dir, dist = 34 * this.size)`: a dodge roll toward dir (an angle or [dx, dy]; default its facing) when it stands free and out of the hazard, dist far (34) or as far as the walls of the map it steps on leave it. Returns the action, or null
- `mover.does(name)`: what it is doing by that name, or null: hero.does('lantern') (several at once, where their masks share no joint: section 11c)
- `mover.drag(thing)`: drag a thing along the floor (section 19j's DRAGGING): a sack, a body knocked down, a heavy thing ({ x, y, z, r }, an E.Body). Both hands low on it, leaning back, it walks backward with it: the stick away from the thing drags it, slowly (dragSpeed, 26). null lets go, and so do a jump and a crouch. dragging is the thing, thing.draggedBy the body. Returns true when it took hold, or let go
- `mover.faceTo(thing)`: turn to face a thing from where it stands, for a talk, a trade or a use: its head first, then its shoulders, then two steps of its feet; faced is true once its feet have come round, and any input takes over at once (section 19m). thing: { x, y } (with z and h, its head looks at its top) or [x, y]; null lets it go. Returns the thing
- `mover.handspring(back = false, map = this._m)`: Begin a handspring on a clear floor, backward if back. Returns its action, true for another buffered, null if blocked (39).
- `mover.holdShut(door, o)`: put its back to a door and hold it shut (section 34): door: a door's or a gate's E.Fixture (section 24), or any { x, y, facing }: the middle of its face and the way out from it. Asked at every step for as long as it is to hold it, as operate is of a heavy thing; E.ram(door, k) beats on it from the other side. Returns true while it does, and when it began: on its feet and free, its hands empty, within 14 of it, the door shut
- `mover.hook(at, o = {})`: throw a hook on a line (section 35): hook(at, o). at: a point [x, y, z], or a body. It is whirled once and thrown, and what it has bitten is yanked to him, hauled in hand over hand, or draws him to it, by their masses or as o.by says ('yank' | 'haul' | 'reel' | 'miss'). Further than hookLen (110), or with a wall between, it bites nothing and comes back. o: { to: where he comes down when it draws him, on, ... } (E.ACTIONS.hook's). Returns the action, or null when he can throw none now. hooked says where the hook is
- `mover.hooked()`: the hook he has thrown (hook: section 35), as E.drawHook takes it, { x, y, z, state, turn, tip, taut }, or null
- `mover.invulnerable`: true while hits should miss: knocked (stun, downed), in the mercy time after, or in an action's safe part (a roll's middle; with rollOn the middle of a landing's roll too: section 19o): if (!hero.invulnerable && touching(enemy, hero)) { hp--; hero.knock(enemy); }
- `mover.kickIn(door)`: kick a shut door in (section 38; a fixture of section 24: door, gate): from before its face, 24 off at the most, locked or not. It flies open under his foot and he stands on its threshold (door.barged), or it holds and throws him back a step (door.shook: it wants more kicks, or opens toward him alone). Returns the action, or null: also where there is no place for him to stand for it
- `mover.kneelAt(thing, o)`: go down on a knee and work with its hands (section 19v): picking a lock, searching, tending, lighting a fire. thing: what it works at ({ x, y } or [x, y]: it turns to it), true: where it stands, as it faces; null: it gets up. o: { time: seconds of work, after which workDone is true for a step and it gets up (none: until it is let go); hold: true, the stick and a jump do not get it up }. kneeling is the thing, worked the seconds of work done. Returns true when it went down, or got up: on its feet and free, its hands empty
- `mover.knock(from, o)`: a hit that lands (hits: section 17h). from: who or what hit it (anything with x and y: it is thrown the other way), or the way it is thrown (an angle or [dx, dy]). It is shoved back and flinches (stun: seconds without control), or with { down: true } is thrown onto its back, lies there and gets up (downed, until it stands). o: { speed, up: the shove along the ground and upward, stun, down, lie: seconds on its back before it gets up, mercy: seconds hits still miss once it has control again (.6), turn: false keeps its facing (it turns to the blow), force: true lands even while hits miss }. Returns true when the hit landed: not while invulnerable, carried or in the hazard
- `mover.lead(other, o = {})`: lead somebody by the hand, or on a rope (section 36): hero.lead(friend, { by: 'hand' | 'rope', len, side }); hero.lead(null) lets go. leading is then whom he leads, and its ledBy he. A Mover walks after him by its own legs, whatever its control says; any other body with x, y is moved by his step. True when he has it: it is within reach (its hand 26 away, a rope its length), and neither of them is doing anything else that wants the hand
- `mover.leanOn(thing, o = {})`: lean on a thing until it moves (section 19v's LEANING): its forearms on a counter's or a rail's top, or (o.wall) a shoulder against a wall. o: { wall, height: the top's over its feet (the thing's top, else 14), hold }. leaning is the thing; null, or the stick, stops it. Returns true when it began, or stopped
- `mover.leaveCover()`: out of cover on its next step (section 19s). Returns the body
- `mover.lookBack(thing)`: what it runs from (section 19u): while it moves away from the thing it glances back at it over a shoulder, its legs running on: looksBack is 1 or -1 during a glance, the shoulder it looks over. thing: { x, y } (with z and h) or [x, y]; null lets it be. lookingBack is the thing. Returns the thing
- `mover.mass`: how heavy it is: 1 as it always was, 2 twice that, .5 half (an option, and to be set at any time: armour put on). Its starts, stops, turns and rolls, and what a blow does to it, go by it, and its rigState tells its figure (section 11m)
- `mover.mount(beast, o = {})`: up onto the back of a mount that will fight for it: the E.Ride, or null where it can not: it is held, down or up on one already, somebody is up there, the beast is up on another itself, or that is farther off than o.reach (46). o: E.Ride's options (section 31)
- `mover.mounted()`: the E.Ride it is up on, from its leap to its feet on the floor again, or null
- `mover.operate(thing, o)`: work a thing by hand (section 24): a button, a switch, a valve, a crank, a drawer, a lock, a floor plate (an E.Fixture: map.fixture places one). Its near hand goes to the thing and works it, and it turns to it as it reaches; operating is the thing meanwhile. o: { key: true, it has its key; dir: 1 | -1, a wheel's or a crank's way; to: 0 | 1, the place a switch or a drawer is put; side: 1 | -1, the hand }. Returns true when it took the thing: on its feet and free, its hands empty (or one thing in one hand: its free hand works what one hand works; both arms full, a door it pushes is shouldered open), the thing within its reach and with something to do; called again as a wheel's or a crank's turn ends, it goes on with the next
- `mover.perched`: true while it is on the top of the pole it is on (onPole: section 17o)
- `mover.pet(animal, o = {})`: strokes an animal (section 32's pet): hero.pet(hound). It goes to its side, down to one that is low, and strokes it for o.time seconds (2.4), or with loop: true till the action's finish(). animal: a body whose rig is an E.Beast (or o.rig), or the beast itself. from: which side of it: 1 its right, -1 its left, or game.view: the one on which it is not hidden behind him (left out: the one he is on; the other where there is no room there). Its figure is told act.otherState(). Returns the action, or null where it is not free to, there is no room on either side, or the animal is over 60 units off. A light thing in one hand stays there: the other strokes
- `mover.place(x, y, z = 0)`: put it somewhere, standing, with nothing left of what it was doing: no climb, fall, action, hit or thing in its hands
- `mover.play(name, o = {})`: start an action now (E.ACTIONS name, its options). One that moves the body (at) has it until it ends: action. Any other goes on over the body's own step: doing (section 11c), on the body's clock: one with a mask walks on under it, one of the whole body stands to it (walk: its share of the speed), and it ends when something takes the body (a hit, a ledge, the water), by its until, or as a whole body's feet leave the ground. Returns the E.Action; null when its may says no, when its moves leave that one out (section 11m), or, for one that goes on over the step, when something has the body or what it is doing does not give way, on a seat when the seat could not show it (section 19z), or, for a gesture of the whole body, when it wants a hand that is full (sections 11f and 19j)
- `mover.putDown()`: set what it holds down on the floor just ahead (behind, when there is no room ahead); with setDown, on a table or a shelf ahead where there is one in its reach, else on the floor, to one side before behind (section 19y). Returns the thing, or null when it holds nothing, is in the air or has no free floor for it
- `mover.quickstep(dir, o = {})`: a quick step (section 27), its face kept where it is, or to its lock. dir: the way (an angle or [dx, dy]): back, aside or in by how that lies to the way it faces; left out, or a stick at rest, a sway on the spot. o: { dist: 26 times its size, cartwheel: false: a second one aside is a plain step }. Returns the action; true: the press is taken, and the step comes as soon as it may, within .3 s (another step or the rest after two lasts, or its blow strikes); null: it is not on its feet and free
- `mover.raise(on)`: raise the light thing its hand carries (carry: 'hand' or 'high': section 19j) up over its head: a lantern, a torch, a flag; raise(false) lowers it to its side again, raise() is the other way from now. The arm eases there (raiseTime, .28 s) at any gait; raised is how far up it is, 0 to 1. Returns true when there is such a thing in its hand
- `mover.rap(thing, o = {})`: knock on a door (section 24's A KNOCK): two or three raps with the fist on its face, the side he stands at, and a step back to wait. thing: a door's E.Fixture, or a point of the world, [x, y, z]; o: { raps: 2 or 3 (3), side: the hand, on: { rap1, rap2, rap3, back: (A) => ... } }, each rap's moment (the sound is the game's). Returns the E.Action, or null when something has the body or its hands, or it is not before the thing. On a low gate the raps land on its top rail; the step back goes as far as there is floor for it
- `mover.reach(at, o = {})`: reach into a thing or onto it, and out again (section 24's REACHING IN): at, the point ([x, y, z], or (action) => one); o: { side: the hand (the nearer; with a function, the right), on: { take(A) { ... } }: the moment the hand is there, to put the thing in it or take it }. Returns the E.Action, or null when something has the body
- `mover.release(up)`: let go of the rope, keeping its speed (up: an upward speed added, a hop). Returns true when it was on one
- `mover.respawn()`: back to the last safe spot (after water, a pit, a fall it shouldn't survive)
- `mover.ridden()`: the E.Ride somebody is up on it by, or null
- `mover.rigState(extra)`: the rig state: rig.update(dt, hero.rigState({ attack })): its motion, crouch, sprint and landing, or the playing action's pose; extra is merged over it
- `mover.ropeDown(o = {})`: down a wall on a rope tied at its top (section 35): ropeDown({ x, y, z, len: 90, out: [nx, ny] }): over the edge nearest to that point (or the one out from it), no further than 40 from him: he stands on the wall's face, sat back over the drop. The stick lets the rope run and takes it in, a jump press is a bound down, a crouch press lets go. Returns true when he goes
- `mover.ropeKick()`: on a rope down a wall: off it, and in again feet first through what is before them (section 35). Returns true when he sets off. kickedIn is true on the step they strike: open the way then (the window, the boards), and he is in
- `mover.roping()`: the rope he goes down a wall on (ropeDown: section 35), { x, y, z, len }, or null
- `mover.seize(who, kind = 'hug', o = {})`: take hold of another: from in front ('hug'), by a leap ('pin'), from behind ('behind'), blade on blade ('blades'), by the 'foot', by the 'back', bound ('bound'), in 'jaws'. The E.Hold, or null where it can not: one of the two is held or down already, a hit would miss him now (o.force: it takes hold all the same), he is in the air over a drop, or farther off than o.reach. o: E.Hold's options (section 31)
- `mover.seized()`: the E.Hold that has it; null while nobody has (section 31)
- `mover.seizing()`: the E.Hold it has somebody in, or null
- `mover.setDownSpot(ahead = 0)`: where putDown() would set what it holds on a top now (setDown: section 19y): [x, y, z], or null: no top in its reach, or no room on it. ahead: as if it had walked that much further straight on, as far as what it meets lets it (a prompt that comes up as it walks at a table)
- `mover.sheathe()`: put its blade away on the move: its right hand takes it to the hip, or over the shoulder to its back (the figure's stow), while the legs go on, and sheathed is true the moment it is home (section 19k). Returns the action; null when the blade is away already, something has the body, or its right hand is full
- `mover.sit(seat, o)`: get onto a seat and ride it (section 19z): a cart's, a boat's, a horse's, a bench's. seat: { at: [x, y, z], the middle of its top; on: the solid it is a part of (section 21g; at is then a point of that solid's shape, as E.pointOn takes it), facing, legs, astride, hands, out, reach, keep }. It goes where the seat goes and faces as it faces; seated is the seat, seatStick the stick, and a jump press or stand() gets it off. Returns true when it took the seat: on its feet and free, its hands empty, within reach of it, and nobody on it
- `mover.size`: how big it is, as its figure's size: 1 as it always was, 2 twice as tall (an option, and to be set at any time, where there is room). Its own lengths go by it, where its hands reach among them, and its rigState tells its figure; its speeds and its jump stay (section 11m)
- `mover.stand()`: get off the seat it is on (section 19z): to the seat's out, else beside it where there is room to stand. Returns true when it is getting off: false on no seat, or with no room anywhere
- `mover.startle(from, o)`: start at a near miss or a sudden noise (section 19u): its shoulders rise, its head snaps round to it, its weight rocks back and settles, and its legs go on. from: what it starts at ({ x, y }, with z and h; [x, y] or [x, y, z]), the way to it (a world angle), or nothing: a bang from nowhere. o: { k: how much, 0 to 1 (.8); time: seconds (startleTime, .5) }. startled is the seconds of it left and startledBy what it was. Returns true when it took: not in an action, knocked, afloat or on a hold, and while one lasts only a stronger one
- `mover.stepping()`: which quick step it is in: 'back' | 'in' | 'left' | 'right' | 'sway' | 'cartwheel', or null (section 27)
- `mover.stomp(thing, o)`: come down on a thing's top and spring off it (stomps: section 17k): if (hero.stomp(foe)) hurt(foe). thing: anything with x, y, r and h (z: its feet, 0 by default; vz when it moves up or down); o: { bounce: the share of its jump speed it springs with (.8), reach, band }. Returns 'stomp', 'slam' (out of a slam) or false
- `mover.strike(o = {})`: strike, by how it stands (section 27): E.strikeFor's blow begun, its body given what goes with it. o: E.strikeFor's ({ armed, held, close, crouch, move: a move's name in its place }). blow is then the E.Attack that runs, rigState says it, and strikes() what it hits. Returns it; true: the press is taken, and waits for the charge (charge: true, at a sprint); or null: a blow is still going or was thrown back (blow.recoil(), until that is over), what ails it leaves it no hands, or something else has the body (a step, a roll and a dash may be cut short by one once they have landed): keep the press and ask again
- `mover.strikes(thing, far)`: true once a blow (hero.strike) for each thing it reaches while it strikes: if (hero.strikes(foe)) hurt(foe). thing: { x, y, r, h } (z: its feet, 0); far: another reach, world units
- `mover.swingFrom(x, y, z, len)`: hang from a point (a grapple's hook, a ring, a branch, a vine: section 17n): a rope from (x, y, z) to its hands, len long (the distance now by default; a shorter one reels it in, off the ground if need be). In the air it swings as a weight on a rope: the stick pumps it, a jump press lets go with its speed and a hop, a crouch press just lets go, and so do its feet coming down (swinging.keep = true keeps it tied). On the ground it walks and jumps as ever, as far as the rope lets it. swinging is then the point. Returns true when it took hold: not carried, knocked, in an action, afloat or in a hazard; false in a copy without that section
- `mover.take(thing, reach = 8 * this.size)`: pick up a thing in reach (grab: section 17f; reach: 8 past the two radii): any { x, y, z, r, h } with z its foot, as an E.Body has them (a crate, a pot, a bomb, a stunned guard), on the ground or in the air beside it (a catch). It stands on the ground, turns to the thing and lifts it over its head. Returns true when it took hold: holding is then the thing, and thing.heldBy the mover
- `mover.takeCover()`: take cover at the wall it stands at, for a game with a button for it (section 19s): one within coverReach (3) of it, ahead of it, to a side or behind. Its back goes to it on its next step; with no wall there, or without cover, nothing happens. Returns the body
- `mover.toss(o)`: throw what it holds (grab): ahead and a little up, or as o says: { dir: an angle or [dx, dy], speed, up: its upward speed, at: a spot or a body ([x, y, z] or { x, y, z }) the throw's arc comes down on }. The thing leaves with that speed and thing.thrown is the mover; an E.Body flies on with its own update, and thing.crashed is the mover the step it lands or meets a wall. Returns the thing, or null when it holds nothing or is still lifting it
- `mover.trip(from, o)`: trip it (with stumble: true, section 19d): a shove, a trip wire, a root. from: who or what did it ({ x, y }: it is shoved the other way), or the way it is shoved (an angle or [dx, dy]); nothing: the way it goes. o: { speed: the shove (40) }. It stumbles and catches itself, the run going on. Returns true when it stumbled: on its feet and free, and not already stumbling
- `mover.twirl()`: ask for a twirl (twirls: section 17l): it whirls round where it runs, jumps or falls, its arms flung out, for twirlTime seconds, and once each time it is in the air a twirl lifts it. A jump made while it whirls is a spin jump: higher, slow to fall, soft to land, whirling until it does. It starts as its step ends (twirled). Returns true when it can start now: not with one on or just over, its hands full, knocked, crouched, gliding, in an action, a dive, a slam, a long jump or a flip, on a wall, a ledge or the water; false in a copy without that section
- `mover.twirlHit(thing, reach)`: true once a twirl for each thing its arms reach: if (hero.twirlHit(foe)) hurt(foe). thing: anything with x, y, r and h (z: its feet, 0 by default); reach: how far past its own edge the arms reach (twirlReach: 8)
- `mover.twirling`: true while it twirls, 'jump' in a spin jump (section 17l)
- `mover.unsheathe()`: draw its blade on the move: sheathed is false the moment its hand has the hilt (section 19k). Returns the action; null when the blade is in its hand already, something has the body, or its right hand is full
- `mover.update(dt, map, ctl = {}, view)`: one step. ctl: game.input (needs the actions move, jump, and sprint / crouch if it has them; screen directions turn into ground ones through view, the game's by default) or an intent { move: [dx, dy], sprint, crouch, jumpPressed, jump: the jump button held, read with cut (section 17r); left out, it is held }
- `mover.walkTo(at, then, o = {})`: walk the last steps to a thing, and then do it (section 38): hero.walkTo(door, () => hero.operate(door)). then is asked at once, and at every step of the way, until it answers true; he walks straight to at (a thing with x, y, or [x, y]) for time (1.1) seconds at the most, no nearer than near (his r and 2). The stick pushed anew, a jump, a hit, an action, the ground gone from under him end it: walkingTo is what he walks to, or null. Returns true when it is done or he is on his way
- `mover.wallFlip(o = {})`: from a run at a tall wall, off it in a backflip over whoever follows (section 27; E.ACTIONS.wallFlip): the wall ahead, 24 high and more, within reach (18 past its own edge). o: { dist, to }. Returns the action, or null: no such wall, or it is not on its feet and free
- `mover.wallRunning()`: along a wall on his feet (wallRun: section 35): 1 with the wall at his right, -1 at his left, 0 when he is not
- `mover.wallSliding()`: slowing his fall down a wall's face (wallSlide: section 35)
- `mover.washUp(at, o = {})`: washed ashore (section 38): put down at at ([x, y, z], or a thing with them; left out: his last safe spot), on his face, he coughs the water out on his hands and knees and gets up. o: the action's own ({ on: { coughed() {} } }). Returns the action (E.ACTIONS.ashore)
- `mover.workAt(thing, o)`: work standing at a thing (section 19v's STANDING): a counter, a stove, a workbench, a sink, a desk. As kneelAt, on its feet: it stops, squares up to it and its hands work at its height. o: { time, hold, height: of its top over its feet (left out: the thing's top, else 14) }. working is the thing; worked and workDone as kneeling's. null stops it. Returns true when it began, or stopped
- `mover.accel = 700`, `mover.airAccel = 260`: how fast it gets there
- `mover.acrobatics = false`: the jumps a run strings together (true: all of them; { dive: false } leaves one out: section 17e)
- `mover.action = null`: the E.Action that moves it, or null
- `mover.analog = false`: its speed follows the stick and the trigger, with weight (true: section 17q)
- `mover.analogAccel = 340`, `mover.analogBrake = 420`: how fast an analog body gathers speed and how fast it stops with the stick let go (340, 420)
- `mover.analogCurve = 1`: the stick's curve (1: above 1 gives the slow end of the stick more room)
- `mover.analogSkid = 330`: how fast its feet brake a run thrown the other way (330)
- `mover.analogTurn = 7`: how fast it turns at a run, radians a second (7: from a stand it turns at turn and more)
- `mover.balancing = false`, `mover.falling = 0`, `mover.fidget = null`, `mover.idle = 0`, `mover.panting = false`, `mover.pushing = null`, `mover.teetering = null`: what it shows now
- `mover.bank = 0`, `mover.lean = 0`: how far an analog body leans forward (+) or back and into a turn (+ toward its right hand) now, radians
- `mover.bonked = false`: a dive met a wall this step
- `mover.breakfell = false`: with breakfall, true on the step a knockdown's landing is turned into a roll back onto its feet, the game's cue; it lasts that step: section 19f
- `mover.buffer = .12`: seconds a jump press is kept
- `mover.caught = false`: true on the step it takes hold of a lip
- `mover.climb = true`: climbs ledges (true)
- `mover.climbAny = false`: climbs any wall face (see the section's header)
- `mover.climbMax = 82`: the highest ledge it climbs
- `mover.climbSpeed = 34`: its climbing speed
- `mover.coyote = .1`: seconds a jump still works after leaving an edge
- `mover.crawl = false`: crouched, it crawls on hands and knees (true)
- `mover.crawling = false`: crawling now
- `mover.crouch = false`: sneaking (a toggle)
- `mover.doing = null`: what it does over its own step (play), the newest of several, or null
- `mover.downed = false`: a hard hit threw it down, until it is back on its feet
- `mover.exhausted = false`: out of stamina until a third is back
- `mover.facing = 0`: the angle it faces
- `mover.fell = 0`, `mover.hurt = false`, `mover.inHazard = false`: what happened this step
- `mover.gapAssist = true`: a jump at a gap aims for the far side
- `mover.glide = false`: opens a glide in the air (see the header)
- `mover.glideMin = 24`, `mover.glideSink = 26`, `mover.glideSpeed = 72`: how high over the ground it opens, how fast it sinks and flies
- `mover.gliding = false`: gliding now
- `mover.grab = false`: it has hands (true; { down: false }: crouch does not set the thing down: section 17f)
- `mover.hanging = null`: the face whose lip it hangs from (map.wall's), or null
- `mover.holding = null`: the thing it carries, or null
- `mover.hopMax = 48`: drops up to this deep are hopped down
- `mover.hurtAt = 72`, `mover.rollAt = 26`: fall heights that roll and that hurt
- `mover.jumpN = 0`: which jump of a chain this is (1 to 3; 0 on the ground once the chain is over)
- `mover.jumpSpeed = 220`: a jump's upward speed
- `mover.ladders = null`: the ladders it climbs ([{ x, y: its foot, against its wall, face: the way it faces, out from the wall (an angle on the ground), z: its foot's height (0), h: its height, w: its width (10), rungs: how far apart its rungs are (8), over: false for a top that leads nowhere }], or null: section 19b)
- `mover.lastSafe = null`: the last spot it stood safely, for respawn()
- `mover.ledge = false`: it catches ledges (true; { lower: false } or { mantle: false } leaves a part out: section 17j)
- `mover.lift = 0`: an updraft's rising speed (a number, or a function of the mover)
- `mover.lifting = false`: it is lifting the thing or setting it down (it stands still)
- `mover.limp = 0`: how badly an analog body is hurt in a leg, 0..1, the game's to set (from its health, say): it limps, slower, and past a half cannot sprint
- `mover.lively = false`: it shows what it is doing besides moving (true: every reaction; { fidget: false } leaves one out: section 17g)
- `mover.lock = null`: the thing an analog body keeps its face to as it moves ({ x, y } or [x, y], or null: none)
- `mover.lockSpeed = .72`: its share of its speed then (.72)
- `mover.lockStance = 'ready'`: its rig's stance then ('ready', or null: none)
- `mover.mercy = 0`: seconds hits still miss once it has control again
- `mover.notice = null`: the things a lively body's head turns to as it comes by them (an array of things { x, y, z, h }, or a function (body) that gives one; null: none): the nearest within reach and in front of it, one that stays put for a couple of seconds and then no more until the body has been away, one that moves for as long as it is near
- `mover.noticeRange = 56`: how near, world units (56)
- `mover.noticed = null`: the thing its head is turned to now, or null
- `mover.onLadder = null`: the ladder it is on, or null (caught: true on the step it takes hold)
- `mover.onPole = null`: the pole it is on, or null (caught: true on the step it takes hold)
- `mover.onRail = null`: the rail it hangs from, or null (caught: true on the step it takes hold)
- `mover.poles = null`: the poles it climbs ([{ x, y, z: its foot (0), h: its height, r: its radius (2), perch: false for a top that is none }], or null: section 17o)
- `mover.pulling = false`: it is pulling that one
- `mover.rails = null`: the rails it goes under hand over hand ([{ x, y, z: the height its hands hold it at, x2, y2, z2: its far end (z2: z), slide: true for a line it slides down, or that line's own top speed }], or null: section 17p; ride: true for one it rides on its feet, bar: true for one it swings round: section 35)
- `mover.run = 85`, `mover.sneak = 32`, `mover.sprintSpeed = 125`, `mover.walk = 50`: top speeds (world units a second)
- `mover.shimmySpeed = 22`: its speed along a lip, hand over hand (22)
- `mover.shove = false`: it pushes and pulls the solid shapes marked pushable (true; { pull: false } leaves the pull out, { grid: 16 } moves them in whole steps: section 17m)
- `mover.shoveStep = 0`: how far the solid went this step
- `mover.shoving = null`: the solid its hands are on, or null
- `mover.skidding = false`: it is turning back on its own run
- `mover.slammed = false`: a slam landed this step
- `mover.splash = 0`: 0..1 on the step it goes into the water or comes out of it, harder from a fall
- `mover.splatted = false`: with falls, true on the step it is flung against a wall, the game's cue; it lasts that step: section 25
- `mover.sprintK = 0`: how far the sprint is pressed now, 0..1 (an analog body's speed between run and sprintSpeed; 0 or 1 without analog)
- `mover.sprinting = false`: sprinting now
- `mover.stamina`: what is left (full to start)
- `mover.staminaMax = 0`: its stamina (0: none)
- `mover.staminaRegen = 35`: refilled a second standing
- `mover.stepDown`: the drop it walks down on its feet (the Body's), made at least a riser's with stairs
- `mover.stompN = 0`: how many it has stomped since it last stood on the ground
- `mover.stomped = false`: 'stomp' or 'slam' on the step it came down on a thing's top and sprang off it (stomp: section 17k), else false
- `mover.stun = 0`: seconds left of a hit's flinch, without control (knock: section 17h)
- `mover.stung = false`: with hotGround, true on the step a foot snaps up off ground that hurts, the game's cue; it lasts that step: section 19e
- `mover.swim = false`: it swims in deep water (true: floors tagged 'water'; ['water', 'swamp']: these tags; section 17i)
- `mover.swimming = false`: afloat now
- `mover.swinging = null`: the point it hangs from on a rope ({ x, y, z, L: the rope's length now, len: the length it reels to, taut: the rope is tight, keep: true keeps it tied when its feet come down }: swingFrom, section 17n), or null
- `mover.threw = false`: true the step after a throw
- `mover.tire`: { climb, climbJump, glide, sprint } it costs
- `mover.tired = 0`: how out of breath an analog body with stamina shows on the move now, 0..1 (section 17q)
- `mover.trick = null`: the acrobatic move it is in ('double', 'triple', 'long', 'backflip', 'turnflip', 'slam', 'dive', 'slide', 'rollout', 'wallkick'), or null
- `mover.turn = 14`: how fast it turns, radians a second
- `mover.twirled = false`: 'twirl' on the step a twirl starts, 'lift' when it lifted it in the air, or 'jump' when a jump became a spin jump (twirl: section 17l), else false
- `mover.vault = 14`: walls up to this high are vaulted at a run
- `mover.wade = false`: an analog body wades in shallow water (true: open floor tagged 'shallows', or 'tag' or [tags]: these)
- `mover.wadeDepth = 4.5`: how deep it stands there, world units (4.5: to the knee)
- `mover.wading = 0`: how far in it is now, 0..1 (section 17q)
- `mover.wall = null`: the face it holds on to (map.wall's), or null
- `mover.workDone = false`: true for the one step a timed work at a knee or a counter comes to its end (section 19v), the game's cue; it lasted until this step
- `mover.aim`: the ground views' body aims on the move: a bow drawn, or a throw cocked, as it steps aside, back and in (section 19a)
- `mover.aimAt`: hero.aimAt = game.aimAngle(hero) ?? hero.lock (section 19a)
- `mover.aimButton`: aimButton names another (section 19a)
- `mover.aimCool`, `mover.aimFollow`: aiming stays for aimFollow (.4 s) more, and a press from aimCool (.22 s) after the shot nocks the next, sooner for the bow being up (section 19a)
- `mover.aimNock`: ... on a seat, its hands full or on a thing), aiming is true: the bow comes up and an arrow goes on the string in aimNock (.19 s), nocked, and held it draws on, drawn going 0 to 1 in drawTime (.87 s): a full draw a little over a second from the .. (section 19a)
- `mover.aimPitch`, `mover.aimYaw`: // (or an intent: { move, aim: true }) if (hero.loosed) arrows.fire(hero.x, hero.y, hero.z + 20, hero.aimYaw, hero.aimPitch, hero.loosed) (section 19a)
- `mover.aimPose`: With aimPose: 'throw' it says aimThrow in aimBow's place, with 'gun' aimGun (section 30) (section 19a)
- `mover.aimSlow`: ON THE MOVE it steps at 1 - aimSlow (.45) times drawn of its speeds, slower the further the string is back, and does not sprint (section 19a)
- `mover.aimTap`, `mover.loosed`: Let go, it looses as soon as the arrow is on and aimTap (.3) of the way back: loosed is the draw it had, aimTap to 1, after that one update and null after the next, the game's cue (section 19a)
- `mover.aiming`: ... feet and free (not in the air, an action, knocked, behind a guard, on a seat, its hands full or on a thing), aiming is true: the bow comes up and an arrow goes on the string in aimNock (.19 s), nocked, and held it draws on, drawn going 0 to .. (section 19a)
- `mover.airDrag`: ... it and takes it the other way, and from a stand it gets to a run's speed let go it flies on, slowed a little (airDrag: 65 a second (section 17t)
- `mover.airSteer`: in the air it keeps its speed and steers by what it committed to (true; section 17t), airDrag: how fast it slows there with the stick let go (65 a second), airTurn: how fast its facing comes round to the stick there (6 radians a second) (section 17t)
- `mover.airTurn`: 0: not at all) its facing comes round to the stick at airTurn (6 radians a second), not at once: a half turn takes most of a jump (section 17t)
- `mover.barPump`: A shield on his arm goes under his feet (section 30) rails, bar: true A bar square across his way, 40 to 64 over the floor he leaps from: he takes it, his hands up for it .16 s before, and swings, the stick with him pumps (barPump: 12), right round and round (section 35)
- `mover.bellyCrawl`: under what is too low for its hands and knees it goes flat on its belly (true) (section 35)
- `mover.bellyH`: ... 12, 60 none none 80 bellyCrawl: true With clearance (19h) and crawl: under what is 8 or more over the floor (bellyH) and too low for his hands and knees he goes flat, at 17 (proneSpeed), and is up again past it (section 35)
- `mover.bellyZ`: ... feet the hand holds a thing), highZ (33.8: how high the foot of one held up, or of a trophy, is over them) and bellyZ (12: how high a heavy thing's foot rides), for a figure taller or shorter than the body (section 19j)
- `mover.blocked`: knock answers false, there is no stun and no mercy time, and blocked is who or what struck (true where knock was given a way), from the blow through the next update (section 19x)
- `mover.blow`: It turns to the blow ({ turn: false }: it keeps its facing), leaves the ground with the shove ({ speed: 90, up: 80 } (section 17h)
- `mover.bonk`: the ground views' body, met with a wall flat out, bounces off it, sits down hard and shakes it off (section 17s)
- `mover.bonkAt`: when it meets a wall head-on at bonkAt or faster (sprintSpeed * .9: a full sprint, a long jump and a dive are (section 17s)
- `mover.bonkBack`, `mover.bonkShake`, `mover.bonkSit`, `mover.bonkUp`: at a slant it slides along, as ever what thrown back off it (bonkBack: 60 a second, and bonkUp: 90), it lands sitting, sits for bonkSit (.45 s), gets up shaking it off for bonkShake (.35 s), and has no control until then (section 17s)
- `mover.bonking`: bonking is 'back', 'sit' or 'shake' meanwhile, and bonked is true on the step it meets the wall (dust, a thud, a star) (section 17s)
- `mover.brace`: the ground views' body answers the floor it rides (a solid that moves: section 21g) (section 17z)
- `mover.braceDir`: ... the least, with no way to it) The rig's state says brace (bracing), braceBy: 'floor' and, where there is one, braceDir: from the way it faces, + toward its right hand, and never exactly 0 (a shared world leaves a 0 out, and no way is a floor .. (section 17z)
- `mover.braceFull`: bracing 0 to 1: how hard the floor under it speeds up, slows, turns, rises or drops (1 at braceFull: 300 world units a second squared (section 17z)
- `mover.bracing`: ... or down (a lift), or a tremor tremor the game's to set, 0 to 1: the ground shakes under it wherever it stands (bracing is that at the least, with no way to it) The rig's state says brace (bracing), braceBy: 'floor' and, where there is one, braceDir: .. (section 17z)
- `mover.breakfall`: the ground views' body, thrown down by a hard hit (knock(from, { down: true }): section 17h), turns its landing into a roll back onto its feet when the player asks for it in time (section 19f)
- `mover.breakfallTime`: in time no more than breakfallTime seconds (.2) before it lands: the landing is a roll (the roll action: hits miss in its middle) and it is on its feet at its end, with the mercy time still to come (section 19f)
- `mover.breathLeft`: breathLeft is what is left of them, and at the surface it has them all again (section 19i)
- `mover.breathMax`: ... much he goes, R, L: { on, u, v }, a foot down or in the air } OUT OF BREATH drowns: true, with swimUnder and breathMax (19i): in the last quarter of it his stroke goes to pieces, a hand at his throat, and bubbles go up (section 38)
- `mover.brokeFree`: His presses, or the stick from side to side, tear at it if (hero.brokeFree) burst(hero) (section 31)
- `mover.bumpKeep`: with none on either it stands), and it keeps bumpKeep (.85) of its speed, and round them never less than .6 of that: half a step aside and the walk goes on (section 19t)
- `mover.bumpTime`, `mover.bumping`: It turns a shoulder in: bumping is 1 where the thing is to its right and -1 to its left, from the first touch until bumpTime (.2 s) after the last (section 19t)
- `mover.bumped`: bump() returns true on the step it first touches that thing, and bumped is the thing until the body's next step: the game's cue for what the other does (a word, a stagger, a turn of the head) (section 19t)
- `mover.burning`: on fire hero.burning is the game's to set, as limp is: true until it says false, or a number of seconds (section 19e)
- `mover.carried`: The thing has heldBy while it is carried (an E.Body, or an E.Mover, then stands still in the hands (section 17f)
- `mover.carryFull`, `mover.windFull`: force is how hard it is pushed, 0 to 1: the wind against windFull (200), a current against carryFull (80), a belt's change of speed as the floor it rides (braceFull: 300 a second squared, section 17z) (section 19n)
- `mover.carrySide`: It is picked up on the move and rides at the body's side, in its right hand (carrySide: -1 is the left) (section 19j)
- `mover.caughtFrom`: // (carry: 'hand': once he has it, it is in one hand: section 19j) if (pressed) hero.holding ? hero.toss({ at: hero.caughtFrom }) : hero.catch(ball) (section 38)
- `mover.chainBoost`: a chain's second and third jumps, as shares of jumpSpeed ([1.15, 1.32]) (section 17e)
- `mover.chainTime`: seconds after landing a jump still chains (.22) (section 17e)
- `mover.chainWait`: Pressed again in the recovery, or within chainWait (.3 s) of its end or of a step that cut it short, it is the chain's next: after a thrust or a running kick the second, after any other blow the first again (section 27)
- `mover.charge`: true is an option (section 27)
- `mover.chargeAfter`, `mover.chargeMin`, `mover.chargeSpeed`, `mover.chargeTime`, `mover.chargeTurn`: an intent's charge) held at a sprint for chargeAfter (.12 s): low and long behind the shoulder at chargeSpeed (1.25 of its sprint), hardly steered (chargeTurn, 1.1 radians a second), for chargeTime (1 s) at the most and chargeMin (.2) at the least (section 27)
- `mover.chargeButton`: THE CHARGE charge: true, and the attack button (chargeButton (section 27)
- `mover.chargeStop`: hero.charged(foe) is true once for each its shoulder meets, and one of chargeStop (2) times its mass stops it with a jolt (section 27)
- `mover.charging`: charging is true (section 27)
- `mover.clearance`: the ground views' body is as tall as its stance, and minds what is over its head (section 19h)
- `mover.climbAside`: on a wall it climbs, a jump press with the stick to a side leaps that way (true) (section 35)
- `mover.climbAsideBy`: wallSliding climbAside: true With climbAny: on a wall, a jump press with the stick to a side is a leap that way, 26 (climbAsideBy), as far as his hands find wall (section 35)
- `mover.cover`: the ground views' body takes cover against a wall and peeks past it (section 19s)
- `mover.coverAfter`, `mover.coverReach`: hero.takeCover() takes it at once at a wall within coverReach (3) of it, for a game with a button for it (coverAfter: Infinity leaves the stick out of it) (section 19s)
- `mover.coverAim`: an aim with coverAim: true and aim (section 19a) it draws in cover, leans out past the wall's end or up over a low one, looses, and is back: section 30 (section 19s)
- `mover.coverArc`: coverArc, in radians, for another: .9 where a key or two steer it in an isometric view, whose up and right are 45 degrees to every wall) for coverAfter seconds (.25) at less than a sprint: its back goes to the wall, and inCover says how: 'tall' .. (section 19s)
- `mover.coverLow`: ... the wall, and inCover says how: 'tall' where the wall rises coverTall (32) or more over its feet, 'low' from coverLow (18) (section 19s)
- `mover.coverOut`: coverOut (14): how near that end has to be (section 30)
- `mover.coverSpeed`: in cover the stick along the wall shuffles it at coverSpeed (30) as far as the wall runs: it stops at the wall's end, all of it still behind the wall (section 19s)
- `mover.coverTall`: ... seconds (.25) at less than a sprint: its back goes to the wall, and inCover says how: 'tall' where the wall rises coverTall (32) or more over its feet, 'low' from coverLow (18) (section 19s)
- `mover.coverVault`: A jump press behind low cover no higher than coverVault (26), with floor beyond it, vaults over (the vault action, section 17b) (section 19s)
- `mover.crawlH`: with crawl, crouched is on hands and knees: crawlH (12) (section 19h)
- `mover.crawlSpeed`: its speed crawling (sneak * .6) (section 17c)
- `mover.crouchH`: crouched, crouchH (20) (section 19h)
- `mover.crouchSlide`: the ground views' body, crouch pressed at a sprint, drops onto a hip and slides feet first, under a bar, and comes up running (section 19l)
- `mover.curb`, `mover.stumbleAt`, `mover.stumbleTime`: A stumble is a short state of its own (stumbleTime: .5 s), from a real event: a curb met at a sprint (going at stumbleAt or faster: midway between a run and a sprint), a low top no higher than curb (10) above its feet, which stops a body dead .. (section 19d)
- `mover.cut`: the share of a jump's rise it keeps when the jump button is let go, as the Platformer's (section 17r: .45 makes a tap a hop; undefined, or 1: a press is the whole jump) (section 17r)
- `mover.diveSpeed`, `mover.kickSpeed`, `mover.longSpeed`: a long jump's, a dive's and a wall kick's speed (run * 1.9, run * 1.6, run) (section 17e)
- `mover.down`: HANDS (grab: true): take(thing) picks up a body in reach and lifts it over its head, toss() throws it, putDown() sets it down: section 17f (section 17c)
- `mover.dragSpeed`: ... before its feet, and dragged: it walks backward with the thing kept before it, the stick away from the thing (dragSpeed: 26 a second at the most) (section 19j)
- `mover.dragging`: dragging is the thing and thing.draggedBy the body (section 19j)
- `mover.drawTime`: ... comes up and an arrow goes on the string in aimNock (.19 s), nocked, and held it draws on, drawn going 0 to 1 in drawTime (.87 s): a full draw a little over a second from the press (section 19a)
- `mover.drawn`: ... the putter behind the ball, till act.finish(): then it comes at once, and is there within .17 s, the putter's, drawn back first, within .75 (section 38)
- `mover.dropMin`: how deep a drop is an edge to it (8) (section 17g)
- `mover.drowned`: true workFace 0 to 1 round and round (1.7 s), 0 is none (section 38)
- `mover.drowns`: ... changed, g: { ph, t, mv: 0 to 1, how much he goes, R, L: { on, u, v }, a foot down or in the air } OUT OF BREATH drowns: true, with swimUnder and breathMax (19i): in the last quarter of it his stroke goes to pieces, a hand at his throat, and .. (section 38)
- `mover.ducking`: ducking is how far it is pressed down, 0 to 1 (1: to its crouch) (section 19h)
- `mover.faceNear`: A thing less than faceNear (.5 radians) to a side turns no feet (section 19m)
- `mover.faced`: hero.faced: true once its feet have come round (or need not): the game's cue to open the talk (section 19m)
- `mover.facingTo`: hero.facingTo the thing, while it lasts (section 19m)
- `mover.falls`: (By the rule it falls: drops.) Say all he has: the one with the highest rank in E.AILMENTS shows (section 28)
- `mover.fidgetWait`: seconds left alone before the first fidget (4) (section 17g)
- `mover.flip`: Its shape's origin is its hinge, and its leaf runs east from there when it faces south (facing, flip: as any solid's): it is the solid itself that turns on its hinge (map.moveSolid), open (1.7) radians, so it stops a body shut and lets it through .. (section 24)
- `mover.flopped`: It stops nearly dead with the biggest splash, and flopped is true that step (a slap, a laugh, a sting: the game's) (section 19c)
- `mover.force`: { force: true } lands all the same (never on a carried body) (section 17h)
- `mover.forceBy`, `mover.forceDir`: forceBy is 'wind', 'water' or 'belt', the hardest of them (null: none), and forceDir the way it pushes, an angle on the ground (section 19n)
- `mover.forces`: the ground views' body is moved by what moves round it, and braces against it: the wind, a current, a floor that carries what stands on it (section 19n)
- `mover.freed`: the name of the one that ended in this step, or null (section 28)
- `mover.freedBy`: 'time', 'struggle' (most of it was), 'hit' or 'let go' (section 28)
- `mover.fumbled`: Nothing came: fumbled is true for a step, and for .3 s they catch nothing: so a button hammered on catches no better than one press THROWN BACK toss({ at: hero.caughtFrom }), at any moment of it: it leaves him overarm, .175 s after its turn .. (section 38)
- `mover.gasped`: Up in time from that last quarter, gasped is true for a step (a gasp (section 38)
- `mover.glanceEvery`, `mover.glanceTime`, `mover.lookBackNear`: While it is on its feet, moving away from the thing faster than 20, the thing behind it and within lookBackNear (300), it glances back: the first glance at once, each glanceTime (.7 s) long, glanceEvery (1.3 s) between them (section 19u)
- `mover.grip`, `mover.traction`: slippery ground under the ground views' body: ice, mud, oil, wet stone (a tile map's grip: section 13d) (section 17y)
- `mover.gripRest`: hit, any hit while a hand is off or within gripRest seconds (3) of the last slip (section 19)
- `mover.gripSlip`: the ground views' body, holding on by its hands (a wall's face, a lip, a pole, a rail, a ladder), does not let go at the first miss (section 19)
- `mover.guard`: the ground views' body holds a guard, and a blow that meets it from in front is stopped: the guard holds, its knees give and it slides back on its feet (section 19x)
- `mover.guardArc`: a blow knock(from, o) on its guard, from within guardArc (1.25 radians) of the way it faces: it does not land (section 19x)
- `mover.guardBroken`, `mover.guardOpen`: The blow that takes the last of it breaks it: guardBroken is true beside blocked, its arms fly wide, it goes back a foot and stands open for guardOpen (1.1 s): the ailment thrownOpen (section 28), in which every blow lands (section 19x)
- `mover.guardButton`: guardButton names another button ('pull') (section 19x)
- `mover.guardFor`, `mover.guarding`: } the guard held on its feet and free (not in the air, an action, knocked, afloat, on a hold, crouched, in cover, on a knee, its hands full), guarding is true, and guardFor is the seconds the button has been down (section 19x)
- `mover.guardGrip`, `mover.guardSlide`: It slides back the way of the blow, on its feet: at guardSlide (60) times the blow's weight (knock's weight, section 19g: .6 where none is said, 1 for { down: true }), stopping by guardGrip (240 a second each second (section 19x)
- `mover.guardLeft`, `mover.guardMend`, `mover.guardWait`: a parry nothing), guardLeft is what is left, and it mends by guardMend (1 a second) once none has come for guardWait (.8 s) (section 19x)
- `mover.guardMax`: THROWN OPEN a guard that has only so much in it: guardMax (section 19x) (section 28)
- `mover.guardPace`: Behind it the body keeps the way it faces (an analog body locked on: its lock) and goes the way the stick points at guardPace (.5) of its speeds, with no sprint: it steps back, aside and in, its guard to what it faced (section 19x)
- `mover.guardPose`: The rig's state says pose: guardPose ('block', the figure's own: the weapon upright across it (section 19x)
- `mover.guardRush`: true sprint held behind the shield and the stick pushed: it runs behind it at its sprint, the way it faces, the stick bending that (section 30)
- `mover.guardShow`: The rig's state says guardHit, the blow's weight, for guardShow (.3 s), and guardHitFrom, where it came from: E.REACTIONS.guardHit, the knees giving (section 19x)
- `mover.handZ`, `mover.highZ`: Its numbers, as holdZ is the head's: handZ (16.4: how high over its feet the hand holds a thing), highZ (33.8: how high the foot of one held up, or of a trophy, is over them) and bellyZ (12: how high a heavy thing's foot rides), for a figure .. (section 19j)
- `mover.headHit`: headHit is 1 on that step, dying away in .2 s (section 19h)
- `mover.heavySpeed`: It goes at heavySpeed of its walk (.55), does not run, sprint or jump, and toss() heaves it a short way ahead (section 19j)
- `mover.heldBy`: so does the game, with thing.heldBy = null (section 17f)
- `mover.hidden`: ... inside of (a wardrobe, a crate, a barrel): walked up to from its front, as front's, in with no hop, and on it hidden (hidden is true: map.sight and E.sees see it not, and its rig's state says hidden, for the game to draw it not (section 19z)
- `mover.hillSlide`: past the steepest grade it can walk, the ground views' body sits down and slides (a tile map's slopes: section 13c) (section 17x)
- `mover.hipSliding`, `mover.slideFrom`: in crouch pressed on the ground at slideFrom or faster (half way from its run to its sprint): hipSliding is true, and it goes the way it went with the speed it had (section 19l)
- `mover.hitSides`: the ground views' body takes a hit by its weight and on the side it came from: from a flinch to a stagger to a knockdown, thrown away from the side it was hit on (section 19g)
- `mover.holdSpeed`: its speed with its hands full, as a share of its own (.8) (section 17f)
- `mover.holdZ`: how high over its feet the thing rides (its height + 1, 33: over a rig's head at size 1; a bigger rig wants 33 * its size) (section 19j)
- `mover.hookLen`: a jump or a crouch press gets him up, and does no more hook(at, o) A line with a hook, no longer than 110 (hookLen): at: a body, or a point [x, y, z] (section 35)
- `mover.hotFoot`: hotFoot says the foot, 1 the right and -1 the left, until it is down on ground that does not hurt (section 19e)
- `mover.hotGround`: true, or the floor tags that hurt its feet (['coals', 'spikes']), has it snatch a foot up and hop off such ground (hotFoot, stung; hotHop), and run when the game sets burning: section 19e (section 19e)
- `mover.hotHop`: a hop the step its feet are on such a floor (walked onto, landed on, set down on), a foot snaps up and it hops: off the ground at hotHop (90: a quarter of a second in the air), steering and keeping its speed as in any jump (section 19e)
- `mover.inCover`: ... 45 degrees to every wall) for coverAfter seconds (.25) at less than a sprint: its back goes to the wall, and inCover says how: 'tall' where the wall rises coverTall (32) or more over its feet, 'low' from coverLow (18) (section 19s)
- `mover.kickOff`: true is a word of its own: a jump from a hang with the stick held away from the wall kicks off backwards, as it did, and the rig's state then says kickOff, 1 dying away in a quarter of a second, as it does off a ladder, a wall it climbs, .. (section 19)
- `mover.kickedIn`: kickedIn is true for the step they strike: take the window out of the map then, and he is in rails, ride: true A rail for his feet: come down on, it is ridden standing (section 35)
- `mover.kneelDown`, `mover.worked`: It is down after kneelDown (.3 s) and stopped, and from then its hands work: worked is the seconds of work done, for a bar of the game's (worked / time) (section 19v)
- `mover.kneeling`: kneeling is the thing (true with none), null when it is not on a knee (section 19v)
- `mover.ladderMount`: seconds over a ladder's top, or back down from it (.4) (section 19b)
- `mover.ladderSlide`, `mover.ladderSpeed`: its speed up and down a ladder, and sliding down one with sprint held (60; 150) (section 19b)
- `mover.landBySpeed`: it lands as hard as the speed it met the ground with, on one curve (true; section 17u), landFrom: the drop that speed is worth under which a landing shows nothing (3), landHand: the drop from which a hand goes to the ground, and at speed the roll (64) (section 17u)
- `mover.landFrom`, `mover.landHand`: how hard the rig's state says land on the step it lands, 0 to 1.5: by the drop its speed is worth (the fall that gives it that speed), nothing under landFrom (3), 1 at landHand (64: twice its height), and on up in the same line (section 17u)
- `mover.leaning`: leaning is the thing (section 19v)
- `mover.lee`: the lee behind something as tall as its chest, within 20 upwind of it, it is out of the wind: lee goes to 1 there, and the wind is nothing to it (section 19n)
- `mover.lookingBack`: lookingBack is the thing (section 19u)
- `mover.looksBack`: looksBack is 1 or -1 during a glance, the shoulder it looks over (1: its right (section 19u)
- `mover.lying`: risesweep .16 .26 .24 (from lying: say down 0 in the step it begins) (section 27)
- `mover.mood`: heldR: 'bat', and he carries it A MOOD hero.mood = 'march' | 'skip' | 'stagger' | 'tiptoe' | 'cane' | 'sulk' (null: none), or the state's mood: his walk's own steps, on their clock and at any pace, and how he stands (section 38)
- `mover.moves`: the moves it has, by name (['ledge', 'swim', 'roll']), or { roll: false }, those it has not (left out: all; can(name) asks: section 11m) (section 38)
- `mover.nocked`: ... along it, ahead of it), on(up, ahead) (a point of it, on the screen), pull (how far the string is back, 0 to 1), nocked (an arrow is on it) and k (how far on his back) BEHIND THE SHIELD pose: 'shield' his left side ahead, the shield before his .. (section 30)
- `mover.offEdge`: The rig's state says offEdge: true meanwhile (the foot that finds no ground, the hips that drop, the arms that open: the figure's) A step down it keeps its feet on (stepDown) is no edge (section 17v)
- `mover.operating`: hero.operating is the thing until its hand is off it (section 24)
- `mover.parried`, `mover.parryTime`: a parry a blow met within parryTime (.3 s) of the button going down: parried is true beside blocked, and there is no slide (section 19x)
- `mover.parryBy`: 'hands' (or 'shield', 'blade', to say it): he sways off its line and a palm turns it by, the other fist back at the hip (section 30)
- `mover.peekAt`: peekAt is where its eyes are while it peeks, [x, y, z], for a game's sight and camera (section 19s)
- `mover.peekReach`, `mover.peeking`: The stick held on past the end leans its head and a shoulder out past the corner, peekReach (9) from where it stands: peeking is 'left' or 'right' (its own, facing out from the wall) (section 19s)
- `mover.plunge`: true has it go into the water its own way by how it met it (plunging: 'feet', 'dive' or 'flop' until it swims; flopped: true the step it belly-flops; plungeMin, plungeSteep, plungeTime: section 19c) (section 19c)
- `mover.plungeMin`, `mover.plunging`: By how it met the water, plunging says which until it swims: 'feet' feet first: a jump or a fall that met the water at plungeMin (150 units a second) or faster (section 19c)
- `mover.plungeSteep`: 'dive' in a dive, steeply (plungeSteep: .75 radians from level, or more): it goes in straight and keeps its way, gliding on under the surface, and comes up swimming further on (section 19c)
- `mover.plungeTime`: A plunge lasts plungeTime seconds ({ feet: .35, dive: .5, flop: .6 }: give the ones to change) (section 19c)
- `mover.poleLeap`: its leap off a pole's top, as a share of jumpSpeed (1.2) (section 17o)
- `mover.poleSlide`, `mover.poleTurn`: its speed down a pole and round it (80; 3 radians a second) (section 17o)
- `mover.prone`: it lies on its belly (true: laid down there by the game, or by bellyCrawl; section 35) (section 35)
- `mover.proneSpeed`: ... crawl: under what is 8 or more over the floor (bellyH) and too low for his hands and knees he goes flat, at 17 (proneSpeed), and is up again past it (section 35)
- `mover.railSlide`: its top speed down a line (150) (section 17p)
- `mover.railSpeed`: its speed under a rail (34) (section 17p)
- `mover.raiseTime`: raise(false) has the arm ease down to its side, raise(true) up again, in raiseTime (.28 s), and raise() turns it over (section 19j)
- `mover.raised`: raised is how far up it is, 0 to 1 (section 19j)
- `mover.rideHit`: the speed a wall took from him, that step (0: none): the game's cue for a fall (section 35)
- `mover.rideTop`: Its slope speeds him (rideTop: 230 (section 35)
- `mover.riseRunning`: with the stick held, the end of a move is already the run (true; section 19r) (section 19r)
- `mover.rollOn`: the roll a landing is rolled out of keeps the speed the body came down with (section 19o)
- `mover.rollTime`: with landBySpeed from 1, section 17u), the body rolls on under its own speed for rollTime (.48 seconds) (section 19o)
- `mover.rollTurn`: the stick bends its way a little (rollTurn: 1 radian a second) (section 19o)
- `mover.rolling`: rolling is how far through it is (0 to 1 (section 19o)
- `mover.ropeBound`: a jump press is a bound off the wall, 16 down (ropeBound) in half a second (section 35)
- `mover.ropeSpeed`: The stick down lets the rope run (ropeSpeed: 52), up takes it in (section 35)
- `mover.rushTime`: rushTime (1.2): the seconds it lasts at the most (section 30)
- `mover.rushTurn`: rushTurn (2.6): how fast the stick bends it, radians a second (section 30)
- `mover.rushed`: true for the step a wall met head-on ends it: that is a blow on the shield, with all his weight, and no bonk (section 17s) (section 30)
- `mover.rushing`: the seconds of it so far, 0 in none (section 30)
- `mover.sail`: The stick lets go, or act.finish() A SAIL sail: true, for a body that glides (glide: true, section 17c): jerked up by his arms as it opens, his legs trailing by his speed, swung out in a turn, and out ahead of him as the ground comes A DOOR .. (section 38)
- `mover.scrabble`: On steeper ground it cannot stand: pushing up it, its feet scrabble for scrabble seconds (.2: its legs run and it gets nowhere), and then, as at once when it stands still or heads down or across, it sits and slides (section 17x)
- `mover.scrambleSpeed`, `mover.scrambleTime`: so does one that has come down already and slides there scramble lying, the stick held back or aside takes it that way on hands and heels at scrambleSpeed (26), facing who threw it, for scrambleTime (1.4 s) at most (section 25)
- `mover.scrambling`: true while it backs away (section 25)
- `mover.seatBrake`, `mover.seatTurn`: the stick turns it (seatTurn: 2 radians a second) and, held against the way it goes, brakes it (seatBrake: 160 (section 17x)
- `mover.seatFull`: seatLean and seatBank, radians: back as the ride gathers speed and forward as it brakes, and into a turn, by how hard the seat is pushed (.3 at the most, at seatFull, 500 a second each second) (section 19z)
- `mover.seatGrip`: On ground it can walk it slides on, slowing (seatGrip: 150): once slower than its run, the stick held brings it up running at the speed it has (section 17x)
- `mover.seatIn`, `mover.seating`: It swings onto it in seatIn (.3 s): seating is 'in', then null (section 19z)
- `mover.seatLie`: seatLie (.9 s) is how long either takes (section 19z)
- `mover.seatOut`: GETTING OFF it steps to the seat's out, else beside it, in seatOut (.25 s): seating is 'out', and then it stands there, at a stand, and seated is null: on the ground there, or on what it can step to under the seat's top (a deck, a platform) (section 19z)
- `mover.seatPull`, `mover.seatTop`: The slope speeds it up down its fall line (seatPull: its gravity, times the slope's own share of it: what a slope with no grip gives) to seatTop (260) at the most (section 17x)
- `mover.seatStick`: seatStick is the stick, [x, y] on the ground, for the game to drive by (section 19z)
- `mover.seated`: seated is the seat (section 19z)
- `mover.setDown`: new E.Mover({ grab: true, setDown: true }) has it (section 19y)
- `mover.setDownTime`: lowered the load takes setDownTime (.16 s) and its way at 120 a second, between .2 and .6 s: .45 s from over its head to the floor, .3 to a table, less to a shelf (section 19y)
- `mover.setDownTop`: a surface putDown(), or crouch with its hands full, looks ahead first: a top more than a step over its feet and no more than setDownTop (26) over them (a wall type's, or a solid's: section 21g), its edge no further off than the thing's middle would reach (section 19y)
- `mover.sheathed`: The moment the blade is home hero.sheathed is true, and the rig's state says sheathe from then on (section 19k)
- `mover.shoveDelay`, `mover.shoveSpeed`: a shoved solid's speed and the lean before it gives (30, .25) (section 17m)
- `mover.side`: held on, the stick goes on round, though what was right on the screen is left on the far side (let go and held anew, it is read against the face it is on) (section 17c)
- `mover.sidle`: the ground views' body gets along a shelf too narrow to walk with its back to the wall, and through a gap too narrow for its shoulders turned sideways (section 19q)
- `mover.sidleDrop`, `mover.sidleShelf`, `mover.sidleSpeed`, `mover.sidling`: sidling on its feet beside a wall, on a shelf no wider than sidleShelf (12) from the wall's face to a drop of sidleDrop (16) or more: it turns its back to the wall (sidling is true) and the stick shuffles it along the wall, at sidleSpeed (28) (section 19q)
- `mover.sidleOff`: The stick held out from the wall for sidleOff seconds (.25) steps off all the same, and it falls: out more than along, so a keyboard's diagonal, along and out together, shuffles on (section 19q)
- `mover.slamSpeed`: a slam's fall (section 17e)
- `mover.slideDrag`: the slide the ground slows it (slideDrag: 90 a second, each second (section 19l)
- `mover.slideEnd`, `mover.slideMin`: out it lasts while crouch is held, slideMin (.3 seconds) at the least, and until it is slower than slideEnd (its walk) (section 19l)
- `mover.slideGrip`: how fast a dive's slide slows (300) (section 17e)
- `mover.slideH`: a bar with clearance (section 19h) it is slideH high while it slides (its hands and knees' height: 12), so it goes under what it would crawl under, faster than it runs (section 19l)
- `mover.slideTurn`: less on slippery ground, section 17y), and the stick turns it a little (slideTurn: 1.2 radians a second) (section 19l)
- `mover.sliding`: A wall type says for itself where it should: { slope: 'e', slide: true } is a slide however gentle (a chute), and slide: false is never one (a stair) the slide sliding is true, and the rig's state says slideOn: 'seat' (beside today's sit) (section 17x)
- `mover.slip`: The rig's state says slip: 1 beside today's sit With the downhill slide (section 17x) slippery ground is steeper than it looks: the steepest grade it walks is steep times the grip, and its seat slides on further (section 17y)
- `mover.slipDown`, `mover.slipped`: The rig's state says slip meanwhile down at 1 it goes down: slipped is the seconds left of it (slipDown: .8), sat on the ground with no say, sliding on as far as the ground's grip lets it (slideGrip times it) (section 17y)
- `mover.slipDrop`, `mover.slipTime`: The first is a slip: one hand loses its hold for slipTime seconds (.45), on a wall the body drops slipDrop (4), and the hand slaps back on (section 19)
- `mover.slipEase`: hardly at all while it only speeds up the way it goes), and eases off (slipEase: 1.1 a second) as soon as it asks less: the stride saves it (section 17y)
- `mover.slipGain`: It grows while it asks the ground for more than the ground gives: the faster it goes and the harder it turns or brakes, the faster (slipGain: 2.2 a second at the most on ground with no grip (section 17y)
- `mover.slipHand`: slipHand says which meanwhile (1: the right, -1: the left (section 19)
- `mover.snatched`: snatched is true for that step, caughtFrom who threw it (its thrown) (section 38)
- `mover.splatAt`, `mover.splatSit`, `mover.splatSlide`: twice that, a turn and a quarter splat thrown, it meets a wall 18 or more over its feet at splatAt (90) or faster: its back to it, down it (splatSlide: 70 a second), sat at its foot for splatSit (.25 s), and up (section 25)
- `mover.sprint`: at 0 it lets go of the wall, closes the glide and can't sprint (exhausted) until a third is back (section 17c)
- `mover.squeezeGap`: ... two walls that face each other (a corner's two are no gap), narrower than the body is wide and no narrower than squeezeGap (6): it turns sideways, a shoulder first (squeezing is 1, its right shoulder, or -1), is as thin as the gap lets it be .. (section 19q)
- `mover.squeezeSpeed`: ... until it is out: a body's r is read back as it was made once there is room for it), and goes along the gap at squeezeSpeed (24), either way (section 19q)
- `mover.squeezing`: squeezing the stick held into a gap between two walls that face each other (a corner's two are no gap), narrower than the body is wide and no narrower than squeezeGap (6): it turns sideways, a shoulder first (squeezing is 1, its right shoulder, .. (section 19q)
- `mover.stairs`: a house's stairs (true: a riser of 3, or the riser's height): it walks up and down a flight on its feet, its step and stepDown made at least that (a hair over it), and its figure puts each foot on the step it stands on (map.stairs places one: section 21g) (section 17g)
- `mover.startleTime`: time: how long (startleTime, .5 s) } (section 19u)
- `mover.startled`, `mover.startledBy`: startled is the seconds of it left (0 when none) and startledBy what it was (section 19u)
- `mover.steep`: steep the steepest grade it walks, rise over run (.8: about 39 degrees) (section 17x)
- `mover.stepWait`: then stepWait (.25 s) before the next (section 27)
- `mover.stompBounce`: hero.stompBounce sets it for good (section 17k)
- `mover.strideJump`: an ordinary jump rises out of its stride (true; section 17u) (section 17u)
- `mover.struggled`: true on the step a press, or the stick thrown over, takes a piece of one (section 28)
- `mover.stumble`: true has it stumble and catch itself (a curb met at a sprint, a hard landing on the move, the game's trip(): stumbling, stumbled; stumbleTime, stumbleAt, curb, stumbleLand, stumbleTurn: section 19d) (section 19d)
- `mover.stumbleLand`: a landing on the move, harder than stumbleLand (.7 of the rig's land) and short of the roll's (1): a drop too long to run through and too short to roll out of (section 19d)
- `mover.stumbleTurn`: ... went: its speed dips to a little over half and is back by seven tenths through, the stick turns it only slowly (stumbleTurn: 1 radian a second), and it neither sprints, crouches nor jumps (a jump pressed in its last moments is kept for its end) (section 19d)
- `mover.stumbled`, `mover.stumbling`: While it lasts stumbling is how far through it is (0 to 1) and stumbled says what began it on that step ('curb', 'landing' or 'trip') (section 19d)
- `mover.swimFast`: its speed afloat and with sprint held (walk * .85, and half as much again) (section 17q)
- `mover.swimH`: solids it meets the map's solids (section 21g) at its own depth, lying level and swimH (12) high: it swims under a raft that is that far over it, one at its depth is a wall, one under it is its bed, and under one it comes up no further than .. (section 19i)
- `mover.swimReach`: the highest bank a jump press climbs out onto (26) (section 17i)
- `mover.swimSpeed`: its speed afloat and with sprint held (walk * .85, and half as much again) (section 17i)
- `mover.swimUnder`: new E.Mover({ swim: true, swimUnder: true }) has it (section 19i)
- `mover.swingDive`: flung off a rope (section 17n), the ground views' body flies as a dive: flat out, its chest to where its flight goes (section 19p)
- `mover.swingDiveAt`: when let go of a rope in the air (a jump press, a crouch press, release(), its breath gone) and going along the ground at swingDiveAt or faster (60: more than a walk) (section 19p)
- `mover.swingDiveUp`: swingDiveUp seconds (.15) before it would touch the ground the word ends and its feet come under it: it lands on them, as ever, with its speed (section 19p)
- `mover.swingHop`: the upward speed a jump press lets go with (jumpSpeed * .5) (section 17n)
- `mover.swingPump`: how hard the stick pumps a swing (130) (section 17n)
- `mover.swingReel`: how fast the rope shortens or pays out to len (60) (section 17n)
- `mover.swingZ`: how high over its feet its hands hold the rope (33: the default rig's reach at size 1; heroic 38, bulky 35, skeleton 36, each times the rig's size) (section 17n)
- `mover.time`: chest.inside() is where hero.reach goes THE LAST STEPS hero.walkTo(thing, then, { time: 1.1, near }): he walks straight to it, and does it as soon as he can: then is asked at every step till it is true (section 38)
- `mover.tossSpeed`, `mover.tossUp`: a throw's speed along the ground and upward (run * 2.1, jumpSpeed * .4) (section 17f)
- `mover.totter`, `mover.totterTime`: TOTTERING totter (true, an option of E.Mover): a light knock that would take him over a brink deeper than dropMin (8) leaves him hanging over it for totterTime (.55 s) (section 28)
- `mover.tremor`: Null when the push is all up or down (a lift), or a tremor tremor the game's to set, 0 to 1: the ground shakes under it wherever it stands (bracing is that at the least, with no way to it) The rig's state says brace (bracing), braceBy: 'floor' .. (section 17z)
- `mover.tumbleFrom`: ... falls: true and more, each to be left out by its name ({ falls: { splat: false } }): tumble a throw that lasts tumbleFrom (.5) seconds or more turns it over (section 25)
- `mover.twirlReach`: z: its feet) whose edge is within reach of its own (twirlReach: 8, the arms' length) and level with it: the game says what a hit costs the thing (section 17l)
- `mover.underfoot`: what slides under it, set at any time ('board', 'skates', 'sledge', numbers of the game's own over one, { on: 'board', top: 180 }, or null: its feet) (section 35)
- `mover.underwater`: underwater is how far under the surface it is (0: at it), and hero.z is that far below the water's level (section 19i)
- `mover.vaultStyle`: by approach speed (true, section 17b) (section 17c)
- `mover.w`: if (S) r.queue(hero.x, hero.y, hero.z, g => { const a = r.w(h[0], h[1], h[2]), b = r.w(S.x, S.y, S.z) (section 17n)
- `mover.walkOff`: it says when it has gone off an edge with no jump (true; section 17v: offEdge) (section 17v)
- `mover.walkingTo`: the thing, or null (section 38)
- `mover.wallRun`: at a run it goes along a wall it jumps beside, and two steps up one it runs at (true) (section 35)
- `mover.wallRunMin`: wallRun: true A wall 40 or more over his feet (wallRunMin), at a run or faster (section 35)
- `mover.wallRunOut`, `mover.wallRunTime`: ALONG it: a jump press beside it, or the air beside it, and his way within 55 degrees of its line: .9 of a second (wallRunTime) at his own speed, some 20 up and down again, a jump off it out and on ahead (wallRunOut: 105 out) (section 35)
- `mover.wallSlide`: with the stick held into a wall it falls down it no faster than this (60; 0: it falls) (section 35)
- `mover.wallStep`: SQUARE ON, in the air: two steps up it, 18 (wallStep) higher than the jump he is in, once in a flight: with ledge or climbAny he has the lip then (section 35)
- `mover.windAir`: In the air it is carried at windAir (.5) of the wind, and gliding at all of it (section 19n)
- `mover.windGive`: a faster one carries it at windGive (.3) of what is over (section 19n)
- `mover.windHold`: On its feet a wind slower than windHold (60 (section 19n)
- `mover.workTurn`: a turn is workTurn, .9 s) and lookAt: down at its hands (a game's own lookAt wins) (section 19v)
- `mover.working`: working is the thing (kneeling stays null), worked and workDone the same, and it crouches not (section 19v)
- `mover.writing`: ... }: map.wall's answer) AT A DESK hero.workAt(desk, { write: true, time }): standing, or from the seat he is on (writing is then the desk): a pen along the line and back, the other hand on the sheet (section 38)

## 38. Catching

- `E.MOODS: march, skip, stagger, tiptoe, cane, sulk`: the ways he walks, by name: march, skip, stagger, tiptoe, cane, sulk (section 38: the state's mood, a body's own field mood), and a game's own: E.MOODS.proud = { step: 1.1, row(P, g) { P.t[0] = -.12; } }: the numbers of the walk's own row there and then, changed. step: how long his steps are (1); own: a thing of E.Humanoid.things in his right hand
- `E.comesBy(ball, body, o = {})`: where a thing in flight comes by a body (section 38): E.comesBy(ball, hero) -> { t: the seconds till it is nearest to him, x, y, z: where its middle is then, d: how far off his middle line (from his knees to his brow), ahead, right, up: the same place as he sees it (up: over his feet), side: 1 or -1 }, or null: it does not come any nearer within `within` (1) seconds, and is not by him now. With reach: t and the place are of the moment it comes that near, where it does (near: true). map: the floor it may bounce on. Both go on as they go now, the ball falling by its gravity (700 where it says none; 0 for what flies straight, as one that has no vz does): ask again each step

## 35. Ways

- `E.bankOf(act)`: the floor for a body whose way over a gap was cut short (section 35): act: a 'wallRun', a 'bars' or a 'hook', at any moment: { x, y, z }, of where it began and where it was to end the one nearer to where the body is now
- `E.cord(r, a, b, o = {})`: a rope, a chain or a line between two places, in draw(r): E.cord(r, a, b, o). a, b: a point [x, y, z] (or anything with x, y, z), a figure (its left hand) or [figure, 'L' | 'R' | 'both' (between its hands), z: the height it is drawn at, where that is not its own]. o: { sag: how far its middle hangs under the straight way (0), color ('#e8dcc0'), width (1, pixels), wave: 0 to 1, a line that flies loose, t: the clock it ripples by, bias }. It is sorted piece by piece among what stands there (section 35)
- `E.drawHook(r, rig, H, o = {})`: a hook on its line, in draw(r): E.drawHook(r, rig, hook, o). hook: a Mover's hero.hooked or an action's act.hook, or one of the game's own: { x, y, z: where it is, state: 'whirl' (round his hand, over his head, by turn, radians, the way he faces ahead of him; tip, 0 to 1: that round stood up on its edge, over his hand, as it is thrown) | 'out' | 'bit' | 'back' | 'none', taut: 0 to 1, loose to tight, and in the whirl how far out it swings, foot: [x, y, z], the feet of whom it is at, for a view from high up, which draws people taller; left out where it is at a thing }; rig: the figure that threw it. o: { color: the line's, metal: the hook's, width, z: the height that figure is drawn at, where that is not its own } (section 35)

## 28. Ailments

- `E.AILMENTS: petrified, frozen, shocked, lifted, asleep, tottering, thrownOpen, stuck, dizzy, afraid, deafened, blinded, entranced, sick, ... (18)`: what can ail a body, by name: hero.ail(name). An entry of your own is one more: E.AILMENTS.webbed = { rank: 11.5, whole: true, time: 6, struggle: .1, state: 'stuck' } (its fields: section 28's THE TABLE)
- `E.SKINS: ice, stone, gold, soot, ghost`: what a whole figure can be drawn through, by name: rig.update(dt, { ..., skin: 'stone' }). ramp: the material's colours from its darkest to its lightest, evenly, or [how light, colour] pairs; k: how much of his own colours goes (1: all); eyes: the colour of his eyes. E.SKINS.jade = { ramp: ['#0c2a20', '#2f8a60', '#d8ffe4'], k: .9 }
- `E.skinned(name, k, fn)`: draw something through a skin: E.skinned('ice', 1, () => blob.draw(g, x, y, view)). name: a word of E.SKINS; k: how much of it, 0 to 1. A figure takes it as a word of its state (skin, skinK); this is for all else that is drawn with the engine's own colours: a beast, a shape, a thing

## 17d. Perception

- `new E.Suspicion(o = {}) → suspicion`: new E.Suspicion({ rise, decay, notice, search, alert, forget }): a guard's mind (its fields, below, are its options). Its level rises while it sees the target (faster the more exposed and nearer), decays while it doesn't, and names a state: 'calm', 'notice' (turn and look), 'search' (go to last), 'alert' (chase). An alert guard that loses the target searches for forget seconds. Each step: suspicion.update(dt, seen, target)
- `suspicion.hear(strength, at)`: a noise heard (strength 0..1, from E.hears) at a point: at least noticed, never more than searching
- `suspicion.reset()`: back to calm
- `suspicion.update(dt, seen, target)`: one step: seen is E.sees' result (or true / false), target the body seen. Returns the state
- `suspicion.alert = 1`, `suspicion.notice = .3`, `suspicion.search = .65`: the levels where each state starts
- `suspicion.changed = false`: the state changed this step
- `suspicion.decay = .3`, `suspicion.rise = 1.5`: per second
- `suspicion.forget = 6`: seconds an alert guard searches after losing the target
- `suspicion.last = null`: where it last saw or heard the target ({ x, y, z }), or null
- `suspicion.level = 0`: 0..1.2, how suspicious
- `suspicion.since = 0`: seconds since it last saw or heard anything
- `suspicion.state = 'calm'`: 'calm' | 'notice' | 'search' | 'alert'
- `E.hears(lis, noise, map)`: how loud a noise ({ x, y, z, loud: its radius in world units, 80 }) is where listener stands: 1 at the noise, 0 at its radius and beyond, halved when a top of map stands between them (a wall muffles it)
- `E.sees(obs, tgt, o = {})`: can observer see target? { seen, d (ground distance), angle (observer -> target), exposure: 0..1 }. The target must be within range and inside the cone fov wide (radians) about the observer's facing; exposure is the share of three points on it (its feet, its chest, its head) that the observer's eyes see past every top of o.map, times the target's own exposure (default 1) and .6 when it crouches (it also shows lower). A body hidden (inside a wardrobe, a barrel: section 19z) is seen not. o: { range: 120, fov: 1.6, facing, map, eye }

## 36. Friends

- `E.asOne(a, b)`: two figures drawn as one, each part of either by its own depth: E.asOne(a, b), a and b E.Humanoids or bodies whose rig is one (section 36). While the two are near enough to touch b's own draw paints nothing: a draws him. E.asOne(a, null) ends it. True where both are Humanoids; else nothing is changed and each draws himself. The state's oneWith does it for as long as it is said
- `E.bear(body, other, o = {})`: one body carried by another, over his shoulder, on his back or in both his arms (section 36): E.bear(body, other, { how: 'shoulder' | 'back' | 'arms', side, facing, rig, otherRig, lump }) -> { x, y, z, facing: where the other is, turned that way, his, its: the words of either figure's state, pace: the share of his own to go at }. Each step, after he has moved
- `E.lead(body, other, o = {})`: one body led by another, by the hand or on a rope (section 36): E.lead(body, other, { by: 'hand' | 'rope', len, side, dt, map, rig, otherRig }) -> { x, y, facing, vx, vy: where the other goes in dt seconds, no further from him than their arms or the rope let it, his, its: the words of either figure's state, far: how much of that it is away from him, 0 to 1, taut, lost: it is too far (or too high, or too low) to be held, move: the way for a body of its own to walk, rope: its points }

## 32. Tools

- `E.TOOLS: hoe, pick, spade, axe, hammer, scythe, net, bat, club, putter`: the tools a man works with, by name: hoe, pick, spade, axe, hammer, scythe, net, and a game's own (E.tool). Each is one stroke's table: how long it is, how far before him its head comes down, its beats and its poses (section 32)
- `E.cradled(body, animal, o = {})`: an animal in the crook of a man's arm (section 32): where it is this step and the words of both: { x, y, z, facing, his, its }. const q = E.cradled(hero, hen); rig.update(dt, { ...heroState, ...q.his }); henRig.update(dt, q.its). o.side: the arm it lies on (-1, the left). A Mover with grab carries one whose carry is 'cradle' by itself: its rigState has his words, and only q.its is wanted. Draw it at q.x, q.y, q.z
- `E.tool(name, T)`: a tool, of the engine's or of a game's own (section 32): E.tool('rake', { long: 22, reach: 16, bite: [0, 2], beats, poses, head(w, K) {} }). It is kept in E.TOOLS, its stroke in E.ACTIONS (hero.play('rake', { at })) and what is in his hands in E.Humanoid.things. long: the wood's length; apart: how far apart his hands are on it at the most, in arm lengths (.6); reach: how far before him its head comes down; high: how high the spot is (0); bite: where it bites, from the wood's end, along the wood and along its edge (mid: for a hoop, a pan: how far on its middle is, which comes down on the spot instead); axis: what it is swung about (his right: over his head and down; [0, 0, -1]: round, from his right to his left), via: the way it points half way through a swing (false: it is no swing; a pose's own shaft may say one); held: how it is held as a stroke begins and ends, a shaft, or two, [first, last] (left out: before him, its head up); poses: a gesture's of the whole body, each with a shaft beside; low: poses for a spot under his knees; head(w, K): draws its end (w as a thing's draw; K: n, w, b, x: the wood's end, and the three ways out of it)

## 27. The step and the blade

- `E.BLOWS: cut, backcut, roundcut, risesweep, lance, skycut, skewer, launcher, cleave, lead, straight, swing, wallop, boot, ... (18)`: the blows drawn with the whole body, by name: { name: [[when, row, ease, by], ...] }, when 0 to 1 through the wind-up, 1 to 2 the strike, 2 to 3 the recovery (section 27). A move of E.MOVES that says body: 'name' is drawn by it: a game may add its own
- `E.strikeFor(who, o = {})`: E.strikeFor(who, o): the blow for how somebody stands, asked as the attack is pressed (section 27): { move: its name in E.MOVES, by: 'stand' | 'run' | 'crouch' | 'held' | 'air' | 'drop' | 'down', lunge, hop, drop: a speed ahead, up and down to give its body, spin: it strikes all about it, falls: it lasts until it lands, pace: the share of its own speed it keeps, far, arc: how far it reaches and how wide }. who: an E.Mover, or a rig's state ({ air, crouch, vx, vy, sprint, flip, down }). o: { armed: false for bare hands (left out: a blade that is put away), held: it was held and wound up, crouch: the crouch button in the air, n: which blow of a chain this is (0, 1, ...; from 1 on a run is none; left out, a Mover's own chain), close: the chain's last, run: the speed that is a run }

## 19z. Mover a seat to ride

- `E.seat(S)`: E.seat(seat): a seat (section 19z: { at, on, facing, legs, hands, out, ... }) made a thing the use button takes (E.Use): kind 'seat' where it has none, and x, y, z, read where it is now: its middle, at the level a rider's feet rest. Returns the seat itself, for hero.sit(seat)

## 31. Holds

- `new E.Hold(kind, o = {}) → hold`: new E.Hold(kind, { held, by, map, ... }): kind: 'hug', 'pin', 'behind', 'blades', 'foot', 'bound', 'back' or 'jaws'
- `hold.byState()`: the same of the one who holds; null too where nobody does
- `hold.covers(from)`: does a blow from there ({ x, y } or an angle: the way to it) meet the one held before him? (behind)
- `hold.end(why = 'let', o)`: it is over, for whatever reason, and this is the one way out. 'free': he tore himself out: the burst of it plays; 'asleep' (behind): let down onto the floor; 'won', 'lost' (blades): the one or the other is thrown open; the name of an entry of E.ACTIONS done to another ('slam', 'cutDown', 'heave'): it goes on from the hold. Any other word ('let', 'hurt', 'slain', 'gone', 'time'): both are let go of now, on open floor. o: more for the action
- `hold.heldState()`: the state of each for its figure this step: places and all, or, of one who goes on by its own legs, the words that are laid on its own; null for one who has been let go
- `hold.hit(who, from, o = {})`: a blow on one of the two (a Mover's knock; the game's own: hold.hit(who, from, o)). True: it is met here (he flinches where he is held); false: it goes on, and the hold is over
- `hold.update(dt, ctl, byCtl, view)`: a step of it (dt in seconds), from what the one who is held asks for (ctl: the game's input, or an intent { move: [x, y], struggle: true }) and, with the blades locked, from what the one who holds does (byCtl). False once it is over. A Mover among the two steps it by itself
- `hold.action = null`: the E.Action that plays now, or null
- `hold.brokeFree`: on the step he has torn himself out
- `hold.by`, `hold.held`: the one it has, and who has him (null: a net, a rope, a trap)
- `hold.covered = false`: on the step a blow met the one held before him
- `hold.ctl = null`: what the one who is held asks for, where he is no Mover and the one who holds is: set it each step (the game's input, or an intent)
- `hold.faint = 0`: 0 to 1, how near one held from behind is to sleep
- `hold.kind`: which hold it is
- `hold.left`: what is left of it, 1 to 0 (blades: the holder's share, .5 even, 1 his, 0 the other's)
- `hold.lulling`: true: he is being put to sleep (behind): faint goes up while it is so, back down while it is not
- `hold.map`: the ground it is on (o.map, or a Mover's own): where he is set down again, and how far the other can be thrown
- `hold.o`: the options it was given
- `hold.over = null`: why it ended, null while it lasts
- `hold.phase = 'held'`: 'grab', 'held', 'out' (the picture of its end) or 'over'
- `hold.struck`: on the step the grab closes on him, and that on which the blow of its end lands
- `hold.struggled`: true on the step a press, or the stick thrown over, tore at it
- `hold.time = 0`: seconds he has been held
- `hold.why = null`: how it is about to end, while that plays
- `hold.wrench = 0`: which way he throws himself, -1 to 1, + his right
- `new E.Ride(rider, mount, o = {}) → ride`: new E.Ride(rider, mount, { onto, seat, map, ... }): rider: who gets up
- `ride.buck(k = 1, { side, dir, time } = {})`: it lurches to be rid of him: k: how hard (1); side: over which side of it he is thrown, 1 its right, -1 its left (left out: by turns), or dir: the way, an angle of the world; time: the seconds of it. False while it is at something, or he is not up
- `ride.end(why = 'gone', o = {})`: it is over, for whatever reason, and this is the one way out. 'off': he leaps clear; 'thrown': he is thrown; any other word ('slain', 'gone', 'hit'): he is off it now, on open floor beside it, or falls from where he is
- `ride.hit(who, from, o = {})`: a blow on one of the two (a Mover's knock; the game's own: ride.hit(who, from, o)). True: it is met here; false: it goes on, and the ride is over
- `ride.mountState()`: the words of the mount for its figure this step, to be laid on its own state: while he is up there, and after him till the lurch or the hand that threw him has gone through; then null
- `ride.off(dir, o)`: off it by his own leap: dir: which way (left out: behind it), dist: how far
- `ride.riderState()`: his state for his figure this step, his place and all; null when it is over
- `ride.stab()`: he drives his blade into it: .5 s, stabbed on the step it goes in; it costs him stab (.12) of his grip. False while a lurch has him, or he is at it
- `ride.swat(side = 1, { time } = {})`: its hand comes up and over for him: side: which one, 1 its right; he goes under it who leans away from it, or flat ahead. Three that catch him throw him (each takes swat, .36, of his grip). False as buck's
- `ride.throws(dir, o)`: thrown off it: dir: which way (left out: as its last lurch threw him)
- `ride.update(dt, ctl, view)`: a step of it, from what the rider asks for (ctl: the game's input, or an intent { move: [x, y], attack: true, jumpPressed }): the stick is his weight, attack stabs, jump leaps off that way. False once it is over. A Mover among the two steps it by itself
- `ride.action = null`: the E.Action that plays now, or null
- `ride.bucked`: a lurch throws him up
- `ride.ctl = null`: what the rider asks for, where he is no Mover and the mount is: set it each step (the game's input, or an intent)
- `ride.ducked`: it went over him
- `ride.grip`: what is left of his hold on it, 1 to 0
- `ride.landed`: true on the one step his hands have it, as the rest are on theirs
- `ride.lean`: how far he leans to its right, -1 to 1
- `ride.map`: the ground it is on (o.map, or a Mover's own): where he comes down
- `ride.mount`, `ride.rider`: the two
- `ride.o`: the options it was given
- `ride.onto`: how he is on it
- `ride.over = null`: why, null while it lasts: 'off', 'thrown' or the word end() was given
- `ride.phase = 'leap'`: 'leap', 'on', 'out' (his leap off it, or his fall) or 'over'
- `ride.push = 0`: how far ahead, -1 to 1
- `ride.stabbed`: his blade goes in
- `ride.steer = [0, 0]`: the way his weight asks it to go, [x, y] on the ground, none longer than 1
- `ride.swatted`: its hand has caught him
- `ride.threw = false`: he is off it, and flying
- `ride.time = 0`: seconds he has been up
- `ride.why = null`: which end it is
- `E.backOf(m, kind = 'neck', o = {})`: where the back of a mount is now: { x, y, z, facing, pitch, bank }
- `E.drawTogether(g, ox, oy, view, figs, o = {})`: several figures drawn as one by the game's own word (section 31), where they do not do it by themselves: E.drawTogether(g, ox, oy, view, [beast, hero.rig], { line }) in one r.actor's draw. Two Humanoids who have hold of each other, or one up on the other, need none: their states join them (section 36's oneWith)
- `E.held(kind, by, held, o = {})`: one who has hold of another: where the two are to be this step, and the words of both

## 25. Down, and up again

- `E.lieBy(hitFrom)`: how a body goes down that is struck from hitFrom (section 19g's: 0 from in front, + from its right, pi from behind): 'back', 'face', 'left' or 'right', for the state's lie and dieBy (section 25)

## 18. Bullets

- `new E.Bullets(game, o = {}) → shots`: new E.Bullets(game, { plane: 'ground' | 'side', max: 800, sparks: true }); game: its game
- `shots.burst(base, vels)`: fire several at once from a pattern list of [vx, v2] (v2 = vy on the ground plane, vz in side view)
- `shots.clear(team)`: remove every bullet, or only one team's
- `shots.draw(r)`: queue them for drawing (glowing cores, or their sprites)
- `shots.fire(b)`: fire one bullet. Fields: x, y, z, vx, vy, vz, r, dmg, life, team, color, core, sprite, pierce, grav, data
- `shots.hit(targets, fn, team)`: test bullets of `team` against targets (objects with x, y, z and r, or w/h in side view). fn(bullet, target). Returns hits
- `shots.update(dt, map)`: move them one step; with a map they stop at walls (a TileMap, or a PlatformMap in side views)
- `shots.list = []`: the live bullets
- `shots.max`: at most this many at once
- `shots.plane`: 'ground' (they fly over x and y) or 'side' (x and z)
- `shots.sparks`: a puff of sparks where one hits a wall
- `E.pattern`: velocity helpers for bullet patterns. Angles in radians (0 = east / right). Each returns [vx, v2] or a list of them
- `E.pattern.aim(a, b, speed)`: aim from a to b on the ground plane (x, y); aimSide uses x, z
- `E.pattern.aimSide(a, b, speed)`: a velocity from a toward b in a side view (x, z)
- `E.pattern.dir(angle, speed)`: one velocity at an angle
- `E.pattern.ring(n, speed, offset = 0)`: n bullets in a full circle, rotated by offset
- `E.pattern.spread(angle, n, arc, speed)`: n bullets fanned across `arc` radians around `angle`

## 20. Audio

- `E.note(n)`: note name -> frequency: E.note('A4') = 440, E.note('C#5'), E.note('Bb2'). Numbers pass through
- `E.songs: title, adventure, dungeon, boss, victory`: ready-made chiptune loops (original compositions). game.audio.music('adventure')
- `game.audio.applyVolume()`: apply volume, musicVolume, sfxVolume and mute after setting them directly (setVolume and mute call it). Inside 52in1 (window.AIHubSettings) the music is also times its Music volume and every other sound its Sound effects volume, again on its change event; the hub applies its master volume itself
- `game.audio.at(step, fn)`: call fn(step) on the update step the music reaches step (counted from its start, on as it loops); the song's change cancels it. Returns { cancel() }
- `game.audio.bus(name = 'sfx')`: a bus for a sound of the game's own (Web Audio nodes it makes on audio.ctx: a babble voice, a loop, an instrument) to connect to, so it follows the volume, the mute and the player's settings: 'sfx', 'music', 'voice' (its level is voiceVolume) or 'master'. Returns a GainNode, or null where there is no sound (headless, no Web Audio)
- `game.audio.calibrate()`: the audio offset's calibration: a click on each beat (100 bpm, the first of a bar higher) as the music; tap(time) on each one heard (an event's timeStamp, or nothing: this update step). After 8 taps, result is the offset to set (ms: settings.audioOffset) and done is true; taps go on refining it. stop() puts the music back
- `game.audio.define(name, voice)`: add or replace a named sound: audio.define('zap', { wave: 'saw', freq: 1200, to: 200, dur: .2 })
- `game.audio.duck(on = true)`: quiet the music (to 35%) while on: under a game's own pause, map or dialog screen. The engine also ducks it while game.paused
- `game.audio.instrument(name, fn)`: an instrument of the game's own: fn(ctx, bus, time, freq, dur, vol) makes a note's sound (Web Audio, into bus, from time); its name is a wave a music track (wave: 'pluck') or a voice takes
- `game.audio.layer(track, vol = 1, fade = .5)`: a track's volume as the song plays, 0..1, faded over fade seconds: layers of one song (the chase's drums in when the guards see you, out when they lose you). track: its index in song.tracks, or its name
- `game.audio.music(song, o = {})`: Loop a song (or play once with { loop: false }). song = { bpm: 120, steps: 4, tracks: [ { wave: 'square', vol: .2, notes: 'C5 - E5 - G5 - . . | ...' }, one token per step { wave: 'triangle', notes: 'C3 . C3 . G2 . G2 .' }, { wave: 'drums', notes: 'k . h . s . h . k k h . s . h .' } ] } tokens: C4 F#3 Bb2 = note, '-' holds the previous note, '.' = rest, '|' is ignored (bar lines). steps = steps per beat (4 = sixteenth notes). Each track loops on its own length within the song's (len: steps, else its longest track's); a track may have a name, and on: false starts it silent (a layer that audio.layer brings in). THE MUSIC CLOCK: a song starts at the game's time and where it is is game time (audio.pos, headless too: the same steps hear the same beats); the sound follows that clock. o: { loop, sync: true (it pauses with the game, on game.time; else it plays on through a pause, on game.real), fade: seconds (a crossfade from the song playing), restart: true (again from its start, though it is the one playing) }. E.songs has ready-made loops: title, adventure, dungeon, boss, victory.
- `game.audio.mute(on = !this.muted)`: toggle (or set) mute; returns the new state
- `game.audio.onBeat(fn)`: call fn(beat, pos) on the update step of each beat of whatever music plays (a dancer's step, a light's pulse). Returns { cancel() }
- `game.audio.pos`: where the music is, on the game's clock (headless too): { t: seconds since it started, step (from 0, counting on as it loops), beat, bar (four beats), at (the step in its loop), loop (times round), bpm, layers (each track's volume), playing }
- `game.audio.ready`: true once the browser lets the game make sound
- `game.audio.setVolume(v)`: set the master volume, 0..1
- `game.audio.sfx(what, o = {})`: Play a sound effect: a preset name ('jump', 'coin', 'hit', 'explode', ...), a voice object, or a list of voices. opts: { vol: 0..1, pitch: multiplier, vary: random pitch spread (default 0.03), step: a step of the music playing (it sounds on that step of the music clock, scheduled with the music: a rhythm game's calls and claps), pan: -1 (left) .. 1 (right), loop: true (it sounds on until stopped: an engine, rain; through the effects' bus, so it follows the volume and the mute), bus: an AudioNode on audio.ctx to play it into instead of the effects' bus (a speaker of the game's own: the dualsense module's controller speaker) }. Returns its handle: { stop(fade .03), set({ pan, vol }), playing, pan }: a handle that does nothing when nothing plays (headless, before the first key, an unknown name)
- `game.audio.sting(song, o = {})`: play a short song once over the music (a goal's jingle): o.at 'now', 'beat' or 'bar' (on the music's next beat or bar), o.duck (the music's volume under it, .4)
- `game.audio.stopMusic(fade)`: stop the music (it fades out over fade seconds, .06 by default)
- `game.audio.tempo(bpm)`: change the music's tempo as it plays (hurry up!): where it is stays, the steps after come at the new bpm
- `game.audio.anchors = 0`: how many times the sound was moved to meet the clock
- `game.audio.ctx = null`: the Web Audio context, made at the first sound (null before, or where there is none)
- `game.audio.drift = 0`: what is heard against the game's clock at the last frame (seconds: the sound follows the clock, so it stays near 0)
- `game.audio.ducked = false`: true while duck(true) holds the music down
- `game.audio.failed = null`: why there is no sound (a message), or null
- `game.audio.musicVolume = .5`, `game.audio.sfxVolume = 1`, `game.audio.voiceVolume = 1`: 0..1 for effects, music and the voice bus (bus('voice'))
- `game.audio.muted = false`: true while mute() is on
- `game.audio.offset = 0`: seconds the music sounds early, for speakers and headphones that lag (settings.audioOffset)
- `game.audio.presets`: the named sound effects, sfx(name) plays one and define(name, voice) adds one
- `game.audio.song = null`: the music playing (null for none)
- `game.audio.volume = .7`: master volume 0..1

## 21b. Backdrops

- `new E.Backdrop(o = {}) → backdrop`: new E.Backdrop('castle-night') (a preset: E.Backdrop.presets) or new E.Backdrop({ sky: [colors top to bottom], sun, moon, stars, layers: [{ kind: 'mountains' | 'hills' | 'forest' | 'city' | 'castle' | 'clouds' | 'sea' | 'fog' | 'stalactites', color, y, height, parallax, seed }] }): a parallax sky and scenery drawn behind a level. sun, moon: { x, y (0..1 of the screen), r, color }
- `E.Backdrop.presets`: the preset names, all ten: day, dusk, night, castle-night, city-night, desert, forest, ocean, cave, space
- `backdrop.draw(r)`: draw the backdrop first in draw(r), before the level; it scrolls with the camera by each layer's parallax
- `backdrop.layers`: its scenery layers, back to front, with their defaults filled in
- `backdrop.sky`: the sky's gradient colors, top to bottom

## 21c. Props

- `E.PROPS: torch, candle, candelabra, chandelier, brazier, window, banner, pillar, statue, crate, barrel, chest, pot, sign, fence, lamp, door, tree, pine, bush, flowers, grass, rock, crystal, bones, skull, vines, cobweb, lantern, streetlamp, awning, hydrant, trashcan, firedrum, sandbags, cactus, palm, mushroom`: the names of the built-in props for r.prop(name, x, y, z, opts) and E.prop(name, opts)
- `E.prop(name, o = {}, ask = false)`: build (and cache) a prop: { frames: [sprite], glow: [sprite] | null, w, h }

## 21e. Shapes

- `E.SHAPES: barrel, crate, chest, table, chair, stool, bench, bed, bookcase, stairs, shelf, pot, jar, sack, ... (58)`: the shapes by id: { about, tags, mats: { slot: material }, parts | make(params), params, foot, lights, flames } (the core library's, the sets' as 'SET:id' from E.addAssets, and your own: E.SHAPES.stool = {...})
- `E.addAssets(set)`: register a store set (src/assets/sets/*.js: { set, format: 1, credit, sources, materials, shapes, sprites }): its entries are named 'SET:id' (so one set never changes another's, or the core's) and find their own set's materials and shapes first. An id that is already there warns and keeps the first. Returns { shapes: [ids], materials: [ids], sprites: { id: sprite } } (sprites are E.sprite data; a color may be 'material:tone', tone deep | sh | base | lt | hi)
- `E.materialTile(id, o = {})`: a material's pattern as a tile of pixels, for a 3D renderer's texture: E.materialTile(id, { size: 32 (world units square: it repeats every size; a face pattern's whole face), px: 2 (pixels a unit), lid: false (true: as on a face looking up), curved (as on a turned face), band: 2 (the light: 0 dark .. 4 bright) }) -> { w, h, rgba (Uint8ClampedArray, top row first, v up the tile) }; null for an unknown material
- `E.shapeBox(id, x, y, z = 0, o = {})`: where a placed shape stands, as both engines collide with it: E.shapeBox(id | entry, x, y, z, { facing, scale, flip, params, height }) -> { x, y (its footprint's middle), z, top, hx, hy (half its footprint, along its own x and y), c, s (the turn's cosine and sine) }; null for an unknown shape. height: its top over its foot in the shape's own units, in place of the shape's own height (a trapdoor's lid flush in a floor, its ring handle above it). map.solid makes one solid; world.shape gives it a collider
- `E.shapeInfo(id, o = {})`: what a shape draws, for tools and tests: E.shapeInfo(id, { view: 'iso', facing, scale, mats, params }) -> { w, h, ox, oy, tris, prims (its primitives), parts (each primitive's pixels on screen: 0 is never seen there), colors (distinct), pixels, bounds [x0, y0, z0, x1, y1, z1], rgba }; null for an unknown shape
- `E.shapeMesh(id, o = {})`: a shape's triangles, for a 3D renderer (world.shape in my-3dworlds): E.shapeMesh(id | entry, { params, mats, seg }) -> { groups: [{ mat, key, lid, curved, face, pos, nrm, uv }], bounds [x0, y0, z0, x1, y1, z1] } in the entry's own units and frame (z up, its front +y, its own scale applied: place it with the placement's facing, scale and flip). The same parts as r.shape draws; null for an unknown shape
- `E.shapeMesh({ seg })`: seg(r): the segments round a radius r (default 8 to 24)
- `E.shapeMesh() → groups`: each one's mat (the material ready to draw: E.material's), key (its id), lid (true: the faces looking up or down, which some patterns draw their own way), curved (turned or round faces: planks run up them), face (a pattern drawn once per face, the crate's sides and bark's ends: uv runs 0 to 1 across each face), pos, nrm, uv (Float32Arrays: three numbers a corner, three corners a triangle; uv two a corner, world units across the surface)
- `E.shapeSprite(id, o = {})`: a shape as a sprite (E.sprite's kind: r.sprite, px.sprite, inventories, HUDs, portraits): E.shapeSprite(id, { view: 'iso', facing, size (its scale, 1), mats, params, outline: true | a color | false }). The view is a name or a View, as given (r.shape draws steep views from the characters' angle: E.charView(view) gives that); a bag icon is the item's shape seen at an angle. r.sprite stands it on its feet (foot: [x, y] in the sprite) unless an anchor is given

## 21g. Solid shapes

- `E.pointOn(sol, p)`: E.pointOn(solid, [x, y, z]): where a point of a solid is in the world now, given in its shape's own place as the shape's parts are (E.SHAPES): a door's latch, a lid's edge, the rim of a wheel: what a hand is on (section 11j)

## 24. Things worked by hand

- `E.FIXTURES: button, switch, valve, crank, pump, drawers, lock, plate, door, gate, slider, cupboard, curtains, candle, ... (31)`: how each thing worked by hand is worked (section 24), by its shape's id: { way, hand | hub and rim, params, steps, range, front, ... }, the fields of an E.Fixture, which a placement's own options go over. The engine's: button, switch, valve, crank, drawers, lock, plate, and the doors: door, gate, slider, hatch, and the light leaves cupboard and wardrobe. Add your own: E.FIXTURES.dial = { way: 'turn', hub: [0, 0, 12], rim: 3 } for the shape E.SHAPES.dial
- `new E.Fixture(sol, o = {}) → fixture`: A THING WORKED BY HAND (section 24): a solid of a map with a part that moves, and where a hand goes on it. map.fixture(id, x, y, z, o) places one; new E.Fixture(solid, o) makes one of a solid already placed (o.map: its map). o goes over what E.FIXTURES says of its shape. fixture.update(dt, bodies) each step, before the bodies' updates; hero.operate(fixture) a body works it; fixture.draw(r) each frame
- `fixture.draw(r, o)`: draw it as it is: r.shape with its solid's place and its part's params (o: more of r.shape's options)
- `fixture.inside()`: a point inside it as it is now, in the world, where a hand goes in (hero.reach): a drawer's middle as far out as it is. null for one with no into
- `fixture.kicked(body)`: a foot against it, from the face body stands at (hero.kickIn: section 38): a shut door or gate that swings away from him flies open, locked or not, at the first kick, or at the one its kicks says (3: it shakes in its frame twice). barged is true for the step after it has, and its lock is broken; shook for the step after one it stood. One that opens toward him alone stands them all. Returns whether it gave
- `fixture.set(at)`: put its part at once: fixture.set(1) a drawer that is out as the game loads. Nothing is said. Returns the fixture
- `fixture.update(dt, bodies)`: one step, before the bodies' updates: its part goes on its way, a button and a plate come back, and worked, refused, changed and barged are said. bodies: who may stand on it, for a plate ([hero, ...]): it is down while one of them stands on it; and who may burst it with a shoulder, for a door: one of them at a sprint into its face, shut and not locked, throws it open. Returns the fixture
- `fixture.within(b)`: could a body ({ x, y, z, facing, vx, vy }) work it from where it is: in its front, and its hand (or its foot) getting there. A thing to give the use button only then: use.update(dt, hero, things.filter(t => t.within(hero)))
- `fixture.work(o = {})`: work it with no hand: a trap, a clock, another screen's word. o: { dir: 1 | -1, a wheel's or a crank's way; to: 0 | 1, the place a switch, a drawer, a latched button or a plate is put (it is left where it is there already); key: true, with its key }. Its part sets out as under a hand, and worked is said. Returns true when it began: false where there is nothing to do, and for one that is locked (refused is said)
- `fixture.x`: where it is worked, in the world: its hub, or where a hand goes on it (the use button goes by it: E.Use)
- `fixture.y`: where it is worked, in the world (as x)
- `fixture.z`: the floor it stands on
- `fixture.at`: where its part is on its way, 0 to 1 (a button's way in, a switch's over, a valve's open, a drawer's out, a bolt's back, a plate's down)
- `fixture.barged`: true for the step after a shoulder, or a foot, burst it open
- `fixture.by = null`: the body that worked it last, null for work()
- `fixture.changed = false`: true on the step its on changed
- `fixture.dir`: of a wheel or a crank, the way it is turned next, 1 or -1: the way it went last, until it is at that end
- `fixture.keyhole = null`: a chest's middle and bottom drawers: no keyhole of their own; the shape draws the top drawer's
- `fixture.locked`: it does not move, and a hand that tries it rattles it: the game's to set, and a key's turn sets it
- `fixture.map`: its map, where it was given one: a plate's top then goes down with it under who stands on it
- `fixture.on`: its part is past the half of its way
- `fixture.refused = false`: the same for a hand that tried it locked
- `fixture.shook = false`: for the step after a foot shook it and it stood (kicked)
- `fixture.solid`: the solid it is (section 21g)
- `fixture.swung`: the way a door stands open, or last stood: 1 toward its front, -1 away from it (o.swung: for one placed open)
- `fixture.to`: where it is going
- `fixture.user = null`: the body working it now, or null
- `fixture.worked = false`: true for the step after a hand, a foot or work() worked it: the game's cue

## 34. Heavy things

- `new E.Heavy(sol, o = {}) → heavy`: A HEAVY THING of a tile map (section 34), an E.Fixture (section 24) whose way is 'topple', 'upend', 'haul', 'bear', 'winch', 'capstan', 'cart' or 'trundle': map.fixture('pillar', x, y, z, o) places one, new E.Heavy(solid, { map, way }) makes one of a solid already placed. update(dt) each step before the bodies' (E.settle is in it), hero.operate(thing) at every step while the button is held, draw(r) each frame
- `heavy.draw(r, o)`: draw it as it is now: its shape, by its solid's place and its own parameter (o goes over its solid's options: { alpha, bias, light, ... })
- `heavy.set(at)`: there at once, at its end (1) or as it was (0), with nothing told of it: a room come back to, a saved game. A chain and a winch by any share of their way
- `heavy.update(dt)`: a step of it, before the bodies': what it does by itself (E.settle), and worked and changed for the step after its cause
- `heavy.within(b)`: could a body work it from where it is: some 12 from where he would stand to it, on its own floor, nothing in that place, and there is something to do with it (E.Use's list: things.filter(t => t.within(hero)))
- `heavy.work(o = {})`: worked with nobody at it: a post and a table go over (o.dir: which way, an angle or [dx, dy]), a cart and a ball are sent off (o.speed), the rest are at their other end at once (o.to: 1 or 0). false: there was nothing to do
- `heavy.bumped`: how fast it was, for the step it runs into something, else false
- `heavy.facing`: the way it faces, and a post or a table goes over
- `heavy.fell`: true for the step it lands
- `heavy.floor`: of a gate, the height it stood at
- `heavy.gone`: seconds since a post went past it
- `heavy.heading`: the way a ball goes
- `heavy.lean`: of the way to its balance, 0 to 1
- `heavy.out`: how much of a chain is drawn out
- `heavy.rest`: how far over it comes to lie then, radians
- `heavy.share`: what the heaves have gained of that
- `heavy.spun`: how far a cart's wheels or a ball have rolled, radians (a ball's over its front)
- `heavy.stuck = false`: something stops who works it
- `heavy.tilt`: how far a post or a table leans, radians
- `heavy.turn`: rounds made of a winch, radians of a capstan
- `heavy.turn0`: where a capstan's turn began
- `heavy.v`: the speed of what goes by itself, a cart's ahead, a capstan's turn, a gate's fall
- `heavy.vx`, `heavy.vy = 0`: a ball's
- `heavy.x`, `heavy.y`, `heavy.z`: where it is now, its place on the floor (z: of a gate, how high it is up)
- `E.crushes(T, b, r)`: has a heavy thing struck this one, in this step (section 34): E.crushes(thing, body): true once for each: what a post or a table comes down on, who is under a gate as it falls, what a cart or a ball runs into at 25 a second and more. body: { x, y, r }. Not whoever has his hands on it
- `E.drawHeavy(r, id, T, o = {})`: draw a heavy thing of the game's own as it stands (section 34), by what its action and E.settle wrote on it: E.drawHeavy(r, id, thing, o): id: 'pillar', 'trestle', 'windlass', ... (E.SHAPES), or a shape of your own with an entry in E.FIXTURES whose part goes by the same number (the manual's end); o: r.shape's options. It is turned, tipped, raised and rolled as a map's is, and sorted by the floor it covers: a table on its edge by its top. An E.Heavy draws itself
- `E.ram(T, k = .6)`: a blow on a door somebody holds shut (section 34): E.ram(thing, k): k, 0 to 1 and more, how hard (.6). It is forced open against him by so much, and he is thrown off it and back; where that is more than he can hold (thing.ajar comes to 1) it bursts open and he goes on his face. With nobody at it, a door of section 24's that is not locked flies open. Returns whether somebody held it
- `E.settle(T, dt, map)`: a step of a heavy thing (section 34) by itself: E.settle(thing, dt, map). What nobody has hold of rocks back onto its foot, runs back, comes down, rolls on; what somebody works is left to him. thing.fell is true for the step it lands, thing.bumped how fast it was as it ran into something. Before the actions' steps, at every step; an E.Heavy's own update does it. Returns the thing

## 21. Ui

- `new E.Dialog(game, o = {}) → talk`: new E.Dialog(game, { speed, lines, place, color, nameColor, voice, width, bg, border, vars }): a dialog box that types its text; say() opens it, update(dt) and draw(r) run it
- `talk.choiceAt(i)`: where choice i is on the screen while the choices show: [x, y] (its middle, for a test's tap), else null
- `talk.close()`: close it now (and forget pending presses, so the same press doesn't also attack)
- `talk.draw(r)`: draw it (anywhere in draw: it goes to the overlay)
- `talk.pageLen`: the letters on the page shown
- `talk.say(text, o = {})`: open with one string or a list of strings (each starts a new page). opts: { name, onDone, choices, onChoice, portrait: rig (a live close-up of that Humanoid beside the text) or a function (g, x, y, size), portraitSize: 40, portraitOpts: { zoom, turn, bg }, auto: seconds a page shows before it turns by itself, modal: false (play goes on while it shows: radio chatter), place: 'top' | 'middle' | 'bottom', y, alpha, vars: the values {$name} reads, voice: this call's (a sound effect, null, or a function per letter) } choices: ['YES', 'NO'], shown on the last page (picked by the keys, or a tap or click on one); onChoice(i) gets the one picked. update(dt) returns true while a modal box is open: return from your update then, and play waits
- `talk.typing`: true while the page is still typing
- `talk.update(dt)`: type and turn pages (confirm finishes the line, then turns the page); returns true while open and modal, so gameplay can wait: if (talk.update(dt)) return;
- `talk.auto`: seconds each page stays after typing
- `talk.bg = '#141a3a'`, `talk.border = '#e8e4ff'`: the box's colors
- `talk.choice = 0`: the choice under the cursor
- `talk.choices`: the answers offered on the last page, or null
- `talk.color = '#ffffff'`: the text's color
- `talk.game`: its game
- `talk.i = 0`: the page shown
- `talk.lines = 3`: text lines per page
- `talk.modal`: false lets play go on (radio chatter)
- `talk.name`: the speaker's name shown on the box
- `talk.nameColor = '#ffd36a'`: the speaker's name's color
- `talk.onChoice`: called with the index picked
- `talk.onDone`: called when the last page closes
- `talk.open = false`: true while it shows
- `talk.pages = []`: the text wrapped into pages of lines
- `talk.place = 'bottom'`: 'bottom' | 'top' | 'middle'
- `talk.portrait`: the portrait beside the text (a Humanoid, or a function (g, x, y, size)), or null; pSize: its size in pixels; pOpts: its options ({ zoom, turn, bg })
- `talk.shown = 0`: letters typed so far on it
- `talk.speed = 50`: letters typed per second
- `talk.vars = null`: the values {$name} in the text reads (say's vars first)
- `talk.voice = 'text'`: the sound effect each letter blips ('text'; null for silence), or a function (letter, index, dialog) called once for each letter as it types (a babble voice: Animalese; dialog.name is the speaker)
- `talk.width = 0`: the box's width in pixels (320 at most by default, the screen's less 12 at most)
- `new E.Menu(game, items, o = {}) → menu`: Menu with a cursor (title screens, pause menus, shops, battle commands). const menu = new E.Menu(game, ['START', 'OPTIONS', { label: 'CONTINUE', disabled: !save }], { onPick(i, item) {...}, onCancel() {...} }); update: menu.update(dt) draw: menu.draw(r) opts: { x: 'center' | px, y: 'center' | px, title, box: true, color, pick: '#ffd36a', columns: 1 } By touch its rows are a thumb's size (44 CSS px each way) and it stays on the screen, a list too long for it scrolling under a finger.
- `menu.draw(r)`: draw it to the overlay
- `menu.rowAt(i)`: entry i's box on the screen, [x, y, w, h] in screen pixels: where a click or tap picks it (a test's feed('down') and feed('up') there); null while it is scrolled out of view
- `menu.selected`: the entry under the cursor
- `menu.update()`: move the cursor (up, down; held keys repeat; the mouse over an entry) and pick (confirm, or a click or tap on an entry) or cancel; returns true when it picked or cancelled
- `menu.active = true`: false stops it reading input
- `menu.bg = '#141a3a'`, `menu.border = '#e8e4ff'`: the window's colors
- `menu.box = true`: draw a window round it
- `menu.color = '#ffffff'`: the entries' color
- `menu.dim = '#6a6488'`: disabled entries' color
- `menu.game`: its game
- `menu.i = 0`: the one under the cursor
- `menu.input = null`: the one input it reads (default: every player's, so any player moves and picks; the mouse and taps are player 1's)
- `menu.items`: the entries (strings, or { label, disabled })
- `menu.onCancel = null`: called on cancel
- `menu.onMove = null`: called (i, item) when the cursor moves
- `menu.onPick = null`: called (i, item) on confirm
- `menu.pick = '#ffd36a'`: the color of the one under the cursor
- `menu.pointer = true`: false, the mouse and taps leave it alone (a menu read here but drawn by the game somewhere else)
- `menu.rows = 0`: at most that many entries shown, the list scrolling under its cursor (0: all)
- `menu.scale = 1`: its text and rows that many times (2, 3: across a room on a TV)
- `menu.sound = true`: false silences it
- `menu.title = null`: a heading, or null
- `menu.x = 'center'`, `menu.y = 'center'`: where it sits, 'center' or pixels
- `new E.Use(game, o = {}) → use`: THE USE BUTTON: one button does the one thing in front of a body, and one prompt says what (docs/CONTROLS.md, The use button). Each step the game gives it the things that can be used now; it takes the one of the earliest kind in its order, of those the nearest, keeps to it while the body shifts (no flicker between two things), and says when its button is pressed. It moves nothing and draws nothing: the game does the thing, and shows use.prompt where it shows a prompt (the Shell's ui.hud({ prompt }), a line of its own). const use = new E.Use(game, { order: ['seat', 'person', 'fixture', 'pickup'] }); const hit = use.update(dt, hero, things); // each step: the thing its button was pressed on, else null if (hit) open(hit); // and use.thing is what the button would use now, use.prompt its words A thing is any object with x and y (z; r, its radius, or hx and hy, a box's half sizes) and, on it or from o.how: kind (a word of the order; any other comes after them all), range (its own reach), arc (its own half angle), prompt (its words, or thing => words). o: action ('interact'), order, range (15: how far from the thing's rim the body's middle may be; twice that for a body of size 2), arc (1.4: the half angle round the way the body faces; Math.PI: all round), lead (.16: seconds of the body's speed added to the reach, so a press at a run still takes what he is running at), dz (E.HEIGHTS.level: the most height between them), keep (.25: the share further out, and wider, at which it still keeps the thing it has), nearer (4: how much nearer another of the same kind has to be to take its place), how (thing => { kind, range, arc, prompt } for things that are not the game's own to write on; null from it leaves the thing out), input (default game.input).
- `use.choose(thing)`: take this thing, of those in reach, over the order (the player's own choice between two): it stays the button's until it is out of reach
- `use.label()`: the button's name on the device in use ('E', '△'): for a prompt
- `use.update(dt, body, things)`: one step: body ({ x, y, z, facing, vx, vy }) and the things that can be used now (null or none: nothing). -> the thing its button was pressed on this step, or null
- `use.action = 'interact'`: its button's action
- `use.all = []`: every thing in reach, in the order it would take them
- `use.arc = 1.4`: the half angle round the way the body faces
- `use.dz`: the most height between them
- `use.how = null`: thing => how it is used ({ kind, range, arc, prompt }), or null to leave it out
- `use.input = null`: the input it reads (default game.input)
- `use.keep = .25`: the share further out at which a thing it has is kept
- `use.kind = null`: its kind
- `use.lead = .16`: seconds of the body's speed added to the reach
- `use.nearer = 4`: how much nearer another of its kind has to be to take its place
- `use.order`: the kinds, the one taken first first
- `use.pressed = false`: true on the step its button took thing
- `use.prompt = ''`: its words ('' with none)
- `use.range = 15`: how far from a thing's rim the body's middle may be
- `use.t = 0`: seconds (game time) it has had this thing
- `use.thing = null`: what the button would use now, or null
- `new E.Wheel(game, items, o = {}) → wheel`: A selection wheel: what a player carries, picked while the game goes on (docs/CONTROLS.md, Quick slots and the wheel). For the things and gestures a game has more of than slots; never for moves (a move is the stick, a tap or a hold). const wheel = new E.Wheel(game, [{ id: 'sword', label: 'SWORD', icon(g, x, y, lit) { ... } }, 'BOW', { label: 'ROPE', disabled: true }], { hold: 'slot1', keys: ['slot1', 'slot2', 'slot3', 'slot4'], current: () => readied, onPick(i, item) { readied = i; } }); each step of play: wheel.update(dt) draw: wheel.draw(r) Its action held past `after` seconds (game time) opens it (wheel.open); letting go picks the entry lit and closes it: onPick(i, item) once, and update returns that entry (else null). It never pauses or slows the game and reads no move: the left stick, the move keys and every other button go on doing what they do, so the body moves on under it. What lights an entry: the right stick pushed its way (input.padAim: it stays lit when the stick comes back), the mouse moved its way from the wheel's middle, an action of opts.keys (one an entry, in their order: the slots' own, which the game does not see while the wheel is open), and opts.prev and opts.next (actions that step round it: the mouse's wheel, bound to them as 'WheelUp' and 'WheelDown'). A tap or a click on an entry picks it. show(i) and hide() open and close it from code (a touch button of the game's own; a pause). A pick readies a thing and never uses it: its use is the game's own button's. By touch each entry is a thumb's size.
- `wheel.draw(r)`: draw it to the overlay (nothing while it is closed)
- `wheel.entryAt(i)`: entry i's middle on the screen, [x, y] in screen pixels (where a tap picks it: a test's feed('down') and feed('up') there)
- `wheel.hide()`: close it now, with no pick (its action still held does not open it again: the next press does)
- `wheel.show(i)`: open it from code, with entry i lit (left out: opts.current's); it stays open until a pick or hide()
- `wheel.update()`: read it for a step of play: open it while its action is held, light an entry, pick on the let-go. Returns the entry picked on the step it is, else null
- `wheel.after = .25`: how long it is held first, in seconds of game time (0: at once; a tap shorter than that is the game's: a slot readied on the press)
- `wheel.bg = '#141a3a'`, `wheel.border = '#e8e4ff'`, `wheel.color = '#ffffff'`, `wheel.dim = '#6a6488'`, `wheel.pick = '#ffd36a'`: its colors
- `wheel.current = null`: () => the entry to light as it opens (an index; -1 or left out: none)
- `wheel.game`: its game
- `wheel.hold = null`: the action that opens it while held (null: show() alone)
- `wheel.i = -1`: the one lit (-1: none)
- `wheel.input = null`: the input it reads (default: player 1's)
- `wheel.items`: the entries (strings, or { label, id, icon(g, x, y, lit): its picture, drawn about that point, disabled })
- `wheel.keys = null`: an action for each entry, in order
- `wheel.next = null`, `wheel.prev = null`: actions that step round it
- `wheel.onMove = null`: called (i, item) as another entry is lit
- `wheel.onPick = null`: called (i, item) on a pick
- `wheel.open = false`: true while it shows
- `wheel.radius = 0`: of its ring (0: by the entries)
- `wheel.scale = 1`: its entries and text that many times
- `wheel.sound = true`: false silences it
- `wheel.title = ''`: what its middle says with no entry lit
- `wheel.x = 'center'`, `wheel.y = 'center'`: its middle on the screen, 'center' or pixels
- `E.ui`: pixel-drawn interface pieces for r.overlay
- `E.ui.bar(g, x, y, w, h, frac, color = '#e0463c', o = {})`: a bar (a meter: health, magic, stamina, a boss's): ui.bar(g, x, y, w, h, 0..1, '#e0463c')
- `E.ui.box(g, x, y, w, h, o = {})`: window frame: ui.box(g, x, y, w, h, { bg, border, shadow, gradient }) bg: one color (drawn as a soft top-to-bottom gradient, like Final Fantasy windows) or [top, bottom] colors. gradient: false for a flat fill.
- `E.ui.counter(g, x, y, label, value, color = '#ffffff', o = {})`: label + value, e.g. ui.counter(g, 4, 4, 'RUPEES', 12)
- `E.ui.hearts(g, x, y, hp, max, o = {})`: row of hearts: hp and max in hearts (halves allowed, e.g. 2.5 of 3)

## 21d. Shell

- `new E.Shell(game, o = {}) → shell`: new E.Shell(game, { theme, screens: { name: spec }, settings: { items, onChange(settings, key) }, store: 'shell-settings', meters: .125, standard: true }): an HTML interface over the game (see the section's header)
- `new E.Shell({ theme })`: CSS variables (ink, paper, accent, muted, danger, line, font: a family, titleFont), and scale: the whole interface that many times (a number, or a function of the window). By default it grows with the window for a TV across a room (14 px text up to 875 px wide, 30 at 1,875: the 10-foot standard); tv: true starts at 18 px, tv: false keeps it at 14
- `new E.Shell({ screens })`: specs ui.show(name) starts from (the pause screen follows game.paused; screens: { pause: false } leaves it out)
- `new E.Shell({ settings })`: settings.items: the game's own settings, { key, label, type: 'toggle' | 'slider' | 'select', min, max, step, options, value } (kept in game.settings, beside the standard ones)
- `new E.Shell({ store, meters })`: store: where an older version saved them; meters: meters per world unit for distances
- `new E.Shell({ standard })`: false leaves out the standard menu (the pause screen's Settings, Controls, Full screen and Quit, and the settings' groups)
- `shell.back()`: what cancel does: the screen's own back(), or close it (back to the screen under it; closing the pause screen resumes). Called from inside the screen's own back(), it closes the screen: back: () => { tidy(); shell.back(); }
- `shell.dispose()`: take its elements away and let go of the game (game.dispose() does it)
- `shell.hide()`: close every screen (and resume, when the menu paused the game)
- `shell.hud(st = {})`: the HUD, from this step's state (call it every step; a piece left out is hidden, and only what changed is redrawn)
- `shell.hud({ objective })`: { step: '01 / 04', title, text, at: { x, y, z }, from: hero } (the distance in meters, and above or below)
- `shell.hud({ status, place, tip })`: status: 'UNSEEN' or { text, color }; place: 'The Old Harbour'; tip: 'text' or { title, text }
- `shell.hud({ bars, counts })`: bars: [{ label, value, max, kind: 'bar' | 'pips', color }] (health, stamina, a meter); counts: [[label, value]]
- `shell.hud({ prompt })`: { key: 'E' (or act: 'interact': its key on the player's device), label, hint, progress: 0..1 }
- `shell.hud({ keys, buttons })`: keys: [['WASD', 'Move'], [{ act: 'jump' }, 'Jump'], ...] (an act: its key or button on the device in use, as a chip; hidden on touch screens); buttons: [[label, fn or action]] (top right: pause and map where there is no Escape key)
- `shell.hud({ minimap })`: { map, at (with facing), markers: [{ x, y, kind: 'dot' | 'diamond' | 'ring' | 'cross', color }], onClick(x, y) (the world point clicked), fog (any { visible([cx, cy]), seen([cx, cy]) }: cells never seen black, seen ones out of sight dim), camera: true (the ground the screen shows) }
- `shell.screen`: the name of the open screen ('pause', 'settings', 'controls', ...), or null while the game plays
- `shell.settings`: the player's settings: game.settings (the standard ones and the game's own, by key)
- `shell.show(name, spec = {})`: open a screen: 'title' | 'pause' | 'settings' | 'help' | 'results' | 'map' or a name of your own, from spec over o.screens[name]. A spec: { kicker, title, text (strings or functions), actions: [[label, fn] or { label, fn, act, primary, disabled }], back (fn for cancel; shell.back() in it closes the screen), rows: ['glyphs', 'invertY', '#A heading'] (settings' rows, changed as on the settings screen) }. From another screen it stacks (back() returns); shown again, it updates in place (the new spec over the old; the focus stays). 'settings' takes its items
- `shell.show('title')`: { name, subtitle, meta: [...], footer }
- `shell.show('help')`: { keys: [[key, what]], sections: [[heading, text]] }
- `shell.show('results')`: { emblem, stats: [[value, label]], medals: [[label, earned]] }
- `shell.show('map')`: { map, at, markers (a list or a function), labels: [[text, x, y]], onPick(x, y) }
- `shell.toast(title, text = '', seconds = 4)`: a message that slides in at the top for a few seconds (on a screen 640 px wide or less, up from the bottom: above the touch buttons, the card and the minimap, or beside them, as every piece at the bottom stands)
- `shell.tutorial(title, text = '', seconds = 15)`: a tutorial card (bottom left, dismissable) for some seconds; tutorial(null) takes it away
- `shell.root = null`: game: the game it is over; o: its options; root: its DOM element (null in a headless game)

## 22. Gpu lighting (webgpu)

- `game.gpu.active(view)`: true when it lights frames in this view (ready, enabled and a ground view)
- `game.gpu.enabled`: false switches it off for now (and the canvas lighting with it, unless game.lights.enabled). It starts up the first time it is true (the card asked for, its programs made), so a game that offers it switched off (enableGPU({ map, enabled: false })) pays nothing for it
- `game.gpu.snapshot()`: offscreen mode only: read the last frame back as a PNG data URL
- `game.gpu.status()`: 'loading' | 'on' | 'off' | 'unavailable' (where the browser has no WebGPU, or once it tried and couldn't start)
- `game.gpu.adapterInfo`: the GPU's description from the browser (vendor, architecture), or null
- `game.gpu.ambient`: the unlit color, [r, g, b] 0..1
- `game.gpu.bands = 6`: how many light bands (fewer is more retro)
- `game.gpu.failed = null`: why it couldn't start, or null
- `game.gpu.fallback = true`: false keeps a frame it can't draw unlit (by default the canvas lighting stands in, game.lights.on)
- `game.gpu.glow = .22`: the strength of px.glow surfaces
- `game.gpu.map = null`: the TileMap it measures walls on
- `game.gpu.offscreen = false`: render into a texture instead of the page (automated tests; read it with snapshot())
- `game.gpu.onStatus = null`: called (gpu) when its status changes
- `game.gpu.ready = false`: true once the GPU is set up
- `game.gpu.shadows = true`: casters block light
- `game.gpu.skipped`: never queue more than two frames: a slow GPU drops frames instead of building up lag
- `game.gpu.spill = 1.1`: how far light spills past its radius
- `game.gpu.wrap = .45`: how far light wraps round wall corners, 0..1

## 23. Sessions

- `E.session`: records a play session on any device and replays it exactly (this section's header says how)
- `E.session.frame`: the frames run since the page loaded
- `E.session.record(on)`: turn recording on or off for the next page loads (each load is a session of its own)
- `E.session.recording`: true while this page load is recorded
- `E.session.replaying`: true while it is a replay
- `E.session.stream(name, v)`: a value the game reads from outside the page's events (a DualSense's motion, over WebHID or from 52in1): stream(name, value) returns value; while recording it is kept when it changes, and in a replay the recorded one comes back, read by read, as the gamepads' readings do. Call it once a step, recording or not, so the reads line up
- `E.session.wanted()`: true when recording is on for page loads (record(true))

## Module arcade: the coin-op's frame: scores, high-score tables and initials, lives, credits, turns, cards, the attract mode (engine/modules/arcade.js)

- `new E.Arcade(game, o = {}) → arcade`: new E.Arcade(game, { id, lives: 3, extra: [] (the scores that give a life) or every (a life each that many points), credits: null (free play) or the coins a game takes, idle: 20, demo: 30, scores: 6 (the attract mode's seconds), hud: true, colors: [label, number, highlight] })
- `arcade.add(points, at)`: add points to the player up (at: a world point { x, y, z } where they float up); an extra life at each threshold
- `arcade.attract(dt)`: the attract mode, each step on the title: 'title', 'demo' (o.idle seconds without input; it lasts o.demo seconds or until endDemo()), 'scores' (o.scores seconds), then 'title' again; any input goes back to 'title'
- `arcade.card(text, seconds = 2)`: a card in the middle of the screen for seconds ('STAGE 2', 'PLAYER 2, READY!')
- `arcade.carding`: is a card up? (hold play while it is)
- `arcade.clear()`: take every card and word down
- `arcade.coin()`: add a coin (credits on); returns the credits
- `arcade.continue(seconds = 10, done)`: a continue: CONTINUE? counts down seconds; start, confirm or a tap continues (with the credits it takes): every player's lives back, the scores kept, done(true); at zero, or cancel or a flick once it has been up half a second (a bomb button mashed as the last life went is not a no), done(false)
- `arcade.continuing`: is the continue counting down?
- `arcade.die()`: a life lost: 'again' (lives left), 'next' (the other player's turn) or 'over' (none left for anyone)
- `arcade.draw(r, box)`: the frame over the game, after its drawing: the HUD (o.hud: 1UP, HI, 2UP in a row) along the top of box [x, y, w, h] (the playfield; the screen when none), the lives along its foot, the cards, DEMO, the continue and the entry
- `arcade.drawTable(r, mode = '', y = 40, title = E.t('engine.arcade.high_scores'))`: a table as a screen (the attract mode's, or after a game), its title at y (HIGH SCORES: the line engine.arcade.high_scores): rank, name, score
- `arcade.endDemo()`: the demo is over (a demo in a scene of its own: call it on the way back): the attract mode shows the scores
- `arcade.enter(score, mode = '', done)`: open the initials entry for score; done(name) once it is taken and saved
- `arcade.qualifies(score, mode = '')`: would score make the top ten (never in a demo)?
- `arcade.say(text, seconds = 1.2)`: a short word under the cards for seconds ('READY!', 'EXTRA LIFE!')
- `arcade.start(players = 1, o = {})`: begin a game for 1 or 2 players (taking turns), o: { demo: true } for the attract mode's; spends the credits a game takes unless it is free play or a demo. Returns false without them
- `arcade.table(mode = '')`: the top ten of a mode: [{ name, score }]
- `arcade.update(dt)`: a step: the cards count down, the entry and the continue read the keys
- `arcade.wake()`: the attract mode back to the title, its idle clock at zero (as any input does)
- `arcade.credits`: coins in (null: free play)
- `arcade.demo = false`: a demo is playing (no table)
- `arcade.entry = null`: the initials being entered ({ score, mode, name, i }), or null
- `arcade.game`: the game it serves
- `arcade.hi = 0`: the high score shown
- `arcade.id`: the game's name (its tables')
- `arcade.mode = 'title'`: 'title' | 'play' | 'over'
- `arcade.o`: the options
- `arcade.p = null`: the player up
- `arcade.phase = 'title'`: the attract mode's, 'title' | 'demo' | 'scores'
- `arcade.players = []`: [{ n, score, lives, save (the game's own: a stage kept while the other plays), next (the score of the next extra life) }]
- `arcade.wheel = null`: where the letter wheel was last drawn (taps answer to it): { x, y, cw, up, down, ok } in screen pixels: three columns cw wide from x, the up and down bands [y0, y1], the OK button [x, y, w, h]

## Module dualsense: a DualSense's extras: light bar, adaptive triggers, gyro aim, touchpad, speaker and mic (engine/modules/dualsense.js)

- `E.DualSense`: attach(game, o) gives a game its DualSense extras (the manual above); effect(e) a trigger effect's bytes
- `E.DualSense.attach(game, o = {})`: the extras a game uses: one DualSense object per game, its rows in the settings (the manual above)
- `E.DualSense.effect(e)`: a trigger effect's 11 bytes (null, { resist }, { weapon }, { pulse }), as the output report carries it: for a tool or a test

## Module hub: 52in1 sessions: a round with up to four players, each on their own device (engine/modules/hub.js)

- `E.Hub`: 52in1 sessions (the manual above): preconnect(o), join(o), rng(label, seed), seedOf(label, seed), Pace, Track; active (a getter: the hub's client is in a session now, false again once it stood alone) and session (the page's Session, or null before join)
- `E.Hub.Pace()`: new E.Hub.Pace(perS = 30, cap = 30): messages owed on a clock (pace.due(t), pace.reset())
- `E.Hub.Track()`: new E.Hub.Track(o): a remote thing's frames, drawn a little behind (track.push(t, s, at, n), at(t), view(now), since(n), lag, last)
- `E.Hub.bytes()`: the number of UTF-8 bytes in a string of JSON, for a frame's b.bytes
- `E.Hub.join(o = {})`: the page's Session, at once (one a page: a second call returns the first and warns); outside a session (no client, or an inactive one) and with no o.local it is inert. Call it at load, before the game's boot
- `E.Hub.preconnect(o = {})`: Send the hello with the same modes, seats and card as join, ahead of the game's boot. True once on a live 52in1 page. The client keeps the welcome and queued messages. No session, input or ready until join.
- `E.Hub.rng(label, seed = 0)`: AIHub.rng(label)'s numbers for that seed, in or out of a session: E.rng(E.Hub.seedOf(label, seed))
- `E.Hub.seedOf(label, seed = 0)`: (seed ^ fnv1a(label)) >>> 0: the seed of rng(label, seed), for a game's own stream

## Module hub-world: one world for up to four players over a 52in1 session: the host's copy runs it, every other shows and plays it (engine/modules/hub-world.js)

- `new E.HubWorld(S, o = {}) → W`: (E.HubWorld.join(S, o) makes one)
- `E.HubWorld.join(S, o)`: the page's world on S, an E.Hub session: E.HubWorld.join(S, { game, kinds, input, avatar, places, frame, most, tail, stale, delay }); frame (1,150): the bytes a world frame fills, most (2,300) what it may reach for records that waited longer than stale (.25 s), both capped by the room in one packet (b.bytes); tail (2): how many more frames carry a record after its last change; delay (one stream frame with an avatar, .1 s otherwise): how far a client draws behind the host's lag. input.steady (true with an avatar): each frame of a player's is read as long after it was sent as nearly every one of his takes to come, so he moves there as he did on his own copy; avatar.loose(o): true while an action (a leap, a roll) has him: where he is then says when it began, no error of place, and what is left is mended after it
- `E.HubWorld.plain(v, ref = null)`: v's JSON part, for a birth's or an event's data: numbers to a thousandth, functions and what is not finite left out (null in an array), depth 4, the first 64 of an array, 512 objects in all; ref(o) -> what stands for a thing (W.ref), or null
- `W.active`: true in a shared-world round: from the welcome to the end
- `W.adopt()`: a client, once the place 'epoch' named is built as the host built it: its lists numbered as the host's were, in their order, and what waited for it taken up. false when no place waits
- `W.apply(dt)`: a client's step, after its own hero's: what is due at W.now (births, deaths, events), then every thing's record as it was then, given to its kind's apply
- `W.client`: this copy shows the host's world
- `W.correct(dt)`: a client, last in its step: the host's place for the avatar against where this copy had it at the same moment of its input. The median of the last few errors (the way's jitter is no error) over 3 px goes on its x, y at once and on every place kept, so it is never measured twice; past 64 px, or while avatar.snap(o), the newest one as it is
- `W.declare(label, data = null)`: the host is in a new place, as every copy will build it: the ids start again, each list numbered in its order as it stands now (nothing of it is sent), and the clients get 'epoch' ({ label, data, epoch }) at its time. false on any other copy and before the welcome
- `W.deref(v)`: v with every ref in it turned back into this copy's thing (null when it is gone)
- `W.event(type, data = null, { to = null } = {})`: the host's word to every client, or to one player: W.event(type, data, { to }): each gets 'event' (type, data) once, in order, when its view reaches the time it was said. false on any other copy, or when data is not JSON
- `W.get(kind, id)`: the thing of a kind with that id, or null
- `W.host`: this copy runs the world (a server too)
- `W.idOf(o)`: a thing's id in the world (in the first kind whose list has it), or null when the world does not know it
- `W.input(id)`: a player's input, shaped as game.input: pressed, buffered(a, win), consume, down, released, repeat, move() (from left, right, up and down when the actions name them), suppress, consumeAll, press, clear; label() '', rumble() nothing; n (its newest frame's number, null before one) and extra (what its copy's extra() gave: check it). On the host every player's; on a client its own player's, else null
- `W.known(o)`: whether the world knows it: on a client, false for what its own step just made
- `W.moved(dx, dy, age = 0, over = .25)`: a client's: the host has shoved the avatar by [dx, dy] (a blow's: so told by the game), over so many seconds, from age seconds ago. It is there at once (avatar.put), as it is on the host by now, its places since then with it, so it is no error; and it is drawn going there, slowing down, from now on (W.offset())
- `W.offset()`: [dx, dy]: added to the avatar where it is drawn (and to what follows it), so a correction glides in .1 s; [0, 0] on any other copy
- `W.on(name, fn)`: W.on(name, fn) -> off: epoch ({ label, data, epoch }: a client's, a new place to build and adopt), event (type, data), message (data, from: the host's, a client's W.send), leave ({ id, reason }), fault (where, error)
- `W.ref(o)`: what stands for a thing in an event's or a birth's data: { '@': [kind, id] }, the same thing on every copy through deref; null for what the world does not know (made to be handed on: E.HubWorld.plain(v, W.ref))
- `W.send(data)`: a client's word to the host, reliable and in order: the host gets 'message' (data, from). false on a host, with no session, over 16 KB or with no room (64 waiting)
- `W.server`: this copy runs the world with no player of its own
- `W.state(b = {})`: a client's input frame (E.Hub.join's state): { w, i, p, ...extra }; null on a host and outside a shared world
- `W.sweep()`: a client, after apply: what its own step added to the lists and the world knows nothing of is taken out again, its kind's gone(o, 'swept') told; scenery (skip) and what local(o) keeps stay. How many went
- `W.tick(dt)`: one step's bookkeeping: the inputs applied, what is due sent, a client's view clock. game.hook runs it; with no game it is called each step, right after S.tick()
- `W.world(b = {})`: the host's world frame (E.Hub.join's world): { w, k, r }, the records that changed, by priority within the bytes b leaves; null when even the header has no room, or on any other copy
- `W.S`: the E.Hub session it plays on
- `W.epoch = 0`: the place the world is in: 0 until the first declare (the host's) or adopt (a client's), then one more each
- `W.now`: the hub's time a client's view is at: behind S.now by the host's lag and delay, never running back (-Infinity before the host's first frame)
- `W.o`: join's options
- `W.stats`: what it counted: frames (world frames, made or taken), records (sent or taken), births, deaths, events, messages; acks, error (the avatar's last one measured, px), corrections and snaps; wait (the longest a record waited for room, s); bad (what came that was no such message) and faults (the game's callbacks that threw)
