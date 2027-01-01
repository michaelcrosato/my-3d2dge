# my-3D2dge API card (v0.187.0)

The whole 2D engine on one card: read it once, top to bottom, and build. my-3D2dge is a retro-modern 2D engine made for AI
models. Everything is drawn by code (no image or sound files), characters are 3D skeletons drawn as pixel art, and one world
plays in every classic view.

**When the card is not enough**, in this order:
1. **A section's header.** The engine is in numbered sections, and the comment each starts with is its full manual. The card
   names them in brackets: for (17j), `grep -n ' 17j\. ' my-3d2dge.js` gives the line; read on from there to the end of the
   comment. `dist/my-3d2dge.js` lists the line of every section at its top.
2. **A name.** `API-INDEX.md` in the repository (github.com/michaelcrosato/my-3d2dge) has every public name on a line of its
   own: search it, never read it whole. Members go by their instance's name: `rig.`, `mover.`, `map.`, `talk.`. With the engine
   file alone, search that: the doc comment by a name says the same.
3. **How to make a genre, a look, an animation good:** the guide, `AI_GUIDE.md`: a recipe for each genre. `dist/my-3d2dge.js` has it right after this card: search it.
4. **Real 3D** (`E.World3D`) lives in [my-3dworlds](https://github.com/michaelcrosato/my-3dworlds). Read the header of `my-3dworlds/dist/my-3dworlds.js` for its manual and the scripts to load.

**The engine is yours to change:** fix, extend or rewrite any of it.

## Host it
```
<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<style>html,body{margin:0;height:100%;background:#000;overflow:hidden}#screen{width:100%;height:100%;display:block;image-rendering:pixelated}</style></head>
<body><canvas id="screen"></canvas><script src="my-3d2dge.js"></script><script src="game.js"></script></body></html>
```
For a game in one file, paste both scripts into the page, with a backslash before the slash of any closing script tag inside them.

## Quick start: a complete game
```js quickstart
(() => {
const E = My3D2dge;
const game = new E.Game({ canvas: 'screen', res: 'ps1', expand: true, view: 'iso', views: ['iso', 'topdown', 'side'], input: 'THIRDPERSON' });
const map = new E.TileMap({
  rows: ['####################',
         '#@...t....#....t...#',
         '#.........#..s.....#',
         '#...BB....D........#',
         '#...BB....#.....s..#',
         '#.t.......#...s....#',
         '#......~~~~~~......#',
         '#......~~~~~~...*..#',
         '####################'],
  legend: { '#': 1, B: 2, D: { tile: 3, spawn: 'door' }, '~': { floor: 'water', block: true }, '@': 'hero', s: 'slime', t: 'torch', '*': 'flag' },   // number: a wall type; string: a spawn tag
  types: { 1: { h: 44, face: 'stone', roof: 'slab', side: '#5a5470', top: '#7d7796', cut: true }, 2: { h: 26, face: 'rock', roof: 'grass', side: '#6a5a48', top: '#4f8a3c' }, 3: { h: 30, face: 'plank', side: '#8a5a32', top: '#a87444' } },
  floorTex: (x, y, tag) => tag === 'water' ? E.tex.water(x, y) : E.tex.flagstone(x, y)
});
const flow = new E.FlowField(map), P = game.particles, sfx = (name, o) => game.audio.sfx(name, o);
let hero, rig, sword, slimes, door, hp;

const title = {
  update() { if (game.input.pressed('start') || game.input.pressed('confirm')) game.go('play'); },
  draw(r) {
    r.sky(['#101848', '#5a3a80']); r.starfield({ count: 60 });
    r.overlay(g => E.font.title(g, 'SLIME CRYPT', r.W / 2, r.H * .3, { scale: 3, align: 'center', colors: ['#fff4c0', '#ffb040', '#c04830'] }));
    r.text('PRESS ' + game.input.label('start').toUpperCase(), r.W / 2, r.H * .6, '#ffffff', { align: 'center' });
  }
};
const play = {
  pausable: true, touch: ['attack', 'jump', 'dodge'], propSize: 1.3,
  enter() {
    const s = map.find('hero'); hp = 3; door = map.find('door'); map.set(door.cx, door.cy, 3);   // (a scene is one object: reset it here)
    hero = new E.Mover({ x: s.x, y: s.y, swim: true, ledge: true, lively: true });          // a hero's moves are options: see Mover
    rig = new E.Humanoid({ size: 1.2, outfit: 'tunic', hair: 'spiky', cape: { len: 6 }, colors: { cloth: '#2f7f5a', hair: '#d8a040', cape: '#a03038' } });
    sword = new E.Combo(['slash', 'backslash', 'spin']);
    slimes = map.findAll('slime').map(p => ({ body: new E.Body({ x: p.x, y: p.y, r: 6, h: 10 }), blob: new E.Blob(), hp: 3, hit: 0 }));
    game.cam.bounds = v => map.bounds(v); game.follow(hero);
    game.lights.enabled = true; game.lights.ambient = .5; game.audio.music('dungeon');
  },
  update(dt) {
    const input = game.input;
    hero.update(dt, map, input);                                                            // the stick, jumps, climbs, swimming
    if (input.pressed('dodge')) hero.dodge();
    if (door && E.dist(hero, door) < 20) { map.set(door.cx, door.cy, 0); sfx('door'); door = null; }   // it opens: walls, sight and paths follow
    if (input.buffered('attack') && sword.press()) { input.consume('attack'); sfx('swing'); }
    sword.update(dt);
    sword.hits(slimes, s => E.inArc(hero, hero.facing, s.body, 26, 1.3, 12), s => {         // each target once a swing
      s.hp--; s.hit = .15; E.knockback(hero, s.body, 190, 70); game.hitFx(s.body.x, s.body.y, s.body.z + 8, { damage: 1, angle: hero.facing });
    });
    flow.update(hero.x, hero.y);                                                            // one field leads every slime to him
    for (const s of slimes) {
      const b = s.body, near = E.dist(b, hero) < 110, d = near ? flow.dir(b.x, b.y, hero.x, hero.y) : [0, 0];
      b.vx = E.approach(b.vx, d[0] * 30, 300 * dt); b.vy = E.approach(b.vy, d[1] * 30, 300 * dt); b.update(dt, map); s.hit -= dt;
      s.blob.update(dt, { look: d, squash: Math.sin(game.time * 9 + b.x) * .15 });
      if (E.overlap(hero, b) && Math.abs(hero.z - b.z) < 10 && hero.knock(b)) { hp--; sfx('hurt'); game.shake(3); }   // false while nothing can hurt him
      if (s.hp <= 0) P.explosion(b.x, b.y, 6, .6);
    }
    E.prune(slimes, s => s.hp <= 0);
    rig.update(dt, hero.rigState({ attack: sword.state }));
    const flag = map.find('flag');
    if (hp <= 0) game.go('end', { text: 'GAME OVER', sound: 'die' }); else if (!slimes.length && E.dist(hero, flag) < 14) game.go('end', { text: 'YOU WIN', sound: 'powerup' });
  },
  draw(r) {
    map.drawFloor(r); map.queueWalls(r);                                                    // backgrounds first, then everything sorted by depth
    for (const t of map.findAll('torch')) r.prop('brazier', t.x, t.y, 0, { light: true });
    const f = map.find('flag'); r.prop('banner', f.x, f.y, 0, { color: slimes.length ? '#555566' : '#e0b040', light: !slimes.length });
    for (const s of slimes) { const b = s.body; r.shadow(b.x, b.y, 6); r.actor(b.x, b.y, b.z, (g, ox, oy) => s.blob.draw(g, ox, oy, r.view), { flash: s.hit > 0 && '#ffffff' }); }
    r.shadow(hero.x, hero.y, 6, .5, undefined, hero.groundZ);
    r.actor(hero.x, hero.y, hero.z, (g, ox, oy) => rig.draw(g, ox, oy, r.view), { xray: true, alpha: hero.mercy > 0 && (game.time * 12 & 1) ? .4 : 1 });
    rig.drawSmear(r);
    r.overlay(g => { E.ui.hearts(g, 6, 6, hp, 3); });                                       // the HUD: screen pixels
    r.text(slimes.length ? slimes.length + ' SLIMES LEFT' : 'REACH THE BANNER', 6, 20, '#ffe08a');
  }
};
let over;
const end = {
  enter(o) { over = o; game.audio.music(null); sfx(o.sound); },
  update() { if (game.input.pressed('start') || game.input.pressed('confirm')) game.go('title'); },
  draw(r) { r.sky(['#000000', '#301830']); r.text(over.text, r.W / 2, r.H * .4, '#ffe08a', { align: 'center', scale: 2 }); }
};
game.debug = { snapshot: () => ({ scene: game.sceneName, hp, slimes: slimes && slimes.length, hero: hero && [hero.x, hero.y, hero.z].map(Math.round) }) };   // for tests and tools
game.start({ scene: 'title', scenes: { title, play, end } });
})();
```

## Quick start: a side-scroller
```js sidescroller
(() => {
const E = My3D2dge;
const game = new E.Game({ canvas: 'screen', res: 'ps1', expand: true, view: 'side', views: ['side'], input: 'PLATFORMER' });
const level = new E.PlatformMap({
  rows: ['                                            ',
         '                ???              o o        ',
         '                               =======      ',
         '          o o o      ====                   ',
         '   t     =======            g          t  F ',
         ' @          g     ^^    ##     ^^^   ###### ',
         '####################  #############  #######'],
  legend: { '#': 1, '=': 2, '?': 3, '^': 4, '@': 'hero', g: 'walker', o: 'coin', t: 'torch', F: 'flag' },
  types: { 1: { style: 'ground', side: '#6a4a38', flower: true }, 2: { kind: 'oneway', style: 'wood', side: '#8a5a32' }, 3: { style: 'bonus', side: '#e8a830' }, 4: { kind: 'hazard' } }
});
const sky = new E.Backdrop('dusk'), COIN = E.sprite(['.yy.', 'yYYy', 'yYYy', '.yy.'], { y: '#f0b020', Y: '#fff0a0' }, 2);
const start = level.find('hero'), flag = level.find('flag'), sfx = n => game.audio.sfx(n);
let hero, rig, foes, coins, hp, score = 0;
const play = {
  pausable: true, touch: ['jump', 'attack'],
  enter() {
    hero = new E.Platformer({ x: start.x, z: start.z, airJumps: 1, wallJump: true, acrobatics: true, lively: true }); hp = 3;
    rig = new E.Humanoid({ size: 1.2, hat: 'cap', weapon: null, outfit: 'coat', colors: { cloth: '#d83a2a', coat: '#304a90', pants: '#26304a' } });
    foes = level.findAll('walker').map(p => ({ x: p.x, z: p.z, w: 12, h: 12, vx: 0, vz: 0, dir: -1, blob: new E.Blob({ feet: true, horns: true, colors: { base: '#a06030', dk: '#5a3018', lt: '#d09060' } }) }));
    coins = level.findAll('coin'); game.cam.bounds = v => level.bounds(v); game.particles.ground = (x, y, z) => level.groundBelow(x, z);   // debris lands on the tiles
    game.lights.enabled = true; game.lights.ambient = .65; game.audio.music('adventure');
  },
  update(dt) {
    hero.update(dt, level, game.input);                                        // run, jump, climb, drop through: all of it
    if (game.input.pressed('attack')) hero.twirl();
    if (hero.jumped) sfx('jump');
    if (hero.bumped && level.types[hero.bumped.id].style === 'bonus') { level.set(hero.bumped.cx, hero.bumped.cz, 2); score += 10; sfx('coin'); }   // a block hit from below
    for (const f of foes) {
      f.vz -= 800 * dt; f.vx = f.dir * 25; level.move(f, dt);                  // any box { x, z, w, h, vx, vz } moves this way
      const ahead = level.groundBelow(f.x + f.dir * 9, f.z + 2);               // null over a pit
      if (f.hitWall || ahead === null || ahead < f.z - 4) f.dir = -f.dir;
      f.blob.update(dt, { look: [f.dir, 0], walk: 1 });
      if (hero.stomp(f) || hero.twirlHit(f)) { f.dead = true; score += 5; sfx('stomp'); game.particles.explosion(f.x, 0, f.z + 6, .5); }
      else if (!hero.invulnerable && !hero.twirling && E.overlapBox(hero, f)) { hp--; hero.knock(f); sfx('hurt'); game.shake(3); }
    }
    E.prune(foes, f => f.dead);
    E.prune(coins, c => Math.abs(c.x - hero.x) < 10 && Math.abs(c.z + 8 - hero.z - 11) < 18 && (score++, sfx('coin'), game.particles.glints(c.x, 0, c.z + 8, 5), true));
    if (!hero.invulnerable && level.touching(hero, 'hazard')) { hp--; hero.knock(-hero.facing); sfx('hurt'); }
    if (hp <= 0 || hero.z < -60 || Math.abs(hero.x - flag.x) < 8) { sfx(hp > 0 && hero.z > 0 ? 'powerup' : 'die'); game.go('play'); }
    rig.update(dt, hero.rigState());
    game.focus(hero.x, 0, hero.z + 24);                                        // side view: y is 0, z is up
  },
  draw(r) {
    sky.draw(r); level.draw(r);
    for (const t of level.findAll('torch')) r.prop('torch', t.x, 0, t.z + 16, { light: true });
    r.prop('banner', flag.x, 0, flag.z, { color: '#40c060' });
    for (const c of coins) r.sprite(c.x, 0, c.z + 4 + Math.sin(game.time * 4 + c.x) * 2, COIN);
    for (const f of foes) r.actor(f.x, 0, f.z, (g, ox, oy) => f.blob.draw(g, ox, oy, r.view));
    r.actor(hero.x, 0, hero.z, (g, ox, oy) => rig.draw(g, ox, oy, r.view), { alpha: hero.mercy > 0 && (game.time * 12 & 1) ? .4 : 1 });
    r.overlay(g => { E.ui.hearts(g, 6, 6, Math.max(0, hp), 3); }); r.text('SCORE ' + score, 6, 20, '#ffe08a');
  }
};
game.debug = { snapshot: () => ({ scene: game.sceneName, hp, score, foes: foes && foes.length, hero: hero && [hero.x, hero.z].map(Math.round) }) };
game.start({ scene: 'play', scenes: { play } });
})();
```

## How it works
- **The world is 3D, the camera is 2D.** x east, y south, z up, in world units: a tile is 16, a body's `z` is its feet. Game logic
  uses world units and `dt`, never pixels. Angles are radians: 0 east, `Math.PI / 2` south.
- **`update(dt)` runs in exact fixed steps**: 1/120 s of real time each, `dt = 1/120 * game.timeScale` (above 1, two or more updates share it: no `dt` is over 1/120), the same at any
  refresh rate. Read input only there. A frame past 50 ms gives up its time: a test waits on the game's state, not the clock.
- **`draw(r)` in this order**: backgrounds (`r.sky`, a backdrop, `map.drawFloor(r)` and `map.queueWalls(r)`, or `level.draw(r)`); then whatever can
  overlap, through `r.actor`, `r.sprite`, `r.prop`, `r.shape` or `r.queue`, which sort by depth; then the HUD, through `r.text` and `r.overlay`, in
  screen pixels (`r.W` x `r.H`).
- **Draw only with `E.px`, `E.font`, `E.ui`, sprites, props and `r.*`**: they keep to whole pixels. `ctx.arc`, `stroke`, `fillText` and canvas gradients blur
  the look, and cost more: a frame is drawn in memory (4b), those by the browser. A picture of your own to draw again and again: `E.mkCanvas(w, h)`. Translucency and glow: `px.blend`, `px.polyDither`, `px.ddisc`, `r.glowDisc`, `r.shadow`.
- **Characters are rigs posed every step** from continuous values (velocity, timers), never lists of frames.
- **Colors** are `'#rrggbb'`, `'#rgb'`, `rgb()`, `hsl()` or a basic name; any other draws magenta and warns.
- **Read the console while you build.** An error shows there and in a red box on screen. A line that starts with `my-3D2dge:` is the engine's advice, said once: an option,
  a pose, a hat or a sound that does not exist, and the name you meant. Fix the first one first.
- **One script**: `(() => { const E = My3D2dge; ... })();`. No libraries, no network.

| View | Looks like | Screen | Levels | Bodies |
|---|---|---|---|---|
| `'iso'` | Diablo, Landstalker | x down-right, y down-left, so up is (-x, -y) | `E.TileMap` | `E.Mover`, `E.Body` |
| `'topdown'` | Zelda LttP, GTA 1, Hotline Miami | x right, y down | `E.TileMap` | `E.Mover`, `E.Body` |
| `'side'` | Mario, Mega Man | x right, z up; y is depth, 0 in a level of its own | `E.PlatformMap`; an `E.TileMap` cut open (13g) | `E.Platformer`; `E.Mover` |
| `'overhead'` | 1942, Pac-Man | world x, y = screen pixels, once you `game.focus(W / 2, H / 2)` | none, or a TileMap | your own x, y |

Your own: `new E.View(id, label, yaw, pitch, scale, zBoost)`, in degrees. In a ground view `game.view.screenDirToGround(mx, my)` turns a push of the stick into a
world direction (a Mover does it by itself). Side view: `game.focus(hero.x, 0, hero.z + 24)`.

## Common mistakes
- Nothing on screen: the camera looks elsewhere. `game.follow(hero)` once (in `enter`), or `game.focus(...)` every update.
- No walls or no level: `map.drawFloor(r)` and `map.queueWalls(r)` (TileMap), or `level.draw(r)` (PlatformMap), first in `draw`.
- A TileMap for a side-scroller: that is `E.PlatformMap` with `E.Platformer`.
- The wrong keys: `input: 'THIRDPERSON'` for a Mover, `'PLATFORMER'` (Space jumps), `'SHMUP'` (Space fires).
- A scene is one object, every visit: set its state again in `enter`, and the map's cells the last play changed.
- `particles.explosion()` adds a hit-stop and a shake (`{ freeze: false, shake: 0 }`: none); `E.font.text` outlines unless `outline: false`.
- `input.move()` counts as steering: call it where the hero moves, not to ask whether a direction is held (`input.down('left')`).

## Game (10)
```
new E.Game({ canvas: 'screen', res, expand, view, views, input, bg, menu })
  res      'nes' 256x240 | 'snes' 256x224 | 'genesis' 320x224 | 'gb' 160x144 | 'gba' 240x160 | 'ps1' or 'n64' 320x240 | 'wide' 400x225 | [w, h]
  expand   true: any window filled, no bars. res is the least it shows and r.W x r.H grows: anchor the HUD to them; { maxW, maxH } caps it
           without res: minW, minH (the least shown), maxW, maxH (letterboxed past it), portrait: { maxH } (a phone held upright)
  input    'DEFAULT' | 'THIRDPERSON' | 'PLATFORMER' | 'SHMUP' | a preset and keys of your own: { ...E.Input.THIRDPERSON, view: ['KeyV', 'Pad8'] }
           (a map without the preset has no moves, no pause and no menu keys)
start({ update(dt), draw(r) })   or   start({ scene: 'title', scenes: { title: {...}, play: {...} }, boot })
scene     { enter(data), exit(), update(dt), draw(r), pausable: true, view, views, input, res, expand, touch: ['jump', 'attack'], camera, propSize, back() }
          its options apply as it is entered, its input in place of the game's; what a scene leaves out stays as the last one had it (propSize ends with its scene)
go(name, data, { fade: .22 })   a dithered fade ({ fade: 0 } cuts, 'white' goes through white); timers and particles are cleared
camera    follow(obj, { z: 16, lead: 20 }) once, or focus(x, y, z) every update; mouseGround() -> [x, y] or null
          cam.bounds = v => map.bounds(v); cam.room = [w, h] room by room (cam.moving while it slides); cam.smooth (0: locked); cam.window = [48, 24] a
          dead zone; cam.snapY: its height only as the body lands; cam.offset = [dx, dy]; cam.frame([p1, p2], { margin, zoom: [.5, 1] }) both in view
zoom      setZoom(1.5) (.5 to 3), rotateView(45) (ground views), resetCamera(), setView(id), nextView() (no key does it: bind one); a scene's
          camera: { zoom: [.75, 2], start: 1 } lets the player zoom (wheel, pinch, - and =)
juice     hitFx(x, y, z, { power: 1, damage, angle, color }) a whole hit in one call; freeze(s), shake(n), flash(color, s), timeScale = .25
timers    after(s, fn), every(s, fn) -> { cancel() }, in game time, gone with the scene unless { keep: true }; hook('step' | 'input' | 'enter', fn)
fields    W, H, time, real, paused, input, audio, particles, lights, view, cam, settings, errors; note(text, s); fail(where, err); cornerArea()
```
`E.advise(name, options, names, { whole: true })` warns once per unknown option in development. Give it a list of names or a class.

**Boot** (10c): heavy setup in steps behind a boot screen, and a report for an error before play: `start({ scenes, scene, boot: { title, steps: [['Building the city', () => build()]] } })`.

## What every game gets: don't build your own (10b)
A pause menu on `pausable` scenes (Resume, Settings, Controls, Full screen, Quit to title), settings saved per game, controls the player rebinds, full screen,
a corner button, touch buttons, pausing when the page is hidden, all by keys, mouse, gamepad and touch.
```
new E.Game({ menu: { items: [['Restart', fn]], settings: [{ key: 'hints', label: 'Hints', value: true }, { key: 'level', options: ['Easy', 'Hard'], value: 'Easy' }],
                     controls: { attack: 'Sword', skill: false }, quit: 'title' } })                      then read game.settings.hints
leave out   menu: false, fullscreen: 'button' | false, corner: false, autoPause: false, backGesture: false, touch: 'never'
from code   game.menu('settings'), settings.set(key, v), fullscreen.toggle() (from a key or a tap), pause(reason), resume()
prompts     game.input.label('jump') -> 'Space' or '✕': the player's own key, on the device in hand; {key:jump} inside a line. Never write a key's name
saves       E.store.set(key, value), get(key, fallback): any JSON. Put your game's name in the key: games on one site share the storage
online      live: true: menus over a world that keeps stepping
```

## Input: `game.input` (5, 10l)
```
down(a) held, pressed(a) this step, released(a), repeat(a, delay, rate) for menus, value(a) 0..1 (a trigger's travel), move() -> [x, y] on screen, at most 1 long
buffered(a, window) and consume(a): forgiving combat input; consumeAll(), anyPressed(), suppress(a) for this step, clear()
every preset   up down left right (WASD, arrows, d-pad, stick), start (Enter), pause (Escape, P), confirm (Enter, Space, J, Z), cancel (Escape, Backspace, X, K)
DEFAULT        attack (J, X, click), dash (Space, Shift, K), skill (L, E, right click), jump (Z)
THIRDPERSON    sprint (Shift), jump (Space), crouch (C), interact (E, F), attack (J, click), block (K), dodge (L), use (Q), map (M, Tab)
PLATFORMER     jump (Space, Z, K), attack (X, J, click), dash (Shift, C, L), skill       SHMUP   fire (Space, Z, J, click), bomb (X, K)
codes          'KeyQ' 'Digit1' 'Mouse0' 'WheelUp' 'Pad0' to 'Pad17' 'PadAxisUp' (left stick) 'PadRAxisLeft' (right stick)
aim            game.aimAngle(hero) -> radians or null: the right stick's way while pushed, else toward the mouse where it aimed last
touch          scene.touch names the buttons; touchSet('confirm', 'TALK', near) relabels or hides one; clicked() -> [x, y] or null; drag(), steer = 'drag': the
               finger steers; pan(), zoomPoint(); touchArea(): where the buttons are; assist: touch assists are on (gate auto-fire on it)
players        game.allowJoin({ max: 2, onJoin(input, n) {} }); game.players: each an input of its own with player, name, color; game.addPlayer({ keys: 'right' })
split screen   game.splitScreen(2, { follow: [h1, h2], layout: 'auto', views: ['iso', 'topdown'] }): draw runs per viewport (r.viewport), then scene.hud(r) once over all
```
- **Quick slots and a wheel** (`docs/CONTROLS.md`): `input.use(E.Input.slots('thirdperson'))` gives `slot1` to `slot4` the d-pad and keys 1 to 4; `new E.Wheel(game, items, { hold: 'slot1', onPick(i, item) {} })`
  with `wheel.update()` and `wheel.draw(r)` is for more things than slots.
- **The use button**: `const use = new E.Use(game, { order: ['person', 'door', 'pickup'] })`; each step `const hit = use.update(dt, hero, things)` is the thing `interact` was pressed on, else null;
  `use.prompt` is the words to show. A thing: `{ x, y, z, r, kind, range, prompt }`.

## Drawing: `r` in `draw(r)` (9)
```
r.sky(['#top', '#mid', '#bottom']); r.starfield({ count, speed, dir: 'down' | 'left' }); const bg = new E.Backdrop('castle-night'); bg.draw(r) (21b)
r.actor(x, y, z, (g, ox, oy) => rig.draw(g, ox, oy, r.view), { flash: '#ffffff', flashMix: .5, alpha, outline: true, xray: true, ghost: { color, life }, emissive, every: 2, key })
    (ox, oy) is the pixel where (x, y, z) lands. xray: seen through what hides it. every: 2 with key: a background figure redrawn every other frame (a crowd: 3)
    large: true gives a giant and rider 512 pixels above their feet in a 768 × 768 image (normally 200 in 256 × 256)
r.sprite(x, y, z, sprite, { flip, anchor: 'bottom' | 'center', rot, scale, flash, outline, alpha, world: true, t, wrap: [W, H] })
r.queue(x, y, z, g => {...}, { bias, emissive, solid, footprint: [x0, y0, x1, y1] })   any drawing, sorted at that point; emissive: darkness never dims it
r.prop(name, x, y, z, { size, color, light: true }) (21c); r.shape(id, x, y, z, { facing, scale }) (21e; a long solid, given its own `o`, sorts all along itself); r.box(g, x0, y0, z0, x1, y1, z1, top, side) inside a queue
r.shadow(x, y, radius, alpha, color, surfaceZ); floor marks: r.decal(() => r.groundDisc(x, y, rad, color, alpha)), r.groundRing, r.groundArc(x, y, r0, r1, a0, a1, color, alpha)
r.text(str, x, y, color, { align, scale, outline, shadow }); r.textAt(x, y, z, str, color); r.overlay(g => {...}); r.marker(x, y, z, { label }): an arrow at the screen's edge
r.ahead(r => map.drawFloor(r), { x, y, z, zoom, ms }) -> done: the next place's pictures made before he comes to it, a few ms a frame, on a title or a menu: ask until true
r.w(x, y, z) -> [px, py], the pixel of a world point: where px.* draws inside a queue; r.glowDisc(g, px, py, radius, color, 0..1); r.visible(x, y, z); r.W, r.H, r.view, r.ppu (pixels a unit)
```
**Pixels** (2; `g` comes from a queue, an overlay or an actor): `px.rect(g, x, y, w, h, c)`, `dot(g, x, y, c)`, `line(g, x0, y0, x1, y1, c, width)`, `disc(g, x, y, r, c)`, `ell(g, x, y, rx, ry, c)`,
`poly(g, [[x, y], ...], c)`, `polyDither(g, pts, c, alpha, r.ix, r.iy)`, `ddisc(g, x, y, r, c, alpha)`, `blend(g, alpha, 'add' | 'multiply' | 'screen', () => {...})`, `sprite(g, spr, x, y, flip)`.

**Sprites** (2b), for small things: `E.sprite(['.yy.', 'yYYy'], { y: '#f0b020', Y: '#fff0a0' }, scale)`, where `.` is clear; `E.anim([f1, f2], fps)` for frames; `E.recolor(spr, { '#3a8a4a': '#8a3a4a' })`.

**Text** (6): `E.font.text(g, str, x, y, color, { outline, shadow, gradient: [top, bottom], scale, align, wrap: px, font: 'tiny' })`, `E.font.title(g, str, x, y, { scale: 3, colors: [...], align })`,
`E.font.width(str)`, `lineHeight()`, `wrap(str, px)`. A letter the 5x7 font lacks is drawn with the device's.

## Windows, dialog, menus (21, 21d)
```
E.ui.box(g, x, y, w, h, { bg, border, gradient, alpha }); E.ui.bar(g, x, y, w, h, 0..1, color); E.ui.hearts(g, x, y, hp, max)   inside r.overlay
const talk = new E.Dialog(game);  update: if (talk.update(dt)) return;  draw: talk.draw(r)
talk.say(['Page one.', 'Page two.'], { name: 'ELDER', portrait: elderRig, choices: ['YES', 'NO'], onChoice(i) {}, onDone() {}, place: 'top' | 'bottom', auto: 2.5, modal: false })
    in a line: {c=#ffd36a}gold{/c}, {w=.5} a pause, {s=12}slowly{/s}, {shake}..{/shake}, {wave}..{/wave}, {$name}, {key:jump}
const menu = new E.Menu(game, ['START', { label: 'LOAD', disabled: true }], { title, x: 'center', y: 100, onPick(i, item) {}, onCancel() {} });  menu.update(dt); menu.draw(r)
rig.drawPortrait(g, x, y, 40)   a live close-up of a Humanoid, for a HUD or a party window
const ui = new E.Shell(game, { screens, settings })   an HTML interface for a modern game: ui.show('title' | 'results' | 'map', spec); each step
    ui.hud({ objective: { title, text, at }, bars: [{ label, value, max }], prompt: { key, label }, minimap: { map, at, markers } }); ui.toast(title, text)
```
**Languages** (6b; `docs/LANGUAGES.md`): keep the words players read in the page's `<head>`, `<script type="application/json" id="game-lines">{"version": 1, "language": "en", "lines": {"hud.lives": {"one": "{count} life",
"other": "{count} lives"}}}` (and its closing tag), and show them with `E.t('hud.lives', { count })`: whole sentences, never glued. Lay text out by `lineHeight()` and `width()`.

## Sound: `game.audio` (20; it starts after the first key press)
```
sfx(name, { vol, pitch, pan, loop })   jump jump2 land step coin pickup key powerup oneup heal hit hurt stomp bump swing whoosh punch kick shoot laser charge explode
    boom door secret warp die select confirm cancel pause text blip
sfx({ wave: 'square' | 'pulse' | 'triangle' | 'saw' | 'sine' | 'noise', freq: 440 or 'A4', to, dur: .2, vol: .3, arp: [0, 4, 7], step, vib: [8, .03] }); define(name, voice)
music('title' | 'adventure' | 'dungeon' | 'boss' | 'victory'), music(null) stops; music(song, { fade: 1, sync: true })
    your own: { bpm: 120, steps: 4, tracks: [{ wave: 'square', vol: .15, notes: 'C5 - E5 . G5 . | ...' }, { wave: 'drums', notes: 'k . h . s . h .' }] } ('-' holds, '.' rests)
clock   pos -> { t, step, beat, bar }, onBeat(fn), at(step, fn), tempo(bpm), layer(name, vol, fade), sting(song, { at: 'bar' }); duck(on), mute(), setVolume(0..1)
```

## Levels
**TileMap** (13; every ground view): `new E.TileMap({ rows, legend, types, floorTex, block: ['water'], friction })`, or `{ w, h, types }` for open floor to fill in code.
```
legend    a number: a wall type; a string: a spawn tag; { tile, floor: 'water', spawn, block: true }: any of them together (block: walkers stop there, jumpers pass over)
types     { h: height, face: 'brick' | 'stone' | 'rock' | 'plank' | 'timber' | 'plaster' | 'hedge' | 'none', roof: 'speckle' | 'plain' | 'tiles' | 'slab' | 'leaves' | 'grass',
            side: '#hex', top: '#hex' (left out: the materials' own colors), cut: true (drops low in front of the floor), slope, friction, windows, door, shutters, balcony, arch, decorate(face) } (13b)
floorTex  (x, y, floorTag) => [r, g, b]: E.tex.grass, dirt, water, planks, plain, checker, flagstone, each (x, y) or with colors of yours: grass, dirt, water (x, y, { base, dark, light }), planks { base, dark, line },
            plain { base }, checker { a, b }, flagstone { stones: [a few], mortar, hi, lo, speck }; or floorMat: a material's name
read      find(tag), findAll(tag) -> { x, y, cx, cy }; cell(cx, cy), toCell(x, y), center(cx, cy), height(cx, cy), heightAt(x, y), floorAt(x, y), bounds(view), walkable(cx, cy)
change    set(cx, cy, 0) opens a door; block(cx, cy, on); setFloor(cx, cy, tag, block); fill(cx, cy, w, h, id). Walls, sight and paths follow
```
- **From the side** (13g): any TileMap in the `side` view is a side-scroller: cut open where the player stands, nothing before him, the earth under him, the distance (`map.air`) behind; up walks into the picture.
  `r.depthMark(x, y, z)` draws which way somebody stands from his line, `r.shows(x, y, z)` says whether a wall is before a thing, `game.mouseGround()` is on the line.
- **Heights**, one rule for collision, standing, sight and paths: a cell's top is `map.height(cx, cy)`; a body stands on the highest top within 2 over its feet; eyes are at `z + 30` and see a chest at `z + 22`
  (`E.HEIGHTS`; a body's own `eye`, `chest`). `map.sight(a, b)`, `ray(a, b)`, `standable(x, y, z, r, step, h)` (h: how tall it is, so no solid shape is in its way); ahead of a body `ledge(from, dir)`, `landing(from, dir)`, `drop(from, dir)`, `wall(from, dir)`; `arcClear(a, b, apex)`.
- **Slopes** (13c): `{ h: 24, slope: 'e' }` rises from 0 to 24 toward the east; `{ h: 48, h0: 24, slope: 'e' }` is the next cell of the hill. `map.slopeAt(x, y)`, `topAt(cx, cy, x, y)`.
- **Slippery ground** (13d): `friction: { ice: .15, mud: .6 }` by floor tag, or on a wall type; a Mover minds it with `traction: true`. `map.frictionAt(x, y, z)`.
- **Water with depth** (13e): `depth: { water: 48 }` by floor tag, `depth: 14` in a legend entry for its cells, or `map.setDepth(cx, cy, d)`: how far the bed lies under the surface. A Mover swims under it with `swimUnder: true`. `map.depthAt(x, y)`.
- **Carry and wind** (13f): `carry: { belt: [60, 0], river: [0, 40] }` by floor tag, `carry: [60, 0]` in a legend entry, or `map.setCarry(cx, cy, v)`: how fast a floor or its water carries what is on it. `map.wind = [wx, wy]` is the air's speed, the game's to set. A Mover minds them with `forces: true`. `map.carryAt(x, y)`.
- **Solid shapes, rafts and lifts** (21g): `const raft = map.solid('crate', x, y, 0, { scale: 2 })`; each step, before the bodies, `map.moveSolid(raft, x, y, z)` carries whoever stands on it; draw it with
  `r.shape(raft.shape, raft.px, raft.py, raft.z, raft.o)`. `raft.pushable = true` lets a Mover with `shove` push it. A flight of stairs: `map.stairs(x, y, 0, { facing })` places the core library's `stairs`, a solid per step (`n`, `rise`, `tread`, `w`), so a body walks up it a step at a time.
- **Paths** (14): `const flow = new E.FlowField(map, { climb, drop, jump })`; each step `flow.update(tx, ty)` (or a list of targets), then `flow.dir(x, y, tx, ty)` -> `[dx, dy]` round the walls for every enemy.

**PlatformMap** (16; side views): `new E.PlatformMap({ rows, legend, types })`, the top row first.
```
types     { kind: 'solid' | 'oneway' | 'ladder' | 'slope' (dir: 1 rises right, -1 left; from, to: 0..1) | 'hazard' | 'deco' | 'back' | 'water' | 'rope' | 'bars',
            style: 'stone' (moss) | 'brick' | 'wood' | 'metal' | 'ground' (flower) | 'block' | 'pipe' | 'bonus' | 'plank' | 'spikes' | 'ladder' | 'liquid' | 'plain',
            side, top, mat: a material; on any solid tile friction, carry (a conveyor), bounce (a spring), crumble and respawn (then level.update(dt) each step) }
read      find(tag) -> { x, z } (z: the cell's bottom); groundBelow(x, z) -> a height, or null over a pit; touching(box, 'hazard'); solidAt(x, z); cell, set(cx, cz, id): rows count from the BOTTOM
bodies    move(box, dt, solids) moves any { x, z, w, h, vx, vz }: sets onGround, hitWall -1 | 0 | 1, hitCeiling, bumped { cx, cz, id }
draw      draw(r) right after the sky; drawWater(r) after the actors
```

## Bodies
All are driven alike: options in the constructor (or set later as fields), `update` once a step, then `rig.update(dt, body.rigState())` poses the figure for whatever the body does
(a Mover's and a Platformer's; a plain Body has no `rigState`: give its figure `{ x, y, z, vx, vy, facing }`).
**An option you don't name is off; a call is always there.** The bracketed section's header is each move's full manual: its numbers, what it reads, what wins over it.

**Body** (17; enemies, bombs, balls, crates): `new E.Body({ x, y, r: 5, h: 32, gravity: 700, friction: 0, bounce: 0, step: 2 })`. Set `vx`, `vy`, then `update(dt, map)`; `push(vx, vy, vz)` knocks it back,
`jump(v)`, `place(x, y, z)` puts it somewhere standing still; read `z`, `onGround`, `landed`, `hitWall`, `bounced`, `riding`. It walks over tops lower than its feet plus `step`; `stepDown` is how deep a step it walks down with no fall. An `E.Mover` with `stairs: true` (a riser of 3, or the riser's height) has both, and its figure puts each foot on the step it stands on.

**Mover** (17c; a hero or a guard in a ground view): `hero = new E.Mover({ x, y, climbAny: true, ... })`, then each step `hero.update(dt, map, game.input)`, or for an AI `{ move: [dx, dy], sprint, crouch, jump, jumpPressed }`.
Every Mover walks 50, runs 85, sprints 125 and sneaks 32 (`walk`, `run`, `sprintSpeed`, `sneak`). A jump press does what the place asks: climbs a ledge up to `climbMax` 82, vaults a wall up to `vault` 14, leaps a gap, hops down a drop
up to `hopMax` 48, else jumps. Past `rollAt` 26 a fall rolls, past `hurtAt` 72 it sets `hurt`. In deep water or a pit `inHazard` is true: `respawn()` goes back to `lastSafe`. `dodge(dir)` rolls; `play('takedown', { other: guard })` (26);
`place(x, y, z)` puts it somewhere with nothing left of what it was doing (a checkpoint, a test). An option and a call never share a name: `{ knock: true }` would take the call's place.

| Option, off until you give it | What the body does | Read, set | Section |
|---|---|---|---|
| `mass: 2`, `size: 1.6`, `moves: ['ledge', 'roll']` or `{ roll: false }` (the Platformer's too) | how heavy (1): it starts, stops, turns, rolls and lands √mass slower and a blow throws it less, its speeds and jumps stay; how big (1): its holds in its own units; what it can do: nothing else starts. `rigState()` tells the figure | `can('ledge')`, before a prompt or a try | 11m |
| `climbAny: true` | climbs any wall: jump at it, up the screen is up the wall, jump leaps up, crouch (or down at its foot) lets go (`climbMax: 30`: low roofs too) | `wall` | 17c |
| `glide: true` | a jump press in the air opens a glide; a press, the ground or a wall ends it | `gliding`, `lift` (an updraft) | 17c |
| `staminaMax: 100` | climbing, gliding and sprinting spend it, standing refills it | `stamina`, `exhausted`, `tire` | 17c |
| `crawl: true` | crouched, it goes on hands and knees | `crawling` | 17c |
| `acrobatics: true` | double and triple jump, long jump, backflip, side flip, ground pound, dive, wall kick (`{ dive: false }` leaves one out) | `dive()`, `trick`, `jumpN`, `slammed` | 17e |
| `grab: true` | picks up, carries and throws an `E.Body` or another `E.Mover` | `take(thing)`, `toss({ at })`, `putDown()`, `holding`; on the thing `thrown`, `crashed` | 17f |
| `grab: true`, with a thing that says `{ carry: 'hand' }`, `'high'`, `'trophy'` or `'arms'` | a light thing rides in one hand, with every gait and the jump left free, or up over the head on a straight arm (a torch: `raise(on)`); a cup in both hands up there; a heavy one is borne against the belly in both arms, slowly, with no run and no jump. `held: 'torch'` on the thing: the figure draws it | `carrySide`, `heavySpeed`, `handZ`, `highZ`, `bellyZ`, `raised` | 19j |
| `lively: true` | leans on walls, teeters at a drop, balances on a beam, pants, fidgets left alone; its head looks where it goes | `pushing`, `teetering`, `idle`, `notice` | 17g |
| `swim: true` | deep water is open to it: it swims, and a jump climbs out onto a low bank | `swimming`, `splash` | 17i |
| `ledge: true` | catches a lip it falls just short of: hangs, shimmies, pulls up or lets go | `hanging`, `caught` | 17j |
| `shove: true` | pushes (with an action named `pull`, pulls) the solids marked `pushable`; `{ grid: 16 }` by whole steps | `shoving`, `shoveStep` | 17m |
| `poles: [{ x, y, z, h, r }]` | climbs a pole it jumps at; jump kicks off it, or leaps from its top | `onPole`, `perched` | 17o |
| `rails: [{ x, y, z, x2, y2, z2 }]` | goes hand over hand under a rail; `slide: true` on one makes it a zip line | `onRail` | 17p |
| `analog: true` | runs by the stick's push and the trigger's travel, with weight, skids and a natural gait | `lock = thing`, `limp`, `wade`, `skidding` | 17q |
| `cut: .45` | jumps as high as the button is held | | 17r |
| `bonk: true` | bounces off a wall met flat out, sits down, shakes it off | `bonking`, `bonked` | 17s |
| `airSteer: true` | keeps its speed in the air and steers by what it committed to | `airDrag`, `airTurn` | 17t |
| `vaultStyle: true` | steps over at a walk, plants one hand at a run or dives through both at speed | `action.form` | 17b |
| `handspring(back, map)` | handspring on a clear floor, hold dodge to balance, repeat to link or jump for a pike or layout | `action.name`, `action.beat`, `action.handstand` | 39 |
| `strideJump: true` | jumps from the supporting leg, opens for the floor and follows through with the arms | state `strideJump` | 17u |
| `landBySpeed: true` | lands as hard as the speed it met the ground with | `landFrom`, `landHand` | 17u |
| `walkOff: true` | says when it went off an edge with no jump | `offEdge` | 17v |
| `hillSlide: true` | sits down and slides where a slope is too steep to stand on | `sliding`, `steep` | 17x |
| `traction: true` | minds slippery ground: slower to start, stop and turn, and it can go down | `slip`, `slipped` | 17y |
| `brace: true` | feels the floor it rides speed up, turn or drop, and a quake you set | `bracing`, `braceDir`, `tremor` | 17z |
| `gripSlip: true` | holding on, a first hit or a spent breath takes one hand off and a second lets go; `kickOff: true` names a kick off a hang | `slipHand` | 19 |
| `ladders: [{ x, y, h, face }]` | climbs a ladder it walks or jumps into: the stick climbs, sprint slides down, jump leaps off, and it goes over the top | `onLadder` | 19b |
| `plunge: true` (with `swim`) | says how it met the water until it swims: feet first, in a dive, or flat on its belly | `plunging`, `flopped` | 19c |
| `stumble: true` | a curb met at a sprint, a hard landing on the move or the game's `trip()` pitches it forward, and the run goes on | `stumbling`, `stumbled`, `trip(from)` | 19d |
| `hotGround: true` (or its floor tags) | on a floor that hurts its feet it hops from foot to foot; on fire (`burning`, the game's to set) it cannot stand still | `hotFoot`, `stung`, `burning` | 19e |
| `riseRunning: true` | with the stick held, the end of a roll, a slide, a climb up, a vault, a hop down or a get-up is already the run | | 19r |
| `breakfall: true` | thrown down by a hard hit, a jump or roll press as it comes down turns the landing into a roll back onto its feet | `breakfell`, `breakfallTime` | 19f |
| `hitSides: true` | a hit is a flinch, a stagger or a knockdown by its `weight` (`knock(from, { weight: .3 })`); it keeps its facing, thrown away from the side it was hit on, and the figure is told the side and the weight | | 19g |
| `falls: true` (with `hitSides`) | thrown down it lies by the side it was struck on; it turns over in a long flight, slides down a wall it is flung against, backs off on hands and heels, the stick held away, rolls aside with the roll, and drops to its hands and knees where a fall hurts | `lying`, `scrambling`, `splatted`, `tumbleFrom`, `splatAt`, `scrambleSpeed` | 25 |
| `clearance: true` | it is as tall as its stance (`crouchH`, `crawlH`): under a low ceiling it ducks as it passes, crawls under a lower one where it has `crawl`, stands up only where there is room, and a jump stops at a ceiling | `ducking`, `headHit` | 19h |
| `crouchSlide: true` | crouch pressed at a sprint drops it onto a hip: it slides feet first, slowing, under what it would crawl under (with `clearance`), and comes up running; a jump early in it is still the long jump | `hipSliding`, `slideFrom`, `slideDrag`, `slideTurn`, `slideMin`, `slideEnd`, `slideH` | 19l |
| `swimUnder: true` (with `swim`) | where the map's water has a depth it swims under the surface: crouch held down, jump held up, a jump press a stroke; the bed and the shallows hold it, it meets the map's solids at its depth (under a raft, lying `swimH` high), and `breathMax` is the seconds it can stay | `underwater`, `breathLeft` | 19i |
| `forces: true` | the map moves it and it braces: a floor that carries (the map's `carry`), a current that takes a swimmer, and the wind (`map.wind`): a crouch holds against twice as much of it, and the lee of a wall is out of it. A belt's speed goes with it through a jump | `force`, `forceBy`, `forceDir`, `carried`, `lee` | 19n |
| `rollOn: true` | the roll a landing is rolled out of keeps the speed it came down with: the stick held its way, it is running as the roll ends; let go, it slows as it rolls and stands | `rolling`, `rollTime`, `rollTurn` | 19o |
| `swingDive: true` | flung off a rope (`swingFrom`) it flies as a dive, facing the way it flies, until its feet come under it to land; into the water (`plunge`) it goes as a dive does | `swingDiveAt`, `swingDiveUp` | 19p |
| `sidle: true` | on a shelf too narrow to walk, beside a wall and over a drop, it turns its back to the wall and shuffles along it, and does not step off; into a gap narrower than its shoulders it turns sideways and goes through, as thin as the gap | `sidling`, `squeezing`, `sidleShelf`, `sidleDrop`, `sidleSpeed`, `sidleOff`, `squeezeGap`, `squeezeSpeed` | 19q |
| `cover: true` | the stick held square into a wall puts its back to it: down on its heels behind a low one, shuffling along it, leaning out past its end to peek, looking over low cover and vaulting it with a jump; `takeCover()` and `leaveCover()` for a button | `inCover`, `peeking`, `peekAt`, `coverAfter`, `coverLow`, `coverTall`, `coverSpeed`, `coverVault`, `coverReach`, `peekReach` | 19s |
| `guard: true` | the block button held (an intent's `block`) is a guard: it keeps the way it faces and steps at half its speeds, and `knock()` from in front does not land: it slides back on its feet by the blow's weight; a blow met within `parryTime` of the press is a parry. With `guardMax` there is an end to it: the blow that takes the last of it throws its arms wide | `guarding`, `guardFor`, `blocked`, `parried`, `guardMax`, `guardLeft`, `guardBroken`, `guardButton`, `guardPace`, `guardPose`, `guardArc`, `guardSlide`, `guardGrip`, `guardShow`, `parryTime` | 19x |
| `charge: true` | the attack button (an intent's `charge`) held at a sprint puts it behind its shoulder for a second at the most, hardly steered; a tap there is still the thrust (`strike()`). A wall is a bonk, a door bursts | `charging`, `charged(thing)` once each, `chargeSpeed`, `chargeTurn`, `chargeTime`, `chargeStop` | 27 |
| `aim: true` | the attack button (an intent's `aim`) draws a bow on the move: the press nocks, held it draws, let go it looses, and `loosed` is the draw the game's arrow leaves with, for the one step. It steps at less of its speeds the further the string is back and does not sprint, and with `aimAt` (an angle, a thing, a point) it keeps its face to its aim and goes aside, back and in under it | `aiming`, `nocked`, `drawn`, `loosed`, `aimAt`, `aimYaw`, `aimPitch`, `aimButton`, `aimPose`, `aimNock`, `drawTime`, `aimTap`, `aimSlow`, `aimCool`, `aimFollow` | 19a |
| `guardPose: 'shield'`, `guardRush: true`, `aimPose: 'gun'`, `coverAim: true` | for a figure with a shield on its arm or a gun in its hands. With `guard`: the shield up, crouched too, and with sprint held a run behind it that no blow in front slows. With `aim`: a gun raised in the bow's place, and out of `cover`: drawn behind the wall, leant out past its end or up over it, loosed, and back. On a seat that says `fights` it strikes, aims and raises its shield; one that says `turns` turns with its aim | `rushing`, `rushed`, `rushTime`, `rushTurn`, `parryBy`, `coverOut` | 30 |
| `setDown: true` | with `grab`: `putDown()`, and crouch with its hands full, set the thing on a table or a shelf ahead, at its height, where one is in reach, the whole of it on the top; and the load is lowered to where it goes, not dropped, in .2 to .6 s by how far that is. `setDown: { things }` (a list, or `() => list`): beside what stands there already. `hero.setDownSpot()`: where it would go, or null | `setDownTop`, `setDownTime` | 19y |
| `totter: true` | a light hit that would take it over a brink leaves it hanging there half a second, its arms going round: the stick held away from the drop saves it, else it goes | `totterTime` | 28 |
| `wallRun: true`, `wallSlide: 60`, `climbAside: true` | a jump beside a wall at a run goes along it, over a gap too; square at one, two steps up it; the stick held into a wall slows a fall; on a climb, a jump with the stick to a side leaps that way | `wallRunning`, `wallSliding` | 35 |
| `rails: [{ x, y, z, x2, y2, z2, ride: true }, { ..., bar: true }]` | a rail it comes down on is ridden standing; a bar square across its way is swung round, right round, and flown from | `onRail`, `barTurn` | 35 |
| `underfoot: 'board'`, `'skates'` or `'sledge'` | what slides under it, on at any time and off with null: a slope pulls it, ice lets it glide, the stick turns and brakes, a jump hops. On a hill: `r.actor(x, y, z, draw, { footprint: rig.footprint })` | `rideHit` | 35 |
| `bellyCrawl: true` (with `crawl`, `clearance`) | flat on its belly under what is too low for hands and knees; `prone = true` lays it down anywhere | `prone` | 35 |

| Call, on every Mover | What the body does | Read, set | Section |
|---|---|---|---|
| `knock(from, o)` | takes a hit: shoved and flinching, or `{ down: true }` thrown flat; false while nothing can hurt it | `invulnerable`, `mercy`, `downed` | 17h |
| `ail('frozen', { time, from, k })` | something ails it, by its entry in `E.AILMENTS`: 'shocked', 'frozen', 'petrified', 'lifted', 'asleep', 'thrownOpen', 'stuck', 'dizzy', 'afraid', 'deafened', 'blinded', 'entranced', 'sick', 'coughing', 'cold', 'hot', 'wet', or your own. The entry says how much it leaves of its pace, its jump and its hands, and whether presses, the stick from side to side or a hit end it sooner; its figure shows it. `ail('frozen', null)` ends it | `ails(name)`, `ailing`, `freed`, `freedBy`, `struggled` | 28 |
| `stomp(thing)` | true on the step it lands on the thing's top, and it springs off | `stompN`, `stompBounce` | 17k |
| `twirl()`, `twirlHit(thing)` | whirls round: a hit all about it, a small lift in the air, a spin jump | `twirling`, `twirlSpin` | 17l |
| `quickstep(dir)`, `strike(o)`, `dashCut(dir)`, `wallFlip()` | a quick step its face kept to the foe or its lock: back, in, aside, with no `dir` a sway, a second aside a cartwheel; the blow that fits how it stands (`E.strikeFor(who, o)`: a stand, a run, a crouch, the air, the floor, held; `{ armed: false }` its fists); a low dash through whoever is in its way; off a tall wall in a backflip over who follows | `stepping`, `blow`, `strikes(foe)` and `dashHit(foe)` once each | 27 |
| `swingFrom(x, y, z, len)` | swings on a rope from a point: the stick pumps, jump lets go with its speed, a shorter `len` reels in | `swinging`, `release()` | 17n |
| `hook(at, o)` | throws a hook on a line at a body or a point: one lighter is yanked to its feet, its like hauled in, a heavier one or a ring draws it there, over low walls and pits; a wall between is a miss (`by`); `E.drawHook(r, rig, hero.hooked)` draws it | `hooked`, `hookLen` | 35 |
| `ropeDown({ x, y, z, len })`, `ropeKick()` | over the edge there and down the wall on a rope the game has tied, a jump press a bound; and in through a window, feet first | `roping`, `kickedIn` | 35 |
| `play(name)` | does an action for a while (a drink, a pick-up, a climb): an entry of `E.ACTIONS`; several at once where their masks share no joint | `doing`, `does(name)`, `action` | 11c, 17b |
| `play('boot', { other })` | two bodies at once: `takedown`, `runThrough`, `boot`, `ram`, `cutDown`, `pin`, `fell`, `headsTogether`, `shoulderThrow`; `seize`, `heave`, `hurl` throw one. `E.pairFor(hero, foe, { map })` says which fits. The blow is the beat `strike`, the end `recover`; draw the other with `action.otherState()` | `action` | 26 |
| `grab: true`, with a friend that says `{ carry: 'shoulder' }`, `'back'` or `'arms'` (each body told its figure, `friend.rig = friendRig`: their hands meet, and the two are drawn as one) | friends: `take(friend)` has it over his shoulder and he goes on striking, `putDown()` lays it down gently. `friend.fallen = hero`: on its elbows it crawls to him (told a stick, by that), `play('helpUp', { other })` has it up by the hand; `lead(friend, { by: 'hand' \| 'rope' })`; `play('legUp' \| 'haulUp', { other })` over a wall too high, `play('fling', { other, at })` throws it on; `E.together(hero, friend, 'highFive' \| 'hug' \| 'handshake' \| 'clink')`. No Mover: `E.bear`, `E.lead`, `new E.Action`, the other drawn by `act.otherState()` | `holding`, `leading`, `ledBy`, `fallenSpeed`, `leadSpeed`, `shoulderSide` | 36 |
| `grab: true`, with a ball in the air | `catch(ball)` is the press: his hands go to where it comes by, and have it if it is there within .3 s (`{ window }`); `toss({ at: hero.caughtFrom })` throws it back. `E.comesBy(ball, body)` foresees it. `play('save' \| 'overarm' \| 'bowl', { other: ball })` a keeper's dive, a throw, a bowl; `play('bat' \| 'club' \| 'putter', { at, on: { struck } })`. And of the same section: `mood: 'march'` (skip, stagger, tiptoe, cane, sulk), how he walks; `drowns: true`, out of breath under water he hangs limp first, `washUp(at)`; `workAt(wall, { face: true })`, `workAt(desk, { write: true })`, from his seat too; `play('spyglass')`; `sail: true`, a glide's own body; `kickIn(door)`, locked or not; `walkTo(thing, then)`, the last steps and then do it; `climbDown()` off an edge | `snatched`, `caughtFrom`, `fumbled`, `drowned`, `gasped`, `writing`, `walkingTo`; `door.barged`, `shook` | 38 |
| `faceTo(thing)` | turns to face a thing from where it stands, for a talk, a trade or a use: its head first, then its shoulders, then two steps of its feet; any input takes over at once | `facingTo`, `faced`, `faceNear` | 19m |
| `bump(thing)` | it does not walk through someone in its way: called for each person near, each step after `update`, it is moved out of them, turns a shoulder in, slips round their side (the open one where a wall shuts the other) and walks on; true on the step it first touches them, the game's cue for what they do | `bumping`, `bumped`, `bumpKeep`, `bumpTime` | 19t |
| `startle(from)` | it starts at a near miss or a sudden noise: its shoulders rise, its head snaps round to what it was, its weight rocks back from it and settles. Its legs go on and its speed is its own; true when it took | `startled`, `startledBy`, `startleTime` | 19u |
| `lookBack(thing)` | what it runs from: while it moves away from the thing it glances back at it over a shoulder, the first glance at once, the legs running on; `lookBack(null)` lets it be | `lookingBack`, `looksBack`, `glanceTime`, `glanceEvery`, `lookBackNear` | 19u |
| `kneelAt(thing)` | it stops, turns to the thing and goes down on a knee, and its hands work: at a lock, a fire, someone hurt. With `{ time }`, `workDone` is true for a step when the work is done and it gets up; the stick or a jump gets it up sooner (not with `hold`), and `kneelAt(null)` at any time | `kneeling`, `worked`, `workDone`, `kneelDown`, `workTurn` | 19v |
| `workAt(thing)` | the same on its feet: it stops, squares up to a counter, a stove, a bench, a sink or a desk, and its hands work on its top, the trunk leant over it the more the lower it is (`{ height }` over its feet, else the solid's top). Stirring, kneading, washing, writing are this one loop: the prop and the sound are the game's | `working` | 19v |
| `drag(thing)` | takes a thing on the floor before it by both hands low and drags it, walking backward as the stick pulls away from it (`dragSpeed`, 26); a jump, a crouch, a hit or `drag(null)` let go | `dragging` (and on the thing, draggedBy: the body) | 19j |
| `leanOn(thing)` | it leans until it moves: its forearms on a counter's or a rail's top, or with `{ wall: true }` a shoulder against a wall, its side to it, its arms folded; `leanOn(null)`, the stick or a jump ends it | `leaning` | 19v |
| `seize(who, 'hug', { time, then })` | takes hold of another: 'hug', 'pin', 'behind', 'blades', 'foot', 'back', 'bound', 'jaws'. He tears at it by presses or the stick from side to side, and bursts out; a blow on the one who holds ends it. It gives the hold: `hold.left`, `hold.over`, `hold.end(why)`. Bodies of your own: `new E.Hold(kind, { by, held })` | `seized`, `seizing`, `struggled`, `brokeFree` | 31 |
| `mount(beast)` | up onto one that fights him for it: he leans against its lurches or loses his grip, steers it by his weight, stabs between them, leaps off or is thrown. Step the beast, figure and all, before him. It gives the ride: `ride.grip`, `ride.steer`, `ride.stabbed`, `ride.over`, `ride.buck()`, `ride.off()`. Bodies of your own: `new E.Ride(rider, mount, { seat })`. A Humanoid with a blade and `armedMount: true` keeps it out to the side and reaches for the rider with the free hand. The beast told its figure (`beast.rig = beastRig`), the two are drawn as one | `mounted`, `ridden` | 31 |
| `sit(seat)`, `stand()` | it gets onto a seat and rides it: a cart's, a boat's, a horse's, a bench's (`{ at, on, facing, legs, astride, hands, out, reach, keep, front, tuck, inside, lie }`; a seat with `front` stands on the floor: it walks to its front, round its side, turns and sits back onto it, and gets up with a step forward; a chair with `tuck` stands at a table: it pulls it out by its back, steps in from its side and sits, the chair going in under it, and gets up the same backward, pushing it in (the stick held, it stays out); a seat with `inside` is one it gets into, a wardrobe, a crate, a barrel: on it `hidden`, and `map.sight` sees it not; a seat with `lie` is a bed: to its side, onto its edge, and lain down along it on its back (its rig's `down`), up again the same way; `E.seat(seat)` makes it a thing for `E.Use`). It goes where the seat goes and faces as it faces, `seatStick` is the stick for the game to drive by, and a jump press (not with `keep`) or `stand()` gets it off beside the seat; a hit throws it off. Seated, what it plays with a mask (a drink, a book, a point, a nod) shows over the seat, its legs the seat's; on a seat that holds its hands, nothing that moves a hand | `seated`, `seating`, `seatStick`, `seatIn`, `seatOut`, `seatFull` | 19z |
| `operate(thing)` | works a thing by hand: `map.fixture('valve', x, y, 0, { facing })` places one (`button`, `switch`, `valve`, `crank`, `drawers`, `lock`, `plate`: a solid with a part that moves, an `E.Fixture`; `E.FIXTURES` takes a game's own), `thing.update(dt)` each step before the bodies and `thing.draw(r)` each frame. Its near hand goes to the thing and works it, and it turns to it as it reaches: a button and a switch on the move, to the others it comes and stands, a wheel hand over hand, and a crank round after round while the button asks. The game reads `thing.at`, `on`, `worked`, `changed` and `refused`; `locked` is its to set, and `{ key: true }` turns the key. Any of a chest's three drawers opens (`new E.Fixture(chest.solid, { map, drawer: 1 })`, `drawer.inside()` a point in it); a `cupboard` or `wardrobe` leaf is light: one hand, no step back; `curtains` are parted by both hands at the shoulders, a `blind` pulled down by its hem with one; a `casement` leaf swung in by one hand at its latch, a `sash` lifted by both on its bottom rail (it stays where it is let go of); a `hatch` with `hole` in a raised floor opens the way down: a ladder under it (`ladders`) takes him down feet first and up head first; a `pump`'s handle goes down and up under one hand, a stroke a press, and held it goes on (the water is the game's); `operate(door, { crack: true })` opens a swinging door or gate a crack and no more; a `candle` and a `hearth` are lit and put out by a hand to the wick or the logs (the light is the game's) | `operating` | 24 |
| `reach(at, o)` | one hand into a thing or onto it and out again, at its height: a drawer, a shelf, a table's top, a cupboard; the knees give for one that is low, the arm goes up for one that is high, and `o.on.take(action)` comes on the beat the hand is there (what is in it, and its picture, are the game's) | | 24 |
| `rap(door)` | a knock: its fist to the face of the door it stands at, two or three raps (`{ raps }`), and a step back to wait; `{ on: { rap1, rap2, rap3, back } }` for the sounds and the answer, which are the game's | | 24 |
| `operate(door)` | works a door: `map.fixture('door', x, y)` places one with its hinge there (`door`, `gate`, `slider`, `hatch`: the solid itself turns or slides, so shut it stops a body; a `hatch` with `hole` is floor shut, walked over), and `door.update(dt, [hero])` goes each step before the bodies. Pushed, it opens away from him under one arm and he walks on: on the move it sets out at his own pace, so taken as soon as it is in reach he loses no step. One that opens toward him (`opens: 1`) he pulls, stepping back out of its swing; a slider goes aside, a hatch is lifted with both hands, a `locked` one is tried and stays (`{ key: true }` where it has a `keyhole`). At a sprint a shoulder bursts a shut one that is not locked: `door.barged`. The game reads `at`, `on`, `swung`, `worked`, `changed`, `refused` | `operating` | 24 |
| `operate(thing)`, held | what pushes back, worked for as long as it is asked (`if (game.input.down('interact')) hero.operate(hero.operating || use.thing)`): `map.fixture` places a `pillar` to push over, a `trestle` (a table to throw over), a `portcullis` to hold up, a `chain`, a `windlass`, a `greatwheel`, a `capstan`, a `handcart`, a `boulder` or a `cask`, each an `E.Heavy`; `thing.update(dt)` each step, `E.crushes(thing, foe)` whom it strikes. `holdShut(door)`, its back to a door, asked the same way, and `E.ram(door)` beats on it. On any two objects: `new E.Action('topple', { body, other, map })` with `E.settle(thing, dt, map)` each step and `E.drawHeavy(r, 'pillar', thing)` each frame (`topple`, `upend`, `haul`, `bear`, `winch`, `capstan`, `cart`, `trundle`, `tug`) | `operating`, `thing.at`, `on`, `fell`, `bumped` | 34 |
| `canOperate(thing)` | would `operate` take it now, its hands as they are (it does nothing)? With a light thing in one hand its free hand works what one hand works (not a wheel or a hatch); with both arms full it shoulders open a door it pushes, and works nothing else; with a light thing it also sits down, and one taken on a seat stays in its hand | `holding` | 24, 19z |
| `sheathe()`, `unsheathe()` | puts its blade away and draws it on the move, with one arm while the legs go on; the figure keeps it at its left hip, or across its back with `new E.Humanoid({ stow: 'back' })` | `sheathed` | 19k |

**Platformer** (16b; the side views' body): `new E.Platformer({ x, z, w: 8, h: 22, run: 95, jump: 285, gravity: 800 })`, then `hero.update(dt, level, game.input, solids)`; an AI passes `{ x: -1..1, jump, jumpPressed, up, down, dash }`.
Built in: coyote time, jump buffering, a jump as high as the button is held, slopes, ladders, dropping through one-ways (down + jump). Read `onGround`, `jumped`, `landed`, `facing` (1 | -1), `air`, `climbing`, `hitWall`, `bumped`.
`solids` are moving platforms you move yourself, `{ x, z, w, h, vx, vz }`; riders are carried.

| Option, off until you give it | What the body does | Read, set | Section |
|---|---|---|---|
| `airJumps: 1`, `wallJump: true`, `dash: 240` | jumps again in the air, off walls; dashes | | 16b |
| `crouch: true` | down: half as tall, it crawls | `crouching` | 16c |
| `ledge: true`, `wallCling: true` | catches a ledge; holds on to a wall | `hanging`, `clinging` | 16c |
| `momentum: true` | slopes speed it up, down rolls, down + jump charges a dash | `rolling` | 16c |
| `acrobatics: true`, `lively: true`, `grab: true` | the Mover's, by the same names; down is its crouch, the dash button its dive, `take()` a box `{ x, z, w, h }` | `trick`, `looking`, `holding` | 16c |
| tiles `'water'`, `'rope'`, `'bars'` | swims; climbs; hangs and travels | `swimming`, `onRope`, `onBars` | 16c |
| `gripSlip: true`, `kickOff: true` | as the Mover's: a hand slips before the hold fails, and a kick off a hang is named | `slipHand` | 16g |
| `plunge: true` | as the Mover's, in its map's water | `plunging`, `flopped` | 19c |
| `riseRunning: true` | as the Mover's: out of a slide, a climb up, a get-up | | 19r |
| `breakfall: true` | as the Mover's: a jump or dash press as a knockdown lands is a roll back onto its feet | `breakfell`, `breakfallTime` | 16h |
| `hitSides: true` | as the Mover's: a hit by its weight, and no turn to the blow | | 16i |
| `crouchSlide`, `shove`, `guard`, `climbAny`, `glide`, `rails`, `forces`, `hotGround`, `stumble`, `landBySpeed`, `falls`, `ledge: { lower: true }` | the Mover's, by the same names: down at a run is the slide; `shove` moves a box of `solids` that says `pushable: true` (`pull` held drags it); `rails: [{ x, z, x2, z2, slide: true }]` is a line; `level.wind`; a tile type with `hot: true` | as the Mover's: `hipSliding`, `shoving`, `guarding`, `gliding`, `onRail`, `lying` | 37 |

Calls on every Platformer: `knock(from, o)`, `stomp(thing)`, `twirl()` and `twirlHit(thing)`, `ail(name, o)` as the Mover's (16d, 16e, 16f, 28); `swingFrom(x, z)` swings it from a point (16c).
And the Mover's hands and legs, from the side (37), a `dir` the stick's x: `play(name)`, `dodge(dir)`, `quickstep(dir)`, `operate(thing)`, `reach(at)`, `rap(door)`, `sit(seat)`, `stand()`, `kneelAt(thing)`,
`workAt(thing)`, `leanOn(thing)`, `faceTo(thing)`, `startle(from)`, `sheathe()`; `play('goIn')` walks in at a door behind it.
A level takes things as a map does (37), y their depth and 0 the play plane: `level.fixture('door', x, -8, z, { facing: Math.PI })`, `level.solid('chair', x, -9, z)`.

## Fighting (11, 18)
```
const slash = new E.Attack('slash' | spec, overrides);  if (input.buffered('attack') && slash.start()) input.consume('attack');
slash.update(dt) -> the phase that began ('active': play the swing);  slash.hits(targets, t => E.inArc(hero, facing, t, 22, 1.4), t => {...}) each target once a swing;  slash.state for the rig;  slash.busy, slash.active, slash.cancel();  slash.recoil() as it meets stone or a shield, slash.recoiling for the rig's recoil (28)
new E.Combo(['jab', 'cross', 'uppercut'], { window: .3 })   press() starts or chains; update, hits, state as an Attack's
E.MOVES   slash backslash overhead rising thrust spin plunge twohand | jab cross hook uppercut haymaker elbow | kick roundhouse sweep flyingkick knee axekick | cast throw bash claw;  the left hand's (30): shieldbash offslash scissor torchthrust torchsweep
          drawn with the whole body (27): cut backcut roundcut cleave lance launcher skycut skewer | lead straight swing wallop | boot legsweep skykick wheelkick | risesweep;  E.strikeFor({ air, crouch, vx, vy }, { armed, held, n }).move names the one that fits
          a spec: { a0, a1, z0, z1, reach, wind, active, recover, hand, spin, kick, lunge, hop, crouch, lean, twist }; give every character its own moves
E.knockback(from, target, speed, up); E.inArc(a, facing, b, range, halfAngle, dz); E.targets(from, list, { range, arc, dz, sight: map }) -> [{ target, d, angle }] nearest first
const shots = new E.Bullets(game, { plane: 'ground' | 'side' });  shots.fire({ x, y, z, vx, vy, vz, r: 2, team, color, life, dmg, pierce, sprite });  shots.update(dt, map); shots.draw(r)
shots.burst(base, E.pattern.spread(angle, n, arc, speed)), also dir, aim(a, b, speed), aimSide, ring(n, speed, offset);  shots.hit(targets, (b, t) => {...}, 'player'); clear(team)
```
**Stealth** (17d): `E.sees(guard, hero, { map, range: 120, fov: 1.6 })` -> `{ seen, d, angle, exposure }`, `E.hears(guard, { x, y, z, loud: 80 }, map)` -> 0..1; `const mind = new E.Suspicion()`, each step `mind.update(dt, seen, hero)` ->
`'calm' | 'notice' | 'search' | 'alert'`, with `mind.last`; `r.sightCone(guard, { map, range, fov })` draws what the guard sees.

## Characters
**Humanoid** (11)
```
new E.Humanoid({ size: 1.3, build: 'chibi' | 'heroic' | 'bulky' | 'skeleton', weapon: 'sword' | 'gun' | 'staff' | 'bow' | 'crossbow' | 'rifle' | null, off: 'shield' | 'kite' | 'buckler' | 'blade' | 'torch' | 'lantern' | 'book' (its left hand: 30), lefty, outfit: 'shirt' | 'tunic' | 'robe' | 'coat', sleeves: 'short' | 'long' | 'none',
  hair: 'short' | 'spiky' | 'long' | 'ponytail' | 'bald', hat: 'cap' | 'pointed' | 'helmet' | 'band' | 'crown', armor: true, hood: true, cape: { len: 6, width: 5 }, eyeGlow: '#ff4030', hunch, lean,
  face: { eyes: 'big', bangs: 0..1 }, style: 'hd' | 'classic' (stick figures for a crowd),
  colors: { skin, hair, cloth, coat, pants, boot, belt, trim, glove, cape, capeIn, metal, plate, hilt, eye, iris } })
rig.hairPts   live long-hair points or null. A custom renderer restores them after drawing and sets rig.eyeTurn to 0 when drawing the body itself.
rig.update(dt, hero.rigState({ attack: sword.state, pose, lookAt }))   a Mover or a Platformer says all it does; or by hand { x, y, z, vx, vy, facing, air, hurt, dash, attack, point, aim, ... }
  attack    an Attack's or a Combo's state
  pose      'cheer' | 'cast' | 'guard' | 'block' | 'shield' | 'kneel' | 'crouch' | 'wave' | 'hips' | 'down' | 'die';  expr: 'smile' | 'shout' | 'angry' | 'wince';  stance: 'guard' (fists up) | 'ready'
  point     true: a gun held out, aim tilts it (radians, + up);  run: 0..1 in place;  down: 0..1 lying;  climb: true with vz
  lookAt    a thing, [x, y, z], [dx, dy], { yaw, pitch } or 'camera': the head alone turns there and eases back (11b)
  frame     true (or E.style.frame): a change of move keeps its motion, so a hit that cuts a roll turns the figure back onto its feet (11d), its first step out of a move is a whole one (11g), a foot that is down stays where it stands, a raft carrying it (11i), and it walks a slope as one (give the state `ground` too), leans into a start and out of a stop (11k), ducks under a low beam (11e) and reaches for the lip a jump will catch (17j, 16c)
  handR     0..1 with handRX, handRY, handRZ: its hand is on that point of the world (a latch, a lid, a rope), the body bent to it: hero.rigState(E.contact('handR', [x, y, z]));  handL, footL, footR the same. An action says it with contacts: no pose to write (11j: a door, a lever and a chest to copy)
  hitFrom   with hurt and frame: where the blow came from (radians from its facing), hitK 0..1 how hard;  jolt, headHit 0..1, brace 0..1 with braceDir: the body answers;  rig.react(name, { from, k }): only to be seen (11e)
  coil, gather, burst, kindle, pullFree 0..1 and taunt: a blow wound up, a burst, the blade lit, pulled out of the floor, a call to come on (27)
  lie       with down: 1, how it lies: 'back' | 'face' | 'left' | 'right' (E.lieBy(hitFrom): the one for that blow);  dieBy with pose: 'die': those, 'knees' (worn down) | 'stiff' (frozen) | 'burnt' | 'wall' | 'heap' (lightning) | 'blown' (a blast) (25)
  tumble    0..1 through a flight, beside lie: turned over in the air;  splat 0..1 down a wall;  scramble, crumple, lowHit;  up again from any of them: E.Action('getUp', { body, lie });  unearth 0..1: up out of the floor (25)
  bonk, stumble, slip, hotFoot, burning, offEdge, steer, kickOff, plunge, headHit, rungs, climbSlide, overTop, slipHand, slideOn: a rule's words (its body sends them), each with a pose of its own (11p)
  shocked, frozen, asleep, stuck, dizzy, afraid, sick, cold, ...: 0..1, what ails him, how much of it is left: the word alone shows it, on any figure (28; the list: E.AILMENTS);  praying, begging;  recoil 1..0;  skin: 'ice' | 'stone' | 'gold' | 'soot' | 'ghost', skinK 0..1 how far up him (anything else: E.skinned(name, k, fn))
  the other hand (30)   rig.o.off = 'torch' changes it; pose 'shield' behind it (crouch, sprint, guardHit), aimGun as aimBow, fights beside seat with leanOut -1 | 1 for a low cut past the saddle, leanOut and leanUp out of cover, board: true with boardLean, boardPush and boardLow on a thing that slides; hero.play('reload' | 'span') loads a gun, a crossbow; const f = rig.flame() where its torch burns: game.lights.add(f[0], f[1], f[2], 80, 1, { color: '#ffb060' })
  ways (35)   wallRun -1 | 1 (the wall at its left hand, its right), wallUp 0..1, wallDrop, climbAside -1..1, ropeDown with ropeBound, bar: radians round one, skate, sledge, board with deck: 'board', prone: true | 'low', hookThrow and hookPull 0..1, hookHaul, hookReel, and hooked 0..1 | 'held' for whom it has.  For any body: new E.Action('wallRun', { body, to, wall }), ('bars', { body, bars: [[x, y, z]], to }), ('hook', { body, other, map }) or { body, at, to, map }, which minds the walls and the floor of that map; cut short over a gap, E.bankOf(act) is the bank to set it down on.  E.cord(r, a, b, { sag }): a rope between points and hands, in draw
  gait      true (or E.style.gait): the natural walk and run;  with it limp, tired, wade, halt, sheathe;  with any walk lean, bank, ground: (x, y) => height (each foot on its own step)
rig.draw(g, ox, oy, r.view) inside r.actor;  rig.drawSmear(r) the blade's trail;  rig.hand(), rig.tip() -> world points (in a step the body's own, whatever the camera; asked for in draw, where the picture has them);  rig.snap(state) that pose at once, nothing left of the last;  rig.kick(v)
for (const e of rig.events) {}   each step, right after rig.update: e.type 'step' (foot), 'jump', 'land', 'splash', 'hold' and 'release' (limb, what), 'beat' (name, beat: a blow's 'wind' | 'active' | 'recover', an action's own, 'end'), each with x, y, z and k (how hard): the sound and the dust of every figure in one loop (11l)
rig.play(name): an action on the figure alone, only to be seen (11c): E.ACTIONS.wave = { beats: [['up', .2], ['shake', .6]], mask: 'arm', pose(J, w, rig, A) {} }
gestures (11f): hero.play or rig.play 'point' (where the head looks: lookAt) | 'shrug' | 'no' | 'handsUp' (stays until let go) | 'wave' | 'nod' | 'beckon' | 'bow' | 'listen'; with the whole body 'joy' | 'pump' | 'laugh' | 'grief' | 'despair' | 'anger' | 'help' | 'applaud' | 'kneeSlide' | 'salute' | 'toast' | 'aloft', and on and on until hero.does(name).finish(): 'sitDown' | 'pray' | 'cower' | 'wait' | 'attend' | 'warm' | 'talk'. Each is a table of E.GESTURES; your own: E.gesture('shade', { beats: [['up', .2], ['held', .5], ['down', .2]], mask: 'arm', poses: { up: { fromHead: true, hand: [.8, .6, .4] }, held: 'up' } }); a pose may move the whole body too: hips, feet, bend, hop, turn, kneel, sit
dance and music (29): 'groove' | 'jig' | 'whirl' | 'hopak' on game.audio's beat; E.together(hero, npc): two hand in hand, round one another (npc's figure: act.otherState()); 'lute' | 'pipe' | 'drum' | 'horn' with { on: { note() {} } } (null with a torch in the hand it wants); 'pour' with { on: { flows() {} } }, 'scatter' | 'douse' with { on: { flies() {} } }; what a hand holds, drawn by the figure: rig.update(dt, hero.rigState({ carryHigh: 1, heldR: 'torch' })), rig.heldAt('flame'), E.Humanoid.things
hand to hand (11h): E.handOver(giver, taker, { pass() {} }) plays 'give' on one and 'receive' on the other (bodies or figures, face to face an arm and a half apart) and calls pass as the hands meet; arms: true for 'offer' and 'accept' (both arms); side, takerSide: 1 | -1. Whose the thing is, is the game's
eating and drinking (11n): hero.play('drink', { on: { swig() {} } }) the hand to the mouth, the elbow out, the head tipped back (1.16 s; swig is the moment); hero.play('eat', { on: { bite() {} } }) the head down to the hand, then a chew (1.4 s). The left hand unless side: 1; it walks on, a crouch ends it. { thing: 'mug' } draws a mug in that hand; any other flask is the game's to draw
reading, examining and sweeping (19w): hero.play or rig.play 'read' (a book or a map held wide before the chest, the head down to it: it stays until let go, the body walking on at half its speed) | 'examine' (the side's hand up before the chin, turned one way and the other: 1.95 s; { side: -1 } the left) | 'sweep' (both hands on one steep broom handle, the left at the chest, side to side, looped until let go, the body walking slowly under it). Three more tables of E.GESTURES, of the rank work; what is held is the game's to draw: rig.hand(side)
tools (32): hero.play('hoe' | 'pick' | 'spade' | 'axe' | 'hammer' | 'scythe' | 'net', { at: [x, y, z], loop: true, on: { struck() {} } }), act.finish() as the button is let go: the head comes down on that spot (null: it is out of his reach); 'pullUp' { other: turnip, take: true, on: { give() {} } }: strained out of the ground; 'shakeIt' { at, on: { shook() {} } };  animals: hero.pet(hound) (its figure is told act.otherState(); hero.canPet(hound): would it begin, for a prompt), hero.play('coax'), hen.carry = 'cradle' and E.cradled(hero, hen);  your own: E.tool('rake', { ...E.TOOLS.hoe, head(w, K) {} })
rig.J (joints), rig.worldOffset(p) (in play add { physical: true } for no turn to the eye), rig.clips.play(name) (captured motion: docs/CLIPS.md);  your own: E.Humanoid.pose(id, (J, w) => {}), .weapon(id, { length, draw(w) }), .off(id, { kind, rest, draw(w) }), .hat(id, draw)
```
**Blob** (12; slimes, bats, imps): `new E.Blob({ R: 6, colors: { dk, base, lt }, ears: 'rabbit' | 'cat', horns, wings, feet, tail, mouth: true | 'fangs' })`, `update(dt, { look: [dx, dy], squash: -.4..0.4, walk: 0..1, flap: 0..1, hang })`,
`kick(v)`, `draw(g, ox, oy, r.view)` inside `r.actor`.
**Beast** (33; animals, friends and foes): `new E.Beast({ kind: 'hound' | 'wolf' | 'cat' | 'boar' | 'horse' | 'sheep' | 'cow' | 'deer' | 'hen', coat, colors, size, young, tack })`, `update(dt, { x, y, z, vx, vy, facing, lookAt, sit, lie, graze, petted, snarl, charge, hurt, hitFrom, down, pose: 'die' })`: it walks, trots and gallops by its speed,
in draw `beast.actor(r)` (sorted as long as it is; under its rider); `beast.play('bite' | 'howl' | 'shake')`, `beast.events`, `hero.sit(beast.saddle())`, `new E.Action('pounce', { body: wolf, other: hero, rig })`.

## Effects and light
```
game.particles (8)   explosion(x, y, z, size), fire(x, y, z, n), smoke(x, y, z, n, { size, color }), sparks(x, y, z, n, angle), dust(x, y, z, n), bits(x, y, z, n, colors), glints(x, y, z, n, color),
                     ring(x, y, r0, r1, color), impact(x, y, z, size), text(x, y, z, '12', color, { bounce: true });  side views: particles.ground = (x, y, z) => level.groundBelow(x, z)
game.lights (7)      enabled = true, ambient = .5 in a scene's enter;  each draw add(x, y, z, radius, intensity, { color });  r.prop('torch', x, y, z, { light: true }) adds its own
game.enableGPU({ map }) (22)   WebGPU light with shadows in ground views, where there is one; the canvas lights stand in elsewhere
```

## The look: every game uses all of these
Aim above SNES, level with the best PS1 and N64 2D games (Symphony of the Night, Metal Slug, Legend of Mana). A game that skips them looks like an Atari game.
1. `res: 'ps1'` with `expand: true`, and characters 40 to 60 px tall: `size: 1.2` to `1.4`, bosses `1.8` to `2.4`.
2. **Dress every character**: an outfit, hair, a hat, armor, a cape, and a palette of its own in `colors`. Enemies get other silhouettes (`hunch`, `'bulky'`, Blobs with parts).
3. **A backdrop behind every side view**: `new E.Backdrop(name)`: `day dusk night castle-night city-night desert forest ocean cave space`, or your own layers (21b).
4. **Materials on every wall, floor and tile** (Levels, above), never the same brick everywhere.
5. **3 to 8 props a screen** with `r.prop`: `torch candle candelabra chandelier brazier window banner pillar statue crate barrel chest pot sign fence lamp door tree pine bush flowers grass rock crystal bones skull vines cobweb lantern
   streetlamp awning hydrant trashcan firedrum sandbags cactus palm mushroom` (`propSize: 1.4` on the scene beside tall heroes; `{ anchor: 'top' }` hangs vines and lanterns; `{ open: true }` a chest or a door).
6. **Light every scene**: `ambient` .4 to .6 and a few warm lights where light comes from.
7. **Effects on every hit**: `game.hitFx`, an explosion or glints, a sound, a flash for the big ones.
8. **Shade what you draw yourself** with `E.tones(hex)` -> `{ deep, sh, base, lt, hi }`, or `E.ramp(hex, n)`.
9. **Faces in dialog**: `portrait: rig`. **Titles** with `E.font.title`.

**Feel**, in world units a second: walk 50 to 90, run 85 to 140, jump 250 to 320 under gravity 800, dash 200 to 260, enemies 25 to 45, the player's bullets 250 to 320, theirs 70 to 120. Hitboxes smaller than the art.

## Helpers (1, 1b, 10e)
`E.clamp lerp approach angDiff approachAng ease.outCubic outBack inOutSine ... rand(a, b) randInt(a, b) pick(list) chance(p) rng(seed) noise2(x, y) hash2(x, y)`, `E.dist(a, b)`, `E.angleTo(a, b)`, `E.overlap(a, b)` (circles x, y, r),
`E.overlapBox(a, b)` (side boxes x, z, w, h), `E.prune(list, fn)` (removes in place), `E.arc(a, b, gravity, { apex })` -> `{ vx, vy, vz, t }` (a throw that lands at b), `E.shade(hex, -1..1)`, `E.mix(a, b, t)`, `E.hex(str)` -> `[r, g, b]`, `E.wrap(v, lo, hi)`,
`new E.Path(points, { closed, smooth: 'catmull' })` with `at(d)`, `length` and `nearest(x, y)`.

## Genres: what to build each with
| Genre (examples) | View | Build it with |
|---|---|---|
| Platformer, run-and-gun (Mario, Mega Man, Metroid, Contra) | `side` | PlatformMap, Platformer, Backdrop, Bullets `'side'` |
| Action adventure (Zelda, Mana) | `topdown` | TileMap, `cam.room`, Mover, Attack, Dialog, hearts |
| Action RPG, dungeon (Diablo) | `iso` | TileMap, FlowField, Mover, Combo, lights; worked example: Emberdeep (`src/emberdeep/`) |
| 3D platformer or adventure remade in 2D (Mario 64, Ocarina) | `iso` | TileMap of heights, Mover with `acrobatics`, `ledge`, `analog`, `swim` |
| Stealth, rooftops (Assassin's Creed, Arkham) | `iso` | Mover with `climbAny`, `glide`; `E.sees`, `E.Suspicion`, takedowns, E.Shell |
| Beat-'em-up (Final Fight) | one of your own, tilted 25 | a street TileMap, Humanoid with `weapon: null`, Combo, waves that lock the screen, `game.allowJoin` |
| Fighting (Street Fighter II) | `side` | two Humanoids on Platformer bodies, Attacks with your frame data |
| Shoot-'em-up (1942, Gradius) | `overhead` | sprites, Bullets, patterns, a timeline of waves, the arcade module |
| Twin-stick (Smash TV) | `topdown` | Body or Mover, Bullets, `weapon: 'gun'`, `point: true`, `game.aimAngle` |
| JRPG (Final Fantasy, EarthBound) | `topdown`, `side` battles | TileMap towns, Dialog with choices, Menu, saves in `E.store` |
| Roguelike, tactics, strategy, sims | `iso`, `topdown` | rows made from `E.rng(seed)`, FlowField, `map.height`, `game.mouseGround()`, the minimap of E.Shell |
| Survival horror, flight, first person | real 3D | my-3dworlds |

`AI_GUIDE.md` has a recipe for each, and for Bomberman, Sokoban, Breakout, Asteroids, Sonic, Prince of Persia, light guns and more.

## Testing
**In Node, with no screen**, a game plays by script in a moment, exactly:
```
// test.mjs, beside game.js and the engine: node test.mjs
import { readFileSync } from 'node:fs'; import vm from 'node:vm';
const page = { console }; vm.createContext(page);
for (const f of ['my-3d2dge.js', 'game.js']) vm.runInContext(readFileSync(new URL(f, import.meta.url), 'utf8'), page);
const game = page.My3D2dge.current, I = game.input;          // the game your script made
I.tap('start'); game.advance(.5);                            // an action pressed for one step; 60 exact steps at once
I.hold('right'); game.advance(1); I.hold('right', false);
console.log(game.debug.snapshot(), game.errors);             // game.debug = { snapshot() { return {...} } }: the handle your game gives
```
`I.hold('move', game.view.groundDirToScreen(1, 0))` walks the hero east over the ground in any view (in `'iso'` no key does), until `I.hold('move', false)`; `hero.place(x, y, z)` puts him at a check's start.
`new E.Game({ draw: true })` runs `draw` there too, on a stand-in: its errors land in `game.errors`. What is true for one step (`splash`, `landed`, `caught`) has to be read in `update`, or with `advance(1 / 120)`.

- **In a browser, with the repository's tools**: `node tools/check.mjs page.html` plays it, screenshots it and reports errors and a thin look; `node tools/filmstrip.mjs page.html --steps "wait:800 press:KeyJ rec:16:2"` films a move
  frame by frame. Look at the pictures: a swing winds up, strikes and settles.
- **A bug on a player's device** (23): `?record=1`, play, Save session in the pause menu; `node tools/replay.mjs session.json` replays it exactly.

## More: animation and examples outside this card
In the repository (any file at `https://raw.githubusercontent.com/michaelcrosato/my-3d2dge/main/<path>`); its files are large, so search them and take what the game needs.
- **Motion clips**: 36 clips of captured movement (a cheer, sitting down, a dance, somebody acting a bear) that play on any Humanoid: `Mocap.drive(rig, MOCAP.MINE)`, then `rig.clips.play('Sitting_Enter', { hold: true })`.
  `docs/CLIPS.md` lists them; `tools/anim-set.mjs` cuts a small set.
- **Objects and materials**: `r.shape('barrel', x, y, 0, { facing })` draws a still object from any side; `E.MATERIALS` dresses floors (`floorMat`), walls (`face`, `roof`) and tiles (`mat`). `docs/ASSETS.md` is the card.
- **Worked examples**: Emberdeep (`src/emberdeep/`), a whole game: 29 monster, boss and dummy bodies, 3 heroes, 30 skills, each registered with `def(kind, id, spec)`. `docs/CHARACTERS.md` is the recipe for a body that is no person.
  For a smaller game see `src/starter/30-shooter.js` (a shoot-'em-up). The 3D examples are `my-3dworlds/src/games/10-action.js` and `my-3dworlds/src/games/30-shooter.js`.
- **Modules** (`engine/modules/<name>.js`, all in `dist/my-3d2dge.js`, each header its manual): `arcade` (scores that float up, lives, credits, high-score tables, the attract mode), `dualsense` (light bar, adaptive triggers, gyro, speaker),
  `hub` and `hub-world` (up to four players on 52in1, each on their own device). `E.Hub.preconnect({ card: true })` can ask for the welcome while the page loads. Still call `E.Hub.join` and report ready after loading.

## Before you hand the game back
- Title, play and game-over scenes; `pausable: true` on play; no pause, settings, rebinding or full-screen code of your own; prompts from `input.label`; `touch` names every action a phone needs.
- The camera follows the hero, the HUD is in screen pixels, sound on every jump, hit, pickup and death, music per scene.
- Every point of The look, above. Every character has its own moves, enemies wind up where the player can see it, hits and deaths play out.
- Play it by script in Node; with a browser, look at its screenshots next to Symphony of the Night's, not an NES game's.
